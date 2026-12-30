// Procedural canvas textures — zero image downloads, crisp on any DPI.
import * as THREE from '../vendor/three.bundle.min.js';
import { getMachineText, interpolate } from './i18n.js';

function fitText(ctx, text, maxWidth, { size, min = 12, weight = 700, family = 'Fredoka, Arial Black, sans-serif' }) {
  let fs = size;
  ctx.font = `${weight} ${fs}px ${family}`;
  while (ctx.measureText(text).width > maxWidth && fs > min) {
    fs -= 2;
    ctx.font = `${weight} ${fs}px ${family}`;
  }
  return fs;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function toTexture(canvas, { repeat = null, srgb = true, wrap = true, anisotropy = 4 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (wrap) { tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; }
  if (repeat) tex.repeat.set(repeat[0], repeat[1]);
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

// ── Equirectangular sunset sky (also used for PBR reflections) ──
export function makeSkyTexture() {
  const W = 1024, H = 512;
  const c = makeCanvas(W, H); const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0.00, '#2d7ed4');
  g.addColorStop(0.22, '#4fa5e6');
  g.addColorStop(0.38, '#8fd0f2');
  g.addColorStop(0.48, '#ffe6c7');
  g.addColorStop(0.53, '#ffd2a6');
  g.addColorStop(0.62, '#d7b594');
  g.addColorStop(1.00, '#8b7c69');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // Sun glow (also matches the warm key light)
  const sx = 250, sy = 190;
  let rg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 150);
  rg.addColorStop(0, 'rgba(255,252,235,1)');
  rg.addColorStop(0.09, 'rgba(255,244,205,0.95)');
  rg.addColorStop(0.25, 'rgba(255,216,160,0.45)');
  rg.addColorStop(1, 'rgba(255,200,140,0)');
  ctx.fillStyle = rg; ctx.fillRect(sx - 160, sy - 160, 320, 320);

  // Soft clouds — blobs wrapped horizontally
  const rand = mulberry32(1337);
  const cloud = (cx, cy, scale, alpha) => {
    for (let i = 0; i < 16; i++) {
      const ox = (rand() - 0.5) * 130 * scale;
      const oy = (rand() - 0.5) * 24 * scale;
      const r = (18 + rand() * 30) * scale;
      for (const wrap of [-W, 0, W]) {
        const cg = ctx.createRadialGradient(cx + ox + wrap, cy + oy, 0, cx + ox + wrap, cy + oy, r);
        cg.addColorStop(0, `rgba(255,250,242,${alpha})`);
        cg.addColorStop(0.6, `rgba(255,242,228,${alpha * 0.55})`);
        cg.addColorStop(1, 'rgba(255,240,225,0)');
        ctx.fillStyle = cg;
        ctx.fillRect(cx + ox + wrap - r, cy + oy - r, r * 2, r * 2);
      }
    }
  };
  cloud(120, 216, 1.0, 0.5);
  cloud(470, 204, 0.8, 0.45);
  cloud(740, 228, 1.1, 0.55);
  cloud(930, 196, 0.7, 0.4);
  cloud(600, 168, 0.55, 0.3);

  // Warm horizon haze
  rg = ctx.createLinearGradient(0, 205, 0, 285);
  rg.addColorStop(0, 'rgba(255,224,191,0)');
  rg.addColorStop(0.7, 'rgba(255,224,196,0.35)');
  rg.addColorStop(1, 'rgba(255,215,180,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 205, W, 80);

  const tex = toTexture(c, { srgb: true, wrap: false, anisotropy: 1 });
  tex.mapping = THREE.EquirectangularReflectionMapping;
  return tex;
}

export function makeGrassTexture(anisotropy = 4) {
  const S = 256; const c = makeCanvas(S, S); const ctx = c.getContext('2d');
  const rand = mulberry32(42);
  ctx.fillStyle = '#7fae58'; ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 60; i++) {
    const x = rand() * S, y = rand() * S, r = 12 + rand() * 38;
    const cols = ['#8fbd62', '#74a34e', '#99c56b', '#6c9a48', '#88b65c'];
    ctx.fillStyle = cols[(rand() * cols.length) | 0];
    ctx.globalAlpha = 0.35 + rand() * 0.25;
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      ctx.beginPath(); ctx.ellipse(x + ox, y + oy, r, r * (0.45 + rand() * 0.35), rand() * 3, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 900; i++) {
    const x = rand() * S, y = rand() * S;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(48,88,37,0.32)' : 'rgba(182,216,128,0.38)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rand() - 0.5) * 3, y - 2 - rand() * 4); ctx.stroke();
  }
  return toTexture(c, { repeat: [26, 26], anisotropy });
}

