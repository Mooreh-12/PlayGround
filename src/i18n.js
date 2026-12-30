// Lightweight runtime i18n layer. Polish is the canonical fallback locale.
import pl from './locales/pl.js';
import en from './locales/en.js';
import fr from './locales/fr.js';
import ru from './locales/ru.js';

export const LOCALES = { pl, en, fr, ru };
export const LANG_ORDER = ['pl', 'en', 'fr', 'ru'];
export const LANG_LABELS = { pl: 'Polski', en: 'English', fr: 'Français', ru: 'Русский' };
export const LANG_SHORT = { pl: 'PL', en: 'EN', fr: 'FR', ru: 'RU' };
export const LANG_KEY = 'wyspa_swit_lang';

let current = 'pl';

try {
  const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_KEY) : null;
  if (stored && LOCALES[stored]) current = stored;
} catch { /* ignore storage errors */ }

function lookup(source, path) {
  let node = source;
  for (const part of String(path).split('.')) {
    if (node == null) return undefined;
    node = node[part];
  }
  return node;
}

export function getLang() {
  return current;
}

export function setLang(code) {
  if (!LOCALES[code]) return current;
  current = code;
  try { localStorage.setItem(LANG_KEY, code); } catch { /* ignore */ }
  if (typeof document !== 'undefined') document.documentElement.lang = LOCALES[code].meta.htmlLang;
  return current;
}

export function interpolate(value, vars) {
  if (typeof value !== 'string' || !vars) return value;
  return value.replace(/\{(\w+)\}/g, (m, key) => (vars[key] != null ? String(vars[key]) : m));
}

export function t(path, vars) {
  let value = lookup(LOCALES[current], path);
  if (value === undefined) value = lookup(pl, path);
  if (value === undefined) return path;
  if (vars) return interpolate(value, vars);
  return value;
}

export function tf(path, vars) {
  return interpolate(t(path), vars || {});
}

export function applyDocumentLanguage() {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = LOCALES[current].meta.htmlLang;
}
