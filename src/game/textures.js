import * as THREE from 'three';

const cache = new Map();

function canvasTexture(key, size, draw) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cache.set(key, tex);
  return tex;
}

export function glowTexture(color = '#ffffff') {
  return canvasTexture(`glow:${color}`, 128, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.22, color);
    g.addColorStop(0.55, hexToRgba(color, 0.32));
    g.addColorStop(1, hexToRgba(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });
}

export function ringTexture(color = '#ffffff') {
  return canvasTexture(`ring:${color}`, 256, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    ctx.translate(s / 2, s / 2);
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.4;
    ctx.setLineDash([12, 18]);
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.28, 0, Math.PI * 2);
    ctx.stroke();
  });
}

export function runeCircleTexture(color = '#b79bff') {
  return canvasTexture(`rune:${color}`, 512, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    ctx.translate(s / 2, s / 2);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    // okręgi
    [0.46, 0.4, 0.26].forEach((r, i) => {
      ctx.globalAlpha = i === 1 ? 0.65 : 0.9;
      ctx.lineWidth = i === 0 ? 8 : 4;
      ctx.beginPath();
      ctx.arc(0, 0, s * r, 0, Math.PI * 2);
      ctx.stroke();
    });
    // gwiazda / pentagram
    ctx.lineWidth = 5;
    ctx.globalAlpha = 0.8;
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      const n = 6;
      for (let i = 0; i < n; i++) {
        const a = (i * Math.PI * 2 * (k ? 2 : 1)) / n - Math.PI / 2;
        const x = Math.cos(a) * s * 0.39;
        const y = Math.sin(a) * s * 0.39;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }
    // runy
    ctx.globalAlpha = 1;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.translate(0, -s * 0.43);
      ctx.lineWidth = 4;
      ctx.beginPath();
      const kind = i % 4;
      if (kind === 0) { ctx.moveTo(-10, -12); ctx.lineTo(0, 12); ctx.lineTo(10, -12); }
      if (kind === 1) { ctx.moveTo(0, -12); ctx.lineTo(0, 12); ctx.moveTo(0, -4); ctx.lineTo(9, -12); ctx.moveTo(0, 3); ctx.lineTo(-9, 12); }
      if (kind === 2) { ctx.moveTo(-9, -10); ctx.lineTo(9, 10); ctx.moveTo(9, -10); ctx.lineTo(-9, 10); }
      if (kind === 3) { ctx.moveTo(-8, 10); ctx.lineTo(-8, -10); ctx.lineTo(8, 0); ctx.lineTo(-8, 10); }
      ctx.stroke();
      ctx.restore();
    }
    // drobne punkty
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * s * 0.48, Math.sin(a) * s * 0.48, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

export function cloudTexture() {
  return canvasTexture('cloud', 256, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    const blobs = [[128, 135, 80], [78, 150, 56], [178, 148, 60], [110, 108, 54], [156, 104, 50], [52, 162, 36], [206, 162, 38]];
    for (const [x, y, r] of blobs) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.9)');
      g.addColorStop(0.55, 'rgba(255,255,255,0.45)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
}

export function smokeTexture() {
  return canvasTexture('smoke', 128, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.75)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.3)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });
}

export function dropTexture(color = '#9fd7ff') {
  return canvasTexture(`drop:${color}`, 64, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    ctx.translate(s / 2, s / 2);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.36);
    ctx.quadraticCurveTo(s * 0.32, s * 0.05, 0, s * 0.3);
    ctx.quadraticCurveTo(-s * 0.32, s * 0.05, 0, -s * 0.36);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.ellipse(-s * 0.08, s * 0.02, s * 0.05, s * 0.12, 0.25, 0, Math.PI * 2);
    ctx.fill();
  });
}

export function bannerTexture(bg = '#4a1f35', accent = '#e7c46a', glyph = '✦') {
  return canvasTexture(`banner:${bg}:${accent}:${glyph}`, 128, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, bg);
    g.addColorStop(0.7, shade(bg, -28));
    g.addColorStop(1, shade(bg, -50));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.strokeRect(9, 9, s - 18, s - 18);
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, s - 36, s - 36);
    ctx.fillStyle = accent;
    ctx.font = 'bold 56px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(glyph, s / 2, s / 2 + 3);
    // zakładki na dole
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.moveTo(0, s);
    ctx.lineTo(s, s);
    ctx.lineTo(s, s - 14);
    ctx.lineTo(s / 2, s - 26);
    ctx.lineTo(0, s - 14);
    ctx.closePath();
    ctx.fill();
  });
}

export function woodTexture() {
  return canvasTexture('wood', 256, (ctx, s) => {
    ctx.fillStyle = '#6e4d2d';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = `rgba(${30 + Math.random() * 40},${20 + Math.random() * 24},${10 + Math.random() * 14},${0.14 + Math.random() * 0.25})`;
      ctx.lineWidth = 1 + Math.random() * 3;
      const y = Math.random() * s;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(s * 0.3, y + Math.random() * 16 - 8, s * 0.6, y + Math.random() * 16 - 8, s, y + Math.random() * 10 - 5);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(25,14,8,0.55)';
    ctx.lineWidth = 4;
    for (let x = 0; x <= s; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, s); ctx.stroke();
    }
  });
}

export function hexToRgba(hex, alpha) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

function shade(hex, amt) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `rgb(${r},${g},${b})`;
}
