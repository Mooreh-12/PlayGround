// ─────────────────────────────────────────────────────────────
//  PUSZKOMAT 100 000 000 — konfiguracja świata, ekonomii i tekstów
//  Inspiracja: Kaucja Mać (parking, butelkomat, narzędzia, gołębie, skille)
// ─────────────────────────────────────────────────────────────

export const TOTAL_CANS = 100_000_000;
export const SAVE_KEY = 'puszkomat_100m_save_v1';

export const PILE = { x: 0, z: -6.0, radius: 18.5, height: 7.2 };
export const MACHINE = {
  x: 0, z: 16.8, halfW: 1.72, halfD: 0.95,
  collisionMinX: -2.15, collisionMaxX: 2.15, collisionMinZ: 15.45, collisionMaxZ: 18.25,
};
export const ZONE = { x: 0, z: 19.6, radius: 3.8 };
export const YARD = { x: 0, z: 1.5, radius: 28.8 };
export const PLAYER_START = { x: 3.6, z: 19.2 };
export const OFFLINE_CAP_SECONDS = 4 * 60 * 60;
export const OFFLINE_EFFICIENCY = 0.6;

// Ile XP daje jeden oddany przedmiot (złota puszka = 10× zwykłej)
export const XP_CAN = 4;
export const XP_BOTTLE = 7;
export const XP_GOLD = 24;
export const GOLD_MULTIPLIER = 10;
// Butelka jest warta 1,6× tyle co puszka (kaucja + bonus za szkło/PET)
export const BOTTLE_VALUE_FACTOR = 1.6;

