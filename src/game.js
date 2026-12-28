// ELDORIA ONLINE — gameplay simulation (state, combat, quests, shop, travel).
import {
  CLASSES, GEAR, GEAR_SLOTS, POTIONS, QUEST_ITEMS, SHOP_STOCK, MAX_LEVEL,
  RARITY, RARITY_ORDER, xpNeeded, computeStats, newPlayer, resolveShopItem,
  createGearInstance, normalizeGearInstance, randomGearBaseId, gearPower,
} from './data-core.js?v=20261228-1';
import { MOBS, NPCS, MAPS, MAP_ORDER } from './data-world.js?v=20261228-1';
import { QUESTS } from './data-quests.js?v=20261228-1';
import { getWorld, blockedAt, terrainBlocked, randomWalkableNear, distToSegment } from './world.js?v=20261228-1';
import { clamp } from './art-common.js?v=20261228-1';

const UNLOCK_LEVEL = { meadow: 0, forest: 4, ash: 8, frost: 13 };
const ELITE_HP = 1.6;
const POTION_CD = 0.9;
const rand = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rand(a, b + 1));

export class Game {
  constructor(audio, emit) {
    this.audio = audio;
    this.emit = emit || (() => {});
    this.player = null;
    this.mapId = null; this.map = null; this.world = null;
    this.mobs = []; this.projectiles = []; this.aoe = []; this.effects = []; this.floaters = []; this.pickups = []; this.particles = [];
    this.time = 0;
    this.active = false;
    this.modal = false;
    this.target = null;
    this.camera = { x: 760, y: 880, shake: 0 };
    this.zoom = 1; this.viewW = 1280; this.viewH = 720;
    this.held = { attack: false, mx: 0, my: 0 };
    this.nearNpc = null; this.nearObelisk = false;
    this.deathLost = 0;
    this.shopOffers = {};
  }

  // ── lifecycle ──────────────────────────────────────────────
  newGame(name, cls) {
    if (!CLASSES[cls]) cls = 'warrior';
    const p = newPlayer(name, cls);
    this.shopOffers = {};
    p.map = 'meadow';
    this.player = p;
    this.preparePlayer(true);
    this.enterMap('meadow', { fresh: true });
    this.modal = false;
    this.active = true;
    this.audio.setBiome('meadow');
    this.emit('gameStarted');
  }

  loadSave(data) {
    const s = data.player || {};
    const cls = CLASSES[s.cls] ? s.cls : 'warrior';
    const p = newPlayer(s.name, cls);
    p.level = clamp(Math.floor(s.level || 1), 1, MAX_LEVEL);
    p.xp = Math.max(0, Number(s.xp) || 0);
    p.gold = Math.max(0, Math.floor(s.gold ?? 120));
    // Load equipment instances while staying compatible with old v1 saves
    // that stored only catalog ids in `owned` and `gear`.
    p.owned = [];
    const seenUid = new Set();
    const addOwned = (inst) => {
      if (!inst) return null;
      let uid = inst.uid;
      let n = 1;
      while (seenUid.has(uid)) uid = `${inst.baseId}-${Date.now().toString(36)}-${n++}`;
      const copy = { ...inst, uid };
      seenUid.add(uid);
      p.owned.push(copy);
      return copy;
    };
    const legacyCache = new Map();
    const legacyInstance = (baseId) => {
      if (!GEAR[baseId]) return null;
      if (legacyCache.has(baseId)) return legacyCache.get(baseId);
      const inst = createGearInstance(baseId, { fixed: true, uid: `legacy-${baseId}` });
      // Only reuse the deterministic uid the first time; duplicates get fresh uids via addOwned.
      const stored = addOwned(inst);
      legacyCache.set(baseId, stored);
      return stored;
    };
    if (Array.isArray(s.owned)) {
      for (const entry of s.owned) {
        if (typeof entry === 'string') legacyInstance(entry);
        else if (entry && typeof entry === 'object') addOwned(normalizeGearInstance(entry));
      }
    }
    p.gear = Object.fromEntries(GEAR_SLOTS.map(slot => [slot, null]));
    const sGear = (s.gear && typeof s.gear === 'object') ? s.gear : {};
    for (const slot of GEAR_SLOTS) {
      const raw = sGear[slot];
      if (!raw) continue;
      if (typeof raw === 'string') {
        p.gear[slot] = p.owned.find(it => it.uid === raw) || legacyInstance(raw);
      } else if (typeof raw === 'object') {
        const inst = normalizeGearInstance(raw);
        if (!inst) continue;
        const existing = p.owned.find(it => it.uid === inst.uid);
        p.gear[slot] = existing || addOwned(inst);
      }
    }
    p.potions = { ...p.potions, ...(s.potions || {}) };
    p.questItems = { ...(s.questItems || {}) };
    p.quests = s.quests && typeof s.quests === 'object' ? JSON.parse(JSON.stringify(s.quests)) : {};
    p.visited = { ...p.visited, ...(s.visited || {}) };
    p.title = typeof s.title === 'string' ? s.title : '';
    p.kills = Math.max(0, s.kills | 0); p.deaths = Math.max(0, s.deaths | 0); p.playTime = Math.max(0, Number(s.playTime) || 0);
    p.map = MAPS[data.map] ? data.map : 'meadow';
    this.shopOffers = {};
    this.player = p;
    this.preparePlayer(false);
    p.hp = clamp(Number(s.hp ?? p.maxHp), 1, p.maxHp);
    p.mana = clamp(Number(s.mana ?? p.maxMana), 0, p.maxMana);
    this.enterMap(p.map, { x: Number(data.x), y: Number(data.y), silent: true, keepHp: true });
    this.modal = false;
    this.active = true;
    this.emit('gameStarted');
  }

  preparePlayer(initial = false) {
    const p = this.player;
    p.stats = computeStats(p);
    p.maxHp = p.stats.hp; p.maxMana = p.stats.mana;
    if (initial) { p.hp = p.maxHp; p.mana = p.maxMana; }
    const sp = MAPS[p.map || 'meadow'].spawn;
    p.x = Number.isFinite(p.x) ? p.x : sp.x;
    p.y = Number.isFinite(p.y) ? p.y : sp.y;
    p.dir = 1; p.phase = 0; p.moving = false; p.atkAnim = 0; p.atkCd = 0;
    p.hurtT = 0; p.dead = false; p.lastCombat = -99; p.regenAcc = 0;
    p.cooldowns = {}; p.buffs = []; p.potionCd = 0;
    p.hp = clamp(p.hp ?? p.maxHp, 1, p.maxHp);
    p.mana = clamp(p.mana ?? p.maxMana, 0, p.maxMana);
  }

  serialize() {
    const p = this.player;
    if (!p) return null;
    return {
      v: 2, savedAt: Date.now(), map: this.mapId,
      x: Math.round(p.x), y: Math.round(p.y),
      player: {
        name: p.name, cls: p.cls, level: p.level, xp: Math.round(p.xp), gold: p.gold,
        hp: Math.ceil(p.hp), mana: Math.floor(p.mana),
        gear: Object.fromEntries(GEAR_SLOTS.map(slot => [slot, p.gear?.[slot]?.uid || null])),
        owned: p.owned.map(it => ({ ...it, stats: { ...it.stats } })),
        potions: { ...p.potions }, questItems: { ...p.questItems },
        quests: JSON.parse(JSON.stringify(p.quests)), visited: { ...p.visited },
        title: p.title, kills: p.kills, deaths: p.deaths, playTime: Math.round(p.playTime),
      },
    };
  }

  recomputeStats(addDelta = true) {
    const p = this.player;
    const oldMax = p.maxHp || 0, oldMana = p.maxMana || 0;
    p.stats = computeStats(p); p.maxHp = p.stats.hp; p.maxMana = p.stats.mana;
    if (addDelta) {
      p.hp = Math.min(p.maxHp, p.hp + Math.max(0, p.maxHp - oldMax));
      p.mana = Math.min(p.maxMana, p.mana + Math.max(0, p.maxMana - oldMana));
    }
    p.hp = clamp(p.hp, p.dead ? 0 : 1, p.maxHp);
    p.mana = clamp(p.mana, 0, p.maxMana);
  }

