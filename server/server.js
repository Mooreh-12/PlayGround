/* Pikselowe Krainy — online server (accounts, saves, premium, guilds, chat, titans, events, admin).
   Zero external dependencies: Node http + fs + crypto. */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, 'data.json');
const PORT = Number(process.env.PORT) || 3002;
const HOST = process.env.HOST || '0.0.0.0';
const SESSION_TTL = 1000 * 60 * 60 * 24 * 30;
const ONLINE_MS = 1000 * 90;

/* ---------------- catalogues (must stay in sync with js/data.js) ---------------- */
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
  {
    id: 'titan_golem', name: 'Kolos Pierwotny', nameEn: 'Primordial Colossus', level: 300, maxHp: 180000, atk: 900, def: 420,
    xp: 120000, gold: 150000, crystals: 8, respawnSec: 90, sprite: 'golem', tint: 'star',
    loot: [
      { id: 'titan_heart', chance: 1, min: 1, max: 1 },
      { id: 'astral_essence', chance: 0.9, min: 1, max: 2 },
      { id: 'boss_core', chance: 0.8, min: 1, max: 2 },
      { id: 'star_gem', chance: 0.6, min: 1, max: 2 },
      { id: 'quest_boss_key', chance: 0.6, min: 1, max: 2 },
      { id: 'world_bar', chance: 0.25, min: 1, max: 1 }
    ]
  },
  {
    id: 'titan_hydra', name: 'Tytaniczna Hydra', nameEn: 'Titanic Hydra', level: 300, maxHp: 320000, atk: 1100, def: 520,
    xp: 180000, gold: 240000, crystals: 12, respawnSec: 120, sprite: 'dragon', tint: 'verdant',
    loot: [
      { id: 'titan_heart', chance: 1, min: 1, max: 2 },
      { id: 'astral_essence', chance: 1, min: 1, max: 3 },
      { id: 'hydra_venom', chance: 0.75, min: 1, max: 2 },
      { id: 'ancient_sigil', chance: 0.8, min: 1, max: 2 },
      { id: 'quest_boss_key', chance: 0.6, min: 1, max: 2 },
      { id: 'star_gem', chance: 0.7, min: 2, max: 3 },
      { id: 'celestial_essence', chance: 0.35, min: 1, max: 1 }
    ]
  },
  {
    id: 'titan_dragon', name: 'Tytan Smoków', nameEn: 'Titan of Dragons', level: 300, maxHp: 520000, atk: 1350, def: 640,
    xp: 280000, gold: 400000, crystals: 18, respawnSec: 150, sprite: 'dragon', tint: 'ember',
    loot: [
      { id: 'titan_heart', chance: 1, min: 2, max: 2 },
      { id: 'astral_essence', chance: 1, min: 2, max: 4 },
      { id: 'ancient_sigil', chance: 0.9, min: 1, max: 3 },
      { id: 'boss_core', chance: 0.9, min: 2, max: 3 },
      { id: 'legendary_shard', chance: 0.35, min: 1, max: 1 },
      { id: 'quest_boss_key', chance: 0.7, min: 1, max: 2 },
      { id: 'world_bar', chance: 0.45, min: 1, max: 1 }
    ]
  },
  {
    id: 'titan_king', name: 'Król Tytanów', nameEn: 'King of Titans', level: 300, maxHp: 900000, atk: 1600, def: 780,
    xp: 450000, gold: 700000, crystals: 30, respawnSec: 180, sprite: 'knight', tint: 'void',
    loot: [
      { id: 'titan_heart', chance: 1, min: 2, max: 3 },
      { id: 'astral_essence', chance: 1, min: 2, max: 5 },
      { id: 'ancient_sigil', chance: 1, min: 2, max: 4 },
      { id: 'boss_core', chance: 1, min: 2, max: 4 },
      { id: 'world_bar', chance: 0.6, min: 1, max: 2 },
      { id: 'legendary_shard', chance: 0.6, min: 1, max: 2 },
      { id: 'quest_boss_key', chance: 0.8, min: 1, max: 2 },
      { id: 'celestial_essence', chance: 0.5, min: 1, max: 2 }
    ]
  }
];
const ITEM_NAMES = {
  titan_heart: 'Serce Tytana', astral_essence: 'Astralna esencja', boss_core: 'Rdzeń bossa',
  ancient_sigil: 'Prastara pieczęć', star_gem: 'Gwiezdny klejnot', world_bar: 'Sztaba Drzewa Świata',
  celestial_essence: 'Esencja niebios', quest_boss_key: 'Klucz Cytadeli', quest_titan_seal: 'Pieczęć Tytana',
  quest_eternal_relic: 'Relikwia Wieczności', hydra_venom: 'Jad hydry', legendary_shard: 'Odłamek legendy',
  titan_alloy: 'Stop Tytanów'
};
const EVENT_TEMPLATES = [
  { id: 'ev_xp', type: 'xp', name: 'Podwójne doświadczenie', nameEn: 'Double Experience', xpMult: 2, lootMult: 1, goldMult: 1, speedMult: 1, farmMult: 1, active: false, endsAt: 0 },
  { id: 'ev_loot', type: 'loot', name: 'Gwiezdny deszcz', nameEn: 'Star Shower', xpMult: 1, lootMult: 2, goldMult: 1, speedMult: 1, farmMult: 1, active: false, endsAt: 0 },
  { id: 'ev_gold', type: 'gold', name: 'Złota gorączka', nameEn: 'Gold Rush', xpMult: 1.25, lootMult: 1, goldMult: 2, speedMult: 1, farmMult: 1, active: false, endsAt: 0 },
  { id: 'ev_speed', type: 'speed', name: 'Przyspieszenie czasu', nameEn: 'Time Warp', xpMult: 1, lootMult: 1, goldMult: 1, speedMult: 1.25, farmMult: 1.2, active: false, endsAt: 0 },
  { id: 'ev_titan', type: 'titan', name: 'Przebudzenie Tytanów', nameEn: 'Awakening of Titans', xpMult: 1.5, lootMult: 1.5, goldMult: 1.5, speedMult: 1, farmMult: 1, active: false, endsAt: 0 }
];
const PAYMENT_METHODS = ['card', 'blik', 'transfer', 'paypal'];
const PAYMENT_CURRENCIES = ['PLN', 'EUR', 'USD', 'GBP'];
const DEFAULT_PAYMENT = {
  enabled: true,
  mode: 'simulated',
  provider: 'demo',
  merchantId: '',
  gatewayUrl: '',
  currency: 'PLN',
  instructions: 'Płatność demonstracyjna — kryształy są dodawane od razu po zakupie.',
  instructionsEn: 'Demo payment — crystals are added immediately after purchase.',
  methods: { card: true, blik: true, transfer: true, paypal: true },
  packs: {
    pack_small: { enabled: true, price: 9.99, crystals: 100 },
    pack_medium: { enabled: true, price: 49.99, crystals: 550 },
    pack_large: { enabled: true, price: 99.99, crystals: 1200 },
    pack_epic: { enabled: true, price: 199.99, crystals: 2500 }
  },
  goods: {
    premium_xp_1h: 90, premium_xp_4h: 240, premium_loot_2h: 120, premium_gold_2h: 100,
    premium_speed_2h: 100, premium_chest: 180, premium_title_patron: 300
  }
};
const DEFAULT_SETTINGS = {
  maintenance: false, maintenanceMsg: '', maintenanceMsgEn: '',
  registrationOpen: true,
  globalXpMult: 1, globalLootMult: 1, globalGoldMult: 1, globalSpeedMult: 1,
  chatEnabled: true, maxChatLen: 240,
  announcement: '', announcementEn: '', announcementUntil: 0,
  titanEventMult: 1,
  payment: null
};

/* ---------------- persistence ---------------- */
function loadDb() {
  let db = null;
  try { db = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch (err) { db = null; }
  if (!db || typeof db !== 'object') db = {};
  db.users = Array.isArray(db.users) ? db.users : [];
  db.sessions = db.sessions && typeof db.sessions === 'object' ? db.sessions : {};
  db.guilds = Array.isArray(db.guilds) ? db.guilds : [];
  db.messages = Array.isArray(db.messages) ? db.messages : [];
  db.events = Array.isArray(db.events) && db.events.length ? db.events : EVENT_TEMPLATES.map(e => Object.assign({}, e, { createdAt: Date.now() }));
  db.settings = Object.assign({}, DEFAULT_SETTINGS, db.settings || {});
  db.settings.payment = normalizePayment(db.settings.payment);
  db.bans = db.bans && typeof db.bans === 'object' ? db.bans : {};
  db.bans.ips = Array.isArray(db.bans.ips) ? db.bans.ips : [];
  db.titans = Array.isArray(db.titans) && db.titans.length ? db.titans : initTitans();
  db.logs = Array.isArray(db.logs) ? db.logs : [];
  db.purchases = Array.isArray(db.purchases) ? db.purchases : [];
  db.paymentOrders = Array.isArray(db.paymentOrders) ? db.paymentOrders : [];
  db.users.forEach(u => {
    if (typeof u.saveRev !== 'number' || !isFinite(u.saveRev)) u.saveRev = 1;
    if (String(u.name || '').toLowerCase() === 'kuba') u.admin = true;
    u.avatar = normalizeAvatar(u.avatar || (u.save && u.save.avatar));
    if (u.save && typeof u.save === 'object') u.save.avatar = u.avatar;
  });
  return db;
}
function initTitans() {
  const now = Date.now();
  return TITAN_DEFS.map(def => ({
    id: def.id, key: def.id, hp: def.maxHp, maxHp: def.maxHp, status: 'active',
    spawnedAt: now, respawnAt: 0, killedAt: 0, killedBy: '', participants: {}, lastHits: {}, rewardLog: []
  }));
}
let db = loadDb();
let saveTimer = null;
function persist() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      const tmp = DATA_FILE + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(db));
      fs.renameSync(tmp, DATA_FILE);
    } catch (err) { console.error('persist error:', err.message); }
  }, 150);
}
function persistNow() {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  try {
    const tmp = DATA_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(db));
    fs.renameSync(tmp, DATA_FILE);
  } catch (err) { console.error('persist error:', err.message); }
}

