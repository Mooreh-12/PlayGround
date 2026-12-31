/* NEONOWY KURIER — serwer gry: statyki + pokój online (long-poll HTTP, bez zależności) */
import { createServer } from 'node:http';
import { createHash, randomInt } from 'node:crypto';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const LONG_POLL_MS = 9000;
const PRESENCE_TIMEOUT = 16000;
const CHALLENGE_TTL = 20000;
const MATCH_RESOLVE_DELAY = 320;
const VEHICLES = new Set(['bike', 'skuter', 'taxi', 'van', 'sport', 'phantom']);

const players = new Map();
const challenges = new Map();
const matches = new Map();
let challengeSeq = 1;
let matchSeq = 1;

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
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8'
};

// ── pomocnicze HTTP ────────────────────────────────────────
function sendJson(res, status, data) {
  if (res.writableEnded || res.destroyed) return;
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

function readJson(req) {
  return new Promise((resolvePromise, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 32768) {
        reject(Object.assign(new Error('Payload too large'), { http: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = chunks.length ? Buffer.concat(chunks).toString('utf8') : '{}';
        const data = JSON.parse(raw);
        if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('bad json');
        resolvePromise(data);
      } catch (err) {
        reject(Object.assign(new Error('Bad JSON'), { http: 400 }));
      }
    });
    req.on('error', reject);
  });
}

// ── model graczy ───────────────────────────────────────────
function publicId(token) {
  return createHash('sha256').update(String(token)).digest('hex').slice(0, 12);
}

function cleanToken(value) {
  if (typeof value !== 'string') return null;
  const token = value.trim();
  if (token.length < 8 || token.length > 96 || !/^[a-zA-Z0-9_-]+$/.test(token)) return null;
  return token;
}

function cleanName(value) {
  const raw = typeof value === 'string' ? value : '';
  const name = raw.replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18);
  return name || 'Kurier';
}

function cleanVehicle(value) {
  return VEHICLES.has(value) ? value : 'bike';
}

function cleanNumber(value, fallback = 0, max = 1e9) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(max, n));
}

function publicPlayer(p) {
  return { id: p.id, name: p.name, vehicleId: p.vehicleId };
}

function effectiveStatus(p) {
  if (p.matchId) return 'duel';
  if (p.busy) return 'playing';
  if (p.incoming || p.outgoing) return 'waiting';
  return 'idle';
}

function lobbySnapshot() {
  return Array.from(players.values()).map((p) => ({
    id: p.id,
    name: p.name,
    vehicleId: p.vehicleId,
    status: effectiveStatus(p)
  }));
}

function createPlayer(token, name, vehicleId) {
  const p = {
    token,
    id: publicId(token),
    name: cleanName(name),
    vehicleId: cleanVehicle(vehicleId),
    busy: false,
    seq: 0,
    queue: [],
    waiter: null,
    lastSeen: Date.now(),
    joinedAt: Date.now(),
    incoming: null,
    outgoing: null,
    matchId: null
  };
  players.set(token, p);
  return p;
}

function push(p, type, data = {}) {
  if (!p) return;
  p.seq++;
  p.queue.push({ seq: p.seq, type, ...data });
  if (p.queue.length > 500) p.queue.splice(0, p.queue.length - 500);
  flushWaiter(p);
}

function flushWaiter(p) {
  const w = p.waiter;
  if (!w) return;
  p.waiter = null;
  clearTimeout(w.timer);
  if (w.res.writableEnded || w.res.destroyed) return;
  sendJson(w.res, 200, {
    ok: true,
    seq: p.seq,
    you: p.id,
    events: p.queue.filter((ev) => ev.seq > w.since),
    lobby: lobbySnapshot(),
    count: players.size,
    now: Date.now()
  });
}

function broadcastLobby() {
  const playersList = lobbySnapshot();
  const count = players.size;
  for (const p of players.values()) push(p, 'lobby', { players: playersList, count });
}

function findPlayerById(id) {
  for (const p of players.values()) if (p.id === id) return p;
  return null;
}

