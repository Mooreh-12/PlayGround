// Creatures of Eldoria — every monster is drawn procedurally.
import { TAU, rgba, roundRect, ellipse, poly, line, glow, groundShadow } from './art-common.js?v=20261228-1';

// ── small critters ───────────────────────────────────────────────
function rat(ctx, m, t) {
  const hop = Math.abs(Math.sin(m.phase)) * 1.8;
  ctx.translate(0, -hop);
  ctx.strokeStyle = '#b9826d'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const tw = Math.sin(t * 6 + m.phase) * 4;
  ctx.beginPath(); ctx.moveTo(-13, -12); ctx.bezierCurveTo(-24, -8 + tw, -29, -19, -35, -9 + tw); ctx.stroke();
  const sw = Math.sin(m.phase) * 3;
  ctx.fillStyle = '#5f4538';
  for (const [lx, ph] of [[-8, 1], [8, -1]]) { roundRect(ctx, lx + sw * ph, -7, 4, 8, 2); ctx.fill(); }
  const bg = ctx.createLinearGradient(0, -23, 0, -3); bg.addColorStop(0, '#9c7b64'); bg.addColorStop(1, '#5d4638');
  ellipse(ctx, -1, -13, 15, 9, bg);
  ellipse(ctx, -4, -9, 11, 5.5, 'rgba(214,188,160,.35)');
  ellipse(ctx, 13, -16, 8.2, 7, '#846853');
  ellipse(ctx, 20, -13, 4, 3.2, '#c78f83');
  ellipse(ctx, 22.5, -13.6, 1.4, 1.4, '#3a2420');
  ellipse(ctx, 9, -22, 3.4, 3.6, '#8a6c57', '#4d372c', 1); ellipse(ctx, 15.5, -23, 3.2, 3.4, '#8a6c57', '#4d372c', 1);
  ellipse(ctx, 10, -22, 1.6, 1.9, '#d59c94'); ellipse(ctx, 16.3, -23, 1.5, 1.8, '#d59c94');
  glow(ctx, 16, -16, 6, '#ff4a3a', 0.55);
  ellipse(ctx, 16, -16, 1.5, 1.4, '#ff6a4d');
  line(ctx, 21, -12, 28, -14, 'rgba(255,240,220,.6)', 1); line(ctx, 21, -11, 28, -9, 'rgba(255,240,220,.6)', 1);
}

function goblin(ctx, m, t) {
  const step = Math.sin(m.phase) * 3;
  const bob = Math.abs(Math.sin(m.phase)) * 1.6;
  ctx.translate(0, -bob);
  // legs
  ctx.fillStyle = '#3c4a25'; roundRect(ctx, -8 + step, -17, 6, 16, 2.5); ctx.fill(); roundRect(ctx, 3 - step, -17, 6, 16, 2.5); ctx.fill();
  ctx.fillStyle = '#2a2017'; roundRect(ctx, -10 + step, -4, 9, 5, 2); ctx.fill(); roundRect(ctx, 2 - step, -4, 9, 5, 2); ctx.fill();
  // back arm
  ctx.strokeStyle = '#4f7d32'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-8, -34); ctx.lineTo(-13, -22); ctx.stroke();
  // torso + leather vest
  const bg = ctx.createLinearGradient(-10, -40, 10, -14); bg.addColorStop(0, '#7fb34b'); bg.addColorStop(1, '#3f6d2a');
  ctx.fillStyle = bg; roundRect(ctx, -10, -39, 20, 24, 7); ctx.fill();
  ctx.fillStyle = '#5b3b27'; roundRect(ctx, -9, -37, 18, 17, 4); ctx.fill();
  line(ctx, 0, -36, 0, -21, '#2f1d12', 1.4); ellipse(ctx, 0, -29, 2.2, 2.2, '#d9a94b');
  // head
  ellipse(ctx, 1, -47, 10.5, 9.5, '#6fa544');
  poly(ctx, [[-8, -50], [-24, -57], [-11, -43]], '#5c8f3b', '#2c4a20', 1.4);
  poly(ctx, [[10, -50], [25, -59], [12, -43]], '#6ea244', '#2c4a20', 1.4);
  ctx.fillStyle = '#b55b46'; ellipse(ctx, 3, -45.5, 2.2, 1.8, '#ffb23e'); ellipse(ctx, -3.6, -45.5, 2.2, 1.8, '#ffb23e');
  ellipse(ctx, 3, -45.5, 1, 1.4, '#3a1c0c'); ellipse(ctx, -3.6, -45.5, 1, 1.4, '#3a1c0c');
  ctx.strokeStyle = '#2b1b10'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-7, -49.5); ctx.lineTo(-1, -48); ctx.moveTo(8, -49.5); ctx.lineTo(2, -48); ctx.stroke();
  ctx.fillStyle = '#f3e7c9'; poly(ctx, [[0, -42], [2.2, -39], [0, -38.6], [-2.2, -39]], '#f3e7c9'); poly(ctx, [[3, -42], [4.6, -39.4], [2.8, -39]], '#f3e7c9');
  // front arm + dagger
  const sw = m.atk > 0 ? -0.7 + m.atk * 1.9 : 0.15;
  ctx.strokeStyle = '#6c9f43'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(8, -34); ctx.lineTo(13, -27); ctx.stroke();
  ctx.save(); ctx.translate(13, -27); ctx.rotate(sw);
  roundRect(ctx, -1.4, -6, 3, 8, 1.2); ctx.fillStyle = '#4a2f1b'; ctx.fill(); roundRect(ctx, -4, -7, 8, 2.4, 1); ctx.fillStyle = '#c9a04f'; ctx.fill();
  poly(ctx, [[-2.4, -7], [2.4, -7], [0, -24]], '#cdd6df', '#5d6874', 1.1); ctx.restore();
  ellipse(ctx, 13.5, -26.5, 3, 3.2, '#6fa544');
}

