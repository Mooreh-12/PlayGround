/* Scene backdrops — part A: outdoor & workshop scenes. */
(function () {
  const PX = window.PX;
  const BD = window.BD = { static: {}, dynamic: {}, ambient: {} };
  const px = PX.px;

  /* ================= shared props ================= */
  BD.lantern = (g, x, y, glow) => {
    px(g, x - 1, y - 12, 2, 12, '#3a2c30');
    px(g, x - 5, y - 12, 10, 2, '#6a4a36');
    px(g, x - 5, y, 10, 2, '#6a4a36');
    px(g, x - 4, y - 10, 8, 10, '#3a2c30');
    px(g, x - 3, y - 9, 6, 8, '#ffd27a');
    px(g, x - 2, y - 7, 4, 4, '#fff3c4');
    if (glow !== false) PX.glow(g, x, y - 4, 46, '#ffb45a', 0.34);
  };
  BD.logs = (g, x, y, n) => {
    for (let i = 0; i < (n || 3); i++) {
      const lx = x + (i % 2) * 13 + Math.floor(i / 2) * 6, ly = y - Math.floor(i / 2) * 8 - (i % 2) * 5;
      px(g, lx, ly, 30, 7, '#6a4123'); px(g, lx, ly, 30, 2, '#9a6034');
      PX.disc(g, lx + 30, ly + 3, 4, '#d9a066'); PX.disc(g, lx + 30, ly + 3, 2, '#8a5a32');
      px(g, lx - 2, ly + 2, 4, 5, '#d9a066'); px(g, lx, ly + 3, 2, 3, '#b67b45');
    }
  };
  BD.flower = (g, x, y, c) => { px(g, x, y, 1, 4, '#3f7446'); px(g, x - 1, y - 2, 3, 2, c); px(g, x, y - 3, 1, 1, '#ffe9a8'); };
  BD.mushroom = (g, x, y, c) => { px(g, x, y, 2, 4, '#e6d8c4'); px(g, x - 3, y - 2, 8, 3, c || '#d65a4a'); px(g, x - 1, y - 2, 2, 1, '#ffe9d8'); };
  BD.treeSilhouette = (g, x, baseY, h, c) => {
    px(g, x - 2, baseY - h * 0.55, 5, h * 0.55, c);
    PX.poly(g, [[x, baseY - h], [x + h * 0.2, baseY - h * 0.5], [x - h * 0.2, baseY - h * 0.5]], c);
    PX.poly(g, [[x, baseY - h * 0.82], [x + h * 0.28, baseY - h * 0.3], [x - h * 0.28, baseY - h * 0.3]], c);
  };

  /* ================= FOREST ================= */
  BD.static.forest = g => {
    PX.bands(g, ['#6fb9c9', '#82c8cc', '#9bd6cc', '#b9e2c8', '#d8ecbe', '#f2e9b9'], 0, 106);
    PX.glow(g, 414, 44, 64, '#fff0b0', 0.5); PX.disc(g, 414, 44, 22, '#fff0b0'); PX.disc(g, 414, 44, 17, '#fff8d8');
    PX.drawCloud(g, 40, 22, 1.3, '#fdf3dd', '#d7d2cc'); PX.drawCloud(g, 270, 14, 1.0, '#fdf3dd', '#d7d2cc'); PX.drawCloud(g, 360, 40, 0.75, '#fff6e4', '#dcd4d0');
    // mountains
    PX.poly(g, [[0, 106], [0, 86], [46, 68], [88, 90], [146, 56], [202, 92], [256, 72], [320, 98], [374, 74], [434, 92], [476, 64], [512, 86], [512, 106]], '#73a8a1');
    PX.poly(g, [[146, 56], [160, 68], [146, 66], [138, 72], [128, 66]], '#d5e7d2');
    PX.poly(g, [[476, 64], [490, 75], [478, 72], [468, 76], [460, 72]], '#d5e7d2');
    PX.poly(g, [[0, 106], [0, 94], [70, 82], [130, 98], [210, 86], [290, 104], [370, 88], [440, 102], [512, 92], [512, 106]], '#518c84');
    // horizon pines
    const r = PX.rng(7);
    for (let x = -8; x < 530; x += 17) {
      const h = 18 + r() * 22;
      PX.drawPine(g, x, 116, h, '#3d766d', '#4f8b7e', '#2c5a54');
    }
    // ground
    px(g, 0, 112, 512, 10, '#5f9f58'); px(g, 0, 120, 512, 18, '#508c50'); px(g, 0, 136, 512, 22, '#3f7548'); px(g, 0, 156, 512, 20, '#315d3d');
    PX.dither(g, 120, 0, 512, '#5f9f58', '#508c50', 4); PX.dither(g, 138, 0, 512, '#508c50', '#3f7548', 4); PX.dither(g, 157, 0, 512, '#3f7548', '#315d3d', 4);
    // clearing
    PX.ell(g, 248, 153, 200, 25, '#6f5439'); PX.ell(g, 248, 153, 174, 20, '#8a6843'); PX.ell(g, 248, 155, 138, 14, '#98764d');
    for (let i = 0; i < 30; i++) { const a = r(), b = r(); px(g, 90 + a * 310, 140 + b * 24, 3, 1, b > .5 ? '#a5845a' : '#755839'); }
    // grass tufts at clearing edges
    for (let i = 0; i < 46; i++) {
      const x = r() * 512, y = 120 + r() * 50;
      if (x > 80 && x < 420 && y > 138 && y < 168) continue;
      px(g, x, y - 3, 1, 4, '#6fb05e'); px(g, x + 2, y - 4, 1, 5, '#5b9a55'); px(g, x - 2, y - 2, 1, 3, '#7cbb67');
    }
    // fixed secondary trees
    PX.drawSpruce(g, 58, 142, 96, '#2e6a60', '#4c917e', '#1f4c49', '#5c3f2c', '#3d291e');
    PX.drawSpruce(g, 466, 148, 128, '#2b625c', '#478a78', '#1c4543', '#5c3f2c', '#3d291e');
    PX.drawSpruce(g, 392, 134, 70, '#337268', '#509584', '#22524f', '#5c3f2c', '#3d291e');
    PX.drawSpruce(g, 12, 150, 82, '#2a5f5a', '#478a78', '#1b4341', '#5c3f2c', '#3d291e');
    // stump + logs right
    px(g, 350, 142, 22, 12, '#6b4528'); px(g, 348, 140, 26, 5, '#b9804d'); px(g, 353, 141, 16, 3, '#d9a066');
    BD.logs(g, 386, 155, 4);
    // foreground flora
    [[70, 157, '#f2a0b0'], [92, 168, '#ffe08a'], [330, 166, '#f2c46b'], [452, 166, '#f2a0b0'], [492, 158, '#b9a0ff'], [200, 170, '#ffe08a']].forEach(f => BD.flower(g, f[0], f[1], f[2]));
    BD.mushroom(g, 38, 164, '#d65a4a'); BD.mushroom(g, 330, 160, '#e0a050'); BD.mushroom(g, 478, 164, '#d65a4a');
    // foreground dark grass corner
    for (let i = 0; i < 30; i++) { const x = i < 15 ? i * 2.2 : 478 + (i - 15) * 2.2, hh = 9 + (i * 7) % 12; px(g, x, 176 - hh, 2, hh, i % 2 ? '#2a5138' : '#356040'); }
  };
  BD.dynamic.forest = (g, now, env) => {
    const hit = env.hit.forest || 0;
    const sway = Math.sin(now * 1.3) * 1.2 + Math.sin(now * 31) * hit * 4;
    PX.drawSpruce(g, 148 + sway, 150, 136, '#2f6b60', '#4d9580', '#1f4a47', '#6a482f', '#3e2a1e');
    // cut mark on trunk
    px(g, 139 + sway, 124, 8, 2, '#c99a6a'); px(g, 141 + sway, 122, 4, 6, '#a9784a');
    PX.drawHero(g, 258, 154, { facing: -1, tool: 'axe', p: env.p, t: now, bob: Math.sin(now * 2.2) * 0.8 });
    // drifting leaves
    for (let i = 0; i < 3; i++) {
      const t = (now * (8 + i * 3) + i * 60) % 220;
      px(g, 420 - t + Math.sin(now + i) * 14, 40 + t * 0.28 + i * 22, 3, 2, ['#e2b15c', '#a8c46a', '#d98b54'][i]);
    }
  };

  /* ================= MINE ================= */
  BD.static.mine = g => {
    px(g, 0, 0, 512, 176, '#141122');
    PX.bands(g, ['#191529', '#221c36', '#2b2342', '#27203b', '#1b162c', '#13101f'], 0, 136);
    // rock wall bricks
    const r = PX.rng(21);
    for (let y = 8, row = 0; y < 132; y += 13, row++) {
      for (let x = -((row % 2) * 16); x < 512; x += 32) {
        const shade = ['#2e2747', '#342c50', '#292241', '#30284b'][Math.floor(r() * 4)];
        PX.px(g, x + 1, y + 1, 30, 11, '#1d1830'); PX.px(g, x + 2, y + 2, 28, 9, shade);
        PX.px(g, x + 2, y + 2, 28, 1, 'rgba(255,255,255,.055)');
        if (r() > 0.62) PX.px(g, x + 6 + r() * 14, y + 4 + r() * 4, 7, 1, '#221c38');
      }
    }
    // stalactites
    [[28, 32], [74, 22], [122, 40], [176, 18], [322, 30], [366, 20], [410, 44], [474, 26], [504, 38]].forEach(s => {
      PX.poly(g, [[s[0] - 11, 0], [s[0] + 11, 0], [s[0] + 2, s[1]], [s[0] - 2, s[1]]], '#0f0d1b');
      PX.poly(g, [[s[0] - 7, 0], [s[0] + 2, 0], [s[0], s[1] - 4]], '#27203e');
    });
    // support beams
    const beam = (x, y, w, h) => { px(g, x, y, w, h, '#5b3f2a'); px(g, x, y, w, 2, '#7f5b3c'); px(g, x + w - 2, y, 2, h, '#3c281c'); };
    beam(24, 0, 13, 138); beam(474, 0, 13, 138); beam(0, 20, 512, 12); beam(28, 48, 10, 44); beam(474, 48, 10, 44);
    // braces
    PX.line(g, 36, 64, 62, 34, '#5b3f2a', 5); PX.line(g, 476, 64, 450, 34, '#5b3f2a', 5);
    // lanterns
    BD.lantern(g, 64, 64); BD.lantern(g, 448, 60);
    // crystals
    const crystal = (x, y, c1, c2) => {
      PX.glow(g, x, y, 30, c1, 0.3);
      PX.poly(g, [[x - 5, y + 12], [x - 7, y - 4], [x - 1, y - 14], [x + 2, y], [x + 1, y + 12]], c1);
      PX.poly(g, [[x - 1, y - 14], [x + 2, y], [x - 1, y + 10], [x - 3, y - 2]], c2);
      PX.poly(g, [[x + 4, y + 12], [x + 6, y + 1], [x + 11, y - 7], [x + 12, y + 6], [x + 9, y + 12]], c2);
    };
    crystal(100, 100, '#57c7d4', '#b8f5f0'); crystal(390, 108, '#a07fe8', '#e0d0ff'); crystal(200, 92, '#57c7d4', '#b8f5f0');
    // floor
    PX.bands(g, ['#2c2438', '#241d30', '#1b1627', '#15111f'], 134, 176);
    for (let i = 0; i < 40; i++) { const x = r() * 512, y = 138 + r() * 36; px(g, x, y, 4 + r() * 8, 1, r() > .5 ? '#332a45' : '#201a2e'); }
    // rails
    px(g, 310, 152, 202, 3, '#6a627c'); px(g, 310, 155, 202, 2, '#3a3448'); px(g, 322, 160, 190, 3, '#5b546e'); px(g, 322, 163, 190, 2, '#2e293b');
    for (let x = 318; x < 512; x += 26) { px(g, x, 149, 7, 18, '#4a3226'); px(g, x, 149, 7, 2, '#6b4a36'); }
    // minecart
    px(g, 428, 118, 58, 26, '#4a3a54'); px(g, 426, 114, 62, 6, '#6c5678'); px(g, 430, 120, 54, 3, '#88709a');
    px(g, 436, 130, 8, 8, '#15111f'); px(g, 470, 130, 8, 8, '#15111f'); PX.disc(g, 440, 140, 6, '#2a2233'); PX.disc(g, 474, 140, 6, '#2a2233'); PX.disc(g, 440, 140, 2, '#6a627c'); PX.disc(g, 474, 140, 2, '#6a627c');
    PX.poly(g, [[438, 114], [446, 102], [456, 112], [464, 100], [480, 114]], '#b56a3a'); PX.poly(g, [[452, 104], [458, 112], [470, 106], [478, 114], [444, 114]], '#e29a55');
    // barrel crate
    px(g, 500, 132, 12, 24, '#4a3428'); px(g, 499, 136, 14, 2, '#7a5a3f'); px(g, 499, 148, 14, 2, '#7a5a3f');
    px(g, 12, 140, 26, 22, '#4a3428'); px(g, 14, 142, 22, 18, '#6b4a36'); PX.line(g, 14, 142, 36, 160, '#4a3428', 2); PX.line(g, 36, 142, 14, 160, '#4a3428', 2);
    // foreground rocks
    PX.ell(g, 20, 174, 46, 16, '#1b1628'); PX.ell(g, 70, 178, 30, 12, '#241d34'); PX.ell(g, 492, 176, 40, 16, '#1b1628');
  };
  BD.dynamic.mine = (g, now, env) => {
    const hit = env.hit.mine || 0, shake = Math.sin(now * 52) * hit * 4;
    // ore boulder
    g.save(); g.translate(shake, 0);
    PX.ell(g, 166, 132, 46, 32, '#3b3a5a'); PX.ell(g, 158, 122, 36, 28, '#55547a'); PX.ell(g, 148, 114, 24, 19, '#6e6d94'); PX.ell(g, 186, 142, 28, 18, '#3b3a5a');
    PX.poly(g, [[132, 112], [150, 98], [176, 100], [196, 116], [190, 140], [150, 146], [128, 132]], '#55547a');
    PX.poly(g, [[138, 112], [152, 102], [172, 104], [160, 122], [140, 130]], '#76759c');
    const glints = [[146, 112, '#f2a25a'], [164, 118, '#ffd27a'], [152, 130, '#e07f4a'], [180, 126, '#f2a25a'], [170, 102, '#ffd27a'], [138, 124, '#c96a3f']];
    glints.forEach((q, i) => { if (Math.sin(now * 3 + i * 1.7) > -0.7) { px(g, q[0], q[1], 5, 4, q[2]); px(g, q[0] + 1, q[1], 2, 2, '#fff3c4'); } });
    g.restore();
    PX.drawHero(g, 262, 152, { facing: -1, tool: 'pick', p: env.p, t: now, bob: Math.sin(now * 2.2) * 0.8 });
    // dust motes
    for (let i = 0; i < 5; i++) {
      const x = (i * 97 + now * (5 + i)) % 490 + 10, y = 60 + ((now * 9 + i * 53) % 80);
      px(g, x, y, 1, 1, 'rgba(200,190,255,.35)');
    }
  };

  /* ================= LAKE ================= */
  BD.static.lake = g => {
    PX.bands(g, ['#6470b6', '#7a7fc2', '#9986c4', '#b992bf', '#d99fa9', '#f2b597', '#fbd09a'], 0, 92);
    for (let i = 0; i < 28; i++) { const r = PX.rng(i + 3); px(g, r() * 512, r() * 28, 1, 1, 'rgba(255,255,255,.5)'); }
    PX.glow(g, 386, 72, 66, '#ffe2a0', 0.5); PX.disc(g, 386, 72, 19, '#ffe6a8'); PX.disc(g, 386, 72, 14, '#fff4cc');
    PX.drawCloud(g, 36, 26, 1.25, '#f7d9cf', '#b793b6'); PX.drawCloud(g, 248, 16, 0.95, '#f7d9cf', '#b793b6'); PX.drawCloud(g, 438, 34, 0.8, '#fbe5d8', '#c7a6c2');
    // distant mountains
    PX.poly(g, [[0, 92], [0, 74], [44, 54], [86, 78], [134, 60], [182, 84], [236, 66], [290, 88], [334, 70], [392, 84], [448, 58], [512, 82], [512, 92]], '#6d6298');
    PX.poly(g, [[44, 54], [56, 64], [44, 62], [34, 66], [28, 62]], '#c5b0d5'); PX.poly(g, [[448, 58], [462, 68], [448, 66], [438, 70], [432, 66]], '#c5b0d5');
    PX.poly(g, [[0, 92], [0, 82], [80, 76], [170, 86], [260, 78], [350, 88], [430, 80], [512, 86], [512, 92]], '#4c5685');
    // distant shore pines + cabin
    const r = PX.rng(13);
    for (let x = 0; x < 512; x += 14) { if (x > 436 && x < 482) continue; PX.drawPine(g, x, 93, 10 + r() * 10, '#3a436b', '#46527a', '#2c3352'); }
    px(g, 440, 82, 30, 11, '#3a3358'); PX.poly(g, [[436, 83], [455, 72], [474, 83]], '#5a4768'); px(g, 450, 86, 5, 5, '#ffd27a'); px(g, 462, 84, 4, 2, '#ffd27a');
    // water
    PX.bands(g, ['#6083b0', '#5576a6', '#4a699c', '#405d91', '#375285', '#2f4879', '#29406e'], 93, 176);
    for (let y = 96; y < 174; y += 6) { const off = Math.sin(y * 0.7) * 18; PX.dither(g, y, 0, 512, 'rgba(255,255,255,.08)', 'rgba(255,255,255,0)', 6); px(g, 220 + off, y, 26, 1, 'rgba(255,255,255,.09)'); }
    // sun reflection (static base)
    for (let i = 0; i < 12; i++) { const w = 30 - i * 1.4 + Math.sin(i * 2) * 5; px(g, 386 - w / 2 + Math.sin(i) * 4, 96 + i * 5, w, 2, i % 2 ? '#ffd9a0' : '#f5b898'); }
    // far lily pads
    [[84, 112], [120, 120], [440, 124], [474, 108], [38, 132], [458, 140]].forEach((q, i) => { PX.ell(g, q[0], q[1], 9, 3, '#3f7d63'); PX.ell(g, q[0] - 1, q[1] - 1, 6, 2, '#5da37a'); if (i % 2 === 0) { px(g, q[0], q[1] - 4, 3, 3, '#f7c6d4'); px(g, q[0] + 1, q[1] - 5, 1, 1, '#fff3c9'); } });
    // dock
    px(g, 122, 128, 220, 12, '#6b4a34'); px(g, 122, 128, 220, 3, '#a9784f'); px(g, 122, 136, 220, 4, '#3e2b20');
    for (let x = 128; x < 340; x += 18) { px(g, x, 131, 1, 9, '#4a3224'); px(g, x + 1, 131, 1, 2, '#c08a5a'); }
    [[134, 140, 16], [220, 140, 18], [312, 140, 16]].forEach(p => { px(g, p[0], 140, 6, p[2], '#4a3224'); px(g, p[0], 140, 2, p[2], '#7f5a3d'); px(g, p[0] - 2, 138, 10, 3, '#8a6647'); });
    // reeds left
    const reed = (x, base, h, lean) => { PX.line(g, x, base, x + lean, base - h, '#3f6b5c', 2); if (h > 34) { px(g, x + lean - 2, base - h - 2, 4, 10, '#6b4030'); px(g, x + lean - 1, base - h - 3, 2, 10, '#8a563e'); } PX.poly(g, [[x + lean * 0.4, base - h * 0.45], [x + lean * 0.4 - 9, base - h * 0.68], [x + lean * 0.4 + 1, base - h * 0.6]], '#4f8068'); };
    [[18, 172, 58, -5], [28, 174, 44, 4], [40, 170, 62, 6], [54, 174, 38, 7], [66, 174, 50, 8], [82, 172, 34, 7], [496, 168, 56, 4], [482, 172, 42, -3], [504, 170, 34, -6], [470, 174, 34, -5]].forEach(q => reed(q[0], q[1], q[2], q[3]));
    // foreground dark bank corners
    PX.ell(g, 0, 180, 60, 16, '#20363c'); PX.ell(g, 512, 182, 54, 16, '#20363c');
  };
  BD.dynamic.lake = (g, now, env) => {
    // floating highlights
    for (let i = 0; i < 14; i++) {
      const x = (i * 83 + now * (6 + (i % 3) * 2)) % 512;
      const y = 104 + ((i * 37) % 64);
      px(g, x, y, 10 + (i % 4) * 5, 1, i % 2 ? 'rgba(255,255,255,.24)' : 'rgba(255,217,160,.3)');
    }
    // sun shimmer
    for (let i = 0; i < 6; i++) {
      const y = 100 + i * 9, w = 16 + Math.sin(now * 2 + i) * 8;
      px(g, 386 - w / 2 + Math.sin(now * 1.3 + i * 1.11) * 5, y, w, 2, 'rgba(255,230,170,.65)');
    }
    // fish shadow
    const fx = 430 - ((now * 9) % 70), fy = 146 + Math.sin(now * 1.3) * 3;
    PX.ell(g, fx, fy, 9, 3, 'rgba(15,30,55,.45)'); PX.poly(g, [[fx + 8, fy], [fx + 14, fy - 4], [fx + 14, fy + 4]], 'rgba(15,30,55,.45)');
    // hero on dock with rod
    const tip = PX.drawHero(g, 250, 135, { facing: 1, tool: 'rod', p: env.p, t: now, bob: 0 });
    // bobber
    const bobY = 124 + Math.sin(now * 2.3) * 1.4 + (env.hit.lake || 0) * 3;
    const bx = 364, by = bobY;
    PX.line(g, tip.x, tip.y, bx, by - 2, 'rgba(255,255,255,.55)', 1);
    px(g, bx - 1, by - 3, 3, 4, '#f2f2f2'); px(g, bx - 1, by + 1, 3, 2, '#e05252'); px(g, bx, by - 4, 1, 1, '#ffe08a');
    const ring = (now * 0.6) % 1;
    g.strokeStyle = `rgba(255,255,255,${0.35 * (1 - ring)})`; g.lineWidth = 1; g.beginPath(); g.ellipse(bx, by + 3, 6 + ring * 14, 2 + ring * 4, 0, 0, Math.PI * 2); g.stroke();
    // drifting firefly-ish sparkles
    for (let i = 0; i < 4; i++) px(g, (now * 12 + i * 127) % 512, 80 + Math.sin(now + i) * 10, 1, 1, 'rgba(255,255,220,.55)');
  };

  /* ================= KITCHEN ================= */
  BD.static.kitchen = g => {
    px(g, 0, 0, 512, 176, '#2f2229');
    // wall planks
    for (let y = 0; y < 118; y += 13) { px(g, 0, y, 512, 12, y % 26 ? '#3d2c33' : '#38272f'); px(g, 0, y + 12, 512, 1, '#261a20'); }
    for (let i = 0; i < 9; i++) px(g, 30 + i * 58, 0, 1, 118, 'rgba(0,0,0,.18)');
    // ceiling beam
    px(g, 0, 0, 512, 10, '#241a1f'); px(g, 0, 10, 512, 2, '#4a3331');
    // window
    px(g, 32, 22, 92, 70, '#241a20'); px(g, 38, 28, 80, 58, '#1a1729');
    const sky = ['#3e3d7d', '#5d4b8e', '#8a5e98', '#c1728e', '#ec9980', '#f7c48c'];
    sky.forEach((c, i) => px(g, 40, 30 + i * 9, 76, 9, c));
    PX.poly(g, [[40, 86], [40, 76], [58, 68], [78, 78], [96, 70], [116, 80], [116, 86]], '#5a463f');
    PX.disc(g, 98, 46, 8, '#ffe3a3');
    px(g, 38, 28, 80, 2, '#5a3d3a'); px(g, 84, 28, 4, 60, '#5a3d3a'); px(g, 38, 56, 80, 3, '#5a3d3a'); px(g, 30, 90, 96, 6, '#5a3a2c'); px(g, 30, 90, 96, 2, '#7f553b');
    PX.glow(g, 78, 58, 72, '#ffb96a', 0.2);
    // herb rack / hanging tools
    px(g, 150, 26, 210, 4, '#5a3d2c'); px(g, 150, 26, 210, 1, '#8a6042');
    const r = PX.rng(5);
    for (let i = 0; i < 6; i++) {
      const x = 166 + i * 32, len = 12 + r() * 12;
      px(g, x, 30, 1, len, '#8a7a5a');
      px(g, x - 3, 30 + len, 7, 10, ['#7fae6b', '#b3654f', '#d9b45a', '#6f9c86', '#b3654f', '#8fbf76'][i]);
      px(g, x - 2, 32 + len, 2, 8, '#d9e6a8');
    }
    // copper pans
    [[216, 48], [322, 50]].forEach(p => { PX.disc(g, p[0], p[1], 13, '#2a1c20'); PX.disc(g, p[0], p[1], 11, '#b56f3d'); PX.disc(g, p[0] - 2, p[1] - 2, 7, '#dd9a5a'); px(g, p[0] - 2, p[1] - 20, 4, 9, '#4a3024'); });
    // hearth arch
    px(g, 326, 46, 148, 94, '#2a222d'); px(g, 314, 40, 172, 9, '#5b3d2c'); px(g, 314, 40, 172, 2, '#8a6042');
    const sr = PX.rng(8);
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 5; col++) {
        const x = 324 + col * 29 + (row % 2) * 13, y = 52 + row * 13;
        if (x > 354 && x < 408 && y > 78) continue;
        px(g, x, y, 27, 11, ['#4e4456', '#574c60', '#473e50'][Math.floor(sr() * 3)]);
        px(g, x, y, 27, 1, '#685d72'); px(g, x, y + 10, 27, 1, '#312a3a');
      }
    }
    // fire opening
    px(g, 366, 86, 64, 52, '#2a2028'); px(g, 372, 92, 52, 46, '#170f14');
    px(g, 360, 136, 76, 5, '#4a3d4e'); px(g, 360, 136, 76, 1, '#6d5f72');
    // mantel decorations
    px(g, 334, 30, 16, 10, '#8a5a3a'); px(g, 338, 24, 8, 6, '#b9c9d4'); px(g, 426, 32, 20, 8, '#4a6a7a'); px(g, 430, 26, 12, 6, '#8fc7c0');
    // floor
    for (let y = 118; y < 176; y += 12) { px(g, 0, y, 512, 11, y % 24 < 12 ? '#4a3028' : '#422a24'); px(g, 0, y + 11, 512, 1, '#2b1b19'); }
    for (let i = 0; i < 10; i++) px(g, 20 + i * 52 + (i % 2) * 12, 118, 1, 58, 'rgba(0,0,0,.2)');
    // table left
    px(g, 0, 128, 142, 40, '#3a251f'); px(g, 0, 128, 146, 8, '#7b5136'); px(g, 0, 128, 146, 2, '#a8734c');
    // tablecloth stripe
    px(g, 12, 136, 108, 18, '#8f3f3a'); px(g, 12, 136, 108, 3, '#c46a5a'); px(g, 12, 150, 108, 4, '#6d2f30');
    // food on table: bread, fish, tomatoes, bowl
    px(g, 20, 128, 26, 9, '#c98a45'); px(g, 23, 126, 20, 4, '#e6ad62'); px(g, 28, 127, 3, 1, '#f7d38a'); px(g, 36, 127, 4, 1, '#f7d38a');
    PX.ell(g, 64, 130, 13, 5, '#9fb8c8'); PX.poly(g, [[76, 130], [84, 125], [84, 135]], '#7f9db0'); px(g, 62, 128, 2, 2, '#1c1428');
    [[94, 128, '#e0574d'], [102, 130, '#e0574d'], [98, 125, '#f0856b']].forEach(t => PX.disc(g, t[0], t[1], 5, t[2]));
    PX.ell(g, 124, 129, 14, 6, '#3a3440'); PX.ell(g, 124, 127, 12, 3, '#e8b263'); px(g, 118, 126, 4, 2, '#f7e3b0');
    // shelf top right above mantel removed; candles
    px(g, 302, 76, 5, 18, '#e8d8b0'); px(g, 303, 71, 3, 5, '#ffd27a'); PX.glow(g, 304, 72, 34, '#ffc46a', 0.4);
  };
  BD.dynamic.kitchen = (g, now, env) => {
    const hit = env.hit.kitchen || 0;
    // hearth glow
    PX.glow(g, 398, 124, 110, '#ff9d4a', 0.3 + Math.sin(now * 7) * 0.04);
    // fire in hearth
    PX.drawFlame(g, 398, 138, now, 22 + hit * 4, 30 + hit * 10 + Math.sin(now * 8) * 3, ['#e8552a', '#ff922e', '#ffd15c', '#fff3b0']);
    // logs
    px(g, 380, 135, 38, 4, '#4a2e20'); px(g, 384, 132, 30, 3, '#6b4428');
    // hanging pot
    px(g, 397, 58, 2, 22, '#2a222d'); px(g, 372, 78, 52, 6, '#3d3a48'); px(g, 376, 84, 44, 24, '#2f2c38'); px(g, 380, 108, 36, 5, '#24222d');
    PX.ell(g, 398, 85, 22, 4, '#6b5a4a'); PX.ell(g, 398, 84, 18, 3, '#c98545'); px(g, 388, 83, 6, 2, '#e6ad62'); px(g, 402, 84, 5, 1, '#8a5a32');
    px(g, 372, 78, 52, 2, '#6b6878'); px(g, 376, 84, 3, 22, '#4a4758');
    // steam
    for (let i = 0; i < 4; i++) {
      const ph = (now * 0.6 + i * 0.25) % 1, sy = 76 - ph * 42, sx = 390 + i * 7 + Math.sin(now * 2 + i * 2) * 6, a = (1 - ph) * 0.34;
      g.fillStyle = `rgba(245,232,215,${a})`; g.fillRect(Math.round(sx), Math.round(sy), 8 + Math.round(ph * 8), 3); g.fillRect(Math.round(sx + 3), Math.round(sy - 2), 7 + Math.round(ph * 5), 2);
    }
    // hero stirring
    PX.drawHero(g, 278, 150, { facing: 1, tool: 'ladle', p: env.stir ? 1 : 0.1, t: now, bob: Math.sin(now * 2.2) * 0.7 });
    if (env.paused) px(g, 282, 94, 3, 4, '#ffd27a');
  };
})();
