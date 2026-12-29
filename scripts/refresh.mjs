#!/usr/bin/env node
/**
 * Atlas War – codzienne odświeżanie zestawienia.
 *
 * Domyślnie działa jako lekki scheduler: budzi się codziennie o wybranej godzinie,
 * waliduje dane, przelicza podsumowanie i zapisuje manifest odświeżenia.
 * Nie pobiera danych na żywo – dane bazowe pozostają migawką (snapshotem).
 *
 * Użycie:
 *   node scripts/refresh.mjs --hour 06:00            # codziennie o 06:00 (proces w tle)
 *   node scripts/refresh.mjs --hour 06:00 --once     # jedno odświeżenie teraz (cron / ręcznie)
 *   node scripts/refresh.mjs --hour 06:00 --once --build
 *   node scripts/refresh.mjs --hour 06:00 --cron     # wypisz linię crontab
 *   node scripts/refresh.mjs --once --input ./nowe-dane
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), '..');
const DATA_DIR = path.join(ROOT, 'src', 'data');
const DATA_FILES = ['countries.json', 'conflicts.json', 'risk.json', 'migration.json'];
const VALID_LEVELS = new Set(['high', 'elevated', 'watch']);

function parseArgs(argv) {
  const opts = {
    hour: '06:00',
    once: false,
    daemon: false,
    build: false,
    dryRun: false,
    cron: false,
    help: false,
    input: null,
    timezone: null,
    date: null,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const takeValue = () => {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) throw new Error(`Brak wartości dla ${arg}`);
      i += 1;
      return value;
    };
    if (arg === '--hour') opts.hour = takeValue();
    else if (arg.startsWith('--hour=')) opts.hour = arg.slice('--hour='.length);
    else if (arg === '--input') opts.input = takeValue();
    else if (arg.startsWith('--input=')) opts.input = arg.slice('--input='.length);
    else if (arg === '--tz' || arg === '--timezone') opts.timezone = takeValue();
    else if (arg.startsWith('--tz=')) opts.timezone = arg.slice('--tz='.length);
    else if (arg === '--date') opts.date = takeValue();
    else if (arg.startsWith('--date=')) opts.date = arg.slice('--date='.length);
    else if (arg === '--once') opts.once = true;
    else if (arg === '--daemon' || arg === '--loop') opts.daemon = true;
    else if (arg === '--build') opts.build = true;
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--cron') opts.cron = true;
    else if (arg === '--help' || arg === '-?') opts.help = true;
    else throw new Error(`Nieznana opcja: ${arg}`);
  }
  opts.hour = normalizeHour(opts.hour);
  if (opts.timezone) validateTimezone(opts.timezone);
  if (opts.date) validateDate(opts.date);
  return opts;
}

function normalizeHour(value) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(value).trim());
  if (!m) throw new Error(`Nieprawidłowa godzina „${value}”. Użyj formatu HH:MM, np. 06:30.`);
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  if (hh > 23 || mm > 59) throw new Error(`Godzina poza zakresem: ${value}`);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function validateTimezone(tz) {
  try {
    new Intl.DateTimeFormat('pl-PL', { timeZone: tz }).format(new Date());
  } catch {
    throw new Error(`Nieznana strefa czasowa: ${tz}`);
  }
}

function validateDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(`${value}T12:00:00Z`))) {
    throw new Error(`Nieprawidłowa data „${value}”. Użyj formatu RRRR-MM-DD.`);
  }
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function loadData(inputDir) {
  const data = {};
  for (const name of DATA_FILES) {
    let file = path.join(DATA_DIR, name);
    if (inputDir) {
      const candidate = path.join(inputDir, name);
      if (fs.existsSync(candidate)) file = candidate;
    }
    data[name.replace('.json', '')] = readJson(file);
  }
  let inputSnapshot = null;
  if (inputDir) {
    const candidate = path.join(inputDir, 'snapshot.json');
    if (fs.existsSync(candidate)) inputSnapshot = readJson(candidate);
  }
  return { ...data, inputSnapshot };
}

function validateData({ countries, conflicts, risk }) {
  const errors = [];
  if (!Array.isArray(countries) || !countries.length) errors.push('countries.json: oczekiwano niepustej tablicy');
  if (!Array.isArray(conflicts) || !conflicts.length) errors.push('conflicts.json: oczekiwano niepustej tablicy');
  if (!Array.isArray(risk) || !risk.length) errors.push('risk.json: oczekiwano niepustej tablicy');
  if (errors.length) return errors;

  const countryCodes = new Set();
  for (const c of countries) {
    if (!c || typeof c.cca3 !== 'string') errors.push('countries.json: kraj bez kodu cca3');
    else if (countryCodes.has(c.cca3)) errors.push(`countries.json: zduplikowany kod ${c.cca3}`);
    else countryCodes.add(c.cca3);
    if (!c || typeof c.name !== 'string' || !c.name) errors.push(`countries.json: brak nazwy dla ${c?.cca3 || '?'}`);
  }

  const conflictIds = new Set();
  for (const k of conflicts) {
    const id = k?.id || '?';
    if (!k?.id || conflictIds.has(k.id)) errors.push(`conflicts.json: brak lub zduplikowane id (${id})`);
    else conflictIds.add(k.id);
    if (!k?.title) errors.push(`conflicts.json: brak tytułu (${id})`);
    if (!['major', 'minor', 'low'].includes(k?.intensity)) errors.push(`conflicts.json: zły poziom intensywności (${id})`);
    if (!countryCodes.has(k?.primary)) errors.push(`conflicts.json: nieznany kraj główny ${k?.primary} (${id})`);
    if (!Array.isArray(k?.countries) || !k.countries.length) errors.push(`conflicts.json: brak krajów (${id})`);
    else for (const code of k.countries) if (!countryCodes.has(code)) errors.push(`conflicts.json: nieznany kraj ${code} (${id})`);
    const cas = k?.casualties;
    if (!cas) {
      errors.push(`conflicts.json: brak szacunków ofiar (${id})`);
    } else {
      for (const field of ['totalMin', 'totalMax', 'yearMin', 'yearMax']) {
        if (!Number.isFinite(cas[field]) || cas[field] < 0) errors.push(`conflicts.json: złe pole casualties.${field} (${id})`);
      }
      if (Number.isFinite(cas.totalMin) && Number.isFinite(cas.totalMax) && cas.totalMin > cas.totalMax) {
        errors.push(`conflicts.json: totalMin > totalMax (${id})`);
      }
      if (Number.isFinite(cas.yearMin) && Number.isFinite(cas.yearMax) && cas.yearMin > cas.yearMax) {
        errors.push(`conflicts.json: yearMin > yearMax (${id})`);
      }
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k?.start || '')) errors.push(`conflicts.json: zła data start (${id})`);
  }

  const zoneIds = new Set();
  for (const z of risk) {
    const id = z?.id || '?';
    if (!z?.id || zoneIds.has(z.id)) errors.push(`risk.json: brak lub zduplikowane id (${id})`);
    else zoneIds.add(z.id);
    if (!z?.name) errors.push(`risk.json: brak nazwy (${id})`);
    if (!VALID_LEVELS.has(z?.level)) errors.push(`risk.json: zły poziom ryzyka ${z?.level} (${id})`);
    if (!Number.isFinite(z?.score) || z.score < 0 || z.score > 100) errors.push(`risk.json: zły score (${id})`);
    if (!countryCodes.has(z?.primary)) errors.push(`risk.json: nieznany kraj główny ${z?.primary} (${id})`);
    if (!Array.isArray(z?.countries) || !z.countries.includes(z.primary)) errors.push(`risk.json: countries musi zawierać primary (${id})`);
    else for (const code of z.countries) if (!countryCodes.has(code)) errors.push(`risk.json: nieznany kraj ${code} (${id})`);
    if (!Array.isArray(z?.marker) || z.marker.length !== 2 || z.marker.some((v) => !Number.isFinite(v))) {
      errors.push(`risk.json: zły marker (${id})`);
    }
    if (!Array.isArray(z?.drivers) || !z.drivers.length) errors.push(`risk.json: brak czynników ryzyka (${id})`);
  }
  return errors;
}

function computeSummary({ countries, conflicts, risk }) {
  const totals = { totalMin: 0, totalMax: 0, yearMin: 0, yearMax: 0 };
  const affected = new Set();
  for (const k of conflicts) {
    for (const code of k.countries) affected.add(code);
    for (const field of ['totalMin', 'totalMax', 'yearMin', 'yearMax']) {
      totals[field] += Number(k.casualties?.[field]) || 0;
    }
  }
  totals.totalMid = (totals.totalMin + totals.totalMax) / 2;
  totals.yearMid = (totals.yearMin + totals.yearMax) / 2;

  const riskCountries = new Set();
  const riskByLevel = { high: 0, elevated: 0, watch: 0 };
  for (const z of risk) {
    riskByLevel[z.level] += 1;
    riskCountries.add(z.primary);
    for (const code of z.countries) riskCountries.add(code);
  }

  return {
    counts: {
      countries: countries.length,
      conflicts: conflicts.length,
      riskZones: risk.length,
      affectedCountries: affected.size,
      riskCountries: riskCountries.size,
      riskHigh: riskByLevel.high,
      riskElevated: riskByLevel.elevated,
      riskWatch: riskByLevel.watch,
    },
    totals,
  };
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

function runBuild() {
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  execFileSync(npm, ['run', 'build'], { cwd: ROOT, stdio: 'inherit' });
}

function performRefresh(opts) {
  const loaded = loadData(opts.input);
  const errors = validateData(loaded);
  if (errors.length) {
    console.error('Walidacja danych nie powiodła się:');
    for (const e of errors) console.error(`  - ${e}`);
    process.exitCode = 1;
    return null;
  }

  const dataDate = opts.date || loaded.inputSnapshot?.dataDate || readJson(path.join(DATA_DIR, 'snapshot.json')).dataDate || '2026-12-29';
  validateDate(dataDate);
  const summary = computeSummary(loaded);
  const now = new Date();
  const snapshot = {
    dataDate,
    refreshedAt: now.toISOString(),
    refreshHour: opts.hour,
    schedule: {
      frequency: 'daily',
      hour: opts.hour,
      timezone: opts.timezone || 'local',
    },
    generator: 'scripts/refresh.mjs',
    counts: summary.counts,
    totals: summary.totals,
  };

  console.log(`[${now.toISOString()}] Atlas War – odświeżanie zestawienia`);
  console.log(`  Data migawki: ${dataDate} (dane bazowe pozostają migawką)`);
  console.log(`  Kraje: ${summary.counts.countries} · konflikty: ${summary.counts.conflicts} · strefy ryzyka: ${summary.counts.riskZones}`);
  console.log(`  Kraje w konfliktach: ${summary.counts.affectedCountries} · kraje w strefach ryzyka: ${summary.counts.riskCountries}`);
  console.log(`  Ofiary (zakres): ${summary.totals.totalMin}–${summary.totals.totalMax} · w 2026: ${summary.totals.yearMin}–${summary.totals.yearMax}`);
  console.log(`  Harmonogram: codziennie o ${opts.hour} (${opts.timezone || 'czas lokalny'})`);

  if (opts.dryRun) {
    console.log('  Tryb --dry-run: nie zapisano plików.');
    return snapshot;
  }

  if (opts.input) {
    for (const name of DATA_FILES) {
      const src = path.join(opts.input, name);
      if (fs.existsSync(src)) writeJson(path.join(DATA_DIR, name), loaded[name.replace('.json', '')]);
    }
  }
  writeJson(path.join(DATA_DIR, 'snapshot.json'), snapshot);
  const refreshMeta = {
    ...snapshot,
    scheduleLabel: `codziennie o ${opts.hour}`,
  };
  writeJson(path.join(ROOT, 'public', 'refresh.json'), refreshMeta);
  const distMeta = path.join(ROOT, 'dist', 'refresh.json');
  if (fs.existsSync(path.join(ROOT, 'dist'))) writeJson(distMeta, refreshMeta);

  if (opts.build) {
    console.log('  Budowanie aplikacji (npm run build)…');
    runBuild();
  }
  console.log(`  Zapisano: src/data/snapshot.json, public/refresh.json${fs.existsSync(path.join(ROOT, 'dist')) ? ', dist/refresh.json' : ''}`);
  return refreshMeta;
}

/* ------------------------------------------------------------------ */
/*  Harmonogram                                                        */
/* ------------------------------------------------------------------ */

