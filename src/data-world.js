// ELDORIA ONLINE — regions, creatures and inhabitants.

export const MOBS = {
  rat: { id: 'rat', name: 'Polny Szczur', kind: 'rat', level: [1, 1], hp: 42, atk: 5, def: 0, xp: 18, gold: [4, 8], speed: 96, aggro: 115, range: 32, cd: 1.25, bodyR: 13, height: 44, drops: [], size: 1 },
  goblin: { id: 'goblin', name: 'Goblin Zwiadowca', kind: 'goblin', level: [2, 3], hp: 62, atk: 8, def: 1, xp: 29, gold: [6, 11], speed: 112, aggro: 150, range: 38, cd: 1.15, bodyR: 16, height: 58, drops: [], size: 1 },
  boar: { id: 'boar', name: 'Wściekły Dzik', kind: 'boar', level: [4, 4], hp: 112, atk: 13, def: 3, xp: 48, gold: [9, 14], speed: 126, aggro: 145, range: 42, cd: 1.2, bodyR: 22, height: 58, drops: ['boar_tusk'], size: 1 },
  boarking: { id: 'boarking', name: 'Król Dzików', kind: 'boarking', level: [5, 5], hp: 300, atk: 18, def: 4, xp: 135, gold: [38, 52], speed: 120, aggro: 170, range: 52, cd: 1.2, bodyR: 30, height: 80, drops: ['boar_tusk'], size: 1.38, elite: true },
  wolf: { id: 'wolf', name: 'Leśny Wilk', kind: 'wolf', level: [5, 6], hp: 128, atk: 16, def: 2, xp: 62, gold: [10, 15], speed: 138, aggro: 165, range: 40, cd: 1.05, bodyR: 20, height: 56, drops: [], size: 1 },
  spider: { id: 'spider', name: 'Jadowa Pajęczyca', kind: 'spider', level: [7, 7], hp: 158, atk: 21, def: 3, xp: 82, gold: [12, 18], speed: 118, aggro: 150, range: 46, cd: 1.1, bodyR: 22, height: 50, drops: ['venom_gland'], size: 1 },
  mushroom: { id: 'mushroom', name: 'Grzybolud', kind: 'mushroom', level: [8, 8], hp: 186, atk: 24, def: 4, xp: 95, gold: [14, 20], speed: 96, aggro: 140, range: 42, cd: 1.2, bodyR: 20, height: 60, drops: ['glow_cap'], size: 1 },
  forestGuardian: { id: 'forestGuardian', name: 'Strażnik Gąszczu', kind: 'mushroom', variant: 'guardian', level: [10, 10], hp: 520, atk: 32, def: 6, xp: 280, gold: [70, 90], speed: 92, aggro: 170, range: 56, cd: 1.25, bodyR: 30, height: 88, drops: ['glow_cap'], size: 1.55, elite: true },
  skeleton: { id: 'skeleton', name: 'Popielny Szkielet', kind: 'skeleton', level: [9, 10], hp: 228, atk: 27, def: 4, xp: 115, gold: [15, 22], speed: 108, aggro: 155, range: 42, cd: 1.1, bodyR: 17, height: 58, drops: [], size: 1 },
  cinderHound: { id: 'cinderHound', name: 'Ognisty Chowaniec', kind: 'cinderHound', level: [11, 12], hp: 278, atk: 35, def: 5, xp: 148, gold: [18, 26], speed: 150, aggro: 170, range: 42, cd: 1.0, bodyR: 21, height: 58, drops: ['ember_core'], size: 1.05 },
  golem: { id: 'golem', name: 'Bazaltowy Golem', kind: 'golem', level: [13, 14], hp: 390, atk: 44, def: 9, xp: 195, gold: [22, 32], speed: 82, aggro: 150, range: 52, cd: 1.35, bodyR: 27, height: 78, drops: ['basalt_heart'], size: 1 },
  cinderColossus: { id: 'cinderColossus', name: 'Ognisty Kolos', kind: 'golem', variant: 'colossus', level: [15, 15], hp: 980, atk: 57, def: 10, xp: 580, gold: [120, 160], speed: 86, aggro: 190, range: 64, cd: 1.3, bodyR: 40, height: 108, drops: ['basalt_heart', 'ember_core'], size: 1.55, elite: true },
  frostwolf: { id: 'frostwolf', name: 'Lodowy Wilk', kind: 'wolf', variant: 'frost', level: [14, 15], hp: 392, atk: 48, def: 6, xp: 215, gold: [24, 34], speed: 154, aggro: 170, range: 42, cd: 1.0, bodyR: 21, height: 58, drops: [], size: 1.08 },
  icegiant: { id: 'icegiant', name: 'Kryształowy Olbrzym', kind: 'icegiant', level: [16, 17], hp: 510, atk: 61, def: 9, xp: 272, gold: [28, 40], speed: 88, aggro: 160, range: 56, cd: 1.3, bodyR: 28, height: 84, drops: ['ice_shard'], size: 1.05 },
  wraith: { id: 'wraith', name: 'Widmo Zimy', kind: 'wraith', level: [17, 18], hp: 452, atk: 69, def: 5, xp: 292, gold: [30, 42], speed: 126, aggro: 175, range: 46, cd: 1.05, bodyR: 19, height: 66, drops: [], size: 1.05 },
  frostqueen: { id: 'frostqueen', name: 'Królowa Szronu', kind: 'frostqueen', level: [20, 20], hp: 1500, atk: 86, def: 12, xp: 1000, gold: [260, 340], speed: 108, aggro: 210, range: 70, cd: 1.15, bodyR: 34, height: 108, drops: ['ice_shard'], size: 1.55, elite: true },
};