export const UPGRADES = [
  {
    id: 'capacity', name: 'Plecak', icon: 'backpack', tone: 'orange',
    tagline: 'Większa torba — od koszyka po szambiarkę',
    maxLevel: 38, baseCost: 20, growth: 1.55,
    tiers: ['Kosz na zakupy', 'Wózek ze STONKI', 'Szufla do śniegu', 'Dmuchawa', 'Szambiarka', 'Kontener na kółkach', 'Magazyn na plecach'],
    value: (l) => 25 + 15 * (l - 1),
    format: (v) => `${Math.round(v)} szt.`,
    maxLabel: (v) => `${Math.round(v)} szt.`,
  },
  {
    id: 'magnet', name: 'Magnes', icon: 'magnet', tone: 'cyan',
    tagline: 'Przyciąga puszki i butelki z większej odległości',
    maxLevel: 36, baseCost: 35, growth: 1.6,
    tiers: ['Magnes na lodówkę', 'Magnes z targu', 'Elektromagnes', 'Cewka przemysłowa', 'Pole magnetyczne'],
    value: (l) => 2.4 + 0.3 * (l - 1),
    format: (v) => `${formatNumber(v, 1)} m`,
    maxLabel: (v) => `${formatNumber(v, 1)} m`,
  },
  {
    id: 'speed', name: 'Buty', icon: 'boot', tone: 'lime',
    tagline: 'Szybszy bieg po osiedlu',
    maxLevel: 28, baseCost: 30, growth: 1.58,
    tiers: ['Klapki', 'Trampki', 'Korki', 'Buty robocze', 'Turbo sprinters'],
    value: (l) => 6.0 + 0.5 * (l - 1),
    format: (v) => `${formatNumber(v, 1)} m/s`,
  },
  {
    id: 'value', name: 'Cena puszek i butelek', icon: 'tag', tone: 'yellow',
    tagline: 'Lepsza stawka w kaucjomacie',
    maxLevel: 24, baseCost: 45, growth: 1.85,
    tiers: ['Cennik osiedlowy', 'Umowa z kaucjomatem', 'Stawka hurtowa', 'Kontrakt miejski'],
    value: (l) => 0.5 * Math.pow(1.12, l - 1),
    format: (v) => `${formatMoney(v)} / szt.`,
  },
  {
    id: 'deposit', name: 'Kaucjomat', icon: 'recycle', tone: 'green',
    tagline: 'Szybsze przyjmowanie puszek i butelek',
    maxLevel: 28, baseCost: 60, growth: 1.6,
    tiers: ['Licznik ręczny', 'Podajnik', 'Taśma sortująca', 'Turbina zwrotów'],
    value: (l) => 60 + 25 * (l - 1),
    format: (v) => `${Math.round(v)} szt./s`,
  },
  {
    id: 'auto', name: 'Gołębie na etacie', icon: 'bird', tone: 'pink',
    tagline: 'Wylatują po puszki i oddają je za Ciebie',
    maxLevel: 32, baseCost: 150, growth: 1.58, startLevel: 0,
    tiers: ['Gołębie miejskie', 'Gołębie pocztowe', 'Gołębie grzebacze', 'Złote gołębie', 'Gołębia mafia'],
    value: (l) => (l <= 0 ? 0 : l * 0.8 * Math.pow(1.22, l - 1)),
    format: (v) => (v <= 0 ? 'Brak gołębi' : `${formatNumber(v, 1)} szt./s`),
  },
  {
    id: 'gloves', name: 'Rękawice robocze', icon: 'hand', tone: 'orange',
    tagline: 'Pewny chwyt — szybciej wciągasz puszki i butelki',
    maxLevel: 28, baseCost: 70, growth: 1.63,
    tiers: ['Bawełniane', 'Robocze', 'Wzmocnione', 'Taktyczne', 'Egzo-łapy'],
    value: (l) => 1 + 0.08 * (l - 1),
    format: (v) => `+${Math.round((v - 1) * 100)}% tempa zbierania`,
  },
  {
    id: 'radar', name: 'Wykrywacz złota', icon: 'target', tone: 'yellow',
    tagline: 'Wypatruje złote puszki ukryte w stercie',
    maxLevel: 22, baseCost: 260, growth: 1.7,
    tiers: ['Stary wykrywacz', 'Detektor metalu', 'Skaner 3D', 'Radar złota'],
    value: (l) => 0.004 * (l - 1),
    format: (v) => `+${formatNumber(v * 100, 1)} pkt proc. szansy`,
  },
  {
    id: 'manual', name: 'Poradnik złomiarza', icon: 'book', tone: 'cyan',
    tagline: 'Więcej doświadczenia za każdy oddany przedmiot',
    maxLevel: 28, baseCost: 90, growth: 1.64,
    tiers: ['Ulotka', 'Broszura', 'Poradnik', 'Encyklopedia złomu', 'Doktorat z recyklingu'],
    value: (l) => 1 + 0.08 * (l - 1),
    format: (v) => `+${Math.round((v - 1) * 100)}% XP`,
  },
  {
    id: 'battery', name: 'Akumulator mocy', icon: 'battery', tone: 'lime',
    tagline: 'Ładuje moce specjalne szybciej i na dłużej',
    maxLevel: 22, baseCost: 400, growth: 1.72,
    tiers: ['Paluszek', 'Bateria rowerowa', 'Akumulator samochodowy', 'Superkondensator'],
    value: (l) => 1 / (1 + 0.06 * (l - 1)),
    format: (v) => `-${Math.round((1 - v) * 100)}% odnowienia mocy`,
  },
];