function boarSprite(ctx, m, t, king) {
  const run = Math.sin(m.phase) * 5;
  const bob = Math.abs(Math.sin(m.phase)) * 2.2;
  ctx.translate(0, -bob);
  if (king) glow(ctx, -4, -30, 52, '#ff5b34', 0.25 + 0.08 * Math.sin(t * 3));
  // legs
  ctx.fillStyle = king ? '#2a1c1a' : '#4a3121';
  for (const [lx, ph] of [[-21, 1], [17, -1], [-12, -1], [25, 1]]) {
    roundRect(ctx, lx + run * ph * 0.7, -17, 8, 18, 3); ctx.fill();
    ctx.fillStyle = '#1f1511'; roundRect(ctx, lx - 0.5 + run * ph * 0.7, -5, 9.5, 5.5, 2); ctx.fill(); ctx.fillStyle = king ? '#2a1c1a' : '#4a3121';
  }
  // tail
  ctx.strokeStyle = king ? '#3a2520' : '#5a3d28'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-28, -32); ctx.quadraticCurveTo(-38, -34 + Math.sin(t * 6 + m.phase) * 3, -35, -24); ctx.stroke();
  // body
  const bg = ctx.createLinearGradient(0, -50, 0, -14); bg.addColorStop(0, king ? '#5c3a2d' : '#7b5236'); bg.addColorStop(1, king ? '#2a1917' : '#40291b');
  ellipse(ctx, -3, -31, 32, 21, bg);
  ellipse(ctx, -4, -22, 25, 11, 'rgba(255,190,140,.14)');
  // mane spikes
  for (let i = 0; i < 7; i++) {
    const bx = -26 + i * 8, bh = 9 + (i % 2) * 4;
    poly(ctx, [[bx - 4, -47], [bx + 1, -49 - bh], [bx + 5, -47]], king ? (i % 2 ? '#ff6a3a' : '#3a2321') : (i % 2 ? '#3c281c' : '#523625'));
  }
  if (king) {
    // bone/iron armor plates
    ctx.strokeStyle = '#d9c8a8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-25, -39); ctx.quadraticCurveTo(-6, -55, 15, -42); ctx.moveTo(-20, -27); ctx.quadraticCurveTo(0, -42, 12, -30); ctx.stroke();
    poly(ctx, [[-2, -52], [-8, -64], [2, -57], [5, -68], [10, -56], [18, -62], [14, -50]], '#ffcf5e', '#8a531d', 1.4);
  }
  // head
  ellipse(ctx, 23, -32, 17, 15, king ? '#5a382c' : '#775036');
  ellipse(ctx, 38, -27, 10, 8.5, king ? '#3a2220' : '#8f6347');
  ellipse(ctx, 41, -26, 6.2, 5.4, '#b87c72');
  ellipse(ctx, 42, -28, 1.4, 1.6, '#2b1714'); ellipse(ctx, 42, -24, 1.4, 1.6, '#2b1714');
  glow(ctx, 30, -36, 10, '#ff5a35', 0.65 + 0.15 * Math.sin(t * 5));
  ellipse(ctx, 30, -36, 2.2, 1.9, king ? '#ffda6a' : '#ff6a45');
  ctx.fillStyle = king ? '#5c3a2d' : '#775036'; poly(ctx, [[14, -42], [18, -56], [23, -44]], '#5a3a2a', '#2a1911', 1.2);
  // tusks
  ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = king ? 4.6 : 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(37, -22); ctx.quadraticCurveTo(44, -24, 47, -38); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(31, -22); ctx.quadraticCurveTo(35, -26, 36, -35); ctx.stroke();
}

