import '@fontsource-variable/manrope';
import '@fontsource/instrument-serif/latin-ext-400.css';
import '@fontsource/instrument-serif/latin-ext-400-italic.css';
import '@fontsource/ibm-plex-mono/latin-ext-500.css';
import '@fontsource/ibm-plex-mono/latin-ext-600.css';
import 'flag-icons/css/flag-icons.min.css';
import './styles.css';

import countries from './data/countries.json';
import conflicts from './data/conflicts.json';
import riskZones from './data/risk.json';
import migrationData from './data/migration.json';
import snapshotMeta from './data/snapshot.json';
import { AtlasWarGlobe, RELIGION_COLORS, CONFLICT_FILL } from './globe.js';
import { RISK_LEVELS, RISK_LEVEL_ORDER, RISK_CONTEXT, riskFill, buildRiskIndex } from './risk.js';
import { createDailyReport } from './report.js';
import { buildTriviaContext, countryFacts } from './trivia.js';
import { buildAlerts, alertCounts, filterAlerts, alertItemHtml, alertNotificationText } from './alerts.js';
import {
  getRating, setRating, ratingWidgetHtml, syncRatingWidgets,
  getWatchedCountries, isWatched, toggleWatched, getReadAlerts, markAlertRead, markAlertsRead,
  areAlertsEnabled, setAlertsEnabled, getLastNotifiedAt, setLastNotifiedAt,
  getKnownAlertIds, setKnownAlertIds, sendSystemNotification, requestNotificationPermission,
} from './community.js';
import {
  SNAPSHOT_ISO, SNAPSHOT_LABEL, fmtInt, fmtDec1, fmtDec2, fmtPct, fmtPopFull, fmtPopShort, fmtAreaFull,
  fmtAreaShort, fmtDensity, fmtLife, fmtCasualtyRange, fmtSignedInt, fmtUsdShort, plural, conflictCountLabel,
  conflictBadgeLabel, conflictStartLong, conflictStartShort, conflictStartPhrase,
  conflictDuration, normalizeText, escapeHtml, icon, flagHtml, prefersReducedMotion,
} from './utils.js';

const APK_VERSION = '1.0.0';
const APK_FILE = `Atlas-War-${APK_VERSION}.apk`;
const APK_URL = `https://github.com/Mooreh-12/PlayGround/releases/download/atlas-war-v${APK_VERSION}/${APK_FILE}`;
const LOCATION_KEY = 'atlaswar.location.v1';
const isNativeApp = typeof window !== 'undefined' && !!window.AtlasWarNative;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const countryByCode = new Map(countries.map((c) => [c.cca3, c]));
const conflictById = new Map(conflicts.map((c) => [c.id, c]));
const riskById = new Map(riskZones.map((z) => [z.id, z]));
const riskIndex = buildRiskIndex(riskZones);
const migrationCountries = migrationData.countries || {};
const triviaContext = buildTriviaContext({
  countries, conflicts, migrationCountries, riskIndex, countryByCode, conflictById,
});

const populationRank = new Map(
  [...countries]
    .sort((a, b) => (b.population?.value || 0) - (a.population?.value || 0))
    .map((c, i) => [c.cca3, i + 1]),
);
const areaRank = new Map(
  [...countries]
    .sort((a, b) => (b.area || 0) - (a.area || 0))
    .map((c, i) => [c.cca3, i + 1]),
);

const INTENSITY_PL = {
  major: 'Wysoka intensywność',
  minor: 'Średnia intensywność',
  low: 'Niska intensywność',
};
const INTENSITY_SHORT = { major: 'Wysoka', minor: 'Średnia', low: 'Niska' };
const INTENSITY_RANK = { major: 0, minor: 1, low: 2 };
const REGION_ORDER = ['Europa', 'Azja', 'Afryka', 'Ameryka', 'Oceania'];

const state = {
  mode: 'religion',
  tab: 'conflicts',
  selected: 'POL',
  activeConflict: null,
  activeRisk: null,
  query: '',
  searchMatches: [],
  searchActive: 0,
  alertsFilter: 'all',
  userLat: null,
  userLng: null,
};

let globe = null;
let report = null;
let lastFocusBeforeModal = null;
let lastView = { lng: 19, lat: 52, zoom: 1 };
let alertsCache = [];
let alertsOpen = false;
let lastFocusBeforeAlerts = null;
let toastTimer = null;
let locating = false;

const els = {};
const mobileQuery = window.matchMedia('(max-width: 780px)');
const drawerQuery = window.matchMedia('(max-width: 1080px)');

/* ------------------------------------------------------------------ */
/*  Dane pomocnicze                                                    */
/* ------------------------------------------------------------------ */

const QUICK_ITEMS = [
  { kind: 'conflict', id: 'gaza', label: 'Gaza' },
  { kind: 'conflict', id: 'ukraine', label: 'Ukraina' },
  { kind: 'conflict', id: 'iran-2026', label: 'Iran' },
  { kind: 'conflict', id: 'sudan', label: 'Sudan' },
  { kind: 'risk', id: 'taiwan-strait', label: 'Tajwan' },
  { kind: 'country', id: 'POL', label: 'Polska' },
];

const countrySearchIndex = countries.map((c) => {
  const primary = normalizeText([c.name, c.official, c.capital, c.cca2, c.cca3].join(' '));
  const secondary = normalizeText([
    c.regionPl, c.subregionPl, ...(c.languages || []),
    ...(c.conflicts || []).map((id) => conflictById.get(id)?.title || ''),
  ].join(' '));
  return { item: c, primary, secondary, hay: `${primary} ${secondary}` };
});

const conflictSearchIndex = conflicts.map((k) => {
  const primary = normalizeText(k.title);
  const secondary = normalizeText([
    k.summary, INTENSITY_PL[k.intensity],
    ...k.sides.flat(),
    ...k.countries.map((code) => countryByCode.get(code)?.name || ''),
  ].join(' '));
  return { item: k, primary, secondary, hay: `${primary} ${secondary}` };
});

const riskSearchIndex = riskZones.map((z) => {
  const level = RISK_LEVELS[z.level] || RISK_LEVELS.watch;
  const primary = normalizeText(z.name);
  const secondary = normalizeText([
    z.summary, level.full, RISK_CONTEXT[z.context] || '',
    ...(z.drivers || []),
    ...(z.countries || []).map((code) => countryByCode.get(code)?.name || ''),
  ].join(' '));
  return { item: z, primary, secondary, hay: `${primary} ${secondary}` };
});

function queryTokens(q) {
  return normalizeText(q).split(' ').filter(Boolean);
}

function matchesTokens(hay, tokens) {
  return tokens.every((t) => hay.includes(t));
}

function filterCountries(q) {
  const tokens = queryTokens(q);
  if (!tokens.length) return countries;
  return countrySearchIndex.filter((x) => matchesTokens(x.hay, tokens)).map((x) => x.item);
}

function filterConflicts(q) {
  const tokens = queryTokens(q);
  if (!tokens.length) return conflicts;
  return conflictSearchIndex
    .filter((x) => matchesTokens(x.hay, tokens))
    .map((x) => x.item)
    .sort((a, b) => {
      const d = INTENSITY_RANK[a.intensity] - INTENSITY_RANK[b.intensity];
      return d || b.start.localeCompare(a.start);
    });
}

function filterRisks(q) {
  const tokens = queryTokens(q);
  if (!tokens.length) return riskIndex.zones;
  return riskSearchIndex
    .filter((x) => matchesTokens(x.hay, tokens))
    .map((x) => x.item)
    .sort((a, b) => (
      (RISK_LEVELS[a.level]?.rank ?? 9) - (RISK_LEVELS[b.level]?.rank ?? 9)
      || (b.score || 0) - (a.score || 0)
    ));
}

function scoreSearch(primary, secondary, tokens, qNorm) {
  const inPrimary = matchesTokens(primary, tokens);
  const inSecondary = !inPrimary && matchesTokens(secondary, tokens);
  if (!inPrimary && !inSecondary) return -1;
  const hay = inPrimary ? primary : secondary;
  const base = inPrimary ? 0 : 4;
  if (hay.startsWith(qNorm)) return base;
  const idx = hay.indexOf(qNorm);
  if (idx > 0) {
    // Trafienie na początku słowa (np. „Jonglei” w tytule) jest lepsze niż przypadkowy fragment („Tirana” – „Iran”).
    return hay[idx - 1] === ' ' ? base + 1 : base + 2;
  }
  // Tokeny pasują osobno (np. „wojna iran”), ale nie tworzą jednego ciągu.
  return base + 3;
}

function getSearchMatches(q) {
  const qNorm = normalizeText(q);
  const tokens = queryTokens(q);
  if (!tokens.length) return [];
  const cs = countrySearchIndex
    .map((x) => ({ ...x, score: scoreSearch(x.primary, x.secondary, tokens, qNorm) }))
    .filter((x) => x.score >= 0)
    .sort((a, b) => a.score - b.score || a.item.name.localeCompare(b.item.name, 'pl'))
    .slice(0, 6)
    .map((x, order) => ({ kind: 'country', item: x.item, score: x.score, order }));
  const ks = conflictSearchIndex
    .map((x) => ({ ...x, score: scoreSearch(x.primary, x.secondary, tokens, qNorm) }))
    .filter((x) => x.score >= 0)
    .sort((a, b) => a.score - b.score
      || INTENSITY_RANK[a.item.intensity] - INTENSITY_RANK[b.item.intensity]
      || b.item.start.localeCompare(a.item.start))
    .slice(0, 5)
    .map((x, order) => ({ kind: 'conflict', item: x.item, score: x.score, order }));
  const rs = riskSearchIndex
    .map((x) => ({ ...x, score: scoreSearch(x.primary, x.secondary, tokens, qNorm) }))
    .filter((x) => x.score >= 0)
    .sort((a, b) => a.score - b.score
      || (RISK_LEVELS[a.item.level]?.rank ?? 9) - (RISK_LEVELS[b.item.level]?.rank ?? 9)
      || b.item.score - a.item.score)
    .slice(0, 5)
    .map((x, order) => ({ kind: 'risk', item: x.item, score: x.score, order }));
  // Najlepsze dopasowanie trafia na górę listy – także wtedy, gdy jest to konflikt lub strefa ryzyka.
  // Przy równej trafności pierwszeństwo mają kraje (stabilne sortowanie).
  return [...cs, ...ks, ...rs].sort((a, b) => a.score - b.score || (a.kind === b.kind ? a.order - b.order : 0));
}

function currentConflict() {
  return state.activeConflict ? conflictById.get(state.activeConflict) : null;
}

function dominantProfileConflict(c) {
  if (!c.conflicts.length) return null;
  if (state.activeConflict && c.conflicts.includes(state.activeConflict)) return conflictById.get(state.activeConflict);
  return c.conflicts
    .map((id) => conflictById.get(id))
    .sort((a, b) => INTENSITY_RANK[a.intensity] - INTENSITY_RANK[b.intensity]
      || b.start.localeCompare(a.start))[0];
}

/* ------------------------------------------------------------------ */
/*  Globus i sterowanie                                                */
/* ------------------------------------------------------------------ */

function fmtLat(v) {
  return `${Math.abs(Math.round(v))}°${v >= 0 ? 'N' : 'S'}`;
}
function fmtLng(v) {
  return `${Math.abs(Math.round(v))}°${v >= 0 ? 'E' : 'W'}`;
}

function updateView(view) {
  lastView = view;
  els.coordLat.textContent = fmtLat(view.lat);
  els.coordLng.textContent = fmtLng(view.lng);
  const label = `${Math.round(view.zoom * 100)}%`;
  els.zoomMeta.textContent = label;
  els.zoomReadout.textContent = label;
  els.zoomInBtn.disabled = view.zoom >= 4.18;
  els.zoomOutBtn.disabled = view.zoom <= 0.83;
}

function updateZoom(zoom) {
  updateView({ ...lastView, zoom });
}

function syncRotateButton(enabled) {
  els.rotateBtn.setAttribute('aria-pressed', String(enabled));
  els.rotateBtn.classList.toggle('is-active', enabled);
  const text = enabled ? 'Zatrzymaj obrót globusa' : 'Włącz powolny obrót globusa';
  els.rotateBtn.setAttribute('aria-label', text);
  els.rotateBtn.title = text;
}