export const GEAR = [
  {
    id: 'turboPack', name: 'Turboplecak', icon: 'pack', tone: 'orange', cost: 300,
    desc: '+50% pojemności plecaka',
    flavor: 'Doszyte kieszenie z plandeki i pasy jak w wojsku.',
  },
  {
    id: 'megaMagnet', name: 'Magnes przemysłowy', icon: 'magnet', tone: 'cyan', cost: 750,
    desc: '+35% zasięgu i 30% szybsze wciąganie puszek i butelek',
    flavor: 'Podobno przyciąga też klucze sąsiada.',
  },
  {
    id: 'rubberWheels', name: 'Gumowe koła', icon: 'boot', tone: 'lime', cost: 1400,
    desc: '+20% szybkości ruchu',
    flavor: 'Ciche, miękkie i odporne na chodnikowe dziury.',
  },
  {
    id: 'expressTape', name: 'Taśma ekspresowa', icon: 'recycle', tone: 'green', cost: 3200,
    desc: 'Kaucjomat przyjmuje zwroty 2,5× szybciej',
    flavor: 'Trzy taśmy zamiast jednej. Ktoś tu nie żartuje.',
  },
  {
    id: 'drone', name: 'Dron kurierski', icon: 'drone', tone: 'blue', cost: 9000,
    desc: 'Co 16 s zabiera pełną torbę prosto do kaucjomatu (od 35% ładunku)',
    flavor: 'Nie narzeka, nie bierze urlopu, tylko lekko bzyczy.',
  },
  {
    id: 'premium', name: 'Umowa premium', icon: 'contract', tone: 'yellow', cost: 22000,
    desc: '+25% ceny za każdą puszkę i butelkę',
    flavor: 'Podpisana na parkingu. Najwyraźniej legalna.',
  },
  {
    id: 'sortingTable', name: 'Stół sortowniczy', icon: 'stats', tone: 'cyan', cost: 45000,
    desc: '+20% wartości każdego zwrotu',
    flavor: 'Puszki lądują w rzędach, butelki w kolumnach. Precyzja!',
  },
  {
    id: 'pigeonTower', name: 'Gołębiarka', icon: 'bird', tone: 'pink', cost: 140000,
    desc: 'Gołębie pracują 2× szybciej',
    flavor: 'Domek na dachu z podwójnym karmnikiem i gorącą herbatą.',
  },
  {
    id: 'goldenGloves', name: 'Posrebrzane rękawice', icon: 'sparkle', tone: 'yellow', cost: 350000,
    desc: '+50% szansy na trafienie złotej puszki',
    flavor: 'Mają w sobie tyle srebra, że błyszczą w słońcu.',
  },
  {
    id: 'exoFrame', name: 'Egzoszkielet', icon: 'bolt', tone: 'orange', cost: 1200000,
    desc: '+35% szybkości i +25% tempa zbierania',
    flavor: 'Trochę skrzypi, ale za to nikt Cię nie dogoni.',
  },
  {
    id: 'superCap', name: 'Superkondensator', icon: 'battery', tone: 'lime', cost: 4500000,
    desc: 'Moce specjalne ładują się 35% szybciej i trwają 25% dłużej',
    flavor: 'Iskrzy, gdy podłączysz go do akumulatora mocy.',
  },
  {
    id: 'mentor', name: 'Poradnik prezesa', icon: 'book', tone: 'blue', cost: 18000000,
    desc: '+35% doświadczenia i +25% nagród ze zleceń',
    flavor: 'Rozdział pierwszy: „Nigdy nie ufaj gołębiowi z drugiej klatki”.',
  },
  {
    id: 'autoLine', name: 'Linia automatyczna', icon: 'robot', tone: 'green', cost: 75000000,
    desc: 'Kaucjomat 1,5× szybszy, gołębie +40%, zlecenia +25%',
    flavor: 'Taśma, czujnik, lampka. Plac zaczyna wyglądać jak fabryka.',
  },
  {
    id: 'koncesja', name: 'Koncesja ZWROTPOL', icon: 'crown', tone: 'yellow', cost: 140000000,
    desc: '+50% wydajności gołębi i +30% wartości zwrotów',
    flavor: 'Oficjalna pieczątka, która czyni z Ciebie króla osiedlowego złomu.',
  },
];

