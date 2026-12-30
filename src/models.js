import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------- shared geometry helpers (used by models + world) ----------
export function M(px = 0, py = 0, pz = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(px, py, pz),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz),
  );
}

/** Clone + transform a geometry and bake a flat vertex color into it. */
export function cg(geo, color, matrix = null) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (matrix) g.applyMatrix4(matrix);
  const c = new THREE.Color(color);
  const count = g.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  for (const name of Object.keys(g.attributes)) {
    if (!['position', 'normal', 'color'].includes(name)) g.deleteAttribute(name);
  }
  return g;
}

export function mergeParts(parts) {
  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  return merged;
}

export function beamPart(a, b, r1, r2, color, radial = 4) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r2, r1, len, radial, 1);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  const m = new THREE.Matrix4().compose(va.clone().add(vb).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
  const part = cg(geo, color, m);
  geo.dispose();
  return part;
}

export const vertexMat = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.84, metalness: 0.04, flatShading: true,
});
export const vertexMatShiny = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.48, metalness: 0.35, flatShading: true,
});

// ---------- weapon meshes ----------
function cylZ(rTop, rBot, len, color, z, radial = 6, x = 0, y = 0) {
  const g = new THREE.CylinderGeometry(rTop, rBot, len, radial, 1);
  return cg(g, color, M(x, y, z, Math.PI / 2, 0, 0));
}
function boxP(w, h, d, color, x, y, z, rx = 0, ry = 0, rz = 0) {
  return cg(new THREE.BoxGeometry(w, h, d), color, M(x, y, z, rx, ry, rz));
}
function ball(r, color, x, y, z, sx = 1, sy = sx, sz = sx, detail = 1) {
  return cg(new THREE.IcosahedronGeometry(r, detail), color, M(x, y, z, 0, 0, 0, sx, sy, sz));
}

