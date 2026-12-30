/* Pikselowe Krainy — built-in local backend for the Android APK.
   Keeps accounts, saves and all online panels working when the remote preview server is unreachable,
   so the APK never shows a connection error. Data is stored locally on the device. */
(function () {
  'use strict';
  const KEY = 'pk_local_server_v1';
  const D = window.DATA || {};
  const ONLINE_MS = 1000 * 90;
  const SESSION_TTL = 1000 * 60 * 60 * 24 * 30;
  const AVATAR_IDS = ['wanderer', 'ranger', 'knight', 'mage', 'rogue', 'merchant', 'frost', 'ember', 'royal', 'shadow'];
  const PREMIUM_PACKS = {
    pack_small: { id: 'pack_small', crystals: 100, price: 9.99, currency: 'PLN', name: 'Mały mieszek', nameEn: 'Small Pouch' },
    pack_medium: { id: 'pack_medium', crystals: 550, price: 49.99, currency: 'PLN', name: 'Skrzynia kryształów', nameEn: 'Crystal Chest' },
    pack_large: { id: 'pack_large', crystals: 1200, price: 99.99, currency: 'PLN', name: 'Kufer kryształów', nameEn: 'Crystal Coffer' },
    pack_epic: { id: 'pack_epic', crystals: 2500, price: 199.99, currency: 'PLN', name: 'Skarbiec kryształów', nameEn: 'Crystal Vault' }
  };
  const PREMIUM_GOODS = {
    premium_xp_1h: { id: 'premium_xp_1h', crystals: 90 },
    premium_xp_4h: { id: 'premium_xp_4h', crystals: 240 },
    premium_loot_2h: { id: 'premium_loot_2h', crystals: 120 },
    premium_gold_2h: { id: 'premium_gold_2h', crystals: 100 },
    premium_speed_2h: { id: 'premium_speed_2h', crystals: 100 },
    premium_chest: { id: 'premium_chest', crystals: 180 },
    premium_title_patron: { id: 'premium_title_patron', crystals: 300 }
  };
  const CHEST_LOOT = [
    { id: 'titan_heart', min: 1, max: 2, weight: 26 },
    { id: 'astral_essence', min: 1, max: 3, weight: 30 },
    { id: 'boss_core', min: 2, max: 4, weight: 30 },
    { id: 'star_gem', min: 1, max: 3, weight: 34 },
    { id: 'celestial_essence', min: 1, max: 2, weight: 18 }
  ];
  const TITAN_DEFS = [
    { id: 'titan_golem', name: 'Kolos Pierwotny', nameEn: 'Primordial Colossus', level: 300, maxHp: 180000, xp: 120000, gold: 150000, crystals: 8, respawnSec: 90, sprite: 'golem', tint: 'star',
      loot: [{ id: 'titan_heart', chance: 1, min: 1, max: 1 }, { id: 'astral_essence', chance: 0.9, min: 1, max: 2 }, { id: 'boss_core', chance: 0.8, min: 1, max: 2 }, { id: 'star_gem', chance: 0.6, min: 1, max: 2 }, { id: 'quest_boss_key', chance: 0.6, min: 1, max: 2 }, { id: 'world_bar', chance: 0.25, min: 1, max: 1 }] },
    { id: 'titan_hydra', name: 'Tytaniczna Hydra', nameEn: 'Titanic Hydra', level: 300, maxHp: 320000, xp: 180000, gold: 240000, crystals: 12, respawnSec: 120, sprite: 'dragon', tint: 'verdant',
      loot: [{ id: 'titan_heart', chance: 1, min: 1, max: 2 }, { id: 'astral_essence', chance: 1, min: 1, max: 3 }, { id: 'hydra_venom', chance: 0.75, min: 1, max: 2 }, { id: 'ancient_sigil', chance: 0.8, min: 1, max: 2 }, { id: 'quest_boss_key', chance: 0.6, min: 1, max: 2 }, { id: 'star_gem', chance: 0.7, min: 2, max: 3 }, { id: 'celestial_essence', chance: 0.35, min: 1, max: 1 }] },
    { id: 'titan_dragon', name: 'Tytan Smoków', nameEn: 'Titan of Dragons', level: 300, maxHp: 520000, xp: 280000, gold: 400000, crystals: 18, respawnSec: 150, sprite: 'dragon', tint: 'ember',
      loot: [{ id: 'titan_heart', chance: 1, min: 2, max: 2 }, { id: 'astral_essence', chance: 1, min: 2, max: 4 }, { id: 'ancient_sigil', chance: 0.9, min: 1, max: 3 }, { id: 'boss_core', chance: 0.9, min: 2, max: 3 }, { id: 'legendary_shard', chance: 0.35, min: 1, max: 1 }, { id: 'quest_boss_key', chance: 0.7, min: 1, max: 2 }, { id: 'world_bar', chance: 0.45, min: 1, max: 1 }] },
    { id: 'titan_king', name: 'Król Tytanów', nameEn: 'King of Titans', level: 300, maxHp: 900000, xp: 450000, gold: 700000, crystals: 30, respawnSec: 180, sprite: 'knight', tint: 'void',
      loot: [{ id: 'titan_heart', chance: 1, min: 2, max: 3 }, { id: 'astral_essence', chance: 1, min: 2, max: 5 }, { id: 'ancient_sigil', chance: 1, min: 2, max: 4 }, { id: 'boss_core', chance: 1, min: 2, max: 4 }, { id: 'world_bar', chance: 0.6, min: 1, max: 2 }, { id: 'legendary_shard', chance: 0.6, min: 1, max: 2 }, { id: 'quest_boss_key', chance: 0.8, min: 1, max: 2 }, { id: 'celestial_essence', chance: 0.5, min: 1, max: 2 }] }
  ];
  const EVENT_TEMPLATES = [
    { id: 'ev_xp', type: 'xp', name: 'Podwójne doświadczenie', nameEn: 'Double Experience', xpMult: 2, lootMult: 1, goldMult: 1, speedMult: 1, farmMult: 1, active: false, endsAt: 0 },
    { id: 'ev_loot', type: 'loot', name: 'Gwiezdny deszcz', nameEn: 'Star Shower', xpMult: 1, lootMult: 2, goldMult: 1, speedMult: 1, farmMult: 1, active: false, endsAt: 0 },
    { id: 'ev_gold', type: 'gold', name: 'Złota gorączka', nameEn: 'Gold Rush', xpMult: 1.25, lootMult: 1, goldMult: 2, speedMult: 1, farmMult: 1, active: false, endsAt: 0 },
    { id: 'ev_speed', type: 'speed', name: 'Przyspieszenie czasu', nameEn: 'Time Warp', xpMult: 1, lootMult: 1, goldMult: 1, speedMult: 1.25, farmMult: 1.2, active: false, endsAt: 0 },
    { id: 'ev_titan', type: 'titan', name: 'Przebudzenie Tytanów', nameEn: 'Awakening of Titans', xpMult: 1.5, lootMult: 1.5, goldMult: 1.5, speedMult: 1, farmMult: 1, active: false, endsAt: 0 }
  ];
  const PAYMENT_METHODS = ['card', 'blik', 'transfer', 'paypal'];
  const DEFAULT_PAYMENT = {
    enabled: true, mode: 'simulated', provider: 'demo', merchantId: '', gatewayUrl: '', currency: 'PLN',
    instructions: 'Płatność demonstracyjna — kryształy są dodawane od razu po zakupie.',
    instructionsEn: 'Demo payment — crystals are added immediately after purchase.',
    methods: { card: true, blik: true, transfer: true, paypal: true },
    packs: {
      pack_small: { enabled: true, price: 9.99, crystals: 100 }, pack_medium: { enabled: true, price: 49.99, crystals: 550 },
      pack_large: { enabled: true, price: 99.99, crystals: 1200 }, pack_epic: { enabled: true, price: 199.99, crystals: 2500 }
    },
    goods: { premium_xp_1h: 90, premium_xp_4h: 240, premium_loot_2h: 120, premium_gold_2h: 100, premium_speed_2h: 100, premium_chest: 180, premium_title_patron: 300 }
  };
  const DEFAULT_SETTINGS = {
    maintenance: false, maintenanceMsg: '', maintenanceMsgEn: '', registrationOpen: true,
    globalXpMult: 1, globalLootMult: 1, globalGoldMult: 1, globalSpeedMult: 1,
    chatEnabled: true, maxChatLen: 240, announcement: '', announcementEn: '', announcementUntil: 0,
    titanEventMult: 1, payment: null
  };
  const GEAR_STATS = {
    rusty_sword: { slot: 'weapon', atk: 2 }, cloth_tunic: { slot: 'armor', def: 1, hp: 8 }, wood_club: { slot: 'weapon', atk: 4 },
    copper_sword: { slot: 'weapon', atk: 8 }, copper_armor: { slot: 'armor', def: 4, hp: 16 }, iron_sword: { slot: 'weapon', atk: 14 },
    iron_armor: { slot: 'armor', def: 8, hp: 36 }, silver_ring: { slot: 'trinket', atk: 3, crit: 0.06 }, silver_sword: { slot: 'weapon', atk: 21, crit: 0.04 },
    silver_armor: { slot: 'armor', def: 13, hp: 62 }, runic_amulet: { slot: 'trinket', atk: 6, hp: 30, crit: 0.05 }, mithril_sword: { slot: 'weapon', atk: 32, crit: 0.07 },
    mithril_armor: { slot: 'armor', def: 20, hp: 105 }, obsidian_sword: { slot: 'weapon', atk: 70, crit: 0.08 }, obsidian_armor: { slot: 'armor', def: 32, hp: 200 },
    obsidian_ring: { slot: 'trinket', atk: 14, hp: 60, crit: 0.07 }, adamant_sword: { slot: 'weapon', atk: 125, crit: 0.09 }, adamant_armor: { slot: 'armor', def: 60, hp: 430 },
    frost_sword: { slot: 'weapon', atk: 205, crit: 0.1 }, frost_armor: { slot: 'armor', def: 105, hp: 760 }, frost_pendant: { slot: 'trinket', atk: 65, hp: 320, crit: 0.08 },
    ember_sword: { slot: 'weapon', atk: 330, crit: 0.11 }, ember_armor: { slot: 'armor', def: 170, hp: 1300 }, ember_heart: { slot: 'trinket', atk: 120, hp: 600, crit: 0.09 },
    starmetal_sword: { slot: 'weapon', atk: 500, crit: 0.12 }, starmetal_armor: { slot: 'armor', def: 255, hp: 2100 }, starmetal_amulet: { slot: 'trinket', atk: 210, hp: 1100, crit: 0.1 },
    void_blade: { slot: 'weapon', atk: 740, crit: 0.13 }, void_armor: { slot: 'armor', def: 370, hp: 3300 }, void_ring: { slot: 'trinket', atk: 340, hp: 1900, crit: 0.11 },
    celestial_sword: { slot: 'weapon', atk: 1040, crit: 0.14 }, celestial_armor: { slot: 'armor', def: 520, hp: 5000 }, celestial_amulet: { slot: 'trinket', atk: 520, hp: 3200, crit: 0.12 },
    world_sword: { slot: 'weapon', atk: 1400, crit: 0.15 }, world_armor: { slot: 'armor', def: 680, hp: 7200 }, titan_slayer: { slot: 'weapon', atk: 1900, crit: 0.16 },
    titan_plate: { slot: 'armor', def: 820, hp: 9000 }, titan_amulet: { slot: 'trinket', atk: 950, hp: 5200, crit: 0.14 }, eternal_edge: { slot: 'weapon', atk: 2500, crit: 0.18 },
    eternal_aegis: { slot: 'armor', def: 1050, hp: 12000 }, eternal_ring: { slot: 'trinket', atk: 1150, hp: 7000, crit: 0.16 }, world_sigil: { slot: 'trinket', atk: 720, hp: 4200, crit: 0.13 }
  };
  const ARENA_START_RATING = 1000, ARENA_DAILY_LIMIT = 25, ARENA_SAME_TARGET_LIMIT = 3, ARENA_COOLDOWN_MS = 6000, ARENA_HISTORY_LIMIT = 20;
  const ARENA_LEAGUES = [
    { id: 'bronze', min: 100, max: 1099, pl: 'Liga Brązu', en: 'Bronze League' }, { id: 'silver', min: 1100, max: 1299, pl: 'Liga Srebra', en: 'Silver League' },
    { id: 'gold', min: 1300, max: 1549, pl: 'Liga Złota', en: 'Gold League' }, { id: 'platinum', min: 1550, max: 1849, pl: 'Liga Platyny', en: 'Platinum League' },
    { id: 'diamond', min: 1850, max: 2199, pl: 'Liga Diamentu', en: 'Diamond League' }, { id: 'legend', min: 2200, max: 5000, pl: 'Liga Legend', en: 'Legend League' }
  ];
  const ARENA_NPCS = [
    { id: 'npc_squire', pl: 'Giermek Areny', en: 'Arena Squire', avatar: 'ranger', diff: -3, mult: 0.76, ratingDelta: -70 },
    { id: 'npc_veteran', pl: 'Weteran Arenowy', en: 'Arena Veteran', avatar: 'knight', diff: 0, mult: 0.94, ratingDelta: 0 },
    { id: 'npc_champion', pl: 'Mistrz Cyrku', en: 'Circus Champion', avatar: 'royal', diff: 3, mult: 1.12, ratingDelta: 80 }
  ];
  const ARENA_LOOT_POOLS = {
    bronze: [['herbal_tea', 38], ['swift_tonic', 28], ['ember_brew', 22], ['moon_elixir', 12]],
    silver: [['swift_tonic', 28], ['ember_brew', 27], ['moon_elixir', 25], ['sunsip', 15], ['battle_brew', 5]],
    gold: [['moon_elixir', 28], ['sunsip', 24], ['battle_brew', 22], ['scholar_elixir', 16], ['titan_brew', 10]],
    platinum: [['scholar_elixir', 30], ['battle_brew', 22], ['titan_brew', 24], ['starfire_tonic', 16], ['void_elixir', 8]],
    diamond: [['titan_brew', 24], ['starfire_tonic', 28], ['void_elixir', 26], ['celestial_draught', 16], ['world_elixir', 6]],
    legend: [['void_elixir', 30], ['celestial_draught', 34], ['world_elixir', 26], ['starfire_tonic', 10]]
  };
  const MAIL_MAX_ACTIVE = 100, MAIL_MAX_LENGTH = 600, MAIL_SUBJECT_MAX = 80, MAIL_RATE_MS = 1200;
  const MARKET_FEE = 0.05, MARKET_TTL_MS = 7 * 24 * 3600 * 1000, MARKET_MAX_ACTIVE = 10, MARKET_MAX_PRICE = 1000000000, MARKET_LISTING_LIMIT = 200;

  let db = null;
  let dbLoaded = false;

  function now() { return Date.now(); }
  function rid(prefix) { return prefix + '_' + Math.random().toString(36).slice(2, 10) + now().toString(36).slice(-4); }
  function clampInt(v, d, min, max) { const n = Number(v); return isFinite(n) ? Math.max(min, Math.min(max, Math.floor(n))) : d; }
  function cleanText(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 240); }
  function normalizeAvatar(v) { const id = String(v == null ? '' : v).trim(); return AVATAR_IDS.includes(id) ? id : 'wanderer'; }
  function dayKey(ms) { return new Date(ms || now()).toISOString().slice(0, 10); }
  function hashPass(pass, salt) {
    const s = String(salt || '') + '|' + String(pass || '') + '|pk';
    let h1 = 0x811c9dc5, h2 = 0x9e3779b9;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 ^= c; h1 = Math.imul(h1, 0x01000193) >>> 0; h2 = Math.imul(h2 ^ c, 0x85ebca6b) >>> 0; }
    return { salt: String(salt || ''), hash: (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16) };
  }
  function randomToken() { return 'lk_' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + now().toString(36); }

  function itemCatalog() {
    const out = {};
    (D.ORDER || []).forEach(id => {
      const it = (D.ITEMS && D.ITEMS[id]) || {};
      out[id] = { id, name: String(it.name || id), cat: String(it.cat || 'misc'), sell: Math.max(0, Math.floor(Number(it.sell) || 0)), gear: !!it.gear, rarity: String(it.rarity || '') };
    });
    return out;
  }
  const ITEM_CATALOG = itemCatalog();

  function normalizePayment(raw) {
    raw = raw && typeof raw === 'object' ? raw : {};
    const d = DEFAULT_PAYMENT;
    const money = (v, fb) => { const n = Number(v); return isFinite(n) ? Math.max(0.01, Math.min(99999, Math.round(n * 100) / 100)) : fb; };
    const whole = (v, fb, min, max) => { const n = Math.floor(Number(v)); return isFinite(n) ? Math.max(min, Math.min(max, n)) : fb; };
    const gateway = String(raw.gatewayUrl == null ? '' : raw.gatewayUrl).trim();
    const p = {
      enabled: raw.enabled !== false, mode: raw.mode === 'external' ? 'external' : 'simulated',
      provider: cleanText(raw.provider == null ? d.provider : raw.provider, 40) || 'demo',
      merchantId: cleanText(raw.merchantId || '', 120),
      gatewayUrl: /^https?:\/\/[^\s]+$/i.test(gateway) ? gateway.slice(0, 400) : '',
      currency: ['PLN', 'EUR', 'USD', 'GBP'].includes(raw.currency) ? raw.currency : d.currency,
      instructions: cleanText(raw.instructions == null ? d.instructions : raw.instructions, 300),
      instructionsEn: cleanText(raw.instructionsEn == null ? d.instructionsEn : raw.instructionsEn, 300),
      methods: {}, packs: {}, goods: {}
    };
    PAYMENT_METHODS.forEach(m => { p.methods[m] = raw.methods && typeof raw.methods === 'object' ? raw.methods[m] !== false : d.methods[m]; });
    Object.keys(PREMIUM_PACKS).forEach(id => {
      const r = raw.packs && raw.packs[id] && typeof raw.packs[id] === 'object' ? raw.packs[id] : {};
      const def = d.packs[id];
      p.packs[id] = { enabled: r.enabled !== false, price: money(r.price, def.price), crystals: whole(r.crystals, def.crystals, 1, 1000000) };
    });
    Object.keys(PREMIUM_GOODS).forEach(id => { p.goods[id] = whole(raw.goods ? raw.goods[id] : d.goods[id], d.goods[id], 1, 1000000); });
    return p;
  }

  function initTitans() {
    const t = now();
    return TITAN_DEFS.map(def => ({ id: def.id, key: def.id, hp: def.maxHp, maxHp: def.maxHp, status: 'active', spawnedAt: t, respawnAt: 0, killedAt: 0, killedBy: '', participants: {}, lastHits: {}, rewardLog: [] }));
  }
  function normalizeArena(u) {
    const a = u.arena && typeof u.arena === 'object' ? u.arena : {};
    const fought = {};
    if (a.fought && typeof a.fought === 'object') Object.keys(a.fought).forEach(k => { const n = Math.floor(Number(a.fought[k]) || 0); if (n > 0) fought[k] = n; });
    u.arena = {
      rating: clampInt(a.rating, ARENA_START_RATING, 100, 5000), wins: clampInt(a.wins, 0, 0, 1e9), losses: clampInt(a.losses, 0, 0, 1e9),
      streak: clampInt(a.streak, 0, 0, 1e9), bestStreak: clampInt(a.bestStreak, 0, 0, 1e9), battles: clampInt(a.battles, 0, 0, 1e9),
      day: typeof a.day === 'string' ? a.day : '', dailyFights: clampInt(a.dailyFights, 0, 0, 1e6), fought,
      lastFightAt: Math.max(0, Number(a.lastFightAt) || 0), history: Array.isArray(a.history) ? a.history.filter(h => h && typeof h === 'object').slice(0, 20) : []
    };
    return u.arena;
  }
  function loadDb() {
    if (dbLoaded && db) return db;
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { raw = null; }
    if (!raw || typeof raw !== 'object') raw = {};
    raw.users = Array.isArray(raw.users) ? raw.users : [];
    raw.sessions = raw.sessions && typeof raw.sessions === 'object' ? raw.sessions : {};
    raw.guilds = Array.isArray(raw.guilds) ? raw.guilds : [];
    raw.messages = Array.isArray(raw.messages) ? raw.messages : [];
    raw.mail = Array.isArray(raw.mail) ? raw.mail : [];
    raw.listings = Array.isArray(raw.listings) ? raw.listings : [];
    raw.events = Array.isArray(raw.events) && raw.events.length ? raw.events : EVENT_TEMPLATES.map(e => Object.assign({}, e, { createdAt: now() }));
    raw.settings = Object.assign({}, DEFAULT_SETTINGS, raw.settings || {});
    raw.settings.payment = normalizePayment(raw.settings.payment);
    raw.titans = Array.isArray(raw.titans) && raw.titans.length ? raw.titans : initTitans();
    raw.logs = Array.isArray(raw.logs) ? raw.logs : [];
    raw.purchases = Array.isArray(raw.purchases) ? raw.purchases : [];
    raw.paymentOrders = Array.isArray(raw.paymentOrders) ? raw.paymentOrders : [];
    raw.bans = raw.bans && typeof raw.bans === 'object' ? raw.bans : { ips: [] };
    raw.bans.ips = Array.isArray(raw.bans.ips) ? raw.bans.ips : [];
    raw.users.forEach(u => {
      if (typeof u.saveRev !== 'number' || !isFinite(u.saveRev)) u.saveRev = 1;
      if (String(u.name || '').toLowerCase() === 'kuba') u.admin = true;
      u.avatar = normalizeAvatar(u.avatar || (u.save && u.save.avatar));
      if (u.save && typeof u.save === 'object') u.save.avatar = u.avatar;
      normalizeArena(u);
      u.lastMailAt = Math.max(0, Number(u.lastMailAt) || 0);
    });
    db = raw; dbLoaded = true;
    return db;
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage full/unavailable */ }
  }

  function findUser(id) { return db.users.find(u => u.id === id); }
  function findUserByName(name) { const l = String(name || '').trim().toLowerCase(); return db.users.find(u => String(u.name || '').toLowerCase() === l); }
  function userAvatar(u) { return u ? normalizeAvatar(u.avatar || (u.save && u.save.avatar)) : 'wanderer'; }
  function totalLevelOf(save) { if (!save || !save.lvl) return 1; return Object.values(save.lvl).reduce((s, v) => s + (Number(v) || 0), 0); }
  function publicUser(u) {
    return { id: u.id, name: u.name, avatar: userAvatar(u), createdAt: u.createdAt, lastSeen: u.lastSeen, blocked: !!u.blocked, crystals: u.crystals || 0, lang: u.lang || 'pl', guildId: u.guildId || null };
  }
  function saveOut(u) { return u && u.save && typeof u.save === 'object' ? Object.assign({}, u.save, { avatar: userAvatar(u) }) : null; }
  function bumpSave(u) { u.saveRev = (Number(u.saveRev) || 1) + 1; return u.saveRev; }
  function addItemToSave(save, id, n) {
    if (!n || n <= 0) return;
    save.inv = save.inv && typeof save.inv === 'object' ? save.inv : {};
    save.seen = save.seen && typeof save.seen === 'object' ? save.seen : {};
    save.counters = save.counters && typeof save.counters === 'object' ? save.counters : {};
    save.counters.obtained = save.counters.obtained && typeof save.counters.obtained === 'object' ? save.counters.obtained : {};
    save.inv[id] = Math.floor((Number(save.inv[id]) || 0) + n);
    save.seen[id] = true;
    save.counters.obtained[id] = (Number(save.counters.obtained[id]) || 0) + Math.floor(n);
  }
  function applyDeltaSave(u, fn) {
    const save = u.save && typeof u.save === 'object' ? u.save : {};
    save.inv = save.inv && typeof save.inv === 'object' ? save.inv : {};
    save.seen = save.seen && typeof save.seen === 'object' ? save.seen : {};
    save.counters = save.counters && typeof save.counters === 'object' ? save.counters : {};
    save.counters.obtained = save.counters.obtained && typeof save.counters.obtained === 'object' ? save.counters.obtained : {};
    fn(save);
    u.save = save; u.lastSeen = now(); bumpSave(u);
    return save;
  }
  function bumpSocial(save, key, add) {
    save.social = save.social && typeof save.social === 'object' ? save.social : {};
    save.social[key] = Math.max(0, Math.floor((Number(save.social[key]) || 0) + (Number(add) || 0)));
  }
  function fail(code, status, extra) {
    const data = Object.assign({ error: code }, extra || {});
    const e = new Error(code); e.__api = true; e.code = code; e.status = status || 400; e.data = data; throw e;
  }
  function sessionUser(token) {
    if (!token) fail('BRAK_TOKENU', 401);
    const s = db.sessions[token];
    if (!s || s.expiresAt < now()) { if (s) delete db.sessions[token]; fail('SESJA_WYGASLA', 401); }
    const u = findUser(s.userId);
    if (!u) fail('BRAK_KONTA', 401);
    if (u.blocked) fail('KONTO_ZABLOKOWANE', 403, { reason: u.blockReason || '' });
    if (db.settings.maintenance && !u.admin) fail('PRZERWA_TECHNICZNA', 503, { reason: db.settings.maintenanceMsg || '' });
    s.lastSeen = now(); u.lastSeen = now();
    return u;
  }
  function optionalUser(token) {
    if (!token) return null;
    const s = db.sessions[token];
    if (!s || s.expiresAt < now()) return null;
    const u = findUser(s.userId);
    if (!u || u.blocked) return null;
    if (db.settings.maintenance && !u.admin) return null;
    return u;
  }
  function requireAdmin(token) {
    const u = sessionUser(token);
    if (!u.admin) fail('BRAK_UPRAWNIEN', 403);
    return u;
  }

  /* ---------- world / premium ---------- */
  function paymentConfig() { db.settings.payment = normalizePayment(db.settings.payment); return db.settings.payment; }
  function paymentPacks() {
    const p = paymentConfig();
    return Object.keys(PREMIUM_PACKS).filter(id => p.packs[id].enabled).map(id => Object.assign({}, PREMIUM_PACKS[id], { price: p.packs[id].price, crystals: p.packs[id].crystals, currency: p.currency }));
  }
  function paymentGoods() { const p = paymentConfig(); return Object.keys(PREMIUM_GOODS).map(id => ({ id, crystals: p.goods[id] })); }
  function paymentPublic() {
    const p = paymentConfig();
    return { enabled: p.enabled, mode: p.mode, provider: p.provider, currency: p.currency, instructions: p.instructions, instructionsEn: p.instructionsEn, methods: PAYMENT_METHODS.filter(m => p.methods[m]), packs: paymentPacks(), goods: paymentGoods() };
  }
  function publicOrder(o) { return { id: o.id, packId: o.packId, crystals: o.crystals, price: o.price, currency: o.currency, method: o.method, status: o.status, provider: o.provider || '', createdAt: o.createdAt, paidAt: o.paidAt || 0, cancelledAt: o.cancelledAt || 0 }; }
  function refreshTitans() {
    const t = now();
    TITAN_DEFS.forEach(def => {
      let ti = db.titans.find(x => x.id === def.id);
      if (!ti) { ti = { id: def.id, key: def.id, hp: def.maxHp, maxHp: def.maxHp, status: 'active', spawnedAt: t, respawnAt: 0, killedAt: 0, killedBy: '', participants: {}, lastHits: {}, rewardLog: [] }; db.titans.push(ti); }
      if (ti.status === 'dead' && ti.respawnAt && ti.respawnAt <= t) { ti.status = 'active'; ti.hp = ti.maxHp; ti.spawnedAt = t; ti.respawnAt = 0; ti.participants = {}; ti.lastHits = {}; ti.killedBy = ''; }
    });
  }
  function activeEvents() {
    const t = now(); let changed = false;
    db.events.forEach(ev => { if (ev.active && ev.endsAt && ev.endsAt <= t) { ev.active = false; changed = true; } });
    if (changed) persist();
    return db.events.filter(e => e.active && (!e.endsAt || e.endsAt > t));
  }
  function worldMods() {
    const s = db.settings;
    const mods = { xpMult: Number(s.globalXpMult) || 1, lootMult: Number(s.globalLootMult) || 1, goldMult: Number(s.globalGoldMult) || 1, speedMult: Number(s.globalSpeedMult) || 1, farmMult: 1, titanMult: Number(s.titanEventMult) || 1 };
    activeEvents().forEach(ev => {
      mods.xpMult *= Number(ev.xpMult) || 1; mods.lootMult *= Number(ev.lootMult) || 1; mods.goldMult *= Number(ev.goldMult) || 1;
      mods.speedMult *= Number(ev.speedMult) || 1; mods.farmMult *= Number(ev.farmMult) || 1;
      if (ev.type === 'titan') mods.titanMult *= 1.25;
    });
    Object.keys(mods).forEach(k => { mods[k] = Math.round(mods[k] * 1000) / 1000; });
    return mods;
  }
  function worldPayload(u) {
    refreshTitans();
    const t = now();
    const online = db.users.filter(x => x.lastSeen && t - x.lastSeen < ONLINE_MS).length;
    const evs = activeEvents().map(e => ({ id: e.id, type: e.type, name: e.name, nameEn: e.nameEn, xpMult: e.xpMult, lootMult: e.lootMult, goldMult: e.goldMult, speedMult: e.speedMult, farmMult: e.farmMult, endsAt: e.endsAt }));
    const ann = db.settings.announcement && (!db.settings.announcementUntil || db.settings.announcementUntil > t) ? { text: db.settings.announcement, textEn: db.settings.announcementEn } : null;
    const pay = paymentPublic();
    return {
      now: t, online, events: evs, mods: worldMods(), announcement: ann,
      maintenance: !!db.settings.maintenance && !(u && u.admin), maintenanceMsg: db.settings.maintenanceMsg, maintenanceMsgEn: db.settings.maintenanceMsgEn,
      registrationOpen: !!db.settings.registrationOpen, chatEnabled: !!db.settings.chatEnabled,
      guilds: db.guilds.length, players: db.users.length, premiumPacks: pay.packs, premiumGoods: pay.goods,
      payments: { enabled: pay.enabled, mode: pay.mode, provider: pay.provider, currency: pay.currency, instructions: pay.instructions, instructionsEn: pay.instructionsEn, methods: pay.methods, gatewayConfigured: !!paymentConfig().gatewayUrl },
      titanDefs: TITAN_DEFS.map(d => ({ id: d.id, name: d.name, nameEn: d.nameEn, level: d.level, maxHp: d.maxHp, xp: d.xp, gold: d.gold, crystals: d.crystals, respawnSec: d.respawnSec, sprite: d.sprite, tint: d.tint, loot: d.loot })),
      auth: u ? { id: u.id, admin: !!u.admin } : null
    };
  }

  /* ---------- arena helpers ---------- */
  function arenaLeague(rating) { const r = Number(rating) || ARENA_START_RATING; const l = ARENA_LEAGUES.find(x => r >= x.min && r <= x.max) || ARENA_LEAGUES[0]; return { id: l.id, pl: l.pl, en: l.en, index: ARENA_LEAGUES.indexOf(l) }; }
  function refreshArenaDay(u) { const a = normalizeArena(u); const d = dayKey(); if (a.day !== d) { a.day = d; a.dailyFights = 0; a.fought = {}; } return a; }
  function arenaPublic(u) {
    if (!u) return { rating: ARENA_START_RATING, wins: 0, losses: 0, streak: 0, bestStreak: 0, battles: 0, dailyFights: 0, dailyLimit: ARENA_DAILY_LIMIT, cooldownMs: ARENA_COOLDOWN_MS, sameTargetLimit: ARENA_SAME_TARGET_LIMIT, lastFightAt: 0, seasonDay: dayKey(), league: arenaLeague(ARENA_START_RATING), history: [] };
    const a = refreshArenaDay(u);
    return { rating: a.rating, wins: a.wins, losses: a.losses, streak: a.streak, bestStreak: a.bestStreak, battles: a.battles, dailyFights: a.dailyFights, dailyLimit: ARENA_DAILY_LIMIT, cooldownMs: ARENA_COOLDOWN_MS, sameTargetLimit: ARENA_SAME_TARGET_LIMIT, lastFightAt: a.lastFightAt, seasonDay: a.day, league: arenaLeague(a.rating), history: a.history };
  }
  function heroPower(save) {
    const lvl = Math.max(1, Math.min(300, Number(save && save.lvl && save.lvl.combat) || 1));
    const eq = (save && save.equipped) || {}, inv = (save && save.inv) || {};
    let atkGear = 0, defGear = 0, hpGear = 0, critGear = 0;
    ['weapon', 'armor', 'trinket'].forEach(slot => { const id = eq[slot]; if (!id || !(Number(inv[id]) > 0)) return; const g = GEAR_STATS[id]; if (!g || g.slot !== slot) return; atkGear += g.atk || 0; defGear += g.def || 0; hpGear += g.hp || 0; critGear += g.crit || 0; });
    return { combat: lvl, maxHp: Math.round(70 + (lvl - 1) * 12 + hpGear), atk: Math.round(6 + (lvl - 1) * 2 + atkGear), def: Math.round((lvl - 1) * 0.8 + defGear), crit: Math.min(0.6, 0.05 + critGear) };
  }
  function powerScore(p) { return Math.round(p.maxHp * 0.18 + p.atk * 3 + p.def * 2); }
  function simulatePvp(A, B) {
    let hpA = A.maxHp, hpB = B.maxHp, round = 0; const log = [];
    const hit = (atk, def, crit) => { let d = atk * (0.88 + Math.random() * 0.24) * (100 / (100 + def * 0.65)); const isCrit = Math.random() < crit; if (isCrit) d *= 1.7; return { d: Math.max(1, Math.round(d)), crit: isCrit }; };
    while (hpA > 0 && hpB > 0 && round < 28) {
      round++; let h = hit(A.atk, B.def, A.crit); hpB = Math.max(0, hpB - h.d); log.push({ side: 'a', d: h.d, crit: h.crit, hpA, hpB, r: round }); if (hpB <= 0) break;
      h = hit(B.atk, A.def, B.crit); hpA = Math.max(0, hpA - h.d); log.push({ side: 'b', d: h.d, crit: h.crit, hpA, hpB, r: round });
    }
    let winner; if (hpA <= 0 && hpB > 0) winner = 'b'; else if (hpB <= 0 && hpA > 0) winner = 'a'; else if (hpA <= 0 && hpB <= 0) winner = 'a'; else winner = (hpA / A.maxHp >= hpB / B.maxHp) ? 'a' : 'b';
    return { winner, rounds: round, hpA, hpB, maxHpA: A.maxHp, maxHpB: B.maxHp, log: log.slice(-16) };
  }
  function arenaNpcStats(npc, save) {
    const base = Math.max(1, Math.min(300, Number(save && save.lvl && save.lvl.combat) || 1));
    const lvl = Math.max(1, Math.min(300, base + (npc.diff || 0)));
    return { combat: lvl, maxHp: Math.max(1, Math.round((70 + (lvl - 1) * 12) * npc.mult)), atk: Math.max(1, Math.round((6 + (lvl - 1) * 2) * npc.mult)), def: Math.max(0, Math.round((lvl - 1) * 0.8 * npc.mult)), crit: 0.05 };
  }
  function arenaDeltaForNpc(npc, win) { return win ? Math.max(8, Math.min(60, Math.round(18 * npc.mult + (npc.ratingDelta > 0 ? npc.ratingDelta * 0.5 : 0)))) : -Math.max(8, Math.min(70, Math.round(18 * (2 - npc.mult) + (npc.ratingDelta < 0 ? -npc.ratingDelta * 0.5 : 0)))); }
  function grantCombatXp(save, xp) {
    xp = Math.max(0, Math.floor(Number(xp) || 0)); if (!xp) return;
    save.lvl = save.lvl || {}; save.xp = save.xp || {};
    save.xp.combat = Math.max(0, Math.floor((Number(save.xp.combat) || 0) + xp));
    let lv = Math.max(1, Math.min(300, Number(save.lvl.combat) || 1));
    while (lv < 300) { const need = Math.round(24 * Math.pow(lv, 1.6)); if (save.xp.combat < need) break; save.xp.combat -= need; lv++; }
    if (lv >= 300) save.xp.combat = Math.min(save.xp.combat, Math.round(24 * Math.pow(300, 1.6)) - 1);
    save.lvl.combat = lv; save.stats = save.stats && typeof save.stats === 'object' ? save.stats : {};
    save.stats.xpTotal = (Number(save.stats.xpTotal) || 0) + xp;
  }
  function pickWeighted(pool) { const total = (pool || []).reduce((s, x) => s + Math.max(0, Number(x[1]) || 0), 0); if (!total) return ''; let roll = Math.random() * total; for (const x of pool) { roll -= Math.max(0, Number(x[1]) || 0); if (roll <= 0) return x[0]; } return pool[pool.length - 1][0]; }
  function guildTagOf(u) { const g = u && u.guildId ? db.guilds.find(x => x.id === u.guildId) : null; return g ? g.tag : ''; }
  function arenaTargets(u) {
    const mySave = (u && u.save) || {}; const myA = u ? refreshArenaDay(u) : null;
    const npcs = ARENA_NPCS.map(n => { const p = arenaNpcStats(n, mySave); return { id: n.id, type: 'npc', name: n.pl, nameEn: n.en, avatar: n.avatar, level: p.combat, power: powerScore(p), ratingDelta: n.ratingDelta, winDelta: arenaDeltaForNpc(n, true), lossDelta: arenaDeltaForNpc(n, false), foughtToday: myA ? (myA.fought[n.id] || 0) : 0 }; });
    const players = db.users.filter(x => !x.blocked && (!u || x.id !== u.id)).map(x => {
      const p = heroPower(x.save || {}); const a = x.arena || {}; const rating = clampInt(a.rating, ARENA_START_RATING, 100, 5000);
      return { id: x.id, type: 'player', name: x.name, nameEn: x.name, avatar: userAvatar(x), level: p.combat, power: powerScore(p), rating, league: arenaLeague(rating), online: now() - (x.lastSeen || 0) < ONLINE_MS, guild: guildTagOf(x), foughtToday: myA ? (myA.fought[x.id] || 0) : 0 };
    }).sort((a, b) => b.rating - a.rating || b.power - a.power).slice(0, 20);
    return { npcs, players };
  }
  function arenaLeaderboard() {
    return db.users.filter(x => !x.blocked).map(x => { const a = normalizeArena(x); return { id: x.id, name: x.name, avatar: userAvatar(x), rating: a.rating, wins: a.wins, losses: a.losses, league: arenaLeague(a.rating), combat: heroPower(x.save || {}).combat }; }).sort((a, b) => b.rating - a.rating || b.wins - a.wins).slice(0, 50);
  }

  /* ---------- guilds / chat / mail / market ---------- */
  function guildPublic(g) {
    const leader = findUser(g.leaderId);
    const members = g.members.map(id => findUser(id)).filter(Boolean).map(u => ({ id: u.id, name: u.name, avatar: userAvatar(u), totalLevel: totalLevelOf(u.save), online: now() - (u.lastSeen || 0) < ONLINE_MS, leader: u.id === g.leaderId })).sort((a, b) => b.totalLevel - a.totalLevel);
    return { id: g.id, name: g.name, tag: g.tag, desc: g.desc || '', leaderId: g.leaderId, leaderName: leader ? leader.name : '?', leaderAvatar: leader ? userAvatar(leader) : 'wanderer', members, memberCount: members.length, createdAt: g.createdAt };
  }
  function mailVisible(m, u) { return !(Array.isArray(m.deletedBy) && m.deletedBy.includes(u.id)); }
  function unreadMail(u) { return u ? db.mail.filter(m => m.toId === u.id && !m.readAt && mailVisible(m, u)).length : 0; }
  function mailPublic(m, viewer) {
    const fromU = findUser(m.fromId), toU = findUser(m.toId);
    return { id: m.id, fromId: m.fromId, fromName: fromU ? fromU.name : (m.fromName || '?'), fromAvatar: fromU ? userAvatar(fromU) : (m.fromAvatar || 'wanderer'), toId: m.toId, toName: toU ? toU.name : (m.toName || '?'), toAvatar: toU ? userAvatar(toU) : (m.toAvatar || 'wanderer'), subject: m.subject || '', text: m.text || '', at: m.at || 0, read: !!m.readAt, readAt: m.readAt || 0, box: viewer && m.fromId === viewer.id ? 'outbox' : 'inbox' };
  }
  function listingPayload(l, viewer) {
    const seller = findUser(l.sellerId);
    const c = ITEM_CATALOG[l.itemId] || { id: l.itemId, name: l.itemId, cat: 'misc', sell: 0, rarity: '' };
    return { id: l.id, sellerId: l.sellerId, sellerName: seller ? seller.name : l.sellerName, sellerAvatar: seller ? userAvatar(seller) : 'wanderer', sellerOnline: !!(seller && now() - (seller.lastSeen || 0) < ONLINE_MS), itemId: l.itemId, qty: l.qty, price: l.price, total: l.price * l.qty, at: l.at, mine: !!(viewer && viewer.id === l.sellerId), item: c, expiresAt: l.at + MARKET_TTL_MS };
  }
  function pruneListings() {
    const t = now(); const keep = []; let changed = false;
    db.listings.forEach(l => {
      if (!l || !l.id || !l.sellerId || !ITEM_CATALOG[l.itemId]) { changed = true; return; }
      if (t - (Number(l.at) || t) > MARKET_TTL_MS) { const s = findUser(l.sellerId); if (s && s.save) applyDeltaSave(s, sv => { addItemToSave(sv, l.itemId, l.qty); }); changed = true; return; }
      keep.push(l);
    });
    db.listings = keep; if (changed) persist();
  }
  function logAdmin(actor, action, detail) { db.logs.unshift({ id: rid('log'), at: now(), actor: actor ? actor.name : 'system', action, detail: detail || '' }); if (db.logs.length > 400) db.logs.length = 400; }

  function titanPayload(u) {
    refreshTitans();
    const t = now();
    return TITAN_DEFS.map(def => {
      const ti = db.titans.find(x => x.id === def.id) || {};
      const parts = Object.entries(ti.participants || {}).map(([uid, dmg]) => { const usr = findUser(uid); return { id: uid, name: usr ? usr.name : '?', avatar: usr ? userAvatar(usr) : 'wanderer', damage: Math.round(dmg) }; }).sort((a, b) => b.damage - a.damage);
      return { id: def.id, name: def.name, nameEn: def.nameEn, level: def.level, maxHp: ti.maxHp || def.maxHp, hp: Math.max(0, Math.round(ti.hp == null ? def.maxHp : ti.hp)), status: ti.status || 'active', respawnAt: ti.respawnAt || 0, respawnIn: ti.respawnAt > t ? Math.ceil((ti.respawnAt - t) / 1000) : 0, spawnedAt: ti.spawnedAt || 0, killedBy: ti.killedBy || '', killedAt: ti.killedAt || 0, xp: def.xp, gold: def.gold, crystals: def.crystals, respawnSec: def.respawnSec, sprite: def.sprite, tint: def.tint, loot: def.loot, participants: parts.slice(0, 12), participantCount: parts.length, myDamage: u ? Math.round((ti.participants || {})[u.id] || 0) : 0, myRank: u ? parts.findIndex(p => p.id === u.id) + 1 : 0, rewardLog: (ti.rewardLog || []).slice(0, 5) };
    });
  }

  async function handle(method, pathQuery, body) {
    loadDb();
    body = body && typeof body === 'object' ? body : {};
    const url = new URL(pathQuery, 'http://local.invalid');
    const path = url.pathname;
    const q = url.searchParams;
    const m = String(method || 'GET').toUpperCase();
    const tokenArg = arguments.length > 3 ? arguments[3] : '';
    let u = null;

    /* auth */
    if (m === 'POST' && path === '/api/register') {
      const name = cleanText(body.name, 18), password = String(body.password == null ? '' : body.password);
      if (name.length < 3 || name.length > 18 || !/^[\p{L}\p{N}_ .-]+$/u.test(name)) fail('NIEPRAWIDLOWY_NICK', 400);
      if (password.length < 4 || password.length > 100) fail('NIEPRAWIDLOWE_HASLO', 400);
      if (findUserByName(name)) fail('NICK_ZAJETY', 409);
      if (!db.settings.registrationOpen) fail('REJESTRACJA_ZAMKNIETA', 403);
      const salt = Math.random().toString(36).slice(2);
      const usr = { id: rid('u'), name, pass: hashPass(password, salt), createdAt: now(), lastSeen: now(), blocked: false, blockReason: '', mutedUntil: 0, crystals: 0, lang: body.lang === 'en' ? 'en' : 'pl', guildId: null, avatar: normalizeAvatar((body.save && body.save.avatar) || body.avatar), admin: name.toLowerCase() === 'kuba', save: body.save && typeof body.save === 'object' ? JSON.parse(JSON.stringify(body.save)) : null, purchases: [], saveRev: 1, arena: null, lastMailAt: 0 };
      if (usr.save) { usr.save.crystals = 0; if (!usr.save.name || typeof usr.save.name !== 'string') usr.save.name = name; usr.avatar = normalizeAvatar(usr.save.avatar || usr.avatar); usr.save.avatar = usr.avatar; }
      db.users.push(usr);
      const token = randomToken(); db.sessions[token] = { userId: usr.id, createdAt: now(), expiresAt: now() + SESSION_TTL, lastSeen: now() };
      persist();
      return { ok: true, token, user: publicUser(usr), save: saveOut(usr), rev: usr.saveRev, admin: !!usr.admin };
    }
    if (m === 'POST' && path === '/api/login') {
      const name = cleanText(body.name, 18), password = String(body.password == null ? '' : body.password);
      const usr = findUserByName(name);
      if (!usr || !usr.pass || hashPass(password, usr.pass.salt).hash !== usr.pass.hash) fail('BLEDNE_DANE', 401);
      if (usr.blocked) fail('KONTO_ZABLOKOWANE', 403, { reason: usr.blockReason || '' });
      if (db.settings.maintenance && !usr.admin) fail('PRZERWA_TECHNICZNA', 503, { reason: db.settings.maintenanceMsg || '' });
      usr.lastSeen = now(); if (body.lang === 'en' || body.lang === 'pl') usr.lang = body.lang;
      const token = randomToken(); db.sessions[token] = { userId: usr.id, createdAt: now(), expiresAt: now() + SESSION_TTL, lastSeen: now() };
      persist();
      return { ok: true, token, user: publicUser(usr), save: saveOut(usr), rev: usr.saveRev || 1, admin: !!usr.admin };
    }
    if (m === 'POST' && path === '/api/logout') { const tk = String(tokenArg || ''); if (tk && db.sessions[tk]) { delete db.sessions[tk]; persist(); } return { ok: true }; }
    if (m === 'GET' && path === '/api/world') { u = optionalUser(tokenArg); return worldPayload(u); }

    /* all routes below use session */
    if (path === '/api/me' && m === 'GET') {
      u = sessionUser(tokenArg);
      const g = u.guildId ? db.guilds.find(x => x.id === u.guildId) : null;
      return { ok: true, user: publicUser(u), admin: !!u.admin, save: saveOut(u), rev: u.saveRev || 1, crystals: u.crystals || 0, guild: g ? { id: g.id, name: g.name, tag: g.tag, members: g.members.length } : null, mutedUntil: u.mutedUntil || 0, unreadMail: unreadMail(u), arena: arenaPublic(u), world: worldPayload(u) };
    }
    if (path === '/api/save' && m === 'PUT') {
      u = sessionUser(tokenArg);
      const save = body.save;
      if (!save || typeof save !== 'object') fail('BRAK_ZAPISU', 400);
      let raw; try { raw = JSON.stringify(save); } catch (e) { fail('BLEDNY_ZAPIS', 400); }
      if (raw.length > 800000) fail('ZAPIS_ZBYT_DUZY', 413);
      const currentRev = Number(u.saveRev) || 1;
      if (body.expectedRev != null && Number(body.expectedRev) !== currentRev && u.save) fail('KONFLIKT_ZAPISU', 409, { save: saveOut(u), rev: currentRev, crystals: u.crystals || 0 });
      save.lastSeen = now(); save.crystals = Math.max(0, Math.floor(Number(u.crystals) || 0));
      const avatar = normalizeAvatar(save.avatar != null ? save.avatar : (u.avatar || u.save && u.save.avatar));
      save.avatar = avatar; u.avatar = avatar; u.save = save; u.lastSeen = now(); bumpSave(u); persist();
      return { ok: true, crystals: u.crystals || 0, rev: u.saveRev, avatar, savedAt: now() };
    }
    if (path === '/api/lang' && m === 'POST') { u = sessionUser(tokenArg); u.lang = body.lang === 'en' ? 'en' : 'pl'; persist(); return { ok: true, lang: u.lang }; }

    /* premium */
    if (path === '/api/premium/buy' && m === 'POST') {
      u = sessionUser(tokenArg); const cfg = paymentConfig();
      if (!cfg.enabled) fail('PLATNOSCI_WYLACZONE', 403);
      const base = PREMIUM_PACKS[body.packId]; const pp = base ? cfg.packs[base.id] : null;
      if (!base || !pp || !pp.enabled) fail('BRAK_PAKIETU', 400);
      const method = String(body.method || '').toLowerCase();
      if (!PAYMENT_METHODS.includes(method) || !cfg.methods[method]) fail('METODA_NIEDOSTEPNA', 400);
      const pack = { id: base.id, crystals: pp.crystals, price: pp.price, currency: cfg.currency };
      if (cfg.mode === 'external') {
        const order = { id: rid('ord'), userId: u.id, userName: u.name, packId: pack.id, packName: base.name, crystals: pack.crystals, price: pack.price, currency: pack.currency, method, provider: cfg.provider, status: 'pending', createdAt: now(), paidAt: 0, cancelledAt: 0 };
        db.paymentOrders.unshift(order); if (db.paymentOrders.length > 1000) db.paymentOrders.length = 1000; persist();
        let paymentUrl = ''; const gb = cfg.gatewayUrl;
        if (gb) { const vars = { order: order.id, pack: order.packId, price: order.price.toFixed(2), currency: order.currency, user: u.name, userId: u.id }; paymentUrl = /\{(order|pack|price|currency|user|userId)\}/.test(gb) ? gb.replace(/\{(order|pack|price|currency|user|userId)\}/g, (_, k) => encodeURIComponent(String(vars[k]))) : gb + (gb.includes('?') ? '&' : '?') + Object.keys(vars).map(k => encodeURIComponent(k) + '=' + encodeURIComponent(String(vars[k]))).join('&'); }
        return { ok: true, pending: true, order: publicOrder(order), paymentUrl, instructions: cfg.instructions, instructionsEn: cfg.instructionsEn, crystals: u.crystals || 0 };
      }
      u.crystals = Math.max(0, Math.floor((Number(u.crystals) || 0) + pack.crystals));
      u.purchases = Array.isArray(u.purchases) ? u.purchases : [];
      const record = { id: rid('pay'), packId: pack.id, crystals: pack.crystals, price: pack.price, currency: pack.currency, method, at: now(), simulated: true, status: 'paid' };
      u.purchases.unshift(record); if (u.purchases.length > 50) u.purchases.length = 50;
      db.purchases.unshift({ userId: u.id, userName: u.name, ...record }); if (db.purchases.length > 500) db.purchases.length = 500;
      if (u.save && typeof u.save === 'object') { u.save.crystals = u.crystals; bumpSave(u); }
      persist();
      return { ok: true, pending: false, crystals: u.crystals, purchase: record, rev: u.saveRev || 1 };
    }
    if (path === '/api/premium/orders' && m === 'GET') {
      u = sessionUser(tokenArg);
      return { ok: true, orders: db.paymentOrders.filter(o => o.userId === u.id).slice(0, 20).map(o => publicOrder(o)) };
    }
    if (path.startsWith('/api/premium/orders/') && path.endsWith('/cancel') && m === 'POST') {
      u = sessionUser(tokenArg); const id = decodeURIComponent(path.split('/')[4] || '');
      const o = db.paymentOrders.find(x => x.id === id && x.userId === u.id);
      if (!o) fail('BRAK_ZAMOWIENIA', 404); if (o.status !== 'pending') fail('ORDER_NIEOCZEKUJACY', 400);
      o.status = 'cancelled'; o.cancelledAt = now(); persist(); return { ok: true, order: publicOrder(o) };
    }
    if (path === '/api/premium/spend' && m === 'POST') {
      u = sessionUser(tokenArg); const base = PREMIUM_GOODS[body.itemId]; if (!base) fail('BRAK_TOWARU', 400);
      const good = { id: base.id, crystals: paymentConfig().goods[base.id] };
      if ((u.crystals || 0) < good.crystals) fail('BRAK_KRYSTALOW', 400, { crystals: u.crystals || 0 });
      u.crystals -= good.crystals;
      const save = applyDeltaSave(u, s => { addItemToSave(s, good.id, 1); s.crystals = u.crystals; });
      persist(); return { ok: true, crystals: u.crystals, save: saveOut(u), rev: u.saveRev };
    }
    if (path === '/api/premium/open-chest' && m === 'POST') {
      u = sessionUser(tokenArg);
      if (!u.save || !u.save.inv || (Number(u.save.inv.premium_chest) || 0) < 1) fail('BRAK_SKRZYNI', 400);
      const totalW = CHEST_LOOT.reduce((s, l) => s + l.weight, 0); const loot = {};
      for (let i = 0; i < 2; i++) { let r = Math.random() * totalW, pick = CHEST_LOOT[0]; for (const l of CHEST_LOOT) { r -= l.weight; if (r <= 0) { pick = l; break; } } const n = Math.floor(pick.min + Math.random() * (pick.max - pick.min + 1)); loot[pick.id] = (loot[pick.id] || 0) + n; }
      const save = applyDeltaSave(u, s => { s.inv.premium_chest = (Number(s.inv.premium_chest) || 0) - 1; if (s.inv.premium_chest <= 0) delete s.inv.premium_chest; Object.keys(loot).forEach(id => addItemToSave(s, id, loot[id])); s.crystals = u.crystals || 0; });
      persist(); return { ok: true, loot, save: saveOut(u), crystals: u.crystals || 0, rev: u.saveRev };
    }

    /* guilds */
    if (path === '/api/guilds' && m === 'GET') {
      u = optionalUser(tokenArg);
      return { ok: true, guilds: db.guilds.map(guildPublic).sort((a, b) => b.memberCount - a.memberCount), myGuild: u && u.guildId ? (() => { const g = db.guilds.find(x => x.id === u.guildId); return g ? guildPublic(g) : null; })() : null };
    }
    if (path === '/api/guild/create' && m === 'POST') {
      u = sessionUser(tokenArg); if (u.guildId) fail('JEST_W_GILDII', 400);
      const name = cleanText(body.name, 24), tag = cleanText(body.tag, 5).toUpperCase(), desc = cleanText(body.desc, 120);
      if (name.length < 3) fail('ZLA_NAZWA', 400); if (!/^[A-Z0-9]{2,5}$/.test(tag)) fail('ZLY_TAG', 400);
      if (db.guilds.some(g => g.name.toLowerCase() === name.toLowerCase() || g.tag === tag)) fail('GILDIA_ISTNIEJE', 409);
      const g = { id: rid('g'), name, tag, desc, leaderId: u.id, members: [u.id], createdAt: now() }; db.guilds.push(g); u.guildId = g.id; persist();
      return { ok: true, guild: guildPublic(g) };
    }
    if (path === '/api/guild/join' && m === 'POST') {
      u = sessionUser(tokenArg); if (u.guildId) fail('JEST_W_GILDII', 400);
      const g = db.guilds.find(x => x.id === body.guildId); if (!g) fail('BRAK_GILDII', 404);
      if (g.members.length >= 30) fail('GILDIA_PELNA', 400);
      g.members.push(u.id); u.guildId = g.id; persist(); return { ok: true, guild: guildPublic(g) };
    }
    if (path === '/api/guild/leave' && m === 'POST') {
      u = sessionUser(tokenArg); if (!u.guildId) fail('BRAK_GILDII', 400);
      const g = db.guilds.find(x => x.id === u.guildId);
      if (g) { g.members = g.members.filter(id => id !== u.id); if (!g.members.length) db.guilds = db.guilds.filter(x => x.id !== g.id); else if (g.leaderId === u.id) g.leaderId = g.members[0]; }
      u.guildId = null; persist(); return { ok: true };
    }
    if (path === '/api/guild/update' && m === 'POST') {
      u = sessionUser(tokenArg); const g = db.guilds.find(x => x.id === u.guildId); if (!g) fail('BRAK_GILDII', 404); if (g.leaderId !== u.id) fail('BRAK_UPRAWNIEN', 403);
      if (body.desc != null) g.desc = cleanText(body.desc, 120); if (body.name != null) { const nm = cleanText(body.name, 24); if (nm.length >= 3) g.name = nm; }
      persist(); return { ok: true, guild: guildPublic(g) };
    }
    if (path === '/api/guild/kick' && m === 'POST') {
      u = sessionUser(tokenArg); const g = db.guilds.find(x => x.id === u.guildId); if (!g) fail('BRAK_GILDII', 404); if (g.leaderId !== u.id) fail('BRAK_UPRAWNIEN', 403);
      const t = findUser(body.userId); if (!t || !g.members.includes(t.id) || t.id === u.id) fail('ZLY_CZLONEK', 400);
      g.members = g.members.filter(id => id !== t.id); t.guildId = null; persist(); return { ok: true, guild: guildPublic(g) };
    }

    /* chat */
    if (path === '/api/chat' && m === 'GET') {
      u = optionalUser(tokenArg); const channel = q.get('channel') === 'guild' ? 'guild' : 'world';
      let msgs; if (channel === 'guild') { if (!u || !u.guildId) return { ok: true, channel, messages: [], guildId: null, chatEnabled: !!db.settings.chatEnabled }; msgs = db.messages.filter(x => x.channel === 'guild' && x.guildId === u.guildId); } else msgs = db.messages.filter(x => x.channel === 'world');
      const since = Number(q.get('since')) || 0; if (since) msgs = msgs.filter(x => x.at > since);
      const out = msgs.slice(-60).filter(x => !x.deleted).map(x => Object.assign({}, x, { avatar: userAvatar(findUser(x.userId)) }));
      return { ok: true, channel, messages: out, guildId: u ? u.guildId : null, chatEnabled: !!db.settings.chatEnabled };
    }
    if (path === '/api/chat' && m === 'POST') {
      u = sessionUser(tokenArg); if (!db.settings.chatEnabled) fail('CZAT_WYLACZONY', 403);
      if (u.mutedUntil && u.mutedUntil > now()) fail('WYCISZONY', 403, { mutedUntil: u.mutedUntil });
      const channel = body.channel === 'guild' ? 'guild' : 'world'; if (channel === 'guild' && !u.guildId) fail('BRAK_GILDII', 400);
      const text = cleanText(body.text, Math.min(400, Number(db.settings.maxChatLen) || 240)); if (!text) fail('PUSTA_WIADOMOSC', 400);
      const last = db.messages.filter(x => x.userId === u.id).slice(-1)[0]; if (last && now() - last.at < 600) fail('ZBYT_SZYBKO', 429);
      const msg = { id: rid('m'), channel, guildId: channel === 'guild' ? u.guildId : null, userId: u.id, name: u.name, avatar: userAvatar(u), text, at: now(), deleted: false };
      db.messages.push(msg); if (db.messages.length > 600) db.messages = db.messages.slice(-500); persist();
      return { ok: true, message: msg };
    }
    if (path === '/api/chat/clear' && m === 'POST') { requireAdmin(tokenArg); return { ok: true }; }

    /* titans */
    if (path === '/api/titans' && m === 'GET') { u = optionalUser(tokenArg); return { ok: true, titans: titanPayload(u), now: now() }; }
    if (path === '/api/titans/attack' && m === 'POST') {
      u = sessionUser(tokenArg); refreshTitans();
      const def = TITAN_DEFS.find(d => d.id === body.titanId); if (!def) fail('BRAK_TYTANA', 404);
      const ti = db.titans.find(x => x.id === def.id); if (!ti || ti.status !== 'active') fail('TYTAN_MARTWY', 409, { respawnIn: ti && ti.respawnAt ? Math.max(0, Math.ceil((ti.respawnAt - now()) / 1000)) : 0 });
      const save = u.save || {}; const lvl = Math.min(300, Math.max(1, Number(save.lvl && save.lvl.combat) || 1));
      if (lvl < 100) fail('ZA_NISKI_POZIOM', 403, { level: lvl });
      const lastAt = ti.lastHits[u.id] || 0; if (now() - lastAt < 700) fail('ZBYT_SZYBKO', 429);
      const maxHit = Math.round((6 + (lvl - 1) * 2) * 1.15 + 250);
      let dmg = Math.round(Number(body.damage) || 0); if (!isFinite(dmg) || dmg < 1) dmg = 1; dmg = Math.min(dmg, maxHit);
      ti.lastHits[u.id] = now(); ti.participants[u.id] = (Number(ti.participants[u.id]) || 0) + dmg; ti.hp = Math.max(0, ti.hp - dmg);
      if (ti.hp <= 0 && ti.status === 'active') {
        ti.status = 'dead'; ti.killedAt = now(); ti.respawnAt = now() + def.respawnSec * 1000; ti.killedBy = u.name;
        const totalDmg = Object.values(ti.participants).reduce((s, v) => s + v, 0) || 1;
        const entries = Object.entries(ti.participants).map(([uid, d]) => ({ uid, d })).sort((a, b) => b.d - a.d);
        const rewards = [];
        entries.forEach((e, idx) => {
          const usr = findUser(e.uid); if (!usr || usr.blocked) return;
          const share = e.d / totalDmg, rank = idx + 1;
          const scale = Math.max(0.35, Math.min(1.5, 0.5 + share * 0.5)) * rank;
          const gold = Math.round(def.gold * Math.min(scale, 1.5) * (worldMods().goldMult || 1));
          const xp = Math.round(def.xp * Math.min(scale, 1.5) * (worldMods().xpMult || 1));
          const crystals = Math.max(1, Math.round(def.crystals * (0.5 + share)));
          const items = {}; def.loot.forEach(l => { if (Math.random() <= Math.min(1, l.chance * (0.75 + share))) { const n = Math.floor(l.min + Math.random() * (l.max - l.min + 1)); if (n > 0) items[l.id] = (items[l.id] || 0) + n; } });
          applyDeltaSave(usr, sv => {
            sv.gold = Math.max(0, Math.round((Number(sv.gold) || 0) + gold)); sv.stats = sv.stats && typeof sv.stats === 'object' ? sv.stats : {};
            sv.stats.goldTotal = (Number(sv.stats.goldTotal) || 0) + gold; grantCombatXp(sv, xp);
            sv.counters = sv.counters && typeof sv.counters === 'object' ? sv.counters : {}; sv.counters.kills = (Number(sv.counters.kills) || 0) + 1;
            sv.counters.enemyKills = sv.counters.enemyKills && typeof sv.counters.enemyKills === 'object' ? sv.counters.enemyKills : {}; sv.counters.enemyKills[def.id] = (Number(sv.counters.enemyKills[def.id]) || 0) + 1;
            Object.keys(items).forEach(id => addItemToSave(sv, id, items[id])); sv.crystals = Math.max(0, Math.floor((Number(sv.crystals) || 0) + crystals));
          });
          usr.crystals = Math.max(0, Math.floor((Number(usr.crystals) || 0) + crystals)); if (usr.save) usr.save.crystals = usr.crystals;
          rewards.push({ userId: usr.id, name: usr.name, titanId: def.id, titanName: def.name, rank, share: Math.round(share * 1000) / 10, gold, xp, crystals, items });
        });
        const myReward = rewards.find(r => r.userId === u.id) || null;
        ti.rewardLog = rewards.slice().sort((a, b) => b.gold - a.gold).slice(0, 5).map(r => ({ name: r.name, damage: Math.round(ti.participants[r.userId] || 0), gold: r.gold, items: r.items }));
        persist();
        return { ok: true, damage: dmg, hp: 0, maxHp: ti.maxHp, killed: true, reward: myReward, rev: u.saveRev, crystals: u.crystals || 0, save: saveOut(u), allRewards: rewards.map(r => ({ name: r.name, gold: r.gold, xp: r.xp, crystals: r.crystals, rank: r.rank, items: r.items })), respawnIn: def.respawnSec };
      }
      persist(); return { ok: true, damage: dmg, hp: ti.hp, maxHp: ti.maxHp, killed: false, reward: null };
    }

    /* leaderboard */
    if (path === '/api/leaderboard' && m === 'GET') {
      refreshTitans();
      const rows = db.users.filter(x => !x.blocked).map(x => { const s = x.save || {}; return { id: x.id, name: x.name, avatar: userAvatar(x), totalLevel: totalLevelOf(s), combat: Number(s.lvl && s.lvl.combat) || 1, gold: Number(s.gold) || 0, quests: s.quests && Array.isArray(s.quests.done) ? s.quests.done.length : 0, guild: guildTagOf(x), titanDamage: db.titans.reduce((sum, t) => sum + (Number(t.participants && t.participants[x.id]) || 0), 0) }; });
      return { ok: true, byLevel: rows.slice().sort((a, b) => b.totalLevel - a.totalLevel || b.gold - a.gold).slice(0, 50), byGold: rows.slice().sort((a, b) => b.gold - a.gold).slice(0, 50), byTitan: rows.slice().sort((a, b) => b.titanDamage - a.titanDamage).slice(0, 50), online: db.users.filter(x => now() - (x.lastSeen || 0) < ONLINE_MS).length };
    }

    /* arena */
    if (path === '/api/arena' && m === 'GET') {
      u = optionalUser(tokenArg); const targets = arenaTargets(u);
      return { ok: true, my: arenaPublic(u), npcs: targets.npcs, players: targets.players, leaderboard: arenaLeaderboard(), now: now(), rules: { dailyLimit: ARENA_DAILY_LIMIT, sameTargetLimit: ARENA_SAME_TARGET_LIMIT, cooldownMs: ARENA_COOLDOWN_MS, historyLimit: ARENA_HISTORY_LIMIT } };
    }
    if (path === '/api/arena/fight' && m === 'POST') {
      u = sessionUser(tokenArg); const arena = refreshArenaDay(u); const t = now();
      if (arena.dailyFights >= ARENA_DAILY_LIMIT) fail('LIMIT_ARENY', 429, { dailyLimit: ARENA_DAILY_LIMIT });
      if (arena.lastFightAt && t - arena.lastFightAt < ARENA_COOLDOWN_MS) fail('ARENA_ODNOWIENIE', 429, { cooldownMs: ARENA_COOLDOWN_MS - (t - arena.lastFightAt) });
      const targetId = String(body.targetId || '').trim(); if (!targetId) fail('BRAK_CELU', 400); if (targetId === u.id) fail('NIE_SIEBIE', 400);
      if ((arena.fought[targetId] || 0) >= ARENA_SAME_TARGET_LIMIT) fail('LIMIT_CELU', 429, { sameTargetLimit: ARENA_SAME_TARGET_LIMIT });
      const npc = ARENA_NPCS.find(n => n.id === targetId) || null; const targetUser = npc ? null : findUser(targetId);
      if (!npc && !targetUser) fail('BRAK_CELU', 404); if (targetUser && targetUser.blocked) fail('CEL_ZABLOKOWANY', 403);
      const myP = heroPower(u.save || {}); let oppP, delta, targetInfo, targetRating = null;
      if (npc) { oppP = arenaNpcStats(npc, u.save || {}); targetInfo = { id: npc.id, type: 'npc', name: npc.pl, nameEn: npc.en, avatar: npc.avatar }; }
      else { oppP = heroPower(targetUser.save || {}); const ta = refreshArenaDay(targetUser); targetRating = ta.rating; targetInfo = { id: targetUser.id, type: 'player', name: targetUser.name, nameEn: targetUser.name, avatar: userAvatar(targetUser) }; }
      const result = simulatePvp(myP, oppP); const win = result.winner === 'a';
      if (npc) delta = arenaDeltaForNpc(npc, win); else { const expA = 1 / (1 + Math.pow(10, ((targetRating - arena.rating) / 400))); const raw = 32 * ((win ? 1 : 0) - expA); delta = win ? Math.max(4, Math.min(40, Math.round(raw))) : Math.min(-4, Math.max(-40, Math.round(raw))); }
      const prev = arena.rating; arena.rating = Math.max(100, Math.min(5000, arena.rating + delta)); delta = arena.rating - prev;
      arena.battles += 1; arena.dailyFights += 1; arena.fought[targetId] = (arena.fought[targetId] || 0) + 1; arena.lastFightAt = t; arena.day = dayKey(t);
      if (win) { arena.wins += 1; arena.streak = (arena.streak || 0) + 1; arena.bestStreak = Math.max(arena.bestStreak || 0, arena.streak); } else { arena.losses += 1; arena.streak = 0; }
      const league = arenaLeague(arena.rating), lvl = myP.combat;
      const gold = win ? Math.round((30 + lvl * 10) * (1 + league.index * 0.25)) : Math.round(8 + lvl * 2);
      const xp = win ? Math.round((45 + lvl * 16) * (1 + league.index * 0.2)) : Math.round(15 + lvl * 5);
      let itemId = '', itemQty = 0;
      if (Math.random() < (win ? 0.45 : 0.10)) { const picked = pickWeighted(ARENA_LOOT_POOLS[league.id] || []); if (picked && ITEM_CATALOG[picked]) { itemId = picked; itemQty = 1; } }
      const hist = { at: t, targetId: targetInfo.id, targetType: targetInfo.type, targetName: targetInfo.name, targetNameEn: targetInfo.nameEn || targetInfo.name, targetAvatar: targetInfo.avatar, win, ratingDelta: delta, rating: arena.rating, rounds: result.rounds, gold, xp, item: itemId || null, itemQty };
      arena.history.unshift(hist); arena.history = arena.history.slice(0, ARENA_HISTORY_LIMIT);
      if (targetUser) { const ta = refreshArenaDay(targetUser); const p = ta.rating; ta.rating = Math.max(100, Math.min(5000, ta.rating - delta)); const td = ta.rating - p; ta.battles += 1; ta.losses += 1; ta.streak = 0; ta.history.unshift({ at: t, targetId: u.id, targetType: 'player', targetName: u.name, targetNameEn: u.name, targetAvatar: userAvatar(u), win: false, ratingDelta: td, rating: ta.rating, rounds: result.rounds, gold: 0, xp: 0, item: null, itemQty: 0 }); ta.history = ta.history.slice(0, ARENA_HISTORY_LIMIT); }
      applyDeltaSave(u, save => {
        save.gold = Math.max(0, Math.round((Number(save.gold) || 0) + gold)); save.stats = save.stats && typeof save.stats === 'object' ? save.stats : {};
        save.stats.goldTotal = (Number(save.stats.goldTotal) || 0) + gold; grantCombatXp(save, xp); if (itemId && itemQty > 0) addItemToSave(save, itemId, itemQty);
        bumpSocial(save, 'arenaBattles', 1); if (win) bumpSocial(save, 'arenaWins', 1);
      });
      persist();
      return { ok: true, win, result, target: Object.assign({}, targetInfo, { power: powerScore(oppP), level: oppP.combat }), rewards: { gold, xp, item: itemId ? { id: itemId, qty: itemQty } : null, ratingDelta: delta }, arena: arenaPublic(u), save: saveOut(u), rev: u.saveRev, crystals: u.crystals || 0, history: hist };
    }

    /* mail */
    if (path === '/api/mail' && m === 'GET') {
      u = sessionUser(tokenArg); const visible = db.mail.filter(x => mailVisible(x, u) && (x.toId === u.id || x.fromId === u.id));
      return { ok: true, inbox: visible.filter(x => x.toId === u.id).sort((a, b) => b.at - a.at).slice(0, 100).map(x => mailPublic(x, u)), outbox: visible.filter(x => x.fromId === u.id).sort((a, b) => b.at - a.at).slice(0, 100).map(x => mailPublic(x, u)), unread: unreadMail(u), limits: { maxActive: MAIL_MAX_ACTIVE, maxLength: MAIL_MAX_LENGTH, subjectMax: MAIL_SUBJECT_MAX, rateMs: MAIL_RATE_MS } };
    }
    if (path === '/api/mail/send' && m === 'POST') {
      u = sessionUser(tokenArg); const t = now();
      if (u.lastMailAt && t - u.lastMailAt < MAIL_RATE_MS) fail('ZBYT_SZYBKO', 429);
      const toName = cleanText(body.to, 18); const to = findUserByName(toName);
      if (!to) fail('BRAK_UZYTKOWNIKA', 404); if (to.id === u.id) fail('NIE_SIEBIE', 400); if (to.blocked) fail('UZYTKOWNIK_ZABLOKOWANY', 403);
      const subject = cleanText(body.subject, MAIL_SUBJECT_MAX) || 'Wiadomość';
      const text = String(body.text == null ? '' : body.text).replace(/\r\n/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ').trim().slice(0, MAIL_MAX_LENGTH);
      if (!text) fail('PUSTA_WIADOMOSC', 400);
      const outActive = db.mail.filter(x => x.fromId === u.id && mailVisible(x, u)).length; if (outActive >= MAIL_MAX_ACTIVE) fail('SKRZYNKA_PELNA', 400);
      const inActive = db.mail.filter(x => x.toId === to.id && mailVisible(x, to)).length; if (inActive >= MAIL_MAX_ACTIVE) fail('ODBIORCA_PELNY', 400);
      const msg = { id: rid('mail'), fromId: u.id, fromName: u.name, fromAvatar: userAvatar(u), toId: to.id, toName: to.name, toAvatar: userAvatar(to), subject, text, at: t, readAt: 0, deletedBy: [] };
      db.mail.push(msg); u.lastMailAt = t; persist();
      return { ok: true, message: mailPublic(msg, u), unread: unreadMail(u) };
    }
    if (path === '/api/mail/read-all' && m === 'POST') { u = sessionUser(tokenArg); db.mail.forEach(x => { if (x.toId === u.id && !x.readAt && mailVisible(x, u)) x.readAt = now(); }); persist(); return { ok: true, unread: 0 }; }
    if (path.startsWith('/api/mail/') && path.endsWith('/read') && m === 'POST') {
      u = sessionUser(tokenArg); const id = decodeURIComponent(path.split('/')[3] || ''); const msg = db.mail.find(x => x.id === id);
      if (!msg || !mailVisible(msg, u) || msg.toId !== u.id) fail('BRAK_WIADOMOSCI', 404);
      if (!msg.readAt) { msg.readAt = now(); persist(); } return { ok: true, message: mailPublic(msg, u), unread: unreadMail(u) };
    }
    if (path.startsWith('/api/mail/') && path.endsWith('/delete') && m === 'POST') {
      u = sessionUser(tokenArg); const id = decodeURIComponent(path.split('/')[3] || ''); const msg = db.mail.find(x => x.id === id);
      if (!msg || (msg.toId !== u.id && msg.fromId !== u.id)) fail('BRAK_WIADOMOSCI', 404);
      msg.deletedBy = Array.isArray(msg.deletedBy) ? msg.deletedBy : []; if (!msg.deletedBy.includes(u.id)) msg.deletedBy.push(u.id);
      if (msg.fromId === msg.toId || (msg.deletedBy.includes(msg.fromId) && msg.deletedBy.includes(msg.toId))) db.mail = db.mail.filter(x => x.id !== msg.id);
      persist(); return { ok: true, unread: unreadMail(u) };
    }

    /* market */
    if (path === '/api/market' && m === 'GET') {
      u = optionalUser(tokenArg); pruneListings();
      const query = cleanText(q.get('q'), 40).toLowerCase(); const cat = cleanText(q.get('cat'), 24);
      let rows = db.listings.map(l => listingPayload(l, u));
      if (query) rows = rows.filter(l => l.item.name.toLowerCase().includes(query) || l.itemId.includes(query) || l.sellerName.toLowerCase().includes(query));
      if (cat && cat !== 'all') rows = rows.filter(l => l.item.cat === cat);
      const sort = String(q.get('sort') || 'new');
      if (sort === 'price_asc') rows.sort((a, b) => a.price - b.price || b.at - a.at); else if (sort === 'price_desc') rows.sort((a, b) => b.price - a.price || b.at - a.at); else rows.sort((a, b) => b.at - a.at);
      return { ok: true, listings: rows.slice(0, MARKET_LISTING_LIMIT), total: db.listings.length, myActive: u ? db.listings.filter(l => l.sellerId === u.id).length : 0, fee: MARKET_FEE, ttlMs: MARKET_TTL_MS, maxActive: MARKET_MAX_ACTIVE, now: now() };
    }
    if (path === '/api/market/list' && m === 'POST') {
      u = sessionUser(tokenArg); pruneListings();
      const itemId = String(body.itemId || '').trim(); const item = ITEM_CATALOG[itemId];
      if (!item) fail('BRAK_PRZEDMIOTU', 400); if (!(item.sell > 0)) fail('PRZEDMIOT_NIEHANDLOWY', 400);
      const qty = Math.floor(Number(body.qty)), price = Math.floor(Number(body.price));
      if (!isFinite(qty) || qty < 1 || qty > 999) fail('ZLA_ILOSC', 400); if (!isFinite(price) || price < 1 || price > MARKET_MAX_PRICE) fail('ZLA_CENA', 400);
      if (db.listings.filter(l => l.sellerId === u.id).length >= MARKET_MAX_ACTIVE) fail('LIMIT_OFERT', 400, { maxActive: MARKET_MAX_ACTIVE });
      if (db.listings.length >= MARKET_LISTING_LIMIT) fail('RYNEK_PELNY', 400);
      const owned = Math.floor(Number(u.save && u.save.inv && u.save.inv[itemId]) || 0); if (owned < qty) fail('BRAK_PRZEDMIOTU', 400, { owned });
      applyDeltaSave(u, save => { const left = (Number(save.inv[itemId]) || 0) - qty; if (left > 0) save.inv[itemId] = left; else delete save.inv[itemId]; bumpSocial(save, 'marketListings', 1); });
      const listing = { id: rid('lst'), sellerId: u.id, sellerName: u.name, itemId, qty, price, at: now() }; db.listings.push(listing); persist();
      return { ok: true, listing: listingPayload(listing, u), save: saveOut(u), rev: u.saveRev, crystals: u.crystals || 0 };
    }
    if (path === '/api/market/buy' && m === 'POST') {
      u = sessionUser(tokenArg); pruneListings();
      const id = String(body.listingId || '').trim(); const l = db.listings.find(x => x.id === id);
      if (!l) fail('OFERTA_NIEAKTYWNA', 404); if (l.sellerId === u.id) fail('WLASNA_OFERTA', 400);
      const seller = findUser(l.sellerId); if (!seller) { db.listings = db.listings.filter(x => x.id !== l.id); persist(); fail('OFERTA_NIEAKTYWNA', 409); }
      const total = l.price * l.qty, gold = Math.floor(Number(u.save && u.save.gold) || 0); if (gold < total) fail('BRAK_ZLOTA', 400, { needed: total, gold });
      const fee = Math.ceil(total * MARKET_FEE), payout = Math.max(0, total - fee);
      applyDeltaSave(u, save => { save.gold = Math.max(0, gold - total); addItemToSave(save, l.itemId, l.qty); bumpSocial(save, 'marketBuys', 1); });
      applyDeltaSave(seller, save => { const add = Math.round(payout); save.gold = Math.max(0, Math.round((Number(save.gold) || 0) + add)); save.stats = save.stats && typeof save.stats === 'object' ? save.stats : {}; save.stats.goldTotal = (Number(save.stats.goldTotal) || 0) + add; bumpSocial(save, 'marketSales', 1); });
      db.listings = db.listings.filter(x => x.id !== l.id); persist();
      return { ok: true, listing: listingPayload(l, u), itemId: l.itemId, qty: l.qty, total, fee, payout, sellerName: seller.name, save: saveOut(u), rev: u.saveRev, crystals: u.crystals || 0 };
    }
    if (path === '/api/market/cancel' && m === 'POST') {
      u = sessionUser(tokenArg); pruneListings();
      const id = String(body.listingId || '').trim(); const l = db.listings.find(x => x.id === id);
      if (!l) fail('OFERTA_NIEAKTYWNA', 404); if (l.sellerId !== u.id) fail('BRAK_UPRAWNIEN', 403);
      db.listings = db.listings.filter(x => x.id !== id); applyDeltaSave(u, save => { addItemToSave(save, l.itemId, l.qty); }); persist();
      return { ok: true, listing: listingPayload(l, u), save: saveOut(u), rev: u.saveRev, crystals: u.crystals || 0 };
    }

    /* admin */
    if (path.startsWith('/api/admin/') && m === 'GET') {
      const admin = requireAdmin(tokenArg);
      if (path === '/api/admin/overview') {
        refreshTitans(); const t = now();
        const online = db.users.filter(x => !x.blocked && t - (x.lastSeen || 0) < ONLINE_MS);
        const paid = db.purchases.filter(p => p.status !== 'refunded' && p.status !== 'cancelled');
        const revenue = paid.reduce((s, p) => s + (Number(p.price) || 0), 0);
        return {
          ok: true, now: t, settings: db.settings, events: db.events,
          stats: {
            users: db.users.length, online: online.length, blocked: db.users.filter(x => x.blocked).length,
            guilds: db.guilds.length, messages: db.messages.filter(x => !x.deleted).length,
            activeEvents: activeEvents().length, ipBans: db.bans.ips.length,
            titansAlive: db.titans.filter(x => x.status === 'active').length, purchases: paid.length,
            revenue: Math.round(revenue * 100) / 100, pendingPayments: db.paymentOrders.filter(o => o.status === 'pending').length,
            refundedPayments: db.purchases.filter(p => p.status === 'refunded').length,
            paymentMode: paymentConfig().mode, paymentCurrency: paymentConfig().currency,
            crystalsInCirculation: db.users.reduce((s, x) => s + (Number(x.crystals) || 0), 0)
          },
          online: online.map(x => ({ id: x.id, name: x.name, lastSeen: x.lastSeen, ip: 'local' })),
          logs: db.logs.slice(0, 40), titans: titanPayload(admin), eventsActive: activeEvents()
        };
      }
      if (path === '/api/admin/users') {
        const query = String(q.get('q') || '').trim().toLowerCase();
        const users = db.users.map(x => ({
          id: x.id, name: x.name, avatar: userAvatar(x), createdAt: x.createdAt, lastSeen: x.lastSeen || 0, lastIp: 'local', ips: [], blocked: !!x.blocked, blockReason: x.blockReason || '',
          mutedUntil: x.mutedUntil || 0, crystals: x.crystals || 0, lang: x.lang || 'pl', guild: guildTagOf(x) || '',
          role: x.admin ? 'admin' : 'player', totalLevel: totalLevelOf(x.save), combat: Number(x.save && x.save.lvl && x.save.lvl.combat) || 1,
          gold: Number(x.save && x.save.gold) || 0, quests: x.save && x.save.quests && Array.isArray(x.save.quests.done) ? x.save.quests.done.length : 0,
          online: now() - (x.lastSeen || 0) < ONLINE_MS, hasSave: !!x.save, purchases: (x.purchases || []).length, ipBanned: false
        })).filter(x => !query || x.name.toLowerCase().includes(query) || x.guild.toLowerCase().includes(query));
        return { ok: true, users, total: users.length, ips: db.bans.ips || [] };
      }
      if (path === '/api/admin/payments') {
        const cfg = paymentConfig();
        const paid = db.purchases.filter(p => p.status !== 'refunded' && p.status !== 'cancelled');
        return { ok: true, config: cfg, methods: PAYMENT_METHODS, currencies: ['PLN', 'EUR', 'USD', 'GBP'], stats: { revenue: paid.reduce((s, p) => s + (Number(p.price) || 0), 0), purchases: paid.length, pending: db.paymentOrders.filter(o => o.status === 'pending').length, refunded: db.purchases.filter(p => p.status === 'refunded').length, currency: cfg.currency, mode: cfg.mode }, orders: db.paymentOrders.slice(0, 100), purchases: db.purchases.slice(0, 100) };
      }
      if (path === '/api/admin/chats') return { ok: true, messages: db.messages.slice(-120).reverse().map(x => ({ id: x.id, channel: x.channel, name: x.name, text: x.text, at: x.at })), users: db.users.map(x => ({ id: x.id, name: x.name, mutedUntil: x.mutedUntil || 0 })) };
      if (path === '/api/admin/guilds') return { ok: true, guilds: db.guilds.map(guildPublic) };
      if (path === '/api/admin/logs') return { ok: true, logs: db.logs.slice(0, 200), purchases: db.purchases.slice(0, 100), bans: db.bans.ips || [] };
    }
    if (path.startsWith('/api/admin/') && m === 'POST') {
      const admin = requireAdmin(tokenArg);
      const seg = path.split('/').filter(Boolean); // [api, admin, resource, id, action...]
      if (path === '/api/admin/settings') {
        const s = db.settings, b = body.settings || body || {};
        if (b.maintenance != null) s.maintenance = !!b.maintenance;
        if (b.maintenanceMsg != null) s.maintenanceMsg = cleanText(b.maintenanceMsg, 240);
        if (b.maintenanceMsgEn != null) s.maintenanceMsgEn = cleanText(b.maintenanceMsgEn, 240);
        if (b.registrationOpen != null) s.registrationOpen = !!b.registrationOpen;
        ['globalXpMult', 'globalLootMult', 'globalGoldMult', 'globalSpeedMult', 'titanEventMult'].forEach(k => { if (b[k] != null) s[k] = Math.max(0.1, Math.min(20, Number(b[k]) || 1)); });
        if (b.chatEnabled != null) s.chatEnabled = !!b.chatEnabled;
        if (b.maxChatLen != null) s.maxChatLen = Math.max(40, Math.min(400, Math.floor(Number(b.maxChatLen) || 240)));
        if (b.announcement != null) { s.announcement = cleanText(b.announcement, 200); if (b.announcementEn != null) s.announcementEn = cleanText(b.announcementEn, 200); s.announcementUntil = Number(b.announcementMinutes) > 0 ? now() + Number(b.announcementMinutes) * 60000 : 0; }
        logAdmin(admin, 'settings', JSON.stringify(b).slice(0, 200)); persist();
        return { ok: true, settings: s };
      }
      if (path === '/api/admin/payments') {
        const cur = paymentConfig();
        const inc = body && (body.payments || body.config) ? (body.payments || body.config) : (body || {});
        const mergeMap = (a1, b1) => Object.assign({}, a1, b1 && typeof b1 === 'object' ? b1 : {});
        const merged = Object.assign({}, cur, inc, { methods: mergeMap(cur.methods, inc.methods), packs: mergeMap(cur.packs, inc.packs), goods: mergeMap(cur.goods, inc.goods) });
        db.settings.payment = normalizePayment(merged);
        logAdmin(admin, 'payments', 'Zapisano konfigurację płatności'); persist();
        const paid = db.purchases.filter(p => p.status !== 'refunded' && p.status !== 'cancelled');
        return { ok: true, config: db.settings.payment, stats: { revenue: paid.reduce((s, p) => s + (Number(p.price) || 0), 0), purchases: paid.length, pending: db.paymentOrders.filter(o => o.status === 'pending').length, refunded: db.purchases.filter(p => p.status === 'refunded').length, currency: db.settings.payment.currency, mode: db.settings.payment.mode } };
      }
      if (path === '/api/admin/events') {
        const b = body.event || body || {};
        let ev = b.id ? db.events.find(e => e.id === b.id) : null;
        if (!ev) {
          ev = { id: rid('ev'), createdAt: now(), type: b.type || 'custom', active: false, xpMult: 1, lootMult: 1, goldMult: 1, speedMult: 1, farmMult: 1, endsAt: 0 };
          db.events.push(ev);
        }
        if (b.name != null) ev.name = cleanText(b.name, 60) || ev.name || 'Event';
        if (b.nameEn != null) ev.nameEn = cleanText(b.nameEn, 60);
        if (b.type != null) ev.type = cleanText(b.type, 24) || 'custom';
        ['xpMult', 'lootMult', 'goldMult', 'speedMult', 'farmMult'].forEach(k => { if (b[k] != null) ev[k] = Math.max(0.1, Math.min(20, Number(b[k]) || 1)); });
        if (b.endsAt != null) ev.endsAt = Math.max(0, Number(b.endsAt) || 0);
        if (b.active != null) ev.active = !!b.active;
        if (b.id && !ev.name) ev.name = 'Event';
        logAdmin(admin, 'event-save', ev.name); persist();
        return { ok: true, event: ev, events: db.events };
      }
      if (seg[2] === 'events' && seg[3]) {
        const id = decodeURIComponent(seg[3]); const ev = db.events.find(e => e.id === id);
        if (!ev) fail('BRAK_EVENTU', 404);
        if (seg[4] === 'delete') { db.events = db.events.filter(e => e.id !== id); logAdmin(admin, 'event-delete', ev.name); persist(); return { ok: true, events: db.events }; }
        if (seg[4] === 'toggle') {
          ev.active = body.active != null ? !!body.active : !ev.active;
          if (ev.active) { const hours = Number(body.hours); ev.endsAt = hours > 0 ? now() + hours * 3600000 : 0; } else ev.endsAt = 0;
          logAdmin(admin, ev.active ? 'event-on' : 'event-off', ev.name); persist();
          return { ok: true, event: ev, events: db.events };
        }
      }
      if (seg[2] === 'users' && seg[3]) {
        const id = decodeURIComponent(seg[3]); const target = findUser(id); if (!target) fail('BRAK_UZYTKOWNIKA', 404);
        const action = seg[4];
        if (action === 'block') {
          if (target.id === admin.id) fail('NIE_SIEBIE', 400);
          target.blocked = !!body.blocked;
          target.blockReason = target.blocked ? cleanText(body.reason || 'Zablokowane przez administratora', 160) : '';
          if (target.blocked) deleteSessionsOf(target);
          logAdmin(admin, target.blocked ? 'block' : 'unblock', target.name); persist();
          return { ok: true, user: { id: target.id, name: target.name, blocked: target.blocked, blockReason: target.blockReason } };
        }
        if (action === 'mute') {
          const minutes = Math.max(0, Math.min(60 * 24 * 30, Number(body.minutes) || 0));
          target.mutedUntil = minutes > 0 ? now() + minutes * 60000 : 0;
          logAdmin(admin, minutes > 0 ? 'mute' : 'unmute', target.name); persist();
          return { ok: true, mutedUntil: target.mutedUntil };
        }
        if (action === 'kick') {
          const n = Object.keys(db.sessions).filter(t => db.sessions[t].userId === target.id).length;
          deleteSessionsOf(target); logAdmin(admin, 'kick', target.name); persist();
          return { ok: true, removed: n };
        }
        if (action === 'grant') {
          const crystals = Math.max(-1000000, Math.min(1000000, Math.floor(Number(body.crystals) || 0)));
          const gold = Math.max(-1000000000, Math.min(1000000000, Math.floor(Number(body.gold) || 0)));
          const items = body.items && typeof body.items === 'object' ? body.items : {};
          if (crystals) { target.crystals = Math.max(0, (Number(target.crystals) || 0) + crystals); if (target.save) target.save.crystals = target.crystals; }
          if (target.save && typeof target.save === 'object') {
            applyDeltaSave(target, save => {
              if (gold) save.gold = Math.max(0, Math.round((Number(save.gold) || 0) + gold));
              Object.keys(items).forEach(iid => { const n = Math.max(0, Math.min(9999, Math.floor(Number(items[iid]) || 0))); if (n > 0) addItemToSave(save, iid, n); });
            });
          } else if (crystals) bumpSave(target);
          logAdmin(admin, 'grant', target.name); persist();
          return { ok: true, crystals: target.crystals || 0, rev: target.saveRev || 1 };
        }
        if (action === 'password') {
          const pw = String(body.password == null ? '' : body.password);
          if (pw.length < 4) fail('NIEPRAWIDLOWE_HASLO', 400);
          const salt = Math.random().toString(36).slice(2);
          target.pass = hashPass(pw, salt);
          logAdmin(admin, 'password', target.name); persist();
          return { ok: true };
        }
        if (action === 'admin') {
          const makeAdmin = !!body.admin;
          if (target.id === admin.id && !makeAdmin) fail('NIE_SIEBIE', 400);
          target.admin = makeAdmin; logAdmin(admin, makeAdmin ? 'grant-admin' : 'revoke-admin', target.name); persist();
          return { ok: true, admin: !!target.admin };
        }
        if (action === 'reset-save') {
          if (target.id === admin.id) fail('NIE_SIEBIE', 400);
          target.save = null; target.saveRev = (Number(target.saveRev) || 1) + 1;
          logAdmin(admin, 'reset-save', target.name); persist();
          return { ok: true, rev: target.saveRev };
        }
        if (action === 'delete') {
          if (target.id === admin.id) fail('NIE_SIEBIE', 400);
          deleteSessionsOf(target);
          db.users = db.users.filter(x => x.id !== id);
          db.guilds.forEach(g => { g.members = g.members.filter(x => x !== id); if (g.leaderId === id) g.leaderId = g.members[0] || ''; });
          db.guilds = db.guilds.filter(g => g.members.length);
          db.listings = db.listings.filter(l => l.sellerId !== id);
          db.mail = db.mail.filter(m => m.fromId !== id && m.toId !== id);
          logAdmin(admin, 'delete', target.name); persist();
          return { ok: true };
        }
      }
      if (seg[2] === 'payments' && seg[3] === 'orders' && seg[4]) {
        const id = decodeURIComponent(seg[4]); const order = db.paymentOrders.find(o => o.id === id); if (!order) fail('BRAK_ZAMOWIENIA', 404);
        if (order.status !== 'pending') fail('ORDER_NIEOCZEKUJACY', 400);
        if (seg[5] === 'confirm') {
          const usr = findUser(order.userId); if (!usr) fail('BRAK_UZYTKOWNIKA', 404);
          usr.crystals = Math.max(0, Math.floor((Number(usr.crystals) || 0) + (Number(order.crystals) || 0)));
          const record = { id: order.id, packId: order.packId, crystals: order.crystals, price: order.price, currency: order.currency, method: order.method, at: now(), simulated: false, status: 'paid', orderId: order.id, confirmedBy: admin.name };
          usr.purchases = Array.isArray(usr.purchases) ? usr.purchases : []; usr.purchases.unshift(record); if (usr.purchases.length > 50) usr.purchases.length = 50;
          db.purchases.unshift(Object.assign({ userId: usr.id, userName: usr.name }, record)); if (db.purchases.length > 500) db.purchases.length = 500;
          if (usr.save && typeof usr.save === 'object') { usr.save.crystals = usr.crystals; bumpSave(usr); }
          order.status = 'paid'; order.paidAt = now(); order.confirmedBy = admin.name;
          logAdmin(admin, 'payment-confirm', order.id); persist();
          return { ok: true, order: publicOrder(order), crystals: usr.crystals };
        }
        if (seg[5] === 'cancel') {
          order.status = 'cancelled'; order.cancelledAt = now(); order.cancelledBy = admin.name;
          logAdmin(admin, 'payment-cancel', order.id); persist();
          return { ok: true, order: publicOrder(order) };
        }
      }
      if (seg[2] === 'purchases' && seg[3] && seg[4] === 'refund') {
        const id = decodeURIComponent(seg[3]); const p = db.purchases.find(x => x.id === id); if (!p) fail('BRAK_ZAKUPU', 404); if (p.status === 'refunded') fail('JUZ_ZWROCONY', 400);
        const usr = findUser(p.userId);
        if (usr) {
          usr.crystals = Math.max(0, Math.floor((Number(usr.crystals) || 0) - (Number(p.crystals) || 0)));
          if (Array.isArray(usr.purchases)) { const up = usr.purchases.find(x => x.id === p.id); if (up) { up.status = 'refunded'; up.refundedAt = now(); } }
          if (usr.save && typeof usr.save === 'object') { usr.save.crystals = usr.crystals; bumpSave(usr); }
        }
        p.status = 'refunded'; p.refundedAt = now(); p.refundedBy = admin.name;
        logAdmin(admin, 'payment-refund', p.id); persist();
        return { ok: true, purchase: p };
      }
      if (seg[2] === 'messages' && seg[3] && seg[4] === 'delete') { const msg = db.messages.find(x => x.id === decodeURIComponent(seg[3])); if (!msg) fail('BRAK_WIADOMOSCI', 404); msg.deleted = true; logAdmin(admin, 'chat-delete', msg.name || ''); persist(); return { ok: true }; }
      if (seg[2] === 'chat' && seg[3] === 'clear') {
        const ch = body.channel === 'guild' ? 'guild' : body.channel === 'all' ? 'all' : 'world'; let n = 0;
        db.messages.forEach(x => { if ((ch === 'all' || x.channel === ch) && !x.deleted) { x.deleted = true; n++; } });
        logAdmin(admin, 'chat-clear', ch); persist(); return { ok: true, cleared: n };
      }
      if (seg[2] === 'guilds' && seg[3] && seg[4] === 'delete') {
        const id = decodeURIComponent(seg[3]); const g = db.guilds.find(x => x.id === id); if (!g) fail('BRAK_GILDII', 404);
        g.members.forEach(uid => { const usr = findUser(uid); if (usr) usr.guildId = null; });
        db.guilds = db.guilds.filter(x => x.id !== id); logAdmin(admin, 'guild-delete', g.name); persist(); return { ok: true };
      }
      if (seg[2] === 'titans' && seg[3] && seg[4] === 'reset') {
        const id = decodeURIComponent(seg[3]); const ti = db.titans.find(x => x.id === id); const def = TITAN_DEFS.find(d => d.id === id); if (!ti || !def) fail('BRAK_TYTANA', 404);
        ti.status = 'active'; ti.maxHp = def.maxHp; ti.hp = def.maxHp; ti.spawnedAt = now(); ti.respawnAt = 0; ti.participants = {}; ti.lastHits = {}; ti.killedBy = ''; ti.rewardLog = [];
        if (body && body.hpPercent) ti.hp = Math.max(1, Math.round(def.maxHp * Math.max(0.05, Math.min(1, Number(body.hpPercent) / 100))));
        logAdmin(admin, 'titan-reset', def.name); persist(); return { ok: true, titans: titanPayload(admin) };
      }
      if (seg[2] === 'logs' && seg[3] === 'clear') { db.logs = []; logAdmin(admin, 'logs-clear', ''); persist(); return { ok: true, logs: db.logs }; }
      if (seg[2] === 'ips') {
        if (seg[3] === 'block') { const ip = cleanText(body.ip, 64); if (!ip) fail('BRAK_IP', 400); if (!db.bans.ips.some(b => b.ip === ip)) db.bans.ips.push({ ip, reason: cleanText(body.reason || 'Blokada IP', 160), at: now(), until: Number(body.minutes) > 0 ? now() + Number(body.minutes) * 60000 : 0 }); logAdmin(admin, 'ip-block', ip); persist(); return { ok: true, ips: db.bans.ips }; }
        if (seg[3] === 'unblock') { const ip = cleanText(body.ip, 64); db.bans.ips = db.bans.ips.filter(b => b.ip !== ip); logAdmin(admin, 'ip-unblock', ip); persist(); return { ok: true, ips: db.bans.ips }; }
      }
      return { ok: true };
    }

    fail('BRAK_ENDPOINTU', 404);
  }
  function messagePassword(p) { return String(p == null ? '' : p); }
  function deleteSessionsOf(user) { Object.keys(db.sessions).forEach(t => { if (db.sessions[t] && db.sessions[t].userId === user.id) delete db.sessions[t]; }); }

  /* Keep a local mirror of accounts/saves that were created on the remote server, so if the
     embedded server ever becomes unreachable the player can keep using the same login. */
  function mirrorAccount(name, password, save, token, avatar, admin, crystals) {
    loadDb();
    const nm = cleanText(name, 18); if (!nm) return false;
    let usr = findUserByName(nm);
    if (!usr) {
      const salt = Math.random().toString(36).slice(2);
      usr = {
        id: rid('u'), name: nm, pass: hashPass(messagePassword(password), salt), createdAt: now(), lastSeen: now(),
        blocked: false, blockReason: '', mutedUntil: 0, crystals: 0, lang: 'pl', guildId: null,
        avatar: normalizeAvatar(avatar || (save && save.avatar)), admin: !!admin || nm.toLowerCase() === 'kuba',
        save: null, purchases: [], saveRev: 1, arena: null, lastMailAt: 0
      };
      db.users.push(usr);
    } else {
      if (password != null) { const salt = Math.random().toString(36).slice(2); usr.pass = hashPass(messagePassword(password), salt); }
      if (admin) usr.admin = true;
      if (avatar) usr.avatar = normalizeAvatar(avatar);
    }
    if (crystals != null && isFinite(Number(crystals))) usr.crystals = Math.max(0, Math.floor(Number(crystals)));
    if (save && typeof save === 'object') {
      usr.save = JSON.parse(JSON.stringify(save));
      usr.avatar = normalizeAvatar(usr.avatar || usr.save.avatar || avatar);
      usr.save.avatar = usr.avatar;
      usr.save.crystals = usr.crystals || 0;
      usr.saveRev = (Number(usr.saveRev) || 1) + 1;
    }
    if (token && typeof token === 'string') db.sessions[token] = { userId: usr.id, createdAt: now(), expiresAt: now() + SESSION_TTL, lastSeen: now() };
    usr.lastSeen = now();
    persist();
    return true;
  }
  function mirrorSave(name, save, crystals) {
    loadDb();
    const usr = findUserByName(name); if (!usr || !save || typeof save !== 'object') return false;
    const cur = usr.save && typeof usr.save === 'object' ? usr.save : {};
    if (crystals != null && isFinite(Number(crystals))) usr.crystals = Math.max(0, Math.floor(Number(crystals)));
    usr.save = JSON.parse(JSON.stringify(save));
    usr.avatar = normalizeAvatar(usr.save.avatar || usr.avatar || cur.avatar);
    usr.save.avatar = usr.avatar;
    usr.save.crystals = usr.crystals || 0;
    usr.lastSeen = now();
    usr.saveRev = (Number(usr.saveRev) || 1) + 1;
    persist();
    return true;
  }

  window.PK_LOCAL_API = {
    handle: function (method, path, body, token) {
      return new Promise(resolve => {
        try { resolve(handle(method, path, body, token)); }
        catch (e) {
          if (e && e.__api) resolve({ __pkError: true, code: e.code, status: e.status, data: e.data });
          else resolve({ __pkError: true, code: 'BLAD_SERWERA', status: 500, data: { error: 'BLAD_SERWERA' } });
        }
      });
    },
    mirrorAccount: function (name, password, save, token, avatar, admin, crystals) {
      try { return mirrorAccount(name, password, save, token, avatar, admin, crystals); } catch (e) { return false; }
    },
    mirrorSave: function (name, save, crystals) {
      try { return mirrorSave(name, save, crystals); } catch (e) { return false; }
    },
    debug: () => { loadDb(); return db; }
  };
})();
