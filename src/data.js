// All content definitions for WYSPA ŚWIT. Original world, story and names.

export const GAME_TITLE = 'WYSPA ŚWIT';
export const SAVE_KEY = 'wyspa_swit_save_v2';

export const ITEMS = {
  scrap: {
    name: 'Złom', cat: 'material', color: '#a9bcc7', desc: 'Kawałki metalu z rozbitych maszyn. Podstawa każdego rzemiosła.',
  },
  wood: {
    name: 'Drewno', cat: 'material', color: '#c58b52', desc: 'Deski i gałęzie. Przydaje się w warsztacie i przy ognisku.',
  },
  cloth: {
    name: 'Tkanina', cat: 'material', color: '#e8d8bb', desc: 'Strzępy ubrań i płótna. Do opatrunków i wzmocnień broni.',
  },
  electronics: {
    name: 'Elektronika', cat: 'material', color: '#62d8e8', desc: 'Układy, cewki i kondensatory. Niezbędne do naprawy wież.',
  },
  herbs: {
    name: 'Zioła', cat: 'material', color: '#8ed36b', desc: 'Lecznicze zioła z łąk i krzaków. Pachną gorzko, ale działają.',
  },
  mushroom: {
    name: 'Grzyby', cat: 'material', color: '#e7a56d', desc: 'Jadalne grzyby z wilgotnych zakątków wyspy.',
  },
  canned: {
    name: 'Konserwa', cat: 'food', color: '#f2b24b', desc: 'Konserwa z dawnych zapasów. Przywraca 25 zdrowia i zaspokaja głód.',
    heal: 25, hunger: 35,
  },
  fish: {
    name: 'Ryba', cat: 'material', color: '#83c7de', desc: 'Świeża ryba. Można ją upiec nad ogniskiem.',
  },
  crystal: {
    name: 'Kryształ', cat: 'material', color: '#7aecdf', desc: 'Świeci chłodnym błękitem. Wzmacnia broń elektryczną.',
  },
  amber: {
    name: 'Bursztyn', cat: 'quest', color: '#ffb23e', desc: 'Ciepły, złocisty kamień z głębi wyspy. Barnaba zbiera takie od lat.',
  },
  relic: {
    name: 'Relikt', cat: 'material', color: '#e3c78a', desc: 'Tajemniczy przedmiot z czasów przed „Świtem”. Można go sprzedać lub zostawić na pamiątkę.',
  },
  apteczka: {
    name: 'Apteczka', cat: 'food', color: '#ff7a6e', desc: 'Bandaże i zioła. Przywraca 60 zdrowia.',
    heal: 60, hunger: 0,
  },
  grilled_fish: {
    name: 'Grillowana ryba', cat: 'food', color: '#ffc36b', desc: 'Chrupiąca skórka, miękki środek. Przywraca 40 zdrowia i zaspokaja głód.',
    heal: 40, hunger: 55,
  },
  firecracker: {
    name: 'Petarda', cat: 'throwable', color: '#ff8d4a', desc: 'Wybucha przed tobą. Rani wrogów i kruszy wszystko w promieniu 4 metrów.',
  },
};

export const ITEM_ORDER = [
  'scrap', 'wood', 'cloth', 'electronics', 'herbs', 'mushroom', 'crystal', 'amber', 'relic',
  'apteczka', 'canned', 'grilled_fish', 'fish', 'firecracker',
];