/* ---------------- helpers ---------------- */
const nowMs = () => Date.now();
const rid = (prefix) => prefix + '_' + crypto.randomBytes(8).toString('hex');
function hashPassword(password, salt) {
  salt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 32).toString('hex');
  return { salt, hash };
}
function verifyPassword(password, user) {
  if (!user || !user.pass) return false;
  const h = hashPassword(password, user.pass.salt).hash;
  const a = Buffer.from(h, 'hex'), b = Buffer.from(user.pass.hash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function clientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || (req.socket && req.socket.remoteAddress) || 'unknown';
}
function isIpBanned(ip) {
  const b = db.bans.ips.find(x => x.ip === ip);
  if (!b) return null;
  if (b.until && b.until < nowMs()) { db.bans.ips = db.bans.ips.filter(x => x !== b); return null; }
  return b;
}
const AVATAR_IDS = ['wanderer', 'ranger', 'knight', 'mage', 'rogue', 'merchant', 'frost', 'ember', 'royal', 'shadow'];
const AVATAR_DEFAULT = 'wanderer';
function normalizeAvatar(v) {
  const id = String(v == null ? '' : v).trim();
  return AVATAR_IDS.includes(id) ? id : AVATAR_DEFAULT;
}
function userAvatar(u) {
  if (!u) return AVATAR_DEFAULT;
  return normalizeAvatar(u.avatar || (u.save && u.save.avatar));
}
function publicUser(u) {
  return {
    id: u.id, name: u.name, avatar: userAvatar(u), createdAt: u.createdAt, lastSeen: u.lastSeen,
    blocked: !!u.blocked, crystals: u.crystals || 0, lang: u.lang || 'pl',
    guildId: u.guildId || null, admin: !!u.admin
  };
}
function totalLevelOf(save) {
  if (!save || !save.lvl) return 1;
  return Object.values(save.lvl).reduce((s, v) => s + (Number(v) || 0), 0);
}
function cleanText(s, max) {
  return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 240);
}
function normalizePayment(raw) {
  const d = DEFAULT_PAYMENT;
  raw = raw && typeof raw === 'object' ? raw : {};
  const money = (v, fallback) => {
    const n = Number(v);
    return isFinite(n) ? Math.max(0.01, Math.min(99999, Math.round(n * 100) / 100)) : fallback;
  };
  const whole = (v, fallback, min, max) => {
    const n = Math.floor(Number(v));
    return isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
  };
  const gateway = String(raw.gatewayUrl == null ? '' : raw.gatewayUrl).trim();
  const p = {
    enabled: raw.enabled !== false,
    mode: raw.mode === 'external' ? 'external' : 'simulated',
    provider: cleanText(raw.provider == null ? d.provider : raw.provider, 40) || 'demo',
    merchantId: cleanText(raw.merchantId || '', 120),
    gatewayUrl: /^https?:\/\/[^\s]+$/i.test(gateway) ? gateway.slice(0, 400) : '',
    currency: PAYMENT_CURRENCIES.includes(raw.currency) ? raw.currency : d.currency,
    instructions: cleanText(raw.instructions == null ? d.instructions : raw.instructions, 300),
    instructionsEn: cleanText(raw.instructionsEn == null ? d.instructionsEn : raw.instructionsEn, 300),
    methods: {}, packs: {}, goods: {}
  };
  for (const m of PAYMENT_METHODS) p.methods[m] = raw.methods && typeof raw.methods === 'object' ? raw.methods[m] !== false : d.methods[m];
  for (const id of Object.keys(PREMIUM_PACKS)) {
    const r = raw.packs && raw.packs[id] && typeof raw.packs[id] === 'object' ? raw.packs[id] : {};
    const def = d.packs[id];
    p.packs[id] = {
      enabled: r.enabled !== false,
      price: money(r.price, def.price),
      crystals: whole(r.crystals, def.crystals, 1, 1000000)
    };
  }
  for (const id of Object.keys(PREMIUM_GOODS)) {
    const def = d.goods[id];
    p.goods[id] = whole(raw.goods ? raw.goods[id] : def, def, 1, 1000000);
  }
  return p;
}
function paymentConfig() {
  db.settings.payment = normalizePayment(db.settings.payment);
  return db.settings.payment;
}
function paymentPacks() {
  const p = paymentConfig();
  return Object.keys(PREMIUM_PACKS).filter(id => p.packs[id].enabled).map(id => Object.assign({}, PREMIUM_PACKS[id], {
    price: p.packs[id].price, crystals: p.packs[id].crystals, currency: p.currency
  }));
}
function paymentGoods() {
  const p = paymentConfig();
  return Object.keys(PREMIUM_GOODS).map(id => ({ id, crystals: p.goods[id] }));
}
function paymentPublic() {
  const p = paymentConfig();
  return {
    enabled: p.enabled, mode: p.mode, provider: p.provider, currency: p.currency,
    instructions: p.instructions, instructionsEn: p.instructionsEn,
    methods: PAYMENT_METHODS.filter(m => p.methods[m]), packs: paymentPacks(), goods: paymentGoods()
  };
}
function paymentUrlFor(order, user) {
  const base = paymentConfig().gatewayUrl;
  if (!base) return '';
  const vars = {
    order: order.id, pack: order.packId, price: order.price.toFixed(2), currency: order.currency,
    user: user.name, userId: user.id
  };
  if (/\{(order|pack|price|currency|user|userId)\}/.test(base)) {
    return base.replace(/\{(order|pack|price|currency|user|userId)\}/g, (_, k) => encodeURIComponent(String(vars[k])));
  }
  const q = Object.keys(vars).map(k => encodeURIComponent(k) + '=' + encodeURIComponent(String(vars[k]))).join('&');
  return base + (base.includes('?') ? '&' : '?') + q;
}
function publicOrder(o) {
  return {
    id: o.id, packId: o.packId, crystals: o.crystals, price: o.price, currency: o.currency, method: o.method,
    status: o.status, provider: o.provider || '', createdAt: o.createdAt, paidAt: o.paidAt || 0, cancelledAt: o.cancelledAt || 0
  };
}
function paymentStats() {
  const paid = db.purchases.filter(p => p.status !== 'refunded' && p.status !== 'cancelled');
  const byMethod = {};
  let revenue = 0;
  for (const p of paid) {
    revenue += Number(p.price) || 0;
    byMethod[p.method || 'other'] = (byMethod[p.method || 'other'] || 0) + 1;
  }
  return {
    purchases: paid.length, pending: db.paymentOrders.filter(o => o.status === 'pending').length,
    refunded: db.purchases.filter(p => p.status === 'refunded').length,
    revenue: Math.round(revenue * 100) / 100, byMethod, currency: paymentConfig().currency, simulated: paid.filter(p => p.simulated).length
  };
}
function logAdmin(actor, action, detail) {
  db.logs.unshift({ id: rid('log'), at: nowMs(), actor: actor ? actor.name : 'system', action, detail: detail || '' });
  if (db.logs.length > 400) db.logs.length = 400;
  persist();
}
function findUser(id) { return db.users.find(u => u.id === id); }
function findUserByName(name) {
  const l = String(name || '').trim().toLowerCase();
  return db.users.find(u => u.name.toLowerCase() === l);
}
function authUser(req) {
  let token = '';
  const h = req.headers['authorization'] || '';
  if (h.startsWith('Bearer ')) token = h.slice(7).trim();
  if (!token && req.query && req.query.token) token = String(req.query.token);
  if (!token) return { error: 'BRAK_TOKENU', status: 401 };
  const s = db.sessions[token];
  if (!s || s.expiresAt < nowMs()) { if (s) delete db.sessions[token]; return { error: 'SESJA_WYGASLA', status: 401 }; }
  const u = findUser(s.userId);
  if (!u) return { error: 'BRAK_KONTA', status: 401 };
  const ip = clientIp(req);
  const ban = isIpBanned(ip);
  if (ban) return { error: 'IP_BLOKADA', status: 403, reason: ban.reason || '' };
  if (u.blocked) return { error: 'KONTO_ZABLOKOWANE', status: 403, reason: u.blockReason || '' };
  if (db.settings.maintenance && !u.admin) return { error: 'PRZERWA_TECHNICZNA', status: 503, reason: db.settings.maintenanceMsg || '' };
  s.lastSeen = nowMs();
  u.lastSeen = nowMs();
  if (u.lastIp !== ip) { u.lastIp = ip; if (!u.ips.includes(ip)) u.ips.push(ip); }
  return { user: u, token, ip };
}
function requireAdmin(req) {
  const a = authUser(req);
  if (a.error) return a;
  if (!a.user.admin) return { error: 'BRAK_UPRAWNIEN', status: 403 };
  return a;
}
function send(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' });
  res.end(body);
}
function readBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    let size = 0;
    req.on('data', chunk => {
      size += chunk.length;
      if (size > 2 * 1024 * 1024) { req.destroy(); return; }
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (err) { resolve(null); }
    });
    req.on('error', () => resolve(null));
  });
}
function bumpSave(u) {
  u.saveRev = (Number(u.saveRev) || 1) + 1;
  return u.saveRev;
}
function applyDeltaSave(u, fn) {
  const save = u.save && typeof u.save === 'object' ? u.save : {};
  save.inv = save.inv && typeof save.inv === 'object' ? save.inv : {};
  save.seen = save.seen && typeof save.seen === 'object' ? save.seen : {};
  save.counters = save.counters && typeof save.counters === 'object' ? save.counters : {};
  save.counters.obtained = save.counters.obtained && typeof save.counters.obtained === 'object' ? save.counters.obtained : {};
  fn(save);
  u.save = save;
  u.lastSeen = nowMs();
  bumpSave(u);
  return save;
}
function addItemToSave(save, id, n) {
  if (!n || n <= 0) return;
  save.inv[id] = Math.floor((Number(save.inv[id]) || 0) + n);
  save.seen[id] = true;
  save.counters.obtained[id] = (Number(save.counters.obtained[id]) || 0) + Math.floor(n);
}
function pushAnnouncement(text, textEn, minutes) {
  db.settings.announcement = cleanText(text, 200);
  db.settings.announcementEn = cleanText(textEn, 200);
  db.settings.announcementUntil = minutes > 0 ? nowMs() + minutes * 60000 : 0;
}

