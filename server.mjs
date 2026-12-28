// ELDORIA ONLINE — production server: static files + authenticated accounts,
// cloud saves, server-side leaderboard, chat/presence SSE and stream tickets.
// Zero external dependencies: Node >= 20 built-ins only.
import {
  createServer,
} from 'node:http';
import {
  createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual,
} from 'node:crypto';
import {
  existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, watch, writeFileSync,
} from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CLASSES, GEAR, GEAR_SLOTS, MAX_LEVEL, POTIONS, QUEST_ITEMS, RARITY, xpNeeded,
} from './src/data-core.js';
import { MAPS } from './src/data-world.js';
import { QUESTS } from './src/data-quests.js';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = resolve(process.env.ELDORIA_DATA_DIR || join(ROOT, '.eldoria-data'));
const DB_FILE = join(DATA_DIR, 'db.json');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const SESSION_TTL = 30 * 24 * 60 * 60 * 1000;
const TICKET_TTL = 5 * 60 * 1000;
const PRESENCE_TTL = 25 * 1000;
const CHAT_CHANNELS = ['swiat', 'kraina', 'handel', 'gildia'];
const MAX_CHAT_HISTORY = 250;
const RESERVED_ADMIN_NAME = 'kuba';
const IS_PROD_RELOAD = existsSync(join(ROOT, 'index.html'));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

// ── persistence ────────────────────────────────────────────────
function emptyDb() {
  return { version: 1, accounts: {}, sessions: {}, chat: [], seq: { account: 0, chat: 0 } };
}

function loadDb() {
  try {
    const raw = JSON.parse(readFileSync(DB_FILE, 'utf8'));
    if (!raw || typeof raw !== 'object' || !raw.accounts) return emptyDb();
    raw.sessions ||= {};
    raw.chat = Array.isArray(raw.chat) ? raw.chat : [];
    raw.seq ||= { account: 0, chat: 0 };
    return raw;
  } catch {
    return emptyDb();
  }
}

let db = loadDb();

function saveDb() {
  try {
    mkdirSync(DATA_DIR, { recursive: true });
    const tmp = `${DB_FILE}.${process.pid}.tmp`;
    writeFileSync(tmp, JSON.stringify(db));
    renameSync(tmp, DB_FILE);
  } catch (error) {
    console.error('Eldoria DB write failed:', error.message);
  }
}

function pruneSessions() {
  const now = Date.now();
  let changed = false;
  for (const [hash, session] of Object.entries(db.sessions)) {
    if (!session || session.expiresAt <= now) { delete db.sessions[hash]; changed = true; }
  }
  if (changed) saveDb();
}

function publicAccount(account) {
  return {
    id: account.id,
    name: account.name,
    createdAt: account.createdAt,
    lastSeenAt: account.lastSeenAt || account.createdAt,
    meta: account.meta || null,
    hasSave: !!account.save,
  };
}

// ── validation helpers ─────────────────────────────────────────
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const num = (v, fallback = 0) => (Number.isFinite(Number(v)) ? Number(v) : fallback);
const intIn = (v, a, b, fallback = 0) => clamp(Math.floor(num(v, fallback)), a, b);
const cleanStr = (v, max = 80) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max);
const NAME_RE = /^[\p{L}\p{N} _.-]{3,14}$/u;
const nameKey = (name) => cleanStr(name, 40).toLocaleLowerCase('pl-PL');

function validName(name) {
  return NAME_RE.test(name) && !/^\s|\s$/.test(name) && !/ {2,}/.test(name);
}

function hashPassword(password, saltHex) {
  return scryptSync(password, Buffer.from(saltHex, 'hex'), 64).toString('hex');
}

function makeSession(accountId) {
  const token = randomBytes(32).toString('hex');
  const hash = createHash('sha256').update(token).digest('hex');
  db.sessions[hash] = { accountId, createdAt: Date.now(), expiresAt: Date.now() + SESSION_TTL };
  return token;
}

