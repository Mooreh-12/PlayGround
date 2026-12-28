// Player heroes, quest NPCs and their portraits.
import { TAU, rgba, roundRect, ellipse, poly, line, glow, groundShadow, clamp, lerp } from './art-common.js?v=20261228-1';

const HERO_COLORS = {
  warrior: { cape: '#8f2f2b', capeD: '#571b1c', tunic: '#64748a', tunicD: '#3a465a', trim: '#e8c471', sleeve: '#4c596e', pants: '#2e2c36', boot: '#3f2b20', accent: '#e25c45' },
  ranger: { cape: '#1d5a43', capeD: '#103a2c', tunic: '#4d6f4f', tunicD: '#2b4534', trim: '#d8b46a', sleeve: '#35553f', pants: '#2c3a31', boot: '#3a2b1e', accent: '#58c58a' },
  mage: { cape: '#332c7d', capeD: '#1d1850', tunic: '#5144a8', tunicD: '#2c2470', trim: '#f0cf82', sleeve: '#3f348c', pants: '#262347', boot: '#2f2433', accent: '#a98bff' },
};

function capeBack(ctx, col, time, phase, moving) {
  const w1 = Math.sin(time * 3.2 + phase) * 3, w2 = Math.sin(time * 2.5 + phase * 0.6) * 4;
  const g = ctx.createLinearGradient(0, -48, 0, 0);
  g.addColorStop(0, col.cape); g.addColorStop(1, col.capeD);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-7, -47); ctx.quadraticCurveTo(-20 - w1, -36, -22 - w2 - (moving ? 3 : 0), -12);
  ctx.lineTo(-13 - w2 * 0.5, -6); ctx.lineTo(-9, -13); ctx.lineTo(-4, -24); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(col.trim, 0.35); ctx.lineWidth = 1.2; ctx.stroke();
}

function sword(ctx, col, atk, time) {
  const ang = atk > 0 ? lerp(-1.15, 1.85, 1 - Math.pow(1 - atk, 2)) : 0.28 + Math.sin(time * 2) * 0.04;
  ctx.save(); ctx.translate(12, -31); ctx.rotate(ang);
  // grip & pommel
  roundRect(ctx, -2.4, -2, 4.8, 11, 2); ctx.fillStyle = '#5b3a22'; ctx.fill();
  ellipse(ctx, 0, 10, 3.2, 3.2, col.trim, '#7d5a1c', 1.2);
  // guard
  roundRect(ctx, -9, -4.5, 18, 4.5, 2); ctx.fillStyle = col.trim; ctx.fill(); ctx.strokeStyle = '#7d5a1c'; ctx.lineWidth = 1.2; ctx.stroke();
  // blade
  const bg = ctx.createLinearGradient(-5, 0, 5, 0); bg.addColorStop(0, '#8fa0b4'); bg.addColorStop(0.45, '#f2f6fb'); bg.addColorStop(1, '#9caabd');
  poly(ctx, [[-4.6, -5], [4.6, -5], [4, -42], [0, -50], [-4, -42]], bg, '#5f6b7b', 1.2);
  line(ctx, 0, -8, 0, -42, 'rgba(80,96,115,.55)', 1.1);
  ctx.restore();
}

function bow(ctx, col, atk, time) {
  const pull = atk > 0 ? Math.sin(atk * Math.PI) : 0;
  ctx.save(); ctx.translate(11, -32); ctx.rotate(-0.12);
  ctx.strokeStyle = '#c99758'; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -19); ctx.quadraticCurveTo(17, -4, 5, 4); ctx.quadraticCurveTo(17, 12, 0, 21); ctx.stroke();
  ctx.strokeStyle = col.trim; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, -19); ctx.quadraticCurveTo(14, 0, 0, 21); ctx.stroke();
  ctx.strokeStyle = 'rgba(240,248,255,.85)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(-7 - pull * 5, 1); ctx.lineTo(0, 21); ctx.stroke();
  if (pull > 0.05) {
    line(ctx, -7 - pull * 5, 1, 17, 1, '#e7d6ae', 2);
    poly(ctx, [[17, -2.5], [23, 1], [17, 4.5]], '#dfe9f2', '#4a5665', 1);
  }
  ctx.restore();
}

function staff(ctx, col, atk, time) {
  const pulse = atk > 0 ? Math.sin(atk * Math.PI) : 0;
  ctx.save(); ctx.translate(12 + pulse * 3, -31);
  ctx.strokeStyle = '#7a5636'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-2, 16); ctx.lineTo(2, -33); ctx.stroke();
  ctx.strokeStyle = col.trim; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, -27); ctx.lineTo(2, -33); ctx.stroke();
  const ox = 2.5, oy = -39;
  glow(ctx, ox, oy, 18 + pulse * 14, col.accent, 0.55 + pulse * 0.3 + 0.08 * Math.sin(time * 4));
  const og = ctx.createRadialGradient(ox - 2, oy - 2, 1, ox, oy, 6.5);
  og.addColorStop(0, '#ffffff'); og.addColorStop(0.5, '#d7c7ff'); og.addColorStop(1, col.accent);
  ellipse(ctx, ox, oy, 6.2, 6.2, og, rgba('#ffffff', 0.7), 1.2);
  ctx.strokeStyle = rgba(col.trim, 0.9); ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.ellipse(ox, oy, 9.5, 3.2, time * 1.5, 0, TAU); ctx.stroke();
  ctx.restore();
}

