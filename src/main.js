import '@fontsource-variable/manrope';
import '@fontsource/instrument-serif/latin-ext-400.css';
import '@fontsource/instrument-serif/latin-ext-400-italic.css';
import '@fontsource/ibm-plex-mono/latin-ext-500.css';
import '@fontsource/ibm-plex-mono/latin-ext-600.css';
import 'flag-icons/css/flag-icons.min.css';
import './styles.css';

import countries from './data/countries.json';
import conflicts from './data/conflicts.json';
import { MeridianGlobe, RELIGION_COLORS, CONFLICT_FILL } from './globe.js';
import {
  SNAPSHOT_ISO, fmtInt, fmtDec1, fmtPct, fmtPopFull, fmtPopShort, fmtAreaFull,
  fmtAreaShort, fmtDensity, fmtLife, plural, conflictCountLabel, conflictBadgeLabel,
  conflictStartLong, conflictStartShort, conflictStartPhrase, conflictDuration,
  normalizeText, escapeHtml, icon, flagHtml, prefersReducedMotion,
} from './utils.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const countryByCode = new Map(countries.map((c) => [c.cca3, c]));
const conflictById = new Map(conflicts.map((c) => [c.id, c]));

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
  query: '',
  searchMatches: [],
  searchActive: 0,
};

let globe = null;
let lastFocusBeforeModal = null;
let lastView = { lng: 19, lat: 52, zoom: 1 };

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
  { kind: 'country', id: 'TWN', label: 'Tajwan' },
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
  // Najlepsze dopasowanie trafia na górę listy – także wtedy, gdy jest to konflikt.
  // Przy równej trafności pierwszeństwo mają kraje (stabilne sortowanie).
  return [...cs, ...ks].sort((a, b) => a.score - b.score || (a.kind === b.kind ? a.order - b.order : 0));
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

