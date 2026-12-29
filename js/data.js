// APEX RUSH — dane gry: samochody, trasy, tuning, akcesoria, fabuła

export const SAVE_KEY = 'apex-rush-save-v1';

export const UPGRADE_IDS = ['engine', 'turbo', 'gearbox', 'tires', 'brakes', 'suspension', 'weight'];

export const UPGRADES = [
  { id: 'engine', name: 'Silnik', icon: '⚙', desc: 'Kuty blok, wałki, wydech. Więcej mocy i prędkości maksymalnej.', effect: '+7% mocy • +2,2% Vmax', base: 1400 },
  { id: 'turbo', name: 'Turbo', icon: '◎', desc: 'Większa sprężarka i intercooler. Moc rośnie lawinowo.', effect: '+5% mocy • szybsze przyspieszenie', base: 1900 },
  { id: 'gearbox', name: 'Skrzynia', icon: '⇅', desc: 'Krótsze przełożenia i szybsza zmiana biegów.', effect: '−4,5% czasu 0–100 km/h', base: 1300 },
  { id: 'tires', name: 'Opony', icon: '◉', desc: 'Półsliki o wysokiej przyczepności.', effect: '+6% przyczepności • +3% prowadzenia', base: 900 },
  { id: 'brakes', name: 'Hamulce', icon: '▣', desc: 'Większe tarcze i klocki wyścigowe.', effect: '+8% siły hamowania', base: 800 },
  { id: 'suspension', name: 'Zawieszenie', icon: '⌁', desc: 'Gwintowane zawieszenie z regulacją geometrii.', effect: '+6% prowadzenia • +2% przyczepności', base: 1000 },
  { id: 'weight', name: 'Odchudzanie', icon: ' feather', desc: 'Karbonowy dach, lekka felga, demontaż zbędnych kilogramów.', effect: '−3% masy • lepsze prowadzenie', base: 1200 },
];

export const CAR_CLASS_FACTOR = { D: 1.0, C: 1.2, B: 1.45, A: 1.8, S: 2.2 };
export const CAR_CLASS_COLOR = { D: '#7d8a9c', C: '#35d0ba', B: '#4da3ff', A: '#ffb13d', S: '#ff4d7d' };

