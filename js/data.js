// ---------------------------------------------------------------------------
// Rybna Przystań — dane gry, łowiska, ryby, ulepszenia, sklep, skille i zadania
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
    id: 'reeds', name: 'Trzcinowy Brzeg', short: 'Trzciny', climate: 'Poranna mgła', mult: 4.5, cost: 2400,
    tagline: 'Mgliste rozlewiska pełne lina i królewskich karpi.',
    art: 'linear-gradient(135deg,#164a4c 0%,#589c82 50%,#f3dfa4 100%)',
    accent: '#a9e5a0',
  },
  {
    id: 'reef', name: 'Koralowa Rafa', short: 'Rafa', climate: 'Słoneczny zenit', mult: 24, cost: 65000,
    tagline: 'Turkusowa woda, palmy i ryby jak z pocztówki.',
    art: 'linear-gradient(135deg,#0b6fb8 0%,#35c3da 55%,#ffe6b0 100%)',
    accent: '#67e8df',
  },
  {
    id: 'deep', name: 'Głębina Latarnika', short: 'Głębina', climate: 'Księżycowa noc', mult: 150, cost: 2200000,
    tagline: 'Nocne wody pod latarnią. Tu żyją prawdziwe legendy.',
    art: 'linear-gradient(135deg,#080d2c 0%,#252765 52%,#765086 100%)',
    accent: '#9db8ff',
  },
  {
    id: 'ice', name: 'Lodowa Toń', short: 'Lód', climate: 'Zorza polarna', mult: 1000, cost: 80000000,
    tagline: 'Krystaliczny lód, zorza i ryby szybsze niż światło.',
    art: 'linear-gradient(135deg,#061632 0%,#0f5269 48%,#62f0c2 100%)',
    accent: '#7ff5d4',
  },
  {
    id: 'volcano', name: 'Wulkaniczna Laguna', short: 'Wulkan', climate: 'Ognisty zmierzch', mult: 6500, cost: 2500000000,
    tagline: 'Morze lawy i popiołu. Dla tych, którzy widzieli już wszystko.',
    art: 'linear-gradient(135deg,#190a2d 0%,#8a2148 52%,#ff7c3d 100%)',
    accent: '#ff9450',
  },
  {
    id: 'crystal', name: 'Kryształowa Grota', short: 'Grota', climate: 'Lodowa poświata', mult: 42000, cost: 75000000000,
    tagline: 'Podziemne jezioro wśród świecących kryształów. Miejsce dla cierpliwych.',
    art: 'linear-gradient(135deg,#0c1a3d 0%,#2a2f87 50%,#63e6f2 100%)',
    accent: '#8ef7ff',
  },
  {
    id: 'swamp', name: 'Bagno Świetlików', short: 'Bagno', climate: 'Mglisty zmierzch', mult: 280000, cost: 3200000000000,
    tagline: 'Księżyc, mgła i tysiące świetlików nad czarną wodą.',
    art: 'linear-gradient(135deg,#0c1f1d 0%,#35513f 50%,#d9c56a 100%)',
    accent: '#d8ff8a',
  },
  {
    id: 'mirror', name: 'Lustrzane Morze', short: 'Lustra', climate: 'Srebrny świt', mult: 1900000, cost: 150000000000000,
    tagline: 'Tafla wody gładka jak szkło odbija każde światło.',
    art: 'linear-gradient(135deg,#22314f 0%,#b88aa8 52%,#ffe2b8 100%)',
    accent: '#ffe6c7',
  },
  {
    id: 'starlight', name: 'Gwiezdne Wrota', short: 'Gwiazdy', climate: 'Kosmiczna zorza', mult: 14000000, cost: 8500000000000000,
    tagline: 'Kraniec świata, gdzie woda płynie wprost w gwiazdy.',
    art: 'linear-gradient(135deg,#120a3d 0%,#5a2390 50%,#4be0e8 100%)',
    accent: '#ffd5ff',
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

  // 6 — Kryształowa Grota
  { id: 'krysztalek', zone: 6, name: 'Kryształek Jaskiniowy', rarity: 1, base: 20, w: [0.08, 0.6], shape: 'sleek', pattern: 'crystal',
    colors: { top: '#2a5e9e', mid: '#7bd7ef', belly: '#f2ffff', fin: '#9a7cff', accent: '#ffffff' }, desc: 'Maleńki mieszkaniec podziemnego jeziora. Jego łuski załamują światło jak pryzmat.' },
  { id: 'jaskiniowiec', zone: 6, name: 'Jaskiniowiec Ślepy', rarity: 1, base: 28, w: [0.3, 3.2], shape: 'catfish', pattern: 'none',
    colors: { top: '#4d4f7a', mid: '#9b9cc4', belly: '#f1e6ef', fin: '#7a6ca8', accent: '#ffd9a8' }, desc: 'Nie potrzebuje oczu — czuje każdy ruch wody czułkami.' },
  { id: 'opalek', zone: 6, name: 'Opalowa Płotwa', rarity: 2, base: 56, w: [0.2, 2.4], shape: 'round', pattern: 'shine',
    colors: { top: '#c06ab5', mid: '#f2b5df', belly: '#fff4fb', fin: '#7fd8ff', accent: '#ffffff' }, desc: 'Mieni się różem, błękitem i zielenią, zależnie od kąta padania światła.' },
  { id: 'geoda', zone: 6, name: 'Geodowy Żarłacz', rarity: 3, base: 96, w: [4, 38], shape: 'shark', pattern: 'crystal',
    colors: { top: '#273c7a', mid: '#5f82d9', belly: '#dff8ff', fin: '#9d6bff', accent: '#b9f6ff' }, desc: 'Na jego grzbiecie rosną ostre kryształy. Lepiej nie głaskać.' },
  { id: 'diament', zone: 6, name: 'Diamentowy Lewiatan', rarity: 4, base: 190, w: [40, 420], shape: 'whale', pattern: 'crystal',
    colors: { top: '#355a9e', mid: '#a7d9ff', belly: '#ffffff', fin: '#b69cff', accent: '#ffffff' }, desc: 'Najtwardszy mieszkaniec groty. Ponoć jego łuski są warte fortunę.' },

  // 7 — Bagno Świetlików
  { id: 'bagiennik', zone: 7, name: 'Bagiennik', rarity: 1, base: 22, w: [0.3, 2.6], shape: 'bass', pattern: 'spotsfew',
    colors: { top: '#2e4a2d', mid: '#748b42', belly: '#e9e0a6', fin: '#8c5c34', accent: '#3a321c' }, desc: 'Mrukliwy strażnik trzcin. Wodzi się po bagnie od setek lat.' },
  { id: 'swietlik', zone: 7, name: 'Świetlik Bagienny', rarity: 1, base: 30, w: [0.1, 0.8], shape: 'sleek', pattern: 'glowdots',
    colors: { top: '#143a34', mid: '#3f7f5c', belly: '#e5ffcf', fin: '#5b6b3a', accent: '#e8ff7a' }, desc: 'W ciemności wygląda jak unosząca się iskra. Łapie się je garściami.' },
  { id: 'zolwik', zone: 7, name: 'Żółw Bagienny', rarity: 2, base: 62, w: [1, 12], shape: 'round', pattern: 'scales',
    colors: { top: '#4a4c2a', mid: '#8f8d4d', belly: '#d9d2a0', fin: '#6d5a35', accent: '#d7c36a' }, desc: 'Powolny, ale pancerny. Na bagnie nikt nie ma odwagi go zaczepić.' },
  { id: 'sum_bagienny', zone: 7, name: 'Sum Bagienny', rarity: 3, base: 110, w: [8, 65], shape: 'catfish', pattern: 'spots',
    colors: { top: '#232a1c', mid: '#5c6b3c', belly: '#d8d2a0', fin: '#4a3e24', accent: '#b7d36a' }, desc: 'Wąsy ma dłuższe niż niejeden wędkarz. Mieszka w najgłębszej toni.' },
  { id: 'wieszczka', zone: 7, name: 'Wieszczka Bagienna', rarity: 4, base: 220, w: [3, 28], shape: 'angler', pattern: 'glowdots',
    colors: { top: '#2a1b3d', mid: '#5e4a6b', belly: '#d3e0a5', fin: '#3f3a2a', accent: '#c8ff6a' }, desc: 'Jej latarnia przyzywa zabłąkanych wędkarzy. Ci, którzy wracają, mówią o niej szeptem.' },

  // 8 — Lustrzane Morze
  { id: 'srebrnik', zone: 8, name: 'Srebrnik Zwierciadlany', rarity: 1, base: 24, w: [0.15, 1.2], shape: 'sleek', pattern: 'shine',
    colors: { top: '#6f8298', mid: '#d6e2ec', belly: '#ffffff', fin: '#b8c6d8', accent: '#ffffff' }, desc: 'Jego ciało odbija niebo tak dokładnie, że trudno go dostrzec.' },
  { id: 'szklanka', zone: 8, name: 'Szklana Płotka', rarity: 1, base: 32, w: [0.2, 1.8], shape: 'round', pattern: 'crystal',
    colors: { top: '#7fb6cf', mid: '#d8f2fb', belly: '#ffffff', fin: '#ffd3b0', accent: '#ffffff' }, desc: 'Przezroczysta jak szkło. Widać przez nią dno morza.' },
  { id: 'zorzanka', zone: 8, name: 'Zorzanka Poranna', rarity: 2, base: 68, w: [0.4, 4], shape: 'angel', pattern: 'aurora',
    colors: { top: '#d18ab8', mid: '#ffe2d3', belly: '#ffffff', fin: '#ffd078', accent: '#8fe8ff' }, desc: 'Pojawia się tylko o świcie, gdy niebo i woda stają się jednym.' },
  { id: 'lustrzan', zone: 8, name: 'Lustrzany Żagiel', rarity: 3, base: 120, w: [3, 22], shape: 'angel', pattern: 'angel',
    colors: { top: '#4c6d9e', mid: '#c6d9ee', belly: '#ffffff', fin: '#ffcf7a', accent: '#3f5f92' }, desc: 'Wysoki jak żagiel i równie dumny. Jego cień na wodzie wygląda jak drugi żaglowiec.' },
  { id: 'przewodnik', zone: 8, name: 'Przewodnik Światła', rarity: 4, base: 240, w: [60, 380], shape: 'whale', pattern: 'aurora',
    colors: { top: '#7a97b8', mid: '#ffe7c9', belly: '#ffffff', fin: '#ffd27a', accent: '#8fe8ff' }, desc: 'Świeci własnym blaskiem i prowadzi zagubione łodzie do brzegu.' },

  // 9 — Gwiezdne Wrota
  { id: 'gwiezdzik', zone: 9, name: 'Gwiezdzik', rarity: 1, base: 26, w: [0.05, 0.4], shape: 'sleek', pattern: 'glowdots',
    colors: { top: '#1b1f5e', mid: '#4c58b8', belly: '#dfe6ff', fin: '#ffcf6a', accent: '#ffe48a' }, desc: 'Drobinka światła u progu wrót. Podobno spadła prosto z gwiazdozbioru.' },
  { id: 'meteor', zone: 9, name: 'Meteorowa Makrela', rarity: 1, base: 34, w: [0.8, 5.5], shape: 'tuna', pattern: 'tiger',
    colors: { top: '#2a1745', mid: '#8b2f65', belly: '#ffd9b8', fin: '#ff9e4d', accent: '#ffe17d' }, desc: 'Zostawia za sobą ognisty ślad, który gaśnie dopiero nad ranem.' },
  { id: 'nebula', zone: 9, name: 'Nebulowa Manta', rarity: 2, base: 74, w: [6, 42], shape: 'ray', pattern: 'none',
    colors: { top: '#3b2a8c', mid: '#b04ad1', belly: '#ffd4f4', fin: '#ff8fd0', accent: '#8ff7ff' }, desc: 'Na jej płetwach malują się całe galaktyki. Płynie bezszelestnie przez kosmiczną wodę.' },
  { id: 'kometa', zone: 9, name: 'Kometa Głębin', rarity: 3, base: 130, w: [10, 95], shape: 'shark', pattern: 'aurora',
    colors: { top: '#171b4a', mid: '#3a6fb5', belly: '#e7f7ff', fin: '#ffd06a', accent: '#7ff0ff' }, desc: 'Pędzi przez wodę jak kometa, zostawiając za sobą świetlisty ogon.' },
  { id: 'astral', zone: 9, name: 'Astralny Lewiatan', rarity: 4, base: 260, w: [120, 700], shape: 'whale', pattern: 'aurora',
    colors: { top: '#2a1b6e', mid: '#7a4fd0', belly: '#f4e9ff', fin: '#6ff0d6', accent: '#ffe38a' }, desc: 'Najstarsza istota w tych wodach. Mówi się, że jest zbudowana z czystego światła gwiazd.' },
];

