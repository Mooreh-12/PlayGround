import {
  SNAPSHOT_ISO, SNAPSHOT_LABEL, conflictStartShort, fmtCasualtyRange, escapeHtml, flagHtml, icon,
} from './utils.js';
import { RISK_LEVELS, RISK_CONTEXT } from './risk.js';

const LEVEL_ORDER = { critical: 0, high: 1, medium: 2, info: 3 };
const SNAPSHOT_YEAR = Number(SNAPSHOT_ISO.slice(0, 4));

export function firstSentence(text = '') {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const m = /^(.+?[.!?])(?:\s|$)/.exec(clean);
  return m ? m[1] : clean;
}

/** Lista alertów o konfliktach, atakach i strefach ryzyka wynikająca z migawki danych. */
export function buildAlerts({ conflicts, riskZones, countryByCode, watched = new Set() }) {
  const alerts = [];

  for (const k of conflicts) {
    const primary = countryByCode.get(k.primary);
    const codes = [...new Set([k.primary, ...(k.countries || [])])];
    const isNew = Number(String(k.start).slice(0, 4)) === SNAPSHOT_YEAR;
    const kind = 'conflict';
    const type = isNew ? 'new' : k.intensity === 'major' ? 'attack' : 'conflict';
    const cas = k.casualties;
    const casText = cas && (cas.yearMax > 0)
      ? ` Szacunki ofiar w ${SNAPSHOT_YEAR} r.: ${fmtCasualtyRange(cas.yearMin, cas.yearMax)}.`
      : '';
    const title = isNew
      ? `Nowy konflikt: ${k.title}`
      : k.intensity === 'major'
        ? `Atak i eskalacja: ${k.title}`
        : `Konflikt zbrojny: ${k.title}`;
    const metaParts = [
      primary?.name || '',
      conflictStartShort(k),
      cas?.yearMax > 0 ? `ofiary w ${SNAPSHOT_YEAR} r.: ${fmtCasualtyRange(cas.yearMin, cas.yearMax)}` : '',
    ].filter(Boolean);
    alerts.push({
      id: `conflict:${k.id}`,
      kind,
      type,
      conflictId: k.id,
      countryCode: k.primary,
      cca2: primary?.cca2 || '',
      codes,
      title,
      body: `${firstSentence(k.summary)}${casText}`,
      meta: metaParts.join(' · '),
      date: k.start,
      dateLabel: conflictStartShort(k),
      level: isNew || k.intensity === 'major' ? 'critical' : k.intensity === 'minor' ? 'high' : 'medium',
      badge: isNew ? 'Nowy' : k.intensity === 'major' ? 'Atak' : 'Konflikt',
      watched: codes.some((code) => watched.has(code)),
    });
  }

  for (const z of riskZones) {
    if (z.level !== 'high' && z.level !== 'elevated') continue;
    const primary = countryByCode.get(z.primary);
    const codes = [...new Set([z.primary, ...(z.countries || [])])];
    const level = RISK_LEVELS[z.level] || RISK_LEVELS.watch;
    const drivers = (z.drivers || []).slice(0, 2).join(' · ');
    alerts.push({
      id: `risk:${z.id}`,
      kind: 'risk',
      type: z.level,
      riskId: z.id,
      countryCode: z.primary,
      cca2: primary?.cca2 || '',
      codes,
      title: `${z.level === 'high' ? 'Wysokie ryzyko' : 'Podwyższone ryzyko'}: ${z.name}`,
      body: `${firstSentence(z.summary)}${drivers ? ` Czynniki: ${drivers}.` : ''}`,
      meta: `${primary?.name || ''} · ocena ${z.score}/100 · ${RISK_CONTEXT[z.context] || 'strefa ryzyka'}`,
      date: SNAPSHOT_ISO,
      dateLabel: SNAPSHOT_LABEL,
      level: z.level === 'high' ? 'high' : 'medium',
      badge: level.short,
      watched: codes.some((code) => watched.has(code)),
    });
  }

  return alerts.sort((a, b) => (
    LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]
    || (b.watched ? 1 : 0) - (a.watched ? 1 : 0)
    || b.date.localeCompare(a.date)
    || a.title.localeCompare(b.title, 'pl')
  ));
}

export function alertCounts(alerts, readSet, watched = new Set()) {
  let unread = 0;
  let conflicts = 0;
  let risks = 0;
  let watchedUnread = 0;
  for (const a of alerts) {
    if (a.kind === 'conflict') conflicts += 1;
    else risks += 1;
    if (!readSet.has(a.id)) {
      unread += 1;
      if (watched.has(a.countryCode) || a.watched) watchedUnread += 1;
    }
  }
  return { total: alerts.length, unread, conflicts, risks, watchedUnread };
}

export function filterAlerts(alerts, filter) {
  if (filter === 'conflict') return alerts.filter((a) => a.kind === 'conflict');
  if (filter === 'risk') return alerts.filter((a) => a.kind === 'risk');
  if (filter === 'watched') return alerts.filter((a) => a.watched);
  if (filter === 'unread') return alerts.filter((a) => !a.read);
  return alerts;
}

export function alertItemHtml(alert, { watched = false } = {}) {
  const flag = alert.cca2 ? flagHtml(alert.cca2) : '';
  const isWatched = watched || alert.watched;
  return `
    <button type="button" class="alert-item alert-item--${alert.level}${alert.read ? ' is-read' : ''}" data-alert-id="${escapeHtml(alert.id)}" data-alert-kind="${alert.kind}">
      <span class="alert-rail" aria-hidden="true"></span>
      <span class="alert-main">
        <span class="alert-top">
          <span class="alert-type">${icon(alert.kind === 'risk' ? 'crosshair' : 'flame', 12)}${escapeHtml(alert.badge)}</span>
          <span class="alert-date">${escapeHtml(alert.dateLabel)}</span>
        </span>
        <span class="alert-title">${flag ? `<span class="alert-flag">${flag}</span>` : ''}${escapeHtml(alert.title)}</span>
        <span class="alert-body">${escapeHtml(alert.body)}</span>
        <span class="alert-foot">
          <span class="alert-meta">${escapeHtml(alert.meta)}</span>
          ${isWatched ? '<span class="alert-watch">★ obserwowany</span>' : ''}
          <span class="alert-open">Pokaż ${icon('arrowUpRight', 11)}</span>
        </span>
      </span>
      ${alert.read ? '' : '<i class="alert-unread" aria-label="Nieprzeczytane"></i>'}
    </button>`;
}

/** Treść powiadomienia systemowego dla podsumowania alertów. */
export function alertNotificationText(unreadList) {
  if (!unreadList.length) return null;
  const top = unreadList[0];
  return {
    title: `Atlas War: ${unreadList.length} ${unreadList.length === 1 ? 'nowy alert' : 'nowe alerty'}`,
    body: unreadList.length === 1
      ? `${top.title}. ${firstSentence(top.body)}`
      : `${top.title} i ${unreadList.length - 1} ${unreadList.length - 1 === 1 ? 'inne wydarzenie' : 'innych wydarzeń'}. Otwórz Atlas War, aby zobaczyć szczegóły.`,
  };
}

