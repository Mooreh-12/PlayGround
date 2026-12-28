// Scena 2D na canvasie: nastroje łowisk, rybak, spławik i efekty
import {
  TAU, clamp, lerp, hash, rr, fillRR, glow, sky, stars, cloud, ridge, reflectionColumn,
  waveLines, birds, pine, palm, reeds, lilyPad, lantern, drawBoatBack, drawBoatFront,
  drawAngler, ANGLER_LOOKS,
} from './scene-utils.js';

// 10 łowisk korzysta z 6 bazowych scenerii; dalsze łowiska mają własny wygląd rybaka
const THEMES = ['drawBay', 'drawReeds', 'drawReef', 'drawDeep', 'drawIce', 'drawVolcano', 'drawIce', 'drawReeds', 'drawBay', 'drawDeep'];
const ZONE_LOOKS = ['bay', 'reeds', 'reef', 'deep', 'ice', 'volcano', 'crystal', 'swamp', 'mirror', 'starlight'];

function bez(p0, p1, p2, t) {
  const a = lerp(p0.x, p1.x, t), b = lerp(p0.y, p1.y, t);
  const c = lerp(p1.x, p2.x, t), d = lerp(p1.y, p2.y, t);
  return { x: lerp(a, c, t), y: lerp(b, d, t) };
}

function loopX(base, speed, t, w, margin = 200) {
  return ((base + t * speed) % (w + margin * 2)) - margin;
}

