import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { M, cg, mergeParts, beamPart, vertexMat, buildBarnabaModel } from './models.js';
import { CAMPFIRES, TOWER_DEFS, NOTES, AMBER_SPOTS, regionAt } from './data.js';
import { t } from './i18n.js';
import { getPropGeos } from './propModels.js';

// =====================================================================
//  TERRAIN MATH
// =====================================================================
export function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
export function smoothstep(a, b, v) { return smooth((v - a) / (b - a)); }

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(ix, iz) {
  let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
export function noise2(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = smooth(x - ix), fz = smooth(z - iz);
  const a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
  return lerp(lerp(a, b, fx), lerp(c, d, fx), fz);
}
export function fbm2(x, z) {
  return noise2(x, z) * 0.58 + noise2(x * 2.13 + 11.3, z * 2.13 - 4.2) * 0.28 + noise2(x * 4.31 - 3.7, z * 4.31 + 8.1) * 0.14;
}

export const WORLD_HALF = 98;
export const LAKE = { x: -18, z: -6, r: 10.5 };
export const TEMPLE = { x: 38, z: -48, r: 12.2, flat: 13.5, h: 5.2 };
export const PLAZA = { x: 48, z: 18.2, r: 8 };
export const SHIP = { x: 21, z: 70.5, rot: -0.35 };

const FLAT_ZONES = [
  { x: 0, z: 46, r: 11.5, h: 2.5, core: 0.42 },
  { x: -9, z: 11, r: 5.8, h: 2.9, core: 0.45 },
  { x: 46, z: 16, r: 23, h: 2.2, core: 0.62 },
  { x: -46, z: 37, r: 18, h: 2.5, core: 0.42 },
  { x: -8, z: -45, r: 23, h: 1.9, core: 0.6 },
  { x: 38, z: -48, r: 13.5, h: 5.2, core: 0.64 },
  { x: 10, z: 67, r: 16, h: 1.05, core: 0.55 },
  { x: 21, z: 70.5, r: 8, h: 1.05, core: 0.6 },
  { x: -58, z: 31, r: 4.6, h: 2.5, core: 0.55 },
  { x: 58.5, z: 18.5, r: 5, h: 2.2, core: 0.55 },
  { x: -8, z: -53, r: 5, h: 1.9, core: 0.55 },
  { x: LAKE.x, z: LAKE.z, r: LAKE.r, h: -2.6, core: 0.55 },
];

export function heightAt(x, z) {
  const dist = Math.hypot(x, z);
  const ang = Math.atan2(x, z);
  const shapeR = 86 + 5 * (noise2(Math.cos(ang) * 2.1 + 31.7, Math.sin(ang) * 2.1 - 12.4) - 0.5) * 2 + 2 * (noise2(x * 0.045 + 5, z * 0.045 - 7) - 0.5);
  const land = smooth(clamp((shapeR - dist) / 14, 0, 1));
  let h = 2.75 + 1.5 * (fbm2(x * 0.032 + 3.1, z * 0.032 - 8.7) - 0.48) + 0.55 * (noise2(x * 0.085 + 1.7, z * 0.085 + 4.4) - 0.5);
  for (const zone of FLAT_ZONES) {
    const d = Math.hypot(x - zone.x, z - zone.z);
    if (d >= zone.r) continue;
    const t = smooth(clamp((zone.r - d) / (zone.r * (1 - zone.core)), 0, 1));
    h = lerp(h, zone.h, t);
  }
  return lerp(-3.1, h, land);
}

export function isWalkable(x, z) {
  return heightAt(x, z) > 0.34;
}
export function slopeAt(x, z) {
  return Math.abs(heightAt(x + 0.4, z) - heightAt(x - 0.4, z)) + Math.abs(heightAt(x, z + 0.4) - heightAt(x, z - 0.4));
}

// =====================================================================
//  ROADS + PROP LAYOUT
// =====================================================================
export const PATHS = [
  { id: 'main', width: 3.5, kind: 'dirt', pts: [[0, 45], [0.2, 36], [0.5, 20], [-3, 8], [-4.5, -8], [-5.5, -24], [-11, -36], [-10, -43], [-8, -50]] },
  { id: 'city', width: 3.4, kind: 'asphalt', pts: [[0.5, 20], [14, 19], [27, 18], [38, 17], [48, 18], [57.5, 18.3]] },
  { id: 'forest', width: 3.1, kind: 'dirt', pts: [[0, 32], [-16, 33], [-28, 36], [-40, 38], [-50, 37], [-57, 33]] },
  { id: 'temple', width: 3.1, kind: 'dirt', pts: [[-8, -50], [-9, -45], [4, -43], [15, -41], [23, -38], [30, -39], [38, -47]] },
  { id: 'beach', width: 3.0, kind: 'sand', pts: [[0, 46], [4, 54], [10, 60], [15, 66]] },
  { id: 'lake', width: 2.6, kind: 'dirt', pts: [[-3, 8], [-8, 3], [-9.3, -3.0]] },
];

const p = (kind, x, z, rot = 0, opts = {}) => ({ kind, x, z, rot, ...opts });

export const PROP_LAYOUT = [
  // Camp Ocalałych
  p('crate', 8.2, 47.2, 0.3), p('barrel', -3.2, 42.8), p('crate', 7.8, 50.4, -0.2),
  p('barrel', -3.8, 50.6), p('crate', -9.4, 46.3, 0.2), p('mailbox', 2.3, 41.2, 0.15),
  p('fence', 9.8, 51.4, 0.15), p('bush', 10.6, 42.8),
  // Łąki, wiatrak, jezioro
  p('crate', -11.5, 8.0, 0.3), p('barrel', -6.0, 13.4), p('crate', -12.3, 12.7, -0.2),
  p('bush', 8, 37), p('bush', -9, 29), p('bush', 11, 24), p('bush', -10, 22), p('bush', 14, 18),
  p('bush', -14, 18), p('bush', 7, 6), p('bush', -13, 4), p('bush', 9, -4), p('bush', -12, -16),
  p('bush', 7, -20), p('bush', 16, -26), p('bush', -16, -24),
  p('mushroom', 2, -10), p('mushroom', -7.6, 0.0), p('mushroom', -27, -13), p('mushroom', 3.5, -22),
  p('sign', 2.3, 31.6, 0.15), p('sign', 2.4, 17.2, 0.15),
  p('bush', -19, 30), p('bush', -20, 40), p('mushroom', -22, 38.8),
  // Sosnowy Las
  p('crate', -44.3, 35.7, 0.3), p('barrel', -39.4, 39.6), p('crate', -40.2, 34.4, -0.2),
  p('mushroom', -33.2, 31.2), p('mushroom', -38.4, 42.2), p('mushroom', -48.2, 33.8),
  p('bush', -30, 41.5), p('bush', -36.5, 34.2),
  p('fence', -16.2, 35.6, 0.18), p('fence', -13.2, 35.2, 0.2), p('fence', -19.0, 36.9, 0.25),
  p('chest', -52.9, 44.2, 0.15, { special: 'chest_forest' }), p('crate', -49.6, 42.4, 0.2),
  p('table', -55.4, 40.8, 0.25), p('chair', -55.8, 39.7, 0.5),
  // Plaża Rozbitków
  p('chest', 23.0, 67.2, 0.5, { special: 'chest_beach' }), p('crate', 16.0, 65.5, 0.2),
  p('crate', 25.6, 70.8, 0.6), p('barrel', 17.9, 71.9), p('barrel', 27.6, 67.4),
  p('sign', 9.0, 63.8, 0.3), p('crate', 6.2, 56.4, -0.3),
  // Ruiny Portu
  p('computer', 41.4, 8.1, 0.05), p('tv', 36.9, 7.0, 0.3), p('crate', 42.2, 9.8, 0.2),
  p('vending', 58.6, 24.2, -Math.PI / 2), p('tv', 57.8, 27.2, Math.PI), p('crate', 54.3, 27.1, -0.2),
  p('barrel', 54.1, 23.0), p('vending', 31.4, 21.6, 0.15), p('tv', 45.1, 12.9, 0.2),
  p('car', 33.2, 14.8, 0.25, { variant: 0 }), p('car', 42.3, 23.0, -0.5, { variant: 1 }),
  p('car', 51.0, 29.9, 1.1, { variant: 2 }),
  p('crate', 50.9, 22.6, -0.2), p('barrel', 50.2, 14.2), p('crate', 53.7, 15.2, 0.3),
  p('mailbox', 44.3, 15.0, 0.2), p('trash', 50.4, 16.4), p('trash', 37.0, 20.6),
  p('sign', 29.0, 15.6, 0.1), p('table', 40.4, 26.6, 0.2), p('chair', 39.4, 26.3, 0.6),
  p('chair', 41.4, 27.1, -0.5), p('chest', 44.9, 30.3, 0.35, { special: 'chest_city' }),
  p('barrel', 46.4, 24.2), p('fence', 52.2, 31.6, 0.1), p('fence', 53.9, 31.4, 0.1),
  // Mgliste Bagno
  p('chest', -21.6, -33.0, 0.3, { special: 'chest_bog' }), p('crate', -14.3, -38.0, 0.2),
  p('barrel', -20.2, -34.6), p('crate', -12.2, -33.6, -0.3),
  p('grave', -28.0, -38.0, 0.05), p('grave', -30.0, -40.4, 0.5), p('grave', -26.0, -41.2, -0.2),
  p('grave', -28.4, -43.2, 0.15),
  p('totem', -24.0, -45.0, 0.3, { special: 'totem' }), p('totem', 5.0, -40.0, -0.2, { special: 'totem' }),
  p('totem', 16.0, -52.0, 0.5, { special: 'totem' }),
  p('crystal', -26.0, -49.0, 0.2, { special: 'crystal' }), p('crystal', 24.0, -34.0, -0.3, { special: 'crystal' }),
  p('mushroom', -15.5, -40.2), p('mushroom', -23.0, -31.5), p('mushroom', -3.5, -40.5),
  p('bush', -30.5, -30.5), p('bush', 9.5, -30.0),
  p('fence', 9.0, -35.0, 0.5), p('fence', 7.4, -35.4, 0.55),
  p('car', 10.0, -27.5, 0.7, { variant: 2 }),
  // Bursztynowe głazy
  ...AMBER_SPOTS.map((a, i) => p('amber', a.x, a.z, i * 0.7, { special: 'amber' })),
];

const prop = (id, def) => ({
  ...def,
  get label() { return t(`content.props.${id}`); },
});

export const PROP_DEFS = {
  crate: prop('crate', { hp: 24, xp: 6, radius: 0.58, solid: true, loot: { wood: [1, 2], scrap: [1, 2], canned: [0, 1] } }),
  barrel: prop('barrel', { hp: 20, xp: 5, radius: 0.42, solid: true, loot: { wood: [1, 1], scrap: [0, 2], cloth: [0, 1] } }),
  fence: prop('fence', { hp: 18, xp: 4, radius: 0.55, solid: true, loot: { wood: [2, 2] } }),
  table: prop('table', { hp: 22, xp: 5, radius: 0.65, solid: true, loot: { wood: [2, 3], scrap: [0, 1] } }),
  chair: prop('chair', { hp: 14, xp: 3, radius: 0.38, solid: true, loot: { wood: [1, 1] } }),
  mailbox: prop('mailbox', { hp: 16, xp: 5, radius: 0.38, solid: true, loot: { scrap: [1, 1], electronics: [0, 1], cloth: [0, 1] } }),
  trash: prop('trash', { hp: 12, xp: 3, radius: 0.38, solid: true, loot: { scrap: [0, 1], canned: [0, 1], cloth: [0, 1] } }),
  sign: prop('sign', { hp: 14, xp: 4, radius: 0.4, solid: true, loot: { wood: [1, 2], scrap: [0, 1] } }),
  vending: prop('vending', { hp: 50, xp: 15, radius: 0.75, solid: true, loot: { scrap: [2, 3], electronics: [1, 2], canned: [0, 1] } }),
  tv: prop('tv', { hp: 24, xp: 8, radius: 0.55, solid: true, loot: { scrap: [1, 2], electronics: [1, 1] } }),
  computer: prop('computer', { hp: 34, xp: 11, radius: 0.6, solid: true, loot: { scrap: [1, 2], electronics: [2, 2] } }),
  car: prop('car', { hp: 76, xp: 28, radius: 1.55, solid: true, loot: { scrap: [4, 6], electronics: [1, 1], cloth: [0, 1], canned: [0, 1] } }),
  grave: prop('grave', { hp: 42, xp: 11, radius: 0.5, solid: true, loot: { relic: [0, 1], scrap: [0, 1] } }),
  bush: prop('bush', { hp: 8, xp: 3, radius: 0.4, solid: false, loot: { herbs: [1, 2], wood: [0, 1] } }),
  mushroom: prop('mushroom', { hp: 5, xp: 3, radius: 0.3, solid: false, loot: { mushroom: [2, 2] } }),
  amber: prop('amber', { hp: 38, xp: 22, radius: 0.6, solid: true, loot: { amber: [1, 1], scrap: [0, 1] } }),
  crystal: prop('crystal', { hp: 32, xp: 20, radius: 0.55, solid: true, loot: { crystal: [2, 2], scrap: [0, 1] } }),
  totem: prop('totem', { hp: 50, xp: 22, radius: 0.55, solid: true, loot: { crystal: [1, 1], relic: [1, 1], wood: [1, 2] } }),
  chest: prop('chest', { hp: 44, xp: 24, radius: 0.65, solid: true, loot: { crystal: [1, 1], relic: [1, 2], electronics: [1, 1], canned: [1, 1], apteczka: [0, 1], scrap: [2, 3] } }),
};

// =====================================================================
//  PALETTE + ROAD HELPERS
// =====================================================================
const PAL = {
  deepSand: new THREE.Color(0x39675d), sand: new THREE.Color(0xe2c58f), sandLight: new THREE.Color(0xf0d9a7), sandDark: new THREE.Color(0xc9a878),
  grass: new THREE.Color(0x7fa54f), grassLight: new THREE.Color(0xa9be62), grassDark: new THREE.Color(0x65934b), gold: new THREE.Color(0xc6b761),
  forest: new THREE.Color(0x4e7d46), forestLight: new THREE.Color(0x6f9952), needle: new THREE.Color(0x8b8a55),
  marsh: new THREE.Color(0x707e50), marshLight: new THREE.Color(0x8f9860), marshWet: new THREE.Color(0x4d614b),
  urban: new THREE.Color(0x85917a), urbanLight: new THREE.Color(0x9d9d8e), urbanGrass: new THREE.Color(0x7d9c63),
  stone: new THREE.Color(0xaaa28e), stoneLight: new THREE.Color(0xbbb29c), stoneDark: new THREE.Color(0x918b79),
};

export function groundColor(x, z, h, out) {
  const n = fbm2(x * 0.11 + 9.2, z * 0.11 - 3.4);
  const n2 = noise2(x * 0.37 - 2.1, z * 0.37 + 5.5);
  const n3 = noise2(x * 0.07 + 21.3, z * 0.07 + 4.9);
  if (h < 0.2) {
    out.copy(PAL.deepSand).lerp(PAL.sandDark, clamp((h + 2.2) / 2.4, 0, 1) * 0.35);
    return out;
  }
  const reg = regionAt(x, z).id;
  const templeD = Math.hypot(x - TEMPLE.x, z - TEMPLE.z);
  if (templeD < 14.6 || (h > 4.6 && x > 22 && z < -30)) {
    out.copy(PAL.stoneDark).lerp(PAL.stoneLight, clamp(n * 1.2 - 0.1, 0, 1));
    if (n2 > 0.62 && templeD > 8) out.lerp(PAL.grassDark, 0.25);
    return out;
  }
  if (reg === 'beach' || h < 1.15) {
    out.copy(PAL.sandDark).lerp(PAL.sand, clamp(n * 1.4 - 0.1, 0, 1)).lerp(PAL.sandLight, clamp(n2 - 0.55, 0, 1) * 0.7);
    return out;
  }
  if (reg === 'city') {
    const t = clamp((x - 27) / 8, 0, 1);
    out.copy(PAL.urbanGrass).lerp(PAL.urban, clamp(t * 0.9 + n * 0.3 - 0.1, 0, 1));
    out.lerp(PAL.urbanLight, clamp(n2 - 0.55, 0, 1) * 0.5);
    return out;
  }
  if (reg === 'marsh' || (z < -18 && x < 27)) {
    out.copy(PAL.marshWet).lerp(PAL.marsh, clamp(n * 1.5 - 0.15, 0, 1)).lerp(PAL.marshLight, clamp(n2 - 0.5, 0, 1) * 0.55);
    if (n3 > 0.62) out.lerp(PAL.marshWet, 0.45);
    return out;
  }
  if (reg === 'forest' || (x < -22 && z > 6)) {
    out.copy(PAL.forest).lerp(PAL.forestLight, clamp(n * 1.3 - 0.12, 0, 1));
    if (n3 > 0.6) out.lerp(PAL.needle, (n3 - 0.6) * 1.6);
    return out;
  }
  out.copy(PAL.grassDark).lerp(PAL.grass, clamp(n * 1.6 - 0.2, 0, 1)).lerp(PAL.grassLight, clamp(n2 - 0.35, 0, 1) * 0.65);
  if (n3 > 0.6) out.lerp(PAL.gold, (n3 - 0.6) * 1.7);
  return out;
}

export function samplePath(path, per = 10) {
  const curve = new THREE.CatmullRomCurve3(path.pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.5);
  return curve.getPoints((path.pts.length - 1) * per).map((v) => ({ x: v.x, z: v.z }));
}

const PATH_SAMPLES = PATHS.map((path) => ({ ...path, samples: samplePath(path) }));

export function distToPaths(x, z) {
  let best = Infinity;
  for (const path of PATH_SAMPLES) {
    const pts = path.samples;
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = pts[i].x, az = pts[i].z, bx = pts[i + 1].x, bz = pts[i + 1].z;
      const dx = bx - ax, dz = bz - az;
      const len2 = dx * dx + dz * dz || 1;
      const t = clamp(((x - ax) * dx + (z - az) * dz) / len2, 0, 1);
      const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t)) - path.width / 2;
      if (d < best) best = d;
    }
  }
  return best;
}

