#!/usr/bin/env node
/**
 * Atlas War – dane migracyjne z World Bank Open Data (WDI).
 *
 * Pobiera najnowsze dostępne wartości wskaźników dla krajów z profilu i zapisuje
 * `src/data/migration.json`. Skrypt uruchamiasz ręcznie, gdy chcesz odświeżyć
 * migawkę; aplikacja i codzienny scheduler korzystają z zapisanego pliku.
 *
 *   node scripts/fetch-migration.mjs
 *   node scripts/fetch-migration.mjs --from 2015 --to 2025
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COUNTRIES_FILE = path.join(ROOT, 'src', 'data', 'countries.json');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'migration.json');

const INDICATORS = {
  netMigration: { code: 'SM.POP.NETM', label: 'Saldo migracji' },
  migrantStock: { code: 'SM.POP.TOTL', label: 'Liczba imigrantów (zasób)' },
  migrantStockPct: { code: 'SM.POP.TOTL.ZS', label: 'Imigranci (% ludności)' },
  remittancesReceived: { code: 'BX.TRF.PWKR.CD.DT', label: 'Przekazy pieniężne (USD)' },
  remittancesPctGdp: { code: 'BX.TRF.PWKR.DT.GD.ZS', label: 'Przekazy pieniężne (% PKB)' },
};

const args = process.argv.slice(2);
function argValue(name, fallback) {
  const i = args.indexOf(name);
  if (i >= 0 && args[i + 1]) return args[i + 1];
  const eq = args.find((a) => a.startsWith(`${name}=`));
  return eq ? eq.slice(name.length + 1) : fallback;
}

const fromYear = Number(argValue('--from', '2015'));
const toYear = Number(argValue('--to', String(new Date().getFullYear())));
if (!Number.isInteger(fromYear) || !Number.isInteger(toYear) || fromYear > toYear) {
  throw new Error('Nieprawidłowy zakres lat.');
}

const WB_TO_ATLAS = { XKX: 'XK' };

const countries = JSON.parse(fs.readFileSync(COUNTRIES_FILE, 'utf8'));
const wanted = new Set(countries.map((c) => c.cca3));

async function fetchIndicator(code) {
  const base = 'https://api.worldbank.org/v2/country/all/indicator';
  const rows = [];
  let page = 1;
  let pages = 1;
  do {
    const url = `${base}/${code}?format=json&per_page=20000&date=${fromYear}:${toYear}&page=${page}`;
    const res = await fetch(url, {
      headers: { 'user-agent': 'AtlasWar/1.0 (migration snapshot)' },
      signal: AbortSignal.timeout(45000),
    });
    if (!res.ok) throw new Error(`${code}: HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data) || !Array.isArray(data[1])) {
      throw new Error(`${code}: nieoczekiwana odpowiedź API`);
    }
    pages = data[0]?.pages || 1;
    rows.push(...data[1]);
    page += 1;
  } while (page <= pages);

  const latest = new Map();
  for (const row of rows) {
    const code3 = WB_TO_ATLAS[row.countryiso3code] || row.countryiso3code;
    if (!wanted.has(code3) || row.value == null || !Number.isFinite(Number(row.value))) continue;
    const year = Number(row.date);
    const prev = latest.get(code3);
    if (!prev || year > prev.year) latest.set(code3, { value: Number(row.value), year });
  }
  return latest;
}

const results = {};
for (const [key, meta] of Object.entries(INDICATORS)) {
  process.stdout.write(`Pobieranie ${meta.label} (${meta.code})… `);
  const map = await fetchIndicator(meta.code);
  let matched = 0;
  for (const [code, entry] of map) {
    if (!results[code]) results[code] = {};
    results[code][key] = {
      value: key === 'remittancesReceived' || key === 'migrantStock' || key === 'netMigration'
        ? Math.round(entry.value)
        : Math.round(entry.value * 100) / 100,
      year: entry.year,
    };
    matched += 1;
  }
  console.log(`${matched} krajów`);
}

const ordered = {};
for (const c of countries) {
  if (results[c.cca3]) ordered[c.cca3] = results[c.cca3];
}

const payload = {
  source: 'World Bank Open Data (WDI; UN DESA, IMF Balance of Payments)',
  sourceUrl: 'https://data.worldbank.org/',
  generatedAt: new Date().toISOString(),
  range: { from: fromYear, to: toYear },
  indicators: INDICATORS,
  countries: ordered,
};

fs.writeFileSync(OUT_FILE, `${JSON.stringify(payload, null, 2)}\n`);
console.log(`Zapisano ${Object.keys(ordered).length} profili do ${path.relative(ROOT, OUT_FILE)}.`);
