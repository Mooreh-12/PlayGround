const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer, WebSocket } = require('ws');

const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.resolve(__dirname, 'dist');
const rooms = new Map();

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json'
};

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent((req.url || '/').split('?')[0]);
  let file = path.join(DIST_DIR, pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, ''));
  if (!file.startsWith(DIST_DIR)) { res.writeHead(403); res.end('Forbidden'); return; }
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) { file = path.join(DIST_DIR, 'index.html'); }
    fs.readFile(file, (readErr, data) => {
      if (readErr) { res.writeHead(404); res.end('Not found'); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  });
});

const wss = new WebSocketServer({ server });

function code() {
  let value;
  do { value = String(Math.floor(100000 + Math.random() * 900000)); } while (rooms.has(value));
  return value;
}

function publicState(room) {
  return {
    code: room.code, phase: room.phase,
    players: room.players.map(p => ({ name: p.name })),
    host: room.players[0]?.name || '', scores: room.scores,
    index: room.index, current: room.current, seconds: room.seconds,
    level: room.level, selected: room.selected, total: room.indices.length,
    finished: room.phase === 'finished'
  };
}

function send(ws, type, data = {}) {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type, ...data }));
}

function broadcast(room, type, extra = {}) {
  for (const player of room.players) send(player.ws, type, { state: publicState(room), ...extra });
}

function cleanRoom(room) {
  if (room.timer) clearInterval(room.timer);
  rooms.delete(room.code);
}

function startTimer(room) {
  if (room.timer) clearInterval(room.timer);
  room.timer = setInterval(() => {
    if (room.phase !== 'playing' || room.selected !== null) return;
    room.seconds = Math.max(0, room.seconds - 1);
    if (room.seconds === 0) {
      room.selected = -1;
      broadcast(room, 'answer', { state: publicState(room), i: -1, timeout: true });
    } else broadcast(room, 'tick', { state: publicState(room) });
  }, 1000);
}

wss.on('connection', ws => {
  ws.roomCode = null;
  ws.playerIndex = null;

  ws.on('message', raw => {
    let msg;
    try { msg = JSON.parse(String(raw)); } catch { send(ws, 'error', { message: 'Nieprawidłowa wiadomość.' }); return; }

    if (msg.type === 'create') {
      const roomCode = code();
      const room = { code: roomCode, players: [{ ws, name: String(msg.name || 'Gracz 1').slice(0, 16) }], phase: 'lobby', scores: [0, 0], index: 0, current: 0, seconds: Number(msg.level) || 20, level: Number(msg.level) || 20, selected: null, indices: [], answers: [], timer: null };
      rooms.set(roomCode, room); ws.roomCode = roomCode; ws.playerIndex = 0;
      send(ws, 'roomCreated', { state: publicState(room) });
      return;
    }

    if (msg.type === 'join') {
      const roomCode = String(msg.code || '').replace(/\D/g, '').slice(0, 6);
      const room = rooms.get(roomCode);
      if (!room) { send(ws, 'error', { message: 'Nie znaleziono pokoju o tym kodzie.' }); return; }
      if (room.phase !== 'lobby') { send(ws, 'error', { message: 'Ta gra już się rozpoczęła.' }); return; }
      if (room.players.length >= 2) { send(ws, 'error', { message: 'Pokój jest pełny.' }); return; }
      room.players.push({ ws, name: String(msg.name || 'Gracz 2').slice(0, 16) });
      ws.roomCode = roomCode; ws.playerIndex = room.players.length - 1;
      broadcast(room, 'roomUpdated');
      return;
    }

    const room = rooms.get(ws.roomCode);
    if (!room) { send(ws, 'error', { message: 'Nie jesteś w pokoju.' }); return; }

    if (msg.type === 'start' && ws.playerIndex === 0 && room.phase === 'lobby' && room.players.length === 2) {
      room.indices = Array.isArray(msg.indices) ? msg.indices.slice(0, 20) : [];
      room.answers = Array.isArray(msg.answers) ? msg.answers.slice(0, 20) : [];
      room.level = Number(msg.level) || 20;
      room.seconds = room.level;
      room.index = 0; room.current = 0; room.selected = null; room.scores = [0, 0]; room.phase = 'playing';
      broadcast(room, 'gameStarted');
      startTimer(room);
      return;
    }

    if (msg.type === 'answer' && room.phase === 'playing' && ws.playerIndex === room.current && room.selected === null) {
      const i = Number(msg.i);
      room.selected = i;
      if (i === room.answers[room.index]) room.scores[room.current] += 100 + room.seconds * 5;
      broadcast(room, 'answer', { i, timeout: i === -1 });
      return;
    }

    if (msg.type === 'next' && room.phase === 'playing' && room.selected !== null) {
      room.index += 1;
      if (room.index >= room.indices.length) {
        room.phase = 'finished';
        if (room.timer) clearInterval(room.timer);
        broadcast(room, 'finished');
      } else {
        room.current = (room.current + 1) % 2;
        room.selected = null;
        room.seconds = room.level;
        broadcast(room, 'question');
        startTimer(room);
      }
    }
  });

  ws.on('close', () => {
    const room = rooms.get(ws.roomCode);
    if (!room) return;
    if (room.phase === 'lobby') {
      room.players = room.players.filter(p => p.ws !== ws);
      if (room.players.length) broadcast(room, 'roomUpdated');
      else cleanRoom(room);
    } else {
      broadcast(room, 'peerDisconnected', { message: 'Drugi gracz rozłączył się.' });
    }
  });
});

server.listen(PORT, '0.0.0.0', () => console.log(`Polska Quiz działa na porcie ${PORT}`));
