// ELDORIA ONLINE — canvas world renderer.
import { rgba, roundRect, ellipse, clamp, TAU } from './art-common.js?v=20261228-1';
import { drawHeroSprite, drawNpcSprite } from './art-heroes.js?v=20261228-1';
import { drawMobSprite } from './art-mobs.js?v=20261228-1';
import { drawProp } from './art-props.js?v=20261228-1';
import { CLASSES, POTIONS, RARITY } from './data-core.js?v=20261228-1';

const FONT = '"Manrope", system-ui, sans-serif';
const DISPLAY = '"Cinzel", Georgia, serif';
const LOW_POWER = typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
let vignetteCache = { key: '', grad: null };
let edgeCache = null;

function drawHpBar(ctx, x, y, w, h, pct, color, bg = 'rgba(6,10,16,.78)') {
  roundRect(ctx, x - w / 2, y, w, h, h / 2); ctx.fillStyle = bg; ctx.fill();
  const inner = Math.max(0, Math.min(1, pct)) * (w - 2);
  if (inner > 0.5) {
    roundRect(ctx, x - w / 2 + 1, y + 1, inner, h - 2, (h - 2) / 2); ctx.fillStyle = color; ctx.fill();
  }
}

function drawWorld(ctx, g, W, H, remotes = []) {
  const p = g.player, map = g.map, world = g.world;
  if (!p || !world) return;
  // Portrait screens are tall and narrow: raise the zoom so the world still
  // scrolls vertically and the hero stays readable instead of showing the
  // whole map squeezed to the middle of the screen.
  const zoom = H > W
    ? clamp(Math.max(W / 700, H / 1100), 0.72, 1.35)
    : clamp(Math.min(W / 1160, H / 620), 0.56, 1.35);
  g.zoom = zoom; g.viewW = W / zoom; g.viewH = H / zoom;

  // camera follows player with a gentle lead toward the pointer/attack direction
  const tx = clamp(p.x, Math.min(W / zoom / 2, map.size[0] / 2), Math.max(map.size[0] - W / zoom / 2, map.size[0] / 2));
  const ty = clamp(p.y - 26, Math.min(H / zoom / 2, map.size[1] / 2), Math.max(map.size[1] - H / zoom / 2, map.size[1] / 2));
  g.camera.x += (tx - g.camera.x) * 0.12;
  g.camera.y += (ty - g.camera.y) * 0.12;
  const shake = g.camera.shake;
  const sx = shake ? (Math.random() - 0.5) * shake : 0;
  const sy = shake ? (Math.random() - 0.5) * shake : 0;
  const camX = g.camera.x + sx, camY = g.camera.y + sy;
  const halfW = W / zoom / 2, halfH = H / zoom / 2;
  const vx0 = camX - halfW, vy0 = camY - halfH, vx1 = camX + halfW, vy1 = camY + halfH;

  // ground
  // If the terrain texture cannot be drawn on a constrained GPU, keep the
  // backdrop in the biome's base colour instead of a black canvas.
  const fallbackBg = map.biome === 'forest' ? '#0b2c27'
    : map.biome === 'ash' ? '#26181b'
    : map.biome === 'frost' ? '#c3d9ea' : '#73994a';
  ctx.fillStyle = fallbackBg;
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-camX, -camY);
  ctx.imageSmoothingEnabled = true;
  // 'high' resamples the 2750x1875 ground with an expensive filter every frame;
  // on phones 'low' is nearly indistinguishable and much faster.
  ctx.imageSmoothingQuality = LOW_POWER ? 'low' : 'medium';
  ctx.drawImage(world.ground, 0, 0, map.size[0], map.size[1]);

  // soft boundary shade (cached per viewport height to avoid a per-frame gradient)
  if (!edgeCache || edgeCache.key !== `${H}:${zoom}`) {
    const eg = ctx.createLinearGradient(0, 0, 0, H / zoom);
    eg.addColorStop(0, 'rgba(4,8,10,.18)'); eg.addColorStop(0.2, 'rgba(4,8,10,0)');
    eg.addColorStop(0.8, 'rgba(4,8,10,0)'); eg.addColorStop(1, 'rgba(4,8,10,.22)');
    edgeCache = { key: `${H}:${zoom}`, grad: eg };
  }
  ctx.fillStyle = edgeCache.grad; ctx.fillRect(vx0, vy0, W / zoom, H / zoom);

  const time = g.time;

  // safe hub hint
  const hub = map.hub;
  if (Math.hypot(p.x - hub.x, p.y - hub.y) < hub.r + 200) {
    ctx.save();
    ctx.strokeStyle = rgba(map.accent, 0.22); ctx.lineWidth = 2; ctx.setLineDash([10, 12]);
    ctx.beginPath(); ctx.ellipse(hub.x, hub.y, hub.r, hub.r * 0.78, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  // ── sorted entities ──────────────────────────────────────────
  const items = [];
  // Tightened culling margins: props extend ~120px sideways and ~230px up,
  // so the old 220/320 margin made phones draw dozens of off-screen sprites.
  const padX = 145, padY = 245;
  for (const pr of world.props) {
    if (pr.x < vx0 - padX || pr.x > vx1 + padX || pr.y < vy0 - padY || pr.y > vy1 + padY) continue;
    items.push({ y: pr.sortY ?? pr.y, kind: 'prop', o: pr });
  }
  for (const n of world.npcs) {
    if (n.x < vx0 - 160 || n.x > vx1 + 160 || n.y < vy0 - 240 || n.y > vy1 + 180) continue;
    items.push({ y: n.y, kind: 'npc', o: n });
  }
  for (const m of g.mobs) {
    if (m.dead) continue;
    if (m.x < vx0 - 180 || m.x > vx1 + 180 || m.y < vy0 - 300 || m.y > vy1 + 180) continue;
    items.push({ y: m.y, kind: 'mob', o: m });
  }
  // other real players synced through the server presence channel
  for (const rp of remotes) {
    if (!rp || !CLASSES[rp.cls]) continue;
    if (rp.x < vx0 - 180 || rp.x > vx1 + 180 || rp.y < vy0 - 260 || rp.y > vy1 + 180) continue;
    items.push({ y: rp.y, kind: 'remote', o: rp });
  }
  items.push({ y: p.y, kind: 'hero', o: p });
  items.sort((a, b) => a.y - b.y);

  // ground-level rings for pickups & target
  for (const k of g.pickups) {
    const bx = k.x, by = k.y - k.z;
    const pulse = 0.5 + 0.5 * Math.sin(time * 5 + k.x * 0.05);
    ctx.save();
    ctx.fillStyle = k.kind === 'gold' ? 'rgba(255,205,90,.16)' : 'rgba(140,220,255,.16)';
    ctx.beginPath(); ctx.ellipse(bx, by + 4, 16 + pulse * 4, 7 + pulse * 2, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // target ring
  if (g.target && !g.target.dead) {
    const t = g.target;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,120,100,.85)'; ctx.lineWidth = 2.2; ctx.setLineDash([7, 6]);
    ctx.lineDashOffset = -time * 24;
    ctx.beginPath(); ctx.ellipse(t.x, t.y + 2, t.def.bodyR * 1.45 * (t.def.size || 1), t.def.bodyR * 0.62 * (t.def.size || 1), 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  // player ground ring
  ctx.save();
  ctx.strokeStyle = rgba(CLASSES[p.cls].glow, 0.34); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, 24, 10, 0, 0, TAU); ctx.stroke();
  ctx.restore();
  // soft rings under other adventurers
  for (const rp of remotes) {
    if (!rp || !CLASSES[rp.cls]) continue;
    if (rp.x < vx0 - 80 || rp.x > vx1 + 80 || rp.y < vy0 - 140 || rp.y > vy1 + 80) continue;
    ctx.save();
    ctx.strokeStyle = rgba(CLASSES[rp.cls].glow, 0.3); ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(rp.x, rp.y + 2, 22, 9, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  for (const it of items) {
    if (it.kind === 'prop') {
      drawProp(ctx, it.o, time);
    } else if (it.kind === 'npc') {
      const n = it.o;
      drawNpcSprite(ctx, n.x, n.y, n.look, time);
      const near = g.nearNpc === n;
      ctx.save();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `600 13px ${FONT}`;
      const label = n.name;
      const tw = ctx.measureText(label).width + 18;
      roundRect(ctx, n.x - tw / 2, n.y - 104, tw, 22, 11);
      ctx.fillStyle = near ? 'rgba(12,20,24,.88)' : 'rgba(8,13,17,.6)'; ctx.fill();
      ctx.strokeStyle = near ? rgba(map.accent, 0.8) : 'rgba(255,255,255,.14)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = near ? '#ffe6a8' : 'rgba(240,236,220,.82)';
      ctx.fillText(label, n.x, n.y - 93);
      // quest marker
      const mark = n._mark;
      if (mark) {
        const bob = Math.sin(time * 3.4 + n.x) * 3;
        ctx.font = `800 30px ${DISPLAY}`;
        ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(6,10,14,.65)';
        ctx.strokeText(mark, n.x, n.y - 132 + bob);
        ctx.fillStyle = mark === '!' ? '#ffd166' : mark === '?' ? '#8dffb5' : '#ffe6a8';
        ctx.fillText(mark, n.x, n.y - 132 + bob);
      }
      ctx.restore();
    } else if (it.kind === 'mob') {
      const m = it.o;
      // stun / slow aura
      if (m.stunT > 0) {
        ctx.save(); ctx.strokeStyle = 'rgba(255,230,140,.8)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(m.x, m.y - m.def.height * (m.def.size || 1) - 8, 12, 4, 0, 0, TAU); ctx.stroke();
        ctx.restore();
      }
      if (m.slowT > 0) {
        ctx.save(); ctx.fillStyle = 'rgba(150,225,255,.16)';
        ctx.beginPath(); ctx.ellipse(m.x, m.y + 2, m.def.bodyR * 1.35, m.def.bodyR * 0.55, 0, 0, TAU); ctx.fill();
        ctx.restore();
      }
      drawMobSprite(ctx, m, time);
      const showBar = m.aggro || m.hp < m.maxHp || g.target === m;
      if (showBar) {
        const sc = m.def.size || 1;
        const top = m.y - m.def.height * sc - 18;
        const w = m.elite ? 92 : 62;
        drawHpBar(ctx, m.x, top, w, m.elite ? 8 : 6, m.hp / m.maxHp, m.elite ? '#ff9a4d' : '#ff5d5d');
        // name + level
        ctx.save();
        ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.font = `${m.elite ? 700 : 600} ${m.elite ? 13 : 11}px ${FONT}`;
        const label = `${m.def.name}  ${m.level}`;
        ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(5,9,12,.75)';
        ctx.strokeText(label, m.x, top - 4);
        ctx.fillStyle = m.elite ? '#ffd08a' : 'rgba(255,244,230,.92)';
        ctx.fillText(label, m.x, top - 4);
        ctx.restore();
      }
      if (m.poisonT > 0) {
        ctx.save(); ctx.fillStyle = 'rgba(130,240,130,.8)';
        for (let i = 0; i < 3; i++) {
          const a = time * 2.4 + i * 2.1;
          ctx.beginPath(); ctx.arc(m.x + Math.cos(a) * 16, m.y - m.def.height * 0.55 + Math.sin(a) * 8, 2, 0, TAU); ctx.fill();
        }
        ctx.restore();
      }
    } else if (it.kind === 'remote') {
      const rp = it.o;
      drawHeroSprite(ctx, rp.x, rp.y, rp.cls, { dir: rp.dir || 1, time, moving: !!rp.moving, phase: rp.phase || 0, atk: 0 });
      const label = `${rp.name}  ${rp.level || 1}`;
      ctx.save();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `600 12px ${FONT}`;
      const tw = ctx.measureText(label).width + 20;
      roundRect(ctx, rp.x - tw / 2, rp.y - 112, tw, 21, 10.5);
      ctx.fillStyle = 'rgba(7,16,22,.82)'; ctx.fill();
      ctx.strokeStyle = rgba(CLASSES[rp.cls].glow, 0.55); ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#dcf5ff';
      ctx.fillText(label, rp.x, rp.y - 101);
      ctx.restore();
    } else {
      // hero
      if (p.dead) {
        ctx.save(); ctx.globalAlpha = 0.55; ctx.translate(p.x, p.y); ctx.rotate(1.45); ctx.translate(-p.x, -p.y);
        drawHeroSprite(ctx, p.x, p.y, p.cls, { dir: p.dir, time, moving: false, phase: p.phase, atk: 0 });
        ctx.restore();
      } else {
        const atk = p.atkAnim > 0 ? p.atkAnim / 0.27 : 0;
        drawHeroSprite(ctx, p.x, p.y, p.cls, { dir: p.dir, time, moving: p.moving, phase: p.phase, atk, flash: p.hurtT > 0 ? 1 : 0 });
        // buff aura
        if (p.buffs.some(b => b.id === 'warcry')) {
          ctx.save(); ctx.strokeStyle = `rgba(255,170,90,${0.35 + 0.2 * Math.sin(time * 6)})`; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, 30, 12, 0, 0, TAU); ctx.stroke(); ctx.restore();
        }
        // pickup hint / interact hint
        if (g.nearNpc || g.nearObelisk) {
          ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = rgba(map.accent, 0.85); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(p.x, p.y + 4, 30 + Math.sin(time * 4) * 2, 12, 0, 0, TAU); ctx.stroke(); ctx.restore();
        }
      }
    }
  }

  // ── pickups ─────────────────────────────────────────────────
  for (const k of g.pickups) {
    const bx = k.x, by = k.y - k.z;
    const bob = Math.sin(time * 5 + k.x * 0.03) * 2;
    ctx.save();
    if (k.kind === 'gold') {
      if (!LOW_POWER) { ctx.shadowColor = 'rgba(255,200,80,.8)'; ctx.shadowBlur = 12; }
      ctx.fillStyle = '#ffd35e'; ctx.beginPath(); ctx.arc(bx, by - 8 + bob, 6.5, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#9a6a1c'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(bx - 2, by - 10 + bob, 1.8, 0, TAU); ctx.fill();
    } else {
      const isPotion = k.kind !== 'gear' && !!POTIONS[k.itemId];
      const col = k.kind === 'gear'
        ? (RARITY[k.gear?.rarity]?.color || '#ffb84d')
        : isPotion ? (POTIONS[k.itemId].kind === 'hp' ? '#ff7b8a' : '#7fc8ff') : '#ffe08a';
      if (!LOW_POWER) { ctx.shadowColor = col; ctx.shadowBlur = 16; }
      ctx.fillStyle = col;
      ctx.beginPath();
      const cy = by - 12 + bob;
      ctx.moveTo(bx, cy - 9); ctx.lineTo(bx + 7, cy); ctx.lineTo(bx, cy + 9); ctx.lineTo(bx - 7, cy); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.2; ctx.stroke();
    }
    ctx.restore();
  }

  // ── projectiles ─────────────────────────────────────────────
  for (const pr of g.projectiles) {
    ctx.save();
    ctx.translate(pr.x, pr.y);
    const ang = Math.atan2(pr.vy, pr.vx);
    if (pr.kind === 'arrow' || pr.kind === 'volley' || pr.kind === 'poison') {
      ctx.rotate(ang);
      ctx.strokeStyle = pr.kind === 'poison' ? '#b6ffc2' : '#f4ead2'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(10, 0); ctx.stroke();
      ctx.fillStyle = pr.kind === 'poison' ? '#8dff9d' : '#d7ffe6';
      ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(7, -4); ctx.lineTo(7, 4); ctx.closePath(); ctx.fill();
    } else if (pr.kind === 'icelance') {
      ctx.rotate(ang);
      if (!LOW_POWER) { ctx.shadowColor = '#9fe8ff'; ctx.shadowBlur = 16; }
      ctx.fillStyle = '#c7f0ff';
      ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(-12, -5); ctx.lineTo(-6, 0); ctx.lineTo(-12, 5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2; ctx.stroke();
    } else {
      // fire / fireball
      if (!LOW_POWER) { ctx.shadowColor = '#ff8a3a'; ctx.shadowBlur = 22; }
      const r = pr.kind === 'fireball' ? 11 : 8;
      const gr = ctx.createRadialGradient(0, 0, 1, 0, 0, r + 4);
      gr.addColorStop(0, '#fff6cf'); gr.addColorStop(0.45, '#ffb347'); gr.addColorStop(1, 'rgba(255,90,30,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r + 5, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff1c0'; ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // end-of-cast telegraphs
  for (const z of g.aoe) {
    const prog = clamp(z.t / z.delay, 0, 1);
    ctx.save();
    ctx.strokeStyle = z.color; ctx.lineWidth = 3; ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.ellipse(z.x, z.y, z.radius, z.radius * 0.72, 0, 0, TAU); ctx.stroke();
    ctx.fillStyle = z.color; ctx.globalAlpha = 0.14 + 0.1 * prog;
    ctx.beginPath(); ctx.ellipse(z.x, z.y, z.radius * prog, z.radius * 0.72 * prog, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // ── effects ─────────────────────────────────────────────────
  for (const e of g.effects) {
    const k = clamp(e.t / e.dur, 0, 1);
    ctx.save();
    if (e.kind === 'ring') {
      const r = e.r0 + (e.r1 - e.r0) * (1 - Math.pow(1 - k, 2));
      ctx.globalAlpha = 1 - k * 0.85;
      ctx.strokeStyle = e.color || '#ffe6b0'; ctx.lineWidth = (e.lw || 4) * (1 - k * 0.6);
      ctx.beginPath(); ctx.ellipse(e.x, e.y, r, r * 0.62, 0, 0, TAU); ctx.stroke();
    } else if (e.kind === 'slash') {
      ctx.globalAlpha = 1 - k;
      ctx.translate(e.x, e.y);
      ctx.scale(e.dir || 1, 1);
      ctx.strokeStyle = e.color || '#ffe6b0'; ctx.lineWidth = 6 * (1 - k * 0.5); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(-12, 0, e.radius || 40, -1.15 + k * 0.9, 0.85 + k * 0.9); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-12, 0, (e.radius || 40) * 0.8, -1.0 + k * 0.9, 0.7 + k * 0.9); ctx.stroke();
    } else if (e.kind === 'slashRing') {
      ctx.globalAlpha = 1 - k;
      ctx.translate(e.x, e.y);
      ctx.rotate(k * 3.6);
      ctx.strokeStyle = e.color || '#ffe6b0'; ctx.lineWidth = 9 * (1 - k * 0.5); ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.arc(0, 0, (e.radius || 100) * (0.55 + k * 0.45), i * TAU / 3, i * TAU / 3 + 1.15); ctx.stroke();
      }
    } else if (e.kind === 'blast') {
      const r = (e.radius || 70) * (0.35 + 0.65 * Math.sqrt(k));
      const gr = ctx.createRadialGradient(e.x, e.y, 2, e.x, e.y, r);
      gr.addColorStop(0, `rgba(255,250,220,${0.85 * (1 - k)})`);
      gr.addColorStop(0.45, rgba(e.color || '#ffb347', 0.55 * (1 - k)));
      gr.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(e.x, e.y, r, r * 0.74, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = rgba(e.color || '#ffb347', 0.9 * (1 - k)); ctx.lineWidth = 3 * (1 - k) + 0.5;
      ctx.beginPath(); ctx.ellipse(e.x, e.y, r, r * 0.74, 0, 0, TAU); ctx.stroke();
    } else if (e.kind === 'spark') {
      ctx.globalAlpha = 1 - k;
      const r = 18 * (e.size || 1) * (0.5 + k);
      ctx.strokeStyle = e.color || '#ffe6b0'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        const a = i * TAU / 6 + (e.x + e.y) * 0.01;
        ctx.beginPath(); ctx.moveTo(e.x + Math.cos(a) * r * 0.4, e.y + Math.sin(a) * r * 0.4);
        ctx.lineTo(e.x + Math.cos(a) * r * 1.3, e.y + Math.sin(a) * r * 1.3); ctx.stroke();
      }
    } else if (e.kind === 'ghost') {
      ctx.globalAlpha = (1 - k) * 0.45;
      drawHeroSprite(ctx, e.x, e.y, e.cls || p.cls, { dir: p.dir, time, moving: true, phase: e.phase || 0, atk: e.atk || 0.5, noShadow: true });
    } else if (e.kind === 'levelup') {
      const r = 90 * (0.4 + k * 0.6);
      ctx.globalAlpha = 1 - k;
      ctx.strokeStyle = '#ffe08a'; ctx.lineWidth = 5 * (1 - k) + 1;
      ctx.beginPath(); ctx.ellipse(e.x, e.y, r, r * 0.4, 0, 0, TAU); ctx.stroke();
      const gr = ctx.createLinearGradient(0, e.y - 150, 0, e.y);
      gr.addColorStop(0, 'rgba(255,224,138,0)'); gr.addColorStop(1, 'rgba(255,224,138,.35)');
      ctx.fillStyle = gr; ctx.fillRect(e.x - 28, e.y - 150, 56, 150);
    }
    ctx.restore();
  }

  // particles
  for (const q of g.particles) {
    const a = clamp(q.life / q.max, 0, 1);
    ctx.globalAlpha = a;
    ctx.fillStyle = q.color;
    ctx.beginPath(); ctx.arc(q.x, q.y, q.size * (0.5 + a * 0.5), 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // floating combat text
  for (const f of g.floaters) {
    const k = f.t / f.dur;
    const a = k < 0.72 ? 1 : clamp(1 - (k - 0.72) / 0.28, 0, 1);
    const pop = k < 0.14 ? 1 + (0.14 - k) * 4 : 1;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(f.x, f.y);
    ctx.scale(pop, pop);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `${f.crit ? 800 : 700} ${f.size}px ${DISPLAY}`;
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(8,10,14,.8)'; ctx.strokeText(f.text, 0, 0);
    ctx.fillStyle = f.color; ctx.fillText(f.text, 0, 0);
    ctx.restore();
  }

  // corner world compass hints when target is off-screen (desktop benefit)
  ctx.restore();

  // subtle screen vignette (cached gradient; recreated only when the view changes)
  const vgKey = `${W}x${H}`;
  if (vignetteCache.key !== vgKey) {
    const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.42, W / 2, H / 2, Math.max(W, H) * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.32)');
    vignetteCache = { key: vgKey, grad: vg };
  }
  ctx.fillStyle = vignetteCache.grad; ctx.fillRect(0, 0, W, H);

  // low-HP warning pulse
  if (!p.dead && p.hp / p.maxHp < 0.28) {
    const a = 0.12 + 0.1 * Math.sin(time * 6);
    const rg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.7);
    rg.addColorStop(0, 'rgba(180,20,20,0)'); rg.addColorStop(1, `rgba(180,20,20,${a})`);
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  }
}

export function renderGame(ctx, g, W, H, remotes = []) {
  drawWorld(ctx, g, W, H, remotes);
}

export { drawHpBar };