export function makeYardTexture(anisotropy = 4) {
  const S = 512; const c = makeCanvas(S, S); const ctx = c.getContext('2d');
  const rand = mulberry32(77);
  ctx.fillStyle = '#b9b1a1'; ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 26; i++) {
    const x = rand() * S, y = rand() * S, r = 40 + rand() * 120;
    const cols = ['rgba(160,151,134,0.20)', 'rgba(206,198,182,0.22)', 'rgba(140,133,122,0.15)', 'rgba(196,184,162,0.18)'];
    ctx.fillStyle = cols[(rand() * cols.length) | 0];
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      ctx.beginPath(); ctx.ellipse(x + ox, y + oy, r, r * (0.35 + rand() * 0.4), rand() * 3.14, 0, Math.PI * 2); ctx.fill();
    }
  }
  for (let i = 0; i < 4200; i++) {
    const x = rand() * S, y = rand() * S;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(90,84,74,0.16)' : 'rgba(236,229,214,0.22)';
    ctx.fillRect(x, y, 1 + rand() * 1.8, 1 + rand() * 1.8);
  }
  // expansion joints (tile edges)
  ctx.strokeStyle = 'rgba(97,90,80,0.42)'; ctx.lineWidth = 3;
  for (const p of [0, S / 2]) {
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(S, p); ctx.stroke();
    ctx.strokeStyle = 'rgba(226,219,205,0.4)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(p + 3, 0); ctx.lineTo(p + 3, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p + 3); ctx.lineTo(S, p + 3); ctx.stroke();
    ctx.strokeStyle = 'rgba(97,90,80,0.42)'; ctx.lineWidth = 3;
  }
  // a few cracks
  ctx.strokeStyle = 'rgba(80,74,66,0.38)'; ctx.lineWidth = 1.6;
  for (let k = 0; k < 3; k++) {
    let x = rand() * S, y = rand() * S;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let i = 0; i < 7; i++) { x += (rand() - 0.5) * 36; y += 10 + rand() * 16; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  return toTexture(c, { repeat: [2.6, 2.6], anisotropy });
}

export function makePathTexture(anisotropy = 4) {
  const S = 256; const c = makeCanvas(S, S); const ctx = c.getContext('2d');
  const rand = mulberry32(9);
  ctx.fillStyle = '#a9a293'; ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 1400; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(80,75,68,0.14)' : 'rgba(228,222,208,0.2)';
    ctx.fillRect(rand() * S, rand() * S, 1.5, 1.5);
  }
  ctx.strokeStyle = 'rgba(92,86,78,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(S, 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, S / 2); ctx.lineTo(S, S / 2); ctx.stroke();
  return toTexture(c, { repeat: [1.3, 9], anisotropy });
}

// The mound surface is a mosaic of compressed cans, so gaps between 3D cans read as more cans.
export function makePileTexture(anisotropy = 4) {
  const S = 512; const c = makeCanvas(S, S); const ctx = c.getContext('2d');
  const rand = mulberry32(2024);
  ctx.fillStyle = '#332a25'; ctx.fillRect(0, 0, S, S);
  const palette = ['#d6403f', '#e1a62c', '#2e6fc4', '#2a9d8f', '#e57b32', '#8a5bb8', '#6aab45', '#e9e3d6', '#cc3b64', '#1c84a8', '#e6c447', '#b54a32', '#427a56', '#d8d2c8'];
  for (let i = 0; i < 2400; i++) {
    const x = rand() * S, y = rand() * S;
    const len = 8 + rand() * 13, wid = 3.6 + rand() * 4.2;
    const ang = rand() * Math.PI;
    const col = palette[(rand() * palette.length) | 0];
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      if (x + ox < -24 || x + ox > S + 24 || y + oy < -24 || y + oy > S + 24) continue;
      ctx.save();
      ctx.translate(x + ox, y + oy); ctx.rotate(ang);
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = 'rgba(12,9,7,0.55)';
      roundRect(ctx, -len / 2 + 1.4, -wid / 2 + 1.8, len, wid, wid * 0.42); ctx.fill();
      ctx.fillStyle = col;
      roundRect(ctx, -len / 2, -wid / 2, len, wid, wid * 0.42); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.30)';
      roundRect(ctx, -len / 2 + 1.5, -wid / 2 + 0.8, len * 0.62, wid * 0.26, wid * 0.12); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      roundRect(ctx, len / 2 - 2.2, -wid / 2 + 0.4, 1.5, wid - 0.8, 0.6); ctx.fill();
      ctx.restore();
    }
  }
  // subtle darkening toward tile edges is handled by lighting; add fine grit
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.10)';
    ctx.fillRect(rand() * S, rand() * S, 1.2, 1.2);
  }
  return toTexture(c, { repeat: [1, 1], anisotropy });
}

