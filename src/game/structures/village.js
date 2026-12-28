import * as THREE from 'three';
import { G, mat, part, group as makeGroup, glowSprite } from '../models/shared.js';
import { woodTexture, glowTexture } from '../textures.js';
import { heightAt } from '../terrain.js';
import { textBoard, createPlaque, addLampPost, addBanner, cobbleDisc } from './helpers.js';

const BASE_Y = 0.25;

function windowMesh(x, y, z, rotY = 0, opts = {}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  const frame = mat(opts.frame || 0x3a2819, { rough: 0.88 });
  part(g, G.box, frame, [0, 0, 0], [opts.w || 0.95, opts.h || 1.1, 0.12]);
  part(g, G.box, mat(0xffc778, { emissive: 0xffa545, emissiveIntensity: opts.glow ?? 1.5, rough: 0.5 }), [0, 0, 0.055], [(opts.w || 0.95) - 0.16, (opts.h || 1.1) - 0.16, 0.05], [0, 0, 0], false);
  part(g, G.box, frame, [0, 0, 0.09], [0.055, (opts.h || 1.1) - 0.1, 0.045], [0, 0, 0], false);
  part(g, G.box, frame, [0, 0, 0.09], [(opts.w || 0.95) - 0.1, 0.055, 0.045], [0, 0, 0], false);
  part(g, G.box, frame, [0, (opts.h || 1.1) / 2 + 0.04, 0.02], [(opts.w || 0.95) + 0.16, 0.11, 0.16]);
  part(g, G.box, frame, [0, -(opts.h || 1.1) / 2 - 0.07, 0.08], [(opts.w || 0.95) + 0.24, 0.14, 0.26]);
  if (opts.flowers !== false) {
    const cols = [0xff6b7a, 0xffd05c, 0xe0e6ff, 0xc88cff];
    for (let i = 0; i < 5; i++) {
      const fx = -0.38 + i * 0.19;
      part(g, G.sphereLow, mat(0x4e7a3c, { rough: 1 }), [fx, -(opts.h || 1.1) / 2 + 0.04, 0.15], [0.07, 0.09, 0.07], [0, 0, 0], false);
      part(g, G.sphereLow, mat(cols[i % cols.length], { rough: 0.8 }), [fx + 0.02, -(opts.h || 1.1) / 2 + 0.14, 0.17], [0.055, 0.055, 0.055], [0, 0, 0], false);
    }
  }
  return g;
}