function weaponGeometries() {
  const geos = {};
  // Kij
  geos.kij = mergeParts([
    cylZ(0.05, 0.075, 1.45, 0xb58450, 0.56),
    ball(0.095, 0x9a6a3f, 0, 0, 1.27, 1, 1, 0.9, 0),
    cylZ(0.068, 0.068, 0.18, 0xd9c09a, 0.06),
  ]);
  // Topór
  geos.topor = mergeParts([
    cylZ(0.045, 0.06, 1.28, 0xa87443, 0.5),
    boxP(0.48, 0.085, 0.34, 0xbcc7cb, 0.24, 0, 1.03),
    boxP(0.11, 0.1, 0.46, 0xe3ebee, 0.48, 0, 1.03),
    boxP(0.16, 0.11, 0.22, 0x7e8b91, -0.1, 0, 1.03),
    boxP(0.2, 0.071, 0.3, 0x6d4a35, 0, 0, 1.0),
  ]);
  // Łom
  geos.lom = mergeParts([
    boxP(0.085, 0.085, 1.42, 0x9aa5ab, 0, 0, 0.56),
    boxP(0.4, 0.075, 0.11, 0xaeb9be, 0.18, 0, 1.27),
    boxP(0.12, 0.075, 0.3, 0xaeb9be, 0.37, 0, 1.14, 0.35),
    boxP(0.1, 0.08, 0.2, 0x5f6b70, -0.14, 0, 1.24, 0, 0, 0.3),
  ]);
  // Kij z gwoździami
  geos.bejsbol = mergeParts([
    cylZ(0.052, 0.072, 0.62, 0xb58450, 0.28),
    cylZ(0.078, 0.095, 0.92, 0xd2a26a, 0.98),
    boxP(0.36, 0.045, 0.06, 0x3c3a39, 0, 0, 0.04),
    boxP(0.07, 0.17, 0.07, 0xc7d1d5, 0.09, 0, 1.04, 0, 0, 0.5),
    boxP(0.07, 0.17, 0.07, 0xc7d1d5, -0.09, 0, 1.18, 0, 0, 0.5),
    boxP(0.07, 0.17, 0.07, 0xc7d1d5, 0.08, 0, 1.32, 0, 0, 0.5),
    boxP(0.07, 0.17, 0.07, 0xc7d1d5, -0.06, 0, 1.44, 0, 0, 0.5),
  ]);
  // Tasak elektryczny
  geos.taser = mergeParts([
    cylZ(0.05, 0.06, 0.42, 0x3b4950, 0.1),
    boxP(0.17, 0.07, 1.15, 0xd5dfe2, 0, 0, 0.86),
    boxP(0.19, 0.1, 0.52, 0xeff5f6, 0.02, 0, 1.05),
    boxP(0.27, 0.15, 0.12, 0x485860, 0, 0, 0.33),
    ball(0.085, 0x4ddfe0, 0.15, 0.05, 0.35, 1, 1, 1, 0),
    boxP(0.06, 0.15, 0.62, 0x7a4b39, 0, 0, 0.05),
  ]);
  // Maczeta
  geos.maczeta = mergeParts([
    cylZ(0.048, 0.062, 0.56, 0x5c4330, 0.26),
    boxP(0.22, 0.075, 0.1, 0x39474c, 0, 0, 0.54),
    boxP(0.14, 0.055, 1.02, 0xcbd6d9, 0.05, 0, 1.0),
    boxP(0.2, 0.05, 0.34, 0xe6eff1, 0.1, 0, 1.5, 0.35, 0, 0),
    boxP(0.06, 0.06, 0.62, 0x9aa7ab, -0.02, 0, 0.92),
  ]);
  // Młot bojowy
  geos.mlot = mergeParts([
    cylZ(0.055, 0.07, 1.72, 0x7a583c, 0.72),
    boxP(0.62, 0.36, 0.34, 0x56656d, 0, 0, 1.55),
    boxP(0.2, 0.42, 0.4, 0x8d9da4, -0.4, 0, 1.55),
    boxP(0.2, 0.42, 0.4, 0x8d9da4, 0.4, 0, 1.55),
    boxP(0.14, 0.4, 0.38, 0xb8c4c8, 0.5, 0, 1.55),
    boxP(0.3, 0.13, 0.1, 0xe0b35a, 0, 0, 1.28),
    boxP(0.18, 0.11, 0.12, 0x3a464b, 0, 0, 1.84),
  ]);
  // Kosa bojowa
  geos.kosa = mergeParts([
    cylZ(0.045, 0.058, 1.78, 0x6d5038, 0.72),
    boxP(0.13, 0.1, 0.32, 0x3f4b50, 0, 0, 1.48),
    boxP(0.94, 0.06, 0.15, 0xd6e1e4, 0.34, 0, 1.55, 0, 0, -0.16),
    boxP(0.42, 0.05, 0.1, 0xeaf2f3, 0.82, 0, 1.43, 0, 0, -0.5),
    boxP(0.05, 0.05, 1.18, 0xa7b4b8, 0.03, 0, 1.68, 0, 0, 0),
  ]);
  // Palnik plazmowy
  geos.palnik = mergeParts([
    cylZ(0.075, 0.09, 0.92, 0x4a5a62, 0.44),
    boxP(0.22, 0.22, 0.36, 0x66777f, 0, 0.02, 0.26),
    cylZ(0.085, 0.105, 0.48, 0x82939a, 1.14),
    cylZ(0.12, 0.15, 0.22, 0x2f3a3f, 0, 0, 1.46),
    boxP(0.12, 0.1, 0.3, 0xd98d3f, 0, 0, 1.62),
    cylZ(0.055, 0.055, 0.48, 0xc8893e, -0.2, 0.48, 0.35, 6, -0.14),
    boxP(0.26, 0.08, 0.12, 0x374348, 0, 0, 0.86),
  ]);
  // Halabarda
  geos.halabarda = mergeParts([
    cylZ(0.05, 0.065, 2.05, 0x6e5038, 0.84),
    boxP(0.14, 0.1, 0.34, 0x3c484d, 0, 0, 1.48),
    boxP(0.68, 0.055, 0.42, 0xccd7da, 0.2, 0, 1.67),
    boxP(0.28, 0.05, 0.58, 0xe4edef, 0.48, 0, 1.48, 0.3, 0, 0),
    boxP(0.11, 0.045, 0.68, 0xd9e3e6, 0, 0, 2.1),
    boxP(0.16, 0.06, 0.2, 0xeaf2f4, 0, 0, 2.46),
    boxP(0.055, 0.055, 1.24, 0xa2afb3, 0.04, 0, 1.94),
  ]);
  // Miecz Świtu
  geos.miecz_switu = mergeParts([
    cylZ(0.055, 0.068, 0.56, 0x5b4030, 0.2),
    ball(0.095, 0xf0c35c, 0, 0, -0.1, 1, 1, 1, 0),
    boxP(0.72, 0.1, 0.14, 0xe3b34e, 0, 0, 0.5),
    ball(0.07, 0x9fffe8, 0.35, 0, 0.5, 1, 1, 1, 0),
    ball(0.07, 0x9fffe8, -0.35, 0, 0.5, 1, 1, 1, 0),
    boxP(0.2, 0.065, 1.42, 0xe0eaec, 0, 0, 1.34),
    boxP(0.13, 0.05, 0.34, 0xf5fbfc, 0, 0, 2.16, 0.25, 0, 0),
    boxP(0.06, 0.085, 0.94, 0x8fe8de, 0, 0, 1.22),
    boxP(0.05, 0.085, 0.24, 0xffe39a, 0, 0, 0.68),
  ]);
  // Berło Echa
  geos.berlo_echa = mergeParts([
    cylZ(0.05, 0.07, 1.78, 0x4b3b33, 0.74),
    boxP(0.2, 0.2, 0.28, 0x77614f, 0, 0, 0.02),
    boxP(0.1, 0.16, 0.5, 0xd7b45a, 0.18, 0, 1.68, 0, 0, 0),
    boxP(0.1, 0.16, 0.5, 0xd7b45a, -0.09, 0.156, 1.68, 0, 0, 2.094),
    boxP(0.1, 0.16, 0.5, 0xd7b45a, -0.09, -0.156, 1.68, 0, 0, -2.094),
    boxP(0.32, 0.12, 0.18, 0xe8c56a, 0, 0, 1.6),
    boxP(0.18, 0.18, 0.18, 0x2e3a40, 0, 0, 1.78),
    // crystal head
    cg(new THREE.OctahedronGeometry(0.24, 0), 0x8ffff2, M(0, 0, 2.1, 0, 0.5, 0, 0.85, 1.7, 0.85)),
    cg(new THREE.OctahedronGeometry(0.15, 0), 0xffe39a, M(0.24, 0, 1.94, 0.3, 0, 0.4)),
    cg(new THREE.OctahedronGeometry(0.13, 0), 0x9fffe8, M(-0.22, 0.06, 1.88, 0, 0.3, -0.5)),
  ]);
  return geos;
}
const WEAPON_GEOS = weaponGeometries();

