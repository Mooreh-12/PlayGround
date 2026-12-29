import {
  fmtInt, fmtDec1, fmtPopShort, fmtAreaShort, fmtSignedInt, fmtUsdShort, conflictStartShort, plural,
} from './utils.js';
import { RISK_LEVELS, RISK_CONTEXT } from './risk.js';

const LANDLOCKED = new Set([
  'AFG', 'AND', 'ARM', 'AUT', 'AZE', 'BLR', 'BTN', 'BOL', 'BWA', 'BFA', 'BDI', 'CAF', 'TCD',
  'CZE', 'ETH', 'HUN', 'KAZ', 'XK', 'KGZ', 'LAO', 'LSO', 'LIE', 'LUX', 'MWI', 'MLI', 'MDA',
  'MNG', 'NPL', 'MKD', 'PRY', 'RWA', 'SMR', 'SRB', 'SVK', 'SSD', 'SWZ', 'CHE', 'TJK', 'TKM',
  'UGA', 'UZB', 'VAT', 'ZMB', 'ZWE', 'PSE',
]);

const popOf = (c) => c?.population?.value || 0;
const safeDiv = (a, b) => (b ? a / b : 0);

/** Kontekst porównawczy dla ciekawostek krajowych (rangi, średnie, regiony). */
export function buildTriviaContext({ countries, conflicts, migrationCountries = {}, riskIndex, countryByCode, conflictById }) {
  const total = countries.length;
  const rankBy = (list, valueOf, codeOf = (c) => c.cca3) => {
    const map = new Map();
    [...list].sort((a, b) => valueOf(b) - valueOf(a)).forEach((c, i) => map.set(codeOf(c), i + 1));
    return map;
  };

  const withPop = countries.filter((c) => popOf(c) > 0);
  const popRank = rankBy(withPop, popOf);
  const areaRank = rankBy(countries.filter((c) => c.area > 0), (c) => c.area);
  const densityRank = rankBy(countries.filter((c) => c.density != null), (c) => c.density);
  const lifeCountries = countries.filter((c) => c.lifeExpectancy != null && popOf(c) > 0);
  const lifeRank = rankBy(lifeCountries, (c) => c.lifeExpectancy);
  const languageRank = rankBy(countries, (c) => (c.languages || []).length);

  const regionStats = new Map();
  for (const c of countries) {
    const name = c.regionPl || 'Inne';
    if (!regionStats.has(name)) regionStats.set(name, { name, countries: 0, population: 0 });
    const r = regionStats.get(name);
    r.countries += 1;
    r.population += popOf(c);
  }
  const regionPopRank = new Map(
    [...regionStats.values()].sort((a, b) => b.population - a.population).map((r, i) => [r.name, i + 1]),
  );

  const totalPopulation = countries.reduce((s, c) => s + popOf(c), 0);
  const lifeOverall = safeDiv(
    lifeCountries.reduce((s, c) => s + c.lifeExpectancy * popOf(c), 0),
    lifeCountries.reduce((s, c) => s + popOf(c), 0),
  );
  const migrantCountries = countries
    .map((c) => ({ country: c, data: migrationCountries[c.cca3] }))
    .filter((x) => x.data && x.data.migrantStockPct?.value != null);
  const migrantWeighted = safeDiv(
    migrantCountries.reduce((s, x) => s + x.data.migrantStockPct.value * popOf(x.country), 0),
    migrantCountries.reduce((s, x) => s + popOf(x.country), 0),
  );
  const migrantShareRank = rankBy(migrantCountries, (x) => x.data.migrantStockPct.value, (x) => x.country.cca3);
  const netMigrationValues = countries
    .map((c) => ({ country: c, entry: migrationCountries[c.cca3]?.netMigration }))
    .filter((x) => x.entry && Number.isFinite(x.entry.value));
  const topNetInflow = [...netMigrationValues].sort((a, b) => b.entry.value - a.entry.value)[0] || null;
  const topNetOutflow = [...netMigrationValues].sort((a, b) => a.entry.value - b.entry.value)[0] || null;

  return {
    total,
    countries,
    countryByCode,
    conflictById,
    conflicts,
    riskIndex,
    migrationCountries,
    popRank,
    areaRank,
    densityRank,
    lifeRank,
    languageRank,
    regionStats,
    regionPopRank,
    totalPopulation,
    lifeOverall,
    migrantWeighted,
    migrantShareRank,
    topNetInflow,
    topNetOutflow,
  };
}

