// Builds visual worlds: scenery placement, collision, terrain rules and minimaps.
import { MAPS, NPCS, MAP_ORDER } from './data-world.js?v=20261228-1';
import { getGround, mulberry32, hashStr } from './ground.js?v=20261228-1';
import { clamp } from './art-common.js?v=20261228-1';

const WORLD_CACHE = new Map();

export function distToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy;
  let t = l2 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
  t = clamp(t, 0, 1);
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}

export function terrainBlocked(map, x, y) {
  const [W, H] = map.size;
  if (x < 34 || y < 34 || x > W - 34 || y > H - 34) return true;
  switch (map.biome) {
    case 'meadow': {
      const coast = 1326 + 34 * Math.sin(x / 170) + 14 * Math.sin(x / 57 + 1.3);
      if (y > coast - 14) return true;
      if (((x - 320) / 195) ** 2 + ((y - 1140) / 115) ** 2 < 1) return true;
      return false;
    }
    case 'forest': {
      if (((x - 1060) / 148) ** 2 + ((y - 790) / 98) ** 2 < 1) return true;
      if (((x - 300) / 130) ** 2 + ((y - 1275) / 82) ** 2 < 1) return true;
      return false;
    }
    case 'ash': {
      const shore = 1336 + 26 * Math.sin(x / 130) + 10 * Math.sin(x / 47 + 1.3);
      if (y > shore - 14) return true;
      if (((x - 1075) / 156) ** 2 + ((y - 765) / 92) ** 2 < 1) return true;
      return false;
    }
    case 'frost': {
      const shore = 1378 + 22 * Math.sin(x / 150) + 8 * Math.sin(x / 53 + 1.3);
      if (y > shore - 14) return true;
      return false;
    }
  }
  return false;
}

function collides(world, x, y, r, pad = 0) {
  for (const c of world.colliders) {
    if (c.type === 'rect') {
      const cx = clamp(x, c.x, c.x + c.w), cy = clamp(y, c.y, c.y + c.h);
      if ((x - cx) ** 2 + (y - cy) ** 2 < (r + pad) ** 2) return true;
    } else if ((x - c.x) ** 2 + (y - c.y) ** 2 < (r + pad + c.r) ** 2) return true;
  }
  return false;
}

export function blockedAt(world, x, y, r = 12, opts = {}) {
  const map = world.map;
  const [W, H] = map.size;
  if (x < 38 + r || y < 38 + r || x > W - 38 - r || y > H - 38 - r) return true;
  if (terrainBlocked(map, x, y)) return true;
  if (opts.mob) {
    const h = map.hub;
    if (Math.hypot(x - h.x, y - h.y) < h.r * 0.9 + r) return true;
  }
  return collides(world, x, y, r);
}

function nearPath(map, x, y, margin) {
  for (const p of map.paths) {
    for (let i = 0; i < p.length - 1; i++) {
      if (distToSegment(x, y, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]) < margin) return true;
    }
  }
  return false;
}

function freeSpot(world, x, y, o) {
  const map = world.map;
  if (x < 70 || y < 70 || x > map.size[0] - 70 || y > map.size[1] - 70) return false;
  if (terrainBlocked(map, x, y)) return false;
  const h = map.hub;
  if (Math.hypot(x - h.x, y - h.y) < (o.hubPad ?? h.r + 12)) return false;
  if (nearPath(map, x, y, o.pathPad ?? 42)) return false;
  for (const z of map.zones) {
    const factor = o.zoneFactor ?? (z.count === 1 ? 1.9 : 0.92);
    if (Math.hypot(x - z.x, y - z.y) < z.r * factor + (o.zonePad ?? 8)) return false;
  }
  for (const n of Object.values(NPCS)) {
    if (n.map === map.id && Math.hypot(x - n.x, y - n.y) < 52) return false;
  }
  if (collides(world, x, y, o.colR || 16, 26)) return false;
  return true;
}

