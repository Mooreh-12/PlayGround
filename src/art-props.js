// World scenery — trees, ruins, crystals, buildings and the travel obelisk.
import { TAU, rgba, roundRect, ellipse, poly, line, glow, groundShadow, vGrad, leafCluster, clamp } from './art-common.js?v=20261228-1';

const CANOPY = {
  green: ['#14351d', '#27602d', '#5c923c'],
  gold: ['#5b3a17', '#9e6820', '#e2ae44'],
  forest: ['#042522', '#0b493d', '#2b9474'],
  forestDeep: ['#031b1d', '#083a38', '#1d7a6b'],
};

function windowLight(ctx, x, y, w, h, warm = '#ffd882') {
  glow(ctx, x + w / 2, y + h / 2, w * 1.9, warm, 0.42);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#fff3c4'); g.addColorStop(0.55, '#ffcd6b'); g.addColorStop(1, '#e88a36');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 2.4; ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
}

function tree(ctx, x, y, s, seed, variant, time) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 2, 2, 30, 10, 0.3);
  const sway = Math.sin(time * 0.8 + seed * 3) * 2.4;
  // trunk
  const tg = ctx.createLinearGradient(-10, 0, 12, 0);
  tg.addColorStop(0, '#3a281c'); tg.addColorStop(0.55, '#6a4a32'); tg.addColorStop(1, '#2f2016');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-5, -20, -6, -52); ctx.lineTo(7, -52);
  ctx.quadraticCurveTo(5, -20, 12, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(30,18,10,.5)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-2, -6); ctx.quadraticCurveTo(0, -24, -1, -42); ctx.stroke();
  // branches
  line(ctx, 2, -44, 20, -64, '#4a3222', 5);
  line(ctx, -3, -42, -20, -62, '#4a3222', 5);
  // canopy
  const pal = CANOPY[variant] || CANOPY.green;
  ctx.save(); ctx.translate(sway, 0);
  leafCluster(ctx, 0, -94, 38, pal[0], pal[1], pal[2], seed);
  leafCluster(ctx, -32, -74, 26, pal[0], pal[1], pal[2], seed + 3);
  leafCluster(ctx, 32, -76, 27, pal[0], pal[1], pal[2], seed + 7);
  leafCluster(ctx, 4, -122, 24, pal[0], pal[1], pal[2], seed + 11);
  if (variant === 'forest' || variant === 'forestDeep') {
    const gl = ['#7dffd8', '#5ae0c0', '#b6ffe9'];
    for (let i = 0; i < 7; i++) {
      const a = seed * 2.1 + i * 1.9, r = 18 + (i % 4) * 9;
      const gx = Math.cos(a) * r, gy = -96 + Math.sin(a) * r * 0.6;
      glow(ctx, gx, gy, 8, gl[i % 3], 0.55);
      ellipse(ctx, gx, gy, 1.8, 1.8, gl[i % 3]);
    }
  }
  ctx.restore();
  ctx.restore();
}

function giantTree(ctx, p, time) {
  const { x, y, seed } = p; const s = p.scale || 1.25;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 6, 80, 26, 0.32);
  const sway = Math.sin(time * 0.55 + seed * 2) * 3;
  // roots
  ctx.fillStyle = '#2c2a1c';
  for (const [dx, ex, w] of [[-20, -58, 13], [20, 56, 12], [0, 36, 10], [-8, -36, 9]]) {
    ctx.beginPath(); ctx.moveTo(dx - w / 2, -44); ctx.quadraticCurveTo(dx + (ex - dx) * 0.4, -6, ex, 3);
    ctx.lineTo(ex + w * 0.55, 5); ctx.quadraticCurveTo(dx + w, -16, dx + w / 2, -44); ctx.closePath(); ctx.fill();
  }
  const tg = ctx.createLinearGradient(-30, 0, 34, 0);
  tg.addColorStop(0, '#1e2b20'); tg.addColorStop(0.5, '#4b5233'); tg.addColorStop(0.82, '#6d6440'); tg.addColorStop(1, '#25261b');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(-30, 2); ctx.quadraticCurveTo(-20, -48, -24, -118); ctx.lineTo(26, -118);
  ctx.quadraticCurveTo(20, -48, 32, 2); ctx.closePath(); ctx.fill();
  // bark grooves
  ctx.strokeStyle = 'rgba(12,20,14,.55)'; ctx.lineWidth = 2;
  for (const gx of [-14, -3, 9, 18]) {
    ctx.beginPath(); ctx.moveTo(gx, -6); ctx.bezierCurveTo(gx + 5, -40, gx - 4, -76, gx + 2, -110); ctx.stroke();
  }
  // glowing runes on trunk
  ctx.strokeStyle = '#7df3d5'; ctx.lineWidth = 2;
  ctx.globalAlpha = 0.55 + 0.25 * Math.sin(time * 1.6 + seed);
  ctx.beginPath(); ctx.moveTo(4, -58); ctx.lineTo(-3, -46); ctx.lineTo(7, -38); ctx.moveTo(-2, -88); ctx.lineTo(6, -78); ctx.stroke();
  ctx.globalAlpha = 1;
  // canopy
  ctx.save(); ctx.translate(sway, 0);
  const pal = CANOPY.forest;
  leafCluster(ctx, 0, -156, 72, pal[0], pal[1], pal[2], seed);
  leafCluster(ctx, -70, -124, 50, pal[0], pal[1], pal[2], seed + 2);
  leafCluster(ctx, 68, -128, 52, pal[0], pal[1], pal[2], seed + 5);
  leafCluster(ctx, -24, -200, 42, pal[0], pal[1], pal[2], seed + 8);
  leafCluster(ctx, 38, -190, 38, pal[0], pal[1], pal[2], seed + 12);
  // hanging glow pods / vines
  for (let i = 0; i < 6; i++) {
    const vx = -78 + i * 31 + Math.sin(seed + i) * 8;
    const vy = -78 + Math.sin(seed * 2 + i) * 12;
    const len = 24 + (i % 3) * 10;
    ctx.strokeStyle = 'rgba(90,210,160,.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(vx * 0.7, -108); ctx.quadraticCurveTo(vx, -88, vx + Math.sin(time * 1.3 + i) * 4, vy + len); ctx.stroke();
    glow(ctx, vx, vy + len, 12, '#8dffd9', 0.55 + 0.2 * Math.sin(time * 2 + i));
    ellipse(ctx, vx, vy + len, 2.6, 3.4, '#c6ffee');
  }
  ctx.restore();
  ctx.restore();
}

