/* NEONOWY KURIER — pokój online: lista graczy, zaproszenia i pojedynki */
(function () {
  'use strict';
  const NK = window.NK;
  if (!NK) return;
  const st = NK.state;
  const dom = NK.dom;
  const { clamp, fmt } = NK.U;
  const $ = (id) => document.getElementById(id);
  const play = NK.play;

  const TOKEN_KEY = 'neonowy-kurier-token-v1';
  const NAME_KEY = 'neonowy-kurier-name-v1';
  const MQTT_ID_KEY = 'neonowy-kurier-online-id-v1';
  const CHALLENGE_TTL = 20000;
  const PRESENCE_TTL = 45000;
  const MQTT_NS = 'nk2088/7c4e2a91';
  const MQTT_BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  const MQTT_KEEPALIVE = 90;

  const ui = {
    status: $('onlineStatus'),
    statusText: $('onlineStatusText'),
    list: $('lobbyList'),
    nameInput: $('playerName'),
    pendingOut: $('pendingOut'),
    pendingOutText: $('pendingOutText'),
    cancelBtn: $('cancelChallengeBtn'),
    toast: $('onlineToast'),
    challengeToast: $('challengeToast'),
    challengeDesc: $('challengeDesc'),
    challengeTimerFill: $('challengeTimerFill'),
    challengeTimeText: $('challengeTimeText'),
    acceptBtn: $('acceptChallengeBtn'),
    declineBtn: $('declineChallengeBtn'),
    countdown: $('duelCountdown'),
    dcSelfName: $('dcSelfName'),
    dcSelfVeh: $('dcSelfVeh'),
    dcOppName: $('dcOppName'),
    dcOppVeh: $('dcOppVeh'),
    dcNum: $('duelCountdownNum'),
    duelScreen: $('duelScreen'),
    resultKicker: $('duelResultKicker'),
    resultBadge: $('duelResultBadge'),
    resultTitle: $('duelResultTitle'),
    resultLead: $('duelResultLead'),
    sideYou: $('duelSideYou'),
    sideOpp: $('duelSideOpp'),
    youName: $('duelYouName'),
    youVeh: $('duelYouVeh'),
    youScore: $('duelYouScore'),
    youDist: $('duelYouDist'),
    oppName: $('duelOppResultName'),
    oppVeh: $('duelOppResultVeh'),
    oppScore: $('duelOppResultScore'),
    oppDist: $('duelOppResultDist'),
    resultHint: $('duelResultHint'),
    againBtn: $('duelAgainBtn'),
    menuBtn: $('duelMenuBtn')
  };

  let backdrop = null;

  const S = {
    token: '',
    mqttId: '',
    transport: 'api',
    name: '',
    nameTimer: 0,
    connected: false,
    everConnected: false,
    failCount: 0,
    stopped: false,
    seq: 0,
    selfId: '',
    lobby: [],
    count: 0,
    outgoing: null,
    incoming: null,
    actionBusy: false,
    clockOffset: 0,
    busy: false,
    lastOpponent: null,
    lastResult: null,
    resultOpen: false,
    toastTimer: 0,
    pendingSec: -1,
    waitTimer: 0,
    duelCountdownNum: -1,
    progressAt: 0,
    progressSending: false,
    presenceAt: 0,
    presenceTimer: 0,
    lastPresenceKey: '',
    ignoredOutgoingId: '',
    presence: new Map(),
    presenceKey: '',
    pendingAccept: null,
    mqtt: {
      ws: null,
      ready: false,
      buffer: new Uint8Array(0),
      brokerIdx: 0,
      fails: 0,
      reconnectTimer: 0,
      pingTimer: 0,
      duelTimer: 0,
      heartbeatTimer: 0,
      cleanupTimer: 0,
      connectTimer: 0,
      packetId: 0,
      connSeq: 0,
      lastPing: 0,
      helloPending: false,
      helloReplyTimer: 0
    },
    voiceWarned: false
  };

  // ── pomocnicze ──────────────────────────────────────────
  function h(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function now() { return Date.now() + S.clockOffset; }

  function cleanName(raw) {
    return String(raw == null ? '' : raw)
      .replace(/[\u0000-\u001f<>]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 18) || 'Kurier';
  }

  function vehicleId() { return st.vehicleId || 'bike'; }

  function vehName(id) {
    if (NK.vehicles && typeof NK.vehicles.get === 'function') {
      const v = NK.vehicles.get(id);
      if (v && v.name) return v.name;
    }
    return 'Pojazd';
  }

  function generateToken() {
    const bytes = new Uint8Array(16);
    try {
      if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
      else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    } catch (e) {
      for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    let out = '';
    for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0');
    return out;
  }

  function loadLocal() {
    let savedToken = '';
    let savedOnlineId = '';
    try {
      savedToken = sessionStorage.getItem(TOKEN_KEY) || '';
      savedOnlineId = sessionStorage.getItem(MQTT_ID_KEY) || '';
      const savedName = localStorage.getItem(NAME_KEY);
      if (savedName) S.name = cleanName(savedName);
    } catch (e) { /* ignore */ }
    if (savedToken && /^[a-zA-Z0-9_-]{8,96}$/.test(savedToken)) S.token = savedToken;
    if (savedOnlineId && /^[a-zA-Z0-9_-]{8,32}$/.test(savedOnlineId)) S.mqttId = savedOnlineId;
    if (!S.token) {
      S.token = generateToken();
      try { sessionStorage.setItem(TOKEN_KEY, S.token); } catch (e) { /* ignore */ }
    }
    if (!S.mqttId) {
      S.mqttId = generateToken().slice(0, 12);
      try { sessionStorage.setItem(MQTT_ID_KEY, S.mqttId); } catch (e) { /* ignore */ }
    }
    if (!S.name) {
      S.name = `Kurier-${10 + Math.floor(Math.random() * 90)}`;
      try { localStorage.setItem(NAME_KEY, S.name); } catch (e) { /* ignore */ }
    }
    if (ui.nameInput) ui.nameInput.value = S.name;
  }

  function saveName() {
    try { localStorage.setItem(NAME_KEY, S.name); } catch (e) { /* ignore */ }
  }

  function errorText(code, fallback) {
    switch (code) {
      case 'offline': return 'Ten kurier jest już offline.';
      case 'busy-self': return 'Najpierw dokończ bieżącą sprawę.';
      case 'busy-target': return 'Ten kurier jest teraz zajęty.';
      case 'self': return 'Nie możesz wyzwać samego siebie.';
      case 'stale': return 'Zaproszenie nie jest już aktualne.';
      case 'expired': return 'Zaproszenie wygasło.';
      case 'unavailable': return 'Rywal nie może teraz zagrać.';
      case 'not-in-match': return 'Pojedynek już się zakończył.';
      case 'timeout': return 'Rywal nie odpowiedział na czas.';
      case 'unknown-player': return 'Utracono połączenie z pokojem.';
      case 'network': return 'Brak połączenia z serwerem pokoju.';
      default: return fallback || 'Nie udało się wykonać akcji.';
    }
  }

  function showToast(message, kind = '', ms = 3000) {
    if (!ui.toast) return;
    ui.toast.textContent = message;
    ui.toast.dataset.kind = kind;
    ui.toast.classList.remove('is-hidden');
    ui.toast.classList.add('is-on');
    clearTimeout(S.toastTimer);
    S.toastTimer = setTimeout(() => {
      ui.toast.classList.remove('is-on');
    }, ms);
  }

  async function postJson(url, payload, { timeout = 0, keepalive = false } = {}) {
    const ctrl = new AbortController();
    let timer = 0;
    if (timeout) timer = setTimeout(() => ctrl.abort(), timeout);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
        cache: 'no-store',
        keepalive
      });
      if (!res.ok) {
        const err = new Error(`http ${res.status}`);
        err.status = res.status;
        throw err;
      }
      return await res.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function sendAction(type, data = {}) {
    if (S.transport === 'mqtt') return mqttAction(type, data);
    if (!S.token) return { ok: false, error: 'network' };
    try {
      const body = {
        token: S.token,
        type,
        name: S.name,
        vehicleId: vehicleId(),
        busy: S.busy,
        ...data
      };
      const json = await postJson('/api/action', body, { timeout: 6500 });
      if (typeof json.now === 'number') S.clockOffset = json.now - Date.now();
      return json;
    } catch (e) {
      return { ok: false, error: 'network' };
    }
  }

  function sendPresence() {
    if (S.transport === 'mqtt') {
      if (S.connected && S.mqtt.ready) mqttPublishPresence();
      return;
    }
    if (!S.connected) return;
    S.presenceAt = performance.now();
    S.lastPresenceKey = JSON.stringify([S.name, vehicleId(), !!S.busy]);
    sendAction('presence').then((res) => {
      if (!res || !res.ok) return;
    });
  }

  // ── widok listy online ──────────────────────────────────
  function updateStatusUI() {
    if (ui.status) ui.status.dataset.state = S.connected ? 'online' : 'offline';
    if (!ui.statusText) return;
    if (!S.connected) ui.statusText.textContent = 'Offline';
    else ui.statusText.textContent = S.count > 0 ? `Online · ${S.count}` : 'Online';
  }

  function selfCanChallenge() {
    return S.connected && !S.busy && !st.duel && st.mode === 'menu' &&
      !S.outgoing && !S.incoming && !S.actionBusy && !S.resultOpen && !S.pendingAccept;
  }

  function renderLobby() {
    updateStatusUI();
    if (!ui.list) return;
    const rows = [];
    if (!S.connected) {
      const empty = h('div', 'lobby-empty');
      empty.textContent = 'Brak połączenia z pokojem online. Gra solo działa dalej — kolejna próba połączenia nastąpi automatycznie.';
      ui.list.replaceChildren(empty);
      updatePending();
      updateRematchButton();
      return;
    }
    const players = S.lobby.slice().sort((a, b) => {
      if (a.id === S.selfId) return -1;
      if (b.id === S.selfId) return 1;
      const rank = (p) => (p.status === 'idle' ? 0 : p.status === 'waiting' ? 1 : 2);
      return rank(a) - rank(b) || String(a.name).localeCompare(String(b.name), 'pl');
    });

    if (!players.length) {
      const empty = h('div', 'lobby-empty');
      empty.textContent = S.everConnected
        ? 'Łączenie z pokojem…'
        : 'Dołączanie do pokoju online…';
      ui.list.replaceChildren(empty);
      updatePending();
      updateRematchButton();
      return;
    }

    const fragment = document.createDocumentFragment();
    const onlySelf = players.length === 1;
    if (onlySelf) {
      const empty = h('div', 'lobby-empty');
      empty.textContent = 'Jesteś jedynym kurierem online. Otwórz grę w drugiej karcie lub zaproś znajomego, aby zagrać pojedynek.';
      fragment.appendChild(empty);
    }

    for (const p of players) {
      const isSelf = p.id === S.selfId;
      const row = h('div', `lobby-row${isSelf ? ' is-self' : ''}`);
      row.dataset.status = p.status || 'idle';

      const avatar = h('span', 'lobby-avatar', (String(p.name || '?').trim().charAt(0) || '?').toUpperCase());
      avatar.setAttribute('aria-hidden', 'true');
      row.appendChild(avatar);

      const meta = h('span', 'lobby-meta');
      meta.appendChild(h('b', '', isSelf ? `${p.name} (Ty)` : p.name));
      const sub = h('small');
      sub.appendChild(h('i', 'lobby-dot'));
      const statusLabel = p.status === 'idle' ? 'gotowy do gry'
        : p.status === 'waiting' ? 'czeka na odpowiedź'
          : p.status === 'duel' ? 'w pojedynku' : 'w trakcie gry';
      sub.appendChild(document.createTextNode(`${vehName(p.vehicleId)} · ${statusLabel}`));
      meta.appendChild(sub);
      row.appendChild(meta);

      if (isSelf) {
        row.appendChild(h('span', 'lobby-tag', 'TY'));
      } else {
        const can = selfCanChallenge() && p.status === 'idle';
        const btn = h('button', 'btn-play', p.status === 'idle' ? 'Zagraj' : 'Zajęty');
        btn.type = 'button';
        btn.disabled = !can;
        btn.dataset.challenge = p.id;
        if (!can) {
          btn.title = p.status !== 'idle'
            ? 'Ten kurier jest w trakcie gry'
            : S.outgoing ? 'Anuluj oczekujące zaproszenie, aby wyzwać kogoś innego'
              : S.incoming ? 'Najpierw odpowiedz na zaproszenie'
                : 'Niedostępne';
        } else {
          btn.setAttribute('aria-label', `Zagraj z ${p.name}`);
          btn.title = `Wyślij zaproszenie do ${p.name}`;
        }
        row.appendChild(btn);
      }
      fragment.appendChild(row);
    }

    ui.list.replaceChildren(fragment);
    if (onlySelf) {
      // gracz widzi siebie nadal na liście, mimo komunikatu o samotności
    }
    updatePending();
    updateRematchButton();
  }

  function updatePending() {
    if (!ui.pendingOut) return;
    if (!S.outgoing) {
      ui.pendingOut.classList.add('is-hidden');
      if (ui.pendingOutText) ui.pendingOutText.textContent = '';
      S.pendingSec = -1;
      return;
    }
    const toName = (S.outgoing.to && S.outgoing.to.name) ? S.outgoing.to.name : 'kuriera';
    const left = Math.max(0, Math.ceil((S.outgoing.expiresAt - now()) / 1000));
    if (ui.pendingOutText) ui.pendingOutText.textContent = `Zaproszenie do ${toName} · ${left} s`;
    ui.pendingOut.classList.remove('is-hidden');
    S.pendingSec = left;
  }

  function updateRematchButton() {
    if (!ui.againBtn) return;
    const opp = S.lastOpponent;
    const live = opp ? S.lobby.find((p) => p.id === opp.id) : null;
    const can = !!(S.connected && opp && live && live.status === 'idle');
    ui.againBtn.disabled = !can;
    ui.againBtn.title = can ? `Zaproś ${opp.name} do rewanżu` : 'Rywal nie jest teraz dostępny';
    if (ui.resultHint && S.resultOpen) {
      ui.resultHint.textContent = can
        ? `${opp.name} jest online — możesz od razu poprosić o rewanż.`
        : opp ? `${opp.name} nie jest teraz dostępny w pokoju.` : '';
    }
  }

  // ── zaproszenia ─────────────────────────────────────────
  function showIncoming(ch) {
    S.incoming = ch;
    const from = ch.from || { name: 'Kurier', vehicleId: 'bike' };
    if (ui.challengeDesc) {
      ui.challengeDesc.replaceChildren();
      ui.challengeDesc.appendChild(document.createTextNode('Kurier '));
      ui.challengeDesc.appendChild(h('b', '', from.name || 'Kurier'));
      ui.challengeDesc.appendChild(document.createTextNode(` (${vehName(from.vehicleId)}) wyzywa Cię na pojedynek na Trasie 77. Przyjmij, aby ścigać się na tych samych przeszkodach!`));
    }
    if (ui.acceptBtn) ui.acceptBtn.disabled = false;
    if (ui.declineBtn) ui.declineBtn.disabled = false;
    if (ui.challengeTimerFill) ui.challengeTimerFill.style.transform = 'scaleX(1)';
    if (ui.challengeTimeText) ui.challengeTimeText.textContent = `${Math.round(CHALLENGE_TTL / 1000)} s`;
    if (backdrop) backdrop.classList.remove('is-hidden');
    if (ui.challengeToast) ui.challengeToast.classList.remove('is-hidden');
    renderLobby();
    setTimeout(() => {
      if (S.incoming && S.incoming.id === ch.id && ui.acceptBtn) {
        try { ui.acceptBtn.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
    }, 70);
  }

  function hideChallenge() {
    if (backdrop) backdrop.classList.add('is-hidden');
    if (ui.challengeToast) ui.challengeToast.classList.add('is-hidden');
    if (ui.acceptBtn) ui.acceptBtn.disabled = false;
    if (ui.declineBtn) ui.declineBtn.disabled = false;
  }

  function clearIncoming(reasonText) {
    if (S.incoming) {
      S.incoming = null;
      hideChallenge();
      renderLobby();
    }
    if (reasonText) showToast(reasonText);
  }

  function clearOutgoing(reasonText, kind = '') {
    const had = !!S.outgoing;
    S.outgoing = null;
    updatePending();
    if (had || reasonText) renderLobby();
    if (reasonText) showToast(reasonText, kind);
  }

  async function challengePlayer(targetId) {
    if (!selfCanChallenge()) return;
    const target = S.lobby.find((p) => p.id === targetId);
    if (!target) return;
    S.actionBusy = true;
    renderLobby();
    const res = await sendAction('challenge', { targetId });
    S.actionBusy = false;
    if (!res.ok) {
      showToast(errorText(res.error), 'error');
      renderLobby();
      return;
    }
    if (NK.audio) NK.audio.click();
    renderLobby();
  }

  async function cancelOutgoing() {
    if (!S.outgoing || S.actionBusy) return;
    const ch = S.outgoing;
    S.actionBusy = true;
    S.outgoing = null;
    updatePending();
    renderLobby();
    const res = await sendAction('cancel', { challengeId: ch.id, targetId: ch.to && ch.to.id });
    S.actionBusy = false;
    if (res.ok) {
      if (NK.audio) NK.audio.click();
    } else if (res.error !== 'stale') {
      showToast(errorText(res.error), 'error');
    }
    renderLobby();
  }

  async function acceptIncoming() {
    if (!S.incoming || S.actionBusy) return;
    const ch = S.incoming;
    S.actionBusy = true;
    if (ui.acceptBtn) ui.acceptBtn.disabled = true;
    if (ui.declineBtn) ui.declineBtn.disabled = true;
    if (NK.audio) { NK.audio.unlock(); NK.audio.click(); }
    const res = await sendAction('accept', { challengeId: ch.id });
    S.actionBusy = false;
    if (!res.ok) {
      if (S.incoming && S.incoming.id === ch.id) {
        S.incoming = null;
        hideChallenge();
      }
      if (S.transport === 'mqtt') sendPresence();
      showToast(errorText(res.error), 'error');
      renderLobby();
      return;
    }
    if (S.incoming && S.incoming.id === ch.id) {
      S.incoming = null;
      hideChallenge();
    }
    if (NK.audio) NK.audio.accept();
    renderLobby();
  }

  async function declineIncoming() {
    if (!S.incoming || S.actionBusy) return;
    const ch = S.incoming;
    S.actionBusy = true;
    S.incoming = null;
    hideChallenge();
    renderLobby();
    const res = await sendAction('decline', { challengeId: ch.id, targetId: ch.from && ch.from.id });
    S.actionBusy = false;
    if (res.ok) {
      if (NK.audio) NK.audio.click();
    } else if (res.error !== 'stale') {
      showToast(errorText(res.error), 'error');
    }
    renderLobby();
  }

  // ── pojedynki ───────────────────────────────────────────
  function hideCountdown() {
    if (ui.countdown) ui.countdown.classList.add('is-hidden');
    S.duelCountdownNum = -1;
  }

  function showCountdown(n) {
    if (!ui.countdown || !ui.dcNum) return;
    ui.dcNum.textContent = n;
    ui.dcNum.style.animation = 'none';
    void ui.dcNum.offsetWidth;
    ui.dcNum.style.animation = '';
  }

  function beginDuel(match) {
    if (!match || !match.id) return;
    if (S.pendingAccept) clearPendingAccept();
    if (S.incoming) { S.incoming = null; hideChallenge(); }
    S.outgoing = null;
    updatePending();
    hideResult();
    S.busy = false;
    const opp = match.opponent;
    if (!opp) {
      showToast('Rywal nie jest już dostępny.', 'error');
      renderLobby();
      return;
    }
    const opponent = {
      id: opp.id,
      name: opp.name || 'Rywal',
      vehicleId: opp.vehicleId || 'bike'
    };
    st.duel = {
      id: match.id,
      seed: match.seed,
      startAt: match.startAt,
      opponent,
      self: { id: S.selfId, name: S.name, vehicleId: vehicleId() },
      rematch: false,
      rng: null,
      blocked: true,
      final: null,
      finishedSent: false,
      started: false,
      startedAt: 0,
      opp: { dist: 0, score: 0, lives: 3, finished: false },
      lastProgressAt: 0,
      lastDist: -1,
      lastScore: -1,
      lastLives: -1,
      lastOppSeen: performance.now(),
      lastPingSent: 0,
      resolveAt: 0,
      ownFinished: false,
      ownFinishAt: 0,
      oppFinishAt: 0,
      oppGoneAt: 0
    };
    S.lastOpponent = { id: opponent.id, name: opponent.name, vehicleId: opponent.vehicleId };
    clearTimeout(S.waitTimer);
    if (dom.duelWait) dom.duelWait.classList.add('is-hidden');
    if (dom.duelHud) dom.duelHud.classList.add('is-hidden');
    if (dom.pauseScreen) play.setVisible(dom.pauseScreen, false);

    if (ui.dcSelfName) ui.dcSelfName.textContent = S.name;
    if (ui.dcSelfVeh) ui.dcSelfVeh.textContent = vehName(vehicleId());
    if (ui.dcOppName) ui.dcOppName.textContent = opponent.name;
    if (ui.dcOppVeh) ui.dcOppVeh.textContent = vehName(opponent.vehicleId);
    S.duelCountdownNum = -1;
    showCountdown(3);
    if (ui.countdown) ui.countdown.classList.remove('is-hidden');

    if (dom.duelOppName) dom.duelOppName.textContent = opponent.name;
    if (dom.duelOppVeh) dom.duelOppVeh.textContent = vehName(opponent.vehicleId);
    if (dom.duelOppScore) dom.duelOppScore.textContent = '0';
    if (dom.duelOppDist) dom.duelOppDist.textContent = '0 m';
    if (dom.duelOppFill) dom.duelOppFill.style.transform = 'scaleX(0)';
    if (dom.duelHud) dom.duelHud.classList.remove('is-finished');
    if (dom.comboEl) dom.comboEl.classList.remove('is-on');

    if (S.incoming) { S.incoming = null; hideChallenge(); }
    if (NK.audio) NK.audio.accept();
    NK.actions.beginCountdown();
    sendPresence();
    renderLobby();
  }

  function finishCountdown() {
    const d = st.duel;
    if (!d || d.started) return;
    d.started = true;
    d.startedAt = performance.now();
    hideCountdown();
    NK.actions.startDuelRun();
  }

  function updateDuelProgressHud() {
    const d = st.duel;
    if (!d || !dom.duelHud) return;
    const opp = d.opp;
    if (dom.duelOppScore) dom.duelOppScore.textContent = fmt(opp.score || 0);
    if (dom.duelOppDist) dom.duelOppDist.textContent = opp.finished ? `META · ${fmt(opp.dist || 0)} m` : `${fmt(opp.dist || 0)} m`;
    if (dom.duelOppFill) {
      const selfDist = d.started ? (st.dist || 0) : 0;
      const lead = Math.max(1, selfDist, opp.dist || 0);
      const frac = clamp((opp.dist || 0) / lead, 0, 1);
      dom.duelOppFill.style.transform = `scaleX(${frac.toFixed(3)})`;
    }
    dom.duelHud.classList.toggle('is-finished', !!opp.finished);
  }

  function reportProgress(finished = false) {
    const d = st.duel;
    if (!d || !d.started || !d.id) return Promise.resolve({ ok: false, error: 'network' });
    if (S.transport === 'mqtt') {
      const player = {
        id: S.selfId,
        dist: Math.floor(st.dist || 0),
        score: Math.floor(st.score || 0),
        lives: Math.max(0, Math.min(3, st.lives || 0)),
        finished: !!finished
      };
      mqttPublishDm(d.opponent.id, { type: 'progress', matchId: d.id, player });
      d.lastProgressAt = performance.now();
      return Promise.resolve({ ok: true, now: Date.now() });
    }
    const payload = {
      matchId: d.id,
      dist: Math.floor(st.dist || 0),
      score: Math.floor(st.score || 0),
      lives: Math.max(0, Math.min(3, st.lives || 0)),
      finished: !!finished
    };
    return sendAction('progress', payload).then((res) => {
      if (res && res.ok) d.lastProgressAt = performance.now();
      return res;
    });
  }

  function scheduleWaitFallback(matchId) {
    clearTimeout(S.waitTimer);
    S.waitTimer = setTimeout(() => {
      if (!st.duel || st.duel.id !== matchId || S.resultOpen) return;
      const d = st.duel;
      const opp = d.opponent;
      const players = [
        {
          id: S.selfId || (d.self && d.self.id) || 'self',
          name: S.name,
          vehicleId: vehicleId(),
          dist: d.final ? d.final.dist : Math.floor(st.dist || 0),
          score: d.final ? d.final.score : Math.floor(st.score || 0),
          lives: st.lives || 0,
          finished: !!d.finishedSent
        },
        {
          id: opp.id,
          name: opp.name,
          vehicleId: opp.vehicleId,
          dist: d.opp.dist || 0,
          score: d.opp.score || 0,
          lives: d.opp.lives || 0,
          finished: !!d.opp.finished
        }
      ];
      endDuel({ matchId: d.id, winnerId: opp.id, reason: 'disconnect', players });
      showToast('Utracono połączenie — wynik pojedynku z serwera.', 'error', 3400);
    }, 5200);
  }

  function onDuelFinished(result) {
    const d = st.duel;
    if (!d || d.finishedSent) return;
    d.final = {
      score: Math.max(0, Math.floor(result && result.score || st.score || 0)),
      dist: Math.max(0, Math.floor(result && result.dist || st.dist || 0))
    };
    d.finishedSent = true;
    if (dom.duelWait) dom.duelWait.classList.remove('is-hidden');
    if (dom.duelWaitText) dom.duelWaitText.textContent = 'Rozstrzyganie pojedynku…';
    const matchId = d.id;
    reportProgress(true).then((res) => {
      if (!res || !res.ok) {
        if (res && res.error !== 'network' && res.error !== 'not-in-match') {
          showToast(errorText(res.error), 'error');
        }
      }
    });
    if (S.transport === 'mqtt') {
      d.ownFinished = true;
      d.ownFinishAt = performance.now();
      if (d.opp.finished) resolveMqttDuel();
      else d.resolveAt = performance.now() + 350;
      return;
    }
    scheduleWaitFallback(matchId);
  }

  function endDuel(ev) {
    const d = st.duel;
    if (!d || ev.matchId !== d.id) return;
    clearTimeout(S.waitTimer);
    if (dom.duelWait) dom.duelWait.classList.add('is-hidden');
    if (dom.duelHud) dom.duelHud.classList.add('is-hidden');
    hideCountdown();

    const players = Array.isArray(ev.players) ? ev.players : [];
    const opp = d.opponent;
    const oppEntry = players.find((p) => p.id === opp.id) || null;
    let youEntry = players.find((p) => p.id === (S.selfId || (d.self && d.self.id))) || null;
    if (!youEntry && players.length) youEntry = players.find((p) => p.id !== opp.id) || players[0];

    const liveRun = d.started && !d.finishedSent && !S.resultOpen &&
      (st.mode === 'playing' || st.mode === 'crashing' || st.mode === 'paused' || st.mode === 'countdown');
    const selfScore = d.final ? d.final.score : liveRun ? Math.floor(st.score || 0) : youEntry ? Math.max(0, youEntry.score || 0) : Math.floor(st.score || 0);
    const selfDist = d.final ? d.final.dist : liveRun ? Math.floor(st.dist || 0) : youEntry ? Math.max(0, youEntry.dist || 0) : Math.floor(st.dist || 0);
    const oppScore = oppEntry ? Math.max(0, oppEntry.score || 0) : (d.opp.score || 0);
    const oppDist = oppEntry ? Math.max(0, oppEntry.dist || 0) : (d.opp.dist || 0);
    const oppName = oppEntry && oppEntry.name ? oppEntry.name : opp.name;
    const oppVehicle = oppEntry && oppEntry.vehicleId ? oppEntry.vehicleId : opp.vehicleId;

    const myId = S.selfId || (youEntry && youEntry.id) || '';
    let outcome;
    if (ev.winnerId && myId) outcome = ev.winnerId === myId ? 'win' : 'lose';
    else if (ev.winnerId && ev.winnerId === opp.id) outcome = 'lose';
    else if (selfScore > oppScore) outcome = 'win';
    else if (selfScore < oppScore) outcome = 'lose';
    else outcome = 'draw';

    const reason = ev.reason || 'finished';
    let kicker = 'POJEDYNEK ROZSTRZYGNIĘTY';
    let lead = '';
    if (reason === 'forfeit') {
      kicker = 'POJEDYNEK ZAKOŃCZONY';
      lead = outcome === 'win' ? 'Rywal poddał pojedynek.' : 'Poddano pojedynek.';
    } else if (reason === 'disconnect') {
      kicker = 'POJEDYNEK PRZERWANY';
      lead = outcome === 'win' ? 'Rywal rozłączył się — zwycięstwo.' : 'Utracono połączenie z rywalem.';
    } else if (outcome === 'win') {
      lead = 'Rywal rozbił pojazd pierwszy — zgarniasz zwycięstwo!';
    } else if (outcome === 'lose') {
      lead = 'Twój pojazd rozbił się pierwszy — tym razem rywal był górą.';
    } else {
      lead = 'Remis — identyczny wynik po obu stronach trasy.';
    }

    if (S.transport === 'mqtt') {
      S.lastResult = {
        matchId: ev.matchId,
        winnerId: ev.winnerId || null,
        reason,
        players: players.map((p) => ({ ...p }))
      };
    }
    S.lastOpponent = { id: opp.id, name: oppName, vehicleId: oppVehicle };
    S.busy = false;
    S.resultOpen = true;
    st.duel = null;
    sendPresence();

    if (NK.audio) {
      if (outcome === 'win') NK.audio.victory();
      else if (outcome === 'lose') NK.audio.defeat();
      else NK.audio.accept();
    }

    // zatrzymaj bieg i pokaż menu w tle wyniku
    NK.actions.toMenu({ silent: true });
    play.setVisible(dom.startScreen, false);
    play.setVisible(dom.overScreen, false);
    play.setVisible(dom.pauseScreen, false);
    play.setVisible(dom.hud, false);

    if (ui.duelScreen) ui.duelScreen.dataset.result = outcome;
    if (ui.resultKicker) ui.resultKicker.textContent = kicker;
    if (ui.resultBadge) {
      ui.resultBadge.dataset.result = outcome;
      ui.resultBadge.textContent = outcome === 'win' ? 'WYGRANA' : outcome === 'lose' ? 'PORAŻKA' : 'REMIS';
    }
    if (ui.resultTitle) ui.resultTitle.textContent = outcome === 'win' ? 'ZWYCIĘSTWO' : outcome === 'lose' ? 'PORAŻKA' : 'REMIS';
    if (ui.resultLead) ui.resultLead.textContent = lead;
    if (ui.youName) ui.youName.textContent = S.name;
    if (ui.youVeh) ui.youVeh.textContent = vehName(vehicleId());
    if (ui.youScore) ui.youScore.textContent = fmt(selfScore);
    if (ui.youDist) ui.youDist.textContent = `${fmt(selfDist)} m`;
    if (ui.oppName) ui.oppName.textContent = oppName;
    if (ui.oppVeh) ui.oppVeh.textContent = vehName(oppVehicle);
    if (ui.oppScore) ui.oppScore.textContent = fmt(oppScore);
    if (ui.oppDist) ui.oppDist.textContent = `${fmt(oppDist)} m`;
    if (ui.sideYou) ui.sideYou.classList.toggle('is-winner', outcome === 'win');
    if (ui.sideOpp) ui.sideOpp.classList.toggle('is-winner', outcome === 'lose');
    if (ui.duelScreen) {
      ui.duelScreen.classList.remove('is-hidden');
      ui.duelScreen.setAttribute('aria-hidden', 'false');
      if ('inert' in ui.duelScreen) ui.duelScreen.inert = false;
    }
    renderLobby();
    updateRematchButton();
    setTimeout(() => {
      if (!S.resultOpen) return;
      const target = ui.againBtn && !ui.againBtn.disabled ? ui.againBtn : ui.menuBtn;
      try { if (target) target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }, 100);
  }

  function hideResult() {
    S.resultOpen = false;
    if (ui.duelScreen) play.setVisible(ui.duelScreen, false);
  }

  async function forfeitDuel() {
    const d = st.duel;
    if (!d) return;
    if (dom.pauseScreen) play.setVisible(dom.pauseScreen, false);
    if (dom.duelWait) dom.duelWait.classList.remove('is-hidden');
    if (dom.duelWaitText) dom.duelWaitText.textContent = 'Poddajesz pojedynek…';
    const matchId = d.id;
    const res = await sendAction('forfeit', { matchId });
    if (!res.ok) {
      if (res.error === 'not-in-match' || res.error === 'network') {
        scheduleWaitFallback(matchId);
      } else {
        if (dom.duelWait) dom.duelWait.classList.add('is-hidden');
        if (dom.pauseScreen) play.setVisible(dom.pauseScreen, true);
        showToast(errorText(res.error), 'error');
      }
    } else {
      scheduleWaitFallback(matchId);
    }
  }

  async function requestRematch() {
    if (!S.resultOpen) return;
    const opp = S.lastOpponent;
    const live = opp ? S.lobby.find((p) => p.id === opp.id) : null;
    if (!S.connected) { showToast('Brak połączenia z pokojem.', 'error'); return; }
    if (!opp || !live || live.status !== 'idle') {
      showToast('Rywal nie jest teraz gotowy do rewanżu.', 'error');
      updateRematchButton();
      return;
    }
    if (ui.againBtn) ui.againBtn.disabled = true;
    const res = await sendAction('challenge', { targetId: opp.id });
    if (!res.ok) {
      if (ui.againBtn) ui.againBtn.disabled = false;
      showToast(errorText(res.error), 'error');
      updateRematchButton();
      return;
    }
    hideResult();
    NK.actions.toMenu({ silent: true });
    renderLobby();
  }

  function closeResultToMenu() {
    if (!S.resultOpen) return;
    hideResult();
    NK.actions.toMenu({ silent: true });
    if (NK.audio) NK.audio.click();
  }

  // ── zdarzenia z serwera ─────────────────────────────────
  function handleEvent(ev) {
    if (!ev || !ev.type) return;
    switch (ev.type) {
      case 'lobby': {
        if (Array.isArray(ev.players)) S.lobby = ev.players;
        S.count = Number.isFinite(ev.count) ? ev.count : S.lobby.length;
        renderLobby();
        break;
      }
      case 'challenge-sent': {
        if (ev.challenge) {
          S.outgoing = ev.challenge;
          if (NK.audio) NK.audio.send();
          renderLobby();
          updatePending();
        }
        break;
      }
      case 'challenge': {
        const ch = ev.challenge;
        if (!ch) break;
        const blocked = st.mode !== 'menu' || st.duel || S.busy || S.outgoing || S.incoming || S.actionBusy || S.pendingAccept;
        if (blocked) {
          sendAction('decline', { challengeId: ch.id });
          if (st.mode === 'menu' && !S.resultOpen) showToast(`Zaproszenie od ${(ch.from && ch.from.name) || 'kuriera'} — jesteś chwilowo zajęty.`);
          break;
        }
        S.incoming = ch;
        showIncoming(ch);
        if (S.transport === 'mqtt') sendPresence();
        if (NK.audio) { NK.audio.unlock(); NK.audio.notify(); }
        break;
      }
      case 'challenge-closed': {
        const reason = ev.reason || '';
        if (S.incoming && S.incoming.id === ev.challengeId) {
          const fromName = (S.incoming.from && S.incoming.from.name) ? S.incoming.from.name : 'Rywal';
          let msg = '';
          if (reason === 'cancelled') msg = `${fromName} anulował zaproszenie.`;
          else if (reason === 'expired') msg = 'Zaproszenie wygasło.';
          else if (reason === 'unavailable') msg = 'Zaproszenie nie jest już aktualne.';
          else if (reason === 'offline') msg = `${fromName} rozłączył się.`;
          S.incoming = null;
          hideChallenge();
          if (S.transport === 'mqtt') sendPresence();
          renderLobby();
          if (msg) showToast(msg);
        }
        break;
      }
      case 'challenge-failed': {
        const reason = ev.reason || '';
        const who = ev.byName || ev.toName || (S.outgoing && S.outgoing.to && S.outgoing.to.name) || 'Rywal';
        if (S.outgoing && S.outgoing.id === ev.challengeId) {
          S.outgoing = null;
          updatePending();
        }
        if (S.ignoredOutgoingId === ev.challengeId) break;
        let msg = '';
        if (reason === 'declined') msg = `${who} odrzucił wyzwanie.`;
        else if (reason === 'expired') msg = 'Zaproszenie wygasło.';
        else if (reason === 'offline') msg = `${who} rozłączył się.`;
        else if (reason === 'unavailable') msg = 'Rywal nie może teraz zagrać.';
        if (msg) showToast(msg, reason === 'declined' ? '' : 'error');
        if (S.transport === 'mqtt') sendPresence();
        renderLobby();
        break;
      }
      case 'match-start': {
        beginDuel(ev.match);
        break;
      }
      case 'progress': {
        const d = st.duel;
        if (!d || ev.matchId !== d.id || !ev.player) break;
        if (ev.player.id !== d.opponent.id) break;
        d.opp.dist = Math.max(0, Number(ev.player.dist) || 0);
        d.opp.score = Math.max(0, Number(ev.player.score) || 0);
        d.opp.lives = Math.max(0, Math.min(3, Number(ev.player.lives) || 0));
        d.opp.finished = !!ev.player.finished;
        updateDuelProgressHud();
        break;
      }
      case 'match-end': {
        endDuel(ev);
        break;
      }
      default:
        break;
    }
  }

  // ── pętla long-poll ─────────────────────────────────────
  function setOnline(on) {
    if (S.connected === on) return;
    const wasOnline = S.connected;
    S.connected = on;
    if (on) {
      const reconnected = S.everConnected;
      S.everConnected = true;
      S.failCount = 0;
      if (reconnected) {
        showToast('Połączono ponownie z pokojem online.', 'success', 2200);
        if (S.outgoing) sendPresence();
      }
    } else {
      S.failCount++;
      S.actionBusy = false;
      if (S.pendingAccept) clearPendingAccept();
      if (S.incoming) {
        S.incoming = null;
        hideChallenge();
      }
      if (S.outgoing) {
        S.outgoing = null;
        updatePending();
      }
      S.lobby = [];
      updateStatusUI();
      renderLobby();
    }
    updateStatusUI();
  }

  async function pollOnce() {
    const data = await postJson('/api/poll', {
      token: S.token,
      since: S.seq,
      name: S.name,
      vehicleId: vehicleId(),
      busy: S.busy
    }, { timeout: 13000 });

    if (!data || data.ok !== true || typeof data.seq !== 'number' || !Array.isArray(data.events)) throw new Error('bad poll');
    if (typeof data.now === 'number') S.clockOffset = data.now - Date.now();
    if (data.you) S.selfId = data.you;
    if (typeof data.seq === 'number') S.seq = data.seq;

    setOnline(true);

    if (data.gone) {
      // serwer zamknął sesję (np. po leave) — odtwórz gracza od nowa
      S.seq = 0;
      S.selfId = '';
      return;
    }

    if (Array.isArray(data.events)) {
      for (const ev of data.events) handleEvent(ev);
    }

    if (Array.isArray(data.lobby)) {
      S.lobby = data.lobby;
      if (Number.isFinite(data.count)) S.count = data.count;
      renderLobby();
    } else if (Number.isFinite(data.count)) {
      S.count = data.count;
      updateStatusUI();
    }
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function pollLoop() {
    while (!S.stopped && S.transport === 'api') {
      try {
        await pollOnce();
        await wait(0);
      } catch (e) {
        switchToMqtt();
        return;
      }
    }
  }

  // ── tick z pętli gry ────────────────────────────────────
  function tick() {
    if (S.transport === 'mqtt') mqttTick();
    // odliczanie przed pojedynkiem
    if (st.duel && !st.duel.started) {
      if (st.mode === 'countdown') {
        const remaining = st.duel.startAt - now();
        if (remaining <= 0) {
          finishCountdown();
        } else {
          const n = Math.min(3, Math.max(1, Math.ceil(remaining / 1000)));
          if (n !== S.duelCountdownNum) {
            S.duelCountdownNum = n;
            showCountdown(n);
          }
        }
      }
      return;
    }

    // licznik zaproszenia przychodzącego
    if (S.incoming && ui.challengeToast && !ui.challengeToast.classList.contains('is-hidden')) {
      const remaining = S.incoming.expiresAt - now();
      const frac = clamp(remaining / CHALLENGE_TTL, 0, 1);
      if (ui.challengeTimerFill) ui.challengeTimerFill.style.transform = `scaleX(${frac.toFixed(3)})`;
      if (ui.challengeTimeText) ui.challengeTimeText.textContent = `${Math.max(0, Math.ceil(remaining / 1000))} s`;
      if (remaining <= 0) {
        const expired = S.incoming;
        const fromName = (expired.from && expired.from.name) ? expired.from.name : 'Rywal';
        S.incoming = null;
        hideChallenge();
        if (S.transport === 'mqtt') sendPresence();
        renderLobby();
        showToast(`Zaproszenie od ${fromName} wygasło.`);
        if (S.transport === 'mqtt' && expired.from && expired.from.id) {
          mqttPublishDm(expired.from.id, { type: 'decline', challengeId: expired.id, reason: 'expired', from: selfInfo() });
        }
      }
    }

    // licznik zaproszenia wychodzącego
    if (S.outgoing) {
      const leftMs = S.outgoing.expiresAt - now();
      if (S.transport === 'mqtt' && leftMs <= 0) {
        const expired = S.outgoing;
        S.outgoing = null;
        updatePending();
        if (S.transport === 'mqtt') sendPresence();
        if (S.transport !== 'mqtt' || S.ignoredOutgoingId !== expired.id) {
          showToast('Zaproszenie wygasło.');
        }
        renderLobby();
      } else if (ui.pendingOut && !ui.pendingOut.classList.contains('is-hidden')) {
        const left = Math.max(0, Math.ceil(leftMs / 1000));
        if (left !== S.pendingSec) {
          S.pendingSec = left;
          const toName = (S.outgoing.to && S.outgoing.to.name) ? S.outgoing.to.name : 'kuriera';
          if (ui.pendingOutText) ui.pendingOutText.textContent = `Zaproszenie do ${toName} · ${left} s`;
        }
      }
    }

    // raportowanie postępów pojedynku
    const d = st.duel;
    if (d && d.started && !S.resultOpen && !d.finishedSent) {
      if (st.mode === 'playing') {
        const dist = Math.floor(st.dist || 0);
        const score = Math.floor(st.score || 0);
        const lives = Math.max(0, Math.min(3, st.lives || 0));
        const t = performance.now();
        if ((t - d.lastProgressAt > 420 || dist - d.lastDist >= 25 || score - d.lastScore >= 250) && !S.progressSending) {
          if (Math.abs(dist - d.lastDist) >= 0 || Math.abs(score - d.lastScore) >= 0 || lives !== d.lastLives) {
            d.lastDist = dist;
            d.lastScore = score;
            d.lastLives = lives;
            S.progressSending = true;
            reportProgress(false).then(() => { S.progressSending = false; }, () => { S.progressSending = false; });
          }
        }
        updateDuelProgressHud();
      }
    }
  }

  // ── MQTT: publiczny pokój online (dla wersji statycznej) ──
  const mqttEncoder = new TextEncoder();
  const mqttDecoder = new TextDecoder();
  const MQTT_PRESENCE_PREFIX = `${MQTT_NS}/presence/`;
  const MQTT_DM_PREFIX = `${MQTT_NS}/dm/`;
  const DUEL_TIMEOUT = 12000;
  const DUEL_COUNTDOWN_TIMEOUT = 9000;
  const PENDING_ACCEPT_TIMEOUT = 4200;

  function mqttEncodeRl(len) {
    const out = [];
    let n = len;
    do {
      let b = n % 128;
      n = Math.floor(n / 128);
      if (n > 0) b |= 128;
      out.push(b);
    } while (n > 0);
    return new Uint8Array(out);
  }

  function mqttConcat(parts) {
    let total = 0;
    for (const part of parts) total += part.length;
    const out = new Uint8Array(total);
    let pos = 0;
    for (const part of parts) {
      out.set(part, pos);
      pos += part.length;
    }
    return out;
  }

  function mqttString(value) {
    const bytes = mqttEncoder.encode(String(value));
    const out = new Uint8Array(bytes.length + 2);
    out[0] = (bytes.length >> 8) & 255;
    out[1] = bytes.length & 255;
    out.set(bytes, 2);
    return out;
  }

  function mqttPacket(header, parts) {
    const body = mqttConcat(parts || []);
    const rl = mqttEncodeRl(body.length);
    const out = new Uint8Array(1 + rl.length + body.length);
    out[0] = header;
    out.set(rl, 1);
    out.set(body, 1 + rl.length);
    return out;
  }

  function mqttReadString(buf, offset) {
    if (buf.length < offset + 2) return null;
    const len = (buf[offset] << 8) | buf[offset + 1];
    if (buf.length < offset + 2 + len) return null;
    return {
      value: mqttDecoder.decode(buf.subarray(offset + 2, offset + 2 + len)),
      next: offset + 2 + len
    };
  }

  function mqttConnectPacket() {
    return mqttPacket(0x10, [
      mqttString('MQTT'),
      new Uint8Array([4, 0x02, (MQTT_KEEPALIVE >> 8) & 255, MQTT_KEEPALIVE & 255]),
      mqttString(`nk_${S.mqttId}`)
    ]);
  }

  function mqttSubscribe() {
    const ws = S.mqtt.ws;
    if (!ws || ws.readyState !== 1) return;
    try {
      S.mqtt.packetId = (S.mqtt.packetId % 65535) + 1;
      const id = S.mqtt.packetId;
      ws.send(mqttPacket(0x82, [
        new Uint8Array([(id >> 8) & 255, id & 255]),
        mqttString(`${MQTT_PRESENCE_PREFIX}+`),
        new Uint8Array([0]),
        mqttString(`${MQTT_DM_PREFIX}${S.mqttId}`),
        new Uint8Array([0])
      ]));
    } catch (e) { /* ignore */ }
  }

  function mqttPublishTopic(topic, payload) {
    if (!S.mqtt.ready || !S.mqtt.ws || S.mqtt.ws.readyState !== 1) return false;
    try {
      const data = typeof payload === 'string'
        ? mqttEncoder.encode(payload)
        : mqttEncoder.encode(JSON.stringify(payload));
      S.mqtt.ws.send(mqttPacket(0x30, [mqttString(topic), data]));
      return true;
    } catch (e) {
      return false;
    }
  }

  function selfInfo() {
    return { id: S.mqttId, name: S.name, vehicleId: vehicleId() };
  }

  function currentStatus() {
    if (st.duel) return 'duel';
    if (S.busy) return 'playing';
    if (S.outgoing || S.incoming || S.pendingAccept) return 'waiting';
    return 'idle';
  }

  function mqttPublishPresence(hello = false) {
    if (!S.mqtt.ready || !S.mqttId) return false;
    return mqttPublishTopic(`${MQTT_PRESENCE_PREFIX}${S.mqttId}`, {
      t: 'presence',
      id: S.mqttId,
      name: S.name,
      vehicleId: vehicleId(),
      status: currentStatus(),
      hello: !!hello
    });
  }

  function mqttPublishDm(targetId, payload) {
    if (!targetId || targetId === S.mqttId) return false;
    const msg = Object.assign({ from: selfInfo(), ts: Date.now() }, payload);
    return mqttPublishTopic(`${MQTT_DM_PREFIX}${targetId}`, msg);
  }

  function rebuildLobbyFromPresence() {
    if (S.transport !== 'mqtt') return;
    const nowTs = Date.now();
    const list = [{
      id: S.mqttId,
      name: S.name,
      vehicleId: vehicleId(),
      status: currentStatus()
    }];
    for (const p of S.presence.values()) {
      if (!p || p.id === S.mqttId) continue;
      if (nowTs - p.ts > PRESENCE_TTL) continue;
      list.push({ id: p.id, name: p.name, vehicleId: p.vehicleId, status: p.status });
    }
    S.lobby = list;
    S.count = list.length;
    renderLobby();
  }

  function mqttPlayers(d) {
    const selfId = S.selfId || (d.self && d.self.id) || S.mqttId;
    const selfScore = d.final ? d.final.score : Math.floor(st.score || 0);
    const selfDist = d.final ? d.final.dist : Math.floor(st.dist || 0);
    return [
      {
        id: selfId,
        name: S.name,
        vehicleId: vehicleId(),
        dist: selfDist,
        score: selfScore,
        lives: Math.max(0, Math.min(3, st.lives || 0)),
        finished: !!(d.ownFinished || d.finishedSent)
      },
      {
        id: d.opponent.id,
        name: d.opponent.name,
        vehicleId: d.opponent.vehicleId,
        dist: Math.floor(d.opp.dist || 0),
        score: Math.floor(d.opp.score || 0),
        lives: Math.max(0, Math.min(3, d.opp.lives == null ? 3 : d.opp.lives)),
        finished: !!d.opp.finished
      }
    ];
  }

  function clearPendingAccept() {
    const p = S.pendingAccept;
    if (!p) return;
    clearTimeout(p.timer);
    clearInterval(p.retryTimer);
    S.pendingAccept = null;
    if (dom.duelWait) dom.duelWait.classList.add('is-hidden');
  }

  function mqttOpponentGone(id, name) {
    const d = st.duel;
    if (d && d.opponent && d.opponent.id === id) {
      const players = mqttPlayers(d);
      endDuel({ matchId: d.id, winnerId: S.selfId, reason: 'disconnect', players });
      return true;
    }
    if (S.pendingAccept && S.pendingAccept.opponent && S.pendingAccept.opponent.id === id) {
      clearPendingAccept();
      showToast('Rywal rozłączył się.', 'error');
      renderLobby();
      sendPresence();
      return true;
    }
    if (S.incoming && S.incoming.from && S.incoming.from.id === id) {
      S.incoming = null;
      hideChallenge();
      showToast(`${name || 'Rywal'} rozłączył się.`);
      renderLobby();
      sendPresence();
      return true;
    }
    if (S.outgoing && S.outgoing.to && S.outgoing.to.id === id) {
      S.outgoing = null;
      updatePending();
      showToast(`${name || 'Rywal'} rozłączył się.`, 'error');
      renderLobby();
      sendPresence();
      return true;
    }
    return false;
  }

  function mqttHandlePresence(msg) {
    const id = typeof msg.id === 'string' ? msg.id.trim() : '';
    if (!id || id === S.mqttId) return;
    if (msg.t === 'bye') {
      const old = S.presence.get(id);
      const name = old ? old.name : cleanName(msg.name);
      S.presence.delete(id);
      mqttOpponentGone(id, name);
      rebuildLobbyFromPresence();
      return;
    }
    if (msg.t !== 'presence') return;
    const name = cleanName(msg.name);
    const vehicle = typeof msg.vehicleId === 'string' && msg.vehicleId.length <= 24 ? msg.vehicleId : 'bike';
    const status = ['idle', 'waiting', 'playing', 'duel'].includes(msg.status) ? msg.status : 'idle';
    const old = S.presence.get(id);
    const key = `${name}|${vehicle}|${status}`;
    S.presence.set(id, { id, name, vehicleId: vehicle, status, ts: Date.now(), _key: key });
    const d = st.duel;
    if (d && d.opponent && d.opponent.id === id) d.lastOppSeen = performance.now();
    if (S.outgoing && S.outgoing.to && S.outgoing.to.id === id) {
      S.outgoing.to.name = name;
      S.outgoing.to.vehicleId = vehicle;
    }
    if (msg.hello && !S.mqtt.helloPending) {
      S.mqtt.helloPending = true;
      S.mqtt.helloReplyTimer = setTimeout(() => {
        S.mqtt.helloPending = false;
        S.mqtt.helloReplyTimer = 0;
        if (S.mqtt.ready) mqttPublishPresence(false);
      }, 90 + Math.floor(Math.random() * 120));
    }
    if (!old || old._key !== key) rebuildLobbyFromPresence();
  }

  function mqttDuelProgressPlayer(finished) {
    const d = st.duel;
    if (!d) return null;
    if (finished && d.final) {
      return {
        id: S.selfId || S.mqttId,
        dist: d.final.dist,
        score: d.final.score,
        lives: Math.max(0, Math.min(3, st.lives || 0)),
        finished: true
      };
    }
    return {
      id: S.selfId || S.mqttId,
      dist: Math.floor(st.dist || 0),
      score: Math.floor(st.score || 0),
      lives: Math.max(0, Math.min(3, st.lives || 0)),
      finished: !!finished
    };
  }

  function resolveMqttDuel() {
    const d = st.duel;
    if (!d || !d.ownFinished) return;
    const players = mqttPlayers(d);
    let winnerId = null;
    if (d.opp.finished) {
      const myScore = d.final ? d.final.score : Math.floor(st.score || 0);
      if (myScore > d.opp.score) winnerId = S.selfId;
      else if (myScore < d.opp.score) winnerId = d.opponent.id;
    } else {
      winnerId = d.opponent.id;
    }
    const ev = { matchId: d.id, winnerId, reason: 'finished', players };
    mqttPublishDm(d.opponent.id, { type: 'result', ...ev });
    endDuel(ev);
  }

  function mqttHandleAccept(msg) {
    const by = msg.by || msg.from;
    if (!msg.matchId || !by || !by.id) return;
    const d = st.duel;
    if (d && d.id === msg.matchId) {
      mqttPublishDm(by.id, { type: 'accept-ack', challengeId: msg.challengeId, matchId: msg.matchId });
      return;
    }
    if (!S.outgoing || S.outgoing.id !== msg.challengeId) {
      mqttPublishDm(by.id, { type: 'accept-nack', challengeId: msg.challengeId, matchId: msg.matchId, reason: 'stale' });
      return;
    }
    S.outgoing = null;
    updatePending();
    const match = {
      id: msg.matchId,
      seed: Number.isFinite(Number(msg.seed)) ? Number(msg.seed) : 1,
      startAt: Date.now() + 3400,
      opponent: {
        id: by.id,
        name: cleanName(by.name),
        vehicleId: typeof by.vehicleId === 'string' ? by.vehicleId : 'bike'
      }
    };
    mqttPublishDm(by.id, { type: 'accept-ack', challengeId: msg.challengeId, matchId: msg.matchId, by: selfInfo() });
    beginDuel(match);
  }

  function mqttHandleDm(msg) {
    if (!msg || !msg.type) return;
    if (msg.from && msg.from.id === S.mqttId) return;
    switch (msg.type) {
      case 'challenge': {
        const ch = msg.challenge;
        if (!ch || !ch.id || !ch.from || !ch.from.id) break;
        if (ch.to && ch.to.id !== S.mqttId) break;
        if (ch.expiresAt && ch.expiresAt <= Date.now()) {
          mqttPublishDm(ch.from.id, { type: 'decline', challengeId: ch.id, reason: 'expired' });
          break;
        }
        const blocked = st.mode !== 'menu' || st.duel || S.busy || S.outgoing || S.incoming || S.actionBusy || S.pendingAccept;
        if (blocked) {
          mqttPublishDm(ch.from.id, { type: 'decline', challengeId: ch.id, reason: 'unavailable' });
          if (st.mode === 'menu' && !S.resultOpen) showToast(`Zaproszenie od ${cleanName(ch.from.name)} — jesteś chwilowo zajęty.`);
          break;
        }
        S.incoming = ch;
        showIncoming(ch);
        sendPresence();
        if (NK.audio) { NK.audio.unlock(); NK.audio.notify(); }
        break;
      }
      case 'accept': {
        mqttHandleAccept(msg);
        break;
      }
      case 'accept-ack': {
        const p = S.pendingAccept;
        if (!p || p.matchId !== msg.matchId) break;
        const match = {
          id: p.matchId,
          seed: p.seed,
          startAt: Date.now() + 3400,
          opponent: p.opponent
        };
        clearPendingAccept();
        beginDuel(match);
        break;
      }
      case 'accept-nack': {
        const p = S.pendingAccept;
        if (!p || p.matchId !== msg.matchId) break;
        clearPendingAccept();
        showToast(errorText(msg.reason || 'stale'), 'error');
        renderLobby();
        sendPresence();
        break;
      }
      case 'cancel': {
        const chId = msg.challengeId;
        const fromName = cleanName(msg.from && msg.from.name);
        let handled = false;
        if (S.incoming && S.incoming.id === chId) {
          S.incoming = null;
          hideChallenge();
          handled = true;
        }
        if (S.pendingAccept && S.pendingAccept.challengeId === chId) {
          clearPendingAccept();
          handled = true;
        }
        if (handled) {
          showToast(`${fromName || 'Rywal'} anulował zaproszenie.`);
          renderLobby();
          sendPresence();
        }
        break;
      }
      case 'decline': {
        const chId = msg.challengeId;
        const reason = msg.reason || 'declined';
        if (S.outgoing && S.outgoing.id === chId) {
          const who = (S.outgoing.to && S.outgoing.to.name) || cleanName(msg.from && msg.from.name) || 'Rywal';
          S.outgoing = null;
          updatePending();
          if (S.ignoredOutgoingId !== chId) {
            let text = '';
            if (reason === 'declined') text = `${who} odrzucił wyzwanie.`;
            else if (reason === 'expired') text = 'Zaproszenie wygasło.';
            else if (reason === 'offline') text = `${who} rozłączył się.`;
            else if (reason === 'unavailable') text = 'Rywal nie może teraz zagrać.';
            if (text) showToast(text, reason === 'declined' ? '' : 'error');
          }
          renderLobby();
          sendPresence();
        }
        break;
      }
      case 'progress': {
        const d = st.duel;
        if (!d || msg.matchId !== d.id || !msg.player) break;
        if (!msg.from || msg.from.id !== d.opponent.id) break;
        const pl = msg.player;
        if (pl.id !== d.opponent.id) break;
        d.lastOppSeen = performance.now();
        d.opp.dist = Math.max(d.opp.dist || 0, Math.max(0, Number(pl.dist) || 0));
        d.opp.score = Math.max(d.opp.score || 0, Math.max(0, Number(pl.score) || 0));
        d.opp.lives = Math.max(0, Math.min(3, Number.isFinite(Number(pl.lives)) ? Number(pl.lives) : 0));
        const justFinished = !d.opp.finished && !!pl.finished;
        if (pl.finished) d.opp.finished = true;
        if (justFinished) d.oppFinishAt = performance.now();
        updateDuelProgressHud();
        if (justFinished && d.ownFinished) {
          d.resolveAt = 0;
          resolveMqttDuel();
        }
        break;
      }
      case 'result': {
        const d = st.duel;
        if (!d || msg.matchId !== d.id) break;
        endDuel({
          matchId: msg.matchId,
          winnerId: msg.winnerId || null,
          reason: msg.reason || 'finished',
          players: Array.isArray(msg.players) ? msg.players : []
        });
        break;
      }
      case 'forfeit': {
        const d = st.duel;
        if (!d || msg.matchId !== d.id) break;
        if (!msg.from || msg.from.id !== d.opponent.id) break;
        endDuel({
          matchId: d.id,
          winnerId: S.selfId,
          reason: 'forfeit',
          players: mqttPlayers(d)
        });
        break;
      }
      case 'bye': {
        const id = msg.from && msg.from.id;
        if (!id) break;
        const old = S.presence.get(id);
        const name = old ? old.name : cleanName(msg.from && msg.from.name);
        S.presence.delete(id);
        mqttOpponentGone(id, name);
        rebuildLobbyFromPresence();
        break;
      }
      case 'duel-ping': {
        const d = st.duel;
        if (!d || msg.matchId !== d.id) break;
        if (!msg.from || msg.from.id !== d.opponent.id) break;
        d.lastOppSeen = performance.now();
        break;
      }
      case 'duel-hello': {
        const d = st.duel;
        if (d && msg.matchId === d.id && msg.from && msg.from.id === d.opponent.id) {
          d.lastOppSeen = performance.now();
          d.lastPingSent = 0;
          const player = mqttDuelProgressPlayer(!!d.ownFinished);
          if (player) mqttPublishDm(d.opponent.id, { type: 'progress', matchId: d.id, player });
        } else if (!d && S.lastResult && S.lastResult.matchId === msg.matchId && msg.from && msg.from.id) {
          mqttPublishDm(msg.from.id, { type: 'result', ...S.lastResult });
        }
        break;
      }
      default:
        break;
    }
  }

  function mqttHandlePacket(header, body) {
    const type = header >> 4;
    if (type === 2) {
      if (body.length >= 2 && body[1] === 0) mqttOnReady();
      else {
        const ws = S.mqtt.ws;
        if (ws) { try { ws.close(); } catch (e) { /* ignore */ } }
      }
      return;
    }
    if (type !== 3) return;
    const flags = header & 15;
    const qos = (flags >> 1) & 3;
    const topic = mqttReadString(body, 0);
    if (!topic) return;
    let off = topic.next;
    if (qos > 0) {
      if (body.length < off + 2) return;
      off += 2;
    }
    let payload;
    try {
      payload = JSON.parse(mqttDecoder.decode(body.subarray(off)));
    } catch (e) {
      return;
    }
    if (!payload || typeof payload !== 'object') return;
    if (topic.value.startsWith(MQTT_PRESENCE_PREFIX)) {
      mqttHandlePresence(payload);
    } else if (topic.value.startsWith(MQTT_DM_PREFIX)) {
      mqttHandleDm(payload);
    }
  }

  function mqttFeed(chunk) {
    let bytes;
    if (chunk instanceof ArrayBuffer) bytes = new Uint8Array(chunk);
    else if (ArrayBuffer.isView(chunk)) bytes = new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength);
    else return;
    if (!bytes.length) return;
    const buf = mqttConcat([S.mqtt.buffer, bytes]);
    S.mqtt.buffer = new Uint8Array(0);
    let offset = 0;
    while (offset < buf.length) {
      if (buf.length - offset < 2) break;
      let multiplier = 1;
      let remLen = 0;
      let pos = offset + 1;
      let byte = 0;
      let count = 0;
      let complete = true;
      do {
        if (pos >= buf.length) { complete = false; break; }
        byte = buf[pos++];
        remLen += (byte & 127) * multiplier;
        multiplier *= 128;
        count++;
        if (count > 4) {
          const ws = S.mqtt.ws;
          if (ws) { try { ws.close(); } catch (e) { /* ignore */ } }
          return;
        }
      } while (byte & 128);
      if (!complete) break;
      const total = (pos - offset) + remLen;
      if (buf.length - offset < total) break;
      const header = buf[offset];
      const body = buf.subarray(pos, offset + total);
      offset += total;
      mqttHandlePacket(header, body);
      if (S.mqtt.ws === null) return;
    }
    if (offset < buf.length) S.mqtt.buffer = buf.slice(offset);
  }

  function mqttOnReady() {
    if (!S.mqtt.ws || S.mqtt.ready) return;
    S.mqtt.ready = true;
    S.mqtt.fails = 0;
    clearTimeout(S.mqtt.connectTimer);
    S.mqtt.connectTimer = 0;
    clearTimeout(S.mqtt.reconnectTimer);
    S.mqtt.reconnectTimer = 0;
    S.selfId = S.mqttId;
    mqttSubscribe();
    setOnline(true);
    mqttPublishPresence(true);
    mqttResumeState();
  }

  function mqttResumeState() {
    if (st.duel) {
      const d = st.duel;
      d.lastOppSeen = performance.now();
      d.lastPingSent = 0;
      mqttPublishDm(d.opponent.id, { type: 'duel-hello', matchId: d.id });
      if (d.started) reportProgress(!!d.ownFinished);
    }
    if (S.pendingAccept) {
      const p = S.pendingAccept;
      mqttPublishDm(p.opponent.id, { type: 'accept', challengeId: p.challengeId, matchId: p.matchId, seed: p.seed, by: selfInfo() });
    }
    renderLobby();
  }

  function mqttScheduleReconnect() {
    if (S.transport !== 'mqtt') return;
    clearTimeout(S.mqtt.reconnectTimer);
    S.mqtt.fails++;
    if (S.mqtt.fails % 2 === 0) {
      S.mqtt.brokerIdx = (S.mqtt.brokerIdx + 1) % MQTT_BROKERS.length;
    }
    const delay = Math.min(8000, 700 * Math.pow(1.6, Math.min(5, S.mqtt.fails - 1)));
    S.mqtt.reconnectTimer = setTimeout(() => {
      S.mqtt.reconnectTimer = 0;
      mqttConnect();
    }, delay);
  }

  function mqttConnect() {
    if (S.transport !== 'mqtt' || typeof WebSocket !== 'function') return;
    const prev = S.mqtt.ws;
    if (prev && (prev.readyState === 0 || prev.readyState === 1)) return;
    clearTimeout(S.mqtt.reconnectTimer);
    S.mqtt.reconnectTimer = 0;
    clearTimeout(S.mqtt.connectTimer);
    S.mqtt.connectTimer = 0;
    const url = MQTT_BROKERS[S.mqtt.brokerIdx % MQTT_BROKERS.length];
    let ws;
    try {
      ws = new WebSocket(url, ['mqtt']);
    } catch (e) {
      mqttScheduleReconnect();
      return;
    }
    ws.binaryType = 'arraybuffer';
    const seq = ++S.mqtt.connSeq;
    S.mqtt.ws = ws;
    S.mqtt.ready = false;
    S.mqtt.buffer = new Uint8Array(0);
    const fail = () => {
      if (S.mqtt.ws !== ws) return;
      try { ws.close(); } catch (e) { /* ignore */ }
    };
    S.mqtt.connectTimer = setTimeout(() => {
      if (S.mqtt.connSeq === seq && S.mqtt.ws === ws && !S.mqtt.ready) fail();
    }, 9000);
    ws.onopen = () => {
      if (S.mqtt.ws !== ws) return;
      try { ws.send(mqttConnectPacket()); } catch (e) { fail(); }
    };
    ws.onmessage = (ev) => {
      if (S.mqtt.ws !== ws) return;
      mqttFeed(ev.data);
    };
    ws.onerror = () => {
      if (S.mqtt.ws !== ws) return;
      fail();
    };
    ws.onclose = () => {
      if (S.mqtt.ws !== ws) return;
      S.mqtt.ws = null;
      S.mqtt.ready = false;
      clearTimeout(S.mqtt.connectTimer);
      S.mqtt.connectTimer = 0;
      S.mqtt.buffer = new Uint8Array(0);
      if (S.pendingAccept) {
        clearPendingAccept();
        showToast('Utracono połączenie z pokojem.', 'error');
      }
      if (S.connected) setOnline(false);
      else renderLobby();
      mqttScheduleReconnect();
    };
  }

  function switchToMqtt() {
    if (S.transport === 'mqtt') {
      if (!S.mqtt.ws && !S.mqtt.reconnectTimer) mqttConnect();
      return;
    }
    if (typeof WebSocket !== 'function') {
      setOnline(false);
      updateStatusUI();
      return;
    }
    S.transport = 'mqtt';
    S.seq = 0;
    S.selfId = S.mqttId;
    S.lobby = [];
    S.presence.clear();
    S.outgoing = null;
    S.incoming = null;
    S.lastPresenceKey = '';
    updatePending();
    if (S.pendingAccept) clearPendingAccept();
    if (S.connected) setOnline(false);
    else renderLobby();
    mqttConnect();
  }

  function mqttAction(type, data = {}) {
    if (!S.connected || !S.mqtt.ready || !S.mqtt.ws) return { ok: false, error: 'network', now: Date.now() };
    switch (type) {
      case 'presence':
        mqttPublishPresence();
        return { ok: true, now: Date.now() };
      case 'challenge': {
        const targetId = data.targetId;
        if (!targetId || targetId === S.mqttId) return { ok: false, error: 'self', now: Date.now() };
        if (st.mode !== 'menu' || st.duel || S.busy || S.outgoing || S.incoming || S.pendingAccept) {
          return { ok: false, error: 'busy-self', now: Date.now() };
        }
        const target = S.presence.get(targetId);
        if (!target || Date.now() - target.ts > PRESENCE_TTL) return { ok: false, error: 'offline', now: Date.now() };
        if (target.status !== 'idle') return { ok: false, error: 'busy-target', now: Date.now() };
        const ch = {
          id: `c-${S.mqttId.slice(0, 4)}-${generateToken().slice(0, 8)}`,
          expiresAt: Date.now() + CHALLENGE_TTL,
          from: selfInfo(),
          to: { id: target.id, name: target.name, vehicleId: target.vehicleId }
        };
        S.outgoing = ch;
        if (!mqttPublishDm(target.id, { type: 'challenge', challenge: ch })) {
          S.outgoing = null;
          return { ok: false, error: 'network', now: Date.now() };
        }
        sendPresence();
        renderLobby();
        return { ok: true, now: Date.now() };
      }
      case 'accept': {
        const ch = S.incoming;
        if (!ch || ch.id !== data.challengeId) return { ok: false, error: 'stale', now: Date.now() };
        const fromId = ch.from && ch.from.id;
        if (!fromId) return { ok: false, error: 'stale', now: Date.now() };
        if (ch.expiresAt && ch.expiresAt <= Date.now()) {
          mqttPublishDm(fromId, { type: 'decline', challengeId: ch.id, reason: 'expired' });
          return { ok: false, error: 'expired', now: Date.now() };
        }
        const live = S.presence.get(fromId);
        if (!live || Date.now() - live.ts > PRESENCE_TTL) return { ok: false, error: 'offline', now: Date.now() };
        if (live.status !== 'waiting' && live.status !== 'idle') return { ok: false, error: 'unavailable', now: Date.now() };
        const matchId = `m-${S.mqttId.slice(0, 4)}-${generateToken().slice(0, 8)}`;
        const seed = 1 + Math.floor(Math.random() * 0x7ffffffe);
        const opponent = {
          id: fromId,
          name: cleanName(ch.from.name || live.name),
          vehicleId: ch.from.vehicleId || live.vehicleId || 'bike'
        };
        const retrySend = () => {
          const cur = S.pendingAccept;
          if (!cur || cur.matchId !== matchId) return;
          mqttPublishDm(cur.opponent.id, {
            type: 'accept',
            challengeId: cur.challengeId,
            matchId: cur.matchId,
            seed: cur.seed,
            by: selfInfo()
          });
        };
        S.pendingAccept = {
          challengeId: ch.id,
          matchId,
          seed,
          opponent,
          timer: 0,
          retryTimer: 0,
          retryCount: 0
        };
        if (dom.duelWait) {
          dom.duelWait.classList.remove('is-hidden');
          if (dom.duelWaitText) dom.duelWaitText.textContent = 'Łączenie z rywalem…';
        }
        retrySend();
        S.pendingAccept.retryTimer = setInterval(() => {
          const cur = S.pendingAccept;
          if (!cur || cur.matchId !== matchId) return;
          cur.retryCount++;
          if (cur.retryCount <= 4) retrySend();
        }, 850);
        S.pendingAccept.timer = setTimeout(() => {
          const cur = S.pendingAccept;
          if (!cur || cur.matchId !== matchId) return;
          clearPendingAccept();
          showToast(errorText('timeout'), 'error');
          renderLobby();
          sendPresence();
        }, PENDING_ACCEPT_TIMEOUT);
        sendPresence();
        return { ok: true, now: Date.now() };
      }
      case 'decline': {
        const chId = data.challengeId;
        const targetId = data.targetId;
        if (!chId || !targetId) return { ok: false, error: 'stale', now: Date.now() };
        if (S.incoming && S.incoming.id === chId) S.incoming = null;
        hideChallenge();
        mqttPublishDm(targetId, { type: 'decline', challengeId: chId, reason: data.reason || 'declined' });
        sendPresence();
        renderLobby();
        return { ok: true, now: Date.now() };
      }
      case 'cancel': {
        const chId = data.challengeId;
        const targetId = data.targetId || (S.outgoing && S.outgoing.id === chId && S.outgoing.to && S.outgoing.to.id);
        if (!chId || !targetId) return { ok: false, error: 'stale', now: Date.now() };
        if (S.outgoing && S.outgoing.id === chId) S.outgoing = null;
        updatePending();
        mqttPublishDm(targetId, { type: 'cancel', challengeId: chId });
        sendPresence();
        renderLobby();
        return { ok: true, now: Date.now() };
      }
      case 'progress': {
        const d = st.duel;
        if (!d || data.matchId !== d.id) return { ok: false, error: 'not-in-match', now: Date.now() };
        return { ok: true, now: Date.now() };
      }
      case 'forfeit': {
        const d = st.duel;
        if (!d || data.matchId !== d.id) return { ok: false, error: 'not-in-match', now: Date.now() };
        const players = mqttPlayers(d);
        mqttPublishDm(d.opponent.id, { type: 'forfeit', matchId: d.id });
        endDuel({ matchId: d.id, winnerId: d.opponent.id, reason: 'forfeit', players });
        return { ok: true, now: Date.now() };
      }
      case 'leave':
        mqttLeave();
        return { ok: true, now: Date.now() };
      case 'ping':
        return { ok: true, now: Date.now() };
      default:
        return { ok: false, error: 'bad-request', now: Date.now() };
    }
  }

  function mqttLeave() {
    if (S.transport !== 'mqtt' || !S.mqttId) return;
    try {
      if (S.mqtt.ready) {
        mqttPublishTopic(`${MQTT_PRESENCE_PREFIX}${S.mqttId}`, { t: 'bye', id: S.mqttId, name: S.name });
        if (st.duel && st.duel.opponent) {
          mqttPublishDm(st.duel.opponent.id, { type: 'bye' });
        }
      }
      const ws = S.mqtt.ws;
      if (ws && ws.readyState === 1) {
        try { ws.send(mqttPacket(0xE0, [])); } catch (e) { /* ignore */ }
        try { ws.close(); } catch (e) { /* ignore */ }
      }
    } catch (e) { /* ignore */ }
  }

  function mqttTick() {
    if (S.transport !== 'mqtt') return;
    const nowPerf = performance.now();
    const nowMs = Date.now();
    if (S.mqtt.ready && S.mqtt.ws && S.mqtt.ws.readyState === 1) {
      if (nowMs - (S.mqtt.lastPing || 0) > 25000) {
        S.mqtt.lastPing = nowMs;
        try { S.mqtt.ws.send(mqttPacket(0xC0, [])); } catch (e) { /* ignore */ }
      }
    }
    const d = st.duel;
    if (!d) return;
    if (S.mqtt.ready) {
      if (nowPerf - (d.lastPingSent || 0) > 1000) {
        d.lastPingSent = nowPerf;
        mqttPublishDm(d.opponent.id, { type: 'duel-ping', matchId: d.id });
      }
      if (d.resolveAt && nowPerf >= d.resolveAt) {
        d.resolveAt = 0;
        resolveMqttDuel();
        return;
      }
      if (!document.hidden) {
        const limit = d.started ? DUEL_TIMEOUT : DUEL_COUNTDOWN_TIMEOUT;
        if (nowPerf - (d.lastOppSeen || 0) > limit) {
          const players = mqttPlayers(d);
          endDuel({ matchId: d.id, winnerId: S.selfId, reason: 'disconnect', players });
          return;
        }
      }
    }
  }

  // ── wejście i wyjście ───────────────────────────────────
  function updateSelfMeta() {
    if (S.selfId) {
      const self = S.lobby.find((p) => p.id === S.selfId);
      if (self) self.vehicleId = vehicleId();
    }
  }

  function onVehicleChange() {
    updateSelfMeta();
    renderLobby();
    if (S.connected) sendPresence();
  }

  function onRunStarted(isDuel) {
    S.busy = true;
    if (S.outgoing) {
      S.ignoredOutgoingId = S.outgoing.id;
      S.outgoing = null;
      updatePending();
    }
    if (S.incoming) {
      S.incoming = null;
      hideChallenge();
    }
    sendPresence();
    if (isDuel) {
      if (dom.duelHud) dom.duelHud.classList.remove('is-hidden');
      if (dom.duelWait) dom.duelWait.classList.add('is-hidden');
      updateDuelProgressHud();
    } else if (dom.duelHud) {
      dom.duelHud.classList.add('is-hidden');
    }
    renderLobby();
  }

  function onRunEnded(wasDuel) {
    S.busy = false;
    clearTimeout(S.waitTimer);
    if (dom.duelHud) dom.duelHud.classList.add('is-hidden');
    if (dom.duelWait) dom.duelWait.classList.add('is-hidden');
    if (wasDuel && !S.resultOpen) st.duel = null;
    sendPresence();
    renderLobby();
  }

  function blocksStart() {
    return !!(S.incoming || S.resultOpen || S.actionBusy || S.pendingAccept || (st.duel && !st.duel.started));
  }

  function modalOpen() {
    return !!(S.incoming || S.resultOpen || S.actionBusy || S.pendingAccept);
  }

  function leaveBeacon() {
    if (S.transport === 'mqtt') {
      mqttLeave();
      return;
    }
    if (!S.token) return;
    try {
      const payload = JSON.stringify({ token: S.token, type: 'leave' });
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/action', new Blob([payload], { type: 'text/plain' }));
      } else {
        fetch('/api/action', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(() => {});
      }
    } catch (e) { /* ignore */ }
  }

  function bindUI() {
    if (backdrop) return;
    backdrop = h('div', 'challenge-backdrop is-hidden');
    backdrop.setAttribute('aria-hidden', 'true');
    if (ui.challengeToast && ui.challengeToast.parentNode) {
      ui.challengeToast.parentNode.insertBefore(backdrop, ui.challengeToast);
    }
  }

  function bindEvents() {
    if (ui.list) {
      ui.list.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-challenge]');
        if (!btn || btn.disabled) return;
        challengePlayer(btn.dataset.challenge);
      });
    }
    if (ui.cancelBtn) ui.cancelBtn.addEventListener('click', cancelOutgoing);
    if (ui.acceptBtn) ui.acceptBtn.addEventListener('click', acceptIncoming);
    if (ui.declineBtn) ui.declineBtn.addEventListener('click', declineIncoming);
    if (ui.againBtn) ui.againBtn.addEventListener('click', requestRematch);
    if (ui.menuBtn) ui.menuBtn.addEventListener('click', closeResultToMenu);

    if (ui.nameInput) {
      const commit = () => {
        const typed = ui.nameInput.value;
        const cleaned = cleanName(typed);
        const changed = cleaned !== S.name;
        S.name = cleaned;
        if (ui.nameInput.value !== cleaned) ui.nameInput.value = cleaned;
        saveName();
        if (changed && S.connected) sendPresence();
        if (changed) {
          if (st.duel && st.duel.self) st.duel.self.name = S.name;
          renderLobby();
        }
      };
      ui.nameInput.addEventListener('input', () => {
        clearTimeout(S.nameTimer);
        const cleaned = cleanName(ui.nameInput.value);
        const changed = cleaned !== S.name;
        S.name = cleaned;
        saveName();
        S.nameTimer = setTimeout(() => {
          if (S.connected && changed) sendPresence();
          if (changed) renderLobby();
        }, 360);
      });
      ui.nameInput.addEventListener('blur', () => {
        clearTimeout(S.nameTimer);
        commit();
      });
      ui.nameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          ui.nameInput.blur();
        }
      });
    }

    window.addEventListener('pagehide', leaveBeacon);
  }

  function init() {
    loadLocal();
    bindUI();
    bindEvents();
    renderLobby();
    if (S.mqtt.heartbeatTimer === 0) {
      S.mqtt.heartbeatTimer = setInterval(() => {
        if (S.transport === 'mqtt' && S.mqtt.ready) mqttPublishPresence();
      }, 5000);
      S.mqtt.cleanupTimer = setInterval(() => {
        if (S.transport !== 'mqtt' || !S.mqtt.ready) return;
        const now = Date.now();
        let removed = false;
        for (const [id, p] of S.presence) {
          if (now - p.ts > PRESENCE_TTL) { S.presence.delete(id); removed = true; }
        }
        if (removed) rebuildLobbyFromPresence();
      }, 5000);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden || S.transport !== 'mqtt') return;
      if (st.duel) st.duel.lastOppSeen = performance.now();
      if (S.mqtt.ready) mqttPublishPresence();
      else if (!S.mqtt.ws) mqttConnect();
    });
    window.addEventListener('pageshow', () => {
      if (S.transport === 'mqtt' && !S.mqtt.ws) mqttConnect();
    });
    if (window.NK_BACKEND === false) {
      if (typeof WebSocket === 'function') switchToMqtt();
      else { setOnline(false); updateStatusUI(); }
      return;
    }
    if (typeof fetch !== 'function') {
      if (typeof WebSocket === 'function') switchToMqtt();
      else { setOnline(false); updateStatusUI(); }
      return;
    }
    setOnline(false);
    updateStatusUI();
    // pętla pollingu API; przy braku backendu automatycznie przechodzimy na publiczny broker MQTT
    pollLoop();
  }

  NK.online = {
    init,
    tick,
    onVehicleChange,
    onRunStarted,
    onRunEnded,
    onDuelFinished,
    forfeitDuel,
    blocksStart,
    modalOpen,
    // do testów i debugowania
    _state: S,
    _ui: ui
  };
})();
