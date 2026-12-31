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

  art.drawPlayer = function () {
    const st = NK.state, v = NK.view, c = v.ctx;
    const pl = st.player;
    const k = v.bikeK;
    const xS = v.cx + pl.x * v.xBase;
    const bob = Math.sin(st.time * 7.2) * 1.6 * k + (st.boosting ? Math.sin(st.time * 48) * 0.75 * k : 0);
    const yS = v.playY + bob;

    // poświata i cień na drodze
    drawGlow(c, st.boosting ? C.orange : C.cyan, xS, yS + 9 * k, 96 * k, st.boosting ? 0.42 : 0.24);
    drawGlow(c, C.pink, xS, yS + 5 * k, 58 * k, 0.2);
    c.save();
    c.fillStyle = 'rgba(0,0,0,.55)';
    c.beginPath();
    c.ellipse(xS, yS + 12 * k, 34 * k, 8.5 * k, 0, 0, TAU);
    c.fill();
    c.restore();

    const blink = st.invuln > 0 && st.mode === 'playing' && st.shield <= 0;
    c.save();
    c.translate(xS, yS);
    c.rotate(pl.lean + Math.sin(st.time * 2.7) * 0.012);
    c.scale(k, k);
    if (blink) c.globalAlpha = 0.48 + 0.3 * Math.sin(st.time * 32);
    drawBikeLocal(c, st.time, st.boosting);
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