export function buildWeaponMesh(id) {
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(WEAPON_GEOS[id] || WEAPON_GEOS.kij, vertexMatShiny);
  mesh.castShadow = true;
  group.add(mesh);
  if (id === 'taser') {
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x7afff2 });
    for (const [x, y, z, len] of [[0.09, 0, 0.74, 0.5], [-0.05, 0.05, 0.36, 0.16], [0.0, 0.055, 1.2, 0.3]]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, len), glowMat);
      strip.position.set(x, y, z);
      group.add(strip);
    }
  } else if (id === 'palnik') {
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xff8a3a });
    for (const [x, y, z, len] of [[0.11, 0.06, 0.72, 0.46], [-0.11, 0.06, 0.72, 0.46], [0, 0.13, 1.06, 0.34]]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, len), glowMat);
      strip.position.set(x, y, z);
      group.add(strip);
    }
  } else if (id === 'miecz_switu') {
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffe6a0 });
    for (const z of [0.95, 1.35, 1.75]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.1, 0.28), glowMat);
      strip.position.set(0, 0, z);
      group.add(strip);
    }
  } else if (id === 'berlo_echa') {
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x9fffe8 });
    for (const [x, y, z, len] of [[0.075, 0, 0.62, 0.7], [-0.075, 0, 0.62, 0.7], [0, 0.075, 0.62, 0.7]]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, len), glowMat);
      strip.position.set(x, y, z);
      group.add(strip);
    }
  }
  return group;
}

