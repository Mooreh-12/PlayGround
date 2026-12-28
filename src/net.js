// ELDORIA ONLINE — client for the authenticated community backend.
// Handles accounts, cloud saves, presence, chat, leaderboard and SSE events.
// Guests can still read the leaderboard and public chat; every write requires
// a session token issued by the server.

const TOKEN_KEY = 'eldoria_token_v1';
const CHANNELS = ['swiat', 'kraina', 'handel', 'gildia'];
const RECONNECT_MS = 5000;

export class NetClient {
  constructor() {
    this.token = '';
    this.account = null;
    this.leaderboard = { metric: 'level', label: '', total: 0, entries: [], own: null, metrics: {} };
    this.presence = { online: 0, byMap: {}, players: [], at: 0 };
    this.chat = [];
    this.chatChannel = 'swiat';
    this.connected = false;
    this.streamState = 'off';
    this.lastError = '';
    this._listeners = new Map();
    this._stream = null;
    this._reconnectTimer = null;
    this._presenceTimer = null;
    this._presenceFn = null;
    this._presenceBusy = false;
    this._saveTimer = null;
    this._pendingSave = null;
    this._saving = false;
    try { this.token = localStorage.getItem(TOKEN_KEY) || ''; } catch { /* private mode */ }
  }

  // ── tiny event emitter ──────────────────────────────────────
  on(event, cb) {
    if (!this._listeners.has(event)) this._listeners.set(event, new Set());
    this._listeners.get(event).add(cb);
    return () => this._listeners.get(event)?.delete(cb);
  }

  emit(event, data) {
    const set = this._listeners.get(event);
    if (!set) return;
    for (const cb of [...set]) {
      try { cb(data); } catch (err) { console.error('Eldoria net listener error', err); }
    }
  }