export const SPECIES_BY_ID = Object.fromEntries(SPECIES.map((s) => [s.id, s]));
export const SPECIES_BY_ZONE = ZONES.map((_, i) => SPECIES.filter((s) => s.zone === i));

export const UPGRADES = [
  { id: 'rod', name: 'Wędka', tag: 'Wartość ryb', color: 'amber',
    desc: 'Każdy poziom zwiększa wartość złowionych ryb o 42%.', baseCost: 35, costRate: 1.72 },
  { id: 'bait', name: 'Przynęta', tag: 'Szybkość połowu', color: 'rose',
    desc: 'Skraca czas oczekiwania na branie (min. 0,45 s).', baseCost: 55, costRate: 1.82 },
  { id: 'net', name: 'Sieć', tag: 'Dodatkowa ryba', color: 'teal',
    desc: 'Zwiększa szansę na drugą rybę w każdym połowie (maks. 75%).', baseCost: 130, costRate: 1.9 },
  { id: 'luck', name: 'Szczęście', tag: 'Rzadkie okazy', color: 'violet',
    desc: 'Zwiększa szansę na rzadkie ryby oraz na złote rybki (+0,25% za poziom).', baseCost: 340, costRate: 2.06 },
  { id: 'sonar', name: 'Sonar', tag: 'Doświadczenie', icon: 'i-waves', color: 'teal',
    desc: 'Zwiększa zdobywane doświadczenie o 8% za każdy poziom.', baseCost: 260, costRate: 1.86 },
  { id: 'trophy', name: 'Gablota trofeów', tag: 'Rzadkie okazy', icon: 'i-star', color: 'amber',
    desc: 'Zwiększa wartość rzadkich ryb (3★ i 4★) o 25% za każdy poziom.', baseCost: 480, costRate: 1.95 },
  { id: 'collector', name: 'Kolekcjoner', tag: 'Atlas', icon: 'i-book', color: 'violet',
    desc: 'Każdy odkryty gatunek daje +1% wartości ryb za poziom.', baseCost: 900, costRate: 2.05 },
  { id: 'rhythm', name: 'Rytm zarzutów', tag: 'Przerwa', icon: 'i-clock', color: 'rose',
    desc: 'Skraca przerwę między połowami o 0,02 s za poziom (min. 0,20 s).', baseCost: 340, costRate: 1.92 },
];