// l/w/h/wr – wymiary w metrach; shape – proporcje nadwozia dla generatora 3D
export const CARS = [
  {
    id: 'komar', name: 'Rdzawy Komar 1.4T', short: 'Komar 1.4T', brand: 'Nova Motors', cls: 'D', price: 7500,
    hp: 135, top: 188, accel: 8.3, grip: 6.1, handling: 6.3, brakes: 5.5, weight: 1080, drive: 'RWD', body: 'hatch',
    desc: 'Pierwsze auto Kuby. Rdza na błotnikach, dusza wojownika. Lekki jak piórko i wybaczający błędy — idealny początek drogi na szczyt.',
    dims: { l: 3.95, w: 1.78, h: 1.36, wr: 0.33 },
    shape: { nose: 0.58, belt: 0.82, tail: 0.86, roof: 1.35, cabRear: -0.42, cabFront: 0.12, cabRearTop: -0.35, cabFrontTop: 0.0, cabW: 0.84, wheelZ: 0.30 },
    color: '#e8b23a', accent: '#1b1d24', exhaustTip: 0.075, scoop: false,
  },
  {
    id: 'vento', name: 'Vento GT 2.0', short: 'Vento GT', brand: 'Vento', cls: 'C', price: 19000,
    hp: 185, top: 224, accel: 6.7, grip: 7.1, handling: 7.2, brakes: 6.4, weight: 1210, drive: 'RWD', body: 'coupe',
    desc: 'Uczciwe, tylno-napędowe coupe z Niemiec. Wygodne na co dzień, groźne po zmroku. Świetna baza pod każdy styl tuningu.',
    dims: { l: 4.35, w: 1.84, h: 1.30, wr: 0.34 },
    shape: { nose: 0.56, belt: 0.80, tail: 0.84, roof: 1.28, cabRear: -0.28, cabFront: 0.14, cabRearTop: -0.15, cabFrontTop: 0.02, cabW: 0.78, wheelZ: 0.31 },
    color: '#d93a2f', accent: '#f3efe4', exhaustTip: 0.085, scoop: false,
  },
  {
    id: 'sakura', name: 'Sakura S15', short: 'Sakura S15', brand: 'Sakura', cls: 'C', price: 32000,
    hp: 235, top: 242, accel: 5.9, grip: 7.5, handling: 8.0, brakes: 7.0, weight: 1260, drive: 'RWD', body: 'coupe',
    desc: 'Legenda japońskich zlotów. Zwinna, precyzyjna i stworzona do jazdy bokiem. Na serpentynach czuje się jak w domu.',
    dims: { l: 4.45, w: 1.80, h: 1.29, wr: 0.35 },
    shape: { nose: 0.52, belt: 0.78, tail: 0.84, roof: 1.27, cabRear: -0.27, cabFront: 0.13, cabRearTop: -0.14, cabFrontTop: 0.01, cabW: 0.79, wheelZ: 0.31 },
    color: '#f2f4f8', accent: '#e23b52', exhaustTip: 0.09, scoop: false,
  },
  {
    id: 'kometa', name: 'Kometa Roadster', short: 'Kometa R', brand: 'Kometa', cls: 'C', price: 36000,
    hp: 215, top: 236, accel: 5.7, grip: 7.9, handling: 8.3, brakes: 7.4, weight: 1080, drive: 'RWD', body: 'roadster',
    desc: 'Lekki roadster bez dachu. Brak masy wynagradza każdy milimetr precyzji — i każdy błąd na krawężniku.',
    dims: { l: 4.02, w: 1.78, h: 1.20, wr: 0.34 },
    shape: { nose: 0.52, belt: 0.76, tail: 0.84, roof: 1.16, cabRear: -0.24, cabFront: 0.16, cabRearTop: -0.13, cabFrontTop: 0.05, cabW: 0.75, wheelZ: 0.30 },
    color: '#ffcc33', accent: '#16181f', exhaustTip: 0.085, scoop: false,
  },
  {
    id: 'rallye', name: 'Rallye R4 Evo', short: 'Rallye R4', brand: 'Rallye Motors', cls: 'B', price: 41000,
    hp: 280, top: 248, accel: 5.2, grip: 8.4, handling: 8.1, brakes: 7.8, weight: 1310, drive: 'AWD', body: 'hatch',
    desc: 'Homologacyjny potwór z napędem na cztery koła. Trzyma się asfaltu jak przyklejony, nawet gdy inni już walczą o życie.',
    dims: { l: 4.15, w: 1.86, h: 1.42, wr: 0.36 },
    shape: { nose: 0.62, belt: 0.86, tail: 0.94, roof: 1.42, cabRear: -0.40, cabFront: 0.14, cabRearTop: -0.32, cabFrontTop: 0.02, cabW: 0.82, wheelZ: 0.30 },
    color: '#2b7bd9', accent: '#ffd23d', exhaustTip: 0.09, scoop: false,
  },
  {
    id: 'kurogane', name: 'Kurogane GT-R', short: 'Kurogane', brand: 'Kurogane', cls: 'B', price: 47000,
    hp: 305, top: 258, accel: 5.3, grip: 8.0, handling: 8.2, brakes: 7.7, weight: 1380, drive: 'AWD', body: 'coupe',
    desc: 'Czarny stalowy samuraj. Podwójne turbo, agresywny przód i nieskończone pokłady pewności siebie na prostych.',
    dims: { l: 4.50, w: 1.84, h: 1.30, wr: 0.35 },
    shape: { nose: 0.55, belt: 0.80, tail: 0.86, roof: 1.29, cabRear: -0.28, cabFront: 0.13, cabRearTop: -0.15, cabFrontTop: 0.02, cabW: 0.78, wheelZ: 0.31 },
    color: '#9aa4b2', accent: '#212631', exhaustTip: 0.1, scoop: false,
  },
  {
    id: 'tytan', name: 'Tytan Hammer 4x4', short: 'Tytan 4x4', brand: 'Tytan', cls: 'B', price: 52000,
    hp: 345, top: 232, accel: 6.0, grip: 7.2, handling: 6.0, brakes: 6.8, weight: 2100, drive: 'AWD', body: 'suv',
    desc: 'Ciężki jak czołg i równie trudny do zatrzymania. W mieście budzi respekt, w zakrętach wymaga stalowych nerwów.',
    dims: { l: 4.90, w: 2.00, h: 1.72, wr: 0.42 },
    shape: { nose: 0.74, belt: 0.98, tail: 1.0, roof: 1.72, cabRear: -0.42, cabFront: 0.14, cabRearTop: -0.38, cabFrontTop: 0.08, cabW: 0.86, wheelZ: 0.31 },
    color: '#3f5d3a', accent: '#16181f', exhaustTip: 0.095, scoop: false,
  },
  {
    id: 'stallion', name: 'Stallion 429', short: 'Stallion 429', brand: 'Stallion', cls: 'B', price: 56000,
    hp: 365, top: 262, accel: 5.0, grip: 7.0, handling: 6.8, brakes: 6.6, weight: 1560, drive: 'RWD', body: 'muscle',
    desc: 'Wolnossąca V8, która nie zna słowa „delikatnie”. Czarne nadwozie i ryk, który słychać trzy dzielnice dalej.',
    dims: { l: 4.80, w: 1.94, h: 1.33, wr: 0.37 },
    shape: { nose: 0.68, belt: 0.88, tail: 0.86, roof: 1.33, cabRear: -0.34, cabFront: 0.06, cabRearTop: -0.25, cabFrontTop: -0.05, cabW: 0.75, wheelZ: 0.31 },
    color: '#15171d', accent: '#ff7a2f', exhaustTip: 0.105, scoop: true,
  },
  {
    id: 'bavaria', name: 'Bawaria M-Sport 40', short: 'Bawaria M40', brand: 'Bawaria', cls: 'B', price: 64000,
    hp: 325, top: 268, accel: 5.1, grip: 8.1, handling: 7.8, brakes: 7.9, weight: 1580, drive: 'RWD', body: 'sedan',
    desc: 'Dyskretna elegancja z pazurem. Czterodrzwiowy sedan, który na trasie zamienia się w bezwzględną maszynę do wyprzedzania.',
    dims: { l: 4.75, w: 1.88, h: 1.40, wr: 0.36 },
    shape: { nose: 0.62, belt: 0.86, tail: 0.90, roof: 1.40, cabRear: -0.36, cabFront: 0.12, cabRearTop: -0.26, cabFrontTop: 0.0, cabW: 0.80, wheelZ: 0.31 },
    color: '#3c4a63', accent: '#cfd6e2', exhaustTip: 0.09, scoop: false,
  },
  {
    id: 'bandit', name: 'Bandit T/A 455', short: 'Bandit T/A', brand: 'Bandit', cls: 'B', price: 68000,
    hp: 395, top: 266, accel: 4.9, grip: 6.7, handling: 6.4, brakes: 6.3, weight: 1610, drive: 'RWD', body: 'muscle',
    desc: 'Klasyk z złotej ery muscle carów. Pomarańczowe malowanie, złoty pas i charakter, którego nie da się podrobić.',
    dims: { l: 4.95, w: 1.96, h: 1.31, wr: 0.38 },
    shape: { nose: 0.70, belt: 0.90, tail: 0.88, roof: 1.31, cabRear: -0.37, cabFront: 0.04, cabRearTop: -0.28, cabFrontTop: -0.07, cabW: 0.74, wheelZ: 0.31 },
    color: '#e06a1f', accent: '#16181f', exhaustTip: 0.115, scoop: true,
  },
  {
    id: 'apex', name: 'Apex V8 Stradale', short: 'Apex V8', brand: 'Apex Automobili', cls: 'A', price: 118000,
    hp: 485, top: 312, accel: 3.7, grip: 8.9, handling: 8.7, brakes: 8.7, weight: 1420, drive: 'RWD', body: 'super',
    desc: 'Włoska rzeźba z wolnossącą V8 za plecami. Niskie, szerokie i zabójczo szybkie. Na prostej nie ma litości.',
    dims: { l: 4.55, w: 2.02, h: 1.16, wr: 0.36 },
    shape: { nose: 0.48, belt: 0.74, tail: 0.88, roof: 1.16, cabRear: -0.25, cabFront: 0.20, cabRearTop: -0.13, cabFrontTop: 0.05, cabW: 0.73, wheelZ: 0.32 },
    color: '#f42f4c', accent: '#15171d', exhaustTip: 0.1, scoop: false,
  },
  {
    id: 'furia', name: 'Furia GTS', short: 'Furia GTS', brand: 'Furia', cls: 'A', price: 136000,
    hp: 570, top: 324, accel: 3.3, grip: 8.8, handling: 8.8, brakes: 8.8, weight: 1390, drive: 'AWD', body: 'super',
    desc: 'Turkusowy pocisk z napędem na cztery koła. Kompresor mechaniczny i aerodynamika, która wgniata w fotel przy każdym dodaniu gazu.',
    dims: { l: 4.60, w: 2.0, h: 1.14, wr: 0.36 },
    shape: { nose: 0.48, belt: 0.73, tail: 0.88, roof: 1.14, cabRear: -0.24, cabFront: 0.20, cabRearTop: -0.12, cabFrontTop: 0.06, cabW: 0.74, wheelZ: 0.32 },
    color: '#10b7a4', accent: '#f4f1e6', exhaustTip: 0.1, scoop: false,
  },
  {
    id: 'widmo', name: 'Widmo EV-R', short: 'Widmo EV-R', brand: 'Widmo', cls: 'S', price: 156000,
    hp: 680, top: 328, accel: 3.0, grip: 9.0, handling: 8.4, brakes: 8.9, weight: 1890, drive: 'AWD', body: 'hyper',
    desc: 'Elektryczny duch: cztery silniki, natychmiastowy moment obrotowy i cisza, która przeraża rywali bardziej niż ryk wydechu.',
    dims: { l: 4.80, w: 2.04, h: 1.18, wr: 0.37 },
    shape: { nose: 0.50, belt: 0.76, tail: 0.94, roof: 1.18, cabRear: -0.30, cabFront: 0.22, cabRearTop: -0.16, cabFrontTop: 0.07, cabW: 0.79, wheelZ: 0.32 },
    color: '#222731', accent: '#28e6f2', exhaustTip: 0.0, scoop: false,
  },
  {
    id: 'valkyrie', name: 'Valkyrie One', short: 'Valkyrie One', brand: 'Valkyrie Works', cls: 'S', price: 232000,
    hp: 820, top: 358, accel: 2.5, grip: 9.4, handling: 9.0, brakes: 9.2, weight: 1340, drive: 'AWD', body: 'hyper',
    desc: 'Szczyt evolucji. 820 koni, aktywna aerodynamika i przyspieszenie, które wygina rzeczywistość. Król należy do ciebie.',
    dims: { l: 4.70, w: 2.06, h: 1.10, wr: 0.37 },
    shape: { nose: 0.46, belt: 0.72, tail: 0.92, roof: 1.10, cabRear: -0.26, cabFront: 0.21, cabRearTop: -0.14, cabFrontTop: 0.06, cabW: 0.76, wheelZ: 0.32 },
    color: '#f4f1e6', accent: '#c9a24a', exhaustTip: 0.1, scoop: false,
  },
];