// ── canines: wolf, frost wolf, cinder hound ──────────────────────
function canine(ctx, m, t, mode) {
  const pal = mode === 'frost'
    ? { a: '#dceefb', b: '#f7fcff', c: '#7ea6c4', dark: '#4f7591', eye: '#6ff0ff', glow: '#7fe8ff' }
    : mode === 'cinder'
      ? { a: '#5a4440', b: '#3b2c2f', c: '#241b1f', dark: '#1a1316', eye: '#ffb347', glow: '#ff7a2e' }
      : { a: '#78828f', b: '#9aa4b0', c: '#4b5561', dark: '#333c47', eye: '#ffd15c', glow: '#ffd15c' };
  const run = Math.sin(m.phase) * 5;
  const bob = Math.abs(Math.sin(m.phase)) * 1.8;
  ctx.translate(0, -bob);
  glow(ctx, 0, -28, 42, pal.glow, mode === 'cinder' ? 0.26 : mode === 'frost' ? 0.16 : 0.06);
  // tail
  ctx.strokeStyle = pal.b;
  const tw = Math.sin(t * 5 + m.phase) * 5;
  if (mode === 'cinder') {
    ctx.lineWidth = 9; ctx.strokeStyle = '#ff7a2e'; ctx.beginPath(); ctx.moveTo(-25, -30); ctx.bezierCurveTo(-38, -36 + tw, -42, -52, -50, -48 + tw); ctx.stroke();
    ctx.lineWidth = 4.5; ctx.strokeStyle = '#ffe08a'; ctx.beginPath(); ctx.moveTo(-28, -31); ctx.bezierCurveTo(-38, -36 + tw, -41, -48, -47, -48 + tw); ctx.stroke();
  } else {
    ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-22, -30); ctx.quadraticCurveTo(-38, -32 + tw, -42, -44 + tw); ctx.stroke();
    ctx.strokeStyle = pal.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, -40 + tw); ctx.lineTo(-46, -46 + tw); ctx.stroke();
  }
  // back legs
  ctx.fillStyle = pal.c;
  for (const [lx, ph] of [[-20, -1], [-11, 1]]) { roundRect(ctx, lx + run * ph * 0.7, -18, 7.5, 19, 3); ctx.fill(); ctx.fillStyle = pal.dark; roundRect(ctx, lx - 0.5 + run * ph * 0.7, -5, 9, 5.5, 2); ctx.fill(); ctx.fillStyle = pal.c; }
  // body
  const bg = ctx.createLinearGradient(0, -44, 0, -14); bg.addColorStop(0, pal.b); bg.addColorStop(0.55, pal.a); bg.addColorStop(1, pal.c);
  ellipse(ctx, -4, -29, 25, 14, bg);
  // chest ruff
  ellipse(ctx, 14, -27, 11, 12, pal.b);
  // front legs
  ctx.fillStyle = pal.a;
  for (const [lx, ph] of [[11, 1], [20, -1]]) { roundRect(ctx, lx + run * ph * 0.7, -18, 7.5, 19, 3); ctx.fill(); ctx.fillStyle = pal.dark; roundRect(ctx, lx - 0.5 + run * ph * 0.7, -5, 9, 5.5, 2); ctx.fill(); ctx.fillStyle = pal.a; }
  // neck + head
  poly(ctx, [[8, -37], [17, -47], [29, -39], [20, -26]], bg);
  ellipse(ctx, 24, -39, 12, 10, pal.b);
  ellipse(ctx, 34, -35, 8, 6, pal.a);
  ellipse(ctx, 38, -34, 3, 2.6, '#241c1e');
  poly(ctx, [[17, -46], [19, -58], [26, -47]], pal.c, pal.dark, 1.2);
  poly(ctx, [[25, -47], [30, -58], [33, -44]], pal.b, pal.dark, 1.2);
  // eye + jaw
  glow(ctx, 28, -41, 11, pal.eye, mode === 'wolf' ? 0.45 : 0.75);
  ellipse(ctx, 28.5, -41, 2.3, 1.8, pal.eye);
  line(ctx, 35, -31, 43, -31, pal.dark, 1.6);
  poly(ctx, [[38, -30], [39.5, -26], [41.5, -30]], '#fff8ea');
  poly(ctx, [[34, -30], [35, -26.5], [36.8, -30]], '#fff8ea');
  if (mode === 'frost') {
    // ice spikes on back
    for (let i = 0; i < 5; i++) {
      const sx = -19 + i * 8;
      poly(ctx, [[sx - 3.5, -41], [sx + 1 + (i % 2) * 2, -54 - (i % 3) * 4], [sx + 4, -41]], i % 2 ? '#d8f4ff' : '#95d8f5', '#e9fbff', 1);
    }
    ctx.strokeStyle = 'rgba(120,220,255,.8)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-14, -35); ctx.lineTo(-4, -30); ctx.lineTo(4, -34); ctx.stroke();
  }
  if (mode === 'cinder') {
    // lava cracks + flame mane
    ctx.strokeStyle = '#ff8a3a'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-20, -36); ctx.lineTo(-12, -30); ctx.lineTo(-5, -36); ctx.lineTo(4, -29); ctx.moveTo(-15, -22); ctx.lineTo(-6, -27); ctx.lineTo(1, -21); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const fx = -18 + i * 6.5, fh = 9 + 5 * Math.abs(Math.sin(t * 7 + i * 1.4));
      poly(ctx, [[fx - 4, -40], [fx + Math.sin(t * 6 + i) * 2, -40 - fh], [fx + 4, -40]], i % 2 ? '#ff8a3a' : '#ffc65c');
    }
  }
  // attack jaw flash
  if (m.atk > 0.2 && m.atk < 0.75) {
    glow(ctx, 38, -33, 10, '#fff0b0', 0.5);
    line(ctx, 36, -33, 42, -33, '#fff4c9', 2.2);
  }
}

// ── spider ───────────────────────────────────────────────────────
function spider(ctx, m, t) {
  const wob = Math.sin(m.phase) * 2;
  ctx.translate(0, -Math.abs(Math.sin(m.phase)) * 1.5 - 4);
  // legs
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 4; i++) {
      const rx = -6 + i * 6, ry = -28;
      const sw = Math.sin(m.phase + i * 1.7 + (side > 0 ? Math.PI : 0)) * 4;
      const kx = rx + (i - 1.5) * 11 + (side > 0 ? 2 : -2), ky = ry - 20 + Math.abs(i - 1.4) * 4;
      const fx = rx + (i - 1.5) * 17 + sw, fy = -2 + Math.abs(i - 1.5) * 2;
      ctx.strokeStyle = side < 0 ? '#261822' : '#3b2534'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
    }
  }
  // abdomen
  const bg = ctx.createRadialGradient(-14, -34, 2, -9, -28, 22); bg.addColorStop(0, '#5b3a69'); bg.addColorStop(1, '#24152f');
  ellipse(ctx, -9, -28, 19, 16, bg, '#130b19', 1.6);
  // hourglass marking
  poly(ctx, [[-10, -36], [-4, -30], [-10, -24], [-16, -30]], '#ff4f5e');
  ellipse(ctx, -10, -30, 2.6, 2.6, '#ffd27a');
  // head
  ellipse(ctx, 12, -25, 10, 9, '#352237', '#160d1b', 1.5);
  glow(ctx, 13, -28, 16, '#ff4a4a', 0.4 + 0.1 * Math.sin(t * 4));
  for (const [ex, ey] of [[9, -29], [13, -30.5], [16, -27], [11, -26]]) ellipse(ctx, ex, ey, 1.7, 1.5, '#ff6b5a');
  // fangs
  ctx.strokeStyle = '#f1e3cf'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(15, -19); ctx.quadraticCurveTo(20, -16, 18, -10); ctx.moveTo(19, -21); ctx.quadraticCurveTo(25, -18, 23, -12); ctx.stroke();
}

