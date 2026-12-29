import {
  icon, flagHtml, escapeHtml, fmtInt, fmtDec1, fmtDec2, fmtPopShort, fmtCasualtyRange,
  fmtSignedInt, fmtUsdShort, plural, conflictStartLong, conflictStartPhrase, conflictDuration,
  parseISO, SNAPSHOT_ISO, SNAPSHOT_LABEL,
} from './utils.js';
import { RISK_LEVELS, RISK_LEVEL_ORDER, RISK_CONTEXT, buildRiskIndex } from './risk.js';
import { mid as midpoint, populationOf, buildCountryConflictStats } from './stats.js';
import { buildGlobalFacts } from './trivia.js';
import { ratingWidgetHtml } from './community.js';
import snapshotMeta from './data/snapshot.json';
import migrationData from './data/migration.json';

const SNAPSHOT = parseISO(SNAPSHOT_ISO);
const INTENSITY_ORDER = ['major', 'minor', 'low'];
const INTENSITY_FULL = {
  major: 'Wysoka intensywność',
  minor: 'Średnia intensywność',
  low: 'Niska intensywność',
};
const RELIGION_LABEL = {
  christianity: 'Chrześcijaństwo',
  islam: 'Islam',
  buddhism: 'Buddyzm',
  hinduism: 'Hinduizm',
  judaism: 'Judaizm',
  folk: 'Religie tradycyjne',
  sikhism: 'Sikhizm',
  none: 'Brak wyznania',
  unknown: 'Brak danych',
  other: 'Inne',
};

const dateFmt = new Intl.DateTimeFormat('pl-PL', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});
const shortDateFmt = new Intl.DateTimeFormat('pl-PL', {
  day: '2-digit', month: '2-digit', year: 'numeric',
});
const timeFmt = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit' });

/* ------------------------------------------------------------------ */
/*  Daty i odświeżanie                                                 */
/* ------------------------------------------------------------------ */

export function localDateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseHour(hour) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hour || '06:00'));
  if (!m) return { hh: 6, mm: 0 };
  return { hh: Math.min(23, Number(m[1])), mm: Math.min(59, Number(m[2])) };
}

/** Kolejne odświeżenie raportu o wybranej godzinie (czas lokalny). */
export function nextScheduledRefresh(d = new Date(), hour = snapshotMeta.refreshHour || '06:00') {
  const { hh, mm } = parseHour(hour);
  const n = new Date(d);
  n.setHours(hh, mm, 0, 0);
  if (n <= d) n.setDate(n.getDate() + 1);
  return n;
}

/** „Dzień raportu” zmienia się o wybranej godzinie odświeżania, a nie o północy. */
export function reportDateKey(d = new Date(), hour = snapshotMeta.refreshHour || '06:00') {
  const { hh, mm } = parseHour(hour);
  const cutoff = new Date(d);
  cutoff.setHours(hh, mm, 0, 0);
  const day = cutoff > d
    ? new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1)
    : d;
  return localDateKey(day);
}

export function nextMidnight(d = new Date()) {
  return nextScheduledRefresh(d);
}

