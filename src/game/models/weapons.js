import * as THREE from 'three';
import { G, mat, part, tapered } from './shared.js';
import { glowTexture } from '../textures.js';

function makeGlowSprite(parent, color, pos, size, opacity = 0.8) {
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture(color), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  sprite.position.set(pos[0], pos[1], pos[2]);
  sprite.scale.set(size, size, 1);
  parent.add(sprite);
  return sprite;
}

export function buildSword(armR, pal, low = false) {
  const group = new THREE.Group();
  armR.add(group);
  const grip = mat(0x3a2418, { rough: 0.9 });
  const gold = mat(pal.trim ?? 0xd9b45a, { metal: 0.65, rough: 0.35 });
  const steel = mat(0xd6dde4, { metal: 0.82, rough: 0.28 });
  part(group, G.cyl, grip, [0, 0.02, 0], [0.036, 0.28, 0.036]);
  part(group, G.sphereLow, gold, [0, 0.17, 0], [0.06, 0.06, 0.06]);
  part(group, G.cyl12, gold, [0, 0.13, 0], [0.07, 0.03, 0.07]);
  part(group, G.box, gold, [0, -0.105, 0], [0.34, 0.06, 0.09]);
  part(group, G.sphereLow, gold, [0.17, -0.105, 0], [0.045, 0.045, 0.045]);
  part(group, G.sphereLow, gold, [-0.17, -0.105, 0], [0.045, 0.045, 0.045]);
  // klinga
  part(group, G.box, steel, [0, -0.54, 0], [0.105, 0.88, 0.045]);
  const tip = part(group, G.cone4, steel, [0, -1.04, 0], [0.074, 0.18, 0.032], [0, Math.PI / 4, Math.PI]);
  // grań
  part(group, G.box, mat(pal.accent ?? 0xe8c170, { metal: 0.5, rough: 0.3, emissive: pal.trim ?? 0x6b4a12, ei: 0.15 }), [0, -0.52, 0], [0.018, 0.74, 0.05], [0, 0, 0], false);
  const edge = part(group, G.box, mat(pal.edge ?? 0x6c7cff, { emissive: pal.edge ?? 0x6c7cff, ei: 0.9, rough: 0.3 }), [0, -0.54, 0.027], [0.028, 0.8, 0.012], [0, 0, 0], false);
  edge.visible = false;
  const glow = makeGlowSprite(group, '#a07dff', [0, -0.52, 0.02], 0.8, 0.0);
  if (low) { edge.visible = false; glow.visible = false; }
  const tipObj = new THREE.Object3D();
  tipObj.position.set(0, -1.1, 0);
  group.add(tipObj);
  return { group, tip: tipObj, glow, edge, kind: 'sword' };
}

export function buildStaff(armR, pal, opts = {}) {
  const group = new THREE.Group();
  armR.add(group);
  const wood = mat(opts.wood ?? 0x4b3423, { rough: 0.9 });
  const gold = mat(opts.trim ?? 0xd9b45a, { metal: 0.65, rough: 0.36 });
  const orbColor = opts.orb ?? pal.glow ?? 0x9b8cff;
  const shaft = tapered(0.038, 0.05, 1.86, 6);
  part(group, shaft, wood, [0, 0.27, 0]);
  part(group, G.cyl, gold, [0, 0.62, 0], [0.052, 0.06, 0.052]);
  part(group, G.cyl, gold, [0, 1.18, 0], [0.075, 0.1, 0.075]);
  part(group, G.cone, gold, [0, 0.02, 0], [0.055, 0.16, 0.055], [Math.PI, 0, 0]);
  const orb = part(group, G.ico1, mat(orbColor, { emissive: orbColor, ei: opts.orbEi ?? 1.4, rough: 0.25, metal: 0.1, flat: true }), [0, 1.4, 0], [0.17, 0.21, 0.17], [0, 0, 0], false);
  // pierścień / claws wokół kryształu
  const ring = part(group, G.torus, gold, [0, 1.39, 0], [0.24, 0.24, 0.24], [0, 0, 0], false);
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3 + 0.4;
    part(group, G.cone, gold, [Math.cos(a) * 0.17, 1.36 + 0.06 * i, Math.sin(a) * 0.17], [0.045, 0.34, 0.045], [0, 0, -Math.cos(a) * 0.5], false).rotation.x = Math.sin(a) * 0.5;
  }
  part(group, G.sphereLow, gold, [0, 1.65, 0], [0.045, 0.075, 0.045], [0, 0, 0], false);
  const glow = makeGlowSprite(group, `#${new THREE.Color(orbColor).getHexString()}`, [0, 1.42, 0], 1.25, 0.75);
  const tipObj = new THREE.Object3D();
  tipObj.position.set(0, 1.48, 0);
  group.add(tipObj);
  return { group, tip: tipObj, orb, glow, ring, kind: 'staff' };
}