// ---------- player ----------
export function buildPlayerModel() {
  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);

  const torso = mergeParts([
    // torso & jacket
    cg(new THREE.CylinderGeometry(0.31, 0.38, 0.68, 7), 0x2f8c88, M(0, 0.93, 0)),
    cg(new THREE.CylinderGeometry(0.38, 0.38, 0.13, 7), 0x7a5238, M(0, 0.63, 0)),
    boxP(0.13, 0.1, 0.06, 0xe6b34c, 0, 0.63, 0.37),
    // chest strap
    boxP(0.08, 0.64, 0.05, 0x6b4a33, 0.13, 0.96, 0.32, 0, 0, -0.55),
    // scarf collar & trailing tail
    cg(new THREE.CylinderGeometry(0.35, 0.36, 0.16, 7), 0xe6a23a, M(0, 1.28, 0)),
    boxP(0.18, 0.06, 0.5, 0xd98f2e, -0.2, 1.22, -0.38, 0.25, 0.15, 0.1),
    // backpack + bedroll
    boxP(0.52, 0.58, 0.3, 0x8a5a3c, 0, 0.98, -0.37),
    boxP(0.42, 0.25, 0.08, 0x6e4831, 0, 0.82, -0.54),
    cg(new THREE.CylinderGeometry(0.13, 0.13, 0.58, 6), 0xd9b17a, M(0, 1.34, -0.4, 0, 0, Math.PI / 2)),
    // neck + head
    cg(new THREE.CylinderGeometry(0.1, 0.12, 0.14, 6), 0xd59d78, M(0, 1.36, 0)),
    ball(0.255, 0xeab68f, 0, 1.61, 0, 1, 1.05, 0.95, 1),
    // hair cap, bun/ponytail
    ball(0.265, 0x633a29, 0, 1.7, -0.06, 1, 0.82, 1, 1),
    ball(0.11, 0x633a29, 0, 1.6, -0.32, 0.9, 1.3, 0.9, 0),
    // headband
    boxP(0.5, 0.065, 0.1, 0xe6a23a, 0, 1.69, 0.2),
    // eyes
    ball(0.032, 0x25201e, 0.085, 1.62, 0.235, 1, 1.1, 0.6, 0),
    ball(0.032, 0x25201e, -0.085, 1.62, 0.235, 1, 1.1, 0.6, 0),
    ball(0.04, 0xd49672, 0, 1.54, 0.25, 1.3, 0.8, 0.8, 0),
  ]);
  const torsoMesh = new THREE.Mesh(torso, vertexMat);
  torsoMesh.castShadow = true;
  visual.add(torsoMesh);

  const legGeo = mergeParts([
    boxP(0.19, 0.5, 0.23, 0x2b3948, 0, -0.25, 0),
    boxP(0.22, 0.18, 0.34, 0x46342c, 0, -0.47, 0.05),
  ]);
  const mkLeg = (x) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.58, 0);
    const mesh = new THREE.Mesh(legGeo, vertexMat);
    mesh.castShadow = true;
    pivot.add(mesh);
    visual.add(pivot);
    return pivot;
  };
  const legL = mkLeg(-0.17);
  const legR = mkLeg(0.17);

  const armGeo = () => mergeParts([
    cg(new THREE.CylinderGeometry(0.1, 0.115, 0.36, 5), 0x2f8c88, M(0, -0.18, 0)),
    cg(new THREE.CylinderGeometry(0.085, 0.075, 0.26, 5), 0xe2ab86, M(0, -0.47, 0)),
    boxP(0.18, 0.13, 0.18, 0x6b4a33, 0, -0.61, 0),
  ]);
  const gArm = armGeo();
  const armL = new THREE.Group();
  armL.position.set(-0.43, 1.2, 0);
  const armLMesh = new THREE.Mesh(gArm, vertexMat);
  armLMesh.castShadow = true;
  armL.add(armLMesh);
  armL.rotation.set(0.15, 0, -0.14);
  visual.add(armL);
  const armR = new THREE.Group();
  armR.position.set(0.43, 1.2, 0);
  const armRMesh = new THREE.Mesh(gArm, vertexMat);
  armRMesh.castShadow = true;
  armR.add(armRMesh);
  armR.rotation.set(-0.35, 0, 0.14);
  visual.add(armR);
  const weaponMount = new THREE.Group();
  weaponMount.position.set(0, -0.59, 0.12);
  armR.add(weaponMount);

  root.scale.setScalar(1.12);
  root.userData = { visual, legL, legR, armL, armR, weaponMount, swing: 0, swingDur: 0.26 };
  return root;
}