function pine(ctx, p, time) {
  const s = p.scale || 1; const { x, y, seed } = p;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 2, 2, 26, 8, 0.22);
  ellipse(ctx, 0, 1, 24, 7, 'rgba(235,246,255,.55)');
  ctx.fillStyle = '#4b3526';
  ctx.fillRect(-5, -20, 10, 22);
  const sway = Math.sin(time * 0.7 + seed * 3) * 1.5;
  ctx.translate(sway, 0);
  const layers = [[-10, -70, 34, 62], [-62, -100, 27, 48], [-102, -128, 20, 39], [-138, -156, 13, 32]];
  for (let i = 0; i < layers.length; i++) {
    const [ty, py, w, h] = layers[i];
    const g = ctx.createLinearGradient(-w, 0, w, 0);
    g.addColorStop(0, '#0d2d35'); g.addColorStop(0.55, '#1c515a'); g.addColorStop(1, '#0a222b');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, ty - h + 10); ctx.lineTo(w, ty); ctx.quadraticCurveTo(0, ty + 8, -w, ty); ctx.closePath(); ctx.fill();
    // snow
    ctx.fillStyle = 'rgba(236,247,255,.92)';
    ctx.beginPath(); ctx.moveTo(0, ty - h + 10); ctx.lineTo(w * 0.72, ty - h * 0.24); ctx.quadraticCurveTo(w * 0.3, ty - h * 0.12, 0, ty - h * 0.2);
    ctx.quadraticCurveTo(-w * 0.34, ty - h * 0.08, -w * 0.7, ty - h * 0.25); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(190,220,244,.65)';
    ctx.beginPath(); ctx.moveTo(-w * 0.86, ty - 3); ctx.quadraticCurveTo(-w * 0.3, ty - 12, 0, ty - 5); ctx.quadraticCurveTo(0, ty + 4, -w * 0.86, ty - 3); ctx.fill();
  }
  ctx.restore();
}

function deadTree(ctx, p, time) {
  const s = p.scale || 1; const { x, y, seed } = p;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 26, 8, 0.3);
  const sway = Math.sin(time * 0.9 + seed * 4) * 1.4;
  ctx.strokeStyle = '#2c2321'; ctx.lineCap = 'round';
  ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-4, -34, 3, -72); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(-20, -50, -34, -78 + sway); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, -46); ctx.quadraticCurveTo(22, -62, 30, -92 - sway); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1, -60); ctx.quadraticCurveTo(-12, -80, -14, -104); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-24, -64); ctx.lineTo(-40, -66 + sway); ctx.moveTo(20, -74); ctx.lineTo(40, -70 - sway); ctx.moveTo(26, -84); ctx.lineTo(23, -102); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,120,50,.75)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-2, -16); ctx.lineTo(-6, -34); ctx.lineTo(-1, -50); ctx.moveTo(1, -62); ctx.lineTo(7, -76); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const ex = [-34, 30, -14, 41][i], ey = [-78, -92, -104, -70][i] + (i % 2 ? -sway : sway);
    glow(ctx, ex, ey, 11, '#ff8a3a', 0.45 + 0.2 * Math.sin(time * 3 + i + seed));
    ellipse(ctx, ex, ey, 2.2, 2.8, '#ffc06a');
  }
  ctx.restore();
}

function bush(ctx, p) {
  const { x, y, seed } = p; const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 24, 7, 0.22);
  const pal = p.variant === 'frost' ? ['#25424c', '#3b6570', '#e8f5ff'] : p.variant === 'ash' ? ['#2e2320', '#493228', '#80502e'] : p.variant === 'forest' ? CANOPY.forest : CANOPY.green;
  leafCluster(ctx, 0, -16, 20, pal[0], pal[1], pal[2], seed);
  if (p.variant !== 'frost' && p.variant !== 'ash') {
    for (let i = 0; i < 4; i++) {
      const fx = -14 + i * 9 + (seed % 3), fy = -18 - (i % 2) * 6;
      ellipse(ctx, fx, fy, 2.1, 2.1, i % 2 ? '#ffe08a' : '#ff9d7a');
    }
  }
  ctx.restore();
}

function rock(ctx, p) {
  const { x, y, seed } = p; const s = p.scale || 1;
  const v = p.variant || 'meadow';
  const cols = { meadow: ['#6f6c60', '#938e7d', '#4c4a42'], forest: ['#465248', '#66786a', '#2b352e'], ash: ['#2e292e', '#4a4046', '#171418'], frost: ['#6f8fa8', '#a9c6dc', '#3f596e'] }[v] || ['#6f6c60', '#938e7d', '#4c4a42'];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 2, 2, 22, 7, 0.28);
  const h = 26 + (seed % 3) * 5;
  poly(ctx, [[-22, 0], [-19, -h * 0.65], [-7, -h], [8, -h * 0.92], [21, -h * 0.5], [24, 0]], cols[0], 'rgba(16,20,20,.45)', 1.5);
  poly(ctx, [[-19, -h * 0.65], [-7, -h], [8, -h * 0.92], [2, -h * 0.45], [-12, -h * 0.32]], cols[1]);
  poly(ctx, [[2, -h * 0.45], [21, -h * 0.5], [24, 0], [6, 0]], cols[2]);
  if (v === 'ash') {
    ctx.strokeStyle = '#ff8a3a'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-6, -h * 0.75); ctx.lineTo(0, -h * 0.5); ctx.lineTo(-3, -h * 0.22); ctx.moveTo(5, -h * 0.5); ctx.lineTo(11, -h * 0.28); ctx.stroke();
  }
  if (v === 'frost') {
    poly(ctx, [[-17, -h * 0.72], [-7, -h], [7, -h * 0.93], [2, -h * 0.72], [-8, -h * 0.64]], 'rgba(240,249,255,.92)');
  }
  ctx.restore();
}

function basaltSpire(ctx, p, time) {
  const { x, y, seed } = p; const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 4, 3, 30, 9, 0.36);
  glow(ctx, 0, -10, 42, '#ff6a22', 0.18 + 0.05 * Math.sin(time * 2 + seed));
  const g = ctx.createLinearGradient(-22, 0, 24, 0);
  g.addColorStop(0, '#181419'); g.addColorStop(0.45, '#3d3138'); g.addColorStop(1, '#201a21');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-24, 0); ctx.lineTo(-18, -58); ctx.lineTo(-6, -98); ctx.lineTo(2, -76); ctx.lineTo(11, -118); ctx.lineTo(18, -62); ctx.lineTo(26, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,130,50,.8)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-8, -8); ctx.lineTo(-2, -34); ctx.lineTo(-10, -52); ctx.lineTo(-4, -76); ctx.moveTo(6, -22); ctx.lineTo(12, -48); ctx.lineTo(6, -68); ctx.moveTo(14, -84); ctx.lineTo(16, -52); ctx.stroke();
  poly(ctx, [[-18, -58], [-6, -98], [2, -76], [-4, -46], [-13, -40]], 'rgba(255,160,90,.10)');
  ctx.restore();
}