export function makeBlobTexture() {
  const S = 128; const c = makeCanvas(S, S); const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.72)');
  g.addColorStop(0.5, 'rgba(0,0,0,0.42)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  return toTexture(c, { srgb: false, wrap: false, anisotropy: 1 });
}

export function makeCloudTexture() {
  const W = 256, H = 128; const c = makeCanvas(W, H); const ctx = c.getContext('2d');
  const blobs = [[70, 76, 44], [112, 58, 54], [160, 68, 48], [196, 82, 34], [130, 88, 46], [54, 90, 28]];
  for (const [x, y, r] of blobs) {
    const g = ctx.createRadialGradient(x, y - 8, 2, x, y, r);
    g.addColorStop(0, 'rgba(255,252,247,0.95)');
    g.addColorStop(0.62, 'rgba(255,246,235,0.72)');
    g.addColorStop(1, 'rgba(255,240,225,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return toTexture(c, { srgb: true, wrap: false, anisotropy: 1 });
}

// Apartment block facade ("wielka płyta" vibe)
export function makeFacadeTexture(base, seed = 1, cols = 7, rows = 8) {
  const W = 256, H = 384; const c = makeCanvas(W, H); const ctx = c.getContext('2d');
  const rand = mulberry32(seed);
  ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
  // panel seams
  ctx.strokeStyle = 'rgba(0,0,0,0.10)'; ctx.lineWidth = 1;
  for (let i = 0; i <= cols; i++) { ctx.beginPath(); ctx.moveTo(i * W / cols, 0); ctx.lineTo(i * W / cols, H); ctx.stroke(); }
  for (let j = 0; j <= rows; j++) { ctx.beginPath(); ctx.moveTo(0, j * H / rows); ctx.lineTo(W, j * H / rows); ctx.stroke(); }
  // pastel panel blocks
  for (let j = 0; j < rows; j += 2) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.13)' : 'rgba(72,86,92,0.09)';
    ctx.fillRect(0, j * H / rows, W, H / rows);
  }
  const cw = W / cols, ch = H / rows;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cw + cw * 0.22, y = j * ch + ch * 0.22, w = cw * 0.56, h = ch * 0.52;
      // balcony slab
      ctx.fillStyle = 'rgba(50,58,62,0.28)'; ctx.fillRect(x - 4, y + h + 2, w + 8, 3.5);
      ctx.fillStyle = '#3b5266'; ctx.fillRect(x, y, w, h);
      const lit = rand() < 0.22;
      ctx.fillStyle = lit ? '#ffdf9e' : (rand() < 0.5 ? '#6686a0' : '#2f4558');
      ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.24)'; ctx.fillRect(x + 2, y + 2, w - 4, 2.5);
      ctx.strokeStyle = 'rgba(240,235,225,0.75)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
      if (rand() < 0.35) { // AC unit or flower box
        ctx.fillStyle = '#d7d2c8'; ctx.fillRect(x + w + 5, y + h - 8, 6, 8);
      }
    }
  }
  // grime at base
  const g = ctx.createLinearGradient(0, H - 50, 0, H);
  g.addColorStop(0, 'rgba(40,40,36,0)'); g.addColorStop(1, 'rgba(40,40,36,0.22)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 50, W, 50);
  return toTexture(c, { srgb: true, wrap: false, anisotropy: 4 });
}