// ---------- enemies ----------
const ENEMY_GEOS = {};
function enemyGeometrySet(type) {
  if (ENEMY_GEOS[type]) return ENEMY_GEOS[type];
  const def = { shambler: 0x7e9c67, runner: 0xc86c4d, brute: 0x7b6099, spitter: 0x4fa89e, boss: 0x9a4a55 }[type];
  const dark = { shambler: 0x3f4a44, runner: 0x4d3632, brute: 0x3a3048, spitter: 0x334b4b, boss: 0x36262f }[type];
  const cloth = { shambler: 0x9e8a66, runner: 0x8f4032, brute: 0x5e4f72, spitter: 0xb6c768, boss: 0x6e3341 }[type];
  const skin = { shambler: 0x9bb387, runner: 0xd18a68, brute: 0x9577b3, spitter: 0x75b7a8, boss: 0xb85f68 }[type];
  const parts = [];
  const legs = type === 'runner' ? 0.44 : type === 'brute' ? 0.56 : type === 'boss' ? 0.62 : 0.5;
  const hip = legs;
  for (const sx of [-1, 1]) {
    parts.push(boxP(type === 'brute' || type === 'boss' ? 0.25 : 0.19, legs, 0.24, dark, sx * 0.17, legs / 2, 0));
    parts.push(boxP(type === 'brute' || type === 'boss' ? 0.28 : 0.22, 0.16, 0.36, 0x3a2f2c, sx * 0.17, 0.08, 0.06));
  }
  const torsoR = type === 'brute' ? 0.43 : type === 'boss' ? 0.35 : 0.33;
  const torsoH = type === 'runner' ? 0.58 : type === 'brute' ? 0.8 : type === 'boss' ? 0.82 : 0.68;
  const torsoY = hip + torsoH / 2;
  parts.push(cg(new THREE.CylinderGeometry(torsoR * 0.82, torsoR, torsoH, 6), def, M(0, torsoY, 0)));
  parts.push(boxP(torsoR * 1.75, 0.14, torsoR * 1.2, cloth, 0, hip + 0.1, 0));
  parts.push(boxP(torsoR * 0.7, torsoH * 0.36, 0.07, cloth, 0, torsoY + torsoH * 0.16, torsoR * 0.76, 0.08, 0, 0.12));
  // shoulders + arms reaching forward
  const shoulderX = type === 'brute' ? 0.5 : 0.4;
  const armLen = type === 'runner' ? 0.76 : type === 'brute' ? 0.78 : 0.64;
  for (const sx of [-1, 1]) {
    parts.push(cg(new THREE.CylinderGeometry(0.1, 0.125, armLen, 5), skin, M(sx * shoulderX, torsoY + 0.2, 0.16, -0.95, 0, sx * 0.14)));
    parts.push(ball(0.13, skin, sx * (shoulderX + 0.05), torsoY - 0.02, 0.42 + (type === 'runner' ? 0.08 : 0), 1, 0.85, 1.1, 0));
  }
  // head
  const headR = type === 'brute' ? 0.21 : type === 'boss' ? 0.27 : 0.25;
  const headY = torsoY + torsoH / 2 + headR + 0.04;
  parts.push(cg(new THREE.CylinderGeometry(0.1, 0.13, 0.16, 6), skin, M(0, headY - headR - 0.02, 0.02)));
  parts.push(ball(headR, skin, 0, headY, 0.1, 1, 1.05, 0.95, 1));
  parts.push(boxP(headR * 1.15, 0.07, 0.1, 0x3a2626, 0, headY - headR * 0.5, 0.1 + headR * 0.82));
  // torn hair / markings
  parts.push(ball(headR * 0.95, cloth, 0, headY + headR * 0.5, 0.02, 1, 0.5, 1, 0));

  if (type === 'shambler') {
    parts.push(boxP(0.4, 0.3, 0.14, 0x8f7a55, 0.02, torsoY + 0.1, -torsoR * 0.9, 0.12, 0, 0.15));
    parts.push(cg(new THREE.ConeGeometry(0.1, 0.22, 5), 0x6e5a3f, M(0, torsoY + 0.32, 0.26, 0.5, 0, 0)));
  } else if (type === 'runner') {
    for (let i = -1; i <= 1; i++) parts.push(cg(new THREE.ConeGeometry(0.08, 0.42, 5), 0xf0c36a, M(i * 0.13, headY + 0.22, -0.04, -0.35, 0, i * -0.25)));
    parts.push(boxP(0.3, 0.14, 0.5, 0xe3a447, 0.2, torsoY + 0.25, -0.32, 0.3, 0.2, 0.25));
  } else if (type === 'brute') {
    parts.push(boxP(0.48, 0.34, 0.46, 0x4e3c61, -0.5, torsoY + 0.32, 0, 0, 0, 0.15));
    parts.push(boxP(0.48, 0.34, 0.46, 0x4e3c61, 0.5, torsoY + 0.32, 0, 0, 0, -0.15));
    parts.push(boxP(0.58, 0.48, 0.14, 0x4a385d, 0, torsoY + 0.08, torsoR * 0.85));
    for (let i = -1; i <= 1; i++) parts.push(cg(new THREE.ConeGeometry(0.09, 0.32, 4), 0xd9c5a0, M(i * 0.2, torsoY + 0.38, -0.28, -0.45, 0, 0)));
    parts.push(boxP(0.2, 0.12, 0.36, 0x2f2933, 0, torsoY + 0.2, 0.38, 0.05, 0, 0.6));
  } else if (type === 'spitter') {
    parts.push(ball(0.42, 0xa4c968, 0, torsoY - 0.02, -0.28, 1.15, 1.05, 0.95, 1));
    parts.push(ball(0.22, 0xd8e38a, 0.12, torsoY + 0.16, -0.42, 1, 0.9, 0.8, 1));
    parts.push(cg(new THREE.ConeGeometry(0.16, 0.4, 6), 0x2f7d77, M(0, headY + 0.3, 0.02, -0.2, 0, 0)));
    parts.push(ball(0.1, 0xc7f06d, 0, torsoY + 0.25, 0.3, 1.2, 1.2, 0.8, 0));
  } else if (type === 'boss') {
    // crown, pauldrons, cape, glaive, exposed heart
    for (let i = -2; i <= 2; i++) {
      parts.push(cg(new THREE.ConeGeometry(0.07, 0.36 + (i === 0 ? 0.18 : 0), 4), 0xf0c36a, M(i * 0.11, headY + headR + 0.17, 0.08, 0, 0, i * -0.08)));
    }
    parts.push(cg(new THREE.CylinderGeometry(headR * 0.92, headR * 0.98, 0.14, 7), 0xf0c36a, M(0, headY + headR * 0.62, 0.06)));
    parts.push(boxP(0.52, 0.3, 0.5, 0x4b2e3a, -0.52, torsoY + 0.38, 0, 0, 0, 0.18));
    parts.push(boxP(0.52, 0.3, 0.5, 0x4b2e3a, 0.52, torsoY + 0.38, 0, 0, 0, -0.18));
    parts.push(boxP(0.98, 1.5, 0.09, 0x3c2533, 0, torsoY - 0.1, -0.36, 0.12, 0, 0));
    // glaive
    const gx = 0.72;
    parts.push(cg(new THREE.CylinderGeometry(0.045, 0.055, 2.95, 5), 0x3d3439, M(gx, 1.52, 0.28, 0.14, 0, -0.06)));
    parts.push(boxP(0.62, 0.12, 0.26, 0xe2b75e, gx + 0.16, 3.02, 0.46, 0, 0, 0.4));
    parts.push(boxP(0.22, 0.4, 0.1, 0xe2b75e, gx + 0.42, 2.88, 0.46, 0, 0, -0.4));
    parts.push(ball(0.14, 0xffe089, 0, torsoY + 0.05, torsoR * 0.92, 1, 1.15, 0.6, 1));
    parts.push(boxP(0.58, 0.12, 0.16, 0x8e5a2f, 0.72, 1.35, 0.28, 0, 0, 0.3));
  }
  const geo = mergeParts(parts);
  // eyes
  const eyeParts = [
    ball(0.048, 0xffffff, 0.095, headY + 0.02, 0.1 + headR * 0.86, 1.2, 0.8, 0.6, 0),
    ball(0.048, 0xffffff, -0.095, headY + 0.02, 0.1 + headR * 0.86, 1.2, 0.8, 0.6, 0),
  ];
  if (type === 'brute') eyeParts.push(ball(0.06, 0xffffff, 0, torsoY + 0.2, 0.48, 1, 1, 0.6, 0));
  if (type === 'boss') eyeParts.push(ball(0.11, 0xffffff, 0, torsoY + 0.68, 0.08, 1, 0.5, 0.5, 0));
  const eyes = mergeParts(eyeParts);
  ENEMY_GEOS[type] = { geo, eyes, height: headY + headR + 0.35 };
  return ENEMY_GEOS[type];
}