/** Ciekawostki dla jednego kraju – wyłącznie na podstawie danych z profilu. */
export function countryFacts(c, ctx) {
  const facts = [];
  const name = c.name;
  const pop = popOf(c);
  const region = c.regionPl || 'Inne';
  const reg = ctx.regionStats.get(region);

  if (pop > 0) {
    const share = safeDiv(pop, ctx.totalPopulation) * 100;
    facts.push({
      icon: 'user',
      label: 'Ludność',
      text: `${name} ma ${fmtPopShort(pop)} mieszkańców (${c.population.year}, ${c.population.source}). To ${ctx.popRank.get(c.cca3)}. miejsce wśród ${ctx.total} profili i ${fmtDec1(share)}% ludności całego zestawienia.`,
    });
  }

  if (c.area > 0) {
    const neighbors = (c.borders || []).map((code) => ctx.countryByCode.get(code)).filter(Boolean);
    let geo = `${name} zajmuje ${fmtAreaShort(c.area)} (${ctx.areaRank.get(c.cca3)}. miejsce pod względem powierzchni)`;
    if (c.density != null) geo += `, a gęstość zaludnienia wynosi ${fmtDec1(c.density)} os./km² (${ctx.densityRank.get(c.cca3)}. miejsce)`;
    geo += '.';
    if (LANDLOCKED.has(c.cca3)) {
      geo += ' Kraj nie ma dostępu do morza.';
    } else if (neighbors.length === 0) {
      geo += ' Nie ma lądowych granic z innymi państwami.';
    }
    if (neighbors.length) {
      const largest = [...neighbors].sort((a, b) => popOf(b) - popOf(a))[0];
      geo += ` Graniczy z ${neighbors.length} ${plural(neighbors.length, 'państwem', 'państwami', 'państwami')}; najludniejszym sąsiadem jest ${largest.name} (${fmtPopShort(popOf(largest))}).`;
    }
    facts.push({ icon: 'compass', label: 'Geografia', text: geo });
  }

  if (reg && pop > 0) {
    facts.push({
      icon: 'pin',
      label: 'Region',
      text: `${region} to ${reg.countries} ${plural(reg.countries, 'profil', 'profile', 'profili')} i ${fmtPopShort(reg.population)} mieszkańców. ${name} odpowiada za ${fmtDec1(safeDiv(pop, reg.population) * 100)}% ludności regionu, który jest ${ctx.regionPopRank.get(region)}. najludniejszym regionem w atlasie.`,
    });
  }

  if (c.lifeExpectancy != null) {
    const diff = c.lifeExpectancy - ctx.lifeOverall;
    const cmp = Math.abs(diff) < 0.05
      ? 'niemal dokładnie tyle, ile wynosi średnia ważona dla całego atlasu'
      : `${fmtDec1(Math.abs(diff))} ${plural(Math.round(Math.abs(diff) * 10) / 10, 'roku', 'lat', 'lat')} ${diff > 0 ? 'więcej' : 'mniej'} niż średnia ważona dla atlasu (${fmtDec1(ctx.lifeOverall)} lat)`;
    facts.push({
      icon: 'shieldCheck',
      label: 'Długość życia',
      text: `Przeciętna długość życia w ${name} to ${fmtDec1(c.lifeExpectancy)} lat (${c.lifeYear || c.lifeSource || 'dane Banku Światowego'}) – ${cmp}. W rankingu ${lifeRankOf(ctx, c)}. miejsce na ${ctx.lifeRank.size}.`,
    });
  }

  const segs = c.religion?.segments || [];
  if (segs.length) {
    const top = segs[0];
    const second = segs[1];
    let text = `Religią dominującą jest ${top.label} (${fmtDec1(top.value).replace(',0', '')}% w profilu)`;
    if (second) text += `, a drugą grupą – ${second.label} (${fmtDec1(second.value).replace(',0', '')}%)`;
    text += '.';
    if (c.religion.year) text += ` Dane pochodzą z roku ${c.religion.year}.`;
    facts.push({ icon: 'book', label: 'Religia', text });
  }

  const mig = ctx.migrationCountries[c.cca3];
  if (mig) {
    const parts = [];
    if (mig.migrantStockPct?.value != null) {
      const pct = mig.migrantStockPct.value;
      const rank = ctx.migrantShareRank.get(c.cca3);
      const cmp = pct > ctx.migrantWeighted + 1
        ? `powyżej średniej dla atlasu (${fmtDec1(ctx.migrantWeighted)}%)`
        : pct < ctx.migrantWeighted - 1
          ? `poniżej średniej dla atlasu (${fmtDec1(ctx.migrantWeighted)}%)`
          : `blisko średniej dla atlasu (${fmtDec1(ctx.migrantWeighted)}%)`;
      parts.push(`Imigranci stanowią ${fmtDec1(pct)}% mieszkańców (${mig.migrantStockPct.year}) – ${fmtPopShort(mig.migrantStock?.value ?? pop * pct / 100)} osób, ${cmp}${rank ? ` (${rank}. miejsce)` : ''}.`);
    }
    if (mig.netMigration?.value != null) {
      const v = mig.netMigration.value;
      parts.push(`Saldo migracji w ${mig.netMigration.year} r. wyniosło ${fmtSignedInt(v)} osób (${v >= 0 ? 'przewaga napływu' : 'przewaga odpływu'}).`);
    }
    if (parts.length) facts.push({ icon: 'plane', label: 'Migracje', text: parts.join(' ') });
    if (mig.remittancesPctGdp?.value != null) {
      facts.push({
        icon: 'coin',
        label: 'Przekazy',
        text: `Przekazy pieniężne od emigrantów wyniosły ${fmtUsdShort(mig.remittancesReceived?.value)} w ${mig.remittancesPctGdp.year} r., czyli ${fmtDec1(mig.remittancesPctGdp.value)}% PKB kraju.`,
      });
    }
  }

  if ((c.languages || []).length > 2) {
    const rank = ctx.languageRank.get(c.cca3);
    facts.push({
      icon: 'list',
      label: 'Języki',
      text: `Profil ${name} wymienia ${c.languages.length} ${plural(c.languages.length, 'język', 'języki', 'języków')}: ${c.languages.slice(0, 5).join(', ')}${c.languages.length > 5 ? '…' : ''}. To ${rank}. miejsce w atlasie pod względem liczby języków w profilu.`,
    });
  }

  if (c.conflicts.length) {
    const list = c.conflicts.map((id) => ctx.conflictById.get(id)).filter(Boolean);
    const primary = list.filter((k) => k.primary === c.cca3);
    const worst = [...list].sort((a, b) => {
      const rank = { major: 0, minor: 1, low: 2 };
      return rank[a.intensity] - rank[b.intensity] || b.start.localeCompare(a.start);
    })[0];
    let text = `${name} występuje w ${list.length} ${plural(list.length, 'konflikcie', 'konfliktach', 'konfliktach')} z zestawienia`;
    if (primary.length) text += `, z czego w ${primary.length} ${plural(primary.length, 'konflikcie', 'konfliktach', 'konfliktach')} kraj jest głównym obszarem`;
    if (worst) text += `. Najpoważniejszy to „${worst.title}” (${conflictStartShort(worst)}).`;
    facts.push({ icon: 'flame', label: 'Bezpieczeństwo', text });
  } else {
    facts.push({
      icon: 'shieldCheck',
      label: 'Bezpieczeństwo',
      text: `${name} nie występuje w żadnym z ${ctx.conflicts.length} konfliktów zbrojnych ani w strefach ryzyka uwzględnionych w tym zestawieniu.`,
    });
  }

  const risk = ctx.riskIndex?.byCountry.get(c.cca3);
  if (risk) {
    const top = risk.topZone;
    const level = RISK_LEVELS[risk.level] || RISK_LEVELS.watch;
    facts.push({
      icon: 'crosshair',
      label: 'Ryzyko',
      text: `Kraj jest w ${risk.zones.length} ${plural(risk.zones.length, 'strefie ryzyka', 'strefach ryzyka', 'strefach ryzyka')}. Najwyższa ocena to ${risk.score}/100 (${level.full.toLowerCase()}) dla strefy „${top.name}” – ${RISK_CONTEXT[top.context] || 'ryzyko konfliktu'}.`,
    });
  }

  return facts;
}