/* ---------------- world, titans, events ---------------- */
function refreshTitans() {
  const now = nowMs();
  for (const def of TITAN_DEFS) {
    let t = db.titans.find(x => x.id === def.id);
    if (!t) { t = { id: def.id, key: def.id, hp: def.maxHp, maxHp: def.maxHp, status: 'active', spawnedAt: now, respawnAt: 0, killedAt: 0, killedBy: '', participants: {}, lastHits: {}, rewardLog: [] }; db.titans.push(t); }
    if (t.status === 'dead' && t.respawnAt && t.respawnAt <= now) {
      t.status = 'active'; t.hp = t.maxHp; t.spawnedAt = now; t.respawnAt = 0; t.participants = {}; t.lastHits = {}; t.killedBy = '';
    }
  }
  persist();
}
function activeEvents() {
  const now = nowMs();
  let changed = false;
  for (const ev of db.events) {
    if (ev.active && ev.endsAt && ev.endsAt <= now) { ev.active = false; changed = true; }
  }
  if (changed) persist();
  return db.events.filter(e => e.active && (!e.endsAt || e.endsAt > now));
}
function worldMods() {
  const s = db.settings;
  const mods = {
    xpMult: Number(s.globalXpMult) || 1, lootMult: Number(s.globalLootMult) || 1,
    goldMult: Number(s.globalGoldMult) || 1, speedMult: Number(s.globalSpeedMult) || 1,
    farmMult: 1, titanMult: Number(s.titanEventMult) || 1
  };
  for (const ev of activeEvents()) {
    mods.xpMult *= Number(ev.xpMult) || 1;
    mods.lootMult *= Number(ev.lootMult) || 1;
    mods.goldMult *= Number(ev.goldMult) || 1;
    mods.speedMult *= Number(ev.speedMult) || 1;
    mods.farmMult *= Number(ev.farmMult) || 1;
    if (ev.type === 'titan') mods.titanMult *= 1.25;
  }
  ['xpMult', 'lootMult', 'goldMult', 'speedMult', 'farmMult', 'titanMult'].forEach(k => { mods[k] = Math.round(mods[k] * 1000) / 1000; });
  return mods;
}
function worldPayload(u) {
  refreshTitans();
  const online = db.users.filter(x => x.lastSeen && nowMs() - x.lastSeen < ONLINE_MS).length;
  const evs = activeEvents().map(e => ({ id: e.id, type: e.type, name: e.name, nameEn: e.nameEn, xpMult: e.xpMult, lootMult: e.lootMult, goldMult: e.goldMult, speedMult: e.speedMult, farmMult: e.farmMult, endsAt: e.endsAt }));
  const ann = db.settings.announcement && (!db.settings.announcementUntil || db.settings.announcementUntil > nowMs())
    ? { text: db.settings.announcement, textEn: db.settings.announcementEn } : null;
  const pay = paymentPublic();
  return {
    now: nowMs(), online, events: evs, mods: worldMods(), announcement: ann,
    maintenance: !!db.settings.maintenance && !(u && u.admin),
    maintenanceMsg: db.settings.maintenanceMsg, maintenanceMsgEn: db.settings.maintenanceMsgEn,
    registrationOpen: !!db.settings.registrationOpen, chatEnabled: !!db.settings.chatEnabled,
    guilds: db.guilds.length, players: db.users.length,
    premiumPacks: pay.packs, premiumGoods: pay.goods,
    payments: {
      enabled: pay.enabled, mode: pay.mode, provider: pay.provider, currency: pay.currency,
      instructions: pay.instructions, instructionsEn: pay.instructionsEn, methods: pay.methods,
      gatewayConfigured: !!paymentConfig().gatewayUrl
    },
    titanDefs: TITAN_DEFS.map(d => ({ id: d.id, name: d.name, nameEn: d.nameEn, level: d.level, maxHp: d.maxHp, xp: d.xp, gold: d.gold, crystals: d.crystals, respawnSec: d.respawnSec, sprite: d.sprite, tint: d.tint, loot: d.loot })),
    auth: u ? { id: u.id, admin: !!u.admin } : null
  };
}
function titanPayload(u) {
  refreshTitans();
  const now = nowMs();
  return TITAN_DEFS.map(def => {
    const t = db.titans.find(x => x.id === def.id) || {};
    const parts = Object.entries(t.participants || {}).map(([uid, dmg]) => {
      const usr = findUser(uid);
      return { id: uid, name: usr ? usr.name : '?', avatar: usr ? userAvatar(usr) : AVATAR_DEFAULT, damage: Math.round(dmg) };
    }).sort((a, b) => b.damage - a.damage);
    return {
      id: def.id, name: def.name, nameEn: def.nameEn, level: def.level, maxHp: t.maxHp || def.maxHp, hp: Math.max(0, Math.round(t.hp == null ? def.maxHp : t.hp)),
      status: t.status || 'active', respawnAt: t.respawnAt || 0, respawnIn: t.respawnAt > now ? Math.ceil((t.respawnAt - now) / 1000) : 0,
      spawnedAt: t.spawnedAt || 0, killedBy: t.killedBy || '', killedAt: t.killedAt || 0,
      xp: def.xp, gold: def.gold, crystals: def.crystals, respawnSec: def.respawnSec,
      sprite: def.sprite, tint: def.tint, loot: def.loot,
      participants: parts.slice(0, 12), participantCount: parts.length,
      myDamage: u ? Math.round((t.participants || {})[u.id] || 0) : 0,
      myRank: u ? parts.findIndex(p => p.id === u.id) + 1 : 0,
      rewardLog: (t.rewardLog || []).slice(0, 5)
    };
  });
}
function rollLoot(table) {
  const out = {};
  for (const l of table || []) {
    if (Math.random() > l.chance) continue;
    const n = Math.floor(l.min + Math.random() * (l.max - l.min + 1));
    if (n > 0) out[l.id] = (out[l.id] || 0) + n;
  }
  return out;
}
function grantTitanReward(u, def, t, dmg, totalDmg, mods) {
  const share = totalDmg > 0 ? dmg / totalDmg : 0;
  const rank = Object.entries(t.participants).sort((a, b) => b[1] - a[1]).findIndex(x => x[0] === u.id) + 1;
  const rankBonus = rank === 1 ? 1.5 : rank === 2 ? 1.25 : rank === 3 ? 1.1 : 1;
  const splitShare = rank === 1 ? 0.5 : 0.25;
  const scale = Math.max(0.35, Math.min(1.5, splitShare + share * (1 - splitShare))) * Math.min(2, mods.titanMult || 1) * rankBonus;
  const gold = Math.round(def.gold * scale * (mods.goldMult || 1));
  const xp = Math.round(def.xp * scale * (mods.xpMult || 1));
  const crystals = Math.max(1, Math.round(def.crystals * (0.5 + share)));
  const loot = {};
  for (const l of def.loot) {
    const chance = Math.min(1, l.chance * (0.75 + share) * (mods.lootMult || 1));
    if (Math.random() > chance) continue;
    const base = Math.floor(l.min + Math.random() * (l.max - l.min + 1));
    const n = Math.max(1, Math.round(base * Math.max(0.6, Math.min(1.6, scale))));
    loot[l.id] = (loot[l.id] || 0) + n;
  }
  const reward = { titanId: def.id, titanName: def.name, rank, share: Math.round(share * 1000) / 10, gold, xp, crystals, items: loot };
  applyDeltaSave(u, (save) => {
    save.gold = Math.max(0, Math.round((Number(save.gold) || 0) + gold));
    save.stats = save.stats && typeof save.stats === 'object' ? save.stats : {};
    save.stats.goldTotal = (Number(save.stats.goldTotal) || 0) + gold;
    const cl = Number(save.lvl && save.lvl.combat) || 1;
    save.lvl = save.lvl || {}; save.xp = save.xp || {};
    save.xp.combat = Math.max(0, Math.floor((Number(save.xp.combat) || 0) + xp));
    let lv = cl;
    while (lv < 300) {
      const need = Math.round(24 * Math.pow(lv, 1.6));
      if (save.xp.combat < need) break;
      save.xp.combat -= need; lv++;
    }
    if (lv >= 300) save.xp.combat = Math.min(save.xp.combat, Math.round(24 * Math.pow(300, 1.6)) - 1);
    save.lvl.combat = lv;
    save.stats.xpTotal = (Number(save.stats.xpTotal) || 0) + xp;
    save.counters.kills = (Number(save.counters.kills) || 0) + 1;
    save.counters.enemyKills = save.counters.enemyKills && typeof save.counters.enemyKills === 'object' ? save.counters.enemyKills : {};
    save.counters.enemyKills[def.id] = (Number(save.counters.enemyKills[def.id]) || 0) + 1;
    for (const [id, n] of Object.entries(loot)) addItemToSave(save, id, n);
    save.crystals = Math.max(0, Math.floor((Number(save.crystals) || 0) + crystals));
  });
  u.crystals = Math.max(0, Math.floor((Number(u.crystals) || 0) + crystals));
  if (u.save) u.save.crystals = u.crystals;
  return reward;
}