// ── mushroom creature ─────────────────────────────────────────────
function mushroom(ctx, m, t) {
  const guard = m.def.variant === 'guardian';
  const bob = Math.sin(t * 2 + m.phase) * 1.5;
  ctx.translate(0, bob - Math.abs(Math.sin(m.phase)) * 2);
  const auraC = guard ? '#ffd45e' : '#71efd9';
  glow(ctx, 0, -34, guard ? 58 : 42, auraC, guard ? 0.3 : 0.2 + 0.06 * Math.sin(t * 3));
  // legs
  const step = Math.sin(m.phase) * 3;
  ctx.fillStyle = '#b9ad8e'; roundRect(ctx, -10 + step, -9, 7, 10, 3); ctx.fill(); roundRect(ctx, 3 - step, -9, 7, 10, 3); ctx.fill();
  ctx.fillStyle = '#6f5a3f'; roundRect(ctx, -12 + step, -2, 10, 4, 2); ctx.fill(); roundRect(ctx, 2 - step, -2, 10, 4, 2); ctx.fill();
  // body stem
  const sg = ctx.createLinearGradient(-12, 0, 12, 0); sg.addColorStop(0, '#b8ad97'); sg.addColorStop(0.5, '#f1e8d2'); sg.addColorStop(1, '#938871');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(-12, -6); ctx.quadraticCurveTo(-15, -26, -10, -40); ctx.lineTo(10, -40); ctx.quadraticCurveTo(15, -26, 12, -6); ctx.closePath(); ctx.fill();
  // arms
  ctx.strokeStyle = '#e4dac3'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const wave = Math.sin(t * 3 + m.phase) * 3;
  ctx.beginPath(); ctx.moveTo(-10, -26); ctx.quadraticCurveTo(-20, -24, -21, -31 + wave); ctx.moveTo(10, -26); ctx.quadraticCurveTo(20, -24, 21, -30 - wave); ctx.stroke();
  // face
  glow(ctx, 0, -24, 15, guard ? '#ffcf5e' : '#ff7a4a', 0.25);
  ellipse(ctx, -5, -25, 2.8, 2.2, '#2a1c17'); ellipse(ctx, 5, -25, 2.8, 2.2, '#2a1c17');
  ellipse(ctx, -4.4, -25.6, 1, 0.9, guard ? '#ffe27a' : '#ffb35e'); ellipse(ctx, 5.6, -25.6, 1, 0.9, guard ? '#ffe27a' : '#ffb35e');
  ctx.strokeStyle = '#2a1c17'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, -29.5); ctx.lineTo(-2.5, -27.5); ctx.moveTo(8, -29.5); ctx.lineTo(2.5, -27.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -17, 4.5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // cap
  const capR = guard ? 30 : 25;
  const cg = ctx.createLinearGradient(0, -68, 0, -36);
  if (guard) { cg.addColorStop(0, '#ffe694'); cg.addColorStop(0.55, '#eab34e'); cg.addColorStop(1, '#9a5a20'); }
  else { cg.addColorStop(0, '#ff8a6a'); cg.addColorStop(0.5, '#d94747'); cg.addColorStop(1, '#7d2033'); }
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.ellipse(0, -38, capR, guard ? 23 : 20, 0, Math.PI, 0); ctx.quadraticCurveTo(capR * 0.5, -33, 0, -35); ctx.quadraticCurveTo(-capR * 0.5, -33, -capR, -38); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = 'rgba(255,250,235,.86)';
  const spots = [[-15, -47, 4.6], [2, -56, 3.8], [15, -46, 4.2], [-4, -43, 3], [22, -41, 2.6], [-23, -41, 2.4]];
  for (const [dx, dy, r] of spots) { ctx.beginPath(); ctx.arc(dx * (guard ? 1.15 : 1), dy - (guard ? 5 : 0), r, 0, TAU); ctx.fill(); }
  // cap underside
  ctx.fillStyle = 'rgba(20,12,16,.4)'; ctx.beginPath(); ctx.ellipse(0, -36, capR * 0.94, 5.2, 0, 0, Math.PI); ctx.fill();
  if (guard) {
    // little crown of mushrooms & leaf mantle
    for (const [dx, dy, s] of [[-18, -58, 0.5], [18, -58, 0.45], [0, -66, 0.55]]) {
      ctx.fillStyle = '#a6f5dc'; ctx.beginPath(); ctx.ellipse(dx, dy, 9 * s, 7 * s, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#f1e8d2'; ctx.fillRect(dx - 2.2 * s, dy, 4.4 * s, 9 * s);
    }
    for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#3a8a5e' : '#246b4a'; ctx.beginPath(); ctx.ellipse(-22 + i * 9, -17 - (i % 2) * 2, 7, 3.5, i % 2 ? 0.3 : -0.3, 0, TAU); ctx.fill(); }
  }
  // spores
  for (let i = 0; i < 5; i++) { const ph = (t * 0.35 + i * 0.2) % 1; ctx.globalAlpha = (1 - ph) * 0.8; ellipse(ctx, Math.sin(i * 2.4 + t) * (18 + i * 4), -44 - ph * 32, 2, 2, guard ? '#ffe694' : '#9ffbe6'); }
  ctx.globalAlpha = 1;
}

// ── skeleton ─────────────────────────────────────────────────────
function skeleton(ctx, m, t) {
  const step = Math.sin(m.phase) * 4;
  const bob = Math.abs(Math.sin(m.phase)) * 2;
  ctx.translate(0, -bob);
  const bone = '#e8decb', shade = '#a79b86';
  // legs
  for (const [lx, ph] of [[-5, 1], [4, -1]]) {
    ctx.strokeStyle = bone; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(lx, -21); ctx.lineTo(lx + step * ph, -11); ctx.lineTo(lx + step * ph + 1, -1); ctx.stroke();
    ctx.strokeStyle = shade; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(lx + step * ph - 2, -1); ctx.lineTo(lx + step * ph + 5, -1); ctx.stroke();
  }
  // tattered skirt
  poly(ctx, [[-8, -24], [8, -24], [11, -8], [5, -13], [1, -6], [-4, -12], [-10, -6]], '#3a2f3d', '#1d1722', 1.2);
  // spine & ribs
  ctx.strokeStyle = bone; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, -43); ctx.stroke();
  ctx.lineWidth = 2.6;
  for (let i = 0; i < 4; i++) {
    const yy = -27 - i * 4.4, ww = 9 - i * 0.7;
    ctx.beginPath(); ctx.moveTo(-ww, yy); ctx.quadraticCurveTo(0, yy + 3.6, ww, yy); ctx.stroke();
  }
  // back arm
  ctx.strokeStyle = shade; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, -41); ctx.lineTo(-14, -32); ctx.lineTo(-11, -23); ctx.stroke();
  // skull
  ellipse(ctx, 0, -51, 9.2, 9.8, bone, shade, 1.3);
  ctx.fillStyle = '#171216'; ellipse(ctx, -3.5, -52, 2.8, 3.1, '#171216'); ellipse(ctx, 3.6, -52, 2.8, 3.1, '#171216');
  glow(ctx, 3.6, -51.5, 9, '#ff8a3a', 0.6); ellipse(ctx, 3.6, -51.6, 1.5, 1.7, '#ffae4d'); ellipse(ctx, -3.5, -51.6, 1.4, 1.6, '#ff9a3d');
  poly(ctx, [[0, -49], [-1.4, -46.6], [1.4, -46.8]], '#171216');
  ctx.strokeStyle = '#8b7f6c'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-5, -43); ctx.lineTo(5, -43); for (let i = -3; i <= 3; i += 2) { ctx.moveTo(i, -46); ctx.lineTo(i, -42); } ctx.stroke();
  // crack
  ctx.strokeStyle = '#6e6253'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-5, -58); ctx.lineTo(-2, -55); ctx.lineTo(-4, -53); ctx.stroke();
  // rusty sword arm
  const sw = m.atk > 0 ? -0.9 + m.atk * 2.0 : 0.25 + Math.sin(t * 2) * 0.05;
  ctx.strokeStyle = bone; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(8, -41); ctx.lineTo(13, -33); ctx.stroke();
  ctx.save(); ctx.translate(13, -33); ctx.rotate(sw);
  line(ctx, 0, 5, 0, -5, '#4a3224', 3.2);
  line(ctx, -6, -6, 6, -6, '#6f5a3e', 2.8);
  const g = ctx.createLinearGradient(-4, 0, 4, 0); g.addColorStop(0, '#6f695f'); g.addColorStop(0.5, '#c7c2b8'); g.addColorStop(1, '#7c7469');
  poly(ctx, [[-4.4, -6], [4.4, -6], [3.6, -32], [0, -38], [-3.6, -32]], g, '#443f39', 1.3);
  ctx.strokeStyle = 'rgba(170,95,45,.75)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-2, -12); ctx.lineTo(2, -15); ctx.moveTo(-1, -22); ctx.lineTo(2, -24); ctx.stroke();
  ctx.restore();
}

