// ─────────────────────────────────────────────────────────────
//  ŻYCIORYS — dane gry (kariera, rynki, biznes, styl życia, wydarzenia)
// ─────────────────────────────────────────────────────────────

export const YEAR_SECONDS = 36;
export const MONTH_SECONDS = YEAR_SECONDS / 12; // 3 s
export const MARKET_TICK = 1.2;
export const SAVE_KEY = 'zyciorys_save_v1';
export const SOUND_KEY = 'zyciorys_sound_v1';
export const HISTORY_LEN = 54;
export const WORK_ENERGY_COST = 10;
export const MAX_ENERGY = 100;
export const START_AGE = 18;
export const RETIREMENT_AGE = 65;
export const DEATH_AGE = 90;
export const STOCK_FEE = 0.004;
export const CRYPTO_FEE = 0.008;
export const SAVINGS_APY = 0.045;
export const BASE_LIVING_COST = 1800;
export const INFLATION_RATE = 0.035;
export const LOAN_LIMIT_MAX = 250000;

export const LOAN_TERMS = [
  { months: 12, rate: 0.149, label: '12 miesięcy', badge: '14,9% / rok' },
  { months: 24, rate: 0.169, label: '24 miesiące', badge: '16,9% / rok' },
  { months: 36, rate: 0.189, label: '36 miesięcy', badge: '18,9% / rok' },
];

export const DEPOSIT_TERMS = [
  { months: 6, rate: 0.035, label: '6 miesięcy', badge: '+3,5%' },
  { months: 12, rate: 0.065, label: '12 miesięcy', badge: '+6,5%' },
  { months: 24, rate: 0.15, label: '24 miesiące', badge: '+15%' },
];

export const AVATARS = [
  { id: 'tech', emoji: '🧑‍💻', bg: '#DCE8FF' },
  { id: 'art', emoji: '👩‍🎨', bg: '#FFE1D6' },
  { id: 'space', emoji: '🧑‍🚀', bg: '#E7DCFF' },
  { id: 'boss', emoji: '👩‍💼', bg: '#DDF3D5' },
  { id: 'star', emoji: '🧑‍🎤', bg: '#FFE6A8' },
  { id: 'sci', emoji: '👩‍🔬', bg: '#D6F1F0' },
  { id: 'chef', emoji: '🧑‍🍳', bg: '#FFE0C2' },
  { id: 'farmer', emoji: '👩‍🌾', bg: '#E9F0C8' },
];

export const ORIGINS = [
  {
    id: 'student',
    name: 'Głodny wiedzy',
    icon: '🎓',
    cash: 2500,
    cashText: '2 500 zł',
    perk: 'Kursy i studia tańsze o 25%',
    desc: 'Trochę grosza, wielki apetyt na rozwój.',
    courseDiscount: 0.25,
    clickMult: 1,
    feeMult: 1,
    energyBonus: 0,
  },
  {
    id: 'fachowiec',
    name: 'Złota rączka',
    icon: '🛠️',
    cash: 5000,
    cashText: '5 000 zł',
    perk: 'Praca klikana +30% i +0,5 energii/s',
    desc: 'Wszystko potrafisz naprawić. I zarobić.',
    courseDiscount: 0,
    clickMult: 1.3,
    feeMult: 1,
    energyBonus: 0.5,
  },
  {
    id: 'rentier',
    name: 'Młody rentier',
    icon: '📈',
    cash: 12000,
    cashText: '12 000 zł',
    perk: 'Prowizje inwestycyjne niższe o 50%',
    desc: 'Zaczynasz z gotówką i nosem do interesów.',
    courseDiscount: 0,
    clickMult: 1,
    feeMult: 0.5,
    energyBonus: 0,
  },
];

export const COURSES = [
  { id: 'zawodowy', name: 'Kurs zawodowy', icon: '📋', cost: 6000, salaryBoost: 0.04, requires: [], effect: '+4% wynagrodzenia', desc: 'Praktyczne podstawy, które otwierają pierwsze drzwi.' },
  { id: 'programowanie', name: 'Kurs programowania', icon: '💻', cost: 15000, salaryBoost: 0.06, requires: [], effect: '+6% wynagrodzenia', desc: 'Od pierwszej linijki kodu do działającego projektu.' },
  { id: 'inwestowanie', name: 'Kurs inwestowania', icon: '📈', cost: 12000, salaryBoost: 0.05, requires: [], effect: '+5% wynagrodzenia • prowizje -50%', desc: 'Zrozumieć rynki, zanim powierzysz im swoje pieniądze.' },
  { id: 'licencjat', name: 'Studia licencjackie', icon: '🎓', cost: 34000, salaryBoost: 0.08, requires: [], effect: '+8% wynagrodzenia', desc: 'Trzy lata teorii, znajomości i pierwszego dyplomu.' },
  { id: 'magister', name: 'Studia magisterskie', icon: '📜', cost: 72000, salaryBoost: 0.1, requires: ['licencjat'], effect: '+10% wynagrodzenia', desc: 'Specjalizacja i tytuł, który otwiera drzwi do zarządu.' },
  { id: 'mba', name: 'MBA', icon: '🏛️', cost: 180000, salaryBoost: 0.15, requires: ['magister'], effect: '+15% wynagrodzenia', desc: 'Strategia, finanse i ludzie — zestaw dla przyszłych liderów.' },
];

