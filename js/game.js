/* NEONOWY KURIER — sterowanie, pętla gry, ekrany i dźwięk */
(function () {
  'use strict';
  const NK = window.NK;
  const { clamp, fmt } = NK.U;
  const { CFG, C } = NK;
  const st = NK.state;
  const v = NK.view;
  const art = NK.art;
  const play = NK.play;
  const dom = NK.dom;
  const audio = NK.audio;

  // ── wejście ─────────────────────────────────────────────
  const input = NK.input = {
    keys: { left: false, right: false, boost: false },
    touch: { left: false, right: false, boost: false },
    held: new Set()
  };
  const KEY = {
    left: ['KeyA', 'ArrowLeft'],
    right: ['KeyD', 'ArrowRight'],
    boost: ['Space', 'KeyW', 'ArrowUp']
  };
  const GAME_CODES = new Set([...KEY.left, ...KEY.right, ...KEY.boost]);
  const drag = { id: null, startX: 0, baseTarget: 0 };

  let lastFrame = 0;
  let resizeRaf = 0;
  let booted = false;

  function refreshKeys() {
    input.keys.left = KEY.left.some((code) => input.held.has(code));
    input.keys.right = KEY.right.some((code) => input.held.has(code));
    input.keys.boost = KEY.boost.some((code) => input.held.has(code));
  }

  function endDrag() {
    if (drag.id === null) return;
    const id = drag.id;
    drag.id = null;
    try {
      if (v.canvas && v.canvas.hasPointerCapture && v.canvas.hasPointerCapture(id)) v.canvas.releasePointerCapture(id);
    } catch (e) { /* ignore */ }
  }

  function clearInput() {
    input.held.clear();
    input.touch.left = false;
    input.touch.right = false;
    input.touch.boost = false;
    refreshKeys();
    [dom.touchLeft, dom.touchRight, dom.touchBoost].forEach((el) => { if (el) el.classList.remove('is-active'); });
    endDrag();
  }

  function blurActive() {
    const el = document.activeElement;
    if (el && el !== document.body && typeof el.blur === 'function') {
      try { el.blur(); } catch (e) { /* ignore */ }
    }
  }

  function focusLater(el, delay = 70, when = null) {
    setTimeout(() => {
      if (when && !when()) return;
      if (!el || !el.focus) return;
      try { el.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }, delay);
  }

  // ── dźwięk ──────────────────────────────────────────────
  function updateMuteUI() {
    const muted = !!audio.muted;
    [dom.muteBtnHud, dom.muteBtnMenu].forEach((btn) => {
      if (!btn) return;
      btn.dataset.muted = String(muted);
      btn.setAttribute('aria-pressed', String(muted));
      btn.setAttribute('aria-label', muted ? 'Włącz dźwięk' : 'Wycisz dźwięk');
      btn.setAttribute('title', muted ? 'Włącz dźwięk (M)' : 'Wycisz dźwięk (M)');
    });
  }

  function toggleMute() {
    if (!booted) return;
    audio.unlock();
    audio.toggleMuted();
    updateMuteUI();
  }

  // ── ekrany i tryby ──────────────────────────────────────
  function setMode(mode) {
    st.mode = mode;
    dom.game.dataset.mode = mode;
  }

  function resetRun() {
    st.runId = (st.runId || 0) + 1;
    st.time = 0;
    st.elapsed = 0;
    st.speed = CFG.BASE_SPEED;
    st.baseSpeed = CFG.BASE_SPEED;
    st.actualSpeed = CFG.BASE_SPEED;
    st.dist = 0;
    st.raceFinished = false;
    st.raceDnf = false;
    st.score = 0;
    st.lives = 3;
    st.shield = 0;
    if (NK.vehicles) NK.vehicles.applyStart(st);
    st.energy = 55;
    st.boosting = false;
    st.boostLocked = false;
    st.combo = 0;
    st.comboTimer = 0;
    st.comboMult = 1;
    st.maxCombo = 0;
    st.maxSpeed = 0;
    st.deliveries = 0;
    st.nextMilestone = CFG.MILESTONE_STEP;
    st.lastPowerDist = -999;
    st.invuln = 0;
    st.slow = 0;
    st.shake = 0;
    st.flash = 0;
    st.flashColor = C.red;
    st.crashTimer = 0;
    st.overTimer = 0;
    st.crashSmoke = 0;
    st.crashAcc = 0;
    st.crashPos = null;
    st.lastNearMiss = -999;
    st.lastRunNewRecord = false;
    st.spawnGap = 4.2;
    st.difficulty = 0;
    st.introDone = false;
    st.exhaustAcc = 0;
    st.hintHidden = false;

    if (st.duel) {
      st.duel.rng = NK.U.mulberry32(st.duel.seed);
      st.duel.finishedSent = false;
      st.duel.final = null;
    }

    const pl = st.player;
    pl.x = 0; pl.targetX = 0; pl.vx = 0; pl.lean = 0;

    st.entities.length = 0;
    st.particles.length = 0;

    if (dom.hintEl) dom.hintEl.classList.remove('is-faded');
  }

  function startGame(opts) {
    if (st.mode === 'crashing') return;
    if (st.duel && st.duel.blocked) return;
    if (NK.online && NK.online.blocksStart && NK.online.blocksStart()) return;
    audio.unlock();
    clearInput();
    play.hideBanner();
    resetRun();

    play.setVisible(dom.startScreen, false);
    play.setVisible(dom.pauseScreen, false);
    play.setVisible(dom.overScreen, false);
    if (NK.online && NK.online.hideResult) NK.online.hideResult();
    play.setVisible(dom.hud, true);
    dom.game.classList.remove('is-boosting');
    dom.comboEl.classList.remove('is-on', 'is-pop');
    dom.dangerFx.classList.remove('is-on');
    if (dom.duelWait) dom.duelWait.classList.add('is-hidden');
    if (dom.duelHud) dom.duelHud.classList.toggle('is-hidden', !st.duel);

    setMode('playing');
    play.syncHearts();
    play.updateHud(true);

    // pierwsza seria pakietów na rozbieg, zanim wjadą przeszkody
    const prevRandom = Math.random;
    if (st.duel && st.duel.rng) Math.random = st.duel.rng;
    try {
      play.spawnPattern();
    } finally {
      if (st.duel && st.duel.rng) Math.random = prevRandom;
    }
    if (st.duel) play.showBanner('DUEL · TRASA 77', `Ty vs ${st.duel.opponent.name}`);
    else play.showBanner('TRASA 77', 'Nocna zmiana rozpoczęta');
    audio.start();
    if (NK.online && NK.online.onRunStarted) NK.online.onRunStarted(!!st.duel, opts && opts.rematch);

    blurActive();
    lastFrame = performance.now();
  }

  function beginCountdown() {
    clearInput();
    play.hideBanner();
    setMode('countdown');
    play.setVisible(dom.startScreen, false);
    play.setVisible(dom.pauseScreen, false);
    play.setVisible(dom.overScreen, false);
    play.setVisible(dom.hud, false);
    if (NK.online && NK.online.hideResult) NK.online.hideResult();
    dom.game.classList.remove('is-boosting');
    dom.comboEl.classList.remove('is-on', 'is-pop');
    dom.dangerFx.classList.remove('is-on');
    if (dom.duelWait) dom.duelWait.classList.add('is-hidden');
  }

  function startDuelRun() {
    if (!st.duel) return;
    st.duel.blocked = false;
    st.mode = 'menu';
    startGame({ rematch: !!st.duel.rematch });
  }

  function pauseGame() {
    if (st.mode !== 'playing') return;
    clearInput();
    setMode('paused');
    dom.pauseScore.textContent = NK.U.fmtTime(st.elapsed || 0, 1);
    dom.pauseDist.textContent = `${fmt(st.dist)} m`;
    dom.pauseDeliveries.textContent = fmt(st.deliveries);
    dom.restartPauseBtn.textContent = st.duel ? 'Poddaj walkę' : 'Od nowa';
    dom.menuPauseBtn.style.display = st.duel ? 'none' : '';
    play.updateHud(true);
    play.setVisible(dom.pauseScreen, true);
    audio.setEngine({ speed: 0, boost: false, active: false, menu: false });
    audio.click();
    focusLater(dom.resumeBtn, 70, () => st.mode === 'paused');
  }

  function resumeGame() {
    if (st.mode !== 'paused') return;
    clearInput();
    play.setVisible(dom.pauseScreen, false);
    setMode('playing');
    play.updateHud(true);
    audio.click();
    blurActive();
    lastFrame = performance.now();
  }

  function togglePause() {
    if (st.mode === 'playing') pauseGame();
    else if (st.mode === 'paused') resumeGame();
  }

  function toMenu(opts) {
    const wasDuel = !!st.duel;
    if (!opts || !opts.keepDuel) st.duel = null;
    clearInput();
    play.hideBanner();
    setMode('menu');
    st.boosting = false;
    st.boostLocked = false;
    st.shield = 0;
    st.combo = 0;
    st.comboTimer = 0;
    st.comboMult = 1;
    st.lives = 3;
    st.invuln = 0;
    st.slow = 0;
    st.shake = 0;
    st.flash = 0;
    st.flashColor = C.red;
    st.crashTimer = 0;
    st.overTimer = 0;
    st.crashSmoke = 0;
    st.crashAcc = 0;
    st.speed = 17;
    st.actualSpeed = 17;

    const pl = st.player;
    pl.x = 0; pl.targetX = 0; pl.vx = 0; pl.lean = 0;

    st.entities.length = 0;
    st.particles.length = 0;

    dom.game.classList.remove('is-boosting');
    dom.comboEl.classList.remove('is-on', 'is-pop');
    dom.dangerFx.classList.remove('is-on');
    if (dom.duelHud) dom.duelHud.classList.add('is-hidden');
    if (dom.duelWait) dom.duelWait.classList.add('is-hidden');

    play.setVisible(dom.pauseScreen, false);
    play.setVisible(dom.overScreen, false);
    play.setVisible(dom.hud, false);
    play.setVisible(dom.startScreen, true);
    play.syncHearts();
    play.updateRecordUI();
    audio.click();
    if ((!opts || !opts.silent) && NK.online && NK.online.onRunEnded) NK.online.onRunEnded(wasDuel);

    blurActive();
    lastFrame = performance.now();
  }

  // ── klawiatura ──────────────────────────────────────────
  function isControlTarget(el) {
    if (!el || !el.tagName) return false;
    const tag = el.tagName;
    return tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  }

  function onKeyDown(e) {
    if (!booted) return;
    const code = e.code || '';
    const mod = e.ctrlKey || e.metaKey || e.altKey;

    const onControl = isControlTarget(e.target);

    if (NK.online && NK.online.modalOpen && NK.online.modalOpen() && code !== 'KeyM') return;

    if (code === 'KeyM' && !e.repeat && !mod && !onControl) {
      e.preventDefault();
      toggleMute();
      return;
    }

    if (st.mode === 'menu') {
      if ((code === 'Enter' || code === 'NumpadEnter' || code === 'Space') && !e.repeat && !mod && !onControl) {
        e.preventDefault();
        startGame();
      }
      return;
    }

    if (st.mode === 'gameover') {
      if ((code === 'Enter' || code === 'NumpadEnter' || code === 'KeyR') && !e.repeat && !mod && !onControl) {
        e.preventDefault();
        startGame();
      }
      return;
    }

    if (code === 'KeyP' || code === 'Escape') {
      if (!e.repeat && !mod) {
        e.preventDefault();
        togglePause();
      }
      return;
    }

    if (GAME_CODES.has(code)) {
      if (st.mode !== 'playing') return;
      e.preventDefault();
      if (mod) return;
      if (!input.held.has(code)) {
        input.held.add(code);
        refreshKeys();
        audio.unlock();
      }
    }
  }

  function onKeyUp(e) {
    const code = e.code || '';
    if (input.held.delete(code)) refreshKeys();
    if (GAME_CODES.has(code) && (st.mode === 'playing' || st.mode === 'paused')) e.preventDefault();
  }

  // ── dotyk / wskaźnik ────────────────────────────────────
  function bindHoldButton(el, key) {
    if (!el) return;
    const press = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      if (st.mode !== 'playing') return;
      audio.unlock();
      input.touch[key] = true;
      el.classList.add('is-active');
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    };
    const release = (e) => {
      if (e) e.preventDefault();
      input.touch[key] = false;
      el.classList.remove('is-active');
    };
    el.addEventListener('pointerdown', press);
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('lostpointercapture', release);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  function onCanvasDown(e) {
    if (st.mode !== 'playing') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (drag.id !== null) return;
    drag.id = e.pointerId;
    drag.startX = e.clientX;
    drag.baseTarget = st.player.targetX;
    try { v.canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    audio.unlock();
  }

  function onCanvasMove(e) {
    if (e.pointerId !== drag.id) return;
    const range = Math.max(120, v.W * 0.34);
    const dx = e.clientX - drag.startX;
    st.player.targetX = clamp(drag.baseTarget + (dx * 2 * CFG.MAX_X) / range, -CFG.MAX_X, CFG.MAX_X);
  }

  function onCanvasUp(e) {
    if (e.pointerId !== drag.id) return;
    endDrag();
  }

  // ── zdarzenia globalne ──────────────────────────────────
  function scheduleResize() {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      NK.resize();
    });
  }

  function bindEvents() {
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearInput);

    window.addEventListener('resize', scheduleResize);
    window.addEventListener('orientationchange', scheduleResize);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', scheduleResize);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearInput();
        if (st.mode === 'playing') pauseGame();
      } else {
        lastFrame = performance.now();
      }
    });

    dom.startBtn.addEventListener('click', () => startGame());
    dom.pauseBtn.addEventListener('click', togglePause);
    dom.resumeBtn.addEventListener('click', resumeGame);
    dom.restartPauseBtn.addEventListener('click', () => {
      if (st.duel && NK.online && NK.online.forfeitDuel) { NK.online.forfeitDuel(); return; }
      startGame();
    });
    dom.menuPauseBtn.addEventListener('click', () => toMenu());
    dom.againBtn.addEventListener('click', () => startGame());
    dom.menuOverBtn.addEventListener('click', () => toMenu());

    [dom.muteBtnHud, dom.muteBtnMenu].forEach((btn) => {
      if (btn) btn.addEventListener('click', toggleMute);
    });

    bindHoldButton(dom.touchLeft, 'left');
    bindHoldButton(dom.touchRight, 'right');
    bindHoldButton(dom.touchBoost, 'boost');

    v.canvas.addEventListener('pointerdown', onCanvasDown);
    v.canvas.addEventListener('pointermove', onCanvasMove);
    v.canvas.addEventListener('pointerup', onCanvasUp);
    v.canvas.addEventListener('pointercancel', onCanvasUp);
    v.canvas.addEventListener('lostpointercapture', onCanvasUp);
    v.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  }

  // ── pętla gry ───────────────────────────────────────────
  function step(dt) {
    switch (st.mode) {
      case 'menu': play.updateMenu(dt); break;
      case 'playing': play.updatePlaying(dt, input); break;
      case 'crashing': play.updateCrashing(dt); break;
      case 'gameover': play.updateGameOver(dt); break;
      default: break; // pauza — świat stoi
    }

    if (dom.game.dataset.mode !== st.mode) dom.game.dataset.mode = st.mode;
    if (NK.online && NK.online.tick) NK.online.tick();

    const span = CFG.MAX_SPEED * CFG.BOOST_FACTOR - CFG.BASE_SPEED;
    audio.setEngine({
      speed: st.mode === 'menu' ? 0.12 : clamp((st.actualSpeed - CFG.BASE_SPEED) / span, 0, 1),
      boost: st.mode === 'playing' && st.boosting,
      active: st.mode === 'playing',
      menu: st.mode === 'menu'
    });

    art.render(st.mode === 'paused' ? 0 : dt);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    let dt = (now - lastFrame) / 1000;
    lastFrame = now;
    if (!(dt > 0)) dt = 1 / 60;
    if (dt > 0.05) dt = 0.05;
    step(dt);
  }

  // ── start ───────────────────────────────────────────────
  function init() {
    v.canvas = document.getElementById('scene');
    if (!v.canvas) return;
    v.ctx = v.canvas.getContext('2d', { alpha: false }) || v.canvas.getContext('2d');
    if (!v.ctx) return;

    booted = true;
    if (NK.vehicles) NK.vehicles.init();
    NK.resize();

    setMode('menu');
    updateMuteUI();
    play.syncHearts();
    play.updateRecordUI();
    play.setVisible(dom.hud, false);
    play.setVisible(dom.pauseScreen, false);
    play.setVisible(dom.overScreen, false);
    play.setVisible(dom.startScreen, true);

    bindEvents();
    if (NK.online && NK.online.init) NK.online.init();

    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('400 24px "Russo One"'),
        document.fonts.load('700 16px "Rajdhani"')
      ]).catch(() => {});
    }

    lastFrame = performance.now();
    requestAnimationFrame(frame);
  }

  NK.actions = { startGame, startDuelRun, beginCountdown, pauseGame, resumeGame, togglePause, toMenu, toggleMute, step };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