function createHouse(parent, opts, colliders) {
  const { x, z, w, d, wallH = 3.3, roofH = 2.5, baseH = 0.85, wall = 0xcdb898, roof = 0x76352c, rot = 0, doorX = 0, sign = null, signSub = null, flowers = true } = opts;
  const g = makeGroup(parent, [x, BASE_Y, z], [0, rot, 0]);
  const wood = mat(0x4a3220, { rough: 0.9 });
  const woodLight = mat(0x6b4a2e, { rough: 0.9 });
  const plaster = mat(wall, { rough: 0.94 });
  const stone = mat(0x7c7772, { rough: 0.98 });
  const roofMat = mat(roof, { rough: 0.9 });
  const warm = new THREE.Color(0xffc778);

  // fundament i ściany
  part(g, G.box, stone, [0, baseH / 2, 0], [w + 0.22, baseH, d + 0.22]);
  part(g, G.box, plaster, [0, baseH + wallH / 2, 0], [w, wallH, d]);
  // kamienie węgielne
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) part(g, G.box, mat(0x8d8780, { rough: 0.98 }), [sx * (w / 2 + 0.01), baseH + 0.32, sz * (d / 2 + 0.01)], [0.52, 0.64, 0.52]);

  // mur pruski — belki na froncie i bokach
  const beamZ = d / 2 + 0.05;
  for (const zSide of [-1, 1]) {
    const zz = zSide * beamZ;
    for (const bx of [-w / 2 + 0.1, w / 2 - 0.1]) part(g, G.box, wood, [bx, baseH + wallH / 2, zz], [0.24, wallH, 0.14]);
    for (const by of [baseH + 0.1, baseH + wallH - 0.1, baseH + wallH * 0.52]) part(g, G.box, wood, [0, by, zz], [w, 0.22, 0.14]);
    if (zSide === 1) {
      for (const sx of [-1, 1]) part(g, G.box, wood, [sx * (w / 2 - 0.72), baseH + wallH * 0.76, zz + 0.01], [0.18, 1.55, 0.12], [0, 0, sx * 0.68]);
    }
  }
  for (const sx of [-1, 1]) {
    const xx = sx * (w / 2 + 0.05);
    for (const bz of [-d / 2 + 0.1, d / 2 - 0.1, 0]) part(g, G.box, wood, [xx, baseH + wallH / 2, bz], [0.14, wallH, 0.24]);
    for (const by of [baseH + 0.1, baseH + wallH - 0.1]) part(g, G.box, wood, [xx, by, 0], [0.14, 0.22, d]);
  }

  // trójkątne szczyty
  const topY = baseH + wallH;
  for (const zSide of [-1, 1]) {
    const zz = zSide * (d / 2 + 0.01);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([-w / 2, topY, zz, w / 2, topY, zz, 0, topY + roofH, zz], 3));
    geo.setIndex(zSide === 1 ? [0, 1, 2] : [2, 1, 0]);
    geo.computeVertexNormals();
    const gable = new THREE.Mesh(geo, mat(wall, { rough: 0.94, side: THREE.DoubleSide }));
    gable.castShadow = true;
    g.add(gable);
    // belka kalenicowa i ozdobne deskowanie
    part(g, G.box, wood, [0, topY + roofH * 0.5, zz + zSide * 0.03], [0.2, roofH, 0.12]);
    part(g, G.box, wood, [0, topY + 0.06, zz + zSide * 0.03], [w, 0.2, 0.12]);
  }

  // dach — dwie połówki
  const over = 0.44;
  const half = w / 2 + over;
  const slopeLen = Math.hypot(half, roofH) + 0.24;
  const ang = Math.atan2(roofH, half);
  part(g, G.box, roofMat, [-half / 2 + 0.02, topY + roofH / 2 + 0.09, 0], [slopeLen, 0.18, d + 0.95], [0, 0, ang]);
  part(g, G.box, roofMat, [half / 2 - 0.02, topY + roofH / 2 + 0.09, 0], [slopeLen, 0.18, d + 0.95], [0, 0, -ang]);
  // gąsior
  part(g, G.cyl, mat(roof, { rough: 0.85, }), [0, topY + roofH + 0.16, 0], [0.15, d + 1.02, 0.15], [Math.PI / 2, 0, 0]);
  // deski okapu
  part(g, G.box, wood, [0, topY + 0.09, d / 2 + 0.52], [w + 0.9, 0.16, 0.16]);
  part(g, G.box, wood, [0, topY + 0.09, -d / 2 - 0.52], [w + 0.9, 0.16, 0.16]);

  // komin
  const chX = w * 0.27, chZ = -d * 0.12;
  part(g, G.box, stone, [chX, topY + roofH * 0.62 + 0.4, chZ], [0.72, roofH + 1.2, 0.72]);
  part(g, G.box, mat(0x66615d, { rough: 0.95 }), [chX, topY + roofH + 1.02, chZ], [0.9, 0.18, 0.9]);
  part(g, G.box, mat(0x1d1a19), [chX, topY + roofH + 1.12, chZ], [0.48, 0.04, 0.48], [0, 0, 0], false);
  g.userData.chimney = new THREE.Vector3(x + chX, BASE_Y + topY + roofH + 1.2, z + chZ);

  // drzwi
  const dx = doorX;
  const door = makeGroup(g, [dx, 0, d / 2 + 0.08]);
  part(door, G.box, woodLight, [0, baseH + 1.08, 0], [1.28, 2.26, 0.16]);
  part(door, G.box, mat(0x3a2416, { rough: 0.85 }), [0, baseH + 1.02, 0.07], [0.98, 2.0, 0.12]);
  part(door, G.box, woodLight, [0, baseH + 2.2, 0.06], [1.46, 0.2, 0.24]);
  for (const px of [-0.64, 0.64]) part(door, G.box, woodLight, [px, baseH + 1.08, 0.05], [0.18, 2.3, 0.24]);
  for (const py of [baseH + 0.5, baseH + 1.55]) part(door, G.box, mat(0x231710, { rough: 0.8 }), [0, py, 0.14], [0.84, 0.08, 0.05], [0, 0, 0], false);
  part(door, G.sphereLow, mat(0xd8b35a, { metal: 0.7, rough: 0.35 }), [0.3, baseH + 1.05, 0.16], [0.065, 0.065, 0.06], [0, 0, 0], false);
  part(door, G.box, stone, [0, 0.08, 0.42], [1.55, 0.18, 0.72]);

  // okna
  const wy = baseH + wallH * 0.56;
  if (dx > 0.3) windowMesh(-w * 0.24, wy, d / 2 + 0.07, 0, { flowers });
  else windowMesh(w * 0.24, wy, d / 2 + 0.07, 0, { flowers });
  if (w > 6.4) windowMesh(dx > 0 ? w * 0.3 : -w * 0.3, wy, d / 2 + 0.07, 0, { w: 0.8, h: 0.95, flowers: false });
  windowMesh(w / 2 + 0.07, wy, d * 0.16, Math.PI / 2, { w: 0.8, h: 0.95, flowers: false });
  windowMesh(-w / 2 - 0.07, wy, -d * 0.12, -Math.PI / 2, { w: 0.8, h: 0.95, flowers: false });
  // małe okienko na poddaszu
  const attic = windowMesh(0, topY + roofH * 0.38, d / 2 + 0.06, 0, { w: 0.62, h: 0.7, flowers: false, glow: 1.2 });
  attic.scale.setScalar(0.9);
  g.add(attic);

  // szyld
  if (sign) {
    const plq = createPlaque(sign, { width: 2.75, height: 0.78, sub: signSub, chain: false, font: '700 50px Georgia, serif', bg: '#3d2919', fg: '#f1d58a', border: '#c8a04e' });
    plq.position.set(dx + 1.25, baseH + 2.55, d / 2 + 0.22);
    plq.rotation.z = -0.035;
    g.add(plq);
    part(g, G.box, wood, [dx + 1.25, baseH + 3.05, d / 2 + 0.17], [2.5, 0.08, 0.08]);
  }
  // skrzynia / beczka przy ścianie
  if (opts.props !== false) {
    const px = -w / 2 + 0.55, pz = d / 2 + 0.45;
    part(g, G.cyl, woodLight, [px, 0.5, pz], [0.38, 0.95, 0.38]);
    for (const by of [0.2, 0.8]) part(g, G.cyl, mat(0x2c2c2e, { metal: 0.6, rough: 0.5 }), [px, by, pz], [0.41, 0.07, 0.41], [0, 0, 0], false);
    part(g, G.box, wood, [w / 2 - 0.7, 0.32, pz], [0.8, 0.64, 0.7], [0, 0, 0.04]);
    part(g, G.box, woodLight, [w / 2 - 0.7, 0.36, pz], [0.84, 0.09, 0.74], [0, 0, -0.04]);
  }

  const cr = Math.max(w, d) * 0.5 + 0.55;
  colliders.push({ x, z, r: cr, kind: 'house' });
  return g;
}