function getZonedParts(date, timeZone) {
  const dtf = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hourCycle: 'h23',
  });
  const parts = Object.fromEntries(dtf.formatToParts(date).map((p) => [p.type, p.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
  };
}

function zonedDateTimeToUtc(year, month, day, hour, minute, timeZone) {
  const targetAsUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
  let ts = targetAsUtc;
  for (let i = 0; i < 3; i += 1) {
    const p = getZonedParts(new Date(ts), timeZone);
    const localAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const diff = targetAsUtc - localAsUtc;
    if (diff === 0) break;
    ts += diff;
    if (Math.abs(diff) < 500) break;
  }
  return new Date(ts);
}

function nextRunDate(now, hour, timezone) {
  const [hh, mm] = hour.split(':').map(Number);
  if (!timezone || timezone === 'local') {
    const target = new Date(now);
    target.setHours(hh, mm, 0, 0);
    if (target <= now) target.setDate(target.getDate() + 1);
    return target;
  }
  const p = getZonedParts(now, timezone);
  let target = zonedDateTimeToUtc(p.year, p.month, p.day, hh, mm, timezone);
  if (target <= now) {
    const nextDay = new Date(Date.UTC(p.year, p.month - 1, p.day + 1));
    target = zonedDateTimeToUtc(
      nextDay.getUTCFullYear(), nextDay.getUTCMonth() + 1, nextDay.getUTCDate(), hh, mm, timezone,
    );
  }
  return target;
}

function formatDateTime(date, timezone) {
  try {
    return new Intl.DateTimeFormat('pl-PL', {
      dateStyle: 'medium', timeStyle: 'short', ...(timezone && timezone !== 'local' ? { timeZone: timezone } : {}),
    }).format(date);
  } catch {
    return date.toLocaleString('pl-PL');
  }
}

async function runDaemon(opts) {
  let stopping = false;
  let timer = null;
  const stop = () => {
    stopping = true;
    if (timer) clearTimeout(timer);
  };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);

  console.log(`Atlas War – harmonogram dzienny: ${opts.hour} (${opts.timezone || 'czas lokalny'})`);
  console.log('Naciśnij Ctrl+C, aby zakończyć.');
  while (!stopping) {
    const now = new Date();
    const next = nextRunDate(now, opts.hour, opts.timezone);
    console.log(`Następne odświeżenie: ${formatDateTime(next, opts.timezone)}`);
    await new Promise((resolve) => {
      timer = setTimeout(resolve, Math.max(1000, next - now));
    });
    timer = null;
    if (stopping) break;
    try {
      performRefresh(opts);
    } catch (error) {
      console.error('Błąd odświeżania:', error.message);
    }
  }
  console.log('Zatrzymano harmonogram Atlas War.');
}