export const NPCS = {
  marceline: { id: 'marceline', name: 'Marceline', title: 'Starsza Wioski', look: 'marceline', map: 'meadow', x: 694, y: 738, greeting: 'Złotobrzeg był niegdyś spokojnym miejscem. Dziś gobliny rozbijają obóz pod samym lasem, a dziki tratują plony. Młodzi bohaterowie są nam teraz potrzebni jak nigdy.' },
  roland: { id: 'roland', name: 'Stary Roland', title: 'Łowca ze Złotobrzegu', look: 'roland', map: 'meadow', x: 612, y: 864, greeting: 'Czujesz ten zapach? Zboże... i szczury. Całe stado. Sześć ogonów mniej i wiosna będzie spokojniejsza.' },
  bartosz: { id: 'bartosz', name: 'Bartosz', title: 'Kupiec ze Złotobrzegu', look: 'bartosz', map: 'meadow', x: 888, y: 750, role: 'merchant', shopTier: 1, greeting: 'Stal, skóra, mikstury — wszystko, czego potrzebuje młody bohater. Płać złotem, resztę zostaw mnie.' },
  irena: { id: 'irena', name: 'Druidka Irena', title: 'Strażniczka Szeptlasu', look: 'irena', map: 'forest', x: 660, y: 1008, greeting: 'Szeptlas nie jest już tak cichy jak dawniej. Wilki podchodzą pod samą polanę, a w cieniu korzeni coś budzi się do życia. Las pamięta tych, którzy mu pomagają.' },
  tymon: { id: 'tymon', name: 'Zielarz Tymon', title: 'Handlarz z Szeptlasu', look: 'tymon', map: 'forest', x: 872, y: 1024, role: 'merchant', shopTier: 2, greeting: 'Leśne zioła, wywary i oręż z prawdziwego drewna. Nic tu nie jest przypadkowe — nawet cena.' },
  brasmus: { id: 'brasmus', name: 'Kowal Brasmus', title: 'Mistrz Kuźni w Popiele', look: 'brasmus', map: 'ash', x: 652, y: 1040, greeting: 'Ha! Kolejny śmiałek z południa? Popielne Wzgórza wypalają słabych. Szkielety, ogniste bestie, bazaltowe golemy... Wszystko da się przekuć. Albo przekląć.' },
  ignacy: { id: 'ignacy', name: 'Ignacy Węgiel', title: 'Handlarz z Popielnych Wzgórz', look: 'ignacy', map: 'ash', x: 872, y: 1040, role: 'merchant', shopTier: 3, greeting: 'Ogień wszystko hartuje, nawet sakiewkę. Rozejrzyj się — mam sprzęt, który przetrwa nawet lawę.' },
  halvard: { id: 'halvard', name: 'Kapitan Halvard', title: 'Dowódca Straży Północy', look: 'halvard', map: 'frost', x: 650, y: 1052, greeting: 'Mróz tu nie wybacza. Królowa Szronu zbudziła się w swojej cytadeli, a jej sługi sprowadzają na nas noc bez końca. Jeśli szukasz najtrudniejszej próby — znalazłeś ją.' },
  astrid: { id: 'astrid', name: 'Astrid', title: 'Kupiec Północnego Szlaku', look: 'astrid', map: 'frost', x: 868, y: 1050, role: 'merchant', shopTier: 4, greeting: 'Futra, mikstury i stal hartowana w mrozie. Na północy dobra cena to taka, która utrzyma cię przy życiu.' },
};

