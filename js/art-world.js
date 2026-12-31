/* NEONOWY KURIER — świat: droga, dekoracje, przeszkody, pickupy, atmosfera */
(function () {
  'use strict';
  const NK = window.NK;
  const { clamp, lerp, rand, TAU, smoothstep } = NK.U;
  const { CFG, C } = NK;
  const art = NK.art = NK.art || {};

  const CAR_STYLES = NK.CAR_STYLES = [
    { light: '#ff9dbb', body: '#ff4f7d', dark: '#7a1846', trim: C.pink },
    { light: '#8ff4ff', body: '#23b9d6', dark: '#0b4a63', trim: C.cyan },
    { light: '#ffe08a', body: '#ffb23e', dark: '#8b4c10', trim: C.gold },
    { light: '#c9b1ff', body: '#8f63ff', dark: '#3e2188', trim: C.violet },
    { light: '#a5ffd0', body: '#38cf8b', dark: '#165e40', trim: C.lime },
    { light: '#ffb59c', body: '#ff6f4f', dark: '#7e2d20', trim: C.orange }
  ];

  const BILLBOARDS = [
    { text: 'MOKOTÓW', sub: 'DZIELNICA PRZYSZŁOŚCI', c: C.pink },
    { text: 'PRAGA', sub: 'PO DRUGIEJ STRONIE NOCY', c: C.cyan },
    { text: 'DOSTAWA 24/7', sub: 'NEONOWY KURIER', c: C.gold },
    { text: 'WARSZAWA', sub: 'MIASTO, KTÓRE NIE ŚPI', c: C.violet },
    { text: 'TRASA 77', sub: 'CENTRUM · 2 KM', c: C.cyan },
    { text: 'NOCĄ JEDZIESZ SZYBCIEJ', sub: 'VISTULA ENERGY', c: C.orange }
  ];
  const GANTRIES = [
    { text: 'TRASA 77', c: C.cyan },
    { text: 'CENTRUM', c: C.gold },
    { text: 'MOKOTÓW', c: C.pink }
  ];

  function rr(c, x, y, w, h, r) {
    const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.arcTo(x + w, y, x + w, y + h, rad);
    c.arcTo(x + w, y + h, x, y + h, rad);
    c.arcTo(x, y + h, x, y, rad);
    c.arcTo(x, y, x + w, y, rad);
    c.closePath();
  }
  art.rr = rr;

  function fillQuad(c, x1, y1, x2, y2, x3, y3, x4, y4, color) {
    c.beginPath();
    c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.lineTo(x4, y4);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }

  // ── niebo: latające pojazdy ──────────────────────────────
  art.drawSkyCars = function (dt) {
    const st = NK.state, v = NK.view, c = v.ctx;
    const { W, H } = v;
    for (const car of st.skyCars) {
      car.x += car.dir * car.speed * dt;
      const bob = Math.sin(st.time * 0.8 + car.phase) * 2.5;
      const y = car.y + bob;
      if (car.dir > 0 && car.x > W + 60) { car.x = -50; car.y = rand(H * 0.06, H * 0.3); }
      if (car.dir < 0 && car.x < -60) { car.x = W + 50; car.y = rand(H * 0.06, H * 0.3); }
      const len = 16 * car.size;
      const glow = c.createLinearGradient(car.x - car.dir * len * 3, 0, car.x, 0);
      glow.addColorStop(0, NK.U.rgba(car.color, 0));
      glow.addColorStop(1, NK.U.rgba(car.color, 0.42));
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.strokeStyle = glow;
      c.lineWidth = 3 * car.size;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(car.x - car.dir * len * 3, y + 1.5);
      c.lineTo(car.x, y);
      c.stroke();
      NK.drawGlow(c, car.color, car.x, y, 16 * car.size, 0.7);
      c.fillStyle = 'rgba(255,248,255,.92)';
      rr(c, car.x - len * 0.5, y - 2.2 * car.size, len, 4.4 * car.size, 2.2 * car.size);
      c.fill();
      c.fillStyle = NK.U.rgba(car.color, 0.9);
      rr(c, car.x - len * 0.3, y - 1.2 * car.size, len * 0.6, 2.4 * car.size, 1.2 * car.size);
      c.fill();
      c.restore();
    }
  };

  // ── droga ────────────────────────────────────────────────
  art.drawRoad = function () {
    const st = NK.state, v = NK.view, c = v.ctx;
    const { W, H, cx, horizonY, playY, xBase } = v;
    const span = playY - horizonY;
    const tz = st.travelZ;
    const FAR = CFG.FAR_Z + 0.6, END = -1.25, STEP = 0.5;

    for (let zf = FAR; zf > END; zf -= STEP) {
      const zn = Math.max(END, zf - STEP);
      const pf = NK.pAt(zf), pn = NK.pAt(zn);
      const of = NK.curveOffset(zf), on = NK.curveOffset(zn);
      const yf = horizonY + span * pf - 0.55;
      const yn = horizonY + span * pn + 0.35;
      const seg = Math.floor((tz + zf) / 2.4);
      const alt = ((seg % 2) + 2) % 2;
      const X = (x, p, o) => cx + (x + o) * xBase * p;
      const RH = CFG.ROAD_HALF;

      // pobocza
      fillQuad(c, X(-3.5, pf, of), yf, X(-RH, pf, of), yf, X(-RH, pn, on), yn, X(-3.5, pn, on), yn, alt ? '#140b32' : '#100829');
      fillQuad(c, X(RH, pf, of), yf, X(3.5, pf, of), yf, X(3.5, pn, on), yn, X(RH, pn, on), yn, alt ? '#140b32' : '#100829');

      // asfalt
      fillQuad(c, X(-RH, pf, of), yf, X(RH, pf, of), yf, X(RH, pn, on), yn, X(-RH, pn, on), yn, alt ? '#1a113a' : '#160e32');

      // neonowe krawędzie
      const ew = 0.16, cw = 0.05;
      fillQuad(c, X(-RH, pf, of), yf, X(-RH + ew, pf, of), yf, X(-RH + ew, pn, on), yn, X(-RH, pn, on), yn, 'rgba(255,70,180,.2)');
      fillQuad(c, X(-RH, pf, of), yf, X(-RH + cw, pf, of), yf, X(-RH + cw, pn, on), yn, X(-RH, pn, on), yn, 'rgba(255,118,205,.92)');
      fillQuad(c, X(RH - ew, pf, of), yf, X(RH, pf, of), yf, X(RH, pn, on), yn, X(RH - ew, pn, on), yn, 'rgba(80,225,255,.2)');
      fillQuad(c, X(RH - cw, pf, of), yf, X(RH, pf, of), yf, X(RH, pn, on), yn, X(RH - cw, pn, on), yn, 'rgba(118,236,255,.92)');
    }

    // przerywana linia pasów (dokładna, płynna)
    const P = 3.0, D = 1.35;
    const aMin = tz + END, aMax = tz + CFG.FAR_Z;
    const k0 = Math.floor(aMin / P) - 1, k1 = Math.floor(aMax / P) + 1;
    const bounds = [-1.38, -0.46, 0.46, 1.38];
    c.save();
    for (let k = k0; k <= k1; k++) {
      const a0 = Math.max(aMin, k * P), a1 = Math.min(aMax, k * P + D);
      if (a1 <= a0) continue;
      const zN = a0 - tz, zF = a1 - tz;
      const pN = NK.pAt(zN), pF = NK.pAt(zF);
      const yN = horizonY + span * pN, yF = horizonY + span * pF;
      if (yN > H + 600) continue;
      const on = NK.curveOffset(zN), of = NK.curveOffset(zF);
      const alpha = clamp(0.25 + pF * 0.9, 0.25, 0.82);
      c.fillStyle = `rgba(218,210,255,${alpha})`;
      for (const b of bounds) {
        const hw = 0.027;
        c.beginPath();
        c.moveTo(cx + (b - hw + of) * xBase * pF, yF);
        c.lineTo(cx + (b + hw + of) * xBase * pF, yF);
        c.lineTo(cx + (b + hw + on) * xBase * pN, yN);
        c.lineTo(cx + (b - hw + on) * xBase * pN, yN);
        c.closePath();
        c.fill();
      }
    }
    c.restore();

    // ciepła łuna na horyzoncie drogi
    c.save();
    c.globalCompositeOperation = 'lighter';
    const rg = c.createRadialGradient(cx, horizonY + span * 0.04, 0, cx, horizonY + span * 0.04, W * 0.42);
    rg.addColorStop(0, 'rgba(255,150,140,.2)');
    rg.addColorStop(0.45, 'rgba(255,80,160,.07)');
    rg.addColorStop(1, 'rgba(255,60,160,0)');
    c.fillStyle = rg;
    c.fillRect(0, horizonY - 30, W, span * 0.85);
    c.restore();
  };

  // ── dekoracje ────────────────────────────────────────────
  function mod(n, m) { return ((n % m) + m) % m; }

  function collectScenery(list) {
    const st = NK.state, tz = st.travelZ;
    const FAR = CFG.FAR_Z;

    // latarnie
    const mSp = 3.3;
    for (const side of [-1, 1]) {
      const off = side < 0 ? 1.65 : 0;
      const nMin = Math.ceil((tz - 0.6 - off) / mSp);
      const nMax = Math.floor((tz + FAR + 0.2 - off) / mSp);
      for (let n = nMin; n <= nMax; n++) {
        const z = n * mSp + off - tz;
        if (z < -0.8 || z > FAR + 0.3) continue;
        list.push({ kind: 'mast', z, side, n });
      }
    }
    // billboardy
    const bSp = 22, bOff = 5.5;
    const bn0 = Math.ceil((tz - 0.4 - bOff) / bSp);
    const bn1 = Math.floor((tz + FAR + 0.2 - bOff) / bSp);
    for (let n = bn0; n <= bn1; n++) {
      const z = n * bSp + bOff - tz;
      if (z < -0.35 || z > FAR + 0.2) continue;
      list.push({
        kind: 'billboard', z, side: mod(n, 2) === 0 ? -1 : 1,
        sign: BILLBOARDS[mod(n, BILLBOARDS.length)], n
      });
    }
    // bramy
    const gSp = 31, gOff = 12;
    const gn0 = Math.ceil((tz - 0.6 - gOff) / gSp);
    const gn1 = Math.floor((tz + FAR + 0.1 - gOff) / gSp);
    for (let n = gn0; n <= gn1; n++) {
      const z = n * gSp + gOff - tz;
      if (z < -0.55 || z > FAR + 0.2) continue;
      list.push({ kind: 'gantry', z, n, g: GANTRIES[mod(n, GANTRIES.length)] });
    }
  }

  function drawMast(item) {
    const v = NK.view, c = v.ctx, { cx, horizonY, playY, xBase } = v;
    const p = NK.pAt(item.z);
    if (p < 0.035) return;
    const u = xBase * p;
    const off = NK.curveOffset(item.z);
    const baseX = cx + (item.side * 3.12 + off) * xBase * p;
    const gy = horizonY + (playY - horizonY) * p;
    const topY = gy - 2.55 * u;
    const armX = cx + (item.side * (3.12 - 0.72) + off) * xBase * p;
    const col = item.side < 0 ? C.cyan : C.pink;

    c.save();
    c.lineCap = 'round';
    // maszt
    c.strokeStyle = 'rgba(20,11,46,.92)';
    c.lineWidth = Math.max(1.4, 0.07 * u);
    c.beginPath();
    c.moveTo(baseX, gy);
    c.lineTo(baseX, topY + 0.06 * u);
    c.lineTo(armX, topY + 0.06 * u);
    c.stroke();
    // neon na maszcie
    c.strokeStyle = NK.U.rgba(col, 0.55);
    c.lineWidth = Math.max(0.9, 0.022 * u);
    c.beginPath();
    c.moveTo(baseX, gy - 0.1 * u);
    c.lineTo(baseX, topY + 0.14 * u);
    c.stroke();
    // oprawa
    c.fillStyle = 'rgba(18,10,42,.95)';
    rr(c, armX - 0.11 * u, topY - 0.02 * u, 0.22 * u, 0.09 * u, 0.035 * u);
    c.fill();
    // światło
    NK.drawGlow(c, C.gold, armX, topY + 0.09 * u, Math.max(9, 1.05 * u), 0.56);
    NK.drawGlow(c, C.white, armX, topY + 0.09 * u, Math.max(5, 0.35 * u), 0.9);
    c.fillStyle = '#fff7e2';
    c.beginPath();
    c.arc(armX, topY + 0.09 * u, Math.max(1.1, 0.055 * u), 0, TAU);
    c.fill();
    c.restore();
  }

  art.drawBillboard = function (item) {
    const v = NK.view, c = v.ctx, { cx, horizonY, playY, xBase } = v;
    const p = NK.pAt(item.z);
    if (p < 0.04) return;
    const u = xBase * p;
    const off = NK.curveOffset(item.z);
    const sx = cx + (item.side * 4.45 + off) * xBase * p;
    const gy = horizonY + (playY - horizonY) * p;
    const w = 2.25 * u, h = 0.82 * u;
    const poleTop = gy - 1.55 * u;
    const cy = poleTop - h / 2;
    if (sx + w < -80 || sx - w > v.W + 80) return;
    if (cy - h > v.H + 40) return;
    const sign = item.sign;
    const col = sign.c;

    c.save();
    // stojak
    c.strokeStyle = 'rgba(19,11,44,.96)';
    c.lineCap = 'round';
    c.lineWidth = Math.max(2, 0.085 * u);
    c.beginPath();
    c.moveTo(sx - w * 0.23, gy);
    c.lineTo(sx - w * 0.2, poleTop - h * 0.2);
    c.moveTo(sx + w * 0.23, gy);
    c.lineTo(sx + w * 0.2, poleTop - h * 0.2);
    c.stroke();
    c.strokeStyle = NK.U.rgba(col, 0.38);
    c.lineWidth = Math.max(1, 0.025 * u);
    c.beginPath();
    c.moveTo(sx - w * 0.23, gy);
    c.lineTo(sx - w * 0.2, poleTop);
    c.stroke();

    NK.drawGlow(c, col, sx, cy, w * 1.15, 0.34);
    const flip = item.side < 0 ? 1 : -1;
    c.translate(sx, cy);
    c.rotate(flip * 0.035);
    // panel
    const pg = c.createLinearGradient(0, -h / 2, 0, h / 2);
    pg.addColorStop(0, 'rgba(20,10,48,.96)');
    pg.addColorStop(1, 'rgba(8,4,24,.96)');
    c.fillStyle = pg;
    rr(c, -w / 2, -h / 2, w, h, h * 0.1);
    c.fill();
    c.strokeStyle = NK.U.rgba(col, 0.85);
    c.lineWidth = Math.max(1.2, 0.032 * u);
    c.stroke();
    c.strokeStyle = NK.U.rgba(col, 0.26);
    c.lineWidth = Math.max(0.8, 0.012 * u);
    rr(c, -w / 2 + w * 0.035, -h / 2 + h * 0.09, w * 0.93, h * 0.82, h * 0.07);
    c.stroke();
    // narożne światełka
    c.fillStyle = NK.U.rgba(col, 0.9);
    c.fillRect(-w / 2, -h / 2, w * 0.17, Math.max(1.5, h * 0.055));
    c.fillRect(w / 2 - w * 0.17, h / 2 - Math.max(1.5, h * 0.055), w * 0.17, Math.max(1.5, h * 0.055));
    // tekst
    if (h > 10) {
      let fs = h * 0.43;
      const maxW = w * 0.84;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = `400 ${fs}px "Russo One", Impact, sans-serif`;
      const tw = c.measureText(sign.text).width;
      if (tw > maxW) { fs *= maxW / tw; c.font = `400 ${fs}px "Russo One", Impact, sans-serif`; }
      c.save();
      c.shadowColor = NK.U.rgba(col, 0.9);
      c.shadowBlur = Math.max(2, h * 0.22);
      c.fillStyle = '#fff6ff';
      c.fillText(sign.text, 0, -h * 0.075);
      c.restore();
      if (h > 24) {
        c.font = `700 ${h * 0.135}px Rajdhani, sans-serif`;
        c.fillStyle = NK.U.rgba(col, 0.92);
        c.fillText(sign.sub, 0, h * 0.29);
      }
    }
    c.restore();

    // dyskretny pył/iskra przy panelu
    if (p > 0.2) {
      NK.drawGlow(c, col, sx, cy + h * 0.48, w * 0.5, 0.12);
    }
  };

  art.drawGantry = function (item) {
    const v = NK.view, c = v.ctx, { cx, horizonY, playY, xBase, W, H } = v;
    const p = NK.pAt(item.z);
    if (p < 0.035) return;
    const u = xBase * p;
    const off = NK.curveOffset(item.z);
    const gy = horizonY + (playY - horizonY) * p;
    const beamY = gy - 3.15 * u;
    if (beamY > H + 60) return;
    const xL = cx + (-3.22 + off) * xBase * p;
    const xR = cx + (3.22 + off) * xBase * p;
    const col = item.g.c;
    const lwP = Math.max(2, 0.15 * u);

    c.save();
    c.lineCap = 'round';
    // filary
    c.strokeStyle = 'rgba(17,10,42,.96)';
    c.lineWidth = lwP;
    c.beginPath();
    c.moveTo(xL, gy); c.lineTo(xL, beamY);
    c.moveTo(xR, gy); c.lineTo(xR, beamY);
    c.stroke();
    // neon na filarach
    c.strokeStyle = NK.U.rgba(C.pink, 0.55);
    c.lineWidth = Math.max(1, 0.026 * u);
    c.beginPath();
    c.moveTo(xL - lwP * 0.34, gy); c.lineTo(xL - lwP * 0.34, beamY);
    c.stroke();
    c.strokeStyle = NK.U.rgba(C.cyan, 0.55);
    c.beginPath();
    c.moveTo(xR + lwP * 0.34, gy); c.lineTo(xR + lwP * 0.34, beamY);
    c.stroke();

    // kratownica
    c.strokeStyle = 'rgba(17,10,42,.97)';
    c.lineWidth = Math.max(2, 0.1 * u);
    c.beginPath();
    c.moveTo(xL, beamY); c.lineTo(xR, beamY);
    c.moveTo(xL, beamY + 0.24 * u); c.lineTo(xR, beamY + 0.24 * u);
    c.stroke();
    c.strokeStyle = 'rgba(45,28,88,.96)';
    c.lineWidth = Math.max(1.2, 0.045 * u);
    const steps = 10;
    c.beginPath();
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const x0 = lerp(xL, xR, t), x1 = lerp(xL, xR, (i + 1) / steps);
      c.moveTo(x0, beamY + 0.02 * u);
      c.lineTo(x1, beamY + 0.23 * u);
    }
    c.stroke();
    // podświetlenie belki
    c.strokeStyle = NK.U.rgba(col, 0.65);
    c.lineWidth = Math.max(1, 0.022 * u);
    c.beginPath();
    c.moveTo(xL, beamY + 0.26 * u); c.lineTo(xR, beamY + 0.26 * u);
    c.stroke();
    // lampki ostrzegawcze
    [0.16, 0.84].forEach((t) => {
      const lx = lerp(xR, xL, t);
      NK.drawGlow(c, C.pink, lx, beamY, Math.max(7, 0.22 * u), 0.55);
      c.fillStyle = '#ff8fbc';
      c.beginPath(); c.arc(lx, beamY, Math.max(1.2, 0.036 * u), 0, TAU); c.fill();
    });

    // tablica zjazdu
    if (u > 11) {
      const sw = 1.95 * u, sh = 0.5 * u;
      const sy = beamY + 0.31 * u + sh / 2;
      c.strokeStyle = 'rgba(17,10,42,.96)';
      c.lineWidth = Math.max(1.5, 0.04 * u);
      c.beginPath();
      c.moveTo(cx + off * xBase * p - sw * 0.3, beamY + 0.26 * u);
      c.lineTo(cx + off * xBase * p - sw * 0.3, sy - sh * 0.36);
      c.moveTo(cx + off * xBase * p + sw * 0.3, beamY + 0.26 * u);
      c.lineTo(cx + off * xBase * p + sw * 0.3, sy - sh * 0.36);
      c.stroke();
      const sxp = cx + off * xBase * p;
      c.fillStyle = 'rgba(11,6,30,.96)';
      rr(c, sxp - sw / 2, sy - sh / 2, sw, sh, sh * 0.18);
      c.fill();
      c.strokeStyle = NK.U.rgba(col, 0.8);
      c.lineWidth = Math.max(1.2, 0.028 * u);
      c.stroke();
      // strzałka w dół
      c.fillStyle = NK.U.rgba(col, 0.9);
      const ax = sxp - sw * 0.39, ay = sy;
      c.beginPath();
      c.moveTo(ax - 0.07 * u, ay - 0.04 * u);
      c.lineTo(ax + 0.03 * u, ay - 0.04 * u);
      c.lineTo(ax + 0.03 * u, ay - 0.12 * u);
      c.lineTo(ax + 0.12 * u, ay - 0.01 * u);
      c.lineTo(ax + 0.03 * u, ay + 0.1 * u);
      c.lineTo(ax + 0.03 * u, ay + 0.03 * u);
      c.lineTo(ax - 0.07 * u, ay + 0.03 * u);
      c.closePath();
      c.fill();
      let fs = sh * 0.46;
      const maxW = sw * 0.66;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = `400 ${fs}px "Russo One", Impact, sans-serif`;
      const tw = c.measureText(item.g.text).width;
      if (tw > maxW) { fs *= maxW / tw; c.font = `400 ${fs}px "Russo One", Impact, sans-serif`; }
      c.fillStyle = '#fff8f2';
      c.fillText(item.g.text, sxp + sw * 0.06, sy + sh * 0.03);
    }
    c.restore();
  };

  art.drawScenery = function (item) {
    if (item.kind === 'mast') drawMast(item);
    else if (item.kind === 'billboard') art.drawBillboard(item);
    else if (item.kind === 'gantry') art.drawGantry(item);
  };

  function collectSceneryExport(list) { collectScenery(list); }
  art.collectScenery = collectSceneryExport;

  // ── fog / atmosfera ─────────────────────────────────────
  art.drawFog = function () {
    const v = NK.view, c = v.ctx, { W, horizonY, H } = v;
    const h = Math.min(150, H * 0.22);
    const g = c.createLinearGradient(0, horizonY - 16, 0, horizonY + h);
    g.addColorStop(0, 'rgba(255,120,160,0)');
    g.addColorStop(0.16, 'rgba(255,130,160,.25)');
    g.addColorStop(0.42, 'rgba(130,80,200,.12)');
    g.addColorStop(1, 'rgba(30,10,70,0)');
    c.fillStyle = g;
    c.fillRect(0, horizonY - 16, W, h + 16);
  };

  // ── smugi prędkości ─────────────────────────────────────
  art.drawSpeedLines = function (dt) {
    const st = NK.state, v = NK.view, c = v.ctx;
    const playing = st.mode === 'playing';
    const intensity = playing ? clamp((st.actualSpeed - 22) / 46, 0, 1) * 0.55 + (st.boosting ? 0.7 : 0) : 0;
    if (intensity <= 0.01) return;
    const { cx, horizonY, playY, W, H } = v;
    const vx = cx, vy = horizonY + (playY - horizonY) * 0.42;
    const maxR = Math.hypot(W, H) * 0.62;
    c.save();
    c.globalCompositeOperation = 'lighter';
    c.lineCap = 'round';
    for (const l of st.speedLines) {
      if (dt > 0) {
        l.r += dt * l.sp * (0.48 + intensity * 1.15) * 1.25;
        if (l.r > 1.25) {
          l.r = 0.13 + Math.random() * 0.2;
          l.a = rand(0, TAU);
          l.c = l.c === C.pink ? C.cyan : l.c === C.cyan ? C.white : C.pink;
        }
      }
      if (l.r < 0.16) continue;
      const r1 = l.r * maxR;
      const r2 = r1 + l.len * maxR * (0.55 + intensity * 0.9);
      const cos = Math.cos(l.a), sin = Math.sin(l.a);
      const x1 = vx + cos * r1 * 1.08, y1 = vy + sin * r1 * 0.72;
      const x2 = vx + cos * r2 * 1.08, y2 = vy + sin * r2 * 0.72;
      const a = intensity * 0.27 * l.k * clamp((l.r - 0.16) * 4, 0, 1);
      c.strokeStyle = NK.U.rgba(l.c, a);
      c.lineWidth = l.w * v.ui;
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
    }
    c.restore();
  };

  // ── deszcz ──────────────────────────────────────────────
  art.drawRain = function (dt) {
    const st = NK.state, v = NK.view, c = v.ctx;
    const { W, H } = v;
    const sp = 0.75 + clamp(st.actualSpeed / 75, 0, 1) * 0.9 + (st.boosting ? 0.5 : 0);
    c.save();
    c.lineCap = 'round';
    for (const d of st.rain) {
      if (dt > 0) {
        d.y += dt * 560 * d.sp * sp;
        d.x -= dt * 175 * sp;
        if (d.y > H + 30) { d.y = -30; d.x = rand(0, W + 120); }
        if (d.x < -30) d.x += W + 60;
      }
      const len = d.len * (0.7 + sp * 0.45);
      c.strokeStyle = `rgba(190,215,255,${d.a * (0.75 + sp * 0.2)})`;
      c.lineWidth = 1.15;
      c.beginPath();
      c.moveTo(d.x, d.y);
      c.lineTo(d.x - len * 0.32, d.y + len);
      c.stroke();
    }
    c.restore();
  };

  // ── przeszkody ──────────────────────────────────────────
  function drawCar(e, c, t) {
    const st = CAR_STYLES[e.style % CAR_STYLES.length];
    const wob = Math.sin(t * 7 + e.seed) * 0.008;
    // cień i poświata
    c.fillStyle = 'rgba(0,0,0,.5)';
    c.beginPath(); c.ellipse(0, 0.022, 0.43, 0.1, 0, 0, TAU); c.fill();
    NK.drawGlow(c, st.trim, 0, 0.01, 0.5, 0.32);
    // koła
    c.fillStyle = '#07050f';
    rr(c, -0.355, -0.095, 0.1, 0.115, 0.035); c.fill();
    rr(c, 0.255, -0.095, 0.1, 0.115, 0.035); c.fill();
    // nadwozie dolne
    const bg = c.createLinearGradient(0, -0.45, 0, 0.02);
    bg.addColorStop(0, st.light);
    bg.addColorStop(0.42, st.body);
    bg.addColorStop(1, st.dark);
    c.fillStyle = bg;
    rr(c, -0.345, -0.195, 0.69, 0.195, 0.065);
    c.fill();
    // kabina
    c.beginPath();
    c.moveTo(-0.265, -0.165);
    c.lineTo(-0.19, -0.42);
    c.quadraticCurveTo(-0.175, -0.455, -0.13, -0.455);
    c.lineTo(0.13, -0.455);
    c.quadraticCurveTo(0.175, -0.455, 0.19, -0.42);
    c.lineTo(0.265, -0.165);
    c.closePath();
    c.fillStyle = st.body;
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,.22)';
    c.lineWidth = 0.012;
    c.beginPath();
    c.moveTo(-0.255, -0.17); c.lineTo(-0.185, -0.425);
    c.stroke();
    // szyba
    const wg = c.createLinearGradient(0, -0.4, 0, -0.2);
    wg.addColorStop(0, '#0b0a20');
    wg.addColorStop(1, '#1c1640');
    c.fillStyle = wg;
    c.beginPath();
    c.moveTo(-0.178, -0.215);
    c.lineTo(-0.13, -0.39);
    c.lineTo(0.13, -0.39);
    c.lineTo(0.178, -0.215);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255,255,255,.13)';
    c.beginPath();
    c.moveTo(-0.11, -0.39); c.lineTo(-0.02, -0.39); c.lineTo(-0.08, -0.215); c.lineTo(-0.155, -0.215);
    c.closePath(); c.fill();
    // spojler w niektórych wariantach
    if (e.variant % 3 === 0) {
      c.fillStyle = st.dark;
      c.fillRect(-0.255, -0.235, 0.51, 0.024);
      c.fillRect(-0.21, -0.225, 0.024, 0.045);
      c.fillRect(0.186, -0.225, 0.024, 0.045);
    }
    // zderzak
    c.fillStyle = 'rgba(8,5,20,.55)';
    rr(c, -0.33, -0.035, 0.66, 0.04, 0.02);
    c.fill();
    // światła
    NK.drawGlow(c, C.red, 0, -0.125, 0.42, 0.62);
    const lg = c.createLinearGradient(-0.3, 0, 0.3, 0);
    lg.addColorStop(0, '#ff2a66'); lg.addColorStop(0.5, '#ff5b80'); lg.addColorStop(1, '#ff2a66');
    c.fillStyle = lg;
    rr(c, -0.295, -0.157, 0.215, 0.04, 0.018); c.fill();
    rr(c, 0.08, -0.157, 0.215, 0.04, 0.018); c.fill();
    c.fillStyle = 'rgba(255,235,240,.88)';
    rr(c, -0.275, -0.148, 0.16, 0.013, 0.006); c.fill();
    rr(c, 0.115, -0.148, 0.16, 0.013, 0.006); c.fill();
    // tablica
    c.fillStyle = '#e8e6ff';
    rr(c, -0.075, -0.102, 0.15, 0.045, 0.012); c.fill();
    c.fillStyle = '#1b0f36';
    c.font = '700 0.036px Rajdhani, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('WK 88', 0, -0.077);
    // dysze antygrawitacji
    NK.drawGlow(c, st.trim, -0.23, -0.01, 0.14, 0.8);
    NK.drawGlow(c, st.trim, 0.23, -0.01, 0.14, 0.8);
  }

  function drawVan(e, c, t) {
    const st = CAR_STYLES[e.style % CAR_STYLES.length];
    c.fillStyle = 'rgba(0,0,0,.5)';
    c.beginPath(); c.ellipse(0, 0.025, 0.46, 0.105, 0, 0, TAU); c.fill();
    NK.drawGlow(c, st.trim, 0, 0.01, 0.56, 0.3);
    c.fillStyle = '#07050f';
    rr(c, -0.39, -0.08, 0.11, 0.125, 0.04); c.fill();
    rr(c, 0.28, -0.08, 0.11, 0.125, 0.04); c.fill();
    // pudło
    const bg = c.createLinearGradient(0, -0.84, 0, 0.02);
    bg.addColorStop(0, st.light);
    bg.addColorStop(0.3, st.body);
    bg.addColorStop(1, st.dark);
    c.fillStyle = bg;
    rr(c, -0.375, -0.84, 0.75, 0.84, 0.06);
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,.2)';
    c.lineWidth = 0.014;
    c.beginPath(); c.moveTo(-0.33, -0.81); c.lineTo(0.33, -0.81); c.stroke();
    // drzwi — linia środkowa i klamki
    c.strokeStyle = 'rgba(8,5,25,.45)';
    c.lineWidth = 0.012;
    c.beginPath(); c.moveTo(0, -0.78); c.lineTo(0, -0.06); c.stroke();
    // okna
    const wg = c.createLinearGradient(0, -0.72, 0, -0.48);
    wg.addColorStop(0, '#0b0a20'); wg.addColorStop(1, '#21194c');
    c.fillStyle = wg;
    rr(c, -0.3, -0.72, 0.25, 0.21, 0.035); c.fill();
    rr(c, 0.05, -0.72, 0.25, 0.21, 0.035); c.fill();
    c.fillStyle = 'rgba(255,255,255,.12)';
    c.beginPath(); c.moveTo(-0.22, -0.72); c.lineTo(-0.12, -0.72); c.lineTo(-0.2, -0.51); c.lineTo(-0.3, -0.51); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0.13, -0.72); c.lineTo(0.23, -0.72); c.lineTo(0.15, -0.51); c.lineTo(0.05, -0.51); c.closePath(); c.fill();
    // pas neonowy z napisem
    c.fillStyle = NK.U.rgba(st.trim, 0.85);
    rr(c, -0.34, -0.43, 0.68, 0.08, 0.02); c.fill();
    c.fillStyle = 'rgba(10,5,28,.9)';
    c.font = '700 0.075px Rajdhani, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('DOSTAWY 24H', 0, -0.388);
    // zderzak
    c.fillStyle = 'rgba(8,5,20,.6)';
    rr(c, -0.36, -0.075, 0.72, 0.075, 0.03); c.fill();
    // światła
    NK.drawGlow(c, C.red, -0.315, -0.27, 0.3, 0.55);
    NK.drawGlow(c, C.red, 0.315, -0.27, 0.3, 0.55);
    c.fillStyle = '#ff2f6c';
    rr(c, -0.345, -0.34, 0.055, 0.17, 0.024); c.fill();
    rr(c, 0.29, -0.34, 0.055, 0.17, 0.024); c.fill();
    c.fillStyle = 'rgba(255,235,240,.85)';
    rr(c, -0.33, -0.32, 0.018, 0.125, 0.008); c.fill();
    rr(c, 0.312, -0.32, 0.018, 0.125, 0.008); c.fill();
    // tablica
    c.fillStyle = '#e8e6ff';
    rr(c, -0.085, -0.19, 0.17, 0.055, 0.014); c.fill();
    c.fillStyle = '#1b0f36';
    c.font = '700 0.042px Rajdhani, sans-serif';
    c.fillText('WK 2088', 0, -0.161);
    // dysze
    NK.drawGlow(c, st.trim, -0.26, -0.02, 0.16, 0.75);
    NK.drawGlow(c, st.trim, 0.26, -0.02, 0.16, 0.75);
  }

  function drawBarrier(e, c, t) {
    const pulse = 0.55 + 0.45 * Math.sin(t * 9 + e.seed);
    c.fillStyle = 'rgba(0,0,0,.5)';
    c.beginPath(); c.ellipse(0, 0.02, 0.45, 0.09, 0, 0, TAU); c.fill();
    NK.drawGlow(c, C.orange, 0, -0.28, 0.55, 0.28 + pulse * 0.16);
    // nóżki
    c.strokeStyle = '#211136';
    c.lineWidth = 0.055;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-0.29, -0.16); c.lineTo(-0.33, 0.01);
    c.moveTo(0.29, -0.16); c.lineTo(0.33, 0.01);
    c.moveTo(-0.31, -0.02); c.lineTo(-0.24, -0.02);
    c.moveTo(0.31, -0.02); c.lineTo(0.24, -0.02);
    c.stroke();
    // deska
    c.fillStyle = '#1a0b20';
    rr(c, -0.4, -0.45, 0.8, 0.3, 0.045);
    c.fill();
    c.save();
    rr(c, -0.4, -0.45, 0.8, 0.3, 0.045);
    c.clip();
    c.fillStyle = '#ff8b32';
    for (let i = -3; i < 4; i++) {
      c.beginPath();
      c.moveTo(i * 0.22 - 0.08, -0.15);
      c.lineTo(i * 0.22 + 0.06, -0.15);
      c.lineTo(i * 0.22 + 0.25, -0.45);
      c.lineTo(i * 0.22 + 0.11, -0.45);
      c.closePath();
      c.fill();
    }
    c.fillStyle = 'rgba(255,245,220,.13)';
    c.fillRect(-0.4, -0.45, 0.8, 0.07);
    c.fillStyle = 'rgba(8,3,18,.35)';
    c.fillRect(-0.4, -0.2, 0.8, 0.05);
    c.restore();
    c.strokeStyle = 'rgba(255,170,100,.85)';
    c.lineWidth = 0.018;
    rr(c, -0.4, -0.45, 0.8, 0.3, 0.045);
    c.stroke();
    // środek — trójkąt ostrzegawczy
    c.fillStyle = '#1a0b20';
    c.strokeStyle = '#ffe1a6';
    c.lineWidth = 0.022;
    c.beginPath();
    c.moveTo(0, -0.405); c.lineTo(0.085, -0.255); c.lineTo(-0.085, -0.255); c.closePath();
    c.fill(); c.stroke();
    c.fillStyle = '#ffe1a6';
    c.fillRect(-0.013, -0.365, 0.026, 0.058);
    c.beginPath(); c.arc(0, -0.278, 0.016, 0, TAU); c.fill();
    // lampki na górze
    [-0.26, 0.26].forEach((lx) => {
      NK.drawGlow(c, C.gold, lx, -0.47, 0.18, 0.55 + pulse * 0.35);
      c.fillStyle = '#fff0b0';
      c.beginPath(); c.arc(lx, -0.47, 0.035, 0, TAU); c.fill();
      c.fillStyle = '#1a0b20';
      rr(c, lx - 0.055, -0.465, 0.11, 0.045, 0.015); c.fill();
    });
  }

  art.drawObstacle = function (e) {
    const st = NK.state, v = NK.view, c = v.ctx;
    const p = NK.pAt(e.z);
    if (p < 0.04) return;
    const u = v.xBase * p;
    const sx = NK.projX(e.x, e.z, p);
    const gy = NK.gyAt(p);
    const yWob = e.type === 'barrier' ? 0 : Math.sin(st.time * 6 + e.seed) * 0.008 * u;
    c.save();
    c.translate(sx, gy + yWob);
    c.scale(u, u);
    if (e.type === 'van') drawVan(e, c, st.time);
    else if (e.type === 'barrier') drawBarrier(e, c, st.time);
    else drawCar(e, c, st.time);
    c.restore();
  };

  // ── pickupy ─────────────────────────────────────────────
  function drawPickup(e) {
    const st = NK.state, v = NK.view, c = v.ctx;
    const p = NK.pAt(e.z);
    if (p < 0.035) return;
    const u = v.xBase * p;
    const sx = NK.projX(e.x, e.z, p);
    const gy = NK.gyAt(p);
    const bob = Math.sin(st.time * 4.3 + e.seed) * 0.045;
    const cy = gy - (0.35 + bob) * u;
    const col = e.type === 'packet' ? C.gold : e.type === 'shield' ? C.teal : C.pink;
    const pulse = 0.5 + 0.5 * Math.sin(st.time * 6 + e.seed);

    if (p > 0.09) {
      // delikatny snop światła
      c.save();
      c.globalCompositeOperation = 'lighter';
      const bg = c.createLinearGradient(0, gy, 0, cy - 0.34 * u);
      bg.addColorStop(0, NK.U.rgba(col, 0));
      bg.addColorStop(1, NK.U.rgba(col, 0.16));
      c.fillStyle = bg;
      c.beginPath();
      c.moveTo(sx - 0.05 * u, cy);
      c.lineTo(sx + 0.05 * u, cy);
      c.lineTo(sx + 0.24 * u, gy);
      c.lineTo(sx - 0.24 * u, gy);
      c.closePath();
      c.fill();
      c.restore();
    }
    NK.drawGlow(c, col, sx, cy, Math.max(13, (0.6 + pulse * 0.07) * u), 0.6 + pulse * 0.14);

    c.save();
    c.translate(sx, cy);
    c.scale(u, u);
    const enh = clamp((p - 0.1) * 3.2, 0, 1);
    c.globalAlpha = 0.35 + enh * 0.65;

    if (e.type === 'packet') {
      const s = 0.205, sc = 1 + 0.045 * Math.sin(st.time * 5.4 + e.seed);
      c.save();
      c.rotate(0.05 * Math.sin(st.time * 2.2 + e.seed));
      c.scale(sc, sc);
      // diament
      const dg = c.createLinearGradient(0, -s * 1.1, 0, s * 1.1);
      dg.addColorStop(0, '#fff5b5');
      dg.addColorStop(0.38, '#ffd254');
      dg.addColorStop(0.75, '#ff9a3e');
      dg.addColorStop(1, '#ff6b4d');
      c.fillStyle = dg;
      c.beginPath();
      c.moveTo(0, -s * 1.12); c.lineTo(s * 0.9, 0); c.lineTo(0, s * 1.12); c.lineTo(-s * 0.9, 0);
      c.closePath();
      c.fill();
      c.strokeStyle = '#fff8d4';
      c.lineWidth = 0.02;
      c.lineJoin = 'round';
      c.stroke();
      // wewnętrzna ramka
      c.strokeStyle = 'rgba(70,25,0,.38)';
      c.lineWidth = 0.013;
      c.beginPath();
      c.moveTo(0, -s * 0.74); c.lineTo(s * 0.58, 0); c.lineTo(0, s * 0.74); c.lineTo(-s * 0.58, 0);
      c.closePath();
      c.stroke();
      // wstążka
      c.fillStyle = 'rgba(255,61,154,.9)';
      c.beginPath();
      c.moveTo(-s * 0.34, -s * 0.33); c.lineTo(-s * 0.22, -s * 0.44); c.lineTo(s * 0.36, s * 0.33); c.lineTo(s * 0.24, s * 0.45);
      c.closePath(); c.fill();
      // błyskawica
      c.fillStyle = '#2a1038';
      c.beginPath();
      c.moveTo(0.028, -0.128);
      c.lineTo(-0.07, -0.005);
      c.lineTo(-0.017, -0.005);
      c.lineTo(-0.038, 0.126);
      c.lineTo(0.072, 0.014);
      c.lineTo(0.014, 0.014);
      c.closePath();
      c.fill();
      // refleks
      c.strokeStyle = 'rgba(255,255,255,.72)';
      c.lineWidth = 0.016;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-s * 0.16, -s * 0.72); c.lineTo(-s * 0.64, -s * 0.1);
      c.stroke();
      c.restore();
    } else if (e.type === 'shield') {
      c.save();
      c.rotate(st.time * 0.55 + e.seed);
      c.fillStyle = 'rgba(8,44,52,.82)';
      c.strokeStyle = '#8ffff0';
      c.lineWidth = 0.024;
      c.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = i * TAU / 6 - Math.PI / 2;
        const px = Math.cos(a) * 0.215, py = Math.sin(a) * 0.215;
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(88,255,230,.35)';
      c.lineWidth = 0.012;
      c.beginPath(); c.arc(0, 0, 0.165, 0, TAU); c.stroke();
      c.rotate(-(st.time * 0.55 + e.seed));
      // tarcza w środku
      const sg = c.createLinearGradient(0, -0.14, 0, 0.14);
      sg.addColorStop(0, '#d8fff9'); sg.addColorStop(1, '#4fe7d2');
      c.fillStyle = sg;
      c.beginPath();
      c.moveTo(0, -0.125);
      c.lineTo(0.09, -0.088);
      c.lineTo(0.09, -0.008);
      c.quadraticCurveTo(0.085, 0.078, 0, 0.128);
      c.quadraticCurveTo(-0.085, 0.078, -0.09, -0.008);
      c.lineTo(-0.09, -0.088);
      c.closePath();
      c.fill();
      c.strokeStyle = 'rgba(6,40,48,.85)';
      c.lineWidth = 0.023;
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(-0.04, 0.0); c.lineTo(-0.008, 0.035); c.lineTo(0.05, -0.038);
      c.stroke();
      c.restore();
    } else {
      // serce = dodatkowe ogniwo
      const hs = 1 + 0.05 * Math.sin(st.time * 5 + e.seed);
      c.save();
      c.scale(hs, hs);
      c.fillStyle = 'rgba(50,8,32,.82)';
      c.strokeStyle = '#ffb3d5';
      c.lineWidth = 0.02;
      c.beginPath(); c.arc(0, 0, 0.205, 0, TAU); c.fill(); c.stroke();
      const hg = c.createLinearGradient(0, -0.16, 0, 0.17);
      hg.addColorStop(0, '#ffd0e2'); hg.addColorStop(0.45, '#ff5c9d'); hg.addColorStop(1, '#e32874');
      c.fillStyle = hg;
      c.beginPath();
      c.moveTo(0, 0.155);
      c.bezierCurveTo(-0.235, 0.015, -0.225, -0.155, -0.105, -0.155);
      c.bezierCurveTo(-0.04, -0.155, -0.005, -0.105, 0, -0.07);
      c.bezierCurveTo(0.005, -0.105, 0.04, -0.155, 0.105, -0.155);
      c.bezierCurveTo(0.225, -0.155, 0.235, 0.015, 0, 0.155);
      c.closePath();
      c.fill();
      c.strokeStyle = 'rgba(255,255,255,.65)';
      c.lineWidth = 0.016;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-0.15, -0.065); c.quadraticCurveTo(-0.13, -0.11, -0.085, -0.11);
      c.stroke();
      c.restore();
    }
    c.restore();
  }
  art.drawPickup = drawPickup;

  art.drawEntity = function (e) {
    if (e.kind === 'pickup') drawPickup(e);
    else art.drawObstacle(e);
  };
})();