/* ------------------------------------------------------------------ */
/*  Lokalizacja użytkownika                                            */
/* ------------------------------------------------------------------ */

function readSavedLocation() {
  try {
    const data = JSON.parse(localStorage.getItem(LOCATION_KEY) || 'null');
    if (data && Number.isFinite(data.lat) && Number.isFinite(data.lng)
      && Math.abs(data.lat) <= 90 && Math.abs(data.lng) <= 180) return data;
  } catch { /* ignore */ }
  return null;
}

function saveLocation(lat, lng) {
  try {
    localStorage.setItem(LOCATION_KEY, JSON.stringify({ lat, lng, savedAt: new Date().toISOString() }));
  } catch { /* ignore */ }
}

function applyUserLocation(lat, lng, { center = true, zoom = 1.55, animate = true } = {}) {
  globe?.setUserLocation(lng, lat);
  if (center) globe?.flyTo([lng, lat], { zoom: Math.max(globe.zoom, zoom), duration: animate ? 1000 : 0 });
}

function locateUser({ manual = true } = {}) {
  if (locating) return;
  if (!Number.isFinite(state.userLat) && manual) { /* first attempt */ }
  const finish = (ok, lat, lng, reason = '') => {
    if (!locating) return;
    locating = false;
    els.locateBtn?.classList.remove('is-active');
    els.locateBtn?.removeAttribute('aria-busy');
    if (!ok) {
      if (manual) {
        const messages = {
          denied: 'Brak zgody na lokalizację. Zezwól na dostęp w ustawieniach przeglądarki lub aplikacji.',
          unsupported: 'To urządzenie nie udostępnia lokalizacji.',
          unavailable: 'Nie udało się ustalić lokalizacji. Spróbuj ponownie za chwilę.',
        };
        showToast(messages[reason] || messages.unavailable);
      }
      return;
    }
    state.userLat = lat;
    state.userLng = lng;
    saveLocation(lat, lng);
    applyUserLocation(lat, lng, { zoom: manual ? 1.9 : 1.5, animate: manual });
    if (manual) showToast('Mapa wyśrodkowana na Twojej lokalizacji.');
  };

  locating = true;
  els.locateBtn?.classList.add('is-active');
  els.locateBtn?.setAttribute('aria-busy', 'true');

  const native = window.AtlasWarNative;
  if (native && typeof native.requestLocation === 'function') {
    const timeout = setTimeout(() => finish(false, 0, 0, 'unavailable'), 14000);
    window.__atlasLocation = (ok, lat, lng) => {
      clearTimeout(timeout);
      delete window.__atlasLocation;
      finish(!!ok, Number(lat), Number(lng), 'unavailable');
    };
    try {
      native.requestLocation();
    } catch {
      clearTimeout(timeout);
      delete window.__atlasLocation;
      finish(false, 0, 0, 'unavailable');
    }
    return;
  }

  if (!navigator.geolocation) {
    finish(false, 0, 0, 'unsupported');
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => finish(true, pos.coords.latitude, pos.coords.longitude),
    (err) => {
      const reason = err?.code === 1 ? 'denied' : err?.code === 2 ? 'unavailable' : 'unavailable';
      finish(false, 0, 0, reason);
    },
    { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 },
  );
}

function initLocation() {
  const saved = readSavedLocation();
  if (saved) {
    state.userLat = saved.lat;
    state.userLng = saved.lng;
    applyUserLocation(saved.lat, saved.lng, { center: true, zoom: 1.5, animate: false });
    return;
  }
  if (navigator.permissions?.query) {
    navigator.permissions.query({ name: 'geolocation' }).then((status) => {
      if (status.state === 'granted') locateUser({ manual: false });
    }).catch(() => { /* API niedostępne */ });
  }
}

/* ------------------------------------------------------------------ */
/*  Toast                                                              */
/* ------------------------------------------------------------------ */

function showToast(message, duration = 3200) {
  if (!els.toast) return;
  clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add('is-visible');
  toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), duration);
}

function initGlobe() {
  globe = new AtlasWarGlobe({
    stageEl: els.stage,
    wrapEl: els.globeWrap,
    svgEl: els.globeSvg,
    tooltipEl: els.globeTooltip,
    countries,
    conflicts,
    riskZones,
    onCountrySelect: (code) => selectCountry(code, { focus: false, source: 'globe' }),
    onConflictSelect: (id) => selectConflict(id, { focus: false, source: 'globe' }),
    onRiskSelect: (id) => selectRisk(id, { focus: false, source: 'globe' }),
    onAutoRotateChange: syncRotateButton,
    onViewChange: updateView,
    onZoomChange: updateZoom,
  });
  globe.setMode(state.mode);
  globe.setSelected(state.selected, { moveToTop: true });
}

/* ------------------------------------------------------------------ */
/*  Legenda                                                            */
/* ------------------------------------------------------------------ */

function renderLegend() {
  let html = '';
  if (state.mode === 'religion') {
    const items = [
      ['christianity', 'Chrześcijaństwo'],
      ['islam', 'Islam'],
      ['buddhism', 'Buddyzm'],
      ['hinduism', 'Hinduizm'],
      ['judaism', 'Judaizm'],
      ['folk', 'Religie tradycyjne'],
      ['sikhism', 'Sikhizm'],
      ['none', 'Brak wyznania'],
      ['other', 'Inne'],
      ['unknown', 'Brak danych'],
    ];
    html = `
      <span class="legend-title">Religia dominująca</span>
      <div class="legend-items">
        ${items.map(([key, label]) => `
          <span class="legend-item"><i style="background:${RELIGION_COLORS[key]}"></i>${label}</span>
        `).join('')}
      </div>`;
  } else if (state.mode === 'political') {
    html = `
      <span class="legend-title">Widok polityczny</span>
      <div class="legend-items">
        <span class="legend-item"><i style="background:#2c5d62"></i>Państwa i terytoria z profilem</span>
        <span class="legend-item"><i style="background:#142f34"></i>Obszary bez profilu</span>
        <span class="legend-item"><i style="background:#ffb25c"></i>Wybrany kraj</span>
      </div>`;
  } else if (state.mode === 'risk') {
    html = `
      <span class="legend-title">Ryzyko konfliktu zbrojnego</span>
      <div class="legend-items">
        ${RISK_LEVEL_ORDER.map((level) => `<span class="legend-item"><i style="background:${riskFill(level)}"></i>${RISK_LEVELS[level].full}</span>`).join('')}
        <span class="legend-item"><i style="background:#1b3d42"></i>Poza oceną</span>
        <span class="legend-item"><i class="legend-dot legend-dot--risk" style="background:#ff8a72"></i>Strefa ryzyka</span>
      </div>`;
  } else {
    html = `
      <span class="legend-title">Konflikty zbrojne</span>
      <div class="legend-items">
        <span class="legend-item"><i style="background:${CONFLICT_FILL.major}"></i>Wysoka intensywność</span>
        <span class="legend-item"><i style="background:${CONFLICT_FILL.minor}"></i>Średnia</span>
        <span class="legend-item"><i style="background:${CONFLICT_FILL.low}"></i>Niska</span>
        <span class="legend-item"><i style="background:#1b3d42"></i>Brak aktywnego konfliktu</span>
        <span class="legend-item"><i class="legend-dot" style="background:#ff6b57"></i>Punkt zapalny</span>
      </div>`;
  }
  els.mapLegend.innerHTML = html;
}

/* ------------------------------------------------------------------ */
/*  Szybkie skróty                                                     */
/* ------------------------------------------------------------------ */

function renderQuickRow() {
  els.quickRow.innerHTML = QUICK_ITEMS.map((q) => {
    let active = false;
    let marker = '';
    let fullLabel = q.label;
    if (q.kind === 'conflict') {
      const c = conflictById.get(q.id);
      active = state.activeConflict === q.id;
      marker = `<i class="quick-dot quick-dot--${c.intensity}"></i>`;
      fullLabel = c.title;
    } else if (q.kind === 'risk') {
      const z = riskById.get(q.id);
      const level = RISK_LEVELS[z.level] || RISK_LEVELS.watch;
      active = state.activeRisk === q.id;
      marker = `<i class="quick-dot quick-dot--risk-${z.level}"></i>`;
      fullLabel = `${z.name} · ${level.full} · ${z.score}/100`;
    } else {
      const c = countryByCode.get(q.id);
      active = !state.activeConflict && !state.activeRisk && state.selected === q.id;
      marker = flagHtml(c.cca2, 'quick-flag');
    }
    return `<button type="button" class="quick-chip${active ? ' is-active' : ''}" data-quick-kind="${q.kind}" data-quick-id="${q.id}" aria-pressed="${active}" title="${escapeHtml(fullLabel)}">${marker}<span>${escapeHtml(q.label)}</span></button>`;
  }).join('');
}

/* ------------------------------------------------------------------ */
/*  Lewy panel: konflikty i kraje                                      */
/* ------------------------------------------------------------------ */

function metaParts(parts) {
  return parts
    .map((part) => `<span>${part}</span>`)
    .join('<i class="meta-sep" aria-hidden="true">·</i>');
}

function flagsStack(codes, max = 4) {
  const shown = codes.slice(0, max);
  const rest = codes.length - max;
  return `${shown.map((code) => `<span class="stack-flag">${flagHtml(countryByCode.get(code)?.cca2 || 'un')}</span>`).join('')}${rest > 0 ? `<span class="stack-more">+${rest}</span>` : ''}`;
}