export const CAR_MAP = Object.fromEntries(CARS.map(c => [c.id, c]));

export const PAINTS = [
  '#f42f4c', '#ff7a2f', '#ffc83d', '#f4f1e6', '#9aa4b2', '#3a4050',
  '#111319', '#2457d6', '#10b7a4', '#2c9a58', '#7a2fd1', '#e83aa8',
  '#5c2d16', '#1e3257', '#b8ff2e', '#7a0f1f', '#00d4ff', '#ffd7e6',
];

export const RIM_COLORS = ['#d7dbe2', '#1a1c22', '#c9a24a', '#22d9e8', '#ff3d81', '#ff8a2a', '#f4f1e6', '#8b5cf6'];

// Domyślne (darmowe) opcje dla każdego slotu
export const DEFAULT_OPTIONS = {
  rim: { id: 'rim_stock', slot: 'rim', name: 'Seryjne', price: 0, desc: 'Fabryczne felgi.', value: 'stock' },
  spoiler: { id: 'spoiler_none', slot: 'spoiler', name: 'Brak', price: 0, desc: 'Czysta linia nadwozia.', value: 'none' },
  bodyKit: { id: 'body_stock', slot: 'bodyKit', name: 'Seryjny', price: 0, desc: 'Fabryczny pakiet nadwozia.', value: 'stock' },
  exhaust: { id: 'exhaust_stock', slot: 'exhaust', name: 'Seryjny', price: 0, desc: 'Cichy i dyskretny.', value: 'stock' },
  neon: { id: 'neon_off', slot: 'neon', name: 'Wyłączony', price: 0, desc: 'Bez podświetlenia podwozia.', value: 'off' },
  finish: { id: 'finish_metal', slot: 'finish', name: 'Metalik', price: 0, desc: 'Klasyczny lakier metaliczny.', value: 'metal' },
  tint: { id: 'tint_clear', slot: 'tint', name: 'Fabryczne', price: 0, desc: 'Przejrzyste szyby.', value: 'clear' },
  decal: { id: 'decal_none', slot: 'decal', name: 'Brak', price: 0, desc: 'Gładkie nadwozie.', value: 'none' },
};

