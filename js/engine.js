/* NEONOWY KURIER — rdzeń: stałe, matematyka, płótno, tło */
(function () {
  'use strict';
  const NK = window.NK = window.NK || {};

  // ── stałe świata ────────────────────────────────────────
  const CFG = {
    LANES: 5,
    LANE_STEP: 0.92,
    ROAD_HALF: 2.3,
    MAX_X: 2.02,
    FAR_Z: 18,
    SPAWN_Z: 16.5,
    ZK: 1.75,
    Z_PER_M: 0.14,
    COMBO_TIME: 5.0,
    MILESTONE_STEP: 375,
    RACE_DISTANCE: 1500,
    STEER_SPEED: 7.1,
    BASE_SPEED: 30,
    MAX_SPEED: 56,
    BOOST_FACTOR: 1.34,
    BOOST_DRAIN: 24,
    ENERGY_REGEN: 4.8,
    PLAYER_HW: 0.215
  };
  NK.CFG = CFG;

  const C = {
    cyan: [91, 231, 255],
    pink: [255, 61, 154],
    gold: [255, 200, 74],
    orange: [255, 138, 61],
    violet: [160, 110, 255],
    teal: [88, 255, 230],
    red: [255, 70, 100],
    white: [255, 244, 255],
    yellow: [255, 228, 120],
    lime: [150, 255, 130]
  };
  NK.C = C;

  // ── matematyka ──────────────────────────────────────────
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));
  const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
  const randInt = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const TAU = Math.PI * 2;
  const fmt = (n) => Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  function fmtTime(sec, digits = 3) {
    const n = Math.max(0, Number.isFinite(Number(sec)) ? Number(sec) : 0);
    if (n >= 60) {
      const m = Math.floor(n / 60);
      const rem = n - m * 60;
      const whole = Math.floor(rem);
      const frac = Math.round((rem - whole) * Math.pow(10, digits));
      const carry = frac >= Math.pow(10, digits);
      const s = carry ? whole + 1 : whole;
      const f = carry ? 0 : frac;
      return `${m}:${String(s).padStart(2, '0')}.${String(f).padStart(digits, '0')}`;
    }
    return `${n.toFixed(digits)} s`;
  }
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const lanes = [];
  for (let i = 0; i < CFG.LANES; i++) lanes.push((i - (CFG.LANES - 1) / 2) * CFG.LANE_STEP);
  NK.LANES = lanes;

  NK.U = { clamp, lerp, damp, smoothstep, rand, randInt, pick, TAU, fmt, fmtTime, rgba, mulberry32, shuffled };

  // ── stan gry ────────────────────────────────────────────
  NK.state = {
    mode: 'menu',
    time: 0,
    elapsed: 0,
    travelZ: 0,
    speed: 18,
    baseSpeed: CFG.BASE_SPEED,
    actualSpeed: 18,
    dist: 0,
    score: 0,
    lives: 3,
    shield: 0,
    energy: 55,
    boosting: false,
    boostLocked: false,
    combo: 0,
    comboTimer: 0,
    comboMult: 1,
    maxCombo: 0,
    maxSpeed: 0,
    deliveries: 0,
    nextMilestone: CFG.MILESTONE_STEP,
    lastPowerDist: -999,
    invuln: 0,
    slow: 0,
    shake: 0,
    flash: 0,
    flashColor: C.red,
    crashTimer: 0,
    overTimer: 0,
    crashSmoke: 0,
    crashAcc: 0,
    lastNearMiss: -999,
    lastRunNewRecord: false,
    player: { x: 0, targetX: 0, vx: 0, lean: 0 },
    vehicleId: 'bike',
    playerHw: CFG.PLAYER_HW,
    duel: null,
    raceFinished: false,
    raceDnf: false,
    runId: 0,
    entities: [],
    particles: [],
    speedLines: [],
    rain: [],
    skyCars: [],
    spawnGap: 4.2,
    difficulty: 0,
    introDone: false,
    exhaustAcc: 0,
    nextId: 1,
    drag: null,
    best: { score: 0, distance: 0, deliveries: 0 },
    bannerTimer: null,
    hintHidden: false
  };

  // ── widok / płótno ──────────────────────────────────────
  const view = NK.view = {
    W: 1, H: 1, DPR: 1, cx: 0, horizonY: 0, playY: 0, xBase: 1, bikeK: 1,
    scaleY: 1, ui: 1, short: false, bg: null, canvas: null, ctx: null
  };

  const glowCache = {};
  function getGlow(c) {
    const key = c.join(',');
    if (glowCache[key]) return glowCache[key];
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const g = cv.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, `rgba(${key},1)`);
    grd.addColorStop(0.22, `rgba(${key},.72)`);
    grd.addColorStop(0.5, `rgba(${key},.28)`);
    grd.addColorStop(1, `rgba(${key},0)`);
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    glowCache[key] = cv;
    return cv;
  }
  function drawGlow(ctx, c, x, y, r, alpha = 1, comp = 'lighter') {
    if (r <= 0 || alpha <= 0) return;
    const s = getGlow(c);
    ctx.save();
    ctx.globalCompositeOperation = comp;
    ctx.globalAlpha *= alpha;
    ctx.drawImage(s, x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }
  NK.getGlow = getGlow;
  NK.drawGlow = drawGlow;

  function pAt(z) { return 1 / (1 + z / CFG.ZK); }
  function gyAt(p) { return view.horizonY + (view.playY - view.horizonY) * p; }
  function projX(worldX, z, p) {
    const off = curveOffset(z);
    return view.cx + (worldX + off) * view.xBase * p;
  }
  function curveOffset(z) {
    const ph = NK.state.travelZ * 0.045;
    return 1.9 * (Math.sin(ph + z * 0.085) - Math.sin(ph));
  }
  NK.pAt = pAt;
  NK.gyAt = gyAt;
  NK.projX = projX;
  NK.curveOffset = curveOffset;

  // ── tło (cache) ─────────────────────────────────────────
  function buildBackground() {
    const { W, H, DPR, horizonY } = view;
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(W * DPR));
    cv.height = Math.max(1, Math.round(H * DPR));
    const b = cv.getContext('2d');
    b.setTransform(DPR, 0, 0, DPR, 0, 0);
    const rnd = mulberry32(2088);
    const hs = clamp(H / 900, 0.62, 1.35);

    // niebo
    let g = b.createLinearGradient(0, 0, 0, horizonY + 2);
    g.addColorStop(0, '#040216');
    g.addColorStop(0.3, '#0e0736');
    g.addColorStop(0.58, '#2b1160');
    g.addColorStop(0.8, '#6b1f78');
    g.addColorStop(0.94, '#c93c78');
    g.addColorStop(1, '#ff7e72');
    b.fillStyle = g;
    b.fillRect(0, 0, W, horizonY + 2);

    // gwiazdy
    for (let i = 0; i < 150; i++) {
      const x = rnd() * W;
      const y = rnd() * horizonY * 0.82;
      const r = 0.4 + rnd() * 1.25;
      const a = (0.18 + rnd() * 0.7) * (1 - y / horizonY * 0.75);
      b.fillStyle = rnd() < 0.22 ? `rgba(255,205,190,${a})` : rnd() < 0.5 ? `rgba(180,220,255,${a})` : `rgba(255,255,255,${a})`;
      b.beginPath();
      b.arc(x, y, r, 0, TAU);
      b.fill();
      if (rnd() < 0.14) {
        b.strokeStyle = `rgba(255,255,255,${a * 0.5})`;
        b.lineWidth = 0.7;
        b.beginPath();
        b.moveTo(x - r * 3.5, y); b.lineTo(x + r * 3.5, y);
        b.moveTo(x, y - r * 3.5); b.lineTo(x, y + r * 3.5);
        b.stroke();
      }
    }

    // smugi chmur
    for (let i = 0; i < 7; i++) {
      const cx = rnd() * W;
      const cy = horizonY * (0.45 + rnd() * 0.42);
      const rx = W * (0.12 + rnd() * 0.22);
      const ry = (6 + rnd() * 13) * hs;
      const cg = b.createRadialGradient(cx, cy, 0, cx, cy, rx);
      cg.addColorStop(0, i % 2 ? 'rgba(255,90,160,.16)' : 'rgba(110,90,255,.15)');
      cg.addColorStop(1, 'rgba(80,40,150,0)');
      b.save();
      b.translate(cx, cy);
      b.scale(1, ry / rx);
      b.fillStyle = cg;
      b.beginPath();
      b.arc(0, 0, rx, 0, TAU);
      b.fill();
      b.restore();
    }

    // słońce z pasami
    const sunX = W * (W > 720 ? 0.695 : 0.62);
    const sunR = Math.min(W * 0.235, H * 0.135);
    const sunY = horizonY - Math.min(H * 0.058, 46);
    {
      const halo = b.createRadialGradient(sunX, sunY, sunR * 0.4, sunX, sunY, sunR * 2.9);
      halo.addColorStop(0, 'rgba(255,170,90,.38)');
      halo.addColorStop(0.45, 'rgba(255,80,140,.18)');
      halo.addColorStop(1, 'rgba(255,60,160,0)');
      b.fillStyle = halo;
      b.fillRect(sunX - sunR * 3, sunY - sunR * 3, sunR * 6, sunR * 6);
    }
    const sc = document.createElement('canvas');
    sc.width = sc.height = Math.ceil(sunR * 2 + 4);
    const s = sc.getContext('2d');
    const sr = sunR;
    const sg = s.createLinearGradient(0, 2, 0, sr * 2);
    sg.addColorStop(0, '#fff6b0');
    sg.addColorStop(0.3, '#ffd35a');
    sg.addColorStop(0.58, '#ff8a4c');
    sg.addColorStop(0.8, '#ff4b7e');
    sg.addColorStop(1, '#d23aa8');
    s.fillStyle = sg;
    s.beginPath();
    s.arc(sr + 1, sr + 1, sr, 0, TAU);
    s.fill();
    s.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 7; i++) {
      const yy = sr + 1 + sr * (0.08 + i * 0.135);
      const th = sr * (0.028 + i * 0.016);
      s.fillRect(0, yy, sc.width, th);
    }
    b.drawImage(sc, sunX - sr - 1, sunY - sr - 1, sr * 2 + 2, sr * 2 + 2);
    // odblask horyzontu pod słońcem
    const hg = b.createLinearGradient(0, horizonY - 60 * hs, 0, horizonY + 2);
    hg.addColorStop(0, 'rgba(255,110,130,0)');
    hg.addColorStop(1, 'rgba(255,136,126,.42)');
    b.fillStyle = hg;
    b.fillRect(sunX - sunR * 2.2, horizonY - 60 * hs, sunR * 4.4, 62 * hs);

    // dalsza linia miasta
    const farH = [];
    let x = -24;
    while (x < W + 24) {
      const bw = (W / 17) * (0.55 + rnd() * 0.85);
      const bh = (28 + Math.pow(rnd(), 1.5) * 118) * hs * (W < 620 ? 0.82 : 1);
      farH.push({ x, w: bw, h: bh, seed: rnd() });
      x += bw * 0.84;
    }
    farH.forEach((o) => {
      const top = horizonY - o.h;
      const fg = b.createLinearGradient(0, top, 0, horizonY);
      fg.addColorStop(0, '#34175f');
      fg.addColorStop(1, '#241048');
      b.fillStyle = fg;
      b.fillRect(o.x, top, o.w, o.h + 2);
      if (o.seed > 0.55) {
        b.fillStyle = '#2c1358';
        b.fillRect(o.x + o.w * 0.22, top - o.h * 0.08, o.w * 0.56, o.h * 0.09);
        if (o.seed > 0.8) {
          b.fillStyle = 'rgba(255,120,190,.55)';
          b.fillRect(o.x + o.w * 0.48, top - o.h * 0.22, Math.max(1, o.w * 0.025), o.h * 0.15);
        }
      }
      b.strokeStyle = 'rgba(255,130,210,.28)';
      b.lineWidth = 1;
      b.beginPath();
      b.moveTo(o.x, top + 0.5);
      b.lineTo(o.x + o.w, top + 0.5);
      b.stroke();
      const cols = Math.max(2, Math.floor(o.w / 10));
      const rows = Math.max(2, Math.floor(o.h / 13));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (rnd() < 0.26) {
            const warm = rnd();
            b.fillStyle = warm < 0.5 ? 'rgba(255,205,130,.62)' : warm < 0.8 ? 'rgba(255,120,190,.55)' : 'rgba(110,225,255,.6)';
            const ww = Math.max(1.2, o.w / cols * 0.42);
            const wh = Math.max(1.4, o.h / rows * 0.4);
            b.fillRect(o.x + (c + 0.3) * (o.w / cols), top + (r + 0.35) * (o.h / rows), ww, wh);
          }
        }
      }
    });

    // Pałac Kultury i Nauki (inspirowany) — charakterystyczna wieża
    drawPalace(b, W * (W > 700 ? 0.555 : 0.57), horizonY, clamp(W / 1380, 0.58, 1.05) * hs);

    // bliższa linia miasta
    x = -20;
    while (x < W + 20) {
      const bw = (W / 12) * (0.6 + rnd() * 0.8);
      const edge = Math.abs((x + bw / 2) - W / 2) / (W / 2);
      const bh = (18 + rnd() * 56 + edge * edge * 46) * hs;
      const top = horizonY - bh;
      const ng = b.createLinearGradient(0, top, 0, horizonY);
      ng.addColorStop(0, '#160b38');
      ng.addColorStop(1, '#0b0622');
      b.fillStyle = ng;
      b.fillRect(x, top, bw, bh + 2);
      if (rnd() < 0.45) {
        b.fillStyle = '#120931';
        b.fillRect(x + bw * 0.18, top - bh * 0.12, bw * 0.5, bh * 0.13);
      }
      if (rnd() < 0.35) {
        b.strokeStyle = rnd() < 0.5 ? 'rgba(255,80,180,.52)' : 'rgba(91,231,255,.5)';
        b.lineWidth = 1.4;
        b.beginPath();
        b.moveTo(x + 2, top + 1);
        b.lineTo(x + bw - 2, top + 1);
        b.stroke();
      }
      const cols = Math.max(2, Math.floor(bw / 11));
      const rows = Math.max(1, Math.floor(bh / 12));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (rnd() < 0.2) {
            b.fillStyle = rnd() < 0.62 ? 'rgba(255,200,120,.58)' : 'rgba(100,225,255,.55)';
            b.fillRect(x + (c + 0.32) * (bw / cols), top + (r + 0.36) * (bh / rows), Math.max(1.2, bw / cols * 0.4), Math.max(1.3, bh / rows * 0.38));
          }
        }
      }
      x += bw * 0.9;
    }

    // mgła na horyzoncie
    const fog = b.createLinearGradient(0, horizonY - 42 * hs, 0, horizonY + 20);
    fog.addColorStop(0, 'rgba(255,110,155,0)');
    fog.addColorStop(0.55, 'rgba(255,124,150,.28)');
    fog.addColorStop(1, 'rgba(255,124,150,0)');
    b.fillStyle = fog;
    b.fillRect(0, horizonY - 42 * hs, W, 70 * hs);

    // ziemia
    g = b.createLinearGradient(0, horizonY, 0, H);
    g.addColorStop(0, '#1d0c42');
    g.addColorStop(0.25, '#120934');
    g.addColorStop(0.6, '#0a0522');
    g.addColorStop(1, '#050213');
    b.fillStyle = g;
    b.fillRect(0, horizonY, W, H - horizonY);

    // dalekie łuny
    let rg = b.createRadialGradient(W * 0.12, horizonY + 42, 0, W * 0.12, horizonY + 42, W * 0.32);
    rg.addColorStop(0, 'rgba(91,231,255,.1)');
    rg.addColorStop(1, 'rgba(91,231,255,0)');
    b.fillStyle = rg; b.fillRect(0, horizonY, W * 0.5, H - horizonY);
    rg = b.createRadialGradient(W * 0.9, horizonY + 48, 0, W * 0.9, horizonY + 48, W * 0.34);
    rg.addColorStop(0, 'rgba(255,61,154,.13)');
    rg.addColorStop(1, 'rgba(255,61,154,0)');
    b.fillStyle = rg; b.fillRect(W * 0.5, horizonY, W * 0.5, H - horizonY);

    view.bg = cv;
  }

  function drawPalace(b, px, baseY, sc) {
    b.save();
    b.translate(px, baseY);
    b.scale(sc, sc);
    const body = '#211046';
    const dark = '#190b3a';
    const edge = 'rgba(255,130,215,.45)';

    // główna bryła z czterema skrzydłami
    b.fillStyle = dark;
    b.fillRect(-58, -72, 116, 72);
    b.fillStyle = body;
    b.fillRect(-42, -120, 84, 120);
    // narożne wieżyczki
    b.fillStyle = dark;
    b.fillRect(-58, -96, 17, 96);
    b.fillRect(41, -96, 17, 96);
    b.fillStyle = '#2a1554';
    b.fillRect(-64, -90, 20, 90);
    b.fillRect(44, -90, 20, 90);
    b.beginPath(); b.moveTo(-64, -90); b.lineTo(-54, -104); b.lineTo(-44, -90); b.closePath(); b.fill();
    b.beginPath(); b.moveTo(44, -90); b.lineTo(54, -104); b.lineTo(64, -90); b.closePath(); b.fill();
    // piętra wieży
    b.fillStyle = body;
    b.fillRect(-29, -150, 58, 36);
    b.fillStyle = '#28134f';
    b.fillRect(-21, -172, 42, 26);
    b.fillStyle = '#31195c';
    b.fillRect(-12, -196, 24, 28);
    b.fillStyle = '#3a1e69';
    b.fillRect(-5, -214, 10, 22);
    // iglica
    b.strokeStyle = '#d6b6ff';
    b.lineWidth = 2;
    b.beginPath(); b.moveTo(0, -214); b.lineTo(0, -262); b.stroke();
    b.fillStyle = '#ff6f9f';
    b.beginPath(); b.arc(0, -228, 2.2, 0, TAU); b.fill();
    const bg = b.createRadialGradient(0, -228, 0, 0, -228, 12);
    bg.addColorStop(0, 'rgba(255,90,150,.6)'); bg.addColorStop(1, 'rgba(255,90,150,0)');
    b.fillStyle = bg; b.beginPath(); b.arc(0, -228, 12, 0, TAU); b.fill();
    // zegary
    b.fillStyle = 'rgba(255,225,160,.75)';
    b.beginPath(); b.arc(0, -137, 7, 0, TAU); b.fill();
    b.strokeStyle = 'rgba(50,25,80,.9)'; b.lineWidth = 1.6;
    b.beginPath(); b.moveTo(0, -137); b.lineTo(0, -142); b.moveTo(0, -137); b.lineTo(4, -135); b.stroke();
    // podświetlenia krawędzi
    b.strokeStyle = edge; b.lineWidth = 1;
    b.beginPath();
    b.moveTo(-42, -120); b.lineTo(42, -120);
    b.moveTo(-29, -150); b.lineTo(29, -150);
    b.moveTo(-21, -172); b.lineTo(21, -172);
    b.moveTo(-12, -196); b.lineTo(12, -196);
    b.stroke();
    // okna
    for (let r = 0; r < 9; r++) {
      for (let c = -5; c <= 5; c++) {
        if (Math.abs(c) === 5 && r < 3) continue;
        if ((r * 7 + c * 3 + 40) % 5 < 2) {
          b.fillStyle = (r + c) % 3 === 0 ? 'rgba(255,150,200,.62)' : 'rgba(255,215,140,.62)';
          b.fillRect(c * 7 - 1.5, -112 + r * 11, 3, 4.5);
        }
      }
    }
    b.restore();
  }

  // ── rozmiar / inicjalizacja płótna ──────────────────────
  function resize() {
    const canvas = view.canvas;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const W = Math.max(280, Math.round(rect.width || window.innerWidth));
    const H = Math.max(280, Math.round(rect.height || window.innerHeight));
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    view.W = W; view.H = H; view.DPR = DPR;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    const short = H < 560 && W > H;
    view.short = short;
    view.cx = W / 2;
    view.horizonY = H * (short ? 0.335 : 0.39);
    view.playY = H * (short ? 0.68 : 0.762);
    view.scaleY = (view.playY - view.horizonY) / H;
    const widthAtPlayer = Math.min(W * 0.9, H * (short ? 1.26 : 1.16));
    view.xBase = widthAtPlayer / (CFG.ROAD_HALF * 2);
    view.bikeK = view.xBase / 150;
    view.ui = clamp(W / 1200, 0.72, 1.12);
    buildBackground();
    initAtmosphere();
    if (NK.onResize) NK.onResize();
  }

  function initAtmosphere() {
    const st = NK.state, { W, H } = view;
    // smugi prędkości
    st.speedLines = [];
    const n = W < 600 ? 18 : 26;
    for (let i = 0; i < n; i++) {
      st.speedLines.push({
        a: rand(0, TAU), r: rand(0.15, 1.15), sp: rand(0.55, 1.3), len: rand(0.045, 0.13),
        w: rand(1, 2.3), c: i % 3 === 0 ? C.pink : i % 3 === 1 ? C.cyan : C.white, k: rand(0.5, 1)
      });
    }
    // deszcz
    st.rain = [];
    const rn = W < 600 ? 42 : 72;
    for (let i = 0; i < rn; i++) {
      st.rain.push({ x: rand(0, W), y: rand(0, H), len: rand(9, 24), sp: rand(0.7, 1.35), a: rand(0.08, 0.28) });
    }
    // brak ruchu NPC — niebo pozostaje czyste
    st.skyCars = [];
  }

  NK.resize = resize;
  NK.buildBackground = buildBackground;
})();
