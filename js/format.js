// Formatowanie liczb, dat i tekstów (polskie konwencje)
import { MONTH_SECONDS, YEAR_SECONDS, START_AGE } from './data.js';

export const nf0 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });
export const nf1 = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const nf2 = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function money(n, decimals = 0) {
  if (!Number.isFinite(n)) n = 0;
  const abs = Math.abs(n);
  if (abs >= 1e9) return `${nf2.format(n / 1e9)} mld zł`;
  if (decimals === 0) return `${nf0.format(Math.round(n))} zł`;
  const nf = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return `${nf.format(n)} zł`;
}

export function moneySigned(n, decimals = 0) {
  if (!Number.isFinite(n)) n = 0;
  const sign = n > 0.0000001 ? '+' : n < -0.0000001 ? '−' : '';
  return `${sign}${money(Math.abs(n), decimals)}`;
}

export function num(n, decimals = 0) {
  if (!Number.isFinite(n)) n = 0;
  const nf = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return nf.format(n);
}

export function compact(n) {
  const abs = Math.abs(n);
  if (abs >= 1e9) return `${nf2.format(n / 1e9)} mld`;
  if (abs >= 1e6) return `${nf2.format(n / 1e6)} mln`;
  if (abs >= 1e4) return `${nf0.format(n / 1000)} tys.`;
  if (abs >= 1000) return `${nf1.format(n / 1000)} tys.`;
  return nf0.format(n);
}

export function price(n, type) {
  if (!Number.isFinite(n)) n = 0;
  let dec = 2;
  if (n >= 1000) dec = 0;
  else if (n < 1) dec = 4;
  if (type === 'axis') return n >= 1e6 ? compact(n) : nf0.format(n);
  return `${new Intl.NumberFormat('pl-PL', { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n)} zł`;
}

export function qty(n) {
  if (!Number.isFinite(n)) n = 0;
  return new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 4 }).format(n);
}

export function pct(n, { sign = true, digits = 2 } = {}) {
  if (!Number.isFinite(n)) n = 0;
  const abs = Math.abs(n).toLocaleString('pl-PL', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  if (n > 0.0000001) return `${sign ? '+' : ''}${abs}%`;
  if (n < -0.0000001) return `−${abs}%`;
  return `${abs}%`;
}

export function signed(n, decimals = 0) {
  if (!Number.isFinite(n)) n = 0;
  const sign = n > 0 ? '+' : n < 0 ? '−' : '';
  const nf = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return `${sign}${nf.format(Math.abs(n))}`;
}

const MONTHS = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
const MONTHS_GEN = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];

export function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

export function dateParts(gameTime) {
  const totalMonths = Math.floor(gameTime / MONTH_SECONDS);
  return { totalMonths, year: 2026 + Math.floor(totalMonths / 12), month: totalMonths % 12 };
}

export function dateLabelFull(gameTime, { withYear = true } = {}) {
  const { year, month } = dateParts(gameTime);
  return `${cap(MONTHS[month])}${withYear ? ` ${year}` : ''}`;
}

export function dateLabelGenitive(gameTime) {
  const { year, month } = dateParts(gameTime);
  return `${MONTHS_GEN[month]} ${year}`;
}

export function ageAt(gameTime) {
  return START_AGE + Math.floor(gameTime / YEAR_SECONDS);
}

export function dateAgeLabel(gameTime) {
  return `${dateLabelFull(gameTime, { withYear: false })} ${dateParts(gameTime).year} • ${ageAt(gameTime)} lat`;
}

export function logStamp(gameTime) {
  return `${dateLabelFull(gameTime)} ${dateParts(gameTime).year} • ${ageAt(gameTime)} lat`;
}

export function timeLeft(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return rest ? `${m} min ${rest} s` : `${m} min`;
}

export function ageLabel(age) {
  if (age === 1) return '1 rok';
  const last = age % 10;
  const tens = age % 100;
  if (last >= 2 && last <= 4 && !(tens >= 12 && tens <= 14)) return `${age} lata`;
  return `${age} lat`;
}

export function moneyShort(n) {
  return money(n, 0);
}

export function escapeHTML(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function initials(name) {
  return String(name || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');
}
