// Wspólny układ miasta Sosnowiec: używany przez świat gry, minimapę i testy.
// Miasteczko ma 224 × 184 jednostki — ponad 13× większy obszar niż pierwotny plac.
export const BOUNDS = { minX: -112, maxX: 112, minZ: -90, maxZ: 94 };

export const MACHINE_POS = { x: 0, z: -9.2 };
export const MACHINE_PAD = { x: 0, z: -6.45, radius: 2.75 };
export const KIOSK_POS = { x: 8.2, z: -7.1 };
export const KIOSK_PAD = { x: 8.2, z: -4.95, radius: 2.1 };
export const INTAKE_POS = { x: 0, y: 2.05, z: -8.27 };
export const PLAYER_START = { x: 0, z: 9.3, facing: Math.PI };

export const PLAZA = { x: 0, z: 2.0, w: 30.6, d: 26.2 };
export const POND = { x: 17.2, z: 11.2, r: 3.02 };

// Siatka ulic miasteczka (środki jezdni).
export const STREET_GRID = {
  vertical: [-84, -56, -28, 0, 28, 56, 84],
  horizontal: [-72, -46, -24, 24, 48, 72],
  halfWidth: 2.4,
  mainHalfWidth: 2.7,
};

// Piesze arterie i ulice łączące Rynek z całym Sosnowcem.
export const PATHS = [
  // Główna oś północ–południe (przechodzi przez Rynek)
  { x: 0, z: -50.75, w: 5.4, d: 78.5 },
  { x: 0, z: 54.75, w: 5.4, d: 78.5 },
  // Poprzeczna oś wschód–zachód przez Rynek
  { x: 0, z: 2, w: 224, d: 5.0 },
  // Ulice północ–południe
  ...[(-84), (-56), (-28), 28, 56, 84].map((x) => ({ x, z: 2, w: 4.8, d: 184 })),
  // Ulice wschód–zachód
  ...[-72, -46, -24, 24, 48, 72].map((z) => ({ x: 0, z, w: 224, d: 4.8 })),
];

// Cztery skwery bez drzew (rabaty, ławki i latarnie) w pierścieniu miasta.
export const PARK_CENTERS = [
  [-42, -35], [42, -35],
  [-42, 36], [42, 36],
];

function onPathOrPlaza(x, z, margin = 0) {
  if (Math.abs(x - PLAZA.x) <= PLAZA.w / 2 + margin && Math.abs(z - PLAZA.z) <= PLAZA.d / 2 + margin) return true;
  for (const p of PATHS) {
    if (Math.abs(x - p.x) <= p.w / 2 + margin && Math.abs(z - p.z) <= p.d / 2 + margin) return true;
  }
  return false;
}

export function isOnPath(x, z, margin = 0) {
  return onPathOrPlaza(x, z, margin);
}

// ───────────── Zabudowa miasteczka ─────────────
// Palety sosnowieckich kamienic: ciepły tynk, cegła, ochra, mięta i szarość.
export const BUILDING_PALETTES = [
  { wall: 0xe7c9a2, accent: 0x8d5a3c, roof: 0x6b4a3a },
  { wall: 0xb85e47, accent: 0xf1dcc0, roof: 0x5c3d31 },
  { wall: 0xf1e0b8, accent: 0x9f6a2e, roof: 0x70513f },
  { wall: 0xa9cfc7, accent: 0x276a66, roof: 0x4d6c6b },
  { wall: 0xe3b3a1, accent: 0x8d4b44, roof: 0x6a4942 },
  { wall: 0xecd58a, accent: 0x7d5c1f, roof: 0x6f5a34 },
  { wall: 0xc5d0d4, accent: 0x4b616b, roof: 0x4c5a63 },
  { wall: 0xd9a85f, accent: 0x6d4324, roof: 0x5f4632 },
  { wall: 0xf4efe2, accent: 0x7b6f5e, roof: 0x6d6257 },
  { wall: 0xc98f7a, accent: 0x583a34, roof: 0x54413b },
];