// 26 akcesoriów do kupienia i zamontowania
export const ACCESSORIES = [
  // Felgi (5)
  { id: 'rim_apex', slot: 'rim', name: 'Felgi Apex 5', price: 1800, value: 'sport', desc: 'Lekkie, pięcioramienne felgi wyścigowe.' },
  { id: 'rim_mesh', slot: 'rim', name: 'Felgi Mesh', price: 2400, value: 'mesh', desc: 'Gęsta siatka w stylu klasyków JDM.' },
  { id: 'rim_dish', slot: 'rim', name: 'Felgi Deep Dish', price: 3000, value: 'dish', desc: 'Głęboka rynna i szeroka stopka.' },
  { id: 'rim_blade', slot: 'rim', name: 'Felgi Blade', price: 3600, value: 'blade', desc: 'Siedem skośnych ostrzy. Czysta agresja.' },
  { id: 'rim_aero', slot: 'rim', name: 'Felgi Aero', price: 2600, value: 'aero', desc: 'Pełne tarcze aerodynamiczne.' },
  // Spoilers (4)
  { id: 'spoiler_lip', slot: 'spoiler', name: 'Lotka Ducktail', price: 1200, value: 'lip', desc: 'Subtelna lotka na klapie bagażnika.' },
  { id: 'spoiler_sport', slot: 'spoiler', name: 'Spoiler Sport', price: 2600, value: 'sport', desc: 'Podniesione skrzydło z aluminiowymi mocowaniami.' },
  { id: 'spoiler_gt', slot: 'spoiler', name: 'Skrzydło GT', price: 5200, value: 'gt', desc: 'Szerokie skrzydło z karbonu i bocznymi płytkami.' },
  { id: 'spoiler_swan', slot: 'spoiler', name: 'Swan Neck Race', price: 7400, value: 'swan', desc: 'Wyścigowe skrzydło mocowane od góry. Czysta aerodynamika.' },
  // Body kit (3)
  { id: 'body_street', slot: 'bodyKit', name: 'Pakiet Street', price: 3500, value: 'street', desc: 'Przedni splitter, progi i dyfuzor.' },
  { id: 'body_wide', slot: 'bodyKit', name: 'Pakiet Wide Body', price: 8500, value: 'wide', desc: 'Poszerzone nadkola i agresywna sylwetka.' },
  { id: 'body_track', slot: 'bodyKit', name: 'Pakiet Track', price: 12000, value: 'track', desc: 'Splitter, karbonowe progi, wloty i wielki dyfuzor.' },
  // Wydech (2)
  { id: 'exhaust_sport', slot: 'exhaust', name: 'Wydech Sport', price: 1400, value: 'sport', desc: 'Podwójna końcówka i głębszy dźwięk.' },
  { id: 'exhaust_titanium', slot: 'exhaust', name: 'Tytanowy Wyścigowy', price: 3200, value: 'titanium', desc: 'Cztery końcówki z tytanu, z niebieskim odcieniem.' },
  // Neon (5)
  { id: 'neon_cyan', slot: 'neon', name: 'Neon Cyan', price: 900, value: 'on', color: '#22e8ff', desc: 'Lodowoniebieska poświata pod podwoziem.' },
  { id: 'neon_pink', slot: 'neon', name: 'Neon Pink', price: 1000, value: 'on', color: '#ff2e9a', desc: 'Elektryczny róż w stylu synthwave.' },
  { id: 'neon_purple', slot: 'neon', name: 'Neon Fiolet', price: 1000, value: 'on', color: '#a44dff', desc: 'Fioletowa aura nocnej ulicy.' },
  { id: 'neon_green', slot: 'neon', name: 'Neon Green', price: 900, value: 'on', color: '#55ff6b', desc: 'Toksyczna zieleń budząca zazdrość.' },
  { id: 'neon_orange', slot: 'neon', name: 'Neon Orange', price: 900, value: 'on', color: '#ff8a2a', desc: 'Płonący pomarańcz jak zachód słońca.' },
  // Lakiery (3)
  { id: 'finish_matte', slot: 'finish', name: 'Lakier Matowy', price: 2000, value: 'matte', desc: 'Aksamitny, bezpołyskowy finisz.' },
  { id: 'finish_chrome', slot: 'finish', name: 'Lakier Chrom', price: 5500, value: 'chrome', desc: 'Lustrzana powłoka. Uwaga na słońce!' },
  { id: 'finish_pearl', slot: 'finish', name: 'Lakier Perłowy', price: 4800, value: 'pearl', desc: 'Głębia i opalizujący połysk.' },
  // Szyby (1)
  { id: 'tint_dark', slot: 'tint', name: 'Szyby Przyciemniane', price: 500, value: 'dark', desc: 'Ciemna folia na wszystkich szybach.' },
  // Naklejki (4)
  { id: 'decal_stripes', slot: 'decal', name: 'Pasy Wyścigowe', price: 600, value: 'stripes', desc: 'Dwa pasy przez maskę, dach i bagażnik.' },
  { id: 'decal_number', slot: 'decal', name: 'Numer 07', price: 500, value: 'number', desc: 'Numer startowy na drzwiach i masce.' },
  { id: 'decal_livery', slot: 'decal', name: 'Okleina Drift', price: 1800, value: 'livery', desc: 'Dynamiczne boki i grafika na masce.' },
  { id: 'decal_checker', slot: 'decal', name: 'Szachownica', price: 900, value: 'checker', desc: 'Klasyczna szachownica na masce i dachu.' },
];

export const ACCESSORY_MAP = Object.fromEntries(ACCESSORIES.map(a => [a.id, a]));

export const TUNING_SLOTS = [
  { id: 'rim', name: 'Felgi', icon: '◉' },
  { id: 'spoiler', name: 'Spoilery', icon: '⌒' },
  { id: 'bodyKit', name: 'Body kit', icon: '⬒' },
  { id: 'exhaust', name: 'Wydech', icon: '≋' },
  { id: 'neon', name: 'Neon', icon: '✧' },
  { id: 'finish', name: 'Lakier', icon: '◈' },
  { id: 'tint', name: 'Szyby', icon: '▤' },
  { id: 'decal', name: 'Naklejki', icon: '✦' },
];

export const SLOT_NAMES = Object.fromEntries(TUNING_SLOTS.map(s => [s.id, s.name]));

export const SIMPLE_ACCENTS = { '#': '' };

// ————————————————————————————————————————————————
// TRASY
// ————————————————————————————————————————————————