export function buildSkullStaff(armR, pal) {
  const built = buildStaff(armR, pal, { wood: 0x3b2e24, orb: pal.glow ?? 0x6cf7de, orbEi: 1.2 });
  const group = built.group;
  const bone = mat(0xe4dcc4, { rough: 0.85 });
  const skull = part(group, G.sphere, bone, [0, 1.5, 0.04], [0.17, 0.19, 0.16]);
  skull.name = 'skull';
  part(group, G.sphereLow, mat(0x15121a), [0.065, 1.53, 0.185], [0.04, 0.045, 0.03], [0, 0, 0], false);
  part(group, G.sphereLow, mat(0x15121a), [-0.065, 1.53, 0.185], [0.04, 0.045, 0.03], [0, 0, 0], false);
  part(group, G.box, bone, [0, 1.38, 0.11], [0.17, 0.06, 0.1]);
  for (let i = 0; i < 3; i++) {
    const a = (i - 1) * 0.55;
    part(group, G.cone, mat(i === 1 ? 0xef8a4b : 0x3ec7b3, { rough: 0.8 }), [Math.sin(a) * 0.25, 1.83, -0.06], [0.07, 0.46, 0.03], [0.25, 0, -a * 0.8], false);
  }
  part(group, G.sphereLow, mat(pal.glow ?? 0x6cf7de, { emissive: pal.glow ?? 0x6cf7de, ei: 1.8, rough: 0.2 }), [0, 1.27, 0.09], [0.08, 0.08, 0.08], [0, 0, 0], false);
  built.tip.position.set(0, 1.55, 0.05);
  return built;
}

export function buildBow(armL, pal, low = false) {
  const group = new THREE.Group();
  armL.add(group);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.56, 0.02), new THREE.Vector3(0, 0.34, 0.22),
    new THREE.Vector3(0, 0, 0.3), new THREE.Vector3(0, -0.34, 0.22), new THREE.Vector3(0, -0.56, 0.02),
  ]);
  const woodMat = mat(pal.wood ?? 0x6d4a2b, { rough: 0.8 });
  const tubeGeo = new THREE.TubeGeometry(curve, 14, 0.028, 5, false);
  part(group, tubeGeo, woodMat, [0, 0, 0]);
  // okucia
  part(group, G.cyl, mat(pal.trim ?? 0xd9b45a, { metal: 0.65, rough: 0.35 }), [0, 0.13, 0.27], [0.04, 0.14, 0.04], [0.45, 0, 0]);
  part(group, G.cyl, mat(pal.trim ?? 0xd9b45a, { metal: 0.65, rough: 0.35 }), [0, 0.35, 0.22], [0.042, 0.07, 0.042], [0.9, 0, 0]);
  // cięciwa
  const stringGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.56, 0.02), new THREE.Vector3(0, -0.56, 0.02)]);
  const string = new THREE.Line(stringGeo, new THREE.LineBasicMaterial({ color: 0xeae2cf, transparent: true, opacity: 0.9 }));
  group.add(string);
  const glow = makeGlowSprite(group, `#${new THREE.Color(pal.glow ?? 0x9be36c).getHexString()}`, [0, 0, 0.34], 0.5, 0.0);
  if (low) glow.visible = false;
  const tipObj = new THREE.Object3D();
  tipObj.position.set(0, 0, 0.34);
  group.add(tipObj);
  return { group, glow, tip: tipObj, string, kind: 'bow' };
}

export function buildHammer(armR, pal) {
  const group = new THREE.Group();
  armR.add(group);
  const wood = mat(0x5a3d25, { rough: 0.9 });
  const iron = mat(0x6c747d, { metal: 0.7, rough: 0.35 });
  const gold = mat(0xd9b45a, { metal: 0.6, rough: 0.36 });
  part(group, G.cyl, wood, [0, -0.18, 0], [0.045, 0.9, 0.045]);
  part(group, G.box, iron, [0, -0.66, 0], [0.46, 0.22, 0.22]);
  part(group, G.box, gold, [0, -0.66, 0], [0.5, 0.05, 0.26]);
  part(group, G.sphereLow, iron, [0, 0.28, 0], [0.06, 0.06, 0.06]);
  const tipObj = new THREE.Object3D();
  tipObj.position.set(0, -0.74, 0);
  group.add(tipObj);
  return { group, tip: tipObj, kind: 'hammer' };
}

export function buildFishingRod(armR, pal = {}) {
  const group = new THREE.Group();
  armR.add(group);
  const wood = mat(pal.wood ?? 0x5a3d25, { rough: 0.85 });
  const rod = tapered(0.018, 0.04, 2.0, 5);
  const mesh = part(group, rod, wood, [0, 0.68, 0.22], [1, 1, 1], [1.02, 0, 0]);
  part(group, G.cyl, mat(0x2c2622, { rough: 0.6 }), [0, -0.16, 0], [0.026, 0.16, 0.026]);
  part(group, G.torus, mat(0xa7a7a7, { metal: 0.7, rough: 0.3 }), [0, 0.02, 0.06], [0.08, 0.08, 0.08], [0, Math.PI / 2, 0], false);
  const tipObj = new THREE.Object3D();
  tipObj.position.set(0, 1.52, 0.9);
  group.add(tipObj);
  return { group, tip: tipObj, kind: 'rod' };
}

// Funkcja pomocnicza do tworzenia tymczasowej wędki gracza
export function createPlayerRod() {
  const g = new THREE.Group();
  const wood = mat(0x6e4a2b, { rough: 0.82 });
  const rod = tapered(0.016, 0.04, 2.0, 5);
  part(g, rod, wood, [0, 0.55, 0.35], [1, 1, 1], [1.06, 0, 0]);
  part(g, G.cyl, mat(0x2c2622, { rough: 0.6 }), [0, -0.05, 0], [0.035, 0.3, 0.035]);
  part(g, G.torus, mat(0xd9b45a, { metal: 0.6, rough: 0.3 }), [0, 0.08, 0.12], [0.09, 0.09, 0.09], [0, Math.PI / 2, 0], false);
  const tip = new THREE.Object3D();
  tip.position.set(0, 1.42, 1.12);
  g.add(tip);
  g.visible = false;
  return { group: g, tip };
}