// ── Drzewko umiejętności (punkty za poziomy) ─────────────────
// Każdy stopień kosztuje 1 punkt umiejętności.
export const SKILLS = [
  {
    id: 'bigBag', name: 'Większa torba', icon: 'backpack', tone: 'orange', maxRank: 5,
    desc: 'Doszyte kieszenie i mocniejsze szwy — więcej miejsca na zdobycz.',
    effect: (r) => `+${Math.round(r * 12)}% pojemności`,
  },
  {
    id: 'canCatch', name: 'Chwyt puszek', icon: 'magnet', tone: 'cyan', maxRank: 5,
    desc: 'Magnes łapie puszki szybciej i z większej odległości.',
    effect: (r) => `+${Math.round(r * 18)}% tempa · +${Math.round(r * 5)}% zasięgu`,
  },
  {
    id: 'bottleCatch', name: 'Chwyt butelek', icon: 'bottle', tone: 'green', maxRank: 5,
    desc: 'Butelki są śliskie, ale wprawiona ręka sobie z nimi radzi.',
    effect: (r) => `+${Math.round(r * 35)}% tempa · +${Math.round(r * 6)}% zasięgu`,
  },
  {
    id: 'swiftDeposit', name: 'Szybki zrzut', icon: 'bolt', tone: 'yellow', maxRank: 5,
    desc: 'Wrzucasz zawartość torby do kaucjomatu bez ociągania.',
    effect: (r) => `+${Math.round(r * 12)}% tempa kaucjomatu`,
  },
  {
    id: 'goldenEye', name: 'Sokole oko', icon: 'star', tone: 'yellow', maxRank: 5,
    desc: 'Wypatrujesz w stercie złote puszki warte dziesięć razy więcej.',
    effect: (r) => `+${formatNumber(r * 1.2, 1)} pkt proc. na złotą puszkę`,
  },
  {
    id: 'valueSense', name: 'Czujka na kaucję', icon: 'tag', tone: 'lime', maxRank: 5,
    desc: 'Lepsze wyczucie cen — każda puszka i butelka jest warta więcej.',
    effect: (r) => `+${Math.round(r * 6)}% wartości`,
  },
  {
    id: 'haggler', name: 'Targowanie się', icon: 'contract', tone: 'yellow', maxRank: 5,
    desc: 'Zawsze wynegocjujesz lepszą stawkę przy okienku.',
    effect: (r) => `+${Math.round(r * 7)}% wartości zwrotów`,
  },
  {
    id: 'sprinter', name: 'Maratończyk', icon: 'boot', tone: 'lime', maxRank: 5,
    desc: 'Codzienne biegi po placu robią swoje.',
    effect: (r) => `+${Math.round(r * 6)}% szybkości ruchu`,
  },
  {
    id: 'scholar', name: 'Terminarz', icon: 'book', tone: 'cyan', maxRank: 5,
    desc: 'Prowadzisz zeszycik z cenami i notujesz każdy zwrot.',
    effect: (r) => `+${Math.round(r * 10)}% doświadczenia`,
  },
  {
    id: 'pigeonBoss', name: 'Hodowca gołębi', icon: 'bird', tone: 'pink', maxRank: 5,
    desc: 'Twoje gołębie dostają lepszy karmnik i lepsze trasy.',
    effect: (r) => `+${Math.round(r * 15)}% wydajności gołębi`,
  },
  {
    id: 'powerSurge', name: 'Przeciążenie', icon: 'battery', tone: 'orange', maxRank: 5,
    desc: 'Moce specjalne trwają dłużej i ładują się szybciej.',
    effect: (r) => `+${Math.round(r * 10)}% czasu trwania · -${Math.round(r * 6)}% odnowienia`,
  },
  {
    id: 'luckyFind', name: 'Szczęśliwy znalazca', icon: 'sparkle', tone: 'yellow', maxRank: 5,
    desc: 'Im dłużej grzebiesz w stercie, tym częściej wpada złoto.',
    effect: (r) => `+${Math.round(r * 10)}% szansy na złotą puszkę`,
  },
  {
    id: 'nightShift', name: 'Nocna zmiana', icon: 'clock', tone: 'cyan', maxRank: 5,
    desc: 'Gołębie pracują nocą niemal na pełnych obrotach.',
    effect: (r) => `+${Math.round(r * 8)}% efektywności offline`,
  },
  {
    id: 'charisma', name: 'Charyzma', icon: 'target', tone: 'green', maxRank: 5,
    desc: 'Zleceniodawcy chętniej dorzucają coś do koperty.',
    effect: (r) => `+${Math.round(r * 8)}% nagród ze zleceń`,
  },
];

