// ---------------------------------------------------------------------------
// Rybna Przystań — dane gry, łowiska, ryby, ulepszenia i zadania
// ---------------------------------------------------------------------------

export const SAVE_KEY = 'rybna-przystan-v1';

export const RARITY = {
  1: { label: 'Zwykła', color: '#8fe3c7', weight: 1.0 },
  2: { label: 'Niepospolita', color: '#7cc7ff', weight: 0.75 },
  3: { label: 'Rzadka', color: '#c69bff', weight: 0.38 },
  4: { label: 'Legendarna', color: '#ffc45c', weight: 0.11 },
};

export const ZONES = [
  {
    id: 'bay', name: 'Cicha Zatoka', short: 'Zatoka', climate: 'Złota godzina', mult: 1, cost: 0,
    tagline: 'Spokojne wody i drewniane molo — idealny start.',
    art: 'linear-gradient(135deg,#263b70 0%,#b85f7b 48%,#ffb168 100%)',
    accent: '#ffc46b',
  },
  {
    id: 'reeds', name: 'Trzcinowy Brzeg', short: 'Trzciny', climate: 'Poranna mgła', mult: 5, cost: 1500,
    tagline: 'Mgliste rozlewiska pełne lina i królewskich karpi.',
    art: 'linear-gradient(135deg,#164a4c 0%,#589c82 50%,#f3dfa4 100%)',
    accent: '#a9e5a0',
  },
  {
    id: 'reef', name: 'Koralowa Rafa', short: 'Rafa', climate: 'Słoneczny zenit', mult: 28, cost: 25000,
    tagline: 'Turkusowa woda, palmy i ryby jak z pocztówki.',
    art: 'linear-gradient(135deg,#0b6fb8 0%,#35c3da 55%,#ffe6b0 100%)',
    accent: '#67e8df',
  },
  {
    id: 'deep', name: 'Głębina Latarnika', short: 'Głębina', climate: 'Księżycowa noc', mult: 170, cost: 450000,
    tagline: 'Nocne wody pod latarnią. Tu żyją prawdziwe legendy.',
    art: 'linear-gradient(135deg,#080d2c 0%,#252765 52%,#765086 100%)',
    accent: '#9db8ff',
  },
  {
    id: 'ice', name: 'Lodowa Toń', short: 'Lód', climate: 'Zorza polarna', mult: 1100, cost: 9000000,
    tagline: 'Krystaliczny lód, zorza i ryby szybsze niż światło.',
    art: 'linear-gradient(135deg,#061632 0%,#0f5269 48%,#62f0c2 100%)',
    accent: '#7ff5d4',
  },
  {
    id: 'volcano', name: 'Wulkaniczna Laguna', short: 'Wulkan', climate: 'Ognisty zmierzch', mult: 8000, cost: 200000000,
    tagline: 'Morze lawy i popiołu. Dla tych, którzy widzieli już wszystko.',
    art: 'linear-gradient(135deg,#190a2d 0%,#8a2148 52%,#ff7c3d 100%)',
    accent: '#ff9450',
  },
];

export const ZONE_BY_ID = Object.fromEntries(ZONES.map((z) => [z.id, z]));

