import { createServer } from 'node:http';
import { readFileSync, writeFileSync, statSync, mkdirSync, renameSync } from 'node:fs';
import { resolve, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const port = Number(process.env.PORT || 3000);
const dbPath = process.env.QUIZORA_DB ? resolve(process.env.QUIZORA_DB) : join(root, 'data', 'db.json');

// Kategorie wbudowane (identyczne id jak we froncie: grupa*10+indeks)
const categoryGroups=[['🌍','Geografia',['Państwa i stolice','Cuda natury','Europa','Azja','Ameryka','Afryka','Oceany i morza','Stolice świata','Flagi świata','Podróże']],['🔬','Nauka',['Astronomia','Fizyka','Chemia','Biologia','Anatomia człowieka','Matematyka','Ekologia','Technologia','Wynalazki','Nauka dla dzieci']],['📜','Historia',['Starożytność','Średniowiecze','Historia Polski','XX wiek','Władcy i królowie','Wojny i bitwy','Mitologie świata','Archeologia','Historia Europy','Wielkie odkrycia']],['🎬','Kultura',['Kino','Seriale','Muzyka','Literatura','Sztuka','Teatr','Gwiazdy i celebryci','Animacja','Komiksy','Kultura polska']],['🏅','Sport',['Piłka nożna','Koszykówka','Tenis','Igrzyska olimpijskie','Formuła 1','Siatkówka','Sporty zimowe','Sporty walki','Lekkoatletyka','Sport w Polsce']],['🍓','Lifestyle',['Kuchnia świata','Jedzenie','Zdrowie','Moda','Zwierzęta','Rośliny','Dom i ogród','Języki obce','Motoryzacja','Zawody']],['🧩','Rozrywka',['Gry wideo','Gry planszowe','Zagadki logiczne','Bajki i baśnie','Pokemon','Harry Potter','Władca Pierścieni','Anime i manga','Internet','Memoriał popkultury']],['🪐','Przyroda',['Ssaki','Ptaki','Owady','Gady i płazy','Dinozaury','Kosmos','Pogoda i klimat','Lasy','Rzeki i jeziora','Morza i oceany']],['💻','Cyfrowy świat',['Komputery','Programowanie','Media społecznościowe','Cyberbezpieczeństwo','Sztuczna inteligencja','Telefony','Internet i sieć','Elektronika','Robotyka','Startupy']],['💰','Wiedza ogólna',['Polska','Świat','Rekordy świata','Ważne daty','Symbole','Słynne osoby','Język polski','Rekordy natury','Codzienna wiedza','Quiz mix']],['🧭','Miejsca',['Polskie miasta','Zamki','Zabytki świata','Parki narodowe','Wyspy','Góry świata','Wulkany','Mosty i tunele','Muzea','Cuda architektury']],['🎨','Hobby',['Fotografia','Rysunek','Rękodzieło','Książki','Podróże koleją','Kemping','Wędkarstwo','Taniec','Instrumenty','Kolekcjonerstwo']],['🧩','Łamigłówki i umysł',['Zagadki liczbowe','Spostrzegawczość','Pamięć i skojarzenia','Szyfry i kody','Rebusy i gry słowne','Test IQ','Szybkie liczenie','Ciekawostki mózgu']],['🌐','Świat i współczesność',['Wydarzenia roku','Internet i memy','Znane marki','Wynalazki XXI wieku','Klimat i Ziemia','Kosmos i podróże','Sportowe gwiazdy','Polska współczesna']]];
const BUILTIN_CATEGORIES = categoryGroups.flatMap((g, gi) => g[2].map((name, i) => ({ id: gi * 10 + i, name, icon: g[0], group: g[1] })));
const DEFAULT_RANKS = [{level:1,name:'Nowicjusz'},{level:5,name:'Uczeń'},{level:10,name:'Adept'},{level:20,name:'Weteran'},{level:35,name:'Ekspert'},{level:50,name:'Mistrz'},{level:70,name:'Wielki Mistrz'},{level:90,name:'Legenda'},{level:100,name:'Ikona'}];
const DEFAULT_CONFIG = {
  seconds: 20, rounds: 10, pointsPerCorrect: 100, dailyReward: 200, perfectReward: 300,
  duelWinReward: 250, levelReward: 150, onlineDuels: true, registration: true,
  profileComments: true, allowGuests: true, playerSearchEnabled: true,
  profanityFilter: false, comboEnabled: true, speedBonusEnabled: true,
  missionsEnabled: true, maxChatLength: 500, appName: 'Quizora',
  maintenance: 'Wyłączony', announcement: '',
  levelSystem: { base: 80, growth: 4, max: 100 }, ranks: DEFAULT_RANKS
};
const PROFANITY = ['kurw', 'chuj', 'pierdol', 'jeb', 'dup'];

function hashPw(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  return salt + ':' + crypto.scryptSync(String(pw), salt, 64).toString('hex');
}
function verifyPw(pw, stored) {
  try {
    const parts = String(stored || '').split(':');
    if (parts.length !== 2) return false;
    const h2 = crypto.scryptSync(String(pw), parts[0], 64).toString('hex');
    return crypto.timingSafeEqual(Buffer.from(parts[1]), Buffer.from(h2));
  } catch { return false; }
}
function clientIp(req) {
  const xf = req.headers['x-forwarded-for'];
  if (xf) return String(xf).split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || '';
}
function nowStr() { return new Date().toISOString().slice(0, 16).replace('T', ' '); }
function emptyDb() {
  return { accounts: [], sessions: {}, messages: [], notifications: [], promos: [], customCategories: [], catOverrides: {}, disabledCategories: [], audit: [], config: JSON.parse(JSON.stringify(DEFAULT_CONFIG)) };
}
let db;
function loadDb() {
  try { db = JSON.parse(readFileSync(dbPath, 'utf8')); } catch { db = emptyDb(); }
  db.accounts = db.accounts || []; db.sessions = db.sessions || {}; db.messages = db.messages || [];
  db.notifications = db.notifications || []; db.promos = db.promos || []; db.customCategories = db.customCategories || [];
  db.catOverrides = db.catOverrides || {}; db.disabledCategories = db.disabledCategories || []; db.audit = db.audit || [];
  db.config = { ...JSON.parse(JSON.stringify(DEFAULT_CONFIG)), ...(db.config || {}) };
  if (!db.accounts.some(a => a.nick && a.nick.toLowerCase() === 'kuba')) {
    db.accounts.unshift({ nick: 'Kuba', email: '', passHash: hashPw('123456'), role: 'admin', status: 'active', hidden: false, avatar: '', google: false, created: '2025-05', lastLogin: '', ip: '', points: 0, progress: null, publicComments: [], claimableRewards: [] });
  }
}
function saveDb() {
  try {
    mkdirSync(resolve(dbPath, '..'), { recursive: true });
    const tmp = dbPath + '.tmp';
    writeFileSync(tmp, JSON.stringify(db, null, 2));
    renameSync(tmp, dbPath);
  } catch (e) { console.error('DB save failed:', e.message); }
}
loadDb(); saveDb();

function audit(action, detail) {
  db.audit.unshift({ t: nowStr(), action: String(action), detail: String(detail || '') });
  db.audit = db.audit.slice(0, 200);
}
function findAcc(nick) {
  const n = String(nick || '').toLowerCase();
  return db.accounts.find(a => a.nick && a.nick.toLowerCase() === n) || null;
}
function levelConfig() {
  const ls = db.config.levelSystem || {};
  return { base: ls.base || 80, growth: ls.growth || 4, max: Math.min(100, Math.max(10, ls.max || 100)) };
}
function xpForNext(level) {
  const c = levelConfig();
  if (level >= c.max) return Infinity;
  return Math.max(10, Math.round(c.base * Math.pow(1 + c.growth / 100, level - 1)));
}
function computeLevel(xp) {
  const c = levelConfig();
  let lvl = 1, rem = Math.max(0, xp || 0);
  while (lvl < c.max) { const need = xpForNext(lvl); if (rem < need) break; rem -= need; lvl++; }
  return lvl;
}
function rankForLevel(level) {
  const ranks = (db.config.ranks && db.config.ranks.length) ? db.config.ranks : DEFAULT_RANKS;
  let r = ranks[0];
  for (const x of ranks) { if (level >= x.level) r = x; }
  return r;
}
function accPoints(a) { return (a.progress && typeof a.progress.points === 'number') ? a.progress.points : (a.points || 0); }
function publicAcc(a) {
  const pts = accPoints(a), lv = computeLevel(pts);
  return {
    nick: a.nick, email: a.email || '', role: a.role, status: a.status || 'active', hidden: !!a.hidden,
    avatar: a.avatar || '', google: !!a.google, created: a.created || '', lastLogin: a.lastLogin || '', ip: a.ip || '',
    points: pts, level: lv, rank: rankForLevel(lv).name,
    played: (a.progress && a.progress.played) || 0, correct: (a.progress && a.progress.correct) || 0,
    duelWins: (a.progress && a.progress.duelWins) || 0, publicComments: a.publicComments || []
  };
}
function searchAcc(a) {
  const pts = accPoints(a), lv = computeLevel(pts);
  return { nick: a.nick, avatar: a.avatar || '', points: pts, level: lv, rank: rankForLevel(lv).name };
}
function issueToken(acc) {
  const token = crypto.randomBytes(24).toString('hex');
  db.sessions[token] = { nick: acc.nick, exp: Date.now() + 7 * 24 * 3600 * 1000 };
  return token;
}
function auth(req) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return null;
  const ses = db.sessions[token];
  if (!ses || ses.exp < Date.now()) return null;
  return findAcc(ses.nick);
}
function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache' });
  res.end(JSON.stringify(obj));
}
function readBody(req) {
  return new Promise((resolvePromise, rejectPromise) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 1000000) rejectPromise(new Error('too large')); });
    req.on('end', () => {
      if (!data) return resolvePromise({});
      try { resolvePromise(JSON.parse(data)); } catch { rejectPromise(new Error('bad json')); }
    });
    req.on('error', rejectPromise);
  });
}
function maskText(text) {
  if (db.config.profanityFilter !== true) return String(text);
  let out = String(text);
  for (const w of PROFANITY) out = out.replace(new RegExp(w, 'gi'), '***');
  return out;
}
function needAuth(req, res) {
  const acc = auth(req);
  if (!acc) { sendJson(res, 401, { error: 'Brak autoryzacji. Zaloguj się.' }); return null; }
  return acc;
}
function needAdmin(req, res) {
  const acc = needAuth(req, res);
  if (!acc) return null;
  if (acc.role !== 'admin') { sendJson(res, 403, { error: 'Wymagana ranga administratora.' }); return null; }
  return acc;
}
function validEmail(em) { return !em || /\S+@\S+\.\S+/.test(em); }

