// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — dane gry (PRL, lipiec 1980)
// ─────────────────────────────────────────────────────────────

export const SEASON_DAYS = 18
export const GOAL = 7500
export const START_CASH = 250
export const BASE_CAPACITY = 24
export const DAY_START = 8 * 60
export const DAY_END = 20 * 60
export const MINUTES_PER_SECOND = 3.2
export const CLOSE_HOUR = 18 * 60
export const QUEUE_MAX = 5

export const START_INVENTORY = {
  koszula: 3,
  sweter: 2,
  dres: 1,
  jeansy: 1,
}

// req: wymagania dostępności (ranga / poziom inwestycji)
export const ITEMS = [
  {
    id: 'koszula', name: 'Koszula w kratę', short: 'Koszula', tier: 'pl', icon: 'shirt',
    color: '#c9783b', cost: 18, price: 34, risk: 0, rep: 1, req: {},
    desc: 'Klasyk z Łodzi. W kratę, bo w życiu trzeba mieć plan.',
  },
  {
    id: 'sweter', name: 'Sweter z wełny', short: 'Sweter', tier: 'pl', icon: 'sweater',
    color: '#b84a3c', cost: 30, price: 58, risk: 0, rep: 1, req: {},
    desc: 'Bielsko-Biała. Grzeje i wygląda, jakby kosztował więcej.',
  },
  {
    id: 'czapka', name: 'Czapka uszatka', short: 'Uszatka', tier: 'pl', icon: 'hat',
    color: '#7b5a43', cost: 12, price: 26, risk: 0, rep: 1, req: {},
    desc: 'Na lipiec może i głupia, ale na zimę? Inwestycja.',
  },
  {
    id: 'dres', name: 'Dres „Turysta”', short: 'Dres', tier: 'pl', icon: 'tracksuit',
    color: '#386a66', cost: 44, price: 86, risk: 1, rep: 1, req: { rank: 1 },
    desc: 'Trzy paski, zero kompleksów. Król parkietu i przystanku.',
  },
  {
    id: 'kurtka', name: 'Kurtka „Deszcz”', short: 'Kurtka', tier: 'pl', icon: 'jacket',
    color: '#4d5d3a', cost: 64, price: 122, risk: 2, rep: 2, req: { rank: 2 },
    desc: 'Nieprzemakalna podobno. Sprawdzimy w październiku.',
  },
  {
    id: 'garnitur', name: 'Garnitur „Wesele”', short: 'Garnitur', tier: 'pl', icon: 'suit',
    color: '#3c3a52', cost: 130, price: 252, risk: 3, rep: 3, req: { rank: 3 },
    desc: 'Na wesele, chrzciny i zebranie zakładowe. Wszędzie pasuje.',
  },
  {
    id: 'jeansy', name: 'Jeansy z USA', short: 'Jeansy USA', tier: 'west', icon: 'jeans',
    color: '#355f96', cost: 120, price: 295, risk: 16, rep: 3, req: {},
    desc: 'Prawdziwe USA. Wartość: jak złoto. Rola: towar i łapówka.',
  },
  {
    id: 'hawajska', name: 'Koszula z Hawajów', short: 'Hawajska', tier: 'west', icon: 'hawaiian',
    color: '#d56a3a', cost: 74, price: 172, risk: 10, rep: 2, req: {},
    desc: 'Wzór: zachód słońca nad Wisłą. Import prosto z portu.',
  },
  {
    id: 'adidasy', name: 'Adidasy z RFN', short: 'Adidasy', tier: 'west', icon: 'sneaker',
    color: '#e2d5b8', cost: 155, price: 352, risk: 15, rep: 3, req: { rank: 1 },
    desc: 'Trzy paski gwarantują szybkie tempo sprzedaży.',
  },
  {
    id: 'shetland', name: 'Sweter shetlandzki', short: 'Shetland', tier: 'west', icon: 'sweater',
    color: '#6f8a55', cost: 104, price: 228, risk: 12, rep: 2, req: { rank: 2 },
    desc: 'Miękki jak obietnice przedwyborcze. Tylko lepszy.',
  },
  {
    id: 'bomber', name: 'Kurtka bomber', short: 'Bomber', tier: 'west', icon: 'bomber',
    color: '#6b4f2d', cost: 235, price: 510, risk: 22, rep: 4, req: { rank: 3 },
    desc: 'Lotnicza elegancja z Zachodu. Klienci się o nią biją.',
  },
  {
    id: 'trencz', name: 'Trencz z Londynu', short: 'Trencz', tier: 'west', icon: 'trench',
    color: '#b39262', cost: 390, price: 880, risk: 30, rep: 5, req: { rank: 4 },
    desc: 'Wyglądasz jak z telewizji. Tej zachodniej.',
  },
]

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map(i => [i.id, i]))

