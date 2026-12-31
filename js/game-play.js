/* NEONOWY KURIER — rozgrywka: spawn, kolizje, cząsteczki, HUD */
(function () {
  'use strict';
  const NK = window.NK;
  const { clamp, damp, smoothstep, rand, randInt, pick, TAU, fmt, rgba, shuffled } = NK.U;
  const { CFG, C } = NK;
  const st = NK.state;
  const v = NK.view;
  const art = NK.art;
  const $ = (id) => document.getElementById(id);

  const dom = NK.dom = {
    game: $('game'), hud: $('hud'), scoreValue: $('scoreValue'), distValue: $('distValue'),
    deliveryLabel: $('deliveryLabel'), deliveryFill: $('deliveryFill'), speedValue: $('speedValue'),
    energyValue: $('energyValue'), energyFill: $('energyFill'), nitroBox: $('nitroBox'),
    comboEl: $('combo'), comboMult: $('comboMult'), comboFill: $('comboFill'),
    bannerEl: $('banner'), bannerKicker: $('bannerKicker'), bannerTitle: $('bannerTitle'),
    heartsEl: $('hearts'), heartEls: Array.from(document.querySelectorAll('#hearts .heart')),
    shieldBadge: $('shieldBadge'), hintEl: $('hudHint'), dangerFx: $('dangerFx'),
    pauseBtn: $('pauseBtn'), muteBtnHud: $('muteBtnHud'), muteBtnMenu: $('muteBtnMenu'),
    startScreen: $('startScreen'), pauseScreen: $('pauseScreen'), overScreen: $('overScreen'),
    startBtn: $('startBtn'), resumeBtn: $('resumeBtn'), restartPauseBtn: $('restartPauseBtn'),
    menuPauseBtn: $('menuPauseBtn'), againBtn: $('againBtn'), menuOverBtn: $('menuOverBtn'),
    pauseScore: $('pauseScore'), pauseDist: $('pauseDist'), pauseDeliveries: $('pauseDeliveries'),
    finalScore: $('finalScore'), finalDist: $('finalDist'), finalDeliveries: $('finalDeliveries'),
    finalCombo: $('finalCombo'), finalSpeed: $('finalSpeed'), newRecord: $('newRecord'),
    overRecordLine: $('overRecordLine'), recordValue: $('recordValue'),
    touchLeft: $('touchLeft'), touchRight: $('touchRight'), touchBoost: $('touchBoost'),
    duelHud: $('duelHud'), duelOppName: $('duelOppName'), duelOppVeh: $('duelOppVeh'),
    duelOppScore: $('duelOppScore'), duelOppDist: $('duelOppDist'), duelOppFill: $('duelOppFill'),
    duelWait: $('duelWait'), duelWaitText: $('duelWaitText')
  };
  const audio = NK.audio = new window.GameAudio();

  const hudCache = {};
  const BEST_KEY = 'neonowy-kurier-best-v1';

  // ── rekord ──────────────────────────────────────────────
  function loadBest() {
    try {
      const o = JSON.parse(localStorage.getItem(BEST_KEY) || 'null');
      if (o && Number.isFinite(o.score)) {
        st.best = {
          score: Math.max(0, Math.floor(o.score)),
          distance: Math.max(0, Math.floor(o.distance || 0)),
          deliveries: Math.max(0, Math.floor(o.deliveries || 0))
        };
      }
    } catch (e) { /* ignore */ }
    updateRecordUI();
  }
  function saveBest() {
    try { localStorage.setItem(BEST_KEY, JSON.stringify(st.best)); } catch (e) { /* ignore */ }
  }
  function updateRecordUI() {
    if (!dom.recordValue) return;
    dom.recordValue.textContent = st.best.score > 0
      ? `${fmt(st.best.score)} PKT · ${fmt(st.best.distance)} M`
      : 'Brak — czas zacząć zmianę';
  }

  // ── widoczność ekranów ──────────────────────────────────
  function setVisible(el, on) {
    el.classList.toggle('is-hidden', !on);
    el.setAttribute('aria-hidden', String(!on));
    if ('inert' in el) el.inert = !on;
  }

  // ── cząsteczki ──────────────────────────────────────────
  function addP(p) {
    if (st.particles.length > 540) st.particles.splice(0, 8);
    st.particles.push(p);
  }
  function addText(x, y, text, color, size, life = 1.0) {
    addP({ type: 'text', x, y, vx: rand(-7, 7), vy: -68, life, maxLife: life, text, color, size });
  }
  function addRing(x, y, r0, r1, color, width = 3, flat = 0.62, life = 0.42) {
    addP({ type: 'ring', x, y, r0, r1, life, maxLife: life, color, width, flat });
  }
  function burstDots(x, y, n, color, { speed = 240, size = 5, life = 0.5, gravity = 160, spread = TAU, baseAng = 0, drag = 1.6 } = {}) {
    for (let i = 0; i < n; i++) {
      const a = baseAng + rand(-spread / 2, spread / 2);
      const sp = rand(0.25, 1) * speed;
      const L = life * rand(0.55, 1.1);
      addP({ type: 'dot', x: x + rand(-4, 4), y: y + rand(-4, 4), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: L, maxLife: L, size: size * rand(0.6, 1.35), color, gravity, drag });
    }
  }
  function burstSparks(x, y, n, color, { speed = 420, life = 0.5, gravity = 520, spread = TAU, baseAng = 0, drag = 1.1, size = 2.2 } = {}) {
    for (let i = 0; i < n; i++) {
      const a = baseAng + rand(-spread / 2, spread / 2);
      const sp = rand(0.3, 1) * speed;
      const L = life * rand(0.5, 1.15);
      addP({ type: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: L, maxLife: L, color, gravity, drag, size: size * rand(0.7, 1.3) * v.ui, tail: rand(2.2, 4.4) });
    }
  }
  function addSmoke(x, y, { vx = rand(-18, 18), vy = rand(-46, -16), size = 26, life = 1.0, color = [46, 30, 74] } = {}) {
    addP({ type: 'smoke', x, y, vx, vy, life, maxLife: life, size, color, drag: 0.8, growth: 1.5 });
  }
  function burstShards(x, y, n, colors) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, TAU), sp = rand(120, 460);
      const L = rand(0.45, 0.9);
      addP({
        type: 'shard', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70, life: L, maxLife: L,
        size: rand(5, 12) * v.ui, color: pick(colors), rot: rand(0, TAU), vr: rand(-11, 11), gravity: 760, drag: 0.5
      });
    }
  }
  function updateParticles(dt) {
    const arr = st.particles;
    for (let i = arr.length - 1; i >= 0; i--) {
      const p = arr[i];
      p.life -= dt;
      if (p.life <= 0) { arr.splice(i, 1); continue; }
      if (p.type === 'ring') continue;
      if (p.type === 'text') {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy *= Math.exp(-dt * 2.2);
        p.vx *= Math.exp(-dt * 2.4);
        continue;
      }
      p.vy += (p.gravity || 0) * dt;
      if (p.drag) {
        const d = Math.exp(-p.drag * dt);
        p.vx *= d; p.vy *= d;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.type === 'shard') p.rot += p.vr * dt;
    }
  }
  function emitExhaustParticle() {
    const k = v.bikeK;
    const xS = v.cx + st.player.x * v.xBase;
    const yS = v.playY;
    const side = Math.random() < 0.5 ? -1 : 1;
    const boost = st.boosting;
    const L = boost ? rand(0.25, 0.5) : rand(0.18, 0.34);
    const color = boost ? (Math.random() < 0.5 ? C.orange : C.gold) : (Math.random() < 0.22 ? C.violet : C.cyan);
    addP({
      type: 'dot', x: xS + side * 23 * k + rand(-3, 3) * k, y: yS + (13 + rand(0, 7)) * k,
      vx: side * rand(-20, 20) * k, vy: (boost ? rand(170, 330) : rand(90, 170)) * k,
      life: L, maxLife: L, size: rand(1.8, 4.4) * k * (boost ? 1.4 : 1), color, drag: 2.2, gravity: 0
    });
  }

  // ── HUD ─────────────────────────────────────────────────
  function vehicle() {
    return (NK.vehicle && NK.vehicle()) || {
      topSpeed: 1, accel: 1, handling: 1, nitro: 1, drain: 1, regen: 1, scoreMul: 1, width: CFG.PLAYER_HW
    };
  }

  function syncHearts(hitIndex = -1) {
    dom.heartEls.forEach((el, i) => el.classList.toggle('is-lost', i >= st.lives));
    dom.shieldBadge.classList.toggle('is-on', st.shield > 0);
    dom.heartsEl.setAttribute('aria-label', `Pozostałe ogniwa: ${st.lives} z 3`);
    if (hitIndex >= 0 && dom.heartEls[hitIndex]) {
      const el = dom.heartEls[hitIndex];
      el.classList.remove('is-hit');
      void el.offsetWidth;
      el.classList.add('is-hit');
      setTimeout(() => el.classList.remove('is-hit'), 470);
    }
  }

  function showBanner(kicker, title, milestone = false) {
    dom.bannerKicker.textContent = kicker || '';
    dom.bannerTitle.textContent = title || '';
    dom.bannerEl.classList.remove('is-on', 'is-milestone');
    void dom.bannerEl.offsetWidth;
    if (milestone) dom.bannerEl.classList.add('is-milestone');
    dom.bannerEl.classList.add('is-on');
    clearTimeout(st.bannerTimer);
    st.bannerTimer = setTimeout(() => dom.bannerEl.classList.remove('is-on'), 1950);
  }
  function hideBanner() {
    clearTimeout(st.bannerTimer);
    dom.bannerEl.classList.remove('is-on', 'is-milestone');
  }
  function popCombo() {
    dom.comboEl.classList.remove('is-pop');
    void dom.comboEl.offsetWidth;
    dom.comboEl.classList.add('is-pop');
    clearTimeout(st.comboPopTimer);
    st.comboPopTimer = setTimeout(() => dom.comboEl.classList.remove('is-pop'), 340);
  }
  function flashDanger() {
    dom.dangerFx.classList.add('is-on');
    clearTimeout(st.dangerTimer);
    st.dangerTimer = setTimeout(() => dom.dangerFx.classList.remove('is-on'), 230);
  }

  function updateHud(force = false) {
    const scoreStr = NK.U.fmtTime(st.elapsed || 0, 1);
    if (force || hudCache.score !== scoreStr) { dom.scoreValue.textContent = scoreStr; hudCache.score = scoreStr; }
    const distStr = `${fmt(Math.min(st.dist, CFG.RACE_DISTANCE))} / ${fmt(CFG.RACE_DISTANCE)} m`;
    if (force || hudCache.dist !== distStr) { dom.distValue.textContent = distStr; hudCache.dist = distStr; }
    const dLabel = `${fmt(st.score)} PKT`;
    if (force || hudCache.dLabel !== dLabel) { dom.deliveryLabel.textContent = dLabel; hudCache.dLabel = dLabel; }
    const base = st.nextMilestone - CFG.MILESTONE_STEP;
    const prog = clamp(st.dist / CFG.RACE_DISTANCE, 0, 1);
    if (force || Math.abs((hudCache.prog ?? -1) - prog) > 0.002) {
      dom.deliveryFill.style.transform = `scaleX(${prog.toFixed(3)})`;
      hudCache.prog = prog;
    }
    const spd = Math.round(st.actualSpeed * 3.6);
    if (force || hudCache.spd !== spd) { dom.speedValue.textContent = spd; hudCache.spd = spd; }
    const en = Math.round(st.energy);
    if (force || hudCache.en !== en) { dom.energyValue.textContent = `${en}%`; hudCache.en = en; }
    if (force || Math.abs((hudCache.enF ?? -1) - st.energy / 100) > 0.002) {
      dom.energyFill.style.transform = `scaleX(${clamp(st.energy / 100, 0, 1).toFixed(3)})`;
      hudCache.enF = st.energy / 100;
    }
    const boosting = st.boosting && st.mode === 'playing';
    dom.nitroBox.classList.toggle('is-boosting', boosting);
    dom.nitroBox.classList.toggle('is-low', st.energy < 22);
    dom.nitroBox.classList.toggle('is-locked', st.boostLocked);
    dom.game.classList.toggle('is-boosting', boosting);

    const comboOn = st.combo > 0 && (st.mode === 'playing' || st.mode === 'paused');
    dom.comboEl.classList.toggle('is-on', comboOn);
    const mult = st.comboMult;
    if (force || hudCache.mult !== mult) { dom.comboMult.textContent = `×${mult}`; hudCache.mult = mult; }
    dom.comboEl.classList.toggle('is-hot', mult >= 3);
    if (force || comboOn) dom.comboFill.style.transform = `scaleX(${clamp(st.comboTimer / CFG.COMBO_TIME, 0, 1).toFixed(3)})`;
  }

  // ── pomocnicze ──────────────────────────────────────────
  function multiplier() { return 1 + Math.min(4, Math.floor(st.combo / 3)); }
  function entityScreen(e) {
    const zz = clamp(e.z, -0.35, 1.2);
    const p = 1 / (1 + zz / CFG.ZK);
    return { p, x: v.cx + (e.x + NK.curveOffset(zz)) * v.xBase * p, gy: NK.gyAt(p), u: v.xBase * p };
  }

  // ── spawn przeciwników i paczek ─────────────────────────
  function makeTraffic(lane, z, type) {
    const isVan = type === 'van';
    return {
      kind: 'obstacle', type: isVan ? 'van' : 'car', x: NK.LANES[lane], lane, z,
      rel: isVan ? rand(0.44, 0.54) : rand(0.42, 0.56),
      style: randInt(0, NK.CAR_STYLES.length - 1), variant: randInt(0, 5),
      seed: rand(0, TAU), hw: isVan ? 0.355 : 0.30, hit: false, nearDone: false, id: st.nextId++
    };
  }
  function makeBarrier(lane, z) {
    return { kind: 'obstacle', type: 'barrier', x: NK.LANES[lane], lane, z, rel: 1, hw: 0.335, seed: rand(0, TAU), hit: false, nearDone: false, id: st.nextId++ };
  }
  function makePickup(type, laneFloat, z) {
    const l = clamp(laneFloat, 0, 4);
    return {
      kind: 'pickup', type, x: (l - 2) * CFG.LANE_STEP, z, rel: 1, seed: rand(0, TAU),
      hw: type === 'packet' ? 0.215 : 0.27, hit: false, id: st.nextId++
    };
  }

  // czy dodanie tych przeszkód mogłoby kiedykolwiek zablokować całą drogę?
  function obstaclesConflict(extra) {
    const obs = st.entities.filter((e) => e.kind === 'obstacle' && !e.hit).concat(extra);
    if (!obs.length) return false;
    const roadRate = Math.max(2.2, st.actualSpeed * CFG.Z_PER_M) * 0.95;
    const step = 0.14, horizon = 11.5;
    for (let t = 0; t <= horizon; t += step) {
      const covered = [false, false, false, false, false];
      for (const o of obs) {
        const z = o.z - t * roadRate * (o.rel ?? 1);
        if (z > -0.85 && z < 0.65) {
          for (let i = 0; i < 5; i++) if (Math.abs(o.x - NK.LANES[i]) < 0.62) covered[i] = true;
        }
      }
      if (covered[0] && covered[1] && covered[2] && covered[3] && covered[4]) return true;
    }
    return false;
  }

  function tryObstacleBuilders(builders) {
    const n = builders.length;
    if (n === 0 || n > 4) return false;
    for (let a = 0; a < 12; a++) {
      const lanes = shuffled([0, 1, 2, 3, 4]).slice(0, n);
      const extra = builders.map((b, i) => b(lanes[i]));
      if (!obstaclesConflict(extra)) {
        for (const o of extra) st.entities.push(o);
        return true;
      }
    }
    return false;
  }

  function trailPathCost(path, zStart, step) {
    let cost = 0;
    for (let i = 0; i < path.length; i++) {
      const x = (clamp(path[i], 0, 4) - 2) * CFG.LANE_STEP;
      const pz = zStart + i * step;
      for (const o of st.entities) {
        if (o.kind !== 'obstacle') continue;
        if (Math.abs(o.z - pz) < 1.6 && Math.abs(o.x - x) < 0.72) cost += (o.rel < 0.8 ? 1.5 : 2.5);
      }
    }
    return cost;
  }

  function spawnPacketTrail(options = {}) {
    const count = options.count ?? (randInt(4, 5) + (Math.random() < st.difficulty * 0.25 ? 1 : 0));
    const step = options.step ?? 1.14;
    const zStart = options.zStart ?? (CFG.SPAWN_Z + 0.35 + Math.random() * 0.4);
    let path = options.lanePath;
    if (!path) {
      let best = null, bestCost = Infinity;
      for (let c = 0; c < 6; c++) {
        const start = randInt(0, 4);
        const mode = Math.random();
        let cand;
        if (mode < 0.5) {
          cand = Array.from({ length: count }, () => start);
        } else if (mode < 0.84) {
          const dir = start === 0 ? 1 : start === 4 ? -1 : (Math.random() < 0.5 ? -1 : 1);
          cand = Array.from({ length: count }, (_, i) => start + dir * i / (count - 1));
        } else {
          const dir = start === 0 ? 1 : start === 4 ? -1 : (Math.random() < 0.5 ? -1 : 1);
          cand = Array.from({ length: count }, (_, i) => start + dir * Math.sin((i / (count - 1)) * Math.PI));
        }
        const cost = trailPathCost(cand, zStart, step);
        if (cost < bestCost) { bestCost = cost; best = cand; }
        if (cost === 0) break;
      }
      path = best;
    }
    path.forEach((laneFloat, i) => {
      st.entities.push(makePickup('packet', laneFloat, zStart + i * step));
    });
  }

  function spawnTrafficPattern(d) {
    let count = 1;
    if (Math.random() < 0.38 + d * 0.34) count++;
    if (Math.random() < Math.max(0, d - 0.38) * 0.62) count++;
    count = clamp(count, 1, 3);
    const types = Array.from({ length: count }, () => (d > 0.2 && Math.random() < 0.16 + d * 0.16 ? 'van' : 'car'));
    const builders = types.map((tp, i) => (lane) => makeTraffic(lane, CFG.SPAWN_Z + i * 0.24, tp));
    if (!tryObstacleBuilders(builders)) {
      if (!tryObstacleBuilders([(lane) => makeTraffic(lane, CFG.SPAWN_Z, 'car')])) spawnPacketTrail({ count: 3 });
    }
  }

  function spawnBarrierPattern(d) {
    let count = 1;
    if (Math.random() < 0.34 + d * 0.36) count++;
    if (d > 0.55 && Math.random() < (d - 0.55) * 0.55) count++;
    count = clamp(count, 1, 3);
    const builders = Array.from({ length: count }, (_, i) => (lane) => makeBarrier(lane, CFG.SPAWN_Z + i * 0.07));
    if (!tryObstacleBuilders(builders)) {
      if (!tryObstacleBuilders([(lane) => makeBarrier(lane, CFG.SPAWN_Z)])) spawnPacketTrail({ count: 3 });
    }
  }

  function freeLanesNear(z, range = 1.0) {
    const free = [];
    for (let i = 0; i < 5; i++) {
      let blocked = false;
      for (const o of st.entities) {
        if (o.kind !== 'obstacle') continue;
        if (Math.abs(o.z - z) < range && Math.abs(o.x - NK.LANES[i]) < 0.66) { blocked = true; break; }
      }
      if (!blocked) free.push(i);
    }
    return free;
  }

  function spawnPowerPattern() {
    if (st.dist - st.lastPowerDist < 320) { spawnPacketTrail(); return; }
    let type = 'shield';
    if (st.lives < 3 && (st.shield > 0 || Math.random() < 0.62)) type = 'heart';
    if (type === 'heart' && st.lives >= 3) type = 'shield';
    if (type === 'shield' && st.shield > 0 && st.lives >= 3) { spawnPacketTrail({ count: 5 }); return; }
    const z = CFG.SPAWN_Z + 1.7;
    let bestLane = 2, bestCost = Infinity;
    for (const lane of shuffled([0, 1, 2, 3, 4])) {
      let cost = 0;
      for (const o of st.entities) {
        if (o.kind !== 'obstacle') continue;
        if (Math.abs(o.z - z) < 2.2 && Math.abs(o.x - NK.LANES[lane]) < 0.8) cost += (o.rel < 0.8 ? 1.5 : 2.5);
      }
      if (cost === 0) { bestLane = lane; bestCost = 0; break; }
      if (cost < bestCost) { bestCost = cost; bestLane = lane; }
    }
    st.lastPowerDist = st.dist;
    st.entities.push(makePickup('packet', bestLane, z - 2.25));
    st.entities.push(makePickup('packet', bestLane, z - 1.12));
    st.entities.push(makePickup(type, bestLane, z));
  }

  function spawnMixedPattern(d) {
    const count = Math.random() < 0.55 ? 2 : 1;
    const builders = Array.from({ length: count }, (_, i) => (lane) => makeTraffic(lane, CFG.SPAWN_Z + i * 0.24, d > 0.35 && Math.random() < 0.2 ? 'van' : 'car'));
    if (!tryObstacleBuilders(builders)) { spawnPacketTrail(); return; }
    const zStart = CFG.SPAWN_Z + 1.1;
    let free = freeLanesNear(zStart, 1.1);
    if (!free.length) { spawnPacketTrail({ zStart: zStart + 1.5 }); return; }
    const l0 = pick(free);
    const other = free.filter((l) => l !== l0);
    const l1 = other.length && Math.random() < 0.6 ? pick(other) : l0;
    spawnPacketTrail({ count: 4, zStart, lanePath: Array.from({ length: 4 }, (_, i) => l0 + (l1 - l0) * i / 3) });
  }

  function spawnSlalomPattern() {
    const builders = [0, 1].map((i) => (lane) => makeBarrier(lane, CFG.SPAWN_Z + i * 0.07));
    if (!tryObstacleBuilders(builders)) { spawnPacketTrail(); return; }
    // wolne pasy biorąc pod uwagę wszystkie nieruchome przeszkody w zasięgu ścieżki
    const blocked = [false, false, false, false, false];
    for (const o of st.entities) {
      if (o.kind !== 'obstacle') continue;
      if (o.z > CFG.SPAWN_Z - 0.5 && o.z < CFG.SPAWN_Z + 5.6 && o.rel > 0.8) {
        for (let i = 0; i < 5; i++) if (Math.abs(o.x - NK.LANES[i]) < 0.68) blocked[i] = true;
      }
    }
    let free = [0, 1, 2, 3, 4].filter((l) => !blocked[l]);
    if (!free.length) free = [2];
    free = shuffled(free);
    const a = free[0], b = free.length > 1 ? free[1] : free[0];
    const path = [a, a, b, b, a];
    spawnPacketTrail({ count: 5, zStart: CFG.SPAWN_Z + 0.6, lanePath: path });
  }

  function spawnPattern() {
    const d = st.difficulty;
    if (!st.introDone) {
      st.introDone = true;
      spawnPacketTrail({ count: 3, step: 1.2, zStart: 9.2, lanePath: [2, 2, 2] });
      return;
    }
    const r = Math.random();
    // Tor wyścigowy bez pojazdów NPC: rywalizację tworzą gracze,
    // a na trasie pozostają wyłącznie nieruchome bariery i bonusy.
    if (r < 0.43) spawnPacketTrail();
    else if (r < 0.76) spawnBarrierPattern(d);
    else if (r < 0.9) spawnPowerPattern();
    else spawnSlalomPattern();
  }

  // ── zbieranie i kolizje ─────────────────────────────────
  function collectPickup(e) {
    const sp = entityScreen(e);
    const cy = sp.gy - (0.35 + Math.sin(st.time * 4.3 + e.seed) * 0.045) * sp.u;
    const ui = v.ui;
    const vh = vehicle();
    const scoreMul = vh.scoreMul || 1;

    if (e.type === 'packet') {
      st.combo++;
      st.comboTimer = CFG.COMBO_TIME;
      if (st.combo > st.maxCombo) st.maxCombo = st.combo;
      const newMult = multiplier();
      const multUp = newMult > st.comboMult;
      st.comboMult = newMult;
      const gain = Math.round(100 * newMult * scoreMul);
      st.score += gain;
      st.energy = Math.min(100, st.energy + 7);
      // fx
      addRing(sp.x, cy, 8 * ui, 64 * ui, C.gold, 3 * ui, 0.64, 0.4);
      burstDots(sp.x, cy, 9, C.gold, { speed: 230, size: 5.2, life: 0.46, gravity: 150 });
      burstDots(sp.x, cy, 4, C.pink, { speed: 150, size: 4, life: 0.36, gravity: 90 });
      addText(sp.x, cy - 26 * ui, `+${gain}`, '#ffe27a', 24 * ui, 0.95);
      if (multUp) addText(sp.x, cy - 56 * ui, `MNOŻNIK ×${newMult}`, '#ffffff', 16 * ui, 1.15);
      popCombo();
      audio.pickup(st.combo);
    } else if (e.type === 'shield') {
      const had = st.shield > 0;
      st.shield = 1;
      st.energy = Math.min(100, st.energy + 10);
      if (had) {
        const gain = Math.round(150 * st.comboMult * scoreMul);
        st.score += gain;
        addText(sp.x, cy - 26 * ui, `+${gain}`, '#9ffff0', 24 * ui, 0.95);
      } else {
        addText(sp.x, cy - 26 * ui, 'TARCZA +1', '#9ffff0', 23 * ui, 1.05);
      }
      addRing(sp.x, cy, 10 * ui, 86 * ui, C.teal, 3.5 * ui, 0.66, 0.5);
      addRing(sp.x, cy, 6 * ui, 54 * ui, C.cyan, 2 * ui, 0.66, 0.36);
      burstDots(sp.x, cy, 14, C.teal, { speed: 260, size: 5, life: 0.55, gravity: 80 });
      addSmoke(sp.x, cy, { size: 26 * ui, life: 0.5, color: [40, 150, 150], vx: rand(-12, 12), vy: rand(-34, -10) });
      audio.shield();
      syncHearts();
    } else {
      if (st.lives < 3) {
        st.lives++;
        addText(sp.x, cy - 26 * ui, '+1 OGNIWO', '#ff9cc4', 23 * ui, 1.05);
        if (dom.heartEls[st.lives - 1]) {
          dom.heartEls[st.lives - 1].classList.remove('is-hit');
          void dom.heartEls[st.lives - 1].offsetWidth;
          dom.heartEls[st.lives - 1].classList.add('is-hit');
        }
      } else {
        const gain = Math.round(250 * scoreMul);
        st.score += gain;
        addText(sp.x, cy - 26 * ui, `+${gain}`, '#ff9cc4', 24 * ui, 0.95);
      }
      st.energy = Math.min(100, st.energy + 12);
      addRing(sp.x, cy, 9 * ui, 76 * ui, C.pink, 3.5 * ui, 0.66, 0.48);
      burstDots(sp.x, cy, 14, C.pink, { speed: 240, size: 5.2, life: 0.55, gravity: 100 });
      audio.heart();
      syncHearts();
    }
  }

  function nearMiss(e) {
    if (st.time - (st.lastNearMiss || 0) < 0.16) return;
    st.lastNearMiss = st.time;
    const gain = Math.round(40 * st.comboMult * (vehicle().scoreMul || 1));
    st.score += gain;
    st.energy = Math.min(100, st.energy + 3);
    const sx = v.cx + (e.x + NK.curveOffset(0)) * v.xBase;
    const y = v.playY - 58 * v.bikeK;
    addText(sx + (e.x > st.player.x ? 38 : -38) * v.ui, y, `O WŁOS! +${gain}`, '#a6f4ff', 17 * v.ui, 0.78);
    burstSparks(sx + (e.x > st.player.x ? -1 : 1) * 20, y + 24, 4, C.cyan, { speed: 140, life: 0.24, gravity: 100, size: 1.6 });
    audio.nearMiss();
  }

  function screenOfPlayer() {
    return { x: v.cx + st.player.x * v.xBase, y: v.playY - 52 * v.bikeK };
  }

  function handleObstacleHit(e) {
    if (st.invuln > 0 || st.mode !== 'playing') return;
    e.hit = true;
    const sp = entityScreen(e);
    const hitX = clamp(sp.x, sp.x - (e.x - st.player.x) * sp.u * 0.4, sp.x);
    const hitY = sp.gy - (e.type === 'barrier' ? 0.28 : 0.2) * sp.u;
    const ui = v.ui;

    if (st.shield > 0) {
      st.shield = 0;
      st.invuln = 1.3;
      st.slow = 0.45;
      if (st.combo > 0) st.comboTimer = Math.min(CFG.COMBO_TIME, st.comboTimer + 0.8);
      st.shake = Math.max(st.shake, 13 * ui);
      st.flash = 0.24; st.flashColor = C.teal;
      const ps = screenOfPlayer();
      addRing(ps.x, ps.y, 24 * ui, 168 * ui, C.teal, 5 * ui, 0.72, 0.5);
      addRing(ps.x, ps.y, 12 * ui, 96 * ui, C.white, 2.5 * ui, 0.72, 0.34);
      burstSparks(hitX, hitY, 18, C.teal, { speed: 460, life: 0.5, gravity: 420, baseAng: -Math.PI / 2, spread: Math.PI * 1.5 });
      burstDots(hitX, hitY, 12, C.cyan, { speed: 280, size: 5.5, life: 0.55, gravity: 180 });
      addText(ps.x, ps.y - 48 * ui, 'TARCZA ZNISZCZONA', '#a6fff4', 20 * ui, 1.05);
      burstShards(hitX, hitY, 8, [C.teal, C.cyan, C.white]);
      audio.shieldBreak();
      flashDanger();
      syncHearts();
      return;
    }

    st.lives--;
    st.invuln = 1.95;
    st.slow = 1.15;
    st.combo = 0; st.comboTimer = 0; st.comboMult = 1;
    st.shake = Math.max(st.shake, 22 * ui);
    st.flash = 0.42; st.flashColor = C.red;
    burstSparks(hitX, hitY, 26, C.orange, { speed: 520, life: 0.65, gravity: 620, baseAng: -Math.PI / 2, spread: Math.PI * 1.75 });
    burstSparks(hitX, hitY, 14, C.red, { speed: 380, life: 0.55, gravity: 480 });
    burstDots(hitX, hitY, 14, C.red, { speed: 260, size: 6, life: 0.6, gravity: 150 });
    for (let i = 0; i < 6; i++) addSmoke(hitX + rand(-26, 26), hitY + rand(-24, 18), { size: rand(18, 34) * ui, life: rand(0.7, 1.2), color: [50, 28, 74] });
    addRing(hitX, hitY, 16 * ui, 150 * ui, C.red, 4.5 * ui, 0.7, 0.45);
    burstShards(hitX, hitY, 14, [C.red, C.orange, C.gold]);
    addText(st.player.x * v.xBase + v.cx, v.playY - 110 * v.bikeK, '-1 OGNIWO', '#ff6b91', 25 * ui, 1.15);
    audio.hit();
    flashDanger();
    if (st.lives > 0) syncHearts(st.lives);
    if (st.lives <= 0) { syncHearts(0); startCrash(); }
  }

  function completeMilestone() {
    st.deliveries++;
    const bonus = Math.round(500 * st.comboMult * (vehicle().scoreMul || 1));
    st.score += bonus;
    st.energy = Math.min(100, st.energy + 18);
    let line = `+${fmt(bonus)} PKT · NITRO +18`;
    if (st.deliveries % 2 === 0 && st.lives < 3) {
      st.lives++;
      line = `+${fmt(bonus)} PKT · +1 OGNIWO`;
      syncHearts(st.lives - 1);
      if (dom.heartEls[st.lives - 1]) {
        dom.heartEls[st.lives - 1].classList.remove('is-hit');
        void dom.heartEls[st.lives - 1].offsetWidth;
        dom.heartEls[st.lives - 1].classList.add('is-hit');
      }
    }
    st.nextMilestone += CFG.MILESTONE_STEP;
    showBanner(`DOSTAWA #${st.deliveries} DOSTARCZONA`, line, true);
    audio.milestone(st.deliveries);
    const ps = screenOfPlayer();
    const ui = v.ui;
    burstDots(ps.x, ps.y, 20, C.gold, { speed: 380, size: 6, life: 0.95, gravity: 230, spread: TAU });
    burstDots(ps.x, ps.y, 10, C.pink, { speed: 300, size: 5, life: 0.85, gravity: 180, spread: TAU });
    addRing(ps.x, v.playY - 16 * v.bikeK, 24 * ui, 180 * ui, C.gold, 4 * ui, 0.52, 0.55);
    st.flash = Math.max(st.flash, 0.12); st.flashColor = C.gold;
  }

  function updateEntities(dt, roadRate) {
    const pl = st.player;
    const playerHw = st.playerHw || CFG.PLAYER_HW;
    for (let i = st.entities.length - 1; i >= 0; i--) {
      const e = st.entities[i];
      const prevZ = e.z;
      e.z -= roadRate * (e.rel ?? 1) * dt;

      if (e.kind === 'pickup') {
        // delikatny magnes
        if (e.z < 2.0 && e.z > -0.4) {
          const dx = pl.x - e.x;
          if (Math.abs(dx) < 0.72) e.x += dx * Math.min(1, dt * 3.6);
        }
        if (e.z >= -0.45 && e.z <= 0.42 && Math.abs(e.x - pl.x) < (e.hw || 0.22) + playerHw) {
          st.entities.splice(i, 1);
          collectPickup(e);
          continue;
        }
        if (e.z < -0.95) st.entities.splice(i, 1);
      } else {
        if (e.hit) {
          if (e.z < -1.7) st.entities.splice(i, 1);
          continue;
        }
        const half = (e.hw || 0.3) + playerHw;
        const dx = e.x - pl.x;
        if (e.z >= -0.34 && e.z <= 0.38 && Math.abs(dx) < half + 0.02) {
          if (st.invuln <= 0) {
            handleObstacleHit(e);
            if (st.mode !== 'playing') return;
          }
        }
        if (!e.nearDone && prevZ > 0 && e.z <= 0) {
          e.nearDone = true;
          if (st.invuln <= 0 && st.mode === 'playing' && Math.abs(dx) >= half + 0.02 && Math.abs(dx) < half + 0.34) nearMiss(e);
        }
        if (e.z < -1.8) st.entities.splice(i, 1);
      }
    }
  }

  // ── katastrofa ──────────────────────────────────────────
  function emitCrashParticle(dt) {
    st.crashAcc = (st.crashAcc || 0) + dt * 34;
    while (st.crashAcc >= 1) {
      st.crashAcc -= 1;
      const pos = st.crashPos || { x: v.cx, y: v.playY - 40 };
      const ui = v.ui;
      addSmoke(pos.x + rand(-34, 34) * ui, pos.y + rand(-24, 20) * ui, {
        vx: rand(-30, 30), vy: rand(-80, -26), size: rand(26, 52) * ui, life: rand(0.8, 1.6),
        color: Math.random() < 0.5 ? [58, 32, 86] : [34, 22, 64]
      });
      if (Math.random() < 0.55) {
        burstDots(pos.x + rand(-30, 30) * ui, pos.y + rand(-20, 20) * ui, 1, Math.random() < 0.5 ? C.orange : C.red, {
          speed: 100, size: 5 * ui, life: 0.5, gravity: -80, spread: TAU
        });
      }
    }
  }

  function startCrash() {
    st.mode = 'crashing';
    st.boosting = false;
    st.boostLocked = false;
    st.crashTimer = 1.0;
    st.crashSmoke = 1.5;
    st.crashAcc = 0;
    st.combo = 0; st.comboTimer = 0; st.comboMult = 1; st.shield = 0;
    st.invuln = 0; st.slow = 0;
    st.lastRunNewRecord = false;
    const ps = screenOfPlayer();
    st.crashPos = { x: ps.x, y: ps.y + 6 * v.bikeK };
    const ui = v.ui;
    // eksplozja
    st.flash = 0.78; st.flashColor = [255, 210, 180];
    st.shake = Math.max(st.shake, 30 * ui);
    burstSparks(ps.x, ps.y, 42, C.orange, { speed: 640, life: 0.95, gravity: 560, spread: TAU, size: 2.6 });
    burstSparks(ps.x, ps.y, 22, C.gold, { speed: 520, life: 0.8, gravity: 420, spread: TAU, size: 2 });
    burstDots(ps.x, ps.y, 24, C.pink, { speed: 420, size: 7, life: 0.9, gravity: 150, spread: TAU });
    burstDots(ps.x, ps.y, 16, C.cyan, { speed: 360, size: 6, life: 0.8, gravity: 120, spread: TAU });
    for (let i = 0; i < 10; i++) addSmoke(ps.x + rand(-36, 36), ps.y + rand(-32, 24), { size: rand(28, 56) * ui, life: rand(0.9, 1.8), color: i % 2 ? [54, 30, 82] : [34, 22, 64] });
    addRing(ps.x, ps.y, 20 * ui, 230 * ui, C.orange, 7 * ui, 0.7, 0.62);
    addRing(ps.x, ps.y, 12 * ui, 150 * ui, C.white, 3.5 * ui, 0.7, 0.42);
    burstShards(ps.x, ps.y, 26, [C.pink, C.orange, C.gold, C.cyan, C.violet]);
    hideBanner();
    dom.game.classList.remove('is-boosting');
    audio.crash();
    syncHearts();
    updateHud(true);
  }

  function finishGameOver() {
    if (st.mode === 'gameover') return;
    st.mode = 'gameover';
    st.overTimer = 0;
    st.boosting = false;
    const finalScore = Math.floor(st.score);
    const finalDist = Math.floor(Math.min(st.dist, CFG.RACE_DISTANCE));
    const finished = st.raceFinished === true;
    const finalTime = st.elapsed || 0;
    const isRecord = finished && finalScore > st.best.score;
    if (isRecord) {
      st.best = { score: finalScore, distance: finalDist, deliveries: st.deliveries };
      saveBest();
    }
    st.lastRunNewRecord = isRecord;
    if (dom.finalScore) dom.finalScore.textContent = fmt(finalScore);
    if (dom.finalTime) dom.finalTime.textContent = finished ? NK.U.fmtTime(finalTime) : 'DNF';
    dom.finalDist.textContent = `${fmt(finalDist)} / ${fmt(CFG.RACE_DISTANCE)} m`;
    dom.finalDeliveries.textContent = fmt(st.deliveries);
    dom.finalCombo.textContent = fmt(st.maxCombo);
    dom.finalSpeed.textContent = `${fmt(Math.round(st.maxSpeed * 3.6))} km/h`;
    dom.newRecord.classList.toggle('is-hidden', !isRecord || !finished);
    dom.overRecordLine.textContent = `Rekord: ${fmt(st.best.score)} pkt · ${fmt(st.best.distance)} m`;
    const overTitle = $('overTitle');
    const overKicker = $('overKicker');
    const finalLabel = $('finalLabel');
    if (overTitle) overTitle.innerHTML = finished ? 'WYŚCIG<br>UKOŃCZONY' : 'WYŚCIG<br>PRZERWANY';
    if (overKicker) overKicker.textContent = finished ? 'META · TRASA 77' : 'DNF · TRASA 77';
    if (finalLabel) finalLabel.textContent = finished ? 'CZAS WYŚCIGU' : 'NIE DOTARŁO DO METY';
    const pos = $('finalPosition');
    if (pos) pos.textContent = st.duel ? '1 na 1' : 'Solo';
    if (NK.stats && !st.duel) NK.stats.recordRace({ mode: 'solo', result: finished ? 'finish' : 'dnf', dnf: !finished, time: finished ? finalTime : 0, score: finalScore, dist: finalDist, topSpeed: st.maxSpeed, sectors: st.deliveries, vehicleId: st.vehicleId });
    updateRecordUI();
    dom.comboEl.classList.remove('is-on');
    dom.game.classList.remove('is-boosting');
    audio.gameOver();
    if (st.duel && NK.online && typeof NK.online.onDuelFinished === 'function') {
      NK.online.onDuelFinished({ score: finalScore, dist: finalDist, time: finalTime, dnf: !finished, deliveries: st.deliveries });
      return;
    }
    setVisible(dom.overScreen, true);
    setTimeout(() => { try { dom.againBtn.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }, 80);
  }

  // ── aktualizacje stanu ──────────────────────────────────
  function updateMenu(dt) {
    st.time += dt;
    st.speed = 17; st.actualSpeed = 17; st.boosting = false;
    st.travelZ += 17 * CFG.Z_PER_M * dt;
    const pl = st.player;
    const target = Math.sin(st.time * 0.6) * 0.92 + Math.sin(st.time * 0.29 + 1.4) * 0.32;
    pl.targetX = clamp(target, -1.5, 1.5);
    const prev = pl.x;
    pl.x += (pl.targetX - pl.x) * Math.min(1, dt * 2.4);
    pl.vx = dt > 0 ? (pl.x - prev) / dt : 0;
    pl.lean = damp(pl.lean, clamp(pl.vx / 4, -1, 1) * 0.18, 6, dt);
    st.shake *= Math.exp(-dt * 8);
    st.flash *= Math.exp(-dt * 5);
    updateParticles(dt);
  }

  function updatePlaying(dt, input) {
    st.elapsed += dt;
    st.time += dt;
    st.difficulty = clamp((st.dist / 2600) * 0.8 + (st.elapsed / 110) * 0.3, 0, 1);
    const vh = vehicle();
    const boostFactor = 1 + (CFG.BOOST_FACTOR - 1) * (vh.nitro || 1);

    const targetBase = (CFG.BASE_SPEED + (CFG.MAX_SPEED - CFG.BASE_SPEED) * smoothstep(0, 3000, st.dist)) * (vh.topSpeed || 1);
    st.baseSpeed = damp(st.baseSpeed, targetBase, 1.1 * (vh.accel || 1), dt);

    // nitro
    const wantBoost = input.keys.boost || input.touch.boost;
    if (st.boostLocked && st.energy >= 14) st.boostLocked = false;
    const canBoost = wantBoost && !st.boostLocked && st.energy > 0;
    if (canBoost && !st.boosting) {
      audio.boostStart();
      const ps = screenOfPlayer();
      addRing(ps.x, v.playY - 8 * v.bikeK, 16 * v.ui, 92 * v.ui, C.cyan, 3 * v.ui, 0.55, 0.38);
    }
    st.boosting = canBoost;
    if (st.boosting) {
      st.energy -= CFG.BOOST_DRAIN * (vh.drain || 1) * dt;
      if (st.energy <= 0) { st.energy = 0; st.boostLocked = true; st.boosting = false; }
    } else {
      st.energy = Math.min(100, st.energy + CFG.ENERGY_REGEN * (vh.regen || 1) * dt);
    }

    // prędkość
    st.slow = Math.max(0, st.slow - dt * 1.5);
    const slowFactor = 1 - 0.36 * Math.min(1, st.slow);
    const targetActual = st.baseSpeed * (st.boosting ? boostFactor : 1) * slowFactor;
    st.actualSpeed = damp(st.actualSpeed, targetActual, st.boosting ? 4.6 : 3.0, dt);
    if (st.actualSpeed > st.maxSpeed) st.maxSpeed = st.actualSpeed;
    st.speed = st.actualSpeed;
    const roadRate = st.actualSpeed * CFG.Z_PER_M;
    st.dist += st.actualSpeed * dt;
    if (st.dist >= CFG.RACE_DISTANCE) {
      st.dist = CFG.RACE_DISTANCE;
      st.raceFinished = true;
      st.raceDnf = false;
      finishGameOver();
      updateHud(true);
      return;
    }
    st.travelZ += roadRate * dt;

    // timery
    st.invuln = Math.max(0, st.invuln - dt);
    st.flash *= Math.exp(-dt * 4.8);
    st.shake *= Math.exp(-dt * 6.2);
    if (st.combo > 0) {
      st.comboTimer -= dt;
      if (st.comboTimer <= 0) { st.combo = 0; st.comboTimer = 0; st.comboMult = 1; }
    }

    // sterowanie
    const pl = st.player;
    const steerPower = CFG.STEER_SPEED * (vh.handling || 1);
    const steer = (input.keys.right || input.touch.right ? 1 : 0) - (input.keys.left || input.touch.left ? 1 : 0);
    if (steer !== 0) pl.targetX = clamp(pl.targetX + steer * steerPower * dt, -CFG.MAX_X, CFG.MAX_X);
    const prevX = pl.x;
    pl.x = damp(pl.x, pl.targetX, 13 * (0.88 + 0.12 * (vh.handling || 1)), dt);
    pl.vx = dt > 0 ? (pl.x - prevX) / dt : 0;
    pl.lean = damp(pl.lean, clamp(pl.vx / steerPower, -1, 1) * 0.2, 12, dt);

    // wynik
    st.score += st.actualSpeed * dt * 1.05 * st.comboMult * (st.boosting ? 1.25 : 1) * (vh.scoreMul || 1);
    while (st.dist >= st.nextMilestone) completeMilestone();

    // spawn (w pojedynku wspólny, deterministyczny generator trasy)
    st.spawnGap -= roadRate * dt;
    if (st.spawnGap <= 0) {
      const rng = st.duel && st.duel.rng;
      const prevRandom = Math.random;
      if (rng) Math.random = rng;
      try {
        spawnPattern();
        const d = st.difficulty;
        const gap = (4.9 - 1.95 * d) * (0.88 + Math.random() * 0.26);
        st.spawnGap = Math.max(2.85, gap);
      } finally {
        if (rng) Math.random = prevRandom;
      }
    }

    updateEntities(dt, roadRate);
    if (st.mode !== 'playing') { updateHud(true); return; }

    updateParticles(dt);
    st.exhaustAcc += dt * (st.boosting ? 60 : 17);
    while (st.exhaustAcc >= 1) { st.exhaustAcc -= 1; emitExhaustParticle(); }

    if (!st.hintHidden && st.elapsed > 7) {
      st.hintHidden = true;
      dom.hintEl.classList.add('is-faded');
    }
    updateHud();
  }

  function updateCrashing(dt) {
    st.time += dt;
    st.crashTimer -= dt;
    st.actualSpeed = damp(st.actualSpeed, 7, 2.2, dt);
    st.speed = st.actualSpeed;
    const roadRate = st.actualSpeed * CFG.Z_PER_M;
    st.travelZ += roadRate * dt;
    for (let i = st.entities.length - 1; i >= 0; i--) {
      const e = st.entities[i];
      e.z -= roadRate * (e.rel ?? 1) * dt;
      if (e.z < -1.9) st.entities.splice(i, 1);
    }
    st.shake *= Math.exp(-dt * 4.2);
    st.flash *= Math.exp(-dt * 2.6);
    if (st.crashSmoke > 0) { st.crashSmoke -= dt; emitCrashParticle(dt); }
    updateParticles(dt);
    if (st.crashTimer <= 0) finishGameOver();
  }

  function updateGameOver(dt) {
    st.time += dt;
    st.overTimer += dt;
    st.actualSpeed = damp(st.actualSpeed, 6, 1.2, dt);
    st.speed = st.actualSpeed;
    const roadRate = st.actualSpeed * CFG.Z_PER_M;
    st.travelZ += roadRate * dt;
    for (let i = st.entities.length - 1; i >= 0; i--) {
      const e = st.entities[i];
      e.z -= roadRate * (e.rel ?? 1) * dt;
      if (e.z < -1.9) st.entities.splice(i, 1);
    }
    st.shake *= Math.exp(-dt * 5);
    st.flash *= Math.exp(-dt * 4);
    if (st.crashSmoke > 0) { st.crashSmoke -= dt; emitCrashParticle(dt); }
    updateParticles(dt);
  }

  NK.play = {
    loadBest, saveBest, updateRecordUI, setVisible, syncHearts, updateHud, showBanner, hideBanner, popCombo, flashDanger,
    spawnPattern, updateMenu, updatePlaying, updateCrashing, updateGameOver, updateParticles,
    finishGameOver, startCrash, collectPickup, handleObstacleHit, obstaclesConflict, entityScreen,
    addText, addRing, burstDots, burstSparks, addSmoke, burstShards, multiplier
  };

  loadBest();
})();
