/** Pomocnicze obliczenia statystyczne – czyste funkcje (bez DOM i bez importów JSON). */

export function mid(min, max) {
  return ((Number(min) || 0) + (Number(max) || 0)) / 2;
}

export function populationOf(country) {
  const v = country?.population;
  return v && Number.isFinite(v.value) ? v.value : 0;
}

/**
 * Statystyki krajów w konfliktach.
 * Ofiary przypisujemy wyłącznie konfliktom, których kraj jest głównym obszarem (`primary`),
 * żeby nie sumować tych samych zgonów wielokrotnie po stronie uczestników.
 */
export function buildCountryConflictStats(countries, conflicts) {
  const map = new Map();
  for (const country of countries) {
    map.set(country.cca3, {
      code: country.cca3,
      country,
      conflicts: [],
      primaryConflicts: [],
      intensityCounts: { major: 0, minor: 0, low: 0 },
      totalMin: 0,
      totalMax: 0,
      totalMid: 0,
      yearMin: 0,
      yearMax: 0,
      yearMid: 0,
      deathsPer100k: null,
    });
  }

  for (const conflict of conflicts) {
    const codes = new Set(conflict.countries || []);
    for (const code of codes) {
      const entry = map.get(code);
      if (!entry) continue;
      entry.conflicts.push(conflict);
      entry.intensityCounts[conflict.intensity] = (entry.intensityCounts[conflict.intensity] || 0) + 1;
    }
    const primary = map.get(conflict.primary);
    if (primary) {
      const cas = conflict.casualties || {};
      const totalMin = Number(cas.totalMin) || 0;
      const totalMax = Number(cas.totalMax) || 0;
      const yearMin = Number(cas.yearMin) || 0;
      const yearMax = Number(cas.yearMax) || 0;
      primary.primaryConflicts.push(conflict);
      primary.totalMin += totalMin;
      primary.totalMax += totalMax;
      primary.totalMid += mid(totalMin, totalMax);
      primary.yearMin += yearMin;
      primary.yearMax += yearMax;
      primary.yearMid += mid(yearMin, yearMax);
    }
  }

  for (const entry of map.values()) {
    const pop = populationOf(entry.country);
    entry.deathsPer100k = pop > 0 ? (entry.totalMid / pop) * 100000 : null;
  }

  return map;
}

/** Sumy ofiar dla listy konfliktów. */
export function sumConflicts(conflicts) {
  const totals = { totalMin: 0, totalMax: 0, yearMin: 0, yearMax: 0 };
  for (const conflict of conflicts) {
    const cas = conflict.casualties || {};
    totals.totalMin += Number(cas.totalMin) || 0;
    totals.totalMax += Number(cas.totalMax) || 0;
    totals.yearMin += Number(cas.yearMin) || 0;
    totals.yearMax += Number(cas.yearMax) || 0;
  }
  totals.totalMid = mid(totals.totalMin, totals.totalMax);
  totals.yearMid = mid(totals.yearMin, totals.yearMax);
  return totals;
}