function sessionAccount(req) {
  const header = String(req.headers.authorization || '');
  const match = header.match(/^Bearer\s+([a-f0-9]{64})$/i);
  if (!match) return null;
  const hash = createHash('sha256').update(match[1]).digest('hex');
  const session = db.sessions[hash];
  if (!session) return null;
  if (session.expiresAt <= Date.now()) { delete db.sessions[hash]; saveDb(); return null; }
  const account = db.accounts[session.accountId];
  if (!account) return null;
  account.lastSeenAt = Date.now();
  return { account, tokenHash: hash };
}

function sanitizeGearStats(baseId, rawStats) {
  const tmpl = GEAR[baseId];
  const req = Math.max(1, tmpl.req || 1);
  const caps = {
    atk: 25 + req * 6.5,
    def: 20 + req * 5.5,
    hp: 70 + req * 55,
    mana: 70 + req * 55,
    crit: 0.12,
  };
  const out = {};
  const src = rawStats && typeof rawStats === 'object' ? rawStats : tmpl.stats;
  for (const k of ['atk', 'def', 'hp', 'mana', 'crit']) {
    if (!(k in src)) continue;
    let v = num(src[k], 0);
    if (!Number.isFinite(v) || v < 0) v = 0;
    v = clamp(v, 0, caps[k]);
    out[k] = k === 'crit' ? Math.round(v * 1000) / 1000 : Math.round(v * 10) / 10;
  }
  if (!Object.keys(out).length) for (const [k, v] of Object.entries(tmpl.stats)) out[k] = v;
  return out;
}

function sanitizeSave(raw, account) {
  if (!raw || typeof raw !== 'object' || raw.v !== 2 || !raw.player || typeof raw.player !== 'object') {
    throw httpError(400, 'Nieprawidłowy format zapisu (wymagane v2).');
  }
  const p = raw.player;
  const cls = CLASSES[p.cls] ? p.cls : null;
  if (!cls) throw httpError(400, 'Nieprawidłowa klasa postaci.');
  const owned = [];
  const seenUid = new Set();
  if (Array.isArray(p.owned)) {
    for (const item of p.owned.slice(0, 120)) {
      if (!item || typeof item !== 'object') continue;
      const baseId = cleanStr(item.baseId || item.id, 40);
      if (!GEAR[baseId]) continue;
      let uid = cleanStr(item.uid, 90);
      if (!uid || seenUid.has(uid)) uid = `${baseId}-${randomBytes(5).toString('hex')}`;
      while (seenUid.has(uid)) uid = `${baseId}-${randomBytes(5).toString('hex')}`;
      seenUid.add(uid);
      owned.push({ uid, baseId, stats: sanitizeGearStats(baseId, item.stats) });
    }
  }
  const gear = {};
  const rawGear = p.gear && typeof p.gear === 'object' ? p.gear : {};
  for (const slot of GEAR_SLOTS) {
    const raw = rawGear[slot];
    let uid = null;
    if (typeof raw === 'string' && owned.some(it => it.uid === raw)) uid = raw;
    else if (raw && typeof raw === 'object') {
      // Tolerate inline gear objects in legacy payloads.
      const inst = owned.find(it => it.uid === raw.uid) || owned.find(it => it.baseId === (raw.baseId || raw.id));
      if (inst) uid = inst.uid;
    }
    gear[slot] = uid;
  }
  const potions = {};
  for (const id of Object.keys(POTIONS)) {
    if (p.potions && typeof p.potions === 'object') potions[id] = intIn(p.potions[id], 0, 999, 0);
  }
  const questItems = {};
  for (const id of Object.keys(QUEST_ITEMS)) {
    if (p.questItems && typeof p.questItems === 'object') questItems[id] = intIn(p.questItems[id], 0, 9999, 0);
  }
  const quests = {};
  if (p.quests && typeof p.quests === 'object') {
    for (const qid of Object.keys(QUESTS)) {
      const st = p.quests[qid];
      if (!st || typeof st !== 'object') continue;
      const def = QUESTS[qid];
      const prog = {};
      if (st.prog && typeof st.prog === 'object') {
        const maxProg = {};
        for (const o of def.objectives) {
          if (o.type === 'kill') maxProg[o.mob] = Math.max(maxProg[o.mob] || 0, o.count);
          if (o.type === 'visit') maxProg['visit_' + o.map] = 1;
        }
        for (const [k, v] of Object.entries(st.prog)) {
          if (!(k in maxProg)) continue;
          prog[k] = intIn(v, 0, maxProg[k], 0);
        }
      }
      quests[qid] = { status: st.status === 'done' ? 'done' : 'active', prog };
    }
  }
  const visited = {};
  for (const mapId of Object.keys(MAPS)) visited[mapId] = !!(p.visited && p.visited[mapId]);
  const mapId = MAPS[raw.map] ? raw.map : 'meadow';
  const size = MAPS[mapId].size;
  return {
    v: 2,
    savedAt: clamp(Math.floor(num(raw.savedAt, Date.now())), 0, Date.now() + 60_000),
    map: mapId,
    x: clamp(num(raw.x, MAPS[mapId].spawn.x), 0, size[0]),
    y: clamp(num(raw.y, MAPS[mapId].spawn.y), 0, size[1]),
    player: {
      name: account.name,
      cls,
      level: intIn(p.level, 1, MAX_LEVEL, 1),
      xp: Math.max(0, Math.round(num(p.xp, 0))),
      gold: intIn(p.gold, 0, 1_000_000_000, 0),
      hp: clamp(num(p.hp, 100), 0, 100_000),
      mana: clamp(num(p.mana, 30), 0, 100_000),
      gear,
      owned,
      potions,
      questItems,
      quests,
      visited,
      title: cleanStr(p.title, 60),
      kills: intIn(p.kills, 0, 10_000_000, 0),
      deaths: intIn(p.deaths, 0, 10_000_000, 0),
      playTime: Math.max(0, Math.round(num(p.playTime, 0))),
    },
  };
}

