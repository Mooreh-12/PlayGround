// ─────────────────────────────────────────────────────────────
//  PUSZKOMAT 100 000 000 — konfiguracja świata, ekonomii i tekstów
//  Inspiracja: Kaucja Mać (parking, butelkomat, narzędzia, gołębie, skille)
// ─────────────────────────────────────────────────────────────
import {
  roundMoney, formatInt, formatNumber, formatMoney, formatMoneyCompact, formatMoneyWhole,
  formatDuration, formatUpgradeValue, formatSkillEffect,
  getContentEntry, getContentField, localizeFields, getSpeakerLines,
} from './i18n.js';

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
export const CART_POS = { x: 7.6, z: 12.6 };
export const VACUUM_POS = { x: -7.6, z: 12.6 };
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
  {
    id: 'hands', name: 'Ręce', icon: 'hand', tone: 'orange',
    tagline: 'Zręczne dłonie — szybsze zbieranie puszek i butelek',
    maxLevel: 30, baseCost: 25, growth: 1.5,
    tiers: ['Gołe ręce', 'Rękawiczki', 'Pewny chwyt', 'Szybkie palce', 'Magnetyczne dłonie'],
    value: (l) => 1 + 0.06 * (l - 1),
    format: (v) => `+${Math.round((v - 1) * 100)}% tempa zbierania`,
  },
  {
    id: 'shovel', name: 'Łopata', icon: 'shovel', tone: 'orange',
    tagline: 'Kopie zwroty wprost ze sterty, gdy stoisz przy niej',
    maxLevel: 32, baseCost: 60, growth: 1.56, startLevel: 0,
    tiers: ['Brak', 'Łopata z szopy', 'Łopata z targu', 'Łopata górnicza', 'Łopata tytanowa', 'Koparka złomiarza'],
    value: (l) => (l <= 0 ? 0 : 0.25 * l * Math.pow(1.10, l - 1)),
    format: (v) => (v <= 0 ? 'Brak łopaty' : `${formatNumber(v, 1)} szt./s przy stercie`),
  },
  {
    id: 'vacuum', name: 'Odkurzacz przemysłowy', icon: 'vacuum', tone: 'cyan',
    tagline: 'Automatycznie zasysa zwroty ze sterty prosto do plecaka',
    maxLevel: 30, baseCost: 1400, growth: 1.62, startLevel: 0,
    tiers: ['Brak', 'Odkurzacz warsztatowy', 'Odkurzacz budowlany', 'Cyklon', 'Odkurzacz kosmiczny'],
    value: (l) => (l <= 0 ? 0 : 0.3 * l * Math.pow(1.11, l - 1)),
    format: (v) => (v <= 0 ? 'Brak odkurzacza' : `${formatNumber(v, 1)} szt./s automatycznie`),
  },
  {
    id: 'cart', name: 'Wózek sklepowy', icon: 'cart', tone: 'green',
    tagline: 'Wypakuj plecak do wózka i podwieź cały ładunek do kaucjomatu',
    maxLevel: 40, baseCost: 90, growth: 1.55, startLevel: 0,
    tiers: ['Brak', 'Wózek sklepowy', 'Wózek ogrodowy', 'Platforma transportowa', 'Taśmociąg na kółkach', 'TIR złomiarza'],
    value: (l) => (l <= 0 ? 0 : Math.round(120 * Math.pow(1.16, l - 1))),
    format: (v) => (v <= 0 ? 'Brak wózka' : `${formatInt(v)} szt. pojemności`),
  },
  {
    id: 'cartMotor', name: 'Napęd wózka', icon: 'robot', tone: 'lime',
    tagline: 'Szybszy załadunek plecaka i rozładunek wózka w kaucjomacie',
    maxLevel: 25, baseCost: 260, growth: 1.68, startLevel: 0,
    tiers: ['Brak', 'Silniczek od wycieraczek', 'Akumulator rowerowy', 'Napęd przemysłowy', 'Turbo-wózek'],
    value: (l) => (l <= 0 ? 0 : 1 + 0.15 * l),
    format: (v) => (v <= 0 ? 'Brak napędu' : `+${Math.round((v - 1) * 100)}% tempa wózka`),
  },
  {
    id: 'grabber', name: 'Chwytak teleskopowy', icon: 'grabber', tone: 'yellow',
    tagline: 'Dłuższe ramię magnesu — sięgasz po zwroty z większej odległości',
    maxLevel: 22, baseCost: 700, growth: 1.6, startLevel: 0,
    tiers: ['Brak', 'Chwytak z allegro', 'Wysięgnik', 'Chwytak hydrauliczny', 'Ramię kosmiczne'],
    value: (l) => (l <= 0 ? 0 : 1 + 0.12 * l),
    format: (v) => (v <= 0 ? 'Brak chwytaka' : `+${Math.round((v - 1) * 100)}% zasięgu magnesu`),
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
  {
    id: 'titanShovel', name: 'Łopata tytanowa', icon: 'shovel', tone: 'orange', cost: 60000,
    desc: '+75% wydajności łopaty i +20% szansy na złotą puszkę',
    flavor: 'Lżejsza niż aluminiowa, a kopie jak trzy osiedlowe ekipy.',
  },
  {
    id: 'cartTarp', name: 'Plandeka na wózek', icon: 'cart', tone: 'green', cost: 80000,
    desc: '+35% pojemności wózka sklepowego',
    flavor: 'Nic nie wypadnie na dziurach — nawet po trzecim rondzie.',
  },
  {
    id: 'cartEngine', name: 'Silnik wózka', icon: 'robot', tone: 'lime', cost: 900000,
    desc: 'Wózek ładuje i opróżnia 1,6× szybciej, +25% pojemności',
    flavor: 'Cichy, elektryczny i zdecydowanie za szybki na osiedlowy chodnik.',
  },
  {
    id: 'hepaFilter', name: 'Filtr HEPA', icon: 'wind', tone: 'cyan', cost: 1500000,
    desc: 'Odkurzacz przemysłowy działa 1,8× szybciej',
    flavor: 'Zatrzymuje pył, okruchy i plotki z trzeciego piętra.',
  },
  {
    id: 'loyaltyCard', name: 'Karta stałego klienta', icon: 'tag', tone: 'yellow', cost: 5000000,
    desc: '+20% nagród ze zleceń i +10% doświadczenia',
    flavor: 'Pieczątka za każdą wizytę w kaucjomacie. Dziesiąta pieczątka smakuje jak kebab.',
  },
];