  enterMap(mapId, opts = {}) {
    const map = MAPS[mapId];
    if (!map) return;
    this.mapId = mapId; this.map = map;
    const world = getWorld(mapId);
    this.world = world;
    if (!world.npcs) world.npcs = Object.values(NPCS).filter(n => n.map === mapId);
    const p = this.player;
    p.map = mapId; p.visited[mapId] = true;
    if (Number.isFinite(opts.x) && Number.isFinite(opts.y) && !blockedAt(world, opts.x, opts.y, 13)) { p.x = opts.x; p.y = opts.y; }
    else if (Number.isFinite(opts.x) && Number.isFinite(opts.y) && opts.silent) { p.x = map.spawn.x; p.y = map.spawn.y; }
    for (const k of ['projectiles', 'aoe', 'effects', 'floaters', 'pickups', 'particles']) this[k] = [];
    this.mobs = []; this.target = null; this.nearNpc = null; this.nearObelisk = false;
    this.camera.shake = 0;
    for (const zone of map.zones) this.fillZone(zone);
    if (!opts.silent) {
      this.checkVisitQuests(mapId);
      this.audio.setBiome(map.biome);
      const sp = map.spawn;
      this.emit('banner', { title: map.name, subtitle: map.tagline });
      this.addEffect({ kind: 'ring', x: p.x, y: p.y, r0: 12, r1: 110, dur: 0.7, color: map.accent });
      void sp;
    }
    this.audio.setBiome(map.biome);
    this.emit('map', { map, world });
    this.emit('interact', { npc: null, obelisk: false });
    void p;
  }

  // ── mob spawning & scaling ─────────────────────────────────
  fillZone(zone) {
    const def = MOBS[zone.mob];
    if (!def) return;
    for (let i = 0; i < zone.count; i++) {
      this.spawnMob(def, zone);
    }
  }

  scaleFor(baseLevel) {
    const p = this.player;
    const d = clamp((p?.level || 1) - baseLevel, 0, 8);
    return {
      d, level: baseLevel + d,
      hp: 1 + 0.085 * d, atk: 1 + 0.06 * d, def: 1 + 0.04 * d, xp: 1 + 0.05 * d, gold: 1 + 0.05 * d,
    };
  }

  spawnMob(def, zone, fixed) {
    const world = this.world, map = this.map;
    let pos = fixed;
    if (!pos) {
      const radius = zone.count === 1 ? 6 : zone.r * 0.8;
      for (let i = 0; i < 14; i++) {
        const cand = randomWalkableNear(world, Math.random, zone.x, zone.y, radius, def.bodyR * 0.8, { mob: true });
        if (cand.x > 60 && cand.x < map.size[0] - 60 && cand.y > 60 && cand.y < map.size[1] - 60) { pos = cand; break; }
      }
    }
    if (!pos) pos = { x: zone.x, y: zone.y };
    const base = ri(def.level[0], def.level[1]);
    const sc = this.scaleFor(base);
    const eliteHp = def.elite ? ELITE_HP : 1;
    const maxHp = Math.round(def.hp * sc.hp * eliteHp);
    const g0 = Math.round(def.gold[0] * sc.gold), g1 = Math.round(def.gold[1] * sc.gold);
    const mob = {
      id: ++Game._mobSeq, def, zone, variant: def.variant,
      x: pos.x, y: pos.y, homeX: pos.x, homeY: pos.y,
      level: sc.level, maxHp, hp: maxHp,
      power: def.atk * sc.atk, defV: def.def * sc.def,
      xp: Math.round(def.xp * sc.xp), gold: ri(g0, g1),
      elite: !!def.elite, dir: -1, phase: Math.random() * 6, atk: 0, atkT: 0, atkCd: rand(0.2, 1.1),
      aggro: false, hitFlash: 0, stunT: 0, slowT: 0, slowAmt: 0, poisonT: 0, poisonDps: 0, poisonAcc: 0,
      dead: false, respawnT: 0, lastHitT: -99, seed: Math.random() * 100, wanderT: rand(1, 4), wx: pos.x, wy: pos.y,
      hitDone: false, _sepX: 0, _sepY: 0,
    };
    this.mobs.push(mob);
    return mob;
  }

  respawnMob(mob) {
    const map = this.map, world = this.world;
    let pos = null;
    for (let i = 0; i < 10; i++) {
      const c = randomWalkableNear(world, Math.random, mob.zone.x, mob.zone.y, mob.zone.count === 1 ? 6 : mob.zone.r * 0.8, mob.def.bodyR * 0.8, { mob: true });
      if (c.x > 60 && c.x < map.size[0] - 60 && c.y > 60 && c.y < map.size[1] - 60) { pos = c; break; }
    }
    if (!pos) pos = { x: mob.zone.x, y: mob.zone.y };
    const base = ri(mob.def.level[0], mob.def.level[1]);
    const sc = this.scaleFor(base);
    mob.level = sc.level;
    mob.maxHp = Math.round(mob.def.hp * sc.hp * (mob.def.elite ? ELITE_HP : 1));
    mob.hp = mob.maxHp;
    mob.power = mob.def.atk * sc.atk; mob.defV = mob.def.def * sc.def;
    mob.xp = Math.round(mob.def.xp * sc.xp);
    mob.gold = ri(Math.round(mob.def.gold[0] * sc.gold), Math.round(mob.def.gold[1] * sc.gold));
    mob.x = mob.homeX = pos.x; mob.y = mob.homeY = pos.y;
    mob.dead = false; mob.aggro = false; mob.atk = 0; mob.atkT = 0; mob.atkCd = rand(0.4, 1.2);
    mob.hitFlash = 0; mob.stunT = 0; mob.slowT = 0; mob.poisonT = 0; mob.hitDone = false;
    mob.lastHitT = -99; mob.respawnT = 0;
  }

  // ── input helpers ──────────────────────────────────────────
  setMove(x, y) { this.held.mx = x; this.held.my = y; }
  setAttack(down) { this.held.attack = !!down; if (down && this.player && this.player.atkCd <= 0 && !this.modal && !this.player.dead) this.doBasicAttack(); }

  // ── main update ────────────────────────────────────────────
  update(dt) {
    dt = Math.min(dt, 0.05);
    this.time += dt;
    if (!this.player || !this.active) return;
    if (this.modal) { this.camera.shake *= Math.pow(0.02, dt); return; }
    const p = this.player;
    const wasDead = p.dead;
    p.playTime += dt;
    // world visuals keep ticking lightly even after death
    this.updateEffects(dt);
    this.updateFloaters(dt);
    if (wasDead) {
      this.updatePickups(dt);
      this.updateMobs(dt);
      this.camera.shake *= Math.pow(0.02, dt);
      return;
    }
    this.updatePlayer(dt);
    this.updateMobs(dt);
    this.updateProjectiles(dt);
    this.updateAoe(dt);
    this.updatePickups(dt);
    this.camera.shake = Math.max(0, this.camera.shake - dt * 26);
    this.updateInteract();
  }

  updateInteract() {
    const p = this.player, map = this.map;
    let best = null, bd = 92;
    for (const n of this.world.npcs) {
      const d = Math.hypot(n.x - p.x, n.y - p.y);
      if (d < bd) { bd = d; best = n; }
    }
    const nearOb = Math.hypot(map.obelisk.x - p.x, map.obelisk.y - p.y) < 86;
    if (this.nearNpc !== best || this.nearObelisk !== nearOb) {
      this.nearNpc = best; this.nearObelisk = nearOb;
      this.emit('interact', { npc: best, obelisk: nearOb });
    }
  }