/* ---------------- API handlers ---------------- */
const api = {};

api['POST /api/register'] = async (req, res, body) => {
  const ip = clientIp(req);
  const ban = isIpBanned(ip);
  if (ban) return send(res, 403, { error: 'IP_BLOKADA', reason: ban.reason || '' });
  const name = cleanText(body.name, 18);
  const password = String(body.password == null ? '' : body.password);
  if (name.length < 3 || name.length > 18 || !/^[\p{L}\p{N}_ .-]+$/u.test(name)) return send(res, 400, { error: 'NIEPRAWIDLOWY_NICK' });
  if (password.length < 4 || password.length > 100) return send(res, 400, { error: 'NIEPRAWIDLOWE_HASLO' });
  if (findUserByName(name)) return send(res, 409, { error: 'NICK_ZAJETY' });
  if (!db.settings.registrationOpen) return send(res, 403, { error: 'REJESTRACJA_ZAMKNIETA' });
  const u = {
    id: rid('u'), name, pass: hashPassword(password), createdAt: nowMs(), lastSeen: nowMs(),
    lastIp: ip, ips: [ip], blocked: false, blockReason: '', mutedUntil: 0,
    crystals: 0, lang: body.lang === 'en' ? 'en' : 'pl', guildId: null,
    avatar: normalizeAvatar((body.save && body.save.avatar) || body.avatar),
    admin: name.toLowerCase() === 'kuba', save: (body.save && typeof body.save === 'object' && JSON.stringify(body.save).length < 600000) ? body.save : null,
    purchases: [], saveRev: 1
  };
  if (u.save && typeof u.save === 'object') {
    u.save.crystals = 0;
    if (!u.save.name || typeof u.save.name !== 'string') u.save.name = name;
    u.avatar = normalizeAvatar(u.save.avatar || u.avatar);
    u.save.avatar = u.avatar;
  }
  db.users.push(u);
  const token = crypto.randomBytes(24).toString('hex');
  db.sessions[token] = { userId: u.id, createdAt: nowMs(), expiresAt: nowMs() + SESSION_TTL, lastSeen: nowMs() };
  persist();
  send(res, 200, { ok: true, token, user: publicUser(u), save: u.save, rev: u.saveRev, admin: !!u.admin });
};

api['POST /api/login'] = async (req, res, body) => {
  const ip = clientIp(req);
  const ban = isIpBanned(ip);
  if (ban) return send(res, 403, { error: 'IP_BLOKADA', reason: ban.reason || '' });
  const name = cleanText(body.name, 18);
  const user = findUserByName(name);
  if (!user || !verifyPassword(String(body.password == null ? '' : body.password), user)) return send(res, 401, { error: 'BLEDNE_DANE' });
  if (user.blocked) return send(res, 403, { error: 'KONTO_ZABLOKOWANE', reason: user.blockReason || '' });
  if (db.settings.maintenance && !user.admin) return send(res, 503, { error: 'PRZERWA_TECHNICZNA', reason: db.settings.maintenanceMsg || '' });
  user.lastSeen = nowMs();
  if (user.lastIp !== ip) { user.lastIp = ip; if (!user.ips.includes(ip)) user.ips.push(ip); }
  if (body.lang === 'en' || body.lang === 'pl') user.lang = body.lang;
  const token = crypto.randomBytes(24).toString('hex');
  db.sessions[token] = { userId: user.id, createdAt: nowMs(), expiresAt: nowMs() + SESSION_TTL, lastSeen: nowMs() };
  persist();
  send(res, 200, { ok: true, token, user: publicUser(user), save: user.save || null, rev: user.saveRev || 1, admin: !!user.admin });
};

api['POST /api/logout'] = async (req, res) => {
  const h = req.headers['authorization'] || '';
  const token = h.startsWith('Bearer ') ? h.slice(7).trim() : '';
  if (token && db.sessions[token]) { delete db.sessions[token]; persist(); }
  send(res, 200, { ok: true });
};

api['GET /api/me'] = async (req, res) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  const guild = u.guildId ? db.guilds.find(g => g.id === u.guildId) : null;
  const saveOut = u.save && typeof u.save === 'object' ? Object.assign({}, u.save, { avatar: userAvatar(u) }) : null;
  send(res, 200, {
    ok: true, user: publicUser(u), admin: !!u.admin, save: saveOut, rev: u.saveRev || 1, crystals: u.crystals || 0,
    guild: guild ? { id: guild.id, name: guild.name, tag: guild.tag, members: guild.members.length } : null,
    mutedUntil: u.mutedUntil || 0, world: worldPayload(u)
  });
};

api['PUT /api/save'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  const save = body && body.save;
  if (!save || typeof save !== 'object') return send(res, 400, { error: 'BRAK_ZAPISU' });
  let raw;
  try { raw = JSON.stringify(save); } catch (err) { return send(res, 400, { error: 'BLEDNY_ZAPIS' }); }
  if (raw.length > 800000) return send(res, 413, { error: 'ZAPIS_ZBYT_DUZY' });
  const currentRev = Number(u.saveRev) || 1;
  if (body && body.expectedRev != null && Number(body.expectedRev) !== currentRev && u.save) {
    return send(res, 409, { error: 'KONFLIKT_ZAPISU', save: u.save, rev: currentRev, crystals: u.crystals || 0 });
  }
  save.lastSeen = nowMs();
  /* Premium currency is authoritative on the server. Client-sent balances are never trusted. */
  save.crystals = Math.max(0, Math.floor(Number(u.crystals) || 0));
  const avatar = normalizeAvatar(save.avatar != null ? save.avatar : (body && body.avatar != null ? body.avatar : userAvatar(u)));
  save.avatar = avatar;
  u.avatar = avatar;
  u.save = save;
  u.lastSeen = nowMs();
  bumpSave(u);
  persist();
  send(res, 200, { ok: true, crystals: u.crystals || 0, rev: u.saveRev, savedAt: nowMs() });
};

api['POST /api/lang'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error });
  a.user.lang = body.lang === 'en' ? 'en' : 'pl';
  persist();
  send(res, 200, { ok: true, lang: a.user.lang });
};

api['GET /api/world'] = async (req, res) => {
  let u = null;
  const h = req.headers['authorization'] || '';
  if (h.startsWith('Bearer ')) {
    const s = db.sessions[h.slice(7).trim()];
    if (s) u = findUser(s.userId) || null;
  }
  send(res, 200, worldPayload(u));
};

api['POST /api/premium/buy'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const cfg = paymentConfig();
  if (!cfg.enabled) return send(res, 403, { error: 'PLATNOSCI_WYLACZONE' });
  const base = PREMIUM_PACKS[body.packId];
  const pp = base ? cfg.packs[base.id] : null;
  if (!base || !pp || !pp.enabled) return send(res, 400, { error: 'BRAK_PAKIETU' });
  const method = String(body.method || '').toLowerCase();
  if (!PAYMENT_METHODS.includes(method) || !cfg.methods[method]) return send(res, 400, { error: 'METODA_NIEDOSTEPNA' });
  const pack = { id: base.id, crystals: pp.crystals, price: pp.price, currency: cfg.currency };
  const u = a.user;
  if (cfg.mode === 'external') {
    const order = {
      id: rid('ord'), userId: u.id, userName: u.name, packId: pack.id, packName: base.name, crystals: pack.crystals,
      price: pack.price, currency: pack.currency, method, provider: cfg.provider, status: 'pending',
      createdAt: nowMs(), paidAt: 0, cancelledAt: 0
    };
    db.paymentOrders.unshift(order);
    if (db.paymentOrders.length > 1000) db.paymentOrders.length = 1000;
    persist();
    return send(res, 200, {
      ok: true, pending: true, order: publicOrder(order), paymentUrl: paymentUrlFor(order, u),
      instructions: cfg.instructions, instructionsEn: cfg.instructionsEn, crystals: u.crystals || 0
    });
  }
  u.crystals = Math.max(0, Math.floor((Number(u.crystals) || 0) + pack.crystals));
  u.purchases = Array.isArray(u.purchases) ? u.purchases : [];
  const record = { id: rid('pay'), packId: pack.id, crystals: pack.crystals, price: pack.price, currency: pack.currency, method, at: nowMs(), simulated: true, status: 'paid' };
  u.purchases.unshift(record);
  if (u.purchases.length > 50) u.purchases.length = 50;
  db.purchases.unshift({ userId: u.id, userName: u.name, ...record });
  if (db.purchases.length > 500) db.purchases.length = 500;
  if (u.save && typeof u.save === 'object') { u.save.crystals = u.crystals; bumpSave(u); }
  persist();
  send(res, 200, { ok: true, pending: false, crystals: u.crystals, purchase: record, rev: u.saveRev || 1 });
};

api['GET /api/premium/orders'] = async (req, res) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const orders = db.paymentOrders.filter(o => o.userId === a.user.id).slice(0, 20).map(o => Object.assign(publicOrder(o), {
    paymentUrl: o.status === 'pending' ? paymentUrlFor(o, a.user) : ''
  }));
  send(res, 200, { ok: true, orders });
};