function addProp(world, type, x, y, opt = {}) {
  const p = { type, x, y, seed: opt.seed ?? Math.floor(world.rng() * 9999), scale: opt.scale ?? 1, variant: opt.variant, sortY: opt.sortY ?? (y + (opt.sortOff || 0)) };
  world.props.push(p);
  if (opt.col === 'circle' || (opt.colR && opt.col !== false)) {
    const r = opt.colR ?? 14;
    if (r > 0) world.colliders.push({ type: 'circle', x, y, r });
  } else if (opt.col && opt.col.type === 'rect') {
    world.colliders.push(opt.col);
  }
  return p;
}

function scatter(world, rng, cfg) {
  let placed = 0, tries = 0;
  while (placed < cfg.count && tries < cfg.count * 30) {
    tries++;
    const x = 80 + rng() * (world.map.size[0] - 160), y = 90 + rng() * (world.map.size[1] - 180);
    if (!freeSpot(world, x, y, cfg)) continue;
    const variant = cfg.variants ? cfg.variants[Math.floor(rng() * cfg.variants.length)] : undefined;
    const scale = cfg.scale ? cfg.scale[0] + rng() * (cfg.scale[1] - cfg.scale[0]) : 1;
    addProp(world, cfg.type, x, y, { variant, scale, seed: Math.floor(rng() * 9999), colR: cfg.colR ? cfg.colR * scale : 0 });
    placed++;
  }
}