function dayNumber(d) {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

function formatCountdown(ms) {
  const totalMin = Math.max(1, Math.ceil(ms / 60000));
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return h > 0 ? `za ${h} godz. ${m} min` : `za ${m} min`;
}

function formatUpdated(now) {
  return `Odświeżono dziś, ${timeFmt.format(now)}`;
}

/* ------------------------------------------------------------------ */
/*  Formatowanie liczb                                                 */
/* ------------------------------------------------------------------ */

function yearsLabel(years) {
  if (years >= 10) return `${fmtInt(Math.round(years))} lat`;
  return `${fmtDec1(years)} ${plural(Math.round(years), 'rok', 'lata', 'lat')}`;
}

/* ------------------------------------------------------------------ */
/*  Obliczenia raportu                                                 */
/* ------------------------------------------------------------------ */

const casOf = (k) => k.casualties || {
  totalMin: 0, totalMax: 0, year: SNAPSHOT.getUTCFullYear(), yearMin: 0, yearMax: 0, source: '', note: '',
};

function weightedLifeExpectancy(list, popOf) {
  let sum = 0;
  let weight = 0;
  for (const c of list) {
    if (c.lifeExpectancy == null || !popOf(c)) continue;
    sum += c.lifeExpectancy * popOf(c);
    weight += popOf(c);
  }
  return weight ? sum / weight : null;
}

export function buildDailyReport({ countries, conflicts, riskZones = [], countryByCode, migration = migrationData.countries, now = new Date(), refreshHour = snapshotMeta.refreshHour || '06:00' }) {
  const popOf = (c) => populationOf(c);
  const snapshotYear = SNAPSHOT.getUTCFullYear();
  const elapsedYearDays = Math.max(1, Math.floor((SNAPSHOT - new Date(Date.UTC(snapshotYear, 0, 1, 12))) / 86400000) + 1);
  const dateKey = reportDateKey(now, refreshHour);
  const dateLabel = dateFmt.format(new Date(`${dateKey}T12:00:00`));
  const riskIndex = buildRiskIndex(riskZones);
  const conflictStatsByCountry = buildCountryConflictStats(countries, conflicts);

  const totalPopulation = countries.reduce((s, c) => s + popOf(c), 0);
  const affectedCountries = countries.filter((c) => c.conflicts.length > 0);
  const affectedPopulation = affectedCountries.reduce((s, c) => s + popOf(c), 0);

  const majorCodes = new Set(conflicts.filter((k) => k.intensity === 'major').flatMap((k) => k.countries));
  const majorCountries = [...majorCodes].map((code) => countryByCode.get(code)).filter(Boolean);
  const majorPopulation = majorCountries.reduce((s, c) => s + popOf(c), 0);

  // Intensywność
  const byIntensity = {};
  for (const key of INTENSITY_ORDER) {
    const list = conflicts.filter((k) => k.intensity === key);
    const codes = new Set(list.flatMap((k) => k.countries));
    const totalMin = list.reduce((s, k) => s + casOf(k).totalMin, 0);
    const totalMax = list.reduce((s, k) => s + casOf(k).totalMax, 0);
    const yearMin = list.reduce((s, k) => s + casOf(k).yearMin, 0);
    const yearMax = list.reduce((s, k) => s + casOf(k).yearMax, 0);
    byIntensity[key] = {
      key,
      count: list.length,
      countries: codes.size,
      totalMin,
      totalMax,
      totalMid: midpoint(totalMin, totalMax),
      yearMin,
      yearMax,
      yearMid: midpoint(yearMin, yearMax),
    };
  }

  // Ofiary
  const totalMinAll = conflicts.reduce((s, k) => s + casOf(k).totalMin, 0);
  const totalMaxAll = conflicts.reduce((s, k) => s + casOf(k).totalMax, 0);
  const yearMinAll = conflicts.reduce((s, k) => s + casOf(k).yearMin, 0);
  const yearMaxAll = conflicts.reduce((s, k) => s + casOf(k).yearMax, 0);
  const totalMidAll = midpoint(totalMinAll, totalMaxAll);
  const yearMidAll = midpoint(yearMinAll, yearMaxAll);
  const casualties = {
    totalMin: totalMinAll,
    totalMax: totalMaxAll,
    totalMid: totalMidAll,
    yearMin: yearMinAll,
    yearMax: yearMaxAll,
    yearMid: yearMidAll,
    elapsedYearDays,
    yearPerDay: yearMidAll / elapsedYearDays,
    totalPerActiveDay: 0,
    per100kAffected: affectedPopulation > 0 ? (totalMidAll / affectedPopulation) * 100000 : null,
    shareAffectedPct: affectedPopulation > 0 ? (totalMidAll / affectedPopulation) * 100 : null,
  };

  // Szczegóły konfliktów
  const stats = conflicts.map((k) => {
    const start = parseISO(k.start);
    const days = Math.max(0, Math.floor((SNAPSHOT - start) / 86400000));
    const years = days / 365.25;
    const cas = casOf(k);
    const totalMid = midpoint(cas.totalMin, cas.totalMax);
    const yearMid = midpoint(cas.yearMin, cas.yearMax);
    const primary = countryByCode.get(k.primary);
    return {
      conflict: k,
      id: k.id,
      title: k.title,
      primary,
      intensity: k.intensity,
      start,
      startYear: start.getUTCFullYear(),
      days,
      years,
      totalMin: cas.totalMin,
      totalMax: cas.totalMax,
      totalMid,
      yearMin: cas.yearMin,
      yearMax: cas.yearMax,
      yearMid,
      year: cas.year || snapshotYear,
      avgPerDay: totalMid / Math.max(1, days),
      yearPerDay: yearMid / elapsedYearDays,
      shareOfTotal: totalMidAll > 0 ? (totalMid / totalMidAll) * 100 : 0,
      religionKey: primary?.religion?.dominant || 'unknown',
      note: cas.note || '',
      source: cas.source || '',
    };
  });
  casualties.totalPerActiveDay = stats.reduce((s, k) => s + k.avgPerDay, 0);

  const byYear = [...stats].sort((a, b) => b.yearMid - a.yearMid || b.totalMid - a.totalMid || a.title.localeCompare(b.title, 'pl'));
  const byTotal = [...stats].sort((a, b) => b.totalMid - a.totalMid || b.yearMid - a.yearMid || a.title.localeCompare(b.title, 'pl'));
  const byAgeAsc = [...stats].sort((a, b) => a.years - b.years || a.title.localeCompare(b.title, 'pl'));
  const newest = byAgeAsc[0];
  const oldest = byAgeAsc[byAgeAsc.length - 1];

  const ageYears = stats.map((s) => s.years).sort((a, b) => a - b);
  const ageMid = Math.floor(ageYears.length / 2);
  const medianAge = ageYears.length % 2 ? ageYears[ageMid] : (ageYears[ageMid - 1] + ageYears[ageMid]) / 2;
  const averageAge = ageYears.reduce((s, v) => s + v, 0) / (ageYears.length || 1);

  const startedThisYear = stats
    .filter((s) => s.startYear === snapshotYear)
    .sort((a, b) => a.start - b.start);

  // Regiony (wg kraju głównego konfliktu)
  const regionMap = new Map();
  for (const s of stats) {
    const region = s.primary?.regionPl || 'Inne';
    if (!regionMap.has(region)) {
      regionMap.set(region, {
        name: region, conflicts: 0, codes: new Set(),
        totalMin: 0, totalMax: 0, yearMin: 0, yearMax: 0,
      });
    }
    const r = regionMap.get(region);
    r.conflicts += 1;
    for (const code of s.conflict.countries) r.codes.add(code);
    r.totalMin += s.totalMin;
    r.totalMax += s.totalMax;
    r.yearMin += s.yearMin;
    r.yearMax += s.yearMax;
  }
  const regions = [...regionMap.values()].map((r) => {
    const list = [...r.codes].map((code) => countryByCode.get(code)).filter(Boolean);
    const population = list.reduce((s, c) => s + popOf(c), 0);
    const totalMid = midpoint(r.totalMin, r.totalMax);
    return {
      name: r.name,
      conflicts: r.conflicts,
      countries: r.codes.size,
      population,
      totalMin: r.totalMin,
      totalMax: r.totalMax,
      totalMid,
      yearMin: r.yearMin,
      yearMax: r.yearMax,
      yearMid: midpoint(r.yearMin, r.yearMax),
      deathsPer100k: population > 0 ? (totalMid / population) * 100000 : null,
    };
  }).sort((a, b) => b.conflicts - a.conflicts || b.population - a.population);

  // Dekady rozpoczęcia
  const decades = [
    { label: 'przed 1950', min: -Infinity, max: 1949 },
    { label: '1950–1969', min: 1950, max: 1969 },
    { label: '1970–1989', min: 1970, max: 1989 },
    { label: '1990–2009', min: 1990, max: 2009 },
    { label: '2010–2019', min: 2010, max: 2019 },
    { label: '2020–2026', min: 2020, max: 2026 },
  ].map((b) => ({
    ...b,
    count: stats.filter((s) => s.startYear >= b.min && s.startYear <= b.max).length,
  }));

  // Religie dominujące – pełne statystyki krajowe, konfliktowe i ofiar
  const dominantMap = new Map();
  const dominantEntry = (key) => {
    if (!dominantMap.has(key)) {
      dominantMap.set(key, {
        key,
        label: RELIGION_LABEL[key] || 'Inne',
        countries: 0,
        conflictCountries: 0,
        population: 0,
        conflictPopulation: 0,
        conflicts: 0,
        deathMin: 0,
        deathMax: 0,
        yearMin: 0,
        yearMax: 0,
        riskCountries: 0,
        riskPopulation: 0,
        riskZones: 0,
      });
    }
    return dominantMap.get(key);
  };
  for (const c of countries) {
    const key = c.religion?.dominant || 'unknown';
    const r = dominantEntry(key);
    const pop = popOf(c);
    r.countries += 1;
    r.population += pop;
    if (c.conflicts.length) {
      r.conflictCountries += 1;
      r.conflictPopulation += pop;
    }
    const risk = riskIndex.byCountry.get(c.cca3);
    if (risk) {
      r.riskCountries += 1;
      r.riskPopulation += pop;
    }
  }
  for (const s of stats) {
    const key = s.religionKey;
    const r = dominantEntry(key);
    r.conflicts += 1;
    r.deathMin += s.totalMin;
    r.deathMax += s.totalMax;
    r.yearMin += s.yearMin;
    r.yearMax += s.yearMax;
  }
  for (const z of riskIndex.zones) {
    const primary = countryByCode.get(z.primary);
    const key = primary?.religion?.dominant || 'unknown';
    dominantEntry(key).riskZones += 1;
  }
  const religions = [...dominantMap.values()].map((r) => {
    const deathMid = midpoint(r.deathMin, r.deathMax);
    return {
      ...r,
      deathMid,
      yearMid: midpoint(r.yearMin, r.yearMax),
      conflictSharePct: r.countries > 0 ? (r.conflictCountries / r.countries) * 100 : 0,
      populationSharePct: totalPopulation > 0 ? (r.population / totalPopulation) * 100 : 0,
      conflictPopulationSharePct: r.population > 0 ? (r.conflictPopulation / r.population) * 100 : 0,
      deathsPer100k: r.population > 0 ? (deathMid / r.population) * 100000 : null,
      deathsPerConflictCountry: r.conflictCountries > 0 ? deathMid / r.conflictCountries : null,
    };
  }).sort((a, b) => b.deathMid - a.deathMid || b.conflictCountries - a.conflictCountries || b.population - a.population);

  // Szacowana liczba wyznawców na podstawie udziałów procentowych w profilach
  const adherentsMap = new Map();
  for (const c of countries) {
    const pop = popOf(c);
    const affected = c.conflicts.length > 0;
    for (const seg of c.religion?.segments || []) {
      if (!adherentsMap.has(seg.key)) {
        adherentsMap.set(seg.key, {
          key: seg.key,
          label: seg.label,
          color: seg.color,
          countries: 0,
          conflictCountries: 0,
          adherents: 0,
          conflictAdherents: 0,
          dominantCountries: 0,
          dominantConflictCountries: 0,
        });
      }
      const a = adherentsMap.get(seg.key);
      const est = pop * ((Number(seg.value) || 0) / 100);
      a.countries += 1;
      a.adherents += est;
      if (affected) {
        a.conflictCountries += 1;
        a.conflictAdherents += est;
      }
      if (c.religion?.dominant === seg.key) {
        a.dominantCountries += 1;
        if (affected) a.dominantConflictCountries += 1;
      }
    }
  }
  const religionAdherents = [...adherentsMap.values()].map((a) => {
    const dom = religions.find((r) => r.key === a.key);
    return {
      ...a,
      conflictSharePct: a.adherents > 0 ? (a.conflictAdherents / a.adherents) * 100 : 0,
      populationSharePct: totalPopulation > 0 ? (a.adherents / totalPopulation) * 100 : 0,
      conflictCountriesSharePct: a.countries > 0 ? (a.conflictCountries / a.countries) * 100 : 0,
      conflicts: dom?.conflicts || 0,
      deathMid: dom?.deathMid || 0,
      deathsPer100k: dom?.deathsPer100k ?? null,
      riskCountries: dom?.riskCountries || 0,
    };
  }).sort((a, b) => b.adherents - a.adherents);

  // Statystyki krajów w konfliktach
  const countryStats = affectedCountries.map((c) => {
    const cs = conflictStatsByCountry.get(c.cca3);
    const risk = riskIndex.byCountry.get(c.cca3);
    return {
      code: c.cca3,
      country: c,
      name: c.name,
      population: popOf(c),
      conflicts: cs.conflicts.length,
      primaryConflicts: cs.primaryConflicts.length,
      intensityCounts: cs.intensityCounts,
      totalMin: cs.totalMin,
      totalMax: cs.totalMax,
      totalMid: cs.totalMid,
      yearMin: cs.yearMin,
      yearMax: cs.yearMax,
      yearMid: cs.yearMid,
      deathsPer100k: cs.deathsPer100k,
      religionKey: c.religion?.dominant || 'unknown',
      religionLabel: RELIGION_LABEL[c.religion?.dominant || 'unknown'] || 'Inne',
      riskLevel: risk?.level || null,
      riskScore: risk?.score || 0,
      riskZones: risk?.zones || [],
    };
  }).sort((a, b) => b.totalMid - a.totalMid || b.conflicts - a.conflicts || a.name.localeCompare(b.name, 'pl'));

  const countriesByConflicts = [...affectedCountries]
    .sort((a, b) => b.conflicts.length - a.conflicts.length || popOf(b) - popOf(a))
    .slice(0, 5)
    .map((c) => ({ name: c.name, code: c.cca3, count: c.conflicts.length }));

  const mostPopulousAffected = [...affectedCountries].sort((a, b) => popOf(b) - popOf(a))[0] || null;
  const mostDeathsPer100k = [...countryStats]
    .filter((s) => s.deathsPer100k != null && s.population > 0)
    .sort((a, b) => b.deathsPer100k - a.deathsPer100k)[0] || null;

  // Strefy ryzyka i zagrożenie konfliktem
  const riskZonesStats = riskIndex.zones.map((z) => {
    const primary = countryByCode.get(z.primary);
    const codes = [...new Set([z.primary, ...(z.countries || [])])];
    const list = codes.map((code) => countryByCode.get(code)).filter(Boolean);
    return {
      ...z,
      primary,
      countriesData: list,
      population: list.reduce((s, c) => s + popOf(c), 0),
      region: primary?.regionPl || 'Inne',
      religionKey: primary?.religion?.dominant || 'unknown',
      religionLabel: RELIGION_LABEL[primary?.religion?.dominant || 'unknown'] || 'Inne',
    };
  }).sort((a, b) => (b.score || 0) - (a.score || 0) || a.name.localeCompare(b.name, 'pl'));

  const riskLevelStats = RISK_LEVEL_ORDER.map((level) => {
    const zones = riskZonesStats.filter((z) => z.level === level);
    const codes = new Set(zones.flatMap((z) => [z.primary, ...(z.countries || [])]));
    const list = [...codes].map((code) => countryByCode.get(code)).filter(Boolean);
    return {
      key: level,
      label: RISK_LEVELS[level].full,
      short: RISK_LEVELS[level].short,
      count: zones.length,
      countries: codes.size,
      population: list.reduce((s, c) => s + popOf(c), 0),
      avgScore: zones.length ? zones.reduce((s, z) => s + (z.score || 0), 0) / zones.length : 0,
    };
  });
  const riskLevelMap = Object.fromEntries(riskLevelStats.map((x) => [x.key, x]));

  const riskCountries = [...riskIndex.byCountry.values()].map((entry) => {
    const c = countryByCode.get(entry.code);
    if (!c) return null;
    return {
      ...entry,
      country: c,
      name: c.name,
      population: popOf(c),
      religionKey: c.religion?.dominant || 'unknown',
      religionLabel: RELIGION_LABEL[c.religion?.dominant || 'unknown'] || 'Inne',
      conflictCount: c.conflicts.length,
    };
  }).filter(Boolean).sort((a, b) => (
    (RISK_LEVELS[a.level]?.rank ?? 9) - (RISK_LEVELS[b.level]?.rank ?? 9)
    || b.score - a.score
    || b.population - a.population
  ));
  const riskPopulation = riskCountries.reduce((s, r) => s + r.population, 0);
  const highRiskCountries = riskCountries.filter((r) => r.level === 'high');
  const highRiskPopulation = highRiskCountries.reduce((s, r) => s + r.population, 0);

  const riskRegionMap = new Map();
  for (const z of riskZonesStats) {
    const name = z.region;
    if (!riskRegionMap.has(name)) {
      riskRegionMap.set(name, {
        name, zones: 0, codes: new Set(), population: 0, high: 0, scoreSum: 0,
      });
    }
    const r = riskRegionMap.get(name);
    r.zones += 1;
    r.high += z.level === 'high' ? 1 : 0;
    r.scoreSum += z.score || 0;
    for (const c of z.countriesData) {
      if (!r.codes.has(c.cca3)) {
        r.codes.add(c.cca3);
        r.population += popOf(c);
      }
    }
  }
  const riskByRegion = [...riskRegionMap.values()].map((r) => ({
    name: r.name,
    zones: r.zones,
    countries: r.codes.size,
    population: r.population,
    high: r.high,
    avgScore: r.zones ? r.scoreSum / r.zones : 0,
  })).sort((a, b) => b.zones - a.zones || b.population - a.population);

  const riskReligionMap = new Map();
  for (const r of riskCountries) {
    if (!riskReligionMap.has(r.religionKey)) {
      riskReligionMap.set(r.religionKey, {
        key: r.religionKey,
        label: r.religionLabel,
        countries: 0,
        population: 0,
        highCountries: 0,
        highPopulation: 0,
        scoreSum: 0,
        zones: 0,
        conflictCountries: 0,
      });
    }
    const entry = riskReligionMap.get(r.religionKey);
    entry.countries += 1;
    entry.population += r.population;
    entry.scoreSum += r.score;
    if (r.conflictCount > 0) entry.conflictCountries += 1;
    if (r.level === 'high') {
      entry.highCountries += 1;
      entry.highPopulation += r.population;
    }
  }
  for (const z of riskZonesStats) {
    if (riskReligionMap.has(z.religionKey)) riskReligionMap.get(z.religionKey).zones += 1;
  }
  const riskByReligion = [...riskReligionMap.values()].map((r) => ({
    ...r,
    avgScore: r.countries ? r.scoreSum / r.countries : 0,
    sharePct: riskCountries.length ? (r.countries / riskCountries.length) * 100 : 0,
  })).sort((a, b) => b.countries - a.countries || b.population - a.population);

  const risk = {
    zones: riskZonesStats,
    levelStats: riskLevelStats,
    levelMap: riskLevelMap,
    countries: riskCountries,
    countryCount: riskCountries.length,
    population: riskPopulation,
    populationShare: totalPopulation > 0 ? (riskPopulation / totalPopulation) * 100 : 0,
    highCountries: highRiskCountries.length,
    highPopulation: highRiskPopulation,
    highPopulationShare: totalPopulation > 0 ? (highRiskPopulation / totalPopulation) * 100 : 0,
    byRegion: riskByRegion,
    byReligion: riskByReligion,
    avgScore: riskZonesStats.length ? riskZonesStats.reduce((s, z) => s + (z.score || 0), 0) / riskZonesStats.length : 0,
    topZone: riskZonesStats[0] || null,
    byContext: Object.fromEntries(['outbreak', 'escalation'].map((k) => [k, riskZonesStats.filter((z) => z.context === k).length])),
  };

  // Migracje i przekazy pieniężne (World Bank Open Data)
  const migrationRows = countries.map((c) => {
    const m = migration?.[c.cca3];
    if (!m) return null;
    const pop = popOf(c);
    const stockValue = m.migrantStock?.value ?? (
      m.migrantStockPct?.value != null && pop > 0 ? Math.round(pop * m.migrantStockPct.value / 100) : null
    );
    const pct = m.migrantStockPct?.value ?? (
      stockValue != null && pop > 0 ? (stockValue / pop) * 100 : null
    );
    if (stockValue == null && m.netMigration?.value == null && m.remittancesReceived?.value == null) return null;
    return {
      code: c.cca3,
      cca2: c.cca2,
      name: c.name,
      country: c,
      population: pop,
      stockValue,
      pct,
      stockYear: m.migrantStock?.year || m.migrantStockPct?.year || null,
      netValue: m.netMigration?.value ?? null,
      netYear: m.netMigration?.year ?? null,
      remittancesValue: m.remittancesReceived?.value ?? null,
      remittancesYear: m.remittancesReceived?.year ?? null,
      remittancesPct: m.remittancesPctGdp?.value ?? null,
      remittancesPctYear: m.remittancesPctGdp?.year ?? null,
    };
  }).filter(Boolean);

  const stockRows = migrationRows.filter((r) => r.stockValue != null).sort((a, b) => b.stockValue - a.stockValue);
  const stockPopulation = stockRows.reduce((s, r) => s + r.population, 0);
  const migrantStockTotal = stockRows.reduce((s, r) => s + r.stockValue, 0);
  const netRowsAll = migrationRows.filter((r) => r.netValue != null);
  const netTotal = netRowsAll.reduce((s, r) => s + r.netValue, 0);
  const netPositive = netRowsAll.filter((r) => r.netValue > 0).length;
  const netNegative = netRowsAll.filter((r) => r.netValue < 0).length;
  const netInflows = [...netRowsAll].filter((r) => r.netValue > 0).sort((a, b) => b.netValue - a.netValue).slice(0, 8)
    .map((r) => ({ code: r.code, name: r.name, value: r.netValue, year: r.netYear }));
  const netOutflows = [...netRowsAll].filter((r) => r.netValue < 0).sort((a, b) => a.netValue - b.netValue).slice(0, 8)
    .map((r) => ({ code: r.code, name: r.name, value: r.netValue, year: r.netYear }));
  const remittanceRows = migrationRows.filter((r) => r.remittancesPct != null).sort((a, b) => b.remittancesPct - a.remittancesPct);
  const remittancesPaidRows = migrationRows.filter((r) => r.remittancesValue != null);
  const remittancesTotal = remittancesPaidRows.reduce((s, r) => s + r.remittancesValue, 0);
  const migrationSummary = {
    countries: migrationRows.length,
    stockCountries: stockRows.length,
    migrantStockTotal,
    migrantSharePct: stockPopulation > 0 ? (migrantStockTotal / stockPopulation) * 100 : 0,
    netCountries: netRowsAll.length,
    netTotal,
    netPositive,
    netNegative,
    remittanceCountries: remittancesPaidRows.length,
    remittancesTotal,
    topDestinations: stockRows.slice(0, 10).map((r) => ({
      code: r.code, cca2: r.cca2, name: r.name, stockValue: r.stockValue, pct: r.pct || 0, year: r.stockYear,
    })),
    topMigrantShares: [...stockRows].filter((r) => r.pct != null).sort((a, b) => b.pct - a.pct).slice(0, 8).map((r) => ({
      code: r.code, cca2: r.cca2, name: r.name, stockValue: r.stockValue, pct: r.pct, year: r.stockYear,
    })),
    topNetInflows: netInflows,
    topNetOutflows: netOutflows,
    topRemittanceDeps: remittanceRows.slice(0, 10).map((r) => ({
      code: r.code, cca2: r.cca2, name: r.name, pct: r.remittancesPct, value: r.remittancesValue, year: r.remittancesPctYear || r.remittancesYear,
    })),
    topRemittanceValues: [...remittancesPaidRows].sort((a, b) => b.remittancesValue - a.remittancesValue).slice(0, 8).map((r) => ({
      code: r.code, cca2: r.cca2, name: r.name, value: r.remittancesValue, pct: r.remittancesPct, year: r.remittancesYear,
    })),
  };

  // Konflikt dnia – deterministyczny, zmienia się o wybranej godzinie odświeżania.
  const featuredOrder = [...stats].sort((a, b) => (
    INTENSITY_ORDER.indexOf(a.intensity) - INTENSITY_ORDER.indexOf(b.intensity)
    || b.yearMax - a.yearMax
    || a.id.localeCompare(b.id)
  ));
  const featuredDay = new Date(`${dateKey}T12:00:00`);
  const featured = featuredOrder[((dayNumber(featuredDay) % featuredOrder.length) + featuredOrder.length) % featuredOrder.length];

  const result = {
    now,
    refreshHour,
    dateKey,
    dateLabel,
    totalPopulation,
    affectedPopulation,
    affectedShare: totalPopulation ? (affectedPopulation / totalPopulation) * 100 : 0,
    affectedCountries: affectedCountries.length,
    majorCountries: majorCountries.length,
    majorPopulation,
    majorShare: totalPopulation ? (majorPopulation / totalPopulation) * 100 : 0,
    lifeOverall: weightedLifeExpectancy(countries, popOf),
    lifeAffected: weightedLifeExpectancy(affectedCountries, popOf),
    byIntensity,
    casualties,
    stats,
    byYear,
    byTotal,
    newest,
    oldest,
    medianAge,
    averageAge,
    startedThisYear,
    regions,
    decades,
    religions,
    religionAdherents,
    countryStats,
    risk,
    migration: migrationSummary,
    countriesByConflicts,
    mostPopulousAffected,
    mostDeathsPer100k,
    featured,
    conflictCount: conflicts.length,
    countryCount: countries.length,
    riskZoneCount: riskZonesStats.length,
    sourceCount: countries.filter((c) => c.conflicts.length > 0).length,
  };
  result.trivia = buildGlobalFacts({ report: result, countries, migrationCountries: migration });
  return result;
}

/* ------------------------------------------------------------------ */
/*  Widok raportu                                                      */
/* ------------------------------------------------------------------ */

function kpi(label, value, sub) {
  return `
    <div class="report-kpi">
      <span class="rk-label">${label}</span>
      <strong class="rk-value">${value}</strong>
      <small class="rk-sub">${sub}</small>
    </div>`;
}

function casualtyCell(stat, yeared = false) {
  const min = yeared ? stat.yearMin : stat.totalMin;
  const max = yeared ? stat.yearMax : stat.totalMax;
  const full = fmtCasualtyRange(min, max, { compact: false });
  return `<span class="report-cas-range" title="${escapeHtml(stat.note || 'Szacunek redakcyjny')}">${fmtCasualtyRange(min, max)}</span><span class="report-cas-full">${full}</span>`;
}

function conflictRow(stat) {
  const flag = stat.primary ? flagHtml(stat.primary.cca2) : '';
  return `
    <tr>
      <td>
        <button type="button" class="report-conflict-link" data-report-conflict="${escapeHtml(stat.id)}">
          <i class="int-dot int-dot--${stat.intensity}"></i>
          <span>${escapeHtml(stat.title)}</span>
        </button>
      </td>
      <td class="report-country-cell"><span class="report-flag">${flag}</span>${escapeHtml(stat.primary?.name || '—')}</td>
      <td class="num">${casualtyCell(stat, false)}</td>
      <td class="num">${casualtyCell(stat, true)}</td>
    </tr>`;
}

function casualtyTable(rows) {
  return `
    <div class="report-table-wrap">
      <table class="report-table">
        <thead>
          <tr>
            <th>Konflikt</th>
            <th>Kraj</th>
            <th class="num">Od początku</th>
            <th class="num">W ${SNAPSHOT.getUTCFullYear()} r.</th>
          </tr>
        </thead>
        <tbody>${rows.map(conflictRow).join('')}</tbody>
      </table>
    </div>`;
}

function fmtRate(v) {
  if (v == null || !Number.isFinite(v)) return '—';
  if (v >= 100) return fmtInt(Math.round(v));
  if (v >= 10) return fmtDec1(v);
  return fmtDec2(v);
}

const refreshFmt = new Intl.DateTimeFormat('pl-PL', {
  day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
});

function formatRefreshStamp(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : refreshFmt.format(d);
}

function riskBadge(level) {
  const l = RISK_LEVELS[level];
  if (!l) return '<span class="report-muted">—</span>';
  return `<span class="risk-badge risk-badge--${level}"><i></i>${escapeHtml(l.short)}</span>`;
}

function riskRow(z) {
  const flag = z.primary ? flagHtml(z.primary.cca2) : '';
  return `
    <tr>
      <td>
        <button type="button" class="report-conflict-link report-risk-link" data-report-risk="${escapeHtml(z.id)}">
          <i class="risk-dot-mark risk-dot-mark--${z.level}"></i>
          <span>${escapeHtml(z.name)}</span>
        </button>
        <small class="report-table-sub">${escapeHtml(RISK_CONTEXT[z.context] || 'Strefa ryzyka')}</small>
      </td>
      <td class="report-country-cell"><span class="report-flag">${flag}</span>${escapeHtml(z.primary?.name || '—')}</td>
      <td>${riskBadge(z.level)}</td>
      <td class="num">${z.score}/100</td>
      <td class="num">${fmtPopShort(z.population)}</td>
      <td class="report-driver-cell">${escapeHtml((z.drivers || []).slice(0, 2).join(' · '))}</td>
    </tr>`;
}

function riskTable(rows) {
  return `
    <div class="report-table-wrap">
      <table class="report-table report-table--wide">
        <thead>
          <tr>
            <th>Strefa ryzyka</th>
            <th>Kraj główny</th>
            <th>Poziom</th>
            <th class="num">Wynik</th>
            <th class="num">Ludność</th>
            <th>Czynniki</th>
          </tr>
        </thead>
        <tbody>${rows.map(riskRow).join('')}</tbody>
      </table>
    </div>`;
}

function countryStatRow(s) {
  const flag = flagHtml(s.country.cca2);
  const hasDeaths = s.totalMax > 0;
  const hasYear = s.yearMax > 0;
  const note = 'Ofiary przypisane konfliktom, których kraj jest głównym obszarem.';
  return `
    <tr>
      <td>
        <button type="button" class="report-conflict-link report-country-link" data-report-country="${escapeHtml(s.code)}">
          <span class="report-flag">${flag}</span><span>${escapeHtml(s.name)}</span>
        </button>
      </td>
      <td class="num">${s.conflicts}<small class="report-cell-sub">${s.primaryConflicts} gł.</small></td>
      <td class="num">${hasDeaths ? casualtyCell({ ...s, note }) : '—'}</td>
      <td class="num">${hasYear ? casualtyCell({ ...s, note }, true) : '—'}</td>
      <td class="num">${fmtRate(s.deathsPer100k)}</td>
      <td class="num">${fmtPopShort(s.population)}</td>
      <td>${escapeHtml(s.religionLabel)}</td>
      <td>${riskBadge(s.riskLevel)}</td>
    </tr>`;
}

function countryStatsTable(rows) {
  return `
    <div class="report-table-wrap">
      <table class="report-table report-table--wide">
        <thead>
          <tr>
            <th>Kraj</th>
            <th class="num">Konflikty</th>
            <th class="num">Ofiary od początku</th>
            <th class="num">Ofiary w ${SNAPSHOT.getUTCFullYear()} r.</th>
            <th class="num">Na 100 tys.</th>
            <th class="num">Ludność</th>
            <th>Religia dom.</th>
            <th>Ryzyko</th>
          </tr>
        </thead>
        <tbody>${rows.map(countryStatRow).join('')}</tbody>
      </table>
    </div>`;
}

function dominantReligionTable(rows) {
  const body = rows.map((x) => `
    <tr>
      <td><strong class="report-row-title">${escapeHtml(x.label)}</strong></td>
      <td class="num">${x.countries}</td>
      <td class="num">${x.conflictCountries}<small class="report-cell-sub">${fmtDec1(x.conflictSharePct)}%</small></td>
      <td class="num">${fmtPopShort(x.population)}</td>
      <td class="num">${fmtPopShort(x.conflictPopulation)}</td>
      <td class="num">${x.conflicts}</td>
      <td class="num">${x.deathMax > 0 ? `${fmtCasualtyRange(x.deathMin, x.deathMax)}<small class="report-cell-sub">≈ ${fmtInt(Math.round(x.deathMid))}</small>` : '—'}</td>
      <td class="num">${fmtRate(x.deathsPer100k)}</td>
      <td class="num">${x.riskCountries}</td>
    </tr>`).join('');
  return `
    <div class="report-table-wrap">
      <table class="report-table report-table--wide">
        <thead>
          <tr>
            <th>Religia dominująca</th>
            <th class="num">Kraje</th>
            <th class="num">W konfliktach</th>
            <th class="num">Ludność</th>
            <th class="num">Ludność w konfliktach</th>
            <th class="num">Konflikty</th>
            <th class="num">Ofiary od początku</th>
            <th class="num">Na 100 tys.</th>
            <th class="num">Kraje zagrożone</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
      </table>
    </div>`;
}

function adherentsTable(rows) {
  const body = rows.map((a) => `
    <tr>
      <td><span class="report-rel-dot" style="background:${escapeHtml(a.color || '#7b898c')}"></span><strong class="report-row-title">${escapeHtml(a.label)}</strong></td>
      <td class="num">${fmtPopShort(a.adherents)}</td>
      <td class="num">${fmtPopShort(a.conflictAdherents)}</td>
      <td class="num">${fmtDec1(a.conflictSharePct)}%</td>
      <td class="num">${a.countries}</td>
      <td class="num">${a.dominantCountries}</td>
      <td class="num">${a.conflicts}</td>
      <td class="num">${a.deathMid > 0 ? fmtInt(Math.round(a.deathMid)) : '—'}</td>
    </tr>`).join('');
  return `
    <div class="report-table-wrap">
      <table class="report-table report-table--wide">
        <thead>
          <tr>
            <th>Wyznanie</th>
            <th class="num">Wyznawcy (szac.)</th>
            <th class="num">W krajach konfliktów</th>
            <th class="num">Udział w konfliktach</th>
            <th class="num">Kraje obecne</th>
            <th class="num">Kraje dominujące</th>
            <th class="num">Konflikty</th>
            <th class="num">Ofiary (dom.)</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
      </table>
    </div>`;
}

function renderReportHtml(r, lastRefresh, refreshMeta = {}) {
  const { byIntensity, casualties, risk } = r;
  const year = SNAPSHOT.getUTCFullYear();
  const maxRegion = Math.max(1, ...r.regions.map((x) => x.conflicts));
  const maxDecade = Math.max(1, ...r.decades.map((x) => x.count));
  const f = r.featured;
  const fc = f.conflict;
  const refreshStamp = formatRefreshStamp(refreshMeta.refreshedAt || snapshotMeta.refreshedAt);
  const startedByIntensity = INTENSITY_ORDER
    .map((k) => ({ k, n: r.startedThisYear.filter((s) => s.intensity === k).length }))
    .filter((x) => x.n > 0)
    .map((x) => `${x.n} ${x.k === 'major' ? 'wysokiej' : x.k === 'minor' ? 'średniej' : 'niskiej'}`)
    .join(' · ');

  const kpis = [
    kpi('Aktywne konflikty', String(r.conflictCount), `${byIntensity.major.count} wysokich · ${byIntensity.minor.count} średnich · ${byIntensity.low.count} niskich`),
    kpi('Ludność w profilach', fmtPopShort(r.totalPopulation), `${r.countryCount} krajów i terytoriów`),
    kpi('W krajach konfliktów', fmtPopShort(r.affectedPopulation), `${fmtDec1(r.affectedShare)}% ogółu · ${r.affectedCountries} krajów`),
    kpi('Ofiary śmiertelne – szacunek', fmtCasualtyRange(casualties.totalMin, casualties.totalMax), `suma dla ${r.conflictCount} konfliktów od początku`),
    kpi(`Ofiary w ${year} r.`, fmtCasualtyRange(casualties.yearMin, casualties.yearMax), `szacunek dla ${r.conflictCount} konfliktów`),
    kpi('Strefy zagrożenia', String(r.riskZoneCount), `${risk.levelMap.high?.count || 0} wysokich · ${risk.countryCount} krajów w ocenie`),
  ].join('');

  const intensityBars = INTENSITY_ORDER.map((key) => {
    const b = byIntensity[key];
    const pct = Math.max(4, Math.round((b.count / r.conflictCount) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label"><i class="int-dot int-dot--${key}"></i>${INTENSITY_FULL[key]}</span>
          <strong>${b.count}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--${key}" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">${b.countries} ${plural(b.countries, 'kraj', 'kraje', 'krajów')} · ofiary od początku ${fmtCasualtyRange(b.totalMin, b.totalMax)} · w ${year} r. ${fmtCasualtyRange(b.yearMin, b.yearMax)}</div>
      </div>`;
  }).join('');

  const topCasualty = r.byYear.slice(0, 8);
  const maxYearMid = Math.max(1, ...topCasualty.map((x) => x.yearMid));
  const casualtyBars = topCasualty.map((s) => {
    const pct = Math.max(4, Math.round((s.yearMid / maxYearMid) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label">${escapeHtml(s.title)}</span>
          <strong>${fmtCasualtyRange(s.yearMin, s.yearMax)}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--${s.intensity}" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">${escapeHtml(s.primary?.name || '')} · ≈ ${fmtInt(Math.round(s.yearMid))} ofiar w ${year} r. · ${fmtDec1(s.shareOfTotal)}% wszystkich ofiar od początku</div>
      </div>`;
  }).join('');

  const regionBars = r.regions.map((reg) => {
    const pct = Math.max(5, Math.round((reg.conflicts / maxRegion) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label">${escapeHtml(reg.name)}</span>
          <strong>${reg.conflicts} ${plural(reg.conflicts, 'konflikt', 'konflikty', 'konfliktów')}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--region" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">${reg.countries} ${plural(reg.countries, 'kraj', 'kraje', 'krajów')} · ${fmtPopShort(reg.population)} ludzi · ofiary ${fmtCasualtyRange(reg.totalMin, reg.totalMax)}</div>
      </div>`;
  }).join('');

  const decadeBars = r.decades.map((d) => {
    const pct = Math.max(3, Math.round((d.count / maxDecade) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label">${escapeHtml(d.label)}</span>
          <strong>${d.count}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--time" style="width:${pct}%"></span></div>
      </div>`;
  }).join('');

  const startedList = r.startedThisYear.length
    ? `<ul class="report-mini-list">${r.startedThisYear.map((s) => `
        <li>
          <button type="button" class="report-mini-link" data-report-conflict="${escapeHtml(s.id)}">
            <span class="report-flag">${s.primary ? flagHtml(s.primary.cca2) : ''}</span>
            <span>
              <strong>${escapeHtml(s.title)}</strong>
              <small>${escapeHtml(s.primary?.name || '')} · ${escapeHtml(conflictStartPhrase(s.conflict))}</small>
            </span>
            <em class="report-int report-int--${s.intensity}">${INTENSITY_FULL[s.intensity].split(' ')[0]}</em>
          </button>
        </li>`).join('')}</ul>`
    : '<p class="report-empty">W tym roku nie odnotowano nowych konfliktów w zestawieniu.</p>';

  const religionChips = r.religions
    .filter((x) => x.conflictCountries > 0)
    .sort((a, b) => b.conflictCountries - a.conflictCountries)
    .map((x) => `<span class="report-chip">${escapeHtml(x.label)} <b>${x.conflictCountries}</b></span>`)
    .join('');

  const maxRiskLevel = Math.max(1, ...risk.levelStats.map((x) => x.count));
  const riskLevelBars = risk.levelStats.map((l) => {
    const pct = Math.max(4, Math.round((l.count / maxRiskLevel) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label"><i class="risk-dot-mark risk-dot-mark--${l.key}"></i>${escapeHtml(l.label)}</span>
          <strong>${l.count} ${plural(l.count, 'strefa', 'strefy', 'stref')}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--risk-${l.key}" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">${l.countries} ${plural(l.countries, 'kraj', 'kraje', 'krajów')} · ${fmtPopShort(l.population)} ludzi · średni wynik ${fmtDec1(l.avgScore)}/100</div>
      </div>`;
  }).join('');

  const maxRiskRegion = Math.max(1, ...risk.byRegion.map((x) => x.zones));
  const riskRegionBars = risk.byRegion.map((reg) => {
    const pct = Math.max(5, Math.round((reg.zones / maxRiskRegion) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label">${escapeHtml(reg.name)}</span>
          <strong>${reg.zones} ${plural(reg.zones, 'strefa', 'strefy', 'stref')}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--risk-region" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">${reg.countries} ${plural(reg.countries, 'kraj', 'kraje', 'krajów')} · ${fmtPopShort(reg.population)} ludzi · wysokie: ${reg.high}</div>
      </div>`;
  }).join('');

  const maxRiskReligion = Math.max(1, ...risk.byReligion.map((x) => x.countries));
  const riskReligionBars = risk.byReligion.map((rel) => {
    const pct = Math.max(5, Math.round((rel.countries / maxRiskReligion) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label">${escapeHtml(rel.label)}</span>
          <strong>${rel.countries} ${plural(rel.countries, 'kraj', 'kraje', 'krajów')}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--religion" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">${fmtPopShort(rel.population)} ludzi · wysokie: ${rel.highCountries} · ${rel.zones} ${plural(rel.zones, 'strefa', 'strefy', 'stref')}</div>
      </div>`;
  }).join('');

  const topRiskZones = risk.zones.slice(0, 12);

  // Migracje – wykresy słupkowe
  const mig = r.migration;
  const maxDest = Math.max(1, ...mig.topDestinations.map((x) => x.stockValue || 0));
  const migrationDestBars = mig.topDestinations.map((d) => {
    const pct = Math.max(5, Math.round(((d.stockValue || 0) / maxDest) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label"><span class="report-flag report-flag--inline">${flagHtml(d.cca2)}</span>${escapeHtml(d.name)}</span>
          <strong>${fmtPopShort(d.stockValue)}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--migration" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">${fmtDec1(d.pct)}% ludności kraju · ${d.year || 'b.d.'}</div>
      </div>`;
  }).join('');

  const maxRemitDep = Math.max(1, ...mig.topRemittanceDeps.map((x) => x.pct || 0));
  const migrationRemitBars = mig.topRemittanceDeps.map((d) => {
    const pct = Math.max(5, Math.round(((d.pct || 0) / maxRemitDep) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label"><span class="report-flag report-flag--inline">${flagHtml(d.cca2)}</span>${escapeHtml(d.name)}</span>
          <strong>${fmtDec1(d.pct)}% PKB</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--remit" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">${fmtUsdShort(d.value)} przekazów · ${d.year || 'b.d.'}</div>
      </div>`;
  }).join('');

  const maxInflow = Math.max(1, ...mig.topNetInflows.map((x) => Math.abs(x.value || 0)));
  const migrationInflowBars = mig.topNetInflows.map((d) => {
    const pct = Math.max(5, Math.round((Math.abs(d.value || 0) / maxInflow) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label">${escapeHtml(d.name)}</span>
          <strong class="report-pos">${fmtSignedInt(d.value)}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--inflow" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">saldo migracji · ${d.year || 'b.d.'}</div>
      </div>`;
  }).join('');

  const maxOutflow = Math.max(1, ...mig.topNetOutflows.map((x) => Math.abs(x.value || 0)));
  const migrationOutflowBars = mig.topNetOutflows.map((d) => {
    const pct = Math.max(5, Math.round((Math.abs(d.value || 0) / maxOutflow) * 100));
    return `
      <div class="report-bar-row">
        <div class="report-bar-head">
          <span class="report-bar-label">${escapeHtml(d.name)}</span>
          <strong class="report-neg">${fmtSignedInt(d.value)}</strong>
        </div>
        <div class="report-bar-track"><span class="report-bar-fill report-bar-fill--outflow" style="width:${pct}%"></span></div>
        <div class="report-bar-sub">saldo migracji · ${d.year || 'b.d.'}</div>
      </div>`;
  }).join('');

  const topDest = mig.topDestinations[0];
  const topRemitDep = mig.topRemittanceDeps[0];

  const records = [
    [`Najkrwawszy konflikt w ${year} r.`, `${escapeHtml(r.byYear[0].title)}`, fmtCasualtyRange(r.byYear[0].yearMin, r.byYear[0].yearMax)],
    ['Najwięcej ofiar od początku', `${escapeHtml(r.byTotal[0].title)}`, fmtCasualtyRange(r.byTotal[0].totalMin, r.byTotal[0].totalMax)],
    ['Najwyższy odsetek ofiar', `${escapeHtml(r.mostDeathsPer100k?.name || '—')}`, r.mostDeathsPer100k ? `${fmtRate(r.mostDeathsPer100k.deathsPer100k)} / 100 tys.` : '—'],
    ['Kraj z największą liczbą konfliktów', `${escapeHtml(r.countriesByConflicts[0].name)}`, `${r.countriesByConflicts[0].count} ${plural(r.countriesByConflicts[0].count, 'konflikt', 'konflikty', 'konfliktów')}`],
    ['Najludniejszy kraj w konflikcie', `${escapeHtml(r.mostPopulousAffected?.name || '—')}`, r.mostPopulousAffected ? fmtPopShort(r.mostPopulousAffected.population?.value || 0) : '—'],
    ['Najdłużej trwający konflikt', `${escapeHtml(r.oldest.title)}`, `${yearsLabel(r.oldest.years)}`],
    ['Najnowszy konflikt', `${escapeHtml(r.newest.title)}`, conflictStartShortSafe(r.newest)],
    ['Najwyżej oceniana strefa ryzyka', `${escapeHtml(risk.topZone?.name || '—')}`, risk.topZone ? `${risk.topZone.score}/100 · ${RISK_LEVELS[risk.topZone.level]?.short || ''}` : '—'],
  ].map(([label, value, meta]) => `
    <li>
      <span>${label}</span>
      <strong>${value}</strong>
      <em>${meta}</em>
    </li>`).join('');

  return `
    <div class="modal-backdrop" data-report-close></div>
    <div class="modal-card report-card" role="dialog" aria-modal="true" aria-labelledby="reportTitle" tabindex="-1">
      <button type="button" class="modal-close" data-report-close aria-label="Zamknij raport dnia">${icon('x', 19)}</button>
      <div class="modal-scroll report-scroll">
        <header class="report-head">
          <div class="report-head-main">
            <span class="eyebrow">Raport dnia · ${escapeHtml(r.dateLabel)}</span>
            <h2 id="reportTitle">Świat w <em>liczbach</em></h2>
            <p class="modal-lead">Wojny, ofiary, migracje i strefy ryzyka w jednym dziennym zestawieniu. Raport przelicza się automatycznie codziennie o ${escapeHtml(r.refreshHour)}, a dane bazowe pochodzą z migawki z ${escapeHtml(SNAPSHOT_LABEL)} r.</p>
            <div class="report-head-rating">${ratingWidgetHtml('content:report', { label: 'Oceń raport dnia', compact: true })}</div>
          </div>
          <div class="report-clock" aria-live="polite">
            <span class="report-clock-label">Następne odświeżenie</span>
            <strong data-report-countdown>${escapeHtml(formatCountdown(nextScheduledRefresh(r.now, r.refreshHour) - r.now))}</strong>
            <span class="report-clock-sub" data-report-updated>${escapeHtml(formatUpdated(lastRefresh))}</span>
            ${refreshStamp ? `<span class="report-clock-sub report-clock-meta">Dane odświeżone: ${escapeHtml(refreshStamp)}</span>` : ''}
            <button type="button" class="report-refresh-btn" data-report-refresh>${icon('refresh', 13)} Odśwież teraz</button>
          </div>
        </header>

        <div class="report-kpis">${kpis}</div>

        <section class="report-feature" aria-label="Konflikt dnia">
          <div class="report-feature-top">
            <span class="eyebrow">Konflikt dnia</span>
            <span class="report-int report-int--${f.intensity}"><i></i>${INTENSITY_FULL[f.intensity]}</span>
          </div>
          <div class="report-feature-body">
            <span class="report-feature-flag">${f.primary ? flagHtml(f.primary.cca2) : ''}</span>
            <div>
              <h3>${escapeHtml(f.title)}</h3>
              <p class="report-feature-meta">${escapeHtml(f.primary?.name || '')} · ${escapeHtml(conflictStartLong(fc))} · trwa ${escapeHtml(conflictDuration(fc))}</p>
            </div>
          </div>
          <p class="report-feature-summary">${escapeHtml(fc.summary || '')}</p>
          <div class="report-feature-foot">
            <div class="report-feature-stat"><strong>${fmtCasualtyRange(f.totalMin, f.totalMax)}</strong><span>ofiary od początku (szac.)</span></div>
            <div class="report-feature-stat"><strong>${fmtCasualtyRange(f.yearMin, f.yearMax)}</strong><span>ofiary w ${year} r. (szac.)</span></div>
            <button type="button" class="report-show-btn" data-report-conflict="${escapeHtml(f.id)}">Pokaż na globusie ${icon('arrowUpRight', 13)}</button>
          </div>
        </section>

        <h3>Wojny i ofiary</h3>
        <div class="report-panel">
          <div class="report-panel-title">Konflikty według intensywności</div>
          <div class="report-bars">${intensityBars}</div>
        </div>

        <div class="report-panel">
          <div class="report-panel-title">Zgony w konfliktach – wskaźniki</div>
          <dl class="report-stats report-stats--grid">
            <div><dt>Szacunek punktowy – od początku</dt><dd>${fmtInt(Math.round(casualties.totalMid))} <small>środek zakresu ${fmtInt(casualties.totalMin)}–${fmtInt(casualties.totalMax)}</small></dd></div>
            <div><dt>Szacunek punktowy – w ${year} r.</dt><dd>${fmtInt(Math.round(casualties.yearMid))} <small>środek zakresu ${fmtInt(casualties.yearMin)}–${fmtInt(casualties.yearMax)}</small></dd></div>
            <div><dt>Średnio dziennie w ${year} r.</dt><dd>≈ ${fmtInt(Math.round(casualties.yearPerDay))} osób <small>${casualties.elapsedYearDays} dni do daty migawki</small></dd></div>
            <div><dt>Średnio dziennie – suma średnich z konfliktów</dt><dd>≈ ${fmtInt(Math.round(casualties.totalPerActiveDay))} osób <small>liczone od początku każdego konfliktu</small></dd></div>
            <div><dt>Ofiary na 100 tys. mieszkańców krajów objętych</dt><dd>${casualties.per100kAffected == null ? '—' : fmtDec1(casualties.per100kAffected)} <small>wobec ${fmtPopShort(r.affectedPopulation)} ludzi</small></dd></div>
            <div><dt>Ofiary jako odsetek ludności krajów objętych</dt><dd>${casualties.shareAffectedPct == null ? '—' : `${fmtDec2(casualties.shareAffectedPct)}%`} <small>sumy konfliktów mogą się nakładać</small></dd></div>
          </dl>
        </div>

        <div class="report-panel">
          <div class="report-panel-head">
            <div class="report-panel-title">Najkrwawsze konflikty w ${year} r.</div>
            <span class="report-panel-hint">8 najwyższych szacunków dziennych</span>
          </div>
          <div class="report-bars report-bars--compact">${casualtyBars}</div>
        </div>

        <div class="report-panel">
          <div class="report-panel-head">
            <div class="report-panel-title">Ofiary śmiertelne – szacunki</div>
            <span class="report-panel-hint">${r.byYear.length} konfliktów · sortowanie: liczba ofiar w ${year} r.</span>
          </div>
          ${casualtyTable(r.byYear.slice(0, 8))}
          <details class="report-details">
            <summary>Pełna tabela – wszystkie ${r.conflictCount} konflikty</summary>
            ${casualtyTable(r.byYear)}
          </details>
          <p class="report-note">Zakresy obejmują ofiary śmiertelne wszystkich stron, w tym ludność cywilną, jeśli źródła ją uwzględniają. Są to szacunki redakcyjne na podstawie raportów ONZ, ACLED, danych rządowych i haseł Wikipedii – często niepełne i trudne do weryfikacji. Sumy różnych konfliktów mogą się nakładać (np. Pakistan występuje w konflikcie z Afganistanem i w Kaszmirze).</p>
        </div>

        <h3>Zagrożenie konfliktem zbrojnym</h3>
        <div class="report-mini-grid report-mini-grid--5">
          <div class="report-mini"><span>Strefy ryzyka</span><strong>${risk.countries.length ? r.riskZoneCount : 0}</strong><small>${risk.levelMap.high?.count || 0} wysokich · ${risk.byContext.escalation || 0} eskalacji</small></div>
          <div class="report-mini"><span>Kraje w strefach ryzyka</span><strong>${risk.countryCount}</strong><small>${fmtPopShort(risk.population)} · ${fmtDec1(risk.populationShare)}% ogółu</small></div>
          <div class="report-mini"><span>Wysokie zagrożenie</span><strong>${risk.highCountries} krajów</strong><small>${fmtPopShort(risk.highPopulation)} ludzi</small></div>
          <div class="report-mini"><span>Średni wynik oceny</span><strong>${fmtDec1(risk.avgScore)}/100</strong><small>${risk.byContext.outbreak || 0} nowych · ${risk.byContext.escalation || 0} eskalacji</small></div>
          <div class="report-mini"><span>Najwyżej oceniana strefa</span><strong>${risk.topZone ? risk.topZone.score : '—'}/100</strong><small>${escapeHtml(risk.topZone?.name || '—')}</small></div>
        </div>
        <div class="report-panel">
          <div class="report-panel-title">Poziomy zagrożenia</div>
          <div class="report-bars">${riskLevelBars}</div>
        </div>
        <div class="report-two-col">
          <div class="report-panel">
            <div class="report-panel-title">Strefy ryzyka według regionu</div>
            <div class="report-bars report-bars--compact">${riskRegionBars}</div>
          </div>
          <div class="report-panel">
            <div class="report-panel-title">Kraje w ryzyku według religii dominującej</div>
            <div class="report-bars report-bars--compact">${riskReligionBars}</div>
          </div>
        </div>
        <div class="report-panel">
          <div class="report-panel-head">
            <div class="report-panel-title">Strefy zagrożenia – ocena redakcyjna</div>
            <span class="report-panel-hint">${r.riskZoneCount} stref · skala 0–100</span>
          </div>
          ${riskTable(topRiskZones)}
          <details class="report-details">
            <summary>Pełna tabela – wszystkie ${r.riskZoneCount} stref ryzyka</summary>
            ${riskTable(risk.zones)}
          </details>
          <p class="report-note">Ocena 0–100 to redakcyjne podsumowanie czynników strukturalnych: napięć politycznych, obecności grup zbrojnych, sporów terytorialnych i historii przemocy. Nie jest to prognoza ani oficjalny wskaźnik ONZ – służy do porównawczego pokazania, gdzie ryzyko wybuchu lub eskalacji konfliktu jest najwyższe. Kliknij nazwę strefy, aby otworzyć ją na globusie i w profilu kraju.</p>
        </div>

        <h3>Ludność i regiony</h3>
        <div class="report-two-col">
          <div class="report-panel">
            <div class="report-panel-title">Ludność w cieniu wojen</div>
            <dl class="report-stats">
              <div><dt>Kraje objęte jakimkolwiek konfliktem</dt><dd>${r.affectedCountries} · ${fmtPopShort(r.affectedPopulation)} <small>${fmtDec1(r.affectedShare)}% ogółu</small></dd></div>
              <div><dt>Kraje z konfliktem wysokiej intensywności</dt><dd>${r.majorCountries} · ${fmtPopShort(r.majorPopulation)} <small>${fmtDec1(r.majorShare)}% ogółu</small></dd></div>
              <div><dt>Oczekiwana długość życia (ważona ludnością)</dt><dd>${r.lifeOverall == null ? 'b.d.' : `${fmtDec1(r.lifeOverall)} lat`} <small>w krajach konfliktu: ${r.lifeAffected == null ? 'b.d.' : `${fmtDec1(r.lifeAffected)} lat`}</small></dd></div>
              <div><dt>Kraje konfliktów według religii dominującej</dt><dd class="report-chips">${religionChips}</dd></div>
            </dl>
          </div>
          <div class="report-panel">
            <div class="report-panel-title">Konflikty według regionu</div>
            <div class="report-bars">${regionBars}</div>
          </div>
        </div>

        <h3>Migracje i przekazy pieniężne</h3>
        <div class="report-mini-grid report-mini-grid--5">
          <div class="report-mini"><span>Imigranci w profilach</span><strong>${fmtPopShort(mig.migrantStockTotal)}</strong><small>${fmtDec1(mig.migrantSharePct)}% mieszkańców profili z danymi</small></div>
          <div class="report-mini"><span>Saldo migracji</span><strong>${fmtSignedInt(mig.netTotal)}</strong><small>${mig.netPositive} krajów z plusem · ${mig.netNegative} z minusem</small></div>
          <div class="report-mini"><span>Przekazy pieniężne</span><strong>${fmtUsdShort(mig.remittancesTotal)}</strong><small>łącznie w ${mig.remittanceCountries} krajach z danymi</small></div>
          <div class="report-mini"><span>Największa destynacja</span><strong>${escapeHtml(topDest?.name || '—')}</strong><small>${topDest ? `${fmtPopShort(topDest.stockValue)} imigrantów · ${fmtDec1(topDest.pct)}% ludności` : 'brak danych'}</small></div>
          <div class="report-mini"><span>Największa zależność od przekazów</span><strong>${topRemitDep ? `${fmtDec1(topRemitDep.pct)}% PKB` : '—'}</strong><small>${escapeHtml(topRemitDep?.name || 'brak danych')}</small></div>
        </div>
        <div class="report-two-col">
          <div class="report-panel">
            <div class="report-panel-head">
              <div class="report-panel-title">Największe destynacje imigrantów</div>
              <span class="report-panel-hint">zasób imigrantów · najnowsze roczniki</span>
            </div>
            <div class="report-bars report-bars--compact">${migrationDestBars || '<p class="report-empty">Brak danych migracyjnych.</p>'}</div>
          </div>
          <div class="report-panel">
            <div class="report-panel-head">
              <div class="report-panel-title">Zależność od przekazów z zagranicy</div>
              <span class="report-panel-hint">% PKB · najnowsze roczniki</span>
            </div>
            <div class="report-bars report-bars--compact">${migrationRemitBars || '<p class="report-empty">Brak danych o przekazach.</p>'}</div>
          </div>
        </div>
        <div class="report-two-col">
          <div class="report-panel">
            <div class="report-panel-title">Dodatnie saldo migracji</div>
            <div class="report-bars report-bars--compact">${migrationInflowBars || '<p class="report-empty">Brak danych.</p>'}</div>
          </div>
          <div class="report-panel">
            <div class="report-panel-title">Ujemne saldo migracji</div>
            <div class="report-bars report-bars--compact">${migrationOutflowBars || '<p class="report-empty">Brak danych.</p>'}</div>
          </div>
        </div>
        <p class="report-note">Migracje: World Bank Open Data (WDI; UN DESA, IMF Balance of Payments). „Imigranci” to zasób ludności urodzonej za granicą według najnowszego dostępnego roku (zwykle 2024), a „saldo migracji” to najnowszy rocznik (zwykle 2025). Lata i pokrycie krajów różnią się między wskaźnikami; brak danych nie oznacza braku migracji. Wskaźniki dotyczące przekazów obejmują przekazy osobiste otrzymane z zagranicy.</p>

        <h3>Kraje w konfliktach – statystyki</h3>
        <div class="report-panel">
          <div class="report-panel-head">
            <div class="report-panel-title">Kraje objęte konfliktami</div>
            <span class="report-panel-hint">${r.affectedCountries} krajów · sortowanie: ofiary przypisane</span>
          </div>
          ${countryStatsTable(r.countryStats.slice(0, 12))}
          <details class="report-details">
            <summary>Pełna tabela – wszystkie ${r.affectedCountries} kraje</summary>
            ${countryStatsTable(r.countryStats)}
          </details>
          <p class="report-note">Ofiary przypisano wyłącznie konfliktom, których kraj jest głównym obszarem (kolumna „gł.”), żeby nie sumować tych samych zgonów wiele razy. Liczba konfliktów obejmuje wszystkie konflikty, w których kraj występuje jako strona lub terytorium. Wskaźnik „na 100 tys.” to szacunek punktowy ofiar od początku na 100 tys. mieszkańców kraju.</p>
        </div>

        <h3>Religie i wyznania – statystyki</h3>
        <div class="report-panel">
          <div class="report-panel-head">
            <div class="report-panel-title">Religie dominujące a konflikty i ofiary</div>
            <span class="report-panel-hint">${r.religions.length} kategorii · podział wg religii dominującej kraju</span>
          </div>
          ${dominantReligionTable(r.religions)}
          <p class="report-note">Podział według religii dominującej w danym kraju (nie według wyznania ofiar). „Ofiary” to szacunki przypisane konfliktom, których głównym obszarem jest kraj o tej religii dominującej. Kategorie „Brak danych” i „Brak wyznania” obejmują różne przypadki i nie są religiami w sensie wspólnoty.</p>
        </div>
        <div class="report-panel">
          <div class="report-panel-head">
            <div class="report-panel-title">Szacowana liczba wyznawców</div>
            <span class="report-panel-hint">udziały procentowe z profili × ludność krajów</span>
          </div>
          ${adherentsTable(r.religionAdherents)}
          <p class="report-note">Liczby wyznawców to przybliżenie: suma udziałów procentowych z CIA World Factbook i spisów krajowych pomnożonych przez ludność. Nie są to oficjalne statystyki wyznaniowe; kategorie „Inne”, „Brak danych” i „Brak wyznania” mają różne znaczenie w poszczególnych krajach.</p>
        </div>

        <h3>Konflikty w czasie</h3>
        <div class="report-mini-grid">
          <div class="report-mini"><span>Mediana wieku konfliktów</span><strong>${fmtDec1(r.medianAge)} lat</strong></div>
          <div class="report-mini"><span>Średni wiek konfliktów</span><strong>${fmtDec1(r.averageAge)} lat</strong></div>
          <div class="report-mini"><span>Najdłuższy konflikt</span><strong>${yearsLabel(r.oldest.years)}</strong><small>${escapeHtml(r.oldest.title)}</small></div>
          <div class="report-mini"><span>Najnowszy konflikt</span><strong>${escapeHtml(conflictStartShortSafe(r.newest))}</strong><small>${escapeHtml(r.newest.title)}</small></div>
        </div>
        <div class="report-two-col">
          <div class="report-panel">
            <div class="report-panel-title">Konflikty według dekady rozpoczęcia</div>
            <div class="report-bars report-bars--compact">${decadeBars}</div>
          </div>
          <div class="report-panel">
            <div class="report-panel-title">Rozpoczęte w ${year} r.</div>
            ${startedList}
          </div>
        </div>

        <h3>Ciekawostki ze świata</h3>
        <div class="report-facts">
          ${r.trivia.map((f) => `<article class="report-fact"><strong>${escapeHtml(f.title)}</strong><p>${escapeHtml(f.text)}</p></article>`).join('')}
        </div>

        <h3>Rekordy w liczbach</h3>
        <ul class="report-records">${records}</ul>

        <p class="report-source-note"><strong>Metodyka:</strong> ludność, długość życia i migracje pochodzą z World Bank Open Data (najczęściej 2021–2025; migracje – najnowsze dostępne roczniki); nazwy, stolice i powierzchnia – z pakietu world-countries i Wikidaty; liczby konfliktów i ofiary – z opracowania redakcyjnego na podstawie raportów ONZ, ACLED i haseł Wikipedii; strefy ryzyka – redakcyjna ocena czynników strukturalnych. Raport jest przeliczany codziennie o ${escapeHtml(r.refreshHour)} czasu lokalnego i przy ponownym otwarciu karty; dane bazowe pozostają migawką z ${escapeHtml(SNAPSHOT_LABEL)} r.</p>
        <p class="modal-signoff">Atlas War · Raport dnia · ${escapeHtml(timeFmt.format(lastRefresh))} · następne odświeżenie ${escapeHtml(nextScheduledRefresh(r.now, r.refreshHour).toLocaleDateString('pl-PL'))}, ${escapeHtml(r.refreshHour)}</p>
      </div>
    </div>`;
}

function conflictStartShortSafe(stat) {
  const d = stat.start;
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth();
  if (stat.conflict.precision === 'year') return `${y}`;
  if (stat.conflict.precision === 'month') return `${['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'][m]} ${y}`;
  return `${d.getUTCDate()} ${['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'][m]} ${y}`;
}

/* ------------------------------------------------------------------ */
/*  Kontroler modala                                                   */
/* ------------------------------------------------------------------ */

export function createDailyReport({ modalEl, countries, conflicts, riskZones = [], countryByCode, migration = migrationData.countries, onShowConflict, onShowRisk, onShowCountry, onOpen, onClose }) {
  let lastRefresh = null;
  let report = null;
  let isOpen = false;
  let lastFocus = null;
  let midnightTimer = null;
  let tickTimer = null;

  const card = () => modalEl.querySelector('.modal-card');
  const refreshHour = () => report?.refreshHour || snapshotMeta.refreshHour || '06:00';

  function tick() {
    const now = new Date();
    if (!report || reportDateKey(now, refreshHour()) !== report.dateKey) {
      refresh();
      return;
    }
    const countdownEl = modalEl.querySelector('[data-report-countdown]');
    if (countdownEl) {
      countdownEl.textContent = formatCountdown(nextScheduledRefresh(now, refreshHour()) - now);
    }
    const updatedEl = modalEl.querySelector('[data-report-updated]');
    if (updatedEl && lastRefresh) {
      const sameDay = localDateKey(lastRefresh) === localDateKey(now);
      updatedEl.textContent = sameDay
        ? formatUpdated(lastRefresh)
        : `Odświeżono ${shortDateFmt.format(lastRefresh)}, ${timeFmt.format(lastRefresh)}`;
    }
  }

  function scheduleFresh() {
    clearTimeout(midnightTimer);
    if (!isOpen) return;
    const now = new Date();
    const delay = Math.max(1000, nextScheduledRefresh(now, refreshHour()) - now + 400);
    midnightTimer = setTimeout(() => {
      refresh();
      if (isOpen) scheduleFresh();
    }, delay);
  }

  function paint() {
    const scroller = modalEl.querySelector('.report-scroll');
    const prevScroll = scroller ? scroller.scrollTop : 0;
    modalEl.innerHTML = renderReportHtml(report, lastRefresh);
    const nextScroller = modalEl.querySelector('.report-scroll');
    if (nextScroller && prevScroll) nextScroller.scrollTop = prevScroll;
  }

  function refresh() {
    const now = new Date();
    lastRefresh = now;
    report = buildDailyReport({ countries, conflicts, riskZones, countryByCode, migration, now });
    try {
      localStorage.setItem('atlaswar.report.lastRefresh', JSON.stringify({
        date: report.dateKey, at: now.toISOString(), hour: report.refreshHour,
      }));
    } catch { /* ignore */ }
    if (isOpen) paint();
    if (isOpen) scheduleFresh();
    return report;
  }

  function open() {
    if (isOpen) return;
    lastFocus = document.activeElement;
    isOpen = true;
    onOpen?.();
    // Każde otwarcie przelicza raport na bieżąco (także po zmianie dnia lub godziny odświeżania).
    refresh();
    paint();
    modalEl.hidden = false;
    document.body.classList.add('modal-open');
    scheduleFresh();
    clearInterval(tickTimer);
    tickTimer = setInterval(tick, 15000);
    requestAnimationFrame(() => card()?.focus());
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    clearTimeout(midnightTimer);
    clearInterval(tickTimer);
    midnightTimer = null;
    tickTimer = null;
    modalEl.hidden = true;
    modalEl.innerHTML = '';
    document.body.classList.remove('modal-open');
    onClose?.();
    lastFocus?.focus?.();
    lastFocus = null;
  }

  modalEl.addEventListener('click', (e) => {
    if (e.target.closest('[data-report-close]')) {
      close();
      return;
    }
    if (e.target.closest('[data-report-refresh]')) {
      refresh();
      const btn = modalEl.querySelector('[data-report-refresh]');
      btn?.blur();
      return;
    }
    const conflictBtn = e.target.closest('[data-report-conflict]');
    if (conflictBtn) {
      const id = conflictBtn.dataset.reportConflict;
      close();
      onShowConflict?.(id);
      return;
    }
    const riskBtn = e.target.closest('[data-report-risk]');
    if (riskBtn) {
      const id = riskBtn.dataset.reportRisk;
      close();
      onShowRisk?.(id);
      return;
    }
    const countryBtn = e.target.closest('[data-report-country]');
    if (countryBtn) {
      const code = countryBtn.dataset.reportCountry;
      close();
      onShowCountry?.(code);
    }
  });

  modalEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !isOpen) return;
    const focusables = [...modalEl.querySelectorAll('button, a[href], summary, [tabindex]:not([tabindex="-1"])')]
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

  const onVisibility = () => {
    if (isOpen && reportDateKey(new Date(), refreshHour()) !== report?.dateKey) refresh();
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('focus', onVisibility);

  // Uzupełnij raport, gdyby karta była otwarta w tle.
  const initial = new Date();
  lastRefresh = initial;
  report = buildDailyReport({ countries, conflicts, riskZones, countryByCode, migration, now: initial });

  return {
    open,
    close,
    refresh,
    isOpen: () => isOpen,
    getReport: () => report,
  };
}
