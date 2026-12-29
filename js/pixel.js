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
    king: { r: '#b9b3c4', l: '#e6e1ee', b: '#6f6878', d: '#ffd27a', w: '#ffffff' }
  };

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
    PX.drawSprite(g, 'hero', x, baseY, { scale, facing, bob, override: o.override, flash: o.flash || 0 });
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
  };

  PX.SPRITES = SPRITES;
  window.PX = PX;
})();
