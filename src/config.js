export const SAVE_KEY = 'kauca-rush-save-v3';

// Startowa pojemność to 4 sztuki — pierwszy plecak jest od razu wygodny.
export const CAPACITIES = [4, 7, 11, 16, 22, 30];
export const MAGNET_RADII = [1.35, 1.95, 2.55, 3.15, 3.75];
export const PREMIUM_VALUES = [50, 60, 70, 80];
export const SHOE_BONUS = 0.1;
export const BASE_SPEED = 7.1;
export const PLAYER_RADIUS = 0.46;

// Podwójna kaucja (×2) — szansa zależna od poziomu ulepszenia "lucky".
export const DOUBLE_CHANCES = [0, 0.12, 0.22, 0.34, 0.48];

// Robot sprzątający — poziomy 1..3 zwiększają prędkość i pojemność kosza.
export const ROBOT_SPEEDS = [0, 4.4, 5.2, 6.2];
export const ROBOT_CAPACITIES = [0, 4, 6, 8];

// Co GOLD_EVERY-te zrespione opakowanie jest złote i warte GOLD_MULTIPLIER× więcej.
export const GOLD_EVERY = 6;
export const GOLD_MULTIPLIER = 15;

export const UPGRADES = [
  {
    id: 'backpack',
    name: 'Większy plecak',
    short: 'Pojemność',
    description: 'Upchnij więcej butelek i puszek w jednym kursie do kauciomatu.',
    costs: [200, 500, 1000, 2000, 3500],
    valueLabel: (level) => `Mieści ${CAPACITIES[level]} ${plural(level === 0 ? 1 : CAPACITIES[level], 'sztukę', 'sztuki', 'sztuk')}`,
    effectLabel: (level) => level >= CAPACITIES.length - 1
      ? `Pojemność: ${CAPACITIES[level]} szt. (maksimum)`
      : `Pojemność: ${CAPACITIES[level]} → ${CAPACITIES[level + 1]} szt.`,
  },
  {
    id: 'shoes',
    name: 'Szybkie buty',
    short: 'Szybkość',
    description: 'Lekkie trampki z turkusową podeszwą. Szybciej zwiedzisz całe osiedle.',
    costs: [300, 700, 1400, 2800, 5000],
    valueLabel: (level) => `Szybkość +${Math.round(level * SHOE_BONUS * 100)}%`,
    effectLabel: (level) => level >= 5
      ? `Szybkość: +${Math.round(level * SHOE_BONUS * 100)}% (maksimum)`
      : `Szybkość: +${Math.round(level * SHOE_BONUS * 100)}% → +${Math.round((level + 1) * SHOE_BONUS * 100)}%`,
  },
  {
    id: 'magnet',
    name: 'Magnes na surowce',
    short: 'Zasięg',
    description: 'Butelki i puszki same hop-siup wskakują do plecaka, gdy tylko je wyminiesz.',
    costs: [400, 900, 1800, 3500],
    valueLabel: (level) => `Zasięg ${formatMeters(MAGNET_RADII[level])}`,
    effectLabel: (level) => level >= MAGNET_RADII.length - 1
      ? `Zasięg zbierania: ${formatMeters(MAGNET_RADII[level])} (maksimum)`
      : `Zasięg zbierania: ${formatMeters(MAGNET_RADII[level])} → ${formatMeters(MAGNET_RADII[level + 1])}`,
  },
  {
    id: 'premium',
    name: 'Kaucja premium',
    short: 'Kaucja',
    description: 'Negocjujesz lepszą stawkę w kauciomacie. Każde opakowanie warte jest więcej!',
    costs: [800, 2000, 4500],
    valueLabel: (level) => `${PREMIUM_VALUES[level]} gr / szt.`,
    effectLabel: (level) => level >= PREMIUM_VALUES.length - 1
      ? `Kaucja: ${PREMIUM_VALUES[level]} gr za sztukę (maksimum)`
      : `Kaucja: ${PREMIUM_VALUES[level]} gr → ${PREMIUM_VALUES[level + 1]} gr za sztukę`,
  },
  {
    id: 'lucky',
    name: 'Szczęśliwy kauciomat',
    short: 'Szansa ×2',
    description: 'Kauciomat ma coraz większą szansę nabić podwójną kaucję — cała wypłata za kurs robi się ×2!',
    costs: [600, 1500, 3200, 6000],
    valueLabel: (level) => `Szansa na ×2: ${Math.round(DOUBLE_CHANCES[level] * 100)}%`,
    effectLabel: (level) => level >= DOUBLE_CHANCES.length - 1
      ? `Szansa na podwójną wypłatę: ${Math.round(DOUBLE_CHANCES[level] * 100)}% (maksimum)`
      : `Szansa na ×2: ${Math.round(DOUBLE_CHANCES[level] * 100)}% → ${Math.round(DOUBLE_CHANCES[level + 1] * 100)}%`,
  },
  {
    id: 'robot',
    name: 'Robot sprzątający',
    short: 'Robot',
    description: 'Mały robot jeździ po Sosnowcu, zbiera butelki i puszki, a potem sam oddaje je w kauciomacie za Ciebie.',
    costs: [1200, 2600, 4800],
    valueLabel: (level) => level <= 0
      ? 'Robot jeszcze nie pracuje'
      : `Robot: ${ROBOT_SPEEDS[level].toFixed(1)} m/s • kosz ${ROBOT_CAPACITIES[level]} szt.`,
    effectLabel: (level) => level >= ROBOT_SPEEDS.length - 1
      ? `Robot pracuje na maksa: ${ROBOT_SPEEDS[level].toFixed(1)} m/s, kosz ${ROBOT_CAPACITIES[level]} szt.`
      : level <= 0
        ? 'Kup robota, aby zbierał i oddawał opakowania automatycznie'
        : `Robot: ${ROBOT_SPEEDS[level].toFixed(1)} → ${ROBOT_SPEEDS[level + 1].toFixed(1)} m/s • kosz ${ROBOT_CAPACITIES[level]} → ${ROBOT_CAPACITIES[level + 1]} szt.`,
  },
];