api['POST /api/premium/orders/:id/cancel'] = async (req, res) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const order = db.paymentOrders.find(o => o.id === req.params.id && o.userId === a.user.id);
  if (!order) return send(res, 404, { error: 'BRAK_ZAMOWIENIA' });
  if (order.status !== 'pending') return send(res, 400, { error: 'ORDER_NIEOCZEKUJACY' });
  order.status = 'cancelled'; order.cancelledAt = nowMs(); order.cancelledBy = a.user.name;
  persistNow();
  send(res, 200, { ok: true, order: publicOrder(order) });
};

api['POST /api/premium/spend'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const base = PREMIUM_GOODS[body.itemId];
  if (!base) return send(res, 400, { error: 'BRAK_TOWARU' });
  const good = { id: base.id, crystals: paymentConfig().goods[base.id] };
  const u = a.user;
  if ((u.crystals || 0) < good.crystals) return send(res, 400, { error: 'BRAK_KRYSTALOW', crystals: u.crystals || 0 });
  u.crystals -= good.crystals;
  const save = applyDeltaSave(u, (s) => {
    addItemToSave(s, good.id, 1);
    s.crystals = u.crystals;
  });
  persist();
  send(res, 200, { ok: true, crystals: u.crystals, save, rev: u.saveRev });
};

api['POST /api/premium/open-chest'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  if (!u.save || !u.save.inv || (Number(u.save.inv.premium_chest) || 0) < 1) return send(res, 400, { error: 'BRAK_SKRZYNI' });
  const totalW = CHEST_LOOT.reduce((s, l) => s + l.weight, 0);
  const loot = {};
  const rolls = 2;
  for (let i = 0; i < rolls; i++) {
    let r = Math.random() * totalW, pick = CHEST_LOOT[0];
    for (const l of CHEST_LOOT) { r -= l.weight; if (r <= 0) { pick = l; break; } }
    const n = Math.floor(pick.min + Math.random() * (pick.max - pick.min + 1));
    loot[pick.id] = (loot[pick.id] || 0) + n;
  }
  const save = applyDeltaSave(u, (s) => {
    s.inv.premium_chest = (Number(s.inv.premium_chest) || 0) - 1;
    if (s.inv.premium_chest <= 0) delete s.inv.premium_chest;
    for (const [id, n] of Object.entries(loot)) addItemToSave(s, id, n);
    s.crystals = u.crystals || 0;
  });
  persist();
  send(res, 200, { ok: true, loot, save, crystals: u.crystals || 0, rev: u.saveRev });
};

/* ---------------- guilds ---------------- */
function guildPublic(g) {
  const leader = findUser(g.leaderId);
  const members = g.members.map(id => findUser(id)).filter(Boolean).map(u => ({
    id: u.id, name: u.name, avatar: userAvatar(u), totalLevel: totalLevelOf(u.save), online: nowMs() - (u.lastSeen || 0) < ONLINE_MS, leader: u.id === g.leaderId
  })).sort((a, b) => b.totalLevel - a.totalLevel);
  return { id: g.id, name: g.name, tag: g.tag, desc: g.desc || '', leaderId: g.leaderId, leaderName: leader ? leader.name : '?', leaderAvatar: leader ? userAvatar(leader) : AVATAR_DEFAULT, members, memberCount: members.length, createdAt: g.createdAt };
}
api['GET /api/guilds'] = async (req, res) => {
  let u = null;
  try { const a = authUser(req); if (!a.error) u = a.user; } catch (err) { /* ignore */ }
  send(res, 200, {
    ok: true, guilds: db.guilds.map(guildPublic).sort((a, b) => b.memberCount - a.memberCount),
    myGuild: u && u.guildId ? (db.guilds.find(g => g.id === u.guildId) ? guildPublic(db.guilds.find(g => g.id === u.guildId)) : null) : null
  });
};
api['POST /api/guild/create'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  if (u.guildId) return send(res, 400, { error: 'JEST_W_GILDII' });
  const name = cleanText(body.name, 24), tag = cleanText(body.tag, 5).toUpperCase(), desc = cleanText(body.desc, 120);
  if (name.length < 3) return send(res, 400, { error: 'ZLA_NAZWA' });
  if (!/^[A-Z0-9]{2,5}$/.test(tag)) return send(res, 400, { error: 'ZLY_TAG' });
  if (db.guilds.some(g => g.name.toLowerCase() === name.toLowerCase() || g.tag === tag)) return send(res, 409, { error: 'GILDIA_ISTNIEJE' });
  const g = { id: rid('g'), name, tag, desc, leaderId: u.id, members: [u.id], createdAt: nowMs() };
  db.guilds.push(g); u.guildId = g.id;
  persist();
  send(res, 200, { ok: true, guild: guildPublic(g) });
};
api['POST /api/guild/join'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  if (u.guildId) return send(res, 400, { error: 'JEST_W_GILDII' });
  const g = db.guilds.find(x => x.id === body.guildId);
  if (!g) return send(res, 404, { error: 'BRAK_GILDII' });
  if (g.members.length >= 30) return send(res, 400, { error: 'GILDIA_PELNA' });
  g.members.push(u.id); u.guildId = g.id;
  persist();
  send(res, 200, { ok: true, guild: guildPublic(g) });
};
api['POST /api/guild/leave'] = async (req, res) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  if (!u.guildId) return send(res, 400, { error: 'BRAK_GILDII' });
  const g = db.guilds.find(x => x.id === u.guildId);
  if (g) {
    g.members = g.members.filter(id => id !== u.id);
    if (!g.members.length) db.guilds = db.guilds.filter(x => x.id !== g.id);
    else if (g.leaderId === u.id) g.leaderId = g.members[0];
  }
  u.guildId = null;
  persist();
  send(res, 200, { ok: true });
};
api['POST /api/guild/update'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  const g = db.guilds.find(x => x.id === u.guildId);
  if (!g) return send(res, 404, { error: 'BRAK_GILDII' });
  if (g.leaderId !== u.id) return send(res, 403, { error: 'BRAK_UPRAWNIEN' });
  if (body.desc != null) g.desc = cleanText(body.desc, 120);
  if (body.name != null) {
    const nm = cleanText(body.name, 24);
    if (nm.length >= 3) g.name = nm;
  }
  persist();
  send(res, 200, { ok: true, guild: guildPublic(g) });
};
api['POST /api/guild/kick'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  const g = db.guilds.find(x => x.id === u.guildId);
  if (!g) return send(res, 404, { error: 'BRAK_GILDII' });
  if (g.leaderId !== u.id) return send(res, 403, { error: 'BRAK_UPRAWNIEN' });
  const target = findUser(body.userId);
  if (!target || !g.members.includes(target.id) || target.id === u.id) return send(res, 400, { error: 'ZLY_CZLONEK' });
  g.members = g.members.filter(id => id !== target.id); target.guildId = null;
  persist();
  send(res, 200, { ok: true, guild: guildPublic(g) });
};

/* ---------------- chat ---------------- */
api['GET /api/chat'] = async (req, res) => {
  let u = null;
  try { const a = authUser(req); if (!a.error) u = a.user; } catch (err) { /* ignore */ }
  const channel = req.query.channel === 'guild' ? 'guild' : 'world';
  let msgs;
  if (channel === 'guild') {
    if (!u || !u.guildId) return send(res, 200, { ok: true, channel, messages: [], guildId: null });
    msgs = db.messages.filter(m => m.channel === 'guild' && m.guildId === u.guildId);
  } else msgs = db.messages.filter(m => m.channel === 'world');
  const since = Number(req.query.since) || 0;
  if (since) msgs = msgs.filter(m => m.at > since);
  const out = msgs.slice(-60).filter(m => !m.deleted).map(m => Object.assign({}, m, { avatar: userAvatar(findUser(m.userId)) }));
  send(res, 200, { ok: true, channel, messages: out, guildId: u ? u.guildId : null, chatEnabled: !!db.settings.chatEnabled });
};
api['POST /api/chat'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  if (!db.settings.chatEnabled) return send(res, 403, { error: 'CZAT_WYLACZONY' });
  if (u.mutedUntil && u.mutedUntil > nowMs()) return send(res, 403, { error: 'WYCISZONY', mutedUntil: u.mutedUntil });
  const channel = body.channel === 'guild' ? 'guild' : 'world';
  if (channel === 'guild' && !u.guildId) return send(res, 400, { error: 'BRAK_GILDII' });
  const text = cleanText(body.text, Math.min(400, Number(db.settings.maxChatLen) || 240));
  if (!text) return send(res, 400, { error: 'PUSTA_WIADOMOSC' });
  const last = db.messages.filter(m => m.userId === u.id).slice(-1)[0];
  if (last && nowMs() - last.at < 600) return send(res, 429, { error: 'ZBYT_SZYBKO' });
  const msg = { id: rid('m'), channel, guildId: channel === 'guild' ? u.guildId : null, userId: u.id, name: u.name, avatar: userAvatar(u), text, at: nowMs(), deleted: false };
  db.messages.push(msg);
  if (db.messages.length > 600) db.messages = db.messages.slice(-500);
  if (!u.mutedUntil || u.mutedUntil < nowMs()) u.mutedUntil = 0;
  const isFirst = !u.chatCount; u.chatCount = (u.chatCount || 0) + 1;
  if (isFirst) { /* welcome */ }
  persist();
  send(res, 200, { ok: true, message: msg });
};