function buildWorld(mapId) {
  const map = MAPS[mapId];
  const rng = mulberry32(hashStr('world_' + mapId));
  const world = { map, props: [], colliders: [], rng, ground: getGround(mapId), mini: null };
  const variant = map.biome;

  // buildings
  for (const b of map.buildings) {
    world.props.push({ type: b.type, x: b.x, y: b.y, variant: b.variant || variant, seed: 5, scale: 1, sortY: b.y });
    world.colliders.push({ type: 'rect', x: b.col.x, y: b.col.y, w: b.col.w, h: b.col.h });
  }
  // travel obelisk
  world.props.push({ type: 'obelisk', x: map.obelisk.x, y: map.obelisk.y, sortY: map.obelisk.y, col1: map.biome === 'ash' ? '#ffb347' : map.biome === 'frost' ? '#9fe9ff' : '#67f0dd', col2: map.biome === 'meadow' ? '#ffd27a' : map.biome === 'forest' ? '#c7a8ff' : map.biome === 'ash' ? '#ff6a3a' : '#c7b7ff' });
  world.colliders.push({ type: 'circle', x: map.obelisk.x, y: map.obelisk.y, r: 28 });

  // crates & barrels around the merchant stall
  const stall = map.buildings.find(b => b.type === 'merchantStall');
  if (stall) {
    addProp(world, 'crate', stall.x - 76, stall.y + 12, { scale: 0.86, colR: 12 });
    addProp(world, 'barrel', stall.x + 78, stall.y + 10, { scale: 0.84, colR: 11 });
    addProp(world, 'crate', stall.x + 94, stall.y + 24, { scale: 0.7, colR: 10, seed: 77 });
  }

  if (mapId === 'meadow') {
    // hand-placed framing trees and town dressing
    for (const [x, y, sc, vr] of [[505, 885, 1.2, 'gold'], [1010, 742, 1.08, 'green'], [555, 690, 1.12, 'green'], [1005, 900, 1.0, 'gold'], [470, 800, 0.95, 'green']]) addProp(world, 'tree', x, y, { scale: sc, variant: vr, colR: 12 });
    for (const [x, y] of [[628, 786], [738, 690], [852, 702], [972, 842], [860, 926], [650, 918], [480, 666], [1110, 790], [1430, 700], [1560, 1040], [960, 1015], [1260, 1140]]) addProp(world, 'lantern', x, y, { seed: x, colR: 0 });
    addProp(world, 'well', 1000, 858, { colR: 26 });
    addProp(world, 'signpost', 946, 878, { scale: 0.9, colR: 7 });
    scatter(world, rng, { type: 'tree', count: 86, variants: ['green', 'green', 'green', 'gold'], scale: [0.78, 1.3], colR: 11, hubPad: 282, pathPad: 40, zoneFactor: 0.86 });
    scatter(world, rng, { type: 'bush', count: 36, variants: ['meadow'], scale: [0.7, 1.15], colR: 0, pathPad: 34, hubPad: 238, zoneFactor: 0.6 });
    scatter(world, rng, { type: 'rock', count: 20, variants: ['meadow'], scale: [0.55, 1.15], colR: 16, pathPad: 38, hubPad: 268, zoneFactor: 0.8 });
  }

  if (mapId === 'forest') {
    for (const [x, y, sc] of [[1070, 555, 1.5], [255, 470, 1.38], [1910, 600, 1.46], [1830, 1315, 1.42], [160, 1350, 1.3], [1290, 1295, 1.28]]) addProp(world, 'giantTree', x, y, { scale: sc, colR: 26 });
    for (const [x, y, sc, vr] of [[530, 1005, 1.15, 'forestDeep'], [900, 880, 1.05, 'forest'], [985, 1130, 1.1, 'forestDeep'], [820, 860, 0.95, 'forest']]) addProp(world, 'tree', x, y, { scale: sc, variant: vr, colR: 12 });
    for (const [x, y, vr] of [[592, 1068, 'forest'], [700, 905, 'forest'], [812, 908, 'forest'], [910, 1052, 'forest'], [622, 946, 'forest'], [792, 1142, 'forest'], [1000, 978, 'forest'], [1320, 800, 'forest'], [380, 780, 'forest'], [1260, 1160, 'forest']]) addProp(world, 'lantern', x, y, { variant: vr, seed: x, colR: 0 });
    scatter(world, rng, { type: 'tree', count: 78, variants: ['forest', 'forestDeep', 'forest', 'forest'], scale: [0.82, 1.36], colR: 12, hubPad: 276, pathPad: 42, zoneFactor: 0.86 });
    scatter(world, rng, { type: 'giantTree', count: 8, scale: [1.05, 1.4], colR: 24, hubPad: 330, pathPad: 70, zoneFactor: 1.05 });
    scatter(world, rng, { type: 'glowMushroom', count: 30, variants: ['teal', 'teal', 'gold'], scale: [0.7, 1.3], colR: 11, hubPad: 236, pathPad: 34, zoneFactor: 0.84 });
    scatter(world, rng, { type: 'fern', count: 64, variants: ['forest'], scale: [0.7, 1.25], colR: 0, hubPad: 208, pathPad: 28, zoneFactor: 0.35 });
    scatter(world, rng, { type: 'ruinPillar', count: 9, scale: [0.8, 1.25], colR: 13, hubPad: 280, pathPad: 44, zoneFactor: 0.9 });
    scatter(world, rng, { type: 'rock', count: 14, variants: ['forest'], scale: [0.6, 1.1], colR: 16, hubPad: 260, pathPad: 40, zoneFactor: 0.85 });
  }

  if (mapId === 'ash') {
    for (const [x, y, sc] of [[235, 480, 1.2], [1130, 330, 1.15], [1960, 430, 1.25], [1235, 1240, 1.1], [85, 1260, 1.1], [1890, 1320, 1.0]]) addProp(world, 'basaltSpire', x, y, { scale: sc, colR: 18 });
    for (const [x, y] of [[600, 1120], [910, 1000], [1330, 760], [1330, 560], [360, 800], [1500, 1220]]) addProp(world, 'deadTree', x, y, { scale: 1.05, colR: 12 });
    for (const [x, y] of [[584, 1062], [706, 922], [812, 930], [922, 1040], [650, 932], [790, 1152], [980, 1012], [1320, 650], [430, 710], [1260, 1070]]) addProp(world, 'lantern', x, y, { variant: 'ash', seed: x, colR: 0 });
    scatter(world, rng, { type: 'basaltSpire', count: 30, scale: [0.7, 1.45], colR: 17, hubPad: 272, pathPad: 44, zoneFactor: 0.86 });
    scatter(world, rng, { type: 'deadTree', count: 26, scale: [0.8, 1.3], colR: 12, hubPad: 272, pathPad: 40, zoneFactor: 0.84 });
    scatter(world, rng, { type: 'rock', count: 30, variants: ['ash'], scale: [0.6, 1.25], colR: 17, hubPad: 248, pathPad: 34, zoneFactor: 0.65 });
    scatter(world, rng, { type: 'bones', count: 14, scale: [0.8, 1.2], colR: 0, hubPad: 240, pathPad: 30, zoneFactor: 0.3 });
    for (const [x, y] of [[520, 690], [365, 716], [565, 548], [410, 548], [1445, 760], [1555, 560], [1355, 1170]]) addProp(world, 'bones', x, y, { scale: 1.1, colR: 0 });
  }

  if (mapId === 'frost') {
    for (const [x, y, sc] of [[170, 380, 1.25], [1650, 300, 1.2], [1860, 710, 1.28], [520, 1235, 1.1], [1960, 1260, 1.15], [1210, 320, 1.05], [1880, 980, 1.05]]) addProp(world, 'iceCrystal', x, y, { scale: sc, colR: 18 });
    for (const [x, y, sc] of [[570, 1000, 1.15], [905, 900, 1.05], [960, 1130, 1.1], [450, 1080, 1.05], [1830, 480, 1.15], [1290, 740, 1.05]]) addProp(world, 'pine', x, y, { scale: sc, colR: 11 });
    for (const [x, y] of [[586, 1082], [700, 932], [812, 938], [920, 1058], [640, 950], [790, 1168], [985, 1060], [1080, 1005], [1260, 880], [430, 740]]) addProp(world, 'lantern', x, y, { variant: 'frost', seed: x, colR: 0 });
    scatter(world, rng, { type: 'pine', count: 86, scale: [0.78, 1.35], colR: 10, hubPad: 276, pathPad: 40, zoneFactor: 0.86 });
    scatter(world, rng, { type: 'iceCrystal', count: 18, scale: [0.65, 1.3], colR: 16, hubPad: 272, pathPad: 42, zoneFactor: 0.88 });
    scatter(world, rng, { type: 'rock', count: 22, variants: ['frost'], scale: [0.55, 1.15], colR: 16, hubPad: 262, pathPad: 36, zoneFactor: 0.8 });
    scatter(world, rng, { type: 'bush', count: 16, variants: ['frost'], scale: [0.7, 1.1], colR: 0, hubPad: 242, pathPad: 32, zoneFactor: 0.6 });
  }

  // minimap snapshot
  const mini = document.createElement('canvas');
  mini.width = 240; mini.height = 164;
  const mctx = mini.getContext('2d');
  mctx.drawImage(world.ground, 0, 0, 240, 164);
  const dark = mctx.createLinearGradient(0, 0, 0, 164);
  dark.addColorStop(0, 'rgba(5,12,16,.32)'); dark.addColorStop(1, 'rgba(5,12,16,.55)');
  mctx.fillStyle = dark; mctx.fillRect(0, 0, 240, 164);
  world.mini = mini;
  return world;
}

