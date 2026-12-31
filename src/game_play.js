/* Korona Cieni — rozgrywka: wejście, walka, AI, bossowie, świat, render */
(function () {
  const CG = (window.CG = window.CG || {});
  const art = CG.art;
  const iso = art.iso;
  const TAU = Math.PI * 2;
  CG.slotGlyph = { weapon: '⚔', armor: '⛨', amulet: '✦' };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const norm = (x, y) => { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l, l }; };

  Object.assign(CG.Game.prototype, {
    /* ══════════ WEJŚCIE ══════════ */
    bindInput() {
      const canvas = this.canvas;
      const moves = { KeyW: [-1, -1], ArrowUp: [-1, -1], KeyS: [1, 1], ArrowDown: [1, 1], KeyA: [-1, 1], ArrowLeft: [-1, 1], KeyD: [1, -1], ArrowRight: [1, -1] };
      const prevent = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space']);
      window.addEventListener('keydown', (e) => {
        if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
        if (prevent.has(e.code)) e.preventDefault();
        this.audio.ensure();
        this.keys.add(e.code);
        if (e.repeat) return;
        if (this.scene !== 'world' || !this.state || this.mode !== null) return;
        switch (e.code) {
          case 'KeyQ': this.useSkill(0); break;
          case 'KeyE': this.useSkill(1); break;
          case 'KeyR': this.useSkill(2); break;
          case 'Digit1': case 'Numpad1': this.usePotion(); break;
          case 'KeyF': this.interact(); break;
          case 'Space': case 'ShiftLeft': case 'ShiftRight': this.tryDodge(); break;
          case 'KeyI': this.openPanel('inventory'); break;
          case 'KeyC': this.openPanel('hero'); break;
          case 'KeyL': this.openPanel('journal'); break;
          case 'KeyM': this.openPanel('map'); break;
          case 'Escape': this.openPanel('settings'); break;
        }
      });
      window.addEventListener('keyup', (e) => this.keys.delete(e.code));
      window.addEventListener('blur', () => { this.keys.clear(); this.joy.active = false; this.joy.x = 0; this.joy.y = 0; });

      // mysz
      const onMouse = (e) => {
        const r = canvas.getBoundingClientRect();
        this.mouse.sx = e.clientX - r.left; this.mouse.sy = e.clientY - r.top;
        this.mouse.active = true; this.inputKind = 'mouse'; this.showAim = true;
      };
      window.addEventListener('mousemove', onMouse);
      canvas.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        this.audio.ensure(); onMouse(e);
        if (this.scene === 'world' && this.mode === null) { e.preventDefault(); this.tryAttack(); }
      });
      canvas.addEventListener('contextmenu', (e) => e.preventDefault());

      // dotyk / joystick
      const joyEl = document.getElementById('joystick'), knob = document.getElementById('joystick-knob');
      let joyId = null;
      const updateJoy = (e) => {
        const r = joyEl.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        let dx = e.clientX - cx, dy = e.clientY - cy; const max = r.width * 0.34, len = Math.hypot(dx, dy);
        if (len > max) { dx = dx / len * max; dy = dy / len * max; }
        if (knob) knob.style.transform = `translate(${dx}px,${dy}px)`;
        const nx = dx / max, ny = dy / max;
        if (Math.hypot(nx, ny) < 0.16) { this.joy.x = 0; this.joy.y = 0; this.joy.active = false; return; }
        const gx = nx / 64 + ny / 32, gy = ny / 32 - nx / 64, n = norm(gx, gy);
        this.joy.x = n.x * Math.min(1, Math.hypot(nx, ny)); this.joy.y = n.y * Math.min(1, Math.hypot(nx, ny));
        this.joy.active = true; this.inputKind = 'touch'; this.showAim = false;
      };
      if (joyEl) {
        joyEl.addEventListener('pointerdown', (e) => { e.preventDefault(); this.audio.ensure(); joyId = e.pointerId; joyEl.setPointerCapture(joyId); updateJoy(e); document.body.classList.add('is-touch'); });
        joyEl.addEventListener('pointermove', (e) => { if (joyId === e.pointerId) { e.preventDefault(); updateJoy(e); } });
        const endJoy = (e) => { if (joyId === e.pointerId) { joyId = null; this.joy.x = 0; this.joy.y = 0; this.joy.active = false; if (knob) knob.style.transform = ''; } };
        joyEl.addEventListener('pointerup', endJoy); joyEl.addEventListener('pointercancel', endJoy);
      }
      const bindBtn = (id, fn) => {
        const el = document.getElementById(id); if (!el) return;
        el.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.audio.ensure(); el.classList.add('pressed'); document.body.classList.add('is-touch'); this.inputKind = 'touch'; this.showAim = false; fn(); });
        const up = () => el.classList.remove('pressed');
        el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
      };
      bindBtn('touch-attack', () => { if (this.scene === 'world' && this.mode === null) this.tryAttack(); });
      bindBtn('touch-dodge', () => { if (this.scene === 'world' && this.mode === null) this.tryDodge(); });
      bindBtn('touch-potion', () => { if (this.scene === 'world' && this.mode === null) this.usePotion(); });
      bindBtn('touch-interact', () => { if (this.scene === 'world' && this.mode === null) this.interact(); });
      // kółko skilli i przycisk interakcji
      document.querySelectorAll('.skill-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault(); this.audio.ensure();
          if (this.scene !== 'world' || this.mode !== null) return;
          const sk = btn.dataset.skill;
          if (sk != null) this.useSkill(parseInt(sk, 10)); else if (btn.dataset.action === 'potion') this.usePotion();
        });
      });
      const promptEl = document.getElementById('interact-prompt');
      if (promptEl) promptEl.addEventListener('click', () => { if (this.scene === 'world' && this.mode === null) this.interact(); });
      window.addEventListener('touchstart', () => document.body.classList.add('is-touch'), { passive: true, once: true });
    },

    mouseToGrid() {
      const wx = this.camera.x - this.camera.sx + (this.mouse.sx - this.W / 2) / this.camera.zoom;
      const wy = this.camera.y - this.camera.sy + (this.mouse.sy - this.H / 2) / this.camera.zoom + 18;
      return art.isoToGrid(wx, wy);
    },
    lowestTarget(fromX, fromY, maxDist, cone) {
      let best = null, bd = maxDist;
      const list = this.enemies || [];
      for (const e of list) {
        if (e.dead) continue; const dx = e.x - fromX, dy = e.y - fromY, d = Math.hypot(dx, dy);
        if (d > bd) continue;
        if (cone && d > 0.3) { const n = norm(dx, dy); if (n.x * cone.x + n.y * cone.y < cone.cos) continue; }
        bd = d; best = e;
      }
      if (this.boss && !this.boss.dead && this.boss.active) {
        const dx = this.boss.x - fromX, dy = this.boss.y - fromY, d = Math.hypot(dx, dy);
        if (d <= maxDist + 0.5 && d < bd + 0.5) {
          let ok = true; if (cone && d > 0.3) { const n = norm(dx, dy); ok = n.x * cone.x + n.y * cone.y >= cone.cos; }
          if (ok) best = this.boss;
        }
      }
      return best;
    },
    getAimDir() {
      const p = this.state.player;
      if (this.inputKind === 'mouse' && this.mouse.active) {
        const g = this.mouseToGrid(); const dx = g.x - p.x, dy = g.y - p.y;
        if (Math.hypot(dx, dy) > 0.08) return norm(dx, dy);
      }
      const t = this.lowestTarget(p.x, p.y, 6.5, null);
      if (t) return norm(t.x - p.x, t.y - p.y);
      if (Math.hypot(p.lastMoveX, p.lastMoveY) > 0.05) return norm(p.lastMoveX, p.lastMoveY);
      return norm(p.lookX || 1, p.lookY || 0);
    },

    /* ══════════ AKCJE GRACZA ══════════ */
    tryAttack() {
      const p = this.state && this.state.player; if (!p || p.dead || this.mode !== null) return;
      if (p.attackCd > 0 || p.castLock > 0) return;
      const dir = this.getAimDir();
      if (p.comboTimer > 0) p.comboSeq = (p.comboSeq + 1) % 3; else p.comboSeq = 0;
      p.comboTimer = 0.9; p.combo = p.comboSeq + 1;
      p.attackT = p.attackDur = 0.3; p.attackCd = 0.34; p.attackHit = false; p.castLock = 0;
      p.attackDirX = dir.x; p.attackDirY = dir.y; p.lookX = dir.x; p.lookY = dir.y;
      p.aimSX = dir.x; p.aimSY = dir.y;
      this.audio.sfx('swing');
    },
    resolveAttackHit() {
      const p = this.state.player, dx = p.attackDirX, dy = p.attackDirY;
      const comboMul = p.combo >= 3 ? 1.32 : 1;
      const range = 2.05, halfArc = 1.08;
      const color = p.combo >= 3 ? '#ffe3a0' : '#ffd27a';
      this.slashes.push({ x: p.x, y: p.y, dirX: dx, dirY: dy, range, halfArc, life: 0.24, maxLife: 0.24, color });
      let hits = 0;
      const tryHit = (t) => {
        if (!t || t.dead) return;
        const vx = t.x - p.x, vy = t.y - p.y, d = Math.hypot(vx, vy);
        if (d > range + (t.r || 0.4)) return;
        if (d > 0.35) { const dot = (vx * dx + vy * dy) / d; if (dot < Math.cos(halfArc)) return; }
        let dmg = p.attack * comboMul * rnd(0.9, 1.1);
        let crit = Math.random() < p.crit; if (crit) dmg *= 1.7;
        this.damageTarget(t, Math.round(dmg), { crit, dirX: dx, dirY: dy, knock: p.combo >= 3 ? 0.85 : 0.35, color });
        hits++;
      };
      for (const e of this.enemies) tryHit(e);
      if (this.boss && this.boss.active) tryHit(this.boss);
      if (hits) { this.screenShake(p.combo >= 3 ? 4 : 2.2); this.lastCombat = this.time; }
      p.attackHit = true;
    },
    tryDodge() {
      const p = this.state.player; if (!p || p.dead || p.dodgeCd > 0 || p.castLock > 0.12) return;
      const mv = this.readMove(); let dx = mv.x, dy = mv.y;
      if (Math.hypot(dx, dy) < 0.1) { dx = p.lookX || 1; dy = p.lookY || 0; }
      const n = norm(dx, dy);
      p.dodgeDirX = n.x; p.dodgeDirY = n.y; p.dodgeT = 0.2; p.dodgeCd = 0.72; p.invuln = Math.max(p.invuln, 0.34);
      p.attackT = 0; p.lookX = n.x; p.lookY = n.y;
      this.audio.sfx('dodge');
      this.burstAt(p.x, p.y, 8, '#7ee8e0', { up: 12, spread: 1.2, size: 2.2 });
    },
    usePotion() {
      const p = this.state.player; if (!p || p.dead || p.potionCd > 0) return;
      if (p.potions <= 0) { this.ui.showToast('Brak mikstur. Kup je u Miry albo znajdź w skrzyniach.', 'red'); this.audio.sfx('error'); return; }
      if (p.hp >= p.maxHp) { this.ui.showToast('Życie jest pełne.', 'teal'); return; }
      p.potions--; p.potionCd = 0.85;
      const heal = Math.round(p.maxHp * 0.45);
      p.hp = Math.min(p.maxHp, p.hp + heal);
      this.audio.sfx('potion'); this.floaters.push({ wx: iso(p.x, p.y).x, wy: iso(p.x, p.y).y - 30, z: 40, text: `+${heal}`, color: '#8dff9a', size: 18, life: 1, maxLife: 1 });
      this.rings.push({ x: p.x, y: p.y, r0: 0.2, r1: 1.3, life: 0.5, maxLife: 0.5, color: '#7dffa0', width: 3 });
      this.burstAt(p.x, p.y, 12, '#8dff9a', { up: 38, spread: 1.1, size: 2.4 });
      this.ui.refreshHUD();
    },
    useSkill(i) {
      const p = this.state.player; if (!p || p.dead || this.mode !== null) return;
      const sk = CG.data.skills[i]; if (!sk) return;
      if (p.level < sk.unlock) { this.ui.showToast(`${sk.name} odblokuje się na poziomie ${sk.unlock}.`, 'red'); this.audio.sfx('error'); return; }
      if (p.cd[i] > 0) { this.audio.sfx('error'); return; }
      if (p.mp < sk.mana) { this.ui.showToast('Za mało many.', 'purple'); this.audio.sfx('error'); return; }
      p.mp -= sk.mana; p.cd[i] = sk.cd; p.castLock = 0.22;
      const dir = this.getAimDir(); p.lookX = dir.x; p.lookY = dir.y; p.attackT = 0;
      this.lastCombat = this.time;
      if (sk.id === 'flameSlash') {
        const range = 3.3, halfArc = 0.82;
        this.slashes.push({ x: p.x, y: p.y, dirX: dir.x, dirY: dir.y, range, halfArc, life: 0.36, maxLife: 0.36, color: '#ff8a3c' });
        const tryHit = (t) => {
          if (!t || t.dead) return;
          const vx = t.x - p.x, vy = t.y - p.y, d = Math.hypot(vx, vy); if (d > range + (t.r || 0.4)) return;
          if (d > 0.35 && (vx * dir.x + vy * dir.y) / d < Math.cos(halfArc)) return;
          const crit = Math.random() < p.crit; let dmg = p.attack * 1.75 * rnd(0.92, 1.08); if (crit) dmg *= 1.7;
          this.damageTarget(t, Math.round(dmg), { crit, dirX: dir.x, dirY: dir.y, knock: 0.5, color: '#ff9a3c' });
          if (!t.dead && t.burn !== undefined) { t.burn = Math.max(t.burn, 3); t.burnDps = Math.max(t.burnDps || 0, 3 + p.level * 1.4); t.burnAcc = 0; }
        };
        for (const e of this.enemies) tryHit(e); if (this.boss && this.boss.active) tryHit(this.boss);
        for (let k = 0; k < 18; k++) { const a = Math.atan2(dir.y, dir.x) + rnd(-halfArc, halfArc), r = rnd(0.4, range); this.spawnParticle(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, { color: k % 2 ? '#ffd166' : '#ff7a2a', up: 34, spread: 0.9, size: 2.6, shape: 'spark', life: 0.55 }); }
        this.rings.push({ x: p.x, y: p.y, r0: 0.3, r1: 2.2, life: 0.4, maxLife: 0.4, color: '#ff8a3c', width: 3 });
        this.audio.sfx('fire'); this.screenShake(4);
      } else if (sk.id === 'sparkNova') {
        const radius = 2.7;
        this.rings.push({ x: p.x, y: p.y, r0: 0.25, r1: radius, life: 0.55, maxLife: 0.55, color: '#7ee8e0', width: 6, fill: true });
        this.rings.push({ x: p.x, y: p.y, r0: 0.2, r1: radius * 0.8, life: 0.42, maxLife: 0.42, color: '#ffffff', width: 2 });
        const tryHit = (t) => {
          if (!t || t.dead) return; const vx = t.x - p.x, vy = t.y - p.y, d = Math.hypot(vx, vy);
          if (d > radius + (t.r || 0.4)) return;
          const crit = Math.random() < p.crit; let dmg = p.attack * 1.1 * rnd(0.92, 1.08); if (crit) dmg *= 1.7;
          const n = d > 0.05 ? { x: vx / d, y: vy / d } : { x: 1, y: 0 };
          this.damageTarget(t, Math.round(dmg), { crit, dirX: n.x, dirY: n.y, knock: 1.5, color: '#7ee8e0' });
          if (!t.dead && !t.boss) { t.stun = Math.max(t.stun || 0, 1.2); t.state = 'idle'; t.windup = 0; }
        };
        for (const e of this.enemies) tryHit(e); if (this.boss && this.boss.active) tryHit(this.boss);
        for (let k = 0; k < 26; k++) { const a = k / 26 * TAU; this.spawnParticle(p.x + Math.cos(a) * 0.5, p.y + Math.sin(a) * 0.5, { color: k % 2 ? '#b8fbff' : '#7ee8e0', up: 20, spread: 0.5, size: 2.6, shape: 'spark', life: 0.5, vx: Math.cos(a) * 150, vy: Math.sin(a) * 150 }); }
        this.audio.sfx('nova'); this.screenShake(5);
      } else if (sk.id === 'ashJudge') {
        const targets = [];
        const collect = (e) => { if (e && !e.dead) targets.push(e); };
        for (const e of this.enemies) collect(e);
        if (this.boss && this.boss.active) collect(this.boss);
        targets.sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y));
        const chosen = targets.slice(0, 5);
        let healed = 0;
        if (!chosen.length) {
          // bez celów: słup światła wokół gracza
          this.rings.push({ x: p.x, y: p.y, r0: 0.2, r1: 2.4, life: 0.7, maxLife: 0.7, color: '#ffe08a', width: 5, fill: true });
          this.burstAt(p.x, p.y, 22, '#ffe08a', { up: 60, spread: 1.4, size: 2.6 });
        }
        chosen.forEach((t, idx) => {
          this.delayed.push({ t: 0.08 * idx, fn: () => {
            if (t.dead) return;
            const crit = Math.random() < p.crit; let dmg = p.attack * 2.45 * rnd(0.92, 1.08); if (crit) dmg *= 1.7;
            const n = norm(t.x - p.x, t.y - p.y);
            this.rings.push({ x: t.x, y: t.y, r0: 0.15, r1: 1.5, life: 0.5, maxLife: 0.5, color: '#ffe08a', width: 4, fill: true });
            this.slashes.push({ x: t.x, y: t.y, dirX: n.x, dirY: n.y, range: 1.5, halfArc: 1.4, life: 0.3, maxLife: 0.3, color: '#ffe08a' });
            this.damageTarget(t, Math.round(dmg), { crit, dirX: n.x, dirY: n.y, knock: 0.7, color: '#ffe08a' });
            const heal = Math.max(1, Math.round(p.maxHp * 0.06)); p.hp = Math.min(p.maxHp, p.hp + heal); healed += heal;
            const w = iso(t.x, t.y); this.floaters.push({ wx: w.x, wy: w.y - 30, z: 38, text: `+${heal}`, color: '#8dff9a', size: 15, life: 0.9, maxLife: 0.9 });
            this.burstAt(t.x, t.y, 12, '#ffe08a', { up: 48, spread: 1.2, size: 2.4 });
          } });
        });
        this.audio.sfx('judge'); this.screenShake(6);
      }
      this.ui.refreshHUD();
    },

    /* ══════════ CZĄSTECZKI I POMOCNIKI ══════════ */
    screenShake(n) { if (this.state && this.state.settings && this.state.settings.shake === false) return; this.camera.shake = Math.max(this.camera.shake || 0, n); },
    spawnParticle(gx, gy, o = {}) {
      const w = iso(gx, gy), p = {
        wx: w.x + rnd(-8, 8), wy: w.y + rnd(-6, 4) - (o.h || 18), z: o.z || 0,
        vx: o.vx != null ? o.vx : rnd(-1, 1) * (o.spread || 1) * 50, vy: o.vy != null ? o.vy : rnd(-0.4, 0.4) * 24,
        vz: o.up != null ? rnd(o.up * 0.45, o.up) : rnd(20, 60), gravity: o.gravity != null ? o.gravity : 140,
        life: o.life || 0.6, maxLife: o.life || 0.6, size: o.size || 2.4, color: o.color || '#ffd166',
        shape: o.shape || 'dot', add: o.add !== false, shrink: o.shrink !== false, rot: Math.random() * TAU, alpha: o.alpha || 1
      };
      this.particles.push(p); if (this.particles.length > 420) this.particles.splice(0, this.particles.length - 420);
    },
    burstAt(gx, gy, n, color, o = {}) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * TAU, sp = rnd(0.3, 1) * (o.speed || 70);
        this.spawnParticle(gx, gy, { color: Array.isArray(color) ? color[i % color.length] : color, up: o.up || 55, spread: o.spread || 1.4, size: o.size || 2.4, shape: o.shape || (i % 3 === 0 ? 'spark' : 'dot'), life: rnd(0.35, 0.75), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.45, gravity: o.gravity });
      }
    },
    addTelegraph(o) {
      const t = Object.assign({ t: 0, duration: 0.8, shape: 'circle', r: 1.8, color: '#ff5548', dmg: 0, fromBoss: false }, o);
      this.telegraphs.push(t); return t;
    },
    addProjectile(o) {
      const p = Object.assign({ x: 0, y: 0, vx: 0, vy: 0, life: 3, radius: 0.22, type: 'orb', owner: 'enemy', dmg: 8, color: '#ff8a4a', angle: 0, pierce: false }, o);
      p.angle = Math.atan2(p.vy, p.vx); this.projectiles.push(p); return p;
    },
    damageTarget(t, dmg, o = {}) {
      if (!t || t.dead) return;
      if (t.boss) this.damageBoss(t, dmg, o); else this.damageEnemy(t, dmg, o);
    },

    /* ══════════ PRZECIWNICY ══════════ */
    spawnEnemy(type, x, y, opts = {}) {
      const def = CG.data.enemies[type]; if (!def) return null;
      const diff = CG.data.difficultyByTier[(this.zone && this.zone.data.tier) || 0] || 1;
      const elite = !!opts.elite;
      const hpMul = diff * (elite ? 1.85 : 1);
      const e = {
        id: this.enemySeq++, type, def, x, y, r: def.radius || 0.32, elite,
        hp: Math.round(def.hp * hpMul), maxHp: Math.round(def.hp * hpMul),
        dmg: Math.round(def.dmg * diff * (elite ? 1.3 : 1)), speed: def.speed || 1.8,
        state: 'idle', windup: 0, cd: rnd(0.4, 1.1), stun: 0, burn: 0, burnT: 0, burnDps: 0, burnAcc: 0,
        lookX: 1, seed: Math.random() * 10, moving: false, dead: false, boss: false, aggro: false,
        homeX: x, homeY: y, hurt: 0, lookT: 0
      };
      return e;
    },
    damageEnemy(e, dmg, o = {}) {
      if (!e || e.dead) return;
      e.hp -= dmg; e.hurt = 0.16;
      const w = iso(e.x, e.y), col = o.color || (o.crit ? '#ffd166' : '#fff1d6');
      this.floaters.push({ wx: w.x + rnd(-6, 6), wy: w.y - 40, z: 26, text: `${o.crit ? '✦ ' : ''}${Math.max(1, Math.round(dmg))}`, color: col, size: o.crit ? 22 : 16, crit: !!o.crit, life: 0.85, maxLife: 0.85 });
      if (!o.silent) {
        this.audio.sfx(o.crit ? 'crit' : 'hit');
        this.burstAt(e.x, e.y, o.crit ? 10 : 6, o.color || (o.crit ? '#ffd166' : '#ffcf9a'), { up: 42, spread: 1.1, size: 2 });
      }
      if (o.knock && o.knock > 0) this.knockback(e, o.dirX || 0, o.dirY || 0, o.knock);
      if (e.hp <= 0) this.killEnemy(e, o);
    },
    knockback(ent, dx, dy, dist) {
      const n = norm(dx, dy); let remain = dist;
      while (remain > 0.02) { const step = Math.min(0.15, remain); if (!this.tryMove(ent, n.x * step, n.y * step)) break; remain -= step; }
    },
    killEnemy(e, o = {}) {
      if (e.dead) return;
      e.dead = true; e.hp = 0;
      if (this.state) this.state.stats.kills++;
      const def = e.def, zid = this.state.zoneId, tier = Math.max(1, this.zone.data.tier || 1);
      this.rings.push({ x: e.x, y: e.y, r0: 0.15, r1: e.elite ? 1.6 : 1.1, life: 0.45, maxLife: 0.45, color: e.elite ? '#ffcf6a' : '#ff8a6a', width: 2.5 });
      this.burstAt(e.x, e.y, e.elite ? 24 : 14, e.def.colors ? e.def.colors.glow : '#ffcf9a', { up: 55, spread: 1.5, size: 2.4 });
      if (!o.noReward) {
        this.gainXP(Math.round(def.xp * (e.elite ? 1.7 : 1) * (1 + (this.zone.data.tier || 0) * 0.06)));
        const totalGold = Math.round(def.gold * (e.elite ? 2.1 : 1) * rnd(0.85, 1.2));
        const parts = e.elite ? 3 : 2; let left = totalGold;
        for (let i = 0; i < parts; i++) {
          const val = i === parts - 1 ? left : Math.max(1, Math.round(totalGold / parts)); left -= val;
          if (val > 0) this.spawnPickup('gold', e.x, e.y, { value: val });
        }
        if (Math.random() < (e.elite ? 0.3 : 0.075)) this.spawnPickup('potion', e.x, e.y, {});
        if (Math.random() < (e.elite ? 0.45 : 0.05)) {
          const slot = ['weapon', 'armor', 'amulet'][Math.floor(Math.random() * 3)];
          const rar = CG.data.items.rollRarity(tier, Math.random, e.elite ? 22 : 0);
          const item = CG.data.items.makeItem(slot, tier, rar, Math.random);
          this.spawnPickup('item', e.x, e.y, { item });
        }
      }
      this.ui.refreshHUD();
    },
    spawnPickup(type, x, y, data = {}) {
      const angle = Math.random() * TAU, d = rnd(0.15, 0.7);
      const px = x + Math.cos(angle) * d, py = y + Math.sin(angle) * d * 0.7;
      this.pickups.push(Object.assign({ type, x: this.canStand(px, py, 0.2) ? px : x, y: this.canStand(px, py, 0.2) ? py : y, vx: Math.cos(angle) * 1.6, vy: Math.sin(angle) * 1.6, life: 70, seed: Math.random() * 10 }, data));
    },
    collectPickup(pk) {
      const p = this.state.player;
      if (pk.type === 'gold') { this.gainGold(pk.value); this.audio.sfx('gold'); const w = iso(pk.x, pk.y); this.floaters.push({ wx: w.x, wy: w.y - 30, z: 30, text: `+${pk.value} ◈`, color: '#ffd166', size: 14, life: 0.8, maxLife: 0.8 }); }
      else if (pk.type === 'potion') { p.potions++; this.audio.sfx('pickup'); this.ui.showToast('Znaleziono miksturę leczniczą.', 'teal'); }
      else if (pk.type === 'item' && pk.item) {
        const it = pk.item, rar = CG.data.items.rarities[it.rarity];
        if (p.inventory.length >= 40) { const g = Math.round(it.value * 0.5); this.gainGold(g); this.ui.showToast(`Ekwipunek pełny — sprzedano ${it.name} za ${g} ◈.`, 'gold'); }
        else { p.inventory.push(it); this.ui.showToast(`Znaleziono: ${it.name} (${rar.label}).`, it.rarity); }
        this.audio.sfx('pickup');
      }
      this.ui.refreshHUD();
    },
    spawnFloaterText(gx, gy, text, color, size = 15) {
      const w = iso(gx, gy); this.floaters.push({ wx: w.x, wy: w.y - 36, z: 28, text, color: color || '#fff1d6', size, life: 0.95, maxLife: 0.95 });
    },
    updateEnemies(dt) {
      const p = this.state.player, z = this.zone;
      for (const e of this.enemies) {
        if (e.dead) continue;
        if (e.stun > 0) { e.stun -= dt; e.moving = false; e.state = 'idle'; e.windup = 0; continue; }
        if (e.burn > 0) {
          e.burn -= dt; e.burnAcc += dt;
          if (e.burnAcc >= 0.5) { e.burnAcc -= 0.5; this.damageEnemy(e, Math.max(1, Math.round(e.burnDps * 0.5)), { silent: true, color: '#ff9a3c' }); if (e.dead) continue; }
        }
        e.hurt = Math.max(0, e.hurt - dt);
        e.cd -= dt;
        const dx = p.x - e.x, dy = p.y - e.y, dist = Math.hypot(dx, dy) || 0.001;
        if (!e.aggro && dist < (e.def.aggro || 8) && this.hasLOS(e.x, e.y, p.x, p.y)) e.aggro = true;
        if (!e.aggro) { e.moving = false; continue; }
        if (e.state === 'windup') {
          e.windup -= dt; e.moving = false;
          const n = norm(dx, dy); e.lookX = n.x >= 0 ? 1 : -1;
          if (e.windup <= 0) { e.state = 'idle'; e.windup = 0; }
          continue;
        }
        const def = e.def, ranged = !!def.ranged;
        const speed = e.speed;
        if (ranged) {
          const keep = def.keep || 5;
          if (dist > keep + 0.45) this.moveEnemyTowards(e, p.x, p.y, speed, dt);
          else if (dist < keep - 1.3) { const n = norm(-dx, -dy); e.moving = this.tryMove(e, n.x * speed * 0.75 * dt, n.y * speed * 0.75 * dt); }
          else { e.moving = false; const n = norm(dx, dy); e.lookX = n.x >= 0 ? 1 : -1; }
          if (e.cd <= 0 && dist <= (def.range || 7) + 0.5 && this.hasLOS(e.x, e.y, p.x, p.y)) {
            e.state = 'windup'; e.windup = def.windup; e.cd = def.cd + def.windup;
            const n = norm(dx, dy); e.lookX = n.x >= 0 ? 1 : -1;
            this.addTelegraph({ shape: 'rect', x: e.x, y: e.y, dirX: n.x, dirY: n.y, length: Math.min(def.range || 7, dist + 1.2), width: 0.55, duration: def.windup, dmg: 0, color: '#ff8a6a', owner: e, noDamage: true,
              onFire: () => { if (e.dead || e.stun > 0) return; this.addProjectile({ x: e.x, y: e.y, vx: n.x * (def.projSpeed || 5.5), vy: n.y * (def.projSpeed || 5.5), type: def.proj || 'orb', dmg: e.dmg, radius: 0.2, color: (def.colors && def.colors.glow) || '#ff9a6a' }); this.audio.sfx('projectile'); } });
          }
        } else {
          const range = def.range || 1.2;
          if (dist > range + 0.1) { this.moveEnemyTowards(e, p.x, p.y, speed, dt); }
          else {
            e.moving = false; const n = norm(dx, dy); e.lookX = n.x >= 0 ? 1 : -1;
            if (e.cd <= 0) {
              e.state = 'windup'; e.windup = def.windup; e.cd = def.cd + def.windup;
              const rng = range + 0.55;
              this.addTelegraph({ shape: 'cone', x: e.x, y: e.y, dirX: n.x, dirY: n.y, halfArc: 0.88, range: rng, duration: def.windup, dmg: e.dmg, color: '#ff6a5a', owner: e });
              setTimeout(() => {}, 0);
            }
          }
        }
      }
      // czyszczenie trupów z listy po czasie? zostawiamy do końca strefy, ale usuwamy martwe > 4s
      for (const e of this.enemies) if (e.dead) e.deadT = (e.deadT || 0) + dt;
    },
    moveEnemyTowards(e, tx, ty, speed, dt, mul = 1) {
      let dir = null;
      if (this.hasLOS(e.x, e.y, tx, ty)) { dir = norm(tx - e.x, ty - e.y); }
      else { dir = this.flowDir(e); if (!dir) dir = norm(tx - e.x, ty - e.y); }
      const moved = this.tryMove(e, dir.x * speed * mul * dt, dir.y * speed * mul * dt);
      e.moving = moved; e.lookX = dir.x >= 0 ? 1 : -1;
    },

    /* ══════════ BOSSOWIE ══════════ */
    createBoss(bd, x, y) {
      const diff = CG.data.difficultyByTier[(this.zone && this.zone.data.tier) || 1] || 1;
      return {
        id: 0, type: 'boss', boss: true, def: bd, x, y, r: bd.radius || 0.62, lookX: 1, seed: 3.7,
        maxHp: Math.round(bd.hp * diff), hp: Math.round(bd.hp * diff), dmg: Math.round(bd.dmg * diff),
        speed: bd.speed || 1.6, state: 'dormant', phase: 0, patternIdx: 0, windup: 0, cd: 1.2,
        active: false, dead: false, hidden: false, hitFlash: 0, moving: false, knock: 0, cdMul: 1
      };
    },
    startBossFight() {
      const b = this.boss, zid = this.state.zoneId; if (!b || b.active || b.dead) return;
      const lines = CG.data.bossLines[zid] && CG.data.bossLines[zid].intro;
      b.active = true; b.state = 'intro'; b.hidden = false; this.bossFightStarted = true;
      this.zone.gateClosed = true;
      this.audio.setTheme(6); this.audio.sfx('bossroar'); this.screenShake(7);
      if (this.ui) { this.ui.showBossBar(b); this.ui.refreshHUD(); }
      if (lines && lines.length) {
        this.openDialogue(lines, () => {
          if (!b.dead) { b.state = 'idle'; b.cd = 1.1; b.patternIdx = 0; }
        });
      } else { b.state = 'idle'; b.cd = 1.1; }
    },
    updateBoss(dt) {
      const b = this.boss; if (!b || b.dead) return;
      const p = this.state.player, z = this.zone;
      b.hitFlash = Math.max(0, b.hitFlash - dt);
      if (b.state === 'dormant') {
        if (b.active) return;
        const room = z.data.rooms.find(r => r.kind === 'boss');
        if (room && p.x >= room.x - 0.3 && p.x <= room.x + room.w + 0.3 && p.y >= room.y - 0.3 && p.y <= room.y + room.h + 0.3) this.startBossFight();
        return;
      }
      if (!b.active) return;
      if (b.state === 'intro') return;
      b.cd -= dt;
      const dx = p.x - b.x, dy = p.y - b.y, dist = Math.hypot(dx, dy) || 0.001;
      const n = norm(dx, dy);
      b.lookX = n.x >= 0 ? 1 : -1;
      if (b.state === 'windup') {
        b.windup -= dt; b.moving = false;
        if (b.windup <= 0) { b.state = 'idle'; b.windup = 0; }
        return;
      }
      if (dist > 2.6) {
        const dir = this.hasLOS(b.x, b.y, p.x, p.y) ? n : (this.flowDir(b) || n);
        b.moving = this.tryMove(b, dir.x * b.speed * dt, dir.y * b.speed * dt);
      } else b.moving = false;
      if (b.cd <= 0 && dist < 10.5) {
        const list = (b.phase > 0 && b.def.patterns2 && b.def.patterns2.length ? b.def.patterns2 : b.def.patterns) || ['slam'];
        const name = list[b.patternIdx % list.length]; b.patternIdx++;
        this.castBossPattern(b, name, n);
      }
    },
    castBossPattern(b, name, n) {
      const p = this.state.player, aura = b.def.aura || '#ff8a5a';
      const cool = b.phase > 0 ? (b.def.cooldown2 || 1) : (b.def.cooldown || 1.5);
      const setCast = (dur) => { b.state = 'windup'; b.windup = dur; b.cd = dur + cool; this.audio.sfx('bossroar'); };
      if (name === 'slam') {
        setCast(0.95);
        this.addTelegraph({ shape: 'circle', x: p.x, y: p.y, r: 2.25, duration: 0.95, dmg: b.dmg * 1.12, color: aura, fromBoss: true, onFire: () => { this.rings.push({ x: p.x, y: p.y, r0: 0.3, r1: 2.4, life: 0.35, maxLife: 0.35, color: aura, width: 4 }); this.screenShake(5); } });
      } else if (name === 'sweep') {
        setCast(0.72);
        this.addTelegraph({ shape: 'cone', x: b.x, y: b.y, dirX: n.x, dirY: n.y, halfArc: 1.05, range: 3.8, duration: 0.72, dmg: b.dmg, color: aura, fromBoss: true });
      } else if (name === 'fan') {
        setCast(0.7);
        const count = b.phase > 0 ? 7 : 5, spread = 0.62;
        this.addTelegraph({ shape: 'cone', x: b.x, y: b.y, dirX: n.x, dirY: n.y, halfArc: spread * 0.6, range: 6, duration: 0.7, dmg: 0, color: aura, fromBoss: true, noDamage: true,
          onFire: () => {
            const base = Math.atan2(n.y, n.x);
            for (let i = 0; i < count; i++) {
              const a = base + (count > 1 ? (i / (count - 1) - 0.5) * 2 * spread : 0), sp = (b.def.projSpeed || 5.5) + 0.3;
              this.addProjectile({ x: b.x, y: b.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, type: 'bossOrb', color: aura, dmg: b.dmg * 0.72, radius: 0.24, life: 3.4 });
            }
            this.audio.sfx('projectile'); this.screenShake(2.5);
          } });
      } else if (name === 'rain') {
        setCast(0.95);
        const count = b.phase > 0 ? 9 : 6;
        for (let i = 0; i < count; i++) {
          const a = Math.random() * TAU, r = rnd(0.4, 3.9);
          let tx = p.x + Math.cos(a) * r, ty = p.y + Math.sin(a) * r * 0.8;
          if (!this.canStand(tx, ty, 0.25)) { tx = p.x; ty = p.y; }
          this.addTelegraph({ shape: 'circle', x: tx, y: ty, r: 1.2, duration: 0.75 + i * 0.1, dmg: b.dmg * 0.82, color: aura, fromBoss: true });
        }
      } else if (name === 'ring') {
        setCast(0.82);
        this.addTelegraph({ shape: 'circle', x: b.x, y: b.y, r: 1.75, duration: 0.82, dmg: b.dmg * 0.72, color: aura, fromBoss: true,
          onFire: () => {
            const count = b.phase > 0 ? 16 : 12, off = Math.random() * TAU;
            for (let i = 0; i < count; i++) {
              const a = off + i / count * TAU, sp = 4.7;
              this.addProjectile({ x: b.x, y: b.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, type: 'bossOrb', color: aura, dmg: b.dmg * 0.66, radius: 0.22, life: 3.2 });
            }
            this.rings.push({ x: b.x, y: b.y, r0: 0.4, r1: 3, life: 0.45, maxLife: 0.45, color: aura, width: 4 });
            this.audio.sfx('explode'); this.screenShake(4);
          } });
      } else if (name === 'summon') {
        setCast(0.92);
        this.addTelegraph({ shape: 'circle', x: b.x, y: b.y, r: 2.2, duration: 0.92, dmg: 0, color: aura, fromBoss: true, noDamage: true,
          onFire: () => {
            if (!b.def.summon) return;
            const alive = this.enemies.filter(e => !e.dead).length; if (alive >= 9) return;
            for (let i = 0; i < 2; i++) {
              const a = Math.random() * TAU, r = rnd(1.5, 2.2), tx = b.x + Math.cos(a) * r, ty = b.y + Math.sin(a) * r;
              if (!this.canStand(tx, ty, 0.3)) continue;
              const type = b.def.summon[(i + Math.floor(Math.random() * 2)) % b.def.summon.length];
              const e = this.spawnEnemy(type, tx, ty, {}); if (!e) continue;
              e.aggro = true; e.cd = rnd(0.6, 1.2); this.enemies.push(e); this.zone.spawnedEnemies.push(e);
              this.rings.push({ x: tx, y: ty, r0: 0.1, r1: 0.9, life: 0.4, maxLife: 0.4, color: aura, width: 2.5 });
              this.burstAt(tx, ty, 10, aura, { up: 45, spread: 1.2, size: 2.2 });
            }
            this.audio.sfx('projectile');
          } });
      } else if (name === 'dash') {
        setCast(0.76);
        const len = Math.min(7, Math.max(3, Math.hypot(p.x - b.x, p.y - b.y) + 1.2));
        this.addTelegraph({ shape: 'rect', x: b.x, y: b.y, dirX: n.x, dirY: n.y, length: len, width: 1.7, duration: 0.76, dmg: b.dmg * 1.12, color: aura, fromBoss: true,
          onFire: () => {
            let remain = len; let step = 0;
            while (remain > 0.05) { const s = Math.min(0.22, remain); if (!this.tryMove(b, n.x * s, n.y * s)) break; remain -= s; step += s; if (step % 0.66 < 0.23) this.burstAt(b.x, b.y, 2, aura, { up: 8, spread: 0.6, size: 2, life: 0.3 }); }
            this.rings.push({ x: b.x, y: b.y, r0: 0.2, r1: 1.6, life: 0.35, maxLife: 0.35, color: aura, width: 3 });
            this.audio.sfx('dodge'); this.screenShake(4);
          } });
      } else if (name === 'teleport') {
        setCast(0.68);
        const a = Math.random() * TAU, r = rnd(2.6, 4.1);
        let tx = p.x + Math.cos(a) * r, ty = p.y + Math.sin(a) * r;
        if (!this.canStand(tx, ty, b.r)) { tx = clamp(b.x + rnd(-2, 2), 2, this.zone.cols - 2); ty = clamp(b.y + rnd(-2, 2), 2, this.zone.rows - 2); }
        this.addTelegraph({ shape: 'circle', x: tx, y: ty, r: 1.5, duration: 0.68, dmg: 0, color: aura, fromBoss: true, noDamage: true,
          onFire: () => {
            if (!this.canStand(tx, ty, b.r)) return;
            this.burstAt(b.x, b.y, 18, aura, { up: 55, spread: 1.2, size: 2.4 });
            b.x = tx; b.y = ty;
            this.burstAt(b.x, b.y, 22, aura, { up: 60, spread: 1.4, size: 2.6 });
            this.rings.push({ x: b.x, y: b.y, r0: 0.2, r1: 1.8, life: 0.4, maxLife: 0.4, color: aura, width: 3.5 });
            this.audio.sfx('portal');
          } });
      } else { setCast(0.8); this.addTelegraph({ shape: 'circle', x: p.x, y: p.y, r: 2, duration: 0.8, dmg: b.dmg, color: aura, fromBoss: true }); }
    },
    damageBoss(b, dmg, o = {}) {
      if (!b || b.dead) return;
      b.hp -= dmg; b.hitFlash = 0.16;
      const w = iso(b.x, b.y);
      this.floaters.push({ wx: w.x + rnd(-10, 10), wy: w.y - 68, z: 30, text: `${o.crit ? '✦ ' : ''}${Math.max(1, Math.round(dmg))}`, color: o.crit ? '#ffd166' : '#fff1d6', size: o.crit ? 25 : 19, crit: !!o.crit, life: 0.9, maxLife: 0.9 });
      if (!o.silent) { this.audio.sfx(o.crit ? 'crit' : 'hit'); this.burstAt(b.x, b.y, o.crit ? 12 : 7, b.def.aura || '#ffcf9a', { up: 55, spread: 1.3, size: 2.6 }); }
      if (b.hp <= 0) { this.killBoss(b); return; }
      const ratio = b.hp / b.maxHp;
      if (b.phase === 0 && ratio <= (b.def.phaseAt || 0.5)) {
        b.phase = 1; b.speed = (b.def.speed || 1.6) * (b.def.speed2 || 1.2);
        this.telegraphs = this.telegraphs.filter(t => !t.fromBoss);
        this.projectiles = this.projectiles.filter(p => p.owner === 'player');
        b.state = 'idle'; b.windup = 0; b.cd = 1.2;
        this.audio.sfx('bossroar'); this.screenShake(8);
        this.rings.push({ x: b.x, y: b.y, r0: 0.2, r1: 3.4, life: 0.7, maxLife: 0.7, color: b.def.aura || '#ff8a5a', width: 6, fill: true });
        this.burstAt(b.x, b.y, 34, b.def.aura || '#ff8a5a', { up: 80, spread: 2, size: 2.8 });
        const lines = CG.data.bossLines[this.state.zoneId] && CG.data.bossLines[this.state.zoneId].phase;
        if (lines && lines.length) this.openDialogue(lines);
      }
    },
    killBoss(b) {
      const zid = this.state.zoneId, def = b.def;
      b.dead = true; b.hp = 0; b.active = false; b.hidden = true;
      this.state.progress.bosses[zid] = true;
      this.state.stats.bossKills++;
      this.telegraphs.length = 0; this.projectiles = this.projectiles.filter(p => p.owner === 'player');
      for (const e of this.enemies) if (!e.dead) { e.dead = true; this.burstAt(e.x, e.y, 8, '#ffcf9a', { up: 35, spread: 1, size: 2 }); }
      this.burstAt(b.x, b.y, 60, [def.aura || '#ffcf9a', '#ffffff', '#ffd166'], { up: 110, spread: 2.4, size: 3, speed: 120 });
      this.rings.push({ x: b.x, y: b.y, r0: 0.3, r1: 4.5, life: 0.9, maxLife: 0.9, color: '#ffe08a', width: 6, fill: true });
      this.screenShake(10); this.audio.sfx('victory');
      if (this.ui) { this.ui.hideBossBar(); }
      const lines = CG.data.bossLines[zid] && CG.data.bossLines[zid].defeat;
      if (lines && lines.length) this.openDialogue(lines, () => this.finishBoss(b));
      else this.finishBoss(b);
    },
    finishBoss(b) {
      const zid = this.state.zoneId, def = b.def, p = this.state.player, prog = this.state.progress;
      this.zone.gateClosed = false;
      prog.flags['relic_' + zid] = def.relic || 'Korona Cieni';
      p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.25)); p.mp = Math.min(p.maxMana, p.mp + Math.round(p.maxMana * 0.25));
      this.gainXP(def.xp); this.gainGold(def.gold);
      if (def.drop) {
        const item = CG.data.items.makeItem(def.drop.slot, def.drop.tier, def.drop.rarity, Math.random, def.drop.name);
        if (p.inventory.length < 40) p.inventory.push(item); else { this.gainGold(Math.round(item.value * 0.5)); }
        this.ui.showToast(`Zdobyto: ${item.name} (${CG.data.items.rarities[item.rarity].label}).`, item.rarity);
      }
      if (zid === 'crypt') prog.lore.roland = true;
      else if (zid === 'grove') prog.lore.sylwena = true;
      else if (zid === 'forge') prog.lore.vorgath = true;
      else if (zid === 'citadel') prog.lore.isolde = true;
      else if (zid === 'cathedral') { prog.lore.malachar = true; prog.lore.katedra = true; }
      if (def.relic) this.ui.showToast(`Pieczęć zdobyta: ${def.relic}.`, 'gold');
      else this.ui.showToast('Malachar pokonany. Korona Cieni leży u twoich stóp.', 'purple');
      if (this.instance) this.instance.cleared = true;
      if (zid !== 'cathedral') {
        this.addPortalInteract(this.zone);
        this.audio.setTheme(this.zone.data.chapter || 0);
        this.ui.showToast('Portal powrotny do miasteczka został otwarty.', 'teal');
        if (this.ui) this.ui.showZoneBanner(zid === 'cathedral' ? 'Katedra' : 'Instancja ukończona', 'Pieczęć zdobyta', def.relic || 'Zwycięstwo');
      }
      this.saveGame(); this.ui.refreshHUD();
      if (zid === 'cathedral' && !prog.ending) {
        this.delayed.push({ t: 0.7, fn: () => { if (!this.state.progress.ending && this.scene === 'world' && this.mode === null) this.openFinalChoice(); } });
      }
    },
    /* ══════════ OBRAŻENIA GRACZA I INTERAKCJE ══════════ */
    hurtPlayer(raw, sx, sy) {
      const p = this.state.player;
      if (!p || p.dead || p.invuln > 0 || this.scene !== 'world') return;
      if (this.mode === 'ending' || this.mode === 'dead') return;
      const def = p.defense || 0;
      const dmg = Math.max(1, Math.round(raw * (1 - def / (def + 55))));
      p.hp -= dmg; p.hurtFlash = 0.24; p.invuln = 0.38; this.lastCombat = this.time;
      const w = iso(p.x, p.y);
      this.floaters.push({ wx: w.x + rnd(-5, 5), wy: w.y - 42, z: 34, text: `-${dmg}`, color: '#ff7e7e', size: 19, life: 0.9, maxLife: 0.9 });
      this.burstAt(p.x, p.y, 9, '#ff6b6b', { up: 42, spread: 1.2, size: 2.4 });
      this.screenShake(5.5); this.audio.sfx('hurt');
      if (sx != null && sy != null) { const n = norm(p.x - sx, p.y - sy); this.knockbackP(p, n.x, n.y, 0.45); }
      if (p.hp <= 0) this.playerDie();
      this.ui.refreshHUD();
    },
    knockbackP(p, dx, dy, dist) { let rem = dist; while (rem > 0.02) { const s = Math.min(0.12, rem); if (!this.tryMove(p, dx * s, dy * s)) break; rem -= s; } },
    playerDie() {
      const p = this.state.player; p.hp = 0; p.dead = true; p.attackT = 0; p.dodgeT = 0; p.moving = false;
      this.state.stats.deaths++; this.mode = 'dead';
      this.audio.sfx('death'); this.screenShake(9);
      this.burstAt(p.x, p.y, 26, ['#ff7e7e', '#7ee8e0', '#ffffff'], { up: 70, spread: 1.8, size: 2.8 });
      this.rings.push({ x: p.x, y: p.y, r0: 0.2, r1: 2.8, life: 0.8, maxLife: 0.8, color: '#ff7e7e', width: 5, fill: true });
      this.ui.setInteractPrompt(null); this.ui.hideBossBar(); this.ui.showDeath(); this.ui.refreshHUD();
    },
    updateInteractTarget() {
      if (this.mode !== null) { if (this.interactTarget) { this.interactTarget = null; this.ui.setInteractPrompt(null); } return; }
      const z = this.zone, p = this.state.player; if (!z) return;
      let best = null, bd = Infinity;
      for (const it of z.interactables) {
        if (it.done) continue;
        if (it.type === 'portal' && !z.portalActive) continue;
        const d = Math.hypot(it.x - p.x, it.y - p.y);
        if (d <= (it.radius || 1.7) && d < bd) { bd = d; best = it; }
      }
      if (best !== this.interactTarget) { this.interactTarget = best; this.ui.setInteractPrompt(best ? best.label : null); }
    },
    interact() {
      if (this.mode !== null || !this.interactTarget) return;
      const t = this.interactTarget;
      if (t.type === 'npc') this.talkNPC(t.id);
      else if (t.type === 'chest') this.openChest(t);
      else if (t.type === 'echo') this.collectEcho(t);
      else if (t.type === 'shrine') this.useShrine();
      else if (t.type === 'portal') this.usePortal(t);
    },
    usePortal(t) {
      if (this.state.zoneId !== 'hub' || t.target === 'hub') { this.exitDungeon(); return; }
      const p = this.state.progress;
      if (t.target === 'crypt' && !p.flags.aldric_met) {
        this.ui.showToast('Najpierw porozmawiaj z Mistrzem Aldrikiem w karczmie.', 'red'); this.audio.sfx('error'); return;
      }
      this.audio.sfx('portal');
      this.travelTo(t.target);
    },
    talkNPC(id) {
      const prog = this.state.progress, flags = prog.flags;
      if (id === 'aldric') {
        if (!flags.aldric_met) {
          flags.aldric_met = true; flags.aldric_first = true;
          this.audio.sfx('dialogue');
          this.openDialogue(CG.data.hubLines.aldricFirst, () => {
            this.ui.showToast('Otrzymano: Iskra Przebudzenia. Cel: wejdź przez portal na północ.', 'teal');
            this.saveGame(); this.ui.refreshHUD();
          });
          return;
        }
        const ch = Math.min(6, this.state.progress.chapter || 0);
        const base = (CG.data.hubLines.aldricLater[ch] || CG.data.hubLines.aldricLater[1]).slice();
        const choices = [];
        if (!prog.lore.zakon) choices.push({ label: 'Kim byłeś, Mistrzu?', hint: 'Poznaj historię Zakonu Popiołu.', action: 'aldric_lore' });
        choices.push({ label: 'Co powinienem teraz zrobić?', hint: 'Poproś o radę.', action: 'aldric_hint' });
        choices.push({ label: 'Idę dalej.', hint: 'Zakończ rozmowę.', action: 'close' });
        base.push({ speaker: 'hero', text: 'Mam jeszcze pytanie, Mistrzu.', choices });
        this.openDialogue(base);
      } else if (id === 'mira') {
        const prog2 = this.state.progress;
        if (!prog2.flags.mira_met) {
          prog2.flags.mira_met = true;
          this.audio.sfx('dialogue');
          this.openDialogue(CG.data.hubLines.mira, () => { this.openShop(); });
          return;
        }
        this.audio.sfx('dialogue');
        const choices = [{ label: 'Pokaż swój towar.', hint: 'Otwórz sklep Miry.', action: 'shop' }];
        if (!prog2.lore.mira) choices.push({ label: 'Jakie są plotki?', hint: 'Posłuchaj pogłosek z Popielnej Przystani.', action: 'mira_lore' });
        choices.push({ label: 'Może później.', hint: 'Zakończ rozmowę.', action: 'close' });
        this.openDialogue([{ speaker: 'mira', text: 'O, znowu żyjesz! To zawsze dobry znak dla interesów. Kupujemy czy plotkujemy?', choices }]);
      }
    },
    openChest(obj) {
      if (obj.opened || obj.done) return;
      obj.opened = true; obj.done = true;
      const d = obj.data, prog = this.state.progress, p = this.state.player, zid = this.state.zoneId;
      if (zid === 'hub') prog.chests[obj.key] = true;
      if (this.instance && zid !== 'hub') this.instance.chestsOpened = (this.instance.chestsOpened || 0) + 1;
      const parts = [];
      if (d.gold) { this.gainGold(d.gold); parts.push(`${d.gold} złota`); }
      if (d.potions) { p.potions += d.potions; parts.push(`${d.potions} mikstur${d.potions > 1 ? 'y' : 'ę'}`); }
      let item = null;
      if (d.item) {
        const tier = d.item.tier || Math.max(1, this.zone.data.tier || 1);
        item = CG.data.items.makeItem(d.item.slot, tier, d.item.rarity || 'rare', Math.random, d.item.name);
        if (p.inventory.length < 40) { p.inventory.push(item); parts.push(item.name); }
        else { const g = Math.round(item.value * 0.5); this.gainGold(g); parts.push(`${g} złota (ekwipunek pełny)`); }
      }
      this.audio.sfx('chest');
      const w = iso(obj.x, obj.y);
      this.burstAt(obj.x, obj.y, 22, ['#ffd166', '#fff1b8', '#ffe08a'], { up: 70, spread: 1.5, size: 2.6 });
      this.floaters.push({ wx: w.x, wy: w.y - 32, z: 24, text: `+${d.gold || 0} ◈`, color: '#ffd166', size: 18, life: 1.1, maxLife: 1.1 });
      this.rings.push({ x: obj.x, y: obj.y, r0: 0.2, r1: 1.4, life: 0.5, maxLife: 0.5, color: '#ffd166', width: 3 });
      this.ui.showToast(`Skrzynia otwarta: ${parts.join(', ')}.`, item ? item.rarity : 'gold');
      this.saveGame(); this.ui.refreshHUD();
    },
    collectEcho(obj) {
      if (obj.done) return;
      const zid = this.state.zoneId, prog = this.state.progress;
      if (!prog.echoes[zid]) prog.echoes[zid] = [];
      obj.done = true; prog.echoes[zid][obj.index] = true;
      const info = CG.data.echoes[zid] && CG.data.echoes[zid][obj.index];
      const count = this.echoCount(), total = this.totalEchoes();
      this.audio.sfx('shrine');
      this.rings.push({ x: obj.x, y: obj.y, r0: 0.2, r1: 2.2, life: 0.7, maxLife: 0.7, color: '#c68cff', width: 4, fill: true });
      this.burstAt(obj.x, obj.y, 26, ['#c68cff', '#e6cbff', '#ffffff'], { up: 80, spread: 1.4, size: 2.6 });
      const lines = [];
      if (info) lines.push({ speaker: 'kronika', title: info.title, text: info.text });
      lines.push({ speaker: 'lumen', text: `Echo zapisane w Kronice (${count}/${total}). ${count >= 12 ? 'To już dość, by spróbować czegoś nowego... gdy nadejdzie czas.' : 'Każde echo rozjaśnia to, co Korona próbowała wymazać.'}` });
      this.openDialogue(lines, () => { this.saveGame(); this.ui.refreshHUD(); if (this.ui.refreshTown) this.ui.refreshTown(); });
    },
    useShrine() {
      const p = this.state.player, zid = this.state.zoneId, s = this.zone.data.shrine;
      p.hp = p.maxHp; p.mp = p.maxMana; p.potions = Math.max(p.potions, 1);
      this.state.progress.checkpoint = { zone: zid, x: s.x, y: s.y };
      this.audio.sfx('shrine');
      this.rings.push({ x: s.x, y: s.y, r0: 0.2, r1: 3, life: 0.8, maxLife: 0.8, color: '#ffe08a', width: 4, fill: true });
      this.burstAt(s.x, s.y, 26, ['#ffe08a', '#7ee8e0', '#ffffff'], { up: 85, spread: 1.5, size: 2.6 });
      const w = iso(p.x, p.y);
      this.floaters.push({ wx: w.x, wy: w.y - 42, z: 36, text: 'Odpoczynek', color: '#ffe08a', size: 17, life: 1.2, maxLife: 1.2 });
      this.ui.showToast('Kapliczka przywraca życie i moc. Punkt odrodzenia zapisany.', 'gold');
      this.saveGame(); this.ui.refreshHUD();
    },

    /* ══════════ GŁÓWNA PĘTLA AKTUALIZACJI ══════════ */
    readMove() {
      let x = 0, y = 0;
      const k = this.keys;
      if (k.has('KeyW') || k.has('ArrowUp')) { x += -1; y += -1; }
      if (k.has('KeyS') || k.has('ArrowDown')) { x += 1; y += 1; }
      if (k.has('KeyA') || k.has('ArrowLeft')) { x += -1; y += 1; }
      if (k.has('KeyD') || k.has('ArrowRight')) { x += 1; y += -1; }
      if (this.joy.active) { x += this.joy.x * 1.6; y += this.joy.y * 1.6; }
      const l = Math.hypot(x, y);
      if (l > 1) { x /= l; y /= l; }
      return { x, y, len: Math.min(1, l) };
    },
    updatePlayer(dt) {
      const p = this.state.player, z = this.zone; if (!p || !z) return;
      p.attackCd = Math.max(0, p.attackCd - dt); p.dodgeCd = Math.max(0, p.dodgeCd - dt);
      p.potionCd = Math.max(0, p.potionCd - dt); p.castLock = Math.max(0, p.castLock - dt);
      p.invuln = Math.max(0, p.invuln - dt); p.hurtFlash = Math.max(0, Math.max(0, p.hurtFlash - dt));
      p.comboTimer = Math.max(0, p.comboTimer - dt);
      if (p.comboTimer <= 0) p.combo = 0;
      for (let i = 0; i < p.cd.length; i++) p.cd[i] = Math.max(0, p.cd[i] - dt);
      if (p.attackT > 0) {
        p.attackT = Math.max(0, p.attackT - dt);
        const elapsed = p.attackDur - p.attackT;
        if (!p.attackHit && elapsed >= p.attackDur * 0.42) this.resolveAttackHit();
      }
      const mv = this.readMove();
      if (p.dodgeT > 0) {
        p.dodgeT = Math.max(0, p.dodgeT - dt);
        const step = 12.5 * dt;
        this.tryMove(p, p.dodgeDirX * step, p.dodgeDirY * step);
        p.moving = true; p.walkPhase += dt * 20;
        if (Math.random() < 0.5) this.spawnParticle(p.x, p.y, { color: '#7ee8e0', up: 16, spread: 0.5, size: 2, life: 0.32, vx: -p.dodgeDirX * 60, vy: -p.dodgeDirY * 60 });
        return;
      }
      p.moving = false;
      if (mv.len > 0.08) {
        const spd = p.speed * (p.attackT > 0 ? 0.55 : 1) * (p.castLock > 0 ? 0.7 : 1);
        const step = spd * dt;
        const moved = this.tryMove(p, mv.x * step, mv.y * step);
        if (moved) {
          p.moving = true; p.walkPhase += dt * 12 * mv.len;
          p.lastMoveX = mv.x; p.lastMoveY = mv.y;
          if (p.attackT <= 0) { const n = norm(mv.x, mv.y); p.lookX = n.x; p.lookY = n.y; }
          if (this.inputKind !== 'mouse') this.showAim = false;
        }
      }
      // regeneracja
      const calm = this.time - this.lastCombat > 5;
      p.mp = Math.min(p.maxMana, p.mp + (calm ? 4.2 : 1.6) * dt);
      if (this.time - this.lastCombat > 8) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.012 * dt);
    },
    updateTelegraphs(dt) {
      const p = this.state.player;
      for (const t of this.telegraphs) {
        t.t += dt;
        if (t.t >= t.duration && !t.fired) {
          t.fired = true;
          const owner = t.owner;
          const cancelled = owner && (owner.dead || owner.stun > 0);
          if (t.onFire && !cancelled) { try { t.onFire(); } catch (err) { console.error(err); } }
          if (t.dmg > 0 && !t.noDamage && !cancelled) {
            const dx = p.x - t.x, dy = p.y - t.y, d = Math.hypot(dx, dy);
            let hit = false;
            if (t.shape === 'circle') hit = d <= t.r + 0.25;
            else if (t.shape === 'cone') { if (d <= t.range + 0.3) { if (d < 0.4) hit = true; else { const dot = (dx * t.dirX + dy * t.dirY) / d; hit = dot >= Math.cos(t.halfArc + 0.08); } } }
            else if (t.shape === 'rect') {
              const along = dx * t.dirX + dy * t.dirY, side = Math.abs(dx * -t.dirY + dy * t.dirX);
              hit = along >= -0.25 && along <= t.length + 0.25 && side <= t.width / 2 + 0.22;
            }
            if (hit) this.hurtPlayer(t.dmg, t.x, t.y);
          }
        }
      }
      for (let i = this.telegraphs.length - 1; i >= 0; i--) if (this.telegraphs[i].fired && this.telegraphs[i].t >= this.telegraphs[i].duration + 0.08) this.telegraphs.splice(i, 1);
    },
    updateProjectiles(dt) {
      const p = this.state.player, z = this.zone;
      for (const pr of this.projectiles) {
        pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.life -= dt;
        if (pr.owner === 'enemy') {
          const d = Math.hypot(pr.x - p.x, pr.y - p.y);
          if (d < pr.radius + 0.32) {
            this.hurtPlayer(pr.dmg, pr.x - pr.vx * 0.2, pr.y - pr.vy * 0.2);
            pr.life = 0; pr.hit = true;
            this.burstAt(pr.x, pr.y, 8, pr.color || '#ff9a5a', { up: 35, spread: 1, size: 2.2 });
          } else if (pr.life > 0 && this.cellBlocked(Math.round(pr.x), Math.round(pr.y)) && this.cellBlocked(Math.round(pr.x - pr.vx * dt), Math.round(pr.y - pr.vy * dt))) {
            pr.life = 0; this.burstAt(pr.x, pr.y, 5, pr.color || '#ff9a5a', { up: 25, spread: 0.8, size: 1.8 });
          }
        }
        if (pr.life > 0 && (pr.x < 0 || pr.y < 0 || pr.x > z.cols || pr.y > z.rows)) pr.life = 0;
      }
      for (let i = this.projectiles.length - 1; i >= 0; i--) if (this.projectiles[i].life <= 0) this.projectiles.splice(i, 1);
    },
    updatePickups(dt) {
      const p = this.state.player;
      for (const pk of this.pickups) {
        pk.life -= dt;
        const dx = p.x - pk.x, dy = p.y - pk.y, d = Math.hypot(dx, dy) || 0.001;
        if (d < 2.7) { const sp = 7.5; pk.x += dx / d * sp * dt; pk.y += dy / d * sp * dt; }
        else { pk.x += pk.vx * dt; pk.y += pk.vy * dt; pk.vx *= Math.pow(0.02, dt); pk.vy *= Math.pow(0.02, dt); }
        if (d < 0.52) { this.collectPickup(pk); pk.life = 0; }
      }
      for (let i = this.pickups.length - 1; i >= 0; i--) if (this.pickups[i].life <= 0) this.pickups.splice(i, 1);
    },
    updateEffects(dt) {
      for (const s of this.slashes) s.life -= dt;
      for (const r of this.rings) r.life -= dt;
      for (const f of this.floaters) { f.life -= dt; f.z += 36 * dt; }
      for (const pt of this.particles) {
        pt.life -= dt; pt.wx += pt.vx * dt; pt.wy += pt.vy * dt; pt.z += pt.vz * dt; pt.vz -= pt.gravity * dt;
        if (pt.z < 0) { pt.z = 0; pt.vz *= -0.35; pt.vx *= 0.6; pt.vy *= 0.6; }
      }
      const prune = (arr) => { for (let i = arr.length - 1; i >= 0; i--) if (arr[i].life <= 0) arr.splice(i, 1); };
      prune(this.slashes); prune(this.rings); prune(this.floaters); prune(this.particles);
    },
    updateCamera(dt) {
      const p = this.state.player, cam = this.camera; if (!p) return;
      const w = iso(p.x, p.y);
      const k = 1 - Math.pow(0.001, dt);
      cam.x += (w.x - cam.x) * k; cam.y += ((w.y - 18) - cam.y) * k;
      cam.zoom = this.zoom;
      cam.shake = Math.max(0, (cam.shake || 0) - dt * 22);
      if (cam.shake > 0.05) { cam.sx = Math.sin(this.time * 90) * cam.shake; cam.sy = Math.cos(this.time * 73) * cam.shake * 0.7; }
      else { cam.sx = 0; cam.sy = 0; }
    },
    update(dt) {
      dt = Math.min(dt, 0.05);
      this.time += dt;
      if (this.scene !== 'world' || !this.state || !this.zone) return;
      const p = this.state.player;
      if (this.mouse.active && this.inputKind === 'mouse') { const g = this.mouseToGrid(); this.mouse.gx = g.x; this.mouse.gy = g.y; }
      this.updateEffects(dt);
      this.updateCamera(dt);
      const active = this.mode === null && p && !p.dead;
      if (active) {
        this.flowTimer -= dt;
        if (this.flowTimer <= 0) { this.computeFlow(); this.flowTimer = 0.35; }
        this.updatePlayer(dt);
        this.updateEnemies(dt);
        this.updateBoss(dt);
        this.updateTelegraphs(dt);
        this.updateProjectiles(dt);
        this.updatePickups(dt);
        this.updateInteractTarget();
        for (let i = this.delayed.length - 1; i >= 0; i--) {
          const d = this.delayed[i]; d.t -= dt;
          if (d.t <= 0) { this.delayed.splice(i, 1); try { d.fn(); } catch (err) { console.error(err); } }
        }
        this.saveTimer = (this.saveTimer || 0) + dt;
        if (this.saveTimer > 20 && !(this.boss && this.boss.active)) { this.saveTimer = 0; this.saveGame(); }
      } else {
        if (this.mode !== null) this.updateInteractTarget();
        if (this.mode === 'dead') {
          for (let i = this.delayed.length - 1; i >= 0; i--) this.delayed.splice(i, 1);
        }
      }
      // HUD okresowy
      this.hudTimer = (this.hudTimer || 0) - dt;
      if (this.hudTimer <= 0) { this.hudTimer = 0.1; if (this.ui) this.ui.refreshHUD(); }
    },

    /* ══════════ RYSOWANIE ══════════ */
    render() {
      const ctx = this.ctx, W = this.W, H = this.H, dpr = this.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (this.scene === 'world' && this.state && this.state.zoneId === 'hub' && this.ui && this.ui.el && this.ui.el['town-screen'] && !this.ui.el['town-screen'].classList.contains('hidden')) {
        const tc = document.getElementById('town-canvas');
        if (tc) art.drawTown(tc, this.time);
        return;
      }
      if (this.scene === 'title' || !this.zone || !this.state) {
        art.drawTitleBackdrop(ctx, W, H, this.time);
        return;
      }
      const z = this.zone, p = this.state.player, cam = this.camera, time = this.time;
      const fx = { lights: [] };
      ctx.save();
      ctx.translate(W / 2, H / 2); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-cam.x + cam.sx, -cam.y + cam.sy);
      cam.time = time;
      art.drawWorldBase(ctx, z, cam, W, H);
      // podłoga: cele, pierścienie, telegrafy, celownik
      if (this.showAim && this.inputKind === 'mouse' && this.mode === null && this.mouse.active) art.drawAim(ctx, this.mouse.gx, this.mouse.gy, time);
      for (const t of this.telegraphs) art.drawTelegraph(ctx, t, time);
      for (const r of this.rings) art.drawRing(ctx, r, time);
      for (const s of this.slashes) art.drawSlash(ctx, s, time);
      // podświetlenie interakcji
      if (this.interactTarget) {
        const w = iso(this.interactTarget.x, this.interactTarget.y);
        art.drawInteractGlow(ctx, w.x, w.y, time);
      }
      // bramy mocy
      if (z.gateClosed && z.data.gate) for (const c of z.gateCells) {
        const gp = iso(c[0], c[1]);
        art.glow(ctx, gp.x, gp.y - 20, 70, CG.art.theme(z).accent, 0.2, 'lighter');
      }
      // lista obiektów do sortowania głębi
      const list = [];
      for (const wl of z.walls) list.push({ sortY: wl.sortY, kind: 'wall', o: wl });
      for (const pr of z.props) list.push({ sortY: pr.sortY, kind: 'prop', o: pr });
      for (const ch of z.chests) list.push({ sortY: ch.x + ch.y + 0.02, kind: 'chest', o: ch });
      for (const ec of z.echoes) if (!ec.done) list.push({ sortY: ec.x + ec.y + 0.02, kind: 'echo', o: ec });
      if (z.data.shrine) list.push({ sortY: z.data.shrine.x + z.data.shrine.y + 0.02, kind: 'shrine', o: z.data.shrine });
      if (z.portalActive && z.data.portal) list.push({ sortY: z.data.portal.x + z.data.portal.y + 0.02, kind: 'portal', o: z.data.portal });
      for (const n of z.npcs) list.push({ sortY: n.x + n.y + 0.03, kind: 'npc', o: n });
      for (const pk of this.pickups) list.push({ sortY: pk.x + pk.y + 0.01, kind: 'pickup', o: pk });
      for (const e of this.enemies) if (!e.dead) list.push({ sortY: e.x + e.y + 0.04, kind: 'enemy', o: e });
      if (this.boss && !this.boss.dead) list.push({ sortY: this.boss.x + this.boss.y + 0.04, kind: 'boss', o: this.boss });
      if (p && !p.dead) list.push({ sortY: p.x + p.y + 0.05, kind: 'player', o: p });
      if (z.gateClosed && z.data.gate) for (const c of z.gateCells) list.push({ sortY: c[0] + c[1] + 0.06, kind: 'gate', o: c });
      list.sort((a, b) => a.sortY - b.sortY);
      let lumenDrawn = false;
      for (const item of list) {
        const o = item.o;
        switch (item.kind) {
          case 'wall': art.drawWall(ctx, z, o, time); break;
          case 'prop': art.drawProp(ctx, o, z, time, fx); break;
          case 'chest': art.drawChest(ctx, o.x, o.y, time, z, o.opened); break;
          case 'echo': art.drawEcho(ctx, o.x, o.y, time, z, o.done); break;
          case 'shrine': art.drawShrine(ctx, o.x, o.y, time, z); break;
          case 'portal': art.drawPortal(ctx, o.x, o.y, time, z, true); fx.lights.push({ x: iso(o.x, o.y).x, y: iso(o.x, o.y).y - 36, r: 120, c: CG.art.theme(z).accent, i: 0.32 }); break;
          case 'npc': art.drawNPC(ctx, o.npc, time, fx, this.npcMarker(o.id)); break;
          case 'pickup': art.drawPickup(ctx, o, time, fx); break;
          case 'enemy': art.drawEnemy(ctx, o, fx, time); break;
          case 'boss': art.drawBoss(ctx, o, fx, time); break;
          case 'gate': art.drawGateCell(ctx, o[0], o[1], time, z); break;
          case 'player': {
            art.drawPlayer(ctx, p, fx, time);
            const pw = iso(p.x, p.y), side = p.lookX >= 0 ? 1 : -1, bob = Math.sin(time * 1.9) * 4;
            art.drawLumen(ctx, pw.x - 25 * side + Math.sin(time * 1.3) * 6, pw.y - 26 + bob, time, fx);
            lumenDrawn = true; break;
          }
        }
      }
      // paski życia wrogów
      for (const e of this.enemies) if (!e.dead) art.drawEnemyBar(ctx, e);
      // pociski
      for (const pr of this.projectiles) art.drawProjectile(ctx, pr, fx, time);
      // cząsteczki i liczby
      for (const pt of this.particles) art.drawParticle(ctx, pt);
      for (const f of this.floaters) art.drawFloater(ctx, f);
      // światła
      if (fx.lights.length) art.drawLights(ctx, fx.lights);
      ctx.restore();
      // pogoda na ekranie
      art.drawWeather(ctx, W, H, z.theme, time);
      // delikatny vignette
      const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.34, W / 2, H / 2, Math.max(W, H) * 0.74);
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)');
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    },
    npcMarker(id) {
      if (!this.state) return null;
      const f = this.state.progress.flags, prog = this.state.progress;
      if (id === 'aldric') {
        if (!f.aldric_met) return '!';
        if (!prog.lore.zakon) return '?';
        return null;
      }
      if (id === 'mira') return !f.mira_met ? '!' : null;
      return null;
    }
  });
})();
