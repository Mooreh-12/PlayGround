import * as THREE from 'three';

function rng(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rr(ctx, x, y, w, h, r) {
  const radius = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function finish(canvas, aniso, { repeat = null } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  return tex;
}

function drawRecycleArrows(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 3 + Math.PI / 6);
    ctx.lineWidth = size * 0.15;
    ctx.beginPath();
    ctx.moveTo(-size * 0.34, size * 0.28);
    ctx.lineTo(-size * 0.07, -size * 0.36);
    ctx.lineTo(size * 0.27, -size * 0.27);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.17, -size * 0.5);
    ctx.lineTo(size * 0.5, -size * 0.2);
    ctx.lineTo(size * 0.13, -size * 0.08);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, size * 0.03, size * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function grassTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  const r = rng(11);
  ctx.fillStyle = '#77c85a';
  ctx.fillRect(0, 0, 512, 512);
  const tones = ['#6fbf53', '#82d064', '#72c457', '#8ad56c', '#68b84f'];
  for (let i = 0; i < 520; i++) {
    ctx.globalAlpha = 0.16 + r() * 0.2;
    ctx.fillStyle = tones[Math.floor(r() * tones.length)];
    const x = r() * 512;
    const y = r() * 512;
    const rad = 5 + r() * 24;
    ctx.beginPath();
    ctx.ellipse(x, y, rad, rad * (0.45 + r() * 0.4), r() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = '#4fa33e';
  ctx.lineWidth = 2;
  for (let i = 0; i < 380; i++) {
    const x = r() * 512;
    const y = r() * 512;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (r() - 0.5) * 7, y - 5 - r() * 8);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finish(c, aniso, { repeat: [17, 17] });
}

function paverTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  const r = rng(22);
  ctx.fillStyle = '#c9b590';
  ctx.fillRect(0, 0, 512, 512);
  const cells = 5;
  const step = 512 / cells;
  const tones = ['#f5ecd8', '#efe2c9', '#f8f0df', '#f1e5cf', '#ecdfc4'];
  for (let i = 0; i < cells; i++) {
    for (let j = 0; j < cells; j++) {
      const x = i * step + 4;
      const y = j * step + 4;
      ctx.fillStyle = tones[Math.floor(r() * tones.length)];
      rr(ctx, x, y, step - 8, step - 8, 11);
      ctx.fill();
      // subtle top-left highlight & bottom-right shade
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 12, y + step - 16);
      ctx.lineTo(x + 12, y + 12);
      ctx.lineTo(x + step - 16, y + 12);
      ctx.stroke();
      // speckles
      for (let k = 0; k < 10; k++) {
        ctx.fillStyle = r() > 0.5 ? 'rgba(150,126,92,0.16)' : 'rgba(255,255,255,0.35)';
        const px = x + 14 + r() * (step - 32);
        const py = y + 14 + r() * (step - 32);
        ctx.beginPath();
        ctx.arc(px, py, 1.5 + r() * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  return finish(c, aniso, { repeat: [6.12, 5.24] });
}

function sidewalkTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ddd7c8';
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  for (let x = 0; x < 256; x += 64) ctx.fillRect(x + 2, 0, 3, 64);
  ctx.fillStyle = '#b9b09e';
  for (let x = 0; x < 256; x += 64) ctx.fillRect(x, 0, 4, 64);
  ctx.fillStyle = 'rgba(120,110,95,0.2)';
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.arc((i * 47) % 256, (i * 29) % 64, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(c, aniso, { repeat: [24, 1] });
}

function medallionTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 1024);
  const cx = 512;
  const cy = 512;
  // Drop shadow ring
  ctx.fillStyle = 'rgba(70,55,35,0.18)';
  ctx.beginPath();
  ctx.arc(cx, cy + 8, 488, 0, Math.PI * 2);
  ctx.fill();
  // Outer ring
  ctx.fillStyle = '#0f5b60';
  ctx.beginPath();
  ctx.arc(cx, cy, 480, 0, Math.PI * 2);
  ctx.fill();
  // Dashed lime ring
  ctx.strokeStyle = '#c8f23c';
  ctx.lineWidth = 18;
  ctx.setLineDash([46, 26]);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, 438, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  // Inner cream disc
  ctx.fillStyle = '#f8efdb';
  ctx.beginPath();
  ctx.arc(cx, cy, 390, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9c8a6';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, 350, 0, Math.PI * 2);
  ctx.stroke();
  // Recycle mark
  drawRecycleArrows(ctx, cx, 438, 270, '#12867d');
  // Wordmark
  ctx.fillStyle = '#0f5b60';
  ctx.font = '900 94px "DejaVu Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KAUCA RUSH', cx, 788);
  return finish(c, aniso);
}

function headerTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 180;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 180);
  const grad = ctx.createLinearGradient(0, 0, 0, 180);
  grad.addColorStop(0, '#ffe06a');
  grad.addColorStop(1, '#ffbf2f');
  ctx.fillStyle = grad;
  rr(ctx, 6, 6, 1012, 168, 44);
  ctx.fill();
  ctx.strokeStyle = '#0b4a4f';
  ctx.lineWidth = 12;
  rr(ctx, 12, 12, 1000, 156, 40);
  ctx.stroke();
  ctx.fillStyle = '#0b4a4f';
  ctx.font = '900 112px "DejaVu Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KAUCA RUSH', 530, 95);
  // small recycle mark at left
  drawRecycleArrows(ctx, 96, 91, 88, '#0b4a4f');
  return finish(c, aniso);
}

function kioskHeaderTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = 900;
  c.height = 190;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff6de';
  rr(ctx, 4, 4, 892, 182, 46);
  ctx.fill();
  ctx.strokeStyle = '#123f43';
  ctx.lineWidth = 12;
  rr(ctx, 10, 10, 880, 170, 40);
  ctx.stroke();
  ctx.fillStyle = '#123f43';
  ctx.font = '900 92px "DejaVu Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ULEPSZENIA', 450, 100);
  // little sparkles
  ctx.fillStyle = '#ffb02e';
  for (const [x, y, s] of [[110, 95, 26], [792, 78, 30], [762, 132, 16]]) {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x + s * 0.2, y - s * 0.2, x + s, y);
    ctx.quadraticCurveTo(x + s * 0.2, y + s * 0.2, x, y + s);
    ctx.quadraticCurveTo(x - s * 0.2, y + s * 0.2, x - s, y);
    ctx.quadraticCurveTo(x - s * 0.2, y - s * 0.2, x, y - s);
    ctx.fill();
  }
  return finish(c, aniso);
}

function kioskPosterTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 580;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff8e8';
  rr(ctx, 0, 0, 640, 580, 28);
  ctx.fill();
  ctx.fillStyle = '#123f43';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 62px "DejaVu Sans", Arial, sans-serif';
  ctx.fillText('Ulepszaj się!', 320, 64);
  const rows = [
    { bg: '#ff7a66', label: 'WIĘKSZY PLECAK', draw: 'bag' },
    { bg: '#4d9ef7', label: 'SZYBSZE BUTY', draw: 'bolt' },
    { bg: '#19b3a3', label: 'LEPSZY MAGNES', draw: 'magnet' },
    { bg: '#ffc433', label: 'WYŻSZA KAUCJA', draw: 'coin' },
  ];
  rows.forEach((row, i) => {
    const y = 120 + i * 100;
    ctx.fillStyle = '#f0e2c7';
    rr(ctx, 34, y, 572, 84, 24);
    ctx.fill();
    ctx.fillStyle = row.bg;
    rr(ctx, 46, y + 8, 94, 68, 20);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    if (row.draw === 'bag') {
      rr(ctx, 75, y + 26, 36, 38, 8);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(93, y + 28, 12, Math.PI, 0);
      ctx.stroke();
    } else if (row.draw === 'bolt') {
      ctx.beginPath();
      ctx.moveTo(100, y + 15);
      ctx.lineTo(74, y + 46);
      ctx.lineTo(92, y + 46);
      ctx.lineTo(84, y + 70);
      ctx.lineTo(112, y + 38);
      ctx.lineTo(94, y + 38);
      ctx.closePath();
      ctx.fill();
    } else if (row.draw === 'magnet') {
      ctx.lineWidth = 13;
      ctx.strokeStyle = '#ffffff';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(93, y + 40, 20, Math.PI, 0, true);
      ctx.lineTo(113, y + 60);
      ctx.moveTo(73, y + 40);
      ctx.lineTo(73, y + 60);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#123f43';
      ctx.beginPath();
      ctx.arc(93, y + 42, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffc433';
      ctx.font = '900 24px "DejaVu Sans", Arial, sans-serif';
      ctx.fillText('50', 93, y + 44);
    }
    ctx.fillStyle = '#123f43';
    ctx.font = '900 33px "DejaVu Sans", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(row.label, 158, y + 44);
    ctx.textAlign = 'center';
  });
  ctx.fillStyle = '#5c6f6b';
  ctx.font = '700 23px "DejaVu Sans", Arial, sans-serif';
  ctx.fillText('Wciśnij U lub podejdź i wybierz E', 320, 548);
  return finish(c, aniso);
}

function shopFacadeTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 560;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 560);

  function windowPane(x, y, w, h) {
    // Frame
    ctx.fillStyle = '#fff4d8';
    rr(ctx, x - 14, y - 14, w + 28, h + 28, 20);
    ctx.fill();
    ctx.strokeStyle = '#123f43';
    ctx.lineWidth = 10;
    rr(ctx, x - 14, y - 14, w + 28, h + 28, 20);
    ctx.stroke();
    // Glass
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#1c6f85');
    g.addColorStop(0.55, '#2c9cb2');
    g.addColorStop(1, '#185a70');
    ctx.fillStyle = g;
    rr(ctx, x, y, w, h, 8);
    ctx.fill();
    // Reflections
    ctx.save();
    rr(ctx, x, y, w, h, 8);
    ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.08, y);
    ctx.lineTo(x + w * 0.34, y);
    ctx.lineTo(x + w * 0.04, y + h);
    ctx.lineTo(x - w * 0.2, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + w * 0.55, y);
    ctx.lineTo(x + w * 0.66, y);
    ctx.lineTo(x + w * 0.36, y + h);
    ctx.lineTo(x + w * 0.25, y + h);
    ctx.closePath();
    ctx.fill();
    // Shelves
    const shelfY = [y + h * 0.38, y + h * 0.68];
    for (const sy of shelfY) {
      ctx.fillStyle = 'rgba(10,40,48,0.6)';
      ctx.fillRect(x + 10, sy, w - 20, 8);
      // products: bottles and cans silhouettes
      for (let i = 0; i < 9; i++) {
        const px = x + 30 + i * ((w - 60) / 8);
        const colors = ['#ffd23f', '#ff7a66', '#7fe3d4', '#ffe9b0', '#ff9f2f'];
        ctx.fillStyle = colors[(i + Math.floor(sy)) % colors.length];
        ctx.globalAlpha = 0.85;
        rr(ctx, px - 8, sy - 34, 16, 34, 5);
        ctx.fill();
        ctx.fillRect(px - 4, sy - 42, 8, 10);
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();
    // Crossbars
    ctx.strokeStyle = '#fff4d8';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + w / 2, y + h);
    ctx.stroke();
  }

  windowPane(36, 190, 330, 320);
  windowPane(662, 190, 330, 320);

  // Door
  ctx.fillStyle = '#fff4d8';
  rr(ctx, 402, 150, 218, 392, 22);
  ctx.fill();
  ctx.strokeStyle = '#123f43';
  ctx.lineWidth = 12;
  rr(ctx, 402, 150, 218, 392, 22);
  ctx.stroke();
  const dg = ctx.createLinearGradient(0, 170, 0, 500);
  dg.addColorStop(0, '#2c9cb2');
  dg.addColorStop(1, '#165268');
  ctx.fillStyle = dg;
  rr(ctx, 424, 180, 174, 338, 12);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(440, 180);
  ctx.lineTo(492, 180);
  ctx.lineTo(440, 470);
  ctx.lineTo(424, 500);
  ctx.lineTo(424, 240);
  ctx.closePath();
  ctx.fill();
  // Door handle
  ctx.fillStyle = '#ffd23f';
  rr(ctx, 566, 340, 14, 62, 7);
  ctx.fill();
  // Open sign
  ctx.save();
  ctx.translate(511, 258);
  ctx.rotate(-0.05);
  ctx.fillStyle = '#c8f23c';
  rr(ctx, -75, -28, 150, 56, 16);
  ctx.fill();
  ctx.strokeStyle = '#123f43';
  ctx.lineWidth = 6;
  rr(ctx, -75, -28, 150, 56, 16);
  ctx.stroke();
  ctx.fillStyle = '#123f43';
  ctx.font = '900 32px "DejaVu Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('OTWARTE', 0, 2);
  ctx.restore();

  // Promo poster leaning in the left corner
  ctx.save();
  ctx.translate(92, 488);
  ctx.rotate(-0.06);
  ctx.fillStyle = '#ffd23f';
  rr(ctx, -64, -48, 128, 96, 18);
  ctx.fill();
  ctx.strokeStyle = '#123f43';
  ctx.lineWidth = 7;
  rr(ctx, -64, -48, 128, 96, 18);
  ctx.stroke();
  ctx.fillStyle = '#123f43';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 21px "DejaVu Sans", Arial, sans-serif';
  ctx.fillText('KAUCJA', 0, -22);
  ctx.font = '900 34px "DejaVu Sans", Arial, sans-serif';
  ctx.fillText('+50 gr', 0, 14);
  ctx.restore();

  // Small potted plant silhouette on the right
  ctx.fillStyle = '#c97445';
  rr(ctx, 884, 486, 54, 44, 10);
  ctx.fill();
  ctx.fillStyle = '#3fa65a';
  for (const [dx, dy, rad] of [[-10, -12, 24], [12, -24, 26], [0, -44, 22], [26, -6, 20]]) {
    ctx.beginPath();
    ctx.ellipse(911 + dx, 486 + dy, rad, rad * 0.72, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(c, aniso);
}

function shopSignTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 160);
  ctx.fillStyle = '#123f43';
  rr(ctx, 0, 0, 1024, 160, 28);
  ctx.fill();
  ctx.strokeStyle = '#ffd23f';
  ctx.lineWidth = 8;
  rr(ctx, 8, 8, 1008, 144, 22);
  ctx.stroke();
  ctx.fillStyle = '#fff5dd';
  ctx.font = '900 86px "DejaVu Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SKLEP OSIEDLOWY', 512, 84);
  return finish(c, aniso);
}

function awningTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1c9b90' : '#fff3d8';
    ctx.fillRect((i * 256) / stripes, 0, 256 / stripes + 1, 64);
  }
  const tex = finish(c, aniso);
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

function coinTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(108, 92, 12, 128, 128, 128);
  g.addColorStop(0, '#fff3a8');
  g.addColorStop(0.6, '#ffd23f');
  g.addColorStop(1, '#f2a51f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#d18b14';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(128, 128, 104, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#fff6c8';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(128, 128, 86, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#0b4a4f';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 102px "DejaVu Sans", Arial, sans-serif';
  ctx.fillText('50', 128, 118);
  ctx.font = '900 40px "DejaVu Sans", Arial, sans-serif';
  ctx.fillText('GR', 128, 182);
  return finish(c, aniso);
}

function sunTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 126);
  g.addColorStop(0, 'rgba(255,252,230,1)');
  g.addColorStop(0.16, 'rgba(255,246,200,0.98)');
  g.addColorStop(0.3, 'rgba(255,230,150,0.55)');
  g.addColorStop(0.58, 'rgba(255,214,130,0.18)');
  g.addColorStop(1, 'rgba(255,214,130,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return finish(c, aniso);
}

function crateSignTexture(aniso) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffd23f';
  rr(ctx, 8, 8, 240, 304, 24);
  ctx.fill();
  ctx.strokeStyle = '#123f43';
  ctx.lineWidth = 10;
  rr(ctx, 14, 14, 228, 292, 20);
  ctx.stroke();
  ctx.fillStyle = '#123f43';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 38px "DejaVu Sans", Arial, sans-serif';
  ctx.fillText('KAUCJA', 128, 78);
  ctx.fillStyle = '#e04f3e';
  ctx.font = '900 78px "DejaVu Sans", Arial, sans-serif';
  ctx.fillText('+50', 128, 160);
  ctx.fillStyle = '#123f43';
  ctx.font = '900 60px "DejaVu Sans", Arial, sans-serif';
  ctx.fillText('gr / szt.', 128, 238);
  return finish(c, aniso);
}

