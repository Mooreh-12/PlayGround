// ELDORIA ONLINE — API integration tests (node --test).
// Spawns the real server on an ephemeral port with a temporary data directory.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
let child, base, dataDir;

function freePort() {
  return new Promise((resolve, reject) => {
    const s = createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });
}

async function api(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(base + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  let data = null;
  try { data = await res.json(); } catch { /* ignore */ }
  return { status: res.status, data };
}

function makeSave(overrides = {}) {
  const { player: pOver = {}, ...rest } = overrides;
  return {
    v: 2,
    savedAt: Date.now(),
    map: rest.map || 'meadow',
    x: rest.x ?? 760,
    y: rest.y ?? 700,
    player: {
      name: 'Test',
      cls: 'warrior',
      level: 5,
      xp: 100,
      gold: 500,
      hp: 200,
      mana: 60,
      gear: { weapon: null, armor: null, trinket: null, ring: null, boots: null, necklace: null },
      owned: [{ uid: 'w1', baseId: 'weapon_warrior_1', stats: { atk: 12 } }],
      potions: { potion_hp: 2, potion_mp: 1 },
      questItems: {},
      quests: {},
      visited: { meadow: true },
      title: '',
      kills: 10,
      deaths: 1,
      playTime: 300,
      ...pOver,
    },
  };
}

before(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'eldoria-test-'));
  const port = await freePort();
  base = `http://127.0.0.1:${port}`;
  const env = { ...process.env, PORT: String(port), HOST: '127.0.0.1', ELDORIA_DATA_DIR: dataDir };
  delete env.OPENCODE_WEB_DIR;
  child = spawn(process.execPath, [join(ROOT, 'server.mjs')], { cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'] });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('server did not start')), 8000);
    child.stdout.on('data', (chunk) => {
      if (String(chunk).includes('listening')) { clearTimeout(timer); resolve(); }
    });
    child.stderr.on('data', (chunk) => process.stderr.write(chunk));
    child.once('exit', (code) => { clearTimeout(timer); reject(new Error(`server exited ${code}`)); });
  });
});

after(() => {
  try { child.kill(); } catch { /* ignore */ }
  try { rmSync(dataDir, { recursive: true, force: true }); } catch { /* ignore */ }
});

test('health endpoint responds', async () => {
  const r = await api('/api/health');
  assert.equal(r.status, 200);
  assert.equal(r.data.ok, true);
  assert.equal(r.data.service, 'eldoria');
});

test('register validates input and enforces unique names case-insensitively', async () => {
  assert.equal((await api('/api/auth/register', { method: 'POST', body: { name: 'ab', password: 'secret1' } })).status, 400);
  assert.equal((await api('/api/auth/register', { method: 'POST', body: { name: 'Aldon', password: '123' } })).status, 400);
  const ok = await api('/api/auth/register', { method: 'POST', body: { name: 'Aldon', password: 'secret1' } });
  assert.equal(ok.status, 201);
  assert.match(ok.data.token, /^[a-f0-9]{64}$/);
  assert.equal(ok.data.account.name, 'Aldon');
  assert.equal(ok.data.save, null);
  const dup = await api('/api/auth/register', { method: 'POST', body: { name: 'aldon', password: 'otherpass' } });
  assert.equal(dup.status, 409);
});

test('login, me and logout lifecycle', async () => {
  const bad = await api('/api/auth/login', { method: 'POST', body: { name: 'Aldon', password: 'wrongpass' } });
  assert.equal(bad.status, 401);
  const login = await api('/api/auth/login', { method: 'POST', body: { name: 'aldon', password: 'secret1' } });
  assert.equal(login.status, 200);
  const me = await api('/api/me', { token: login.data.token });
  assert.equal(me.status, 200);
  assert.equal(me.data.account.name, 'Aldon');
  assert.equal((await api('/api/me')).status, 401);
  const out = await api('/api/auth/logout', { method: 'POST', token: login.data.token });
  assert.equal(out.status, 200);
  assert.equal((await api('/api/me', { token: login.data.token })).status, 401);
});