  // ── HTTP ────────────────────────────────────────────────────
  async api(path, { method = 'GET', body, auth = true, keepalive = false } = {}) {
    const headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (auth && this.token) headers.Authorization = `Bearer ${this.token}`;
    let res;
    try {
      res = await fetch(path, {
        method, headers, cache: 'no-store', keepalive,
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch {
      const err = new Error('Brak połączenia z serwerem Eldorii.');
      err.status = 0;
      throw err;
    }
    let data = null;
    try { data = await res.json(); } catch { /* non-json */ }
    if (!res.ok) {
      const err = new Error(data?.error || `Błąd serwera (${res.status}).`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  _setToken(token) {
    this.token = token || '';
    try {
      if (this.token) localStorage.setItem(TOKEN_KEY, this.token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch { /* ignore */ }
  }

  _setSession(data) {
    this._setToken(data.token);
    this.account = data.account || null;
    this.lastError = '';
    this.emit('auth', this.account);
  }

  clearSession() {
    this._setToken('');
    this.account = null;
    this.connected = false;
    this.emit('auth', null);
  }

  // ── auth ────────────────────────────────────────────────────
  async restore() {
    if (!this.token) return null;
    try {
      const data = await this.api('/api/me');
      this.account = data.account;
      this.emit('auth', this.account);
      this.connectStream();
      return data;
    } catch (err) {
      if (err.status === 401) this.clearSession();
      return null;
    }
  }

  async register(name, password) {
    const data = await this.api('/api/auth/register', { method: 'POST', auth: false, body: { name, password } });
    this._setSession(data);
    this.connectStream();
    return data;
  }

  async login(name, password) {
    const data = await this.api('/api/auth/login', { method: 'POST', auth: false, body: { name, password } });
    this._setSession(data);
    this.connectStream();
    return data;
  }

  async logout() {
    this.stopPresence();
    this.disconnectStream();
    try { if (this.token) await this.api('/api/auth/logout', { method: 'POST' }); } catch { /* offline logout still clears local session */ }
    this.clearSession();
  }

  // ── cloud save ──────────────────────────────────────────────
  queueSave(save, delay = 900) {
    if (!this.token || !save) return;
    this._pendingSave = save;
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => {
      this._saveTimer = null;
      this._flushSave();
    }, delay);
  }

  async flushSaveNow() {
    if (this._saveTimer) { clearTimeout(this._saveTimer); this._saveTimer = null; }
    await this._flushSave();
  }

  async _flushSave() {
    if (this._saving || !this._pendingSave || !this.token) return;
    const save = this._pendingSave;
    this._pendingSave = null;
    this._saving = true;
    try {
      const data = await this.api('/api/save', { method: 'PUT', body: { save } });
      this.emit('saved', data);
    } catch (err) {
      if (err.status === 409 && err.data?.save) {
        this.emit('cloudConflict', err.data.save);
      } else if (err.status === 401) {
        this.clearSession();
        this.emit('saveError', err);
      } else {
        this.emit('saveError', err);
      }
    } finally {
      this._saving = false;
      if (this._pendingSave && this.token) this._flushSave();
    }
  }

  // ── leaderboard & chat (public reads) ───────────────────────
  async fetchLeaderboard(metric = 'level') {
    const data = await this.api(`/api/leaderboard?metric=${encodeURIComponent(metric)}&limit=50`, { auth: !!this.token });
    this.leaderboard = data;
    this.emit('leaderboard', data);
    return data;
  }

  async fetchChat(channel = 'swiat') {
    const ch = CHANNELS.includes(channel) ? channel : 'swiat';
    const data = await this.api(`/api/chat?channel=${ch}&limit=60`, { auth: false });
    this._mergeMessages(data.messages || []);
    this.emit('chatlog', { channel: ch });
    return data.messages || [];
  }

  async sendChat(channel, text) {
    const data = await this.api('/api/chat', { method: 'POST', body: { channel, text } });
    if (data?.message) this._mergeMessages([data.message]);
    return data?.message;
  }

  _mergeMessages(list) {
    const byId = new Map(this.chat.map(m => [m.id, m]));
    for (const m of list) if (m && m.id) byId.set(m.id, m);
    this.chat = [...byId.values()].sort((a, b) => a.id - b.id).slice(-200);
  }

  // ── presence ────────────────────────────────────────────────
  async fetchPlayers() {
    const data = await this.api('/api/players', { auth: !!this.token });
    const prev = this.presence || {};
    this.presence = {
      online: data.online || 0,
      byMap: data.byMap || {},
      players: data.players || [],
      at: data.at || Date.now(),
      _partial: true,
      _mergedAt: prev._mergedAt,
    };
    this.emit('presence', this.presence);
    return this.presence;
  }

  startPresence(getPayload) {
    if (!this.token || typeof getPayload !== 'function') return;
    this._presenceFn = getPayload;
    this.stopPresence();
    this._presenceFn = getPayload;
    this._pushPresence();
    this._presenceTimer = setInterval(() => this._pushPresence(), 1600);
  }

  stopPresence() {
    if (this._presenceTimer) clearInterval(this._presenceTimer);
    this._presenceTimer = null;
    this._presenceFn = null;
  }

  async _pushPresence() {
    if (this._presenceBusy || !this._presenceFn || !this.token) return;
    let payload;
    try { payload = this._presenceFn(); } catch { return; }
    if (!payload) return;
    this._presenceBusy = true;
    try {
      await this.api('/api/presence', { method: 'POST', body: payload });
    } catch { /* transient — next tick retries */ }
    finally { this._presenceBusy = false; }
  }

  // ── realtime stream (SSE with single-use ticket) ────────────
  async connectStream() {
    if (!this.token || this._stream || this._reconnectTimer) return;
    this.streamState = 'connecting';
    this.emit('connection', this.streamState);
    let ticket;
    try {
      const data = await this.api('/api/stream-ticket', { method: 'POST' });
      ticket = data.ticket;
    } catch (err) {
      this.streamState = 'offline';
      this.emit('connection', this.streamState);
      if (err.status === 401) { this.clearSession(); return; }
      this._scheduleReconnect();
      return;
    }
    if (!this.token) return;
    let es;
    try { es = new EventSource(`/api/events?ticket=${encodeURIComponent(ticket)}`); }
    catch { this._scheduleReconnect(); return; }
    this._stream = es;
    es.addEventListener('hello', (ev) => {
      try {
        const snap = JSON.parse(ev.data);
        this.presence = snap;
        this.connected = true;
        this.streamState = 'online';
        this.emit('presence', snap);
        this.emit('connection', this.streamState);
      } catch { /* ignore malformed frame */ }
    });
    es.addEventListener('presence', (ev) => {
      try {
        const snap = JSON.parse(ev.data);
        this.presence = snap;
        this.emit('presence', snap);
      } catch { /* ignore */ }
    });
    es.addEventListener('chat', (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        this._mergeMessages([msg]);
        this.emit('chat', msg);
      } catch { /* ignore */ }
    });
    es.addEventListener('leaderboard', (ev) => {
      try {
        const data = JSON.parse(ev.data);
        // Only patch the cached board when it matches the viewed metric.
        if (data && this.leaderboard.metric === 'level') {
          const cur = this.leaderboard;
          const own = cur.own;
          this.leaderboard = { ...cur, entries: data.entries || cur.entries, own };
          this.emit('leaderboard', this.leaderboard);
        }
      } catch { /* ignore */ }
    });
    es.onerror = () => {
      if (this._stream !== es) return;
      try { es.close(); } catch { /* ignore */ }
      this._stream = null;
      this.connected = false;
      this.streamState = 'reconnecting';
      this.emit('connection', this.streamState);
      this._scheduleReconnect();
    };
  }

  _scheduleReconnect() {
    if (this._reconnectTimer || !this.token) return;
    this._reconnectTimer = setTimeout(() => {
      this._reconnectTimer = null;
      if (this.token) this.connectStream();
    }, RECONNECT_MS);
  }

  disconnectStream() {
    if (this._reconnectTimer) clearTimeout(this._reconnectTimer);
    this._reconnectTimer = null;
    if (this._stream) { try { this._stream.close(); } catch { /* ignore */ } }
    this._stream = null;
    this.connected = false;
    this.streamState = 'off';
  }
}

export const CHAT_CHANNELS = CHANNELS;
export const net = new NetClient();
