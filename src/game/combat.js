// ---------------------------------------------------------------------------
// Kroniki Aetherii — walka, umiejętności, mikstury, łup i śmierć
// ---------------------------------------------------------------------------
import {
  CLASSES, SKILLS, ITEMS, ENEMY_TYPES, clamp, fmt, xpToNext, classWeapon,
} from '../data.js';
import {
  computeStats, countItem, removeItem, addItem, grantXp, progressQuests, clampVitals,
} from './state.js';
import { toast } from './dom.js';

export function createCombat(game) {
  const rand = (a, b) => a + Math.random() * (b - a);

  function state() { return game.state; }
  function stats() { return computeStats(state()); }
  function playerPos() { return game.player; }

  function canAct() {
    return !!(game.active && game.state && game.player?.alive && !game.modalOpen && !game.fishing?.active
      && !game.worldSettings.maintenance && !game.deathPending);
  }

  function defenseMul(def) {
    return 100 / (100 + Math.max(0, def || 0) * 2.0);
  }

  function faceTarget(e) {
    if (!e) return;
    const p = playerPos();
    const a = Math.atan2(e.x - p.x, e.z - p.z);
    p.facing = a;
    p.model.root.rotation.y = a;
  }

  function enemyCenter(e) {
    return { x: e.x, y: e.y + e.height * 0.55, z: e.z };
  }

  function playerCenter(up = 1.25) {
    const p = playerPos();
    return { x: p.x, y: p.y + up, z: p.z };
  }

  // =========================================================================
  // Obrażenia i śmierć przeciwników
  // =========================================================================
  function hitEnemy(e, opts = {}) {
    if (!e || !e.alive) return 0;
    const s = state();
    if (!s) return 0;
    const st = stats();
    const isDot = opts.kind === 'dot';
    let raw;
    let crit = false;
    if (opts.raw != null) {
      raw = opts.raw;
    } else {
      raw = st.atk * (opts.mult ?? 1) * rand(0.92, 1.08);
      if (game.buffs.warcry > 0) raw *= 1.3;
      if (opts.canCrit !== false) {
        const chance = clamp(st.crit + (opts.critBonus || 0), 0, 0.9);
        if (Math.random() < chance) { crit = true; raw *= 1.65; }
      }
      raw *= defenseMul(e.def.def);
    }
    if (isDot) crit = false;
    const dmg = Math.max(1, Math.round(raw));
    e.hp = Math.max(0, e.hp - dmg);
    if (!e.def.stationary) e.aggroed = true;
    e.model.playHit?.();

    const col = opts.color || (crit ? '#ffe06a' : '#ffffff');
    const pos = enemyCenter(e);
    game.fx.floatXYZ(pos.x, pos.y + e.height * 0.25, pos.z, crit ? `${dmg}!` : String(dmg), crit ? 'crit' : (opts.cls || ''));
    if (!isDot || Math.random() < 0.6) game.fx.burst({ x: e.x, y: e.y + e.height * 0.45, z: e.z }, col, crit ? 9 : 5, crit ? 5 : 3.4);

    if (opts.stun) e.stun = Math.max(e.stun || 0, opts.stun);
    if (opts.slow) {
      e.slow = Math.max(e.slow || 0, opts.slow);
      e.slowT = Math.max(e.slowT || 0, opts.slowDur || 2.5);
    }
    if (opts.dot && e.alive) {
      // obrażenia DOT liczone od bazowego ataku, z uwzględnieniem obrony celu
      let tickRaw = st.atk * (opts.dot.mult || 1) * (game.buffs.warcry > 0 ? 1.3 : 1) * defenseMul(e.def.def);
      e.dots.push({
        dmg: Math.max(1, Math.round(tickRaw)), interval: opts.dot.interval || 1, t: opts.dot.interval || 1,
        ticks: opts.dot.ticks || 3,
      });
    }
    if (!isDot) {
      if (crit) game.sound?.crit?.();
      else game.sound?.hit?.();
    }
    if (e.hp <= 0) killEnemy(e);
    return dmg;
  }

  function killEnemy(e) {
    if (!e.alive) return;
    e.alive = false;
    e.hp = 0;
    e.respawnT = e.def.respawn || 20;
    e.aggroed = false;
    e.model.root.visible = false;
    if (e.label) e.label.el.style.display = 'none';
    const s = state();
    const def = e.def;
    s.stats.kills = (s.stats.kills || 0) + 1;

    // nagrody
    const ws = game.worldSettings;
    const xpGain = Math.max(1, Math.round((def.xp || 0) * (ws.xpMult ?? 1)));
    const goldGain = Math.max(1, Math.round(rand(def.gold?.[0] ?? 1, def.gold?.[1] ?? 3) * (ws.goldMult ?? 1)));
    s.gold += goldGain;
    const drops = [];
    for (const l of def.loot || []) {
      const chance = clamp(l.chance * (ws.dropMult ?? 1), 0, 1);
      if (Math.random() < chance) {
        const qty = Math.round(rand(l.min || 1, l.max || l.min || 1));
        const added = addItem(s, l.id, qty);
        if (added > 0) drops.push({ id: l.id, qty: added });
      }
    }
    const grant = grantXp(s, xpGain);
    const prog = progressQuests(s, 'kill', e.type, 1);
    s.stats.playTime = s.stats.playTime || 0;

    // efekty
    const pos = enemyCenter(e);
    game.fx.burst({ x: e.x, y: e.y + e.height * 0.5, z: e.z }, def.boss ? '#ff8b4a' : '#ffe2a8', def.boss ? 30 : 12, def.boss ? 9 : 5);
    game.fx.floatXYZ(pos.x, pos.y + e.height * 0.4, pos.z, `+${fmt(xpGain)} PD`, 'xp');
    if (def.boss) {
      game.fx.ring({ x: e.x, y: e.y, z: e.z }, '#ff9a55', 9, 0.9);
      game.fx.ring({ x: e.x, y: e.y, z: e.z }, '#ffffff', 5, 0.7);
    }
    game.sound?.loot?.();

    const dropText = drops.map((d) => `${ITEMS[d.id]?.name || d.id}${d.qty > 1 ? ` ×${d.qty}` : ''}`).join(', ');
    if (def.boss) {
      game.onBossDefeated?.(e, { xpGain, goldGain, drops });
    } else {
      toast({
        title: `Pokonano: ${e.name}`,
        sub: `+${fmt(xpGain)} PD · +${fmt(goldGain)} zł${dropText ? ` · ${dropText}` : ''}`,
        type: def.elite ? 'epic' : 'success',
        icon: def.elite ? 'crown' : 'skull',
        duration: def.elite ? 3600 : 2400,
      });
    }

    if (prog.ready.length) {
      game.onQuestReady?.(prog.ready);
    }
    if (grant.levels > 0) game.onLevelUp?.(grant.levels);
    game.onStatsChanged?.();
    game.save?.();
  }

  // =========================================================================
  // Atak podstawowy
  // =========================================================================
  function nearestEnemy(maxDist = 22, preferFront = true) {
    const p = playerPos();
    let best = null;
    let bestScore = Infinity;
    for (const e of game.entities.enemies) {
      if (!e.alive) continue;
      const dx = e.x - p.x, dz = e.z - p.z;
      const d = Math.hypot(dx, dz) - e.radius;
      if (d > maxDist) continue;
      let score = d;
      if (preferFront) {
        const dot = (dx * Math.sin(p.facing) + dz * Math.cos(p.facing)) / Math.max(0.001, Math.hypot(dx, dz));
        score += (1 - dot) * 3.5;
      }
      if (e === game.target) score -= 1.2;
      if (e.def.stationary) score += 2;
      if (score < bestScore) { bestScore = score; best = e; }
    }
    return best;
  }

  function ensureTarget(range = null) {
    let t = game.target;
    if (!t || !t.alive) {
      t = nearestEnemy(Math.max(range || 0, 18));
      if (t) game.setTarget?.(t);
    }
    return t;
  }

  function inRange(e, extra = 0.6) {
    if (!e) return false;
    const p = playerPos();
    return Math.hypot(e.x - p.x, e.z - p.z) <= stats().range + e.radius + extra;
  }

  function tryBasic() {
    if (!canAct() || game.basicCd > 0.02) return false;
    const t = ensureTarget(stats().range + 3);
    if (!t) return false;
    if (!inRange(t, 0.8)) {
      // automatyczne podejście po kliknięciu celu
      game.approachTarget = t;
      return false;
    }
    const s = state();
    const c = CLASSES[s.cls];
    const st = stats();
    const p = playerPos();
    game.approachTarget = null;
    game.basicCd = Math.max(0.35, st.attackTime);
    faceTarget(t);
    game.basicAnimT = 0.6;
    const anim = c.weaponType === 'bow' ? 'shoot' : c.weaponType === 'staff' || c.weaponType === 'totem' ? 'cast' : 'attack';
    p.model.playAction(anim, Math.min(0.75, st.attackTime * 0.92));

    if (c.basicFx === 'slash') {
      game.sound?.attack?.();
      game.after(0.14, () => {
        game.sound?.slash?.();
        game.fx.slash({ x: p.x, y: p.y, z: p.z }, p.facing, c.color, 1.05);
        if (t.alive && Math.hypot(t.x - p.x, t.z - p.z) <= st.range + t.radius + 1.1) hitEnemy(t, { mult: 1 });
      });
    } else if (c.basicFx === 'arrow') {
      game.sound?.arrow?.();
      const from = playerCenter(1.45);
      const to = enemyCenter(t);
      game.fx.projectile({
        from, to: () => (t.alive ? enemyCenter(t) : null), color: '#d9f2a8', speed: 34, size: 0.14, trail: true,
        onHit: () => { if (t.alive) hitEnemy(t, { mult: 1 }); },
      });
    } else {
      const color = c.basicFx === 'bolt' ? '#ff9a4d' : '#6cf7de';
      game.sound?.fire?.();
      const from = playerCenter(1.5);
      const to = enemyCenter(t);
      game.fx.projectile({
        from, to: () => (t.alive ? enemyCenter(t) : null), color, speed: 27, size: 0.28, trail: true,
        onHit: (pos) => {
          game.fx.burst(pos, color, 7, 3.2);
          if (t.alive) hitEnemy(t, { mult: 1 });
        },
      });
    }
    return true;
  }

  // =========================================================================
  // Umiejętności
  // =========================================================================
  function hitAllInRadius(center, radius, opts) {
    if (!center) return;
    for (const e of game.entities.enemies) {
      if (!e.alive) continue;
      if (Math.hypot(e.x - center.x, e.z - center.z) <= radius + e.radius * 0.5) {
        hitEnemy(e, opts);
      }
    }
  }

  function trySkill(index) {
    if (!canAct()) return false;
    const s = state();
    const skills = SKILLS[s.cls] || [];
    const sk = skills[index];
    if (!sk) return false;
    if (s.level < sk.unlock) {
      toast({ title: 'Umiejętność zablokowana', sub: `${sk.name} odblokuje się na poziomie ${sk.unlock}.`, type: 'info', icon: 'lock', duration: 2200 });
      game.sound?.error?.();
      return false;
    }
    if ((game.cooldowns[index] || 0) > 0.05) return false;
    if (s.mp < sk.mp) {
      game.fx.floatAt(playerCenter(2.2), 'Brak many', 'info');
      game.sound?.error?.();
      return false;
    }
    const p = playerPos();
    const c = CLASSES[s.cls];
    const st = stats();
    let t = null;
    if (sk.target === 'enemy') {
      t = ensureTarget(sk.range || st.range);
      if (!t) {
        toast({ title: 'Brak celu', sub: 'Wybierz przeciwnika (Tab lub kliknij), aby użyć umiejętności.', type: 'info', icon: 'crosshair', duration: 2000 });
        return false;
      }
      const d = Math.hypot(t.x - p.x, t.z - p.z);
      const maxR = (sk.range || st.range) + t.radius + (sk.fx === 'dash' ? 2 : 0.8);
      if (d > maxR) {
        game.approachTarget = t;
        game.fx.floatAt(playerCenter(2.2), 'Za daleko', 'info');
        return false;
      }
      if (sk.fx !== 'dash' && sk.target === 'enemy') {
        faceTarget(t);
        game.basicCd = Math.max(game.basicCd, 0.45);
      }
    }
    // pobranie zasobów
    s.mp -= sk.mp;
    game.cooldowns[index] = sk.cd;
    game.sound?.ui?.();
    const from = playerCenter(1.5);
    const to = t ? enemyCenter(t) : null;
    const animFor = (fx) => (fx === 'slash' || fx === 'dash' ? 'attack' : 'cast');

    switch (sk.fx) {
      case 'slash': {
        p.model.playAction('attack', 0.5);
        game.sound?.slash?.();
        game.fx.slash({ x: p.x, y: p.y, z: p.z }, p.facing, sk.color, 1.35);
        game.after(0.16, () => {
          game.fx.slash({ x: p.x, y: p.y, z: p.z }, p.facing + 0.5, '#ffffff', 1.15);
          if (t && t.alive) hitEnemy(t, { mult: sk.mult || 1, stun: sk.id === 'cleave' ? 0.9 : 0, color: sk.color });
        });
        break;
      }
      case 'aoe_self': {
        p.model.playAction('attack', 0.55);
        game.sound?.slash?.();
        game.fx.ring({ x: p.x, y: p.y, z: p.z }, sk.color, sk.radius || 4.5, 0.48);
        game.fx.slash({ x: p.x, y: p.y, z: p.z }, p.facing, sk.color, 1.5);
        game.fx.slash({ x: p.x, y: p.y, z: p.z }, p.facing + Math.PI * 0.66, '#ffe9c2', 1.5);
        game.fx.slash({ x: p.x, y: p.y, z: p.z }, p.facing - Math.PI * 0.66, sk.color, 1.5);
        game.after(0.2, () => hitAllInRadius(p, sk.radius || 4.5, { mult: sk.mult || 1, color: sk.color }));
        break;
      }
      case 'buff': {
        game.buffs.warcry = sk.duration || 9;
        p.model.playAction('cheer', 0.75);
        game.sound?.buff?.();
        game.fx.ring({ x: p.x, y: p.y, z: p.z }, sk.color, 3.4, 0.65);
        game.fx.burst(playerCenter(1.1), sk.color, 14, 4.5);
        game.fx.floatAt(playerCenter(2.4), 'OKRZYK WOJENNY!', 'cast');
        break;
      }
      case 'dash': {
        if (t) {
          const dx = t.x - p.x, dz = t.z - p.z;
          const d = Math.hypot(dx, dz) || 1;
          const stop = Math.max(1.6, t.radius + 1.2);
          if (d > stop) {
            p.x = t.x - (dx / d) * stop;
            p.z = t.z - (dz / d) * stop;
          }
          faceTarget(t);
          p.model.playAction('dash', 0.35);
          game.sound?.attack?.();
          game.fx.ring({ x: p.x, y: p.y, z: p.z }, sk.color, 2.6, 0.35);
          game.fx.slash({ x: p.x, y: p.y, z: p.z }, p.facing, sk.color, 1.5);
          game.after(0.08, () => {
            if (t.alive) hitEnemy(t, { mult: sk.mult || 1, stun: 0.5, color: sk.color });
          });
        }
        break;
      }
      case 'projectile': {
        p.model.playAction(s.cls === 'archer' ? 'shoot' : 'cast', 0.5);
        const projSfx = sk.projectile === 'fire' ? 'fire' : sk.projectile === 'ice' ? 'ice' : 'fire';
        game.sound?.[projSfx]?.();
        game.fx.projectile({
          from, to: () => (t.alive ? enemyCenter(t) : null), color: sk.color, speed: sk.speed || 26, size: 0.38, trail: true,
          onHit: (pos) => {
            game.fx.burst(pos, sk.color, 11, 4.4);
            if (sk.projectile === 'ice') game.fx.ring({ x: pos.x, y: Math.max(0, pos.y - 1), z: pos.z }, '#bfeaff', 2.2, 0.45);
            if (t.alive) {
              hitEnemy(t, {
                mult: sk.mult || 1, color: sk.color,
                slow: sk.slow || 0, slowDur: sk.slowDur || 0,
              });
            }
          },
        });
        break;
      }
      case 'heal': {
        p.model.playAction('cast', 0.55);
        const amount = Math.round(st.maxHp * (sk.healPct || 0.3));
        s.hp = clamp(s.hp + amount, 0, st.maxHp);
        game.sound?.heal?.();
        game.fx.ring({ x: p.x, y: p.y, z: p.z }, '#8cf5a2', 2.6, 0.6);
        game.fx.burst(playerCenter(1.0), '#a6ffb4', 12, 3.6);
        game.fx.floatAt(playerCenter(2.2), `+${fmt(amount)} HP`, 'heal');
        game.onStatsChanged?.();
        break;
      }
      case 'chain': {
        p.model.playAction('cast', 0.55);
        game.sound?.lightning?.();
        const targets = [t];
        let prev = t;
        for (let j = 1; j < (sk.jumps || 3); j++) {
          let next = null, best = Infinity;
          for (const e of game.entities.enemies) {
            if (!e.alive || targets.includes(e)) continue;
            const dd = Math.hypot(e.x - prev.x, e.z - prev.z);
            if (dd <= (sk.jumpRange || 8) && dd < best) { best = dd; next = e; }
          }
          if (!next) break;
          targets.push(next);
          prev = next;
        }
        let prevPos = from;
        targets.forEach((e, i) => {
          const pos = enemyCenter(e);
          game.after(i * 0.07, () => {
            game.fx.lightning(prevPos, pos, sk.color);
            if (e.alive) hitEnemy(e, { mult: sk.mult || 1, color: sk.color });
          });
          prevPos = pos;
        });
        break;
      }
      case 'meteor': {
        p.model.playAction('cast', 0.6);
        game.sound?.fire?.();
        const pos = { x: t.x, y: t.y, z: t.z };
        const radius = sk.radius || 6;
        const delay = sk.delay || 0.7;
        game.fx.telegraph(pos, radius, sk.color, delay);
        game.fx.floatAt(playerCenter(2.3), 'Meteor!', 'cast');
        game.after(delay, () => {
          game.sound?.lightning?.();
          game.fx.ring({ x: pos.x, y: pos.y, z: pos.z }, '#ffb14e', radius * 1.05, 0.55);
          game.fx.burst({ x: pos.x, y: pos.y + 0.5, z: pos.z }, '#ff8a3c', 26, 9);
          game.fx.beam({ x: pos.x, y: pos.y + 24, z: pos.z }, { x: pos.x, y: pos.y + 0.5, z: pos.z }, '#ffb14e', 0.28, 0.6);
          hitAllInRadius(pos, radius, { mult: sk.mult || 1, color: '#ff9a55' });
        });
        break;
      }
      case 'arrow': {
        p.model.playAction('shoot', 0.45);
        game.sound?.arrow?.();
        game.fx.projectile({
          from, to: () => (t.alive ? enemyCenter(t) : null), color: sk.color, speed: 40, size: 0.15, trail: true,
          onHit: (pos) => {
            game.fx.burst(pos, sk.color, 6, 3);
            if (t.alive) hitEnemy(t, { mult: sk.mult || 1, critBonus: sk.bonusCrit || 0, color: sk.color });
          },
        });
        break;
      }
      case 'multishot': {
        p.model.playAction('shoot', 0.62);
        game.sound?.arrow?.();
        const hits = sk.hits || 3;
        const delay = sk.hitDelay || 0.14;
        for (let i = 0; i < hits; i++) {
          game.after(i * delay, () => {
            if (!t.alive) return;
            if (i > 0) game.sound?.arrow?.();
            game.fx.projectile({
              from, to: () => (t.alive ? enemyCenter(t) : null), color: sk.color, speed: 42, size: 0.13, trail: true,
              onHit: (pos) => {
                game.fx.burst(pos, sk.color, 4, 2.8);
                if (t.alive) hitEnemy(t, { mult: sk.mult || 1, color: sk.color });
              },
            });
          });
        }
        break;
      }
      case 'poison': {
        p.model.playAction('shoot', 0.48);
        game.sound?.arrow?.();
        game.fx.projectile({
          from, to: () => (t.alive ? enemyCenter(t) : null), color: sk.color, speed: 36, size: 0.2, trail: true,
          onHit: (pos) => {
            game.fx.burst(pos, '#9be36c', 9, 3.2);
            if (t.alive) {
              hitEnemy(t, {
                mult: sk.mult || 1, color: sk.color,
                dot: { mult: sk.dotMult || 0.3, ticks: sk.dotTicks || 5, interval: sk.dotInterval || 1 },
              });
              game.fx.floatXYZ(t.x, t.y + t.height + 0.6, t.z, 'Trucizna', 'info');
            }
          },
        });
        break;
      }
      case 'arrow_rain': {
        p.model.playAction('shoot', 0.6);
        game.sound?.arrow?.();
        const pos = { x: t.x, y: t.y, z: t.z };
        const radius = sk.radius || 6;
        const delay = sk.delay || 0.55;
        game.fx.telegraph(pos, radius, sk.color, delay);
        game.fx.floatAt(playerCenter(2.3), 'Deszcz strzał!', 'cast');
        game.after(delay, () => {
          for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r = (0.3 + Math.random() * 0.7) * radius;
            const px = pos.x + Math.cos(a) * r, pz = pos.z + Math.sin(a) * r;
            game.fx.beam({ x: px, y: pos.y + 12, z: pz }, { x: px, y: pos.y + 0.2, z: pz }, sk.color, 0.25, 0.045);
          }
          game.fx.ring({ x: pos.x, y: pos.y, z: pos.z }, sk.color, radius, 0.4);
          hitAllInRadius(pos, radius, { mult: sk.mult || 1, color: sk.color });
          game.sound?.slash?.();
        });
        break;
      }
      case 'stun_bolt': {
        p.model.playAction('cast', 0.5);
        game.sound?.lightning?.();
        game.fx.lightning({ x: t.x + rand(-0.6, 0.6), y: t.y + 16, z: t.z + rand(-0.6, 0.6) }, enemyCenter(t), sk.color);
        game.after(0.06, () => {
          if (t.alive) {
            game.fx.burst(enemyCenter(t), sk.color, 12, 5);
            hitEnemy(t, { mult: sk.mult || 1, stun: sk.stunDur || 1.5, color: sk.color });
          }
        });
        break;
      }
      case 'totem': {
        p.model.playAction('cast', 0.6);
        game.sound?.fire?.();
        const radius = sk.radius || 5.8;
        game.fx.ring({ x: p.x, y: p.y, z: p.z }, '#ffb14e', radius, 0.6);
        game.fx.burst({ x: p.x, y: p.y + 0.5, z: p.z }, '#ffb14e', 18, 5.5);
        for (let i = 0; i < 3; i++) {
          game.after(0.14 + i * 0.12, () => {
            game.fx.beam({ x: p.x, y: p.y + 0.2, z: p.z }, { x: p.x + Math.cos(i * 2.1) * 0.8, y: p.y + 3.2, z: p.z + Math.sin(i * 2.1) * 0.8 }, '#ffb14e', 0.3, 0.16);
          });
        }
        game.after(0.18, () => {
          hitAllInRadius(p, radius, { mult: sk.mult || 1, color: '#ffb14e' });
          if (sk.healPct) {
            const amount = Math.round(st.maxHp * sk.healPct);
            s.hp = clamp(s.hp + amount, 0, st.maxHp);
            game.fx.floatAt(playerCenter(2.2), `+${fmt(amount)} HP`, 'heal');
            game.sound?.heal?.();
          }
          game.onStatsChanged?.();
        });
        break;
      }
      default: {
        // nieznany efekt — po prostu uderz cel
        if (t) hitEnemy(t, { mult: sk.mult || 1, color: sk.color });
      }
    }
    void c; void animFor;
    game.onStatsChanged?.();
    return true;
  }

  // =========================================================================
  // Mikstury i leczenie
  // =========================================================================
  function usePotion(kind) {
    if (!canAct()) return false;
    const s = state();
    const st = stats();
    let itemId = null;
    if (kind === 'hp') {
      const missing = st.maxHp - s.hp;
      if (missing <= 1) {
        toast({ title: 'Pełne zdrowie', sub: 'Nie potrzebujesz teraz mikstury zdrowia.', type: 'info', icon: 'heart', duration: 1800 });
        return false;
      }
      const smalls = countItem(s, 'hp_small');
      const larges = countItem(s, 'hp_large');
      const elixirs = countItem(s, 'elixir');
      if (smalls > 0 && (missing <= 70 || (larges === 0 && elixirs === 0))) itemId = 'hp_small';
      else if (larges > 0) itemId = 'hp_large';
      else if (smalls > 0) itemId = 'hp_small';
      else if (elixirs > 0) itemId = 'elixir';
    } else {
      const missing = st.maxMp - s.mp;
      if (missing <= 1) {
        toast({ title: 'Pełna mana', sub: 'Nie potrzebujesz teraz mikstury many.', type: 'info', icon: 'sparkles', duration: 1800 });
        return false;
      }
      const smalls = countItem(s, 'mp_small');
      const larges = countItem(s, 'mp_large');
      const elixirs = countItem(s, 'elixir');
      if (smalls > 0 && (missing <= 50 || (larges === 0 && elixirs === 0))) itemId = 'mp_small';
      else if (larges > 0) itemId = 'mp_large';
      else if (smalls > 0) itemId = 'mp_small';
      else if (elixirs > 0) itemId = 'elixir';
    }
    if (!itemId) {
      toast({ title: 'Brak mikstur', sub: kind === 'hp' ? 'Kup mikstury zdrowia u kupca Boraka.' : 'Kup mikstury many u kupca Boraka.', type: 'warning', icon: 'flask-conical', duration: 2400 });
      game.sound?.error?.();
      return false;
    }
    return applyConsumable(itemId);
  }

  function applyConsumable(itemId, fromInventory = false) {
    const s = state();
    const st = stats();
    const d = ITEMS[itemId];
    if (!d) return false;
    if (countItem(s, itemId) <= 0) return false;
    let healed = 0;
    if (d.type === 'fish') {
      return false; // ryby sprzedajemy, nie zjadamy
    }
    if (d.type !== 'consumable') return false;
    if (d.heal) { const before = s.hp; s.hp = clamp(s.hp + d.heal, 0, st.maxHp); healed += s.hp - before; }
    if (d.healPct) { const before = s.hp; s.hp = clamp(s.hp + st.maxHp * d.healPct, 0, st.maxHp); healed += s.hp - before; }
    if (d.mana) s.mp = clamp(s.mp + d.mana, 0, st.maxMp);
    if (d.manaPct) s.mp = clamp(s.mp + st.maxMp * d.manaPct, 0, st.maxMp);
    removeItem(s, itemId, 1);
    playerPos().model.playAction('drink', 0.45);
    game.sound?.heal?.();
    const pc = playerCenter(2.1);
    if (healed > 0) game.fx.floatXYZ(pc.x, pc.y, pc.z, `+${fmt(healed)} HP`, 'heal');
    if (d.mana || d.manaPct || (d.healPct && !healed)) {
      game.fx.floatXYZ(pc.x, pc.y + 0.4, pc.z, itemId === 'mp_small' || itemId === 'mp_large' ? `+${d.mana || Math.round(st.maxMp * (d.manaPct || 1))} MP` : 'Pełnia sił', 'cast');
    }
    game.fx.ring({ x: playerPos().x, y: playerPos().y, z: playerPos().z }, d.color || '#8cf5a2', 1.7, 0.45);
    game.onEquipmentChanged?.();
    game.onStatsChanged?.();
    game.save?.();
    if (fromInventory && game.modals?.current === 'inventory') game.modals.refresh?.();
    return true;
  }

  // =========================================================================
  // Obrażenia gracza i śmierć
  // =========================================================================
  function damagePlayer(amount, source) {
    const s = state();
    const p = playerPos();
    if (!s || !p?.alive || !game.active) return 0;
    if (game.worldSettings.maintenance) return 0;
    const st = stats();
    const dmg = Math.max(1, Math.round(amount * defenseMul(st.def) * rand(0.92, 1.08)));
    s.hp = Math.max(0, s.hp - dmg);
    game.ui.hurtFlash?.();
    p.model.playAction('hit', 0.24);
    game.sound?.hit?.();
    game.fx.floatXYZ(p.x, p.y + 2.3, p.z, `-${dmg}`, 'hurt');
    game.fx.burst({ x: p.x, y: p.y + 1.1, z: p.z }, '#ff6b5e', 5, 3);
    if (source) faceTarget(source);
    if (s.hp <= 0) playerDied(source);
    else game.onStatsChanged?.();
    return dmg;
  }

  function playerDied(source) {
    if (game.deathPending) return;
    const s = state();
    const p = playerPos();
    game.deathPending = true;
    p.alive = false;
    game.deathT = 1.15;
    p.model.playAction('death', 1.4);
    game.sound?.death?.();
    s.stats.deaths = (s.stats.deaths || 0) + 1;
    game.target = null;
    game.approachTarget = null;
    game.releaseInputs?.();
    const killer = source?.name || 'Ciemność';
    game.after(1.2, () => {
      if (!game.active) return;
      game.modals.showDeath({
        title: 'POLEGŁEŚ',
        sub: `Pokonał cię ${killer}. Ciemność pochłonęła twoją postać, lecz Aetheria nie skończyła jeszcze z tobą rozmowy. Odrodź się w Wilczej Polanie i wróć silniejszy.`,
      });
    });
    game.onStatsChanged?.();
    game.save?.();
  }

  function respawn() {
    const s = state();
    if (!s) return;
    const p = playerPos();
    const st = stats();
    s.hp = st.maxHp;
    s.mp = st.maxMp;
    p.x = 0; p.z = 23.5; p.y = 0; p.facing = Math.PI;
    p.alive = true;
    p.model.action = null;
    p.model.root.rotation.y = Math.PI;
    game.deathPending = false;
    game.deathT = 0;
    game.basicCd = 0;
    game.cooldowns = [0, 0, 0, 0];
    game.buffs.warcry = 0;
    game.approachTarget = null;
    game.snapCamera?.();
    game.fx.ring({ x: p.x, y: p.y, z: p.z }, '#ffe4a6', 3, 0.6);
    game.sound?.heal?.();
    toast({ title: 'Odrodziłeś się w Wilczej Polanie', sub: 'Zdrowie i mana zostały w pełni przywrócone.', type: 'success', icon: 'heart-pulse' });
    game.onStatsChanged?.();
    game.save?.();
  }

  // =========================================================================
  // Aktualizacja
  // =========================================================================
  function update(dt) {
    // podejście do celu po kliknięciu / użyciu umiejętności z dystansu
    const p = playerPos();
    if (game.approachTarget && canAct()) {
      const t = game.approachTarget;
      if (!t.alive) game.approachTarget = null;
      else {
        const st = stats();
        const dx = t.x - p.x, dz = t.z - p.z;
        const d = Math.hypot(dx, dz) - t.radius;
        const want = st.range * 0.82;
        if (d > want + 0.4) {
          const speed = st.speed * 1.15;
          const nx = p.x + (dx / (d + t.radius)) * speed * dt;
          const nz = p.z + (dz / (d + t.radius)) * speed * dt;
          if (game.tryMovePlayer?.(nx, nz)) {
            p.facing = Math.atan2(dx, dz);
            p.model.root.rotation.y = p.facing;
            p.movingAuto = true;
          } else {
            // omiń przeszkodę
            if (!game.tryMovePlayer?.(nx, p.z)) game.tryMovePlayer?.(p.x, nz);
            p.movingAuto = true;
          }
        } else {
          game.approachTarget = null;
        }
      }
    }
  }

  function onTargetChanged() {
    // hook dla UI
  }

  return {
    tryBasic, trySkill, usePotion, applyConsumable, hitEnemy, damagePlayer, playerDied, respawn,
    update, nearestEnemy, ensureTarget, hitAllInRadius, faceTarget, onTargetChanged,
    get stats() { return stats(); },
  };
}