function gearPower(stats = {}) {
  return (stats.atk || 0) * 2.2 + (stats.def || 0) * 1.5 + (stats.hp || 0) * 0.18 + (stats.mana || 0) * 0.08 + (stats.crit || 0) * 110;
}

function computeMeta(account) {
  const save = account.save;
  if (!save) return null;
  const p = save.player;
  let xpTotal = p.xp;
  for (let l = 1; l < p.level; l++) xpTotal += xpNeeded(l);
  let gearScore = 0;
  const byUid = new Map(p.owned.map(it => [it.uid, it]));
  for (const slot of GEAR_SLOTS) {
    const inst = byUid.get(p.gear[slot]);
    if (inst) gearScore += gearPower(inst.stats);
  }
  const quests = Object.values(p.quests).filter(q => q.status === 'done').length;
  return {
    name: p.name,
    cls: p.cls,
    level: p.level,
    xp: p.xp,
    xpTotal: Math.round(xpTotal),
    gold: p.gold,
    quests,
    kills: p.kills,
    deaths: p.deaths,
    playTime: p.playTime,
    gearScore: Math.round(gearScore * 10) / 10,
    map: save.map,
    updatedAt: Date.now(),
    eligible: nameKey(p.name) !== RESERVED_ADMIN_NAME,
  };
}

const METRICS = {
  level: { label: 'Poziom', get: m => m.level * 1e9 + m.xpTotal },
  xp: { label: 'Doświadczenie', get: m => m.xpTotal },
  quests: { label: 'Zadania', get: m => m.quests * 1e6 + m.level * 1e3 + m.xp },
  wealth: { label: 'Bogactwo', get: m => m.gold },
  kills: { label: 'Zabójstwa', get: m => m.kills },
};

