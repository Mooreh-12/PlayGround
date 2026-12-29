/* Scene backdrops — part B: forge, brewery, farm, pasture, camp, market, battlefields. */
(function () {
  const PX = window.PX;
  const BD = window.BD;
  const px = PX.px;

  /* ================= FORGE ================= */
  BD.static.forge = g => {
    px(g, 0, 0, 512, 176, '#191623');
    // brick wall
    const r = PX.rng(31);
    for (let y = 0, row = 0; y < 132; y += 12, row++) {
      for (let x = -((row % 2) * 15); x < 512; x += 30) {
        px(g, x, y, 30, 12, '#120f1b'); px(g, x + 1, y + 1, 28, 10, ['#252134', '#2a253a', '#221e31'][Math.floor(r() * 3)]);
        px(g, x + 1, y + 1, 28, 1, 'rgba(255,255,255,.045)');
      }
    }
    // ceiling beam & chains
    px(g, 0, 0, 512, 9, '#120e18'); px(g, 0, 9, 512, 2, '#30283a');
    px(g, 300, 9, 2, 34, '#3b3548'); px(g, 312, 9, 2, 22, '#3b3548'); px(g, 300, 42, 14, 4, '#57506a');
    px(g, 286, 8, 34, 4, '#4a3a2c');
    // furnace hood & structure
    PX.poly(g, [[338, 30], [470, 30], [494, 52], [314, 52]], '#3b3447');
    PX.poly(g, [[338, 30], [470, 30], [478, 38], [330, 38]], '#4c4459');
    px(g, 317, 52, 174, 86, '#2e2839');
    const fr = PX.rng(12);
    for (let row = 0; row < 6; row++) for (let col = 0; col < 6; col++) {
      const x = 320 + col * 28 + (row % 2) * 9, y = 56 + row * 13, w = 26;
      if (x > 356 && x < 452 && y > 74) continue;
      px(g, x, y, w, 11, ['#433b52', '#4c435c', '#3c354b'][Math.floor(fr() * 3)]);
      px(g, x, y, w, 2, '#5c526d'); px(g, x, y + 10, w, 1, '#231e2e');
    }
    // furnace mouth
    PX.poly(g, [[350, 132], [350, 88], [364, 72], [442, 72], [456, 88], [456, 132]], '#1a1219');
    PX.poly(g, [[356, 132], [356, 90], [368, 76], [438, 76], [450, 90], [450, 132]], '#2a1717');
    px(g, 344, 132, 118, 8, '#4a4258'); px(g, 344, 132, 118, 2, '#6a607f');
    // furnace decorations: pipes / chains
    px(g, 478, 62, 8, 72, '#38314a'); px(g, 478, 62, 2, 72, '#574e6c');
    px(g, 336, 40, 30, 6, '#4d3f35'); px(g, 402, 40, 42, 6, '#4d3f35');
    // weapon rack left
    px(g, 22, 42, 136, 5, '#6a4a33'); px(g, 22, 42, 136, 1, '#966a47'); px(g, 30, 47, 5, 66, '#4a3426'); px(g, 144, 47, 5, 66, '#4a3426');
    const sword = (x, len, c) => { px(g, x - 2, 66, 5, len, c); px(g, x - 2, 66, 2, len, '#e3ebf2'); px(g, x - 7, 64, 15, 4, '#c9934a'); px(g, x - 2, 60, 5, 10, '#6b4428'); };
    sword(46, 48, '#aab4c2'); sword(78, 42, '#d7c48a'); sword(108, 52, '#93a0b0');
    // shield
    px(g, 124, 78, 22, 26, '#4a5468'); px(g, 128, 82, 14, 18, '#6a7890'); px(g, 134, 86, 2, 10, '#c9934a'); px(g, 130, 90, 10, 2, '#c9934a');
    // quench trough left
    px(g, 26, 130, 86, 26, '#3c2b25'); px(g, 26, 130, 86, 6, '#6f5138'); px(g, 32, 136, 74, 14, '#22465c'); px(g, 32, 136, 74, 3, '#4b88a6'); px(g, 26, 156, 8, 8, '#2a1c18'); px(g, 104, 156, 8, 8, '#2a1c18');
    // anvil
    PX.poly(g, [[172, 150], [232, 150], [226, 140], [178, 140]], '#3a3448');
    px(g, 190, 124, 24, 16, '#3c364c'); px(g, 182, 112, 44, 12, '#4c465e');
    PX.poly(g, [[182, 112], [152, 116], [154, 122], [184, 122]], '#4c465e');
    px(g, 182, 112, 44, 3, '#8b94ab'); px(g, 152, 116, 28, 2, '#8b94ab'); px(g, 186, 115, 30, 2, '#2e293d');
    px(g, 186, 124, 4, 14, '#59526d');
    // floor
    px(g, 0, 132, 512, 44, '#201b2c');
    for (let i = 0; i < 8; i++) { px(g, 0, 136 + i * 5, 512, 4, i % 2 ? '#262034' : '#1d1828'); px(g, (i * 71) % 512, 136 + i * 5, 2, 4, '#141019'); }
    // wall lantern
    px(g, 280, 50, 2, 16, '#2a2636'); px(g, 274, 66, 14, 18, '#16131f'); px(g, 277, 69, 8, 12, '#ffd27a'); px(g, 279, 71, 4, 6, '#fff3c4'); PX.glow(g, 281, 76, 58, '#ffb45a', 0.28);
  };
  BD.dynamic.forge = (g, now, env) => {
    const hit = env.hit.forge || 0;
    // furnace fire glow
    PX.glow(g, 402, 114, 140, '#ff8a3c', 0.34 + Math.sin(now * 8) * 0.04 + hit * 0.3);
    PX.drawFlame(g, 384, 132, now, 18, 34 + Math.sin(now * 9) * 3, ['#e8552a', '#ff922e', '#ffd15c', '#fff3b0']);
    PX.drawFlame(g, 420, 132, now + 1.7, 18, 38 + Math.sin(now * 10 + 1) * 3, ['#e8552a', '#ff922e', '#ffd15c', '#fff3b0']);
    px(g, 364, 127, 82, 5, '#3a1b17');
    // coals
    for (let i = 0; i < 9; i++) px(g, 368 + i * 9, 124 + ((i % 3) * 2), 5, 3, i % 2 ? '#b33a1e' : '#ff8a3c');
    // embers
    for (let i = 0; i < 10; i++) {
      const ph = ((now * (0.35 + (i % 3) * 0.1) + i * 0.37) % 1);
      px(g, 360 + ((i * 47) % 84) + Math.sin(now * 3 + i * 1.2) * 5, 122 - ph * 96, 2, 2, `rgba(255,${140 + (i % 3) * 30},70,${(1 - ph) * 0.9})`);
    }
    // hero hammering
    PX.drawHero(g, 274, 153, { facing: -1, tool: 'hammer', p: env.p, t: now, bob: Math.sin(now * 2.2) * 0.7 });
    if (hit > 0.4) { px(g, 204, 106, 3, 3, '#fff3b0'); px(g, 212, 102, 2, 2, '#ffd27a'); px(g, 198, 100, 2, 2, '#ffb04a'); }
  };

  /* ================= BREWERY ================= */
  BD.static.brewery = g => {
    px(g, 0, 0, 512, 176, '#191629');
    // stone wall
    const r = PX.rng(44);
    for (let y = 0, row = 0; y < 122; y += 14, row++) for (let x = -((row % 2) * 18); x < 512; x += 36) {
      px(g, x, y, 36, 14, '#12101d'); px(g, x + 1, y + 1, 34, 12, ['#252138', '#2a2540', '#211d33'][Math.floor(r() * 3)]);
      px(g, x + 1, y + 1, 34, 1, 'rgba(255,255,255,.05)');
    }
    // wainscot
    px(g, 0, 104, 512, 20, '#2b2131'); px(g, 0, 104, 512, 2, '#443349');
    // arched window
    px(g, 46, 18, 100, 88, '#201a2a');
    PX.poly(g, [[50, 102], [50, 52], [64, 30], [96, 20], [128, 30], [142, 52], [142, 102]], '#121329');
    PX.poly(g, [[55, 100], [55, 54], [67, 34], [96, 25], [125, 34], [137, 54], [137, 100]], '#1a1c40');
    for (let i = 0; i < 14; i++) { const x = 58 + r() * 74, y = 30 + r() * 62; px(g, x, y, 1, 1, r() > .5 ? '#dfe8ff' : '#aab8e8'); }
    PX.glow(g, 112, 44, 24, '#f6edc8', 0.4); PX.disc(g, 112, 44, 11, '#f6edc8'); PX.disc(g, 116, 41, 9, '#1a1c40');
    px(g, 94, 26, 4, 74, '#201a2a'); px(g, 54, 60, 84, 4, '#201a2a');
    px(g, 42, 102, 108, 7, '#4c3b56'); px(g, 42, 102, 108, 2, '#6e587c');
    // shelves left of window and right
    const shelf = (x, y, w) => { px(g, x, y, w, 4, '#6a4a3a'); px(g, x, y, w, 1, '#96694f'); px(g, x + 4, y + 4, 4, 6, '#3d2a22'); px(g, x + w - 8, y + 4, 4, 6, '#3d2a22'); };
    const bottle = (x, y, c, h, neck) => { px(g, x, y - h, 7, h, c); px(g, x + 1, y - h + 2, 2, h - 4, 'rgba(255,255,255,.35)'); px(g, x + 2, y - h - neck, 3, neck, c); px(g, x + 2, y - h - neck - 2, 3, 2, '#c9935a'); };
    shelf(16, 76, 128); shelf(16, 102, 128);
    [[24, 76, '#7a5ac8', 14, 4], [38, 76, '#d95c6a', 10, 3], [52, 76, '#3f9c8f', 16, 5], [68, 76, '#e0a43a', 11, 3], [84, 76, '#6a8fd9', 14, 4], [102, 76, '#b06ad9', 9, 3], [118, 76, '#4fae6a', 15, 4]].forEach(b => bottle(b[0], b[1], b[2], b[3], b[4]));
    [[22, 102, '#5fae7a', 12, 4], [36, 102, '#e0574d', 9, 3], [52, 102, '#e8b45a', 14, 4], [70, 102, '#7a6ad9', 10, 3], [86, 102, '#4a9cc9', 13, 4], [102, 102, '#d96a9a', 9, 3], [120, 102, '#8fc46a', 12, 4]].forEach(b => bottle(b[0], b[1], b[2], b[3], b[4]));
    // shelf right of window
    shelf(430, 70, 68); shelf(430, 98, 68);
    [[438, 70, '#7a5ac8', 14, 4], [452, 70, '#4fae8c', 11, 3], [468, 70, '#e0574d', 15, 4], [484, 70, '#e0a43a', 10, 3]].forEach(b => bottle(b[0], b[1], b[2], b[3], b[4]));
    [[438, 98, '#5fae7a', 12, 4], [454, 98, '#b06ad9', 14, 4], [470, 98, '#4a9cc9', 10, 3], [486, 98, '#e8b45a', 12, 4]].forEach(b => bottle(b[0], b[1], b[2], b[3], b[4]));
    // hanging herbs and crystals
    px(g, 180, 12, 190, 4, '#2a1f2a');
    for (let i = 0; i < 5; i++) { const x = 196 + i * 36; px(g, x, 16, 1, 12 + (i % 2) * 6, '#8a7a6a'); px(g, x - 4, 28 + (i % 2) * 6, 9, 12, ['#6fae7a', '#b9a0e8', '#d9b45a', '#d9808f', '#6fae9a'][i]); }
    // table foreground left
    px(g, 0, 132, 152, 44, '#2a2238'); px(g, 0, 132, 156, 7, '#5a4038'); px(g, 0, 132, 156, 2, '#84604a');
    // open book, mortar, candle
    px(g, 28, 120, 46, 14, '#d8ccb8'); px(g, 26, 122, 50, 11, '#a88f76'); px(g, 29, 118, 20, 12, '#e8dcc8'); px(g, 52, 118, 20, 12, '#e8dcc8'); px(g, 50, 118, 2, 14, '#a88f76');
    for (let i = 0; i < 3; i++) { px(g, 33, 121 + i * 3, 13, 1, '#7a6a5a'); px(g, 55, 121 + i * 3, 13, 1, '#7a6a5a'); }
    px(g, 96, 122, 22, 12, '#5a5468'); px(g, 99, 118, 16, 5, '#7a748c'); px(g, 112, 110, 4, 14, '#8a6a4a'); px(g, 110, 108, 8, 4, '#b08a5a');
    px(g, 136, 112, 5, 22, '#e8d8b0'); px(g, 137, 106, 3, 6, '#ffd27a'); PX.glow(g, 138, 108, 40, '#ffc46a', 0.38);
    // floor
    for (let y = 122; y < 176; y += 11) { px(g, 0, y, 512, 10, y % 22 < 11 ? '#262039' : '#211b32'); px(g, 0, y + 10, 512, 1, '#14101f'); }
    // rug under cauldron
    PX.ell(g, 386, 160, 96, 15, '#3a2a4f'); PX.ell(g, 386, 160, 82, 10, '#493463'); PX.ell(g, 386, 160, 58, 6, '#5c3f76');
  };
  BD.dynamic.brewery = (g, now, env) => {
    const hit = env.hit.brewery || 0;
    PX.glow(g, 386, 118, 130, '#7cf0b4', 0.2 + Math.sin(now * 4) * 0.04 + hit * 0.2);
    // fire under cauldron
    PX.drawFlame(g, 356, 154, now, 14, 24, ['#e8552a', '#ff922e', '#ffd15c', '#fff3b0']);
    PX.drawFlame(g, 416, 154, now + 2.1, 14, 22, ['#e8552a', '#ff922e', '#ffd15c', '#fff3b0']);
    // logs & stones
    px(g, 342, 154, 88, 5, '#3a2a2a'); px(g, 348, 150, 22, 4, '#5a3e2e'); px(g, 398, 150, 24, 4, '#5a3e2e');
    // cauldron legs
    px(g, 342, 142, 6, 14, '#1f1c28'); px(g, 424, 142, 6, 14, '#1f1c28'); px(g, 382, 146, 6, 10, '#1f1c28');
    // cauldron body
    PX.ell(g, 386, 122, 52, 30, '#1c1826'); PX.ell(g, 386, 120, 48, 27, '#2b2738'); PX.ell(g, 380, 114, 34, 17, '#3b3650');
    px(g, 334, 106, 104, 9, '#252132'); px(g, 336, 106, 100, 3, '#4b4562'); px(g, 338, 113, 96, 2, '#17141f');
    // handles
    px(g, 326, 106, 8, 5, '#2b2738'); px(g, 438, 106, 8, 5, '#2b2738');
    // glowing brew surface
    PX.ell(g, 386, 104, 46, 8, '#183a36'); PX.ell(g, 386, 104, 42, 6, '#3fc995'); PX.ell(g, 380, 103, 28, 4, '#7ff0b6'); PX.ell(g, 374, 102, 12, 2, '#d0ffe6');
    // bubbles
    for (let i = 0; i < 7; i++) {
      const ph = (now * (0.5 + (i % 3) * 0.17) + i * 0.23) % 1;
      const bx = 354 + ((i * 29) % 62), by = 104 - ph * 8;
      g.fillStyle = `rgba(200,255,225,${0.85 - ph * 0.6})`; g.beginPath(); g.arc(bx, by, 2 + (i % 3), 0, Math.PI * 2); g.fill();
    }
    // big rising steam clouds
    for (let i = 0; i < 6; i++) {
      const ph = (now * 0.42 + i * 0.17) % 1, cx = 352 + i * 14 + Math.sin(now * 1.7 + i * 1.9) * 12, cy = 98 - ph * 76, a = (1 - ph) * 0.3;
      g.fillStyle = `rgba(140,240,180,${a})`;
      for (let k = 0; k < 4; k++) g.fillRect(Math.round(cx - 8 + k * 5 + Math.sin(now * 2 + k) * 3), Math.round(cy - (k % 2) * 4), 10 + Math.round(ph * 8), 5);
    }
    // sparkles of magic
    for (let i = 0; i < 5; i++) {
      const ph = (now * 0.5 + i * 0.2) % 1;
      px(g, 340 + ((i * 53) % 96), 96 - ph * 54 + Math.sin(now * 3 + i) * 5, 2, 2, `rgba(200,255,230,${(1 - ph) * 0.9})`);
    }
    PX.drawHero(g, 282, 154, { facing: 1, tool: 'ladle', p: env.stir ? 1 : 0.1, t: now, bob: Math.sin(now * 2.2) * 0.7 });
  };

  /* ================= FARM ================= */
  BD.barn = (g, x, baseY, w, h, opts) => {
    opts = opts || {};
    const bodyH = h * 0.56, top = baseY - bodyH, roofTop = baseY - h;
    px(g, x, top, w, bodyH, '#b54b3f'); px(g, x, top, w, 3, '#d06a55'); px(g, x, top, 3, bodyH, '#8f3934');
    // vertical planks
    for (let i = 1; i < 6; i++) px(g, x + (w / 6) * i, top + 3, 2, bodyH - 3, '#9a3b35');
    // gambrel roof
    const mid = x + w / 2;
    PX.poly(g, [[x - 8, top + 2], [x + w * 0.16, roofTop + h * 0.22], [x + w * 0.3, roofTop + h * 0.22], [mid, roofTop], [x + w * 0.7, roofTop + h * 0.22], [x + w * 0.84, roofTop + h * 0.22], [x + w + 8, top + 2]], '#5d3038');
    PX.poly(g, [[x - 8, top + 2], [x + w * 0.16, roofTop + h * 0.22], [x + w * 0.3, roofTop + h * 0.22], [mid, roofTop], [x + w * 0.36, roofTop + h * 0.25], [x + w * 0.22, top + 2]], '#7b3f44');
    px(g, x - 8, top, w + 16, 4, '#f2e4cf'); px(g, x + 2, top, 3, bodyH, '#f2e4cf'); px(g, x + w - 5, top, 3, bodyH, '#f2e4cf');
    // loft window
    const lx = mid - w * 0.09, ly = top + 6, lw = w * 0.18, lh = bodyH * 0.26;
    px(g, lx - 2, ly - 2, lw + 4, lh + 4, '#f2e4cf'); px(g, lx, ly, lw, lh, '#4a262e'); px(g, lx + lw / 2 - 1, ly, 2, lh, '#f2e4cf'); px(g, lx, ly + lh / 2 - 1, lw, 2, '#f2e4cf');
    // hay peeking
    px(g, lx + 3, ly + lh - 5, lw - 6, 5, '#e8c25a');
    // doors
    const dw = w * 0.42, dh = bodyH * 0.68, dx = mid - dw / 2, dy = baseY - dh;
    px(g, dx - 3, dy - 3, dw + 6, dh + 3, '#f2e4cf'); px(g, dx, dy, dw, dh, '#7e2f2e');
    px(g, dx + dw / 2 - 1, dy, 2, dh, '#f2e4cf'); px(g, dx, dy, 2, dh, '#f2e4cf'); px(g, dx + dw - 2, dy, 2, dh, '#f2e4cf'); px(g, dx, dy, dw, 2, '#f2e4cf');
    PX.line(g, dx + 3, dy + 5, dx + dw / 2 - 4, dy + dh - 5, '#f2e4cf', 2); PX.line(g, dx + dw / 2 + 4, dy + 5, dx + dw - 4, dy + dh - 5, '#f2e4cf', 2);
    PX.line(g, dx + dw / 2 - 4, dy + 5, dx + 3, dy + dh - 5, '#f2e4cf', 2); PX.line(g, dx + dw - 4, dy + 5, dx + dw / 2 + 4, dy + dh - 5, '#f2e4cf', 2);
    if (opts.silo) {
      const sx = x + w + 8, sw = 30, sh = h * 0.86, sy = baseY - sh;
      px(g, sx, sy, sw, sh, '#d3c3aa'); px(g, sx, sy, 5, sh, '#b3a084'); px(g, sx + sw - 4, sy, 4, sh, '#a18e75');
      for (let i = 1; i < 5; i++) px(g, sx, sy + i * (sh / 5), sw, 2, '#9f8c74');
      PX.poly(g, [[sx - 4, sy], [sx + sw / 2, sy - 18], [sx + sw + 4, sy]], '#7c4a40');
      px(g, sx + sw / 2 - 3, sy - 18, 6, 5, '#e8c25a');
    }
  };
  BD.scarecrow = (g, x, baseY) => {
    px(g, x - 2, baseY - 50, 4, 54, '#6b4a30'); px(g, x - 22, baseY - 36, 44, 4, '#6b4a30');
    px(g, x - 14, baseY - 46, 28, 22, '#b54b3f'); px(g, x - 14, baseY - 46, 6, 22, '#8d3731'); px(g, x - 3, baseY - 46, 6, 22, '#d06a55');
    px(g, x - 8, baseY - 60, 16, 14, '#e0b777'); px(g, x - 4, baseY - 55, 3, 3, '#2a1a14'); px(g, x + 3, baseY - 55, 3, 3, '#2a1a14'); px(g, x - 2, baseY - 50, 5, 1, '#2a1a14');
    px(g, x - 16, baseY - 64, 32, 4, '#c9934a'); px(g, x - 9, baseY - 72, 18, 9, '#d9a441'); px(g, x - 6, baseY - 74, 12, 3, '#b37d2e');
    px(g, x - 20, baseY - 36, 5, 10, '#e8c25a'); px(g, x + 15, baseY - 36, 5, 10, '#e8c25a');
  };
  BD.fieldPatch = (g, cx, by, w, plot, now) => {
    PX.ell(g, cx, by, w / 2, 9, '#5d3f2b'); PX.ell(g, cx, by - 1, w / 2 - 4, 7, '#795338');
    for (let i = -1; i <= 1; i++) px(g, cx - w / 2 + 8, by - 2 + i * 4, w - 16, 2, '#5f412d');
    if (!plot || !plot.seedId) {
      // empty soil with tiny sprout marker
      for (let i = 0; i < 3; i++) px(g, cx - 16 + i * 16, by - 5, 3, 2, '#8a6242');
      return;
    }
    const s = DATA.SEED_BY_ID[plot.seedId]; if (!s) return;
    const stage = plot.ready ? 1 : Math.max(0.1, plot.frac || 0.1);
    for (let i = 0; i < 5; i++) {
      const px0 = cx - w / 2 + 12 + i * ((w - 24) / 4), py = by - 4;
      const hgt = 6 + stage * 22;
      px(g, px0, py - hgt, 2, hgt, s.crop === 'wheat' ? '#c99a3f' : '#4f8f51');
      if (s.crop === 'wheat') {
        if (stage > 0.45) { PX.ell(g, px0 + 1, py - hgt, 4, 7, '#d9a441'); PX.ell(g, px0 + 1, py - hgt - 2, 2, 5, '#f5d77a'); px(g, px0 + 1, py - hgt - 8, 2, 3, '#e8c25a'); }
        else { px(g, px0 - 2, py - hgt, 2, 5, '#7ab05a'); px(g, px0 + 3, py - hgt, 2, 5, '#7ab05a'); }
      } else if (s.crop === 'herb') {
        const sz = 3 + stage * 5;
        PX.ell(g, px0 + 1, py - hgt, sz, sz * 0.7, '#5caf63'); PX.ell(g, px0, py - hgt - 1, sz * 0.6, sz * 0.5, '#a3e08a');
        if (stage > 0.6) px(g, px0 + 1, py - hgt - sz, 2, 3, '#f2d76b');
      } else if (s.crop === 'tomato') {
        PX.ell(g, px0 + 1, py - hgt * 0.65, 4 + stage * 4, 5 + stage * 3, '#4f8f51');
        if (stage > 0.5) { px(g, px0 - 3, py - hgt * 0.7, 4, 4, '#e0574d'); px(g, px0 + 4, py - hgt * 0.5, 4, 4, '#f0856b'); px(g, px0 + 1, py - hgt * 0.95, 4, 4, '#e0574d'); }
      } else if (s.crop === 'moonflower') {
        px(g, px0, py - hgt, 2, hgt, '#6a8f6a');
        if (stage > 0.4) { PX.ell(g, px0 + 1, py - hgt, 5, 4, '#6d64c9'); PX.ell(g, px0 + 1, py - hgt - 1, 3, 2, '#b7a5ff'); if (stage > 0.85) { px(g, px0 + 1, py - hgt - 3, 2, 2, '#fff3ff'); } }
      } else if (s.crop === 'sunfruit') {
        px(g, px0, py - hgt, 3, hgt, '#6b4a2e'); PX.ell(g, px0 + 1, py - hgt, 8, 6, '#4f8f51'); PX.ell(g, px0, py - hgt - 1, 5, 4, '#6fbf5c');
        if (stage > 0.5) { PX.disc(g, px0 - 4, py - hgt + 3, 3, '#f6b53c'); PX.disc(g, px0 + 5, py - hgt - 2, 3, '#ffd76a'); PX.disc(g, px0 + 1, py - hgt + 6, 3, '#f6a53c'); }
      }
    }
    if (plot.ready) {
      const gl = 0.55 + Math.sin(now * 4 + cx) * 0.35; g.fillStyle = `rgba(255,225,140,${gl})`;
      px(g, cx - 22, by - 30, 2, 2, `rgba(255,240,180,${gl})`); px(g, cx + 18, by - 24, 2, 2, `rgba(255,240,180,${gl})`); px(g, cx + 2, by - 38, 2, 2, `rgba(255,240,180,${gl})`);
    }
  };
  BD.static.farm = g => {
    PX.bands(g, ['#5da9df', '#6fb8e6', '#84c7ec', '#9dd4ef', '#b9e1ed', '#d5eedf'], 0, 100);
    PX.glow(g, 442, 34, 56, '#fff3b0', 0.5); PX.disc(g, 442, 34, 17, '#fff3b0'); PX.disc(g, 442, 34, 12, '#fffbe0');
    PX.drawCloud(g, 30, 22, 1.3, '#ffffff', '#cfe3ee'); PX.drawCloud(g, 248, 14, 0.95, '#ffffff', '#cfe3ee'); PX.drawCloud(g, 366, 44, 0.85, '#fdfeff', '#d7e8f0');
    // distant hills
    PX.poly(g, [[0, 98], [0, 82], [60, 66], [130, 82], [210, 68], [290, 86], [370, 70], [450, 84], [512, 74], [512, 98]], '#7dbf8e');
    PX.poly(g, [[0, 100], [0, 90], [90, 82], [180, 94], [280, 84], [380, 96], [470, 86], [512, 92], [512, 100]], '#65a97e');
    // windmill tower
    PX.poly(g, [[414, 104], [422, 58], [446, 58], [456, 104]], '#b5a186'); PX.poly(g, [[422, 58], [434, 58], [426, 104], [414, 104]], '#d3c1a4');
    PX.poly(g, [[416, 60], [434, 40], [452, 60]], '#7b4a3e'); px(g, 432, 88, 9, 16, '#5a3a2c'); px(g, 430, 86, 13, 3, '#8a6042');
    // ground
    px(g, 0, 100, 512, 12, '#7ec06f'); px(g, 0, 110, 512, 20, '#68ad63'); px(g, 0, 128, 512, 24, '#5a9e5c'); px(g, 0, 150, 512, 26, '#4e8f56');
    // path to barn
    PX.poly(g, [[100, 118], [200, 118], [280, 176], [60, 176]], '#c2a27a'); PX.poly(g, [[112, 120], [190, 120], [256, 176], [86, 176]], '#d5b88f');
    for (let i = 0; i < 12; i++) { const r = PX.rng(i + 4); px(g, 80 + r() * 170, 126 + r() * 46, 5 + r() * 8, 2, '#b1926c'); }
    // field soil
    px(g, 190, 122, 322, 54, '#6d4c33'); px(g, 190, 122, 322, 4, '#86603f'); px(g, 190, 125, 322, 2, '#5a3d28');
    for (let i = 0; i < 34; i++) { const r = PX.rng(i + 17); px(g, 194 + r() * 312, 128 + r() * 44, 6 + r() * 14, 1, r() > .5 ? '#7e5a3b' : '#5d402b'); }
    // fence at field edge
    for (let x = 184; x < 512; x += 34) { px(g, x, 108, 4, 26, '#8a6040'); px(g, x, 108, 4, 2, '#b98558'); px(g, x, 108, 1, 26, '#6d4930'); }
    px(g, 184, 114, 328, 3, '#a6784d'); px(g, 184, 122, 328, 3, '#8d633f'); px(g, 184, 114, 328, 1, '#c99a6a');
    // flower patches and tufts
    const r = PX.rng(9);
    for (let i = 0; i < 34; i++) { const x = r() * 186, y = 116 + r() * 52; px(g, x, y, 1, 4, '#4b8b52'); px(g, x - 1, y - 1, 3, 2, ['#f2c46b', '#f2a0b0', '#ffffff'][i % 3]); }
    for (let i = 0; i < 16; i++) { const x = 190 + r() * 310, y = 140 + r() * 30; if (y > 146) BD.flower(g, x, y, ['#f2c46b', '#f2a0b0', '#b9a0ff'][i % 3]); }
    // barn & silo, hay bales
    BD.barn(g, 28, 120, 130, 82, { silo: true });
    PX.ell(g, 196, 110, 12, 8, '#e8c25a'); PX.ell(g, 198, 108, 10, 6, '#f5d77a'); px(g, 190, 104, 14, 2, '#b98a3a');
    BD.scarecrow(g, 178, 140);
  };
  BD.dynamic.farm = (g, now, env) => {
    // windmill blades
    const cx = 434, cy = 52, a = now * 0.7;
    for (let i = 0; i < 4; i++) {
      const ang = a + i * Math.PI / 2, ca = Math.cos(ang), sa = Math.sin(ang);
      const ex = cx + ca * 34, ey = cy + sa * 34;
      PX.line(g, cx, cy, ex, ey, '#6b4a34', 3);
      PX.line(g, cx + ca * 14 - sa * 3, cy + sa * 14 + ca * 3, cx + ca * 32 - sa * 8, cy + sa * 32 + ca * 8, '#e8d8b8', 5);
      PX.line(g, cx + ca * 14 - sa * 3, cy + sa * 14 + ca * 3, cx + ca * 32 - sa * 8, cy + sa * 32 + ca * 8, '#c4ad8b', 1);
    }
    PX.disc(g, cx, cy, 5, '#4a3228'); PX.disc(g, cx, cy, 2.5, '#e8c25a');
    // plots
    const plots = env.plots || [];
    const centers = [[250, 142, 76], [342, 143, 76], [434, 144, 76], [262, 164, 82], [356, 165, 82], [450, 166, 82]];
    centers.forEach((c, i) => BD.fieldPatch(g, c[0], c[1], c[2], plots[i] || {}, now));
    // chickens in yard
    PX.drawChicken(g, 150, 154, now, 1.4); PX.drawChicken(g, 168, 160, now + 2.1, 1.25, ['#d9a441', '#b07a2c', '#d94a3a']); PX.drawChicken(g, 122, 166, now + 1.2, 1.3);
    // hero with hoe
    PX.drawHero(g, 108, 152, { facing: 1, tool: 'hoe', p: null, t: now, bob: Math.sin(now * 2.2) * 0.8 });
    // butterflies
    for (let i = 0; i < 3; i++) { const bx = 220 + i * 90 + Math.sin(now * 0.8 + i * 2) * 22, by = 104 + Math.sin(now * 1.7 + i) * 10; px(g, bx, by, 3, 2, ['#ffe6a0', '#f7c6d4', '#d6c6ff'][i]); px(g, bx + 2, by - 2, 2, 2, ['#fff3c4', '#ffe3eb', '#efe8ff'][i]); }
  };

  /* ================= PASTURE ================= */
  BD.static.pasture = g => {
    PX.bands(g, ['#58a5de', '#6ab5e6', '#82c5ec', '#9fd5ef', '#bfe4ee', '#dcefe0'], 0, 102);
    PX.glow(g, 410, 32, 54, '#fff3b0', 0.48); PX.disc(g, 410, 32, 17, '#fff4b8'); PX.disc(g, 410, 32, 12, '#fffbe2');
    PX.drawCloud(g, 34, 18, 1.4, '#ffffff', '#cfe3ee'); PX.drawCloud(g, 236, 28, 0.9, '#ffffff', '#cfe3ee'); PX.drawCloud(g, 466, 48, 0.95, '#fdfeff', '#d7e8f0');
    // mountains & hills
    PX.poly(g, [[0, 100], [0, 84], [70, 64], [140, 86], [220, 62], [300, 88], [372, 68], [450, 88], [512, 72], [512, 100]], '#7fa8c4');
    PX.poly(g, [[0, 100], [0, 90], [80, 82], [160, 94], [260, 84], [360, 96], [450, 86], [512, 92], [512, 100]], '#68ad8f');
    px(g, 0, 96, 512, 18, '#76bd70'); px(g, 0, 112, 512, 22, '#65ad66'); px(g, 0, 132, 512, 22, '#58a05f'); px(g, 0, 152, 512, 24, '#4c9159');
    // distant tree line
    for (let i = 0; i < 9; i++) { const x = 200 + i * 36; PX.disc(g, x, 98, 12 + (i % 3) * 3, '#4c8f6c'); PX.disc(g, x - 4, 94, 8, '#68a97f'); px(g, x - 2, 102, 4, 8, '#4a3a2c'); }
    // barn
    BD.barn(g, 18, 122, 126, 80, {});
    // fence
    for (let x = 162; x < 512; x += 36) { px(g, x, 108, 5, 30, '#8a6040'); px(g, x, 108, 5, 2, '#b98558'); px(g, x, 108, 1, 30, '#6d4930'); }
    px(g, 162, 114, 350, 4, '#b08052'); px(g, 162, 114, 350, 1, '#d2a273'); px(g, 162, 124, 350, 4, '#916742'); px(g, 162, 124, 350, 1, '#b08052');
    // path
    PX.poly(g, [[144, 122], [176, 122], [220, 176], [130, 176]], '#cbb089');
    // flowers + grass tufts
    const r = PX.rng(23);
    for (let i = 0; i < 46; i++) { const x = r() * 512, y = 120 + r() * 56; if (x > 140 && x < 215) continue; px(g, x, y, 1, 4, '#3f8550'); px(g, x - 1, y - 1, 3, 2, ['#f2c46b', '#f2a0b0', '#ffffff', '#b9a0ff'][i % 4]); }
    for (let i = 0; i < 26; i++) { const x = r() * 512, y = 126 + r() * 50; px(g, x, y - 4, 1, 5, '#4f9560'); px(g, x + 2, y - 5, 1, 6, '#427f54'); }
    // tree right
    PX.drawSpruce(g, 502, 144, 96, '#35755f', '#559a7d', '#21504a', '#5c3f2c', '#3d291e');
    // pond corner? skip
  };
  BD.dynamic.pasture = (g, now, env) => {
    const a = env.animals || {};
    // hive + bees if owned
    if ((a.bees || 0) > 0) {
      PX.drawHive(g, 196, 148, now, 1.5);
      for (let i = 0; i < 4 + Math.min(6, a.bees); i++) {
        const bx = 196 + Math.sin(now * (0.9 + i * 0.11) + i * 1.7) * (24 + i * 4), by = 118 + Math.sin(now * (1.4 + i * 0.13) + i) * 16 - (i % 2) * 6;
        PX.drawBee(g, bx, by, now + i, 1.2);
      }
    }
    // chickens
    const cn = a.chicken || 0;
    const cpos = [[246, 152], [274, 160], [300, 148], [230, 164], [320, 162], [288, 142], [336, 148], [260, 140]];
    for (let i = 0; i < Math.min(cn, cpos.length); i++) PX.drawChicken(g, cpos[i][0] + Math.sin(now * 0.4 + i) * 4, cpos[i][1], now + i * 1.3, 1.45, i % 3 === 1 ? ['#d9a441', '#b07a2c', '#d94a3a'] : null);
    // sheep
    const sn = a.sheep || 0;
    const spos = [[360, 146], [398, 158], [336, 164], [432, 146], [380, 168], [456, 160], [344, 148], [414, 166]];
    for (let i = 0; i < Math.min(sn, spos.length); i++) PX.drawSheep(g, spos[i][0] + Math.sin(now * 0.3 + i * 2) * 5, spos[i][1], now + i, 1.7);
    // cows
    const kn = a.cow || 0;
    const kpos = [[454, 168], [482, 154], [424, 158], [498, 172], [438, 172], [470, 164], [408, 170], [492, 160]];
    for (let i = 0; i < Math.min(kn, kpos.length); i++) PX.drawCow(g, kpos[i][0] + Math.sin(now * 0.25 + i * 1.7) * 4, kpos[i][1], now + i * 1.4, 1.55);
    // pigs
    const pn = a.pig || 0;
    const ppos = [[250, 172], [282, 166], [314, 172], [346, 168], [378, 174], [410, 166]];
    for (let i = 0; i < Math.min(pn, ppos.length); i++) PX.drawPig(g, ppos[i][0] + Math.sin(now * 0.35 + i * 1.8) * 4, ppos[i][1], now + i * 1.2, 1.35);
    // geese
    const gn = a.goose || 0;
    const gpos = [[228, 144], [250, 136], [272, 144], [294, 136], [316, 144], [338, 136]];
    for (let i = 0; i < Math.min(gn, gpos.length); i++) PX.drawGoose(g, gpos[i][0] + Math.sin(now * 0.4 + i * 1.5) * 5, gpos[i][1], now + i * 1.6, 1.25);
    // frost yaks
    const yn = a.frost_yak || 0;
    const ypos = [[318, 168], [350, 174], [384, 164], [420, 174], [452, 166]];
    for (let i = 0; i < Math.min(yn, ypos.length); i++) PX.drawYak(g, ypos[i][0] + Math.sin(now * 0.22 + i * 1.9) * 3, ypos[i][1], now + i * 1.1, 1.25);
    // crystal drakes
    const dn = a.crystal_drake || 0;
    const dpos = [[300, 150], [332, 142], [364, 152], [396, 140], [428, 150]];
    for (let i = 0; i < Math.min(dn, dpos.length); i++) PX.drawDrake(g, dpos[i][0] + Math.sin(now * 0.5 + i * 1.4) * 4, dpos[i][1], now + i * 1.3, 1.15);
    // phoenixes circling above the pasture
    const fn = a.phoenix || 0;
    const fpos = [[260, 72], [306, 56], [352, 78], [398, 60], [444, 74]];
    for (let i = 0; i < Math.min(fn, fpos.length); i++) {
      const fx = fpos[i][0] + Math.cos(now * 0.45 + i * 1.7) * 18, fy = fpos[i][1] + Math.sin(now * 1.1 + i * 1.3) * 8;
      PX.glow(g, fx, fy, 24, '#ff9a3c', 0.18);
      PX.drawPhoenix(g, fx, fy, now + i, 1.2);
    }
    // hero
    PX.drawHero(g, 158, 156, { facing: 1, tool: null, p: null, t: now, bob: Math.sin(now * 2.2) * 0.8 });
    // butterflies / hearts
    for (let i = 0; i < 3; i++) { const bx = 300 + i * 70 + Math.sin(now * 0.7 + i * 2) * 24, by = 116 + Math.sin(now * 1.5 + i) * 9; px(g, bx, by, 3, 2, ['#ffe6a0', '#f7c6d4', '#d6c6ff'][i]); px(g, bx + 2, by - 2, 2, 2, ['#fff3c4', '#ffe3eb', '#efe8ff'][i]); }
    const heart = env.hit.pasture || 0;
    if (heart > 0.2) { const hx = 170 + (1 - heart) * 14, hy = 116 - (1 - heart) * 18; px(g, hx, hy, 3, 3, `rgba(255,140,160,${heart})`); px(g, hx + 4, hy, 3, 3, `rgba(255,140,160,${heart})`); px(g, hx + 2, hy + 2, 3, 3, `rgba(255,140,160,${heart})`); px(g, hx + 1, hy + 5, 5, 2, `rgba(255,140,160,${heart})`); }
  };

  /* ================= CAMP ================= */
  BD.static.camp = g => {
    PX.bands(g, ['#0f1029', '#161432', '#1f1a3f', '#2c204c', '#402957', '#5c345e', '#7d4263'], 0, 112);
    const r = PX.rng(71);
    for (let i = 0; i < 70; i++) { const x = r() * 512, y = r() * 90, s = r(); px(g, x, y, s > 0.8 ? 2 : 1, 1, s > 0.7 ? '#fff3d0' : '#b9c0e8'); }
    PX.glow(g, 408, 42, 46, '#ffe9b0', 0.32); PX.disc(g, 408, 42, 17, '#ffe9b0'); PX.disc(g, 414, 39, 15, '#1f1a3f');
    PX.poly(g, [[0, 112], [0, 92], [52, 76], [110, 96], [180, 72], [250, 98], [324, 78], [398, 98], [462, 76], [512, 92], [512, 112]], '#2b2752');
    PX.poly(g, [[0, 112], [0, 102], [80, 94], [170, 104], [260, 94], [360, 105], [450, 96], [512, 102], [512, 112]], '#373061');
    // pines silhouette
    for (let i = 0; i < 14; i++) { const x = i * 40 + (i % 2) * 14; PX.drawPine(g, x, 116, 26 + (i % 3) * 9, '#1a1b3a', '#222445', '#141530'); }
    // ground
    px(g, 0, 112, 512, 10, '#252e38'); px(g, 0, 122, 512, 22, '#1f2732'); px(g, 0, 144, 512, 32, '#171d28');
    for (let i = 0; i < 28; i++) { const x = r() * 512, y = 118 + r() * 52; px(g, x, y, 4 + r() * 16, 1, r() > .5 ? '#2a3440' : '#141a24'); }
    // hills mid
    PX.ell(g, 420, 122, 130, 18, '#1c2632');
    // tent
    PX.poly(g, [[42, 148], [128, 70], [214, 148]], '#d9c19a');
    PX.poly(g, [[42, 148], [128, 70], [128, 148]], '#c2a67c');
    PX.poly(g, [[128, 70], [214, 148], [170, 148]], '#a88b63');
    PX.poly(g, [[98, 148], [128, 94], [158, 148]], '#241a2a');
    PX.poly(g, [[106, 148], [128, 102], [150, 148]], '#3e2a38');
    PX.poly(g, [[112, 148], [128, 110], [144, 148]], '#ffb45a');
    PX.line(g, 128, 70, 128, 52, '#6b4a34', 3); PX.poly(g, [[130, 52], [148, 57], [130, 62]], '#e0a43a');
    PX.line(g, 42, 148, 34, 156, '#8a7a6a', 1.5); PX.line(g, 214, 148, 222, 156, '#8a7a6a', 1.5);
    // tent shading stripes
    px(g, 92, 84, 3, 50, 'rgba(0,0,0,.1)'); px(g, 160, 104, 3, 36, 'rgba(0,0,0,.12)');
    // backpack & bedroll
    px(g, 224, 132, 24, 20, '#5a4636'); px(g, 224, 132, 24, 4, '#8a6a4a'); px(g, 228, 138, 16, 8, '#7a5a3e'); px(g, 230, 126, 16, 8, '#7a6a8a'); px(g, 228, 128, 3, 12, '#3d2f24'); px(g, 242, 128, 3, 12, '#3d2f24');
    // log seats
    px(g, 248, 150, 54, 12, '#5a3a28'); px(g, 248, 150, 54, 4, '#8a6040'); PX.disc(g, 248, 156, 6, '#8a6040'); PX.disc(g, 302, 156, 6, '#6b4a34'); PX.disc(g, 248, 156, 3, '#c99a6a'); PX.disc(g, 302, 156, 3, '#c99a6a');
    px(g, 378, 156, 50, 11, '#4a3226'); px(g, 378, 156, 50, 4, '#7a563a');
    // fire ring stones
    for (let i = 0; i < 7; i++) { const ang = Math.PI + i * (Math.PI / 6); PX.ell(g, 326 + Math.cos(ang) * 26, 152 + Math.sin(ang) * 8, 6, 4, i % 2 ? '#5a5568' : '#454053'); }
    px(g, 310, 148, 32, 6, '#4a2e20'); px(g, 316, 144, 22, 6, '#6b4428');
    // map log? small chest left foreground
    px(g, 14, 144, 24, 18, '#4a3428'); px(g, 14, 144, 24, 5, '#7a5a3e'); px(g, 24, 150, 5, 6, '#e0a43a');
  };
  BD.dynamic.camp = (g, now, env) => {
    PX.glow(g, 326, 138, 120, '#ff9c4a', 0.36 + Math.sin(now * 8) * 0.04);
    PX.drawFlame(g, 326, 150, now, 22, 36 + Math.sin(now * 9) * 3, ['#e8552a', '#ff922e', '#ffd15c', '#fff3b0']);
    // embers
    for (let i = 0; i < 9; i++) { const ph = (now * (0.32 + (i % 3) * 0.09) + i * 0.37) % 1; px(g, 312 + ((i * 23) % 30) + Math.sin(now * 3 + i) * 6, 140 - ph * 82, 2, 2, `rgba(255,${150 + (i % 3) * 25},80,${(1 - ph) * 0.9})`); }
    // smoke
    for (let i = 0; i < 4; i++) { const ph = (now * 0.28 + i * 0.25) % 1; g.fillStyle = `rgba(170,160,190,${(1 - ph) * 0.16})`; g.fillRect(Math.round(322 + Math.sin(now + i * 2) * 10 + ph * 14), Math.round(112 - ph * 70), 8 + Math.round(ph * 10), 4); }
    // fireflies
    for (let i = 0; i < 6; i++) { const fx = 70 + i * 74 + Math.sin(now * 0.6 + i * 1.7) * 22, fy = 96 + Math.sin(now * 0.9 + i * 2.1) * 16; g.fillStyle = `rgba(255,236,140,${0.4 + 0.4 * Math.sin(now * 3 + i)})`; g.fillRect(Math.round(fx), Math.round(fy), 2, 2); }
    // hero sitting by fire
    PX.drawHero(g, 214, 152, { facing: 1, tool: null, p: null, t: now, bob: 0 });
    // twinkling stars
    for (let i = 0; i < 8; i++) { const x = (i * 77 + 23) % 500, y = (i * 31 + 12) % 64; g.fillStyle = `rgba(255,244,210,${0.25 + 0.55 * Math.abs(Math.sin(now * 1.3 + i * 1.9))})`; g.fillRect(x, y, 1, 1); }
  };

  /* ================= MARKET ================= */
  BD.static.market = g => {
    PX.bands(g, ['#6ab0dc', '#7fbde4', '#97cbe8', '#b2d9e6', '#d3e5d9', '#f0e4c4'], 0, 100);
    PX.glow(g, 66, 32, 54, '#fff1b0', 0.5); PX.disc(g, 66, 32, 17, '#fff1b0'); PX.disc(g, 66, 32, 12, '#fffbe0');
    PX.drawCloud(g, 140, 20, 1.2, '#ffffff', '#d2e2e8'); PX.drawCloud(g, 340, 14, 0.95, '#ffffff', '#d2e2e8'); PX.drawCloud(g, 450, 36, 0.8, '#fdfeff', '#d9e6ea');
    // distant town
    PX.poly(g, [[0, 100], [0, 90], [60, 82], [130, 92], [200, 84], [280, 96], [350, 86], [420, 94], [480, 84], [512, 90], [512, 100]], '#9ab7a8');
    const house = (x, y, w, h, roof) => { px(g, x, y, w, h, '#d9c8b0'); px(g, x, y, w, 2, '#b8a48a'); PX.poly(g, [[x - 4, y], [x + w / 2, y - h * 0.55], [x + w + 4, y]], roof); px(g, x + w * 0.2, y + h * 0.35, w * 0.18, h * 0.35, '#6a5148'); px(g, x + w * 0.62, y + h * 0.3, w * 0.18, h * 0.3, '#f2d27a'); };
    house(188, 82, 34, 24, '#8f4a42'); house(232, 74, 40, 32, '#6b4450'); house(288, 80, 34, 26, '#8f4a42'); house(12, 80, 36, 26, '#6b4450');
    px(g, 360, 66, 12, 36, '#d9c8b0'); PX.poly(g, [[354, 66], [366, 46], [378, 66]], '#8f4a42'); px(g, 362, 74, 8, 8, '#f2d27a');
    for (let i = 0; i < 6; i++) PX.drawPine(g, 412 + i * 20, 102, 30 + (i % 2) * 8, '#4f8a6a', '#6aa380', '#3d6b56');
    // cobblestone ground
    px(g, 0, 102, 512, 10, '#a89b8f'); px(g, 0, 112, 512, 18, '#948896'); px(g, 0, 130, 512, 22, '#817687'); px(g, 0, 152, 512, 24, '#6e6478');
    const r = PX.rng(52);
    for (let row = 0; row < 5; row++) { const y = 116 + row * 12; for (let x = -((row % 2) * 22); x < 512; x += 44) { px(g, x + 1, y, 40, 9, ['#95899b', '#8a7e92', '#9c90a0', '#877b8f'][Math.floor(r() * 4)]); px(g, x + 1, y, 40, 1, 'rgba(255,255,255,.08)'); px(g, x + 4, y + 2, 14 + r() * 12, 1, 'rgba(0,0,0,.10)'); } }
    // stall (posts, counter, awning)
    const x0 = 236, x1 = 478, top = 44, base = 150;
    px(g, x0, 62, 9, base - 62, '#6b4a32'); px(g, x0, 62, 3, base - 62, '#966a47'); px(g, x1 - 9, 62, 9, base - 62, '#6b4a32'); px(g, x1 - 9, 62, 3, base - 62, '#966a47');
    // back shelf inside stall
    px(g, x0 + 12, 82, x1 - x0 - 24, 38, '#3a2a2e'); px(g, x0 + 12, 82, x1 - x0 - 24, 3, '#5a4038');
    const bottle = (x, y, c, h) => { px(g, x, y - h, 6, h, c); px(g, x + 1, y - h - 3, 4, 3, '#c9935a'); px(g, x + 1, y - h + 2, 2, 2, 'rgba(255,255,255,.4)'); };
    [[x0 + 26, '#7a5ac8'], [x0 + 42, '#4fae8c'], [x0 + 60, '#e0574d'], [x0 + 78, '#e0a43a'], [x0 + 98, '#4a9cc9'], [x0 + 116, '#b06ad9'], [x0 + 136, '#5fae7a'], [x0 + 156, '#e0574d'], [x0 + 176, '#e8b45a']].forEach((b, i) => bottle(b[0], 118, b[1], 11 + (i % 3) * 2));
    // counter
    px(g, x0 - 6, 116, x1 - x0 + 12, 10, '#8a6040'); px(g, x0 - 6, 116, x1 - x0 + 12, 3, '#b98558'); px(g, x0 + 4, 126, x1 - x0 - 8, 26, '#6b4a32');
    for (let i = 0; i < 9; i++) px(g, x0 + 12 + i * 26, 126, 2, 24, '#523624'); px(g, x0 + 8, 138, x1 - x0 - 16, 3, '#8a6040');
    // goods on counter: basket tomatoes, bread, fish, potions, seeds
    PX.ell(g, x0 + 30, 112, 22, 7, '#8a5f3a'); PX.ell(g, x0 + 30, 108, 18, 6, '#e0574d'); [[18, 105], [28, 102], [38, 105], [24, 108], [34, 108], [44, 108]].forEach(q => PX.disc(g, x0 + q[0], q[1], 4, '#f0856b'));
    px(g, x0 + 62, 106, 30, 10, '#c98a45'); px(g, x0 + 65, 102, 24, 6, '#e6ad62'); for (let i = 0; i < 3; i++) px(g, x0 + 70 + i * 7, 104, 3, 1, '#f7d38a');
    PX.ell(g, x0 + 122, 110, 17, 6, '#a9c4d4'); PX.poly(g, [[x0 + 136, 110], [x0 + 146, 104], [x0 + 146, 116]], '#7f9db0'); px(g, x0 + 114, 108, 2, 2, '#1c1428'); PX.ell(g, x0 + 118, 114, 16, 4, '#d9e8ee');
    [[x0 + 162, '#7a5ac8'], [x0 + 176, '#4fae8c'], [x0 + 190, '#e0574d'], [x0 + 204, '#e0a43a']].forEach((b, i) => bottle(b[0], 114, b[1], 12));
    for (let i = 0; i < 3; i++) { px(g, x0 + 222 - i * 2, 112 - i * 5, 12, 5, '#b08a5a'); px(g, x0 + 224 - i * 2, 106 - i * 5, 8, 3, '#e8d8b0'); }
    // awning stripes
    for (let i = 0; i < 12; i++) {
      const ax = x0 - 16 + i * ((x1 - x0 + 32) / 12), aw = (x1 - x0 + 32) / 12;
      px(g, ax, top, aw, 26, i % 2 ? '#f2e3c8' : '#d6544a');
      px(g, ax, top, aw, 3, i % 2 ? '#fff6e6' : '#e86a5c');
      PX.ell(g, ax + aw / 2, top + 26, aw / 2, 5, i % 2 ? '#f2e3c8' : '#d6544a');
    }
    px(g, x0 - 18, top - 3, x1 - x0 + 36, 5, '#6b4a32'); px(g, x0 - 18, top - 3, x1 - x0 + 36, 1, '#966a47');
    // hanging lanterns / bunting
    for (let i = 0; i < 9; i++) { const bx = 252 + i * 25, by = 38 + Math.sin(i * 0.9) * 5; px(g, bx, by, 7, 8, ['#f6b94a', '#6fd07c', '#f27a8a', '#63c7ef', '#a98bf0'][i % 5]); px(g, bx + 2, by - 2, 3, 3, '#f6b94a'); }
    // crates right
    px(g, 482, 132, 26, 24, '#7a5a3e'); px(g, 482, 132, 26, 4, '#a6784d'); PX.line(g, 484, 136, 506, 154, '#5a4030', 2); PX.line(g, 506, 136, 484, 154, '#5a4030', 2);
    PX.disc(g, 492, 130, 6, '#e0574d'); PX.disc(g, 504, 130, 6, '#f0856b'); PX.disc(g, 498, 125, 5, '#e8b45a');
    // barrel left of stall
    px(g, 208, 132, 22, 26, '#5a4030'); px(g, 208, 136, 22, 3, '#8a6040'); px(g, 208, 150, 22, 3, '#8a6040'); PX.ell(g, 219, 132, 11, 4, '#8a6040');
  };
  BD.dynamic.market = (g, now, env) => {
    // merchant behind counter
    PX.drawHero(g, 354, 120, { facing: 1, tool: null, p: null, t: now, bob: Math.sin(now * 1.8) * 0.6, override: 'merchant', scale: 1.8 });
    // hero visitor
    PX.drawHero(g, 164, 152, { facing: 1, tool: null, p: null, t: now, bob: Math.sin(now * 2.2) * 0.8 });
    // bunting sway
    for (let i = 0; i < 9; i++) { const bx = 252 + i * 25, by = 38 + Math.sin(i * 0.9) * 5 + Math.sin(now * 2 + i) * 1.5; px(g, bx, by, 7, 8, ['#f6b94a', '#6fd07c', '#f27a8a', '#63c7ef', '#a98bf0'][i % 5]); }
    // lantern glow
    PX.glow(g, 236, 66, 38, '#ffb45a', 0.3 + Math.sin(now * 5) * 0.04); px(g, 232, 60, 9, 12, '#ffd27a'); px(g, 230, 58, 13, 3, '#4a3428');
    PX.glow(g, 478, 66, 38, '#ffb45a', 0.3 + Math.sin(now * 5 + 1) * 0.04); px(g, 474, 60, 9, 12, '#ffd27a'); px(g, 472, 58, 13, 3, '#4a3428');
    // sparkle
    const hit = env.hit.market || 0;
    if (hit > 0.2) { px(g, 300 + (1 - hit) * 30, 96 - (1 - hit) * 16, 3, 3, `rgba(255,235,170,${hit})`); px(g, 308 + (1 - hit) * 30, 90 - (1 - hit) * 10, 2, 2, `rgba(255,235,170,${hit})`); }
  };

  /* ================= COMBAT BACKDROPS ================= */
  BD.static.combat_forest = g => {
    PX.bands(g, ['#2b2a62', '#3b3274', '#573b80', '#83467c', '#bb5f72', '#ea8b6c'], 0, 104);
    for (let i = 0; i < 26; i++) { const r = PX.rng(i + 90); px(g, r() * 512, r() * 36, 1, 1, 'rgba(255,255,255,.55)'); }
    PX.glow(g, 406, 44, 60, '#ffe9c0', 0.4); PX.disc(g, 406, 44, 19, '#ffe9c8'); PX.disc(g, 410, 41, 16, '#fff2d8');
    PX.poly(g, [[0, 104], [0, 88], [50, 72], [110, 94], [170, 66], [240, 98], [310, 74], [380, 96], [450, 70], [512, 90], [512, 104]], '#3a3263');
    PX.poly(g, [[0, 104], [0, 94], [80, 86], [160, 98], [250, 88], [340, 100], [430, 90], [512, 96], [512, 104]], '#2b2a54');
    for (let x = -10; x < 530; x += 24) PX.drawPine(g, x, 118, 34 + ((x * 7) % 18), '#20264a', '#2a315a', '#171c3a');
    // ground
    px(g, 0, 110, 512, 14, '#263c3c'); px(g, 0, 124, 512, 22, '#203234'); px(g, 0, 146, 512, 30, '#192a2c');
    PX.ell(g, 262, 154, 210, 24, '#2d443e'); PX.ell(g, 262, 155, 176, 17, '#345247');
    for (let i = 0; i < 30; i++) { const r = PX.rng(i + 8); const x = r() * 512, y = 120 + r() * 52; px(g, x, y, 1, r() * 4 + 2, r() > .5 ? '#3c6a55' : '#29473f'); }
    // framing trees
    PX.drawSpruce(g, 28, 150, 130, '#1b2b34', '#28424a', '#111d26', '#3d2c26', '#2a1c18');
    PX.drawSpruce(g, 492, 152, 118, '#1b2b34', '#28424a', '#111d26', '#3d2c26', '#2a1c18');
    PX.drawSpruce(g, 72, 128, 74, '#1e3038', '#2b4750', '#13222a', '#3d2c26', '#2a1c18');
    // rocks / mushrooms
    PX.ell(g, 118, 164, 20, 8, '#243b3c'); PX.ell(g, 420, 166, 24, 9, '#243b3c'); BD.mushroom(g, 84, 158, '#d65a6a'); BD.mushroom(g, 446, 162, '#d6a04a');
    // gravestone
    px(g, 70, 130, 18, 24, '#3c4458'); PX.ell(g, 79, 130, 9, 6, '#3c4458'); px(g, 76, 136, 6, 2, '#59647a'); px(g, 78, 134, 2, 10, '#59647a');
  };
  BD.ambient.combat_forest = (g, now, env) => {
    for (let i = 0; i < 9; i++) { const x = 60 + i * 48 + Math.sin(now * 0.6 + i * 1.7) * 18, y = 90 + Math.sin(now * 0.9 + i * 2.2) * 20; g.fillStyle = `rgba(240,230,120,${0.25 + 0.55 * Math.abs(Math.sin(now * 2.2 + i))})`; g.fillRect(Math.round(x), Math.round(y), 2, 2); }
  };
  BD.static.combat_cave = g => {
    px(g, 0, 0, 512, 176, '#111326');
    PX.bands(g, ['#121327', '#191a34', '#1f2140', '#1c1e3a', '#151730', '#101126'], 0, 130);
    const r = PX.rng(63);
    for (let y = 4, row = 0; y < 126; y += 14, row++) for (let x = -((row % 2) * 20); x < 512; x += 40) {
      px(g, x, y, 40, 14, '#0f1022'); px(g, x + 1, y + 1, 38, 12, ['#20223f', '#252846', '#1c1e39'][Math.floor(r() * 3)]);
      px(g, x + 1, y + 1, 38, 1, 'rgba(255,255,255,.04)');
    }
    [[24, 34], [88, 26], [148, 42], [230, 24], [310, 36], [380, 22], [446, 38], [500, 28]].forEach(s => { PX.poly(g, [[s[0] - 14, 0], [s[0] + 14, 0], [s[0] + 3, s[1]], [s[0] - 3, s[1]]], '#0d0e1e'); PX.poly(g, [[s[0] - 8, 0], [s[0] + 3, 0], [s[0], s[1] - 5]], '#252847'); });
    const crystal = (x, y, c1, c2, sc) => { sc = sc || 1; PX.glow(g, x, y, 34 * sc, c1, 0.32); PX.poly(g, [[x - 5 * sc, y + 12 * sc], [x - 8 * sc, y - 4 * sc], [x - 2 * sc, y - 16 * sc], [x + 2 * sc, y], [x + 1 * sc, y + 12 * sc]], c1); PX.poly(g, [[x - 2 * sc, y - 16 * sc], [x + 2 * sc, y], [x - 1 * sc, y + 8 * sc], [x - 4 * sc, y - 3 * sc]], c2); PX.poly(g, [[x + 5 * sc, y + 12 * sc], [x + 8 * sc, y + 1 * sc], [x + 14 * sc, y - 8 * sc], [x + 15 * sc, y + 6 * sc], [x + 11 * sc, y + 12 * sc]], c2); };
    crystal(48, 124, '#47bfd0', '#b6f7f1', 1.3); crystal(98, 134, '#a07fe8', '#e0d0ff', 0.9); crystal(430, 128, '#a07fe8', '#e0d0ff', 1.2); crystal(478, 118, '#47bfd0', '#b6f7f1', 1.0);
    // floor
    PX.bands(g, ['#242744', '#1e203a', '#181a30', '#131426'], 128, 176);
    PX.ell(g, 256, 154, 214, 24, '#2a2d4e'); PX.ell(g, 256, 155, 178, 17, '#31355a');
    for (let i = 0; i < 30; i++) { const x = r() * 512, y = 132 + r() * 40; px(g, x, y, 4 + r() * 12, 1, r() > .5 ? '#393d64' : '#1c1e38'); }
    // stalagmites
    [[20, 162, 26, 46], [66, 168, 18, 30], [452, 160, 26, 42], [500, 170, 20, 30]].forEach(s => { PX.poly(g, [[s[0] - s[2], s[1]], [s[0], s[1] - s[3]], [s[0] + s[2], s[1]]], '#191b34'); PX.poly(g, [[s[0] - s[2], s[1]], [s[0], s[1] - s[3]], [s[0] - 2, s[1]]], '#2b2f54'); });
  };
  BD.ambient.combat_cave = (g, now, env) => {
    for (let i = 0; i < 6; i++) { const x = 40 + i * 86 + Math.sin(now * 0.5 + i) * 14, y = 100 + Math.sin(now * 0.8 + i * 2) * 18; px(g, x, y, 2, 2, `rgba(120,230,255,${0.3 + 0.4 * Math.abs(Math.sin(now * 2 + i))})`); }
    PX.glow(g, 70, 110, 70, '#5ad0e0', 0.12 + Math.sin(now * 2.3) * 0.03); PX.glow(g, 444, 112, 64, '#a98bf0', 0.12 + Math.sin(now * 1.9) * 0.03);
  };
  BD.static.combat_swamp = g => {
    PX.bands(g, ['#0e1c2e', '#13283a', '#193444', '#21454d', '#2b5751', '#3b6857'], 0, 106);
    for (let i = 0; i < 22; i++) { const r = PX.rng(i + 130); px(g, r() * 512, r() * 42, 1, 1, 'rgba(210,235,220,.45)'); }
    PX.glow(g, 392, 44, 70, '#e6f0b0', 0.34); PX.disc(g, 392, 44, 23, '#e6f0b0'); PX.disc(g, 398, 40, 19, '#f0f8c4');
    // cloud wisps across moon
    PX.px(g, 360, 48, 70, 5, 'rgba(22,42,54,.8)'); PX.px(g, 380, 55, 46, 4, 'rgba(22,42,54,.7)');
    // far dead trees
    for (let x = 10; x < 520; x += 42) { PX.line(g, x, 112, x + ((x % 3) - 1) * 6, 88 + (x % 4) * 3, '#162a32', 3); PX.line(g, x, 98, x + 10, 90, '#162a32', 2); PX.line(g, x, 102, x - 8, 94, '#162a32', 2); }
    // water
    PX.bands(g, ['#20454b', '#1b3c45', '#17343f', '#132d39', '#102733', '#0d202b'], 106, 176);
    for (let i = 0; i < 10; i++) { const y = 108 + i * 6, w = 22 - i * 1.4 + Math.sin(i * 1.7) * 6; px(g, 392 - w / 2, y, w, 2, i % 2 ? 'rgba(230,240,170,.4)' : 'rgba(190,220,160,.27)'); }
    // gnarled trees framing
    const tree = (bx, dir, c1, c2) => {
      px(g, bx - 7, 74, 14, 84, c1); px(g, bx - 7, 74, 4, 84, c2);
      PX.poly(g, [[bx - 6, 86], [bx + dir * 60, 26], [bx + dir * 72, 30], [bx + dir * 50, 42], [bx + 6, 98]], c1);
      PX.line(g, bx + dir * 34, 44, bx + dir * 56, 14, c1, 7); PX.line(g, bx + dir * 42, 36, bx + dir * 20, 10, c1, 5); PX.line(g, bx + dir * 18, 18, bx + dir * 40, 22, c1, 4);
      // hanging moss
      for (let i = 0; i < 7; i++) { const mx = bx + dir * (8 + i * 9), len = 12 + (i * 13) % 20; PX.line(g, mx, 24 + (i % 3) * 6, mx + 1, 24 + (i % 3) * 6 + len, i % 2 ? '#3a6a57' : '#2c564a', 2); }
    };
    tree(26, 1, '#12222a', '#1c343c'); tree(488, -1, '#12222a', '#1c343c');
    // mud mound
    PX.ell(g, 258, 154, 220, 26, '#26322f'); PX.ell(g, 258, 155, 184, 19, '#303e38');
    for (let i = 0; i < 24; i++) { const r = PX.rng(i + 55); px(g, 60 + r() * 390, 140 + r() * 26, 4 + r() * 10, 1, r() > .5 ? '#3a4a40' : '#1f2a28'); }
    // reeds / cattails
    [[64, 156, 40], [78, 160, 34], [94, 154, 44], [426, 158, 38], [444, 154, 46], [460, 162, 32], [16, 166, 32], [498, 166, 36]].forEach(q => { PX.line(g, q[0], q[1], q[0] + 4, q[1] - q[2], '#3d6a58', 2); px(g, q[0] + 2, q[1] - q[2] - 3, 4, 9, '#5a3c2c'); if ((q[0] % 2) === 0) PX.ell(g, 90, 160, 15, 3, '#2f6a55'); });
    // glowing mushrooms
    [[104, 150, '#6fe6c2'], [414, 152, '#a98bf0'], [130, 164, '#6fe6c2']].forEach(m => { px(g, m[0], m[1], 2, 5, '#c9e6d0'); PX.ell(g, m[0] + 1, m[1] - 1, 5, 3, m[2]); });
  };
  BD.ambient.combat_swamp = (g, now, env) => {
    // fog layers
    for (let i = 0; i < 3; i++) {
      const off = (now * (5 + i * 2) + i * 170) % 560 - 40;
      for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(150,200,185,${0.055 + i * 0.012})`; g.fillRect(Math.round(off + k * 34), 112 + i * 14 + Math.sin(now + k) * 2, 52, 5); g.fillRect(Math.round(off + k * 34 + 12), 109 + i * 14, 30, 4); }
    }
    // will-o-wisps
    for (let i = 0; i < 5; i++) { const x = 90 + i * 86 + Math.sin(now * 0.7 + i * 2) * 26, y = 84 + Math.sin(now * 1.1 + i * 1.3) * 18; PX.glow(g, x, y, 16, i % 2 ? '#8ff0d0' : '#c4a6ff', 0.4); px(g, x, y, 2, 2, i % 2 ? '#d0fff0' : '#eadfff'); }
  };
  BD.static.combat_ruins = g => {
    PX.bands(g, ['#281b3c', '#412244', '#632a47', '#923a4a', '#c75a49', '#ee8d58'], 0, 100);
    PX.drawCloud(g, 30, 22, 1.3, '#7c435d', '#4a2c4e'); PX.drawCloud(g, 270, 16, 1.0, '#8a4a5e', '#4f2f50'); PX.drawCloud(g, 432, 34, 0.85, '#9a5360', '#5a3352');
    PX.glow(g, 394, 76, 92, '#ffcf7a', 0.42); PX.disc(g, 394, 76, 28, '#ffcf7a'); PX.disc(g, 394, 76, 21, '#ffe3a0');
    // distant mountains/castle
    PX.poly(g, [[0, 100], [0, 86], [56, 72], [110, 90], [170, 76], [250, 96], [330, 82], [390, 100]], '#2c1f3e');
    px(g, 84, 64, 12, 30, '#231b36'); px(g, 78, 64, 24, 6, '#231b36'); px(g, 80, 58, 4, 8, '#231b36'); px(g, 96, 58, 4, 8, '#231b36');
    px(g, 268, 70, 16, 26, '#231b36'); px(g, 264, 74, 24, 5, '#231b36'); PX.poly(g, [[268, 70], [276, 58], [284, 70]], '#231b36');
    // columns
    const column = (x, by, h, w, broken) => {
      px(g, x - w / 2 - 5, by - 8, w + 10, 8, '#3b2e48'); px(g, x - w / 2 - 3, by - 13, w + 6, 6, '#4c3c5c');
      px(g, x - w / 2, by - 13 - h, w, h, '#5a4868'); px(g, x - w / 2, by - 13 - h, 4, h, '#735e84'); px(g, x + w / 2 - 4, by - 13 - h, 4, h, '#3f3152');
      for (let i = 1; i < 4; i++) px(g, x - w / 2 + ((w / 4) * i), by - 13 - h, 1, h, 'rgba(0,0,0,.18)');
      if (!broken) { px(g, x - w / 2 - 4, by - 13 - h - 6, w + 8, 5, '#6a567a'); px(g, x - w / 2 - 2, by - 13 - h - 9, w + 4, 3, '#7f6a90'); }
      else PX.poly(g, [[x - w / 2, by - 13 - h], [x - w / 2 + 4, by - 13 - h - 6], [x - w / 2 + 9, by - 13 - h + 1], [x + w / 2, by - 13 - h - 4], [x + w / 2, by - 13 - h]], '#5a4868');
    };
    column(56, 148, 86, 22, false); column(118, 148, 46, 22, true); column(456, 148, 70, 22, false); column(402, 148, 38, 22, true);
    // broken arch fragment
    PX.poly(g, [[46, 56], [118, 56], [118, 66], [104, 66], [96, 74], [80, 74], [74, 64], [46, 64]], '#4a3a5c');
    // ground
    px(g, 0, 110, 512, 12, '#4a3a4e'); px(g, 0, 122, 512, 22, '#3c3044'); px(g, 0, 144, 512, 32, '#2e2538');
    PX.ell(g, 262, 152, 214, 26, '#493c50'); PX.ell(g, 262, 153, 184, 19, '#57485c');
    const r = PX.rng(84);
    for (let i = 0; i < 26; i++) { const x = 40 + r() * 430, y = 128 + r() * 40; px(g, x, y, 8 + r() * 18, 2, r() > .5 ? '#65556a' : '#2a2233'); }
    // glowing cracks
    [[180, 158], [300, 164], [360, 146], [128, 170]].forEach((q, i) => { PX.line(g, q[0], q[1], q[0] + 16, q[1] - 5, '#ff8b4a', 1.5); PX.line(g, q[0] + 16, q[1] - 5, q[0] + 26, q[1] + 1, '#c7522f', 1.5); PX.glow(g, q[0] + 12, q[1] - 2, 16, '#ff8b4a', 0.25); });
    // rubble corners
    PX.ell(g, 16, 172, 46, 16, '#241d2e'); PX.ell(g, 496, 170, 44, 18, '#241d2e'); PX.ell(g, 74, 164, 16, 8, '#3b2f47');
  };
  BD.ambient.combat_ruins = (g, now, env) => {
    for (let i = 0; i < 14; i++) { const ph = (now * (0.12 + (i % 4) * 0.03) + i * 0.17) % 1; const x = 20 + ((i * 67) % 470) + Math.sin(now + i) * 12, y = 168 - ph * 150; g.fillStyle = `rgba(255,${120 + (i % 3) * 30},70,${(1 - ph) * 0.8})`; g.fillRect(Math.round(x), Math.round(y), 2, 2); }
  };
})();