export const WEAPONS = {
  kij: {
    name: 'Kij podróżny', dmg: 12, range: 2.05, arc: 1.35, cd: 0.5, tier: 0,
    desc: 'Zwykły kij. Nie wygląda groźnie, ale lepszy niż gołe ręce.',
  },
  topor: {
    name: 'Topór podróżny', dmg: 19, range: 2.2, arc: 1.48, cd: 0.48, tier: 1,
    desc: 'Ostro nabijany topór. Radzi sobie z drewnem i z tym, co chodzi.',
  },
  lom: {
    name: 'Łom', dmg: 27, range: 2.3, arc: 1.28, cd: 0.46, tier: 2,
    desc: 'Ciężki, stalowy łom. Kruszy beton, kości i złą passę.',
  },
  bejsbol: {
    name: 'Kij z gwoździami', dmg: 35, range: 2.5, arc: 1.52, cd: 0.44, tier: 3,
    desc: 'Drewniany kij obity gwoździami. Szybki i bolesny.',
  },
  taser: {
    name: 'Tasak elektryczny', dmg: 48, range: 2.45, arc: 1.65, cd: 0.4, tier: 4,
    desc: 'Naładowany kryształem tasak. Poraża wrogów na chwilę i tnie jak złoto.',
    stun: 0.55,
  },
};

export const WEAPON_ORDER = ['kij', 'topor', 'lom', 'bejsbol', 'taser'];

export const RECIPES = [
  { id: 'topor', type: 'weapon', name: 'Topór podróżny', need: { wood: 3, scrap: 4 }, desc: 'Solidny topór na początek. Otwiera drogę do cięższych narzędzi.' },
  { id: 'lom', type: 'weapon', name: 'Łom', need: { scrap: 7, wood: 2, cloth: 1 }, desc: 'Więcej siły przy każdym ciosie. Świetny do wraku i wandalizmu.' },
  { id: 'bejsbol', type: 'weapon', name: 'Kij z gwoździami', need: { wood: 4, scrap: 6, cloth: 2 }, desc: 'Szybki, złośliwy i skuteczny przeciwko biegaczom.' },
  { id: 'taser', type: 'weapon', name: 'Tasak elektryczny', need: { scrap: 8, electronics: 4, crystal: 1 }, desc: 'Najlepsza broń na wyspie. Poraża cel prądem.' },
  { id: 'apteczka', type: 'item', name: 'Apteczka', need: { cloth: 2, herbs: 2 }, desc: 'Więcej opatrunków na ciężkie chwile.' },
  { id: 'grillowana_ryba', type: 'item', name: 'Grillowana ryba', need: { fish: 1, wood: 1 }, desc: 'Posiłek, który leczy i dodaje sił.' },
  { id: 'firecracker', type: 'item', name: 'Petarda', need: { scrap: 2, cloth: 1, electronics: 1 }, desc: 'Wybuchowa rozrywka w podręcznej wersji.' },
];

export const CONSUMABLE_PRIORITY = ['apteczka', 'grilled_fish', 'canned'];

export const SKILLS = [
  { id: 'sila', name: 'Siła', icon: 'topor', desc: '+12% obrażeń od broni za każdy poziom.', max: 4 },
  { id: 'kondycja', name: 'Kondycja', icon: 'heart', desc: '+22 maksymalnego zdrowia za każdy poziom.', max: 4 },
  { id: 'zwinnosc', name: 'Zwinność', icon: 'dodge', desc: '+16 maksymalnej kondycji i tańszy unik.', max: 4 },
  { id: 'zlomiarz', name: 'Złomiarz', icon: 'scrap', desc: '+18% szansy na dodatkowy przedmiot z każdego wraku.', max: 4 },
];

export const ENEMIES = {
  shambler: {
    name: 'Zbłąkany', hp: 44, speed: 2.25, dmg: 8, range: 1.6, atkCd: 1.45, xp: 16,
    scale: 1.0, color: 0x7e9c67, eye: 0xffc55c, aggro: 11, radius: 0.48,
    loot: { scrap: [0, 1] },
  },
  runner: {
    name: 'Biegacz', hp: 32, speed: 3.9, dmg: 9, range: 1.5, atkCd: 1.0, xp: 20,
    scale: 0.92, color: 0xc86c4d, eye: 0xffe08a, aggro: 13, radius: 0.42,
    loot: { cloth: [1, 1], scrap: [0, 1] },
  },
  brute: {
    name: 'Kolos', hp: 150, speed: 1.7, dmg: 19, range: 2.15, atkCd: 1.85, xp: 55,
    scale: 1.5, color: 0x7b6099, eye: 0xff8d5a, aggro: 10.5, radius: 0.72,
    loot: { scrap: [1, 2], cloth: [0, 1], crystal: [0, 1] },
  },
  spitter: {
    name: 'Plujka', hp: 54, speed: 2.15, dmg: 9, range: 8.5, atkCd: 2.2, xp: 30,
    scale: 0.98, color: 0x4fa89e, eye: 0xd6ff7c, aggro: 12, radius: 0.46, ranged: true,
    loot: { herbs: [1, 2], cloth: [0, 1] },
  },
  boss: {
    name: 'Namiestnik Świtu', hp: 950, speed: 2.55, dmg: 22, range: 2.8, atkCd: 1.55, xp: 600,
    scale: 2.25, color: 0x9a4a55, eye: 0xffe089, aggro: 18, radius: 1.05, boss: true,
    loot: { relic: [2, 2], crystal: [2, 2] },
  },
};