function leaderboard(metric = 'level', limit = 50) {
  const def = METRICS[metric] || METRICS.level;
  const rows = [];
  for (const account of Object.values(db.accounts)) {
    if (!account.meta || account.meta.eligible === false) continue;
    rows.push({
      id: account.id,
      name: account.name,
      cls: account.meta.cls,
      level: account.meta.level,
      xp: account.meta.xp,
      xpTotal: account.meta.xpTotal,
      gold: account.meta.gold,
      quests: account.meta.quests,
      kills: account.meta.kills,
      deaths: account.meta.deaths,
      playTime: account.meta.playTime,
      gearScore: account.meta.gearScore,
      map: account.meta.map,
      updatedAt: account.meta.updatedAt,
      online: presence.has(account.id),
      value: def.get(account.meta),
    });
  }
  rows.sort((a, b) => b.value - a.value || a.name.localeCompare(b.name, 'pl'));
  const trimmed = rows.slice(0, clamp(Math.floor(limit) || 50, 1, 5000)).map((r, i) => ({ ...r, rank: i + 1 }));
  return { metric, label: def.label, total: rows.length, entries: trimmed };
}

// ── HTTP helpers ───────────────────────────────────────────────
function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function json(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  });
  res.end(body);
}

function readBody(req, maxBytes = 262_144) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', chunk => {
      size += chunk.length;
      if (size > maxBytes) { reject(httpError(413, 'Payload zbyt duży.')); req.destroy(); return; }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) { resolve({}); return; }
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('bad');
        resolve(parsed);
      } catch { reject(httpError(400, 'Nieprawidłowy JSON.')); }
    });
    req.on('error', reject);
  });
}

// Simple in-memory rate limiter keyed by IP and route bucket.
const rateBuckets = new Map();
function rateLimit(req, bucket, limit, windowMs) {
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || 'local';
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  let arr = rateBuckets.get(key);
  if (!arr) { arr = []; rateBuckets.set(key, arr); }
  while (arr.length && arr[0] < now - windowMs) arr.shift();
  if (arr.length >= limit) return false;
  arr.push(now);
  return true;
}
const presence = new Map();
const tickets = new Map();
const sseClients = new Set();
let presenceDirty = false;
let presenceTimer = null;
let leaderboardDirty = false;
let leaderboardTimer = null;

function onlineSnapshot() {
  const now = Date.now();
  prunePresence(now);
  const players = [...presence.values()].map(p => ({
    id: p.accountId, name: p.name, cls: p.cls, level: p.level,
    map: p.map, x: p.x, y: p.y, dir: p.dir, moving: p.moving, hp: p.hp,
  }));
  const byMap = {};
  for (const p of players) byMap[p.map] = (byMap[p.map] || 0) + 1;
  return { online: players.length, byMap, players, at: now };
}

function prunePresence(now = Date.now()) {
  let changed = false;
  for (const [id, p] of presence) {
    if (now - p.at > PRESENCE_TTL) { presence.delete(id); changed = true; }
  }
  return changed;
}

function sseSend(res, event, data) {
  try {
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  } catch { /* client went away */ }
}

function broadcast(event, data) {
  for (const client of sseClients) sseSend(client.res, event, data);
}

function schedulePresenceBroadcast() {
  presenceDirty = true;
  if (presenceTimer) return;
  presenceTimer = setTimeout(() => {
    presenceTimer = null;
    if (!presenceDirty) return;
    presenceDirty = false;
    broadcast('presence', onlineSnapshot());
  }, 450);
}

function scheduleLeaderboardBroadcast() {
  leaderboardDirty = true;
  if (leaderboardTimer) return;
  leaderboardTimer = setTimeout(() => {
    leaderboardTimer = null;
    if (!leaderboardDirty) return;
    leaderboardDirty = false;
    broadcast('leaderboard', { metric: 'level', entries: leaderboard('level', 50).entries });
  }, 1500);
}

function accountByToken(req) {
  const ctx = sessionAccount(req);
  return ctx ? ctx.account : null;
}