function seededRandom(seed) {
  let t = (seed + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const BUILDINGS = [];

let buildingSeed = 1;
function addBuildingRow(x0, x1, zEdge, faceDir, depth, margin, heightBoost = 0) {
  const innerX0 = x0 + margin;
  const innerX1 = x1 - margin;
  const gap = 1.5;
  const w = Math.max(5, (innerX1 - innerX0 - gap) / 2);
  for (let side = 0; side < 2; side++) {
    const seed = buildingSeed++;
    const r1 = seededRandom(seed * 3.1 + 7);
    const r2 = seededRandom(seed * 5.7 + 13);
    const r3 = seededRandom(seed * 7.3 + 29);
    const floors = 3 + Math.floor(r1 * 3); // 3–5 kondygnacji
    const h = 4.0 + (floors - 1) * 2.8 + heightBoost + Math.floor(r2 * 3) * 0.25;
    const d = depth * (0.92 + r3 * 0.12);
    const cx = innerX0 + w / 2 + side * (w + gap);
    const cz = faceDir > 0
      ? zEdge - margin - d / 2
      : zEdge + margin + d / 2;
    const pal = Math.floor(r2 * BUILDING_PALETTES.length) % BUILDING_PALETTES.length;
    BUILDINGS.push({
      x: Number(cx.toFixed(2)),
      z: Number(cz.toFixed(2)),
      w: Number(w.toFixed(2)),
      d: Number(d.toFixed(2)),
      h: Number(h.toFixed(2)),
      rot: faceDir > 0 ? 0 : Math.PI,
      floors,
      palette: pal,
      seed,
      shop: r3 > 0.62,
    });
  }
}

(function generateTown() {
  // Kolumny zabudowy między ulicami północ–południe: C1..C6.
  const cols = [
    [-109.2, -87.8], // C0 — zachodni skraj miasta za ul. x=-84
    [-81.6, -58.4],  // C1
    [-53.6, -30.4],  // C2
    [-25.6, -2.7],   // C3
    [2.7, 25.6],     // C4
    [30.4, 53.6],    // C5
    [58.4, 81.6],    // C6
    [87.8, 109.2],   // C7 — wschodni skraj miasta za ul. x=84
  ];
  const parkBlocks = new Set(['2,1', '5,1', '2,4', '5,4']);

  // R0: północny skraj miasta, rząd kamienic zwrócony na południe ku ul. z=-72.
  cols.forEach(([x0, x1]) => addBuildingRow(x0, x1, -74.4, 1, 7.2, 1.2, 0.2));

  // R1: pełne kwartały z dwoma rzędami kamienic (z=-69.4..-48.6).
  cols.forEach(([x0, x1]) => {
    addBuildingRow(x0, x1, -69.4, -1, 8.4, 1.1);
    addBuildingRow(x0, x1, -48.6, 1, 8.4, 1.1);
  });

  // R2: kwartały z parkami C2/C5 (z=-43.4..-26.6).
  cols.forEach(([x0, x1], ci) => {
    if (parkBlocks.has(`${ci},1`)) return;
    addBuildingRow(x0, x1, -43.4, -1, 7.2, 0.95);
    addBuildingRow(x0, x1, -26.6, 1, 7.2, 0.95);
  });

  // R3: środkowe kwartały po obu stronach Rynku, podzielone aleją z=2.
  cols.forEach(([x0, x1], ci) => {
    if (ci === 3 || ci === 4) return; // Rynek, kauciomat, sklep i staw
    addBuildingRow(x0, x1, -21.4, -1, 8.2, 1.1, 0.25);
    addBuildingRow(x0, x1, -0.5, 1, 8.2, 1.1);
    addBuildingRow(x0, x1, 4.5, -1, 6.8, 1.0);
    addBuildingRow(x0, x1, 21.4, 1, 6.8, 1.0);
  });

  // R4: kwartały z parkami C2/C5 (z=26.6..45.4).
  cols.forEach(([x0, x1], ci) => {
    if (parkBlocks.has(`${ci},4`)) return;
    addBuildingRow(x0, x1, 26.6, -1, 8.0, 1.1);
    addBuildingRow(x0, x1, 45.4, 1, 8.0, 1.1);
  });

  // R5: pełne kwartały (z=50.6..69.4).
  cols.forEach(([x0, x1]) => {
    addBuildingRow(x0, x1, 50.6, -1, 8.0, 1.1);
    addBuildingRow(x0, x1, 69.4, 1, 8.0, 1.1);
  });

  // R6: południowy skraj miasta przy ul. z=72 i granicy osiedla.
  cols.forEach(([x0, x1]) => {
    addBuildingRow(x0, x1, 74.6, -1, 8.0, 1.2, 0.2);
    addBuildingRow(x0, x1, 94.0, 1, 7.6, 1.0);
  });
})();

// ───────────── Punkty zbierania opakowań ─────────────
const CENTRAL_SPAWNS = [
  [-5.5, -4.8], [4.8, -4.1], [-7.8, 0.5], [6.2, 0.0], [-2.8, 2.6], [3.4, 5.1],
  [-6.0, 7.8], [5.8, 8.4], [0.4, 9.2], [-3.4, 12.4], [4.1, 12.7], [-11.4, -3.8],
  [10.6, -1.6], [10.8, 6.9], [1.8, 14.4], [-7.0, 14.2],
  [-18.4, -3.2], [-18.8, 4.8], [-16.0, 10.2], [-19.0, 16.0], [-12.6, 16.1],
  [16.3, -3.2], [19.2, 1.4], [15.2, 5.2], [19.3, 14.8], [11.2, 14.8],
  [10.9, 10.2], [13.2, 8.2], [22.4, 1.8], [22.6, 15.6],
  [-6.4, -6.8], [4.4, -5.2], [10.2, -3.8], [-9.8, 9.5],
  [-23.0, -5.8], [-23.0, 8.2], [-22.6, 19.8], [-23.0, -12.8], [-22.6, 24.8],
  [22.2, -4.8], [26.6, -3.2], [22.4, 8.6], [22.2, 20.2],
];

function makeStreetSpawns() {
  const points = [];
  const H = STREET_GRID.horizontal;
  const V = STREET_GRID.vertical;
  for (const z of H) {
    for (let x = -106; x <= 106; x += 6.4) {
      points.push([Number((x + Math.sin((x + z) * 0.13) * 0.9).toFixed(2)), Number((z + Math.cos(x * 0.21) * 0.45).toFixed(2))]);
    }
  }
  for (const x of V) {
    for (let z = -86; z <= 90; z += 6.4) {
      points.push([Number((x + Math.sin(z * 0.17) * 0.45).toFixed(2)), Number((z + Math.cos((x + z) * 0.11) * 0.9).toFixed(2))]);
    }
  }
  // Dodatkowe punkty na obrzeżach skwerów.
  for (const [cx, cz] of PARK_CENTERS) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.3;
      points.push([Number((cx + Math.cos(a) * 7.0).toFixed(2)), Number((cz + Math.sin(a) * 5.4).toFixed(2))]);
    }
  }
  return points;
}

const rawSpawns = [...CENTRAL_SPAWNS, ...makeStreetSpawns()];
const seen = new Set();
export const SPAWN_POINTS = rawSpawns.filter(([x, z]) => {
  const key = `${Math.round(x * 2)},${Math.round(z * 2)}`;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});