const eyeMats = {};
const hpBackMat = new THREE.MeshBasicMaterial({ color: 0x141b1c, transparent: true, opacity: 0.78, depthTest: false, fog: false });
const hpFillMat = new THREE.MeshBasicMaterial({ color: 0xff6b57, transparent: true, opacity: 0.98, depthTest: false, fog: false });
const hpBossFillMat = new THREE.MeshBasicMaterial({ color: 0xffc44d, transparent: true, opacity: 0.98, depthTest: false, fog: false });
const hpBackGeo = new THREE.PlaneGeometry(1, 1);
const hpFillGeo = new THREE.PlaneGeometry(1, 1);
const hpFillGeoBoss = new THREE.PlaneGeometry(1, 1);

export function buildEnemyModel(type, def) {
  const set = enemyGeometrySet(type);
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  bodyGroup.scale.setScalar(def.scale);
  const body = new THREE.Mesh(set.geo, vertexMat);
  body.castShadow = true;
  bodyGroup.add(body);
  if (!eyeMats[def.eye]) eyeMats[def.eye] = new THREE.MeshBasicMaterial({ color: def.eye });
  const eyes = new THREE.Mesh(set.eyes, eyeMats[def.eye]);
  bodyGroup.add(eyes);
  if (type === 'runner') bodyGroup.rotation.x = 0.16;
  if (type === 'brute') bodyGroup.rotation.x = 0.06;
  root.add(bodyGroup);

  const hp = new THREE.Group();
  const bw = type === 'boss' ? 2.6 : 1.2;
  const back = new THREE.Mesh(hpBackGeo, hpBackMat);
  back.scale.set(bw, type === 'boss' ? 0.2 : 0.14, 1);
  back.renderOrder = 20;
  hp.add(back);
  const fill = new THREE.Mesh(hpFillGeo, type === 'boss' ? hpBossFillMat : hpFillMat);
  fill.scale.set(bw - 0.12, type === 'boss' ? 0.11 : 0.08, 1);
  fill.renderOrder = 21;
  hp.add(fill);
  hp.position.y = set.height * def.scale + 0.18;
  hp.visible = false;
  root.add(hp);

  let aura = null;
  if (type === 'boss') {
    const auraMat = new THREE.MeshBasicMaterial({ color: 0xff5a48, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    aura = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.75, 36), auraMat);
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.06;
    root.add(aura);
  }
  root.userData = { bodyGroup, body, eyes, hp, fill, hpWidth: bw - 0.12, def, type, aura };
  return root;
}