function sanitizePresenceBody(body) {
  const map = cleanStr(body.map, 20);
  const x = num(body.x, NaN), y = num(body.y, NaN);
  if (!MAPS[map] || !Number.isFinite(x) || !Number.isFinite(y)) return null;
  return {
    map,
    x: clamp(Math.round(x * 10) / 10, 0, 5000),
    y: clamp(Math.round(y * 10) / 10, 0, 5000),
    dir: num(body.dir, 1) < 0 ? -1 : 1,
    moving: !!body.moving,
    cls: CLASSES[body.cls] ? body.cls : 'warrior',
    level: intIn(body.level, 1, MAX_LEVEL, 1),
    hp: clamp(num(body.hp, 1), 0, 100_000),
  };
}

// ── API router ─────────────────────────────────────────────────
async function handleApi(req, res, url) {
  const path = url.pathname;
  const method = req.method || 'GET';

  if (method === 'GET' && path === '/api/health') {
    json(res, 200, { ok: true, service: 'eldoria', accounts: Object.keys(db.accounts).length, online: onlineSnapshot().online, time: Date.now() });
    return;
  }

  if (method === 'POST' && path === '/api/auth/register') {
    if (!rateLimit(req, 'register', 12, 60_000)) throw httpError(429, 'Zbyt wiele prób rejestracji. Spróbuj chwilę później.');
    const body = await readBody(req, 16_384);
    const name = cleanStr(body.name, 14);
    const password = String(body.password || '');
    if (!validName(name)) throw httpError(400, 'Imię musi mieć 3–14 znaków (litery, cyfry, spacja, _ . -).');
    if (password.length < 6) throw httpError(400, 'Hasło musi mieć co najmniej 6 znaków.');
    if (password.length > 128) throw httpError(400, 'Hasło jest za długie.');
    const key = nameKey(name);
    if (Object.values(db.accounts).some(a => a.nameKey === key)) throw httpError(409, 'Ta nazwa bohatera jest już zajęta.');
    const salt = randomBytes(16).toString('hex');
    const account = {
      id: randomUUID(),
      name,
      nameKey: key,
      salt,
      passHash: hashPassword(password, salt),
      createdAt: Date.now(),
      lastSeenAt: Date.now(),
      save: null,
      meta: null,
      isAdminName: key === RESERVED_ADMIN_NAME,
    };
    db.accounts[account.id] = account;
    db.seq.account++;
    const token = makeSession(account.id);
    saveDb();
    json(res, 201, { token, account: publicAccount(account), save: null });
    return;
  }

  if (method === 'POST' && path === '/api/auth/login') {
    if (!rateLimit(req, 'login', 20, 60_000)) throw httpError(429, 'Zbyt wiele prób logowania. Spróbuj chwilę później.');
    const body = await readBody(req, 16_384);
    const key = nameKey(body.name);
    const password = String(body.password || '');
    const account = Object.values(db.accounts).find(a => a.nameKey === key);
    // Always run a scrypt comparison against a dummy hash to keep timing flat.
    const salt = account?.salt || '00'.repeat(16);
    const expected = account?.passHash || hashPassword('__eldoria_dummy__', salt);
    const given = hashPassword(password, salt);
    const a = Buffer.from(expected, 'hex'), b = Buffer.from(given, 'hex');
    const ok = a.length === b.length && timingSafeEqual(a, b);
    if (!account || !ok) throw httpError(401, 'Nieprawidłowe imię lub hasło.');
    account.lastSeenAt = Date.now();
    const token = makeSession(account.id);
    saveDb();
    json(res, 200, { token, account: publicAccount(account), save: account.save || null });
    return;
  }

  if (method === 'POST' && path === '/api/auth/logout') {
    const ctx = sessionAccount(req);
    if (ctx) {
      delete db.sessions[ctx.tokenHash];
      presence.delete(ctx.account.id);
      saveDb();
      schedulePresenceBroadcast();
    }
    json(res, 200, { ok: true });
    return;
  }

  if (method === 'GET' && path === '/api/me') {
    const ctx = sessionAccount(req);
    if (!ctx) throw httpError(401, 'Wymagane zalogowanie.');
    const account = ctx.account;
    const lb = account.meta ? leaderboard('level', 100) : null;
    const own = lb?.entries.find(e => e.id === account.id) || null;
    json(res, 200, {
      account: publicAccount(account),
      save: account.save || null,
      rank: own ? own.rank : null,
      ranked: !!own,
    });
    return;
  }

  if (method === 'PUT' && path === '/api/save') {
    const account = accountByToken(req);
    if (!account) throw httpError(401, 'Wymagane zalogowanie.');
    if (!rateLimit(req, 'save', 90, 60_000)) throw httpError(429, 'Zbyt częsta synchronizacja zapisu.');
    const body = await readBody(req, 262_144);
    const save = sanitizeSave(body.save, account);
    // Never move the cloud save backwards in time from another stale tab.
    if (account.save && (account.save.savedAt || 0) > save.savedAt + 5000) {
      json(res, 409, { error: 'W chmurze jest nowszy zapis.', save: account.save, account: publicAccount(account) });
      return;
    }
    account.save = save;
    account.meta = computeMeta(account);
    account.lastSeenAt = Date.now();
    saveDb();
    const lb = leaderboard('level', 100);
    const own = lb.entries.find(e => e.id === account.id) || null;
    scheduleLeaderboardBroadcast();
    json(res, 200, {
      ok: true,
      savedAt: save.savedAt,
      account: publicAccount(account),
      rank: own ? own.rank : null,
      ranked: !!own,
    });
    return;
  }

  if (method === 'GET' && path === '/api/leaderboard') {
    const metric = METRICS[url.searchParams.get('metric')] ? url.searchParams.get('metric') : 'level';
    const limit = intIn(url.searchParams.get('limit'), 1, 100, 50);
    const data = leaderboard(metric, limit);
    const auth = sessionAccount(req);
    let own = null;
    if (auth && auth.account.meta) {
      const all = leaderboard(metric, 1000);
      const idx = all.entries.findIndex(e => e.id === auth.account.id);
      if (idx >= 0) own = all.entries[idx];
    }
    json(res, 200, { ...data, own, metrics: Object.fromEntries(Object.entries(METRICS).map(([k, v]) => [k, v.label])) });
    return;
  }

  if (method === 'GET' && path === '/api/chat') {
    const channel = CHAT_CHANNELS.includes(url.searchParams.get('channel')) ? url.searchParams.get('channel') : 'swiat';
    const since = intIn(url.searchParams.get('since'), 0, 1_000_000_000, 0);
    const limit = intIn(url.searchParams.get('limit'), 1, 100, 50);
    const messages = db.chat.filter(m => m.channel === channel && m.id > since).slice(-limit);
    json(res, 200, { channel, messages });
    return;
  }

  if (method === 'POST' && path === '/api/chat') {
    const account = accountByToken(req);
    if (!account) throw httpError(401, 'Zaloguj się, aby pisać na czacie.');
    if (!rateLimit(req, 'chat', 20, 10_000)) throw httpError(429, 'Zwolnij trochę — zbyt wiele wiadomości.');
    const body = await readBody(req, 8_192);
    const channel = CHAT_CHANNELS.includes(body.channel) ? body.channel : 'swiat';
    const text = cleanStr(body.text, 240).replace(/\s+/g, ' ').trim();
    if (!text) throw httpError(400, 'Pusta wiadomość.');
    if (text.length > 200) throw httpError(400, 'Wiadomość może mieć maksymalnie 200 znaków.');
    const now = Date.now();
    if (account.lastChat && now - account.lastChat < 1200) throw httpError(429, 'Poczekaj chwilę przed kolejną wiadomością.');
    const recent = [...db.chat].reverse().find(m => m.accountId === account.id);
    if (recent && recent.text === text && now - recent.at < 10_000) throw httpError(409, 'Nie wysyłaj tej samej wiadomości ponownie.');
    account.lastChat = now;
    const msg = {
      id: ++db.seq.chat,
      at: now,
      channel,
      accountId: account.id,
      name: account.name,
      cls: account.save?.player.cls || 'warrior',
      level: account.save?.player.level || 1,
      text,
    };
    db.chat.push(msg);
    if (db.chat.length > MAX_CHAT_HISTORY) db.chat.splice(0, db.chat.length - MAX_CHAT_HISTORY);
    saveDb();
    broadcast('chat', msg);
    json(res, 201, { ok: true, message: msg });
    return;
  }

  if (method === 'POST' && path === '/api/presence') {
    const account = accountByToken(req);
    if (!account) throw httpError(401, 'Wymagane zalogowanie.');
    if (!rateLimit(req, 'presence', 240, 60_000)) throw httpError(429, 'Zbyt wiele aktualizacji pozycji.');
    const body = await readBody(req, 4_096);
    const data = sanitizePresenceBody(body);
    if (!data) throw httpError(400, 'Nieprawidłowa pozycja.');
    presence.set(account.id, {
      accountId: account.id,
      name: account.name,
      ...data,
      at: Date.now(),
    });
    schedulePresenceBroadcast();
    json(res, 200, { ok: true, online: presence.size });
    return;
  }

  if (method === 'GET' && path === '/api/players') {
    const snap = onlineSnapshot();
    const rawMap = cleanStr(url.searchParams.get('map'), 20);
    const map = MAPS[rawMap] ? rawMap : '';
    const auth = sessionAccount(req);
    const selfId = auth?.account.id;
    const players = snap.players.filter(p => (!map || p.map === map) && p.id !== selfId);
    json(res, 200, { online: snap.online, byMap: snap.byMap, players, at: snap.at });
    return;
  }

  if (method === 'POST' && path === '/api/stream-ticket') {
    const account = accountByToken(req);
    if (!account) throw httpError(401, 'Wymagane zalogowanie.');
    const ticket = randomBytes(18).toString('hex');
    tickets.set(ticket, { accountId: account.id, expiresAt: Date.now() + TICKET_TTL });
    json(res, 200, { ticket, expiresIn: TICKET_TTL });
    return;
  }

  if (method === 'GET' && path === '/api/events') {
    // Accept a short-lived ticket for EventSource or an Authorization header.
    let account = null;
    const ticket = url.searchParams.get('ticket');
    if (ticket) {
      const entry = tickets.get(ticket);
      if (entry && entry.expiresAt > Date.now()) {
        account = db.accounts[entry.accountId] || null;
        tickets.delete(ticket);
      }
    } else {
      account = accountByToken(req);
    }
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    res.write(': connected\n\n');
    const client = { res, accountId: account?.id || null };
    sseClients.add(client);
    sseSend(res, 'hello', { ...onlineSnapshot(), loggedIn: !!account });
    const ping = setInterval(() => { try { res.write(': keepalive\n\n'); } catch {} }, 20_000);
    req.on('close', () => {
      clearInterval(ping);
      sseClients.delete(client);
    });
    return;
  }

  throw httpError(404, 'Nieznany endpoint API.');
}