export function createMachineScreen(aniso) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = aniso;

  function draw({ perItem = 50, status = 'idle', amount = 0, count = 0, lastTotal = 0 } = {}) {
    // Background
    const bg = ctx.createLinearGradient(0, 0, 0, 420);
    bg.addColorStop(0, '#07363a');
    bg.addColorStop(1, '#0b4d50');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 420);

    // Faint scanlines
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    for (let y = 0; y < 420; y += 8) ctx.fillRect(0, y, 1024, 2);

    // Glow blobs
    const glow = ctx.createRadialGradient(820, 180, 10, 820, 180, 280);
    glow.addColorStop(0, 'rgba(200,242,60,0.16)');
    glow.addColorStop(1, 'rgba(200,242,60,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 420);

    // Top row
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = status === 'busy' ? '#ffd23f' : '#c8f23c';
    ctx.beginPath();
    ctx.arc(54, 48, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9fbf3';
    ctx.font = '900 34px "DejaVu Sans", Arial, sans-serif';
    ctx.fillText('KAUCIOMAT', 82, 50);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(217,251,243,0.55)';
    ctx.font = '700 25px "DejaVu Sans", Arial, sans-serif';
    ctx.fillText('BUTELKA • PUSZKA', 972, 50);
    ctx.fillStyle = 'rgba(200,242,60,0.28)';
    ctx.fillRect(40, 82, 944, 3);

    // Main price line
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffd23f';
    ctx.font = '900 164px "Fredoka", "DejaVu Sans", Arial, sans-serif';
    const big = `${perItem} gr`;
    ctx.fillText(big, 52, 202);
    const bigWidth = ctx.measureText(big).width;
    const labelX = Math.max(470, 64 + bigWidth + 34);
    ctx.fillStyle = '#f4fff8';
    ctx.font = '700 40px "Fredoka", "DejaVu Sans", Arial, sans-serif';
    ctx.fillText('za każde', labelX, 172);
    ctx.fillText('opakowanie', labelX, 220);

    // Bottom action pill
    let label;
    let pill = '#c8f23c';
    let ink = '#083a3d';
    if (status === 'busy') {
      label = `PRZYJMUJĘ... ${count} szt.  +${formatAmount(amount)}`;
      pill = '#ffd23f';
    } else if (status === 'paid') {
      label = `DZIĘKUJEMY!  +${formatAmount(lastTotal)}  •  ${count} szt.`;
      pill = '#ffd23f';
    } else {
      label = 'WRZUĆ OPAKOWANIA  •  WCIŚNIJ E PRZY AUTOMACIE';
    }
    ctx.fillStyle = pill;
    rr(ctx, 40, 326, 944, 64, 24);
    ctx.fill();
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.font = '900 31px "DejaVu Sans", Arial, sans-serif';
    ctx.fillText(label, 512, 360);

    texture.needsUpdate = true;
  }

  function formatAmount(grosze) {
    return `${(grosze / 100).toFixed(2).replace('.', ',')} zł`;
  }

  draw({});
  return { canvas, ctx, texture, draw };
}

export function makeTextures(aniso = 4) {
  return {
    grass: grassTexture(aniso),
    pavers: paverTexture(aniso),
    sidewalk: sidewalkTexture(aniso),
    medallion: medallionTexture(aniso),
    header: headerTexture(aniso),
    kioskHeader: kioskHeaderTexture(aniso),
    kioskPoster: kioskPosterTexture(aniso),
    shopFacade: shopFacadeTexture(aniso),
    shopSign: shopSignTexture(aniso),
    awning: awningTexture(aniso),
    coin: coinTexture(aniso),
    sun: sunTexture(aniso),
    crateSign: crateSignTexture(aniso),
  };
}

export { formatMoney } from '../config.js';