async function handleApi(req, res, url) {
  const path = url.pathname;
  const seg = path.split('/').filter(Boolean); // ['api', ...]
  const method = req.method || 'GET';
  const json = (code, obj) => sendJson(res, code, obj);

  if (path === '/api/health' && method === 'GET') {
    return json(200, { ok: true, service: 'quizora-backend', accounts: db.accounts.length, messages: db.messages.length, notifications: db.notifications.length, port });
  }

  // --- Auth ---
  if (path === '/api/auth/register' && method === 'POST') {
    const b = await readBody(req).catch(() => null);
    if (!b) return json(400, { error: 'Nieprawidłowe dane JSON.' });
    const nick = String(b.nick || '').trim(), email = String(b.email || '').trim(), pass = String(b.password || '');
    if (nick.length < 3) return json(400, { error: 'Nick musi mieć co najmniej 3 znaki.' });
    if (!validEmail(email)) return json(400, { error: 'Nieprawidłowy adres e-mail.' });
    if (pass.length < 8) return json(400, { error: 'Hasło musi mieć co najmniej 8 znaków.' });
    if (findAcc(nick)) return json(409, { error: 'Ten nick jest już zajęty.' });
    const acc = { nick, email, passHash: hashPw(pass), role: 'player', status: 'active', hidden: false, avatar: '', google: false, created: nowStr().slice(0, 7), lastLogin: nowStr(), ip: clientIp(req), points: 0, progress: { points: 0, played: 0, correct: 0, level: 1, streak: 0, perfectQuizzes: 0, duelWins: 0, duelPlayed: 0 }, publicComments: [], claimableRewards: [] };
    db.accounts.push(acc);
    const token = issueToken(acc);
    audit('Rejestracja (API)', nick);
    saveDb();
    return json(201, { token, account: publicAcc(acc) });
  }
  if (path === '/api/auth/login' && method === 'POST') {
    const b = await readBody(req).catch(() => null);
    if (!b) return json(400, { error: 'Nieprawidłowe dane JSON.' });
    const acc = findAcc(String(b.nick || ''));
    if (!acc || !verifyPw(String(b.password || ''), acc.passHash)) return json(401, { error: 'Nieprawidłowy nick lub hasło.' });
    if (acc.status === 'banned') return json(403, { error: 'Konto jest zablokowane przez administratora.' });
    acc.lastLogin = nowStr(); acc.ip = clientIp(req);
    const token = issueToken(acc);
    audit('Logowanie (API)', acc.nick);
    saveDb();
    return json(200, { token, account: publicAcc(acc) });
  }
  if (path === '/api/auth/logout' && method === 'POST') {
    const h = req.headers.authorization || '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : null;
    if (token) delete db.sessions[token];
    saveDb();
    return json(200, { ok: true });
  }
  if (path === '/api/me' && method === 'GET') {
    const me = needAuth(req, res); if (!me) return;
    return json(200, { account: publicAcc(me) });
  }
  if (path === '/api/progress' && method === 'POST') {
    const me = needAuth(req, res); if (!me) return;
    const b = await readBody(req).catch(() => ({}));
    const keys = ['points', 'played', 'correct', 'level', 'streak', 'perfectQuizzes', 'duelWins', 'duelPlayed'];
    me.progress = me.progress || {};
    for (const k of keys) { if (typeof b[k] === 'number' && isFinite(b[k])) me.progress[k] = b[k]; }
    if (typeof me.progress.points === 'number') me.points = me.progress.points;
    saveDb();
    return json(200, { ok: true, account: publicAcc(me) });
  }

  // --- Uzytkownicy / ranking ---
  if (path === '/api/users' && method === 'GET') {
    const q = (url.searchParams.get('q') || '').toLowerCase();
    const me = auth(req);
    const list = db.accounts
      .filter(a => !a.hidden || (me && a.nick === me.nick))
      .filter(a => a.status !== 'banned' || (me && me.role === 'admin'))
      .filter(a => !q || a.nick.toLowerCase().includes(q))
      .sort((x, y) => accPoints(y) - accPoints(x))
      .slice(0, 50)
      .map(searchAcc);
    return json(200, { users: list });
  }
  if (seg[1] === 'users' && seg[2] && method === 'GET') {
    const acc = findAcc(decodeURIComponent(seg[2]));
    const me = auth(req);
    if (!acc || (acc.hidden && !(me && (me.nick === acc.nick || me.role === 'admin')))) return json(404, { error: 'Nie znaleziono gracza.' });
    const pub = publicAcc(acc);
    if (!(me && (me.nick === acc.nick || me.role === 'admin'))) { delete pub.email; delete pub.ip; }
    return json(200, { account: pub });
  }
  if (path === '/api/leaderboard' && method === 'GET') {
    const me = auth(req);
    const list = db.accounts
      .filter(a => !a.hidden || (me && a.nick === me.nick))
      .sort((x, y) => accPoints(y) - accPoints(x))
      .slice(0, 50)
      .map(searchAcc);
    return json(200, { leaderboard: list });
  }

  // --- Wiadomosci prywatne (gracz-gracz) ---
  if (path === '/api/messages' && method === 'POST') {
    const me = needAuth(req, res); if (!me) return;
    const b = await readBody(req).catch(() => ({}));
    const to = findAcc(String(b.to || ''));
    const text = String(b.text || '').trim();
    const max = Number(db.config.maxChatLength || 500);
    if (!to) return json(404, { error: 'Nie znaleziono gracza docelowego.' });
    if (!text) return json(400, { error: 'Wpisz treść wiadomości.' });
    if (text.length > max) return json(400, { error: 'Wiadomość za długa (maks. ' + max + ' znaków).' });
    const msg = { id: 'm' + Date.now() + Math.floor(Math.random() * 99999), from: me.nick, to: to.nick, text: maskText(text), ts: nowStr(), read: false };
    db.messages.unshift(msg);
    saveDb();
    return json(201, { message: msg });
  }
  if (path === '/api/messages' && method === 'GET') {
    const me = needAuth(req, res); if (!me) return;
    return json(200, { messages: db.messages.filter(m => m.from === me.nick || m.to === me.nick) });
  }
  if (seg[1] === 'chat' && seg[2] && method === 'GET') {
    const me = needAuth(req, res); if (!me) return;
    const other = decodeURIComponent(seg[2]);
    const thread = db.messages.filter(m => (m.from === me.nick && m.to === other) || (m.from === other && m.to === me.nick)).slice().reverse();
    return json(200, { messages: thread });
  }

  // --- Powiadomienia ---
  if (path === '/api/notifications' && method === 'GET') {
    return json(200, { notifications: db.notifications });
  }
  if (path === '/api/admin/notifications' && method === 'POST') {
    const adm = needAdmin(req, res); if (!adm) return;
    const b = await readBody(req).catch(() => ({}));
    const text = String(b.text || '').trim();
    if (!text) return json(400, { error: 'Wpisz treść powiadomienia.' });
    const note = { id: 'n' + Date.now(), text: maskText(text), ts: nowStr() };
    db.notifications.unshift(note);
    audit('Powiadomienie (API)', text.slice(0, 40));
    saveDb();
    return json(201, { notification: note });
  }
  if (seg[1] === 'admin' && seg[2] === 'notifications' && seg[3] && method === 'DELETE') {
    const adm = needAdmin(req, res); if (!adm) return;
    db.notifications = db.notifications.filter(n => n.id !== decodeURIComponent(seg[3]));
    audit('Usunięto powiadomienie', seg[3]);
    saveDb();
    return json(200, { ok: true });
  }

  // --- Admin: wiadomosci wszystkich graczy ---
  if (path === '/api/admin/messages' && method === 'GET') {
    const adm = needAdmin(req, res); if (!adm) return;
    const user = (url.searchParams.get('user') || '').toLowerCase();
    const list = user ? db.messages.filter(m => m.from.toLowerCase() === user || m.to.toLowerCase() === user) : db.messages;
    return json(200, { messages: list });
  }
  if (seg[1] === 'admin' && seg[2] === 'messages' && seg[3] && method === 'DELETE') {
    const adm = needAdmin(req, res); if (!adm) return;
    db.messages = db.messages.filter(m => m.id !== decodeURIComponent(seg[3]));
    audit('Usunięto wiadomość (API)', seg[3]);
    saveDb();
    return json(200, { ok: true });
  }

  // --- Kategorie ---
  if (path === '/api/categories' && method === 'GET') {
    return json(200, { builtin: BUILTIN_CATEGORIES, custom: db.customCategories, disabled: db.disabledCategories, overrides: db.catOverrides });
  }
  if (path === '/api/admin/categories' && method === 'POST') {
    const adm = needAdmin(req, res); if (!adm) return;
    const b = await readBody(req).catch(() => ({}));
    const name = String(b.name || '').trim();
    const group = String(b.group || 'Wiedza ogólna');
    const icon = String(b.icon || '🎲').trim() || '🎲';
    if (name.length < 3) return json(400, { error: 'Nazwa kategorii: min. 3 znaki.' });
    const exists = BUILTIN_CATEGORIES.some(c => c.name.toLowerCase() === name.toLowerCase()) || db.customCategories.some(c => c.name.toLowerCase() === name.toLowerCase());
    if (exists) return json(409, { error: 'Taka kategoria już istnieje.' });
    const nid = Math.max(...BUILTIN_CATEGORIES.map(c => c.id), ...db.customCategories.map(c => c.id), -1) + 1;
    const cat = { id: nid, name, icon, group, tint: '#a98bff', plays: 0, custom: true };
    db.customCategories.push(cat);
    audit('Dodano kategorię (API)', name);
    saveDb();
    return json(201, { category: cat });
  }
  if (seg[1] === 'admin' && seg[2] === 'categories' && seg[3] && method === 'PATCH') {
    const adm = needAdmin(req, res); if (!adm) return;
    const b = await readBody(req).catch(() => ({}));
    const id = Number(seg[3]);
    const custom = db.customCategories.find(c => c.id === id);
    const builtin = BUILTIN_CATEGORIES.find(c => c.id === id);
    if (!custom && !builtin) return json(404, { error: 'Nie znaleziono kategorii.' });
    const name = b.name !== undefined ? String(b.name).trim() : undefined;
    const icon = b.icon !== undefined ? String(b.icon).trim() : undefined;
    if (name !== undefined && name.length < 3) return json(400, { error: 'Nazwa kategorii: min. 3 znaki.' });
    if (custom) {
      if (name) custom.name = name;
      if (icon) custom.icon = icon;
    } else {
      const ov = db.catOverrides[id] || {};
      if (name) ov.name = name;
      if (icon) ov.icon = icon;
      db.catOverrides[id] = ov;
    }
    if (b.active === false && !db.disabledCategories.includes(id)) db.disabledCategories.push(id);
    if (b.active === true) db.disabledCategories = db.disabledCategories.filter(x => x !== id);
    audit('Edytowano kategorię (API)', 'id ' + id);
    saveDb();
    return json(200, { ok: true });
  }
  if (seg[1] === 'admin' && seg[2] === 'categories' && seg[3] && method === 'DELETE') {
    const adm = needAdmin(req, res); if (!adm) return;
    const id = Number(seg[3]);
    const ix = db.customCategories.findIndex(c => c.id === id);
    if (ix < 0) return json(400, { error: 'Można usuwać tylko kategorie dodane przez administratora.' });
    db.customCategories.splice(ix, 1);
    db.disabledCategories = db.disabledCategories.filter(x => x !== id);
    audit('Usunięto kategorię (API)', 'id ' + id);
    saveDb();
    return json(200, { ok: true });
  }

  // --- Konfiguracja ---
  if (path === '/api/config' && method === 'GET') {
    return json(200, { config: db.config });
  }
  if (path === '/api/admin/config' && method === 'PATCH') {
    const adm = needAdmin(req, res); if (!adm) return;
    const b = await readBody(req).catch(() => ({}));
    const allowed = ['seconds','rounds','pointsPerCorrect','dailyReward','perfectReward','duelWinReward','levelReward','onlineDuels','registration','profileComments','allowGuests','playerSearchEnabled','profanityFilter','comboEnabled','speedBonusEnabled','missionsEnabled','maxChatLength','appName','maintenance','announcement','levelSystem','ranks'];
    for (const k of allowed) { if (b[k] !== undefined) db.config[k] = b[k]; }
    audit('Konfiguracja (API)', 'appName=' + db.config.appName);
    saveDb();
    return json(200, { config: db.config });
  }

  // --- Kody promocyjne ---
  if (path === '/api/admin/promos' && method === 'GET') {
    const adm = needAdmin(req, res); if (!adm) return;
    return json(200, { promos: db.promos });
  }
  if (path === '/api/admin/promos' && method === 'POST') {
    const adm = needAdmin(req, res); if (!adm) return;
    const b = await readBody(req).catch(() => ({}));
    const code = String(b.code || '').trim().toUpperCase();
    const points = parseInt(b.points, 10), maxUses = parseInt(b.maxUses, 10);
    if (code.length < 4) return json(400, { error: 'Kod musi mieć min. 4 znaki.' });
    if (!(points > 0) || !(maxUses >= 1)) return json(400, { error: 'Podaj punkty i limit użyć.' });
    if (db.promos.some(p => p.code === code)) return json(409, { error: 'Taki kod już istnieje.' });
    const promo = { code, points, maxUses, usedBy: [] };
    db.promos.unshift(promo);
    audit('Kod promocyjny (API)', code);
    saveDb();
    return json(201, { promo });
  }
  if (seg[1] === 'admin' && seg[2] === 'promos' && seg[3] && method === 'DELETE') {
    const adm = needAdmin(req, res); if (!adm) return;
    const code = decodeURIComponent(seg[3]).toUpperCase();
    db.promos = db.promos.filter(p => p.code !== code);
    audit('Usunięto kod promocyjny (API)', code);
    saveDb();
    return json(200, { ok: true });
  }
  if (path === '/api/promo/redeem' && method === 'POST') {
    const me = needAuth(req, res); if (!me) return;
    const b = await readBody(req).catch(() => ({}));
    const code = String(b.code || '').trim().toUpperCase();
    const promo = db.promos.find(p => p.code === code);
    if (!promo) return json(404, { error: 'Nieprawidłowy kod promocyjny.' });
    if ((promo.usedBy || []).includes(me.nick)) return json(400, { error: 'Ten kod już wykorzystałeś.' });
    if ((promo.usedBy || []).length >= promo.maxUses) return json(400, { error: 'Limit użyć tego kodu został wyczerpany.' });
    promo.usedBy = promo.usedBy || [];
    promo.usedBy.push(me.nick);
    me.points = accPoints(me) + promo.points;
    if (!me.progress) me.progress = {};
    me.progress.points = me.points;
    saveDb();
    return json(200, { ok: true, points: promo.points, total: me.points });
  }

  // --- Admin: statystyki i uzytkownicy ---
  if (path === '/api/admin/stats' && method === 'GET') {
    const adm = needAdmin(req, res); if (!adm) return;
    return json(200, {
      users: db.accounts.length,
      online: Object.keys(db.sessions).length,
      messages: db.messages.length,
      notifications: db.notifications.length,
      promos: db.promos.length,
      customCategories: db.customCategories.length,
      categories: BUILTIN_CATEGORIES.length + db.customCategories.length - db.disabledCategories.length,
      audit: db.audit.length
    });
  }
  if (path === '/api/admin/users' && method === 'GET') {
    const adm = needAdmin(req, res); if (!adm) return;
    return json(200, { users: db.accounts.map(publicAcc) });
  }
  if (seg[1] === 'admin' && seg[2] === 'users' && seg[3] && method === 'PATCH') {
    const adm = needAdmin(req, res); if (!adm) return;
    const b = await readBody(req).catch(() => ({}));
    const acc = findAcc(decodeURIComponent(seg[3]));
    if (!acc) return json(404, { error: 'Nie znaleziono użytkownika.' });
    const isSeed = acc.nick.toLowerCase() === 'kuba';
    if (b.email !== undefined) {
      if (!validEmail(String(b.email))) return json(400, { error: 'Nieprawidłowy adres e-mail.' });
      acc.email = String(b.email).trim();
    }
    if (b.role !== undefined && !isSeed) {
      if (b.role !== 'player' && b.role !== 'admin') return json(400, { error: 'Nieprawidłowa rola.' });
      if (acc.role === 'admin' && b.role !== 'admin' && db.accounts.filter(a => a.role === 'admin').length <= 1) return json(400, { error: 'Nie można usunąć ostatniego administratora.' });
      acc.role = b.role;
    }
    if (b.status !== undefined && !isSeed) acc.status = b.status === 'banned' ? 'banned' : 'active';
    if (b.hidden !== undefined) acc.hidden = !!b.hidden;
    if (b.avatar !== undefined) acc.avatar = String(b.avatar || '');
    if (typeof b.grantPoints === 'number' && b.grantPoints > 0) {
      acc.points = accPoints(acc) + Math.round(b.grantPoints);
      if (!acc.progress) acc.progress = {};
      acc.progress.points = acc.points;
    }
    if (b.resetProgress === true) {
      acc.points = 0;
      acc.progress = { points: 0, played: 0, correct: 0, level: 1, streak: 0, perfectQuizzes: 0, duelWins: 0, duelPlayed: 0 };
    }
    audit('Edytowano użytkownika (API)', acc.nick);
    saveDb();
    return json(200, { account: publicAcc(acc) });
  }
  if (seg[1] === 'admin' && seg[2] === 'users' && seg[3] && method === 'DELETE') {
    const adm = needAdmin(req, res); if (!adm) return;
    const nick = decodeURIComponent(seg[3]);
    const acc = findAcc(nick);
    if (!acc) return json(404, { error: 'Nie znaleziono użytkownika.' });
    if (acc.nick.toLowerCase() === 'kuba') return json(400, { error: 'Nie można usunąć konta administratora.' });
    if (acc.nick === adm.nick) return json(400, { error: 'Nie możesz usunąć własnego konta.' });
    db.accounts = db.accounts.filter(a => a !== acc);
    for (const t of Object.keys(db.sessions)) { if (db.sessions[t].nick === acc.nick) delete db.sessions[t]; }
    audit('Usunięto użytkownika (API)', acc.nick);
    saveDb();
    return json(200, { ok: true });
  }

  return json(404, { error: 'Nie znaleziono endpointu API.' });
}