function findShorePoint(fromX, fromZ, dx, dz, minR, maxR, hMin = 0.28, hMax = 0.55) {
  const len = Math.hypot(dx, dz);
  dx /= len; dz /= len;
  for (let r = minR; r <= maxR; r += 0.12) {
    const x = fromX + dx * r, z = fromZ + dz * r;
    const h = heightAt(x, z);
    if (h >= hMin && h <= hMax) return { x, z, h };
  }
  return { x: fromX + dx * maxR, z: fromZ + dz * maxR, h: heightAt(fromX + dx * maxR, fromZ + dz * maxR) };
}

function makeRibbon(samples, width, baseColor, seed = 1) {
  const positions = [], colors = [], indices = [];
  const base = new THREE.Color(baseColor);
  const rng = mulberry32(seed);
  for (let i = 0; i < samples.length; i++) {
    const prev = samples[Math.max(0, i - 1)], next = samples[Math.min(samples.length - 1, i + 1)];
    let tx = next.x - prev.x, tz = next.z - prev.z;
    const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
    const nx = -tz, nz = tx;
    const w = width * (0.5 + (rng() - 0.5) * 0.13);
    for (const side of [-1, 1]) {
      const x = samples[i].x + nx * w * side * 0.5;
      const z = samples[i].z + nz * w * side * 0.5;
      positions.push(x, heightAt(x, z) + 0.075, z);
      const c = base.clone().multiplyScalar(0.9 + rng() * 0.2);
      colors.push(c.r, c.g, c.b);
    }
    if (i < samples.length - 1) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// =====================================================================
//  WORLD
// =====================================================================
export class World {
  constructor(scene, opts = {}) {
    this.scene = scene;
    this.lowPower = !!opts.lowPower;
    this.colliders = [];
    this.props = [];
    this.notes = [];
    this.campfires = [];
    this.towers = [];
    this.fishing = [];
    this.fireflies = [];
    this.barrierActive = true;
    this.barrierFade = 0;
    this.towerOn = { city: false, forest: false, bog: false };
    this.mats = new Map();
    this.basicMats = new Map();
    this.staticBatches = new Map();
    this.staticVertexMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0, flatShading: true });
    this._staticFinalized = false;
    this.rectExclusions = [];
    this.circleExclusions = [];
    this.mapData = { paths: PATHS, buildings: [], towers: TOWER_DEFS, campfires: CAMPFIRES, notes: NOTES, fishing: [] };
    this.root = new THREE.Group();
    scene.add(this.root);
    this.clock = 0;

    this.shore = {
      lake: findShorePoint(LAKE.x, LAKE.z, 1, 0.08, 5, 14, 0.25, 0.5),
      beach: findShorePoint(10, 67, 0.12, 1, 4, 30, 0.22, 0.48),
    };

    this.buildWater();
    this.buildTerrain();
    this.buildRoads();
    this.buildArchitecture();
    this.buildInteractables();
    this.buildProps();
    this.buildBarrier();
    this.buildScatter();
    this.buildAtmosphere();
    this.finalizeStatic();
  }

  // ---------- materials & primitives ----------
  mat(color, opts = {}) {
    const key = `${color}|${opts.rough ?? 0.94}|${opts.metal ?? 0}|${opts.emissive ?? 0}|${opts.ei ?? 1}|${opts.opacity ?? 1}|${opts.flat ?? 1}`;
    if (!this.mats.has(key)) {
      const rough = opts.rough ?? 0.94, metal = opts.metal ?? 0, opacity = opts.opacity ?? 1;
      const m = new THREE.MeshStandardMaterial({
        color, roughness: rough, metalness: metal,
        emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.ei ?? 1,
        transparent: opacity < 1, opacity,
        flatShading: opts.flat ?? true, side: opts.side ?? THREE.FrontSide,
      });
      // Plain matte colours can share one vertex-coloured static batch.
      m.userData.plainStatic = rough === 0.94 && metal === 0 && !opts.emissive && opacity === 1
        && (opts.flat ?? true) === true && (opts.side ?? THREE.FrontSide) === THREE.FrontSide;
      this.mats.set(key, m);
    }
    return this.mats.get(key);
  }

  basic(color, opts = {}) {
    const key = `${color}|${opts.opacity ?? 1}|${opts.additive ? 1 : 0}|${opts.side ?? 0}|${opts.depthWrite ?? 1}`;
    if (!this.basicMats.has(key)) {
      this.basicMats.set(key, new THREE.MeshBasicMaterial({
        color, transparent: (opts.opacity ?? 1) < 1 || !!opts.additive, opacity: opts.opacity ?? 1,
        blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        side: opts.side ?? THREE.FrontSide, depthWrite: opts.depthWrite ?? true, fog: opts.fog ?? false,
      }));
    }
    return this.basicMats.get(key);
  }

  addMesh(geo, material, x, y, z, { cast = true, receive = true, parent = this.root, rot = null, dynamic = false } = {}) {
    // Static meshes built into the root are baked into one draw call per material.
    if (parent === this.root && !dynamic && !this._staticFinalized) {
      const g = geo.index ? geo.toNonIndexed() : geo;
      if (g !== geo) geo.dispose();
      const rx = rot ? rot[0] || 0 : 0;
      const ry = rot ? rot[1] || 0 : 0;
      const rz = rot ? rot[2] || 0 : 0;
      const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz));
      m.setPosition(x, y, z);
      g.applyMatrix4(m);
      const plain = !!(material.userData && material.userData.plainStatic);
      // Materials are untextured, so only position + normal (+ baked colour) are needed.
      for (const name of Object.keys(g.attributes)) {
        if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
      }
      if (plain) {
        const col = material.color;
        const n = g.attributes.position.count;
        const colors = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) {
          colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
        }
        g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      }
      const key = plain ? `v|${cast ? 1 : 0}|${receive ? 1 : 0}` : `${material.uuid}|${cast ? 1 : 0}|${receive ? 1 : 0}`;
      let batch = this.staticBatches.get(key);
      if (!batch) {
        batch = { material: plain ? this.staticVertexMat : material, cast, receive, geos: [] };
        this.staticBatches.set(key, batch);
      }
      batch.geos.push(g);
      return null;
    }
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    if (rot) mesh.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    parent.add(mesh);
    return mesh;
  }

  finalizeStatic() {
    this._staticFinalized = true;
    let count = 0;
    for (const batch of this.staticBatches.values()) {
      const geos = batch.geos;
      if (!geos.length) continue;
      const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
      if (geos.length > 1) geos.forEach((g) => g.dispose());
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, batch.material);
      mesh.castShadow = batch.cast;
      mesh.receiveShadow = batch.receive;
      mesh.matrixAutoUpdate = false;
      this.root.add(mesh);
      count++;
    }
    this.staticBatches.clear();
    this.staticMeshCount = count;
  }

  addBox(x, z, w, h, d, color, { dy = 0, rotY = 0, matOpts = {}, collider = false, cast = true, receive = true, parent = this.root } = {}) {
    const y = heightAt(x, z) + dy + h / 2;
    const mesh = this.addMesh(new THREE.BoxGeometry(w, h, d), this.mat(color, matOpts), x, y, z, { cast, receive, parent, rot: [0, rotY, 0] });
    if (collider) this.addBoxCollider(x, z, w / 2, d / 2);
    return mesh;
  }

  addCircleCollider(x, z, r) {
    const c = { type: 'circle', x, z, r, active: true };
    this.colliders.push(c);
    return c;
  }

  addBoxCollider(x, z, hx, hz) {
    const c = { type: 'box', x, z, hx, hz, active: true };
    this.colliders.push(c);
    return c;
  }

  // ---------- terrain, water, roads ----------
  buildTerrain() {
    const size = 198, seg = this.lowPower ? 96 : 140;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = heightAt(x, z);
      pos.setY(i, h);
      groundColor(x, z, h, c);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.98, metalness: 0, flatShading: true });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    this.root.add(mesh);
    this.terrain = mesh;
  }

  buildWater() {
    const uniforms = { uTime: { value: 0 } };
    const mat = new THREE.ShaderMaterial({
      uniforms, transparent: true,
      vertexShader: `varying vec3 vWorld; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `
        uniform float uTime; varying vec3 vWorld;
        void main(){
          float w1 = sin(vWorld.x*0.21 + uTime*0.72);
          float w2 = sin(vWorld.z*0.27 - uTime*0.58);
          float w3 = sin((vWorld.x+vWorld.z)*0.12 + uTime*0.35);
          float n = (w1+w2+w3)/3.0;
          float r = length(vWorld.xz);
          float shore = smoothstep(98.0, 76.0, r);
          vec3 deep = vec3(0.055, 0.31, 0.37);
          vec3 mid = vec3(0.08, 0.43, 0.45);
          vec3 shal = vec3(0.27, 0.69, 0.64);
          vec3 col = mix(deep, mid, n*0.32+0.5);
          col = mix(col, shal, shore*0.72);
          float swash = sin(vWorld.x*0.55 + uTime*1.05) * sin(vWorld.z*0.6 - uTime*0.9);
          float foam = smoothstep(0.64, 0.84, shore + swash*0.08) * smoothstep(0.98, 0.86, shore);
          col = mix(col, vec3(1.0, 0.94, 0.82), foam*0.5);
          float spark = pow(max(0.0, sin(vWorld.x*1.15+uTime*1.3) * sin(vWorld.z*0.95-uTime*1.1)), 10.0);
          col += vec3(1.0, 0.86, 0.62) * spark * 0.5;
          float lakeR = length(vWorld.xz - vec2(-18.0, -6.0));
          float lakeRim = smoothstep(9.6, 8.3, lakeR);
          col = mix(col, vec3(0.13, 0.48, 0.5), lakeRim*0.55);
          col = mix(col, vec3(0.9, 0.93, 0.8), smoothstep(8.9, 8.35, lakeR) * 0.35);
          gl_FragColor = vec4(col, 0.95);
        }`,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(800, 800, 1, 1), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0;
    mesh.renderOrder = 1;
    this.root.add(mesh);
    this.water = mesh;
    this.waterMat = mat;
  }

  buildRoads() {
    const colors = { dirt: 0xcaa66e, asphalt: 0x7e8378, sand: 0xdcbf89 };
    PATH_SAMPLES.forEach((path, i) => {
      const geo = makeRibbon(path.samples, path.width, colors[path.kind] || colors.dirt, 11 + i * 7);
      const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.97, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = true;
      this.root.add(mesh);
    });
  }

  // ---------- collision ----------
  blocked(x, z, radius, ignoreBarrier = false) {
    if (heightAt(x, z) < 0.34) return true;
    if (x * x + z * z > 94 * 94) return true;
    if (!ignoreBarrier && this.barrierActive && Math.hypot(x - TEMPLE.x, z - TEMPLE.z) < TEMPLE.r - 0.1) return true;
    for (const c of this.colliders) {
      if (!c.active) continue;
      if (c.type === 'circle') {
        const rr = c.r + radius;
        const dx = x - c.x, dz = z - c.z;
        if (dx * dx + dz * dz < rr * rr) return true;
      } else {
        if (Math.abs(x - c.x) < c.hx + radius && Math.abs(z - c.z) < c.hz + radius) return true;
      }
    }
    return false;
  }

  tryMove(x, z, dx, dz, radius) {
    let nx = x + dx, nz = z + dz;
    if (!this.blocked(nx, nz, radius)) return { x: nx, z: nz, hit: false };
    if (dx !== 0 && !this.blocked(x + dx, z, radius)) return { x: x + dx, z, hit: true };
    if (dz !== 0 && !this.blocked(x, z + dz, radius)) return { x, z: z + dz, hit: true };
    return { x, z, hit: true };
  }

  setCampfireActive(id, active) {
    const cf = this.campfires.find((c) => c.id === id);
    if (!cf) return;
    cf.active = active;
    cf.flames.visible = active;
    cf.light.visible = active;
  }

  setTowerActive(id, active) {
    const t = this.towers.find((x) => x.id === id);
    if (!t) return;
    t.active = active;
    this.towerOn[id] = active;
    t.beam.visible = active;
    t.ring.visible = active;
    t.beaconMat.color.set(active ? 0x8bfff0 : 0x5a3a2c);
    t.beaconMat.emissive.set(active ? 0x49fff0 : 0xff5a3c);
    t.beaconMat.emissiveIntensity = active ? 1.8 : 0.55;
    t.screenMat.color.set(active ? 0x0b3437 : 0x1d1c19);
    t.screenMat.emissive.set(active ? 0x4ff1e4 : 0xffb347);
    t.screenMat.emissiveIntensity = active ? 0.95 : 0.45;
  }

  openBarrier(instant = false) {
    this.barrierActive = false;
    if (instant) {
      this.barrierFade = 1;
      if (this.barrierGroup) this.barrierGroup.visible = false;
    }
  }
}

// =====================================================================
//  ATMOSPHERE, LIGHTS & ANIMATION
// =====================================================================
World.prototype.buildAtmosphere = function () {
  const scene = this.scene;
  scene.background = new THREE.Color(0xbfe0dd);
  scene.fog = new THREE.Fog(0xcfe6df, 150, 255);

  const hemi = new THREE.HemisphereLight(0xeaf7f2, 0x5d6b55, 1.3);
  scene.add(hemi);
  this.hemiLight = hemi;
  scene.add(new THREE.AmbientLight(0x8fb7b5, 0.24));

  const sun = new THREE.DirectionalLight(0xffe2b8, 2.35);
  sun.position.set(-28, 48, 22);
  sun.castShadow = true;
  const sm = this.lowPower ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 150;
  // Tighter shadow frustum around the player gives crisper shadows with the iso camera.
  const ext = this.lowPower ? 26 : 32;
  sun.shadow.camera.left = -ext;
  sun.shadow.camera.right = ext;
  sun.shadow.camera.top = ext;
  sun.shadow.camera.bottom = -ext;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.04;
  scene.add(sun);
  scene.add(sun.target);
  this.sun = sun;

  // Gradient dawn sky dome.
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color(0x4f93ad) },
      mid: { value: new THREE.Color(0xbfe0dd) },
      bot: { value: new THREE.Color(0xf6d7ae) },
      sunDir: { value: new THREE.Vector3(-0.45, 0.3, 0.36).normalize() },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 sunDir; varying vec3 vDir;
      void main(){
        float h = clamp(vDir.y, -0.2, 1.0);
        vec3 col = mix(bot, mid, smoothstep(-0.02, 0.22, h));
        col = mix(col, top, smoothstep(0.2, 0.85, h));
        float s = max(0.0, dot(normalize(vDir), sunDir));
        col += vec3(1.0, 0.78, 0.48) * pow(s, 14.0) * 0.35;
        col += vec3(1.0, 0.92, 0.74) * pow(s, 180.0) * 0.9;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(360, 24, 12), skyMat);
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);
  this.sky = sky;

  // Soft low-poly clouds drifting far above the island.
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xfff4e2, transparent: true, opacity: 0.62, fog: false, depthWrite: false });
  this.clouds = [];
  const crng = mulberry32(7719);
  for (let i = 0; i < 11; i++) {
    const parts = [];
    const n = 3 + Math.floor(crng() * 3);
    for (let k = 0; k < n; k++) {
      parts.push(cg(new THREE.IcosahedronGeometry(4 + crng() * 4, 1), 0xffffff,
        M((k - n / 2) * 5.5 + crng() * 2, crng() * 2, crng() * 4 - 2, 0, crng() * 3, 0, 1.7, 0.52, 1.1)));
    }
    const mesh = new THREE.Mesh(mergeParts(parts), cloudMat);
    const a = crng() * Math.PI * 2, r = 60 + crng() * 190;
    mesh.position.set(Math.cos(a) * r, 46 + crng() * 26, Math.sin(a) * r);
    mesh.rotation.y = crng() * Math.PI;
    mesh.userData = { speed: 0.5 + crng() * 0.8 };
    this.root.add(mesh);
    this.clouds.push(mesh);
  }

  // Fireflies over the marsh, forest and lake (animated in update()).
  const ffCount = this.lowPower ? 30 : 64;
  const ffPos = new Float32Array(ffCount * 3);
  this.fireflies = [];
  const frng = mulberry32(5521);
  for (let i = 0; i < ffCount; i++) {
    let bx, bz, tries = 0;
    do {
      const pick = frng();
      if (pick < 0.45) { bx = -34 + frng() * 40; bz = -52 + frng() * 34; }       // marsh
      else if (pick < 0.78) { bx = -64 + frng() * 38; bz = 14 + frng() * 40; }   // forest
      else { bx = LAKE.x - 13 + frng() * 26; bz = LAKE.z - 13 + frng() * 26; }   // lake
    } while (heightAt(bx, bz) < 0.5 && tries++ < 20);
    const by = Math.max(0.9, heightAt(bx, bz)) + 0.7 + frng() * 2.2;
    this.fireflies.push({ bx, by, bz, ph: frng() * Math.PI * 2, sp: 0.4 + frng() * 0.7 });
    ffPos[i * 3] = bx; ffPos[i * 3 + 1] = by; ffPos[i * 3 + 2] = bz;
  }
  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  const ffMat = new THREE.PointsMaterial({ color: 0xdcff9a, size: 0.42, sizeAttenuation: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const ffPoints = new THREE.Points(ffGeo, ffMat);
  ffPoints.frustumCulled = false;
  this.root.add(ffPoints);
  this.fireflyPoints = ffPoints;
  this.fireflyMat = ffMat;

  // A few circling seabirds for a little life in the sky.
  this.birds = [];
  const birdGeo = mergeParts([
    cg(new THREE.BoxGeometry(0.16, 0.04, 0.95), 0xf4f1e6, M(0.44, 0, 0, 0, 0.42, 0.12)),
    cg(new THREE.BoxGeometry(0.16, 0.04, 0.95), 0xf4f1e6, M(-0.44, 0, 0, 0, -0.42, -0.12)),
    cg(new THREE.BoxGeometry(0.2, 0.1, 0.42), 0xd9d4c5, M(0, 0, 0)),
  ]);
  const birdMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
  const brng = mulberry32(9091);
  for (let i = 0; i < 6; i++) {
    const mesh = new THREE.Mesh(birdGeo, birdMat);
    mesh.scale.setScalar(1.1 + brng() * 0.5);
    const b = { mesh, cx: -30 + brng() * 80, cz: -30 + brng() * 90, r: 14 + brng() * 26, y: 26 + brng() * 14, sp: 0.1 + brng() * 0.08, ph: brng() * Math.PI * 2 };
    mesh.position.set(b.cx + b.r, b.y, b.cz);
    this.root.add(mesh);
    this.birds.push(b);
  }
};

World.prototype.update = function (dt, px = 0, pz = 0) {
  const t = (this.clock += dt);
  if (this.waterMat) this.waterMat.uniforms.uTime.value = t;

  // sun & sky follow the player so shadows stay crisp across the whole island
  if (this.sun) {
    this.sun.position.set(px - 26, 48, pz + 21);
    this.sun.target.position.set(px, 0, pz);
    this.sun.target.updateMatrixWorld();
  }
  if (this.sky) this.sky.position.set(px, 0, pz);

  // temple barrier: fade out once all three towers are online
  if (this.barrierUniforms) {
    this.barrierUniforms.uTime.value = t;
    if (!this.barrierActive && this.barrierFade < 1) {
      this.barrierFade = Math.min(1, this.barrierFade + dt / 1.9);
      const k = 1 - smooth(this.barrierFade);
      this.barrierUniforms.uOpacity.value = k;
      if (this.barrierGroup) {
        this.barrierGroup.scale.set(1, 0.55 + 0.45 * k, 1);
        if (this.barrierFade >= 1) this.barrierGroup.visible = false;
      }
    } else if (this.barrierActive) {
      this.barrierUniforms.uOpacity.value = 1;
    }
  }

  if (this.windmill) this.windmill.blades.rotation.z = 0.35 + t * 0.52;
  if (this.flag) {
    this.flag.rotation.y = Math.sin(t * 1.7) * 0.16;
    this.flag.rotation.z = Math.sin(t * 2.3) * 0.03;
  }

  // Point lights are expensive in forward rendering, so only lights near the
  // player are kept in the scene. Far/inactive emitters still animate their emissive meshes.
  // campfires
  for (let i = 0; i < this.campfires.length; i++) {
    const cf = this.campfires[i];
    const cfLit = !!cf.active && (cf.x - px) * (cf.x - px) + (cf.z - pz) * (cf.z - pz) < 24 * 24;
    if (cf.light.visible !== cfLit) cf.light.visible = cfLit;
    if (!cf.active) continue;
    const ph = i * 1.9;
    const fl = 0.86 + 0.16 * Math.sin(t * 9.2 + ph) + 0.07 * Math.sin(t * 15.7 + ph * 2);
    cf.flames.scale.set(0.94 + 0.1 * Math.sin(t * 7 + ph), fl, 0.94 + 0.1 * Math.cos(t * 8 + ph));
    cf.flames.rotation.y = t * 0.55 + ph;
    if (cfLit) cf.light.intensity = 20 + 5 * Math.sin(t * 10 + ph);
  }

  // towers
  for (let i = 0; i < this.towers.length; i++) {
    const tw = this.towers[i];
    const ph = i * 2.1;
    const twLit = !!tw.active && (tw.x - px) * (tw.x - px) + (tw.z - pz) * (tw.z - pz) < 32 * 32;
    if (tw.light.visible !== twLit) tw.light.visible = twLit;
    tw.beacon.scale.setScalar(0.9 + 0.16 * Math.sin(t * 2.6 + ph));
    if (tw.active) {
      tw.beam.rotation.y = t * 0.55;
      tw.beamMat.opacity = 0.2 + 0.08 * Math.sin(t * 3.1 + ph);
      const k = 1 + 0.07 * Math.sin(t * 2.8 + ph);
      tw.ring.scale.setScalar(k);
      tw.ringMat.opacity = 0.45 + 0.18 * Math.sin(t * 2.8 + ph);
      if (twLit) tw.light.intensity = 11 + 4 * Math.sin(t * 3 + ph);
    }
  }

  // notes (bobbing golden markers)
  for (let i = 0; i < this.notes.length; i++) {
    const n = this.notes[i];
    if (n.collected) continue;
    n.diamond.position.y = n.baseY + Math.sin(t * 2.1 + i * 1.3) * 0.13;
    n.diamond.rotation.y = t * 1.5 + i;
    n.halo.scale.setScalar(1 + 0.14 * Math.sin(t * 2.6 + i));
    n.halo.material.opacity = 0.42 + 0.2 * Math.sin(t * 2.6 + i);
  }

  // fishing rings ripple outward
  for (let i = 0; i < this.fishing.length; i++) {
    const f = this.fishing[i];
    for (let k = 0; k < f.rings.length; k++) {
      const ring = f.rings[k];
      const frac = (t * 0.42 + k / f.rings.length + i * 0.2) % 1;
      ring.scale.setScalar(0.75 + frac * 1.5);
      ring.material.opacity = 0.5 * (1 - frac);
    }
  }

  // temple dressing
  if (this.braziers) {
    const templeLit = (px - TEMPLE.x) * (px - TEMPLE.x) + (pz - TEMPLE.z) * (pz - TEMPLE.z) < 34 * 34;
    for (const b of this.braziers) {
      if (b.light.visible !== templeLit) b.light.visible = templeLit;
      b.flame.scale.set(0.9 + 0.1 * Math.sin(t * 8 + b.phase), 0.9 + 0.2 * Math.sin(t * 10 + b.phase * 2), 0.9 + 0.1 * Math.cos(t * 7 + b.phase));
      if (templeLit) b.light.intensity = 13 + 4 * Math.sin(t * 9 + b.phase);
    }
  }
  if (this.echoCrystal) {
    if (this.echoBaseY === undefined) this.echoBaseY = this.echoCrystal.position.y;
    this.echoCrystal.rotation.y = t * 0.65;
    this.echoCrystal.position.y = this.echoBaseY + Math.sin(t * 1.35) * 0.16;
  }
  if (this.runeMat) this.runeMat.opacity = 0.4 + 0.16 * Math.sin(t * 1.6);
  if (this.runeMat2) this.runeMat2.opacity = 0.32 + 0.12 * Math.sin(t * 2.1 + 1);

  // hit-shake on destructible props
  for (const p of this.props) {
    if (p.shake > 0) {
      if (p.alive) {
        p.shake = Math.max(0, p.shake - dt * 4.5);
        const s = p.shake;
        p.group.position.x = p.x + Math.sin(t * 72 + p.x) * 0.055 * s;
        p.group.position.z = p.z + Math.cos(t * 64 + p.z) * 0.045 * s;
        p.group.rotation.z = Math.sin(t * 58) * 0.05 * s;
      } else {
        p.shake = 0;
      }
    } else if (p.group.rotation.z !== 0 || p.group.position.x !== p.x) {
      p.group.position.x = p.x;
      p.group.position.z = p.z;
      p.group.rotation.z = 0;
    }
  }

  // Barnaba idles with a gentle sway
  if (this.barnaba) {
    this.barnaba.group.position.y = this.barnaba.y + Math.abs(Math.sin(t * 0.9)) * 0.02;
    this.barnaba.group.rotation.y = this.barnaba.baseRot + Math.sin(t * 0.45) * 0.16;
  }

  // clouds & birds
  for (const c of this.clouds) {
    c.position.x += c.userData.speed * dt;
    if (c.position.x > 280) c.position.x = -280;
  }
  for (const b of this.birds) {
    const a = t * b.sp + b.ph;
    b.mesh.position.set(b.cx + Math.cos(a) * b.r, b.y + Math.sin(t * 0.6 + b.ph) * 1.5, b.cz + Math.sin(a) * b.r);
    b.mesh.rotation.y = -a;
    b.mesh.rotation.z = Math.sin(t * 5 + b.ph) * 0.16;
  }

  // fireflies
  if (this.fireflyPoints) {
    const attr = this.fireflyPoints.geometry.attributes.position;
    for (let i = 0; i < this.fireflies.length; i++) {
      const f = this.fireflies[i];
      const s = t * f.sp + f.ph;
      attr.array[i * 3] = f.bx + Math.sin(s * 0.9) * 1.7;
      attr.array[i * 3 + 1] = f.by + Math.sin(s * 1.7) * 0.55;
      attr.array[i * 3 + 2] = f.bz + Math.cos(s * 0.8) * 1.7;
    }
    attr.needsUpdate = true;
    this.fireflyMat.opacity = 0.68 + 0.22 * Math.sin(t * 1.7);
  }
};

// =====================================================================
//  STATIC ARCHITECTURE
// =====================================================================
World.prototype.buildArchitecture = function () {
  this.buildCampArch();
  this.buildCityArch();
  this.buildForestArch();
  this.buildMarshArch();
  this.buildBeachArch();
  this.buildWindmillArch();
  this.buildTempleArch();
  this.buildLakeDressing();
};

World.prototype.addStreetLamp = function (x, z, h = 3.6) {
  const gy = heightAt(x, z);
  this.addMesh(new THREE.CylinderGeometry(0.07, 0.11, h, 6), this.mat(0x3b474c, { metal: 0.3, rough: 0.6 }), x, gy + h / 2, z);
  this.addMesh(new THREE.BoxGeometry(0.62, 0.07, 0.07), this.mat(0x3b474c, { metal: 0.3, rough: 0.6 }), x + 0.25, gy + h - 0.06, z);
  this.addMesh(new THREE.BoxGeometry(0.34, 0.23, 0.34), this.mat(0xffe4a8, { emissive: 0xffb855, ei: 1.1 }), x + 0.5, gy + h - 0.2, z);
  this.addMesh(new THREE.BoxGeometry(0.42, 0.08, 0.42), this.mat(0x2f3b40, { metal: 0.3 }), x + 0.5, gy + h - 0.04, z);
};

World.prototype.buildCampArch = function () {
  const cx = -6.5, cz = 49.6, gy = heightAt(cx, cz);
  // A-frame tent, open toward the fire
  const slope = Math.atan2(2.18, 1.36);
  this.addMesh(new THREE.BoxGeometry(2.78, 0.1, 3.75), this.mat(0xc96b49), cx - 0.68, gy + 1.1, cz, { rot: [0, 0, slope] });
  this.addMesh(new THREE.BoxGeometry(2.78, 0.1, 3.75), this.mat(0xdb875a), cx + 0.68, gy + 1.1, cz, { rot: [0, 0, -slope] });
  this.addMesh(new THREE.BoxGeometry(0.16, 0.12, 3.95), this.mat(0x6c4a33), cx, gy + 2.27, cz);
  this.addMesh(new THREE.CylinderGeometry(0.065, 0.065, 4.0, 6), this.mat(0x6c4a33), cx, gy + 2.3, cz, { rot: [Math.PI / 2, 0, 0] });
  this.addMesh(new THREE.BoxGeometry(2.35, 0.07, 3.45), this.mat(0x7b5740), cx, gy + 0.1, cz);
  // bedrolls inside
  for (const [ox, col] of [[-0.55, 0xd9b17a], [0.52, 0x8faeb2]]) {
    this.addMesh(new THREE.CylinderGeometry(0.25, 0.25, 1.65, 7), this.mat(col), cx + ox, gy + 0.28, cz + 0.35, { rot: [Math.PI / 2, 0, 0] });
    this.addMesh(new THREE.BoxGeometry(0.42, 0.16, 0.32), this.mat(0xf2e4c9), cx + ox, gy + 0.42, cz - 0.72);
  }
  // canvas patches
  this.addMesh(new THREE.BoxGeometry(0.72, 0.04, 0.72), this.mat(0xe8b467), cx - 0.83, gy + 1.47, cz + 0.5, { rot: [0, 0, slope] });
  this.addBoxCollider(cx, cz, 1.36, 1.9);
  this.circleExclusions.push({ x: cx, z: cz, r: 4.2 });

  // Banner pole
  const bx = 9.8, bz = 45.1, by = heightAt(bx, bz);
  this.addMesh(new THREE.CylinderGeometry(0.07, 0.1, 5.2, 6), this.mat(0x5d4634), bx, by + 2.6, bz);
  const flag = new THREE.Group();
  flag.position.set(bx + 0.05, by + 4.55, bz);
  const f1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.86, 0.055), this.mat(0x2fb4a5, { rough: 0.8 }));
  f1.position.x = 0.78; f1.castShadow = true; flag.add(f1);
  const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.86, 0.065), this.mat(0xf0a23a, { rough: 0.8 }));
  f2.position.x = 0.2; f2.castShadow = true; flag.add(f2);
  const f3 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.06), this.mat(0xfff0d0, { emissive: 0x5a3c12, ei: 0.2 }));
  f3.position.set(0.86, 0.05, 0.03); f3.rotation.z = Math.PI / 4; flag.add(f3);
  this.root.add(flag);
  this.flag = flag;
  this.addCircleCollider(bx, bz, 0.24);
  this.addStreetLamp(3.2, 51.6, 3.4);
};

World.prototype.buildCityArch = function () {
  // --- plaza ---
  const pg = heightAt(PLAZA.x, PLAZA.z);
  const plazaMat = this.mat(0xb4ab99, { rough: 0.95 });
  const plaza = this.addMesh(new THREE.CircleGeometry(PLAZA.r, 48), plazaMat, PLAZA.x, pg + 0.075, PLAZA.z, { cast: false, rot: [-Math.PI / 2, 0, 0] });
  this.addMesh(new THREE.RingGeometry(5.45, 5.8, 48), this.mat(0x8e8777), PLAZA.x, pg + 0.095, PLAZA.z, { cast: false, rot: [-Math.PI / 2, 0, 0] });
  this.addMesh(new THREE.RingGeometry(2.4, 2.58, 40), this.mat(0x99917f), PLAZA.x, pg + 0.097, PLAZA.z, { cast: false, rot: [-Math.PI / 2, 0, 0] });
  this.circleExclusions.push({ x: PLAZA.x, z: PLAZA.z, r: PLAZA.r + 0.5 });

  // --- fountain ---
  const fx = 47, fz = 21.5, fg = heightAt(fx, fz);
  this.addMesh(new THREE.CylinderGeometry(2.05, 2.22, 0.56, 14), this.mat(0xa9a08d), fx, fg + 0.33, fz);
  this.addMesh(new THREE.CylinderGeometry(1.68, 1.68, 0.1, 16), this.mat(0x2f7b7d, { rough: 0.25, metal: 0.1, emissive: 0x0e3d43, ei: 0.35 }), fx, fg + 0.62, fz);
  this.addMesh(new THREE.CylinderGeometry(0.3, 0.48, 1.15, 8), this.mat(0x9d9482), fx, fg + 1.1, fz);
  this.addMesh(new THREE.CylinderGeometry(1.05, 0.6, 0.3, 12), this.mat(0xb4ab98), fx, fg + 1.76, fz);
  this.addMesh(new THREE.IcosahedronGeometry(0.26, 0), this.mat(0x6e9c99, { rough: 0.4, metal: 0.2 }), fx, fg + 2.15, fz);
  this.addCircleCollider(fx, fz, 2.28);
  this.fountain = { x: fx, z: fz, y: fg + 0.68 };

  // --- Ruin: Dworzec (train station) ---
  const wc = 0x9e9585, gy = heightAt(39.5, 8.75);
  this.addBox(39.5, 8.75, 9.0, 0.12, 5.5, 0x8d8677, { dy: 0.02, cast: false });
  this.addBox(37.6, 6.0, 5.2, 2.05, 0.45, wc, { collider: true });
  this.addBox(42.1, 6.0, 3.8, 1.55, 0.45, 0x948b7c, { collider: true });
  this.addBox(35.0, 8.75, 0.45, 2.1, 5.5, 0x978e7e, { collider: true });
  this.addBox(44.0, 8.75, 0.45, 1.9, 5.5, wc, { collider: true });
  this.addBox(36.5, 11.5, 3.0, 1.95, 0.45, wc, { collider: true });
  this.addBox(42.5, 11.5, 3.0, 1.85, 0.45, 0x958c7c, { collider: true });
  // door frame posts
  this.addBox(38.0, 11.5, 0.32, 2.25, 0.55, 0x7f7769);
  this.addBox(41.0, 11.5, 0.32, 2.25, 0.55, 0x7f7769);
  // windows + fallen roof beams
  this.addBox(37.0, 6.27, 0.95, 0.6, 0.06, 0x1f3a46, { dy: 1.22, cast: false, matOpts: { rough: 0.35, emissive: 0x1d4654, ei: 0.55 } });
  this.addBox(42.4, 6.27, 0.95, 0.6, 0.06, 0x1f3a46, { dy: 1.06, cast: false, matOpts: { rough: 0.35, emissive: 0x1d4654, ei: 0.55 } });
  this.addMesh(new THREE.BoxGeometry(6.4, 0.15, 0.19), this.mat(0x6e5a47), 38.3, gy + 2.38, 7.8, { rot: [0, 0.28, 0.14] });
  this.addMesh(new THREE.BoxGeometry(4.6, 0.14, 0.18), this.mat(0x66523f), 41.4, gy + 2.3, 9.6, { rot: [0, -0.7, -0.11] });
  // roof corner remnants
  this.addBox(35.5, 6.45, 1.6, 0.16, 2.4, 0x777066, { dy: 2.1, rotY: 0.04 });
  this.mapData.buildings.push({ x: 39.5, z: 8.75, w: 9.4, d: 5.9, get name() { return t('content.buildings.station'); } });
  this.rectExclusions.push({ x0: 34.2, x1: 44.8, z0: 5.2, z1: 12.3 });

  // --- Ruin: Apteka ---
  const gc = 0x8c9488, gy2 = heightAt(56.5, 25);
  this.addBox(56.5, 25.0, 7.0, 0.12, 6.0, 0x888173, { dy: 0.02, cast: false });
  this.addBox(56.5, 22.0, 7.0, 1.9, 0.45, gc, { collider: true });
  this.addBox(56.5, 28.0, 7.0, 1.75, 0.45, 0x858d82, { collider: true });
  this.addBox(60.0, 25.0, 0.45, 2.0, 6.0, gc, { collider: true });
  this.addBox(53.0, 23.075, 0.45, 1.9, 2.15, gc, { collider: true });
  this.addBox(53.0, 27.125, 0.45, 1.8, 1.75, 0x858d82, { collider: true });
  this.addBox(53.0, 24.15, 0.34, 2.2, 0.5, 0x70766d);
  this.addBox(53.0, 26.25, 0.34, 2.2, 0.5, 0x70766d);
  this.addBox(56.2, 22.27, 1.0, 0.6, 0.06, 0x1f3a46, { dy: 1.1, cast: false, matOpts: { rough: 0.35, emissive: 0x1d4654, ei: 0.55 } });
  this.addMesh(new THREE.BoxGeometry(5.1, 0.15, 0.19), this.mat(0x6e5a47), 56.4, gy2 + 2.25, 24.6, { rot: [0, -0.35, 0.12] });
  this.addBox(59.1, 22.65, 1.6, 0.16, 2.1, 0x777066, { dy: 1.95 });
  // green pharmacy cross on a post outside
  const sx = 51.7, sz = 25.2, sg = heightAt(sx, sz);
  this.addMesh(new THREE.CylinderGeometry(0.07, 0.09, 3.5, 6), this.mat(0x475257), sx, sg + 1.75, sz);
  const gcross = this.mat(0x3ec38d, { emissive: 0x1fbd7a, ei: 0.9 });
  this.addMesh(new THREE.BoxGeometry(0.3, 1.15, 0.16), gcross, sx, sg + 3.4, sz, { rot: [0, 0.45, 0] });
  this.addMesh(new THREE.BoxGeometry(0.95, 0.3, 0.16), gcross, sx, sg + 3.4, sz, { rot: [0, 0.45, 0] });
  this.addCircleCollider(sx, sz, 0.22);
  this.mapData.buildings.push({ x: 56.5, z: 25, w: 7.4, d: 6.4, get name() { return t('content.buildings.pharmacy'); } });
  this.rectExclusions.push({ x0: 52.1, x1: 60.8, z0: 21.2, z1: 28.8 });

  // --- Café terrace low walls ---
  this.addBox(39.5, 30.6, 3.5, 0.95, 0.45, 0x8e897c, { collider: true });
  this.addBox(37.8, 29.2, 0.45, 0.85, 2.8, 0x8a8578, { collider: true });
  this.addBox(39.5, 30.6, 3.0, 0.2, 0.64, 0x7d6d5a, { dy: 0.8 });
  this.addBox(37.8, 29.2, 0.64, 0.2, 2.3, 0x7d6d5a, { dy: 0.72 });
  // little shrubs in planters (static decoration)
  for (const [px, pz] of [[38.5, 30.6], [40.5, 30.6], [37.8, 28.6]]) {
    this.addMesh(new THREE.IcosahedronGeometry(0.36, 0), this.mat(0x6f9e55), px, heightAt(px, pz) + 1.2, pz);
  }
  this.rectExclusions.push({ x0: 37.0, x1: 41.4, z0: 27.6, z1: 31.0 });

  // --- street lamps ---
  for (const [lx, lz] of [[30.2, 20.6], [38.2, 15.7], [45.0, 20.0], [52.2, 16.1], [56.0, 20.4]]) this.addStreetLamp(lx, lz);
};

World.prototype.buildForestArch = function () {
  // lean-to shelter
  const lx = -46.0, lz = 40.8, gy = heightAt(lx, lz);
  for (const [ox, oz] of [[-1.6, -1.3], [1.6, -1.3], [-1.6, 1.3], [1.6, 1.3]]) {
    this.addMesh(new THREE.CylinderGeometry(0.085, 0.11, oz > 0 ? 2.0 : 2.85, 6), this.mat(0x5f4734), lx + ox, gy + (oz > 0 ? 1.0 : 1.42), lz + oz);
    this.addCircleCollider(lx + ox, lz + oz, 0.16);
  }
  this.addMesh(new THREE.BoxGeometry(3.7, 0.12, 3.1), this.mat(0xc87a52, { rough: 0.86 }), lx, gy + 2.42, lz, { rot: [0.26, 0, 0.03] });
  this.addMesh(new THREE.BoxGeometry(0.55, 0.14, 3.15), this.mat(0xe8c37c, { rough: 0.86 }), lx - 0.9, gy + 2.42, lz, { rot: [0.26, 0, 0.03] });
  this.addMesh(new THREE.CylinderGeometry(0.24, 0.24, 1.75, 7), this.mat(0xd9b17a), lx - 0.25, gy + 0.26, lz + 0.25, { rot: [Math.PI / 2, 0, 0] });
  this.addMesh(new THREE.BoxGeometry(1.9, 0.06, 0.7), this.mat(0x8d6d4c), lx + 0.2, gy + 0.08, lz - 0.6);
  this.circleExclusions.push({ x: lx, z: lz, r: 3.3 });

  // wooden cabin
  const cx = -51.5, cz = 42.9, cgy = heightAt(cx, cz);
  const wood = 0x7d5f45, wood2 = 0x74563d;
  this.addBox(cx, cz, 5.0, 0.12, 4.8, 0x6a4e39, { dy: 0.02, cast: false });
  this.addBox(cx, 40.5, 5.36, 2.15, 0.36, wood, { collider: true });
  this.addBox(-54.0, cz, 0.36, 2.1, 5.16, wood2, { collider: true });
  this.addBox(-49.0, cz, 0.36, 2.05, 5.16, wood2, { collider: true });
  this.addBox(-53.15, 45.3, 1.7, 2.0, 0.36, wood, { collider: true });
  this.addBox(-49.85, 45.3, 1.7, 1.95, 0.36, wood, { collider: true });
  this.addBox(-52.3, 45.3, 0.26, 2.25, 0.44, 0x604733);
  this.addBox(-50.7, 45.3, 0.26, 2.25, 0.44, 0x604733);
  // logs + broken roof beams
  this.addBox(cx, 41.1, 4.9, 0.15, 0.18, 0x5d4533, { dy: 2.28 });
  this.addBox(cx, 43.6, 4.9, 0.15, 0.18, 0x5d4533, { dy: 2.28 });
  this.addMesh(new THREE.BoxGeometry(4.6, 0.14, 0.2), this.mat(0x5d4533), cx + 0.2, cgy + 2.36, 42.4, { rot: [0, 0.15, 0.08] });
  this.addBox(cx - 1.8, 41.1, 1.4, 0.13, 2.4, 0x8a6450, { dy: 2.38, rotY: 0.05 });
  // window on the back wall
  this.addBox(cx + 0.6, 40.7, 0.95, 0.66, 0.06, 0x213c49, { dy: 1.15, cast: false, matOpts: { rough: 0.35, emissive: 0x1d4654, ei: 0.45 } });
  this.mapData.buildings.push({ x: cx, z: cz, w: 5.4, d: 5.2, get name() { return t('content.buildings.forester'); } });
  this.rectExclusions.push({ x0: -56.2, x1: -46.6, z0: 39.1, z1: 47.0 });
  this.circleExclusions.push({ x: -42, z: 38, r: 4.4 });
};

World.prototype.buildMarshArch = function () {
  // stilt hut
  const hx = -22.6, hz = -39.6, gy = heightAt(hx, hz);
  const wood = 0x594435;
  for (const [ox, oz] of [[-1.4, -1.1], [1.4, -1.1], [-1.4, 1.1], [1.4, 1.1]]) {
    this.addMesh(new THREE.CylinderGeometry(0.1, 0.13, 3.0, 6), this.mat(wood), hx + ox, gy + 1.5, hz + oz);
  }
  this.addMesh(new THREE.BoxGeometry(3.3, 0.18, 2.7), this.mat(0x765942), hx, gy + 1.42, hz);
  this.addMesh(new THREE.BoxGeometry(3.05, 0.6, 0.12), this.mat(0x684d39), hx, gy + 1.82, hz - 1.22);
  // little bundle + pot on the platform
  this.addMesh(new THREE.IcosahedronGeometry(0.3, 0), this.mat(0x8d7c5a), hx - 0.9, gy + 1.78, hz - 0.8);
  this.addMesh(new THREE.CylinderGeometry(0.2, 0.16, 0.36, 7), this.mat(0x3f3a36), hx + 0.9, gy + 1.69, hz + 0.6);
  this.addMesh(new THREE.ConeGeometry(2.75, 1.3, 4), this.mat(0x8b6a42), hx, gy + 3.22, hz, { rot: [0, Math.PI / 4, 0] });
  this.addMesh(new THREE.BoxGeometry(0.5, 0.08, 1.9), this.mat(0x8b6c4d), hx + 1.2, gy + 1.05, hz + 1.05, { rot: [0.85, 0.8, 0] });
  this.addCircleCollider(hx, hz, 1.9);
  this.circleExclusions.push({ x: hx, z: hz, r: 3.3 });

  // narrow plank walk near the fire
  for (let i = 0; i < 4; i++) {
    this.addMesh(new THREE.BoxGeometry(0.85, 0.08, 0.5), this.mat(0x8a6d4f), -20.2 + i * 0.05 - i * 0.38, heightAt(-20.2 - i * 0.38, -37.4 + i * 0.25) + 0.1, -37.4 + i * 0.25, { rot: [0, 0.65, 0] });
  }
  // warning stakes + bones along the path
  for (const [sx, sz] of [[2.5, -40.5], [10.5, -37.4], [-1.5, -45.2], [18.0, -44.5]]) {
    if (Math.abs(distToPaths(sx, sz)) < 1.5) continue;
    const sy = heightAt(sx, sz);
    this.addMesh(new THREE.CylinderGeometry(0.06, 0.09, 1.7, 5), this.mat(0x5e4a3b), sx, sy + 0.85, sz, { rot: [(Math.sin(sx * 7) * 0.18), 0, Math.cos(sz * 5) * 0.22] });
    this.addMesh(new THREE.IcosahedronGeometry(0.19, 0), this.mat(0xddd2b6), sx + 0.12, sy + 1.68, sz + 0.02, { rot: [0.2, 0.5, 0.1] });
  }
  this.circleExclusions.push({ x: -18, z: -36, r: 4.2 });
};

World.prototype.buildBeachArch = function () {
  const g = new THREE.Group();
  g.position.set(SHIP.x, heightAt(SHIP.x, SHIP.z), SHIP.z);
  g.rotation.y = SHIP.rot;
  const parts = [];
  const box = (w, h, d, c, x, y, z, rx = 0, ry = 0, rz = 0) => parts.push(cg(new THREE.BoxGeometry(w, h, d), c, M(x, y, z, rx, ry, rz)));
  const cyl = (r1, r2, len, c, x, y, z, rx = 0, ry = 0, rz = 0, seg = 6) => parts.push(cg(new THREE.CylinderGeometry(r1, r2, len, seg), c, M(x, y, z, rx, ry, rz)));
  // hull
  box(3.15, 0.85, 7.2, 0x594437, 0, 0.38, 0);
  box(2.45, 0.12, 5.7, 0x826852, 0, 1.0, 0);
  box(3.3, 0.3, 6.9, 0x4c392e, 0, 0.12, 0);
  box(2.7, 0.55, 1.15, 0x69513f, 0, 1.25, -3.65, -0.08);
  // side planks
  box(0.34, 1.6, 7.05, 0x5f4939, -1.62, 1.02, 0, 0, 0, 0.32);
  box(0.34, 1.6, 7.05, 0x5f4939, 1.62, 1.02, 0, 0, 0, -0.32);
  box(0.3, 0.95, 7.0, 0x7a604c, -1.44, 1.05, 0, 0, 0, 0.32);
  box(0.3, 0.8, 6.7, 0x7a604c, 1.44, 1.05, 0.1, 0, 0, -0.32);
  // bow
  box(0.34, 1.5, 2.5, 0x5c4637, -0.73, 1.0, 4.22, 0, 0.48, 0.3);
  box(0.34, 1.5, 2.5, 0x5c4637, 0.73, 1.0, 4.22, 0, -0.48, -0.3);
  box(1.6, 0.5, 0.16, 0x4d392d, 0, 0.72, 5.45);
  // ribs
  for (const z of [-2.9, -1.5, 0, 1.5, 2.9]) {
    box(0.17, 1.72, 0.18, 0x48352a, -1.6, 1.05, z, 0, 0, 0.32);
    box(0.17, 1.72, 0.18, 0x48352a, 1.6, 1.05, z, 0, 0, -0.32);
  }
  // broken mast + yard
  cyl(0.15, 0.25, 6.4, 0x5b4636, -0.15, 3.95, -0.7, 0.07, 0, 0.2);
  box(3.3, 0.14, 0.16, 0x5b4636, -0.5, 6.0, -0.95, 0.05, 0, 0.24);
  // fallen debris
  box(0.75, 0.55, 0.75, 0x8a6142, 1.1, 1.3, 2.1, 0.2, 0.4, 0.2);
  box(0.6, 0.6, 0.6, 0x7a563b, -1.0, 1.25, -2.5, 0.1, 0.6, 0.1);
  const hull = new THREE.Mesh(mergeParts(parts), vertexMat);
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);
  // tattered sail
  const shape = new THREE.Shape();
  shape.moveTo(-0.25, 0); shape.lineTo(1.95, 0.05); shape.lineTo(2.15, -2.45); shape.lineTo(1.45, -2.2); shape.lineTo(0.85, -2.75); shape.lineTo(0.1, -2.35); shape.lineTo(-0.25, -2.55); shape.closePath();
  const sail = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshStandardMaterial({ color: 0xe3d0ab, roughness: 0.95, side: THREE.DoubleSide }));
  sail.position.set(0.52, 5.92, -0.72);
  sail.rotation.set(0.06, 0.18, 0.14);
  sail.castShadow = true;
  g.add(sail);
  // stern lantern, still glowing faintly
  const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.24), this.basic(0xffc86b, { opacity: 0.95 }));
  lantern.position.set(0, 1.95, -3.75);
  g.add(lantern);
  this.root.add(g);
  this.ship = g;
  for (const z of [-2.2, 0, 2.2]) {
    const wx = SHIP.x + z * Math.sin(SHIP.rot), wz = SHIP.z + z * Math.cos(SHIP.rot);
    this.addCircleCollider(wx, wz, 1.5);
  }
  this.circleExclusions.push({ x: SHIP.x, z: SHIP.z, r: 8.6 });
  this.mapData.ship = { x: SHIP.x, z: SHIP.z, rot: SHIP.rot };

  // driftwood on the sand
  for (const [dx, dz, ry, len] of [[-6, 62.5, 0.5, 3.2], [29.5, 63.0, -0.4, 2.8], [5.0, 72.5, 1.0, 3.4], [-17.5, 70.0, -0.6, 2.6]]) {
    if (heightAt(dx, dz) < 0.4) continue;
    this.addMesh(new THREE.CylinderGeometry(0.17, 0.25, len, 6), this.mat(0x9b8265), dx, heightAt(dx, dz) + 0.22, dz, { rot: [0, ry, Math.PI / 2] });
    this.circleExclusions.push({ x: dx, z: dz, r: 1.8 });
  }
};

World.prototype.buildWindmillArch = function () {
  const x = -9, z = 11, gy = heightAt(x, z);
  this.addMesh(new THREE.CylinderGeometry(1.58, 2.15, 5.8, 10), this.mat(0xcfc0a3), x, gy + 2.9, z);
  this.addMesh(new THREE.CylinderGeometry(1.72, 1.86, 0.72, 10), this.mat(0x8a6f55), x, gy + 4.72, z);
  this.addMesh(new THREE.ConeGeometry(2.18, 2.25, 10), this.mat(0x9c4a3d), x, gy + 6.92, z);
  this.addMesh(new THREE.IcosahedronGeometry(0.22, 0), this.mat(0x534638), x, gy + 8.15, z);
  this.addMesh(new THREE.BoxGeometry(0.85, 1.55, 0.16), this.mat(0x5b4030), x, gy + 0.8, z + 2.06, { rot: [-0.09, 0, 0] });
  // little window
  this.addMesh(new THREE.BoxGeometry(0.55, 0.62, 0.1), this.mat(0x213c49, { rough: 0.35, emissive: 0x1d4654, ei: 0.5 }), x - 0.04, gy + 3.3, z + 1.76, { rot: [-0.16, 0, 0] });
  this.addCircleCollider(x, z, 2.3);
  this.circleExclusions.push({ x, z, r: 5.8 });

  const blades = new THREE.Group();
  blades.position.set(x, gy + 5.42, z + 2.15);
  blades.rotation.z = 0.35;
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI) / 2;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.45, 0.14), this.mat(0x5e4736));
    beam.position.y = 2.2; beam.castShadow = true; arm.add(beam);
    const sail = new THREE.Mesh(new THREE.BoxGeometry(0.84, 2.8, 0.07), this.mat(i % 2 ? 0xead7b7 : 0xf2e2c5, { rough: 0.88 }));
    sail.position.set(0.5, 2.5, 0.07); sail.castShadow = true; arm.add(sail);
    for (const yy of [1.25, 2.5, 3.75]) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 0.1), this.mat(0x6b5340));
      rib.position.set(0.48, yy, 0.02); arm.add(rib);
    }
    blades.add(arm);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.42, 10), this.mat(0x5a4433));
  hub.rotation.x = Math.PI / 2; hub.position.z = 0.15; hub.castShadow = true; blades.add(hub);
  this.root.add(blades);
  this.windmill = { blades };
  this.mapData.windmill = { x, z };
};

World.prototype.buildTempleArch = function () {
  const { x: cx, z: cz, r: R, h: gy } = TEMPLE;
  const t0 = Math.atan2(29.5 - cx, -39 - cz);
  this.gateAngle = t0;
  const dirX = Math.sin(t0), dirZ = Math.cos(t0);
  this.templeGate = { x: cx + dirX * R, z: cz + dirZ * R, dirX, dirZ };
  this.addMesh(new THREE.CylinderGeometry(12.22, 12.55, 0.1, 48), this.mat(0xb3a995), cx, gy + 0.02, cz, { cast: false });
  // rune rings on the arena floor
  const runeMat = new THREE.MeshBasicMaterial({ color: 0x77f3df, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
  const runeMat2 = new THREE.MeshBasicMaterial({ color: 0xffc66e, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
  const rune1 = this.addMesh(new THREE.RingGeometry(5.9, 6.14, 72), runeMat, cx, gy + 0.09, cz, { cast: false, receive: false, rot: [-Math.PI / 2, 0, 0] });
  const rune2 = this.addMesh(new THREE.RingGeometry(2.35, 2.5, 48), runeMat2, cx, gy + 0.095, cz, { cast: false, receive: false, rot: [-Math.PI / 2, 0, 0] });
  // rune spokes
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    this.addMesh(new THREE.BoxGeometry(0.1, 0.02, 1.3), runeMat, cx + Math.sin(a) * 6.55, gy + 0.09, cz + Math.cos(a) * 6.55, { cast: false, receive: false, rot: [0, a, 0] });
  }
  this.runeMat = runeMat; this.runeMat2 = runeMat2; this.rune1 = rune1; this.rune2 = rune2;

  // entrance steps
  for (let i = 0; i < 3; i++) {
    const rr = R + 0.5 + i * 0.82;
    const top = gy + 0.02 - i * 0.16;
    this.addMesh(new THREE.BoxGeometry(5.1 - i * 0.25, 0.28, 0.9), this.mat(i % 2 ? 0xa69d8a : 0xb1a793), cx + dirX * rr, top - 0.14, cz + dirZ * rr, { rot: [0, t0, 0] });
  }

  // columns around the arena, leaving the gate clear
  const heights = [4.3, 2.5, 4.0, 3.2, 4.3, 2.7, 3.9];
  let hi = 0;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.15;
    let diff = Math.atan2(Math.sin(a - t0), Math.cos(a - t0));
    if (Math.abs(diff) < 0.48) continue;
    const h = heights[hi % heights.length]; hi++;
    const px = cx + Math.sin(a) * 10.35, pz = cz + Math.cos(a) * 10.35;
    this.addMesh(new THREE.BoxGeometry(1.55, 0.3, 1.55), this.mat(0x8f8777), px, gy + 0.19, pz, { rot: [0, a, 0] });
    this.addMesh(new THREE.CylinderGeometry(0.52, 0.65, h, 8), this.mat(hi % 2 ? 0xb3a995 : 0xa89e8a), px, gy + 0.08 + h / 2, pz, { rot: [0, a + 0.2, 0] });
    const full = h > 3.6;
    if (full) {
      this.addMesh(new THREE.BoxGeometry(1.45, 0.26, 1.45), this.mat(0x958c7a), px, gy + 0.08 + h + 0.13, pz, { rot: [0, a, 0] });
      this.addMesh(new THREE.BoxGeometry(0.95, 0.16, 0.95), this.mat(0xa69d8a), px, gy + 0.08 + h + 0.33, pz, { rot: [0, a, 0] });
    } else {
      // broken column stump
      this.addMesh(new THREE.IcosahedronGeometry(0.45, 0), this.mat(0xa89e8a), px + Math.cos(a) * 0.2, gy + 0.08 + h + 0.12, pz + Math.sin(a) * 0.2, { rot: [0.4, a, 0.2] });
    }
    this.addCircleCollider(px, pz, 0.82);
  }

  // central dais
  this.addMesh(new THREE.CylinderGeometry(3.05, 3.25, 0.12, 20), this.mat(0x9c9380), cx, gy + 0.12, cz, { cast: false });
  this.addMesh(new THREE.RingGeometry(2.5, 2.64, 36), this.basic(0xffd27f, { opacity: 0.38, additive: true }), cx, gy + 0.187, cz, { cast: false, receive: false, rot: [-Math.PI / 2, 0, 0] });

  // Echo altar behind the boss
  const ax = cx, az = cz - 7.25, ay = heightAt(ax, az);
  this.addMesh(new THREE.CylinderGeometry(1.0, 1.35, 0.8, 8), this.mat(0x7f7767), ax, ay + 0.4, az);
  this.addMesh(new THREE.CylinderGeometry(0.55, 0.8, 0.36, 8), this.mat(0x6d6557), ax, ay + 0.95, az);
  const crystalMat = new THREE.MeshStandardMaterial({ color: 0x6ff5e2, emissive: 0x3ee6d4, emissiveIntensity: 1.2, roughness: 0.25, metalness: 0.15, flatShading: true });
  const echo = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), crystalMat);
  echo.scale.set(0.75, 1.9, 0.75); echo.position.set(ax, ay + 2.05, az); echo.castShadow = true; this.root.add(echo);
  for (const s of [-1, 1]) {
    const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), crystalMat);
    shard.scale.set(0.7, 1.5, 0.7); shard.position.set(ax + s * 0.55, ay + 1.35, az + 0.22); shard.rotation.z = s * 0.3; shard.castShadow = true; this.root.add(shard);
  }
  this.echoCrystal = echo;
  this.addCircleCollider(ax, az, 1.3);

  // braziers flanking the gate
  this.braziers = [];
  const tangent = { x: -dirZ, z: dirX };
  for (const side of [-1, 1]) {
    const bx = cx + dirX * (R + 0.15) + tangent.x * 3.0 * side;
    const bz = cz + dirZ * (R + 0.15) + tangent.z * 3.0 * side;
    const by = heightAt(bx, bz);
    this.addMesh(new THREE.CylinderGeometry(0.35, 0.55, 0.9, 7), this.mat(0x777064), bx, by + 0.45, bz);
    this.addMesh(new THREE.CylinderGeometry(0.62, 0.38, 0.3, 8), this.mat(0x5d574e), bx, by + 1.03, bz);
    const flame = this.addMesh(new THREE.ConeGeometry(0.3, 0.9, 5), this.basic(0x8ff9e9, { opacity: 0.9 }), bx, by + 1.55, bz, { cast: false, dynamic: true });
    const light = new THREE.PointLight(0x6ff5e2, 16, 12, 2);
    light.position.set(bx, by + 1.8, bz); light.visible = false; this.root.add(light);
    this.braziers.push({ flame, light, ox: bx, oz: bz, oy: by, phase: side });
    this.addCircleCollider(bx, bz, 0.55);
  }
  this.circleExclusions.push({ x: cx, z: cz, r: 15.8 });
  this.mapData.temple = { x: cx, z: cz, r: R, gate: this.templeGate };
};

World.prototype.buildLakeDressing = function () {
  // tiny wooden jetty next to the lake fishing spot
  const jx = this.shore.lake.x - 1.45, jz = this.shore.lake.z - 1.9;
  const deckY = 0.9;
  for (let i = 0; i < 4; i++) {
    this.addMesh(new THREE.BoxGeometry(0.78, 0.1, 0.95), this.mat(i % 2 ? 0x9a7a57 : 0x8d6f4f), this.shore.lake.x - 0.3 - i * 0.82, deckY, jz, { rot: [0, 0.02 * i, 0] });
  }
  for (const [ox, oz] of [[0.1, 2.0], [-3.1, 2.0], [0.1, -2.0], [-3.1, -2.0]]) {
    const px = jx - 0.1 + ox, pz = jz + oz * 0.5;
    this.addMesh(new THREE.CylinderGeometry(0.1, 0.13, 2.0, 6), this.mat(0x634b39), px, deckY - 0.55, pz);
  }
  // old rowboat pulled up nearby
  const bx = this.shore.lake.x + 2.2, bz = this.shore.lake.z + 2.8, by = heightAt(bx, bz);
  const boat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.SphereGeometry(0.85, 8, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), this.mat(0x8f5a46, { side: THREE.DoubleSide }));
  hull.scale.set(0.8, 0.55, 1.9); hull.castShadow = true; boat.add(hull);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.06, 5, 12), this.mat(0x6c4638));
  rim.rotation.x = Math.PI / 2; rim.scale.set(0.82, 1.9, 1); rim.position.y = 0.02; boat.add(rim);
  boat.position.set(bx, by + 0.28, bz); boat.rotation.y = 0.8; this.root.add(boat);
  this.circleExclusions.push({ x: bx, z: bz, r: 2.2 });
};

// =====================================================================
//  DESTRUCTIBLE PROPS
// =====================================================================
World.prototype.buildProps = function () {
  const glowMats = new Map();
  PROP_LAYOUT.forEach((cfg, idx) => {
    const def = PROP_DEFS[cfg.kind];
    const gy = heightAt(cfg.x, cfg.z);
    const group = new THREE.Group();
    group.position.set(cfg.x, gy, cfg.z);
    group.rotation.y = cfg.rot || 0;
    const set = getPropGeos(cfg.kind, cfg.variant || 0);
    const body = new THREE.Mesh(set.geo, vertexMat);
    // Small destructible props skip the shadow pass on mobile-class devices.
    body.castShadow = !this.lowPower;
    group.add(body);
    if (set.glowGeo) {
      if (!glowMats.has(set.glowColor)) glowMats.set(set.glowColor, new THREE.MeshBasicMaterial({ color: set.glowColor }));
      const glow = new THREE.Mesh(set.glowGeo, glowMats.get(set.glowColor));
      group.add(glow);
    }
    this.root.add(group);
    const prop = {
      id: `p${idx}`, kind: cfg.kind, def, x: cfg.x, z: cfg.z, y: gy, rot: cfg.rot || 0,
      group, body, hp: def.hp, maxHp: def.hp, alive: true, radius: def.radius,
      special: cfg.special || null, variant: cfg.variant || 0, collider: null, shake: 0,
    };
    if (def.solid) prop.collider = this.addCircleCollider(cfg.x, cfg.z, def.radius);
    this.props.push(prop);
    this.circleExclusions.push({ x: cfg.x, z: cfg.z, r: Math.max(1.15, def.radius + 0.85) });
  });
};

World.prototype.destroyProp = function (prop) {
  if (!prop.alive) return false;
  prop.alive = false;
  prop.group.visible = false;
  if (prop.collider) prop.collider.active = false;
  return true;
};

World.prototype.restoreProp = function (prop) {
  prop.alive = true;
  prop.hp = prop.maxHp;
  prop.group.visible = true;
  if (prop.collider) prop.collider.active = true;
};

// =====================================================================
//  INTERACTABLES
// =====================================================================
World.prototype.buildInteractables = function () {
  this.buildCampfires();
  this.buildTowers();
  this.buildWorkbench();
  this.buildBarnabaNPC();
  this.buildNotes();
  this.buildFishingSpots();
};

World.prototype.buildCampfires = function () {
  for (const def of CAMPFIRES) {
    const gy = heightAt(def.x, def.z);
    const group = new THREE.Group();
    group.position.set(def.x, gy, def.z);
    // Ring of stones + crossed logs baked into one vertex-coloured mesh (one draw call per campfire).
    const parts = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      parts.push(cg(new THREE.DodecahedronGeometry(0.22, 0),
        i % 2 ? 0x898880 : 0x74736d,
        M(Math.cos(a) * 0.82, 0.11, Math.sin(a) * 0.82, 0, a, 0, 1, 0.7, 0.9)));
    }
    for (let i = 0; i < 4; i++) {
      parts.push(cg(new THREE.CylinderGeometry(0.085, 0.105, 1.05, 6),
        0x5a3c2b,
        M(0, 0.17 + i * 0.075, 0, 0, (i * Math.PI) / 4, Math.PI / 2 - 0.18)));
    }
    const base = new THREE.Mesh(mergeParts(parts), vertexMat);
    base.castShadow = true; base.receiveShadow = true;
    group.add(base);
    const flames = new THREE.Group();
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.95, 5), this.basic(0xff8d3a, { opacity: 0.9 }));
    outer.position.y = 0.7; flames.add(outer);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.62, 5), this.basic(0xffe083, { opacity: 0.96 }));
    inner.position.set(0.03, 0.56, 0.05); flames.add(inner);
    const side = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.55, 4), this.basic(0xffab45, { opacity: 0.85 }));
    side.position.set(-0.25, 0.48, 0.08); side.rotation.z = 0.28; flames.add(side);
    group.add(flames);
    const light = new THREE.PointLight(0xff9a4a, 24, 12, 2);
    light.position.set(0, 1.35, 0);
    group.add(light);
    this.root.add(group);
    const cf = {
      id: def.id, get name() { return def.name; }, x: def.x, z: def.z, y: gy,
      group, flames, light, active: false, radius: 2.35,
    };
    this.addCircleCollider(def.x, def.z, 0.82);
    this.campfires.push(cf);
    this.circleExclusions.push({ x: def.x, z: def.z, r: 2.4 });
    this.setCampfireActive(def.id, def.active);
  }
};

World.prototype.buildTowers = function () {
  const consoleOffsets = { city: [-1.95, -0.2], forest: [1.75, 0.75], bog: [1.35, 1.55] };
  for (const def of TOWER_DEFS) {
    const gy = heightAt(def.x, def.z);
    const group = new THREE.Group();
    group.position.set(def.x, gy, def.z);
    const parts = [];
    const gb = (w, h, d, c, x, y, z, rx = 0, ry = 0, rz = 0) => parts.push(cg(new THREE.BoxGeometry(w, h, d), c, M(x, y, z, rx, ry, rz)));
    const gc = (rt, rb, h, seg, c, x, y, z, rx = 0, ry = 0, rz = 0) => parts.push(cg(new THREE.CylinderGeometry(rt, rb, h, seg), c, M(x, y, z, rx, ry, rz)));
    // concrete pad
    gc(3.0, 3.14, 0.14, 20, 0x8c8c83, 0, 0.07, 0);
    gc(2.1, 2.1, 0.035, 20, 0x99998f, 0, 0.15, 0);
    // main legs
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const legAt = (sx, sz, y) => { const k = 1.15 - (y / 7.15) * 0.67; return [sx * k, y, sz * k]; };
    for (const [sx, sz] of corners) parts.push(beamPart(legAt(sx, sz, 0.14), legAt(sx, sz, 7.15), 0.075, 0.06, 0x5d6a71, 4));
    for (const y of [2.45, 4.65, 6.75]) {
      for (let i = 0; i < 4; i++) {
        const [ax, az] = corners[i], [bx, bz] = corners[(i + 1) % 4];
        parts.push(beamPart(legAt(ax, az, y), legAt(bx, bz, y), 0.045, 0.045, 0x718087, 4));
      }
    }
    for (let lvl = 0; lvl < 3; lvl++) {
      const y0 = [0.16, 2.45, 4.65][lvl], y1 = [2.45, 4.65, 6.75][lvl];
      for (let i = 0; i < 4; i++) {
        const [ax, az] = corners[i], [bx, bz] = corners[(i + 1) % 4];
        if ((i + lvl) % 2) parts.push(beamPart(legAt(ax, az, y0), legAt(bx, bz, y1), 0.032, 0.032, 0x7b898f, 4));
        else parts.push(beamPart(legAt(bx, bz, y0), legAt(ax, az, y1), 0.032, 0.032, 0x7b898f, 4));
      }
    }
    // platform + railings
    gb(2.15, 0.15, 2.15, 0x57646b, 0, 7.24, 0);
    for (const [sx, sz] of corners) {
      gb(0.06, 0.68, 0.06, 0x647279, sx * 1.0, 7.66, sz * 1.0);
    }
    for (const s of [-1, 1]) {
      gb(2.05, 0.06, 0.06, 0x647279, 0, 7.98, s * 1.0);
      gb(0.06, 0.06, 2.05, 0x647279, s * 1.0, 7.98, 0);
    }
    // ladder rail
    gb(0.09, 2.7, 0.09, 0x6f7d84, -0.3, 5.6, 1.35, -0.09, 0, 0);
    gb(0.09, 2.7, 0.09, 0x6f7d84, 0.3, 5.6, 1.35, -0.09, 0, 0);
    // antenna mast + dishes
    gc(0.055, 0.085, 3.35, 6, 0x707d84, 0, 8.95, 0);
    gc(0.015, 0.015, 1.9, 4, 0x8d999f, 0.15, 9.85, 0.08, 0, 0, -0.32);
    gc(0.5, 0.16, 0.28, 10, 0xd8d3c5, 0.52, 8.55, 0.42, Math.PI / 2, 0.6, 0);
    gb(0.08, 0.08, 0.48, 0x66737a, 0.34, 8.55, 0.24, 0, 0.6, 0);
    gc(0.34, 0.12, 0.2, 9, 0xc8c8bf, -0.42, 9.1, -0.3, Math.PI / 2, -0.7, 0);
    const lattice = new THREE.Mesh(mergeParts(parts), vertexMat);
    lattice.castShadow = true; lattice.receiveShadow = true;
    group.add(lattice);

    // console facing the approach
    const [ox, oz] = consoleOffsets[def.id];
    const cgGroup = new THREE.Group();
    cgGroup.position.set(ox, 0, oz);
    cgGroup.rotation.y = Math.atan2(ox, oz);
    const cp = [];
    const cb = (w, h, d, c, x, y, z, rx = 0, ry = 0, rz = 0) => cp.push(cg(new THREE.BoxGeometry(w, h, d), c, M(x, y, z, rx, ry, rz)));
    cb(0.76, 0.94, 0.46, 0x45525a, 0, 0.55, 0);
    cb(0.8, 0.1, 0.62, 0x313d44, 0, 0.96, 0.06, 0.25, 0, 0);
    cb(0.7, 0.08, 0.24, 0x2c363c, 0, 1.05, 0.38);
    for (let i = 0; i < 4; i++) cb(0.1, 0.04, 0.08, [0xe8b04f, 0x58c8b8, 0xd96150, 0xe7dbbe][i], -0.23 + i * 0.15, 1.1, 0.39);
    cb(0.62, 0.2, 0.04, 0x1b2429, 0, 0.64, 0.24);
    cb(0.5, 0.07, 0.07, 0x6c797f, 0, 1.56, -0.06);
    cb(0.07, 0.06, 0.3, 0x4d5a60, -0.3, 1.05, -0.1, -0.5, 0, 0);
    cb(0.07, 0.06, 0.3, 0x4d5a60, 0.3, 1.05, -0.1, -0.5, 0, 0);
    // signal mast on console
    cp.push(beamPart([0.28, 1.0, -0.2], [0.36, 2.05, -0.25], 0.025, 0.015, 0x9ba7ac, 4));
    const cbase = new THREE.Mesh(mergeParts(cp), vertexMat);
    cbase.castShadow = true; cgGroup.add(cbase);
    const screenMat = new THREE.MeshStandardMaterial({ color: 0x1d1c19, emissive: 0xffb347, emissiveIntensity: 0.45, roughness: 0.3 });
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.32, 0.035), screenMat);
    screen.position.set(0, 1.32, 0.0);
    screen.rotation.x = 0.8;
    cgGroup.add(screen);
    const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.06), new THREE.MeshStandardMaterial({ color: 0x1c252a, roughness: 0.5, metalness: 0.2 }));
    screenFrame.position.set(0, 1.31, -0.04); screenFrame.rotation.x = 0.8; cgGroup.add(screenFrame);
    group.add(cgGroup);

    // beacon, beam, ring, point light
    const beaconMat = new THREE.MeshStandardMaterial({ color: 0x5a3a2c, emissive: 0xff5a3c, emissiveIntensity: 0.55, roughness: 0.3 });
    const beacon = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 1), beaconMat);
    beacon.position.set(0, 10.72, 0); group.add(beacon);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x86fff0, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, 26, 8, 1, true), beamMat);
    beam.position.set(0, 23.7, 0); beam.visible = false; beam.renderOrder = 3; group.add(beam);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x8bfff0, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.7, 2.08, 40), ringMat);
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.19; ring.visible = false; group.add(ring);
    const light = new THREE.PointLight(0x66f5e8, 0, 14, 2);
    light.position.set(0, 6.8, 0); light.visible = false; group.add(light);
    this.root.add(group);
    this.addCircleCollider(def.x, def.z, 1.38);
    this.circleExclusions.push({ x: def.x, z: def.z, r: 5.7 });
    const tower = {
      id: def.id, get name() { return def.name; }, get region() { return def.region; },
      x: def.x, z: def.z, y: gy, group, beam, beamMat, ring, ringMat, beacon, beaconMat,
      screenMat, light, active: false, radius: 3.45,
    };
    this.towers.push(tower);
    this.setTowerActive(def.id, false);
  }
};

World.prototype.buildWorkbench = function () {
  const x = 4.6, z = 46.9, gy = heightAt(x, z);
  const parts = [];
  const wb = (w, h, d, c, px, py, pz, rx = 0, ry = 0, rz = 0) => parts.push(cg(new THREE.BoxGeometry(w, h, d), c, M(px, py, pz, rx, ry, rz)));
  wb(1.95, 0.13, 0.86, 0xa37248, 0, 0.98, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) wb(0.11, 0.94, 0.11, 0x7a5639, sx * 0.84, 0.47, sz * 0.32);
  wb(1.72, 0.08, 0.68, 0x8d6340, 0, 0.33, 0);
  wb(0.5, 0.35, 0.42, 0xb07a45, -0.55, 0.55, 0.02);
  wb(0.4, 0.2, 0.34, 0x4f7080, 0.08, 0.47, 0.05);
  wb(1.95, 0.95, 0.08, 0x6d5138, 0, 1.52, -0.4);
  wb(2.03, 0.09, 0.12, 0x86623f, 0, 2.02, -0.4);
  // tool silhouettes on the board
  wb(0.065, 0.62, 0.06, 0xc6975a, -0.58, 1.52, -0.34, 0, 0, 0.1);
  wb(0.34, 0.14, 0.08, 0xaeb9bd, -0.62, 1.83, -0.34, 0, 0, 0.1);
  wb(0.07, 0.58, 0.06, 0xaeb9bd, -0.1, 1.5, -0.34);
  wb(0.22, 0.1, 0.07, 0xaeb9bd, -0.1, 1.8, -0.34);
  wb(0.08, 0.2, 0.07, 0xaeb9bd, -0.2, 1.72, -0.34);
  wb(0.08, 0.2, 0.07, 0xaeb9bd, 0.0, 1.72, -0.34);
  wb(0.56, 0.25, 0.04, 0xc8d0d1, 0.48, 1.56, -0.35, 0, 0, -0.1);
  wb(0.24, 0.2, 0.08, 0xb17a45, 0.78, 1.52, -0.35, 0, 0, -0.1);
  wb(0.44, 0.24, 0.05, 0x4a3a2e, 0.5, 1.2, -0.34);
  // vice on the tabletop
  wb(0.32, 0.24, 0.3, 0x59676e, 0.62, 1.16, 0.12);
  wb(0.4, 0.13, 0.16, 0x7a8990, 0.62, 1.3, 0.18);
  parts.push(beamPart([0.62, 1.18, 0.25], [0.62, 1.18, 0.5], 0.035, 0.035, 0x9ca9ae, 5));
  parts.push(beamPart([0.5, 1.18, 0.46], [0.74, 1.18, 0.46], 0.03, 0.03, 0x9ca9ae, 5));
  // saw + mallet on the table
  wb(0.07, 0.07, 0.72, 0x6f4c33, -0.5, 1.08, 0.08, 0, 0.25, 0);
  wb(0.28, 0.18, 0.22, 0x5c5f61, -0.6, 1.1, 0.22, 0, 0.25, 0);
  const mesh = new THREE.Mesh(mergeParts(parts), vertexMat);
  mesh.castShadow = true; mesh.receiveShadow = true;
  const group = new THREE.Group();
  group.position.set(x, gy, z); group.rotation.y = -0.32; group.add(mesh);
  // little warm lantern for readability
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.22), new THREE.MeshBasicMaterial({ color: 0xffd58a }));
  lamp.position.set(-0.82, 1.55, -0.1); group.add(lamp);
  this.root.add(group);
  this.workbench = { x, z, y: gy, group, radius: 2.4 };
  this.addCircleCollider(x, z, 0.95);
  this.circleExclusions.push({ x, z, r: 2.4 });
};

World.prototype.buildBarnabaNPC = function () {
  const x = 5.7, z = 43.6, gy = heightAt(x, z);
  const group = buildBarnabaModel();
  group.position.set(x, gy, z);
  group.rotation.y = -1.05;
  group.scale.setScalar(1.15);
  this.root.add(group);
  this.barnaba = { x, z, y: gy, group, radius: 2.5, baseRot: -1.05 };
  this.addCircleCollider(x, z, 0.56);
  this.circleExclusions.push({ x, z, r: 2.0 });
};

World.prototype.buildNotes = function () {
  const baseParts = [
    cg(new THREE.CylinderGeometry(0.055, 0.085, 1.08, 6), 0x6c533c, M(0, 0.54, 0)),
    cg(new THREE.CylinderGeometry(0.2, 0.26, 0.12, 7), 0x77746b, M(0, 0.06, 0)),
    cg(new THREE.BoxGeometry(0.54, 0.05, 0.42), 0x8a3f33, M(0, 1.1, 0, 0.12, 0, 0)),
    cg(new THREE.BoxGeometry(0.23, 0.05, 0.36), 0xf3e7ce, M(-0.125, 1.145, 0, 0.12, 0, 0.16)),
    cg(new THREE.BoxGeometry(0.23, 0.05, 0.36), 0xf3e7ce, M(0.125, 1.145, 0, 0.12, 0, -0.16)),
    cg(new THREE.BoxGeometry(0.04, 0.055, 0.4), 0xe0b24d, M(0, 1.15, 0, 0.12, 0, 0)),
  ];
  const baseGeo = mergeParts(baseParts);
  for (const def of NOTES) {
    const gy = heightAt(def.x, def.z);
    const group = new THREE.Group();
    group.position.set(def.x, gy, def.z);
    const base = new THREE.Mesh(baseGeo, vertexMat);
    base.castShadow = true; group.add(base);
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), this.basic(0xffd15c));
    diamond.position.y = 2.15; diamond.scale.y = 1.35; group.add(diamond);
    const halo = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.3, 18), new THREE.MeshBasicMaterial({ color: 0xffd15c, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, fog: false }));
    halo.rotation.x = -Math.PI / 2; halo.position.y = 2.15; group.add(halo);
    this.root.add(group);
    this.notes.push({
      id: def.id, x: def.x, z: def.z,
      get title() { return def.title; }, get place() { return def.place; }, get text() { return def.text; },
      y: gy, group, diamond, halo, collected: false, radius: 2.15, baseY: 2.15,
    });
    this.circleExclusions.push({ x: def.x, z: def.z, r: 1.6 });
  }
};

World.prototype.buildFishingSpots = function () {
  const defs = [
    { id: 'lake', spot: this.shore.lake },
    { id: 'beach', spot: this.shore.beach },
  ];
  for (const d of defs) {
    const { x, z } = d.spot;
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const rings = [];
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xd9fff8, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, fog: false });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.44, 0.56, 28), mat);
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.07 + i * 0.005; group.add(ring);
      rings.push(ring);
    }
    this.root.add(group);
    const spot = { id: d.id, get name() { return t(`content.fishing.${d.id}`); }, x, z, y: 0.2, group, rings, cooldown: 0, radius: 2.9 };
    this.fishing.push(spot);
    this.mapData.fishing.push({ id: d.id, get name() { return t(`content.fishing.${d.id}`); }, x, z });
    this.circleExclusions.push({ x, z, r: 2.2 });
  }
};

World.prototype.buildBarrier = function () {
  const { x: cx, z: cz, r: R, h: gy } = TEMPLE;
  const gp = this.templeGate;
  const uniforms = {
    uTime: { value: 0 }, uOpacity: { value: 1 },
    uDome: { value: new THREE.Color(0xffb04a) }, uPortal: { value: new THREE.Color(0xff7f3a) },
  };
  const domeMat = new THREE.ShaderMaterial({
    uniforms: { uTime: uniforms.uTime, uOpacity: uniforms.uOpacity, uColor: uniforms.uDome },
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 vUv; varying vec3 vPos; void main(){ vUv = uv; vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime; uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv; varying vec3 vPos;
      void main(){
        float a1 = fract(vUv.x*34.0 + vUv.y*5.0 - uTime*0.04);
        float a2 = fract(vUv.x*34.0 - vUv.y*5.0 + uTime*0.04);
        float line = smoothstep(0.9, 0.985, a1) + smoothstep(0.9, 0.985, a2);
        float scan = smoothstep(0.55, 0.6, abs(fract(vUv.y*2.0 - uTime*0.12) - 0.5));
        float edge = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float pulse = 0.75 + 0.25*sin(uTime*1.8 + vUv.x*20.0);
        float alpha = (0.035 + line*0.24 + scan*0.06) * edge * pulse * uOpacity;
        vec3 col = mix(uColor, vec3(1.0, 0.88, 0.55), line*0.5);
        gl_FragColor = vec4(col, alpha);
      }`,
  });
  const dome = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.12, R - 0.12, 7.4, 72, 1, true), domeMat);
  dome.position.set(cx, gy + 3.55, cz); dome.renderOrder = 4;

  const gw = Math.max(0.3, heightAt(gp.x, gp.z));
  this.gateY = gw;
  const portalMat = new THREE.ShaderMaterial({
    uniforms: { uTime: uniforms.uTime, uOpacity: uniforms.uOpacity, uColor: uniforms.uPortal },
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime; uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv;
      void main(){
        vec2 p = vUv - 0.5;
        float d = length(p*vec2(1.0, 1.25));
        float rings = smoothstep(0.55, 0.92, sin((d*16.0 - uTime*1.6)*3.14159)*0.5+0.5);
        float swirl = sin((p.x*10.0 + p.y*6.0 + uTime*0.7)*2.0 + d*9.0)*0.5+0.5;
        float border = smoothstep(0.5, 0.44, abs(p.x)) * smoothstep(0.5, 0.42, abs(p.y));
        float alpha = (0.18 + rings*0.34 + swirl*0.12) * border * uOpacity;
        vec3 col = mix(uColor, vec3(1.0, 0.95, 0.78), rings*0.55);
        gl_FragColor = vec4(col, alpha);
      }`,
  });
  const portal = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 3.8), portalMat);
  portal.position.set(gp.x - gp.dirX * 0.12, gw + 2.0, gp.z - gp.dirZ * 0.12);
  portal.rotation.y = this.gateAngle;
  portal.renderOrder = 5;

  // gate pylons
  const px = { x: -gp.dirZ, z: gp.dirX };
  const pylonParts = [];
  for (const side of [-1, 1]) {
    const bx = gp.x + px.x * 2.55 * side, bz = gp.z + px.z * 2.55 * side, by = heightAt(bx, bz);
    this.addMesh(new THREE.BoxGeometry(0.9, 3.6, 0.9), this.mat(0x958c7a), bx, by + 1.8, bz, { rot: [0, this.gateAngle, 0] });
    this.addMesh(new THREE.BoxGeometry(1.2, 0.3, 1.2), this.mat(0x7e7666), bx, by + 3.7, bz, { rot: [0, this.gateAngle, 0] });
    this.addMesh(new THREE.OctahedronGeometry(0.25, 0), this.basic(0xffd27a), bx, by + 4.15, bz);
    this.addCircleCollider(bx, bz, 0.62);
  }
  const group = new THREE.Group();
  group.add(dome, portal);
  this.root.add(group);
  this.barrierGroup = group;
  this.barrierUniforms = uniforms;
  this.barrierDomeMat = domeMat;
  this.barrierPortalMat = portalMat;
};

// =====================================================================
//  INSTANCED FLORA & ROCKS
// =====================================================================
function coloredCone(r, h, seg, color, x, y, z, rx = 0, ry = 0, rz = 0) {
  return cg(new THREE.ConeGeometry(r, h, seg, 1), color, M(x, y, z, rx, ry, rz));
}
function coloredCyl(rt, rb, h, seg, color, x, y, z, rx = 0, ry = 0, rz = 0) {
  return cg(new THREE.CylinderGeometry(rt, rb, h, seg, 1), color, M(x, y, z, rx, ry, rz));
}
function coloredIco(r, detail, color, x, y, z, sx = 1, sy = sx, sz = sx) {
  return cg(new THREE.IcosahedronGeometry(r, detail), color, M(x, y, z, 0, 0, 0, sx, sy, sz));
}

const FLORA = {};
FLORA.pine = mergeParts([
  coloredCyl(0.18, 0.3, 2.0, 6, 0x6b4a34, 0, 1.0, 0),
  coloredCone(1.38, 2.15, 7, 0x3b6a47, 0, 2.35, 0, 0, 0.3, 0),
  coloredCone(1.06, 1.9, 7, 0x487950, 0, 3.28, 0, 0, 0.9, 0),
  coloredCone(0.74, 1.55, 7, 0x568b56, 0, 4.12, 0, 0, 0.2, 0),
  coloredCone(0.4, 0.95, 7, 0x63965b, 0, 4.72, 0),
]);
FLORA.leafy = mergeParts([
  coloredCyl(0.21, 0.34, 2.15, 6, 0x6b4c35, 0, 1.07, 0),
  coloredIco(1.28, 1, 0x5d9048, 0, 3.15, 0, 1, 0.92, 1),
  coloredIco(0.95, 1, 0x4d7f45, 0.74, 2.68, 0.26, 1, 0.9, 1),
  coloredIco(0.9, 1, 0x78a456, -0.7, 2.88, -0.16, 1, 0.9, 1),
  coloredIco(0.82, 1, 0x6c9c51, 0.08, 3.98, 0.04, 1, 0.85, 1),
]);
{
  const parts = [coloredCyl(0.15, 0.26, 4.15, 6, 0x856447, 0.15, 2.02, 0, 0, 0, -0.11), coloredIco(0.3, 0, 0x6f533a, 0.38, 4.02, 0, 1, 0.9, 1)];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.2;
    const m = new THREE.Matrix4().makeTranslation(0.38, 4.04, 0)
      .multiply(new THREE.Matrix4().makeRotationY(a))
      .multiply(new THREE.Matrix4().makeRotationX(0.38 + (i % 2) * 0.2))
      .multiply(new THREE.Matrix4().makeTranslation(0, 0, 1.22));
    parts.push(cg(new THREE.BoxGeometry(0.56, 0.075, 2.5), i % 2 ? 0x5c9c53 : 0x74b15b, m));
  }
  parts.push(coloredIco(0.12, 0, 0x5b4330, 0.5, 3.82, 0.17));
  parts.push(coloredIco(0.11, 0, 0x6a4d35, 0.2, 3.78, 0.25));
  FLORA.palm = mergeParts(parts);
}
FLORA.dead = mergeParts([
  coloredCyl(0.16, 0.3, 2.75, 5, 0x5d5548, 0, 1.37, 0),
  beamPart([0, 2.0, 0], [-1.05, 3.35, 0.22], 0.075, 0.035, 0x675d4f, 5),
  beamPart([0, 2.35, 0], [0.95, 3.65, -0.16], 0.065, 0.03, 0x6d6253, 5),
  beamPart([-0.55, 2.65, 0.1], [-0.85, 3.1, -0.3], 0.045, 0.02, 0x675d4f, 4),
  beamPart([0.5, 2.9, -0.08], [0.75, 3.25, 0.32], 0.04, 0.02, 0x6d6253, 4),
]);
FLORA.rock = mergeParts([
  cg(new THREE.DodecahedronGeometry(1, 0), 0xa3a096, M(0, 0.34, 0, 0.2, 0.4, 0, 1.15, 0.7, 0.95)),
  cg(new THREE.DodecahedronGeometry(0.55, 0), 0x8e8d85, M(0.78, 0.2, 0.42, 0.5, 0.1, 0.3, 1, 0.8, 1)),
  cg(new THREE.DodecahedronGeometry(0.4, 0), 0xb4ad9e, M(-0.72, 0.16, -0.3, 0.1, 0.8, 0.5, 1, 0.75, 1)),
]);
FLORA.grass = mergeParts([
  coloredCone(0.08, 0.64, 3, 0x76a44c, 0, 0.31, 0, 0, 0, 0.06),
  coloredCone(0.07, 0.5, 3, 0x8ab65a, 0.13, 0.24, 0.05, 0.1, 0, -0.28),
  coloredCone(0.07, 0.54, 3, 0x689648, -0.11, 0.26, -0.04, -0.12, 0, 0.3),
  coloredCone(0.06, 0.4, 3, 0x9cc266, 0.02, 0.2, -0.13, 0.32, 0, 0.05),
]);
FLORA.flower = mergeParts([
  coloredCyl(0.018, 0.026, 0.42, 4, 0x5e9149, 0, 0.21, 0),
  coloredCyl(0.018, 0.026, 0.32, 4, 0x6fa052, 0.09, 0.16, 0.04, 0.25, 0, -0.3),
  coloredIco(0.115, 0, 0xffffff, 0, 0.46, 0, 1, 0.65, 1),
  coloredIco(0.118, 0, 0xffffff, 0, 0.16 + 0.3, 0.09, 1, 0.6, 1),
  coloredIco(0.05, 0, 0xffe381, 0, 0.5, 0),
  coloredIco(0.05, 0, 0xffe381, 0.2, 0.35, 0.09),
]);
FLORA.reed = mergeParts([
  coloredCyl(0.028, 0.036, 1.35, 4, 0x6e9a55, 0, 0.68, 0, 0.04, 0, 0.05),
  coloredCyl(0.065, 0.065, 0.25, 5, 0x6a4932, 0.04, 1.3, 0, 0, 0, 0.05),
  coloredCyl(0.022, 0.03, 1.0, 4, 0x7ea85e, 0.16, 0.5, 0.05, 0.1, 0, -0.18),
  coloredCone(0.055, 1.05, 3, 0x63904e, -0.15, 0.52, -0.04, 0.08, 0, 0.28),
  coloredCyl(0.024, 0.032, 1.15, 4, 0x76a259, -0.02, 0.58, 0.16, -0.12, 0, -0.04),
]);
{
  const pad = cg(new THREE.CircleGeometry(0.4, 9, 0.35, Math.PI * 2 - 0.7), 0x5f9e63, M(0, 0.02, 0, -Math.PI / 2, 0, 0));
  const pad2 = cg(new THREE.CircleGeometry(0.25, 8, 1.0, Math.PI * 2 - 0.8), 0x73ad6d, M(0.38, 0.03, 0.2, -Math.PI / 2, 0, 0));
  const petal = cg(new THREE.IcosahedronGeometry(0.095, 0), 0xf6b0c4, M(0.08, 0.1, -0.02, 0, 0, 0, 1, 0.6, 1));
  const heart = cg(new THREE.IcosahedronGeometry(0.045, 0), 0xffdd7a, M(0.08, 0.14, -0.02));
  FLORA.lily = mergeParts([pad, pad2, petal, heart]);
}

World.prototype.isExcluded = function (x, z, pad = 0) {
  for (const c of this.circleExclusions) {
    const rr = c.r + pad;
    const dx = x - c.x, dz = z - c.z;
    if (dx * dx + dz * dz < rr * rr) return true;
  }
  for (const r of this.rectExclusions) {
    if (x > r.x0 - pad && x < r.x1 + pad && z > r.z0 - pad && z < r.z1 + pad) return true;
  }
  return false;
};

World.prototype.addInstances = function (geo, items, { cast = true, receive = true, colorize = true } = {}) {
  if (!items.length) return null;
  const mesh = new THREE.InstancedMesh(geo, vertexMat, items.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  items.forEach((it, i) => {
    dummy.position.set(it.x, it.y, it.z);
    dummy.rotation.set(0, it.ry || 0, 0);
    dummy.scale.set(it.s || 1, it.sy || it.s || 1, it.s || 1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    if (colorize) {
      color.setRGB(it.tint ? it.tint[0] : 1, it.tint ? it.tint[1] : 1, it.tint ? it.tint[2] : 1);
      mesh.setColorAt(i, color);
    }
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  this.root.add(mesh);
  return mesh;
};

World.prototype.buildScatter = function () {
  const rng = mulberry32(20261230);
  const TAU = Math.PI * 2;
  this.circleExclusions.push({ x: LAKE.x, z: LAKE.z, r: LAKE.r + 0.1 });
  const counts = {};

  // --- pines: Sosnowy Las ---
  {
    const items = [];
    let tries = 0;
    while (items.length < 124 && tries++ < 7000) {
      const x = (rng() * 2 - 1) * 86, z = (rng() * 2 - 1) * 86;
      const h = heightAt(x, z);
      if (h < 0.9) continue;
      if (regionAt(x, z).id !== 'forest') continue;
      if (distToPaths(x, z) < 1.75 || this.isExcluded(x, z, 0.9)) continue;
      const s = 0.82 + rng() * 0.56;
      const t = 0.82 + rng() * 0.3;
      items.push({ x, y: h, z, ry: rng() * TAU, s, tint: [t, t + (rng() - 0.5) * 0.08, t * 0.94] });
      this.addCircleCollider(x, z, 0.34 * s);
    }
    counts.pines = items.length;
    this.addInstances(FLORA.pine, items);
  }
  // --- leafy trees: meadows ---
  {
    const items = [];
    let tries = 0;
    while (items.length < 54 && tries++ < 8000) {
      const x = (rng() * 2 - 1) * 80, z = (rng() * 2 - 1) * 80;
      if (x > 23 || z < -24 || z > 57) continue;
      const h = heightAt(x, z);
      if (h < 0.85) continue;
      if (regionAt(x, z).id !== 'meadow') continue;
      if (distToPaths(x, z) < 2.1 || this.isExcluded(x, z, 0.85)) continue;
      if (Math.abs(x) < 4.5 && z > 28) continue;
      const s = 0.78 + rng() * 0.5;
      const t = 0.84 + rng() * 0.28;
      items.push({ x, y: h, z, ry: rng() * TAU, s, tint: [t, t + 0.02, t * 0.92] });
      this.addCircleCollider(x, z, 0.38 * s);
    }
    counts.leafy = items.length;
    this.addInstances(FLORA.leafy, items);
  }
  // --- palms: beach ---
  {
    const items = [];
    let tries = 0;
    while (items.length < 36 && tries++ < 7000) {
      const x = -55 + rng() * 112, z = 57 + rng() * 28;
      const h = heightAt(x, z);
      if (h < 0.36 || h > 2.5) continue;
      if (distToPaths(x, z) < 1.75 || this.isExcluded(x, z, 0.9)) continue;
      const s = 0.82 + rng() * 0.45;
      const t = 0.88 + rng() * 0.22;
      items.push({ x, y: h, z, ry: rng() * TAU, s, tint: [t, t, t * 0.92] });
      this.addCircleCollider(x, z, 0.3 * s);
    }
    counts.palms = items.length;
    this.addInstances(FLORA.palm, items);
  }
  // --- dead trees: marsh ---
  {
    const items = [];
    let tries = 0;
    while (items.length < 38 && tries++ < 7000) {
      const x = (rng() * 2 - 1) * 82, z = (rng() * 2 - 1) * 82;
      if (z > -20) continue;
      const h = heightAt(x, z);
      if (h < 0.85) continue;
      if (regionAt(x, z).id !== 'marsh') continue;
      if (distToPaths(x, z) < 1.8 || this.isExcluded(x, z, 0.8)) continue;
      const s = 0.8 + rng() * 0.55;
      const t = 0.85 + rng() * 0.25;
      items.push({ x, y: h, z, ry: rng() * TAU, s, tint: [t, t * 0.97, t * 0.9] });
      this.addCircleCollider(x, z, 0.3 * s);
    }
    counts.dead = items.length;
    this.addInstances(FLORA.dead, items);
  }
  // --- boulders ---
  {
    const items = [];
    let tries = 0;
    while (items.length < 82 && tries++ < 7000) {
      const x = (rng() * 2 - 1) * 82, z = (rng() * 2 - 1) * 82;
      const h = heightAt(x, z);
      if (h < 0.65) continue;
      const reg = regionAt(x, z).id;
      if (reg === 'city' || reg === 'temple') continue;
      if (distToPaths(x, z) < 1.5 || this.isExcluded(x, z, 0.45)) continue;
      const s = 0.45 + rng() * 0.85;
      const t = 0.82 + rng() * 0.3;
      items.push({ x, y: h, z, ry: rng() * TAU, s, tint: [t, t, t * 0.97] });
      if (s > 0.92) this.addCircleCollider(x, z, 0.62 * s);
    }
    counts.rocks = items.length;
    this.addInstances(FLORA.rock, items);
  }
  // --- grass tufts ---
  {
    const items = [];
    let tries = 0;
    while (items.length < 1150 && tries++ < 16000) {
      const x = (rng() * 2 - 1) * 84, z = (rng() * 2 - 1) * 84;
      const h = heightAt(x, z);
      if (h < 0.56) continue;
      const reg = regionAt(x, z).id;
      if (reg === 'beach' || reg === 'city' || reg === 'temple') continue;
      if (reg === 'marsh' && rng() > 0.42) continue;
      if (distToPaths(x, z) < 1.05 || this.isExcluded(x, z, -0.15)) continue;
      const s = 0.66 + rng() * 0.72;
      const t = 0.8 + rng() * 0.38;
      items.push({ x, y: h, z, ry: rng() * TAU, s, tint: [t, t + 0.03, t * 0.9] });
    }
    counts.grass = items.length;
    this.addInstances(FLORA.grass, items, { cast: false, receive: true });
  }
  // --- wildflowers ---
  {
    const palette = [0xffd86b, 0xff9aa8, 0xd9b3ff, 0xfff6e0, 0xff8d6b, 0xffc75a];
    const items = [];
    let tries = 0;
    while (items.length < 270 && tries++ < 9000) {
      const x = (rng() * 2 - 1) * 80, z = (rng() * 2 - 1) * 80;
      if (x > 24 || z < -27 || z > 58) continue;
      const h = heightAt(x, z);
      if (h < 0.7) continue;
      const reg = regionAt(x, z).id;
      if (reg !== 'meadow' && reg !== 'forest') continue;
      if (distToPaths(x, z) < 1.3 || this.isExcluded(x, z, -0.2)) continue;
      const c = new THREE.Color(palette[Math.floor(rng() * palette.length)]);
      const s = 0.78 + rng() * 0.55;
      items.push({ x, y: h, z, ry: rng() * TAU, s, tint: [c.r * 1.3, c.g * 1.3, c.b * 1.3] });
    }
    counts.flowers = items.length;
    this.addInstances(FLORA.flower, items, { cast: false, receive: false });
  }
  // --- reeds around the lake ---
  {
    const items = [];
    let tries = 0;
    const shore = this.shore.lake;
    while (items.length < 46 && tries++ < 600) {
      const a = rng() * TAU;
      const rr = 8.15 + rng() * 1.15;
      const x = LAKE.x + Math.sin(a) * rr, z = LAKE.z + Math.cos(a) * rr;
      const h = heightAt(x, z);
      if (h > 1.15 || h < -0.45) continue;
      if (distToPaths(x, z) < 1.2) continue;
      if (Math.hypot(x - shore.x, z - shore.z) < 1.7) continue;
      if (x > shore.x - 3.6 && x < shore.x + 0.5 && z > shore.z - 2.8 && z < shore.z - 1.0) continue;
      const s = 0.78 + rng() * 0.55;
      items.push({ x, y: Math.max(h, -0.2), z, ry: rng() * TAU, s, tint: [0.88 + rng() * 0.2, 0.95 + rng() * 0.15, 0.85] });
    }
    counts.reeds = items.length;
    this.addInstances(FLORA.reed, items, { cast: false, receive: false });
  }
  // --- lily pads ---
  {
    const items = [];
    let tries = 0;
    while (items.length < 30 && tries++ < 500) {
      const a = rng() * TAU, rr = 1.4 + rng() * 6.1;
      const x = LAKE.x + Math.sin(a) * rr, z = LAKE.z + Math.cos(a) * rr;
      if (heightAt(x, z) > -0.35) continue;
      const s = 0.65 + rng() * 0.7;
      items.push({ x, y: 0.055 + rng() * 0.015, z, ry: rng() * TAU, s, tint: [0.86 + rng() * 0.25, 0.95 + rng() * 0.1, 0.85] });
    }
    counts.lilies = items.length;
    this.addInstances(FLORA.lily, items, { cast: false, receive: true });
  }
  this.decorCounts = counts;
};