export const UPGRADES = [
  {
    id: 'sign', name: 'Szyld i neon', icon: 'sign', max: 3, costs: [420, 1050, 2300],
    desc: '+14% klientów na poziom. Neon przyciąga wzrok i portfele.',
    effect: lvl => `+${lvl * 14}% klientów`,
  },
  {
    id: 'stand', name: 'Lada z gablotą', icon: 'stand', max: 3, costs: [550, 1400, 3000],
    desc: '+6% cen sprzedaży na poziom. Prestiż kosztuje, ale się zwraca.',
    effect: lvl => `+${lvl * 6}% cen`,
  },
  {
    id: 'storage', name: 'Magazynek pod ladą', icon: 'box', max: 3, costs: [320, 780, 1650],
    desc: '+8 miejsc na towar na poziom. Więcej miejsca, więcej interesu.',
    effect: lvl => `+${lvl * 8} miejsc`,
  },
  {
    id: 'pewex', name: 'Kontakt w Pewexie', icon: 'pewex', max: 2, costs: [1500, 3400],
    desc: 'Import -12% ceny i +1 limit towaru z Zachodu na poziom.',
    effect: lvl => `import -${lvl * 12}%`,
  },
  {
    id: 'calc', name: 'Kalkulator kieszonkowy', icon: 'calc', max: 3, costs: [280, 720, 1550],
    desc: '+10% szansy na targowanie i +3% cen na poziom.',
    effect: lvl => `+${lvl * 10}% targowania, +${lvl * 3}% cen`,
  },
  {
    id: 'screen', name: 'Parawan i zasłonka', icon: 'screen', max: 2, costs: [750, 1800],
    desc: '-20% podejrzeń milicji na poziom. Ciekawe, co tam stoi...',
    effect: lvl => `-${lvl * 20}% podejrzeń`,
  },
]

export const UPGRADE_BY_ID = Object.fromEntries(UPGRADES.map(u => [u.id, u]))

export const RANKS = [
  {
    name: 'Dorabiacz z walizki', min: 0, priceBonus: 0, trafficBonus: 0,
    desc: 'Każdy od czegoś zaczynał. Ty zaczynasz od straganu i siedmiu ciuchów.',
  },
  {
    name: 'Znawca ciuchów', min: 18, priceBonus: 0.02, trafficBonus: 0.06,
    desc: '+2% cen, +6% klientów. Odblokowuje dres, adidasy i większy przydział.',
  },
  {
    name: 'Handlarz z błyskiem', min: 55, priceBonus: 0.04, trafficBonus: 0.12,
    desc: '+4% cen, +12% klientów. Odblokowuje kurtkę, shetlandy i lepszy przydział.',
  },
  {
    name: 'Postrach Pewexu', min: 110, priceBonus: 0.07, trafficBonus: 0.20,
    desc: '+7% cen, +20% klientów, import -8%. Odblokowuje bomberkę.',
  },
  {
    name: 'Król targowiska', min: 185, priceBonus: 0.12, trafficBonus: 0.32,
    desc: '+12% cen, +32% klientów. Odblokowuje trencz z Londynu.',
  },
]

export const EVENTS = {
  normal: {
    key: 'normal', label: 'Zwykły dzień', headline: 'Targ żyje własnym rytmem',
    deck: 'Handel idzie swoim tempem, a kolejka rośnie powoli.', traffic: 1, risk: 1,
  },
  slonce: {
    key: 'slonce', label: 'Upalne lato', headline: 'Słońce praży, tłumy na targu',
    deck: 'Gorący lipiec wygonił wszystkich z mieszkań. Klientów nie zabraknie.', traffic: 1.15, risk: 1,
  },
  deszcz: {
    key: 'deszcz', label: 'Przelotny deszcz', headline: 'Deszcz przegonił klientów',
    deck: 'Parasole zamiast siatek. Dziś sprzedasz mniej, ale nikt nie zmókł.', traffic: 0.86, risk: 0.9,
  },
  wyplata: {
    key: 'wyplata', label: 'Dzień wypłaty', headline: 'Wypłaty przyszły! Portfele pełne',
    deck: 'Zakłady pracy wypłaciły pensje. Ludzie mają gest i chcą się pokazać.', traffic: 1.28, risk: 1,
  },
  festyn: {
    key: 'festyn', label: 'Festyn zakładowy', headline: 'Festyn przyciągnął spacerowiczów',
    deck: 'Orkiestra, balony i tłum ciekawskich. Dobry dzień na handel.', traffic: 1.18, risk: 1.05,
  },
  kontrola: {
    key: 'kontrola', label: 'Wzmocnione patrole', headline: 'Milicja obywatelska wzmacnia patrole',
    deck: 'Na targu pojawiło się więcej mundurów. Zachowaj spokój i czysty rachunek.', traffic: 0.96, risk: 1.25,
  },
}