// ── Machine & UI canvases ─────────────────────────────────────
export function makeFrontPanelTexture() {
  const W = 600, H = 550; const c = makeCanvas(W, H); const ctx = c.getContext('2d');
  // body green with subtle diagonal stripes
  ctx.fillStyle = '#1f9b63'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.08; ctx.fillStyle = '#ffffff';
  for (let x = -H; x < W + H; x += 46) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 18, 0); ctx.lineTo(x + 18 + H, H); ctx.lineTo(x + H, H); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  // top band
  ctx.fillStyle = '#0f3d2f'; ctx.fillRect(0, 0, W, 72);
  ctx.fillStyle = '#ffd23f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const band = getMachineText('frontBand', 'EKO · ZWROT · PUSZEK I BUTELEK');
  fitText(ctx, band, W - 44, { size: 23, min: 13, weight: 700, family: 'Fredoka, Arial, sans-serif' });
  ctx.fillText(band, W / 2, 37);
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 ? '#1f9b63' : '#ffd23f';
    ctx.beginPath(); ctx.arc(31 + i * 49, 72, 7, 0, Math.PI); ctx.fill();
  }
  // cream inset behind screen & price
  ctx.fillStyle = 'rgba(8,42,31,0.35)'; roundRect(ctx, 83, 92, 434, 224, 30); ctx.fill();
  ctx.fillStyle = '#fbf1d8'; roundRect(ctx, 80, 87, 434, 224, 30); ctx.fill();
  ctx.strokeStyle = '#0e372b'; ctx.lineWidth = 5; roundRect(ctx, 80, 87, 434, 224, 30); ctx.stroke();
  // little bolts
  for (const [x, y] of [[100, 108], [494, 108], [100, 290], [494, 290]]) {
    ctx.fillStyle = '#c9bfa5'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#7c7460'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - 3, y); ctx.lineTo(x + 3, y); ctx.stroke();
  }
  // slot 'hood' stripe
  ctx.fillStyle = '#fbf1d8'; roundRect(ctx, 128, 316, 344, 150, 28); ctx.fill();
  ctx.strokeStyle = '#0e372b'; ctx.lineWidth = 6; roundRect(ctx, 128, 316, 344, 150, 28); ctx.stroke();
  // bottom band
  ctx.fillStyle = '#0f3d2f'; ctx.fillRect(0, 494, W, 56);
  ctx.fillStyle = '#fbf1d8';
  const bottomBand = getMachineText('frontBottom', 'ZWROTPOL MEGA · SAMOOBSŁUGOWY · 24 H · EKO');
  fitText(ctx, bottomBand, W - 60, { size: 19, min: 11, weight: 800, family: 'Nunito, Arial, sans-serif' });
  ctx.fillText(bottomBand, W / 2, 523);
  // corner accents
  ctx.fillStyle = '#ffd23f';
  for (const [x, y] of [[0, 0], [W, 0], [0, H], [W, H]]) { ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fill(); }
  const tex = toTexture(c, { wrap: false, anisotropy: 8 });
  return tex;
}

export function makeTopperTexture() {
  const W = 640, H = 120; const c = makeCanvas(W, H); const ctx = c.getContext('2d');
  ctx.fillStyle = '#0c2f26'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 5; roundRect(ctx, 13, 13, W - 26, H - 26, 22); ctx.stroke();
  ctx.fillStyle = '#ffd23f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const topperLabel = getMachineText('topper', 'KAUCJOMAT');
  fitText(ctx, topperLabel, W - 130, { size: 66, min: 28, weight: 700, family: 'Fredoka, Arial Black, sans-serif' });
  ctx.fillText(topperLabel, W / 2, H / 2 + 3);
  // little bulbs
  for (const x of [40, W - 40]) {
    ctx.fillStyle = '#fff2b0'; ctx.beginPath(); ctx.arc(x, H / 2, 8, 0, 7); ctx.fill();
    ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 2; ctx.stroke();
  }
  return toTexture(c, { wrap: false, anisotropy: 8 });
}

export function makeSideDecalTexture() {
  const W = 256, H = 320; const c = makeCanvas(W, H); const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  // sticker circle
  ctx.fillStyle = '#fbf1d8'; ctx.beginPath(); ctx.arc(W / 2, 108, 78, 0, 7); ctx.fill();
  ctx.strokeStyle = '#0e372b'; ctx.lineWidth = 7; ctx.stroke();
  ctx.fillStyle = '#1f9b63'; ctx.font = '700 88px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('♻', W / 2, 116);
  ctx.fillStyle = '#fbf1d8';
  const decalEco = getMachineText('decalEco', '100% EKO');
  fitText(ctx, decalEco, W - 26, { size: 34, min: 16, weight: 700, family: 'Fredoka, Arial, sans-serif' });
  ctx.fillText(decalEco, W / 2, 228);
  ctx.fillStyle = '#d5f7e0';
  const decalLine1 = getMachineText('decalLine1', 'PUSZKA ZNÓW JEST');
  const decalLine2 = getMachineText('decalLine2', 'PUSZKĄ');
  fitText(ctx, decalLine1, W - 22, { size: 19, min: 11, weight: 700, family: 'Nunito, Arial, sans-serif' });
  ctx.fillText(decalLine1, W / 2, 262);
  fitText(ctx, decalLine2, W - 22, { size: 19, min: 11, weight: 700, family: 'Nunito, Arial, sans-serif' });
  ctx.fillText(decalLine2, W / 2, 286);
  return toTexture(c, { wrap: false, anisotropy: 8 });
}