export function drawHeroSprite(ctx, x, y, cls, opt = {}) {
  const col = HERO_COLORS[cls] || HERO_COLORS.warrior;
  const dir = opt.dir === -1 ? -1 : 1;
  const scale = opt.scale || 1;
  const moving = !!opt.moving;
  const phase = opt.phase || 0;
  const time = opt.time || 0;
  const atk = opt.atk || 0;
  const flash = opt.flash || 0;
  const seed = opt.seed || 0;
  ctx.save();
  ctx.translate(x, y);
  if (!opt.noShadow) groundShadow(ctx, 0, 2, 17 * scale, 6 * scale, 0.32);
  ctx.scale(dir * scale, scale);
  if (atk > 0) ctx.translate(Math.sin(atk * Math.PI) * 4, 0);
  const step = moving ? Math.sin(phase) : 0;
  const bounce = moving ? -Math.abs(Math.sin(phase)) * 2.2 : Math.sin(time * 2 + seed) * 0.9;
  ctx.translate(0, bounce);

  // cape
  capeBack(ctx, col, time, phase, moving);
  // legs
  const la = step * 4.5, lb = -step * 4.5;
  ctx.fillStyle = col.pants;
  roundRect(ctx, -8 + la, -25, 6.5, 17, 3); ctx.fill();
  roundRect(ctx, 1.5 + lb, -25, 6.5, 17, 3); ctx.fill();
  ctx.fillStyle = col.boot;
  roundRect(ctx, -9.5 + la, -10, 8.5, 9, 3); ctx.fill();
  roundRect(ctx, 0 + lb, -10, 8.5, 9, 3); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.12)';
  ctx.fillRect(-9.5 + la, -9.5, 8.5, 1.6); ctx.fillRect(lb, -9.5, 8.5, 1.6);

  // back arm
  ctx.strokeStyle = col.sleeve; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-9, -41); ctx.lineTo(-13, -28 + step * 2); ctx.stroke();
  ellipse(ctx, -13.5, -26 + step * 2, 3, 3.2, '#e9b98f');

  // torso
  const tg = ctx.createLinearGradient(-11, -46, 11, -22);
  tg.addColorStop(0, col.tunic); tg.addColorStop(1, col.tunicD);
  ctx.fillStyle = tg;
  ctx.beginPath(); ctx.moveTo(-11, -45); ctx.quadraticCurveTo(-13, -34, -8.5, -22); ctx.lineTo(8.5, -22);
  ctx.quadraticCurveTo(13, -34, 11, -45); ctx.quadraticCurveTo(0, -49, -11, -45); ctx.closePath(); ctx.fill();
  // tabard
  ctx.fillStyle = rgba(col.accent, 0.85);
  ctx.beginPath(); ctx.moveTo(-2.8, -45); ctx.lineTo(3.4, -45); ctx.lineTo(2.6, -24); ctx.lineTo(-1.4, -24); ctx.closePath(); ctx.fill();
  line(ctx, 0.2, -42, 0.4, -28, rgba(col.trim, 0.8), 1.4);
  // belt
  ctx.fillStyle = '#3b2a1c'; ctx.fillRect(-9, -25.5, 18, 4);
  roundRect(ctx, -2.5, -26.5, 5.5, 6, 1.5); ctx.fillStyle = col.trim; ctx.fill();
  // chest trim line
  ctx.strokeStyle = rgba(col.trim, 0.6); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-9, -43); ctx.quadraticCurveTo(0, -40, 9, -43); ctx.stroke();

  // shoulder pads
  if (cls === 'warrior') {
    ellipse(ctx, -11.5, -43.5, 6.5, 5.2, '#95a3b6', '#465468', 1.5);
    ellipse(ctx, 11.5, -43.5, 6.5, 5.2, '#95a3b6', '#465468', 1.5);
    line(ctx, -15, -45, -8, -42, col.trim, 1.7); line(ctx, 8, -42, 15, -45, col.trim, 1.7);
  } else if (cls === 'ranger') {
    ellipse(ctx, -11, -43.5, 5.6, 4.4, '#3a5c42', '#1e3526', 1.4);
    ellipse(ctx, 11, -43.5, 5.6, 4.4, '#3a5c42', '#1e3526', 1.4);
    line(ctx, -15, -43, -8, -42, col.trim, 1.5);
  } else {
    ellipse(ctx, -11, -43.5, 5.2, 4.2, '#6a5ac4', '#2f2870', 1.4);
    ellipse(ctx, 11, -43.5, 5.2, 4.2, '#6a5ac4', '#2f2870', 1.4);
    ellipse(ctx, 11, -45, 2.6, 2.2, col.trim);
  }

  // head
  ellipse(ctx, 0, -53.5, 8.4, 9.2, '#eec198');
  ellipse(ctx, 2.8, -51.5, 5.6, 5.8, 'rgba(255,220,190,.35)');
  // neck
  ctx.fillStyle = '#d8a67e'; ctx.fillRect(-3, -46, 6, 4);
  if (cls === 'warrior') {
    ctx.fillStyle = '#6b4327';
    ctx.beginPath(); ctx.arc(0, -55, 9.2, Math.PI * 1.03, Math.PI * 1.97); ctx.quadraticCurveTo(4, -60, -2, -62); ctx.closePath(); ctx.fill();
    ellipse(ctx, -6.5, -52, 2.3, 4, '#6b4327');
    // circlet
    ctx.strokeStyle = col.trim; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-8.2, -57.2); ctx.quadraticCurveTo(0, -60.5, 8.2, -57.2); ctx.stroke();
    ellipse(ctx, 1, -59, 1.8, 1.8, '#ff6a5a');
  } else if (cls === 'ranger') {
    // hood
    ctx.fillStyle = '#1f5a41'; ctx.strokeStyle = '#123a2a'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-11, -50); ctx.quadraticCurveTo(-13, -64, 0, -66); ctx.quadraticCurveTo(13, -65, 11, -51);
    ctx.quadraticCurveTo(8, -59, 2, -59); ctx.quadraticCurveTo(-5, -59, -11, -50); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-8, -55); ctx.quadraticCurveTo(-14, -48, -18, -42); ctx.quadraticCurveTo(-9, -44, -4, -50); ctx.closePath(); ctx.fill();
    // hair tuft + feather
    ctx.fillStyle = '#7a4d2c'; ctx.beginPath(); ctx.arc(1, -58, 6, Math.PI, Math.PI * 1.9); ctx.fill();
    poly(ctx, [[7, -61], [18, -72], [11, -58]], '#e7bd6c', '#8d6424', 1.1);
  } else {
    // silver hair + pointed hat
    ctx.fillStyle = '#d9d4ea';
    ellipse(ctx, -7, -52, 3.5, 6.5, '#d9d4ea'); ellipse(ctx, 7.5, -52, 3, 6, '#c9c2e0');
    ellipse(ctx, 0, -56, 8.6, 6.5, '#d9d4ea');
    // hat
    ctx.fillStyle = '#4a37a6';
    ctx.beginPath(); ctx.ellipse(0, -61, 15.5, 4.4, -0.05, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2b2068'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-9.5, -62); ctx.quadraticCurveTo(-7, -76, -13, -88); ctx.quadraticCurveTo(2, -82, 9.5, -62); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col.trim; ctx.beginPath(); ctx.moveTo(-9.4, -64); ctx.quadraticCurveTo(0, -60, 9.4, -64); ctx.lineTo(8.6, -67.5); ctx.quadraticCurveTo(0, -64, -8.8, -67.5); ctx.closePath(); ctx.fill();
    ellipse(ctx, -5, -76, 2.2, 2.2, '#ffe08a');
  }
  // face
  ctx.fillStyle = '#2a1d17';
  ellipse(ctx, 1.6, -53, 1.25, 1.55, '#2a1d17'); ellipse(ctx, 6, -53, 1.25, 1.55, '#2a1d17');
  line(ctx, 0, -56.6, 3, -57.2, '#5d3c26', 1.3); line(ctx, 5, -57.2, 7.8, -56.6, '#5d3c26', 1.3);

  // front arm + weapon
  ctx.strokeStyle = col.sleeve; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(9.5, -41); ctx.lineTo(11.5, -32); ctx.stroke();
  if (cls === 'warrior') { sword(ctx, col, atk, time); }
  else if (cls === 'ranger') { bow(ctx, col, atk, time); }
  else { staff(ctx, col, atk, time); }
  ellipse(ctx, 11.5, -31, 3.2, 3.4, '#e9b98f');

  if (flash > 0) {
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = `rgba(255,90,80,${flash * 0.45})`;
    ctx.fillRect(-30, -110, 60, 115);
  }
  ctx.restore();
}