// ---------------------------------------------------------------------------
// Studnia, tablica ogłoszeń, obóz
// ---------------------------------------------------------------------------
function buildWell(parent, colliders) {
  const x = -2.8, z = 20.8;
  const g = makeGroup(parent, [x, BASE_Y, z]);
  const stone = mat(0x8a857e, { rough: 0.98 });
  const stoneDark = mat(0x625e59, { rough: 0.98 });
  const wood = mat(0x4a3220, { rough: 0.9 });
  part(g, G.cyl, stone, [0, 0.52, 0], [1.15, 1.04, 1.15]);
  part(g, G.cyl, stoneDark, [0, 1.06, 0], [1.24, 0.13, 1.24]);
  part(g, G.cyl, mat(0x1f3943, { rough: 0.3, metal: 0.2, emissive: 0x0c222b, ei: 0.3 }), [0, 1.04, 0], [0.9, 0.04, 0.9], [0, 0, 0], false);
  for (const [sx, sz] of [[-1, 0], [1, 0]]) {
    part(g, G.box, wood, [sx * 0.94, 1.75, 0], [0.16, 2.5, 0.16], [0, 0, sx * -0.04]);
  }
  part(g, G.cyl, wood, [0, 2.58, 0], [0.09, 2.2, 0.09], [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) part(g, G.box, mat(0x6b3a2b, { rough: 0.92 }), [s * 0.62, 3.05, 0], [1.55, 0.12, 2.1], [0, 0, s * -0.66]);
  part(g, G.cyl, wood, [0, 3.58, 0], [0.1, 2.2, 0.1], [Math.PI / 2, 0, 0]);
  part(g, G.cyl, mat(0xb9a27a, { rough: 0.95 }), [0.02, 1.85, 0], [0.035, 1.55, 0.035], [0, 0, 0], false);
  part(g, G.cyl, wood, [0.02, 1.38, 0], [0.2, 0.34, 0.2]);
  part(g, G.torus, mat(0x3a3a3c, { metal: 0.65, rough: 0.4 }), [0.02, 1.56, 0], [0.2, 0.2, 0.14], [Math.PI / 2, 0, 0], false);
  colliders.push({ x, z, r: 1.45, kind: 'prop' });
}

function buildNoticeBoard(parent, colliders) {
  const x = 3.4, z = 22.6;
  const g = makeGroup(parent, [x, BASE_Y, z], [0, 0.12, 0]);
  const wood = mat(0x4c3320, { rough: 0.9 });
  const boardMat = mat(0x6d4a2d, { rough: 0.92 });
  for (const sx of [-1.2, 1.2]) part(g, G.box, wood, [sx, 1.25, 0], [0.18, 2.5, 0.18], [0, 0, sx * 0.02]);
  part(g, G.box, boardMat, [0, 1.78, 0], [2.45, 1.42, 0.12]);
  part(g, G.box, wood, [0, 2.56, 0], [2.85, 0.16, 0.3], [0, 0, 0.03]);
  part(g, G.box, wood, [-0.6, 2.86, 0], [1.9, 0.13, 0.55], [0, 0, -0.24]);
  part(g, G.box, wood, [0.6, 2.86, 0], [1.9, 0.13, 0.55], [0, 0, 0.24]);
  const papers = [
    ['LOVY', -0.7, 2.05, 0.56, 0.42, -0.08, '#e6d7b4'],
    ['OGŁOSZENIA', 0.25, 2.12, 0.72, 0.34, 0.05, '#d9c59c'],
    ['WILKI!', -0.28, 1.62, 0.58, 0.38, 0.09, '#efe4c8'],
    ['RYBY', 0.72, 1.62, 0.5, 0.36, -0.06, '#dfd0a8'],
  ];
  for (const [txt, px, py, w, h, rz, bg] of papers) {
    const p = textBoard(txt, w, h, { width: 256, height: 160, bg, fg: '#3b2515', font: `800 ${txt.length > 6 ? 38 : 48}px Georgia, serif`, border: '#a58a5a' });
    p.position.set(px, py, 0.068); p.rotation.z = rz; g.add(p);
    part(g, G.sphereLow, mat(0xb33b2e, { rough: 0.6 }), [px, py + h * 0.36, 0.09], [0.035, 0.035, 0.02], [0, 0, 0], false);
  }
  colliders.push({ x, z, r: 1.15, kind: 'prop' });
}

function buildCampfire(parent, colliders, animated) {
  const x = 1.6, z = 15.2;
  const g = makeGroup(parent, [x, BASE_Y, z]);
  const stone = mat(0x716c68, { rough: 0.98 });
  const wood = mat(0x3e2a1b, { rough: 0.95 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    part(g, G.dodeca, stone, [Math.cos(a) * 0.72, 0.17, Math.sin(a) * 0.72], [0.25, 0.21, 0.25], [a, i, 0.2]);
  }
  part(g, G.cyl, wood, [0, 0.18, 0], [0.12, 1.2, 0.12], [0.25, 0.3, Math.PI / 2]);
  part(g, G.cyl, wood, [0, 0.18, 0], [0.12, 1.2, 0.12], [-0.2, 1.1, Math.PI / 2]);
  part(g, G.cyl, wood, [0.05, 0.24, 0], [0.1, 1.1, 0.1], [0.3, -0.9, Math.PI / 2.2]);
  const embers = mat(0xff5a1f, { emissive: 0xff4a12, emissiveIntensity: 2.4, rough: 0.6 });
  part(g, G.dodeca, embers, [0, 0.16, 0], [0.34, 0.14, 0.34], [0, 0, 0], false);
  const flames = [];
  for (let i = 0; i < 4; i++) {
    const f = part(g, G.cone, mat(i % 2 ? 0xffb347 : 0xff6a26, { emissive: i % 2 ? 0xff9a2a : 0xff5a1a, emissiveIntensity: 2.7, rough: 0.4, transparent: true, opacity: 0.92 }), [(i - 1.5) * 0.12, 0.55 + (i % 2) * 0.12, (i % 2 ? 0.1 : -0.12)], [0.19 - i * 0.02, 0.65 + (i === 1 ? 0.2 : 0), 0.19], [0.08 * i, i * 0.8, 0.14 * (i - 1.5)], false);
    flames.push(f);
  }
  const glow = glowSprite(g, '#ff8a3a', [0, 0.7, 0], 3.4, 0.45);
  const light = new THREE.PointLight(0xff8a3a, 26, 20, 2);
  light.position.set(0, 1.4, 0);
  g.add(light);
  // kłody do siedzenia
  for (const [lx, lz, ry] of [[-1.9, 0.3, 0.3], [1.8, 0.6, -0.4], [0.3, -1.9, 1.4]]) {
    part(g, G.cyl, wood, [lx, 0.28, lz], [0.33, 2.0, 0.33], [Math.PI / 2, 0, ry]);
    part(g, G.cyl, mat(0x8b6a47, { rough: 0.9 }), [lx, 0.28, lz], [0.29, 2.02, 0.29], [Math.PI / 2, 0, ry], false);
  }
  animated.flames.push({ meshes: flames, light, glow, baseIntensity: 26, phase: 0.6 });
  colliders.push({ x, z, r: 1.05, kind: 'prop' });
}

function buildMarket(parent, colliders, animated) {
  const g = makeGroup(parent, [6, BASE_Y, 0]);
  const wood = mat(0x4d3420, { rough: 0.9 });
  const woodLight = mat(0x785633, { rough: 0.9 });
  const canvasRed = mat(0x9b2f2d, { rough: 0.92, side: THREE.DoubleSide });
  const canvasGold = mat(0xd7ac54, { rough: 0.9, side: THREE.DoubleSide });
  const frontZ = 29.0, backZ = 26.0;
  // słupy
  for (const px of [3.7, 8.3]) for (const pz of [frontZ, backZ]) {
    part(g, G.cyl, wood, [px, 1.65, pz], [0.11, 3.3, 0.11]);
    part(g, G.box, mat(0x6d6862, { rough: 0.95 }), [px, 0.16, pz], [0.4, 0.32, 0.4]);
  }
  // pasy dachu płóciennego
  const stripes = 9, fw = 4.95, depth = 4.0;
  const slope = 0.11;
  for (let i = 0; i < stripes; i++) {
    const sx = 3.575 + (i + 0.5) * (fw / stripes);
    part(g, G.box, i % 2 ? canvasGold : canvasRed, [sx, 3.5, 27.5], [fw / stripes + 0.015, 0.07, depth], [slope, 0, 0]);
    // falbana
    const vx = sx, vy = 3.2 + Math.sin((i / stripes) * Math.PI * 3) * 0.05;
    part(g, G.cone, i % 2 ? mat(0xb88d3f, { rough: 0.9, side: THREE.DoubleSide }) : mat(0x7c2222, { rough: 0.9, side: THREE.DoubleSide }), [vx, vy, 29.52], [fw / stripes * 0.48, 0.45, 0.04], [0, 0, Math.PI], false);
    part(g, G.box, i % 2 ? canvasGold : canvasRed, [vx, vy + 0.22, 29.52], [fw / stripes + 0.015, 0.16, 0.055], [0, 0, 0], false);
  }
  part(g, G.cyl, wood, [6, 3.72, 26.02], [0.075, 5.1, 0.075], [0, 0, Math.PI / 2]);
  part(g, G.cyl, wood, [6, 3.4, 29.0], [0.075, 5.1, 0.075], [0, 0, Math.PI / 2]);
  // szyld
  const sign = createPlaque('KUPIEC BORAK', { width: 2.9, height: 0.72, sub: 'MIKSTURY · BROŃ · OSOBLIWOŚCI', chain: false, font: '800 46px Georgia, serif', bg: '#2d1c12', fg: '#f4d88b', border: '#c8a04e' });
  sign.position.set(6, 2.98, 29.54);
  g.add(sign);

  // stół
  const tableZ = 27.35;
  part(g, G.box, woodLight, [6, 1.12, tableZ], [4.5, 0.16, 1.05]);
  part(g, G.box, mat(0x7f2a2a, { rough: 0.92, side: THREE.DoubleSide }), [6, 0.94, tableZ + 0.54], [4.52, 0.36, 0.04]);
  part(g, G.box, mat(0xd9b45a, { metal: 0.5, rough: 0.5 }), [6, 0.9, tableZ + 0.565], [4.55, 0.055, 0.055], [0, 0, 0], false);
  for (const px of [4.05, 7.95]) for (const pz of [tableZ - 0.38, tableZ + 0.38]) part(g, G.box, wood, [px, 0.56, pz], [0.13, 1.0, 0.13]);
  part(g, G.box, wood, [6, 0.78, tableZ], [4.1, 0.07, 0.08]);

  // towar na stole
  const bottleCols = [0xff4d4d, 0x4c8dff, 0x9b6cff, 0x5fe08a, 0xffb347, 0xff6fb5];
  for (let i = 0; i < 7; i++) {
    const bx = 4.15 + i * 0.34 + (i % 2) * 0.04;
    const col = bottleCols[i % bottleCols.length];
    const bg = makeGroup(g, [bx, 1.2, tableZ - 0.18 + (i % 3) * 0.17]);
    part(bg, G.sphere, mat(col, { emissive: col, emissiveIntensity: 0.45, rough: 0.25 }), [0, 0.13, 0], [0.115, 0.16, 0.115], [0, 0, 0], false);
    part(bg, G.cyl, mat(0xdfe9f2, { rough: 0.3 }), [0, 0.3, 0], [0.04, 0.15, 0.04], [0, 0, 0], false);
    part(bg, G.cyl, mat(0x6b4a2b, { rough: 0.8 }), [0, 0.385, 0], [0.045, 0.055, 0.045], [0, 0, 0], false);
  }
  // zwoje tkanin
  const rollCols = [0x7a3bb8, 0xc6423a, 0x2f8a8a, 0xd9a441, 0x426ab5];
  for (let i = 0; i < 5; i++) {
    part(g, G.cyl, mat(rollCols[i], { rough: 0.85 }), [6.85 + (i % 2) * 0.2, 1.31 + Math.floor(i / 2) * 0.26, tableZ + 0.12], [0.13, 1.35, 0.13], [0, 0, Math.PI / 2]);
  }
  // skrzynia ze skarbami
  part(g, G.box, mat(0x5c3b22, { rough: 0.9 }), [7.65, 1.32, tableZ - 0.12], [0.55, 0.28, 0.42]);
  part(g, G.box, mat(0xd9b45a, { metal: 0.65, rough: 0.38 }), [7.65, 1.47, tableZ - 0.12], [0.59, 0.05, 0.46], [0, 0, 0], false);
  // koszyk z jabłkami
  const basket = makeGroup(g, [4.55, 1.2, tableZ + 0.2]);
  part(basket, G.cyl, mat(0x8a6437, { rough: 0.95 }), [0, 0.15, 0], [0.25, 0.3, 0.25]);
  for (let i = 0; i < 5; i++) part(basket, G.sphereLow, mat(i % 2 ? 0xd93a32 : 0xe6b33c, { rough: 0.6 }), [Math.cos(i * 1.3) * 0.13, 0.35 + (i % 2) * 0.05, Math.sin(i * 1.3) * 0.13], [0.095, 0.09, 0.095], [0, 0, 0], false);
  // beczki i skrzynie obok
  for (const [bx, bz, s] of [[9.0, 26.6, 0.44], [9.2, 27.6, 0.35]]) {
    part(g, G.cyl, woodLight, [bx, 0.52 * s / 0.44, bz], [s, 1.0, s]);
    for (const by of [0.2, 0.83]) part(g, G.cyl, mat(0x2c2b2d, { metal: 0.6, rough: 0.5 }), [bx, by * (s / 0.44), bz], [s + 0.035, 0.075, s + 0.035], [0, 0, 0], false);
  }
  part(g, G.box, woodLight, [3.4, 0.3, 26.5], [0.72, 0.58, 0.72], [0, 0.25, 0]);
  part(g, G.box, wood, [3.4, 0.61, 26.5], [0.78, 0.08, 0.78], [0, 0.25, 0]);
  // lampiony na słupach
  for (const lx of [3.7, 8.3]) {
    part(g, G.box, mat(0xffca70, { emissive: 0xffa53a, emissiveIntensity: 1.9, rough: 0.4 }), [lx, 2.35, 29.05], [0.24, 0.34, 0.24], [0, 0, 0], false);
    glowSprite(g, '#ffb347', [lx, 2.35, 29.12], 1.5, 0.5);
  }
  colliders.push({ x: 6, z: 27.35, r: 1.55, kind: 'prop' });
  colliders.push({ x: 9.15, z: 27.1, r: 0.85, kind: 'prop' });
}

function buildForge(parent, colliders, animated) {
  const x = -13.2, z = 11.7;
  const g = makeGroup(parent, [x, heightAt(x, z), z]);
  const stone = mat(0x5d5955, { rough: 0.98 });
  const stoneDark = mat(0x3f3c3a, { rough: 0.98 });
  const iron = mat(0x393b41, { rough: 0.45, metal: 0.75 });
  const wood = mat(0x3c291b, { rough: 0.92 });
  // palenisko
  part(g, G.box, stone, [0, 0.55, 0], [2.1, 1.1, 1.7]);
  part(g, G.box, stoneDark, [0, 1.18, 0], [2.35, 0.2, 1.95]);
  part(g, G.box, mat(0x17110e, { rough: 0.9 }), [0, 1.28, 0.05], [1.35, 0.08, 1.0], [0, 0, 0], false);
  const coals = part(g, G.box, mat(0xff6a26, { emissive: 0xff4a12, emissiveIntensity: 2.4, rough: 0.7 }), [0, 1.3, 0.05], [1.15, 0.1, 0.82], [0, 0, 0], false);
  const flames = [];
  for (let i = 0; i < 3; i++) flames.push(part(g, G.cone, mat(i % 2 ? 0xffb347 : 0xff5a1f, { emissive: i % 2 ? 0xff9b2e : 0xff4d12, emissiveIntensity: 2.7, rough: 0.4, transparent: true, opacity: 0.9 }), [(i - 1) * 0.26, 1.58 + (i === 1 ? 0.15 : 0), 0.05], [0.22, 0.58 + (i === 1 ? 0.2 : 0), 0.22], [0.1, i, (i - 1) * 0.15], false));
  glowSprite(g, '#ff7a2e', [0, 1.65, 0], 3.3, 0.55);
  const light = new THREE.PointLight(0xff7d30, 30, 22, 2);
  light.position.set(0, 2.0, 0.5);
  g.add(light);
  animated.flames.push({ meshes: flames, light, glow: null, baseIntensity: 30, embers: coals, phase: 1.7 });
  // okap i komin
  for (const px of [-1.0, 1.0]) for (const pz of [-0.7, 0.7]) part(g, G.box, wood, [px, 2.25, pz], [0.16, 2.3, 0.16]);
  part(g, G.box, stoneDark, [0, 3.45, -0.1], [2.9, 0.26, 2.5], [0.08, 0, 0]);
  part(g, G.box, stoneDark, [0, 4.6, -0.75], [1.05, 2.4, 0.85]);
  // miech
  const bellows = makeGroup(g, [1.55, 0.85, -0.1], [0, 0, -0.18]);
  part(bellows, G.box, wood, [0, 0, 0], [0.95, 0.42, 0.62]);
  part(bellows, G.box, mat(0x7c3a2a, { rough: 0.9 }), [0.27, 0, 0], [0.5, 0.34, 0.56]);
  part(bellows, G.cyl, iron, [0.62, 0.05, 0], [0.08, 0.55, 0.08], [0, 0, Math.PI / 2]);
  part(bellows, G.cyl, wood, [-0.6, 0.55, 0.34], [0.045, 0.95, 0.045], [0.2, 0, -0.25]);
  colliders.push({ x, z, r: 1.55, kind: 'prop' });
  colliders.push({ x: x + 1.55, z: z - 0.15, r: 0.7, kind: 'prop' });

  // kowadło
  const ax = -11.25, az = 13.4, ay = heightAt(ax, az);
  const anvil = makeGroup(parent, [ax, ay, az], [0, 0.5, 0]);
  part(anvil, G.cyl, mat(0x4b3320, { rough: 0.95 }), [0, 0.28, 0], [0.45, 0.56, 0.45]);
  part(anvil, G.box, iron, [0, 0.62, 0], [0.72, 0.14, 0.34]);
  part(anvil, G.box, iron, [0, 0.74, 0], [0.42, 0.14, 0.26]);
  part(anvil, G.cone, iron, [0.48, 0.66, 0], [0.12, 0.38, 0.13], [0, 0, -Math.PI / 2]);
  part(anvil, G.box, iron, [-0.38, 0.64, 0], [0.22, 0.1, 0.3]);
  colliders.push({ x: ax, z: az, r: 0.62, kind: 'prop' });
  // broń na stojaku
  const rack = makeGroup(parent, [-15.9, heightAt(-15.9, 12.2), 12.2], [0, 0.6, 0]);
  for (const rx of [-0.7, 0.7]) part(rack, G.box, wood, [rx, 0.8, 0], [0.12, 1.6, 0.12]);
  part(rack, G.box, wood, [0, 1.35, 0], [1.65, 0.12, 0.16]);
  part(rack, G.box, wood, [0, 0.55, 0], [1.65, 0.1, 0.3]);
  for (let i = 0; i < 3; i++) {
    const sx = -0.42 + i * 0.42;
    part(rack, G.box, mat(0x9ca3ab, { metal: 0.8, rough: 0.3 }), [sx, 0.98, 0.1], [0.08, 1.15, 0.035], [0, 0, 0.04 * (i - 1)]);
    part(rack, G.box, mat(0x5b3b24, { rough: 0.9 }), [sx, 0.35, 0.1], [0.25, 0.06, 0.07]);
  }
  // wiadro z wodą
  const bw = makeGroup(parent, [-11.4, heightAt(-11.4, 11.8), 11.8]);
  part(bw, G.cyl, wood, [0, 0.3, 0], [0.36, 0.6, 0.36]);
  part(bw, G.cyl, mat(0x34576b, { rough: 0.25, metal: 0.3, emissive: 0x0a1a22, ei: 0.3 }), [0, 0.59, 0], [0.31, 0.04, 0.31], [0, 0, 0], false);
  for (const by of [0.14, 0.48]) part(bw, G.cyl, iron, [0, by, 0], [0.385, 0.055, 0.385], [0, 0, 0], false);
  colliders.push({ x: -11.4, z: 11.8, r: 0.6, kind: 'prop' });
}

function buildFence(g, pts) {
  const wood = mat(0x4b3420, { rough: 0.93 });
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, z1] = pts[i], [x2, z2] = pts[i + 1];
    const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
    const n = Math.max(1, Math.round(len / 2.1));
    for (let k = 0; k <= n; k++) {
      const px = x1 + dx * k / n, pz = z1 + dz * k / n;
      part(g, G.box, wood, [px, BASE_Y + 0.62, pz], [0.16, 1.24, 0.16], [0, -ang, k % 2 ? 0.04 : -0.03]);
    }
    for (const ry of [0.45, 0.92]) part(g, G.box, wood, [(x1 + x2) / 2, BASE_Y + ry, (z1 + z2) / 2], [0.09, 0.14, len], [0, ang, 0]);
  }
}