function iceCrystal(ctx, p, time) {
  const { x, y, seed } = p; const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 2, 3, 30, 9, 0.2);
  const pulse = 0.42 + 0.12 * Math.sin(time * 1.8 + seed);
  glow(ctx, 0, -50, 68, '#8fe4ff', pulse);
  const shard = (bx, by, w, h, lean, c1, c2, a) => {
    const tipx = bx + lean, tipy = by - h;
    const g = ctx.createLinearGradient(bx - w, by, tipx, tipy);
    g.addColorStop(0, c1); g.addColorStop(0.55, c2); g.addColorStop(1, 'rgba(240,252,255,.95)');
    ctx.globalAlpha = a; ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(bx - w, by + 2); ctx.lineTo(bx - w * 0.45, by - h * 0.5); ctx.lineTo(tipx, tipy); ctx.lineTo(bx + w * 0.72, by - h * 0.38); ctx.lineTo(bx + w, by + 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(235,250,255,.85)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tipx, tipy); ctx.lineTo(bx - w * 0.1, by); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.globalAlpha = 1;
  };
  shard(-12, 0, 11, 56, -12, 'rgba(45,130,190,.9)', '#6cc7f2', 0.92);
  shard(17, 2, 10, 44, 16, 'rgba(55,110,190,.86)', '#7fbdff', 0.9);
  shard(2, 4, 14, 84, 4, 'rgba(80,175,220,.92)', '#a7e8ff', 0.96);
  shard(26, 6, 7, 26, 10, 'rgba(110,190,230,.9)', '#c6f1ff', 0.9);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(230,250,255,${0.5 + 0.3 * Math.sin(time * 2 + i + seed)})`;
    ctx.beginPath(); ctx.arc(-24 + i * 15, -60 - (i % 2) * 16 - Math.sin(time + i) * 4, 1.8, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function glowMushroom(ctx, p, time) {
  const { x, y, seed } = p; const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 22, 7, 0.25);
  const pulse = 0.4 + 0.14 * Math.sin(time * 1.7 + seed * 2);
  glow(ctx, 0, -30, 52, p.variant === 'gold' ? '#ffd27a' : '#64e6d0', pulse * 0.8);
  // stem
  const sg = ctx.createLinearGradient(-8, 0, 8, 0);
  sg.addColorStop(0, '#b9c4bd'); sg.addColorStop(0.5, '#eef1df'); sg.addColorStop(1, '#8e9c98');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.moveTo(-7, 0); ctx.quadraticCurveTo(-4, -14, -5, -28); ctx.lineTo(5, -28); ctx.quadraticCurveTo(4, -14, 8, 0); ctx.closePath(); ctx.fill();
  // cap
  const cg = ctx.createLinearGradient(0, -48, 0, -24);
  if (p.variant === 'gold') { cg.addColorStop(0, '#ffe39a'); cg.addColorStop(1, '#e39b39'); }
  else { cg.addColorStop(0, '#8cf7e1'); cg.addColorStop(1, '#168b8a'); }
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.ellipse(0, -28, 24, 20, 0, Math.PI, 0); ctx.quadraticCurveTo(10, -21, 0, -23); ctx.quadraticCurveTo(-10, -21, -24, -28); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.82)';
  for (const [dx, dy, r] of [[-11, -36, 3.4], [3, -42, 2.6], [12, -33, 3], [-2, -31, 2]]) { ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(15,40,45,.45)';
  ctx.beginPath(); ctx.ellipse(0, -23, 23, 4, 0, 0, Math.PI); ctx.fill();
  ctx.restore();
}

function fern(ctx, p, time) {
  const { x, y, seed } = p; const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sway = Math.sin(time * 1.2 + seed) * 0.08;
  const col = p.variant === 'forest' ? '#2d8b6d' : p.variant === 'ash' ? '#5a4634' : '#4f8a3e';
  for (let i = -2; i <= 2; i++) {
    ctx.save(); ctx.rotate(i * 0.42 + sway);
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-2, -16, 4, -30); ctx.stroke();
    ctx.lineWidth = 1.4;
    for (let k = 0; k < 4; k++) {
      const yy = -8 - k * 6, xx = 1 + k * 0.6;
      ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 7, yy - 4); ctx.moveTo(xx, yy); ctx.lineTo(xx - 6, yy - 5); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

function ruinPillar(ctx, p) {
  const { x, y } = p; const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 2, 2, 20, 7, 0.28);
  const g = ctx.createLinearGradient(-13, 0, 14, 0);
  g.addColorStop(0, '#4d5952'); g.addColorStop(0.5, '#8a978c'); g.addColorStop(1, '#3b463f');
  ctx.fillStyle = g;
  poly(ctx, [[-15, 0], [-13, -8], [-11, -58], [-5, -70], [2, -64], [10, -56], [12, -8], [16, 0]]);
  ctx.strokeStyle = 'rgba(20,30,25,.5)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-4, -10); ctx.lineTo(-3, -54); ctx.moveTo(4, -12); ctx.lineTo(5, -56); ctx.stroke();
  ctx.fillStyle = '#3f4c44'; ctx.fillRect(-17, -9, 34, 9);
  ctx.fillStyle = '#3c7a58';
  ctx.beginPath(); ctx.ellipse(-12, -42, 7, 15, 0.2, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(9, -12, 9, 6, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

function bones(ctx, p) {
  const { x, y, seed } = p;
  ctx.save(); ctx.translate(x, y); ctx.rotate((seed % 5 - 2) * 0.12);
  ellipse(ctx, 0, 0, 15, 5, 'rgba(10,8,8,.3)');
  ctx.strokeStyle = '#d7c9b2'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-10, -2 - i * 2); ctx.quadraticCurveTo(0, -9 - i * 2, 10, -2 - i * 2); ctx.stroke();
  }
  ellipse(ctx, 14, -5, 5, 4.6, '#e6d8c0');
  ctx.fillStyle = '#221c18'; ctx.beginPath(); ctx.arc(13, -5.5, 1.1, 0, TAU); ctx.arc(16.4, -5.5, 1.1, 0, TAU); ctx.fill();
  ctx.restore();
}

function lantern(ctx, p, time) {
  const { x, y, seed } = p; const s = p.scale || 1;
  const glowCol = p.variant === 'frost' ? '#9fe8ff' : p.variant === 'forest' ? '#7df3d5' : '#ffd27a';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 1, 12, 4, 0.25);
  line(ctx, 0, 0, 0, -66, '#2d2621', 4.5);
  line(ctx, 0, -62, 14, -62, '#2d2621', 3.5);
  ctx.strokeStyle = '#2d2621'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(14, -62); ctx.lineTo(14, -55); ctx.stroke();
  const flick = 0.82 + 0.18 * Math.sin(time * 5.2 + seed * 7) * Math.sin(time * 2.1 + seed);
  glow(ctx, 14, -46, 46, glowCol, 0.45 * flick);
  poly(ctx, [[9, -56], [19, -56], [17, -40], [11, -40]], '#ffe3a0', '#2d2621', 1.8);
  poly(ctx, [[8, -58], [20, -58], [17, -55], [11, -55]], '#3b2f26');
  ellipse(ctx, 14, -40, 4, 1.8, '#3b2f26');
  ctx.restore();
}

function signpost(ctx, p) {
  const { x, y } = p; const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 14, 5, 0.25);
  ctx.fillStyle = '#4d3524'; ctx.fillRect(-3.5, -58, 7, 59);
  poly(ctx, [[-22, -52], [22, -52], [29, -43], [22, -34], [-22, -34]], '#8c623c', '#3c281a', 2);
  ctx.fillStyle = 'rgba(40,25,15,.6)'; ctx.fillRect(-14, -46, 24, 3); ctx.fillRect(-10, -40, 18, 3);
  poly(ctx, [[18, -29], [-16, -29], [-23, -22], [-16, -15], [18, -15]], '#6f4b2e', '#3c281a', 2);
  ctx.fillStyle = 'rgba(255,230,180,.55)'; ctx.fillRect(-7, -24, 16, 2.6);
  ctx.restore();
}

function crate(ctx, p) {
  const { x, y } = p; const s = (p.scale || 1) * 0.9;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 2, 2, 17, 5, 0.25);
  ctx.fillStyle = '#7b5633'; ctx.fillRect(-15, -24, 30, 24);
  ctx.strokeStyle = '#3d2a19'; ctx.lineWidth = 2; ctx.strokeRect(-15, -24, 30, 24);
  ctx.strokeStyle = '#5b3e24'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-13, -22); ctx.lineTo(13, -2); ctx.moveTo(-13, -6); ctx.lineTo(-2, -22); ctx.stroke();
  ctx.fillStyle = '#a47a4b'; ctx.fillRect(-15, -24, 30, 4);
  ctx.restore();
}

function barrel(ctx, p) {
  const { x, y } = p; const s = p.scale || 0.9;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 2, 2, 15, 5, 0.25);
  const g = ctx.createLinearGradient(-13, 0, 13, 0);
  g.addColorStop(0, '#3c291a'); g.addColorStop(0.5, '#855c34'); g.addColorStop(1, '#3c291a');
  ctx.fillStyle = g; roundRect(ctx, -13, -33, 26, 33, 5); ctx.fill();
  ctx.strokeStyle = '#2b2b30'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-13, -26); ctx.lineTo(13, -26); ctx.moveTo(-13, -8); ctx.lineTo(13, -8); ctx.stroke();
  ellipse(ctx, 0, -33, 13, 4, '#6a4a2c', '#2b1c10', 1.5);
  ctx.restore();
}

function well(ctx, p) {
  const { x, y } = p; const s = p.scale || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 2, 4, 38, 12, 0.28);
  ellipse(ctx, 0, -8, 32, 14, '#5c5a54');
  ellipse(ctx, 0, -14, 32, 13, '#8b877c', '#3d3b36', 2);
  ellipse(ctx, 0, -14, 23, 9, '#182628');
  ellipse(ctx, 0, -13, 20, 7, '#2e5a63');
  ctx.strokeStyle = '#4c3321'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-24, -18); ctx.lineTo(-24, -62); ctx.moveTo(24, -18); ctx.lineTo(24, -62); ctx.stroke();
  poly(ctx, [[-36, -60], [0, -82], [36, -60], [30, -54], [-30, -54]], '#9a4e34', '#4a2418', 2);
  ctx.strokeStyle = '#3e2a1a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-28, -58); ctx.lineTo(28, -58); ctx.stroke();
  line(ctx, 0, -58, 0, -34, '#b99d72', 2);
  ctx.fillStyle = '#6f4b2e'; ctx.fillRect(-5, -36, 10, 8);
  ctx.restore();
}

// ── The travel obelisk ────────────────────────────────────────────
function obelisk(ctx, p, time) {
  const { x, y } = p;
  const c1 = p.col1 || '#67f0dd', c2 = p.col2 || '#ffd27a';
  ctx.save(); ctx.translate(x, y);
  groundShadow(ctx, 2, 6, 54, 20, 0.34);
  // dais
  ellipse(ctx, 0, 0, 46, 18, '#232c33', '#0f1418', 2);
  ellipse(ctx, 0, -5, 42, 16, '#34434c', '#0f1418', 2);
  ellipse(ctx, 0, -8, 32, 11, '#1a262d', '#0f1418', 1.5);
  // rune ring
  ctx.save(); ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const a = time * 0.35 + i * TAU / 8;
    const rx = 37 * Math.cos(a), ry = 14 * Math.sin(a) - 4;
    glow(ctx, rx, ry, 9, c1, 0.55);
    ellipse(ctx, rx, ry, 2.4, 1.7, i % 2 ? c2 : c1);
  }
  ctx.strokeStyle = rgba(c1, 0.5); ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.ellipse(0, -4, 37, 14, 0, 0, TAU); ctx.stroke();
  ctx.restore();
  // pillars
  for (const sx of [-1, 1]) {
    ctx.fillStyle = '#3f4f59'; ctx.strokeStyle = '#19242a'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(sx * 36 - 5, -8); ctx.lineTo(sx * 36 - 4, -46); ctx.lineTo(sx * 36, -53); ctx.lineTo(sx * 36 + 4, -46); ctx.lineTo(sx * 36 + 5, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    glow(ctx, sx * 36, -53, 11, c1, 0.45 + 0.15 * Math.sin(time * 2 + sx));
    ellipse(ctx, sx * 36, -54, 3, 4, c1);
  }
  // central carved plinth
  poly(ctx, [[-13, -10], [-9, -44], [9, -44], [13, -10]], '#3a4a54', '#141d22', 1.5);
  ctx.strokeStyle = rgba(c1, 0.8); ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(-4, -31); ctx.lineTo(3, -24); ctx.lineTo(-2, -16); ctx.stroke();
  // floating crystal
  const bob = Math.sin(time * 1.5) * 5;
  const cy = -88 + bob;
  glow(ctx, 0, cy, 62, c1, 0.36 + 0.08 * Math.sin(time * 2.4));
  glow(ctx, 0, cy, 28, c2, 0.32);
  const cg = ctx.createLinearGradient(-14, cy - 24, 16, cy + 24);
  cg.addColorStop(0, '#f5ffff'); cg.addColorStop(0.35, c1); cg.addColorStop(1, '#235d72');
  ctx.fillStyle = cg;
  poly(ctx, [[0, cy - 28], [15, cy - 4], [8, cy + 24], [-9, cy + 24], [-15, cy - 4]], null, 'rgba(235,255,255,.8)', 1.4);
  ctx.fill();
  poly(ctx, [[0, cy - 28], [4, cy - 4], [-9, cy + 24], [-15, cy - 4]], 'rgba(255,255,255,.22)');
  // swirl arc
  ctx.strokeStyle = rgba(c2, 0.82); ctx.lineWidth = 2; ctx.lineCap = 'round';
  const a0 = time * 1.2;
  ctx.beginPath(); ctx.ellipse(0, cy, 26, 8, -0.35, a0, a0 + 2.1); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, cy, 26, 8, 0.55, a0 + Math.PI, a0 + Math.PI + 1.7); ctx.stroke();
  // motes
  for (let i = 0; i < 7; i++) {
    const ph = (time * 0.35 + i * 0.19) % 1;
    const ang = i * 2.3 + time * 0.2;
    const mx = Math.cos(ang) * (20 + 14 * (1 - ph));
    const my = -12 - ph * 98;
    ctx.globalAlpha = (1 - ph) * 0.85;
    ellipse(ctx, mx, my, 2.2, 2.2, i % 2 ? c1 : c2);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

// ── Buildings ────────────────────────────────────────────────────
function smoke(ctx, x, y, time, seed = 0, color = 'rgba(220,226,232,.33)') {
  for (let i = 0; i < 5; i++) {
    const ph = ((time * 0.16 + i * 0.2 + seed) % 1);
    const r = 7 + ph * 22;
    ctx.fillStyle = color.replace(/[\d.]+\)$/, `${(1 - ph) * 0.4})`);
    ctx.beginPath(); ctx.arc(x + Math.sin(time * 0.7 + i * 2 + seed) * (5 + ph * 16) + ph * 24, y - ph * 86, r, 0, TAU); ctx.fill();
  }
}

function townHall(ctx, p, time) {
  const { x, y } = p;
  ctx.save(); ctx.translate(x, y);
  groundShadow(ctx, 4, 6, 116, 26, 0.34);
  // back roof layer / main hall roof
  const rg = ctx.createLinearGradient(0, -168, 0, -92);
  rg.addColorStop(0, '#b45135'); rg.addColorStop(0.6, '#8c3a2a'); rg.addColorStop(1, '#5f261f');
  poly(ctx, [[-108, -96], [0, -166], [108, -96], [96, -86], [-96, -86]], rg, '#3d1c17', 2.5);
  // roof tiles
  ctx.strokeStyle = 'rgba(255,170,110,.22)'; ctx.lineWidth = 1.5;
  for (let i = 1; i < 6; i++) {
    const yy = -96 - i * 12; const half = 100 - i * 15;
    ctx.beginPath(); ctx.moveTo(-half, yy); ctx.quadraticCurveTo(0, yy - 7, half, yy); ctx.stroke();
  }
  poly(ctx, [[-108, -96], [0, -166], [0, -156], [-94, -92]], 'rgba(255,190,130,.25)');
  // walls
  const wg = ctx.createLinearGradient(0, -100, 0, 0);
  wg.addColorStop(0, '#e5d2af'); wg.addColorStop(1, '#b99b74');
  ctx.fillStyle = wg; ctx.fillRect(-84, -98, 168, 90);
  ctx.strokeStyle = '#4a3222'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-84, -96); ctx.lineTo(84, -96); ctx.moveTo(-84, -10); ctx.lineTo(84, -10); ctx.stroke();
  ctx.lineWidth = 4;
  for (const bx of [-82, -42, 42, 82]) { ctx.beginPath(); ctx.moveTo(bx, -96); ctx.lineTo(bx, -10); ctx.stroke(); }
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(-82, -10); ctx.lineTo(-42, -58); ctx.moveTo(82, -10); ctx.lineTo(42, -58); ctx.stroke();
  // stone base
  ctx.fillStyle = '#6e6b60';
  for (let i = 0; i < 9; i++) { roundRect(ctx, -86 + i * 19, -10, 18, 12, 3); ctx.fill(); }
  // center gable
  poly(ctx, [[-32, -98], [0, -132], [32, -98]], '#7b3327', '#3d1c17', 2.4);
  ellipse(ctx, 0, -108, 11, 11, '#2b211c', '#e7bd6c', 2.6);
  line(ctx, 0, -108, 0, -115, '#e7bd6c', 2.2); line(ctx, 0, -108, 5, -105, '#e7bd6c', 2.2);
  // flag pole
  line(ctx, 0, -166, 0, -204, '#3b2c20', 3.5);
  const fw = Math.sin(time * 2.4) * 5;
  poly(ctx, [[0, -202], [34, -196 + fw], [27, -184 + fw * 0.5], [34, -172 - fw * 0.4], [0, -178]], '#e7b64d', '#8a5b1d', 1.5);
  ellipse(ctx, 15, -188, 4.2, 4.2, '#1f5d63');
  // chimney
  ctx.fillStyle = '#6d5146'; ctx.fillRect(60, -148, 18, 42); ctx.fillStyle = '#4c3830'; ctx.fillRect(57, -152, 24, 7);
  smoke(ctx, 69, -152, time, 0.2);
  // door
  ctx.fillStyle = '#2c1b13'; roundRect(ctx, -20, -58, 40, 50, 19); ctx.fill();
  const dg = ctx.createLinearGradient(-18, 0, 18, 0); dg.addColorStop(0, '#5a3620'); dg.addColorStop(0.5, '#8a5a34'); dg.addColorStop(1, '#4a2b19');
  ctx.fillStyle = dg; roundRect(ctx, -17, -54, 34, 46, 16); ctx.fill();
  line(ctx, 0, -52, 0, -8, 'rgba(30,18,10,.6)', 2);
  ctx.strokeStyle = '#2b2622'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-16, -32); ctx.lineTo(16, -32); ctx.moveTo(-16, -16); ctx.lineTo(16, -16); ctx.stroke();
  ellipse(ctx, 6, -29, 2.2, 2.2, '#f3ca6e'); ellipse(ctx, -6, -29, 2.2, 2.2, '#f3ca6e');
  // windows
  windowLight(ctx, -68, -74, 24, 32); windowLight(ctx, 44, -74, 24, 32);
  ctx.fillStyle = '#5b3a24';
  ctx.fillRect(-72, -44, 32, 6); ctx.fillRect(40, -44, 32, 6);
  for (let i = 0; i < 5; i++) { ellipse(ctx, -68 + i * 6, -46, 3, 3, i % 2 ? '#ffe28a' : '#ff9d7a'); ellipse(ctx, 44 + i * 6, -46, 3, 3, i % 2 ? '#ff9a86' : '#ffe28a'); }
  // banners
  for (const sx of [-50, 50]) {
    poly(ctx, [[sx - 8, -92], [sx + 8, -92], [sx + 8, -66], [sx, -72], [sx - 8, -66]], '#1f6a70', '#e7bd6c', 1.6);
    ellipse(ctx, sx, -82, 3, 3, '#e7bd6c');
  }
  ctx.restore();
}

function hunterLodge(ctx, p, time) {
  const { x, y } = p;
  ctx.save(); ctx.translate(x, y);
  groundShadow(ctx, 2, 5, 72, 19, 0.32);
  // logs stack right
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2 - i; j++) { ellipse(ctx, 48 + j * 12 + i * 6, -7 - i * 9, 7, 5, '#7a5634', '#3c2818', 1.5); }
  const rg = ctx.createLinearGradient(0, -124, 0, -68);
  rg.addColorStop(0, '#5d7b43'); rg.addColorStop(1, '#37522f');
  poly(ctx, [[-72, -68], [0, -122], [72, -68], [62, -58], [-62, -58]], rg, '#1e2d1a', 2.4);
  ctx.strokeStyle = 'rgba(210,235,150,.18)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-56 + i * 4, -64 - i * 10); ctx.lineTo(56 - i * 4, -64 - i * 10); ctx.stroke(); }
  const wg = ctx.createLinearGradient(0, -70, 0, 0); wg.addColorStop(0, '#8a643e'); wg.addColorStop(1, '#5e4028');
  ctx.fillStyle = wg; ctx.fillRect(-56, -68, 112, 60);
  ctx.strokeStyle = '#332216'; ctx.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { const yy = -68 + i * 15; ctx.beginPath(); ctx.moveTo(-56, yy); ctx.lineTo(56, yy); ctx.stroke(); }
  for (const bx of [-54, -18, 18, 54]) { ctx.beginPath(); ctx.moveTo(bx, -68); ctx.lineTo(bx, -8); ctx.stroke(); }
  // door + window
  ctx.fillStyle = '#2f1c12'; roundRect(ctx, -14, -48, 28, 40, 4); ctx.fill();
  ctx.fillStyle = '#6f4628'; roundRect(ctx, -11, -45, 22, 36, 3); ctx.fill();
  ellipse(ctx, 6, -26, 1.8, 1.8, '#f3ca6e');
  windowLight(ctx, 24, -52, 22, 22);
  // antlers over door
  ctx.strokeStyle = '#e4d5b8'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -74); ctx.lineTo(-2, -90); ctx.moveTo(-2, -84); ctx.lineTo(-14, -96); ctx.moveTo(-7, -90); ctx.lineTo(-8, -102);
  ctx.moveTo(2, -84); ctx.lineTo(14, -96); ctx.moveTo(7, -90); ctx.lineTo(8, -102); ctx.stroke();
  // hanging lantern
  glow(ctx, -38, -42, 24, '#ffd27a', 0.5);
  ctx.fillStyle = '#ffd27a'; ctx.fillRect(-41, -48, 6, 9);
  smoke(ctx, 34, -108, time, 0.5, 'rgba(220,226,232,.24)');
  ctx.fillStyle = '#4f4a44'; ctx.fillRect(28, -112, 12, 28);
  ctx.restore();
}

function merchantStall(ctx, p, time) {
  const { x, y } = p; const v = p.variant || 'meadow';
  const schemes = {
    meadow: { a: '#f0dfb6', b: '#1f8a86', trim: '#e7b64d', wood: '#6b4629', dark: '#39261a' },
    forest: { a: '#1f6b55', b: '#d8c58d', trim: '#77f0cc', wood: '#4c3a27', dark: '#241c14' },
    ash: { a: '#3a2323', b: '#c2582a', trim: '#ffb347', wood: '#3c2a25', dark: '#1d1414' },
    frost: { a: '#dfeef8', b: '#3e6fa6', trim: '#a7e4ff', wood: '#4c3d33', dark: '#1d2733' },
  }[v];
  ctx.save(); ctx.translate(x, y);
  groundShadow(ctx, 2, 5, 68, 18, 0.32);
  // posts
  ctx.fillStyle = schemes.wood; ctx.strokeStyle = schemes.dark; ctx.lineWidth = 1.6;
  for (const px of [-52, 52]) { ctx.fillRect(px - 4, -96, 8, 94); ctx.strokeRect(px - 4, -96, 8, 94); }
  // back shelf / wares
  ctx.fillStyle = rgba(schemes.dark, 0.85); ctx.fillRect(-48, -88, 96, 32);
  for (let i = 0; i < 7; i++) {
    const bx = -38 + i * 12;
    ctx.fillStyle = ['#ffd27a', '#e7b64d', '#9fe8ff', '#e25c45', '#8b6cf0', '#58c58a', '#ffb86b'][i];
    roundRect(ctx, bx - 3, -84 + (i % 2) * 3, 6, 12, 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(bx - 2, -80 + (i % 2) * 3, 1.6, 4);
  }
  // counter
  const cg = ctx.createLinearGradient(0, -58, 0, -36); cg.addColorStop(0, '#9a6c3f'); cg.addColorStop(1, '#5e3f24');
  ctx.fillStyle = cg; roundRect(ctx, -58, -60, 116, 24, 4); ctx.fill(); ctx.strokeStyle = schemes.dark; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = schemes.wood; ctx.fillRect(-54, -38, 108, 30);
  ctx.strokeStyle = rgba(schemes.dark, 0.65); ctx.lineWidth = 1.4;
  for (const bx of [-36, -12, 12, 36]) { ctx.beginPath(); ctx.moveTo(bx, -38); ctx.lineTo(bx, -8); ctx.stroke(); }
  // wares on counter
  roundRect(ctx, -36, -66, 16, 8, 2); ctx.fillStyle = '#e7b64d'; ctx.fill();
  ellipse(ctx, -8, -66, 8, 3.2, '#2e8d7e', '#163c38', 1.2); ellipse(ctx, -8, -71, 5.5, 4, '#45b09d', '#163c38', 1.2);
  roundRect(ctx, 18, -68, 8, 11, 3); ctx.fillStyle = '#9fe8ff'; ctx.fill();
  roundRect(ctx, 30, -67, 8, 10, 3); ctx.fillStyle = '#ff7785'; ctx.fill();
  // awning
  const stripes = 8; const w = 112; const sy = -94;
  for (let i = 0; i < stripes; i++) {
    const x0 = -56 + (w / stripes) * i;
    ctx.fillStyle = i % 2 ? schemes.b : schemes.a;
    ctx.beginPath(); ctx.moveTo(x0 * 0.86, sy - 26); ctx.lineTo(x0 + w / stripes, sy - 26); ctx.lineTo(x0 + w / stripes + 4, sy + 10); ctx.quadraticCurveTo(x0 + w / stripes / 2 + 4, sy + 22, x0 + 4, sy + 10); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = schemes.dark; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-52, sy - 26); ctx.lineTo(52, sy - 26); ctx.stroke();
  ctx.strokeStyle = schemes.trim; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-56, sy - 26); ctx.lineTo(56, sy - 26); ctx.stroke();
  // corner lantern + sign
  line(ctx, -52, -94, -66, -94, schemes.dark, 3);
  const flick = 0.8 + 0.2 * Math.sin(time * 4 + x);
  glow(ctx, -66, -80, 26, '#ffd27a', 0.5 * flick);
  ctx.fillStyle = '#ffe2a0'; roundRect(ctx, -71, -88, 10, 14, 3); ctx.fill(); ctx.strokeStyle = schemes.dark; ctx.lineWidth = 1.6; ctx.stroke();
  // hanging sign
  poly(ctx, [[34, -96], [34, -78], [52, -84], [34, -90]], schemes.trim, schemes.dark, 1.6);
  // crates & barrel
  drawCrateAt(ctx, -68, 2, 0.85); drawBarrelAt(ctx, 68, 2, 0.82);
  ctx.restore();
}

function drawCrateAt(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); crate(ctx, { x: 0, y: 0, scale: 1 }); ctx.restore(); }
function drawBarrelAt(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); barrel(ctx, { x: 0, y: 0, scale: 1 }); ctx.restore(); }

function pavilion(ctx, p, time) {
  const { x, y } = p;
  ctx.save(); ctx.translate(x, y);
  groundShadow(ctx, 2, 6, 106, 26, 0.34);
  // raised round platform
  ellipse(ctx, 0, -4, 94, 26, '#2f241a', '#15100b', 2.5);
  ellipse(ctx, 0, -12, 90, 24, '#715a3e', '#2a1d12', 2);
  ellipse(ctx, 0, -16, 74, 18, '#8a704c');
  // inner glow ring
  ctx.strokeStyle = 'rgba(120,240,205,.55)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(0, -15, 58, 13, 0, 0, TAU); ctx.stroke();
  // living posts
  for (const [px, sc] of [[-74, 1], [74, 1], [-42, 0.8], [42, 0.8]]) {
    const pg = ctx.createLinearGradient(px - 7, 0, px + 7, 0); pg.addColorStop(0, '#2a2a1c'); pg.addColorStop(0.5, '#5c5537'); pg.addColorStop(1, '#232418');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.moveTo(px - 7, -12); ctx.quadraticCurveTo(px - 3 + sc * 2, -80 * sc - 10, px - 5, -124 * sc - 6); ctx.lineTo(px + 5, -124 * sc - 6); ctx.quadraticCurveTo(px + 3, -72 * sc, px + 8, -12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(130,240,210,.55)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(px, -26); ctx.quadraticCurveTo(px + 3, -44, px - 1, -60 * sc - 12); ctx.stroke();
  }
  // leaf-roof domes
  const sway = Math.sin(time * 0.7) * 2;
  ctx.save(); ctx.translate(sway, 0);
  glow(ctx, 0, -116, 96, '#4fd6b4', 0.14);
  leafCluster(ctx, 0, -142, 58, '#062a26', '#0d4f44', '#2b9a7b', 5);
  leafCluster(ctx, -64, -126, 39, '#062a26', '#0d4f44', '#2b9a7b', 8);
  leafCluster(ctx, 64, -126, 39, '#062a26', '#0d4f44', '#2b9a7b', 11);
  leafCluster(ctx, 0, -182, 34, '#0a3a32', '#146758', '#55c9a8', 14);
  // gold finial
  glow(ctx, 0, -208, 18, '#ffd27a', 0.55);
  poly(ctx, [[0, -226], [6, -208], [0, -196], [-6, -208]], '#ffd889', '#8a5a1d', 1.4);
  // hanging lanterns
  for (const [lx, ly] of [[-66, -84], [66, -84], [-24, -76], [24, -76]]) {
    ctx.strokeStyle = 'rgba(80,200,170,.6)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(lx * 0.8, -112); ctx.lineTo(lx, ly - 8 + Math.sin(time * 1.5 + lx) * 1.5); ctx.stroke();
    glow(ctx, lx, ly, 22, '#8dffd9', 0.45 + 0.12 * Math.sin(time * 2.4 + lx));
    ellipse(ctx, lx, ly, 4.5, 6, '#d6ffef', '#2c6b5a', 1.2);
  }
  ctx.restore();
  // little altar table
  ctx.fillStyle = '#3b2b1c'; roundRect(ctx, -20, -36, 40, 14, 3); ctx.fill();
  ellipse(ctx, 0, -38, 10, 3.5, '#7dffd9', '#1f5c4e', 1.4);
  ctx.restore();
}

function forge(ctx, p, time) {
  const { x, y } = p;
  ctx.save(); ctx.translate(x, y);
  groundShadow(ctx, 4, 6, 112, 26, 0.4);
  const flick = 0.78 + 0.22 * Math.sin(time * 6.4) * Math.sin(time * 2.7 + 1);
  // chimney stack
  ctx.fillStyle = '#2f2a2e'; ctx.strokeStyle = '#151216'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(44, -92); ctx.lineTo(52, -166); ctx.lineTo(78, -166); ctx.lineTo(82, -92); ctx.closePath(); ctx.fill(); ctx.stroke();
  glow(ctx, 65, -168, 30, '#ff7a30', 0.3 * flick);
  smoke(ctx, 65, -168, time, 0.3, 'rgba(70,58,58,.55)');
  // back roof
  const rg = ctx.createLinearGradient(0, -134, 0, -84);
  rg.addColorStop(0, '#332c31'); rg.addColorStop(1, '#1a161a');
  poly(ctx, [[-88, -88], [-34, -138], [80, -138], [92, -88]], rg, '#0f0c10', 2.4);
  ctx.strokeStyle = 'rgba(255,120,50,.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-88, -88); ctx.lineTo(92, -88); ctx.stroke();
  // wall
  const wg = ctx.createLinearGradient(0, -92, 0, 0); wg.addColorStop(0, '#4b4044'); wg.addColorStop(1, '#2c2529');
  ctx.fillStyle = wg; ctx.fillRect(-76, -92, 152, 86);
  // stone blocks
  ctx.strokeStyle = 'rgba(15,12,14,.45)'; ctx.lineWidth = 1.5;
  for (let r = 0; r < 4; r++) {
    const yy = -76 + r * 20;
    ctx.beginPath(); ctx.moveTo(-76, yy); ctx.lineTo(76, yy); ctx.stroke();
    for (let c = 0; c < 6; c++) { const xx = -76 + c * 26 + (r % 2) * 13; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + 20); ctx.stroke(); }
  }
  // furnace arches (big glowing)
  glow(ctx, -24, -38, 92, '#ff7a2a', 0.5 * flick);
  const fg = ctx.createRadialGradient(-24, -32, 2, -24, -32, 36);
  fg.addColorStop(0, '#fff1b8'); fg.addColorStop(0.35, '#ffc04a'); fg.addColorStop(0.7, '#ff6a22'); fg.addColorStop(1, '#7d1d0d');
  ctx.fillStyle = '#140d0e'; roundRect(ctx, -48, -68, 48, 62, 22); ctx.fill();
  ctx.fillStyle = fg; roundRect(ctx, -44, -64, 40, 56, 19); ctx.fill();
  // flame tongues
  for (let i = 0; i < 3; i++) {
    const fx = -36 + i * 11, fh = 18 + 8 * Math.abs(Math.sin(time * 5 + i * 1.7));
    ctx.fillStyle = 'rgba(255,240,170,.85)';
    ctx.beginPath(); ctx.moveTo(fx - 4, -12); ctx.quadraticCurveTo(fx - 6, -12 - fh * 0.6, fx, -12 - fh); ctx.quadraticCurveTo(fx + 6, -12 - fh * 0.5, fx + 4, -12); ctx.closePath(); ctx.fill();
  }
  // anvil silhouette at furnace
  ctx.fillStyle = '#1c1517'; ctx.fillRect(-34, -16, 22, 5); ctx.fillRect(-28, -11, 10, 10); ctx.fillRect(-35, -1, 24, 4);
  // small window with orange light
  windowLight(ctx, 24, -74, 22, 24, '#ff9a4a');
  // door arch right
  ctx.fillStyle = '#1a1315'; roundRect(ctx, 8, -52, 30, 46, 14); ctx.fill();
  ctx.fillStyle = '#3d2a23'; roundRect(ctx, 11, -48, 24, 42, 11); ctx.fill();
  // shield + crossed hammers sign above
  ellipse(ctx, 35, -84, 11, 12, '#5b3a2c', '#f0a45a', 2);
  line(ctx, 28, -86, 42, -82, '#f0a45a', 2.4); line(ctx, 42, -86, 28, -82, '#f0a45a', 2.4);
  // sparks rising
  for (let i = 0; i < 8; i++) {
    const ph = (time * (0.35 + i * 0.03) + i * 0.13) % 1;
    ctx.globalAlpha = (1 - ph) * 0.9;
    ellipse(ctx, -40 + (i * 17) % 46 + Math.sin(time * 4 + i) * 8, -50 - ph * 70, 1.8, 1.8, i % 2 ? '#ffd27a' : '#ff8a3a');
  }
  ctx.globalAlpha = 1;
  // anvil prop + weapon rack
  ctx.save(); ctx.translate(84, 0); ctx.scale(0.9, 0.9);
  groundShadow(ctx, 0, 2, 20, 6, 0.3);
  ctx.fillStyle = '#7d8794'; ctx.beginPath(); ctx.moveTo(-20, -22); ctx.lineTo(16, -22); ctx.quadraticCurveTo(24, -22, 28, -30); ctx.lineTo(30, -22); ctx.lineTo(16, -18); ctx.lineTo(12, -8); ctx.lineTo(20, 0); ctx.lineTo(-16, 0); ctx.lineTo(-8, -8); ctx.lineTo(-12, -18); ctx.lineTo(-22, -18); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2c2f36'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(-78 + i * 9, 0); ctx.rotate(-0.14 + i * 0.06); line(ctx, 0, 0, 0, -46, '#6c4a2b', 3.4); poly(ctx, [[-3, -58], [3, -58], [4, -44], [-4, -44]], '#9aa5b3', '#2a2f38', 1.4); ctx.restore(); }
  ctx.restore();
}

function longhouse(ctx, p, time) {
  const { x, y } = p;
  ctx.save(); ctx.translate(x, y);
  groundShadow(ctx, 4, 6, 122, 27, 0.34);
  // snow piles
  ellipse(ctx, -92, 2, 28, 9, 'rgba(240,248,255,.9)'); ellipse(ctx, 98, 4, 34, 10, 'rgba(238,247,255,.9)');
  // roof
  const rg = ctx.createLinearGradient(0, -178, 0, -96);
  rg.addColorStop(0, '#eef6fc'); rg.addColorStop(0.2, '#bcd6e7'); rg.addColorStop(0.55, '#445c72'); rg.addColorStop(1, '#26394c');
  poly(ctx, [[-112, -98], [-62, -152], [48, -164], [116, -100], [104, -88], [-102, -88]], rg, '#162330', 2.5);
  // snow edge
  ctx.strokeStyle = 'rgba(245,252,255,.95)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-108, -98); ctx.quadraticCurveTo(0, -108, 110, -98); ctx.stroke();
  ctx.strokeStyle = 'rgba(160,195,220,.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-92, -110); ctx.lineTo(-50, -146); ctx.lineTo(42, -156); ctx.moveTo(66, -140); ctx.lineTo(96, -108); ctx.stroke();
  // dragon prow on roof
  ctx.strokeStyle = '#26323e'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-112, -100); ctx.quadraticCurveTo(-128, -140, -112, -166); ctx.quadraticCurveTo(-104, -174, -96, -164); ctx.stroke();
  ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-110, -146); ctx.lineTo(-124, -154); ctx.moveTo(-118, -162); ctx.lineTo(-104, -176); ctx.stroke();
  // walls
  const wg = ctx.createLinearGradient(0, -96, 0, 0); wg.addColorStop(0, '#6d4f38'); wg.addColorStop(1, '#3c2a1e');
  ctx.fillStyle = wg; ctx.fillRect(-88, -96, 176, 90);
  ctx.strokeStyle = '#241810'; ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) { const yy = -96 + i * 22; ctx.beginPath(); ctx.moveTo(-88, yy); ctx.lineTo(88, yy); ctx.stroke(); }
  for (const bx of [-86, -44, 0, 44, 86]) { ctx.beginPath(); ctx.moveTo(bx, -96); ctx.lineTo(bx, -6); ctx.stroke(); }
  // door
  ctx.fillStyle = '#1b120c'; roundRect(ctx, -24, -62, 48, 56, 22); ctx.fill();
  const dg = ctx.createLinearGradient(-20, 0, 20, 0); dg.addColorStop(0, '#4c3323'); dg.addColorStop(0.5, '#84603e'); dg.addColorStop(1, '#3d291c');
  ctx.fillStyle = dg; roundRect(ctx, -21, -58, 42, 52, 19); ctx.fill();
  line(ctx, 0, -56, 0, -6, 'rgba(20,12,8,.7)', 2.4);
  ctx.strokeStyle = '#1a1d23'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-20, -28); ctx.lineTo(20, -28); ctx.stroke();
  ellipse(ctx, 8, -34, 2.4, 2.4, '#f3ca6e'); ellipse(ctx, -8, -34, 2.4, 2.4, '#f3ca6e');
  // windows
  windowLight(ctx, -70, -70, 22, 28, '#ffd382'); windowLight(ctx, 48, -70, 22, 28, '#ffd382');
  // shields on wall
  for (const sx of [-56, 58]) {
    ellipse(ctx, sx, -28, 12, 14, sx < 0 ? '#2f6c9e' : '#8b3b3b', '#d8c192', 2.6);
    ellipse(ctx, sx, -28, 4.5, 5.5, '#d8c192');
    line(ctx, sx, -41, sx, -15, '#d8c192', 2);
  }
  // banners hanging from roof
  for (const sx of [-88, 88]) {
    poly(ctx, [[sx - 7, -96], [sx + 7, -96], [sx + 7, -66], [sx, -73], [sx - 7, -66]], '#2c5f92', '#cfe2f0', 1.6);
    line(ctx, sx - 3, -86, sx + 3, -86, '#cfe2f0', 2); line(ctx, sx, -90, sx, -80, '#cfe2f0', 2);
  }
  // chimney smoke
  ellipse(ctx, 76, -158, 10, 14, '#3c4e5e'); smoke(ctx, 78, -170, time, 0.7, 'rgba(220,230,240,.3)');
  ctx.restore();
}

// ── dispatcher ────────────────────────────────────────────────────
export function drawProp(ctx, p, time = 0) {
  switch (p.type) {
    case 'tree': tree(ctx, p.x, p.y, p.scale || 1, p.seed || 1, p.variant, time); break;
    case 'giantTree': giantTree(ctx, p, time); break;
    case 'pine': pine(ctx, p, time); break;
    case 'deadTree': deadTree(ctx, p, time); break;
    case 'bush': bush(ctx, p); break;
    case 'rock': rock(ctx, p); break;
    case 'basaltSpire': basaltSpire(ctx, p, time); break;
    case 'iceCrystal': iceCrystal(ctx, p, time); break;
    case 'glowMushroom': glowMushroom(ctx, p, time); break;
    case 'fern': fern(ctx, p, time); break;
    case 'ruinPillar': ruinPillar(ctx, p); break;
    case 'bones': bones(ctx, p); break;
    case 'lantern': lantern(ctx, p, time); break;
    case 'signpost': signpost(ctx, p); break;
    case 'crate': crate(ctx, p); break;
    case 'barrel': barrel(ctx, p); break;
    case 'well': well(ctx, p); break;
    case 'obelisk': obelisk(ctx, p, time); break;
    case 'townHall': townHall(ctx, p, time); break;
    case 'hunterLodge': hunterLodge(ctx, p, time); break;
    case 'merchantStall': merchantStall(ctx, p, time); break;
    case 'pavilion': pavilion(ctx, p, time); break;
    case 'forge': forge(ctx, p, time); break;
    case 'longhouse': longhouse(ctx, p, time); break;
  }
}
