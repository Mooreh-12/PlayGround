import { clamp, lerp, smoothstep } from '../data.js';

export const WATER_Y = -0.3;
export const DOCK_Y = 0.5;
export const LAKE = { x: 38, z: 20 };
export const WORLD_BOUNDS = { x: 0, z: -18, r: 88 };

export const DOCK_RECTS = [
  { x1: 16.4, x2: 29.72, z1: 18.72, z2: 21.28 },
  { x1: 26.55, x2: 30.02, z1: 17.15, z2: 22.85 },
];

export function isOnDock(x, z) {
  for (const r of DOCK_RECTS) {
    if (x >= r.x1 && x <= r.x2 && z >= r.z1 && z <= r.z2) return true;
  }
  return false;
}

export function lakeDistance(x, z) {
  return Math.hypot((x - LAKE.x) / 1.08, z - LAKE.z);
}

export function heightAt(x, z) {
  // delikatne pagórki
  let h = Math.sin(x * 0.05 + 0.3) * Math.cos(z * 0.045) * 1.15
    + Math.sin(x * 0.12 + 1.3) * 0.4
    + Math.cos(z * 0.13 + 0.2) * 0.35
    + Math.sin((x + z) * 0.027) * 0.7;

  // Ruiny Valdoru — lekko zapadnięty, wyrównany teren
  const dr = Math.hypot(x - 36, z + 39);
  h = lerp(-0.05, h, smoothstep(9, 27, dr));

  // Cytadela Cienia — skalna platforma
  const dc = Math.hypot((x + 8) / 1.05, z + 69);
  h = lerp(0.62 + (1 - clamp(dc / 18, 0, 1)) * 0.25, h, smoothstep(17, 32, dc));

  // Wilcza Polana — równy plac pod wioskę
  const dv = Math.hypot(x, z - 20);
  h = lerp(0.25, h, smoothstep(19, 38, dv));

  // Jezioro Mgieł — niecka
  const dl = lakeDistance(x, z);
  const lakeT = 1 - smoothstep(11, 21, dl);
  h = lerp(h, -2.9, lakeT);

  // Pasmo gór na krańcach świata
  const rr = Math.hypot(x - WORLD_BOUNDS.x, z - WORLD_BOUNDS.z);
  const m = smoothstep(82, 108, rr);
  const ridge = 21 + Math.sin(x * 0.13 + z * 0.07) * 4.5 + Math.cos(z * 0.11 - x * 0.05) * 3.5;
  h += m * ridge;

  return h;
}

export function groundHeight(x, z) {
  return isOnDock(x, z) ? DOCK_Y : heightAt(x, z);
}

export function isWalkable(x, z) {
  const r = Math.hypot(x - WORLD_BOUNDS.x, z - WORLD_BOUNDS.z);
  if (r > 89) return false;
  if (isOnDock(x, z)) return true;
  const h = heightAt(x, z);
  if (h < WATER_Y - 0.02) return false;
  if (h > 12) return false;
  return true;
}

export function terrainNormal(x, z) {
  const e = 0.6;
  const hL = heightAt(x - e, z), hR = heightAt(x + e, z);
  const hD = heightAt(x, z - e), hU = heightAt(x, z + e);
  const nx = hL - hR, nz = hD - hU, ny = 2 * e;
  const l = Math.hypot(nx, ny, nz) || 1;
  return { x: nx / l, y: ny / l, z: nz / l };
}

// ---------------------------------------------------------------------------
// Funkcje kolorowania terenu
// ---------------------------------------------------------------------------

export function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function mixHex(a, b, t) {
  const pa = typeof a === 'string' ? parseInt(a.slice(1), 16) : a;
  const pb = typeof b === 'string' ? parseInt(b.slice(1), 16) : b;
  const ar = (pa >> 16) & 255, ag = (pa >> 8) & 255, ab = pa & 255;
  const br = (pb >> 16) & 255, bg = (pb >> 8) & 255, bb = pb & 255;
  return [Math.round(lerp(ar, br, t)), Math.round(lerp(ag, bg, t)), Math.round(lerp(ab, bb, t))];
}

export function terrainColorAt(x, z, h) {
  const n = hash2(x, z);
  const n2 = hash2(x * 0.37 + 11, z * 0.41 - 7);
  let col = mixHex('#5d8942', '#7ba34e', clamp(n * 0.75 + n2 * 0.35, 0, 1));

  // Szepty Las — ciemniejsza, mszysta zieleń
  const forest = 1 - smoothstep(16, 34, Math.hypot(x + 42, z - 4));
  col = mixWith(col, mixHex('#355d37', '#4d7740', n), forest * 0.86);

  // Wilcza Polana — jaśniejsza łąka
  const village = 1 - smoothstep(20, 34, Math.hypot(x, z - 20));
  col = mixWith(col, mixHex('#719a49', '#8aae54', n2), village * 0.6);

  // Ruiny Valdoru — szaro-fioletowa posoka
  const ruins = 1 - smoothstep(13, 28, Math.hypot(x - 36, z + 39));
  col = mixWith(col, mixHex('#564950', '#6b5a66', n * 0.8 + n2 * 0.2), ruins * 0.92);

  // Cytadela Cienia — zwęglona ziemia z żarzącymi się żyłami
  const cit = 1 - smoothstep(17, 31, Math.hypot((x + 8) / 1.05, z + 69));
  let citCol = mixHex('#2a2432', '#443039', clamp(n * 0.8 + n2 * 0.3, 0, 1));
  if (n > 0.72 && n2 > 0.45) citCol = mixHex('#7c3229', '#b34a2a', n * 0.7);
  col = mixWith(col, citCol, cit * 0.95);

  // strefa przybrzeżna i dno jeziora
  const dl = lakeDistance(x, z);
  const shore = (1 - smoothstep(18.3, 21.5, dl)) * smoothstep(17.4, 18.8, dl);
  col = mixWith(col, mixHex('#a89466', '#c0aa78', n), shore * 0.88);
  const under = 1 - smoothstep(15.0, 18.7, dl);
  col = mixWith(col, mixHex('#3e4a45', '#564f43', n2), under * 0.92);

  // góry — skała i śnieg
  if (h > 4.5) {
    const rock = smoothstep(4.2, 9.5, h);
    col = mixWith(col, mixHex('#665f69', '#8b8389', n), rock * 0.9);
    if (h > 15) col = mixWith(col, [222, 228, 236], smoothstep(15, 22, h) * 0.9);
  }
  return col;
}

function mixWith(a, b, t) {
  return [Math.round(lerp(a[0], b[0], t)), Math.round(lerp(a[1], b[1], t)), Math.round(lerp(a[2], b[2], t))];
}

export function terrainColorCss(x, z) {
  const c = terrainColorAt(x, z, heightAt(x, z));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}
