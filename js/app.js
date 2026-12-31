/* Impresownia – aplikacja: stan, ekrany, modale, multiplayer */
(function () {
  const { esc, attr, fmt, shuffle, clamp } = U;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const app = () => document.getElementById('app');
  const modalRoot = () => document.getElementById('modal-root');
  const PEER_PREFIX = 'impresownia-pl-v1-';
  const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const CATEGORIES = [
    { id: 'all', label: 'Wszystkie gry', emoji: '✨' },
    { id: 'quizy', label: 'Quizy', emoji: '🧠' },
    { id: 'zrecznosc', label: 'Zręczność', emoji: '🕹️' },
    { id: 'towarzyskie', label: 'Towarzyskie', emoji: '🥂' },
    { id: 'kreatywne', label: 'Kreatywne', emoji: '🎭' }
  ];

  const S = {
    screen: 'home', party: null, gameId: null, gs: null, results: null,
    filter: 'all', modal: null, setup: null, join: null,
    room: null, guest: null, pendingRoom: null,
    ui: {}, timers: {}, loops: {}, muted: false, domStart: 0, guestDomStart: 0, stats: { games: 0 } , lastGuestKey: null, modalError: ''
  };
  window.__S = S;

  /* ---------------- localStorage ---------------- */
  try {
    S.muted = localStorage.getItem('impresownia_muted') === '1';
    const saved = JSON.parse(localStorage.getItem('impresownia_stats_v1') || '{}');
    S.stats = { games: saved.games || 0 };
  } catch (e) { /* ignore */ }
  function saveStats() { try { localStorage.setItem('impresownia_stats_v1', JSON.stringify(S.stats)); } catch (e) {} }

  /* ---------------- dźwięki ---------------- */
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
  function noise(dur, when, vol) {
    const ac = audio(); if (!ac) return;
    const t0 = ac.currentTime + (when || 0), len = Math.floor(ac.sampleRate * dur);
    const buf = ac.createBuffer(1, len, ac.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.setValueAtTime(900, t0); f.frequency.exponentialRampToValueAtTime(120, t0 + dur);
    g.gain.value = vol || 0.25; src.buffer = buf; src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t0);
  }
  function playSound(name) {
    if (S.muted) return;
    switch (name) {
      case 'ui': tone(520, 0.05, 'triangle', 0, 0.035, 700); break;
      case 'pop': tone(420, 0.09, 'sine', 0, 0.08, 760); break;
      case 'tick': tone(700, 0.035, 'square', 0, 0.025); break;
      case 'beep': tone(440, 0.14, 'square', 0, 0.05); break;
      case 'go': tone(880, 0.28, 'square', 0, 0.06); break;
      case 'correct': tone(523, 0.12, 'triangle', 0, 0.08); tone(659, 0.12, 'triangle', 0.1, 0.08); tone(784, 0.22, 'triangle', 0.2, 0.09); break;
      case 'wrong': tone(240, 0.16, 'sawtooth', 0, 0.055, 150); tone(180, 0.2, 'sawtooth', 0.14, 0.05, 110); break;
      case 'goal': noise(0.25, 0, 0.12); tone(523, 0.12, 'triangle', 0.05, 0.08); tone(784, 0.12, 'triangle', 0.16, 0.08); tone(1047, 0.3, 'triangle', 0.27, 0.1); break;
      case 'win': tone(523, 0.15, 'triangle', 0, 0.09); tone(659, 0.15, 'triangle', 0.13, 0.09); tone(784, 0.15, 'triangle', 0.26, 0.09); tone(1047, 0.45, 'triangle', 0.39, 0.11); break;
      case 'boom': noise(0.6, 0, 0.4); tone(90, 0.5, 'sawtooth', 0, 0.12, 40); break;
      case 'spin': for (let i = 0; i < 9; i++) tone(300 + i * 45 + Math.random() * 30, 0.05, 'triangle', i * 0.07, 0.035); tone(1000, 0.3, 'triangle', 0.75, 0.07); break;
      case 'buzzer': tone(190, 0.5, 'square', 0, 0.055); tone(150, 0.5, 'square', 0.05, 0.045); break;
      case 'whistle': tone(1800, 0.12, 'sine', 0, 0.07, 2100); tone(1900, 0.22, 'sine', 0.14, 0.07, 1700); break;
    }
  }
  function vibrate(p) { try { if (navigator.vibrate && !S.muted) navigator.vibrate(p); } catch (e) {} }

  /* ---------------- konfetti ---------------- */
  let confettiRun = 0;
  function confettiBurst(duration = 2600) {
    const canvas = document.getElementById('confetti'); if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth, h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ['#ff4f8b', '#2fe3c3', '#ffd84d', '#9b7bff', '#ff7a3d', '#b8ff5a', '#fff7e8'];
    const parts = [];
    for (let i = 0; i < 150; i++) parts.push({ x: Math.random() * w, y: -30 - Math.random() * h * 0.5, vx: (Math.random() - 0.5) * 160, vy: 120 + Math.random() * 260, size: 5 + Math.random() * 8, color: colors[i % colors.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 12, shape: Math.random() < 0.35 ? 'circle' : 'rect', sway: Math.random() * 6 });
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

  /* ---------------- toast ---------------- */
  let toastTimer = null;
  function toast(msg) {
    const root = document.getElementById('toast-root'); if (!root) return;
    root.innerHTML = `<div class="toast">${esc(msg)}</div>`;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { root.innerHTML = ''; }, 2800);
  }

  /* ---------------- gracze / drużyny ---------------- */
  function makeParty(count, names, avatars, mode) {
    const players = [];
    for (let i = 0; i < count; i++) {
      const nm = (names && names[i] ? String(names[i]).trim().slice(0, 16) : '') || `Gracz ${i + 1}`;
      players.push({ id: 'p' + i, name: nm, avatar: (avatars && avatars[i]) || AVATARS[i], color: PLAYER_COLORS[i], soft: PLAYER_SOFT[i], connected: true });
    }
    return { mode: mode || 'single', code: null, players, scores: new Array(count).fill(0), hostName: players[0].name };
  }
  function publicParty(me) {
    const p = S.party;
    return { mode: 'room', code: S.room ? S.room.code : (p.code || ''), hostName: p.players[0].name, players: p.players.map(q => ({ id: q.id, name: q.name, avatar: q.avatar, color: q.color, soft: q.soft, connected: q.connected !== false })), myIndex: me };
  }

  /* ---------------- okładki gier (CSS art) ---------------- */
  function artHTML(id) {
    const a = {
      quiz: `<span class="art-q aq1">?</span><span class="art-q aq2">A</span><span class="art-q aq3">B</span><span class="art-q aq4">C</span><span class="art-main">🧠</span>`,
      race: `<span class="art-stripe"></span><span class="art-car ac1">🏎️</span><span class="art-car ac2">🚙</span><span class="art-flag">🏁</span>`,
      truth: `<span class="art-tcard t1"><small>PRAWDA</small>🤫</span><span class="art-tcard t2"><small>ŚMIAŁOŚĆ</small>🔥</span>`,
      never: `<span class="art-bubble">Nigdy przenigdy…</span><span class="art-main">🙈</span>`,
      penalty: `<span class="art-goal"><i></i></span><span class="art-ball">⚽</span>`,
      spy: `<span class="art-stamp">TOP SECRET</span><span class="art-spy">🕵️</span><span class="art-lens"></span>`,
      potato: `<span class="art-bomb">💣</span><span class="art-spark">✨</span><span class="art-fuse"></span>`,
      emoji: `<span class="ae ae1">🦁</span><span class="ae ae2">👑</span><span class="ae ae3">🚢</span><span class="ae ae4">🧊</span>`,
      percent: `<span class="art-pct">%</span><span class="art-bars"><i></i><i></i><i></i><i></i></span>`,
      most: `<span class="art-av aa1">🦊</span><span class="art-av aa2">🐸</span><span class="art-av aa3">🐙</span><span class="art-crown">👑</span>`,
      wheel: `<span class="art-wheel"><i></i></span><span class="art-pointer">▼</span>`,
      charades: `<span class="art-phone"><small>CZOŁO</small><b>PARAPET</b></span><span class="art-timer">60s</span>`
    };
    return `<div class="g-art art-${id}">${a[id] || ''}</div>`;
  }

  /* ---------------- HOME ---------------- */
  function heroArtHTML() {
    return `<div class="hero-art" aria-hidden="true">
      <div class="ha-glow"></div>
      <div class="ha-doodle hd1">🎉</div><div class="ha-doodle hd2">✨</div><div class="ha-doodle hd3">🪩</div>
      <div class="phone-mock">
        <div class="phone-notch"></div>
        <div class="pm-screen">
          <div class="pm-top"><span class="pm-room"><i></i> POKÓJ KOTY</span><span class="pm-count">2/3</span></div>
          <div class="pm-title">Kto najbardziej?</div>
          <div class="pm-sub">Runda 3 z 8 · zostało 12 s</div>
          <div class="pm-card"><span class="pm-q">Kto najczęściej spóźnia się na imprezę, choć mieszka najbliżej?</span>
            <div class="pm-opts"><span><b>🦊</b> Ania</span><span><b>🐸</b> Bartek</span><span><b>🐙</b> Celina</span></div>
          </div>
          <div class="pm-bar"><i></i></div>
          <div class="pm-footer">Twój głos jest zapisany ✓</div>
        </div>
      </div>
      <div class="float-card fc1"><span class="fc-emoji">🏁</span><div><b>Wyścig po złote koło</b><small>Ania prowadzi o 4 metry!</small></div></div>
      <div class="float-card fc2"><span class="fc-emoji">🕵️</span><div><b>Szpieg wśród imprezowiczów</b><small>Ktoś tu blefuje…</small></div></div>
      <div class="ha-sticker hs1">BEZ INSTALACJI</div>
      <div class="ha-sticker hs2">2–3 TELEFONY</div>
      <div class="ha-sticker hs3">100% PO POLSKU</div>
    </div>`;
  }
  function roomBannerHTML() {
    if (!S.room || !S.party) return '';
    const r = S.room, g = Games[S.gameId] || null;
    const guests = S.party.players.length - 1;
    return `<div class="room-banner">
      <div class="rb-left"><span class="rb-dot"></span><div><b>Pokój ${esc(r.code)} jest otwarty</b><span>${esc(S.party.players[0].name)} + ${guests} ${guests === 1 ? 'gość' : 'gości'} czekają na kolejną grę. Wybierz coś z biblioteki!</span></div></div>
      <div class="rb-actions"><button class="btn btn-sm btn-light" data-room-invite>Pokaż kod i QR</button><button class="btn btn-sm btn-ghost-light" data-room-close>Zamknij pokój</button></div>
    </div>`;
  }
  function homeHTML() {
    const gamesCount = S.stats.games;
    return `<div class="home">
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-dot"></span> 12 gier · 2–3 telefony · zero nudy</div>
          <h1>Impreza wchodzi<br>na <span class="hl hl-y">wyższy</span><br><span class="hl hl-p">poziom.</span></h1>
          <p class="hero-lead">Quizy, wyścigi, szpieg i odważne wyzwania – wszystko w jednej aplikacji. Zagrajcie na jednym telefonie albo połączcie własne i sprawdźcie, kto dziś rządzi na parkiecie.</p>
          <div class="hero-cta">
            <button class="btn btn-primary btn-lg" data-scroll-games>Wybierz grę <span>↓</span></button>
            <button class="btn btn-outline btn-lg" data-open-join>Dołącz kodem 📲</button>
          </div>
          <div class="hero-proof">
            <div class="proof-avs"><span>🦊</span><span>🐸</span><span>🐙</span><span>🦄</span></div>
            <div><b>12 gier na każdy nastrój</b><span>${gamesCount ? `Rozegrane gry: ${fmt(gamesCount)} · ` : ''}Bez rejestracji, bez instalacji, bez litości.</span></div>
          </div>
        </div>
        ${heroArtHTML()}
      </section>

      <div class="ticker" aria-hidden="true"><div class="ticker-track">${Array(2).fill('<span>QUIZ IMPREZOWY</span><i>✦</i><span>WYŚCIG PO ZŁOTE KOŁO</span><i>✦</i><span>PRAWDA CZY ŚMIAŁOŚĆ</span><i>✦</i><span>SZPIEG</span><i>✦</i><span>GORĄCY ZIEMNIAK</span><i>✦</i><span>FILM W EMOJI</span><i>✦</i><span>KOŁO WYZWAŃ</span><i>✦</i><span>CZÓŁKO</span><i>✦</i>').join('')}</div></div>

      ${roomBannerHTML()}

      <section class="modes">
        <div class="section-head"><span class="section-kicker">01 · Wybierz tryb</span><h2>Jak chcecie zagrać?</h2></div>
        <div class="mode-grid">
          <button class="mode-card mc-single" data-mode="single"><div class="mc-icon">📱</div><div class="mc-body"><h3>Jeden telefon</h3><p>Podajecie sobie telefon albo kładziecie go na stole. Idealne w taksówce, pociągu i na kanapie.</p><span class="mc-link">Podaj dalej <b>→</b></span></div><div class="mc-tag">2–3 osoby</div></button>
          <button class="mode-card mc-room" data-mode="room"><div class="mc-icon">📡</div><div class="mc-body"><h3>Osobne telefony</h3><p>Każdy ma swój ekran i swoje przyciski. Jeden zakłada pokój, reszta skanuje kod QR i jedziemy.</p><span class="mc-link">Połącz telefony <b>→</b></span></div><div class="mc-tag">2–3 telefony</div></button>
          <button class="mode-card mc-random" data-mode="random"><div class="mc-icon">🎲</div><div class="mc-body"><h3>Zaskocz mnie</h3><p>Nie możecie się zdecydować? Losujemy grę, a Ty tylko wpisujesz imiona. Przeznaczenie zadziała za Ciebie.</p><span class="mc-link">Losuj grę <b>→</b></span></div><div class="mc-tag">1 klik</div></button>
        </div>
      </section>

      <section class="library" id="biblioteka">
        <div class="section-head section-head-row"><div><span class="section-kicker">02 · Biblioteka gier</span><h2>Wybierz swoją broń</h2></div><p class="section-note">Każda gra ma pełną treść, zasady i punkty. Kliknij kafelek, ustaw skład i zaczynamy.</p></div>
        <div id="library-area">${libraryHTML()}</div>
      </section>

      <section class="how">
        <div class="section-head"><span class="section-kicker">03 · Zasady fair play</span><h2>Trzy kroki do dobrej imprezy</h2></div>
        <div class="how-grid">
          <div class="how-card"><span class="how-num">1</span><div class="how-emoji">🎯</div><h3>Wybierzcie grę</h3><p>Od szybkiego quizu po wyścig na palce. Wszystko po polsku, z zasadami wyjaśnionymi w 30 sekund.</p></div>
          <div class="how-card"><span class="how-num">2</span><div class="how-emoji">📲</div><h3>Ustawcie skład</h3><p>Jeden telefon krąży wśród graczy. Przy osobnych telefonach gospodarz tworzy pokój, a reszta dołącza kodem.</p></div>
          <div class="how-card"><span class="how-num">3</span><div class="how-emoji">🏆</div><h3>Zbierajcie punkty</h3><p>Każda gra wyłania zwycięzcę. Punkty za miejsca sumują się w klasyfikacji wieczoru – warto grać do końca.</p></div>
        </div>
      </section>

      <footer class="site-foot">
        <div class="foot-brand"><span class="logo-mark sm"><span>🪩</span></span><div><b>IMPRESOWNIA</b><span>Impreza w kieszeni. Twoja ekipa, Twoje zasady, nasze pomysły.</span></div></div>
        <div class="foot-right">12 gier · 100% po polsku · 0 nudy${gamesCount ? ` · ${fmt(gamesCount)} rozegranych gier` : ''}</div>
      </footer>
    </div>`;
  }
  function libraryHTML() {
    const list = GAMES.filter(g => S.filter === 'all' || g.category === S.filter);
    return `<div class="filters" role="tablist">${CATEGORIES.map(c => `<button class="filter-chip ${S.filter === c.id ? 'is-active' : ''}" data-filter="${c.id}"><span>${c.emoji}</span>${c.label}<i>${c.id === 'all' ? GAMES.length : GAMES.filter(g => g.category === c.id).length}</i></button>`).join('')}</div>
    <div class="game-grid">${list.map((g, i) => `<button class="game-card gc-${g.id} reveal-in" style="--gc:${g.color};animation-delay:${i * 35}ms" data-open-setup="${g.id}">
      ${artHTML(g.id)}
      <div class="gc-body">
        <div class="gc-top"><span class="gc-cat">${g.catLabel}</span>${g.minPlayers === 3 ? '<span class="gc-badge">tylko 3 osoby</span>' : '<span class="gc-badge">2–3 osoby</span>'}</div>
        <h3>${esc(g.title)}</h3>
        <p>${esc(g.tagline)}</p>
        <div class="gc-foot"><span>⏱ ${esc(g.time)}</span><span>${esc(g.meta)}</span><span class="gc-play">Zagraj <b>→</b></span></div>
      </div>
    </button>`).join('')}</div>`;
  }

  /* ---------------- MODALE ---------------- */
  function gameArtSmall(id) { return `<div class="modal-art">${artHTML(id)}</div>`; }
  function setupModalHTML() {
    const st = S.setup || {};
    const roomPick = !!(S.modal && S.modal.roomPick);
    const gameId = (S.modal && S.modal.gameId) || st.gameId;
    const g = GAMES.find(x => x.id === gameId);
    const need = g.minPlayers || 2;
    const players = roomPick && S.party ? S.party.players : null;
    const enough = roomPick ? players.length >= need : true;
    const modeLabels = { single: '📱 Jeden telefon', room: '📡 Osobne telefony' };
    return `<div class="modal-backdrop" data-backdrop>
      <div class="modal setup-modal" role="dialog" aria-modal="true">
        <button class="modal-close" data-close-modal aria-label="Zamknij">✕</button>
        <div class="setup-top">
          ${gameArtSmall(g.id)}
          <div class="setup-info">
            <div class="setup-badges"><span class="pill" style="background:${g.color};color:#1b1326">${g.catLabel}</span><span class="pill pill-dark">${esc(g.meta)}</span><span class="pill pill-dark">⏱ ${esc(g.time)}</span></div>
            <h2>${esc(g.title)}</h2>
            <p>${esc(g.desc)}</p>
          </div>
        </div>
        <div class="setup-rules"><b>Zasady w skrócie</b><ul>${g.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
        ${roomPick ? `<div class="roompick-box"><b>Gracie w pokoju ${esc(S.room ? S.room.code : '')}</b><div class="roompick-players">${players.map(p => `<span class="rp-player" style="--pc:${p.color};--ps:${p.soft}"><i>${esc(p.avatar)}</i>${esc(p.name)}</span>`).join('')}</div>${enough ? `<span class="roompick-ok">✓ Skład gotowy – możecie zaczynać!</span>` : `<span class="roompick-warn">Ta gra wymaga ${need} graczy. W pokoju jest Was ${players.length}. Poczekaj, aż ktoś dołączy (kod ${esc(S.room ? S.room.code : '')}).</span>`}</div>` : `
        <div class="setup-form">
          ${st.mode === 'room' ? '' : `<div class="setup-field"><label>Ilu graczy?</label><div class="seg-control">${[2, 3].map(n => `<button class="seg-btn ${st.count === n ? 'is-active' : ''}" ${n < g.minPlayers ? 'disabled title="Ta gra wymaga 3 graczy"' : ''} data-count="${n}">${n} ${n === 2 ? 'graczy' : 'graczy'}${n < g.minPlayers ? ' 🔒' : ''}</button>`).join('')}</div></div>`}
          <div class="setup-field"><label>${st.mode === 'room' ? 'Kto jest gospodarzem?' : 'Kto gra?'}</label><div class="player-inputs ${st.mode !== 'room' && st.count === 3 ? 'three' : 'two'}">${Array.from({ length: st.mode === 'room' ? 1 : st.count }, (_, i) => `<div class="pi-row" style="--pc:${PLAYER_COLORS[i]};--ps:${PLAYER_SOFT[i]}"><button class="pi-avatar" data-cycle-avatar="${i}" title="Zmień awatar" aria-label="Zmień awatar gracza ${i + 1}">${esc(st.avatars[i])}</button><input type="text" maxlength="16" value="${esc(st.names[i] || '')}" placeholder="Gracz ${i + 1}" data-setup-name="${i}" autocomplete="off" aria-label="Imię gracza ${i + 1}"><span class="pi-color">${st.mode === 'room' ? 'gospodarz · telefon 1' : i === 0 ? 'gospodarz' : 'gracz ' + (i + 1)}</span></div>`).join('')}</div>${st.mode === 'room' ? `<p class="field-hint">Pozostali gracze (2 lub 3 osoby w sumie) dołączą do pokoju kodem lub kodem QR na swoich telefonach.</p>` : ''}</div>
          <div class="setup-field"><label>Jak gracie?</label><div class="seg-control seg-mode"><button class="seg-btn ${st.mode === 'single' ? 'is-active' : ''}" data-setup-mode="single">📱 Jeden telefon</button><button class="seg-btn ${st.mode === 'room' ? 'is-active' : ''}" data-setup-mode="room">📡 Osobne telefony</button></div><p class="field-hint">${st.mode === 'single' ? 'Telefon krąży między graczami (albo leży na stole). Wszystko dzieje się na tym ekranie.' : `Ty zakładasz pokój i grasz jako gospodarz. Pozostali dołączają kodem lub kodem QR na swoich telefonach.${st.count === 3 ? ' W pokoju może być maksymalnie 3 graczy.' : ''}`}</p></div>
        </div>`}
        ${S.modalError ? `<div class="modal-error">${esc(S.modalError)}</div>` : ''}
        <div class="setup-actions">
          <button class="btn btn-ghost btn-lg" data-close-modal>Wróć</button>
          ${roomPick ? `<button class="btn btn-primary btn-xl" data-setup-start ${enough ? '' : 'disabled'}>Rozpocznij grę ▶</button>` : `<button class="btn btn-primary btn-xl" data-setup-start>${st.mode === 'single' ? 'Start gry ▶' : 'Utwórz pokój i zaproś →'}</button>`}
        </div>
      </div>
    </div>`;
  }
  function joinModalHTML() {
    const j = S.join;
    return `<div class="modal-backdrop" data-backdrop><div class="modal join-modal" role="dialog" aria-modal="true">
      <button class="modal-close" data-close-modal aria-label="Zamknij">✕</button>
      <div class="join-art"><span class="join-phone">📲</span><span class="join-arrow">←</span><span class="join-phone dim">📱</span></div>
      <span class="section-kicker">Dołącz do imprezy</span>
      <h2>Masz kod od gospodarza?</h2>
      <p class="modal-lead">Wpisz 4-literowy kod pokoju i wybierz swoją ksywę. Za chwilę pojawisz się na liście graczy.</p>
      <div class="setup-field"><label>Kod pokoju</label><input class="code-input" type="text" maxlength="4" value="${esc(j.code || '')}" placeholder="KOTY" data-join-code autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="latin"></div>
      <div class="setup-field"><label>Twoje imię i awatar</label><div class="pi-row" style="--pc:${PLAYER_COLORS[0]};--ps:${PLAYER_SOFT[0]}"><button class="pi-avatar" data-cycle-avatar="join" title="Zmień awatar">${esc(j.avatar)}</button><input type="text" maxlength="16" value="${esc(j.name || '')}" placeholder="Twój nick" data-join-name autocomplete="off"></div></div>
      ${S.modalError ? `<div class="modal-error">${esc(S.modalError)}</div>` : ''}
      <button class="btn btn-primary btn-xl btn-block" data-join-submit>Dołącz do pokoju →</button>
      <p class="join-tip">Nie masz kodu? Poproś gospodarza, żeby otworzył pokój przy wybranej grze i pokazał Ci kod QR.</p>
    </div></div>`;
  }
  function howModalHTML() {
    return `<div class="modal-backdrop" data-backdrop><div class="modal how-modal" role="dialog" aria-modal="true">
      <button class="modal-close" data-close-modal aria-label="Zamknij">✕</button>
      <span class="section-kicker">Tryb na kilka telefonów</span>
      <h2>Jak połączyć telefony?</h2>
      <div class="how-steps">
        <div class="how-step"><span>1</span><div><b>Gospodarz zakłada pokój</b><p>Wybierz grę, włącz „Osobne telefony” i podaj imiona. Aplikacja wygeneruje 4-literowy kod oraz kod QR.</p></div></div>
        <div class="how-step"><span>2</span><div><b>Reszta dołącza</b><p>Każdy skanuje kod QR albo wchodzi w „Dołącz kodem” i wpisuje kod. Maksymalnie 3 graczy w pokoju.</p></div></div>
        <div class="how-step"><span>3</span><div><b>Każdy gra na swoim ekranie</b><p>Pytania, przyciski GAZ i tajne karty trafiają prosto na Wasze telefony. Ekran gospodarza prowadzi grę i pokazuje wyniki.</p></div></div>
      </div>
      <div class="how-note">💡 Telefony łączą się przez internet (bezpieczne połączenie peer-to-peer). Najlepiej działają w tej samej sieci Wi-Fi. Jeśli chcesz zagrać bez internetu, wybierz tryb „Jeden telefon”.</div>
      <button class="btn btn-primary btn-lg btn-block" data-close-modal data-scroll-games>Rozumiem, wybieram grę →</button>
    </div></div>`;
  }
  function confirmModalHTML() {
    const c = S.modal.confirm;
    return `<div class="modal-backdrop" data-backdrop><div class="modal confirm-modal" role="dialog" aria-modal="true">
      <div class="confirm-emoji">${c.emoji || '🤔'}</div><h2>${esc(c.title)}</h2><p>${esc(c.text)}</p>
      <div class="confirm-actions"><button class="btn btn-ghost btn-lg" data-close-modal>${esc(c.cancel || 'Zostań')}</button><button class="btn btn-danger btn-lg" data-confirm-yes>${esc(c.ok || 'Tak, wyjdź')}</button></div>
    </div></div>`;
  }
  function renderModal() {
    const root = modalRoot(); if (!root) return;
    if (!S.modal) { root.innerHTML = ''; document.body.classList.remove('has-modal'); return; }
    document.body.classList.add('has-modal');
    if (S.modal.type === 'setup') root.innerHTML = setupModalHTML();
    else if (S.modal.type === 'join') root.innerHTML = joinModalHTML();
    else if (S.modal.type === 'how') root.innerHTML = howModalHTML();
    else if (S.modal.type === 'confirm') root.innerHTML = confirmModalHTML();
  }
  function openSetup(id) {
    const g = GAMES.find(x => x.id === id); if (!g) return;
    S.modalError = '';
    if (S.room && S.party && S.screen === 'home') {
      S.modal = { type: 'setup', gameId: id, roomPick: true };
    } else {
      const count = g.minPlayers === 3 ? 3 : 2;
      S.setup = { gameId: id, count, mode: 'single', names: ['Ania', 'Bartek', 'Celina'], avatars: shuffle(AVATARS).slice(0, 3) };
      S.modal = { type: 'setup', gameId: id, roomPick: false };
    }
    renderModal(); playSound('ui');
  }
  function openJoin(code) {
    S.modal = { type: 'join' }; S.modalError = '';
    S.join = { code: (code || '').toUpperCase(), name: '', avatar: U.pick(AVATARS) };
    renderModal();
  }
  function closeModal() { S.modal = null; S.modalError = ''; renderModal(); }
  function openConfirm(emoji, title, text, okLabel, cancelLabel, onYes) {
    S.modal = { type: 'confirm', confirm: { emoji, title, text, ok: okLabel, cancel: cancelLabel, onYes } };
    renderModal();
  }
  const SCROLL_TO_GAMES = () => { const el = document.getElementById('biblioteka'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  /* ---------------- eksport dla dalszej części pliku ---------------- */
  window.__AppCore = { S, $, $$, app, modalRoot, playSound, vibrate, confettiBurst, toast, makeParty, publicParty, renderModal, closeModal, openSetup, openJoin, openConfirm, heroArtHTML, artHTML, libraryHTML, homeHTML, renderModalFns: { renderModal } };
  Object.assign(window.__AppCore, { CATEGORIES, PEER_PREFIX, ROOM_ALPHABET, SCROLL_TO_GAMES });
})();

/* ============================================================
   CZĘŚĆ 2: ekrany gry, lobby, wyniki, pętla i akcje
   ============================================================ */
(function () {
  const C = window.__AppCore;
  const { S, $, $$, playSound, vibrate, confettiBurst, toast, makeParty, publicParty, renderModal, closeModal, openSetup, openJoin, openConfirm, artHTML, homeHTML, libraryHTML } = C;
  const { esc, attr, fmt, shuffle, clamp } = U;

  const GUEST_SCREENS = ['gconnect', 'globby', 'ggame', 'gresults', 'gwait'];
  function isGuestScreen() { return GUEST_SCREENS.includes(S.screen); }
  // funkcje sieciowe z części 3 – dostępne przez wspólny obiekt C
  function broadcastState() { if (C.broadcastState) return C.broadcastState(); }
  function broadcastWaiting() { if (C.broadcastWaiting) return C.broadcastWaiting(); }
  function closeRoom(showToast) { if (C.closeRoom) return C.closeRoom(showToast); resetToHome(); }
  function leaveGuest(showToast) { if (C.leaveGuest) return C.leaveGuest(showToast); resetToHome(); }
  function meta(id) { return GAMES.find(g => g.id === id); }

  /* ---------------- górny pasek ---------------- */
  function topbarHTML() {
    const guest = isGuestScreen(), party = S.party, guestObj = S.guest;
    let right = '';
    if (guest) {
      right = `<div class="tb-room"><span class="tb-dot"></span>Pokój <b>${esc(guestObj ? guestObj.code : '')}</b></div><button class="icon-btn" data-toggle-sound aria-label="Dźwięk">${S.muted ? '🔇' : '🔊'}</button><button class="btn btn-sm btn-ghost-light" data-exit-game>Opuść</button>`;
    } else if (party && ['lobby', 'game', 'results'].includes(S.screen)) {
      right = `${party.mode === 'room' && S.room ? `<div class="tb-room"><span class="tb-dot"></span>Pokój <b>${esc(S.room.code)}</b></div>` : ''}<button class="icon-btn" data-toggle-sound aria-label="Dźwięk">${S.muted ? '🔇' : '🔊'}</button><button class="btn btn-sm btn-ghost-light" data-exit-game>${S.screen === 'lobby' ? 'Zamknij pokój' : 'Wyjdź'}</button>`;
    } else if (S.room) {
      right = `<button class="icon-btn" data-toggle-sound aria-label="Dźwięk">${S.muted ? '🔇' : '🔊'}</button>`;
    } else {
      right = `<button class="icon-btn" data-toggle-sound aria-label="Dźwięk">${S.muted ? '🔇' : '🔊'}</button><button class="btn btn-sm btn-outline" data-open-join>Dołącz kodem</button>`;
    }
    return `<div class="topbar-inner">
      <button class="brand" data-go-home aria-label="Impresownia – strona główna"><span class="logo-mark"><span>🪩</span></span><span class="brand-text">IMPRESOWNIA<small>impreza w kieszeni</small></span></button>
      <div class="tb-right">${right}</div>
    </div>`;
  }
  function renderTopbar() { const el = document.getElementById('topbar'); if (el) el.innerHTML = topbarHTML(); }

  /* ---------------- HUD gry ---------------- */
  function hudHTML(def, party, scores, opts) {
    const mine = opts.me;
    return `<div class="hud">
      <button class="hud-exit" data-exit-game aria-label="Wyjdź z gry">←</button>
      <div class="hud-title"><span class="hud-emoji">${def.emoji}</span><div><small>${esc(opts.kicker)}</small><b>${esc(def.title)}</b></div></div>
      <div class="hud-scores">${party.players.map((p, i) => `<div class="hud-player ${i === mine ? 'is-me' : ''}" style="--pc:${p.color}"><span class="hp-av">${esc(p.avatar)}</span><span class="hp-name">${esc(p.name)}</span><b class="hp-pts">${fmt(scores[i] || 0)}</b></div>`).join('')}</div>
    </div>`;
  }
  function gameShellHTML(opts) {
    return `<div class="game-shell">${opts.hud}<div id="game-stage" class="game-stage stage-${opts.gameId}">${opts.stage}</div><div class="game-foot">${opts.foot || ''}</div></div>`;
  }

  /* ---------------- LOBBY (host) ---------------- */
  function roomLink(code) {
    const base = location.origin + location.pathname;
    return base + '?room=' + code;
  }
  function lobbyHostHTML() {
    const def = Games[S.gameId], g = meta(S.gameId), code = S.room ? S.room.code : '', n = S.party.players.length, max = 3;
    const need = def.minPlayers || 2;
    const canStart = n >= need;
    const slots = [];
    for (let i = 0; i < 3; i++) {
      const p = S.party.players[i];
      if (p) slots.push(`<div class="lobby-slot is-filled" style="--pc:${p.color};--ps:${p.soft}"><span class="ls-av">${esc(p.avatar)}</span><div class="ls-info"><b>${esc(p.name)}</b><small>${i === 0 ? 'gospodarz · gracz 1' : 'dołączony ✓'}</small></div><span class="ls-ready">${i === 0 ? '👑' : '✓'}</span></div>`);
      else slots.push(`<div class="lobby-slot is-empty"><span class="ls-av">＋</span><div class="ls-info"><b>Wolne miejsce</b><small>${i === 1 ? 'drugi telefon' : 'trzeci telefon'}</small></div><span class="ls-dots"><i></i><i></i><i></i></span></div>`);
    }
    return `<div class="lobby-shell">
      <div class="lobby-head"><span class="section-kicker">Pokój otwarty</span><h1>Niech każdy <span class="hl hl-y">wbije kod</span>.</h1><p>${esc(S.party.players[0].name)}, jesteś gospodarzem. Poczekaj, aż znajomi dołączą swoimi telefonami – gra zacznie się, gdy będzie Was co najmniej ${need}.</p></div>
      <div class="lobby-grid">
        <div class="lobby-main">
          <div class="lobby-code-card">
            <div class="lcc-label">Kod pokoju</div>
            <div class="lcc-code">${code.split('').map(ch => `<span>${esc(ch)}</span>`).join('')}</div>
            <div class="lcc-link"><span id="lobby-link-text">${esc(roomLink(code))}</span><button class="btn btn-sm btn-light" data-copy-link>Kopiuj link 📋</button></div>
          </div>
          <div class="lobby-game-strip">${artHTML(S.gameId)}<div><small>Za chwilę gracie w:</small><b>${esc(g.title)}</b><span>${esc(g.meta)} · ${esc(g.time)} · ${g.rules[0]}</span></div></div>
          <div class="lobby-slots"><div class="ls-title"><span>Gracze w pokoju</span><b>${n} / ${max}</b></div>${slots.join('')}</div>
          <div class="lobby-actions"><button class="btn btn-primary btn-xl" data-lobby-start ${canStart ? '' : 'disabled'}>${canStart ? 'Zaczynamy! 🚀' : `Czekamy na ${need - n} ${need - n === 1 ? 'gracza' : 'graczy'}…`}</button><button class="btn btn-ghost btn-md" data-cancel-lobby>Anuluj pokój</button></div>
          <div class="lobby-hint">${canStart ? '🎉 Skład gotowy! Możesz zacząć od razu – kolejni gracze nie dołączą już w trakcie gry.' : '💡 Gra wymaga co najmniej ' + need + ' graczy. Trzeci gracz może dołączyć teraz albo poczekać na kolejną grę.'}</div>
        </div>
        <aside class="lobby-side">
          <div class="qr-card"><div class="qr-title">Zeskanuj i dołącz</div><div class="qr-box" id="lobby-qr"><span>Generuję kod QR…</span></div><div class="qr-code-label">albo wpisz kod <b>${code}</b> w „Dołącz kodem”</div></div>
          <div class="lobby-net" id="lobby-net"></div>
          <div class="lobby-steps"><div><span>1</span><p>Drugi i trzeci gracz otwierają stronę na swoich telefonach.</p></div><div><span>2</span><p>Każdy wybiera „Dołącz kodem”, wpisuje kod lub skanuje QR.</p></div><div><span>3</span><p>Gdy pojawią się na liście, klikasz „Zaczynamy!”.</p></div></div>
        </aside>
      </div>
    </div>`;
  }
  function lobbyNetHTML() {
    const r = S.room; if (!r) return '';
    if (r.peerStatus === 'online') return `<span class="ln-dot ok"></span><div><b>Pokój gotowy dla telefonów</b><span>Kod QR i link działają. Telefony połączą się przez internet.</span></div>`;
    if (r.peerStatus === 'offline' || r.peerStatus === 'error') return `<span class="ln-dot bad"></span><div><b>Telefony nie mogą teraz dołączyć</b><span>Brak połączenia z serwerem pokoju. Działa tylko ten sam browser (karta obok). <button data-net-retry>Spróbuj ponownie</button></span></div>`;
    return `<span class="ln-dot wait"></span><div><b>Uruchamiam pokój dla telefonów…</b><span>Za chwilę kod QR będzie aktywny.</span></div>`;
  }
  function updateLobbyNet() { const el = document.getElementById('lobby-net'); if (el) { el.className = 'lobby-net'; el.innerHTML = lobbyNetHTML(); } }
  function drawLobbyQR() {
    const box = document.getElementById('lobby-qr'); if (!box || !S.room) return;
    const url = roomLink(S.room.code);
    try {
      if (typeof qrcode !== 'function') throw new Error('brak biblioteki QR');
      const qr = qrcode(0, 'M'); qr.addData(url); qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
      const svg = box.querySelector('svg'); if (svg) { svg.removeAttribute('width'); svg.removeAttribute('height'); svg.setAttribute('aria-label', 'Kod QR do pokoju ' + S.room.code); }
    } catch (e) { box.innerHTML = `<div class="qr-fallback">QR niedostępny<br><b>${esc(url)}</b></div>`; }
  }

  /* ---------------- GOŚĆ: ekrany ---------------- */
  function gconnectHTML() {
    const g = S.guest || {};
    if (g.status === 'error') {
      return `<div class="guest-screen"><div class="guest-card error-card"><div class="guest-emoji">📡</div><h1>Nie udało się dołączyć</h1><p>${esc(g.error || 'Sprawdź kod pokoju i spróbuj jeszcze raz.')}</p><div class="guest-actions"><button class="btn btn-primary btn-lg" data-retry-join>Wpisz kod jeszcze raz</button><button class="btn btn-ghost btn-lg" data-go-home>Wróć na stronę główną</button></div></div></div>`;
    }
    return `<div class="guest-screen"><div class="guest-card connect-card"><div class="connect-radar"><span>📡</span><i></i><i></i><i></i></div><span class="section-kicker">Łączymy z pokojem</span><h1>${esc(g.code || '')}</h1><p>Szukamy gospodarza i szykowania Twojego miejsca przy stole…</p><div class="connect-steps"><span class="is-now">1. Kod pokoju</span><span>2. Połączenie z telefonem gospodarza</span><span>3. Lista graczy</span></div><button class="btn btn-ghost btn-md" data-exit-game>Anuluj</button></div></div>`;
  }
  function globbyHTML() {
    const g = S.guest, l = g.lobby || {}, party = l.party || { players: [] }, game = meta(l.gameId) || meta(S.gameId);
    const me = party.players[g.myIndex] || { avatar: g.avatar, name: g.name, color: PLAYER_COLORS[0] };
    return `<div class="guest-screen"><div class="guest-card lobby-guest-card">
      <div class="gg-top"><span class="section-kicker">Jesteś w pokoju</span><span class="gg-code">${esc(g.code)}</span></div>
      <h1>Hej, <span style="color:${me.color}">${esc(me.avatar)} ${esc(me.name)}</span>!</h1>
      <p>Dołączyłeś/aś do imprezy. Gospodarz <b>${esc(l.hostName || party.players[0]?.name || '')}</b> wybrał już grę.</p>
      ${game ? `<div class="gg-game">${artHTML(game.id)}<div><small>Następnie gramy:</small><b>${esc(game.title)}</b><span>${esc(game.meta)} · ${esc(game.time)}</span></div></div>` : ''}
      <div class="gg-roster"><div class="ls-title"><span>Przy stole</span><b>${party.players.length} / 3</b></div>${party.players.map((p, i) => `<div class="gg-player ${i === g.myIndex ? 'is-me' : ''}" style="--pc:${p.color};--ps:${p.soft}"><span class="ls-av">${esc(p.avatar)}</span><b>${esc(p.name)}</b><small>${i === 0 ? '👑 gospodarz' : i === g.myIndex ? 'to Ty' : 'gotowy(a)'}</small>${i === g.myIndex ? '<span class="gg-you">TY</span>' : ''}</div>`).join('')}</div>
      <div class="gg-wait"><span class="dots-anim big"><i></i><i></i><i></i></span><div><b>Gospodarz zaraz zacznie grę</b><span>Trzymaj telefon w dłoni – Twój ekran zmieni się automatycznie.</span></div></div>
      <button class="btn btn-ghost btn-md" data-exit-game>Opuść pokój</button>
    </div></div>`;
  }
  function gwaitHTML() {
    const g = S.guest, st = g.state || {}, party = st.party || { players: [] }, code = party.code || g.code;
    return `<div class="guest-screen"><div class="guest-card lobby-guest-card">
      <div class="gg-top"><span class="section-kicker">Pokój ${esc(code)}</span><span class="gg-code">${esc(code)}</span></div>
      <div class="gw-emoji">🎛️</div><h1>Gospodarz wybiera kolejną grę</h1><p>Masz chwilę. Rozciągnij palce, uzupełnij napój i przygotuj się na następną rundę śmiechu.</p>
      <div class="gg-roster"><div class="ls-title"><span>Ekipa</span><b>${party.players.length} / 3</b></div>${party.players.map((p, i) => `<div class="gg-player ${p.connected === false ? 'is-off' : ''}" style="--pc:${p.color};--ps:${p.soft}"><span class="ls-av">${esc(p.avatar)}</span><b>${esc(p.name)}</b><small>${i === 0 ? '👑 gospodarz' : p.connected === false ? 'rozłączony(a)' : 'gotowy(a)'}</small></div>`).join('')}</div>
      <div class="gg-wait"><span class="dots-anim big"><i></i><i></i><i></i></span><div><b>Nowa gra pojawi się tu automatycznie</b><span>Nie zamykaj tej karty.</span></div></div>
      <button class="btn btn-ghost btn-md" data-exit-game>Opuść pokój</button>
    </div></div>`;
  }
  function renderGuestGame() {
    const st = S.guest.state, def = Games[st.gameId], g = meta(st.gameId);
    const stage = def.renderRemote(st.gs, S.guest.myIndex, st.party);
    const hud = hudHTML(g, st.party, st.gs.scores || [], { me: S.guest.myIndex, kicker: `Twój telefon · pokój ${st.party.code || S.guest.code}` });
    return gameShellHTML({ hud, stage, gameId: st.gameId, foot: `<span>Grasz jako <b>${esc(st.party.players[S.guest.myIndex]?.name || '')}</b></span><span>Sterowanie jest na Twoim ekranie 👆</span>` });
  }

  /* ---------------- WYNIKI ---------------- */
  function resultsHTML(remote, res, party) {
    const def = Games[res.gameId], g = meta(res.gameId), n = party.players.length;
    const order = party.players.map((p, i) => i).sort((a, b) => res.scores[b] - res.scores[a] || a - b);
    const podiumOrder = n === 3 ? [order[1], order[0], order[2]] : order;
    const winners = res.winners.map(i => party.players[i]);
    const winTitle = winners.length === 1 ? `${esc(winners[0].name)} wygrywa!` : `${winners.map(w => esc(w.name)).join(' i ')} remisują!`;
    const placeLabels = ['1. miejsce', '2. miejsce', '3. miejsce'];
    const totalSorted = party.players.map((p, i) => i).sort((a, b) => res.totals[b] - res.totals[a]);
    const maxTotal = Math.max(1, ...res.totals);
    return `<div class="results-shell ${remote ? 'is-remote' : ''}">
      <div class="results-top"><div class="results-confetti">🎉</div><span class="section-kicker">Koniec gry · ${esc(g.title)}</span><h1>${winTitle}</h1><p>${winners.length > 1 ? 'Równy poziom, wspólny sukces. Rewanż rozstrzygnie wątpliwości.' : 'Wieczór należy do Ciebie! Ale czy utrzymasz prowadzenie w klasyfikacji?'}</p></div>
      <div class="podium podium-${n}">${podiumOrder.map((pi, pos) => {
        const p = party.players[pi], rank = order.indexOf(pi);
        const medal = ['🥇', '🥈', '🥉'][rank] || '🎖️';
        return `<div class="podium-item place-${rank + 1}" style="--pc:${p.color};--ps:${p.soft}"><div class="podium-medal">${medal}</div><div class="podium-av">${esc(p.avatar)}</div><div class="podium-name">${esc(p.name)}</div><div class="podium-block"><b>${fmt(res.scores[pi])}</b><small>pkt w grze</small><span>${placeLabels[rank] || ''} · +${res.placement[pi]} pkt wieczoru</span></div></div>`;
      }).join('')}</div>
      <div class="results-grid">
        <div class="results-card"><div class="rc-head"><span class="rc-emoji">🏆</span><div><b>Wynik gry: ${esc(g.title)}</b><small>${esc(g.meta)} · ${esc(g.time)}</small></div></div><div class="rc-rows">${order.map(pi => { const p = party.players[pi], rank = order.indexOf(pi); return `<div class="rc-row" style="--pc:${p.color}"><span class="rc-rank">${rank + 1}</span><span class="rc-av">${esc(p.avatar)}</span><b>${esc(p.name)}</b><span class="rc-score">${fmt(res.scores[pi])} pkt</span></div>`; }).join('')}</div></div>
        <div class="results-card totals-card"><div class="rc-head"><span class="rc-emoji">📈</span><div><b>Klasyfikacja wieczoru</b><small>${n === 2 ? '3 pkt za zwycięstwo · 1 pkt za udział' : '3 pkt za 1. miejsce · 2 za 2. · 1 za 3.'}</small></div></div><div class="rc-rows">${totalSorted.map((pi, pos) => { const p = party.players[pi]; return `<div class="rc-row totals-row" style="--pc:${p.color}"><span class="rc-rank">${pos + 1}</span><span class="rc-av">${esc(p.avatar)}</span><b>${esc(p.name)}</b><span class="rc-bar"><i style="width:${Math.round(res.totals[pi] / maxTotal * 100)}%"></i></span><span class="rc-score">${fmt(res.totals[pi])} pkt</span></div>`; }).join('')}</div></div>
      </div>
      ${remote ? `<div class="results-remote-note"><span class="dots-anim big"><i></i><i></i><i></i></span><div><b>Gospodarz wybiera, co dalej</b><span>Rewanż albo nowa gra pojawi się na Twoim ekranie automatycznie.</span></div></div><button class="btn btn-ghost btn-md" data-exit-game>Opuść pokój</button>` : `<div class="results-actions"><button class="btn btn-primary btn-xl" data-rematch>🔁 Rewanż</button>${party.mode === 'room' ? `<button class="btn btn-outline btn-xl" data-change-game>Zmień grę (pokój zostaje) →</button>` : `<button class="btn btn-outline btn-xl" data-change-game>Wybierz inną grę →</button>`}</div>${party.mode === 'room' ? `<div class="results-note">Pokój <b>${esc(S.room ? S.room.code : '')}</b> pozostaje otwarty – gracze poczekają, aż wybierzesz kolejną grę.</div>` : ''}`}
    </div>`;
  }

  /* ---------------- render główny ---------------- */
  let lastGuestResultsNonce = null;
  function renderApp() {
    renderTopbar();
    const a = $( '#app'); if (!a) return;
    if (S.screen === 'home') {
      a.innerHTML = homeHTML();
    } else if (S.screen === 'lobby') {
      a.innerHTML = lobbyHostHTML();
      updateLobbyNet(); drawLobbyQR();
    } else if (S.screen === 'game') {
      const def = Games[S.gameId], g = meta(S.gameId);
      const kicker = S.party.mode === 'room' ? `Pokój ${S.room ? S.room.code : ''} · grasz na swoim telefonie` : `Jeden telefon · ${S.party.players.length} graczy`;
      let stage = '';
      try { stage = def.renderHost(S.ctx); } catch (e) { console.error(e); stage = `<div class="stage-card"><h2>Ups…</h2><p>Nie udało się narysować gry. Odśwież stronę.</p></div>`; }
      a.innerHTML = gameShellHTML({ hud: hudHTML(g, S.party, S.gs.scores || [], { me: 0, kicker }), stage, gameId: S.gameId, foot: `<span>${S.party.mode === 'room' ? 'Gospodarz prowadzi grę na tym ekranie' : 'Podawajcie telefon zgodnie z poleceniami'}</span><span>${esc(g.title)} · ${esc(g.meta)}</span>` });
      S.domStart = performance.now();
    } else if (S.screen === 'results') {
      a.innerHTML = resultsHTML(false, S.results, S.party);
    } else if (S.screen === 'gconnect') {
      a.innerHTML = gconnectHTML();
    } else if (S.screen === 'globby') {
      a.innerHTML = globbyHTML();
    } else if (S.screen === 'gwait') {
      a.innerHTML = gwaitHTML();
    } else if (S.screen === 'ggame') {
      a.innerHTML = renderGuestGame();
      S.guestDomStart = performance.now();
    } else if (S.screen === 'gresults') {
      a.innerHTML = resultsHTML(true, S.guest.state.results, S.guest.state.party);
      if (lastGuestResultsNonce !== S.guest.state.results.nonce) {
        lastGuestResultsNonce = S.guest.state.results.nonce;
        setTimeout(() => confettiBurst(2600), 100); playSound('win'); vibrate([40, 40, 70]);
      }
    }
    document.body.dataset.screen = S.screen;
    window.scrollTo(0, 0);
  }

  /* ---------------- ctx / timery / pętle ---------------- */
  function clearAllTimers() {
    Object.keys(S.timers).forEach(k => clearTimeout(S.timers[k]));
    S.timers = {};
    Object.keys(S.loops).forEach(k => { const o = S.loops[k]; if (o) { o.active = false; cancelAnimationFrame(o.id); } });
    S.loops = {};
  }
  function makeCtx(def) {
    const ctx = {
      def,
      get party() { return S.party; },
      get gs() { return S.gs; },
      emit() { renderApp(); broadcastState(); },
      sync() { broadcastState(); },
      finish() { finishGame(); },
      sound(name) { playSound(name); },
      vibrate(p) { vibrate(p); },
      getDraft(key, dv) { return S.ui[key] != null ? S.ui[key] : dv; },
      setTimer(key, ms, fn) {
        if (S.timers[key]) clearTimeout(S.timers[key]);
        const id = setTimeout(() => {
          if (S.timers[key] !== id) return;
          delete S.timers[key];
          if (!S.ctx || S.ctx !== ctx) return;
          try { fn(); } catch (e) { console.error('Timer ' + key + ':', e); }
        }, ms);
        S.timers[key] = id;
      },
      clearTimer(key) { if (S.timers[key]) { clearTimeout(S.timers[key]); delete S.timers[key]; } },
      startLoop(key, fn) {
        ctx.stopLoop(key);
        const obj = { active: true, id: 0 };
        S.loops[key] = obj;
        const step = now => {
          if (!obj.active || S.loops[key] !== obj) return;
          try { fn(now); } catch (e) { console.error('Loop ' + key + ':', e); obj.active = false; return; }
          if (obj.active && S.loops[key] === obj) obj.id = requestAnimationFrame(step);
        };
        obj.id = requestAnimationFrame(step);
      },
      stopLoop(key) { const o = S.loops[key]; if (o) { o.active = false; cancelAnimationFrame(o.id); delete S.loops[key]; } }
    };
    return ctx;
  }
  function dispatchHost(act, pi) {
    if (S.screen !== 'game' || !S.gs || !S.ctx) return;
    const def = Games[S.gameId];
    try { def.action(S.ctx, act, pi); } catch (e) { console.error('Akcja gry:', e); toast('Ups, coś poszło nie tak. Spróbuj ponownie.'); }
  }

  /* ---------------- start / koniec gry ---------------- */
  function startGame(gameId) {
    clearAllTimers();
    closeModal();
    S.gameId = gameId; S.results = null; S.screen = 'game'; S.ui = {};
    const def = Games[gameId];
    S.ctx = makeCtx(def);
    S.gs = def.init(S.ctx);
    S.domStart = performance.now();
    def.begin(S.ctx);
    broadcastState();
    setTimeout(() => { const el = document.getElementById('game-stage'); if (el) window.scrollTo({ top: 0 }); }, 0);
  }
  function finishGame() {
    if (S.screen !== 'game' || !S.gs) return;
    clearAllTimers();
    const party = S.party, gs = S.gs, n = party.players.length;
    const scores = Array.from({ length: n }, (_, i) => Number(gs.scores && gs.scores[i]) || 0);
    const uniq = [...new Set(scores)].sort((a, b) => b - a);
    const table = n === 2 ? [3, 1] : [3, 2, 1];
    const placement = scores.map(s => { const rank = uniq.indexOf(s); return table[rank] != null ? table[rank] : (rank === 0 ? 3 : 1); });
    placement.forEach((p, i) => { party.scores[i] = (party.scores[i] || 0) + p; });
    const winners = scores.map((s, i) => s === uniq[0] ? i : -1).filter(i => i >= 0);
    S.results = { nonce: Date.now() + Math.random(), gameId: S.gameId, scores, winners, placement, totals: party.scores.slice(), playedAt: Date.now() };
    S.stats.games += 1; saveStatsCore();
    S.screen = 'results';
    S.ctx = null;
    broadcastState();
    renderApp();
    playSound('win'); vibrate([50, 40, 80]);
    setTimeout(() => confettiBurst(3200), 130);
  }
  function saveStatsCore() { try { localStorage.setItem('impresownia_stats_v1', JSON.stringify(S.stats)); } catch (e) {} }

  /* ---------------- reset / wyjścia ---------------- */
  function resetToHome() {
    clearAllTimers();
    S.screen = 'home'; S.party = null; S.gameId = null; S.gs = null; S.results = null; S.ctx = null; S.ui = {}; S.modal = null; S.setup = null; S.modalError = '';
    renderModal(); renderApp();
  }
  function afterChangeGame() {
    clearAllTimers();
    if (S.room && S.party) {
      S.screen = 'home'; S.gameId = null; S.gs = null; S.results = null; S.ctx = null; S.ui = {};
      broadcastWaiting(); renderApp(); toast('Wybierz kolejną grę dla swojej ekipy.');
    } else resetToHome();
  }
  function rematch() { playSound('ui'); startGame(S.gameId); }

  function handleExit() {
    if (isGuestScreen() && S.guest && S.guest.status === 'error') { leaveGuest(false); return; }
    if (isGuestScreen()) {
      openConfirm('👋', 'Opuścić pokój?', 'Wrócisz na stronę główną. Gospodarz zobaczy, że Cię nie ma.', 'Tak, wychodzę', 'Zostaję', () => leaveGuest(true));
      return;
    }
    if (S.screen === 'lobby') {
      openConfirm('🚪', 'Zamknąć pokój?', 'Kod i kod QR przestaną działać, a gracze wrócą na stronę główną.', 'Zamknij pokój', 'Wracam', () => closeRoom(true));
      return;
    }
    if (S.screen === 'game') {
      const txt = S.party && S.party.mode === 'room' ? 'Przerwiesz grę i zamkniesz cały pokój. Wszyscy gracze wrócą na stronę główną.' : 'Przerwiesz bieżącą grę. Wyniki nie zostaną zapisane.';
      openConfirm('🏳️', 'Przerwać grę?', txt, 'Tak, przerwij', 'Gramy dalej', () => { if (S.room) closeRoom(true); else resetToHome(); });
      return;
    }
    if (S.screen === 'results') {
      openConfirm('🎬', 'Zakończyć imprezę?', S.room ? 'Zamkniesz pokój i wszyscy wrócą na stronę główną.' : 'Wrócisz na stronę główną. Wyniki zostaną w klasyfikacji tylko do końca tej sesji.', 'Zakończ', 'Zostaję', () => { if (S.room) closeRoom(true); else resetToHome(); });
      return;
    }
  }

  /* ---------------- pętla animacji UI ---------------- */
  function uiLoop() {
    try {
      if (S.screen === 'game' && S.gs && S.ctx) {
        const def = Games[S.gameId], root = document.getElementById('game-stage');
        if (def && def.update && root) def.update(S.ctx, root, performance.now() - S.domStart, { gs: S.gs, party: S.party, me: 0, remote: false });
      } else if (S.screen === 'ggame' && S.guest && S.guest.state) {
        const st = S.guest.state, def = Games[st.gameId], root = document.getElementById('game-stage');
        if (def && def.update && root) def.update(st, root, performance.now() - S.guestDomStart, { gs: st.gs, party: st.party, me: S.guest.myIndex, remote: true });
      }
    } catch (e) { /* nie przerywaj pętli */ }
    requestAnimationFrame(uiLoop);
  }

  Object.assign(C, {
    GUEST_SCREENS, isGuestScreen, meta, topbarHTML, renderTopbar, hudHTML, gameShellHTML, roomLink, lobbyHostHTML, lobbyNetHTML, updateLobbyNet, drawLobbyQR,
    gconnectHTML, globbyHTML, gwaitHTML, renderGuestGame, resultsHTML, renderApp, clearAllTimers, makeCtx, dispatchHost, startGame, finishGame, resetToHome, afterChangeGame, rematch, handleExit, uiLoop
  });
})();

/* ============================================================
   CZĘŚĆ 3: sieć (BroadcastChannel + PeerJS), formularze, zdarzenia
   ============================================================ */
(function () {
  const C = window.__AppCore;
  const { S, $, $$, playSound, vibrate, confettiBurst, toast, makeParty, publicParty, renderModal, closeModal, openSetup, openJoin, openConfirm, homeHTML, libraryHTML, updateLobbyNet, drawLobbyQR, renderApp, startGame, dispatchHost, handleExit, rematch, afterChangeGame, resetToHome, meta, roomLink, GUEST_SCREENS } = C;
  const { esc, attr, fmt, shuffle, clamp } = U;

  const STUN = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:global.stun.twilio.com:3478' }] };
  function randCode() { let c = ''; for (let i = 0; i < 4; i++) c += C.ROOM_ALPHABET[Math.floor(Math.random() * C.ROOM_ALPHABET.length)]; return c; }
  function cleanName(n) { return String(n == null ? '' : n).replace(/[<>]/g, '').trim().slice(0, 16) || 'Gość'; }
  function cleanAvatar(a) { return AVATARS.includes(a) ? a : U.pick(AVATARS); }

  /* ================= HOST: pokój ================= */
  function createHostRoom(party, gameId) {
    party.mode = 'room';
    const room = { code: randCode(), clients: new Map(), bc: null, peer: null, peerStatus: 'connecting', closed: false };
    party.code = room.code;
    S.party = party; S.gameId = gameId; S.screen = 'lobby'; S.room = room; S.ui = {};
    initHostNet(room);
    renderApp();
    playSound('pop');
  }
  function initHostNet(room) {
    try {
      room.bc = new BroadcastChannel('impresownia-' + room.code);
      room.bc.onmessage = e => {
        const d = e.data;
        if (!d || d.to !== 'host' || !d.from || S.room !== room) return;
        handleClientMsg(room, d.from, d, { type: 'bc' });
      };
    } catch (e) { room.bc = null; }
    openHostPeer(room);
  }
  function openHostPeer(room) {
    if (room.peer) { try { room.peer.destroy(); } catch (e) {} room.peer = null; }
    if (!window.Peer) { room.peerStatus = 'offline'; updateLobbyNet(); return; }
    room.peerStatus = 'connecting'; updateLobbyNet();
    let peer;
    try { peer = new Peer(C.PEER_PREFIX + room.code, { debug: 0, config: STUN }); }
    catch (e) { room.peerStatus = 'error'; updateLobbyNet(); return; }
    room.peer = peer;
    peer.on('open', () => { if (S.room !== room) return; room.peerStatus = 'online'; updateLobbyNet(); });
    peer.on('connection', conn => {
      const cid = 'p-' + conn.peer;
      conn.on('data', data => { if (S.room === room) handleClientMsg(room, cid, data, { type: 'peer', conn }); });
      conn.on('close', () => { if (S.room === room) clientGone(room, cid); });
      conn.on('error', () => { if (S.room === room) clientGone(room, cid); });
    });
    peer.on('error', err => {
      if (S.room !== room) return;
      const t = err && err.type;
      if (t === 'peer-unavailable' || t === 'unavailable-id') { room.peerStatus = 'error'; }
      else if (['network', 'server-error', 'socket-error', 'socket-closed', 'webrtc', 'browser-incompatible'].includes(t)) { room.peerStatus = 'offline'; }
      else room.peerStatus = 'error';
      updateLobbyNet();
    });
    peer.on('disconnected', () => {
      if (S.room !== room) return;
      if (room.peerStatus === 'online') { room.peerStatus = 'offline'; updateLobbyNet(); }
      if (!room.closed) { try { peer.reconnect(); } catch (e) {} }
    });
  }
  function sendRaw(room, cid, msg, src) {
    try {
      if (src.type === 'bc') { if (room.bc) room.bc.postMessage({ to: cid, from: 'host', ...msg }); }
      else if (src.conn && src.conn.open) src.conn.send(msg);
    } catch (e) { console.warn('sendRaw', e); }
  }
  function sendClient(room, cid, msg) {
    const c = room.clients.get(cid); if (!c) return;
    sendRaw(room, cid, msg, c.src);
  }
  function handleClientMsg(room, cid, msg, src) {
    if (S.room !== room || room.closed) return;
    if (!msg || typeof msg !== 'object' || typeof msg.t !== 'string') return;
    if (msg.t === 'hello') {
      let c = room.clients.get(cid);
      if (c) { c.src = src; sendClient(room, cid, { t: 'welcome', code: room.code, myIndex: c.playerId, hostName: S.party.players[0].name }); if (S.screen === 'lobby') broadcastLobby(); else broadcastState(); return; }
      if (!S.party) return;
      if (S.party.players.length >= 3) { sendRaw(room, cid, { t: 'reject', message: 'Pokój jest pełny – maksymalnie 3 graczy.' }, src); return; }
      if (!(S.screen === 'lobby' || S.screen === 'home')) { sendRaw(room, cid, { t: 'reject', message: 'Gra już trwa. Poczekaj, aż gospodarz wybierze kolejną grę.' }, src); return; }
      const idx = S.party.players.length;
      const name = cleanName(msg.name), avatar = cleanAvatar(msg.avatar);
      S.party.players.push({ id: 'g' + idx + '-' + idx, name, avatar, color: PLAYER_COLORS[idx], soft: PLAYER_SOFT[idx], connected: true });
      c = { cid, playerId: idx, connected: true, src };
      room.clients.set(cid, c);
      sendRaw(room, cid, { t: 'welcome', code: room.code, myIndex: idx, hostName: S.party.players[0].name }, src);
      if (S.screen === 'lobby') broadcastLobby(); else broadcastState();
      renderApp();
      toast(`${name} dołączył(a) do pokoju!`); playSound('pop');
      return;
    }
    if (msg.t === 'action') {
      const c = room.clients.get(cid); if (!c || !c.connected) return;
      if (S.screen !== 'game' || !S.gs || !S.ctx) return;
      const a = msg.a; if (!a || typeof a !== 'object') return;
      const def = Games[S.gameId];
      try { def.action(S.ctx, a, c.playerId); } catch (e) { console.error('Akcja gościa:', e); }
      return;
    }
    if (msg.t === 'bye') { clientGone(room, cid); return; }
  }
  function clientGone(room, cid) {
    const c = room.clients.get(cid); if (!c) return;
    room.clients.delete(cid);
    if (S.room !== room || !S.party) return;
    const pi = c.playerId, p = S.party.players[pi];
    if (S.screen === 'game') {
      if (p) { p.connected = false; toast(`${p.name} rozłączył(a) się z grą.`); broadcastState(); renderApp(); }
      return;
    }
    if (S.screen === 'results') {
      if (p) { p.connected = false; broadcastState(); toast(`${p.name} rozłączył(a) się.`); }
      return;
    }
    // lobby albo oczekiwanie na wybór kolejnej gry
    if (p) {
      const idx = S.party.players.indexOf(p);
      if (idx > 0) {
        S.party.players.splice(idx, 1);
        room.clients.forEach(cl => { if (cl.playerId > idx) cl.playerId--; });
        room.clients.forEach((cl, id) => sendClient(room, id, { t: 'welcome', code: room.code, myIndex: cl.playerId, hostName: S.party.players[0].name }));
        toast(`${p.name} opuścił(a) pokój.`);
      }
    }
    if (S.screen === 'lobby') broadcastLobby(); else broadcastState();
    renderApp();
  }
  function broadcastLobby() {
    const room = S.room; if (!room) return;
    room.clients.forEach(cl => {
      sendClient(room, cl.cid, { t: 'lobby', code: room.code, hostName: S.party.players[0].name, gameId: S.gameId, party: publicParty(cl.playerId) });
    });
  }
  function broadcastWaiting() {
    const room = S.room; if (!room) return;
    room.clients.forEach(cl => {
      sendClient(room, cl.cid, { t: 'state', screen: 'waiting', gameId: null, key: 'waiting', party: publicParty(cl.playerId) });
    });
  }
  function broadcastState() {
    const room = S.room; if (!room || S.room !== room) return;
    room.clients.forEach(cl => {
      try {
        let snap;
        if (S.screen === 'results' && S.results) {
          snap = { t: 'state', screen: 'results', gameId: S.results.gameId, key: 'res-' + S.results.nonce, results: S.results, party: publicParty(cl.playerId) };
        } else if (S.screen === 'game' && S.gs) {
          const def = Games[S.gameId];
          let gs = S.gs;
          if (def.redact) gs = def.redact(S.gs, cl.playerId, S.party);
          const party = publicParty(cl.playerId);
          let key;
          try { key = def.key ? def.key(gs, party, cl.playerId) : `${S.gameId}-${Date.now()}`; } catch (e) { key = 'k' + Date.now(); }
          snap = { t: 'state', screen: 'game', gameId: S.gameId, gs, party, key };
        } else {
          snap = { t: 'state', screen: 'waiting', gameId: null, key: 'waiting', party: publicParty(cl.playerId) };
        }
        sendClient(room, cl.cid, snap);
      } catch (e) { console.error('broadcastState', e); }
    });
  }
  function closeRoom(showToast) {
    const room = S.room; if (!room) { resetToHome(); return; }
    room.closed = true;
    const notice = { t: 'closed', message: 'Gospodarz zamknął pokój.' };
    try { room.clients.forEach(cl => sendClient(room, cl.cid, notice)); } catch (e) {}
    try { if (room.bc) { room.bc.postMessage({ to: '*', from: 'host', ...notice }); } } catch (e) {}
    const peer = room.peer, bc = room.bc;
    setTimeout(() => { try { peer && peer.destroy(); } catch (e) {} try { bc && bc.close(); } catch (e) {} }, 220);
    S.room = null;
    resetToHome();
    if (showToast) toast('Pokój zamknięty.');
  }

  /* ================= GOŚĆ: połączenie ================= */
  let guestCounter = 0;
  function joinRoom(code, name, avatar) {
    S.modal = null; renderModal();
    if (S.guest) closeGuestNet(S.guest);
    const g = { code, myCid: 'g' + (++guestCounter) + '-' + Math.random().toString(36).slice(2, 8), name: cleanName(name), avatar: cleanAvatar(avatar), transport: null, status: 'connecting', error: '', myIndex: null, hostName: '', lobby: null, state: null, bc: null, peer: null, conn: null, bcTimer: null, peerTimer: null, closed: false };
    S.guest = g; S.screen = 'gconnect'; renderApp(); playSound('ui');
    startGuestNet(g);
  }
  function startGuestNet(g) {
    try {
      g.bc = new BroadcastChannel('impresownia-' + g.code);
      g.bc.onmessage = e => {
        const d = e.data; if (!d || typeof d !== 'object' || S.guest !== g) return;
        const forMe = d.to === g.myCid, forAll = d.to === '*';
        if (!forMe && !forAll) return;
        if (forAll && d.t !== 'closed') return;
        if (forMe && g.transport === 'peer') return;
        if (forMe && !g.transport) g.transport = 'bc';
        guestHandleMessage(g, d, 'bc');
      };
      g.bc.postMessage({ to: 'host', from: g.myCid, t: 'hello', name: g.name, avatar: g.avatar });
    } catch (e) { g.bc = null; }
    g.bcTimer = setTimeout(() => { if (S.guest === g && !g.transport) startGuestPeer(g); }, 650);
  }
  function startGuestPeer(g) {
    if (S.guest !== g) return;
    if (!window.Peer) { guestFail(g, 'Twoja przeglądarka nie obsługuje połączeń pokojowych. Wybierz grę na jednym telefonie.'); return; }
    let peer;
    try { peer = new Peer({ debug: 0, config: STUN }); } catch (e) { guestFail(g, 'Nie udało się uruchomić połączenia. Odśwież stronę i spróbuj ponownie.'); return; }
    g.peer = peer;
    g.peerTimer = setTimeout(() => { if (S.guest === g && !g.transport) guestFail(g, 'Nie udało się połączyć z pokojem ' + g.code + '. Sprawdź internet i kod, a potem spróbuj ponownie.'); }, 13000);
    peer.on('open', () => {
      if (S.guest !== g) { try { peer.destroy(); } catch (e) {} return; }
      let conn;
      try { conn = peer.connect(C.PEER_PREFIX + g.code, { reliable: true }); } catch (e) { guestFail(g, 'Nieprawidłowy kod pokoju.'); return; }
      g.conn = conn;
      conn.on('open', () => {
        clearTimeout(g.peerTimer);
        if (S.guest !== g) return;
        g.transport = 'peer';
        try { conn.send({ t: 'hello', name: g.name, avatar: g.avatar }); } catch (e) {}
        setTimeout(() => { if (S.guest === g && g.status === 'connecting') guestFail(g, 'Gospodarz nie odpowiada. Upewnij się, że pokój jest nadal otwarty.'); }, 6000);
      });
      conn.on('data', d => { if (S.guest === g) guestHandleMessage(g, d, 'peer'); });
      conn.on('close', () => { if (S.guest === g && g.status === 'connected') guestClosed(g, 'Połączenie z gospodarzem zostało przerwane.'); });
      conn.on('error', () => { if (S.guest === g && !g.transport) guestFail(g, 'Nie udało się połączyć z pokojem ' + g.code + '.'); });
    });
    peer.on('error', err => {
      if (S.guest !== g) return;
      const t = err && err.type;
      if (t === 'peer-unavailable') { guestFail(g, 'Nie znaleziono pokoju o kodzie ' + g.code + '. Sprawdź kod – może gospodarz jeszcze go nie otworzył albo już zamknął pokój.'); }
      else if (!g.transport) { guestFail(g, 'Brak połączenia z pokojem. Sprawdź internet i spróbuj ponownie.'); }
      else { guestClosed(g, 'Połączenie z gospodarzem zostało przerwane.'); }
    });
  }
  function guestHandleMessage(g, msg, via) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'welcome') {
      g.myIndex = msg.myIndex; g.hostName = msg.hostName || ''; if (msg.code) g.code = msg.code;
      return;
    }
    if (msg.t === 'reject') {
      guestFail(g, msg.message || 'Nie można dołączyć do tego pokoju.');
      return;
    }
    if (msg.t === 'closed') {
      guestClosed(g, msg.message || 'Gospodarz zamknął pokój.');
      return;
    }
    if (msg.t === 'lobby') {
      g.lobby = { code: msg.code, hostName: msg.hostName, gameId: msg.gameId, party: msg.party };
      g.myIndex = msg.party ? msg.party.myIndex : g.myIndex;
      g.status = 'connected'; g.error = '';
      clearTimeout(g.peerTimer); clearTimeout(g.bcTimer);
      S.screen = 'globby'; S.gameId = msg.gameId; renderApp();
      return;
    }
    if (msg.t === 'state') {
      if (msg.party) g.myIndex = msg.party.myIndex;
      if (msg.screen === 'waiting') {
        g.state = msg; g.gameId = null; S.gameId = null; g.status = 'connected';
        S.screen = 'gwait'; renderApp();
        return;
      }
      if (msg.screen === 'results') {
        g.state = msg; g.gameId = msg.gameId; g.status = 'connected'; S.screen = 'gresults'; g.lastKey = null; renderApp();
        return;
      }
      if (msg.screen === 'game') {
        const prevKey = g.state && g.state.screen === 'game' && g.state.gameId === msg.gameId ? g.state.key : null;
        if (prevKey === msg.key && S.screen === 'ggame' && g.gameId === msg.gameId) {
          // ta sama struktura ekranu – tylko aktualizacja danych (bez niszczenia DOM)
          g.state = msg; S.gs = msg.gs; return;
        }
        g.state = msg; g.lastKey = msg.key; g.gameId = msg.gameId; g.status = 'connected';
        S.gs = msg.gs; S.gameId = msg.gameId; S.screen = 'ggame'; S.guestDomStart = performance.now();
        closeModal(); renderApp();
        return;
      }
    }
  }
  function closeGuestNet(g, keepObject) {
    if (!g) return;
    clearTimeout(g.bcTimer); clearTimeout(g.peerTimer);
    try { if (g.transport === 'bc' && g.bc) g.bc.postMessage({ to: 'host', from: g.myCid, t: 'bye' }); else if (g.conn && g.conn.open) g.conn.send({ t: 'bye' }); } catch (e) {}
    const bc = g.bc, peer = g.peer, conn = g.conn;
    g.bc = null; g.peer = null; g.conn = null;
    setTimeout(() => { try { conn && conn.close(); } catch (e) {} try { peer && peer.destroy(); } catch (e) {} try { bc && bc.close(); } catch (e) {} }, 150);
    g.transport = null;
  }
  function guestFail(g, message) {
    if (S.guest !== g) return;
    g.status = 'error'; g.error = message;
    const bc = g.bc, peer = g.peer, conn = g.conn;
    clearTimeout(g.bcTimer); clearTimeout(g.peerTimer);
    g.bc = null; g.peer = null; g.conn = null;
    setTimeout(() => { try { conn && conn.close(); } catch (e) {} try { peer && peer.destroy(); } catch (e) {} try { bc && bc.close(); } catch (e) {} }, 150);
    g.transport = null;
    S.screen = 'gconnect'; renderApp(); playSound('wrong');
  }
  function guestClosed(g, message) {
    if (S.guest !== g) return;
    closeGuestNet(g);
    S.guest = null;
    resetToHome();
    toast(message || 'Pokój został zamknięty.');
  }
  function sendGuestAction(act) {
    const g = S.guest; if (!g) return;
    if (g.transport === 'bc' && g.bc) { g.bc.postMessage({ to: 'host', from: g.myCid, t: 'action', a: act }); }
    else if (g.conn && g.conn.open) { g.conn.send({ t: 'action', a: act }); }
    else toast('Brak połączenia z gospodarzem. Poczekaj chwilę…');
  }
  function leaveGuest(showToast) {
    const g = S.guest;
    if (g) closeGuestNet(g);
    S.guest = null; S.gs = null; S.gameId = null;
    resetToHome();
    if (showToast) toast('Opuściłeś(a) pokój.');
  }

  /* ================= formularze ================= */
  function submitSetup() {
    if (!S.modal || S.modal.type !== 'setup') return;
    const roomPick = !!S.modal.roomPick;
    const gameId = S.modal.gameId || (S.setup && S.setup.gameId);
    const st = S.setup || {};
    if (roomPick) {
      if (!S.party || S.party.players.length < (Games[gameId].minPlayers || 2)) { toast('Za mało graczy w pokoju, żeby zacząć tę grę.'); return; }
      playSound('ui'); startGame(gameId); return;
    }
    const names = [], avatars = [];
    const count = st.mode === 'room' ? 1 : st.count;
    for (let i = 0; i < count; i++) {
      const inp = document.querySelector(`[data-setup-name="${i}"]`);
      let nm = String(inp ? inp.value : (st.names[i] || '')).trim().slice(0, 16);
      if (!nm) nm = 'Gracz ' + (i + 1);
      names.push(nm); avatars.push(st.avatars[i]);
    }
    if (st.mode === 'room' && typeof window.Peer === 'undefined') { toast('Twoja przeglądarka nie obsługuje pokoi online. Zagrajcie na jednym telefonie.'); return; }
    const party = makeParty(count, names, avatars, st.mode);
    playSound('ui');
    if (st.mode === 'single') { closeModal(); S.party = party; S.party.mode = 'single'; startGame(st.gameId); }
    else { closeModal(); createHostRoom(party, st.gameId); }
  }
  function submitJoin() {
    if (!S.join) return;
    const codeInp = document.querySelector('[data-join-code]');
    const nameInp = document.querySelector('[data-join-name]');
    const code = String(codeInp ? codeInp.value : S.join.code || '').toUpperCase().replace(/[^A-Z]/g, '');
    const name = cleanName(nameInp ? nameInp.value : S.join.name);
    if (code.length !== 4) { S.modalError = 'Kod pokoju ma dokładnie 4 litery. Sprawdź go u gospodarza.'; renderModal(); playSound('wrong'); return; }
    S.modalError = '';
    S.join.code = code; S.join.name = name;
    joinRoom(code, name, S.join.avatar);
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e) { return false; }
  }
  function openInviteModal() {
    if (!S.room) return;
    const code = S.room.code, url = roomLink(code);
    S.modal = { type: 'invite' };
    const root = document.getElementById('modal-root');
    root.innerHTML = `<div class="modal-backdrop" data-backdrop><div class="modal invite-modal" role="dialog" aria-modal="true">
      <button class="modal-close" data-close-modal aria-label="Zamknij">✕</button>
      <span class="section-kicker">Twój pokój czeka</span><h2>Kod: <span class="invite-code">${code}</span></h2>
      <p class="modal-lead">Pokaż ten kod QR nowym graczom albo wyślij im link. Maksymalnie 3 graczy w pokoju.</p>
      <div class="qr-box invite-qr" id="invite-qr"></div>
      <div class="lcc-link"><span>${esc(url)}</span><button class="btn btn-sm btn-light" data-copy-link>Kopiuj link 📋</button></div>
      <div class="invite-roster">${S.party.players.map(p => `<span class="rp-player" style="--pc:${p.color};--ps:${p.soft}"><i>${esc(p.avatar)}</i>${esc(p.name)}</span>`).join('')}</div>
      <button class="btn btn-primary btn-lg btn-block" data-close-modal>Gotowe</button>
    </div></div>`;
    document.body.classList.add('has-modal');
    try {
      const box = document.getElementById('invite-qr');
      const qr = qrcode(0, 'M'); qr.addData(url); qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
      const svg = box.querySelector('svg'); if (svg) { svg.removeAttribute('width'); svg.removeAttribute('height'); }
    } catch (e) {}
  }
  function retryHostNet() {
    const room = S.room; if (!room) return;
    openHostPeer(room);
    toast('Próbuję ponownie połączyć pokój…');
  }

  /* ================= zdarzenia ================= */
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest('[data-press]'); if (!el || el.disabled) return;
    if (S.screen !== 'game' && S.screen !== 'ggame') return;
    e.preventDefault();
    let act;
    try { act = JSON.parse(el.dataset.press); } catch (err) { return; }
    if (act.type === 'shoot') act.pos = (typeof window.__penPos === 'number') ? window.__penPos : 0.5;
    el.classList.add('is-pressed'); setTimeout(() => el.classList.remove('is-pressed'), 90);
    if (S.screen === 'ggame') sendGuestAction(act);
    else dispatchHost(act, el.dataset.pi != null ? Number(el.dataset.pi) : 0);
  }, { passive: false });

  document.addEventListener('click', e => {
    const target = e.target;
    if (target.matches && target.matches('[data-backdrop]')) {
      if (S.modal && S.modal.type !== 'confirm') closeModal();
      return;
    }
    if (target.closest('[data-press]')) return;

    const closeEl = target.closest('[data-close-modal]');
    if (closeEl) {
      const scroll = closeEl.hasAttribute('data-scroll-games');
      closeModal(); playSound('ui');
      if (scroll) setTimeout(() => { const el = document.getElementById('biblioteka'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
      return;
    }
    const confirmEl = target.closest('[data-confirm-yes]');
    if (confirmEl) { const fn = S.modal && S.modal.confirm && S.modal.confirm.onYes; closeModal(); if (fn) fn(); return; }

    let el;
    if ((el = target.closest('[data-go-home]'))) {
      if (S.screen === 'home') { if (!S.room) window.scrollTo({ top: 0, behavior: 'smooth' }); else toast('Pokój jest otwarty – wybierz kolejną grę albo zamknij pokój.'); }
      else if (['game', 'lobby', 'results', 'gconnect', 'globby', 'ggame', 'gresults', 'gwait'].includes(S.screen)) handleExit();
      return;
    }
    if ((el = target.closest('[data-toggle-sound]'))) {
      S.muted = !S.muted; try { localStorage.setItem('impresownia_muted', S.muted ? '1' : '0'); } catch (err) {}
      C.renderTopbar(); if (!S.muted) playSound('ui'); return;
    }
    if ((el = target.closest('[data-open-join]'))) { openJoin(S.pendingRoom || ''); playSound('ui'); return; }
    if ((el = target.closest('[data-scroll-games]'))) { const b = document.getElementById('biblioteka'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if ((el = target.closest('[data-filter]'))) {
      S.filter = el.dataset.filter;
      const area = document.getElementById('library-area'); if (area) area.innerHTML = libraryHTML();
      playSound('ui'); return;
    }
    if ((el = target.closest('[data-open-setup]'))) { openSetup(el.dataset.openSetup); return; }
    if ((el = target.closest('[data-mode]'))) {
      const mode = el.dataset.mode;
      if (mode === 'single') { S.pendingRoom = null; if (S.room) { toast('Pokój jest otwarty – wybierz grę z biblioteki albo zamknij pokój.'); const b = document.getElementById('biblioteka'); if (b) b.scrollIntoView({ behavior: 'smooth' }); } else { toast('Wybierz grę – tryb „Jeden telefon” ustawisz w jej ustawieniach.'); const b = document.getElementById('biblioteka'); if (b) b.scrollIntoView({ behavior: 'smooth' }); } }
      else if (mode === 'room') { S.modal = { type: 'how' }; renderModal(); }
      else { const g = U.pick(GAMES); openSetup(g.id); }
      playSound('ui'); return;
    }
    if ((el = target.closest('[data-cycle-avatar]'))) {
      const idx = el.dataset.cycleAvatar;
      const cur = idx === 'join' ? S.join.avatar : S.setup.avatars[Number(idx)];
      const next = AVATARS[(AVATARS.indexOf(cur) + 1) % AVATARS.length];
      if (idx === 'join') S.join.avatar = next; else S.setup.avatars[Number(idx)] = next;
      el.textContent = next; playSound('pop'); return;
    }
    if ((el = target.closest('[data-count]'))) { if (el.disabled) return; S.setup.count = Number(el.dataset.count); renderModal(); playSound('ui'); return; }
    if ((el = target.closest('[data-setup-mode]'))) { S.setup.mode = el.dataset.setupMode; renderModal(); playSound('ui'); return; }
    if ((el = target.closest('[data-setup-start]'))) { if (!el.disabled) submitSetup(); return; }
    if ((el = target.closest('[data-join-submit]'))) { submitJoin(); return; }
    if ((el = target.closest('[data-retry-join]'))) { const code = S.guest ? S.guest.code : ''; if (S.guest) closeGuestNet(S.guest); S.guest = null; openJoin(code); return; }
    if ((el = target.closest('[data-copy-link]'))) {
      if (!S.room) return;
      copyText(roomLink(S.room.code)).then(ok => toast(ok ? 'Link do pokoju skopiowany! 📋' : 'Nie udało się skopiować – zaznacz link i skopiuj ręcznie.'));
      playSound('ui'); return;
    }
    if ((el = target.closest('[data-lobby-start]'))) {
      if (el.disabled) return;
      const n = S.party ? S.party.players.length : 0, need = Games[S.gameId].minPlayers || 2;
      if (n < need) { toast('Potrzebujecie jeszcze co najmniej jednego gracza.'); return; }
      playSound('ui'); startGame(S.gameId); return;
    }
    if ((el = target.closest('[data-cancel-lobby]'))) { handleExit(); return; }
    if ((el = target.closest('[data-net-retry]'))) { retryHostNet(); return; }
    if ((el = target.closest('[data-room-invite]'))) { openInviteModal(); playSound('ui'); return; }
    if ((el = target.closest('[data-room-close]'))) { openConfirm('🚪', 'Zamknąć pokój?', 'Wszyscy goście wrócą na stronę główną, a kod pokoju przestanie działać.', 'Zamknij pokój', 'Wracam', () => closeRoom(true)); return; }
    if ((el = target.closest('[data-rematch]'))) { rematch(); return; }
    if ((el = target.closest('[data-change-game]'))) { playSound('ui'); afterChangeGame(); return; }
    if ((el = target.closest('[data-exit-game]'))) { handleExit(); return; }
    if ((el = target.closest('[data-toggle-card]'))) {
      const card = document.getElementById(el.dataset.toggleCard);
      if (card) { card.classList.add('is-open'); playSound('pop'); }
      return;
    }
    if ((el = target.closest('[data-pct-confirm]'))) {
      const panel = el.closest('.pct-panel'); const range = panel ? panel.querySelector('[data-pct-range]') : null;
      const value = range ? Number(range.value) : 50;
      if (S.screen === 'ggame') sendGuestAction({ type: 'guess', value });
      else { S.ui.pctDraft = null; dispatchHost({ type: 'guess', value }, Number(el.dataset.pctConfirm) || 0); }
      playSound('pop'); return;
    }
    if ((el = target.closest('[data-act]'))) {
      if (el.disabled) return;
      let act; try { act = JSON.parse(el.dataset.act); } catch (err) { return; }
      if (S.screen === 'ggame') sendGuestAction(act);
      else if (S.screen === 'game') dispatchHost(act, el.dataset.pi != null ? Number(el.dataset.pi) : 0);
      return;
    }
  });

  document.addEventListener('input', e => {
    const t = e.target;
    if (t.matches && t.matches('[data-setup-name]')) { if (S.setup) S.setup.names[Number(t.dataset.setupName)] = t.value; return; }
    if (t.matches && t.matches('[data-join-code]')) {
      const v = t.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
      if (t.value !== v) t.value = v;
      if (S.join) S.join.code = v; return;
    }
    if (t.matches && t.matches('[data-join-name]')) { if (S.join) S.join.name = t.value; return; }
    if (t.matches && t.matches('[data-pct-range]')) {
      const panel = t.closest('.pct-panel'); const disp = panel ? panel.querySelector('[data-pct-display]') : null;
      if (disp) disp.textContent = t.value;
      if (S.screen === 'game') S.ui.pctDraft = Number(t.value);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && S.modal && S.modal.type !== 'confirm') { closeModal(); }
    if (e.key === 'Enter' && S.modal && S.modal.type === 'join') { e.preventDefault(); submitJoin(); }
    if (e.key === 'Enter' && S.modal && S.modal.type === 'setup' && e.target.matches && e.target.matches('[data-setup-name]')) { e.preventDefault(); submitSetup(); }
  });

  window.addEventListener('pagehide', () => {
    try {
      if (S.room && S.room.bc) { S.room.bc.postMessage({ to: '*', from: 'host', t: 'closed', message: 'Gospodarz zamknął pokój.' }); }
      if (S.guest && S.guest.transport === 'bc' && S.guest.bc) S.guest.bc.postMessage({ to: 'host', from: S.guest.myCid, t: 'bye' });
      if (S.guest && S.guest.conn && S.guest.conn.open) S.guest.conn.send({ t: 'bye' });
    } catch (e) {}
  });

  /* ================= start aplikacji ================= */
  function boot() {
    try {
      const params = new URLSearchParams(location.search);
      const room = (params.get('room') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
      if (room.length === 4) S.pendingRoom = room;
    } catch (e) {}
    renderApp();
    const first = U.pick(GAMES); // nic nie robimy – tylko rozgrzewka danych
    requestAnimationFrame(C.uiLoop);
    if (S.pendingRoom) { openJoin(S.pendingRoom); S.pendingRoom = null; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  Object.assign(C, { broadcastState, broadcastWaiting, broadcastLobby, closeRoom, leaveGuest, joinRoom, createHostRoom, sendGuestAction, submitSetup, submitJoin });
  window.__App = { S, startGame, createHostRoom, joinRoom, closeRoom, leaveGuest, handleExit, rematch, afterChangeGame, resetToHome, renderApp, broadcastState, dispatchHost, submitSetup, submitJoin, openSetup, openJoin, openInviteModal, sendGuestAction, openConfirm };
})();