// Zaplanowane dni sezonu (dzień 1 = indeks 0). Po sezonie losujemy z listy.
export const EVENT_SCHEDULE = [
  'normal', 'slonce', 'wyplata', 'normal', 'deszcz', 'festyn',
  'kontrola', 'slonce', 'wyplata', 'normal', 'deszcz', 'festyn',
  'kontrola', 'wyplata', 'slonce', 'normal', 'kontrola', 'wyplata',
]

export const MONTHS_GENITIVE = [
  'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
  'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia',
]

export function dateLabelForDay(day) {
  const d = new Date(1980, 6, 6 + day)
  return `${d.getDate()} ${MONTHS_GENITIVE[d.getMonth()]} 1980`
}

export function eventForDay(day) {
  let key
  if (day <= EVENT_SCHEDULE.length) {
    key = EVENT_SCHEDULE[day - 1]
  } else {
    const pool = ['normal', 'slonce', 'deszcz', 'wyplata', 'festyn', 'kontrola']
    key = pool[Math.floor(Math.random() * pool.length)]
  }
  return EVENTS[key]
}

export const CUSTOMERS = [
  { name: 'Pani Halina', quote: 'Czy to prawdziwe z USA? Mąż mówił, że drogo, ale co on wie.' },
  { name: 'Pan Zdzisiek', quote: 'Biorę! Tylko owijcie w gazetę, sąsiad nie może widzieć.' },
  { name: 'Krystyna z kadr', quote: 'Na wesele jak znalazł. Sąsiadka pęknie z zazdrości.' },
  { name: 'Mirek z warsztatu', quote: 'Płacę gotówką i bez pytań. Tak jak w........' },
  { name: 'Babcia Genowefa', quote: 'Dla wnuka. Albo dla siebie. Zdecyduję przy kasie.' },
  { name: 'Studentka Ania', quote: 'Mam stypendium. To znaczy: mam połowę stypendium.' },
  { name: 'Górnik Bogdan', quote: 'Braliśmy wczoraj. Dziś przyszliśmy po resztę.' },
  { name: 'Pan Mietek', quote: 'W Pewexie drożej, a tu bliżej. I jakoś tak swojsko.' },
  { name: 'Dorotka z mięsnego', quote: 'Tylko niech nikt nie widzi. Zwłaszcza szwagier.' },
  { name: 'Listonosz Henryk', quote: 'Przyniosłem pensję i od razu ją wydam. Tak trzeba.' },
  { name: 'Pani Basia', quote: 'Czy z tego będzie faktura? Żartuję, oczywiście.' },
  { name: 'Wujek Rysiek', quote: 'Kupuję, zanim rząd zmieni ceny. Znowu.' },
  { name: 'Narzeczona Kasia', quote: 'Ślub za tydzień, a ja wciąż bez ciuchów. Ratuj.' },
  { name: 'Pan Roman z PGR-u', quote: 'U nas tego nie ma. U was jest. To biorę.' },
  { name: 'Zenek z budowy', quote: 'Ekipa się zrzuciła. Mam listę i pełne portki gotówki.' },
  { name: 'Pani Wanda', quote: 'Wygląda na dobre. A przynajmniej na drogie.' },
  { name: 'Chłopak z technikum', quote: 'Mama dała na podręczniki. Podręczniki poczekają.' },
  { name: 'Kierownik Czesiek', quote: 'Oficjalnie: to na cele służbowe. Nieoficjalnie: dla siebie.' },
  { name: 'Koleżanka Bożenka', quote: 'Wszyscy będą pytać, skąd mam. Powiem: z Pewexu.' },
  { name: 'Emeryt Pan Leon', quote: 'Emerytura mała, ale gust wielki. Targuję się zawsze.' },
  { name: 'Taksówkarz Janusz', quote: 'Wiozę pasażera na dworzec, ale najpierw zakupy.' },
  { name: 'Pani z księgowości', quote: 'Liczę szybko. Jeśli się opłaca, to biorę od razu.' },
  { name: 'Baloniarz spod fontanny', quote: 'Dzień festynu, dzień cudów. Dziś stać mnie na wszystko!' },
  { name: 'Sąsiad z bloku obok', quote: 'Obiecałem żonie coś ładnego. Ty masz ładne. Biorę.' },
]