// ── zaproszenia ────────────────────────────────────────────
function clearChallenge(id) {
  const ch = challenges.get(id);
  if (!ch) return null;
  challenges.delete(id);
  clearTimeout(ch.timer);
  const from = players.get(ch.fromToken);
  const to = players.get(ch.toToken);
  if (from && from.outgoing && from.outgoing.id === id) from.outgoing = null;
  if (to && to.incoming && to.incoming.id === id) to.incoming = null;
  return ch;
}

function challengePayload(ch) {
  const from = players.get(ch.fromToken);
  const to = players.get(ch.toToken);
  return {
    id: ch.id,
    expiresAt: ch.expiresAt,
    from: from ? publicPlayer(from) : null,
    to: to ? publicPlayer(to) : null
  };
}

function expireChallenge(id) {
  const ch = clearChallenge(id);
  if (!ch) return;
  const from = players.get(ch.fromToken);
  const to = players.get(ch.toToken);
  push(from, 'challenge-failed', { challengeId: id, reason: 'expired' });
  push(to, 'challenge-closed', { challengeId: id, reason: 'expired' });
  broadcastLobby();
}

function cancelOutgoing(from, reason) {
  const ch = from && from.outgoing;
  if (!ch) return null;
  const clean = clearChallenge(ch.id) || ch;
  const to = players.get(clean.toToken);
  push(to, 'challenge-closed', { challengeId: clean.id, reason });
  push(from, 'challenge-failed', { challengeId: clean.id, reason, toName: to ? to.name : '' });
  return clean;
}

function declineIncoming(to, reason) {
  const ch = to && to.incoming;
  if (!ch) return null;
  const clean = clearChallenge(ch.id) || ch;
  const from = players.get(clean.fromToken);
  push(from, 'challenge-failed', { challengeId: clean.id, reason, byName: to.name });
  push(to, 'challenge-closed', { challengeId: clean.id, reason });
  return clean;
}

function createChallenge(from, to) {
  const id = `c${challengeSeq++}`;
  const expiresAt = Date.now() + CHALLENGE_TTL;
  const ch = { id, fromToken: from.token, toToken: to.token, expiresAt, timer: null };
  ch.timer = setTimeout(() => expireChallenge(id), CHALLENGE_TTL);
  challenges.set(id, ch);
  from.outgoing = ch;
  to.incoming = ch;
  push(from, 'challenge-sent', {
    challenge: { id, expiresAt, to: publicPlayer(to) }
  });
  push(to, 'challenge', {
    challenge: { id, expiresAt, from: publicPlayer(from) }
  });
  broadcastLobby();
}

// ── pojedynki ──────────────────────────────────────────────
function matchPayload(match, forPlayer) {
  const oppToken = match.participants.find((t) => t !== forPlayer.token);
  const opp = match.states.get(oppToken);
  return {
    id: match.id,
    seed: match.seed,
    startAt: match.startAt,
    opponent: opp ? { id: opp.id, name: opp.name, vehicleId: opp.vehicleId } : null
  };
}

function startMatch(from, to) {
  const id = `m${matchSeq++}`;
  const states = new Map();
  for (const p of [from, to]) {
    states.set(p.token, {
      token: p.token, id: p.id, name: p.name, vehicleId: p.vehicleId,
      dist: 0, score: 0, lives: 3, finished: false, finishedAt: 0
    });
  }
  const match = {
    id,
    seed: randomInt(1, 0x7fffffff),
    startAt: Date.now() + 3400,
    participants: [from.token, to.token],
    states,
    ended: false,
    endTimer: null
  };
  from.matchId = id;
  to.matchId = id;
  matches.set(id, match);
  push(from, 'match-start', { match: matchPayload(match, from) });
  push(to, 'match-start', { match: matchPayload(match, to) });
  broadcastLobby();
  return match;
}

function finishSnapshot(match) {
  return match.participants.map((token) => {
    const s = match.states.get(token);
    return {
      id: s.id, name: s.name, vehicleId: s.vehicleId,
      dist: Math.floor(s.dist), score: Math.floor(s.score),
      lives: s.lives, finished: !!s.finished
    };
  });
}