// base — bazowa wartość (przed mnożnikiem łowiska), w — widełki wagi w kg
export const SPECIES = [
  // 0 — Cicha Zatoka
  { id: 'plotka', zone: 0, name: 'Płotka', rarity: 1, base: 8, w: [0.12, 0.75], shape: 'sleek', pattern: 'stripes',
    colors: { top: '#577953', mid: '#b8c7a4', belly: '#fff6d8', fin: '#e0654b', accent: '#3c583c' }, desc: 'Skromna, ale zawsze pierwsza na haczyku. Szkoła życia.' },
  { id: 'okon', zone: 0, name: 'Okoń', rarity: 1, base: 12, w: [0.18, 1.8], shape: 'bass', pattern: 'bars',
    colors: { top: '#355f34', mid: '#88a94b', belly: '#f5e7a4', fin: '#ff8738', accent: '#243b22' }, desc: 'Pasiasty zawadiaka o cierpliwym spojrzeniu i apetycie na przynętę.' },
  { id: 'karas', zone: 0, name: 'Karaś Złocisty', rarity: 2, base: 17, w: [0.25, 2.6], shape: 'round', pattern: 'shine',
    colors: { top: '#cf7d24', mid: '#ffc352', belly: '#fff0b4', fin: '#ef6c38', accent: '#9c5117' }, desc: 'W słońcu wygląda jak ruchoma moneta. Miejscowi mówią, że przynosi szczęście.' },
  { id: 'szczupak', zone: 0, name: 'Szczupak', rarity: 3, base: 28, w: [0.8, 9.5], shape: 'pike', pattern: 'spotbars',
    colors: { top: '#40572b', mid: '#8a984d', belly: '#f0e7b8', fin: '#c45a34', accent: '#2f401d' }, desc: 'Cierpliwy myśliwy trzcin. Zaskakuje szybciej, niż zdążysz mrugnąć.' },
  { id: 'sumik', zone: 0, name: 'Sumik Wąsaty', rarity: 4, base: 50, w: [2, 24], shape: 'catfish', pattern: 'none',
    colors: { top: '#352725', mid: '#74563f', belly: '#e6cda2', fin: '#573b2f', accent: '#d8ae69' }, desc: 'Władca mulistego dna. Ponoć pamięta każdego wędkarza z okolicy.' },

  // 1 — Trzcinowy Brzeg
  { id: 'lin', zone: 1, name: 'Lin', rarity: 1, base: 11, w: [0.25, 2.6], shape: 'round', pattern: 'spotsfew',
    colors: { top: '#4f6730', mid: '#91a64c', belly: '#f0e5a8', fin: '#d37339', accent: '#364722' }, desc: 'Oliwkowa ryba o rubinowym oku, mistrzyni spokojnych rozlewisk.' },
  { id: 'leszcz', zone: 1, name: 'Leszcz', rarity: 1, base: 16, w: [0.35, 3.4], shape: 'round', pattern: 'shine',
    colors: { top: '#4e687a', mid: '#b4c6cc', belly: '#fff8e5', fin: '#d68a54', accent: '#374e5e' }, desc: 'Srebrny brasem — wysoki, błyszczący i zaskakująco silny.' },
  { id: 'bolen', zone: 1, name: 'Boleń', rarity: 2, base: 22, w: [0.6, 6], shape: 'pike', pattern: 'none',
    colors: { top: '#3c678e', mid: '#8db5d4', belly: '#f8f4e4', fin: '#dc774a', accent: '#294866' }, desc: 'Srebrna strzała. Poluje przy powierzchni, gdy mgła jeszcze nie opadła.' },
  { id: 'karp', zone: 1, name: 'Karp Królewski', rarity: 3, base: 36, w: [1.8, 17], shape: 'round', pattern: 'koi',
    colors: { top: '#d25728', mid: '#f7d8a2', belly: '#fff8e8', fin: '#e43f2e', accent: '#272629' }, desc: 'Biało-pomarańczowy klejnot trzcin. Według legendy opiekuje się brzegiem.' },
  { id: 'jesiotr', zone: 1, name: 'Jesiotr Wędrowny', rarity: 4, base: 70, w: [4, 45], shape: 'sleek', pattern: 'scutes',
    colors: { top: '#4c4742', mid: '#8c8477', belly: '#e9e0cc', fin: '#685544', accent: '#e0cb91' }, desc: 'Prastary wędrowiec z rzędami kostnych tarczek. Pamięta czasy dinozaurów.' },

  // 2 — Koralowa Rafa
  { id: 'motyl', zone: 2, name: 'Ryba Motyl', rarity: 1, base: 15, w: [0.08, 0.5], shape: 'round', pattern: 'butterfly',
    colors: { top: '#f0bc18', mid: '#ffe568', belly: '#fffbe0', fin: '#ff9d1c', accent: '#25262c' }, desc: 'Pływa parami wśród korali, jak skrzydła trzepoczące pod wodą.' },
  { id: 'papuga', zone: 2, name: 'Papugoryba', rarity: 1, base: 22, w: [0.2, 1.6], shape: 'round', pattern: 'scales',
    colors: { top: '#168fa9', mid: '#42d8c2', belly: '#c8fff1', fin: '#ff6f91', accent: '#f7b267' }, desc: 'Kolorowa gadanina rafy. Jej łuski mienią się jak tęcza.' },
  { id: 'skalar', zone: 2, name: 'Skalar Koralowy', rarity: 2, base: 30, w: [0.15, 1.3], shape: 'angel', pattern: 'angel',
    colors: { top: '#aabfd5', mid: '#eef4f3', belly: '#ffffff', fin: '#ffb84d', accent: '#376b9c' }, desc: 'Wysoki i wyniosły jak żaglowiec. Wolno sunie nad rafą, nie spiesząc się nigdy.' },
  { id: 'rozdymka', zone: 2, name: 'Rozdymka', rarity: 3, base: 52, w: [0.35, 3], shape: 'puffer', pattern: 'spots',
    colors: { top: '#c4922a', mid: '#ffe07a', belly: '#fff7d6', fin: '#ef893b', accent: '#5a3f1f' }, desc: 'Gdy się denerwuje, zamienia się w kolczastą kulkę. Lepiej nie drażnić.' },
  { id: 'manta', zone: 2, name: 'Manta Szafirowa', rarity: 4, base: 105, w: [5, 34], shape: 'ray', pattern: 'rayspots',
    colors: { top: '#164594', mid: '#3478d4', belly: '#d9f2ff', fin: '#15356c', accent: '#84e9ff' }, desc: 'Cicho szybuje nad rafą niczym podwodny płaszcz uszyty z nocnego nieba.' },

  // 3 — Głębina Latarnika
  { id: 'sledz', zone: 3, name: 'Śledź Świetlik', rarity: 1, base: 18, w: [0.08, 0.55], shape: 'sleek', pattern: 'glowdots',
    colors: { top: '#143a70', mid: '#6ba4d8', belly: '#e9fbff', fin: '#2877a8', accent: '#8af5ff' }, desc: 'Nosi na bokach maleńkie świecące punkty, którymi porozumiewa się w ciemności.' },
  { id: 'makrela', zone: 3, name: 'Makrela Księżycowa', rarity: 1, base: 28, w: [0.35, 2.2], shape: 'tuna', pattern: 'tiger',
    colors: { top: '#1c4768', mid: '#4c9793', belly: '#ecf6d9', fin: '#283651', accent: '#bdf5dc' }, desc: 'Jej grzbiet faluje jak tafla wody w blasku księżyca.' },
  { id: 'tunczyk', zone: 3, name: 'Tuńczyk Cieni', rarity: 2, base: 52, w: [8, 95], shape: 'tuna', pattern: 'finlets',
    colors: { top: '#111f4a', mid: '#3d4da2', belly: '#bfd0f2', fin: '#ffd166', accent: '#7ef0ff' }, desc: 'Cień pod powierzchnią, który znika, gdy tylko spróbujesz go dostrzec.' },
  { id: 'zabnica', zone: 3, name: 'Żabnica Latarniana', rarity: 3, base: 76, w: [1, 14], shape: 'angler', pattern: 'spotsfew',
    colors: { top: '#2b194b', mid: '#663888', belly: '#c58ad4', fin: '#3b225c', accent: '#6ffcf0' }, desc: 'Ma własną latarnię i nie boi się ciemności. Ty też nie musisz.' },
  { id: 'rekin', zone: 3, name: 'Rekin Głębinowy', rarity: 4, base: 150, w: [18, 160], shape: 'shark', pattern: 'none',
    colors: { top: '#213552', mid: '#577493', belly: '#e1edf2', fin: '#1b2942', accent: '#8ff5ff' }, desc: 'Król podwodnych cieni. Jego płetwa pojawia się tylko w najciemniejsze noce.' },

  // 4 — Lodowa Toń
  { id: 'stynka', zone: 4, name: 'Stynka Lodowa', rarity: 1, base: 14, w: [0.04, 0.3], shape: 'sleek', pattern: 'iceglow',
    colors: { top: '#78b0d4', mid: '#d5f1fb', belly: '#ffffff', fin: '#a4d6ef', accent: '#67c8e8' }, desc: 'Prawie przezroczysta. W świetle zorzy wygląda jak odprysk lodu.' },
  { id: 'sieja', zone: 4, name: 'Sieja Polarna', rarity: 1, base: 24, w: [0.25, 2.4], shape: 'sleek', pattern: 'aurora',
    colors: { top: '#47438a', mid: '#a7b8e6', belly: '#f8f0ff', fin: '#e597b6', accent: '#5ee0d0' }, desc: 'Jej boki mienią się fioletem i turkusem, jakby nosiła w sobie kawałek zorzy.' },
  { id: 'losos', zone: 4, name: 'Łosoś Zorzowy', rarity: 2, base: 42, w: [2, 16], shape: 'sleek', pattern: 'aurorabands',
    colors: { top: '#1d6662', mid: '#ee8766', belly: '#ffe8cd', fin: '#e6544e', accent: '#6ef0c9' }, desc: 'Płynie pod prąd, zostawiając za sobą zielono-turkusowy blask.' },
  { id: 'halibut', zone: 4, name: 'Halibut Kryształowy', rarity: 3, base: 58, w: [3, 38], shape: 'flat', pattern: 'crystal',
    colors: { top: '#7193ae', mid: '#bfe2ee', belly: '#f2ffff', fin: '#8bd2e7', accent: '#ffffff' }, desc: 'Jego płaskie ciało wygląda jak oszlifowany lód. Obie ryby patrzą w tę samą stronę.' },
  { id: 'narwal', zone: 4, name: 'Narwhal Lodu', rarity: 4, base: 120, w: [150, 900], shape: 'whale', pattern: 'spotsfew',
    colors: { top: '#4758a4', mid: '#8999df', belly: '#eaf0ff', fin: '#6072c4', accent: '#ffe8a8' }, desc: 'Jednorożec arktycznych wód. Jego spiralny cios lśni jak szron o świcie.' },

  // 5 — Wulkaniczna Laguna
  { id: 'pirania', zone: 5, name: 'Pirania Ognista', rarity: 1, base: 18, w: [0.3, 2.2], shape: 'bass', pattern: 'lava',
    colors: { top: '#701822', mid: '#dd422f', belly: '#ffd18a', fin: '#ff8937', accent: '#ffcf5c' }, desc: 'Mały diabełek laguny. Zęby ma jak igły, a charakter jak lawa.' },
  { id: 'barwena', zone: 5, name: 'Barwena Lawowa', rarity: 1, base: 28, w: [0.4, 3.5], shape: 'sleek', pattern: 'lava',
    colors: { top: '#371636', mid: '#9f2b4c', belly: '#ffb05b', fin: '#ff792f', accent: '#ffd05c' }, desc: 'W jej żyłach płynie rozżarzona smuga. Woda wokół niej cicho syczy.' },
  { id: 'skorpion', zone: 5, name: 'Skorpion Morski', rarity: 2, base: 48, w: [0.8, 6.5], shape: 'puffer', pattern: 'lava',
    colors: { top: '#471e30', mid: '#b0482e', belly: '#ffbc72', fin: '#ff692b', accent: '#ffd05c' }, desc: 'Kolce na grzbiecie rozgrzewają się do czerwoności, gdy czuje zagrożenie.' },
  { id: 'wegorz', zone: 5, name: 'Węgorz Magmowy', rarity: 3, base: 72, w: [2, 18], shape: 'eel', pattern: 'lavacracks',
    colors: { top: '#24132d', mid: '#7d274f', belly: '#ff8939', fin: '#ffb347', accent: '#ffd15c' }, desc: 'Śliski jak stopiony obsydian. Jego ciało znaczą świecące szczeliny.' },
  { id: 'lewiatan', zone: 5, name: 'Lewiatan Ognisty', rarity: 4, base: 150, w: [30, 280], shape: 'shark', pattern: 'lava',
    colors: { top: '#430f1a', mid: '#d34723', belly: '#ffd17a', fin: '#ff9a2c', accent: '#fff0a0' }, desc: 'Legenda mówi, że gdy uderzy ogonem, woda w lagunie wre przez trzy dni.' },
];

