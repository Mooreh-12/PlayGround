// Wspólne narzędzia rysowania scen (Canvas 2D)
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;

export function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, fill) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function strokeRR(ctx, x, y, w, h, r, stroke, lw = 1) {
  rr(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.stroke();
}

export function glow(ctx, x, y, r, color, alpha = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
  ctx.restore();
}

export function sky(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [p, c] of stops) g.addColorStop(p, c);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function stars(ctx, w, hy, t, count = 90, seed = 1, color = '#fff5dc') {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = hash(i * 3.1 + seed) * w;
    const y = hash(i * 7.7 + seed + 13) * hy * 0.86;
    const r = 0.6 + hash(i * 1.9 + seed + 5) * 1.3;
    const tw = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * (0.6 + hash(i + 50) * 1.7) + i * 2.1), 2);
    ctx.globalAlpha = tw;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    if (r > 1.45) {
      ctx.globalAlpha = tw * 0.5;
      ctx.fillRect(x - r * 2.6, y - 0.4, r * 5.2, 0.8);
      ctx.fillRect(x - 0.4, y - r * 2.6, 0.8, r * 5.2);
    }
  }
  ctx.restore();
}

export function cloud(ctx, x, y, s, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, s * 1.55, s * 0.3, 0, 0, TAU);
  ctx.ellipse(x - s * 0.72, y - s * 0.16, s * 0.6, s * 0.34, 0, 0, TAU);
  ctx.ellipse(x + s * 0.05, y - s * 0.3, s * 0.72, s * 0.46, 0, 0, TAU);
  ctx.ellipse(x + s * 0.82, y - s * 0.12, s * 0.56, s * 0.3, 0, 0, TAU);
  ctx.ellipse(x - s * 0.15, y - s * 0.06, s * 0.9, s * 0.34, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

// Parametryczna linia wzgórz wypełniona aż do closeY
export function ridge(ctx, w, baseY, amp, phase, freq, fill, closeY, opts = {}) {
  const { step = 22, sharp = 1, tilt = 0 } = opts;
  ctx.beginPath();
  ctx.moveTo(-10, closeY);
  for (let x = -10; x <= w + 10; x += step) {
    const s = Math.sin(x * freq + phase) * 0.55 + Math.sin(x * freq * 2.17 + phase * 1.6) * 0.28 + Math.sin(x * freq * 4.3 + phase * 0.7) * 0.12;
    const y = baseY - amp * Math.sign(s) * Math.pow(Math.abs(s), sharp) - tilt * (x / w);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w + 10, closeY);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function reflectionColumn(ctx, x, topY, botY, color, t, widthBase, alpha, seed = 0, strips = 22) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < strips; i++) {
    const f = i / (strips - 1);
    const y = topY + (botY - topY) * Math.pow(f, 1.25);
    const w = widthBase * (0.35 + f * 1.65) * (0.68 + 0.32 * Math.sin(t * 1.5 + i * 1.9 + seed));
    const off = Math.sin(t * 0.9 + i * 2.3 + seed) * widthBase * 0.22 * (0.2 + f);
    const h = 2 + f * 4.2;
    ctx.globalAlpha = alpha * (1 - f * 0.82) * (0.7 + 0.3 * Math.sin(t * 2.1 + i + seed));
    rr(ctx, x + off - w / 2, y, w, h, h / 2);
    ctx.fill();
  }
  ctx.restore();
}