export const JOBS = [
  { id: 'stazysta', name: 'Stażysta', icon: '🧑‍🎓', salary: 4000, req: [], desc: 'Pierwsze kroki, pierwsza kawa i pierwsza pensja.' },
  { id: 'mlodszy', name: 'Młodszy specjalista', icon: '🧑‍💼', salary: 6800, req: ['zawodowy'], desc: 'Samodzielne zadania i pierwsze sukcesy.' },
  { id: 'specjalista', name: 'Specjalista', icon: '🧑‍💻', salary: 11500, req: ['licencjat'], desc: 'Ekspert w swojej dziedzinie.' },
  { id: 'starszy', name: 'Starszy specjalista', icon: '🧑‍🔬', salary: 19000, req: ['licencjat', 'programowanie'], desc: 'Trudne projekty i ludzie, którzy pytają Cię o zdanie.' },
  { id: 'kierownik', name: 'Kierownik zespołu', icon: '🧑‍🏫', salary: 32000, req: ['magister'], desc: 'Prowadzisz ludzi i odpowiadasz za wyniki.' },
  { id: 'dyrektor', name: 'Dyrektor działu', icon: '🧑‍💼', salary: 58000, req: ['magister', 'mba'], desc: 'Strategia, budżety i miejsce przy dużym stole.' },
  { id: 'prezes', name: 'Prezes zarządu', icon: '🕴️', salary: 115000, req: ['mba'], desc: 'Cała firma patrzy w Twoim kierunku.' },
  { id: 'holding', name: 'Właściciel holdingu', icon: '👑', salary: 240000, req: ['mba', 'inwestowanie'], desc: 'Nie pracujesz w systemie. To Ty jesteś systemem.' },
];

export const ASSETS = [
  // ── Giełda ────────────────────────────────────────────────
  { id: 'WTE', symbol: 'WTE', name: 'Wisła Tech', type: 'stock', sector: 'Technologia', color: '#3D6BFF', start: 128.4, vol: 0.013, drift: 0.0008, anchor: 128.4, desc: 'Oprogramowanie dla logistyki i przemysłu 4.0.' },
  { id: 'BBK', symbol: 'BBK', name: 'Bank Bałtyk', type: 'stock', sector: 'Finanse', color: '#0E9F6E', start: 86.2, vol: 0.009, drift: 0.0005, anchor: 86.2, desc: 'Jeden z najstarszych banków w regionie.' },
  { id: 'PEN', symbol: 'PEN', name: 'Polska Energia', type: 'stock', sector: 'Energetyka', color: '#F59E0B', start: 61.8, vol: 0.01, drift: 0.0004, anchor: 61.8, desc: 'Wytwarzanie i dystrybucja zielonej energii.' },
  { id: 'MDA', symbol: 'MDA', name: 'Moda Nova', type: 'stock', sector: 'Handel', color: '#EC4899', start: 42.5, vol: 0.017, drift: 0.0007, anchor: 42.5, desc: 'Sieć sklepów i marka odzieżowa z ekspansją w Europie.' },
  { id: 'BMD', symbol: 'BMD', name: 'BioMed Labs', type: 'stock', sector: 'Biotechnologia', color: '#8B5CF6', start: 218.0, vol: 0.024, drift: 0.0012, anchor: 218.0, desc: 'Innowacyjne terapie i badania kliniczne.' },
  { id: 'KTR', symbol: 'KTR', name: 'Kolej Trans', type: 'stock', sector: 'Transport', color: '#64748B', start: 47.9, vol: 0.011, drift: 0.0003, anchor: 47.9, desc: 'Logistyka kolejowa i terminale intermodalne.' },
  // ── Krypto ────────────────────────────────────────────────
  { id: 'BTC', symbol: 'BTC', name: 'Bitcoin', type: 'crypto', sector: 'Krypto', color: '#F7931A', start: 248000, vol: 0.024, drift: 0.0012, anchor: 248000, desc: 'Najstarsza i największa kryptowaluta świata.' },
  { id: 'ETH', symbol: 'ETH', name: 'Ethereum', type: 'crypto', sector: 'Krypto', color: '#627EEA', start: 12300, vol: 0.029, drift: 0.0011, anchor: 12300, desc: 'Platforma inteligentnych kontraktów i zdecentralizowanych aplikacji.' },
  { id: 'SOL', symbol: 'SOL', name: 'Solana', type: 'crypto', sector: 'Krypto', color: '#14B8A6', start: 760, vol: 0.036, drift: 0.0014, anchor: 760, desc: 'Szybki blockchain o wysokiej przepustowości.' },
  { id: 'DOGE', symbol: 'DOGE', name: 'Dogecoin', type: 'crypto', sector: 'Krypto', color: '#C2A633', start: 0.72, vol: 0.042, drift: 0.0008, anchor: 0.72, desc: 'Meme coin, który nie przestaje zaskakiwać.' },
];

export const ASSET_BY_ID = Object.fromEntries(ASSETS.map((a) => [a.id, a]));
export const COURSE_BY_ID = Object.fromEntries(COURSES.map((c) => [c.id, c]));
export const JOB_BY_ID = Object.fromEntries(JOBS.map((j) => [j.id, j]));

