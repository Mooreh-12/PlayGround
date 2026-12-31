/* Korona Cieni — sztuka: izometria, teren, ściany, światło, tło tytułu */
(function () {
  const CG = (window.CG = window.CG || {});
  const art = (CG.art = CG.art || {});
  const TW = 64, TH = 32, WH = 34;

  art.TW = TW; art.TH = TH; art.WH = WH;
  art.iso = (gx, gy) => ({ x: (gx - gy) * TW / 2, y: (gx + gy) * TH / 2 });
  art.isoToGrid = (wx, wy) => ({ x: (wx / 32 + wy / 16) / 2, y: (wy / 16 - wx / 32) / 2 });
  art.hash = function (x, y, seed = 0) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 1442695041);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  art.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  art.lerp = (a, b, t) => a + (b - a) * t;
  art.dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
  art.pick = (arr, r) => arr[Math.floor(r * arr.length) % arr.length];
  art.rgba = function (hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  };

  const THEMES = art.THEMES = {
    village: {
      bgA: '#070d12', bgB: '#101d22', bgC: '#1a2626',
      floorA: '#465652', floorB: '#3d4c4a', floorC: '#4d5e58', grout: 'rgba(10,16,18,.55)',
      wallTop: '#6b7a76', wallL: '#202c31', wallR: '#35454a', wallEdge: '#0b1215', wallHi: '#9aaba4',
      accent: '#ffbd63', key: 'firefly', fog: 'rgba(150,180,165,.06)', stone: '#68736f', wood: '#5a3f2d'
    },
    crypt: {
      bgA: '#05080f', bgB: '#0d1320', bgC: '#18202e',
      floorA: '#303849', floorB: '#2a3141', floorC: '#363f52', grout: 'rgba(5,8,15,.6)',
      wallTop: '#4c566c', wallL: '#171d2c', wallR: '#293245', wallEdge: '#070a12', wallHi: '#73809b',
      accent: '#6fe6d8', key: 'dust', fog: 'rgba(110,160,180,.05)', stone: '#4d586c', wood: '#3c2e2a'
    },
    grove: {
      bgA: '#04100d', bgB: '#0b2019', bgC: '#122d22',
      floorA: '#31483c', floorB: '#2b4035', floorC: '#385245', grout: 'rgba(6,18,14,.5)',
      wallTop: '#4b6b58', wallL: '#162c26', wallR: '#294839', wallEdge: '#07130f', wallHi: '#7ba587',
      accent: '#9af0a0', key: 'spore', fog: 'rgba(120,210,160,.07)', stone: '#516c59', wood: '#44352a'
    },
    forge: {
      bgA: '#0c0708', bgB: '#1e1011', bgC: '#321816',
      floorA: '#3a3033', floorB: '#31292c', floorC: '#423539', grout: 'rgba(10,5,6,.65)',
      wallTop: '#503c3b', wallL: '#1b1316', wallR: '#322225', wallEdge: '#080405', wallHi: '#8a6359',
      accent: '#ff9a3c', key: 'ember', fog: 'rgba(255,130,60,.05)', stone: '#43383a', wood: '#3f2a21'
    },
    citadel: {
      bgA: '#060c17', bgB: '#0e1c30', bgC: '#1a3350',
      floorA: '#3e5873', floorB: '#36506a', floorC: '#486482', grout: 'rgba(5,12,22,.55)',
      wallTop: '#8aa9c5', wallL: '#223a57', wallR: '#3f6085', wallEdge: '#08111f', wallHi: '#c9e7fa',
      accent: '#a6ecff', key: 'snow', fog: 'rgba(170,220,255,.07)', stone: '#6d8ead', wood: '#3e4b5e'
    },
    cathedral: {
      bgA: '#07050e', bgB: '#120c22', bgC: '#22143a',
      floorA: '#352c4a', floorB: '#2f2742', floorC: '#3d3254', grout: 'rgba(6,4,12,.62)',
      wallTop: '#4c3d69', wallL: '#171026', wallR: '#2e2249', wallEdge: '#090611', wallHi: '#8e77ba',
      accent: '#e085ff', key: 'wisp', fog: 'rgba(170,110,255,.07)', stone: '#4a3d62', wood: '#2f233e'
    }
  };
  art.theme = (zone) => THEMES[zone.theme] || THEMES.village;

  const SS = 2;
  function spriteCanvas(w, h) {
    const c = document.createElement('canvas'); c.width = w * SS; c.height = h * SS;
    const x = c.getContext('2d'); x.scale(SS, SS); return { c, x };
  }

  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.max(0, Math.min(255, Math.round(r * f))); g = Math.max(0, Math.min(255, Math.round(g * f))); b = Math.max(0, Math.min(255, Math.round(b * f)));
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }
  art.shade = shade;

  function drawDiamond(ctx, cx, cy, hw = 31.3, hh = 15.6) {
    ctx.beginPath(); ctx.moveTo(cx, cy - hh); ctx.lineTo(cx + hw, cy); ctx.lineTo(cx, cy + hh); ctx.lineTo(cx - hw, cy); ctx.closePath();
  }
  art.drawDiamond = drawDiamond;

  /* ── Ściany ─────────────────────────────────────────────── */
  function makeWallSprite(themeName, variant) {
    const T = THEMES[themeName], { c, x: g } = spriteCanvas(72, 82);
    const T0 = 4, R0y = 20, B0y = 36, L0y = 20, yb = 54, bx = 36, hw = 32, hh = 16;
    // shadow at base
    g.save(); g.globalAlpha = 0.35; g.fillStyle = '#000';
    g.beginPath(); g.ellipse(36, 55, 36, 18, 0, 0, Math.PI * 2); g.fill(); g.restore();
    // left face
    let gr = g.createLinearGradient(4, 20, 36, 72); gr.addColorStop(0, shade(T.wallL, 1.18)); gr.addColorStop(1, T.wallL);
    g.fillStyle = gr; g.beginPath(); g.moveTo(4, L0y); g.lineTo(bx, B0y); g.lineTo(bx, B0y + WH); g.lineTo(4, L0y + WH); g.closePath(); g.fill();
    // right face
    gr = g.createLinearGradient(36, 36, 68, 56); gr.addColorStop(0, shade(T.wallR, 1.05)); gr.addColorStop(1, shade(T.wallR, 0.82));
    g.fillStyle = gr; g.beginPath(); g.moveTo(bx, B0y); g.lineTo(68, R0y); g.lineTo(68, R0y + WH); g.lineTo(bx, B0y + WH); g.closePath(); g.fill();
    // top
    gr = g.createLinearGradient(36, 4, 36, 38); gr.addColorStop(0, shade(T.wallTop, 1.16)); gr.addColorStop(1, T.wallTop);
    g.fillStyle = gr; g.beginPath(); g.moveTo(36, T0); g.lineTo(68, R0y); g.lineTo(36, B0y); g.lineTo(4, L0y); g.closePath(); g.fill();
    // bevel edges
    g.strokeStyle = art.rgba(T.wallEdge, 0.85); g.lineWidth = 1.3; g.lineJoin = 'round';
    g.stroke();
    g.beginPath(); g.moveTo(4, L0y); g.lineTo(4, L0y + WH); g.lineTo(36, B0y + WH); g.lineTo(68, R0y + WH); g.lineTo(68, R0y); g.stroke();
    g.beginPath(); g.moveTo(36, B0y); g.lineTo(36, B0y + WH); g.stroke();
    // top highlight
    g.strokeStyle = art.rgba(T.wallHi, 0.34); g.lineWidth = 1.2; g.beginPath(); g.moveTo(36, T0 + 1.2); g.lineTo(66.5, R0y); g.stroke();
    g.strokeStyle = art.rgba('#000000', 0.2); g.lineWidth = 1; g.beginPath(); g.moveTo(5.5, L0y + 1); g.lineTo(36, B0y + 1.2); g.stroke();
    // bricks
    const br = art.hash(variant, 3, 99);
    g.strokeStyle = art.rgba(T.wallEdge, 0.42); g.lineWidth = 0.9;
    for (let i = 1; i < 3; i++) {
      const yl = L0y + WH * (i / 3), yr = R0y + WH * (i / 3), ybrick = B0y + WH * (i / 3);
      g.beginPath(); g.moveTo(4, yl); g.lineTo(36, ybrick); g.lineTo(68, yr); g.stroke();
      const off = (i % 2 ? 0.35 : 0.65) + (br - 0.5) * 0.15;
      g.beginPath(); g.moveTo(4 + 32 * off, yl - 16 * off); g.lineTo(4 + 32 * off, yl - 16 * off + WH / 3); g.stroke();
      g.beginPath(); g.moveTo(36 + 32 * off, ybrick + 16 * off); g.lineTo(36 + 32 * off, ybrick + 16 * off + WH / 3); g.stroke();
    }
    // themed trim
    const pathEdge = (alpha, width, col) => {
      g.strokeStyle = art.rgba(col || T.accent, alpha); g.lineWidth = width; g.beginPath();
      g.moveTo(36, T0); g.lineTo(68, R0y); g.lineTo(68, R0y + WH); g.moveTo(68, R0y + WH); g.stroke();
    };
    if (themeName === 'village') {
      g.fillStyle = art.rgba('#5f8c58', 0.28 + br * 0.3);
      g.beginPath(); g.ellipse(25 + br * 22, 16 + br * 8, 10, 5, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = art.rgba('#7fbf6a', 0.45); g.lineWidth = 1.1;
      for (let i = 0; i < 3; i++) { const vx = 14 + i * 17 + br * 6, vy = 20 + (i % 2) * 9; g.beginPath(); g.moveTo(vx, vy); g.quadraticCurveTo(vx + 3, vy + 8, vx + 5, vy + 13); g.stroke(); }
    } else if (themeName === 'crypt') {
      if (variant % 2 === 0) {
        g.strokeStyle = art.rgba(T.accent, 0.36); g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(15, 38); g.lineTo(24, 47); g.lineTo(21, 58); g.lineTo(31, 64); g.stroke();
        g.beginPath(); g.arc(24, 47, 2.6, 0, Math.PI * 2); g.stroke();
      } else {
        g.fillStyle = art.rgba('#5d7a5e', 0.36); g.beginPath(); g.ellipse(20, 22, 11, 4, -0.3, 0, Math.PI * 2); g.fill();
      }
      if (variant === 3) { pathEdge(0.4, 1.6, T.accent); }
    } else if (themeName === 'grove') {
      for (let i = 0; i < 4; i++) {
        const vx = 8 + i * 17 + br * 4, len = 12 + ((i * 7 + variant * 5) % 14);
        g.strokeStyle = art.rgba(i % 2 ? '#6ea85d' : '#3c6d4d', 0.72); g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(vx, 24 + (i % 2) * 4); g.quadraticCurveTo(vx + 4, 24 + len * 0.5, vx - 1, 24 + len); g.stroke();
        g.fillStyle = '#7fb965'; g.beginPath(); g.ellipse(vx - 1, 24 + len, 2.4, 3.6, 0.4, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = 'rgba(105,160,88,.42)'; g.beginPath(); g.ellipse(36, 19, 26, 8, 0, 0, Math.PI * 2); g.fill();
    } else if (themeName === 'forge') {
      g.strokeStyle = 'rgba(20,12,12,.8)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(14, 34); g.lineTo(24, 48); g.lineTo(19, 62); g.stroke();
      g.strokeStyle = art.rgba('#ff8b32', 0.55 + 0.2 * Math.sin(variant)); g.lineWidth = 1.1;
      g.beginPath(); g.moveTo(15, 35); g.lineTo(23, 47); g.lineTo(20, 57); g.stroke();
      g.fillStyle = 'rgba(255,160,70,.55)';
      for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(44 + i * 8 + br * 3, 49 + i * 9, 1.4, 0, Math.PI * 2); g.fill(); }
    } else if (themeName === 'citadel') {
      g.fillStyle = 'rgba(225,245,255,.55)'; g.beginPath(); g.ellipse(34, 18, 24, 7, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(195,235,255,.8)';
      for (let i = 0; i < 4; i++) { const ix = 8 + i * 16 + br * 5, il = 6 + ((i * 5 + variant * 3) % 9); g.beginPath(); g.moveTo(ix - 2.4, 24 + (i % 2) * 18); g.lineTo(ix + 2.4, 24 + (i % 2) * 18); g.lineTo(ix, 24 + (i % 2) * 18 + il); g.closePath(); g.fill(); }
    } else if (themeName === 'cathedral') {
      g.strokeStyle = art.rgba(T.accent, 0.55); g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(46, 18); g.lineTo(58, 24); g.lineTo(46, 30); g.stroke();
      g.fillStyle = art.rgba(T.accent, 0.75); g.beginPath(); g.arc(50, 24, 1.8, 0, Math.PI * 2); g.fill();
      g.strokeStyle = art.rgba('#ffd166', 0.35); g.lineWidth = 1.3; g.beginPath(); g.moveTo(36, T0 + 1); g.lineTo(67.5, R0y); g.lineTo(67.5, R0y + WH); g.stroke();
    }
    return c;
  }
  art.wallSprites = {};
  art.getWallSprites = function (themeName) {
    if (!art.wallSprites[themeName]) {
      art.wallSprites[themeName] = [0, 1, 2, 3].map(v => makeWallSprite(themeName, v));
    }
    return art.wallSprites[themeName];
  };
  art.drawWall = function (ctx, zone, w, time) {
    const sp = zone.art.wallSprites[w.v % 4];
    ctx.drawImage(sp, w.sx - 36, w.sy - 54, 72, 82);
  };

  function kindAt(zone, x, y) {
    for (const r of zone.data.rooms) if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r.kind;
    return '';
  }

  /* ── Teren (cache) ──────────────────────────────────────── */
  art.prepareZone = function (zone) {
    const T = THEMES[zone.theme], cols = zone.cols, rows = zone.rows, data = zone.data;
    const S = 1.5, ox = rows * 32 + 50, oy = 88;
    const w = (cols + rows) * 32 + 100, h = (cols + rows - 2) * 16 + 186;
    const cv = document.createElement('canvas'); cv.width = Math.ceil(w * S); cv.height = Math.ceil(h * S);
    const g = cv.getContext('2d'); g.scale(S, S);
    const seed = zone.theme.length * 37 + zone.cols;
    const pos = (gx, gy) => ({ x: (gx - gy) * 32 + ox, y: (gx + gy) * 16 + oy });
    const span = cols + rows;

    // floors in painter order
    for (let s = 0; s <= span; s++) {
      for (let gx = 0; gx < cols; gx++) {
        const gy = s - gx;
        if (gy < 0 || gy >= rows || !zone.floor[gy][gx]) continue;
        const { x, y } = pos(gx, gy);
        const h0 = art.hash(gx, gy, seed), h1 = art.hash(gx, gy, seed + 7), h2 = art.hash(gx, gy, seed + 19);
        const kind = kindAt(zone, gx, gy);
        let base = h0 > 0.5 ? T.floorA : T.floorB;
        if (h2 > 0.86) base = T.floorC;
        if (zone.theme === 'village' && (kind === 'smith')) base = h0 > 0.5 ? '#5a4030' : '#513828';
        if (zone.theme === 'village' && kind === 'chapel') base = h0 > 0.5 ? '#58616a' : '#4f5862';
        if (zone.theme === 'village' && kind === 'gate') base = '#3d4a4d';
        drawDiamond(g, x, y, 32, 16); g.fillStyle = base; g.fill();
        // subtle gradient light
        g.fillStyle = art.rgba('#ffffff', 0.025 + h1 * 0.03); g.beginPath(); g.moveTo(x, y - 16); g.lineTo(x + 32, y); g.lineTo(x, y + 16); g.closePath(); g.fill();

        // stone flags / cobbles
        if (zone.theme === 'village' && kind !== 'smith') {
          const col = kind === 'chapel' ? '#6a7680' : '#5b6a67';
          g.strokeStyle = art.rgba(col, 0.5); g.lineWidth = 1;
          drawDiamond(g, x, y, 32 * (0.62 + h1 * 0.2), 16 * (0.62 + h1 * 0.2)); g.stroke();
          g.fillStyle = art.rgba(col, 0.2); g.beginPath(); g.ellipse(x - 11 + h1 * 22, y - 3 + h2 * 6, 5.5, 2.2, 0, 0, Math.PI * 2); g.fill();
          if (h2 > 0.86) { g.fillStyle = 'rgba(100,150,95,.4)'; g.beginPath(); g.ellipse(x + 14, y + 5, 7, 3, 0.3, 0, Math.PI * 2); g.fill(); }
        } else if (zone.theme === 'village' && kind === 'smith') {
          g.strokeStyle = 'rgba(30,18,12,.5)'; g.lineWidth = 1;
          for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x - 24 + i * 13 + (h1 > .5 ? 5 : 0), y - 12 + i * 6.5 + 6); g.lineTo(x + 8 + i * 13, y + 4 + i * 6.5 + 6); g.stroke(); }
        } else if (zone.theme === 'crypt') {
          g.strokeStyle = 'rgba(8,11,20,.55)'; g.lineWidth = 1;
          drawDiamond(g, x, y, 23 + h1 * 5, 11.5 + h1 * 2.5); g.stroke();
          g.strokeStyle = 'rgba(120,140,175,.18)'; g.lineWidth = 0.8; drawDiamond(g, x, y, 30, 15); g.stroke();
          if (h1 > 0.6) { g.strokeStyle = 'rgba(8,10,18,.6)'; g.beginPath(); g.moveTo(x - 16 + h2 * 8, y - 6); g.lineTo(x - 4 + h2 * 8, y - 1); g.lineTo(x + 3 + h2 * 6, y + 5); g.stroke(); }
          if (h2 > 0.94) { g.fillStyle = art.rgba(T.accent, 0.35); g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill(); g.strokeStyle = art.rgba(T.accent, 0.4); g.lineWidth = 0.8; drawDiamond(g, x, y, 12, 6); g.stroke(); }
          if (h2 < 0.05) { g.fillStyle = 'rgba(150,150,140,.35)'; g.beginPath(); g.ellipse(x + 7, y + 2, 4, 2, 0.4, 0, Math.PI * 2); g.fill(); }
        } else if (zone.theme === 'grove') {
          g.strokeStyle = 'rgba(8,20,15,.4)'; g.lineWidth = 1; drawDiamond(g, x, y, 24 + h1 * 4, 12 + h1 * 2); g.stroke();
          const grassy = kind === 'glade' || kind === 'entry' || kind === 'shrine';
          if (grassy && h1 > 0.25) {
            g.strokeStyle = art.rgba('#82b86e', 0.4 + h2 * 0.25); g.lineWidth = 1.2;
            for (let i = 0; i < 3; i++) { const tx = x - 14 + (i * 11 + h0 * 10), ty = y - 3 + (i % 2) * 6; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + 2, ty - 5, tx + 4, ty - 8); g.stroke(); }
          }
          if (kind === 'archive' || kind === 'boss' || h2 > 0.9) {
            g.fillStyle = art.rgba('#2d7f7e', 0.3); drawDiamond(g, x, y, 28, 14); g.fill();
            g.strokeStyle = art.rgba('#9de6d2', 0.25); g.lineWidth = 1; g.beginPath(); g.ellipse(x - 4, y + 1, 11 * h1 + 4, 4, 0, 0, Math.PI * 2); g.stroke();
          }
          if (h2 > 0.8) { g.fillStyle = 'rgba(150,190,110,.3)'; g.beginPath(); g.ellipse(x + 10, y - 2, 6, 3, 0, 0, Math.PI * 2); g.fill(); }
        } else if (zone.theme === 'forge') {
          g.strokeStyle = 'rgba(10,6,7,.6)'; g.lineWidth = 1; drawDiamond(g, x, y, 24 + h1 * 4, 12 + h1 * 2); g.stroke();
          if (h1 > 0.72) {
            g.strokeStyle = art.rgba('#ff8f3c', 0.35 + h2 * 0.35); g.lineWidth = 1.3;
            g.beginPath(); g.moveTo(x - 16, y - 2 + h2 * 5); g.lineTo(x - 5, y + 1); g.lineTo(x + 1, y + 5); g.lineTo(x + 13, y + 2 + h0 * 4); g.stroke();
            g.strokeStyle = art.rgba('#ffd27a', 0.32); g.lineWidth = 0.7; g.beginPath(); g.moveTo(x - 14, y - 1 + h2 * 5); g.lineTo(x - 5, y + 2); g.stroke();
          }
          if (h2 > 0.88) { g.fillStyle = 'rgba(255,150,60,.35)'; g.beginPath(); g.arc(x + 9, y - 3, 2.2, 0, Math.PI * 2); g.fill(); }
        } else if (zone.theme === 'citadel') {
          g.strokeStyle = 'rgba(215,245,255,.22)'; g.lineWidth = 1; drawDiamond(g, x, y, 28, 14); g.stroke();
          if (h1 > 0.5) {
            g.strokeStyle = 'rgba(225,248,255,.34)'; g.lineWidth = 0.9;
            g.beginPath(); g.moveTo(x - 18 + h2 * 10, y - 4); g.lineTo(x - 6 + h2 * 8, y - 1); g.lineTo(x, y + 4); g.lineTo(x + 10 + h2 * 5, y + 2); g.stroke();
          }
          if (h2 > 0.8) {
            g.fillStyle = 'rgba(230,248,255,.16)'; g.beginPath(); g.ellipse(x + 5 - h1 * 10, y + 2, 11, 4, -0.2, 0, Math.PI * 2); g.fill();
            g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x - 8 + h1 * 16, y - 3, 1.2, 0, Math.PI * 2); g.fill();
          }
        } else if (zone.theme === 'cathedral') {
          g.strokeStyle = 'rgba(8,5,14,.55)'; g.lineWidth = 1; drawDiamond(g, x, y, 25 + h1 * 4, 12.5 + h1 * 2); g.stroke();
          if (h1 > 0.55) {
            g.strokeStyle = art.rgba('#ffd166', 0.2 + h2 * 0.2); g.lineWidth = 1;
            drawDiamond(g, x, y, 16, 8); g.stroke();
            g.fillStyle = art.rgba('#ffd166', 0.3); g.beginPath(); g.arc(x, y, 1.5, 0, Math.PI * 2); g.fill();
          }
          if (h2 > 0.9) { g.fillStyle = art.rgba(T.accent, 0.25); g.beginPath(); g.arc(x + 8, y, 4, 0, Math.PI * 2); g.fill(); }
        }
        // grout edge
        g.strokeStyle = T.grout; g.lineWidth = 1.2; drawDiamond(g, x, y, 32, 16); g.stroke();
      }
    }

    // carpets / rune circles (after all floors)
    const cy = (data.bossSpawn || zone.spawn);
    for (const r of data.rooms) {
      if (r.kind === 'boss' && data.id !== 'hub') {
        const c = pos(r.x + (r.w - 1) / 2, r.y + (r.h - 1) / 2);
        g.save(); g.translate(c.x, c.y);
        const R = 118;
        g.strokeStyle = art.rgba(T.accent, 0.4); g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, R, R / 2, 0, 0, Math.PI * 2); g.stroke();
        g.strokeStyle = art.rgba(T.accent, 0.26); g.lineWidth = 1.2; g.beginPath(); g.ellipse(0, 0, R - 15, (R - 15) / 2, 0, 0, Math.PI * 2); g.stroke();
        g.strokeStyle = art.rgba(T.accent, 0.2); g.beginPath(); g.ellipse(0, 0, R + 16, (R + 16) / 2, 0, 0, Math.PI * 2); g.stroke();
        for (let i = 0; i < 12; i++) {
          const a = i / 12 * Math.PI * 2, px = Math.cos(a) * (R - 8), py = Math.sin(a) * (R - 8) / 2;
          g.save(); g.translate(px, py); g.rotate(a);
          g.strokeStyle = art.rgba(T.accent, 0.45); g.lineWidth = 1.3;
          g.beginPath(); g.moveTo(-4, -3); g.lineTo(4, 0); g.lineTo(-4, 3); g.stroke(); g.restore();
        }
        g.strokeStyle = art.rgba(T.accent, 0.32); g.lineWidth = 1.4;
        for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 34, Math.sin(a) * 17); g.lineTo(Math.cos(a + 2.094) * 34, Math.sin(a + 2.094) * 17); g.stroke(); }
        g.restore();
      }
      if (data.id === 'hub' && r.kind === 'square') {
        const c = pos(r.x + (r.w - 1) / 2, r.y + (r.h - 1) / 2);
        g.save(); g.translate(c.x, c.y); g.strokeStyle = 'rgba(220,190,130,.14)'; g.lineWidth = 2;
        for (const rr of [60, 100, 150]) { g.beginPath(); g.ellipse(0, 0, rr, rr / 2, 0, 0, Math.PI * 2); g.stroke(); }
        g.restore();
      }
    }
    if (zone.theme === 'village' && data.id === 'hub') {
      // path glow stones toward portal
      const gate = data.rooms.find(r => r.id === 'gate');
      if (gate) {
        const x1 = gate.x + 3, x2 = 12;
        for (let yy = 14; yy <= 24; yy++) {
          const p = pos(19, yy); g.fillStyle = 'rgba(255,190,100,.055)'; g.beginPath(); g.ellipse(p.x, p.y, 36, 14, 0, 0, Math.PI * 2); g.fill();
        }
      }
    }

    // wall ground shadows
    for (const wl of zone.walls) {
      const p = pos(wl.x + 0.28, wl.y + 0.28);
      g.fillStyle = 'rgba(0,0,0,.20)'; drawDiamond(g, p.x, p.y, 34, 17); g.fill();
    }

    zone.art = {
      bg: cv, ox, oy, bgLW: w, bgLH: h,
      wallSprites: art.getWallSprites(zone.theme),
      animTiles: []
    };
    // collect glowing tiles for subtle pulse
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      if (!zone.floor[y][x]) continue;
      const h = art.hash(x, y, seed + 33);
      if ((zone.theme === 'forge' && h > 0.86) || (zone.theme === 'crypt' && h > 0.96) || (zone.theme === 'cathedral' && h > 0.94)) zone.art.animTiles.push({ x, y, k: h });
    }
  };

  art.drawWorldBase = function (ctx, zone, cam, W, H) {
    const T = THEMES[zone.theme];
    const gr = ctx.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, T.bgA); gr.addColorStop(0.55, T.bgB); gr.addColorStop(1, T.bgC);
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    const a = zone.art;
    ctx.drawImage(a.bg, -a.ox, -a.oy, a.bgLW, a.bgLH);
    // pulsing floor glows
    if (a.animTiles.length) {
      const t = cam.time || 0;
      for (const cell of a.animTiles) {
        const p = art.iso(cell.x, cell.y); const pulse = 0.10 + 0.09 * Math.sin(t * 2 + cell.k * 20);
        drawDiamond(ctx, p.x, p.y, 24, 12);
        ctx.fillStyle = zone.theme === 'crypt' ? `rgba(90,225,215,${pulse * 0.6})` : zone.theme === 'cathedral' ? `rgba(224,120,255,${pulse * 0.6})` : `rgba(255,130,40,${pulse})`;
        ctx.fill();
      }
    }
  };

  /* ── Rysowanie postaci / efektów: wspólne ───────────────── */
  art.shadow = function (ctx, wx, wy, rx, ry, a = 0.38) {
    ctx.save(); ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.beginPath(); ctx.ellipse(wx, wy + 2, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  };
  art.roundRect = function (ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };
  art.glow = function (ctx, x, y, r, color, alpha = 0.5, dest) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, art.rgba(color, alpha)); g.addColorStop(0.45, art.rgba(color, alpha * 0.35)); g.addColorStop(1, art.rgba(color, 0));
    ctx.save(); if (dest) ctx.globalCompositeOperation = dest; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  };
  art.groundCircle = function (ctx, gx, gy, r) {
    const p = art.iso(gx, gy); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(1, 0.5); ctx.beginPath(); ctx.arc(0, 0, r * 45.25, 0, Math.PI * 2); ctx.restore();
  };

  /* ── Światła ────────────────────────────────────────────── */
  art.drawLights = function (ctx, lights) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const l of lights) {
      const g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
      g.addColorStop(0, art.rgba(l.c, l.i)); g.addColorStop(0.4, art.rgba(l.c, l.i * 0.32)); g.addColorStop(1, art.rgba(l.c, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  /* ── Pogoda / cząsteczki ekranu ─────────────────────────── */
  art.drawWeather = function (ctx, W, H, themeName, time) {
    const T = THEMES[themeName] || THEMES.village, kind = T.key;
    const Q = W < 700 ? 26 : 46;
    ctx.save();
    for (let i = 0; i < Q; i++) {
      const s1 = art.hash(i, 1, 3), s2 = art.hash(i, 2, 5), s3 = art.hash(i, 3, 7);
      let x, y, a, s;
      if (kind === 'snow') {
        x = (s1 * W + time * (12 + s2 * 22)) % (W + 40) - 20; y = (s2 * H + time * (26 + s3 * 40)) % (H + 20) - 10;
        a = 0.25 + 0.45 * Math.abs(Math.sin(time * 0.8 + i)); s = 1 + s3 * 2.3;
        ctx.fillStyle = `rgba(225,245,255,${a})`; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
      } else if (kind === 'ember') {
        x = (s1 * W + Math.sin(time * 0.5 + i) * 50 + time * (8 + s2 * 14)) % (W + 40) - 20; y = H - ((s2 * H + time * (30 + s3 * 55)) % (H + 40)) + 20;
        a = 0.25 + 0.6 * Math.abs(Math.sin(time * 2 + i * 1.7)); s = 1 + s3 * 2.2;
        ctx.fillStyle = `rgba(255,${140 + Math.floor(s1 * 70)},60,${a})`; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(255,130,50,${a * 0.25})`; ctx.beginPath(); ctx.arc(x, y, s * 3.2, 0, Math.PI * 2); ctx.fill();
      } else if (kind === 'spore') {
        x = (s1 * W + Math.sin(time * 0.3 + i * 1.3) * 60) % W; y = (s2 * H + Math.cos(time * 0.25 + i) * 40 + time * 5) % H;
        a = 0.15 + 0.55 * Math.abs(Math.sin(time * 0.9 + i * 2.1)); s = 1 + s3 * 2.4;
        ctx.fillStyle = `rgba(${150 + Math.floor(s1 * 60)},255,${150 + Math.floor(s2 * 70)},${a})`; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(150,255,170,${a * 0.16})`; ctx.beginPath(); ctx.arc(x, y, s * 4, 0, Math.PI * 2); ctx.fill();
      } else if (kind === 'wisp') {
        x = (s1 * W + Math.sin(time * 0.24 + i * 1.7) * 80) % W; y = (s2 * H + Math.cos(time * 0.2 + i) * 50 - time * 8 + H) % H;
        a = 0.1 + 0.5 * Math.abs(Math.sin(time * 0.8 + i * 1.9)); s = 1 + s3 * 2.6;
        ctx.fillStyle = `rgba(${180 + Math.floor(s1 * 50)},120,255,${a})`; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(170,100,255,${a * 0.2})`; ctx.beginPath(); ctx.arc(x, y, s * 4.5, 0, Math.PI * 2); ctx.fill();
      } else if (kind === 'firefly') {
        x = (s1 * W + Math.sin(time * 0.45 + i * 2.2) * 70 + W) % W; y = (s2 * H + Math.cos(time * 0.35 + i * 1.4) * 40 + H) % H;
        a = 0.08 + 0.5 * Math.pow(Math.abs(Math.sin(time * 1.1 + i * 2.4)), 2); s = 1.2 + s3 * 1.8;
        ctx.fillStyle = `rgba(255,215,130,${a})`; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(255,200,100,${a * 0.2})`; ctx.beginPath(); ctx.arc(x, y, s * 4, 0, Math.PI * 2); ctx.fill();
      } else {
        x = (s1 * W + time * (5 + s2 * 8)) % (W + 20) - 10; y = (s2 * H + Math.sin(time * 0.4 + i) * 20) % (H + 20) - 10;
        a = 0.08 + 0.2 * Math.abs(Math.sin(time * 0.7 + i)); s = 0.8 + s3 * 1.5;
        ctx.fillStyle = `rgba(180,220,230,${a})`; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  };

  /* ── Tło ekranu tytułowego ──────────────────────────────── */
  art.drawTitleBackdrop = function (ctx, W, H, time) {
    const horizon = H * 0.66;
    // sky
    let g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#04060e'); g.addColorStop(0.42, '#0d1024'); g.addColorStop(0.68, '#2a1836'); g.addColorStop(0.82, '#5a2a3c'); g.addColorStop(1, '#0a0a12');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // stars
    for (let i = 0; i < 130; i++) {
      const sx = art.hash(i, 11, 2) * W, sy = art.hash(i, 12, 4) * horizon * 0.9, ss = art.hash(i, 13, 6);
      const tw = 0.25 + 0.65 * Math.abs(Math.sin(time * (0.4 + ss) + i));
      ctx.fillStyle = `rgba(230,225,255,${tw * 0.7})`; ctx.beginPath(); ctx.arc(sx, sy, 0.6 + ss * 1.2, 0, Math.PI * 2); ctx.fill();
    }
    // eclipse moon
    const mx = W * (W < 700 ? 0.72 : 0.73), my = H * (W < 700 ? 0.24 : 0.33), mr = Math.min(W, H) * (W < 700 ? 0.16 : 0.15);
    art.glow(ctx, mx, my, mr * 3.2, '#ffcf87', 0.2, 'screen');
    let mg = ctx.createRadialGradient(mx - mr * 0.25, my - mr * 0.25, mr * 0.1, mx, my, mr);
    mg.addColorStop(0, '#fff2cf'); mg.addColorStop(0.55, '#e8b86c'); mg.addColorStop(1, '#a7623a');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    // eclipse bite (dark crown-like crescent)
    ctx.save(); ctx.globalCompositeOperation = 'source-over';
    const eg = ctx.createRadialGradient(mx + mr * 0.45, my + mr * 0.15, mr * 0.2, mx + mr * 0.28, my + mr * 0.08, mr * 1.05);
    eg.addColorStop(0, 'rgba(10,10,24,1)'); eg.addColorStop(0.8, 'rgba(14,12,30,.97)'); eg.addColorStop(1, 'rgba(30,18,44,0)');
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(mx + mr * 0.3, my + mr * 0.08, mr * 0.93, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // crown silhouette across the eclipse
    ctx.save(); ctx.translate(mx, my - mr * 0.05); ctx.fillStyle = 'rgba(6,6,14,.92)';
    ctx.beginPath(); ctx.moveTo(-mr * 1.15, -mr * 0.42); ctx.lineTo(-mr * 0.95, -mr * 0.92); ctx.lineTo(-mr * 0.62, -mr * 0.62); ctx.lineTo(-mr * 0.38, -mr * 1.24); ctx.lineTo(-mr * 0.1, -mr * 0.7); ctx.lineTo(mr * 0.16, -mr * 1.34); ctx.lineTo(mr * 0.44, -mr * 0.68); ctx.lineTo(mr * 0.76, -mr * 1.1); ctx.lineTo(mr * 0.96, -mr * 0.55); ctx.lineTo(mr * 1.2, -mr * 0.86); ctx.lineTo(mr * 1.2, -mr * 0.28); ctx.lineTo(-mr * 1.15, -mr * 0.28); ctx.closePath(); ctx.fill();
    ctx.fillStyle = art.rgba('#ff6bcb', 0.8); for (const cx of [-0.94, 0.16, 0.9]) { ctx.beginPath(); ctx.arc(mr * cx, -mr * 0.46, mr * 0.045, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();

    // distant mountains
    const drawRidge = (base, amp, color, seed, offset = 0) => {
      ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 18) {
        const n = Math.sin((x + offset) * 0.006 + seed) * amp + Math.sin((x + offset) * 0.017 + seed * 2) * amp * 0.45 + Math.sin((x + offset) * 0.041 + seed * 3) * amp * 0.15;
        const y = base - Math.abs(n) * 0.9 - amp * 0.4;
        x === 0 ? ctx.lineTo(0, y) : ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = color; ctx.fill();
    };
    drawRidge(horizon + H * 0.05, H * 0.1, '#1a1630', 1.2, 0);
    drawRidge(horizon + H * 0.11, H * 0.075, '#120f24', 2.8, 120);

    // castle on cliff (right)
    const cx = W < 700 ? W * 0.62 : W * 0.75, cy = horizon + H * 0.035, sc = Math.min(W, H) / 900;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc * 1.15, sc * 1.15);
    // cliff
    ctx.fillStyle = '#080811'; ctx.beginPath(); ctx.moveTo(-360, 130); ctx.lineTo(-250, 52); ctx.lineTo(-140, 22); ctx.lineTo(-20, 4); ctx.lineTo(120, 10); ctx.lineTo(260, 46); ctx.lineTo(430, 140); ctx.lineTo(430, 300); ctx.lineTo(-360, 300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(86,52,90,.25)'; ctx.beginPath(); ctx.moveTo(-250, 52); ctx.lineTo(-140, 22); ctx.lineTo(-20, 4); ctx.lineTo(120, 10); ctx.lineTo(60, 44); ctx.lineTo(-100, 54); ctx.closePath(); ctx.fill();
    // castle silhouette
    ctx.fillStyle = '#07070f';
    const towers = [[-175, 30, 44, 150, 34], [-112, 46, 70, 208, 58], [-30, 40, 84, 168, 64], [70, 52, 50, 248, 40], [130, 30, 42, 180, 36], [176, 44, 34, 128, 28], [-238, 20, 30, 104, 26]];
    // main keep wall
    ctx.fillRect(-150, -92, 330, 114);
    for (const [tx, ty, tw, th, roof] of towers) {
      ctx.fillRect(tx - tw / 2, ty - th, tw, th);
      ctx.beginPath(); ctx.moveTo(tx - tw / 2 - 8, ty - th); ctx.lineTo(tx, ty - th - roof); ctx.lineTo(tx + tw / 2 + 8, ty - th); ctx.closePath(); ctx.fill();
      // battlements / details
      for (let k = 0; k < 3; k++) ctx.fillRect(tx - tw / 2 + 3 + k * (tw / 3), ty - th - 6, 5, 8);
    }
    // spires
    ctx.beginPath(); ctx.moveTo(-112, -166); ctx.lineTo(-112, -238); ctx.moveTo(-112, -238); ctx.lineTo(-120, -200); ctx.moveTo(-112, -238); ctx.lineTo(-104, -200); ctx.strokeStyle = '#07070f'; ctx.lineWidth = 3; ctx.stroke();
    // windows warm
    const wins = [[-112, -100], [-112, -60], [-30, -50], [-30, -90], [70, -110], [70, -60], [70, -150], [130, -80], [176, -50], [-175, -30], [15, -30], [-80, -20]];
    for (const [wx, wy] of wins) {
      const fl = 0.55 + 0.35 * Math.sin(time * 2.2 + wx);
      ctx.fillStyle = `rgba(255,180,90,${fl})`; ctx.fillRect(wx - 3, wy, 6, 10);
      art.glow(ctx, wx, wy + 5, 22, '#ffab55', 0.16, 'lighter');
    }
    // magenta glow above keep
    art.glow(ctx, 30, -195, 100, '#d05cff', 0.16, 'screen');
    ctx.restore();

    // fog bands
    for (let i = 0; i < 4; i++) {
      const fy = horizon + i * H * 0.075, off = (time * (8 + i * 3) + i * 300) % (W + 400) - 200;
      const fg = ctx.createRadialGradient(off, fy, 10, off, fy, W * 0.42);
      fg.addColorStop(0, `rgba(150,120,170,${0.075 - i * 0.012})`); fg.addColorStop(1, 'rgba(150,120,170,0)');
      ctx.fillStyle = fg; ctx.fillRect(0, fy - 80, W + 500, 170);
    }

    // foreground cliff & lone hero
    ctx.fillStyle = '#05050b'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, H * 0.82); ctx.quadraticCurveTo(W * 0.18, H * 0.79, W * 0.32, H * 0.86); ctx.quadraticCurveTo(W * 0.48, H * 0.93, W * 0.62, H); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(44,32,62,.5)'; ctx.beginPath(); ctx.moveTo(0, H * 0.82); ctx.quadraticCurveTo(W * 0.18, H * 0.79, W * 0.32, H * 0.86); ctx.quadraticCurveTo(W * 0.22, H * 0.87, W * 0.1, H * 0.86); ctx.lineTo(0, H * 0.87); ctx.closePath(); ctx.fill();

    const hx = W < 700 ? W * 0.2 : W * 0.22, hy = H * 0.905, hs = Math.min(W, H) / 780;
    ctx.save(); ctx.translate(hx, hy); ctx.scale(hs, hs);
    // cape
    ctx.fillStyle = '#121a2b'; ctx.beginPath(); ctx.moveTo(-12, -84); ctx.quadraticCurveTo(-58, -52, -50 + Math.sin(time * 1.6) * 7, 2); ctx.lineTo(12, 0); ctx.lineTo(20, -68); ctx.closePath(); ctx.fill();
    // legs
    ctx.fillStyle = '#0c111d'; art.roundRect(ctx, -14, -40, 13, 42, 5); ctx.fill(); art.roundRect(ctx, 3, -40, 13, 42, 5); ctx.fill();
    // torso
    const tg = ctx.createLinearGradient(-24, -90, 24, -35); tg.addColorStop(0, '#2b3a54'); tg.addColorStop(1, '#131c2e');
    ctx.fillStyle = tg; art.roundRect(ctx, -22, -86, 44, 52, 12); ctx.fill();
    ctx.fillStyle = '#c9a159'; ctx.fillRect(-22, -44, 44, 4);
    ctx.strokeStyle = '#d8b46a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-20, -78); ctx.lineTo(20, -78); ctx.stroke();
    // shoulder pads
    ctx.fillStyle = '#3a4c6b'; ctx.beginPath(); ctx.ellipse(-24, -80, 12, 9, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(24, -80, 12, 9, 0.4, 0, Math.PI * 2); ctx.fill();
    // head + hair
    ctx.fillStyle = '#d6a67e'; ctx.beginPath(); ctx.arc(0, -102, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1b1720'; ctx.beginPath(); ctx.arc(0, -107, 15, Math.PI * 1.02, Math.PI * 1.98); ctx.lineTo(13, -100); ctx.quadraticCurveTo(4, -108, -13, -99); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(7, -101, 2.2, 1.4, 0, 0, Math.PI * 2); ctx.fill();
    // sword arm & glowing sword
    ctx.strokeStyle = '#23324b'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(26, -78); ctx.lineTo(42, -46); ctx.stroke();
    ctx.save(); ctx.translate(42, -46); ctx.rotate(0.32 + Math.sin(time * 1.2) * 0.02);
    ctx.strokeStyle = '#c9a159'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.stroke();
    const sg = ctx.createLinearGradient(0, 0, 0, -100); sg.addColorStop(0, '#fff6d0'); sg.addColorStop(0.5, '#ffcf7c'); sg.addColorStop(1, '#ff9c4a');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(-5, -2); ctx.lineTo(5, -2); ctx.lineTo(4, -94); ctx.lineTo(0, -106); ctx.lineTo(-4, -94); ctx.closePath(); ctx.fill();
    art.glow(ctx, 0, -60, 46, '#ffb95e', 0.25, 'lighter');
    ctx.restore(); ctx.restore();

    // lumen wisp near hero
    const lx = hx + 74 * hs, ly = hy - 140 * hs + Math.sin(time * 1.8) * 8 * hs;
    art.glow(ctx, lx, ly, 46 * hs, '#7ee8e0', 0.35, 'lighter');
    ctx.fillStyle = '#ecfffb'; ctx.beginPath(); ctx.arc(lx, ly, 6 * hs, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7ee8e0'; ctx.beginPath(); ctx.moveTo(lx, ly - 17 * hs); ctx.quadraticCurveTo(lx + 8 * hs, ly - 6 * hs, lx, ly); ctx.quadraticCurveTo(lx - 8 * hs, ly - 6 * hs, lx, ly - 17 * hs); ctx.fill();

    // floating embers
    for (let i = 0; i < 36; i++) {
      const s1 = art.hash(i, 21, 4), s2 = art.hash(i, 22, 9);
      const ex = (s1 * W + Math.sin(time * 0.6 + i) * 40 + time * 12) % (W + 20) - 10;
      const ey = H - ((s2 * H * 0.85 + time * (18 + s1 * 40)) % (H * 0.9));
      const a = (0.2 + 0.6 * Math.abs(Math.sin(time * 1.8 + i * 1.3))) * (ey / H * 0.5 + 0.5);
      ctx.fillStyle = `rgba(255,${160 + Math.floor(s1 * 60)},90,${a})`; ctx.beginPath(); ctx.arc(ex, ey, 1 + s2 * 2, 0, Math.PI * 2); ctx.fill();
    }
    // left readability scrim + vignette
    g = ctx.createLinearGradient(0, 0, W * 0.62, 0); g.addColorStop(0, 'rgba(4,5,11,.86)'); g.addColorStop(0.55, 'rgba(4,5,11,.45)'); g.addColorStop(1, 'rgba(4,5,11,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.78);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.72)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  };
})();