// ── stone / fire golem ───────────────────────────────────────────
function golem(ctx, m, t, colossus) {
  const bob = Math.sin(t * 1.7 + m.phase) * 1.2;
  ctx.translate(0, bob);
  const glowC = '#ff7a2a';
  glow(ctx, 0, -44, colossus ? 72 : 56, glowC, 0.25 + 0.09 * Math.sin(t * 3));
  // legs
  const step = Math.sin(m.phase) * 3;
  for (const [lx, ph] of [[-20, 1], [8, -1]]) {
    const g = ctx.createLinearGradient(lx, -28, lx + 16, 0); g.addColorStop(0, '#4a434c'); g.addColorStop(1, '#29242c');
    ctx.fillStyle = g; roundRect(ctx, lx + step * ph, -29, 16, 29, 5); ctx.fill(); ctx.strokeStyle = '#17141a'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#1e1a21'; roundRect(ctx, lx - 2 + step * ph, -7, 21, 8, 3.5); ctx.fill();
  }
  // back arm
  ctx.fillStyle = '#39333c'; ctx.strokeStyle = '#17141a'; ctx.lineWidth = 2;
  roundRect(ctx, -44, -58, 19, 34, 7); ctx.fill(); ctx.stroke(); ellipse(ctx, -36, -22, 12, 11, '#443d47', '#17141a', 2);
  // torso
  const tg = ctx.createLinearGradient(-28, -76, 28, -22); tg.addColorStop(0, '#6b5c62'); tg.addColorStop(0.45, '#463e47'); tg.addColorStop(1, '#28232b');
  poly(ctx, [[-27, -73], [-13, -80], [12, -79], [27, -70], [31, -42], [21, -24], [-20, -24], [-31, -44]], tg, '#17141a', 2.2);
  // facets
  poly(ctx, [[-13, -78], [4, -72], [-8, -52], [-25, -62]], 'rgba(255,200,160,.12)');
  poly(ctx, [[8, -76], [25, -68], [22, -48], [6, -56]], 'rgba(0,0,0,.16)');
  // cracks & core
  ctx.strokeStyle = glowC; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-18, -66); ctx.lineTo(-8, -55); ctx.lineTo(-14, -44); ctx.moveTo(8, -73); ctx.lineTo(13, -58); ctx.lineTo(6, -42); ctx.lineTo(14, -32); ctx.moveTo(22, -58); ctx.lineTo(18, -46); ctx.stroke();
  const cg = ctx.createRadialGradient(0, -50, 1, 0, -50, 12); cg.addColorStop(0, '#fff6ce'); cg.addColorStop(0.4, '#ffc24f'); cg.addColorStop(1, '#ff5a1f');
  glow(ctx, 0, -50, 24, '#ff8a3a', 0.6 + 0.2 * Math.sin(t * 5));
  poly(ctx, [[0, -61], [9, -52], [6, -41], [-6, -41], [-9, -52]], cg, '#7d2810', 1.5);
  // head
  poly(ctx, [[-10, -80], [-7, -93], [8, -93], [11, -80], [5, -76], [-5, -76]], '#4e4650', '#17141a', 2);
  glow(ctx, 0, -85, 20, glowC, 0.5);
  ellipse(ctx, -3.6, -85, 2.2, 1.7, '#ffd15c'); ellipse(ctx, 3.8, -85, 2.2, 1.7, '#ffd15c');
  // shoulders
  ellipse(ctx, -27, -66, 14, 11, '#4a414b', '#17141a', 2); ellipse(ctx, 27, -66, 14, 11, '#4a414b', '#17141a', 2);
  ctx.strokeStyle = glowC; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-34, -68); ctx.lineTo(-26, -63); ctx.lineTo(-20, -68); ctx.moveTo(22, -68); ctx.lineTo(29, -62); ctx.lineTo(35, -67); ctx.stroke();
  // front arm
  const raise = m.atk > 0 ? Math.sin(m.atk * Math.PI) : 0;
  ctx.save(); ctx.translate(30, -62); ctx.rotate(-raise * 0.85);
  ctx.fillStyle = '#433b45'; roundRect(ctx, -9, -2, 20, 34, 7); ctx.fill(); ctx.strokeStyle = '#17141a'; ctx.lineWidth = 2; ctx.stroke();
  ellipse(ctx, 2, 36, 14, 13, '#554c56', '#17141a', 2);
  ctx.strokeStyle = glowC; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-5, 30); ctx.lineTo(2, 36); ctx.lineTo(8, 32); ctx.stroke();
  ctx.restore();
  if (colossus) {
    // crown of fire & shoulder spires
    for (let i = 0; i < 7; i++) {
      const fx = -15 + i * 5, fh = 10 + 7 * Math.abs(Math.sin(t * 6 + i * 1.3));
      poly(ctx, [[fx - 2.6, -92], [fx + Math.sin(t * 5 + i) * 2, -92 - fh], [fx + 2.6, -92]], i % 2 ? '#ffd15c' : '#ff7a2a');
    }
    poly(ctx, [[-43, -68], [-49, -88], [-35, -74]], '#3a333c', '#17141a', 2);
    poly(ctx, [[43, -68], [49, -88], [35, -74]], '#3a333c', '#17141a', 2);
    ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-46, -82); ctx.lineTo(-41, -72); ctx.moveTo(46, -82); ctx.lineTo(41, -72); ctx.stroke();
    // embers & ground fire ring
    for (let i = 0; i < 8; i++) {
      const ph = (t * 0.5 + i * 0.17) % 1;
      ctx.globalAlpha = (1 - ph) * 0.95;
      ellipse(ctx, -34 + (i * 23) % 68, -30 - ph * 68, 2.4, 2.4, i % 2 ? '#ffd15c' : '#ff7a2a');
    }
    ctx.globalAlpha = 1;
  }
}