export const BUSINESSES = [
  { id: 'sklep', name: 'Sklep internetowy', icon: '📦', color: '#F59E0B', cost: 12000, income: 1200, req: [], desc: 'Ręcznie wybierane gadżety, które znajdują klientów w całej Polsce.' },
  { id: 'kawiarnia', name: 'Kawiarnia „Ziarenko”', icon: '☕', color: '#B9773D', cost: 85000, income: 7800, req: ['zawodowy'], desc: 'Mała palarnia, duży ruch i stała kolejka po flat white.' },
  { id: 'saas', name: 'Aplikacja SaaS', icon: '💻', color: '#3D6BFF', cost: 360000, income: 34000, req: ['programowanie'], desc: 'Abonamentowy software, który sprzedaje się, nawet gdy śpisz.' },
  { id: 'silownia', name: 'Sieć klubów fitness', icon: '🏋️', color: '#EC4899', cost: 1050000, income: 96000, req: ['licencjat'], desc: 'Trzy kluby, tysiące karnetów i lojalni bywalcy.' },
  { id: 'venture', name: 'Fundusz venture', icon: '🚀', color: '#8B5CF6', cost: 3400000, income: 305000, req: ['mba', 'inwestowanie'], desc: 'Inwestujesz w startupy, zanim staną się sławne.' },
];
export const BUSINESS_BY_ID = Object.fromEntries(BUSINESSES.map((b) => [b.id, b]));

export const PROPERTIES = [
  { id: 'kawalerka', name: 'Kawalerka na wynajem', icon: '🔑', color: '#0E9F6E', cost: 180000, rent: 5200, growth: 0.05, desc: 'Mała, ale zawsze wynajęta. Dobry pierwszy krok w nieruchomościach.' },
  { id: 'mieszkanie', name: 'Mieszkanie 3-pokojowe', icon: '🏢', color: '#3D6BFF', cost: 420000, rent: 11200, growth: 0.055, desc: 'Blisko centrum, dobry dojazd i stabilni najemcy.' },
  { id: 'dom', name: 'Dom jednorodzinny', icon: '🏡', color: '#F59E0B', cost: 900000, rent: 22500, growth: 0.06, desc: 'Zielona okolica i rodziny, które zostają na lata.' },
  { id: 'kamienica', name: 'Kamienica czynszowa', icon: '🏘️', color: '#8B5CF6', cost: 2600000, rent: 61000, growth: 0.065, desc: 'Sześć mieszkań, jedna winda i poważny portfel.' },
];
export const PROPERTY_BY_ID = Object.fromEntries(PROPERTIES.map((p) => [p.id, p]));

export const HOUSINGS = [
  { id: 'rodzice', name: 'Kąt u rodziców', icon: '🛋️', cost: 0, happy: -4, health: 0, energy: 0, req: 0, desc: 'Zero czynszu, mniej prywatności. Dobry start.' },
  { id: 'kawalerka', name: 'Kawalerka w mieście', icon: '🏙️', cost: 2700, happy: 4, health: 0, energy: 0.1, req: 0, desc: 'Pierwsze własne cztery kąty i wolność.' },
  { id: 'mieszkanie', name: 'Przytulne 2 pokoje', icon: '🏡', cost: 4400, happy: 9, health: 1, energy: 0.2, req: 150000, desc: 'Więcej miejsca na życie i pracę zdalną.' },
  { id: 'dom', name: 'Dom z ogrodem', icon: '🌳', cost: 8600, happy: 16, health: 3, energy: 0.3, req: 600000, desc: 'Świeże powietrze i poranna kawa na tarasie.' },
  { id: 'penthouse', name: 'Penthouse z widokiem', icon: '🌆', cost: 18000, happy: 24, health: 4, energy: 0.5, req: 2000000, desc: 'Miasto u Twoich stóp. Dosłownie.' },
];

export const TRANSPORTS = [
  { id: 'komunikacja', name: 'Komunikacja miejska', icon: '🚌', cost: 180, happy: 0, health: 0, energy: 0, req: 0, desc: 'Tanio i bez stresu o parking.' },
  { id: 'rower', name: 'Rower i hulajnoga', icon: '🚲', cost: 110, happy: 2, health: 2, energy: 0.05, req: 0, desc: 'Zdrowiej, szybciej, taniej.' },
  { id: 'auto', name: 'Używane auto', icon: '🚗', cost: 1150, happy: 4, health: 0, energy: 0.1, req: 25000, desc: 'Wolność, jeśli nie liczyć wizyt u mechanika.' },
  { id: 'elektryk', name: 'Nowy elektryk', icon: '🚙', cost: 3100, happy: 8, health: 1, energy: 0.15, req: 300000, desc: 'Cicho, szybko i bez spalin.' },
  { id: 'sportowe', name: 'Sportowe coupe', icon: '🏎️', cost: 9500, happy: 15, health: 0, energy: 0.1, req: 1500000, desc: 'Nie musisz nikomu nic udowadniać. Ale możesz.' },
];

export const WELLNESS = [
  { id: 'silownia', name: 'Siłownia', icon: '🏋️', cost: 250, health: 6, happy: 2, energy: 0.25, desc: 'Regularny trening dodaje energii i lat w dobrej formie.' },
  { id: 'dieta', name: 'Zdrowa dieta pudełkowa', icon: '🥗', cost: 820, health: 8, happy: 1, energy: 0.15, desc: 'Zbilansowane posiłki bez wieczornego gotowania.' },
  { id: 'medytacja', name: 'Medytacja i psycholog', icon: '🧘', cost: 460, health: 1, happy: 8, energy: 0, desc: 'Spokojna głowa to połowa sukcesu.' },
  { id: 'medycyna', name: 'Prywatna opieka medyczna', icon: '🩺', cost: 1050, health: 10, happy: 0, energy: 0, desc: 'Szybka diagnoza i krótkie kolejki.' },
  { id: 'kawa', name: 'Ekspres do kawy', icon: '☕', cost: 170, health: 1, happy: 2, energy: 0.6, desc: 'Podwójne espresso przed ważnym dniem.' },
];