/* ---------------- titans ---------------- */
api['GET /api/titans'] = async (req, res) => {
  let u = null;
  const h = req.headers['authorization'] || '';
  if (h.startsWith('Bearer ')) {
    const s = db.sessions[h.slice(7).trim()];
    if (s) u = findUser(s.userId) || null;
  }
  send(res, 200, { ok: true, titans: titanPayload(u), now: nowMs() });
};
api['POST /api/titans/attack'] = async (req, res, body) => {
  const a = authUser(req);
  if (a.error) return send(res, a.status || 401, { error: a.error, reason: a.reason || '' });
  const u = a.user;
  refreshTitans();
  const def = TITAN_DEFS.find(d => d.id === body.titanId);
  if (!def) return send(res, 404, { error: 'BRAK_TYTANA' });
  const t = db.titans.find(x => x.id === def.id);
  if (!t || t.status !== 'active') return send(res, 409, { error: 'TYTAN_MARTWY', respawnIn: t && t.respawnAt ? Math.max(0, Math.ceil((t.respawnAt - nowMs()) / 1000)) : 0 });
  const save = u.save || {};
  const lvl = Math.min(300, Math.max(1, Number(save.lvl && save.lvl.combat) || 1));
  if (lvl < 100) return send(res, 403, { error: 'ZA_NISKI_POZIOM', level: lvl });
  const lastAt = t.lastHits[u.id] || 0;
  if (nowMs() - lastAt < 700) return send(res, 429, { error: 'ZBYT_SZYBKO' });
  const eq = save.equipped || {};
  const inv = save.inv || {};
  let gearAtk = 0;
  for (const slot of ['weapon', 'armor', 'trinket']) {
    const id = eq[slot];
    if (id && (Number(inv[id]) || 0) > 0) {
      const atkTable = {
        rusty_sword: 2, wood_club: 4, copper_sword: 8, iron_sword: 14, silver_sword: 21, silver_ring: 3,
        runic_amulet: 6, mithril_sword: 32, obsidian_sword: 70, obsidian_ring: 14, adamant_sword: 125,
        frost_sword: 205, frost_pendant: 65, ember_sword: 330, ember_heart: 120,
        starmetal_sword: 500, starmetal_amulet: 210, void_blade: 740, void_ring: 340,
        celestial_sword: 1040, celestial_amulet: 520, world_sword: 1400, world_sigil: 720,
        titan_slayer: 1900, titan_amulet: 950, eternal_edge: 2500, eternal_ring: 1150
      };
      gearAtk += atkTable[id] || 0;
    }
  }
  const maxHit = Math.round((6 + (lvl - 1) * 2 + gearAtk) * 1.15 + 250);
  let dmg = Math.round(Number(body.damage) || 0);
  if (!isFinite(dmg) || dmg < 1) dmg = 1;
  dmg = Math.min(dmg, maxHit);
  t.lastHits[u.id] = nowMs();
  t.participants[u.id] = (Number(t.participants[u.id]) || 0) + dmg;
  t.hp = Math.max(0, t.hp - dmg);
  const mods = worldMods();
  let killed = false, rewards = [];
  if (t.hp <= 0 && t.status === 'active') {
    killed = true; t.status = 'dead'; t.killedAt = nowMs(); t.respawnAt = nowMs() + def.respawnSec * 1000;
    const totalDmg = Object.values(t.participants).reduce((s, v) => s + v, 0) || 1;
    const entries = Object.entries(t.participants).map(([uid, d]) => ({ uid, d })).sort((a, b) => b.d - a.d);
    for (const e of entries) {
      const usr = findUser(e.uid);
      if (!usr || usr.blocked) continue;
      const reward = grantTitanReward(usr, def, t, e.d, totalDmg, mods);
      t.killedBy = usr.name;
      rewards.push({ userId: usr.id, name: usr.name, ...reward });
    }
    t.rewardLog = rewards.slice().sort((a, b) => b.gold - a.gold).slice(0, 5).map(r => ({ name: r.name, damage: Math.round(t.participants[r.userId] || 0), gold: r.gold, items: r.items }));
    const myReward = rewards.find(r => r.userId === u.id) || null;
    persist();
    return send(res, 200, { ok: true, damage: dmg, hp: 0, maxHp: t.maxHp, killed: true, reward: myReward, rev: u.saveRev, crystals: u.crystals || 0, save: u.save || null, allRewards: rewards.map(r => ({ name: r.name, gold: r.gold, xp: r.xp, crystals: r.crystals, rank: r.rank, items: r.items })), respawnIn: def.respawnSec });
  }
  persist();
  send(res, 200, { ok: true, damage: dmg, hp: t.hp, maxHp: t.maxHp, killed: false, reward: null });
};

/* ---------------- leaderboard ---------------- */
api['GET /api/leaderboard'] = async (req, res) => {
  refreshTitans();
  const rows = db.users.filter(u => !u.blocked).map(u => {
    const save = u.save || {};
    return {
      id: u.id, name: u.name, avatar: userAvatar(u), totalLevel: totalLevelOf(save), combat: Number(save.lvl && save.lvl.combat) || 1,
      gold: Number(save.gold) || 0, quests: save.quests && Array.isArray(save.quests.done) ? save.quests.done.length : 0,
      guild: (() => { const g = db.guilds.find(x => x.id === u.guildId); return g ? g.tag : ''; })(),
      titanDamage: db.titans.reduce((s, t) => s + (Number(t.participants && t.participants[u.id]) || 0), 0)
    };
  });
  const byLevel = rows.slice().sort((a, b) => b.totalLevel - a.totalLevel || b.gold - a.gold).slice(0, 50);
  const byGold = rows.slice().sort((a, b) => b.gold - a.gold).slice(0, 50);
  const byTitan = rows.slice().sort((a, b) => b.titanDamage - a.titanDamage).slice(0, 50);
  send(res, 200, { ok: true, byLevel, byGold, byTitan, online: db.users.filter(x => nowMs() - (x.lastSeen || 0) < ONLINE_MS).length });
};

/* ---------------- admin ---------------- */
api['GET /api/admin/overview'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error, reason: a.reason || '' });
  refreshTitans();
  const now = nowMs();
  const online = db.users.filter(u => !u.blocked && now - (u.lastSeen || 0) < ONLINE_MS);
  const pstats = paymentStats();
  send(res, 200, {
    ok: true, now, settings: db.settings, events: db.events,
    stats: {
      users: db.users.length, online: online.length, blocked: db.users.filter(u => u.blocked).length,
      guilds: db.guilds.length, messages: db.messages.filter(m => !m.deleted).length,
      activeEvents: activeEvents().length, ipBans: db.bans.ips.length,
      titansAlive: db.titans.filter(t => t.status === 'active').length, purchases: pstats.purchases,
      revenue: pstats.revenue, pendingPayments: pstats.pending, refundedPayments: pstats.refunded,
      paymentMode: paymentConfig().mode, paymentCurrency: paymentConfig().currency,
      crystalsInCirculation: db.users.reduce((s, u) => s + (Number(u.crystals) || 0), 0)
    },
    online: online.map(u => ({ id: u.id, name: u.name, lastSeen: u.lastSeen, ip: u.lastIp || '' })),
    logs: db.logs.slice(0, 40), titans: titanPayload(a.user), eventsActive: activeEvents()
  });
};

api['GET /api/admin/users'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error, reason: a.reason || '' });
  const q = String(req.query.q || '').trim().toLowerCase();
  const rows = db.users.map(u => {
    const save = u.save || {};
    const guild = db.guilds.find(g => g.id === u.guildId);
    return {
      id: u.id, name: u.name, avatar: userAvatar(u), createdAt: u.createdAt, lastSeen: u.lastSeen, lastIp: u.lastIp || '',
      ips: u.ips || [], blocked: !!u.blocked, blockReason: u.blockReason || '', mutedUntil: u.mutedUntil || 0,
      crystals: u.crystals || 0, lang: u.lang || 'pl', guild: guild ? guild.name : '', role: u.admin ? 'admin' : 'player',
      totalLevel: totalLevelOf(save), combat: Number(save.lvl && save.lvl.combat) || 1, gold: Number(save.gold) || 0,
      quests: save.quests && Array.isArray(save.quests.done) ? save.quests.done.length : 0,
      online: nowMs() - (u.lastSeen || 0) < ONLINE_MS, hasSave: !!u.save, purchases: (u.purchases || []).length,
      ipBanned: (u.ips || []).some(ip => db.bans.ips.some(b => b.ip === ip))
    };
  }).filter(u => !q || u.name.toLowerCase().includes(q) || (u.lastIp || '').includes(q) || (u.guild || '').toLowerCase().includes(q));
  send(res, 200, { ok: true, users: rows, total: rows.length, ips: db.bans.ips });
};

api['POST /api/admin/users/:id/block'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error, reason: a.reason || '' });
  const target = findUser(req.params.id);
  if (!target) return send(res, 404, { error: 'BRAK_UZYTKOWNIKA' });
  if (target.id === a.user.id) return send(res, 400, { error: 'NIE_SIEBIE' });
  target.blocked = !!body.blocked;
  target.blockReason = target.blocked ? cleanText(body.reason || 'Zablokowane przez administratora', 160) : '';
  if (target.blocked) {
    for (const [tok, s] of Object.entries(db.sessions)) if (s.userId === target.id) delete db.sessions[tok];
  }
  logAdmin(a.user, target.blocked ? 'block' : 'unblock', `${target.name} (${target.lastIp || '?'}) ${target.blockReason}`);
  persistNow();
  send(res, 200, { ok: true, user: { id: target.id, name: target.name, blocked: target.blocked, blockReason: target.blockReason } });
};

api['POST /api/admin/users/:id/mute'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error, reason: a.reason || '' });
  const target = findUser(req.params.id);
  if (!target) return send(res, 404, { error: 'BRAK_UZYTKOWNIKA' });
  const minutes = Math.max(0, Math.min(60 * 24 * 30, Number(body.minutes) || 0));
  target.mutedUntil = minutes > 0 ? nowMs() + minutes * 60000 : 0;
  logAdmin(a.user, minutes > 0 ? 'mute' : 'unmute', `${target.name} (${minutes} min)`);
  persistNow();
  send(res, 200, { ok: true, mutedUntil: target.mutedUntil });
};