export const MAPS = {
  meadow: {
    id: 'meadow', index: 1, name: 'Złotobrzeg', region: 'Złote Brzegi', biome: 'meadow', level: [1, 5],
    desc: 'Słoneczne łąki, złote łany zbóż i wioska, w której zaczyna się każda legenda.',
    mobsBlurb: 'Szczury, gobliny, dziki, Król Dzików',
    tagline: 'Tam, gdzie zaczynają się legendy',
    icon: 'meadow', accent: '#e9bb63', accent2: '#62b98c', cardGrad: 'linear-gradient(140deg,#233b25,#766529 60%,#c8933e)',
    size: [2200, 1500], spawn: { x: 755, y: 898 }, hub: { x: 780, y: 812, r: 262 }, obelisk: { x: 790, y: 802 },
    paths: [
      [[770, 850], [610, 760], [490, 670], [432, 592]],
      [[800, 840], [1040, 760], [1240, 660], [1420, 604]],
      [[825, 855], [1040, 920], [1230, 1010], [1330, 1072]],
      [[730, 870], [600, 960], [450, 1030], [355, 1085]],
      [[840, 850], [1050, 860], [1280, 930], [1520, 1080], [1690, 1170]],
    ],
    buildings: [
      { type: 'townHall', x: 680, y: 652, col: { x: 586, y: 558, w: 188, h: 100 } },
      { type: 'merchantStall', x: 890, y: 698, col: { x: 828, y: 662, w: 124, h: 42 }, variant: 'meadow' },
      { type: 'hunterLodge', x: 585, y: 816, col: { x: 526, y: 760, w: 118, h: 62 } },
    ],
    zones: [
      { id: 'm_rats', name: 'Pola Żytnie', mob: 'rat', count: 7, x: 432, y: 588, r: 112, level: '1' },
      { id: 'm_goblins', name: 'Obozowisko Goblinów', mob: 'goblin', count: 7, x: 1430, y: 598, r: 128, level: '2–3' },
      { id: 'm_boars', name: 'Dzikie Ostępy', mob: 'boar', count: 6, x: 1330, y: 1075, r: 115, level: '4' },
      { id: 'm_boss', name: 'Legowisko Króla', mob: 'boarking', count: 1, x: 1705, y: 1180, r: 26, level: '5 · Elita' },
    ],
    heroes: ['Lyra', 'Dorn', 'Mira', 'Kael'],
  },
  forest: {
    id: 'forest', index: 2, name: 'Szeptlas', region: 'Szeptlas', biome: 'forest', level: [5, 10],
    desc: 'Ogromne drzewa, świecące grzyby i polany, na których szept lasu zamienia się w ryk.',
    mobsBlurb: 'Leśne wilki, pajęczyce, grzyboludy, Strażnik Gąszczu',
    tagline: 'Las, który pamięta twoje imię',
    icon: 'forest', accent: '#5fd6ae', accent2: '#b98cff', cardGrad: 'linear-gradient(140deg,#07201d,#0d4038 55%,#2f7a5c)',
    size: [2200, 1500], spawn: { x: 708, y: 1102 }, hub: { x: 720, y: 1015, r: 252 }, obelisk: { x: 770, y: 1012 },
    paths: [
      [[720, 1075], [600, 900], [500, 760], [448, 650]],
      [[745, 1000], [980, 955], [1150, 880], [1260, 760], [1390, 610], [1485, 545]],
      [[760, 1050], [1000, 1070], [1240, 1085], [1460, 1090]],
      [[790, 1010], [1000, 920], [1180, 850], [1350, 720], [1500, 730], [1680, 790]],
    ],
    buildings: [
      { type: 'pavilion', x: 640, y: 930, col: { x: 552, y: 862, w: 176, h: 76 } },
      { type: 'merchantStall', x: 882, y: 965, col: { x: 824, y: 932, w: 116, h: 40 }, variant: 'forest' },
    ],
    zones: [
      { id: 'f_wolves', name: 'Wilcze Ostępy', mob: 'wolf', count: 6, x: 448, y: 632, r: 125, level: '5–6' },
      { id: 'f_spiders', name: 'Jadowite Gniazdo', mob: 'spider', count: 6, x: 1490, y: 535, r: 120, level: '7' },
      { id: 'f_shrooms', name: 'Świetlista Polana', mob: 'mushroom', count: 6, x: 1470, y: 1092, r: 112, level: '8' },
      { id: 'f_boss', name: 'Serce Gąszczu', mob: 'forestGuardian', count: 1, x: 1710, y: 792, r: 24, level: '10 · Elita' },
    ],
    heroes: ['Nyx', 'Faelan', 'Borys', 'Iris'],
  },
  ash: {
    id: 'ash', index: 3, name: 'Popielne Wzgórza', region: 'Popielne Wzgórza', biome: 'ash', level: [9, 15],
    desc: 'Czarny bazalt, rzeki lawy i kuźnia, w której każda stal hartuje się we krwi ognia.',
    mobsBlurb: 'Popielne szkielety, ogniste chowańce, bazaltowe golemy, Ognisty Kolos',
    tagline: 'Ogień hartuje. Popiół pamięta.',
    icon: 'ash', accent: '#ff9248', accent2: '#ff5b3d', cardGrad: 'linear-gradient(140deg,#1a1012,#44201a 55%,#a3401e)',
    size: [2200, 1500], spawn: { x: 704, y: 1146 }, hub: { x: 720, y: 1052, r: 250 }, obelisk: { x: 766, y: 1060 },
    paths: [
      [[700, 1115], [600, 900], [498, 740], [448, 642]],
      [[760, 1040], [945, 985], [1045, 915], [1175, 838], [1320, 742], [1430, 672], [1480, 648]],
      [[780, 1080], [1020, 1105], [1260, 1120], [1420, 1118]],
      [[760, 1060], [1050, 1020], [1330, 980], [1570, 945], [1700, 925]],
    ],
    buildings: [
      { type: 'forge', x: 640, y: 968, col: { x: 558, y: 890, w: 166, h: 92 } },
      { type: 'merchantStall', x: 876, y: 980, col: { x: 820, y: 946, w: 116, h: 40 }, variant: 'ash' },
    ],
    zones: [
      { id: 'a_skels', name: 'Pustka Kości', mob: 'skeleton', count: 6, x: 445, y: 630, r: 120, level: '9–10' },
      { id: 'a_hounds', name: 'Żarzące Wąwozy', mob: 'cinderHound', count: 6, x: 1478, y: 640, r: 120, level: '11–12' },
      { id: 'a_golems', name: 'Bazaltowe Pole', mob: 'golem', count: 5, x: 1420, y: 1118, r: 108, level: '13–14' },
      { id: 'a_boss', name: 'Krater Kolosa', mob: 'cinderColossus', count: 1, x: 1715, y: 918, r: 26, level: '15 · Elita' },
    ],
    heroes: ['Ragnar', 'Vesper', 'Tobiasz', 'Astra'],
  },
  frost: {
    id: 'frost', index: 4, name: 'Lodowa Grań', region: 'Lodowa Grań', biome: 'frost', level: [14, 20],
    desc: 'Śnieżne granie, zamarznięte jezioro i cytadela, w której tron objęła Królowa Szronu.',
    mobsBlurb: 'Lodowe wilki, kryształowe olbrzymy, widma zimy, Królowa Szronu',
    tagline: 'Tam, gdzie kończy się każda pieśń',
    icon: 'frost', accent: '#8ed8ff', accent2: '#b49bff', cardGrad: 'linear-gradient(140deg,#101d35,#274b72 55%,#7ea8cd)',
    size: [2200, 1500], spawn: { x: 700, y: 1164 }, hub: { x: 730, y: 1070, r: 255 }, obelisk: { x: 766, y: 1076 },
    paths: [
      [[700, 1130], [600, 900], [490, 750], [428, 650]],
      [[760, 1060], [980, 995], [1175, 760], [1380, 640], [1570, 592]],
      [[760, 1080], [960, 1140], [1180, 820], [1330, 610], [1500, 550]],
      [[760, 1100], [1020, 1110], [1280, 1050], [1490, 1090], [1700, 1130]],
    ],
    buildings: [
      { type: 'longhouse', x: 650, y: 984, col: { x: 554, y: 900, w: 194, h: 98 } },
      { type: 'merchantStall', x: 876, y: 990, col: { x: 820, y: 955, w: 116, h: 40 }, variant: 'frost' },
    ],
    zones: [
      { id: 'i_wolves', name: 'Wilcza Zamieć', mob: 'frostwolf', count: 6, x: 428, y: 640, r: 122, level: '14–15' },
      { id: 'i_giants', name: 'Kryształowa Grań', mob: 'icegiant', count: 5, x: 1565, y: 585, r: 118, level: '16–17' },
      { id: 'i_wraiths', name: 'Aleja Widm', mob: 'wraith', count: 5, x: 1140, y: 540, r: 112, level: '17–18' },
      { id: 'i_boss', name: 'Tron Szronu', mob: 'frostqueen', count: 1, x: 1715, y: 1120, r: 26, level: '20 · Elita' },
    ],
    heroes: ['Sigrun', 'Eir', 'Mroczny', 'Lena'],
  },
};