function endMatch(match, winnerToken, reason) {
  if (!match || match.ended) return;
  match.ended = true;
  clearTimeout(match.endTimer);
  matches.delete(match.id);
  const payloadPlayers = finishSnapshot(match);
  for (const token of match.participants) {
    const p = players.get(token);
    if (!p) continue;
    if (p.matchId === match.id) p.matchId = null;
    push(p, 'match-end', {
      matchId: match.id,
      winnerId: winnerToken ? publicId(winnerToken) : null,
      reason,
      players: payloadPlayers
    });
  }
  broadcastLobby();
}

function resolveMatch(match) {
  if (!match || match.ended) return;
  const finished = match.participants
    .map((t) => match.states.get(t))
    .filter((s) => s.finished);
  if (!finished.length) return;
  if (finished.length === 1) {
    const winnerToken = match.participants.find((t) => t !== finished[0].token);
    endMatch(match, winnerToken || null, 'finished');
    return;
  }
  const [a, b] = finished;
  let winnerToken = null;
  if (a.score > b.score) winnerToken = a.token;
  else if (b.score > a.score) winnerToken = b.token;
  endMatch(match, winnerToken, 'finished');
}

function handleProgress(p, body) {
  const match = matches.get(body.matchId);
  if (!match || match.ended) return { ok: true, stale: true, now: Date.now() };
  const state = match.states.get(p.token);
  if (!state) return { ok: false, error: 'not-in-match', now: Date.now() };
  const wasFinished = state.finished;
  if (!wasFinished) {
    state.dist = Math.max(state.dist, cleanNumber(body.dist, state.dist, 1e7));
    state.score = Math.max(state.score, cleanNumber(body.score, state.score, 1e9));
    if (Number.isFinite(Number(body.lives))) state.lives = Math.max(0, Math.min(3, Math.floor(Number(body.lives))));
    if (body.finished === true) {
      state.finished = true;
      state.finishedAt = Date.now();
    }
  }
  const oppToken = match.participants.find((t) => t !== p.token);
  const opponent = players.get(oppToken);
  if (opponent) {
    push(opponent, 'progress', {
      matchId: match.id,
      player: {
        id: p.id,
        dist: Math.floor(state.dist),
        score: Math.floor(state.score),
        lives: state.lives,
        finished: state.finished
      }
    });
  }
  if (state.finished && !wasFinished) {
    if (!match.endTimer) {
      match.endTimer = setTimeout(() => {
        match.endTimer = null;
        resolveMatch(match);
      }, MATCH_RESOLVE_DELAY);
    }
  }
  return { ok: true, now: Date.now() };
}

function removePlayer(p) {
  if (!p || players.get(p.token) !== p) return;
  players.delete(p.token);

  if (p.waiter) {
    const w = p.waiter;
    p.waiter = null;
    clearTimeout(w.timer);
    if (!w.res.writableEnded && !w.res.destroyed) {
      sendJson(w.res, 200, { ok: true, seq: p.seq, you: p.id, events: [], now: Date.now(), gone: true });
    }
  }

  if (p.incoming) declineIncoming(p, 'offline');
  if (p.outgoing) cancelOutgoing(p, 'offline');

  if (p.matchId) {
    const match = matches.get(p.matchId);
    if (match && !match.ended) {
      const oppToken = match.participants.find((t) => t !== p.token);
      endMatch(match, oppToken || null, 'disconnect');
    }
    p.matchId = null;
  }
  broadcastLobby();
}

// ── endpointy API ──────────────────────────────────────────
function applyPresence(p, body, fresh) {
  p.lastSeen = Date.now();
  const name = body.name === undefined ? p.name : cleanName(body.name);
  const vehicleId = body.vehicleId === undefined ? p.vehicleId : cleanVehicle(body.vehicleId);
  const busy = body.busy === true;
  const metaChanged = p.name !== name || p.vehicleId !== vehicleId;
  const busyChanged = p.busy !== busy;
  p.name = name;
  p.vehicleId = vehicleId;
  p.busy = busy;

  if (fresh) {
    broadcastLobby();
  } else if (busy && p.outgoing) {
    cancelOutgoing(p, 'unavailable');
    broadcastLobby();
  } else if (busy && p.incoming) {
    declineIncoming(p, 'unavailable');
    broadcastLobby();
  } else if (metaChanged || busyChanged) {
    broadcastLobby();
  }
}

