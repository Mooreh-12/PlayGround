import snapshotMeta from './data/snapshot.json';

export const SNAPSHOT_ISO = snapshotMeta.dataDate || '2026-12-29';
const SNAPSHOT = new Date(`${SNAPSHOT_ISO}T12:00:00Z`);
export const SNAPSHOT_LABEL = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(SNAPSHOT);

const intFmt = new Intl.NumberFormat('pl-PL');
const dec1Fmt = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const dec2Fmt = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const fmtInt = (n) => intFmt.format(n);
export const fmtDec1 = (n) => dec1Fmt.format(n);
export const fmtDec2 = (n) => dec2Fmt.format(n);

export function fmtPct(v) {
  return Number.isInteger(v) ? `${v}%` : `${fmtDec1(v)}%`;
}

export function fmtPopFull(n) {
  return intFmt.format(n);
}

export function fmtPopShort(n) {
  if (n >= 1e9) return `${dec2Fmt.format(n / 1e9)}\u00a0mld`;
  if (n >= 1e6) return `${dec1Fmt.format(n / 1e6)}\u00a0mln`;
  if (n >= 1e4) return `${dec1Fmt.format(n / 1e3)}\u00a0tys.`;
  return intFmt.format(n);
}

export function fmtAreaShort(n) {
  if (n >= 1e6) return `${dec2Fmt.format(n / 1e6)}\u00a0mln\u00a0km²`;
  if (n >= 1e5) return `${dec1Fmt.format(n / 1e3)}\u00a0tys.\u00a0km²`;
  return `${fmtAreaFull(n)}\u00a0km²`;
}

export function fmtAreaFull(n) {
  if (n < 10 && !Number.isInteger(n)) return dec2Fmt.format(n);
  return intFmt.format(n);
}

/** Liczba ze znakiem, np. „+1,23 mln” lub „−330,8 tys.”. */
export function fmtSignedInt(n) {
  if (n == null || !Number.isFinite(n)) return 'b.d.';
  const sign = n > 0 ? '+' : n < 0 ? '−' : '';
  const abs = Math.abs(n);
  if (abs >= 1e6) return `${sign}${dec2Fmt.format(abs / 1e6)}\u00a0mln`;
  if (abs >= 1e4) return `${sign}${dec1Fmt.format(abs / 1e3)}\u00a0tys.`;
  return `${sign}${intFmt.format(Math.round(abs))}`;
}

/** Kwota w dolarach w skróconej formie, np. „9,46 mld USD”. */
export function fmtUsdShort(n) {
  if (n == null || !Number.isFinite(n)) return 'b.d.';
  const abs = Math.abs(n);
  const sign = n < 0 ? '−' : '';
  if (abs >= 1e9) return `${sign}${dec2Fmt.format(abs / 1e9)}\u00a0mld USD`;
  if (abs >= 1e6) return `${sign}${dec1Fmt.format(abs / 1e6)}\u00a0mln USD`;
  if (abs >= 1e4) return `${sign}${dec1Fmt.format(abs / 1e3)}\u00a0tys. USD`;
  return `${sign}${intFmt.format(Math.round(abs))}\u00a0USD`;
}

/** Przybliżony zakres ofiar śmiertelnych, np. „4–5,5 tys.” lub „2,07–4,04 mln”. */
export function fmtCasualtyRange(min, max, { compact = true } = {}) {
  if (!compact) return `${fmtInt(min)}–${fmtInt(max)}`;
  if (max >= 1e6) return `${fmtDec2(min / 1e6)}–${fmtDec2(max / 1e6)}\u00a0mln`;
  if (max >= 1e4) return `${fmtInt(Math.round(min / 1e3))}–${fmtInt(Math.round(max / 1e3))}\u00a0tys.`;
  return `${fmtInt(min)}–${fmtInt(max)}`;
}

export function fmtDensity(n) {
  if (n == null) return '—';
  return `${dec1Fmt.format(n)}\u00a0os./km²`;
}

export function fmtLife(n) {
  if (n == null) return 'b.d.';
  return `${dec1Fmt.format(n)}\u00a0lat`;
}

export function plural(n, one, few, many) {
  if (n === 1) return one;
  const d = n % 10;
  const h = n % 100;
  if (d >= 2 && d <= 4 && !(h >= 12 && h <= 14)) return few;
  return many;
}

export function conflictCountLabel(n) {
  return `${n} ${plural(n, 'aktywny konflikt', 'aktywne konflikty', 'aktywnych konfliktów')}`;
}

export function conflictBadgeLabel(n) {
  return `${n} ${plural(n, 'konflikt', 'konflikty', 'konfliktów')}`;
}

const MONTHS_GEN = [
  'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
  'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia',
];
const MONTHS_SHORT = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];

