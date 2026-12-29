/* Pikselowe Krainy — main game controller, UI runtime and save system. */
(function () {
  'use strict';
  const D = window.DATA, PX = window.PX, Scenes = window.Scenes, Icons = window.Icons;
  if (!D || !PX || !Scenes || !Icons) { console.error('Brak modułów gry.'); return; }
  const { ITEMS, ORDER, SKILLS, SKILL_ORDER, NODES, RECIPES, SEEDS, SEED_BY_ID, PLOT_UNLOCK, BREED, BREED_BY_ID, ZONES, ENEMY_BY_ID, QUESTS, BLESSINGS, ACHIEVEMENTS, NAV, TABS, CAT_NAMES, RARITY_NAMES } = D;

  const SAVE_KEY = 'pikselowe-krainy-save-v1';
  const MAX_LEVEL = D.MAX_LEVEL || 300;
  const MAX_LEVEL_XP = Math.max(0, Math.round((D.xpForLevel ? D.xpForLevel(MAX_LEVEL) : 24 * Math.pow(MAX_LEVEL, 1.6)) - 1));
  const MAX_OFFLINE = 8 * 3600;
  const GATHER_SCENE = { wood: 'forest', mining: 'mine', fishing: 'lake' };
  const CRAFT_SCENE = { cooking: 'kitchen', smithing: 'forge', brewing: 'brewery' };
  const SCENE_BADGES = {
    forest: ['axe', 'Puszcza'], mine: ['pick', 'Kopalnia'], lake: ['fish', 'Jezioro'],
    kitchen: ['pot', 'Kuchnia'], forge: ['anvil', 'Kuźnia'], brewery: ['flask', 'Warzelnia'],
    farm: ['sprout', 'Pole uprawne'], pasture: ['paw', 'Zagroda'], camp: ['logo', 'Obozowisko'], market: ['cart', 'Targ']
  };
  const RARITY_CHIP = { common: '', uncommon: 'good', rare: 'violet', epic: 'gold', legendary: 'legendary' };

  /* ---------- tiny helpers ---------- */
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const randInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const rand = (a, b) => a + Math.random() * (b - a);
  const icon = (id, cls) => Icons.html(id, cls || '');
  const tile = (iconId, cls) => `<span class="ico-tile ${cls || ''}">${icon(iconId)}</span>`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => Math.round(n).toLocaleString('pl-PL');
  const fmtSec = sec => { const v = Math.round(sec * 10) / 10; return (v % 1 === 0 ? v : v.toFixed(1).replace('.', ',')) + ' s'; };
  function fmtTime(sec) {
    sec = Math.max(0, sec);
    if (sec < 10) return (Math.ceil(sec * 10) / 10).toFixed(1).replace('.', ',') + ' s';
    if (sec < 60) return Math.ceil(sec) + ' s';
    const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    if (m < 60) return `${m}:${String(s).padStart(2, '0')}`;
    return `${Math.floor(m / 60)} godz. ${m % 60} min`;
  }
  function fmtDuration(sec) {
    sec = Math.max(0, Math.round(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    if (h > 0) return `${h} godz. ${m} min`;
    if (m > 0) return `${m} min ${s} s`;
    return `${s} s`;
  }
  const fmtClock = ms => { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const perfNow = () => performance.now();

  /* ---------- state ---------- */
  function newState() {
    const st = {
      version: 1,
      name: 'Wędrowiec',
      title: 'Poszukiwacz przygód',
      avatar: PX.AVATAR_DEFAULT || 'wanderer',
      gold: 12,
      sparks: 0,
      lvl: {}, xp: {},
      inv: { rusty_sword: 1, cloth_tunic: 1, bread: 2, wheat_seed: 3 },
      equipped: { weapon: 'rusty_sword', armor: 'cloth_tunic', trinket: null },
      seen: {},
      task: null,
      buffs: [],
      farm: { plots: [null, null, null, null, null, null] },
      breed: {},
      quests: { done: [] },
      achievements: { claimed: [] },
      daily: { lastClaim: '', streak: 0 },
      counters: { obtained: {}, crafted: {}, enemyKills: {}, kills: 0, harvests: 0, breedCollected: 0 },
      blessings: { wisdom: 0, haste: 0, fortune: 0 },
      stats: { xpTotal: 0, goldTotal: 0, kills: 0, playSec: 0, created: Date.now() },
      log: [],
      settings: { sound: true, autoEat: true, fx: true },
      ui: { view: 'gather', tabs: { gather: 'wood', craft: 'cooking', farm: 'farming', combat: 'hunt', journey: 'quests', online: 'guilds' }, selectedSeed: 'wheat_seed', shopTab: 'seeds', colFilter: 'all', zone: 'forest' },
      lastSeen: Date.now()
    };
    SKILL_ORDER.forEach(sk => { st.lvl[sk] = 1; st.xp[sk] = 0; });
    BREED.forEach(b => { st.breed[b.id] = { count: 0, auto: false, cycleEnd: 0, cycleStart: 0, cycleCount: 0, notified: false }; });
    Object.keys(st.inv).forEach(id => { st.seen[id] = true; });
    st.log.push({ t: Date.now(), text: 'Witaj w Pikselowych Krainach! Wybierz zajęcie i pozwól, by wyprawa potoczyła się sama.', type: 'gold' });
    return st;
  }

  function sanitizeTask(t) {
    if (!t || typeof t !== 'object') return null;
    if (t.kind === 'gather') {
      const list = NODES[t.skill]; const node = list && list.find(n => n.id === t.nodeId);
      if (!node) return null;
      return { kind: 'gather', skill: t.skill, nodeId: node.id, prog: clamp(Number(t.prog) || 0, 0, node.dur), dur: node.dur };
    }
    if (t.kind === 'craft') {
      const list = RECIPES[t.skill]; const rec = list && list.find(r => r.id === t.recipeId);
      if (!rec) return null;
      const paid = (t.paid && typeof t.paid === 'object') ? Object.assign({}, t.paid) : Object.assign({}, rec.in);
      return { kind: 'craft', skill: t.skill, recipeId: rec.id, prog: clamp(Number(t.prog) || 0, 0, rec.dur), dur: rec.dur, paid };
    }
    if (t.kind === 'combat') {
      const e = ENEMY_BY_ID[t.enemyId], z = ZONES.find(x => x.id === t.zoneId);
      if (!e || !z) return null;
      const b = t.battle || {};
      const battle = {
        enemyHp: clamp(Number(b.enemyHp) || 0, 0, e.hp), heroHp: Math.max(0, Number(b.heroHp) || 0),
        heroCd: Math.max(0, Number(b.heroCd) || 0.5), enemyCd: Math.max(0, Number(b.enemyCd) || 0.8),
        spawnCd: Math.max(0, Number(b.spawnCd) || 0), respawnCd: Math.max(0, Number(b.respawnCd) || 0), autoEatCd: 0
      };
      if (battle.heroHp <= 0 && battle.respawnCd <= 0) battle.respawnCd = 2.5;
      if (battle.enemyHp <= 0 && battle.respawnCd <= 0) { battle.enemyHp = e.hp; battle.spawnCd = 0.4; }
      return { kind: 'combat', skill: 'combat', zoneId: z.id, enemyId: e.id, battle };
    }
    return null;
  }

  function loadGame() {
    let raw = null;
    try { raw = localStorage.getItem(SAVE_KEY); } catch (err) { raw = null; }
    if (!raw) return newState();
    try {
      const d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return newState();
      const def = newState();
      const s = Object.assign(def, d);
      s.lvl = Object.assign({}, def.lvl, d.lvl || {});
      s.xp = Object.assign({}, def.xp, d.xp || {});
      SKILL_ORDER.forEach(sk => {
        const lv = Number(s.lvl[sk]);
        if (!isFinite(lv) || lv < 1) s.lvl[sk] = 1;
        else s.lvl[sk] = Math.min(MAX_LEVEL, Math.floor(lv));
        const xp = Number(s.xp[sk]);
        if (!isFinite(xp) || xp < 0) s.xp[sk] = 0;
        else {
          s.xp[sk] = Math.floor(xp);
          if (s.lvl[sk] >= MAX_LEVEL) s.xp[sk] = Math.min(s.xp[sk], MAX_LEVEL_XP);
        }
      });
      s.inv = Object.assign({}, d.inv || {});
      Object.keys(s.inv).forEach(id => { if (!ITEMS[id] || !(s.inv[id] > 0)) delete s.inv[id]; else s.inv[id] = Math.floor(s.inv[id]); });
      s.seen = Object.assign({}, d.seen || {});
      Object.keys(s.inv).forEach(id => { s.seen[id] = true; });
      s.equipped = Object.assign({ weapon: null, armor: null, trinket: null }, d.equipped || {});
      ['weapon', 'armor', 'trinket'].forEach(slot => {
        const id = s.equipped[slot];
        if (!id || !ITEMS[id] || !ITEMS[id].gear || ITEMS[id].gear.slot !== slot || !s.inv[id]) s.equipped[slot] = null;
      });
      s.counters = Object.assign({ obtained: {}, crafted: {}, enemyKills: {}, kills: 0, harvests: 0, breedCollected: 0 }, d.counters || {});
      s.counters.obtained = Object.assign({}, s.counters.obtained);
      s.counters.crafted = Object.assign({}, s.counters.crafted);
      s.counters.enemyKills = Object.assign({}, s.counters.enemyKills);
      ['kills', 'harvests', 'breedCollected'].forEach(k => {
        const n = Number(s.counters[k]);
        s.counters[k] = (isFinite(n) && n > 0) ? Math.floor(n) : 0;
      });
      s.blessings = Object.assign({ wisdom: 0, haste: 0, fortune: 0 }, d.blessings || {});
      BLESSINGS.forEach(bl => { s.blessings[bl.id] = clamp(Math.floor(Number(s.blessings[bl.id]) || 0), 0, bl.max); });
      s.quests = Object.assign({ done: [] }, d.quests || {});
      if (!Array.isArray(s.quests.done)) s.quests.done = [];
      s.quests.done = Array.from(new Set(s.quests.done.filter(id => QUESTS.some(q => q.id === id))));
      s.achievements = Object.assign({ claimed: [] }, d.achievements || {});
      if (!Array.isArray(s.achievements.claimed)) s.achievements.claimed = [];
      s.achievements.claimed = Array.from(new Set(s.achievements.claimed.filter(id => ACHIEVEMENTS.some(a => a.id === id))));
      s.daily = Object.assign({ lastClaim: '', streak: 0 }, d.daily || {});
      s.daily.lastClaim = /^\d{4}-\d{2}-\d{2}$/.test(String(s.daily.lastClaim || '')) ? s.daily.lastClaim : '';
      s.daily.streak = clamp(Math.floor(Number(s.daily.streak) || 0), 0, 99999);
      const srcPlots = (d.farm && Array.isArray(d.farm.plots)) ? d.farm.plots.slice(0, 6) : [];
      while (srcPlots.length < 6) srcPlots.push(null);
      s.farm = { plots: srcPlots.map(p => (p && SEED_BY_ID[p.seedId] && typeof p.plantedAt === 'number' && typeof p.readyAt === 'number') ? { seedId: p.seedId, plantedAt: p.plantedAt, readyAt: Math.max(p.readyAt, p.plantedAt + 1000) } : null) };
      s.breed = {};
      BREED.forEach(b => {
        const src = (d.breed && d.breed[b.id]) ? d.breed[b.id] : {};
        const br = {
          count: clamp(Math.floor(Number(src.count) || 0), 0, b.max), auto: !!src.auto,
          cycleEnd: Number(src.cycleEnd) || 0, cycleStart: Number(src.cycleStart) || 0,
          cycleCount: Math.max(0, Math.floor(Number(src.cycleCount) || 0)), notified: false
        };
        if (!br.count) { br.auto = false; br.cycleEnd = 0; br.cycleStart = 0; br.cycleCount = 0; }
        if (br.cycleEnd > 0 && br.cycleStart <= 0) br.cycleStart = br.cycleEnd - b.cycle * 1000;
        if (br.cycleEnd > 0 && !br.cycleCount) br.cycleCount = br.count;
        s.breed[b.id] = br;
      });
      s.buffs = Array.isArray(d.buffs) ? d.buffs.filter(b => b && typeof b.until === 'number' && b.until > Date.now()).map(b => ({
        id: String(b.id || 'buff'), until: b.until, label: String(b.label || 'Wzmocnienie'),
        xp: Number(b.xp) || 0, speed: Number(b.speed) || 0, attack: Number(b.attack) || 0, luck: Number(b.luck) || 0, loot: Number(b.loot) || 0, gold: Number(b.gold) || 0
      })) : [];
      s.settings = Object.assign({ sound: true, autoEat: true, fx: true }, d.settings || {});
      s.ui = Object.assign({}, def.ui, d.ui || {});
      s.ui.tabs = Object.assign({}, def.ui.tabs, (d.ui && d.ui.tabs) || {});
      if (!NAV.some(n => n.id === s.ui.view)) s.ui.view = 'gather';
      Object.keys(TABS).forEach(view => { if (!TABS[view].some(t => t.id === s.ui.tabs[view])) s.ui.tabs[view] = TABS[view][0].id; });
      if (!SEED_BY_ID[s.ui.selectedSeed]) s.ui.selectedSeed = 'wheat_seed';
      if (!ZONES.some(z => z.id === s.ui.zone)) s.ui.zone = 'forest';
      if (!['seeds', 'blessings', 'premium', 'sell'].includes(s.ui.shopTab)) s.ui.shopTab = 'seeds';
      if (!['all', 'raw', 'rare', 'food', 'potion', 'gear', 'loot', 'card'].includes(s.ui.colFilter)) s.ui.colFilter = 'all';
      s.stats = Object.assign({ xpTotal: 0, goldTotal: 0, kills: 0, playSec: 0, created: Date.now() }, d.stats || {});
      s.log = Array.isArray(d.log) ? d.log.slice(0, 60).filter(x => x && typeof x.text === 'string') : [];
      if (typeof s.gold !== 'number' || !isFinite(s.gold) || s.gold < 0) s.gold = 0;
      if (typeof s.sparks !== 'number' || !isFinite(s.sparks) || s.sparks < 0) s.sparks = 0;
      s.gold = Math.floor(s.gold); s.sparks = Math.floor(s.sparks);
      s.name = (typeof d.name === 'string' && d.name.trim()) ? d.name.trim().slice(0, 18) : 'Wędrowiec';
      s.title = (typeof d.title === 'string' && d.title) ? d.title : 'Poszukiwacz przygód';
      s.avatar = PX.normalizeAvatar ? PX.normalizeAvatar(d.avatar) : 'wanderer';
      s.lastSeen = (typeof d.lastSeen === 'number' && isFinite(d.lastSeen)) ? d.lastSeen : Date.now();
      s.task = sanitizeTask(d.task);
      return s;
    } catch (err) { console.warn('Nie udało się wczytać zapisu:', err); return newState(); }
  }

  let state = loadGame();
  if (PX.setAvatar) PX.setAvatar(state.avatar);
  let offlineCtx = null;
  let lastSavedAt = 0;
  let saveTimer = null;

  function saveGame(manual) {
    state.lastSeen = Date.now();
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); lastSavedAt = Date.now(); }
    catch (err) { console.warn('Zapis nieudany:', err); if (manual) addToast('Nie udało się zapisać gry.', { type: 'warn', icon: 'info' }); }
    setSaveStatus(manual ? 'saved' : 'blink');
    if (window.Online && typeof window.Online.onLocalSave === 'function') { try { window.Online.onLocalSave(state); } catch (err) { /* ignore */ } }
  }
  function setSaveStatus(mode) {
    const txt = $('saveText'), dot = $('saveDot'); if (!txt || !dot) return;
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    if (mode === 'saving') { txt.textContent = 'Zapisywanie…'; dot.classList.add('saving'); return; }
    txt.textContent = 'Zapisano'; dot.classList.remove('saving');
    if (mode === 'blink') { dot.classList.add('saving'); saveTimer = setTimeout(() => { const d = $('saveDot'); if (d) d.classList.remove('saving'); saveTimer = null; }, 420); }
  }

  /* ---------- derived values ---------- */
  const xpNeed = D.xpForLevel || (lvl => Math.round(24 * Math.pow(lvl, 1.6)));
  const invCount = id => state.inv[id] || 0;
  const totalLevel = () => SKILL_ORDER.reduce((sum, sk) => sum + (state.lvl[sk] || 1), 0);
  const buffSum = stat => state.buffs.reduce((sum, b) => sum + (Number(b[stat]) || 0), 0);
  const onlineMod = k => (window.Online && typeof window.Online.mult === 'function') ? (Number(window.Online.mult(k)) || 1) : 1;
  const xpMult = () => (1 + 0.10 * (state.blessings.wisdom || 0) + buffSum('xp')) * onlineMod('xp');
  const speedMult = () => 1 + 0.07 * (state.blessings.haste || 0) + buffSum('speed');
  const goldMult = () => (1 + 0.12 * (state.blessings.fortune || 0) + buffSum('gold')) * onlineMod('gold');
  const luckValue = () => 0.04 * (state.blessings.fortune || 0) + buffSum('luck') + buffSum('loot');

  function invAddRaw(id, n) {
    if (!ITEMS[id] || !(n > 0)) return;
    state.inv[id] = (state.inv[id] || 0) + n;
    state.seen[id] = true;
  }
  function addItem(id, n, opts) {
    if (!ITEMS[id] || !(n > 0)) return 0;
    n = Math.floor(n);
    state.inv[id] = (state.inv[id] || 0) + n;
    state.counters.obtained[id] = (state.counters.obtained[id] || 0) + n;
    state.seen[id] = true;
    if (offlineCtx) offlineCtx.items[id] = (offlineCtx.items[id] || 0) + n;
    return n;
  }
  function removeItem(id, n) {
    const have = state.inv[id] || 0;
    if (have < n || n <= 0) return false;
    if (have === n) {
      delete state.inv[id];
      Object.keys(state.equipped).forEach(slot => { if (state.equipped[slot] === id) state.equipped[slot] = null; });
    } else state.inv[id] = have - n;
    return true;
  }
  function payCost(cost) {
    for (const id of Object.keys(cost)) if (invCount(id) < cost[id]) return false;
    for (const id of Object.keys(cost)) removeItem(id, cost[id]);
    return true;
  }
  function canAfford(cost) { return Object.keys(cost).every(id => invCount(id) >= cost[id]); }
  function addGold(n) {
    n = Math.max(0, Math.round(n));
    state.gold += n;
    state.stats.goldTotal = (state.stats.goldTotal || 0) + n;
    if (offlineCtx) offlineCtx.gold += n;
    return n;
  }
  function equippedItem(slot) { const id = state.equipped[slot]; return id ? ITEMS[id] : null; }
  function gearStats() {
    let atk = 0, def = 0, hp = 0, crit = 0;
    ['weapon', 'armor', 'trinket'].forEach(slot => {
      const it = equippedItem(slot);
      if (it && it.gear) { atk += it.gear.atk || 0; def += it.gear.def || 0; hp += it.gear.hp || 0; crit += it.gear.crit || 0; }
    });
    return { atk, def, hp, crit };
  }
  function heroStats() {
    const lvl = state.lvl.combat || 1, g = gearStats();
    const maxHp = Math.round(70 + (lvl - 1) * 12 + g.hp);
    const atkBase = 6 + (lvl - 1) * 2 + g.atk;
    const def = Math.round((lvl - 1) * 0.8 + g.def);
    const crit = Math.min(0.6, 0.05 + g.crit);
    const atk = Math.round(atkBase * (1 + buffSum('attack')));
    return { maxHp, atkBase, atk, def, crit };
  }
  function gearStatText(it) {
    if (!it || !it.gear) return '';
    const g = it.gear, p = [];
    if (g.atk) p.push(`+${g.atk} ataku`);
    if (g.def) p.push(`+${g.def} obrony`);
    if (g.hp) p.push(`+${g.hp} HP`);
    if (g.crit) p.push(`+${Math.round(g.crit * 100)}% kryta`);
    return p.join(', ');
  }

  /* ---------- xp, buffs, log, toasts ---------- */
  function addXp(skill, base) {
    if (!SKILLS[skill]) return 0;
    const gain = Math.max(1, Math.round(base * xpMult()));
    state.xp[skill] = (state.xp[skill] || 0) + gain;
    state.stats.xpTotal = (state.stats.xpTotal || 0) + gain;
    if (offlineCtx) offlineCtx.xp += gain;
    let ups = 0;
    while (state.lvl[skill] < MAX_LEVEL && state.xp[skill] >= xpNeed(state.lvl[skill])) {
      state.xp[skill] -= xpNeed(state.lvl[skill]);
      state.lvl[skill]++;
      ups++;
      if (offlineCtx) offlineCtx.levels.push(`${SKILLS[skill].name} → ${state.lvl[skill]}`);
    }
    if (state.lvl[skill] >= MAX_LEVEL) state.xp[skill] = Math.min(state.xp[skill], Math.max(0, xpNeed(MAX_LEVEL) - 1));
    if (ups && !offlineCtx) {
      const lv = state.lvl[skill];
      addToast(`Nowy poziom: ${SKILLS[skill].name} (${lv})!`, { type: 'level', icon: SKILLS[skill].icon });
      addLog(`Awans: ${SKILLS[skill].name} osiąga poziom ${lv}.`, 'gold');
      floatFx(`+Poziom ${lv}`, 'xp', window.innerWidth / 2, 120);
      sound('level');
      markDirty({ panel: true, right: true, profile: true, hero: true, nav: true, top: true, mobile: true });
    }
    return gain;
  }

  function addBuff(item) {
    if (!item || !item.buff) return;
    const b = item.buff;
    state.buffs = state.buffs.filter(x => x.id !== item.id);
    state.buffs.push({
      id: item.id, label: b.label || 'Wzmocnienie', until: Date.now() + b.dur * 1000,
      xp: b.xp || 0, speed: b.speed || 0, attack: b.attack || 0, luck: b.luck || 0, loot: b.loot || 0, gold: b.gold || 0
    });
  }
  function expireBuffs(now, silent) {
    if (!state.buffs || !state.buffs.length) return false;
    const keep = state.buffs.filter(b => b.until > now);
    if (keep.length === state.buffs.length) return false;
    const removed = state.buffs.length - keep.length;
    state.buffs = keep;
    if (!silent && !offlineCtx) {
      addLog(removed > 1 ? `Wygasło wzmocnień: ${removed}.` : 'Wzmocnienie wygasło.', '');
      markDirty({ top: true, mobile: true, panel: true, right: true });
    }
    return true;
  }

  function addLog(text, type) {
    if (offlineCtx) return;
    state.log.unshift({ t: Date.now(), text: String(text), type: type || '' });
    if (state.log.length > 60) state.log.length = 60;
    markDirty({ right: true });
  }
  function addToast(text, opts) {
    opts = opts || {};
    const root = $('toasts'); if (!root) return;
    while (root.children.length >= 4) root.removeChild(root.firstChild);
    const el = document.createElement('div');
    el.className = 'toast ' + (opts.type || '');
    el.innerHTML = `${tile(opts.icon || 'info')}<span>${esc(text)}</span>`;
    root.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 280); }, opts.ms || 3400);
  }
  function floatFx(text, cls, x, y) {
    if (!state.settings.fx) return;
    const root = $('fxLayer'); if (!root) return;
    const el = document.createElement('div');
    el.className = 'fx-float ' + (cls || '');
    el.textContent = text;
    el.style.left = Math.round(x == null ? window.innerWidth / 2 : x) + 'px';
    el.style.top = Math.round(y == null ? 120 : y) + 'px';
    root.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }

  /* ---------- sound ---------- */
  let audioCtx = null, lastSoundAt = 0;
  function sound(type) {
    if (!state.settings.sound) return;
    const now = performance.now();
    if (now - lastSoundAt < 55) return;
    lastSoundAt = now;
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const map = {
        click: [440, 0.05, 'triangle', 0.035], gather: [520, 0.07, 'triangle', 0.05],
        craft: [660, 0.09, 'triangle', 0.05], coin: [880, 0.08, 'square', 0.025],
        kill: [220, 0.11, 'sawtooth', 0.035], level: [740, 0.2, 'triangle', 0.06],
        error: [150, 0.11, 'sawtooth', 0.035], plant: [360, 0.06, 'sine', 0.05]
      };
      const cfg = map[type] || map.click;
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = cfg[2];
      osc.frequency.setValueAtTime(cfg[0], audioCtx.currentTime);
      if (type === 'level' || type === 'coin') osc.frequency.exponentialRampToValueAtTime(cfg[0] * 1.5, audioCtx.currentTime + cfg[1]);
      gain.gain.setValueAtTime(cfg[3], audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + cfg[1]);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + cfg[1] + 0.02);
    } catch (err) { /* audio unavailable */ }
  }

  /* ---------- quests ---------- */
  function questProgress(q) {
    const g = q.goal; let cur = 0;
    switch (g.type) {
      case 'obtained': cur = state.counters.obtained[g.key] || 0; break;
      case 'crafted': cur = state.counters.crafted[g.key] || 0; break;
      case 'harvests': cur = state.counters.harvests || 0; break;
      case 'kills': cur = state.counters.kills || 0; break;
      case 'killEnemy': cur = (state.counters.enemyKills && state.counters.enemyKills[g.key]) || 0; break;
      case 'breedCollected': cur = state.counters.breedCollected || 0; break;
      case 'skill': cur = state.lvl[g.key] || 1; break;
      case 'totalLevel': cur = totalLevel(); break;
      case 'collection': cur = ORDER.filter(id => state.seen[id]).length; break;
    }
    const pct = clamp(cur / g.target, 0, 1);
    return { cur, target: g.target, pct, done: cur >= g.target };
  }
  function currentQuest() {
    for (const q of QUESTS) if (!state.quests.done.includes(q.id)) return q;
    return null;
  }
  function claimableQuestCount() {
    const q = currentQuest();
    if (!q) return 0;
    return questProgress(q).done ? 1 : 0;
  }
  function questGoalIcon(q) {
    const g = q.goal;
    if (g.type === 'obtained' || g.type === 'crafted') return (ITEMS[g.key] && ITEMS[g.key].icon) || 'scroll';
    if (g.type === 'harvests') return 'sprout';
    if (g.type === 'kills' || g.type === 'killEnemy') return 'swords';
    if (g.type === 'breedCollected') return 'paw';
    if (g.type === 'skill') return (SKILLS[g.key] && SKILLS[g.key].icon) || 'spark';
    if (g.type === 'collection') return 'book';
    return 'scroll';
  }
  function questRewardChips(q) {
    const r = q.reward, out = [];
    if (r.gold) out.push(`<span class="chip gold">${icon('coin')} +${r.gold} zł</span>`);
    if (r.sparks) out.push(`<span class="chip violet">${icon('spark')} +${r.sparks} iskier</span>`);
    if (r.xp) Object.keys(r.xp).forEach(sk => out.push(`<span class="chip">${icon(SKILLS[sk].icon)} +${r.xp[sk]} XP ${SKILLS[sk].name}</span>`));
    if (r.items) Object.keys(r.items).forEach(id => out.push(`<span class="chip">${icon(ITEMS[id].icon)} +${r.items[id]}× ${ITEMS[id].name}</span>`));
    if (r.title) out.push(`<span class="chip gold">${icon('trophy')} Tytuł: ${esc(r.title)}</span>`);
    return out.join('');
  }

  /* ---------- achievements & daily ritual ---------- */
  function achievementProgress(a) {
    const g = a.goal; let cur = 0;
    switch (g.type) {
      case 'obtained': cur = state.counters.obtained[g.key] || 0; break;
      case 'obtainedTotal': cur = Object.keys(state.counters.obtained || {}).reduce((sum, id) => sum + (Number(state.counters.obtained[id]) || 0), 0); break;
      case 'crafted': cur = state.counters.crafted[g.key] || 0; break;
      case 'harvests': cur = state.counters.harvests || 0; break;
      case 'kills': cur = state.counters.kills || 0; break;
      case 'killEnemy': cur = (state.counters.enemyKills && state.counters.enemyKills[g.key]) || 0; break;
      case 'breedCollected': cur = state.counters.breedCollected || 0; break;
      case 'skill': cur = state.lvl[g.key] || 1; break;
      case 'totalLevel': cur = totalLevel(); break;
      case 'collection': cur = ORDER.filter(id => state.seen[id]).length; break;
      case 'playSec': cur = state.stats.playSec || 0; break;
      case 'goldTotal': cur = state.stats.goldTotal || 0; break;
    }
    const pct = clamp(cur / g.target, 0, 1);
    return { cur, target: g.target, pct, done: cur >= g.target };
  }
  function isAchievementClaimed(id) {
    return !!(state.achievements && Array.isArray(state.achievements.claimed) && state.achievements.claimed.includes(id));
  }
  function claimableAchievementsCount() {
    return ACHIEVEMENTS.filter(a => !isAchievementClaimed(a.id) && achievementProgress(a).done).length;
  }
  function achievementRewardChips(r) {
    r = r || {}; const out = [];
    if (r.gold) out.push(`<span class="chip gold">${icon('coin')} +${fmt(r.gold)} zł</span>`);
    if (r.sparks) out.push(`<span class="chip violet">${icon('spark')} +${r.sparks} iskier</span>`);
    if (r.items) Object.keys(r.items).forEach(id => { if (ITEMS[id]) out.push(`<span class="chip">${icon(id)} +${r.items[id]}× ${esc(ITEMS[id].name)}</span>`); });
    return out.join('');
  }
  function claimAchievement(id) {
    const a = ACHIEVEMENTS.find(x => x.id === id);
    if (!a) return;
    if (isAchievementClaimed(id)) return;
    const pr = achievementProgress(a);
    if (!pr.done) { addToast('Osiągnięcie nie jest jeszcze odblokowane.', { type: 'warn', icon: 'trophy' }); sound('error'); return; }
    const r = a.reward || {};
    if (r.gold) addGold(r.gold);
    if (r.sparks) state.sparks = (state.sparks || 0) + r.sparks;
    if (r.items) Object.keys(r.items).forEach(iid => addItem(iid, r.items[iid]));
    if (!Array.isArray(state.achievements.claimed)) state.achievements.claimed = [];
    state.achievements.claimed.push(id);
    sound('level');
    addToast(`Osiągnięcie zdobyte: ${a.name}!`, { type: 'level', icon: 'trophy', ms: 3600 });
    addLog(`Odebrano osiągnięcie „${a.name}”.`, 'gold');
    markDirty({ panel: true, right: true, top: true, mobile: true, nav: true, hero: true, profile: true });
  }

  const DAILY_REWARDS = [
    { gold: 150, sparks: 1 },
    { gold: 250, sparks: 1, items: { herb_seed: 2 } },
    { gold: 400, sparks: 2, items: { swift_tonic: 1 } },
    { gold: 650, sparks: 2, items: { moon_elixir: 1 } },
    { gold: 1000, sparks: 3, items: { moonflower_seed: 4 } },
    { gold: 1500, sparks: 4, items: { moon_elixir: 1 } },
    { gold: 2500, sparks: 6, items: { moon_elixir: 2, scholar_elixir: 1 } }
  ];
  function localDateKey(d) {
    const x = d instanceof Date ? d : new Date(d || Date.now());
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  }
  function dailyInfo() {
    const today = localDateKey();
    const yestDate = new Date(); yestDate.setDate(yestDate.getDate() - 1);
    const yesterday = localDateKey(yestDate);
    const d = state.daily || { lastClaim: '', streak: 0 };
    const claimedToday = d.lastClaim === today;
    let nextStreak = 1;
    if (claimedToday) nextStreak = Math.max(1, d.streak || 1);
    else if (d.lastClaim === yesterday) nextStreak = Math.max(1, d.streak || 0) + 1;
    const dayIndex = ((nextStreak - 1) % 7) + 1;
    return { today, claimedToday, nextStreak, dayIndex, reward: DAILY_REWARDS[dayIndex - 1] };
  }
  function claimDaily() {
    const info = dailyInfo();
    if (info.claimedToday) { addToast('Dzisiejsza nagroda została już odebrana. Wróć jutro!', { type: 'info', icon: 'clock' }); return; }
    const r = info.reward;
    if (r.gold) addGold(r.gold);
    if (r.sparks) state.sparks = (state.sparks || 0) + r.sparks;
    if (r.items) Object.keys(r.items).forEach(id => addItem(id, r.items[id]));
    state.daily = { lastClaim: info.today, streak: info.nextStreak };
    sound('level');
    addToast(`Dzienny rytuał — dzień ${info.dayIndex}: +${fmt(r.gold)} zł!`, { type: 'level', icon: 'spark', ms: 3600 });
    addLog(`Odebrano dzienny rytuał (dzień ${info.dayIndex}, seria ${info.nextStreak}).`, 'gold');
    markDirty({ panel: true, right: true, top: true, mobile: true, nav: true, hero: true, profile: true });
  }

  let markDirty = () => {};
  let dirty = {};
  const hitState = { forest: 0, mine: 0, lake: 0, kitchen: 0, forge: 0, brewery: 0, pasture: 0, market: 0 };
  const battleFx = { enemyAtkAt: 0, heroAtkAt: 0, enemyFlashAt: 0, heroFlashAt: 0, killedAt: 0, spawnAt: 0, texts: [] };
  let lastPointerDown = 0;
  let selectedEnemyId = null;
  let uiReady = false;

  const HERO_ATK_INTERVAL = 1.15;
  const OFFLINE_MIN_SEC = 25;
  let lastTick = Date.now();
  let lastFarmSig = '';
  let lastBreedSig = '';
  let modalKind = null;
  let modalArg = null;

  /* ---------- small geometry / fx helpers ---------- */
  function heroFxPos() {
    const r = $('hero') ? $('hero').getBoundingClientRect() : null;
    if (!r || !r.width) return { x: window.innerWidth / 2, y: 120 };
    return { x: r.left + r.width * 0.4, y: r.top + r.height * 0.44 };
  }
  function pushBattleText(text, x, y, color, big) {
    if (offlineCtx || !state.settings.fx) return;
    battleFx.texts.push({ text, x, y, color: color || '#ffffff', big: !!big, at: performance.now() });
    if (battleFx.texts.length > 14) battleFx.texts.shift();
  }
  function pruneBattleTexts() {
    const now = performance.now();
    while (battleFx.texts.length && now - battleFx.texts[0].at > 1400) battleFx.texts.shift();
  }
  function plural(n, one, few, many) {
    n = Math.abs(n);
    if (n === 1) return one;
    const d = n % 10, h = n % 100;
    if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
    return many;
  }
  function fmtQty(a, b) { return a === b ? String(a) : `${a}–${b}`; }
  function yieldChipHtml(id, qtyText) {
    const it = ITEMS[id]; if (!it) return '';
    return `<span class="chip">${icon(id)} ${esc(qtyText || it.name)}</span>`;
  }
  function invListText(counts) {
    return Object.keys(counts).filter(id => counts[id] > 0).map(id => `${fmt(counts[id])}× ${ITEMS[id] ? ITEMS[id].name : id}`).join(', ');
  }
  function setW(el, pct) { if (el) el.style.width = clamp(pct, 0, 100).toFixed(1) + '%'; }

  /* ---------- scene / active task resolution ---------- */
  const IDLE_TITLES = {
    wood: 'Spokojna puszcza', mining: 'Ciemna kopalnia', fishing: 'Złoty brzeg jeziora',
    cooking: 'Ciepła kuchnia', smithing: 'Płomień kuźni', brewing: 'Dymiący kocioł'
  };
  function currentSceneInfo() {
    const view = state.ui.view, tab = state.ui.tabs[view], task = state.task;
    if (view === 'gather') {
      const skill = tab, scene = GATHER_SCENE[skill];
      const tabDef = TABS.gather.find(t => t.id === skill);
      const activeHere = !!(task && task.kind === 'gather' && task.skill === skill);
      const node = activeHere ? (NODES[skill] || []).find(n => n.id === task.nodeId) : null;
      return {
        scene, badge: SCENE_BADGES[scene], showBar: activeHere, liveKind: activeHere ? 'gather' : null,
        kicker: `Zbieractwo · ${tabDef.name}`, title: activeHere && node ? node.name : IDLE_TITLES[skill],
        chip: { icon: SKILLS[skill].icon, text: `${SKILLS[skill].name} · Lv. ${state.lvl[skill]}` }
      };
    }
    if (view === 'craft') {
      const skill = tab, scene = CRAFT_SCENE[skill];
      const tabDef = TABS.craft.find(t => t.id === skill);
      const activeHere = !!(task && task.kind === 'craft' && task.skill === skill);
      const rec = activeHere ? (RECIPES[skill] || []).find(r => r.id === task.recipeId) : null;
      return {
        scene, badge: SCENE_BADGES[scene], showBar: activeHere, liveKind: activeHere ? 'craft' : null,
        kicker: `Rzemiosło · ${tabDef.name}`, title: activeHere && rec ? ITEMS[rec.id].name : IDLE_TITLES[skill],
        chip: { icon: SKILLS[skill].icon, text: `${SKILLS[skill].name} · Lv. ${state.lvl[skill]}` }
      };
    }
    if (view === 'farm') {
      if (tab === 'breeding') {
        return {
          scene: 'pasture', badge: SCENE_BADGES.pasture, showBar: false, liveKind: null,
          kicker: 'Gospodarstwo · Hodowla', title: 'Zagroda',
          chip: { icon: SKILLS.breeding.icon, text: `Hodowla · Lv. ${state.lvl.breeding}` }
        };
      }
      return {
        scene: 'farm', badge: SCENE_BADGES.farm, showBar: false, liveKind: null,
        kicker: 'Gospodarstwo · Pola uprawne', title: 'Pola uprawne',
        chip: { icon: SKILLS.farming.icon, text: `Rolnictwo · Lv. ${state.lvl.farming}` }
      };
    }
    if (view === 'combat') {
      const active = !!(task && task.kind === 'combat');
      const zone = active ? (ZONES.find(z => z.id === task.zoneId) || ZONES[0]) : (ZONES.find(z => z.id === state.ui.zone) || ZONES[0]);
      const enemy = active ? ENEMY_BY_ID[task.enemyId] : null;
      return {
        scene: zone.scene, badge: [zone.icon, zone.name], showBar: active, liveKind: active ? 'combat' : null,
        kicker: `Walka · ${zone.name}`, title: active && enemy ? (enemy.boss ? '★ ' : '') + enemy.name : zone.name,
        chip: { icon: SKILLS.combat.icon, text: `${SKILLS.combat.name} · Lv. ${state.lvl.combat}` }
      };
    }
    if (tab === 'shop') {
      return {
        scene: 'market', badge: SCENE_BADGES.market, showBar: false, liveKind: null,
        kicker: 'Wyprawa · Targ', title: 'Targ wędrowny',
        chip: { icon: 'trophy', text: `Poziom łączny ${totalLevel()}` }
      };
    }
    return {
      scene: 'camp', badge: SCENE_BADGES.camp, showBar: false, liveKind: null,
      kicker: `Wyprawa · ${(TABS.journey.find(t => t.id === tab) || {}).name || 'Obozowisko'}`,
      title: tab === 'collection' ? 'Kolekcja zdobyczy' : 'Obozowisko',
      chip: { icon: 'trophy', text: `Poziom łączny ${totalLevel()}` }
    };
  }
  function taskProgressInfo(task, nowMs) {
    if (!task) return null;
    const speed = speedMult();
    if (task.kind === 'gather') {
      const node = (NODES[task.skill] || []).find(n => n.id === task.nodeId);
      if (!node) return null;
      return { kind: 'gather', pct: clamp(task.prog / node.dur, 0, 1) * 100, timeLeft: Math.max(0, (node.dur - task.prog) / speed), node, speed };
    }
    if (task.kind === 'craft') {
      const rec = (RECIPES[task.skill] || []).find(r => r.id === task.recipeId);
      if (!rec) return null;
      return { kind: 'craft', pct: clamp(task.prog / rec.dur, 0, 1) * 100, timeLeft: Math.max(0, (rec.dur - task.prog) / speed), rec, speed };
    }
    if (task.kind === 'combat') {
      const enemy = ENEMY_BY_ID[task.enemyId], b = task.battle;
      if (!enemy || !b) return null;
      return { kind: 'combat', enemy, battle: b, nowMs: nowMs || Date.now() };
    }
    return null;
  }

  function refundCraftTask(task) {
    if (!task || task.kind !== 'craft' || !task.paid) return 0;
    let refunded = 0;
    Object.keys(task.paid).forEach(id => {
      const q = Math.floor(Number(task.paid[id]) || 0);
      if (q > 0 && ITEMS[id]) { invAddRaw(id, q); refunded += q; }
    });
    task.paid = null;
    return refunded;
  }
  /* ---------- gathering & crafting ---------- */
  function startGather(skill, nodeId) {
    const node = (NODES[skill] || []).find(n => n.id === nodeId);
    if (!node) return;
    if ((state.lvl[skill] || 1) < node.lvl) {
      addToast(`Wymagany poziom ${node.lvl} umiejętności ${SKILLS[skill].name}.`, { type: 'warn', icon: 'lock' });
      sound('error'); return;
    }
    const cur = state.task;
    if (cur && cur.kind === 'gather' && cur.skill === skill && cur.nodeId === nodeId) { sound('click'); return; }
    if (cur && cur.kind === 'craft' && refundCraftTask(cur)) {
      addLog('Zwrócono składniki przerwanego wytwarzania.', '');
      addToast('Zwrócono składniki przerwanego wytwarzania.', { type: 'info', icon: 'bag', ms: 2200 });
    }
    state.task = { kind: 'gather', skill, nodeId: node.id, prog: 0, dur: node.dur };
    battleFx.texts = [];
    sound('click');
    addLog(`Rozpoczęto: ${node.name} (${SKILLS[skill].name}).`);
    markDirty({ panel: true, right: true, hero: true, mobile: true, nav: true });
  }
  function grantGather(skill, node, times) {
    const off = !!offlineCtx;
    const got = {};
    for (let t = 0; t < times; t++) {
      for (const id of Object.keys(node.yield)) {
        const r = node.yield[id], q = randInt(r[0], r[1]);
        addItem(id, q); got[id] = (got[id] || 0) + q;
      }
      if (node.rare) {
        const chance = Math.min(0.95, node.rare.chance * (1 + luckValue() * 2));
        if (Math.random() < chance) {
          const q = node.rare.n || 1;
          addItem(node.rare.id, q); got[node.rare.id] = (got[node.rare.id] || 0) + q;
          if (!off) {
            const it = ITEMS[node.rare.id];
            addToast(`Rzadki okaz: ${it.name}!`, { type: 'rare', icon: node.rare.id, ms: 3000 });
            addLog(`Rzadki okaz: ${node.rare.id ? it.name : ''} z ${node.name}.`, 'rare');
          }
        }
      }
    }
    addXp(skill, node.xp * times);
    if (off) { offlineCtx.actions += times; return got; }
    const text = invListText(got);
    const p = heroFxPos(); floatFx(`+${text}`, 'xp', p.x, p.y);
    sound('gather');
    hitState[GATHER_SCENE[skill]] = 1;
    addLog(`Zebrano: ${text} (+${Math.round(node.xp * times * xpMult())} XP).`, 'good');
    return got;
  }
  function processGatherOnline(task, dt) {
    const node = (NODES[task.skill] || []).find(n => n.id === task.nodeId);
    if (!node) { state.task = null; markDirty({ panel: true, right: true, hero: true, mobile: true }); return; }
    task.prog += dt * speedMult();
    let guard = 0;
    while (state.task === task && task.prog >= node.dur && guard++ < 200) {
      task.prog -= node.dur;
      grantGather(task.skill, node, 1);
    }
    if (state.task === task && task.prog >= node.dur) task.prog = node.dur * 0.999;
    markDirty({ right: true, panel: false, top: false, hero: false, mobile: false });
  }
  function startCraft(skill, recipeId) {
    const rec = (RECIPES[skill] || []).find(r => r.id === recipeId);
    if (!rec) return;
    if ((state.lvl[skill] || 1) < rec.lvl) {
      addToast(`Wymagany poziom ${rec.lvl} umiejętności ${SKILLS[skill].name}.`, { type: 'warn', icon: 'lock' });
      sound('error'); return;
    }
    const cur = state.task;
    if (cur && cur.kind === 'craft' && cur.skill === skill && cur.recipeId === recipeId) { sound('click'); return; }
    if (cur && cur.kind === 'craft') {
      const refunded = refundCraftTask(cur);
      state.task = null;
      if (refunded) {
        addLog('Zwrócono składniki przerwanego wytwarzania.', '');
        addToast('Zwrócono składniki przerwanego wytwarzania.', { type: 'info', icon: 'bag', ms: 2200 });
      }
      markDirty({ panel: true, right: true, hero: true, mobile: true, nav: true });
    }
    if (!canAfford(rec.in)) {
      const miss = Object.keys(rec.in).filter(id => invCount(id) < rec.in[id]).map(id => ITEMS[id].name);
      addToast(`Brak składników: ${miss.join(', ')}.`, { type: 'warn', icon: 'info' });
      sound('error'); return;
    }
    payCost(rec.in);
    state.task = { kind: 'craft', skill, recipeId: rec.id, prog: 0, dur: rec.dur, paid: Object.assign({}, rec.in) };
    battleFx.texts = [];
    sound('craft');
    addLog(`Rozpoczęto wytwarzanie: ${ITEMS[rec.id].name}.`);
    markDirty({ panel: true, right: true, hero: true, mobile: true, nav: true });
  }
  function grantCraftRecipe(skill, rec) {
    const off = !!offlineCtx;
    for (const id of Object.keys(rec.out)) {
      const q = rec.out[id];
      addItem(id, q);
      state.counters.crafted[id] = (state.counters.crafted[id] || 0) + q;
    }
    addXp(skill, rec.xp);
    if (off) { offlineCtx.actions += 1; return; }
    const it = ITEMS[rec.id];
    const qty = rec.out[rec.id] || 1;
    const p = heroFxPos(); floatFx(`+${qty}× ${it.name}`, 'xp', p.x, p.y);
    sound('craft');
    hitState[CRAFT_SCENE[skill]] = 1;
    addLog(`Wytworzono: ${qty}× ${it.name} (+${Math.round(rec.xp * xpMult())} XP).`, ['rare', 'epic', 'legendary'].includes(it.rarity) ? 'rare' : 'good');
  }
  function processCraftOnline(task, dt) {
    const rec = (RECIPES[task.skill] || []).find(r => r.id === task.recipeId);
    if (!rec) { state.task = null; markDirty({ panel: true, right: true, hero: true, mobile: true }); return; }
    task.prog += dt * speedMult();
    let guard = 0;
    while (state.task === task && task.prog >= rec.dur && guard++ < 100) {
      task.prog -= rec.dur;
      grantCraftRecipe(task.skill, rec);
      if (state.task !== task) break;
      if (canAfford(rec.in)) {
        payCost(rec.in); task.paid = Object.assign({}, rec.in);
      } else {
        state.task = null;
        const miss = Object.keys(rec.in).filter(id => invCount(id) < rec.in[id]).map(id => ITEMS[id].name);
        addToast(`Brak składników: ${miss.join(', ')}. Wytwarzanie przerwane.`, { type: 'warn', icon: 'info' });
        addLog(`Przerwano wytwarzanie: ${ITEMS[rec.id].name} (brak składników).`);
        sound('error');
        markDirty({ panel: true, right: true, hero: true, mobile: true, nav: true });
        break;
      }
    }
    if (state.task === task) markDirty({ right: true });
  }

  /* ---------- combat ---------- */
  function pickFoodFor(missing) {
    let bestCover = null, coverHeal = Infinity, largest = null, largestHeal = -1;
    for (const id of ORDER) {
      const it = ITEMS[id];
      if (!it || !it.heal || invCount(id) <= 0) continue;
      if (it.heal >= missing && it.heal < coverHeal) { coverHeal = it.heal; bestCover = id; }
      if (it.heal > largestHeal) { largestHeal = it.heal; largest = id; }
    }
    return bestCover || largest;
  }
  function eatFood(id, opts) {
    opts = opts || {};
    const it = ITEMS[id]; if (!it || !it.heal || invCount(id) <= 0) return false;
    const task = state.task;
    if (!task || task.kind !== 'combat') {
      if (!opts.silent) addToast('Potrawy działają tylko w walce. Zachowaj je na później.', { type: 'warn', icon: 'info' });
      return false;
    }
    const b = task.battle, hs = heroStats();
    if (b.heroHp <= 0) {
      if (!opts.silent) addToast('Poczekaj, aż bohater powstanie.', { type: 'warn', icon: 'info' });
      return false;
    }
    if (b.heroHp >= hs.maxHp) {
      if (!opts.silent) addToast('Bohater ma pełne życie.', { type: 'warn', icon: 'info' });
      return false;
    }
    const healed = Math.min(it.heal, hs.maxHp - b.heroHp);
    b.heroHp = Math.min(hs.maxHp, b.heroHp + healed);
    removeItem(id, 1);
    if (!offlineCtx) {
      const p = heroFxPos(); floatFx(`+${healed} HP`, 'xp', p.x, p.y);
      pushBattleText(`+${healed}`, 146, 102, '#b9f59a', false);
      sound('plant');
      addLog(opts.auto ? `Auto-jedzenie: ${it.name} (+${healed} HP).` : `Zjedzono: ${it.name} (+${healed} HP).`, 'good');
      if (!opts.auto) addToast(`${it.name}: +${healed} HP`, { type: 'good', icon: id, ms: 2000 });
      markDirty({ right: true, mobile: true, top: false, panel: false });
    }
    return true;
  }
  function useConsumable(id) {
    const it = ITEMS[id]; if (!it || invCount(id) <= 0) return false;
    if (it.buff) {
      addBuff(it); removeItem(id, 1);
      sound('craft');
      addToast(`${it.name}: ${it.buff.label}`, { type: 'rare', icon: id, ms: 2800 });
      addLog(`Wypito: ${it.name} (${it.buff.label}).`, 'gold');
      markDirty({ top: true, right: true, panel: true, mobile: true, hero: true });
      return true;
    }
    if (it.heal) {
      const ok = eatFood(id, {});
      if (ok && modalKind === 'item') refreshItemModal(id);
      return ok;
    }
    return false;
  }
  function startHunt(zoneId, enemyId) {
    const zone = ZONES.find(z => z.id === zoneId); const enemy = ENEMY_BY_ID[enemyId];
    if (!zone || !enemy || !zone.enemies.some(e => e.id === enemyId)) return;
    const cLvl = state.lvl.combat || 1;
    if (cLvl < zone.req) {
      addToast(`${zone.name} wymaga poziomu walki ${zone.req}.`, { type: 'warn', icon: 'lock' });
      sound('error'); return;
    }
    if (cLvl < enemy.req) {
      addToast(`${enemy.name} wymaga poziomu walki ${enemy.req}.`, { type: 'warn', icon: 'lock' });
      sound('error'); return;
    }
    const cur = state.task;
    if (cur && cur.kind === 'combat' && cur.enemyId === enemy.id) { sound('click'); return; }
    if (cur && cur.kind === 'craft' && refundCraftTask(cur)) {
      addLog('Zwrócono składniki przerwanego wytwarzania.', '');
      addToast('Zwrócono składniki przerwanego wytwarzania.', { type: 'info', icon: 'bag', ms: 2200 });
    }
    const hs = heroStats();
    state.ui.zone = zone.id; selectedEnemyId = enemy.id;
    state.task = {
      kind: 'combat', skill: 'combat', zoneId: zone.id, enemyId: enemy.id,
      battle: { enemyHp: enemy.hp, heroHp: hs.maxHp, heroCd: 0.85, enemyCd: 1.15, spawnCd: 0, respawnCd: 0, autoEatCd: 0 }
    };
    battleFx.texts = []; battleFx.enemyAtkAt = 0; battleFx.heroAtkAt = 0;
    battleFx.enemyFlashAt = 0; battleFx.heroFlashAt = 0; battleFx.killedAt = 0;
    battleFx.spawnAt = performance.now();
    sound('click');
    addLog(`Rozpoczęto polowanie: ${enemy.name} (${zone.name}).`);
    markDirty({ panel: true, right: true, hero: true, mobile: true, nav: true });
  }
  function stopTask() {
    if (!state.task) return;
    const wasCombat = state.task.kind === 'combat';
    const refunded = refundCraftTask(state.task);
    state.task = null;
    battleFx.texts = []; battleFx.killedAt = 0; battleFx.spawnAt = 0;
    sound('click');
    if (refunded) {
      addToast('Zwrócono składniki przerwanego wytwarzania.', { type: 'info', icon: 'bag', ms: 2200 });
      addLog(wasCombat ? 'Przerwano polowanie.' : 'Przerwano wytwarzanie — zwrócono składniki.');
    } else addLog(wasCombat ? 'Przerwano polowanie.' : 'Przerwano bieżące zajęcie.');
    markDirty({ panel: true, right: true, hero: true, mobile: true, nav: true });
  }
  function onEnemyKilled(task, enemy) {
    const off = !!offlineCtx;
    const beforeXpLvl = state.lvl.combat;
    const xp = addXp('combat', enemy.xp);
    const gold = addGold(Math.round(randInt(enemy.gold[0], enemy.gold[1]) * goldMult()));
    const drops = {};
    const rareDrops = [];
    for (const l of (enemy.loot || [])) {
      const isCard = String(l.id).startsWith('card_');
      const chance = Math.min(1, l.chance * onlineMod('loot') * (1 + luckValue() * (isCard ? 1 : 0.35)));
      if (Math.random() < chance) {
        const n = randInt(l.n[0], l.n[1]);
        addItem(l.id, n); drops[l.id] = (drops[l.id] || 0) + n;
        if (isCard || (ITEMS[l.id] && ['rare', 'epic', 'legendary'].includes(ITEMS[l.id].rarity))) rareDrops.push(l.id);
      }
    }
    state.counters.kills = (state.counters.kills || 0) + 1;
    state.counters.enemyKills = state.counters.enemyKills || {};
    state.counters.enemyKills[enemy.id] = (state.counters.enemyKills[enemy.id] || 0) + 1;
    state.stats.kills = (state.stats.kills || 0) + 1;
    if (off) { if (offlineCtx) offlineCtx.kills += 1; return; }
    const b = task.battle;
    b.enemyHp = 0; b.spawnCd = 0.75;
    battleFx.killedAt = performance.now();
    sound(enemy.boss ? 'level' : 'kill');
    const dropText = invListText(drops);
    addLog(`Pokonano ${enemy.name}: +${xp} XP, +${gold} zł${dropText ? ', ' + dropText : ''}.`, 'gold');
    const p = heroFxPos();
    floatFx(`+${gold} zł`, '', p.x + 40, p.y - 10);
    for (const id of rareDrops) {
      addToast(`Rzadki łup: ${ITEMS[id].name}!`, { type: 'rare', icon: id, ms: 3200 });
    }
    if (enemy.boss) {
      addToast(`Pokonano bossa: ${enemy.name}!`, { type: 'level', icon: 'trophy', ms: 3600 });
    }
    markDirty({ top: true, right: true, panel: true, mobile: true, nav: true });
    if (state.lvl.combat > beforeXpLvl) markDirty({ profile: true, hero: true });
  }
  function combatStep(task, step) {
    const b = task.battle; const enemy = ENEMY_BY_ID[task.enemyId];
    if (!b || !enemy) { state.task = null; return; }
    const off = !!offlineCtx;
    let hs = heroStats();
    b.autoEatCd = Math.max(0, b.autoEatCd - step);
    if (b.heroHp <= 0) {
      b.respawnCd = Math.max(0, b.respawnCd - step);
      if (b.respawnCd <= 0) {
        b.heroHp = hs.maxHp; b.enemyHp = enemy.hp; b.heroCd = 0.7; b.enemyCd = 1.0; b.spawnCd = 0;
        if (!off) {
          addToast('Bohater powstaje do walki!', { type: 'good', icon: 'heart', ms: 1800 });
          addLog('Bohater odzyskał siły i wraca do walki.', 'good');
          battleFx.spawnAt = performance.now();
          markDirty({ right: true, mobile: true, top: false, panel: false });
        }
      }
      return;
    }
    if (b.enemyHp <= 0) {
      b.spawnCd = Math.max(0, b.spawnCd - step);
      if (b.spawnCd <= 0) {
        b.enemyHp = enemy.hp; b.enemyCd = 0.95; b.heroCd = Math.min(b.heroCd, 0.55);
        if (!off) { battleFx.spawnAt = performance.now(); markDirty({ right: true, mobile: true }); }
      }
      return;
    }
    hs = heroStats();
    b.heroHp = Math.min(b.heroHp, hs.maxHp);
    if (state.settings.autoEat && b.autoEatCd <= 0 && b.heroHp < hs.maxHp * 0.45) {
      const food = pickFoodFor(hs.maxHp - b.heroHp);
      if (food) {
        b.autoEatCd = 1.4;
        const beforeHeal = b.heroHp;
        b.heroHp = Math.min(hs.maxHp, b.heroHp + ITEMS[food].heal);
        const healed = Math.round(b.heroHp - beforeHeal);
        removeItem(food, 1);
        if (!off) {
          pushBattleText(`+${healed}`, 146, 102, '#b9f59a', false);
          addLog(`Auto-jedzenie: ${ITEMS[food].name} (+${healed} HP).`, 'good');
          markDirty({ right: true, mobile: true });
        }
      }
    }
    b.heroCd -= step;
    let guard = 0;
    while (b.heroCd <= 0 && b.enemyHp > 0 && b.heroHp > 0 && guard++ < 4) {
      b.heroCd += HERO_ATK_INTERVAL;
      const crit = Math.random() < hs.crit;
      let dmg = Math.max(1, Math.round((hs.atk * rand(0.9, 1.1) - enemy.def * 0.55) * (crit ? 1.65 : 1)));
      b.enemyHp = Math.max(0, b.enemyHp - dmg);
      if (!off) {
        battleFx.heroAtkAt = performance.now();
        battleFx.enemyFlashAt = battleFx.heroAtkAt;
        pushBattleText(`-${dmg}${crit ? '!' : ''}`, 362 + rand(-12, 12), 108, crit ? '#ffd27a' : '#ffffff', crit);
      }
      if (b.enemyHp <= 0) { onEnemyKilled(task, enemy); break; }
    }
    if (b.enemyHp > 0 && b.heroHp > 0) {
      b.enemyCd -= step;
      if (b.enemyCd <= 0) {
        b.enemyCd += enemy.interval;
        const dmg = Math.max(1, Math.round(enemy.atk * rand(0.9, 1.1) - hs.def * 0.65));
        b.heroHp = Math.max(0, b.heroHp - dmg);
        if (!off) {
          battleFx.enemyAtkAt = performance.now(); battleFx.heroFlashAt = performance.now();
          pushBattleText(`-${dmg}`, 146 + rand(-10, 10), 98, '#ff9aa4', false);
        }
        if (b.heroHp <= 0) {
          b.respawnCd = 2.5; b.heroCd = 0; b.enemyCd = 1.6;
          if (!off) {
            addLog(`Pokonany przez ${enemy.name}. Powstajesz za chwilę…`);
            addToast(`Pokonany przez ${enemy.name}!`, { type: 'warn', icon: 'heart', ms: 2400 });
            sound('error');
            markDirty({ right: true, mobile: true, panel: true });
          }
        }
      }
    }
  }
  function simulateCombatTask(task, dt) {
    const steps = Math.max(1, Math.min(160000, Math.ceil(dt / 0.2)));
    const step = dt / steps;
    for (let i = 0; i < steps; i++) {
      if (state.task !== task) break;
      combatStep(task, step);
    }
  }
  function processTaskOnline(dt) {
    const task = state.task; if (!task) return;
    if (task.kind === 'gather') processGatherOnline(task, dt);
    else if (task.kind === 'craft') processCraftOnline(task, dt);
    else if (task.kind === 'combat') {
      simulateCombatTask(task, dt);
      markDirty({ right: true, mobile: true });
    }
  }

  /* ================= gameplay actions: farm, breeding, shop, gear, quests ================= */
  function plotUnlocked(i) { return (state.lvl.farming || 1) >= (PLOT_UNLOCK[i] || 0); }

  function plantSeedAt(i, quiet) {
    const plot = state.farm.plots[i];
    if (plot) return false;
    if (i < 0 || i >= 6) return false;
    if (!plotUnlocked(i)) {
      if (!quiet) { addToast(`Pole ${i + 1} wymaga poziomu rolnictwa ${PLOT_UNLOCK[i]}.`, { type: 'warn', icon: 'lock' }); sound('error'); }
      return false;
    }
    const seed = SEED_BY_ID[state.ui.selectedSeed];
    if (!seed) return false;
    if ((state.lvl.farming || 1) < seed.lvl) {
      if (!quiet) { addToast(`${seed.name} wymaga poziomu rolnictwa ${seed.lvl}.`, { type: 'warn', icon: 'lock' }); sound('error'); }
      return false;
    }
    if (invCount(seed.id) < 1) {
      if (!quiet) { addToast(`Brak nasion: ${seed.name}. Kup je w Sklepie.`, { type: 'warn', icon: 'info' }); sound('error'); }
      return false;
    }
    removeItem(seed.id, 1);
    const now = Date.now();
    state.farm.plots[i] = { seedId: seed.id, plantedAt: now, readyAt: now + seed.grow * 1000 };
    lastFarmSig = '';
    if (!quiet) {
      sound('plant');
      addToast(`Zasiano: ${seed.name} (pole ${i + 1}).`, { type: 'good', icon: seed.crop, ms: 2200 });
      addLog(`Zasiano: ${seed.name} na polu ${i + 1}.`);
      markDirty({ panel: true, right: true, top: true, mobile: true });
    }
    return true;
  }
  function plantAllSelected() {
    const seed = SEED_BY_ID[state.ui.selectedSeed]; if (!seed) return;
    let n = 0, skippedLocked = false;
    for (let i = 0; i < 6 && invCount(seed.id) > 0; i++) {
      if (state.farm.plots[i]) continue;
      if (!plotUnlocked(i)) { skippedLocked = true; continue; }
      if (plantSeedAt(i, true)) n++;
    }
    if (n > 0) {
      sound('plant');
      addToast(`Zasiano: ${n}× ${seed.name}.`, { type: 'good', icon: seed.crop, ms: 2400 });
      addLog(`Zasiano ${n} pól nasionami: ${seed.name}.`);
      markDirty({ panel: true, right: true, top: true, mobile: true });
    } else if (invCount(seed.id) <= 0) {
      addToast(`Brak nasion: ${seed.name}.`, { type: 'warn', icon: 'info' });
      sound('error');
    } else if (skippedLocked) {
      addToast(`Kolejne pola wymagają wyższego poziomu rolnictwa (${PLOT_UNLOCK[4]} / ${PLOT_UNLOCK[5]}).`, { type: 'warn', icon: 'lock' });
      sound('error');
    } else {
      addToast('Brak wolnych pól do zasiania.', { type: 'warn', icon: 'info' });
      sound('error');
    }
  }
  function harvestPlot(i, quiet) {
    const plot = state.farm.plots[i];
    const now = Date.now();
    if (!plot || now < plot.readyAt) return null;
    const seed = SEED_BY_ID[plot.seedId];
    state.farm.plots[i] = null;
    lastFarmSig = '';
    if (!seed) return null;
    const got = {};
    for (const id of Object.keys(seed.yield)) {
      const r = seed.yield[id], q = randInt(r[0], r[1]);
      addItem(id, q); got[id] = (got[id] || 0) + q;
    }
    if (Math.random() < seed.seedChance) {
      addItem(seed.id, 1); got[seed.id] = (got[seed.id] || 0) + 1;
    }
    state.counters.harvests = (state.counters.harvests || 0) + 1;
    addXp('farming', seed.xp);
    if (!quiet) {
      const text = invListText(got);
      sound('gather'); hitState.farm = 1;
      addToast(`Zebrano: ${text}`, { type: 'good', icon: seed.crop, ms: 2400 });
      addLog(`Zebrano z pola ${i + 1}: ${text} (+${Math.round(seed.xp * xpMult())} XP).`, 'good');
    }
    return { seed, got };
  }
  function harvestAllPlots() {
    const totals = {}; let n = 0;
    for (let i = 0; i < 6; i++) {
      const res = harvestPlot(i, true);
      if (!res) continue;
      n++;
      Object.keys(res.got).forEach(id => { totals[id] = (totals[id] || 0) + res.got[id]; });
    }
    if (!n) {
      addToast('Żaden plon nie jest jeszcze gotowy.', { type: 'warn', icon: 'clock' });
      sound('error'); return;
    }
    const text = invListText(totals);
    sound('gather'); hitState.farm = 1;
    addToast(`Zebrano plony (${n}): ${text}`, { type: 'good', icon: 'sprout', ms: 2800 });
    addLog(`Zebrano plony z ${n} pól: ${text}.`, 'good');
    markDirty({ panel: true, right: true, top: true, mobile: true });
  }
  function selectSeed(id) {
    const seed = SEED_BY_ID[id]; if (!seed) return;
    if ((state.lvl.farming || 1) < seed.lvl) {
      addToast(`${seed.name} wymaga poziomu rolnictwa ${seed.lvl}.`, { type: 'warn', icon: 'lock' });
      sound('error'); return;
    }
    state.ui.selectedSeed = id;
    lastFarmSig = '';
    sound('click');
    markDirty({ panel: true });
  }

  /* ---------- breeding ---------- */
  function breedCost(def, count) { return Math.round(def.baseCost * Math.pow(1.5, count)); }
  function feedNeed(def, count) {
    const out = {};
    Object.keys(def.feed).forEach(id => { out[id] = def.feed[id] * Math.max(1, count); });
    return out;
  }
  function breedYieldTotal(def, count) {
    const out = {};
    Object.keys(def.yield).forEach(id => {
      const r = def.yield[id];
      out[id] = [r[0] * count, r[1] * count];
    });
    return out;
  }
  function breedFeedText(def, count) { return invListText(feedNeed(def, count)); }
  function buyAnimal(id) {
    const def = BREED_BY_ID[id], br = state.breed[id];
    if (!def || !br) return;
    const lvl = state.lvl.breeding || 1;
    if (lvl < def.lvl) {
      addToast(`${def.name} wymagają poziomu hodowli ${def.lvl}.`, { type: 'warn', icon: 'lock' });
      sound('error'); return;
    }
    if (br.count >= def.max) { addToast(`Stado ${def.name} jest już pełne (${def.max}).`, { type: 'warn', icon: 'info' }); sound('error'); return; }
    const cost = breedCost(def, br.count);
    if (state.gold < cost) { addToast(`Brak złota. Potrzebujesz ${fmt(cost)} zł.`, { type: 'warn', icon: 'coin' }); sound('error'); return; }
    state.gold -= cost;
    br.count++;
    sound('coin');
    addLog(`Powiększono stado: ${def.name} (${br.count}/${def.max}) za ${fmt(cost)} zł.`, 'good');
    addToast(`Kupiono: ${def.name} (${br.count}/${def.max}).`, { type: 'good', icon: 'paw', ms: 2400 });
    lastBreedSig = '';
    if (state.ui.view === 'farm' && state.ui.tabs.farm === 'breeding') markDirty({ panel: true });
    markDirty({ right: true, top: true, mobile: true });
  }
  function startBreedCycle(def, br, now, opts) {
    opts = opts || {};
    if (!br || br.count <= 0) return false;
    const cost = feedNeed(def, br.count);
    if (!canAfford(cost)) {
      if (!opts.silent) {
        const miss = Object.keys(cost).filter(id => invCount(id) < cost[id]).map(id => ITEMS[id].name);
        addToast(`Brak paszy: ${miss.join(', ')}.`, { type: 'warn', icon: 'info' });
        sound('error');
      }
      return false;
    }
    payCost(cost);
    const start = (opts.startAt != null) ? opts.startAt : now;
    br.cycleStart = start;
    br.cycleEnd = start + (def.cycle * 1000) / speedMult();
    br.cycleCount = br.count;
    br.notified = false;
    if (!opts.silent) {
      sound('plant');
      addLog(`Hodowla (${def.name}): nakarmiono (${invListText(cost)}).`, 'good');
    }
    return true;
  }
  function grantBreedYield(def, count) {
    count = Math.max(1, Math.floor(count) || 1);
    const got = {}; let units = 0;
    Object.keys(def.yield).forEach(id => {
      const r = def.yield[id], q = randInt(r[0], r[1]) * count;
      if (q > 0) { addItem(id, q); got[id] = (got[id] || 0) + q; units += q; }
    });
    if (def.bonus) {
      for (let i = 0; i < count; i++) {
        if (Math.random() < def.bonus.chance) {
          const q = def.bonus.n || 1;
          addItem(def.bonus.id, q); got[def.bonus.id] = (got[def.bonus.id] || 0) + q; units += q;
        }
      }
    }
    state.counters.breedCollected = (state.counters.breedCollected || 0) + units;
    addXp('breeding', def.xp * count);
    return { got, units };
  }
  function clearBreedCycle(br) { br.cycleStart = 0; br.cycleEnd = 0; br.cycleCount = 0; br.notified = false; }
  function finishAutoBreedCycle(def, br, now) {
    const res = grantBreedYield(def, br.cycleCount || br.count);
    const text = invListText(res.got);
    addLog(`Hodowla (${def.name}): odebrano ${text}.`, 'good');
    if (!startBreedCycle(def, br, now, { silent: true })) {
      clearBreedCycle(br);
      addToast(`Brak paszy dla: ${def.name}. Produkcja wstrzymana.`, { type: 'warn', icon: 'info', ms: 2600 });
      addLog(`Hodowla (${def.name}): skończyła się pasza.`, 'warn');
    }
    return res;
  }
  function tickBreed(now) {
    if (offlineCtx) return;
    let changed = false;
    for (const def of BREED) {
      const br = state.breed[def.id];
      if (!br || !br.count) continue;
      if (br.cycleEnd > 0 && now >= br.cycleEnd) {
        if (br.auto) {
          finishAutoBreedCycle(def, br, now);
          changed = true;
        } else if (!br.notified) {
          br.notified = true;
          const yId = Object.keys(def.yield)[0];
          addToast(`Gotowe do odbioru: ${def.name}!`, { type: 'good', icon: (ITEMS[yId] && ITEMS[yId].icon) || 'paw', ms: 2800 });
          addLog(`Hodowla (${def.name}): płody czekają na odbiór.`, 'gold');
          changed = true;
        }
      } else if (br.cycleEnd <= 0 && br.auto) {
        if (canAfford(feedNeed(def, br.count)) && startBreedCycle(def, br, now, { silent: true })) changed = true;
      }
    }
    if (changed) {
      const breedingOpen = state.ui.view === 'farm' && state.ui.tabs.farm === 'breeding';
      markDirty({ panel: breedingOpen, right: true, top: true, mobile: true });
    }
  }
  function feedBreed(id) {
    const def = BREED_BY_ID[id], br = state.breed[id];
    if (!def || !br || br.count <= 0) return;
    if (br.cycleEnd > 0) {
      if (Date.now() >= br.cycleEnd) { collectBreed(id); return; }
      addToast(`${def.name} już pracują.`, { type: 'warn', icon: 'clock' }); return;
    }
    if (!startBreedCycle(def, br, Date.now())) return;
    addToast(`Nakarmiono: ${def.name}.`, { type: 'good', icon: 'paw', ms: 2200 });
    lastBreedSig = '';
    markDirty({ panel: state.ui.view === 'farm' && state.ui.tabs.farm === 'breeding', right: true, top: true, mobile: true });
  }
  function collectBreed(id) {
    const def = BREED_BY_ID[id], br = state.breed[id];
    if (!def || !br || br.count <= 0) return false;
    const now = Date.now();
    if (!(br.cycleEnd > 0 && now >= br.cycleEnd)) {
      addToast(`${def.name}: produkcja jeszcze trwa.`, { type: 'warn', icon: 'clock' }); return false;
    }
    const res = grantBreedYield(def, br.cycleCount || br.count);
    const text = invListText(res.got);
    const first = Object.keys(res.got)[0];
    sound('coin');
    addToast(`Odebrano: ${text}`, { type: 'good', icon: (ITEMS[first] && ITEMS[first].icon) || 'paw', ms: 2600 });
    addLog(`Hodowla (${def.name}): odebrano ${text}.`, 'good');
    if (br.auto && startBreedCycle(def, br, now, { silent: true })) {
      // auto cycle restarted
    } else {
      clearBreedCycle(br);
      if (br.auto) addToast(`Brak paszy dla: ${def.name}. Auto-produkcja wstrzymana.`, { type: 'warn', icon: 'info' });
    }
    lastBreedSig = '';
    markDirty({ panel: state.ui.view === 'farm' && state.ui.tabs.farm === 'breeding', right: true, top: true, mobile: true });
    return true;
  }
  function toggleBreedAuto(id, on) {
    const def = BREED_BY_ID[id], br = state.breed[id];
    if (!def || !br) return;
    br.auto = !!on;
    const now = Date.now();
    if (br.auto && br.count > 0) {
      if (br.cycleEnd > 0 && now >= br.cycleEnd) {
        lastBreedSig = '';
        collectBreed(id);
        return;
      }
      if (br.cycleEnd <= 0) {
        if (canAfford(feedNeed(def, br.count))) startBreedCycle(def, br, now, { silent: true });
        else addToast(`Auto włączone, ale brakuje paszy dla: ${def.name}.`, { type: 'warn', icon: 'info' });
      }
    }
    addLog(`Hodowla (${def.name}): auto-odbiór ${br.auto ? 'włączony' : 'wyłączony'}.`);
    sound('click');
    lastBreedSig = '';
    markDirty({ panel: state.ui.view === 'farm' && state.ui.tabs.farm === 'breeding', right: true, mobile: true });
  }

  /* ---------- shop, gear, quests ---------- */
  function buySeed(id, qty) {
    const seed = SEED_BY_ID[id]; if (!seed) return;
    qty = Math.max(1, Math.floor(qty) || 1);
    if ((state.lvl.farming || 1) < seed.lvl) {
      addToast(`${seed.name} wymaga poziomu rolnictwa ${seed.lvl}.`, { type: 'warn', icon: 'lock' });
      sound('error'); return;
    }
    const cost = seed.price * qty;
    if (state.gold < cost) {
      addToast(`Brak złota. Potrzebujesz ${fmt(cost)} zł.`, { type: 'warn', icon: 'coin' });
      sound('error'); return;
    }
    state.gold -= cost;
    addItem(id, qty);
    sound('coin');
    addToast(`Kupiono: ${qty}× ${ITEMS[id].name}.`, { type: 'good', icon: seed.crop, ms: 2200 });
    addLog(`Kupiono w targu: ${qty}× ${ITEMS[id].name} za ${fmt(cost)} zł.`, 'gold');
    markDirty({ panel: state.ui.view === 'journey' && state.ui.tabs.journey === 'shop', right: true, top: true, mobile: true });
  }
  function buyBlessing(id) {
    const b = BLESSINGS.find(x => x.id === id); if (!b) return;
    const lvl = state.blessings[id] || 0;
    if (lvl >= b.max) { addToast(`${b.name}: osiągnięto maksymalny poziom.`, { type: 'warn', icon: 'spark' }); return; }
    const cost = b.costs[lvl];
    if (state.sparks < cost) {
      addToast(`Brak iskier. Potrzebujesz ${cost}, masz ${state.sparks}.`, { type: 'warn', icon: 'spark' });
      sound('error'); return;
    }
    state.sparks -= cost;
    state.blessings[id] = lvl + 1;
    sound('level');
    addToast(`${b.name}: poziom ${lvl + 1}!`, { type: 'level', icon: b.icon, ms: 3000 });
    addLog(`Błogosławieństwo: ${b.name} osiąga poziom ${lvl + 1}.`, 'gold');
    markDirty({ panel: state.ui.view === 'journey' && state.ui.tabs.journey === 'shop', right: true, top: true, mobile: true, hero: true });
  }
  function sellItem(id, all, qty) {
    const it = ITEMS[id]; if (!it || !(it.sell > 0)) return;
    const have = invCount(id);
    if (have <= 0) return;
    let n = all ? have : Math.max(1, Math.floor(qty) || 1);
    n = Math.min(n, have);
    if (!removeItem(id, n)) return;
    const total = addGold(it.sell * n);
    sound('coin');
    addToast(`Sprzedano: ${n}× ${it.name} (+${fmt(total)} zł).`, { type: 'good', icon: 'coin', ms: 2200 });
    addLog(`Sprzedano: ${n}× ${it.name} za ${fmt(total)} zł.`, 'gold');
    const shopOpen = state.ui.view === 'journey' && state.ui.tabs.journey === 'shop';
    markDirty({ panel: shopOpen, right: true, top: true, mobile: true, hero: true });
  }
  function equipItem(id) {
    const it = ITEMS[id];
    if (!it || !it.gear || invCount(id) <= 0) return false;
    const slot = it.gear.slot;
    if (state.equipped[slot] === id) return false;
    state.equipped[slot] = id;
    sound('craft');
    addToast(`Założono: ${it.name}.`, { type: 'good', icon: id, ms: 2000 });
    addLog(`Założono: ${it.name} (${gearStatText(it)}).`, 'gold');
    const gearOpen = state.ui.view === 'combat' && state.ui.tabs.combat === 'gear';
    markDirty({ panel: gearOpen, right: true, hero: true, mobile: true, top: true });
    return true;
  }
  function unequipSlot(slot) {
    if (!state.equipped[slot]) return false;
    const it = ITEMS[state.equipped[slot]];
    state.equipped[slot] = null;
    sound('click');
    if (it) { addLog(`Zdjęto: ${it.name}.`); addToast(`Zdjęto: ${it.name}.`, { type: 'info', icon: it.id, ms: 1800 }); }
    const gearOpen = state.ui.view === 'combat' && state.ui.tabs.combat === 'gear';
    markDirty({ panel: gearOpen, right: true, hero: true, mobile: true, top: true });
    return true;
  }
  function claimQuest() {
    const q = currentQuest(); if (!q) return;
    const pr = questProgress(q);
    if (!pr.done) { addToast('To zadanie nie jest jeszcze ukończone.', { type: 'warn', icon: 'scroll' }); sound('error'); return; }
    const r = q.reward || {};
    if (r.gold) addGold(r.gold);
    if (r.sparks) state.sparks = (state.sparks || 0) + r.sparks;
    if (r.items) Object.keys(r.items).forEach(id => addItem(id, r.items[id]));
    if (r.title) state.title = r.title;
    if (r.xp) Object.keys(r.xp).forEach(sk => addXp(sk, r.xp[sk]));
    state.quests.done.push(q.id);
    sound('level');
    // Quest and achievement trackers share counters, so newly unlocked achievements appear immediately.
    addToast(`Ukończono zadanie: ${q.title}!`, { type: 'level', icon: 'scroll', ms: 3600 });
    addLog(`Odebrano nagrodę za zadanie „${q.title}”.`, 'gold');
    markDirty({ panel: true, right: true, top: true, mobile: true, nav: true, hero: true, profile: true });
  }

  /* ================= offline progress ================= */
  function simulateBreedOffline(now, seconds) {
    const anchor = now - seconds * 1000;
    for (const def of BREED) {
      const br = state.breed[def.id];
      if (!br || !br.count || !br.auto) continue;
      if (br.cycleEnd <= 0) {
        if (canAfford(feedNeed(def, br.count)) && startBreedCycle(def, br, now, { silent: true, startAt: anchor })) {
          // started at the beginning of the absence; count only completed cycles below
        } else continue;
      }
      let guard = 0;
      while (br.cycleEnd > 0 && br.cycleEnd <= now && guard++ < 8000) {
        const endAt = br.cycleEnd;
        grantBreedYield(def, br.cycleCount || br.count);
        offlineCtx.breedCycles++;
        if (canAfford(feedNeed(def, br.count)) && startBreedCycle(def, br, now, { silent: true, startAt: endAt })) {
          // next auto cycle started at the previous completion time
        } else {
          clearBreedCycle(br);
          offlineCtx.notes.push(`Hodowla (${def.name}): skończyła się pasza dla stada.`);
          break;
        }
      }
      if (br.cycleEnd > now) {
        // running cycle remains valid; nothing else to do
      } else if (br.auto && br.cycleEnd <= 0 && br.count > 0) {
        // cleared above due to missing feed
      }
    }
  }

  function simulateElapsed(seconds, opts) {
    opts = opts || {};
    seconds = clamp(Number(seconds) || 0, 0, MAX_OFFLINE);
    if (seconds < 1) return null;
    const now = Date.now();
    const awayStart = now - seconds * 1000;
    expireBuffs(now, true);
    offlineCtx = {
      items: {}, gold: 0, xp: 0, levels: [], kills: 0, actions: 0,
      breedCycles: 0, notes: [], sec: seconds, start: awayStart, startLvl: Object.assign({}, state.lvl),
      startSeen: Object.keys(state.seen).length
    };
    const task = state.task;
    if (task) {
      if (task.kind === 'gather') {
        const node = (NODES[task.skill] || []).find(n => n.id === task.nodeId);
        if (!node) state.task = null;
        else {
          const speed = speedMult();
          const total = Math.max(0, Number(task.prog) || 0) + seconds * speed;
          let times = Math.floor(total / node.dur);
          if (times > 150000) { times = 150000; task.prog = 0; }
          else task.prog = clamp(total - times * node.dur, 0, node.dur);
          if (times > 0) grantGather(task.skill, node, times);
        }
      } else if (task.kind === 'craft') {
        const rec = (RECIPES[task.skill] || []).find(r => r.id === task.recipeId);
        if (!rec) state.task = null;
        else {
          const speed = speedMult();
          const total = Math.max(0, Number(task.prog) || 0) + seconds * speed;
          const completions = Math.floor(total / rec.dur);
          const rem = total - completions * rec.dur;
          let stopped = false;
          for (let i = 0; i < completions && i < 30000; i++) {
            grantCraftRecipe(task.skill, rec);
            if (!canAfford(rec.in)) {
              state.task = null; stopped = true;
              offlineCtx.notes.push(`Przerwano wytwarzanie: ${ITEMS[rec.id].name} (brak składników).`);
              break;
            }
            payCost(rec.in);
            task.paid = Object.assign({}, rec.in);
          }
          if (!stopped && state.task === task) task.prog = clamp(rem, 0, rec.dur);
        }
      } else if (task.kind === 'combat') {
        simulateCombatTask(task, seconds);
      }
    }
    simulateBreedOffline(now, seconds);
    state.stats.playSec = (state.stats.playSec || 0) + seconds;
    const farmReady = state.farm.plots.filter(p => p && p.readyAt <= now).length;
    const summary = {
      sec: seconds, actions: offlineCtx.actions, kills: offlineCtx.kills, gold: offlineCtx.gold,
      xp: offlineCtx.xp, items: offlineCtx.items, levels: offlineCtx.levels, notes: offlineCtx.notes,
      breedCycles: offlineCtx.breedCycles, farmReady: farmReady,
      startSeen: offlineCtx.startSeen, startLvl: offlineCtx.startLvl
    };
    offlineCtx = null;
    state.lastSeen = Date.now();
    return summary;
  }
  function offlineHasChanges(s) {
    if (!s) return false;
    return !!(s.actions > 0 || s.kills > 0 || s.xp > 0 || s.gold > 0 || s.breedCycles > 0 || s.farmReady > 0 ||
      Object.keys(s.items || {}).length > 0 || (s.levels && s.levels.length) || (s.notes && s.notes.length));
  }
  function offlineSummaryText(s, short) {
    if (!s) return '';
    const bits = [];
    if (s.actions) bits.push(`${fmt(s.actions)} ${plural(s.actions, 'działanie', 'działania', 'działań')}`);
    if (s.kills) bits.push(`${fmt(s.kills)} ${plural(s.kills, 'pokonany potwór', 'pokonane potwory', 'pokonanych potworów')}`);
    if (s.breedCycles) bits.push(`${fmt(s.breedCycles)} ${plural(s.breedCycles, 'cykl hodowli', 'cykle hodowli', 'cykli hodowli')}`);
    if (s.gold) bits.push(`+${fmt(s.gold)} zł`);
    if (s.xp) bits.push(`+${fmt(s.xp)} XP`);
    if (!short && s.farmReady) bits.push(`${s.farmReady} ${plural(s.farmReady, 'gotowy plon', 'gotowe plony', 'gotowych plonów')}`);
    return bits.join(' · ') || 'upływ czasu';
  }

  /* ================= shell, scene and side-panel rendering ================= */
  const SLOT_NAMES = { weapon: 'Broń', armor: 'Zbroja', trinket: 'Amulet' };
  const SLOT_ICON = { weapon: 'sword', armor: 'armor', trinket: 'amulet' };
  const CAT_FILTERS = [['all', 'Wszystko'], ['raw', 'Surowce'], ['rare', 'Rzadkie'], ['food', 'Potrawy'], ['potion', 'Mikstury'], ['gear', 'Ekwipunek'], ['loot', 'Łupy'], ['card', 'Karty']];

  function xpMeter(skill) {
    const lvl = state.lvl[skill] || 1;
    if (lvl >= MAX_LEVEL) return { lvl, pct: 100, text: 'Maks. poziom', xp: 0, need: 0 };
    const need = xpNeed(lvl), xp = clamp(state.xp[skill] || 0, 0, need);
    return { lvl, pct: need ? (xp / need) * 100 : 100, text: `${fmt(xp)} / ${fmt(need)} XP`, xp, need };
  }
  function skillForContext() {
    const view = state.ui.view, tab = state.ui.tabs[view];
    if (view === 'gather' || view === 'craft' || view === 'farm') return tab;
    if (view === 'combat') return 'combat';
    return null;
  }
  function buffIcon(b) {
    if (b.attack) return 'swords';
    if (b.speed) return 'clock';
    if (b.luck) return 'clover';
    return 'spark';
  }
  function buffChipHtml(b, now) {
    now = now || Date.now();
    const cls = b.attack ? 'gold' : '';
    return `<span class="buff-chip ${cls}">${icon(buffIcon(b))}<span>${esc(b.label || 'Wzmocnienie')}</span><small data-buff-until="${b.until}">${fmtTime((b.until - now) / 1000)}</small></span>`;
  }
  function taskInfo(task) {
    if (!task) return null;
    if (task.kind === 'gather') {
      const node = (NODES[task.skill] || []).find(n => n.id === task.nodeId); if (!node) return null;
      const firstId = Object.keys(node.yield)[0];
      const yields = Object.keys(node.yield).concat(node.rare ? [node.rare.id] : []);
      return {
        kind: 'gather', icon: (ITEMS[firstId] && ITEMS[firstId].icon) || SKILLS[task.skill].icon,
        title: node.name, sub: `${SKILLS[task.skill].name} · Lv. ${node.lvl}`,
        target: { view: 'gather', tab: task.skill }, node, skill: task.skill, yields
      };
    }
    if (task.kind === 'craft') {
      const rec = (RECIPES[task.skill] || []).find(r => r.id === task.recipeId); if (!rec) return null;
      const it = ITEMS[rec.id];
      return {
        kind: 'craft', icon: it.icon, title: it.name, sub: `${SKILLS[task.skill].name} · Lv. ${rec.lvl}`,
        target: { view: 'craft', tab: task.skill }, rec, skill: task.skill, yields: Object.keys(rec.out)
      };
    }
    if (task.kind === 'combat') {
      const enemy = ENEMY_BY_ID[task.enemyId], zone = ZONES.find(z => z.id === task.zoneId); if (!enemy || !zone) return null;
      return {
        kind: 'combat', icon: 'swords', title: (enemy.boss ? '★ ' : '') + enemy.name,
        sub: `${zone.name} · Lv. ${enemy.lvl}`, target: { view: 'combat', tab: 'hunt' }, enemy, zone
      };
    }
    return null;
  }

  function renderBrand() {
    const el = $('brand'); if (!el) return;
    el.innerHTML = `<span class="brand-mark">${icon('logo')}</span><div><div class="brand-name">Pikselowe <span>Krainy</span></div><div class="brand-sub">Idlowe RPG</div></div>`;
    const mb = $('mobileBrand');
    if (mb) mb.innerHTML = `<span class="brand-mark">${icon('logo')}</span><span>Pikselowe <em>Krainy</em></span>`;
  }
  function renderProfile() {
    const el = $('profileCard'); if (!el) return;
    el.dataset.act = 'modal'; el.dataset.modal = 'settings';
    el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'Profil i ustawienia'); el.tabIndex = 0;
    el.title = 'Profil i ustawienia';
    el.innerHTML = `<div class="avatar"><canvas width="44" height="52" aria-hidden="true"></canvas></div>
      <div class="profile-meta"><div class="profile-name">${esc(state.name)}</div><div class="profile-title">${esc(state.title)}</div>
      <div class="profile-lvl">${icon('trophy')} Poziom łączny <b>${totalLevel()}</b></div></div>`;
    const cv = el.querySelector('canvas');
    if (cv) {
      const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
      try { PX.drawHero(g, 22, 51, { facing: 1, scale: 2, tool: null, t: 0, bob: 0 }); } catch (err) { console.warn(err); }
    }
  }
  function renderNav() {
    const cnt = claimableQuestCount() + claimableAchievementsCount() + (dailyInfo().claimedToday ? 0 : 1);
    const el = $('nav'); if (!el) return;
    el.innerHTML = NAV.map(n => `<button class="nav-btn ${state.ui.view === n.id ? 'active' : ''} ${n.id === 'journey' && cnt ? 'has-dot' : ''}" data-act="nav" data-view="${n.id}" ${state.ui.view === n.id ? 'aria-current="page"' : ''}>
      <span class="nav-ico">${icon(n.icon)}</span><span class="nav-txt"><b>${esc(n.name)}</b><small>${esc(n.sub)}</small></span>${n.id === 'journey' && cnt ? `<span class="nav-dot">${cnt}</span>` : ''}</button>`).join('');
  }
  function renderSideFoot() {
    const el = $('sideFoot'); if (!el) return;
    el.innerHTML = `<div class="save-status"><span class="save-dot" id="saveDot"></span><span id="saveText">Zapisano</span></div>
      <div class="foot-btns">
        <button class="icon-btn ${state.settings.sound ? '' : 'off'}" data-act="toggle-sound" title="${state.settings.sound ? 'Wyłącz dźwięk' : 'Włącz dźwięk'}" aria-label="Przełącz dźwięk">${icon('sound')}</button>
        <button class="icon-btn" data-act="modal" data-modal="settings" title="Ustawienia" aria-label="Ustawienia">${icon('gear')}</button>
        <button class="icon-btn" data-act="modal" data-modal="help" title="Pomoc" aria-label="Pomoc">${icon('info')}</button>
      </div>`;
  }
  function renderTop() {
    const nav = NAV.find(n => n.id === state.ui.view) || NAV[0];
    const tabDef = (TABS[state.ui.view] || []).find(t => t.id === state.ui.tabs[state.ui.view]) || { name: '' };
    const crumb = $('crumb');
    if (crumb) crumb.innerHTML = `${icon(nav.icon)}<span>Wyprawa</span><span style="opacity:.45">/</span><b>${esc(nav.name)} · ${esc(tabDef.name)}</b>`;
    document.querySelectorAll('[data-cur]').forEach(el => {
      const k = el.getAttribute('data-cur');
      if (k === 'gold') el.textContent = fmt(state.gold);
      else if (k === 'sparks') el.textContent = fmt(state.sparks);
    });
    const strip = $('buffStrip');
    if (strip) {
      const now = Date.now();
      strip.innerHTML = (state.buffs || []).filter(b => b.until > now).map(b => buffChipHtml(b, now)).join('');
    }
    document.title = `Pikselowe Krainy — ${nav.name}`;
  }
  function renderBottomNav() {
    const el = $('bottomNav'); if (!el) return;
    const cnt = claimableQuestCount() + claimableAchievementsCount() + (dailyInfo().claimedToday ? 0 : 1);
    el.innerHTML = NAV.map(n => `<button class="bn-btn ${state.ui.view === n.id ? 'active' : ''} ${n.id === 'journey' && cnt ? 'has-dot' : ''}" data-act="nav" data-view="${n.id}" ${state.ui.view === n.id ? 'aria-current="page"' : ''}>${icon(n.icon)}<span>${esc(n.short)}</span>${n.id === 'journey' && cnt ? `<span class="nav-dot">${cnt}</span>` : ''}</button>`).join('');
  }
  function renderSidebar() {
    renderProfile();
    renderNav();
    renderSideFoot();
  }
  function renderHeroInfo() {
    const info = currentSceneInfo();
    const badge = $('heroBadge'), chip = $('heroChip'), kicker = $('heroKicker'), title = $('heroTitle'), action = $('heroAction');
    if (badge) badge.innerHTML = `${icon(info.badge[0])}<span>${esc(info.badge[1])}</span>`;
    if (chip) chip.innerHTML = `${icon(info.chip.icon)}<span>${esc(info.chip.text)}</span>`;
    if (kicker) kicker.textContent = info.kicker;
    if (title) title.textContent = info.title;
    if (action) action.classList.toggle('hidden', !info.showBar);
  }

  function renderTaskCard() {
    const el = $('taskCard'); if (!el) return;
    const task = state.task;
    const head = `<div class="sc-head"><span class="sc-title">${icon('clock')} Bieżące zajęcie</span>${task ? `<button class="sc-link" data-act="go-task">Zmień</button>` : `<button class="sc-link" data-act="nav" data-view="gather">Wybierz</button>`}</div>`;
    if (!task) {
      el.innerHTML = head + `<div class="empty-state" style="padding:16px 12px">Brak aktywnego zajęcia.<br>Wybierz cel w panelu, a wyprawa ruszy sama.</div>`;
      return;
    }
    const info = taskInfo(task);
    if (!info) { state.task = null; el.innerHTML = head + `<div class="empty-state" style="padding:16px 12px">Brak aktywnego zajęcia.</div>`; return; }
    if (task.kind === 'combat') {
      el.innerHTML = head + `<div class="task-now"><span class="ico-tile">${icon(info.icon)}</span><div class="task-now-meta"><b>${esc(info.title)}</b><small><span class="pulse"></span>${esc(info.sub)}</small></div></div>
        <div class="task-hp">
          <div class="hp-row"><span>Bohater</span><div class="bar"><i id="hpHeroBar"></i></div><b id="hpHeroText"></b></div>
          <div class="hp-row"><span>Potwór</span><div class="bar rose"><i id="hpEnemyBar"></i></div><b id="hpEnemyText"></b></div>
        </div>
        <div class="task-actions">
          <label class="toggle" title="Automatycznie jedz potrawy, gdy HP spadnie poniżej 45%."><input type="checkbox" data-change="autoeat" ${state.settings.autoEat ? 'checked' : ''}><span class="track"></span>Auto-jedzenie</label>
          <button class="btn small danger" data-act="stop-task">${icon('close')} Przerwij</button>
        </div>`;
    } else {
      const yields = info.yields.map(id => `<span class="chip">${icon(id)} ${esc(ITEMS[id] ? ITEMS[id].name : id)}</span>`).join('');
      el.innerHTML = head + `<div class="task-now"><span class="ico-tile">${icon(info.icon)}</span><div class="task-now-meta"><b>${esc(info.title)}</b><small><span class="pulse"></span>${esc(info.sub)}</small></div></div>
        <div class="task-progress"><div class="bar"><i id="taskBar"></i></div><div class="tp-meta"><span id="taskTime"></span><b id="taskPct"></b></div></div>
        <div class="task-yields">${yields}</div>
        <div class="task-actions"><span class="chip">${icon('bolt')} Działa w tle</span><button class="btn small danger" data-act="stop-task">${icon('close')} Przerwij</button></div>`;
    }
  }
  function renderPotionsCard() {
    const el = $('potionsCard'); if (!el) return;
    const potions = ORDER.filter(id => ITEMS[id].cat === 'potion' && invCount(id) > 0);
    const head = `<div class="sc-head"><span class="sc-title">${icon('flask')} Mikstury</span><button class="sc-link" data-act="nav" data-view="craft" data-tab="brewing">Warz więcej</button></div>`;
    if (!potions.length) {
      el.innerHTML = head + `<div class="empty-state" style="padding:14px 10px">Brak mikstur. Uwarz je w Warzelni, by zyskać przewagę.</div>`;
      return;
    }
    el.innerHTML = head + potions.map(id => {
      const it = ITEMS[id], n = invCount(id);
      return `<div class="potion-row">${icon(id)}<div class="pm"><b>${esc(it.name)}</b><small>${esc(it.buff.label)}</small></div><span class="pn">×${n}</span><button class="btn tiny" data-act="use-item" data-id="${id}" title="Wypij miksturę">Wypij</button></div>`;
    }).join('');
  }
  function renderBagCard() {
    const el = $('bagCard'); if (!el) return;
    const items = ORDER.filter(id => invCount(id) > 0);
    const head = `<div class="sc-head"><span class="sc-title">${icon('bag')} Plecak</span><button class="sc-link" data-act="open-bag">Wszystko</button></div>`;
    if (!items.length) {
      el.innerHTML = head + `<div class="empty-state" style="padding:16px 12px">Plecak jest pusty. Zbieraj, walcz i wytwarzaj!</div>`;
      return;
    }
    const totalUnits = items.reduce((s, id) => s + invCount(id), 0);
    const slots = items.slice(0, 8).map(id => {
      const it = ITEMS[id];
      return `<button class="mini-slot" data-act="open-item" data-id="${id}" title="${esc(it.name)} — kliknij, by zobaczyć szczegóły"><span class="pico">${icon(id)}</span><b>${esc(it.name)}</b><span class="mini-qty">${fmt(invCount(id))}</span></button>`;
    }).join('');
    el.innerHTML = head + `<div class="mini-bag">${slots}</div><button class="mini-more" data-act="open-bag">${icon('bag')} Pełny plecak · ${items.length} ${plural(items.length, 'rodzaj', 'rodzaje', 'rodzajów')}, ${fmt(totalUnits)} szt.</button>`;
  }
  function renderLogCard() {
    const el = $('logCard'); if (!el) return;
    const rows = (state.log || []).slice(0, 8);
    const head = `<div class="sc-head"><span class="sc-title">${icon('journal')} Kronika wyprawy</span></div>`;
    if (!rows.length) { el.innerHTML = head + `<div class="empty-state" style="padding:14px 10px">Kronika czeka na pierwsze wpisy.</div>`; return; }
    el.innerHTML = head + `<div class="log-list">${rows.map(r => `<div class="log-row ${esc(r.type || '')}"><span class="log-dot"></span><span>${esc(r.text)}</span><time>${fmtClock(r.t)}</time></div>`).join('')}</div>`;
  }
  function renderRight() {
    renderTaskCard();
    renderPotionsCard();
    renderBagCard();
    renderLogCard();
  }

  function renderMobileTask() {
    const el = $('mobileTask'); if (!el) return;
    const now = Date.now();
    const buffs = (state.buffs || []).filter(b => b.until > now);
    const buffHtml = buffs.length ? `<div class="mt-buffs">${buffs.slice(0, 3).map(b => buffChipHtml(b, now)).join('')}</div>` : '';
    const task = state.task, info = taskInfo(task);
    if (!task || !info) {
      el.innerHTML = `<div class="mt-ico">${icon('clock')}</div><div class="mt-meta"><div class="mt-top"><b>Brak aktywnego zajęcia</b><span>Wybierz cel</span></div><div class="bar"><i style="width:0%"></i></div></div>${buffHtml}`;
      return;
    }
    el.innerHTML = `<div class="mt-ico">${icon(info.icon)}</div><div class="mt-meta"><div class="mt-top"><b>${esc(info.title)}</b><span id="mtTime"></span></div><div class="bar ${task.kind === 'combat' ? 'rose' : ''}"><i id="mtBar"></i></div></div>${buffHtml}`;
  }
  function renderMobile() {
    renderMobileTask();
    renderBottomNav();
  }

  function buildBattleEnv(env, task) {
    const enemy = ENEMY_BY_ID[task.enemyId]; if (!enemy || !task.battle) return;
    const b = task.battle, hs = heroStats();
    const heroHp = Math.max(0, b.heroHp || 0), enemyHp = Math.max(0, b.enemyHp || 0);
    env.battle = {
      enemy, active: heroHp > 0 && enemyHp > 0,
      enemyHpFrac: clamp(enemyHp / enemy.hp, 0, 1), heroHpFrac: clamp(heroHp / hs.maxHp, 0, 1),
      enemyAtkAt: battleFx.enemyAtkAt, heroAtkAt: battleFx.heroAtkAt,
      enemyFlashAt: battleFx.enemyFlashAt, heroFlashAt: battleFx.heroFlashAt,
      killedAt: battleFx.killedAt, spawnAt: battleFx.spawnAt, texts: battleFx.texts,
      idleText: heroHp <= 0 ? 'Bohater odpoczywa…' : 'Szukam przeciwnika…'
    };
  }
  function sceneEnv() {
    const info = currentSceneInfo();
    const env = { scene: info.scene, hit: hitState, p: 0, stir: false, paused: true, plots: [], animals: {} };
    const task = state.task;
    const now = Date.now();
    if (task && info.liveKind === task.kind) {
      if (task.kind === 'gather') {
        const node = (NODES[task.skill] || []).find(n => n.id === task.nodeId);
        if (node) env.p = clamp((task.prog % node.dur) / node.dur, 0, 1);
      } else if (task.kind === 'craft') {
        const rec = (RECIPES[task.skill] || []).find(r => r.id === task.recipeId);
        if (rec) { env.p = clamp((task.prog % rec.dur) / rec.dur, 0, 1); env.stir = true; env.paused = false; }
      } else if (task.kind === 'combat') {
        buildBattleEnv(env, task);
      }
    }
    env.plots = state.farm.plots.map(p => {
      if (!p) return {};
      const span = Math.max(1, p.readyAt - p.plantedAt);
      return { seedId: p.seedId, frac: clamp((now - p.plantedAt) / span, 0, 1), ready: now >= p.readyAt };
    });
    BREED.forEach(b => { env.animals[b.id] = (state.breed[b.id] && state.breed[b.id].count) || 0; });
    return env;
  }

  /* ================= panel rendering ================= */
  function renderPanelHead() {
    const el = $('panelHead'); if (!el) return;
    const view = state.ui.view, nav = NAV.find(n => n.id === view) || NAV[0];
    const skill = skillForContext();
    let meter = '';
    if (skill) {
      const m = xpMeter(skill);
      meter = `<div class="skill-meter"><span>${icon(SKILLS[skill].icon)} ${esc(SKILLS[skill].name)} <b>Lv. ${m.lvl}</b></span><div class="bar"><i style="width:${m.pct.toFixed(1)}%"></i></div><span>${esc(m.text)}</span></div>`;
    } else {
      meter = `<div class="skill-meter"><span class="lvl-pill">${icon('trophy')} Poziom łączny ${totalLevel()}</span></div>`;
    }
    el.innerHTML = `<div class="panel-title-wrap"><span class="ico-tile">${icon(nav.icon)}</span><div><h2>${esc(nav.name)}</h2><p>${esc(nav.desc)}</p></div></div>${meter}`;
  }
  function renderSubtabs() {
    const el = $('subtabs'); if (!el) return;
    const view = state.ui.view, activeTab = state.ui.tabs[view], claim = claimableQuestCount(), achClaim = claimableAchievementsCount();
    el.innerHTML = (TABS[view] || []).map(t => {
      const active = t.id === activeTab;
      const dot = view === 'journey' && ((t.id === 'quests' && claim) || (t.id === 'achievements' && (achClaim || !dailyInfo().claimedToday))) ? '<span class="dot"></span>' : '';
      return `<button class="subtab ${active ? 'active' : ''}" role="tab" aria-selected="${active}" data-act="tab" data-view="${view}" data-tab="${t.id}">${icon(t.icon)}<span>${esc(t.name)}</span>${dot}</button>`;
    }).join('');
  }

  function renderGatherPanel() {
    const skill = state.ui.tabs.gather, nodes = NODES[skill] || [], lvl = state.lvl[skill] || 1;
    const speed = speedMult(), xpMul = xpMult(), task = state.task;
    const cards = nodes.map(n => {
      const locked = lvl < n.lvl;
      const active = !!(task && task.kind === 'gather' && task.skill === skill && task.nodeId === n.id);
      const yieldIds = Object.keys(n.yield), firstId = yieldIds[0];
      const duration = n.dur / speed;
      const meta = [
        `<span class="chip">${icon('clock')} ${fmtSec(duration)}</span>`,
        `<span class="chip">${icon('spark')} +${fmt(Math.round(n.xp * xpMul))} XP</span>`
      ];
      yieldIds.forEach(id => {
        const r = n.yield[id];
        meta.push(`<span class="chip good">${icon(id)} ${esc(ITEMS[id].name)} ${fmtQty(r[0], r[1])}</span>`);
      });
      if (n.rare) meta.push(`<span class="chip violet">${icon(n.rare.id)} ${esc(ITEMS[n.rare.id].name)} ${Math.round(n.rare.chance * 100)}%</span>`);
      let foot;
      if (active) foot = `<span class="active-flag"><span class="pulse"></span>Trwa</span>`;
      else if (locked) foot = `<span class="lock-note">${icon('lock')} Wymaga poziomu ${n.lvl}</span>`;
      else foot = `<span class="status">${icon('bolt')} Gotowe do pracy</span>`;
      const arrow = locked ? `<span class="btn tiny"><span>${icon('lock')}</span>Zablokowane</span>` : active ? `<span class="btn tiny"><span>${icon('check')}</span>W toku</span>` : `<span class="btn tiny primary">${icon(SKILLS[skill].icon)} Zbieraj</span>`;
      const bar = active ? `<div class="bar tc-progress"><i data-task-inline-bar></i></div>` : '';
      return `<div class="task-card ${active ? 'active' : ''} ${locked ? 'locked' : ''}" role="button" tabindex="0" data-act="gather" data-skill="${skill}" data-node="${n.id}" aria-disabled="${locked}">
        ${active ? '<span class="corner-ribbon">W toku</span>' : ''}
        <div class="tc-main"><span class="ico-tile">${icon(firstId)}</span><div class="tc-info"><div class="tc-name">${esc(n.name)} <span class="lvl-pill ${locked ? 'locked' : ''}">Lv. ${n.lvl}</span></div><div class="tc-desc">${esc(n.desc)}</div><div class="tc-meta">${meta.join('')}</div></div></div>
        ${bar}<div class="tc-foot">${foot}${arrow}</div></div>`;
    }).join('');
    $('panelBody').innerHTML = `<div class="card-grid">${cards}</div>`;
  }

  function renderCraftPanel() {
    const skill = state.ui.tabs.craft, recipes = RECIPES[skill] || [], lvl = state.lvl[skill] || 1;
    const speed = speedMult(), xpMul = xpMult(), task = state.task;
    const cards = recipes.map(rec => {
      const item = ITEMS[rec.id], locked = lvl < rec.lvl, afford = canAfford(rec.in);
      const active = !!(task && task.kind === 'craft' && task.skill === skill && task.recipeId === rec.id);
      const cost = Object.keys(rec.in).map(id => {
        const need = rec.in[id], have = invCount(id);
        return `<span class="ing ${have >= need ? 'have' : 'lack'}">${icon(id)} <b>${fmt(have)}</b>/${need}</span>`;
      }).join('');
      const meta = [
        `<span class="chip">${icon('clock')} ${fmtSec(rec.dur / speed)}</span>`,
        `<span class="chip">${icon('spark')} +${fmt(Math.round(rec.xp * xpMul))} XP</span>`
      ];
      if (rec.gear) {
        meta.push(`<span class="chip good">${icon(item.icon)} ${esc(gearStatText(item))}</span>`);
        meta.push(`<span class="chip ${RARITY_CHIP[item.rarity] || ''}">${esc(RARITY_NAMES[item.rarity] || '')}</span>`);
      }
      let foot;
      if (active) foot = `<span class="active-flag"><span class="pulse"></span>Trwa</span>`;
      else if (locked) foot = `<span class="lock-note">${icon('lock')} Wymaga poziomu ${rec.lvl}</span>`;
      else if (!afford) foot = `<span class="status" style="color:#ffabb2">${icon('info')} Brak składników</span>`;
      else foot = `<span class="status">${icon('check')} Można wytworzyć</span>`;
      const btn = locked ? `<span class="btn tiny"><span>${icon('lock')}</span>Zablokowane</span>` : active ? `<span class="btn tiny"><span>${icon('check')}</span>W toku</span>` : `<span class="btn tiny ${afford ? 'primary' : ''}">${icon(SKILLS[skill].icon)} Wytwórz</span>`;
      const bar = active ? `<div class="bar tc-progress"><i data-task-inline-bar></i></div>` : '';
      return `<div class="task-card ${active ? 'active' : ''} ${locked ? 'locked' : ''} ${(!afford && !active) ? 'unaffordable' : ''}" role="button" tabindex="0" data-act="craft" data-skill="${skill}" data-recipe="${rec.id}" aria-disabled="${locked}">
        ${active ? '<span class="corner-ribbon">W toku</span>' : ''}
        <div class="tc-main"><span class="ico-tile">${icon(rec.id)}</span><div class="tc-info"><div class="tc-name">${esc(item.name)} <span class="lvl-pill ${locked ? 'locked' : ''}">Lv. ${rec.lvl}</span></div><div class="tc-desc">${esc(rec.desc || item.desc || '')}</div><div class="tc-meta">${meta.join('')}</div><div class="cost-line" style="margin-top:6px">${cost}</div></div></div>
        ${bar}<div class="tc-foot">${foot}${btn}</div></div>`;
    }).join('');
    $('panelBody').innerHTML = `<div class="card-grid">${cards}</div>`;
  }

  function renderFarmPanel() {
    const lvl = state.lvl.farming || 1, now = Date.now();
    const sel = SEED_BY_ID[state.ui.selectedSeed] || SEEDS[0];
    const selectedCount = invCount(sel.id), selectedLocked = lvl < sel.lvl;
    const seedsHtml = SEEDS.map(s => {
      const locked = lvl < s.lvl, cnt = invCount(s.id);
      return `<button class="seed-pill ${s.id === sel.id ? 'active' : ''} ${locked ? 'locked' : ''} ${cnt <= 0 ? 'none' : ''}" data-act="select-seed" data-seed="${s.id}" title="${esc(s.desc)} (wymaga poziomu ${s.lvl})">${icon(s.crop)}<span>${esc(s.name)}</span><b>${fmt(cnt)}</b></button>`;
    }).join('');
    const readyCount = state.farm.plots.filter(p => p && now >= p.readyAt).length;
    const canPlantAny = !selectedLocked && selectedCount > 0 && state.farm.plots.some((p, i) => !p && plotUnlocked(i));
    const toolbar = `<div class="farm-toolbar">
      <div class="seed-picker">${seedsHtml}</div>
      <div class="tc-meta" style="margin:0">
        <button class="btn small ${canPlantAny ? 'primary' : ''}" data-act="plant-all" ${canPlantAny ? '' : 'disabled'}>${icon('sprout')} Zasiej wybrane</button>
        <button class="btn small ${readyCount ? 'moss' : ''}" data-act="harvest-all" ${readyCount ? '' : 'disabled'}>${icon('check')} Zbierz gotowe${readyCount ? ` (${readyCount})` : ''}</button>
      </div>
    </div>`;
    const plots = state.farm.plots.map((p, i) => {
      if (!plotUnlocked(i)) {
        return `<div class="plot locked"><span class="pico">${icon('lock')}</span><b>Pole ${i + 1}</b><small>Odblokujesz na poziomie rolnictwa ${PLOT_UNLOCK[i]}</small></div>`;
      }
      if (!p) {
        const canPlant = !selectedLocked && selectedCount > 0;
        return `<div class="plot">
          <div class="plot-top"><span class="plot-no">Pole ${i + 1}</span><span class="chip">Puste</span></div>
          <div class="plot-body"><div class="plot-plant empty">${icon(sel.crop)}</div><div class="plot-info"><b>Puste pole</b><small>Wybrano: ${esc(sel.name)} · masz ${fmt(selectedCount)} nasion</small></div></div>
          <div class="plot-foot"><span class="time">Rośnie ${fmtTime(sel.grow)}</span><button class="btn small ${canPlant ? 'primary' : ''}" data-act="plant" data-plot="${i}" ${canPlant ? '' : 'disabled'}>${icon('sprout')} Zasiej</button></div>
        </div>`;
      }
      const seed = SEED_BY_ID[p.seedId] || sel;
      const span = Math.max(1, p.readyAt - p.plantedAt);
      const pct = clamp((now - p.plantedAt) / span, 0, 1);
      const isReady = now >= p.readyAt;
      const remain = (p.readyAt - now) / 1000;
      const yIds = Object.keys(seed.yield);
      const yText = yIds.map(id => `${fmtQty(seed.yield[id][0], seed.yield[id][1])}× ${ITEMS[id].name}`).join(', ');
      const plantCls = isReady ? 'ready' : (pct < 0.48 ? 'sprout' : '');
      const foot = isReady
        ? `<span class="time">Gotowe do zbioru!</span><button class="btn small primary" data-act="harvest" data-plot="${i}">${icon('bag')} Zbierz</button>`
        : `<span class="time">Jeszcze <span data-plot-time="${i}">${fmtTime(remain)}</span></span><button class="btn small" disabled>Rośnie</button>`;
      return `<div class="plot ${isReady ? 'ready' : ''}">
        <div class="plot-top"><span class="plot-no">Pole ${i + 1}</span><span class="chip ${isReady ? 'gold' : ''}">${isReady ? 'Dojrzałe' : 'Rośnie'}</span></div>
        <div class="plot-body"><div class="plot-plant ${plantCls}">${icon(seed.crop)}</div><div class="plot-info"><b>${esc(seed.name)}</b><small>Plon: ${esc(yText)} · ${seed.xp} XP</small></div></div>
        <div class="bar ${isReady ? 'gold' : ''}"><i data-plot-bar="${i}" style="width:${(pct * 100).toFixed(1)}%"></i></div>
        <div class="plot-foot">${foot}</div>
      </div>`;
    }).join('');
    $('panelBody').innerHTML = toolbar + `<div class="plot-grid">${plots}</div>`;
  }

  function renderBreedPanel() {
    const lvl = state.lvl.breeding || 1, now = Date.now();
    const cards = BREED.map(def => {
      const br = state.breed[def.id];
      const unlocked = lvl >= def.lvl;
      const count = br.count || 0, maxed = count >= def.max;
      const cost = breedCost(def, count);
      const showCount = Math.max(1, count);
      const yields = breedYieldTotal(def, showCount);
      const feed = feedNeed(def, showCount);
      const canFeed = canAfford(feedNeed(def, count));
      const ready = count > 0 && br.cycleEnd > 0 && now >= br.cycleEnd;
      const active = count > 0 && br.cycleEnd > 0;
      const pct = active ? clamp((now - br.cycleStart) / Math.max(1, br.cycleEnd - br.cycleStart), 0, 1) : 0;
      const yChips = Object.keys(yields).map(id => `<span class="chip good">${icon(id)} ${fmtQty(yields[id][0], yields[id][1])}× ${esc(ITEMS[id].name)}</span>`).join('');
      const feedChips = Object.keys(feed).map(id => `<span class="chip">${icon(id)} ${fmt(feed[id])}× ${esc(ITEMS[id].name)}</span>`).join('');
      const bonusChip = def.bonus ? `<span class="chip violet">${icon(def.bonus.id)} ${esc(ITEMS[def.bonus.id].name)} ${Math.round(def.bonus.chance * 100)}%</span>` : '';
      let status = '', bar = '', action = '';
      if (!unlocked) {
        status = `<span class="breed-status warn">${icon('lock')} Wymaga poziomu hodowli ${def.lvl}</span>`;
      } else if (count <= 0) {
        status = `<span class="breed-status">Kup pierwsze zwierzęta, aby rozpocząć hodowlę.</span>`;
      } else if (ready) {
        status = `<span class="breed-status ok">${icon('check')} Gotowe do odbioru!</span>`;
      } else if (active) {
        status = `<span class="breed-status">${icon('clock')} Cykl kończy się za <b data-breed-time="${def.id}">${fmtTime((br.cycleEnd - now) / 1000)}</b></span>`;
      } else if (br.auto) {
        status = `<span class="breed-status warn">${icon('info')} Auto czeka na paszę</span>`;
      } else {
        status = `<span class="breed-status ${canFeed ? 'ok' : 'warn'}">${canFeed ? `${icon('heart')} Nakarm stado, by rozpocząć cykl` : `${icon('info')} Brak paszy na cykl`}</span>`;
      }
      if (count > 0) bar = `<div class="bar ${ready ? 'gold' : ''}"><i data-breed-bar="${def.id}" style="width:${(pct * 100).toFixed(1)}%"></i></div>`;
      if (ready) action = `<button class="btn small primary" data-act="collect-breed" data-id="${def.id}">${icon('bag')} Odbierz</button>`;
      else if (count > 0 && !active) action = `<button class="btn small ${canFeed ? 'primary' : ''}" data-act="feed-breed" data-id="${def.id}" ${unlocked && canFeed ? '' : 'disabled'}>${icon('heart')} Nakarm</button>`;
      else if (active) action = `<span class="chip">${icon('clock')} W produkcji</span>`;
      const buyBtn = maxed
        ? `<span class="chip gold">${icon('paw')} Maks. stado ${def.max}</span>`
        : `<button class="btn tiny" data-act="buy-animal" data-id="${def.id}" ${(!unlocked || state.gold < cost) ? 'disabled' : ''} title="Powiększ stado">${icon('coin')} +1 szt. za ${fmt(cost)} zł</button>`;
      const autoToggle = `<label class="toggle" title="Automatycznie odbieraj płody i karm zwierzęta, dopóki masz paszę."><input type="checkbox" data-change="breed-auto" data-id="${def.id}" ${br.auto ? 'checked' : ''} ${(unlocked && count > 0) ? '' : 'disabled'}><span class="track"></span>Auto</label>`;
      const lvlPill = unlocked ? `Lv. ${def.lvl}` : `${icon('lock')} Lv. ${def.lvl}`;
      return `<div class="breed-card ${unlocked ? '' : 'locked'} ${ready ? 'ready' : ''}" data-breed="${def.id}">
        <div class="breed-top">
          <div class="breed-pic ${count > 0 ? '' : 'empty'}"><canvas width="64" height="64" data-animal-id="${def.id}" aria-hidden="true"></canvas></div>
          <div style="min-width:0;flex:1"><div class="breed-name">${esc(def.name)} <span class="lvl-pill ${unlocked ? '' : 'locked'}">${lvlPill}</span></div><div class="breed-sub">${esc(def.desc)}</div><div class="breed-sub">Stado: <b>${count}/${def.max}</b>${count > 0 ? ` · cykl ${fmtSec(def.cycle / speedMult())}` : ''}</div></div>
        </div>
        <div class="breed-stats">${yChips}${feedChips}${bonusChip}</div>
        <div style="display:grid;gap:5px">${bar}${status}</div>
        <div class="breed-foot">${autoToggle}<div class="tc-meta" style="margin:0">${action}${buyBtn}</div></div>
      </div>`;
    }).join('');
    const note = `<div class="zone-note"><span>${icon('paw')} Zbieraj płody z zagrody i sprzedawaj je na targu. Auto-odbiór zużywa paszę z plecaka.</span><span class="chip">${icon('clock')} Mnożnik szybkości: ×${speedMult().toFixed(2).replace('.', ',')}</span></div>`;
    $('panelBody').innerHTML = note + `<div class="breed-grid">${cards}</div>`;
  }

  function renderHuntPanel() {
    const lvl = state.lvl.combat || 1;
    const zone = ZONES.find(z => z.id === state.ui.zone) || ZONES[0];
    const tabs = ZONES.map(z => {
      const locked = lvl < z.req;
      return `<button class="zone-tab ${z.id === zone.id ? 'active' : ''} ${locked ? 'locked' : ''}" data-act="select-zone" data-zone="${z.id}">${icon(z.icon)}<span>${esc(z.name)}<small>${locked ? `Wymaga Lv. ${z.req}` : (z.id === zone.id ? 'Wybrana kraina' : `Od Lv. ${z.req}`)}</small></span></button>`;
    }).join('');
    const note = `<div class="zone-note"><span>${icon(zone.icon)} ${esc(zone.desc)}</span><span class="chip ${lvl >= zone.req ? 'good' : 'bad'}">${icon(lvl >= zone.req ? 'check' : 'lock')} ${lvl >= zone.req ? 'Kraina odblokowana' : `Wymaga poziomu walki ${zone.req}`}</span></div>`;
    const hs = heroStats();
    const summary = `<div class="combat-summary">
      <div class="stat-box">${icon('swords')}<div><small>Atak</small><b>${fmt(hs.atk)}</b></div></div>
      <div class="stat-box">${icon('shield')}<div><small>Obrona</small><b>${fmt(hs.def)}</b></div></div>
      <div class="stat-box">${icon('heart')}<div><small>Życie</small><b>${fmt(hs.maxHp)}</b></div></div>
      <div class="stat-box">${icon('bolt')}<div><small>Kryt</small><b>${Math.round(hs.crit * 100)}%</b></div></div>
    </div>`;
    const cards = zone.enemies.map(e => {
      const locked = lvl < zone.req || lvl < e.req;
      const active = !!(state.task && state.task.kind === 'combat' && state.task.enemyId === e.id);
      const lootChips = (e.loot || []).slice(0, 4).map(l => `<span class="loot-chip">${icon(l.id)} ${esc(ITEMS[l.id].name.replace(/^Karta: /, 'Karta '))}</span>`).join('');
      const needLvl = Math.max(zone.req, e.req);
      const btnText = active ? 'Polowanie trwa' : locked ? `Wymaga Lv. ${needLvl}` : 'Poluj';
      const btnCls = active || locked ? '' : 'primary';
      return `<div class="enemy-card ${active ? 'active' : ''} ${locked ? 'locked' : ''}" role="button" tabindex="0" data-act="hunt" data-zone="${zone.id}" data-enemy="${e.id}" aria-disabled="${locked}">
        <div class="enemy-art ${e.boss ? 'boss' : ''}"><canvas width="80" height="80" data-enemy-id="${e.id}" aria-hidden="true"></canvas></div>
        <div class="enemy-name"><span>${e.boss ? '★ ' : ''}${esc(e.name)}</span><span class="lvl">Lv. ${e.lvl}</span></div>
        <div class="enemy-stats"><span class="chip">${icon('heart')} ${fmt(e.hp)} HP</span><span class="chip">${icon('swords')} ${e.atk}</span><span class="chip">${icon('shield')} ${e.def}</span><span class="chip gold">${icon('spark')} ${fmt(e.xp)} XP</span></div>
        <div class="enemy-loot">${lootChips}</div>
        ${active ? '<div class="bar rose tc-progress"><i data-enemy-card-bar></i></div>' : ''}
        <span class="btn small ${btnCls}">${icon(active ? 'swords' : locked ? 'lock' : 'swords')} ${esc(btnText)}</span>
      </div>`;
    }).join('');
    $('panelBody').innerHTML = `<div class="zone-tabs">${tabs}</div>${note}${summary}<div class="enemy-grid">${cards}</div>`;
  }

  function renderGearPanel() {
    const hs = heroStats();
    const summary = `<div class="combat-summary">
      <div class="stat-box">${icon('swords')}<div><small>Atak</small><b>${fmt(hs.atk)}</b></div></div>
      <div class="stat-box">${icon('shield')}<div><small>Obrona</small><b>${fmt(hs.def)}</b></div></div>
      <div class="stat-box">${icon('heart')}<div><small>Życie</small><b>${fmt(hs.maxHp)}</b></div></div>
      <div class="stat-box">${icon('bolt')}<div><small>Kryt</small><b>${Math.round(hs.crit * 100)}%</b></div></div>
    </div>`;
    const slots = ['weapon', 'armor', 'trinket'].map(slot => {
      const id = state.equipped[slot], it = id ? ITEMS[id] : null;
      return `<div class="equip-slot ${it ? '' : 'empty'}">
        <span class="ico-tile sm ${it ? '' : 'empty'}">${icon(it ? it.id : SLOT_ICON[slot])}</span>
        <div class="equip-meta"><small>${SLOT_NAMES[slot]}</small><b>${it ? esc(it.name) : 'Puste'}</b><span>${it ? esc(gearStatText(it)) : 'Brak założonego przedmiotu'}</span></div>
        ${it ? `<button class="btn tiny ghost" data-act="unequip" data-slot="${slot}" title="Zdejmij">${icon('close')}</button>` : ''}
      </div>`;
    }).join('');
    const eqSet = new Set(Object.keys(state.equipped).map(k => state.equipped[k]).filter(Boolean));
    const gearIds = ORDER.filter(id => ITEMS[id].cat === 'gear' && invCount(id) > 0).sort((a, b) => (eqSet.has(b) ? 1 : 0) - (eqSet.has(a) ? 1 : 0));
    const list = gearIds.length ? gearIds.map(id => {
      const it = ITEMS[id], isEq = state.equipped[it.gear.slot] === id;
      return `<div class="gear-item ${isEq ? 'equipped' : ''}">
        <span class="ico-tile">${icon(id)}</span>
        <div class="gear-info"><b>${esc(it.name)}${invCount(id) > 1 ? ` ×${invCount(id)}` : ''}</b><small>${esc(gearStatText(it))}${isEq ? ' · założone' : ''}</small></div>
        <button class="btn tiny ${isEq ? 'ghost' : 'primary'}" data-act="equip" data-id="${id}" ${isEq ? 'disabled' : ''}>${isEq ? 'Założone' : 'Załóż'}</button>
        <button class="icon-btn" data-act="open-item" data-id="${id}" title="Szczegóły przedmiotu" aria-label="Szczegóły: ${esc(it.name)}">${icon('info')}</button>
      </div>`;
    }).join('') : `<div class="empty-state">Nie masz jeszcze ekwipunku w plecaku. Wykuj broń i zbroję w Kuźni.</div>`;
    $('panelBody').innerHTML = `${summary}<div class="section-label">Założony ekwipunek <b>${icon('shield')} Obrona i atak rosną z poziomem walki</b></div><div class="equip-slots">${slots}</div><div class="section-label" style="margin-top:16px">Ekwipunek w plecaku <b>${gearIds.length} ${plural(gearIds.length, 'przedmiot', 'przedmioty', 'przedmiotów')}</b></div><div class="gear-list">${list}</div>`;
  }

  function renderQuestsPanel() {
    const q = currentQuest();
    const doneIds = state.quests.done;
    let currentHtml = '';
    if (!q) {
      currentHtml = `<div class="quest-current"><div class="quest-kicker">Wyprawa ukończona</div><div class="quest-title">Wszystkie zadania wykonane!</div><div class="quest-desc">Twoja legenda obrosła w pieśni. Wciąż możesz rozwijać rzemiosło, hodowlę i walkę — kolejne wyzwania czekają w krainach.</div></div>`;
    } else {
      const pr = questProgress(q), idx = QUESTS.findIndex(x => x.id === q.id);
      const rewards = questRewardChips(q);
      currentHtml = `<div class="quest-current">
        <div class="quest-kicker">Zadanie ${idx + 1} z ${QUESTS.length}${pr.done ? ' · ukończone' : ''}</div>
        <div class="quest-title">${esc(q.title)}</div>
        <div class="quest-desc">${esc(q.desc)}</div>
        <div class="quest-goal"><span class="q-ico">${icon(questGoalIcon(q))}</span><div class="q-meta"><b>${esc(q.goal.label)}: ${fmt(Math.min(pr.cur, pr.target))} / ${fmt(pr.target)}</b><div class="bar ${pr.done ? 'gold' : ''}"><i style="width:${(pr.pct * 100).toFixed(1)}%"></i></div><small>${pr.done ? 'Cel osiągnięty — odbierz nagrodę!' : 'Postęp liczony jest automatycznie.'}</small></div></div>
        <div class="quest-rewards"><div class="chip-row">${rewards}</div><button class="btn ${pr.done ? 'primary' : ''}" data-act="claim-quest" ${pr.done ? '' : 'disabled'}>${icon(pr.done ? 'trophy' : 'lock')} ${pr.done ? 'Odbierz nagrodę' : 'W trakcie'}</button></div>
      </div>`;
    }
    const done = QUESTS.filter(x => doneIds.includes(x.id));
    const doneHtml = done.length ? `<div class="section-label">Ukończone zadania <b>${done.length} / ${QUESTS.length}</b></div><div class="quest-done-list">${done.slice().reverse().map(d => `<div class="quest-done"><span class="check">${icon('check')}</span><div><b>${esc(d.title)}</b><small>Nagroda odebrana · +${d.reward.gold || 0} zł${d.reward.sparks ? `, +${d.reward.sparks} iskier` : ''}</small></div></div>`).join('')}</div>` : '';
    $('panelBody').innerHTML = currentHtml + doneHtml;
  }

  function renderAchievementsPanel() {
    const info = dailyInfo();
    const claimedCount = ACHIEVEMENTS.filter(a => isAchievementClaimed(a.id)).length;
    const dailyDays = DAILY_REWARDS.map((r, i) => {
      const day = i + 1;
      const active = day === info.dayIndex && !info.claimedToday;
      const done = day < info.dayIndex || (day === info.dayIndex && info.claimedToday);
      return `<div class="daily-day ${active ? 'active' : ''} ${done ? 'done' : ''}">
        <small>Dzień ${day}</small><span class="ico-tile sm">${icon(day === 7 ? 'crown' : day % 2 ? 'coin' : 'spark')}</span>
        <b>${fmt(r.gold)} zł</b><em>+${r.sparks} isk.</em>
      </div>`;
    }).join('');
    const dailyCard = `<div class="daily-card">
      <div class="daily-head"><div><b>${icon('spark')} Codzienny rytuał</b><small>Seria: ${fmt((state.daily && state.daily.streak) || 0)} ${plural((state.daily && state.daily.streak) || 0, 'dzień', 'dni', 'dni')} · cykl 7-dniowy</small></div>
      <button class="btn ${info.claimedToday ? '' : 'primary'}" data-act="claim-daily" ${info.claimedToday ? 'disabled' : ''}>${info.claimedToday ? `${icon('check')} Odebrano dzisiaj` : `${icon('spark')} Odbierz dzień ${info.dayIndex}`}</button></div>
      <div class="daily-days">${dailyDays}</div>
    </div>`;
    const cards = ACHIEVEMENTS.map(a => {
      const claimed = isAchievementClaimed(a.id), pr = achievementProgress(a), done = pr.done;
      const meta = a.goal.type === 'playSec'
        ? `${fmtDuration(Math.min(pr.cur, pr.target))} / ${fmtDuration(pr.target)}`
        : `${fmt(Math.min(pr.cur, pr.target))} / ${fmt(pr.target)}`;
      const btn = claimed
        ? `<span class="chip good">${icon('check')} Zdobyte</span>`
        : done
          ? `<button class="btn small primary" data-act="claim-achievement" data-id="${esc(a.id)}">${icon('trophy')} Odbierz nagrodę</button>`
          : `<span class="chip">${icon('lock')} W trakcie</span>`;
      return `<div class="ach-card ${claimed ? 'claimed' : ''} ${done && !claimed ? 'ready' : ''}">
        <span class="ico-tile lg">${icon(a.icon || 'trophy')}</span>
        <div class="ach-info"><b>${esc(a.name)}</b><p>${esc(a.desc)}</p>
          <div class="ach-progress"><div class="bar ${done ? 'gold' : ''}"><i style="width:${(pr.pct * 100).toFixed(1)}%"></i></div><small>${esc(a.goal.label)}: ${meta}</small></div>
          <div class="chip-row">${achievementRewardChips(a.reward)}</div>
        </div>
        <div class="ach-action">${btn}</div>
      </div>`;
    }).join('');
    $('panelBody').innerHTML = `${dailyCard}
      <div class="section-label" style="margin-top:14px">Osiągnięcia wyprawy <b>${icon('trophy')} ${claimedCount} / ${ACHIEVEMENTS.length} zdobytych</b></div>
      <div class="ach-grid">${cards}</div>`;
  }

  function renderCollectionPanel() {
    const seenCount = ORDER.filter(id => state.seen[id]).length;
    const filter = state.ui.colFilter || 'all';
    const list = ORDER.filter(id => filter === 'all' || ITEMS[id].cat === filter);
    const counts = {}; CAT_FILTERS.forEach(([id]) => { counts[id] = id === 'all' ? ORDER.length : ORDER.filter(x => ITEMS[x].cat === id).length; });
    const pills = CAT_FILTERS.map(([id, name]) => `<button class="filter-pill ${filter === id ? 'active' : ''}" data-act="col-filter" data-filter="${id}">${esc(name)} ${counts[id]}</button>`).join('');
    const cards = list.map(id => {
      const it = ITEMS[id], seen = !!state.seen[id], cnt = invCount(id);
      const rare = ['rare', 'epic', 'legendary'].includes(it.rarity);
      const subtitle = seen ? (cnt > 0 ? `×${fmt(cnt)}` : 'odkryto') : '???';
      const rareCls = seen && rare ? (it.rarity === 'legendary' ? 'legendary' : 'rare') : '';
      return `<button class="col-item ${seen ? '' : 'missing'} ${rareCls}" data-act="col-item" data-id="${id}" title="${seen ? esc(it.name + ' — ' + it.desc) : 'Nieodkryty przedmiot'}" aria-label="${seen ? esc(it.name) : 'Nieodkryty przedmiot'}">
        ${seen && rare ? '<span class="rarity-dot"></span>' : ''}
        <span class="ico-tile ${seen ? '' : 'empty'}">${icon(id)}</span>
        <span class="cname">${seen ? esc(it.name) : '???'}</span>
        <span class="ccount">${subtitle}</span>
      </button>`;
    }).join('');
    $('panelBody').innerHTML = `<div class="col-head"><div class="col-progress"><div class="bar violet"><i style="width:${((seenCount / ORDER.length) * 100).toFixed(1)}%"></i></div><b>${seenCount} / ${ORDER.length} odkrytych</b></div><span class="chip violet">${icon('book')} ${Math.round((seenCount / ORDER.length) * 100)}% kolekcji</span></div>
      <div class="filter-row">${pills}</div><div class="col-grid">${cards}</div>`;
  }

  function renderShopPanel() {
    const tab = state.ui.shopTab || 'seeds';
    const tabs = [['seeds', 'Nasiona', 'seed'], ['blessings', 'Błogosławieństwa', 'spark'], ['premium', 'Premium', 'crown'], ['sell', 'Sprzedaż', 'coin']].map(([id, name, ic]) => `<button class="filter-pill ${tab === id ? 'active' : ''}" data-act="shop-tab" data-tab="${id}">${icon(ic)} ${name}</button>`).join('');
    let body = '';
    if (tab === 'premium' && window.Online) {
      body = window.Online.renderPremiumShop();
    } else if (tab === 'seeds') {
      const lvl = state.lvl.farming || 1;
      const cards = SEEDS.map(s => {
        const locked = lvl < s.lvl;
        const can1 = !locked && state.gold >= s.price, can5 = !locked && state.gold >= s.price * 5;
        return `<div class="shop-item">
          <span class="ico-tile">${icon(s.crop)}</span>
          <div class="shop-info"><b>${esc(s.name)}</b><small>${esc(s.desc)} Rośnie ${fmtTime(s.grow)}. Plon: ${Object.keys(s.yield).map(id => `${fmtQty(s.yield[id][0], s.yield[id][1])}× ${ITEMS[id].name}`).join(', ')}.</small><span class="owned">Posiadasz: ${fmt(invCount(s.id))} · ${locked ? `Wymaga rolnictwa Lv. ${s.lvl}` : `Rolnictwo Lv. ${s.lvl} ✓`}</span></div>
          <div class="shop-actions">
            <button class="btn small primary" data-act="buy-seed" data-id="${s.id}" data-qty="1" ${can1 ? '' : 'disabled'}>${icon('coin')} ${s.price} zł</button>
            <button class="btn tiny" data-act="buy-seed" data-id="${s.id}" data-qty="5" ${can5 ? '' : 'disabled'}>5× · ${s.price * 5} zł</button>
          </div>
        </div>`;
      }).join('');
      body = `<div class="zone-note"><span>${icon('seed')} Nasiona kupujesz za złoto. Wybierz gatunek w Gospodarstwie i zasiej pola.</span><span class="chip gold">${icon('coin')} Masz ${fmt(state.gold)} zł</span></div><div class="shop-grid">${cards}</div>`;
    } else if (tab === 'blessings') {
      const cards = BLESSINGS.map(b => {
        const lv = state.blessings[b.id] || 0, maxed = lv >= b.max, cost = maxed ? 0 : b.costs[lv];
        const pips = Array.from({ length: b.max }, (_, i) => `<span class="pip ${i < lv ? 'on' : ''}"></span>`).join('');
        return `<div class="blessing-card">
          <span class="ico-tile lg">${icon(b.icon)}</span>
          <div class="blessing-info"><b>${esc(b.name)} <span class="lvl-pill ${maxed ? '' : 'locked'}">Poziom ${lv} / ${b.max}</span></b><p>${esc(b.desc)}</p><div class="pips">${pips}</div><p style="color:#d9ccf5;margin-top:4px">Aktualny efekt: <b>${esc(b.fx(lv))}</b></p></div>
          <button class="btn ${maxed ? '' : 'primary'}" data-act="buy-blessing" data-id="${b.id}" ${(!maxed && state.sparks >= cost) ? '' : 'disabled'}>${maxed ? `${icon('check')} Maksymalny poziom` : `${icon('spark')} Ulepsz · ${cost} iskier`}</button>
        </div>`;
      }).join('');
      body = `<div class="zone-note"><span>${icon('spark')} Iskry zdobywasz za zadania. Błogosławieństwa działają na stałe i obejmują całą wyprawę.</span><span class="chip violet">${icon('spark')} Masz ${fmt(state.sparks)} iskier</span></div><div class="shop-grid">${cards}</div>`;
    } else {
      const eqSet = new Set(Object.keys(state.equipped).map(k => state.equipped[k]).filter(Boolean));
      const items = ORDER.filter(id => invCount(id) > 0 && ITEMS[id].sell > 0);
      const rows = items.map(id => {
        const it = ITEMS[id], n = invCount(id);
        return `<div class="sell-row">
          <span class="ico-tile">${icon(id)}</span>
          <div class="sell-meta"><b>${esc(it.name)}${eqSet.has(id) ? ' · założone' : ''}</b><small>${icon('coin')} ${it.sell} zł/szt. · posiadasz ${fmt(n)}</small></div>
          <div class="sell-btns"><button class="btn tiny" data-act="sell-item" data-id="${id}" data-all="0">1 szt.</button><button class="btn tiny primary" data-act="sell-item" data-id="${id}" data-all="1">${icon('coin')} Wszystkie</button></div>
        </div>`;
      }).join('');
      body = items.length ? `<div class="zone-note"><span>${icon('cart')} Sprzedawaj surowce, potrawy i łupy. Założony ekwipunek możesz sprzedać — zostanie wtedy zdjęty.</span><span class="chip gold">${icon('coin')} Masz ${fmt(state.gold)} zł</span></div><div class="sell-list">${rows}</div>` : `<div class="empty-state">Plecak jest pusty — nie ma czego sprzedać.</div>`;
    }
    $('panelBody').innerHTML = `<div class="shop-tabs">${tabs}</div>${body}`;
  }

  function afterPanelRender() {
    const body = $('panelBody'); if (!body) return;
    const view = state.ui.view, tab = state.ui.tabs[view];
    if (view === 'combat' && tab === 'hunt') {
      body.querySelectorAll('canvas[data-enemy-id]').forEach(cv => {
        const e = ENEMY_BY_ID[cv.getAttribute('data-enemy-id')];
        if (e) { try { Scenes.spriteThumb(cv, e); } catch (err) { console.warn(err); } }
      });
    }
    if (view === 'farm' && tab === 'breeding') {
      body.querySelectorAll('canvas[data-animal-id]').forEach(cv => {
        try { PX.drawAnimalThumb(cv, cv.getAttribute('data-animal-id')); } catch (err) { console.warn(err); }
      });
    }
  }
  function renderPanel() {
    const body = $('panelBody'); if (!body) return;
    const view = state.ui.view, tab = state.ui.tabs[view];
    if (view === 'gather') renderGatherPanel();
    else if (view === 'craft') renderCraftPanel();
    else if (view === 'farm') { if (tab === 'breeding') renderBreedPanel(); else renderFarmPanel(); }
    else if (view === 'combat') { if (tab === 'gear') renderGearPanel(); else renderHuntPanel(); }
    else if (view === 'journey') {
      if (tab === 'achievements') renderAchievementsPanel();
      else if (tab === 'collection') renderCollectionPanel();
      else if (tab === 'shop') renderShopPanel();
      else renderQuestsPanel();
    }
    else if (view === 'online' && window.Online) {
      try { window.Online.renderPanel(tab); } catch (err) { console.warn('Online:', err); body.innerHTML = '<div class="empty-state">Błąd modułu online.</div>'; }
    }
    afterPanelRender();
  }
  function renderPanelAll() {
    renderPanelHead();
    renderSubtabs();
    renderPanel();
  }

  /* ================= modals ================= */
  function modalShell(title, iconId, bodyHtml, footHtml, size) {
    return `<div class="modal ${size || ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-head"><h3>${icon(iconId)} ${esc(title)}</h3><button class="icon-btn modal-close" data-act="close-modal" aria-label="Zamknij okno">${icon('close')}</button></div>
      <div class="modal-body">${bodyHtml}</div>${footHtml ? `<div class="modal-foot">${footHtml}</div>` : ''}
    </div>`;
  }
  function itemStatsHtml(it) {
    const out = [];
    if (it.gear) out.push(`<span class="chip good">${icon(it.icon)} ${esc(gearStatText(it))}</span>`);
    if (it.heal) out.push(`<span class="chip good">${icon('heart')} Leczy ${it.heal} HP</span>`);
    if (it.buff) {
      out.push(`<span class="chip violet">${icon('flask')} ${esc(it.buff.label)}</span>`);
      out.push(`<span class="chip">${icon('clock')} ${fmtTime(it.buff.dur)}</span>`);
    }
    return out.length ? `<div class="chip-row">${out.join('')}</div>` : '';
  }
  function itemModalHtml(id) {
    const it = ITEMS[id]; if (!it) return modalShell('Przedmiot', 'bag', '<p>Nie znaleziono przedmiotu.</p>', `<button class="btn" data-act="close-modal">Zamknij</button>`, 'small');
    const n = invCount(id), eqSlot = it.gear ? state.equipped[it.gear.slot] === id : false;
    const body = `<div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">
      <span class="ico-tile lg">${icon(id)}</span>
      <div style="flex:1;min-width:180px"><div style="font-family:var(--pixel);font-size:24px;line-height:1.1;color:#fff8e9">${esc(it.name)}</div>
      <div class="chip-row" style="margin-top:7px"><span class="chip">${esc(CAT_NAMES[it.cat] || it.cat)}</span>${it.rarity ? `<span class="chip ${RARITY_CHIP[it.rarity] || ''}">${esc(RARITY_NAMES[it.rarity] || '')}</span>` : ''}<span class="chip gold">${icon('coin')} ${it.sell} zł</span><span class="chip">${icon('bag')} Masz: ${fmt(n)}</span></div></div>
    </div>
    <p style="margin-top:13px">${esc(it.desc || '')}</p>
    <div style="margin-top:11px">${itemStatsHtml(it)}</div>
    ${it.heal ? `<p style="margin-top:10px;font-size:11px">${taskInfo(state.task) && taskInfo(state.task).kind === 'combat' ? 'Możesz użyć potrawy teraz — działa tylko w walce.' : 'Potrawy działają tylko podczas polowania.'}</p>` : ''}
    ${eqSlot ? `<p style="margin-top:10px;color:#ffe0a0;font-size:11.5px">${icon('check')} Ten przedmiot jest aktualnie założony.</p>` : ''}`;
    const actions = [];
    if (it.gear) actions.push(eqSlot ? `<button class="btn" data-act="modal-item" data-op="unequip" data-id="${id}">${icon('close')} Zdejmij</button>` : `<button class="btn primary" data-act="modal-item" data-op="equip" data-id="${id}">${icon('shield')} Załóż</button>`);
    if (it.buff) actions.push(`<button class="btn primary" data-act="modal-item" data-op="use" data-id="${id}" ${n > 0 ? '' : 'disabled'}>${icon('flask')} Wypij</button>`);
    if (it.heal) actions.push(`<button class="btn primary" data-act="modal-item" data-op="use" data-id="${id}" ${n > 0 ? '' : 'disabled'}>${icon('heart')} Zjedz</button>`);
    if (it.title) actions.push(`<button class="btn primary" data-act="on-use-title" data-id="${id}" ${n > 0 ? '' : 'disabled'}>${icon('crown')} Ustaw tytuł</button>`);
    if (id === 'premium_chest') actions.push(`<button class="btn primary" data-act="on-open-chest" ${n > 0 ? '' : 'disabled'}>${icon('crown')} Otwórz skrzynię</button>`);
    const canSell = it.sell > 0 && n > 0 && !(eqSlot && n <= 1);
    if (it.sell > 0) actions.push(`<button class="btn" data-act="modal-item" data-op="sell" data-id="${id}" ${canSell ? '' : 'disabled'} title="${eqSlot && n <= 1 ? 'Zdejmij przedmiot, aby go sprzedać' : 'Sprzedaj 1 sztukę'}">${icon('coin')} Sprzedaj 1 (${it.sell} zł)</button>`);
    const foot = `<button class="btn ghost" data-act="open-bag">${icon('bag')} Plecak</button>${actions.join('')}`;
    return modalShell(it.name, id, body, foot);
  }
  function bagModalHtml() {
    const cats = ['raw', 'rare', 'food', 'potion', 'gear', 'loot', 'card'];
    const items = ORDER.filter(id => invCount(id) > 0);
    if (!items.length) return modalShell('Plecak', 'bag', `<div class="empty-state">Plecak jest pusty. Zbieraj surowce, wytwarzaj przedmioty i walcz z potworami.</div>`, `<button class="btn" data-act="close-modal">Zamknij</button>`);
    const total = items.reduce((s, id) => s + invCount(id), 0);
    const sections = cats.map(cat => {
      const list = items.filter(id => ITEMS[id].cat === cat); if (!list.length) return '';
      const units = list.reduce((s, id) => s + invCount(id), 0);
      const cards = list.map(id => {
        const it = ITEMS[id];
        return `<button class="bag-item" data-act="open-item" data-id="${id}" title="${esc(it.name)} — kliknij, by zobaczyć szczegóły"><span class="ico-tile"><span class="pico" style="background-image:url(&quot;${Icons.url(id)}&quot;)"></span></span><span class="bi"><b>${esc(it.name)}</b><small>${fmt(invCount(id))} szt. · ${it.sell} zł</small></span></button>`;
      }).join('');
      return `<div class="bag-section"><div class="section-label">${esc(CAT_NAMES[cat] || cat)} <b>${fmt(units)} szt.</b></div><div class="bag-grid">${cards}</div></div>`;
    }).join('');
    return modalShell('Plecak', 'bag', `<p style="margin-bottom:11px">Masz ${items.length} ${plural(items.length, 'rodzaj', 'rodzaje', 'rodzajów')} przedmiotów (${fmt(total)} sztuk łącznie). Kliknij przedmiot, aby go użyć, założyć lub sprzedać.</p>${sections}`, `<button class="btn" data-act="close-modal">Zamknij</button>`, 'wide');
  }
  function paintAvatarPreviews(root) {
    if (!root) return;
    root.querySelectorAll('canvas[data-avatar-preview]').forEach(cv => {
      const g = cv.getContext('2d'); if (!g) return;
      g.clearRect(0, 0, cv.width, cv.height);
      g.imageSmoothingEnabled = false;
      try { PX.drawHero(g, cv.width / 2, cv.height - 3, { facing: 1, scale: 3, tool: null, t: 0, bob: 0, avatar: cv.getAttribute('data-avatar-preview') }); } catch (err) { /* ignore */ }
    });
  }
  function settingsBodyHtml() {
    const st = state.stats || {};
    const en = !!(window.I18N && window.I18N.isEn);
    let created = '—';
    try { created = new Date(st.created || Date.now()).toLocaleDateString(en ? 'en-US' : 'pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (err) { created = '—'; }
    const toggleRow = (key, title, desc) => `<div class="setting-row"><div><b>${title}</b><small>${desc}</small></div><label class="toggle"><input type="checkbox" data-change="setting" data-key="${key}" ${state.settings[key] ? 'checked' : ''}><span class="track"></span></label></div>`;
    const av = PX.avatarDef(state.avatar);
    const avatarCards = (PX.AVATARS || []).map(a => `<button type="button" class="avatar-option ${a.id === state.avatar ? 'active' : ''}" data-act="select-avatar" data-avatar="${esc(a.id)}" aria-pressed="${a.id === state.avatar ? 'true' : 'false'}" title="${esc(en ? a.en : a.pl)}"><canvas width="64" height="72" data-avatar-preview="${esc(a.id)}" aria-hidden="true"></canvas><span>${esc(en ? a.en : a.pl)}</span></button>`).join('');
    return `<div class="section-label">${en ? 'Avatar' : 'Awatar'} <b>${esc(en ? av.en : av.pl)}</b></div>
      <p class="avatar-hint">${en ? 'Choose your hero look shown in your profile, scenes and online world.' : 'Wybierz wygląd bohatera widoczny w profilu, scenach i świecie online.'}</p>
      <div class="avatar-grid" role="group" aria-label="${en ? 'Hero avatar' : 'Awatar bohatera'}">${avatarCards}</div>
      <div class="section-label" style="margin-top:15px">Podróżnik</div>
      <div class="setting-row"><div style="flex:1;min-width:0"><b>Imię bohatera</b><small>Widoczne w profilu i dzienniku wyprawy.</small></div><input class="text-input" id="nameInput" type="text" maxlength="18" value="${esc(state.name)}" aria-label="Imię bohatera" autocomplete="off"><button class="btn small primary" data-act="save-name">Zapisz</button></div>
      <div class="section-label" style="margin-top:15px">Język</div>
      <div class="setting-row"><div style="flex:1;min-width:0"><b>Język gry</b><small>Język interfejsu: polski lub angielski.</small></div><div class="chip-row"><button class="btn small ${window.I18N && window.I18N.isEn ? '' : 'primary'}" data-act="on-lang" data-lang="pl">Polski</button><button class="btn small ${window.I18N && window.I18N.isEn ? 'primary' : ''}" data-act="on-lang" data-lang="en">English</button></div></div>
      <div class="section-label" style="margin-top:15px">Konto online</div>
      <div id="onlineAccountBox"><div class="setting-row"><div style="flex:1"><b>Konto online</b><small>Zaloguj się, aby synchronizować zapis, korzystać z gildii, czatu, areny, poczty, rynku i Tytanów.</small></div>${window.Online && window.Online.isLoggedIn && window.Online.isLoggedIn() ? `<button class="btn small danger" data-act="on-logout">Wyloguj się</button>` : `<button class="btn small primary" data-act="on-open-auth">Zaloguj się</button>`}</div></div>
      <div class="section-label" style="margin-top:15px">Dźwięk i wygoda</div>
      ${toggleRow('sound', 'Dźwięki', 'Krótkie sygnały przy zbieraniu, wytwarzaniu i awansach.')}
      ${toggleRow('autoEat', 'Auto-jedzenie', 'W walce automatycznie zjada potrawę, gdy HP spadnie poniżej 45%.')}
      ${toggleRow('fx', 'Efekty unoszące', 'Latające liczby i napisy nad sceną oraz walką.')}
      <div class="section-label" style="margin-top:15px">Postęp wyprawy</div>
      <div class="offline-grid">
        <div class="offline-stat"><small>Poziom łączny</small><b>${totalLevel()}</b></div>
        <div class="offline-stat"><small>Poziom walki</small><b>${st.kills != null ? (state.lvl.combat || 1) : 1}</b></div>
        <div class="offline-stat"><small>Czas gry</small><b>${fmtDuration(st.playSec || 0)}</b></div>
        <div class="offline-stat"><small>Pokonane potwory</small><b>${fmt(st.kills || 0)}</b></div>
        <div class="offline-stat"><small>Ukończone zadania</small><b>${state.quests.done.length} / ${QUESTS.length}</b></div>
        <div class="offline-stat"><small>Wyprawa rozpoczęta</small><b>${esc(created)}</b></div>
      </div>`;
  }
  function helpBodyHtml() {
    const items = [
      ['clock', 'Idlowa wyprawa', 'Wybierz zajęcie, a będzie się ono wykonywać nawet wtedy, gdy przejdziesz do innej zakładki. Gra zapisuje się automatycznie co 5 sekund.'],
      ['moon', 'Postęp offline', 'Po zamknięciu karty grę zapamięta przeglądarka. Po powrocie naliczymy do 8 godzin postępu bieżącego zajęcia oraz cykli hodowli.'],
      ['axe', 'Zbieractwo i rzemiosło', 'Zbieraj drewno, rudę i ryby, a potem przetwarzaj je w Kuchni, Kuźni i Warzelni. Poziomy umiejętności odblokowują lepsze węzły i przepisy.'],
      ['sprout', 'Pola i zagroda', 'Siej nasiona i zbieraj plony. Hoduj kury, pszczoły, owce i krowy — karm je paszą, odbieraj płody i sprzedawaj nadwyżki.'],
      ['swords', 'Walka', 'Polowanie toczy się automatycznie. Bohater atakuje i broni się sam; ty decydujesz o celu, potrawach i auto-jedzeniu. Mikstury dają czasowe wzmocnienia.'],
      ['scroll', 'Zadania, kolekcja, targ', 'Kolejne zadania prowadzą przez wszystkie zajęcia i dają złoto, iskry, przedmioty oraz tytuły. Iskrami kupisz stałe błogosławieństwa.'],
      ['bag', 'Plecak i ekwipunek', 'Kliknij przedmiot w plecaku, by zobaczyć szczegóły, użyć go, założyć lub sprzedać. Założony oręż i zbroja zwiększają atak, obronę, życie i szansę na kryt.'],
      ['info', 'Skróty', 'B — plecak, Esc — zamknij okno lub dziennik. Na telefonie dolna nawigacja prowadzi między działami, a przycisk menu otwiera skróty.']
    ];
    const html = items.map(x => `<div class="help-item"><b>${icon(x[0])} ${x[1]}</b><p>${x[2]}</p></div>`).join('');
    return `<p>Pikselowe Krainy to idlowe RPG, w którym każda czynność buduje kolejny stopień rozwoju bohatera. Oto najważniejsze zasady:</p><div class="help-grid">${html}</div>`;
  }
  function resetBodyHtml() {
    return `<p><b style="color:#ffb9be">Uwaga!</b> Rozpoczęcie nowej wyprawy bezpowrotnie usunie cały zapis: poziomy, przedmioty, pola, zwierzęta, zadania i kolekcję.</p><p>Tej operacji nie można cofnąć.</p>`;
  }
  function offlineBodyHtml(s) {
    const itemIds = Object.keys(s.items || {}).filter(id => s.items[id] > 0).sort((a, b) => ((ITEMS[b] && ITEMS[b].sell) || 0) - ((ITEMS[a] && ITEMS[a].sell) || 0));
    const itemChips = itemIds.map(id => `<span class="chip">${icon(id)} ${fmt(s.items[id])}× ${esc(ITEMS[id] ? ITEMS[id].name : id)}</span>`).join('');
    const levelGroups = [];
    (s.levels || []).forEach(l => {
      const m = /^(.*?) → (\d+)$/.exec(String(l));
      const name = m ? m[1] : String(l);
      const to = m ? Number(m[2]) : null;
      let grp = levelGroups.find(x => x.name === name);
      if (!grp) { grp = { name, from: to != null ? to - 1 : null, to, count: 0 }; levelGroups.push(grp); }
      if (to != null) { grp.to = Math.max(grp.to, to); grp.from = Math.min(grp.from, to - 1); }
      grp.count++;
    });
    const levelChips = levelGroups.map(g => `<span class="chip gold">${icon('trophy')} ${esc(g.to != null ? (g.count > 1 ? `${g.name}: ${g.from} → ${g.to}` : `${g.name} → ${g.to}`) : g.name)}</span>`).join('');
    const notes = (s.notes || []).map(n => `<li>${esc(n)}</li>`).join('');
    const actionLabel = s.actions ? `${fmt(s.actions)} ${plural(s.actions, 'działanie', 'działania', 'działań')}` : '—';
    return `<p>Twoja wyprawa trwała bez Ciebie <b>${fmtDuration(s.sec)}</b>. Bohater nie próżnował — oto owoce nieobecności:</p>
      <div class="offline-grid">
        <div class="offline-stat"><small>Czas nieobecności</small><b>${fmtDuration(s.sec)}</b></div>
        <div class="offline-stat"><small>Wykonane działania</small><b>${actionLabel}</b></div>
        <div class="offline-stat"><small>Pokonani wrogowie</small><b>${fmt(s.kills || 0)}</b></div>
        <div class="offline-stat"><small>Zdobyte złoto</small><b>+${fmt(s.gold || 0)} zł</b></div>
        <div class="offline-stat"><small>Zdobyte doświadczenie</small><b>+${fmt(s.xp || 0)} XP</b></div>
        <div class="offline-stat"><small>Cykle hodowli</small><b>${fmt(s.breedCycles || 0)}</b></div>
      </div>
      ${itemChips ? `<div class="section-label">Zdobyte przedmioty</div><div class="chip-row" style="margin-bottom:11px">${itemChips}</div>` : ''}
      ${levelChips ? `<div class="section-label">Nowe poziomy</div><div class="chip-row" style="margin-bottom:11px">${levelChips}</div>` : ''}
      ${s.farmReady ? `<p style="margin-top:8px">${icon('sprout')} Na polu czeka ${s.farmReady} ${plural(s.farmReady, 'gotowy plon', 'gotowe plony', 'gotowych plonów')}.</p>` : ''}
      ${notes ? `<ul style="margin:9px 0 0 18px;color:var(--muted);font-size:12px;line-height:1.6">${notes}</ul>` : ''}`;
  }
  function menuBodyHtml() {
    return `<div class="help-grid">
      <button class="help-item" data-act="open-bag" style="text-align:left"><b>${icon('bag')} Plecak</b><p>Przedmioty, potrawy, mikstury i ekwipunek.</p></button>
      <button class="help-item" data-act="open-settings" style="text-align:left"><b>${icon('gear')} Profil i ustawienia</b><p>Imię, dźwięk, auto-jedzenie i statystyki wyprawy.</p></button>
      <button class="help-item" data-act="open-help" style="text-align:left"><b>${icon('info')} Pomoc</b><p>Zasady gry i skróty klawiszowe.</p></button>
      <button class="help-item" data-act="open-journal" style="text-align:left"><b>${icon('journal')} Dziennik wyprawy</b><p>Bieżące zajęcie, mikstury, plecak i kronika.</p></button>
    </div>`;
  }
  function renderModal() {
    const root = $('modalRoot'); if (!root) return;
    if (!modalKind) { root.classList.remove('open'); root.innerHTML = ''; return; }
    let html = '';
    if (modalKind === 'item') html = itemModalHtml(modalArg);
    else if (modalKind === 'bag') html = bagModalHtml();
    else if (modalKind === 'settings') html = modalShell('Profil i ustawienia', 'gear', settingsBodyHtml(), `<button class="btn ghost" data-act="open-help">${icon('info')} Pomoc</button><button class="btn" data-act="save-now">${icon('check')} Zapisz teraz</button><button class="btn danger" data-act="reset-game">${icon('trash')} Nowa gra</button><button class="btn primary" data-act="close-modal">Gotowe</button>`);
    else if (modalKind === 'help') html = modalShell('Pomoc i zasady', 'info', helpBodyHtml(), `<button class="btn primary" data-act="close-modal">Rozumiem</button>`, 'wide');
    else if (modalKind === 'reset') html = modalShell('Rozpocząć nową wyprawę?', 'trash', resetBodyHtml(), `<button class="btn" data-act="close-modal">Anuluj</button><button class="btn danger" data-act="reset-confirm">${icon('trash')} Tak, usuń zapis</button>`, 'small');
    else if (modalKind === 'offline') html = modalShell('Witaj z powrotem!', 'clock', offlineBodyHtml(modalArg || {}), `<button class="btn primary" data-act="close-modal">${icon('trophy')} Do dzieła!</button>`, 'wide');
    else if (modalKind === 'menu') html = modalShell('Menu wyprawy', 'menu', menuBodyHtml(), `<button class="btn" data-act="close-modal">Zamknij</button>`, 'small');
    root.innerHTML = html;
    root.classList.add('open');
    paintAvatarPreviews(root);
  }
  function openModal(kind, arg) {
    modalKind = kind; modalArg = arg;
    renderModal();
  }
  function closeModal() {
    modalKind = null; modalArg = null;
    renderModal();
  }
  function refreshItemModal(id) {
    if (modalKind === 'item' && modalArg === id) renderModal();
  }

  /* ================= live values, event wiring, game loop ================= */
  let lastModalSync = 0;
  function refreshLiveValues(now) {
    now = now || Date.now();
    const task = state.task;
    const pi = task ? taskProgressInfo(task, now) : null;
    const inlineBars = document.querySelectorAll('[data-task-inline-bar]');
    if (inlineBars.length) {
      const w = (pi && (pi.kind === 'gather' || pi.kind === 'craft')) ? pi.pct : 0;
      inlineBars.forEach(el => setW(el, w));
    }
    // hero bar
    const hBar = $('heroBar'), hTime = $('heroTime');
    const sceneInfo = currentSceneInfo();
    if (hBar && hTime && task && pi && sceneInfo.showBar) {
      if (pi.kind === 'combat') {
        setW(hBar, pi.battle.enemyHpFrac * 100);
        hTime.textContent = `${fmt(Math.ceil(Math.max(0, pi.battle.enemyHp)))} / ${fmt(pi.enemy.hp)} HP`;
      } else {
        setW(hBar, pi.pct);
        hTime.textContent = `Pozostało ${fmtTime(pi.timeLeft)}`;
      }
    }
    // task card
    if (task && pi) {
      if (pi.kind === 'combat') {
        const b = pi.battle, hs = heroStats(), enemy = pi.enemy;
        const hb = $('hpHeroBar'), ht = $('hpHeroText'), eb = $('hpEnemyBar'), et = $('hpEnemyText');
        if (hb) setW(hb, clamp(b.heroHp / hs.maxHp, 0, 1) * 100);
        if (ht) ht.textContent = `${fmt(Math.ceil(Math.max(0, b.heroHp)))} / ${fmt(hs.maxHp)}`;
        if (eb) setW(eb, clamp(b.enemyHp / enemy.hp, 0, 1) * 100);
        if (et) et.textContent = `${fmt(Math.ceil(Math.max(0, b.enemyHp)))} / ${fmt(enemy.hp)}`;
        document.querySelectorAll('[data-enemy-card-bar]').forEach(el => setW(el, clamp(b.enemyHp / enemy.hp, 0, 1) * 100));
      } else {
        const tb = $('taskBar'), tt = $('taskTime'), tp = $('taskPct');
        if (tb) setW(tb, pi.pct);
        if (tt) tt.textContent = `Pozostało ${fmtTime(pi.timeLeft)}`;
        if (tp) tp.textContent = `${Math.min(100, Math.floor(pi.pct))}%`;
      }
    }
    // mobile triple
    const mtBar = $('mtBar'), mtTime = $('mtTime');
    if (mtBar && mtTime && task && pi) {
      if (pi.kind === 'combat') {
        setW(mtBar, clamp(pi.battle.enemyHp / pi.enemy.hp, 0, 1) * 100);
        mtTime.textContent = `${fmt(Math.ceil(Math.max(0, pi.battle.enemyHp)))} / ${fmt(pi.enemy.hp)} HP`;
      } else {
        setW(mtBar, pi.pct);
        mtTime.textContent = fmtTime(pi.timeLeft);
      }
    }
    // buff countdowns
    document.querySelectorAll('[data-buff-until]').forEach(el => {
      const until = Number(el.getAttribute('data-buff-until'));
      el.textContent = fmtTime(Math.max(0, (until - now) / 1000));
    });
    // farm timers
    const plots = state.farm.plots;
    document.querySelectorAll('[data-plot-bar]').forEach(el => {
      const p = plots[Number(el.getAttribute('data-plot-bar'))];
      if (!p) { setW(el, 0); return; }
      setW(el, clamp((now - p.plantedAt) / Math.max(1, p.readyAt - p.plantedAt), 0, 1) * 100);
    });
    document.querySelectorAll('[data-plot-time]').forEach(el => {
      const p = plots[Number(el.getAttribute('data-plot-time'))];
      if (!p) { el.textContent = '—'; return; }
      el.textContent = fmtTime(Math.max(0, (p.readyAt - now) / 1000));
    });
    // breed timers
    document.querySelectorAll('[data-breed-bar]').forEach(el => {
      const br = state.breed[el.getAttribute('data-breed-bar')];
      if (!br || !(br.cycleEnd > 0)) { setW(el, 0); return; }
      if (now >= br.cycleEnd) { setW(el, 100); return; }
      setW(el, clamp((now - br.cycleStart) / Math.max(1, br.cycleEnd - br.cycleStart), 0, 1) * 100);
    });
    document.querySelectorAll('[data-breed-time]').forEach(el => {
      const br = state.breed[el.getAttribute('data-breed-time')];
      if (!br || !(br.cycleEnd > 0)) { el.textContent = '—'; return; }
      el.textContent = fmtTime(Math.max(0, (br.cycleEnd - now) / 1000));
    });
  }

  markDirty = function (flags) {
    flags = flags || {};
    if (flags.top) dirty.top = true;
    if (flags.panel) dirty.panel = true;
    if (flags.hero) dirty.hero = true;
    if (flags.right) dirty.right = true;
    if (flags.profile) dirty.profile = true;
    if (flags.nav) dirty.nav = true;
    if (flags.mobile) dirty.mobile = true;
    if (flags.side) dirty.side = true;
    if (!dirty._raf) {
      dirty._raf = true;
      requestAnimationFrame(flushDirty);
    }
  };
  function flushDirty() {
    dirty._raf = false;
    if (dirty.top) renderTop();
    if (dirty.nav) { renderNav(); renderBottomNav(); }
    if (dirty.side) renderSideFoot();
    if (dirty.profile) renderProfile();
    if (dirty.panel) renderPanelAll();
    if (dirty.hero) renderHeroInfo();
    if (dirty.right) renderRight();
    if (dirty.mobile) renderMobileTask();
    ['top', 'panel', 'hero', 'right', 'profile', 'nav', 'mobile', 'side'].forEach(k => { dirty[k] = false; });
    refreshLiveValues(Date.now());
  }

  function farmSig(now) {
    return `f${state.lvl.farming || 1}|${state.ui.selectedSeed}|${invCount(state.ui.selectedSeed)}|` + state.farm.plots.map(p => {
      if (!p) return 'e';
      return `${p.seedId}${now >= p.readyAt ? 'R' : 'G'}`;
    }).join(',');
  }
  function breedSig(now) {
    return `b${state.lvl.breeding || 1}|` + BREED.map(def => {
      const br = state.breed[def.id];
      if (!br || !br.count) return `${def.id}:0:${br && br.auto ? 1 : 0}`;
      const phase = br.cycleEnd > 0 ? (now >= br.cycleEnd ? 'R' : 'G') : 'I';
      return `${def.id}:${br.count}:${br.auto ? 1 : 0}:${phase}`;
    }).join('|');
  }
  function tickFarmSigs(now) {
    const f = farmSig(now);
    if (f !== lastFarmSig) {
      const first = !lastFarmSig; lastFarmSig = f;
      if (!first && state.ui.view === 'farm' && state.ui.tabs.farm === 'farming') markDirty({ panel: true });
    }
    const b = breedSig(now);
    if (b !== lastBreedSig) {
      const first = !lastBreedSig; lastBreedSig = b;
      if (!first && state.ui.view === 'farm' && state.ui.tabs.farm === 'breeding') markDirty({ panel: true });
    }
  }
  function decayHit(dt) {
    const f = Math.exp(-Math.max(0, dt) * 7);
    Object.keys(hitState).forEach(k => {
      if (hitState[k] > 0) { hitState[k] *= f; if (hitState[k] < 0.012) hitState[k] = 0; }
    });
  }

  function setView(view, tab) {
    if (!NAV.some(n => n.id === view)) return;
    state.ui.view = view;
    if (tab && (TABS[view] || []).some(t => t.id === tab)) state.ui.tabs[view] = tab;
    closeJournal();
    sound('click');
    markDirty({ panel: true, hero: true, top: true, nav: true });
    const ms = $('mainScroll');
    if (ms && window.innerWidth <= 860) { try { ms.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) { ms.scrollTop = 0; } }
  }
  function closeJournal() { document.body.classList.remove('journal-open'); }
  function toggleJournal() { document.body.classList.toggle('journal-open'); }
  function saveNameFromInput() {
    const inp = $('nameInput'); if (!inp) return;
    const val = String(inp.value || '').trim().replace(/\s+/g, ' ').slice(0, 18);
    if (!val) { addToast('Imię nie może być puste.', { type: 'warn', icon: 'info' }); sound('error'); return; }
    state.name = val;
    inp.value = val;
    addLog(`Bohater przyjmuje imię: ${val}.`);
    addToast(`Zapisano imię: ${val}.`, { type: 'good', icon: 'check', ms: 2000 });
    sound('click');
    markDirty({ profile: true });
  }
  function resetGame() {
    try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
    state = newState();
    if (PX.setAvatar) PX.setAvatar(state.avatar);
    resetTransient();
    modalKind = null; modalArg = null; renderModal();
    closeJournal();
    sound('level');
    markDirty({ top: true, panel: true, hero: true, right: true, nav: true, profile: true, mobile: true, side: true });
    renderBrand();
    saveGame(true);
    if (window.Online && typeof window.Online.onReset === 'function') { try { window.Online.onReset(); } catch (err) { /* ignore */ } }
    addToast('Nowa wyprawa rozpoczęta! Powodzenia, wędrowcze.', { type: 'level', icon: 'logo', ms: 3400 });
  }

  function handleAction(el) {
    const act = el.dataset.act, ds = el.dataset;
    switch (act) {
      case 'nav': {
        setView(ds.view, ds.tab || null); break;
      }
      case 'menu-nav': {
        closeModal(); setView(ds.view, ds.tab || null); break;
      }
      case 'tab': {
        setView(ds.view || state.ui.view, ds.tab); break;
      }
      case 'go-task': {
        const info = taskInfo(state.task);
        if (info) setView(info.target.view, info.target.tab);
        break;
      }
      case 'gather': startGather(ds.skill, ds.node); break;
      case 'craft': startCraft(ds.skill, ds.recipe); break;
      case 'stop-task': stopTask(); break;
      case 'select-seed': selectSeed(ds.seed); break;
      case 'plant': plantSeedAt(Number(ds.plot), false); break;
      case 'harvest': {
        const res = harvestPlot(Number(ds.plot), false);
        if (res) { lastFarmSig = ''; markDirty({ panel: true, right: true, top: true, mobile: true }); }
        else { addToast('Ten plon nie jest jeszcze gotowy.', { type: 'warn', icon: 'clock' }); sound('error'); markDirty({ panel: true }); }
        break;
      }
      case 'plant-all': plantAllSelected(); break;
      case 'harvest-all': harvestAllPlots(); break;
      case 'buy-animal': buyAnimal(ds.id); break;
      case 'feed-breed': feedBreed(ds.id); break;
      case 'collect-breed': collectBreed(ds.id); break;
      case 'select-zone': {
        const z = ZONES.find(x => x.id === ds.zone); if (!z) break;
        if ((state.lvl.combat || 1) < z.req) {
          addToast(`${z.name} wymaga poziomu walki ${z.req}.`, { type: 'warn', icon: 'lock' }); sound('error'); break;
        }
        state.ui.zone = z.id; sound('click');
        markDirty({ panel: true, hero: true });
        break;
      }
      case 'hunt': startHunt(ds.zone, ds.enemy); break;
      case 'equip': {
        if (equipItem(ds.id)) { refreshItemModal(ds.id); }
        break;
      }
      case 'unequip': {
        let slot = ds.slot;
        if (!slot && ds.id && ITEMS[ds.id] && ITEMS[ds.id].gear) slot = ITEMS[ds.id].gear.slot;
        if (slot && unequipSlot(slot)) { if (ds.id) refreshItemModal(ds.id); }
        break;
      }
      case 'claim-quest': claimQuest(); break;
      case 'claim-achievement': claimAchievement(ds.id); break;
      case 'claim-daily': claimDaily(); break;
      case 'col-filter': {
        state.ui.colFilter = ds.filter; sound('click'); markDirty({ panel: true }); break;
      }
      case 'col-item': {
        if (state.seen[ds.id]) openModal('item', ds.id);
        else { addToast('Ten przedmiot nie został jeszcze odkryty.', { type: 'warn', icon: 'lock' }); sound('error'); }
        break;
      }
      case 'shop-tab': {
        state.ui.shopTab = ds.tab; sound('click'); markDirty({ panel: true }); break;
      }
      case 'buy-seed': buySeed(ds.id, Number(ds.qty) || 1); break;
      case 'buy-blessing': buyBlessing(ds.id); break;
      case 'sell-item': sellItem(ds.id, ds.all === '1'); break;
      case 'use-item': {
        const ok = useConsumable(ds.id);
        if (ok) markDirty({ right: true, mobile: true, panel: (state.ui.view === 'combat' || (state.ui.view === 'journey' && state.ui.tabs.journey === 'shop')) });
        break;
      }
      case 'modal': openModal(ds.modal); break;
      case 'open-bag': openModal('bag'); break;
      case 'open-settings': openModal('settings'); break;
      case 'open-help': openModal('help'); break;
      case 'open-menu': openModal('menu'); break;
      case 'open-item': if (ITEMS[ds.id]) openModal('item', ds.id); break;
      case 'close-modal': closeModal(); break;
      case 'modal-item': {
        const id = ds.id, op = ds.op, it = ITEMS[id]; if (!it) break;
        if (op === 'equip') {
          equipItem(id); refreshItemModal(id);
        } else if (op === 'unequip') {
          if (it.gear) unequipSlot(it.gear.slot);
          refreshItemModal(id);
        } else if (op === 'use') {
          const ok = useConsumable(id);
          if (ok) {
            markDirty({ right: true, mobile: true, panel: (state.ui.view === 'combat' || (state.ui.view === 'journey' && state.ui.tabs.journey === 'shop')) });
            if (modalKind === 'item' && modalArg === id) {
              if (invCount(id) <= 0) openModal('bag'); else renderModal();
            }
          } else if (modalKind === 'item' && modalArg === id) renderModal();
        } else if (op === 'sell') {
          sellItem(id, false, 1);
          if (invCount(id) <= 0) openModal('bag'); else refreshItemModal(id);
        }
        break;
      }
      case 'save-now': saveGame(true); addToast('Zapisano grę.', { type: 'good', icon: 'check', ms: 1700 }); sound('click'); break;
      case 'reset-game': openModal('reset'); break;
      case 'reset-confirm': resetGame(); break;
      case 'save-name': saveNameFromInput(); break;
      case 'select-avatar': {
        const id = PX.normalizeAvatar(ds.avatar);
        if (id === state.avatar) break;
        state.avatar = id;
        if (PX.setAvatar) PX.setAvatar(id);
        const en = !!(window.I18N && window.I18N.isEn);
        const name = PX.avatarName(id, en);
        addLog(`${en ? 'Avatar changed: ' : 'Zmieniono awatar: '}${name}.`);
        addToast(`${en ? 'Avatar saved: ' : 'Zapisano awatar: '}${name}.`, { type: 'good', icon: 'check', ms: 2000 });
        sound('level');
        saveGame(false);
        if (window.Online && typeof window.Online.syncAvatar === 'function') { try { window.Online.syncAvatar(id); } catch (err) { /* ignore */ } }
        markDirty({ profile: true, hero: true, panel: true, top: true, mobile: true });
        if (modalKind === 'settings') renderModal();
        break;
      }
      case 'toggle-sound': {
        state.settings.sound = !state.settings.sound;
        if (state.settings.sound) sound('click');
        const cb = document.querySelector('#modalRoot input[data-key="sound"]'); if (cb) cb.checked = state.settings.sound;
        addToast(state.settings.sound ? 'Dźwięk włączony.' : 'Dźwięk wyłączony.', { type: 'info', icon: 'sound', ms: 1600 });
        markDirty({ side: true });
        break;
      }
      case 'close-journal': closeJournal(); break;
      case 'open-journal': closeModal(); document.body.classList.add('journal-open'); sound('click'); break;
      case 'toggle-journal': closeModal(); document.body.classList.toggle('journal-open'); sound('click'); break;
      default: break;
    }
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      if (e.target && e.target.id === 'drawerScrim') { closeJournal(); return; }
      if (e.target && e.target.id === 'modalRoot') { closeModal(); return; }
      const el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
      if (!el) return;
      if (el.disabled || el.classList.contains('disabled')) return;
      if (el.closest('#modalRoot') && modalKind) e.stopPropagation();
      handleAction(el);
    });
    document.addEventListener('change', function (e) {
      const el = e.target && e.target.closest ? e.target.closest('[data-change]') : null;
      if (!el || el.disabled) return;
      const kind = el.dataset.change, checked = !!el.checked;
      if (kind === 'autoeat') {
        state.settings.autoEat = checked;
        document.querySelectorAll('input[data-change="autoeat"], input[data-change="setting"][data-key="autoEat"]').forEach(cb => { cb.checked = checked; });
        addLog(`Auto-jedzenie: ${checked ? 'włączone' : 'wyłączone'}.`);
        addToast(`Auto-jedzenie: ${checked ? 'włączone' : 'wyłączone'}.`, { type: 'info', icon: 'heart', ms: 1700 });
        markDirty({ right: true });
      } else if (kind === 'setting') {
        const key = el.dataset.key;
        if (!(key in state.settings)) return;
        state.settings[key] = checked;
        document.querySelectorAll(`input[data-change="setting"][data-key="${key}"]`).forEach(cb => { cb.checked = checked; });
        if (key === 'autoEat') {
          document.querySelectorAll('input[data-change="autoeat"]').forEach(cb => { cb.checked = checked; });
          addLog(`Auto-jedzenie: ${checked ? 'włączone' : 'wyłączone'}.`);
          markDirty({ right: true });
        }
        if (key === 'sound') {
          if (checked) sound('click');
          markDirty({ side: true });
        }
        markDirty({ top: true, mobile: true });
      } else if (kind === 'breed-auto') {
        toggleBreedAuto(el.dataset.id, checked);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (modalKind) { closeModal(); e.preventDefault(); return; }
        if (document.body.classList.contains('journal-open')) { closeJournal(); e.preventDefault(); return; }
      }
      const tag = (e.target && e.target.tagName) || '';
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag);
      if (typing) {
        if (e.key === 'Enter' && e.target.id === 'nameInput') { e.preventDefault(); saveNameFromInput(); }
        return;
      }
      if ((e.key === 'b' || e.key === 'B') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (modalKind) closeModal();
        openModal('bag');
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.matches && e.target.matches('[role="button"][data-act]')) {
        e.preventDefault(); e.target.click();
      }
      if ((e.key === '?' || e.key === 'h' || e.key === 'H') && !modalKind && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault(); openModal('help');
      }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { try { saveGame(false); } catch (err) { /* ignore */ } }
    });
    window.addEventListener('pagehide', function () { try { saveGame(false); } catch (err) { /* ignore */ } });
    window.addEventListener('beforeunload', function () { try { saveGame(false); } catch (err) { /* ignore */ } });
  }

  function gameTick() {
    const now = Date.now();
    let dt = (now - lastTick) / 1000;
    if (!(dt > 0)) { lastTick = now; return; }
    if (dt > 15) {
      lastTick = now;
      const summary = simulateElapsed(dt, { gap: true });
      lastFarmSig = ''; lastBreedSig = '';
      if (summary && offlineHasChanges(summary)) {
        if (!modalKind) openModal('offline', summary);
        else {
          addLog(`Po nieobecności (${fmtDuration(summary.sec)}): ${offlineSummaryText(summary)}.`, 'gold');
          addToast(`Naliczono postęp nieobecności: ${offlineSummaryText(summary, true)}.`, { type: 'good', icon: 'clock', ms: 3200 });
        }
      }
      markDirty({ top: true, right: true, panel: true, hero: true, mobile: true, nav: true, profile: true });
      refreshLiveValues(now);
      return;
    }
    lastTick = now;
    dt = Math.min(dt, 12);
    state.stats.playSec = (state.stats.playSec || 0) + dt;
    processTaskOnline(dt);
    tickBreed(now);
    tickFarmSigs(now);
    expireBuffs(now);
    decayHit(dt);
    pruneBattleTexts();
    if (now - lastSavedAt >= 5000) saveGame(false);
    refreshLiveValues(now);
  }

  function resetTransient() {
    offlineCtx = null; selectedEnemyId = null;
    lastFarmSig = ''; lastBreedSig = ''; lastTick = Date.now(); lastSavedAt = 0;
    battleFx.texts = []; battleFx.enemyAtkAt = 0; battleFx.heroAtkAt = 0; battleFx.enemyFlashAt = 0; battleFx.heroFlashAt = 0; battleFx.killedAt = 0; battleFx.spawnAt = 0;
    Object.keys(hitState).forEach(k => { hitState[k] = 0; });
  }
  function adoptSave(obj) {
    if (!obj || typeof obj !== 'object') return null;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(obj)); } catch (err) { /* ignore */ }
    state = loadGame();
    if (PX.setAvatar) PX.setAvatar(state.avatar);
    resetTransient();
    modalKind = null; modalArg = null; renderModal();
    closeJournal();
    markDirty({ top: true, panel: true, hero: true, right: true, nav: true, profile: true, mobile: true, side: true });
    try { saveGame(false); } catch (err) { /* ignore */ }
    return state;
  }
  function hardRender(keepModal) {
    if (!keepModal) { modalKind = null; modalArg = null; renderModal(); }
    else renderModal();
    renderBrand(); renderTop(); renderProfile(); renderNav(); renderSideFoot(); renderBottomNav();
    renderHeroInfo(); renderPanelAll(); renderRight(); renderMobileTask(); refreshLiveValues(Date.now());
  }
  window.PK = {
    getState: () => state,
    adoptSave, hardRender,
    saveGame: (m) => saveGame(!!m),
    addItem: (id, n) => addItem(id, n),
    removeItem: (id, n) => removeItem(id, n),
    heroStats: () => heroStats(),
    addGold: (n) => addGold(n),
    addXp: (skill, n) => addXp(skill, n),
    addToast: (t, o) => addToast(t, o),
    addLog: (t, ty) => addLog(t, ty),
    markDirty: (o) => markDirty(o || { panel: true, top: true, right: true, profile: true, mobile: true, nav: true }),
    setView: (v, t) => setView(v, t),
    openModal: (k, arg) => { if (k === 'settings' && window.Online && window.Online.ensureAuthGate && !(window.Online.isLoggedIn && window.Online.isLoggedIn())) return window.Online.ensureAuthGate(); openModal(k, arg); },
    sound: (t) => sound(t),
    closeModal,
    refreshSettings: () => { if (modalKind === 'settings') renderModal(); }
  };

  function init() {
    Icons.apply(document);
    renderBrand();
    let bootOffline = null;
    const away = (Date.now() - state.lastSeen) / 1000;
    if (away >= OFFLINE_MIN_SEC) {
      try { bootOffline = simulateElapsed(away, { boot: true }); } catch (err) { console.warn('Postęp offline:', err); offlineCtx = null; }
      if (bootOffline && !offlineHasChanges(bootOffline)) bootOffline = null;
    }
    lastTick = Date.now();
    bindEvents();
    renderTop();
    renderProfile(); renderNav(); renderSideFoot(); renderBottomNav();
    renderHeroInfo();
    renderPanelAll();
    renderRight();
    renderMobileTask();
    refreshLiveValues(Date.now());
    lastFarmSig = farmSig(Date.now());
    lastBreedSig = breedSig(Date.now());
    try { Scenes.mount($('scene'), sceneEnv); } catch (err) { console.error('Scena:', err); }
    setInterval(gameTick, 100);
    if (bootOffline) {
      openModal('offline', bootOffline);
      addLog(`Powrót po ${fmtDuration(bootOffline.sec)}: ${offlineSummaryText(bootOffline)}.`, 'gold');
      saveGame(false);
    }
  }

  init();
})();