export const REGIONS = [
  {
    id: 'temple', name: 'Świątynia Świtu', sub: 'Serce wyspy bije pod kamieniem',
    test: (x, z) => Math.hypot(x - 38, z + 48) < 14.5,
  },
  {
    id: 'camp', name: 'Ocalali', sub: 'Ostatnie bezpieczne ognisko',
    test: (x, z) => Math.hypot(x, z - 46) < 13,
  },
  {
    id: 'city', name: 'Ruiny Portu', sub: 'Miasto, które zasnęło w betonie',
    test: (x, z) => x > 27 && z > -2 && z < 37,
  },
  {
    id: 'forest', name: 'Sosnowy Las', sub: 'Cisza gęstsza niż mgła',
    test: (x, z) => x < -25 && z > 8,
  },
  {
    id: 'beach', name: 'Plaża Rozbitków', sub: 'Tam, gdzie morze oddaje wraki',
    test: (x, z) => z > 57,
  },
  {
    id: 'marsh', name: 'Mgliste Bagno', sub: 'Coś tu wciąż pamięta...',
    test: (x, z) => z < -14 && x < 27,
  },
  {
    id: 'meadow', name: 'Łąki Pamięci', sub: 'Środek wyspy, gdzie wszystko się zaczyna',
    test: () => true,
  },
];

export function regionAt(x, z) {
  return REGIONS.find((r) => r.test(x, z));
}

export const CAMPFIRES = [
  { id: 'camp', name: 'Ognisko Ocalałych', x: 0, z: 45.2, active: true },
  { id: 'forest', name: 'Polana w Sosnowym Lesie', x: -42, z: 38, active: false },
  { id: 'bog', name: 'Szałas na Bagnie', x: -18, z: -36, active: false },
  { id: 'city', name: 'Stacja Portowa', x: 55, z: 9.5, active: false },
];

export const TOWER_DEFS = [
  { id: 'city', name: 'Wieża Portowa', region: 'Ruiny Portu', x: 58.5, z: 18.5 },
  { id: 'forest', name: 'Wieża Leśna', region: 'Sosnowy Las', x: -58, z: 31 },
  { id: 'bog', name: 'Wieża Bagnenna', region: 'Mgliste Bagno', x: -8, z: -53 },
];

export const TOWER_COST = { scrap: 4, electronics: 2 };

export const AMBER_SPOTS = [
  { x: -14, z: 64, region: 'Plaża Rozbitków' },
  { x: -34, z: 52, region: 'Sosnowy Las' },
  { x: -26, z: -24, region: 'Mgliste Bagno' },
];