export const TRACKS = [
  {
    id: 'neon_coast', name: 'Neonowe Wybrzeże', city: 'Nova City • Wybrzeże', difficulty: 1, diffLabel: 'Łatwy',
    desc: 'Szerokie, płynne zakręty nad oceanem. Idealna trasa na rozgrzewkę i pierwsze driftowanie.',
    laps: 2, width: 17, rewardMult: 1.0, theme: 'neon', mapColor: '#ff3d81',
    points: [[-110, -320], [80, -330], [230, -250], [300, -100], [270, 60], [160, 180], [180, 330], [40, 410], [-120, 350], [-230, 210], [-300, 40], [-260, -130], [-190, -260]],
  },
  {
    id: 'sunset_boulevard', name: 'Bulwar Zachodu', city: 'Nova City • Bulwar', difficulty: 2, diffLabel: 'Średni',
    desc: 'Szerokie aleje w blasku zachodzącego słońca. Długie proste i szybkie łuki nagradzają odwagę.',
    laps: 2, width: 17, rewardMult: 1.15, theme: 'sunset', mapColor: '#ff9a3d',
    points: [[-280, -240], [-100, -310], [110, -300], [280, -200], [330, -40], [250, 90], [120, 160], [80, 300], [-80, 360], [-250, 290], [-350, 140], [-340, -60]],
  },
  {
    id: 'mountain_pass', name: 'Górski Wąż', city: 'Maszyw Czarnej Chmury', difficulty: 4, diffLabel: 'Trudny',
    desc: 'Wąska serpentyna wśród szczytów. Dwanaście ciasnych zakrętów, zero miejsca na błąd.',
    laps: 2, width: 14.5, rewardMult: 1.35, theme: 'mountain', mapColor: '#62d6a8',
    points: [[0, -360], [180, -330], [300, -220], [350, -80], [280, 50], [150, 90], [80, 170], [150, 250], [100, 360], [-60, 400], [-200, 330], [-300, 200], [-370, 40], [-340, -100], [-240, -190], [-200, -290], [-110, -350]],
  },
  {
    id: 'desert_storm', name: 'Pustynny Huragan', city: 'Pustka Czerwona', difficulty: 3, diffLabel: 'Średni',
    desc: 'Rozpalony asfalt, czerwone skały i ogromne wiraże. Trasa dla maszyn z wielkim silnikiem.',
    laps: 2, width: 17, rewardMult: 1.3, theme: 'desert', mapColor: '#ffb347',
    points: [[-300, -260], [-100, -340], [150, -320], [320, -200], [380, -20], [300, 140], [160, 240], [60, 350], [-120, 390], [-280, 300], [-380, 140], [-400, -80], [-360, -200]],
  },
  {
    id: 'industrial_docks', name: 'Doki Przemysłu', city: 'Port Północny', difficulty: 4, diffLabel: 'Trudny',
    desc: 'Kontenery, dźwigi i ciasne zakręty pod kątem prostym. Krótkie hamowania i mocne wyjścia z wiraży.',
    laps: 2, width: 15.5, rewardMult: 1.4, theme: 'industrial', mapColor: '#38d0ff',
    points: [[-320, -260], [-80, -300], [140, -280], [300, -240], [340, -80], [230, -10], [340, 80], [330, 240], [120, 300], [-100, 290], [-260, 240], [-340, 80], [-300, -80], [-380, -160]],
  },
  {
    id: 'downtown', name: 'Wieżowce Szaleństwa', city: 'Centrum Novej', difficulty: 5, diffLabel: 'Ekstremalny',
    desc: 'Nocny labirynt wieżowców, neonów i ostrych hamowań. Najtrudniejszy obwód w mieście.',
    laps: 2, width: 14.5, rewardMult: 1.65, theme: 'downtown', mapColor: '#b06bff',
    points: [[-280, -300], [-60, -320], [100, -280], [130, -160], [260, -140], [290, -20], [180, 50], [120, 160], [260, 220], [260, 360], [60, 400], [-80, 320], [-200, 360], [-340, 260], [-300, 100], [-380, -40], [-300, -180]],
  },
];

export const TRACK_MAP = Object.fromEntries(TRACKS.map(t => [t.id, t]));

