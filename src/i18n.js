// ─────────────────────────────────────────────────────────────
//  PUSZKOMAT 100 000 000 — localization core (pl / en / fr / ru)
//  No DOM or game imports here so config/content can depend on it.
// ─────────────────────────────────────────────────────────────
import pl from './locales/pl.js';
import en from './locales/en.js';
import fr from './locales/fr.js';
import ru from './locales/ru.js';

const LOCALES = { pl, en, fr, ru };
const LANGUAGE_STORAGE_KEY = 'puszkomat_100m_lang_v1';
export const SUPPORTED_LANGUAGES = ['pl', 'en', 'fr', 'ru'];
const LANGUAGE_META = {
  pl: { code: 'pl', label: 'Polski', locale: 'pl-PL', htmlLang: 'pl' },
  en: { code: 'en', label: 'English', locale: 'en-US', htmlLang: 'en' },
  fr: { code: 'fr', label: 'Français', locale: 'fr-FR', htmlLang: 'fr' },
  ru: { code: 'ru', label: 'Русский', locale: 'ru-RU', htmlLang: 'ru' },
};
const CURRENCY = {
  pl: { unit: 'zł', billion: 'mld zł', million: 'mln zł' },
  en: { unit: 'PLN', billion: 'B PLN', million: 'M PLN' },
  fr: { unit: 'PLN', billion: 'Md PLN', million: 'M PLN' },
  ru: { unit: 'zł', billion: 'млрд zł', million: 'млн zł' },
};

let language = 'pl';
const listeners = new Set();

export function isSupportedLanguage(code) {
  return typeof code === 'string' && SUPPORTED_LANGUAGES.includes(code);
}

export function normalizeLanguage(code) {
  return isSupportedLanguage(code) ? code : 'pl';
}

export function getLanguage() {
  return language;
}

export function getLanguageMeta(code = language) {
  return LANGUAGE_META[normalizeLanguage(code)];
}

export function getLanguageLabel(code = language) {
  return getLanguageMeta(code).label;
}

export function nextLanguage(code = language) {
  const i = SUPPORTED_LANGUAGES.indexOf(normalizeLanguage(code));
  return SUPPORTED_LANGUAGES[(i + 1) % SUPPORTED_LANGUAGES.length];
}

export function loadStoredLanguage(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(LANGUAGE_STORAGE_KEY);
    return isSupportedLanguage(raw) ? raw : 'pl';
  } catch {
    return 'pl';
  }
}

export function saveStoredLanguage(code, storage = globalThis.localStorage) {
  try {
    storage?.setItem(LANGUAGE_STORAGE_KEY, normalizeLanguage(code));
  } catch { /* storage may be unavailable */ }
}