export function waveLines(ctx, w, hy, h, t, color, rows = 7, alpha = 0.18, passes = 2, seed = 0) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < rows; i++) {
    const f = (i + 0.5) / rows;
    const y = hy + 5 + (h - hy) * Math.pow(f, 1.32);
    const amp = 1 + f * 3.4;
    const lw = 0.8 + f * 1.7;
    for (let k = 0; k < passes; k++) {
      ctx.globalAlpha = alpha * (0.45 + f * 0.55) * (k === 0 ? 1 : 0.65);
      ctx.strokeStyle = color;
      ctx.lineWidth = lw * (k === 0 ? 1 : 0.7);
      ctx.setLineDash([(22 + f * 80) * (0.8 + hash(i * 5 + k) * 0.6), (26 + f * 70) * (0.8 + hash(i * 9 + k) * 0.5)]);
      ctx.lineDashOffset = -(t * (10 + f * 22) + i * 67 + k * 43 + seed * 19);
      ctx.beginPath();
      const phase = t * (0.4 + f * 0.6) + i * 1.7 + k * 2.1 + seed;
      for (let x = -20; x <= w + 20; x += 18) {
        const yy = y + Math.sin(x * 0.021 + phase) * amp + Math.sin(x * 0.047 - phase * 1.4) * amp * 0.45 + (k === 2 ? 4 : 0);
        if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function birds(ctx, w, hy, t, color, count = 4, seed = 1) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.7;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const speed = 10 + hash(i + seed) * 12;
    const x = ((hash(i + seed + 7) * w + t * speed) % (w + 80)) - 40;
    const y = hy * (0.18 + hash(i + seed + 3) * 0.3) + Math.sin(t * 0.5 + i) * 8;
    const s = 4 + hash(i + seed + 11) * 4;
    const flap = Math.sin(t * 4.5 + i * 1.7) * 0.55;
    ctx.globalAlpha = 0.55 + hash(i + seed + 9) * 0.25;
    ctx.beginPath();
    ctx.moveTo(x - s, y + s * (0.15 + flap));
    ctx.quadraticCurveTo(x - s * 0.45, y - s * 0.35, x, y);
    ctx.quadraticCurveTo(x + s * 0.45, y - s * 0.35, x + s, y + s * (0.15 + flap));
    ctx.stroke();
  }
  ctx.restore();
}

export function pine(ctx, x, y, h, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(x - h * 0.035, y - h * 0.18, h * 0.07, h * 0.2);
  for (let i = 0; i < 4; i++) {
    const top = y - h + i * h * 0.19;
    const bottom = y - h * 0.12 - (3 - i) * h * 0.06;
    const spread = h * (0.14 + i * 0.065);
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.quadraticCurveTo(x + spread * 0.4, (top + bottom) / 2, x + spread, bottom);
    ctx.quadraticCurveTo(x, bottom - h * 0.035, x - spread, bottom);
    ctx.quadraticCurveTo(x - spread * 0.4, (top + bottom) / 2, x, top);
    ctx.fill();
  }
  ctx.restore();
}

export function palm(ctx, x, y, h, lean, color, t, alpha = 1, scale = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(2, h * 0.065);
  const topX = x + lean * h;
  const topY = y - h;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * h * 0.25, y - h * 0.55, topX, topY);
  ctx.stroke();
  const sway = Math.sin(t * 1.1 + x * 0.01) * 0.06;
  for (let i = 0; i < 7; i++) {
    const ang = -Math.PI + (i / 6) * Math.PI + sway;
    const len = h * (0.38 + (i % 2) * 0.08) * scale;
    const ex = topX + Math.cos(ang) * len;
    const ey = topY + Math.sin(ang) * len * 0.62 + len * 0.22;
    const cx = topX + Math.cos(ang) * len * 0.55;
    const cy = topY + Math.sin(ang) * len * 0.72 - len * 0.1;
    ctx.lineWidth = Math.max(2, h * 0.055);
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(cx, cy, ex, ey);
    ctx.stroke();
  }
  ctx.restore();
}