export const THEMES = {
  neon: {
    skyTop: '#06031a', skyHorizon: '#ff4f87', skyBottom: '#2a0a46',
    sun: { color: '#ffd15c', color2: '#ff2e88', size: 150, pos: [-260, 80, -680], stripes: true },
    stars: 0.7, fogColor: '#3a1550', fogNear: 90, fogFar: 760,
    groundColor: '#25143d', groundType: 'grid', groundLine: '#5a2a86', island: true, ocean: '#141a4d',
    road: '#1d1b2d', line: '#ffe66d', curbA: '#ff3d81', curbB: '#f6f1ff', shoulder: '#3a2257', barrierA: '#ff2e88', barrierB: '#f4ecff',
    hemiSky: '#ff8ec2', hemiGround: '#2c1658', hemiInt: 1.15, dirColor: '#ffb58a', dirInt: 2.0, envInt: 1.0,
    buildings: { count: 46, palette: ['#2b1c55', '#3d236b', '#1c1846', '#542577', '#301c4a'], window: ['#ffd27a', '#ff7ad9', '#7fdcff'], minH: 16, maxH: 62, density: 1 },
    trees: 'palm', treeCount: 54, lamps: '#ffb0e8', lampCount: 30,
    billboards: [['APEX RUSH', '#ff3d81'], ['NITRO', '#22e8ff'], ['NOVA CITY', '#ffd15c'], ['DRIFT KINGS', '#b06bff']],
    mountains: { count: 12, color: '#2a1748', radius: 430, minH: 60, maxH: 150 },
  },
  sunset: {
    skyTop: '#1a1e5c', skyHorizon: '#ff9a4a', skyBottom: '#ffcf7a',
    sun: { color: '#fff1a8', color2: '#ff7a3d', size: 135, pos: [340, 70, -680], stripes: false },
    stars: 0.1, fogColor: '#e8925c', fogNear: 100, fogFar: 780,
    groundColor: '#6b5a4e', groundType: 'concrete', groundLine: '#4a3e37',
    road: '#2a2a35', line: '#fff2c2', curbA: '#ff6a3d', curbB: '#fff6e6', shoulder: '#9c7a5b', barrierA: '#ff8a3d', barrierB: '#fff2e0',
    hemiSky: '#ffd0a0', hemiGround: '#4a3a5c', hemiInt: 1.25, dirColor: '#ffd09a', dirInt: 2.4, envInt: 1.1,
    buildings: { count: 40, palette: ['#e6b78f', '#d99a7a', '#f1d2b0', '#b77f70', '#f6e2c7'], window: ['#ffe1a8', '#8ad8ff', '#ffc07a'], minH: 10, maxH: 34, density: 1 },
    trees: 'palm', treeCount: 76, lamps: '#ffe2b0', lampCount: 28,
    billboards: [['ZACHÓD SŁOŃCA', '#ffb13d'], ['TURBO COLA', '#ff3d5a'], ['APEX RUSH', '#fff1d0']],
    mountains: { count: 10, color: '#6b466e', radius: 470, minH: 50, maxH: 130 },
  },
  mountain: {
    skyTop: '#0c2740', skyHorizon: '#7fc4c9', skyBottom: '#d7e8d5',
    sun: { color: '#fff3c9', color2: '#ffd074', size: 80, pos: [-380, 190, -660], stripes: false },
    stars: 0.15, fogColor: '#8fb2b3', fogNear: 80, fogFar: 700,
    groundColor: '#29483a', groundType: 'grass', groundLine: '#1d352b', island: true, ocean: '#254b63',
    road: '#272a31', line: '#f2f0d8', curbA: '#e04a3a', curbB: '#f4f1e6', shoulder: '#6f7a62', barrierA: '#d7d9d2', barrierB: '#bfc6c0',
    hemiSky: '#bfe3e6', hemiGround: '#263a2e', hemiInt: 1.2, dirColor: '#fff0c4', dirInt: 2.2, envInt: 0.9,
    buildings: { count: 0, palette: [], window: [], minH: 10, maxH: 20, density: 0 },
    trees: 'pine', treeCount: 120, lamps: '#ffe6a8', lampCount: 14,
    billboards: [['GÓRSKI WĄŻ', '#62d6a8'], ['UWAŻAJ NA ZAKRĘTACH', '#ffd15c']],
    mountains: { count: 22, color: '#3a5b58', radius: 380, minH: 130, maxH: 300, snow: true },
  },
  desert: {
    skyTop: '#3b2a6e', skyHorizon: '#ff8a4a', skyBottom: '#ffd08a',
    sun: { color: '#fff4c2', color2: '#ff9a3d', size: 170, pos: [80, 105, -690], stripes: false },
    stars: 0.05, fogColor: '#d9925b', fogNear: 110, fogFar: 820,
    groundColor: '#b06a3c', groundType: 'sand', groundLine: '#935432',
    road: '#33313a', line: '#ffe4a3', curbA: '#ff5a3d', curbB: '#fff0d6', shoulder: '#c5844d', barrierA: '#ffb347', barrierB: '#f5e3c8',
    hemiSky: '#ffd6a6', hemiGround: '#6b3a2e', hemiInt: 1.25, dirColor: '#ffe0a8', dirInt: 2.5, envInt: 1.0,
    buildings: { count: 0, palette: [], window: [], minH: 10, maxH: 20, density: 0 },
    trees: 'cactus', treeCount: 78, rocks: 34, lamps: '#ffd9a0', lampCount: 18,
    billboards: [['PUSTYNNY HURAGAN', '#ffb347'], ['OSTATNIA STACJA 120 KM', '#fff0d6']],
    mountains: { count: 18, color: '#9b4f38', radius: 390, minH: 70, maxH: 170, mesa: true },
  },
  industrial: {
    skyTop: '#071421', skyHorizon: '#1e5a7a', skyBottom: '#3b8696',
    sun: { color: '#cfe9ff', color2: '#5aa4c4', size: 62, pos: [300, 150, -680], stripes: false, moon: true },
    stars: 0.5, fogColor: '#17384a', fogNear: 70, fogFar: 640,
    groundColor: '#2e3940', groundType: 'concrete', groundLine: '#222c32',
    road: '#252a2e', line: '#ffd166', curbA: '#ffb000', curbB: '#2a2f35', shoulder: '#3d484f', barrierA: '#ffb000', barrierB: '#262b30',
    hemiSky: '#7bc3df', hemiGround: '#1b252c', hemiInt: 1.05, dirColor: '#bfe3ff', dirInt: 1.8, envInt: 0.95,
    buildings: { count: 24, palette: ['#33424b', '#3d4d56', '#2a363e', '#4a4f52'], window: ['#ffcf6b', '#a7e4ff', '#ff9a3d'], minH: 10, maxH: 28, density: 0.6, industrial: true },
    trees: 'none', treeCount: 0, containers: 90, lamps: '#ffb54a', lampCount: 34,
    billboards: [['DOKI PÓŁNOCNE', '#ffb000'], ['KONTENERY NOVA', '#38d0ff'], ['STREFA 7', '#ff5a3d']],
    mountains: { count: 0, color: '#22313a', radius: 420, minH: 50, maxH: 100 },
  },
  downtown: {
    skyTop: '#05030f', skyHorizon: '#4a1f7a', skyBottom: '#9b2f72',
    sun: { color: '#e8d8ff', color2: '#9a5cff', size: 58, pos: [-300, 170, -680], stripes: false, moon: true },
    stars: 0.9, fogColor: '#1c1238', fogNear: 60, fogFar: 610,
    groundColor: '#1c1828', groundType: 'grid', groundLine: '#3a2f58',
    road: '#191922', line: '#8fe8ff', curbA: '#b06bff', curbB: '#e9dcff', shoulder: '#2a233c', barrierA: '#b06bff', barrierB: '#1c1728',
    hemiSky: '#906cff', hemiGround: '#1a1328', hemiInt: 1.05, dirColor: '#c0a8ff', dirInt: 1.8, envInt: 1.0,
    buildings: { count: 86, palette: ['#1d1a38', '#26204a', '#14172e', '#322055', '#1a2438'], window: ['#ffd27a', '#7fdcff', '#ff7ad9', '#a7ffea'], minH: 28, maxH: 105, density: 1.25 },
    trees: 'none', treeCount: 0, lamps: '#b79aff', lampCount: 38,
    billboards: [['APEX RUSH', '#ff3d81'], ['NOCNY KLUB', '#22e8ff'], ['WILKOŁAK', '#ff3d3d'], ['NOVA CITY', '#ffd15c']],
    mountains: { count: 0, color: '#1b1630', radius: 420, minH: 40, maxH: 90 },
  },
};

// ————————————————————————————————————————————————
// FABUŁA
// ————————————————————————————————————————————————

export const CHARACTERS = {
  kuba: { name: 'Kuba Nowak', role: 'Syn legendarnego mechanika', color: '#ff7a2f' },
  ola: { name: 'Ola Nowak', role: 'Siostra • szefowa garażu', color: '#22d9e8' },
  witek: { name: 'Witek „Klucz”', role: 'Przyjaciel ojca • mechanik', color: '#ffc83d' },
  igor: { name: 'Igor „Zimny” Wrona', role: 'Rywal z północy', color: '#4da3ff' },
  iskra: { name: 'Natalia „Iskra”', role: 'Królowa Bulwaru', color: '#ff3d81' },
  baca: { name: 'Stary Baca', role: 'Mistrz serpentyn', color: '#62d6a8' },
  said: { name: 'Said „Piaskowy Demon”', role: 'Kurier syndykatu', color: '#ffb347' },
  borys: { name: 'Borys „Beton”', role: 'Egzekutor Czarnego Asfaltu', color: '#9aa4b2' },
  wilkolak: { name: 'Marek „Wilkołak” Zaremba', role: 'Szef Czarnego Asfaltu', color: '#ff3d3d' },
};

