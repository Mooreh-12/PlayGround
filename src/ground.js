// Paints each region's terrain onto an offscreen canvas (cached per visit).
import { TAU, poly } from './art-common.js?v=20261228-1';
import { MAPS } from './data-world.js?v=20261228-1';

export const GS = 1.25;
// The terrain canvas is uploaded as a single GPU texture. Many mobile GPUs cap
// textures at 2048px; a 2750px-wide map silently fails to draw there, leaving
// the black canvas backdrop visible behind NPCs and trees. Keep the cached
// terrain within that limit (scaling down only when the map is larger).
const MAX_GROUND_DIM = 2048;

export function groundScale(map) {
  return Math.min(GS, MAX_GROUND_DIM / Math.max(map.size[0], map.size[1]));
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function smoothPath(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last[0], last[1]);
}

function drawPaths(ctx, map, cols) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const pts of map.paths) {
    smoothPath(ctx, pts); ctx.strokeStyle = cols.edge; ctx.lineWidth = cols.w + 13; ctx.stroke();
    smoothPath(ctx, pts); ctx.strokeStyle = cols.main; ctx.lineWidth = cols.w; ctx.stroke();
    if (cols.center) { smoothPath(ctx, pts); ctx.strokeStyle = cols.center; ctx.lineWidth = cols.w * 0.42; ctx.setLineDash(cols.dash || []); ctx.stroke(); ctx.setLineDash([]); }
  }
}

function blob(ctx, x, y, rx, ry, fill) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = fill; ctx.fill();
}

function coastY(x, base, a1 = 34, f1 = 170, a2 = 14, f2 = 57) {
  return base + a1 * Math.sin(x / f1) + a2 * Math.sin(x / f2 + 1.3);
}