export const UPGRADE_BY_ID = Object.fromEntries(UPGRADES.map((u) => [u.id, u]));

export const AMULETS = [
  { id: 'doubleCoins', name: 'Podwójne monety', desc: 'Monety z połowów ×2', duration: 120, cost: 2 },
  { id: 'doubleCatch', name: 'Podwójny połów', desc: 'Każdy połów daje o jedną rybę więcej', duration: 60, cost: 3 },
];

// ------------------------------------------------------------------ SKLEP
// Stały sprzęt — każdy tier kupuje się raz i działa na zawsze (również po prestiżu).
export const SHOP_GEAR = [
  {
    id: 'shopRod', name: 'Wędka z pracowni', icon: 'i-rod', color: 'amber',
    desc: 'Stały mnożnik wartości wszystkich ryb.',
    tiers: [
      { name: 'Bambusowa', cost: 0, valueMult: 1 },
      { name: 'Szklane włókno', cost: 900, valueMult: 1.4 },
      { name: 'Karbonowa', cost: 14000, valueMult: 1.95 },
      { name: 'Tytanowa', cost: 420000, valueMult: 2.75 },
      { name: 'Kryształowa', cost: 32000000, valueMult: 3.9 },
      { name: 'Gwiezdna', cost: 2400000000, valueMult: 5.5 },
      { name: 'Prastara', cost: 180000000000, valueMult: 8.2 },
      { name: 'Boska', cost: 2500000000000000, valueMult: 13 },
    ],
  },
  {
    id: 'reel', name: 'Kołowrotek', icon: 'i-gear', color: 'teal',
    desc: 'Skraca czas każdego zarzutu.',
    tiers: [
      { name: 'Mosiężny', cost: 0, castMult: 1 },
      { name: 'Stalowy', cost: 1600, castMult: 0.93 },
      { name: 'Precyzyjny', cost: 28000, castMult: 0.86 },
      { name: 'Karbonowy', cost: 700000, castMult: 0.8 },
      { name: 'Tytanowy', cost: 45000000, castMult: 0.74 },
      { name: 'Kwantowy', cost: 3200000000, castMult: 0.68 },
      { name: 'Gwiezdny', cost: 260000000000, castMult: 0.62 },
    ],
  },
  {
    id: 'line', name: 'Żyłka', icon: 'i-net', color: 'rose',
    desc: 'Dodatkowa szansa na drugą rybę w zarzucie.',
    tiers: [
      { name: 'Konopna', cost: 0, extraFish: 0 },
      { name: 'Nylonowa', cost: 1100, extraFish: 0.02 },
      { name: 'Fluorocarbon', cost: 22000, extraFish: 0.04 },
      { name: 'Plecionka', cost: 520000, extraFish: 0.07 },
      { name: 'Kevlarowa', cost: 30000000, extraFish: 0.10 },
      { name: 'Kosmiczna', cost: 2200000000, extraFish: 0.14 },
    ],
  },
  {
    id: 'cooler', name: 'Chłodnia', icon: 'i-clock', color: 'violet',
    desc: 'Wydłuża dochód offline i poprawia jego wydajność.',
    tiers: [
      { name: 'Torba z lodem', cost: 0, offlineHours: 8, offlineEff: 0.55 },
      { name: 'Skrzynia chłodnicza', cost: 3500, offlineHours: 12, offlineEff: 0.62 },
      { name: 'Chłodnia', cost: 90000, offlineHours: 18, offlineEff: 0.72 },
      { name: 'Lodowa piwnica', cost: 6000000, offlineHours: 24, offlineEff: 0.84 },
      { name: 'Kriokomora', cost: 800000000, offlineHours: 36, offlineEff: 1.0 },
    ],
  },
  {
    id: 'baitbox', name: 'Pudełko przynęt', icon: 'i-bait', color: 'rose',
    desc: 'Dokłada darmowe zarzuty do każdego pakietu przynęt.',
    tiers: [
      { name: 'Blaszane', cost: 0, baitCasts: 0 },
      { name: 'Drewniane', cost: 2500, baitCasts: 2 },
      { name: 'Korkowe', cost: 18000, baitCasts: 4 },
      { name: 'Kadłubowe', cost: 2600000, baitCasts: 6 },
      { name: 'Mosiężne', cost: 150000000, baitCasts: 8 },
      { name: 'Kryształowe', cost: 9000000000, baitCasts: 10 },
      { name: 'Gwiezdne', cost: 600000000000, baitCasts: 14 },
    ],
  },
  {
    id: 'lantern', name: 'Latarnia', icon: 'i-fire', color: 'amber',
    desc: 'Zwiększa szansę na rzadkie ryby w każdym łowisku.',
    tiers: [
      { name: 'Świeczka', cost: 0, rareWeight: 1 },
      { name: 'Naftowa', cost: 2200, rareWeight: 1.08 },
      { name: 'Sztormowa', cost: 24000, rareWeight: 1.16 },
      { name: 'Karbidowa', cost: 4500000, rareWeight: 1.26 },
      { name: 'Kwarcowa', cost: 250000000, rareWeight: 1.38 },
      { name: 'Pryzmatyczna', cost: 12000000000, rareWeight: 1.52 },
      { name: 'Gwiezdna', cost: 800000000000, rareWeight: 1.7 },
    ],
  },
  {
    id: 'journal', name: 'Dziennik okrętowy', icon: 'i-book', color: 'teal',
    desc: 'Zwiększa zdobywane doświadczenie i przyspiesza awanse.',
    tiers: [
      { name: 'Notatnik', cost: 0, xpMult: 1 },
      { name: 'Zeszyt', cost: 1800, xpMult: 1.15 },
      { name: 'Dziennik', cost: 16000, xpMult: 1.3 },
      { name: 'Kronika', cost: 1800000, xpMult: 1.5 },
      { name: 'Księga', cost: 65000000, xpMult: 1.75 },
      { name: 'Atlas gwiezdny', cost: 4000000000, xpMult: 2.05 },
    ],
  },
];