export const STORY = [
  {
    id: 'ch1', num: 1, title: 'Powrót na asfalt', subtitle: 'Rozdział 1 • Nowy początek',
    track: 'neon_coast', laps: 2, opponents: 5, difficulty: 0.80, tier: 'D', rivalCar: 'vento', rivalKey: 'igor',
    reward: 9000, xp: 140, brief: 'Igor „Zimny” wyzywa cię na pierwszy wyścig przy wybrzeżu. Pokaż, że nazwisko Nowak jeszcze coś znaczy.',
    pre: [
      { who: 'ola', text: 'Kuba! Wróciłeś. Garaż po tacie tonie w długach, a ja ledwo wiążę koniec z końcem.' },
      { who: 'kuba', text: 'Wiem, Ola. Dlatego przyjechałem. Ojciec nauczył mnie wszystkiego, co umiem.' },
      { who: 'ola', text: 'To dobrze, bo ktoś już czeka przy wybrzeżu. Igor „Zimny”. Twierdzi, że nasz warsztat to przeżytek.' },
      { who: 'igor', text: 'Nowak junior. Myślałem, że uciekłeś z miasta na dobre. Jeden wyścig. Jeśli wygrasz, zostawię was w spokoju.' },
      { who: 'kuba', text: 'Komar jeszcze zipie. Wystarczy mi, żeby zobaczyć twoją minę po przekroczeniu mety.' },
    ],
    post: [
      { who: 'igor', text: 'Niemożliwe… ten rdzawy złom właśnie mnie objechał. Dobra, Nowak. Zobaczymy się w wyższej lidze.' },
      { who: 'ola', text: 'Wygrana! Pierwsza nagroda zasili nasz garaż. Ale to dopiero początek — w mieście mówią o kimś, kto rozdaje karty.' },
      { who: 'kuba', text: 'Czarny Asfalt. Słyszałem to nazwisko w listach ojca. Sprawdzę, co ukrywa.' },
    ],
  },
  {
    id: 'ch2', num: 2, title: 'Iskra w mieście', subtitle: 'Rozdział 2 • Królowa Bulwaru',
    track: 'sunset_boulevard', laps: 2, opponents: 5, difficulty: 0.83, tier: 'D', rivalCar: 'sakura', rivalKey: 'iskra',
    reward: 14000, xp: 180, brief: 'Natalia „Iskra” rządzi Bulwarem Zachodu. Wygraj z nią, aby dostać się do nocnej ligi.',
    pre: [
      { who: 'witek', text: 'Kuba, jeśli chcesz wejść do nocnej ligi, musisz przejść przez Iskrę. Nikt nie ściga się na Bulwarze bez jej zgody.' },
      { who: 'iskra', text: 'Więc to ty jesteś tym chłopakiem z Nova Motors? Urocze. Mam nadzieję, że twój mechanik chociaż dobrze dokręcił śruby.' },
      { who: 'kuba', text: 'Dokręcone. Za to twój lakier może nie przetrwać mojego wydechu.' },
      { who: 'iskra', text: 'Podoba mi się. Bulwar Zachodu, dwa okrążenia. Przegrany stawia wszystkim kawę na miesiąc.' },
    ],
    post: [
      { who: 'iskra', text: 'Nieźle, Nowak. Naprawdę nieźle. Masz wejście do ligi. Tylko uważaj — Wilkołak nie przegrywa przypadkiem.' },
      { who: 'kuba', text: 'Wilkołak? To on stoi za Czarnym Asfaltem?' },
      { who: 'iskra', text: 'To on. I to on miał coś wspólnego z wypadkiem twojego ojca. Jeśli chcesz prawdy, jedź w góry. Znajdź Starego Bacę.' },
    ],
  },
  {
    id: 'ch3', num: 3, title: 'Serpentyny', subtitle: 'Rozdział 3 • Lekcja pokory',
    track: 'mountain_pass', laps: 2, opponents: 5, difficulty: 0.86, tier: 'C', rivalCar: 'sakura', rivalKey: 'baca',
    reward: 20000, xp: 240, brief: 'Stary Baca zgadza się mówić tylko temu, kto dotrzyma mu kroku w górskich serpentynach.',
    pre: [
      { who: 'baca', text: 'Witek mówił, że szukasz prawdy o ojcu. Tu, w górach, prędkość nie ma znaczenia. Liczy się rytm.' },
      { who: 'kuba', text: 'Ojciec zawsze mówił: „Nie walcz z zakrętem, poprowadź go”.' },
      { who: 'baca', text: 'Dobrze pamiętasz. Pokaż, czy rozumiesz. Górski Wąż nie wybacza ambitnych głupców.' },
      { who: 'witek', text: 'Kuba, uważaj na ciasne nawroty. Hamuj przed zakrętem, nie w nim!' },
    ],
    post: [
      { who: 'baca', text: 'Masz to we krwi. Twój ojciec jeździł tu co noc, gdy przygotowywał się do wyścigu z Wilkołakiem.' },
      { who: 'baca', text: 'Tamtej nocy ktoś podmienił mu opony. Nigdy nie udowodniliśmy kto. Ale kurier z pustyni wozi kopertę z nazwiskiem zleceniodawcy.' },
      { who: 'kuba', text: 'Więc jadę na pustynię. Dzięki, mistrzu.' },
    ],
  },
  {
    id: 'ch4', num: 4, title: 'Piaskowy demon', subtitle: 'Rozdział 4 • Kurier z pustki',
    track: 'desert_storm', laps: 2, opponents: 5, difficulty: 0.89, tier: 'C', rivalCar: 'kurogane', rivalKey: 'said',
    reward: 28000, xp: 300, brief: 'Said „Piaskowy Demon” wiezie kopertę dla Czarnego Asfaltu. Wyprzedź go na pustyni i odbierz przesyłkę.',
    pre: [
      { who: 'said', text: 'Ha! Mały Nowak na pustyni? Twój ojciec też tu kiedyś przyjeżdżał. Szybki był, ale ja jestem szybszy.' },
      { who: 'kuba', text: 'Masz coś, co należy do mojej rodziny. Koperta z nazwiskiem zleceniodawcy.' },
      { who: 'said', text: 'Wszystko, co wiezie mój bagażnik, należy do tego, kto pierwszy dotknie mety. Pustynny Huragan. Pokaż, co potrafisz!' },
    ],
    post: [
      { who: 'said', text: 'Niech ci będzie, zabieraj tę kopertę. I tak nie masz pojęcia, w co się pakujesz, chłopcze.' },
      { who: 'kuba', text: '„Zlecenie: unieruchomić pojazd Nowaka. Wykonawca: Borys Beton. Zleceniodawca:…” — nazwisko jest zamazane.' },
      { who: 'ola', text: 'Borys „Beton” pracuje w dokach dla Czarnego Asfaltu. Jeśli ktoś zna szczegóły, to on. Tylko uważaj, to nie jest człowiek od fair play.' },
    ],
  },
  {
    id: 'ch5', num: 5, title: 'Kontenery i beton', subtitle: 'Rozdział 5 • Prawda w dokach',
    track: 'industrial_docks', laps: 2, opponents: 5, difficulty: 0.92, tier: 'B', rivalCar: 'bandit', rivalKey: 'borys',
    reward: 38000, xp: 380, brief: 'Borys „Beton” ma księgę syndykatu. W dokach obowiązują jego zasady — wygraj, żeby ją zdobyć.',
    pre: [
      { who: 'borys', text: 'Nowak. Znam twojego ojca. Głupi był, że nie chciał współpracować. Wiesz, ile kosztuje naprawa wraku?' },
      { who: 'kuba', text: 'To ty uszkodziłeś mu opony tamtej nocy. Mam na to kwity.' },
      { who: 'borys', text: 'Masz papierki. Ja mam Betona i cały port. Jeden wyścig wśród kontenerów. Wygraj, a dostaniesz księgę z nazwiskiem zleceniodawcy.' },
      { who: 'witek', text: 'Kuba, to zasadzka! W dokach są ciasne zakręty. Trzymaj się blisko wewnętrznej i nie daj się wypchnąć na barierę.' },
    ],
    post: [
      { who: 'borys', text: 'Przeklęty smarkacz… Masz swoją księgę. Ale Wilkołak i tak cię zmiażdży.' },
      { who: 'kuba', text: '„Zlecenie numer 27. Unieruchomić pojazd K. Nowaka. Podpisano: Marek Zaremba”. Mam go.' },
      { who: 'ola', text: 'To nie wszystko. Igor właśnie dzwonił. Mówi, że musi ci coś powiedzieć. Spotkaj się z nim w centrum.' },
    ],
  },
  {
    id: 'ch6', num: 6, title: 'W cieniu wieżowców', subtitle: 'Rozdział 6 • Zdrajca czy sojusznik?',
    track: 'downtown', laps: 2, opponents: 5, difficulty: 0.94, tier: 'B', rivalCar: 'bavaria', rivalKey: 'igor',
    reward: 52000, xp: 460, brief: 'Igor chce odkupić winy. Wygraj w labiryncie wieżowców, a zdradzi ci plan Wilkołaka.',
    pre: [
      { who: 'igor', text: 'Nie przyszedłem walczyć. Pracowałem dla Wilkołaka. Kazał mi cię obserwować od pierwszego dnia.' },
      { who: 'kuba', text: 'I dlatego mnie wyzwałeś? Żeby sprawdzić, czy jestem godny uwagi?' },
      { who: 'igor', text: 'Żeby sprawdzić, czy jesteś godny prawdy. Pokonaj mnie w centrum, a powiem ci, gdzie i kiedy Wilkołak ściga się osobiście.' },
    ],
    post: [
      { who: 'igor', text: 'Dobra. Zasłużyłeś. Wilkołak w każdą rocznicę wypadku ściga się na Neonowym Wybrzeżu. Nikt nigdy go tam nie pokonał.' },
      { who: 'kuba', text: 'W tym roku będzie pierwszy raz. Igor… dzięki.' },
      { who: 'igor', text: 'Nie dziękuj. Po prostu skończ to, co twój ojciec zaczął.' },
    ],
  },
  {
    id: 'ch7', num: 7, title: 'Nocny król', subtitle: 'Rozdział 7 • Finał',
    track: 'neon_coast', laps: 3, opponents: 5, difficulty: 0.93, tier: 'A', rivalCar: 'valkyrie', rivalKey: 'wilkolak',
    reward: 90000, xp: 700, brief: 'Marek „Wilkołak” Zaremba czeka na wybrzeżu. Trzy okrążenia. Stawka: pamięć ojca i przyszłość garażu.',
    pre: [
      { who: 'wilkolak', text: 'Kuba Nowak. Tak podobny do ojca. Też myślisz, że honor wygrywa wyścigi?' },
      { who: 'kuba', text: 'Mam dowody, że to ty zleciłeś uszkodzenie jego auta. Cała liga już wie.' },
      { who: 'wilkolak', text: 'Więc zróbmy z tego widowisko. Trzy okrążenia po Neonowym Wybrzeżu. Jeśli wygrasz, zniknę z miasta. Jeśli nie — twój garaż należy do mnie.' },
      { who: 'ola', text: 'Kuba, wszyscy przyszli kibicować. Witek, Iskra, Baca, nawet Igor. Pokaż mu, kim są Nowakowie!' },
    ],
    post: [
      { who: 'wilkolak', text: '…Niemożliwe. Nikt… nikt mnie tu nie objechał. Twój ojciec byłby dumny. Umowa to umowa — znikam.' },
      { who: 'ola', text: 'Udało się! Garaż jest nasz, a twoje imię zna dziś całe miasto. Tata byłby z ciebie taki dumny.' },
      { who: 'kuba', text: 'To dopiero początek, Ola. Nova Motors wraca na ulice — i tym razem nikt nas nie zatrzyma.' },
      { who: 'witek', text: 'No proszę, proszę! Legenda rośnie. A teraz chodźcie, stawiam wszystkim po kawie. Tym razem na koszt Iskry!' },
    ],
  },
];

export const OPPONENT_NAMES = [
  'Bartek „Turbo”', 'Maja „Nitro”', 'Kamil „Drift”', 'Zuzia „Iskra 2”', 'Piotr „Asfalt”', 'Lena „Vmax”',
  'Damian „Kosa”', 'Oliwia „Pazur”', 'Tomek „Spaw”', 'Karolina „Furia”', 'Sebastian „Bunt”', 'Nika „Piorun”',
];

export const QUICK_REWARD = [6500, 4000, 2500, 1600, 1000, 600];

export const QUALITY_PRESETS = {
  low: { label: 'Niska (najszybsza)', pixelRatio: 1, shadow: 512, shadows: false, env: false, far: 540, smoke: 14, trees: 0.5, buildings: 0.65, antialias: false },
  medium: { label: 'Średnia (zalecana)', pixelRatio: 1.35, shadow: 1024, shadows: true, env: true, far: 660, smoke: 22, trees: 0.8, buildings: 0.85, antialias: true },
  high: { label: 'Wysoka', pixelRatio: 2, shadow: 2048, shadows: true, env: true, far: 820, smoke: 34, trees: 1, buildings: 1.1, antialias: true },
};
