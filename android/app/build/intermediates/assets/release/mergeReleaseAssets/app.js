/* ChemioMistrz — logika gry, nauki i postępów */
(function () {
  'use strict';

  const D = window.CHEM_DATA;
  if (!D) { console.error('ChemioMistrz: brak danych CHEM_DATA.'); return; }
  const {
    CATEGORIES, ELEMENTS, BY_Z, COMPOUND_CATS, COMPOUNDS, COMPOUND_BY_F,
    MODES, MODE_BY_ID, ELEMENT_PRESETS, COMPOUND_PRESETS, ACHIEVEMENTS,
    LEVEL_TITLES, levelFromXp, xpForLevel, formulaHtml, formatMass
  } = D;

  const X = window.CHEM_EXTRAS || {};
  const CHEMISTS = Array.isArray(X.CHEMISTS) ? X.CHEMISTS : [];
  const DISCOVERY = X.DISCOVERY && typeof X.DISCOVERY === 'object' ? X.DISCOVERY : {};
  const FACTS = Array.isArray(X.FACTS) ? X.FACTS : [];
  const ATOM_FALLBACK_ZS = [1, 2, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 26, 29, 79];
  const ATOMS = (Array.isArray(X.ATOMS) && X.ATOMS.length ? X.ATOMS : ATOM_FALLBACK_ZS.map(z => ({ z })))
    .filter(a => a && BY_Z[a.z])
    .map(a => Object.assign({ tagline: BY_Z[a.z].fact, desc: BY_Z[a.z].fact }, a));
  const ATOM_BY_Z = {};
  ATOMS.forEach(a => { ATOM_BY_Z[a.z] = a; });
  const RARITIES = {
    legendary: { id: 'legendary', name: 'Legendarny', adj: 'legendarny', short: 'leg.', color: '#fbbf24', icon: 'star', rank: 3, mistakes: 0, rule: '0 błędów' },
    elite: { id: 'elite', name: 'Elitarny', adj: 'elitarny', short: 'elit.', color: '#a78bfa', icon: 'medal', rank: 2, mistakes: 1, rule: '1 błąd' },
    unique: { id: 'unique', name: 'Unikatowy', adj: 'unikatowy', short: 'unik.', color: '#38bdf8', icon: 'spark', rank: 1, mistakes: 2, rule: '2 błędy' }
  };
  const RARITY_ORDER = ['unique', 'elite', 'legendary'];
  const IDLE = {
    intervalMs: 30000,
    maxOfflineMs: 8 * 60 * 60 * 1000,
    maxPending: 12,
    maxEnergy: 99,
    energyByRarity: { unique: 1, elite: 2, legendary: 3 },
    rarityWeights: [{ id: 'unique', w: 72 }, { id: 'elite', w: 22 }, { id: 'legendary', w: 6 }]
  };
  const CHEMIST_BY_ID = {};
  CHEMISTS.forEach(c => { CHEMIST_BY_ID[c.id] = c; });
  const CHEMIST_RELATED_ELEMENTS = {
    mendeleev: [101], pierre: [84, 88], oganessian: [118], meitner: [91, 109],
    rutherford: [104], kirchhoff: [37, 55], lavoisier: [1, 7, 8]
  };

  const STORAGE_KEY = 'chemiomistrz.v1';
  const ROUND_LENGTH = 10;
  const ARCADE_TIME = 60;
  const DAILY_GOAL = 20;
  const ACHIEVEMENT_XP = 25;
  const VALID_VIEWS = ['home', 'table', 'discoverers', 'modes', 'formulas', 'atoms', 'progress', 'game'];
  const STATE_COLORS = { 'gaz': '#38bdf8', 'ciecz': '#a78bfa', 'ciało stałe': '#fbbf24' };
  const STATE_LABELS = { 'gaz': 'Gazy', 'ciecz': 'Ciecze', 'ciało stałe': 'Ciała stałe' };
  const BLOCK_COLORS = { s: '#f87171', p: '#38bdf8', d: '#fbbf24', f: '#a78bfa' };
  const MASTERY_COLORS = ['#475569', '#0e7490', '#0d9488', '#16a34a'];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ============================================================
     Pomocnicze
     ============================================================ */
  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ESC_MAP[ch]);
  }
  function ic(name, extraClass = '') {
    return `<svg class="icon${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  }
  function norm(value) {
    return String(value == null ? '' : value).toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
  }
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function pickN(pool, n) {
    if (!pool.length) return [];
    let out = [];
    let guard = 0;
    while (out.length < n && guard < 100) {
      guard++;
      const batch = shuffle(pool);
      if (out.length && batch.length > 1 && batch[0] === out[out.length - 1]) {
        [batch[0], batch[1]] = [batch[1], batch[0]];
      }
      out = out.concat(batch);
    }
    return out.slice(0, n);
  }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function dateKey(d = new Date()) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
  function yesterdayKey() { const d = new Date(); d.setDate(d.getDate() - 1); return dateKey(d); }
  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${pad2(s % 60)}`;
  }
  function plural(n, one, few, many) {
    if (n === 1) return one;
    const d = n % 10, h = n % 100;
    if (d >= 2 && d <= 4 && !(h >= 12 && h <= 14)) return few;
    return many;
  }
  function titleForLevel(level) {
    return LEVEL_TITLES[Math.min(Math.max(1, level), LEVEL_TITLES.length) - 1] || 'Nowicjusz';
  }
  function xpInfo() {
    const level = levelFromXp(state.xp);
    const cur = xpForLevel(level), next = xpForLevel(level + 1);
    const span = Math.max(1, next - cur), into = Math.max(0, state.xp - cur);
    return {
      level, title: titleForLevel(level), cur, next, into, nextXp: next,
      pct: Math.min(100, Math.round(into / span * 100)),
      remaining: Math.max(0, next - state.xp)
    };
  }

  /* ============================================================
     Ikony SVG (sprite)
     ============================================================ */
  const SPRITE = `<svg class="svg-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <symbol id="i-atom" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.5" ry="4"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)"/></symbol>
    <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11.5 12 3l9 8.5"/><path d="M5.5 10v10h13V10"/><path d="M9.5 20v-6h5v6"/></symbol>
    <symbol id="i-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/></symbol>
    <symbol id="i-flask" viewBox="0 0 24 24"><path d="M9 3h6"/><path d="M10 3v6.2L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 9.2V3"/><path d="M7.5 15h9"/></symbol>
    <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M2 20h20"/></symbol>
    <symbol id="i-volume" viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.8 7.8 0 0 1 0 11"/></symbol>
    <symbol id="i-volume-x" viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="m16 9.5 5 5"/><path d="m21 9.5-5 5"/></symbol>
    <symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></symbol>
    <symbol id="i-spark" viewBox="0 0 24 24"><path d="M11 2.5l1.7 5.2 5.2 1.7-5.2 1.7L11 16.3l-1.7-5.2L4.1 9.4l5.2-1.7z"/><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"/></symbol>
    <symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M4.5 12h15"/><path d="m13 5.5 6.5 6.5-6.5 6.5"/></symbol>
    <symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="M19.5 12h-15"/><path d="M11 5.5 4.5 12l6.5 6.5"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12"/><path d="M18 6 6 18"/></symbol>
    <symbol id="i-swap" viewBox="0 0 24 24"><path d="M4 8h14"/><path d="m14 4 4 4-4 4"/><path d="M20 16H6"/><path d="m10 12-4 4 4 4"/></symbol>
    <symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><path d="M12 1.5v3"/><path d="M12 19.5v3"/><path d="M1.5 12h3"/><path d="M19.5 12h3"/></symbol>
    <symbol id="i-book" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5z"/></symbol>
    <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></symbol>
    <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.5-4L3 10"/><path d="M3 5v5h5"/><path d="M4 13a8 8 0 0 0 14.5 4L21 14"/><path d="M21 19v-5h-5"/></symbol>
    <symbol id="i-tag" viewBox="0 0 24 24"><path d="M3 12.2V4a1 1 0 0 1 1-1h8.2l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-7.1 7.1a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.4" fill="currentColor" stroke="none"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><circle cx="8" cy="8" r="3.2"/><path d="M2.5 20a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9.2" r="2.6"/><path d="M15.2 14.4a4.6 4.6 0 0 1 6.3 4.2"/></symbol>
    <symbol id="i-wifi" viewBox="0 0 24 24"><path d="M2.5 8.8a14.2 14.2 0 0 1 19 0"/><path d="M5.8 12.4a9.5 9.5 0 0 1 12.4 0"/><path d="M9 15.9a4.9 4.9 0 0 1 6 0"/><circle cx="12" cy="19.2" r="1.15" fill="currentColor" stroke="none"/></symbol>
    <symbol id="i-copy" viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="12" height="12" rx="2.2"/><path d="M15.5 8.5V6.2A2.2 2.2 0 0 0 13.3 4H5.7a2.2 2.2 0 0 0-2.2 2.2v7.6a2.2 2.2 0 0 0 2.2 2.2h2.8"/></symbol>
    <symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.8a4.2 4.2 0 0 0 5.9.2l2.7-2.7a4.2 4.2 0 0 0-5.9-5.9L11.1 7"/><path d="M14 10.2a4.2 4.2 0 0 0-5.9-.2l-2.7 2.7a4.2 4.2 0 0 0 5.9 5.9l1.5-1.5"/></symbol>
    <symbol id="i-hash" viewBox="0 0 24 24"><path d="M9.5 3 7.5 21"/><path d="M16.5 3l-2 18"/><path d="M4 8.5h16"/><path d="M3 15.5h16"/></symbol>
    <symbol id="i-keyboard" viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M7 14h10"/></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m4.5 12.5 5 5 10-11"/></symbol>
    <symbol id="i-medal" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-2 7 5.5-3 5.5 3-2-7"/></symbol>
    <symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 22c4 0 7-2.7 7-6.8 0-2.9-1.8-5-3.7-6.7-.5 1.4-1.4 2.2-2.3 2.6.2-3.5-1.6-6.6-4.5-8.6.3 3.6-1.2 5.3-2.6 7.2C4.7 11.3 5 13.9 5 15.2 5 19.3 8 22 12 22z"/><path d="M12 22c-1.8 0-3-1.3-3-3 0-1.4.9-2.4 1.9-3.4.2.9.8 1.4 1.4 1.7-.1-1.4.5-2.7 1.7-3.6.1 2 .9 2.8 1.5 3.9.5.8.5 1.4.5 1.9 0 1.5-1.4 2.5-4 2.5z"/></symbol>
    <symbol id="i-trophy" viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/><path d="M12 14v4"/><path d="M8 21h8"/><path d="M9.5 18h5v3h-5z"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20.5S3.5 15.6 3.5 9.3A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.5 3.1c0 6.3-8.5 11.2-8.5 11.2z"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></symbol>
    <symbol id="i-lightbulb" viewBox="0 0 24 24"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M8.5 14.5a6.5 6.5 0 1 1 7 0c-.8.7-1.5 1.5-1.5 2.5h-4c0-1-.7-1.8-1.5-2.5z"/></symbol>
    <symbol id="i-list" viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7h.01"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="9.5" rx="2.2"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/></symbol>
    <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 8.5a6 6 0 0 0-12 0c0 6-2.5 7.5-2.5 7.5h17S18 14.5 18 8.5z"/><path d="M9.7 19.5a2.5 2.5 0 0 0 4.6 0"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.6"/><path d="m3.8 7.2 8.2 6 8.2-6"/></symbol>
    <symbol id="i-gift" viewBox="0 0 24 24"><rect x="3.5" y="8" width="17" height="4" rx="1.2"/><path d="M5 12v7.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19.5V12"/><path d="M12 8v13"/><path d="M12 8C10.8 4.8 8.8 3.5 7.2 4.6 5.5 5.8 6.8 8 12 8z"/><path d="M12 8c1.2-3.2 3.2-4.5 4.8-3.4C18.5 5.8 17.2 8 12 8z"/></symbol>
  </svg>`;
  function injectSprite() {
    const root = $('#sprite-root');
    if (root) root.innerHTML = SPRITE;
  }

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
      version: 1, nickname: '', xp: 0, total: 0, correct: 0, bestCombo: 0,
      viewed: [], masteryEl: {}, masteryCp: {}, mistakesEl: {}, mistakesCp: {},
      modeStats: freshModeStats(), achievements: {}, sound: true,
      daily: { date: '', answered: 0, correct: 0, goal: DAILY_GOAL },
      dailyBest: 0, dayStreak: 0, bestDayStreak: 0, lastActiveDate: '',
      perfectRounds: 0, flawless: 0, typeCorrect: 0, findCorrect: 0,
      challengeCorrect: 0, formulaCorrect: 0, pairsCompleted: 0,
      discoverersViewed: [], factsSeen: [], discoveryQuizCorrect: 0,
      discoveryQuizBest: 0, discoveryQuizRuns: 0,
      inventory: {}, atoms: {}, idle: freshIdle(), notifications: freshNotifications()
    };
  }
  function freshIdle(now = Date.now()) {
    return { energy: 0, progressMs: 0, pending: [], totalGenerated: 0, totalCollected: 0, lastUpdate: now };
  }
  function freshNotifications() {
    return { items: [], welcomeShown: false, giftClaimed: false, lastRead: 0 };
  }
  function nonNegInt(value, fallback = 0) {
    return Number.isFinite(Number(value)) ? Math.max(0, Math.floor(Number(value))) : fallback;
  }
  function normalizeState(raw) {
    const base = freshState();
    if (!raw || typeof raw !== 'object') return base;
    ['xp', 'total', 'correct', 'bestCombo', 'dailyBest', 'dayStreak', 'bestDayStreak',
      'perfectRounds', 'flawless', 'typeCorrect', 'findCorrect', 'challengeCorrect',
      'formulaCorrect', 'pairsCompleted', 'discoveryQuizCorrect', 'discoveryQuizBest',
      'discoveryQuizRuns'].forEach(key => { base[key] = nonNegInt(raw[key], 0); });
    if (base.correct > base.total) base.total = base.correct;
    if (Array.isArray(raw.discoverersViewed)) {
      base.discoverersViewed = Array.from(new Set(raw.discoverersViewed.filter(id => typeof id === 'string' && CHEMIST_BY_ID[id])));
    }
    if (Array.isArray(raw.factsSeen)) {
      base.factsSeen = Array.from(new Set(raw.factsSeen.map(Number).filter(i => Number.isInteger(i) && i >= 0 && i < FACTS.length)));
    }
    base.nickname = typeof raw.nickname === 'string' ? raw.nickname.trim().replace(/\s+/g, ' ').slice(0, 16) : '';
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
    if (raw.inventory && typeof raw.inventory === 'object') {
      Object.keys(raw.inventory).forEach(key => {
        const z = Number(key);
        if (!BY_Z[z]) return;
        const src = raw.inventory[key];
        if (!src || typeof src !== 'object') return;
        const entry = {};
        RARITY_ORDER.forEach(r => {
          const n = nonNegInt(src[r], 0);
          if (n > 0) entry[r] = n;
        });
        if (Object.keys(entry).length) base.inventory[z] = entry;
      });
    }
    if (raw.atoms && typeof raw.atoms === 'object') {
      Object.keys(raw.atoms).forEach(key => {
        const z = Number(key);
        if (!BY_Z[z]) return;
        const src = raw.atoms[key];
        const rarity = src && typeof src === 'object' ? src.rarity : src;
        if (!RARITIES[rarity]) return;
        base.atoms[z] = {
          rarity,
          at: src && typeof src === 'object' && Number.isFinite(Number(src.at)) ? Number(src.at) : Date.now()
        };
      });
    }
    if (raw.idle && typeof raw.idle === 'object') {
      const src = raw.idle;
      base.idle.energy = Math.min(IDLE.maxEnergy, nonNegInt(src.energy, 0));
      base.idle.progressMs = Math.min(IDLE.intervalMs - 1, nonNegInt(src.progressMs, 0));
      base.idle.pending = Array.isArray(src.pending)
        ? src.pending.filter(r => RARITIES[r]).slice(-IDLE.maxPending)
        : [];
      base.idle.totalGenerated = nonNegInt(src.totalGenerated, 0);
      base.idle.totalCollected = nonNegInt(src.totalCollected, 0);
      const last = Number(src.lastUpdate);
      const now = Date.now();
      base.idle.lastUpdate = Number.isFinite(last) && last > 0 ? Math.min(last, now) : now;
    }
    if (raw.notifications && typeof raw.notifications === 'object') {
      const src = raw.notifications;
      const items = [];
      const seen = new Set();
      if (Array.isArray(src.items)) {
        src.items.forEach(it => {
          if (!it || typeof it !== 'object') return;
          const id = typeof it.id === 'string' ? it.id.slice(0, 80) : '';
          if (!id || seen.has(id)) return;
          seen.add(id);
          items.push({
            id,
            title: typeof it.title === 'string' ? it.title.slice(0, 120) : 'Powiadomienie',
            text: typeof it.text === 'string' ? it.text.slice(0, 500) : '',
            icon: typeof it.icon === 'string' ? it.icon.slice(0, 24) : 'bell',
            tone: typeof it.tone === 'string' ? it.tone.slice(0, 24) : 'info',
            at: Number.isFinite(Number(it.at)) && Number(it.at) > 0 ? Number(it.at) : Date.now(),
            read: !!it.read,
            action: typeof it.action === 'string' ? it.action.slice(0, 24) : '',
            actionLabel: typeof it.actionLabel === 'string' ? it.actionLabel.slice(0, 48) : ''
          });
        });
      }
      base.notifications.items = items.slice(0, 30);
      base.notifications.welcomeShown = !!src.welcomeShown;
      base.notifications.giftClaimed = !!src.giftClaimed;
      base.notifications.lastRead = Number.isFinite(Number(src.lastRead)) ? Number(src.lastRead) : 0;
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
  function playerNick() {
    const nick = state && typeof state.nickname === 'string' ? state.nickname.trim() : '';
    return nick || 'Gracz';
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
      pushNotification({
        title: 'Nowy poziom!',
        text: `Poziom ${after} — ${titleForLevel(after)}. Kolejne tryby i osiągnięcia czekają.`,
        icon: 'bolt', tone: 'level', action: 'progress', actionLabel: 'Zobacz postęp'
      }, { save: false });
    }
    return amount;
  }

  let state = loadState();
  let currentView = 'home';
  let setup = null;
  let online = null;
  let onlineLobbyOpen = false;
  let tableTiles = [];
  let lastTableMatches = [];
  let lastFocused = null;
  let modalPausesGame = false;
  let toastQuietUntil = 0;
  let notificationSeq = 0;
  let reopenNickAfterModal = false;
  let pendingWelcomeNotice = false;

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

  /* ============================================================
     Powiadomienia i darmowa skrzynka
     ============================================================ */
  function ensureNotifications() {
    if (!state.notifications || typeof state.notifications !== 'object') state.notifications = freshNotifications();
    const n = state.notifications;
    if (!Array.isArray(n.items)) n.items = [];
    if (typeof n.welcomeShown !== 'boolean') n.welcomeShown = false;
    if (typeof n.giftClaimed !== 'boolean') n.giftClaimed = false;
    if (!Number.isFinite(Number(n.lastRead))) n.lastRead = 0;
    return n;
  }
  function unreadNotificationCount() {
    const n = ensureNotifications();
    return n.items.reduce((sum, it) => sum + (it && !it.read ? 1 : 0), 0);
  }
  function notificationTimeLabel(ts) {
    const at = Number(ts) || 0;
    const diff = Math.max(0, Date.now() - at);
    if (diff < 60000) return 'teraz';
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins} min temu`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} ${plural(hours, 'godz. temu', 'godz. temu', 'godz. temu')}`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} ${plural(days, 'dzień temu', 'dni temu', 'dni temu')}`;
    try {
      return new Date(at).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' });
    } catch (err) { return 'dawniej'; }
  }
  function hasNativeBridge() {
    return !!(window.ChemioAndroid && typeof window.ChemioAndroid.postNotification === 'function');
  }
  function nativeNotificationsEnabled() {
    if (!hasNativeBridge()) return false;
    try {
      if (typeof window.ChemioAndroid.notificationsEnabled === 'function') {
        return !!window.ChemioAndroid.notificationsEnabled();
      }
      return true;
    } catch (err) { return false; }
  }
  function sendNativeNotification(title, text, tag) {
    if (!nativeNotificationsEnabled()) return false;
    try {
      return !!window.ChemioAndroid.postNotification(String(title || ''), String(text || ''), String(tag || ('chemiomistrz-' + Date.now())));
    } catch (err) { return false; }
  }
  function requestNativePermission() {
    if (!hasNativeBridge()) return;
    try {
      if (typeof window.ChemioAndroid.requestNotificationPermission === 'function') {
        window.ChemioAndroid.requestNotificationPermission();
      }
    } catch (err) { /* brak dostępu do powiadomień systemowych */ }
  }
  function updateInboxUi() {
    const unread = unreadNotificationCount();
    const badge = $('#inbox-badge');
    if (badge) {
      badge.hidden = unread <= 0;
      badge.textContent = unread > 9 ? '9+' : String(unread);
    }
    const btn = $('#inbox-btn');
    if (btn) {
      btn.classList.toggle('has-unread', unread > 0);
      btn.setAttribute('aria-label', unread
        ? `Skrzynka powiadomień — ${unread} ${plural(unread, 'nieprzeczytane', 'nieprzeczytane', 'nieprzeczytanych')}`
        : 'Skrzynka powiadomień');
      btn.title = unread ? `Darmowa skrzynka (${unread} nowe)` : 'Darmowa skrzynka';
    }
    $$('[data-inbox-unread]').forEach(el => {
      el.textContent = unread > 9 ? '9+' : String(unread);
      el.hidden = unread <= 0;
    });
    const profileCount = $('#profile-inbox-count');
    if (profileCount) {
      profileCount.textContent = unread
        ? `${unread} ${plural(unread, 'nowe', 'nowe', 'nowych')}`
        : 'Brak nowych';
    }
  }
  function pushNotification(data, opts = {}) {
    const n = ensureNotifications();
    const id = data.id || ('n-' + Date.now() + '-' + (++notificationSeq));
    if (n.items.some(it => it.id === id)) return null;
    const item = {
      id,
      title: String(data.title || 'Powiadomienie').slice(0, 120),
      text: String(data.text || '').slice(0, 500),
      icon: data.icon || 'bell',
      tone: data.tone || 'info',
      at: Number(data.at) || Date.now(),
      read: opts.read !== undefined ? !!opts.read : !!data.read,
      action: data.action || '',
      actionLabel: data.actionLabel || ''
    };
    n.items.unshift(item);
    if (n.items.length > 30) n.items.length = 30;
    if (opts.save !== false) saveState();
    updateInboxUi();
    const sendNative = opts.native !== undefined ? !!opts.native : !!document.hidden;
    if (sendNative) sendNativeNotification(item.title, item.text, item.id);
    return item;
  }
  function ensureWelcomeNotification() {
    const n = ensureNotifications();
    if (!n.items.some(it => it.id === 'welcome')) {
      pushNotification({
        id: 'welcome',
        title: 'Witaj w ChemioMistrzu!',
        text: 'Miło Cię widzieć! To Twoje pierwsze uruchomienie. Otwórz darmową skrzynkę powiadomień i odbierz prezent powitalny — 2 unikatowe próbki (wodór H i tlen O) na start w laboratorium atomów.',
        icon: 'bell', tone: 'welcome', action: 'inbox', actionLabel: 'Otwórz darmową skrzynkę'
      }, { save: false });
    }
    return n.items.find(it => it.id === 'welcome') || null;
  }
  function showWelcomeNotice() {
    const root = $('#welcome-root');
    if (!root) return;
    root.innerHTML = `<div class="welcome-notice glass" role="alertdialog" aria-labelledby="welcome-notice-title" aria-describedby="welcome-notice-text">
      <button class="wn-close" type="button" data-welcome-dismiss aria-label="Zamknij powiadomienie powitalne">${ic('close')}</button>
      <span class="wn-ico">${ic('bell')}</span>
      <div class="wn-body">
        <span class="wn-kicker">Powiadomienie powitalne · Darmowa skrzynka</span>
        <strong id="welcome-notice-title">Witaj w ChemioMistrzu!</strong>
        <p id="welcome-notice-text">Miło Cię widzieć! Otwórz darmową skrzynkę powiadomień — czeka tam prezent powitalny oraz wszystkie informacje o nagrodach, osiągnięciach i automatycznej syntezie.</p>
        <div class="wn-actions">
          <button class="btn btn-primary btn-sm" type="button" data-welcome-inbox>${ic('mail')} Otwórz darmową skrzynkę</button>
          <button class="btn btn-ghost btn-sm" type="button" data-welcome-dismiss>Później</button>
        </div>
      </div>
    </div>`;
    root.classList.add('show');
    const n = ensureNotifications();
    if (!n.welcomeShown) { n.welcomeShown = true; saveState(); }
  }
  function hideWelcomeNotice() {
    const root = $('#welcome-root');
    if (!root) return;
    root.classList.remove('show');
    root.innerHTML = '';
  }
  function deliverWelcomeNotice() {
    pendingWelcomeNotice = false;
    showWelcomeNotice();
    if (nativeNotificationsEnabled()) {
      sendNativeNotification('Witaj w ChemioMistrzu!', 'Otwórz darmową skrzynkę powiadomień i odbierz prezent powitalny — 2 unikatowe próbki na start.', 'welcome');
    }
  }
  function markAllNotificationsRead() {
    const n = ensureNotifications();
    let changed = false;
    n.items.forEach(it => { if (it && !it.read) { it.read = true; changed = true; } });
    n.lastRead = Date.now();
    if (changed) saveState();
    updateInboxUi();
  }
  function openInbox() {
    const root = $('#modal-root');
    if (!root) return;
    hideWelcomeNotice();
    if (root.querySelector('.nick-modal.first-run')) reopenNickAfterModal = true;
    ensureNotifications();
    markAllNotificationsRead();
    renderInboxModal();
    playSound('click');
  }
  function inboxGiftHtml() {
    const n = ensureNotifications();
    const claimed = !!n.giftClaimed;
    return `<section class="inbox-gift${claimed ? ' claimed' : ''}">
      <div class="inbox-gift-viz" aria-hidden="true">${moleculeVisualHtml('H2O', { name: 'woda', size: 48, compact: true, cap: 3, tc: '#38bdf8' })}</div>
      <div class="inbox-gift-copy">
        <span class="eyebrow plain">${ic('gift')} Prezent powitalny</span>
        <strong>Darmowa skrzynka: 2 unikatowe próbki</strong>
        <p>${claimed
          ? 'Prezent odebrany — próbki wodoru (H) i tlenu (O) czekają w ekwipunku. Połącz je w laboratorium, aby zbudować model cząsteczki wody (H₂O).'
          : 'Wodór (H) i tlen (O) — połącz je w Laboratorium atomów, aby zbudować swój pierwszy model cząsteczki wody (H₂O).'}</p>
        <div class="inbox-gift-actions">
          ${claimed
            ? `<span class="inbox-gift-done">${ic('check')} Odebrano</span><button class="btn btn-ghost btn-sm" type="button" data-notif-action="atoms">${ic('atom')} Otwórz laboratorium</button>`
            : `<button class="btn btn-primary btn-sm" type="button" data-inbox-claim>${ic('gift')} Odbierz prezent</button>`}
        </div>
      </div>
    </section>`;
  }
  function inboxNativeHtml() {
    if (!hasNativeBridge()) return '';
    const enabled = nativeNotificationsEnabled();
    return `<section class="inbox-native">
      <span class="inbox-native-ico">${ic('bell')}</span>
      <div class="inbox-native-copy">
        <strong>Powiadomienia systemowe Androida</strong>
        <small>${enabled
          ? 'Włączone — powiadomimy Cię o gotowych próbkach z syntezy, nagrodach i osiągnięciach.'
          : 'Zezwól na powiadomienia, aby otrzymywać przypomnienia o gotowych próbkach i nagrodach.'}</small>
      </div>
      ${enabled
        ? `<span class="inbox-native-ok">${ic('check')} Włączone</span>`
        : `<button class="btn btn-ghost btn-sm" type="button" data-enable-native>${ic('bell')} Włącz</button>`}
    </section>`;
  }
  function renderInboxModal() {
    const root = $('#modal-root');
    if (!root) return;
    const n = ensureNotifications();
    const items = n.items.slice(0, 30);
    const list = items.length
      ? items.map(it => {
          const showAction = it.action && it.action !== 'inbox';
          return `<article class="inbox-item tone-${esc(it.tone || 'info')}${it.read ? '' : ' unread'}">
            <span class="inbox-item-ico">${ic(it.icon || 'bell')}</span>
            <div class="inbox-item-body">
              <div class="inbox-item-top">
                <strong>${esc(it.title)}</strong>
                <time datetime="${new Date(it.at).toISOString()}">${esc(notificationTimeLabel(it.at))}</time>
              </div>
              <p>${esc(it.text)}</p>
              ${showAction ? `<button class="btn btn-ghost btn-sm inbox-item-btn" type="button" data-notif-action="${esc(it.action)}">${esc(it.actionLabel || 'Otwórz')} ${ic('arrow-right')}</button>` : ''}
            </div>
          </article>`;
        }).join('')
      : `<p class="inbox-empty">${ic('mail')} Skrzynka jest pusta. Powiadomienia o nagrodach, osiągnięciach i syntezie pojawią się tutaj automatycznie.</p>`;
    const html = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal inbox-modal" role="dialog" aria-modal="true" aria-labelledby="inbox-title">
        <button class="icon-btn modal-close" type="button" data-modal-close aria-label="Zamknij darmową skrzynkę">${ic('close')}</button>
        <div class="inbox-head">
          <span class="inbox-ico">${ic('mail')}</span>
          <div class="inbox-head-copy">
            <span class="eyebrow plain">${ic('bell')} Skrzynka powiadomień</span>
            <h2 id="inbox-title">Darmowa skrzynka</h2>
            <p>Wszystkie powiadomienia, nagrody i przypomnienia w jednym miejscu — bezpłatnie i bez reklam.</p>
          </div>
        </div>
        ${inboxGiftHtml()}
        ${inboxNativeHtml()}
        <div class="inbox-list-head">
          <span>${items.length} ${plural(items.length, 'powiadomienie', 'powiadomienia', 'powiadomień')}</span>
          <small>${ic('check')} Wiadomości oznaczone jako przeczytane</small>
        </div>
        <div class="inbox-list">${list}</div>
        <div class="inbox-foot">
          <span class="foot-hint">Naciśnij Esc, aby zamknąć</span>
          <button class="btn btn-primary btn-sm" type="button" data-modal-close>${ic('check')} Zamknij skrzynkę</button>
        </div>
      </div>
    </div>`;
    mountModal(html, '[data-modal-close]');
  }
  function claimWelcomeGift() {
    const n = ensureNotifications();
    if (n.giftClaimed) return;
    n.giftClaimed = true;
    addElementToken(1, 'unique');
    addElementToken(8, 'unique');
    pushNotification({
      id: 'gift-claimed',
      title: 'Prezent powitalny odebrany!',
      text: 'Do ekwipunku trafiły 2 unikatowe próbki: wodór (H) i tlen (O). W Laboratorium atomów połącz je w model cząsteczki wody (H₂O).',
      icon: 'gift', tone: 'unique', action: 'atoms', actionLabel: 'Otwórz laboratorium atomów'
    }, { read: true, save: false });
    commit();
    playSound('win');
    if (currentView === 'home') renderHome();
    if (currentView === 'atoms') renderAtoms();
    if ($('#modal-root .inbox-modal')) renderInboxModal();
    updateInboxUi();
    showToast({
      title: 'Prezent powitalny odebrany!',
      name: '+2 unikatowe próbki: H i O',
      desc: 'Połącz je w Laboratorium atomów, aby zbudować model wody (H₂O).',
      icon: 'gift', type: 'ach', duration: 3600
    });
  }
  window.ChemioNativePermission = function (granted) {
    if (granted) {
      sendNativeNotification('Powiadomienia włączone', 'ChemioMistrz będzie przypominać o gotowych próbkach z syntezy, nagrodach i osiągnięciach.', 'notif-enabled');
      pushNotification({
        title: 'Powiadomienia systemowe włączone',
        text: 'Od teraz otrzymasz powiadomienia Androida o gotowych próbkach z automatycznej syntezy, nagrodach i osiągnięciach.',
        icon: 'bell', tone: 'info'
      }, { read: true });
    }
    if ($('#modal-root .inbox-modal')) renderInboxModal();
    updateInboxUi();
  };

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
    const needNick = reopenNickAfterModal && !state.nickname;
    reopenNickAfterModal = false;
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
    if (needNick) renderNicknameModal({ firstRun: true });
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

  /* ============================================================
     Osiągnięcia i metryki
     ============================================================ */
  function countMasteredEl() { return ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) >= 3).length; }
  function countMasteredCp() { return COMPOUNDS.filter(c => (state.masteryCp[c.f] || 0) >= 3).length; }
  function metricValue(metric) {
    switch (metric) {
      case 'correct': return state.correct;
      case 'bestCombo': return state.bestCombo;
      case 'viewed': return state.viewed.length;
      case 'masteredEl': return countMasteredEl();
      case 'masteredCp': return countMasteredCp();
      case 'formulaCorrect': return state.formulaCorrect;
      case 'perfectRounds': return state.perfectRounds;
      case 'flawless': return state.flawless;
      case 'dailyBest': return state.dailyBest;
      case 'typeCorrect': return state.typeCorrect;
      case 'findCorrect': return state.findCorrect;
      case 'pairsCompleted': return state.pairsCompleted;
      case 'challengeCorrect': return state.challengeCorrect;
      case 'discoverersViewed': return state.discoverersViewed.length;
      case 'factsSeen': return state.factsSeen.length;
      case 'discoveryQuizCorrect': return state.discoveryQuizCorrect;
      case 'atomsBuilt': return Object.keys(state.atoms || {}).length;
      case 'level': return levelFromXp(state.xp);
      default: return 0;
    }
  }
  function checkAchievements(showToasts = true) {
    const unlocked = [];
    const beforeLevel = levelFromXp(state.xp);
    let changed = true, guard = 0;
    while (changed && guard < 5) {
      changed = false;
      guard++;
      for (const a of ACHIEVEMENTS) {
        if (state.achievements[a.id]) continue;
        if (metricValue(a.metric) >= a.goal) {
          state.achievements[a.id] = Date.now();
          unlocked.push(a);
          state.xp += ACHIEVEMENT_XP;
          changed = true;
        }
      }
    }
    if (unlocked.length) {
      unlocked.forEach(a => {
        pushNotification({
          id: 'ach-' + a.id,
          title: 'Nowe osiągnięcie!',
          text: `${a.name} — ${a.desc} · +${ACHIEVEMENT_XP} XP`,
          icon: a.icon || 'trophy', tone: 'ach', action: 'progress', actionLabel: 'Zobacz osiągnięcia'
        }, { save: false });
      });
      saveState();
      if (showToasts) {
        const inGame = !!game && !game.finished;
        unlocked.forEach((a, i) => {
          window.setTimeout(() => {
            playSound('ach');
            showToast({
              title: 'Nowe osiągnięcie!', name: a.name,
              desc: `${a.desc} · +${ACHIEVEMENT_XP} XP`, icon: a.icon, type: 'ach',
              duration: inGame ? 2600 : 4200
            });
          }, i * 160);
        });
        const afterLevel = levelFromXp(state.xp);
        if (afterLevel > beforeLevel) {
          window.setTimeout(() => {
            playSound('level');
            showToast({
              title: 'Nowy poziom!', name: `Poziom ${afterLevel} — ${titleForLevel(afterLevel)}`,
              desc: 'Awansowałeś wyżej dzięki osiągnięciom!', icon: 'bolt', type: 'ach'
            });
          }, unlocked.length * 160 + 60);
        }
      }
      updateTopbar();
    }
    return unlocked;
  }
  function commit() {
    saveState();
    const unlocked = checkAchievements(true);
    updateTopbar();
    return unlocked;
  }
  function ensureModeStat(id) {
    if (!state.modeStats[id] || typeof state.modeStats[id] !== 'object') {
      state.modeStats[id] = { played: 0, correct: 0, total: 0, best: 0 };
    }
    return state.modeStats[id];
  }

  /* ============================================================
     Widoki / nawigacja
     ============================================================ */
  function showView(view, opts = {}) {
    if (!VALID_VIEWS.includes(view)) view = 'home';
    if (view === 'game') {
      if (!game) view = 'home';
    }
    if (view !== 'game') {
      if (online) teardownOnline(true);
      onlineLobbyOpen = false;
      clearAllGameTimers();
      game = null;
      modalPausesGame = false;
      closeModal(false);
      document.body.classList.remove('in-game');
    }
    currentView = view;
    $$('.view').forEach(sec => sec.classList.toggle('active', sec.dataset.view === view));
    $$('.nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.nav === view));
    $$('.bottom-nav button').forEach(btn => btn.classList.toggle('active', btn.dataset.nav === view));
    if (view === 'home') { activeFactIndex = null; renderHome(); }
    else if (view === 'table') { applyTableVisuals(); }
    else if (view === 'discoverers') renderDiscoverers();
    else if (view === 'modes') renderModes();
    else if (view === 'formulas') renderFormulas();
    else if (view === 'atoms') renderAtoms();
    else if (view === 'progress') renderProgress();
    if (!opts.keepHash) {
      try { window.history.replaceState(null, '', '#' + view); } catch (err) { /* ignore */ }
    }
    if (!opts.keepScroll) window.scrollTo(0, 0);
  }

  /* ============================================================
     Tablica Mendelejewa — budowa i kolorowanie
     ============================================================ */
  const tableState = { query: '', color: 'cat', filter: null };

  function colorForElement(el, mode) {
    if (mode === 'state') return STATE_COLORS[el.state] || '#94a3b8';
    if (mode === 'block') return BLOCK_COLORS[el.block] || '#94a3b8';
    if (mode === 'mastery') return MASTERY_COLORS[Math.min(3, state.masteryEl[el.z] || 0)];
    return CATEGORIES[el.cat].color;
  }
  function buildTable(container, opts = {}) {
    const gameMode = !!opts.gameMode;
    const frag = document.createDocumentFragment();
    for (let g = 1; g <= 18; g++) {
      const label = document.createElement('div');
      label.className = 'g-label';
      label.style.gridRow = '1';
      label.style.gridColumn = String(g);
      label.textContent = String(g);
      frag.appendChild(label);
    }
    const cells = [];
    ELEMENTS.forEach(el => {
      let row, col;
      if (el.cat === 'lanthanide') { row = 10; col = el.z - 54; }
      else if (el.cat === 'actinide') { row = 11; col = el.z - 86; }
      else { row = el.period + 1; col = el.group; }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'el-tile';
      btn.style.gridRow = String(row);
      btn.style.gridColumn = String(col);
      btn.style.setProperty('--tc', CATEGORIES[el.cat].color);
      if (gameMode) {
        btn.dataset.z = String(el.z);
        btn.setAttribute('aria-label', `Pierwiastek o liczbie atomowej ${el.z}`);
      } else {
        btn.dataset.el = String(el.z);
        btn.title = `${el.z} · ${el.symbol} · ${el.name}`;
        btn.setAttribute('aria-label', `${el.name}, symbol ${el.symbol}, liczba atomowa ${el.z}`);
      }
      btn.innerHTML = `<span class="num">${el.z}</span><span class="sym">${esc(el.symbol)}</span>` +
        (gameMode ? '' : `<span class="nm">${esc(el.name)}</span>`);
      frag.appendChild(btn);
      cells.push(btn);
    });
    [{ col: 3, row: 7, range: '57–71', name: 'Lantanowce' }, { col: 3, row: 8, range: '89–103', name: 'Aktynowce' }].forEach(p => {
      const d = document.createElement('div');
      d.className = 'el-tile el-placeholder';
      d.style.gridRow = String(p.row);
      d.style.gridColumn = String(p.col);
      d.innerHTML = `<span class="ph-range">${p.range}</span><span class="nm">${p.name}</span>`;
      frag.appendChild(d);
    });
    container.innerHTML = '';
    container.appendChild(frag);
    return cells;
  }
  function matchTableFilter(el, filter) {
    if (!filter) return true;
    if (tableState.color === 'cat') return el.cat === filter;
    if (tableState.color === 'state') return el.state === filter;
    if (tableState.color === 'block') return el.block === filter;
    return true;
  }
  function activeFilterLabel() {
    if (!tableState.filter) return '';
    if (tableState.color === 'cat') return CATEGORIES[tableState.filter] ? CATEGORIES[tableState.filter].name : tableState.filter;
    if (tableState.color === 'state') return STATE_LABELS[tableState.filter] || tableState.filter;
    if (tableState.color === 'block') return 'blok ' + tableState.filter;
    return '';
  }
  function applyTableVisuals() {
    const raw = tableState.query.trim();
    const q = norm(raw);
    const filter = tableState.filter;
    lastTableMatches = [];
    tableTiles.forEach(tile => {
      const el = BY_Z[Number(tile.dataset.el)];
      if (!el) return;
      const match = (!q || norm(el.search).includes(q)) && matchTableFilter(el, filter);
      if (match) lastTableMatches.push(el);
      tile.classList.toggle('is-dim', !match);
      tile.classList.toggle('is-match', match && !!(q || filter));
      tile.classList.toggle('is-mastered', (state.masteryEl[el.z] || 0) >= 3);
      tile.style.setProperty('--tc', colorForElement(el, tableState.color));
    });
    const placeholders = $$('#ptable .el-placeholder');
    placeholders.forEach(p => p.classList.toggle('is-dim', !!(q || filter)));
    const status = $('#table-status');
    if (!status) return;
    if (!raw && !filter) {
      status.hidden = true;
      status.innerHTML = '';
      return;
    }
    status.hidden = false;
    let text;
    const n = lastTableMatches.length;
    if (n === 0) {
      text = 'Brak pierwiastków spełniających podane kryteria.';
    } else if (n <= 6) {
      const list = lastTableMatches.map(el => `<b>${esc(el.name)}</b> (${esc(el.symbol)})`).join(', ');
      text = `Pasuje ${n} ${plural(n, 'pierwiastek', 'pierwiastki', 'pierwiastków')}: ${list}.`;
    } else {
      text = `Pasuje <b>${n}</b> z 118 pierwiastków` +
        (filter ? ` · filtr: <b>${esc(activeFilterLabel())}</b>` : '') +
        (raw ? ` · szukana fraza: „${esc(raw)}”` : '') + '.';
    }
    status.innerHTML = `<span>${text}</span><button class="btn btn-ghost btn-sm" type="button" data-table-clear>${ic('close')} Wyczyść filtry</button>`;
  }
  function buildLegend() {
    const wrap = $('#table-legend');
    if (!wrap) return;
    const mode = tableState.color;
    let items = [];
    if (mode === 'cat') {
      items = Object.keys(CATEGORIES).map(key => ({
        key, label: CATEGORIES[key].name, color: CATEGORIES[key].color,
        count: ELEMENTS.filter(e => e.cat === key).length, clickable: true
      }));
    } else if (mode === 'state') {
      items = Object.keys(STATE_LABELS).map(key => ({
        key, label: STATE_LABELS[key], color: STATE_COLORS[key],
        count: ELEMENTS.filter(e => e.state === key).length, clickable: true
      }));
    } else if (mode === 'block') {
      items = Object.keys(BLOCK_COLORS).map(key => ({
        key, label: 'Blok ' + key, color: BLOCK_COLORS[key],
        count: ELEMENTS.filter(e => e.block === key).length, clickable: true
      }));
    } else {
      items = [
        { label: '0/3 — do nauki', color: MASTERY_COLORS[0], count: ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) === 0).length },
        { label: '1/3 — początek', color: MASTERY_COLORS[1], count: ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) === 1).length },
        { label: '2/3 — blisko', color: MASTERY_COLORS[2], count: ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) === 2).length },
        { label: '3/3 — opanowany', color: MASTERY_COLORS[3], count: ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) >= 3).length }
      ];
    }
    wrap.innerHTML = items.map(it => {
      if (it.clickable) {
        const active = tableState.filter === it.key;
        return `<button type="button" class="legend-chip clickable${active ? ' is-active' : ''}" data-table-filter="${esc(it.key)}" ` +
          `style="--dot:${it.color}" aria-pressed="${active}"><span class="dot"></span>${esc(it.label)} <span class="cnt">${it.count}</span></button>`;
      }
      return `<span class="legend-chip" style="--dot:${it.color}"><span class="dot"></span>${esc(it.label)} <span class="cnt">${it.count}</span></span>`;
    }).join('');
  }
  function setTableColor(color) {
    if (!['cat', 'state', 'block', 'mastery'].includes(color)) return;
    tableState.color = color;
    tableState.filter = null;
    const table = $('#ptable');
    if (table) table.dataset.color = color;
    $$('#table-color-modes button').forEach(b => b.classList.toggle('active', b.dataset.color === color));
    applyTableVisuals();
    buildLegend();
    playSound('click');
  }
  function clearTableFilters() {
    tableState.query = '';
    tableState.filter = null;
    const input = $('#table-search');
    if (input) input.value = '';
    const clearBtn = $('#table-search-clear');
    if (clearBtn) clearBtn.hidden = true;
    applyTableVisuals();
    buildLegend();
  }
  function initTable() {
    const table = $('#ptable');
    if (!table) return;
    tableTiles = buildTable(table);
    applyTableVisuals();
    buildLegend();
  }

  /* ============================================================
     Karta pierwiastka (modal)
     ============================================================ */
  function masteryDotsHtml(level) {
    return `<span class="mastery-dots" aria-hidden="true"><i class="${level >= 1 ? 'on' : ''}"></i><i class="${level >= 2 ? 'on' : ''}"></i><i class="${level >= 3 ? 'on' : ''}"></i></span>`;
  }
  function openElementModal(z) {
    const el = BY_Z[Number(z)];
    if (!el) return;
    if (!state.viewed.includes(el.z)) {
      state.viewed.push(el.z);
      commit();
    }
    const cat = CATEGORIES[el.cat];
    const streak = state.masteryEl[el.z] || 0;
    const shells = electronShells(el.z);
    const mol = moleculeForElement(el.z);
    const prop = (label, value) => `<div class="prop"><span>${esc(label)}</span><b>${value}</b></div>`;
    const yearText = el.year === null ? 'Znany od starożytności' : `Odkryty w ${el.year} r.`;
    const html = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal el-modal" role="dialog" aria-modal="true" aria-labelledby="el-modal-title" data-el-z="${el.z}">
        <button class="icon-btn modal-close" type="button" data-modal-close aria-label="Zamknij kartę pierwiastka">${ic('close')}</button>
        <div class="el-modal-top">
          <div class="el-hero" style="--tc:${cat.color}">
            <span class="el-hero-num">${el.z}</span>
            <span class="el-hero-sym">${esc(el.symbol)}</span>
            <span class="el-hero-name">${esc(el.name)}</span>
            <span class="el-hero-mass">masa ${esc(formatMass(el.mass))} u</span>
          </div>
          <div class="el-info">
            <div class="el-cat-row">
              <span class="cat-chip" style="--tc:${cat.color}">${esc(cat.name)}</span>
              <span class="mastery-pill">${masteryDotsHtml(streak)} ${streak >= 3 ? 'Opanowany' : 'Postęp ' + streak + '/3'}</span>
              <span class="mastery-pill">${ic('clock')} ${esc(yearText)}</span>
            </div>
            <h2 id="el-modal-title">${esc(el.name)} <span>(${esc(el.symbol)})</span></h2>
            <p class="el-sub">Pierwiastek nr ${el.z} · okres ${el.period} · grupa ${esc(el.groupDisplay)} · blok ${esc(el.block)}</p>
            <div class="el-model-card" style="--tc:${cat.color}">
              <div class="el-model-viz">${atomVisualHtml(el.z, 'none', { size: 88, cap: 8 })}</div>
              <div class="el-model-copy">
                <span class="eyebrow plain">${ic('atom')} Model 3D cząsteczki</span>
                <strong>${esc(mol.n)} <span>(${formulaHtml(mol.f)})</span></strong>
                <small>Atomy (kule) połączone wiązaniami (pałeczkami) — przykład cząsteczki z atomem ${esc(el.symbol)}.</small>
              </div>
            </div>
            <div class="props-grid">
              ${prop('Liczba atomowa', el.z)}
              ${prop('Masa atomowa', esc(formatMass(el.mass)) + ' u')}
              ${prop('Kategoria', esc(cat.name))}
              ${prop('Grupa', esc(el.groupDisplay))}
              ${prop('Okres', el.period)}
              ${prop('Blok energetyczny', esc(el.block))}
              ${prop('Stan skupienia', esc(el.state))}
              ${prop('Elektroujemność', el.en === null ? '—' : esc(String(el.en).replace('.', ',')))}
            </div>
            <div class="config-box"><span>Konfiguracja elektronowa</span><code>${el.configHtml}</code></div>
            <div class="fact-box">${ic('lightbulb')}<p>${esc(el.fact)}</p></div>
            ${discoveryBoxHtml(el)}
          </div>
        </div>
        <div class="el-modal-foot">
          <span class="foot-hint">Naciśnij Esc, aby zamknąć</span>
          <div class="formula-actions">
            <button class="btn btn-ghost btn-sm" type="button" data-modal-mode="type-sym">${ic('keyboard')} Zagraj: Wpisz symbol</button>
            <button class="btn btn-primary btn-sm" type="button" data-modal-close>${ic('check')} Rozumiem</button>
          </div>
        </div>
      </div>
    </div>`;
    mountModal(html);
  }

  /* ============================================================
     Odkrywcy, ciekawostki dnia i quiz historyczny
     ============================================================ */
  const ERAS = [
    { id: 'all', name: 'Wszyscy' },
    { id: 'pre1800', name: 'Do 1800 r.' },
    { id: '18th', name: 'XVIII wiek' },
    { id: '19th', name: 'XIX wiek' },
    { id: '20th', name: 'XX wiek' }
  ];
  const discovererState = { query: '', era: 'all' };
  let activeFactIndex = null;
  let discovererQuiz = null;
  const QUIZ_LENGTH = 5;

  function dayIndex() {
    const now = new Date();
    return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  }
  function discoveryInfo(z) {
    const d = DISCOVERY[z];
    if (!d) return null;
    if (typeof d === 'string') {
      const profile = CHEMIST_BY_ID[d];
      return profile ? { name: profile.name, profile, note: '', org: false } : null;
    }
    if (typeof d === 'object') {
      const profile = d.profile ? CHEMIST_BY_ID[d.profile] : null;
      const name = d.name || (profile ? profile.name : '');
      if (!name) return null;
      return { name, profile, note: d.note || '', org: !!d.org };
    }
    return null;
  }
  function discoveryProfileId(z) {
    const d = DISCOVERY[z];
    if (typeof d === 'string') return d;
    if (d && typeof d === 'object' && d.profile) return d.profile;
    return null;
  }
  function chemistElements(c) {
    const set = new Set(CHEMIST_RELATED_ELEMENTS[c.id] || []);
    ELEMENTS.forEach(e => { if (discoveryProfileId(e.z) === c.id) set.add(e.z); });
    return Array.from(set).sort((a, b) => a - b).map(z => BY_Z[z]).filter(Boolean);
  }
  function initialsOf(name) {
    return String(name || '?').split(/[\s-]+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
  }
  function chemistPhotoHtml(c, opts = {}) {
    const img = c.photo
      ? `<img class="chemist-img" src="${esc(c.photo)}" alt="Portret — ${esc(c.name)}"${opts.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async" onerror="this.style.display='none';this.parentElement.classList.add('no-photo')">`
      : '';
    return `<div class="chem-photo${c.photo ? '' : ' no-photo'}${opts.className ? ' ' + opts.className : ''}" style="--hc:${opts.color || '#2dd4bf'}">
      ${img}<span class="chem-initials" aria-hidden="true">${esc(initialsOf(c.name))}</span>
    </div>`;
  }
  function elementPillsHtml(els, max = 5) {
    if (!els.length) return '';
    const shown = els.slice(0, max);
    const rest = els.length - shown.length;
    return shown.map(el => {
      const cat = CATEGORIES[el.cat];
      return `<span class="el-pill" style="--tc:${cat.color}" title="${esc(el.name)}"><b>${esc(el.symbol)}</b><span>${esc(el.name)}</span></span>`;
    }).join('') + (rest > 0 ? `<span class="el-pill more">+${rest}</span>` : '');
  }
  function discoveryBoxHtml(el) {
    const info = discoveryInfo(el.z);
    if (!info) {
      return `<div class="disc-box unknown"><span class="disc-ico">${ic('clock')}</span><div class="disc-body"><span class="disc-kicker">Odkrywca</span><strong>Nieznany — pierwiastek znany od starożytności</strong><p>Nie wiemy, kto jako pierwszy go wyodrębnił, ale ludzie wykorzystywali go już w czasach starożytnych.</p></div></div>`;
    }
    const p = info.profile;
    const yearTxt = el.year === null ? '' : ` · ${el.year} r.`;
    return `<div class="disc-box">
      <span class="disc-ico">${ic('users')}</span>
      <div class="disc-body">
        <span class="disc-kicker">Odkrywca${yearTxt}</span>
        <strong>${esc(info.name)}</strong>
        ${info.note ? `<p>${esc(info.note)}</p>` : ''}
      </div>
      ${p ? `<button class="btn btn-ghost btn-sm disc-btn" type="button" data-chemist="${esc(p.id)}" data-chemist-from-el="${el.z}">${ic('book')} Poznaj sylwetkę</button>` : ''}
    </div>`;
  }
  function copyText(text) {
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (err) { return false; }
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallback());
    }
    return Promise.resolve(fallback());
  }

  /* ---------- Ciekawostka dnia ---------- */
  function dailyFactIndex() {
    return FACTS.length ? ((dayIndex() % FACTS.length) + FACTS.length) % FACTS.length : 0;
  }
  function renderFactOfDay(index) {
    const wrap = $('#fact-of-day');
    if (!wrap || !FACTS.length) return;
    if (index == null) index = activeFactIndex != null ? activeFactIndex : dailyFactIndex();
    activeFactIndex = ((index % FACTS.length) + FACTS.length) % FACTS.length;
    // Wyświetlenie ciekawostki oznacza jej poznanie (jednorazowo +2 XP).
    if (!state.factsSeen.includes(activeFactIndex)) {
      state.factsSeen.push(activeFactIndex);
      addXp(2, { silent: true });
      commit();
    }
    const fact = FACTS[activeFactIndex];
    const isToday = activeFactIndex === dailyFactIndex();
    wrap.innerHTML = `<article class="fact-card glass">
      <div class="fact-icon" style="--fc:#fbbf24">${ic(fact.icon || 'lightbulb')}</div>
      <div class="fact-body">
        <div class="fact-head">
          <span class="cat-chip" style="--tc:#fbbf24">${esc(fact.cat || 'Ciekawostka')}</span>
          <span class="fact-today${isToday ? '' : ' alt'}">${isToday ? 'Ciekawostka dnia' : 'Z kolekcji'}</span>
          <span class="fact-num">${activeFactIndex + 1} / ${FACTS.length}</span>
        </div>
        <h3>${esc(fact.title)}</h3>
        <p>${esc(fact.text)}</p>
        <div class="fact-foot">
          <span class="fact-progress">${ic('lightbulb')} Poznane: <b>${state.factsSeen.length} / ${FACTS.length}</b> · ✓ przeczytane</span>
          <div class="fact-actions">
            <button class="btn btn-ghost btn-sm" type="button" data-fact-copy>${ic('copy')} Kopiuj</button>
            <button class="btn btn-primary btn-sm" type="button" data-fact-next>${ic('spark')} Następna ciekawostka</button>
          </div>
        </div>
      </div>
    </article>`;
  }

  /* ---------- Odkrywcy ---------- */
  function discovererOfDay() {
    return CHEMISTS.length ? CHEMISTS[((dayIndex() % CHEMISTS.length) + CHEMISTS.length) % CHEMISTS.length] : null;
  }
  function renderHomeDiscoverer() {
    const wrap = $('#home-discoverer');
    const c = discovererOfDay();
    if (!wrap || !c) return;
    const els = chemistElements(c);
    wrap.innerHTML = `<article class="home-discoverer glass">
      ${chemistPhotoHtml(c, { className: 'home-disc-photo', color: '#a78bfa' })}
      <div class="home-disc-body">
        <span class="eyebrow plain">${ic('users')} Odkrywca dnia ${esc(c.flag)}</span>
        <h3>${esc(c.name)}</h3>
        <p class="home-disc-meta">${esc(c.years)} · ${esc(c.country)} · ${esc(c.field)}</p>
        <p class="home-disc-bio">${esc(c.bio)}</p>
        ${els.length ? `<div class="chemist-el-chips home-disc-chips">${elementPillsHtml(els, 4)}</div>` : ''}
        <div class="home-disc-foot">
          <button class="btn btn-primary btn-sm" type="button" data-chemist="${esc(c.id)}">${ic('book')} Poznaj sylwetkę</button>
          <button class="btn btn-ghost btn-sm" type="button" data-nav="discoverers">Wszyscy odkrywcy ${ic('arrow-right')}</button>
        </div>
      </div>
    </article>`;
  }
  function chemistCardHtml(c) {
    const seen = state.discoverersViewed.includes(c.id);
    const els = chemistElements(c);
    return `<button class="chemist-card glass${seen ? ' seen' : ''}" type="button" data-chemist="${esc(c.id)}" aria-label="Poznaj sylwetkę: ${esc(c.name)}">
      <div class="chemist-card-top">
        ${chemistPhotoHtml(c, { className: 'card-photo', color: '#38bdf8' })}
        <div class="chemist-card-head">
          <span class="chemist-country">${esc(c.flag)} ${esc(c.country)}</span>
          <h3>${esc(c.name)}</h3>
          <span class="chemist-meta">${esc(c.years)} · ${esc(c.field)}</span>
        </div>
        ${seen ? `<span class="chemist-seen" title="Poznana sylwetka">${ic('check')}</span>` : ''}
      </div>
      <p class="chemist-card-bio">${esc(c.bio)}</p>
      ${els.length ? `<div class="chemist-el-row"><span class="chemist-el-label">Pierwiastki</span><div class="chemist-el-chips">${elementPillsHtml(els, 4)}</div></div>` : ''}
      <div class="chemist-card-foot"><span>${seen ? 'Poznany — zobacz ponownie' : 'Poznaj sylwetkę'}</span><span class="chemist-card-arrow">${ic('arrow-right')}</span></div>
    </button>`;
  }
  function renderDiscoverers() {
    const dailyWrap = $('#discoverer-of-day');
    const cDay = discovererOfDay();
    if (dailyWrap && cDay) {
      const els = chemistElements(cDay);
      dailyWrap.innerHTML = `<article class="discoverer-daily glass">
        ${chemistPhotoHtml(cDay, { className: 'daily-photo', color: '#a78bfa', eager: true })}
        <div class="dd-body">
          <div class="dd-top"><span class="eyebrow plain">${ic('users')} Odkrywca dnia</span><span class="dd-today">${esc(cDay.flag)} ${esc(cDay.country)}</span></div>
          <h3>${esc(cDay.name)}</h3>
          <p class="dd-meta">${esc(cDay.years)} · ${esc(cDay.field)}</p>
          <p class="dd-bio">${esc(cDay.bio)}</p>
          <div class="dd-ach">${ic('trophy')}<p>${esc(cDay.achievement)}</p></div>
          ${els.length ? `<div class="chemist-el-chips dd-chips">${elementPillsHtml(els, 6)}</div>` : ''}
          <div class="dd-actions">
            <button class="btn btn-primary" type="button" data-chemist="${esc(cDay.id)}">${ic('book')} Poznaj sylwetkę</button>
            ${cDay.quote ? `<span class="dd-quote">„${esc(cDay.quote)}”</span>` : ''}
          </div>
        </div>
      </article>`;
    }
    const prog = $('#discoverer-progress');
    if (prog) {
      const seenCount = state.discoverersViewed.length;
      const total = CHEMISTS.length;
      const pct = total ? Math.round(seenCount / total * 100) : 0;
      const allSeen = total > 0 && seenCount >= total;
      prog.innerHTML = `<div class="dp-main">
        <span class="dp-ico">${ic('users')}</span>
        <div class="dp-text"><b>Poznani odkrywcy: ${seenCount} / ${total}</b><small>${allSeen ? 'Poznałeś już wszystkich! Brawo!' : 'Kliknij sylwetkę, aby ją poznać i zdobyć +5 XP'}</small></div>
        <div class="xp-bar"><span style="width:${pct}%"></span></div>
        <span class="dp-pct">${pct}%</span>
      </div>
      <div class="dp-quiz">
        <span class="dp-quiz-ico">${ic('lightbulb')}</span>
        <div class="dp-quiz-text"><b>Quiz odkrywców</b><small>${state.discoveryQuizRuns ? `Rekord: ${state.discoveryQuizBest} / ${QUIZ_LENGTH} · poprawnych odpowiedzi: ${state.discoveryQuizCorrect}` : `5 pytań · +10 XP za poprawną odpowiedź · pierwiastek za maks. 2 błędy`}</small></div>
        <button class="btn btn-ghost btn-sm" type="button" data-open-quiz>Zagraj ${ic('arrow-right')}</button>
      </div>`;
    }
    const eraWrap = $('#discoverer-eras');
    if (eraWrap) {
      eraWrap.innerHTML = ERAS.map(era => {
        const count = era.id === 'all' ? CHEMISTS.length : CHEMISTS.filter(c => c.era === era.id).length;
        return `<button class="filter-chip${discovererState.era === era.id ? ' active' : ''}" type="button" data-era-filter="${era.id}">${esc(era.name)} <span class="cnt">${count}</span></button>`;
      }).join('');
    }
    const grid = $('#chemist-grid');
    if (grid) {
      const query = norm(discovererState.query).trim();
      const parts = query.split(/\s+/).filter(Boolean);
      const list = CHEMISTS.filter(c => {
        if (discovererState.era !== 'all' && c.era !== discovererState.era) return false;
        if (!parts.length) return true;
        const els = chemistElements(c);
        const hay = norm([c.name, c.country, c.field, c.years, ...els.map(e => e.name + ' ' + e.symbol)].join(' '));
        return parts.every(part => hay.includes(part));
      });
      grid.innerHTML = list.map(chemistCardHtml).join('');
      const empty = $('#chemist-empty');
      if (empty) empty.hidden = list.length > 0;
    }
    const clear = $('#discoverer-search-clear');
    if (clear) clear.hidden = !discovererState.query;
  }
  function openChemistModal(id, opts = {}) {
    const c = CHEMIST_BY_ID[id];
    if (!c) return;
    const firstView = !state.discoverersViewed.includes(id);
    if (firstView) {
      state.discoverersViewed.push(id);
      addXp(5, { silent: true });
      commit();
      if (currentView === 'discoverers') renderDiscoverers();
      showToast({
        title: 'Nowy odkrywca', name: c.name,
        desc: `+5 XP · poznani odkrywcy: ${state.discoverersViewed.length} / ${CHEMISTS.length}`,
        icon: 'users', duration: 2800
      });
    }
    const els = chemistElements(c);
    const sourceSearch = `https://pl.wikipedia.org/w/index.php?search=${encodeURIComponent(c.name)}`;
    const commonsSearch = `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(c.name)}`;
    const elsBlock = els.length ? `<div class="chemist-elements">
      <div class="setup-label">Powiązane pierwiastki <span>${els.length}</span></div>
      <div class="chemist-el-grid">${els.map(el => {
        const cat = CATEGORIES[el.cat];
        return `<button class="chemist-el" type="button" data-el="${el.z}" style="--tc:${cat.color}" aria-label="Otwórz kartę pierwiastka ${esc(el.name)}">
          <span class="ce-z">${el.z}</span><b>${esc(el.symbol)}</b><span class="ce-name">${esc(el.name)}</span>
        </button>`;
      }).join('')}</div>
    </div>` : '';
    const html = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal chemist-modal" role="dialog" aria-modal="true" aria-labelledby="chemist-modal-title" data-chemist-id="${esc(c.id)}">
        <button class="icon-btn modal-close" type="button" data-modal-close aria-label="Zamknij sylwetkę odkrywcy">${ic('close')}</button>
        <div class="chemist-modal-top">
          <div class="chemist-portrait-wrap">
            ${chemistPhotoHtml(c, { className: 'modal-photo', color: '#38bdf8', eager: true })}
            ${c.photoCaption ? `<span class="chemist-caption">${esc(c.photoCaption)}</span>` : ''}
            ${c.photo
              ? `<span class="chemist-credit">${ic('info')} Zdjęcie: Wikimedia Commons</span>`
              : `<span class="chemist-credit">${ic('info')} Brak zachowanego portretu — monogram</span>`}
          </div>
          <div class="chemist-modal-info">
            <div class="chem-badges">
              <span class="cat-chip" style="--tc:#2dd4bf">${esc(c.flag)} ${esc(c.country)}</span>
              <span class="mastery-pill">${ic('clock')} ${esc(c.years)}</span>
              <span class="mastery-pill">${ic('flask')} ${esc(c.field)}</span>
            </div>
            <h2 id="chemist-modal-title">${esc(c.name)}</h2>
            <p class="chemist-role">${esc(c.photoCaption || c.field)}</p>
            <p class="chemist-bio">${esc(c.bio)}</p>
            <div class="chemist-ach"><span>Największe dokonanie</span><p>${esc(c.achievement)}</p></div>
            ${c.fact ? `<div class="fact-box chemist-fact">${ic('lightbulb')}<p>${esc(c.fact)}</p></div>` : ''}
            ${c.quote ? `<blockquote class="chemist-quote">„${esc(c.quote)}”</blockquote>` : ''}
          </div>
        </div>
        ${elsBlock}
        <div class="chemist-source">${ic('info')}<span>Źródła: <a href="${sourceSearch}" target="_blank" rel="noopener noreferrer">Wikipedia</a> · <a href="${commonsSearch}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>${c.photo ? ' (zdjęcie)' : ''}</span></div>
        <div class="chemist-modal-foot">
          ${opts.fromEl ? `<button class="btn btn-ghost btn-sm" type="button" data-el="${Number(opts.fromEl)}">${ic('arrow-left')} Wróć do pierwiastka</button>` : '<span class="foot-hint">Naciśnij Esc, aby zamknąć</span>'}
          <div class="formula-actions">
            <button class="btn btn-primary btn-sm" type="button" data-open-quiz>${ic('lightbulb')} Quiz odkrywców</button>
            <button class="btn btn-ghost btn-sm" type="button" data-modal-close>${ic('check')} Zamknij</button>
          </div>
        </div>
      </div>
    </div>`;
    mountModal(html);
  }

  /* ---------- Quiz odkrywców ---------- */
  function namesConflict(a, b) {
    const na = norm(a), nb = norm(b);
    if (!na || !nb) return false;
    if (na === nb || na.includes(nb) || nb.includes(na)) return true;
    const lastWord = s => {
      const parts = s.replace(/[^a-z ]/g, ' ').trim().split(/\s+/).filter(Boolean);
      return parts.length ? parts[parts.length - 1] : s;
    };
    const la = lastWord(na), lb = lastWord(nb);
    return la.length > 3 && la === lb;
  }
  function lowerFirst(text) {
    const s = String(text || '');
    return s ? s.charAt(0).toLocaleLowerCase('pl') + s.slice(1) : s;
  }
  function buildWhoQuestion(item, allNames) {
    const answer = item.info.name;
    const opts = [answer];
    for (const name of shuffle(allNames)) {
      if (opts.length >= 4) break;
      if (namesConflict(name, answer)) continue;
      if (opts.some(o => namesConflict(o, name))) continue;
      opts.push(name);
    }
    if (opts.length < 4) return null;
    const shuffled = shuffle(opts);
    const cat = CATEGORIES[item.el.cat];
    const explain = item.info.note
      ? `${answer} — ${item.info.note}`
      : `${answer}${item.el.year === null ? ' — pierwiastek znany od starożytności.' : ` — odkrycie w ${item.el.year} r.`}`;
    return {
      promptHtml: `<div class="quiz-el-tile" style="--tc:${cat.color}"><span class="z">${item.el.z}</span><b>${esc(item.el.symbol)}</b><span class="nm">${esc(item.el.name)}</span></div>`,
      question: `Kto odkrył pierwiastek ${lowerFirst(item.el.name)} (${item.el.symbol})?`,
      options: shuffled,
      correctIndex: shuffled.indexOf(answer),
      explanation: explain
    };
  }
  function buildReverseQuestion(item) {
    const p = item.info.profile;
    const opts = [item.el.name];
    const pool = shuffle(ELEMENTS.filter(e => {
      if (e.z === item.el.z) return false;
      const di = discoveryInfo(e.z);
      return !(di && di.profile && di.profile.id === p.id);
    }));
    for (const e of pool) {
      if (opts.length >= 4) break;
      if (opts.some(o => namesConflict(o, e.name))) continue;
      opts.push(e.name);
    }
    if (opts.length < 4) return null;
    const shuffled = shuffle(opts);
    return {
      promptHtml: `<div class="quiz-prompt-person">${chemistPhotoHtml(p, { className: 'quiz-photo', color: '#2dd4bf' })}<div><span class="q-kicker">${ic('users')} Odkrywca</span><h3>${esc(p.name)}</h3><span class="quiz-sub">${esc(p.years)} · ${esc(p.country)}</span></div></div>`,
      question: `Który z tych pierwiastków odkrył(a) ${p.name}?`,
      options: shuffled,
      correctIndex: shuffled.indexOf(item.el.name),
      explanation: `${item.el.name} (${item.el.symbol})${item.el.year === null ? ' — znany od starożytności.' : ` — odkryty w ${item.el.year} r.`}`
    };
  }
  function buildDiscoveryQuiz(count = QUIZ_LENGTH) {
    const infoByZ = ELEMENTS.map(el => ({ el, info: discoveryInfo(el.z) })).filter(x => x.info && x.info.name);
    const allNames = [];
    CHEMISTS.forEach(c => { if (c.name && !allNames.includes(c.name)) allNames.push(c.name); });
    infoByZ.forEach(x => { if (!allNames.includes(x.info.name)) allNames.push(x.info.name); });
    const whoPool = infoByZ.filter(x => x.info.profile);
    const counts = {};
    infoByZ.forEach(x => {
      const pid = x.info.profile && x.info.profile.id;
      if (pid) counts[pid] = (counts[pid] || 0) + 1;
    });
    const reversePool = infoByZ.filter(x => x.info.profile && counts[x.info.profile.id] === 1);
    const questions = [];
    const used = new Set();
    let guard = 0;
    while (questions.length < count && guard < 300) {
      guard++;
      const wantReverse = reversePool.length > 0 && Math.random() < 0.35;
      let q = null, key = null;
      if (wantReverse) {
        const item = reversePool[Math.floor(Math.random() * reversePool.length)];
        key = 'r:' + item.info.profile.id;
        if (used.has(key)) continue;
        q = buildReverseQuestion(item);
      } else {
        if (!whoPool.length) continue;
        const item = whoPool[Math.floor(Math.random() * whoPool.length)];
        key = 'w:' + item.el.z;
        if (used.has(key)) continue;
        q = buildWhoQuestion(item, allNames);
      }
      if (!q) continue;
      used.add(key);
      questions.push(q);
    }
    for (const item of shuffle(whoPool)) {
      if (questions.length >= count) break;
      const key = 'w:' + item.el.z;
      if (used.has(key)) continue;
      const q = buildWhoQuestion(item, allNames);
      if (q) { used.add(key); questions.push(q); }
    }
    return questions;
  }
  function openDiscovererQuiz() {
    if (!CHEMISTS.length) return;
    const questions = buildDiscoveryQuiz(QUIZ_LENGTH);
    if (!questions.length) {
      showToast({ title: 'Quiz', name: 'Brak danych do quizu', icon: 'info', duration: 2200 });
      return;
    }
    playSound('click');
    if (!document.body.classList.contains('modal-open')) lastFocused = document.activeElement;
    discovererQuiz = { questions, index: 0, score: 0, xp: 0, answers: [], done: false };
    renderDiscovererQuiz('[data-quiz-answer]');
  }
  function renderDiscovererQuiz(focusSelector) {
    const root = $('#modal-root');
    if (!root || !discovererQuiz) return;
    const qz = discovererQuiz;
    let body;
    if (qz.done) {
      const total = qz.questions.length;
      const pct = total ? Math.round(qz.score / total * 100) : 0;
      const perfect = qz.score === total;
      const title = perfect ? 'Perfekcyjny wynik!' : qz.score >= Math.ceil(total * 0.6) ? 'Świetna robota!' : 'Dobra próba!';
      const msg = perfect
        ? 'Znasz historię pierwiastków jak prawdziwy ekspert! Osiągnąłeś pełny wynik i zdobyłeś dodatkowy bonus XP.'
        : qz.score >= Math.ceil(total * 0.6)
          ? 'Całkiem nieźle! Zajrzyj do działu „Odkrywcy”, aby poznać pozostałe sylwetki i wrócić po jeszcze lepszy wynik.'
          : 'Nie poddawaj się — przeczytaj kilka sylwetek odkrywców i spróbuj ponownie. Za chwilę pójdzie znacznie lepiej!';
      const reward = qz.reward;
      const rewardHtml = reward ? `<div class="quiz-reward${reward.granted ? ' rarity-' + reward.rarity : ' none'}">
        <div class="quiz-reward-head">${ic('atom')} Nagroda za quiz ${reward.granted ? rarityBadgeHtml(reward.rarity) : '<span class="rarity-badge none">Brak nagrody</span>'}</div>
        ${reward.granted ? rewardGrantedCoreHtml(reward) : rewardMissCoreHtml(reward)}
        ${reward.granted ? `<button class="btn btn-primary btn-sm quiz-reward-btn" type="button" data-open-atoms>${ic('atom')} Otwórz laboratorium atomów</button>` : ''}
      </div>` : '';
      body = `<div class="quiz-result">
        <div class="quiz-result-ico">${ic(perfect ? 'trophy' : 'medal')}</div>
        <h2 id="quiz-title">${title}</h2>
        <p class="quiz-result-score">Twój wynik: <b>${qz.score} / ${total}</b> (${pct}%)</p>
        <p>${msg}</p>
        <div class="quiz-result-xp">${ic('bolt')} +${qz.xp} XP w tej rundzie · rekord: ${state.discoveryQuizBest} / ${total}</div>
        ${rewardHtml}
        <div class="quiz-result-actions">
          <button class="btn btn-primary" type="button" data-quiz-restart>${ic('refresh')} Zagraj ponownie</button>
          <button class="btn btn-ghost" type="button" data-modal-close>${ic('check')} Zamknij</button>
        </div>
      </div>`;
    } else {
      const q = qz.questions[qz.index];
      const ans = qz.answers[qz.index] || null;
      const optionsHtml = q.options.map((opt, i) => {
        let cls = 'quiz-opt';
        let mark = '';
        if (ans) {
          if (i === q.correctIndex) { cls += ' correct'; mark = ic('check'); }
          else if (i === ans.choice) { cls += ' wrong'; mark = ic('close'); }
          else cls += ' dimmed';
        }
        return `<button type="button" class="${cls}" data-quiz-answer="${i}"${ans ? ' disabled' : ''}>
          <span class="quiz-key">${i + 1}</span><span class="quiz-opt-text">${esc(opt)}</span><span class="quiz-mark">${mark}</span>
        </button>`;
      }).join('');
      const fb = ans ? `<div class="feedback ${ans.correct ? 'ok' : 'bad'}">
        <span class="fb-icon">${ic(ans.correct ? 'check' : 'close')}</span>
        <div class="fb-main">
          <div class="fb-title">${ans.correct ? 'Dobrze!' : 'Niestety, nie tym razem'}${ans.correct ? '<span class="fb-xp">+10 XP</span>' : ''}</div>
          <div class="fb-text">${esc(q.explanation)}</div>
        </div>
        <button class="btn ${ans.correct ? 'btn-primary' : 'btn-ghost'} fb-next" type="button" data-quiz-next>${qz.index + 1 >= qz.questions.length ? 'Zobacz wynik' : 'Następne pytanie'} ${ic('arrow-right')}</button>
      </div>` : '';
      const progressPct = Math.round((qz.index + (ans ? 1 : 0)) / qz.questions.length * 100);
      body = `<div class="quiz-head">
        <span class="eyebrow plain">${ic('lightbulb')} Quiz odkrywców</span>
        <div class="quiz-meta"><span>Pytanie <b>${qz.index + 1}</b> / ${qz.questions.length}</span><span class="quiz-score">${ic('star')} ${qz.score} pkt</span></div>
      </div>
      <div class="quiz-progress"><div style="width:${progressPct}%"></div></div>
      <div class="quiz-card">
        <div class="quiz-prompt">${q.promptHtml}</div>
        <h3 class="quiz-question" id="quiz-title">${esc(q.question)}</h3>
      </div>
      <div class="quiz-options">${optionsHtml}</div>
      ${fb}`;
    }
    root.innerHTML = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal quiz-modal" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
        <button class="icon-btn modal-close" type="button" data-modal-close aria-label="Zamknij quiz">${ic('close')}</button>
        ${body}
      </div>
    </div>`;
    document.body.classList.add('modal-open');
    if (focusSelector) {
      window.setTimeout(() => {
        const el = root.querySelector(focusSelector);
        if (el && el.isConnected) { try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
      }, 40);
    }
  }
  function handleQuizAnswer(choice) {
    if (!discovererQuiz || discovererQuiz.done) return;
    const qz = discovererQuiz;
    if (qz.answers[qz.index]) return;
    const q = qz.questions[qz.index];
    const correct = choice === q.correctIndex;
    qz.answers[qz.index] = { choice, correct };
    if (correct) {
      qz.score++;
      qz.xp += 10;
      state.discoveryQuizCorrect++;
      addXp(10);
      playSound('correct');
    } else {
      playSound('wrong');
    }
    commit();
    renderDiscovererQuiz('[data-quiz-next]');
  }
  function finishDiscovererQuiz() {
    if (!discovererQuiz || discovererQuiz.done) return;
    const qz = discovererQuiz;
    qz.done = true;
    state.discoveryQuizRuns++;
    if (qz.score > state.discoveryQuizBest) state.discoveryQuizBest = qz.score;
    if (qz.score === qz.questions.length) {
      qz.xp += 15;
      addXp(15);
    }
    const mistakes = Math.max(0, qz.questions.length - qz.score);
    qz.reward = evaluateRoundReward({ mistakes, canReward: true });
    commit();
    playSound(qz.score >= Math.ceil(qz.questions.length * 0.6) ? 'win' : 'click');
    renderDiscovererQuiz('[data-quiz-restart]');
    if (currentView === 'discoverers') renderDiscoverers();
  }
  function handleQuizNext() {
    if (!discovererQuiz || discovererQuiz.done) return;
    if (!discovererQuiz.answers[discovererQuiz.index]) return;
    playSound('click');
    if (discovererQuiz.index + 1 >= discovererQuiz.questions.length) finishDiscovererQuiz();
    else {
      discovererQuiz.index++;
      renderDiscovererQuiz('[data-quiz-answer]');
    }
  }

  /* ============================================================
     Centrum
     ============================================================ */
  function elementOfDay() {
    const now = new Date();
    const dayIndex = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return BY_Z[(dayIndex % 118) + 1];
  }
  function modeCardHtml(m) {
    const ms = ensureModeStat(m.id);
    const best = ms.played > 0
      ? `<span class="mode-best">${ic('star')} Rekord: ${ms.best} pkt</span>`
      : `<span class="mode-best muted">${ic('spark')} Nowy tryb — zagraj pierwszy raz</span>`;
    return `<button class="mode-card glass" type="button" data-mode="${m.id}" style="--mc:${m.color}">
      <div class="mode-top"><span class="mode-ico">${ic(m.icon)}</span><span class="mode-tag">${esc(m.tagline)}</span></div>
      <h3>${esc(m.name)}</h3>
      <p>${esc(m.desc)}</p>
      <div class="mode-foot">${best}<span class="mode-play">${m.kind === 'arcade' ? 'Start' : 'Wybierz'} ${ic('arrow-right')}</span></div>
    </button>`;
  }
  function renderHome() {
    const info = xpInfo();
    const daily = state.daily;
    const dailyPct = Math.min(100, Math.round(daily.answered / DAILY_GOAL * 100));
    const done = daily.answered >= DAILY_GOAL;
    const profile = $('#home-profile');
    if (profile) {
      profile.innerHTML = `
        <div class="profile-head">
          <div class="level-ring"><b>${info.level}</b><small>poziom</small></div>
          <div class="profile-id">
            <div class="profile-name-row">
              <span class="profile-title">${esc(playerNick())}</span>
              <button class="profile-edit-btn" type="button" data-edit-nick aria-label="Zmień nick">${ic('tag')} Zmień nick</button>
            </div>
            <div class="profile-sub">${esc(info.title)} · ${state.xp} XP · ${state.correct} poprawnych odpowiedzi</div>
          </div>
        </div>
        <div class="xp-bar"><span style="width:${info.pct}%"></span></div>
        <div class="xp-meta"><span><b>${info.into}</b> / ${info.next - info.cur} XP do poziomu ${info.level + 1}</span><span>Razem: <b>${state.xp} XP</b></span></div>
        <div class="profile-grid">
          <div class="pstat"><span class="pstat-ico" style="--pc:#2dd4bf">${ic('check')}</span><div><b>${state.correct}</b><small>poprawne odpowiedzi</small></div></div>
          <div class="pstat"><span class="pstat-ico" style="--pc:#a78bfa">${ic('grid')}</span><div><b>${countMasteredEl()}/118</b><small>opanowane pierwiastki</small></div></div>
          <div class="pstat"><span class="pstat-ico" style="--pc:#fb7185">${ic('flask')}</span><div><b>${countMasteredCp()}/${COMPOUNDS.length}</b><small>opanowane wzory</small></div></div>
          <div class="pstat"><span class="pstat-ico" style="--pc:#fbbf24">${ic('flame')}</span><div><b>${state.bestCombo}</b><small>najlepsza seria</small></div></div>
        </div>
        <button class="profile-inbox-link" type="button" data-open-inbox>
          <span class="pil-ico">${ic('mail')}</span>
          <span class="pil-copy"><strong>Darmowa skrzynka</strong><small>Powiadomienia, nagrody i prezent powitalny</small></span>
          <span class="pil-count" id="profile-inbox-count">${unreadNotificationCount() ? `${unreadNotificationCount()} ${plural(unreadNotificationCount(), 'nowe', 'nowe', 'nowych')}` : 'Brak nowych'}</span>
        </button>
        <div class="daily-goal${done ? ' done' : ''}">
          <div class="daily-goal-top"><span>${done ? '✓ Cel dzienny osiągnięty!' : 'Cel dzienny: odpowiedz na 20 pytań'}</span><span>${Math.min(daily.answered, DAILY_GOAL)} / ${DAILY_GOAL}</span></div>
          <div class="xp-bar"><span style="width:${dailyPct}%"></span></div>
        </div>`;
    }
    const el = elementOfDay();
    const eod = $('#element-of-day');
    if (eod && el) {
      const cat = CATEGORIES[el.cat];
      eod.innerHTML = `<div class="eod-card glass">
        <button class="eod-tile" type="button" data-el="${el.z}" style="--tc:${cat.color}" aria-label="Otwórz kartę pierwiastka ${esc(el.name)}">
          <span class="eod-tile-model" aria-hidden="true">${atomVisualHtml(el.z, 'none', { size: 72, compact: true })}</span>
          <span class="num">${el.z}</span><span class="sym">${esc(el.symbol)}</span><span class="nm">${esc(el.name)}</span>
        </button>
        <div class="eod-info">
          <span class="cat-chip" style="--tc:${cat.color}">${esc(cat.name)}</span>
          <h3>${esc(el.name)} <span>${esc(el.symbol)}</span></h3>
          <p>${esc(el.fact)}</p>
          <div class="eod-meta">
            <span>Liczba atomowa: <b>${el.z}</b></span>
            <span>Masa: <b>${esc(formatMass(el.mass))} u</b></span>
            <span>Okres: <b>${el.period}</b>, grupa: <b>${esc(el.groupDisplay)}</b></span>
            <span>Konfiguracja: <b>${el.configHtml}</b></span>
          </div>
        </div>
        <div class="eod-actions">
          <button class="btn btn-primary" type="button" data-el="${el.z}">${ic('search')} Karta pierwiastka</button>
          <button class="btn btn-ghost" type="button" data-mode="type-sym">${ic('keyboard')} Zagraj: Wpisz symbol</button>
        </div>
      </div>`;
    }
    const homeModes = $('#home-modes');
    if (homeModes) {
      const popular = ['sym2name', 'name2sym', 'find-table', 'formula2name', 'pairs', 'challenge'];
      homeModes.innerHTML = popular.map(id => modeCardHtml(MODE_BY_ID[id])).join('');
    }
    renderFactOfDay();
    renderHomeDiscoverer();
    const atomTeaser = $('#home-atom-teaser-text');
    if (atomTeaser) {
      const tokens = ATOMS.reduce((sum, a) => sum + tokenTotal(a.z), 0);
      const built = ATOMS.filter(a => !!(state.atoms && state.atoms[a.z])).length;
      const idleNow = ensureIdleState();
      const idleNote = idleNow.pending.length
        ? ` Automatyczna synteza ma gotowe ${idleNow.pending.length} ${plural(idleNow.pending.length, 'próbkę', 'próbki', 'próbek')} do odebrania.`
        : '';
      atomTeaser.textContent = tokens || built
        ? `W ekwipunku masz ${tokens} ${plural(tokens, 'pierwiastek', 'pierwiastki', 'pierwiastków')}, a w kolekcji ${built} z ${ATOMS.length} atomów.${idleNote} Ukończ kolejny quiz, aby zdobyć następne próbki i naładować syntezę idle.`
        : 'Za ukończony quiz zdobywasz pierwiastki — bez błędów legendarny, z jednym błędem elitarny, z dwoma unikatowy. Nagrody ładują automatyczną syntezę (idle), a łącząc pierwiastki, tworzysz modele atomów i poznajesz ich właściwości oraz zastosowania.';
    }
  }
  function renderModes() {
    const grid = $('#modes-grid');
    if (grid) grid.innerHTML = MODES.map(modeCardHtml).join('');
  }

  /* ============================================================
     Wzory i skróty
     ============================================================ */
  const formulaState = { query: '', cat: 'all' };
  function renderFormulas() {
    const q = norm(formulaState.query.trim());
    const cat = formulaState.cat;
    const list = COMPOUNDS.filter(c => {
      const okCat = cat === 'all' || c.c === cat;
      const okQ = !q || norm(c.search).includes(q);
      return okCat && okQ;
    });
    const mastered = countMasteredCp();
    const progress = $('#formula-progress');
    if (progress) {
      const pct = Math.round(mastered / COMPOUNDS.length * 100);
      progress.innerHTML = `<span class="fp-text"><b>${mastered}</b> z ${COMPOUNDS.length} wzorów opanowanych</span>` +
        `<div class="xp-bar"><span style="width:${pct}%"></span></div>` +
        `<span class="fp-text">${pct}% bazy</span>`;
    }
    const chips = $('#formula-cats');
    if (chips) {
      const all = [{ id: 'all', name: 'Wszystkie', count: COMPOUNDS.length }].concat(
        Object.keys(COMPOUND_CATS).map(id => ({
          id, name: COMPOUND_CATS[id].name, count: COMPOUNDS.filter(c => c.c === id).length
        }))
      );
      chips.innerHTML = all.map(c =>
        `<button type="button" class="filter-chip${formulaState.cat === c.id ? ' active' : ''}" data-formula-cat="${c.id}" aria-pressed="${formulaState.cat === c.id}">` +
        `${esc(c.name)} <span class="cnt">${c.count}</span></button>`
      ).join('');
    }
    const grid = $('#formula-grid');
    if (grid) {
      grid.innerHTML = list.map(c => {
        const cc = COMPOUND_CATS[c.c].color;
        const streak = state.masteryCp[c.f] || 0;
        const foot = streak >= 3
          ? `<span class="fc-mastered">✓ Opanowany</span><span>3/3</span>`
          : `<span>${masteryDotsHtml(streak)}</span><span>Postęp ${streak}/3</span>`;
        const model = moleculeVisualHtml(c.f, { name: c.n, size: 60, compact: true, cap: 8, tc: cc });
        return `<article class="formula-card glass" style="--cc:${cc}">
          <div class="fc-top">
            <div class="fc-model">${model}</div>
            <div class="fc-top-info">
              <span class="fc-cat">${esc(COMPOUND_CATS[c.c].name)}</span>
              <div class="fc-formula">${formulaHtml(c.f)}</div>
              <div class="fc-name">${esc(c.n)}</div>
              ${c.alt ? `<div class="fc-alt">inaczej: ${esc(c.alt)}</div>` : ''}
            </div>
          </div>
          <p class="fc-desc">${esc(c.d)}</p>
          <div class="fc-foot">${foot}</div>
        </article>`;
      }).join('');
    }
    const empty = $('#formula-empty');
    if (empty) empty.hidden = list.length > 0;
    const clear = $('#formula-search-clear');
    if (clear) clear.hidden = !formulaState.query;
  }

  /* ============================================================
     Laboratorium atomów — nagrody, ekwipunek i synteza
     ============================================================ */
  const SHELL_EXCEPTIONS = {
    24: [2, 8, 13, 1], 29: [2, 8, 18, 1], 47: [2, 8, 18, 18, 1], 79: [2, 8, 18, 32, 18, 1]
  };
  function electronShells(z) {
    if (SHELL_EXCEPTIONS[z]) return SHELL_EXCEPTIONS[z].slice();
    const order = [
      ['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6],
      ['5s', 2], ['4d', 10], ['5p', 6], ['6s', 2], ['4f', 14], ['5d', 10], ['6p', 6],
      ['7s', 2], ['5f', 14], ['6d', 10], ['7p', 6]
    ];
    let left = z;
    const shells = [];
    for (const [orb, cap] of order) {
      if (left <= 0) break;
      const n = Number(orb[0]);
      const take = Math.min(cap, left);
      shells[n - 1] = (shells[n - 1] || 0) + take;
      left -= take;
    }
    for (let i = 0; i < shells.length; i++) shells[i] = shells[i] || 0;
    while (shells.length > 1 && shells[shells.length - 1] === 0) shells.pop();
    return shells;
  }
  /* ============================================================
     Modele 3D cząsteczek — kule atomów połączone pałeczkami
     Lekki CSS 3D (bez WebGL): działa płynnie w WebView i wielu kartach.
     ============================================================ */
  const BY_SYMBOL = {};
  ELEMENTS.forEach(e => { BY_SYMBOL[e.symbol] = e; });
  const MOL_BALL_COLORS = {
    H: '#e8eefc', C: '#64748b', N: '#60a5fa', O: '#f87171', F: '#86efac', Cl: '#4ade80', Br: '#c2703d', I: '#c084fc',
    S: '#facc15', P: '#fb923c', Na: '#c084fc', K: '#a78bfa', Li: '#f472b6', Mg: '#34d399', Ca: '#4ade80', Al: '#94a3b8',
    Si: '#f0abfc', Fe: '#fb923c', Cu: '#f97316', Zn: '#a1a1aa', Ag: '#cbd5e1', Au: '#fbbf24', Ba: '#f59e0b',
    Mn: '#e879f9', He: '#67e8f9', Ne: '#67e8f9', Ar: '#a5b4fc', Kr: '#a5b4fc', Xe: '#a5b4fc',
    Be: '#fde047', B: '#fda4af', Se: '#fb7185', As: '#a78bfa', Pb: '#94a3b8', Hg: '#cbd5e1'
  };
  const MOL_NAMED = {
    1: { f: 'H2O', n: 'woda' }, 2: { f: 'He', n: 'pojedynczy atom helu' }, 3: { f: 'Li2O', n: 'tlenek litu' },
    4: { f: 'BeO', n: 'tlenek berylu' }, 5: { f: 'B2O3', n: 'tlenek boru' }, 6: { f: 'CH4', n: 'metan' },
    7: { f: 'NH3', n: 'amoniak' }, 8: { f: 'H2O', n: 'woda' }, 9: { f: 'F2', n: 'fluor cząsteczkowy' },
    10: { f: 'Ne', n: 'pojedynczy atom neonu' }, 11: { f: 'NaCl', n: 'chlorek sodu' }, 12: { f: 'MgO', n: 'tlenek magnezu' },
    13: { f: 'Al2O3', n: 'tlenek glinu' }, 14: { f: 'SiO2', n: 'dwutlenek krzemu' }, 15: { f: 'P4', n: 'cząsteczka fosforu P₄' },
    16: { f: 'SO2', n: 'dwutlenek siarki' }, 17: { f: 'NaCl', n: 'chlorek sodu' }, 18: { f: 'Ar', n: 'pojedynczy atom argonu' },
    19: { f: 'KCl', n: 'chlorek potasu' }, 20: { f: 'CaCO3', n: 'węglan wapnia' }, 26: { f: 'Fe2O3', n: 'tlenek żelaza(III)' },
    29: { f: 'CuO', n: 'tlenek miedzi(II)' }, 35: { f: 'Br2', n: 'brom cząsteczkowy' }, 36: { f: 'Kr', n: 'pojedynczy atom kryptonu' },
    53: { f: 'I2', n: 'jod cząsteczkowy' }, 54: { f: 'Xe', n: 'pojedynczy atom ksenonu' }, 79: { f: 'Au', n: 'pojedynczy atom złota' },
    86: { f: 'Rn', n: 'pojedynczy atom radonu' }, 118: { f: 'Og', n: 'pojedynczy atom oganesonu' }
  };
  const MOL_VALENCE = {
    H: 1, Li: 1, Na: 1, K: 1, Rb: 1, Cs: 1, Fr: 1, Ag: 1, Au: 1,
    Be: 2, Mg: 2, Ca: 2, Sr: 2, Ba: 2, Ra: 2, Zn: 2, Cd: 2, Hg: 2, Cu: 2, Ni: 2, Co: 2, Pb: 2, Sn: 2, O: 2,
    B: 3, Al: 3, Ga: 3, In: 3, N: 5, P: 5, S: 6, F: 1, Cl: 1, Br: 1, I: 1,
    C: 4, Si: 4, Ge: 4, Ti: 4, Fe: 3, Cr: 6, Mn: 7, Zr: 4, V: 5, Nb: 5, Ta: 5, Mo: 6, W: 6, U: 6,
    He: 0, Ne: 0, Ar: 0, Kr: 0, Xe: 0, Rn: 0, Og: 0
  };
  function molValence(sym) {
    if (sym in MOL_VALENCE) return MOL_VALENCE[sym];
    const el = BY_SYMBOL[sym];
    if (!el) return 2;
    if (el.cat === 'noble') return 0;
    if (el.cat === 'alkali' || el.cat === 'halogen') return 1;
    if (el.cat === 'alkaline') return 2;
    if (el.group === 13) return 3;
    if (el.group === 14) return 4;
    if (el.group === 15) return 3;
    if (el.group === 16) return 2;
    return 3;
  }
  function molIsMetal(sym) {
    const el = BY_SYMBOL[sym];
    return !!el && ['alkali', 'alkaline', 'transition', 'post', 'lanthanide', 'actinide'].includes(el.cat);
  }
  function molParseCache() { return molParseCache.map || (molParseCache.map = new Map()); }
  function parseMoleculeFormula(formula) {
    const key = String(formula || '').trim();
    const cache = molParseCache();
    if (cache.has(key)) return cache.get(key);
    let i = 0;
    function group() {
      const order = [], counts = {};
      const add = (sym, n) => { if (!counts[sym]) { counts[sym] = 0; order.push(sym); } counts[sym] += n; };
      while (i < key.length) {
        const ch = key[i];
        if (ch === '(') {
          i++;
          const sub = group();
          let num = '';
          while (i < key.length && /\d/.test(key[i])) num += key[i++];
          const mult = num ? parseInt(num, 10) : 1;
          sub.order.forEach(s => add(s, sub.counts[s] * mult));
        } else if (ch === ')') { i++; break; }
        else if (/[A-Z]/.test(ch)) {
          let sym = ch; i++;
          while (i < key.length && /[a-z]/.test(key[i])) sym += key[i++];
          let num = '';
          while (i < key.length && /\d/.test(key[i])) num += key[i++];
          add(sym, num ? parseInt(num, 10) : 1);
        } else { i++; }
      }
      return { order, counts };
    }
    const res = group();
    cache.set(key, res);
    return res;
  }
  function moleculeGraph(formula) {
    const parsed = parseMoleculeFormula(formula);
    const atoms = [];
    parsed.order.forEach(sym => {
      if (!BY_SYMBOL[sym]) return;
      for (let k = 0; k < parsed.counts[sym]; k++) atoms.push({ sym });
    });
    const total = atoms.length;
    if (!total) return { atoms: [], bonds: [], total: 0, formula };
    if (total === 1) return { atoms, bonds: [], total, formula };
    const rem = atoms.map(a => molValence(a.sym));
    const bonds = [];
    const paired = new Set();
    const keyPair = (a, b) => a < b ? a + '-' + b : b + '-' + a;
    if (formula === 'C6H6' && total === 12) {
      const cs = [], hs = [];
      atoms.forEach((a, idx) => { (a.sym === 'C' ? cs : hs).push(idx); });
      for (let k = 0; k < cs.length; k++) bonds.push([cs[k], cs[(k + 1) % cs.length], 1]);
      hs.forEach((h, k) => { if (cs[k % cs.length] !== undefined) bonds.push([h, cs[k % cs.length], 1]); });
      return { atoms, bonds, total, formula };
    }
    if (formula === 'P4' && total === 4 && atoms.every(a => a.sym === 'P')) {
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) bonds.push([i, j, 1]);
      return { atoms, bonds, total, formula };
    }
    const enScore = sym => {
      if (sym === 'O') return 100;
      if (sym === 'F' || sym === 'Cl' || sym === 'Br' || sym === 'I') return 90;
      if (sym === 'N') return 85;
      if (sym === 'S') return 60;
      if (sym === 'C') return 50;
      if (sym === 'P') return 40;
      return 20;
    };
    /* Najpierw szkielet atomów ciężkich (bez wodoru) — drzewo wiązań bez zbędnych cykli. */
    const heavy = atoms.map((a, i) => a.sym !== 'H' ? i : -1).filter(i => i >= 0);
    const parent = new Map(heavy.map(i => [i, i]));
    const findRoot = x => {
      while (parent.get(x) !== x) {
        parent.set(x, parent.get(parent.get(x)));
        x = parent.get(x);
      }
      return x;
    };
    const unionRoot = (a, b) => {
      const ra = findRoot(a), rb = findRoot(b);
      if (ra === rb) return false;
      parent.set(ra, rb);
      return true;
    };
    let heavyBonds = 0;
    const heavyTarget = Math.max(0, heavy.length - 1);
    while (heavyBonds < heavyTarget) {
      let best = null, bestScore = -Infinity;
      for (let a = 0; a < total; a++) {
        if (atoms[a].sym === 'H' || rem[a] <= 0) continue;
        for (let b = a + 1; b < total; b++) {
          if (atoms[b].sym === 'H' || rem[b] <= 0) continue;
          if (paired.has(keyPair(a, b))) continue;
          if (findRoot(a) === findRoot(b)) continue;
          const sa = atoms[a].sym, sb = atoms[b].sym;
          const ma = molIsMetal(sa), mb = molIsMetal(sb);
          let score = rem[a] + rem[b];
          if (sa !== sb) score += 6;
          if (sa === 'O' && sb === 'O') score -= 100;
          if (ma && mb) score -= 30;
          if (ma !== mb) {
            const non = ma ? sb : sa;
            score += ['O', 'F', 'Cl', 'Br', 'I', 'N'].includes(non) ? 12 : -10;
          } else if (!ma) {
            score += 2;
            if (sa === 'C' && sb === 'C') score += 28;
            else if (sa === 'O' || sb === 'O') score += 6;
          }
          if (score > bestScore) { bestScore = score; best = [a, b]; }
        }
      }
      if (!best || bestScore < -20) break;
      const [a, b] = best;
      bonds.push([a, b, 1]);
      paired.add(keyPair(a, b));
      unionRoot(a, b);
      rem[a]--; rem[b]--;
      heavyBonds++;
    }
    /* Połącz odrębne fragmenty szkieletu, żeby model był jedną cząsteczką. */
    const componentLabels = () => {
      const adj = new Map(atoms.map((_, i) => [i, []]));
      bonds.forEach(([a, b]) => { adj.get(a).push(b); adj.get(b).push(a); });
      const comp = new Array(total).fill(-1);
      let cid = 0;
      heavy.forEach(h => {
        if (comp[h] !== -1) return;
        const stack = [h]; comp[h] = cid;
        while (stack.length) {
          const cur = stack.pop();
          adj.get(cur).forEach(nx => { if (comp[nx] === -1) { comp[nx] = cid; stack.push(nx); } });
        }
        cid++;
      });
      return { comp, cid };
    };
    let guard = 0;
    while (heavy.length > 1 && guard++ < total) {
      const { comp, cid } = componentLabels();
      if (cid <= 1) break;
      let best = null, bestScore = -Infinity;
      for (let i = 0; i < heavy.length; i++) for (let j = i + 1; j < heavy.length; j++) {
        const a = heavy[i], b = heavy[j];
        if (comp[a] === comp[b] || paired.has(keyPair(a, b))) continue;
        const score = (rem[a] > 0 ? rem[a] : 0) + (rem[b] > 0 ? rem[b] : 0) - (atoms[a].sym === 'O' && atoms[b].sym === 'O' ? 30 : 0);
        if (score > bestScore) { bestScore = score; best = [a, b]; }
      }
      if (!best) break;
      const [a, b] = best;
      bonds.push([a, b, 1]);
      paired.add(keyPair(a, b));
      if (rem[a] > 0) rem[a]--;
      if (rem[b] > 0) rem[b]--;
    }
    /* Wodór łączymy z najbardziej elektroujemnym dostępnym atomem. */
    atoms.forEach((a, h) => {
      if (a.sym !== 'H') return;
      let best = -1, bestScore = -Infinity;
      for (let x = 0; x < total; x++) {
        if (atoms[x].sym === 'H' || paired.has(keyPair(h, x)) || rem[x] <= 0) continue;
        const sc = enScore(atoms[x].sym) + rem[x];
        if (sc > bestScore) { bestScore = sc; best = x; }
      }
      if (best < 0) {
        for (let x = 0; x < total; x++) {
          if (atoms[x].sym === 'H' || paired.has(keyPair(h, x)) || molValence(atoms[x].sym) === 0) continue;
          const sc = enScore(atoms[x].sym);
          if (sc > bestScore) { bestScore = sc; best = x; }
        }
      }
      if (best >= 0) {
        bonds.push([h, best, 1]);
        paired.add(keyPair(h, best));
        if (rem[best] > 0) rem[best]--;
        rem[h] = 0;
      }
    });
    return { atoms, bonds, total, formula };
  }
  function layoutMolecule(graph, opts = {}) {
    const atoms = graph.atoms || [], bonds = graph.bonds || [];
    const total = atoms.length;
    if (!total) return { atoms: [], bonds: [], total: 0, shown: 0, truncated: false };
    if (total === 1) return { atoms: [{ sym: atoms[0].sym, x: 0, y: 0, z: 0 }], bonds: [], total, shown: 1, truncated: false };
    const cap = Math.max(2, opts.cap || 10);
    let selected = atoms.map((_, i) => i);
    let truncated = false;
    if (total > cap) {
      truncated = true;
      const adj = new Map(atoms.map((_, i) => [i, []]));
      bonds.forEach(([a, b]) => { adj.get(a).push(b); adj.get(b).push(a); });
      const heavy = atoms.map((a, i) => a.sym !== 'H' ? i : -1).filter(i => i >= 0);
      let center = heavy[0] !== undefined ? heavy[0] : 0, centerScore = -1;
      (heavy.length ? heavy : atoms.map((_, i) => i)).forEach(i => {
        const sc = adj.get(i).length * 10 + (atoms[i].sym === 'C' ? 5 : 0);
        if (sc > centerScore) { centerScore = sc; center = i; }
      });
      const chosen = [center];
      const chosenSet = new Set(chosen);
      const heavyCap = Math.min(cap, heavy.length || cap);
      const queue = [center];
      while (queue.length && chosen.length < heavyCap) {
        const cur = queue.shift();
        const nbrs = adj.get(cur).slice().sort((a, b) => {
          const ha = atoms[a].sym === 'H' ? 0 : 1, hb = atoms[b].sym === 'H' ? 0 : 1;
          if (ha !== hb) return hb - ha;
          return (adj.get(b).length - adj.get(a).length) || (a - b);
        });
        for (const nb of nbrs) {
          if (chosen.length >= heavyCap) break;
          if (atoms[nb].sym === 'H') continue;
          if (chosenSet.has(nb)) continue;
          chosen.push(nb); chosenSet.add(nb); queue.push(nb);
        }
      }
      /* Jeśli wszystkie atomy ciężkie się mieszczą, dołączamy też wodory przy wybranym szkielecie. */
      if (heavy.length <= cap && chosen.length < cap) {
        const hydrogen = [];
        atoms.forEach((a, i) => {
          if (a.sym !== 'H') return;
          const attached = (adj.get(i) || []).filter(nb => chosenSet.has(nb)).length;
          hydrogen.push({ i, attached });
        });
        hydrogen.sort((a, b) => (b.attached - a.attached) || (a.i - b.i));
        hydrogen.forEach(({ i }) => {
          if (chosen.length >= cap) return;
          if (!chosenSet.has(i)) { chosen.push(i); chosenSet.add(i); }
        });
      }
      for (let i = 0; i < total && chosen.length < cap; i++) {
        if (!chosenSet.has(i)) { chosen.push(i); chosenSet.add(i); }
      }
      selected = chosen;
    }
    const indexMap = new Map();
    selected.forEach((orig, k) => indexMap.set(orig, k));
    const list = selected.map(orig => atoms[orig]);
    const localBonds = bonds
      .filter(([a, b]) => indexMap.has(a) && indexMap.has(b))
      .map(([a, b]) => [indexMap.get(a), indexMap.get(b)]);
    const n = list.length;
    const deg = new Array(n).fill(0);
    localBonds.forEach(([a, b]) => { deg[a]++; deg[b]++; });
    let centerIdx = 0;
    for (let i = 1; i < n; i++) {
      const better = deg[i] > deg[centerIdx] ||
        (deg[i] === deg[centerIdx] && list[i].sym !== 'H' && list[centerIdx].sym === 'H');
      if (better) centerIdx = i;
    }
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pos = list.map((a, i) => {
      if (i === centerIdx) return { x: 0, y: 0, z: 0 };
      const phi = Math.acos(1 - 2 * ((i + 0.5) / n));
      const theta = golden * (i + 0.7);
      const rad = 1.15;
      return { x: Math.sin(phi) * Math.cos(theta) * rad, y: Math.sin(phi) * Math.sin(theta) * rad, z: Math.cos(phi) * rad };
    });
    const iterations = n > 8 ? 60 : 80;
    for (let step = 0; step < iterations; step++) {
      const force = pos.map(() => ({ x: 0, y: 0, z: 0 }));
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        let dx = pos[i].x - pos[j].x, dy = pos[i].y - pos[j].y, dz = pos[i].z - pos[j].z;
        let d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 0.0001) {
          dx = ((i * 13 + j * 7) % 11 - 5) * 0.01;
          dy = ((i * 7 + j * 11) % 11 - 5) * 0.01;
          dz = ((i * 5 + j * 13) % 11 - 5) * 0.01;
          d2 = dx * dx + dy * dy + dz * dz + 0.0001;
        }
        const d = Math.sqrt(d2);
        const repel = 0.2 / (d2 + 0.06);
        const fx = (dx / d) * repel, fy = (dy / d) * repel, fz = (dz / d) * repel;
        force[i].x += fx; force[i].y += fy; force[i].z += fz;
        force[j].x -= fx; force[j].y -= fy; force[j].z -= fz;
      }
      localBonds.forEach(([a, b]) => {
        const dx = pos[b].x - pos[a].x, dy = pos[b].y - pos[a].y, dz = pos[b].z - pos[a].z;
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.001;
        const spring = (d - 1) * 0.14;
        const fx = (dx / d) * spring, fy = (dy / d) * spring, fz = (dz / d) * spring;
        force[a].x += fx; force[a].y += fy; force[a].z += fz;
        force[b].x -= fx; force[b].y -= fy; force[b].z -= fz;
      });
      for (let i = 0; i < n; i++) {
        force[i].x -= pos[i].x * 0.02;
        force[i].y -= pos[i].y * 0.02;
        force[i].z -= pos[i].z * 0.02;
        pos[i].x += Math.max(-0.22, Math.min(0.22, force[i].x));
        pos[i].y += Math.max(-0.22, Math.min(0.22, force[i].y));
        pos[i].z += Math.max(-0.22, Math.min(0.22, force[i].z));
      }
      let cx = 0, cy = 0, cz = 0;
      pos.forEach(p => { cx += p.x; cy += p.y; cz += p.z; });
      cx /= n; cy /= n; cz /= n;
      pos.forEach(p => { p.x -= cx; p.y -= cy; p.z -= cz; });
    }
    let maxR = 0;
    pos.forEach(p => { const r = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z); if (r > maxR) maxR = r; });
    if (maxR < 0.0001) maxR = 1;
    const outAtoms = list.map((a, i) => ({ sym: a.sym, x: pos[i].x / maxR, y: pos[i].y / maxR, z: pos[i].z / maxR }));
    return { atoms: outAtoms, bonds: localBonds, total, shown: n, truncated };
  }
  function molColor(sym) {
    if (MOL_BALL_COLORS[sym]) return MOL_BALL_COLORS[sym];
    const el = BY_SYMBOL[sym];
    if (!el) return '#94a3b8';
    return (CATEGORIES[el.cat] && CATEGORIES[el.cat].color) || '#94a3b8';
  }
  function molTextColor(hex) {
    const m = /^#([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return '#f8fafc';
    const n = parseInt(m[1], 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return lum > 0.58 ? '#0b1220' : '#f8fafc';
  }
  function molLayoutCached(formula, cap) {
    const key = String(formula || '') + '|' + cap;
    if (!layoutMolecule.map) layoutMolecule.map = new Map();
    if (layoutMolecule.map.has(key)) return layoutMolecule.map.get(key);
    const layout = layoutMolecule(moleculeGraph(formula), { cap });
    layoutMolecule.map.set(key, layout);
    return layout;
  }
  const MOL_ELEMENT_CACHE = {};
  function moleculeForElement(z) {
    z = Number(z);
    if (MOL_ELEMENT_CACHE[z]) return MOL_ELEMENT_CACHE[z];
    const el = BY_Z[z];
    if (!el) return { f: '', n: '' };
    let res = MOL_NAMED[z] || null;
    if (!res && el.cat === 'noble') res = { f: el.symbol, n: 'pojedynczy atom ' + el.symbol };
    if (!res) {
      let best = null, bestTotal = Infinity;
      COMPOUNDS.forEach(c => {
        const p = parseMoleculeFormula(c.f);
        if (!p.counts[el.symbol]) return;
        const total = p.order.reduce((sum, sym) => sum + p.counts[sym], 0);
        if (total >= 2 && total <= 8 && total < bestTotal) { best = { f: c.f, n: c.n }; bestTotal = total; }
      });
      res = best || { f: el.symbol, n: 'pojedynczy atom ' + el.symbol };
    }
    MOL_ELEMENT_CACHE[z] = res;
    return res;
  }
  function moleculeVisualHtml(formula, opts = {}) {
    const key = String(formula || '').trim();
    if (!key) return '';
    const size = Number(opts.size) || 150;
    const compact = !!opts.compact;
    const cap = opts.cap || (compact ? 7 : 11);
    const layout = molLayoutCached(key, cap);
    if (!layout || !layout.atoms.length) return '';
    const tc = opts.tc || opts.color || '#38bdf8';
    const rarityId = opts.rarityId || 'none';
    const name = opts.name ? String(opts.name) : key;
    const shown = layout.atoms.length;
    const ballPx = Math.max(compact ? 7 : 11, Math.min(size * 0.3, size * 0.64 / Math.sqrt(Math.max(2, shown))));
    const radiusPx = size * 0.34;
    const bondPx = Math.max(1.6, ballPx * 0.15);
    const fontPx = Math.max(5.5, ballPx * 0.44);
    const tiltX = opts.tiltX != null ? Number(opts.tiltX) : -13;
    const tiltY = opts.tiltY != null ? Number(opts.tiltY) : -24;
    const seedY = ((parseInt(key.replace(/\D/g, ''), 10) || 11) % 7) * 3;
    const rx = (Number.isFinite(tiltX) ? tiltX : -13).toFixed(1);
    const ry = ((Number.isFinite(tiltY) ? tiltY : -24) + seedY - 9).toFixed(1);
    const pts = layout.atoms.map(a => ({ x: a.x * radiusPx, y: a.y * radiusPx, z: a.z * radiusPx }));
    const bondsHtml = layout.bonds.map(([a, b]) => {
      const pa = pts[a], pb = pts[b];
      if (!pa || !pb) return '';
      const dx = pb.x - pa.x, dy = pb.y - pa.y, dz = pb.z - pa.z;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.001;
      const mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2, mz = (pa.z + pb.z) / 2;
      const az = Math.atan2(dy, dx) * 180 / Math.PI;
      const ay = -Math.asin(Math.max(-1, Math.min(1, dz / len))) * 180 / Math.PI;
      return `<span class="mol-bond" style="--len:${len.toFixed(1)}px;--bw:${bondPx.toFixed(2)}px;--mx:${mx.toFixed(1)}px;--my:${my.toFixed(1)}px;--mz:${mz.toFixed(1)}px;--az:${az.toFixed(1)}deg;--ay:${ay.toFixed(1)}deg"></span>`;
    }).join('');
    const atomsHtml = layout.atoms.map((a, i) => {
      const p = pts[i];
      const col = molColor(a.sym);
      const fg = molTextColor(col);
      return `<span class="mol-atom" style="--x:${p.x.toFixed(1)}px;--y:${p.y.toFixed(1)}px;--z:${p.z.toFixed(1)}px;--as:${ballPx.toFixed(1)}px;--fs:${fontPx.toFixed(1)}px;--bc:${col};--fg:${fg}"><b>${esc(a.sym)}</b></span>`;
    }).join('');
    const aria = `Model 3D cząsteczki ${name} (${key}) z atomów połączonych pałeczkami${layout.truncated ? ' — model poglądowy' : ''} — przeciągnij, aby obrócić${compact ? '' : ' (lub użyj strzałek)'}`;
    return `<div class="atom-viz mol-viz rarity-${esc(rarityId)}${compact ? ' compact' : ''}${size <= 48 ? ' tiny' : ''}" style="--av-size:${size}px;--tc:${esc(tc)};--rx:${rx}deg;--ry:${ry}deg" data-rx="${rx}" data-ry="${ry}" role="img" aria-label="${esc(aria)}" title="Przeciągnij, aby obrócić"${compact ? '' : ' tabindex="0"'}>
      <div class="mol-stage">
        <span class="mol-glow" aria-hidden="true"></span>
        <span class="mol-bonds" aria-hidden="true">${bondsHtml}</span>
        <span class="mol-atoms" aria-hidden="true">${atomsHtml}</span>
      </div>
    </div>`;
  }
  function atomVisualHtml(z, rarityId, opts = {}) {
    const el = BY_Z[z];
    if (!el) return '';
    const cat = CATEGORIES[el.cat];
    const mol = moleculeForElement(el.z);
    return moleculeVisualHtml(mol.f, Object.assign({
      name: mol.n, rarityId: rarityId || 'none', tc: cat.color
    }, opts));
  }
  /* Obrącanie modeli 3D — delegowane zdarzenia wskaźnika, aktualizacja w rAF. */
  let molDrag = null;
  let molDragRaf = 0;
  let molSuppressClickUntil = 0;
  function molSetRotation(viz, rx, ry, syncData = true) {
    if (!viz) return;
    const nx = Math.max(-85, Math.min(85, Number(rx) || 0));
    const ny = ((Number(ry) || 0) + 540) % 360 - 180;
    if (syncData) {
      viz.dataset.rx = nx.toFixed(1);
      viz.dataset.ry = ny.toFixed(1);
    }
    viz.style.setProperty('--rx', nx.toFixed(1) + 'deg');
    viz.style.setProperty('--ry', ny.toFixed(1) + 'deg');
  }
  function onMolPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const viz = e.target instanceof Element ? e.target.closest('.mol-viz') : null;
    if (!viz) return;
    const rx = parseFloat(viz.dataset.rx);
    const ry = parseFloat(viz.dataset.ry);
    const baseRx = Number.isFinite(rx) ? rx : -13;
    const baseRy = Number.isFinite(ry) ? ry : -24;
    molSuppressClickUntil = 0;
    molDrag = {
      viz, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY,
      baseRx, baseRy, rx: baseRx, ry: baseRy, moved: false
    };
    viz.classList.add('is-dragging');
    try { viz.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }
  function onMolPointerMove(e) {
    const d = molDrag;
    if (!d || e.pointerId !== d.pointerId) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) < 3) return;
    d.moved = true;
    d.rx = d.baseRx - dy * 0.45;
    d.ry = d.baseRy + dx * 0.55;
    if (!molDragRaf) {
      molDragRaf = requestAnimationFrame(() => {
        molDragRaf = 0;
        if (molDrag) molSetRotation(molDrag.viz, molDrag.rx, molDrag.ry, false);
      });
    }
  }
  function onMolPointerEnd(e) {
    const d = molDrag;
    if (!d || (e.pointerId !== undefined && e.pointerId !== d.pointerId)) return;
    if (molDragRaf) { cancelAnimationFrame(molDragRaf); molDragRaf = 0; }
    if (d.moved) {
      molSetRotation(d.viz, d.rx, d.ry);
      molSuppressClickUntil = performance.now() + 300;
    }
    d.viz.classList.remove('is-dragging');
    try { d.viz.releasePointerCapture(d.pointerId); } catch (err) { /* ignore */ }
    molDrag = null;
  }
  function onMolClickCapture(e) {
    if (performance.now() >= molSuppressClickUntil) return;
    molSuppressClickUntil = 0;
    if (e.target instanceof Element && e.target.closest('.mol-viz')) {
      e.preventDefault();
      e.stopPropagation();
    }
  }
  function rotateFocusedModel(e) {
    const viz = e.target instanceof Element ? e.target.closest('.mol-viz:not(.compact)') : null;
    if (!viz) return false;
    if (e.key === 'Home') {
      molSetRotation(viz, -13, -24);
      return true;
    }
    const step = e.shiftKey ? 25 : 12;
    let drx = 0, dry = 0;
    if (e.key === 'ArrowUp') drx = step;
    else if (e.key === 'ArrowDown') drx = -step;
    else if (e.key === 'ArrowRight') dry = step;
    else if (e.key === 'ArrowLeft') dry = -step;
    else return false;
    molSetRotation(viz, (parseFloat(viz.dataset.rx) || -13) + drx, (parseFloat(viz.dataset.ry) || -24) + dry);
    return true;
  }
  function tokenTotal(z) {
    const inv = state.inventory && state.inventory[z];
    if (!inv) return 0;
    return RARITY_ORDER.reduce((sum, r) => sum + Math.max(0, Number(inv[r]) || 0), 0);
  }
  function bestRarityForZ(z) {
    const inv = state.inventory && state.inventory[z];
    if (!inv) return null;
    for (let i = RARITY_ORDER.length - 1; i >= 0; i--) {
      if ((Number(inv[RARITY_ORDER[i]]) || 0) > 0) return RARITY_ORDER[i];
    }
    return null;
  }
  function atomIngredients(z) {
    z = Number(z);
    const atom = ATOM_BY_Z[z];
    if (!atom) return [];
    const counts = {};
    const order = [];
    const add = id => {
      id = Number(id);
      if (!BY_Z[id]) return;
      if (!counts[id]) { counts[id] = 0; order.push(id); }
      counts[id] += 1;
    };
    add(z);
    (Array.isArray(atom.mix) ? atom.mix : []).forEach(add);
    return order.map(id => ({ z: id, n: counts[id], target: id === z }));
  }
  function atomCraftState(z) {
    z = Number(z);
    const built = state.atoms && state.atoms[z];
    const best = bestRarityForZ(z);
    const ingredients = atomIngredients(z);
    const missing = ingredients.filter(ing => tokenTotal(ing.z) < ing.n);
    const hasIngredients = missing.length === 0;
    const canBuild = !built && !!best && hasIngredients;
    const needsUpgrade = !!built && !!best && RARITIES[best].rank > RARITIES[built.rarity].rank;
    const canUpgrade = needsUpgrade && hasIngredients;
    return {
      built, best, ingredients, missing, hasIngredients,
      canBuild, needsUpgrade, canUpgrade, ready: canBuild || canUpgrade
    };
  }
  function consumeCatalystTokens(z, count) {
    let left = Math.max(0, Math.floor(Number(count) || 0));
    for (const r of RARITY_ORDER) {
      while (left > 0) {
        const inv = state.inventory && state.inventory[z];
        if (!inv || !(Number(inv[r]) > 0)) break;
        if (!consumeElementToken(z, r)) break;
        left -= 1;
      }
    }
    return left === 0;
  }
  function addElementToken(z, rarityId) {
    if (!BY_Z[z] || !RARITIES[rarityId]) return;
    if (!state.inventory) state.inventory = {};
    if (!state.inventory[z]) state.inventory[z] = {};
    state.inventory[z][rarityId] = (Number(state.inventory[z][rarityId]) || 0) + 1;
  }
  function consumeElementToken(z, rarityId) {
    const inv = state.inventory && state.inventory[z];
    if (!inv || !(Number(inv[rarityId]) > 0)) return false;
    inv[rarityId] = Number(inv[rarityId]) - 1;
    if (inv[rarityId] <= 0) delete inv[rarityId];
    if (!Object.keys(inv).length) delete state.inventory[z];
    return true;
  }
  function ensureIdleState() {
    if (!state.idle || typeof state.idle !== 'object') state.idle = freshIdle();
    const idle = state.idle;
    if (!Array.isArray(idle.pending)) idle.pending = [];
    idle.energy = Math.max(0, Math.min(IDLE.maxEnergy, Math.floor(Number(idle.energy) || 0)));
    idle.progressMs = Math.max(0, Math.min(IDLE.intervalMs - 1, Math.floor(Number(idle.progressMs) || 0)));
    idle.totalGenerated = Math.max(0, Math.floor(Number(idle.totalGenerated) || 0));
    idle.totalCollected = Math.max(0, Math.floor(Number(idle.totalCollected) || 0));
    if (!Number.isFinite(Number(idle.lastUpdate)) || Number(idle.lastUpdate) <= 0) idle.lastUpdate = Date.now();
    return idle;
  }
  function rollIdleRarity() {
    const total = IDLE.rarityWeights.reduce((sum, r) => sum + r.w, 0);
    let roll = Math.random() * total;
    for (const r of IDLE.rarityWeights) {
      roll -= r.w;
      if (roll < 0) return r.id;
    }
    return 'unique';
  }
  function syncIdle(now = Date.now()) {
    const idle = ensureIdleState();
    const t = Number(now);
    if (!Number.isFinite(t)) return 0;
    if (!Number.isFinite(Number(idle.lastUpdate)) || idle.lastUpdate <= 0) idle.lastUpdate = t;
    let elapsed = t - Number(idle.lastUpdate);
    if (elapsed < 0) elapsed = 0;
    if (elapsed > IDLE.maxOfflineMs) elapsed = IDLE.maxOfflineMs;
    idle.lastUpdate = t;
    const full = idle.pending.length >= IDLE.maxPending;
    if (idle.energy <= 0 || full) {
      idle.progressMs = 0;
      return 0;
    }
    let bank = idle.progressMs + elapsed;
    let made = 0;
    while (idle.energy > 0 && idle.pending.length < IDLE.maxPending && bank >= IDLE.intervalMs) {
      bank -= IDLE.intervalMs;
      idle.energy -= 1;
      idle.pending.push(rollIdleRarity());
      idle.totalGenerated += 1;
      made += 1;
    }
    idle.progressMs = (idle.energy > 0 && idle.pending.length < IDLE.maxPending)
      ? Math.min(IDLE.intervalMs - 1, bank)
      : 0;
    return made;
  }
  function chargeIdleFromReward(rarityId) {
    syncIdle();
    const idle = ensureIdleState();
    const amount = IDLE.energyByRarity[rarityId] || 1;
    const before = idle.energy;
    idle.energy = Math.min(IDLE.maxEnergy, before + amount);
    return idle.energy - before;
  }
  function collectIdleSamples() {
    syncIdle();
    const idle = ensureIdleState();
    if (!idle.pending.length) return;
    const pending = idle.pending.slice();
    idle.pending = [];
    const got = [];
    pending.forEach(rarityId => {
      const reward = grantElementReward(rarityId);
      if (reward) { got.push(reward); idle.totalCollected += 1; }
    });
    if (!got.length) return;
    idle.progressMs = 0;
    addXp(got.length * 3, { silent: true });
    commit();
    playSound('win');
    renderAtoms();
    const names = got.slice(0, 3).map(g => `${g.name} (${RARITIES[g.rarity].short})`).join(', ');
    showToast({
      title: got.length === 1 ? 'Odebrano próbkę z automatycznej syntezy!' : `Odebrano ${got.length} próbek z syntezy!`,
      name: names + (got.length > 3 ? ` i ${got.length - 3} więcej` : ''),
      desc: 'Pierwiastki trafiły do ekwipunku. Połącz je w Laboratorium atomów.',
      icon: 'atom', type: 'ach', duration: 3600
    });
  }
  function rarityForMistakes(mistakes) {
    if (mistakes === 0) return 'legendary';
    if (mistakes === 1) return 'elite';
    if (mistakes === 2) return 'unique';
    return null;
  }
  function pickRewardElement() {
    const pool = ATOMS.map(a => a.z);
    if (!pool.length) return null;
    const unbuilt = pool.filter(z => !state.atoms[z]);
    const fresh = unbuilt.filter(z => tokenTotal(z) === 0);
    const source = fresh.length ? fresh : (unbuilt.length ? unbuilt : pool);
    return source[Math.floor(Math.random() * source.length)];
  }
  function grantElementReward(rarityId) {
    const z = pickRewardElement();
    if (!z || !RARITIES[rarityId]) return null;
    const built = state.atoms[z] || null;
    addElementToken(z, rarityId);
    const el = BY_Z[z];
    return {
      rarity: rarityId, z, symbol: el.symbol, name: el.name, color: CATEGORIES[el.cat].color,
      alreadyBuilt: !!built, builtRarity: built ? built.rarity : null,
      owned: tokenTotal(z)
    };
  }
  function evaluateRoundReward(opts = {}) {
    const mistakes = Math.max(0, Math.floor(Number(opts.mistakes) || 0));
    if (!opts.canReward) {
      return { granted: false, rarity: null, mistakes, reason: opts.blockedMessage || 'Ukończ rundę, aby zdobyć pierwiastek.' };
    }
    const rarityId = rarityForMistakes(mistakes);
    if (!rarityId) {
      return {
        granted: false, rarity: null, mistakes,
        reason: `Popełniono ${mistakes} ${plural(mistakes, 'błąd', 'błędy', 'błędów')} — nagroda przysługuje za maksymalnie 2 błędy.`
      };
    }
    const reward = grantElementReward(rarityId);
    if (!reward) {
      return { granted: false, rarity: null, mistakes, reason: 'Nie udało się wylosować nagrody — spróbuj ponownie.' };
    }
    const idleCharge = chargeIdleFromReward(rarityId);
    const rr = RARITIES[rarityId];
    pushNotification({
      title: 'Nagroda za rundę',
      text: `Zdobyto ${rr.adj} pierwiastek: ${reward.name} (${reward.symbol}). W ekwipunku: ${reward.owned} ${plural(reward.owned, 'próbka', 'próbki', 'próbek')}${idleCharge ? `. Automatyczna synteza: +${idleCharge} ${plural(idleCharge, 'ładunek', 'ładunki', 'ładunków')} energii.` : '.'}`,
      icon: rr.icon || 'atom', tone: rarityId, action: 'atoms', actionLabel: 'Otwórz laboratorium atomów'
    }, { save: false });
    return Object.assign({ granted: true, mistakes, reason: '', idleCharge }, reward);
  }
  function rarityBadgeHtml(rarityId, label) {
    const r = RARITIES[rarityId];
    if (!r) return '';
    return `<span class="rarity-badge rarity-${rarityId}">${ic(r.icon)} ${esc(label || r.name)}</span>`;
  }
  function rewardGrantedCoreHtml(reward) {
    const r = RARITIES[reward.rarity];
    const el = BY_Z[reward.z];
    const cat = CATEGORIES[el.cat];
    return `<div class="reward-card">
      <span class="reward-el-tile" style="--tc:${cat.color}"><b>${esc(el.symbol)}</b><small>${el.z}</small></span>
      <div class="reward-card-body">
        <span class="reward-kicker">${ic(r.icon)} ${esc(r.rule)} · zdobywasz ${esc(r.adj)} pierwiastek</span>
        <strong>${esc(el.name)} (${esc(el.symbol)})</strong>
        <p>${reward.alreadyBuilt
          ? `Ten atom masz już w kolekcji${reward.builtRarity ? ` (${esc(RARITIES[reward.builtRarity].name.toLowerCase())})` : ''}. Nowa próbka trafiła do ekwipunku i może ulepszyć model.`
          : 'Próbka trafiła do ekwipunku. Połącz ją z innymi pierwiastkami w Laboratorium atomów i poznaj właściwości oraz zastosowanie atomu.'}
          W ekwipunku: <b>${reward.owned}</b> ${plural(reward.owned, 'próbka', 'próbki', 'próbek')}.</p>
        ${reward.idleCharge ? `<p class="reward-idle-note">${ic('bolt')} Automatyczna synteza (idle): <b>+${reward.idleCharge}</b> ${plural(reward.idleCharge, 'ładunek energii', 'ładunki energii', 'ładunków energii')}.</p>` : ''}
      </div>
    </div>`;
  }
  function rewardMissCoreHtml(reward) {
    return `<div class="reward-miss-card"><span class="reward-miss-ico">${ic('atom')}</span><div>
      <b>Brak nagrody w tej rundzie</b>
      <p>${esc(reward.reason || 'Ukończ rundę z maksymalnie 2 błędami, aby zdobyć pierwiastek.')}</p>
      <small>Zasada: 0 błędów → legendarny, 1 błąd → elitarny, 2 błędy → unikatowy.</small>
    </div></div>`;
  }
  function rewardPanelHtml(reward) {
    if (!reward) return '';
    if (reward.granted) {
      return `<section class="results-panel glass reward-panel rarity-${reward.rarity}">
        <h3>${ic('atom')} Nagroda za rundę ${rarityBadgeHtml(reward.rarity)}</h3>
        ${rewardGrantedCoreHtml(reward)}
        <div class="reward-panel-actions"><button class="btn btn-primary btn-sm" type="button" data-result="atoms">${ic('atom')} Otwórz laboratorium atomów</button></div>
      </section>`;
    }
    return `<section class="results-panel glass reward-panel none">
      <h3>${ic('atom')} Nagroda za rundę <span class="rarity-badge none">Brak nagrody</span></h3>
      ${rewardMissCoreHtml(reward)}
    </section>`;
  }
  function renderAtoms() {
    const dash = $('#atom-dashboard');
    if (!dash) return;
    const totalTokens = ATOMS.reduce((sum, a) => sum + tokenTotal(a.z), 0);
    const builtCount = ATOMS.filter(a => !!(state.atoms && state.atoms[a.z])).length;
    const readyCount = ATOMS.filter(a => atomCraftState(a.z).ready).length;
    const rarityTotals = { legendary: 0, elite: 0, unique: 0 };
    ATOMS.forEach(a => {
      const inv = (state.inventory && state.inventory[a.z]) || {};
      RARITY_ORDER.forEach(r => { rarityTotals[r] += Math.max(0, Number(inv[r]) || 0); });
    });
    dash.innerHTML = `<div class="stats-grid atom-stats">
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#5eead4">${ic('atom')}</span><div><small>Próbki w ekwipunku</small><b>${totalTokens}</b><em>z quizów i automatycznej syntezy</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#a78bfa">${ic('layers')}</span><div><small>Zbudowane atomy</small><b>${builtCount} / ${ATOMS.length}</b><em>Twoja kolekcja modeli</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#38bdf8">${ic('link')}</span><div><small>Gotowe do połączenia</small><b>${readyCount}</b><em>masz wszystkie składniki</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#fbbf24">${ic('star')}</span><div><small>Legendarne próbki</small><b>${rarityTotals.legendary}</b><em>za rundę bez błędów</em></div></div>
      </div>
      <div class="reward-rules glass">
        <div class="reward-rules-head">
          <span class="eyebrow plain">${ic('trophy')} Jak zdobywać pierwiastki</span>
          <small>Ukończ tryb quizu solo lub Quiz odkrywców (liczą się błędy z pierwszej próby). Każda nagroda ładuje także generator automatycznej syntezy.</small>
        </div>
        <div class="reward-rule-grid">
          ${['legendary', 'elite', 'unique'].map(id => {
            const r = RARITIES[id];
            return `<div class="reward-rule rarity-${id}">
              <span class="rr-ico">${ic(r.icon)}</span>
              <div><b>${esc(r.rule)}</b><small>pierwiastek ${esc(r.adj)}</small></div>
              <span class="rr-count">${rarityTotals[id]} <small>w ekwipunku</small></span>
            </div>`;
          }).join('')}
          <div class="reward-rule none">
            <span class="rr-ico">${ic('close')}</span>
            <div><b>3+ błędy</b><small>brak nagrody</small></div>
          </div>
        </div>
      </div>`;
    renderIdlePanel();
    renderMergePanel();
    renderAtomInventory();
    renderAtomGrid();
  }
  function rarityPillsHtml(z) {
    const inv = (state.inventory && state.inventory[z]) || {};
    const parts = ['legendary', 'elite', 'unique'].filter(r => (Number(inv[r]) || 0) > 0).map(r => {
      const rr = RARITIES[r];
      return `<span class="rarity-pill rarity-${r}" title="${esc(rr.name)}">${ic(rr.icon)} ${Number(inv[r])} ${esc(rr.short)}</span>`;
    });
    return parts.length ? parts.join('') : '<span class="inv-none">—</span>';
  }
  function renderAtomInventory() {
    const wrap = $('#atom-inventory');
    if (!wrap) return;
    const total = ATOMS.reduce((sum, a) => sum + tokenTotal(a.z), 0);
    const cards = ATOMS.map(a => {
      const el = BY_Z[a.z];
      const cat = CATEGORIES[el.cat];
      const count = tokenTotal(a.z);
      return `<button type="button" class="inv-card${count ? ' owned' : ''}" data-inv-el="${a.z}" style="--tc:${cat.color}" aria-label="${esc(el.name)}: ${count ? count + ' ' + plural(count, 'próbka', 'próbki', 'próbek') : 'brak próbki'}">
        <span class="inv-tile"><b>${esc(el.symbol)}</b><small>${el.z}</small></span>
        <span class="inv-main"><b>${esc(el.name)}</b><small>${count ? `${count} ${plural(count, 'próbka', 'próbki', 'próbek')}` : 'brak próbki'}</small></span>
        <span class="inv-rarities">${rarityPillsHtml(a.z)}</span>
      </button>`;
    }).join('');
    wrap.innerHTML = (total === 0
      ? `<p class="empty-note inv-empty">${ic('info')} Nie masz jeszcze żadnych pierwiastków. Ukończ quiz z maksymalnie 2 błędami albo odbierz próbki z automatycznej syntezy, aby zacząć.</p>`
      : '') + `<div class="inv-grid">${cards}</div>`;
  }
  function ingredientChipHtml(ing) {
    const el = BY_Z[ing.z];
    const cat = CATEGORIES[el.cat];
    const have = tokenTotal(ing.z);
    const ok = have >= ing.n;
    return `<span class="recipe-chip${ok ? ' have' : ' lack'}${ing.target ? ' target' : ''}" style="--tc:${cat.color}" title="${ing.target ? 'Próbka celu' : 'Katalizator'}: ${esc(el.name)}">
      <b>${esc(el.symbol)}</b> ${esc(el.name)}${ing.n > 1 ? ` ×${ing.n}` : ''} <em>${have}/${ing.n}</em>
    </span>`;
  }
  function atomCardHtml(a) {
    const el = BY_Z[a.z];
    const cat = CATEGORIES[el.cat];
    const cs = atomCraftState(a.z);
    const { built, best, ingredients, canBuild, canUpgrade, needsUpgrade } = cs;
    const tokens = tokenTotal(a.z);
    const rarityId = built ? built.rarity : (best || null);
    const rarity = rarityId ? RARITIES[rarityId] : null;
    let actions = '';
    if (built) {
      actions = `<button class="btn btn-ghost btn-sm" type="button" data-show-atom="${a.z}">${ic('search')} Zobacz model</button>`;
      if (needsUpgrade) {
        actions += canUpgrade
          ? `<button class="btn btn-primary btn-sm" type="button" data-upgrade-atom="${a.z}">${ic('link')} Połącz i ulepsz do: ${esc(RARITIES[best].name.toLowerCase())}</button>`
          : `<button class="btn btn-ghost btn-sm" type="button" disabled>${ic('link')} Uzupełnij składniki</button>`;
      }
    } else if (canBuild) {
      actions = `<button class="btn btn-primary btn-sm" type="button" data-craft-atom="${a.z}">${ic('link')} Połącz i zbuduj atom</button>`;
    } else if (best) {
      actions = `<button class="btn btn-ghost btn-sm" type="button" data-merge-pick="${a.z}">${ic('link')} Uzupełnij składniki</button>`;
    } else {
      actions = `<button class="btn btn-ghost btn-sm" type="button" data-nav="modes">${ic('play')} Zdobądź w quizie</button>`;
    }
    const mixNote = a.mixNote ? `<span class="recipe-note">${ic('lightbulb')} ${esc(a.mixNote)}</span>` : '';
    return `<article class="atom-card glass${built ? ' built' : ''}${cs.ready ? ' ready' : ''}${rarityId ? ' rarity-' + rarityId : ' none'}" data-atom-card="${a.z}" style="--tc:${cat.color};--rc:${rarity ? rarity.color : '#64748b'}">
      <div class="atom-card-head">
        <div class="atom-card-viz${built ? '' : ' locked'}">${atomVisualHtml(a.z, built ? built.rarity : 'none', { size: 46, compact: true })}${built ? '' : `<span class="atom-lock-badge">${ic('lock')}</span>`}</div>
        <div class="atom-card-title">
          <span class="atom-card-num">Z = ${a.z} · ${esc(cat.name)}</span>
          <h4>${esc(el.name)} <span>${esc(el.symbol)}</span></h4>
          ${built ? rarityBadgeHtml(built.rarity) : `<span class="atom-tagline">${esc(a.tagline)}</span>`}
        </div>
      </div>
      <p class="atom-card-desc">${built ? esc(a.desc) : 'Połącz pierwiastki zgodnie z przepisem, aby zbudować model atomu i poznać jego właściwości oraz zastosowanie.'}</p>
      <div class="atom-recipe">
        <div class="atom-recipe-head">
          <span class="req-label">Połącz pierwiastki</span>
          ${mixNote}
        </div>
        <div class="recipe-chips">${ingredients.map(ingredientChipHtml).join('<span class="recipe-join">+</span>')}</div>
      </div>
      <div class="atom-card-foot">${actions}</div>
    </article>`;
  }
  function renderAtomGrid() {
    const grid = $('#atom-grid');
    if (!grid) return;
    grid.innerHTML = ATOMS.map(atomCardHtml).join('');
    const count = $('#atom-collection-count');
    if (count) {
      const built = ATOMS.filter(a => !!(state.atoms && state.atoms[a.z])).length;
      count.textContent = `${built} / ${ATOMS.length} zbudowanych`;
    }
  }
  function idleStatusText(idle) {
    if (idle.pending.length >= IDLE.maxPending) return 'Magazyn pełny — odbierz próbki';
    if (idle.energy <= 0) return 'Brak energii — zdobądź nagrodę w quizie';
    return 'Automatyczna synteza pracuje';
  }
  function idlePendingHtml() {
    const idle = ensureIdleState();
    if (!idle.pending.length) return `<span class="idle-empty">Brak gotowych próbek — generator czeka na kolejny cykl.</span>`;
    return idle.pending.map(r => {
      const rr = RARITIES[r];
      return `<span class="idle-chip rarity-${r}" title="${esc(rr.name)}">${ic(rr.icon)} ${esc(rr.name)}</span>`;
    }).join('');
  }
  function renderIdlePanel() {
    const wrap = $('#atom-idle');
    if (!wrap) return;
    syncIdle();
    const idle = ensureIdleState();
    const pending = idle.pending.length;
    const full = pending >= IDLE.maxPending;
    const active = idle.energy > 0 && !full;
    const pct = active ? Math.min(100, Math.round(idle.progressMs / IDLE.intervalMs * 100)) : (full ? 100 : 0);
    const remain = active ? Math.max(0, Math.ceil((IDLE.intervalMs - idle.progressMs) / 1000)) : 0;
    wrap.innerHTML = `<div class="panel-head">
        <div><span class="eyebrow plain">${ic('bolt')} Tryb idle</span><h3 id="atom-idle-title">Automatyczna synteza pierwiastków</h3></div>
        <span class="idle-energy-badge" title="Energia zdobywana z nagród quizowych">${ic('bolt')} Energia: <b id="idle-energy-count">${idle.energy}</b> / ${IDLE.maxEnergy}</span>
      </div>
      <p class="idle-copy">Każda wygrana runda z nagrodą ładuje generator: <b>unikatowy +1</b>, <b>elitarny +2</b>, <b>legendarny +3</b> ładunki. Generator zużywa ładunek co ${formatDuration(IDLE.intervalMs / 1000)} i przygotowuje próbkę z puli nagród — także gdy aplikacja jest zamknięta (do ${IDLE.maxPending} próbek, maks. 8 h).</p>
      <div class="idle-flow" aria-hidden="true">
        <span class="idle-flow-pill">${ic('trophy')} Nagroda z quizu</span>
        <span class="idle-flow-arrow">${ic('arrow-right')}</span>
        <span class="idle-flow-pill">${ic('bolt')} Energia</span>
        <span class="idle-flow-arrow">${ic('arrow-right')}</span>
        <span class="idle-flow-pill">${ic('clock')} ${formatDuration(IDLE.intervalMs / 1000)} / cykl</span>
        <span class="idle-flow-arrow">${ic('arrow-right')}</span>
        <span class="idle-flow-pill accent">${ic('atom')} Próbka do ekwipunku</span>
      </div>
      <div class="idle-meter">
        <div class="idle-meter-head">
          <span id="idle-status">${esc(idleStatusText(idle))}</span>
          <b id="idle-countdown">${active ? 'za ' + formatDuration(remain) : (full ? 'Pełny magazyn' : (idle.energy <= 0 ? 'Brak energii' : 'Gotowe'))}</b>
        </div>
        <div class="idle-bar"><span id="idle-progress-fill" style="width:${pct}%"></span></div>
      </div>
      <div class="idle-pending">
        <div class="idle-pending-head"><span class="req-label">Gotowe próbki (${pending}/${IDLE.maxPending})</span><small>Rzadkość losowana z puli nagród</small></div>
        <div class="idle-chips">${idlePendingHtml()}</div>
      </div>
      <div class="idle-actions">
        <button class="btn btn-primary" type="button" data-idle-collect${pending ? '' : ' disabled'}>${ic('atom')} Odbierz próbki${pending ? ` (${pending})` : ''}</button>
        <button class="btn btn-ghost btn-sm" type="button" data-nav="modes">${ic('play')} Zdobywaj energię w quizach</button>
      </div>`;
  }
  function updateIdleLive() {
    const fill = $('#idle-progress-fill');
    if (!fill) return;
    const idle = ensureIdleState();
    const full = idle.pending.length >= IDLE.maxPending;
    const active = idle.energy > 0 && !full;
    const pct = active ? Math.min(100, Math.round(idle.progressMs / IDLE.intervalMs * 100)) : (full ? 100 : 0);
    fill.style.width = pct + '%';
    const statusEl = $('#idle-status');
    if (statusEl) statusEl.textContent = idleStatusText(idle);
    const cdEl = $('#idle-countdown');
    if (cdEl) {
      if (active) {
        const remain = Math.max(0, Math.ceil((IDLE.intervalMs - idle.progressMs) / 1000));
        cdEl.textContent = 'za ' + formatDuration(remain);
      } else {
        cdEl.textContent = full ? 'Pełny magazyn' : (idle.energy <= 0 ? 'Brak energii' : 'Gotowe');
      }
    }
  }
  let mergePickZ = ATOMS.length ? ATOMS[0].z : 1;
  function ingredientSymbols(z) {
    return atomIngredients(z).map(ing => BY_Z[ing.z].symbol + (ing.n > 1 ? ing.n : '')).join(' + ');
  }
  function renderMergePanel() {
    const wrap = $('#atom-merge');
    if (!wrap) return;
    if (!ATOM_BY_Z[mergePickZ]) mergePickZ = ATOMS.length ? ATOMS[0].z : 1;
    const z = mergePickZ;
    if (!ATOM_BY_Z[z]) { wrap.innerHTML = ''; return; }
    const targetEl = BY_Z[z];
    const recipe = ATOM_BY_Z[z];
    const cs = atomCraftState(z);
    const { built, best, ingredients, missing, canBuild, canUpgrade, needsUpgrade } = cs;
    const selector = ATOMS.map(a => {
      const el = BY_Z[a.z];
      const cat = CATEGORIES[el.cat];
      const st = atomCraftState(a.z);
      const cls = (a.z === z ? ' active' : '') + (st.ready ? ' ready' : '') + (state.atoms && state.atoms[a.z] ? ' built' : '');
      return `<button type="button" class="merge-pick${cls}" data-merge-pick="${a.z}" style="--tc:${cat.color}" title="${esc(el.name)}: ${esc(ingredientSymbols(a.z))}">
        <b>${esc(el.symbol)}</b><small>${esc(el.name)}</small>${st.ready ? '<i class="merge-ready-dot"></i>' : ''}
      </button>`;
    }).join('');
    const ingHtml = ingredients.map((ing, i) => {
      const el = BY_Z[ing.z];
      const cat = CATEGORIES[el.cat];
      const have = tokenTotal(ing.z);
      const ok = have >= ing.n;
      return `${i ? '<span class="merge-plus">+</span>' : ''}<div class="merge-ing${ok ? ' ok' : ' miss'}${ing.target ? ' target' : ''}" style="--tc:${cat.color}">
        <span class="merge-ing-tile"><b>${esc(el.symbol)}</b><small>${el.z}</small></span>
        <div class="merge-ing-copy">
          <strong>${esc(el.name)}</strong>
          <small>${ing.target ? 'próbka celu' : 'katalizator'} · masz ${have}/${ing.n}${ing.target && best ? ` · ${esc(RARITIES[best].name.toLowerCase())}` : ''}</small>
        </div>
        <span class="merge-ing-state">${ok ? ic('check') : ic('close')}</span>
      </div>`;
    }).join('');
    let outputLabel = '';
    if (built && needsUpgrade && best) {
      outputLabel = canUpgrade
        ? `Ulepszenie do rangi: ${RARITIES[best].name.toLowerCase()}`
        : `Uzupełnij składniki, aby ulepszyć do: ${RARITIES[best].name.toLowerCase()}`;
    } else if (built) {
      outputLabel = `Model gotowy: ${RARITIES[built.rarity].name.toLowerCase()}`;
    } else if (best && canBuild) {
      outputLabel = `Nowy model: ${RARITIES[best].name.toLowerCase()}`;
    } else if (best) {
      outputLabel = 'Masz próbkę celu — brakuje katalizatorów';
    } else {
      outputLabel = 'Brak próbki celu — zdobądź ją w quizie lub syntezie idle';
    }
    const btnLabel = canBuild
      ? `${ic('link')} Połącz pierwiastki i stwórz atom`
      : canUpgrade
        ? `${ic('link')} Połącz i ulepsz atom`
        : (built && !needsUpgrade ? `${ic('check')} Model już gotowy` : `${ic('link')} Uzupełnij składniki`);
    const outputRarity = built ? built.rarity : (best || null);
    const outCat = CATEGORIES[targetEl.cat];
    const readyCount = ATOMS.filter(a => atomCraftState(a.z).ready).length;
    wrap.innerHTML = `<div class="panel-head">
        <div><span class="eyebrow plain">${ic('link')} Reaktor łączenia</span><h3 id="atom-merge-title">Łączenie pierwiastków w atomy</h3></div>
        <span class="merge-ready-count">${ic('spark')} Gotowe przepisy: ${readyCount}</span>
      </div>
      <p class="merge-copy">Wybierz atom, który chcesz stworzyć lub ulepszyć. Połącz jego próbkę z katalizatorami wskazanymi w przepisie — wszystkie składniki są zużywane, a jakość modelu zależy od próbki celu (katalizatory zużywamy od najsłabszych).</p>
      <div class="merge-picks" role="group" aria-label="Wybierz model atomu do połączenia">${selector}</div>
      <div class="merge-bench">
        <div class="merge-recipe-label">
          <span class="req-label">Przepis na atom ${esc(targetEl.name)} (${esc(targetEl.symbol)})</span>
          ${recipe.mixNote ? `<span class="recipe-note">${ic('lightbulb')} ${esc(recipe.mixNote)}</span>` : ''}
        </div>
        <div class="merge-formula">
          ${ingHtml}
          <span class="merge-arrow">${ic('arrow-right')}</span>
          <div class="merge-output rarity-${outputRarity || 'none'}" style="--tc:${outCat.color}">
            <span class="merge-out-viz${built ? '' : ' preview'}">${atomVisualHtml(z, built ? built.rarity : 'none', { size: 38, compact: true })}</span>
            <div class="merge-out-copy"><strong>${esc(targetEl.name)} <span>${esc(targetEl.symbol)}</span></strong><small>${esc(outputLabel)}</small></div>
          </div>
        </div>
        <div class="merge-foot">
          <span class="merge-hint">${missing.length ? `Brakuje: <b>${missing.map(ing => esc(BY_Z[ing.z].name)).join(', ')}</b>` : ((canBuild || canUpgrade) ? 'Wszystkie składniki są gotowe do połączenia.' : 'Wybierz inny przepis lub zdobądź brakujące próbki.')}</span>
          <button class="btn btn-primary" type="button" data-merge-build="${z}"${(canBuild || canUpgrade) ? '' : ' disabled'}>${btnLabel}</button>
        </div>
      </div>`;
  }
  function craftAtom(z) {
    z = Number(z);
    const recipe = ATOM_BY_Z[z];
    const el = BY_Z[z];
    if (!recipe || !el) return;
    const cs = atomCraftState(z);
    const { built, best, ingredients, missing } = cs;
    if (missing.length) {
      playSound('wrong');
      const names = missing.map(ing => `${BY_Z[ing.z].name} (${BY_Z[ing.z].symbol})`).join(', ');
      showToast({
        title: 'Brak składników do połączenia',
        name: `Potrzebne próbki: ${names}`,
        desc: `Przepis na atom ${el.name}: ${ingredients.map(ing => BY_Z[ing.z].symbol + (ing.n > 1 ? '×' + ing.n : '')).join(' + ')}. Zdobywaj pierwiastki w quizach i automatycznej syntezie.`,
        icon: 'atom', duration: 3600
      });
      return;
    }
    if (!best) {
      playSound('wrong');
      showToast({
        title: 'Brak próbki celu', name: `Potrzebny pierwiastek: ${el.name} (${el.symbol})`,
        desc: 'Ukończ quiz z maksymalnie 2 błędami lub odbierz próbkę z syntezy idle.', icon: 'atom', duration: 3000
      });
      return;
    }
    if (built && RARITIES[best].rank <= RARITIES[built.rarity].rank) {
      openAtomModal(z);
      return;
    }
    if (!consumeElementToken(z, best)) return;
    for (const ing of ingredients) {
      if (ing.target) continue;
      consumeCatalystTokens(ing.z, ing.n);
    }
    const wasBuilt = !!built;
    const finalRarity = wasBuilt && RARITIES[built.rarity].rank > RARITIES[best].rank ? built.rarity : best;
    if (!state.atoms) state.atoms = {};
    state.atoms[z] = { rarity: finalRarity, at: built ? built.at : Date.now() };
    addXp(wasBuilt ? 8 : 15);
    commit();
    playSound(wasBuilt ? 'ach' : 'win');
    renderAtoms();
    showToast({
      title: wasBuilt ? 'Atom ulepszony po połączeniu!' : 'Atom zbudowany po połączeniu!',
      name: `${el.name} (${el.symbol})`,
      desc: `${RARITIES[finalRarity].name} model atomu dodany do kolekcji.`,
      icon: 'atom', type: 'ach', duration: 3200
    });
    openAtomModal(z, { justCrafted: true, upgraded: wasBuilt });
  }
  function openAtomModal(z, opts = {}) {
    z = Number(z);
    const recipe = ATOM_BY_Z[z];
    const el = BY_Z[z];
    const built = state.atoms && state.atoms[z];
    if (!recipe || !el || !built) return;
    const rarityId = built.rarity;
    const rarity = RARITIES[rarityId] || RARITIES.unique;
    const cat = CATEGORIES[el.cat];
    const shells = electronShells(z);
    const mol = moleculeForElement(z);
    const prop = (label, value) => `<div class="prop"><span>${esc(label)}</span><b>${value}</b></div>`;
    const html = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal atom-modal rarity-${rarityId}${opts.justCrafted ? ' just-crafted' : ''}" role="dialog" aria-modal="true" aria-labelledby="atom-modal-title" data-atom-modal="${z}">
        <button class="icon-btn modal-close" type="button" data-modal-close aria-label="Zamknij model atomu">${ic('close')}</button>
        <div class="atom-modal-top">
          <div class="atom-modal-visual" style="--tc:${cat.color}">
            ${atomVisualHtml(z, rarityId, { size: opts.justCrafted ? 180 : 160, cap: 10 })}
            <span class="atom-mol-caption">${ic('atom')} Model 3D cząsteczki: <b>${esc(mol.n)}</b> (${formulaHtml(mol.f)})</span>
            ${rarityBadgeHtml(rarityId, 'Atom ' + rarity.adj)}
            ${opts.justCrafted ? `<span class="atom-synth-label">${ic('spark')} ${opts.upgraded ? 'Ulepszenie zakończone!' : 'Synteza zakończona!'}</span>` : ''}
          </div>
          <div class="atom-modal-info">
            <div class="el-cat-row">
              <span class="cat-chip" style="--tc:${cat.color}">${esc(cat.name)}</span>
              <span class="mastery-pill">${ic('hash')} Z = ${z}</span>
              <span class="mastery-pill">${ic('layers')} powłoki: ${shells.join(' · ')}</span>
            </div>
            <h2 id="atom-modal-title">${esc(el.name)} <span>(${esc(el.symbol)})</span></h2>
            <p class="atom-modal-tagline">${esc(recipe.tagline)}</p>
            <div class="atom-modal-desc">
              <span class="eyebrow plain">Właściwości i zastosowanie</span>
              <p>${esc(recipe.desc)}</p>
            </div>
            <div class="props-grid atom-props">
              ${prop('Liczba atomowa', el.z)}
              ${prop('Masa atomowa', esc(formatMass(el.mass)) + ' u')}
              ${prop('Kategoria', esc(cat.name))}
              ${prop('Stan skupienia', esc(el.state))}
              ${prop('Okres', el.period)}
              ${prop('Grupa', esc(el.groupDisplay))}
              ${prop('Elektroujemność', el.en === null ? '—' : esc(String(el.en).replace('.', ',')))}
              ${prop('Elektrony na powłokach', shells.join(', '))}
            </div>
            <div class="config-box"><span>Konfiguracja elektronowa</span><code>${el.configHtml}</code></div>
            <div class="fact-box">${ic('lightbulb')}<p>${esc(el.fact)}</p></div>
          </div>
        </div>
        <div class="atom-modal-foot">
          <span class="foot-hint">Naciśnij Esc, aby zamknąć</span>
          <div class="formula-actions">
            <button class="btn btn-ghost btn-sm" type="button" data-modal-close>${ic('check')} Zamknij</button>
          </div>
        </div>
      </div>
    </div>`;
    mountModal(html);
  }

  /* ============================================================
     Postęp i osiągnięcia
     ============================================================ */
  function renderProgress() {
    const wrap = $('#progress-content');
    if (!wrap) return;
    const info = xpInfo();
    const accuracy = state.total > 0 ? Math.round(state.correct / state.total * 100) : 0;
    const unlockedCount = ACHIEVEMENTS.filter(a => !!state.achievements[a.id]).length;
    const streak = currentStreak();
    const catRows = Object.keys(CATEGORIES).map(key => {
      const cat = CATEGORIES[key];
      const els = ELEMENTS.filter(e => e.cat === key);
      const done = els.filter(e => (state.masteryEl[e.z] || 0) >= 3).length;
      const pct = els.length ? Math.round(done / els.length * 100) : 0;
      return `<div class="cat-row" style="--dot:${cat.color}">
        <span class="cr-name"><i></i>${esc(cat.name)}</span>
        <span class="xp-bar"><span style="width:${pct}%"></span></span>
        <span class="cr-val">${done}/${els.length}</span>
      </div>`;
    }).join('');
    const modeRows = MODES.map(m => {
      const ms = ensureModeStat(m.id);
      const acc = ms.total > 0 ? Math.round(ms.correct / ms.total * 100) : 0;
      const val = ms.played > 0 ? `<b>${ms.best}</b> pkt · ${acc}%` : '—';
      return `<div class="mode-stat-row">
        <span class="ms-ico" style="--mc:${m.color}">${ic(m.icon)}</span>
        <div class="ms-name">${esc(m.name)}<small>${ms.played > 0 ? `Rozegrane rundy: ${ms.played}` : 'Jeszcze nie grane'}</small></div>
        <div class="ms-val">${val}</div>
      </div>`;
    }).join('');
    const achCards = ACHIEVEMENTS.map(a => {
      const unlocked = !!state.achievements[a.id];
      const val = Math.min(a.goal, metricValue(a.metric));
      const pct = Math.min(100, Math.round(val / a.goal * 100));
      return `<div class="ach-card${unlocked ? ' unlocked' : ''}">
        <span class="ach-ico">${ic(a.icon)}</span>
        <div class="ach-body">
          <strong>${esc(a.name)}</strong>
          <p>${esc(a.desc)}</p>
          <div class="ach-prog"><span style="width:${unlocked ? 100 : pct}%"></span></div>
          <span class="ach-meta">${unlocked ? '✓ Odblokowane' : `Postęp: ${val} / ${a.goal}`}</span>
        </div>
      </div>`;
    }).join('');
    wrap.innerHTML = `
      <div class="progress-hero glass">
        <div class="level-ring"><b>${info.level}</b><small>poziom</small></div>
        <div class="ph-main">
          <span class="eyebrow plain">${esc(info.title)}</span>
          <h3>${state.xp} XP · ${esc(info.title)}</h3>
          <div class="xp-bar"><span style="width:${info.pct}%"></span></div>
          <div class="xp-meta"><span><b>${info.into}</b> / ${info.next - info.cur} XP do poziomu ${info.level + 1}</span><span>Razem: <b>${state.xp} XP</b></span></div>
        </div>
        <div class="ph-streak">${ic('flame')}<div><b>${streak} ${plural(streak, 'dzień', 'dni', 'dni')}</b><small>seria nauki z rzędu</small></div></div>
      </div>
      <div class="stats-grid">
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#2dd4bf">${ic('check')}</span><div><small>Poprawne odpowiedzi</small><b>${state.correct}</b><em>skuteczność ${accuracy}%</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#a78bfa">${ic('grid')}</span><div><small>Opanowane pierwiastki</small><b>${countMasteredEl()} / 118</b><em>3 poprawne z rzędu</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#fb7185">${ic('flask')}</span><div><small>Opanowane wzory</small><b>${countMasteredCp()} / ${COMPOUNDS.length}</b><em>kwasy, tlenki, sole…</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#fbbf24">${ic('flame')}</span><div><small>Najlepsza seria</small><b>x${state.bestCombo}</b><em>poprawnych z rzędu</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#38bdf8">${ic('users')}</span><div><small>Poznani odkrywcy</small><b>${state.discoverersViewed.length} / ${CHEMISTS.length}</b><em>sylwetki w dziale Odkrywcy</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#fbbf24">${ic('lightbulb')}</span><div><small>Ciekawostki</small><b>${state.factsSeen.length} / ${FACTS.length}</b><em>quiz: ${state.discoveryQuizBest}/${QUIZ_LENGTH} · ${state.discoveryQuizCorrect} poprawnych</em></div></div>
      </div>
      <div class="progress-cols">
        <section class="panel glass"><h3>Opanowanie kategorii <span>${countMasteredEl()} / 118</span></h3>${catRows}</section>
        <section class="panel glass"><h3>Tryby gry <span>rekordy i skuteczność</span></h3>${modeRows}</section>
      </div>
      <section class="panel glass">
        <h3>Osiągnięcia <span>${unlockedCount} / ${ACHIEVEMENTS.length} odblokowanych</span></h3>
        <div class="ach-grid">${achCards}</div>
      </section>`;
  }
  function resetProgress() {
    const keepNick = state ? state.nickname : '';
    state = freshState();
    state.nickname = keepNick;
    state.notifications.welcomeShown = true;
    hideWelcomeNotice();
    activeFactIndex = null;
    discovererQuiz = null;
    discovererState.query = '';
    discovererState.era = 'all';
    const search = $('#discoverer-search');
    if (search) search.value = '';
    ensureDaily(false);
    saveState();
    updateTopbar();
    updateSoundButton();
    renderHome();
    renderModes();
    renderFormulas();
    renderDiscoverers();
    renderAtoms();
    renderProgress();
    applyTableVisuals();
    buildLegend();
    updateInboxUi();
  }

  /* ============================================================
     Modal potwierdzenia
     ============================================================ */
  function openConfirm({ icon = 'info', title, text, confirmLabel = 'Potwierdź', cancelLabel = 'Anuluj', confirmAction, danger = false }) {
    const html = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal confirm-modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <div class="confirm-ico">${ic(icon)}</div>
        <h3 id="confirm-title">${esc(title)}</h3>
        <p>${esc(text)}</p>
        <div class="confirm-actions">
          <button class="btn btn-ghost" type="button" data-modal-close>${esc(cancelLabel)}</button>
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" type="button" data-confirm="${esc(confirmAction)}">${esc(confirmLabel)}</button>
        </div>
      </div>
    </div>`;
    const root = $('#modal-root');
    lastFocused = document.activeElement;
    root.innerHTML = html;
    document.body.classList.add('modal-open');
    window.setTimeout(() => {
      const el = root.querySelector('[data-modal-close]');
      if (el && el.isConnected) { try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
    }, 40);
  }
  function handleConfirm(action) {
    if (action === 'reset') {
      modalPausesGame = false;
      closeModal(false);
      resetProgress();
      playSound('click');
      showToast({ title: 'Gotowe', name: 'Postęp zresetowany', desc: 'Zaczynasz naukę od nowa — powodzenia!', icon: 'refresh' });
      showView('progress');
    } else if (action === 'exit-game') {
      modalPausesGame = false;
      closeModal(false);
      playSound('click');
      showView('modes');
    }
  }

  /* ============================================================
     Nick gracza (pierwsze uruchomienie i edycja)
     ============================================================ */
  function renderNicknameModal(opts = {}) {
    const root = $('#modal-root');
    if (!root) return;
    const firstRun = !!opts.firstRun;
    const value = opts.value != null ? opts.value : (firstRun ? '' : state.nickname);
    const error = opts.error || '';
    if (firstRun) lastFocused = document.activeElement;
    root.innerHTML = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal nick-modal${firstRun ? ' first-run' : ''}" role="dialog" aria-modal="true" aria-labelledby="nick-title">
        ${firstRun ? '' : `<button class="icon-btn modal-close" type="button" data-modal-close aria-label="Zamknij">${ic('close')}</button>`}
        <div class="nick-hero">
          <span class="nick-ico">${ic(firstRun ? 'atom' : 'tag')}</span>
          <span class="eyebrow plain">${firstRun ? 'Witaj w ChemioMistrzu' : 'Twój profil'}</span>
        </div>
        <h2 id="nick-title">${firstRun ? 'Jak mamy Cię nazywać?' : 'Zmień swój nick'}</h2>
        <p>${firstRun ? 'Wpisz swój nick — zobaczą go rywale w pojedynkach online i zapamiętamy go na tym urządzeniu.' : 'Nowy nick będzie widoczny w pojedynkach online oraz w Twoim profilu.'}</p>
        <form class="nick-form" data-nick-form novalidate>
          <label for="nick-input" class="setup-label">Twój nick <span>1–16 znaków</span></label>
          <input id="nick-input" class="text-input nick-input" type="text" maxlength="16" placeholder="np. Ania" value="${esc(value)}" autocomplete="nickname" spellcheck="false" autocapitalize="words" enterkeyhint="done" aria-describedby="nick-error">
          <p class="setup-error" id="nick-error" role="alert"${error ? '' : ' hidden'}>${esc(error)}</p>
          <button class="btn btn-primary btn-lg nick-submit" type="submit">${firstRun ? `${ic('play')} Zaczynajmy!` : `${ic('check')} Zapisz nick`}</button>
        </form>
        ${firstRun ? `<p class="nick-note">${ic('info')} Postęp i ustawienia zapisują się automatycznie na tym urządzeniu.</p>` : ''}
      </div>
    </div>`;
    document.body.classList.add('modal-open');
    window.setTimeout(() => {
      const input = root.querySelector('#nick-input');
      if (input) {
        try { input.focus({ preventScroll: true }); if (!firstRun) input.select(); } catch (err) { input.focus(); }
      }
    }, 60);
  }
  function submitNickname() {
    const input = $('#nick-input');
    const raw = String(input ? input.value : '').trim().replace(/\s+/g, ' ').slice(0, 16);
    if (!raw) {
      renderNicknameModal({ firstRun: !state.nickname, value: input ? input.value : '', error: 'Wpisz swój nick, żeby zaczynać grę.' });
      return;
    }
    const firstRun = !state.nickname;
    state.nickname = raw;
    saveState();
    playSound('click');
    closeModal(false);
    renderHome();
    if (firstRun) {
      if (pendingWelcomeNotice) {
        window.setTimeout(deliverWelcomeNotice, 360);
      } else {
        showToast({ title: 'Cześć!', name: `Miło Cię widzieć, ${raw}`, desc: 'Nick zapisany. Miłej nauki chemii!', icon: 'spark', duration: 3400 });
      }
    } else {
      showToast({ title: 'Zapisano', name: `Twój nick: ${raw}`, icon: 'check', duration: 2200 });
    }
  }

  /* ============================================================
     Konfiguracja rundy (setup)
     ============================================================ */
  function resolveElementPool(presetId) {
    if (presetId === 'hard') {
      const hard = ELEMENTS.filter(e => (state.mistakesEl[e.z] || 0) > 0);
      if (hard.length) return { pool: hard, fallback: false };
      return { pool: ELEMENTS.slice(), fallback: true };
    }
    const preset = ELEMENT_PRESETS.find(p => p.id === presetId) || ELEMENT_PRESETS[0];
    if (!preset || typeof preset.filter !== 'function') return { pool: ELEMENTS.slice(), fallback: false };
    return { pool: ELEMENTS.filter(preset.filter), fallback: false };
  }
  function resolveCompoundPool(presetId) {
    if (presetId === 'hard') {
      const hard = COMPOUNDS.filter(c => (state.mistakesCp[c.f] || 0) > 0);
      if (hard.length) return { pool: hard, fallback: false };
      return { pool: COMPOUNDS.slice(), fallback: true };
    }
    if (presetId === 'all' || !COMPOUND_CATS[presetId]) return { pool: COMPOUNDS.slice(), fallback: false };
    return { pool: COMPOUNDS.filter(c => c.c === presetId), fallback: false };
  }
  function presetSummary(topic, presetId) {
    if (topic === 'compound') {
      const p = COMPOUND_PRESETS.find(x => x.id === presetId) || COMPOUND_PRESETS[0];
      if (presetId === 'hard') {
        const n = COMPOUNDS.filter(c => (state.mistakesCp[c.f] || 0) > 0).length;
        return n ? `Trudne dla mnie (${n})` : 'Trudne dla mnie (brak błędów → całość)';
      }
      return p ? p.name : 'Wszystkie wzory';
    }
    const p = ELEMENT_PRESETS.find(x => x.id === presetId) || ELEMENT_PRESETS[0];
    if (presetId === 'hard') {
      const n = ELEMENTS.filter(e => (state.mistakesEl[e.z] || 0) > 0).length;
      return n ? `Trudne dla mnie (${n})` : 'Trudne dla mnie (brak błędów → całość)';
    }
    return p ? p.name : 'Cała tablica';
  }
  function openSetup(modeId, opts = {}) {
    const mode = MODE_BY_ID[modeId];
    if (!mode) return;
    setup = {
      modeId, style: 'learn', presetId: mode.kind === 'pairs' ? 'first20' : 'all',
      pairsCount: 8, scope: 'all', duelCount: 10,
      duelDevice: mode.kind === 'duel' && opts.duelDevice === 'online' ? 'online' : 'local'
    };
    renderSetupModal(null, true);
  }
  function setupSummaryHtml() {
    const mode = MODE_BY_ID[setup.modeId];
    if (!mode) return '';
    if (mode.kind === 'arcade') {
      const scopeText = setup.scope === 'element' ? 'tylko pierwiastki' : setup.scope === 'compound' ? 'tylko wzory i skróty' : 'pierwiastki i wzory';
      return `60 sekund · ${scopeText} · bez limitu serca`;
    }
    if (mode.kind === 'duel') {
      const scopeText = setup.scope === 'element' ? 'tylko pierwiastki' : setup.scope === 'compound' ? 'tylko wzory i skróty' : 'pierwiastki i wzory';
      const n = Number(setup.duelCount) || 10;
      const where = setup.duelDevice === 'online'
        ? ' · <b>online</b> — dopasujemy przeciwnika'
        : ' · na jednym ekranie';
      return `<b>${n} ${plural(n, 'pytanie', 'pytania', 'pytań')}</b> · ${mode.time || 10} s na pytanie · ${scopeText}${where}`;
    }
    if (mode.kind === 'pairs') {
      const res = resolveElementPool(setup.presetId);
      const eff = Math.max(1, Math.min(setup.pairsCount, res.pool.length));
      return `Pamięć · <b>${eff} ${plural(eff, 'para', 'pary', 'par')}</b> · ${esc(presetSummary('element', setup.presetId))}` +
        (res.fallback ? ' <span>(brak błędów — cała tablica)</span>' : '');
    }
    const styleText = setup.style === 'learn' ? 'Tryb nauki' : 'Tryb wyzwania (3 serca, limit czasu)';
    const res = mode.topic === 'compound' ? resolveCompoundPool(setup.presetId) : resolveElementPool(setup.presetId);
    return `10 pytań · ${styleText} · ${esc(presetSummary(mode.topic, setup.presetId))}` +
      (res.fallback ? ' <span>(brak błędów — całość)</span>' : '');
  }
  function setupModalHtml() {
    const mode = setup ? MODE_BY_ID[setup.modeId] : null;
    if (!mode) return '';
    let groups = '';
    if (mode.kind !== 'arcade' && mode.kind !== 'duel') {
      const isCompound = mode.topic === 'compound';
      const presets = isCompound ? COMPOUND_PRESETS : ELEMENT_PRESETS;
      const chips = presets.map(p => {
        let desc = p.desc || '';
        if (isCompound) {
          if (p.id === 'all') desc = `${COMPOUNDS.length} związków`;
          else if (p.id === 'hard') {
            const n = COMPOUNDS.filter(c => (state.mistakesCp[c.f] || 0) > 0).length;
            desc = n ? `${n} ${plural(n, 'wzór', 'wzory', 'wzorów')} z błędami` : 'Brak błędów — całość';
          } else desc = `${COMPOUNDS.filter(c => c.c === p.id).length} ${plural(COMPOUNDS.filter(c => c.c === p.id).length, 'wzór', 'wzory', 'wzorów')}`;
        } else if (p.id === 'hard') {
          const n = ELEMENTS.filter(e => (state.mistakesEl[e.z] || 0) > 0).length;
          desc = n ? `${n} ${plural(n, 'pierwiastek', 'pierwiastki', 'pierwiastków')} z błędami` : 'Brak błędów — całość';
        }
        return `<button type="button" class="pick-chip${setup.presetId === p.id ? ' active' : ''}" data-setup-preset="${p.id}">` +
          `${esc(p.name)}<small>${esc(desc)}</small></button>`;
      }).join('');
      groups += `<div class="setup-group"><div class="setup-label">Zakres materiału <span>${isCompound ? 'wybierz dział związków' : 'wybierz zakres tablicy'}</span></div>` +
        `<div class="chip-wrap">${chips}</div></div>`;
    }
    if (mode.kind === 'pairs') {
      groups += `<div class="setup-group"><div class="setup-label">Liczba par <span>im więcej par, tym dłuższa rozgrywka</span></div><div class="chip-wrap">` +
        [6, 8, 10, 12].map(n => `<button type="button" class="pick-chip simple${setup.pairsCount === n ? ' active' : ''}" data-setup-pairs="${n}">${n} par</button>`).join('') +
        `</div></div>`;
    } else if (mode.kind === 'arcade') {
      const scopes = [
        { id: 'all', name: 'Wszystko', desc: 'pierwiastki i wzory' },
        { id: 'element', name: 'Pierwiastki', desc: 'symbole, nazwy, liczby atomowe' },
        { id: 'compound', name: 'Wzory i skróty', desc: 'wzory i nazwy związków' }
      ];
      groups += `<div class="setup-group"><div class="setup-label">Zakres pytań <span>co ma pojawiać się w 60 sekund?</span></div><div class="chip-wrap">` +
        scopes.map(s => `<button type="button" class="pick-chip${setup.scope === s.id ? ' active' : ''}" data-setup-scope="${s.id}">${s.name}<small>${s.desc}</small></button>`).join('') +
        `</div></div>`;
    } else if (mode.kind === 'duel') {
      const scopes = [
        { id: 'all', name: 'Wszystko', desc: 'pierwiastki i wzory' },
        { id: 'element', name: 'Pierwiastki', desc: 'symbole, nazwy, liczby atomowe' },
        { id: 'compound', name: 'Wzory i skróty', desc: 'wzory i nazwy związków' }
      ];
      const onlineMode = setup.duelDevice === 'online';
      groups += `<div class="setup-group"><div class="setup-label">Sposób gry <span>jeden ekran albo dwa urządzenia</span></div><div class="diff-grid">
        <button type="button" class="diff-card${!onlineMode ? ' active' : ''}" data-setup-duel-device="local">
          <span class="diff-ico">${ic('users')}</span><div><b>Na jednym ekranie</b><small>Obaj gracze widzą to samo pytanie i odpowiadają klawiszami 1–4 oraz 7–0.</small></div>
        </button>
        <button type="button" class="diff-card online-card${onlineMode ? ' active' : ''}" data-setup-duel-device="online">
          <span class="diff-ico">${ic('wifi')}</span><div><b>Z kimś online</b><small>Każdy gra na swoim telefonie lub komputerze. Znajdziemy Ci przeciwnika, który teraz też szuka gry — bez kodów.</small></div>
        </button>
      </div></div>`;
      groups += `<div class="setup-group"><div class="setup-label">Liczba pytań <span>${onlineMode ? 'wspólne dla obu graczy' : 'obie osoby odpowiadają na każde pytanie'}</span></div><div class="chip-wrap">` +
        [6, 10, 14].map(n => `<button type="button" class="pick-chip simple${setup.duelCount === n ? ' active' : ''}" data-setup-duel-count="${n}">${n} ${plural(n, 'pytanie', 'pytania', 'pytań')}</button>`).join('') +
        `</div></div>` +
        `<div class="setup-group"><div class="setup-label">Zakres pytań <span>${onlineMode ? 'ustali go gospodarz po dopasowaniu' : 'na jednym ekranie, w tym samym czasie'}</span></div><div class="chip-wrap">` +
        scopes.map(s => `<button type="button" class="pick-chip${setup.scope === s.id ? ' active' : ''}" data-setup-scope="${s.id}">${s.name}<small>${s.desc}</small></button>`).join('') +
        `</div></div>`;
      if (onlineMode) {
        groups += `<div class="match-nick-box glass">
          <span class="lobby-avatar">${esc(onlineInitial(playerNick()))}</span>
          <div><small>Grasz jako</small><b>${esc(playerNick())}</b></div>
          <span class="lobby-badge ok">${ic('wifi')} Dopasowanie online</span>
        </div>`;
      }
    } else {
      groups += `<div class="setup-group"><div class="setup-label">Poziom trudności <span>bez presji albo na poważnie</span></div><div class="diff-grid">
        <button type="button" class="diff-card${setup.style === 'learn' ? ' active' : ''}" data-setup-style="learn">
          <span class="diff-ico">${ic('book')}</span><div><b>Tryb nauki</b><small>Bez limitu czasu, spokojne tempo, pełne wyjaśnienia po każdej odpowiedzi.</small></div>
        </button>
        <button type="button" class="diff-card tough${setup.style === 'challenge' ? ' active' : ''}" data-setup-style="challenge">
          <span class="diff-ico">${ic('bolt')}</span><div><b>Tryb wyzwania</b><small>Limit czasu na pytanie, 3 serca, punkty za szybkość i serię odpowiedzi.</small></div>
        </button>
      </div></div>`;
    }
    return `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal setup-modal" role="dialog" aria-modal="true" aria-labelledby="setup-title">
        <button class="icon-btn modal-close" type="button" data-modal-close aria-label="Zamknij ustawienia trybu">${ic('close')}</button>
        <div class="setup-head">
          <span class="mode-ico" style="--mc:${mode.color}">${ic(mode.icon)}</span>
          <div><span class="eyebrow plain">${esc(mode.tagline)}</span><h2 id="setup-title">${esc(mode.name)}</h2><p>${esc(mode.desc)}</p></div>
        </div>
        ${groups}
        <div class="setup-foot">
          <div class="setup-summary">${setupSummaryHtml()}</div>
          <button class="btn btn-primary btn-lg" type="button" data-setup-start>${mode.kind === 'duel' && setup.duelDevice === 'online' ? `${ic('users')} Szukaj przeciwnika` : `${ic('play')} Rozpocznij rundę`}</button>
        </div>
      </div>
    </div>`;
  }
  function renderSetupModal(focusSelector = null, firstMount = false) {
    const root = $('#modal-root');
    if (!root) return;
    const html = setupModalHtml();
    if (firstMount) {
      lastFocused = document.activeElement;
      root.innerHTML = html;
      document.body.classList.add('modal-open');
      window.setTimeout(() => {
        const el = root.querySelector('[data-setup-start]');
        if (el && el.isConnected) { try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
      }, 50);
    } else {
      root.innerHTML = html;
      if (focusSelector) {
        window.setTimeout(() => {
          const el = root.querySelector(focusSelector);
          if (el && el.isConnected) { try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
        }, 0);
      }
    }
  }
  function startSetup() {
    if (!setup) return;
    const mode = MODE_BY_ID[setup.modeId];
    if (mode && mode.kind === 'duel' && setup.duelDevice === 'online') {
      const cfg = Object.assign({}, setup);
      setup = null;
      playSound('click');
      openOnlineMatchmaking({
        name: playerNick(),
        config: { duelCount: cfg.duelCount, scope: cfg.scope }
      });
      return;
    }
    const cfg = { style: setup.style, presetId: setup.presetId, pairsCount: setup.pairsCount, scope: setup.scope, duelCount: setup.duelCount };
    const modeId = setup.modeId;
    setup = null;
    playSound('click');
    launchMode(modeId, cfg);
  }
  function openResetConfirm() {
    openConfirm({
      icon: 'refresh', title: 'Zresetować cały postęp?',
      text: 'Usuniemy XP, poziomy, opanowane pierwiastki i wzory, osiągnięcia oraz statystyki. Tej operacji nie można cofnąć.',
      confirmLabel: 'Tak, resetuj', cancelLabel: 'Anuluj', confirmAction: 'reset', danger: true
    });
  }
  function openExitConfirm() {
    if (!game || game.finished) return;
    pauseGame();
    openConfirm({
      icon: 'arrow-left', title: 'Przerwać rundę?',
      text: 'XP i poprawne odpowiedzi z tej rundy zostaną zapisane, ale runda nie trafi do statystyk trybu. Możesz wrócić do gry albo ją przerwać.',
      confirmLabel: 'Przerwij rundę', cancelLabel: 'Wróć do gry', confirmAction: 'exit-game', danger: true
    });
    modalPausesGame = true;
  }

  /* ============================================================
     Gra — stan i budowa pytań
     ============================================================ */
  let game = null;

  function uniqueDistractors(target, pool, all, keyFn, n = 3, nearFn = null) {
    const used = new Set([keyFn(target)]);
    const out = [];
    const tryAdd = list => {
      for (const item of shuffle(list)) {
        if (out.length >= n) break;
        if (item === target) continue;
        const k = keyFn(item);
        if (used.has(k)) continue;
        used.add(k);
        out.push(item);
      }
    };
    if (nearFn) tryAdd(pool.filter(nearFn));
    tryAdd(pool);
    if (out.length < n) tryAdd(all);
    return out;
  }
  function finalizeChoice(correctItem, distractors, renderOption, keyFor, base) {
    const opts = [correctItem].concat(distractors).map(item => ({ item, html: renderOption(item), key: keyFor(item) }));
    const shuffled = shuffle(opts);
    return Object.assign({}, base, {
      kind: 'choice',
      options: shuffled.map(o => ({ html: o.html })),
      correctIndex: shuffled.findIndex(o => o.key === keyFor(correctItem) && o.item === correctItem)
    });
  }
  function elementFactHtml(el) {
    const cat = CATEGORIES[el.cat];
    return `To <b>${esc(el.name)} (${esc(el.symbol)})</b> — ${esc(cat.name.toLowerCase())}, liczba atomowa ${el.z}. ${esc(el.fact)}`;
  }
  function compoundFactHtml(c) {
    const cat = COMPOUND_CATS[c.c];
    return `<b>${formulaHtml(c.f)}</b> to ${esc(c.n)}` + (c.alt ? ` (inaczej: ${esc(c.alt)})` : '') +
      ` — ${esc(cat.name.toLowerCase())}. ${esc(c.d)}`;
  }
  function buildElementQuestion(qtype, el, pool) {
    const cat = CATEGORIES[el.cat];
    const base = { qtype, topic: 'element', target: el, explainHtml: elementFactHtml(el) };
    if (qtype === 'sym2name') {
      const distractors = uniqueDistractors(el, pool, ELEMENTS, e => e.name, 3);
      return finalizeChoice(el, distractors, e => esc(e.name), e => e.name, Object.assign({}, base, {
        kicker: 'Symbol → Nazwa', kickerIcon: 'tag',
        promptHtml: `<div class="q-tile" style="--tc:${cat.color}"><span class="q-tile-num">${el.z}</span><span class="q-tile-sym">${esc(el.symbol)}</span></div>`,
        promptText: 'Jaki pierwiastek kryje się pod tym symbolem?', bylineHtml: '',
        correctHtml: `<b>${esc(el.name)}</b> (${esc(el.symbol)})`, correctPlain: `${el.name} (${el.symbol})`,
        shortQ: `${el.symbol} → ?`, mono: false
      }));
    }
    if (qtype === 'name2sym') {
      const distractors = uniqueDistractors(el, pool, ELEMENTS, e => e.symbol, 3);
      return finalizeChoice(el, distractors, e => esc(e.symbol), e => e.symbol, Object.assign({}, base, {
        kicker: 'Nazwa → Symbol', kickerIcon: 'swap',
        promptHtml: `<div class="q-name">${esc(el.name)}</div>`,
        promptText: 'Wybierz symbol chemiczny tego pierwiastka.', bylineHtml: '',
        correctHtml: `<b>${esc(el.symbol)}</b> — ${esc(el.name)}`, correctPlain: `${el.symbol} (${el.name})`,
        shortQ: `${el.name} → ?`, mono: true
      }));
    }
    if (qtype === 'atomic') {
      const distractors = uniqueDistractors(el, pool, ELEMENTS, e => e.name, 3, e => e.z !== el.z && Math.abs(e.z - el.z) <= 12);
      return finalizeChoice(el, distractors, e => `<span class="opt-sym">${esc(e.symbol)}</span>${esc(e.name)}`, e => e.name, Object.assign({}, base, {
        kicker: 'Liczba atomowa', kickerIcon: 'hash',
        promptHtml: `<div class="q-atomic"><span>Z =</span><b>${el.z}</b></div>`,
        promptText: 'Który pierwiastek ma tę liczbę atomową?', bylineHtml: '',
        correctHtml: `<b>${esc(el.name)}</b> (${esc(el.symbol)})`, correctPlain: `${el.name} (${el.symbol})`,
        shortQ: `Z = ${el.z}`, mono: false
      }));
    }
    if (qtype === 'type-sym') {
      return Object.assign({}, base, {
        kind: 'typed', acceptLower: [el.symbol.toLowerCase()],
        kicker: 'Wpisz symbol', kickerIcon: 'keyboard',
        promptHtml: `<div class="q-name">${esc(el.name)}</div>`,
        promptText: 'Wpisz symbol chemiczny tego pierwiastka.',
        bylineHtml: `<span>Liczba atomowa: <b>${el.z}</b></span><span>Kategoria: <b>${esc(cat.name)}</b></span>`,
        correctHtml: `<b>${esc(el.symbol)}</b> — ${esc(el.name)}`, correctPlain: `${el.symbol} (${el.name})`,
        shortQ: `Symbol dla: ${el.name}`
      });
    }
    if (qtype === 'find-table') {
      return Object.assign({}, base, {
        kind: 'table', kicker: 'Znajdź na tablicy', kickerIcon: 'target',
        correctHtml: `<b>${esc(el.name)}</b> (${esc(el.symbol)})`, correctPlain: `${el.name} (${el.symbol})`,
        shortQ: `Na tablicy: ${el.name}`
      });
    }
    return null;
  }
  function buildCompoundQuestion(qtype, c, pool) {
    const cat = COMPOUND_CATS[c.c];
    const base = { qtype, topic: 'compound', target: c, explainHtml: compoundFactHtml(c) };
    if (qtype === 'formula2name') {
      const distractors = uniqueDistractors(c, pool, COMPOUNDS, x => x.n, 3);
      return finalizeChoice(c, distractors, x => esc(x.n), x => x.n, Object.assign({}, base, {
        kicker: 'Wzór → Nazwa', kickerIcon: 'flask',
        promptHtml: `<div class="q-formula">${formulaHtml(c.f)}</div>`,
        promptText: 'Jaki związek chemiczny kryje się pod tym wzorem?',
        bylineHtml: `<span>Kategoria: <b>${esc(cat.name)}</b></span>`,
        correctHtml: `<b>${esc(c.n)}</b> (${formulaHtml(c.f)})`, correctPlain: `${c.n} (${c.f})`,
        shortQ: `${c.f} → ?`, mono: false
      }));
    }
    if (qtype === 'name2formula') {
      const distractors = uniqueDistractors(c, pool, COMPOUNDS, x => x.f, 3);
      return finalizeChoice(c, distractors, x => formulaHtml(x.f), x => x.f, Object.assign({}, base, {
        kicker: 'Nazwa → Wzór', kickerIcon: 'book',
        promptHtml: `<div class="q-name">${esc(c.n)}</div>`,
        promptText: 'Wybierz poprawny wzór sumaryczny tego związku.',
        bylineHtml: `<span>Kategoria: <b>${esc(cat.name)}</b></span>`,
        correctHtml: `<b>${formulaHtml(c.f)}</b> — ${esc(c.n)}`, correctPlain: `${c.f} (${c.n})`,
        shortQ: `${c.n} → ?`, mono: true
      }));
    }
    return null;
  }
  function buildStandardQuestions(mode, presetId) {
    if (mode.topic === 'compound') {
      const res = resolveCompoundPool(presetId);
      const items = pickN(res.pool, ROUND_LENGTH);
      return { questions: items.map(item => buildCompoundQuestion(mode.id, item, res.pool)), fallback: res.fallback };
    }
    const res = resolveElementPool(presetId);
    const items = pickN(res.pool, ROUND_LENGTH);
    const qtype = mode.id;
    return { questions: items.map(item => buildElementQuestion(qtype, item, res.pool)), fallback: res.fallback };
  }

  /* ============================================================
     Gra — timery i nagłówek
     ============================================================ */
  function clearAllGameTimers() {
    if (!game) return;
    if (game.timerId) { clearInterval(game.timerId); game.timerId = null; }
    if (game.globalTimerId) { clearInterval(game.globalTimerId); game.globalTimerId = null; }
    if (game.arcadeNextId) { clearTimeout(game.arcadeNextId); game.arcadeNextId = null; }
    if (game.pendingTimers) {
      game.pendingTimers.forEach(id => clearTimeout(id));
      game.pendingTimers.clear();
    }
  }
  function stopQuestionTimer() {
    if (game && game.timerId) { clearInterval(game.timerId); game.timerId = null; }
  }
  function later(fn, ms) {
    const id = window.setTimeout(() => {
      if (game && game.pendingTimers) game.pendingTimers.delete(id);
      fn();
    }, ms);
    if (game && game.pendingTimers) game.pendingTimers.add(id);
    return id;
  }
  function pauseGame() {
    if (!game || game.paused || game.finished) return;
    game.paused = true;
    game.pausedAt = Date.now();
    if (game.timerId) { clearInterval(game.timerId); game.timerId = null; }
    if (game.globalTimerId) { clearInterval(game.globalTimerId); game.globalTimerId = null; }
  }
  function resumeGame() {
    if (!game || !game.paused || game.finished) return;
    const delta = Date.now() - game.pausedAt;
    game.paused = false;
    game.pausedAt = 0;
    if (game.questionStart) game.questionStart += delta;
    if (game.deadline) game.deadline += delta;
    if (game.startedAt) game.startedAt += delta;
    if (game.isArcade) startArcadeInterval();
    else if (game.mode.kind === 'pairs') startPairsInterval();
    else if ((game.style === 'challenge' || game.mode.kind === 'duel') && game.current && game.qState && !game.qState.resolved) startQuestionTimer();
  }
  function setTimerChip(text, warn = false) {
    const chip = $('#hud-timer');
    if (!chip) return;
    const b = chip.querySelector('b');
    if (b) b.textContent = text;
    chip.classList.toggle('warn', !!warn);
  }
  function updateProgressBar() {
    const fill = $('#game-progress-fill');
    if (!fill || !game) return;
    let pct = 0, danger = false;
    if (game.isArcade) {
      pct = game.timeLeft / ARCADE_TIME * 100;
      danger = game.timeLeft <= 10;
    } else if (game.mode.kind === 'pairs') {
      pct = game.pairsFound / Math.max(1, game.pairsTotal) * 100;
    } else if (game.mode.kind === 'duel') {
      const cur = game.qState && game.qState.resolved ? 1 : 0;
      pct = (game.index + cur) / Math.max(1, game.total) * 100;
      danger = !game.qState?.resolved && game.timeLeft <= 3;
    } else {
      const cur = game.qState && game.qState.resolved ? 1 : 0;
      pct = (game.index + cur) / Math.max(1, game.total) * 100;
      danger = game.style === 'challenge' && game.hearts <= 1;
    }
    fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    fill.classList.toggle('danger', !!danger);
  }
  function startQuestionTimer() {
    if (!game || game.paused || game.finished) return;
    stopQuestionTimer();
    const total = game.mode.time || 15;
    const tick = () => {
      if (!game || game.finished || game.paused) return;
      if (game.qState && game.qState.resolved) return;
      game.timeLeft = Math.max(0, total - (Date.now() - game.questionStart) / 1000);
      setTimerChip(String(Math.ceil(game.timeLeft)), game.timeLeft <= (game.mode.kind === 'duel' ? 3 : 5));
      if (game.mode.kind === 'duel') updateDuelTimerBar();
      if (game.timeLeft <= 0) {
        stopQuestionTimer();
        handleTimeout();
      }
    };
    tick();
    game.timerId = window.setInterval(tick, 100);
  }
  function startArcadeInterval() {
    if (!game || game.paused || game.finished) return;
    if (game.globalTimerId) clearInterval(game.globalTimerId);
    const tick = () => {
      if (!game || game.finished || game.paused) return;
      game.timeLeft = Math.max(0, (game.deadline - Date.now()) / 1000);
      setTimerChip(String(Math.ceil(game.timeLeft)), game.timeLeft <= 10);
      updateProgressBar();
      if (game.timeLeft <= 0) {
        clearInterval(game.globalTimerId);
        game.globalTimerId = null;
        finishRound('time');
      }
    };
    tick();
    game.globalTimerId = window.setInterval(tick, 100);
  }
  function startPairsInterval() {
    if (!game || game.paused || game.finished) return;
    if (game.globalTimerId) clearInterval(game.globalTimerId);
    const tick = () => {
      if (!game || game.finished || game.paused) return;
      setTimerChip(formatDuration((Date.now() - game.startedAt) / 1000), false);
    };
    tick();
    game.globalTimerId = window.setInterval(tick, 250);
  }
  function updateGameHeader() {
    if (!game) return;
    const tag = $('#game-tagline'), title = $('#game-title');
    if (title) title.textContent = game.mode.name;
    if (tag) {
      if (game.mode.kind === 'arcade') tag.textContent = 'Na czas · 60 sekund';
      else if (game.mode.kind === 'pairs') tag.textContent = 'Pamięć · Dopasuj pary';
      else if (game.mode.kind === 'duel' && game.online) tag.textContent = `Online · pokój ${game.online.code} · ${game.duelTime} s na pytanie`;
      else if (game.mode.kind === 'duel') tag.textContent = `2 graczy · ${game.duelTime} s na pytanie`;
      else tag.textContent = `${game.mode.tagline} · ${game.style === 'challenge' ? 'Tryb wyzwania' : 'Tryb nauki'}`;
    }
  }
  function renderHud() {
    if (!game) return;
    const hud = $('#game-hud');
    if (!hud) return;
    let html = '';
    if (game.mode.kind === 'duel' && game.players) {
      const [p1, p2] = game.players;
      const duelOnline = !!game.online;
      html += `<span class="hud-chip hud-duel-p1">${ic('users')} ${esc(p1.name)}${duelOnline && game.online.role === 'host' ? ' <em class="hud-you">Ty</em>' : ''} <b>${p1.score}</b></span>`;
      html += `<span class="hud-chip">${ic('list')} <b>${Math.min(game.index + 1, game.total)}</b>/${game.total}</span>`;
      html += `<span class="hud-chip hud-timer-chip${game.timeLeft <= 3 && !(game.qState && game.qState.resolved) ? ' warn' : ''}" id="hud-timer">${ic('clock')}<b>${Math.max(0, Math.ceil(game.timeLeft))}</b>s</span>`;
      html += `<span class="hud-chip hud-duel-p2">${duelOnline && game.online.role === 'guest' ? '<em class="hud-you">Ty</em> ' : ''}${esc(p2.name)} <b>${p2.score}</b></span>`;
    } else if (game.mode.kind === 'pairs') {
      html += `<span class="hud-chip">${ic('layers')} <b>${game.pairsFound}</b>/${game.pairsTotal} par</span>`;
      html += `<span class="hud-chip">${ic('swap')} <b>${game.moves}</b> ${plural(game.moves, 'ruch', 'ruchy', 'ruchów')}</span>`;
      html += `<span class="hud-chip hud-timer-chip" id="hud-timer">${ic('clock')}<b>${formatDuration((Date.now() - game.startedAt) / 1000)}</b></span>`;
      html += `<span class="hud-chip hud-score">${ic('star')} <b>${game.score}</b> pkt</span>`;
    } else if (game.isArcade) {
      html += `<span class="hud-chip hud-score">${ic('star')} <b>${game.score}</b> pkt</span>`;
      if (game.combo >= 2) html += `<span class="hud-chip hud-combo">${ic('flame')} <b>x${game.combo}</b> seria</span>`;
      html += `<span class="hud-chip">${ic('check')} <b>${game.correct}</b> popr.</span>`;
      html += `<span class="hud-chip hud-timer-chip${game.timeLeft <= 10 ? ' warn' : ''}" id="hud-timer">${ic('clock')}<b>${Math.ceil(game.timeLeft)}</b>s</span>`;
    } else {
      html += `<span class="hud-chip">${ic('list')} <b>${Math.min(game.index + 1, game.total)}</b>/${game.total}</span>`;
      html += `<span class="hud-chip hud-score">${ic('star')} <b>${game.score}</b> pkt</span>`;
      if (game.combo >= 2) html += `<span class="hud-chip hud-combo">${ic('flame')} <b>x${game.combo}</b> seria</span>`;
      if (game.style === 'challenge') {
        html += `<span class="hud-chip hud-life" aria-label="Serca: ${game.hearts} z 3">` +
          [0, 1, 2].map(i => `<svg class="icon${i < game.hearts ? '' : ' off'}" aria-hidden="true"><use href="#i-heart"></use></svg>`).join('') + `</span>`;
        html += `<span class="hud-chip hud-timer-chip${game.timeLeft <= 5 ? ' warn' : ''}" id="hud-timer">${ic('clock')}<b>${Math.ceil(game.timeLeft)}</b>s</span>`;
      } else {
        html += `<span class="hud-chip hud-learn">${ic('book')} Tryb nauki</span>`;
      }
    }
    hud.innerHTML = html;
    updateProgressBar();
  }
  function focusTypedSoon() {
    if (!game || !game.current || game.current.kind !== 'typed') return;
    window.setTimeout(() => {
      if (!game || game.finished || !game.current || game.current.kind !== 'typed' || game.qState.resolved) return;
      if (!window.matchMedia('(pointer: fine)').matches) return;
      const input = $('#typed-input');
      if (input) { try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); } }
    }, 70);
  }

  /* ============================================================
     Gra — uruchamianie i render pytania
     ============================================================ */
  function launchMode(modeId, config = {}) {
    const mode = MODE_BY_ID[modeId];
    if (!mode) return;
    if (!config.online && online) teardownOnline(true);
    modalPausesGame = false;
    closeModal(false);
    if (game) clearAllGameTimers();
    const conf = {
      style: config.style === 'challenge' ? 'challenge' : 'learn',
      presetId: config.presetId || 'all',
      pairsCount: Number(config.pairsCount) || 8,
      scope: ['all', 'element', 'compound'].includes(config.scope) ? config.scope : 'all',
      duelCount: [6, 10, 14].includes(Number(config.duelCount)) ? Number(config.duelCount) : 10
    };
    const onlineMeta = config.online && typeof config.online === 'object' ? Object.assign({}, config.online) : null;
    const g = {
      modeId, mode, style: conf.style, presetId: conf.presetId, pairsCount: conf.pairsCount, scope: conf.scope,
      duelCount: conf.duelCount, duelTime: mode.time || 10, players: null, online: onlineMeta, duelQuestionResolved: false,
      isArcade: mode.kind === 'arcade', startedAt: Date.now(), xpEarned: 0, score: 0, combo: 0, maxCombo: 0,
      hearts: 3, correct: 0, wrong: 0, answeredCount: 0, mistakes: [], index: 0, total: ROUND_LENGTH,
      questions: [], current: null, qState: null, finished: false, paused: false, pausedAt: 0,
      timerId: null, globalTimerId: null, pendingTimers: new Set(), arcadeNextId: null, timeLeft: 0,
      recent: [], cards: [], pairsTotal: 0, pairsFound: 0, moves: 0, locked: false, first: null, second: null,
      deadline: 0, questionStart: 0, presetFallback: false, resultData: null
    };
    game = g;
    document.body.classList.add('in-game');
    const exitBtn = $('#game-exit');
    if (exitBtn) exitBtn.hidden = false;
    $('#game-body').innerHTML = '';
    $('#game-hud').innerHTML = '';
    const fill = $('#game-progress-fill');
    if (fill) { fill.style.width = '0%'; fill.classList.remove('danger'); }
    showView('game', { keepHash: true });
    if (mode.kind === 'duel') {
      if (g.online) startOnlineDuelRound(g);
      else startDuelRound(g);
    } else if (mode.kind === 'arcade') {
      startArcadeRound(g);
    } else if (mode.kind === 'pairs') {
      startPairsRound(g);
    } else {
      const built = buildStandardQuestions(mode, conf.presetId);
      g.questions = built.questions;
      g.total = g.questions.length;
      g.presetFallback = built.fallback;
      updateGameHeader();
      if (built.fallback) {
        showToast({
          title: 'Informacja', name: 'Brak błędów w tym zakresie',
          desc: 'Wylosowaliśmy pytania z całego działu, żebyś mógł dalej trenować.', icon: 'info', duration: 3200
        });
      }
      loadStandardQuestion(0);
    }
  }
  function loadStandardQuestion(index) {
    if (!game || game.finished) return;
    game.index = index;
    game.current = game.questions[index];
    game.qState = { firstTry: true, resolved: false, wrongRecorded: false, attempts: 0 };
    game.questionStart = Date.now();
    game.timeLeft = game.mode.time || 15;
    renderQuestion();
    renderHud();
    if (game.style === 'challenge') startQuestionTimer();
    focusTypedSoon();
  }
  function typedZoneHtml() {
    const learn = game.style === 'learn' && !game.isArcade;
    return `<div class="typed-zone">
      <div class="typed-input-wrap">
        <input class="typed-input" id="typed-input" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="6" placeholder="?" aria-label="Wpisz symbol pierwiastka">
      </div>
      <div class="typed-count">Wielkość liter nie ma znaczenia. Zatwierdź klawiszem <b>Enter</b>.</div>
      <div class="typed-actions">
        <button class="btn btn-primary" id="typed-submit" type="button">${ic('check')} Sprawdź</button>
        ${learn ? `<button class="btn btn-ghost" id="typed-hint" type="button">${ic('lightbulb')} Podpowiedź</button>` : ''}
      </div>
      <div class="typed-msg" id="typed-msg" role="status" aria-live="polite"></div>
    </div>`;
  }
  function findCardHtml(q) {
    const learn = game.style === 'learn' && !game.isArcade;
    return `<div class="find-card glass">
      <div class="find-main">
        <div class="q-kicker">${ic('target')} Znajdź na tablicy</div>
        <div class="q-find"><span>Kliknij pierwiastek:</span><b>${esc(q.target.name)}</b></div>
        <div class="q-text">Wskaż go na układzie okresowym.${learn ? ' Możesz poprosić o podpowiedź.' : ''}</div>
      </div>
      <div class="find-tools">
        ${learn ? `<button class="btn btn-ghost btn-sm" id="find-hint" data-game-hint type="button">${ic('lightbulb')} Podpowiedź</button>` : ''}
        <span class="find-msg" id="find-msg" role="status" aria-live="polite"></span>
      </div>
    </div>`;
  }
  function renderQuestion() {
    if (!game || !game.current) return;
    const q = game.current;
    const body = $('#game-body');
    if (!body) return;
    if (q.kind === 'table') {
      body.innerHTML = `<div class="q-layout">
        ${findCardHtml(q)}
        <div class="game-table-wrap glass">
          <div class="ptable-scroll" tabindex="0" aria-label="Tablica Mendelejewa — znajdź pierwiastek">
            <div class="ptable game-ptable" id="game-ptable"></div>
          </div>
        </div>
        <div class="feedback-slot" id="feedback-slot"></div>
      </div>`;
      buildTable($('#game-ptable'), { gameMode: true });
      return;
    }
    const card = `<div class="question-card glass">
      <div class="q-kicker">${ic(q.kickerIcon || 'spark')} ${esc(q.kicker || 'Pytanie')}</div>
      <div class="q-prompt">${q.promptHtml}</div>
      <div class="q-text">${esc(q.promptText || '')}</div>
      ${q.bylineHtml ? `<div class="q-byline">${q.bylineHtml}</div>` : ''}
    </div>`;
    let answers = '';
    if (q.kind === 'choice') {
      answers = `<div class="answers-grid" id="answers" role="group" aria-label="Odpowiedzi">` +
        q.options.map((opt, i) => `<button class="answer-btn${q.mono ? ' mono' : ''}" type="button" data-answer="${i}">
          <span class="answer-key">${i + 1}</span><span class="answer-body">${opt.html}</span><span class="answer-mark">${ic('check')}</span>
        </button>`).join('') + `</div>`;
    } else if (q.kind === 'typed') {
      answers = typedZoneHtml();
    }
    body.innerHTML = `<div class="q-layout">${card}${answers}<div class="feedback-slot" id="feedback-slot"></div></div>`;
  }
  function renderFeedback(res, opts = {}) {
    const slot = $('#feedback-slot');
    if (!slot) return;
    const arcade = !!opts.arcade;
    const dead = game.hearts <= 0;
    const last = game.index + 1 >= game.total;
    const nextLabel = (dead || last) ? 'Zobacz wyniki' : 'Dalej';
    const btnClass = res.ok ? 'btn-primary' : 'btn-ghost';
    slot.innerHTML = `<div class="feedback ${res.ok ? 'ok' : 'bad'}" role="status" aria-live="polite">
      <span class="fb-icon">${ic(res.ok ? 'check' : 'close')}</span>
      <div class="fb-main">
        <div class="fb-title">${esc(res.title)}${res.xp ? ` <span class="fb-xp">+${res.xp} XP</span>` : ''}</div>
        <div class="fb-text">${res.text}</div>
      </div>
      ${arcade ? '' : `<button class="btn ${btnClass} fb-next" type="button" data-next>${nextLabel} ${ic('arrow-right')}</button>`}
    </div>`;
    if (!arcade) {
      window.setTimeout(() => {
        const el = slot.querySelector('.feedback');
        if (el && el.isConnected && typeof el.scrollIntoView === 'function') {
          try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (err) { /* ignore */ }
        }
      }, 40);
    }
  }

  /* ============================================================
     Gra — odpowiedzi, punktacja, informacja zwrotna
     ============================================================ */
  function canInteract() {
    return !!game && !game.finished && !game.paused && currentView === 'game' && !$('#modal-root').firstElementChild;
  }
  function logFirstAttempt(q, correct) {
    game.answeredCount++;
    touchDaily(correct);
    state.total++;
    if (correct) {
      state.correct++;
      if (q.qtype === 'type-sym' && game.modeId === 'type-sym') state.typeCorrect++;
      if (q.qtype === 'find-table' && game.modeId === 'find-table') state.findCorrect++;
      if ((q.qtype === 'formula2name' || q.qtype === 'name2formula') &&
          (game.modeId === 'formula2name' || game.modeId === 'name2formula')) state.formulaCorrect++;
      if (game.modeId === 'challenge') state.challengeCorrect++;
    }
    if (q.topic === 'element') {
      const z = q.target && q.target.z;
      if (!z) return;
      if (correct) state.masteryEl[z] = Math.min(3, (state.masteryEl[z] || 0) + 1);
      else {
        state.masteryEl[z] = Math.max(0, (state.masteryEl[z] || 0) - 1);
        state.mistakesEl[z] = (state.mistakesEl[z] || 0) + 1;
      }
    } else {
      const f = q.target && q.target.f;
      if (!f) return;
      if (correct) state.masteryCp[f] = Math.min(3, (state.masteryCp[f] || 0) + 1);
      else {
        state.masteryCp[f] = Math.max(0, (state.masteryCp[f] || 0) - 1);
        state.mistakesCp[f] = (state.mistakesCp[f] || 0) + 1;
      }
    }
  }
  function calcReward(q) {
    const base = (q.kind === 'typed' || q.kind === 'table') ? 12 : 10;
    const combo = Math.max(1, game.combo);
    if (game.isArcade) {
      const elapsed = (Date.now() - game.questionStart) / 1000;
      const speed = elapsed <= 2.5 ? 4 : elapsed <= 5 ? 3 : elapsed <= 8 ? 2 : elapsed <= 12 ? 1 : 0;
      const mult = 1 + Math.min(combo - 1, 20) * 0.05;
      return { xp: Math.round((6 + speed) * mult), points: 100 + speed * 10 + Math.min(combo - 1, 20) * 5 };
    }
    if (game.style === 'challenge') {
      const ratio = Math.max(0, Math.min(1, game.timeLeft / (game.mode.time || 15)));
      const speed = Math.round(ratio * 5);
      const mult = 1 + Math.min(combo - 1, 10) * 0.1;
      return { xp: Math.round((base + speed) * mult), points: 100 + Math.round(ratio * 50) + Math.min(combo - 1, 10) * 10 };
    }
    return { xp: base, points: base * 10 };
  }
  function correctOutcome(q, credit = true) {
    if (!credit) {
      playSound('correct');
      return {
        ok: true, credit: false, xp: 0, title: 'Udało się!',
        text: `Poprawna odpowiedź: ${q.correctHtml}. Tym razem bez punktów XP — następnym razem pójdzie od razu! ${q.explainHtml}`
      };
    }
    game.combo++;
    if (game.combo > game.maxCombo) game.maxCombo = game.combo;
    game.correct++;
    if (game.combo > state.bestCombo) state.bestCombo = game.combo;
    logFirstAttempt(q, true);
    const reward = calcReward(q);
    game.score += reward.points;
    game.xpEarned += reward.xp;
    addXp(reward.xp);
    commit();
    playSound('correct');
    const titles = ['Świetnie!', 'Dokładnie tak!', 'Brawo!', 'Mistrzowsko!', 'Dobra odpowiedź!'];
    return {
      ok: true, credit: true, xp: reward.xp,
      title: titles[Math.floor(Math.random() * titles.length)],
      text: q.explainHtml
    };
  }
  function recordWrongAttempt(q) {
    if (game.qState.wrongRecorded) return false;
    game.qState.wrongRecorded = true;
    game.combo = 0;
    game.wrong++;
    logFirstAttempt(q, false);
    if (game.style === 'challenge' && !game.isArcade) game.hearts = Math.max(0, game.hearts - 1);
    game.mistakes.push({ q: q.shortQ, a: q.correctPlain, aHtml: q.correctHtml });
    return true;
  }
  function wrongOutcome(q, opts = {}) {
    recordWrongAttempt(q);
    commit();
    playSound('wrong');
    return {
      ok: false, xp: 0, title: opts.timeout ? 'Czas minął!' : (opts.title || 'Niestety, to nie to'),
      text: `Poprawna odpowiedź: ${q.correctHtml}. ${q.explainHtml}`
    };
  }
  function handleChoice(index) {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'choice' || game.qState.resolved) return;
    const btns = $$('#answers .answer-btn');
    const chosen = btns[index];
    if (!chosen || chosen.disabled) return;
    game.qState.resolved = true;
    stopQuestionTimer();
    const isCorrect = index === q.correctIndex;
    btns.forEach((btn, i) => {
      btn.disabled = true;
      const mark = btn.querySelector('.answer-mark');
      if (i === q.correctIndex) {
        btn.classList.add('correct');
        if (mark) mark.innerHTML = ic('check');
      } else if (i === index) {
        btn.classList.add('wrong');
        if (mark) mark.innerHTML = ic('close');
      } else {
        btn.classList.add('dimmed');
      }
    });
    const res = isCorrect ? correctOutcome(q, true) : wrongOutcome(q);
    renderHud();
    renderFeedback(res, { arcade: game.isArcade });
    if (game.isArcade) scheduleArcadeNext(res.ok);
  }
  function setTypedMsg(text, cls = '') {
    const msg = $('#typed-msg');
    if (!msg) return;
    msg.className = 'typed-msg' + (cls ? ' ' + cls : '');
    msg.textContent = text;
  }
  function handleTypedSubmit() {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'typed' || game.qState.resolved) return;
    const input = $('#typed-input');
    if (!input) return;
    const value = input.value.trim();
    if (!value) {
      setTypedMsg('Wpisz symbol, zanim sprawdzisz.', 'hint');
      input.focus();
      return;
    }
    game.qState.attempts++;
    const ok = q.acceptLower.includes(value.toLowerCase());
    if (ok) {
      stopQuestionTimer();
      game.qState.resolved = true;
      input.disabled = true;
      input.classList.remove('wrong');
      input.classList.add('correct');
      input.value = q.target.symbol;
      const res = game.qState.wrongRecorded ? correctOutcome(q, false) : correctOutcome(q, true);
      renderHud();
      renderFeedback(res, { arcade: game.isArcade });
      input.blur();
      if (game.isArcade) scheduleArcadeNext(res.ok);
      return;
    }
    if (game.style === 'learn' && !game.isArcade) {
      if (!game.qState.wrongRecorded) {
        recordWrongAttempt(q);
        commit();
        renderHud();
      }
      playSound('wrong');
      input.classList.remove('correct');
      input.classList.add('wrong');
      window.setTimeout(() => { if (input.isConnected) input.classList.remove('wrong'); }, 420);
      setTypedMsg('To nie ten symbol. Spróbuj jeszcze raz — możesz próbować do skutku.', '');
      try { input.select(); } catch (err) { /* ignore */ }
      return;
    }
    stopQuestionTimer();
    game.qState.resolved = true;
    input.disabled = true;
    input.classList.add('wrong');
    const res = wrongOutcome(q);
    renderHud();
    renderFeedback(res, { arcade: game.isArcade });
    input.blur();
    if (game.isArcade) scheduleArcadeNext(res.ok);
  }
  function handleTypedHint() {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'typed' || game.qState.resolved || game.style !== 'learn') return;
    const sym = q.target.symbol;
    const letter = sym.length === 1 ? '1 znak' : '2 znaki';
    setTypedMsg(`Podpowiedź: symbol zaczyna się na literę „${sym[0]}” i ma ${letter}.`, 'hint');
    playSound('click');
    const input = $('#typed-input');
    if (input) { try { input.focus(); } catch (err) { /* ignore */ } }
  }
  function handleFindHint() {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'table' || game.qState.resolved || game.style !== 'learn') return;
    const el = q.target;
    $$('#game-ptable .el-tile[data-z]').forEach(t => {
      const e = BY_Z[Number(t.dataset.z)];
      t.classList.toggle('hint-line', !!e && e.period === el.period);
    });
    const msg = $('#find-msg');
    if (msg) {
      msg.className = 'find-msg';
      msg.style.color = '#fde68a';
      msg.textContent = `Podpowiedź: okres ${el.period}, grupa ${el.groupDisplay}. Podświetlono okres ${el.period}.`;
    }
    playSound('click');
  }
  function revealCorrectTile(targetZ) {
    const tile = $(`#game-ptable .el-tile[data-z="${targetZ}"]`);
    if (tile) {
      tile.classList.add('is-correct');
      if (typeof tile.scrollIntoView === 'function') {
        try { tile.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } catch (err) { /* ignore */ }
      }
    }
  }
  function handleTableTile(z, tile) {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'table' || game.qState.resolved) return;
    const targetZ = q.target.z;
    const msg = $('#find-msg');
    if (Number(z) === targetZ) {
      game.qState.resolved = true;
      stopQuestionTimer();
      tile.classList.add('is-correct');
      const res = game.qState.wrongRecorded ? correctOutcome(q, false) : correctOutcome(q, true);
      if (msg) { msg.className = 'find-msg ok'; msg.style.color = ''; msg.textContent = 'Dobrze!'; }
      renderHud();
      renderFeedback(res, { arcade: false });
      return;
    }
    tile.classList.add('is-wrong');
    window.setTimeout(() => { if (tile.isConnected) tile.classList.remove('is-wrong'); }, 450);
    if (game.style === 'learn') {
      if (!game.qState.wrongRecorded) {
        recordWrongAttempt(q);
        commit();
        renderHud();
      }
      playSound('wrong');
      if (msg) {
        msg.className = 'find-msg';
        msg.style.color = '';
        msg.textContent = 'To nie ten pierwiastek — spróbuj jeszcze raz.';
      }
      return;
    }
    game.qState.resolved = true;
    stopQuestionTimer();
    const res = wrongOutcome(q);
    revealCorrectTile(targetZ);
    renderHud();
    renderFeedback(res, { arcade: false });
  }
  function handleTimeout() {
    if (!game || game.finished || !game.current || game.qState.resolved) return;
    if (game.mode.kind === 'duel') {
      if (game.online) {
        if (game.online.role === 'host') onlineHostResolve({ timeout: true });
        return;
      }
      resolveDuelQuestion({ timeout: true });
      return;
    }
    const q = game.current;
    game.qState.resolved = true;
    stopQuestionTimer();
    if (q.kind === 'choice') {
      $$('#answers .answer-btn').forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correctIndex) {
          btn.classList.add('correct');
          const mark = btn.querySelector('.answer-mark');
          if (mark) mark.innerHTML = ic('check');
        } else btn.classList.add('dimmed');
      });
    } else if (q.kind === 'typed') {
      const input = $('#typed-input');
      if (input) {
        input.disabled = true;
        input.classList.add('correct');
        input.value = q.target.symbol;
        input.blur();
      }
    } else if (q.kind === 'table') {
      revealCorrectTile(q.target.z);
    }
    const res = wrongOutcome(q, { timeout: true });
    renderHud();
    renderFeedback(res, { arcade: false });
  }
  function handleNext() {
    if (!game || game.finished || game.isArcade || game.mode.kind === 'pairs') return;
    if (game.hearts <= 0) { finishRound('failed'); return; }
    if (game.index + 1 >= game.total) { finishRound('complete'); return; }
    loadStandardQuestion(game.index + 1);
  }

  /* ============================================================
     Tryb arcade — Wyzwanie 60 sekund
     ============================================================ */
  function startArcadeRound(g) {
    g.style = 'challenge';
    g.total = 0;
    g.index = 0;
    g.timeLeft = ARCADE_TIME;
    g.deadline = Date.now() + ARCADE_TIME * 1000;
    updateGameHeader();
    nextArcadeQuestion();
    startArcadeInterval();
  }
  function nextArcadeQuestion() {
    if (!game || game.finished) return;
    if (game.timeLeft <= 0) { finishRound('time'); return; }
    const scope = game.scope;
    let types;
    if (scope === 'element') types = ['sym2name', 'name2sym', 'atomic', 'type-sym'];
    else if (scope === 'compound') types = ['formula2name', 'name2formula'];
    else types = ['sym2name', 'name2sym', 'atomic', 'formula2name', 'name2formula', 'formula2name', 'name2formula', 'type-sym'];
    let q = null;
    for (let tries = 0; tries < 40 && !q; tries++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const isCompound = type === 'formula2name' || type === 'name2formula';
      const pool = isCompound ? COMPOUNDS : ELEMENTS;
      const item = pool[Math.floor(Math.random() * pool.length)];
      const key = type + ':' + (isCompound ? item.f : item.z);
      if (game.recent.includes(key)) continue;
      q = isCompound ? buildCompoundQuestion(type, item, COMPOUNDS) : buildElementQuestion(type, item, ELEMENTS);
      game.recent.push(key);
      if (game.recent.length > 12) game.recent.shift();
    }
    if (!q) {
      const item = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
      q = buildElementQuestion('sym2name', item, ELEMENTS);
    }
    game.index++;
    game.total = game.index;
    game.current = q;
    game.qState = { firstTry: true, resolved: false, wrongRecorded: false, attempts: 0 };
    game.questionStart = Date.now();
    renderQuestion();
    focusTypedSoon();
    renderHud();
  }
  function scheduleArcadeNext(ok) {
    if (!game) return;
    if (game.arcadeNextId) clearTimeout(game.arcadeNextId);
    game.arcadeNextId = window.setTimeout(() => {
      if (!game || game.finished) return;
      if (game.paused) { scheduleArcadeNext(ok); return; }
      game.arcadeNextId = null;
      nextArcadeQuestion();
    }, ok ? 620 : 1180);
  }

  /* ============================================================
     Pojedynek online — dopasowanie graczy, transport i synchronizacja
     ============================================================ */
  const ONLINE_BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081'];
  const ONLINE_TOPIC_PREFIX = 'chemiomistrz/v2/room/';
  const ONLINE_QUEUE_TOPIC = 'chemiomistrz/v2/queue';
  const ONLINE_SEEK_INTERVAL = 1100;
  const ONLINE_PEER_TTL = 4500;
  const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  function normalizeRoomCode(value) {
    return String(value == null ? '' : value).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
  }
  function makeRoomCode() {
    let code = '';
    for (let i = 0; i < 5; i++) code += ROOM_CODE_ALPHABET[Math.floor(Math.random() * ROOM_CODE_ALPHABET.length)];
    return code;
  }
  function onlineId() {
    return 'c' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-5);
  }
  function safeOnlineName(value, fallback) {
    const s = String(value == null ? '' : value).trim().replace(/\s+/g, ' ').slice(0, 16);
    return s || fallback;
  }
  function onlineInitial(name) {
    const s = String(name || '?').trim();
    return (s ? s.slice(0, 1) : '?').toUpperCase();
  }
  function sanitizeDuelConfig(cfg, fallback = {}) {
    const time = (MODE_BY_ID.duel && MODE_BY_ID.duel.time) || 10;
    return {
      duelCount: [6, 10, 14].includes(Number(cfg && cfg.duelCount)) ? Number(cfg.duelCount) : ([6, 10, 14].includes(Number(fallback.duelCount)) ? Number(fallback.duelCount) : 10),
      scope: ['all', 'element', 'compound'].includes(cfg && cfg.scope) ? cfg.scope : (['all', 'element', 'compound'].includes(fallback.scope) ? fallback.scope : 'all'),
      time
    };
  }

  /* --- minimalny klient MQTT 3.1.1 przez WebSocket (QoS 0) --- */
  const onlineEncoder = new TextEncoder();
  const onlineDecoder = new TextDecoder();
  function onlineBytes(str) { return onlineEncoder.encode(String(str)); }
  function onlineText(bytes) { return onlineDecoder.decode(bytes); }
  function onlineConcat(a, b) {
    const out = new Uint8Array(a.length + b.length);
    out.set(a, 0); out.set(b, a.length);
    return out;
  }
  function mqttVarLen(n) {
    const out = [];
    do {
      let d = n % 128;
      n = Math.floor(n / 128);
      if (n > 0) d |= 128;
      out.push(d);
    } while (n > 0);
    return out;
  }
  function mqttString(str) {
    const b = onlineBytes(str);
    const head = new Uint8Array([(b.length >> 8) & 255, b.length & 255]);
    return onlineConcat(head, b);
  }
  function mqttPacket(header, body) {
    const fixed = new Uint8Array([header].concat(mqttVarLen(body.length)));
    return onlineConcat(fixed, body);
  }
  function mqttConnectPacket(clientId) {
    const body = onlineConcat(
      onlineConcat(mqttString('MQTT'), new Uint8Array([4, 2, 0, 60])),
      mqttString(clientId)
    );
    return mqttPacket(0x10, body);
  }
  function mqttSubscribePacket(topic, packetId = 1) {
    const body = onlineConcat(
      new Uint8Array([(packetId >> 8) & 255, packetId & 255]),
      onlineConcat(mqttString(topic), new Uint8Array([0]))
    );
    return mqttPacket(0x82, body);
  }
  function mqttPublishPacket(topic, payload) {
    return mqttPacket(0x30, onlineConcat(mqttString(topic), onlineBytes(payload)));
  }
  function onlineExtractMqtt(buffer) {
    const packets = [];
    let offset = 0;
    while (offset < buffer.length) {
      const header = buffer[offset];
      let mult = 1, rem = 0, i = offset + 1, byte = 0, complete = true;
      do {
        if (i >= buffer.length) { complete = false; break; }
        byte = buffer[i++];
        rem += (byte & 127) * mult;
        mult *= 128;
        if (mult > 268435456) { complete = false; break; }
      } while (byte & 128);
      if (!complete || i + rem > buffer.length) break;
      packets.push({ type: header & 0xF0, flags: header & 0x0F, body: buffer.slice(i, i + rem) });
      offset = i + rem;
    }
    return { packets, rest: buffer.slice(offset) };
  }
  function onlinePublishInfo(pkt) {
    const b = pkt.body;
    if (b.length < 2) return null;
    const topicLen = (b[0] << 8) | b[1];
    if (b.length < 2 + topicLen) return null;
    let p = 2 + topicLen;
    if (pkt.flags & 0x06) p += 2;
    if (p >= b.length) return { topic: onlineText(b.slice(2, 2 + topicLen)), payload: '' };
    return { topic: onlineText(b.slice(2, 2 + topicLen)), payload: onlineText(b.slice(p)) };
  }

  function openOnlineMatchmaking(opts = {}) {
    if (online) teardownOnline(true);
    const config = sanitizeDuelConfig(opts.config);
    const name = safeOnlineName(opts.name || playerNick(), 'Gracz');
    const prevFocus = document.activeElement;
    setup = null;
    onlineLobbyOpen = true;
    const s = {
      role: 'search', code: '', topic: '', clientId: onlineId(), seq: 0, subId: 0, topics: new Set(),
      self: { id: null, name }, host: null, guest: null, opponent: null, config,
      phase: 'search', finished: false, matched: false, searching: true,
      uiStatus: 'connecting', uiError: '',
      peers: new Map(),
      bc: null, ws: null, connected: false, intentional: false,
      buffer: new Uint8Array(0), seen: new Set(),
      connectTimer: null, pingTimer: null, presenceTimer: null, joinTimer: null, joinTimeoutTimer: null,
      reconnectTimer: null
    };
    s.self.id = s.clientId;
    online = s;
    closeModal(false);
    lastFocused = prevFocus;
    renderOnlineLobbyModal();
    onlineStartTransport(s);
    return s;
  }

  function teardownOnline(sendLeave = true) {
    const s = online;
    online = null;
    onlineLobbyOpen = false;
    if (!s) return;
    s.intentional = true;
    stopLobbyTimers(s);
    stopOnlinePing(s);
    if (s.connectTimer) { clearTimeout(s.connectTimer); s.connectTimer = null; }
    if (s.reconnectTimer) { clearTimeout(s.reconnectTimer); s.reconnectTimer = null; }
    if (sendLeave && s.code && s.topic) {
      const msg = { id: s.clientId + ':' + (++s.seq), from: s.clientId, name: s.self.name, room: s.code, t: 'leave', actor: s.role };
      if (s.bc) { try { s.bc.postMessage(msg); } catch (err) { /* ignore */ } }
      if (s.connected && s.ws && s.ws.readyState === 1) {
        try { s.ws.send(mqttPublishPacket(s.topic, JSON.stringify(msg))); } catch (err) { /* ignore */ }
      }
    }
    if (s.bc) { try { s.bc.onmessage = null; s.bc.close(); } catch (err) { /* ignore */ } s.bc = null; }
    const ws = s.ws;
    s.ws = null;
    if (ws) {
      try { ws.onopen = null; ws.onmessage = null; ws.onerror = null; ws.onclose = null; } catch (err) { /* ignore */ }
      if (sendLeave && ws.readyState === 1) {
        window.setTimeout(() => {
          try { ws.send(new Uint8Array([0xE0, 0x00])); } catch (err) { /* ignore */ }
          try { ws.close(); } catch (err) { /* ignore */ }
        }, 120);
      } else {
        try { ws.close(); } catch (err) { /* ignore */ }
      }
    }
  }

  function stopOnlinePing(s) {
    if (s && s.pingTimer) { clearInterval(s.pingTimer); s.pingTimer = null; }
  }
  function stopLobbyTimers(s) {
    if (!s) return;
    if (s.presenceTimer) { clearInterval(s.presenceTimer); s.presenceTimer = null; }
    if (s.joinTimer) { clearInterval(s.joinTimer); s.joinTimer = null; }
    if (s.joinTimeoutTimer) { clearTimeout(s.joinTimeoutTimer); s.joinTimeoutTimer = null; }
  }
  function onlineAttachRoomChannel(s) {
    if (s.bc) { try { s.bc.onmessage = null; s.bc.close(); } catch (err) { /* ignore */ } s.bc = null; }
    if (!s.code || typeof BroadcastChannel === 'undefined') return;
    try {
      s.bc = new BroadcastChannel('chemiomistrz-room-' + s.code);
      s.bc.onmessage = ev => { if (ev && ev.data) onlineHandleRaw(s, ev.data); };
    } catch (err) { s.bc = null; }
  }
  function onlineStartTransport(s) {
    onlineAttachRoomChannel(s);
    onlineConnectBroker(s, 0);
  }
  function onlineAbortSocket(ws) {
    if (!ws) return;
    try { ws.onopen = null; ws.onmessage = null; ws.onerror = null; ws.onclose = null; } catch (err) { /* ignore */ }
    try { ws.close(); } catch (err) { /* ignore */ }
  }
  function onlineSubscribeTopic(s, topic) {
    if (!s || !topic || s.topics.has(topic)) return;
    if (!s.connected || !s.ws || s.ws.readyState !== 1) return;
    s.topics.add(topic);
    s.subId = (s.subId || 0) + 1;
    try { s.ws.send(mqttSubscribePacket(topic, s.subId)); }
    catch (err) { s.topics.delete(topic); }
  }
  function onlineConnectBroker(s, idx) {
    if (online !== s || s.intentional || s.connected) return;
    if (idx >= ONLINE_BROKERS.length) {
      if (s.phase === 'search' || s.phase === 'lobby') {
        s.uiStatus = 'error';
        s.uiError = 'Nie udało się połączyć z serwerem gry online. Sprawdź połączenie z internetem i spróbuj ponownie.';
        if (onlineLobbyOpen) renderOnlineLobbyModal();
      } else if (s.uiError !== 'disconnected') {
        s.uiError = 'disconnected';
        showToast({ title: 'Pojedynek online', name: 'Utracono połączenie z serwerem', desc: 'Sprawdź internet — spróbujemy połączyć się ponownie.', icon: 'wifi', duration: 3200 });
      }
      return;
    }
    let ws;
    try { ws = new WebSocket(ONLINE_BROKERS[idx], 'mqtt'); }
    catch (err) { onlineConnectBroker(s, idx + 1); return; }
    ws.binaryType = 'arraybuffer';
    s.ws = ws;
    s.buffer = new Uint8Array(0);
    if (s.connectTimer) { clearTimeout(s.connectTimer); s.connectTimer = null; }
    s.connectTimer = window.setTimeout(() => {
      if (online === s && s.ws === ws && !s.connected) {
        s.ws = null;
        onlineAbortSocket(ws);
        onlineConnectBroker(s, idx + 1);
      }
    }, 5500);
    ws.onopen = () => {
      if (online !== s || s.ws !== ws || s.intentional) return;
      try { ws.send(mqttConnectPacket(s.clientId)); } catch (err) { /* ignore */ }
    };
    ws.onmessage = ev => {
      if (online !== s || s.ws !== ws) return;
      let data = null;
      if (ev.data instanceof ArrayBuffer) data = new Uint8Array(ev.data);
      else if (ArrayBuffer.isView(ev.data)) data = new Uint8Array(ev.data.buffer, ev.data.byteOffset, ev.data.byteLength);
      else if (typeof ev.data === 'string') data = onlineBytes(ev.data);
      if (!data) return;
      s.buffer = onlineConcat(s.buffer, data);
      const parsed = onlineExtractMqtt(s.buffer);
      s.buffer = parsed.rest;
      parsed.packets.forEach(pkt => onlineHandleMqttPacket(s, ws, pkt));
    };
    ws.onerror = () => { /* onclose handles failover */ };
    ws.onclose = () => {
      if (online !== s || s.ws !== ws || s.intentional) return;
      s.ws = null;
      if (s.connectTimer) { clearTimeout(s.connectTimer); s.connectTimer = null; }
      stopOnlinePing(s);
      const wasConnected = s.connected;
      s.connected = false;
      s.topics = new Set();
      if (!wasConnected) {
        onlineConnectBroker(s, idx + 1);
        return;
      }
      if (s.phase === 'search' || s.phase === 'lobby') {
        s.uiStatus = 'connecting';
        if (onlineLobbyOpen) renderOnlineLobbyModal();
      } else if (s.uiError !== 'disconnected') {
        s.uiError = 'disconnected';
        showToast({ title: 'Pojedynek online', name: 'Utracono połączenie z serwerem', desc: 'Próbujemy połączyć ponownie…', icon: 'wifi', duration: 2800 });
      }
      if (s.reconnectTimer) clearTimeout(s.reconnectTimer);
      s.reconnectTimer = window.setTimeout(() => {
        if (online === s && !s.intentional && !s.connected) onlineConnectBroker(s, (idx + 1) % ONLINE_BROKERS.length);
      }, 900);
    };
  }
  function onlineStartPing(s, ws) {
    stopOnlinePing(s);
    s.pingTimer = window.setInterval(() => {
      if (online !== s || s.intentional || s.ws !== ws) return;
      if (ws.readyState === 1) {
        try { ws.send(new Uint8Array([0xC0, 0x00])); } catch (err) { /* ignore */ }
      }
    }, 20000);
  }
  function onlineHandleMqttPacket(s, ws, pkt) {
    if (online !== s || s.ws !== ws || s.intentional) return;
    if (pkt.type === 0x20) {
      const ok = pkt.body.length >= 2 && pkt.body[1] === 0;
      if (!ok) { s.ws = null; onlineAbortSocket(ws); onlineConnectBroker(s, 1); return; }
      if (s.connectTimer) { clearTimeout(s.connectTimer); s.connectTimer = null; }
      s.connected = true;
      s.uiError = '';
      s.topics = new Set();
      onlineSubscribeTopic(s, ONLINE_QUEUE_TOPIC);
      if (s.code && s.topic) onlineSubscribeTopic(s, s.topic);
      onlineStartPing(s, ws);
      onlineOnConnected(s);
      return;
    }
    if (pkt.type === 0x30) {
      const info = onlinePublishInfo(pkt);
      if (!info) return;
      let msg = null;
      try { msg = JSON.parse(info.payload); } catch (err) { return; }
      if (!msg || typeof msg !== 'object') return;
      if (info.topic === ONLINE_QUEUE_TOPIC) onlineHandleQueueMsg(s, msg);
      else if (s.topic && info.topic === s.topic) onlineHandleRaw(s, msg);
    }
  }
  function onlineOnConnected(s) {
    if (online !== s || s.intentional) return;
    if (s.phase === 'search') {
      s.uiStatus = 'searching';
      s.uiError = '';
      if (onlineLobbyOpen) renderOnlineLobbyModal();
      startSeekCycle(s);
      return;
    }
    if (s.phase === 'lobby') {
      if (s.role === 'host') {
        if (s.guest && s.matched) {
          s.uiStatus = 'joined';
          if (onlineLobbyOpen) renderOnlineLobbyModal();
          startHostPresence(s);
        } else {
          s.matched = false;
          s.uiStatus = 'searching';
          if (onlineLobbyOpen) renderOnlineLobbyModal();
          startSeekCycle(s);
        }
      } else if (!s.matched) {
        s.uiStatus = 'joining';
        s.uiError = '';
        if (onlineLobbyOpen) renderOnlineLobbyModal();
        startGuestJoinCycle(s);
      } else {
        s.uiStatus = 'joined';
        onlinePublish(s, { t: 'joined', guestId: s.clientId });
        if (onlineLobbyOpen) renderOnlineLobbyModal();
      }
      return;
    }
    if (s.phase === 'game' && game && game.online && game.current) {
      if (s.role === 'host') {
        if (game.qState && game.qState.resolved) onlineHostBroadcastResolve();
        else {
          onlinePublish(s, {
            t: 'question', qIndex: game.index, question: serializeDuelQuestion(game.current), total: game.total,
            config: s.config, host: s.self, guest: s.guest, time: game.duelTime, resync: true
          });
        }
      }
    }
  }
  function onlinePublishTo(s, topic, payload, viaChannel = false) {
    if (!s || !topic) return null;
    const msg = Object.assign({ id: s.clientId + ':' + (++s.seq), from: s.clientId, name: s.self ? s.self.name : '' }, payload);
    if (viaChannel && s.bc) { try { s.bc.postMessage(msg); } catch (err) { /* ignore */ } }
    try {
      if (s.connected && s.ws && s.ws.readyState === 1) {
        s.ws.send(mqttPublishPacket(topic, JSON.stringify(msg)));
      }
    } catch (err) { /* ignore */ }
    return msg;
  }
  function onlinePublish(s, payload) {
    if (!s || !s.topic) return null;
    return onlinePublishTo(s, s.topic, Object.assign({ room: s.code }, payload), true);
  }

  /* --- dopasowanie graczy (kolejka online) --- */
  function onlinePeerList(s) {
    const now = Date.now();
    const out = [];
    s.peers.forEach((p, id) => {
      if (now - p.seen > ONLINE_PEER_TTL) s.peers.delete(id);
      else if (id !== s.clientId) out.push(p);
    });
    return out;
  }
  function onlineBecomeHost(s) {
    if (!s || s.phase !== 'search') return false;
    if (s.role === 'host' && s.code) return true;
    s.role = 'host';
    s.code = makeRoomCode();
    s.topic = ONLINE_TOPIC_PREFIX + s.code;
    s.host = s.self;
    s.guest = null;
    s.matched = false;
    onlineAttachRoomChannel(s);
    onlineSubscribeTopic(s, s.topic);
    return true;
  }
  function onlineBecomeGuest(s, offer) {
    if (!s || s.phase !== 'search' || s.role !== 'search') return false;
    const code = normalizeRoomCode(offer && offer.code);
    if (code.length !== 5) return false;
    const hostInfo = offer && offer.host && typeof offer.host === 'object' ? offer.host : { id: offer && offer.from, name: offer && offer.name };
    if (!hostInfo || !hostInfo.id || hostInfo.id === s.clientId) return false;
    s.role = 'guest';
    s.code = code;
    s.topic = ONLINE_TOPIC_PREFIX + code;
    s.host = { id: String(hostInfo.id), name: safeOnlineName(hostInfo.name, 'Gracz') };
    s.opponent = s.host;
    s.guest = s.self;
    s.config = sanitizeDuelConfig(offer.config, s.config);
    s.matched = false;
    s.phase = 'lobby';
    s.searching = false;
    s.uiStatus = 'joining';
    s.uiError = '';
    stopLobbyTimers(s);
    onlineAttachRoomChannel(s);
    onlineSubscribeTopic(s, s.topic);
    if (onlineLobbyOpen) renderOnlineLobbyModal();
    startGuestJoinCycle(s);
    return true;
  }
  function onlineSendMatchOffer(s, peer) {
    if (!s || s.role !== 'host' || !s.code || !peer || !peer.id) return;
    onlinePublishTo(s, ONLINE_QUEUE_TOPIC, {
      t: 'offer', to: peer.id, code: s.code,
      host: { id: s.clientId, name: s.self.name }, config: s.config, ts: Date.now()
    });
  }
  function startSeekCycle(s) {
    stopLobbyTimers(s);
    if (!s || s.intentional || s.phase !== 'search') return;
    const send = () => {
      if (online !== s || s.intentional || s.phase !== 'search') return;
      const hosting = s.role === 'host' && s.code ? { code: s.code } : null;
      onlinePublishTo(s, ONLINE_QUEUE_TOPIC, {
        t: 'seek', player: { id: s.clientId, name: s.self.name }, config: s.config, hosting, ts: Date.now()
      });
      if (hosting) onlinePeerList(s).forEach(p => onlineSendMatchOffer(s, p));
    };
    send();
    s.presenceTimer = window.setInterval(send, ONLINE_SEEK_INTERVAL);
  }
  function onlineHandleQueueMsg(s, msg) {
    if (!msg || typeof msg !== 'object' || !msg.t || online !== s) return;
    if (msg.from === s.clientId) return;
    if (msg.id) {
      if (s.seen.has(msg.id)) return;
      s.seen.add(msg.id);
      if (s.seen.size > 600) { const first = s.seen.values().next().value; s.seen.delete(first); }
    }
    if (msg.t === 'seek') {
      const p = msg.player && typeof msg.player === 'object' ? msg.player : null;
      if (!p || !p.id || p.id === s.clientId) return;
      const peer = { id: String(p.id), name: safeOnlineName(p.name, 'Gracz'), seen: Date.now() };
      s.peers.set(peer.id, peer);
      if (s.phase !== 'search') return;
      if (msg.hosting && normalizeRoomCode(msg.hosting.code).length === 5) {
        if (s.role === 'search') {
          onlineBecomeGuest(s, { code: msg.hosting.code, host: { id: peer.id, name: peer.name }, config: msg.config });
        }
        return;
      }
      if (s.role === 'search') {
        if (s.clientId < peer.id && onlineBecomeHost(s)) onlineSendMatchOffer(s, peer);
      } else if (s.role === 'host' && s.code) {
        onlineSendMatchOffer(s, peer);
      }
      return;
    }
    if (msg.t === 'offer') {
      if (s.phase !== 'search' || s.role !== 'search') return;
      if (msg.to !== s.clientId) return;
      onlineBecomeGuest(s, msg);
    }
  }
  function startHostPresence(s) {
    stopLobbyTimers(s);
    if (s.phase !== 'lobby' || s.role !== 'host') return;
    const send = () => {
      if (online !== s || s.intentional || s.phase !== 'lobby' || s.role !== 'host') return;
      if (s.guest && s.matched && !s.guestConfirmed && s.matchedAt && Date.now() - s.matchedAt > 7000) {
        onlineReturnToSearch(s, 'Nie udało się połączyć z tamtym graczem. Szukamy dalej…');
        return;
      }
      onlinePublish(s, { t: 'room', host: s.self, guest: s.guest, config: s.config });
    };
    send();
    s.presenceTimer = window.setInterval(send, ONLINE_SEEK_INTERVAL);
  }
  function startGuestJoinCycle(s) {
    stopLobbyTimers(s);
    if (!s || s.intentional || s.phase !== 'lobby' || s.role !== 'guest' || s.matched) return;
    const send = () => {
      if (online !== s || s.intentional || s.phase !== 'lobby' || s.role !== 'guest' || s.matched) return;
      onlinePublish(s, { t: 'join', guest: s.self });
    };
    if (s.connected) send();
    s.joinTimer = window.setInterval(send, 1000);
    s.joinTimeoutTimer = window.setTimeout(() => {
      if (online !== s || s.intentional || s.phase !== 'lobby' || s.role !== 'guest' || s.matched) return;
      onlineReturnToSearch(s, 'Tamten gracz właśnie znalazł innego przeciwnika. Szukamy dalej…');
    }, 4200);
  }
  function onlineReturnToSearch(s, notice) {
    if (!s || online !== s || s.intentional) return;
    stopLobbyTimers(s);
    s.phase = 'search';
    s.matched = false;
    s.searching = true;
    s.uiError = '';
    s.peers = new Map();
    if (s.role === 'guest') {
      s.role = 'search';
      s.code = '';
      s.topic = '';
      s.host = null;
      s.guest = null;
      s.opponent = null;
      onlineAttachRoomChannel(s);
    } else {
      s.role = 'host';
      s.host = s.self;
      s.guest = null;
    }
    s.uiStatus = s.connected ? 'searching' : 'connecting';
    if (s.connected) startSeekCycle(s);
    if (onlineLobbyOpen) renderOnlineLobbyModal();
    if (notice) showToast({ title: 'Pojedynek online', name: notice, icon: 'wifi', duration: 3000 });
  }
  function onlineRetry() {
    if (!online) return;
    const s = online;
    playSound('click');
    s.uiError = '';
    if (s.connected) {
      if (s.phase === 'search') {
        s.uiStatus = 'searching';
        if (onlineLobbyOpen) renderOnlineLobbyModal();
        startSeekCycle(s);
        return;
      }
      if (s.phase === 'lobby') {
        if (s.role === 'host') {
          if (s.guest && s.matched) { s.uiStatus = 'joined'; startHostPresence(s); }
          else { s.matched = false; s.uiStatus = 'searching'; startSeekCycle(s); }
        } else if (!s.matched) {
          s.uiStatus = 'joining';
          startGuestJoinCycle(s);
        }
        if (onlineLobbyOpen) renderOnlineLobbyModal();
        return;
      }
    }
    const ws = s.ws;
    s.ws = null;
    onlineAbortSocket(ws);
    if (s.connectTimer) { clearTimeout(s.connectTimer); s.connectTimer = null; }
    if (s.reconnectTimer) { clearTimeout(s.reconnectTimer); s.reconnectTimer = null; }
    s.connected = false; s.intentional = false; s.uiStatus = 'connecting'; s.uiError = '';
    s.buffer = new Uint8Array(0); s.topics = new Set();
    if (s.phase === 'search' || s.phase === 'lobby') renderOnlineLobbyModal();
    onlineConnectBroker(s, 0);
  }

  /* --- interfejs dopasowania --- */
  function lobbyConfigSummary(config) {
    const n = config.duelCount;
    const scopeText = config.scope === 'element' ? 'tylko pierwiastki' : config.scope === 'compound' ? 'tylko wzory i skróty' : 'pierwiastki i wzory';
    return `<b>${n} ${plural(n, 'pytanie', 'pytania', 'pytań')}</b> · ${config.time || 10} s na pytanie · ${scopeText}`;
  }
  function matchPlayerRow(player, label, extraClass = '') {
    const name = player && player.name ? player.name : 'Gracz';
    return `<div class="match-player glass">
      <span class="lobby-avatar${extraClass ? ' ' + extraClass : ''}">${esc(onlineInitial(name))}</span>
      <div class="lobby-guest-info"><small>${esc(label)}</small><b>${esc(name)}</b></div>
      <span class="lobby-badge ok">${ic('check')} Online</span>
    </div>`;
  }
  function renderOnlineLobbyModal() {
    if (!online) return;
    const s = online;
    const root = $('#modal-root');
    if (!root) return;
    const matchedHost = s.phase === 'lobby' && s.role === 'host' && s.matched && s.guest;
    const matchedGuest = s.phase === 'lobby' && s.role === 'guest' && s.matched && s.host;
    const joiningGuest = s.phase === 'lobby' && s.role === 'guest' && !s.matched;
    const failed = s.uiStatus === 'error';
    let eyebrow = 'Pojedynek online';
    let heading = 'Szukanie przeciwnika';
    let subtitle = 'Dobieramy Cię z graczem, który teraz też szuka rundy.';
    let content = '';

    if (matchedHost) {
      eyebrow = 'Przeciwnik znaleziony';
      heading = 'Masz przeciwnika!';
      subtitle = 'Oba urządzenia są połączone. Możesz zaczynać pojedynek.';
      content = `<div class="match-pair">
          ${matchPlayerRow(s.self, 'Ty')}
          <span class="match-vs">VS</span>
          ${matchPlayerRow(s.guest, 'Przeciwnik')}
        </div>
        <div class="lobby-summary">${ic('list')} <span>${lobbyConfigSummary(s.config)}</span></div>
        <button class="btn btn-primary btn-lg lobby-start" type="button" data-online-start>${ic('play')} Rozpocznij pojedynek</button>
        <p class="lobby-note">${ic('wifi')} Pytania, czas i wyniki zsynchronizują się automatycznie na obu urządzeniach.</p>`;
    } else if (matchedGuest) {
      eyebrow = 'Przeciwnik znaleziony';
      heading = 'Połączono z przeciwnikiem!';
      subtitle = 'Poczekaj chwilę — gospodarz zaraz rozpocznie pojedynek.';
      content = `<div class="match-pair">
          ${matchPlayerRow(s.self, 'Ty')}
          <span class="match-vs">VS</span>
          ${matchPlayerRow(s.host, 'Przeciwnik')}
        </div>
        <div class="lobby-summary">${ic('list')} <span>${lobbyConfigSummary(s.config)}</span></div>
        <div class="lobby-wait">
          <span class="lobby-spinner" aria-hidden="true"></span>
          <div><b>Czekamy na start od gospodarza…</b><small>Pytania pojawią się tutaj automatycznie.</small></div>
        </div>`;
    } else if (failed) {
      heading = 'Brak połączenia';
      subtitle = 'Nie udało się uruchomić gry online.';
      content = `<div class="lobby-error" role="alert">${ic('info')}<div><b>Serwer jest chwilowo niedostępny</b><p>${esc(s.uiError || 'Sprawdź połączenie z internetem i spróbuj ponownie.')}</p></div></div>
        <div class="lobby-error-actions">
          <button class="btn btn-primary" type="button" data-online-retry>${ic('refresh')} Spróbuj ponownie</button>
          <button class="btn btn-ghost" type="button" data-online-cancel>${ic('arrow-left')} Wróć</button>
        </div>`;
    } else if (joiningGuest) {
      eyebrow = 'Przeciwnik znaleziony';
      heading = 'Łączymy z przeciwnikiem…';
      subtitle = s.host ? `Znaleźliśmy gracza ${s.host.name}. Za chwilę zaczniecie pojedynek.` : 'Za chwilę zaczniecie pojedynek.';
      content = `<div class="match-pair">
          ${matchPlayerRow(s.self, 'Ty')}
          <span class="match-vs">VS</span>
          ${matchPlayerRow(s.host || { name: 'Gracz' }, 'Przeciwnik')}
        </div>
        <div class="lobby-summary">${ic('list')} <span>${lobbyConfigSummary(s.config)}</span></div>
        <div class="lobby-wait">
          <span class="lobby-spinner" aria-hidden="true"></span>
          <div><b>${s.uiStatus === 'connecting' ? 'Łączenie z serwerem gry…' : 'Dobieranie Was w pokój pojedynku…'}</b><small>To zwykle zajmuje tylko chwilę.</small></div>
        </div>`;
    } else {
      const connecting = s.uiStatus === 'connecting';
      content = `<div class="match-pair single">
          ${matchPlayerRow(s.self, 'Ty')}
        </div>
        <div class="lobby-wait match-search-wait">
          <span class="lobby-spinner" aria-hidden="true"></span>
          <div><b>${connecting ? 'Łączenie z serwerem gry…' : 'Szukamy kogoś online…'}</b>
          <small>${connecting ? 'Za chwilę zaczniemy szukać przeciwnika.' : 'Gdy tylko ktoś dołączy do kolejki, od razu Was połączymy.'}</small></div>
        </div>
        <div class="lobby-summary">${ic('list')} <span>${lobbyConfigSummary(s.config)}</span></div>
        <div class="match-tips">
          <span>${ic('wifi')} Gra z kimś, kto jest teraz online</span>
          <span>${ic('users')} Bez kodów i zapraszania</span>
        </div>
        <div class="lobby-error-actions">
          <button class="btn btn-ghost" type="button" data-online-cancel>${ic('close')} Anuluj szukanie</button>
        </div>`;
    }
    root.innerHTML = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal online-lobby-modal" role="dialog" aria-modal="true" aria-labelledby="online-lobby-title">
        <button class="icon-btn modal-close" type="button" data-online-cancel aria-label="Anuluj szukanie">${ic('close')}</button>
        <div class="setup-head">
          <span class="mode-ico" style="--mc:#f43f5e">${ic('wifi')}</span>
          <div><span class="eyebrow plain">${esc(eyebrow)}</span><h2 id="online-lobby-title">${esc(heading)}</h2><p>${esc(subtitle)}</p></div>
        </div>
        ${content}
      </div>
    </div>`;
    document.body.classList.add('modal-open');
  }
  function cancelOnlineMatchmaking() {
    if (!online) return;
    const inLobby = online.phase !== 'game';
    setup = null;
    onlineLobbyOpen = false;
    teardownOnline(true);
    closeModal(false);
    if (inLobby) {
      showView('modes', { keepScroll: true });
      openSetup('duel', { duelDevice: 'online' });
    }
  }
  function onlineHandleRaw(s, msg) {
    if (!msg || typeof msg !== 'object' || !msg.t || online !== s) return;
    if (msg.from === s.clientId) return;
    if (msg.room && msg.room !== s.code) return;
    if (msg.id) {
      if (s.seen.has(msg.id)) return;
      s.seen.add(msg.id);
      if (s.seen.size > 600) { const first = s.seen.values().next().value; s.seen.delete(first); }
    }
    switch (msg.t) {
      case 'join': onlineHandleJoin(s, msg); break;
      case 'joined': onlineHandleJoinedAck(s, msg); break;
      case 'room': onlineHandleRoom(s, msg); break;
      case 'leave': onlineHandleLeave(s, msg); break;
      case 'question': onlineHandleQuestionMsg(s, msg); break;
      case 'answer': onlineHandleAnswerMsg(s, msg); break;
      case 'resolve': onlineHandleResolveMsg(s, msg); break;
      case 'ready': onlineHandleReadyMsg(s, msg); break;
      case 'finish': onlineHandleFinishMsg(s, msg); break;
      default: break;
    }
  }
  function onlineHandleJoin(s, msg) {
    if (s.role !== 'host' || !s.code) return;
    if (s.phase !== 'search' && s.phase !== 'lobby') return;
    const gid = (msg.guest && msg.guest.id) || msg.from;
    const gname = safeOnlineName((msg.guest && msg.guest.name) || msg.name, 'Gracz 2');
    if (!gid || gid === s.clientId) return;
    if (s.guest && s.guest.id !== gid) return;
    if (s.phase === 'lobby' && s.matched) {
      if (s.guest && s.guest.id === gid) onlinePublish(s, { t: 'room', host: s.self, guest: s.guest, config: s.config });
      return;
    }
    const changed = !s.guest || s.guest.id !== gid || s.guest.name !== gname;
    if (changed) s.guestConfirmed = false;
    s.guest = { id: gid, name: gname };
    s.phase = 'lobby';
    s.matched = true;
    s.matchedAt = Date.now();
    s.searching = false;
    s.uiStatus = 'joined';
    s.uiError = '';
    stopLobbyTimers(s);
    onlinePublish(s, { t: 'room', host: s.self, guest: s.guest, config: s.config });
    if (onlineLobbyOpen) renderOnlineLobbyModal();
    if (changed) {
      playSound('ach');
      showToast({ title: 'Przeciwnik znaleziony!', name: `${gname} dołączył do pojedynku`, desc: 'Kliknij „Rozpocznij pojedynek”, gdy będziesz gotowy.', icon: 'users', duration: 3000 });
    }
  }
  function onlineHandleJoinedAck(s, msg) {
    if (s.role !== 'host' || s.phase !== 'lobby') return;
    if (s.guest && msg.from === s.guest.id) s.guestConfirmed = true;
  }
  function onlineHandleRoom(s, msg) {
    if (s.role !== 'guest' || s.phase !== 'lobby') return;
    if (msg.guest && msg.guest.id && msg.guest.id !== s.clientId) return;
    if (!msg.host) return;
    const wasMatched = s.matched;
    s.host = { id: msg.host.id || msg.from, name: safeOnlineName(msg.host.name || msg.name, 'Gracz') };
    s.opponent = s.host;
    s.config = sanitizeDuelConfig(msg.config, s.config);
    s.matched = true;
    s.uiStatus = 'joined';
    s.uiError = '';
    stopLobbyTimers(s);
    onlinePublish(s, { t: 'joined', guestId: s.clientId });
    if (onlineLobbyOpen) renderOnlineLobbyModal();
    if (!wasMatched) {
      playSound('ach');
      showToast({ title: 'Przeciwnik znaleziony!', name: `Połączono z ${s.host.name}`, desc: 'Poczekaj na start od gospodarza.', icon: 'users', duration: 3000 });
    }
  }
  function onlineHandleLeave(s, msg) {
    if (s.phase === 'search' || s.phase === 'lobby') {
      if (s.role === 'host' && s.code) {
        if (s.guest && msg.from === s.guest.id) {
          const leftName = s.guest.name;
          s.guest = null;
          s.guestConfirmed = false;
          s.matchedAt = 0;
          if (s.phase === 'lobby' && s.matched) {
            onlineReturnToSearch(s, `${leftName} opuścił pojedynek. Szukamy nowego przeciwnika…`);
          } else if (onlineLobbyOpen) {
            renderOnlineLobbyModal();
          }
        }
      } else if (s.role === 'guest' && s.phase === 'lobby' && ((s.host && msg.from === s.host.id) || (s.opponent && msg.from === s.opponent.id))) {
        onlineReturnToSearch(s, 'Przeciwnik opuścił pojedynek. Szukamy nowego gracza…');
      }
      return;
    }
    if ((s.phase === 'game' || s.phase === 'done') && !s.finished) {
      if (s.role === 'host' && s.guest && msg.from === s.guest.id) onlinePeerQuit(s);
      else if (s.role === 'guest' && s.host && msg.from === s.host.id) onlinePeerQuit(s);
    }
  }
  function onlinePeerQuit(s) {
    const title = s.role === 'host' ? 'Rywal opuścił pojedynek' : 'Gospodarz opuścił pojedynek';
    const desc = s.role === 'host' ? 'Pojedynek został przerwany.' : 'Pojedynek został przerwany — możesz od razu poszukać nowego przeciwnika.';
    teardownOnline(false);
    if (game) clearAllGameTimers();
    game = null;
    showView('modes');
    showToast({ title: 'Pojedynek przerwany', name: title, desc, icon: 'users', duration: 4500 });
  }

  /* --- przejście z lobby do gry --- */
  function onlineHostStart() {
    const s = online;
    if (!s || s.role !== 'host' || s.phase !== 'lobby' || !s.guest) return;
    playSound('click');
    s.phase = 'game';
    s.finished = false;
    onlineLobbyOpen = false;
    stopLobbyTimers(s);
    const cfg = {
      style: 'challenge', presetId: 'all', pairsCount: 8,
      scope: s.config.scope, duelCount: s.config.duelCount,
      online: { role: 'host', code: s.code, hostName: s.self.name, guestName: s.guest.name }
    };
    closeModal(false);
    launchMode('duel', cfg);
  }
  function startOnlineDuelRound(g) {
    g.style = 'challenge';
    g.total = g.duelCount;
    g.index = 0;
    const names = [g.online.hostName || 'Gracz 1', g.online.guestName || 'Gracz 2'];
    g.players = [blankDuelPlayer(names[0]), blankDuelPlayer(names[1])];
    Object.assign(g.online, {
      qLoaded: false, qid: '', myReady: false, oppReady: false, oppAnswered: false,
      myChoice: null, myElapsed: 0, logged: false, guestXp: 0
    });
    updateGameHeader();
    if (g.online.role === 'host') {
      onlineHostLoadQuestion(0);
    } else {
      renderOnlineWaitingStart();
      renderHud();
    }
  }
  function renderOnlineWaitingStart() {
    const body = $('#game-body');
    if (!body) return;
    body.innerHTML = `<div class="online-wait-start glass">
      <span class="lobby-spinner" aria-hidden="true"></span>
      <div><b>Gospodarz zaraz rozpocznie pojedynek…</b><small>Pytania pojawią się tutaj automatycznie.</small></div>
    </div>`;
  }
  function serializeDuelQuestion(q) {
    return {
      kind: q.kind || 'choice', qtype: q.qtype || '', topic: q.topic || '',
      kicker: q.kicker || 'Pytanie', kickerIcon: q.kickerIcon || 'spark',
      promptHtml: q.promptHtml || '', promptText: q.promptText || '', bylineHtml: q.bylineHtml || '',
      options: (q.options || []).map(opt => ({ html: opt.html })),
      correctIndex: Number(q.correctIndex) || 0,
      explainHtml: q.explainHtml || '', correctHtml: q.correctHtml || '', correctPlain: q.correctPlain || '',
      shortQ: q.shortQ || '', mono: !!q.mono,
      target: q.topic === 'element' && q.target ? { z: q.target.z }
        : q.topic === 'compound' && q.target ? { f: q.target.f } : null
    };
  }
  function serializeDuelPlayers() {
    return game.players.map(p => ({
      name: p.name, score: p.score, correct: p.correct, wrong: p.wrong, timeouts: p.timeouts,
      played: p.played, combo: p.combo, maxCombo: p.maxCombo, xp: p.xp,
      answered: !!p.answered, choice: p.choice == null ? null : p.choice,
      lastCorrect: !!p.lastCorrect, lastDelta: p.lastDelta, timedOut: !!p.timedOut
    }));
  }
  function applySerializedPlayers(list) {
    if (!game || !Array.isArray(list) || list.length < 2) return;
    game.players = list.slice(0, 2).map((p, idx) => ({
      name: safeOnlineName(p.name, idx === 0 ? 'Gracz 1' : 'Gracz 2'),
      score: Math.max(0, Number(p.score) || 0), correct: Math.max(0, Number(p.correct) || 0),
      wrong: Math.max(0, Number(p.wrong) || 0), timeouts: Math.max(0, Number(p.timeouts) || 0),
      played: Math.max(0, Number(p.played) || 0), combo: Math.max(0, Number(p.combo) || 0),
      maxCombo: Math.max(0, Number(p.maxCombo) || 0), xp: Math.max(0, Number(p.xp) || 0),
      answered: !!p.answered, choice: p.choice == null ? null : Number(p.choice),
      lastCorrect: !!p.lastCorrect, lastDelta: Math.max(0, Number(p.lastDelta) || 0),
      timedOut: !!p.timedOut
    }));
  }
  function onlineHostLoadQuestion(index) {
    if (!game || !game.online || game.online.role !== 'host' || game.finished) return;
    if (index >= game.total) { onlineHostFinish(); return; }
    game.index = index;
    const q = buildDuelQuestion(game.scope, game.recent);
    game.current = q;
    game.qState = { firstTry: true, resolved: false, wrongRecorded: false, attempts: 0 };
    game.players.forEach(p => { p.answered = false; p.choice = null; p.lastCorrect = false; p.lastDelta = 0; p.timedOut = false; });
    const o = game.online;
    Object.assign(o, {
      qLoaded: true, qid: `${o.code}:${index}`, myReady: false, oppReady: false, oppAnswered: false,
      myChoice: null, myElapsed: 0, logged: false, guestXp: 0
    });
    game.questionStart = Date.now();
    game.timeLeft = game.duelTime;
    renderOnlineQuestion();
    renderHud();
    if (online && online.role === 'host') {
      onlinePublish(online, {
        t: 'question', qIndex: index, question: serializeDuelQuestion(q), total: game.total,
        config: online.config, host: online.self, guest: online.guest, time: game.duelTime
      });
    }
    startQuestionTimer();
  }
  function applyOnlineGuestQuestion(qData, qIndex) {
    if (!game || !game.online || game.online.role !== 'guest' || game.finished) return;
    if (!qData || typeof qData !== 'object' || !Array.isArray(qData.options)) return;
    const o = game.online;
    const idx = Number.isInteger(Number(qIndex)) ? Number(qIndex) : game.index;
    const qid = `${o.code}:${idx}`;
    if (o.qLoaded && o.qid === qid) return;
    if (idx < game.index) return;
    const q = {
      kind: qData.kind || 'choice', qtype: qData.qtype || '', topic: qData.topic || '',
      kicker: qData.kicker || 'Pytanie', kickerIcon: qData.kickerIcon || 'spark',
      promptHtml: qData.promptHtml || '', promptText: qData.promptText || '', bylineHtml: qData.bylineHtml || '',
      options: qData.options.map(opt => ({ html: opt && opt.html != null ? opt.html : '' })),
      correctIndex: Math.max(0, Math.min(qData.options.length - 1, Number(qData.correctIndex) || 0)),
      explainHtml: qData.explainHtml || '', correctHtml: qData.correctHtml || '', correctPlain: qData.correctPlain || '',
      shortQ: qData.shortQ || '', mono: !!qData.mono,
      target: qData.target && typeof qData.target === 'object' ? qData.target : null
    };
    game.index = idx;
    game.current = q;
    game.qState = { firstTry: true, resolved: false, wrongRecorded: false, attempts: 0 };
    game.players.forEach(p => { p.answered = false; p.choice = null; p.lastCorrect = false; p.lastDelta = 0; p.timedOut = false; });
    Object.assign(o, {
      qLoaded: true, qid, myReady: false, oppReady: false, oppAnswered: false,
      myChoice: null, myElapsed: 0, logged: false, guestXp: 0
    });
    game.questionStart = Date.now();
    game.timeLeft = game.duelTime;
    game.finished = false;
    renderOnlineQuestion();
    renderHud();
    startQuestionTimer();
  }
  function renderOnlineQuestion() {
    if (!game || !game.current || !game.online) return;
    const q = game.current;
    const o = game.online;
    const body = $('#game-body');
    if (!body) return;
    const [p1, p2] = game.players;
    const mySide = o.role === 'host' ? 0 : 1;
    const connected = !!(online && online.connected);
    body.innerHTML = `<div class="duel online-duel">
      <div class="duel-board online-board glass">
        <div class="duel-player p1">
          <span class="duel-avatar">${esc(onlineInitial(p1.name))}</span>
          <div class="duel-player-info"><small>${esc(p1.name)}${o.role === 'host' ? ' · Ty' : ''}</small><strong class="duel-score" id="online-score-0">${p1.score} pkt</strong><span class="duel-combo" id="online-combo-0">${p1.combo >= 2 ? `Seria ×${p1.combo}` : ''}</span></div>
        </div>
        <div class="duel-mid">
          <span class="duel-round">Pytanie <b>${game.index + 1}</b>/${game.total}</span>
          <div class="duel-timer-bar" aria-hidden="true"><span id="duel-timer-fill"></span></div>
          <span class="duel-clock"><b id="duel-timer-text">${Math.ceil(game.timeLeft)}</b> s</span>
          <span class="online-live${connected ? '' : ' off'}">${ic('wifi')} ${connected ? 'Online' : 'Łączenie…'} · pokój ${esc(o.code)}</span>
        </div>
        <div class="duel-player p2">
          <div class="duel-player-info"><small>${esc(p2.name)}${o.role === 'guest' ? ' · Ty' : ''}</small><strong class="duel-score" id="online-score-1">${p2.score} pkt</strong><span class="duel-combo" id="online-combo-1">${p2.combo >= 2 ? `Seria ×${p2.combo}` : ''}</span></div>
          <span class="duel-avatar">${esc(onlineInitial(p2.name))}</span>
        </div>
      </div>
      <div class="question-card glass duel-question">
        <div class="q-kicker">${ic(q.kickerIcon || 'spark')} ${esc(q.kicker || 'Pytanie')}</div>
        <div class="q-prompt">${q.promptHtml}</div>
        <div class="q-text">${esc(q.promptText || '')}</div>
        ${q.bylineHtml ? `<div class="q-byline">${q.bylineHtml}</div>` : ''}
      </div>
      <div class="online-answer-wrap">
        <section class="duel-side online-self ${mySide === 0 ? 'p1' : 'p2'}" data-online-side="${mySide}">
          <div class="duel-side-head">
            <span class="duel-side-name"><span class="duel-dot"></span>Twoja odpowiedź</span>
            <span class="duel-side-result" id="online-side-result"></span>
          </div>
          <div class="duel-options" id="online-options"></div>
          <div class="duel-key-hint">Klawisze 1–4 lub kliknij</div>
        </section>
        <div class="online-opp-status" id="online-opp-status"></div>
      </div>
      <div class="feedback-slot" id="duel-feedback"></div>
    </div>`;
    updateOnlineSides();
    updateOnlineScoreboards();
    updateDuelTimerBar();
  }
  function updateOnlineSides() {
    if (!game || !game.current || !game.online) return;
    const q = game.current;
    const o = game.online;
    const mySide = o.role === 'host' ? 0 : 1;
    const p = game.players[mySide];
    const oppP = game.players[1 - mySide];
    const resolved = !!(game.qState && game.qState.resolved);
    const options = document.getElementById('online-options');
    const sideEl = document.querySelector('.online-self');
    const result = document.getElementById('online-side-result');
    const oppStatus = document.getElementById('online-opp-status');
    if (options) {
      if (!resolved && p.answered) {
        options.innerHTML = `<div class="duel-wait">${ic('check')}<span>Odpowiedź zapisana</span><small>${oppP.answered ? 'Zaraz zobaczymy wynik…' : 'Czekamy na rywala…'}</small></div>`;
      } else {
        const keys = ['1', '2', '3', '4'];
        options.innerHTML = (q.options || []).map((opt, i) => {
          const cls = ['duel-opt'];
          if (q.mono) cls.push('mono');
          let mark = '';
          if (resolved) {
            if (i === q.correctIndex) { cls.push('correct'); mark = ic('check'); }
            else if (p.answered && p.choice === i) { cls.push('wrong'); mark = ic('close'); }
            else cls.push('dimmed');
          }
          return `<button type="button" class="${cls.join(' ')}" data-online-answer="${i}" style="--side:${mySide === 0 ? '#2dd4bf' : '#fb7185'}"${resolved || p.answered ? ' disabled' : ''}>` +
            `<span class="duel-key">${keys[i]}</span><span class="duel-opt-body">${opt.html}</span><span class="duel-mark">${mark}</span></button>`;
        }).join('');
      }
    }
    if (sideEl) {
      sideEl.classList.toggle('outcome-ok', resolved && p.lastCorrect);
      sideEl.classList.toggle('outcome-bad', resolved && !p.lastCorrect);
    }
    if (result) {
      result.className = 'duel-side-result';
      if (resolved) {
        result.classList.add(p.lastCorrect ? 'ok' : 'bad');
        result.textContent = p.timedOut ? 'brak odpowiedzi' : p.lastCorrect ? `+${p.lastDelta} pkt` : 'błędna odpowiedź';
      } else {
        result.textContent = '';
      }
    }
    if (oppStatus) {
      if (resolved) {
        oppStatus.innerHTML = `<span class="opp-chip ${oppP.lastCorrect ? 'ok' : 'bad'}">${ic(oppP.lastCorrect ? 'check' : 'close')} ${esc(oppP.name)}: ${oppP.timedOut ? 'brak odpowiedzi' : oppP.lastCorrect ? `+${oppP.lastDelta} pkt` : 'błędna odpowiedź'}</span>`;
      } else if (oppP.answered) {
        oppStatus.innerHTML = `<span class="opp-chip ok">${ic('check')} ${esc(oppP.name)} już odpowiedział — czekamy na Ciebie</span>`;
      } else {
        oppStatus.innerHTML = `<span class="opp-chip">${ic('clock')} ${esc(oppP.name)} jeszcze myśli…</span>`;
      }
    }
  }
  function updateOnlineScoreboards() {
    if (!game || !game.players) return;
    game.players.forEach((p, i) => {
      const score = document.getElementById(`online-score-${i}`);
      const combo = document.getElementById(`online-combo-${i}`);
      if (score) score.textContent = `${p.score} pkt`;
      if (combo) combo.textContent = p.combo >= 2 ? `Seria ×${p.combo}` : '';
    });
  }
  function applyOnlinePlayerAnswer(sideIdx, optionIdx, elapsedMs) {
    const p = game.players[sideIdx];
    const q = game.current;
    const totalMs = (game.duelTime || 10) * 1000;
    const ms = Math.max(0, Math.min(Number(elapsedMs) || 0, totalMs));
    const ratio = Math.max(0, Math.min(1, 1 - ms / totalMs));
    const correct = optionIdx === q.correctIndex;
    p.answered = true;
    p.choice = optionIdx;
    p.played++;
    p.timedOut = false;
    if (correct) {
      p.correct++;
      p.combo++;
      if (p.combo > p.maxCombo) p.maxCombo = p.combo;
      p.lastCorrect = true;
      p.lastDelta = 100 + Math.round(ratio * 80) + Math.min(100, (p.combo - 1) * 10);
      p.score += p.lastDelta;
      const xp = 6 + Math.round(ratio * 4) + (p.combo >= 3 ? 1 : 0);
      p.xp += xp;
      return xp;
    }
    p.wrong++;
    p.combo = 0;
    p.lastCorrect = false;
    p.lastDelta = 0;
    return 0;
  }
  function handleOnlineAnswer(optionIdx) {
    if (!canInteract() || !game || game.mode.kind !== 'duel' || !game.online) return;
    const q = game.current;
    const o = game.online;
    if (!q || !q.options || !game.qState || game.qState.resolved) return;
    if (!Number.isInteger(optionIdx) || optionIdx < 0 || optionIdx >= q.options.length) return;
    if (o.role === 'host') {
      const p = game.players[0];
      if (p.answered) return;
      const elapsedMs = Math.max(0, Date.now() - game.questionStart);
      const xp = applyOnlinePlayerAnswer(0, optionIdx, elapsedMs);
      o.myChoice = optionIdx;
      o.myElapsed = elapsedMs;
      o.logged = true;
      const correct = optionIdx === q.correctIndex;
      if (correct) {
        game.correct++;
        game.combo = p.combo;
        if (p.combo > game.maxCombo) game.maxCombo = p.combo;
        if (p.combo > state.bestCombo) state.bestCombo = p.combo;
        logFirstAttempt(q, true);
        if (xp > 0) { addXp(xp); game.xpEarned += xp; }
      } else {
        game.wrong++;
        game.combo = 0;
        logFirstAttempt(q, false);
        game.mistakes.push({ q: q.shortQ, a: q.correctPlain, aHtml: q.correctHtml });
      }
      commit();
      playSound(correct ? 'correct' : 'wrong');
      updateOnlineSides();
      updateOnlineScoreboards();
      renderHud();
      if (game.players[1].answered) onlineHostResolve({ timeout: false });
    } else {
      const p = game.players[1];
      if (p.answered) return;
      const elapsedMs = Math.max(0, Date.now() - game.questionStart);
      p.answered = true;
      p.choice = optionIdx;
      o.myChoice = optionIdx;
      o.myElapsed = elapsedMs;
      commit();
      playSound('click');
      updateOnlineSides();
      renderHud();
      if (online) onlinePublish(online, { t: 'answer', qIndex: game.index, qid: o.qid, optionIndex: optionIdx, elapsedMs });
    }
  }
  function onlineHostResolve(opts = {}) {
    if (!game || !game.online || game.online.role !== 'host' || game.qState.resolved) return;
    game.qState.resolved = true;
    stopQuestionTimer();
    const q = game.current;
    const o = game.online;
    for (let side = 0; side < 2; side++) {
      const p = game.players[side];
      if (p.answered) continue;
      p.answered = true;
      p.timedOut = true;
      p.played++;
      p.timeouts++;
      p.wrong++;
      p.combo = 0;
      p.lastCorrect = false;
      p.lastDelta = 0;
      p.choice = null;
      if (side === 0) {
        game.wrong++;
        game.combo = 0;
        logFirstAttempt(q, false);
        game.mistakes.push({ q: q.shortQ, a: q.correctPlain, aHtml: q.correctHtml });
      }
    }
    if (opts.timeout) game.timeLeft = 0;
    commit();
    const playersPayload = serializeDuelPlayers();
    if (online && online.role === 'host') {
      onlinePublish(online, {
        t: 'resolve', qIndex: game.index, qid: o.qid, players: playersPayload,
        correctIndex: q.correctIndex, timeout: !!opts.timeout, guestXp: Math.max(0, Number(o.guestXp) || 0)
      });
    }
    updateDuelTimerBar();
    updateOnlineSides();
    updateOnlineScoreboards();
    renderHud();
    renderOnlineFeedback();
  }
  function onlineHostBroadcastResolve() {
    if (!game || !game.online || game.online.role !== 'host' || !game.current || !game.qState || !game.qState.resolved) return;
    const o = game.online;
    const q = game.current;
    if (online) {
      onlinePublish(online, {
        t: 'resolve', qIndex: game.index, qid: o.qid, players: serializeDuelPlayers(),
        correctIndex: q.correctIndex, timeout: game.timeLeft <= 0, guestXp: Math.max(0, Number(o.guestXp) || 0)
      });
    }
  }
  function onlineHandleAnswerMsg(s, msg) {
    if (s.role !== 'host' || s.phase !== 'game' || !game || !game.online || game.online.role !== 'host' || game.finished) return;
    if (!game.current || !game.qState || game.qState.resolved) return;
    if (msg.qid !== game.online.qid) return;
    if (game.players[1].answered) return;
    const idx = Number(msg.optionIndex);
    if (!Number.isInteger(idx) || idx < 0 || idx >= game.current.options.length) return;
    const elapsed = Math.max(0, Number(msg.elapsedMs) || 0);
    const xp = applyOnlinePlayerAnswer(1, idx, elapsed);
    game.online.guestXp = xp;
    game.online.oppAnswered = true;
    updateOnlineSides();
    updateOnlineScoreboards();
    if (game.players[0].answered) onlineHostResolve({ timeout: false });
  }
  function onlineHandleResolveMsg(s, msg) {
    if (s.role !== 'guest' || !game || !game.online || game.online.role !== 'guest' || game.finished) return;
    if (msg.qid !== game.online.qid) return;
    if (!game.qState || game.qState.resolved) return;
    const q = game.current;
    const o = game.online;
    if (!q) return;
    game.qState.resolved = true;
    stopQuestionTimer();
    applySerializedPlayers(msg.players);
    if (Number.isInteger(Number(msg.correctIndex))) q.correctIndex = Number(msg.correctIndex);
    const myP = game.players[1];
    const myCorrect = !!myP.lastCorrect && !myP.timedOut;
    if (!o.logged) {
      o.logged = true;
      logFirstAttempt(q, myCorrect);
      if (myCorrect) {
        game.correct++;
        game.combo = myP.combo;
        if (myP.combo > game.maxCombo) game.maxCombo = myP.combo;
        if (myP.combo > state.bestCombo) state.bestCombo = myP.combo;
      } else {
        game.wrong++;
        game.combo = 0;
        game.mistakes.push({ q: q.shortQ, a: q.correctPlain, aHtml: q.correctHtml });
      }
      const xpGain = Math.max(0, Number(msg.guestXp) || 0);
      if (xpGain > 0) { addXp(xpGain); game.xpEarned += xpGain; }
      commit();
      playSound(myCorrect ? 'correct' : 'wrong');
    }
    if (msg.timeout) game.timeLeft = 0;
    updateDuelTimerBar();
    updateOnlineSides();
    updateOnlineScoreboards();
    renderHud();
    renderOnlineFeedback();
  }
  function renderOnlineFeedback() {
    const slot = $('#duel-feedback');
    if (!slot || !game || !game.current || !game.online || !game.players) return;
    const q = game.current;
    const o = game.online;
    const [p1, p2] = game.players;
    const last = game.index + 1 >= game.total;
    const anyCorrect = p1.lastCorrect || p2.lastCorrect;
    const outcome = p => p.timedOut ? 'brak odpowiedzi' : p.lastCorrect ? `+${p.lastDelta} pkt` : 'błędna odpowiedź';
    let nextLabel = last ? 'Zobacz wyniki' : 'Następne pytanie';
    let disabled = '';
    if (o.myReady) {
      nextLabel = o.role === 'host' ? 'Czekamy na rywala…' : 'Czekamy na gospodarza…';
      disabled = ' disabled';
    } else if (o.role === 'host' && o.oppReady) {
      nextLabel = last ? 'Zobacz wyniki (rywal gotowy)' : 'Następne pytanie (rywal gotowy)';
    }
    slot.innerHTML = `<div class="feedback duel-feedback ${anyCorrect ? 'ok' : 'bad'}" role="status" aria-live="polite">
      <span class="fb-icon">${ic(anyCorrect ? 'check' : 'close')}</span>
      <div class="fb-main">
        <div class="fb-title">Wynik pytania</div>
        <div class="duel-fb-row">
          <span class="duel-fb-pill p1"><b>${esc(p1.name)}${o.role === 'host' ? ' · Ty' : ''}</b> ${outcome(p1)}</span>
          <span class="duel-fb-pill p2"><b>${esc(p2.name)}${o.role === 'guest' ? ' · Ty' : ''}</b> ${outcome(p2)}</span>
        </div>
        <div class="fb-text">${q.explainHtml}</div>
      </div>
      <button class="btn ${anyCorrect ? 'btn-primary' : 'btn-ghost'} fb-next" type="button" data-online-next${disabled}>${esc(nextLabel)} ${ic('arrow-right')}</button>
    </div>`;
    window.setTimeout(() => {
      if (!game || game.finished) return;
      const el = slot.querySelector('.feedback');
      if (el && el.isConnected && typeof el.scrollIntoView === 'function') {
        try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (err) { /* ignore */ }
      }
    }, 40);
  }
  function handleOnlineNext() {
    if (!game || !game.online || game.finished || !game.qState || !game.qState.resolved) return;
    const o = game.online;
    if (o.myReady) return;
    o.myReady = true;
    playSound('click');
    if (o.role === 'host') {
      if (o.oppReady) { onlineHostAdvance(); return; }
      renderOnlineFeedback();
    } else {
      if (online) onlinePublish(online, { t: 'ready', qIndex: game.index, qid: o.qid });
      renderOnlineFeedback();
    }
  }
  function onlineHostAdvance() {
    if (!game || !game.online || game.online.role !== 'host' || game.finished) return;
    const o = game.online;
    if (!o.myReady || !o.oppReady) return;
    if (game.index + 1 >= game.total) onlineHostFinish();
    else onlineHostLoadQuestion(game.index + 1);
  }
  function onlineHostFinish() {
    if (!game || !game.online || game.online.role !== 'host' || game.finished) return;
    if (online && online.role === 'host') onlinePublish(online, { t: 'finish', players: serializeDuelPlayers() });
    finishRound('complete');
  }
  function onlineHandleReadyMsg(s, msg) {
    if (s.role !== 'host' || s.phase !== 'game' || !game || !game.online || game.finished) return;
    if (!game.qState || !game.qState.resolved) return;
    if (msg.qid !== game.online.qid) return;
    game.online.oppReady = true;
    if (game.online.myReady) onlineHostAdvance();
    else renderOnlineFeedback();
  }
  function onlineHandleFinishMsg(s, msg) {
    if (s.role !== 'guest' || !game || !game.online || game.finished) return;
    applySerializedPlayers(msg.players);
    finishRound('complete');
  }
  function onlineHandleQuestionMsg(s, msg) {
    if (s.role !== 'guest') return;
    const qData = msg.question;
    if (!qData || typeof qData !== 'object' || !Array.isArray(qData.options)) return;
    if (s.phase === 'lobby') {
      if (!s.matched) {
        if (msg.guest && msg.guest.id && msg.guest.id !== s.clientId) return;
        if (msg.host) {
          s.host = { id: msg.host.id || msg.from, name: safeOnlineName(msg.host.name || msg.name, 'Gracz 1') };
          s.opponent = s.host;
        }
        s.config = sanitizeDuelConfig(msg.config, s.config);
        s.matched = true;
      }
      const hostName = (s.host && s.host.name) || (msg.host && msg.host.name) || 'Gracz 1';
      const guestName = s.self.name;
      s.phase = 'game';
      s.finished = false;
      onlineLobbyOpen = false;
      stopLobbyTimers(s);
      closeModal(false);
      launchMode('duel', {
        style: 'challenge', presetId: 'all', pairsCount: 8,
        scope: s.config.scope, duelCount: s.config.duelCount,
        online: { role: 'guest', code: s.code, hostName, guestName }
      });
    }
    if (!game || !game.online || game.online.role !== 'guest' || game.finished) return;
    applyOnlineGuestQuestion(qData, msg.qIndex);
  }

  /* ============================================================
     Tryb 2 graczy — Pojedynek na czas
     ============================================================ */
  function buildDuelQuestion(scope, recent) {
    let types;
    if (scope === 'element') types = ['sym2name', 'name2sym', 'atomic'];
    else if (scope === 'compound') types = ['formula2name', 'name2formula'];
    else types = ['sym2name', 'name2sym', 'atomic', 'formula2name', 'name2formula', 'sym2name', 'formula2name', 'name2formula'];
    let q = null;
    for (let tries = 0; tries < 50 && !q; tries++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const isCompound = type === 'formula2name' || type === 'name2formula';
      const pool = isCompound ? COMPOUNDS : ELEMENTS;
      const item = pool[Math.floor(Math.random() * pool.length)];
      const key = type + ':' + (isCompound ? item.f : item.z);
      if (recent.includes(key)) continue;
      q = isCompound ? buildCompoundQuestion(type, item, COMPOUNDS) : buildElementQuestion(type, item, ELEMENTS);
      recent.push(key);
      if (recent.length > 12) recent.shift();
    }
    if (!q) {
      const item = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
      q = buildElementQuestion('sym2name', item, ELEMENTS);
    }
    return q;
  }
  function blankDuelPlayer(name) {
    return {
      name, score: 0, correct: 0, wrong: 0, timeouts: 0, played: 0, combo: 0, maxCombo: 0, xp: 0,
      answered: false, choice: null, lastCorrect: false, lastDelta: 0, timedOut: false
    };
  }
  function startDuelRound(g) {
    g.style = 'challenge';
    g.total = g.duelCount;
    g.index = 0;
    g.players = [blankDuelPlayer('Gracz 1'), blankDuelPlayer('Gracz 2')];
    updateGameHeader();
    loadDuelQuestion(0);
  }
  function loadDuelQuestion(index) {
    if (!game || game.finished) return;
    if (index >= game.total) { finishRound('complete'); return; }
    game.index = index;
    game.current = buildDuelQuestion(game.scope, game.recent);
    game.qState = { firstTry: true, resolved: false, wrongRecorded: false, attempts: 0 };
    game.players.forEach(p => { p.answered = false; p.choice = null; p.lastCorrect = false; p.lastDelta = 0; p.timedOut = false; });
    game.questionStart = Date.now();
    game.timeLeft = game.duelTime;
    renderDuelQuestion();
    renderHud();
    startQuestionTimer();
  }
  function duelKeys(sideIdx) {
    return sideIdx === 0 ? ['1', '2', '3', '4'] : ['7', '8', '9', '0'];
  }
  function renderDuelQuestion() {
    if (!game || !game.current) return;
    const q = game.current;
    const body = $('#game-body');
    if (!body) return;
    const sideHtml = sideIdx => {
      const p = game.players[sideIdx];
      const keys = duelKeys(sideIdx);
      return `<section class="duel-side ${sideIdx === 0 ? 'p1' : 'p2'}" data-duel-side="${sideIdx}">
        <div class="duel-side-head">
          <span class="duel-side-name"><span class="duel-dot"></span>${esc(p.name)}</span>
          <span class="duel-side-result" id="duel-side-result-${sideIdx}"></span>
        </div>
        <div class="duel-options" id="duel-options-${sideIdx}"></div>
        <div class="duel-key-hint">Klawisze ${keys.map(k => `<kbd>${k}</kbd>`).join('')} lub kliknij</div>
      </section>`;
    };
    body.innerHTML = `<div class="duel">
      <div class="duel-board glass">
        <div class="duel-player p1">
          <span class="duel-avatar">1</span>
          <div class="duel-player-info"><small>Gracz 1</small><strong class="duel-score" id="duel-score-0">0 pkt</strong><span class="duel-combo" id="duel-combo-0"></span></div>
        </div>
        <div class="duel-mid">
          <span class="duel-round">Pytanie <b>${game.index + 1}</b>/${game.total}</span>
          <div class="duel-timer-bar" aria-hidden="true"><span id="duel-timer-fill"></span></div>
          <span class="duel-clock"><b id="duel-timer-text">${Math.ceil(game.timeLeft)}</b> s</span>
        </div>
        <div class="duel-player p2">
          <div class="duel-player-info"><small>Gracz 2</small><strong class="duel-score" id="duel-score-1">0 pkt</strong><span class="duel-combo" id="duel-combo-1"></span></div>
          <span class="duel-avatar">2</span>
        </div>
      </div>
      <div class="question-card glass duel-question">
        <div class="q-kicker">${ic(q.kickerIcon || 'spark')} ${esc(q.kicker || 'Pytanie')}</div>
        <div class="q-prompt">${q.promptHtml}</div>
        <div class="q-text">${esc(q.promptText || '')}</div>
        ${q.bylineHtml ? `<div class="q-byline">${q.bylineHtml}</div>` : ''}
      </div>
      <div class="duel-answers">
        ${sideHtml(0)}
        ${sideHtml(1)}
      </div>
      <div class="feedback-slot" id="duel-feedback"></div>
    </div>`;
    updateDuelSides();
    updateDuelScoreboards();
    updateDuelTimerBar();
  }
  function updateDuelSides() {
    if (!game || !game.current || !game.players) return;
    const q = game.current;
    const resolved = !!(game.qState && game.qState.resolved);
    game.players.forEach((p, sideIdx) => {
      const options = document.getElementById(`duel-options-${sideIdx}`);
      const sideEl = document.querySelector(`.duel-side[data-duel-side="${sideIdx}"]`);
      const result = document.getElementById(`duel-side-result-${sideIdx}`);
      if (!options || !sideEl) return;
      sideEl.classList.toggle('outcome-ok', resolved && p.lastCorrect);
      sideEl.classList.toggle('outcome-bad', resolved && !p.lastCorrect);
      if (result) {
        result.className = 'duel-side-result';
        if (resolved) {
          result.classList.add(p.lastCorrect ? 'ok' : 'bad');
          result.textContent = p.timedOut ? 'brak odpowiedzi' : p.lastCorrect ? `+${p.lastDelta} pkt` : 'błędna odpowiedź';
        } else {
          result.textContent = '';
        }
      }
      if (!resolved && p.answered) {
        options.innerHTML = `<div class="duel-wait">${ic('check')}<span>Odpowiedź zapisana</span><small>Czekamy na rywala…</small></div>`;
        return;
      }
      const keys = duelKeys(sideIdx);
      const tag = sideIdx === 0 ? 'teal' : 'rose';
      options.innerHTML = q.options.map((opt, i) => {
        const cls = ['duel-opt'];
        if (q.mono) cls.push('mono');
        let mark = '';
        if (resolved) {
          if (i === q.correctIndex) { cls.push('correct'); mark = ic('check'); }
          else if (p.answered && p.choice === i) { cls.push('wrong'); mark = ic('close'); }
          else cls.push('dimmed');
        }
        return `<button type="button" class="${cls.join(' ')}" data-duel-answer="${sideIdx}" data-duel-option="${i}" ` +
          `style="--side:${tag === 'teal' ? '#2dd4bf' : '#fb7185'}"${resolved || p.answered ? ' disabled' : ''}>` +
          `<span class="duel-key">${keys[i]}</span><span class="duel-opt-body">${opt.html}</span>` +
          `<span class="duel-mark">${mark}</span></button>`;
      }).join('');
    });
  }
  function updateDuelScoreboards() {
    if (!game || !game.players) return;
    game.players.forEach((p, i) => {
      const score = document.getElementById(`duel-score-${i}`);
      const combo = document.getElementById(`duel-combo-${i}`);
      if (score) score.textContent = `${p.score} pkt`;
      if (combo) combo.textContent = p.combo >= 2 ? `Seria ×${p.combo}` : '';
    });
  }
  function updateDuelTimerBar() {
    if (!game || game.mode.kind !== 'duel') return;
    const fill = document.getElementById('duel-timer-fill');
    const text = document.getElementById('duel-timer-text');
    const time = Math.max(0, game.timeLeft);
    const warn = time <= 3 && !(game.qState && game.qState.resolved);
    if (fill) {
      fill.style.width = `${Math.max(0, Math.min(100, time / (game.duelTime || 10) * 100))}%`;
      fill.classList.toggle('warn', warn);
    }
    if (text) text.textContent = String(Math.ceil(time));
    const clock = text ? text.parentElement : null;
    if (clock) clock.classList.toggle('warn', warn);
  }
  function handleDuelAnswer(sideIdx, optionIdx) {
    if (!canInteract() || game.mode.kind !== 'duel') return;
    const q = game.current;
    const p = game.players && game.players[sideIdx];
    if (!q || !p || !q.options || game.qState.resolved || p.answered) return;
    if (optionIdx < 0 || optionIdx >= q.options.length) return;
    const elapsedMs = Math.max(0, Date.now() - game.questionStart);
    const ratio = Math.max(0, Math.min(1, 1 - elapsedMs / (game.duelTime * 1000)));
    const correct = optionIdx === q.correctIndex;
    p.answered = true;
    p.choice = optionIdx;
    p.played++;
    if (correct) {
      p.correct++;
      p.combo++;
      if (p.combo > p.maxCombo) p.maxCombo = p.combo;
      p.lastCorrect = true;
      p.lastDelta = 100 + Math.round(ratio * 80) + Math.min(100, (p.combo - 1) * 10);
      p.score += p.lastDelta;
      const xp = 6 + Math.round(ratio * 4) + (p.combo >= 3 ? 1 : 0);
      p.xp += xp;
      game.xpEarned += xp;
      addXp(xp);
      if (p.combo > state.bestCombo) state.bestCombo = p.combo;
      logFirstAttempt(q, true);
    } else {
      p.wrong++;
      p.combo = 0;
      p.lastCorrect = false;
      p.lastDelta = 0;
      logFirstAttempt(q, false);
    }
    commit();
    playSound(correct ? 'correct' : 'wrong');
    updateDuelSides();
    updateDuelScoreboards();
    renderHud();
    if (game.players.every(pl => pl.answered)) resolveDuelQuestion({ timeout: false });
  }
  function resolveDuelQuestion(opts = {}) {
    if (!game || game.finished || game.mode.kind !== 'duel' || game.qState.resolved) return;
    game.qState.resolved = true;
    stopQuestionTimer();
    const q = game.current;
    let anyWrong = false;
    game.players.forEach(p => {
      if (!p.answered) {
        p.answered = true;
        p.timedOut = true;
        p.played++;
        p.timeouts++;
        p.wrong++;
        p.combo = 0;
        p.lastCorrect = false;
        p.lastDelta = 0;
        logFirstAttempt(q, false);
      }
      if (!p.lastCorrect) anyWrong = true;
    });
    if (anyWrong) game.mistakes.push({ q: q.shortQ, a: q.correctPlain, aHtml: q.correctHtml });
    if (opts.timeout) game.timeLeft = 0;
    commit();
    updateDuelTimerBar();
    updateDuelSides();
    updateDuelScoreboards();
    renderHud();
    renderDuelFeedback();
  }
  function renderDuelFeedback() {
    const slot = $('#duel-feedback');
    if (!slot || !game || !game.players) return;
    const q = game.current;
    const [p1, p2] = game.players;
    const last = game.index + 1 >= game.total;
    const anyCorrect = game.players.some(p => p.lastCorrect);
    const outcome = p => p.timedOut ? 'brak odpowiedzi' : p.lastCorrect ? `+${p.lastDelta} pkt` : 'błędna odpowiedź';
    slot.innerHTML = `<div class="feedback duel-feedback ${anyCorrect ? 'ok' : 'bad'}" role="status" aria-live="polite">
      <span class="fb-icon">${ic(anyCorrect ? 'check' : 'close')}</span>
      <div class="fb-main">
        <div class="fb-title">Wynik pytania</div>
        <div class="duel-fb-row">
          <span class="duel-fb-pill p1"><b>Gracz 1</b> ${outcome(p1)}</span>
          <span class="duel-fb-pill p2"><b>Gracz 2</b> ${outcome(p2)}</span>
        </div>
        <div class="fb-text">${q.explainHtml}</div>
      </div>
      <button class="btn ${anyCorrect ? 'btn-primary' : 'btn-ghost'} fb-next" type="button" data-duel-next>${last ? 'Zobacz wyniki' : 'Następne pytanie'} ${ic('arrow-right')}</button>
    </div>`;
    window.setTimeout(() => {
      if (!game || game.finished) return;
      const el = slot.querySelector('.feedback');
      if (el && el.isConnected && typeof el.scrollIntoView === 'function') {
        try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (err) { /* ignore */ }
      }
    }, 40);
  }
  function handleDuelNext() {
    if (!game || game.finished || game.mode.kind !== 'duel' || !game.qState.resolved) return;
    playSound('click');
    if (game.index + 1 >= game.total) finishRound('complete');
    else loadDuelQuestion(game.index + 1);
  }

  /* ============================================================
     Tryb pamięci — Dopasuj pary
     ============================================================ */
  function startPairsRound(g) {
    g.style = 'learn';
    const res = resolveElementPool(g.presetId);
    g.presetFallback = res.fallback;
    g.pairsTotal = Math.max(1, Math.min(g.pairsCount, res.pool.length));
    const chosen = shuffle(res.pool).slice(0, g.pairsTotal);
    const cards = [];
    chosen.forEach((el, i) => {
      cards.push({ pairId: i, type: 'sym', el });
      cards.push({ pairId: i, type: 'name', el });
    });
    g.cards = shuffle(cards).map((card, idx) => Object.assign({}, card, { idx, flipped: false, matched: false, badFlash: false }));
    g.pairsFound = 0;
    g.moves = 0;
    g.first = null;
    g.second = null;
    g.locked = false;
    g.correct = 0;
    g.wrong = 0;
    g.answeredCount = 0;
    updateGameHeader();
    renderPairs();
    startPairsInterval();
    if (res.fallback) {
      showToast({
        title: 'Informacja', name: 'Brak błędów w tym zakresie',
        desc: 'Do gry w pary wylosowaliśmy całą tablicę pierwiastków.', icon: 'info', duration: 3200
      });
    }
  }
  function pairCardHtml(card) {
    const classes = ['pair-card'];
    const open = card.flipped || card.matched;
    if (open) classes.push('flipped');
    if (card.type === 'name') classes.push('type-name');
    if (card.matched) classes.push('matched');
    if (card.badFlash) classes.push('wrong-flash');
    let inner;
    if (open) {
      if (card.type === 'sym') {
        inner = `<span class="pc-tag">Symbol</span><span class="pc-sym">${esc(card.el.symbol)}</span><span class="pc-num">${card.el.z}</span>`;
      } else {
        inner = `<span class="pc-tag">Nazwa</span><span class="pc-name">${esc(card.el.name)}</span>`;
      }
    } else {
      inner = `<span class="pair-back">${ic('atom')}<span>Odkryj</span></span>`;
    }
    const aria = card.matched ? 'Dopasowana karta' : open ? 'Odkryta karta' : 'Zakryta karta';
    return `<button class="${classes.join(' ')}" type="button" data-pair="${card.idx}" style="--tc:${CATEGORIES[card.el.cat].color}" aria-label="${aria}">${inner}</button>`;
  }
  function updatePairCard(idx) {
    const grid = $('#pairs-grid');
    if (!grid || !game) return;
    const card = game.cards[idx];
    const old = grid.querySelector(`[data-pair="${idx}"]`);
    if (old && card) old.outerHTML = pairCardHtml(card);
  }
  function renderPairs() {
    if (!game) return;
    const body = $('#game-body');
    if (!body) return;
    const presetName = presetSummary('element', game.presetId);
    body.innerHTML = `<div class="pairs-top glass">
        <div><h3>Znajdź wszystkie pary</h3><p>Połącz symbol pierwiastka z jego nazwą. Kliknij dwie karty, aby sprawdzić, czy tworzą parę.</p></div>
        <span class="cat-chip" style="--tc:${game.mode.color}">${game.pairsTotal} ${plural(game.pairsTotal, 'para', 'pary', 'par')} · ${esc(game.presetFallback ? 'Cała tablica' : presetName)}</span>
      </div>
      <div class="pairs-grid" id="pairs-grid">${game.cards.map(pairCardHtml).join('')}</div>`;
    renderHud();
  }
  function recordPairMatch(el) {
    game.correct = game.pairsFound;
    touchDaily(true);
    state.total++;
    state.correct++;
    game.xpEarned += 8;
    addXp(8);
    commit();
  }
  function handlePairClick(idx) {
    if (!canInteract() || game.mode.kind !== 'pairs') return;
    const card = game.cards[idx];
    if (!card || card.matched || card.flipped || game.locked) return;
    card.flipped = true;
    playSound('flip');
    updatePairCard(idx);
    if (game.first === null) {
      game.first = idx;
      return;
    }
    if (game.second === null) {
      const first = game.cards[game.first];
      game.second = idx;
      game.moves++;
      if (first.pairId === card.pairId) {
        first.matched = true;
        card.matched = true;
        game.pairsFound++;
        game.score += 100;
        recordPairMatch(card.el);
        playSound('correct');
        updatePairCard(first.idx);
        updatePairCard(card.idx);
        game.first = null;
        game.second = null;
        renderHud();
        if (game.pairsFound >= game.pairsTotal) {
          later(() => { if (game && !game.finished) finishRound('complete'); }, 560);
        }
      } else {
        game.locked = true;
        first.badFlash = true;
        card.badFlash = true;
        game.score = Math.max(0, game.score - 10);
        playSound('wrong');
        updatePairCard(first.idx);
        updatePairCard(card.idx);
        renderHud();
        later(() => {
          if (!game || game.finished) return;
          first.flipped = false;
          card.flipped = false;
          first.badFlash = false;
          card.badFlash = false;
          game.first = null;
          game.second = null;
          game.locked = false;
          updatePairCard(first.idx);
          updatePairCard(card.idx);
        }, 880);
      }
    }
  }

  /* ============================================================
     Koniec rundy i wyniki
     ============================================================ */
  function finishRound(reason) {
    if (!game || game.finished) return;
    game.finished = true;
    game.finishReason = reason;
    if (game.online && online) { online.phase = 'done'; online.finished = true; }
    clearAllGameTimers();
    const mode = game.mode;
    const elapsed = Math.max(0.1, (Date.now() - game.startedAt) / 1000);
    const ms = ensureModeStat(mode.id);
    let accuracy = 0, bad = false, title = '', subtitle = '', stats = [];
    if (mode.kind === 'duel') {
      const [p1, p2] = game.players || [];
      const n1 = p1.name || 'Gracz 1';
      const n2 = p2.name || 'Gracz 2';
      const totalCorrect = p1.correct + p2.correct;
      const totalPlayed = p1.played + p2.played;
      game.correct = totalCorrect;
      game.answeredCount = totalPlayed;
      game.score = Math.max(p1.score, p2.score);
      ms.played++;
      ms.correct += totalCorrect;
      ms.total += totalPlayed;
      ms.best = Math.max(ms.best, game.score);
      accuracy = totalPlayed > 0 ? Math.round(totalCorrect / totalPlayed * 100) : 0;
      bad = false;
      if (p1.score > p2.score) { title = `${n1} wygrywa!`; game.duelWinner = 1; }
      else if (p2.score > p1.score) { title = `${n2} wygrywa!`; game.duelWinner = 2; }
      else { title = 'Remis!'; game.duelWinner = 0; }
      if (game.duelWinner === 0) subtitle = `Obaj gracze zdobyli po ${p1.score} pkt — rewanż rozstrzygnie sprawę!`;
      else if (game.duelWinner === 1) subtitle = `${n1} zdobywa ${p1.score} pkt, a ${n2} ${p2.score} pkt. Świetny pojedynek!`;
      else subtitle = `${n2} zdobywa ${p2.score} pkt, a ${n1} ${p1.score} pkt. Świetny pojedynek!`;
      stats = [
        { v: p1.score, l: `${n1} · pkt` },
        { v: p2.score, l: `${n2} · pkt` },
        { v: `${p1.correct} : ${p2.correct}`, l: 'poprawne odpowiedzi' },
        { v: `${p1.maxCombo} : ${p2.maxCombo}`, l: 'najdłuższa seria' }
      ];
    } else if (mode.kind === 'pairs') {
      if (reason === 'complete') {
        const bonus = Math.max(0, Math.round(300 - Math.max(0, game.moves - game.pairsTotal) * 10 - elapsed * 2));
        game.score += bonus;
        game.bonusPoints = bonus;
        game.xpEarned += 20;
        addXp(20);
        state.pairsCompleted++;
      }
      game.correct = game.pairsFound;
      ms.played++;
      ms.correct += game.pairsFound;
      ms.total += game.pairsTotal;
      ms.best = Math.max(ms.best, game.score);
      accuracy = Math.min(100, Math.round(game.pairsFound / Math.max(1, game.moves) * 100));
      bad = false;
      title = reason === 'complete' ? 'Wszystkie pary dopasowane!' : 'Runda przerwana';
      subtitle = `Ukończono ${game.pairsFound} z ${game.pairsTotal} ${plural(game.pairsTotal, 'pary', 'par', 'par')} w ${game.moves} ${plural(game.moves, 'ruchu', 'ruchach', 'ruchach')}.`;
      if (game.bonusPoints > 0) subtitle += ` Bonus za tempo: +${game.bonusPoints} pkt.`;
      stats = [
        { v: game.score, l: 'punkty' }, { v: `${game.pairsFound}/${game.pairsTotal}`, l: 'pary' },
        { v: game.moves, l: plural(game.moves, 'ruch', 'ruchy', 'ruchów') }, { v: formatDuration(elapsed), l: 'czas' }
      ];
    } else if (game.isArcade) {
      accuracy = game.answeredCount > 0 ? Math.round(game.correct / game.answeredCount * 100) : 0;
      ms.played++;
      ms.correct += game.correct;
      ms.total += game.answeredCount;
      ms.best = Math.max(ms.best, game.score);
      bad = game.correct < 3;
      if (game.correct >= 20) title = 'Nie do zatrzymania!';
      else if (game.correct >= 12) title = 'Świetne tempo!';
      else if (game.correct >= 6) title = 'Dobra robota!';
      else title = bad ? 'Rozgrzewka przed kolejną rundą' : 'Dobry początek!';
      subtitle = `W 60 sekund zdobyłeś ${game.correct} ${plural(game.correct, 'poprawną odpowiedź', 'poprawne odpowiedzi', 'poprawnych odpowiedzi')}.`;
      stats = [
        { v: game.score, l: 'punkty' }, { v: game.correct, l: 'poprawne' },
        { v: `${accuracy}%`, l: 'skuteczność' }, { v: `x${game.maxCombo}`, l: 'najdłuższa seria' }
      ];
    } else {
      accuracy = game.answeredCount > 0 ? Math.round(game.correct / game.answeredCount * 100) : 0;
      ms.played++;
      ms.correct += game.correct;
      ms.total += game.answeredCount;
      ms.best = Math.max(ms.best, game.score);
      if (reason === 'complete') {
        if (game.wrong === 0 && game.answeredCount >= ROUND_LENGTH) {
          game.score += 300;
          game.xpEarned += 50;
          addXp(50);
          state.perfectRounds++;
        }
        if (game.style === 'challenge' && game.hearts === 3 && game.answeredCount >= ROUND_LENGTH) {
          game.xpEarned += 30;
          addXp(30);
          state.flawless++;
        }
      }
      bad = reason === 'failed' || accuracy < 50;
      if (reason === 'failed') {
        title = 'Skończyły się serca';
        subtitle = 'Nie poddawaj się — zobacz, co warto powtórzyć, i spróbuj jeszcze raz.';
      } else if (game.wrong === 0) {
        title = 'Perfekcyjna runda!';
        subtitle = 'Wszystkie odpowiedzi poprawne. Tak trzymaj!';
      } else if (accuracy >= 90) {
        title = 'Świetna robota!';
        subtitle = 'Prawie perfekcyjnie — jeszcze jedna runda i będzie mistrzostwo.';
      } else if (accuracy >= 70) {
        title = 'Dobra runda!';
        subtitle = 'Masz solidne podstawy. Powtórz błędne odpowiedzi i graj dalej.';
      } else if (accuracy >= 50) {
        title = 'Niezły wynik!';
        subtitle = 'Warto zajrzeć do karty powtórki i sprawdzić się ponownie.';
      } else {
        title = 'Trenuj dalej!';
        subtitle = 'Każda próba się liczy — zobacz poprawne odpowiedzi i zagraj jeszcze raz.';
      }
      stats = [
        { v: game.score, l: 'punkty' }, { v: `${accuracy}%`, l: 'skuteczność' },
        { v: `${game.correct}/${Math.max(game.answeredCount, game.correct)}`, l: 'poprawne' }, { v: `x${game.maxCombo}`, l: 'najdłuższa seria' }
      ];
    }
    let reward;
    if (mode.kind === 'duel') {
      reward = evaluateRoundReward({
        mistakes: 0, canReward: false,
        blockedMessage: 'Pojedynki nie przyznają pierwiastków — zdobywaj je w trybach quizu solo oraz w Quizie odkrywców.'
      });
    } else if (mode.kind === 'pairs') {
      const mismatches = Math.max(0, game.moves - game.pairsFound);
      reward = evaluateRoundReward({
        mistakes: mismatches, canReward: reason === 'complete',
        blockedMessage: 'Ukończ wszystkie pary, aby zdobyć pierwiastek.'
      });
    } else if (game.isArcade) {
      reward = evaluateRoundReward({
        mistakes: game.wrong, canReward: reason === 'time' && game.answeredCount >= 5,
        blockedMessage: game.answeredCount < 5
          ? 'Aby zdobyć pierwiastek, odpowiedz na co najmniej 5 pytań w rundzie.'
          : 'Ukończ rundę, aby zdobyć pierwiastek.'
      });
    } else {
      reward = evaluateRoundReward({
        mistakes: game.wrong, canReward: reason === 'complete' && game.answeredCount >= ROUND_LENGTH,
        blockedMessage: reason === 'failed'
          ? 'Skończyły się serca — ukończ rundę, aby zdobyć pierwiastek.'
          : 'Ukończ rundę, aby zdobyć pierwiastek.'
      });
    }
    game.resultData = { accuracy, bad, title, subtitle, stats, xpGained: game.xpEarned, elapsed, reward };
    saveState();
    const unlocked = checkAchievements(true);
    saveState();
    updateTopbar();
    playSound(bad ? 'click' : 'win');
    renderResults(unlocked);
  }
  function confettiHtml() {
    const colors = ['#5eead4', '#38bdf8', '#a78bfa', '#fbbf24', '#fb7185', '#4ade80'];
    let html = '<div class="confetti" aria-hidden="true">';
    for (let i = 0; i < 26; i++) {
      const left = Math.round(Math.random() * 1000) / 10;
      const delay = Math.round(Math.random() * 900) / 1000;
      const dur = 1.9 + Math.round(Math.random() * 900) / 1000;
      const color = colors[i % colors.length];
      html += `<i style="left:${left}%;background:${color};animation-delay:${delay}s;animation-duration:${dur}s"></i>`;
    }
    return html + '</div>';
  }
  function renderResults(unlocked) {
    if (!game) return;
    const r = game.resultData;
    if (!r) return;
    const info = xpInfo();
    const exitBtn = $('#game-exit');
    if (exitBtn) exitBtn.hidden = true;
    const tag = $('#game-tagline');
    if (tag) tag.textContent = 'Wyniki rundy';
    const hud = $('#game-hud');
    if (hud) hud.innerHTML = `<span class="hud-chip hud-learn">${ic('trophy')} Wyniki</span>`;
    const fill = $('#game-progress-fill');
    if (fill) { fill.style.width = '100%'; fill.classList.toggle('danger', !!r.bad); }
    const mode = game.mode;
    const styleLabel = mode.kind === 'duel' ? (game.online ? `Pojedynek online · pokój ${game.online.code}` : 'Pojedynek 2 graczy') : mode.kind === 'pairs' ? 'Pamięć' : mode.kind === 'arcade' ? '60 sekund' : (game.style === 'challenge' ? 'Tryb wyzwania' : 'Tryb nauki');
    const showConfetti = !r.bad && (mode.kind === 'duel' || (mode.kind === 'pairs' || mode.kind === 'arcade' ? game.correct >= 4 : r.accuracy >= 70));
    const mistakesHtml = game.mistakes.length
      ? `<section class="results-panel glass"><h3>${ic('refresh')} Do powtórki</h3>${game.mistakes.map(m =>
          `<div class="mistake-row"><span class="mq">${esc(m.q)}</span><span>→</span><span class="ma">${m.aHtml}</span></div>`).join('')}</section>`
      : '';
    const achHtml = unlocked.length
      ? `<section class="results-panel glass"><h3>${ic('trophy')} Nowe osiągnięcia</h3>${unlocked.map(a =>
          `<div class="new-ach-row"><span class="ach-ico">${ic(a.icon)}</span><div><b>${esc(a.name)}</b><small>${esc(a.desc)}</small></div></div>`).join('')}</section>`
      : '';
    const rewardHtml = rewardPanelHtml(r.reward);
    $('#game-body').innerHTML = `<div class="results">
      <div class="results-hero glass${r.bad ? ' bad' : ''}">
        ${showConfetti ? confettiHtml() : ''}
        <div class="results-badge">${ic(r.bad ? 'refresh' : 'trophy')}</div>
        <span class="eyebrow plain">${esc(mode.name)} · ${esc(styleLabel)}</span>
        <h2>${esc(r.title)}</h2>
        <p class="results-sub">${esc(r.subtitle)}</p>
        <div class="results-stats">${r.stats.map(s => `<div><b>${esc(s.v)}</b><span>${esc(s.l)}</span></div>`).join('')}</div>
        <div class="results-level">
          <div class="xp-meta"><span>Poziom ${info.level} · ${esc(info.title)}</span><span>+${r.xpGained} XP w tej rundzie</span></div>
          <div class="xp-bar"><span style="width:${info.pct}%"></span></div>
        </div>
      </div>
      ${rewardHtml}
      ${mistakesHtml}
      ${achHtml}
      <div class="results-actions">
        <button class="btn btn-primary btn-lg" type="button" data-result="again">${ic('refresh')} ${game.online ? 'Nowy pokój' : 'Zagraj ponownie'}</button>
        <button class="btn btn-ghost btn-lg" type="button" data-result="modes">${ic('grid')} Inne tryby</button>
        <button class="btn btn-ghost btn-lg" type="button" data-result="home">${ic('home')} Centrum</button>
      </div>
    </div>`;
    window.scrollTo(0, 0);
  }
  function sc(value) { return String(value == null ? '' : value); }
  function handleResultAction(action) {
    if (!game) return;
    playSound('click');
    if (action === 'again') {
      if (game.online) {
        teardownOnline(true);
        showView('modes');
        openSetup('duel', { duelDevice: 'online' });
        return;
      }
      const cfg = { style: game.style, presetId: game.presetId, pairsCount: game.pairsCount, scope: game.scope, duelCount: game.duelCount };
      const modeId = game.modeId;
      launchMode(modeId, cfg);
    } else if (action === 'modes') {
      showView('modes');
    } else if (action === 'atoms') {
      showView('atoms');
    } else if (action === 'home') {
      showView('home');
    }
  }

  /* ============================================================
     Zdarzenia i inicjalizacja
     ============================================================ */
  function dismissModal() {
    const root = $('#modal-root');
    if (root && root.querySelector('.nick-modal.first-run')) return;
    if (onlineLobbyOpen && online) {
      const backToSetup = online.phase !== 'game';
      setup = null;
      onlineLobbyOpen = false;
      teardownOnline(true);
      closeModal(false);
      if (backToSetup) {
        showView('modes', { keepScroll: true });
        openSetup('duel', { duelDevice: 'online' });
      }
      return;
    }
    setup = null;
    closeModal();
  }
  function modalIsOpen() {
    const root = $('#modal-root');
    return !!(root && root.firstElementChild);
  }
  function trapModalFocus(e) {
    const root = $('#modal-root');
    if (!root) return;
    const modal = root.firstElementChild;
    if (!modal) return;
    const focusables = $$('button:not([disabled]):not([hidden]), input:not([disabled]):not([type="hidden"]), [href], [tabindex]:not([tabindex="-1"])', modal)
      .filter(el => el.offsetParent !== null || el === document.activeElement);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      e.preventDefault();
      try { last.focus(); } catch (err) { /* ignore */ }
    } else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
      e.preventDefault();
      try { first.focus(); } catch (err) { /* ignore */ }
    }
  }

  function onDocumentClick(e) {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    /* Zamykanie modali */
    const backdrop = target.closest('[data-modal-backdrop]');
    if (backdrop && target === backdrop) {
      dismissModal();
      return;
    }
    const closeBtn = target.closest('[data-modal-close]');
    if (closeBtn) {
      e.preventDefault();
      playSound('click');
      dismissModal();
      return;
    }
    /* Powiadomienia i darmowa skrzynka */
    if (target.closest('[data-welcome-inbox]')) {
      hideWelcomeNotice();
      openInbox();
      return;
    }
    if (target.closest('#inbox-btn') || target.closest('[data-open-inbox]')) {
      openInbox();
      return;
    }
    if (target.closest('[data-welcome-dismiss]')) {
      hideWelcomeNotice();
      playSound('click');
      return;
    }
    if (target.closest('[data-inbox-claim]')) {
      claimWelcomeGift();
      return;
    }
    if (target.closest('[data-enable-native]')) {
      playSound('click');
      requestNativePermission();
      return;
    }
    const notifAction = target.closest('[data-notif-action]');
    if (notifAction) {
      const act = notifAction.dataset.notifAction;
      playSound('click');
      if (act === 'inbox') {
        openInbox();
      } else {
        reopenNickAfterModal = false;
        closeModal(false);
        if (VALID_VIEWS.includes(act) && act !== 'game') showView(act);
        if (!state.nickname) renderNicknameModal({ firstRun: true });
      }
      return;
    }
    if (target.closest('[data-open-atoms]')) {
      playSound('click');
      closeModal(false);
      showView('atoms');
      return;
    }
    if (target.closest('[data-edit-nick]')) {
      playSound('click');
      renderNicknameModal({ firstRun: false });
      return;
    }
    const modalMode = target.closest('[data-modal-mode]');
    if (modalMode) {
      const modeId = modalMode.dataset.modalMode;
      playSound('click');
      setup = null;
      closeModal(false);
      openSetup(modeId);
      return;
    }

    /* Odkrywcy, ciekawostki i quiz */
    const chemistBtn = target.closest('[data-chemist]');
    if (chemistBtn) {
      playSound('click');
      openChemistModal(chemistBtn.dataset.chemist, { fromEl: Number(chemistBtn.dataset.chemistFromEl) || null });
      return;
    }
    if (target.closest('[data-open-quiz]')) {
      openDiscovererQuiz();
      return;
    }
    if (target.closest('[data-random-chemist]')) {
      if (CHEMISTS.length) {
        const pick = CHEMISTS[Math.floor(Math.random() * CHEMISTS.length)];
        playSound('click');
        openChemistModal(pick.id);
      }
      return;
    }
    const eraBtn = target.closest('[data-era-filter]');
    if (eraBtn) {
      discovererState.era = eraBtn.dataset.eraFilter;
      playSound('click');
      renderDiscoverers();
      return;
    }
    if (target.closest('#discoverer-search-clear')) {
      discovererState.query = '';
      const input = $('#discoverer-search');
      if (input) { input.value = ''; try { input.focus(); } catch (err) { /* ignore */ } }
      renderDiscoverers();
      playSound('click');
      return;
    }
    if (target.closest('[data-fact-next]')) {
      if (!FACTS.length) return;
      playSound('flip');
      renderFactOfDay((activeFactIndex + 1) % FACTS.length);
      return;
    }
    if (target.closest('[data-fact-copy]')) {
      const fact = FACTS[activeFactIndex];
      if (!fact) return;
      copyText(`${fact.title} — ${fact.text} (ChemioMistrz)`);
      playSound('click');
      showToast({ title: 'Skopiowano', name: 'Ciekawostka w schowku', desc: 'Możesz wysłać ją znajomym.', icon: 'copy', duration: 2200 });
      return;
    }
    const quizAnsBtn = target.closest('[data-quiz-answer]');
    if (quizAnsBtn) {
      handleQuizAnswer(Number(quizAnsBtn.dataset.quizAnswer));
      return;
    }
    if (target.closest('[data-quiz-next]')) {
      handleQuizNext();
      return;
    }
    if (target.closest('[data-quiz-restart]')) {
      openDiscovererQuiz();
      return;
    }

    /* Potwierdzenia */
    const confirmBtn = target.closest('[data-confirm]');
    if (confirmBtn) {
      handleConfirm(confirmBtn.dataset.confirm);
      return;
    }

    /* Kreator rundy */
    if (setup) {
      const presetBtn = target.closest('[data-setup-preset]');
      if (presetBtn) {
        setup.presetId = presetBtn.dataset.setupPreset;
        playSound('click');
        renderSetupModal(`[data-setup-preset="${setup.presetId}"]`);
        return;
      }
      const pairsBtn = target.closest('[data-setup-pairs]');
      if (pairsBtn) {
        setup.pairsCount = Number(pairsBtn.dataset.setupPairs) || 8;
        playSound('click');
        renderSetupModal(`[data-setup-pairs="${setup.pairsCount}"]`);
        return;
      }
      const scopeBtn = target.closest('[data-setup-scope]');
      if (scopeBtn) {
        setup.scope = scopeBtn.dataset.setupScope;
        playSound('click');
        renderSetupModal(`[data-setup-scope="${setup.scope}"]`);
        return;
      }
      const duelCountBtn = target.closest('[data-setup-duel-count]');
      if (duelCountBtn) {
        setup.duelCount = Number(duelCountBtn.dataset.setupDuelCount) || 10;
        playSound('click');
        renderSetupModal(`[data-setup-duel-count="${setup.duelCount}"]`);
        return;
      }
      const duelDeviceBtn = target.closest('[data-setup-duel-device]');
      if (duelDeviceBtn) {
        setup.duelDevice = duelDeviceBtn.dataset.setupDuelDevice === 'online' ? 'online' : 'local';
        playSound('click');
        renderSetupModal(`[data-setup-duel-device="${setup.duelDevice}"]`);
        return;
      }
      const styleBtn = target.closest('[data-setup-style]');
      if (styleBtn) {
        setup.style = styleBtn.dataset.setupStyle === 'challenge' ? 'challenge' : 'learn';
        playSound('click');
        renderSetupModal(`[data-setup-style="${setup.style}"]`);
        return;
      }
      const startBtn = target.closest('[data-setup-start]');
      if (startBtn) {
        startSetup();
        return;
      }
      if (target.closest('.setup-modal')) return;
    }

    /* Wyniki rundy */
    const resultBtn = target.closest('[data-result]');
    if (resultBtn) {
      handleResultAction(resultBtn.dataset.result);
      return;
    }

    /* Pojedynek online — lobby */
    if (target.closest('[data-online-start]')) {
      onlineHostStart();
      return;
    }
    if (target.closest('[data-online-cancel]')) {
      cancelOnlineMatchmaking();
      return;
    }
    if (target.closest('[data-online-retry]')) {
      onlineRetry();
      return;
    }

    /* Odpowiedzi i gra */
    const onlineAnsBtn = target.closest('[data-online-answer]');
    if (onlineAnsBtn) {
      handleOnlineAnswer(Number(onlineAnsBtn.dataset.onlineAnswer));
      return;
    }
    const onlineNextBtn = target.closest('[data-online-next]');
    if (onlineNextBtn) {
      handleOnlineNext();
      return;
    }
    const duelBtn = target.closest('[data-duel-answer]');
    if (duelBtn) {
      handleDuelAnswer(Number(duelBtn.dataset.duelAnswer), Number(duelBtn.dataset.duelOption));
      return;
    }
    const duelNext = target.closest('[data-duel-next]');
    if (duelNext) {
      handleDuelNext();
      return;
    }
    const answerBtn = target.closest('[data-answer]');
    if (answerBtn) {
      handleChoice(Number(answerBtn.dataset.answer));
      return;
    }
    const nextBtn = target.closest('[data-next]');
    if (nextBtn) {
      playSound('click');
      handleNext();
      return;
    }
    const pairBtn = target.closest('[data-pair]');
    if (pairBtn) {
      handlePairClick(Number(pairBtn.dataset.pair));
      return;
    }
    const gameTile = target.closest('#game-ptable .el-tile[data-z]');
    if (gameTile) {
      handleTableTile(Number(gameTile.dataset.z), gameTile);
      return;
    }
    if (target.closest('#typed-submit')) {
      handleTypedSubmit();
      return;
    }
    if (target.closest('#typed-hint')) {
      handleTypedHint();
      return;
    }
    if (target.closest('#find-hint')) {
      handleFindHint();
      return;
    }
    if (target.closest('#game-exit')) {
      openExitConfirm();
      return;
    }

    /* Laboratorium atomów */
    const idleCollect = target.closest('[data-idle-collect]');
    if (idleCollect) {
      if (idleCollect.disabled) return;
      playSound('click');
      collectIdleSamples();
      return;
    }
    const mergePick = target.closest('[data-merge-pick]');
    if (mergePick) {
      const z = Number(mergePick.dataset.mergePick);
      if (ATOM_BY_Z[z]) {
        mergePickZ = z;
        const inPanel = !!mergePick.closest('#atom-merge');
        renderMergePanel();
        playSound('click');
        if (!inPanel) {
          const panel = $('#atom-merge');
          if (panel) {
            try { panel.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (err) { /* ignore */ }
            panel.classList.add('is-flash');
            window.setTimeout(() => { if (panel.isConnected) panel.classList.remove('is-flash'); }, 1100);
          }
        }
      }
      return;
    }
    const mergeBuild = target.closest('[data-merge-build]');
    if (mergeBuild) {
      if (mergeBuild.disabled) return;
      playSound('click');
      craftAtom(Number(mergeBuild.dataset.mergeBuild));
      return;
    }
    const invBtn = target.closest('[data-inv-el]');
    if (invBtn) {
      const z = Number(invBtn.dataset.invEl);
      const built = state.atoms && state.atoms[z];
      playSound('click');
      if (built) openAtomModal(z);
      else {
        const card = $(`[data-atom-card="${z}"]`);
        if (card) {
          try { card.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (err) { /* ignore */ }
          card.classList.add('is-flash');
          window.setTimeout(() => { if (card.isConnected) card.classList.remove('is-flash'); }, 1100);
        }
      }
      return;
    }
    const atomAction = target.closest('[data-craft-atom], [data-upgrade-atom], [data-show-atom]');
    if (atomAction) {
      const z = Number(atomAction.dataset.craftAtom || atomAction.dataset.upgradeAtom || atomAction.dataset.showAtom);
      playSound('click');
      if (atomAction.hasAttribute('data-show-atom')) openAtomModal(z);
      else craftAtom(z);
      return;
    }

    /* Nawigacja */
    const navBtn = target.closest('[data-nav]');
    if (navBtn) {
      const view = navBtn.dataset.nav;
      if (currentView !== view) playSound('click');
      showView(view);
      return;
    }

    /* Tryby */
    const modeBtn = target.closest('[data-mode]');
    if (modeBtn) {
      openSetup(modeBtn.dataset.mode);
      return;
    }

    /* Karta pierwiastka */
    const elBtn = target.closest('[data-el]');
    if (elBtn) {
      playSound('click');
      openElementModal(Number(elBtn.dataset.el));
      return;
    }

    /* Tablica */
    const colorBtn = target.closest('#table-color-modes [data-color]');
    if (colorBtn) {
      setTableColor(colorBtn.dataset.color);
      return;
    }
    const filterBtn = target.closest('[data-table-filter]');
    if (filterBtn) {
      const key = filterBtn.dataset.tableFilter;
      tableState.filter = tableState.filter === key ? null : key;
      applyTableVisuals();
      buildLegend();
      playSound('click');
      return;
    }
    if (target.closest('[data-table-clear]')) {
      clearTableFilters();
      playSound('click');
      return;
    }

    /* Wzory */
    const formulaCat = target.closest('[data-formula-cat]');
    if (formulaCat) {
      formulaState.cat = formulaCat.dataset.formulaCat;
      renderFormulas();
      playSound('click');
      return;
    }

    /* Przyciski narzędzi */
    if (target.closest('#sound-btn')) {
      toggleSound();
      return;
    }
    if (target.closest('#hero-quick')) {
      playSound('click');
      launchMode('sym2name', { style: 'learn', presetId: 'all' });
      return;
    }
    if (target.closest('#hero-challenge')) {
      playSound('click');
      launchMode('challenge', { scope: 'all' });
      return;
    }
    if (target.closest('#formula-train')) {
      openSetup('formula2name');
      return;
    }
    if (target.closest('#progress-reset')) {
      openResetConfirm();
      return;
    }
    if (target.closest('#table-search-clear')) {
      clearTableFilters();
      playSound('click');
      return;
    }
    if (target.closest('#formula-search-clear')) {
      formulaState.query = '';
      const input = $('#formula-search');
      if (input) { input.value = ''; try { input.focus(); } catch (err) { /* ignore */ } }
      renderFormulas();
      playSound('click');
      return;
    }
  }

  function onDocumentInput(e) {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.id === 'table-search') {
      tableState.query = target.value;
      const clearBtn = $('#table-search-clear');
      if (clearBtn) clearBtn.hidden = !tableState.query;
      applyTableVisuals();
    } else if (target.id === 'formula-search') {
      formulaState.query = target.value;
      const clearBtn = $('#formula-search-clear');
      if (clearBtn) clearBtn.hidden = !formulaState.query;
      renderFormulas();
    } else if (target.id === 'discoverer-search') {
      discovererState.query = target.value;
      renderDiscoverers();
    } else if (target.id === 'typed-input') {
      target.classList.remove('wrong');
    } else if (setup && target.matches('[data-setup-name]')) {
      setup.playerName = target.value.slice(0, 16);
    } else if (setup && target.matches('[data-setup-code]')) {
      const code = normalizeRoomCode(target.value);
      if (target.value !== code) target.value = code;
      setup.joinCode = code;
      if (setup.joinError) {
        setup.joinError = '';
        const err = target.closest('.online-join-box')?.querySelector('.setup-error');
        if (err) err.remove();
      }
    }
  }

  function onDocumentKeydown(e) {
    if (e.defaultPrevented) return;
    if (rotateFocusedModel(e)) { e.preventDefault(); return; }
    const root = $('#modal-root');
    const modal = root ? root.firstElementChild : null;

    if (e.key === 'Escape') {
      if (modal) {
        e.preventDefault();
        playSound('click');
        dismissModal();
        return;
      }
      if (currentView === 'game' && game && !game.finished) {
        e.preventDefault();
        openExitConfirm();
      }
      return;
    }
    if (modal) {
      if (e.key === 'Tab') { trapModalFocus(e); return; }
      if (e.key === 'Enter' && e.target instanceof Element) {
        if (e.target.matches('[data-setup-code]')) { e.preventDefault(); submitSetupJoin(); return; }
        if (e.target.matches('[data-setup-name]')) { e.preventDefault(); startSetup(); return; }
      }
      const quizModal = modal.querySelector('.quiz-modal');
      if (quizModal && !(e.target instanceof Element && e.target.matches('input, textarea'))) {
        if (/^[1-4]$/.test(e.key)) {
          const opt = quizModal.querySelector(`[data-quiz-answer="${Number(e.key) - 1}"]:not(:disabled)`);
          if (opt) { e.preventDefault(); handleQuizAnswer(Number(e.key) - 1); return; }
        }
        if (e.key === 'Enter') {
          const next = quizModal.querySelector('[data-quiz-next]');
          if (next) { e.preventDefault(); handleQuizNext(); return; }
        }
      }
      const elModal = modal.querySelector('.el-modal');
      if (elModal && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        const cur = Number(elModal.dataset.elZ);
        if (cur) {
          e.preventDefault();
          const nz = e.key === 'ArrowLeft' ? (cur === 1 ? 118 : cur - 1) : (cur === 118 ? 1 : cur + 1);
          playSound('click');
          const focusBack = lastFocused;
          openElementModal(nz);
          lastFocused = focusBack;
        }
      }
      return;
    }
    if (currentView !== 'game' || !game || game.finished) return;
    if (game.mode.kind === 'pairs') return;

    const q = game.current;
    const qState = game.qState;
    if (!q || !qState) return;

    if (game.mode.kind === 'duel') {
      if (game.paused) return;
      if (game.online) {
        if (qState.resolved) {
          if (e.key === 'Enter') { e.preventDefault(); handleOnlineNext(); }
          return;
        }
        if (/^[1-4]$/.test(e.key) && !e.repeat) {
          e.preventDefault();
          handleOnlineAnswer(Number(e.key) - 1);
        }
        return;
      }
      if (qState.resolved) {
        if (e.key === 'Enter') { e.preventDefault(); handleDuelNext(); }
        return;
      }
      if (/^[1-4]$/.test(e.key)) {
        e.preventDefault();
        handleDuelAnswer(0, Number(e.key) - 1);
      } else if (e.key === '7' || e.key === '8' || e.key === '9' || e.key === '0') {
        e.preventDefault();
        handleDuelAnswer(1, e.key === '0' ? 3 : Number(e.key) - 7);
      }
      return;
    }

    if (game.isArcade) {
      if (qState.resolved) return;
      const tag = (e.target && e.target.tagName ? e.target.tagName : '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea';
      if (q.kind === 'choice' && /^[1-4]$/.test(e.key) && !typing) {
        e.preventDefault();
        handleChoice(Number(e.key) - 1);
      } else if (q.kind === 'typed') {
        if (e.key === 'Enter') { e.preventDefault(); handleTypedSubmit(); }
      }
      return;
    }

    if (qState.resolved) {
      if (e.key === 'Enter') {
        e.preventDefault();
        playSound('click');
        handleNext();
      }
      return;
    }
    const tag = (e.target && e.target.tagName ? e.target.tagName : '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea';
    if (q.kind === 'typed') {
      if (e.key === 'Enter' && typing) { e.preventDefault(); handleTypedSubmit(); }
      return;
    }
    if (typing) return;
    if (q.kind === 'choice' && /^[1-4]$/.test(e.key)) {
      e.preventDefault();
      handleChoice(Number(e.key) - 1);
    }
  }

  function onHashChange() {
    if (currentView === 'game') return;
    const view = window.location.hash.replace(/^#/, '');
    if (VALID_VIEWS.includes(view) && view !== 'game' && view !== currentView) {
      showView(view, { keepHash: true, keepScroll: true });
    }
  }

  function idleTick() {
    const made = syncIdle();
    if (made > 0) {
      saveState();
      const idle = ensureIdleState();
      if (idle.pending.length >= IDLE.maxPending) {
        const key = 'idle-full-' + idle.totalGenerated;
        const n = ensureNotifications();
        if (!n.items.some(it => it.id === key)) {
          pushNotification({
            id: key,
            title: 'Automatyczna synteza: magazyn pełny',
            text: `Masz ${IDLE.maxPending} gotowych próbek do odebrania. Odbierz je w Laboratorium atomów, aby zwolnić miejsce dla kolejnych.`,
            icon: 'atom', tone: 'info', action: 'atoms', actionLabel: 'Odbierz próbki'
          }, { native: !!document.hidden });
        }
      }
    }
    if (currentView === 'atoms') {
      if (made > 0) renderIdlePanel();
      else updateIdleLive();
    }
  }
  function onVisibilityChange() {
    if (document.hidden) {
      syncIdle();
      saveState();
      return;
    }
    const made = syncIdle();
    saveState();
    if (currentView === 'atoms') {
      if (made > 0) renderIdlePanel();
      else updateIdleLive();
    }
    if (made > 0) {
      pushNotification({
        title: 'Automatyczna synteza gotowa!',
        text: `Przygotowano ${made} ${plural(made, 'próbkę', 'próbki', 'próbek')}. Odbierz je w Laboratorium atomów i połącz w modele.`,
        icon: 'atom', tone: 'info', action: 'atoms', actionLabel: 'Odbierz próbki'
      });
      showToast({
        title: 'Automatyczna synteza gotowa!',
        name: `Przygotowano ${made} ${plural(made, 'próbkę', 'próbki', 'próbek')}`,
        desc: 'Odbierz je w Laboratorium atomów i połącz w modele.',
        icon: 'atom', type: 'ach', duration: 3600
      });
    }
  }
  function init() {
    injectSprite();
    ensureDaily(false);
    const offlineMade = syncIdle();
    const noticeState = ensureNotifications();
    const firstRunNotice = !noticeState.welcomeShown;
    if (firstRunNotice) ensureWelcomeNotification();
    saveState();
    initTable();
    updateSoundButton();
    updateTopbar();
    updateInboxUi();
    $$('[data-ach-total]').forEach(el => { el.textContent = String(ACHIEVEMENTS.length); });
    renderHome();
    renderDiscoverers();
    renderModes();
    renderFormulas();
    renderProgress();

    document.addEventListener('click', onDocumentClick);
    document.addEventListener('click', onMolClickCapture, true);
    document.addEventListener('pointerdown', onMolPointerDown, { passive: true });
    document.addEventListener('pointermove', onMolPointerMove, { passive: true });
    document.addEventListener('pointerup', onMolPointerEnd, { passive: true });
    document.addEventListener('pointercancel', onMolPointerEnd, { passive: true });
    document.addEventListener('input', onDocumentInput);
    document.addEventListener('keydown', onDocumentKeydown);
    document.addEventListener('submit', onDocumentSubmit);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('pagehide', () => { syncIdle(); saveState(); });
    window.addEventListener('beforeunload', () => { syncIdle(); saveState(); });
    window.setInterval(idleTick, 1000);

    const initial = window.location.hash.replace(/^#/, '');
    if (VALID_VIEWS.includes(initial) && initial !== 'game') {
      showView(initial, { keepHash: true, keepScroll: true });
    } else {
      showView('home', { keepHash: true, keepScroll: true });
    }
    if (!state.nickname) {
      renderNicknameModal({ firstRun: true });
      if (firstRunNotice) pendingWelcomeNotice = true;
    } else if (firstRunNotice) {
      window.setTimeout(deliverWelcomeNotice, 420);
    }
    if (offlineMade > 0) {
      pushNotification({
        title: 'Automatyczna synteza gotowa!',
        text: `Przygotowano ${offlineMade} ${plural(offlineMade, 'próbkę', 'próbki', 'próbek')} podczas Twojej nieobecności. Odbierz je w Laboratorium atomów i połącz w modele.`,
        icon: 'atom', tone: 'info', action: 'atoms', actionLabel: 'Odbierz próbki'
      });
      window.setTimeout(() => {
        showToast({
          title: 'Automatyczna synteza gotowa!',
          name: `Przygotowano ${offlineMade} ${plural(offlineMade, 'próbkę', 'próbki', 'próbek')}`,
          desc: 'Odbierz je w Laboratorium atomów i połącz w modele.',
          icon: 'atom', type: 'ach', duration: 3600
        });
      }, 900);
    }
  }

  function onDocumentSubmit(e) {
    const form = e.target;
    if (!(form instanceof Element)) return;
    if (form.matches('[data-nick-form]')) {
      e.preventDefault();
      submitNickname();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