export const MAP_ORDER = ['meadow', 'forest', 'ash', 'frost'];

export const WORLD_CHAT = [
  ['Świat', 'Lyra', 'Ktoś chętny na Królową Szronu? Brakuje jednego DPS-a.'],
  ['Handel', 'Kruk', 'Sprzedam wielkie mikstury, ceny niższe niż u Astrid!'],
  ['Świat', 'Dorn', 'Gdzie respi się Ognisty Kolos? Krążę po kraterze i nic.'],
  ['Gildia', 'Mira', '<Astral> rekrutuje od 5 poziomu. Pisz na priv!'],
  ['Świat', 'Faelan', 'Szeptlas nocą wygląda obłędnie. Polecam pochodnię.'],
  ['Handel', 'Vesper', 'Kupię bazaltowe serca, płacę złotem.'],
  ['Świat', 'Sigrun', 'Uwaga na szarże Króla Dzików — lepiej nie stać przed nim.'],
  ['Gildia', 'Ragnar', 'Kuźnia w Popielnych Wzgórzach otwarta. Wbijajcie z rudą.'],
  ['Świat', 'Iris', 'Nowy sezon, nowe legendy. Miłego expienia!'],
  ['Handel', 'Tobiasz', 'Amulet Łowcy na wymianę za odłamki lodu.'],
];