// ── NPC styles ────────────────────────────────────────────────────
const NPC = {
  marceline: { skin: '#eac09b', hair: '#e6e2da', hairStyle: 'bun', robe: '#2a7d76', robeD: '#154f52', trim: '#eccb7a', cape: '#173c4a', capeD: '#0e2834', legs: false, item: 'staffSmall', scale: 1.04 },
  roland: { skin: '#d9a67f', hair: '#7b6a58', hairStyle: 'hat', robe: '#6d5437', robeD: '#40311f', trim: '#d8b46a', cape: '#4a3b2a', capeD: '#2c2318', legs: true, item: 'bow', scale: 1.04 },
  bartosz: { skin: '#e3b189', hair: '#4f3322', hairStyle: 'cap', robe: '#8c3f36', robeD: '#55231f', trim: '#f0cb72', cape: '#7a352d', capeD: '#4a1f1a', legs: false, item: 'ledger', scale: 1.08 },
  irena: { skin: '#e8bf9d', hair: '#8b3e2b', hairStyle: 'antlers', robe: '#1d6c5d', robeD: '#0f413d', trim: '#9df0c8', cape: '#124238', capeD: '#0a2b26', legs: false, item: 'staffGlow', scale: 1.04 },
  tymon: { skin: '#d6a17c', hair: '#b9b4a8', hairStyle: 'hoodBeard', robe: '#486b3e', robeD: '#283f23', trim: '#cdbb7c', cape: '#314c2d', capeD: '#1c2d1a', legs: false, item: 'vial', scale: 1.02 },
  brasmus: { skin: '#b97a58', hair: '#3a2a22', hairStyle: 'baldBeard', robe: '#5e3d2c', robeD: '#36231a', trim: '#e3a35c', cape: '#4b2e22', capeD: '#291811', legs: true, item: 'hammer', scale: 1.2 },
  ignacy: { skin: '#c8946e', hair: '#3b2d2a', hairStyle: 'scarf', robe: '#4a3230', robeD: '#281b1c', trim: '#ff9b4a', cape: '#382526', capeD: '#1d1313', legs: false, item: 'lantern', scale: 1.04 },
  halvard: { skin: '#d8a27d', hair: '#c9a25e', hairStyle: 'helm', robe: '#3f5d80', robeD: '#22344d', trim: '#d7e3ef', cape: '#274769', capeD: '#142b45', legs: true, item: 'axe', scale: 1.18 },
  astrid: { skin: '#eac5a5', hair: '#e8c679', hairStyle: 'furHood', robe: '#2f5f8a', robeD: '#193a5b', trim: '#eef6fc', cape: '#3b6f96', capeD: '#1c3f5f', legs: false, item: 'pouch', scale: 1.05 },
};