export const SPECIES_BY_ID = Object.fromEntries(SPECIES.map((s) => [s.id, s]));
export const SPECIES_BY_ZONE = ZONES.map((_, i) => SPECIES.filter((s) => s.zone === i));

export const UPGRADES = [
  { id: 'rod', name: 'Wędka', tag: 'Wartość ryb', color: 'amber',
    desc: 'Każdy poziom zwiększa wartość złowionych ryb o 42%.', baseCost: 25, costRate: 1.62 },
  { id: 'bait', name: 'Przynęta', tag: 'Szybkość połowu', color: 'rose',
    desc: 'Skraca czas oczekiwania na branie (min. 0,65 s).', baseCost: 35, costRate: 1.7 },
  { id: 'net', name: 'Sieć', tag: 'Dodatkowa ryba', color: 'teal',
    desc: 'Zwiększa szansę na drugą rybę w każdym połowie (maks. 75%).', baseCost: 70, costRate: 1.8 },
  { id: 'luck', name: 'Szczęście', tag: 'Rzadkie okazy', color: 'violet',
    desc: 'Zwiększa szansę na rzadkie ryby oraz na złote rybki (+0,25% za poziom).', baseCost: 180, costRate: 1.95 },
];

export const UPGRADE_BY_ID = Object.fromEntries(UPGRADES.map((u) => [u.id, u]));