export const SHOP_GEAR_BY_ID = Object.fromEntries(SHOP_GEAR.map((g) => [g.id, g]));

// Przynęty — jednorazowe pakiety na określoną liczbę zarzutów.
export const BAIT_PACKS = [
  { id: 'worms', name: 'Czerwone robaki', icon: 'i-bait', color: 'rose', cost: 180, currency: 'coins', casts: 12, valueMult: 1.3, desc: '+30% wartości ryb' },
  { id: 'shiny', name: 'Błyszcząca przynęta', icon: 'i-spark', color: 'amber', cost: 900, currency: 'coins', casts: 10, rareMult: 1.45, desc: '+45% szansy na rzadkie ryby' },
  { id: 'feast', name: 'Uczta głębin', icon: 'i-fire', color: 'teal', cost: 16000, currency: 'coins', casts: 10, valueMult: 1.65, rareMult: 1.25, desc: '+65% wartości i +25% rzadkich ryb' },
  { id: 'abyss', name: 'Wabik z otchłani', icon: 'i-moon', color: 'violet', cost: 2500000000, currency: 'coins', casts: 15, valueMult: 2.2, rareMult: 1.4, desc: '+120% wartości i +40% rzadkich ryb' },
  { id: 'gold', name: 'Złocista mucha', icon: 'i-star', color: 'amber', cost: 3, currency: 'pearls', casts: 15, goldenAdd: 0.003, desc: '+0,3% szansy na złotą rybkę' },
  { id: 'cosmic', name: 'Przynęta z gwiazd', icon: 'i-spark', color: 'violet', cost: 35, currency: 'pearls', casts: 15, valueMult: 2.5, rareMult: 1.5, desc: '+150% wartości i +50% rzadkich ryb' },
  { id: 'honey', name: 'Miodowa przynęta', icon: 'i-star', color: 'amber', cost: 5200, currency: 'coins', casts: 12, valueMult: 1.45, rareMult: 1.12, desc: '+45% wartości i +12% rzadkich ryb' },
  { id: 'storm', name: 'Przynęta burzowa', icon: 'i-waves', color: 'teal', cost: 160000, currency: 'coins', casts: 12, valueMult: 1.55, goldenAdd: 0.0012, desc: '+55% wartości i +0,12% szansy na złotą rybkę' },
  { id: 'dragon', name: 'Smocza przynęta', icon: 'i-fire', color: 'rose', cost: 60000000, currency: 'coins', casts: 15, valueMult: 1.9, rareMult: 1.35, desc: '+90% wartości i +35% rzadkich ryb' },
  { id: 'sun', name: 'Przynęta słońca', icon: 'i-spark', color: 'amber', cost: 8, currency: 'pearls', casts: 18, valueMult: 2.0, rareMult: 1.4, goldenAdd: 0.0015, desc: '+100% wartości, +40% rzadkich ryb i +0,15% złotych' },
  { id: 'void', name: 'Przynęta próżni', icon: 'i-moon', color: 'violet', cost: 80, currency: 'pearls', casts: 25, valueMult: 3.2, rareMult: 1.8, goldenAdd: 0.003, desc: '+220% wartości, +80% rzadkich ryb i +0,3% złotych' },
  { id: 'royal', name: 'Królewska przynęta', icon: 'i-crown', color: 'amber', cost: 14, currency: 'gems', casts: 20, valueMult: 2.2, rareMult: 1.5, desc: '+120% wartości i +50% rzadkich ryb' },
  { id: 'celestial', name: 'Boska przynęta', icon: 'i-gem', color: 'violet', cost: 30, currency: 'gems', casts: 25, valueMult: 3.0, rareMult: 2.0, goldenAdd: 0.003, desc: '+200% wartości, +100% rzadkich ryb i +0,3% złotych' },
];