export const HOUSING_BY_ID = Object.fromEntries(HOUSINGS.map((h) => [h.id, h]));
export const TRANSPORT_BY_ID = Object.fromEntries(TRANSPORTS.map((t) => [t.id, t]));
export const WELLNESS_BY_ID = Object.fromEntries(WELLNESS.map((w) => [w.id, w]));

// ─────────────────────────────────────────────────────────────
//  Wydarzenia z życia
//  choice.resolve(state, helpers) → { text, type }
// ─────────────────────────────────────────────────────────────
export const EVENTS = [
  {
    id: 'gift', icon: '🎁', tag: 'ŻYCIE', title: 'Koperta od cioci',
    text: 'Ciotka Halina przysłała kopertę. „Na nowy początek” — napisała odręcznie na rogu.',
    weight: 3,
    choices: [
      { label: 'Otwórz z ciekawością', hint: 'Losowy zastrzyk gotówki', resolve: (s, h) => { const a = h.randInt(400, 1200); h.earn(s, a); return { text: `W kopercie było ${h.money(a)}. Rodzina jednak pamięta!`, type: 'money' }; } },
    ],
  },
  {
    id: 'laptop', icon: '💻', tag: 'ŻYCIE', title: 'Laptop się zbuntował',
    text: 'Tuż przed najważniejszym zadaniem w miesiącu ekran gaśnie. Klasyka.',
    weight: 2.5,
    choices: [
      { label: 'Serwis ekspresowy', hint: '−800 zł, spokojna głowa', requires: (s) => s.cash >= 800, resolve: (s, h) => { h.spend(s, 800); return { text: 'Serwis wymienił dysk w dwie godziny. Laptop działa jak nowy.', type: 'money' }; } },
      { label: 'Improwizuj i męcz się', hint: '−20 energii, −3 szczęścia', resolve: (s, h) => { h.energy(s, -20); h.happy(s, -3); return { text: 'Udało się dokończyć zadanie, ale nerwy i energia zostały nadwyrężone.', type: 'life' }; } },
    ],
  },
  {
    id: 'flight', icon: '✈️', tag: 'ŻYCIE', title: 'Last minute: Majorka',
    text: 'Znajomy zrzuca się na weekendowy wypad. Słońce, plaża i tylko jedna decyzja.',
    weight: 2,
    choices: [
      { label: 'Leć!', hint: '−2 400 zł, +10 szczęścia, +3 zdrowia', requires: (s) => s.cash >= 2400, resolve: (s, h) => { h.spend(s, 2400); h.happy(s, 10); h.health(s, 3); h.energy(s, -15); return { text: 'Trzy dni słońca i głowa naładowana na miesiące. Warto było.', type: 'life' }; } },
      { label: 'Zostań w domu', hint: '+8 energii, +1 szczęścia', resolve: (s, h) => { h.energy(s, 8); h.happy(s, 1); return { text: 'Weekend pod kocem i z dobrym serialem też ma swoje zalety.', type: 'life' }; } },
    ],
  },
  {
    id: 'checkup', icon: '🩺', tag: 'ZDROWIE', title: 'Badania kontrolne',
    text: 'Prywatna klinika ma wolny termin jeszcze w tym tygodniu. Profilaktyka nie boli.',
    weight: 2.5,
    choices: [
      { label: 'Pełny pakiet badań', hint: '−850 zł, +6 zdrowia', requires: (s) => s.cash >= 850, resolve: (s, h) => { h.spend(s, 850); h.health(s, 6); return { text: 'Wyniki są dobre, a Ty masz plan na zdrowsze nawyki.', type: 'life' }; } },
      { label: 'Odpuść tym razem', hint: '−4 zdrowia', resolve: (s, h) => { h.health(s, -4); return { text: '„Następnym razem” — obiecujesz sobie. Ciało zapisuje to sobie.'.replace('zapisuje to sobie', 'zapamiętuje'), type: 'life' }; } },
    ],
  },
  {
    id: 'startup', icon: '🚀', tag: 'PIENIĄDZE', title: 'Kolega szuka wspólnika',
    text: 'Były współpracownik buduje aplikację do dostaw kwiatów. Potrzebuje 8 000 zł na start.',
    weight: 1.8,
    condition: (s) => s.cash >= 8000,
    choices: [
      { label: 'Wchodzę w to', hint: '−8 000 zł • 45% szans na 20 000 zł', resolve: (s, h) => { h.spend(s, 8000); if (h.chance(0.45)) { h.earn(s, 20000); return { text: 'Startup wystartował jak rakieta! Twój udział przyniósł 20 000 zł.', type: 'money' }; } return { text: 'Kwiaty zwiędły szybciej niż pomysł. 8 000 zł przepadło, ale masz historię na grilla.', type: 'money' }; } },
      { label: 'Podziękuję, wolę gotówkę', hint: 'Bez ryzyka', resolve: () => ({ text: 'Zachowujesz płynność. Czas pokaże, czy była to dobra decyzja.', type: 'life' }) },
    ],
  },
  {
    id: 'volunteer', icon: '🐾', tag: 'ŻYCIE', title: 'Sobota z sensem',
    text: 'Lokalne schronisko szuka rąk do pomocy przy spacerach i porządkach.',
    weight: 2,
    choices: [
      { label: 'Pomóż w schronisku', hint: '−20 energii, +6 szczęścia, +1 zdrowia', resolve: (s, h) => { h.energy(s, -20); h.happy(s, 6); h.health(s, 1); return { text: 'Pięć psów wyprowadzonych na długi spacer. Uśmiech nie schodzi z twarzy.', type: 'life' }; } },
      { label: 'Odpocznij w domu', hint: '+10 energii', resolve: (s, h) => { h.energy(s, 10); return { text: 'Regenerujesz siły. Czasem trzeba najpierw zadbać o siebie.', type: 'life' }; } },
    ],
  },
  {
    id: 'dinner', icon: '🍲', tag: 'ŻYCIE', title: 'Obiad u mamy',
    text: 'Mama dzwoni: „Robi się rosół. Wpadniesz?”. Nie da się odmówić.',
    weight: 2.5,
    choices: [
      { label: 'Jadę od razu', hint: '−5 energii, +7 szczęścia', resolve: (s, h) => { h.energy(s, -5); h.happy(s, 7); return { text: 'Dwa talerze rosołu i domowe ciasto. Nie ma jak u mamy.', type: 'life' }; } },
      { label: 'Zadzwonię wieczorem', hint: '+2 szczęścia', resolve: (s, h) => { h.happy(s, 2); return { text: 'Długa rozmowa telefoniczna i obietnica wizyty w przyszłym tygodniu.', type: 'life' }; } },
    ],
  },
  {
    id: 'bonus', icon: '💼', tag: 'PRACA', title: 'Premia od szefa',
    text: 'Twój ostatni projekt wypadł lepiej, niż ktokolwiek się spodziewał. Szef kiwa na Ciebie z uśmiechem.',
    weight: 2.4,
    condition: (s) => !s.retired,
    choices: [
      { label: 'Odbierz premię', hint: 'Premia równa połowie pensji', resolve: (s, h) => { const a = Math.max(500, Math.round(h.salary(s) * 0.5)); h.earn(s, a); return { text: `Premia wylądowała na koncie: ${h.money(a)}.`, type: 'money' }; } },
      { label: 'Poproś o dodatkowy urlop', hint: '+20 energii, +4 szczęścia', resolve: (s, h) => { h.energy(s, 20); h.happy(s, 4); return { text: 'Dwa dni wolnego od ręki. Głowa odpoczęła, energia wróciła.', type: 'life' }; } },
    ],
  },
  {
    id: 'parking', icon: '🅿️', tag: 'ŻYCIE', title: 'Mandat za parkowanie',
    text: 'Za wycieraczką ląduje żółta koperta. „Parkowanie w strefie zamieszkania…” — czytasz dalej.',
    weight: 1.8,
    condition: (s) => s.cash >= 300,
    choices: [
      { label: 'Zapłać i zapomnij', hint: '−300 zł', requires: (s) => s.cash >= 300, resolve: (s, h) => { h.spend(s, 300); return { text: 'Trzysta złotych mniej i jedna lekcja więcej.', type: 'money' }; } },
      { label: 'Napisz odwołanie', hint: '50% szans: 0 zł lub −600 zł', resolve: (s, h) => { if (h.chance(0.5)) return { text: 'Odwołanie przyjęte! Mandat anulowany, a Ty masz powód do dumy.', type: 'life' }; h.spend(s, 600); return { text: 'Odwołanie odrzucone, a do mandatu doszły koszty postępowania. −600 zł.', type: 'money' }; } },
    ],
  },
  {
    id: 'gadget', icon: '📱', tag: 'PIENIĄDZE', title: 'Nowy telefon kusi',
    text: 'Premiera nowego modelu. Twój stary działa, ale… ten aparat naprawdę robi wrażenie.',
    weight: 2,
    condition: (s) => s.cash >= 2800,
    choices: [
      { label: 'Kupuję!', hint: '−2 800 zł, +7 szczęścia', resolve: (s, h) => { h.spend(s, 2800); h.happy(s, 7); return { text: 'Nowy telefon pachnie nowością. Zdjęcia rzeczywiście są ostre.', type: 'money' }; } },
      { label: 'Jeszcze działa', hint: '−1 szczęścia, +5 energii', resolve: (s, h) => { h.happy(s, -1); h.energy(s, 5); return { text: 'Portfel mówi „dziękuję”. Stary telefon też jakoś daje radę.', type: 'life' }; } },
    ],
  },
  {
    id: 'mentor', icon: '🤝', tag: 'PRACA', title: 'Mentor z branży',
    text: 'Ktoś, kogo podziwiasz zawodowo, ma godzinę czasu na kawę i rozmowę o karierze.',
    weight: 1.8,
    choices: [
      { label: 'Postaw kawę i posłuchaj', hint: '−120 zł, +4 energii, +2 szczęścia', requires: (s) => s.cash >= 120, resolve: (s, h) => { h.spend(s, 120); h.energy(s, 4); h.happy(s, 2); return { text: 'Jedna rozmowa, trzy konkretne rady i nowy kontakt w LinkedIn. Bezcenne.', type: 'career' }; } },
      { label: 'Podziękuj — mam pilne sprawy', hint: 'Bez zmian', resolve: () => ({ text: 'Wracasz do swoich zadań. Może następnym razem.', type: 'life' }) },
    ],
  },
  {
    id: 'cold', icon: '🤒', tag: 'ZDROWIE', title: 'Przeziębienie',
    text: 'Gardło drapiące, nos zatkany, a w kalendarzu pełno spotkań.',
    weight: 1.7,
    condition: (s) => s.health < 92,
    choices: [
      { label: 'Leczenie od razu', hint: '−350 zł, −1 zdrowia', requires: (s) => s.cash >= 350, resolve: (s, h) => { h.spend(s, 350); h.health(s, -1); return { text: 'Inhalacje, witamina C i dwa dni w łóżku. Szybko wracasz do formy.', type: 'life' }; } },
      { label: 'Przetrwam na siłę', hint: '−6 zdrowia, −15 energii', resolve: (s, h) => { h.health(s, -6); h.energy(s, -15); return { text: 'Choroba się przeciąga. Organizm wysyła wyraźne faktury.', type: 'life' }; } },
    ],
  },
  {
    id: 'lottery', icon: '🎟️', tag: 'PIENIĄDZE', title: 'Loteria w sklepie',
    text: 'Przy kasie wisi plakat: „Główna wygrana 10 000 zł”. Sprzedawca puszcza oko.',
    weight: 1.7,
    condition: (s) => s.cash >= 50,
    choices: [
      { label: 'Kup jeden los', hint: '−50 zł • szansa na wygraną', requires: (s) => s.cash >= 50, resolve: (s, h) => { h.spend(s, 50); const roll = Math.random(); if (roll < 0.08) { h.earn(s, 10000); return { text: 'Trzy zgodne pola! Z kasy wypłacasz 10 000 zł. To się nazywa szczęście!', type: 'money' }; } if (roll < 0.35) { h.earn(s, 100); return { text: 'Sto złotych! Nie milion, ale zawsze na plus.', type: 'money' }; } return { text: 'Tym razem bez wygranej. Los zostaje na pamiątkę.', type: 'life' }; } },
      { label: 'Nie ryzykuj', hint: '−0 zł', resolve: () => ({ text: 'Zostawiasz pięćdziesiąt złotych w kieszeni. Rozsądek też się liczy.', type: 'life' }) },
    ],
  },
  {
    id: 'birthday', icon: '🎂', tag: 'ŻYCIE', title: 'Urodziny przyjaciela',
    text: 'Najlepszy przyjaciel kończy kolejny rok. Wypada jakoś uczcić ten dzień.',
    weight: 2,
    choices: [
      { label: 'Kup porządny prezent', hint: '−300 zł, +5 szczęścia', requires: (s) => s.cash >= 300, resolve: (s, h) => { h.spend(s, 300); h.happy(s, 5); return { text: 'Prezent trafiony w dziesiątkę. Wieczór pełen śmiechu i wspólnych zdjęć.', type: 'life' }; } },
      { label: 'Wyślij serdeczne życzenia', hint: '−1 szczęścia', resolve: (s, h) => { h.happy(s, -1); return { text: 'Wiadomość wysłana. Przyjaciel odpisuje „dzięki!”, ale bez prezentu jakoś pusto.', type: 'life' }; } },
    ],
  },
  {
    id: 'car_repair', icon: '🔧', tag: 'ŻYCIE', title: 'Auto w serwisie',
    text: 'Z pod maską coś niepokojąco stuka. Mechanik kręci głową: „To nie będzie tanie”.',
    weight: 1.8,
    condition: (s) => ['auto', 'elektryk', 'sportowe'].includes(s.lifestyle.transport) && s.cash >= 400,
    choices: [
      { label: 'Zostaw auto w warsztacie', hint: '−1 600 zł, spokój na jakiś czas', requires: (s) => s.cash >= 1600, resolve: (s, h) => { h.spend(s, 1600); return { text: 'Nowe zawieszenie i hamulce. Auto znów prowadzi się jak nowe.', type: 'money' }; } },
      { label: 'Kombinuję sam z pomocą YouTube', hint: '50% szans: −350 zł lub −2 400 zł', resolve: (s, h) => { if (h.chance(0.5)) { h.spend(s, 350); return { text: 'Trzy godziny pod blokiem i udało się za grosze. Jest duma!', type: 'money' }; } h.spend(s, 2400); h.happy(s, -3); return { text: 'Provizoryczna naprawa podwoiła koszty. Auto i tak trafiło do warsztatu.', type: 'money' }; } },
    ],
  },
  {
    id: 'tax', icon: '🧾', tag: 'PIENIĄDZE', title: 'Kontrola skarbówki',
    text: 'Urząd skarbowy znalazł rozbieżność w Twoich rozliczeniach. Czeka Cię rozmowa wyjaśniająca.',
    weight: 1.6,
    condition: (s) => s.stats.totalEarned >= 30000,
    choices: [
      { label: 'Zapłać korektę od razu', hint: '−1 400 zł, bez konsekwencji', requires: (s) => s.cash >= 1400, resolve: (s, h) => { h.spend(s, 1400); return { text: 'Korekta opłacona, sprawa zamknięta. Urząd nie ma dalszych pytań.', type: 'money' }; } },
      { label: 'Złóż wyjaśnienie i odwołaj się', hint: '50% szans: 0 zł lub −3 200 zł', resolve: (s, h) => { if (h.chance(0.45)) return { text: 'Twoje wyjaśnienia zostały przyjęte! Korekta anulowana.', type: 'money' }; h.spend(s, 3200); return { text: 'Odwołanie odrzucone, a do zaległości doszły odsetki i kara. −3 200 zł.', type: 'money' }; } },
    ],
  },
  {
    id: 'scam', icon: '📵', tag: 'PIENIĄDZE', title: 'Telefon z „banku”',
    text: 'Dzwoni ktoś podający się za pracownika banku. Twierdzi, że Twoje konto jest zagrożone i prosi o kod BLIK.',
    weight: 1.7,
    condition: (s) => s.cash >= 600,
    choices: [
      { label: 'Rozłącz się i zadzwoń na infolinię', hint: 'Bezpiecznie, +2 szczęścia', resolve: (s, h) => { h.happy(s, 2); return { text: 'Prawdziwy bank potwierdza: to była próba oszustwa. Dobra czujność!', type: 'life' }; } },
      { label: 'Podaj kod, przecież pomagają', hint: 'Stracisz 8% gotówki (maks. 6 000 zł)', resolve: (s, h) => { const loss = Math.min(6000, Math.round(s.cash * 0.08)); h.spend(s, loss); h.happy(s, -4); return { text: 'Konto zostaje opróżnione z części środków, zanim zorientujesz się, że to oszustwo. −' + h.money(loss) + '.', type: 'money' }; } },
    ],
  },
  {
    id: 'burnout', icon: '🪫', tag: 'ZDROWIE', title: 'Wypalenie zawodowe',
    text: 'Budzisz się zmęczony, a sama myśl o pracy odbiera siły. Ciało i głowa proszą o przerwę.',
    weight: 2.1,
    condition: (s) => s.health < 58 || s.happiness < 45,
    choices: [
      { label: 'Weź tydzień bezpłatnego urlopu', hint: '−1 500 zł, +30 energii, +8 szczęścia, +4 zdrowia', requires: (s) => s.cash >= 1500, resolve: (s, h) => { h.spend(s, 1500); h.energy(s, 30); h.happy(s, 8); h.health(s, 4); return { text: 'Tydzień bez budzika, długich spacerów i dobrego snu. Wracasz z nową energią.', type: 'life' }; } },
      { label: 'Zaciśnij zęby i pracuj dalej', hint: '−5 zdrowia, −5 szczęścia, −10 energii', resolve: (s, h) => { h.health(s, -5); h.happy(s, -5); h.energy(s, -10); return { text: 'Kolejny tydzień na oparach. Zmęczenie zbiera swoje żniwo.', type: 'life' }; } },
    ],
  },
  {
    id: 'market_panic', icon: '📉', tag: 'RYNKI', title: 'Kryzys na giełdzie',
    text: 'Światowe rynki mocno czerwienieją. Nagłówki straszą recesją, a portfel topnieje w oczach.',
    weight: 1.6,
    condition: (s) => ASSETS.some((a) => (s.holdings[a.id]?.qty || 0) > 0),
    choices: [
      { label: 'Trzymaj pozycje i czekaj na odbicie', hint: 'Akcje i krypto tanieją o 3–6%', resolve: (s, h) => { const pct = -(0.03 + Math.random() * 0.03); h.marketShock(s, pct); return { text: `Panika chwilowo zbija wyceny wszystkich aktywów o ${Math.round(Math.abs(pct) * 100)}%. Historia uczy, że panika rzadko jest dobrym doradcą.`, type: 'market' }; } },
    ],
  },
  {
    id: 'retirement', icon: '🌴', tag: 'PRZEŁOM', title: 'Czas na emeryturę?',
    text: 'Kończysz 65 lat. Przed Tobą wybór: zasłużony odpoczynek albo jeszcze kilka lat przy sterze.',
    weight: 0, special: true,
    choices: [
      { label: 'Przechodzę na emeryturę', hint: '45% ostatniej pensji jako emerytura, +6 szczęścia' },
      { label: 'Pracuję dalej', hint: 'Bez zmian — decyzję możesz podjąć później w Karierze' },
    ],
  },
];

