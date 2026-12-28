// ---------------------------------------------------------------------------
// Kroniki Aetherii — NPC, gracze-boty, przeciwnicy, zioła i łowiska
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import {
  ENEMY_TYPES, ENEMY_SPAWNS, HERB_SPOTS, FISHING_SPOTS, NPCS, BOT_PLAYERS, clamp,
} from '../data.js';
import { heightAt, groundHeight, WATER_Y, isWalkable } from './terrain.js';
import { createHeroModel, createMerchantModel, createEnemyModel } from './models/index.js';
import { glowTexture } from './textures.js';
import { esc } from './dom.js';

const TAU = Math.PI * 2;

function angleLerp(a, b, t) {
  let d = ((b - a + Math.PI) % TAU) - Math.PI;
  if (d < -Math.PI) d += TAU;
  return a + d * clamp(t, 0, 1);
}

function makeLabel(cls, name, sub, withBar = false) {
  const host = document.getElementById('world-labels');
  const el = document.createElement('div');
  el.className = `world-label ${cls}`;
  el.innerHTML = `<span class="wl-name">${esc(name)}</span><span class="wl-sub">${esc(sub)}</span>${withBar ? '<span class="wl-bar"><i></i></span>' : ''}`;
  if (host) host.appendChild(el);
  return { el, nameEl: el.querySelector('.wl-name'), subEl: el.querySelector('.wl-sub'), barEl: el.querySelector('.wl-bar'), fillEl: el.querySelector('.wl-bar i') };
}

// ---------------------------------------------------------------------------
function createHerbVisual(x, z) {
  const g = new THREE.Group();
  const y = groundHeight(x, z);
  g.position.set(x, y + 0.02, z);
  const stem = new THREE.MeshStandardMaterial({ color: 0x3f7a45, roughness: 0.8 });
  const leaf = new THREE.MeshStandardMaterial({ color: 0x74d17c, emissive: 0x2f9a58, emissiveIntensity: 0.75, roughness: 0.55 });
  const petal = new THREE.MeshStandardMaterial({ color: 0xc9f7ff, emissive: 0x6fdcff, emissiveIntensity: 1.1, roughness: 0.35 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.38, 5), stem);
  base.position.y = 0.19; g.add(base);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + 0.3;
    const l = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 5), leaf);
    l.position.set(Math.cos(a) * 0.15, 0.28, Math.sin(a) * 0.15);
    l.scale.set(1, 1, 0.35);
    l.rotation.set(Math.sin(a) * 0.9, -a, -Math.cos(a) * 0.9);
    g.add(l);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 5), petal);
    b.position.set(Math.cos(a) * 0.14, 0.62 + (i % 2) * 0.06, Math.sin(a) * 0.14);
    g.add(b);
  }
  const glowMat = new THREE.SpriteMaterial({ map: glowTexture('#9ff2ff'), color: 0xffffff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
  const glow = new THREE.Sprite(glowMat);
  glow.position.set(0, 0.55, 0);
  glow.scale.set(1.8, 1.8, 1);
  g.add(glow);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 28), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.05;
  g.add(ring);
  return { group: g, glow, ring, ringMat };
}

function createFishSpotVisual(spot) {
  const g = new THREE.Group();
  g.position.set(spot.x, WATER_Y + 0.08, spot.z);
  const mat = new THREE.MeshBasicMaterial({ color: 0x8ad8ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.82, 1.05, 32), mat);
  ring.rotation.x = -Math.PI / 2;
  g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.45, 32), mat.clone());
  ring2.rotation.x = -Math.PI / 2;
  g.add(ring2);
  const gm = new THREE.SpriteMaterial({ map: glowTexture('#a6e0ff'), color: 0xffffff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false });
  const glow = new THREE.Sprite(gm);
  glow.scale.set(3.2, 3.2, 1);
  glow.position.y = 0.25;
  g.add(glow);
  return { group: g, ring, ring2, glow };
}