export function getWorld(mapId) {
  if (WORLD_CACHE.has(mapId)) {
    const w = WORLD_CACHE.get(mapId);
    WORLD_CACHE.delete(mapId); WORLD_CACHE.set(mapId, w);
    return w;
  }
  const w = buildWorld(mapId);
  WORLD_CACHE.set(mapId, w);
  if (WORLD_CACHE.size > 2) WORLD_CACHE.delete(WORLD_CACHE.keys().next().value);
  return w;
}

export function randomWalkableNear(world, rng, cx, cy, radius, r = 16, opts = {}) {
  for (let i = 0; i < 60; i++) {
    const a = rng() * Math.PI * 2, d = Math.sqrt(rng()) * radius;
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
    if (!blockedAt(world, x, y, r, opts)) return { x, y };
  }
  // relax: ignore colliders but keep terrain
  for (let i = 0; i < 30; i++) {
    const a = rng() * Math.PI * 2, d = Math.sqrt(rng()) * radius;
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
    if (!terrainBlocked(world.map, x, y) && x > 60 && x < world.map.size[0] - 60 && y > 60 && y < world.map.size[1] - 60) return { x, y };
  }
  return { x: cx, y: cy };
}

export function preloadMaps() {
  // Keeps first interaction snappy: the landing scene is meadow, others load on demand.
  return MAP_ORDER;
}
