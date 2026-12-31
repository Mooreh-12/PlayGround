/* NEONOWY KURIER — statystyki, rankingi i historia wyścigów */
(function () {
  'use strict';
  const NK = window.NK;
  if (!NK) return;

  const PROFILE_KEY = 'neonowy-kurier-profile-v1';
  const BOARD_KEY = 'neonowy-kurier-leaderboard-v1';
  const HISTORY_KEY = 'neonowy-kurier-history-v1';
  const NAME_KEY = 'neonowy-kurier-name-v1';
  const MAX_BOARD = 10;
  const MAX_HISTORY = 12;

  const defaultProfile = () => ({
    races: 0,
    finished: 0,
    wins: 0,
    losses: 0,
    dnfs: 0,
    onlineRaces: 0,
    onlineWins: 0,
    bestTime: 0,
    bestSolo: 0,
    bestOnline: 0,
    bestScore: 0,
    topSpeed: 0,
    totalDist: 0,
    sectors: 0
  });

  let profile = defaultProfile();
  let board = [];
  let history = [];
  let open = false;
  let activeTab = 'stats';
  let bound = false;

  const $ = (id) => document.getElementById(id);

  function fmtTime(sec, digits = 3) {
    if (NK.U && typeof NK.U.fmtTime === 'function') return NK.U.fmtTime(sec, digits);
    const n = Math.max(0, Number(sec) || 0);
    return `${n.toFixed(digits)} s`;
  }

  function fmtNum(n) {
    if (NK.U && typeof NK.U.fmt === 'function') return NK.U.fmt(Math.max(0, Math.floor(Number(n) || 0)));
    return String(Math.max(0, Math.floor(Number(n) || 0)));
  }

  function fmtDate(ts) {
    const d = new Date(Number(ts) || Date.now());
    try {
      return d.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' }) + ' ' +
        d.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '—';
    }
  }

  function vehicleName(id) {
    if (NK.vehicles && typeof NK.vehicles.get === 'function') {
      const v = NK.vehicles.get(id);
      if (v && v.name) return v.name;
    }
    return 'Pojazd';
  }

  function currentName() {
    try {
      const raw = localStorage.getItem(NAME_KEY);
      if (raw) return String(raw).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 18) || 'Kurier';
    } catch (e) { /* ignore */ }
    if (NK.online && typeof NK.online.getName === 'function') return NK.online.getName() || 'Kurier';
    return 'Kurier';
  }

  function cleanInt(v, max = 1e12) {
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.min(max, n);
  }

  function normalizeProfile(raw) {
    const p = defaultProfile();
    if (!raw || typeof raw !== 'object') return p;
    p.races = Math.floor(cleanInt(raw.races));
    p.finished = Math.floor(cleanInt(raw.finished));
    p.wins = Math.floor(cleanInt(raw.wins));
    p.losses = Math.floor(cleanInt(raw.losses));
    p.dnfs = Math.floor(cleanInt(raw.dnfs));
    p.onlineRaces = Math.floor(cleanInt(raw.onlineRaces));
    p.onlineWins = Math.floor(cleanInt(raw.onlineWins));
    p.bestTime = cleanInt(raw.bestTime, 1e6);
    p.bestSolo = cleanInt(raw.bestSolo, 1e6);
    p.bestOnline = cleanInt(raw.bestOnline, 1e6);
    p.bestScore = Math.floor(cleanInt(raw.bestScore, 1e9));
    p.topSpeed = cleanInt(raw.topSpeed, 3);
    p.totalDist = Math.floor(cleanInt(raw.totalDist, 1e9));
    p.sectors = Math.floor(cleanInt(raw.sectors, 1e6));
    return p;
  }

  function normalizeEntry(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const time = Number(raw.time);
    if (!Number.isFinite(time) || time <= 0 || time > 3600) return null;
    return {
      time: Math.round(time * 1000) / 1000,
      score: Math.floor(cleanInt(raw.score, 1e9)),
      dist: Math.floor(cleanInt(raw.dist, 1e6)),
      vehicleId: typeof raw.vehicleId === 'string' ? raw.vehicleId : 'bike',
      name: String(raw.name || 'Kurier').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 18) || 'Kurier',
      mode: raw.mode === 'online' ? 'online' : 'solo',
      date: cleanInt(raw.date, 4e12)
    };
  }

  function load() {
    try {
      const rawP = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
      profile = normalizeProfile(rawP);
    } catch (e) { profile = defaultProfile(); }
    try {
      const rawB = JSON.parse(localStorage.getItem(BOARD_KEY) || '[]');
      board = Array.isArray(rawB) ? rawB.map(normalizeEntry).filter(Boolean) : [];
      board.sort((a, b) => a.time - b.time);
      board = board.slice(0, MAX_BOARD);
    } catch (e) { board = []; }
    try {
      const rawH = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      history = Array.isArray(rawH) ? rawH.filter((x) => x && typeof x === 'object').slice(0, MAX_HISTORY) : [];
    } catch (e) { history = []; }
  }

  function save() {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch (e) { /* ignore */ }
    try { localStorage.setItem(BOARD_KEY, JSON.stringify(board)); } catch (e) { /* ignore */ }
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (e) { /* ignore */ }
  }

  // info: { mode:'solo'|'online', result:'win'|'loss'|'draw'|'finish'|'dnf', time, score, dist, topSpeed, sectors, vehicleId, opponent, name }
  function recordRace(info = {}) {
    const mode = info.mode === 'online' ? 'online' : 'solo';
    const dnf = info.dnf === true || info.result === 'dnf';
    const result = info.result || (dnf ? 'dnf' : 'finish');
    const time = cleanInt(info.time, 1e5);
    const score = Math.floor(cleanInt(info.score, 1e9));
    const dist = Math.floor(cleanInt(info.dist, 1e6));
    const topSpeed = cleanInt(info.topSpeed, 3);
    const sectors = Math.floor(cleanInt(info.sectors, 1e3));
    const vehicleId = typeof info.vehicleId === 'string' ? info.vehicleId : 'bike';
    const name = String(info.name || currentName()).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 18) || 'Kurier';
    const opponent = String(info.opponent || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 18);

    profile.races++;
    if (!dnf) profile.finished++;
    if (score > profile.bestScore) profile.bestScore = score;
    if (topSpeed > profile.topSpeed) profile.topSpeed = topSpeed;
    profile.totalDist += dist;
    profile.sectors += sectors;

    if (mode === 'online') {
      profile.onlineRaces++;
      if (result === 'win') {
        profile.wins++;
        profile.onlineWins++;
      } else if (result === 'loss' || dnf) {
        profile.losses++;
      }
    }
    if (dnf) profile.dnfs++;
    if (!dnf && time > 0) {
      if (!profile.bestTime || time < profile.bestTime) profile.bestTime = time;
      if (mode === 'solo') {
        if (!profile.bestSolo || time < profile.bestSolo) profile.bestSolo = time;
      } else if (!profile.bestOnline || time < profile.bestOnline) {
        profile.bestOnline = time;
      }
    }

    let rank = 0;
    let newRecord = false;
    if (!dnf && time > 0) {
      const entry = { time: Math.round(time * 1000) / 1000, score, dist, vehicleId, name, mode, date: Date.now() };
      const prevBest = board.length ? board[0].time : Infinity;
      board.push(entry);
      board.sort((a, b) => a.time - b.time || b.score - a.score || b.date - a.date);
      board = board.slice(0, MAX_BOARD);
      const idx = board.indexOf(entry);
      if (idx >= 0) rank = idx + 1;
      newRecord = entry.time < prevBest;
    }

    history.unshift({
      date: Date.now(),
      mode,
      result,
      opponent,
      time: Math.round(time * 1000) / 1000,
      score,
      dist,
      vehicleId,
      dnf
    });
    history = history.slice(0, MAX_HISTORY);

    save();
    render();
    if (NK.online && typeof NK.online.onStatsChange === 'function') NK.online.onStatsChange();
    return { rank, newRecord, bestTime: profile.bestTime };
  }

  function getProfile() { return { ...profile }; }
  function getBoard() { return board.slice(); }
  function getHistory() { return history.slice(); }
  function getCompact() {
    return {
      races: profile.races,
      wins: profile.wins,
      bestTime: profile.bestTime || 0
    };
  }

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function winRate() {
    const total = profile.wins + profile.losses;
    if (!total) return '—';
    return `${Math.round((profile.wins / total) * 100)}%`;
  }

  function renderStatsTab() {
    const el = $('statsTabStats');
    if (!el) return;
    const items = [
      ['Rozegrane wyścigi', fmtNum(profile.races), 'Wszystkie starty · solo i 1v1'],
      ['Ukończone', fmtNum(profile.finished), 'Dojechane do mety'],
      ['Wygrane 1v1', fmtNum(profile.wins), `Skuteczność: ${winRate()}`],
      ['Porażki 1v1', fmtNum(profile.losses), 'W tym DNF i poddania'],
      ['Najlepszy czas', profile.bestTime ? fmtTime(profile.bestTime) : '—', profile.bestSolo ? `Solo: ${fmtTime(profile.bestSolo)}` : 'Brak ukończonego biegu'],
      ['Rekord punktów', fmtNum(profile.bestScore), 'Najlepszy wynik punktowy'],
      ['Prędkość maks.', profile.topSpeed ? `${Math.round(profile.topSpeed * 3.6)} km/h` : '—', 'Najwyższa zmierzona prędkość'],
      ['Łączny dystans', `${fmtNum(profile.totalDist)} m`, `${fmtNum(profile.sectors)} zaliczonych sektorów`]
    ];
    el.innerHTML = `<div class="stats-grid">${items.map((it) => `
      <div class="stat-card">
        <span>${esc(it[0])}</span>
        <b>${esc(it[1])}</b>
        <small>${esc(it[2])}</small>
      </div>`).join('')}</div>`;
  }

  function renderRankTab() {
    const el = $('statsTabRank');
    if (!el) return;
    let localHtml;
    if (!board.length) {
      localHtml = '<div class="stats-empty">Brak wyników. Ukończ wyścig na czas, aby otworzyć ranking.</div>';
    } else {
      localHtml = `<div class="rank-list">${board.map((e, i) => `
        <div class="rank-row${i === 0 ? ' is-top' : ''}">
          <span class="rank-pos">${i + 1}</span>
          <span class="rank-main">
            <b>${esc(e.name)}</b>
            <small>${esc(e.mode === 'online' ? '1v1' : 'solo')} · ${esc(vehicleName(e.vehicleId))} · ${fmtNum(e.score)} pkt</small>
          </span>
          <span class="rank-time">${esc(fmtTime(e.time))}</span>
        </div>`).join('')}</div>`;
    }

    let online = [];
    try {
      if (NK.online && typeof NK.online.getRanking === 'function') online = NK.online.getRanking();
    } catch (e) { online = []; }
    let onlineHtml;
    if (!online.length) {
      onlineHtml = '<div class="stats-empty">Brak innych kierowców w pokoju online. Otwórz drugą kartę lub zaproś znajomego.</div>';
    } else {
      onlineHtml = `<div class="rank-list">${online.map((p, i) => `
        <div class="rank-row${p.self ? ' is-self' : ''}${i === 0 ? ' is-top' : ''}">
          <span class="rank-pos">${i + 1}</span>
          <span class="rank-main">
            <b>${esc(p.name)}${p.self ? ' (Ty)' : ''}</b>
            <small>${esc(vehicleName(p.vehicleId))} · ${fmtNum(p.wins)} W / ${fmtNum(p.races)} wyścigów</small>
          </span>
          <span class="rank-time">${p.bestTime ? esc(fmtTime(p.bestTime)) : '—'}</span>
        </div>`).join('')}</div>`;
    }

    el.innerHTML = `
      <div class="stats-section">
        <div class="stats-section__head"><span>RANKING CZASU · TOP ${MAX_BOARD}</span><small>zapisany lokalnie</small></div>
        ${localHtml}
      </div>
      <div class="stats-section">
        <div class="stats-section__head"><span>RANKING ONLINE</span><small>aktywni kierowcy</small></div>
        ${onlineHtml}
      </div>`;
  }

  function renderHistoryTab() {
    const el = $('statsTabHistory');
    if (!el) return;
    if (!history.length) {
      el.innerHTML = '<div class="stats-empty">Historia jest pusta. Rozegraj pierwszy wyścig solo lub 1v1.</div>';
      return;
    }
    const label = (h) => {
      if (h.dnf) return ['DNF', 'is-lose'];
      if (h.mode === 'solo') return ['META', 'is-finish'];
      if (h.result === 'win') return ['WYGRANA', 'is-win'];
      if (h.result === 'loss') return ['PORAŻKA', 'is-lose'];
      return ['REMIS', 'is-draw'];
    };
    el.innerHTML = `<div class="history-list">${history.map((h) => {
      const [txt, cls] = label(h);
      const modeTxt = h.mode === 'online' ? (h.opponent ? `1v1 vs ${esc(h.opponent)}` : '1v1') : 'Czasówka solo';
      return `<div class="history-row">
        <span class="history-badge ${cls}">${txt}</span>
        <span class="history-main">
          <b>${modeTxt}</b>
          <small>${esc(vehicleName(h.vehicleId))} · ${h.time ? esc(fmtTime(h.time)) : '—'} · ${fmtNum(h.score)} pkt · ${esc(fmtDate(h.date))}</small>
        </span>
      </div>`;
    }).join('')}</div>`;
  }

  function render() {
    updateTabs();
    renderStatsTab();
    renderRankTab();
    renderHistoryTab();
  }

  function updateTabs() {
    const screen = $('statsScreen');
    if (!screen) return;
    screen.querySelectorAll('[data-stats-tab]').forEach((btn) => {
      const on = btn.dataset.statsTab === activeTab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    [['stats', 'statsTabStats'], ['rank', 'statsTabRank'], ['history', 'statsTabHistory']].forEach(([tab, id]) => {
      const el = $(id);
      if (!el) return;
      const on = tab === activeTab;
      el.classList.toggle('is-hidden', !on);
      el.setAttribute('aria-hidden', String(!on));
    });
  }

  function openModal(tab) {
    const screen = $('statsScreen');
    if (!screen) return;
    if (tab) activeTab = tab;
    load();
    open = true;
    render();
    screen.classList.remove('is-hidden');
    screen.setAttribute('aria-hidden', 'false');
    if ('inert' in screen) screen.inert = false;
    setTimeout(() => {
      const btn = $('statsCloseBtn');
      try { if (btn) btn.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }, 60);
  }

  function closeModal() {
    const screen = $('statsScreen');
    if (!screen || !open) return;
    open = false;
    screen.classList.add('is-hidden');
    screen.setAttribute('aria-hidden', 'true');
    if ('inert' in screen) screen.inert = true;
    const trigger = $('statsBtn');
    if (trigger) {
      try { trigger.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
  }

  function init() {
    load();
    if (bound) return;
    bound = true;
    const btn = $('statsBtn');
    if (btn) btn.addEventListener('click', () => {
      if (NK.audio) NK.audio.unlock();
      openModal('stats');
    });
    const close = $('statsCloseBtn');
    if (close) close.addEventListener('click', closeModal);
    const screen = $('statsScreen');
    if (screen) {
      screen.addEventListener('click', (e) => {
        if (e.target === screen) closeModal();
      });
      screen.querySelectorAll('[data-stats-tab]').forEach((tab) => {
        tab.addEventListener('click', () => {
          activeTab = tab.dataset.statsTab;
          render();
          if (NK.audio) NK.audio.click();
        });
      });
    }
    window.addEventListener('keydown', (e) => {
      if (!open) return;
      if (e.code === 'Escape' || e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeModal();
      }
    }, true);
  }

  load();

  NK.stats = {
    init,
    open: openModal,
    close: closeModal,
    isOpen: () => open,
    recordRace,
    render,
    getProfile,
    getBoard,
    getHistory,
    getCompact
  };
})();