// ── Losowe wydarzenia / wzmocnienia na placu ─────────────────
export const BOOSTS = [
  {
    id: 'kebab', name: 'Kebab Zachodni', icon: 'flame', duration: 26,
    desc: '+45% szybkości ruchu', stat: 'speed', mult: 1.45,
    intro: 'Kebab Zachodni: ostre mieszane zrobione! <b>+45% szybkości</b> na 26 s.',
  },
  {
    id: 'bydlak', name: 'Energetyk BYDLAK', icon: 'bolt', duration: 22,
    desc: '+60% tempa wciągania puszek', stat: 'pickupRate', mult: 1.6,
    radiusStat: 'canRadius', radiusMult: 1.2,
    intro: 'Energetyk BYDLAK wchodzi jak złoto! <b>+60% tempa zbierania puszek</b> na 22 s.',
  },
  {
    id: 'kawa', name: 'Kawa z automatu', icon: 'clock', duration: 22,
    desc: '+80% tempa kaucjomatu', stat: 'depositRate', mult: 1.8,
    intro: 'Kawa z automatu na koszt sklepu! Kaucjomat przyjmuje zwroty <b>80% szybciej</b> przez 22 s.',
  },
  {
    id: 'zlotaGodzina', name: 'Złota godzina', icon: 'star', duration: 20,
    desc: '+6 pkt proc. szansy na złote puszki', stat: 'goldenChance', add: 0.06,
    intro: 'Złota godzina na placu! Przez 20 s <b>dużo więcej złotych puszek</b> w stercie.',
  },
];

export const SPEAKER_LINES = [
  'Głośnik sklepu: Ktoś wrzucił do kaucjomatu słoik po ogórkach. Wiemy, kim jesteś!',
  'Głośnik sklepu: Promocja na Turbo Colę — puszki prawie same wpadają do torby.',
  'Głośnik sklepu: Pan Heniek prosi o nieparkowanie wózka na strefie zwrotów.',
  'Głośnik sklepu: Butelki po BOBRZE wrzucajcie do butelkomatu, nie do kosza na śmieci.',
  'Głośnik sklepu: Ktoś zostawił skrzynkę MOCNEGO ŻULA przy stercie. Właściciel zgłosi się po odbiór.',
  'Głośnik sklepu: Babcia z lornetką z bloku obok wszystko notuje. Uważaj na wózek.',
  'Głośnik sklepu: Kaucjomat ZWROTPOL MEGA dziękuje za czysty parking.',
  'Głośnik sklepu: Zgubiono rękawicę roboczą. Do odbioru w kasie numer 2.',
  'Głośnik sklepu: Kebab Zachodni czynny do 22:00. Ostre mieszane dodaje sił!',
  'Głośnik sklepu: Konkurs na największą stertę puszek rozstrzygnięty. Prowadzisz o 99 milionów.',
];

export const UPGRADE_MAP = Object.fromEntries(UPGRADES.map((u) => [u.id, u]));
export const GEAR_MAP = Object.fromEntries(GEAR.map((g) => [g.id, g]));
export const SKILL_MAP = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
export const BOOST_MAP = Object.fromEntries(BOOSTS.map((b) => [b.id, b]));

export const UPGRADE_KEYS = UPGRADES.map((u) => u.id);
export const GEAR_KEYS = GEAR.map((g) => g.id);
export const SKILL_KEYS = SKILLS.map((s) => s.id);

export function roundMoney(n) {
  return Math.round(n * 100) / 100;
}

// Nazwa aktualnego „narzędzia” / tieru dla ulepszenia (Kaucja Mać vibe)
export function tierForLevel(def, level) {
  if (!def?.tiers?.length) return '';
  const start = def.startLevel ?? 1;
  const span = Math.max(1, def.maxLevel - start);
  const frac = Math.max(0, Math.min(0.9999, (level - start) / span));
  return def.tiers[Math.min(def.tiers.length - 1, Math.floor(frac * def.tiers.length))];
}

// ── Poziomy i punkty umiejętności ───────────────────────────
export function xpToNext(level) {
  return 50 + (Math.max(1, level) - 1) * 35;
}

// Dodaje XP, podnosi poziomy i przyznaje 1 punkt umiejętności za każdy poziom.
export function applyXp(state, amount) {
  const add = Math.max(0, Number(amount) || 0);
  if (add <= 0) return 0;
  state.xp = (state.xp || 0) + add;
  let gained = 0;
  while (state.level < 999 && state.xp >= xpToNext(state.level)) {
    state.xp -= xpToNext(state.level);
    state.level += 1;
    state.skillPoints = (state.skillPoints || 0) + 1;
    gained += 1;
  }
  if (state.level >= 999) state.xp = 0;
  return gained;
}