// ── ice giant ────────────────────────────────────────────────────
function icegiant(ctx, m, t) {
  const bob = Math.sin(t * 1.5 + m.phase) * 1.3;
  ctx.translate(0, bob);
  glow(ctx, 0, -48, 62, '#7fdcff', 0.2 + 0.06 * Math.sin(t * 2.5));
  const step = Math.sin(m.phase) * 3;
  // legs
  for (const [lx, ph] of [[-19, 1], [7, -1]]) {
    const g = ctx.createLinearGradient(lx, -32, lx + 18, 0); g.addColorStop(0, '#4f87b3'); g.addColorStop(1, '#223d5d');
    poly(ctx, [[lx, 0], [lx + step * ph, -30], [lx + 17 + step * ph, -30], [lx + 20, 0]], g, '#152a42', 1.8);
    ctx.fillStyle = '#1c334d'; roundRect(ctx, lx - 2 + step * ph, -6, 24, 7, 3); ctx.fill();
  }
  // back arm
  poly(ctx, [[-32, -68], [-48, -60], [-50, -32], [-36, -28], [-26, -44]], '#467aa5', '#152a42', 1.8);
  // torso crystalline
  const tg = ctx.createLinearGradient(-28, -80, 28, -28); tg.addColorStop(0, '#bfe8fb'); tg.addColorStop(0.4, '#6eb2da'); tg.addColorStop(1, '#2d567e');
  poly(ctx, [[-25, -74], [-10, -84], [12, -82], [27, -71], [30, -46], [18, -28], [-18, -28], [-30, -48]], tg, '#152a42', 2);
  poly(ctx, [[-10, -82], [4, -70], [-8, -54], [-24, -66]], 'rgba(255,255,255,.28)');
  poly(ctx, [[8, -78], [24, -68], [20, -48], [5, -58]], 'rgba(20,50,85,.25)');
  // chest glow crystal
  glow(ctx, 0, -54, 22, '#9feaff', 0.55);
  poly(ctx, [[0, -66], [8, -54], [0, -42], [-8, -54]], '#dff9ff', '#6bc8ef', 1.6);
  // head
  poly(ctx, [[-9, -82], [-8, -98], [0, -104], [9, -97], [10, -82], [0, -78]], '#8fc9e9', '#152a42', 1.8);
  poly(ctx, [[-7, -96], [0, -103], [2, -90], [-5, -88]], '#e9fbff');
  glow(ctx, 0, -90, 18, '#7feaff', 0.6); ellipse(ctx, -3.4, -91, 2, 1.8, '#c9fbff'); ellipse(ctx, 4, -91, 2, 1.8, '#c9fbff');
  // shoulders with ice spikes
  for (const sx of [-1, 1]) {
    poly(ctx, [[sx * 20, -72], [sx * 38, -78], [sx * 48, -96], [sx * 40, -66], [sx * 28, -60]], '#6aa9d2', '#152a42', 1.8);
    poly(ctx, [[sx * 33, -82], [sx * 42, -102], [sx * 40, -78]], '#d6f5ff', '#6bc8ef', 1.2);
  }
  // front arm + ice club
  const raise = m.atk > 0 ? Math.sin(m.atk * Math.PI) : 0;
  ctx.save(); ctx.translate(30, -64); ctx.rotate(-0.1 - raise * 0.8);
  poly(ctx, [[-7, 0], [8, 0], [11, 28], [-9, 30]], '#5a9cc7', '#152a42', 1.8);
  ellipse(ctx, 1, 32, 9, 8, '#89c7e6', '#152a42', 1.6);
  // club
  ctx.save(); ctx.translate(2, 32); ctx.rotate(0.2);
  line(ctx, 0, 8, 0, -52, '#6b5239', 5.2);
  const cg = ctx.createLinearGradient(-15, -70, 15, -44); cg.addColorStop(0, '#dff8ff'); cg.addColorStop(1, '#5da6d4');
  poly(ctx, [[-12, -50], [-16, -66], [-5, -58], [0, -78], [7, -58], [17, -66], [12, -48], [6, -42], [-6, -42]], cg, '#2c5d84', 1.6);
  ctx.restore(); ctx.restore();
  // snow motes
  for (let i = 0; i < 4; i++) { const ph = (t * 0.3 + i * 0.25) % 1; ctx.globalAlpha = (1 - ph) * 0.7; ellipse(ctx, -26 + i * 17 + Math.sin(t + i) * 8, -40 - ph * 46, 2, 2, '#e8fbff'); }
  ctx.globalAlpha = 1;
}