export class SceneRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.zone = 0;
    this.t = 0;
    this.w = 0;
    this.h = 0;
    this.dpr = 1;
    this.cast = { elapsed: 0, duration: 3.2, phase: 'cast', targetX: 0.42 };
    this.bobber = { x: 0, y: 0, visible: false, targetX: 0, targetY: 0, flying: false };
    this.fx = [];
    this.bend = 0;
    this.resize = this.resize.bind(this);
    this.resize();
    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(this.resize);
      this.ro.observe(canvas);
    }
    window.addEventListener('resize', this.resize);
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.round(r.width);
    this.h = Math.round(r.height);
    this.canvas.width = Math.round(r.width * this.dpr);
    this.canvas.height = Math.round(r.height * this.dpr);
  }

  setZone(index) {
    this.zone = index;
    this.fx = [];
  }

  setCast(info) {
    Object.assign(this.cast, info);
  }

  spawnSplash(x, y, count = 16, tint = [210, 245, 250]) {
    const u = clamp(Math.min(this.w / 960, this.h / 560), 0.46, 1.9);
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI * (0.15 + hash(i * 3.3 + this.t * 11) * 0.7);
      const sp = (45 + hash(i * 7.1 + 4) * 130) * u;
      this.fx.push({
        x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        life: 0.45 + hash(i * 2.9 + 8) * 0.45, max: 0.9,
        r: (1.4 + hash(i * 5.2 + 2) * 2.6) * u, c: tint,
      });
    }
  }

  render(dt) {
    dt = Math.min(dt, 0.05);
    this.t += dt;
    if (!this.w || !this.h) { this.resize(); if (!this.w) return; }
    const ctx = this.ctx;
    const { w, h } = this;
    const hy = h * 0.55;
    const u = clamp(Math.min(w / 960, h / 560), 0.46, 1.9);
    const t = this.t;

    // wygięcie wędki
    const c = this.cast;
    let want = 0.012 * Math.sin(t * 1.5);
    if (c.phase === 'cast') {
      const rem = c.duration - c.elapsed;
      if (rem < 0.55) want = 0.03 + 0.026 * Math.sin(t * 24);
    } else if (c.phase === 'caught') want = 0.2;
    this.bend += (want - this.bend) * Math.min(1, dt * 18);

    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    this[THEMES[this.zone] || 'drawBay'](ctx, w, h, hy, u, t);
    this.drawFx(ctx, dt);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  drawFx(ctx, dt) {
    for (let i = this.fx.length - 1; i >= 0; i--) {
      const p = this.fx[i];
      p.life -= dt;
      if (p.life <= 0) { this.fx.splice(i, 1); continue; }
      p.vy += 380 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const a = clamp(p.life / 0.55, 0, 1);
      ctx.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${a * 0.85})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.5 + a * 0.5), 0, TAU);
      ctx.fill();
    }
  }

  // ------------------------------------------------------------------ rig
  drawRig(ctx, w, h, hy, u, t, lookName, cx, feetY, targetY, targetXFrac) {
    const look = ANGLER_LOOKS[ZONE_LOOKS[this.zone] || lookName] || ANGLER_LOOKS[lookName];
    const tip = drawAngler(ctx, cx, feetY, u, look, t, this.bend);
    const target = { x: w * (targetXFrac ?? this.cast.targetX), y: targetY ?? (hy + (h - hy) * 0.44) };
    this.drawLineAndBobber(ctx, tip, target, u, t);
    return tip;
  }

  drawLineAndBobber(ctx, tip, target, u, t) {
    const c = this.cast;
    if (c.phase !== 'cast') {
      this.bobber = { x: target.x, y: target.y, visible: false, targetX: target.x, targetY: target.y, flying: false };
      return;
    }
    const flight = Math.min(0.42, c.duration * 0.36);
    const f = clamp(c.elapsed / flight, 0, 1);
    let pos;
    let flying = false;
    if (f < 1) {
      flying = true;
      const ctrl = { x: lerp(tip.x, target.x, 0.5), y: Math.min(tip.y, target.y) - 105 * u };
      pos = bez(tip, ctrl, target, f);
      ctx.save();
      ctx.strokeStyle = 'rgba(255,248,232,.72)';
      ctx.lineWidth = Math.max(1, 1.4 * u);
      ctx.beginPath();
      ctx.moveTo(tip.x, tip.y);
      ctx.quadraticCurveTo(ctrl.x, ctrl.y - 10 * u, pos.x, pos.y);
      ctx.stroke();
      ctx.restore();
    } else {
      const rem = c.duration - c.elapsed;
      const bob = Math.sin(t * 2.5 + c.elapsed * 0.7) * 3 * u;
      const nib = rem < 0.55 ? Math.sin(t * 27) * 2.6 * u * (1 - rem / 0.55) : 0;
      pos = { x: target.x + Math.sin(t * 1.15) * 3 * u, y: target.y + bob + nib };
      // kręgi na wodzie
      ctx.save();
      for (let k = 0; k < 2; k++) {
        const ph = (t * 0.55 + k * 0.5 + c.elapsed * 0.2) % 1;
        ctx.globalAlpha = (1 - ph) * 0.35;
        ctx.strokeStyle = '#e6fbff';
        ctx.lineWidth = 1.3 * u;
        ctx.beginPath();
        ctx.ellipse(target.x, target.y + 4 * u, (9 + ph * 30) * u, (3 + ph * 9) * u, 0, 0, TAU);
        ctx.stroke();
      }
      ctx.restore();
      // żyłka z lekkim zwisem
      const sag = (24 - Math.sin(t * 2 + c.elapsed) * 4 - nib / u * 2) * u;
      ctx.save();
      ctx.strokeStyle = 'rgba(255,248,232,.68)';
      ctx.lineWidth = Math.max(1, 1.35 * u);
      ctx.beginPath();
      ctx.moveTo(tip.x, tip.y);
      ctx.quadraticCurveTo((tip.x + pos.x) / 2, Math.max(tip.y, pos.y) + sag, pos.x, pos.y - 5 * u);
      ctx.stroke();
      ctx.restore();
    }

    // spławik
    const r = 6.2 * u;
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.fillStyle = '#2a2028';
    fillRR(ctx, -1.3 * u, -14 * u, 2.6 * u, 10 * u, 1.2 * u, '#2a2028');
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(0, -14 * u, 2.2 * u, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#f8f3e5';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.clip();
    ctx.fillStyle = '#f25b45';
    ctx.fillRect(-r, -r, r * 2, r);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.32, -r * 0.5, r * 0.3, r * 0.22, -0.5, 0, TAU);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(25,20,28,.35)';
    ctx.lineWidth = Math.max(1, u);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.stroke();
    ctx.restore();

    this.bobber = { x: pos.x, y: pos.y, visible: true, targetX: target.x, targetY: target.y, flying };
  }

  // --------------------------------------------------------------- helpers
  mountain(ctx, cx, baseY, hgt, wid, color, snow, snowDark) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx - wid, baseY);
    ctx.lineTo(cx - wid * 0.32, baseY - hgt * 0.62);
    ctx.lineTo(cx - wid * 0.06, baseY - hgt * 0.9);
    ctx.lineTo(cx + wid * 0.08, baseY - hgt);
    ctx.lineTo(cx + wid * 0.3, baseY - hgt * 0.68);
    ctx.lineTo(cx + wid, baseY);
    ctx.closePath();
    ctx.fill();
    if (snow) {
      ctx.fillStyle = snow;
      ctx.beginPath();
      ctx.moveTo(cx + wid * 0.08, baseY - hgt);
      ctx.lineTo(cx + wid * 0.3, baseY - hgt * 0.68);
      ctx.lineTo(cx + wid * 0.17, baseY - hgt * 0.68);
      ctx.lineTo(cx + wid * 0.11, baseY - hgt * 0.76);
      ctx.lineTo(cx + wid * 0.03, baseY - hgt * 0.64);
      ctx.lineTo(cx - wid * 0.13, baseY - hgt * 0.68);
      ctx.lineTo(cx - wid * 0.06, baseY - hgt * 0.9);
      ctx.closePath();
      ctx.fill();
      if (snowDark) {
        ctx.fillStyle = snowDark;
        ctx.beginPath();
        ctx.moveTo(cx + wid * 0.08, baseY - hgt);
        ctx.lineTo(cx + wid * 0.3, baseY - hgt * 0.68);
        ctx.lineTo(cx + wid * 0.14, baseY - hgt * 0.59);
        ctx.lineTo(cx + wid * 0.06, baseY - hgt * 0.74);
        ctx.lineTo(cx, baseY - hgt * 0.72);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  frond(ctx, x, y, len, ang, color, alpha, t, phase = 0) {
    ctx.save();
    ctx.translate(x, y);
    const sway = Math.sin(t * 0.9 + phase) * 0.06;
    ctx.rotate(ang + sway);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.55, -len * 0.32, len, 0);
    ctx.quadraticCurveTo(len * 0.55, len * 0.12, 0, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.5, -len * 0.08, len, 0);
    ctx.stroke();
    ctx.restore();
  }

  fireflies(ctx, w, h, t, count, seed, color = '#ffe891', top = 0.35, bottom = 0.9) {
    ctx.save();
    for (let i = 0; i < count; i++) {
      const x = (hash(i * 4.3 + seed) * w + Math.sin(t * (0.25 + hash(i + 9) * 0.3) + i) * w * 0.08 + w) % w;
      const y = h * (top + hash(i * 7.7 + seed + 2) * (bottom - top)) + Math.cos(t * 0.5 + i * 2) * h * 0.025;
      const a = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * (1.1 + hash(i + 4) * 1.3) + i * 2.4), 2);
      glow(ctx, x, y, 16, color, a * 0.75);
      ctx.globalAlpha = a;
      ctx.fillStyle = '#fffbe6';
      ctx.beginPath();
      ctx.arc(x, y, 1.7, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  bucket(ctx, x, y, u, fill = '#7b4b32') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(u, u);
    ctx.fillStyle = 'rgba(10,15,20,.25)';
    ctx.beginPath(); ctx.ellipse(0, 1, 22, 6, 0, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(0, -30, 0, 0);
    g.addColorStop(0, fill);
    g.addColorStop(1, 'rgba(30,18,20,.95)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-16, -28); ctx.lineTo(16, -28); ctx.lineTo(12, 0); ctx.lineTo(-12, 0); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2a1d21';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, -28, 16, 5, 0, 0, TAU); ctx.fillStyle = '#163744'; ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#d9b36c'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-14, -19); ctx.quadraticCurveTo(0, -15, 14, -19); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-13, -7); ctx.quadraticCurveTo(0, -3, 13, -7); ctx.stroke();
    // ogonek ryby wystający z wiadra
    ctx.fillStyle = '#7fc7d4';
    ctx.beginPath();
    ctx.moveTo(5, -29); ctx.quadraticCurveTo(16, -45, 23, -39); ctx.quadraticCurveTo(16, -32, 10, -27); ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ================================================================ 0 BAY
  drawBay(ctx, w, h, hy, u, t) {
    sky(ctx, w, h, [[0, '#10234a'], [0.36, '#384982'], [0.6, '#a6547d'], [0.82, '#f18d65'], [1, '#ffd388']]);
    stars(ctx, w, hy, t, 46, 3, '#ffe9df');
    const sx = w * 0.27, sy = hy - h * 0.1, sr = h * 0.083;
    glow(ctx, sx, sy, h * 0.55, 'rgba(255,186,105,.62)', 0.8);
    const sg = ctx.createLinearGradient(0, sy - sr, 0, sy + sr);
    sg.addColorStop(0, '#fff8dc'); sg.addColorStop(1, '#ffc56d');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill();

    // chmury
    for (let i = 0; i < 5; i++) {
      const cx = loopX(hash(i * 2.3) * w, 5 + i * 2, t, w, 220);
      const cy = hy * (0.2 + hash(i + 4) * 0.42);
      cloud(ctx, cx, cy, (34 + i * 11) * (0.7 + u * 0.35), i % 2 ? '#f5a67c' : '#d77c8c', 0.42);
    }
    cloud(ctx, sx - 20, sy + 20, 86 * u, '#ffd29a', 0.28);

    // wzgórza
    ridge(ctx, w, hy + 3, h * 0.075, 0.8, 0.0032, 'rgba(97,67,115,.82)', hy + h * 0.18);
    ridge(ctx, w, hy + 4, h * 0.05, 2.5, 0.0062, 'rgba(55,57,100,.92)', hy + h * 0.2);
    ridge(ctx, w, hy + 6, h * 0.03, 1.4, 0.012, '#1d2f4d', hy + h * 0.22);
    for (let i = 0; i < 9; i++) {
      const px = w * 0.015 + i * w * 0.022 + hash(i) * w * 0.012;
      pine(ctx, px, hy + h * 0.012 + (i % 3) * 2, h * (0.055 + hash(i + 5) * 0.035), '#142743', 0.96);
    }

    // woda
    const wg = ctx.createLinearGradient(0, hy, 0, h);
    wg.addColorStop(0, '#f0a06f'); wg.addColorStop(0.14, '#bd787e'); wg.addColorStop(0.4, '#2a7b89'); wg.addColorStop(0.75, '#0d4863'); wg.addColorStop(1, '#082f48');
    ctx.fillStyle = wg; ctx.fillRect(0, hy, w, h - hy);
    ctx.fillStyle = 'rgba(26,34,64,.25)';
    ctx.beginPath(); ctx.moveTo(0, hy + h * 0.055);
    for (let x = 0; x <= w; x += 30) ctx.lineTo(x, hy + 6 + Math.sin(x * 0.006 + 2.5) * h * 0.02);
    ctx.lineTo(w, hy); ctx.lineTo(0, hy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,220,160,.35)'; ctx.fillRect(0, hy, w, 2.2);
    reflectionColumn(ctx, sx, hy + 3, h * 0.97, '#ffd28b', t, w * 0.09, 0.62, 1.3, 24);
    waveLines(ctx, w, hy, h, t, '#b9e8e0', 8, 0.22, 2, 2);

    // pomost
    const deckY = h * 0.842;
    const pierX = w - Math.max(w * 0.25, 300 * u);
    const deckYAt = (x) => deckY - 5 * u * clamp((x - pierX) / Math.max(1, w - pierX), 0, 1);
    // pale
    for (const px of [pierX + 12 * u, pierX + (w - pierX) * 0.42, w - 26 * u]) {
      const top = deckYAt(px) - 4 * u;
      const pg = ctx.createLinearGradient(px - 8 * u, 0, px + 8 * u, 0);
      pg.addColorStop(0, '#2a1b2b'); pg.addColorStop(0.5, '#5b3b3b'); pg.addColorStop(1, '#261827');
      fillRR(ctx, px - 8 * u, top, 16 * u, h - top + 8 * u, 4 * u, pg);
      ctx.fillStyle = 'rgba(255,214,160,.18)';
      ctx.fillRect(px - 8 * u, top, 3 * u, h - top);
    }
    // poszycie
    const faceH = 17 * u;
    ctx.beginPath();
    ctx.moveTo(pierX, deckYAt(pierX)); ctx.lineTo(w, deckYAt(w)); ctx.lineTo(w, deckYAt(w) + faceH); ctx.lineTo(pierX, deckYAt(pierX) + faceH); ctx.closePath();
    ctx.fillStyle = '#33212d'; ctx.fill();
    const tg = ctx.createLinearGradient(0, deckY - 8 * u, 0, deckY + faceH);
    tg.addColorStop(0, '#986545'); tg.addColorStop(0.55, '#704735'); tg.addColorStop(1, '#4b2d2e');
    ctx.beginPath();
    ctx.moveTo(pierX + 4 * u, deckYAt(pierX) - 9 * u); ctx.lineTo(w, deckYAt(w) - 10 * u); ctx.lineTo(w, deckYAt(w) + 2 * u); ctx.lineTo(pierX + 4 * u, deckYAt(pierX) + 2 * u); ctx.closePath();
    ctx.fillStyle = tg; ctx.fill();
    ctx.strokeStyle = 'rgba(40,22,28,.35)'; ctx.lineWidth = Math.max(1, 1.6 * u);
    for (let x = pierX + 26 * u; x < w; x += 34 * u) {
      ctx.beginPath(); ctx.moveTo(x, deckYAt(x) - 9 * u); ctx.lineTo(x - 3 * u, deckYAt(x) + 2 * u); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,205,140,.32)'; ctx.lineWidth = 2 * u;
    ctx.beginPath(); ctx.moveTo(pierX + 4 * u, deckYAt(pierX) - 8 * u); ctx.lineTo(w, deckYAt(w) - 9 * u); ctx.stroke();

    // latarnia na pomoście
    const poleX = pierX + 28 * u;
    fillRR(ctx, poleX - 3.5 * u, deckYAt(poleX) - 128 * u, 7 * u, 132 * u, 3 * u, '#2a1c29');
    ctx.strokeStyle = '#2a1c29'; ctx.lineWidth = 5 * u; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(poleX, deckYAt(poleX) - 126 * u); ctx.quadraticCurveTo(poleX + 12 * u, deckYAt(poleX) - 142 * u, poleX + 34 * u, deckYAt(poleX) - 132 * u); ctx.stroke();
    ctx.strokeStyle = '#2a1c29'; ctx.lineWidth = 2.4 * u;
    ctx.beginPath(); ctx.moveTo(poleX, deckYAt(poleX) - 132 * u); ctx.lineTo(poleX, deckYAt(poleX) - 140 * u); ctx.stroke();
    lantern(ctx, poleX + 34 * u, deckYAt(poleX) - 116 * u, u * 1.02, t);
    glow(ctx, poleX + 34 * u, deckYAt(poleX) - 100 * u, 95 * u, 'rgba(255,186,90,.3)', 0.8);

    // rybak
    const cx = w - 186 * u, feetY = deckYAt(w - 186 * u) - 6 * u;
    this.drawRig(ctx, w, h, hy, u, t, 'bay', cx, feetY, hy + (h - hy) * 0.46);
    this.bucket(ctx, cx + 76 * u, feetY + 3 * u, u * 0.95);

    // pierwszy plan
    reeds(ctx, w * 0.05, h + 8 * u, 13, h * 0.2, u, t, ['#17313c', '#112632', '#274444', '#6a4938'], 4, 95);
    glow(ctx, w * 0.84, h * 0.15, 70 * u, 'rgba(255,200,130,.14)', 0.7);
    this.fireflies(ctx, w, h, t, 7, 5, '#ffe08f', 0.45, 0.86);
  }

  // ============================================================== 1 REEDS
  drawReeds(ctx, w, h, hy, u, t) {
    sky(ctx, w, h, [[0, '#0f3a44'], [0.38, '#3a7e77'], [0.7, '#a4cba3'], [0.9, '#f3dda6'], [1, '#ffeab8']]);
    const sx = w * 0.33, sy = hy - h * 0.23, sr = h * 0.058;
    glow(ctx, sx, sy, h * 0.5, 'rgba(255,243,196,.55)', 0.7);
    ctx.fillStyle = '#fff6d2';
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill();
    for (let i = 0; i < 4; i++) {
      const cx = loopX(hash(i * 3.1 + 2) * w, 3 + i, t, w, 200);
      cloud(ctx, cx, hy * (0.26 + hash(i) * 0.4), (42 + i * 12) * (0.65 + u * 0.3), '#e9f3dc', 0.3);
    }
    ridge(ctx, w, hy + 3, h * 0.08, 1.3, 0.0034, 'rgba(64,128,112,.8)', hy + h * 0.2);
    ridge(ctx, w, hy + 4, h * 0.05, 2.8, 0.0065, 'rgba(42,97,87,.94)', hy + h * 0.2);
    ridge(ctx, w, hy + 6, h * 0.028, 0.4, 0.013, '#1b4c46', hy + h * 0.22);
    for (let i = 0; i < 7; i++) {
      pine(ctx, w * 0.72 + i * w * 0.035 + hash(i) * 14, hy + h * 0.014, h * (0.06 + hash(i + 2) * 0.04), '#153f3f', 0.92);
    }
    // woda
    const wg = ctx.createLinearGradient(0, hy, 0, h);
    wg.addColorStop(0, '#d9dfb1'); wg.addColorStop(0.18, '#82b59b'); wg.addColorStop(0.45, '#367f7d'); wg.addColorStop(0.76, '#134756'); wg.addColorStop(1, '#0a303e');
    ctx.fillStyle = wg; ctx.fillRect(0, hy, w, h - hy);
    ctx.fillStyle = 'rgba(27,76,70,.3)';
    ctx.beginPath(); ctx.moveTo(0, hy + h * 0.05);
    for (let x = 0; x <= w; x += 28) ctx.lineTo(x, hy + 6 + Math.sin(x * 0.006 + 1.2) * h * 0.018);
    ctx.lineTo(w, hy); ctx.lineTo(0, hy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,243,200,.34)'; ctx.fillRect(0, hy, w, 2);
    reflectionColumn(ctx, sx, hy + 3, h * 0.95, '#fff1bd', t, w * 0.075, 0.34, 2.1, 20);
    waveLines(ctx, w, hy, h, t, '#dcf5da', 8, 0.2, 2, 5);

    // lilie na wodzie
    const pads = [[0.16, 0.66, 26, true], [0.27, 0.72, 19, false], [0.36, 0.61, 15, false], [0.08, 0.8, 21, false], [0.47, 0.85, 17, true], [0.58, 0.67, 13, false], [0.23, 0.86, 24, false]];
    for (const [fx, fy, r, fl] of pads) {
      lilyPad(ctx, w * fx, h * fy, r * u * 1.02, t, 'rgba(43,112,81,.88)', fl);
    }
    // pasma mgły
    for (let i = 0; i < 3; i++) {
      const mx = loopX(hash(i + 7) * w, 7 + i * 3, t, w, 260);
      ctx.save(); ctx.globalAlpha = 0.2; ctx.fillStyle = '#eef6e2';
      ctx.beginPath(); ctx.ellipse(mx, hy + (i - 1) * 11 * u, 170 * u, 13 * u, 0, 0, TAU); ctx.fill(); ctx.restore();
    }

    // łódka
    const bx = w - 192 * u, deckY = h * 0.812;
    const pal = { hull: '#295d63', hullTop: '#3a817f', rim: '#d8a465', inner: '#10373f', stripe: '#eccb86', foam: 'rgba(232,246,224,.5)' };
    drawBoatBack(ctx, bx, deckY, u, pal, t);
    // maszt z latarenką na dziobie
    ctx.strokeStyle = '#2a2028'; ctx.lineWidth = 5 * u; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx - 142 * u, deckY + 2 * u); ctx.quadraticCurveTo(bx - 146 * u, deckY - 92 * u, bx - 120 * u, deckY - 104 * u); ctx.stroke();
    lantern(ctx, bx - 118 * u, deckY - 88 * u, u * 0.85, t);
    this.drawRig(ctx, w, h, hy, u, t, 'reeds', bx - 4 * u, deckY + 3 * u, hy + (h - hy) * 0.4);
    drawBoatFront(ctx, bx, deckY, u, pal, t);
    this.bucket(ctx, bx + 76 * u, deckY + 6 * u, u * 0.82, '#6f5135');

    // trzciny pierwszego planu
    reeds(ctx, w * 0.045, h + 12 * u, 18, h * 0.36, u, t, ['#103238', '#164047', '#0c2a33', '#5f4233'], 2, 110);
    reeds(ctx, w * 0.2, h + 12 * u, 8, h * 0.24, u, t, ['#103238', '#1b4a4c', '#654632'], 8, 80);
    reeds(ctx, w * 0.93, h + 12 * u, 7, h * 0.22, u, t, ['#0e2d35', '#164047', '#5f4233'], 12, 70);
    this.fireflies(ctx, w, h, t, 16, 2, '#f3f59a', 0.36, 0.9);
  }

  // =============================================================== 2 REEF
  drawReef(ctx, w, h, hy, u, t) {
    sky(ctx, w, h, [[0, '#0d69b3'], [0.42, '#49bde4'], [0.74, '#b4ebee'], [1, '#fff0cf']]);
    const sx = w * 0.26, sy = hy - h * 0.24, sr = h * 0.062;
    glow(ctx, sx, sy, h * 0.52, 'rgba(255,247,200,.52)', 0.8);
    ctx.fillStyle = '#fffbe6';
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.fill();
    for (let i = 0; i < 6; i++) {
      const cx = loopX(hash(i * 2.7 + 1) * w, 4 + i * 1.6, t, w, 220);
      const cy = hy * (0.17 + hash(i + 6) * 0.42);
      const s = (34 + hash(i + 3) * 26) * (0.65 + u * 0.35);
      cloud(ctx, cx, cy, s, '#ffffff', 0.84);
      cloud(ctx, cx + s * 0.1, cy + s * 0.12, s * 0.82, '#d4f1f4', 0.5);
    }
    birds(ctx, w, hy, t, '#ffffff', 5, 4);

    // wyspa z palmami
    const ix = w * 0.12;
    ctx.fillStyle = '#2a6a6e';
    ctx.beginPath(); ctx.ellipse(ix, hy + 4, w * 0.12, h * 0.045, 0, Math.PI, TAU); ctx.fill();
    ctx.fillStyle = '#3d8a7b';
    ctx.beginPath(); ctx.ellipse(ix - w * 0.02, hy + 2, w * 0.08, h * 0.033, 0, Math.PI, TAU); ctx.fill();
    const palms = [[-0.035, 0.2, -0.2], [0.005, 0.25, 0.12], [0.04, 0.17, 0.26]];
    for (const [dx, hh, ln] of palms) palm(ctx, ix + w * dx, hy + 2, h * hh, ln, '#1d5158', t, 0.95, 0.86);

    // woda
    const wg = ctx.createLinearGradient(0, hy, 0, h);
    wg.addColorStop(0, '#65e0d4'); wg.addColorStop(0.24, '#27b8cb'); wg.addColorStop(0.58, '#0d80a9'); wg.addColorStop(1, '#06527c');
    ctx.fillStyle = wg; ctx.fillRect(0, hy, w, h - hy);
    // promienie słońca pod wodą
    ctx.save();
    for (let i = 0; i < 4; i++) {
      ctx.globalAlpha = 0.075 - i * 0.012;
      ctx.fillStyle = '#ffffff';
      const x = w * (0.1 + i * 0.2) + Math.sin(t * 0.3 + i) * 16;
      ctx.beginPath(); ctx.moveTo(x, hy); ctx.lineTo(x + 60 * u, hy); ctx.lineTo(x + 250 * u, h); ctx.lineTo(x + 110 * u, h); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // rafa pod powierzchnią
    ctx.save();
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 6; i++) {
      const rx = w * (0.06 + i * 0.075), ry = h * (0.86 + (i % 3) * 0.035), rh = h * (0.09 + hash(i + 2) * 0.08);
      ctx.strokeStyle = i % 2 ? '#0a5f7e' : '#0d7492';
      ctx.lineWidth = 6.5 * u; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rx, ry); ctx.quadraticCurveTo(rx - 8 * u, ry - rh * 0.55, rx - 22 * u, ry - rh);
      ctx.moveTo(rx, ry - rh * 0.3); ctx.quadraticCurveTo(rx + 14 * u, ry - rh * 0.6, rx + 22 * u, ry - rh * 0.92);
      ctx.moveTo(rx - 10 * u, ry - rh * 0.56); ctx.quadraticCurveTo(rx - 28 * u, ry - rh * 0.58, rx - 34 * u, ry - rh * 0.8);
      ctx.stroke();
    }
    ctx.restore();
    // ławica rybek
    ctx.save();
    for (let i = 0; i < 9; i++) {
      const fx = ((hash(i + 3) * w + t * (18 + hash(i) * 16)) % (w + 60)) - 30;
      const fy = hy + h * (0.15 + hash(i + 7) * 0.2) + Math.sin(t * 1.1 + i) * 5;
      const fs = (4.5 + hash(i + 4) * 3) * u;
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = i % 3 === 0 ? '#ffe588' : '#d4fbff';
      ctx.beginPath(); ctx.ellipse(fx, fy, fs, fs * 0.42, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.moveTo(fx + fs * 0.8, fy); ctx.lineTo(fx + fs * 1.6, fy - fs * 0.5); ctx.lineTo(fx + fs * 1.6, fy + fs * 0.5); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(0, hy, w, 2.2);
    reflectionColumn(ctx, sx, hy + 3, h * 0.94, '#fff6cf', t, w * 0.075, 0.34, 0.4, 22);
    waveLines(ctx, w, hy, h, t, '#ffffff', 7, 0.28, 2, 7);

    // boja
    const buoyX = w * 0.36 + Math.sin(t * 1.2) * 3 * u, buoyY = hy + (h - hy) * 0.2 + Math.sin(t * 1.8) * 2.4 * u;
    ctx.save();
    ctx.translate(buoyX, buoyY);
    ctx.fillStyle = '#f6f3e8';
    ctx.beginPath(); ctx.ellipse(0, 3 * u, 12 * u, 5 * u, 0, 0, TAU); ctx.fill();
    fillRR(ctx, -4.5 * u, -10 * u, 9 * u, 13 * u, 3 * u, '#ef5a4c');
    ctx.fillStyle = '#ffe8a3'; ctx.beginPath(); ctx.arc(0, -11 * u, 3.4 * u, 0, TAU); ctx.fill();
    ctx.restore();

    // tropikalne liście w lewym górnym rogu
    this.frond(ctx, -8, h * 0.08, 170 * u, 0.26, '#0d4b59', 0.9, t, 0.4);
    this.frond(ctx, -14, h * 0.13, 140 * u, 0.48, '#12606b', 0.82, t, 1.8);
    this.frond(ctx, -10, h * 0.04, 120 * u, 0.08, '#0a3f4e', 0.85, t, 3.1);

    // łódka
    const bx = w - 190 * u, deckY = h * 0.82;
    const pal = { hull: '#1e7084', hullTop: '#3497a5', rim: '#f1dfbd', inner: '#0c4c61', stripe: '#ffd166', foam: 'rgba(255,255,255,.55)' };
    drawBoatBack(ctx, bx, deckY, u, pal, t);
    this.drawRig(ctx, w, h, hy, u, t, 'reef', bx - 4 * u, deckY + 3 * u, hy + (h - hy) * 0.41);
    drawBoatFront(ctx, bx, deckY, u, pal, t);
    this.bucket(ctx, bx + 80 * u, deckY + 5 * u, u * 0.8, '#cf8a4f');
    this.fireflies(ctx, w, h, t, 5, 9, '#ffffff', 0.35, 0.66);
  }

  // =============================================================== 3 DEEP
  drawDeep(ctx, w, h, hy, u, t) {
    sky(ctx, w, h, [[0, '#040921'], [0.36, '#101845'], [0.66, '#25265c'], [0.86, '#4b3a77'], [1, '#7c5089']]);
    stars(ctx, w, hy, t, 130, 8, '#f4f1ff');
    const mx = w * 0.3, my = hy - h * 0.25, mr = h * 0.076;
    glow(ctx, mx, my, h * 0.55, 'rgba(170,180,255,.42)', 0.85);
    const mg = ctx.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mx, my, mr);
    mg.addColorStop(0, '#fffdf2'); mg.addColorStop(1, '#d9d3c4');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(126,120,150,.18)';
    for (const [dx, dy, r] of [[-0.3, -0.15, 0.22], [0.25, 0.22, 0.17], [0.12, -0.36, 0.1], [-0.22, 0.34, 0.13]]) {
      ctx.beginPath(); ctx.arc(mx + dx * mr, my + dy * mr, r * mr, 0, TAU); ctx.fill();
    }
    for (let i = 0; i < 4; i++) {
      const cx = loopX(hash(i * 4.1 + 3) * w, 4 + i * 2, t, w, 200);
      cloud(ctx, cx, hy * (0.24 + hash(i + 3) * 0.36), (38 + i * 10) * (0.65 + u * 0.3), '#222a60', 0.55);
    }
    // spadająca gwiazda
    const sh = (t % 11) / 11;
    if (sh < 0.06) {
      const f = sh / 0.06;
      const x0 = w * 0.62 + f * w * 0.22, y0 = h * 0.06 + f * h * 0.12;
      ctx.save(); ctx.globalAlpha = Math.sin(f * Math.PI) * 0.85; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 - 34, y0 - 18); ctx.stroke(); ctx.restore();
    }

    // dalekie wzgórza i skały
    ridge(ctx, w, hy + 4, h * 0.07, 3.1, 0.0038, '#141b42', hy + h * 0.18);
    for (const [fx, hh, ww] of [[0.54, 0.055, 0.06], [0.68, 0.04, 0.045], [0.93, 0.07, 0.05]]) {
      ctx.fillStyle = '#111737';
      ctx.beginPath();
      ctx.moveTo(w * fx - w * ww, hy + 5); ctx.quadraticCurveTo(w * fx - w * ww * 0.35, hy - h * hh, w * fx, hy - h * hh); ctx.quadraticCurveTo(w * fx + w * ww * 0.3, hy - h * hh * 0.6, w * fx + w * ww, hy + 5); ctx.closePath(); ctx.fill();
    }

    // latarnia morska na klifie
    const lx = w * 0.17, cliffTop = hy - h * 0.125;
    const lh = h * 0.27, lampY = cliffTop - lh * 0.86;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const beamAngle = Math.sin(t * 0.42) * 0.34 - 0.08;
    ctx.translate(lx, lampY);
    ctx.rotate(beamAngle);
    for (const dir of [-1, 1]) {
      const bg = ctx.createLinearGradient(0, 0, dir * w * 0.55, 0);
      bg.addColorStop(0, 'rgba(255,241,190,.34)'); bg.addColorStop(1, 'rgba(255,241,190,0)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dir * w * 0.55, -w * 0.075); ctx.lineTo(dir * w * 0.55, w * 0.075); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = '#0d1333';
    ctx.beginPath();
    ctx.moveTo(0, hy + 8); ctx.lineTo(0, cliffTop + h * 0.02);
    ctx.bezierCurveTo(w * 0.05, cliffTop - h * 0.035, w * 0.1, cliffTop + h * 0.03, w * 0.16, cliffTop);
    ctx.bezierCurveTo(w * 0.215, cliffTop - h * 0.025, w * 0.26, cliffTop + h * 0.075, w * 0.35, hy + 6);
    ctx.lineTo(w * 0.35, hy + 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,140,200,.28)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, cliffTop + h * 0.016); ctx.bezierCurveTo(w * 0.05, cliffTop - h * 0.035, w * 0.1, cliffTop + h * 0.03, w * 0.16, cliffTop); ctx.stroke();
    // wieża
    const twB = 26 * u, twT = 16 * u, base = cliffTop + 5;
    ctx.beginPath(); ctx.moveTo(lx - twB, base); ctx.lineTo(lx - twT, lampY + 14 * u); ctx.lineTo(lx + twT, lampY + 14 * u); ctx.lineTo(lx + twB, base); ctx.closePath();
    const tg = ctx.createLinearGradient(lx - twB, 0, lx + twB, 0);
    tg.addColorStop(0, '#6d76a8'); tg.addColorStop(0.45, '#e3e6f4'); tg.addColorStop(1, '#8c92ba');
    ctx.fillStyle = tg; ctx.fill();
    ctx.fillStyle = 'rgba(42,44,92,.62)';
    for (const f of [0.22, 0.52, 0.8]) {
      const y = base + (lampY + 14 * u - base) * f;
      const hw = twB + (twT - twB) * f;
      ctx.beginPath(); ctx.moveTo(lx - hw, y); ctx.lineTo(lx - hw + 1, y - lh * 0.07); ctx.lineTo(lx + hw - 1, y - lh * 0.07); ctx.lineTo(lx + hw, y); ctx.closePath(); ctx.fill();
    }
    // galeria i latarnia
    fillRR(ctx, lx - 25 * u, lampY + 10 * u, 50 * u, 7 * u, 3 * u, '#24284e');
    glow(ctx, lx, lampY, 100 * u, 'rgba(255,226,150,.55)', 0.85);
    fillRR(ctx, lx - 14 * u, lampY - 16 * u, 28 * u, 28 * u, 5 * u, '#ffe9a8');
    ctx.strokeStyle = '#2a2d52'; ctx.lineWidth = 2.6 * u;
    ctx.strokeRect(lx - 14 * u, lampY - 16 * u, 28 * u, 28 * u);
    ctx.beginPath(); ctx.moveTo(lx, lampY - 16 * u); ctx.lineTo(lx, lampY + 12 * u); ctx.stroke();
    ctx.fillStyle = '#2b1b3a';
    ctx.beginPath(); ctx.moveTo(lx - 20 * u, lampY - 15 * u); ctx.lineTo(lx, lampY - 42 * u); ctx.lineTo(lx + 20 * u, lampY - 15 * u); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#24193f'; ctx.beginPath(); ctx.arc(lx, lampY - 43 * u, 4 * u, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffd98a';
    for (const f of [0.36, 0.67]) {
      const y = base + (lampY + 14 * u - base) * f;
      fillRR(ctx, lx - 3 * u, y - 6 * u, 7 * u, 11 * u, 3 * u, '#ffd98a');
    }

    // woda
    const wg = ctx.createLinearGradient(0, hy, 0, h);
    wg.addColorStop(0, '#413e7b'); wg.addColorStop(0.16, '#26336e'); wg.addColorStop(0.45, '#10245b'); wg.addColorStop(0.78, '#081640'); wg.addColorStop(1, '#040c25');
    ctx.fillStyle = wg; ctx.fillRect(0, hy, w, h - hy);
    ctx.fillStyle = 'rgba(7,12,38,.4)';
    ctx.beginPath(); ctx.moveTo(0, hy + 5); ctx.lineTo(w * 0.35, hy + 5); ctx.lineTo(w * 0.28, hy + h * 0.07); ctx.lineTo(0, hy + h * 0.085); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(190,185,255,.35)'; ctx.fillRect(0, hy, w, 2);
    reflectionColumn(ctx, mx, hy + 4, h * 0.97, '#dadcff', t, w * 0.08, 0.48, 4.2, 24);
    reflectionColumn(ctx, lx + 12 * u, hy + 6, h * 0.7, '#ffd88c', t, w * 0.035, 0.2, 0.8, 12);
    // bioluminescencja
    ctx.save();
    for (let i = 0; i < 46; i++) {
      const bx = hash(i * 3.9 + 4) * w;
      const by = hy + 8 + Math.pow(hash(i * 6.1 + 2), 1.3) * (h - hy) * 0.82;
      const a = 0.18 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(t * (1 + hash(i + 3) * 1.6) + i * 2.2), 3);
      ctx.globalAlpha = a * 0.55;
      glow(ctx, bx, by, 10 * u, '#6ff5ea', 0.8);
      ctx.globalAlpha = a;
      ctx.fillStyle = '#c8fffb';
      ctx.beginPath(); ctx.arc(bx, by, (1.1 + hash(i + 8) * 1.2) * u, 0, TAU); ctx.fill();
    }
    ctx.restore();
    waveLines(ctx, w, hy, h, t, '#8a9cff', 8, 0.2, 2, 9);
    waveLines(ctx, w, hy, h, t, '#5de6e0', 4, 0.13, 1, 12);

    // łódka
    const bx = w - 188 * u, deckY = h * 0.82;
    const pal = { hull: '#1c2c56', hullTop: '#2b4174', rim: '#d3a35c', inner: '#0a1739', stripe: '#ffcf6b', foam: 'rgba(130,160,255,.42)' };
    drawBoatBack(ctx, bx, deckY, u, pal, t);
    ctx.strokeStyle = '#151a35'; ctx.lineWidth = 5 * u; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx - 138 * u, deckY + 2 * u); ctx.quadraticCurveTo(bx - 140 * u, deckY - 82 * u, bx - 116 * u, deckY - 92 * u); ctx.stroke();
    lantern(ctx, bx - 114 * u, deckY - 78 * u, u * 0.85, t, '#ffd27a');
    this.drawRig(ctx, w, h, hy, u, t, 'deep', bx - 2 * u, deckY + 3 * u, hy + (h - hy) * 0.43);
    drawBoatFront(ctx, bx, deckY, u, pal, t);
    this.fireflies(ctx, w, h, t, 12, 11, '#7ff5ee', 0.48, 0.82);
  }

  // ================================================================ 4 ICE
  drawIce(ctx, w, h, hy, u, t) {
    sky(ctx, w, h, [[0, '#03102a'], [0.34, '#092b48'], [0.64, '#11475c'], [0.9, '#1c6371'], [1, '#297b83']]);
    stars(ctx, w, hy, t, 110, 12, '#f2f8ff');

    // zorza
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const cols = [[91, 255, 197], [88, 202, 255], [178, 126, 255]];
    for (let r = 0; r < 3; r++) {
      const base = h * (0.11 + r * 0.075), amp = h * (0.037 + r * 0.009), freq = 0.0052 + r * 0.0012;
      const speed = 0.16 + r * 0.06, phase = r * 1.9, len = h * (0.11 + r * 0.035);
      const [cr, cg, cb] = cols[r];
      const ag = ctx.createLinearGradient(0, base - len, 0, base + h * 0.035);
      ag.addColorStop(0, `rgba(${cr},${cg},${cb},0)`);
      ag.addColorStop(0.68, `rgba(${cr},${cg},${cb},.34)`);
      ag.addColorStop(0.93, `rgba(${cr},${cg},${cb},.16)`);
      ag.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
      ctx.fillStyle = ag;
      ctx.beginPath();
      for (let x = -20; x <= w + 20; x += 18) {
        const yb = base + Math.sin(x * freq + t * speed + phase) * amp + Math.sin(x * freq * 2.3 - t * 0.11 + r) * amp * 0.45;
        const yt = yb - len * (0.62 + 0.38 * Math.sin(x * freq * 1.6 + t * 0.22 + phase * 2));
        if (x === -20) ctx.moveTo(x, yt); else ctx.lineTo(x, yt);
      }
      for (let x = w + 20; x >= -20; x -= 18) {
        const yb = base + Math.sin(x * freq + t * speed + phase) * amp + Math.sin(x * freq * 2.3 - t * 0.11 + r) * amp * 0.45;
        ctx.lineTo(x, yb);
      }
      ctx.closePath(); ctx.fill();
      // pionowe smugi
      for (let i = 0; i < 18; i++) {
        const x = hash(i * 5.3 + r * 17) * w;
        const yb = base + Math.sin(x * freq + t * speed + phase) * amp;
        ctx.strokeStyle = `rgba(${cr},${cg},${cb},${0.07 + 0.06 * Math.sin(t * 0.8 + i + r)})`;
        ctx.lineWidth = 1.6 + hash(i + 3) * 2.2;
        ctx.beginPath(); ctx.moveTo(x, yb - len * 0.75); ctx.lineTo(x + Math.sin(t * 0.4 + i) * 5, yb); ctx.stroke();
      }
    }
    ctx.restore();

    // księżyc
    const mx = w * 0.8, my = hy * 0.3;
    glow(ctx, mx, my, h * 0.17, 'rgba(200,235,255,.4)', 0.7);
    ctx.fillStyle = '#eef8ff'; ctx.beginPath(); ctx.arc(mx, my, h * 0.032, 0, TAU); ctx.fill();

    // góry
    this.mountain(ctx, w * 0.16, hy + 4, h * 0.2, w * 0.18, '#1c3c62', '#bfe0f0', '#8bb7d4');
    this.mountain(ctx, w * 0.42, hy + 4, h * 0.15, w * 0.16, '#1f466a', '#c9e8f4', '#8dbbd6');
    this.mountain(ctx, w * 0.68, hy + 4, h * 0.22, w * 0.19, '#173657', '#b6d9ec', '#7daccc');
    this.mountain(ctx, w * 0.93, hy + 4, h * 0.17, w * 0.16, '#153352', '#aed4e9', '#76a6c8');
    ridge(ctx, w, hy + 6, h * 0.025, 0.5, 0.013, '#0f2d4b', hy + h * 0.2);

    // woda
    const wg = ctx.createLinearGradient(0, hy, 0, h);
    wg.addColorStop(0, '#57b3c8'); wg.addColorStop(0.24, '#2b7fa0'); wg.addColorStop(0.58, '#12476a'); wg.addColorStop(1, '#06213f');
    ctx.fillStyle = wg; ctx.fillRect(0, hy, w, h - hy);
    ctx.fillStyle = 'rgba(11,35,60,.32)';
    ctx.beginPath(); ctx.moveTo(0, hy + h * 0.045);
    for (let x = 0; x <= w; x += 26) ctx.lineTo(x, hy + 5 + Math.sin(x * 0.007 + 2) * h * 0.015);
    ctx.lineTo(w, hy); ctx.lineTo(0, hy); ctx.closePath(); ctx.fill();
    // odbicie zorzy
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    reflectionColumn(ctx, w * 0.22, hy + 2, h * 0.8, '#5ff5c4', t, w * 0.1, 0.17, 2.3, 16);
    reflectionColumn(ctx, w * 0.5, hy + 2, h * 0.72, '#5cc8ff', t, w * 0.08, 0.13, 1.1, 14);
    ctx.restore();
    reflectionColumn(ctx, mx, hy + 3, h * 0.88, '#d7f1ff', t, w * 0.05, 0.3, 3.3, 18);
    waveLines(ctx, w, hy, h, t, '#c9f6ff', 8, 0.23, 2, 6);

    // kry lodowe
    for (let i = 0; i < 5; i++) {
      const fx = w * (0.1 + i * 0.105) + Math.sin(t * 0.7 + i) * 4;
      const fy = hy + (h - hy) * (0.18 + hash(i + 4) * 0.22) + Math.sin(t * 1.2 + i * 2) * 2;
      const fw = (24 + hash(i) * 26) * u, fh = (6 + hash(i + 8) * 5) * u;
      ctx.fillStyle = 'rgba(6,30,52,.4)';
      ctx.beginPath(); ctx.ellipse(fx, fy + fh * 0.5, fw * 1.15, fh * 0.75, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#c9edf8';
      ctx.beginPath(); ctx.moveTo(fx - fw, fy); ctx.lineTo(fx - fw * 0.55, fy - fh); ctx.lineTo(fx + fw * 0.35, fy - fh * 1.2); ctx.lineTo(fx + fw, fy - fh * 0.15); ctx.lineTo(fx + fw * 0.5, fy + fh * 0.42); ctx.lineTo(fx - fw * 0.45, fy + fh * 0.34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8cc7df';
      ctx.beginPath(); ctx.moveTo(fx - fw, fy); ctx.lineTo(fx + fw, fy - fh * 0.15); ctx.lineTo(fx + fw * 0.5, fy + fh * 0.42); ctx.lineTo(fx - fw * 0.45, fy + fh * 0.34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f4fdff';
      ctx.beginPath(); ctx.moveTo(fx - fw * 0.55, fy - fh); ctx.lineTo(fx + fw * 0.35, fy - fh * 1.2); ctx.lineTo(fx + fw * 0.8, fy - fh * 0.55); ctx.lineTo(fx - fw * 0.3, fy - fh * 0.5); ctx.closePath(); ctx.fill();
    }

    // lodowa półka
    const deckY = h * 0.845;
    const shelfX = w - Math.max(w * 0.27, 300 * u);
    const topAt = (x) => deckY - 11 * u * clamp((x - shelfX) / Math.max(1, w - shelfX), 0, 1);
    ctx.fillStyle = 'rgba(2,18,36,.4)';
    ctx.beginPath(); ctx.ellipse((shelfX + w) / 2, deckY + 22 * u, (w - shelfX) * 0.62, 20 * u, 0, 0, TAU); ctx.fill();
    // lodowa ściana
    const ig = ctx.createLinearGradient(0, deckY - 12 * u, 0, h + 8);
    ig.addColorStop(0, '#9bd9ea'); ig.addColorStop(0.35, '#4e99b8'); ig.addColorStop(1, '#0d3459');
    ctx.beginPath();
    ctx.moveTo(shelfX + 18 * u, deckY - 9 * u); ctx.lineTo(w + 10, deckY - 22 * u); ctx.lineTo(w + 10, h + 10); ctx.lineTo(shelfX - 12 * u, h + 10); ctx.lineTo(shelfX + 2 * u, deckY + 34 * u); ctx.closePath();
    ctx.fillStyle = ig; ctx.fill();
    // fasety lodu
    ctx.fillStyle = 'rgba(255,255,255,.12)';
    ctx.beginPath(); ctx.moveTo(shelfX + 18 * u, deckY - 9 * u); ctx.lineTo(shelfX + 70 * u, deckY - 13 * u); ctx.lineTo(shelfX + 42 * u, h + 6); ctx.lineTo(shelfX + 2 * u, deckY + 34 * u); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(8,45,82,.22)';
    ctx.beginPath(); ctx.moveTo(shelfX + 120 * u, deckY - 14 * u); ctx.lineTo(shelfX + 150 * u, deckY - 16 * u); ctx.lineTo(shelfX + 132 * u, h + 6); ctx.lineTo(shelfX + 90 * u, h + 6); ctx.closePath(); ctx.fill();
    // śnieżna czapa
    ctx.beginPath();
    ctx.moveTo(shelfX + 6 * u, deckY - 8 * u); ctx.lineTo(shelfX + 34 * u, deckY - 16 * u); ctx.lineTo(w + 6, deckY - 26 * u); ctx.lineTo(w + 6, deckY - 12 * u); ctx.lineTo(shelfX + 32 * u, deckY - 1 * u); ctx.closePath();
    ctx.fillStyle = '#f2fbff'; ctx.fill();
    ctx.strokeStyle = 'rgba(130,190,215,.6)'; ctx.lineWidth = 2 * u;
    ctx.beginPath(); ctx.moveTo(shelfX + 32 * u, deckY - 1 * u); ctx.lineTo(w, deckY - 13 * u); ctx.stroke();
    // sople
    ctx.fillStyle = 'rgba(200,240,252,.55)';
    for (let i = 0; i < 5; i++) {
      const ix = shelfX + (30 + i * 42 + hash(i + 4) * 18) * u;
      if (ix > w - 10) continue;
      const iy = deckY + 2 * u - 3 * u * ((ix - shelfX) / Math.max(1, w - shelfX));
      ctx.beginPath(); ctx.moveTo(ix - 5 * u, iy); ctx.lineTo(ix + 5 * u, iy); ctx.lineTo(ix, iy + (20 + hash(i) * 22) * u); ctx.closePath(); ctx.fill();
    }

    // rybak i ognisko
    const cx = w - 188 * u, feetY = topAt(w - 188 * u) - 10 * u;
    this.drawRig(ctx, w, h, hy, u, t, 'ice', cx, feetY, hy + (h - hy) * 0.45);
    // ognisko
    const fx = cx + 68 * u, fy = feetY + 2 * u;
    if (fx < w - 12 * u) {
      const flick = 0.82 + 0.18 * Math.sin(t * 11) * Math.sin(t * 4.3);
      glow(ctx, fx, fy - 16 * u, 105 * u, 'rgba(255,170,80,.42)', flick);
      // polana
      ctx.strokeStyle = '#3a2524'; ctx.lineWidth = 6 * u; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(fx - 18 * u, fy); ctx.lineTo(fx + 16 * u, fy - 7 * u); ctx.moveTo(fx + 18 * u, fy); ctx.lineTo(fx - 16 * u, fy - 7 * u); ctx.stroke();
      // płomień
      for (let k = 0; k < 3; k++) {
        const s = 1 - k * 0.24, ox = Math.sin(t * (7 + k * 2) + k) * 3 * u;
        const hh = (28 + k * 8) * u * (0.92 + 0.08 * Math.sin(t * (9 + k * 3)));
        ctx.fillStyle = k === 0 ? '#ff7a36' : k === 1 ? '#ffb23e' : '#fff0a6';
        ctx.beginPath();
        ctx.moveTo(fx - 11 * s * u + ox * 0.3, fy - 5 * u);
        ctx.quadraticCurveTo(fx - 15 * s * u + ox, fy - hh * 0.45, fx + ox, fy - hh);
        ctx.quadraticCurveTo(fx + 15 * s * u + ox, fy - hh * 0.45, fx + 11 * s * u + ox * 0.3, fy - 5 * u);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = 'rgba(30,20,24,.5)';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.arc(fx + (i - 1) * 7 * u, fy - 3 * u, 4 * u, 0, TAU); ctx.fill();
      }
    }

    // śnieg
    ctx.save();
    for (let i = 0; i < 70; i++) {
      const speed = 16 + hash(i + 4) * 34;
      const x = (hash(i * 3.7 + 1) * w + Math.sin(t * 0.6 + i) * 24 * u + w) % w;
      const y = ((hash(i * 6.1 + 2) * h + t * speed) % (h + 20)) - 10;
      const r = (1 + hash(i + 7) * 1.8) * u * 0.75;
      ctx.globalAlpha = 0.35 + hash(i + 12) * 0.5;
      ctx.fillStyle = '#f2fbff';
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
    // lód na pierwszym planie
    ctx.fillStyle = 'rgba(190,235,248,.35)';
    ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h - 34 * u); ctx.lineTo(48 * u, h - 26 * u); ctx.lineTo(86 * u, h - 8 * u); ctx.lineTo(120 * u, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.moveTo(0, h - 34 * u); ctx.lineTo(48 * u, h - 26 * u); ctx.lineTo(86 * u, h - 8 * u); ctx.stroke();
  }

  // ============================================================= 5 VOLCANO
  drawVolcano(ctx, w, h, hy, u, t) {
    sky(ctx, w, h, [[0, '#11051f'], [0.3, '#34103b'], [0.6, '#7c2045'], [0.83, '#d64c39'], [1, '#ff9a45']]);
    stars(ctx, w, hy, t, 36, 17, '#ffe3d0');
    const vx = w * 0.25, peakY = hy - h * 0.285;
    glow(ctx, vx, peakY + h * 0.02, h * 0.62, 'rgba(255,120,50,.5)', 0.85);
    // dym
    for (let i = 0; i < 8; i++) {
      const f = (i / 8 + (t * 0.018) % 0.125) % 1;
      const sx = vx + f * w * 0.1 + Math.sin(t * 0.25 + i) * 18 * u - 14 * u;
      const sy = peakY - f * h * 0.3;
      cloud(ctx, sx, sy, (34 + f * 66) * (0.7 + u * 0.3), i % 2 ? '#3a1638' : '#55203e', 0.5 * (1 - f * 0.65));
    }
    // wulkan
    const vg = ctx.createLinearGradient(0, peakY - h * 0.02, 0, hy + 4);
    vg.addColorStop(0, '#3e1434'); vg.addColorStop(0.45, '#2a0e30'); vg.addColorStop(1, '#170a25');
    ctx.beginPath();
    ctx.moveTo(vx - w * 0.25, hy + 5); ctx.lineTo(vx - w * 0.1, peakY + h * 0.07); ctx.lineTo(vx - w * 0.045, peakY + h * 0.012);
    ctx.lineTo(vx - w * 0.018, peakY - h * 0.005); ctx.lineTo(vx + w * 0.02, peakY + h * 0.012); ctx.lineTo(vx + w * 0.05, peakY);
    ctx.lineTo(vx + w * 0.105, peakY + h * 0.075); ctx.lineTo(vx + w * 0.26, hy + 5); ctx.closePath();
    ctx.fillStyle = vg; ctx.fill();
    // lawa
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const flows = [
      [[-0.02, 0.005], [-0.05, 0.06], [-0.085, 0.13], [-0.07, 0.2], [-0.11, 0.28]],
      [[0.028, 0.0], [0.055, 0.055], [0.045, 0.11], [0.085, 0.18], [0.08, 0.27]],
      [[-0.006, 0.012], [-0.012, 0.07], [0.014, 0.12], [0.004, 0.2]],
    ];
    for (const [fi, flow] of flows.entries()) {
      for (const pass of [0, 1]) {
        ctx.strokeStyle = pass === 0 ? 'rgba(255,115,40,.35)' : '#ffc24d';
        ctx.lineWidth = (pass === 0 ? 11 : 3.4) * u;
        ctx.beginPath();
        flow.forEach(([dx, dy], i) => {
          const x = vx + dx * w + Math.sin(t * 1.3 + i + fi) * 1.5 * u;
          const y = peakY + dy * h;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }
    }
    ctx.restore();
    glow(ctx, vx, peakY + h * 0.008, 48 * u, 'rgba(255,190,80,.9)', 0.95);
    ctx.fillStyle = '#ffd36a';
    ctx.beginPath(); ctx.ellipse(vx, peakY + h * 0.008, 17 * u, 5 * u, 0, 0, TAU); ctx.fill();
    // iskry z krateru
    for (let i = 0; i < 9; i++) {
      const ph = (t * (0.35 + hash(i + 2) * 0.4) + hash(i + 5)) % 1;
      const ex = vx + (hash(i) - 0.5) * 80 * u + Math.sin(ph * 6 + i) * 18 * u;
      const ey = peakY - ph * h * 0.2;
      ctx.globalAlpha = (1 - ph) * 0.9;
      ctx.fillStyle = i % 2 ? '#ffd36a' : '#ff8a3d';
      ctx.beginPath(); ctx.arc(ex, ey, (1.4 + hash(i + 7) * 1.6) * u, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ridge(ctx, w, hy + 5, h * 0.055, 4.1, 0.004, '#2a0d30', hy + h * 0.18);
    for (const [fx, hh, ww] of [[0.58, 0.045, 0.055], [0.7, 0.03, 0.035]]) {
      ctx.fillStyle = '#1e0a27';
      ctx.beginPath(); ctx.moveTo(w * fx - w * ww, hy + 6); ctx.quadraticCurveTo(w * fx - w * ww * 0.3, hy - h * hh, w * fx, hy - h * hh); ctx.quadraticCurveTo(w * fx + w * ww * 0.3, hy - h * hh * 0.5, w * fx + w * ww, hy + 6); ctx.closePath(); ctx.fill();
    }

    // woda
    const wg = ctx.createLinearGradient(0, hy, 0, h);
    wg.addColorStop(0, '#ff8a52'); wg.addColorStop(0.15, '#c9484d'); wg.addColorStop(0.45, '#70204a'); wg.addColorStop(0.8, '#2c1038'); wg.addColorStop(1, '#150824');
    ctx.fillStyle = wg; ctx.fillRect(0, hy, w, h - hy);
    ctx.fillStyle = 'rgba(255,190,120,.32)'; ctx.fillRect(0, hy, w, 2.2);
    reflectionColumn(ctx, vx + w * 0.02, hy + 4, h * 0.97, '#ffb54f', t, w * 0.15, 0.55, 1.2, 24);
    reflectionColumn(ctx, w * 0.58, hy + 4, h * 0.8, '#ff7e57', t, w * 0.07, 0.2, 2.7, 14);
    waveLines(ctx, w, hy, h, t, '#ffd3a1', 8, 0.22, 2, 13);
    waveLines(ctx, w, hy, h, t, '#ff8a6a', 3, 0.15, 1, 15);

    // bazaltowa półka
    const deckY = h * 0.845;
    const ledgeX = w - Math.max(w * 0.27, 300 * u);
    const topAt = (x) => deckY - 10 * u * clamp((x - ledgeX) / Math.max(1, w - ledgeX), 0, 1);
    ctx.fillStyle = 'rgba(8,3,14,.5)';
    ctx.beginPath(); ctx.ellipse((ledgeX + w) / 2, deckY + 24 * u, (w - ledgeX) * 0.62, 22 * u, 0, 0, TAU); ctx.fill();
    const lg = ctx.createLinearGradient(0, deckY - 20 * u, 0, h + 10);
    lg.addColorStop(0, '#2f1a34'); lg.addColorStop(0.45, '#1e1027'); lg.addColorStop(1, '#0c0714');
    ctx.beginPath();
    ctx.moveTo(ledgeX + 12 * u, deckY - 8 * u); ctx.lineTo(ledgeX + 42 * u, deckY - 15 * u); ctx.lineTo(w + 8, deckY - 25 * u);
    ctx.lineTo(w + 8, h + 10); ctx.lineTo(ledgeX - 14 * u, h + 10); ctx.lineTo(ledgeX - 2 * u, deckY + 26 * u); ctx.lineTo(ledgeX + 22 * u, deckY + 8 * u); ctx.closePath();
    ctx.fillStyle = lg; ctx.fill();
    // płaszczyzny bazaltu
    ctx.fillStyle = 'rgba(255,160,110,.06)';
    ctx.beginPath(); ctx.moveTo(ledgeX + 42 * u, deckY - 15 * u); ctx.lineTo(w, deckY - 25 * u); ctx.lineTo(w, deckY - 11 * u); ctx.lineTo(ledgeX + 40 * u, deckY - 1 * u); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath(); ctx.moveTo(ledgeX + 90 * u, deckY - 2 * u); ctx.lineTo(w, deckY - 13 * u); ctx.lineTo(w, h + 6); ctx.lineTo(ledgeX + 60 * u, h + 6); ctx.lineTo(ledgeX + 78 * u, deckY + 46 * u); ctx.closePath(); ctx.fill();
    // świecące szczeliny
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const crack = (pts, wdt = 3) => {
      ctx.strokeStyle = `rgba(255,130,45,${0.6 + 0.25 * Math.sin(t * 2.2 + pts[0][0])})`;
      ctx.lineWidth = wdt * u;
      ctx.beginPath(); pts.forEach(([x, y], i) => { const px = ledgeX + x * u, py = deckY + y * u; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }); ctx.stroke();
    };
    crack([[26, 26], [48, 40], [72, 34], [100, 56], [126, 48]], 3);
    crack([[52, 68], [86, 76], [110, 98]], 2.4);
    crack([[150, 32], [180, 48], [204, 38]], 2.6);
    ctx.restore();

    // rybak
    const cx = w - 188 * u, feetY = topAt(w - 188 * u) - 9 * u;
    this.drawRig(ctx, w, h, hy, u, t, 'volcano', cx, feetY, hy + (h - hy) * 0.44);
    // pochodnia/kaganiek na lasce
    const px = cx + 74 * u;
    if (px < w - 16 * u) {
      ctx.strokeStyle = '#1c0f19'; ctx.lineWidth = 5 * u; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px, feetY + 2 * u); ctx.lineTo(px + 5 * u, feetY - 92 * u); ctx.quadraticCurveTo(px + 4 * u, feetY - 108 * u, px - 14 * u, feetY - 104 * u); ctx.stroke();
      lantern(ctx, px - 16 * u, feetY - 86 * u, u * 0.82, t, '#ffb24f');
    }

    // iskry i żar
    ctx.save();
    for (let i = 0; i < 46; i++) {
      const ph = (t * (0.09 + hash(i + 3) * 0.13) + hash(i + 8)) % 1;
      const x = (hash(i * 4.1 + 2) * w + Math.sin(ph * 7 + i) * 34 * u + w) % w;
      const y = h * (0.9 - ph * 0.82);
      const a = Math.sin(ph * Math.PI) * (0.45 + hash(i + 5) * 0.5);
      if (i % 4 === 0) glow(ctx, x, y, 12 * u, '#ff9a45', a * 0.7);
      ctx.globalAlpha = a;
      ctx.fillStyle = i % 3 === 0 ? '#ffe08a' : i % 3 === 1 ? '#ff9b45' : '#ff6b3d';
      ctx.beginPath(); ctx.arc(x, y, (1.2 + hash(i + 11) * 1.8) * u, 0, TAU); ctx.fill();
    }
    ctx.restore();
    // obsydianowe iglice pierwszego planu
    ctx.fillStyle = '#0d0715';
    ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h - 74 * u); ctx.lineTo(26 * u, h - 94 * u); ctx.lineTo(52 * u, h - 42 * u); ctx.lineTo(84 * u, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,125,50,.55)'; ctx.lineWidth = 2.4 * u;
    ctx.beginPath(); ctx.moveTo(8 * u, h - 58 * u); ctx.lineTo(22 * u, h - 38 * u); ctx.lineTo(18 * u, h - 14 * u); ctx.stroke();
  }
}