export function deriveStats(state) {
  const l = state.levels;
  const g = state.gear || {};
  const sk = state.skills || {};
  const lv = (id, fallback = 1) => (Number.isFinite(Number(l?.[id])) ? Number(l[id]) : fallback);

  const bigBag = sk.bigBag || 0;
  const canCatch = sk.canCatch || 0;
  const bottleCatch = sk.bottleCatch || 0;
  const swiftDeposit = sk.swiftDeposit || 0;
  const goldenEye = sk.goldenEye || 0;
  const valueSense = sk.valueSense || 0;
  const haggler = sk.haggler || 0;
  const sprinter = sk.sprinter || 0;
  const scholar = sk.scholar || 0;
  const pigeonBoss = sk.pigeonBoss || 0;
  const powerSurge = sk.powerSurge || 0;
  const luckyFind = sk.luckyFind || 0;
  const nightShift = sk.nightShift || 0;
  const charisma = sk.charisma || 0;

  const glovesLvl = lv('gloves');
  const radarLvl = lv('radar');
  const manualLvl = lv('manual');
  const batteryLvl = lv('battery');

  const capacity = Math.round(
    (25 + 15 * (lv('capacity') - 1)) * (g.turboPack ? 1.5 : 1) * (1 + 0.12 * bigBag),
  );
  const magnetRadius = (2.4 + 0.3 * (lv('magnet') - 1)) * (g.megaMagnet ? 1.35 : 1);
  const canRadius = magnetRadius * (1 + 0.05 * canCatch);
  const bottleRadius = magnetRadius * 0.82 * (1 + 0.06 * bottleCatch);
  const speed = (6.0 + 0.5 * (lv('speed') - 1)) * (g.rubberWheels ? 1.2 : 1) * (g.exoFrame ? 1.35 : 1) * (1 + 0.06 * sprinter);

  const valueMult = (g.premium ? 1.25 : 1) * (g.sortingTable ? 1.2 : 1) * (g.koncesja ? 1.3 : 1)
    * (1 + 0.06 * valueSense) * (1 + 0.07 * haggler);
  const canValue = 0.5 * Math.pow(1.12, lv('value') - 1) * valueMult;
  const bottleValue = canValue * BOTTLE_VALUE_FACTOR;

  const depositRate = (60 + 25 * (lv('deposit') - 1)) * (g.expressTape ? 2.5 : 1) * (g.autoLine ? 1.5 : 1) * (1 + 0.12 * swiftDeposit);

  const autoMult = (g.pigeonTower ? 2 : 1) * (g.autoLine ? 1.4 : 1) * (g.koncesja ? 1.5 : 1) * (1 + 0.15 * pigeonBoss);
  const autoBase = lv('auto') <= 0 ? 0 : lv('auto') * 0.8 * Math.pow(1.22, lv('auto') - 1);
  const autoRate = autoBase * autoMult;
  const helperCount = lv('auto') <= 0 ? 0 : Math.min(6, 1 + Math.floor((lv('auto') - 1) / 3));

  const pickupRate = (9 + 2 * (lv('magnet') - 1)) * (g.megaMagnet ? 1.3 : 1) * (g.exoFrame ? 1.25 : 1) * (1 + 0.18 * canCatch) * (1 + 0.08 * (glovesLvl - 1));
  const bottleRate = (3.2 + 0.5 * (lv('magnet') - 1)) * (g.megaMagnet ? 1.25 : 1) * (1 + 0.35 * bottleCatch) * (1 + 0.10 * (glovesLvl - 1));

  const goldenChance = Math.min(
    0.14,
    (0.028 + 0.012 * goldenEye + 0.004 * (radarLvl - 1)) * (g.goldenGloves ? 1.5 : 1) * (1 + 0.10 * luckyFind),
  );

  const xpMult = (1 + 0.08 * (manualLvl - 1)) * (1 + 0.10 * scholar) * (g.mentor ? 1.35 : 1);
  const questRewardMult = (1 + 0.08 * charisma) * (g.mentor ? 1.25 : 1) * (g.autoLine ? 1.25 : 1);
  const offlineEfficiency = Math.min(0.92, OFFLINE_EFFICIENCY * (1 + 0.08 * nightShift));
  const powerCooldownMult = Math.max(
    0.25,
    (g.superCap ? 0.65 : 1) * (1 / (1 + 0.06 * (batteryLvl - 1))) * (1 - 0.06 * powerSurge),
  );
  const powerDurationMult = (g.superCap ? 1.25 : 1) * (1 + 0.035 * (batteryLvl - 1)) * (1 + 0.10 * powerSurge);

  // Średnia wartość zwrotu: 80% puszek + 20% butelek (tak samo dla gołębi i offline)
  const avgValue = canValue * 0.8 + bottleValue * 0.2;
  const avgXp = (XP_CAN * 0.8 + XP_BOTTLE * 0.2) * xpMult;

  return {
    capacity, magnetRadius, canRadius, bottleRadius,
    pickupRate, bottleRate, speed, canValue, bottleValue, depositRate,
    autoRate, helperCount, goldenChance, avgValue, avgXp,
    xpMult, questRewardMult, offlineEfficiency, powerCooldownMult, powerDurationMult,
    goldMultiplier: GOLD_MULTIPLIER,
    xpCan: XP_CAN * xpMult, xpBottle: XP_BOTTLE * xpMult, xpGold: XP_GOLD * xpMult,
    autoIncome: autoRate * avgValue,
  };
}