function npcHead(ctx, look, s, time) {
  const y = -53.5;
  ellipse(ctx, 0, y, 8.6, 9.2, s.skin);
  ellipse(ctx, 2.8, y + 2, 5.6, 5.8, 'rgba(255,220,190,.28)');
  ctx.fillStyle = '#2a1d17';
  ellipse(ctx, 1.6, y + 0.8, 1.25, 1.5, '#2a1d17'); ellipse(ctx, 5.8, y + 0.8, 1.25, 1.5, '#2a1d17');
  const hs = s.hairStyle;
  if (hs === 'bun') {
    ellipse(ctx, 0, y - 3, 9, 7, s.hair); ellipse(ctx, -7, y - 9, 5.2, 4.8, s.hair, '#a8a49c', 1.2);
    ctx.strokeStyle = s.trim; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8.2, y - 3.6); ctx.quadraticCurveTo(0, y - 6.8, 8.2, y - 3.6); ctx.stroke();
    ellipse(ctx, 1, y - 5.4, 1.8, 1.8, '#6fe6d2');
  } else if (hs === 'hat') {
    ellipse(ctx, -6.5, y + 1, 2.6, 5, s.hair); ellipse(ctx, 6.5, y + 1, 2.6, 5, s.hair);
    // hat
    ellipse(ctx, 0, y - 5, 17, 4.2, '#5a3e27', '#2e1e12', 1.5);
    ctx.fillStyle = '#6d4c2f'; roundRect(ctx, -8.5, y - 14, 17, 10, 5); ctx.fill(); ctx.strokeStyle = '#2e1e12'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#3f2a1a'; ctx.fillRect(-8.5, y - 7, 17, 2.6);
    poly(ctx, [[6, y - 11], [17, y - 21], [11, y - 8]], '#e8bd6a', '#8a6424', 1.1);
    // beard / moustache
    ctx.fillStyle = '#a9a294';
    ctx.beginPath(); ctx.moveTo(-6, y + 4); ctx.quadraticCurveTo(0, y + 15, 7, y + 4); ctx.quadraticCurveTo(1, y + 8, -6, y + 4); ctx.fill();
  } else if (hs === 'cap') {
    ellipse(ctx, -6.5, y + 1, 2.8, 5.2, s.hair); ellipse(ctx, 6.5, y + 1, 2.8, 5.2, s.hair);
    ctx.fillStyle = '#7c2f2a'; ctx.beginPath(); ctx.ellipse(-1, y - 6, 11, 6, -0.1, Math.PI, TAU); ctx.fill();
    ellipse(ctx, 2, y - 4.6, 12, 3.2, '#8f3b33', '#401916', 1.4);
    ctx.fillStyle = s.trim; ctx.fillRect(-6, y - 8, 5, 2.2);
    ctx.strokeStyle = '#6b4a35'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, y + 4.5); ctx.quadraticCurveTo(0, y + 7, 4, y + 4.5); ctx.stroke();
    ellipse(ctx, 1, y + 10, 1.1, 1.1, s.trim);
  } else if (hs === 'antlers') {
    ellipse(ctx, -8, y + 2, 4.2, 8, s.hair); ellipse(ctx, 8, y + 2, 4, 8, s.hair); ellipse(ctx, 0, y - 4, 9, 6.5, s.hair);
    ctx.strokeStyle = '#cbb58e'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sx * 6, y - 6); ctx.quadraticCurveTo(sx * 12, y - 16, sx * 9, y - 25);
      ctx.moveTo(sx * 9, y - 15); ctx.lineTo(sx * 15, y - 20); ctx.moveTo(sx * 10, y - 20); ctx.lineTo(sx * 5, y - 26); ctx.stroke();
    }
    ctx.fillStyle = '#7fe0b8'; for (let i = 0; i < 3; i++) ellipse(ctx, -4 + i * 4, y - 7, 1.7, 2.4, '#8ef0c8');
    ellipse(ctx, 0, y - 5, 1.8, 1.8, '#c8ff9a');
  } else if (hs === 'hoodBeard') {
    ctx.fillStyle = '#3d5c35'; ctx.strokeStyle = '#223a1d'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-11, y + 3); ctx.quadraticCurveTo(-13, y - 11, 0, y - 13); ctx.quadraticCurveTo(13, y - 12, 11, y + 2);
    ctx.quadraticCurveTo(8, y - 6, 0, y - 6); ctx.quadraticCurveTo(-6, y - 6, -11, y + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c2beb2';
    ctx.beginPath(); ctx.moveTo(-7, y + 3); ctx.quadraticCurveTo(0, y + 17, 8, y + 3); ctx.quadraticCurveTo(1, y + 7, -7, y + 3); ctx.fill();
  } else if (hs === 'baldBeard') {
    ellipse(ctx, 0, y - 3.5, 8.8, 6.2, s.skin); ellipse(ctx, 0, y - 8.5, 4.5, 2.6, 'rgba(255,230,200,.35)');
    ctx.fillStyle = '#3a2a22';
    ctx.beginPath(); ctx.moveTo(-8.5, y + 3); ctx.quadraticCurveTo(-8, y + 17, 0, y + 18); ctx.quadraticCurveTo(9, y + 17, 8.8, y + 2);
    ctx.quadraticCurveTo(4, y + 8, 0, y + 5); ctx.quadraticCurveTo(-4, y + 8, -8.5, y + 3); ctx.closePath(); ctx.fill();
    line(ctx, -5, y - 2, -1.5, y - 1, '#2d1f18', 2.4); line(ctx, 2.5, y - 1, 6, y - 2, '#2d1f18', 2.4);
    ctx.fillStyle = 'rgba(20,16,14,.5)'; ellipse(ctx, -4.5, y + 2, 2.4, 1.4, 'rgba(20,16,14,.45)');
  } else if (hs === 'scarf') {
    ctx.fillStyle = '#352626'; ctx.beginPath(); ctx.arc(0, y - 3, 9.4, Math.PI, TAU); ctx.fill();
    ellipse(ctx, 0, y - 5, 9.8, 5, '#c65a2e', '#7a2d17', 1.3);
    ctx.fillStyle = '#e58a45'; ellipse(ctx, 2, y - 5, 8, 2.4, '#e58a45');
    ellipse(ctx, -4.5, y - 8.5, 3.2, 3.2, '#3f5868', '#e9b867', 1.8); ellipse(ctx, 4.8, y - 8.5, 3.2, 3.2, '#3f5868', '#e9b867', 1.8);
    line(ctx, -1.5, y - 8.5, 1.8, y - 8.5, '#e9b867', 1.4);
    ctx.fillStyle = '#3a2c2a'; ctx.beginPath(); ctx.moveTo(-8, y + 3); ctx.quadraticCurveTo(0, y + 13, 8, y + 3); ctx.quadraticCurveTo(0, y + 7, -8, y + 3); ctx.fill();
  } else if (hs === 'helm') {
    ctx.fillStyle = '#aab6c5'; ctx.strokeStyle = '#4a5768'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, y - 1.5, 9.6, Math.PI, TAU); ctx.lineTo(9.6, y + 2); ctx.lineTo(2, y + 2); ctx.lineTo(2, y + 6); ctx.lineTo(-2, y + 6); ctx.lineTo(-2, y + 2); ctx.lineTo(-9.6, y + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2f6c9e'; ctx.beginPath(); ctx.moveTo(0, y - 11); ctx.quadraticCurveTo(8, y - 18, 15, y - 13); ctx.quadraticCurveTo(8, y - 11, 1, y - 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = s.hair; ctx.beginPath(); ctx.moveTo(-8, y + 5); ctx.quadraticCurveTo(0, y + 16, 8, y + 5); ctx.quadraticCurveTo(0, y + 8, -8, y + 5); ctx.fill();
  } else if (hs === 'furHood') {
    ctx.fillStyle = '#2e628c'; ctx.beginPath(); ctx.moveTo(-12, y + 3); ctx.quadraticCurveTo(-14, y - 13, 0, y - 13); ctx.quadraticCurveTo(14, y - 13, 12, y + 3); ctx.lineTo(8, y - 2); ctx.lineTo(0, y - 4); ctx.lineTo(-8, y - 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#eef4f8'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-11, y + 4); ctx.quadraticCurveTo(-13, y - 11, 0, y - 12); ctx.quadraticCurveTo(13, y - 12, 11, y + 3); ctx.stroke();
    ctx.fillStyle = s.hair;
    roundRect(ctx, -10.5, y - 2, 4.2, 14, 2); ctx.fill(); roundRect(ctx, 6.3, y - 2, 4.2, 14, 2); ctx.fill();
    ellipse(ctx, -8.5, y + 4, 1.2, 1.5, '#e8c679'); ellipse(ctx, 8.5, y + 4, 1.2, 1.5, '#e8c679');
    ellipse(ctx, 0, y - 5, 8, 3.6, s.hair);
  }
}