api['POST /api/admin/users/:id/grant'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error, reason: a.reason || '' });
  const target = findUser(req.params.id);
  if (!target) return send(res, 404, { error: 'BRAK_UZYTKOWNIKA' });
  const crystals = Math.max(-1000000, Math.min(1000000, Math.floor(Number(body.crystals) || 0)));
  const gold = Math.max(-1000000000, Math.min(1000000000, Math.floor(Number(body.gold) || 0)));
  const items = body.items && typeof body.items === 'object' ? body.items : {};
  if (crystals) {
    target.crystals = Math.max(0, (Number(target.crystals) || 0) + crystals);
    if (target.save) target.save.crystals = target.crystals;
  }
  if (target.save && typeof target.save === 'object') {
    applyDeltaSave(target, save => {
      if (gold) { save.gold = Math.max(0, Math.round((Number(save.gold) || 0) + gold)); }
      for (const [id, n] of Object.entries(items)) {
        const q = Math.max(0, Math.min(9999, Math.floor(Number(n) || 0)));
        if (q > 0) addItemToSave(save, id, q);
      }
    });
  }
  if (!target.save && crystals) bumpSave(target);
  logAdmin(a.user, 'grant', `${target.name}: crystals ${crystals}, gold ${gold}, items ${JSON.stringify(items)}`);
  persistNow();
  send(res, 200, { ok: true, crystals: target.crystals || 0, rev: target.saveRev || 1 });
};

api['POST /api/admin/users/:id/kick'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const target = findUser(req.params.id);
  if (!target) return send(res, 404, { error: 'BRAK_UZYTKOWNIKA' });
  let n = 0;
  for (const [tok, s] of Object.entries(db.sessions)) if (s.userId === target.id) { delete db.sessions[tok]; n++; }
  logAdmin(a.user, 'kick', `${target.name} (${n} sesji)`);
  persistNow();
  send(res, 200, { ok: true, removed: n });
};

api['POST /api/admin/users/:id/password'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const target = findUser(req.params.id);
  if (!target) return send(res, 404, { error: 'BRAK_UZYTKOWNIKA' });
  const password = String(body.password == null ? '' : body.password);
  if (password.length < 4) return send(res, 400, { error: 'NIEPRAWIDLOWE_HASLO' });
  target.pass = hashPassword(password);
  logAdmin(a.user, 'password', `${target.name}`);
  persistNow();
  send(res, 200, { ok: true });
};

api['POST /api/admin/users/:id/admin'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const target = findUser(req.params.id);
  if (!target) return send(res, 404, { error: 'BRAK_UZYTKOWNIKA' });
  const makeAdmin = !!body.admin;
  if (target.id === a.user.id && !makeAdmin) return send(res, 400, { error: 'NIE_SIEBIE' });
  target.admin = makeAdmin;
  logAdmin(a.user, makeAdmin ? 'grant-admin' : 'revoke-admin', target.name);
  persistNow();
  send(res, 200, { ok: true, admin: !!target.admin });
};

api['POST /api/admin/ips/block'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const ip = cleanText(body.ip, 64);
  if (!ip) return send(res, 400, { error: 'BRAK_IP' });
  if (!db.bans.ips.some(b => b.ip === ip)) db.bans.ips.push({ ip, reason: cleanText(body.reason || 'Blokada IP', 160), at: nowMs(), until: Number(body.minutes) > 0 ? nowMs() + Number(body.minutes) * 60000 : 0 });
  for (const [tok, s] of Object.entries(db.sessions)) { const u = findUser(s.userId); if (u && u.lastIp === ip) delete db.sessions[tok]; }
  logAdmin(a.user, 'ip-block', ip);
  persistNow();
  send(res, 200, { ok: true, ips: db.bans.ips });
};
api['POST /api/admin/ips/unblock'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const ip = cleanText(body.ip, 64);
  db.bans.ips = db.bans.ips.filter(b => b.ip !== ip);
  logAdmin(a.user, 'ip-unblock', ip);
  persistNow();
  send(res, 200, { ok: true, ips: db.bans.ips });
};

api['POST /api/admin/events'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const b = body.event || body;
  let ev;
  if (b.id) ev = db.events.find(e => e.id === b.id);
  if (!ev) {
    ev = { id: rid('ev'), createdAt: nowMs(), type: b.type || 'custom', active: false, xpMult: 1, lootMult: 1, goldMult: 1, speedMult: 1, farmMult: 1, endsAt: 0 };
    db.events.push(ev);
  }
  if (b.name != null) ev.name = cleanText(b.name, 60) || ev.name || 'Event';
  if (b.nameEn != null) ev.nameEn = cleanText(b.nameEn, 60);
  if (b.type != null) ev.type = cleanText(b.type, 24) || 'custom';
  ['xpMult', 'lootMult', 'goldMult', 'speedMult', 'farmMult'].forEach(k => {
    if (b[k] != null) ev[k] = Math.max(0.1, Math.min(20, Number(b[k]) || 1));
  });
  if (b.endsAt != null) ev.endsAt = Math.max(0, Number(b.endsAt) || 0);
  if (b.active != null) ev.active = !!b.active;
  if (b.id && !ev.name) ev.name = 'Event';
  logAdmin(a.user, 'event-save', `${ev.name} active=${ev.active} xp=${ev.xpMult} loot=${ev.lootMult}`);
  persistNow();
  send(res, 200, { ok: true, event: ev, events: db.events });
};
api['POST /api/admin/events/:id/toggle'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const ev = db.events.find(e => e.id === req.params.id);
  if (!ev) return send(res, 404, { error: 'BRAK_EVENTU' });
  ev.active = body.active != null ? !!body.active : !ev.active;
  if (ev.active) {
    const hours = Number(body.hours);
    ev.endsAt = hours > 0 ? nowMs() + hours * 3600000 : 0;
  } else ev.endsAt = 0;
  logAdmin(a.user, ev.active ? 'event-on' : 'event-off', ev.name);
  persistNow();
  send(res, 200, { ok: true, event: ev, events: db.events });
};
api['POST /api/admin/events/:id/delete'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const ev = db.events.find(e => e.id === req.params.id);
  if (!ev) return send(res, 404, { error: 'BRAK_EVENTU' });
  db.events = db.events.filter(e => e.id !== req.params.id);
  logAdmin(a.user, 'event-delete', ev.name);
  persistNow();
  send(res, 200, { ok: true, events: db.events });
};

api['POST /api/admin/settings'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const s = db.settings, b = body.settings || body;
  if (b.maintenance != null) s.maintenance = !!b.maintenance;
  if (b.maintenanceMsg != null) s.maintenanceMsg = cleanText(b.maintenanceMsg, 240);
  if (b.maintenanceMsgEn != null) s.maintenanceMsgEn = cleanText(b.maintenanceMsgEn, 240);
  if (b.registrationOpen != null) s.registrationOpen = !!b.registrationOpen;
  ['globalXpMult', 'globalLootMult', 'globalGoldMult', 'globalSpeedMult', 'titanEventMult'].forEach(k => {
    if (b[k] != null) s[k] = Math.max(0.1, Math.min(20, Number(b[k]) || 1));
  });
  if (b.chatEnabled != null) s.chatEnabled = !!b.chatEnabled;
  if (b.maxChatLen != null) s.maxChatLen = Math.max(40, Math.min(400, Math.floor(Number(b.maxChatLen) || 240)));
  if (b.announcement != null) {
    s.announcement = cleanText(b.announcement, 200);
    if (b.announcementEn != null) s.announcementEn = cleanText(b.announcementEn, 200);
    s.announcementUntil = Number(b.announcementMinutes) > 0 ? nowMs() + Number(b.announcementMinutes) * 60000 : 0;
  }
  logAdmin(a.user, 'settings', JSON.stringify(b).slice(0, 200));
  persistNow();
  send(res, 200, { ok: true, settings: s });
};

api['GET /api/admin/chats'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  send(res, 200, { ok: true, messages: db.messages.slice(-120).reverse(), users: db.users.map(u => ({ id: u.id, name: u.name, mutedUntil: u.mutedUntil || 0 })) });
};
api['POST /api/admin/messages/:id/delete'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const m = db.messages.find(x => x.id === req.params.id);
  if (!m) return send(res, 404, { error: 'BRAK_WIADOMOSCI' });
  m.deleted = true;
  logAdmin(a.user, 'chat-delete', `${m.name}: ${m.text.slice(0, 60)}`);
  persistNow();
  send(res, 200, { ok: true });
};
api['POST /api/admin/chat/clear'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const channel = body.channel === 'guild' ? 'guild' : body.channel === 'all' ? 'all' : 'world';
  let n = 0;
  db.messages.forEach(m => { if ((channel === 'all' || m.channel === channel) && !m.deleted) { m.deleted = true; n++; } });
  logAdmin(a.user, 'chat-clear', `${channel} (${n})`);
  persistNow();
  send(res, 200, { ok: true, cleared: n });
};

api['GET /api/admin/guilds'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  send(res, 200, { ok: true, guilds: db.guilds.map(guildPublic) });
};
api['POST /api/admin/guilds/:id/delete'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const g = db.guilds.find(x => x.id === req.params.id);
  if (!g) return send(res, 404, { error: 'BRAK_GILDII' });
  g.members.forEach(id => { const u = findUser(id); if (u) u.guildId = null; });
  db.guilds = db.guilds.filter(x => x.id !== g.id);
  logAdmin(a.user, 'guild-delete', g.name);
  persistNow();
  send(res, 200, { ok: true });
};