function renderLeft() {
  const q = state.query;
  if (state.tab === 'conflicts') {
    const list = filterConflicts(q);
    const major = list.filter((c) => c.intensity === 'major').length;
    els.listMeta.innerHTML = q
      ? metaParts([`<strong>${list.length}</strong> ${plural(list.length, 'wynik', 'wyniki', 'wyników')} wśród konfliktów`])
      : metaParts([conflictCountLabel(conflicts.length), `${major} o wysokiej intensywności`]);
    if (!list.length) {
      els.leftList.innerHTML = emptyListHtml('Nie znaleziono konfliktów', 'Spróbuj innej nazwy kraju, strony konfliktu lub regionu.');
      return;
    }
    els.leftList.innerHTML = list.map((c) => {
      const primary = countryByCode.get(c.primary);
      const active = state.activeConflict === c.id;
      return `
        <button type="button" class="cf-item cf-item--${c.intensity}${active ? ' is-active' : ''}" data-conflict-id="${c.id}" aria-current="${active ? 'true' : 'false'}">
          <span class="cf-rail" aria-hidden="true"></span>
          <span class="cf-main">
            <span class="cf-top">
              <span class="cf-intensity"><i></i>${INTENSITY_SHORT[c.intensity]}</span>
              <span class="cf-duration">${escapeHtml(conflictStartShort(c))} · ${escapeHtml(conflictDuration(c))}</span>
            </span>
            <span class="cf-title">${escapeHtml(c.title)}</span>
            <span class="cf-bottom">
              <span class="cf-loc">${flagHtml(primary.cca2)}<span>${escapeHtml(primary.name)}</span></span>
              <span class="cf-flags" title="Strony: ${escapeHtml(c.countries.map((code) => countryByCode.get(code).name).join(', '))}">${flagsStack(c.countries)}</span>
            </span>
          </span>
        </button>`;
    }).join('');
  } else if (state.tab === 'countries') {
    const list = filterCountries(q);
    const withConflicts = list.filter((c) => c.conflicts.length).length;
    els.listMeta.innerHTML = q
      ? metaParts([`<strong>${list.length}</strong> ${plural(list.length, 'wynik', 'wyniki', 'wyników')} wśród 200 krajów`])
      : metaParts([`${list.length} ${plural(list.length, 'kraj', 'kraje', 'krajów')}`, `${withConflicts} z aktywnymi konfliktami`]);
    if (!list.length) {
      els.leftList.innerHTML = emptyListHtml('Nie znaleziono kraju', 'Sprawdź pisownię lub wyszukaj po stolicy albo kodzie ISO.');
      return;
    }
    const groups = new Map();
    for (const c of list) {
      const r = c.regionPl || 'Inne';
      if (!groups.has(r)) groups.set(r, []);
      groups.get(r).push(c);
    }
    const ordered = [...groups.keys()].sort((a, b) => {
      const ia = REGION_ORDER.indexOf(a);
      const ib = REGION_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    els.leftList.innerHTML = ordered.map((region) => `
      <div class="ct-group">
        <div class="ct-group-head">${escapeHtml(region)} <span>${groups.get(region).length}</span></div>
        ${groups.get(region).map((c) => {
          const selected = state.selected === c.cca3;
          return `
            <button type="button" class="ct-item${selected ? ' is-selected' : ''}" data-country-code="${c.cca3}" aria-current="${selected ? 'true' : 'false'}">
              <span class="ct-flag">${flagHtml(c.cca2)}</span>
              <span class="ct-main">
                <span class="ct-name">${escapeHtml(c.name)}</span>
                <span class="ct-sub">${escapeHtml(c.capital)} · ${escapeHtml(c.subregionPl)}</span>
              </span>
              <span class="ct-right">
                <span class="ct-pop">${c.population ? fmtPopShort(c.population.value) : 'b.d.'}</span>
                ${c.conflicts.length ? `<span class="ct-conflict" title="${conflictBadgeLabel(c.conflicts.length)}"><i></i>${c.conflicts.length}</span>` : ''}
              </span>
            </button>`;
        }).join('')}
      </div>`).join('');
  } else {
    const list = filterRisks(q);
    const high = list.filter((z) => z.level === 'high').length;
    els.listMeta.innerHTML = q
      ? metaParts([`<strong>${list.length}</strong> ${plural(list.length, 'wynik', 'wyniki', 'wyników')} wśród stref ryzyka`])
      : metaParts([`${list.length} ${plural(list.length, 'strefa ryzyka', 'strefy ryzyka', 'stref ryzyka')}`, `${high} o wysokim zagrożeniu`]);
    if (!list.length) {
      els.leftList.innerHTML = emptyListHtml('Nie znaleziono strefy ryzyka', 'Spróbuj nazwy regionu, kraju lub czynnika ryzyka (np. „Sahel”, „cieśnina”).');
      return;
    }
    els.leftList.innerHTML = list.map((z) => {
      const level = RISK_LEVELS[z.level] || RISK_LEVELS.watch;
      const primary = countryByCode.get(z.primary);
      const active = state.activeRisk === z.id;
      return `
        <button type="button" class="risk-item risk-item--${z.level}${active ? ' is-active' : ''}" data-risk-id="${z.id}" aria-current="${active ? 'true' : 'false'}">
          <span class="risk-rail" aria-hidden="true"></span>
          <span class="risk-main">
            <span class="risk-top">
              <span class="risk-level"><i></i>${escapeHtml(level.full)}</span>
              <span class="risk-score">${z.score}/100</span>
            </span>
            <span class="risk-title">${escapeHtml(z.name)}</span>
            <span class="risk-bottom">
              <span class="risk-loc">${flagHtml(primary.cca2)}<span>${escapeHtml(primary.name)}</span></span>
              <span class="risk-context">${escapeHtml(RISK_CONTEXT[z.context] || 'Strefa ryzyka')}</span>
            </span>
          </span>
        </button>`;
    }).join('');
  }
}

function emptyListHtml(title, text) {
  return `<div class="list-empty">
    <span class="list-empty-icon">${icon('search', 21)}</span>
    <strong>${escapeHtml(title)}</strong>
    <p>${escapeHtml(text)}</p>
  </div>`;
}

function syncQuickRowActive() {
  for (const chip of $$('.quick-chip', els.quickRow)) {
    const kind = chip.dataset.quickKind;
    const id = chip.dataset.quickId;
    const active = kind === 'conflict'
      ? state.activeConflict === id
      : kind === 'risk'
        ? state.activeRisk === id
        : !state.activeConflict && !state.activeRisk && state.selected === id;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  }
}

/* ------------------------------------------------------------------ */
/*  Wyszukiwarka                                                       */
/* ------------------------------------------------------------------ */

function renderSearchResults() {
  const q = state.query;
  if (!q) {
    els.searchResults.hidden = true;
    els.searchResults.innerHTML = '';
    els.searchInput.setAttribute('aria-expanded', 'false');
    return;
  }
  const matches = getSearchMatches(q);
  state.searchMatches = matches;
  if (!matches.length) {
    els.searchResults.innerHTML = `
      <div class="sr-empty">
        <span>${icon('search', 20)}</span>
        <strong>Brak wyników dla „${escapeHtml(q)}”</strong>
        <p>Spróbuj nazwy kraju, stolicy, ISO (np. PL), hasła konfliktu lub strefy ryzyka.</p>
      </div>`;
  } else {
    if (state.searchActive >= matches.length) state.searchActive = 0;
    const itemHtml = ({ kind, item, i }) => {
      if (kind === 'country') {
        return `
          <button type="button" class="sr-item${i === state.searchActive ? ' is-active' : ''}" data-search-index="${i}" role="option" aria-selected="${i === state.searchActive}">
            <span class="sr-flag">${flagHtml(item.cca2)}</span>
            <span class="sr-body">
              <strong>${escapeHtml(item.name)}</strong>
              <small>${escapeHtml(item.capital)} · ${escapeHtml(item.subregionPl)}</small>
            </span>
            <span class="sr-meta">${item.population ? fmtPopShort(item.population.value) : 'b.d.'}</span>
          </button>`;
      }
      const primary = countryByCode.get(item.primary);
      if (kind === 'risk') {
        const level = RISK_LEVELS[item.level] || RISK_LEVELS.watch;
        return `
          <button type="button" class="sr-item${i === state.searchActive ? ' is-active' : ''}" data-search-index="${i}" role="option" aria-selected="${i === state.searchActive}">
            <span class="sr-flag sr-flag--risk sr-flag--${item.level}" style="--rc:${level.color}">${flagHtml(primary.cca2)}</span>
            <span class="sr-body">
              <strong>${escapeHtml(item.name)}</strong>
              <small>${escapeHtml(primary.name)} · ${escapeHtml(level.full)} · ocena ${item.score}/100</small>
            </span>
            <span class="sr-meta sr-meta--risk">${escapeHtml(RISK_CONTEXT[item.context] || 'Ryzyko')}</span>
          </button>`;
      }
      return `
        <button type="button" class="sr-item${i === state.searchActive ? ' is-active' : ''}" data-search-index="${i}" role="option" aria-selected="${i === state.searchActive}">
          <span class="sr-flag sr-flag--conflict sr-flag--${item.intensity}">${flagHtml(primary.cca2)}</span>
          <span class="sr-body">
            <strong>${escapeHtml(item.title)}</strong>
            <small>${escapeHtml(primary.name)} · ${escapeHtml(conflictStartPhrase(item))} · ${INTENSITY_PL[item.intensity].toLowerCase()}</small>
          </span>
          <span class="sr-arrow">${icon('arrowUpRight', 14)}</span>
        </button>`;
    };
    const indexed = matches.map((m, i) => ({ ...m, i }));
    const kindMeta = { country: 'Kraje', conflict: 'Konflikty', risk: 'Strefy ryzyka' };
    const kinds = [...new Set(indexed.map((m) => m.kind))];
    const groups = kinds.map((kind) => ({
      kind,
      label: kindMeta[kind],
      matches: indexed.filter((m) => m.kind === kind),
    }));
    // Kolejność grup podąża za najlepszym dopasowaniem, żeby klawiatura i wzrok szły tym samym porządkiem.
    els.searchResults.innerHTML = groups.map((g) => `
      <div class="sr-group">
        <div class="sr-heading">${g.label} <span>${g.matches.length}</span></div>
        ${g.matches.map(itemHtml).join('')}
      </div>`).join('');
  }
  els.searchResults.hidden = false;
  els.searchInput.setAttribute('aria-expanded', 'true');
}

function syncSearchControls() {
  const hasValue = els.searchInput.value.length > 0;
  els.searchClear.hidden = !hasValue;
  els.searchKbd.hidden = hasValue;
}

function onSearchInput() {
  state.query = els.searchInput.value.trim();
  state.searchActive = 0;
  syncSearchControls();
  renderSearchResults();
  // Przy wpisywaniu wyników lista po lewej zawęża się równolegle.
  renderLeft();
  if (els.leftList) els.leftList.scrollTop = 0;
}

function resetSearch({ focus = false, keepList = false } = {}) {
  els.searchInput.value = '';
  state.query = '';
  state.searchActive = 0;
  state.searchMatches = [];
  els.searchResults.hidden = true;
  els.searchResults.innerHTML = '';
  els.searchInput.setAttribute('aria-expanded', 'false');
  syncSearchControls();
  if (!keepList) {
    renderLeft();
    els.leftList.scrollTop = 0;
  }
  if (focus) els.searchInput.focus();
}

function chooseSearchIndex(index) {
  const match = state.searchMatches[index];
  if (!match) return;
  els.searchInput.blur();
  resetSearch();
  if (match.kind === 'country') selectCountry(match.item.cca3, { focus: true, source: 'search' });
  else if (match.kind === 'risk') selectRisk(match.item.id, { focus: true, source: 'search' });
  else selectConflict(match.item.id, { focus: true, source: 'search' });
}

function moveSearchActive(delta) {
  const n = state.searchMatches.length;
  if (!n) return;
  state.searchActive = (state.searchActive + delta + n) % n;
  els.searchResults.innerHTML = '';
  renderSearchResults();
  const active = $('.sr-item.is-active', els.searchResults);
  active?.scrollIntoView({ block: 'nearest' });
}

/* ------------------------------------------------------------------ */
/*  Alerty o konfliktach, atakach i strefach ryzyka                    */
/* ------------------------------------------------------------------ */

function refreshAlertsCache() {
  const watched = getWatchedCountries();
  const read = getReadAlerts();
  alertsCache = buildAlerts({
    conflicts, riskZones, countryByCode, watched,
  }).map((a) => ({ ...a, read: read.has(a.id) }));
  return alertsCache;
}

function notificationSupported() {
  return isNativeApp || (typeof Notification !== 'undefined');
}

function notificationsActive() {
  if (!areAlertsEnabled()) return false;
  if (isNativeApp) return true;
  return typeof Notification !== 'undefined' && Notification.permission === 'granted';
}

function updateAlertsBadge() {
  if (!els.alertsBadge) return;
  const unread = alertsCache.filter((a) => !a.read).length;
  els.alertsBadge.hidden = unread === 0;
  els.alertsBadge.textContent = unread > 99 ? '99+' : String(unread);
  els.alertsBtn?.classList.toggle('has-unread', unread > 0);
}

function renderAlerts() {
  if (!els.alertsList) return;
  refreshAlertsCache();
  const watched = getWatchedCountries();
  const readSet = getReadAlerts();
  const counts = alertCounts(alertsCache, readSet, watched);
  const filters = [
    ['all', 'Wszystkie', counts.total],
    ['conflict', 'Konflikty', counts.conflicts],
    ['risk', 'Ryzyko', counts.risks],
    ['watched', 'Obserwowane', alertsCache.filter((a) => a.watched).length],
    ['unread', 'Nieprzeczytane', counts.unread],
  ];
  if (!filters.some(([key]) => key === state.alertsFilter)) state.alertsFilter = 'all';
  els.alertsFilters.innerHTML = filters.map(([key, label, count]) => `
    <button type="button" class="alerts-filter${state.alertsFilter === key ? ' is-active' : ''}"
      role="tab" aria-selected="${state.alertsFilter === key}" data-alerts-filter="${key}">
      ${escapeHtml(label)}<span>${count}</span>
    </button>`).join('');

  const unread = alertsCache.filter((a) => !a.read).length;
  const watchedUnread = alertsCache.filter((a) => a.watched && !a.read).length;
  els.alertsSummary.innerHTML = `
    <span><strong>${counts.unread}</strong> ${plural(counts.unread, 'nieprzeczytany alert', 'nieprzeczytane alerty', 'nieprzeczytanych alertów')}</span>
    <span>${counts.conflicts} ${plural(counts.conflicts, 'konflikt', 'konflikty', 'konfliktów')} · ${counts.risks} ${plural(counts.risks, 'strefa ryzyka', 'strefy ryzyka', 'stref ryzyka')}</span>
    ${watched.size ? `<span>Obserwujesz ${watched.size} ${plural(watched.size, 'kraj', 'kraje', 'krajów')}${watchedUnread ? ` · ${watchedUnread} nowych` : ''}</span>` : ''}`;

  let list = filterAlerts(alertsCache, state.alertsFilter);
  if (state.alertsFilter === 'unread') list = list.filter((a) => !a.read);
  if (!list.length) {
    els.alertsList.innerHTML = `
      <div class="alerts-empty">
        <span class="alerts-empty-icon">${icon(state.alertsFilter === 'unread' ? 'shieldCheck' : 'bell', 24)}</span>
        <strong>${state.alertsFilter === 'watched' ? 'Brak obserwowanych krajów' : state.alertsFilter === 'unread' ? 'Wszystko przeczytane' : 'Brak alertów w tym filtrze'}</strong>
        <p>${state.alertsFilter === 'watched'
          ? 'Otwórz profil kraju i kliknij „Obserwuj”, aby zobaczyć tu jego konflikty i strefy ryzyka.'
          : 'Alerty pojawiają się automatycznie, gdy w migawce danych jest nowy konflikt, atak lub podwyższone ryzyko eskalacji.'}</p>
      </div>`;
  } else {
    els.alertsList.innerHTML = list.map((a) => {
      const flagged = a.cca2 ? flagHtml(a.cca2) : '';
      return `
        <button type="button" class="alert-item alert-item--${a.level}${a.read ? ' is-read' : ''}" data-alert-id="${escapeHtml(a.id)}" data-alert-kind="${a.kind}">
          <span class="alert-rail" aria-hidden="true"></span>
          <span class="alert-main">
            <span class="alert-top">
              <span class="alert-type">${icon(a.kind === 'risk' ? 'crosshair' : a.type === 'attack' ? 'flame' : 'bell', 12)}${escapeHtml(a.badge)}</span>
              <span class="alert-date">${escapeHtml(a.dateLabel)}</span>
            </span>
            <span class="alert-title">${flagged ? `<span class="alert-flag">${flagged}</span>` : ''}${escapeHtml(a.title)}</span>
            <span class="alert-body">${escapeHtml(a.body)}</span>
            <span class="alert-foot">
              <span class="alert-meta">${escapeHtml(a.meta)}</span>
              ${a.watched ? '<span class="alert-watch">★ obserwowany</span>' : ''}
              <span class="alert-open">Pokaż ${icon('arrowUpRight', 11)}</span>
            </span>
          </span>
          ${a.read ? '' : '<i class="alert-unread" aria-label="Nieprzeczytane"></i>'}
        </button>`;
    }).join('');
  }

  const active = notificationsActive();
  els.alertsNotifyToggle?.setAttribute('aria-pressed', String(active));
  els.alertsNotifyToggle?.classList.toggle('is-on', active);
  const toggleLabel = els.alertsNotifyToggle?.querySelector('span:last-child');
  if (toggleLabel) toggleLabel.textContent = active ? 'Powiadomienia włączone' : 'Włącz powiadomienia';
  if (els.alertsNotifyToggle) {
    els.alertsNotifyToggle.disabled = !notificationSupported();
    els.alertsNotifyToggle.title = !notificationSupported()
      ? 'To urządzenie nie obsługuje powiadomień'
      : 'Powiadomienia systemowe o nowych konfliktach, atakach i eskalacjach';
  }
  if (els.alertsReadAll) els.alertsReadAll.disabled = unread === 0;
  if (els.alertsFoot) {
    const notified = getLastNotifiedAt();
    els.alertsFoot.innerHTML = `
      <span>${icon('info', 12)} Alerty wynikają z migawki z ${escapeHtml(SNAPSHOT_LABEL)} r. Powiadomienia systemowe działają, gdy aplikacja jest otwarta lub w tle na Androidzie.</span>
      ${notified ? `<span class="alerts-last">Ostatnie powiadomienie: ${escapeHtml(new Date(notified).toLocaleString('pl-PL'))}</span>` : ''}`;
  }
  updateAlertsBadge();
}

function openAlerts() {
  if (!els.alertsRoot || alertsOpen) return;
  lastFocusBeforeAlerts = document.activeElement;
  alertsOpen = true;
  refreshAlertsCache();
  renderAlerts();
  els.alertsRoot.hidden = false;
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => els.alertsPanel?.querySelector('.alerts-close')?.focus());
}

function closeAlerts() {
  if (!alertsOpen) return;
  alertsOpen = false;
  els.alertsRoot.hidden = true;
  document.body.classList.remove('modal-open');
  lastFocusBeforeAlerts?.focus?.();
  lastFocusBeforeAlerts = null;
}

async function toggleAlertNotifications() {
  if (notificationsActive()) {
    setAlertsEnabled(false);
    renderAlerts();
    showToast('Powiadomienia systemowe wyłączone.');
    return;
  }
  const permission = await requestNotificationPermission();
  if (permission !== 'granted') {
    setAlertsEnabled(false);
    renderAlerts();
    showToast('Brak zgody na powiadomienia. Włącz je w ustawieniach przeglądarki lub systemu.');
    return;
  }
  setAlertsEnabled(true);
  setKnownAlertIds({
    conflicts: alertsCache.filter((a) => a.kind === 'conflict').map((a) => a.id),
    risks: alertsCache.filter((a) => a.kind === 'risk').map((a) => a.id),
  });
  setLastNotifiedAt(new Date().toISOString());
  renderAlerts();
  sendSystemNotification(
    'Atlas War — alerty włączone',
    'Będziemy Cię informować o nowych konfliktach, atakach i eskalacjach ryzyka.',
    { tag: 'atlas-war-welcome', force: true },
  );
  showToast('Powiadomienia o konfliktach i atakach są włączone.');
}

function checkForNewAlerts() {
  refreshAlertsCache();
  const ids = {
    conflicts: alertsCache.filter((a) => a.kind === 'conflict').map((a) => a.id),
    risks: alertsCache.filter((a) => a.kind === 'risk').map((a) => a.id),
  };
  const known = getKnownAlertIds();
  const firstRun = known.conflicts === null && known.risks === null;
  if (firstRun) {
    setKnownAlertIds(ids);
    updateAlertsBadge();
    return;
  }
  const knownSet = new Set([...(known.conflicts || []), ...(known.risks || [])]);
  const newAlerts = alertsCache.filter((a) => !knownSet.has(a.id));
  if (newAlerts.length) {
    if (notificationsActive()) {
      const text = alertNotificationText(newAlerts);
      if (text) sendSystemNotification(text.title, text.body, { tag: 'atlas-war-new-alerts' });
      setLastNotifiedAt(new Date().toISOString());
    }
    showToast(`Nowe alerty: ${newAlerts.length}. Otwórz centrum alertów.`);
    setKnownAlertIds({
      conflicts: [...new Set([...(known.conflicts || []), ...ids.conflicts])],
      risks: [...new Set([...(known.risks || []), ...ids.risks])],
    });
  } else {
    setKnownAlertIds(ids);
  }
  updateAlertsBadge();
  if (alertsOpen) renderAlerts();
}

/* ------------------------------------------------------------------ */
/*  Profil kraju                                                       */
/* ------------------------------------------------------------------ */

function conicGradient(segments) {
  let acc = 0;
  const stops = segments.map((s) => {
    const from = acc * 3.6;
    acc += s.value;
    const to = acc * 3.6;
    return `${s.color} ${from.toFixed(2)}deg ${to.toFixed(2)}deg`;
  });
  return `conic-gradient(from -90deg, ${stops.join(', ')})`;
}

function metricHtml(label, iconName, value, unit, sub) {
  return `
    <div class="metric">
      <div class="metric-label">${icon(iconName, 13)}<span>${label}</span></div>
      <div class="metric-value">${value}${unit ? `<small>${unit}</small>` : ''}</div>
      <div class="metric-sub">${sub}</div>
    </div>`;
}

function profileConflictCard(c, isActive) {
  const startLong = conflictStartLong(c);
  const duration = conflictDuration(c);
  const sides = c.sides.map((side, i) => `
    <div class="side-row">
      <span class="side-key">${i === 0 ? 'A' : 'B'}</span>
      <div class="side-names">
        ${side.map((name) => `<span class="side-chip">${escapeHtml(name)}</span>`).join('')}
      </div>
    </div>`).join('<div class="vs-divider"><i></i><span>przeciwko</span><i></i></div>');

  const participants = c.countries.map((code) => {
    const p = countryByCode.get(code);
    const isPrimary = code === c.primary;
    return `<button type="button" class="country-chip${isPrimary ? ' is-primary' : ''}" data-select-country="${code}" title="Pokaż profil: ${escapeHtml(p.name)}">${flagHtml(p.cca2)}<span>${escapeHtml(p.name)}</span></button>`;
  }).join('');

  const cas = c.casualties;
  const casualtiesHtml = cas ? `
      <div class="conflict-casualties" title="${escapeHtml(cas.note || 'Szacunek redakcyjny liczby ofiar śmiertelnych.')}">
        <div class="cc-stat">
          <span class="cd-label">Ofiary od początku</span>
          <strong>≈ ${escapeHtml(fmtCasualtyRange(cas.totalMin, cas.totalMax))}</strong>
        </div>
        <div class="cc-stat">
          <span class="cd-label">Ofiary w ${cas.year || 2026} r.</span>
          <strong>≈ ${escapeHtml(fmtCasualtyRange(cas.yearMin, cas.yearMax))}</strong>
        </div>
        <span class="cc-est">szacunek</span>
      </div>` : '';

  return `
    <article class="conflict-card conflict-card--${c.intensity}${isActive ? ' is-active' : ''}" data-profile-conflict="${c.id}">
      <div class="conflict-top">
        <span class="intensity-badge intensity-badge--${c.intensity}"><i></i>${INTENSITY_PL[c.intensity]}</span>
        <button type="button" class="conflict-focus-btn" data-focus-conflict="${c.id}" title="Przenieś globus do obszaru konfliktu" aria-label="Pokaż konflikt na globusie: ${escapeHtml(c.title)}">
          ${icon('crosshair', 13)}<span>Pokaż na globusie</span>
        </button>
      </div>
      <h3 class="conflict-title">${escapeHtml(c.title)}</h3>
      <div class="conflict-date">
        <span class="conflict-date-icon">${icon('calendar', 16)}</span>
        <div class="conflict-date-text">
          <span class="cd-label">Początek konfliktu</span>
          <strong class="cd-value">${escapeHtml(startLong)}</strong>
        </div>
        <span class="conflict-duration" title="Czas trwania na 29 grudnia 2026 r.">trwa ${escapeHtml(duration)}</span>
      </div>${casualtiesHtml}
      <p class="conflict-summary">${escapeHtml(c.summary)}</p>
      <div class="conflict-sides">${sides}</div>
      <div class="conflict-foot">
        <div class="participants">
          <span class="foot-label">Uczestnicy</span>
          <div class="participant-chips">${participants}</div>
        </div>
        <a class="wiki-link" href="https://en.wikipedia.org/wiki/${encodeURIComponent(c.wiki)}" target="_blank" rel="noopener noreferrer">
          <span>Wikipedia (en)</span>${icon('arrowUpRight', 13)}
        </a>
      </div>
    </article>`;
}

function profileRiskCard(z, isActive) {
  const level = RISK_LEVELS[z.level] || RISK_LEVELS.watch;
  const primary = countryByCode.get(z.primary);
  const countries = (z.countries || []).map((code) => countryByCode.get(code)).filter(Boolean);
  const chips = countries.map((p) => `<button type="button" class="country-chip${p.cca3 === z.primary ? ' is-primary' : ''}" data-select-country="${p.cca3}" title="Pokaż profil: ${escapeHtml(p.name)}">${flagHtml(p.cca2)}<span>${escapeHtml(p.name)}</span></button>`).join('');
  const drivers = (z.drivers || []).map((d) => `<li>${escapeHtml(d)}</li>`).join('');
  const sources = (z.sources || []).map((src) => `<span class="risk-source">${escapeHtml(src)}</span>`).join('');
  return `
    <article class="risk-profile-card risk-profile-card--${z.level}${isActive ? ' is-active' : ''}" data-profile-risk="${z.id}">
      <div class="risk-profile-top">
        <span class="risk-level risk-level--${z.level}"><i></i>${escapeHtml(level.full)}</span>
        <span class="risk-profile-score">ocena <strong>${z.score}</strong>/100</span>
        <button type="button" class="conflict-focus-btn" data-focus-risk="${z.id}" title="Przenieś globus do strefy ryzyka" aria-label="Pokaż strefę ryzyka na globusie: ${escapeHtml(z.name)}">
          ${icon('crosshair', 13)}<span>Pokaż na globusie</span>
        </button>
      </div>
      <h3 class="risk-profile-title">${escapeHtml(z.name)}</h3>
      <p class="risk-profile-meta">${escapeHtml(RISK_CONTEXT[z.context] || 'Strefa ryzyka')} · ${escapeHtml(primary?.name || '')}</p>
      <p class="risk-profile-summary">${escapeHtml(z.summary || '')}</p>
      <div class="risk-drivers-wrap">
        <span class="foot-label">Czynniki ryzyka</span>
        <ul class="risk-drivers">${drivers}</ul>
      </div>
      <div class="risk-profile-foot">
        <div class="participants">
          <span class="foot-label">Kraje w strefie</span>
          <div class="participant-chips">${chips}</div>
        </div>
        <div class="risk-sources">
          <span class="foot-label">Źródła oceny</span>
          <div class="risk-source-list">${sources}</div>
        </div>
      </div>
    </article>`;
}

function renderProfile() {
  const c = countryByCode.get(state.selected);
  if (!c) return;

  const countryRisk = riskIndex.byCountry.get(c.cca3);
  const countryZones = countryRisk?.zones || [];
  const pop = c.population;
  const life = c.lifeExpectancy;
  const conflictList = [...c.conflicts]
    .map((id) => conflictById.get(id))
    .sort((a, b) => {
      if (state.activeConflict) {
        if (a.id === state.activeConflict) return -1;
        if (b.id === state.activeConflict) return 1;
      }
      return INTENSITY_RANK[a.intensity] - INTENSITY_RANK[b.intensity] || b.start.localeCompare(a.start);
    });

  const popSource = pop
    ? `${pop.source}${pop.source === 'Bank Światowy' ? `, ${pop.year}` : ''}`
    : '';
  const lifeNote = life != null && c.lifeYear ? ` · Długość życia: Bank Światowy, ${c.lifeYear}` : '';
  const populationNote = pop
    ? `Dane demograficzne: ${popSource}${lifeNote}.`
    : 'Brak danych demograficznych.';

  const segs = c.religion.segments;
  const top = segs[0];
  const relYear = c.religion.year ? `${c.religion.year}` : null;
  const relPill = relYear ? `spis / dane ${relYear}` : 'dane Factbook';
  const relNoteParts = [];
  if (c.religion.note) relNoteParts.push(c.religion.note);
  relNoteParts.push('Udziały dotyczą zgłoszonej przynależności religijnej i mogą nie obejmować całej populacji (np. obcokrajowców lub osób bez deklaracji).');

  const languages = c.languages.length ? c.languages.join(', ') : 'b.d.';
  const currency = c.currencies.length
    ? c.currencies.map((x) => `${x.code}${x.symbol ? ` (${x.symbol})` : ''}`).join(', ')
    : 'b.d.';

  const neighbors = (c.borders || [])
    .map((code) => countryByCode.get(code))
    .filter(Boolean)
    .sort((a, b) => a.name.localeCompare(b.name, 'pl'));

  const watched = isWatched(c.cca3);
  const facts = countryFacts(c, triviaContext);
  const mig = migrationCountries[c.cca3];

  const migCards = mig ? [
    mig.netMigration?.value != null ? {
      label: 'Saldo migracji',
      value: fmtSignedInt(mig.netMigration.value),
      unit: ' osób',
      sub: `${mig.netMigration.value >= 0 ? 'przewaga napływu' : 'przewaga odpływu'} nad odpływem · ${mig.netMigration.year}`,
    } : null,
    mig.migrantStock?.value != null ? {
      label: 'Imigranci (zasób)',
      value: fmtPopShort(mig.migrantStock.value),
      unit: '',
      sub: `${mig.migrantStockPct?.value != null ? `${fmtDec1(mig.migrantStockPct.value)}% ludności · ` : ''}${mig.migrantStock.year}`,
    } : null,
    mig.remittancesReceived?.value != null ? {
      label: 'Przekazy do kraju',
      value: fmtUsdShort(mig.remittancesReceived.value),
      unit: '',
      sub: `${mig.remittancesPctGdp?.value != null ? `${fmtDec1(mig.remittancesPctGdp.value)}% PKB · ` : ''}${mig.remittancesReceived.year}`,
    } : null,
  ].filter(Boolean) : [];

  const conflictsHtml = conflictList.length
    ? conflictList.map((k) => profileConflictCard(k, k.id === state.activeConflict)).join('')
    : `<div class="conflict-empty">
        <span class="conflict-empty-icon">${icon('shieldCheck', 25)}</span>
        <div>
          <strong>Brak aktywnych konfliktów w zestawieniu</strong>
          <p>Na dzień 29 grudnia 2026 r. Atlas War nie odnotowuje dla tego kraju trwającego konfliktu zbrojnego. Zestawienie obejmuje konflikty o udokumentowanym przebiegu i nie wyklucza przemocy sporadycznej ani przestępczości zorganizowanej.</p>
        </div>
      </div>`;

  const primaryNames = c.primaryConflicts.length
    ? `Ten kraj jest główną stroną ${c.primaryConflicts.length === 1 ? 'jednego konfliktu' : `${c.primaryConflicts.length} konfliktów`} w zestawieniu.`
    : (c.conflicts.length ? 'Kraj jest stroną lub terytorium objętym konfliktem, którego głównym obszarem jest inny kraj.' : '');

  els.profileScroll.innerHTML = `
    <article class="profile" data-profile-code="${c.cca3}">
      <header class="profile-hero">
        <div class="hero-top">
          <div class="hero-flag">${flagHtml(c.cca2)}</div>
          <div class="hero-actions">
            <button type="button" class="hero-watch-btn${watched ? ' is-active' : ''}" data-watch-toggle="${c.cca3}" aria-pressed="${watched}" title="${watched ? 'Przestań obserwować ten kraj' : 'Obserwuj ten kraj i jego alerty'}">
              ${icon('star', 15)}<span>${watched ? 'Obserwujesz' : 'Obserwuj'}</span>
            </button>
            <button type="button" class="hero-center-btn" data-center-selected title="Wyśrodkuj kraj na globusie" aria-label="Wyśrodkuj ${escapeHtml(c.name)} na globusie">
              ${icon('locate', 17)}
            </button>
          </div>
        </div>
        <div class="hero-region"><span>${escapeHtml(c.regionPl)}</span><i></i><span>${escapeHtml(c.subregionPl)}</span></div>
        <h1 class="hero-name">${escapeHtml(c.name)}</h1>
        <p class="hero-official">${escapeHtml(c.official)}</p>
        <div class="hero-tags">
          <span class="hero-tag">${c.unMember ? 'Członek ONZ' : 'Profil obserwowany'}</span>
          <span class="hero-tag hero-tag--mono">${c.cca3}</span>
          ${c.conflicts.length ? `<span class="hero-tag hero-tag--alert"><i></i>${conflictCountLabel(c.conflicts.length)}</span>` : `<span class="hero-tag"><i class="tag-ok"></i>brak konfliktów</span>`}
          ${countryRisk ? `<span class="hero-tag hero-tag--risk hero-tag--risk-${countryRisk.level}"><i></i>${escapeHtml(RISK_LEVELS[countryRisk.level].full)}</span>` : ''}
        </div>
      </header>

      <div class="profile-body">
        <section class="profile-section profile-stats" aria-label="Dane podstawowe">
          <div class="metrics-grid">
            ${metricHtml(
              'Ludność', 'pin',
              pop ? fmtPopFull(pop.value) : 'b.d.',
              '',
              pop ? `${populationRank.get(c.cca3)}. miejsce na świecie` : 'brak danych',
            )}
            ${metricHtml(
              'Powierzchnia', 'compass',
              fmtAreaFull(c.area),
              ' km²',
              `${areaRank.get(c.cca3)}. miejsce na świecie`,
            )}
            ${metricHtml(
              'Gęstość zaludnienia', 'list',
              c.density != null ? fmtDec1(c.density) : 'b.d.',
              c.density != null ? ' os./km²' : '',
              c.density != null ? 'ludność / powierzchnia' : 'brak danych',
            )}
            ${metricHtml(
              'Długość życia', 'shieldCheck',
              life != null ? fmtDec1(life) : 'b.d.',
              life != null ? ' lat' : '',
              life != null ? `Bank Światowy · ${c.lifeYear}` : 'brak danych',
            )}
          </div>
          <p class="data-source-note">${icon('info', 12)}<span>${escapeHtml(populationNote)}</span></p>

          <dl class="quick-facts">
            <div>
              <dt>Stolica</dt>
              <dd>${escapeHtml(c.capital)}</dd>
            </div>
            <div>
              <dt>Języki</dt>
              <dd>${escapeHtml(languages)}</dd>
            </div>
            <div>
              <dt>Waluta</dt>
              <dd>${escapeHtml(currency)}</dd>
            </div>
          </dl>
        </section>

        <section class="profile-section" aria-labelledby="migrationHeading" id="migrationSection">
          <div class="section-head">
            <div>
              <span class="eyebrow">Ruch ludności</span>
              <h2 id="migrationHeading">Migracje i przekazy</h2>
            </div>
            <span class="section-pill">${migCards.length ? 'World Bank' : 'brak danych'}</span>
          </div>
          ${migCards.length
            ? `<div class="migration-grid">
                 ${migCards.map((m) => `
                   <div class="migration-card">
                     <span class="migration-label">${escapeHtml(m.label)}</span>
                     <strong class="migration-value">${escapeHtml(m.value)}${m.unit ? `<small>${escapeHtml(m.unit)}</small>` : ''}</strong>
                     <span class="migration-sub">${escapeHtml(m.sub)}</span>
                   </div>`).join('')}
               </div>
               <p class="data-source-note">${icon('info', 12)}<span>Dane: ${escapeHtml(migrationData.source || 'World Bank Open Data')}. Migawka lokalna z ${escapeHtml(String(migrationData.generatedAt || '').slice(0, 10))}; wskaźniki pochodzą z różnych roczników. Saldo migracji obejmuje migrantów netto (imigracja minus emigracja), a zasób imigrantów to liczba osób urodzonych za granicą.</span></p>`
            : `<div class="conflict-empty">
                 <span class="conflict-empty-icon">${icon('plane', 25)}</span>
                 <div>
                   <strong>Brak danych migracyjnych</strong>
                   <p>Dla tego kraju lub terytorium World Bank nie publikuje wskaźników migracyjnych w bieżącej migawce.</p>
                 </div>
               </div>`}
        </section>

        <section class="profile-section" aria-labelledby="religionHeading">
          <div class="section-head">
            <div>
              <span class="eyebrow">Społeczeństwo</span>
              <h2 id="religionHeading">Religia i wyznania</h2>
            </div>
            <span class="section-pill">${relPill}</span>
          </div>
          <div class="religion-layout">
            <div class="religion-donut" style="background:${conicGradient(segs)}" role="img" aria-label="Struktura wyznaniowa: ${segs.map((s) => `${s.label} ${fmtPct(s.value)}`).join(', ')}">
              <div class="donut-hole">
                <strong>${fmtPct(top.value)}</strong>
                <span>${escapeHtml(top.label)}</span>
              </div>
            </div>
            <ul class="religion-legend">
              ${segs.map((s) => `
                <li>
                  <i style="background:${s.color}"></i>
                  <span class="rel-name">${escapeHtml(s.label)}</span>
                  <span class="rel-value">${fmtPct(s.value)}</span>
                </li>`).join('')}
            </ul>
          </div>
          <p class="section-note">${escapeHtml(relNoteParts.join(' '))}</p>
        </section>

        <section class="profile-section" aria-labelledby="cultureHeading">
          <div class="section-head">
            <div>
              <span class="eyebrow">Tożsamość</span>
              <h2 id="cultureHeading">Kultura i społeczeństwo</h2>
            </div>
          </div>
          <p class="culture-text">${escapeHtml(c.culture)}</p>
          ${neighbors.length ? `
            <div class="neighbors">
              <span class="neighbors-label">Sąsiedzi</span>
              <div class="neighbor-chips">
                ${neighbors.map((n) => `<button type="button" class="neighbor-chip" data-select-country="${n.cca3}">${flagHtml(n.cca2)}<span>${escapeHtml(n.name)}</span></button>`).join('')}
              </div>
            </div>` : ''}
        </section>

        <section class="profile-section" aria-labelledby="factsHeading" id="factsSection">
          <div class="section-head">
            <div>
              <span class="eyebrow">Ciekawostki</span>
              <h2 id="factsHeading">Co warto wiedzieć</h2>
            </div>
            <span class="section-pill">${facts.length} ${plural(facts.length, 'fakt', 'fakty', 'faktów')}</span>
          </div>
          <ul class="facts-list">
            ${facts.map((f) => `
              <li class="fact-item">
                <span class="fact-icon">${icon(f.icon, 15)}</span>
                <div>
                  <span class="fact-label">${escapeHtml(f.label)}</span>
                  <p class="fact-text">${escapeHtml(f.text)}</p>
                </div>
              </li>`).join('')}
          </ul>
        </section>

        <section class="profile-section" aria-labelledby="conflictHeading" id="conflictSection">
          <div class="section-head">
            <div>
              <span class="eyebrow">Bezpieczeństwo</span>
              <h2 id="conflictHeading">Konflikty zbrojne</h2>
            </div>
            ${c.conflicts.length
              ? `<span class="section-pill section-pill--alert"><i></i>${conflictBadgeLabel(c.conflicts.length)}</span>`
              : `<span class="section-pill section-pill--ok">stan: 29.12.2026</span>`}
          </div>
          ${primaryNames ? `<p class="section-intro">${escapeHtml(primaryNames)}</p>` : ''}
          <div class="conflict-list">
            ${conflictsHtml}
          </div>
        </section>

        <section class="profile-section" aria-labelledby="riskHeading" id="riskSection">
          <div class="section-head">
            <div>
              <span class="eyebrow">Zagrożenie</span>
              <h2 id="riskHeading">Ryzyko konfliktu zbrojnego</h2>
            </div>
            ${countryRisk
              ? `<span class="section-pill risk-pill risk-pill--${countryRisk.level}"><i></i>${escapeHtml(RISK_LEVELS[countryRisk.level].short)} · ${countryRisk.score}/100</span>`
              : '<span class="section-pill">poza oceną</span>'}
          </div>
          ${countryZones.length
            ? `<p class="section-intro">Kraj występuje w ${countryZones.length} ${plural(countryZones.length, 'strefie ryzyka', 'strefach ryzyka', 'strefach ryzyka')} konfliktu zbrojnego. Ocena 0–100 jest redakcyjnym podsumowaniem czynników strukturalnych, a nie prognozą.</p>
               <div class="risk-profile-list">${countryZones.map((z) => profileRiskCard(z, z.id === state.activeRisk)).join('')}</div>`
            : `<div class="conflict-empty">
                <span class="conflict-empty-icon">${icon('shieldCheck', 25)}</span>
                <div>
                  <strong>Kraj poza oceną ryzyka</strong>
                  <p>W tym zestawieniu nie wskazano strefy podwyższonego ryzyka konfliktu zbrojnego obejmującej ten kraj. Brak oceny nie oznacza braku zagrożeń ani napięć wewnętrznych.</p>
                </div>
              </div>`}
        </section>

        <section class="profile-section sources-section" aria-labelledby="sourcesHeading">
          <div class="section-head">
            <div>
              <span class="eyebrow">Przejrzystość</span>
              <h2 id="sourcesHeading">Źródła i zastrzeżenia</h2>
            </div>
          </div>
          <ul class="sources-list">
            <li><strong>Ludność i długość życia</strong> – Bank Światowy (World Development Indicators), najnowsze dostępne roczniki; dla małych terytoriów spisy powszechne lub szacunki urzędowe wskazane przy liczbie.</li>
            <li><strong>Religie</strong> – CIA World Factbook oraz spisy krajowe; udziały mogą być zaokrąglone, a kategorie „inne” i „brak danych” obejmują różne grupy.</li>
            <li><strong>Nazwy, stolice, powierzchnia, języki</strong> – world-countries, Wikidata, Natural Earth; nazwy polskie zweryfikowano ręcznie.</li>
            <li><strong>Konflikty i ofiary</strong> – opracowanie redakcyjne na podstawie doniesień prasowych, raportów ONZ, ACLED i haseł Wikipedii; daty rozpoczęcia, strony konfliktu i przybliżone zakresy ofiar śmiertelnych według stanu na ${SNAPSHOT_LABEL} r. Liczby ofiar są szacunkami i mogą być niepełne.</li>
            <li><strong>Strefy ryzyka konfliktu</strong> – redakcyjna ocena 0–100 na podstawie napięć politycznych, obecności grup zbrojnych, sporów terytorialnych i historii przemocy (m.in. ONZ, ACLED, International Crisis Group, doniesienia prasowe). Nie jest to oficjalny wskaźnik ani prognoza.</li>
            <li><strong>Migracje i przekazy pieniężne</strong> – World Bank Open Data: WDI, UN DESA oraz IMF Balance of Payments (wskaźniki SM.POP.NETM, SM.POP.TOTL, SM.POP.TOTL.ZS, BX.TRF.PWKR.CD.DT, BX.TRF.PWKR.DT.GD.ZS), lokalna migawka z ${escapeHtml(String(migrationData.generatedAt || '').slice(0, 10))} r.</li>
          </ul>
          <div class="snapshot-box">
            <span class="snapshot-mark">${icon('calendar', 15)}</span>
            <div>
              <strong>Migawka danych: ${SNAPSHOT_LABEL} r.</strong>
              <p>Liczby ludności i wskaźniki społeczne pochodzą z różnych lat (najczęściej 2021–2025). Ocena intensywności konfliktów i stref ryzyka jest redakcyjna, a zestawienie nie jest wyczerpującą listą wszystkich aktów przemocy na świecie.</p>
            </div>
          </div>
          <div class="profile-rating">
            ${ratingWidgetHtml(`country:${c.cca3}`, { label: 'Oceń ten profil kraju', hint: 'Twoja ocena zostaje na tym urządzeniu' })}
          </div>
        </section>
      </div>
    </article>`;

  els.profileScroll.scrollTop = 0;
}

/* ------------------------------------------------------------------ */
/*  Wybór kraju i konfliktu                                            */
/* ------------------------------------------------------------------ */

function isMobile() {
  return mobileQuery.matches;
}

function revealInProfile(selector) {
  if (isMobile()) {
    const target = selector ? $(selector, els.profileScroll) : els.profilePanel;
    if (!target) return;
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    return;
  }
  const scroller = els.profileScroll;
  if (!selector) {
    scroller.scrollTop = 0;
    return;
  }
  const el = $(selector, scroller);
  if (!el) return;
  const top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 16;
  scroller.scrollTop = Math.max(0, top);
}

function selectCountry(code, { focus = true, source = 'ui' } = {}) {
  const c = countryByCode.get(code);
  if (!c) return;
  state.selected = code;
  state.activeConflict = null;
  state.activeRisk = null;
  globe?.setActiveConflict(null);
  globe?.setActiveRisk(null);
  globe?.setSelected(code, { moveToTop: true });
  if (focus) {
    globe?.focusOn(code, { zoom: Math.max(globe.zoom, 1.28) });
  }
  renderProfile();
  renderLeft();
  syncQuickRowActive();
  closeDrawer();
  revealInProfile(null);
  els.profilePanel.setAttribute('aria-label', `Profil kraju: ${c.name}`);
}

function selectConflict(id, { focus = true, source = 'ui' } = {}) {
  const conf = conflictById.get(id);
  if (!conf) return;
  state.activeConflict = id;
  state.activeRisk = null;
  state.selected = conf.primary;
  globe?.setActiveRisk(null);
  globe?.setSelected(conf.primary, { moveToTop: true });
  globe?.setActiveConflict(id);
  if (state.mode === 'risk') setMode('conflict');
  if (focus) globe?.focusConflict(conf);
  renderProfile();
  renderLeft();
  syncQuickRowActive();
  closeDrawer();
  const selector = `[data-profile-conflict="${id}"]`;
  revealInProfile(selector);
  els.profilePanel.setAttribute('aria-label', `Profil kraju: ${countryByCode.get(conf.primary).name}, aktywny konflikt: ${conf.title}`);
}

function selectRisk(id, { focus = true, source = 'ui' } = {}) {
  const zone = riskById.get(id);
  if (!zone) return;
  state.activeRisk = id;
  state.activeConflict = null;
  state.selected = zone.primary;
  globe?.setActiveConflict(null);
  globe?.setSelected(zone.primary, { moveToTop: true });
  globe?.setActiveRisk(id);
  if (state.mode !== 'risk') setMode('risk');
  if (focus) globe?.focusRisk(zone);
  renderProfile();
  renderLeft();
  syncQuickRowActive();
  closeDrawer();
  const selector = `[data-profile-risk="${id}"]`;
  revealInProfile(selector);
  els.profilePanel.setAttribute('aria-label', `Profil kraju: ${countryByCode.get(zone.primary)?.name || ''}, strefa ryzyka: ${zone.name}`);
}

function setMode(mode) {
  if (!['religion', 'political', 'conflict', 'risk'].includes(mode)) return;
  state.mode = mode;
  globe?.setMode(mode);
  for (const btn of $$('.mode-btn')) {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
  renderLegend();
}

function setTab(tab) {
  if (!['conflicts', 'countries', 'risk'].includes(tab)) return;
  state.tab = tab;
  for (const btn of $$('.tab')) {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  }
  if (tab === 'risk' && state.mode !== 'risk') setMode('risk');
  renderLeft();
  els.leftList.scrollTop = 0;
}

/* ------------------------------------------------------------------ */
/*  Szafka (mobile / tablet)                                           */
/* ------------------------------------------------------------------ */

function openDrawer() {
  els.leftPanel.classList.add('is-open');
  els.drawerBackdrop.classList.add('is-visible');
  els.drawerBtn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('drawer-open');
}

function closeDrawer() {
  if (!els.leftPanel.classList.contains('is-open')) return;
  els.leftPanel.classList.remove('is-open');
  els.drawerBackdrop.classList.remove('is-visible');
  els.drawerBtn.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('drawer-open');
}

/* ------------------------------------------------------------------ */
/*  Modal metodologii                                                  */
/* ------------------------------------------------------------------ */

const ABOUT_HTML = `
  <div class="modal-backdrop" data-close-modal></div>
  <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="aboutTitle" tabindex="-1">
    <button type="button" class="modal-close" data-close-modal aria-label="Zamknij okno metodologii">${icon('x', 19)}</button>
    <div class="modal-scroll">
      <span class="eyebrow">O atlasie</span>
      <h2 id="aboutTitle">Jak powstaje <em>Atlas War</em></h2>
      <p class="modal-lead">Atlas War to interaktywny atlas 200 krajów i terytoriów. Łączy dane demograficzne, strukturę wyznaniową, migracje i przekazy pieniężne, ciekawostki, krótkie portrety kulturowe, przegląd trwających konfliktów zbrojnych oraz mapę stref zagrożonych wybuchem lub eskalacją konfliktu – w jednym, czytelnym widoku globusa.</p>

      <div class="modal-stats">
        <div><strong>${countries.length}</strong><span>profili krajów</span></div>
        <div><strong>${conflicts.length}</strong><span>${plural(conflicts.length, 'aktywny konflikt', 'aktywne konflikty', 'aktywnych konfliktów')}</span></div>
        <div><strong>${riskZones.length}</strong><span>${plural(riskZones.length, 'strefa ryzyka', 'strefy ryzyka', 'stref ryzyka')} konfliktu</span></div>
        <div><strong>29.12.2026</strong><span>data migawki</span></div>
      </div>

      <a class="modal-download" href="${APK_URL}" target="_blank" rel="noopener noreferrer">
        <span class="modal-download-icon">${icon('download', 18)}</span>
        <span class="modal-download-text">
          <strong>Pobierz Atlas War na Androida (APK)</strong>
          <small>Wersja ${APK_VERSION} · 1,9 MB · podpisany plik · Android 7.0+ · GitHub Releases</small>
        </span>
        ${icon('arrowUpRight', 15)}
      </a>

      <h3>Zakres danych</h3>
      <p>Zestawienie obejmuje 193 państwa członkowskie ONZ oraz siedem profili obserwowanych: Watykan, Palestynę, Tajwan, Kosowo, Wyspy Cooka, Niue i Saharę Zachodnią. Dla każdego kraju podajemy najnowsze dostępne dane; ich roczniki różnią się w zależności od źródła. Oprócz ${conflicts.length} aktywnych konfliktów atlas wskazuje ${riskZones.length} stref ryzyka konfliktu zbrojnego – miejsc, w których napięcia, obecność grup zbrojnych lub spory terytorialne mogą doprowadzić do wybuchu albo eskalacji walk.</p>

      <h3>Metodyka i źródła</h3>
      <ul class="modal-list">
        <li><strong>Ludność i długość życia</strong> – World Bank Open Data (WDI). Dla Wysp Cooka, Niue, Tajwanu, Watykanu i Sahary Zachodniej użyto spisów powszechnych lub szacunków urzędowych; są one oznaczone w profilu.</li>
        <li><strong>Struktura wyznaniowa</strong> – CIA World Factbook, uzupełniony najnowszymi spisami krajowymi. Udziały procentowe są normalizowane do 100%, a przypadki niepełnych lub nieprocentowych danych opisano w notce pod wykresem.</li>
        <li><strong>Nazwy, stolice, powierzchnia, języki, waluty</strong> – pakiet world-countries, Wikidata oraz geometria Natural Earth (world-atlas). Polskie nazwy i stolice zostały zweryfikowane ręcznie pod kątem błędnych tłumaczeń.</li>
        <li><strong>Konflikty i ofiary</strong> – opracowanie redakcyjne na podstawie bieżących doniesień prasowych, raportów organizacji międzynarodowych (ONZ, ACLED) i haseł Wikipedii. Podajemy datę rozpoczęcia, strony, obszar, zwięzły opis oraz przybliżone zakresy ofiar śmiertelnych – od początku konfliktu i w 2026 r. Są to szacunki obarczone dużą niepewnością, często niepełne, a sumy różnych konfliktów mogą się nakładać (np. gdy kraj jest stroną kilku starć).</li>
        <li><strong>Strefy ryzyka konfliktu</strong> – ocena redakcyjna w skali 0–100 i trzy poziomy (wysokie, podwyższone, obserwowane). Czynniki obejmują napięcia polityczne, obecność grup zbrojnych, spory terytorialne, historię przemocy i ryzyko eskalacji regionalnej. Opracowanie na podstawie ONZ, ACLED, International Crisis Group i doniesień prasowych; nie jest to oficjalny wskaźnik ani prognoza.</li>
        <li><strong>Migracje i przekazy pieniężne</strong> – World Bank Open Data (WDI, UN DESA, IMF Balance of Payments): saldo migracji, zasób imigrantów, udział imigrantów w ludności oraz przekazy pieniężne w USD i jako procent PKB. Dane pochodzą z lokalnej migawki i różnych roczników.</li>
        <li><strong>Kultura i ciekawostki</strong> – syntetyczne notki redakcyjne opisujące dziedzictwo, języki, religię i praktyki społeczne oraz ciekawostki wyliczane z danych profilu (rangi, porównania regionalne, migracje). Mają charakter wprowadzający, a nie wyczerpującego opracowania.</li>
      </ul>

      <h3>Alerty, oceny i obserwowane kraje</h3>
      <p>Centrum alertów zbiera informacje o konfliktach zbrojnych, atakach i strefach podwyższonego ryzyka wynikające z migawki danych. Możesz obserwować wybrane kraje, aby ich alerty były wyróżniane, oznaczać alerty jako przeczytane oraz włączyć powiadomienia systemowe (Web Notifications lub natywne w aplikacji Android). Oceny profili i raportu oraz lista obserwowanych krajów są zapisywane wyłącznie lokalnie na Twoim urządzeniu.</p>

      <h3>Raport dnia</h3>
      <p>Przycisk <strong>Raport dnia</strong> otwiera dzienny zestaw statystyk: liczbę i intensywność konfliktów, ludność krajów nimi objętych, szacunki ofiar i wskaźniki dzienne, statystyki krajów, rozkład regionalny, dekadowy i wyznaniowy, ocenę stref ryzyka oraz konflikt dnia. Raport przelicza się automatycznie codziennie o ${snapshotMeta.refreshHour || '06:00'} czasu lokalnego i przy każdym ponownym otwarciu. Dane bazowe pozostają migawką z ${SNAPSHOT_LABEL} r. – raport nie pobiera danych na żywo.</p>

      <h3>Jak czytać globus</h3>
      <div class="modal-how">
        <div><span class="how-icon">${icon('mouse', 18)}</span><p><strong>Obrót i zoom</strong> – przeciągnij globus, użyj kółka myszy, gestu szczypania lub strzałek i klawiszy <kbd>+</kbd> / <kbd>−</kbd>. Klawisz <kbd>0</kbd> wraca do wybranego kraju.</p></div>
        <div><span class="how-icon">${icon('compass', 18)}</span><p><strong>Cztery tryby</strong> – „Religie” koloruje kraje według religii dominującej, „Państwa” to klasyczny widok polityczny, „Konflikty” pokazuje intensywność starć i punkty zapalne, a „Zagrożenia” – strefy ryzyka konfliktu zbrojnego.</p></div>
        <div><span class="how-icon">${icon('search', 18)}</span><p><strong>Wyszukiwanie</strong> – wpisz nazwę kraju, stolicę, kod ISO lub hasło konfliktu. Klawisz <kbd>/</kbd> ustawia kursor w polu wyszukiwania.</p></div>
        <div><span class="how-icon">${icon('flame', 18)}</span><p><strong>Punkty zapalne i strefy ryzyka</strong> – pulsujące znaczniki konfliktów oraz diamenty stref ryzyka prowadzą do kart w profilu kraju. Kliknięcie znacznika lub wpisu na liście otwiera właściwy kraj i podświetla konflikt albo strefę.</p></div>
      </div>

      <h3>Ograniczenia</h3>
      <p>Atlas nie jest wyczerpującą listą przemocy na świecie: obejmuje konflikty zbrojne i zorganizowaną przemoc, dla których da się wskazać strony i początek starcia. Niska intensywność nie oznacza braku ofiar. Granice na globusie mają charakter poglądowy, a niektóre terytoria sporne są pokazywane zgodnie z geometrią Natural Earth. Dane nie służą do podejmowania decyzji humanitarnych ani prawnych.</p>

      <div class="modal-sources">
        <a href="https://data.worldbank.org/" target="_blank" rel="noopener noreferrer">World Bank Open Data ${icon('arrowUpRight', 12)}</a>
        <a href="https://www.cia.gov/the-world-factbook/" target="_blank" rel="noopener noreferrer">CIA World Factbook ${icon('arrowUpRight', 12)}</a>
        <a href="https://www.wikidata.org/" target="_blank" rel="noopener noreferrer">Wikidata ${icon('arrowUpRight', 12)}</a>
        <a href="https://acleddata.com/" target="_blank" rel="noopener noreferrer">ACLED ${icon('arrowUpRight', 12)}</a>
        <a href="https://www.crisisgroup.org/" target="_blank" rel="noopener noreferrer">Crisis Group ${icon('arrowUpRight', 12)}</a>
        <a href="https://www.un.org/" target="_blank" rel="noopener noreferrer">ONZ ${icon('arrowUpRight', 12)}</a>
        <a href="https://github.com/mledoze/countries" target="_blank" rel="noopener noreferrer">world-countries ${icon('arrowUpRight', 12)}</a>
        <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth ${icon('arrowUpRight', 12)}</a>
        <a href="https://en.wikipedia.org/" target="_blank" rel="noopener noreferrer">Wikipedia (en) ${icon('arrowUpRight', 12)}</a>
      </div>
      <p class="modal-signoff">Atlas War · Atlas świata i konfliktów · migawka danych z ${SNAPSHOT_LABEL} r.</p>
    </div>
  </div>`;

function openModal() {
  lastFocusBeforeModal = document.activeElement;
  els.aboutModal.innerHTML = ABOUT_HTML;
  els.aboutModal.hidden = false;
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => {
    const card = $('.modal-card', els.aboutModal);
    card?.focus();
  });
}

function closeModal() {
  if (els.aboutModal.hidden) return;
  els.aboutModal.hidden = true;
  els.aboutModal.innerHTML = '';
  document.body.classList.remove('modal-open');
  lastFocusBeforeModal?.focus?.();
}

/* ------------------------------------------------------------------ */
/*  Zdarzenia                                                          */
/* ------------------------------------------------------------------ */

function bindEvents() {
  // Tryby i legenda
  for (const btn of $$('.mode-btn')) {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  }

  // Zakładki listy
  for (const btn of $$('.tab')) {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  }

  // Lista po lewej
  els.leftList.addEventListener('click', (e) => {
    const cf = e.target.closest('[data-conflict-id]');
    if (cf) {
      selectConflict(cf.dataset.conflictId, { focus: true, source: 'list' });
      return;
    }
    const rz = e.target.closest('[data-risk-id]');
    if (rz) {
      selectRisk(rz.dataset.riskId, { focus: true, source: 'list' });
      return;
    }
    const ct = e.target.closest('[data-country-code]');
    if (ct) selectCountry(ct.dataset.countryCode, { focus: true, source: 'list' });
  });

  // Szybkie skróty
  els.quickRow.addEventListener('click', (e) => {
    const chip = e.target.closest('.quick-chip');
    if (!chip) return;
    resetSearch({ keepList: true });
    if (chip.dataset.quickKind === 'conflict') selectConflict(chip.dataset.quickId, { focus: true, source: 'quick' });
    else if (chip.dataset.quickKind === 'risk') selectRisk(chip.dataset.quickId, { focus: true, source: 'quick' });
    else selectCountry(chip.dataset.quickId, { focus: true, source: 'quick' });
  });

  // Wyszukiwarka
  els.searchInput.addEventListener('input', onSearchInput);
  els.searchInput.addEventListener('focus', () => {
    if (state.query) renderSearchResults();
  });
  els.searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveSearchActive(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveSearchActive(-1);
    } else if (e.key === 'Enter') {
      if (state.query) {
        e.preventDefault();
        chooseSearchIndex(state.searchMatches.length ? Math.max(0, Math.min(state.searchActive, state.searchMatches.length - 1)) : -1);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (state.query) {
        resetSearch();
      } else {
        els.searchInput.blur();
      }
    }
  });
  els.searchClear.addEventListener('click', () => {
    resetSearch({ focus: true });
  });
  els.searchResults.addEventListener('click', (e) => {
    const item = e.target.closest('[data-search-index]');
    if (!item) return;
    chooseSearchIndex(Number(item.dataset.searchIndex));
  });
  document.addEventListener('pointerdown', (e) => {
    if (!els.searchBox.contains(e.target) && !els.searchResults.hidden) {
      els.searchResults.hidden = true;
      els.searchInput.setAttribute('aria-expanded', 'false');
    }
  });

  // Profil
  els.profileScroll.addEventListener('click', (e) => {
    const watchBtn = e.target.closest('[data-watch-toggle]');
    if (watchBtn) {
      const code = watchBtn.dataset.watchToggle;
      const country = countryByCode.get(code);
      const on = toggleWatched(code);
      showToast(on
        ? `Obserwujesz ${country?.name || 'kraj'} – jego alerty są wyróżniane na liście.`
        : `Przestano obserwować ${country?.name || 'kraj'}.`);
      renderProfile();
      refreshAlertsCache();
      updateAlertsBadge();
      if (alertsOpen) renderAlerts();
      return;
    }
    const rateBtn = e.target.closest('[data-rate-value]');
    if (rateBtn) {
      const key = rateBtn.dataset.rateKey;
      const value = setRating(key, rateBtn.dataset.rateValue);
      syncRatingWidgets(key);
      showToast(`Zapisano ocenę ${value}/5.`);
      return;
    }
    const focusBtn = e.target.closest('[data-focus-conflict]');
    if (focusBtn) {
      selectConflict(focusBtn.dataset.focusConflict, { focus: true, source: 'profile' });
      return;
    }
    const riskFocusBtn = e.target.closest('[data-focus-risk]');
    if (riskFocusBtn) {
      selectRisk(riskFocusBtn.dataset.focusRisk, { focus: true, source: 'profile' });
      return;
    }
    const centerBtn = e.target.closest('[data-center-selected]');
    if (centerBtn) {
      const c = countryByCode.get(state.selected);
      if (c) globe?.focusOn(c.cca3, { zoom: Math.max(globe.zoom, 1.4) });
      return;
    }
    const chip = e.target.closest('[data-select-country]');
    if (chip) selectCountry(chip.dataset.selectCountry, { focus: true, source: 'profile' });
  });
  // Kliknięcie karty konfliktu (poza linkami/przyciskami) również ją podświetla.
  els.profileScroll.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    const card = e.target.closest('[data-profile-conflict]');
    if (card && card.dataset.profileConflict !== state.activeConflict) {
      selectConflict(card.dataset.profileConflict, { focus: true, source: 'profile' });
    }
  });

  // Sterowanie globusem
  els.zoomInBtn.addEventListener('click', () => globe?.zoomBy(0.42));
  els.zoomOutBtn.addEventListener('click', () => globe?.zoomBy(-0.42));
  els.resetViewBtn.addEventListener('click', () => globe?.resetView());
  els.rotateBtn.addEventListener('click', () => globe?.setAutoRotate(!globe.autoRotate));
  els.locateBtn?.addEventListener('click', () => locateUser({ manual: true }));

  // Alerty
  els.alertsBtn?.addEventListener('click', openAlerts);
  els.alertsRoot?.addEventListener('click', (e) => {
    if (e.target.closest('[data-alerts-close]')) {
      closeAlerts();
      return;
    }
    const filterBtn = e.target.closest('[data-alerts-filter]');
    if (filterBtn) {
      state.alertsFilter = filterBtn.dataset.alertsFilter;
      renderAlerts();
      return;
    }
    const item = e.target.closest('[data-alert-id]');
    if (item) {
      const alert = alertsCache.find((a) => a.id === item.dataset.alertId);
      markAlertRead(item.dataset.alertId);
      refreshAlertsCache();
      updateAlertsBadge();
      if (alert) {
        closeAlerts();
        resetSearch({ keepList: true });
        if (alert.kind === 'risk' && alert.riskId) selectRisk(alert.riskId, { focus: true, source: 'alert' });
        else if (alert.conflictId) selectConflict(alert.conflictId, { focus: true, source: 'alert' });
        else if (alert.countryCode) selectCountry(alert.countryCode, { focus: true, source: 'alert' });
      } else if (alertsOpen) {
        renderAlerts();
      }
    }
  });
  els.alertsReadAll?.addEventListener('click', () => {
    markAlertsRead(alertsCache.map((a) => a.id));
    refreshAlertsCache();
    updateAlertsBadge();
    showToast('Wszystkie alerty oznaczono jako przeczytane.');
    if (alertsOpen) renderAlerts();
  });
  els.alertsNotifyToggle?.addEventListener('click', () => {
    toggleAlertNotifications().catch(() => {});
  });
  els.reportModal?.addEventListener('click', (e) => {
    const rateBtn = e.target.closest('[data-rate-value]');
    if (!rateBtn) return;
    const key = rateBtn.dataset.rateKey;
    const value = setRating(key, rateBtn.dataset.rateValue);
    syncRatingWidgets(key);
    showToast(`Zapisano ocenę raportu: ${value}/5.`);
  });

  // Górny pasek
  els.brandHome.addEventListener('click', (e) => {
    e.preventDefault();
    resetSearch({ keepList: true });
    closeDrawer();
    selectCountry('POL', { focus: true, source: 'brand' });
    globe?.flyTo([19, 52], { zoom: 1, duration: 900 });
  });
  els.randomBtn.addEventListener('click', () => {
    const pool = countries.filter((c) => c.cca3 !== state.selected);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    resetSearch();
    selectCountry(pick.cca3, { focus: true, source: 'random' });
    // Jeśli losowanie wypadło, gdy otwarta była zakładka konfliktów, pokaż kraj na liście.
    if (state.tab === 'conflicts' && !drawerQuery.matches) {
      // nie przerywamy przeglądania konfliktów; profil po prawej wskazuje wylosowany kraj
    }
  });
  els.reportBtn.addEventListener('click', () => report?.open());
  els.aboutBtn.addEventListener('click', openModal);
  els.aboutModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-modal]')) closeModal();
  });

  // Szafka mobilna
  els.drawerBtn.addEventListener('click', () => {
    if (els.leftPanel.classList.contains('is-open')) closeDrawer();
    else openDrawer();
  });
  els.drawerBackdrop.addEventListener('click', closeDrawer);

  // Klawiatura globalna
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (alertsOpen) {
        closeAlerts();
        return;
      }
      if (els.reportModal && !els.reportModal.hidden) {
        report?.close();
        return;
      }
      if (!els.aboutModal.hidden) {
        closeModal();
        return;
      }
      if (els.leftPanel.classList.contains('is-open')) {
        closeDrawer();
        els.drawerBtn.focus();
        return;
      }
      if (!els.searchResults.hidden) {
        els.searchResults.hidden = true;
        els.searchInput.setAttribute('aria-expanded', 'false');
      }
      return;
    }
    if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const t = e.target;
      const tag = t?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || t?.isContentEditable) return;
      if (!els.aboutModal.hidden || alertsOpen || (els.reportModal && !els.reportModal.hidden)) return;
      e.preventDefault();
      if (drawerQuery.matches && !els.leftPanel.classList.contains('is-open') && mobileQuery.matches) {
        // Na telefonie szukajka jest w szufladzie – otwórz ją i ustaw fokus.
        openDrawer();
      }
      els.searchInput.focus();
      els.searchInput.select();
    }
  });

  // Fokus wewnątrz modala
  els.aboutModal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || els.aboutModal.hidden) return;
    const focusables = $$('button, a[href], [tabindex]:not([tabindex="-1"])', els.aboutModal)
      .filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // Zmiana breakpointu – posprzątaj szufladę
  drawerQuery.addEventListener?.('change', () => closeDrawer());
}