function npcItem(ctx, item, s, time, atk) {
  const pulse = 0.5 + 0.2 * Math.sin(time * 2);
  if (item === 'staffSmall') {
    ctx.strokeStyle = '#8a623d'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(14, 8); ctx.lineTo(11, -48); ctx.stroke();
    glow(ctx, 11, -52, 14, '#7de8dd', pulse);
    ellipse(ctx, 11, -52, 4.2, 4.2, '#b6fff5', '#2b8f8a', 1.4);
  } else if (item === 'staffGlow') {
    ctx.strokeStyle = '#5f5a38'; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(14, 10); ctx.quadraticCurveTo(11, -24, 13, -42); ctx.stroke();
    ctx.strokeStyle = '#6f9d5a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(12, -38); ctx.quadraticCurveTo(20, -48, 17, -57); ctx.stroke();
    glow(ctx, 17, -52, 20, '#8dffd2', pulse + 0.1);
    const og = ctx.createRadialGradient(15, -54, 1, 17, -52, 7); og.addColorStop(0, '#ffffff'); og.addColorStop(0.5, '#b6ffe6'); og.addColorStop(1, '#3ed3a4');
    ellipse(ctx, 17, -52, 6.6, 6.6, og, '#e9fff8', 1.3);
  } else if (item === 'bow') {
    bow(ctx, { accent: '#e2b455', trim: '#e7c477' }, 0, time);
  } else if (item === 'ledger') {
    ctx.save(); ctx.translate(15, -28); ctx.rotate(-0.14);
    roundRect(ctx, -9, -12, 18, 22, 2.5); ctx.fillStyle = '#5a3320'; ctx.fill();
    roundRect(ctx, -7, -10, 14, 18, 2); ctx.fillStyle = '#f0e2c0'; ctx.fill();
    ctx.strokeStyle = '#9c855a'; ctx.lineWidth = 1.3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-4, -6 + i * 3.6); ctx.lineTo(4, -6 + i * 3.6); ctx.stroke(); }
    ellipse(ctx, 7, -5, 2.6, 2.6, '#f0cb72', '#8a5a1d', 1);
    ctx.restore();
  } else if (item === 'vial') {
    ctx.save(); ctx.translate(15, -32); ctx.rotate(0.1);
    glow(ctx, 0, 0, 15, '#8dffb0', pulse);
    roundRect(ctx, -4, -3, 8, 12, 3.5); ctx.fillStyle = '#9cffb8'; ctx.fill(); ctx.strokeStyle = '#e8fff0'; ctx.lineWidth = 1.3; ctx.stroke();
    roundRect(ctx, -2, -7, 4, 5, 1.5); ctx.fillStyle = '#d9c8a5'; ctx.fill();
    ctx.restore();
  } else if (item === 'hammer') {
    // big smith hammer resting on shoulder
    ctx.save(); ctx.translate(10, -30); ctx.rotate(0.38);
    ctx.strokeStyle = '#6f4b2c'; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, -46); ctx.stroke();
    roundRect(ctx, -14, -60, 28, 16, 3.5); ctx.fillStyle = '#8a95a5'; ctx.fill(); ctx.strokeStyle = '#343b46'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-11, -58, 22, 3.5);
    ctx.restore();
  } else if (item === 'lantern') {
    line(ctx, 13, -29, 15, -20, '#3a2a24', 2.4);
    glow(ctx, 15, -12, 30, '#ffab52', pulse + 0.1);
    ctx.fillStyle = '#ffbf66'; roundRect(ctx, 10, -18, 10, 13, 3); ctx.fill(); ctx.strokeStyle = '#40291b'; ctx.lineWidth = 1.8; ctx.stroke();
    roundRect(ctx, 12, -20, 6, 3, 1.5); ctx.fillStyle = '#40291b'; ctx.fill();
  } else if (item === 'axe') {
    ctx.save(); ctx.translate(13, -30); ctx.rotate(0.22);
    ctx.strokeStyle = '#6a4a2d'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, -52); ctx.stroke();
    const ag = ctx.createLinearGradient(-10, -56, 18, -34); ag.addColorStop(0, '#eef4fa'); ag.addColorStop(1, '#8fa1b5');
    poly(ctx, [[-1, -52], [18, -60], [22, -40], [6, -36], [-1, -38]], ag, '#3c4858', 1.6);
    poly(ctx, [[-1, -50], [-14, -56], [-16, -40], [-3, -36], [-1, -38]], ag, '#3c4858', 1.6);
    ctx.restore();
  } else if (item === 'pouch') {
    ctx.save(); ctx.translate(14, -27);
    ctx.fillStyle = '#7a5636'; ctx.beginPath(); ctx.ellipse(0, 2, 7, 8, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#d9b36a'; ctx.fillRect(-4, -6, 8, 3);
    ellipse(ctx, 1, -8, 3, 3, '#f0cb72', '#8a5a1d', 1.2);
    ctx.restore();
  }
}