// ── wraith ───────────────────────────────────────────────────────
function wraith(ctx, m, t) {
  const bob = Math.sin(t * 2.2 + m.phase) * 5;
  ctx.translate(0, -12 + bob);
  glow(ctx, 0, -36, 52, '#63dcff', 0.26 + 0.07 * Math.sin(t * 3));
  const wave = Math.sin(t * 3 + m.phase) * 5;
  // tattered tail
  const g = ctx.createLinearGradient(0, -64, 0, 14);
  g.addColorStop(0, '#1d5b78'); g.addColorStop(0.55, '#153e58'); g.addColorStop(1, 'rgba(15,45,66,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-20, -40); ctx.quadraticCurveTo(-24, -14, -16 + wave, 8); ctx.quadraticCurveTo(-10, -4, -4 + wave * 0.6, 12); ctx.quadraticCurveTo(0, -2, 6 - wave * 0.5, 10); ctx.quadraticCurveTo(10, -4, 18 - wave, 9); ctx.quadraticCurveTo(24, -14, 20, -40); ctx.closePath(); ctx.fill();
  // cloak body
  const bg = ctx.createLinearGradient(-22, -66, 22, -24); bg.addColorStop(0, '#2d7c9d'); bg.addColorStop(0.6, '#1b4d6c'); bg.addColorStop(1, '#0f2e46');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.moveTo(0, -72); ctx.quadraticCurveTo(24, -62, 23, -34); ctx.quadraticCurveTo(10, -22, 0, -26); ctx.quadraticCurveTo(-10, -22, -23, -34); ctx.quadraticCurveTo(-24, -62, 0, -72); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(140,240,255,.5)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-21, -36); ctx.quadraticCurveTo(0, -26, 21, -36); ctx.stroke();
  // hood
  ctx.fillStyle = '#236882'; ctx.beginPath(); ctx.moveTo(-14, -48); ctx.quadraticCurveTo(-17, -76, 0, -80); ctx.quadraticCurveTo(18, -76, 15, -48); ctx.quadraticCurveTo(6, -40, 0, -42); ctx.quadraticCurveTo(-7, -40, -14, -48); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(150,240,255,.55)'; ctx.lineWidth = 1.4; ctx.stroke();
  // void face
  ellipse(ctx, 0, -59, 10.5, 12, '#07161f');
  glow(ctx, -3.8, -60, 10, '#6ff0ff', 0.75); glow(ctx, 3.8, -60, 10, '#6ff0ff', 0.75);
  ellipse(ctx, -3.8, -60, 2.2, 2.8, '#aef8ff'); ellipse(ctx, 3.8, -60, 2.2, 2.8, '#aef8ff');
  // arms + orb
  ctx.strokeStyle = '#2c7f9f'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, -38); ctx.quadraticCurveTo(-28, -34, -26, -26 + Math.sin(t * 2) * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, -38); ctx.quadraticCurveTo(28, -36, 27, -29); ctx.stroke();
  ellipse(ctx, -27, -24, 3, 3.3, '#a5dbe8'); ellipse(ctx, 27, -27, 3, 3.3, '#a5dbe8');
  glow(ctx, 28, -34, 18, '#8fefff', 0.6 + 0.15 * Math.sin(t * 4));
  ellipse(ctx, 28, -34, 5.4, 5.4, '#c9fbff', '#5fc7e8', 1.4);
  ellipse(ctx, 26.5, -35.6, 2, 1.8, 'rgba(255,255,255,.8)');
  // frost motes
  for (let i = 0; i < 5; i++) { const ph = (t * 0.4 + i * 0.2) % 1; ctx.globalAlpha = (1 - ph) * 0.8; ellipse(ctx, -24 + i * 12 + Math.sin(t * 2 + i) * 6, -28 - ph * 44, 1.8, 1.8, i % 2 ? '#bff8ff' : '#7de6ff'); }
  ctx.globalAlpha = 1;
}

