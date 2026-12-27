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

  const STORAGE_KEY = 'chemiomistrz.v1';
  const ROUND_LENGTH = 10;
  const ARCADE_TIME = 60;
  const DAILY_GOAL = 20;
  const ACHIEVEMENT_XP = 25;
  const VALID_VIEWS = ['home', 'table', 'modes', 'formulas', 'progress', 'game'];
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
  </svg>`;
  function injectSprite() {
    const root = $('#sprite-root');
    if (root) root.innerHTML = SPRITE;
  }
