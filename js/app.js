/* Impresownia Quiz – rdzeń aplikacji, profil, statystyki i widoki */
(function () {
  const { esc, attr, fmt, shuffle, clamp } = U;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const PROF_KEY = 'impresownia_quiz_profile_v1';
  const STATS_KEY = 'impresownia_quiz_stats_v1';
  const MUTE_KEY = 'impresownia_muted';

  const ACHIEVEMENTS = [
    { id: 'first', emoji: '🎯', name: 'Pierwszy krok', desc: 'Rozegraj pierwszą grę' },
    { id: 'games5', emoji: '🎪', name: 'Stały bywalec', desc: 'Rozegraj 5 gier' },
    { id: 'games20', emoji: '🏆', name: 'Weteran parkietu', desc: 'Rozegraj 20 gier' },
    { id: 'correct10', emoji: '✅', name: 'Dziesiątka', desc: 'Udziel 10 poprawnych odpowiedzi' },
    { id: 'correct100', emoji: '💯', name: 'Setka wiedzy', desc: 'Udziel 100 poprawnych odpowiedzi' },
    { id: 'streak5', emoji: '🔥', name: 'Rozpęd', desc: 'Zalicz serię 5 poprawnych z rzędu' },
    { id: 'duelwin', emoji: '⚔️', name: 'Pogromca', desc: 'Wygraj pojedynek online' },
    { id: 'duelwins5', emoji: '👑', name: 'Król parkietu', desc: 'Wygraj 5 pojedynków online' },
    { id: 'perfect', emoji: '💎', name: 'Perfekcjonista', desc: 'Zakończ grę bez błędu (min. 5 pytań)' },
    { id: 'allcats', emoji: '🌈', name: 'Człowiek renesansu', desc: 'Zagraj pytanie z każdej kategorii' }
  ];
  const ACH_BY_ID = {};
  ACHIEVEMENTS.forEach(a => { ACH_BY_ID[a.id] = a; });

  function defaultStats() {
    return {
      games: 0, solo: 0, duel: 0, wins: 0, losses: 0, draws: 0,
      totalScore: 0, bestScore: 0, correct: 0, answered: 0, bestStreak: 0,
      xp: 0, rating: 1000, categories: {}, history: [], achievements: {},
      dayStreak: 0, lastDay: '', perfectGames: 0
    };
  }

  const S = {
    screen: 'onboarding',
    profile: null,
    stats: defaultStats(),
    muted: false,
    gateError: '',
    gateAvatar: U.pick(AVATARS),
    modal: null,
    modalError: '',
    peers: {},
    netStatus: 'idle',
    netError: '',
    myId: '',
    invites: [],
    outgoing: null,
    mode: 'solo',
    role: 'host',
    playerIndex: 0,
    gs: null,
    duel: null,
    timers: {},
    qView: null,
    lastRecord: null,
    recorded: {},
    qPending: false,
    onlineTimer: null,
    gameTimeout: null,
    nextTimeout: null
  };
  window.__S = S;

  /* ---------------- profil i statystyki ---------------- */
  function loadLocal() {
    try {
      S.muted = localStorage.getItem(MUTE_KEY) === '1';
      const p = JSON.parse(localStorage.getItem(PROF_KEY) || 'null');
      if (p && p.nick) S.profile = { nick: U.cleanNick(p.nick), avatar: validAvatar(p.avatar) ? p.avatar : U.pick(AVATARS), createdAt: p.createdAt || Date.now() };
      const st = JSON.parse(localStorage.getItem(STATS_KEY) || 'null');
      if (st && typeof st === 'object') {
        const base = defaultStats();
        Object.keys(base).forEach(k => { if (st[k] !== undefined && st[k] !== null) base[k] = st[k]; });
        S.stats = base;
      }
    } catch (e) { /* ignore */ }
  }
  function saveProfile() { try { localStorage.setItem(PROF_KEY, JSON.stringify(S.profile)); } catch (e) {} }
  function validAvatar(a) { return AVATARS.includes(a) || (typeof a === 'string' && a.length <= 24000 && /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(a)); }
  function avatarHTML(a) { return AVATARS.includes(a) ? esc(a) : validAvatar(a) ? `<img src="${a}" alt="" loading="lazy">` : '🙂'; }
  function saveStats() { try { localStorage.setItem(STATS_KEY, JSON.stringify(S.stats)); } catch (e) {} }
  function saveMuted() { try { localStorage.setItem(MUTE_KEY, S.muted ? '1' : '0'); } catch (e) {} }
  function levelInfo(xp) {
    const v = Math.max(0, Number(xp) || 0);
    const level = Math.floor(Math.sqrt(v / 100)) + 1;
    const prev = Math.pow(level - 1, 2) * 100;
    const next = Math.pow(level, 2) * 100;
    const pct = clamp(Math.round(((v - prev) / Math.max(1, next - prev)) * 100), 0, 100);
    return { level, xp: v, prev, next, pct, toNext: Math.max(0, next - v) };
  }
  function accuracy() {
    return S.stats.answered ? Math.round((S.stats.correct / S.stats.answered) * 100) : 0;
  }
  function todayKey() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function unlockAchievements() {
    const st = S.stats, newly = [];
    const grant = id => { if (!st.achievements[id]) { st.achievements[id] = Date.now(); newly.push(ACH_BY_ID[id]); } };
    if (st.games >= 1) grant('first');
    if (st.games >= 5) grant('games5');
    if (st.games >= 20) grant('games20');
    if (st.correct >= 10) grant('correct10');
    if (st.correct >= 100) grant('correct100');
    if (st.bestStreak >= 5) grant('streak5');
    if (st.wins >= 1) grant('duelwin');
    if (st.wins >= 5) grant('duelwins5');
    if (st.perfectGames >= 1) grant('perfect');
    const cats = window.QUIZ_CATEGORIES || [];
    if (cats.length && cats.every(c => st.categories[c.id] && st.categories[c.id].total > 0)) grant('allcats');
    return newly;
  }

  function recordIfNeeded(state, pi, opponent) {
    if (!state || state.phase !== 'finished' || !S.profile) return null;
    const key = (state.matchNonce || state.gameId) + ':' + pi;
    if (S.recorded[key]) return S.lastRecord;
    S.recorded[key] = true;
    const st = S.stats;
    const sum = QuizGame.recordSummary(state, pi);
    const isDuel = state.mode === 'duel';
    let won = false, draw = false, ratingDelta = 0;
    if (isDuel) {
      const iWin = (state.winners || []).includes(pi);
      const tie = (state.winners || []).length > 1;
      won = iWin && !tie;
      draw = iWin && tie;
      ratingDelta = won ? 25 : draw ? 5 : -15;
      st.rating = Math.max(100, (st.rating || 1000) + ratingDelta);
      st.duel++;
      if (won) st.wins++; else if (draw) st.draws++; else st.losses++;
    } else {
      st.solo++;
    }
    st.games++;
    st.totalScore += sum.score;
    st.bestScore = Math.max(st.bestScore || 0, sum.score);
    st.correct += sum.correct;
    st.answered += sum.answered;
    st.bestStreak = Math.max(st.bestStreak || 0, sum.bestStreak);
    if (sum.total >= 5 && sum.correct === sum.total) st.perfectGames = (st.perfectGames || 0) + 1;
    Object.keys(sum.cats).forEach(cid => {
      const c = st.categories[cid] || (st.categories[cid] = { correct: 0, total: 0 });
      c.correct += sum.cats[cid].correct;
      c.total += sum.cats[cid].total;
    });
    const xpGain = Math.round(sum.score / 5) + sum.correct * 3 + (won ? 80 : 0) + (isDuel ? 20 : 0);
    st.xp = (st.xp || 0) + xpGain;
    const today = todayKey();
    if (st.lastDay !== today) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yesterday = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      st.dayStreak = st.lastDay === yesterday ? (st.dayStreak || 0) + 1 : 1;
      st.lastDay = today;
    }
    const oppPi = isDuel ? (pi === 0 ? 1 : 0) : -1;
    const entry = {
      ts: Date.now(), mode: state.mode, score: sum.score,
      opponent: isDuel && opponent ? opponent.nick : null,
      oppScore: isDuel && oppPi >= 0 ? (state.scores[oppPi] || 0) : null,
      won, draw, correct: sum.correct, total: sum.total, accuracy: sum.accuracy,
      bestStreak: sum.bestStreak, xp: xpGain, ratingDelta
    };
    st.history.unshift(entry);
    if (st.history.length > 20) st.history.length = 20;
    const newAch = unlockAchievements();
    saveStats();
    S.lastRecord = { key, mode: state.mode, summary: sum, won, draw, ratingDelta, xpGain, newAch, entry, gameId: state.gameId };
    return S.lastRecord;
  }

  /* ---------------- dźwięk, wibracje, konfetti, toast ---------------- */
  let actx = null;
  function audio() {
    if (S.muted) return null;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      return actx;
    } catch (e) { return null; }
  }
  function tone(freq, dur, type, when, vol, slideTo) {
    const ac = audio(); if (!ac) return;
    const t0 = ac.currentTime + (when || 0);
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.07, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function playSound(name) {
    if (S.muted) return;
    switch (name) {
      case 'ui': tone(520, 0.05, 'triangle', 0, 0.035, 700); break;
      case 'pop': tone(420, 0.09, 'sine', 0, 0.08, 760); break;
      case 'tick': tone(700, 0.035, 'square', 0, 0.022); break;
      case 'invite': tone(660, 0.12, 'triangle', 0, 0.09); tone(880, 0.14, 'triangle', 0.13, 0.09); tone(1100, 0.22, 'triangle', 0.28, 0.09); break;
      case 'correct': tone(523, 0.12, 'triangle', 0, 0.08); tone(659, 0.12, 'triangle', 0.1, 0.08); tone(784, 0.22, 'triangle', 0.2, 0.09); break;
      case 'wrong': tone(240, 0.16, 'sawtooth', 0, 0.055, 150); tone(180, 0.2, 'sawtooth', 0.14, 0.05, 110); break;
      case 'win': tone(523, 0.15, 'triangle', 0, 0.09); tone(659, 0.15, 'triangle', 0.13, 0.09); tone(784, 0.15, 'triangle', 0.26, 0.09); tone(1047, 0.45, 'triangle', 0.39, 0.11); break;
      case 'lose': tone(330, 0.18, 'sawtooth', 0, 0.05, 260); tone(220, 0.32, 'sawtooth', 0.18, 0.05, 160); break;
    }
  }
  function vibrate(p) { try { if (navigator.vibrate && !S.muted) navigator.vibrate(p); } catch (e) {} }
  let toastTimer = null;
  function toast(msg) {
    const root = document.getElementById('toast-root'); if (!root) return;
    root.innerHTML = `<div class="toast">${esc(msg)}</div>`;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { root.innerHTML = ''; }, 3200);
  }
  let confettiRun = 0;
  function confettiBurst(duration) {
    duration = duration || 2600;
    const canvas = document.getElementById('confetti'); if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth, h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ['#ff4f8b', '#2fe3c3', '#ffd84d', '#9b7bff', '#ff7a3d', '#b8ff5a', '#fff7e8'];
    const parts = [];
    for (let i = 0; i < 140; i++) parts.push({ x: Math.random() * w, y: -30 - Math.random() * h * 0.5, vx: (Math.random() - 0.5) * 160, vy: 120 + Math.random() * 260, size: 5 + Math.random() * 8, color: colors[i % colors.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 12, shape: Math.random() < 0.35 ? 'circle' : 'rect', sway: Math.random() * 6 });
    const run = ++confettiRun; const start = performance.now(); let last = start;
    function frame(now) {
      if (run !== confettiRun) return;
      const dt = Math.min(0.04, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, w, h);
      parts.forEach(p => {
        p.vy += 240 * dt; p.x += p.vx * dt + Math.sin(now / 400 + p.sway) * 0.6; p.y += p.vy * dt; p.rot += p.vr * dt;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color; ctx.globalAlpha = Math.max(0, 1 - Math.max(0, (now - start) / duration - 0.6));
        if (p.shape === 'circle') { ctx.beginPath(); ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2); ctx.fill(); } else ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        ctx.restore();
      });
      if (now - start < duration) requestAnimationFrame(frame); else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- widoki: onboarding ---------------- */
  function onboardingHTML() {
    const cats = window.QUIZ_CATEGORIES || [];
    return `<div class="onboarding-wrap">
      <div class="onboard-card">
        <div class="onboard-logo"><span class="logo-mark"><span>🪩</span></span><div><b>IMPRESOWNIA</b><small>QUIZOWE POJEDYNKI</small></div></div>
        <span class="section-kicker">Zanim zaczniemy</span>
        <h1>Jak mamy do Ciebie mówić?</h1>
        <p class="onboard-lead">Wpisz swoją ksywę i wybierz awatar. Twój nick zobaczą gracze online, których zaprosisz do pojedynku. Zapamiętamy go na tym urządzeniu.</p>
        <label class="field-label" for="gate-nick">Twój nick</label>
        <input id="gate-nick" class="gate-input" type="text" maxlength="16" placeholder="np. QuizMistrz" value="${esc(S.gateNick != null ? S.gateNick : (S.profile ? S.profile.nick : ''))}" data-gate-nick autocomplete="off" spellcheck="false" aria-label="Twój nick">
        <div class="field-label">Wybierz awatar</div>
        <div class="avatar-grid">${AVATARS.map(a => `<button class="avatar-pick ${a === S.gateAvatar ? 'is-active' : ''}" data-gate-avatar="${a}" aria-label="Awatar ${a}">${a}</button>`).join('')}</div>
        <label class="avatar-upload">📷 Wybierz zdjęcie z urządzenia<input type="file" accept="image/png,image/jpeg,image/webp" data-gate-avatar-file></label>
        ${validAvatar(S.gateAvatar) && !AVATARS.includes(S.gateAvatar) ? `<div class="avatar-preview">Wybrane zdjęcie: ${avatarHTML(S.gateAvatar)}<button type="button" data-gate-avatar-reset>Użyj emoji</button></div>` : ''}
        ${S.gateError ? `<div class="modal-error">${esc(S.gateError)}</div>` : ''}
        <button class="btn btn-primary btn-xl btn-block" data-gate-submit>Wchodzę do gry →</button>
        <div class="onboard-features">
          <span>🧠 ${fmt(QuizGame.totalQuestions())} pytań</span>
          <span>🗂️ ${cats.length} kategorii</span>
          <span>📲 Zaproszenia online</span>
          <span>📊 Statystyki i osiągnięcia</span>
        </div>
      </div>
    </div>`;
  }

  /* ---------------- widoki: pasek górny ---------------- */
  function netStatusLabel() {
    if (S.netStatus === 'online') return 'Online';
    if (S.netStatus === 'connecting') return 'Łączenie…';
    return 'Offline';
  }
  function topbarHTML() {
    const p = S.profile;
    const lvl = levelInfo(S.stats.xp);
    const netCls = S.netStatus === 'online' ? 'is-on' : S.netStatus === 'connecting' ? 'is-wait' : 'is-off';
    return `<div class="topbar-inner">
      <button class="brand" data-go-home aria-label="Impresownia – strona główna">
        <span class="logo-mark"><span>🪩</span></span>
        <span class="brand-text">IMPRESOWNIA<small>quizowe pojedynki</small></span>
      </button>
      <div class="tb-right">
        <span class="net-pill ${netCls}" title="${esc(S.netError || netStatusLabel())}"><i></i>${netStatusLabel()}</span>
        <button class="icon-btn" data-toggle-sound aria-label="Dźwięk">${S.muted ? '🔇' : '🔊'}</button>
        ${p ? `<button class="profile-chip" data-open-stats aria-label="Twój profil i statystyki"><span class="pc-av">${avatarHTML(p.avatar)}</span><span class="pc-info"><b>${esc(p.nick)}</b><small>Poziom ${lvl.level}</small></span></button>` : ''}
      </div>
    </div>`;
  }
  function renderTopbar() {
    const el = document.getElementById('topbar');
    if (!el) return;
    el.innerHTML = S.screen === 'onboarding' ? '' : topbarHTML();
  }

  /* ---------------- widoki: strona główna ---------------- */
  function peerListHTML() {
    const list = Object.values(S.peers).filter(p => p.id !== S.myId).sort((a, b) => (a.status === 'available' ? 0 : 1) - (b.status === 'available' ? 0 : 1) || a.nick.localeCompare(b.nick, 'pl'));
    if (!list.length) {
      return `<div class="empty-online"><div class="eo-art">📡</div><b>Nikogo nie ma teraz online</b><p>Otwórz Impresownię na drugim telefonie albo w drugiej karcie przeglądarki. Gdy ktoś się pojawi, zobaczysz go tutaj i wyślesz zaproszenie jednym kliknięciem.</p></div>`;
    }
    return `<div class="online-grid">${list.map(p => {
      const lvl = levelInfo((p.level || 0) * 100);
      const busy = p.status === 'busy';
      const pending = S.outgoing && S.outgoing.targetId === p.id;
      const disabled = busy || !!S.outgoing || S.screen !== 'home';
      let label = 'Zaproś do pojedynku';
      if (busy) label = 'W grze';
      else if (pending) label = 'Wysłano ✓';
      else if (S.outgoing) label = 'Zajęty(a)';
      return `<div class="peer-card ${busy ? 'is-busy' : ''} ${pending ? 'is-pending' : ''}">
        <div class="peer-av">${avatarHTML(p.avatar)}</div>
        <div class="peer-info"><b>${esc(p.nick)}</b><small>Poziom ${lvl.level} · ${busy ? '⚔️ w pojedynku' : '🟢 gotowy(a) do gry'}</small></div>
        <button class="btn btn-primary btn-sm" data-invite-peer="${esc(p.id)}" ${disabled && !pending ? 'disabled' : ''}>${pending ? 'Anuluj' : 'Zaproś'}</button>
      </div>`;
    }).join('')}</div>`;
  }
  function miniHistoryHTML() {
    const h = S.stats.history || [];
    if (!h.length) return `<div class="empty-mini">Zagraj pierwszą grę, a tutaj pojawi się Twój wynik i historia pojedynków.</div>`;
    return `<div class="history-mini">${h.slice(0, 4).map(e => {
      const d = new Date(e.ts);
      const date = d.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' });
      let tag = '🎯 Solo', cls = '';
      if (e.mode === 'duel') { tag = e.won ? '🏆 Wygrana' : e.draw ? '🤝 Remis' : '💔 Porażka'; cls = e.won ? 'is-win' : e.draw ? 'is-draw' : 'is-loss'; }
      return `<div class="hm-row ${cls}"><span class="hm-tag">${tag}</span><span class="hm-meta">${esc(e.opponent ? 'vs ' + e.opponent : date)} · ${e.correct}/${e.total} poprawnych</span><b>${fmt(e.score)} pkt</b></div>`;
    }).join('')}</div>`;
  }
  function homeHTML() {
    const p = S.profile || { nick: 'Gracz', avatar: '🦊' };
    const lvl = levelInfo(S.stats.xp);
    const st = S.stats;
    const unlocked = Object.keys(st.achievements || {}).length;
    const cats = window.QUIZ_CATEGORIES || [];
    const onlineCount = Object.values(S.peers).filter(x => x.id !== S.myId).length;
    return `<div class="home-wrap">
      <section class="hero-card">
        <div class="hero-glow"></div>
        <div class="hero-copy">
          <span class="section-kicker">Quizowe pojedynki · 100% po polsku</span>
          <h1>Cześć, <span class="hl hl-y">${esc(p.nick)}</span>!<br>Kto dziś <span class="hl hl-p">rządzi</span> wiedzą?</h1>
          <p class="hero-lead">Wybierz gracza spośród osób online, wyślij zaproszenie, a po akceptacji zaczniecie pojedynek. Kategorie wybieracie na zmianę, a pytania losują się z puli ${fmt(QuizGame.totalQuestions())} pytań w ${cats.length} kategoriach.</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-xl" data-solo-start>🎯 Zagraj solo</button>
            <button class="btn btn-outline btn-xl" data-focus-online>👥 Pojedynek online ${onlineCount ? `<i class="btn-badge">${onlineCount}</i>` : ''}</button>
          </div>
          <div class="hero-features">
            <span>🎲 Losowe pytania</span><span>🔁 Kategorie na zmianę</span><span>⚡ 50/50 i 2× punkty</span><span>📊 Statystyki i ranking</span>
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="ha-card ha1"><span>🇵🇱</span><b>Polska</b><small>20 pytań</small></div>
          <div class="ha-card ha2"><span>🚀</span><b>Kosmos</b><small>20 pytań</small></div>
          <div class="ha-card ha3"><span>🎬</span><b>Film</b><small>20 pytań</small></div>
          <div class="ha-main">🧠<span class="ha-main-badge">VS</span></div>
        </div>
      </section>

      <section class="panel online-panel" id="online-panel">
        <div class="panel-head">
          <div><span class="section-kicker">01 · Pojedynek online</span><h2>Gracze online <span class="count-pill">${onlineCount}</span></h2></div>
          <div class="panel-head-actions">
            ${S.netStatus !== 'online' ? `<button class="btn btn-sm btn-outline" data-net-retry>Połącz ponownie</button>` : `<button class="btn btn-sm btn-ghost" data-refresh-presence>Odśwież 🔄</button>`}
          </div>
        </div>
        ${S.outgoing ? `<div class="outgoing-banner"><span class="spinner"></span><div><b>Zaproszenie wysłane do ${esc(S.outgoing.targetNick)}</b><small>Czekamy, aż zaakceptuje pojedynek…</small></div><button class="btn btn-sm btn-ghost" data-cancel-invite>Anuluj</button></div>` : ''}
        ${S.netStatus === 'online' ? peerListHTML() : `<div class="net-offline"><div class="eo-art">${S.netStatus === 'connecting' ? '⏳' : '📴'}</div><b>${S.netStatus === 'connecting' ? 'Łączymy Cię z listą graczy…' : 'Brak połączenia z serwerem obecności'}</b><p>${S.netStatus === 'connecting' ? 'Za chwilę zobaczysz, kto jest online.' : 'Sprawdź internet i spróbuj ponownie. Tryb solo działa zawsze.'}</p></div>`}
        <div class="online-note">🔔 Gdy ktoś Cię zaprosi, na ekranie pojawi się powiadomienie z przyciskami „Przyjmuję” i „Odrzucam”. Po akceptacji od razu zaczyna się pojedynek, a kategorię wybieracie na zmianę.</div>
      </section>

      <section class="panel stats-preview">
        <div class="panel-head">
          <div><span class="section-kicker">02 · Twój profil</span><h2>Statystyki i postępy</h2></div>
          <button class="btn btn-sm btn-outline" data-open-stats>Wszystkie statystyki →</button>
        </div>
        <div class="level-card">
          <div class="level-badge">${avatarHTML(p.avatar)}<small>lvl ${lvl.level}</small></div>
          <div class="level-info">
            <div class="level-top"><b>${esc(p.nick)}</b><span>${fmt(lvl.xp)} / ${fmt(lvl.next)} XP</span></div>
            <div class="bar"><i style="width:${lvl.pct}%"></i></div>
            <small>Do poziomu ${lvl.level + 1}: jeszcze ${fmt(lvl.toNext)} XP</small>
          </div>
          <div class="rating-box"><small>Ranking</small><b>${fmt(st.rating || 1000)}</b></div>
        </div>
        <div class="stat-grid">
          <div class="stat-tile"><span>🎮</span><b>${fmt(st.games)}</b><small>rozegranych gier</small></div>
          <div class="stat-tile"><span>⚔️</span><b>${fmt(st.wins)}</b><small>wygranych pojedynków</small></div>
          <div class="stat-tile"><span>🎯</span><b>${accuracy()}%</b><small>skuteczność odpowiedzi</small></div>
          <div class="stat-tile"><span>🏅</span><b>${fmt(st.bestScore)}</b><small>rekord punktowy</small></div>
          <div class="stat-tile"><span>🔥</span><b>${fmt(st.bestStreak)}</b><small>najdłuższa seria</small></div>
          <div class="stat-tile"><span>🏆</span><b>${unlocked}/${ACHIEVEMENTS.length}</b><small>osiągnięcia</small></div>
        </div>
        <div class="preview-columns">
          <div><h3>Ostatnie gry</h3>${miniHistoryHTML()}</div>
          <div><h3>Osiągnięcia</h3><div class="ach-preview">${ACHIEVEMENTS.slice(0, 6).map(a => `<span class="ach-chip ${st.achievements[a.id] ? 'is-on' : ''}" title="${esc(a.desc)}">${a.emoji} ${esc(a.name)}</span>`).join('')}</div><button class="btn btn-ghost btn-sm" data-open-stats>Zobacz wszystkie osiągnięcia →</button></div>
        </div>
      </section>

      <section class="panel cats-panel">
        <div class="panel-head"><div><span class="section-kicker">03 · Kategorie</span><h2>${cats.length} kategorii, ${fmt(QuizGame.totalQuestions())} pytań</h2></div></div>
        <div class="cat-showcase">${cats.map(c => `<span class="cat-tag" style="--cc:${c.color}"><i>${c.emoji}</i>${esc(c.name)}<small>${QuizGame.questionCount(c.id)}</small></span>`).join('')}</div>
        <p class="panel-note">Każda runda losuje 6 propozycji kategorii. W pojedynku wybór przechodzi na drugiego gracza, więc warto planować, którą kategorię zostawić sobie na później.</p>
      </section>

      <section class="panel how-panel">
        <div class="panel-head"><div><span class="section-kicker">04 · Jak grać</span><h2>Trzy kroki do pojedynku</h2></div></div>
        <div class="how-grid">
          <div class="how-card"><span class="how-num">1</span><div class="how-emoji">👥</div><h3>Wybierz gracza online</h3><p>Lista pokazuje wszystkich, którzy mają teraz otwartą Impresownię. Kliknij „Zaproś” przy wybranej osobie.</p></div>
          <div class="how-card"><span class="how-num">2</span><div class="how-emoji">🔔</div><h3>Poczekaj na akceptację</h3><p>Znajomy dostaje powiadomienie z zaproszeniem. Gdy kliknie „Przyjmuję”, jesteście połączeni i gra startuje automatycznie.</p></div>
          <div class="how-card"><span class="how-num">3</span><div class="how-emoji">🧠</div><h3>Wybierajcie kategorie na zmianę</h3><p>W każdej rundzie inna osoba wybiera kategorię z 6 propozycji. Odpowiadacie na to samo pytanie – szybsza i poprawna odpowiedź daje więcej punktów.</p></div>
        </div>
      </section>

      <footer class="site-foot"><span>🪩 Impresownia Quiz</span><span>${cats.length} kategorii · ${fmt(QuizGame.totalQuestions())} pytań · zero nudy</span></footer>
    </div>`;
  }

  /* ---------------- widoki: oczekiwanie na pojedynek ---------------- */
  function waitHTML() {
    const opp = S.duel && S.duel.opponent ? S.duel.opponent : null;
    return `<div class="waiting-wrap"><div class="waiting-card">
      <div class="connect-radar"><span>${opp ? avatarHTML(opp.avatar) : '⚡'}</span><i></i><i></i><i></i></div>
      <span class="section-kicker">Łączymy pojedynek</span>
      <h1>${opp ? `Zaproszenie przyjęte!` : 'Chwileczkę…'}</h1>
      <p>${opp ? `${esc(opp.nick)} dołącza do stołu. Za moment zobaczysz pierwsze kategorie do wyboru.` : 'Przygotowujemy planszę…'}</p>
      <div class="waiting-dots"><span class="spinner"></span> Synchronizuję grę…</div>
      <button class="btn btn-ghost btn-md" data-cancel-wait>Anuluj</button>
    </div></div>`;
  }

  /* ---------------- widoki: gra ---------------- */
  function scoreboardHTML(gs, me) {
    const solo = gs.players.length === 1;
    return `<div class="scoreboard ${solo ? 'is-solo' : ''}">${gs.players.map((p, i) => {
      const ans = gs.answers ? gs.answers[i] : null;
      const streak = gs.streaks ? gs.streaks[i] : 0;
      const isMe = i === me;
      let status = '';
      if (gs.phase === 'choose') status = i === gs.chooser ? 'wybiera kategorię…' : 'czeka na wybór';
      else if (gs.phase === 'question') status = ans ? 'odpowiedź zapisana ✓' : 'myśli…';
      else if (gs.phase === 'reveal') status = ans ? (ans.correct ? '✅ poprawnie' : ans.timedOut ? '⏰ czas minął' : '❌ błąd') : '';
      else if (gs.phase === 'finished') status = (gs.winners || []).includes(i) ? '🏆 zwycięstwo' : '';
      const chooserNow = gs.phase === 'choose' && i === gs.chooser;
      return `<div class="score-card ${isMe ? 'is-me' : ''} ${chooserNow ? 'is-chooser' : ''}" style="--pc:${p.color}">
        <div class="sc-av">${avatarHTML(p.avatar)}</div>
        <div class="sc-info"><b>${esc(p.nick)}${solo ? '' : isMe ? ' <small class="you-tag">TY</small>' : ''}</b><small>${status}</small></div>
        <div class="sc-right"><b class="sc-score">${fmt(gs.scores[i] || 0)}</b><small>pkt</small></div>
        ${streak >= 2 ? `<span class="sc-streak">🔥 seria ${streak}</span>` : ''}
      </div>`;
    }).join('')}</div>`;
  }
  function roundBarHTML(gs) {
    const total = gs.totalRounds;
    const dots = Array.from({ length: total }, (_, i) => `<i class="${i < gs.round ? 'is-done' : i === gs.round ? 'is-now' : ''}"></i>`).join('');
    const label = gs.phase === 'choose' ? 'Wybór kategorii' : gs.phase === 'question' ? 'Pytanie' : gs.phase === 'reveal' ? 'Odpowiedź' : 'Koniec';
    return `<div class="round-bar"><span class="round-label">Runda <b>${Math.min(gs.round + 1, total)}</b> z ${total} · ${label}</span><div class="round-dots">${dots}</div></div>`;
  }
  function choosePhaseHTML(gs, me) {
    const solo = gs.players.length === 1;
    const myTurn = solo || gs.chooser === me;
    if (!myTurn) {
      const opp = gs.players[gs.chooser];
      return `<div class="game-card wait-opp">
        <div class="pulse-ring"><span class="po-av">${avatarHTML(opp.avatar)}</span></div>
        <h2>${esc(opp.nick)} wybiera kategorię…</h2>
        <p>Za chwilę oboje dostaniecie to samo pytanie. Kto odpowie szybciej i poprawnie, zdobędzie więcej punktów.</p>
        <div class="waiting-dots"><span class="spinner"></span> Czekamy na wybór…</div>
      </div>`;
    }
    return `<div class="game-card choose-card">
      <div class="choose-head">
        <span class="section-kicker">${solo ? 'Twoja kolej' : gs.chooser === me ? 'Twoja kolej — wybierasz kategorię' : ''}</span>
        <h2>${solo ? 'Wybierz kategorię na tę rundę' : 'Wybierz kategorię dla Was obojga'}</h2>
        <p>${solo ? 'Pytanie wylosuje się z wybranej kategorii.' : 'Odpowiadacie na to samo pytanie. W następnej rundzie kategorię wybiera przeciwnik.'}</p>
      </div>
      <div class="cat-pick-grid">${gs.offered.map(cid => {
        const c = QuizGame.catMeta(cid);
        return `<button class="cat-pick" style="--cc:${c.color}" data-game-act="${attr({ type: 'choose', cat: cid })}">
          <span class="cp-emoji">${c.emoji}</span>
          <b class="cp-name">${esc(c.name)}</b>
          <small class="cp-desc">${esc(c.desc)}</small>
          <span class="cp-count">${QuizGame.questionCount(cid)} pytań</span>
        </button>`;
      }).join('')}</div>
    </div>`;
  }
  function questionPhaseHTML(gs, me) {
    const q = gs.question;
    if (!q) return '';
    const myAns = gs.answers ? gs.answers[me] : null;
    const oppIdx = gs.players.length === 2 ? 1 - me : -1;
    const oppAns = oppIdx >= 0 && gs.answers ? gs.answers[oppIdx] : null;
    const removed = (gs.removed && gs.removed[me]) || [];
    const ll = (gs.lifelines && gs.lifelines[me]) || { fifty: false, double: false };
    const letters = ['A', 'B', 'C', 'D'];
    const durability = gs.qDuration || 18;
    const pending = !!S.qPending && gs.phase === 'question';
    return `<div class="game-card question-card">
      <div class="q-head">
        <span class="q-badge" style="--cc:${q.catColor || '#9b7bff'}">${q.catEmoji || '❓'} ${esc(q.catName)}</span>
        <span class="q-num">Pytanie ${q.num}</span>
      </div>
      <div class="q-timer">
        <div class="q-timer-top"><span>Czas na odpowiedź</span><span><b class="js-q-timer-num">${Math.ceil(durability)}</b> s</span></div>
        <div class="q-timer-track"><i class="js-q-timer-fill" data-total="${durability}"></i></div>
      </div>
      <h2 class="q-text">${esc(q.q)}</h2>
      <div class="answers">${q.options.map((opt, i) => {
        const isRemoved = removed.includes(i);
        const isChosen = myAns && myAns.idx === i;
        const disabled = !!myAns || isRemoved || pending;
        return `<button class="answer-btn ${isRemoved ? 'is-removed' : ''} ${isChosen ? 'is-chosen' : ''}" ${disabled ? 'disabled' : ''} data-game-act="${attr({ type: 'answer', idx: i })}">
          <span class="ans-letter">${letters[i]}</span><span class="ans-text">${isRemoved ? '<s>ukryte przez 50/50</s>' : esc(opt)}</span>${isChosen ? '<span class="ans-mark">✓</span>' : ''}
        </button>`;
      }).join('')}</div>
      <div class="lifelines">
        <button class="lifeline-btn ${ll.fifty ? 'is-used' : ''}" ${ll.fifty || myAns || pending ? 'disabled' : ''} data-game-act="${attr({ type: 'lifeline', kind: 'fifty' })}"><b>50/50</b><small>${ll.fifty ? 'użyte' : 'usuwa 2 błędne'}</small></button>
        <button class="lifeline-btn ${ll.double ? 'is-used' : ''} ${gs.doubleActive && gs.doubleActive[me] ? 'is-active' : ''}" ${ll.double || myAns || pending ? 'disabled' : ''} data-game-act="${attr({ type: 'lifeline', kind: 'double' })}"><b>2× punkty</b><small>${ll.double ? (gs.doubleActive[me] ? 'aktywne!' : 'użyte') : 'podwaja zysk'}</small></button>
      </div>
      ${myAns || pending ? `<div class="answered-note"><span>${myAns ? '✓ Twoja odpowiedź jest zapisana.' : '⏳ Wysyłamy odpowiedź…'}</span>${gs.players.length === 2 ? (oppAns ? '<span class="opp-ready">Przeciwnik też już odpowiedział — sprawdzamy!</span>' : '<span class="opp-wait">Czekamy, aż przeciwnik odpowie…</span>') : '<span class="opp-wait">Sprawdzamy odpowiedź…</span>'}</div>` : (gs.players.length === 2 ? `<div class="opp-status ${oppAns ? 'is-ready' : ''}">${oppAns ? '✓ Przeciwnik już odpowiedział' : '⏳ Przeciwnik jeszcze myśli…'}</div>` : '')}
    </div>`;
  }
  function revealPhaseHTML(gs, me) {
    const q = gs.question, letters = ['A', 'B', 'C', 'D'];
    const correctText = q.options[q.correctIdx];
    const rows = gs.players.map((p, i) => {
      const a = gs.answers[i] || {};
      const isMe = i === me;
      const chosenText = a.idx != null ? q.options[a.idx] : null;
      const verdict = a.correct ? '✅ Dobrze!' : a.timedOut ? '⏰ Czas minął' : '❌ Nie tym razem';
      let detail = '';
      if (a.correct) {
        const parts = ['100'];
        if (a.speed) parts.push('+' + a.speed + ' tempo');
        if (a.combo) parts.push('+' + a.combo + ' seria');
        if (a.doubled) parts.push('×2');
        detail = parts.join(' ');
      } else if (chosenText) detail = `Wybrano: ${esc(chosenText)}`;
      else detail = 'Brak odpowiedzi';
      return `<div class="rp-row ${isMe ? 'is-me' : ''} ${a.correct ? 'is-good' : 'is-bad'}" style="--pc:${p.color}">
        <span class="rp-av">${avatarHTML(p.avatar)}</span>
        <div class="rp-info"><b>${esc(p.nick)}${isMe ? ' <small>(Ty)</small>' : ''}</b><small>${verdict} · ${detail}</small></div>
        <span class="rp-gain ${a.correct ? '' : 'is-zero'}">+${a.gain || 0}</span>
      </div>`;
    }).join('');
    return `<div class="game-card reveal-card">
      <div class="reveal-head">
        <span class="q-badge" style="--cc:${q.catColor || '#9b7bff'}">${q.catEmoji || '❓'} ${esc(q.catName)}</span>
        <span class="q-num">Runda ${gs.round + 1} z ${gs.totalRounds}</span>
      </div>
      <div class="reveal-answer"><small>Poprawna odpowiedź</small><b>${letters[q.correctIdx]}. ${esc(correctText)}</b></div>
      <div class="reveal-players">${rows}</div>
      ${q.why ? `<div class="reveal-why"><b>💡 Ciekawostka</b><span>${esc(q.why)}</span></div>` : ''}
      <button class="btn btn-primary next-question-btn" data-game-act="${attr({ type: 'next' })}">
        ${gs.round + 1 >= gs.totalRounds ? 'Zobacz wyniki końcowe' : 'Następne pytanie'}
      </button>
    </div>`;
  }
  function gameHTML() {
    const gs = S.gs;
    if (!gs) return `<div class="waiting-wrap"><div class="waiting-card"><div class="spinner"></div><p>Ładowanie gry…</p></div></div>`;
    const me = S.playerIndex || 0;
    let body = '';
    if (gs.phase === 'choose') body = choosePhaseHTML(gs, me);
    else if (gs.phase === 'question') body = questionPhaseHTML(gs, me);
    else if (gs.phase === 'reveal') body = revealPhaseHTML(gs, me);
    const duel = gs.mode === 'duel';
    return `<div class="game-wrap">
      <div class="game-top">
        <button class="btn btn-sm btn-ghost" data-leave-game>← ${duel ? 'Opuść pojedynek' : 'Zakończ grę'}</button>
        <span class="game-mode-pill">${duel ? '⚔️ Pojedynek online' : '🎯 Tryb solo'}</span>
      </div>
      ${scoreboardHTML(gs, me)}
      ${roundBarHTML(gs)}
      ${body}
    </div>`;
  }

  /* ---------------- widoki: wyniki ---------------- */
  function resultsHTML() {
    const gs = S.gs;
    if (!gs) return '';
    const me = S.playerIndex || 0;
    const solo = gs.players.length === 1;
    const rec = S.lastRecord && S.lastRecord.gameId === gs.gameId ? S.lastRecord : null;
    const sum = QuizGame.recordSummary(gs, me);
    let heroTitle, heroSub, heroEmoji;
    if (solo) {
      heroEmoji = sum.accuracy >= 80 ? '🤯' : sum.accuracy >= 50 ? '🎉' : '😅';
      heroTitle = 'Koniec gry!';
      heroSub = `Twój wynik to ${fmt(sum.score)} pkt. ${sum.accuracy >= 80 ? 'Poziom mistrzowski!' : sum.accuracy >= 50 ? 'Solidna robota — spróbuj pobić rekord.' : 'Następnym razem pójdzie lepiej!'}`;
    } else {
      const won = (gs.winners || []).includes(me);
      const tie = (gs.winners || []).length > 1;
      if (tie) { heroEmoji = '🤝'; heroTitle = 'Remis!'; heroSub = 'Równy poziom i wspólny sukces. Rewanż rozstrzygnie wątpliwości.'; }
      else if (won) { heroEmoji = '🏆'; heroTitle = 'Wygrywasz!'; heroSub = 'Wieczór należy do Ciebie. Przeciwnik na pewno poprosi o rewanż.'; }
      else { const w = gs.players[gs.winners[0]]; heroEmoji = '💪'; heroTitle = `${esc(w.nick)} wygrywa`; heroSub = 'Tym razem przeciwnik był lepszy. Czas na rewanż!'; }
    }
    const sorted = gs.players.map((p, i) => ({ p, i })).sort((a, b) => (gs.scores[b.i] || 0) - (gs.scores[a.i] || 0));
    const cats = Object.keys(sum.cats || {});
    const breakdown = cats.map(cid => { const c = sum.cats[cid]; const meta = QuizGame.catMeta(cid); return `<div class="breakdown-row"><span class="bd-emoji">${meta.emoji}</span><b>${esc(meta.name)}</b><span class="bd-bar"><i style="width:${Math.round((c.correct / Math.max(1, c.total)) * 100)}%;background:${meta.color}"></i></span><small>${c.correct}/${c.total}</small></div>`; }).join('');
    const lvl = levelInfo(S.stats.xp);
    const newAch = (rec && rec.newAch) || [];
    return `<div class="results-wrap">
      <div class="result-hero">
        <div class="result-emoji">${heroEmoji}</div>
        <span class="section-kicker">${solo ? 'Koniec gry solo' : 'Koniec pojedynku'}</span>
        <h1>${heroTitle}</h1>
        <p>${heroSub}</p>
      </div>
      <div class="result-score-row">${sorted.map(({ p, i }) => {
        const isWinner = (gs.winners || []).includes(i);
        const isMe = i === me;
        return `<div class="result-score-card ${isWinner ? 'is-winner' : ''} ${isMe ? 'is-me' : ''}" style="--pc:${p.color}">
          ${isWinner ? '<span class="rsc-crown">👑</span>' : ''}
          <span class="rsc-av">${avatarHTML(p.avatar)}</span>
          <b>${esc(p.nick)}${isMe ? ' <small>(Ty)</small>' : ''}</b>
          <strong>${fmt(gs.scores[i] || 0)}</strong><small>punktów</small>
        </div>`;
      }).join('')}</div>
      <div class="result-grid">
        <div class="result-card">
          <div class="rc-head"><span>📊</span><div><b>Twoje statystyki w tej grze</b><small>${solo ? 'Tryb solo' : 'Pojedynek online'}</small></div></div>
          <div class="result-stats">
            <div class="result-stat"><b>${sum.correct}/${sum.total}</b><span>poprawnych</span></div>
            <div class="result-stat"><b>${sum.accuracy}%</b><span>skuteczności</span></div>
            <div class="result-stat"><b>🔥 ${sum.bestStreak}</b><span>najlepsza seria</span></div>
            <div class="result-stat"><b>+${rec ? rec.xpGain : 0} XP</b><span>zdobyte doświadczenie</span></div>
          </div>
          ${!solo ? `<div class="rating-line">${rec && rec.ratingDelta !== 0 ? `<span>${rec.ratingDelta > 0 ? '📈 +' : '📉 '}${rec.ratingDelta} pkt rankingu</span>` : '<span>🤝 Ranking bez zmian</span>'}<b>${fmt(lvl.xp)} XP · poziom ${lvl.level}</b></div>` : `<div class="rating-line"><span>Postęp: ${lvl.pct}% do poziomu ${lvl.level + 1}</span><b>${fmt(lvl.xp)} XP</b></div>`}
        </div>
        <div class="result-card">
          <div class="rc-head"><span>🗂️</span><div><b>Kategorie w tej grze</b><small>Poprawne odpowiedzi</small></div></div>
          <div class="cat-breakdown">${breakdown || '<div class="empty-mini">Brak danych</div>'}</div>
        </div>
      </div>
      ${newAch.length ? `<div class="new-ach-card"><b>🎉 Nowe osiągnięcia!</b><div class="ach-preview">${newAch.map(a => `<span class="ach-chip is-on">${a.emoji} ${esc(a.name)}</span>`).join('')}</div></div>` : ''}
      <div class="result-actions">
        ${solo ? `<button class="btn btn-primary btn-xl" data-solo-start>🔁 Zagraj jeszcze raz</button>` : `<button class="btn btn-primary btn-xl" data-rematch>🔁 Rewanż</button>`}
        <button class="btn btn-outline btn-xl" data-leave-game>${solo ? 'Wróć do menu' : 'Wróć do lobby'}</button>
      </div>
    </div>`;
  }

  /* ---------------- modale ---------------- */
  function statsModalHTML() {
    const st = S.stats, lvl = levelInfo(st.xp);
    const cats = window.QUIZ_CATEGORIES || [];
    const mastery = cats.map(c => {
      const m = st.categories[c.id] || { correct: 0, total: 0 };
      return { c, m };
    }).sort((a, b) => b.m.total - a.m.total || a.c.name.localeCompare(b.c.name, 'pl'));
    return `<div class="modal-backdrop" data-backdrop><div class="modal stats-modal" role="dialog" aria-modal="true" aria-label="Statystyki">
      <button class="modal-close" data-close-modal aria-label="Zamknij">✕</button>
      <div class="stats-head">
        <div class="stats-av">${avatarHTML(S.profile.avatar)}</div>
        <div><span class="section-kicker">Twój profil</span><h2>${esc(S.profile.nick)}</h2><small>Poziom ${lvl.level} · ${fmt(lvl.xp)} XP · Ranking ${fmt(st.rating || 1000)}</small></div>
      </div>
      <div class="bar stats-level-bar"><i style="width:${lvl.pct}%"></i></div>
      <small class="stats-level-note">${lvl.pct}% do poziomu ${lvl.level + 1} (jeszcze ${fmt(lvl.toNext)} XP)</small>
      <div class="stat-grid stats-grid">
        <div class="stat-tile"><span>🎮</span><b>${fmt(st.games)}</b><small>gier łącznie</small></div>
        <div class="stat-tile"><span>⚔️</span><b>${fmt(st.duel)}</b><small>pojedynków</small></div>
        <div class="stat-tile"><span>🏆</span><b>${fmt(st.wins)}</b><small>wygranych</small></div>
        <div class="stat-tile"><span>🤝</span><b>${fmt(st.draws)}</b><small>remisów</small></div>
        <div class="stat-tile"><span>💔</span><b>${fmt(st.losses)}</b><small>porażek</small></div>
        <div class="stat-tile"><span>🎯</span><b>${accuracy()}%</b><small>skuteczność</small></div>
        <div class="stat-tile"><span>✅</span><b>${fmt(st.correct)}</b><small>poprawnych</small></div>
        <div class="stat-tile"><span>🏅</span><b>${fmt(st.bestScore)}</b><small>rekord punktów</small></div>
        <div class="stat-tile"><span>🔥</span><b>${fmt(st.bestStreak)}</b><small>najlepsza seria</small></div>
        <div class="stat-tile"><span>📅</span><b>${fmt(st.dayStreak || 0)}</b><small>dni z rzędu</small></div>
      </div>
      <h3 class="stats-section-title">Opanowanie kategorii</h3>
      <div class="mastery-list">${mastery.map(({ c, m }) => `<div class="mastery-row ${m.total ? '' : 'is-empty'}"><span class="mr-emoji">${c.emoji}</span><b>${esc(c.name)}</b><span class="bar"><i style="width:${m.total ? Math.round((m.correct / m.total) * 100) : 0}%;background:${c.color}"></i></span><small>${m.total ? `${m.correct}/${m.total}` : '—'}</small></div>`).join('')}</div>
      <h3 class="stats-section-title">Osiągnięcia (${Object.keys(st.achievements || {}).length}/${ACHIEVEMENTS.length})</h3>
      <div class="ach-grid">${ACHIEVEMENTS.map(a => `<div class="ach-card ${st.achievements[a.id] ? 'is-on' : ''}"><span>${a.emoji}</span><div><b>${esc(a.name)}</b><small>${esc(a.desc)}</small></div></div>`).join('')}</div>
      <h3 class="stats-section-title">Historia gier</h3>
      <div class="history-list">${(st.history || []).length ? st.history.map(e => {
        const d = new Date(e.ts);
        const date = d.toLocaleString('pl-PL', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
        let tag = '🎯 Solo', cls = '';
        if (e.mode === 'duel') { tag = e.won ? '🏆 Wygrana' : e.draw ? '🤝 Remis' : '💔 Porażka'; cls = e.won ? 'is-win' : e.draw ? 'is-draw' : 'is-loss'; }
        return `<div class="history-row ${cls}"><span class="hr-tag">${tag}</span><div class="hr-info"><b>${esc(e.opponent ? 'Pojedynek z ' + e.opponent : 'Gra solo')}</b><small>${date} · ${e.correct}/${e.total} poprawnych · seria ${e.bestStreak || 0}</small></div><strong>${fmt(e.score)} pkt</strong></div>`;
      }).join('') : '<div class="empty-mini">Brak rozegranych gier. Czas to zmienić!</div>'}</div>
      <div class="stats-actions">
        <button class="btn btn-outline btn-md" data-open-profile>✏️ Edytuj profil</button>
        <button class="btn btn-ghost btn-md" data-reset-stats>🗑️ Resetuj statystyki</button>
        <button class="btn btn-primary btn-md" data-close-modal>Zamknij</button>
      </div>
    </div></div>`;
  }
  function profileModalHTML() {
    const p = S.profile;
    const nick = S.modalNick != null ? S.modalNick : p.nick;
    const avatar = S.modalAvatar || p.avatar;
    return `<div class="modal-backdrop" data-backdrop><div class="modal profile-modal" role="dialog" aria-modal="true" aria-label="Edytuj profil">
      <button class="modal-close" data-close-modal aria-label="Zamknij">✕</button>
      <span class="section-kicker">Twój profil</span><h2>Zmień nick i awatar</h2>
      <label class="field-label" for="profile-nick">Nick</label>
      <input id="profile-nick" class="gate-input" type="text" maxlength="16" value="${esc(nick)}" data-profile-nick autocomplete="off" spellcheck="false">
      <div class="field-label">Awatar</div>
      <div class="avatar-grid">${AVATARS.map(a => `<button class="avatar-pick ${a === avatar ? 'is-active' : ''}" data-profile-avatar="${a}">${a}</button>`).join('')}</div>
      <label class="avatar-upload">📷 Wybierz zdjęcie z urządzenia<input type="file" accept="image/png,image/jpeg,image/webp" data-profile-avatar-file></label>
      ${validAvatar(avatar) && !AVATARS.includes(avatar) ? `<button class="btn btn-ghost btn-sm" data-profile-avatar-reset>Przywróć emoji</button>` : ''}
      ${S.modalError ? `<div class="modal-error">${esc(S.modalError)}</div>` : ''}
      <button class="btn btn-primary btn-xl btn-block" data-profile-save>Zapisz zmiany</button>
    </div></div>`;
  }
  function confirmModalHTML() {
    const c = S.modal.confirm;
    return `<div class="modal-backdrop" data-backdrop><div class="modal confirm-modal" role="dialog" aria-modal="true">
      <div class="confirm-emoji">${c.emoji || '🤔'}</div><h2>${esc(c.title)}</h2><p>${esc(c.text)}</p>
      <div class="confirm-actions"><button class="btn btn-ghost btn-lg" data-close-modal>${esc(c.cancel || 'Zostań')}</button><button class="btn btn-danger btn-lg" data-confirm-yes>${esc(c.ok || 'Tak')}</button></div>
    </div></div>`;
  }
  function renderModal() {
    const root = document.getElementById('modal-root'); if (!root) return;
    if (!S.modal) { root.innerHTML = ''; document.body.classList.remove('has-modal'); return; }
    document.body.classList.add('has-modal');
    if (S.modal.type === 'stats') root.innerHTML = statsModalHTML();
    else if (S.modal.type === 'profile') root.innerHTML = profileModalHTML();
    else if (S.modal.type === 'confirm') root.innerHTML = confirmModalHTML();
    else root.innerHTML = '';
  }
  function closeModal() { S.modal = null; S.modalError = ''; renderModal(); }
  function openStats() { S.modal = { type: 'stats' }; S.modalError = ''; renderModal(); }
  function openProfile() { S.modal = { type: 'profile' }; S.modalError = ''; renderModal(); }
  function openConfirm(emoji, title, text, okLabel, cancelLabel, onYes) {
    S.modal = { type: 'confirm', confirm: { emoji, title, text, ok: okLabel, cancel: cancelLabel, onYes } };
    renderModal();
  }

  /* ---------------- powiadomienia o zaproszeniu ---------------- */
  function renderInvites() {
    const root = document.getElementById('invite-root'); if (!root) return;
    if (!S.profile || S.screen === 'onboarding') { root.innerHTML = ''; return; }
    if (S.outgoing) {
      const o = S.outgoing;
      root.innerHTML = `<div class="invite-layer">
        <div class="invite-card outgoing-card">
          <div class="ic-emoji">⏳</div>
          <div class="ic-info"><b>Zaproszenie wysłane do ${esc(o.targetNick)}</b><small>Czekamy na akceptację — zaproszenie wygaśnie za chwilę.</small></div>
          <button class="btn btn-sm btn-ghost" data-cancel-invite>Anuluj</button>
        </div>
      </div>`;
      return;
    }
    if (S.invites.length) {
      const inv = S.invites[0];
      root.innerHTML = `<div class="invite-layer">
        <div class="invite-card incoming-card" role="alertdialog" aria-label="Zaproszenie do pojedynku">
          <div class="ic-emoji">🔔</div>
          <div class="ic-info">
            <span class="section-kicker">Nowe zaproszenie!</span>
            <b><span class="ic-av">${avatarHTML(inv.from.avatar)}</span> ${esc(inv.from.nick)} zaprasza Cię do quizowego pojedynku</b>
            <small>Po akceptacji połączycie się i zaczniecie wybierać kategorie na zmianę.${S.invites.length > 1 ? ` (+${S.invites.length - 1} więcej)` : ''}</small>
          </div>
          <div class="ic-actions">
            <button class="btn btn-primary btn-md" data-accept-invite>Przyjmuję ⚔️</button>
            <button class="btn btn-ghost btn-md" data-decline-invite>Odrzucam</button>
          </div>
        </div>
      </div>`;
      return;
    }
    root.innerHTML = '';
  }

  /* ---------------- render główny ---------------- */
  function renderApp() {
    renderTopbar();
    const a = document.getElementById('app'); if (!a) return;
    if (!S.profile || S.screen === 'onboarding') {
      a.innerHTML = onboardingHTML();
    } else if (S.screen === 'home') {
      a.innerHTML = homeHTML();
    } else if (S.screen === 'duel-wait') {
      a.innerHTML = waitHTML();
    } else if (S.screen === 'game') {
      a.innerHTML = gameHTML();
      const gs = S.gs;
      if (gs && gs.phase === 'question' && gs.question) {
        if (!S.qView || S.qView.nonce !== gs.qNonce) {
          S.qView = { nonce: gs.qNonce, shownAt: performance.now(), duration: gs.qDuration || 18 };
        }
      } else {
        S.qView = null;
      }
    } else if (S.screen === 'results') {
      a.innerHTML = resultsHTML();
      S.qView = null;
    }
    document.body.dataset.screen = S.screen;
    renderInvites();
    if (S.screen !== 'game') window.scrollTo(0, 0);
  }

  function updateGameUI() {
    if (S.screen !== 'game' || !S.gs || S.gs.phase !== 'question' || !S.qView) return;
    const elapsed = (performance.now() - S.qView.shownAt) / 1000;
    const total = S.qView.duration || 18;
    const left = Math.max(0, total - elapsed);
    const fill = document.querySelector('.js-q-timer-fill');
    const num = document.querySelector('.js-q-timer-num');
    if (fill) {
      fill.style.width = Math.max(0, Math.min(100, (left / total) * 100)) + '%';
      fill.classList.toggle('is-low', left <= 5);
    }
    if (num) num.textContent = Math.ceil(left);
  }

  loadLocal();
  if (!S.profile) { S.screen = 'onboarding'; S.gateAvatar = U.pick(AVATARS); } else { S.screen = 'home'; }

  Object.assign(window, {
    AppCore: {
      S, ACHIEVEMENTS, PROF_KEY, STATS_KEY,
      $, $$, loadLocal, saveProfile, saveStats, saveMuted, levelInfo, accuracy, recordIfNeeded, playSound, vibrate, confettiBurst, toast,
      onboardingHTML, topbarHTML, renderTopbar, homeHTML, waitHTML, gameHTML, resultsHTML, statsModalHTML, profileModalHTML, confirmModalHTML,
      renderModal, closeModal, openStats, openProfile, openConfirm, renderInvites, renderApp, updateGameUI
    }
  });
})();
