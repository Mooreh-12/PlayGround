/* NEONOWY KURIER — zawodnik, cząsteczki, kompozycja klatki */
(function () {
  'use strict';
  const NK = window.NK;
  const { clamp, TAU, rand } = NK.U;
  const { CFG, C } = NK;
  const art = NK.art;
  const drawGlow = NK.drawGlow;

  const rr = art.rr;

  // ── płomień silnika ─────────────────────────────────────
  function drawFlame(c, x, y, len, w, hot, t) {
    const wob = Math.sin(t * 46 + x * 0.3) * w * 0.35;
    const grd = c.createLinearGradient(0, y, 0, y + len);
    if (hot) {
      grd.addColorStop(0, 'rgba(255,250,220,.98)');
      grd.addColorStop(0.22, 'rgba(255,205,95,.9)');
      grd.addColorStop(0.58, 'rgba(255,100,70,.52)');
      grd.addColorStop(1, 'rgba(255,45,150,0)');
    } else {
      grd.addColorStop(0, 'rgba(215,250,255,.92)');
      grd.addColorStop(0.3, 'rgba(85,205,255,.7)');
      grd.addColorStop(0.7, 'rgba(95,95,255,.3)');
      grd.addColorStop(1, 'rgba(80,60,255,0)');
    }
    c.save();
    c.globalCompositeOperation = 'lighter';
    c.fillStyle = grd;
    c.beginPath();
    c.moveTo(x - w * 0.58, y);
    c.quadraticCurveTo(x - w * 1.25 + wob, y + len * 0.52, x + wob * 0.45, y + len);
    c.quadraticCurveTo(x + w * 1.15 - wob * 0.3, y + len * 0.5, x + w * 0.58, y);
    c.closePath();
    c.fill();
    // jasny rdzeń
    const core = c.createLinearGradient(0, y, 0, y + len * 0.62);
    if (hot) {
      core.addColorStop(0, 'rgba(255,255,255,.95)');
      core.addColorStop(1, 'rgba(255,225,140,0)');
    } else {
      core.addColorStop(0, 'rgba(255,255,255,.9)');
      core.addColorStop(1, 'rgba(130,225,255,0)');
    }
    c.fillStyle = core;
    c.beginPath();
    c.moveTo(x - w * 0.26, y);
    c.quadraticCurveTo(x - w * 0.45 + wob * 0.4, y + len * 0.35, x + wob * 0.3, y + len * 0.64);
    c.quadraticCurveTo(x + w * 0.45 - wob * 0.2, y + len * 0.34, x + w * 0.26, y);
    c.closePath();
    c.fill();
    c.restore();
  }

  // ── rower / hoverbike ───────────────────────────────────
  function drawBikeLocal(c, t, boosting) {
    const flick = Math.sin(t * 44) * 0.5 + 0.5;
    const idle = Math.sin(t * 26) * 2.5;
    // płomienie z dysz
    const fLen = boosting ? 52 + flick * 14 : 15 + idle;
    drawFlame(c, -22.5, 7, fLen, boosting ? 9 : 5.6, boosting, t);
    drawFlame(c, 22.5, 7, fLen * (0.92 + 0.08 * Math.sin(t * 39 + 1)), boosting ? 9 : 5.6, boosting, t + 0.2);
    // mały płomień centralny
    drawFlame(c, 0, 12, boosting ? 28 + flick * 6 : 8 + idle * 0.6, boosting ? 5 : 3.4, boosting, t + 0.4);

    drawGlow(c, boosting ? C.orange : C.cyan, 0, 3, 46, boosting ? 0.38 : 0.2);

    // wahacz
    c.strokeStyle = '#3b2965';
    c.lineWidth = 3.2;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-17, -1); c.lineTo(-9, 7);
    c.moveTo(17, -1); c.lineTo(9, 7);
    c.stroke();

    // opona
    c.fillStyle = '#06050f';
    rr(c, -10.5, -3, 21, 23, 7.5);
    c.fill();
    c.strokeStyle = '#33215e';
    c.lineWidth = 1.5;
    c.stroke();
    // bieżnik
    c.strokeStyle = 'rgba(255,255,255,.09)';
    c.lineWidth = 1.3;
    for (let yy = 14; yy < 19; yy += 3.4) {
      c.beginPath(); c.moveTo(-6.5, yy); c.lineTo(6.5, yy); c.stroke();
    }
    // felga
    c.strokeStyle = '#6be9ff';
    c.lineWidth = 2.1;
    c.beginPath(); c.ellipse(0, 7, 6.3, 8.2, 0, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.3)';
    c.lineWidth = 0.8;
    c.beginPath(); c.ellipse(0, 7, 3.6, 5, 0, 0, TAU); c.stroke();
    c.fillStyle = '#ff5da4';
    c.beginPath(); c.arc(0, 7, 1.9, 0, TAU); c.fill();

    // boczne kapsuły / dysze
    for (const side of [-1, 1]) {
      const px = side * 24.5;
      const pg = c.createLinearGradient(0, -27, 0, 10);
      pg.addColorStop(0, '#3a246e');
      pg.addColorStop(0.55, '#1d1243');
      pg.addColorStop(1, '#0e0a23');
      c.fillStyle = pg;
      rr(c, px - 6.2, -27, 12.4, 35, 5.5);
      c.fill();
      c.strokeStyle = side < 0 ? 'rgba(255,90,175,.65)' : 'rgba(91,231,255,.65)';
      c.lineWidth = 1.3;
      c.stroke();
      // neon na kapsule
      c.strokeStyle = side < 0 ? 'rgba(255,130,195,.75)' : 'rgba(125,238,255,.75)';
      c.lineWidth = 1.7;
      c.beginPath();
      c.moveTo(px, -22); c.lineTo(px, -4);
      c.stroke();
      // dysza
      c.fillStyle = '#0a0718';
      c.beginPath(); c.ellipse(px, 8, 5, 3.2, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(91,231,255,.7)';
      c.lineWidth = 1.2;
      c.stroke();
      c.fillStyle = boosting ? '#ffe6a0' : '#9af4ff';
      c.beginPath(); c.ellipse(px, 8, 3.2, 1.8, 0, 0, TAU); c.fill();
      drawGlow(c, boosting ? C.orange : C.cyan, px, 9, 14, 0.75);
    }

    // główne nadwozie
    const bodyG = c.createLinearGradient(0, -58, 0, 14);
    bodyG.addColorStop(0, '#3e2479');
    bodyG.addColorStop(0.36, '#24154f');
    bodyG.addColorStop(0.76, '#120c2c');
    bodyG.addColorStop(1, '#080615');
    c.fillStyle = bodyG;
    c.beginPath();
    c.moveTo(-20, 8);
    c.lineTo(-27, -8);
    c.lineTo(-25, -27);
    c.lineTo(-16, -45);
    c.lineTo(-8, -54);
    c.lineTo(8, -54);
    c.lineTo(16, -45);
    c.lineTo(25, -27);
    c.lineTo(27, -8);
    c.lineTo(20, 8);
    c.quadraticCurveTo(10, 13, 0, 13);
    c.quadraticCurveTo(-10, 13, -20, 8);
    c.closePath();
    c.fill();
    const rimG = c.createLinearGradient(-27, 0, 27, 0);
    rimG.addColorStop(0, boosting ? '#ffd66b' : '#ff4fa3');
    rimG.addColorStop(0.5, '#b06cff');
    rimG.addColorStop(1, boosting ? '#fff0a6' : '#5be7ff');
    c.strokeStyle = rimG;
    c.lineWidth = 2.1;
    c.stroke();

    // linie na owiewce
    c.lineCap = 'round';
    c.strokeStyle = 'rgba(255,100,180,.8)';
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-23.6, -25); c.lineTo(-15, -43.5); c.lineTo(-8, -50); c.stroke();
    c.strokeStyle = 'rgba(100,236,255,.8)';
    c.beginPath(); c.moveTo(23.6, -25); c.lineTo(15, -43.5); c.lineTo(8, -50); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.12)';
    c.lineWidth = 1;
    c.beginPath(); c.moveTo(0, -51); c.lineTo(0, -15); c.stroke();
    // panel
    c.strokeStyle = 'rgba(255,255,255,.11)';
    c.lineWidth = 1.1;
    rr(c, -15, -23, 30, 19, 6.5);
    c.stroke();

    // tablica rejestracyjna
    c.fillStyle = '#ebe7ff';
    rr(c, -8.5, 0.5, 17, 7.5, 2.2);
    c.fill();
    c.fillStyle = '#1b0f36';
    c.font = '700 4.7px Rajdhani, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('WK 88', 0, 4.4);

    // tylne światła
    drawGlow(c, C.pink, 0, -9, 34, boosting ? 0.76 : 0.58);
    c.fillStyle = '#ff2d78';
    c.beginPath();
    c.moveTo(-23.5, -12); c.lineTo(-14, -14); c.lineTo(-5, -5); c.lineTo(-11.5, -1); c.lineTo(-19.5, -5.5);
    c.closePath(); c.fill();
    c.beginPath();
    c.moveTo(23.5, -12); c.lineTo(14, -14); c.lineTo(5, -5); c.lineTo(11.5, -1); c.lineTo(19.5, -5.5);
    c.closePath(); c.fill();
    c.strokeStyle = '#ffc2da';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-20.5, -10.4); c.lineTo(-14.3, -11.9); c.lineTo(-8.2, -5.7);
    c.moveTo(20.5, -10.4); c.lineTo(14.3, -11.9); c.lineTo(8.2, -5.7);
    c.stroke();
    c.fillStyle = '#ff7196';
    rr(c, -4.6, -8.8, 9.2, 4.6, 1.6);
    c.fill();
    c.fillStyle = 'rgba(255,236,242,.9)';
    rr(c, -3.2, -7.8, 6.4, 1.5, 0.7);
    c.fill();

    // zadupek / siedzisko
    c.fillStyle = '#0c0820';
    c.beginPath();
    c.moveTo(-12, -52.5);
    c.quadraticCurveTo(0, -66, 12, -52.5);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,.22)';
    c.lineWidth = 1.1;
    c.beginPath();
    c.moveTo(-9, -53); c.quadraticCurveTo(0, -62.5, 9, -53);
    c.stroke();

    // kolana / nogi
    c.fillStyle = '#1a1138';
    c.beginPath(); c.ellipse(-20.5, -48, 5, 9, -0.25, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(20.5, -48, 5, 9, 0.25, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(110,236,255,.5)';
    c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(-24, -51); c.lineTo(-21, -42); c.stroke();
    c.strokeStyle = 'rgba(255,110,185,.5)';
    c.beginPath(); c.moveTo(24, -51); c.lineTo(21, -42); c.stroke();

    // kierownica
    c.strokeStyle = '#2a1c52';
    c.lineWidth = 2.8;
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(-43, -67.5); c.lineTo(43, -67.5); c.stroke();
    c.strokeStyle = '#0d0920';
    c.lineWidth = 5.2;
    c.beginPath(); c.moveTo(-43, -67.5); c.lineTo(-37, -67.5); c.moveTo(37, -67.5); c.lineTo(43, -67.5); c.stroke();

    // tors kierowcy
    const torsoG = c.createLinearGradient(0, -91, 0, -52);
    torsoG.addColorStop(0, '#341d63');
    torsoG.addColorStop(0.52, '#1c113e');
    torsoG.addColorStop(1, '#0d0823');
    c.fillStyle = torsoG;
    c.beginPath();
    c.moveTo(-12, -53.5);
    c.lineTo(-21, -75);
    c.quadraticCurveTo(-21.5, -85, -17, -87.5);
    c.quadraticCurveTo(0, -92, 17, -87.5);
    c.quadraticCurveTo(21.5, -85, 21, -75);
    c.lineTo(12, -53.5);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,.17)';
    c.lineWidth = 1.1;
    c.stroke();
    // odblaski na kurtce
    c.lineCap = 'round';
    c.strokeStyle = 'rgba(255,94,175,.85)';
    c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-20, -73.5); c.lineTo(-11, -69.5); c.stroke();
    c.strokeStyle = 'rgba(100,235,255,.85)';
    c.beginPath(); c.moveTo(20, -73.5); c.lineTo(11, -69.5); c.stroke();
    // kołnierz
    c.fillStyle = '#24164a';
    c.beginPath();
    c.moveTo(-9, -86); c.quadraticCurveTo(0, -82, 9, -86); c.lineTo(7, -79); c.quadraticCurveTo(0, -76, -7, -79); c.closePath();
    c.fill();

    // ramiona
    for (const side of [-1, 1]) {
      c.strokeStyle = '#1b113a';
      c.lineWidth = 8.6;
      c.lineJoin = 'round';
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(side * 18, -82);
      c.lineTo(side * 32, -76.5);
      c.lineTo(side * 41, -68.5);
      c.stroke();
      c.strokeStyle = side < 0 ? 'rgba(255,99,178,.72)' : 'rgba(100,234,255,.72)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(side * 30, -77.5);
      c.lineTo(side * 38.5, -70.5);
      c.stroke();
      // rękawica
      c.fillStyle = '#0e0a22';
      c.beginPath(); c.arc(side * 42, -68, 4.2, 0, TAU); c.fill();
      c.strokeStyle = side < 0 ? 'rgba(255,110,185,.85)' : 'rgba(105,235,255,.85)';
      c.lineWidth = 1.3;
      c.stroke();
    }

    // paski plecaka
    c.strokeStyle = '#3f2c6b';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-13, -84); c.lineTo(-21.5, -76.5);
    c.moveTo(13, -84); c.lineTo(21.5, -76.5);
    c.stroke();

    // uchwyt plecaka
    c.fillStyle = '#ffd15c';
    rr(c, -4.5, -89.5, 9, 6, 2.2);
    c.fill();
    c.strokeStyle = '#4a1f08';
    c.lineWidth = 1.2;
    c.stroke();

    // plecak kurierski
    drawGlow(c, C.gold, 0, -71, boosting ? 34 : 26, boosting ? 0.32 : 0.18);
    const packG = c.createLinearGradient(0, -86, 0, -58);
    packG.addColorStop(0, '#fff1a2');
    packG.addColorStop(0.34, '#ffd052');
    packG.addColorStop(0.75, '#ffa03c');
    packG.addColorStop(1, '#ff7e30');
    c.fillStyle = packG;
    rr(c, -13.6, -85.5, 27.2, 27.6, 5.6);
    c.fill();
    c.strokeStyle = '#4c2008';
    c.lineWidth = 1.7;
    c.stroke();
    c.strokeStyle = 'rgba(76,32,8,.32)';
    c.lineWidth = 1;
    rr(c, -10.4, -82.3, 20.8, 21.2, 3.4);
    c.stroke();
    // pasy boczne
    c.fillStyle = 'rgba(76,32,8,.3)';
    c.fillRect(-13.2, -80, 1.6, 18);
    c.fillRect(11.6, -80, 1.6, 18);
    // błyskawica
    c.fillStyle = '#2b1038';
    c.beginPath();
    c.moveTo(2.8, -81.8);
    c.lineTo(-6.6, -70.4);
    c.lineTo(-1.1, -70.4);
    c.lineTo(-3.4, -59.4);
    c.lineTo(6.6, -72.6);
    c.lineTo(0.8, -72.6);
    c.closePath();
    c.fill();
    // refleks
    c.strokeStyle = 'rgba(255,255,255,.6)';
    c.lineWidth = 1.3;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-10.2, -83.4); c.lineTo(-5.5, -83.4);
    c.stroke();

    // lusterka
    for (const side of [-1, 1]) {
      c.strokeStyle = '#5a468a';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(side * 42, -68); c.lineTo(side * 49, -85.5);
      c.stroke();
      c.fillStyle = '#170f34';
      c.beginPath(); c.ellipse(side * 50.5, -88, 4.7, 3.3, side * 0.25, 0, TAU); c.fill();
      c.strokeStyle = side < 0 ? 'rgba(255,110,185,.9)' : 'rgba(105,235,255,.9)';
      c.lineWidth = 1.4;
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,.35)';
      c.beginPath(); c.ellipse(side * 50.6, -89, 2.2, 1, side * 0.25, 0, TAU); c.fill();
    }

    // kask
    const helmG = c.createLinearGradient(0, -111, 0, -88);
    helmG.addColorStop(0, '#3e2876');
    helmG.addColorStop(0.55, '#211548');
    helmG.addColorStop(1, '#100b27');
    c.fillStyle = helmG;
    c.beginPath(); c.arc(0, -98.7, 12, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.26)';
    c.lineWidth = 1.25;
    c.stroke();
    // scieżka na kasku
    c.strokeStyle = 'rgba(255,255,255,.2)';
    c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(0, -110); c.lineTo(0, -104.5); c.stroke();
    // wizjer
    const visG = c.createLinearGradient(-8, 0, 8, 0);
    visG.addColorStop(0, '#ff3d9a');
    visG.addColorStop(0.5, '#ff8b45');
    visG.addColorStop(1, '#ffe36e');
    c.fillStyle = visG;
    rr(c, -9, -103.2, 18, 8.2, 4);
    c.fill();
    c.strokeStyle = 'rgba(20,10,40,.5)';
    c.lineWidth = 1;
    c.stroke();
    c.fillStyle = 'rgba(255,255,255,.62)';
    rr(c, -6.5, -102.2, 7.5, 1.7, 0.85);
    c.fill();
    // mały błysk na kasku
    c.strokeStyle = 'rgba(140,238,255,.72)';
    c.lineWidth = 1.5;
    c.beginPath(); c.arc(0, -98.7, 9.4, Math.PI * 1.08, Math.PI * 1.45); c.stroke();
  }

  // ── samochody gracza (widok z tyłu) ─────────────────────
  const CAR_STYLES = {
    taxi: {
      h: 42, roof: -82, roofW: 25, shoulder: -59, bottom: 13, tailY: -36,
      bodyA: '#8b5a12', bodyB: '#3b2409', bodyC: '#150c05',
      neonA: '#ffe27a', neonB: '#ff8a3d', tail: '#ff9d3c', plate: 'WA 2088', flameX: 30, flameW: 7
    },
    sport: {
      h: 46, roof: -70, roofW: 24, shoulder: -51, bottom: 14, tailY: -29,
      bodyA: '#6b1035', bodyB: '#2b081c', bodyC: '#0c030b',
      neonA: '#ff4d8d', neonB: '#5be7ff', tail: '#ff285f', plate: 'WK GT 88', flameX: 32, flameW: 8
    },
    van: {
      h: 48, roof: -98, roofW: 39, shoulder: -78, bottom: 14, tailY: -60,
      bodyA: '#7c4618', bodyB: '#3b210d', bodyC: '#150c06',
      neonA: '#ffb44a', neonB: '#ff5a5a', tail: '#ff3d4f', plate: 'WK 2088', flameX: 32, flameW: 8
    },
    phantom: {
      h: 41, roof: -73, roofW: 22, shoulder: -53, bottom: 12, tailY: -34,
      bodyA: '#402682', bodyB: '#1b0e46', bodyC: '#07041a',
      neonA: '#b58bff', neonB: '#5be7ff', tail: '#ff45e0', plate: 'WK X 01', flameX: 26, flameW: 6
    }
  };

  function carBodyPath(c, s) {
    const h = s.h, r = s.roof, rw = s.roofW, sh = s.shoulder, b = s.bottom;
    c.beginPath();
    c.moveTo(-h + 9, b);
    c.quadraticCurveTo(-h, b - 1, -h - 1, b - 10);
    c.lineTo(-h - 1.5, sh + 13);
    c.quadraticCurveTo(-h - 1.5, sh + 1, -h + 8, sh - 4);
    c.lineTo(-rw - 6, r + 17);
    c.quadraticCurveTo(-rw - 1, r, -rw + 6, r);
    c.lineTo(rw - 6, r);
    c.quadraticCurveTo(rw + 1, r, rw + 6, r + 17);
    c.lineTo(h - 8, sh - 4);
    c.quadraticCurveTo(h + 1.5, sh + 1, h + 1.5, sh + 13);
    c.lineTo(h + 1, b - 10);
    c.quadraticCurveTo(h, b - 1, h - 9, b);
    c.quadraticCurveTo(0, b + 3, -h + 9, b);
    c.closePath();
  }

  function drawCarWindow(c, s, variant, t) {
    c.save();
    if (variant === 'van') {
      // małe szyby w tylnych drzwiach
      for (const side of [-1, 1]) {
        const x = side < 0 ? -s.roofW + 5.5 : 4;
        const w = s.roofW - 9.5;
        const wg = c.createLinearGradient(0, s.roof + 8, 0, s.shoulder - 1);
        wg.addColorStop(0, 'rgba(104,170,226,.8)');
        wg.addColorStop(0.45, 'rgba(48,76,150,.75)');
        wg.addColorStop(1, 'rgba(11,9,36,.95)');
        c.fillStyle = wg;
        rr(c, x, s.roof + 8, w, s.shoulder - s.roof - 9, 4);
        c.fill();
        c.strokeStyle = 'rgba(255,255,255,.18)';
        c.lineWidth = 1;
        c.stroke();
        c.fillStyle = 'rgba(255,255,255,.13)';
        c.beginPath();
        c.moveTo(x + w * 0.15, s.roof + 9);
        c.lineTo(x + w * 0.45, s.roof + 9);
        c.lineTo(x + w * 0.2, s.shoulder - 2);
        c.lineTo(x + w * 0.04, s.shoulder - 2);
        c.closePath();
        c.fill();
      }
      c.restore();
      return;
    }
    const top = s.roof + 6;
    const bot = s.shoulder + 4;
    const tw = Math.max(7, s.roofW - 8);
    const bw = s.roofW + 4;
    const wg = c.createLinearGradient(0, top, 0, bot);
    wg.addColorStop(0, 'rgba(124,190,240,.85)');
    wg.addColorStop(0.34, 'rgba(63,94,184,.8)');
    wg.addColorStop(0.7, 'rgba(27,22,82,.92)');
    wg.addColorStop(1, 'rgba(9,6,28,.97)');
    c.fillStyle = wg;
    c.beginPath();
    c.moveTo(-tw, top);
    c.quadraticCurveTo(0, top - 2.5, tw, top);
    c.lineTo(bw, bot);
    c.quadraticCurveTo(0, bot + 2, -bw, bot);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,.2)';
    c.lineWidth = 1.1;
    c.stroke();
    // odbicie neonów na szybie
    c.fillStyle = variant === 'phantom' ? 'rgba(190,140,255,.2)' : 'rgba(255,120,190,.18)';
    c.beginPath();
    c.moveTo(-tw * 0.55, top + 1.5);
    c.lineTo(-tw * 0.05, top + 1.5);
    c.lineTo(-bw * 0.35, bot - 1.5);
    c.lineTo(-bw * 0.8, bot - 1.5);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(120,235,255,.13)';
    c.beginPath();
    c.moveTo(tw * 0.2, top + 1.5);
    c.lineTo(tw * 0.62, top + 1.5);
    c.lineTo(bw * 0.32, bot - 1.5);
    c.lineTo(0, bot - 1.5);
    c.closePath();
    c.fill();
    if (variant === 'sport') {
      // żaluzje na szybie
      c.strokeStyle = 'rgba(8,4,20,.6)';
      c.lineWidth = 1.4;
      for (let i = 1; i <= 3; i++) {
        const yy = top + (bot - top) * (i / 4);
        const half = tw + (bw - tw) * (i / 4);
        c.beginPath(); c.moveTo(-half + 2, yy); c.lineTo(half - 2, yy); c.stroke();
      }
    }
    c.restore();
  }

  function drawCarLights(c, s, variant, t) {
    const h = s.h, ty = s.tailY;
    const flick = 0.86 + 0.14 * Math.sin(t * 7 + 1);
    if (variant === 'taxi') {
      drawGlow(c, C.gold, 0, ty + 4, h * 1.55, 0.5 * flick);
      c.fillStyle = '#ff9d2e';
      rr(c, -h + 7, ty, (h - 7) * 2, 7.5, 3.2); c.fill();
      c.strokeStyle = '#ffe9a6'; c.lineWidth = 1.1; c.stroke();
      c.fillStyle = '#ffcf63';
      rr(c, -h + 11, ty + 2.3, 24, 2.4, 1.2); c.fill();
      for (const side of [-1, 1]) {
        c.fillStyle = '#ff5a3a';
        rr(c, side < 0 ? -h + 2 : h - 10.5, ty + 2, 8.5, 15, 2.6); c.fill();
        c.strokeStyle = 'rgba(255,225,180,.7)'; c.lineWidth = 1; c.stroke();
        c.fillStyle = '#ffd27a';
        rr(c, side < 0 ? -h + 4 : h - 8.5, ty + 4.5, 4.5, 4, 1.5); c.fill();
      }
      // szachownica taksówki
      const rowY = s.shoulder + 7;
      for (let r = 0; r < 1; r++) {
        for (let i = 0; i < 9; i++) {
          const bx = -27 + i * 6;
          c.fillStyle = i % 2 === 0 ? 'rgba(255,209,84,.9)' : 'rgba(20,10,6,.82)';
          c.fillRect(bx, rowY + r * 4.5, 6, 4.5);
        }
      }
      c.strokeStyle = 'rgba(255,220,150,.35)'; c.lineWidth = 0.8;
      c.strokeRect(-27, rowY, 54, 4.5);
    } else if (variant === 'sport') {
      drawGlow(c, C.pink, 0, ty + 5, h * 1.75, 0.6 * flick);
      for (const side of [-1, 1]) {
        c.beginPath();
        c.moveTo(side * (h - 3), ty - 2);
        c.lineTo(side * (h - 25), ty + 2);
        c.lineTo(side * (h - 17), ty + 9);
        c.lineTo(side * (h - 4), ty + 13);
        c.closePath();
        const lg = c.createLinearGradient(-h, ty, h, ty + 10);
        lg.addColorStop(0, '#ff8a5a'); lg.addColorStop(0.5, '#ff2560'); lg.addColorStop(1, '#ff5f9f');
        c.fillStyle = lg; c.fill();
        c.strokeStyle = 'rgba(255,205,220,.75)'; c.lineWidth = 1.1; c.stroke();
        c.strokeStyle = 'rgba(255,240,245,.8)'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(side * (h - 7), ty + 2); c.lineTo(side * (h - 20), ty + 5); c.stroke();
      }
      c.fillStyle = '#ff3d7a';
      rr(c, -15, ty + 3, 30, 3.2, 1.5); c.fill();
      c.fillStyle = 'rgba(255,255,255,.8)';
      rr(c, -8, ty + 4, 16, 1.2, 0.6); c.fill();
    } else if (variant === 'van') {
      drawGlow(c, C.red, 0, ty + 8, h * 1.5, 0.42 * flick);
      for (const side of [-1, 1]) {
        const x = side < 0 ? -h + 2.5 : h - 11;
        const lg = c.createLinearGradient(0, ty - 8, 0, ty + 26);
        lg.addColorStop(0, '#ff7a55'); lg.addColorStop(0.4, '#ff3348'); lg.addColorStop(1, '#b81436');
        c.fillStyle = lg;
        rr(c, x, ty - 7, 8.5, 34, 3); c.fill();
        c.strokeStyle = 'rgba(255,205,180,.68)'; c.lineWidth = 1; c.stroke();
        c.fillStyle = '#ffc35c';
        rr(c, x + 2, ty + 12, 4.5, 7, 1.4); c.fill();
      }
      drawGlow(c, C.red, 0, s.shoulder - 6, 24, 0.5 * flick);
      c.fillStyle = '#ff4058';
      rr(c, -10, s.shoulder - 8, 20, 3.6, 1.6); c.fill();
    } else {
      // phantom — świetlny pas i rdzeń
      drawGlow(c, C.violet, 0, ty + 3, h * 1.9, 0.64 * flick);
      const lg = c.createLinearGradient(-h, 0, h, 0);
      lg.addColorStop(0, '#5be7ff'); lg.addColorStop(0.35, '#ff45e0'); lg.addColorStop(0.65, '#ff45e0'); lg.addColorStop(1, '#b58bff');
      c.fillStyle = lg;
      rr(c, -h + 6, ty, (h - 6) * 2, 5.5, 2.6); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 0.8; c.stroke();
      c.fillStyle = 'rgba(7,4,26,.85)';
      for (let i = -2; i <= 2; i++) c.fillRect(i * 11 - 0.9, ty + 0.4, 1.8, 4.7);
      c.save();
      c.translate(0, ty + 16);
      c.rotate(Math.PI / 4);
      c.fillStyle = 'rgba(255,69,224,.85)';
      c.fillRect(-4, -4, 8, 8);
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1; c.strokeRect(-4, -4, 8, 8);
      c.restore();
    }
  }

  function drawCarLocal(c, variant, t, boosting) {
    const s = CAR_STYLES[variant] || CAR_STYLES.sport;
    const h = s.h, r = s.roof, rw = s.roofW, sh = s.shoulder, b = s.bottom;
    const flick = Math.sin(t * 44) * 0.5 + 0.5;

    // podświetlenie podwozia
    drawGlow(c, variant === 'phantom' ? C.violet : C.pink, 0, b + 1, h * 1.45, boosting ? 0.42 : 0.22);

    // pędniki / płomienie
    if (variant === 'phantom') {
      const len = boosting ? 46 + flick * 10 : 17 + Math.sin(t * 24) * 3;
      for (const side of [-1, 1]) {
        drawFlame(c, side * s.flameX, b - 2, len, boosting ? 7.5 : 5.2, false, t + (side > 0 ? 0.3 : 0));
      }
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 2; i++) {
        const rr2 = 15 + i * 7 + Math.sin(t * 3.2 + i) * 2;
        c.strokeStyle = `rgba(181,139,255,${0.42 - i * 0.14})`;
        c.lineWidth = 1.6;
        c.beginPath();
        c.ellipse(0, b + 3, rr2 * 1.9, 4.2 + i * 1.2, 0, 0, TAU);
        c.stroke();
      }
      c.restore();
    } else {
      const len = boosting ? 44 + flick * 12 : 13 + Math.sin(t * 24) * 3;
      for (const side of [-1, 1]) {
        drawFlame(c, side * s.flameX, b - 3, len * (side > 0 ? 0.94 : 1), boosting ? s.flameW : s.flameW * 0.68, boosting, t + (side > 0 ? 0.25 : 0));
      }
    }

    // koła / płozy
    if (variant !== 'phantom') {
      for (const side of [-1, 1]) {
        const wx = side > 0 ? h - 5 : -h - 5;
        c.fillStyle = '#05040d';
        rr(c, wx, b - 23, 11, 30, 4.5); c.fill();
        c.strokeStyle = 'rgba(58,42,98,.9)'; c.lineWidth = 1.2; c.stroke();
        c.strokeStyle = s.neonB; c.globalAlpha = 0.45; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(side > 0 ? h + 4.4 : -h - 4.4, b - 14); c.lineTo(side > 0 ? h + 4.4 : -h - 4.4, b - 6); c.stroke();
        c.globalAlpha = 1;
      }
    }

    // nadwozie
    const bodyG = c.createLinearGradient(0, r - 4, 0, b + 3);
    bodyG.addColorStop(0, s.bodyA);
    bodyG.addColorStop(0.34, s.bodyB);
    bodyG.addColorStop(0.76, s.bodyC);
    bodyG.addColorStop(1, '#050310');
    c.fillStyle = bodyG;
    carBodyPath(c, s);
    c.fill();
    const rimG = c.createLinearGradient(-h, 0, h, 0);
    rimG.addColorStop(0, s.neonA);
    rimG.addColorStop(0.5, variant === 'phantom' ? '#8a5bff' : '#d06cff');
    rimG.addColorStop(1, s.neonB);
    c.strokeStyle = rimG;
    c.lineWidth = 2;
    c.stroke();

    // linie boczne i refleks
    c.strokeStyle = 'rgba(255,255,255,.11)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(-h + 5, sh + 2); c.lineTo(-h + 6, b - 15);
    c.moveTo(h - 5, sh + 2); c.lineTo(h - 6, b - 15);
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.08)';
    c.beginPath();
    c.moveTo(-rw + 2, r + 3.2); c.lineTo(rw - 2, r + 3.2);
    c.stroke();

    // szyba / tylne drzwi
    drawCarWindow(c, s, variant, t);

    if (variant === 'taxi') {
      // lampa na dachu
      drawGlow(c, C.gold, 0, r - 8, 34, 0.55);
      c.fillStyle = '#2a1806';
      rr(c, -19, r - 13, 38, 12, 3.5); c.fill();
      c.fillStyle = '#ffd44f';
      rr(c, -16.5, r - 11.2, 33, 8.2, 2.2); c.fill();
      c.fillStyle = '#2a1304';
      c.font = '700 7px "Russo One", Rajdhani, sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('TAXI', 0, r - 6.8);
      c.strokeStyle = 'rgba(255,245,200,.6)'; c.lineWidth = 0.8;
      c.beginPath(); c.moveTo(-13, r - 9.8); c.lineTo(11, r - 9.8); c.stroke();
      // listwa zderzaka
      c.fillStyle = 'rgba(255,215,120,.22)';
      rr(c, -h + 9, sh + 21, (h - 9) * 2, 2.6, 1.3); c.fill();
    } else if (variant === 'sport') {
      // spojler
      c.fillStyle = '#120711';
      rr(c, -h - 2, sh - 5, (h + 2) * 2, 7.5, 3.2); c.fill();
      c.strokeStyle = 'rgba(255,90,150,.65)'; c.lineWidth = 1.1; c.stroke();
      c.fillStyle = '#241022';
      rr(c, -h + 13, sh + 1, 4.5, 11, 1.5); c.fill();
      rr(c, h - 17.5, sh + 1, 4.5, 11, 1.5); c.fill();
      c.strokeStyle = 'rgba(91,231,255,.75)'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-h + 8, sh - 1.8); c.lineTo(-h + 24, sh - 1.8); c.moveTo(h - 24, sh - 1.8); c.lineTo(h - 8, sh - 1.8); c.stroke();
      // wloty dyfuzora
      c.fillStyle = '#07040d';
      rr(c, -h + 10, b - 14, (h - 10) * 2, 9, 2.6); c.fill();
      c.strokeStyle = 'rgba(255,90,150,.3)'; c.lineWidth = 0.9;
      for (let i = -2; i <= 2; i++) {
        c.beginPath(); c.moveTo(i * 12, b - 13.5); c.lineTo(i * 12, b - 5.5); c.stroke();
      }
      // pasy na klapie
      c.fillStyle = 'rgba(91,231,255,.75)';
      c.fillRect(-8.5, sh + 15, 4, 8);
      c.fillStyle = 'rgba(255,77,141,.8)';
      c.fillRect(4.5, sh + 15, 4, 8);
    } else if (variant === 'van') {
      // drzwi ładunkowe
      c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1.1;
      rr(c, -h + 6.5, sh - 1, (h - 6.5) * 2, b - sh - 10, 3.5); c.stroke();
      c.beginPath(); c.moveTo(0, sh); c.lineTo(0, b - 9); c.stroke();
      c.fillStyle = 'rgba(0,0,0,.22)';
      c.fillRect(-1.3, sh, 2.6, b - sh - 9);
      // klamki
      c.fillStyle = '#d7c8a6';
      rr(c, -8.5, sh + 15, 5.5, 2.4, 1); c.fill();
      rr(c, 3, sh + 15, 5.5, 2.4, 1); c.fill();
      // emblemat z błyskawicą
      const ey = sh + 34;
      drawGlow(c, C.gold, 0, ey, 32, 0.34);
      c.fillStyle = 'rgba(20,10,5,.75)';
      c.beginPath(); c.arc(0, ey, 13, 0, TAU); c.fill();
      c.strokeStyle = '#ffc45e'; c.lineWidth = 1.5; c.stroke();
      c.fillStyle = '#ffd670';
      c.beginPath();
      c.moveTo(2, ey - 9); c.lineTo(-5.5, ey - 0.5); c.lineTo(-0.8, ey - 0.5);
      c.lineTo(-2.4, ey + 9); c.lineTo(5.5, ey - 1.6); c.lineTo(0.8, ey - 1.6);
      c.closePath(); c.fill();
      // odblaski na narożnikach
      c.fillStyle = 'rgba(255,180,70,.75)';
      rr(c, -h + 12, b - 8.5, 7, 2.6, 1); c.fill();
      rr(c, h - 19, b - 8.5, 7, 2.6, 1); c.fill();
      // belka dachowa
      c.fillStyle = '#171021';
      rr(c, -rw - 2, r - 2, (rw + 2) * 2, 4.5, 2); c.fill();
    } else {
      // phantom — płetwa i energoelementy
      c.fillStyle = 'rgba(14,8,44,.9)';
      c.beginPath(); c.moveTo(-4.5, r + 2); c.lineTo(0, r - 14); c.lineTo(4.5, r + 2); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(181,139,255,.85)'; c.lineWidth = 1.2; c.stroke();
      drawGlow(c, C.cyan, 0, r - 11, 12, 0.6);
      c.fillStyle = '#b7f6ff';
      c.beginPath(); c.arc(0, r - 11, 2.2, 0, TAU); c.fill();
      for (const side of [-1, 1]) {
        c.strokeStyle = 'rgba(181,139,255,.45)'; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(side * (h - 7), sh + 6); c.lineTo(side * (h - 10), b - 12); c.stroke();
        c.fillStyle = '#090620';
        rr(c, side < 0 ? -h - 3 : h - 6, b - 16, 9, 15, 4); c.fill();
        c.strokeStyle = 'rgba(91,231,255,.65)'; c.lineWidth = 1; c.stroke();
      }
      c.fillStyle = 'rgba(181,139,255,.2)';
      rr(c, -h + 10, sh + 21, (h - 10) * 2, 2.2, 1.1); c.fill();
    }

    drawCarLights(c, s, variant, t);

    // zderzak i tablica
    c.fillStyle = '#07050f';
    rr(c, -h + 6, b - 11, (h - 6) * 2, 8, 3); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.09)'; c.lineWidth = 1; c.stroke();
    c.strokeStyle = s.neonB; c.globalAlpha = 0.5; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(-h + 12, b - 3.2); c.lineTo(h - 12, b - 3.2); c.stroke();
    c.globalAlpha = 1;
    const py = b - 22;
    c.fillStyle = '#eee9ff';
    rr(c, -13, py, 26, 9, 2.3); c.fill();
    c.strokeStyle = 'rgba(40,20,70,.55)'; c.lineWidth = 0.9; c.stroke();
    c.fillStyle = '#1a1036';
    c.font = '700 5.2px Rajdhani, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(s.plate, 0, py + 4.9);
  }

  function drawScooterLocal(c, t, boosting) {
    c.save();
    c.scale(0.82, 0.85);
    c.translate(0, 2);
    drawBikeLocal(c, t, boosting);
    // chorągiewka dostawcy
    c.strokeStyle = '#a6ffb4';
    c.lineWidth = 1.5;
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(30, -58); c.lineTo(37, -96); c.stroke();
    const wave = Math.sin(t * 11) * 2.2;
    c.fillStyle = '#8dff9c';
    c.beginPath();
    c.moveTo(37, -96); c.quadraticCurveTo(44 + wave, -93, 50, -89 + wave * 0.4);
    c.lineTo(37.5, -84); c.closePath(); c.fill();
    c.restore();
  }

  art.drawPlayer = function () {
    const st = NK.state, v = NK.view, c = v.ctx;
    const pl = st.player;
    const k = v.bikeK;
    const xS = v.cx + pl.x * v.xBase;
    const bob = Math.sin(st.time * 7.2) * 1.6 * k + (st.boosting ? Math.sin(st.time * 48) * 0.75 * k : 0);
    const yS = v.playY + bob;
    const veh = NK.vehicle ? NK.vehicle() : null;
    const isCar = !!(veh && veh.type === 'car');
    const isScooter = !!(veh && veh.variant === 'skuter');

    // poświata i cień na drodze
    drawGlow(c, st.boosting ? C.orange : C.cyan, xS, yS + 9 * k, (isCar ? 118 : 96) * k, st.boosting ? 0.42 : 0.24);
    drawGlow(c, C.pink, xS, yS + 5 * k, (isCar ? 72 : 58) * k, 0.2);
    c.save();
    c.fillStyle = 'rgba(0,0,0,.55)';
    c.beginPath();
    c.ellipse(xS, yS + 12 * k, (isCar ? 48 : 34) * k, (isCar ? 10 : 8.5) * k, 0, 0, TAU);
    c.fill();
    c.restore();

    const blink = st.invuln > 0 && st.mode === 'playing' && st.shield <= 0;
    c.save();
    c.translate(xS, yS);
    c.rotate(pl.lean + Math.sin(st.time * 2.7) * 0.012);
    c.scale(k, k);
    if (blink) c.globalAlpha = 0.48 + 0.3 * Math.sin(st.time * 32);
    if (isCar) drawCarLocal(c, veh.variant, st.time, st.boosting);
    else if (isScooter) drawScooterLocal(c, st.time, st.boosting);
    else drawBikeLocal(c, st.time, st.boosting);
    c.restore();

    if (st.shield > 0) drawShieldBubble(xS, yS, k, st.time);
  };

  function drawShieldBubble(xS, yS, k, t) {
    const v = NK.view, c = v.ctx;
    const cy = yS - 52 * k;
    const r = 76 * k;
    const pulse = 0.88 + 0.12 * Math.sin(t * 4.2);
    c.save();
    c.globalCompositeOperation = 'lighter';
    drawGlow(c, C.teal, xS, cy, r * 1.75, 0.16);
    c.translate(xS, cy);
    c.rotate(t * 0.55);
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * TAU / 6 - Math.PI / 2;
      const px = Math.cos(a) * r, py = Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = `rgba(88,255,230,${0.055 * pulse})`;
    c.fill();
    c.strokeStyle = `rgba(142,255,242,${0.78 * pulse})`;
    c.lineWidth = Math.max(1.6, 2.3 * k);
    c.lineJoin = 'round';
    c.stroke();
    c.rotate(-t * 1.35);
    c.setLineDash([r * 0.24, r * 0.2]);
    c.strokeStyle = 'rgba(88,255,230,.48)';
    c.lineWidth = Math.max(1.2, 1.6 * k);
    c.beginPath();
    c.arc(0, 0, r * 0.87, 0, TAU);
    c.stroke();
    c.restore();
  }

  // ── cząsteczki ──────────────────────────────────────────
  function drawParticles() {
    const st = NK.state, v = NK.view, c = v.ctx;
    const parts = st.particles;
    if (!parts.length) return;

    // dym (normalny blending)
    for (const p of parts) {
      if (p.type !== 'smoke') continue;
      const k = clamp(p.life / p.maxLife, 0, 1);
      drawGlow(c, p.color, p.x, p.y, p.size * (1 + (1 - k) * (p.growth || 1.2)), 0.38 * k, 'source-over');
    }

    // dodające światło: kropki, iskry, pierścienie
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      const k = clamp(p.life / p.maxLife, 0, 1);
      if (p.type === 'dot') {
        drawGlow(c, p.color, p.x, p.y, p.size * (0.6 + k * 0.8), 0.85 * k);
        c.fillStyle = `rgba(255,255,255,${0.6 * k})`;
        c.beginPath(); c.arc(p.x, p.y, Math.max(0.8, p.size * 0.2 * k), 0, TAU); c.fill();
      } else if (p.type === 'spark') {
        const tail = p.tail || 3.5;
        c.strokeStyle = NK.U.rgba(p.color, 0.9 * k);
        c.lineWidth = Math.max(1, p.size * k);
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(p.x, p.y);
        c.lineTo(p.x - p.vx * tail * 0.018, p.y - p.vy * tail * 0.018);
        c.stroke();
      } else if (p.type === 'ring') {
        const rr2 = p.r0 + (p.r1 - p.r0) * (1 - k * k);
        c.strokeStyle = NK.U.rgba(p.color, 0.8 * k);
        c.lineWidth = Math.max(1, (p.width || 3) * k);
        c.beginPath();
        c.ellipse(p.x, p.y, rr2, rr2 * (p.flat || 0.62), 0, 0, TAU);
        c.stroke();
      }
    }
    c.restore();

    // odłamki
    for (const p of parts) {
      if (p.type !== 'shard') continue;
      const k = clamp(p.life / p.maxLife, 0, 1);
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.rot);
      c.globalAlpha = Math.min(1, k * 2.5);
      c.fillStyle = NK.U.rgba(p.color, 0.95);
      c.fillRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.7);
      c.restore();
    }

    // teksty
    c.save();
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (const p of parts) {
      if (p.type !== 'text') continue;
      const k = clamp(p.life / p.maxLife, 0, 1);
      const age = 1 - k;
      const alpha = k > 0.72 ? (1 - k) / 0.28 : Math.min(1, k * 3.5);
      const scale = k > 0.72 ? 0.7 + (1 - k) / 0.28 * 0.38 : 1.08 - Math.min(0.08, age * 0.3);
      c.save();
      c.translate(p.x, p.y);
      c.scale(scale, scale);
      c.globalAlpha = Math.max(0, alpha);
      c.font = `700 ${p.size}px Rajdhani, "Trebuchet MS", sans-serif`;
      c.lineJoin = 'round';
      c.lineWidth = Math.max(3, p.size * 0.2);
      c.strokeStyle = 'rgba(7,3,22,.82)';
      c.strokeText(p.text, 0, 0);
      c.fillStyle = p.color;
      c.fillText(p.text, 0, 0);
      c.restore();
    }
    c.restore();
  }

  // ── kompozycja klatki ───────────────────────────────────
  art.render = function (dt) {
    const st = NK.state, v = NK.view, c = v.ctx;
    const { W, H, DPR } = v;
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, W, H);
    c.drawImage(v.bg, 0, 0, W, H);

    art.drawSkyCars(dt);

    const sh = st.shake;
    const shx = sh > 0.05 ? Math.sin(st.time * 83.1) * sh : 0;
    const shy = sh > 0.05 ? Math.cos(st.time * 97.3) * sh * 0.7 : 0;

    c.save();
    c.translate(shx, shy);

    art.drawRoad();

    // lista obiektów sortowana od najdalszego
    const list = [];
    art.collectScenery(list);
    for (const e of st.entities) {
      if (e.kind === 'obstacle' && e.hit) continue;
      if (e.z < -1.7 || e.z > CFG.FAR_Z + 1.5) continue;
      list.push(e);
    }
    list.sort((a, b) => b.z - a.z);
    for (const it of list) {
      if (it.kind === 'pickup' || it.kind === 'obstacle') art.drawEntity(it);
      else art.drawScenery(it);
    }

    art.drawFog();
    art.drawSpeedLines(dt);
    art.drawRain(dt);

    if (st.mode !== 'crashing' && st.mode !== 'gameover') art.drawPlayer();

    drawParticles();
    c.restore();

    // błysk ekranu (bez wstrząsu)
    if (st.flash > 0.008) {
      c.fillStyle = NK.U.rgba(st.flashColor, Math.min(0.72, st.flash));
      c.fillRect(0, 0, W, H);
    }
  };
})();