// ── live reload (keeps OMGithub preview behaviour) ─────────────
let liveClients = new Set();
let liveTimer = null;
const LIVE_SCRIPT = `<script data-omgithub-live-preview>
(() => {
  const events = new EventSource('/__omgithub/live');
  events.addEventListener('change', () => {
    if (window.parent !== window) window.parent.postMessage({ type: 'omgithub:live-change' }, '*');
    else window.location.reload();
  });
  window.addEventListener('pagehide', () => events.close(), { once: true });
})();
</script>`;
const IGNORED_WATCH = new Set(['.git', '.agents', 'node_modules', 'screenshots', '.eldoria-data', 'tests']);
let liveWatcher = null;
function startWatcher() {
  if (liveWatcher) return;
  try {
    liveWatcher = watch(ROOT, { recursive: true }, (_event, filename) => {
      if (!filename) return;
      const first = String(filename).split(/[\\/]/)[0];
      if (IGNORED_WATCH.has(first)) return;
      clearTimeout(liveTimer);
      liveTimer = setTimeout(() => {
        for (const res of liveClients) { try { res.write('event: change\ndata: changed\n\n'); } catch {} }
      }, 250);
    });
    liveWatcher.on('error', () => {});
  } catch { /* recursive watch unavailable: preview still works without live reload */ }
}