/* ------------------------------------------------------------------ */
/*  Inicjalizacja                                                      */
/* ------------------------------------------------------------------ */

function cacheElements() {
  Object.assign(els, {
    drawerBtn: $('#drawerBtn'),
    randomBtn: $('#randomBtn'),
    aboutBtn: $('#aboutBtn'),
    reportBtn: $('#reportBtn'),
    reportModal: $('#reportModal'),
    alertsBtn: $('#alertsBtn'),
    alertsBadge: $('#alertsBadge'),
    alertsRoot: $('#alertsRoot'),
    alertsPanel: $('#alertsPanel'),
    alertsFilters: $('#alertsFilters'),
    alertsSummary: $('#alertsSummary'),
    alertsList: $('#alertsList'),
    alertsFoot: $('#alertsFoot'),
    alertsReadAll: $('#alertsReadAll'),
    alertsNotifyToggle: $('#alertsNotifyToggle'),
    apkBtn: $('#apkBtn'),
    brandHome: $('#brandHome'),
    topbarCounts: $('#topbarCounts'),
    statusDate: $('#statusDate'),
    leftPanel: $('#leftPanel'),
    drawerBackdrop: $('#drawerBackdrop'),
    profilePanel: $('#profilePanel'),
    profileScroll: $('#profileScroll'),
    searchBox: $('#searchBox'),
    searchInput: $('#searchInput'),
    searchClear: $('#searchClear'),
    searchKbd: $('.search-kbd'),
    searchResults: $('#searchResults'),
    quickRow: $('#quickRow'),
    listMeta: $('#listMeta'),
    leftList: $('#leftList'),
    stage: $('#stage'),
    globeWrap: $('#globeWrap'),
    globeSvg: $('#globeSvg'),
    globeTooltip: $('#globeTooltip'),
    mapLegend: $('#mapLegend'),
    zoomOutBtn: $('#zoomOutBtn'),
    zoomInBtn: $('#zoomInBtn'),
    locateBtn: $('#locateBtn'),
    resetViewBtn: $('#resetViewBtn'),
    rotateBtn: $('#rotateBtn'),
    zoomReadout: $('#zoomReadout'),
    zoomMeta: $('#zoomMeta'),
    coordLat: $('#coordLat'),
    coordLng: $('#coordLng'),
    aboutModal: $('#aboutModal'),
    starfield: $('#starfield'),
    toast: $('#toast'),
  });
}