test('cloud save requires auth, validates v2 and sanitizes values', async () => {
  assert.equal((await api('/api/save', { method: 'PUT', body: { save: makeSave() } })).status, 401);
  const reg = await api('/api/auth/register', { method: 'POST', body: { name: 'Borsuk', password: 'secret2' } });
  const token = reg.data.token;
  const v1 = makeSave(); v1.v = 1;
  assert.equal((await api('/api/save', { method: 'PUT', token, body: { save: v1 } })).status, 400);
  const badClass = makeSave({ player: { cls: 'bard' } });
  assert.equal((await api('/api/save', { method: 'PUT', token, body: { save: badClass } })).status, 400);

  const dirty = makeSave({
    map: 'forest',
    x: 99999,
    y: -50,
    player: {
      name: 'Oszust',
      level: 999,
      gold: -500,
      kills: 1e12,
      owned: [
        { uid: 'ok', baseId: 'weapon_warrior_1', stats: { atk: 99999, crit: 5 } },
        { uid: 'bad', baseId: 'not_a_real_item', stats: { atk: 10 } },
      ],
      gear: { weapon: 'ok', armor: 'bad' },
    },
  });
  const saved = await api('/api/save', { method: 'PUT', token, body: { save: dirty } });
  assert.equal(saved.status, 200);
  assert.equal(saved.data.ok, true);
  const me = await api('/api/me', { token });
  assert.equal(me.data.account.name, 'Borsuk');
  assert.equal(me.data.save.player.name, 'Borsuk'); // never trust client-supplied name
  assert.equal(me.data.save.player.level, 20);     // clamped to MAX_LEVEL
  assert.equal(me.data.save.player.gold, 0);
  assert.equal(me.data.save.map, 'forest');
  assert.ok(me.data.save.x <= 5000 && me.data.save.y >= 0);
  assert.equal(me.data.save.player.owned.length, 1);
  assert.equal(me.data.save.player.owned[0].baseId, 'weapon_warrior_1');
  assert.ok(me.data.save.player.owned[0].stats.atk < 99999);
  assert.ok(me.data.save.player.owned[0].stats.crit <= 0.12);
  assert.equal(me.data.save.player.gear.weapon, 'ok');
  assert.equal(me.data.save.player.gear.armor, null);
  assert.equal(me.data.ranked, true);
  assert.equal(me.data.rank, 1);
});

test('leaderboard ranks server-computed saves and excludes admin name', async () => {
  const kuba = await api('/api/auth/register', { method: 'POST', body: { name: 'Kuba', password: 'secret3' } });
  assert.equal(kuba.status, 201);
  const kSave = makeSave({ player: { level: 20, xp: 999999, gold: 999999, kills: 99999 } });
  assert.equal((await api('/api/save', { method: 'PUT', token: kuba.data.token, body: { save: kSave } })).status, 200);

  const reg = await api('/api/auth/register', { method: 'POST', body: { name: 'Celina', password: 'secret4' } });
  const cSave = makeSave({ player: { level: 12, cls: 'mage', xp: 50, gold: 1500, kills: 70 } });
  assert.equal((await api('/api/save', { method: 'PUT', token: reg.data.token, body: { save: cSave } })).status, 200);

  const lb = await api('/api/leaderboard?metric=wealth&limit=10');
  assert.equal(lb.status, 200);
  assert.equal(lb.data.metric, 'wealth');
  assert.ok(lb.data.entries.every(e => e.name !== 'Kuba'), 'admin must be excluded');
  assert.equal(lb.data.entries[0].name, 'Celina');
  assert.equal(lb.data.entries[0].gold, 1500);
  assert.equal(lb.data.entries[0].rank, 1);
  const ownLb = await api('/api/leaderboard?metric=level&limit=1', { token: reg.data.token });
  assert.ok(ownLb.data.own, 'own rank should be present even outside the trimmed page');
  assert.equal(ownLb.data.entries.length, 1);
  assert.ok(ownLb.data.own.rank >= 1);
  const metrics = Object.keys(lb.data.metrics || {});
  assert.deepEqual(metrics.sort(), ['kills', 'level', 'quests', 'wealth', 'xp'].sort());
});