// ---------------------------------------------------------------------------
export function createEntities(game) {
  const { scene } = game;
  const npcs = [];
  const bots = [];
  const enemies = [];
  const herbs = [];
  const fishSpots = [];

  // ---- NPC ----
  NPCS.forEach((def, i) => {
    const model = def.model === 'merchant'
      ? createMerchantModel({ seed: i + 1 })
      : createHeroModel({ npc: def.model, seed: i + 1, low: game.lowQuality });
    const y = groundHeight(def.x, def.z);
    model.root.position.set(def.x, y, def.z);
    model.root.rotation.y = def.rot || 0;
    scene.add(model.root);
    const label = makeLabel('npc', def.name, def.title);
    npcs.push({ def, model, x: def.x, z: def.z, y, facing: def.rot || 0, baseFacing: def.rot || 0, label, height: 2.25 });
  });

  // ---- Boty (symulowani gracze) ----
  BOT_PLAYERS.forEach((def, i) => {
    const model = createHeroModel({ cls: def.cls, seed: i + 11, low: game.lowQuality });
    const start = def.route?.[0] || [0, 20];
    const y = groundHeight(start[0], start[1]);
    model.root.position.set(start[0], y, start[1]);
    scene.add(model.root);
    const label = makeLabel('bot', def.nick, `Poz. ${def.level} · ${def.guild}`);
    bots.push({ def, model, x: start[0], z: start[1], y, facing: 0, wp: 1 % Math.max(1, def.route?.length || 1), online: true, pauseT: 0, label, height: 2.15 });
  });

  // ---- Przeciwnicy ----
  function spawnEnemy(type, x, z, patrolR, customName, idx) {
    const def = ENEMY_TYPES[type];
    if (!def) return;
    const kind = def.kind === 'dragon' ? 'boss' : def.kind;
    const model = createEnemyModel(kind);
    const scale = def.scale || 1;
    model.root.scale.setScalar(scale);
    const y = groundHeight(x, z);
    model.root.position.set(x, y, z);
    const facing = def.stationary ? 0 : Math.random() * TAU;
    model.root.rotation.y = facing;
    scene.add(model.root);
    const name = customName || def.name;
    const labelCls = `enemy${def.elite ? ' elite' : ''}${def.boss ? ' boss' : ''}${def.stationary ? ' stationary' : ''}`;
    const label = makeLabel(labelCls, name, def.boss ? 'Władca Cienia' : `Poz. ${def.lvl}`, true);
    if (def.boss) { label.el.style.display = 'none'; }
    const e = {
      id: `e${idx}`, type, def, kind, model, x, z, y, homeX: x, homeZ: z, patrolR: patrolR || 0,
      name, level: def.lvl, maxHp: def.hp, hp: def.hp, alive: true, respawnT: 0, aggroed: false,
      facing, wanderT: 1 + Math.random() * 4, wanderTarget: null, attackCd: Math.random() * 0.6,
      stun: 0, slow: 0, slowT: 0, dots: [], moving: false, scale,
      height: model.height * scale, radius: def.radius * scale, label, bossAnnounced: false,
    };
    enemies.push(e);
  }
  ENEMY_SPAWNS.forEach(([type, x, z, r, customName], i) => spawnEnemy(type, x, z, r, customName, i));

  // ---- Zioła ----
  HERB_SPOTS.forEach(([x, z], i) => {
    const vis = createHerbVisual(x, z);
    scene.add(vis.group);
    herbs.push({ id: i, x, z, y: groundHeight(x, z), taken: false, respawnT: 0, phase: i * 1.3, ...vis });
  });

  // ---- Łowiska ----
  FISHING_SPOTS.forEach((def, i) => {
    const vis = createFishSpotVisual(def);
    scene.add(vis.group);
    fishSpots.push({ def, x: def.x, z: def.z, phase: i * 1.7, ...vis });
  });

  function respawnEnemy(e) {
    e.alive = true;
    e.hp = e.maxHp;
    e.x = e.homeX; e.z = e.homeZ;
    e.aggroed = false;
    e.stun = 0; e.slow = 0; e.slowT = 0; e.dots = [];
    e.attackCd = 0.6; e.wanderTarget = null; e.wanderT = 1 + Math.random() * 3;
    e.facing = Math.random() * TAU;
    e.y = groundHeight(e.x, e.z);
    e.model.root.visible = true;
    e.model.root.position.set(e.x, e.y, e.z);
    e.model.root.rotation.y = e.facing;
    if (e.def.boss) { e.bossAnnounced = false; if (e.label) e.label.el.style.display = 'none'; }
  }

  function updateEnemy(e, dt, time, player) {
    if (!e.alive) {
      e.respawnT -= dt;
      if (e.respawnT <= 0) respawnEnemy(e);
      return;
    }
    e.attackCd = Math.max(0, e.attackCd - dt);
    if (e.stun > 0) e.stun -= dt;
    if (e.slowT > 0) e.slowT -= dt;

    // obrażenia od trucizny
    for (let i = e.dots.length - 1; i >= 0; i--) {
      const d = e.dots[i];
      d.t -= dt;
      while (d.t <= 0 && d.ticks > 0 && e.alive) {
        d.ticks--;
        d.t += d.interval;
        game.combat?.hitEnemy(e, { raw: d.dmg, kind: 'dot', color: '#9be36c' });
      }
      if (d.ticks <= 0 || !e.alive) e.dots.splice(i, 1);
    }
    if (!e.alive) return;

    const def = e.def;
    if (def.stationary) {
      e.model.update(dt, time, false);
      return;
    }

    const dx = player.x - e.x, dz = player.z - e.z;
    const dist = Math.hypot(dx, dz);
    const playerTargetable = player.alive && game.active && !game.worldSettings.maintenance;
    if (!e.aggroed && playerTargetable && dist < def.aggro) {
      e.aggroed = true;
      if (def.boss && !e.bossAnnounced) {
        e.bossAnnounced = true;
        game.onBossAggro?.(e);
      }
    }
    if (e.aggroed && (!playerTargetable || dist > 36 + def.aggro)) e.aggroed = false;

    let moving = false;
    let targetAngle = e.facing;
    let speed = def.speed * (e.slowT > 0 ? Math.max(0.2, 1 - e.slow) : 1);

    if (e.aggroed && playerTargetable) {
      if (dist > def.attackRange + 0.55) {
        if (e.stun <= 0) {
          const nx = e.x + (dx / dist) * speed * dt;
          const nz = e.z + (dz / dist) * speed * dt;
          if (isWalkable(nx, nz)) { e.x = nx; e.z = nz; }
          else if (isWalkable(nx, e.z)) e.x = nx;
          else if (isWalkable(e.x, nz)) e.z = nz;
          moving = true;
        }
        targetAngle = Math.atan2(dx, dz);
      } else {
        targetAngle = Math.atan2(dx, dz);
        if (e.attackCd <= 0 && e.stun <= 0) {
          e.attackCd = def.attackCd;
          e.model.playAttack?.(Math.min(0.7, def.attackCd * 0.45));
          const dmg = def.atk;
          game.after(0.24, () => {
            if (!e.alive || !player.alive) return;
            if (Math.hypot(player.x - e.x, player.z - e.z) <= def.attackRange + 1.25) {
              game.combat?.damagePlayer(dmg, e);
            }
          });
        }
      }
      e.moving = moving;
    } else {
      // leniwe krążenie w pobliżu domu
      e.wanderT -= dt;
      if (!e.wanderTarget || e.wanderT <= 0) {
        e.wanderT = 3 + Math.random() * 4;
        if (e.patrolR > 0.5 && Math.random() < 0.7) {
          const a = Math.random() * TAU, r = Math.random() * e.patrolR;
          const tx = e.homeX + Math.cos(a) * r, tz = e.homeZ + Math.sin(a) * r;
          e.wanderTarget = isWalkable(tx, tz) ? { x: tx, z: tz } : null;
        } else e.wanderTarget = null;
      }
      if (e.wanderTarget && e.stun <= 0) {
        const wx = e.wanderTarget.x - e.x, wz = e.wanderTarget.z - e.z;
        const wd = Math.hypot(wx, wz);
        if (wd < 0.45) e.wanderTarget = null;
        else {
          const slowSpeed = speed * 0.32;
          const nx = e.x + (wx / wd) * slowSpeed * dt;
          const nz = e.z + (wz / wd) * slowSpeed * dt;
          if (isWalkable(nx, nz)) { e.x = nx; e.z = nz; moving = true; targetAngle = Math.atan2(wx, wz); }
          else e.wanderTarget = null;
        }
      }
      e.moving = moving;
    }

    e.facing = angleLerp(e.facing, targetAngle, 1 - Math.exp(-9 * dt));
    e.y = groundHeight(e.x, e.z);
    e.model.root.position.set(e.x, e.y, e.z);
    e.model.root.rotation.y = e.facing;
    e.model.update(dt, time, moving);
  }

  function updateBots(dt, time) {
    for (const b of bots) {
      b.model.root.visible = b.online;
      if (!b.online) continue;
      const route = b.def.route || [];
      let moving = false;
      if (route.length > 1) {
        if (b.pauseT > 0) {
          b.pauseT -= dt;
        } else {
          const wp = route[b.wp % route.length];
          const dx = wp[0] - b.x, dz = wp[1] - b.z;
          const d = Math.hypot(dx, dz);
          if (d < 0.55) {
            b.wp = (b.wp + 1) % route.length;
            if (Math.random() < 0.3) b.pauseT = 1 + Math.random() * 2.5;
          } else {
            const speed = 2.15;
            const nx = b.x + (dx / d) * speed * dt;
            const nz = b.z + (dz / d) * speed * dt;
            if (isWalkable(nx, nz)) {
              b.x = nx; b.z = nz; moving = true;
              b.facing = angleLerp(b.facing, Math.atan2(dx, dz), 1 - Math.exp(-8 * dt));
            } else {
              b.wp = (b.wp + 1) % route.length;
            }
          }
        }
      }
      b.y = groundHeight(b.x, b.z);
      b.model.root.position.set(b.x, b.y, b.z);
      b.model.root.rotation.y = b.facing;
      b.model.update(dt, time, moving, 0.8);
    }
  }

  function update(dt, time, player) {
    // NPC
    for (const n of npcs) {
      const dx = player.x - n.x, dz = player.z - n.z;
      const d = Math.hypot(dx, dz);
      let target = n.baseFacing;
      if (d < 6 && d > 0.001) target = Math.atan2(dx, dz);
      n.facing = angleLerp(n.facing, target, 1 - Math.exp(-4 * dt));
      n.model.root.rotation.y = n.facing;
      n.model.update(dt, time, false);
    }
    updateBots(dt, time);

    for (const e of enemies) updateEnemy(e, dt, time, player);

    // zioła
    for (const h of herbs) {
      if (h.taken) {
        h.respawnT -= dt;
        if (h.respawnT <= 0) { h.taken = false; h.group.visible = true; }
        else continue;
      }
      const pulse = 0.5 + 0.5 * Math.sin(time * 2.4 + h.phase);
      h.glow.material.opacity = 0.38 + pulse * 0.3;
      h.ring.scale.setScalar(0.9 + pulse * 0.16);
      h.ringMat.opacity = 0.22 + pulse * 0.22;
    }

    // łowiska
    for (const f of fishSpots) {
      const p = 0.5 + 0.5 * Math.sin(time * 1.9 + f.phase);
      f.ring.scale.setScalar(0.92 + p * 0.18);
      f.ring2.scale.setScalar(1.25 - p * 0.25);
      f.ring2.material.opacity = 0.18 + p * 0.32;
      f.glow.material.opacity = 0.28 + p * 0.22;
    }
  }

  return { npcs, bots, enemies, herbs, fishSpots, update, respawnEnemy };
}