export function drawPriceBanner(canvas, value, friendly, bottleFriendly = null) {
  const ctx = canvas.getContext('2d'); const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffd23f'; roundRect(ctx, 5, 5, W - 10, H - 10, 22); ctx.fill();
  ctx.strokeStyle = '#0e372b'; ctx.lineWidth = 6; roundRect(ctx, 5, 5, W - 10, H - 10, 22); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#0e372b';
  const template = bottleFriendly
    ? getMachineText('priceBanner', '{friendly} puszka · {bottle} butelka')
    : getMachineText('priceSingle', '{friendly} / puszka');
  const main = interpolate(template, { friendly, bottle: bottleFriendly || '' });
  fitText(ctx, main, W - 56, { size: 58, min: 18, weight: 700, family: 'Fredoka, Arial Black, sans-serif' });
  ctx.fillText(main, W / 2, H / 2 + 4);
}

export function drawScreenTexture(canvas, mode, sub = '') {
  const ctx = canvas.getContext('2d'); const W = canvas.width, H = canvas.height;
  ctx.fillStyle = '#041712'; ctx.fillRect(0, 0, W, H);
  // scanline texture
  ctx.fillStyle = 'rgba(90,255,170,0.05)';
  for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1);
  const green = '#7dffab', amber = '#ffe066';
  ctx.strokeStyle = 'rgba(125,255,171,0.45)'; ctx.lineWidth = 4; roundRect(ctx, 5, 5, W - 10, H - 10, 16); ctx.stroke();
  // status dot
  ctx.fillStyle = mode === 'deposit' ? amber : green;
  ctx.beginPath(); ctx.arc(40, 40, 10, 0, 7); ctx.fill();
  // header label
  ctx.fillStyle = green; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const header = getMachineText('screenOnline', 'ZWROTPOL MEGA ONLINE');
  fitText(ctx, header, W - 82, { size: 24, min: 13, weight: 700, family: 'Fredoka, Arial, sans-serif' });
  ctx.fillText(header, 62, 41);
  // main text
  ctx.textAlign = 'center';
  ctx.fillStyle = mode === 'deposit' ? amber : '#c8ffd9';
  const big = getMachineText(mode === 'deposit' ? 'screenDeposit' : 'screenIdle',
    mode === 'deposit' ? 'PRZYJMUJĘ ZWROTY' : 'GOTOWY DO ZWROTU');
  fitText(ctx, big, W - 60, { size: 46, min: 20, weight: 700, family: 'Fredoka, Arial Black, sans-serif' });
  ctx.fillText(big, W / 2, 92);
  const subText = sub || getMachineText(mode === 'deposit' ? 'screenSubDeposit' : 'screenSubIdle', '');
  if (subText) {
    ctx.fillStyle = 'rgba(200,255,217,0.75)';
    fitText(ctx, subText, W - 60, { size: 20, min: 11, weight: 700, family: 'Nunito, Arial, sans-serif' });
    ctx.fillText(subText, W / 2, 130);
  }
  // corner brackets
  ctx.strokeStyle = green; ctx.lineWidth = 4;
  const b = 22;
  for (const [x, y, dx, dy] of [[18, 18, 1, 1], [W - 18, 18, -1, 1], [18, H - 18, 1, -1], [W - 18, H - 18, -1, -1]]) {
    ctx.beginPath(); ctx.moveTo(x + dx * b, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * b); ctx.stroke();
  }
}

export function makeZoneArrowTexture() {
  const S = 128; const c = makeCanvas(S, S); const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  ctx.fillStyle = 'rgba(255,224,90,0.92)';
  ctx.beginPath(); ctx.moveTo(S / 2, 12); ctx.lineTo(S - 18, 62); ctx.lineTo(S / 2 + 22, 62); ctx.lineTo(S / 2 + 22, 116);
  ctx.lineTo(S / 2 - 22, 116); ctx.lineTo(S / 2 - 22, 62); ctx.lineTo(18, 62); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(80,60,10,0.55)'; ctx.lineWidth = 5; ctx.stroke();
  return toTexture(c, { srgb: true, wrap: false, anisotropy: 4 });
}