function printCron(opts) {
  const [hh, mm] = opts.hour.split(':').map(Number);
  const tzPrefix = opts.timezone && opts.timezone !== 'local' ? `CRON_TZ=${opts.timezone} ` : '';
  console.log('Linia crontab (codziennie o wybranej godzinie):');
  console.log(`${tzPrefix}${mm} ${hh} * * * cd "${ROOT}" && "${process.execPath}" scripts/refresh.mjs --once --hour ${opts.hour}${opts.timezone ? ` --tz ${opts.timezone}` : ''} --build >> atlas-war-refresh.log 2>&1`);
  console.log('\nDodaj ją przez `crontab -e`. Czas jest interpretowany w strefie CRON_TZ lub systemowej.');
}

function printHelp() {
  console.log(`Atlas War – skrypt dziennego odświeżania

Opcje:
  --hour HH:MM      godzina codziennego odświeżenia (domyślnie 06:00)
  --tz NAZWA        strefa czasowa IANA, np. Europe/Warsaw (domyślnie lokalna)
  --once            wykonaj jedno odświeżenie teraz i zakończ
  --daemon          działaj w pętli i odświeżaj codziennie o wybranej godzinie (domyślne)
  --build           po odświeżeniu uruchom npm run build
  --dry-run         tylko walidacja i podsumowanie, bez zapisu plików
  --input KATALOG   wczytaj countries.json / conflicts.json / risk.json z katalogu
  --date RRRR-MM-DD data migawki danych (domyślnie z snapshot.json)
  --cron            wypisz przykładową linię crontab i zakończ
  --help            ta pomoc
`);
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
  if (opts.help) {
    printHelp();
    return;
  }
  if (opts.cron) {
    printCron(opts);
    return;
  }
  if (opts.once || opts.dryRun) {
    const result = performRefresh(opts);
    if (!result) process.exit(1);
    return;
  }
  await runDaemon(opts);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