export const AMULETS = [
  { id: 'doubleCoins', name: 'Podwójne monety', desc: 'Monety z połowów ×2', duration: 120, cost: 2 },
  { id: 'doubleCatch', name: 'Podwójny połów', desc: 'Każdy połów daje o jedną rybę więcej', duration: 60, cost: 3 },
];

export const QUESTS = [
  { type: 'fish', target: 5, title: 'Pierwsze branie', text: 'Złów 5 ryb', reward: { coins: 60 } },
  { type: 'upgrades', target: 2, title: 'Nowy sprzęt', text: 'Kup 2 poziomy ulepszeń', reward: { coins: 140 } },
  { type: 'fish', target: 15, title: 'Rytm przystani', text: 'Złów 15 ryb', reward: { pearls: 1 } },
  { type: 'earned', target: 600, title: 'Pełna skrzynia', text: 'Zarób 600 monet', reward: { coins: 350 } },
  { type: 'zone', target: 2, title: 'Dalej za horyzont', text: 'Odblokuj nowe łowisko', reward: { pearls: 1 } },
  { type: 'fish', target: 60, title: 'Wprawa wędkarza', text: 'Złów 60 ryb', reward: { coins: 2000 } },
  { type: 'rare', target: 3, title: 'Rzadki okaz', text: 'Złów 3 rzadkie ryby', reward: { pearls: 2 } },
  { type: 'upgrades', target: 12, title: 'Warsztat w ruchu', text: 'Kup 12 poziomów ulepszeń', reward: { coins: 6500 } },
  { type: 'earned', target: 25000, title: 'Mistrz przystani', text: 'Zarób 25 000 monet', reward: { pearls: 3 } },
  { type: 'fish', target: 250, title: 'Pełne sieci', text: 'Złów 250 ryb', reward: { coins: 60000 } },
  { type: 'zone', target: 4, title: 'Cztery strony świata', text: 'Odblokuj łącznie 4 łowiska', reward: { pearls: 4 } },
  { type: 'golden', target: 2, title: 'Złoty blask', text: 'Złów 2 złote rybki', reward: { pearls: 5 } },
  { type: 'earned', target: 1000000, title: 'Legenda głębin', text: 'Zarób 1 000 000 monet', reward: { pearls: 8 } },
  { type: 'fish', target: 1500, title: 'Nieśmiertelna przystań', text: 'Złów 1500 ryb', reward: { coins: 8000000 } },
];