export function upgradeCost(def, level) {
  const start = def.startLevel ?? 1;
  return Math.round(def.baseCost * Math.pow(def.growth, Math.max(0, level - start)));
}

// Sum of costs for gaining `qty` levels, starting at current level.
export function costForLevels(def, level, qty) {
  let total = 0;
  for (let i = 0; i < qty; i++) total += upgradeCost(def, level + i);
  return total;
}

// Number of levels affordable with `money` (at most `limit`).
export function affordableLevels(def, level, money, limit) {
  let qty = 0, total = 0;
  while (level + qty < def.maxLevel && qty < limit) {
    const c = upgradeCost(def, level + qty);
    if (total + c > money + 1e-9) break;
    total += c;
    qty++;
  }
  return { qty, cost: total };
}

export function idealCanCount(state) {
  return TOTAL_CANS - state.remaining;
}

// ── Formatting (Polish) ──────────────────────────────────────
let nf0, nf1, nf2, nfCompact;
try {
  nf0 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });
  nf1 = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  nf2 = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  nfCompact = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
} catch {
  nf0 = { format: (n) => String(Math.round(n)) };
  nf1 = { format: (n) => Number(n).toFixed(1).replace('.', ',') };
  nf2 = { format: (n) => Number(n).toFixed(2).replace('.', ',') };
  nfCompact = nf2;
}

export function formatInt(n) {
  return nf0.format(Math.max(0, Math.round(n))).replace(/\u00A0|\u202F/g, ' ');
}

export function formatNumber(n, decimals = 1) {
  try {
    const nf = decimals === 1 ? nf1 : new Intl.NumberFormat('pl-PL', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    return nf.format(n).replace(/\u00A0|\u202F/g, ' ');
  } catch {
    return Number(n).toFixed(decimals).replace('.', ',');
  }
}

export function formatMoney(n) {
  return `${nf2.format(roundMoney(n)).replace(/\u00A0|\u202F/g, ' ')} zł`;
}

export function formatMoneyCompact(n) {
  const v = Math.max(0, n);
  if (v >= 1e9) return `${nfCompact.format(v / 1e9).replace(/\u00A0|\u202F/g, ' ')} mld zł`;
  if (v >= 1e6) return `${nfCompact.format(v / 1e6).replace(/\u00A0|\u202F/g, ' ')} mln zł`;
  return formatMoney(v);
}

export function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h > 0) return `${h} godz. ${m} min`;
  if (m > 0) return `${m} min ${s % 60} s`;
  return `${s} s`;
}