// ── Złotobrzeg ────────────────────────────────────────────────────
function groundMeadow(ctx, map, rng) {
  const W = map.size[0], H = map.size[1];
  const bg = ctx.createLinearGradient(0, 0, W * 0.5, H);
  bg.addColorStop(0, '#8faa52'); bg.addColorStop(0.45, '#73994a'); bg.addColorStop(1, '#4e7c3e');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // painterly grass patches
  const patch = ['#a8b657', '#6a9442', '#91ad4f', '#5a853b', '#c4b65c', '#7da450'];
  for (let i = 0; i < 110; i++) {
    ctx.globalAlpha = 0.1 + rng() * 0.16;
    blob(ctx, rng() * W, rng() * H, 60 + rng() * 190, 28 + rng() * 90, patch[Math.floor(rng() * patch.length)]);
  }
  ctx.globalAlpha = 1;
  // sunlit patches
  for (let i = 0; i < 18; i++) {
    ctx.globalAlpha = 0.08; blob(ctx, rng() * W, rng() * H, 140 + rng() * 160, 60 + rng() * 70, '#ffe58a');
  }
  ctx.globalAlpha = 1;
  // grass tufts
  for (let i = 0; i < 760; i++) {
    const x = 40 + rng() * (W - 80), y = 40 + rng() * (H - 80);
    const c = ['#3f6c32', '#4c7c38', '#8eaa4c', '#5f8c3c'][Math.floor(rng() * 4)];
    ctx.strokeStyle = c; ctx.globalAlpha = 0.4 + rng() * 0.3; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
    for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(x + k * 2, y); ctx.lineTo(x + k * 4 + (rng() - 0.5) * 3, y - 6 - rng() * 4); ctx.stroke(); }
  }
  ctx.globalAlpha = 1;
  // wheat fields
  const wheatZones = [{ x: 432, y: 588, r: 160 }, { x: 1660, y: 420, r: 120 }, { x: 1950, y: 760, r: 100 }];
  for (const wz of wheatZones) {
    const g = ctx.createRadialGradient(wz.x, wz.y, 10, wz.x, wz.y, wz.r);
    g.addColorStop(0, 'rgba(176,140,62,.5)'); g.addColorStop(0.75, 'rgba(160,128,60,.32)'); g.addColorStop(1, 'rgba(160,128,60,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(wz.x, wz.y, wz.r * 1.12, wz.r * 0.86, 0, 0, TAU); ctx.fill();
    const n = Math.floor(wz.r * wz.r * 0.11);
    for (let i = 0; i < n; i++) {
      const a = rng() * TAU, d = Math.sqrt(rng()) * wz.r;
      const x = wz.x + Math.cos(a) * d * 1.08, y = wz.y + Math.sin(a) * d * 0.85;
      const h = 11 + rng() * 13, lean = (rng() - 0.5) * 6;
      ctx.strokeStyle = rng() < 0.45 ? '#c7a044' : rng() < 0.7 ? '#e2c067' : '#9c7b32';
      ctx.globalAlpha = 0.62 + rng() * 0.3; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + lean * 0.4, y - h * 0.6, x + lean, y - h); ctx.stroke();
      ctx.fillStyle = rng() < 0.5 ? '#f2d67e' : '#d8b254'; ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.ellipse(x + lean, y - h, 2.4, 4.6, lean * 0.06, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  // flowers
  const flowerCols = ['#fff5dc', '#ffe27a', '#ff9f8c', '#c9b3ff', '#ffffff'];
  for (let i = 0; i < 420; i++) {
    const x = 40 + rng() * (W - 80), y = 40 + rng() * (H - 80);
    const c = flowerCols[Math.floor(rng() * flowerCols.length)];
    ctx.fillStyle = c; ctx.globalAlpha = 0.75;
    ctx.beginPath(); ctx.arc(x, y, 1.6 + rng() * 1.3, 0, TAU); ctx.fill();
    if (rng() < 0.3) { ctx.fillStyle = '#f1b63c'; ctx.beginPath(); ctx.arc(x, y, 1, 0, TAU); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  // paths
  drawPaths(ctx, map, { edge: 'rgba(94,74,45,.55)', w: 38, main: '#c7aa70', center: '#e0c58b', dash: [16, 24] });
  for (let i = 0; i < 260; i++) {
    const path = map.paths[Math.floor(rng() * map.paths.length)];
    const seg = Math.floor(rng() * (path.length - 1)), t = rng();
    const x = path[seg][0] + (path[seg + 1][0] - path[seg][0]) * t + (rng() - 0.5) * 44;
    const y = path[seg][1] + (path[seg + 1][1] - path[seg][1]) * t + (rng() - 0.5) * 44;
    blob(ctx, x, y, 2 + rng() * 5, 1.5 + rng() * 3, rng() < 0.5 ? 'rgba(255,238,200,.35)' : 'rgba(90,68,42,.32)');
  }
  // cobblestone plaza
  const hx = 782, hy = 818;
  ctx.save();
  ctx.fillStyle = 'rgba(60,48,30,.28)'; ctx.beginPath(); ctx.ellipse(hx + 4, hy + 9, 232, 158, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#b6a183'; ctx.beginPath(); ctx.ellipse(hx, hy, 226, 152, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#c9b596'; ctx.beginPath(); ctx.ellipse(hx, hy - 3, 208, 138, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(106,86,58,.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(hx, hy, 226, 152, 0, 0, TAU); ctx.stroke();
  // cobbles in concentric rings
  const stoneCols = ['#d6c4a6', '#b8a385', '#c4ae8e', '#a8947a', '#e0cfb2'];
  for (let ring = 1; ring <= 9; ring++) {
    const rr = ring / 9.3, count = Math.floor(8 + ring * 5.2);
    for (let k = 0; k < count; k++) {
      const a = (k / count) * TAU + ring * 0.37 + (rng() - 0.5) * 0.06;
      const px = hx + Math.cos(a) * rr * 208 + (rng() - 0.5) * 8, py = hy - 3 + Math.sin(a) * rr * 138 + (rng() - 0.5) * 6;
      ctx.fillStyle = stoneCols[Math.floor(rng() * stoneCols.length)];
      ctx.strokeStyle = 'rgba(86,68,46,.5)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(px, py, 12 + rng() * 4, 7 + rng() * 2.5, a * 0.2, 0, TAU); ctx.fill(); ctx.stroke();
    }
  }
  // central inlaid ring
  ctx.strokeStyle = 'rgba(233,187,99,.75)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(hx, hy, 156, 100, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(90,64,34,.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(hx, hy, 146, 92, 0, 0, TAU); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12;
    blob(ctx, hx + Math.cos(a) * 156, hy + Math.sin(a) * 100, 4.2, 3.2, i % 2 ? '#f3cf82' : '#7fd3c0');
  }
  ctx.restore();
  // small stone well pad (prop sits here)
  blob(ctx, 1000, 858, 48, 30, 'rgba(176,158,130,.85)');
  // lake (blocked ellipse center 320,1140 rx 195 ry 115)
  ctx.save();
  blob(ctx, 320, 1140, 212, 130, 'rgba(214,192,138,.65)');
  ctx.beginPath(); ctx.ellipse(320, 1140, 195, 115, 0, 0, TAU);
  const lg = ctx.createRadialGradient(290, 1110, 10, 320, 1140, 190);
  lg.addColorStop(0, '#8fd3d2'); lg.addColorStop(0.45, '#3e9aa4'); lg.addColorStop(1, '#1f627c');
  ctx.fillStyle = lg; ctx.fill();
  ctx.strokeStyle = 'rgba(230,245,235,.6)'; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2.5;
  for (let i = 0; i < 9; i++) { const a = -2.7 + i * 0.35; ctx.beginPath(); ctx.ellipse(320 + Math.cos(a) * 128, 1140 + Math.sin(a) * 68, 18, 6, 0, 0.2, 2.2); ctx.stroke(); }
  for (let i = 0; i < 6; i++) { const a = rng() * TAU, d = 0.3 + rng() * 0.45; blob(ctx, 320 + Math.cos(a) * 195 * d, 1140 + Math.sin(a) * 115 * d, 13, 6, '#3f8a52'); blob(ctx, 317 + Math.cos(a) * 195 * d, 1138 + Math.sin(a) * 115 * d, 4, 2.4, '#f6b7c6'); }
  ctx.restore();
  // reeds at lake edge
  for (let i = 0; i < 28; i++) {
    const a = rng() * TAU; const x = 320 + Math.cos(a) * (195 + rng() * 14), y = 1140 + Math.sin(a) * (115 + rng() * 10);
    if (y < 1040) continue;
    ctx.strokeStyle = '#5d7c3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - 0.5) * 8, y - 18 - rng() * 12); ctx.stroke();
    ctx.fillStyle = '#7a5a33'; ctx.beginPath(); ctx.ellipse(x, y - 22, 2, 5, 0, 0, TAU); ctx.fill();
  }
  // the sea
  const coast = (x) => coastY(x, 1326, 34, 170, 14, 57);
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) ctx.lineTo(x, coast(x));
  ctx.lineTo(W, H); ctx.closePath();
  ctx.strokeStyle = 'rgba(226,204,152,.9)'; ctx.lineWidth = 44; ctx.lineJoin = 'round';
  // wet sand band
  ctx.save(); ctx.beginPath(); ctx.moveTo(-20, coast(-20));
  for (let x = -20; x <= W + 20; x += 20) ctx.lineTo(x, coast(x)); ctx.strokeStyle = 'rgba(214,188,132,.95)'; ctx.lineWidth = 56; ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) ctx.lineTo(x, coast(x));
  ctx.lineTo(W, H); ctx.closePath();
  const sg = ctx.createLinearGradient(0, 1300, 0, H);
  sg.addColorStop(0, '#4fb0b4'); sg.addColorStop(0.22, '#2f8b9f'); sg.addColorStop(0.6, '#1f6b8a'); sg.addColorStop(1, '#134863');
  ctx.fillStyle = sg; ctx.fill();
  // foam lines
  for (let off = 0; off < 4; off++) {
    ctx.strokeStyle = `rgba(235,250,246,${0.55 - off * 0.12})`; ctx.lineWidth = 5 - off;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 18) {
      const y = coast(x) + 12 + off * 20 + Math.sin(x / 23 + off * 2) * 6;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // wave glitter
  for (let i = 0; i < 70; i++) {
    const x = rng() * W, y = coast(x) + 34 + rng() * (H - coast(x) - 42);
    ctx.strokeStyle = `rgba(255,255,255,${0.12 + rng() * 0.25})`; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 10, y - 4, x + 22, y); ctx.stroke();
  }
  // little wooden pier near the lake/sea
  ctx.save(); ctx.translate(1230, 1322); ctx.rotate(0.06);
  ctx.fillStyle = '#6c4a2e'; ctx.fillRect(-8, -6, 22, 110);
  for (let i = 0; i < 11; i++) { ctx.fillStyle = i % 2 ? '#8a623e' : '#775234'; ctx.fillRect(-14, i * 10, 34, 8); }
  ctx.restore();
  // animated-zone hints: trampled ground under mob camps
  for (const z of map.zones) {
    if (z.count > 1) {
      const g = ctx.createRadialGradient(z.x, z.y, 4, z.x, z.y, z.r);
      g.addColorStop(0, z.mob === 'goblin' ? 'rgba(104,82,48,.36)' : z.mob === 'boar' ? 'rgba(86,68,40,.32)' : 'rgba(132,110,58,.18)');
      g.addColorStop(1, 'rgba(100,80,40,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r, z.r * 0.78, 0, 0, TAU); ctx.fill();
    }
  }
  // goblin camp hint: little fire pit & totems (decor baked)
  ctx.save(); ctx.translate(1430, 598);
  blob(ctx, 0, 0, 30, 16, 'rgba(42,34,22,.45)'); blob(ctx, 0, 0, 12, 6, '#2c1e16');
  for (let i = 0; i < 7; i++) { const a = i * TAU / 7; blob(ctx, Math.cos(a) * 18, Math.sin(a) * 9, 5, 3.4, '#6b6660'); }
  ctx.restore();
}

// ── Szeptlas ──────────────────────────────────────────────────────
function groundForest(ctx, map, rng) {
  const W = map.size[0], H = map.size[1];
  const bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
  bg.addColorStop(0, '#0f352d'); bg.addColorStop(0.5, '#0b2c27'); bg.addColorStop(1, '#061c1b');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const patch = ['#16463a', '#0a3a32', '#1d5341', '#0e2f2c', '#235c47', '#082421'];
  for (let i = 0; i < 120; i++) {
    ctx.globalAlpha = 0.14 + rng() * 0.2;
    blob(ctx, rng() * W, rng() * H, 70 + rng() * 190, 36 + rng() * 100, patch[Math.floor(rng() * patch.length)]);
  }
  ctx.globalAlpha = 1;
  // moonlit shafts
  for (let i = 0; i < 12; i++) {
    ctx.save(); ctx.translate(rng() * W, rng() * H); ctx.rotate(-0.5);
    const g = ctx.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, 'rgba(160,240,215,.10)'); g.addColorStop(1, 'rgba(160,240,215,0)');
    ctx.fillStyle = g; ctx.fillRect(-50, -100, 100, 340); ctx.restore();
  }
  // ground cover: moss dots, twigs, leaves
  for (let i = 0; i < 620; i++) {
    const x = rng() * W, y = rng() * H;
    ctx.fillStyle = ['rgba(70,150,110,.28)', 'rgba(30,110,86,.3)', 'rgba(120,180,130,.18)', 'rgba(190,160,70,.16)', 'rgba(30,70,60,.4)'][Math.floor(rng() * 5)];
    ctx.beginPath(); ctx.ellipse(x, y, 3 + rng() * 12, 1.5 + rng() * 5, rng() * 3, 0, TAU); ctx.fill();
  }
  // roots / vines baked
  ctx.strokeStyle = 'rgba(24,42,34,.75)'; ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = rng() * W, y = rng() * H, len = 60 + rng() * 130;
    ctx.lineWidth = 4 + rng() * 6; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * 0.4, y - 40 + rng() * 80, x + len * 0.6, y - 60 + rng() * 120, x + len, y + (rng() - 0.5) * 100); ctx.stroke();
  }
  // tiny natural glow flowers
  for (let i = 0; i < 115; i++) {
    const x = 60 + rng() * (W - 120), y = 60 + rng() * (H - 120);
    const c = rng() < 0.5 ? '#73f3d4' : rng() < 0.7 ? '#b99cff' : '#ffe08a';
    const g = ctx.createRadialGradient(x, y, 0, x, y, 13 + rng() * 10); g.addColorStop(0, c + 'aa'); g.addColorStop(1, c + '00');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 22, 0, TAU); ctx.fill();
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 2 + rng() * 1.6, 0, TAU); ctx.fill();
  }
  // paths
  drawPaths(ctx, map, { edge: 'rgba(3,12,11,.6)', w: 36, main: '#514f3b', center: '#7d7350', dash: [10, 20] });
  for (let i = 0; i < 260; i++) {
    const path = map.paths[Math.floor(rng() * map.paths.length)], seg = Math.floor(rng() * (path.length - 1)), t = rng();
    const x = path[seg][0] + (path[seg + 1][0] - path[seg][0]) * t + (rng() - 0.5) * 40;
    const y = path[seg][1] + (path[seg + 1][1] - path[seg][1]) * t + (rng() - 0.5) * 40;
    blob(ctx, x, y, 2 + rng() * 5, 1.5 + rng() * 3, rng() < 0.5 ? 'rgba(190,230,170,.22)' : 'rgba(25,50,35,.4)');
  }
  // hub clearing
  ctx.save();
  const hx = 720, hy = 1022;
  const hg = ctx.createRadialGradient(hx, hy, 10, hx, hy, 230); hg.addColorStop(0, 'rgba(78,82,62,.85)'); hg.addColorStop(0.72, 'rgba(54,64,50,.6)'); hg.addColorStop(1, 'rgba(40,55,45,0)');
  ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(hx, hy, 238, 165, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(110,240,205,.3)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(hx, hy, 172, 112, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(200,170,100,.25)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(hx, hy, 186, 122, 0, 0, TAU); ctx.stroke();
  for (let i = 0; i < 16; i++) {
    const a = i * TAU / 16, x = hx + Math.cos(a) * 172, y = hy + Math.sin(a) * 112;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a + 1.57); ctx.strokeStyle = 'rgba(130,245,210,.55)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(4, 0); ctx.moveTo(0, -5); ctx.lineTo(0, 5); ctx.stroke(); ctx.restore();
  }
  blob(ctx, hx, hy, 120, 82, 'rgba(104,96,70,.45)');
  for (let i = 0; i < 40; i++) { const a = rng() * TAU, d = rng() * 150; blob(ctx, hx + Math.cos(a) * d, hy + Math.sin(a) * d * 0.65, 3 + rng() * 6, 2 + rng() * 3.5, 'rgba(150,142,106,.22)'); }
  ctx.restore();
  // ponds
  const ponds = [{ x: 1060, y: 790, rx: 148, ry: 98 }, { x: 300, y: 1275, rx: 130, ry: 82 }];
  for (const p of ponds) {
    ctx.save();
    ctx.fillStyle = 'rgba(20,40,32,.9)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.rx + 15, p.ry + 12, 0, 0, TAU); ctx.fill();
    blob(ctx, p.x, p.y - 2, p.rx + 6, p.ry + 5, '#16362f');
    const g = ctx.createRadialGradient(p.x - p.rx * 0.25, p.y - p.ry * 0.2, 4, p.x, p.y, p.rx);
    g.addColorStop(0, '#3aa39a'); g.addColorStop(0.55, '#18636c'); g.addColorStop(1, '#0a303e');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(140,245,215,.35)'; ctx.lineWidth = 3; ctx.stroke();
    for (let i = 0; i < 8; i++) { const a = rng() * TAU, d = 0.25 + rng() * 0.55; const x = p.x + Math.cos(a) * p.rx * d, y = p.y + Math.sin(a) * p.ry * d; blob(ctx, x, y, 12, 5.5, '#2b6f55'); blob(ctx, x - 2, y - 1, 3.2, 1.8, '#f8c2d0'); }
    for (let i = 0; i < 5; i++) { const a = rng() * TAU, d = 0.3 + rng() * 0.5; const x = p.x + Math.cos(a) * p.rx * d, y = p.y + Math.sin(a) * p.ry * d; const gg = ctx.createRadialGradient(x, y, 0, x, y, 18); gg.addColorStop(0, 'rgba(120,255,225,.75)'); gg.addColorStop(1, 'rgba(120,255,225,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, 18, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(200,255,255,.22)'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(p.x + (rng() - 0.5) * p.rx, p.y + (rng() - 0.5) * p.ry * 0.8, 16 + rng() * 18, 4, 0, 0.2, 2); ctx.stroke(); }
    ctx.restore();
  }
  // boss rune circle
  const boss = map.zones.find(z => z.count === 1);
  if (boss) {
    ctx.save(); ctx.translate(boss.x, boss.y - 6);
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 96); g.addColorStop(0, 'rgba(120,255,220,.22)'); g.addColorStop(0.7, 'rgba(80,210,190,.08)'); g.addColorStop(1, 'rgba(80,210,190,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 100, 62, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(110,240,210,.45)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(0, 0, 74, 45, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(190,160,255,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, 0, 62, 37, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  for (const z of map.zones) {
    if (z.count > 1) {
      const g = ctx.createRadialGradient(z.x, z.y, 4, z.x, z.y, z.r);
      g.addColorStop(0, 'rgba(14,48,40,.4)'); g.addColorStop(1, 'rgba(10,35,30,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r, z.r * 0.8, 0, 0, TAU); ctx.fill();
    }
  }
}

// ── Popielne Wzgórza ──────────────────────────────────────────────
function groundAsh(ctx, map, rng) {
  const W = map.size[0], H = map.size[1];
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#33201d'); bg.addColorStop(0.45, '#26181b'); bg.addColorStop(1, '#180f13');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const patch = ['#45261c', '#2a1a1f', '#3d2320', '#1c1317', '#4b2a1e', '#352220'];
  for (let i = 0; i < 130; i++) { ctx.globalAlpha = 0.18 + rng() * 0.22; blob(ctx, rng() * W, rng() * H, 60 + rng() * 190, 30 + rng() * 95, patch[Math.floor(rng() * patch.length)]); }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 34; i++) { ctx.globalAlpha = 0.08 + rng() * 0.08; blob(ctx, rng() * W, rng() * H, 80 + rng() * 150, 30 + rng() * 60, '#a58a7c'); }
  ctx.globalAlpha = 1;
  // cracks
  for (let i = 0; i < 120; i++) {
    let x = 60 + rng() * (W - 120), y = 60 + rng() * (H - 120);
    const nearLava = rng() < 0.35 + (y > 1000 ? 0.3 : 0) + (Math.hypot(x - 1075, y - 765) < 300 ? 0.3 : 0);
    ctx.beginPath(); ctx.moveTo(x, y);
    const segs = 3 + Math.floor(rng() * 4);
    for (let k = 0; k < segs; k++) { x += (rng() - 0.5) * 44; y += (rng() - 0.3) * 30; ctx.lineTo(x, y); }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (nearLava) { ctx.strokeStyle = `rgba(255,${100 + Math.floor(rng() * 70)},40,${0.22 + rng() * 0.35})`; ctx.lineWidth = 3.5; ctx.stroke(); }
    ctx.strokeStyle = 'rgba(10,6,8,.6)'; ctx.lineWidth = 2.2; ctx.stroke();
  }
  // gravel & ash flecks
  for (let i = 0; i < 480; i++) {
    const x = rng() * W, y = rng() * H;
    ctx.fillStyle = rng() < 0.5 ? 'rgba(180,150,140,.14)' : 'rgba(8,5,7,.35)';
    ctx.beginPath(); ctx.ellipse(x, y, 1.5 + rng() * 4, 1 + rng() * 2.5, rng() * 3, 0, TAU); ctx.fill();
  }
  // paths
  drawPaths(ctx, map, { edge: 'rgba(8,5,7,.65)', w: 34, main: '#5c4133', center: '#8a5f45', dash: [12, 16] });
  for (let i = 0; i < 180; i++) {
    const path = map.paths[Math.floor(rng() * map.paths.length)], seg = Math.floor(rng() * (path.length - 1)), t = rng();
    const x = path[seg][0] + (path[seg + 1][0] - path[seg][0]) * t + (rng() - 0.5) * 38;
    const y = path[seg][1] + (path[seg + 1][1] - path[seg][1]) * t + (rng() - 0.5) * 38;
    blob(ctx, x, y, 1.5 + rng() * 4, 1 + rng() * 2.5, rng() < 0.35 ? 'rgba(255,140,60,.5)' : 'rgba(20,12,14,.45)');
  }
  // hub scorched plaza
  const hx = 720, hy = 1058;
  ctx.save();
  const hg = ctx.createRadialGradient(hx, hy, 8, hx, hy, 228); hg.addColorStop(0, 'rgba(70,54,54,.9)'); hg.addColorStop(0.75, 'rgba(50,38,40,.65)'); hg.addColorStop(1, 'rgba(38,28,30,0)');
  ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(hx, hy, 236, 162, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,150,80,.38)'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(hx, hy, 162, 104, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(210,170,120,.22)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(hx, hy, 178, 114, 0, 0, TAU); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12, x = hx + Math.cos(a) * 162, y = hy + Math.sin(a) * 104;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.strokeStyle = 'rgba(255,150,80,.65)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.moveTo(0, -6); ctx.lineTo(0, 6); ctx.stroke(); ctx.restore();
  }
  for (let i = 0; i < 50; i++) { const a = rng() * TAU, d = rng() * 150; blob(ctx, hx + Math.cos(a) * d, hy + Math.sin(a) * d * 0.66, 4 + rng() * 8, 2.5 + rng() * 4, 'rgba(110,90,88,.24)'); }
  ctx.restore();
  // lava lake (1075,765) rx156 ry92
  ctx.save();
  const lx = 1075, ly = 765, lrx = 156, lry = 92;
  ctx.fillStyle = 'rgba(255,110,30,.16)'; ctx.beginPath(); ctx.ellipse(lx, ly, lrx + 72, lry + 62, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1a1013'; ctx.beginPath(); ctx.ellipse(lx, ly, lrx + 18, lry + 15, 0, 0, TAU); ctx.fill();
  const glowG = ctx.createRadialGradient(lx, ly, 10, lx, ly, lrx + 12); glowG.addColorStop(0, '#fff0a8'); glowG.addColorStop(0.3, '#ffc347'); glowG.addColorStop(0.65, '#ff6a1f'); glowG.addColorStop(1, '#9c2410');
  ctx.fillStyle = glowG; ctx.beginPath(); ctx.ellipse(lx, ly, lrx, lry, 0, 0, TAU); ctx.fill();
  // crust plates
  for (let i = 0; i < 12; i++) {
    const a = rng() * TAU, d = 0.5 + rng() * 0.45; const x = lx + Math.cos(a) * lrx * d, y = ly + Math.sin(a) * lry * d;
    ctx.fillStyle = `rgba(40,24,24,${0.6 + rng() * 0.3})`;
    ctx.beginPath(); ctx.ellipse(x, y, 8 + rng() * 18, 4 + rng() * 8, rng() * 3, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,240,170,.72)'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(lx + (rng() - 0.5) * 50, ly + (rng() - 0.5) * 24, 26 + rng() * 40, 7 + rng() * 9, rng() * 0.8 - 0.4, 0.2, 2.5); ctx.stroke(); }
  ctx.restore();
  // lava sea along the south
  const shore = (x) => coastY(x, 1336, 26, 130, 10, 47);
  ctx.save();
  ctx.beginPath(); ctx.moveTo(-20, shore(-20)); for (let x = -20; x <= W + 20; x += 16) ctx.lineTo(x, shore(x));
  ctx.strokeStyle = 'rgba(255,120,35,.28)'; ctx.lineWidth = 96; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, shore(-20)); for (let x = -20; x <= W + 20; x += 16) ctx.lineTo(x, shore(x));
  ctx.strokeStyle = '#1a1012'; ctx.lineWidth = 30; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 16) ctx.lineTo(x, shore(x)); ctx.lineTo(W, H); ctx.closePath();
  const sg = ctx.createLinearGradient(0, 1310, 0, H); sg.addColorStop(0, '#ffb43f'); sg.addColorStop(0.25, '#ff6a1f'); sg.addColorStop(0.65, '#c23414'); sg.addColorStop(1, '#6e150d');
  ctx.fillStyle = sg; ctx.fill();
  ctx.strokeStyle = 'rgba(255,235,160,.85)'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = 0; x <= W; x += 16) { const y = shore(x) + 7 + Math.sin(x / 28) * 4; if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
  for (let i = 0; i < 9; i++) {
    ctx.strokeStyle = 'rgba(255,236,170,.55)'; ctx.lineWidth = 3 + rng() * 4;
    const y0 = shore(rng() * W) + 30 + rng() * 60;
    ctx.beginPath(); ctx.moveTo(rng() * W, y0); ctx.bezierCurveTo(rng() * W, y0 + 12, rng() * W, y0 - 12, rng() * W, y0 + 20); ctx.stroke();
  }
  // floating basalt chunks
  for (let i = 0; i < 12; i++) {
    const x = rng() * W, y = shore(x) + 22 + rng() * 70;
    ctx.fillStyle = 'rgba(26,16,18,.85)'; ctx.beginPath(); ctx.ellipse(x, y, 10 + rng() * 24, 4 + rng() * 8, rng() * 0.8 - 0.4, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // boss crater ring
  const boss = map.zones.find(z => z.count === 1);
  if (boss) {
    ctx.save(); ctx.translate(boss.x, boss.y - 4);
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 100); g.addColorStop(0, 'rgba(255,130,45,.32)'); g.addColorStop(0.65, 'rgba(255,95,35,.1)'); g.addColorStop(1, 'rgba(255,95,35,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 104, 64, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,150,70,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 76, 46, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,205,120,.38)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(0, 0, 63, 38, 0, 0, TAU); ctx.stroke();
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; blob(ctx, Math.cos(a) * 76, Math.sin(a) * 46, 8, 5, '#2a1c1e'); }
    ctx.restore();
  }
  for (const z of map.zones) {
    if (z.count > 1) {
      const g = ctx.createRadialGradient(z.x, z.y, 4, z.x, z.y, z.r); g.addColorStop(0, 'rgba(15,9,11,.35)'); g.addColorStop(1, 'rgba(15,9,11,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r, z.r * 0.78, 0, 0, TAU); ctx.fill();
    }
  }
}

// ── Lodowa Grań ───────────────────────────────────────────────────
function groundFrost(ctx, map, rng) {
  const W = map.size[0], H = map.size[1];
  const bg = ctx.createLinearGradient(0, 0, W * 0.6, H);
  bg.addColorStop(0, '#dbe9f5'); bg.addColorStop(0.45, '#c3d9ea'); bg.addColorStop(1, '#9dbdd7');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const patch = ['#eef6fc', '#a9c5dd', '#d7e7f3', '#8eb1cf', '#c9cde9', '#f6fbff'];
  for (let i = 0; i < 130; i++) { ctx.globalAlpha = 0.2 + rng() * 0.3; blob(ctx, rng() * W, rng() * H, 70 + rng() * 190, 32 + rng() * 95, patch[Math.floor(rng() * patch.length)]); }
  ctx.globalAlpha = 1;
  // purple northern light reflections
  for (let i = 0; i < 12; i++) { ctx.globalAlpha = 0.1; blob(ctx, rng() * W, rng() * H, 140 + rng() * 160, 50 + rng() * 60, '#b7a8ef'); }
  ctx.globalAlpha = 1;
  // snow drifts (ridges)
  for (let i = 0; i < 80; i++) {
    const x = 40 + rng() * (W - 80), y = 40 + rng() * (H - 80), w = 50 + rng() * 120;
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 4 + rng() * 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - 14 - rng() * 10, x + w / 2, y); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,155,190,.35)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - w / 2, y + 5); ctx.quadraticCurveTo(x, y - 7, x + w / 2, y + 5); ctx.stroke();
  }
  // snow sparkles
  for (let i = 0; i < 520; i++) { ctx.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,.85)' : 'rgba(130,190,230,.4)'; ctx.beginPath(); ctx.arc(rng() * W, rng() * H, 0.8 + rng() * 1.5, 0, TAU); ctx.fill(); }
  // blue ice patches
  for (let i = 0; i < 22; i++) { ctx.globalAlpha = 0.28 + rng() * 0.22; const x = rng() * W, y = rng() * H; blob(ctx, x, y, 26 + rng() * 55, 14 + rng() * 28, '#8dc3e4'); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x + 12, y - 8); ctx.lineTo(x + 30, y + 4); ctx.stroke(); }
  ctx.globalAlpha = 1;
  // paths (packed snow)
  drawPaths(ctx, map, { edge: 'rgba(120,152,184,.45)', w: 38, main: '#e9f2f9', center: '#c3d8e9', dash: [14, 18] });
  for (let i = 0; i < 220; i++) {
    const path = map.paths[Math.floor(rng() * map.paths.length)], seg = Math.floor(rng() * (path.length - 1)), t = rng();
    const x = path[seg][0] + (path[seg + 1][0] - path[seg][0]) * t + (rng() - 0.5) * 40;
    const y = path[seg][1] + (path[seg + 1][1] - path[seg][1]) * t + (rng() - 0.5) * 40;
    blob(ctx, x, y, 2 + rng() * 5, 1.5 + rng() * 2.5, rng() < 0.45 ? 'rgba(255,255,255,.65)' : 'rgba(110,146,182,.3)');
  }
  // hub packed snow + stone ring
  const hx = 730, hy = 1078;
  ctx.save();
  ctx.fillStyle = 'rgba(88,118,150,.25)'; ctx.beginPath(); ctx.ellipse(hx + 4, hy + 7, 228, 154, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#e7eff6'; ctx.beginPath(); ctx.ellipse(hx, hy, 220, 148, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(hx, hy, 216, 145, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,162,205,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(hx, hy, 198, 131, 0, 0, TAU); ctx.stroke();
  const stone = ['#8ca3b9', '#7390aa', '#a7bccd', '#607b95'];
  for (let i = 0; i < 30; i++) {
    const a = i * TAU / 30; const x = hx + Math.cos(a) * 198, y = hy + Math.sin(a) * 131;
    ctx.fillStyle = stone[i % 4]; ctx.strokeStyle = 'rgba(50,72,96,.5)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(x, y, 11 + (i % 3) * 2, 7, a * 0.2, 0, TAU); ctx.fill(); ctx.stroke();
    blob(ctx, x - 2, y - 3, 6, 3, 'rgba(245,251,255,.85)');
  }
  ctx.strokeStyle = 'rgba(130,220,255,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(hx, hy, 148, 92, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(180,155,255,.4)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(hx, hy, 136, 84, 0, 0, TAU); ctx.setLineDash([12, 8]); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12, x = hx + Math.cos(a) * 148, y = hy + Math.sin(a) * 92;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.strokeStyle = 'rgba(120,220,255,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(4, 0); ctx.moveTo(0, -5); ctx.lineTo(0, 5); ctx.stroke(); ctx.restore();
  }
  ctx.fillStyle = 'rgba(180,208,232,.6)'; ctx.beginPath(); ctx.ellipse(hx, hy, 96, 60, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // frozen lake (center 1050,1005 rx 150 ry 90) — walkable
  ctx.save();
  const lx = 1050, ly = 1005, lrx = 150, lry = 90;
  ctx.fillStyle = 'rgba(70,110,150,.35)'; ctx.beginPath(); ctx.ellipse(lx + 4, ly + 8, lrx + 14, lry + 12, 0, 0, TAU); ctx.fill();
  const lg = ctx.createRadialGradient(lx - 40, ly - 28, 6, lx, ly, lrx);
  lg.addColorStop(0, '#d9f4ff'); lg.addColorStop(0.45, '#8ecbee'); lg.addColorStop(1, '#4e8bb8');
  ctx.fillStyle = lg; ctx.beginPath(); ctx.ellipse(lx, ly, lrx, lry, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(245,252,255,.9)'; ctx.lineWidth = 7; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2;
  for (let i = 0; i < 10; i++) {
    let x = lx + (rng() - 0.5) * lrx * 1.4, y = ly + (rng() - 0.5) * lry * 1.2;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 4; k++) { x += (rng() - 0.5) * 46; y += (rng() - 0.5) * 26; if (Math.hypot((x - lx) / lrx, (y - ly) / lry) < 0.85) ctx.lineTo(x, y); }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(230,247,255,.55)';
  for (let i = 0; i < 5; i++) { const a = rng() * TAU, d = 0.25 + rng() * 0.5; blob(ctx, lx + Math.cos(a) * lrx * d, ly + Math.sin(a) * lry * d, 22 + rng() * 26, 7 + rng() * 7, 'rgba(240,250,255,.4)'); }
  ctx.restore();
  // bottom ice sea / cliff
  const shore = (x) => coastY(x, 1378, 22, 150, 8, 53);
  ctx.save();
  ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 18) ctx.lineTo(x, shore(x)); ctx.lineTo(W, H); ctx.closePath();
  const sg = ctx.createLinearGradient(0, 1340, 0, H); sg.addColorStop(0, '#6fa5cb'); sg.addColorStop(0.3, '#3d6f9c'); sg.addColorStop(1, '#152e4a');
  ctx.fillStyle = sg; ctx.fill();
  ctx.strokeStyle = '#f2fbff'; ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(0, shore(0)); for (let x = 0; x <= W; x += 18) ctx.lineTo(x, shore(x)); ctx.stroke();
  ctx.strokeStyle = 'rgba(150,215,245,.6)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 0; x <= W; x += 18) { const y = shore(x) + 20 + Math.sin(x / 32) * 6; if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
  for (let i = 0; i < 16; i++) { const x = rng() * W, y = shore(x) + 20 + rng() * 70; poly(ctx, [[x - 22, y], [x - 6, y - 12], [x + 18, y - 8], [x + 28, y + 4], [x + 2, y + 8]], 'rgba(215,240,255,.65)', 'rgba(255,255,255,.8)', 1.5); }
  ctx.restore();
  // boss ice ring
  const boss = map.zones.find(z => z.count === 1);
  if (boss) {
    ctx.save(); ctx.translate(boss.x, boss.y - 4);
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 104); g.addColorStop(0, 'rgba(140,225,255,.45)'); g.addColorStop(0.6, 'rgba(150,170,255,.16)'); g.addColorStop(1, 'rgba(150,170,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 108, 66, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(120,210,255,.75)'; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.ellipse(0, 0, 80, 48, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(205,190,255,.6)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(0, 0, 66, 40, 0, 0, TAU); ctx.stroke();
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; ctx.save(); ctx.translate(Math.cos(a) * 80, Math.sin(a) * 48); ctx.rotate(a); poly(ctx, [[-6, -4], [2, -12], [8, 0], [0, 9], [-7, 4]], '#c6efff', '#5b9fcc', 1.4); ctx.restore(); }
    ctx.restore();
  }
  for (const z of map.zones) {
    if (z.count > 1) {
      const g = ctx.createRadialGradient(z.x, z.y, 4, z.x, z.y, z.r); g.addColorStop(0, 'rgba(92,136,178,.26)'); g.addColorStop(1, 'rgba(92,136,178,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r, z.r * 0.78, 0, 0, TAU); ctx.fill();
    }
  }
}

const PAINTERS = { meadow: groundMeadow, forest: groundForest, ash: groundAsh, frost: groundFrost };
const GROUND_CACHE = new Map();

export function getGround(mapId) {
  if (GROUND_CACHE.has(mapId)) {
    const v = GROUND_CACHE.get(mapId);
    GROUND_CACHE.delete(mapId); GROUND_CACHE.set(mapId, v);
    return v;
  }
  const map = MAPS[mapId];
  const gs = groundScale(map);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(map.size[0] * gs));
  canvas.height = Math.max(1, Math.round(map.size[1] * gs));
  const ctx = canvas.getContext('2d');
  ctx.scale(gs, gs);
  const rng = mulberry32(hashStr(mapId) ^ 0x9e3779b9);
  PAINTERS[map.biome](ctx, map, rng);
  // soft outer edge shadow
  const edge = ctx.createLinearGradient(0, 0, 0, 80); edge.addColorStop(0, 'rgba(5,10,12,.32)'); edge.addColorStop(1, 'rgba(5,10,12,0)');
  ctx.fillStyle = edge; ctx.fillRect(0, 0, map.size[0], 80);
  GROUND_CACHE.set(mapId, canvas);
  if (GROUND_CACHE.size > 2) GROUND_CACHE.delete(GROUND_CACHE.keys().next().value);
  return canvas;
}
