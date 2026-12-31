/* Korona Cieni — rekwizyty, portale, kapliczki, skrzynie, echa */
(function () {
  const CG = (window.CG = window.CG || {});
  const art = CG.art;
  const { iso, rgba, hash, roundRect, shade } = art;

  const FLAME = {
    village: ['#ff9a3c', '#ffd37a', '#fff3c4'], crypt: ['#2fb8b0', '#77f2e4', '#e3fffb'], grove: ['#67c96a', '#c8ff8a', '#f2ffe0'],
    forge: ['#ff6a2a', '#ffb13c', '#fff0a8'], citadel: ['#4f9fe0', '#a9e6ff', '#f0fcff'], cathedral: ['#a44cff', '#e38cff', '#ffe6ff']
  };
  const THEME_FLAME = (zone) => FLAME[zone.theme] || FLAME.village;

  function flame(ctx, x, y, s, time, seed, cols) {
    const f = Math.sin(time * 8 + seed * 5) * 0.16 + Math.sin(time * 13 + seed) * 0.07;
    for (let i = 0; i < 3; i++) {
      const k = 1 - i * 0.26, sway = Math.sin(time * 6 + seed + i * 1.3) * 4 * s;
      ctx.fillStyle = cols[i];
      ctx.beginPath(); ctx.moveTo(x - 10 * s * k, y);
      ctx.quadraticCurveTo(x - 12 * s * k + sway, y - 16 * s * k, x + sway * 1.4, y - (30 + f * 20) * s * k);
      ctx.quadraticCurveTo(x + 12 * s * k + sway, y - 14 * s * k, x + 10 * s * k, y);
      ctx.closePath(); ctx.fill();
    }
  }
  art.drawFlame = flame;
  art.themeFlame = THEME_FLAME;

  function propBrazier(ctx, time, zone, fx, px, py, s = 1) {
    art.shadow(ctx, 0, 2, 17 * s, 8 * s, 0.35);
    ctx.strokeStyle = '#1b1a20'; ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
    for (const dx of [-9, 0, 9]) { ctx.beginPath(); ctx.moveTo(dx * s, -3 * s); ctx.lineTo(dx * 0.5 * s, -16 * s); ctx.stroke(); }
    ctx.fillStyle = '#23232c'; ctx.beginPath(); ctx.ellipse(0, -18 * s, 15 * s, 6 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3a3c48'; ctx.beginPath(); ctx.ellipse(0, -20 * s, 15 * s, 6 * s, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = 'rgba(255,210,150,.45)'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.ellipse(0, -20 * s, 14 * s, 5.5 * s, 0, 0, Math.PI); ctx.stroke();
    const cols = THEME_FLAME(zone);
    art.glow(ctx, 0, -36 * s, 60 * s, cols[0], 0.24, 'lighter');
    flame(ctx, 0, -20 * s, 0.8 * s, time, px + py, cols);
    ctx.fillStyle = '#1d1c24'; ctx.beginPath(); ctx.ellipse(0, -5, 4 * s, 2.5 * s, 0, 0, Math.PI * 2); ctx.fill();
    if (fx) fx.lights.push({ x: px, y: py - 30 * s, r: 160 * s, c: cols[1], i: 0.38 + 0.08 * Math.sin(time * 7 + px) });
  }

  function propPillar(ctx, time, zone, fx, px, py) {
    const T = art.theme(zone);
    art.shadow(ctx, 0, 3, 25, 11, 0.42);
    // base
    ctx.fillStyle = '#1b1a24'; ctx.beginPath(); ctx.moveTo(-22, -8); ctx.lineTo(0, 2); ctx.lineTo(22, -8); ctx.lineTo(22, 0); ctx.lineTo(0, 10); ctx.lineTo(-22, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = T.wallTop; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(22, -8); ctx.lineTo(0, 2); ctx.lineTo(-22, -8); ctx.closePath(); ctx.fill();
    // shaft
    const sg = ctx.createLinearGradient(-14, 0, 14, 0); sg.addColorStop(0, art.shade(T.wallL, 1.35)); sg.addColorStop(0.5, T.wallR); sg.addColorStop(1, art.shade(T.wallR, 0.7));
    ctx.fillStyle = sg; ctx.fillRect(-11, -62, 22, 48);
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.moveTo(-11, -14); ctx.lineTo(0, -8); ctx.lineTo(0, -62); ctx.lineTo(-11, -62); ctx.closePath(); ctx.fill();
    // fluting
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1;
    for (const dx of [-5, 0, 5]) { ctx.beginPath(); ctx.moveTo(dx, -60); ctx.lineTo(dx, -16); ctx.stroke(); }
    // top capital
    ctx.fillStyle = art.shade(T.wallL, 1.5); ctx.beginPath(); ctx.moveTo(-17, -64); ctx.lineTo(0, -73); ctx.lineTo(17, -64); ctx.lineTo(17, -57); ctx.lineTo(0, -48); ctx.lineTo(-17, -57); ctx.closePath(); ctx.fill();
    ctx.fillStyle = art.shade(T.wallTop, 1.08); ctx.beginPath(); ctx.moveTo(0, -78); ctx.lineTo(17, -70); ctx.lineTo(0, -62); ctx.lineTo(-17, -70); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(T.accent, 0.75); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(4, -40); ctx.lineTo(0, -34); ctx.lineTo(-4, -40); ctx.closePath(); ctx.stroke();
    if (fx) fx.lights.push({ x: px, y: py - 38, r: 60, c: T.accent, i: 0.12 + 0.05 * Math.sin(time * 2 + px) });
  }

  function propSarcophagus(ctx, time, zone, fx) {
    const T = art.theme(zone);
    art.shadow(ctx, 0, 3, 27, 12, 0.42);
    ctx.fillStyle = art.shade(T.wallL, 1.15); ctx.beginPath(); ctx.moveTo(-26, -8); ctx.lineTo(0, 4); ctx.lineTo(26, -8); ctx.lineTo(26, -24); ctx.lineTo(0, -12); ctx.lineTo(-26, -24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = art.shade(T.wallR, 0.95); ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(26, -8); ctx.lineTo(26, -24); ctx.lineTo(0, -12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = T.wallTop; ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(26, -24); ctx.lineTo(0, -12); ctx.lineTo(-26, -24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = art.shade(T.wallTop, 1.12); ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(25, -25); ctx.lineTo(0, -14); ctx.lineTo(-25, -25); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(T.accent, 0.55); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(0, -17); ctx.moveTo(-4, -22.5); ctx.lineTo(4, -22.5); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(-8, -15); ctx.lineTo(-11, -8); ctx.stroke();
    // candle
    ctx.fillStyle = '#e8dfc6'; ctx.fillRect(17, -38, 4, 8); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.ellipse(19, -42 + Math.sin(time * 8) * 1.2, 2, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    if (fx) fx.lights.push({ x: 19, y: -38, r: 46, c: '#ffd27a', i: 0.2 });
  }

  function propBones(ctx) {
    ctx.strokeStyle = '#c9c1ae'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.save(); ctx.translate(0, -2); ctx.rotate(-0.35); ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(11, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(-16, -3, 2.5, 0, Math.PI * 2); ctx.arc(-16, 3, 2.5, 0, Math.PI * 2); ctx.arc(12, -3, 2.5, 0, Math.PI * 2); ctx.arc(12, 3, 2.5, 0, Math.PI * 2); ctx.fillStyle = '#c9c1ae'; ctx.fill(); ctx.restore();
    // skull
    ctx.fillStyle = '#ddd6c4'; ctx.beginPath(); ctx.arc(4, -11, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d0c8b4'; ctx.fillRect(0, -7, 9, 6);
    ctx.fillStyle = '#1b1d24'; ctx.beginPath(); ctx.arc(1, -12, 2, 0, Math.PI * 2); ctx.arc(7.5, -12, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(3.5, -7, 1.2, 3); ctx.fillRect(6, -7, 1.2, 3);
  }

  function propTree(ctx, time, zone, fx, px, py, variant = 0) {
    const T = art.theme(zone), sw = Math.sin(time * 0.9 + px * 0.3 + py * 0.2) * 0.035;
    art.shadow(ctx, 2, 4, 30, 12, 0.36);
    // trunk
    const tg = ctx.createLinearGradient(-8, 0, 8, 0); tg.addColorStop(0, '#2b1e17'); tg.addColorStop(0.5, '#5d4230'); tg.addColorStop(1, '#3d2a1f');
    ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-8, 2); ctx.quadraticCurveTo(-5, -22, -10, -44); ctx.lineTo(9, -44); ctx.quadraticCurveTo(4, -22, 8, 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,14,10,.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-2, -4); ctx.quadraticCurveTo(-5, -22, -3, -40); ctx.stroke();
    ctx.save(); ctx.translate(0, -42); ctx.rotate(sw);
    const leaves = zone.theme === 'grove' ? ['#1b4a35', '#2b6a45', '#46905a', '#79b86b'] : ['#244238', '#356353', '#4f8468', '#8bb37a'];
    const blobs = [[0, -18, 27, 21], [-20, -6, 20, 16], [21, -7, 21, 17], [-7, -36, 21, 17], [13, -31, 18, 15]];
    for (const [bx, by, rx, ry] of blobs) { ctx.fillStyle = leaves[0]; ctx.beginPath(); ctx.ellipse(bx + 2, by + 3, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); }
    for (const [bx, by, rx, ry] of blobs) { ctx.fillStyle = leaves[1]; ctx.beginPath(); ctx.ellipse(bx, by, rx * 0.9, ry * 0.88, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = leaves[2]; ctx.beginPath(); ctx.ellipse(-6, -27, 20, 14, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(9, -9, 14, 10, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = leaves[3]; ctx.beginPath(); ctx.ellipse(-10, -32, 9, 6, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(7, -30, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
    if (zone.theme === 'grove') {
      for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,190,210,.7)' : 'rgba(240,255,180,.65)'; ctx.beginPath(); ctx.arc(-15 + i * 11, -18 + (i % 3) * 8, 2, 0, Math.PI * 2); ctx.fill(); }
      // hanging moss
      ctx.strokeStyle = 'rgba(110,160,100,.6)'; ctx.lineWidth = 1.3;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-18 + i * 16, 0); ctx.quadraticCurveTo(-16 + i * 16, 10, -19 + i * 16, 17 + (i % 2) * 6); ctx.stroke(); }
    }
    ctx.restore();
  }

  function propBush(ctx, time, zone) {
    const leaves = zone.theme === 'grove' ? ['#1e4533', '#356c48', '#68a467'] : ['#254137', '#3b6350', '#6b9a72'];
    art.shadow(ctx, 0, 1, 17, 7, 0.3);
    ctx.fillStyle = leaves[0]; for (const [x, y, r] of [[-8, -7, 11], [8, -6, 10], [0, -13, 13]]) { ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.8, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = leaves[1]; for (const [x, y, r] of [[-7, -9, 8], [7, -8, 7], [0, -15, 10]]) { ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.76, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = leaves[2]; ctx.beginPath(); ctx.ellipse(-4, -18, 6, 4, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(7, -11, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 3; i++) { ctx.fillStyle = zone.theme === 'grove' ? 'rgba(255,170,200,.75)' : 'rgba(255,220,140,.7)'; ctx.beginPath(); ctx.arc(-9 + i * 8, -10 - (i % 2) * 5, 1.7, 0, Math.PI * 2); ctx.fill(); }
  }

  function propMushroom(ctx, time, zone, fx, px, py) {
    const T = art.theme(zone);
    for (const [dx, dy, s, c] of [[-9, -2, 0.8, '#7ee8d0'], [8, 0, 1, '#b6f58a'], [0, -6, 0.65, '#ffe59a']]) {
      ctx.fillStyle = '#d9d4be'; ctx.fillRect(dx - 1.5 * s, dy - 9 * s, 3 * s, 9 * s);
      ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(dx, dy - 9 * s, 8 * s, 4.5 * s, 0, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.beginPath(); ctx.arc(dx - 2 * s, dy - 11 * s, 1.2 * s, 0, Math.PI * 2); ctx.arc(dx + 3 * s, dy - 10 * s, 1 * s, 0, Math.PI * 2); ctx.fill();
    }
    art.glow(ctx, 0, -8, 24, '#9affc4', 0.16 + 0.06 * Math.sin(time * 3 + px), 'lighter');
    if (fx) fx.lights.push({ x: px, y: py - 8, r: 46, c: '#9affc4', i: 0.18 });
  }

  function shard(ctx, x, y, w, h, lean, c1, c2, c3) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(lean);
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, c1); g.addColorStop(0.45, c2); g.addColorStop(0.55, c2); g.addColorStop(1, c3);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w * 0.35, -h * 0.72); ctx.lineTo(0, -h); ctx.lineTo(w * 0.38, -h * 0.7); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(-w * 0.2, -h * 0.1); ctx.lineTo(-w * 0.12, -h * 0.76); ctx.lineTo(0, -h * 0.92); ctx.lineTo(-w * 0.02, -h * 0.1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -h); ctx.lineTo(w * 0.05, -h * 0.2); ctx.lineTo(w / 2, 0); ctx.stroke();
    ctx.restore();
  }
  function propCrystal(ctx, time, zone, fx, px, py, s = 1) {
    const T = art.theme(zone), c = zone.theme === 'forge' ? ['#ffb45c', '#ff7a3c', '#ffe4a8'] : zone.theme === 'cathedral' ? ['#b26bff', '#6f3bc9', '#f0d0ff'] : ['#5cc9ef', '#2e7fb5', '#dcf7ff'];
    art.shadow(ctx, 0, 2, 20 * s, 8 * s, 0.35);
    art.glow(ctx, 0, -24 * s, 56 * s, c[0], 0.28 + 0.08 * Math.sin(time * 2 + px), 'lighter');
    shard(ctx, -9 * s, 0, 13 * s, 32 * s, -0.25, c[0], c[1], c[2]);
    shard(ctx, 7 * s, 0, 14 * s, 38 * s, 0.22, c[0], c[1], c[2]);
    shard(ctx, 0, 1, 16 * s, 50 * s, 0.02, c[2], c[0], c[1]);
    shard(ctx, -16 * s, 1, 9 * s, 19 * s, -0.5, c[0], c[1], c[2]);
    if (fx) fx.lights.push({ x: px, y: py - 24 * s, r: 100 * s, c: c[0], i: 0.3 });
  }
  function propIceSpike(ctx, time, zone, fx, px, py) {
    art.shadow(ctx, 0, 2, 22, 9, 0.35);
    art.glow(ctx, 0, -22, 54, '#8fdcff', 0.22, 'lighter');
    shard(ctx, -9, 0, 12, 30, -0.22, '#bfeaff', '#5c9fca', '#eafaff');
    shard(ctx, 8, 0, 13, 42, 0.18, '#c9efff', '#4d8eb9', '#effbff');
    shard(ctx, 0, 1, 18, 54, 0.02, '#e4f8ff', '#7bbfe4', '#5c9fca');
    shard(ctx, 17, 1, 8, 22, 0.42, '#bfeaff', '#5c9fca', '#eafaff');
    if (fx) fx.lights.push({ x: px, y: py - 25, r: 90, c: '#8fdcff', i: 0.24 });
  }

  function propAnvil(ctx, time, zone) {
    art.shadow(ctx, 0, 2, 20, 8, 0.4);
    ctx.fillStyle = '#3a2a21'; ctx.beginPath(); ctx.ellipse(0, -3, 17, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#4d382b'; ctx.beginPath(); ctx.ellipse(0, -7, 17, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#2c211b'; ctx.beginPath(); ctx.ellipse(0, -7, 17, 7, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#25262e'; ctx.beginPath(); ctx.moveTo(-16, -27); ctx.lineTo(16, -27); ctx.lineTo(11, -18); ctx.lineTo(-8, -18); ctx.lineTo(-8, -10); ctx.lineTo(8, -10); ctx.lineTo(11, -6); ctx.lineTo(-11, -6); ctx.lineTo(-9, -18); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(15, -27); ctx.lineTo(28, -23); ctx.lineTo(15, -19); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(160,175,200,.4)'; ctx.fillRect(-13, -27, 22, 2.5);
    const T = art.theme(zone);
    art.glow(ctx, 0, -30, 26, T.accent, 0.15 + 0.08 * Math.sin(time * 4), 'lighter');
  }

  function propBarrel(ctx) {
    art.shadow(ctx, 0, 2, 15, 7, 0.38);
    const g = ctx.createLinearGradient(-12, 0, 12, 0); g.addColorStop(0, '#3a281c'); g.addColorStop(0.45, '#6d4a31'); g.addColorStop(1, '#3c2a1f');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-12, -2); ctx.quadraticCurveTo(-15, -17, -11, -32); ctx.lineTo(11, -32); ctx.quadraticCurveTo(15, -17, 12, -2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4d3524'; ctx.beginPath(); ctx.ellipse(0, -32, 11, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#2a1d15'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = '#8a8e99'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(0, -24, 13, 4.6, 0, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -9, 13, 4.6, 0, 0, Math.PI); ctx.stroke();
  }
  function propCrate(ctx) {
    art.shadow(ctx, 0, 2, 18, 8, 0.38);
    ctx.fillStyle = '#3a291c'; ctx.beginPath(); ctx.moveTo(-16, -6); ctx.lineTo(0, 2); ctx.lineTo(0, 26); ctx.lineTo(-16, 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5a402b'; ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(16, -6); ctx.lineTo(16, 18); ctx.lineTo(0, 26); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6f4f34'; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(16, -6); ctx.lineTo(0, 2); ctx.lineTo(-16, -6); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,12,8,.55)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-16, 6); ctx.lineTo(0, 14); ctx.lineTo(16, 6); ctx.moveTo(0, 14); ctx.lineTo(0, 26); ctx.stroke();
    ctx.strokeStyle = 'rgba(200,160,100,.28)'; ctx.beginPath(); ctx.moveTo(-13, -5); ctx.lineTo(0, 2); ctx.lineTo(13, -5); ctx.stroke();
  }
  function propWell(ctx, time, zone, fx, px, py) {
    art.shadow(ctx, 0, 6, 31, 13, 0.42);
    art.glow(ctx, 0, -18, 46, '#6fe0e8', 0.18 + 0.05 * Math.sin(time * 2), 'lighter');
    const T = art.theme(zone);
    // roof
    ctx.fillStyle = '#2e221a'; ctx.fillRect(-24, -74, 4, 50); ctx.fillRect(20, -74, 4, 50);
    ctx.fillStyle = '#4a2e26'; ctx.beginPath(); ctx.moveTo(-34, -70); ctx.lineTo(0, -98); ctx.lineTo(34, -70); ctx.lineTo(0, -78); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2b1c18'; ctx.beginPath(); ctx.moveTo(-34, -70); ctx.lineTo(0, -78); ctx.lineTo(34, -70); ctx.lineTo(0, -64); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,190,120,.28)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-33, -71); ctx.lineTo(0, -97); ctx.stroke();
    // ring
    ctx.fillStyle = T.wallL; ctx.beginPath(); ctx.ellipse(0, -8, 27, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = T.wallTop; ctx.beginPath(); ctx.ellipse(0, -19, 27, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#102a34'; ctx.beginPath(); ctx.ellipse(0, -19, 20, 9.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(130,230,240,.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(-3 + Math.sin(time) * 2, -19, 12, 5.5, 0, 0, Math.PI * 2); ctx.stroke();
    // stones
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 20, -19 + Math.sin(a) * 9.5); ctx.lineTo(Math.cos(a) * 27, -19 + Math.sin(a) * 13); ctx.stroke(); }
    ctx.strokeStyle = '#8a7a64'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, -76); ctx.lineTo(0, -44); ctx.stroke();
    ctx.fillStyle = '#6d5135'; ctx.fillRect(-5, -47, 10, 8);
    if (fx) fx.lights.push({ x: px, y: py - 20, r: 80, c: '#5fd0e0', i: 0.18 });
  }
  function propLamp(ctx, time, zone, fx, px, py) {
    const T = art.theme(zone);
    art.shadow(ctx, 0, 2, 13, 5, 0.36);
    ctx.strokeStyle = '#181a22'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -58); ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -56); ctx.quadraticCurveTo(2, -68, 12, -64); ctx.stroke();
    ctx.fillStyle = '#2a2c36'; ctx.fillRect(-6, -3, 12, 4);
    ctx.fillStyle = '#1c1e28'; ctx.beginPath(); ctx.moveTo(7, -64); ctx.lineTo(17, -64); ctx.lineTo(15, -50); ctx.lineTo(9, -50); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.moveTo(9.5, -62); ctx.lineTo(14.5, -62); ctx.lineTo(13.5, -52); ctx.lineTo(10.5, -52); ctx.closePath(); ctx.fill();
    art.glow(ctx, 12, -57, 34 + Math.sin(time * 5 + px) * 2, '#ffc86b', 0.38, 'lighter');
    if (fx) fx.lights.push({ x: px + 12, y: py - 56, r: 120, c: '#ffd28a', i: 0.34 + 0.05 * Math.sin(time * 6 + px) });
  }
  function propStatue(ctx, time, zone) {
    const T = art.theme(zone);
    art.shadow(ctx, 0, 3, 23, 10, 0.42);
    ctx.fillStyle = art.shade(T.stone, 0.62); ctx.beginPath(); ctx.moveTo(-18, -4); ctx.lineTo(0, 5); ctx.lineTo(18, -4); ctx.lineTo(18, -18); ctx.lineTo(0, -9); ctx.lineTo(-18, -18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = art.shade(T.stone, 0.82); ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(18, -4); ctx.lineTo(18, -18); ctx.lineTo(0, -9); ctx.closePath(); ctx.fill();
    ctx.fillStyle = art.shade(T.stone, 1.1); ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(18, -18); ctx.lineTo(0, -27); ctx.lineTo(-18, -18); ctx.closePath(); ctx.fill();
    // robed figure
    const g = ctx.createLinearGradient(-14, -70, 14, -20); g.addColorStop(0, art.shade(T.stone, 1.15)); g.addColorStop(1, art.shade(T.stone, 0.6));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-13, -22); ctx.quadraticCurveTo(-10, -44, -7, -56); ctx.lineTo(7, -56); ctx.quadraticCurveTo(10, -44, 13, -22); ctx.closePath(); ctx.fill();
    // wings
    ctx.fillStyle = art.shade(T.stone, 0.78);
    ctx.beginPath(); ctx.moveTo(-7, -52); ctx.quadraticCurveTo(-28, -68, -24, -40); ctx.quadraticCurveTo(-18, -46, -10, -38); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(7, -52); ctx.quadraticCurveTo(28, -68, 24, -40); ctx.quadraticCurveTo(18, -46, 10, -38); ctx.closePath(); ctx.fill();
    // hood/head
    ctx.fillStyle = art.shade(T.stone, 0.9); ctx.beginPath(); ctx.arc(0, -64, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(10,12,18,.55)'; ctx.beginPath(); ctx.ellipse(0, -63, 4.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    // sword down
    ctx.strokeStyle = art.shade(T.stone, 1.3); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(0, -12); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-5, -40); ctx.lineTo(5, -40); ctx.stroke();
    ctx.fillStyle = rgba(T.accent, 0.8); ctx.beginPath(); ctx.arc(0, -63, 1.3, 0, Math.PI * 2); ctx.fill();
  }
  function propRuneStone(ctx, time, zone, fx, px, py) {
    const T = art.theme(zone);
    art.shadow(ctx, 0, 2, 20, 8, 0.38);
    art.glow(ctx, 0, -30, 42, '#9df08e', 0.18 + 0.08 * Math.sin(time * 2.4 + px), 'lighter');
    const g = ctx.createLinearGradient(-14, -50, 16, 0); g.addColorStop(0, '#6d7f6d'); g.addColorStop(0.5, '#45574c'); g.addColorStop(1, '#2a3933');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-14, 2); ctx.lineTo(-11, -36); ctx.lineTo(-3, -56); ctx.lineTo(8, -49); ctx.lineTo(15, -30); ctx.lineTo(13, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(100,150,90,.55)'; ctx.beginPath(); ctx.ellipse(-7, -44, 7, 4, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(180,255,150,.85)'; ctx.lineWidth = 1.7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(5, -32); ctx.lineTo(0, -24); ctx.lineTo(5, -16); ctx.moveTo(-5, -28); ctx.lineTo(7, -28); ctx.stroke();
    ctx.beginPath(); ctx.arc(1, -8, 2, 0, Math.PI * 2); ctx.stroke();
    if (fx) fx.lights.push({ x: px, y: py - 28, r: 72, c: '#9df08e', i: 0.2 });
  }
  function propBanner(ctx, time, zone) {
    const T = art.theme(zone), sway = Math.sin(time * 1.7) * 3;
    ctx.strokeStyle = '#7d6a4c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -74); ctx.stroke();
    ctx.fillStyle = '#d8b46a'; ctx.beginPath(); ctx.arc(0, -77, 3.5, 0, Math.PI * 2); ctx.fill();
    const g = ctx.createLinearGradient(-13, -68, 13, -18); g.addColorStop(0, '#5a2c76'); g.addColorStop(1, '#2b1640');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-12, -68); ctx.lineTo(12, -68); ctx.lineTo(12 + sway, -22); ctx.lineTo(sway * 0.7, -30); ctx.lineTo(-12 + sway, -22); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(T.accent, 0.65); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-12, -68); ctx.lineTo(12, -68); ctx.stroke();
    ctx.strokeStyle = '#e2bf76'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(sway * 0.25, -56); ctx.lineTo(sway * 0.25 + 5, -47); ctx.lineTo(sway * 0.25, -38); ctx.lineTo(sway * 0.25 - 5, -47); ctx.closePath(); ctx.stroke();
  }

  art.drawProp = function (ctx, prop, zone, time, fx) {
    const p = iso(prop.x, prop.y);
    ctx.save(); ctx.translate(p.x, p.y);
    switch (prop.type) {
      case 'brazier': propBrazier(ctx, time, zone, fx, p.x, p.y, 1); break;
      case 'pillar': propPillar(ctx, time, zone, fx, p.x, p.y); break;
      case 'sarcophagus': propSarcophagus(ctx, time, zone, fx); break;
      case 'bones': propBones(ctx); break;
      case 'tree': propTree(ctx, time, zone, fx, p.x, p.y); break;
      case 'bush': propBush(ctx, time, zone); break;
      case 'mushroom': propMushroom(ctx, time, zone, fx, p.x, p.y); break;
      case 'crystal': propCrystal(ctx, time, zone, fx, p.x, p.y); break;
      case 'iceSpike': propIceSpike(ctx, time, zone, fx, p.x, p.y); break;
      case 'anvil': propAnvil(ctx, time, zone); break;
      case 'barrel': propBarrel(ctx); break;
      case 'crate': propCrate(ctx); break;
      case 'well': propWell(ctx, time, zone, fx, p.x, p.y); break;
      case 'lamp': propLamp(ctx, time, zone, fx, p.x, p.y); break;
      case 'statue': propStatue(ctx, time, zone); break;
      case 'runeStone': propRuneStone(ctx, time, zone, fx, p.x, p.y); break;
      case 'banner': propBanner(ctx, time, zone); break;
    }
    ctx.restore();
  };

  /* ── Interaktywne obiekty ───────────────────────────────── */
  art.drawPortal = function (ctx, x, y, time, zone, active = true) {
    const p = iso(x, y), T = art.theme(zone), cols = THEME_FLAME(zone);
    ctx.save(); ctx.translate(p.x, p.y);
    art.glow(ctx, 0, -34, 90, cols[0], 0.26 + 0.08 * Math.sin(time * 2.4), 'lighter');
    // base ring
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, 2, 36, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = rgba(cols[1], 0.7); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(0, 0, 32, 14, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = rgba(cols[1], 0.35); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0, 25, 10.5, 0, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + time * 0.25; ctx.fillStyle = rgba(cols[2], 0.75); ctx.beginPath(); ctx.arc(Math.cos(a) * 32, Math.sin(a) * 14, 2.4, 0, Math.PI * 2); ctx.fill(); }
    // swirling oval
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, -40, 24, 44, 0, 0, Math.PI * 2); ctx.clip();
    const g = ctx.createRadialGradient(0, -40, 2, 0, -40, 46); g.addColorStop(0, cols[2]); g.addColorStop(0.3, cols[1]); g.addColorStop(0.7, cols[0]); g.addColorStop(1, 'rgba(8,10,24,.9)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -40, 25, 45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.32)'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let a = 0; a <= 30; a++) { const ang = a / 30 * Math.PI * 2 + time * (1.4 + i * 0.3) + i; const rr = 4 + a / 30 * 26; const px2 = Math.cos(ang) * rr * 0.55, py2 = -40 + Math.sin(ang) * rr * 1.5; a === 0 ? ctx.moveTo(px2, py2) : ctx.lineTo(px2, py2); } ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = rgba(cols[2], 0.85); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(0, -40, 24, 44, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -40, 26.5, 46.5, 0, 0.2 + time * 0.2, 1.7 + time * 0.2); ctx.stroke();
    // arch stones
    for (const [sx, sy, w, h] of [[-27, -20, 9, 30], [23, -22, 10, 34], [-6, -86, 12, 12]]) { ctx.fillStyle = T.wallTop; ctx.beginPath(); ctx.moveTo(sx, sy + h); ctx.lineTo(sx + w / 2, sy + h - 4); ctx.lineTo(sx + w, sy + h); ctx.lineTo(sx + w, sy + h + 8); ctx.lineTo(sx + w / 2, sy + h + 12); ctx.lineTo(sx, sy + h + 8); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  };

  art.drawShrine = function (ctx, x, y, time, zone) {
    const p = iso(x, y), cols = THEME_FLAME(zone), T = art.theme(zone);
    ctx.save(); ctx.translate(p.x, p.y);
    art.glow(ctx, 0, -42, 95 + Math.sin(time * 2) * 8, cols[1], 0.3, 'lighter');
    // steps
    ctx.fillStyle = 'rgba(0,0,0,.36)'; ctx.beginPath(); ctx.ellipse(0, 4, 35, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = shade(T.stone, 0.55); ctx.beginPath(); ctx.moveTo(-30, -6); ctx.lineTo(0, 8); ctx.lineTo(30, -6); ctx.lineTo(30, 2); ctx.lineTo(0, 16); ctx.lineTo(-30, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = shade(T.stone, 0.82); ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(30, -6); ctx.lineTo(30, 2); ctx.lineTo(0, 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = T.wallTop; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(30, -6); ctx.lineTo(0, 8); ctx.lineTo(-30, -6); ctx.closePath(); ctx.fill();
    // pedestal
    ctx.fillStyle = shade(T.stone, 0.65); ctx.beginPath(); ctx.moveTo(-15, -16); ctx.lineTo(0, -8); ctx.lineTo(0, -36); ctx.lineTo(-15, -44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = shade(T.stone, 0.95); ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(15, -16); ctx.lineTo(15, -44); ctx.lineTo(0, -36); ctx.closePath(); ctx.fill();
    ctx.fillStyle = T.wallTop; ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(15, -38); ctx.lineTo(0, -30); ctx.lineTo(-15, -38); ctx.closePath(); ctx.fill();
    // rune on pedestal
    ctx.strokeStyle = rgba(cols[2], 0.8); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(5, -34); ctx.lineTo(0, -27); ctx.lineTo(-5, -34); ctx.closePath(); ctx.stroke();
    // floating flame
    const by = -74 + Math.sin(time * 1.8) * 3;
    art.glow(ctx, 0, by, 46, cols[1], 0.45, 'lighter');
    ctx.fillStyle = cols[2]; ctx.beginPath(); ctx.arc(0, by, 8, 0, Math.PI * 2); ctx.fill();
    flame(ctx, 0, by, 0.65, time, 2.3, cols);
    // orbiting sparks
    for (let i = 0; i < 5; i++) { const a = time * 0.9 + i * 1.256; ctx.fillStyle = rgba(cols[2], 0.8); ctx.beginPath(); ctx.arc(Math.cos(a) * 27, -42 + Math.sin(a) * 9 + Math.sin(time * 3 + i) * 2, 1.8, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#f2e6cc'; ctx.font = '600 11px Cinzel, serif'; ctx.textAlign = 'center'; ctx.fillText('KAPLICZKA', 0, 34);
    ctx.restore();
  };

  art.drawChest = function (ctx, x, y, time, zone, open) {
    const p = iso(x, y), T = art.theme(zone);
    ctx.save(); ctx.translate(p.x, p.y);
    if (open) {
      art.glow(ctx, 0, -12, 55, '#ffd27a', 0.25, 'lighter');
    } else {
      art.glow(ctx, 0, -16, 42, '#ffd27a', 0.14 + 0.06 * Math.sin(time * 2.5), 'lighter');
    }
    art.shadow(ctx, 0, 1, 22, 10, 0.4);
    // base
    ctx.fillStyle = '#3e2a1d'; ctx.beginPath(); ctx.moveTo(-19, -8); ctx.lineTo(0, 0); ctx.lineTo(0, 19); ctx.lineTo(-19, 11); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5a3d28'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(19, -8); ctx.lineTo(19, 11); ctx.lineTo(0, 19); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6d4c32'; ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(19, -14); ctx.lineTo(0, -6); ctx.lineTo(-19, -14); ctx.closePath(); ctx.fill();
    if (open) {
      ctx.fillStyle = '#2c1c14'; ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(0, -21); ctx.lineTo(16, -12); ctx.lineTo(0, -4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd67a'; ctx.beginPath(); ctx.ellipse(0, -10, 12, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6a472f'; ctx.beginPath(); ctx.moveTo(-19, -14); ctx.lineTo(-17, -36); ctx.lineTo(0, -44); ctx.lineTo(17, -36); ctx.lineTo(19, -14); ctx.lineTo(0, -22); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = '#7a5638'; ctx.beginPath(); ctx.moveTo(-19, -14); ctx.quadraticCurveTo(0, -34, 19, -14); ctx.lineTo(0, -6); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#e3b85d'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-17, -14); ctx.quadraticCurveTo(0, -32, 17, -14); ctx.stroke();
    }
    ctx.strokeStyle = '#d9ad55'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-12, -11); ctx.lineTo(-12, 8); ctx.moveTo(12, -11); ctx.lineTo(12, 8); ctx.stroke();
    ctx.fillStyle = open ? '#a9853f' : '#f4cc72'; art.roundRect(ctx, -4, open ? -8 : -14, 8, 9, 2); ctx.fill(); ctx.fillStyle = '#3a281a'; ctx.beginPath(); ctx.arc(0, open ? -4 : -10, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  art.drawEcho = function (ctx, x, y, time, zone, collected) {
    if (collected) return;
    const p = iso(x, y), T = art.theme(zone), bob = Math.sin(time * 2.2 + x * 1.7) * 5;
    ctx.save(); ctx.translate(p.x, p.y);
    art.glow(ctx, 0, -30 + bob, 42, T.accent, 0.32 + 0.1 * Math.sin(time * 3), 'lighter');
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 2, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
    // memory crystal diamond
    ctx.save(); ctx.translate(0, -32 + bob); ctx.rotate(Math.sin(time * 1.3) * 0.16);
    const g = ctx.createLinearGradient(-10, -14, 10, 14); g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, T.accent); g.addColorStop(1, 'rgba(40,40,80,.7)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(10, 0); ctx.lineTo(0, 15); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(0, 15); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.stroke();
    ctx.restore();
    // little wisp ring
    ctx.strokeStyle = rgba(T.accent, 0.4); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(0, -12, 16 + Math.sin(time * 2) * 2, 6, 0, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 3; i++) { const a = time * 1.4 + i * 2.094; ctx.fillStyle = rgba('#ffffff', 0.75); ctx.beginPath(); ctx.arc(Math.cos(a) * 15, -30 + bob + Math.sin(a) * 8, 1.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  };

  art.drawGateCell = function (ctx, x, y, time, zone) {
    const p = iso(x, y), T = art.theme(zone), cols = THEME_FLAME(zone);
    ctx.save(); ctx.translate(p.x, p.y);
    // energy wall column
    const g = ctx.createLinearGradient(0, -78, 0, 6);
    g.addColorStop(0, 'rgba(10,6,22,.1)'); g.addColorStop(0.25, rgba(cols[1], 0.34)); g.addColorStop(0.85, rgba(cols[0], 0.62)); g.addColorStop(1, rgba(cols[2], 0.85));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-19, 0); ctx.lineTo(-19, -74); ctx.lineTo(0, -84); ctx.lineTo(19, -74); ctx.lineTo(19, 0); ctx.lineTo(0, 9); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(cols[2], 0.75); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-19, 0); ctx.lineTo(-19, -74); ctx.lineTo(0, -84); ctx.lineTo(19, -74); ctx.lineTo(19, 0); ctx.stroke();
    // runes
    for (let i = 0; i < 3; i++) {
      const ry = -60 + i * 20 + Math.sin(time * 2.2 + i) * 2;
      ctx.strokeStyle = rgba(cols[2], 0.55 + 0.25 * Math.sin(time * 3 + i)); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-5, ry); ctx.lineTo(4, ry + 5); ctx.lineTo(-4, ry + 10); ctx.stroke();
    }
    ctx.fillStyle = '#1a1426'; ctx.beginPath(); ctx.moveTo(-23, 4); ctx.lineTo(-23, -8); ctx.lineTo(-16, -20); ctx.lineTo(-9, -8); ctx.lineTo(-9, 4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(9, 4); ctx.lineTo(9, -14); ctx.lineTo(16, -28); ctx.lineTo(23, -14); ctx.lineTo(23, 4); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
})();
