/* Pikselowe Krainy — online layer: accounts, start screen, sync, premium shop, guilds, chat, world titans, leaderboard, admin panel. */
(function () {
  'use strict';
  const D = window.DATA || {};
  const I18N = window.I18N || { isEn: false, t: s => s, tr: s => s, translateTree() {}, set() {}, onChange() {} };
  const API_BASE = (window.PK_API_BASE != null ? String(window.PK_API_BASE) : '').replace(/\/$/, '');
  const TOKEN_KEY = 'pk_token';
  const ENTERED_KEY = 'pk_entered';
  const $ = id => document.getElementById(id);
  const L = (pl, en) => (I18N.isEn ? en : pl);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = id => (window.Icons ? window.Icons.html(id) : '');
  const fmt = n => (Math.round(Number(n) || 0)).toLocaleString(I18N.isEn ? 'en-US' : 'pl-PL');
  const num = n => { const v = Number(n); return isFinite(v) ? v : 0; };
  const fmtTime = sec => {
    sec = Math.max(0, Math.ceil(num(sec)));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    if (h > 0) return `${h}${L(' godz. ', 'h ')}${m}${L(' min', 'm')}`;
    if (m > 0) return `${m}${L(' min ', 'm ')}${s}${L(' s', 's')}`;
    return `${s}${L(' s', 's')}`;
  };
  const clock = ms => { const d = new Date(ms || Date.now()); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const dateStr = ms => { try { return new Date(ms || Date.now()).toLocaleDateString(I18N.isEn ? 'en-US' : 'pl-PL'); } catch (e) { return '—'; } };
  const itemName = id => {
    const it = D.ITEMS && D.ITEMS[id];
    if (!it) return id;
    return I18N.isEn ? I18N.tr(it.name) : it.name;
  };
  const toast = (text, type, ic) => { if (window.PK && PK.addToast) PK.addToast(text, { type: type || 'info', icon: ic || 'globe', ms: 3200 }); else console.log(text); };
  const log = (text, type) => { if (window.PK && PK.addLog) PK.addLog(text, type || ''); };
  const sound = t => { if (window.PK && PK.sound) PK.sound(t || 'click'); };
  const markPanel = () => { if (window.PK) PK.markDirty({ panel: true, top: true, profile: true, nav: true, mobile: true, right: true }); };
  const avatarOf = obj => {
    const P = window.PX;
    const raw = obj && (typeof obj === 'string' ? obj : obj.avatar);
    return P && P.normalizeAvatar ? P.normalizeAvatar(raw) : (raw || 'wanderer');
  };
  const avatarMini = (av, cls) => `<canvas class="avatar-mini ${cls || ''}" width="32" height="46" data-avatar-mini="${esc(avatarOf(av))}" aria-hidden="true"></canvas>`;
  function paintAvatars(root) {
    if (!root || !root.querySelectorAll) return;
    const P = window.PX; if (!P || !P.drawHero) return;
    root.querySelectorAll('canvas[data-avatar-mini]').forEach(cv => {
      const g = cv.getContext('2d'); if (!g) return;
      g.clearRect(0, 0, cv.width, cv.height);
      g.imageSmoothingEnabled = false;
      try { P.drawHero(g, cv.width / 2, cv.height, { facing: 1, scale: 2, tool: null, t: 0, bob: 0, avatar: cv.getAttribute('data-avatar-mini') }); } catch (err) { /* ignore */ }
    });
  }

  /* ---------- persisted session ---------- */
  let token = '';
  try { token = localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { token = ''; }
  let me = null;          // { id, name, admin, guildId, ... } from publicUser
  let adminFlag = false;
  let guildInfo = null;   // { id, name, tag, members }
  let crystals = 0;
  let saveRev = 1;
  let world = { mods: {}, events: [], announcement: null, online: 0, players: 0, guilds: 0, premiumPacks: [], premiumGoods: [], payments: null, titanDefs: [] };
  let authGateOpen = false;
  let authMode = 'login';
  let authError = '';
  let authBusy = false;
  let entering = false;
  let applyingRemote = false;
  let syncTimer = null, syncInFlight = false, syncPending = false, syncStatus = 'idle', syncRetry = null;
  let payMethod = '';
  let premiumOrders = [], premiumOrdersLoaded = false, premiumOrdersLoading = false, premiumOrdersSig = '';
  let lastPanelInputAt = 0;
  let chatChannel = 'world';
  let chatData = { world: [], guild: [] };
  let chatEnabled = true;
  let chatLastFetch = { world: 0, guild: 0 };
  let guildData = { myGuild: null, guilds: [] };
  let titanData = [];
  let titanAuto = false, titanAutoTimer = null, titanBusy = false;
  let leaderData = null, leaderBoard = 'level';
  let pollTimer = null;
  let adminOpen = false, adminTab = 'overview';
  let adminData = {}, adminUsers = [], adminSearch = '', adminSelected = '';
  let adminDirty = false;
  const msgCache = {};
  const busy = {};
  let onlineRefreshing = false;

  const ERRORS_PL = {
    NIEPRAWIDLOWY_NICK: 'Nick musi mieć 3–18 znaków.', NIEPRAWIDLOWE_HASLO: 'Hasło musi mieć co najmniej 4 znaki.',
    NICK_ZAJETY: 'Ten nick jest już zajęty.', BLEDNE_DANE: 'Nieprawidłowy nick lub hasło.',
    KONTO_ZABLOKOWANE: 'Konto zostało zablokowane przez administratora.', PRZERWA_TECHNICZNA: 'Trwa przerwa techniczna.',
    REJESTRACJA_ZAMKNIETA: 'Rejestracja jest chwilowo zamknięta.', IP_BLOKADA: 'Twój adres IP został zablokowany.',
    BRAK_TOKENU: 'Zaloguj się ponownie.', SESJA_WYGASLA: 'Sesja wygasła — zaloguj się ponownie.',
    BRAK_KRYSTALOW: 'Brak wystarczającej liczby kryształów.', BRAK_SKRZYNI: 'Skrzynia jest pusta.',
    ZBYT_SZYBKO: 'Zbyt szybko! Odczekaj chwilę.', CZAT_WYLACZONY: 'Czat jest chwilowo wyłączony.',
    WYCISZONY: 'Jesteś wyciszony.', BRAK_GILDII: 'Nie należysz do żadnej gildii.',
    JEST_W_GILDII: 'Należysz już do gildii.', GILDIA_ISTNIEJE: 'Gildia o tej nazwie lub tagu już istnieje.',
    ZLA_NAZWA: 'Nazwa gildii musi mieć co najmniej 3 znaki.', ZLY_TAG: 'Tag musi mieć 2–5 znaków (litery/cyfry).',
    GILDIA_PELNA: 'Gildia jest pełna.', BRAK_UPRAWNIEN: 'Brak uprawnień.',
    ZA_NISKI_POZIOM: 'Wymagany poziom walki: 100.', TYTAN_MARTWY: 'Tytan został pokonany i czeka na odrodzenie.',
    BRAK_TYTANA: 'Nie znaleziono Tytana.', NIE_SIEBIE: 'Nie możesz wykonać tej akcji na sobie.',
    PUSTA_WIADOMOSC: 'Wiadomość nie może być pusta.', BRAK_ENDPOINTU: 'Funkcja niedostępna.',
    ZAPIS_ZBYT_DUZY: 'Zapis jest zbyt duży.', BRAK_ZAPISU: 'Brak zapisu.', BLAD_SERWERA: 'Serwer jest chwilowo niedostępny. Spróbuj ponownie.',
    PLATNOSCI_WYLACZONE: 'Płatności są chwilowo wyłączone.', METODA_NIEDOSTEPNA: 'Wybrana metoda płatności jest niedostępna.',
    BRAK_PAKIETU: 'Ten pakiet kryształów jest niedostępny.', BRAK_ZAMOWIENIA: 'Nie znaleziono zamówienia.',
    ORDER_NIEOCZEKUJACY: 'To zamówienie nie oczekuje już na płatność.', BRAK_ZAKUPU: 'Nie znaleziono zakupu.',
    JUZ_ZWROCONY: 'Ten zakup został już zwrócony.'
  };
  const ERRORS_EN = {
    NIEPRAWIDLOWY_NICK: 'Nickname must be 3–18 characters long.', NIEPRAWIDLOWE_HASLO: 'Password must be at least 4 characters long.',
    NICK_ZAJETY: 'This nickname is already taken.', BLEDNE_DANE: 'Invalid nickname or password.',
    KONTO_ZABLOKOWANE: 'Account has been blocked by an administrator.', PRZERWA_TECHNICZNA: 'Maintenance in progress.',
    REJESTRACJA_ZAMKNIETA: 'Registration is temporarily closed.', IP_BLOKADA: 'Your IP address has been blocked.',
    BRAK_TOKENU: 'Please log in again.', SESJA_WYGASLA: 'Session expired — please log in again.',
    BRAK_KRYSTALOW: 'Not enough crystals.', BRAK_SKRZYNI: 'Chest is empty.',
    ZBYT_SZYBKO: 'Too fast! Wait a moment.', CZAT_WYLACZONY: 'Chat is temporarily disabled.',
    WYCISZONY: 'You are muted.', BRAK_GILDII: 'You are not in a guild.',
    JEST_W_GILDII: 'You are already in a guild.', GILDIA_ISTNIEJE: 'A guild with this name or tag already exists.',
    ZLA_NAZWA: 'Guild name must be at least 3 characters long.', ZLY_TAG: 'Tag must be 2–5 characters (letters/digits).',
    GILDIA_PELNA: 'Guild is full.', BRAK_UPRAWNIEN: 'No permission.',
    ZA_NISKI_POZIOM: 'Required combat level: 100.', TYTAN_MARTWY: 'Titan is defeated and waiting to respawn.',
    BRAK_TYTANA: 'Titan not found.', NIE_SIEBIE: 'You cannot perform this action on yourself.',
    PUSTA_WIADOMOSC: 'Message cannot be empty.', BRAK_ENDPOINTU: 'Feature unavailable.',
    ZAPIS_ZBYT_DUZY: 'Save is too large.', BRAK_ZAPISU: 'Missing save.', BLAD_SERWERA: 'Server is temporarily unavailable. Please try again.',
    PLATNOSCI_WYLACZONE: 'Payments are temporarily disabled.', METODA_NIEDOSTEPNA: 'The selected payment method is unavailable.',
    BRAK_PAKIETU: 'This crystal pack is unavailable.', BRAK_ZAMOWIENIA: 'Order not found.',
    ORDER_NIEOCZEKUJACY: 'This order is no longer awaiting payment.', BRAK_ZAKUPU: 'Purchase not found.',
    JUZ_ZWROCONY: 'This purchase has already been refunded.'
  };
  function errText(err) {
    if (!err) return L('Nieznany błąd.', 'Unknown error.');
    if (err.code === 'NETWORK') return L('Połączenie z serwerem nie powiodło się.', 'Could not connect to the server.');
    const code = err.code || (err.data && err.data.error) || '';
    if (code === 'PŁATNOŚĆ') return L('Płatność nie powiodła się.', 'Payment failed.');
    const map = I18N.isEn ? ERRORS_EN : ERRORS_PL;
    let msg = map[code] || code || L('Wystąpił błąd.', 'Something went wrong.');
    if (err.data && err.data.reason && ['KONTO_ZABLOKOWANE', 'PRZERWA_TECHNICZNA', 'IP_BLOKADA'].includes(code)) msg += ' (' + err.data.reason + ')';
    if (code === 'WYCISZONY' && err.data && err.data.mutedUntil) msg += ' ' + L('Do:', 'Until:') + ' ' + clock(err.data.mutedUntil);
    return msg;
  }

  async function api(method, path, body, opts) {
    opts = opts || {};
    /* Packaged APK without a configured server runs fully offline; never try to fetch file:///api/... */
    if (!API_BASE && typeof location !== 'undefined' && location.protocol === 'file:') {
      const off = new Error('network'); off.code = 'NETWORK'; off.status = 0; throw off;
    }
    const headers = { 'Content-Type': 'application/json' };
    const tk = opts.token != null ? opts.token : token;
    if (tk) headers.Authorization = 'Bearer ' + tk;
    let res;
    try {
      res = await fetch(API_BASE + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
    } catch (e) {
      const err = new Error('network'); err.code = 'NETWORK'; err.status = 0; throw err;
    }
    let data = null;
    try { data = await res.json(); } catch (e) { data = null; }
    if (!res.ok || (data && data.ok === false)) {
      const code = (data && data.error) || (res.status === 404 ? 'BRAK_ENDPOINTU' : 'BLAD_SERWERA');
      const err = new Error(code);
      err.status = res.status; err.code = code; err.data = data || {};
      if ((res.status === 401 || (err.code === 'KONTO_ZABLOKANE') || err.code === 'IP_BLOKADA')) {
        if (token && !opts.noAuthReset) handleSessionLost(err);
      }
      throw err;
    }
    return data || {};
  }

  function saveToken(tk) {
    token = tk || '';
    try { if (token) localStorage.setItem(TOKEN_KEY, token); else localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
  }
  function handleSessionLost(err) {
    const wasLogged = !!me || !!token;
    saveToken('');
    me = null; adminFlag = false; guildInfo = null; crystals = 0; adminOpen = false; titanAuto = false;
    premiumOrders = []; premiumOrdersLoaded = false; premiumOrdersSig = '';
    if (wasLogged && err) {
      setTimeout(() => {
        toast(errText(err), 'warn', 'lock');
        if (err.code !== 'KONTO_ZABLOKOWANE' && err.code !== 'IP_BLOKADA') { authError = errText(err); authGateOpen = true; renderAuthGate(); }
        else { authError = errText(err); authGateOpen = true; renderAuthGate(); }
      }, 0);
    }
    renderAuthGate();
    markPanel();
  }
  function isLoggedIn() { return !!token && !!me; }

  /* ---------- save sync ---------- */
  function setSyncStatus(st) {
    syncStatus = st;
    const el = $('onlineSyncBadge');
    if (el) {
      el.textContent = st === 'saving' ? L('Synchronizacja…', 'Syncing…') : st === 'saved' ? L('Zsynchronizowano', 'Synced') : st === 'error' ? L('Błąd synchronizacji', 'Sync error') : '';
    }
  }
  function onLocalSave(state) {
    if (!token || !me || applyingRemote) return;
    syncPending = true;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { syncTimer = null; flushSave(false); }, 1400);
  }
  async function flushSave(force) {
    if (!token || !me) { syncPending = false; return; }
    if (syncInFlight) { syncPending = true; return; }
    if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
    if (!syncPending && !force) return;
    syncInFlight = true; syncPending = false;
    setSyncStatus('saving');
    let failed = false;
    try {
      const payload = JSON.parse(JSON.stringify(PK.getState()));
      payload.crystals = crystals;
      const r = await api('PUT', '/api/save', { save: payload, expectedRev: saveRev }, { noAuthReset: true });
      saveRev = r.rev || saveRev;
      if (r.crystals != null) crystals = r.crystals;
      if (r.crystals != null) applyCrystalsToState(crystals);
      setSyncStatus('saved');
    } catch (err) {
      failed = true;
      if (err.status === 409 && err.data && err.data.save) {
        saveRev = err.data.rev || saveRev;
        if (err.data.crystals != null) crystals = err.data.crystals;
        applyingRemote = true;
        try { PK.adoptSave(err.data.save); } catch (e) { /* ignore */ }
        applyingRemote = false;
        syncPending = false;
        setSyncStatus('saved');
        toast(L('Zapis zsynchronizowano z serwerem.', 'Save synchronized with the server.'), 'info', 'globe');
        markPanel();
      } else if (err.status === 401 || err.code === 'KONTO_ZABLOKOWANE' || err.code === 'IP_BLOKADA') {
        setSyncStatus('error');
        if (syncRetry) clearTimeout(syncRetry);
        syncRetry = setTimeout(() => { syncRetry = null; if (isLoggedIn()) flushSave(true); }, 4000);
      } else {
        setSyncStatus('error');
        syncPending = true;
        if (syncRetry) clearTimeout(syncRetry);
        syncRetry = setTimeout(() => { syncRetry = null; if (isLoggedIn()) flushSave(false); }, 5000);
      }
    } finally {
      syncInFlight = false;
      if (!failed && syncPending && token && me) setTimeout(() => flushSave(false), 600);
    }
  }
  function applyCrystalsToState(c) {
    try { const s = PK.getState(); if (s) s.crystals = c; } catch (e) { /* ignore */ }
  }
  function adoptServerSave(save) {
    if (!save || typeof save !== 'object') return;
    applyingRemote = true;
    try { PK.adoptSave(save); } catch (e) { /* ignore */ }
    applyingRemote = false;
    applyCrystalsToState(crystals);
    try { PK.hardRender(); } catch (e) { /* ignore */ }
  }
  function localHasProgress(st) {
    if (!st) return false;
    if ((st.quests && st.quests.done && st.quests.done.length) || (st.counters && (st.counters.kills > 0 || st.counters.harvests > 0))) return true;
    if (st.stats && (st.stats.xpTotal > 0 || st.stats.kills > 0)) return true;
    if (st.lvl) { for (const k of Object.keys(st.lvl)) if (st.lvl[k] > 1) return true; }
    if (st.gold > 100) return true;
    return false;
  }

  /* ---------- world data & polling ---------- */
  async function refreshWorld() {
    try {
      const w = await api('GET', '/api/world', undefined, { noAuthReset: true });
      world = Object.assign(world, w || {});
      applyWorldMeta();
      if (isLoggedIn() && w.auth) adminFlag = adminFlag || !!w.auth.admin;
    } catch (e) { /* offline */ }
  }
  function worldMods() { return (world && world.mods) || {}; }
  function mult(k) { const m = worldMods(); const v = Number(m[k + 'Mult']); return isFinite(v) && v > 0 ? v : 1; }
  function applyWorldMeta() {
    let ticker = $('worldAnnouncement');
    const ann = world.announcement;
    if (ann && (ann.text || ann.textEn)) {
      if (!ticker) {
        ticker = document.createElement('div'); ticker.id = 'worldAnnouncement'; ticker.className = 'world-announce';
        const app = $('app'); if (app) app.parentNode.insertBefore(ticker, app);
      }
      ticker.innerHTML = `${icon('spark')}<span>${esc(I18N.isEn ? (ann.textEn || ann.text) : (ann.text || ann.textEn))}</span>`;
      ticker.classList.add('show');
    } else if (ticker) ticker.remove();
    const badge = $('topCrystals');
    if (badge) badge.style.display = (me || token) ? '' : 'none';
    const cEl = document.querySelector('#topCrystals b');
    if (cEl) cEl.textContent = fmt(crystals);
    markPanelLight();
  }
  let lightTimer = null, lightSig = '';
  /* Background sync must never wipe a form the player is filling in (guild name/tag/description, chat draft, etc.). */
  function panelDraftActive() {
    const body = $('panelBody'); if (!body) return false;
    if (Date.now() - lastPanelInputAt < 6000) return true;
    const ae = document.activeElement;
    if (ae && body.contains(ae) && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return true;
    const fields = body.querySelectorAll('input,textarea,select');
    for (const f of fields) {
      if (f.type === 'checkbox' || f.type === 'radio' || f.type === 'hidden') continue;
      if (String(f.value || '').trim() !== '') return true;
    }
    return false;
  }
  function markPanelLight() {
    const sig = JSON.stringify([
      world.online, world.players, world.guilds, world.maintenance, world.chatEnabled, world.announcement,
      (world.events || []).map(e => [e.id, e.name, e.nameEn, e.endsAt, e.xpMult, e.lootMult, e.goldMult, e.speedMult]),
      world.payments && [world.payments.enabled, world.payments.mode, world.payments.currency, world.payments.methods]
    ]);
    if (sig === lightSig) return;
    lightSig = sig;
    if (lightTimer) return;
    lightTimer = setTimeout(() => {
      lightTimer = null;
      const view = PK && PK.getState ? PK.getState().ui.view : '';
      if (view !== 'online') return;
      if (panelDraftActive()) { lightSig = ''; return; }
      markPanel();
    }, 50);
  }

  async function refreshMe() {
    if (!token) return false;
    try {
      const r = await api('GET', '/api/me', undefined, { noAuthReset: true });
      me = r.user; adminFlag = !!r.admin; crystals = num(r.crystals != null ? r.crystals : r.user.crystals);
      guildInfo = r.guild || null; saveRev = r.rev || 1;
      if (r.world) { world = Object.assign(world, r.world); applyWorldMeta(); }
      applyCrystalsToState(crystals);
      return true;
    } catch (err) {
      if (err.status === 401 || err.code === 'KONTO_ZABLOKOWANE' || err.code === 'IP_BLOKADA') { handleSessionLost(err); }
      return false;
    }
  }
  function worldTitanDef(id) { return (world.titanDefs || []).find(d => d.id === id) || null; }

  const ONLINE_POLL_MS = 12000;
  function startPolling() {
    if (pollTimer) clearInterval(pollTimer);
    pollTimer = setInterval(() => {
      if (document.hidden) return;
      refreshWorld();
      const st = PK && PK.getState ? PK.getState() : null;
      if (!st || st.ui.view !== 'online') return;
      const tab = st.ui.tabs.online || 'guilds';
      if (tab === 'chat' && isLoggedIn()) pollChat();
      if (tab === 'titans') { loadTitans(true); }
      if (tab === 'guilds' && isLoggedIn() && !panelDraftActive()) loadGuilds(true);
    }, ONLINE_POLL_MS);
  }

  /* ---------- auth gate / start screen ---------- */
  function ensureAuthGate() {
    authGateOpen = true;
    renderAuthGate();
  }
  function hideAuthGate() {
    authGateOpen = false;
    try { localStorage.setItem(ENTERED_KEY, '1'); } catch (e) { /* ignore */ }
    const el = $('authGate'); if (el) el.remove();
    document.body.classList.remove('auth-open');
  }
  function renderAuthGate() {
    if (!authGateOpen) { const old = $('authGate'); if (old) old.remove(); document.body.classList.remove('auth-open'); return; }
    let root = $('authGate');
    if (!root) {
      root = document.createElement('div'); root.id = 'authGate'; root.className = 'auth-gate';
      document.body.appendChild(root);
    }
    document.body.classList.add('auth-open');
    const isReg = authMode === 'register';
    const feats = [
      ['users', L('Gildie i wspólny czat', 'Guilds and shared chat')],
      ['trophy', L('Grupowe polowania na Tytanów', 'Group hunts on world Titans')],
      ['crown', L('Sklep premium i podwójne XP', 'Premium shop and double XP')],
      ['globe', L('Rankingi graczy z całego świata', 'Leaderboards of players worldwide')]
    ].map(f => `<div class="auth-feat">${icon(f[0])}<span>${esc(f[1])}</span></div>`).join('');
    root.innerHTML = `<div class="auth-card">
      <div class="auth-art">
        <div class="auth-logo"><span class="brand-mark">${icon('logo')}</span><div><div class="brand-name">Pikselowe <span>Krainy</span></div><div class="brand-sub">Idlowe RPG · Online</div></div></div>
        <h1>${esc(L('Pikselowy świat graczy', 'Pixel world of players'))}</h1>
        <p>${esc(L('Zaloguj się lub załóż darmowe konto i dołącz do graczy z całego świata. Twoja wyprawa toczy się dalej także wtedy, gdy Cię nie ma.', 'Log in or create a free account and join players from all over the world. Your adventure continues even while you are away.'))}</p>
        <div class="auth-features">${feats}</div>
        <div class="auth-stats"><span>${icon('users')} ${fmt(world.online || 0)} ${esc(L('online', 'online'))}</span><span>${icon('globe')} ${fmt(world.players || 0)} ${esc(L('graczy', 'players'))}</span><span>${icon('chat')} ${fmt(world.guilds || 0)} ${esc(L('gildii', 'guilds'))}</span></div>
        <div class="auth-lang"><button class="btn small ${!I18N.isEn ? 'primary' : ''}" data-act="on-lang" data-lang="pl">Polski</button><button class="btn small ${I18N.isEn ? 'primary' : ''}" data-act="on-lang" data-lang="en">English</button><button class="btn small" data-act="on-fullscreen" title="${esc(L('Przełącz tryb pełnoekranowy', 'Toggle fullscreen mode'))}">${icon('expand')} ${esc(L('Pełny ekran', 'Fullscreen'))}</button></div>
      </div>
      <div class="auth-panel">
        <div class="auth-tabs">
          <button class="auth-tab ${!isReg ? 'active' : ''}" data-act="on-auth-mode" data-mode="login">${icon('lock')} ${esc(L('Zaloguj się', 'Log in'))}</button>
          <button class="auth-tab ${isReg ? 'active' : ''}" data-act="on-auth-mode" data-mode="register">${icon('spark')} ${esc(L('Załóż konto', 'Create account'))}</button>
        </div>
        <h2>${esc(isReg ? L('Dołącz do świata graczy', 'Join the world of players') : L('Witaj ponownie!', 'Welcome back!'))}</h2>
        <p class="auth-sub">${esc(isReg ? L('Załóż darmowe konto i dołącz do świata.', 'Create a free account and join the world.') : L('Zaloguj się na swoje konto, aby kontynuować wyprawę.', 'Log in to your account to continue your adventure.'))}</p>
        ${window.PK_APK ? `<div class="apk-server" data-no-i18n>
          <label for="apkServerUrl"><span>${esc(L('Serwer online (opcjonalnie)', 'Online server (optional)'))}</span><small>${esc(L('Wpisz adres serwera Pikselowych Krain, aby korzystać z konta, gildii i czatu. Gra offline działa bez niego.', 'Enter the Pikselowe Krainy server address to use your account, guilds and chat. Offline play works without it.'))}</small></label>
          <div class="inline-form"><input class="text-input" id="apkServerUrl" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://twoj-serwer.pl" value="${esc(API_BASE)}"><button class="btn small primary" type="button" data-act="on-save-server">${icon('globe')} ${esc(L('Zapisz', 'Save'))}</button></div>
          <span class="apk-server-state">${API_BASE ? esc(L('Połączono z: ', 'Connected to: ') + API_BASE) : esc(L('Brak serwera — tryb offline.', 'No server — offline mode.'))}</span>
        </div>` : ''}
        <form id="authForm" class="auth-form" data-no-i18n>
          <label><span>${esc(L('Nazwa konta (nick)', 'Account name (nickname)'))}</span><input id="authName" class="text-input" type="text" maxlength="18" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" placeholder="${esc(L('np. Wędrowiec', 'e.g. Wanderer'))}" value="${esc(msgCache.__authName || '')}"></label>
          <label><span>${esc(L('Hasło', 'Password'))}</span><input id="authPass" class="text-input" type="password" maxlength="100" autocomplete="${isReg ? 'new-password' : 'current-password'}" autocapitalize="none" enterkeyhint="${isReg ? 'next' : 'go'}" placeholder="••••••••"></label>
          ${isReg ? `<label><span>${esc(L('Powtórz hasło', 'Repeat password'))}</span><input id="authPass2" class="text-input" type="password" maxlength="100" autocomplete="new-password" autocapitalize="none" enterkeyhint="go" placeholder="••••••••"></label>` : ''}
          <div class="auth-error" id="authError">${authError ? esc(authError) : ''}</div>
          <button class="btn primary wide" id="authSubmit" type="submit" ${authBusy ? 'disabled' : ''}>${icon(isReg ? 'spark' : 'lock')} ${esc(authBusy ? L('Łączenie…', 'Connecting…') : isReg ? L('Załóż konto', 'Create account') : L('Zaloguj się', 'Log in'))}</button>
        </form>
        <div class="auth-divider"><span>${esc(L('lub', 'or'))}</span></div>
        <button class="btn wide" data-act="on-play-offline">${icon('logo')} ${esc(L('Graj offline', 'Play offline'))}</button>
        <p class="auth-offline-note">${esc(L('Tryb offline: postęp zapisuje się tylko w tej przeglądarce.', 'Offline mode: progress is saved in this browser only.'))}</p>
      </div>
    </div>`;
    const form = $('authForm');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); submitAuth(); });
    root.querySelectorAll('.auth-form input').forEach(inp => {
      inp.addEventListener('focus', () => {
        setTimeout(() => { try { inp.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (err) { try { inp.scrollIntoView(); } catch (e2) {} } }, 220);
      });
    });
    if (I18N.isEn) I18N.translateTree(root);
    if (authError) { const errEl = $('authError'); if (errEl) { try { errEl.scrollIntoView({ block: 'center' }); } catch (err) {} } }
  }
  async function submitAuth() {
    if (authBusy) return;
    const nameEl = $('authName'), passEl = $('authPass'), pass2El = $('authPass2');
    if (!nameEl || !passEl) return;
    const name = String(nameEl.value || '').trim();
    const password = String(passEl.value || '');
    msgCache.__authName = name;
    const setErr = m => { authError = m; const el = $('authError'); if (el) el.textContent = m; };
    if (name.length < 3 || name.length > 18) return setErr(L('Nick musi mieć 3–18 znaków.', 'Nickname must be 3–18 characters long.'));
    if (password.length < 4) return setErr(L('Hasło musi mieć co najmniej 4 znaki.', 'Password must be at least 4 characters long.'));
    if (authMode === 'register' && pass2El && pass2El.value !== password) return setErr(L('Hasła nie są takie same.', 'Passwords do not match.'));
    authBusy = true; authError = ''; renderAuthGate();
    try {
      const isReg = authMode === 'register';
      const local = PK && PK.getState ? PK.getState() : null;
      const payload = { name, password, lang: I18N.isEn ? 'en' : 'pl' };
      if (isReg && local) payload.save = local;
      const r = await api('POST', isReg ? '/api/register' : '/api/login', payload, { token: '', noAuthReset: true });
      await finishLogin(r, { fromRegister: isReg, local });
    } catch (err) {
      authBusy = false;
      const msg = err.status === 404 && err.code === 'BRAK_ENDPOINTU' ? L('Połączenie z serwerem nie powiodło się.', 'Could not connect to the server.') : errText(err);
      setErr(msg);
      renderAuthGate();
      const el = $('authError'); if (el) el.textContent = msg;
    }
  }
  async function finishLogin(r, opts) {
    opts = opts || {};
    saveToken(r.token);
    me = r.user || null;
    adminFlag = !!(r.admin || (me && me.admin));
    premiumOrders = []; premiumOrdersLoaded = false; premiumOrdersSig = '';
    crystals = num(r.user ? r.user.crystals : r.crystals);
    saveRev = r.rev || 1;
    guildInfo = r.guild || null;
    msgCache.__authName = '';
    const local = opts.local || (PK.getState ? PK.getState() : null);
    let serverSave = r.save || null;
    await refreshWorld();
    if (serverSave && typeof serverSave === 'object') {
      const serverNewer = num(serverSave.lastSeen) >= num(local && local.lastSeen);
      if (opts.fromRegister) {
        // Registration sent the local save; server copy is authoritative and equal.
        adoptServerSave(serverSave);
        await flushSave(true);
      } else if (!localHasProgress(local) || serverNewer) {
        adoptServerSave(serverSave);
        // After adopting, keep rev in sync with server.
        if (serverSave.crystals != null) applyCrystalsToState(crystals);
      } else {
        // Local progress is newer than the server copy: push it.
        syncPending = true;
        await flushSave(true);
      }
    } else {
      applyCrystalsToState(crystals);
      if (local) { syncPending = true; await flushSave(true); }
      try { PK.hardRender(); } catch (e) { /* ignore */ }
    }
    // Refresh /api/me for guild info + rev after possible save push
    await refreshMe();
    authBusy = false; entering = false; authError = '';
    hideAuthGate();
    adminData = {};
    sound('level');
    toast(L('Zalogowano jako ', 'Logged in as ') + (me ? me.name : ''), 'good', 'check');
    if (opts.fromRegister) toast(L('Konto założone! Miłej wyprawy.', 'Account created! Enjoy your adventure.'), 'level', 'spark');
    markPanel();
    if (PK) PK.hardRender();
  }
  async function logout(showGate) {
    try { if (token) await api('POST', '/api/logout', {}, { noAuthReset: true }); } catch (e) { /* ignore */ }
    saveToken('');
    me = null; adminFlag = false; guildInfo = null; crystals = 0; adminOpen = false; titanAuto = false;
    premiumOrders = []; premiumOrdersLoaded = false; premiumOrdersSig = '';
    world = Object.assign(world, { mods: {} });
    if (showGate !== false) { authMode = 'login'; authError = ''; authGateOpen = true; }
    renderAuthGate();
    markPanel();
    if (PK) { PK.closeModal(); PK.hardRender(); }
  }

  function enforceStartScreen() {
    let entered = false;
    try { entered = localStorage.getItem(ENTERED_KEY) === '1'; } catch (e) { entered = false; }
    if (!entered) { authGateOpen = true; authMode = 'login'; renderAuthGate(); }
    if (token) {
      refreshMe().then(ok => {
        if (ok) {
          markPanel();
          if (!entered) { /* stay at gate? If a valid session exists, still show welcome; user can click continue */ }
        } else if (!entered) { authGateOpen = true; renderAuthGate(); }
      });
    }
  }

  /* ---------- language ---------- */
  function setLanguage(lang) {
    const l = lang === 'en' ? 'en' : 'pl';
    I18N.set(l);
    document.documentElement.lang = l;
    try { const s = PK.getState(); if (s) s.language = l; } catch (e) { /* ignore */ }
    if (isLoggedIn()) { api('POST', '/api/lang', { lang: l }).catch(() => {}); }
    if (authGateOpen) renderAuthGate();
    if (adminOpen) renderAdmin();
    try { PK.hardRender(true); } catch (e) { /* ignore */ }
    if (I18N.isEn) I18N.translateTree(document.body);
  }

  /* ---------- premium shop ---------- */
  const GOODS_INFO = {
    premium_xp_1h: { pl: 'Podwójne XP (×2) przez 1 godzinę.', en: 'Double XP (×2) for 1 hour.' },
    premium_xp_4h: { pl: 'Podwójne XP (×2) przez 4 godziny.', en: 'Double XP (×2) for 4 hours.' },
    premium_loot_2h: { pl: 'Podwójny łup (×2) przez 2 godziny.', en: 'Double loot (×2) for 2 hours.' },
    premium_gold_2h: { pl: 'Podwójne złoto (×2) przez 2 godziny.', en: 'Double gold (×2) for 2 hours.' },
    premium_speed_2h: { pl: '+50% szybkości działań przez 2 godziny.', en: '+50% action speed for 2 hours.' },
    premium_chest: { pl: 'Skrzynia z rzadkimi materiałami z Cytadeli Tytanów.', en: 'Chest with rare materials from the Titan Citadel.' },
    premium_title_patron: { pl: 'Unikalny tytuł „Mecenas Krain”.', en: 'Unique title “Patron of the Lands”.' }
  };
  const GOODS_PRICES = { premium_xp_1h: 90, premium_xp_4h: 240, premium_loot_2h: 120, premium_gold_2h: 100, premium_speed_2h: 100, premium_chest: 180, premium_title_patron: 300 };
  const PACK_NAMES = {
    pack_small: ['Mały mieszek', 'Small Pouch'], pack_medium: ['Skrzynia kryształów', 'Crystal Chest'],
    pack_large: ['Kufer kryształów', 'Crystal Coffer'], pack_epic: ['Skarbiec kryształów', 'Crystal Vault']
  };
  const PREMIUM_PACK_IDS = ['pack_small', 'pack_medium', 'pack_large', 'pack_epic'];
  const PACKS_FALLBACK = [
    { id: 'pack_small', crystals: 100, price: 9.99, currency: 'PLN' }, { id: 'pack_medium', crystals: 550, price: 49.99, currency: 'PLN' },
    { id: 'pack_large', crystals: 1200, price: 99.99, currency: 'PLN' }, { id: 'pack_epic', crystals: 2500, price: 199.99, currency: 'PLN' }
  ];
  const METHOD_DEFS = [['card', 'Karta', 'Card'], ['blik', 'BLIK', 'BLIK'], ['transfer', 'Przelew', 'Transfer'], ['paypal', 'PayPal', 'PayPal']];
  function payCfg() {
    const p = (world && world.payments) || {};
    const methods = Array.isArray(p.methods) ? p.methods.filter(m => METHOD_DEFS.some(d => d[0] === m)) : METHOD_DEFS.map(d => d[0]);
    return Object.assign({
      enabled: true, mode: 'simulated', provider: 'demo', currency: 'PLN', methods,
      instructions: '', instructionsEn: '', gatewayConfigured: false
    }, p, { methods });
  }
  function packsList() {
    if (world.premiumPacks && world.premiumPacks.length) return world.premiumPacks;
    return world.now ? [] : PACKS_FALLBACK;
  }
  function premiumGoodsList() {
    if (world.premiumGoods && world.premiumGoods.length) return world.premiumGoods.map(g => ({ id: g.id, crystals: num(g.crystals) }));
    return Object.keys(GOODS_PRICES).map(id => ({ id, crystals: GOODS_PRICES[id] }));
  }
  async function loadPremiumOrders(force) {
    if (!isLoggedIn() || premiumOrdersLoading) return;
    if (premiumOrdersLoaded && !force) return;
    premiumOrdersLoading = true;
    try {
      const r = await api('GET', '/api/premium/orders');
      premiumOrders = Array.isArray(r.orders) ? r.orders : [];
      premiumOrdersLoaded = true;
      const sig = JSON.stringify(premiumOrders.map(o => [o.id, o.status]));
      if (sig !== premiumOrdersSig) { premiumOrdersSig = sig; markPanel(); }
    } catch (err) { premiumOrdersLoaded = true; }
    premiumOrdersLoading = false;
  }
  async function cancelPremiumOrder(id) {
    if (!id || busy.onBuy) return;
    busy.onBuy = true;
    try {
      await api('POST', '/api/premium/orders/' + encodeURIComponent(id) + '/cancel', {});
      premiumOrders = premiumOrders.map(o => o.id === id ? Object.assign({}, o, { status: 'cancelled' }) : o);
      premiumOrdersLoaded = true; premiumOrdersSig = JSON.stringify(premiumOrders.map(o => [o.id, o.status]));
      toast(L('Anulowano zamówienie.', 'Order cancelled.'), 'info', 'cart');
    } catch (err) { toast(errText(err), 'warn', 'info'); }
    busy.onBuy = false; markPanel();
  }
  function renderPremiumOrders() {
    if (!isLoggedIn() || !premiumOrders.length) return '';
    const rows = premiumOrders.slice(0, 5).map(o => {
      const statusPl = o.status === 'pending' ? 'Oczekuje na płatność' : o.status === 'paid' ? 'Opłacone' : o.status === 'cancelled' ? 'Anulowane' : o.status;
      const statusEn = o.status === 'pending' ? 'Awaiting payment' : o.status === 'paid' ? 'Paid' : o.status === 'cancelled' ? 'Cancelled' : o.status;
      return `<div class="prem-order ${o.status}">
        <span class="chip">${esc(o.id)}</span><b>${fmt(o.crystals)} ${esc(L('kryształów', 'crystals'))}</b>
        <span>${num(o.price).toFixed(2).replace('.', ',')} ${esc(o.currency || 'PLN')}</span>
        <span class="chip ${o.status === 'pending' ? 'gold' : o.status === 'paid' ? 'good' : ''}">${esc(I18N.isEn ? statusEn : statusPl)}</span>
        ${o.status === 'pending' ? `<button class="btn tiny ghost danger" data-act="on-cancel-order" data-id="${esc(o.id)}">${esc(L('Anuluj', 'Cancel'))}</button>` : ''}
      </div>`;
    }).join('');
    return `<div class="section-label" style="margin-top:14px">${esc(L('Twoje zamówienia', 'Your orders'))}</div><div class="prem-orders">${rows}</div>`;
  }
  function renderPremiumShop() {
    const logged = isLoggedIn();
    const cfg = payCfg();
    const available = cfg.methods || [];
    if (!available.length || !available.includes(payMethod)) payMethod = available[0] || '';
    if (logged) loadPremiumOrders(false);
    const balance = `<div class="prem-balance"><div><small>${esc(L('Twoje kryształy', 'Your crystals'))}</small><b>${icon('crown')} ${fmt(crystals)}</b></div><div class="chip-row">${logged ? `<span class="chip violet">${esc(L('Konto:', 'Account:'))} ${esc(me ? me.name : '')}</span>` : ''}<span class="chip ${cfg.mode === 'external' ? 'violet' : 'gold'}">${esc(cfg.mode === 'external' ? L('Płatność zewnętrzna', 'External payment') : L('Płatność demo', 'Demo payment'))}</span><span class="chip">${esc(cfg.currency)}</span></div></div>`;
    const canBuy = logged && cfg.enabled && !busy.onBuy && !!payMethod;
    const packs = packsList().map(p => {
      const nm = PACK_NAMES[p.id] || [p.name || p.id, p.nameEn || p.id];
      return `<div class="prem-pack ${p.id === 'pack_medium' ? 'featured' : ''}">
        <div class="prem-pack-top"><span class="ico-tile lg">${icon('crown')}</span><div><b>${esc(I18N.isEn ? nm[1] : nm[0])}</b><small>${fmt(p.crystals)} ${esc(L('kryształów', 'crystals'))}</small></div></div>
        <div class="prem-price">${num(p.price).toFixed(2).replace('.', ',')} ${esc(p.currency || cfg.currency || 'PLN')}</div>
        <button class="btn primary wide" data-act="on-buy-pack" data-pack="${esc(p.id)}" ${canBuy ? '' : 'disabled'}>${icon('cart')} ${esc(cfg.mode === 'external' ? L('Zamów', 'Order') : L('Kup', 'Buy'))}</button>
      </div>`;
    }).join('');
    const goods = premiumGoodsList().map(g => {
      const it = D.ITEMS && D.ITEMS[g.id];
      const info = GOODS_INFO[g.id] || { pl: (it && it.desc) || '', en: (it && I18N.tr(it.desc)) || '' };
      const nm = it ? (I18N.isEn ? I18N.tr(it.name) : it.name) : g.id;
      const can = logged && crystals >= g.crystals && !busy.onBuy;
      return `<div class="prem-good">
        <span class="ico-tile lg">${icon(g.id)}</span>
        <div class="prem-good-info"><b>${esc(nm)}</b><p>${esc(I18N.isEn ? info.en : info.pl)}</p></div>
        <button class="btn small ${can ? 'primary' : ''}" data-act="on-buy-good" data-id="${esc(g.id)}" ${can ? '' : 'disabled'}>${icon('crown')} ${fmt(g.crystals)}</button>
      </div>`;
    }).join('');
    const methods = available.map(id => {
      const m = METHOD_DEFS.find(d => d[0] === id) || [id, id, id];
      return `<button class="filter-pill ${payMethod === m[0] ? 'active' : ''}" data-act="on-pay-method" data-method="${m[0]}">${esc(I18N.isEn ? m[2] : m[1])}</button>`;
    }).join('');
    const instr = I18N.isEn ? (cfg.instructionsEn || cfg.instructions) : (cfg.instructions || cfg.instructionsEn);
    const note = !cfg.enabled
      ? L('Płatności są chwilowo wyłączone przez administratora. Kryształy i przedmioty premium możesz nadal kupować za posiadane kryształy.', 'Payments are temporarily disabled by the administrator. You can still buy premium items with crystals you own.')
      : cfg.mode === 'external'
        ? L('Tryb płatności zewnętrznej: po złożeniu zamówienia zostaniesz przekierowany do bramki płatności, a kryształy zostaną dodane po potwierdzeniu wpłaty przez administratora.', 'External payment mode: after placing an order you will be redirected to the payment gateway, and crystals are added once an administrator confirms the payment.')
        : L('Płatność jest symulowana w wersji demonstracyjnej — kryształy dodają się od razu, a prawdziwe obciążenie konta wymaga podłączenia dostawcy płatności.', 'Payment is simulated in this demo version — crystals are added immediately; real charges require a payment provider integration.');
    return `<div class="prem-wrap">
      <div class="zone-note"><span>${icon('crown')} ${esc(L('Kup kryształy za prawdziwe pieniądze i wymieniaj je na przedmioty premium. Podwójne XP i inne bonusy działają od razu po zakupie.', 'Buy crystals with real money and exchange them for premium items. Double XP and other boosts apply immediately after purchase.'))}</span></div>
      ${logged ? '' : `<div class="prem-login"><span>${icon('lock')} ${esc(L('Sklep premium wymaga konta online. Zaloguj się, aby kupować kryształy i przedmioty premium.', 'The premium shop requires an online account. Log in to buy crystals and premium items.'))}</span><button class="btn small primary" data-act="on-open-auth">${icon('lock')} ${esc(L('Zaloguj się', 'Log in'))}</button></div>`}
      ${balance}
      <div class="section-label">${esc(L('Kup kryształy za prawdziwe pieniądze', 'Buy crystals with real money'))} <b>${icon('crown')} ${esc(L('Pakiety', 'Packs'))}</b></div>
      <div class="prem-methods"><span>${esc(L('Metoda płatności', 'Payment method'))}:</span>${methods || `<span class="chip bad">${esc(L('Brak metod płatności', 'No payment methods'))}</span>`}</div>
      ${packs ? `<div class="prem-packs">${packs}</div>` : `<div class="empty-state">${esc(L('Brak dostępnych pakietów kryształów.', 'No crystal packs available.'))}</div>`}
      <p class="prem-note">${icon('info')} <span>${esc(note)}${instr ? `<br><b>${esc(L('Informacja od sprzedawcy:', 'Seller note:'))}</b> ${esc(instr)}` : ''}</span></p>
      ${renderPremiumOrders()}
      <div class="section-label" style="margin-top:16px">${esc(L('Przedmioty premium', 'Premium items'))} <b>${icon('crown')} ${esc(L('Kryształy', 'Crystals'))}</b></div>
      <div class="prem-goods">${goods}</div>
    </div>`;
  }
  async function buyPack(packId) {
    if (!isLoggedIn()) { toast(L('Zaloguj się, aby kupić kryształy.', 'Log in to buy crystals.'), 'warn', 'lock'); return; }
    if (busy.onBuy) return;
    const cfg = payCfg();
    if (!cfg.enabled) { toast(L('Płatności są chwilowo wyłączone.', 'Payments are temporarily disabled.'), 'warn', 'info'); return; }
    if (!payMethod) { toast(L('Wybierz metodę płatności.', 'Choose a payment method.'), 'warn', 'info'); return; }
    busy.onBuy = true; markPanel();
    try {
      const r = await api('POST', '/api/premium/buy', { packId, method: payMethod });
      if (r.pending) {
        const oid = r.order ? r.order.id : '';
        premiumOrders = [r.order].concat(premiumOrders.filter(o => o.id !== oid));
        premiumOrdersLoaded = true; premiumOrdersSig = JSON.stringify(premiumOrders.map(o => [o.id, o.status]));
        toast(L('Zamówienie ', 'Order ') + oid + (r.paymentUrl ? L(' utworzone — przekierowanie do płatności…', ' created — redirecting to payment…') : L(' oczekuje na potwierdzenie płatności przez administratora.', ' is awaiting payment confirmation by an administrator.')), 'info', 'crown');
        log(L('Zamówienie premium: ', 'Premium order: ') + oid + ' (' + (r.order ? r.order.price + ' ' + r.order.currency : '') + ')', 'gold');
        busy.onBuy = false; markPanel();
        if (r.paymentUrl) { try { window.location.href = r.paymentUrl; } catch (e) { /* ignore */ } }
        return;
      }
      crystals = num(r.crystals); if (r.rev) saveRev = r.rev; applyCrystalsToState(crystals);
      sound('coin');
      toast(L('Kupiono kryształy: +', 'Crystals purchased: +') + (r.purchase ? r.purchase.crystals : '') + '. ' + L('Płatność symulowana.', 'Simulated payment.'), 'good', 'crown');
      log(L('Zakup premium (symulowany): ', 'Premium purchase (simulated): ') + (r.purchase ? r.purchase.packId : packId), 'gold');
    } catch (err) { toast(errText(err), 'warn', 'info'); }
    busy.onBuy = false; markPanel();
  }
  async function buyGood(itemId) {
    if (!isLoggedIn()) return;
    if (busy.onBuy) return;
    busy.onBuy = true; markPanel();
    try {
      await flushSave(true);
      const r = await api('POST', '/api/premium/spend', { itemId });
      crystals = num(r.crystals); if (r.rev) saveRev = r.rev;
      applyCrystalsToState(crystals);
      PK.addItem(itemId, 1);
      sound('coin');
      toast(L('Kupiono: ', 'Bought: ') + itemName(itemId), 'good', itemId);
      log(L('Kupiono przedmiot premium: ', 'Bought premium item: ') + itemName(itemId), 'gold');
      PK.saveGame(false);
    } catch (err) { toast(errText(err), 'warn', 'info'); }
    busy.onBuy = false; markPanel();
  }
  async function openPremiumChest() {
    const st = PK.getState();
    if (!st || !(st.inv && st.inv.premium_chest > 0)) { toast(L('Skrzynia jest pusta.', 'Chest is empty.'), 'warn', 'bag'); return; }
    if (!isLoggedIn()) {
      // Local fallback when playing offline
      const table = [['titan_heart', 1, 2, 26], ['astral_essence', 1, 3, 30], ['boss_core', 2, 4, 30], ['star_gem', 1, 3, 34], ['celestial_essence', 1, 2, 18]];
      const totalW = table.reduce((s, x) => s + x[3], 0);
      const loot = {};
      for (let i = 0; i < 2; i++) {
        let r = Math.random() * totalW, pick = table[0];
        for (const t of table) { r -= t[3]; if (r <= 0) { pick = t; break; } }
        loot[pick[0]] = (loot[pick[0]] || 0) + Math.floor(pick[1] + Math.random() * (pick[2] - pick[1] + 1));
      }
      PK.removeItem('premium_chest', 1);
      Object.keys(loot).forEach(id => PK.addItem(id, loot[id]));
      toast(L('Otworzono skrzynię: ', 'Chest opened: ') + Object.keys(loot).map(id => loot[id] + '× ' + itemName(id)).join(', '), 'rare', 'crown');
      PK.saveGame(false); markPanel(); return;
    }
    if (busy.onChest) return;
    busy.onChest = true;
    try {
      await flushSave(true);
      const r = await api('POST', '/api/premium/open-chest');
      if (r.rev) saveRev = r.rev;
      if (r.crystals != null) crystals = num(r.crystals);
      applyCrystalsToState(crystals);
      PK.removeItem('premium_chest', 1);
      const loot = r.loot || {};
      Object.keys(loot).forEach(id => PK.addItem(id, loot[id]));
      sound('level');
      toast(L('Otworzono skrzynię: ', 'Chest opened: ') + Object.keys(loot).map(id => loot[id] + '× ' + itemName(id)).join(', '), 'rare', 'crown');
      log(L('Otwarto Skrzynię Tytanów.', 'Opened a Titan Chest.'), 'gold');
      PK.saveGame(false);
    } catch (err) { toast(errText(err), 'warn', 'info'); }
    busy.onChest = false; markPanel();
  }
  function useTitleItem(itemId) {
    const it = D.ITEMS && D.ITEMS[itemId];
    if (!it || !it.title) return;
    const st = PK.getState();
    if (!st || !(st.inv && st.inv[itemId] > 0)) return;
    PK.removeItem(itemId, 1);
    st.title = it.title;
    sound('level');
    toast(L('Tytuł ustawiony: ', 'Title set: ') + it.title, 'level', 'crown');
    log(L('Ustawiono tytuł: ', 'Title set: ') + it.title, 'gold');
    PK.saveGame(false);
    PK.markDirty({ profile: true, panel: true, right: true, top: true });
  }

  /* ---------- online panel ---------- */
  function onlineTopbar() {
    const evs = (world.events || []).map(e => `<span class="chip violet">${icon('spark')} ${esc(I18N.isEn ? (e.nameEn || e.name) : e.name)}${e.endsAt ? ' · ' + fmtTime((e.endsAt - Date.now()) / 1000) : ''}</span>`).join('');
    const acct = isLoggedIn()
      ? `<span class="chip good">${avatarMini(me && me.avatar, 'xs')} ${esc(me ? me.name : '')}</span><span class="chip violet">${icon('crown')} ${fmt(crystals)}</span><span class="sync-badge" id="onlineSyncBadge"></span>`
      : `<span class="chip">${icon('logo')} ${esc(L('Tryb offline', 'Offline mode'))}</span>`;
    return `<div class="online-top">
      <div class="online-top-left"><span class="chip">${icon('users')} ${fmt(world.online || 0)} ${esc(L('online', 'online'))}</span><span class="chip">${icon('globe')} ${fmt(world.players || 0)} ${esc(L('graczy', 'players'))}</span>${evs}</div>
      <div class="online-top-right">${window.PK_APK ? `<button class="btn tiny ghost" data-act="on-open-server" title="${esc(L('Ustaw adres serwera online', 'Set online server address'))}">${icon('globe')} ${esc(L('Serwer', 'Server'))}</button>` : ''}${acct}${me && me.admin ? `<button class="btn tiny" data-act="on-admin-open">${icon('gear')} ${esc(L('Panel administratora', 'Admin Panel'))}</button>` : ''}${isLoggedIn() ? `<button class="btn tiny ghost" data-act="on-logout">${esc(L('Wyloguj', 'Log out'))}</button>` : `<button class="btn tiny primary" data-act="on-open-auth">${icon('lock')} ${esc(L('Zaloguj się', 'Log in'))}</button>`}</div>
    </div>`;
  }
  function onlineCta() {
    return `<div class="online-cta"><span class="ico-tile lg">${icon('globe')}</span><h3>${esc(L('Dołącz do świata graczy', 'Join the world of players'))}</h3><p>${esc(L('Zaloguj się lub załóż darmowe konto, aby korzystać z gildii, czatu, Tytanów i rankingu. Możesz też dalej grać offline.', 'Log in or create a free account to use guilds, chat, Titans and the leaderboard. You can also keep playing offline.'))}</p><div class="chip-row"><button class="btn primary" data-act="on-open-auth">${icon('lock')} ${esc(L('Zaloguj się / Załóż konto', 'Log in / Sign up'))}</button></div></div>`;
  }
  function renderPanel(tab) {
    const body = $('panelBody'); if (!body) return;
    tab = tab || 'guilds';
    let inner = '';
    if (tab === 'guilds') inner = guildsHtml();
    else if (tab === 'chat') inner = chatHtml();
    else if (tab === 'titans') inner = titansHtml();
    else if (tab === 'ranking') inner = leaderHtml();
    body.innerHTML = `<div class="online-wrap">${onlineTopbar()}${inner}</div>`;
    if (!onlineRefreshing) {
      if (tab === 'guilds') { if (isLoggedIn()) loadGuilds(true); }
      else if (tab === 'chat') { if (isLoggedIn()) loadChat(chatChannel, false); }
      else if (tab === 'titans') { loadTitans(true); }
      else if (tab === 'ranking') { loadLeaderboard(true); }
    }
    if (tab === 'chat') { scrollChat(); paintAvatars(body); }
    if (I18N.isEn) I18N.translateTree(body);
    paintAvatars(body);
  }
  function refreshOnlineIfActive(force) {
    const st = PK && PK.getState ? PK.getState() : null;
    if (!st || st.ui.view !== 'online') return;
    /* A forced refresh follows an explicit user action; background refreshes wait until the form is untouched. */
    if (!force && panelDraftActive()) return;
    const ms = $('mainScroll'); const top = ms ? ms.scrollTop : 0;
    onlineRefreshing = true;
    try { renderPanel(st.ui.tabs.online || 'guilds'); } finally { onlineRefreshing = false; }
    if (ms) ms.scrollTop = top;
  }

  /* ---------- guilds ---------- */
  function guildMemberRow(m, myGuild) {
    const leader = myGuild && myGuild.leaderId === me.id && !m.leader;
    return `<div class="guild-member ${m.leader ? 'leader' : ''}">
      <span class="avatar-slot ${m.online ? 'online' : ''}">${avatarMini(m.avatar)}</span>
      <div class="gm-meta"><b>${esc(m.name)} ${m.leader ? `<span class="chip gold">${icon('crown')} ${esc(L('Lider', 'Leader'))}</span>` : ''}</b><small>${esc(L('Poziom łączny', 'Total level'))}: ${fmt(m.totalLevel)} · ${m.online ? esc(L('Online', 'Online')) : esc(L('Offline', 'Offline'))}</small></div>
      ${leader ? `<button class="btn tiny ghost danger" data-act="on-guild-kick" data-id="${esc(m.id)}">${esc(L('Wyrzuć', 'Kick'))}</button>` : ''}
    </div>`;
  }
  function guildsHtml() {
    if (!isLoggedIn()) return onlineCta();
    const my = guildData.myGuild || null;
    let mineHtml = '';
    if (my) {
      const isLeader = my.leaderId === me.id;
      mineHtml = `<div class="guild-mine">
        <div class="guild-head"><span class="ico-tile lg">${icon('shield')}</span><div><h3>${esc(my.name)} <span class="chip gold">[${esc(my.tag)}]</span></h3><small>${esc(my.desc || L('Brak opisu gildii.', 'No guild description.'))}</small></div><button class="btn small danger" data-act="on-guild-leave">${esc(L('Opuść gildię', 'Leave guild'))}</button></div>
        <div class="guild-stats"><span class="chip">${icon('users')} ${esc(L('Członkowie', 'Members'))}: ${my.memberCount}</span><span class="chip">${icon('crown')} ${esc(L('Lider', 'Leader'))}: ${esc(my.leaderName)}</span></div>
        ${isLeader ? `<div class="inline-form"><input class="text-input" id="guildDescInput" maxlength="120" value="${esc(my.desc || '')}" placeholder="${esc(L('Opis gildii', 'Guild description'))}"><button class="btn small primary" data-act="on-guild-desc">${esc(L('Zapisz opis', 'Save description'))}</button></div>` : ''}
        <div class="section-label">${esc(L('Członkowie', 'Members'))} <b>${my.memberCount} / 30</b></div>
        <div class="guild-members">${(my.members || []).map(m => guildMemberRow(m, my)).join('')}</div>
      </div>`;
    } else {
      mineHtml = `<div class="guild-create">
        <div class="section-label">${esc(L('Załóż gildię', 'Create guild'))}</div>
        <div class="inline-form"><input class="text-input" id="guildNameInput" maxlength="24" placeholder="${esc(L('Nazwa gildii', 'Guild name'))}"><input class="text-input short" id="guildTagInput" maxlength="5" placeholder="${esc(L('Tag (2–5 znaków)', 'Tag (2–5 chars)'))}"><button class="btn small primary" data-act="on-guild-create">${icon('users')} ${esc(L('Załóż gildię', 'Create guild'))}</button></div>
        <div class="inline-form"><input class="text-input" id="guildDescInput" maxlength="120" placeholder="${esc(L('Opis (opcjonalnie)', 'Description (optional)'))}"></div>
      </div>`;
    }
    const list = (guildData.guilds || []).filter(g => !my || g.id !== my.id).map(g => `<div class="guild-card">
      <div class="guild-card-top"><span class="ico-tile">${icon('shield')}</span><div><b>${esc(g.name)} <span class="chip gold">[${esc(g.tag)}]</span></b><small>${esc(g.desc || L('Brak opisu.', 'No description.'))}</small></div></div>
      <div class="guild-card-foot"><span class="chip">${icon('users')} ${g.memberCount} / 30</span><span class="chip">${icon('crown')} ${esc(g.leaderName)}</span>${!my ? `<button class="btn tiny primary" data-act="on-guild-join" data-id="${esc(g.id)}" ${g.memberCount >= 30 ? 'disabled' : ''}>${esc(L('Dołącz', 'Join'))}</button>` : ''}</div>
    </div>`).join('');
    return `${mineHtml}
      <div class="section-label" style="margin-top:16px">${esc(L('Gildie w świecie', 'Guilds in the world'))} <b>${(guildData.guilds || []).length}</b></div>
      ${list ? `<div class="guild-list">${list}</div>` : `<div class="empty-state">${esc(L('Nie ma jeszcze żadnej gildii. Załóż pierwszą!', 'There are no guilds yet. Create the first one!'))}</div>`}`;
  }
  async function loadGuilds(silent) {
    if (!isLoggedIn()) return;
    try {
      const r = await api('GET', '/api/guilds');
      guildData = { guilds: r.guilds || [], myGuild: r.myGuild || null };
      guildInfo = r.myGuild ? { id: r.myGuild.id, name: r.myGuild.name, tag: r.myGuild.tag, members: r.myGuild.memberCount } : null;
      refreshOnlineIfActive(!silent);
    } catch (err) { if (!silent) toast(errText(err), 'warn', 'info'); }
  }
  async function guildAction(path, body, okMsg) {
    try {
      const r = await api('POST', path, body || {});
      if (r.guild) {
        if (path.includes('/create') || path.includes('/join')) guildInfo = { id: r.guild.id, name: r.guild.name, tag: r.guild.tag, members: r.guild.memberCount };
      }
      if (path.includes('/leave')) guildInfo = null;
      toast(okMsg, 'good', 'users');
      sound('click');
      lastPanelInputAt = 0;
      await loadGuilds(true);
      refreshOnlineIfActive(true);
    } catch (err) { toast(errText(err), 'warn', 'info'); }
  }

  /* ---------- chat ---------- */
  function chatMessagesHtml(channel) {
    const list = chatData[channel] || [];
    if (!list.length) return `<div class="empty-state">${esc(L('Brak wiadomości. Bądź pierwszy!', 'No messages yet. Be the first!'))}</div>`;
    return list.map(m => `<div class="chat-msg ${m.userId === (me && me.id) ? 'mine' : ''} ${m.channel === 'guild' ? 'guild' : ''}" data-msg-id="${esc(m.id)}">
      <div class="chat-msg-head">${avatarMini(m.avatar, 'chat')}<b>${esc(m.name)}</b><time>${clock(m.at)}</time>${adminFlag ? `<button class="chat-del" data-act="on-chat-del" data-id="${esc(m.id)}" title="${esc(L('Usuń wiadomość', 'Delete message'))}">×</button>` : ''}</div>
      <div class="chat-msg-text">${esc(m.text)}</div>
    </div>`).join('');
  }
  function chatHtml() {
    if (!isLoggedIn()) return onlineCta();
    const canGuild = !!guildInfo;
    const list = chatData[chatChannel] || [];
    return `<div class="chat-wrap">
      <div class="chat-head">
        <div class="chip-row">
          <button class="filter-pill ${chatChannel === 'world' ? 'active' : ''}" data-act="on-chat-channel" data-channel="world">${icon('globe')} ${esc(L('Czat świata', 'World chat'))}</button>
          <button class="filter-pill ${chatChannel === 'guild' ? 'active' : ''}" data-act="on-chat-channel" data-channel="guild" ${canGuild ? '' : 'disabled'}>${icon('users')} ${esc(L('Czat gildii', 'Guild chat'))}</button>
        </div>
        <span class="chip" id="chatCount">${icon('chat')} ${fmt(list.length)}</span>
      </div>
      ${!chatEnabled ? `<div class="chat-warn">${icon('info')} ${esc(L('Czat jest chwilowo wyłączony.', 'Chat is temporarily disabled.'))}</div>` : ''}
      <div class="chat-box" id="onlineChatBox">${chatMessagesHtml(chatChannel)}</div>
      <form class="chat-form" id="chatForm">
        <input class="text-input" id="onChatInput" type="text" maxlength="240" autocomplete="off" placeholder="${esc(L('Napisz wiadomość…', 'Type a message…'))}" ${chatEnabled ? '' : 'disabled'}>
        <button class="btn primary" type="submit" data-act="on-send-chat" ${chatEnabled ? '' : 'disabled'}>${icon('chat')} ${esc(L('Wyślij', 'Send'))}</button>
      </form>
      <div class="chat-hint">${esc(L('Rozmawiaj z graczami z całego świata. Wiadomości są widoczne dla wszystkich online.', 'Talk with players from all over the world. Messages are visible to everyone online.'))}</div>
    </div>`;
  }
  function updateChatBox() {
    const box = $('onlineChatBox'); if (!box) return;
    const atBottom = box.scrollTop + box.clientHeight >= box.scrollHeight - 30;
    box.innerHTML = chatMessagesHtml(chatChannel);
    if (atBottom) box.scrollTop = box.scrollHeight;
    if (I18N.isEn) I18N.translateTree(box);
    paintAvatars(box);
  }
  function scrollChat() { const box = $('onlineChatBox'); if (box) box.scrollTop = box.scrollHeight; }
  async function loadChat(channel, reset) {
    if (!isLoggedIn()) return;
    channel = channel === 'guild' ? 'guild' : 'world';
    try {
      const since = reset ? 0 : (chatLastFetch[channel] || 0);
      const r = await api('GET', '/api/chat?channel=' + channel + (since ? '&since=' + since : ''));
      chatEnabled = r.chatEnabled !== false;
      const incoming = r.messages || [];
      const cur = reset ? [] : (chatData[channel] || []);
      const seen = new Set(cur.map(m => m.id));
      incoming.forEach(m => { if (!seen.has(m.id)) { cur.push(m); seen.add(m.id); } });
      cur.sort((a, b) => (a.at || 0) - (b.at || 0));
      chatData[channel] = cur.slice(-80);
      chatLastFetch[channel] = Math.max(chatLastFetch[channel] || 0, ...incoming.map(m => m.at || 0), Date.now() - 2000);
      if (channel === chatChannel) {
      updateChatBox();
      const cnt = $('chatCount');
      if (cnt) cnt.innerHTML = `${icon('chat')} ${fmt((chatData[channel] || []).length)}`;
    }
    } catch (err) { if (!reset) { /* ignore poll errors */ } }
  }
  async function pollChat() {
    await loadChat('world', false);
    if (guildInfo) await loadChat('guild', false);
  }
  async function sendChat() {
    const inp = $('onChatInput'); if (!inp) return;
    const text = String(inp.value || '').trim();
    if (!text) return;
    if (!isLoggedIn()) { toast(L('Zaloguj się, aby pisać na czacie.', 'Log in to chat.'), 'warn', 'lock'); return; }
    try {
      const r = await api('POST', '/api/chat', { channel: chatChannel, text });
      inp.value = '';
      if (r.message) {
        const cur = chatData[chatChannel] || [];
        if (!cur.some(m => m.id === r.message.id)) cur.push(r.message);
        chatData[chatChannel] = cur.slice(-80);
        chatLastFetch[chatChannel] = Math.max(chatLastFetch[chatChannel] || 0, r.message.at || 0);
        updateChatBox(); scrollChat();
      }
      sound('click');
    } catch (err) { toast(errText(err), 'warn', 'info'); }
  }
  async function deleteChatMsg(id) {
    try {
      await api('POST', '/api/admin/messages/' + encodeURIComponent(id) + '/delete', {});
      chatData.world = chatData.world.filter(m => m.id !== id);
      chatData.guild = chatData.guild.filter(m => m.id !== id);
      updateChatBox();
      toast(L('Usunięto wiadomość.', 'Message deleted.'), 'good', 'check');
    } catch (err) { toast(errText(err), 'warn', 'info'); }
  }

  /* ---------- world titans ---------- */
  function renderTitanCard(t) {
    const def = worldTitanDef(t.id);
    const nm = I18N.isEn ? (t.nameEn || (def && def.nameEn) || t.name) : (t.name || (def && def.name));
    const pct = Math.max(0, Math.min(100, (t.hp / Math.max(1, t.maxHp)) * 100));
    const active = t.status === 'active' && t.hp > 0;
    const lootChips = (t.loot || []).slice(0, 6).map(l => `<span class="loot-chip">${icon(l.id)} ${esc(itemName(l.id))}</span>`).join('');
    const parts = (t.participants || []).slice(0, 5).map((p, i) => `<div class="titan-part"><span class="titan-rank">${i + 1}.</span>${avatarMini(p.avatar, 'tiny')}<b>${esc(p.name)}</b><span>${fmt(p.damage)}</span></div>`).join('');
    const respawn = t.respawnAt && t.respawnAt > Date.now() ? Math.ceil((t.respawnAt - Date.now()) / 1000) : t.respawnIn || 0;
    const hpText = active ? `${fmt(t.hp)} / ${fmt(t.maxHp)} HP` : L('Pokonany', 'Defeated');
    const canAttack = isLoggedIn() && active;
    return `<div class="titan-card ${active ? '' : 'dead'} ${t.myDamage > 0 ? 'joined' : ''}" data-titan-id="${esc(t.id)}">
      <div class="titan-head">
        <span class="ico-tile lg">${icon('trophy')}</span>
        <div class="titan-title"><h3>${esc(nm)} <span class="lvl-pill">Lv. ${t.level || 300}</span></h3>
          <div class="chip-row"><span class="chip gold">${icon('coin')} ${fmt(t.gold)}</span><span class="chip violet">${icon('spark')} ${fmt(t.xp)} XP</span><span class="chip violet">${icon('crown')} ${fmt(t.crystals)}</span></div>
        </div>
      </div>
      <div class="titan-hp"><div class="bar rose"><i data-titan-bar="${esc(t.id)}" style="width:${pct.toFixed(1)}%"></i></div>
        <div class="titan-hp-meta"><span data-titan-hp="${esc(t.id)}">${esc(hpText)}</span><span>${active ? (t.participantCount || 0) + ' ' + esc(L('uczestników', 'participants')) : `<span data-titan-respawn="${esc(t.id)}">${esc(L('Ożyje za', 'Respawns in'))} ${fmtTime(respawn)}</span>`}</span></div></div>
      <div class="titan-loot">${lootChips}</div>
      <div class="titan-meta">
        <div class="titan-parts">${parts || `<span class="chip">${esc(L('Brak obrażeń', 'No damage yet'))}</span>`}</div>
        <div class="titan-my">${t.myDamage > 0 ? `${esc(L('Moje obrażenia', 'My damage'))}: <b>${fmt(t.myDamage)}</b>${t.myRank ? ` (#${t.myRank})` : ''}` : ''}</div>
      </div>
      ${t.rewardLog && t.rewardLog.length ? `<div class="titan-rewards">${t.rewardLog.map(r => `<span class="chip">${icon('crown')} ${esc(r.name)}: ${fmt(r.gold)} ${esc(L('zł', 'gold'))}, ${Object.keys(r.items || {}).length} ${esc(L('przedm.', 'items'))}</span>`).join('')}</div>` : ''}
      <div class="titan-foot">
        <button class="btn small ${canAttack ? 'primary' : ''}" data-act="on-titan-attack" data-id="${esc(t.id)}" ${canAttack ? '' : 'disabled'}>${icon('swords')} ${esc(L('Atakuj', 'Attack'))}</button>
        <label class="toggle"><input type="checkbox" data-act="on-titan-auto" id="titanAutoChk" ${titanAuto ? 'checked' : ''} ${isLoggedIn() ? '' : 'disabled'}><span class="track"></span>${esc(L('Atak automatyczny', 'Auto attack'))}</label>
        <span class="titan-auto-note">${esc(L('Każde uderzenie zadaje obrażenia proporcjonalne do Twojego ataku. Nagrody dzielone są według udziału.', 'Each hit deals damage based on your attack. Rewards are shared by contribution.'))}</span>
      </div>
    </div>`;
  }
  function titansHtml() {
    const desc = `<div class="zone-note"><span>${icon('trophy')} ${esc(L('Tytani to potężni bossowie świata, których pokonuje się w grupie. Obrażenia i nagrody dzielone są proporcjonalnie do udziału. Wymagany poziom walki: 100.', 'Titans are mighty world bosses defeated together. Damage and rewards are shared according to contribution. Required combat level: 100.'))}</span></div>`;
    if (!titanData.length) return desc + `<div class="empty-state">${esc(L('Ładowanie…', 'Loading…'))}</div>`;
    return `${desc}${isLoggedIn() ? '' : `<div class="prem-login"><span>${icon('lock')} ${esc(L('Zaloguj się, aby atakować Tytanów i zdobywać nagrody.', 'Log in to attack Titans and earn rewards.'))}</span><button class="btn small primary" data-act="on-open-auth">${esc(L('Zaloguj się', 'Log in'))}</button></div>`}<div class="titan-list">${titanData.map(renderTitanCard).join('')}</div>`;
  }
  async function loadTitans(silent) {
    try {
      const r = await api('GET', '/api/titans', undefined, { noAuthReset: true });
      titanData = r.titans || [];
      const st = PK && PK.getState ? PK.getState() : null;
      if (st && st.ui.view === 'online' && st.ui.tabs.online === 'titans') {
        const focused = document.activeElement && (document.activeElement.id === 'titanAutoChk' || /^titanHp_/.test(document.activeElement.id || ''));
        if (!focused) refreshOnlineIfActive(!silent);
      }
    } catch (err) { if (!silent) toast(errText(err), 'warn', 'info'); }
  }
  function updateTitanLocal(id, r) {
    const t = titanData.find(x => x.id === id); if (!t) return;
    t.hp = r.hp; if (r.maxHp) t.maxHp = r.maxHp;
    t.myDamage = (t.myDamage || 0) + (r.damage || 0);
    if (r.killed) { t.status = 'dead'; t.hp = 0; t.respawnAt = Date.now() + (r.respawnIn || 60) * 1000; t.respawnIn = r.respawnIn || 60; }
    refreshOnlineIfActive(true);
  }
  function applyTitanReward(reward, r) {
    const st = PK.getState(); if (!st || !reward) return;
    if (r && r.rev) saveRev = r.rev;
    if (r && r.crystals != null) { crystals = num(r.crystals); applyCrystalsToState(crystals); }
    const gold = num(reward.gold), xp = num(reward.xp), items = reward.items || {};
    if (gold > 0) { st.gold = (st.gold || 0) + gold; st.stats.goldTotal = (st.stats.goldTotal || 0) + gold; }
    if (xp > 0) {
      st.xp.combat = (st.xp.combat || 0) + xp;
      st.stats.xpTotal = (st.stats.xpTotal || 0) + xp;
      while (st.lvl.combat < 300) {
        const need = D.xpForLevel ? D.xpForLevel(st.lvl.combat) : Math.round(24 * Math.pow(st.lvl.combat, 1.6));
        if (st.xp.combat < need) break;
        st.xp.combat -= need; st.lvl.combat++;
      }
      if (st.lvl.combat >= 300) st.xp.combat = Math.min(st.xp.combat, Math.round(24 * Math.pow(300, 1.6)) - 1);
    }
    Object.keys(items).forEach(id => { if (items[id] > 0) PK.addItem(id, items[id]); });
    if (r && r.crystals != null) { crystals = num(r.crystals); applyCrystalsToState(crystals); }
    else if ((reward.crystals || 0) > 0) { crystals = (num(crystals) + num(reward.crystals)); applyCrystalsToState(crystals); }
    st.counters = st.counters || {}; st.counters.kills = (st.counters.kills || 0) + 1;
    st.counters.enemyKills = st.counters.enemyKills || {};
    st.counters.enemyKills[reward.titanId] = (st.counters.enemyKills[reward.titanId] || 0) + 1;
    st.stats.kills = (st.stats.kills || 0) + 1;
    const parts = [`+${fmt(gold)} ${L('zł', 'gold')}`, `+${fmt(xp)} XP`];
    if (reward.crystals) parts.push(`+${fmt(reward.crystals)} ${L('kryształów', 'crystals')}`);
    Object.keys(items).forEach(id => parts.push(`${items[id]}× ${itemName(id)}`));
    toast(L('Tytan pokonany! Nagroda: ', 'Titan defeated! Reward: ') + parts.join(', '), 'level', 'trophy');
    log(L('Nagroda za Tytana (', 'Titan reward (') + reward.rank + L(' m.): ', ' place): ') + parts.join(', '), 'gold');
    PK.saveGame(false);
    PK.markDirty({ panel: true, top: true, right: true, profile: true, mobile: true, hero: true });
  }
  async function attackTitan(id, auto) {
    if (!isLoggedIn()) { if (!auto) toast(L('Zaloguj się, aby atakować Tytanów.', 'Log in to attack Titans.'), 'warn', 'lock'); titanAuto = false; return; }
    if (titanBusy) return;
    titanBusy = true;
    try {
      await flushSave(true);
      const hs = PK.heroStats ? PK.heroStats() : { atk: 50 };
      const damage = Math.max(1, Math.round(num(hs.atk) * (0.9 + Math.random() * 0.25)));
      const r = await api('POST', '/api/titans/attack', { titanId: id, damage });
      if (r.rev) saveRev = r.rev;
      updateTitanLocal(id, r);
      if (r.killed) {
        titanAuto = false;
        if (r.reward) applyTitanReward(r.reward, r);
        else if (r.crystals != null) { crystals = num(r.crystals); applyCrystalsToState(crystals); }
        toast(L('Tytan został pokonany!', 'The Titan has been defeated!'), 'level', 'trophy');
        sound('level');
        await loadTitans(true);
        loadLeaderboard();
      } else if (!auto) sound('click');
    } catch (err) {
      if (!auto) toast(errText(err), 'warn', 'info');
      if (err.code === 'TYTAN_MARTWY' || err.code === 'ZA_NISKI_POZIOM') { titanAuto = false; loadTitans(true); }
      if (err.status === 401) titanAuto = false;
    }
    titanBusy = false;
  }
  function tickTitans() {
    const st = PK && PK.getState ? PK.getState() : null;
    if (!st || st.ui.view !== 'online' || st.ui.tabs.online !== 'titans') { titanAuto = false; return; }
    if (titanAuto && isLoggedIn() && !titanBusy) {
      const target = titanData.find(t => t.status === 'active' && t.hp > 0 && (!t.respawnAt || t.respawnAt <= Date.now()));
      if (target) attackTitan(target.id, true);
    }
    const now = Date.now();
    document.querySelectorAll('[data-titan-respawn]').forEach(el => {
      const id = el.getAttribute('data-titan-respawn');
      const t = titanData.find(x => x.id === id); if (!t) return;
      const sec = Math.max(0, Math.ceil(((t.respawnAt || 0) - now) / 1000));
      el.textContent = L('Ożyje za ', 'Respawns in ') + fmtTime(sec);
    });
  }

  /* ---------- leaderboard ---------- */
  function leaderHtml() {
    if (!leaderData) return `<div class="empty-state">${esc(L('Ładowanie…', 'Loading…'))}</div>`;
    const boards = [['level', L('Poziom łączny', 'Total level')], ['gold', L('Złoto', 'Gold')], ['titan', L('Obrażenia w Tytanach', 'Titan damage')]].map(b =>
      `<button class="filter-pill ${leaderBoard === b[0] ? 'active' : ''}" data-act="on-lb-board" data-board="${b[0]}">${esc(b[1])}</button>`).join('');
    const rows = leaderBoard === 'gold' ? leaderData.byGold : leaderBoard === 'titan' ? leaderData.byTitan : leaderData.byLevel;
    const body = (rows || []).map((r, i) => {
      const meCls = me && r.id === me.id ? 'me' : '';
      const val = leaderBoard === 'gold' ? `${fmt(r.gold)} ${L('zł', 'gold')}` : leaderBoard === 'titan' ? `${fmt(r.titanDamage)} DMG` : `${fmt(r.totalLevel)} (${L('walka', 'combat')} ${fmt(r.combat)})`;
      return `<tr class="${meCls}"><td><span class="lb-rank ${i < 3 ? 'top' : ''}">${i + 1}</span></td><td><span class="lb-player">${avatarMini(r.avatar, 'lb')}<b>${esc(r.name)}</b>${r.guild ? ` <span class="chip gold">[${esc(r.guild)}]</span>` : ''}</span></td><td>${val}</td><td>${fmt(r.quests)}</td></tr>`;
    }).join('');
    return `<div class="lb-head"><span class="chip">${icon('users')} ${fmt(leaderData.online || 0)} ${esc(L('graczy online', 'players online'))}</span><div class="chip-row">${boards}</div></div>
      <div class="lb-table-wrap"><table class="lb-table"><thead><tr><th>#</th><th>${esc(L('Gracz', 'Player'))}</th><th>${esc(L('Wynik', 'Score'))}</th><th>${esc(L('Zadania', 'Quests'))}</th></tr></thead><tbody>${body || `<tr><td colspan="4" class="empty-state">${esc(L('Brak danych.', 'No data.'))}</td></tr>`}</tbody></table></div>`;
  }
  async function loadLeaderboard() {
    try {
      leaderData = await api('GET', '/api/leaderboard', undefined, { noAuthReset: true });
      const st = PK && PK.getState ? PK.getState() : null;
      if (st && st.ui.view === 'online' && st.ui.tabs.online === 'ranking') refreshOnlineIfActive(true);
    } catch (err) { /* ignore */ }
  }

  /* ---------- online actions ---------- */
  function toggleFullscreen() {
    try {
      const doc = document, root = document.documentElement;
      const active = doc.fullscreenElement || doc.webkitFullscreenElement;
      if (active) { const exit = doc.exitFullscreen || doc.webkitExitFullscreen; if (exit) exit.call(doc); return; }
      const req = root.requestFullscreen || root.webkitRequestFullscreen;
      if (req) { const p = req.call(root); if (p && p.catch) p.catch(() => {}); }
    } catch (err) { /* ignore */ }
  }
  function readVal(id) { const el = $(id); return el ? String(el.value || '').trim() : ''; }
  async function handleOnlineAction(act, el) {
    const ds = el.dataset || {};
    switch (act) {
      case 'on-lang': setLanguage(ds.lang); break;
      case 'on-fullscreen': toggleFullscreen(); break;
      case 'on-play-offline': hideAuthGate(); toast(L('Tryb offline: postęp zapisuje się tylko w tej przeglądarce.', 'Offline mode: progress is saved in this browser only.'), 'info', 'logo'); break;
      case 'on-open-auth': authMode = 'login'; authError = ''; authGateOpen = true; renderAuthGate(); break;
      case 'on-open-server': authMode = 'login'; authError = ''; authGateOpen = true; renderAuthGate(); { const inp = $('apkServerUrl'); if (inp) { try { inp.scrollIntoView({ block: 'center' }); inp.focus(); } catch (e) {} } } break;
      case 'on-save-server': {
        let url = readVal('apkServerUrl').replace(/\/+$/, '');
        if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
        try { if (url) localStorage.setItem('pk_api_base', url); else localStorage.removeItem('pk_api_base'); } catch (e) { /* ignore */ }
        location.reload();
        break;
      }
      case 'on-auth-mode': authMode = ds.mode === 'register' ? 'register' : 'login'; authError = ''; authBusy = false; renderAuthGate(); break;
      case 'on-logout': logout(true); break;
      case 'on-pay-method': payMethod = ds.method || 'card'; markPanel(); break;
      case 'on-buy-pack': buyPack(ds.pack); break;
      case 'on-cancel-order': cancelPremiumOrder(ds.id); break;
      case 'on-buy-good': buyGood(ds.id); break;
      case 'on-open-chest': openPremiumChest(); break;
      case 'on-use-title': useTitleItem(ds.id); break;
      case 'on-guild-create': guildAction('/api/guild/create', { name: readVal('guildNameInput'), tag: readVal('guildTagInput'), desc: readVal('guildDescInput') }, L('Gildia założona!', 'Guild created!')); break;
      case 'on-guild-join': guildAction('/api/guild/join', { guildId: ds.id }, L('Dołączono do gildii!', 'Joined the guild!')); break;
      case 'on-guild-leave': guildAction('/api/guild/leave', {}, L('Opuściłeś gildię.', 'You left the guild.')); break;
      case 'on-guild-kick': guildAction('/api/guild/kick', { userId: ds.id }, L('Wyrzucono członka gildii.', 'Member removed.')); break;
      case 'on-guild-desc': guildAction('/api/guild/update', { desc: readVal('guildDescInput') }, L('Zapisano opis gildii.', 'Guild description saved.')); break;
      case 'on-chat-channel': chatChannel = ds.channel === 'guild' ? 'guild' : 'world'; lastPanelInputAt = 0; loadChat(chatChannel, true); refreshOnlineIfActive(true); break;
      case 'on-send-chat': sendChat(); break;
      case 'on-chat-del': deleteChatMsg(ds.id); break;
      case 'on-titan-attack': attackTitan(ds.id, false); break;
      case 'on-titan-auto': titanAuto = !!el.checked; if (titanAuto) tickTitans(); break;
      case 'on-lb-board': leaderBoard = ds.board || 'level'; refreshOnlineIfActive(true); break;
      case 'on-admin-open': openAdmin(); break;
      case 'on-admin-close': closeAdmin(); break;
      case 'on-admin-tab': adminTab = ds.tab || 'overview'; adminSelected = ''; adminDirty = false; renderAdmin(); loadAdminTab(); break;
      default: if (act.startsWith('on-admin-')) handleAdminAction(act, el, ds); break;
    }
  }

  /* ---------- admin panel ---------- */
  const ADMIN_TABS = [['overview', 'Przegląd', 'book'], ['users', 'Użytkownicy', 'users'], ['payments', 'Płatności', 'crown'], ['events', 'Eventy', 'spark'], ['settings', 'Ustawienia', 'gear'], ['moderation', 'Moderacja', 'shield'], ['logs', 'Logi', 'scroll']];
  function openAdmin() {
    if (!adminFlag) { toast(L('Brak uprawnień.', 'No permission.'), 'warn', 'lock'); return; }
    adminOpen = true; adminTab = 'overview'; adminData = {}; adminSelected = ''; adminDirty = false;
    renderAdmin(); loadAdminTab();
  }
  function closeAdmin() {
    adminOpen = false; adminDirty = false;
    const el = $('adminOverlay'); if (el) el.remove();
    document.body.classList.remove('admin-open');
  }
  function adminShell(bodyHtml) {
    const tabs = ADMIN_TABS.map(t => `<button class="admin-tab ${adminTab === t[0] ? 'active' : ''}" data-act="on-admin-tab" data-tab="${t[0]}">${icon(t[2])}<span>${esc(L(t[1], ({ 'Przegląd': 'Overview', 'Użytkownicy': 'Users', 'Płatności': 'Payments', 'Eventy': 'Events', 'Ustawienia': 'Settings', 'Moderacja': 'Moderation', 'Logi': 'Logs' })[t[1]] || t[1]))}</span></button>`).join('');
    return `<div class="admin-panel" role="dialog" aria-modal="true">
      <div class="admin-head"><div class="admin-title"><span class="ico-tile">${icon('gear')}</span><div><h2>${esc(L('Panel administratora', 'Admin Panel'))}</h2><small>${esc(L('Zarządzaj grą, użytkownikami i eventami.', 'Manage the game, users and events.'))}</small></div></div><div class="chip-row"><button class="btn small" data-act="on-admin-refresh">${icon('clock')} ${esc(L('Odśwież', 'Refresh'))}</button><button class="btn small danger" data-act="on-admin-close">${icon('close')} ${esc(L('Zamknij', 'Close'))}</button></div></div>
      <div class="admin-tabs">${tabs}</div>
      <div class="admin-body" id="adminBody">${bodyHtml}</div>
    </div>`;
  }
  function renderAdmin() {
    if (!adminOpen) return;
    let root = $('adminOverlay');
    if (!root) { root = document.createElement('div'); root.id = 'adminOverlay'; root.className = 'admin-overlay'; document.body.appendChild(root); }
    document.body.classList.add('admin-open');
    let body = '';
    if (adminTab === 'overview') body = adminOverviewHtml();
    else if (adminTab === 'users') body = adminUsersHtml();
    else if (adminTab === 'payments') body = adminPaymentsHtml();
    else if (adminTab === 'events') body = adminEventsHtml();
    else if (adminTab === 'settings') body = adminSettingsHtml();
    else if (adminTab === 'moderation') body = adminModerationHtml();
    else body = adminLogsHtml();
    root.innerHTML = adminShell(body);
    if (I18N.isEn) I18N.translateTree(root);
    paintAvatars(root);
  }
  function loadingHtml() { return `<div class="empty-state">${esc(L('Ładowanie…', 'Loading…'))}</div>`; }
  function adminOverviewHtml() {
    const d = adminData.overview; if (!d) return loadingHtml();
    const s = d.stats || {};
    const cards = [['users', L('Użytkownicy łącznie', 'Total users'), s.users], ['users', L('Online teraz', 'Online now'), s.online], ['lock', L('Zablokowani', 'Blocked'), s.blocked],
      ['users', L('Gildie', 'Guilds'), s.guilds], ['chat', L('Wiadomości', 'Messages'), s.messages], ['spark', L('Aktywne eventy', 'Active events'), s.activeEvents],
      ['shield', L('Blokady IP', 'IP bans'), s.ipBans], ['trophy', L('Tytani żywi', 'Titans alive'), s.titansAlive],
      ['crown', L('Zakupy premium', 'Premium purchases'), s.purchases], ['coin', L('Przychód', 'Revenue'), (num(s.revenue)).toFixed(2) + ' ' + (s.paymentCurrency || 'PLN')],
      ['clock', L('Płatności oczekujące', 'Pending payments'), s.pendingPayments], ['crown', L('Kryształy w obiegu', 'Crystals in circulation'), fmt(s.crystalsInCirculation)]].map(c =>
      `<div class="admin-stat"><span class="ico-tile sm">${icon(c[0])}</span><div><small>${esc(c[1])}</small><b>${esc(typeof c[2] === 'number' ? fmt(c[2]) : String(c[2] == null ? '—' : c[2]))}</b></div></div>`).join('');
    const online = (d.online || []).map(u => `<span class="chip good">${icon('users')} ${esc(u.name)} <small>${esc(u.ip || '')}</small></span>`).join('') || `<span class="chip">${esc(L('Brak danych.', 'No data.'))}</span>`;
    const logs = (d.logs || []).slice(0, 12).map(l => `<div class="admin-log-row"><time>${clock(l.at)}</time><b>${esc(l.actor)}</b><span class="chip">${esc(l.action)}</span><span>${esc(l.detail)}</span></div>`).join('') || `<div class="empty-state">${esc(L('Brak danych.', 'No data.'))}</div>`;
    return `<div class="admin-stats">${cards}</div>
      <div class="section-label">${esc(L('Gracze online', 'Players online'))} <b>${fmt((d.online || []).length)}</b></div><div class="chip-row" style="margin-bottom:12px">${online}</div>
      <div class="section-label">${esc(L('Ostatnie zdarzenia', 'Recent events'))}</div><div class="admin-logs">${logs}</div>`;
  }
  function adminUsersHtml() {
    if (!adminData.users) return `<div class="inline-form"><input class="text-input" id="adminUserSearch" value="${esc(adminSearch)}" placeholder="${esc(L('Szukaj użytkownika…', 'Search user…'))}" data-no-i18n><button class="btn small" data-act="on-admin-search">${icon('users')} ${esc(L('Szukaj', 'Search'))}</button></div>` + loadingHtml();
    const rows = (adminData.users || []).map(u => {
      const isSel = adminSelected === u.id;
      const sel = isSel ? `<tr class="admin-user-detail"><td colspan="7">${adminUserDetailHtml(u)}</td></tr>` : '';
      const muteTxt = u.mutedUntil && u.mutedUntil > Date.now() ? `<span class="chip bad">${esc(L('Wyciszony', 'Muted'))}</span>` : '';
      return `<tr class="${u.blocked ? 'blocked' : ''} ${isSel ? 'selected' : ''}">
        <td><span class="lb-player">${avatarMini(u.avatar, 'lb')}<b>${esc(u.name)}</b></span> ${u.role === 'admin' ? '<span class="chip gold">★</span>' : ''} ${u.blocked ? `<span class="chip bad">${esc(L('Zablokowany', 'Blocked'))}</span>` : ''} ${muteTxt}</td>
        <td>${u.online ? `<span class="chip good">${esc(L('Online', 'Online'))}</span>` : `<span class="chip">${esc(L('Offline', 'Offline'))}</span>`}<br><small>${dateStr(u.lastSeen)}</small></td>
        <td><small>${esc(u.lastIp || '—')}</small></td>
        <td>${fmt(u.totalLevel)} / ${fmt(u.combat)}</td>
        <td>${fmt(u.crystals)}</td>
        <td>${esc(u.guild || '—')}</td>
        <td><button class="btn tiny" data-act="on-admin-select-user" data-id="${esc(u.id)}">${icon('gear')} ${esc(L('Zarządzaj', 'Manage'))}</button></td>
      </tr>${sel}`;
    }).join('');
    const bans = (adminData.userIps || []).map(b => `<span class="chip bad">${icon('lock')} ${esc(b.ip)} <button class="chat-del" data-act="on-admin-ip-unblock" data-ip="${esc(b.ip)}">×</button></span>`).join('') || `<span class="chip">${esc(L('Brak blokad IP.', 'No IP bans.'))}</span>`;
    return `<div class="admin-toolbar"><div class="inline-form" style="margin:0"><input class="text-input" id="adminUserSearch" value="${esc(adminSearch)}" placeholder="${esc(L('Szukaj użytkownika…', 'Search user…'))}" data-no-i18n><button class="btn small" data-act="on-admin-search">${icon('users')} ${esc(L('Szukaj', 'Search'))}</button></div><span class="chip">${esc(L('Użytkownicy', 'Users'))}: ${fmt((adminData.users || []).length)}</span></div>
      <div class="admin-ip-row"><span class="section-label" style="margin:0">${esc(L('Blokady IP', 'IP bans'))}</span>${bans}</div>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>${esc(L('Gracz', 'Player'))}</th><th>${esc(L('Status', 'Status'))}</th><th>IP</th><th>${esc(L('Poziom / Walka', 'Level / Combat'))}</th><th>${esc(L('Kryształy', 'Crystals'))}</th><th>${esc(L('Gildia', 'Guild'))}</th><th></th></tr></thead><tbody>${rows || `<tr><td colspan="7" class="empty-state">${esc(L('Brak danych.', 'No data.'))}</td></tr>`}</tbody></table></div>`;
  }
  function adminUserDetailHtml(u) {
    return `<div class="admin-detail">
      <div class="admin-detail-head"><b>${esc(u.name)}</b> <span class="chip">ID: ${esc(u.id)}</span><span class="chip">${esc(L('Zapis', 'Save'))}: ${u.hasSave ? '✓' : '—'}</span><span class="chip">${esc(L('Zadania', 'Quests'))}: ${fmt(u.quests)}</span><span class="chip">${esc(L('Złoto', 'Gold'))}: ${fmt(u.gold)}</span><span class="chip">${esc(L('Zakupy', 'Purchases'))}: ${fmt(u.purchases)}</span><span class="chip">${esc(L('Język', 'Language'))}: ${esc(u.lang || 'pl')}</span></div>
      <div class="admin-actions-row">
        <button class="btn tiny ${u.blocked ? 'moss' : 'danger'}" data-act="on-admin-block" data-id="${esc(u.id)}" data-blocked="${u.blocked ? '0' : '1'}">${icon('lock')} ${esc(u.blocked ? L('Odblokuj', 'Unblock') : L('Zablokuj', 'Block'))}</button>
        <button class="btn tiny" data-act="on-admin-kick" data-id="${esc(u.id)}">${icon('close')} ${esc(L('Wyrzuć z gry', 'Kick'))}</button>
        <button class="btn tiny" data-act="on-admin-mute" data-id="${esc(u.id)}" data-minutes="60">${icon('chat')} ${esc(L('Wycisz 60 min', 'Mute 60 min'))}</button>
        <button class="btn tiny" data-act="on-admin-mute" data-id="${esc(u.id)}" data-minutes="0">${esc(L('Odcisz', 'Unmute'))}</button>
        ${me && u.id !== me.id ? `<button class="btn tiny ${u.role === 'admin' ? 'danger' : 'moss'}" data-act="on-admin-role" data-id="${esc(u.id)}" data-admin="${u.role === 'admin' ? '0' : '1'}">${icon('gear')} ${esc(u.role === 'admin' ? L('Odbierz admina', 'Revoke admin') : L('Nadaj admina', 'Grant admin'))}</button>` : ''}
        <button class="btn tiny danger" data-act="on-admin-reset-save" data-id="${esc(u.id)}">${icon('trash')} ${esc(L('Reset zapisu', 'Reset save'))}</button>
        <button class="btn tiny danger" data-act="on-admin-delete-user" data-id="${esc(u.id)}">${icon('trash')} ${esc(L('Usuń konto', 'Delete account'))}</button>
      </div>
      <div class="admin-forms">
        <div class="admin-form"><b>${esc(L('Dodaj kryształy / złoto / przedmiot', 'Add crystals / gold / item'))}</b>
          <div class="inline-form"><input class="text-input short" id="grantCrystals" type="number" placeholder="${esc(L('Kryształy', 'Crystals'))}" data-no-i18n><input class="text-input short" id="grantGold" type="number" placeholder="${esc(L('Złoto', 'Gold'))}" data-no-i18n></div>
          <div class="inline-form"><input class="text-input" id="grantItem" placeholder="${esc(L('Przedmiot (ID)', 'Item (ID)'))}" data-no-i18n><input class="text-input short" id="grantQty" type="number" value="1" data-no-i18n><button class="btn small primary" data-act="on-admin-grant" data-id="${esc(u.id)}">${esc(L('Przyznaj', 'Grant'))}</button></div>
        </div>
        <div class="admin-form"><b>${esc(L('Zmień hasło', 'Change password'))}</b>
          <div class="inline-form"><input class="text-input" id="adminNewPass" type="password" placeholder="${esc(L('Nowe hasło', 'New password'))}" data-no-i18n><button class="btn small" data-act="on-admin-password" data-id="${esc(u.id)}">${esc(L('Zmień hasło', 'Change password'))}</button></div>
        </div>
        <div class="admin-form"><b>${esc(L('Blokada IP', 'Ban IP'))}</b>
          <div class="inline-form"><input class="text-input" id="adminBanIp" value="${esc(u.lastIp || '')}" placeholder="IP" data-no-i18n><input class="text-input short" id="adminBanMin" type="number" placeholder="${esc(L('Min', 'Min'))}" data-no-i18n><button class="btn small danger" data-act="on-admin-ip-block">${icon('lock')} ${esc(L('Blokuj IP', 'Ban IP'))}</button></div>
        </div>
      </div>
    </div>`;
  }
  function adminEventsHtml() {
    const d = adminData.overview; if (!d) return loadingHtml();
    const evs = d.events || [];
    const rows = evs.map(e => `<div class="admin-event ${e.active ? 'active' : ''}">
      <div class="admin-event-head"><div><b>${esc(I18N.isEn ? (e.nameEn || e.name) : e.name)}</b> <span class="chip ${e.active ? 'good' : ''}">${esc(e.active ? L('Włączony', 'Enabled') : L('Wyłączony', 'Disabled'))}</span> <span class="chip">${esc(e.type)}</span>${e.endsAt ? `<span class="chip">${esc(L('Do', 'Until'))}: ${esc(dateStr(e.endsAt))} ${clock(e.endsAt)}</span>` : ''}</div>
        <div class="chip-row"><button class="btn tiny ${e.active ? 'danger' : 'moss'}" data-act="on-admin-event-toggle" data-id="${esc(e.id)}" data-active="${e.active ? '0' : '1'}">${esc(e.active ? L('Wyłącz', 'Disable') : L('Włącz', 'Enable'))}</button><button class="btn tiny ghost danger" data-act="on-admin-event-del" data-id="${esc(e.id)}">${icon('trash')} ${esc(L('Usuń', 'Delete'))}</button></div></div>
      <div class="admin-event-grid">
        <label>${esc(L('Mnożnik XP', 'XP multiplier'))}<input class="text-input short" type="number" step="0.1" id="evx_${esc(e.id)}" value="${num(e.xpMult)}" data-no-i18n></label>
        <label>${esc(L('Mnożnik łupów', 'Loot multiplier'))}<input class="text-input short" type="number" step="0.1" id="evl_${esc(e.id)}" value="${num(e.lootMult)}" data-no-i18n></label>
        <label>${esc(L('Mnożnik złota', 'Gold multiplier'))}<input class="text-input short" type="number" step="0.1" id="evg_${esc(e.id)}" value="${num(e.goldMult)}" data-no-i18n></label>
        <label>${esc(L('Mnożnik szybkości', 'Speed multiplier'))}<input class="text-input short" type="number" step="0.1" id="evq_${esc(e.id)}" value="${num(e.speedMult)}" data-no-i18n></label>
        <label>${esc(L('Mnożnik farmy', 'Farm multiplier'))}<input class="text-input short" type="number" step="0.1" id="evf_${esc(e.id)}" value="${num(e.farmMult)}" data-no-i18n></label>
        <button class="btn tiny primary" data-act="on-admin-event-save" data-id="${esc(e.id)}">${esc(L('Zapisz', 'Save'))}</button>
      </div>
    </div>`).join('') || `<div class="empty-state">${esc(L('Brak aktywnych eventów', 'No active events'))}</div>`;
    return `<div class="section-label">${esc(L('Eventy', 'Events'))} <b>${fmt(evs.filter(e => e.active).length)} / ${fmt(evs.length)}</b></div>
      <div class="admin-events">${rows}</div>
      <div class="admin-form" style="margin-top:14px"><b>${esc(L('Nowy event', 'New event'))}</b>
        <div class="inline-form"><input class="text-input" id="newEvName" placeholder="${esc(L('Nazwa eventu', 'Event name'))}" data-no-i18n><select class="text-input short" id="newEvType" data-no-i18n><option value="xp">XP</option><option value="loot">loot</option><option value="gold">gold</option><option value="speed">speed</option><option value="custom">custom</option></select></div>
        <div class="inline-form"><input class="text-input short" id="newEvXp" type="number" step="0.1" placeholder="XP ×" value="2" data-no-i18n><input class="text-input short" id="newEvLoot" type="number" step="0.1" placeholder="Loot ×" value="1" data-no-i18n><input class="text-input short" id="newEvGold" type="number" step="0.1" placeholder="Gold ×" value="1" data-no-i18n><input class="text-input short" id="newEvSpeed" type="number" step="0.1" placeholder="Speed ×" value="1" data-no-i18n><input class="text-input short" id="newEvHours" type="number" step="1" placeholder="${esc(L('Godziny', 'Hours'))}" value="24" data-no-i18n><button class="btn small primary" data-act="on-admin-event-new">${icon('spark')} ${esc(L('Dodaj event', 'Add event'))}</button></div>
      </div>`;
  }
  function adminSettingsHtml() {
    const d = adminData.overview; if (!d) return loadingHtml();
    const s = d.settings || {};
    const row = (id, label, type, val, hint) => `<label class="admin-field"><span>${esc(label)}${hint ? ` <small>${esc(hint)}</small>` : ''}</span>${type === 'checkbox' ? `<input type="checkbox" id="${id}" ${val ? 'checked' : ''}>` : `<input class="text-input" id="${id}" type="${type || 'text'}" value="${esc(val == null ? '' : val)}" data-no-i18n>`}</label>`;
    return `<div class="admin-settings-grid">
      ${row('asetMaint', L('Przerwa techniczna', 'Maintenance mode'), 'checkbox', !!s.maintenance)}
      ${row('asetReg', L('Rejestracja otwarta', 'Registration open'), 'checkbox', s.registrationOpen !== false)}
      ${row('asetChat', L('Czat włączony', 'Chat enabled'), 'checkbox', s.chatEnabled !== false)}
      ${row('asetMaxChat', L('Maks. długość czatu', 'Max chat length'), 'number', s.maxChatLen || 240)}
      ${row('asetXp', L('Globalny mnożnik XP', 'Global XP multiplier'), 'number', s.globalXpMult || 1)}
      ${row('asetLoot', L('Globalny mnożnik łupów', 'Global loot multiplier'), 'number', s.globalLootMult || 1)}
      ${row('asetGold', L('Globalny mnożnik złota', 'Global gold multiplier'), 'number', s.globalGoldMult || 1)}
      ${row('asetSpeed', L('Globalny mnożnik szybkości', 'Global speed multiplier'), 'number', s.globalSpeedMult || 1)}
      ${row('asetTitan', L('Mnożnik eventów Tytanów', 'Titan event multiplier'), 'number', s.titanEventMult || 1)}
    </div>
    <div class="admin-settings-grid">
      ${row('asetMaintMsg', L('Wiadomość przerwy', 'Maintenance message'), 'text', s.maintenanceMsg || '')}
      ${row('asetMaintMsgEn', L('Wiadomość przerwy (EN)', 'Maintenance message (EN)'), 'text', s.maintenanceMsgEn || '')}
      ${row('asetAnn', L('Ogłoszenie', 'Announcement'), 'text', s.announcement || '')}
      ${row('asetAnnEn', L('Ogłoszenie (EN)', 'Announcement (EN)'), 'text', s.announcementEn || '')}
      ${row('asetAnnMin', L('Czas ogłoszenia (min)', 'Announcement time (min)'), 'number', 0)}
    </div>
    <button class="btn primary" data-act="on-admin-save-settings">${icon('check')} ${esc(L('Zapisz ustawienia', 'Save settings'))}</button>`;
  }
  function adminPaymentsHtml() {
    const d = adminData.payments; if (!d) return loadingHtml();
    const cfg = d.config || {}; const st = d.stats || {};
    const methodLabels = { card: ['Karta', 'Card'], blik: ['BLIK', 'BLIK'], transfer: ['Przelew', 'Transfer'], paypal: ['PayPal', 'PayPal'] };
    const currencies = d.currencies || ['PLN', 'EUR', 'USD', 'GBP'];
    const modeLabel = cfg.mode === 'external' ? L('Zewnętrzna bramka', 'External gateway') : L('Symulowana (demo)', 'Simulated (demo)');
    const cards = [
      ['coin', L('Przychód', 'Revenue'), num(st.revenue).toFixed(2) + ' ' + (st.currency || cfg.currency || 'PLN')],
      ['check', L('Opłacone zakupy', 'Paid purchases'), fmt(st.purchases)],
      ['clock', L('Oczekujące zamówienia', 'Pending orders'), fmt(st.pending)],
      ['trash', L('Zwroty', 'Refunds'), fmt(st.refunded)],
      ['crown', L('Tryb płatności', 'Payment mode'), modeLabel]
    ].map(c => `<div class="admin-stat"><span class="ico-tile sm">${icon(c[0])}</span><div><small>${esc(c[1])}</small><b>${esc(String(c[2] == null ? '—' : c[2]))}</b></div></div>`).join('');
    const methods = (d.methods || Object.keys(methodLabels)).map(m => {
      const lb = methodLabels[m] || [m, m];
      return `<label class="pay-check"><input type="checkbox" id="payM_${esc(m)}" ${cfg.methods && cfg.methods[m] ? 'checked' : ''}><span>${esc(I18N.isEn ? lb[1] : lb[0])}</span></label>`;
    }).join('');
    const currencyOpts = currencies.map(c => `<option value="${esc(c)}" ${cfg.currency === c ? 'selected' : ''}>${esc(c)}</option>`).join('');
    const packRows = PREMIUM_PACK_IDS.map(id => {
      const p = (cfg.packs && cfg.packs[id]) || { enabled: true, crystals: 0, price: 0 };
      const nm = PACK_NAMES[id] || [id, id];
      return `<tr>
        <td><label class="pay-check"><input type="checkbox" id="payPackEnabled_${esc(id)}" ${p.enabled ? 'checked' : ''}><span><b>${esc(I18N.isEn ? nm[1] : nm[0])}</b> <small>${esc(id)}</small></span></label></td>
        <td><input class="text-input short" type="number" min="1" step="1" id="payPackCrystals_${esc(id)}" value="${Math.round(num(p.crystals))}" data-no-i18n></td>
        <td><input class="text-input short" type="number" min="0.01" step="0.01" id="payPackPrice_${esc(id)}" value="${num(p.price).toFixed(2)}" data-no-i18n></td>
      </tr>`;
    }).join('');
    const goodRows = Object.keys(GOODS_PRICES).map(id => `<tr>
      <td><b>${esc(itemName(id))}</b> <small>${esc(id)}</small></td>
      <td><input class="text-input short" type="number" min="1" step="1" id="payGoodCrystals_${esc(id)}" value="${Math.round(num((cfg.goods && cfg.goods[id]) || GOODS_PRICES[id]))}" data-no-i18n></td>
    </tr>`).join('');
    const orderStatus = s => s === 'pending' ? L('Oczekuje', 'Pending') : s === 'paid' ? L('Opłacone', 'Paid') : s === 'cancelled' ? L('Anulowane', 'Cancelled') : s;
    const orders = (d.orders || []).slice(0, 40).map(o => `<div class="admin-mod-row pay-order-row">
      <span class="chip">${esc(o.id)}</span><b>${esc(o.userName || '')}</b><span class="chip">${esc(o.packId)}</span>
      <span>${fmt(o.crystals)} ${esc(L('kr.', 'cr.'))} · ${num(o.price).toFixed(2)} ${esc(o.currency || '')} · ${esc(o.method || '')}</span>
      <span class="chip ${o.status === 'pending' ? 'gold' : o.status === 'paid' ? 'good' : ''}">${esc(orderStatus(o.status))}</span>
      <time>${esc(dateStr(o.createdAt))} ${clock(o.createdAt)}</time>
      ${o.status === 'pending' ? `<button class="btn tiny primary" data-act="on-admin-pay-confirm" data-id="${esc(o.id)}">${icon('check')} ${esc(L('Potwierdź wpłatę', 'Confirm payment'))}</button><button class="btn tiny ghost danger" data-act="on-admin-pay-cancel" data-id="${esc(o.id)}">${icon('close')} ${esc(L('Anuluj', 'Cancel'))}</button>` : ''}
    </div>`).join('') || `<div class="empty-state">${esc(L('Brak zamówień z zewnętrznej bramki.', 'No external gateway orders.'))}</div>`;
    const purchases = (d.purchases || []).slice(0, 40).map(p => `<div class="admin-mod-row pay-order-row">
      <span class="chip">${esc(p.id)}</span><b>${esc(p.userName || '')}</b><span class="chip">${esc(p.packId)}</span>
      <span>${fmt(p.crystals)} ${esc(L('kr.', 'cr.'))} · ${num(p.price).toFixed(2)} ${esc(p.currency || '')} · ${esc(p.method || '')}</span>
      <span class="chip ${p.status === 'refunded' ? 'bad' : 'good'}">${esc(p.status === 'refunded' ? L('Zwrócone', 'Refunded') : p.simulated ? L('Demo', 'Demo') : L('Opłacone', 'Paid'))}</span>
      <time>${esc(dateStr(p.at))} ${clock(p.at)}</time>
      ${p.status !== 'refunded' ? `<button class="btn tiny danger" data-act="on-admin-pay-refund" data-id="${esc(p.id)}">${icon('trash')} ${esc(L('Zwróć', 'Refund'))}</button>` : ''}
    </div>`).join('') || `<div class="empty-state">${esc(L('Brak zakupów.', 'No purchases.'))}</div>`;
    return `<div class="admin-stats">${cards}</div>
      <div class="admin-pay-grid">
        <div class="admin-form pay-card"><b>${esc(L('Konfiguracja płatności', 'Payment configuration'))}</b>
          <label class="admin-field"><span>${esc(L('Płatności włączone', 'Payments enabled'))}</span><input type="checkbox" id="payEnabled" ${cfg.enabled ? 'checked' : ''}></label>
          <div class="inline-form">
            <label class="admin-field"><span>${esc(L('Tryb', 'Mode'))}</span><select class="text-input" id="payMode" data-no-i18n><option value="simulated" ${cfg.mode !== 'external' ? 'selected' : ''}>${esc(L('Symulowana (demo)', 'Simulated (demo)'))}</option><option value="external" ${cfg.mode === 'external' ? 'selected' : ''}>${esc(L('Zewnętrzna bramka', 'External gateway'))}</option></select></label>
            <label class="admin-field"><span>${esc(L('Waluta', 'Currency'))}</span><select class="text-input" id="payCurrency" data-no-i18n>${currencyOpts}</select></label>
          </div>
          <div class="inline-form">
            <label class="admin-field"><span>${esc(L('Dostawca', 'Provider'))}</span><input class="text-input" id="payProvider" maxlength="40" value="${esc(cfg.provider || 'demo')}" placeholder="payu / przelewy24 / stripe / paypal" data-no-i18n></label>
            <label class="admin-field"><span>${esc(L('Merchant ID', 'Merchant ID'))}</span><input class="text-input" id="payMerchant" maxlength="120" value="${esc(cfg.merchantId || '')}" data-no-i18n></label>
          </div>
          <label class="admin-field"><span>${esc(L('Adres bramki płatności (URL)', 'Payment gateway URL'))} <small>${esc(L('Placeholdery: {order} {pack} {price} {currency} {user} {userId}', 'Placeholders: {order} {pack} {price} {currency} {user} {userId}'))}</small></span><input class="text-input" id="payGateway" type="url" maxlength="400" value="${esc(cfg.gatewayUrl || '')}" placeholder="https://bramka.pl/checkout?order={order}&amount={price}" data-no-i18n></label>
          <label class="admin-field"><span>${esc(L('Informacja dla graczy (PL)', 'Player note (PL)'))}</span><input class="text-input" id="payInstr" maxlength="300" value="${esc(cfg.instructions || '')}" data-no-i18n></label>
          <label class="admin-field"><span>${esc(L('Informacja dla graczy (EN)', 'Player note (EN)'))}</span><input class="text-input" id="payInstrEn" maxlength="300" value="${esc(cfg.instructionsEn || '')}" data-no-i18n></label>
          <p class="pay-help">${esc(L('Tryb demo dodaje kryształy od razu. Tryb zewnętrzny tworzy zamówienie „oczekuje” i przekierowuje gracza pod adres bramki — kryształy dodasz po potwierdzeniu wpłaty na liście poniżej. Adres bramki możesz zostawić pusty, jeśli potwierdzasz płatności ręcznie.', 'Demo mode adds crystals immediately. External mode creates a pending order and redirects the player to the gateway — you credit crystals after confirming payment in the list below. Leave the gateway URL empty for manual confirmation.'))}</p>
        </div>
        <div class="admin-form pay-card"><b>${esc(L('Metody płatności', 'Payment methods'))}</b>
          <div class="pay-method-grid">${methods}</div>
          <p class="pay-help">${esc(L('Zaznaczone metody pojawią się w sklepie premium. Metoda wybrana przez gracza jest zapisywana w zamówieniu i historii zakupów.', 'Checked methods appear in the premium shop. The method selected by the player is stored in the order and purchase history.'))}</p>
        </div>
      </div>
      <div class="admin-pay-grid">
        <div class="admin-form pay-card"><b>${esc(L('Pakiety kryształów', 'Crystal packs'))}</b>
          <div class="admin-table-wrap"><table class="admin-table pay-table"><thead><tr><th>${esc(L('Pakiet', 'Pack'))}</th><th>${esc(L('Kryształy', 'Crystals'))}</th><th>${esc(L('Cena', 'Price'))}</th></tr></thead><tbody>${packRows}</tbody></table></div>
        </div>
        <div class="admin-form pay-card"><b>${esc(L('Ceny przedmiotów premium (w kryształach)', 'Premium item prices (in crystals)'))}</b>
          <div class="admin-table-wrap"><table class="admin-table pay-table"><thead><tr><th>${esc(L('Przedmiot', 'Item'))}</th><th>${esc(L('Kryształy', 'Crystals'))}</th></tr></thead><tbody>${goodRows}</tbody></table></div>
        </div>
      </div>
      <div class="chip-row" style="margin-top:10px"><button class="btn primary" data-act="on-admin-pay-save">${icon('check')} ${esc(L('Zapisz konfigurację płatności', 'Save payment configuration'))}</button></div>
      <div class="section-label" style="margin-top:16px">${esc(L('Zamówienia z bramki', 'Gateway orders'))} <b>${fmt(st.pending || 0)} ${esc(L('oczekuje', 'pending'))}</b></div>
      <div class="admin-mod-list">${orders}</div>
      <div class="section-label" style="margin-top:14px">${esc(L('Zakupy i zwroty', 'Purchases and refunds'))}</div>
      <div class="admin-mod-list">${purchases}</div>`;
  }
  function adminModerationHtml() {
    const m = adminData.moderation; if (!m) return loadingHtml();
    const titans = (m.overview && m.overview.titans) || [];
    const tRows = titans.map(t => `<div class="admin-mod-row"><b>${esc(I18N.isEn ? (t.nameEn || t.name) : t.name)}</b><span class="chip">${fmt(t.hp)} / ${fmt(t.maxHp)} HP</span><span class="chip ${t.status === 'active' ? 'good' : 'bad'}">${esc(t.status)}</span><span class="inline-form" style="margin:0"><input class="text-input short" type="number" id="titanHp_${esc(t.id)}" value="100" min="5" max="100" data-no-i18n><button class="btn tiny" data-act="on-admin-titan-reset" data-id="${esc(t.id)}">${esc(L('Resetuj Tytana', 'Reset Titan'))}</button></span></div>`).join('');
    const guildRows = (m.guilds || []).map(g => `<div class="admin-mod-row"><b>${esc(g.name)} [${esc(g.tag)}]</b><span class="chip">${icon('users')} ${g.memberCount}</span><span class="chip">${esc(L('Lider', 'Leader'))}: ${esc(g.leaderName)}</span><button class="btn tiny danger" data-act="on-admin-guild-del" data-id="${esc(g.id)}">${icon('trash')} ${esc(L('Usuń gildię', 'Delete guild'))}</button></div>`).join('') || `<div class="empty-state">${esc(L('Brak danych.', 'No data.'))}</div>`;
    const msgs = (m.chats && m.chats.messages || []).slice(0, 60).map(x => `<div class="admin-msg-row"><span class="chip ${x.channel === 'guild' ? 'violet' : ''}">${esc(x.channel)}</span><b>${esc(x.name)}</b><time>${clock(x.at)}</time><span class="admin-msg-text">${esc(x.text)}</span><button class="btn tiny danger" data-act="on-admin-msg-del" data-id="${esc(x.id)}">${icon('trash')}</button></div>`).join('') || `<div class="empty-state">${esc(L('Brak danych.', 'No data.'))}</div>`;
    return `<div class="section-label">${esc(L('Tytani — sterowanie', 'Titans — control'))}</div><div class="admin-mod-list">${tRows}</div>
      <div class="section-label">${esc(L('Gildie w grze', 'Guilds in game'))}</div><div class="admin-mod-list">${guildRows}</div>
      <div class="section-label">${esc(L('Czat', 'Chat'))} <b><button class="btn tiny danger" data-act="on-admin-chat-clear" data-channel="world">${esc(L('Wyczyść czat świata', 'Clear world chat'))}</button> <button class="btn tiny danger" data-act="on-admin-chat-clear" data-channel="guild">${esc(L('Wyczyść czat gildii', 'Clear guild chat'))}</button></b></div>
      <div class="admin-mod-list">${msgs}</div>
      <div class="admin-form" style="margin-top:12px"><b>${esc(L('Blokuj IP', 'Ban IP'))}</b><div class="inline-form"><input class="text-input" id="adminBanIp" placeholder="IP" data-no-i18n><input class="text-input" id="adminBanReason" placeholder="${esc(L('Powód', 'Reason'))}" data-no-i18n><input class="text-input short" id="adminBanMin" type="number" placeholder="${esc(L('Czas (min)', 'Time (min)'))}" data-no-i18n><button class="btn small danger" data-act="on-admin-ip-block">${icon('lock')} ${esc(L('Blokuj IP', 'Ban IP'))}</button></div></div>`;
  }
  function adminLogsHtml() {
    const d = adminData.logs; if (!d) return loadingHtml();
    const logs = (d.logs || []).map(l => `<div class="admin-log-row"><time>${esc(dateStr(l.at))} ${clock(l.at)}</time><b>${esc(l.actor)}</b><span class="chip">${esc(l.action)}</span><span>${esc(l.detail)}</span></div>`).join('') || `<div class="empty-state">${esc(L('Brak danych.', 'No data.'))}</div>`;
    const purchases = (d.purchases || []).map(p => `<div class="admin-log-row"><time>${esc(dateStr(p.at))} ${clock(p.at)}</time><b>${esc(p.userName || '')}</b><span class="chip gold">${esc(p.packId)}</span><span>${num(p.crystals)} kr. · ${num(p.price).toFixed(2)} ${esc(p.currency || 'PLN')} · ${esc(p.method || '')}${p.simulated ? ' · symulowana' : ''}</span></div>`).join('') || `<div class="empty-state">${esc(L('Brak danych.', 'No data.'))}</div>`;
    return `<div class="section-label">${esc(L('Logi', 'Logs'))} <b><button class="btn tiny danger" data-act="on-admin-logs-clear">${icon('trash')} ${esc(L('Wyczyść logi', 'Clear logs'))}</button></b></div><div class="admin-logs">${logs}</div>
      <div class="section-label" style="margin-top:14px">${esc(L('Zakupy premium', 'Premium purchases'))}</div><div class="admin-logs">${purchases}</div>`;
  }
  async function loadAdminTab(silent) {
    if (!adminOpen || !adminFlag) return;
    try {
      if (adminTab === 'overview') { adminData.overview = await api('GET', '/api/admin/overview'); }
      else if (adminTab === 'users') { const r = await api('GET', '/api/admin/users?q=' + encodeURIComponent(adminSearch)); adminData.users = r.users || []; adminData.userIps = r.ips || []; }
      else if (adminTab === 'payments') { adminData.payments = await api('GET', '/api/admin/payments'); }
      else if (adminTab === 'events' || adminTab === 'settings') { adminData.overview = await api('GET', '/api/admin/overview'); if (adminTab === 'events') adminData.overview.events = adminData.overview.events || []; }
      else if (adminTab === 'moderation') {
        const [ov, chats, guilds] = await Promise.all([api('GET', '/api/admin/overview'), api('GET', '/api/admin/chats'), api('GET', '/api/admin/guilds')]);
        adminData.moderation = { overview: ov, chats, guilds: guilds.guilds || [] };
      } else if (adminTab === 'logs') { adminData.logs = await api('GET', '/api/admin/logs'); }
      if (adminOpen && !adminDirty) renderAdmin();
    } catch (err) { toast(errText(err), 'warn', 'info'); if (err.code === 'BRAK_UPRAWNIEN') closeAdmin(); }
  }
  async function adminPost(path, body, okMsg, reloadTab) {
    try {
      const r = await api('POST', path, body || {});
      if (okMsg) toast(okMsg, 'good', 'check');
      sound('click');
      adminDirty = false;
      if (r && r.crystals != null) { crystals = num(r.crystals); applyCrystalsToState(crystals); }
      await loadAdminTab();
      refreshWorld();
      if (isLoggedIn()) await refreshMe();
    } catch (err) { toast(errText(err), 'warn', 'info'); if (reloadTab) loadAdminTab(); }
  }
  function handleAdminAction(act, el, ds) {
    switch (act) {
      case 'on-admin-refresh': adminData[adminTab] = null; adminData.overview = null; adminDirty = false; renderAdmin(); loadAdminTab(); break;
      case 'on-admin-search': adminSearch = readVal('adminUserSearch'); adminData.users = null; loadAdminTab(); break;
      case 'on-admin-select-user': adminSelected = adminSelected === ds.id ? '' : ds.id; renderAdmin(); break;
      case 'on-admin-block': adminPost('/api/admin/users/' + encodeURIComponent(ds.id) + '/block', { blocked: ds.blocked === '1' }, L('Zapisano blokadę konta.', 'Account block saved.')); break;
      case 'on-admin-kick': adminPost('/api/admin/users/' + encodeURIComponent(ds.id) + '/kick', {}, L('Wyrzucono gracza z gry.', 'Player kicked.')); break;
      case 'on-admin-mute': adminPost('/api/admin/users/' + encodeURIComponent(ds.id) + '/mute', { minutes: Number(ds.minutes) || 0 }, L('Zapisano wyciszenie.', 'Mute saved.')); break;
      case 'on-admin-reset-save': if (window.confirm(L('Zresetować zapis tego gracza?', 'Reset this player save?'))) adminPost('/api/admin/users/' + encodeURIComponent(ds.id) + '/reset-save', {}, L('Zresetowano zapis gracza.', 'Player save reset.')); break;
      case 'on-admin-delete-user': if (window.confirm(L('Usunąć konto tego gracza?', 'Delete this player account?'))) adminPost('/api/admin/users/' + encodeURIComponent(ds.id) + '/delete', {}, L('Usunięto konto.', 'Account deleted.')); break;
      case 'on-admin-grant': {
        const items = {}; const itemId = readVal('grantItem'); const qty = Math.max(0, Math.floor(Number(readVal('grantQty')) || 0));
        if (itemId && qty > 0) items[itemId] = qty;
        adminPost('/api/admin/users/' + encodeURIComponent(ds.id) + '/grant', { crystals: Math.floor(Number(readVal('grantCrystals')) || 0), gold: Math.floor(Number(readVal('grantGold')) || 0), items }, L('Przyznano zasoby.', 'Resources granted.'));
        break;
      }
      case 'on-admin-password': adminPost('/api/admin/users/' + encodeURIComponent(ds.id) + '/password', { password: readVal('adminNewPass') }, L('Zmieniono hasło gracza.', 'Player password changed.')); break;
      case 'on-admin-role': adminPost('/api/admin/users/' + encodeURIComponent(ds.id) + '/admin', { admin: ds.admin === '1' }, ds.admin === '1' ? L('Nadano uprawnienia administratora.', 'Admin permissions granted.') : L('Odebrano uprawnienia administratora.', 'Admin permissions revoked.')); break;
      case 'on-admin-pay-save': {
        const g = id => { const e = $(id); return e ? e.value : ''; };
        const cb = id => { const e = $(id); return e ? !!e.checked : false; };
        const packs = {}, goods = {}, methods = {};
        PREMIUM_PACK_IDS.forEach(id => { packs[id] = { enabled: cb('payPackEnabled_' + id), crystals: Math.floor(Number(g('payPackCrystals_' + id)) || 0), price: Number(String(g('payPackPrice_' + id)).replace(',', '.')) || 0 }; });
        Object.keys(GOODS_PRICES).forEach(id => { goods[id] = Math.floor(Number(g('payGoodCrystals_' + id)) || 0); });
        ['card', 'blik', 'transfer', 'paypal'].forEach(m => { methods[m] = cb('payM_' + m); });
        adminPost('/api/admin/payments', { payments: {
          enabled: cb('payEnabled'), mode: g('payMode') === 'external' ? 'external' : 'simulated',
          provider: g('payProvider') || 'demo', merchantId: g('payMerchant'), gatewayUrl: g('payGateway'),
          currency: g('payCurrency') || 'PLN', instructions: g('payInstr'), instructionsEn: g('payInstrEn'),
          methods, packs, goods
        } }, L('Zapisano konfigurację płatności.', 'Payment configuration saved.'));
        break;
      }
      case 'on-admin-pay-confirm': adminPost('/api/admin/payments/orders/' + encodeURIComponent(ds.id) + '/confirm', {}, L('Potwierdzono płatność i dodano kryształy.', 'Payment confirmed and crystals added.')); break;
      case 'on-admin-pay-cancel': adminPost('/api/admin/payments/orders/' + encodeURIComponent(ds.id) + '/cancel', {}, L('Anulowano zamówienie.', 'Order cancelled.')); break;
      case 'on-admin-pay-refund': if (window.confirm(L('Zwrócić ten zakup? Kryształy zostaną odjęte z konta gracza.', 'Refund this purchase? Crystals will be deducted from the player account.'))) adminPost('/api/admin/purchases/' + encodeURIComponent(ds.id) + '/refund', {}, L('Zakup zwrócony.', 'Purchase refunded.')); break;
      case 'on-admin-logs-clear': if (window.confirm(L('Wyczyścić wszystkie logi administratora?', 'Clear all admin logs?'))) adminPost('/api/admin/logs/clear', {}, L('Wyczyszczono logi.', 'Logs cleared.')); break;
      case 'on-admin-ip-block': adminPost('/api/admin/ips/block', { ip: readVal('adminBanIp'), reason: readVal('adminBanReason') || 'Blokada administratora', minutes: Number(readVal('adminBanMin')) || 0 }, L('Zablokowano adres IP.', 'IP address banned.'), true); break;
      case 'on-admin-ip-unblock': adminPost('/api/admin/ips/unblock', { ip: ds.ip }, L('Odblokowano adres IP.', 'IP address unbanned.')); break;
      case 'on-admin-event-toggle': adminPost('/api/admin/events/' + encodeURIComponent(ds.id) + '/toggle', { active: ds.active === '1', hours: 0 }, L('Zapisano event.', 'Event saved.')); break;
      case 'on-admin-event-del': adminPost('/api/admin/events/' + encodeURIComponent(ds.id) + '/delete', {}, L('Usunięto event.', 'Event deleted.')); break;
      case 'on-admin-event-save': adminPost('/api/admin/events', { event: { id: ds.id, xpMult: Number(readVal('evx_' + ds.id)) || 1, lootMult: Number(readVal('evl_' + ds.id)) || 1, goldMult: Number(readVal('evg_' + ds.id)) || 1, speedMult: Number(readVal('evq_' + ds.id)) || 1, farmMult: Number(readVal('evf_' + ds.id)) || 1 } }, L('Zapisano event.', 'Event saved.')); break;
      case 'on-admin-event-new': {
        const hours = Number(readVal('newEvHours')) || 0;
        adminPost('/api/admin/events', { event: { name: readVal('newEvName') || 'Event', type: readVal('newEvType') || 'custom', xpMult: Number(readVal('newEvXp')) || 1, lootMult: Number(readVal('newEvLoot')) || 1, goldMult: Number(readVal('newEvGold')) || 1, speedMult: Number(readVal('newEvSpeed')) || 1, active: true, endsAt: hours > 0 ? Date.now() + hours * 3600000 : 0 } }, L('Dodano event.', 'Event added.'));
        break;
      }
      case 'on-admin-save-settings': {
        const g = id => { const e = $(id); return e ? e.value : ''; };
        const cb = id => { const e = $(id); return e ? !!e.checked : false; };
        adminPost('/api/admin/settings', { settings: {
          maintenance: cb('asetMaint'), registrationOpen: cb('asetReg'), chatEnabled: cb('asetChat'),
          maxChatLen: Number(g('asetMaxChat')) || 240, globalXpMult: Number(g('asetXp')) || 1, globalLootMult: Number(g('asetLoot')) || 1,
          globalGoldMult: Number(g('asetGold')) || 1, globalSpeedMult: Number(g('asetSpeed')) || 1, titanEventMult: Number(g('asetTitan')) || 1,
          maintenanceMsg: g('asetMaintMsg'), maintenanceMsgEn: g('asetMaintMsgEn'), announcement: g('asetAnn'), announcementEn: g('asetAnnEn'), announcementMinutes: Number(g('asetAnnMin')) || 0
        } }, L('Zapisano ustawienia.', 'Settings saved.'));
        break;
      }
      case 'on-admin-msg-del': adminPost('/api/admin/messages/' + encodeURIComponent(ds.id) + '/delete', {}, L('Usunięto wiadomość.', 'Message deleted.')); break;
      case 'on-admin-chat-clear': if (window.confirm(L('Wyczyścić czat?', 'Clear chat?'))) adminPost('/api/admin/chat/clear', { channel: ds.channel }, L('Wyczyszczono czat.', 'Chat cleared.')); break;
      case 'on-admin-guild-del': if (window.confirm(L('Usunąć gildię?', 'Delete guild?'))) adminPost('/api/admin/guilds/' + encodeURIComponent(ds.id) + '/delete', {}, L('Usunięto gildię.', 'Guild deleted.')); break;
      case 'on-admin-titan-reset': adminPost('/api/admin/titans/' + encodeURIComponent(ds.id) + '/reset', { hpPercent: Number(readVal('titanHp_' + ds.id)) || 100 }, L('Zresetowano Tytana.', 'Titan reset.')); break;
      default: break;
    }
  }

  async function onReset() {
    if (isLoggedIn()) { syncPending = true; await flushSave(true); }
  }

  /* ---------- global wiring ---------- */
  function bindOnlineEvents() {
    document.addEventListener('click', function (e) {
      const el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
      if (!el || el.disabled) return;
      const act = el.getAttribute('data-act') || '';
      if (!act.startsWith('on-')) return;
      e.preventDefault(); e.stopPropagation();
      if (act === 'on-send-chat') { sendChat(); return; }
      handleOnlineAction(act, el);
    }, true);
    document.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'chatForm') { e.preventDefault(); e.stopPropagation(); sendChat(); }
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.target && e.target.id === 'onChatInput' && e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); sendChat(); return; }
      if (e.key === 'Escape' && adminOpen) { e.preventDefault(); e.stopImmediatePropagation(); closeAdmin(); return; }
      if (authGateOpen) {
        const inAuth = e.target && e.target.closest && e.target.closest('#authGate');
        if (!inAuth) { e.stopImmediatePropagation(); if (e.key === 'Escape' && !isLoggedIn()) e.preventDefault(); }
      }
    }, true);
    document.addEventListener('input', function (e) {
      const t = e.target;
      if (t && t.closest && t.closest('#panelBody')) lastPanelInputAt = Date.now();
      if (t && t.closest && t.closest('#adminBody')) adminDirty = true;
    }, true);
    document.addEventListener('change', function (e) {
      const t = e.target;
      if (t && t.closest && t.closest('#panelBody')) lastPanelInputAt = Date.now();
      if (t && t.closest && t.closest('#adminBody')) adminDirty = true;
      const el = t && t.closest ? t.closest('select[data-act], input[data-act]') : null;
      if (el && el.getAttribute('data-act') === 'on-titan-auto') { titanAuto = !!el.checked; if (titanAuto) tickTitans(); }
    }, true);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && token && me && (syncPending || syncTimer)) { try { flushSave(true); } catch (err) { /* ignore */ } }
    });
    window.addEventListener('online', function () { if (token) { refreshWorld(); if (me) flushSave(true); } });
  }
  function boot() {
    bindOnlineEvents();
    startPolling();
    setInterval(tickTitans, 1000);
    refreshWorld();
    try {
      const s = PK && PK.getState ? PK.getState() : null;
      if (s && (s.language === 'en' || s.language === 'pl') && s.language !== I18N.lang) {
        I18N.set(s.language);
        PK.hardRender();
      }
    } catch (err) { /* ignore */ }
    enforceStartScreen();
    if (I18N.onChange) I18N.onChange(function () { if (authGateOpen) renderAuthGate(); if (adminOpen) renderAdmin(); if (titanAuto) tickTitans(); });
  }
  window.Online = {
    renderPanel, renderPremiumShop, mult, onLocalSave, onReset,
    isLoggedIn: () => isLoggedIn(),
    ensureAuthGate: () => { authMode = 'login'; authError = ''; authGateOpen = true; renderAuthGate(); },
    refreshWorld, flushSave,
    getCrystals: () => crystals,
    openAdmin: () => openAdmin(),
    debug: () => ({ token: !!token, me, crystals, saveRev, world, titanData, guildData, chatData, syncStatus })
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