export function updateEnemyHpBar(model, ratio) {
  const u = model.userData;
  const r = Math.max(0, Math.min(1, ratio));
  u.fill.scale.x = u.hpWidth * r;
  u.fill.position.x = -(u.hpWidth * (1 - r)) / 2;
}

// ---------- Barnaba, the old fisherman ----------
export function buildBarnabaModel() {
  const parts = [
    boxP(0.2, 0.52, 0.24, 0x344956, -0.16, 0.3, 0),
    boxP(0.2, 0.52, 0.24, 0x344956, 0.16, 0.3, 0),
    boxP(0.24, 0.17, 0.36, 0x3a3029, -0.16, 0.085, 0.05),
    boxP(0.24, 0.17, 0.36, 0x3a3029, 0.16, 0.085, 0.05),
    // yellow raincoat
    cg(new THREE.CylinderGeometry(0.34, 0.5, 1.05, 7), 0xdca23c, M(0, 0.98, 0)),
    cg(new THREE.CylinderGeometry(0.5, 0.52, 0.16, 7), 0xbd8227, M(0, 0.52, 0)),
    boxP(0.1, 1.0, 0.08, 0xa87624, 0, 0.98, 0.39, 0.03, 0, 0),
    // buttons
    ball(0.035, 0x463c2e, 0.09, 1.16, 0.42, 1, 1, 0.5, 0),
    ball(0.035, 0x463c2e, 0.09, 0.9, 0.45, 1, 1, 0.5, 0),
    ball(0.035, 0x463c2e, 0.09, 0.65, 0.44, 1, 1, 0.5, 0),
    // arms
    cg(new THREE.CylinderGeometry(0.1, 0.12, 0.6, 5), 0xdca23c, M(-0.44, 1.05, 0.1, -0.5, 0, -0.22)),
    ball(0.095, 0xe2ae88, -0.49, 0.78, 0.36, 1, 1, 1, 0),
    cg(new THREE.CylinderGeometry(0.1, 0.12, 0.6, 5), 0xdca23c, M(0.44, 1.05, 0.12, -0.75, 0, 0.2)),
    ball(0.095, 0xe2ae88, 0.52, 0.8, 0.45, 1, 1, 1, 0),
    // head, beard, hair
    ball(0.25, 0xe6b189, 0, 1.68, 0.04, 1, 1.05, 0.95, 1),
    ball(0.2, 0xe9e3d6, 0, 1.5, 0.23, 1.1, 1.15, 0.72, 1),
    boxP(0.22, 0.07, 0.1, 0xe9e3d6, 0, 1.7, 0.29),
    // captain's cap
    cg(new THREE.CylinderGeometry(0.42, 0.44, 0.08, 8), 0x2d4852, M(0, 1.92, 0.04, 0.12, 0, 0)),
    cg(new THREE.CylinderGeometry(0.26, 0.3, 0.2, 8), 0x345a66, M(0, 2.04, 0, 0.08, 0, 0)),
    boxP(0.16, 0.08, 0.04, 0xf0c35c, 0, 2.06, 0.27),
    boxP(0.05, 0.04, 0.04, 0xf0c35c, 0.08, 1.94, 0.42),
    // eyes
    ball(0.03, 0x2a2422, 0.085, 1.72, 0.26, 1, 1, 0.6, 0),
    ball(0.03, 0x2a2422, -0.085, 1.72, 0.26, 1, 1, 0.6, 0),
    // fishing rod
    cg(new THREE.CylinderGeometry(0.018, 0.03, 2.3, 5), 0x8b6a45, M(0.62, 1.55, 0.35, 0.55, 0, -0.35)),
    // boots
  ];
  const mesh = new THREE.Mesh(mergeParts(parts), vertexMat);
  mesh.castShadow = true;
  const root = new THREE.Group();
  root.add(mesh);
  root.userData = { mesh };
  return root;
}