function serveStatic(req, res, url) {
  try {
    if (url.pathname === '/__omgithub/live') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Accel-Buffering': 'no', Connection: 'keep-alive' });
      res.write(': connected\n\n');
      liveClients.add(res);
      req.on('close', () => liveClients.delete(res));
      startWatcher();
      return;
    }
    // Never expose server source or runtime data over the static file server.
    const denied = ['/server.mjs', '/package.json', '/tests', '/.eldoria-data', '/.git', '/.agents', '/.omgithub', '/.github', '/start.sh', '/startup.sh', '/capture.sh'];
    if (denied.some(p => url.pathname === p || url.pathname.startsWith(p + '/'))) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    let pathname;
    try { pathname = decodeURIComponent(url.pathname); } catch { pathname = '/'; }
    const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const file = resolve(ROOT, rel);
    if (file !== resolve(ROOT) && !file.startsWith(resolve(ROOT) + '/')) {
      res.writeHead(404); res.end('Not found');
      return;
    }
    const target = statSync(file).isDirectory() ? join(file, 'index.html') : file;
    const ext = extname(target).toLowerCase();
    const content = readFileSync(target);
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': url.searchParams.has('omgithub_live') ? 'no-store' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    if (ext === '.html' && url.searchParams.get('omgithub_live') === '1') {
      const html = content.toString('utf8');
      res.end(/<\/body\s*>/i.test(html) ? html.replace(/<\/body\s*>/i, `${LIVE_SCRIPT}</body>`) : html + LIVE_SCRIPT);
    } else {
      res.end(req.method === 'HEAD' ? undefined : content);
    }
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
}