export const ACHIEVEMENTS = [
  { id: 'first_coins', icon: '💰', title: 'Pierwsza tysiącówka', desc: 'Zarób łącznie 1 000 zł.', check: (s) => s.stats.totalEarned >= 1000 },
  { id: 'clicker', icon: '👆', title: 'Kliknięty w karierę', desc: 'Kliknij „Pracuj” 100 razy.', check: (s) => s.stats.clicks >= 100 },
  { id: 'first_job', icon: '📈', title: 'Pierwszy awans', desc: 'Awansuj na wyższe stanowisko.', check: (s) => s.jobId !== 'stazysta' || s.retired },
  { id: 'student', icon: '🎓', title: 'Student', desc: 'Ukończ studia licencjackie.', check: (s) => s.courses.includes('licencjat') },
  { id: 'master', icon: '📜', title: 'Magister', desc: 'Ukończ studia magisterskie.', check: (s) => s.courses.includes('magister') },
  { id: 'mba', icon: '🏛️', title: 'MBA', desc: 'Zdobądź dyplom MBA.', check: (s) => s.courses.includes('mba') },
  { id: 'all_courses', icon: '📚', title: 'Wieczny student', desc: 'Ukończ wszystkie dostępne kursy i studia.', check: (s) => COURSES.every((c) => s.courses.includes(c.id)) },
  { id: 'first_stock', icon: '📊', title: 'Pierwsza akcja', desc: 'Kup pierwszą akcję na giełdzie.', check: (s) => ASSETS.some((a) => a.type === 'stock' && (s.holdings[a.id]?.qty || 0) > 0) },
  { id: 'first_crypto', icon: '🪙', title: 'Kryptoodkrywca', desc: 'Kup pierwszą kryptowalutę.', check: (s) => ASSETS.some((a) => a.type === 'crypto' && (s.holdings[a.id]?.qty || 0) > 0) },
  { id: 'investor', icon: '💹', title: 'Poważny inwestor', desc: 'Zgromadź portfel akcji i krypto wart 100 000 zł.', check: (s, d) => d.marketValue >= 100000 },
  { id: 'saver', icon: '🛡️', title: 'Poduszka finansowa', desc: 'Miej 50 000 zł w oszczędnościach i lokatach.', check: (s, d) => d.savingsValue >= 50000 },
  { id: 'first_biz', icon: '🏪', title: 'Przedsiębiorca', desc: 'Kup swój pierwszy biznes.', check: (s, d) => d.businessCount >= 1 },
  { id: 'first_property', icon: '🔑', title: 'Właściciel', desc: 'Kup pierwszą nieruchomość na wynajem.', check: (s, d) => d.propertyCount >= 1 },
  { id: 'diversified', icon: '🧩', title: 'Dywersyfikacja', desc: 'Miej akcje, krypto, lokatę, biznes i nieruchomość.', check: (s, d) => d.hasStock && d.hasCrypto && s.deposits.length > 0 && d.businessCount >= 1 && d.propertyCount >= 1 },
  { id: 'salary', icon: '💼', title: 'Gruba pensja', desc: 'Osiągnij 50 000 zł miesięcznej pensji.', check: (s, d) => d.monthlySalary >= 50000 },
  { id: 'happy', icon: '😊', title: 'Uśmiech od ucha do ucha', desc: 'Miej co najmniej 85 punktów szczęścia.', check: (s) => s.happiness >= 85 },
  { id: 'healthy', icon: '💪', title: 'Okaz zdrowia', desc: 'Miej co najmniej 85 punktów zdrowia.', check: (s) => s.health >= 85 },
  { id: 'million', icon: '💎', title: 'Milioner', desc: 'Osiągnij 1 000 000 zł majątku netto.', check: (s, d) => d.netWorth >= 1000000 },
  { id: 'retired', icon: '🌴', title: 'Zasłużony odpoczynek', desc: 'Przejdź na emeryturę.', check: (s) => s.retired },
  { id: 'senior', icon: '🦉', title: 'Długowieczny', desc: 'Dożyj 80. urodzin.', check: (s, d) => d.age >= 80 },
  { id: 'debtor', icon: '🏦', title: 'Kredytobiorca', desc: 'Zaciągnij pierwszy kredyt.', check: (s) => (s.stats.loansTaken || 0) >= 1 },
  { id: 'debt_free', icon: '🧾', title: 'Wolny od długu', desc: 'Spłać kredyt w całości.', check: (s) => (s.stats.loansRepaid || 0) >= 1 && (s.loans?.length || 0) === 0 },
  { id: 'negotiator', icon: '🤝', title: 'Twardy negocjator', desc: 'Wynegocjuj podwyżkę.', check: (s) => (s.stats.raisesWon || 0) >= 1 },
];