export const BAIT_BY_ID = Object.fromEntries(BAIT_PACKS.map((b) => [b.id, b]));

// ------------------------------------------------------------------ GEMY
// Pakiety gemów kupowane za prawdziwe pieniądze (płatność obsługuje js/payments.js).
export const GEM_PACKS = [
  { id: 'gems_80', name: 'Sakiewka', base: 80, bonus: 0, firstBonus: 80, price: 4.99, priceLabel: '4,99 zł', color: 'teal' },
  { id: 'gems_240', name: 'Skrzynka', base: 240, bonus: 24, firstBonus: 240, price: 12.99, priceLabel: '12,99 zł', color: 'teal' },
  { id: 'gems_650', name: 'Kufer', base: 650, bonus: 90, firstBonus: 650, price: 29.99, priceLabel: '29,99 zł', color: 'violet' },
  { id: 'gems_1400', name: 'Skarbiec', base: 1400, bonus: 280, firstBonus: 1400, price: 49.99, priceLabel: '49,99 zł', color: 'amber', badge: 'Najpopularniejszy' },
  { id: 'gems_3000', name: 'Bursztynowa komnata', base: 3000, bonus: 750, firstBonus: 3000, price: 99.99, priceLabel: '99,99 zł', color: 'amber' },
  { id: 'gems_7500', name: 'Gwiezdny zapas', base: 7500, bonus: 2250, firstBonus: 7500, price: 199.99, priceLabel: '199,99 zł', color: 'violet', badge: 'Najlepsza wartość' },
];