export function reeds(ctx, x, baseY, count, height, u, t, colors, seed = 1, spread = 60) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const ox = x + (hash(i + seed) - 0.5) * spread * u;
    const hh = height * u * (0.55 + hash(i + seed + 30) * 0.6);
    const sway = Math.sin(t * 1.25 + i * 0.9 + seed) * 4.5 * u + Math.sin(t * 2.1 + i) * 1.4 * u;
    const tipX = ox + sway + (hash(i + seed + 9) - 0.5) * 16 * u;
    const tipY = baseY - hh;
    ctx.strokeStyle = colors[i % colors.length];
    ctx.lineWidth = Math.max(1.2, (2.2 + hash(i + seed + 3) * 2.2) * u);
    ctx.beginPath();
    ctx.moveTo(ox, baseY + 6 * u);
    ctx.quadraticCurveTo(ox + sway * 0.35, baseY - hh * 0.55, tipX, tipY);
    ctx.stroke();
    if (hash(i + seed + 17) > 0.55) {
      // pałka trzciny
      const cx = ox + (tipX - ox) * 0.78;
      const cy = baseY - hh * 0.78;
      ctx.fillStyle = colors[colors.length - 1];
      ctx.beginPath();
      ctx.ellipse(cx, cy, 4.2 * u, 13 * u, Math.atan2(tipY - cy, tipX - cx) + Math.PI / 2, 0, TAU);
      ctx.fill();
    }
    // liść
    const lf = 0.35 + hash(i + seed + 22) * 0.3;
    const lx = ox + (tipX - ox) * lf;
    const ly = baseY - hh * lf;
    const dir = hash(i + seed + 12) > 0.5 ? 1 : -1;
    ctx.fillStyle = colors[(i + 1) % colors.length];
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.quadraticCurveTo(lx + dir * 22 * u, ly - 12 * u, lx + dir * 38 * u, ly + 4 * u);
    ctx.quadraticCurveTo(lx + dir * 20 * u, ly + 2 * u, lx, ly);
    ctx.fill();
  }
  ctx.restore();
}