export const HELP_STEPS = [
  { icon: '👆', title: 'Pracuj i zarabiaj', text: 'Klikaj „Pracuj”, by zgarniać dniówkę. Każde kliknięcie zużywa 10 energii, która regeneruje się z czasem. Twoja pensja wpływa też automatycznie.' },
  { icon: '🎓', title: 'Rozwijaj karierę', text: 'Kończ kursy i studia, awansuj na lepsze stanowiska i podnoś pensję. Raz w roku możesz też negocjować podwyżkę — szanse rosną z kwalifikacjami i produktywnością.' },
  { icon: '📈', title: 'Inwestuj', text: 'Kupuj akcje na giełdzie, handluj kryptowalutami, wpłacaj na konto oszczędnościowe i zakładaj lokaty. Kursy i prowizje zależą od Twoich wyborów.' },
  { icon: '🏦', title: 'Kredyty to nie darmowe pieniądze', text: 'W zakładce Inwestycje możesz wziąć kredyt do wysokości swojego limitu. Rata obciąża miesięczny budżet, a niespłacona rata powiększa dług. Kredyt spłacisz wcześniej w dowolnym momencie.' },
  { icon: '🏪', title: 'Buduj majątek', text: 'Kupuj biznesy i nieruchomości, które generują miesięczny dochód nawet wtedy, gdy nie klikasz. Nieruchomości z czasem drożeją.' },
  { icon: '🌿', title: 'Zadbaj o siebie', text: 'Mieszkanie, transport i dobrostan wpływają na zdrowie, szczęście i energię, a te — na produktywność i życie. Pamiętaj o rosnących kosztach utrzymania i inflacji.' },
  { icon: '⏳', title: 'Czas płynie', text: 'Rok życia mija w 36 sekund, a miesiąc w 3 sekundy. Koszty utrzymania rosną z każdym rokiem. Emerytura czeka w wieku 65 lat, a po śmierci postaci możesz rozpocząć kolejne pokolenie z dziedzictwem.' },
];