export const GEM_PACK_BY_ID = Object.fromEntries(GEM_PACKS.map((p) => [p.id, p]));

// Oferty w sklepie za gemy (jednorazowe zużycie waluty).
export const GEM_OFFERS = [
  { id: 'chest', name: 'Skrzynia skarbów', icon: 'i-chest', color: 'teal', cost: 35, desc: 'Monety, perły, booster lub przynęta. Zawsze coś w środku!' },
  { id: 'royalChest', name: 'Królewska skrzynia', icon: 'i-crown', color: 'amber', cost: 120, desc: 'Gwarantowane perły i monety oraz szansa na gemy, booster i przynętę premium.' },
  { id: 'boostGold', name: 'Amulet ×2 monet', icon: 'i-star', color: 'amber', cost: 20, desc: 'Podwaja monety z połowów na 10 minut.' },
  { id: 'boostCatch', name: 'Amulet +1 ryba', icon: 'i-hook', color: 'teal', cost: 30, desc: 'Każdy połów daje dodatkową rybę przez 5 minut.' },
];

export const GEM_OFFER_BY_ID = Object.fromEntries(GEM_OFFERS.map((o) => [o.id, o]));

// Stałe ulepszenia kupowane za gemy — zostają na zawsze (także po nowym rejsie).
export const GEM_PERKS = [
  { id: 'compass', name: 'Złoty kompas', icon: 'i-compass', color: 'amber', cost: 220, desc: '+15% monet z połowów i dochodu offline.' },
  { id: 'net', name: 'Srebrna sieć', icon: 'i-net', color: 'teal', cost: 160, desc: '+5% szansy na dodatkową rybę w każdym zarzucie.' },
  { id: 'trophy', name: 'Kryształowa gablota', icon: 'i-star', color: 'violet', cost: 180, desc: '+20% wartości rzadkich ryb (3★ i 4★).' },
  { id: 'cooler', name: 'Kocioł czasu', icon: 'i-clock', color: 'rose', cost: 140, desc: '+2 godz. limitu offline i +10% wydajności offline.' },
];