export const NOTES = [
  {
    id: 'note_1', title: 'Dziennik pokładowy „Aster”', place: 'Wrak na plaży',
    x: 17.5, z: 67.5,
    text: `Dzień 17. Mgła gęstsza niż mapa. Kapitan kazał trzymać kurs na światło, które wcale nie gaśnie. O trzeciej nad ranem poczuliśmy ten dźwięk — niski, jakby cała woda dzwoniła.\n\nStatek uderzył w mieliznę. Zostałam sama w szalupie. Gdy otworzyłam oczy, na horyzoncie wciąż był ten sam świt. Jakby noc nigdy nie przyszła.`,
  },
  {
    id: 'note_2', title: 'Notatka ratownika', place: 'Wiatrak na Łąkach',
    x: -6.2, z: 8.2,
    text: `Nie zamienili się w potwory w jedną noc. Najpierw przestali spać. Potem przestali odróżniać twarze. Na końcu przestali słyszeć własne imiona.\n\nZostało nas siedmioro. Barnaba mówi, że to sygnał z wież. Ja mówię, że to klątwa. Wiatrak nadal się kręci, chociaż nikt go nie nakręca. To chyba nie jest dobry znak.`,
  },
  {
    id: 'note_3', title: 'Protokół wieży', place: 'Ruiny Dworca',
    x: 38.2, z: 9.0,
    text: `PROTOKÓŁ SERWISOWY — WIEŻA PORT-01\nTrzy przekaźniki tworzą jedno Echo. Każdy potrzebuje czterech jednostek złomu i dwóch modułów elektroniki, żeby wrócić do sieci.\n\nUwaga: Namiestnik zablokował Świątynię. Bariera zejdzie tylko wtedy, gdy wszystkie trzy wieże odpowiedzą. Jeśli to czytasz — nie idź tam sam.`,
  },
  {
    id: 'note_4', title: 'List leśnika', place: 'Chata w Sosnowym Lesie',
    x: -51.4, z: 41.8,
    text: `Ptaki odleciały pierwsze. Potem zniknęły sarny, a w lesie zostały tylko te chude, biegające sylwetki. Nie atakują, dopóki nie staniesz w miejscu.\n\nZostawiłem w chacie zapas płótna i puszek. Jeśli tu wejdziesz, weź wszystko. I nie ufaj ciszy — w tym lesie cisza zawsze coś obserwuje.`,
  },
  {
    id: 'note_5', title: 'Modlitwa bagienna', place: 'Szałas na Bagnie',
    x: -15.4, z: -35.2,
    text: `Światło jest obietnicą, że jeszcze nie wszystko się skończyło. Namiestnik obiecał nam wieczny świt. Mówił, że noc jest ciemnością, a ciemność jest strachem.\n\nNie zauważyliśmy, kiedy przestał mówić „my”. Bagno pamięta jego prawdziwe imię. Ja już nie.`,
  },
  {
    id: 'note_6', title: 'Ostatni wpis Namiestnika', place: 'Brama Świątyni',
    x: 23.5, z: -37.0,
    text: `Chciałem tylko, żeby wreszcie nastał spokój. Bez snów, bez koszmarów, bez poranków, w których trzeba wstawać. Projekt ŚWIT miał odebrać ludziom lęk.\n\nOdebrał im wszystko inne. Gdy stałem w obserwatorium i patrzyłem na martwe twarze, zrozumiałem, że boję się już tylko jednego: że ktoś w końcu zgasi światło.\n\nJeśli tu dotarłeś — zrób to. Dokończ zmierzch.`,
  },
];

export const DIALOGUES = {
  barnaba_intro: [
    'Mara... dobrze, że się obudziłaś. Morze wyrzuciło cię na brzeg trzy dni temu. Ledwo zipałaś.',
    'Ta wyspa nazywa się Świt. I od czterystu dni naprawdę nie miała świtu — tylko to wieczne, mętne światło. Ludzie przestali spać, a potem przestali być sobą.',
    'W mieście, w lesie i na bagnie stoją trzy wieże przekaźnikowe. Połącz je, a ich Echo zagłuszy sygnał Namiestnika. Tylko wtedy brama Świątyni się otworzy.',
    'Zanim tam pójdziesz... wybacz, gardło mi wyschło. Zbierz złom i drewno, zrób sobie topór. Rozbijaj wszystko, co się rusza. Albo i nie rusza.',
  ],
  barnaba_amber_offer: [
    'Jest jeszcze coś. Na plaży, w lesie i na bagnie leżą bursztynowe głazy. Za trzy takie kamienie dam ci coś, co doda ci sił.',
  ],
  barnaba_amber_wait: [
    'Bursztyn świeci ciepłem, którego tu brakuje. Szukaj go na plaży, w lesie i na bagnie. Trzy kamienie wystarczą.',
  ],
  barnaba_amber_done: [
    'Trzy bursztyny... Piękne. Weź ten amulet. Nie wiem, kto go zrobił, ale nosi w sobie dawny blask.',
  ],
  barnaba_after: [
    'Trzymaj się, Mara. Jeśli światło w wieżach znów się zapali, może doczekamy prawdziwej nocy.',
  ],
};