// --- Rejestracja wyniku wdrożenia (bez skryptu live-reload) ---
if (process.env.OPENCODE_WEB_DIR) {
  try {
    mkdirSync(process.env.OPENCODE_WEB_DIR, { recursive: true });
    writeFileSync(join(process.env.OPENCODE_WEB_DIR, 'deployment-output.json'), JSON.stringify({ project: root, directory: root }));
  } catch { /* brak katalogu web — gra działa dalej */ }
}

const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon'
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url);
      return;
    }
    if (url.pathname === '/__omgithub/live') { res.writeHead(404); res.end(); return; }
    const path = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (path !== root && !path.startsWith(root + '/')) { res.writeHead(403); res.end(); return; }
    const file = statSync(path).isDirectory() ? join(path, 'index.html') : path;
    res.setHeader('Content-Type', mime[extname(file)] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.end(readFileSync(file));
  } catch (e) {
    if (String(urlPathSafe(req)).startsWith('/api/')) return sendJson(res, 500, { error: 'Błąd serwera: ' + e.message });
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});
function urlPathSafe(req) { try { return new URL(req.url, 'http://localhost').pathname; } catch { return ''; } }
server.listen(port, '0.0.0.0', () => console.log('Quizora (frontend + backend API) działa na http://0.0.0.0:' + port));