export const GEM_PERK_BY_ID = Object.fromEntries(GEM_PERKS.map((p) => [p.id, p]));

// Codzienna nagroda — 7-dniowy cykl, nagroda za kolejny dzień.
export const DAILY_REWARDS = [
  { day: 1, gems: 10, label: '10 gemów' },
  { day: 2, coinsSec: 900, label: '15 min monet' },
  { day: 3, pearls: 2, label: '2 perły' },
  { day: 4, gems: 25, label: '25 gemów' },
  { day: 5, boost: { id: 'doubleCatch', duration: 300 }, label: '+1 ryba · 5 min' },
  { day: 6, gems: 35, pearls: 2, label: '35 gemów + 2 perły' },
  { day: 7, gems: 60, chest: 'royal', label: '60 gemów + skrzynia' },
];

// ------------------------------------------------------------------ SKILLE
export const SKILLS = [
  { id: 'eye', name: 'Wprawne oko', icon: 'i-star', color: 'amber', max: 10, desc: '+5% wartości ryb za każdą rangę.' },
  { id: 'patience', name: 'Cierpliwość', icon: 'i-clock', color: 'teal', max: 8, desc: '-3% czasu brania za każdą rangę.' },
  { id: 'hook', name: 'Podwójny haczyk', icon: 'i-hook', color: 'rose', max: 10, desc: '+1,5% szansy na dodatkową rybę za każdą rangę.' },
  { id: 'hunter', name: 'Łowca okazów', icon: 'i-fire', color: 'violet', max: 8, desc: '+8% szansy na rzadkie ryby za każdą rangę.' },
  { id: 'gold', name: 'Złoty dotyk', icon: 'i-spark', color: 'amber', max: 10, desc: '+0,04% szansy na złotą rybkę za każdą rangę.' },
  { id: 'baitmaster', name: 'Mistrz przynęty', icon: 'i-bait', color: 'rose', max: 5, desc: '+10% siły przynęt za każdą rangę.' },
  { id: 'merchant', name: 'Zmysł handlowy', icon: 'i-compass', color: 'teal', max: 6, desc: '+8% monet z zadań i +8% dochodu offline za każdą rangę.' },
  { id: 'scholar', name: 'Uczony', icon: 'i-book', color: 'teal', max: 6, desc: '+8% doświadczenia za każdą rangę.' },
  { id: 'treasure', name: 'Łowca skarbów', icon: 'i-fire', color: 'amber', max: 8, desc: '+8% wartości rzadkich ryb za każdą rangę.' },
  { id: 'collector', name: 'Kolekcjoner', icon: 'i-compass', color: 'violet', max: 5, desc: '+0,5% wartości ryb za każdy odkryty gatunek i rangę.' },
  { id: 'swift', name: 'Szybka ręka', icon: 'i-clock', color: 'rose', max: 5, desc: '-0,02 s przerwy między zarzutami za każdą rangę.' },
  { id: 'pearlhunter', name: 'Łowca pereł', icon: 'i-spark', color: 'teal', max: 5, desc: '+4% szansy na dodatkową perłę z rzadkiej ryby za każdą rangę.' },
];