export const TIPS = [
  'Atakuj wszystko — niemal każdy przedmiot na wyspie można rozbić i przetworzyć na surowce.',
  'Unik kosztuje kondycję, ale daje chwilę nietykalności. Używaj go, gdy wróg się zamachnie.',
  'Odpoczynek przy ognisku leczy, zapisuje grę i odradza wrogów. Możesz też podróżować między ogniskami.',
  'Elektronika jest kluczowa: szukaj jej w automatach, telewizorach, komputerach i wrakach aut.',
  'Petardy możesz wytworzyć w ekwipunku. Świetnie radzą sobie z grupami wrogów i twardymi przeszkodami.',
  'Czerwony okrąg na ziemi oznacza atak obszarowy. Odejdź, zanim się zamknie.',
];

export const MAIN_QUESTS = {
  q_talk: {
    title: 'Przebudzenie',
    desc: 'Ktoś musiał wyciągnąć cię z wody. Rozejrzyj się po obozowisku.',
    steps: (s) => ['Porozmawiaj z Barnabą przy ognisku'],
  },
  q_gather: {
    title: 'Narzędzia przetrwania',
    desc: 'Bez porządnego narzędzia nie przetrwasz na wyspie. Rozbijaj skrzynie, beczki i wszystko, co da się rozebrać.',
    steps: (s) => [
      { text: 'Zbierz surowce na topór (drewno 3, złom 4)', done: s.inv.wood >= 3 && s.inv.scrap >= 4 },
      { text: 'Wytwórz Topór podróżny w zakładce Wytwarzanie', done: s.quests.craftedAxe },
    ],
  },
  q_towers: {
    title: 'Trzy wieże',
    desc: 'Echo trzech wież zagłuszy sygnał Namiestnika. Każda wieża potrzebuje 4 złomu i 2 elektroniki.',
    steps: (s) => TOWER_DEFS.map((t) => ({ text: `Aktywuj: ${t.name} (${t.region})`, done: s.towers[t.id] })),
  },
  q_boss: {
    title: 'Serce Świtu',
    desc: 'Bariera opadła. Wejdź do Świątyni Świtu na północnym wschodzie i zmierz się z Namiestnikiem.',
    steps: (s) => [{ text: 'Pokonaj Namiestnika Świtu w obserwatorium', done: s.quests.bossDefeated }],
  },
  q_done: {
    title: 'Nowy świt',
    desc: 'Sygnał ruszył w świat. Wyspa wreszcie może odetchnąć. Zostały jeszcze sekrety, które warto odkryć.',
    steps: () => [{ text: 'Odkryj wszystkie pamiętniki (znaleziono: patrz Dziennik)', done: false }],
  },
};

export const SIDE_QUEST = {
  s_amber: {
    title: 'Bursztyny Barnaby',
    desc: 'Trzy bursztynowe głazy ukryto na plaży, w lesie i na bagnie. Rozbij je i przynieś bursztyny staremu rybakowi.',
    steps: (s) => [
      { text: 'Znajdź bursztynowe głazy (szukaj bursztynowego blasku)', done: s.quests.amberFound >= 3 },
      { text: `Oddaj bursztyny Barnabie (${s.inv.amber}/3)`, done: s.quests.amberDone },
    ],
  },
};

export function xpNeeded(level) {
  return 70 + (level - 1) * 55;
}
