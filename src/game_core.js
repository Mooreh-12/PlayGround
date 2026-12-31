/* Korona Cieni — silnik: stan gry, mapy, wejścia, zapis */
(function () {
  const CG = (window.CG = window.CG || {});
  const art = CG.art;
  const SAVE_KEY = 'korona_cieni_save_v1';
  const ZONE_CHAPTER = { hub: 0, crypt: 1, grove: 2, forge: 3, citadel: 4, cathedral: 5 };
  const BLOCKING = new Set(['brazier', 'pillar', 'sarcophagus', 'tree', 'crystal', 'iceSpike', 'anvil', 'barrel', 'crate', 'well', 'lamp', 'statue', 'runeStone', 'banner']);
  CG.ZONE_CHAPTER = ZONE_CHAPTER;

  class Game {
    constructor(canvas) {
      this.canvas = canvas; this.ctx = canvas.getContext('2d');
      this.ui = null; this.audio = new CG.AudioEngine();
      this.scene = 'title'; this.mode = null; this.transitioning = false;
      this.state = null; this.zone = null; this.enemies = []; this.boss = null; this.bossFightStarted = false;
      this.projectiles = []; this.pickups = []; this.telegraphs = []; this.slashes = []; this.rings = []; this.particles = []; this.floaters = []; this.delayed = [];
      this.camera = { x: 0, y: 0, zoom: 1.2, shake: 0, sx: 0, sy: 0 };
      this.keys = new Set(); this.mouse = { sx: 0, sy: 0, active: false, gx: 0, gy: 0 }; this.inputKind = 'key';
      this.joy = { x: 0, y: 0, active: false };
      this.time = 0; this.playTime = 0; this.lastTs = 0; this.flowTimer = 0; this.flow = null; this.flowCols = 0;
      this.interactTarget = null; this.enemySeq = 1; this.lastCombat = -99; this.aimTarget = null; this.showAim = false;
      this.W = 1280; this.H = 720; this.dpr = 1; this.zoom = 1.2; this.screenW = 1280; this.screenH = 720;
      this.fps = 60; this._fpsAcc = 0; this._fpsN = 0; this.pausedByVisibility = false;
    }

    init() {
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.bindInput();
      this.audio.enabled = this.getSettings().sound !== false;
      this.scene = 'title';
      if (this.ui) this.ui.showTitle();
    }
    getSettings() {
      try { const s = JSON.parse(localStorage.getItem(SAVE_KEY + '_settings') || '{}'); return s; } catch (e) { return {}; }
    }
    saveSettings() { try { localStorage.setItem(SAVE_KEY + '_settings', JSON.stringify(this.state ? this.state.settings : { sound: this.audio.enabled })); } catch (e) {} }
    resize() {
      this.W = window.innerWidth; this.H = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.W * this.dpr); this.canvas.height = Math.round(this.H * this.dpr);
      this.canvas.style.width = this.W + 'px'; this.canvas.style.height = this.H + 'px';
      this.zoom = Math.max(0.72, Math.min(1.32, Math.min(this.W / 1080, this.H / 680)));
      if (this.W < 700) this.zoom = Math.max(0.72, Math.min(0.95, this.W / 520));
      this.camera.zoom = this.zoom;
    }

    /* ── Stan początkowy ─────────────────────────────────── */
    createInitialState() {
      const sword = { uid: 'start_sword', slot: 'weapon', tier: 1, rarity: 'common', name: 'Krótki Miecz', stats: { dmg: 6 }, value: 18, power: 12.6 };
      const armor = { uid: 'start_armor', slot: 'armor', tier: 1, rarity: 'common', name: 'Skórzana Kurtka', stats: { hp: 14, def: 2 }, value: 16, power: 6.5 };
      return {
        version: 1,
        player: {
          x: 16, y: 30, level: 1, xp: 0, hp: 114, mp: 80, gold: 30, potions: 3,
          inventory: [], equipment: { weapon: sword, armor: armor, amulet: null }
        },
        progress: {
          chapter: 0, flags: {}, bosses: {}, chests: {}, echoes: { hub: [false, false], crypt: [false, false, false], grove: [false, false, false], forge: [false, false, false], citadel: [false, false, false], cathedral: [false, false, false] },
          lore: { aetheria: true, korona: true, iskra: true, lumen: true }, ending: null, completed: false, shop: null, checkpoint: null
        },
        stats: { playTime: 0, kills: 0, bossKills: 0, goldEarned: 0, deaths: 0 },
        settings: { sound: this.audio.enabled !== false, shake: true, voice: true }
      };
    }
    normalizeState(s) {
      const base = this.createInitialState();
      if (!s || typeof s !== 'object') return base;
      const out = Object.assign(base, s);
      out.player = Object.assign(base.player, s.player || {});
      out.player.equipment = Object.assign({ weapon: null, armor: null, amulet: null }, (s.player && s.player.equipment) || {});
      out.player.inventory = Array.isArray(out.player.inventory) ? out.player.inventory : [];
      out.stats = Object.assign({ playTime: 0, kills: 0, bossKills: 0, goldEarned: 0, deaths: 0 }, s.stats || {});
      const bp = base.progress, p = Object.assign(bp, s.progress || {});
      p.flags = p.flags || {}; p.bosses = p.bosses || {}; p.chests = p.chests || {};
      p.echoes = Object.assign({ hub: [false, false], crypt: [false, false, false], grove: [false, false, false], forge: [false, false, false], citadel: [false, false, false], cathedral: [false, false, false] }, (s.progress && s.progress.echoes) || {});
      for (const z of Object.keys(CG.data.zones)) { const n = CG.data.zones[z].echoes.length; if (!Array.isArray(p.echoes[z])) p.echoes[z] = Array(n).fill(false); while (p.echoes[z].length < n) p.echoes[z].push(false); }
      p.lore = Object.assign({ aetheria: true, korona: true, iskra: true, lumen: true }, (s.progress && s.progress.lore) || {});
      p.shop = p.shop || null; p.ending = p.ending || null; p.completed = !!p.completed;
      out.progress = p;
      out.settings = Object.assign({ sound: true, shake: true, voice: true }, s.settings || {});
      return out;
    }
    resetTransient(p) {
      p.r = 0.28; p.attackT = 0; p.attackDur = 0.3; p.attackCd = 0; p.attackHit = false; p.combo = 0; p.comboSeq = 0; p.comboTimer = 0; p.comboMax = 3;
      p.dodgeT = 0; p.dodgeCd = 0; p.dodgeDirX = 1; p.dodgeDirY = 0; p.invuln = 0; p.hurtFlash = 0; p.castLock = 0; p.walkPhase = 0; p.moving = false;
      p.lookX = 1; p.lookY = 1; p.lastMoveX = 1; p.lastMoveY = 0; p.attackDirX = 1; p.attackDirY = 0; p.potionCd = 0; p.stepT = 0; p.cd = [0, 0, 0]; p.dead = false; p.lastCombat = -99;
      p.aimSX = 0; p.aimSY = 0;
    }
    recalcStats() {
      const p = this.state.player, eq = p.equipment || {};
      const lvl = p.level;
      let maxHp = 100 + (lvl - 1) * 16, maxMana = 80 + (lvl - 1) * 6, attack = 12 + (lvl - 1) * 3, defense = 2 + (lvl - 1) * 1.3, crit = 0.06;
      for (const slot of ['weapon', 'armor', 'amulet']) {
        const it = eq[slot]; if (!it || !it.stats) continue; const s = it.stats;
        maxHp += s.hp || 0; maxMana += s.mana || 0; attack += s.dmg || 0; defense += s.def || 0; crit += s.crit || 0;
      }
      p.maxHp = Math.round(maxHp); p.maxMana = Math.round(maxMana); p.attack = Math.round(attack); p.defense = Math.round(defense); p.crit = Math.round(Math.min(0.6, crit) * 1000) / 1000; p.speed = 3.75;
      p.hp = Math.min(p.hp == null ? p.maxHp : p.hp, p.maxHp); p.mp = Math.min(p.mp == null ? p.maxMana : p.mp, p.maxMana);
    }
    xpToNext(level) { return 70 + (level - 1) * 55; }
    gainXP(n) {
      const p = this.state.player; p.xp += Math.round(n); let leveled = false;
      while (p.xp >= this.xpToNext(p.level)) {
        p.xp -= this.xpToNext(p.level); p.level++; leveled = true;
        const oldUnlocked = p.level - 1;
        this.recalcStats(); p.hp = p.maxHp; p.mp = p.maxMana;
        this.audio.sfx('level');
        this.ui.showToast(`Poziom ${p.level}! Życie i moc odnawiają się.`, 'gold');
        const sk = CG.data.skills.find(s => s.unlock === p.level);
        if (sk) this.ui.showToast(`Nowa umiejętność: ${sk.name} [${sk.key}]`, 'teal');
        this.rings.push({ x: p.x, y: p.y, r0: 0.2, r1: 2.8, life: 0.7, maxLife: 0.7, color: '#ffe08a', width: 5 });
        this.burstAt(p.x, p.y, 30, '#ffe08a', { up: 90, spread: 2.4 });
        this.screenShake(4);
      }
      if (leveled) this.recalcStats();
      return leveled;
    }
    gainGold(n) { const p = this.state.player; n = Math.round(n); p.gold += n; this.state.stats.goldEarned += n; return n; }
    echoCount() { const e = this.state.progress.echoes; let c = 0; for (const z in e) c += (e[z] || []).filter(Boolean).length; return c; }
    totalEchoes() { let c = 0; for (const z in CG.data.zones) c += CG.data.zones[z].echoes.length; return c; }

    /* ── Tworzenie strefy ───────────────────────────────── */
    enterZone(zoneId, opts = {}) {
      const data = CG.data.zones[zoneId]; if (!data) return;
      const cols = data.cols, rows = data.rows;
      const floor = Array.from({ length: rows }, () => new Array(cols).fill(false));
      const inB = (x, y) => x >= 0 && y >= 0 && x < cols && y < rows;
      const carve = (x, y) => { if (inB(x, y)) floor[y][x] = true; };
      for (const r of data.rooms) for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) carve(x, y);
      for (const c of data.corridors) {
        const [x1, y1, x2, y2, w = 3] = c, rad = Math.floor(w / 2);
        const ax = Math.min(x1, x2), bx = Math.max(x1, x2), ay = Math.min(y1, y2), by = Math.max(y1, y2);
        for (let x = ax; x <= bx; x++) for (let d = -rad; d <= rad; d++) carve(x, y1 + d);
        for (let y = ay; y <= by; y++) for (let d = -rad; d <= rad; d++) carve(x2 + d, y);
      }
      const walls = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        if (floor[y][x]) continue; let adj = false;
        for (let dy = -1; dy <= 1 && !adj; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < cols && ny < rows && floor[ny][nx]) { adj = true; break; } }
        if (adj) { const p = art.iso(x, y); walls.push({ x, y, v: Math.floor(art.hash(x, y, cols * 13 + rows) * 4) % 4, sx: p.x, sy: p.y, sortY: x + y, kind: 'wall' }); }
      }
      const props = (data.props || []).map(([type, x, y], i) => ({ type, x, y, blocking: BLOCKING.has(type), sortY: x + y + 0.02, kind: 'prop', seed: i }));
      const zone = {
        id: zoneId, data, theme: data.theme, cols, rows, floor, walls, props, obstacles: new Set(), gateCells: data.gate || [], gateClosed: false,
        gateSet: new Set((data.gate || []).map(c => c[0] + ',' + c[1])), npcs: [], chests: [], echoes: [], interactables: [], portalActive: false, enemies: [], nextId: 1,
        floorNames: {}
      };
      for (const pr of props) if (pr.blocking) zone.obstacles.add(pr.x + ',' + pr.y);
      for (const npc of data.npcs || []) zone.obstacles.add(npc.x + ',' + npc.y);
      for (const ch of data.chests || []) zone.obstacles.add(ch.x + ',' + ch.y);
      if (data.shrine) zone.obstacles.add(data.shrine.x + ',' + data.shrine.y);
      zone.baseRender = walls.concat(props).sort((a, b) => a.sortY - b.sortY);
      art.prepareZone(zone);
      this.zone = zone;
      this.state.zoneId = zoneId;
      const prog = this.state.progress;
      const ch = ZONE_CHAPTER[zoneId];
      if (ch > prog.chapter) prog.chapter = ch;
      // content: interactables, enemies, boss
      this.buildContent(zone);
      // place player
      const p = this.state.player; this.resetTransient(p); this.recalcStats();
      let pos = opts.pos || null;
      if (!pos) {
        if (opts.respawn && prog.checkpoint && prog.checkpoint.zone === zoneId) pos = [prog.checkpoint.x, prog.checkpoint.y];
        else pos = data.spawn;
      }
      if (!this.canStand(pos[0], pos[1], 0.28)) pos = data.spawn;
      p.x = pos[0]; p.y = pos[1]; p.hp = Math.min(p.hp, p.maxHp); if (p.hp <= 0) p.hp = Math.max(1, Math.round(p.maxHp * 0.5)); p.mp = Math.min(p.mp, p.maxMana);
      if (!opts.keepCheckpoint) prog.checkpoint = { zone: zoneId, x: data.spawn[0], y: data.spawn[1] };
      // reset transient arrays
      this.enemies = zone.spawnedEnemies; this.boss = zone.spawnedBoss; this.bossFightStarted = false;
      this.projectiles = []; this.pickups = []; this.telegraphs = []; this.slashes = []; this.rings = []; this.particles = []; this.floaters = []; this.delayed = [];
      this.interactTarget = null; this.flow = null; this.flowTimer = 0; this.lastCombat = this.time - 10; this.aimTarget = null;
      zone.gateClosed = false; this.boss = zone.spawnedBoss;
      if (this.boss) { this.boss.active = false; this.boss.state = 'dormant'; }
      this.audio.setTheme(zoneId === 'hub' ? 0 : data.chapter);
      // camera snap
      const w = art.iso(p.x, p.y); this.camera.x = w.x; this.camera.y = w.y - 18; this.camera.shake = 0;
      this.state.progress.flags['visited_' + zoneId] = true;
      // auto final choice if loading after final boss
      if (zoneId === 'cathedral' && prog.bosses.cathedral && !prog.ending && !opts.noAutoChoice) {
        this.delayed.push({ t: 1.2, fn: () => { if (!this.state.progress.ending && this.scene === 'world') this.openFinalChoice(); } });
      }
      if (this.ui) { this.ui.hideBossBar(); this.ui.refreshHUD(); }
    }

    buildContent(zone) {
      const data = zone.data, prog = this.state.progress, zid = zone.id;
      // NPCs
      for (const npc of data.npcs || []) {
        const n = { type: 'npc', id: npc.id, x: npc.x, y: npc.y, label: npc.id === 'aldric' ? 'Porozmawiaj z Mistrzem Aldrikiem' : 'Porozmawiaj z Mirą', radius: 1.95, npc };
        zone.npcs.push(n); zone.interactables.push(n);
      }
      // shrine
      if (data.shrine) zone.interactables.push({ type: 'shrine', x: data.shrine.x, y: data.shrine.y, label: 'Odpocznij przy kapliczce', radius: 1.95 });
      // chests (w miasteczku skrzynia jest jednorazowa, w lochach należy do instancji)
      for (const c of data.chests || []) {
        const opened = zid === 'hub' ? !!prog.chests[c.key] : false;
        const obj = { type: 'chest', key: c.key, x: c.x, y: c.y, data: c, opened, done: opened, label: 'Otwórz skrzynię', radius: 1.65 };
        zone.chests.push(obj); zone.interactables.push(obj);
      }
      // echoes
      (data.echoes || []).forEach((e, idx) => {
        const done = !!(prog.echoes[zid] && prog.echoes[zid][idx]);
        const obj = { type: 'echo', x: e.x, y: e.y, index: idx, done, label: 'Wsłuchaj się w echo', radius: 1.6 };
        zone.echoes.push(obj); zone.interactables.push(obj);
      });
      // portal
      zone.portalActive = false;
      const portalOk = data.portal && (zid === 'hub' || prog.bosses[zid]);
      if (portalOk) this.addPortalInteract(zone);

      // enemies
      const tier = data.tier || 1, list = [];
      for (const en of data.enemies || []) { const e = this.spawnEnemy(en[0], en[1], en[2], { elite: !!en[3] }); if (e) list.push(e); }
      zone.spawnedEnemies = list;
      // boss
      zone.spawnedBoss = null;
      if (data.bossSpawn || data.boss) {
        const bd = CG.data.bosses[zid];
        if (bd && !prog.bosses[zid]) {
          const bs = data.bossSpawn || [(data.rooms.find(r => r.kind === 'boss').x + 2), (data.rooms.find(r => r.kind === 'boss').y + 2)];
          zone.spawnedBoss = this.createBoss(bd, bs[0], bs[1]);
        }
      }
    }
    addPortalInteract(zone) {
      if (zone.interactables.some(i => i.type === 'portal')) return;
      const p = zone.data.portal; if (!p) return;
      zone.portalActive = true;
      const exit = zone.id !== 'hub';
      zone.interactables.push({
        type: 'portal', x: p.x, y: p.y, target: exit ? 'hub' : p.target,
        label: exit ? 'Wróć przez portal do Popielnej Przystani' : 'Przejdź przez portal: ' + p.label, radius: 1.95
      });
    }

    /* ── Kollizje i pole przepływu ──────────────────────── */
    cellBlocked(cx, cy) {
      const z = this.zone; if (!z) return true;
      if (cx < 0 || cy < 0 || cx >= z.cols || cy >= z.rows) return true;
      if (!z.floor[cy][cx]) return true;
      const k = cx + ',' + cy;
      if (z.obstacles.has(k)) return true;
      if (z.gateClosed && z.gateSet.has(k)) return true;
      return false;
    }
    canStand(x, y, r = 0.28) {
      const z = this.zone; if (!z) return false;
      const minx = Math.floor(x - r + 0.0001), maxx = Math.floor(x + r - 0.0001), miny = Math.floor(y - r + 0.0001), maxy = Math.floor(y + r - 0.0001);
      for (let cy = miny; cy <= maxy; cy++) for (let cx = minx; cx <= maxx; cx++) {
        if (this.cellBlocked(cx, cy)) return false;
      }
      return true;
    }
    tryMove(ent, dx, dy) {
      const r = ent.r || 0.3; let moved = false;
      if (dx && this.canStand(ent.x + dx, ent.y, r)) { ent.x += dx; moved = true; }
      if (dy && this.canStand(ent.x, ent.y + dy, r)) { ent.y += dy; moved = true; }
      return moved;
    }
    hasLOS(x1, y1, x2, y2) {
      let x = Math.round(x1), y = Math.round(y1); const tx = Math.round(x2), ty = Math.round(y2);
      let dx = Math.abs(tx - x), dy = Math.abs(ty - y), sx = x < tx ? 1 : -1, sy = y < ty ? 1 : -1, err = dx - dy, guard = 0;
      while (guard++ < 80) {
        if (x === tx && y === ty) return true;
        if ((x !== Math.round(x1) || y !== Math.round(y1)) && this.cellBlocked(x, y)) return false;
        const e2 = 2 * err; if (e2 > -dy) { err -= dy; x += sx; } if (e2 < dx) { err += dx; y += sy; }
      }
      return false;
    }
    computeFlow() {
      const z = this.zone, p = this.state.player, cols = z.cols, rows = z.rows, dist = new Int16Array(cols * rows).fill(-1);
      const sx = Math.max(0, Math.min(cols - 1, Math.round(p.x))), sy = Math.max(0, Math.min(rows - 1, Math.round(p.y)));
      const qx = new Int16Array(cols * rows), qy = new Int16Array(cols * rows); let h = 0, t = 0;
      if (!this.cellBlocked(sx, sy)) { dist[sy * cols + sx] = 0; qx[t] = sx; qy[t] = sy; t++; }
      while (h < t) {
        const x = qx[h], y = qy[h]; h++; const d = dist[y * cols + x];
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
          const idx = ny * cols + nx; if (dist[idx] !== -1) continue;
          if (this.cellBlocked(nx, ny)) continue;
          dist[idx] = d + 1; qx[t] = nx; qy[t] = ny; t++;
        }
      }
      this.flow = dist; this.flowCols = cols;
    }
    flowDir(e) {
      const z = this.zone; if (!this.flow) return null;
      const cols = this.flowCols, rows = z.rows;
      const cx = Math.max(0, Math.min(cols - 1, Math.round(e.x))), cy = Math.max(0, Math.min(rows - 1, Math.round(e.y)));
      let cur = this.flow[cy * cols + cx]; if (cur < 0) return null;
      let best = null, bestD = cur + 0.01;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue; const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
        const idx = ny * cols + nx, d = this.flow[idx]; if (d < 0 || d >= bestD) continue;
        if (dx && dy && (this.cellBlocked(cx + dx, cy) || this.cellBlocked(cx, cy + dy))) continue;
        bestD = d; best = [nx, ny];
      }
      if (!best) return null;
      const vx = best[0] - e.x, vy = best[1] - e.y, l = Math.hypot(vx, vy) || 1; return { x: vx / l, y: vy / l };
    }

    /* ── Zapis / wczytanie ─────────────────────────────── */
    hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
    saveGame() {
      if (!this.state || this.scene !== 'world') return false;
      try {
        const p = this.state.player;
        const player = { x: p.x, y: p.y, level: p.level, xp: p.xp, hp: Math.round(p.hp), mp: Math.round(p.mp), gold: p.gold, potions: p.potions, inventory: p.inventory, equipment: p.equipment };
        if (this.boss && this.boss.active) {
          const cp = this.state.progress.checkpoint; if (cp && cp.zone === this.state.zoneId) { player.x = cp.x; player.y = cp.y; }
        }
        const pack = { version: 1, savedAt: Date.now(), zoneId: this.state.zoneId, state: { version: 1, player, progress: this.state.progress, stats: this.state.stats, settings: this.state.settings } };
        localStorage.setItem(SAVE_KEY, JSON.stringify(pack));
        this.lastSave = Date.now(); return true;
      } catch (e) { return false; }
    }
    loadSave() { try { const raw = localStorage.getItem(SAVE_KEY); if (!raw) return null; const d = JSON.parse(raw); if (!d || !d.state) return null; return d; } catch (e) { return null; } }
    saveInfo() { const d = this.loadSave(); if (!d) return null; return { zoneId: d.zoneId, savedAt: d.savedAt, level: d.state.player.level, chapter: d.state.progress.chapter, ending: d.state.progress.ending }; }
    clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }

    /* ── Miasteczko i instancje lochów ──────────────────── */
    dungeonUnlocked(zoneId) {
      if (!this.state || !CG.data.zones[zoneId]) return false;
      if (zoneId === 'hub') return true;
      const order = ['crypt', 'grove', 'forge', 'citadel', 'cathedral'];
      const i = order.indexOf(zoneId); if (i < 0) return false;
      if (i === 0) return !!this.state.progress.flags.aldric_met;
      return !!this.state.progress.bosses[order[i - 1]];
    }
    nextDungeon() {
      const order = ['crypt', 'grove', 'forge', 'citadel', 'cathedral'];
      for (const zid of order) if (this.dungeonUnlocked(zid) && !this.state.progress.bosses[zid]) return zid;
      return null;
    }
    enterTown(opts = {}) {
      this.scene = 'world';
      if (!this.zone || this.zone.id !== 'hub') this.enterZone('hub', { noAutoChoice: true, keepCheckpoint: true });
      this.state.zoneId = 'hub';
      const sp = CG.data.zones.hub.spawn, p = this.state.player;
      p.x = sp[0]; p.y = sp[1];
      this.resetTransient(p); this.recalcStats();
      this.enemies = []; this.boss = null; this.bossFightStarted = false; this.interactTarget = null;
      this.projectiles = []; this.pickups = []; this.telegraphs = []; this.slashes = []; this.rings = []; this.particles = []; this.floaters = []; this.delayed = [];
      this.instance = null; this.mode = 'town'; this.transitioning = false;
      this.audio.setTheme(0);
      if (this.ui) { this.ui.hideTitle(); this.ui.hideBossBar(); this.ui.hideDeath(); this.ui.showTown(); }
      if (!opts.noSave) this.saveGame();
    }
    startInstance(zoneId, opts = {}) {
      const data = CG.data.zones[zoneId]; if (!data || zoneId === 'hub') return null;
      this.enterZone(zoneId, { noAutoChoice: true, keepCheckpoint: true, pos: opts.pos || null });
      const prog = this.state.progress;
      // instancja zawsze zaczyna ze świeżymi skrzyniami i wrogami
      for (const ch of this.zone.chests) { ch.opened = false; ch.done = false; }
      this.zone.interactables = this.zone.interactables.filter(i => i.type !== 'portal');
      this.zone.portalActive = false;
      if (prog.bosses[zoneId] && data.portal) this.addPortalInteract(this.zone);
      const code = '#' + String(1000 + Math.floor(Math.random() * 9000));
      this.instance = {
        code, zoneId, startedAt: this.time, enemiesTotal: this.enemies.length,
        chestsTotal: this.zone.chests.length, cleared: !!prog.bosses[zoneId]
      };
      this.mode = null;
      return this.instance;
    }
    enterDungeon(zoneId) {
      if (this.transitioning || !this.state) return false;
      if (!CG.data.zones[zoneId] || zoneId === 'hub') return false;
      if (!this.dungeonUnlocked(zoneId)) {
        const order = ['crypt', 'grove', 'forge', 'citadel', 'cathedral'], i = order.indexOf(zoneId);
        const msg = i <= 0 ? 'Najpierw porozmawiaj z Mistrzem Aldrikiem w karczmie.' : `Najpierw pokonaj strażnika: ${CG.data.bosses[order[i - 1]].name}.`;
        if (this.ui) this.ui.showToast(msg, 'red');
        this.audio.sfx('error'); return false;
      }
      this.transitioning = true; this.mode = 'transition';
      this.audio.sfx('portal');
      const swap = () => {
        this.startInstance(zoneId);
        this.transitioning = false; this.mode = null;
        const zd = CG.data.zones[zoneId];
        if (this.ui) {
          this.ui.hideTown(); this.ui.showHUD();
          this.ui.showZoneBanner(zd.chapterNo + ' • Instancja ' + this.instance.code, zd.name, zd.tagline);
          this.ui.showToast(`Nowa instancja: ${zd.name}. Wrogowie i skrzynie zostały odświeżone.`, 'teal');
          this.ui.refreshHUD();
        }
        this.saveGame();
        const first = !this.state.progress.flags['story_' + zoneId] && CG.data.zoneEnter[zoneId];
        if (first) { this.state.progress.flags['story_' + zoneId] = true; this.openDialogue(CG.data.zoneEnter[zoneId]); }
      };
      if (this.ui && this.ui.fadeThrough) this.ui.fadeThrough(swap); else swap();
      return true;
    }
    exitDungeon() {
      if (this.transitioning || !this.state || this.state.zoneId === 'hub') return;
      this.transitioning = true; this.mode = 'transition';
      this.audio.sfx('portal');
      const was = CG.data.zones[this.state.zoneId];
      const swap = () => {
        this.enterTown({ fromDungeon: true, noSave: true });
        this.transitioning = false;
        if (this.ui) {
          this.ui.showZoneBanner('Popielna Przystań', 'Miasteczko', 'Ostatnie światło przed nocą');
          this.ui.showToast(was ? `Wracasz z wyprawy: ${was.name}.` : 'Wracasz do miasteczka.', 'teal');
          this.ui.refreshTown();
        }
        this.saveGame();
      };
      if (this.ui && this.ui.fadeThrough) this.ui.fadeThrough(swap); else swap();
    }
    townAction(id) {
      if (!this.state || this.scene !== 'world' || this.state.zoneId !== 'hub' || this.mode !== 'town') return;
      if (id === 'aldric') { this.talkNPC('aldric'); return; }
      if (id === 'mira') { this.talkNPC('mira'); return; }
      if (id === 'forge') { this.openPanel('inventory'); return; }
      if (id === 'portal') { this.openPanel('dungeons'); return; }
      if (id === 'chapel') { this.useShrine(); if (this.ui) this.ui.refreshTown(); return; }
      if (id === 'chest') {
        const c = this.zone && this.zone.chests.find(ch => ch.key === 'hub_smith');
        if (c && !c.opened) { this.openChest(c); if (this.ui) { this.ui.refreshTown(); this.ui.refreshHUD(); } }
        return;
      }
      if (id.startsWith('echo')) {
        const idx = parseInt(id.slice(4), 10), e = this.zone && this.zone.echoes[idx];
        if (e && !e.done) { this.collectEcho(e); if (this.ui) this.ui.refreshTown(); }
      }
    }

    beginNewGame() {
      this.state = this.createInitialState(); this.recalcStats(); this.resetTransient(this.state.player);
      this.state.player.hp = this.state.player.maxHp; this.state.player.mp = this.state.player.maxMana;
      this.scene = 'world'; this.mode = 'intro'; this.transitioning = false; this.instance = null;
      this.enterZone('hub', { keepCheckpoint: false, noAutoChoice: true });
      this.mode = 'intro';
      if (this.ui) {
        this.ui.hideTitle(); this.ui.hideTown(); this.ui.hideHUD();
        this.ui.showPrologue(() => {
          this.enterTown({ fromIntro: true, noSave: true });
          if (this.ui) {
            this.ui.showZoneBanner('Prolog', 'Popielna Przystań', 'Ostatnie światło przed nocą');
            this.ui.showToast('Nowy cel: Porozmawiaj z Mistrzem Aldrikiem w karczmie', 'gold');
          }
          this.saveGame();
        });
      }
    }
    continueGame() {
      const d = this.loadSave(); if (!d) return false;
      this.state = this.normalizeState(d.state); this.recalcStats(); this.resetTransient(this.state.player);
      this.scene = 'world'; this.mode = null; this.transitioning = false; this.instance = null;
      if (this.audio.enabled !== (this.state.settings.sound !== false)) { this.audio.enabled = this.state.settings.sound !== false; }
      const zid = CG.data.zones[d.zoneId] ? d.zoneId : 'hub';
      if (this.ui) this.ui.hideTitle();
      if (zid === 'hub') {
        this.enterTown({ fromLoad: true, noSave: true });
        if (this.ui) {
          this.ui.showZoneBanner('Popielna Przystań', 'Miasteczko', 'Ostatnie światło przed nocą');
          this.ui.showToast('Kronika została przywrócona.', 'gold');
        }
      } else {
        this.startInstance(zid, { pos: [this.state.player.x, this.state.player.y] });
        if (this.ui) {
          this.ui.hideTown(); this.ui.showHUD();
          const zd = CG.data.zones[zid];
          this.ui.showZoneBanner('Instancja ' + this.instance.code, zd.name, zd.tagline);
          this.ui.showToast('Kronika przywrócona. Wracasz do instancji.', 'gold');
          this.ui.refreshHUD();
        }
      }
      return true;
    }
    toTitle() {
      if (this.scene === 'world' && !this.state?.progress?.ending) this.saveGame();
      this.scene = 'title'; this.mode = null; this.transitioning = false; this.boss = null; this.zone = null; this.instance = null;
      this.audio.setTheme(0);
      if (this.ui) { this.ui.closeAllOverlays(); this.ui.hideTown(); this.ui.hideHUD(); this.ui.showTitle(); }
    }

    travelTo(zoneId, opts = {}) {
      if (this.transitioning) return;
      if (zoneId === 'hub') { this.enterTown({ fromTravel: true }); return; }
      this.transitioning = true; this.mode = 'transition';
      if (this.audio) this.audio.sfx('portal');
      const swap = () => {
        this.enterZone(zoneId, opts);
        this.transitioning = false; this.mode = null;
        if (this.ui) { this.ui.hideTown(); this.ui.showHUD(); }
        const zd = CG.data.zones[zoneId];
        if (this.ui) this.ui.showZoneBanner(zd.chapterNo, zd.name, zd.tagline);
        this.saveGame();
        const first = !this.state.progress.flags['story_' + zoneId] && CG.data.zoneEnter[zoneId];
        if (first) { this.state.progress.flags['story_' + zoneId] = true; this.openDialogue(CG.data.zoneEnter[zoneId]); }
        if (this.ui) this.ui.refreshHUD();
      };
      if (this.ui && this.ui.fadeThrough) this.ui.fadeThrough(swap); else swap();
    }
    respawn() {
      if (this.transitioning) return;
      if (!this.state) return;
      this.transitioning = true; this.mode = 'transition';
      const swap = () => {
        const p = this.state.player;
        p.hp = Math.max(1, Math.round(p.maxHp * 0.65)); p.mp = Math.max(1, Math.round(p.maxMana * 0.5)); p.gold = Math.floor(p.gold * 0.9);
        this.enterTown({ respawn: true, noSave: true });
        this.transitioning = false;
        if (this.ui) {
          this.ui.hideDeath();
          this.ui.showZoneBanner('Kaplica Iskry', 'Popielna Przystań', 'Powstajesz z popiołu');
          this.ui.showToast('Powstajesz w kaplicy. Instancja przepadła, część złota również.', 'red');
          this.ui.refreshTown();
        }
        this.saveGame();
      };
      if (this.ui && this.ui.fadeThrough) this.ui.fadeThrough(swap); else swap();
    }

    /* ── Dialogi i akcje ───────────────────────────────── */
    openDialogue(lines, onEnd) {
      if (!lines || !lines.length) { if (onEnd) onEnd(); return; }
      const returnMode = this.mode === 'town' ? 'town' : null;
      if (returnMode) this._dialogueReturn = 'town';
      this.mode = 'dialogue';
      this.ui.openDialogue(lines, {
        onEnd: () => {
          const back = this._dialogueReturn || returnMode;
          this._dialogueReturn = null;
          this.mode = back === 'town' && this.state && this.state.zoneId === 'hub' ? 'town' : null;
          if (this.mode === 'town' && this.ui) this.ui.showTown();
          if (onEnd) onEnd();
        },
        onAction: (action) => {
          const back = this._dialogueReturn || returnMode;
          this._dialogueReturn = null;
          this.mode = back === 'town' && this.state && this.state.zoneId === 'hub' ? 'town' : null;
          this.handleDialogueAction(action);
        }
      });
    }
    handleDialogueAction(action) {
      if (typeof action === 'function') { action(this); return; }
      if (!action || action === 'close') return;
      if (action.startsWith('ending:')) { this.finishEnding(action.split(':')[1]); return; }
      switch (action) {
        case 'shop': this.openShop(); break;
        case 'aldric_lore': this.state.progress.lore.zakon = true; this.openDialogue(CG.data.hubLines.aldricLore); break;
        case 'aldric_hint': {
          const ch = this.state.progress.chapter;
          const txt = ch === 0 ? 'Portal stoi na północ od placu, w dawnej Bramie. Uważaj na cienie — nie wszystkie są głodne. Niektóre tylko tęsknią.' : (CG.data.hubLines.aldricLater[ch] ? CG.data.hubLines.aldricLater[ch][0].text : 'Idź przed siebie. Iskra nie prowadzi tych, którzy stoją w miejscu.');
          this.openDialogue([{ speaker: 'aldric', text: txt }]); break;
        }
        case 'mira_lore': this.state.progress.lore.mira = true; this.openDialogue(CG.data.hubLines.miraLore); break;
        default: break;
      }
    }
    openPanel(tab) {
      if (this.scene !== 'world' || !this.state) return;
      const inTown = this.mode === 'town';
      if (this.mode !== null && !inTown) return;
      this.panelReturnMode = (inTown || this.state.zoneId === 'hub') ? 'town' : null;
      this.mode = 'panel';
      this.ui.openPanel(tab || 'inventory');
    }
    openShop() {
      const ch = Math.max(1, this.state.progress.chapter || 1);
      if (!this.state.progress.shop) this.state.progress.shop = CG.data.items.makeShop(ch, Math.random);
      this.panelReturnMode = this.state.zoneId === 'hub' ? 'town' : null;
      this.mode = 'panel';
      this.ui.openPanel('shop');
    }
    openFinalChoice() {
      if (this.mode || this.state.progress.ending) return;
      this.state.progress.flags.finalChoiceSeen = true;
      const echoes = this.echoCount(), total = this.totalEchoes();
      const lines = [
        { speaker: 'lumen', text: 'To już koniec, Aidenie. Korona leży u twoich stóp i... czeka. Wciąż mówi. Słyszę ją nawet teraz.' },
        { speaker: 'hero', text: 'Mówi, że mogę wszystko naprawić. Że wystarczy ją włożyć. Że będę lepszym królem niż Malachar.' },
        { speaker: 'lumen', text: 'Zawsze tak mówi. Zniszcz ją — a noc się skończy. Przyjmij ją — a ty ją skończysz. Ale... słyszysz te głosy? To echa, które zebrałeś. Gdyby było ich dość, moglibyśmy spróbować czegoś zupełnie nowego.' },
        { speaker: 'lumen', text: `Co wybierasz, Aidenie? (Zebrane echa: ${echoes}/${total} — Nowa Aurora wymaga co najmniej 12)`, choices: [
          { label: 'Zniszcz Koronę', hint: 'Niech noc się skończy.', action: 'ending:destroy' },
          { label: 'Przyjmij Koronę', hint: 'Zostań strażnikiem nowej ery.', action: 'ending:crown' },
          { label: 'Rozpal Nową Aurorę', hint: echoes >= 12 ? 'Pozwól echom przemówić.' : 'Potrzebujesz co najmniej 12 ech.', action: 'ending:aurora', disabled: echoes < 12 }
        ] }
      ];
      this.openDialogue(lines);
    }
    finishEnding(kind) {
      if (!CG.data.endings[kind]) return;
      if (kind === 'aurora' && this.echoCount() < 12) return;
      const prog = this.state.progress; prog.ending = kind; prog.completed = true; prog.chapter = 6; prog.lore.korona = true;
      this.audio.sfx('victory'); this.audio.setTheme(0);
      this.mode = 'ending';
      this.panelReturnMode = null;
      this.saveGame();
      if (this.ui) this.ui.showEnding(kind);
    }
  }
  CG.Game = Game;
  CG.SAVE_KEY = SAVE_KEY;
})();