export const SKILL_BY_ID = Object.fromEntries(SKILLS.map((s) => [s.id, s]));

export function skillCost(rank) {
  return 1 + Math.floor(rank / 4);
}

export function skillTotalSpent(rank) {
  let total = 0;
  for (let r = 0; r < rank; r++) total += skillCost(r);
  return total;
}

export const RESPEC_COST = 3;

// ------------------------------------------------------------------ ZADANIA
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
  { type: 'species', target: 25, title: 'Kolekcjoner głębin', text: 'Zbierz 25 gatunków w atlasie', reward: { pearls: 5 } },
  { type: 'zone', target: 8, title: 'Za siódmą górą', text: 'Odblokuj łącznie 8 łowisk', reward: { coins: 5000000000 } },
  { type: 'fish', target: 4000, title: 'Przemysł przystani', text: 'Złów 4000 ryb', reward: { pearls: 10 } },
  { type: 'earned', target: 1000000000, title: 'Miliarderzy wód', text: 'Zarób 1 000 000 000 monet', reward: { pearls: 15 } },
  { type: 'species', target: 40, title: 'Strażnik atlasu', text: 'Zbierz 40 gatunków w atlasie', reward: { coins: 5000000000000 } },
  { type: 'zone', target: 10, title: 'Władca dziesięciu łowisk', text: 'Odblokuj wszystkie 10 łowisk', reward: { pearls: 30 } },
  { type: 'species', target: 50, title: 'Legenda wszystkich wód', text: 'Zbierz wszystkie 50 gatunków', reward: { pearls: 50 } },
  { type: 'upgrades', target: 30, title: 'Warsztat mistrza', text: 'Kup 30 poziomów ulepszeń', reward: { coins: 20000000000 } },
  { type: 'rare', target: 15, title: 'Poławiacz okazów', text: 'Złów 15 rzadkich ryb', reward: { pearls: 8 } },
  { type: 'golden', target: 6, title: 'Złota kolekcja', text: 'Złów 6 złotych rybek', reward: { pearls: 10 } },
  { type: 'fish', target: 10000, title: 'Przemysł oceaniczny', text: 'Złów 10 000 ryb', reward: { coins: 5000000000000 } },
  { type: 'earned', target: 1000000000000, title: 'Władca mórz', text: 'Zarób 1 bln monet', reward: { pearls: 30 } },
  { type: 'golden', target: 15, title: 'Aura złota', text: 'Złów 15 złotych rybek', reward: { coins: 900000000000000 } },
  { type: 'fish', target: 40000, title: 'Wieczna przystań', text: 'Złów 40 000 ryb', reward: { pearls: 60 } },
  { type: 'earned', target: 1000000000000000, title: 'Mit przystani', text: 'Zarób 1 bld monet', reward: { pearls: 100 } },
];

export const PRESTIGE = {
  threshold: 500000,
  starBonus: 0.1,
  starsFor(earned) {
    if (earned < this.threshold) return 0;
    return Math.floor(3 * Math.sqrt(earned / this.threshold));
  },
};

export const XP_BASE = 100;
export const XP_RATE = 1.34;
export const LEVEL_BONUS = 0.04;
export const MAX_NET_LEVEL = 16;
export const MIN_CAST_TIME = 0.45;
export const MIN_REST_TIME = 0.20;
export const MAX_RHYTHM_LEVEL = 13;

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
