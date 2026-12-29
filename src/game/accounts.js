// ===========================================================================
// Lokalne konta graczy (offline) — rejestracja, logowanie i zapis per konto
// ---------------------------------------------------------------------------
// Gra działa w całości na urządzeniu (APK offline / przeglądarka), więc konta
// i postępy są przechowywane lokalnie. Hasła nie są zapisywane jawnie — w
// localStorage trafia ich skrót SHA-256 z losową solą.
// ===========================================================================

const ACCOUNTS_KEY = 'kroniki-aetherii-accounts-v1';
const LAST_NICK_KEY = 'kroniki-aetherii-last-nick-v1';
const SAVE_PREFIX = 'kroniki-aetherii-account-save-v1:';
export const GUEST_SAVE_KEY = 'kroniki-aetherii-guest-save-v1';
export const GUEST_NICK = 'Wędrowiec';

export const NICK_PATTERN = /^[\p{L}\p{N} _-]{2,16}$/u;

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function utf8Bytes(text) {
  const out = [];
  for (let i = 0; i < text.length; i++) {
    let c = text.charCodeAt(i);
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c >= 0xd800 && c <= 0xdbff && i + 1 < text.length) {
      const c2 = text.charCodeAt(++i);
      const cp = 0x10000 + ((c & 0x3ff) << 10) + (c2 & 0x3ff);
      out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
    } else if (c >= 0xd800 && c <= 0xdfff) {
      out.push(0xef, 0xbf, 0xbd);
    } else {
      out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
  }
  return out;
}

// SHA-256 (synchroniczny, bez zależności od crypto.subtle — działa też w starym WebView)
export function sha256Hex(text) {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const bytes = utf8Bytes(String(text));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000);
  const lo = bitLen >>> 0;
  bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
  bytes.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);

  const W = new Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) {
      const j = off + i * 4;
      W[i] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
      const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H.map((n) => n.toString(16).padStart(8, '0')).join('');
}

function randomSalt() {
  const arr = new Uint8Array(16);
  try {
    crypto.getRandomValues(arr);
  } catch {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

function hashPassword(password, salt) {
  return sha256Hex(`${salt}:${password}:kroniki-aetherii`);
}

function readAccounts() {
  const data = readJSON(ACCOUNTS_KEY, {});
  return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
}

export function isValidNick(nick) {
  return NICK_PATTERN.test(String(nick || '').trim());
}

export function listAccounts() {
  const data = readAccounts();
  return Object.values(data)
    .filter((a) => a && typeof a.nick === 'string')
    .sort((a, b) => (Number(b.lastLogin) || 0) - (Number(a.lastLogin) || 0));
}

export function getAccount(nick) {
  const key = String(nick || '').trim().toLowerCase();
  if (!key) return null;
  const acc = readAccounts()[key];
  return acc ? { ...acc } : null;
}

export function registerAccount(nick, password) {
  const display = String(nick || '').trim();
  const pass = String(password || '');
  if (!isValidNick(display)) {
    return { ok: false, error: 'Nazwa musi mieć 2–16 znaków (litery, cyfry, spacja, - lub _).' };
  }
  if (pass.length < 4) {
    return { ok: false, error: 'Hasło musi mieć co najmniej 4 znaki.' };
  }
  if (pass.length > 64) {
    return { ok: false, error: 'Hasło może mieć maksymalnie 64 znaki.' };
  }
  const data = readAccounts();
  const key = display.toLowerCase();
  if (data[key]) {
    return { ok: false, error: 'Konto o tej nazwie już istnieje. Przejdź do logowania.' };
  }
  const salt = randomSalt();
  const now = Date.now();
  const account = {
    nick: display,
    salt,
    hash: hashPassword(pass, salt),
    createdAt: now,
    lastLogin: now,
  };
  data[key] = account;
  if (!writeJSON(ACCOUNTS_KEY, data)) {
    return { ok: false, error: 'Nie można zapisać konta — pamięć urządzenia jest niedostępna.' };
  }
  return { ok: true, account: publicAccount(account) };
}

export function loginAccount(nick, password) {
  const display = String(nick || '').trim();
  const pass = String(password || '');
  if (!isValidNick(display)) {
    return { ok: false, error: 'Podaj nazwę konta (2–16 znaków).' };
  }
  if (!pass) {
    return { ok: false, error: 'Podaj hasło do konta.' };
  }
  const data = readAccounts();
  const key = display.toLowerCase();
  const account = data[key];
  if (!account) {
    return { ok: false, error: 'Nie znaleziono konta o tej nazwie. Utwórz nowe konto w zakładce Rejestracja.' };
  }
  if (hashPassword(pass, account.salt) !== account.hash) {
    return { ok: false, error: 'Nieprawidłowe hasło. Spróbuj ponownie.' };
  }
  account.lastLogin = Date.now();
  writeJSON(ACCOUNTS_KEY, data);
  return { ok: true, account: publicAccount(account) };
}

function publicAccount(account) {
  return { nick: account.nick, createdAt: account.createdAt, lastLogin: account.lastLogin, admin: account.nick === 'Kuba' };
}

export function createGuestProfile() {
  return { nick: GUEST_NICK, guest: true, admin: false, createdAt: Date.now(), lastLogin: Date.now() };
}

export function accountSaveKey(nick) {
  return `${SAVE_PREFIX}${String(nick || '').trim().toLowerCase()}`;
}

export function readLastNick() {
  try { return localStorage.getItem(LAST_NICK_KEY) || ''; } catch { return ''; }
}

export function rememberNick(nick) {
  try { localStorage.setItem(LAST_NICK_KEY, String(nick || '').trim()); } catch { /* ignore */ }
}

export function getAccountSaveRaw(nick) {
  return readJSON(accountSaveKey(nick), null);
}