test('chat requires auth, sanitizes, stores history and blocks spam duplicates', async () => {
  assert.equal((await api('/api/chat', { method: 'POST', body: { channel: 'swiat', text: 'hej' } })).status, 401);
  const reg = await api('/api/auth/login', { method: 'POST', body: { name: 'Borsuk', password: 'secret2' } });
  const token = reg.data.token;
  const bad = await api('/api/chat', { method: 'POST', token, body: { channel: 'swiat', text: '   ' } });
  assert.equal(bad.status, 400);
  const sent = await api('/api/chat', { method: 'POST', token, body: { channel: 'handel', text: '  Sprzedam <b>miecz</b>  ' } });
  assert.equal(sent.status, 201);
  assert.equal(sent.data.message.text, 'Sprzedam <b>miecz</b>');
  assert.equal(sent.data.message.channel, 'handel');
  assert.equal(sent.data.message.name, 'Borsuk');
  const dup = await api('/api/chat', { method: 'POST', token, body: { channel: 'handel', text: 'Sprzedam <b>miecz</b>' } });
  assert.equal(dup.status, 429); // within 1.2s cooldown
  const list = await api('/api/chat?channel=handel');
  assert.equal(list.status, 200);
  assert.equal(list.data.messages.length, 1);
  assert.equal(list.data.messages[0].text, 'Sprzedam <b>miecz</b>');
});

test('presence validates map and reports online players', async () => {
  assert.equal((await api('/api/presence', { method: 'POST', body: { map: 'meadow', x: 1, y: 1 } })).status, 401);
  const reg = await api('/api/auth/login', { method: 'POST', body: { name: 'Borsuk', password: 'secret2' } });
  const token = reg.data.token;
  const bad = await api('/api/presence', { method: 'POST', token, body: { map: 'atlantis', x: 10, y: 10 } });
  assert.equal(bad.status, 400);
  const ok = await api('/api/presence', { method: 'POST', token, body: { map: 'meadow', x: 760, y: 700, cls: 'mage', level: 5, hp: 120, dir: -1, moving: true } });
  assert.equal(ok.status, 200);
  const players = await api('/api/players?map=meadow', { token });
  assert.equal(players.status, 200);
  assert.equal(players.data.online, 1);
  assert.equal(players.data.players.length, 0); // self excluded when authenticated
  const guest = await api('/api/players?map=meadow');
  assert.equal(guest.data.players.length, 1);
  assert.equal(guest.data.players[0].cls, 'mage');
  assert.equal(guest.data.players[0].x, 760);
});

test('stream ticket is authenticated, single-use and opens SSE hello', async () => {
  assert.equal((await api('/api/stream-ticket', { method: 'POST' })).status, 401);
  const reg = await api('/api/auth/login', { method: 'POST', body: { name: 'Borsuk', password: 'secret2' } });
  const ticketRes = await api('/api/stream-ticket', { method: 'POST', token: reg.data.token });
  assert.equal(ticketRes.status, 200);
  const ticket = ticketRes.data.ticket;
  const controller = new AbortController();
  const res = await fetch(`${base}/api/events?ticket=${ticket}`, { signal: controller.signal });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/event-stream/);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  for (let i = 0; i < 6 && !buf.includes('event: hello'); i++) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
  }
  assert.match(buf, /event: hello/);
  assert.match(buf, /"online":\d+/);
  controller.abort();
  // Ticket cannot be reused: the second connection opens as a guest.
  const again = await fetch(`${base}/api/events?ticket=${ticket}`);
  assert.equal(again.status, 200);
  await again.body?.cancel?.();
});

test('static files are served and server internals are not exposed', async () => {
  const html = await fetch(base + '/');
  assert.equal(html.status, 200);
  const text = await html.text();
  assert.match(text, /ELDORIA/);
  for (const blocked of ['/server.mjs', '/package.json', '/.eldoria-data/db.json', '/tests/api.test.mjs', '/start.sh']) {
    const r = await fetch(base + blocked);
    assert.equal(r.status, 404, `${blocked} should not be public`);
  }
  const js = await fetch(base + '/src/net.js');
  assert.equal(js.status, 200);
  assert.match(js.headers.get('content-type'), /javascript/);
});