export const NARRATION = {
  intro: 'Lipiec 1980. Zielony Rynek. W kieszeni dwieście pięćdziesiąt złotych, w głowie plan na milion, a w straganie siedem ciuchów. Zaczynamy.',
  first_computer: 'Unitra Merkury 80. Cud techniki. Podobno mieści się w niej cały plan gospodarczy. Na razie mieści się katalog ciuchów.',
  first_order_pl: 'Zamówienie przyjęte. Dostawa jutro o siódmej. Punktualnie, czyli rano.',
  first_order_west: 'Towar z Zachodu. Drogi, ale klient zapłaci. Milicja też się ucieszy.',
  first_sale: 'Pierwsza sprzedaż! Interes się kręci. Powoli, ale w dobrą stronę.',
  first_west_sale: 'Jeansy z USA! W Ameryce kosztują tyle co nic, u nas tyle co wszystko.',
  first_bribe: 'Kapitan spojrzał na jeansy. Spojrzał na ciebie. Spojrzał w drugą stronę. Profesjonalizm.',
  first_takings: 'Utarg dnia właśnie zmienił właściciela. Podobno na fundusz remontu komisariatu.',
  clean_check: 'Milicja przeszukała stragan. Znalazła dwie skarpetki i gazetę. Przeprosiła i poszła.',
  high_suspicion: 'Kapitan Nowak właśnie przypomniał sobie o twoim straganie. Zbieg okoliczności. Podobno.',
  haggle_success: 'Wytargowane! Klient płaci więcej, a ty rośniesz w oczach sąsiadów.',
  haggle_fail: 'Klient się obraził. Trudno, wróci. Po obniżce.',
  no_stock: 'Klient chce coś, czego nie masz. Klasyka gatunku. Zamów towar w komputerze.',
  stock_empty: 'Półki świecą pustkami. Czas na zakupy w komputerze.',
  storage_full: 'Magazynek pęka w szwach. Czas na inwestycję albo wyprzedaż.',
  low_cash: 'Kasa świeci pustkami. Na szczęście państwo ma plan. Niestety, nie dla twojej kieszeni.',
  victory: 'Udało się! Własny sklep, własny szyld i własna księgowa. Podobno księgowa jest z milicji.',
  extend: 'Sezon się kończy, a sklep wciąż w sferze planów. Możesz dograć pięć dni. Partia w ciebie wierzy. Znaczy się: my w ciebie wierzymy.',
  rankUp: 'Awans! Jeszcze trochę i będą o tobie pisać w gazecie. Na razie w kronice towarzyskiej.',
  closed: 'Stragan zamknięty. Kasa policzona, nogi bolą, jutro znowu otwieramy.',
  milestone1000: 'Tysiąc złotych utargu! To już nie handel, to instytucja.',
  rumor: 'Plotka niesie, że na targu można dostać prawdziwe jeansy z USA. Milicja też podobno słyszała.',
}

export const NARRATION_EXTRA = {
  bribe_done: 'Jeansy zniknęły w teczce. Teczka zrobiła się podejrzanie wypukła.',
  takings_done: 'Utarg dnia przeszedł do historii. I do kieszeni kapitana.',
  inspection_risk: 'Milicjant zagląda do każdej skrzynki. Zapowiada się ciekawie.',
  order_ok: 'Klik. Zamówienie poszło. Klik. Kasa się skurczyła. Klik. Jutro będzie towar.',
}

export function sayForRankUp(rankName) {
  return `${NARRATION.rankUp} Twoja nowa ranga: ${rankName}.`
}

export function sayForDayEnd(day, cash) {
  return `Dzień ${day} za nami. W kasie ${cash} zł. Jutro znowu otwieramy — mam nadzieję, że z czystym sumieniem.`
}