function renderStarfield() {
  // Deterministyczne gwiazdy tła – bez zewnętrznych zasobów.
  let seed = 20261229;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  let html = '';
  for (let i = 0; i < 74; i++) {
    const x = (rand() * 100).toFixed(2);
    const y = (rand() * 100).toFixed(2);
    const size = rand() > 0.86 ? 2.1 : rand() > 0.55 ? 1.4 : 1;
    const opacity = (0.16 + rand() * 0.5).toFixed(2);
    const delay = (rand() * 6).toFixed(2);
    const dur = (3.5 + rand() * 5).toFixed(2);
    const twinkle = i % 4 === 0 ? ' class="twinkle"' : '';
    html += `<i${twinkle} style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;opacity:${opacity};animation-delay:-${delay}s;animation-duration:${dur}s"></i>`;
  }
  els.starfield.innerHTML = html;
}

function init() {
  cacheElements();
  els.aboutModal.hidden = true;
  if (isNativeApp && els.apkBtn) els.apkBtn.hidden = true;
  if (els.apkBtn && !isNativeApp) {
    els.apkBtn.href = APK_URL;
    els.apkBtn.target = '_blank';
    els.apkBtn.rel = 'noopener noreferrer';
  }
  if (els.statusDate) els.statusDate.textContent = SNAPSHOT_LABEL;
  els.topbarCounts.textContent = `${countries.length} krajów · ${conflicts.length} ${plural(conflicts.length, 'konflikt', 'konflikty', 'konfliktów')} · ${riskZones.length} stref ryzyka`;
  $('#tabConflictsCount').textContent = String(conflicts.length);
  $('#tabCountriesCount').textContent = String(countries.length);
  $('#tabRiskCount').textContent = String(riskZones.length);
  els.searchInput.setAttribute('role', 'combobox');
  els.searchInput.setAttribute('aria-autocomplete', 'list');
  els.searchInput.setAttribute('aria-expanded', 'false');
  els.searchResults.setAttribute('role', 'listbox');
  els.searchResults.setAttribute('aria-label', 'Wyniki wyszukiwania');

  renderStarfield();
  renderQuickRow();
  renderLegend();
  initGlobe();
  renderLeft();
  renderProfile();
  bindEvents();

  report = createDailyReport({
    modalEl: els.reportModal,
    countries,
    conflicts,
    riskZones,
    countryByCode,
    onShowConflict: (id) => {
      resetSearch({ keepList: true });
      selectConflict(id, { focus: true, source: 'report' });
    },
    onShowRisk: (id) => {
      resetSearch({ keepList: true });
      selectRisk(id, { focus: true, source: 'report' });
    },
    onShowCountry: (code) => {
      resetSearch({ keepList: true });
      selectCountry(code, { focus: true, source: 'report' });
    },
  });

  // Alerty, oceny i lokalizacja
  refreshAlertsCache();
  checkForNewAlerts();
  updateAlertsBadge();
  initLocation();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkForNewAlerts();
  });
  window.addEventListener('focus', () => checkForNewAlerts());
  setInterval(checkForNewAlerts, 120000);

  // Pierwsza synchronizacja przycisków trybu i stanu zooma.
  setMode(state.mode);
  updateView({ lng: 19, lat: 52, zoom: 1 });
  document.documentElement.classList.add('is-ready');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