export function lilyPad(ctx, x, y, r, t, color, flower) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4 + x * 0.05) * 1.5);
  ctx.rotate(Math.sin(t * 0.5 + x) * 0.08);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r, 0.35, TAU - 0.25);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.72, 0.6, TAU - 0.6);
  ctx.stroke();
  if (flower) {
    ctx.fillStyle = '#ffb6c9';
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * r * 0.22, -r * 0.12 + Math.sin(a) * r * 0.14, r * 0.22, r * 0.12, a, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#ffe48a';
    ctx.beginPath();
    ctx.arc(0, -r * 0.12, r * 0.13, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

export function lantern(ctx, x, y, u, t, glowColor = '#ffd27a') {
  ctx.save();
  const flicker = 0.86 + 0.14 * Math.sin(t * 9) * Math.sin(t * 3.7 + 1);
  glow(ctx, x, y, 110 * u, glowColor, 0.42 * flicker);
  glow(ctx, x, y, 42 * u, '#fff2c4', 0.55 * flicker);
  // łańcuszek
  ctx.strokeStyle = '#2a2028';
  ctx.lineWidth = 2.2 * u;
  ctx.beginPath();
  ctx.moveTo(x, y - 28 * u);
  ctx.lineTo(x, y - 15 * u);
  ctx.stroke();
  // daszek
  ctx.fillStyle = '#3b2930';
  ctx.beginPath();
  ctx.moveTo(x - 13 * u, y - 12 * u);
  ctx.lineTo(x, y - 22 * u);
  ctx.lineTo(x + 13 * u, y - 12 * u);
  ctx.closePath();
  ctx.fill();
  // szkło
  const g = ctx.createLinearGradient(0, y - 12 * u, 0, y + 14 * u);
  g.addColorStop(0, '#fff7d1');
  g.addColorStop(1, '#ffb84f');
  fillRR(ctx, x - 8 * u, y - 12 * u, 16 * u, 26 * u, 5 * u, g);
  strokeRR(ctx, x - 8 * u, y - 12 * u, 16 * u, 26 * u, 5 * u, 'rgba(58,38,40,.85)', 2.2 * u);
  ctx.beginPath();
  ctx.moveTo(x, y - 12 * u); ctx.lineTo(x, y + 14 * u);
  ctx.strokeStyle = 'rgba(58,38,40,.55)'; ctx.lineWidth = 1.6 * u; ctx.stroke();
  ctx.fillStyle = '#3b2930';
  fillRR(ctx, x - 11 * u, y + 12 * u, 22 * u, 5 * u, 2.5 * u, '#3b2930');
  ctx.restore();
}

export function drawBoatBack(ctx, cx, deckY, u, pal, t) {
  ctx.save();
  ctx.translate(cx, deckY);
  ctx.scale(u, u);
  // cień na wodzie
  ctx.fillStyle = 'rgba(2,18,26,.35)';
  ctx.beginPath();
  ctx.ellipse(0, 46, 150, 15, 0, 0, TAU);
  ctx.fill();
  // wnętrze
  ctx.fillStyle = pal.inner;
  ctx.beginPath();
  ctx.ellipse(0, -8, 140, 17, 0, 0, TAU);
  ctx.fill();
  // burta
  const g = ctx.createLinearGradient(0, -10, 0, 52);
  g.addColorStop(0, pal.hullTop);
  g.addColorStop(1, pal.hull);
  ctx.beginPath();
  ctx.moveTo(-152, -8);
  ctx.bezierCurveTo(-132, 30, -82, 52, 0, 52);
  ctx.bezierCurveTo(82, 52, 132, 30, 152, -8);
  ctx.bezierCurveTo(110, 9, -110, 9, -152, -8);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();
  // deski
  ctx.strokeStyle = 'rgba(8,22,28,.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-134, 17); ctx.quadraticCurveTo(0, 40, 134, 17);
  ctx.moveTo(-104, 35); ctx.quadraticCurveTo(0, 51, 104, 35);
  ctx.stroke();
  // listwa
  ctx.strokeStyle = pal.rim;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-150, -8);
  ctx.bezierCurveTo(-110, 9, 110, 9, 150, -8);
  ctx.stroke();
  // dziób – refleks
  ctx.strokeStyle = pal.stripe;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-132, 18);
  ctx.quadraticCurveTo(0, 39, 132, 18);
  ctx.stroke();
  ctx.restore();
}