function drawNpcLocal(ctx, look, time) {
  const s = NPC[look] || NPC.bartosz;
  const sc = s.scale || 1.04;
  ctx.save(); ctx.scale(sc, sc);
  const bob = Math.sin(time * 1.8 + look.length) * 0.9;
  ctx.translate(0, bob);
  // cape
  const w1 = Math.sin(time * 1.7 + look.length) * 2.4;
  const cg = ctx.createLinearGradient(0, -46, 0, 2); cg.addColorStop(0, s.cape); cg.addColorStop(1, s.capeD);
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.moveTo(-8, -46); ctx.quadraticCurveTo(-22 - w1, -32, -23 - w1, s.legs ? -8 : 3); ctx.lineTo(-9, s.legs ? -4 : 5); ctx.lineTo(4, -26); ctx.closePath(); ctx.fill();
  if (s.legs) {
    ctx.fillStyle = '#2f2b31'; roundRect(ctx, -8, -25, 7, 17, 3); ctx.fill(); roundRect(ctx, 1.5, -25, 7, 17, 3); ctx.fill();
    ctx.fillStyle = '#3b2a1e'; roundRect(ctx, -9.5, -10, 9, 9, 3); ctx.fill(); roundRect(ctx, 0.5, -10, 9, 9, 3); ctx.fill();
    if (look === 'brasmu' || s.robe === '#5e3d2c') {
      // leather apron
      ctx.fillStyle = '#7b5332'; ctx.beginPath(); ctx.moveTo(-8, -44); ctx.lineTo(8, -44); ctx.lineTo(10, -14); ctx.lineTo(-10, -14); ctx.closePath(); ctx.fill();
      line(ctx, -8, -45, -6, -45, '#d9b46e', 2); line(ctx, 8, -45, 6, -45, '#d9b46e', 2);
    }
  } else {
    const rg = ctx.createLinearGradient(-12, -45, 13, 4); rg.addColorStop(0, s.robe); rg.addColorStop(1, s.robeD);
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.moveTo(-10, -45); ctx.quadraticCurveTo(-15, -20, -17, 4); ctx.quadraticCurveTo(0, 9, 17, 4); ctx.quadraticCurveTo(14, -20, 10, -45); ctx.closePath(); ctx.fill();
    // robe trim & folds
    ctx.strokeStyle = rgba(s.trim, 0.85); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-16.5, 2.5); ctx.quadraticCurveTo(0, 7.5, 16.5, 2.5); ctx.stroke();
    ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0.5, -41); ctx.lineTo(0.5, 5); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-8, -18); ctx.quadraticCurveTo(-10, -6, -11, 3); ctx.moveTo(8, -18); ctx.quadraticCurveTo(11, -6, 12, 3); ctx.stroke();
    // belt/sash
    ctx.fillStyle = s.trim; roundRect(ctx, -10, -27, 20, 4.5, 2); ctx.fill();
    ellipse(ctx, 0.5, -24.5, 3, 3, s.robeD, s.trim, 1.4);
  }
  // back arm
  ctx.strokeStyle = s.robeD; ctx.lineWidth = 6.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-9, -41); ctx.lineTo(-14, -28); ctx.stroke();
  ellipse(ctx, -14.5, -26, 3.1, 3.3, s.skin);
  if (!s.legs) {
    // torso top / shawl
    const tg = ctx.createLinearGradient(-11, -46, 11, -22); tg.addColorStop(0, s.robe); tg.addColorStop(1, s.robeD);
    ctx.fillStyle = tg;
    ctx.beginPath(); ctx.moveTo(-11, -45); ctx.quadraticCurveTo(0, -49, 11, -45); ctx.quadraticCurveTo(12, -34, 9, -25); ctx.lineTo(-9, -25); ctx.quadraticCurveTo(-12, -34, -11, -45); ctx.closePath(); ctx.fill();
  } else {
    const tg = ctx.createLinearGradient(-11, -46, 11, -22); tg.addColorStop(0, s.robe); tg.addColorStop(1, s.robeD);
    ctx.fillStyle = tg;
    ctx.beginPath(); ctx.moveTo(-12, -45); ctx.quadraticCurveTo(-14, -34, -9, -23); ctx.lineTo(9, -23); ctx.quadraticCurveTo(14, -34, 12, -45); ctx.quadraticCurveTo(0, -49, -12, -45); ctx.closePath(); ctx.fill();
  }
  // collar / shoulders
  if (look === 'halvard') {
    // fur mantle
    ctx.fillStyle = '#d7e3ef';
    for (let i = 0; i < 7; i++) ellipse(ctx, -13 + i * 4.3, -43 - Math.abs(i - 3) * 0.8, 4.6, 4, '#d7e3ef');
    ellipse(ctx, -13.5, -43, 6.4, 5.2, '#8fa2b8', '#4c5d73', 1.4); ellipse(ctx, 13.5, -43, 6.4, 5.2, '#8fa2b8', '#4c5d73', 1.4);
  } else if (look === 'astrid') {
    ctx.fillStyle = '#eef4f8';
    for (let i = 0; i < 7; i++) ellipse(ctx, -12 + i * 4, -43.5, 4.2, 3.8, '#eef4f8');
  } else if (look === 'brasmu' || look === 'brasmus') {
    ellipse(ctx, -12, -43, 6.2, 5, '#b97a58'); ellipse(ctx, 12, -43, 6.2, 5, '#b97a58');
    ctx.fillStyle = '#5e3d2c'; ctx.fillRect(-7, -41, 14, 18);
  } else {
    ellipse(ctx, -10.5, -43.5, 5.2, 4.2, s.robe, s.robeD, 1.4);
    ellipse(ctx, 10.5, -43.5, 5.2, 4.2, s.robe, s.robeD, 1.4);
  }
  // neck + head
  ctx.fillStyle = rgba(s.skin, 0.85); ctx.fillRect(-3, -46, 6, 4);
  npcHead(ctx, look, s, time);
  // front arm
  ctx.strokeStyle = s.robeD; ctx.lineWidth = 6.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(9, -41); ctx.lineTo(12.5, -32); ctx.stroke();
  npcItem(ctx, s.item, s, time, 0);
  ellipse(ctx, 13, -31, 3.2, 3.4, s.skin);
  ctx.restore();
}