// ── server ─────────────────────────────────────────────────────
pruneSessions();
setInterval(() => {
  const now = Date.now();
  pruneSessions();
  if (prunePresence(now)) schedulePresenceBroadcast();
  for (const [t, entry] of tickets) if (entry.expiresAt <= now) tickets.delete(t);
  for (const [key, arr] of rateBuckets) {
    while (arr.length && arr[0] < now - 120_000) arr.shift();
    if (!arr.length) rateBuckets.delete(key);
  }
}, 8000).unref?.();

const server = createServer(async (req, res) => {
  let url;
  try { url = new URL(req.url || '/', 'http://localhost'); }
  catch { res.writeHead(400); res.end('Bad request'); return; }
  if (url.pathname.startsWith('/api/')) {
    try {
      await handleApi(req, res, url);
    } catch (error) {
      if (res.headersSent) { try { res.end(); } catch {} return; }
      const status = Number(error.status) || 500;
      if (status >= 500) console.error('API error:', error);
      json(res, status, { error: status >= 500 ? 'Błąd serwera.' : error.message });
    }
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405); res.end('Method not allowed');
    return;
  }
  serveStatic(req, res, url);
});

export function startServer(port = PORT, host = HOST) {
  return new Promise(resolve => server.listen(port, host, () => resolve(server)));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startServer().then(() => {
    console.log(`Eldoria Online server listening on http://${HOST}:${PORT}`);
    if (process.env.OPENCODE_WEB_DIR) {
      try {
        writeFileSync(join(process.env.OPENCODE_WEB_DIR, 'deployment-output.json'), JSON.stringify({ project: ROOT, directory: ROOT }));
      } catch { /* optional */ }
    }
  });
}

export { server, db, leaderboard };
