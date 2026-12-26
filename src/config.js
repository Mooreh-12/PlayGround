export const SAVE_KEY = 'kauca-rush-save-v3';

// Startowa pojemność to 4 sztuki — pierwszy plecak jest od razu wygodny.
export const CAPACITIES = [4, 7, 11, 16, 22, 30];
export const MAGNET_RADII = [1.35, 1.95, 2.55, 3.15, 3.75];
export const PREMIUM_VALUES = [50, 60, 70, 80];
export const SHOE_BONUS = 0.1;
export const BASE_SPEED = 7.1;
export const PLAYER_RADIUS = 0.46;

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
    },
    stats: {
      collected: 0,
      deposited: 0,
      bottles: 0,
      cans: 0,
      earned: 0,
      bestBag: 0,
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