export function drawNpcSprite(ctx, x, y, look, time = 0, opt = {}) {
  ctx.save(); ctx.translate(x, y);
  const sc = (NPC[look]?.scale || 1.05) * (opt.scale || 1);
  groundShadow(ctx, 0, 2, 18 * sc, 6.2 * sc, 0.3);
  drawNpcLocal(ctx, look, time);
  ctx.restore();
}

// Draw a character inside a square portrait canvas (hero or NPC).
export function renderPortrait(canvas, kind, key, time = 0) {
  if (!canvas) return;
  const w = canvas.width, h = canvas.height;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  const pal = kind === 'hero'
    ? { bg1: { warrior: '#57302b', ranger: '#1c4a3b', mage: '#352d76' }[key] || '#333', bg2: { warrior: '#1d1517', ranger: '#0c1f19', mage: '#120f2b' }[key] || '#111', glow: { warrior: '#ffb27a', ranger: '#8dffc2', mage: '#b8a4ff' }[key] || '#ddd' }
    : { bg1: { elder: '#2a5d5d', merchant: '#5c3b24', hunter: '#3d4d2e', smith: '#5a2e1e', warrior: '#2f4563' }[({ marceline: 'elder', irena: 'elder', bartosz: 'merchant', tymon: 'merchant', ignacy: 'merchant', astrid: 'merchant', roland: 'hunter', brasmus: 'smith', halvard: 'warrior', tyrus: 'hunter', brom: 'smith', lyra: 'elder', wanda: 'merchant', kruk: 'hunter' }[key] || 'elder')] || '#333', bg2: '#101318', glow: '#ffd88a' };
  const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, pal.bg1); g.addColorStop(1, pal.bg2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  glow(ctx, w * 0.5, h * 0.36, w * 0.55, pal.glow, 0.42);
  // decorative rays
  ctx.save(); ctx.globalAlpha = 0.13; ctx.strokeStyle = pal.glow; ctx.lineWidth = w * 0.014;
  for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.92 + i * (Math.PI * 0.84 / 8); ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.42); ctx.lineTo(w * 0.5 + Math.cos(a) * w, h * 0.42 + Math.sin(a) * w); ctx.stroke(); }
  ctx.restore();
  // pedestal
  ellipse(ctx, w / 2, h * 0.9, w * 0.34, h * 0.075, 'rgba(0,0,0,.35)');
  ellipse(ctx, w / 2, h * 0.885, w * 0.3, h * 0.05, rgba(pal.glow, 0.2), rgba(pal.glow, 0.45), w * 0.01);
  const s = w / 66;
  ctx.save();
  if (kind === 'hero') {
    ctx.translate(w / 2, h * 0.885);
    ctx.scale(s * 1.02, s * 1.02);
    drawHeroSprite(ctx, 0, 0, key, { dir: 1, time, noShadow: true, scale: 1.04, phase: 0, moving: false });
  } else {
    const sc = (NPC[key]?.scale || 1.04);
    ctx.translate(w / 2, h * 0.9);
    ctx.scale(s * 0.92, s * 0.92);
    drawNpcLocal(ctx, key, time);
  }
  ctx.restore();
  // bottom fade
  const fg = ctx.createLinearGradient(0, h * 0.72, 0, h); fg.addColorStop(0, 'rgba(6,9,12,0)'); fg.addColorStop(1, 'rgba(6,9,12,.55)');
  ctx.fillStyle = fg; ctx.fillRect(0, 0, w, h);
}