api['POST /api/admin/titans/:id/reset'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  refreshTitans();
  const def = TITAN_DEFS.find(d => d.id === req.params.id);
  const t = db.titans.find(x => x.id === req.params.id);
  if (!def || !t) return send(res, 404, { error: 'BRAK_TYTANA' });
  t.status = 'active'; t.hp = t.maxHp; t.maxHp = def.maxHp; t.spawnedAt = nowMs(); t.respawnAt = 0; t.participants = {}; t.lastHits = {}; t.killedBy = ''; t.rewardLog = [];
  if (body && body.hpPercent) t.hp = Math.max(1, Math.round(def.maxHp * Math.max(0.05, Math.min(1, Number(body.hpPercent) / 100))));
  logAdmin(a.user, 'titan-reset', def.name);
  persistNow();
  send(res, 200, { ok: true, titans: titanPayload(a.user) });
};

api['POST /api/admin/users/:id/reset-save'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const target = findUser(req.params.id);
  if (!target) return send(res, 404, { error: 'BRAK_UZYTKOWNIKA' });
  if (target.id === a.user.id) return send(res, 400, { error: 'NIE_SIEBIE' });
  target.save = null;
  target.saveRev = (Number(target.saveRev) || 1) + 1;
  logAdmin(a.user, 'reset-save', target.name);
  persistNow();
  send(res, 200, { ok: true, rev: target.saveRev });
};
api['POST /api/admin/users/:id/delete'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const target = findUser(req.params.id);
  if (!target) return send(res, 404, { error: 'BRAK_UZYTKOWNIKA' });
  if (target.id === a.user.id) return send(res, 400, { error: 'NIE_SIEBIE' });
  for (const [tok, s] of Object.entries(db.sessions)) if (s.userId === target.id) delete db.sessions[tok];
  db.users = db.users.filter(u => u.id !== target.id);
  db.guilds.forEach(g => { g.members = g.members.filter(id => id !== target.id); if (g.leaderId === target.id) g.leaderId = g.members[0] || ''; });
  db.guilds = db.guilds.filter(g => g.members.length);
  logAdmin(a.user, 'delete-user', `${target.name}`);
  persistNow();
  send(res, 200, { ok: true });
};

api['GET /api/admin/payments'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const cfg = paymentConfig();
  send(res, 200, {
    ok: true, config: cfg, stats: paymentStats(),
    orders: db.paymentOrders.slice(0, 100), purchases: db.purchases.slice(0, 100),
    methods: PAYMENT_METHODS, currencies: PAYMENT_CURRENCIES
  });
};

api['POST /api/admin/payments'] = async (req, res, body) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const cur = paymentConfig();
  const inc = body && (body.payments || body.config) ? (body.payments || body.config) : (body || {});
  const mergeMap = (a1, b1) => Object.assign({}, a1, b1 && typeof b1 === 'object' ? b1 : {});
  const merged = Object.assign({}, cur, inc, {
    methods: mergeMap(cur.methods, inc.methods),
    packs: mergeMap(cur.packs, inc.packs),
    goods: mergeMap(cur.goods, inc.goods)
  });
  db.settings.payment = normalizePayment(merged);
  const cfg = db.settings.payment;
  const activeMethods = PAYMENT_METHODS.filter(m => cfg.methods[m]).join(',') || 'none';
  logAdmin(a.user, 'payments', `${cfg.enabled ? 'on' : 'off'} mode=${cfg.mode} provider=${cfg.provider} ${cfg.currency} methods=${activeMethods}`);
  persistNow();
  send(res, 200, { ok: true, config: cfg, stats: paymentStats() });
};

api['POST /api/admin/payments/orders/:id/confirm'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const order = db.paymentOrders.find(o => o.id === req.params.id);
  if (!order) return send(res, 404, { error: 'BRAK_ZAMOWIENIA' });
  if (order.status !== 'pending') return send(res, 400, { error: 'ORDER_NIEOCZEKUJACY' });
  const u = findUser(order.userId);
  if (!u) return send(res, 404, { error: 'BRAK_UZYTKOWNIKA' });
  u.crystals = Math.max(0, Math.floor((Number(u.crystals) || 0) + (Number(order.crystals) || 0)));
  const record = {
    id: order.id, packId: order.packId, crystals: order.crystals, price: order.price, currency: order.currency,
    method: order.method, at: nowMs(), simulated: false, status: 'paid', orderId: order.id, confirmedBy: a.user.name
  };
  u.purchases = Array.isArray(u.purchases) ? u.purchases : [];
  u.purchases.unshift(record);
  if (u.purchases.length > 50) u.purchases.length = 50;
  db.purchases.unshift({ userId: u.id, userName: u.name, ...record });
  if (db.purchases.length > 500) db.purchases.length = 500;
  if (u.save && typeof u.save === 'object') { u.save.crystals = u.crystals; bumpSave(u); }
  order.status = 'paid'; order.paidAt = nowMs(); order.confirmedBy = a.user.name;
  logAdmin(a.user, 'payment-confirm', `${order.id} ${u.name} +${order.crystals} kr. (${order.price} ${order.currency})`);
  persistNow();
  send(res, 200, { ok: true, order: publicOrder(order), crystals: u.crystals, stats: paymentStats() });
};

api['POST /api/admin/payments/orders/:id/cancel'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const order = db.paymentOrders.find(o => o.id === req.params.id);
  if (!order) return send(res, 404, { error: 'BRAK_ZAMOWIENIA' });
  if (order.status !== 'pending') return send(res, 400, { error: 'ORDER_NIEOCZEKUJACY' });
  order.status = 'cancelled'; order.cancelledAt = nowMs(); order.cancelledBy = a.user.name;
  logAdmin(a.user, 'payment-cancel', `${order.id} ${order.userName || ''}`);
  persistNow();
  send(res, 200, { ok: true, order: publicOrder(order), stats: paymentStats() });
};

api['POST /api/admin/purchases/:id/refund'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  const rec = db.purchases.find(p => p.id === req.params.id);
  if (!rec) return send(res, 404, { error: 'BRAK_ZAKUPU' });
  if (rec.status === 'refunded') return send(res, 400, { error: 'JUZ_ZWROCONY' });
  const u = findUser(rec.userId);
  if (u) {
    u.crystals = Math.max(0, Math.floor((Number(u.crystals) || 0) - (Number(rec.crystals) || 0)));
    if (Array.isArray(u.purchases)) {
      const up = u.purchases.find(p => p.id === rec.id);
      if (up) { up.status = 'refunded'; up.refundedAt = nowMs(); }
    }
    if (u.save && typeof u.save === 'object') { u.save.crystals = u.crystals; bumpSave(u); }
  }
  rec.status = 'refunded'; rec.refundedAt = nowMs(); rec.refundedBy = a.user.name;
  logAdmin(a.user, 'payment-refund', `${rec.id} ${rec.userName || ''} -${rec.crystals} kr.`);
  persistNow();
  send(res, 200, { ok: true, purchase: rec, stats: paymentStats() });
};

api['POST /api/admin/logs/clear'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  db.logs = [];
  logAdmin(a.user, 'logs-clear', 'Wyczyszczono logi administratora');
  persistNow();
  send(res, 200, { ok: true, logs: db.logs });
};

api['GET /api/admin/logs'] = async (req, res) => {
  const a = requireAdmin(req);
  if (a.error) return send(res, a.status || 403, { error: a.error });
  send(res, 200, { ok: true, logs: db.logs.slice(0, 200), purchases: db.purchases.slice(0, 100), bans: db.bans.ips });
};

/* ---------------- router ---------------- */
function matchRoute(method, pathname) {
  for (const key of Object.keys(api)) {
    const [m, pattern] = key.split(' ');
    if (m !== method) continue;
    const pp = pattern.split('/').filter(Boolean), ap = pathname.split('/').filter(Boolean);
    if (pp.length !== ap.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < pp.length; i++) {
      if (pp[i].startsWith(':')) params[pp[i].slice(1)] = decodeURIComponent(ap[i]);
      else if (pp[i] !== ap[i]) { ok = false; break; }
    }
    if (ok) return { handler: api[key], params };
  }
  return null;
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg',
  '.apk': 'application/vnd.android.package-archive'
};
function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT + path.sep) && file !== ROOT) { res.writeHead(403); res.end('Forbidden'); return; }
  if (file.startsWith(path.join(ROOT, 'server') + path.sep) || file === path.join(ROOT, 'server')) { res.writeHead(403); res.end('Forbidden'); return; }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Nie znaleziono'); return; }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;
    if (req.method === 'OPTIONS') {
      res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS' });
      res.end(); return;
    }
    if (pathname.startsWith('/api/')) {
      req.query = Object.fromEntries(url.searchParams.entries());
      const route = matchRoute(req.method, pathname);
      if (!route) return send(res, 404, { error: 'BRAK_ENDPOINTU' });
      req.params = route.params;
      let body = {};
      if (req.method === 'POST' || req.method === 'PUT' || req.method === 'DELETE') {
        body = await readBody(req);
        if (body === null) return send(res, 400, { error: 'BLEDNY_JSON' });
      }
      const result = await route.handler(req, res, body || {});
      return result;
    }
    serveStatic(req, res, pathname);
  } catch (err) {
    console.error('server error:', err);
    if (!res.headersSent) send(res, 500, { error: 'BLAD_SERWERA' });
    else res.end();
  }
});

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`Pikselowe Krainy server listening on http://${HOST}:${PORT} (data: ${DATA_FILE})`);
  });
}
module.exports = { server, db, TITAN_DEFS, PREMIUM_PACKS, PREMIUM_GOODS };
