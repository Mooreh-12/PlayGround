// Shared low-level drawing helpers.
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;

export function rgba(hex, a = 1) {
  if (!hex) return `rgba(0,0,0,${a})`;
  if (hex.startsWith('rgb')) return hex;
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const r = parseInt(n.slice(0, 2), 16), g = parseInt(n.slice(2, 4), 16), b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function ellipse(ctx, x, y, rx, ry, fill, stroke, lw = 1) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function poly(ctx, pts, fill, stroke, lw = 1) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, lw = 1, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineCap = cap;
  ctx.stroke();
}

export function glow(ctx, x, y, r, color, alpha = 0.5) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(color, alpha));
  g.addColorStop(0.45, rgba(color, alpha * 0.45));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}

export function groundShadow(ctx, x, y, rx, ry, a = 0.28) {
  ctx.fillStyle = `rgba(4,9,8,${a})`;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
}

export function vGrad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [p, c] of stops) g.addColorStop(p, c);
  return g;
}

export function leafCluster(ctx, x, y, r, base, mid, light, seed = 1) {
  const blobs = [
    [0, 0, 1], [-0.62, 0.12, 0.72], [0.6, 0.1, 0.74], [-0.3, -0.52, 0.68], [0.34, -0.46, 0.66],
  ];
  // One path + one fill per colour instead of 17 separate fill() calls per
  // cluster: same foliage, far fewer canvas commands on mobile GPUs.
  const blobsPath = (ox, oy, scale, alpha) => {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    for (const [dx, dy, s] of blobs) {
      const bx = x + dx * r + ox, by = y + dy * r + oy, br = r * s * scale;
      ctx.moveTo(bx + br, by);
      ctx.arc(bx, by, br, 0, TAU);
    }
    ctx.fill();
  };
  ctx.fillStyle = base; blobsPath(0, 0, 1, 1);
  ctx.fillStyle = mid; blobsPath(-r * 0.08, -r * 0.16, 0.8, 1);
  ctx.fillStyle = light;
  ctx.globalAlpha = 0.75;
  ctx.beginPath();
  for (let i = 0; i < 7; i++) {
    const a = seed * 1.7 + i * 2.4;
    const d = r * (0.15 + 0.55 * ((Math.sin(seed * 3.1 + i * 5.3) + 1) / 2));
    const rr = r * (0.14 + 0.12 * ((Math.sin(seed + i * 2.2) + 1) / 2));
    const lx = x + Math.cos(a) * d - r * 0.1, ly = y + Math.sin(a) * d - r * 0.22;
    ctx.moveTo(lx + rr, ly);
    ctx.arc(lx, ly, rr, 0, TAU);
  }
  ctx.fill();
  ctx.globalAlpha = 1;
}
