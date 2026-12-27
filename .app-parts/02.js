
  /* ============================================================
     Stan i zapis (localStorage)
     ============================================================ */
  function freshModeStats() {
    const stats = {};
    MODES.forEach(m => { stats[m.id] = { played: 0, correct: 0, total: 0, best: 0 }; });
    return stats;
  }
  function freshState() {
    return {
      version: 1, xp: 0, total: 0, correct: 0, bestCombo: 0,
      viewed: [], masteryEl: {}, masteryCp: {}, mistakesEl: {}, mistakesCp: {},
      modeStats: freshModeStats(), achievements: {}, sound: true,
      daily: { date: '', answered: 0, correct: 0, goal: DAILY_GOAL },
      dailyBest: 0, dayStreak: 0, bestDayStreak: 0, lastActiveDate: '',
      perfectRounds: 0, flawless: 0, typeCorrect: 0, findCorrect: 0,
      challengeCorrect: 0, formulaCorrect: 0, pairsCompleted: 0
    };
  }
  function nonNegInt(value, fallback = 0) {
    return Number.isFinite(Number(value)) ? Math.max(0, Math.floor(Number(value))) : fallback;
  }
  function normalizeState(raw) {
    const base = freshState();
    if (!raw || typeof raw !== 'object') return base;
    ['xp', 'total', 'correct', 'bestCombo', 'dailyBest', 'dayStreak', 'bestDayStreak',
      'perfectRounds', 'flawless', 'typeCorrect', 'findCorrect', 'challengeCorrect',
      'formulaCorrect', 'pairsCompleted'].forEach(key => { base[key] = nonNegInt(raw[key], 0); });
    if (base.correct > base.total) base.total = base.correct;
    base.sound = raw.sound !== false;
    if (Array.isArray(raw.viewed)) {
      base.viewed = Array.from(new Set(raw.viewed.map(Number).filter(z => !!BY_Z[z])));
    }
    if (raw.daily && typeof raw.daily === 'object') {
      base.daily.answered = nonNegInt(raw.daily.answered, 0);
      base.daily.correct = Math.min(nonNegInt(raw.daily.correct, 0), base.daily.answered);
      base.daily.date = typeof raw.daily.date === 'string' ? raw.daily.date : '';
    }
    base.lastActiveDate = typeof raw.lastActiveDate === 'string' ? raw.lastActiveDate : '';
    if (raw.masteryEl && typeof raw.masteryEl === 'object') {
      Object.keys(raw.masteryEl).forEach(z => {
        const n = nonNegInt(raw.masteryEl[z], 0);
        if (BY_Z[Number(z)] && n > 0) base.masteryEl[Number(z)] = Math.min(3, n);
      });
    }
    if (raw.masteryCp && typeof raw.masteryCp === 'object') {
      Object.keys(raw.masteryCp).forEach(f => {
        const n = nonNegInt(raw.masteryCp[f], 0);
        if (COMPOUND_BY_F[f] && n > 0) base.masteryCp[f] = Math.min(3, n);
      });
    }
    if (raw.mistakesEl && typeof raw.mistakesEl === 'object') {
      Object.keys(raw.mistakesEl).forEach(z => {
        const n = nonNegInt(raw.mistakesEl[z], 0);
        if (BY_Z[Number(z)] && n > 0) base.mistakesEl[Number(z)] = n;
      });
    }
    if (raw.mistakesCp && typeof raw.mistakesCp === 'object') {
      Object.keys(raw.mistakesCp).forEach(f => {
        const n = nonNegInt(raw.mistakesCp[f], 0);
        if (COMPOUND_BY_F[f] && n > 0) base.mistakesCp[f] = n;
      });
    }
    if (raw.modeStats && typeof raw.modeStats === 'object') {
      MODES.forEach(m => {
        const src = raw.modeStats[m.id];
        if (!src || typeof src !== 'object') return;
        base.modeStats[m.id] = {
          played: nonNegInt(src.played, 0), correct: nonNegInt(src.correct, 0),
          total: nonNegInt(src.total, 0), best: nonNegInt(src.best, 0)
        };
      });
    }
    if (raw.achievements && typeof raw.achievements === 'object') {
      ACHIEVEMENTS.forEach(a => {
        if (raw.achievements[a.id]) base.achievements[a.id] = Number(raw.achievements[a.id]) || true;
      });
    }
    return base;
  }
  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? normalizeState(JSON.parse(raw)) : freshState();
    } catch (err) {
      return freshState();
    }
  }
  function saveState() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) { /* brak dostępu do localStorage */ }
  }
  function ensureDaily(withActivity = false) {
    const today = dateKey();
    if (!state.daily || state.daily.date !== today) {
      state.daily = { date: today, answered: 0, correct: 0, goal: DAILY_GOAL };
    } else {
      state.daily.goal = DAILY_GOAL;
    }
    if (withActivity) {
      if (state.lastActiveDate !== today) {
        state.dayStreak = state.lastActiveDate === yesterdayKey() ? Math.max(1, state.dayStreak + 1) : 1;
        state.lastActiveDate = today;
        if (state.dayStreak > state.bestDayStreak) state.bestDayStreak = state.dayStreak;
      } else if (state.dayStreak < 1) {
        state.dayStreak = 1;
      }
    }
  }
  function currentStreak() {
    const today = dateKey();
    if (state.lastActiveDate === today || state.lastActiveDate === yesterdayKey()) return state.dayStreak || 0;
    return 0;
  }
  function touchDaily(isCorrect) {
    ensureDaily(true);
    state.daily.answered++;
    if (isCorrect) state.daily.correct++;
    if (state.daily.answered > state.dailyBest) state.dailyBest = state.daily.answered;
  }
  function addXp(amount, opts = {}) {
    amount = Math.round(Number(amount) || 0);
    if (!amount) return 0;
    const before = levelFromXp(state.xp);
    state.xp += amount;
    const after = levelFromXp(state.xp);
    if (after > before && !opts.silent) {
      playSound('level');
      showToast({
        title: 'Nowy poziom!', name: `Poziom ${after} — ${titleForLevel(after)}`,
        desc: 'Awansowałeś wyżej! Kolejne tryby i osiągnięcia czekają.', icon: 'bolt', type: 'ach'
      });
    }
    return amount;
  }

  let state = loadState();
  let currentView = 'home';
  let setup = null;
  let tableTiles = [];
  let lastTableMatches = [];
  let lastFocused = null;
  let modalPausesGame = false;
  let toastQuietUntil = 0;

  /* ============================================================
     Toasty, dźwięk, pasek górny
     ============================================================ */
  function showToast({ title, name, desc = '', icon = 'spark', type = '', duration = 4000 }) {
    const root = $('#toast-root');
    if (!root) return;
    if (Date.now() < toastQuietUntil && type !== 'ach') return;
    while (root.children.length >= 3) root.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'ach' ? ' ach' : '');
    el.setAttribute('role', 'status');
    el.innerHTML = `<span class="toast-ico">${ic(icon)}</span><div><div class="toast-title">${esc(title)}</div>` +
      `<div class="toast-name">${esc(name)}</div>${desc ? `<div class="toast-desc">${esc(desc)}</div>` : ''}</div>`;
    root.appendChild(el);
    window.setTimeout(() => {
      el.classList.add('out');
      window.setTimeout(() => el.remove(), 320);
    }, duration);
  }

  let audioCtx = null;
  function getAudio() {
    if (!state.sound) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (err) { return null; }
  }
  function tone(ctx, freq, start, dur, type = 'sine', vol = 0.045) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.04);
  }
  function playSound(kind) {
    const ctx = getAudio();
    if (!ctx) return;
    const t = ctx.currentTime;
    if (kind === 'click') { tone(ctx, 620, t, 0.045, 'sine', 0.025); }
    else if (kind === 'flip') { tone(ctx, 460, t, 0.05, 'triangle', 0.03); tone(ctx, 620, t + 0.045, 0.055, 'triangle', 0.025); }
    else if (kind === 'correct') { [659.25, 880, 1108.73].forEach((f, i) => tone(ctx, f, t + i * 0.075, 0.17, 'sine', 0.045)); }
    else if (kind === 'wrong') { tone(ctx, 196, t, 0.2, 'sawtooth', 0.026); tone(ctx, 155.56, t + 0.12, 0.24, 'sawtooth', 0.022); }
    else if (kind === 'win') { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(ctx, f, t + i * 0.1, 0.26, 'sine', 0.05)); }
    else if (kind === 'level') { [783.99, 987.77, 1174.66].forEach((f, i) => tone(ctx, f, t + i * 0.1, 0.26, 'triangle', 0.05)); }
    else if (kind === 'ach') { tone(ctx, 880, t, 0.13, 'sine', 0.045); tone(ctx, 1318.5, t + 0.11, 0.25, 'sine', 0.045); }
  }
  function updateSoundButton() {
    const btn = $('#sound-btn');
    if (!btn) return;
    btn.innerHTML = ic(state.sound ? 'volume' : 'volume-x');
    btn.setAttribute('aria-pressed', String(state.sound));
    btn.title = state.sound ? 'Wyłącz dźwięk' : 'Włącz dźwięk';
    btn.classList.toggle('is-muted', !state.sound);
  }
  function toggleSound() {
    state.sound = !state.sound;
    saveState();
    updateSoundButton();
    if (state.sound) playSound('click');
    showToast({
      title: 'Dźwięk', name: state.sound ? 'Włączony' : 'Wyłączony',
      desc: state.sound ? 'Efekty dźwiękowe znów będą słyszalne.' : 'Gra działa teraz w ciszy.', icon: state.sound ? 'volume' : 'volume-x', duration: 1800
    });
  }
  function updateTopbar() {
    const level = levelFromXp(state.xp);
    const el = $('#top-level');
    if (el) el.textContent = String(level);
  }
  function closeModal(restoreFocus = true) {
    const root = $('#modal-root');
    if (!root) return;
    const had = root.childElementCount > 0;
    root.innerHTML = '';
    document.body.classList.remove('modal-open');
    if (had && modalPausesGame) {
      modalPausesGame = false;
      resumeGame();
    }
    if (restoreFocus && lastFocused && lastFocused.isConnected) {
      try { lastFocused.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    }
    lastFocused = null;
  }
  function mountModal(html, focusSelector = '[data-modal-close]') {
    const root = $('#modal-root');
    lastFocused = document.activeElement;
    root.innerHTML = html;
    document.body.classList.add('modal-open');
    window.setTimeout(() => {
      const el = root.querySelector(focusSelector);
      if (el && el.isConnected) { try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
    }, 40);
  }
