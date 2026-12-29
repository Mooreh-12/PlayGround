/* Pixel drawing helpers, sprites and shared pixel-art props. */
(function () {
  const PX = {};
  PX.W = 512; PX.H = 176;
  const TAU = Math.PI * 2;

  /* ---------- primitives ---------- */
  PX.px = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  PX.disc = (g, cx, cy, r, c) => {
    g.fillStyle = c;
    for (let dy = -r; dy <= r; dy++) {
      const w = Math.floor(Math.sqrt(Math.max(0, r * r - dy * dy)));
      if (w > 0) g.fillRect(Math.round(cx - w), Math.round(cy + dy), w * 2, 1);
    }
  };
  PX.ell = (g, cx, cy, rx, ry, c) => {
    g.fillStyle = c;
    for (let dy = -ry; dy <= ry; dy++) {
      const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry))));
      if (w > 0) g.fillRect(Math.round(cx - w), Math.round(cy + dy), w * 2, 1);
    }
  };
  PX.poly = (g, pts, c) => {
    g.fillStyle = c; g.beginPath();
    pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
    g.closePath(); g.fill();
  };
  PX.line = (g, x1, y1, x2, y2, c, w) => {
    g.strokeStyle = c; g.lineWidth = w || 1; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  };
  PX.dither = (g, y, x0, x1, c1, c2, step) => {
    step = step || 2;
    for (let x = x0; x < x1; x += step) { g.fillStyle = ((x - x0) / step) % 2 === 0 ? c1 : c2; g.fillRect(x, y, step, 1); }
  };
  PX.bands = (g, colors, y0, y1) => {
    const bh = (y1 - y0) / colors.length;
    colors.forEach((c, i) => {
      const a = Math.round(y0 + i * bh), b = Math.round(y0 + (i + 1) * bh);
      PX.px(g, 0, a, PX.W, b - a, c);
      if (i < colors.length - 1) PX.dither(g, b - 1, 0, PX.W, c, colors[i + 1], 4);
      if (i > 0) PX.dither(g, a, 2, PX.W, colors[i - 1], c, 4);
    });
  };
  PX.glow = (g, cx, cy, r, color, alpha) => {
    const grad = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, color); grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.globalAlpha = alpha; g.fillStyle = grad; g.fillRect(cx - r, cy - r, r * 2, r * 2); g.restore();
  };
  PX.rng = seed => {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  };
  PX.hexA = (hex, a) => {
    const h = hex.replace('#', ''); const n = parseInt(h.length === 3 ? h.split('').map(x => x + x).join('') : h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  };

  /* ---------- sprites ---------- */
  const SPRITES = {
    hero: [
      "......kkkk......",
      "....kkhhhhkk....",
      "...khhhlllhhhk..",
      "..khhlllllhhhk..",
      "..khhlssssshhk..",
      "..khhlskssshhk..",
      "..khhlssssshhk..",
      "...khhggggghk...",
      "...kkggggggkk...",
      "...kghhhhhhgk...",
      "..kghhlllhhhgk..",
      "..kghhlllhhhgk..",
      "..kghhhllhhhgk..",
      "..kshhhhhhhhsk..",
      "..kshhbbbbhhsk..",
      "...khhbbbbhhk...",
      "...khhhhhhhhk...",
      "...khhhkkhhhk...",
      "...khhk..khhk...",
      "...khhk..khhk...",
      "...kbbk..kbbk...",
      "...kbbk..kbbk...",
      "..kbbbk..kbbbk..",
      "..kkkkk..kkkkk.."
    ],
    slime: [
      "..............",
      "....kkkkkk....",
      "..kkggggggkk..",
      ".kgglllllgggk.",
      ".kglggggggggk.",
      "kggggwwggwwggk",
      "kggggwkggwkggk",
      "kggggggggggggk",
      ".kbggggggggbk.",
      "..kkkkkkkkkk.."
    ],
    boar: [
      "....................",
      "..kk............kk..",
      ".kbbk..........kbbk.",
      "..kbbkkkkkkkkkkbbk..",
      ".kbbbbllbbbbbbbbbbk.",
      "kbbbblllbbbbbbbbbbbk",
      "kbblwbbbbbbbbbbbbbbk",
      "kbbbbbbbbbbbbbbbbbbk",
      ".kbbbbbbbbbbwwbbbbk.",
      "..kbbbbbbbbwwkwbbk..",
      "..kkbbkkbbbkkkbbkk..",
      "...kbbk.kbbk.kbbk...",
      "...kkk...kk...kk....",
      "...................."
    ],
    goblin: [
      "................",
      "....kk....kk....",
      "...kggk..kggk...",
      "....kggggggk....",
      "...kggggggggk...",
      "...kgkggggkgk...",
      "....kggkkggk....",
      ".....kgbbgk.....",
      "....kkbbbbkk....",
      "...kggbbbbggk...",
      "..kggkbbbbkggk..",
      "..kggkbbbbkggk..",
      "...kkkbbbbkkk...",
      "....kggggggk....",
      ".....kggkggk....",
      ".....kggkggk....",
      "....kbbk.kbbk...",
      "....kbbk.kbbk...",
      "...kbbbk.kbbbk..",
      "...kkkkk.kkkkk.."
    ],
    rat: [
      "................",
      ".kk..........kk.",
      "kppk........kppk",
      "kpppkkkkkkkkpppk",
      ".kggggggggggggk.",
      "kggwgggggggggggk",
      "kgggggggggggggk.",
      ".kggggggggggbbk.",
      "..kkbbkkkkkbbk..",
      "...kbbk...kbbk..",
      "..kkkk.....kkkk."
    ],
    golem: [
      "..................",
      "....kkkkkkkkkk....",
      "...krrllrrrrrrk...",
      "...krrllrrrrrrk...",
      "....kkrrrrrrkk....",
      "..kkkrrrrrrrrkkk..",
      ".krrrrkkkkkkrrrrk.",
      ".krrrkkddddkkrrrk.",
      "krrrrkdwwdddkrrrrk",
      "krrrrkddddddkrrrrk",
      "krrrrrkkddkkrrrrrk",
      ".krrrrrkkkkrrrrrk.",
      "..kkrrrrrrrrrrkk..",
      "....krrrrrrrrk....",
      "....krrrkkrrrk....",
      "...krrrk..krrrk...",
      "...krrrk..krrrk...",
      "..krrrrk..krrrrk..",
      "..kkkkkk..kkkkkk..",
      ".................."
    ],
    zombie: [
      "................",
      "....kkkkkkkk....",
      "...kssssssssk...",
      "...kswksskwsk...",
      "...kssssssssk...",
      "....ksskkssk....",
      ".....kkkkkk.....",
      "....kbbbbbbk....",
      "...kbbggggbbk...",
      "..kbbkggggkbbk..",
      "..kbbkggggkbbk..",
      "..kbbkgggkkbbk..",
      "...kkkgggkkkk...",
      "....kgggggk.....",
      "....kbbbbbk.....",
      "....kggkggk.....",
      "....kggkggk.....",
      "....kbbkbbk.....",
      "....kbbkbbk.....",
      "...kbbk.kbbk....",
      "...kkkk.kkkk....",
      "................"
    ],
    witch: [
      "......kkkk......",
      ".....kppppk.....",
      "....kppppppk....",
      "...kkkkkkkkkk...",
      "....kkkkkkkk....",
      ".....kssssk.....",
      "....kswksswk....",
      "....ksssssk.....",
      ".....kkkkk......",
      "....kpppppk.....",
      "...kpppppppk....",
      "..kppkkdkkppk...",
      "..kpppkpppk.....",
      ".kpppppppppk....",
      ".kppppppppppk...",
      ".kpppppppppk....",
      "kpppppppppppk...",
      "kppppppppppppk..",
      "kpppppppppppk...",
      "kkkkkkkkkkkkk...",
      "................",
      "................"
    ],
    skeleton: [
      "................",
      "....kkkkkkkk....",
      "...kcccccccck...",
      "...kcwkccwkck...",
      "...kcccccccck...",
      "....kckkkkck....",
      ".....kcccck.....",
      "......kkkk......",
      "....kkkkkkkk....",
      "...kccbccbcck...",
      "..kck.kkkk.kck..",
      "..kck.kcck.kck..",
      "...kk.kcck.kk...",
      "......kkkk......",
      ".....kcccck.....",
      "....kcckkcck....",
      "....kcck.kcck...",
      "....kcck.kcck...",
      "....kcck.kcck...",
      "...kccck.kccck..",
      "...kkkkk.kkkkk..",
      "................"
    ],
    knight: [
      ".......krrk.......",
      "......krrrrk......",
      "....kknnnnnnkk....",
      "...knnllllllnnk...",
      "...knllkkkkllnk...",
      "...knllkrrkllnk...",
      "...knnllllllnnk...",
      "....kknnnnnnkk....",
      "...kkknnnnnnkkk...",
      "..kllknnnnnnkllk..",
      "..kllknddddnkllk..",
      "..kllknnnnnnkllk..",
      "...kkknnnnnnkkk...",
      "....knnnnnnnnk....",
      "....knnnnnnnnk....",
      "....knnnkknnnk....",
      "....knnnk.knnnk...",
      "....knnnk.knnnk...",
      "...knnnnk.knnnnk..",
      "...kkkkk...kkkkk..",
      ".................."
    ],
    dragon: [
      ".......kkk........kk........",
      "......kfffk......krrk.......",
      ".....kfffffk....krrrrk......",
      "....kffhffffk..krrwwrk......",
      "...kffhhfffffk.krrrwkkrk....",
      "..kffffffffffkkrrrrrrrrk....",
      ".kffffffffffffkrrrrrrrrk....",
      ".kffhffffffffffkrrrrrddrk...",
      "..kfffhhhhfffffkrrrddddrk...",
      "...kfffffffffffkrrrddddk....",
      "....kkfffffffkkrrrddddk.....",
      "......kkfffkkrkrrrrddk......",
      "........kkkkrkrrrrddk.......",
      ".........krrrrrrrddk........",
      "........krrrrrrrrddk........",
      ".......krrrrrrrrdddk........",
      "......krrrkkrrrrddk.........",
      ".....krrrk..krrrddk.........",
      "....krrrk....krrrdk.........",
      "...krrrk......krrkk.........",
      "..krrk........kkk...........",
      ".krk........................",
      ".kk.........................",
      "............................"
    ]
  };

  const PALETTES = {
    hero: { k: '#1c1428', h: '#2f6f67', l: '#4fa38c', s: '#f2c8a0', g: '#f2a33c', b: '#6b4428' },
    slime: { k: '#1c1428', g: '#6ecb6a', l: '#b9f59a', w: '#ffffff', b: '#3f8f54' },
    boar: { k: '#1c1428', b: '#8f5f3f', l: '#c89163', w: '#f2e6d0' },
    goblin: { k: '#1c1428', g: '#82c46c', b: '#6a4a2e' },
    rat: { k: '#1c1428', g: '#90869a', b: '#5a5062', p: '#e0a5a5', w: '#ffffff' },
    golem: { k: '#1c1428', r: '#8a7a6a', l: '#b8a890', b: '#5c4c40', d: '#f2a03c', w: '#fff0b0' },
    zombie: { k: '#1c1428', s: '#7fa88c', b: '#5a4636', g: '#5e8f78', w: '#1c1428' },
    witch: { k: '#1c1428', p: '#7a55b5', s: '#a8d68a', w: '#f2e6b0', d: '#f2b84b' },
    skeleton: { k: '#1c1428', c: '#e6decc', b: '#a89d88', w: '#1c1428' },
    knight: { k: '#1c1428', n: '#4a4566', l: '#7b76a0', r: '#e05252', d: '#f2b84b' },
    dragon: { k: '#1c1428', f: '#8f3a35', h: '#ffd27a', r: '#ff8a5a', d: '#ffd27a', w: '#ffffff' }
  };
  const P_OVERRIDES = {
    bog: { g: '#7c5ad6', l: '#b79cff', b: '#3a2b78', w: '#f2e6b0' },
    merchant: { h: '#7a4638', l: '#a5664f', g: '#f2d27a', s: '#e8b98d' },
    king: { r: '#b9b3c4', l: '#e6e1ee', b: '#6f6878', d: '#ffd27a', w: '#ffffff' },
    frost: { g: '#8fd0f2', l: '#d6f4ff', b: '#3f6f9c', w: '#ffffff', p: '#bfe6f7', r: '#bfe6f7', d: '#e6f8ff', f: '#7fb8e0', h: '#ffffff', s: '#c2ebff', c: '#e6f6ff', n: '#5a86b0' },
    ember: { g: '#ff9a5a', l: '#ffe0b0', b: '#7a2f1f', w: '#fff0c0', p: '#ffb06b', r: '#ffb06b', d: '#ffd27a', f: '#c2452a', h: '#ffe9a0', s: '#ffd0a0', c: '#ffd0a0', n: '#6a3a2a' },
    star: { g: '#b9b4ff', l: '#f1f0ff', b: '#4a44a0', w: '#ffffff', p: '#d6d4ff', r: '#d6d4ff', d: '#ffe27a', f: '#8a7fe8', h: '#fff3c4', s: '#d6d4ff', c: '#e6e3ff', n: '#4f48b0' },
    void: { g: '#9a7ae0', l: '#e6d9ff', b: '#2a1f48', w: '#f2e6ff', p: '#b48cff', r: '#b48cff', d: '#ffd27a', f: '#6a4aa0', h: '#e6d9ff', s: '#c9b4f2', c: '#d9c8ff', n: '#3a2f5a' },
    celestial: { g: '#ffe08a', l: '#fffbe0', b: '#a87a2a', w: '#ffffff', p: '#fff0b0', r: '#ffd27a', d: '#ffffff', f: '#f2c45a', h: '#fff3c4', s: '#ffe9a8', c: '#fff8d6', n: '#b08030' },
    verdant: { g: '#8fe08a', l: '#ecffdc', b: '#2f6a45', w: '#ffffff', p: '#b7f0c0', r: '#b7f0c0', d: '#ffe27a', f: '#5caf63', h: '#e0ffd8', s: '#c9f2c2', c: '#dfffe0', n: '#3a6a45' },
    shadow: { g: '#8f80b8', l: '#e0d2ff', b: '#2c2548', w: '#f0e8ff', p: '#b9a3f2', r: '#b9a3f2', d: '#ffd27a', f: '#5a4a8a', h: '#d9ccff', s: '#c2b4e6', c: '#d6ccec', n: '#3a3158' }
  };

  /* ---------- selectable hero avatars (keep IDs in sync with server/server.js) ---------- */
  const AVATARS = [
    { id: 'wanderer', pl: 'Wędrowiec', en: 'Wanderer', pal: { h: '#2f6f67', l: '#4fa38c', s: '#f2c8a0', g: '#f2a33c', b: '#6b4428' } },
    { id: 'ranger', pl: 'Strażnik Puszczy', en: 'Forest Ranger', pal: { h: '#3f6a2f', l: '#75a84e', s: '#f0c49a', g: '#b8a24a', b: '#4a3a26' } },
    { id: 'knight', pl: 'Rycerz', en: 'Knight', pal: { h: '#4a5b80', l: '#7f97c4', s: '#f0c8a4', g: '#d7dde8', b: '#3a3242' } },
    { id: 'mage', pl: 'Mag', en: 'Mage', pal: { h: '#5a3f8a', l: '#9a7ae0', s: '#e8c6b0', g: '#f2d27a', b: '#352a52' } },
    { id: 'rogue', pl: 'Łotrzyk', en: 'Rogue', pal: { h: '#3a3442', l: '#6e5a70', s: '#e0b08c', g: '#b84a4a', b: '#241f2b' } },
    { id: 'merchant', pl: 'Kupiec', en: 'Merchant', pal: { h: '#7a4638', l: '#b06c50', s: '#e8b98d', g: '#f2d27a', b: '#4a3024' } },
    { id: 'frost', pl: 'Lodowy Wędrowiec', en: 'Frost Walker', pal: { h: '#3f6f9c', l: '#8fd0f2', s: '#dcecf6', g: '#d6f4ff', b: '#2a4664' } },
    { id: 'ember', pl: 'Ognisty Wojownik', en: 'Ember Warrior', pal: { h: '#7a2f1f', l: '#e0703f', s: '#f2c0a0', g: '#ffb347', b: '#4a2018' } },
    { id: 'royal', pl: 'Królewski Rycerz', en: 'Royal Knight', pal: { h: '#5a2a78', l: '#a05ac4', s: '#f0c8a4', g: '#f6c453', b: '#3a1c52' } },
    { id: 'shadow', pl: 'Cień', en: 'Shadow', pal: { h: '#2c2548', l: '#5a4a8a', s: '#c2b2d8', g: '#8f80b8', b: '#1c1730' } }
  ];
  const AVATAR_IDS = AVATARS.map(a => a.id);
  const AVATAR_DEFAULT = 'wanderer';
  AVATARS.forEach(a => { P_OVERRIDES['av_' + a.id] = a.pal; });
  let currentAvatar = AVATAR_DEFAULT;
  PX.AVATARS = AVATARS;
  PX.AVATAR_DEFAULT = AVATAR_DEFAULT;
  PX.isAvatar = id => AVATAR_IDS.includes(String(id || ''));
  PX.normalizeAvatar = id => (AVATAR_IDS.includes(String(id || '')) ? String(id) : AVATAR_DEFAULT);
  PX.avatarDef = id => AVATARS.find(a => a.id === PX.normalizeAvatar(id)) || AVATARS[0];
  PX.avatarName = (id, en) => { const a = PX.avatarDef(id); return en ? a.en : a.pl; };
  PX.setAvatar = id => { currentAvatar = PX.normalizeAvatar(id); return currentAvatar; };
  PX.getAvatar = () => currentAvatar;

  const spriteCache = new Map();
  PX.getSprite = (name, overrideKey) => {
    const key = name + '|' + (overrideKey || '');
    if (spriteCache.has(key)) return spriteCache.get(key);
    const rows = SPRITES[name]; const w = Math.max(...rows.map(r => r.length)), h = rows.length;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    const pal = Object.assign({}, PALETTES[name], overrideKey ? P_OVERRIDES[overrideKey] || {} : {});
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const ch = row[x]; if (ch === '.' || ch === ' ') continue;
        g.fillStyle = pal[ch] || '#ff00ff'; g.fillRect(x, y, 1, 1);
      }
    });
    spriteCache.set(key, c); return c;
  };
  PX.spriteSize = name => { const rows = SPRITES[name]; return { w: Math.max(...rows.map(r => r.length)), h: rows.length }; };
  PX.drawSprite = (g, name, x, baseY, opts) => {
    opts = opts || {};
    const c = PX.getSprite(name, opts.override);
    const scale = opts.scale || 2, facing = opts.facing === -1 ? -1 : 1;
    g.save();
    g.translate(Math.round(x), Math.round(baseY + (opts.bob || 0)));
    if (opts.flash > 0) g.globalAlpha = 1;
    g.scale(facing * scale, scale);
    g.drawImage(c, -c.width / 2, -c.height);
    g.restore();
    if (opts.flash > 0) {
      // white hit flash silhouette
      g.save(); g.globalAlpha = Math.min(0.7, opts.flash); g.globalCompositeOperation = 'lighter';
      g.translate(Math.round(x), Math.round(baseY + (opts.bob || 0))); g.scale(facing * scale, scale);
      g.filter = 'brightness(4) saturate(0)'; g.drawImage(c, -c.width / 2, -c.height); g.restore();
    }
  };

  /* ---------- environment props ---------- */
  PX.drawPine = (g, cx, baseY, h, c1, c2, trunk) => {
    const tiers = 4;
    PX.px(g, cx - 1, baseY - h * 0.2, 3, h * 0.2 + 1, trunk || '#3a2a24');
    for (let i = 0; i < tiers; i++) {
      const top = baseY - h + (i * h * 0.16);
      const bh = h * 0.3;
      const hw = h * (0.09 + i * 0.065);
      PX.poly(g, [[cx, top], [cx + hw, top + bh], [cx - hw, top + bh]], c1);
      PX.poly(g, [[cx, top], [cx - hw * 0.72, top + bh * 0.82], [cx - hw * 0.15, top + bh]], c2);
    }
  };
  PX.drawSpruce = (g, cx, baseY, h, main, light, dark, trunk, trunkDark) => {
    const tw = Math.max(5, Math.round(h * 0.075));
    PX.px(g, cx - tw / 2, baseY - h * 0.42, tw, h * 0.42 + 1, trunk);
    PX.px(g, cx - tw / 2, baseY - h * 0.42, 1.5, h * 0.42, trunkDark);
    const tiers = 5;
    for (let i = 0; i < tiers; i++) {
      const top = baseY - h + i * (h * 0.155);
      const bh = h * (0.34 - i * 0.015);
      const hw = h * (0.12 + i * 0.07);
      PX.poly(g, [[cx, top], [cx + hw, top + bh], [cx + hw * 0.55, top + bh - 3], [cx + hw * 0.2, top + bh], [cx - hw * 0.2, top + bh], [cx - hw * 0.55, top + bh - 3], [cx - hw, top + bh]], dark);
      PX.poly(g, [[cx, top + 2], [cx + hw * 0.86, top + bh - 2], [cx - hw * 0.3, top + bh - 2], [cx - hw * 0.86, top + bh - 2]], main);
      PX.poly(g, [[cx, top + 2], [cx - hw * 0.6, top + bh - 3], [cx - hw * 0.12, top + bh - 3]], light);
      PX.px(g, cx - hw * 0.78, top + bh - 3, hw * 0.3, 2, dark);
    }
    PX.px(g, cx - 1, baseY - h * 0.12, 2, h * 0.12, trunkDark);
  };
  PX.drawCloud = (g, x, y, s, col, shade) => {
    const c = col || '#fff4e0', d = shade || '#d8c9d8';
    PX.px(g, x + 7 * s, y + 4 * s, 26 * s, 5 * s, d);
    PX.px(g, x + 13 * s, y + 1 * s, 15 * s, 4 * s, c);
    PX.px(g, x + 2 * s, y + 3 * s, 23 * s, 4 * s, c);
    PX.px(g, x + 20 * s, y, 11 * s, 5 * s, c);
    PX.px(g, x + 7 * s, y + 6 * s, 24 * s, 2 * s, d);
    PX.px(g, x + 13 * s, y, 8 * s, 1 * s, '#ffffff');
  };
  PX.drawFlame = (g, cx, by, t, w, h, colors) => {
    colors = colors || ['#ff6a2a', '#ff9d2e', '#ffd15c', '#fff3b0'];
    const f = (phase, cw, ch, c) => {
      const wob = Math.sin(t * 9 + phase) * cw * 0.22 + Math.sin(t * 15 + phase * 2) * cw * 0.1;
      PX.poly(g, [[cx - cw, by], [cx - cw * 0.72 + wob * 0.4, by - ch * 0.42], [cx + wob, by - ch], [cx + cw * 0.55 + wob * 0.5, by - ch * 0.44], [cx + cw, by]], c);
      PX.ell(g, cx + wob * 0.15, by - ch * 0.12, cw * 0.85, Math.max(2, ch * 0.16), c);
    };
    f(0, w, h, colors[0]); f(1.3, w * 0.7, h * 0.76, colors[1]); f(2.2, w * 0.45, h * 0.55, colors[2]); f(3.1, w * 0.24, h * 0.32, colors[3]);
  };
  PX.drawStone = (g, x, y, w, h, base, hi, dark) => {
    PX.px(g, x, y, w, h, base);
    PX.px(g, x, y, w, 2, hi); PX.px(g, x, y, 2, h, hi);
    PX.px(g, x, y + h - 2, w, 2, dark); PX.px(g, x + w - 2, y, 2, h, dark);
  };

  /* ---------- hero + tools ---------- */
  PX.HAND = { x: 10, y: -23 };
  PX.drawHero = (g, x, baseY, o) => {
    o = o || {};
    const facing = o.facing === -1 ? -1 : 1, scale = o.scale || 2;
    const bob = o.bob === undefined ? Math.sin((o.t || 0) * 2.2) * 0.8 : o.bob;
    const override = o.override || (o.avatar ? 'av_' + PX.normalizeAvatar(o.avatar) : 'av_' + currentAvatar);
    PX.drawSprite(g, 'hero', x, baseY, { scale, facing, bob, override, flash: o.flash || 0 });
    if (o.tool) {
      const p = o.p === undefined || o.p === null ? 0 : o.p;
      const t = o.t || 0;
      const sx = x + facing * 9, sy = baseY - 23 + bob;
      let ang;
      if (o.tool === 'rod') ang = -0.82 + Math.sin(t * 1.8) * 0.03 + (o.tug ? 0.1 : 0);
      else if (o.tool === 'sword') ang = -0.55 + Math.sin(t * 2.4) * 0.04;
      else if (o.tool === 'ladle') ang = -0.15 + Math.sin(t * (o.p === null ? 1.5 : 6.5)) * 0.13;
      else if (p > 0.58) {
        const k = Math.min(1, (p - 0.58) / 0.42);
        ang = -2.15 + (k * k * (3 - 2 * k)) * 2.7;
      } else {
        ang = -0.85 + Math.sin(t * 2.4) * 0.05;
      }
      const dx = Math.cos(ang) * facing, dy = Math.sin(ang);
      const perpX = -Math.sin(ang) * facing, perpY = Math.cos(ang);
      const len = o.tool === 'rod' ? 56 : (o.tool === 'sword' ? 24 : 25);
      const ex = sx + dx * len, ey = sy + dy * len;
      const tip = { x: ex, y: ey };
      if (o.tool === 'rod') {
        PX.line(g, sx, sy, ex, ey, '#5a3a28', 3.2); PX.line(g, sx, sy, ex, ey, '#b98552', 1.4);
        PX.px(g, sx - 2, sy - 1, 5, 4, '#5a3a28');
      } else if (o.tool === 'sword') {
        const bx = sx + dx * 7, by = sy + dy * 7;
        PX.line(g, bx, by, ex, ey, '#2a2233', 5); PX.line(g, bx, by, ex, ey, '#dfe7f0', 3);
        PX.line(g, bx + dx * 2, by + dy * 2, ex - dx * 3, ey - dy * 3, '#ffffff', 1);
        PX.line(g, bx - perpX * 5, by - perpY * 5, bx + perpX * 5, by + perpY * 5, '#f2b84b', 3);
        PX.line(g, sx, sy, bx, by, '#6b4428', 2.5);
      } else {
        PX.line(g, sx, sy, ex, ey, '#3a2418', 4); PX.line(g, sx, sy, ex, ey, '#9a6a3f', 2);
        if (o.tool === 'axe') {
          PX.poly(g, [[ex + perpX * 2, ey + perpY * 2], [ex + perpX * 11 + dx * 2, ey + perpY * 11 + dy * 2], [ex + perpX * 10 - dx * 7, ey + perpY * 10 - dy * 7], [ex - dx * 3, ey - dy * 3]], '#d7e0ea');
          PX.poly(g, [[ex + perpX * 2 + dx, ey + perpY * 2 + dy], [ex + perpX * 9 + dx * 2, ey + perpY * 9 + dy * 2], [ex + perpX * 9, ey + perpY * 9]], '#ffffff');
          PX.line(g, ex - dx * 4, ey - dy * 4, ex + dx * 3, ey + dy * 3, '#6a4428', 4);
        } else if (o.tool === 'pick') {
          PX.line(g, ex - perpX * 10 - dx * 2, ey - perpY * 10 - dy * 2, ex, ey, '#d7e0ea', 4);
          PX.line(g, ex, ey, ex + perpX * 10 - dx * 2, ey + perpY * 10 - dy * 2, '#d7e0ea', 4);
          PX.line(g, ex - perpX * 8 - dx * 2, ey - perpY * 8 - dy * 2, ex - dx * 1, ey - dy * 1, '#ffffff', 1.5);
          PX.px(g, ex - 2, ey - 2, 4, 4, '#7a4a2a');
        } else if (o.tool === 'hammer') {
          g.save(); g.translate(ex, ey); g.rotate(Math.atan2(dy, dx) * facing);
          PX.px(g, -7, -6, 14, 12, '#4b5064'); PX.px(g, -7, -6, 14, 3, '#9ea8bd'); PX.px(g, -8, -4, 3, 8, '#363a4c');
          g.restore();
        } else if (o.tool === 'hoe') {
          PX.px(g, ex - 2, ey - 2, 5, 5, '#9aa4b5'); PX.px(g, ex + perpX * 5, ey + perpY * 5, 6, 4, '#b8c4d4');
        } else if (o.tool === 'ladle') {
          PX.disc(g, ex + dx * 4, ey + dy * 4, 5, '#3a3440'); PX.disc(g, ex + dx * 4, ey + dy * 4, 3.5, '#8a8090');
        }
      }
      return tip;
    }
    return null;
  };

  /* ---------- animals (procedural pixel sprites drawn into any ctx) ---------- */
  PX.drawChicken = (g, x, y, t, s, color) => {
    s = s || 1; const peck = Math.max(0, Math.sin(t * 2.4 + x * 0.2)) * 2 * s;
    const b = color || ['#f4efe5', '#d8cfc2', '#e05252'];
    const fx = Math.round(x), fy = Math.round(y);
    g.save(); g.translate(fx, fy); g.scale(s, s);
    PX.px(g, -6, -8, 9, 6, b[1]); PX.px(g, -7, -9, 9, 5, b[0]); PX.px(g, -5, -11, 5, 3, b[0]);
    PX.px(g, 1 - (peck > 1 ? 1 : 0), -9 + (peck > 1 ? 1 : 0), 4, 4, b[0]);
    PX.px(g, 1, -12, 3, 2, b[2]); PX.px(g, 2, -11, 2, 2, b[2]);
    PX.px(g, 2, -8, 3, 2, '#f2a33c'); PX.px(g, 4, -9, 1, 1, '#1c1428');
    PX.px(g, -4, -3, 1, 3, '#f2a33c'); PX.px(g, 1, -3, 1, 3, '#f2a33c');
    g.restore();
  };
  PX.drawBee = (g, x, y, t, s) => {
    s = s || 1; const w = Math.sin(t * 40 + x) > 0 ? 1 : 0;
    PX.px(g, x - 2 * s, y - 2 * s, 4 * s, 3 * s, '#f2c445'); PX.px(g, x - 1 * s, y - 2 * s, 1 * s, 3 * s, '#3a2a20'); PX.px(g, x + 1 * s, y - 2 * s, 1 * s, 3 * s, '#3a2a20');
    PX.px(g, x - 1 * s, y - 3 * s - w, 3 * s, 1 * s, '#dff3ff');
  };
  PX.drawSheep = (g, x, y, t, s) => {
    s = s || 1; const graze = Math.sin(t * 1.1 + x * 0.03) > 0.65;
    g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
    PX.ell(g, -1, -8, 8, 5, '#d9d0c1'); PX.ell(g, -1, -9, 7.5, 4.5, '#f4efe5');
    PX.ell(g, -5, -11, 4, 3, '#f4efe5'); PX.ell(g, 2, -12, 4, 3, '#fbf7ef'); PX.ell(g, -1, -6, 6, 2.5, '#e9e2d5');
    PX.px(g, -5, -3, 2, 4, '#4a3a3a'); PX.px(g, 2, -3, 2, 4, '#4a3a3a');
    const hy = graze ? 2 : 0;
    PX.px(g, 5, -10 + hy, 5, 5, '#4a3a44'); PX.px(g, 8, -10 + hy, 3, 3, '#3a2c36'); PX.px(g, 7, -8 + hy, 3, 1, '#f2e6d8');
    PX.px(g, 4, -7 + hy, 2, 1, '#3a2c36'); PX.px(g, 10, -5 + hy, 1, 1, '#1c1428');
    g.restore();
  };
  PX.drawCow = (g, x, y, t, s) => {
    s = s || 1; const graze = Math.sin(t * 0.8 + x * 0.04) > 0.55;
    g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
    PX.px(g, -10, -14, 18, 9, '#f2ede4'); PX.px(g, -8, -16, 12, 3, '#f2ede4');
    PX.px(g, -8, -13, 4, 4, '#4a3d44'); PX.px(g, 1, -11, 5, 4, '#4a3d44'); PX.px(g, -2, -16, 4, 2, '#4a3d44');
    PX.px(g, -8, -5, 3, 6, '#e6dfd4'); PX.px(g, 4, -5, 3, 6, '#e6dfd4'); PX.px(g, -9, -1, 4, 2, '#3a2c36'); PX.px(g, 3, -1, 4, 2, '#3a2c36');
    PX.px(g, -10, -10, 3, 3, '#f2ede4'); PX.px(g, -13, -7, 2, 4, '#e6dfd4');
    const hy = graze ? 3 : 0;
    PX.px(g, 7, -12 + hy, 6, 6, '#f2ede4'); PX.px(g, 8, -7 + hy, 5, 3, '#f2b8ad'); PX.px(g, 6, -14 + hy, 2, 2, '#d8c9a0'); PX.px(g, 12, -14 + hy, 2, 2, '#d8c9a0');
    PX.px(g, 10, -10 + hy, 1, 1, '#1c1428');
    g.restore();
  };
  PX.drawPig = (g, x, y, t, s) => {
    s = s || 1; const graze = Math.sin(t * 1.5 + x * 0.04) > 0.6 ? 2 : 0;
    g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
    PX.px(g, -13, -14, 20, 10, '#e8909a'); PX.px(g, -11, -17, 14, 4, '#f2a3ac'); PX.px(g, -12, -13, 18, 2, '#f7bcc2');
    PX.px(g, -10, -5, 3, 5, '#c46f7a'); PX.px(g, 3, -5, 3, 5, '#c46f7a'); PX.px(g, -11, -1, 5, 2, '#6a4450'); PX.px(g, 2, -1, 5, 2, '#6a4450');
    PX.px(g, -16, -13, 3, 2, '#e8909a'); PX.px(g, -18, -15, 2, 2, '#f2a3ac');
    PX.px(g, 5, -14 + graze, 8, 8, '#f2a3ac'); PX.px(g, 9, -10 + graze, 5, 4, '#e8909a'); PX.px(g, 11, -9 + graze, 1, 2, '#8a4a58');
    PX.px(g, 6, -17 + graze, 3, 3, '#e8909a'); PX.px(g, 11, -17 + graze, 3, 3, '#e8909a'); PX.px(g, 10, -12 + graze, 1, 1, '#1c1428');
    g.restore();
  };
  PX.drawGoose = (g, x, y, t, s) => {
    s = s || 1; const peck = Math.max(0, Math.sin(t * 2 + x * 0.25)) * 3;
    g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
    PX.px(g, -11, -11, 15, 8, '#d8d2c6'); PX.px(g, -10, -13, 13, 5, '#f7f3ea'); PX.px(g, -8, -14, 9, 2, '#ffffff');
    PX.px(g, -3, -10, 9, 5, '#e6e0d4'); PX.px(g, -5, -8, 8, 2, '#c9c2b6');
    PX.px(g, 2, -20, 4, 11, '#f7f3ea'); PX.px(g, 3, -22, 4, 4, '#ffffff'); PX.px(g, 6, -21 + peck, 4, 2, '#f2a33c');
    PX.px(g, 4, -21 + peck, 1, 1, '#1c1428'); PX.px(g, -8, -4, 2, 4, '#f2a33c'); PX.px(g, 0, -4, 2, 4, '#f2a33c');
    PX.px(g, -10, -3, 4, 1, '#f2a33c'); PX.px(g, -2, -3, 4, 1, '#f2a33c');
    g.restore();
  };
  PX.drawYak = (g, x, y, t, s) => {
    s = s || 1; const step = Math.sin(t * 1.1 + x * 0.03) > 0.7 ? 1 : 0;
    g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
    PX.px(g, -15, -18, 24, 12, '#5f7fa6'); PX.px(g, -13, -21, 20, 5, '#7fa4c9'); PX.px(g, -12, -19, 16, 3, '#b9dcf2');
    PX.px(g, -15, -11, 24, 5, '#42648a'); PX.px(g, -13, -7, 20, 3, '#7fa4c9');
    PX.px(g, -13, -5, 4, 6, '#35516f'); PX.px(g, 3, -5, 4, 6 + step, '#35516f'); PX.px(g, 8, -5, 4, 6, '#35516f'); PX.px(g, -8, -6, 4, 6 - step, '#35516f');
    PX.px(g, -15, -1, 5, 2, '#263c54'); PX.px(g, 1, -1, 5, 2, '#263c54'); PX.px(g, 6, -1, 5, 2, '#263c54');
    PX.px(g, 7, -17, 9, 8, '#6f93ba'); PX.px(g, 10, -13, 6, 4, '#b9dcf2'); PX.px(g, 13, -12, 1, 1, '#1c1428');
    PX.px(g, 7, -20, 2, 3, '#d6f4ff'); PX.px(g, 14, -20, 2, 3, '#d6f4ff'); PX.px(g, 5, -19, 3, 1, '#e6f8ff'); PX.px(g, 11, -19, 4, 1, '#e6f8ff');
    g.restore();
  };
  PX.drawPhoenix = (g, x, y, t, s) => {
    s = s || 1; const flap = Math.sin(t * 4 + x * 0.1) * 5;
    g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
    PX.px(g, -12, -9, 5, 7, '#e8552a'); PX.px(g, -15, -6, 4, 4, '#ff9a3c'); PX.px(g, -17, -3, 3, 3, '#ffd27a');
    PX.px(g, -6, -17 + flap, 11, 12, '#f26a2e'); PX.px(g, -5, -18 + flap, 8, 7, '#ffb45a'); PX.px(g, -3, -20 + flap, 4, 4, '#ffe08a');
    PX.px(g, -11, -20 - flap, 8, 7, '#d94a2a'); PX.px(g, -10, -21 - flap, 6, 4, '#ff9a3c'); PX.px(g, -8, -22 - flap, 3, 2, '#fff0b0');
    PX.px(g, 4, -16, 6, 11, '#ffb45a'); PX.px(g, 7, -21, 4, 6, '#ffd27a'); PX.px(g, 10, -18, 4, 2, '#f2a33c'); PX.px(g, 8, -19, 1, 1, '#1c1428');
    PX.px(g, 4, -27, 2, 5, '#e8552a'); PX.px(g, 6, -26, 3, 4, '#ff9a3c'); PX.px(g, 1, -26, 3, 3, '#ffd27a');
    PX.px(g, 0, -5, 2, 4, '#f2a33c'); PX.px(g, 5, -5, 2, 4, '#f2a33c'); PX.px(g, -1, -2, 4, 1, '#ffe08a'); PX.px(g, 4, -2, 4, 1, '#ffe08a');
    g.restore();
  };
  PX.drawDrake = (g, x, y, t, s) => {
    s = s || 1; const flap = Math.sin(t * 2.4 + x * 0.08) * 4;
    g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
    PX.px(g, -15, -8, 4, 4, '#3a7a9c'); PX.px(g, -18, -10, 4, 3, '#8fe6e2'); PX.px(g, -20, -13, 3, 3, '#d4ffff');
    PX.px(g, -13, -15, 18, 9, '#4f8fb0'); PX.px(g, -11, -17, 14, 5, '#7fd0d6'); PX.px(g, -9, -18, 8, 3, '#c2fbff');
    PX.px(g, -12, -8, 15, 3, '#356a8a'); PX.px(g, -10, -5, 4, 5, '#3a7a9c'); PX.px(g, 2, -5, 4, 5, '#3a7a9c'); PX.px(g, -11, -1, 5, 2, '#274c66'); PX.px(g, 1, -1, 5, 2, '#274c66');
    PX.px(g, -7, -23 - flap, 12, 7, '#6fb7d6'); PX.px(g, -4, -25 - flap, 9, 5, '#a8f0f2'); PX.px(g, -1, -26 - flap, 5, 3, '#e6ffff');
    PX.px(g, 3, -18, 9, 8, '#6fc9c9'); PX.px(g, 7, -14, 7, 5, '#8fe6e2'); PX.px(g, 12, -13, 2, 2, '#d4ffff'); PX.px(g, 9, -16, 1, 1, '#1c1428');
    PX.px(g, 5, -21, 2, 4, '#d4ffff'); PX.px(g, 9, -21, 2, 4, '#d4ffff'); PX.px(g, 3, -20, 3, 1, '#e6ffff');
    PX.px(g, -6, -12, 2, 2, '#e6ffff'); PX.px(g, -1, -11, 2, 2, '#b48cff'); PX.px(g, 1, -14, 1, 1, '#e6ffff');
    g.restore();
  };
  PX.drawHive = (g, x, y, t, s) => {
    s = s || 1; g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
    PX.px(g, -12, -2, 24, 2, '#5a3e28'); PX.px(g, -10, -16, 20, 14, '#d9a441'); PX.px(g, -10, -12, 20, 2, '#a06e2c'); PX.px(g, -10, -7, 20, 2, '#a06e2c');
    PX.px(g, -12, -20, 24, 4, '#b34a3f'); PX.px(g, -12, -20, 24, 1, '#e07a5f'); PX.px(g, -2, -8, 4, 3, '#2a1a14'); PX.px(g, -1, -2, 2, 3, '#2a1a14');
    g.restore();
  };
  PX.drawAnimalThumb = (canvas, species) => {
    const g = canvas.getContext('2d'); g.clearRect(0, 0, canvas.width, canvas.height);
    g.imageSmoothingEnabled = false;
    const s = canvas.width / 64;
    if (species === 'chicken') PX.drawChicken(g, 30 * s, 50 * s, 0.4, 3.1 * s);
    if (species === 'sheep') PX.drawSheep(g, 32 * s, 52 * s, 0, 2.7 * s);
    if (species === 'cow') PX.drawCow(g, 32 * s, 58 * s, 0, 2.3 * s);
    if (species === 'bees') { PX.drawHive(g, 24 * s, 54 * s, 0, 2.2 * s); PX.drawBee(g, 44 * s, 24 * s, 0, 3 * s); PX.drawBee(g, 54 * s, 36 * s, 0.4, 2.4 * s); }
    if (species === 'pig') PX.drawPig(g, 28 * s, 54 * s, 0.2, 2.7 * s);
    if (species === 'goose') PX.drawGoose(g, 32 * s, 56 * s, 0.3, 2.7 * s);
    if (species === 'yak' || species === 'frost_yak') PX.drawYak(g, 32 * s, 58 * s, 0.2, 2.3 * s);
    if (species === 'phoenix') PX.drawPhoenix(g, 32 * s, 56 * s, 0.5, 2.6 * s);
    if (species === 'drake' || species === 'crystal_drake') PX.drawDrake(g, 32 * s, 56 * s, 0.2, 2.5 * s);
  };

  PX.SPRITES = SPRITES;
  window.PX = PX;
})();