export function drawBoatFront(ctx, cx, deckY, u, pal, t) {
  ctx.save();
  ctx.translate(cx, deckY);
  ctx.scale(u, u);
  // przednia listwa zasłaniająca nogi
  ctx.strokeStyle = pal.rim;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-151, -8);
  ctx.bezierCurveTo(-110, 9, 110, 9, 151, -8);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-135, -8);
  ctx.bezierCurveTo(-96, 3, 96, 3, 135, -8);
  ctx.stroke();
  // fala przy burcie
  ctx.strokeStyle = pal.foam || 'rgba(230,250,250,.45)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let k = 0; k < 2; k++) {
    ctx.globalAlpha = 0.5 - k * 0.18;
    ctx.beginPath();
    for (let x = -150; x <= 150; x += 12) {
      const y = 48 + k * 8 + Math.sin(x * 0.045 + t * 2.2 + k * 1.8) * 3.2;
      if (x === -150) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawAngler(ctx, cx, feetY, u, look, t, bend = 0) {
  ctx.save();
  ctx.translate(cx, feetY);
  ctx.scale(u, u);

  const hand = { x: -27, y: -71 };
  const baseAng = Math.atan2(-75, -192);
  const ang = baseAng - bend;
  const len = 206;
  const tip = { x: hand.x + Math.cos(ang) * len, y: hand.y + Math.sin(ang) * len };

  // szalik – powiewający koniec
  const sway = Math.sin(t * 2.4) * 5;
  ctx.fillStyle = look.scarf;
  ctx.beginPath();
  ctx.moveTo(-8, -93);
  ctx.bezierCurveTo(-22, -89, -30, -80 + sway * 0.3, -40 - sway * 0.35, -72 + sway);
  ctx.lineTo(-33 - sway * 0.3, -66 + sway);
  ctx.bezierCurveTo(-23, -77, -14, -84, -1, -89);
  ctx.closePath();
  ctx.fill();

  // nogi
  fillRR(ctx, -16, -49, 14, 47, 6, look.pants);
  fillRR(ctx, 2, -49, 14, 47, 6, look.pantsDark);
  fillRR(ctx, -20, -11, 21, 12, 5, look.boots);
  fillRR(ctx, 0, -11, 21, 12, 5, look.boots);
  ctx.fillStyle = 'rgba(255,255,255,.12)';
  ctx.fillRect(-19, -11, 18, 2.5);
  ctx.fillRect(1, -11, 18, 2.5);

  // kurtka
  const jg = ctx.createLinearGradient(0, -98, 0, -42);
  jg.addColorStop(0, look.jacket);
  jg.addColorStop(1, look.jacketDark);
  rr(ctx, -21, -97, 42, 55, 16);
  ctx.fillStyle = jg;
  ctx.fill();
  // zamek / poła
  ctx.strokeStyle = 'rgba(8,20,28,.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-3, -90); ctx.lineTo(-3, -46);
  ctx.stroke();
  // pasek
  fillRR(ctx, -21, -54, 42, 6, 2, 'rgba(20,20,28,.35)');
  fillRR(ctx, -24, -56, 8, 10, 2, look.band);

  // futrzany kołnierz
  if (look.fur) {
    ctx.fillStyle = '#f3e7d3';
    ctx.beginPath();
    ctx.ellipse(0, -94, 27, 10, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(160,135,105,.25)';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(-18 + i * 9, -95 + (i % 2) * 3, 2.4, 0, TAU);
      ctx.fill();
    }
  }

  // szalik pod szyją
  fillRR(ctx, -18, -101, 36, 10, 5, look.scarf);
  ctx.fillStyle = 'rgba(255,255,255,.22)';
  fillRR(ctx, -14, -100, 28, 2.5, 1.5, 'rgba(255,255,255,.22)');

  // głowa
  ctx.fillStyle = look.skin;
  ctx.beginPath();
  ctx.arc(-1, -112, 15, 0, TAU);
  ctx.fill();
  // ucho / włosy
  ctx.fillStyle = look.hair;
  ctx.beginPath();
  ctx.arc(8, -111, 8, -1.5, 1.5);
  ctx.fill();
  // nos
  ctx.fillStyle = look.skin;
  ctx.beginPath();
  ctx.arc(-15.5, -109, 3.2, 0, TAU);
  ctx.fill();
  // oko
  ctx.fillStyle = '#2a2024';
  ctx.beginPath();
  ctx.arc(-9, -113.5, 1.9, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-8.3, -114.2, 0.65, 0, TAU);
  ctx.fill();
  // brew
  ctx.strokeStyle = look.hair;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-13, -118.5); ctx.lineTo(-6, -118);
  ctx.stroke();
  // rumieniec
  ctx.fillStyle = 'rgba(230,95,75,.28)';
  ctx.beginPath();
  ctx.ellipse(-7, -105.5, 4, 2.4, 0, 0, TAU);
  ctx.fill();
  // broda
  if (look.beard) {
    ctx.fillStyle = look.beard;
    ctx.beginPath();
    ctx.moveTo(-15, -106);
    ctx.quadraticCurveTo(-13, -92, 0, -91);
    ctx.quadraticCurveTo(11, -93, 11, -107);
    ctx.quadraticCurveTo(4, -101, -3, -102);
    ctx.quadraticCurveTo(-9, -102, -15, -106);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = look.skin;
    ctx.beginPath();
    ctx.ellipse(-9, -102, 3.6, 1.8, 0, 0, TAU);
    ctx.fill();
  }

  // nakrycie głowy
  if (look.hatStyle === 'beanie') {
    ctx.fillStyle = look.hat;
    ctx.beginPath();
    ctx.moveTo(-17, -121);
    ctx.bezierCurveTo(-19, -144, 19, -144, 17, -121);
    ctx.closePath();
    ctx.fill();
    fillRR(ctx, -19, -125, 38, 9, 4, look.hatDark);
    ctx.fillStyle = look.band;
    ctx.beginPath();
    ctx.arc(-1, -144, 6, 0, TAU);
    ctx.fill();
  } else {
    const brim = look.hatStyle === 'bucket' ? 25 : 31;
    ctx.fillStyle = look.hatDark;
    ctx.beginPath();
    ctx.ellipse(-1, -120, brim, 7.5, -0.04, 0, TAU);
    ctx.fill();
    ctx.fillStyle = look.hat;
    ctx.beginPath();
    ctx.moveTo(-17, -121);
    ctx.bezierCurveTo(-17, look.hatStyle === 'bucket' ? -137 : -144, 15, look.hatStyle === 'bucket' ? -137 : -144, 15, -121);
    ctx.closePath();
    ctx.fill();
    fillRR(ctx, -17, -128, 32, 6, 3, look.band);
    ctx.strokeStyle = 'rgba(40,25,20,.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-12, -136); ctx.quadraticCurveTo(-1, -140, 9, -135);
    ctx.stroke();
  }

  // wędka
  ctx.strokeStyle = '#2c1d23';
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  const rodCurve = bend * 0.6;
  const ctrlX = hand.x + Math.cos(ang) * len * 0.52 - Math.sin(ang) * rodCurve * 60;
  const ctrlY = hand.y + Math.sin(ang) * len * 0.52 + Math.cos(ang) * rodCurve * 60;
  ctx.beginPath();
  ctx.moveTo(hand.x + 12, hand.y + 5);
  ctx.quadraticCurveTo(ctrlX, ctrlY, tip.x, tip.y);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,205,150,.35)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(hand.x + 10, hand.y + 3);
  ctx.quadraticCurveTo(ctrlX, ctrlY - 1.5, tip.x, tip.y - 1.2);
  ctx.stroke();
  // kołowrotek
  ctx.fillStyle = '#d8a14b';
  ctx.beginPath();
  ctx.arc(hand.x + Math.cos(ang) * 24, hand.y + Math.sin(ang) * 24, 8, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#6d4726';
  ctx.beginPath();
  ctx.arc(hand.x + Math.cos(ang) * 24, hand.y + Math.sin(ang) * 24, 3.4, 0, TAU);
  ctx.fill();
  // żyłka przy tipie
  ctx.strokeStyle = 'rgba(255,248,230,.8)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(tip.x - 2, tip.y + 4, 3, 0, TAU);
  ctx.stroke();

  // ręce
  ctx.strokeStyle = look.jacketDark;
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(8, -86);
  ctx.quadraticCurveTo(-8, -76, hand.x + 3, hand.y + 2);
  ctx.stroke();
  ctx.strokeStyle = look.jacket;
  ctx.beginPath();
  ctx.moveTo(-4, -86);
  ctx.quadraticCurveTo(-17, -77, hand.x, hand.y);
  ctx.stroke();
  ctx.fillStyle = look.skin;
  ctx.beginPath();
  ctx.arc(hand.x, hand.y, 6, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(30,20,20,.12)';
  ctx.beginPath();
  ctx.arc(hand.x - 1.5, hand.y + 1.5, 3.6, 0, TAU);
  ctx.fill();

  ctx.restore();

  return {
    tip: { x: cx + tip.x * u, y: feetY + tip.y * u },
    hand: { x: cx + hand.x * u, y: feetY + hand.y * u },
  };
}

export const ANGLER_LOOKS = {
  bay: { jacket: '#1e7077', jacketDark: '#15535b', pants: '#2c3650', pantsDark: '#232b41', boots: '#3b2624', skin: '#f0b98c', hair: '#5a3b2c', hat: '#e7b85f', hatDark: '#c89445', band: '#c95a45', scarf: '#ff7657', beard: '#ecdfcb', hatStyle: 'straw', fur: false },
  reeds: { jacket: '#54794b', jacketDark: '#3c5c39', pants: '#3c4335', pantsDark: '#2f352a', boots: '#4a3227', skin: '#f0bb90', hair: '#6a4a32', hat: '#cb9b58', hatDark: '#a6773d', band: '#6d4631', scarf: '#ffd27a', beard: '#d9b990', hatStyle: 'straw', fur: false },
  reef: { jacket: '#ef6a55', jacketDark: '#c84c42', pants: '#eadfc4', pantsDark: '#d3c6a8', boots: '#8a5a3a', skin: '#e8a774', hair: '#3a2a24', hat: '#f2d592', hatDark: '#d1b06a', band: '#1c8b96', scarf: '#1fa8b8', beard: null, hatStyle: 'bucket', fur: false },
  deep: { jacket: '#2c4a7d', jacketDark: '#20365f', pants: '#1b2540', pantsDark: '#151d33', boots: '#12172a', skin: '#edc19d', hair: '#3a2c45', hat: '#f1be5f', hatDark: '#ca963f', band: '#24345e', scarf: '#ffd27a', beard: '#dad2ca', hatStyle: 'bucket', fur: false },
  ice: { jacket: '#d9853a', jacketDark: '#b3672b', pants: '#27354d', pantsDark: '#1d283c', boots: '#2a1f20', skin: '#f0bd92', hair: '#5a3b2c', hat: '#2c5673', hatDark: '#21425b', band: '#f4e7d2', scarf: '#ffe2a6', beard: '#f4ead8', hatStyle: 'beanie', fur: true },
  volcano: { jacket: '#45233f', jacketDark: '#30172e', pants: '#1d1427', pantsDark: '#150e1d', boots: '#120c18', skin: '#c68962', hair: '#1a1118', hat: '#5a2534', hatDark: '#3d1926', band: '#ff9f43', scarf: '#ff8b3d', beard: '#b9a18e', hatStyle: 'straw', fur: false },
  crystal: { jacket: '#286a9c', jacketDark: '#1c4b78', pants: '#1a2650', pantsDark: '#141d3e', boots: '#10152e', skin: '#efc1a0', hair: '#3b3554', hat: '#d7efff', hatDark: '#9bc5e0', band: '#4fd8f2', scarf: '#7ff0ff', beard: null, hatStyle: 'bucket', fur: false },
  swamp: { jacket: '#55622f', jacketDark: '#3a4520', pants: '#2c3026', pantsDark: '#22261d', boots: '#3b2c22', skin: '#dcb086', hair: '#4a3a28', hat: '#7a663c', hatDark: '#57472a', band: '#c8a94d', scarf: '#d9c26a', beard: '#b8a27c', hatStyle: 'straw', fur: false },
  mirror: { jacket: '#7a6aa8', jacketDark: '#584a82', pants: '#d8d0e6', pantsDark: '#b6accd', boots: '#66577c', skin: '#f1c3a0', hair: '#e3d5ef', hat: '#f5e8cc', hatDark: '#cfbd9c', band: '#e8b68a', scarf: '#ffd9c2', beard: null, hatStyle: 'bucket', fur: false },
  starlight: { jacket: '#3b2f8a', jacketDark: '#281f63', pants: '#181a45', pantsDark: '#111333', boots: '#0c0c24', skin: '#f0c1a0', hair: '#b9b6ff', hat: '#f2c35c', hatDark: '#c28f37', band: '#6f5cff', scarf: '#79f0ff', beard: '#e8ddff', hatStyle: 'beanie', fur: true },
};