// ── Drzewko umiejętności (punkty za poziomy) ─────────────────
// Każdy stopień kosztuje 1 punkt umiejętności.
export const SKILLS = [
  // Zbieranie i narzędzia
  {
    id: 'bigBag', name: 'Większa torba', icon: 'backpack', tone: 'orange', maxRank: 5, cat: 'Zbieranie i narzędzia',
    desc: 'Doszyte kieszenie i mocniejsze szwy — więcej miejsca na zdobycz.',
    effect: (r) => `+${Math.round(r * 12)}% pojemności`,
  },
  {
    id: 'efficientPack', name: 'Pakowanie na styk', icon: 'pack', tone: 'green', maxRank: 20, cat: 'Zbieranie i narzędzia',
    desc: 'Każdy centymetr plecaka zostaje wykorzystany.',
    effect: (r) => `+${Math.round(r * 2)}% pojemności plecaka`,
  },
  {
    id: 'canCatch', name: 'Chwyt puszek', icon: 'magnet', tone: 'cyan', maxRank: 5, cat: 'Zbieranie i narzędzia',
    desc: 'Magnes łapie puszki szybciej i z większej odległości.',
    effect: (r) => `+${Math.round(r * 18)}% tempa · +${Math.round(r * 5)}% zasięgu`,
  },
  {
    id: 'bottleCatch', name: 'Chwyt butelek', icon: 'bottle', tone: 'green', maxRank: 5, cat: 'Zbieranie i narzędzia',
    desc: 'Butelki są śliskie, ale wprawiona ręka sobie z nimi radzi.',
    effect: (r) => `+${Math.round(r * 35)}% tempa · +${Math.round(r * 6)}% zasięgu`,
  },
  {
    id: 'ironGrip', name: 'Żelazny uścisk', icon: 'hand', tone: 'orange', maxRank: 30, cat: 'Zbieranie i narzędzia',
    desc: 'Trening dłoni sprawia, że każdy przedmiot trafia do torby błyskawicznie.',
    effect: (r) => `+${r * 3}% tempa zbierania`,
  },
  {
    id: 'longReach', name: 'Długie ręce', icon: 'grabber', tone: 'yellow', maxRank: 25, cat: 'Zbieranie i narzędzia',
    desc: 'Magnes obejmuje coraz większy kawałek sterty.',
    effect: (r) => `+${r * 2}% zasięgu magnesu`,
  },
  {
    id: 'magnetOil', name: 'Oliwa do magnesu', icon: 'magnet', tone: 'cyan', maxRank: 25, cat: 'Zbieranie i narzędzia',
    desc: 'Nasmarowany magnes wciąga zwroty szybciej i szerzej.',
    effect: (r) => `+${r * 2}% tempa · +${r}% zasięgu`,
  },
  {
    id: 'shovelMaster', name: 'Mistrz łopaty', icon: 'shovel', tone: 'orange', maxRank: 30, cat: 'Zbieranie i narzędzia',
    desc: 'Rytmiczne kopanie przy stercie wchodzi w krew.',
    effect: (r) => `+${r * 5}% wydajności łopaty`,
  },
  {
    id: 'vacuumTech', name: 'Serwis odkurzacza', icon: 'vacuum', tone: 'cyan', maxRank: 30, cat: 'Zbieranie i narzędzia',
    desc: 'Czyszczenie filtra i wymiana dyszy to podstawa.',
    effect: (r) => `+${r * 5}% wydajności odkurzacza`,
  },
  {
    id: 'cleanSweep', name: 'Czysty zaciąg', icon: 'target', tone: 'lime', maxRank: 20, cat: 'Zbieranie i narzędzia',
    desc: 'Łopata i odkurzacz pracują jak jedna ekipa porządkowa.',
    effect: (r) => `+${r * 4}% wydajności łopaty i odkurzacza`,
  },
  {
    id: 'stamina', name: 'Kondycja', icon: 'boot', tone: 'lime', maxRank: 25, cat: 'Zbieranie i narzędzia',
    desc: 'Poranne rozciąganie i biegi wokół sterty.',
    effect: (r) => `+${r * 2}% szybkości ruchu`,
  },
  {
    id: 'sprinter', name: 'Maratończyk', icon: 'boot', tone: 'lime', maxRank: 5, cat: 'Zbieranie i narzędzia',
    desc: 'Codzienne biegi po placu robią swoje.',
    effect: (r) => `+${Math.round(r * 6)}% szybkości ruchu`,
  },
  // Wózek sklepowy
  {
    id: 'cartPacker', name: 'Pakowanie wózka', icon: 'cart', tone: 'green', maxRank: 30, cat: 'Wózek sklepowy',
    desc: 'Wieża z puszek na wózku nie ma prawa się przewrócić.',
    effect: (r) => `+${r * 4}% pojemności wózka`,
  },
  {
    id: 'cartRush', name: 'Szybki rozładunek', icon: 'bolt', tone: 'yellow', maxRank: 25, cat: 'Wózek sklepowy',
    desc: 'Sprawny załadunek i zrzut w kaucjomacie.',
    effect: (r) => `+${r * 6}% tempa wózka`,
  },
  {
    id: 'cartRange', name: 'Bezprzewodowy wózek', icon: 'robot', tone: 'cyan', maxRank: 15, cat: 'Wózek sklepowy',
    desc: 'Wózek sam podjeżdża po plecak, gdy tylko podejdziesz bliżej.',
    effect: (r) => `+${(r * 0.12).toFixed(1)} m zasięgu załadunku`,
  },
  // Ekonomia i zlecenia
  {
    id: 'valueSense', name: 'Czujka na kaucję', icon: 'tag', tone: 'lime', maxRank: 5, cat: 'Ekonomia i zlecenia',
    desc: 'Lepsze wyczucie cen — każda puszka i butelka jest warta więcej.',
    effect: (r) => `+${Math.round(r * 6)}% wartości`,
  },
  {
    id: 'haggler', name: 'Targowanie się', icon: 'contract', tone: 'yellow', maxRank: 5, cat: 'Ekonomia i zlecenia',
    desc: 'Zawsze wynegocjujesz lepszą stawkę przy okienku.',
    effect: (r) => `+${Math.round(r * 7)}% wartości zwrotów`,
  },
  {
    id: 'bottleExpert', name: 'Znawca szkła', icon: 'bottle', tone: 'green', maxRank: 20, cat: 'Ekonomia i zlecenia',
    desc: 'Wiesz, jak wycenić szkło i puszki — cała partia idzie po lepszej cenie.',
    effect: (r) => `+${r * 2}% wartości zwrotów`,
  },
  {
    id: 'goldRefiner', name: 'Rafiner złota', icon: 'star', tone: 'yellow', maxRank: 20, cat: 'Ekonomia i zlecenia',
    desc: 'Złote puszki to nie śmieci — wprawne oko wypatruje ich częściej.',
    effect: (r) => `+${formatNumber(r * 0.1, 1)} pkt proc. szansy na złotą puszkę`,
  },
  {
    id: 'scrapSense', name: 'Węch na złom', icon: 'tag', tone: 'lime', maxRank: 30, cat: 'Ekonomia i zlecenia',
    desc: 'Wyczuwasz, gdzie kaucjomat zapłaci najlepiej.',
    effect: (r) => `+${r * 2}% wartości zwrotów`,
  },
  {
    id: 'tipJar', name: 'Słoik na napiwki', icon: 'coin', tone: 'yellow', maxRank: 20, cat: 'Ekonomia i zlecenia',
    desc: 'Drobne od klientów same wpadają do słoika.',
    effect: (r) => `+${formatNumber(r * 1.5, 1)}% wartości zwrotów`,
  },
  {
    id: 'frugal', name: 'Skrzętna księgowość', icon: 'coin', tone: 'yellow', maxRank: 20, cat: 'Ekonomia i zlecenia',
    desc: 'Każdy grosz na ulepszenia ma znaczenie.',
    effect: (r) => `-${Math.min(20, r)}% kosztów ulepszeń`,
  },
  {
    id: 'gearDiscount', name: 'Łowca okazji', icon: 'shop', tone: 'cyan', maxRank: 15, cat: 'Ekonomia i zlecenia',
    desc: 'Znasz wszystkie promocje i sklepy z odzyskiem.',
    effect: (r) => `-${Math.round(r * 1.2)}% cen sprzętu`,
  },
  {
    id: 'charisma', name: 'Charyzma', icon: 'target', tone: 'green', maxRank: 5, cat: 'Ekonomia i zlecenia',
    desc: 'Zleceniodawcy chętniej dorzucają coś do koperty.',
    effect: (r) => `+${Math.round(r * 8)}% nagród ze zleceń`,
  },
  {
    id: 'questPro', name: 'Zleceniowiec', icon: 'contract', tone: 'green', maxRank: 25, cat: 'Ekonomia i zlecenia',
    desc: 'Znasz rynek zleceń na pamięć.',
    effect: (r) => `+${r * 4}% nagród ze zleceń`,
  },
  {
    id: 'achiever', name: 'Kolekcjoner trofeów', icon: 'trophy', tone: 'yellow', maxRank: 20, cat: 'Ekonomia i zlecenia',
    desc: 'Trofea są dla Ciebie równie ważne jak gotówka.',
    effect: (r) => `+${r * 5}% nagród z trofeów`,
  },
  {
    id: 'crateLuck', name: 'Łowca skrzynek', icon: 'box', tone: 'yellow', maxRank: 20, cat: 'Ekonomia i zlecenia',
    desc: 'Dostawcy wiedzą, że u Ciebie skrzynka nie poleży.',
    effect: (r) => `+${r * 5}% nagród z dostaw · -${Math.min(30, Math.round(r * 1.5))}% czasu oczekiwania`,
  },
  // Rozwój i poziomy
  {
    id: 'scholar', name: 'Terminarz', icon: 'book', tone: 'cyan', maxRank: 5, cat: 'Rozwój i poziomy',
    desc: 'Prowadzisz zeszycik z cenami i notujesz każdy zwrot.',
    effect: (r) => `+${Math.round(r * 10)}% doświadczenia`,
  },
  {
    id: 'xpBrain', name: 'Mózg złomiarza', icon: 'book', tone: 'cyan', maxRank: 30, cat: 'Rozwój i poziomy',
    desc: 'Każdy dzień na placu to nowa lekcja.',
    effect: (r) => `+${r * 3}% doświadczenia`,
  },
  {
    id: 'recyclingPro', name: 'Profesjonalny recykling', icon: 'recycle', tone: 'green', maxRank: 20, cat: 'Rozwój i poziomy',
    desc: 'Certyfikaty i szkolenia przekładają się na szybsze poziomy.',
    effect: (r) => `+${r * 4}% doświadczenia`,
  },
  {
    id: 'goldenEye', name: 'Sokole oko', icon: 'star', tone: 'yellow', maxRank: 5, cat: 'Rozwój i poziomy',
    desc: 'Wypatrujesz w stercie złote puszki warte dziesięć razy więcej.',
    effect: (r) => `+${formatNumber(r * 1.2, 1)} pkt proc. na złotą puszkę`,
  },
  {
    id: 'luckyFind', name: 'Szczęśliwy znalazca', icon: 'sparkle', tone: 'yellow', maxRank: 5, cat: 'Rozwój i poziomy',
    desc: 'Im dłużej grzebiesz w stercie, tym częściej wpada złoto.',
    effect: (r) => `+${Math.round(r * 10)}% szansy na złotą puszkę`,
  },
  {
    id: 'goldenTouch', name: 'Złoty dotyk', icon: 'star', tone: 'yellow', maxRank: 30, cat: 'Rozwój i poziomy',
    desc: 'Wszystko, czego dotkniesz, zaczyna błyszczeć.',
    effect: (r) => `+${formatNumber(r * 0.15, 1)} pkt proc. szansy na złotą puszkę`,
  },
  {
    id: 'magpie', name: 'Sroka', icon: 'sparkle', tone: 'pink', maxRank: 20, cat: 'Rozwój i poziomy',
    desc: 'Ciągnie Cię do każdego błyszczącego kawałka złota.',
    effect: (r) => `+${r * 4}% szansy na złotą puszkę`,
  },
  // Automatyzacja
  {
    id: 'swiftDeposit', name: 'Szybki zrzut', icon: 'bolt', tone: 'yellow', maxRank: 5, cat: 'Automatyzacja',
    desc: 'Wrzucasz zawartość torby do kaucjomatu bez ociągania.',
    effect: (r) => `+${Math.round(r * 12)}% tempa kaucjomatu`,
  },
  {
    id: 'depositTurbo', name: 'Turbo kaucjomatu', icon: 'recycle', tone: 'green', maxRank: 25, cat: 'Automatyzacja',
    desc: 'Kaucjomat dostaje skrzydeł.',
    effect: (r) => `+${r * 4}% tempa kaucjomatu`,
  },
  {
    id: 'pigeonBoss', name: 'Hodowca gołębi', icon: 'bird', tone: 'pink', maxRank: 5, cat: 'Automatyzacja',
    desc: 'Twoje gołębie dostają lepszy karmnik i lepsze trasy.',
    effect: (r) => `+${Math.round(r * 15)}% wydajności gołębi`,
  },
  {
    id: 'pigeonFeed', name: 'Ziarno premium', icon: 'bird', tone: 'pink', maxRank: 25, cat: 'Automatyzacja',
    desc: 'Lepsze ziarno, szybsze skrzydła.',
    effect: (r) => `+${r * 4}% wydajności gołębi`,
  },
  {
    id: 'nightShift', name: 'Nocna zmiana', icon: 'clock', tone: 'cyan', maxRank: 5, cat: 'Automatyzacja',
    desc: 'Gołębie pracują nocą niemal na pełnych obrotach.',
    effect: (r) => `+${Math.round(r * 8)}% efektywności offline`,
  },
  {
    id: 'offlineMaster', name: 'Magister nocnej zmiany', icon: 'clock', tone: 'cyan', maxRank: 20, cat: 'Automatyzacja',
    desc: 'Nawet gdy śpisz, plac pracuje na pełnych obrotach.',
    effect: (r) => `+${formatNumber(r * 1.5, 1)}% efektywności offline`,
  },
  {
    id: 'dronePilot', name: 'Pilot drona', icon: 'drone', tone: 'blue', maxRank: 25, cat: 'Automatyzacja',
    desc: 'Dron lata coraz szybciej i wraca po kolejny ładunek.',
    effect: (r) => `-${Math.min(55, Math.round(r * 2.2))}% czasu lotu drona`,
  },
  // Moce specjalne
  {
    id: 'powerSurge', name: 'Przeciążenie', icon: 'battery', tone: 'orange', maxRank: 5, cat: 'Moce specjalne',
    desc: 'Moce specjalne trwają dłużej i ładują się szybciej.',
    effect: (r) => `+${Math.round(r * 10)}% czasu trwania · -${Math.round(r * 6)}% odnowienia`,
  },
  {
    id: 'powerEcho', name: 'Echo mocy', icon: 'bolt', tone: 'orange', maxRank: 20, cat: 'Moce specjalne',
    desc: 'Każde użycie mocy zostawia wibrację, która szybciej ją odnawia.',
    effect: (r) => `-${Math.min(30, Math.round(r * 1.5))}% odnowienia mocy`,
  },
  {
    id: 'powerAmp', name: 'Wzmacniacz mocy', icon: 'battery', tone: 'lime', maxRank: 20, cat: 'Moce specjalne',
    desc: 'Moce działają dłużej i mocniej.',
    effect: (r) => `+${r * 2}% czasu trwania mocy`,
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

const BASE_SPEAKER_LINES = [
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

// Localized, live view over the current-language speaker lines.
export const SPEAKER_LINES = new Proxy(BASE_SPEAKER_LINES, {
  get(target, prop) {
    const lines = getSpeakerLines(target);
    if (prop === 'length') return lines.length;
    if (typeof prop === 'string' && /^\d+$/.test(prop)) return lines[Number(prop)];
    const value = Reflect.get(lines, prop, lines);
    return typeof value === 'function' ? value.bind(lines) : value;
  },
});

// ── Localization of data definitions (live getters) ─────────
function installUpgradeLocalization(def) {
  const id = def.id;
  const originalFormat = def.format;
  const originalMaxLabel = def.maxLabel;
  const originalTiers = def.tiers;
  localizeFields(def, 'upgrades', id, ['name', 'tagline']);
  Object.defineProperty(def, 'tiers', {
    configurable: true,
    enumerable: true,
    get() {
      return getContentField('upgrades', id, 'tiers', originalTiers);
    },
  });
  const hasTemplate = (v) => {
    const entry = getContentEntry('upgrades', id);
    return !!entry && (typeof entry.format === 'string' || (Number(v) <= 0 && typeof entry.formatZero === 'string'));
  };
  def.format = (v) => (hasTemplate(v) ? formatUpgradeValue(id, v) : originalFormat(v));
  if (typeof originalMaxLabel === 'function') {
    def.maxLabel = (v) => (hasTemplate(v) ? formatUpgradeValue(id, v) : originalMaxLabel(v));
  }
}

function installGearLocalization(def) {
  localizeFields(def, 'gear', def.id, ['name', 'desc', 'flavor']);
}

function installSkillLocalization(def) {
  const id = def.id;
  const originalEffect = def.effect;
  localizeFields(def, 'skills', id, ['name', 'cat', 'desc']);
  def.effect = (r) => {
    const entry = getContentEntry('skills', id);
    if (entry && typeof entry.effect === 'string' && entry.effect.trim()) return formatSkillEffect(id, r);
    return originalEffect(r);
  };
}

function installBoostLocalization(def) {
  localizeFields(def, 'boosts', def.id, ['name', 'desc', 'intro']);
}

UPGRADES.forEach(installUpgradeLocalization);
GEAR.forEach(installGearLocalization);
SKILLS.forEach(installSkillLocalization);
BOOSTS.forEach(installBoostLocalization);

export const UPGRADE_MAP = Object.fromEntries(UPGRADES.map((u) => [u.id, u]));
export const GEAR_MAP = Object.fromEntries(GEAR.map((g) => [g.id, g]));
export const SKILL_MAP = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
export const BOOST_MAP = Object.fromEntries(BOOSTS.map((b) => [b.id, b]));

export const UPGRADE_KEYS = UPGRADES.map((u) => u.id);
export const GEAR_KEYS = GEAR.map((g) => g.id);
export const SKILL_KEYS = SKILLS.map((s) => s.id);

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
  const rk = (id) => Number(sk[id]) || 0;

  const bigBag = rk('bigBag');
  const efficientPack = rk('efficientPack');
  const canCatch = rk('canCatch');
  const bottleCatch = rk('bottleCatch');
  const swiftDeposit = rk('swiftDeposit');
  const depositTurbo = rk('depositTurbo');
  const goldenEye = rk('goldenEye');
  const valueSense = rk('valueSense');
  const haggler = rk('haggler');
  const scrapSense = rk('scrapSense');
  const tipJar = rk('tipJar');
  const bottleExpert = rk('bottleExpert');
  const goldRefiner = rk('goldRefiner');
  const sprinter = rk('sprinter');
  const stamina = rk('stamina');
  const scholar = rk('scholar');
  const xpBrain = rk('xpBrain');
  const recyclingPro = rk('recyclingPro');
  const pigeonBoss = rk('pigeonBoss');
  const pigeonFeed = rk('pigeonFeed');
  const powerSurge = rk('powerSurge');
  const powerEcho = rk('powerEcho');
  const powerAmp = rk('powerAmp');
  const luckyFind = rk('luckyFind');
  const goldenTouch = rk('goldenTouch');
  const magpie = rk('magpie');
  const nightShift = rk('nightShift');
  const offlineMaster = rk('offlineMaster');
  const charisma = rk('charisma');
  const questPro = rk('questPro');
  const achiever = rk('achiever');
  const crateLuck = rk('crateLuck');
  const frugal = rk('frugal');
  const gearDiscount = rk('gearDiscount');
  const ironGrip = rk('ironGrip');
  const longReach = rk('longReach');
  const magnetOil = rk('magnetOil');
  const shovelMaster = rk('shovelMaster');
  const vacuumTech = rk('vacuumTech');
  const cleanSweep = rk('cleanSweep');
  const cartPacker = rk('cartPacker');
  const cartRush = rk('cartRush');
  const cartRangeSkill = rk('cartRange');
  const dronePilot = rk('dronePilot');

  const glovesLvl = lv('gloves');
  const radarLvl = lv('radar');
  const manualLvl = lv('manual');
  const batteryLvl = lv('battery');
  const handsLvl = lv('hands', 1);
  const shovelLvl = lv('shovel', 0);
  const vacuumLvl = lv('vacuum', 0);
  const cartLvl = lv('cart', 0);
  const cartMotorLvl = lv('cartMotor', 0);
  const grabberLvl = lv('grabber', 0);

  const handsMult = 1 + 0.06 * Math.max(0, handsLvl - 1);
  const grabberMult = grabberLvl <= 0 ? 1 : 1 + 0.12 * grabberLvl;
  const reachMult = (1 + 0.02 * longReach) * (1 + 0.01 * magnetOil) * grabberMult;
  const gripMult = (1 + 0.03 * ironGrip) * handsMult * (1 + 0.02 * magnetOil);

  const capacity = Math.round(
    (25 + 15 * (lv('capacity') - 1)) * (g.turboPack ? 1.5 : 1) * (1 + 0.12 * bigBag) * (1 + 0.02 * efficientPack),
  );
  const magnetRadius = (2.4 + 0.3 * (lv('magnet') - 1)) * (g.megaMagnet ? 1.35 : 1) * reachMult;
  const canRadius = magnetRadius * (1 + 0.05 * canCatch);
  const bottleRadius = magnetRadius * 0.82 * (1 + 0.06 * bottleCatch);
  const speed = (6.0 + 0.5 * (lv('speed') - 1)) * (g.rubberWheels ? 1.2 : 1) * (g.exoFrame ? 1.35 : 1)
    * (1 + 0.06 * sprinter) * (1 + 0.02 * stamina);

  const valueBaseMult = (g.premium ? 1.25 : 1) * (g.sortingTable ? 1.2 : 1) * (g.koncesja ? 1.3 : 1)
    * (1 + 0.06 * valueSense) * (1 + 0.07 * haggler) * (1 + 0.02 * scrapSense) * (1 + 0.015 * tipJar)
    * (1 + 0.02 * bottleExpert);
  const canValue = 0.5 * Math.pow(1.12, lv('value') - 1) * valueBaseMult;
  const bottleValue = canValue * BOTTLE_VALUE_FACTOR;

  const depositRate = (60 + 25 * (lv('deposit') - 1)) * (g.expressTape ? 2.5 : 1) * (g.autoLine ? 1.5 : 1)
    * (1 + 0.12 * swiftDeposit) * (1 + 0.04 * depositTurbo);

  const autoMult = (g.pigeonTower ? 2 : 1) * (g.autoLine ? 1.4 : 1) * (g.koncesja ? 1.5 : 1)
    * (1 + 0.15 * pigeonBoss) * (1 + 0.04 * pigeonFeed);
  const autoBase = lv('auto') <= 0 ? 0 : lv('auto') * 0.8 * Math.pow(1.22, lv('auto') - 1);
  const autoRate = autoBase * autoMult;
  const helperCount = lv('auto') <= 0 ? 0 : Math.min(6, 1 + Math.floor((lv('auto') - 1) / 3));

  const pickupRate = (9 + 2 * (lv('magnet') - 1)) * (g.megaMagnet ? 1.3 : 1) * (g.exoFrame ? 1.25 : 1)
    * (1 + 0.18 * canCatch) * (1 + 0.08 * (glovesLvl - 1)) * gripMult;
  const bottleRate = (3.2 + 0.5 * (lv('magnet') - 1)) * (g.megaMagnet ? 1.25 : 1)
    * (1 + 0.35 * bottleCatch) * (1 + 0.10 * (glovesLvl - 1)) * gripMult;

  const goldenChance = Math.min(
    0.25,
    (0.028 + 0.012 * goldenEye + 0.004 * (radarLvl - 1) + 0.0015 * goldenTouch + 0.001 * goldRefiner)
      * (g.goldenGloves ? 1.5 : 1) * (g.titanShovel ? 1.2 : 1)
      * (1 + 0.10 * luckyFind) * (1 + 0.04 * magpie),
  );

  const xpMult = (1 + 0.08 * (manualLvl - 1)) * (1 + 0.10 * scholar) * (g.mentor ? 1.35 : 1)
    * (g.loyaltyCard ? 1.1 : 1) * (1 + 0.03 * xpBrain) * (1 + 0.04 * recyclingPro);
  const questRewardMult = (1 + 0.08 * charisma) * (g.mentor ? 1.25 : 1) * (g.autoLine ? 1.25 : 1)
    * (g.loyaltyCard ? 1.2 : 1) * (1 + 0.04 * questPro);
  const achievementRewardMult = 1 + 0.05 * achiever;
  const offlineEfficiency = Math.min(0.98, OFFLINE_EFFICIENCY * (1 + 0.08 * nightShift) * (1 + 0.015 * offlineMaster));
  const powerCooldownMult = Math.max(
    0.15,
    (g.superCap ? 0.65 : 1) * (1 / (1 + 0.06 * (batteryLvl - 1))) * (1 - 0.06 * powerSurge) * (1 - Math.min(0.3, 0.015 * powerEcho)),
  );
  const powerDurationMult = (g.superCap ? 1.25 : 1) * (1 + 0.035 * (batteryLvl - 1)) * (1 + 0.10 * powerSurge) * (1 + 0.02 * powerAmp);

  const shovelRate = shovelLvl <= 0 ? 0
    : 0.25 * shovelLvl * Math.pow(1.10, shovelLvl - 1)
      * (g.titanShovel ? 1.75 : 1) * (1 + 0.05 * shovelMaster) * (1 + 0.04 * cleanSweep);
  const vacuumRate = vacuumLvl <= 0 ? 0
    : 0.3 * vacuumLvl * Math.pow(1.11, vacuumLvl - 1)
      * (g.hepaFilter ? 1.8 : 1) * (1 + 0.05 * vacuumTech) * (1 + 0.04 * cleanSweep);

  const cartCapacity = cartLvl <= 0 ? 0 : Math.round(
    120 * Math.pow(1.16, cartLvl - 1) * (g.cartTarp ? 1.35 : 1) * (g.cartEngine ? 1.25 : 1) * (1 + 0.04 * cartPacker),
  );
  const cartMotorMult = cartMotorLvl <= 0 ? 1 : 1 + 0.15 * cartMotorLvl;
  const cartRateBase = cartLvl <= 0 ? 0 : 60 * cartMotorMult * (g.cartEngine ? 1.6 : 1) * (1 + 0.06 * cartRush);
  const cartLoadRate = cartRateBase;
  const cartUnloadRate = cartRateBase;
  const cartRange = 2.7 + 0.12 * cartRangeSkill;

  const droneInterval = 16 * (1 - Math.min(0.55, 0.022 * dronePilot));
  const droneThreshold = Math.max(0.15, 0.35 - 0.006 * dronePilot);
  const crateRewardMult = 1 + 0.05 * crateLuck;
  const crateCooldownMult = 1 - Math.min(0.3, 0.015 * crateLuck);
  const upgradeDiscount = Math.min(0.2, 0.01 * frugal);
  const gearDiscountMult = Math.min(0.18, 0.012 * gearDiscount);

  // Średnia wartość zwrotu: 80% puszek + 20% butelek (tak samo dla gołębi i offline)
  const avgValue = canValue * 0.8 + bottleValue * 0.2;
  const avgXp = (XP_CAN * 0.8 + XP_BOTTLE * 0.2) * xpMult;

  return {
    capacity, magnetRadius, canRadius, bottleRadius,
    pickupRate, bottleRate, speed, canValue, bottleValue, depositRate,
    autoRate, helperCount, goldenChance, avgValue, avgXp,
    xpMult, questRewardMult, achievementRewardMult, offlineEfficiency, powerCooldownMult, powerDurationMult,
    goldMultiplier: GOLD_MULTIPLIER,
    xpCan: XP_CAN * xpMult, xpBottle: XP_BOTTLE * xpMult, xpGold: XP_GOLD * xpMult,
    autoIncome: autoRate * avgValue,
    shovelRate, vacuumRate,
    cartCapacity, cartLoadRate, cartUnloadRate, cartRange,
    droneInterval, droneThreshold,
    crateRewardMult, crateCooldownMult,
    upgradeDiscount, gearDiscount: gearDiscountMult,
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

// ── Formatting (language-aware, sourced from i18n.js) ────────
export {
  roundMoney, formatInt, formatNumber, formatMoney, formatMoneyCompact, formatMoneyWhole,
  formatDuration, formatUpgradeValue, formatSkillEffect,
};