function buildGarden(gardenGroup, x, z, cols) {
  const g = makeGroup(gardenGroup, [x, BASE_Y, z]);
  part(g, G.box, mat(0x51371f, { rough: 1 }), [0, 0.06, 0], [3.0, 0.14, 1.5]);
  for (let i = 0; i < 18; i++) {
    const fx = -1.3 + (i % 9) * 0.32, fz = -0.45 + Math.floor(i / 9) * 0.75;
    const c = cols[i % cols.length];
    part(g, G.cyl, mat(0x4f7d3d, { rough: 1 }), [fx, 0.26, fz], [0.035, 0.3, 0.035], [0, 0, 0], false);
    part(g, G.sphereLow, mat(c[0], { rough: 0.75, emissive: c[1] ?? 0x000000, emissiveIntensity: c[1] ? 0.35 : 0 }), [fx, 0.44, fz], [0.11, 0.09, 0.11], [0, 0, 0], false);
  }
}

export function buildVillage(scene, colliders, animated) {
  const g = makeGroup(scene);
  // plac
  cobbleDisc(g, 0, BASE_Y + 0.012, 20.5, 10.6, 0x6c6863, 0.07, 26);
  cobbleDisc(g, 0, BASE_Y + 0.035, 20.5, 8.4, 0x817b73, 0.07, 24);
  // pierścienie kamieni na placu
  const ringMat = mat(0x5e5a56, { rough: 0.97 });
  for (const r of [8.5, 6.0]) {
    const ring = part(g, G.torus, ringMat, [0, BASE_Y + 0.075, 20.5], [r, r, 0.035], [Math.PI / 2, 0, 0], false);
    ring.receiveShadow = true;
  }
  // rozety z płyt wokół studni
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    part(g, G.box, mat(i % 2 ? 0x77726c : 0x66615c, { rough: 0.98 }), [Math.cos(a) * 4.7, BASE_Y + 0.076, 20.5 + Math.sin(a) * 4.7], [0.22, 0.025, 2.4], [0, -a + Math.PI / 2, 0], false).receiveShadow = true;
  }

  // domy
  createHouse(g, { x: -13.8, z: 30.6, w: 8.2, d: 6.2, wallH: 3.7, roofH: 2.9, wall: 0xd6c29e, roof: 0x7c2f27, rot: 0.1, doorX: 0.8, sign: 'Pod Złotym Gryfem', signSub: 'KARCZMA · POKOJE', flowers: true }, colliders);
  createHouse(g, { x: 13.4, z: 31.4, w: 6.8, d: 5.6, wallH: 3.25, roofH: 2.55, wall: 0xcbb798, roof: 0x4b4058, rot: -0.12, doorX: -0.7, flowers: true }, colliders);
  createHouse(g, { x: -14.8, z: 16.6, w: 7.4, d: 5.8, wallH: 3.3, roofH: 2.65, wall: 0xbfae92, roof: 0x433e48, rot: -0.16, doorX: 0.9, sign: 'KUŹNIA GRUNWALDA', signSub: 'BROŃ · ULEPSZENIA', flowers: false }, colliders);
  createHouse(g, { x: 14.2, z: 12.6, w: 7.0, d: 5.4, wallH: 3.15, roofH: 2.5, wall: 0xd0bb98, roof: 0x5e3d29, rot: 0.18, doorX: 0.35, flowers: true }, colliders);

  buildWell(g, colliders);
  buildNoticeBoard(g, colliders);
  buildCampfire(g, colliders, animated);
  buildMarket(g, colliders, animated);
  buildForge(g, colliders, animated);

  // ogrody i płoty
  buildGarden(g, -19.0, 25.8, [[0xffd05c], [0xff6b7a], [0xd4b8ff], [0xfff1da]]);
  buildGarden(g, 18.6, 24.9, [[0xff7c5c], [0xffd05c], [0xb78cff], [0xff9fc2]]);
  buildFence(g, [[-21.6, 27.4], [-21.6, 32.2], [-18.6, 32.6]]);
  buildFence(g, [[16.6, 28.2], [20.4, 28.2], [20.4, 24.4]]);
  buildFence(g, [[-9.0, 35.4], [-4.4, 36.4]]);
  buildFence(g, [[5.0, 36.8], [9.8, 35.6]]);

  // sztandary
  const banners = [
    [-2.9, 9.0, { bg: '#43235c', accent: '#edc86c', height: 5.5 }],
    [2.9, 9.0, { bg: '#43235c', accent: '#edc86c', height: 5.5, dir: -0.62 }],
    [9.6, 23.7, { bg: '#6e1f22', accent: '#f0cc72', glyph: '⚔', height: 5.0 }],
    [-9.8, 26.6, { bg: '#3f2358', accent: '#f0cc72', glyph: '✦', height: 5.1 }],
    [-7.2, 11.4, { bg: '#1f3f5e', accent: '#e7c46a', glyph: '⚒', height: 4.8, dir: -0.5 }],
  ];
  for (const [bx, bz, o] of banners) {
    const b = addBanner(g, bx, bz, o);
    animated.banners.push(b);
    colliders.push({ x: bx, z: bz, r: 0.32, kind: 'prop' });
  }

  // latarnie
  const lamps = [
    [-4.6, 9.4, { height: 3.6, lightColor: 0xffb347, lightIntensity: 14, lightDistance: 18 }],
    [4.8, 9.4, { height: 3.6 }],
    [-9.6, 21.8, { height: 3.4 }],
    [9.9, 21.7, { height: 3.4 }],
    [0.8, 16.4, { height: 3.4 }],
    [15.8, 21.6, { height: 3.6, lightColor: 0xffb347, lightIntensity: 12, lightDistance: 16 }],
  ];
  for (const [lx, lz, o] of lamps) {
    const l = addLampPost(g, lx, lz, o);
    if (o.lightColor) animated.lights.push(l);
    colliders.push({ x: lx, z: lz, r: 0.28, kind: 'prop' });
  }

  // wóz z sianem przy drodze
  const cart = makeGroup(g, [10.6, BASE_Y, 17.7], [0, -0.35, 0]);
  part(cart, G.box, mat(0x6a4a2d, { rough: 0.92 }), [0, 0.85, 0], [1.7, 0.18, 2.9]);
  for (const sx of [-0.85, 0.85]) part(cart, G.box, mat(0x4f3520, { rough: 0.92 }), [sx, 1.25, 0], [0.12, 0.72, 2.7]);
  for (const pz of [-1.55, 1.55]) {
    const wheel = part(cart, G.cyl, mat(0x3a281b, { rough: 0.92 }), [0, 0.62, pz], [0.62, 0.16, 0.62], [0, 0, Math.PI / 2]);
    part(cart, G.cyl, mat(0x7c6a55, { metal: 0.4, rough: 0.6 }), [0, 0.62, pz], [0.17, 0.19, 0.17], [0, 0, Math.PI / 2]);
    for (let k = 0; k < 4; k++) part(cart, G.box, mat(0x4e3923), [0, 0.62, pz], [0.08, 1.08, 0.07], [(k * Math.PI) / 4, 0, 0], false);
  }
  for (const sx of [-0.5, 0.5]) part(cart, G.cyl, mat(0x4f3520), [sx, 0.82, 2.32], [0.06, 1.5, 0.06], [1.28, 0, 0]);
  for (let i = 0; i < 5; i++) part(cart, G.sphereLow, mat(0xd6b45a, { rough: 1 }), [(i - 1.5) * 0.36, 1.3 + (i % 2) * 0.15, -0.8 + i * 0.36], [0.48, 0.38, 0.5]);
  colliders.push({ x: 10.6, z: 17.7, r: 1.55, kind: 'prop' });

  return g;
}

export { createHouse, buildWell, buildNoticeBoard, buildCampfire, buildMarket, buildForge, buildFence, buildGarden, BASE_Y };