function lifeRankOf(ctx, c) {
  return ctx.lifeRank.get(c.cca3) || '—';
}

/** Globalne ciekawostki do raportu dnia. */
export function buildGlobalFacts({ report, countries, migrationCountries = {} }) {
  const facts = [];
  const religionsByCount = [...report.religions].sort((a, b) => b.countries - a.countries || b.population - a.population);
  if (religionsByCount[0]) {
    const r = religionsByCount[0];
    facts.push({
      title: 'Najczęstsza religia dominująca',
      text: `${r.label} jest religią dominującą w ${r.countries} ${plural(r.countries, 'kraju', 'krajach', 'krajach')} (${fmtDec1((r.countries / report.countryCount) * 100)}% profili). Mieszka tam ${fmtPopShort(r.population)} ludzi.`,
    });
  }

  const mig = report.migration;
  if (mig.topDestinations[0]) {
    const d = mig.topDestinations[0];
    facts.push({
      title: 'Największa destynacja imigrantów',
      text: `${d.name}: ${fmtPopShort(d.value)} osób urodzonych za granicą (${fmtDec1(d.pct)}% ludności, ${d.year}). W całym atlasie imigranci stanowią ${fmtDec1(mig.migrantSharePct)}% mieszkańców profili.`,
    });
  }
  if (mig.topNetInflows[0] || mig.topNetOutflows[0]) {
    const inflow = mig.topNetInflows[0];
    const outflow = mig.topNetOutflows[0];
    const bits = [];
    if (inflow) bits.push(`największy dodatni bilans ma ${inflow.name} (${fmtSignedInt(inflow.value)} osób)`);
    if (outflow) bits.push(`największy ujemny – ${outflow.name} (${fmtSignedInt(outflow.value)} osób)`);
    facts.push({
      title: 'Saldo migracji',
      text: `W ${mig.netCountries} krajach z danymi ${bits.join(', a ')}. Łączne saldo tych krajów wynosi ${fmtSignedInt(mig.netTotal)} osób (najnowsze dostępne roczniki).`,
    });
  }
  if (mig.topRemittanceDeps[0]) {
    const d = mig.topRemittanceDeps[0];
    facts.push({
      title: 'Największa zależność od przekazów',
      text: `${d.name} otrzymuje przekazy pieniężne od emigrantów równe ${fmtDec1(d.pct)}% PKB (${fmtUsdShort(d.value)}, ${d.year}). W całym zestawieniu kraje z danymi otrzymały łącznie ${fmtUsdShort(mig.remittancesTotal)}.`,
    });
  }

  const mostLanguages = [...countries].sort((a, b) => (b.languages || []).length - (a.languages || []).length)[0];
  if (mostLanguages) {
    facts.push({
      title: 'Najwięcej języków w profilu',
      text: `${mostLanguages.name} ma w profilu ${mostLanguages.languages.length} ${plural(mostLanguages.languages.length, 'język', 'języki', 'języków')}: ${mostLanguages.languages.slice(0, 6).join(', ')}${mostLanguages.languages.length > 6 ? '…' : ''}.`,
    });
  }

  facts.push({
    title: 'Cień konfliktów',
    text: `${report.affectedCountries} z ${report.countryCount} profili (${fmtDec1(report.affectedShare)}%) to kraje objęte co najmniej jednym z ${report.conflictCount} konfliktów. Mieszka w nich ${fmtPopShort(report.affectedPopulation)} ludzi.`,
  });

  if (report.oldest) {
    facts.push({
      title: 'Najdłuższy konflikt',
      text: `„${report.oldest.title}” trwa już ${fmtDec1(report.oldest.years)} lat – to najstarszy konflikt w zestawieniu. Mediana wieku wszystkich konfliktów wynosi ${fmtDec1(report.medianAge)} lat.`,
    });
  }

  if (report.risk.topZone) {
    const z = report.risk.topZone;
    facts.push({
      title: 'Najwyższe ryzyko',
      text: `${z.name} (${z.primary?.name || '—'}) ma ocenę ${z.score}/100 i poziom „${RISK_LEVELS[z.level]?.full || z.level}”. Wysokie ryzyko dotyczy ${report.risk.highCountries} krajów i ${fmtPopShort(report.risk.highPopulation)} mieszkańców.`,
    });
  }

  const topInflowCountry = Object.entries(migrationCountries)
    .map(([code, m]) => ({ code, entry: m.netMigration, c: countries.find((x) => x.cca3 === code) }))
    .filter((x) => x.entry && x.c)
    .sort((a, b) => b.entry.value - a.entry.value)[0];
  if (topInflowCountry?.code && !facts.some((f) => f.title === 'Saldo migracji')) {
    facts.push({
      title: 'Saldo migracji',
      text: `Największy dodatni bilans migracji ma ${topInflowCountry.c.name} (${fmtSignedInt(topInflowCountry.entry.value)} osób, ${topInflowCountry.entry.year}).`,
    });
  }

  return facts.slice(0, 8);
}