async function handlePoll(req, res) {
  const body = await readJson(req);
  const token = cleanToken(body.token);
  if (!token) return sendJson(res, 400, { ok: false, error: 'bad-token', now: Date.now() });

  let p = players.get(token);
  const fresh = !p;
  if (fresh) p = createPlayer(token, body.name, body.vehicleId);
  applyPresence(p, body, fresh);

  // jeśli klient ponowił poll, domknij poprzednie oczekiwanie
  if (p.waiter) flushWaiter(p);

  let since = Math.floor(cleanNumber(body.since, 0, p.seq + 1000));
  if (since > p.seq) since = 0;
  const events = p.queue.filter((ev) => ev.seq > since);
  if (events.length) {
    return sendJson(res, 200, { ok: true, seq: p.seq, you: p.id, events, lobby: lobbySnapshot(), count: players.size, now: Date.now(), fresh });
  }

  const timer = setTimeout(() => {
    if (p.waiter && p.waiter.res === res) {
      const w = p.waiter;
      p.waiter = null;
      sendJson(res, 200, {
        ok: true,
        seq: p.seq,
        you: p.id,
        events: p.queue.filter((ev) => ev.seq > w.since),
        lobby: lobbySnapshot(),
        count: players.size,
        now: Date.now()
      });
    }
  }, LONG_POLL_MS);
  p.waiter = { res, since, timer };
  res.on('close', () => {
    if (p.waiter && p.waiter.res === res) {
      p.waiter = null;
      clearTimeout(timer);
    }
  });
}

async function handleAction(req, res) {
  const body = await readJson(req);
  const token = cleanToken(body.token);
  if (!token) return sendJson(res, 400, { ok: false, error: 'bad-token', now: Date.now() });
  const p = players.get(token);
  if (!p) return sendJson(res, 200, { ok: false, error: 'unknown-player', now: Date.now() });
  p.lastSeen = Date.now();

  switch (body.type) {
    case 'challenge': {
      const target = findPlayerById(body.targetId);
      if (!target) return sendJson(res, 200, { ok: false, error: 'offline', now: Date.now() });
      if (target.token === p.token) return sendJson(res, 200, { ok: false, error: 'self', now: Date.now() });
      if (effectiveStatus(p) !== 'idle') return sendJson(res, 200, { ok: false, error: 'busy-self', now: Date.now() });
      if (effectiveStatus(target) !== 'idle') return sendJson(res, 200, { ok: false, error: 'busy-target', now: Date.now() });
      createChallenge(p, target);
      return sendJson(res, 200, { ok: true, now: Date.now() });
    }
    case 'accept': {
      const ch = p.incoming;
      if (!ch || ch.id !== body.challengeId) return sendJson(res, 200, { ok: false, error: 'stale', now: Date.now() });
      const from = players.get(ch.fromToken);
      const clean = clearChallenge(ch.id);
      if (!clean || !from) return sendJson(res, 200, { ok: false, error: 'stale', now: Date.now() });
      if (clean.expiresAt < Date.now()) {
        push(from, 'challenge-failed', { challengeId: clean.id, reason: 'expired' });
        broadcastLobby();
        return sendJson(res, 200, { ok: false, error: 'expired', now: Date.now() });
      }
      if (effectiveStatus(from) !== 'idle' || effectiveStatus(p) !== 'idle') {
        push(from, 'challenge-failed', { challengeId: clean.id, reason: 'unavailable' });
        push(p, 'challenge-closed', { challengeId: clean.id, reason: 'unavailable' });
        broadcastLobby();
        return sendJson(res, 200, { ok: false, error: 'unavailable', now: Date.now() });
      }
      startMatch(from, p);
      return sendJson(res, 200, { ok: true, now: Date.now() });
    }
    case 'decline': {
      const ch = p.incoming;
      if (!ch || ch.id !== body.challengeId) return sendJson(res, 200, { ok: false, error: 'stale', now: Date.now() });
      declineIncoming(p, 'declined');
      broadcastLobby();
      return sendJson(res, 200, { ok: true, now: Date.now() });
    }
    case 'cancel': {
      const ch = p.outgoing;
      if (!ch || ch.id !== body.challengeId) return sendJson(res, 200, { ok: false, error: 'stale', now: Date.now() });
      cancelOutgoing(p, 'cancelled');
      broadcastLobby();
      return sendJson(res, 200, { ok: true, now: Date.now() });
    }
    case 'progress': {
      const result = handleProgress(p, body);
      return sendJson(res, 200, { ...result, now: Date.now() });
    }
    case 'presence':
      applyPresence(p, body, false);
      return sendJson(res, 200, { ok: true, now: Date.now() });
    case 'forfeit': {
      const match = p.matchId ? matches.get(p.matchId) : null;
      if (!match || match.ended) return sendJson(res, 200, { ok: false, error: 'not-in-match', now: Date.now() });
      const oppToken = match.participants.find((t) => t !== p.token);
      endMatch(match, oppToken || null, 'forfeit');
      return sendJson(res, 200, { ok: true, now: Date.now() });
    }
    case 'leave':
      removePlayer(p);
      return sendJson(res, 200, { ok: true, now: Date.now() });
    case 'ping':
      return sendJson(res, 200, { ok: true, now: Date.now() });
    default:
      return sendJson(res, 200, { ok: false, error: 'bad-request', now: Date.now() });
  }
}