export const PRESTIGE = {
  threshold: 250000,
  starBonus: 0.12,
  starsFor(earned) {
    if (earned < this.threshold) return 0;
    return Math.floor(3 * Math.sqrt(earned / this.threshold));
  },
};

export const XP_BASE = 85;
export const XP_RATE = 1.27;
export const LEVEL_BONUS = 0.04;
export const MAX_NET_LEVEL = 16;

// ------------------------------- helpers ---------------------------------

const SUFFIXES = ['', ' tys.', ' mln', ' mld', ' bln', ' bld', ' trylionów'];

export function formatNumber(value) {
  if (!Number.isFinite(value)) return '∞';
  if (value < 0) return '-' + formatNumber(-value);
  value = Math.floor(value + 1e-7);
  if (value < 1000) return String(value);
  if (value < 10000) return value.toLocaleString('pl-PL').replace(/\u00a0/g, ' ').replace(/,/g, ' ');
  let i = 0;
  let v = value;
  while (v >= 1000 && i < SUFFIXES.length - 1) { v /= 1000; i++; }
  let digits = v < 10 ? 2 : v < 100 ? 1 : 0;
  if (Number(v.toFixed(digits)) >= 1000 && i < SUFFIXES.length - 1) { v /= 1000; i++; digits = v < 10 ? 2 : v < 100 ? 1 : 0; }
  return v.toFixed(digits).replace('.', ',') + SUFFIXES[i];
}