function initGlobe() {
  globe = new MeridianGlobe({
    stageEl: els.stage,
    wrapEl: els.globeWrap,
    svgEl: els.globeSvg,
    tooltipEl: els.globeTooltip,
    countries,
    conflicts,
    onCountrySelect: (code) => selectCountry(code, { focus: false, source: 'globe' }),
    onConflictSelect: (id) => selectConflict(id, { focus: false, source: 'globe' }),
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
      const primary = countryByCode.get(c.primary);
      active = state.activeConflict === q.id;
      marker = `<i class="quick-dot quick-dot--${c.intensity}"></i>`;
      fullLabel = c.title;
    } else {
      const c = countryByCode.get(q.id);
      active = !state.activeConflict && state.selected === q.id;
      marker = flagHtml(c.cca2, 'quick-flag');
    }
    return `<button type="button" class="quick-chip${active ? ' is-active' : ''}" data-quick-kind="${q.kind}" data-quick-id="${q.id}" aria-pressed="${active}" title="${escapeHtml(fullLabel)}">${marker}<span>${q.label}</span></button>`;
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
  } else {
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
      : !state.activeConflict && state.selected === id;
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
        <p>Spróbuj nazwy kraju, stolicy, ISO (np. PL) lub hasła konfliktu.</p>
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
    const groups = [
      {
        kind: 'country',
        label: 'Kraje',
        matches: matches.map((m, i) => ({ ...m, i })).filter((m) => m.kind === 'country'),
      },
      {
        kind: 'conflict',
        label: 'Konflikty',
        matches: matches.map((m, i) => ({ ...m, i })).filter((m) => m.kind === 'conflict'),
      },
    ].filter((g) => g.matches.length);
    // Kolejność grup podąża za najlepszym dopasowaniem, żeby klawiatura i wzrok szły tym samym porządkiem.
    if (groups.length === 2 && matches[0].kind === 'conflict') groups.reverse();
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
      </div>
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

function renderProfile() {
  const c = countryByCode.get(state.selected);
  if (!c) return;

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

  const conflictsHtml = conflictList.length
    ? conflictList.map((k) => profileConflictCard(k, k.id === state.activeConflict)).join('')
    : `<div class="conflict-empty">
        <span class="conflict-empty-icon">${icon('shieldCheck', 25)}</span>
        <div>
          <strong>Brak aktywnych konfliktów w zestawieniu</strong>
          <p>Na dzień 29 grudnia 2026 r. Meridian nie odnotowuje dla tego kraju trwającego konfliktu zbrojnego. Zestawienie obejmuje konflikty o udokumentowanym przebiegu i nie wyklucza przemocy sporadycznej ani przestępczości zorganizowanej.</p>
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
          <button type="button" class="hero-center-btn" data-center-selected title="Wyśrodkuj kraj na globusie" aria-label="Wyśrodkuj ${escapeHtml(c.name)} na globusie">
            ${icon('locate', 17)}
          </button>
        </div>
        <div class="hero-region"><span>${escapeHtml(c.regionPl)}</span><i></i><span>${escapeHtml(c.subregionPl)}</span></div>
        <h1 class="hero-name">${escapeHtml(c.name)}</h1>
        <p class="hero-official">${escapeHtml(c.official)}</p>
        <div class="hero-tags">
          <span class="hero-tag">${c.unMember ? 'Członek ONZ' : 'Profil obserwowany'}</span>
          <span class="hero-tag hero-tag--mono">${c.cca3}</span>
          ${c.conflicts.length ? `<span class="hero-tag hero-tag--alert"><i></i>${conflictCountLabel(c.conflicts.length)}</span>` : `<span class="hero-tag"><i class="tag-ok"></i>brak konfliktów</span>`}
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
            <li><strong>Konflikty</strong> – opracowanie redakcyjne na podstawie doniesień prasowych i haseł Wikipedii; daty rozpoczęcia i strony konfliktu według stanu na 29 grudnia 2026 r.</li>
          </ul>
          <div class="snapshot-box">
            <span class="snapshot-mark">${icon('calendar', 15)}</span>
            <div>
              <strong>Migawka danych: 29 grudnia 2026 r.</strong>
              <p>Liczby ludności i wskaźniki społeczne pochodzą z różnych lat (najczęściej 2021–2025). Ocena intensywności konfliktów jest redakcyjna, a zestawienie nie jest wyczerpującą listą wszystkich aktów przemocy na świecie.</p>
            </div>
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
  globe?.setActiveConflict(null);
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
  state.selected = conf.primary;
  globe?.setSelected(conf.primary, { moveToTop: true });
  globe?.setActiveConflict(id);
  if (focus) globe?.focusConflict(conf);
  renderProfile();
  renderLeft();
  syncQuickRowActive();
  closeDrawer();
  const selector = `[data-profile-conflict="${id}"]`;
  revealInProfile(selector);
  els.profilePanel.setAttribute('aria-label', `Profil kraju: ${countryByCode.get(conf.primary).name}, aktywny konflikt: ${conf.title}`);
}

function setMode(mode) {
  if (!['religion', 'political', 'conflict'].includes(mode)) return;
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
  if (!['conflicts', 'countries'].includes(tab)) return;
  state.tab = tab;
  for (const btn of $$('.tab')) {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  }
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
      <h2 id="aboutTitle">Jak powstaje <em>Meridian</em></h2>
      <p class="modal-lead">Meridian to interaktywny atlas 200 krajów i terytoriów. Łączy dane demograficzne, strukturę wyznaniową, krótkie portrety kulturowe oraz przegląd trwających konfliktów zbrojnych – w jednym, czytelnym widoku globusa.</p>

      <div class="modal-stats">
        <div><strong>${countries.length}</strong><span>profili krajów</span></div>
        <div><strong>${conflicts.length}</strong><span>${plural(conflicts.length, 'aktywny konflikt', 'aktywne konflikty', 'aktywnych konfliktów')}</span></div>
        <div><strong>${countries.filter((c) => c.conflicts.length).length}</strong><span>${plural(countries.filter((c) => c.conflicts.length).length, 'kraj uwikłany w konflikty', 'kraje uwikłane w konflikty', 'krajów uwikłanych w konflikty')}</span></div>
        <div><strong>29.12.2026</strong><span>data migawki</span></div>
      </div>

      <h3>Zakres danych</h3>
      <p>Zestawienie obejmuje 193 państwa członkowskie ONZ oraz siedem profili obserwowanych: Watykan, Palestynę, Tajwan, Kosowo, Wyspy Cooka, Niue i Saharę Zachodnią. Dla każdego kraju podajemy najnowsze dostępne dane; ich roczniki różnią się w zależności od źródła.</p>

      <h3>Metodyka i źródła</h3>
      <ul class="modal-list">
        <li><strong>Ludność i długość życia</strong> – World Bank Open Data (WDI). Dla Wysp Cooka, Niue, Tajwanu, Watykanu i Sahary Zachodniej użyto spisów powszechnych lub szacunków urzędowych; są one oznaczone w profilu.</li>
        <li><strong>Struktura wyznaniowa</strong> – CIA World Factbook, uzupełniony najnowszymi spisami krajowymi. Udziały procentowe są normalizowane do 100%, a przypadki niepełnych lub nieprocentowych danych opisano w notce pod wykresem.</li>
        <li><strong>Nazwy, stolice, powierzchnia, języki, waluty</strong> – pakiet world-countries, Wikidata oraz geometria Natural Earth (world-atlas). Polskie nazwy i stolice zostały zweryfikowane ręcznie pod kątem błędnych tłumaczeń.</li>
        <li><strong>Konflikty</strong> – opracowanie redakcyjne na podstawie bieżących doniesień prasowych, raportów organizacji międzynarodowych i haseł Wikipedii. Podajemy datę rozpoczęcia, strony, obszar i zwięzły opis; świadomie rezygnujemy z precyzyjnych bilansów ofiar, które są trudne do weryfikacji i szybko się zmieniają.</li>
        <li><strong>Kultura</strong> – syntetyczne notki redakcyjne opisujące dziedzictwo, języki, religię i praktyki społeczne. Mają charakter wprowadzający, a nie wyczerpującego opracowania.</li>
      </ul>

      <h3>Jak czytać globus</h3>
      <div class="modal-how">
        <div><span class="how-icon">${icon('mouse', 18)}</span><p><strong>Obrót i zoom</strong> – przeciągnij globus, użyj kółka myszy, gestu szczypania lub strzałek i klawiszy <kbd>+</kbd> / <kbd>−</kbd>. Klawisz <kbd>0</kbd> wraca do wybranego kraju.</p></div>
        <div><span class="how-icon">${icon('compass', 18)}</span><p><strong>Trzy tryby</strong> – „Religie” koloruje kraje według religii dominującej, „Państwa” to klasyczny widok polityczny, a „Konflikty” pokazuje intensywność starć i punkty zapalne.</p></div>
        <div><span class="how-icon">${icon('search', 18)}</span><p><strong>Wyszukiwanie</strong> – wpisz nazwę kraju, stolicę, kod ISO lub hasło konfliktu. Klawisz <kbd>/</kbd> ustawia kursor w polu wyszukiwania.</p></div>
        <div><span class="how-icon">${icon('flame', 18)}</span><p><strong>Punkty zapalne</strong> – pulsujące znaczniki prowadzą do kart konfliktów. Kliknięcie znacznika lub wpisu na liście otwiera właściwy kraj i podświetla konflikt.</p></div>
      </div>

      <h3>Ograniczenia</h3>
      <p>Atlas nie jest wyczerpującą listą przemocy na świecie: obejmuje konflikty zbrojne i zorganizowaną przemoc, dla których da się wskazać strony i początek starcia. Niska intensywność nie oznacza braku ofiar. Granice na globusie mają charakter poglądowy, a niektóre terytoria sporne są pokazywane zgodnie z geometrią Natural Earth. Dane nie służą do podejmowania decyzji humanitarnych ani prawnych.</p>

      <div class="modal-sources">
        <a href="https://data.worldbank.org/" target="_blank" rel="noopener noreferrer">World Bank Open Data ${icon('arrowUpRight', 12)}</a>
        <a href="https://www.cia.gov/the-world-factbook/" target="_blank" rel="noopener noreferrer">CIA World Factbook ${icon('arrowUpRight', 12)}</a>
        <a href="https://www.wikidata.org/" target="_blank" rel="noopener noreferrer">Wikidata ${icon('arrowUpRight', 12)}</a>
        <a href="https://github.com/mledoze/countries" target="_blank" rel="noopener noreferrer">world-countries ${icon('arrowUpRight', 12)}</a>
        <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth ${icon('arrowUpRight', 12)}</a>
        <a href="https://en.wikipedia.org/" target="_blank" rel="noopener noreferrer">Wikipedia (en) ${icon('arrowUpRight', 12)}</a>
      </div>
      <p class="modal-signoff">Meridian · Atlas świata · migawka danych z 29 grudnia 2026 r.</p>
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
    const ct = e.target.closest('[data-country-code]');
    if (ct) selectCountry(ct.dataset.countryCode, { focus: true, source: 'list' });
  });

  // Szybkie skróty
  els.quickRow.addEventListener('click', (e) => {
    const chip = e.target.closest('.quick-chip');
    if (!chip) return;
    resetSearch({ keepList: true });
    if (chip.dataset.quickKind === 'conflict') selectConflict(chip.dataset.quickId, { focus: true, source: 'quick' });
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
    const focusBtn = e.target.closest('[data-focus-conflict]');
    if (focusBtn) {
      selectConflict(focusBtn.dataset.focusConflict, { focus: true, source: 'profile' });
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
      if (!els.aboutModal.hidden) return;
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
    brandHome: $('#brandHome'),
    topbarCounts: $('#topbarCounts'),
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
    html += `<i style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;opacity:${opacity};animation-delay:-${delay}s;animation-duration:${dur}s"></i>`;
  }
  els.starfield.innerHTML = html;
}

function init() {
  cacheElements();
  els.aboutModal.hidden = true;
  els.topbarCounts.textContent = `${countries.length} krajów · ${conflicts.length} ${plural(conflicts.length, 'konflikt', 'konflikty', 'konfliktów')}`;
  $('#tabConflictsCount').textContent = String(conflicts.length);
  $('#tabCountriesCount').textContent = String(countries.length);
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
