// ---------------------------------------------------------------------------
// Kroniki Aetherii — mapa świata (minimapa + duża mapa)
// ---------------------------------------------------------------------------
import { heightAt, terrainColorAt, lakeDistance, WATER_Y, ROAD_LINES, LANDMARKS } from './terrain.js';
import { ZONES, WILDERNESS_ZONE } from '../data.js';

// Prostok bistych współrzędnych świata mapy: 244 x 200 jednostek (aspekt 1.22:1)
export const MAP_RECT = { x1: -122, z1: -122, x2: 122, z2: 78, w: 244, h: 200 };
export const WORLD_MAP_W = 488;
export const WORLD_MAP_H = 400;

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

export function buildWorldMapCanvas() {
  const c = document.createElement('canvas');
  c.width = WORLD_MAP_W;
  c.height = WORLD_MAP_H;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(WORLD_MAP_W, WORLD_MAP_H);
  const d = img.data;
  for (let py = 0; py < WORLD_MAP_H; py++) {
    const z = MAP_RECT.z1 + (py / WORLD_MAP_H) * MAP_RECT.h;
    for (let px = 0; px < WORLD_MAP_W; px++) {
      const x = MAP_RECT.x1 + (px / WORLD_MAP_W) * MAP_RECT.w;
      const h = heightAt(x, z);
      let col = terrainColorAt(x, z, h);
      const dl = lakeDistance(x, z);
      if (dl < 19.2) {
        const depth = clamp((19.2 - dl) / 6.2, 0, 1);
        const wr = lerp(60, 22, depth);
        const wg = lerp(128, 62, depth);
        const wb = lerp(152, 96, depth);
        col = [Math.round(lerp(col[0], wr, Math.min(1, (19.2 - dl) * 1.4))), Math.round(lerp(col[1], wg, Math.min(1, (19.2 - dl) * 1.4))), Math.round(lerp(col[2], wb, Math.min(1, (19.2 - dl) * 1.4)))];
      }
      if (h > 8) {
        const snow = clamp((h - 8) / 12, 0, 1);
        col = [Math.round(lerp(col[0], 214, snow)), Math.round(lerp(col[1], 222, snow)), Math.round(lerp(col[2], 232, snow))];
      }
      // delikatne cieniowanie rzeźby
      const h2 = heightAt(x + 2, z + 2);
      const shade = clamp(1 + (h - h2) * 0.11, 0.72, 1.25);
      const o = (py * WORLD_MAP_W + px) * 4;
      d[o] = clamp(col[0] * shade, 0, 255);
      d[o + 1] = clamp(col[1] * shade, 0, 255);
      d[o + 2] = clamp(col[2] * shade, 0, 255);
      d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // drogi
  const sx = WORLD_MAP_W / MAP_RECT.w, sz = WORLD_MAP_H / MAP_RECT.h;
  const toX = (x) => (x - MAP_RECT.x1) * sx;
  const toY = (z) => (z - MAP_RECT.z1) * sz;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const line of ROAD_LINES) {
    ctx.beginPath();
    line.forEach(([x, z], i) => (i ? ctx.lineTo(toX(x), toY(z)) : ctx.moveTo(toX(x), toY(z))));
    ctx.strokeStyle = 'rgba(52, 39, 26, 0.45)';
    ctx.lineWidth = 3.2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(198, 170, 118, 0.55)';
    ctx.lineWidth = 1.25;
    ctx.stroke();
  }
  // mury ruin / krąg cytadeli delikatnie zaznaczone
  ctx.strokeStyle = 'rgba(206, 180, 255, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(toX(36), toY(-39), 13.2 * sx, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 138, 80, 0.35)';
  ctx.beginPath();
  ctx.arc(toX(-8), toY(-69), 15 * sx, 0, Math.PI * 2);
  ctx.stroke();
  return c;
}

function mapPoint(x, z, view) {
  if (view.mode === 'big') {
    return [((x - MAP_RECT.x1) / MAP_RECT.w) * view.w, ((z - MAP_RECT.z1) / MAP_RECT.h) * view.h];
  }
  const r = view.radius;
  return [((x - (view.cx - r)) / (2 * r)) * view.w, ((z - (view.cz - r)) / (2 * r)) * view.h];
}

// view: { mode:'mini', w, h, cx, cz, radius } | { mode:'big', w, h }
export function drawMapScene(ctx, mapCanvas, view, data) {
  const { w, h } = view;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.beginPath();
  if (view.mode === 'mini') {
    ctx.arc(w / 2, h / 2, Math.max(w, h) / 2 + 2, 0, Math.PI * 2);
    ctx.clip();
  } else {
    ctx.rect(0, 0, w, h);
    ctx.clip();
  }
  // tło z mapy świata
  if (view.mode === 'mini') {
    const r = view.radius;
    const srcX = ((view.cx - r - MAP_RECT.x1) / MAP_RECT.w) * mapCanvas.width;
    const srcY = ((view.cz - r - MAP_RECT.z1) / MAP_RECT.h) * mapCanvas.height;
    const srcW = ((2 * r) / MAP_RECT.w) * mapCanvas.width;
    const srcH = ((2 * r) / MAP_RECT.h) * mapCanvas.height;
    ctx.drawImage(mapCanvas, srcX, srcY, srcW, srcH, 0, 0, w, h);
  } else {
    ctx.drawImage(mapCanvas, 0, 0, w, h);
    ctx.fillStyle = 'rgba(8, 12, 18, 0.12)';
    ctx.fillRect(0, 0, w, h);
  }

  const scale = view.mode === 'big' ? w / 1000 : 1;
  const pt = (x, z) => mapPoint(x, z, view);
  const visible = (x, z) => {
    const [px, py] = pt(x, z);
    return px > -30 && px < w + 30 && py > -30 && py < h + 30;
  };

  // strefy
  for (const zone of ZONES) {
    const [px, py] = pt(zone.x, zone.z);
    const rr = view.mode === 'big' ? (zone.r / MAP_RECT.w) * w : (zone.r / (2 * view.radius)) * w;
    if (px + rr < 0 || px - rr > w || py + rr < 0 || py - rr > h) continue;
    ctx.beginPath();
    ctx.arc(px, py, rr, 0, Math.PI * 2);
    ctx.fillStyle = zone.color + '1c';
    ctx.fill();
    ctx.strokeStyle = zone.color + '88';
    ctx.lineWidth = view.mode === 'big' ? 2 * scale + 0.6 : 1.4;
    ctx.setLineDash(view.mode === 'big' ? [8, 7] : [4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    if (view.mode === 'big') {
      ctx.font = `700 ${14 * scale}px Cinzel, Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(4, 7, 12, 0.78)';
      const ly = py - rr - 12 * scale - (Math.abs(zone.x - 36) < 10 && zone.id === 'ruins' ? 10 : 0);
      ctx.strokeText(zone.name.toUpperCase(), px, ly);
      ctx.fillStyle = zone.color;
      ctx.fillText(zone.name.toUpperCase(), px, ly);
      ctx.font = `600 ${10.5 * scale}px Inter, sans-serif`;
      ctx.fillStyle = '#e8dfcb';
      ctx.strokeText(zone.rec, px, ly + 15 * scale);
      ctx.fillText(zone.rec, px, ly + 15 * scale);
    }
  }

  // punkty orientacyjne
  for (const lm of LANDMARKS) {
    if (!visible(lm.x, lm.z)) continue;
    const [px, py] = pt(lm.x, lm.z);
    const r = view.mode === 'big' ? 6 : 3.4;
    ctx.save();
    ctx.translate(px, py);
    ctx.beginPath();
    if (lm.id === 'watchtower') {
      ctx.moveTo(-r, r); ctx.lineTo(-r * 0.68, -r); ctx.lineTo(r * 0.68, -r); ctx.lineTo(r, r); ctx.closePath();
    } else if (lm.id === 'bog_hut') {
      ctx.moveTo(-r, -r * 0.1); ctx.lineTo(0, -r); ctx.lineTo(r, -r * 0.1); ctx.lineTo(r, r * 0.8); ctx.lineTo(-r, r * 0.8); ctx.closePath();
    } else if (lm.id === 'crag_mine') {
      ctx.moveTo(-r, r); ctx.lineTo(-r * 0.65, -r * 0.7); ctx.lineTo(0, -r * 0.15); ctx.lineTo(r * 0.65, -r * 0.7); ctx.lineTo(r, r); ctx.closePath();
    } else {
      ctx.moveTo(0, -r); ctx.lineTo(r, 0); ctx.lineTo(0, r); ctx.lineTo(-r, 0); ctx.closePath();
    }
    ctx.fillStyle = lm.color + 'cc';
    ctx.fill();
    ctx.strokeStyle = 'rgba(6, 10, 16, 0.85)';
    ctx.lineWidth = view.mode === 'big' ? 1.4 : 1;
    ctx.stroke();
    ctx.restore();
    if (view.mode === 'big') {
      ctx.font = '700 10.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(4, 7, 12, 0.85)';
      ctx.strokeText(lm.name, px, py + r + 13);
      ctx.fillStyle = lm.color;
      ctx.fillText(lm.name, px, py + r + 13);
    }
  }

  // zioła
  for (const herb of data.herbs || []) {
    if (herb.taken || !visible(herb.x, herb.z)) continue;
    const [px, py] = pt(herb.x, herb.z);
    ctx.fillStyle = '#a9f08e';
    ctx.beginPath();
    ctx.arc(px, py, view.mode === 'big' ? 3.2 : 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // łowiska
  for (const spot of data.fishSpots || []) {
    if (!visible(spot.x, spot.z)) continue;
    const [px, py] = pt(spot.x, spot.z);
    const r = view.mode === 'big' ? 5 : 3.2;
    ctx.strokeStyle = '#8ad8ff';
    ctx.lineWidth = view.mode === 'big' ? 2 : 1.5;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(138, 216, 255, 0.35)';
    ctx.fill();
  }

  // boty
  for (const bot of data.bots || []) {
    if (!bot.online || !visible(bot.x, bot.z)) continue;
    const [px, py] = pt(bot.x, bot.z);
    ctx.fillStyle = '#74c7ff';
    ctx.beginPath();
    ctx.arc(px, py, view.mode === 'big' ? 4 : 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(4, 8, 14, 0.8)';
    ctx.lineWidth = 1;
    ctx.stroke();
    if (view.mode === 'big') {
      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillStyle = '#bfe2ff';
      ctx.textAlign = 'center';
      ctx.fillText(bot.nick, px, py - 7);
    }
  }

  // przeciwnicy
  for (const e of data.enemies || []) {
    if (!e.alive || !visible(e.x, e.z)) continue;
    const [px, py] = pt(e.x, e.z);
    const isBoss = e.def.boss, isElite = e.def.elite, isMetin = e.def.stationary;
    const r = view.mode === 'big' ? (isBoss ? 8 : isElite ? 6 : isMetin ? 5.5 : 3.6) : (isBoss ? 6 : isElite ? 4.5 : isMetin ? 4 : 2.6);
    ctx.beginPath();
    if (isMetin) {
      ctx.moveTo(px, py - r); ctx.lineTo(px + r, py); ctx.lineTo(px, py + r); ctx.lineTo(px - r, py); ctx.closePath();
    } else {
      ctx.arc(px, py, r, 0, Math.PI * 2);
    }
    ctx.fillStyle = isBoss ? '#ff7a4a' : isElite ? '#ffc65c' : isMetin ? '#c28cff' : '#ff6b5e';
    ctx.fill();
    ctx.strokeStyle = 'rgba(10, 5, 5, 0.75)';
    ctx.lineWidth = 1;
    ctx.stroke();
    if (view.mode === 'big' && (isBoss || isElite)) {
      ctx.font = '700 10.5px Inter, sans-serif';
      ctx.fillStyle = isBoss ? '#ffb38f' : '#ffe0a0';
      ctx.textAlign = 'center';
      ctx.fillText(e.name, px, py - r - 6);
    }
  }

  // NPC
  for (const npc of data.npcs || []) {
    if (!visible(npc.x, npc.z)) continue;
    const [px, py] = pt(npc.x, npc.z);
    const r = view.mode === 'big' ? 5.5 : 3.2;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#ffd66e';
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.strokeStyle = 'rgba(30, 20, 5, 0.85)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.restore();
    if (view.mode === 'big') {
      ctx.font = '700 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(4, 7, 12, 0.85)';
      ctx.strokeText(npc.name, px, py - 10);
      ctx.fillStyle = '#ffe3a1';
      ctx.fillText(npc.name, px, py - 10);
    }
  }

  // zaznaczony cel
  if (data.target && data.target.alive && visible(data.target.x, data.target.z)) {
    const [px, py] = pt(data.target.x, data.target.z);
    const pulse = 1 + Math.sin(performance.now() / 130) * 0.18;
    ctx.strokeStyle = '#fff0c8';
    ctx.lineWidth = view.mode === 'big' ? 2.4 : 1.8;
    ctx.beginPath();
    ctx.arc(px, py, (view.mode === 'big' ? 10 : 6.5) * pulse, 0, Math.PI * 2);
    ctx.stroke();
  }

  // gracz
  if (data.player) {
    const [px, py] = pt(data.player.x, data.player.z);
    const ang = data.player.facing || 0; // 0 = +Z (dół mapy)
    const s = view.mode === 'big' ? 1.45 : 1.05;
    // stożek widzenia
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, view.mode === 'big' ? 38 * s : 28, Math.PI / 2 - 0.55, Math.PI / 2 + 0.55);
    ctx.closePath();
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, view.mode === 'big' ? 38 * s : 28);
    grad.addColorStop(0, 'rgba(255, 232, 170, 0.35)');
    grad.addColorStop(1, 'rgba(255, 232, 170, 0)');
    ctx.fillStyle = grad;
    ctx.fill();
    // strzałka
    ctx.beginPath();
    ctx.moveTo(0, 11 * s);
    ctx.lineTo(7.5 * s, -7 * s);
    ctx.lineTo(0, -3.5 * s);
    ctx.lineTo(-7.5 * s, -7 * s);
    ctx.closePath();
    ctx.fillStyle = '#fff4d6';
    ctx.fill();
    ctx.strokeStyle = '#4b3412';
    ctx.lineWidth = 2 * s;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
    if (view.mode === 'big') {
      ctx.font = '700 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(4, 7, 12, 0.85)';
      ctx.strokeText(data.player.nick, px, py - 15);
      ctx.fillStyle = '#fff4d6';
      ctx.fillText(data.player.nick, px, py - 15);
    }
  }

  ctx.restore();

  // ramka / winieta
  if (view.mode === 'mini') {
    const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, w * 0.55);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.42)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // igła północy
    ctx.fillStyle = 'rgba(8, 11, 17, 0.78)';
    ctx.beginPath();
    ctx.arc(w / 2, 13, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '800 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffe4a6';
    ctx.fillText('N', w / 2, 13.5);
  } else {
    ctx.strokeStyle = 'rgba(230, 195, 117, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, w - 2, h - 2);
  }
}
