
  /* ============================================================
     Gra — timery i nagłówek
     ============================================================ */
  function clearAllGameTimers() {
    if (!game) return;
    if (game.timerId) { clearInterval(game.timerId); game.timerId = null; }
    if (game.globalTimerId) { clearInterval(game.globalTimerId); game.globalTimerId = null; }
    if (game.arcadeNextId) { clearTimeout(game.arcadeNextId); game.arcadeNextId = null; }
    if (game.pendingTimers) {
      game.pendingTimers.forEach(id => clearTimeout(id));
      game.pendingTimers.clear();
    }
  }
  function stopQuestionTimer() {
    if (game && game.timerId) { clearInterval(game.timerId); game.timerId = null; }
  }
  function later(fn, ms) {
    const id = window.setTimeout(() => {
      if (game && game.pendingTimers) game.pendingTimers.delete(id);
      fn();
    }, ms);
    if (game && game.pendingTimers) game.pendingTimers.add(id);
    return id;
  }
  function pauseGame() {
    if (!game || game.paused || game.finished) return;
    game.paused = true;
    game.pausedAt = Date.now();
    if (game.timerId) { clearInterval(game.timerId); game.timerId = null; }
    if (game.globalTimerId) { clearInterval(game.globalTimerId); game.globalTimerId = null; }
  }
  function resumeGame() {
    if (!game || !game.paused || game.finished) return;
    const delta = Date.now() - game.pausedAt;
    game.paused = false;
    game.pausedAt = 0;
    if (game.questionStart) game.questionStart += delta;
    if (game.deadline) game.deadline += delta;
    if (game.startedAt) game.startedAt += delta;
    if (game.isArcade) startArcadeInterval();
    else if (game.mode.kind === 'pairs') startPairsInterval();
    else if (game.style === 'challenge' && game.current && game.qState && !game.qState.resolved) startQuestionTimer();
  }
  function setTimerChip(text, warn = false) {
    const chip = $('#hud-timer');
    if (!chip) return;
    const b = chip.querySelector('b');
    if (b) b.textContent = text;
    chip.classList.toggle('warn', !!warn);
  }
  function updateProgressBar() {
    const fill = $('#game-progress-fill');
    if (!fill || !game) return;
    let pct = 0, danger = false;
    if (game.isArcade) {
      pct = game.timeLeft / ARCADE_TIME * 100;
      danger = game.timeLeft <= 10;
    } else if (game.mode.kind === 'pairs') {
      pct = game.pairsFound / Math.max(1, game.pairsTotal) * 100;
    } else {
      const cur = game.qState && game.qState.resolved ? 1 : 0;
      pct = (game.index + cur) / Math.max(1, game.total) * 100;
      danger = game.style === 'challenge' && game.hearts <= 1;
    }
    fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    fill.classList.toggle('danger', !!danger);
  }
  function startQuestionTimer() {
    if (!game || game.paused || game.finished) return;
    stopQuestionTimer();
    const total = game.mode.time || 15;
    const tick = () => {
      if (!game || game.finished || game.paused) return;
      if (game.qState && game.qState.resolved) return;
      game.timeLeft = Math.max(0, total - (Date.now() - game.questionStart) / 1000);
      setTimerChip(String(Math.ceil(game.timeLeft)), game.timeLeft <= 5);
      if (game.timeLeft <= 0) {
        stopQuestionTimer();
        handleTimeout();
      }
    };
    tick();
    game.timerId = window.setInterval(tick, 100);
  }
  function startArcadeInterval() {
    if (!game || game.paused || game.finished) return;
    if (game.globalTimerId) clearInterval(game.globalTimerId);
    const tick = () => {
      if (!game || game.finished || game.paused) return;
      game.timeLeft = Math.max(0, (game.deadline - Date.now()) / 1000);
      setTimerChip(String(Math.ceil(game.timeLeft)), game.timeLeft <= 10);
      updateProgressBar();
      if (game.timeLeft <= 0) {
        clearInterval(game.globalTimerId);
        game.globalTimerId = null;
        finishRound('time');
      }
    };
    tick();
    game.globalTimerId = window.setInterval(tick, 100);
  }
  function startPairsInterval() {
    if (!game || game.paused || game.finished) return;
    if (game.globalTimerId) clearInterval(game.globalTimerId);
    const tick = () => {
      if (!game || game.finished || game.paused) return;
      setTimerChip(formatDuration((Date.now() - game.startedAt) / 1000), false);
    };
    tick();
    game.globalTimerId = window.setInterval(tick, 250);
  }
  function updateGameHeader() {
    if (!game) return;
    const tag = $('#game-tagline'), title = $('#game-title');
    if (title) title.textContent = game.mode.name;
    if (tag) {
      if (game.mode.kind === 'arcade') tag.textContent = 'Na czas · 60 sekund';
      else if (game.mode.kind === 'pairs') tag.textContent = 'Pamięć · Dopasuj pary';
      else tag.textContent = `${game.mode.tagline} · ${game.style === 'challenge' ? 'Tryb wyzwania' : 'Tryb nauki'}`;
    }
  }
  function renderHud() {
    if (!game) return;
    const hud = $('#game-hud');
    if (!hud) return;
    let html = '';
    if (game.mode.kind === 'pairs') {
      html += `<span class="hud-chip">${ic('layers')} <b>${game.pairsFound}</b>/${game.pairsTotal} par</span>`;
      html += `<span class="hud-chip">${ic('swap')} <b>${game.moves}</b> ${plural(game.moves, 'ruch', 'ruchy', 'ruchów')}</span>`;
      html += `<span class="hud-chip hud-timer-chip" id="hud-timer">${ic('clock')}<b>${formatDuration((Date.now() - game.startedAt) / 1000)}</b></span>`;
      html += `<span class="hud-chip hud-score">${ic('star')} <b>${game.score}</b> pkt</span>`;
    } else if (game.isArcade) {
      html += `<span class="hud-chip hud-score">${ic('star')} <b>${game.score}</b> pkt</span>`;
      if (game.combo >= 2) html += `<span class="hud-chip hud-combo">${ic('flame')} <b>x${game.combo}</b> seria</span>`;
      html += `<span class="hud-chip">${ic('check')} <b>${game.correct}</b> popr.</span>`;
      html += `<span class="hud-chip hud-timer-chip${game.timeLeft <= 10 ? ' warn' : ''}" id="hud-timer">${ic('clock')}<b>${Math.ceil(game.timeLeft)}</b>s</span>`;
    } else {
      html += `<span class="hud-chip">${ic('list')} <b>${Math.min(game.index + 1, game.total)}</b>/${game.total}</span>`;
      html += `<span class="hud-chip hud-score">${ic('star')} <b>${game.score}</b> pkt</span>`;
      if (game.combo >= 2) html += `<span class="hud-chip hud-combo">${ic('flame')} <b>x${game.combo}</b> seria</span>`;
      if (game.style === 'challenge') {
        html += `<span class="hud-chip hud-life" aria-label="Serca: ${game.hearts} z 3">` +
          [0, 1, 2].map(i => `<svg class="icon${i < game.hearts ? '' : ' off'}" aria-hidden="true"><use href="#i-heart"></use></svg>`).join('') + `</span>`;
        html += `<span class="hud-chip hud-timer-chip${game.timeLeft <= 5 ? ' warn' : ''}" id="hud-timer">${ic('clock')}<b>${Math.ceil(game.timeLeft)}</b>s</span>`;
      } else {
        html += `<span class="hud-chip hud-learn">${ic('book')} Tryb nauki</span>`;
      }
    }
    hud.innerHTML = html;
    updateProgressBar();
  }
  function focusTypedSoon() {
    if (!game || !game.current || game.current.kind !== 'typed') return;
    window.setTimeout(() => {
      if (!game || game.finished || !game.current || game.current.kind !== 'typed' || game.qState.resolved) return;
      if (!window.matchMedia('(pointer: fine)').matches) return;
      const input = $('#typed-input');
      if (input) { try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); } }
    }, 70);
  }