  // ── player update ──────────────────────────────────────────
  updatePlayer(dt) {
    const p = this.player, cls = CLASSES[p.cls], world = this.world;
    if (p.dead) return;
    if (p.hurtT > 0) p.hurtT -= dt;
    if (p.atkAnim > 0) p.atkAnim = Math.max(0, p.atkAnim - dt);
    if (p.atkCd > 0) p.atkCd -= dt;
    if (p.potionCd > 0) p.potionCd -= dt;
    for (const id of Object.keys(p.cooldowns)) {
      p.cooldowns[id] -= dt;
      if (p.cooldowns[id] <= 0) delete p.cooldowns[id];
    }
    if (p.buffs.length) {
      for (const b of p.buffs) b.t -= dt;
      p.buffs = p.buffs.filter(b => b.t > 0);
    }
    // regeneration
    p.regenAcc += dt;
    if (p.regenAcc >= 0.5) {
      const step = p.regenAcc; p.regenAcc = 0;
      const calm = this.time - p.lastCombat > 4.5;
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * (calm ? 0.03 : 0.002) * step);
      p.mana = Math.min(p.maxMana, p.mana + p.maxMana * (calm ? 0.045 : 0.014) * step);
    }
    // movement
    let mx = this.held.mx, my = this.held.my;
    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }
    if (Math.hypot(mx, my) > 0.06) {
      p.moving = true;
      if (Math.abs(mx) > 0.15) p.dir = mx > 0 ? 1 : -1;
      const speed = cls.moveSpeed;
      p.phase += dt * speed * 0.046;
      const nx = p.x + mx * speed * dt, ny = p.y + my * speed * dt;
      if (!blockedAt(world, nx, p.y, 13)) p.x = nx;
      if (!blockedAt(world, p.x, ny, 13)) p.y = ny;
    } else {
      p.moving = false;
    }
    if (this.held.attack && p.atkCd <= 0 && !this.modal) this.doBasicAttack();
  }

  // ── mob AI ─────────────────────────────────────────────────
  moveMob(m, ux, uy, speed, dt) {
    const r = m.def.bodyR * 0.6, world = this.world;
    m.dir = ux >= 0 ? 1 : -1;
    const nx = m.x + ux * speed * dt, ny = m.y + uy * speed * dt;
    if (!blockedAt(world, nx, m.y, r, { mob: true })) m.x = nx;
    if (!blockedAt(world, m.x, ny, r, { mob: true })) m.y = ny;
    m.phase += dt * speed * 0.075;
  }

  updateMobs(dt) {
    const p = this.player, map = this.map, hub = map.hub;
    const playerSafe = p.dead || Math.hypot(p.x - hub.x, p.y - hub.y) < hub.r * 0.92;
    for (const m of this.mobs) {
      if (m.dead) {
        m.respawnT -= dt;
        if (m.respawnT <= 0) this.respawnMob(m);
        continue;
      }
      if (m.hitFlash > 0) m.hitFlash -= dt;
      if (m.stunT > 0) m.stunT -= dt;
      if (m.slowT > 0) m.slowT -= dt;
      if (m.poisonT > 0) {
        m.poisonT -= dt; m.poisonAcc += dt;
        if (m.poisonAcc >= 0.5) {
          m.poisonAcc -= 0.5;
          const d = Math.max(1, Math.round(m.poisonDps * 0.5));
          m.hp -= d;
          this.addFloater(m.x + rand(-10, 10), m.y - m.def.height * 0.8, `-${d}`, { color: '#8cf07a', size: 12, dur: 0.7 });
          m.aggro = true; m.lastHitT = this.time;
          if (m.hp <= 0) { this.killMob(m); continue; }
        }
      }
      const dx = p.x - m.x, dy = p.y - m.y, dist = Math.hypot(dx, dy) || 0.001;
      if (!m.aggro) {
        m.wanderT -= dt;
        if (m.wanderT <= 0) {
          m.wanderT = rand(2.6, 5.6);
          const a = Math.random() * Math.PI * 2, rr = rand(6, Math.min(30, m.zone.r * 0.3 + 8));
          const wx = m.homeX + Math.cos(a) * rr, wy = m.homeY + Math.sin(a) * rr;
          if (!terrainBlocked(map, wx, wy)) { m.wx = wx; m.wy = wy; }
        }
        const wdx = m.wx - m.x, wdy = m.wy - m.y, wd = Math.hypot(wdx, wdy);
        if (wd > 3 && m.stunT <= 0) this.moveMob(m, wdx / wd, wdy / wd, m.def.speed * 0.32, dt);
        if (!playerSafe && dist < m.def.aggro) {
          m.aggro = true; m.lastHitT = this.time;
          if (m.elite) { this.audio.boss(); this.emit('toast', { text: `${m.def.name} blokuje ci drogę!`, kind: 'boss' }); }
        }
        continue;
      }
      const homeDist = Math.hypot(m.x - m.homeX, m.y - m.homeY);
      if (playerSafe || homeDist > m.def.aggro * 3.2 || (dist > m.def.aggro * 2.1 && this.time - m.lastHitT > 2.5)) {
        m.aggro = false; m.atkT = 0; m.atk = 0; m.hp = m.maxHp; m.poisonT = 0; m.slowT = 0; m.stunT = 0;
        m.wx = m.homeX; m.wy = m.homeY;
        continue;
      }
      if (m.atkT > 0) {
        m.atkT += dt; m.atk = Math.min(1, m.atkT / 0.46);
        if (!m.hitDone && m.atkT >= 0.26) {
          m.hitDone = true;
          if (dist <= m.def.range + 38 && !p.dead) this.hurtPlayer(m.power, m);
        }
        if (m.atkT >= 0.46) { m.atkT = 0; m.atk = 0; m.atkCd = m.def.cd; }
        continue;
      }
      m.atkCd -= dt;
      if (m.stunT > 0) continue;
      const slowMul = m.slowT > 0 ? Math.max(0.25, 1 - m.slowAmt) : 1;
      const reach = m.def.range + 12;
      if (dist > reach) {
        this.moveMob(m, dx / dist, dy / dist, m.def.speed * slowMul, dt);
      } else {
        m.dir = dx >= 0 ? 1 : -1;
        if (m.atkCd <= 0) { m.atkT = 0.001; m.hitDone = false; m.lastHitT = this.time; }
      }
    }
    // soft separation so packs do not stack completely
    const alive = this.mobs.filter(m => !m.dead);
    for (let i = 0; i < alive.length; i++) {
      const a = alive[i];
      for (let j = i + 1; j < alive.length; j++) {
        const b = alive[j];
        const dx = b.x - a.x, dy = b.y - a.y, min = (a.def.bodyR + b.def.bodyR) * 0.72;
        const d2 = dx * dx + dy * dy;
        if (d2 > 0.01 && d2 < min * min) {
          const d = Math.sqrt(d2), push = (min - d) * 0.5;
          const ux = dx / d, uy = dy / d;
          if (!blockedAt(this.world, a.x - ux * push, a.y - uy * push, a.def.bodyR * 0.5)) { a.x -= ux * push; a.y -= uy * push; }
          if (!blockedAt(this.world, b.x + ux * push, b.y + uy * push, b.def.bodyR * 0.5)) { b.x += ux * push; b.y += uy * push; }
        }
      }
    }
  }

  // ── combat ─────────────────────────────────────────────────
  dmgBuff() { return this.player.buffs.some(b => b.id === 'warcry') ? 0.35 : 0; }

  acquireTarget(range) {
    const p = this.player;
    if (this.target && !this.target.dead && this.mobs.includes(this.target) && Math.hypot(this.target.x - p.x, this.target.y - p.y) <= range) return this.target;
    let best = null, bd = range;
    for (const m of this.mobs) {
      if (m.dead) continue;
      const d = Math.hypot(m.x - p.x, m.y - p.y);
      if (d <= bd) { bd = d; best = m; }
    }
    this.target = best;
    return best;
  }

  doBasicAttack(forcedTarget) {
    const p = this.player, cls = CLASSES[p.cls];
    if (!p || p.dead || this.modal) return false;
    p.atkCd = cls.attackCd; p.atkAnim = 0.27;
    const t = forcedTarget || this.acquireTarget(cls.range + 200);
    if (!t || t.dead) {
      p.dir = p.dir || 1;
      if (cls.projectile) { this.audio[cls.projectile === 'fire' ? 'fire' : 'arrow'](); this.spawnProjectile({ kind: cls.projectile, x: p.x + p.dir * 16, y: p.y - 34, dir: p.dir, mult: 1, speed: cls.projSpeed, color: cls.glow }); }
      else { this.audio.swing(); this.addEffect({ kind: 'slash', x: p.x + p.dir * 32, y: p.y - 28, dir: p.dir, radius: 34, dur: 0.22, color: cls.glow }); }
      return false;
    }
    const dx = t.x - p.x, dy = t.y - p.y, dist = Math.hypot(dx, dy) || 1;
    if (dist > cls.range + t.def.bodyR + 18) {
      if (!cls.projectile) { this.audio.swing(); p.dir = dx >= 0 ? 1 : -1; }
      return false;
    }
    p.dir = dx >= 0 ? 1 : -1;
    if (cls.projectile) {
      this.audio[cls.projectile === 'fire' ? 'fire' : 'arrow']();
      this.spawnProjectile({ kind: cls.projectile, x: p.x + p.dir * 16, y: p.y - 34, target: t, mult: 1, speed: cls.projSpeed, color: cls.glow });
    } else {
      this.audio.swing();
      this.addEffect({ kind: 'slash', x: p.x + dx * 0.45, y: p.y - 28 + dy * 0.35, dir: p.dir, radius: 46, dur: 0.24, color: cls.glow });
      this.hitMob(t, { mult: 1 });
      this.refreshQuestReady();
    }
    return true;
  }

  hitMob(mob, opts = {}) {
    if (!mob || mob.dead) return 0;
    const p = this.player, st = p.stats;
    const mult = opts.mult ?? 1;
    let raw = st.atk * mult * rand(0.92, 1.08) * (1 + this.dmgBuff());
    raw *= 1 + clamp((p.level - mob.level) * 0.025, -0.2, 0.15);
    raw *= 1 - mob.defV / (mob.defV + 60);
    let crit = false;
    if (opts.canCrit !== false && Math.random() < st.crit + (opts.critBonus || 0)) { crit = true; raw *= 1.8; }
    const dmg = Math.max(1, Math.round(raw));
    mob.hp -= dmg; mob.hitFlash = 0.16; mob.aggro = true; mob.lastHitT = this.time;
    p.lastCombat = this.time;
    const scale = mob.def.size || 1;
    const top = mob.y - mob.def.height * scale * 0.72;
    this.addFloater(mob.x + rand(-10, 10), top + rand(-4, 6), `${dmg}`, { color: crit ? '#ffe27a' : (opts.color || '#fff3e0'), size: crit ? 19 : 14, crit, dur: 0.8 });
    if (crit) this.audio.crit(); else this.audio.hit();
    if (opts.slow) { mob.slowT = opts.slow.t; mob.slowAmt = opts.slow.amt; }
    if (opts.poison) { mob.poisonT = opts.poison.t; mob.poisonDps = opts.poison.dps || st.atk * 0.3; mob.poisonAcc = 0; }
    if (opts.stun) { mob.stunT = Math.max(mob.stunT, opts.stun); mob.atkT = 0; mob.atk = 0; }
    this.addEffect({ kind: 'spark', x: mob.x, y: mob.y - mob.def.height * scale * 0.42, color: opts.color || '#ffe6b0', dur: 0.22, size: crit ? 1.4 : 1 });
    if (mob.hp <= 0) this.killMob(mob);
    return dmg;
  }

  hurtPlayer(rawAtk, mob) {
    const p = this.player;
    if (p.dead) return;
    if (p.adminGod) {
      if (Math.random() < 0.4) this.addFloater(p.x + rand(-8, 8), p.y - 78, 'Odporność', { color: '#8fd0ff', size: 12, dur: 0.6 });
      return;
    }
    const dmg = Math.max(1, Math.round(rawAtk * rand(0.9, 1.08) * (1 - p.stats.def / (p.stats.def + 70))));
    p.hp -= dmg; p.hurtT = 0.28; p.lastCombat = this.time;
    this.addFloater(p.x + rand(-8, 8), p.y - 78, `-${dmg}`, { color: '#ff8a7a', size: 14, dur: 0.8 });
    this.camera.shake = Math.max(this.camera.shake, mob && mob.elite ? 9 : 5);
    this.audio.hurt();
    if (p.hp <= 0) { p.hp = 0; this.playerDies(mob); }
  }

  playerDies() {
    const p = this.player;
    p.dead = true; p.deaths++; p.atkAnim = 0; p.held = null;
    this.held.attack = false;
    this.deathLost = Math.floor(p.gold * 0.05);
    p.gold -= this.deathLost;
    this.target = null;
    this.audio.death();
    this.emit('death', { lost: this.deathLost });
  }

  respawn() {
    const p = this.player, sp = this.map.spawn;
    p.dead = false; p.hp = p.maxHp; p.mana = p.maxMana; p.buffs = []; p.cooldowns = {}; p.lastCombat = -99;
    p.atkCd = 0; p.atkAnim = 0;
    this.enterMap(this.mapId, { x: sp.x, y: sp.y, silent: true });
    p.x = sp.x; p.y = sp.y;
    this.camera.x = sp.x; this.camera.y = sp.y;
    this.emit('toast', { text: 'Odrodzono się w obozie. Powodzenia!', kind: 'info' });
    this.emit('respawned');
  }

  killMob(mob) {
    if (mob.dead) return;
    const p = this.player, scale = mob.def.size || 1;
    mob.dead = true; mob.hp = 0; mob.aggro = false; mob.atkT = 0; mob.atk = 0;
    mob.respawnT = mob.elite ? rand(45, 65) : rand(13, 20);
    p.kills++;
    if (this.target === mob) this.target = null;
    const top = mob.y - mob.def.height * scale * 0.55;
    this.addFloater(mob.x, top - 18, `+${mob.xp} XP`, { color: '#ffd76a', size: 13, dur: 1.1, vy: -32 });
    this.gainXp(mob.xp);
    this.addPickup({ kind: 'gold', amount: mob.gold, x: mob.x + rand(-8, 8), y: mob.y + rand(-4, 4) });
    const drops = mob.def.drops || [];
    for (const item of drops) {
      const chance = mob.elite ? 1 : 0.62;
      if (Math.random() < chance) this.addPickup({ kind: 'item', itemId: item, x: mob.x + rand(-16, 16), y: mob.y + rand(-6, 10) });
      if (mob.elite) this.addPickup({ kind: 'item', itemId: item, x: mob.x + rand(-22, 22), y: mob.y + rand(0, 14) });
    }
    if (Math.random() < (mob.elite ? 1 : 0.09)) {
      this.addPickup({ kind: 'item', itemId: Math.random() < 0.65 ? 'potion_hp' : 'potion_mp', x: mob.x + rand(-14, 14), y: mob.y + rand(-6, 8) });
    }
    // Random equipment loot with rolled stats (elites always drop one).
    if (Math.random() < (mob.elite ? 1 : 0.14)) {
      const baseId = randomGearBaseId(mob.level || 1, p.cls);
      const inst = baseId ? createGearInstance(baseId) : null;
      if (inst) this.addPickup({ kind: 'gear', gear: inst, x: mob.x + rand(-18, 18), y: mob.y + rand(-6, 12) });
    }
    this.burst(mob.x, mob.y - mob.def.height * scale * 0.35, mob.elite ? '#ffd76a' : '#ffb27a', mob.elite ? 28 : 10, { speed: mob.elite ? 200 : 115 });
    if (mob.elite) this.audio.boss();
    this.updateQuestKills(mob.def.id);
    this.refreshQuestReady();
    this.emit('kill', { mob });
  }

  // ── abilities ──────────────────────────────────────────────
  castAbility(idx) {
    const p = this.player, cls = CLASSES[p.cls];
    if (!p || p.dead || this.modal) return false;
    const a = cls.abilities[idx];
    if (!a) return false;
    if (p.level < a.lvl) { this.emit('toast', { text: `${a.name} odblokujesz na poziomie ${a.lvl}`, kind: 'warn' }); this.audio.error(); return false; }
    if ((p.cooldowns[a.id] || 0) > 0) return false;
    if (p.mana < a.mana) { this.emit('toast', { text: 'Za mało many!', kind: 'warn' }); this.audio.error(); return false; }
    const needsTarget = ['dash', 'poison', 'proj_aoe', 'ice', 'aoe_target', 'multi'].includes(a.kind);
    let t = null;
    if (needsTarget) {
      t = this.acquireTarget(a.kind === 'dash' ? 380 : cls.range + 300);
      if (!t) { this.emit('toast', { text: 'Brak celu w zasięgu', kind: 'warn' }); this.audio.error(); return false; }
      p.dir = t.x >= p.x ? 1 : -1;
    }
    p.mana -= a.mana; p.cooldowns[a.id] = a.cd; p.lastCombat = this.time; p.atkAnim = 0.3;
    switch (a.kind) {
      case 'aoe_self': {
        this.audio.whoosh(); this.audio.swing();
        this.addEffect({ kind: 'ring', x: p.x, y: p.y - 8, r0: 18, r1: a.radius, dur: 0.45, color: cls.glow, lw: 8 });
        this.addEffect({ kind: 'slashRing', x: p.x, y: p.y - 22, radius: a.radius, dur: 0.34, color: cls.glow });
        this.camera.shake = Math.max(this.camera.shake, 5);
        for (const m of this.mobs) {
          if (!m.dead && Math.hypot(m.x - p.x, m.y - p.y) <= a.radius + m.def.bodyR) this.hitMob(m, { mult: a.mult, color: '#ffd08a' });
        }
        this.refreshQuestReady();
        break;
      }
      case 'warcry': {
        this.audio.heal(); this.audio.whoosh();
        p.buffs.push({ id: 'warcry', t: 8 });
        const heal = Math.round(p.maxHp * 0.2);
        p.hp = Math.min(p.maxHp, p.hp + heal);
        this.addFloater(p.x, p.y - 84, `+${heal}`, { color: '#8df0a2', size: 16, dur: 1 });
        this.addEffect({ kind: 'ring', x: p.x, y: p.y - 6, r0: 16, r1: 125, dur: 0.6, color: '#ffb36b', lw: 6 });
        this.burst(p.x, p.y - 36, '#ffcf7a', 18, { speed: 130, up: 70 });
        break;
      }
      case 'dash': {
        this.audio.whoosh();
        const ang = t ? Math.atan2(t.y - p.y, t.x - p.x) : (p.dir > 0 ? 0 : Math.PI);
        const dist = Math.min(a.dist, t ? Math.max(48, Math.hypot(t.x - p.x, t.y - p.y) - 26) : a.dist);
        const sx = p.x, sy = p.y; let cx = sx, cy = sy;
        const steps = Math.ceil(dist / 12);
        for (let i = 0; i < steps; i++) {
          const nx = cx + Math.cos(ang) * 12, ny = cy + Math.sin(ang) * 12;
          if (blockedAt(this.world, nx, ny, 13)) break;
          cx = nx; cy = ny;
          if (i % 3 === 0) this.addEffect({ kind: 'ghost', x: cx, y: cy, dir: p.dir, phase: p.phase + i * 0.4, dur: 0.32, cls: p.cls, atk: 0.55 });
        }
        p.x = cx; p.y = cy;
        for (const m of this.mobs) {
          if (m.dead) continue;
          if (distToSegment(m.x, m.y, sx, sy, cx, cy) <= 48 + m.def.bodyR) this.hitMob(m, { mult: a.mult, stun: 1.2, color: '#ffd08a' });
        }
        this.addEffect({ kind: 'ring', x: cx, y: cy - 6, r0: 12, r1: 82, dur: 0.35, color: cls.glow, lw: 5 });
        this.burst(cx, cy - 26, '#ffd08a', 12, { speed: 160 });
        this.camera.shake = Math.max(this.camera.shake, 6);
        this.refreshQuestReady();
        break;
      }
      case 'multi': {
        this.audio.arrow();
        for (let i = -1; i <= 1; i++) {
          this.spawnProjectile({ kind: 'volley', x: p.x + p.dir * 16, y: p.y - 34, target: t, mult: a.mult, speed: 800, color: '#c7ffda', angle: i * 0.17, critBonus: 0.05 });
        }
        break;
      }
      case 'poison': {
        this.audio.arrow();
        this.spawnProjectile({ kind: 'poison', x: p.x + p.dir * 16, y: p.y - 34, target: t, mult: a.mult, speed: 720, color: '#8dff9d', poison: { t: 5, dps: p.stats.atk * 0.36 } });
        break;
      }
      case 'proj_aoe': {
        this.audio.fire();
        this.spawnProjectile({ kind: 'fireball', x: p.x + p.dir * 16, y: p.y - 34, target: t, mult: a.mult, speed: 640, color: '#ff9a4a', aoe: a.radius });
        break;
      }
      case 'ice': {
        this.audio.ice();
        this.spawnProjectile({ kind: 'icelance', x: p.x + p.dir * 16, y: p.y - 34, target: t, mult: a.mult, speed: 920, color: '#9fe8ff', slow: { t: 3, amt: 0.45 } });
        break;
      }
      case 'aoe_target': {
        this.audio.whoosh();
        const color = a.id === 'rain' ? '#8dffb5' : '#b9a4ff';
        this.spawnAoe({ kind: a.id, x: t.x, y: t.y, radius: a.radius, delay: 0.55, mult: a.mult, color });
        break;
      }
    }
    this.emit('cast', { ability: a });
    return true;
  }

  // ── projectiles, aoes, effects ─────────────────────────────
  spawnProjectile(o) {
    const t = o.target || null;
    const dir = o.dir || 1;
    const tx = t ? t.x : o.x + dir * 320;
    const ty = t ? t.y - t.def.height * (t.def.size || 1) * 0.3 : o.y;
    const ang = Math.atan2(ty - o.y, tx - o.x) + (o.angle || 0);
    const sp = o.speed || 700;
    const pr = {
      kind: o.kind, x: o.x, y: o.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, speed: sp, angle: ang,
      target: t, mult: o.mult || 1, critBonus: o.critBonus || 0, life: 1.7, travelled: 0,
      color: o.color || '#ffe6b0', aoe: o.aoe || 0, slow: o.slow || null, poison: o.poison || null,
    };
    this.projectiles.push(pr);
    return pr;
  }

  spawnAoe(o) {
    this.aoe.push({ ...o, t: 0, hit: false });
  }

  updateProjectiles(dt) {
    const W = this.map.size[0], H = this.map.size[1];
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.life -= dt;
      const t = pr.target;
      const homing = pr.kind !== 'volley';
      if (homing && t && !t.dead) {
        const ty = t.y - t.def.height * (t.def.size || 1) * 0.3;
        const dx = t.x - pr.x, dy = ty - pr.y, d = Math.hypot(dx, dy) || 1;
        const want = Math.atan2(dy, dx), cur = Math.atan2(pr.vy, pr.vx);
        let diff = want - cur;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const na = cur + clamp(diff, -10 * dt, 10 * dt);
        pr.vx = Math.cos(na) * pr.speed; pr.vy = Math.sin(na) * pr.speed; pr.angle = na;
        if (d < t.def.bodyR * 0.9 + 15) { this.projectileHit(pr, t); this.projectiles.splice(i, 1); continue; }
      }
      pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.travelled += pr.speed * dt;
      if (!homing || !t || t.dead) {
        let touched = null;
        for (const m of this.mobs) {
          if (m.dead) continue;
          const my = m.y - m.def.height * (m.def.size || 1) * 0.28;
          if (Math.hypot(m.x - pr.x, my - pr.y) < m.def.bodyR + 12) { touched = m; break; }
        }
        if (touched) { this.projectileHit(pr, touched); this.projectiles.splice(i, 1); continue; }
      }
      if (pr.life <= 0 || pr.travelled > 900 || pr.x < 20 || pr.y < 20 || pr.x > W - 20 || pr.y > H - 20) this.projectiles.splice(i, 1);
    }
  }

  projectileHit(pr, mob) {
    const scale = mob.def.size || 1;
    const x = mob.x, y = mob.y - mob.def.height * scale * 0.42;
    if (pr.aoe) {
      this.audio.fire();
      this.addEffect({ kind: 'blast', x, y: mob.y - 18, radius: pr.aoe, dur: 0.38, color: pr.color });
      this.burst(x, y, pr.color, 16, { speed: 190 });
      this.camera.shake = Math.max(this.camera.shake, 5);
      for (const m of this.mobs) {
        if (m.dead) continue;
        if (Math.hypot(m.x - mob.x, m.y - mob.y) <= pr.aoe + m.def.bodyR * 0.5) {
          this.hitMob(m, { mult: m === mob ? pr.mult : pr.mult * 0.8, color: '#ffd08a' });
        }
      }
    } else {
      this.hitMob(mob, { mult: pr.mult, slow: pr.slow, poison: pr.poison, critBonus: pr.critBonus, color: pr.kind === 'icelance' ? '#c7f0ff' : pr.kind === 'poison' ? '#b6ffc2' : undefined });
      if (pr.kind === 'fire') this.burst(x, y, '#ffb86b', 6, { speed: 90 });
      else if (pr.kind === 'icelance') this.burst(x, y, '#bff0ff', 8, { speed: 110 });
      else if (pr.kind === 'poison') this.burst(x, y, '#8dff9d', 8, { speed: 90 });
    }
    this.refreshQuestReady();
  }

  updateAoe(dt) {
    for (let i = this.aoe.length - 1; i >= 0; i--) {
      const z = this.aoe[i];
      z.t += dt;
      if (!z.hit && z.t >= z.delay) {
        z.hit = true;
        if (z.kind === 'rain') this.audio.arrow(); else this.audio.ice();
        this.audio.whoosh();
        this.addEffect({ kind: 'blast', x: z.x, y: z.y - 16, radius: z.radius, dur: 0.42, color: z.color });
        this.addEffect({ kind: 'ring', x: z.x, y: z.y - 6, r0: 20, r1: z.radius + 8, dur: 0.45, color: z.color, lw: 6 });
        this.burst(z.x, z.y - 24, z.color, 26, { speed: 230, up: 80 });
        this.camera.shake = Math.max(this.camera.shake, 7);
        for (const m of this.mobs) {
          if (m.dead) continue;
          if (Math.hypot(m.x - z.x, m.y - z.y) <= z.radius + m.def.bodyR * 0.6) this.hitMob(m, { mult: z.mult, color: '#ffe9b8' });
        }
        this.refreshQuestReady();
      }
      if (z.t >= z.delay + 0.4) this.aoe.splice(i, 1);
    }
  }

  addEffect(e) { this.effects.push({ t: 0, ...e }); }

  addFloater(x, y, text, o = {}) {
    this.floaters.push({ x, y, text, color: o.color || '#fff', size: o.size || 14, crit: !!o.crit, dur: o.dur || 0.9, vy: o.vy || -42, t: 0 });
  }

  burst(x, y, color, count, o = {}) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, sp = rand(30, o.speed || 130);
      this.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.6 - (o.up || 0) * Math.random(), life: rand(0.35, 0.85), max: 0.85, size: rand(1.6, 3.8), color, drag: 2.4 });
    }
  }

  updateEffects(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i]; e.t += dt;
      if (e.t >= e.dur) this.effects.splice(i, 1);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const q = this.particles[i];
      q.life -= dt;
      if (q.life <= 0) { this.particles.splice(i, 1); continue; }
      q.x += q.vx * dt; q.y += q.vy * dt;
      q.vx *= 1 - q.drag * dt; q.vy *= 1 - q.drag * dt; q.vy += 46 * dt;
    }
  }

  updateFloaters(dt) {
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i]; f.t += dt; f.y += f.vy * dt; f.vy *= 1 - 1.6 * dt;
      if (f.t >= f.dur) this.floaters.splice(i, 1);
    }
  }

  // ── loot & progression ─────────────────────────────────────
  addPickup(o) {
    this.pickups.push({ ...o, t: 0, delay: 0.4, vx: rand(-55, 55), vy: rand(-95, -35), z: 0, vz: rand(125, 170) });
  }

  updatePickups(dt) {
    const p = this.player;
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const k = this.pickups[i];
      k.t += dt;
      if (k.t < k.delay) {
        k.x += k.vx * dt; k.y += k.vy * dt; k.z += k.vz * dt; k.vz -= 420 * dt;
        if (k.z < 0) { k.z = 0; k.vz = -k.vz * 0.32; k.vx *= 0.5; k.vy *= 0.5; }
        continue;
      }
      if (p.dead) { if (k.t > 30) this.pickups.splice(i, 1); continue; }
      const tx = p.x, ty = p.y - 24, dx = tx - k.x, dy = ty - (k.y - k.z), d = Math.hypot(dx, dy) || 1;
      const sp = Math.min(620, 200 + (k.t - k.delay) * 520);
      if (d < sp * dt + 16) { this.collectPickup(k); this.pickups.splice(i, 1); continue; }
      k.x += dx / d * sp * dt; k.y += dy / d * sp * dt;
      if (k.t > 30) this.pickups.splice(i, 1);
    }
  }

  collectPickup(k) {
    const p = this.player;
    if (k.kind === 'gold') {
      p.gold += k.amount; this.audio.coin();
      this.addFloater(p.x + rand(-10, 10), p.y - 64, `+${k.amount} zł`, { color: '#ffd76a', size: 13, dur: 0.9 });
    } else if (k.kind === 'gear' && k.gear) {
      const inst = normalizeGearInstance(k.gear);
      if (inst) {
        if (p.owned.some(o => o.uid === inst.uid)) inst.uid = `${inst.baseId}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
        p.owned.push(inst);
        const rar = RARITY[inst.rarity] || RARITY.common;
        this.addFloater(p.x, p.y - 76, `+ ${inst.name}`, { color: rar.color, size: 13, dur: 1.3 });
        this.emit('toast', { text: `Znaleziono: ${inst.name} (${rar.label})`, kind: 'loot' });
        if (!p.gear[inst.slot] && p.level >= (inst.req || 1) && (!inst.cls || inst.cls === p.cls)) {
          p.gear[inst.slot] = inst;
          this.recomputeStats(true);
        }
        this.audio.pickup();
      }
    } else {
      const it = k.itemId;
      if (POTIONS[it]) {
        p.potions[it] = (p.potions[it] || 0) + 1;
        this.addFloater(p.x, p.y - 72, `+ ${POTIONS[it].name}`, { color: '#ffb0b8', size: 12, dur: 1.1 });
      } else if (QUEST_ITEMS[it]) {
        p.questItems[it] = (p.questItems[it] || 0) + 1;
        this.addFloater(p.x, p.y - 72, `+ ${QUEST_ITEMS[it].name}`, { color: '#ffe08a', size: 12, dur: 1.1 });
        this.emit('toast', { text: `Zdobyto: ${QUEST_ITEMS[it].name}`, kind: 'loot' });
      }
      this.audio.pickup();
      this.refreshQuestReady();
    }
    this.emit('dirty');
  }

  gainXp(amount) {
    const p = this.player;
    if (!amount || p.level >= MAX_LEVEL) return;
    p.xp += amount;
    let leveled = false;
    while (p.level < MAX_LEVEL && p.xp >= xpNeeded(p.level)) {
      p.xp -= xpNeeded(p.level); p.level++; leveled = true;
    }
    if (p.level >= MAX_LEVEL) p.xp = 0;
    if (leveled) {
      this.recomputeStats(true);
      p.hp = p.maxHp; p.mana = p.maxMana;
      this.audio.levelup();
      const unlocked = CLASSES[p.cls].abilities.filter(a => a.lvl === p.level);
      this.emit('levelup', { level: p.level, unlocked });
      this.addEffect({ kind: 'levelup', x: p.x, y: p.y, dur: 1.3, color: CLASSES[p.cls].glow });
      this.burst(p.x, p.y - 30, '#ffe08a', 26, { speed: 150, up: 160 });
      this.emit('dirty');
    }
    this.refreshQuestReady();
  }

  usePotion(kind = 'hp', specificId = null) {
    const p = this.player;
    if (!p || p.dead || this.modal) return false;
    if (p.potionCd > 0) return false;
    const has = (id) => (p.potions[id] || 0) > 0;
    let id = specificId;
    if (!id) {
      if (kind === 'mp') id = has('potion_mp') ? 'potion_mp' : has('potion_mp2') ? 'potion_mp2' : null;
      else if (p.hp < p.maxHp * 0.55 && has('potion_hp2')) id = 'potion_hp2';
      else id = has('potion_hp') ? 'potion_hp' : has('potion_hp2') ? 'potion_hp2' : null;
    }
    if (!id || !POTIONS[id] || !has(id)) { this.emit('toast', { text: 'Brak mikstur w torbie', kind: 'warn' }); this.audio.error(); return false; }
    const pot = POTIONS[id];
    if (pot.kind === 'hp') {
      if (p.hp >= p.maxHp) { this.emit('toast', { text: 'Zdrowie jest pełne', kind: 'info' }); return false; }
      const heal = Math.round(p.maxHp * pot.pct);
      p.hp = Math.min(p.maxHp, p.hp + heal);
      this.addFloater(p.x, p.y - 82, `+${heal}`, { color: '#8df0a2', size: 16, dur: 1 });
    } else {
      if (p.mana >= p.maxMana) { this.emit('toast', { text: 'Mana jest pełna', kind: 'info' }); return false; }
      const gain = Math.round(p.maxMana * pot.pct);
      p.mana = Math.min(p.maxMana, p.mana + gain);
      this.addFloater(p.x, p.y - 82, `+${gain} MP`, { color: '#8fd0ff', size: 15, dur: 1 });
    }
    p.potions[id]--; p.potionCd = POTION_CD;
    this.audio.heal();
    this.addEffect({ kind: 'ring', x: p.x, y: p.y - 4, r0: 10, r1: 62, dur: 0.4, color: pot.kind === 'hp' ? '#ff8f9d' : '#7fc8ff', lw: 4 });
    this.burst(p.x, p.y - 34, pot.kind === 'hp' ? '#ff8f9d' : '#7fc8ff', 10, { speed: 80, up: 60 });
    this.emit('dirty');
    return true;
  }

  equipGear(uid) {
    const p = this.player;
    const g = p.owned.find(it => it.uid === uid || it.id === uid);
    if (!g) return false;
    if (g.cls && g.cls !== p.cls) { this.emit('toast', { text: 'Ten przedmiot jest dla innej klasy', kind: 'warn' }); this.audio.error(); return false; }
    if (p.level < (g.req || 1)) { this.emit('toast', { text: `Wymagany poziom ${g.req}`, kind: 'warn' }); this.audio.error(); return false; }
    p.gear[g.slot] = g;
    this.recomputeStats(true);
    this.audio.pickup();
    this.emit('toast', { text: `Założono: ${g.name}`, kind: 'info' });
    this.emit('dirty');
    return true;
  }

  // ── quests ─────────────────────────────────────────────────
  questProgress(qid) {
    const p = this.player, q = QUESTS[qid];
    if (!p || !q) return { status: 'locked', goals: [] };
    const st = p.quests[qid];
    const goals = q.objectives.map((o, i) => {
      let cur = 0;
      if (o.type === 'kill') cur = st?.prog?.[o.mob] || 0;
      else if (o.type === 'collect') cur = p.questItems[o.item] || 0;
      else if (o.type === 'visit') cur = (p.visited[o.map] || st?.prog?.['visit_' + o.map]) ? 1 : 0;
      cur = Math.min(cur, o.count);
      return { ...o, idx: i, cur, done: cur >= o.count };
    });
    const prereqsOk = (q.prerequisites || []).every(id => p.quests[id]?.status === 'done');
    let status = 'available';
    if (!prereqsOk) status = 'locked';
    else if (!st) status = 'available';
    else if (st.status === 'done') status = 'done';
    else status = goals.every(g => g.done) ? 'ready' : 'active';
    return { q, status, goals, st };
  }

  questsForNpc(npcId) {
    return Object.values(QUESTS)
      .filter(q => q.giver === npcId)
      .map(q => ({ ...this.questProgress(q.id), id: q.id }));
  }

  activeQuests() {
    return Object.keys(this.player.quests)
      .filter(id => this.player.quests[id].status !== 'done')
      .map(id => ({ ...this.questProgress(id), id }));
  }

  completedCount() {
    return Object.values(this.player.quests).filter(s => s.status === 'done').length;
  }

  acceptQuest(qid) {
    const p = this.player, q = QUESTS[qid];
    if (!p || !q) return false;
    const cur = this.questProgress(qid);
    if (cur.status !== 'available') return false;
    p.quests[qid] = { status: 'active', prog: {} };
    this.audio.accept();
    this.emit('toast', { text: `Przyjęto zadanie: ${q.title}`, kind: 'quest' });
    this.refreshQuestReady();
    this.emit('dirty');
    return true;
  }

  updateQuestKills(mobId) {
    const p = this.player;
    if (!p) return;
    for (const [qid, st] of Object.entries(p.quests)) {
      if (st.status === 'done') continue;
      const q = QUESTS[qid];
      if (!q) continue;
      let changed = false;
      for (const o of q.objectives) {
        if (o.type === 'kill' && o.mob === mobId) {
          st.prog = st.prog || {};
          const before = st.prog[mobId] || 0;
          st.prog[mobId] = Math.min(o.count, before + 1);
          if (st.prog[mobId] > before) changed = true;
        }
      }
      if (changed) this.emit('questProgress', { quest: q, mobId });
    }
  }

  checkVisitQuests(mapId) {
    const p = this.player;
    if (!p) return;
    for (const [qid, st] of Object.entries(p.quests)) {
      if (st.status === 'done') continue;
      const q = QUESTS[qid];
      if (q?.objectives.some(o => o.type === 'visit' && o.map === mapId)) {
        st.prog = st.prog || {};
        st.prog['visit_' + mapId] = 1;
      }
    }
  }

  refreshQuestReady() {
    const p = this.player;
    if (!p) return;
    for (const qid of Object.keys(p.quests)) {
      const st = p.quests[qid];
      if (st.status !== 'active') continue;
      const pr = this.questProgress(qid);
      if (pr.goals.length && pr.goals.every(g => g.done)) {
        st.status = 'ready';
        const q = QUESTS[qid];
        this.audio.quest();
        this.emit('toast', { text: `Zadanie gotowe do oddania: ${q.title}`, kind: 'quest' });
      }
    }
  }

  turnInQuest(qid) {
    const p = this.player, q = QUESTS[qid];
    if (!p || !q) return false;
    const pr = this.questProgress(qid);
    if (pr.status !== 'ready') return false;
    for (const o of q.objectives) {
      if (o.type === 'collect') p.questItems[o.item] = Math.max(0, (p.questItems[o.item] || 0) - o.count);
    }
    p.quests[qid].status = 'done';
    const rw = q.rewards || {};
    this.audio.quest();
    if (rw.xp) { this.gainXp(rw.xp); this.addFloater(p.x, p.y - 92, `+${rw.xp} XP`, { color: '#ffd76a', size: 17, dur: 1.4 }); }
    if (rw.gold) { p.gold += rw.gold; this.addFloater(p.x, p.y - 112, `+${rw.gold} zł`, { color: '#ffd76a', size: 15, dur: 1.4 }); }
    for (const it of rw.items || []) {
      if (POTIONS[it.id]) p.potions[it.id] = (p.potions[it.id] || 0) + it.count;
    }
    if (rw.gear && GEAR[rw.gear]) {
      const inst = createGearInstance(rw.gear);
      if (inst) {
        p.owned.push(inst);
        const rar = RARITY[inst.rarity] || RARITY.common;
        this.emit('toast', { text: `Nagroda: ${inst.name} (${rar.label}) — w plecaku`, kind: 'loot' });
        if (!p.gear[inst.slot] && p.level >= (inst.req || 1) && (!inst.cls || inst.cls === p.cls)) {
          p.gear[inst.slot] = inst;
          this.recomputeStats(true);
        }
      }
    }
    if (rw.title) { p.title = rw.title; this.emit('toast', { text: `Nowy tytuł: ${rw.title}`, kind: 'quest' }); }
    this.addEffect({ kind: 'ring', x: p.x, y: p.y - 6, r0: 14, r1: 90, dur: 0.6, color: '#ffd76a', lw: 5 });
    this.burst(p.x, p.y - 36, '#ffd76a', 22, { speed: 130, up: 110 });
    this.emit('questComplete', { quest: q });
    this.refreshQuestReady();
    this.emit('dirty');
    return true;
  }

  // ── shop ───────────────────────────────────────────────────
  shopForNpc(npc) {
    if (!npc || npc.role !== 'merchant') return [];
    const p = this.player;
    this.shopOffers = this.shopOffers || {};
    const cacheKey = `${npc.id}:${p.cls}`;
    if (!this.shopOffers[cacheKey]) {
      const tokens = SHOP_STOCK[npc.shopTier] || [];
      this.shopOffers[cacheKey] = tokens.map(token => {
        const item = resolveShopItem(token, p.cls);
        if (!item) return null;
        const isPotion = !!POTIONS[item.id];
        if (isPotion) {
          return {
            token, id: item.id, isPotion: true, gearId: null, gear: null,
            name: item.name, price: item.price, rarity: item.rarity,
            desc: item.desc || '', stats: null,
            icon: item.icon || (item.kind === 'hp' ? 'potionHp' : 'potionMp'),
            req: item.req || 1, kind: item.kind,
          };
        }
        // Gear offers are rolled instances so every shop visit has random stats.
        const gear = createGearInstance(item.id);
        if (!gear) return null;
        return {
          token, id: gear.baseId, isPotion: false, gearId: gear.baseId, gear,
          name: gear.name, price: item.price, rarity: gear.rarity,
          desc: gear.flavor || '', stats: gear.stats,
          icon: gear.icon, req: gear.req, kind: undefined,
        };
      }).filter(Boolean);
    }
    return this.shopOffers[cacheKey];
  }

  buyItem(npc, entry) {
    const p = this.player;
    if (!p || !entry) return { ok: false, msg: 'Brak towaru.' };
    if (p.gold < entry.price) { this.audio.error(); return { ok: false, msg: 'Za mało złota!' }; }
    if (entry.gearId && p.level < (entry.req || 1)) { this.audio.error(); return { ok: false, msg: `Wymagany poziom ${entry.req}` }; }
    if (entry.gearId && p.owned.some(it => it.baseId === entry.gearId)) { this.audio.error(); return { ok: false, msg: 'Masz już ten przedmiot.' }; }
    p.gold -= entry.price;
    if (entry.isPotion) {
      p.potions[entry.id] = (p.potions[entry.id] || 0) + 1;
      this.audio.coin();
      return { ok: true, msg: `Kupiono: ${entry.name}` };
    }
    const g = normalizeGearInstance(entry.gear) || createGearInstance(entry.gearId);
    if (!g) { p.gold += entry.price; return { ok: false, msg: 'Brak towaru.' }; }
    p.owned.push(g);
    this.audio.pickup();
    // auto-equip if slot empty
    if (!p.gear[g.slot] && p.level >= (g.req || 1) && (!g.cls || g.cls === p.cls)) {
      p.gear[g.slot] = g;
      this.recomputeStats(true);
    }
    this.emit('dirty');
    return { ok: true, msg: `Kupiono: ${g.name} — założono lub dodano do plecaka.` };
  }

  // ── admin (postać o imieniu Kuba) ──────────────────────────
  isAdmin() {
    const name = (this.player?.name || '').trim().toLowerCase();
    return name === 'kuba';
  }

  adminAddGold(amount) {
    const p = this.player;
    if (!this.isAdmin() || !p) return 0;
    const add = Math.max(0, Math.round(Number(amount) || 0));
    p.gold += add;
    this.audio.coin();
    this.emit('dirty');
    return p.gold;
  }

  adminAddXp(amount) {
    const p = this.player;
    if (!this.isAdmin() || !p) return 0;
    const add = Math.max(0, Math.round(Number(amount) || 0));
    if (p.level >= MAX_LEVEL) return 0;
    this.gainXp(add);
    this.emit('dirty');
    return add;
  }

  adminSetLevel(level) {
    const p = this.player;
    if (!this.isAdmin() || !p) return null;
    const lvl = clamp(Math.round(Number(level) || 1), 1, MAX_LEVEL);
    p.level = lvl; p.xp = 0;
    this.recomputeStats(true);
    p.hp = p.maxHp; p.mana = p.maxMana;
    this.refreshQuestReady();
    this.audio.levelup();
    const unlocked = CLASSES[p.cls].abilities.filter(a => a.lvl === lvl);
    this.emit('levelup', { level: lvl, unlocked });
    this.emit('dirty');
    return lvl;
  }

  adminHeal() {
    const p = this.player;
    if (!this.isAdmin() || !p) return false;
    p.hp = p.maxHp; p.mana = p.maxMana; p.hurtT = 0; p.lastCombat = -99;
    this.audio.heal();
    this.emit('dirty');
    return true;
  }

  adminToggleGod() {
    const p = this.player;
    if (!this.isAdmin() || !p) return false;
    p.adminGod = !p.adminGod;
    this.audio.click();
    this.emit('dirty');
    return !!p.adminGod;
  }

  adminGivePotions(big = false) {
    const p = this.player;
    if (!this.isAdmin() || !p) return false;
    if (big) {
      p.potions.potion_hp2 = (p.potions.potion_hp2 || 0) + 5;
      p.potions.potion_mp2 = (p.potions.potion_mp2 || 0) + 5;
    } else {
      p.potions.potion_hp = (p.potions.potion_hp || 0) + 10;
      p.potions.potion_mp = (p.potions.potion_mp || 0) + 10;
    }
    this.audio.pickup();
    this.emit('dirty');
    return true;
  }

  adminGrantAllGear() {
    const p = this.player;
    if (!this.isAdmin() || !p) return 0;
    let added = 0;
    for (const id of Object.keys(GEAR)) {
      if (p.owned.some(it => it.baseId === id)) continue;
      const inst = createGearInstance(id);
      if (inst) { p.owned.push(inst); added++; }
    }
    this.audio.pickup();
    this.emit('dirty');
    return added;
  }

  adminEquipBest() {
    const p = this.player;
    if (!this.isAdmin() || !p) return false;
    this.adminGrantAllGear();
    const rank = (r) => Math.max(0, RARITY_ORDER.indexOf(r));
    for (const slot of GEAR_SLOTS) {
      const best = p.owned
        .filter(it => it.slot === slot && (!it.cls || it.cls === p.cls))
        .sort((a, b) => (gearPower(b) - gearPower(a)) || (rank(b.rarity) - rank(a.rarity)) || ((b.req || 1) - (a.req || 1)))[0];
      if (best) p.gear[slot] = best;
    }
    this.recomputeStats(true);
    p.hp = Math.min(p.maxHp, p.hp);
    p.mana = Math.min(p.maxMana, p.mana);
    this.audio.pickup();
    this.emit('toast', { text: 'Administrator: założono najlepszy ekwipunek.', kind: 'loot' });
    this.emit('dirty');
    return true;
  }

  adminAcceptAvailableQuests() {
    const p = this.player;
    if (!this.isAdmin() || !p) return 0;
    let n = 0;
    for (const qid of Object.keys(QUESTS)) {
      if (this.questProgress(qid).status === 'available' && this.acceptQuest(qid)) n++;
    }
    return n;
  }

  adminCompleteActiveQuests() {
    const p = this.player;
    if (!this.isAdmin() || !p) return 0;
    let n = 0;
    for (const [qid, st] of Object.entries(p.quests)) {
      if (!st || st.status === 'done') continue;
      const q = QUESTS[qid];
      if (!q) continue;
      st.prog = st.prog || {};
      for (const o of q.objectives) {
        if (o.type === 'kill') st.prog[o.mob] = Math.max(st.prog[o.mob] || 0, o.count);
        else if (o.type === 'collect') p.questItems[o.item] = Math.max(p.questItems[o.item] || 0, o.count);
        else if (o.type === 'visit') { p.visited[o.map] = true; st.prog['visit_' + o.map] = 1; }
      }
      n++;
    }
    this.refreshQuestReady();
    this.emit('dirty');
    return n;
  }

  adminKillAll() {
    if (!this.isAdmin() || !this.player) return 0;
    let n = 0;
    for (const m of [...this.mobs]) {
      if (!m.dead) { this.killMob(m); n++; }
    }
    this.emit('dirty');
    return n;
  }

  adminTeleport(mapId) {
    const p = this.player;
    if (!this.isAdmin() || !p) return { ok: false, msg: 'Brak uprawnień.' };
    const map = MAPS[mapId];
    if (!map) return { ok: false, msg: 'Nieznana kraina.' };
    this.audio.travel();
    p.dead = false; p.hp = Math.max(1, p.hp);
    const sp = map.spawn;
    p.x = sp.x; p.y = sp.y;
    this.enterMap(mapId);
    this.camera.x = sp.x; this.camera.y = sp.y;
    this.emit('dirty');
    return { ok: true };
  }

  // ── travel ─────────────────────────────────────────────────
  travelOptions() {
    const p = this.player;
    return MAP_ORDER.map(id => {
      const m = MAPS[id];
      const unlock = UNLOCK_LEVEL[id] ?? 0;
      const visited = !!p.visited[id];
      return { id, map: m, unlock, unlocked: p.level >= unlock, visited, current: id === this.mapId };
    });
  }

  travelTo(mapId) {
    const p = this.player;
    if (!p || !MAPS[mapId]) return { ok: false, msg: 'Nieznana kraina.' };
    if (mapId === this.mapId) return { ok: false, msg: 'Już tu jesteś.' };
    const unlock = UNLOCK_LEVEL[mapId] ?? 0;
    if (p.level < unlock) { this.audio.error(); return { ok: false, msg: `Kamień Podróży otworzy drogę na poziomie ${unlock}.` }; }
    this.audio.travel();
    const sp = MAPS[mapId].spawn;
    p.x = sp.x; p.y = sp.y;
    this.enterMap(mapId);
    this.camera.x = sp.x; this.camera.y = sp.y;
    return { ok: true };
  }
}
Game._mobSeq = 0;