export function parseISO(dateStr) {
  return new Date(`${dateStr}T12:00:00Z`);
}

/** np. "28 lutego 2026", "grudzień 2025" lub "1982 r." */
export function conflictStartLong(c) {
  const d = parseISO(c.start);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth();
  const day = d.getUTCDate();
  if (c.precision === 'year') return `${y} r.`;
  if (c.precision === 'month') {
    return `${['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'][m]} ${y}`;
  }
  return `${day} ${MONTHS_GEN[m]} ${y}`;
}

/** np. "28 lut 2026" lub "1982" */
export function conflictStartShort(c) {
  const d = parseISO(c.start);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth();
  const day = d.getUTCDate();
  if (c.precision === 'year') return `${y}`;
  if (c.precision === 'month') return `${MONTHS_SHORT[m]} ${y}`;
  return `${day} ${MONTHS_SHORT[m]} ${y}`;
}

export function conflictStartPhrase(c) {
  const d = parseISO(c.start);
  if (c.precision === 'year') return `od ${d.getUTCFullYear()} r.`;
  if (c.precision === 'month') return `od ${MONTHS_GEN[d.getUTCMonth()]} ${d.getUTCFullYear()} r.`;
  return `od ${conflictStartLong(c)} r.`;
}

/** Czas trwania liczony na dzień 29 grudnia 2026 r. */
export function conflictDuration(c) {
  const start = parseISO(c.start);
  const ref = SNAPSHOT;
  const days = Math.max(0, Math.floor((ref - start) / 86400000));
  if (days < 31) return `${days} ${plural(days, 'dzień', 'dni', 'dni')}`;
  let months = (ref.getUTCFullYear() - start.getUTCFullYear()) * 12 + (ref.getUTCMonth() - start.getUTCMonth());
  if (ref.getUTCDate() < start.getUTCDate()) months -= 1;
  months = Math.max(1, months);
  if (months < 12) return `${months} ${plural(months, 'miesiąc', 'miesiące', 'miesięcy')}`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  const yLabel = `${years} ${plural(years, 'rok', 'lata', 'lat')}`;
  return rem ? `${yLabel} i ${rem}\u00a0mies.` : yLabel;
}

export function conflictStartLabel(c) {
  return `${conflictStartLong(c)} · trwa ${conflictDuration(c)}`;
}

export function normalizeText(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l')
    .replace(/Ł/g, 'l')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ICON_PATHS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  shuffle: '<path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M21 17l-3-3m3 3-3 3M3 17h3.5c1.6 0 2.9-1.2 4.1-2.8M14 8.5C15 7.5 16.2 7 17.5 7H21M21 7l-3-3m3 3-3 3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  locate: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  play: '<path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>',
  crosshair: '<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  shieldCheck: '<path d="M12 3 5 6v5c0 4.4 2.9 8.2 7 10 4.1-1.8 7-5.6 7-10V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.4 10"/>',
  pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.4"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.6-.8-1.6-1.3-2.8-1.3-1.8 0-3.1 1-3.1 2.3 0 2.9 6.2 1.5 6.2 4.3 0 1.4-1.4 2.4-3.2 2.4-1.4 0-2.6-.5-3.3-1.5M12 6.5V8M12 16v1.6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  flame: '<path d="M12 3c.5 3.2 4.5 4.7 4.5 9.3A4.5 4.5 0 0 1 12 17a4.5 4.5 0 0 1-4.5-4.7c0-1.7.8-2.9 1.6-3.8.2 1.7 1 2.7 2.1 3.1C10.8 8.9 11 5.9 12 3Z"/><path d="M12 17v4M8.5 20.5h7"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1" fill="currentColor" stroke="none"/>',
  arrowDown: '<path d="M12 4v16M6 14l6 6 6-6"/>',
  mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v4"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.7-4.3L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.7 4.3L20 16"/><path d="M20 20v-4h-4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  bell: '<path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9Z"/><path d="M10 19a2.2 2.2 0 0 0 4 0"/>',
  download: '<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>',
  star: '<path d="m12 3.2 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3.2Z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>',
  plane: '<path d="M21 3 3 10.5l7 3 3 7L21 3Z"/><path d="m10 13.5 4-4"/>',
  book: '<path d="M4 5.5c2.8-.8 5.4-.4 8 1 2.6-1.4 5.2-1.8 8-1v13c-2.8-.8-5.4-.4-8 1-2.6-1.4-5.2-1.8-8-1v-13Z"/><path d="M12 6.5v13"/>',
};

export function icon(name, size = 18, className = '') {
  const body = ICON_PATHS[name] || '';
  return `<svg class="icon ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

export function flagHtml(cca2, extraClass = '') {
  return `<span class="fi fi-${String(cca2).toLowerCase()} ${extraClass}" aria-hidden="true"></span>`;
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}
