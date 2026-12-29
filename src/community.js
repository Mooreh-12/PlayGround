import { escapeHtml, icon } from './utils.js';

/* Lokalny magazyn funkcji społecznościowych: oceny, obserwowane kraje,
   przeczytane alerty i ustawienia powiadomień. Dane zostają na urządzeniu. */

const STORAGE_KEY = 'atlaswar.community.v1';

const EMPTY = {
  ratings: {},
  watched: [],
  readAlerts: [],
  alertsEnabled: false,
  lastNotifiedAt: null,
  knownConflicts: null,
  knownRisks: null,
};

function readStore() {
  if (typeof localStorage === 'undefined') return { ...EMPTY };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw);
    return {
      ...EMPTY,
      ...parsed,
      ratings: parsed && typeof parsed.ratings === 'object' && parsed.ratings ? parsed.ratings : {},
      watched: Array.isArray(parsed?.watched) ? parsed.watched : [],
      readAlerts: Array.isArray(parsed?.readAlerts) ? parsed.readAlerts : [],
    };
  } catch {
    return { ...EMPTY };
  }
}

function writeStore(next) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch { /* prywatny tryb lub brak miejsca */ }
}

function update(mutator) {
  const store = readStore();
  mutator(store);
  writeStore(store);
  return store;
}

/* ------------------------------- Oceny ------------------------------- */

export function getRating(key) {
  const value = Number(readStore().ratings[key]);
  return Number.isFinite(value) && value >= 1 && value <= 5 ? value : null;
}

export function setRating(key, value) {
  const v = Math.max(1, Math.min(5, Math.round(Number(value) || 0)));
  update((store) => {
    store.ratings[key] = v;
  });
  return v;
}

export function ratingsSummary() {
  const ratings = readStore().ratings;
  const values = Object.values(ratings).map(Number).filter((v) => Number.isFinite(v) && v >= 1 && v <= 5);
  const average = values.length ? values.reduce((s, v) => s + v, 0) / values.length : null;
  return { count: values.length, average };
}

export function ratingWidgetHtml(key, { label = 'Oceń ten materiał', compact = false, hint = '' } = {}) {
  const value = getRating(key);
  const stars = [1, 2, 3, 4, 5].map((n) => `
    <button type="button" class="rating-star${value && n <= value ? ' is-on' : ''}" data-rate-key="${escapeHtml(key)}" data-rate-value="${n}" aria-label="${n} z 5" aria-pressed="${value === n}" title="${n} z 5">${icon('star', 15)}</button>`).join('');
  return `
    <div class="rating-widget${compact ? ' rating-widget--compact' : ''}" data-rating-widget data-rating-key="${escapeHtml(key)}">
      <span class="rating-label">${escapeHtml(label)}</span>
      <div class="rating-stars" role="group" aria-label="${escapeHtml(label)}">${stars}</div>
      <span class="rating-value" data-rating-value>${value ? `${value}/5` : (hint || 'Wybierz ocenę')}</span>
    </div>`;
}

/** Aktualizuje wszystkie widżety oceny danego klucza po kliknięciu gwiazdki. */
export function syncRatingWidgets(key) {
  if (typeof document === 'undefined') return;
  const value = getRating(key);
  for (const widget of document.querySelectorAll('[data-rating-widget]')) {
    if (widget.dataset.ratingKey !== key) continue;
    for (const btn of widget.querySelectorAll('[data-rate-value]')) {
      const n = Number(btn.dataset.rateValue);
      btn.classList.toggle('is-on', !!value && n <= value);
      btn.setAttribute('aria-pressed', String(value === n));
    }
    const valueEl = widget.querySelector('[data-rating-value]');
    if (valueEl) valueEl.textContent = value ? `${value}/5` : 'Wybierz ocenę';
  }
}

/* --------------------------- Obserwowane kraje ----------------------- */

export function getWatchedCountries() {
  return new Set(readStore().watched);
}

export function isWatched(code) {
  return readStore().watched.includes(code);
}

export function toggleWatched(code) {
  let watched = false;
  update((store) => {
    if (store.watched.includes(code)) {
      store.watched = store.watched.filter((c) => c !== code);
    } else {
      store.watched = [...store.watched, code];
      watched = true;
    }
  });
  return watched;
}

/* ------------------------------ Alerty ------------------------------- */

export function getReadAlerts() {
  return new Set(readStore().readAlerts);
}

export function markAlertRead(id) {
  update((store) => {
    if (!store.readAlerts.includes(id)) store.readAlerts = [...store.readAlerts, id];
  });
}

export function markAlertsRead(ids) {
  update((store) => {
    const set = new Set(store.readAlerts);
    for (const id of ids) set.add(id);
    store.readAlerts = [...set];
  });
}

/* -------------------------- Powiadomienia ---------------------------- */

export function areAlertsEnabled() {
  return !!readStore().alertsEnabled;
}

export function setAlertsEnabled(enabled) {
  update((store) => {
    store.alertsEnabled = !!enabled;
  });
}

export function getLastNotifiedAt() {
  return readStore().lastNotifiedAt;
}

export function setLastNotifiedAt(iso = new Date().toISOString()) {
  update((store) => {
    store.lastNotifiedAt = iso;
  });
}

export function getKnownAlertIds() {
  const store = readStore();
  return {
    conflicts: Array.isArray(store.knownConflicts) ? store.knownConflicts : null,
    risks: Array.isArray(store.knownRisks) ? store.knownRisks : null,
  };
}

export function setKnownAlertIds({ conflicts, risks }) {
  update((store) => {
    store.knownConflicts = [...conflicts];
    store.knownRisks = [...risks];
  });
}

/** Wysyła powiadomienie przez natywny most Androida albo Web Notifications API. */
export function sendSystemNotification(title, body, { tag = 'atlas-war', force = false } = {}) {
  if (!force && !areAlertsEnabled()) return false;
  const native = typeof window !== 'undefined' ? window.AtlasWarNative : null;
  if (native && typeof native.notify === 'function') {
    try {
      native.notify(String(title), String(body));
      return true;
    } catch { /* spróbuj standardowego API */ }
  }
  if (typeof Notification === 'undefined') return false;
  try {
    if (Notification.permission === 'granted') {
      const n = new Notification(title, { body, tag, icon: './favicon.svg' });
      n.onclick = () => {
        try { window.focus(); } catch { /* ignore */ }
        n.close();
      };
      return true;
    }
  } catch { /* ignore */ }
  return false;
}

/** Prosi o zgodę na powiadomienia (systemowe lub natywne). Zwraca 'granted' | 'denied' | 'default' | 'unsupported'. */
export async function requestNotificationPermission() {
  const native = typeof window !== 'undefined' ? window.AtlasWarNative : null;
  if (native && typeof native.requestNotificationPermission === 'function') {
    try {
      native.requestNotificationPermission();
      return 'granted';
    } catch { /* ignore */ }
  }
  if (typeof Notification === 'undefined') return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  try {
    return await Notification.requestPermission();
  } catch {
    return 'default';
  }
}

export function resetCommunity() {
  writeStore({ ...EMPTY });
}