// ── frost queen (final boss) ─────────────────────────────────────
function frostqueen(ctx, m, t) {
  const bob = Math.sin(t * 1.9) * 3;
  ctx.translate(0, -4 + bob);
  glow(ctx, 0, -38, 58, '#9fe6ff', 0.34 + 0.08 * Math.sin(t * 2.4));
  // aura ring behind
  ctx.save(); ctx.strokeStyle = rgba('#bff4ff', 0.5); ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.ellipse(0, -36, 38, 12, 0, t * 0.8, t * 0.8 + 2.4); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -36, 38, 12, 0, t * 0.8 + Math.PI, t * 0.8 + Math.PI + 2.2); ctx.stroke();
  ctx.restore();
  // flowing cape
  const cg = ctx.createLinearGradient(0, -66, -30, 4); cg.addColorStop(0, '#4078b8'); cg.addColorStop(1, 'rgba(25,55,105,.2)');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.moveTo(-9, -64); ctx.quadraticCurveTo(-34, -44, -42 + Math.sin(t * 2) * 4, 0); ctx.quadraticCurveTo(-22, -8, -12, 2); ctx.lineTo(6, -30); ctx.closePath(); ctx.fill();
  // gown
  const gg = ctx.createLinearGradient(0, -60, 0, 2); gg.addColorStop(0, '#e9f8ff'); gg.addColorStop(0.35, '#8fd1f2'); gg.addColorStop(0.75, '#3d7fb8'); gg.addColorStop(1, '#1c4577');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.moveTo(-9, -60); ctx.quadraticCurveTo(-12, -34, -24, 1); ctx.lineTo(-14, -4); ctx.lineTo(-8, 4); ctx.lineTo(-2, -3); ctx.lineTo(5, 5); ctx.lineTo(11, -3); ctx.lineTo(18, 3); ctx.quadraticCurveTo(14, -32, 9, -60); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#e9fbff', 0.7); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-15, -34); ctx.quadraticCurveTo(0, -26, 15, -34); ctx.moveTo(-21, -8); ctx.quadraticCurveTo(0, 0, 20, -8); ctx.stroke();
  // snowflake runes on gown
  ctx.strokeStyle = rgba('#ffffff', 0.75); ctx.lineWidth = 1.2;
  for (const [sx, sy] of [[-10, -20], [8, -26], [0, -10]]) { ctx.beginPath(); ctx.moveTo(sx - 3, sy); ctx.lineTo(sx + 3, sy); ctx.moveTo(sx, sy - 3); ctx.lineTo(sx, sy + 3); ctx.stroke(); }
  // torso
  const tg = ctx.createLinearGradient(-9, -64, 9, -48); tg.addColorStop(0, '#f2fbff'); tg.addColorStop(1, '#75b9e2');
  ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-9, -64); ctx.quadraticCurveTo(-10, -52, -8, -47); ctx.lineTo(8, -47); ctx.quadraticCurveTo(10, -52, 9, -64); ctx.quadraticCurveTo(0, -68, -9, -64); ctx.closePath(); ctx.fill();
  // ice shoulder spikes
  for (const sx of [-1, 1]) { poly(ctx, [[sx * 6, -63], [sx * 16, -72], [sx * 13, -57]], '#c8f1ff', '#6cb7e2', 1.2); }
  // arms
  ctx.strokeStyle = '#bfe8fb'; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, -61); ctx.quadraticCurveTo(-19, -54, -18, -44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -61); ctx.quadraticCurveTo(17, -57, 18, -49); ctx.stroke();
  ellipse(ctx, -18, -42, 2.6, 2.8, '#e6f7ff'); ellipse(ctx, 18, -48, 2.6, 2.8, '#e6f7ff');
  // head
  ellipse(ctx, 0, -72, 7.6, 8.2, '#e7f2fa');
  // flowing white hair
  ctx.fillStyle = '#f5fbff';
  ctx.beginPath(); ctx.moveTo(-8, -76); ctx.quadraticCurveTo(-18, -72, -20 + Math.sin(t * 2.2) * 2, -52); ctx.quadraticCurveTo(-12, -60, -7, -64); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(8, -76); ctx.quadraticCurveTo(17, -70, 17 - Math.sin(t * 2.2) * 2, -54); ctx.quadraticCurveTo(11, -61, 7, -65); ctx.closePath(); ctx.fill();
  ellipse(ctx, 0, -77, 8.4, 5.2, '#f5fbff');
  // crown
  poly(ctx, [[-8, -80], [-10, -92], [-4, -85], [0, -95], [4, -85], [10, -92], [8, -80]], '#bfeaff', '#5fa9da', 1.3);
  glow(ctx, 0, -90, 12, '#ffffff', 0.6); ellipse(ctx, 0, -86, 1.8, 1.8, '#ffffff');
  // eyes
  glow(ctx, -2.8, -72, 7, '#6ff0ff', 0.9); glow(ctx, 2.8, -72, 7, '#6ff0ff', 0.9);
  ellipse(ctx, -2.8, -72, 1.7, 1.5, '#54e4ff'); ellipse(ctx, 2.8, -72, 1.7, 1.5, '#54e4ff');
  ctx.fillStyle = '#4d7ea6'; ctx.fillRect(-1.5, -66.5, 3, 1);
  // staff
  const raise = m.atk > 0 ? Math.sin(m.atk * Math.PI) * 4 : 0;
  ctx.save(); ctx.translate(18 + raise, -48);
  line(ctx, 0, 12, 2, -42, '#b9e2f5', 2.8);
  ctx.strokeStyle = '#e9fbff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-3, -22); ctx.lineTo(5, -16); ctx.moveTo(-2, -34); ctx.lineTo(5, -28); ctx.stroke();
  glow(ctx, 2, -48, 20, '#bff4ff', 0.7 + 0.2 * Math.sin(t * 4));
  ctx.strokeStyle = '#e9fbff'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + t * 0.6; ctx.beginPath(); ctx.moveTo(2 - Math.cos(a) * 7, -48 - Math.sin(a) * 7); ctx.lineTo(2 + Math.cos(a) * 7, -48 + Math.sin(a) * 7); ctx.stroke(); }
  ellipse(ctx, 2, -48, 3.6, 3.6, '#ffffff', '#8fe0ff', 1.4);
  ctx.restore();
  // floating ice shards
  for (let i = 0; i < 6; i++) {
    const a = t * 0.9 + i * TAU / 6, r = 36 + Math.sin(t * 2 + i) * 4;
    const sx = Math.cos(a) * r, sy = -34 + Math.sin(a) * r * 0.36;
    poly(ctx, [[sx, sy - 5], [sx + 2.4, sy], [sx, sy + 5], [sx - 2.4, sy]], i % 2 ? '#d8f6ff' : '#9fe4ff', '#6cb7e2', 0.9);
  }
}

const SPRITES = {
  rat, goblin, boar: (c, m, t) => boarSprite(c, m, t, false), boarking: (c, m, t) => boarSprite(c, m, t, true),
  wolf: (c, m, t) => canine(c, m, t, m.def.variant === 'frost' ? 'frost' : 'wolf'), spider, mushroom, skeleton,
  cinderHound: (c, m, t) => canine(c, m, t, 'cinder'), golem: (c, m, t) => golem(c, m, t, m.def.variant === 'colossus'),
  icegiant, wraith, frostqueen,
};

export function drawMobSprite(ctx, mob, time) {
  const def = mob.def, size = def.size || 1;
  const dir = mob.dir === -1 ? -1 : 1;
  ctx.save();
  ctx.translate(mob.x, mob.y);
  groundShadow(ctx, 0, 3, def.bodyR * 1.25, def.bodyR * 0.46, 0.32);
  if (mob.elite) {
    const pul = 0.22 + 0.08 * Math.sin(time * 3 + (mob.seed || 0));
    ctx.save(); ctx.strokeStyle = rgba(mob.variant === 'frost' || def.kind === 'frostqueen' || def.kind === 'icegiant' ? '#8fe6ff' : '#ff9a4d', 0.5 + pul); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, 2, def.bodyR * 1.7, def.bodyR * 0.62, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  if (mob.atk > 0) ctx.translate(dir * Math.sin(mob.atk * Math.PI) * 11 * size, 0);
  ctx.scale(dir * size, size);
  const fn = SPRITES[def.kind];
  if (fn) {
    if (mob.hitFlash > 0) ctx.filter = 'brightness(2) saturate(0.8)';
    fn(ctx, mob, time);
  }
  ctx.restore();
}
