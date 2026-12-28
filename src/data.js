// ---------------------------------------------------------------------------
// Kroniki Aetherii — dane świata, klas, przedmiotów, zadań i potworów
// ---------------------------------------------------------------------------

export const GAME_TITLE = 'Kroniki Aetherii';
export const MAX_LEVEL = 40;

export function xpToNext(level) {
  return Math.round(90 * Math.pow(level, 1.55));
}

export function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function smoothstep(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export function fmt(n) {
  return Math.round(n).toLocaleString('pl-PL');
}

export function fmtTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

// ---------------------------------------------------------------------------
// KLASY POSTACI
// ---------------------------------------------------------------------------

export const ATTRS = {
  str: { name: 'Siła', icon: 'dumbbell', desc: '+1,6 ataku · +4 zdrowia', color: '#f08a5d' },
  agi: { name: 'Zręczność', icon: 'feather', desc: '+0,8 ataku · +0,5% krytyka', color: '#83d483' },
  vit: { name: 'Witalność', icon: 'heart-pulse', desc: '+14 zdrowia · +0,8 obrony', color: '#ef6b7a' },
  int: { name: 'Inteligencja', icon: 'brain', desc: '+6 many · +1,2 ataku', color: '#6ca8ff' },
};

export const CLASSES = {
  warrior: {
    id: 'warrior',
    name: 'Wojownik',
    role: 'Strażnik frontu',
    tagline: 'Stal nie pyta. Stal rozstrzyga.',
    desc: 'Nieustępliwy wojownik z ciężkim ostrzem. Wpada w wir walki, ściąga ciosy na siebie i rozładowuje napięcie potężnym uderzeniem.',
    icon: 'sword',
    color: '#e06646',
    color2: '#7d1f1b',
    accent: '#ffb07c',
    armor: 0x8f979f,
    armorTrim: 0xb43b2e,
    cloth: 0x7e1f1f,
    cape: 0x9d2d22,
    glow: 0xffa25c,
    weaponType: 'sword',
    starterWeapon: 'starter_warrior',
    base: { hp: 215, mp: 60, atk: 17, def: 7, crit: 0.08, range: 3.2, speed: 7.1, attackTime: 0.72 },
    per: { hp: 38, mp: 7, atk: 3.6, def: 1.9 },
    regen: { hp: 0.022, mp: 0.04 },
    basicName: 'Cięcie mieczem',
    basicFx: 'slash',
  },
  mage: {
    id: 'mage',
    name: 'Mag',
    role: 'Mistrz żywiołów',
    tagline: 'Rzeczywistość jest tylko sugestią.',
    desc: 'Kruchy, lecz zabójczo skuteczny na dystans. Ciska kulami ognia, mrozi przeciwników i przywołuje meteory z popiołu.',
    icon: 'wand-sparkles',
    color: '#8b7cf6',
    color2: '#32226e',
    accent: '#c3b7ff',
    armor: 0x4c3d8f,
    armorTrim: 0xd7b65a,
    cloth: 0x2d2365,
    cape: 0x4f3fb2,
    glow: 0x9b8cff,
    weaponType: 'staff',
    starterWeapon: 'starter_mage',
    base: { hp: 130, mp: 105, atk: 19, def: 4, crit: 0.06, range: 16.5, speed: 6.5, attackTime: 0.8 },
    per: { hp: 24, mp: 15, atk: 4.2, def: 1.0 },
    regen: { hp: 0.016, mp: 0.065 },
    basicName: 'Pocisk arkany',
    basicFx: 'bolt',
  },
  archer: {
    id: 'archer',
    name: 'Łucznik',
    role: 'Cień dystansu',
    tagline: 'Jeden oddech. Jeden strzał. Jeden trup.',
    desc: 'Zwinny myśliwy władający łukiem i trucizną. Zasypuje wrogów gradem strzał, zanim zdążą podejść o krok bliżej.',
    icon: 'bow-arrow',
    color: '#74c56a',
    color2: '#1d4928',
    accent: '#b6f09b',
    armor: 0x4b7045,
    armorTrim: 0xb9945a,
    cloth: 0x39553a,
    cape: 0x2f5c34,
    glow: 0x9be36c,
    weaponType: 'bow',
    starterWeapon: 'starter_archer',
    base: { hp: 152, mp: 78, atk: 17, def: 5, crit: 0.12, range: 17.5, speed: 7.4, attackTime: 0.64 },
    per: { hp: 28, mp: 10, atk: 3.9, def: 1.2 },
    regen: { hp: 0.019, mp: 0.05 },
    basicName: 'Strzał z łuku',
    basicFx: 'arrow',
  },
  shaman: {
    id: 'shaman',
    name: 'Szaman',
    role: 'Głos przodków',
    tagline: 'Duchy mówią. Ja tylko słucham.',
    desc: 'Tajemniczy pośrednik między światem żywych i umarłych. Lecząc sojuszników, razi wrogów gromem i stawia totemy zagłady.',
    icon: 'flame',
    color: '#45c9b3',
    color2: '#155a5c',
    accent: '#9ff5e4',
    armor: 0x2f6f6d,
    armorTrim: 0xd1b063,
    cloth: 0x20514f,
    cape: 0x1d6462,
    glow: 0x6cf7de,
    weaponType: 'totem',
    starterWeapon: 'starter_shaman',
    base: { hp: 168, mp: 98, atk: 16, def: 5, crit: 0.07, range: 14.5, speed: 6.8, attackTime: 0.82 },
    per: { hp: 31, mp: 13, atk: 3.7, def: 1.35 },
    regen: { hp: 0.022, mp: 0.055 },
    basicName: 'Iskra przodków',
    basicFx: 'spirit',
  },
};

// ---------------------------------------------------------------------------
// UMIEJĘTNOŚCI
// ---------------------------------------------------------------------------

export const SKILLS = {
  warrior: [
    {
      id: 'cleave', name: 'Potężne Cięcie', unlock: 1, mp: 8, cd: 2.8, mult: 1.75, fx: 'slash',
      icon: 'sword', color: '#ffad5c', range: 4.2, target: 'enemy',
      desc: 'Potężne uderzenie bronią. Zadaje 175% obrażeń i oszałamia na krótką chwilę.',
      short: '175% obrażeń',
    },
    {
      id: 'whirl', name: 'Wir Ostrzy', unlock: 3, mp: 16, cd: 8, mult: 1.25, fx: 'aoe_self',
      icon: 'tornado', color: '#ff8c4c', radius: 4.8, target: 'self',
      desc: 'Błyskawiczny obrót z ostrzem. Rani wszystkich wrogów w promieniu 4,8 m za 125% obrażeń.',
      short: '125% · obszar 4,8 m',
    },
    {
      id: 'warcry', name: 'Okrzyk Wojenny', unlock: 6, mp: 22, cd: 20, mult: 1.3, fx: 'buff',
      icon: 'shield', color: '#ffd36e', target: 'self', duration: 9,
      desc: 'Budzi w tobie bojowy szał. Zwiększa obrażenia o 30% na 9 sekund.',
      short: '+30% obrażeń na 9 s',
    },
    {
      id: 'charge', name: 'Szarża Bohatera', unlock: 10, mp: 26, cd: 14, mult: 2.35, fx: 'dash',
      icon: 'chevrons-right', color: '#ff6b4a', range: 10, target: 'enemy',
      desc: 'Natychmiast dopadasz cel i uderzasz za 235% obrażeń.',
      short: '235% · doskok do celu',
    },
  ],
  mage: [
    {
      id: 'fireball', name: 'Kula Ognia', unlock: 1, mp: 9, cd: 1.35, mult: 1.75, fx: 'projectile',
      icon: 'flame', color: '#ff8a3c', range: 19, target: 'enemy', projectile: 'fire', speed: 26,
      desc: 'Wystrzeliwuje kulę płomieni, która exploduje u celu, zadając 175% obrażeń.',
      short: '175% obrażeń · dystans',
    },
    {
      id: 'icelance', name: 'Lodowa Lanca', unlock: 3, mp: 18, cd: 5, mult: 2.2, fx: 'projectile',
      icon: 'snowflake', color: '#8ad8ff', range: 20, target: 'enemy', projectile: 'ice', speed: 30, slow: 0.5, slowDur: 3,
      desc: 'Lodowa włócznia zadaje 220% obrażeń i zwalnia cel o 50% na 3 sekundy.',
      short: '220% · zwolnienie 50%',
    },
    {
      id: 'chain', name: 'Łańcuch Piorunów', unlock: 6, mp: 27, cd: 8, mult: 1.55, fx: 'chain',
      icon: 'zap', color: '#ffe46b', range: 18, target: 'enemy', jumps: 4, jumpRange: 8,
      desc: 'Piorun przeskakuje między maksymalnie 4 wrogami, rażąc każdego za 155% obrażeń.',
      short: '155% · do 4 celów',
    },
    {
      id: 'meteor', name: 'Meteor', unlock: 10, mp: 46, cd: 16, mult: 3.4, fx: 'meteor',
      icon: 'orbit', color: '#ff6b3d', range: 21, target: 'enemy', radius: 6.2, delay: 0.7,
      desc: 'Po krótkiej chwili spada gorejąca skała, zadając 340% obrażeń wszystkim w promieniu 6,2 m.',
      short: '340% · obszar 6,2 m',
    },
  ],
  archer: [
    {
      id: 'precise', name: 'Precyzyjny Strzał', unlock: 1, mp: 7, cd: 1.6, mult: 1.8, fx: 'arrow',
      icon: 'crosshair', color: '#b6f09b', range: 20, target: 'enemy', bonusCrit: 0.25,
      desc: 'Starannie wymierzony strzał za 180% obrażeń z dodatkowymi 25% szansy na krytyka.',
      short: '180% · +25% krytyka',
    },
    {
      id: 'volley', name: 'Salwa Strzał', unlock: 3, mp: 15, cd: 5.5, mult: 0.8, fx: 'multishot',
      icon: 'chevrons-right', color: '#e4c66a', range: 19, target: 'enemy', hits: 3, hitDelay: 0.14,
      desc: 'Trzy strzały wystrzelone jeden po drugim, każda za 80% obrażeń.',
      short: '3 × 80% obrażeń',
    },
    {
      id: 'poison', name: 'Trująca Strzała', unlock: 6, mp: 16, cd: 8, mult: 1.1, fx: 'poison',
      icon: 'skull', color: '#9be36c', range: 19, target: 'enemy', dotMult: 0.32, dotTicks: 5, dotInterval: 1.0,
      desc: 'Zatruty grot zadaje 110% obrażeń natychmiast i 5 dawek po 32% obrażeń w ciągu 5 sekund.',
      short: '110% + trucizna 5×32%',
    },
    {
      id: 'arrowrain', name: 'Deszcz Strzał', unlock: 10, mp: 34, cd: 13, mult: 2.05, fx: 'arrow_rain',
      icon: 'cloud-lightning', color: '#d7e487', range: 21, target: 'enemy', radius: 6, delay: 0.55,
      desc: 'Zasypuje obszar o promieniu 6 m gradem strzał, zadając 205% obrażeń każdemu wrogowi.',
      short: '205% · obszar 6 m',
    },
  ],
  shaman: [
    {
      id: 'spark', name: 'Iskra Ducha', unlock: 1, mp: 8, cd: 1.5, mult: 1.7, fx: 'projectile',
      icon: 'sparkles', color: '#6cf7de', range: 17, target: 'enemy', projectile: 'spirit', speed: 24,
      desc: 'Duchowa iskra razi cel za 170% obrażeń.',
      short: '170% obrażeń · dystans',
    },
    {
      id: 'bless', name: 'Błogosławieństwo', unlock: 3, mp: 22, cd: 13, fx: 'heal',
      icon: 'heart-pulse', color: '#8cf5a2', target: 'self', healPct: 0.38,
      desc: 'Przywraca 38% maksymalnego zdrowia i usuwa truciznę.',
      short: 'Leczy 38% zdrowia',
    },
    {
      id: 'thunder', name: 'Grom Przodków', unlock: 6, mp: 22, cd: 6.5, mult: 2.3, fx: 'stun_bolt',
      icon: 'cloud-lightning', color: '#ffe46b', range: 17, target: 'enemy', stunDur: 1.8,
      desc: 'Uderza piorunem z jasnego nieba za 230% obrażeń i ogłusza cel na 1,8 sekundy.',
      short: '230% · ogłuszenie 1,8 s',
    },
    {
      id: 'totem', name: 'Totem Zagłady', unlock: 10, mp: 36, cd: 17, mult: 2.5, fx: 'totem',
      icon: 'flame-kindling', color: '#ffb14e', target: 'self', radius: 5.8, healPct: 0.12,
      desc: 'Stawia płonący totem, który rani wrogów w promieniu 5,8 m za 250% obrażeń i leczy cię o 12% zdrowia.',
      short: '250% · obszar 5,8 m · +12% HP',
    },
  ],
};

// ---------------------------------------------------------------------------
// PRZEDMIOTY
// ---------------------------------------------------------------------------

const weapon = (id, name, cls, lvl, rarity, stats, price, desc, icon) => ({
  id, name, slot: 'weapon', cls, lvl, rarity, stats, price, sell: Math.round(price * 0.25), desc, icon: icon || 'sword', stack: false,
});

export const ITEMS = {
  // — mikstury —
  hp_small: { name: 'Mikstura zdrowia', type: 'consumable', rarity: 'common', icon: 'flask-conical', color: '#e35555', desc: 'Przywraca 70 pkt. zdrowia.', heal: 70, price: 25, sell: 8, stack: true },
  hp_large: { name: 'Wielka mikstura zdrowia', type: 'consumable', rarity: 'uncommon', icon: 'flask-round', color: '#ff5a5a', desc: 'Przywraca 200 pkt. zdrowia.', heal: 200, price: 70, sell: 22, stack: true },
  mp_small: { name: 'Mikstura many', type: 'consumable', rarity: 'common', icon: 'flask-conical', color: '#4c8dff', desc: 'Przywraca 50 pkt. many.', mana: 50, price: 28, sell: 9, stack: true },
  mp_large: { name: 'Wielka mikstura many', type: 'consumable', rarity: 'uncommon', icon: 'flask-round', color: '#6c7dff', desc: 'Przywraca 130 pkt. many.', mana: 130, price: 65, sell: 20, stack: true },
  elixir: { name: 'Eliksir Aetherii', type: 'consumable', rarity: 'epic', icon: 'flask-round', color: '#e6b95c', desc: 'Przywraca pełnię zdrowia i many.', healPct: 1, manaPct: 1, price: 180, sell: 60, stack: true },

  // — materiały —
  herb: { name: 'Zioło księżycowe', type: 'material', rarity: 'uncommon', icon: 'leaf', color: '#8fe07f', desc: 'Świeci bladym blaskiem w cieniu lasu. Mistrz Aldric z pewnością wie, do czego służy.', price: 20, sell: 10, stack: true },
  wolf_pelt: { name: 'Wilcza skóra', type: 'material', rarity: 'common', icon: 'layers', color: '#b49c7c', desc: 'Gęste futro z wilka. Kupiec Borak dobrze płaci za takie trofea.', price: 16, sell: 8, stack: true },
  wolf_fang: { name: 'Kieł wilka', type: 'material', rarity: 'common', icon: 'bone', color: '#ded4bd', desc: 'Ostry kieł drapieżnika. Amulet z takich kłów chroni podobno od złych snów.', price: 12, sell: 6, stack: true },
  boar_tusk: { name: 'Kieł dzika', type: 'material', rarity: 'common', icon: 'bone', color: '#e7d4a8', desc: 'Solidny kieł dzika. Twardy jak żelazo.', price: 18, sell: 9, stack: true },
  goblin_ear: { name: 'Ucho goblina', type: 'material', rarity: 'common', icon: 'ear', color: '#8ebf63', desc: 'Dowód odwagi dla każdego łowcy nagród.', price: 22, sell: 11, stack: true },
  bone: { name: 'Kość szkieletu', type: 'material', rarity: 'common', icon: 'bone', color: '#e7e2cf', desc: 'Zimna, wysuszona kość. Niektórzy alchemicy płacą za nie bajońskie sumy.', price: 14, sell: 7, stack: true },
  metin_shard: { name: 'Odłamek Metinu', type: 'material', rarity: 'rare', icon: 'gem', color: '#b09cff', desc: 'Drżący kryształ nasycony mroczną energią. Kowal Grunwald używa go do ulepszania broni.', price: 80, sell: 36, stack: true },
  shadow_essence: { name: 'Esencja cienia', type: 'material', rarity: 'rare', icon: 'droplet', color: '#9c7bff', desc: 'Gęsta kropla cienia, wciąż pulsująca złowrogim blaskiem.', price: 95, sell: 42, stack: true },
  dragon_scale: { name: 'Łuska Vorthraxa', type: 'material', rarity: 'epic', icon: 'shield', color: '#ff8559', desc: 'Czarna łuska przesiąknięta żarem. Dowód, że smok Cienia został pokonany.', price: 260, sell: 110, stack: true },
  spider_venom: { name: 'Jad pająka', type: 'material', rarity: 'uncommon', icon: 'droplet', color: '#9be36c', desc: 'Gęsta, zielonkawa wydzielina jadowitych pająków. Alchemicy płacą za nią sowicie.', price: 26, sell: 13, stack: true },
  toad_gland: { name: 'Gruczoł ropuchy', type: 'material', rarity: 'uncommon', icon: 'droplet', color: '#b6d86a', desc: 'Śliski gruczoł bagiennej ropuchy. Podstawowy składnik lekarstwa na bagną gorączkę.', price: 30, sell: 15, stack: true },
  wisp_dust: { name: 'Proch ognika', type: 'material', rarity: 'uncommon', icon: 'sparkles', color: '#a8ffb0', desc: 'Ledwie wyczuwalny pył, który zostaje po zgaszeniu błędnego ognika.', price: 32, sell: 16, stack: true },
  bandit_seal: { name: 'Pieczęć zbója', type: 'material', rarity: 'common', icon: 'gavel', color: '#c9a06a', desc: 'Mosiężna pieczęć noszona przez wzgórzowych zbójów. Dowód dla łowców nagród.', price: 24, sell: 12, stack: true },
  iron_ore: { name: 'Bryła żelaza', type: 'material', rarity: 'uncommon', icon: 'pickaxe', color: '#a9b2bd', desc: 'Ciężka bryła rudy żelaza. Harlan potrafi zamienić ją w stal najwyższej próby.', price: 40, sell: 20, stack: true },
  ember_core: { name: 'Żarzące serce', type: 'material', rarity: 'rare', icon: 'flame', color: '#ff9a4e', desc: 'Płonący rdzeń z piersi ognistego stworzenia. Wciąż parzy przez rękawicę.', price: 85, sell: 40, stack: true },
  ancient_relic: { name: 'Runowy relikt Valdoru', type: 'material', rarity: 'rare', icon: 'gem', color: '#c7a8ff', desc: 'Kawałek kamienia z wyrytą pieczęcią dawnego Valdoru. Wciąż tli się w nim stara magia.', price: 70, sell: 34, stack: true },

  // — ryby —
  fish_boot: { name: 'Stary but', type: 'fish', rarity: 'junk', icon: 'footprints', color: '#9b8f7d', desc: 'Ktoś kiedyś zgubił go w Jeziorze Mgieł. Wciąż lekko śmierdzi wędkarstwem.', price: 3, sell: 3, xp: 6, stack: true, minW: 0.3, maxW: 0.7 },
  fish_okon: { name: 'Okoń', type: 'fish', rarity: 'common', icon: 'fish', color: '#79b6c9', desc: 'Poskramiacz wód jeziora. Smakuje najlepiej wędzony.', price: 48, sell: 48, xp: 16, stack: true, minW: 0.3, maxW: 1.2 },
  fish_szczupak: { name: 'Szczupak', type: 'fish', rarity: 'uncommon', icon: 'fish', color: '#8fcf7c', desc: 'Drapieżnik o zielonych bokach. Wymaga cierpliwości i mocnego kołowrotka.', price: 130, sell: 130, xp: 28, stack: true, minW: 1.2, maxW: 4.8 },
  fish_rak: { name: 'Rak błotny', type: 'fish', rarity: 'uncommon', icon: 'fish', color: '#d19163', desc: 'Wielki rak z Bagna Milczenia. Podobno smakuje lepiej, niż wygląda.', price: 190, sell: 190, xp: 36, stack: true, minW: 0.2, maxW: 0.9 },
  fish_sum: { name: 'Sum', type: 'fish', rarity: 'rare', icon: 'fish', color: '#9a8cff', desc: 'Wąsaty władca głębin. Miejscowi mówią, że pamięta czasy przed Metinami.', price: 320, sell: 320, xp: 48, stack: true, minW: 3.0, maxW: 12.0 },
  fish_wegorz: { name: 'Węgorz głębinowy', type: 'fish', rarity: 'rare', icon: 'fish', color: '#7c9cff', desc: 'Wijący się jak cień węgorz z najciemniejszych odmętów. Prawdziwa nagroda dla wytrawnego wędkarza.', price: 480, sell: 480, xp: 64, stack: true, minW: 1.5, maxW: 5.5 },
  fish_karp: { name: 'Złoty Karp', type: 'fish', rarity: 'epic', icon: 'fish', color: '#ffd15c', desc: 'Legenda Jeziora Mgieł. Podobno spełnia jedno życzenie — jeśli wypuścisz go z powrotem. Nikt jednak nie próbował.', price: 980, sell: 980, xp: 85, stack: true, minW: 2.5, maxW: 9.0 },

  // — broń startowa —
  starter_warrior: weapon('starter_warrior', 'Zardzewiały Miecz', 'warrior', 1, 'common', { atk: 4 }, 0, 'Pamiątka po ojcu. Wciąż trzyma się kupy — na razie.', 'sword'),
  starter_mage: weapon('starter_mage', 'Uczniowski Kostur', 'mage', 1, 'common', { atk: 4 }, 0, 'Drewniany kostur z resztką iskry w czubku.', 'wand-sparkles'),
  starter_archer: weapon('starter_archer', 'Myśliwski Łuk', 'archer', 1, 'common', { atk: 4 }, 0, 'Prosty łuk z elastycznego jesionu.', 'bow-arrow'),
  starter_shaman: weapon('starter_shaman', 'Kostur Przodków', 'shaman', 1, 'common', { atk: 4 }, 0, 'Kościany kostur, w którym drzemią tysiącletnie duchy.', 'flame'),

  // — broń żelazna (lvl 3) —
  iron_warrior: weapon('iron_warrior', 'Żelazny Miecz', 'warrior', 3, 'uncommon', { atk: 8 }, 320, 'Solidne żelaztwo z kuźni Grunwalda. Pewny w dłoni.', 'sword'),
  iron_mage: weapon('iron_mage', 'Żelazny Kostur', 'mage', 3, 'uncommon', { atk: 8 }, 320, 'Okuty żelazem kostur wzmacnia przepływ many.', 'wand-sparkles'),
  iron_archer: weapon('iron_archer', 'Żelazny Łuk', 'archer', 3, 'uncommon', { atk: 8 }, 320, 'Wzmocniony stalowymi okuciami, mocniej napina cięciwę.', 'bow-arrow'),
  iron_shaman: weapon('iron_shaman', 'Żelazny Kostur', 'shaman', 3, 'uncommon', { atk: 8 }, 320, 'Duchy przodków chętniej odpowiadają na wołanie z żelaza.', 'flame'),

  // — broń stalowa (lvl 7) —
  steel_warrior: weapon('steel_warrior', 'Stalowe Ostrze', 'warrior', 7, 'rare', { atk: 16, crit: 0.02 }, 850, 'Klinga z hartowanej stali, lżejsza niż wygląda.', 'sword'),
  steel_mage: weapon('steel_mage', 'Stalowy Kostur', 'mage', 7, 'rare', { atk: 16, crit: 0.02 }, 850, 'Kryształ w czubku wzmacnia zaklęcia i skupia moc.', 'wand-sparkles'),
  steel_archer: weapon('steel_archer', 'Stalowy Łuk', 'archer', 7, 'rare', { atk: 16, crit: 0.02 }, 850, 'Precyzyjne dzieło. Strzały same znajdują słabe punkty.', 'bow-arrow'),
  steel_shaman: weapon('steel_shaman', 'Stalowy Kostur', 'shaman', 7, 'rare', { atk: 16, crit: 0.02 }, 850, 'Żelazo i kość w doskonałej równowadze.', 'flame'),

  // — broń smocza (lvl 12) —
  dragon_warrior: weapon('dragon_warrior', 'Smoczy Kieł', 'warrior', 12, 'epic', { atk: 28, crit: 0.05 }, 2600, 'Wykuta z łuski Vorthraxa. Wciąż ciepła, wciąż głodna walki.', 'sword'),
  dragon_mage: weapon('dragon_mage', 'Smocze Serce', 'mage', 12, 'epic', { atk: 28, crit: 0.05 }, 2600, 'Kryształ z żarem w środku. Szept Metinów milknie przy jego blasku.', 'wand-sparkles'),
  dragon_archer: weapon('dragon_archer', 'Smoczy Podmuch', 'archer', 12, 'epic', { atk: 28, crit: 0.05 }, 2600, 'Łuk z czarnej łuski. Strzały pozostawiają smugę żaru.', 'bow-arrow'),
  dragon_shaman: weapon('dragon_shaman', 'Głos Vorthraxa', 'shaman', 12, 'epic', { atk: 28, crit: 0.05 }, 2600, 'Kostur, w którym echo smoczego ryku budzi zapomniane duchy.', 'flame'),

  // — zbroje —
  armor_leather: { name: 'Skórzana Zbroja', type: 'armor', slot: 'armor', rarity: 'uncommon', icon: 'shirt', color: '#b98a54', lvl: 2, stats: { def: 4, hp: 25 }, price: 260, sell: 65, stack: false, desc: 'Utwardzana skóra zapewnia swobodę ruchów i podstawową ochronę.' },
  armor_guard: { name: 'Zbroja Strażnika', type: 'armor', slot: 'armor', rarity: 'rare', icon: 'shield', color: '#92a5b8', lvl: 6, stats: { def: 10, hp: 70 }, price: 650, sell: 165, stack: false, desc: 'Płyty nabijane na skórę. Noszona przez strażników Valdoru.' },
  armor_scale: { name: 'Smocza Łuska', type: 'armor', slot: 'armor', rarity: 'epic', icon: 'shield-check', color: '#ff9b62', lvl: 10, stats: { def: 18, hp: 160, crit: 0.02 }, price: 1500, sell: 380, stack: false, desc: 'Zbroja z łusek pokonanych smoków. Prawie nie do przebicia.' },

  // — amulety —
  trinket_wolf: { name: 'Kieł Wilczego Boga', type: 'trinket', slot: 'trinket', rarity: 'rare', icon: 'gem', color: '#c0a7ff', lvl: 4, stats: { atk: 3, crit: 0.03 }, price: 420, sell: 100, stack: false, desc: 'Amulet z kłem i odłamkiem Metinu. Wzmacnia cios i czujność.' },
  trinket_angler: { name: 'Wisiorek Głębin', type: 'trinket', slot: 'trinket', rarity: 'rare', icon: 'gem', color: '#7bd7ff', lvl: 3, stats: { hp: 50, mp: 25 }, price: 500, sell: 125, stack: false, desc: 'Perła z Jeziora Mgieł oprawiona w srebro. Doda ci tchu i wytrzymałości.' },
  trinket_hills: { name: 'Amulet Łowczyni', type: 'trinket', slot: 'trinket', rarity: 'rare', icon: 'gem', color: '#e6c44f', lvl: 6, stats: { atk: 5, crit: 0.04 }, price: 760, sell: 190, stack: false, desc: 'Sokoli szpon na rzemieniu ze Słonecznych Wzgórz. Wyostrza zmysły i pewność ręki.' },
  trinket_bog: { name: 'Bursztyn z Bagien', type: 'trinket', slot: 'trinket', rarity: 'rare', icon: 'gem', color: '#8fe3a8', lvl: 7, stats: { hp: 80, mp: 35, def: 2 }, price: 700, sell: 175, stack: false, desc: 'Zielonkawy bursztyn z Bagna Milczenia. Według Mireny chroni przed gorączką i złą mgłą.' },
  trinket_titan: { name: 'Klejnot Górskiego Tytana', type: 'trinket', slot: 'trinket', rarity: 'epic', icon: 'gem', color: '#d8b27a', lvl: 11, stats: { atk: 8, def: 5, hp: 90 }, price: 1800, sell: 450, stack: false, desc: 'Oprawiony w stal kamień z żyły pod Urwiskami Garra. Dawni górnicy wierzyli, że nie pozwala upaść.' },
  trinket_ember: { name: 'Serce Popiołów', type: 'trinket', slot: 'trinket', rarity: 'epic', icon: 'gem', color: '#ff8a4c', lvl: 13, stats: { atk: 11, crit: 0.05, mp: 40 }, price: 2400, sell: 600, stack: false, desc: 'Wiecznie ciepły kryształ z popiołów Ignara. Twój gniew płonie przy nim jaśniej.' },
};

export const RARITY_LABEL = {
  junk: 'Rupieć', common: 'Zwykły', uncommon: 'Niezwykły', rare: 'Rzadki', epic: 'Epicki', legendary: 'Legendarny',
};

export const RARITY_COLOR = {
  junk: '#8d8a86', common: '#d8d4cb', uncommon: '#7ed36c', rare: '#6aa9ff', epic: '#c68cff', legendary: '#ffb347',
};

export function classWeapon(base, cls, tier) {
  if (base === 'iron') return `iron_${cls}`;
  if (base === 'steel') return `steel_${cls}`;
  if (base === 'dragon') return `dragon_${cls}`;
  return base;
}

export function getShopStock(cls, level) {
  return [
    { id: 'hp_small', price: 25 },
    { id: 'mp_small', price: 28 },
    { id: 'hp_large', price: 70, minLevel: 4 },
    { id: 'mp_large', price: 65, minLevel: 4 },
    { id: `iron_${cls}`, price: 320, minLevel: 3 },
    { id: `steel_${cls}`, price: 850, minLevel: 7 },
    { id: 'armor_leather', price: 260, minLevel: 2 },
    { id: 'armor_guard', price: 650, minLevel: 6 },
    { id: 'armor_scale', price: 1500, minLevel: 10 },
    { id: 'trinket_wolf', price: 420, minLevel: 4 },
    { id: 'trinket_angler', price: 500, minLevel: 3 },
    { id: 'trinket_hills', price: 760, minLevel: 6 },
    { id: 'trinket_bog', price: 700, minLevel: 7 },
    { id: 'elixir', price: 180, minLevel: 5 },
  ].filter((s) => !s.minLevel || level >= s.minLevel - 1);
}

export function shopSellPrice(item) {
  const def = ITEMS[item.id];
  if (!def) return 0;
  if (def.type === 'fish') return def.sell;
  const plusBonus = item.plus ? 1 + item.plus * 0.18 : 1;
  return Math.max(1, Math.round((def.sell || 1) * plusBonus));
}

export function itemAtkBonus(item) {
  if (!item) return 0;
  return (item.plus || 0) * 2.2;
}

export function itemSellPriceLabel(item) {
  return shopSellPrice(item);
}

// ---------------------------------------------------------------------------
// ZADANIA
// ---------------------------------------------------------------------------

export const TITLES = {
  nowicjusz: 'Nowicjusz Aetherii',
  pogromca_wilkow: 'Pogromca Wilków',
  lowca_metinow: 'Łowca Metinów',
  pogromca_cienia: 'Pogromca Cienia',
  mistrz_wedki: 'Mistrz Wędki',
  kowalski_mistrz: 'Mistrz Kowalskiego Młota',
  lowca_dzikow: 'Łowca Dzików',
  straznik_wzgorz: 'Stróż Słonecznych Wzgórz',
  lowca_pajakow: 'Pogromca Jadowitych Pająków',
  zielarz_bagien: 'Zielarz Bagien',
  lowca_ognikow: 'Łowca Błędnych Ogników',
  gornik_urwisk: 'Górnik Urwisk Garra',
  pogromca_ignara: 'Pogromca Ignara',
  wladca: 'Władca Aetherii',
};

export const QUESTS = {
  q_wolves: {
    id: 'q_wolves', title: 'Wilczy problem', giver: 'aldric', level: 1, requires: [], auto: true, category: 'main',
    summary: 'Wilki podchodzą coraz śmielej pod Wilczą Polanę. Mistrz Aldric prosi o przerzedzenie watahy.',
    storyStart: 'Wilki z Szeptego Lasu zbliżają się do wioski. Upoluj pięć głodnych wilków, zanim zaatakują zagrody. Krążą na zachód od polany.',
    storyProgress: 'Wilki wciąż wyją wśród drzew. Pięć skór powinno uspokoić watahę.',
    storyDone: 'Słyszę, że wataha się wycofała. Dobra robota, młody łowco. Wilcza Polana może spać spokojniej.',
    objectives: [{ type: 'kill', target: 'wolf', count: 5, label: 'Pokonaj głodne wilki' }],
    rewards: { xp: 180, gold: 80, items: [{ id: 'hp_small', qty: 2 }], title: 'pogromca_wilkow' },
    hint: 'Wilki krążą na zachód od wioski, przy skraju Szeptego Lasu.',
  },
  q_herbs: {
    id: 'q_herbs', title: 'Zioła dla Mistrza', giver: 'aldric', level: 1, requires: ['q_wolves'], category: 'main',
    summary: 'Mistrz Aldric potrzebuje czterech ziół księżycowych na mikstury dla rannych strażników.',
    storyStart: 'W lesie rosną zioła księżycowe — jedyne, które potrafią ukoić gorączkę po ugryzieniu wilkołaka. Przynieś mi cztery sztuki. Będą lśnić srebrzystym blaskiem.',
    storyProgress: 'Zioła rosną przy pniach drzew i na polanach. Pochyl się nad nimi i zbierz je — cztery powinny wystarczyć.',
    storyDone: 'Doskonale! Te zioła uratują niejednego strażnika. Przyjmij tę skórzaną zbroję — należy ci się coś trwalszego niż płótno.',
    objectives: [{ type: 'collect', item: 'herb', count: 4, label: 'Zbierz zioła księżycowe' }],
    rewards: { xp: 260, gold: 120, items: [{ id: 'armor_leather', qty: 1 }] },
    hint: 'Zbieraj świecące zioła w Szeptym Lesie (klawisz F).',
  },
  q_goblins: {
    id: 'q_goblins', title: 'Szept z Urwisk', giver: 'aldric', level: 3, requires: ['q_herbs'], category: 'main',
    summary: 'Goblińscy zwiadowcy kręcą się przy północnym trakcie. Aldric chce, byś ich przegonił.',
    storyStart: 'Gobliny z północnych urwisk zapuszczają się coraz dalej. Ich zwiadowcy czają się na trakcie wiodącym ku Ruinom Valdoru. Rozpraw się z pięcioma z nich.',
    storyProgress: 'Gobliny są tchórzliwe, ale w grupie niebezpieczne. Trzymaj się traktu na północ od wioski.',
    storyDone: 'Znowu możemy odetchnąć. Weź to żelazne ostrze — kupcy przywieźli je z południa, a ja sądzę, że zasłużyłeś na coś porządnego.',
    objectives: [{ type: 'kill', target: 'goblin', count: 5, label: 'Pokonaj goblińskich zwiadowców' }],
    rewards: { xp: 360, gold: 180, items: [{ id: 'iron', classWeapon: true, qty: 1 }, { id: 'metin_shard', qty: 1 }] },
    hint: 'Goblinów szukaj na północ od wioski, przy trakcie ku ruinom.',
  },
  q_metin: {
    id: 'q_metin', title: 'Skażenie Metinów', giver: 'aldric', level: 5, requires: ['q_goblins'], category: 'main',
    summary: 'W Ruinach Valdoru wyrosły kamienie Metin. Aldric chce, byś zniszczył dwa z nich, zanim ich szept dotrze do wioski.',
    storyStart: 'W Ruinach Valdoru ziemia rodzi Metiny — kamienie przesiąknięte mroczną energią. Zniszcz dwa z nich, zanim ich szept zbudzi umarłych. Uważaj na szkielety.',
    storyProgress: 'Metiny pulsują fioletowym światłem. Uderz w nie z całej siły — pękną, gdy zgromadzisz dość determinacji.',
    storyDone: 'Czuję, że szept przycichł. Weź ten amulet z kłem Wilczego Boga i odłamki — przydadzą się w kuźni Grunwalda.',
    objectives: [{ type: 'kill', target: 'metin', count: 2, label: 'Zniszcz kamienie Metin' }],
    rewards: { xp: 620, gold: 300, items: [{ id: 'trinket_wolf', qty: 1 }, { id: 'metin_shard', qty: 2 }], title: 'lowca_metinow' },
    hint: 'Ruiny Valdoru leżą na północny wschód od wioski.',
  },
  q_boss: {
    id: 'q_boss', title: 'Cień nad Cytadelą', giver: 'aldric', level: 9, requires: ['q_metin'], category: 'main',
    summary: 'Vorthrax, Cień Aetherii, powstał w sercu Cytadeli Cienia. To on jest źródłem całego zła.',
    storyStart: 'Nadszedł czas próby. Vorthrax — smok Cienia — zbudził się w Cytadeli na dalekiej północy. Tylko jego śmierć powstrzyma Metiny. Idź tam i pokonaj go.',
    storyProgress: 'Cytadela Cienia leży daleko na północy. Vorthrax jest potężny — zabierz ze sobą mikstury i nie daj się otoczyć jego sługom.',
    storyDone: 'Dokonało się! Cień nad Aetherią rzednie. Jesteś legendą, bohaterze. Niech twoje imię niosą wiatry — przyjmij Smoczy Kieł, broń wykutą z łuski bestii.',
    objectives: [{ type: 'kill', target: 'boss', count: 1, label: 'Pokonaj Vorthraxa, Cień Aetherii' }],
    rewards: { xp: 1800, gold: 900, items: [{ id: 'dragon', classWeapon: true, qty: 1 }, { id: 'hp_large', qty: 3 }], title: 'pogromca_cienia' },
    hint: 'Cytadela Cienia góruje nad horyzontem na północ od wioski.',
  },
  q_fish1: {
    id: 'q_fish1', title: 'Rybacka dola', giver: 'bartosz', level: 1, requires: [], category: 'side',
    summary: 'Rybak Bartosz chce sprawdzić, czy potrafisz utrzymać wędkę. Złów trzy ryby w Jeziorze Mgieł.',
    storyStart: 'Jezioro Mgieł nie oddaje swoich skarbów byle komu. Zarzuć wędkę z pomostu i złów trzy ryby. Pokaż, że masz cierpliwość wędkarza.',
    storyProgress: 'Spokojnie... ryba musi najpierw skosztować przynęty. Gdy poczujesz szarpnięcie, zaciągnij i ciągnij do brzegu.',
    storyDone: 'Nieźle jak na pierwszego dnia! Weź te mikstury i wracaj tu, gdy nabierzesz wprawy — mam dla ciebie wyzwanie godne mistrza.',
    objectives: [{ type: 'fish_any', count: 3, label: 'Złap ryby w Jeziorze Mgieł' }],
    rewards: { xp: 240, gold: 140, items: [{ id: 'mp_small', qty: 2 }] },
    hint: 'Podejdź do błyszczącego łowiska na jeziorze i naciśnij F.',
  },
  q_fish2: {
    id: 'q_fish2', title: 'Legenda Jeziora', giver: 'bartosz', level: 4, requires: ['q_fish1'], category: 'side',
    summary: 'Bartosz opowiada o Sumie Widmie i Złotym Karpie. Złów legendarną rybę Jeziora Mgieł.',
    storyStart: 'Mówią, że w głębinach pływa Złoty Karp, a obok niego wąsaty Sum tak wielki, że pamięta czasy przed Metinami. Złap jednego z nich — a zostaniesz legendą tego jeziora.',
    storyProgress: 'Im wyższy poziom wędkarstwa, tym większa szansa na rzadką zdobycz. Łów wytrwale — jezioro w końcu się ugnie.',
    storyDone: 'Na broń przodków! Prawdziwa legenda z ciebie! Ten wisiorek z perłą należy do ciebie. Niech nikt nie waży się mówić, że w Jeziorze Mgieł nie ma mistrzów.',
    objectives: [{ type: 'fish_rare', count: 1, label: 'Złap Suma lub Złotego Karpia' }],
    rewards: { xp: 600, gold: 380, items: [{ id: 'trinket_angler', qty: 1 }], title: 'mistrz_wedki' },
    hint: 'Rzadkie ryby trafiają się częściej przy wyższym poziomie wędkarstwa.',
  },
  q_smith: {
    id: 'q_smith', title: 'Kowalskie rzemiosło', giver: 'grunwald', level: 2, requires: [], category: 'side',
    summary: 'Kowal Grunwald nauczy cię ulepszać broń. Wykuj pierwszy poziom ulepszenia w kuźni.',
    storyStart: 'Broń bez ulepszenia to jak młot bez trzonka. Przynieś mi swój oręż i odłamek Metinu, a pokażę ci, jak wzmocnić stal. Jedno udane kucie na dobry początek.',
    storyProgress: 'Rozmawiaj ze mną i wybierz „Kuźnia”. Ulepszenie zwiększa atak broni — kosztuje złoto i odłamki Metinu.',
    storyDone: 'Widzisz? Słychać, jak stal śpiewa! Weź te odłamki i wracaj, gdy zbierzesz ich więcej. Szczęśliwe kucie!',
    objectives: [{ type: 'upgrade', count: 1, label: 'Ulepsz broń w kuźni' }],
    rewards: { xp: 250, gold: 160, items: [{ id: 'metin_shard', qty: 2 }], title: 'kowalski_mistrz' },
    hint: 'Kowal Grunwald pracuje przy kuźni po zachodniej stronie placu.',
  },
  q_boars: {
    id: 'q_boars', title: 'Kły i racice', giver: 'marek', level: 2, requires: [], category: 'side',
    summary: 'Strażnik Marek ma dość dzików wyrywających płoty przy trakcie. Poprosił cię o oczyszczenie leśnych ostępów.',
    storyStart: 'Dzicze Kły wchodzą nocą do zagród i ryją wszystko, co zasadzimy. Upoluj sześć z nich w Szeptym Lesie, zanim mieszkańcy zostaną bez zapasów na zimę.',
    storyProgress: 'Dziki trzymają się gęstwiny na zachód od wioski. Są twarde, ale powolne — nie daj się przyprzeć do drzewa.',
    storyDone: 'Ha! Teraz przynajmniej płoty wytrzymają do wiosny. Weź te mikstury i medal — od dziś jesteś naszym łowcą dzików.',
    objectives: [{ type: 'kill', target: 'boar', count: 6, label: 'Pokonaj Dzicze Kły' }],
    rewards: { xp: 320, gold: 150, items: [{ id: 'hp_small', qty: 3 }], title: 'lowca_dzikow' },
    hint: 'Dzicze Kły krążą w głębi Szeptego Lasu, na zachodzie.',
  },
  q_hills1: {
    id: 'q_hills1', title: 'Zbóje ze Wzgórz', giver: 'wanda', level: 5, requires: [], category: 'side',
    summary: 'Wzgórzowi zbóje plądrują karawany na trakcie do Słonecznych Wzgórz. Łowczyni Wanda chce, byś przeciął ten proceder.',
    storyStart: 'Od tygodnia karawany z południa nie docierają do wioski. Zbóje rozbili obóz na Słonecznych Wzgórzach i ściągają myto od każdego wędrowca. Rozpraw się z sześcioma z nich, a kupcy odetchną.',
    storyProgress: 'Zbóje nie walczą honorowo — jeden zasłania drugiego. Trzymaj się z dala od ich obozowiska, dopóki nie odzyskasz sił.',
    storyDone: 'Dobra robota. Zbóje już nie będą się przechwalać przy ognisku. Weź ten mieszek złota — kupcy zrzucili się na nagrodę.',
    objectives: [{ type: 'kill', target: 'bandit', count: 6, label: 'Pokonaj wzgórzowych zbójów' }],
    rewards: { xp: 540, gold: 280, items: [{ id: 'hp_large', qty: 2 }], title: 'straznik_wzgorz' },
    hint: 'Słoneczne Wzgórza leżą na północny wschód od wioski, za Jeziorem Mgieł.',
  },
  q_hills2: {
    id: 'q_hills2', title: 'Jad pod słońcem', giver: 'wanda', level: 6, requires: ['q_hills1'], category: 'side',
    summary: 'Na Słonecznych Wzgórzach zalęgły się jadowite pająki. Wanda potrzebuje kłów i jadu, by chronić pasterzy.',
    storyStart: 'Zbóje zniknęli, ale ich obozowiska zajęły jadowite pająki. Pasterze boją się wypasać owce. Zabij pięć pająków i przynieś mi trzy fiolki jadu — zrobię z nich maść na ukąszenia.',
    storyProgress: 'Pająki kryją się w wysokiej trawie i przy skałach. Szukaj ich w wysokich zaroślach na wschód od obozu.',
    storyDone: 'Świetnie! Ten amulet z sokolego szponu będzie cię strzegł lepiej niż jakikolwiek pasterz. Noś go z dumą.',
    objectives: [
      { type: 'kill', target: 'spider', count: 5, label: 'Pokonaj jadowite pająki' },
      { type: 'collect', item: 'spider_venom', count: 3, label: 'Zdobądź jad pająka' },
    ],
    rewards: { xp: 720, gold: 320, items: [{ id: 'trinket_hills', qty: 1 }], title: 'lowca_pajakow' },
    hint: 'Jad wypada z jadowitych pająków na Słonecznych Wzgórzach.',
  },
  q_bog1: {
    id: 'q_bog1', title: 'Bagno Milczenia', giver: 'mirena', level: 6, requires: [], category: 'side',
    summary: 'Bagienne ropuchy zatruwają wodę wokół chaty Mireny. Zielarka poprosiła o ich przetrzebienie.',
    storyStart: 'Odkąd woda w bagnie zgęstniała, ropuchy rozrosły się do rozmiarów psów i zatruwają każdą kroplę. Zabij sześć z nich, zanim ich jad dotrze do wioski.',
    storyProgress: 'Ropuchy są powolne, ale ich skóra parzy. Nie stój w miejscu, gdy plują jadem.',
    storyDone: 'Dziękuję ci. Woda znów zaczyna oddychać. Przyjmij tę miksturę — uwarzyłam ją z ziół, które rosną tylko na bagnie.',
    objectives: [{ type: 'kill', target: 'toad', count: 6, label: 'Pokonaj bagienne ropuchy' }],
    rewards: { xp: 660, gold: 300, items: [{ id: 'hp_large', qty: 2 }, { id: 'mp_large', qty: 2 }], title: 'zielarz_bagien' },
    hint: 'Bagno Milczenia leży na północny zachód od Szeptego Lasu.',
  },
  q_bog2: {
    id: 'q_bog2', title: 'Światła nad moczarami', giver: 'mirena', level: 7, requires: ['q_bog1'], category: 'side',
    summary: 'Błędne ogniki zwabiają wędrowców w głąb bagna. Mirena potrzebuje ich prochu do ochronnych amuletów.',
    storyStart: 'Błędne ogniki to nie dusze — to iskry starej magii, które gasną, gdy je rozproszysz. Zabij sześć ogników i przynieś mi cztery szczypty ich prochu. Będę mogła chronić podróżnych.',
    storyProgress: 'Ogniki pojawiają się wieczorem nad wodą. Zbierz proch, zanim zdąży się rozwiać.',
    storyDone: 'Ten bursztyn z bagien chronił moją rodzinę od pokoleń. Teraz należy do ciebie. Niech strzeże cię przed złą mgłą.',
    objectives: [
      { type: 'kill', target: 'wisp', count: 6, label: 'Rozprosz błędne ogniki' },
      { type: 'collect', item: 'wisp_dust', count: 4, label: 'Zdobądź proch ognika' },
    ],
    rewards: { xp: 820, gold: 380, items: [{ id: 'trinket_bog', qty: 1 }], title: 'lowca_ognikow' },
    hint: 'Proch ognika wypada z błędnych ogników unoszących się nad bagnem.',
  },
  q_crags1: {
    id: 'q_crags1', title: 'Żyły Urwisk Garra', giver: 'garrick', level: 9, requires: [], category: 'side',
    summary: 'Ogniste żywiołaki obudziły się w kopalni Garricka. Górnik potrzebuje zarówno czystej drogi, jak i rudy żelaza.',
    storyStart: 'Kopalnia w Urwiskach Garra była moją żyłą złota, dopóki nie obudziły się ogniste żywiołaki. Rozbij sześć z nich i przynieś mi cztery bryły żelaza — pokażę ci, co znaczy prawdziwa stal.',
    storyProgress: 'Żywiołaki strzegą żył żelaza wśród skał. Ich żar topi skórę, więc miej oczy szeroko otwarte.',
    storyDone: 'Ha! Czysta ruda i żaden żywiołak nie stanie na drodze. Weź te mikstury i wracaj do mnie, gdy będziesz gotów na prawdziwe wyzwanie.',
    objectives: [
      { type: 'kill', target: 'ember', count: 6, label: 'Pokonaj ogniste żywiołaki' },
      { type: 'collect', item: 'iron_ore', count: 4, label: 'Zdobądź bryły żelaza' },
    ],
    rewards: { xp: 1020, gold: 480, items: [{ id: 'hp_large', qty: 3 }], title: 'gornik_urwisk' },
    hint: 'Urwiska Garra leżą na wschód od Ruin Valdoru. Rudę upuszczają żywiołaki i kamienne golemy.',
  },
  q_crags2: {
    id: 'q_crags2', title: 'Serce w popiołach', giver: 'garrick', level: 10, requires: ['q_crags1'], category: 'side',
    summary: 'Ignar, Ognisty Tytan, zbudził się w najgłębszej części kopalni. Garrick chce, byś raz na zawsze zgasił jego płomień.',
    storyStart: 'To Ignar obudził żywiołaki — zapomniany strażnik górskiej żyły. Jego serce wciąż płonie w popiołach. Pokonaj go, a kopalnia znów będzie bezpieczna.',
    storyProgress: 'Ignar jest ogromny i twardy jak skała. Uważaj na jego ciosy i trzymaj się z dala od rozżarzonych szczelin.',
    storyDone: 'Nie myślałem, że kiedykolwiek to powiem, ale... dziękuję. Klejnot z jego serca jest twój. Noś go dumnie, bohaterze gór.',
    objectives: [{ type: 'kill', target: 'titan', count: 1, label: 'Pokonaj Ignara, Ognistego Tytana' }],
    rewards: { xp: 1500, gold: 700, items: [{ id: 'trinket_titan', qty: 1 }], title: 'pogromca_ignara' },
    hint: 'Ignar czuwa przy północnej krawędzi Urwisk Garra.',
  },
};

export const QUEST_ORDER = [
  'q_wolves', 'q_herbs', 'q_goblins', 'q_metin', 'q_boss', 'q_fish1', 'q_fish2', 'q_smith',
  'q_boars', 'q_hills1', 'q_hills2', 'q_bog1', 'q_bog2', 'q_crags1', 'q_crags2',
];

// ---------------------------------------------------------------------------
// POSTACIE NEBIOSKIE (NPC)
// ---------------------------------------------------------------------------

export const NPCS = [
  {
    id: 'aldric', name: 'Mistrz Aldric', title: 'Starszy Kronikarz', x: -5.2, z: 24.6, rot: 0.15,
    model: 'elder', color: '#8b7cf6', accent: '#e7c46a', quests: ['q_wolves', 'q_herbs', 'q_goblins', 'q_metin', 'q_boss'],
    greeting: 'Witaj w Wilczej Polanie, wędrowcze. Czuję w tobie iskrę przeznaczenia. Aetheria potrzebuje takich jak ty.',
  },
  {
    id: 'borak', name: 'Kupiec Borak', title: 'Handlarz z południa', x: 6.0, z: 26.6, rot: Math.PI,
    model: 'merchant', color: '#c78645', accent: '#e7c46a', shop: true,
    greeting: 'Kupuję wszystko, co błyszczy, i sprzedaję wszystko, czego potrzebujesz! Mikstury, stal, osobliwości — wszystko w uczciwej cenie.',
  },
  {
    id: 'grunwald', name: 'Kowal Grunwald', title: 'Mistrz Kuźni', x: -10.4, z: 15.7, rot: 2.3,
    model: 'smith', color: '#8c9299', accent: '#e0763b', smith: true, quests: ['q_smith'],
    greeting: 'Stal nie kłamie. Jeśli twój oręż zawodzi, to znak, że trzeba go wykować na nowo. Pokaż, co nosisz.',
  },
  {
    id: 'bartosz', name: 'Rybak Bartosz', title: 'Strażnik Jeziora', x: 15.5, z: 17.4, rot: 0.8,
    model: 'fisher', color: '#3f8b86', accent: '#e7c46a', quests: ['q_fish1', 'q_fish2'], fishing: true,
    greeting: 'Jezioro Mgieł budzi się o świcie, a zasypia o zmierzchu. Ryby biorą najlepiej, gdy się nie spieszyć. Chcesz spróbować?',
  },
  {
    id: 'marek', name: 'Strażnik Marek', title: 'Straż Wilczej Polany', x: 5.0, z: 8.2, rot: Math.PI,
    model: 'guard', color: '#8b96a8', accent: '#e7c46a', quests: ['q_boars'],
    greeting: 'Stój i mów, kim jesteś! ...A, to ty, wędrowcze. Dobrze, że jesteś — dziki z lasu znowu ryją nasze zagrody. Pomożesz?',
  },
  {
    id: 'wanda', name: 'Łowczyni Wanda', title: 'Strażniczka Słonecznych Wzgórz', x: 60.0, z: -6.0, rot: 2.4,
    model: 'hunter', color: '#7ea24f', accent: '#e7c46a', quests: ['q_hills1', 'q_hills2'],
    greeting: 'Wzgórza wyglądają spokojnie, dopóki nie spojrzysz w wysoką trawę. Zbóje, pająki... Powiedz tylko, czego szukasz.',
  },
  {
    id: 'mirena', name: 'Mirena', title: 'Zielarka Bagien', x: -56.0, z: -32.0, rot: 0.6,
    model: 'herbalist', color: '#4f9a7d', accent: '#b9e3a0', quests: ['q_bog1', 'q_bog2'],
    greeting: 'Nie bój się mgły, dziecko. Bagno nie zabija tych, którzy słuchają jego szeptu. Ale ropuchy i ogniki — owszem.',
  },
  {
    id: 'garrick', name: 'Garrick', title: 'Górnik Urwisk', x: 61.0, z: -48.0, rot: -0.7,
    model: 'miner', color: '#b0703c', accent: '#f0b25a', quests: ['q_crags1', 'q_crags2'],
    greeting: 'Hej, ty! Widzisz tę kopalnię? Do wczoraj była moją. Teraz chodzą po niej ogniste bestie. Przydałaby się pomocna dłoń.',
  },
];

// ---------------------------------------------------------------------------
// STREFY ŚWIATA
// ---------------------------------------------------------------------------

export const ZONES = [
  { id: 'village', name: 'Wilcza Polana', sub: 'Ostoja spokoju', x: 0, z: 20, r: 28, rec: 'Poziom 1–3', color: '#e8c170', desc: 'Otoczona lasem wioska, w której zaczyna się każda wielka przygoda. Znajdziesz tu kupca, kowala, mistrza Aldrica i rybaka Bartosza.' },
  { id: 'forest', name: 'Szepty Las', sub: 'Cienie między drzewami', x: -42, z: 4, r: 27, rec: 'Poziom 2–6', color: '#78c879', desc: 'Gęsty, wilgotny las pełen wilków, dzików i ziół księżycowych. Mówią, że drzewa szepczą imiona tych, którzy zginęli w ruinach.' },
  { id: 'lake', name: 'Jezioro Mgieł', sub: 'Srebrzysta toń', x: 39, z: 20, r: 24, rec: 'Poziom 1–8', color: '#6fc4ea', desc: 'Największe jezioro Aetherii. Z pomostu można łowić ryby — od pospolitych okoni po legendarnego Złotego Karpia.' },
  { id: 'ruins', name: 'Ruiny Valdoru', sub: 'Szept Metinów', x: 36, z: -39, r: 26, rec: 'Poziom 6–11', color: '#b59aff', desc: 'Zapomniane ruiny miasta, które pochłonęła mroczna energia. Krążą tu szkielety, a kamienie Metin pulsują fioletowym blaskiem.' },
  { id: 'hills', name: 'Słoneczne Wzgórza', sub: 'Złote trawy i zbójnickie szlaki', x: 62, z: -10, r: 22, rec: 'Poziom 5–8', color: '#e6b84f', desc: 'Rozległe, złociste wzgórza na wschodzie. Ukrywają się tu wzgórzowi zbóje, jadowite pająki i stara strażnica Łowczyni Wandy.' },
  { id: 'bog', name: 'Bagno Milczenia', sub: 'Mgła, ropuchy i błędne ogniki', x: -58, z: -36, r: 23, rec: 'Poziom 6–9', color: '#5fae8e', desc: 'Mroczne moczary na zachodzie, gdzie woda stoi nieruchomo, a nad trzcinami unoszą się błędne ogniki. W chacie na palach mieszka zielarka Mirena.' },
  { id: 'crags', name: 'Urwiska Garra', sub: 'Kopalnia i żar pod skałą', x: 65, z: -50, r: 19, rec: 'Poziom 9–13', color: '#e07b48', desc: 'Poszarpane skalne urwiska na północnym wschodzie. W opuszczonej kopalni Garricka obudziły się ogniste żywiołaki, a wśród popiołów czuwa Ignar.' },
  { id: 'citadel', name: 'Cytadela Cienia', sub: 'Siedlisko Vorthraxa', x: -8, z: -69, r: 29, rec: 'Poziom 12–20', color: '#ff8363', desc: 'Obsydianowe iglice i lawa sącząca się z pękniętej ziemi. To tutaj czai się Vorthrax, Cień Aetherii.' },
];

export const WILDERNESS_ZONE = { id: 'wilds', name: 'Bezkresne Błonia', sub: 'Ziemie niczyje', rec: 'Poziom 1–4', color: '#c9b37e', desc: 'Rozległe łąki między osadami. Zachowaj czujność — po zmroku nie tylko wilki polują w trawie.' };

export function zoneAt(x, z) {
  let best = null;
  for (const zone of ZONES) {
    const d = Math.hypot(x - zone.x, z - zone.z);
    if (d <= zone.r && (!best || d / zone.r < best.ratio)) best = { zone, ratio: d / zone.r };
  }
  return best ? best.zone : WILDERNESS_ZONE;
}

// ---------------------------------------------------------------------------
// PRZECIWNICY
// ---------------------------------------------------------------------------

export const ENEMY_TYPES = {
  wolf: {
    id: 'wolf', name: 'Głodny Wilk', lvl: 2, hp: 68, atk: 11, def: 2, xp: 32, speed: 5.0, aggro: 9, attackRange: 2.1, attackCd: 1.5, radius: 0.85, respawn: 14, scale: 1, kind: 'wolf', level2: 4,
    loot: [{ id: 'wolf_pelt', chance: 0.62, min: 1, max: 1 }, { id: 'wolf_fang', chance: 0.28, min: 1, max: 1 }, { id: 'hp_small', chance: 0.05, min: 1, max: 1 }], gold: [4, 9],
  },
  boar: {
    id: 'boar', name: 'Dziczy Kieł', lvl: 4, hp: 132, atk: 17, def: 5, xp: 56, speed: 4.6, aggro: 8, attackRange: 2.3, attackCd: 1.7, radius: 0.95, respawn: 18, scale: 1.08, kind: 'boar',
    loot: [{ id: 'boar_tusk', chance: 0.58, min: 1, max: 1 }, { id: 'wolf_pelt', chance: 0.2, min: 1, max: 1 }, { id: 'hp_small', chance: 0.08, min: 1, max: 1 }], gold: [7, 13],
  },
  goblin: {
    id: 'goblin', name: 'Gobliński Zwiadowca', lvl: 6, hp: 196, atk: 23, def: 7, xp: 86, speed: 4.9, aggro: 9, attackRange: 2.2, attackCd: 1.5, radius: 0.75, respawn: 18, scale: 0.92, kind: 'goblin',
    loot: [{ id: 'goblin_ear', chance: 0.62, min: 1, max: 1 }, { id: 'mp_small', chance: 0.12, min: 1, max: 1 }, { id: 'metin_shard', chance: 0.04, min: 1, max: 1 }], gold: [9, 16],
  },
  skeleton: {
    id: 'skeleton', name: 'Szkielet Valdoru', lvl: 8, hp: 265, atk: 30, def: 10, xp: 118, speed: 4.2, aggro: 9, attackRange: 2.2, attackCd: 1.6, radius: 0.8, respawn: 20, scale: 1, kind: 'skeleton',
    loot: [{ id: 'bone', chance: 0.6, min: 1, max: 1 }, { id: 'metin_shard', chance: 0.09, min: 1, max: 1 }, { id: 'hp_small', chance: 0.1, min: 1, max: 1 }], gold: [13, 23],
  },
  wraith: {
    id: 'wraith', name: 'Zjaw Cienia', lvl: 11, hp: 390, atk: 40, def: 14, xp: 170, speed: 4.8, aggro: 10, attackRange: 2.4, attackCd: 1.6, radius: 0.9, respawn: 24, scale: 1.05, kind: 'wraith',
    loot: [{ id: 'shadow_essence', chance: 0.4, min: 1, max: 1 }, { id: 'metin_shard', chance: 0.22, min: 1, max: 1 }, { id: 'mp_small', chance: 0.14, min: 1, max: 1 }], gold: [18, 30],
  },
  golem: {
    id: 'golem', name: 'Kamienny Strażnik', lvl: 12, elite: true, hp: 920, atk: 46, def: 20, xp: 390, speed: 3.2, aggro: 8, attackRange: 2.8, attackCd: 2.1, radius: 1.15, respawn: 38, scale: 1.38, kind: 'golem',
    loot: [{ id: 'metin_shard', chance: 1, min: 2, max: 2 }, { id: 'trinket_wolf', chance: 0.25, min: 1, max: 1 }, { id: 'hp_large', chance: 0.35, min: 1, max: 1 }, { id: 'iron_ore', chance: 0.9, min: 1, max: 2 }], gold: [42, 65],
  },
  spider: {
    id: 'spider', name: 'Jadowity Pająk', lvl: 5, hp: 155, atk: 18, def: 4, xp: 68, speed: 5.6, aggro: 8, attackRange: 2.0, attackCd: 1.3, radius: 0.82, respawn: 16, scale: 1, kind: 'spider',
    loot: [{ id: 'spider_venom', chance: 0.72, min: 1, max: 1 }, { id: 'hp_small', chance: 0.06, min: 1, max: 1 }], gold: [7, 12],
  },
  bandit: {
    id: 'bandit', name: 'Wzgórzowy Zbój', lvl: 6, hp: 215, atk: 24, def: 8, xp: 94, speed: 4.9, aggro: 9, attackRange: 2.2, attackCd: 1.5, radius: 0.85, respawn: 20, scale: 1, kind: 'bandit',
    loot: [{ id: 'bandit_seal', chance: 0.75, min: 1, max: 1 }, { id: 'hp_small', chance: 0.1, min: 1, max: 1 }, { id: 'mp_small', chance: 0.08, min: 1, max: 1 }], gold: [14, 24],
  },
  toad: {
    id: 'toad', name: 'Bagienna Ropucha', lvl: 6, hp: 240, atk: 22, def: 8, xp: 98, speed: 3.4, aggro: 8, attackRange: 2.3, attackCd: 1.9, radius: 0.95, respawn: 20, scale: 1.05, kind: 'toad',
    loot: [{ id: 'toad_gland', chance: 0.72, min: 1, max: 1 }, { id: 'hp_small', chance: 0.08, min: 1, max: 1 }], gold: [10, 16],
  },
  wisp: {
    id: 'wisp', name: 'Błędny Ognik', lvl: 8, hp: 250, atk: 31, def: 6, xp: 132, speed: 5.1, aggro: 10, attackRange: 2.4, attackCd: 1.6, radius: 0.8, respawn: 22, scale: 1, kind: 'wisp',
    loot: [{ id: 'wisp_dust', chance: 0.74, min: 1, max: 1 }, { id: 'mp_small', chance: 0.15, min: 1, max: 1 }], gold: [15, 24],
  },
  ember: {
    id: 'ember', name: 'Ognisty Żywiołak', lvl: 10, hp: 430, atk: 38, def: 12, xp: 192, speed: 4.3, aggro: 9, attackRange: 2.4, attackCd: 1.7, radius: 0.9, respawn: 26, scale: 1.05, kind: 'ember',
    loot: [{ id: 'ember_core', chance: 0.55, min: 1, max: 1 }, { id: 'iron_ore', chance: 0.62, min: 1, max: 1 }, { id: 'mp_small', chance: 0.12, min: 1, max: 1 }], gold: [20, 32],
  },
  titan: {
    id: 'titan', name: 'Ignar, Ognisty Tytan', lvl: 12, elite: true, hp: 1150, atk: 48, def: 18, xp: 520, speed: 3.4, aggro: 10, attackRange: 2.9, attackCd: 2.0, radius: 1.25, respawn: 60, scale: 1.35, kind: 'titan',
    loot: [{ id: 'ember_core', chance: 1, min: 2, max: 3 }, { id: 'iron_ore', chance: 1, min: 2, max: 4 }, { id: 'trinket_titan', chance: 0.2, min: 1, max: 1 }, { id: 'hp_large', chance: 0.45, min: 1, max: 1 }], gold: [65, 95],
  },
  metin: {
    id: 'metin', name: 'Zbrukany Metin', lvl: 7, hp: 285, atk: 21, def: 8, xp: 145, speed: 0, aggro: 0, attackRange: 2.6, attackCd: 2.4, radius: 1.7, respawn: 34, scale: 1, kind: 'metin', stationary: true,
    loot: [{ id: 'metin_shard', chance: 1, min: 1, max: 2 }, { id: 'hp_small', chance: 0.22, min: 1, max: 1 }, { id: 'mp_small', chance: 0.16, min: 1, max: 1 }], gold: [16, 26],
  },
  boss: {
    id: 'boss', name: 'Vorthrax, Cień Aetherii', lvl: 14, boss: true, elite: true, hp: 2500, atk: 54, def: 18, xp: 1500, speed: 3.9, aggro: 24, attackRange: 5.4, attackCd: 1.9, radius: 2.3, respawn: 75, scale: 1, kind: 'dragon',
    loot: [{ id: 'dragon_scale', chance: 1, min: 2, max: 3 }, { id: 'metin_shard', chance: 1, min: 3, max: 4 }, { id: 'elixir', chance: 1, min: 1, max: 2 }], gold: [260, 420],
  },
};

// x,z, type, optional patrol radius, optional custom name
export const ENEMY_SPAWNS = [
  // wilki — zachodnie łąki i skraj lasu
  ['wolf', -16, 6, 5], ['wolf', -24, 13, 5], ['wolf', -31, 3, 5], ['wolf', -21, -7, 5],
  ['wolf', -37, 17, 5], ['wolf', -29, -10, 5], ['wolf', -12, -2, 4], ['wolf', -45, 22, 4],
  // dziki — głębia lasu
  ['boar', -47, -6, 4], ['boar', -54, 9, 4], ['boar', -41, -18, 4], ['boar', -33, 26, 4], ['boar', -57, 24, 4],
  // gobliny — północny trakt / urwiska
  ['goblin', -25, -28, 5], ['goblin', -36, -31, 5], ['goblin', -47, -30, 4], ['goblin', -15, -41, 4],
  ['goblin', -2, -44, 5], ['goblin', 9, -35, 4],
  // ruiny — szkielety, zjawy, golem, Metiny
  ['skeleton', 28, -33, 4], ['skeleton', 42, -30, 4], ['skeleton', 46, -43, 4], ['skeleton', 32, -47, 4], ['skeleton', 23, -44, 4],
  ['wraith', 36, -56, 4], ['wraith', 50, -41, 4],
  ['golem', 41, -48, 2, 'Strażnik Bramy'],
  ['metin', 34, -38, 0], ['metin', 45, -51, 0], ['metin', 25, -48, 0],
  // Słoneczne Wzgórza — zbóje i pająki
  ['bandit', 55, -6, 4], ['bandit', 57, -14, 4], ['bandit', 66, -4, 4], ['bandit', 69, -13, 4],
  ['bandit', 62, -18, 4], ['bandit', 71, -7, 3], ['bandit', 52, -11, 3],
  ['spider', 54, -17, 4], ['spider', 59, -21, 4], ['spider', 67, -2, 4], ['spider', 73, -12, 4],
  ['spider', 65, -22, 4], ['spider', 50, -14, 3],
  // Bagno Milczenia — ropuchy i ogniki
  ['toad', -52, -30, 4], ['toad', -60, -27, 4], ['toad', -64, -33, 4], ['toad', -55, -40, 4],
  ['toad', -67, -43, 4], ['toad', -49, -38, 3], ['toad', -62, -45, 3],
  ['wisp', -63, -38, 4], ['wisp', -52, -44, 4], ['wisp', -68, -29, 3], ['wisp', -46, -27, 3],
  ['wisp', -67, -48, 3], ['wisp', -48, -46, 3],
  // Urwiska Garra — żywiołaki, golemy i Ignar
  ['ember', 56, -52, 4], ['ember', 64, -53, 4], ['ember', 68, -48, 4], ['ember', 60, -58, 4],
  ['ember', 67, -60, 4], ['ember', 52, -48, 3],
  ['golem', 70, -54, 2, 'Górski Kolos'],
  ['titan', 65, -59, 0, 'Ignar, Ognisty Tytan'],
  // cytadela
  ['skeleton', -18, -63, 4, 'Sługa Cienia'], ['skeleton', 3, -63, 4, 'Sługa Cienia'], ['skeleton', -21, -76, 4, 'Sługa Cienia'],
  ['wraith', 4, -78, 4, 'Herold Cienia'], ['wraith', -20, -86, 3, 'Herold Cienia'],
  ['boss', -8, -81, 0, 'Vorthrax, Cień Aetherii'],
];

export const HERB_SPOTS = [
  [-26, 16], [-33, 19], [-39, 9], [-27, 1], [-44, 15], [-36, -8], [-21, -14], [-13, 10], [-49, 3], [-31, -18], [-53, 17], [-19, 20],
  // Słoneczne Wzgórza
  [58, -9], [64, -10], [68, -17], [53, -4],
  // Bagno Milczenia
  [-59, -29], [-64, -39], [-51, -34], [-61, -47],
  // Urwiska Garra
  [57, -49], [63, -46], [68, -56], [55, -57],
];

export const FISHING_SPOTS = [
  { id: 'fs_end', name: 'Głębia przy pomoście', x: 31.6, z: 20.0, level: 1 },
  { id: 'fs_north', name: 'Trzcinowy Zakątek', x: 30.0, z: 24.6, level: 1 },
  { id: 'fs_south', name: 'Cień Starego Dębu', x: 30.0, z: 15.4, level: 2 },
  { id: 'fs_shore', name: 'Zatoczka Rybaka', x: 21.0, z: 30.2, level: 1 },
];

export const FISHING_SPOT_POS = { x: 29.0, z: 20.0 };

export function fishingLevel(fishXp) {
  const thresholds = [0, 90, 230, 460, 820, 1300, 2000, 3000];
  let lvl = 1;
  for (let i = 1; i < thresholds.length; i++) {
    if (fishXp >= thresholds[i]) lvl = i + 1;
  }
  const next = thresholds[lvl] ?? null;
  const prev = thresholds[lvl - 1] ?? 0;
  return { level: lvl, next, progress: next ? (fishXp - prev) / (next - prev) : 1 };
}

export function rollFish(fishLevel = 1) {
  const lvl = fishLevel - 1;
  const weights = [
    { id: 'fish_boot', w: Math.max(2, 7 - lvl * 0.8), rarity: 'junk' },
    { id: 'fish_okon', w: Math.max(28, 54 - lvl * 2.6), rarity: 'common' },
    { id: 'fish_szczupak', w: 20 + lvl * 0.5, rarity: 'uncommon' },
    { id: 'fish_rak', w: 5 + lvl * 1.1, rarity: 'uncommon' },
    { id: 'fish_sum', w: 8 + lvl * 1.8, rarity: 'rare' },
    { id: 'fish_wegorz', w: 1.5 + lvl * 1.25, rarity: 'rare' },
    { id: 'fish_karp', w: 1.6 + lvl * 0.75, rarity: 'epic' },
  ];
  const total = weights.reduce((a, b) => a + b.w, 0);
  let roll = Math.random() * total;
  for (const entry of weights) {
    roll -= entry.w;
    if (roll <= 0) return entry;
  }
  return weights[1];
}

// ---------------------------------------------------------------------------
// GRACZE ONLINE (symulowany świat)
// ---------------------------------------------------------------------------

export const BOT_PLAYERS = [
  { id: 'b1', nick: 'Aurelia', cls: 'mage', level: 16, guild: 'Straż Nocy', zone: 'ruins', title: 'Łowczyni Metinów', route: [[24, -28], [33, -31], [41, -36], [37, -46], [27, -43]] },
  { id: 'b2', nick: 'Thorvald', cls: 'warrior', level: 21, guild: 'Bractwo Świtu', zone: 'citadel', title: 'Pogromca Cienia', route: [[-15, -61], [-4, -63], [-10, -73], [1, -69], [-18, -71]] },
  { id: 'b3', nick: 'LeśnaStrzała', cls: 'archer', level: 9, guild: 'Leśni Bracia', zone: 'forest', title: 'Myśliwy', route: [[-22, 15], [-33, 13], [-44, 9], [-38, -3], [-28, 2], [-19, 9]] },
  { id: 'b4', nick: 'Mira', cls: 'shaman', level: 12, guild: 'Córki Mgły', zone: 'village', title: 'Uzdrowicielka', route: [[-1, 29], [7, 22], [3, 15], [-6, 17], [-7, 25], [-1, 29]] },
  { id: 'b5', nick: 'Kruk', cls: 'warrior', level: 11, guild: 'Bractwo Świtu', zone: 'forest', title: 'Wilczy Łowca', route: [[-17, 7], [-27, 11], [-36, 5], [-28, -5], [-20, 1]] },
  { id: 'b6', nick: 'Elara', cls: 'mage', level: 19, guild: 'Straż Nocy', zone: 'citadel', title: 'Arcymag', route: [[-12, -65], [-2, -67], [-8, -78], [-19, -74], [-10, -62]] },
  { id: 'b7', nick: 'Borys', cls: 'warrior', level: 7, guild: 'Bractwo Świtu', zone: 'ruins', title: 'Poszukiwacz Przygód', route: [[14, -28], [23, -31], [27, -40], [17, -37]] },
  { id: 'b8', nick: 'Szept', cls: 'archer', level: 14, guild: 'Córki Mgły', zone: 'ruins', title: 'Cień Dystansu', route: [[29, -42], [38, -36], [45, -41], [39, -50], [30, -47]] },
  { id: 'b9', nick: 'Iskra', cls: 'shaman', level: 8, guild: 'Leśni Bracia', zone: 'lake', title: 'Wędrowiec', route: [[13, 25], [17, 30], [21, 33], [20, 15], [14, 21]] },
  { id: 'b10', nick: 'Zawisza', cls: 'warrior', level: 17, guild: 'Bractwo Świtu', zone: 'citadel', title: 'Rycerz Świtu', route: [[-17, -66], [-8, -64], [-1, -70], [-7, -77], [-19, -73]] },
  { id: 'b11', nick: 'Nyx', cls: 'mage', level: 10, guild: 'Straż Nocy', zone: 'village', title: 'Uczennica Arkany', route: [[2, 28], [9, 21], [2, 17], [-3, 21], [2, 28]] },
  { id: 'b12', nick: 'Grom', cls: 'warrior', level: 13, guild: 'Bractwo Świtu', zone: 'forest', title: 'Pogromca Bestii', route: [[-39, -9], [-48, -3], [-55, 10], [-45, 16], [-37, 7]] },
];

export const BOT_CHAT = [
  { ch: 'global', name: 'Aurelia', text: 'Ktoś chętny na Metiny w Ruinach? Brakuje jednej osoby do składu.' },
  { ch: 'global', name: 'Borys', text: 'Gdzie respi się Kamienny Strażnik? Szukam go od godziny...' },
  { ch: 'global', name: 'Szept', text: 'Za bramą ruin, obok trzeciego Metinu. Uważaj, ma mocny cios.' },
  { ch: 'global', name: 'Iskra', text: 'W Jeziorze Mgieł wziął mi wczoraj Złoty Karp. Podobno ważył 7 kilo!' },
  { ch: 'global', name: 'Thorvald', text: 'Vorthrax znowu podniósł łeb w Cytadeli. Ktoś odważny? Potrzebujemy 5 osób.' },
  { ch: 'global', name: 'Mira', text: 'Sprzedam tanie mikstury zdrowia, odbiór w Wilczej Polanie.' },
  { ch: 'guild', name: 'Thorvald', text: 'Bractwo, zbiórka przy studni za kwadrans. Idziemy na Cytadelę.' },
  { ch: 'guild', name: 'Mira', text: 'Pamiętajcie o ziołach na drogę. Bez leczenia nie ma co podchodzić do smoka.' },
  { ch: 'global', name: 'Nyx', text: 'Czy ktoś wie, gdzie kupić żelazny kostur? Borak mówi, że dostawa dopiero w przyszłym tygodniu...' },
  { ch: 'global', name: 'LeśnaStrzała', text: 'Wilki na zachód od wioski dają ładne skóry. Dobry zarobek na start.' },
  { ch: 'global', name: 'Zawisza', text: 'Ktoś na wspólne polowanie w Szeptym Lesie? Mam 17 poziom, biorę wszystko.' },
  { ch: 'global', name: 'Elara', text: 'Meteor + Lodowa Lanca to najlepsze combo na grupy szkieletów. Polecam.' },
];

export const BOT_REPLIES = [
  'Dobry plan! Spotkajmy się przy studni w Wilczej Polanie.',
  'Też tak myślę. Powodzenia na szlaku!',
  'Haha, dokładnie! Aetheria nie wybacza nieprzygotowanym.',
  'Możesz policzyć na moją pomoc, jeśli będziesz w pobliżu.',
  'Uważaj na Metiny — potrafią zaskoczyć, gdy podejdziesz za blisko.',
  'Nieźle! Widzę, że znasz się na rzeczy.',
  'Właśnie tam poluję. Może wpadniesz na wspólny exp?',
  'Niech przodkowie mają cię w opiece, wędrowcze.',
];

// ---------------------------------------------------------------------------
// CZAS, POGODA
// ---------------------------------------------------------------------------

export const TIME_PRESETS = {
  morning: {
    label: 'Poranek', icon: 'sunrise',
    skyTop: '#3f6db4', skyHorizon: '#ffd9a3', skyMid: '#9fc4e8', sunColor: '#ffd7a0', sunIntensity: 2.6,
    hemiSky: '#bcd7ff', hemiGround: '#6d7a4f', hemiIntensity: 1.05, fogColor: '#e6d2b4', fogDensity: 0.0052,
    sunDir: [0.55, 0.42, -0.55], night: 0, exposure: 1.04, cloudColor: '#fff0dd', ambient: 0.25,
  },
  noon: {
    label: 'Południe', icon: 'sun',
    skyTop: '#2c63b8', skyHorizon: '#bfe0ff', skyMid: '#7ab4ef', sunColor: '#fff3d8', sunIntensity: 3.1,
    hemiSky: '#d7e9ff', hemiGround: '#708355', hemiIntensity: 1.15, fogColor: '#c6defa', fogDensity: 0.0042,
    sunDir: [0.22, 0.86, -0.38], night: 0, exposure: 1.0, cloudColor: '#ffffff', ambient: 0.3,
  },
  golden: {
    label: 'Złota godzina', icon: 'sunset',
    skyTop: '#2c4380', skyHorizon: '#ffb267', skyMid: '#d77c78', sunColor: '#ffb36f', sunIntensity: 2.9,
    hemiSky: '#ffd6b5', hemiGround: '#5e6149', hemiIntensity: 0.95, fogColor: '#e8a878', fogDensity: 0.0058,
    sunDir: [-0.62, 0.3, -0.5], night: 0.1, exposure: 1.08, cloudColor: '#ffd3ad', ambient: 0.22,
  },
  dusk: {
    label: 'Zmierzch', icon: 'moon-star',
    skyTop: '#1c2754', skyHorizon: '#f28b6b', skyMid: '#7e5586', sunColor: '#ff8a66', sunIntensity: 1.8,
    hemiSky: '#a899cf', hemiGround: '#333a45', hemiIntensity: 0.85, fogColor: '#8f6b86', fogDensity: 0.0072,
    sunDir: [-0.72, 0.14, 0.36], night: 0.55, exposure: 1.02, cloudColor: '#e8a29f', ambient: 0.2,
  },
  night: {
    label: 'Noc', icon: 'moon',
    skyTop: '#080d24', skyHorizon: '#253565', skyMid: '#16234d', sunColor: '#a9c2ff', sunIntensity: 1.15,
    hemiSky: '#4e66a8', hemiGround: '#1d2534', hemiIntensity: 0.62, fogColor: '#182449', fogDensity: 0.008,
    sunDir: [0.38, 0.5, -0.55], night: 1, exposure: 0.95, cloudColor: '#5f74a5', ambient: 0.16,
  },
};

export const WEATHER_PRESETS = {
  clear: { label: 'Bezchmurnie', icon: 'sun', fogMul: 1, rain: 0, brightness: 1 },
  fog: { label: 'Gęsta mgła', icon: 'cloud-fog', fogMul: 2.4, rain: 0, brightness: 0.92 },
  rain: { label: 'Deszcz', icon: 'cloud-rain', fogMul: 1.7, rain: 1, brightness: 0.78 },
};

export const DEFAULT_WORLD_SETTINGS = {
  xpMult: 1, goldMult: 1, dropMult: 1, time: 'golden', weather: 'clear', maintenance: false, chatLocked: false,
};

export const KEYBINDS = [
  ['WSAD / strzałki', 'Ruch postaci'],
  ['LPM', 'Atak / wybór celu (na ziemi: ruch)'],
  ['PPM + ruch myszy', 'Obrót kamery'],
  ['Kółko myszy', 'Przybliżenie'],
  ['Spacja', 'Atak podstawowy'],
  ['1 – 4', 'Umiejętności klasy'],
  ['5 / 6', 'Mikstura zdrowia / many'],
  ['F', 'Interakcja, zbieranie, łowienie'],
  ['Tab', 'Następny cel'],
  ['I / K / L / M', 'Ekwipunek / Postać / Kronika / Mapa'],
  ['Enter', 'Czat'],
  ['F8', 'Panel administratora (tylko Kuba)'],
  ['Esc', 'Zamknij okno'],
];