export function onLanguageChange(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function getLocaleData(code = language) {
  return LOCALES[normalizeLanguage(code)] || LOCALES.pl;
}

function lookup(obj, path) {
  if (!obj || typeof path !== 'string') return undefined;
  let cur = obj;
  for (const part of path.split('.')) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function interpolate(template, params = {}) {
  if (typeof template !== 'string') return '';
  return template.replace(/\{(\w+)\}/g, (m, key) => (
    params[key] !== undefined && params[key] !== null ? String(params[key]) : m
  ));
}

// Translate a UI string path (e.g. "shop.title").
export function t(key, params = {}) {
  const data = getLocaleData();
  let value = lookup(data?.ui, key);
  if (value === undefined) value = lookup(LOCALES.en?.ui, key);
  if (value === undefined) value = lookup(LOCALES.pl?.ui, key);
  if (value === undefined) return key;
  if (typeof value === 'function') value = value(params);
  return interpolate(value, params);
}

export function hasTranslation(key, code = language) {
  return lookup(getLocaleData(code)?.ui, key) !== undefined;
}

// ── Number / money / time formatting ────────────────────────
const nfCache = new Map();
function getNF(options) {
  const loc = getLanguageMeta().locale;
  const cacheKey = `${loc}|${JSON.stringify(options)}`;
  let nf = nfCache.get(cacheKey);
  if (!nf) {
    try {
      nf = new Intl.NumberFormat(loc, options);
    } catch {
      nf = new Intl.NumberFormat('pl-PL', options);
    }
    nfCache.set(cacheKey, nf);
  }
  return nf;
}

const cleanSpaces = (s) => String(s).replace(/[\u00A0\u202F]/g, ' ');

export function roundMoney(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

export function formatInt(n) {
  return cleanSpaces(getNF({ maximumFractionDigits: 0 }).format(Math.max(0, Math.round(Number(n) || 0))));
}

export function formatNumber(n, decimals = 1) {
  try {
    const nf = getNF({ minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    return cleanSpaces(nf.format(Number(n) || 0));
  } catch {
    return Number(n || 0).toFixed(decimals).replace('.', ',');
  }
}

export function formatMoney(n) {
  const cur = CURRENCY[language] || CURRENCY.pl;
  return `${formatNumber(roundMoney(n), 2)} ${cur.unit}`;
}

export function formatMoneyCompact(n) {
  const v = Math.max(0, Number(n) || 0);
  const cur = CURRENCY[language] || CURRENCY.pl;
  if (v >= 1e9) return `${formatNumber(v / 1e9, 2)} ${cur.billion}`;
  if (v >= 1e6) return `${formatNumber(v / 1e6, 2)} ${cur.million}`;
  return formatMoney(v);
}

export function formatMoneyWhole(n) {
  const cur = CURRENCY[language] || CURRENCY.pl;
  return `${formatInt(n)} ${cur.unit}`;
}

export function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h > 0) return t('common.duration.hoursMin', { h, m });
  if (m > 0) return t('common.duration.minutesSec', { m, s: s % 60 });
  return t('common.duration.seconds', { s });
}

// ── Content localization ─────────────────────────────────────
function getContentSection(section, code = language) {
  return getLocaleData(code)?.content?.[section];
}

export function getContentEntry(section, id, code = language) {
  const cur = getContentSection(section, code)?.[id];
  if (cur !== undefined) return cur;
  return getContentSection(section, 'pl')?.[id];
}

export function getContentField(section, id, field, fallback) {
  const cur = getContentEntry(section, id);
  if (cur && cur[field] !== undefined) return cur[field];
  const plEntry = getContentSection(section, 'pl')?.[id];
  if (plEntry && plEntry[field] !== undefined) return plEntry[field];
  return fallback;
}

// Attach dynamic localized getters to a definition object while keeping
// the original fields as an emergency fallback.
export function localizeFields(def, section, id, fields) {
  for (const field of fields) {
    const original = def[field];
    Object.defineProperty(def, field, {
      configurable: true,
      enumerable: true,
      get() {
        return getContentField(section, id, field, original);
      },
    });
  }
  return def;
}

export function getLocalizedDialogue(chapterId, baseLines = []) {
  const entry = getContentEntry('story', chapterId);
  const lines = entry?.dialogue;
  if (!Array.isArray(lines)) return baseLines;
  return baseLines.map((line, i) => ({
    ...line,
    who: lines[i]?.who ?? line.who,
    text: lines[i]?.text ?? line.text,
  }));
}

export function getSpeakerLines(fallback = []) {
  const lines = getLocaleData()?.content?.speakers;
  if (Array.isArray(lines) && lines.length) return lines.slice();
  return fallback.slice();
}

// Flat localized fields on the machine object (content.machine.<field>).
export function getMachineText(field, fallback = '') {
  const cur = getContentSection('machine')?.[field];
  if (typeof cur === 'string') return cur;
  const base = getContentSection('machine', 'pl')?.[field];
  if (typeof base === 'string') return base;
  return fallback;
}

export function formatUpgradeValue(id, v) {
  const entry = getContentEntry('upgrades', id) || {};
  const params = {
    n0: formatInt(Math.round(Number(v) || 0)),
    n1: formatNumber(Number(v) || 0, 1),
    money: formatMoney(v),
    plusPct: `+${Math.round(((Number(v) || 0) - 1) * 100)}`,
    minusPct: `-${Math.round((1 - (Number(v) || 0)) * 100)}`,
    plusChance: `+${formatNumber((Number(v) || 0) * 100, 1)}`,
  };
  const template = Number(v) <= 0 && entry.formatZero ? entry.formatZero : (entry.format || '{n1}');
  return interpolate(template, params);
}

export function formatSkillEffect(id, rank) {
  const r = Math.max(0, Number(rank) || 0);
  const entry = getContentEntry('skills', id) || {};
  const round = (mult) => Math.round(r * mult);
  const params = {
    p1: round(1), p2: round(2), p3: round(3), p4: round(4), p5: round(5), p6: round(6),
    p7: round(7), p8: round(8), p10: round(10), p12: round(12), p15: round(15), p18: round(18), p35: round(35),
    n15: formatNumber(r * 1.5, 1),
    n01: formatNumber(r * 0.1, 1),
    n12: formatNumber(r * 1.2, 1),
    n015: formatNumber(r * 0.15, 1),
    range: formatNumber(r * 0.12, 1),
    frugal: Math.min(20, r),
    gearDisc: Math.round(r * 1.2),
    crateWait: Math.min(30, Math.round(r * 1.5)),
    droneTime: Math.min(55, Math.round(r * 2.2)),
    powerEcho: Math.min(30, Math.round(r * 1.5)),
  };
  return interpolate(entry.effect || '', params);
}

export function formatQuestDesc(id, target) {
  const entry = getContentEntry('quests', id) || {};
  return interpolate(entry.desc || '', {
    n: formatInt(target),
    money: formatMoneyCompact(target),
  });
}

export function formatChapterReq(id, info = {}, state = {}) {
  const entry = getContentEntry('story', id) || {};
  return interpolate(entry.req || '', {
    cur: formatInt(info.current ?? 0),
    target: formatInt(info.target ?? 0),
    level: formatInt(state.level ?? 1),
  });
}

// ── Static DOM translation ───────────────────────────────────
export function applyStaticTranslations(root = document) {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  for (const el of root.querySelectorAll('[data-i18n]')) {
    el.textContent = t(el.dataset.i18n);
  }
  for (const el of root.querySelectorAll('[data-i18n-html]')) {
    el.innerHTML = t(el.dataset.i18nHtml);
  }
  for (const el of root.querySelectorAll('[data-i18n-aria]')) {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  }
  for (const el of root.querySelectorAll('[data-i18n-title]')) {
    el.setAttribute('title', t(el.dataset.i18nTitle));
  }
  for (const el of root.querySelectorAll('[data-i18n-content]')) {
    el.setAttribute('content', t(el.dataset.i18nContent));
  }
}

export function setLanguage(code) {
  const next = normalizeLanguage(code);
  language = next;
  const meta = getLanguageMeta(next);
  if (typeof document !== 'undefined') {
    try {
      document.documentElement.lang = meta.htmlLang;
      applyStaticTranslations(document);
    } catch { /* DOM may not be ready yet */ }
  }
  for (const cb of listeners) {
    try { cb(next); } catch (err) { console.error(err); }
  }
  return next;
}
