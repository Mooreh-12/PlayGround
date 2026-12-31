// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — dane gry (PRL, lipiec 1980)
// ─────────────────────────────────────────────────────────────

export const SEASON_DAYS = 18
export const GOAL = 7500
export const START_CASH = 250
export const START_USD = 0
export const BASE_CAPACITY = 24
export const DAY_START = 8 * 60
export const DAY_END = 20 * 60
export const MINUTES_PER_SECOND = 3.2
export const CLOSE_HOUR = 18 * 60
export const QUEUE_MAX = 7
export const USD_LOT = 5
export const EXCHANGE_SUSPICION = 11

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
  przydzial: {
    key: 'przydzial', label: 'Dzień przydziału', headline: 'Kolejka po przydział',
    deck: 'Plotka o dostawie papieru, cukru i octu ściągnęła na targ połowę miasta. Kolejka rośnie, zanim otworzysz stragan.', traffic: 1.24, risk: 1,
  },
}

// Zaplanowane dni sezonu (dzień 1 = indeks 0). Po sezonie losujemy z listy.
export const EVENT_SCHEDULE = [
  'normal', 'slonce', 'wyplata', 'przydzial', 'deszcz', 'festyn',
  'kontrola', 'slonce', 'wyplata', 'przydzial', 'deszcz', 'festyn',
  'kontrola', 'wyplata', 'slonce', 'przydzial', 'kontrola', 'wyplata',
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

export const CINCIARZ = {
  name: 'Bronek „Cinkciarz”',
  quote: 'Teczka? Jaka teczka? Mam tylko drobne na kawę. I trochę dolarów na wymianę.',
  offerLine: 'Kurs zależy od humoru milicji. Dziś jestem w dobrym humorze.',
}

// Główna fabuła sezonu. Cele są liczone przez Game na podstawie bieżącego stanu gry.
export const MISSIONS = [
  { id: 'poranek', title: 'Pierwszy poranek', text: 'Obsłuż 3 klientów.', type: 'served', target: 3, reward: { cash: 80, rep: 2 } },
  { id: 'lodziarz', title: 'Łodzki smak', text: 'Sprzedaj 4 koszule.', type: 'shirtsSold', target: 4, reward: { cash: 100, rep: 2 } },
  { id: 'targowanie', title: 'Twarda negocjacja', text: 'Wygraj 3 targowania.', type: 'haggleWins', target: 3, reward: { cash: 140, rep: 3 } },
  { id: 'kolejka-wiek', title: 'Król kolejki', text: 'Obsłuż 8 klientów bez straty w jednym dniu.', type: 'dayCleanServed', target: 8, reward: { cash: 220, rep: 4 } },
]

export const ACHIEVEMENTS = [
  { id: 'pierwsza-sztuka', title: 'Pierwsza sztuka', text: 'Sprzedaj pierwszy towar.', type: 'served', target: 1, icon: '👕' },
  { id: 'staly-klient', title: 'Stały klient', text: 'Obsłuż łącznie 25 klientów.', type: 'served', target: 25, icon: '🤝' },
  { id: 'targowisko', title: 'Duch targowiska', text: 'Wygraj 10 targowań.', type: 'haggleWins', target: 10, icon: '⚖️' },
  { id: 'import', title: 'Chcą towaru z Zachodu', text: 'Zamów 5 sztuk towaru importowego.', type: 'westOrdered', target: 5, icon: '📦' },
  { id: 'czysta-kontrola', title: 'Czysta skrzynka', text: 'Przejdź 3 kontrole bez mandatu lub konfiskaty.', type: 'cleanChecks', target: 3, icon: '🛡️' },
]

export const STORY_CHAPTERS = [
  {
    id: 'walizka', day: 1, kicker: 'ROZDZIAŁ I • SPADEK',
    title: 'Walizka po wuju',
    lead: 'Wujek Zygmunt zostawił Ci stragan „U Zdzisia”, siedem ciuchów i dług wdzięczności u całego Zielonego Rynku. Testament zmieścił się na kartce z zeszytu: „Nie sprzedawaj się tanio, ale sprzedawaj szybko.”',
    body: [
      'Jest lipiec 1980. Na targu mówią, że kto ma własny sklep, ten ma przyszłość. Na razie masz ladę, komputer Unitra i nazwisko, które budzi mieszane uczucia wśród sąsiadów.',
      'Kapitan Nowak z milicji już się Tobie przygląda. A gdzieś w tłumie kręci się Bronek — człowiek z teczką, który pachnie zachodnią walutą i tanim papierosem.',
    ],
    objective: { type: 'served', target: 1, label: 'Sprzedaj pierwszy towar' },
    reward: { cash: 60, rep: 2 },
    outro: 'Pierwsze złotówki trafiają do kasy. Handel ruszył, a plotka o nowym „U Zdzisia” zaczyna krążyć po targu.',
  },
  {
    id: 'teczka', day: 2, kicker: 'ROZDZIAŁ II • CZŁOWIEK Z TECZKĄ',
    title: 'Człowiek z teczką',
    lead: 'Bronek staje w kolejce z tą samą miną co zawsze: niby przypadkiem, niby po sweter, a jednak z jedną ręką na teczce.',
    body: [
      '— Wujek Zygmunt mówił, że jesteś swój — szepcze. — Prawdziwe dolary, nie żadne bony. Kupię, sprzedam, nikt nie zauważy. No, prawie nikt.',
      'Oficjalnie wymiana walut jest nielegalna. Nieoficjalnie cały targ wie, że bez dolarów nie kupisz w Pewexie nawet gumy do żucia. Każda wymiana podnosi podejrzenie milicji.',
    ],
    choice: {
      prompt: 'Bronek wyciąga rękę. Co robisz?',
      options: [
        {
          id: 'zaufaj', label: 'Podaj rękę: „Zaufajmy sobie”',
          result: 'Bronek uśmiecha się szeroko. Od dziś będziesz częściej widywał jego teczkę — i jego kursy.',
          bonus: { rep: 2 },
        },
        {
          id: 'dystans', label: 'Trzymaj dystans: „Tylko interesy”',
          result: 'Bronek wzrusza ramionami. Zrobił się ostrożniejszy, więc i milicja ma mniej powodów, żeby węszyć.',
          bonus: { suspicion: -4 },
        },
      ],
    },
    objective: { type: 'served', target: 5, label: 'Obsłuż 5 klientów na straganie' },
    reward: { cash: 90, rep: 2 },
    outro: 'Teczka znika pod marynarką, ale przede wszystkim znika kolejka. Ludzie poznali ladę, cenę i nazwisko — dobry początek własnej reputacji.',
  },
  {
    id: 'kolejka', day: 3, kicker: 'ROZDZIAŁ III • KOLEJKA',
    title: 'Kolejka',
    lead: 'Plotka o dostawie towaru rozeszła się szybciej niż komunikat zakładowy. Ludzie ustawili się w kolejce, zanim zdążyłeś podnieść markizę.',
    body: [
      'W PRL-u kolejka to instytucja społeczna. Każdy wie, po co stoi, choć nikt nie mówi tego głośno. Jeden drugiemu donosi, że „u Zdzisia podobno mają”, i tak rodzi się popyt.',
      'Klienci z tyłu kolejki też mają cierpliwość — mniejszą niż ci przy ladzie, ale mają. Jeśli ktoś odejdzie, zanim doczeka się obsługi, stracisz reputację.',
    ],
    objective: { type: 'dayServed', target: 4, label: 'Obsłuż 4 klientów w ciągu jednego dnia' },
    reward: { cash: 120, rep: 3 },
    outro: 'Kolejka przerzedza się dopiero pod wieczór. Ktoś mruczy, że „tu to przynajmniej obsługują po ludzku”. To najlepsza reklama w mieście.',
  },
  {
    id: 'cien', day: 5, kicker: 'ROZDZIAŁ IV • CIEŃ MILICJI',
    title: 'Cień milicji',
    lead: 'Im więcej towaru z Zachodu na straganie, tym częściej ktoś w mundurze przechodzi obok nieco wolniej niż powinien.',
    body: [
      'Kapitan Nowak nie lubi private initiative, ale jeszcze bardziej nie lubi pustych skrzynek w protokole. Na targu mówią, że złożył już raport o „podejrzanym wzroście konsumpcji”.',
      'Musisz pokazać, że interes się kręci. Utarg to nie tylko pieniądze — to dowód, że Twój stragan jest częścią nowej, prywatnej legendy Zielonego Rynku.',
    ],
    objective: { type: 'revenue', target: 700, label: 'Zarób łącznie 700 zł utargu' },
    reward: { cash: 160, rep: 3 },
    outro: 'Kasa rośnie, a plotki o Twoim straganie docierają coraz dalej. Milicja notuje. Klienci notują jeszcze skrzętniej.',
  },
  {
    id: 'pewex', day: 7, kicker: 'ROZDZIAŁ V • KONTAKT Z PEWEXU',
    title: 'Kontakt z Pewexu',
    lead: 'Bronek ma znajomego w Pewexie. Twierdzi, że dostawy idą „bokiem”, ale towar jest legalny — przynajmniej dopóki nikt nie zapyta o fakturę.',
    body: [
      '— Zamów trochę z Zachodu — mówi. — Ludzie chcą jeansów, adidasów i wszystkiego, co pachnie wolnością. Ty sprzedasz, oni kupią, a milicja będzie miała co sprawdzać.',
      'W komputerze Unitra możesz zamawiać towar z importu. Każda zachodnia sztuka zwiększa podejrzenie, ale też marżę i reputację. Warto mieć plan awaryjny.',
    ],
    objective: { type: 'westOrdered', target: 2, label: 'Zamów 2 szt. towaru z Zachodu' },
    reward: { cash: 200, rep: 4 },
    outro: 'Kontakt w Pewexie działa. Dostawa przyjdzie jutro o siódmej, jak zwykle punktualnie — czyli rano.',
  },
  {
    id: 'kurs', day: 9, kicker: 'ROZDZIAŁ VI • KURS ROŚNIE',
    title: 'Kurs rośnie',
    lead: 'Bronek wraca do kolejki, tym razem z większą teczką i mniejszym uśmiechem. Mówi, że kursy skaczą, a milicja węszy.',
    body: [
      '— Kupuj, sprzedawaj, nie pytaj — rzuca. — Prawdziwe pieniądze nie śmierdzą. Ale uważaj: każda wymiana to kolejny wpis w notesie kapitan Nowaka.',
      'Dolary możesz użyć na dwa sposoby: wymienić z powrotem u Bronka albo wręczyć pięć banknotów milicji, gdy znajdzie się zbyt blisko Twoich skrzynek.',
    ],
    objective: { type: 'westOrdered', target: 5, label: 'Zamów łącznie 5 sztuk towaru z Zachodu' },
    reward: { cash: 250, rep: 4 },
    outro: 'Bronek znika w tłumie, ale w rejestrze zostaje solidna dostawa. Towar z Zachodu buduje markę straganu — i ostrożność milicji.',
  },
  {
    id: 'plotka', day: 11, kicker: 'ROZDZIAŁ VII • PLOTKA O SKLEPIE',
    title: 'Plotka o sklepie',
    lead: 'Na targu zaczęli mówić, że „Zdzisio się bogaci”. Jedni zazdroszczą, inni przychodzą zobaczyć, a dzieciaki z podwórka już znają szyld „U Zdzisia”.',
    body: [
      'Kolejka przed straganem to teraz najlepszy dowód, że jesteś kimś więcej niż dorabiaczem z walizki. Ludzie stoją nie tylko po ciuchy — stoją po to, żeby być częścią historii, która dopiero się pisze.',
      'Obsłuż wszystkich dzisiejszych klientów, zanim kolejka zdąży się obrazić. Plotka o własnym sklepie musi mieć solidne podstawy.',
    ],
    objective: { type: 'dayServed', target: 6, label: 'Obsłuż 6 klientów w ciągu jednego dnia' },
    reward: { cash: 300, rep: 5 },
    outro: 'Wieczorem ktoś namalował kredą na murze: „TU BĘDZIE SKLEP ZDZISIA”. Milicja jeszcze nie wie, czy to akt wandalizmu, czy zapowiedź sukcesu.',
  },
  {
    id: 'plan', day: 13, kicker: 'ROZDZIAŁ VIII • WIELKI PLAN',
    title: 'Wielki plan',
    lead: 'W zeszycie z kalkulacjami zapisałeś trzy słowa: „własny sklep”. Do tej pory brzmiały jak slogan z gazety. Teraz zaczynają wyglądać na plan.',
    body: [
      'Wujek Zygmunt zawsze mówił, że na targu można wszystko, tylko trzeba wiedzieć, kiedy zejść z lady. Ty jeszcze nie schodzisz. Zbierasz na lokal, szyld i zapas towaru, zanim partia wymyśli nowy podatek od prywatnego szczęścia.',
      'Trzy tysiące w kasie to nie koniec, ale już nie sen. Kapitan Nowak zaczyna Cię traktować poważniej. To chyba niedobry znak.',
    ],
    objective: { type: 'cash', target: 3000, label: 'Miej w kasie 3000 zł' },
    reward: { cash: 450, rep: 6 },
    outro: 'Kasa wygląda coraz solidniej. Bronek mówi, że widział już mniejsze fortuny, które kupowały całe kamienice. Ty na razie kupujesz spokój i towar.',
  },
  {
    id: 'wlasny', day: 15, kicker: 'ROZDZIAŁ IX • WŁASNY SKLEP',
    title: 'Własny sklep',
    lead: 'Zielony Rynek pamięta jeszcze czasy, gdy handlowało się z łóżka polowego i walizki. Twoja historia zaczęła się dokładnie tam. Teraz trzeba ją domknąć.',
    body: [
      'Cel jest jeden: 7 500 zł w kasie. Za te pieniądze kupisz lokal, wywiesisz własny szyld i zostawisz za sobą ladę, markizę oraz wieczne pytania, czy przypadkiem nie jesteś z milicji.',
      'Kolejka przed straganem, kurs dolarów i kontakty w Pewexie to już nie przypadki. To Twoja legenda. Dopisz do niej ostatni rozdział.',
    ],
    objective: { type: 'cash', target: 7500, label: 'Uzbieraj 7 500 zł na własny sklep' },
    reward: { rep: 12 },
    outro: 'Klucze do własnego sklepu leżą na ladzie. Za oknem wciąż stoi kolejka — ale teraz nikt nie pyta, czy towar jest z Pewexu. Pytają tylko, kiedy otwierasz.',
  },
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
  first_exchange: 'Pierwsza nielegalna wymiana za nami. Dolary są prawdziwe, teczka też. Milicja jeszcze o niczym nie wie — podobno.',
  exchange_done: 'Bronek chowa banknoty do teczki. Kurs był „okazyjny”, bo rano wszyscy mówili, że to okazja.',
  first_usd_bribe: 'Pięć dolarów znika w teczce kapitana. Nowak ogląda je pod światło, po czym stwierdza, że to „pamiątka z wczasów”.',
  cinkciarz_waiting: 'Cinkciarz nie lubi czekać. Z teczką pod pachą i kursem w głowie stoi w kolejce, ale nie na długo.',
  queue_wait_lost: 'Klient z tyłu kolejki nie wytrzymał. Westchnął, spojrzał na zegarek i odszedł. Taki los w kolejce.',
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