// ── statyki ────────────────────────────────────────────────
function serveStatic(req, res, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch { rel = '/'; }
  if (rel.endsWith('/')) rel += 'index.html';
  const abs = resolve(ROOT, '.' + rel);
  if (abs !== ROOT && !abs.startsWith(ROOT + sep)) {
    res.writeHead(403); res.end('Forbidden'); return;
  }
  if (!existsSync(abs)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Not found'); return;
  }
  let st;
  try { st = statSync(abs); } catch { res.writeHead(404); res.end('Not found'); return; }
  const file = st.isDirectory() ? join(abs, 'index.html') : abs;
  if (!existsSync(file)) { res.writeHead(404); res.end('Not found'); return; }
  let data;
  try { data = readFileSync(file); } catch { res.writeHead(404); res.end('Not found'); return; }
  const stat = statSync(file);
  res.writeHead(200, {
    'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream',
    'Content-Length': stat.size,
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff'
  });
  if (req.method === 'HEAD') res.end(); else res.end(data);
}

// ── start ──────────────────────────────────────────────────
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    const path = url.pathname.replace(/\/+$/, '') || '/';

    if (path.endsWith('/api/poll') && req.method === 'POST') return await handlePoll(req, res);
    if (path.endsWith('/api/action') && req.method === 'POST') return await handleAction(req, res);
    if (path.endsWith('/api/health')) {
      return sendJson(res, 200, { ok: true, players: players.size, matches: matches.size, challenges: challenges.size, now: Date.now() });
    }
    if (path === '/runtime-config.js') {
      const body = 'window.NK_BACKEND = true;\n';
      res.writeHead(200, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
      });
      if (req.method === 'HEAD') res.end(); else res.end(body);
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' }); res.end(); return;
    }
    return serveStatic(req, res, url.pathname);
  } catch (err) {
    const status = err && err.http ? err.http : 500;
    if (status === 500) console.error('[server]', err);
    if (!res.headersSent) sendJson(res, status, { ok: false, error: status === 500 ? 'server' : 'bad-request', now: Date.now() });
    else if (!res.writableEnded) res.end();
  }
});

setInterval(() => {
  const now = Date.now();
  for (const p of Array.from(players.values())) {
    if (now - p.lastSeen > PRESENCE_TIMEOUT) removePlayer(p);
  }
}, 2000);

server.listen(PORT, HOST, () => {
  console.log(`[neonowy-kurier] http://${HOST}:${PORT} — pokój online aktywny`);
});

function shutdown() {
  for (const p of players.values()) {
    if (p.waiter) { clearTimeout(p.waiter.timer); try { p.waiter.res.end(); } catch { /* ignore */ } }
  }
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 800).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