export function formatRate(value) {
  if (!Number.isFinite(value)) return '∞';
  if (value < 1000) {
    const digits = value < 10 ? 1 : 0;
    return value.toFixed(digits).replace('.', ',');
  }
  return formatNumber(value);
}

export function formatMult(value) {
  if (value < 10) return value.toFixed(2).replace('.', ',');
  if (value < 100) return value.toFixed(1).replace('.', ',');
  return formatNumber(value);
}

export function formatPercent(fraction, digits = 0) {
  return (fraction * 100).toFixed(digits).replace('.', ',') + '%';
}

export function formatWeight(kg) {
  if (kg < 1) return Math.max(1, Math.round(kg * 1000)) + ' g';
  if (kg < 10) return kg.toFixed(2).replace('.', ',') + ' kg';
  if (kg < 100) return kg.toFixed(1).replace('.', ',') + ' kg';
  return Math.round(kg) + ' kg';
}

export function formatTime(seconds) {
  seconds = Math.max(0, Math.round(seconds));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h} godz. ${m} min`;
  if (m > 0) return `${m} min ${s} s`;
  return `${s} s`;
}

export function formatClock(seconds) {
  seconds = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function xpNeeded(level) {
  return Math.floor(XP_BASE * Math.pow(XP_RATE, level - 1));
}

export function rarityStars(rarity) {
  return '★'.repeat(rarity) + '☆'.repeat(4 - rarity);
}