export const UPGRADE_BY_ID = Object.fromEntries(UPGRADES.map((u) => [u.id, u]));

export function maxLevel(def) {
  return def.costs.length;
}

export function plural(n, one, few, many) {
  if (n === 1) return one;
  const last = n % 10;
  const tens = n % 100;
  if (last >= 2 && last <= 4 && !(tens >= 12 && tens <= 14)) return few;
  return many;
}

export function formatMoney(grosze) {
  return `${(grosze / 100).toFixed(2).replace('.', ',')} zł`;
}

export function formatGrosze(grosze) {
  return `${grosze} gr`;
}

export function formatMeters(value) {
  return `${value.toFixed(2).replace('.', ',')} m`;
}

export function defaultState() {
  return {
    money: 0,
    upgrades: {
      backpack: 0,
      shoes: 0,
      magnet: 0,
      premium: 0,
      lucky: 0,
      robot: 0,
    },
    stats: {
      collected: 0,
      deposited: 0,
      bottles: 0,
      cans: 0,
      earned: 0,
      bestBag: 0,
      golden: 0,
      robotDeposited: 0,
    },
    muted: false,
    seenIntro: false,
  };
}

export function capacityOf(state) {
  return CAPACITIES[state.upgrades.backpack];
}

export function itemValueOf(state) {
  return PREMIUM_VALUES[state.upgrades.premium];
}

export function pickupRadiusOf(state) {
  return MAGNET_RADII[state.upgrades.magnet];
}

export function speedOf(state) {
  return BASE_SPEED * (1 + state.upgrades.shoes * SHOE_BONUS);
}

export function doubleChanceOf(state) {
  return DOUBLE_CHANCES[state.upgrades.lucky] || 0;
}

export function robotSpeedOf(state) {
  return ROBOT_SPEEDS[state.upgrades.robot] || 0;
}

export function robotCapacityOf(state) {
  return ROBOT_CAPACITIES[state.upgrades.robot] || 0;
}
