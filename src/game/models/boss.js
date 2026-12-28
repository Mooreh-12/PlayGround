import * as THREE from 'three';
import { G, mat, part, group as makeGroup, glowSprite, tapered } from './shared.js';
import { runeCircleTexture } from '../textures.js';

function boneBetween(parent, p1, p2, r, material) {
  const a = new THREE.Vector3(p1[0], p1[1], p1[2]);
  const b = new THREE.Vector3(p2[0], p2[1], p2[2]);
  const d = b.clone().sub(a);
  const len = d.length();
  const m = part(parent, G.cyl6, material);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.scale.set(r, len, r);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return m;
}

function membraneGeometry(tris) {
  const pos = [];
  for (const tri of tris) for (const p of tri) pos.push(p[0], p[1], p[2]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

function buildWing(sx, obsidian, boneMat, membraneMat) {
  const wing = new THREE.Group();
  const P0 = [0, 0, 0];
  const P1 = [sx * 1.55, 0.95, -0.08];
  const P2 = [sx * 3.35, 0.72, -0.28];
  const F1 = [sx * 5.35, 1.38, -0.62];
  const F2 = [sx * 5.05, 0.08, -0.32];
  const F3 = [sx * 4.42, -1.16, 0.02];
  const F4 = [sx * 3.38, -1.92, 0.36];
  const anchor = [sx * 0.4, -1.05, -0.18];
  boneBetween(wing, P0, P1, 0.16, boneMat);
  boneBetween(wing, P1, P2, 0.13, boneMat);
  boneBetween(wing, P2, F1, 0.085, obsidian);
  boneBetween(wing, P2, F2, 0.075, obsidian);
  boneBetween(wing, P2, F3, 0.07, obsidian);
  boneBetween(wing, P2, F4, 0.065, obsidian);
  boneBetween(wing, P0, anchor, 0.09, boneMat);
  // pazur na zgięciu
  part(wing, G.cone, boneMat, [P2[0], P2[1] + 0.12, P2[2] + 0.34], [0.1, 0.55, 0.1], [Math.PI / 2, 0, 0]);
  // błona
  const tris = [
    [P2, F1, F2], [P2, F2, F3], [P2, F3, F4], [P2, F4, anchor], [P2, anchor, P0],
  ];
  const mem = new THREE.Mesh(membraneGeometry(tris), membraneMat);
  mem.castShadow = true;
  wing.add(mem);
  // żyłki na błonie
  boneBetween(wing, P2, [sx * 4.15, -0.55, -0.05], 0.035, boneMat);
  boneBetween(wing, P2, [sx * 3.85, -1.35, 0.12], 0.032, boneMat);
  return wing;
}

export function createBossModel() {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);

  const obsidian = mat(0x241b33, { rough: 0.42, metal: 0.38, emissive: 0x2a0e1c, emissiveIntensity: 0.35 });
  const obsidianLight = mat(0x3a2c4d, { rough: 0.5, metal: 0.3 });
  const belly = mat(0x4b2a32, { rough: 0.75, metal: 0.1 });
  const boneMat = mat(0x5a4750, { rough: 0.6, metal: 0.2 });
  const ivory = mat(0xe8dcc0, { rough: 0.55 });
  const hornMat = mat(0x17121e, { rough: 0.4, metal: 0.3 });
  const lava = mat(0xff6b2c, { emissive: 0xff4a12, emissiveIntensity: 2.8, rough: 0.3 });
  const lavaYellow = mat(0xffc14d, { emissive: 0xff9a2a, emissiveIntensity: 3.0, rough: 0.3 });
  const eyeMat = mat(0xffc54f, { emissive: 0xff8a1f, emissiveIntensity: 3.4, rough: 0.2 });
  const membraneMat = mat(0x5b2638, { rough: 0.85, side: THREE.DoubleSide, transparent: true, opacity: 0.93, emissive: 0x3a0c1d, emissiveIntensity: 0.45 });

  // ---- tułów ----
  const body = makeGroup(rig, [0, 3.35, 0]);
  part(body, G.sphere, obsidian, [0, 0, 0], [1.55, 1.36, 2.35]);
  part(body, G.sphere, obsidianLight, [0, 0.52, -0.2], [1.15, 0.82, 1.95]);
  part(body, G.sphere, belly, [0, -0.32, 0.2], [1.22, 1.02, 1.85]);
  // płyty brzuszne
  for (let i = 0; i < 4; i++) {
    part(body, G.box, obsidianLight, [0, -0.65 - i * 0.06, 1.0 - i * 0.48], [1.25 - i * 0.14, 0.11, 0.42 - i * 0.02], [0.25, 0, 0], false);
  }
  // pęknięcia lawy na klatce
  const crackDefs = [
    [[0.05, 0.2, 1.72], [0.14, 0.75, 0.09], 0.35],
    [[-0.38, 0.08, 1.63], [0.12, 0.5, 0.09], -0.55],
    [[0.44, -0.04, 1.54], [0.11, 0.42, 0.09], 0.62],
    [[-0.2, -0.38, 1.8], [0.12, 0.4, 0.09], -0.25],
  ];
  for (const [pos, sc, rz] of crackDefs) part(body, G.box, lava, pos, sc, [0.15, 0, rz], false).material = lava;
  const core = part(body, G.sphere, lavaYellow, [0, -0.02, 1.65], [0.32, 0.42, 0.22], [0, 0, 0], false);
  const coreGlow = glowSprite(body, '#ff6a2a', [0, 0, 1.85], 2.6, 0.55);
  glowSprite(body, '#ff8d3f', [0, -0.3, 1.9], 1.1, 0.45);

  // kolce na grzbiecie
  for (let i = 0; i < 7; i++) {
    const z = 1.7 - i * 0.58;
    const y = 1.22 + Math.sin((i / 6) * Math.PI) * 0.35 - Math.abs(i - 2) * 0.04;
    part(body, G.cone, hornMat, [0, y + 0.2, z], [0.23 - i * 0.012, 0.82 - Math.abs(i - 2.5) * 0.06, 0.23], [-0.42, 0, 0]);
    part(body, G.cone, lava, [0, y + 0.52, z - 0.22], [0.075, 0.22, 0.075], [-0.42, 0, 0], false);
  }
  // łuski / płyty na bokach
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      part(body, G.ico, obsidianLight, [sx * 1.32, 0.3 - i * 0.28, 0.7 - i * 0.8], [0.44, 0.5, 0.64], [0.1, 0, sx * 0.25]);
    }
  }

  // ---- szyja ----
  const neck = makeGroup(body, [0, 0.55, 1.35]);
  part(neck, G.sphere, obsidian, [0, 0.25, 0.15], [0.8, 0.78, 0.82]);
  part(neck, G.sphere, obsidian, [0, 0.82, 0.58], [0.67, 0.67, 0.7]);
  part(neck, G.sphere, obsidian, [0, 1.34, 0.98], [0.57, 0.58, 0.6]);
  part(neck, G.sphere, obsidian, [0, 1.72, 1.42], [0.5, 0.5, 0.53]);
  for (let i = 0; i < 4; i++) part(neck, G.box, belly, [0, 0.02 + i * 0.42, 0.64 + i * 0.36], [0.58 - i * 0.05, 0.13, 0.56], [0.6, 0, 0], false);
  for (let i = 0; i < 3; i++) part(neck, G.cone, hornMat, [0, 0.94 + i * 0.38, 0.08 + i * 0.34], [0.16, 0.55, 0.16], [-0.6, 0, 0]);

  // ---- głowa ----
  const head = makeGroup(neck, [0, 1.88, 1.92], [0.12, 0, 0]);
  part(head, G.sphere, obsidian, [0, 0, 0], [0.64, 0.54, 0.8]);
  part(head, G.box, obsidian, [0, -0.08, 0.72], [0.7, 0.37, 0.82], [0.08, 0, 0]);
  part(head, G.box, obsidianLight, [0, 0.1, 0.58], [0.62, 0.13, 0.65], [0.25, 0, 0]);
  part(head, G.sphereLow, hornMat, [0.24, 0.0, 1.1], [0.075, 0.05, 0.06]);
  part(head, G.sphereLow, hornMat, [-0.24, 0.0, 1.1], [0.075, 0.05, 0.06]);
  // oczy
  for (const sx of [-1, 1]) {
    part(head, G.sphereLow, eyeMat, [sx * 0.4, 0.15, 0.47], [0.115, 0.085, 0.08], [0, 0, 0], false);
    part(head, G.box, hornMat, [sx * 0.4, 0.15, 0.55], [0.035, 0.12, 0.03], [0, 0, 0.1 * sx], false);
    part(head, G.box, obsidian, [sx * 0.38, 0.3, 0.44], [0.32, 0.11, 0.18], [0.25, 0, sx * -0.25]);
    glowSprite(head, '#ff9a2a', [sx * 0.42, 0.16, 0.56], 0.7, 0.65);
  }
  // rogi
  for (const sx of [-1, 1]) {
    const h1 = part(head, G.cone, hornMat, [sx * 0.46, 0.52, -0.18], [0.19, 1.1, 0.19], [-0.92, 0, sx * -0.3]);
    const h2 = part(head, G.cone, hornMat, [sx * 0.66, 0.34, -0.38], [0.13, 0.72, 0.13], [-1.12, 0, sx * -0.78]);
    part(head, G.cone, obsidianLight, [sx * 0.54, 0.26, 0.02], [0.11, 0.42, 0.11], [-0.9, 0, sx * -0.9]);
    // kolce na policzkach
    part(head, G.cone, hornMat, [sx * 0.58, -0.14, 0.18], [0.09, 0.36, 0.09], [0, 0, sx * -1.35]);
  }
  // zęby górne
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const z = 0.45 + i * 0.2;
      const y = -0.27 + (i === 2 ? 0.02 : 0) - (i === 3 ? 0.02 : 0);
      part(head, G.cone, ivory, [sx * (0.31 - i * 0.028), y - 0.08, z], [0.06, 0.25 - (i === 0 ? 0.08 : 0), 0.06], [Math.PI, 0, 0]);
    }
  }
  // żuchwa
  const jaw = makeGroup(head, [0, -0.27, 0.28]);
  part(jaw, G.box, obsidianLight, [0, -0.04, 0.42], [0.64, 0.19, 0.92]);
  part(jaw, G.box, belly, [0, -0.13, 0.4], [0.46, 0.07, 0.7], [0, 0, 0], false);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) part(jaw, G.cone, ivory, [sx * (0.27 - i * 0.03), 0.09, 0.5 + i * 0.2], [0.05, 0.2, 0.05]);
    part(jaw, G.cone, ivory, [sx * 0.26, 0.05, 0.86], [0.07, 0.3, 0.07], [0, 0, sx * -0.2]);
  }
  glowSprite(jaw, '#ff7a2a', [0, 0.05, 0.55], 1.3, 0.35);

  // ---- skrzydła ----
  const wingR = buildWing(1, obsidian, boneMat, membraneMat);
  wingR.position.set(1.05, 4.25, -0.35);
  rig.add(wingR);
  const wingL = buildWing(-1, obsidian, boneMat, membraneMat);
  wingL.position.set(-1.05, 4.25, -0.35);
  rig.add(wingL);

  // ---- ogon ----
  const tail = makeGroup(rig, [0, 3.1, -1.7]);
  const tailPts = [
    [0, 0, 0, 0.74], [0, -0.25, -1.1, 0.62], [0, -0.62, -2.2, 0.52], [0, -1.05, -3.2, 0.42],
    [0, -1.52, -4.05, 0.33], [0, -1.95, -4.75, 0.25], [0, -2.3, -5.3, 0.16],
  ];
  for (const [x, y, z, r] of tailPts) part(tail, G.sphere, obsidian, [x, y, z], [r, r * 0.95, r * 1.22]);
  for (let i = 0; i < 5; i++) {
    const [x, y, z, r] = tailPts[i + 1];
    part(tail, G.cone, hornMat, [x, y + r + 0.18, z + 0.1], [0.13, 0.52 - i * 0.05, 0.13], [-0.55, 0, 0]);
  }
  // ostrze na końcu ogona
  part(tail, G.cone, hornMat, [0, -2.42, -5.85], [0.26, 0.95, 0.3], [-1.95, 0, 0]);
  part(tail, G.cone, lava, [0, -2.3, -5.52], [0.1, 0.46, 0.1], [-1.95, 0, 0], false);

  // ---- nogi ----
  const legs = [];
  for (const [sx, z, front] of [[-1, 1.15, true], [1, 1.15, true], [-1, -1.15, false], [1, -1.15, false]]) {
    const leg = makeGroup(rig, [sx * 0.98, 2.55, z]);
    part(leg, G.sphere, obsidian, [sx * 0.14, -0.32, 0.12], [0.62, 0.82, 0.72]);
    part(leg, G.cyl6, obsidianLight, [sx * 0.24, -1.08, z > 0 ? 0.25 : -0.12], [0.38, 1.25, 0.4], [z > 0 ? 0.28 : 0.05, 0, sx * 0.14]);
    part(leg, G.sphere, obsidian, [sx * 0.28, -1.92, z > 0 ? 0.5 : 0.0], [0.55, 0.36, 0.72]);
    for (let k = -1; k <= 1; k++) {
      part(leg, G.cone, ivory, [sx * 0.28 + k * 0.24, -2.12, (z > 0 ? 0.5 : 0.0) + 0.62], [0.085, 0.42, 0.085], [1.25, 0, 0]);
    }
    legs.push(leg);
  }

  // ---- aura i krąg ----
  const aura = glowSprite(rig, '#ff5a25', [0, 3.4, 0.4], 8.5, 0.16);
  const circleMat = new THREE.MeshBasicMaterial({ map: runeCircleTexture('#ff7a45'), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const circle = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), circleMat);
  circle.rotation.x = -Math.PI / 2;
  circle.position.y = 0.07;
  root.add(circle);

  const m = {
    root, rig, body, neck, head, jaw, wingL, wingR, tail, legs, core, coreGlow, aura, circle, circleMat,
    kind: 'boss', height: 7.7, radius: 2.45, phase: Math.random() * 6.28, attack: 0, attackDur: 0.9, hit: 0,
    playAttack(dur = 0.9) { this.attack = dur; this.attackDur = dur; },
    playHit() { this.hit = 0.22; },
  };
  m.update = function (dt, time, moving) {
    const t = time + this.phase;
    this.rig.position.y = Math.sin(t * 1.15) * 0.085;
    this.tail.rotation.y = Math.sin(t * 1.0) * 0.16;
    this.tail.rotation.x = Math.sin(t * 0.7) * 0.04;
    this.body.rotation.z = Math.sin(t * 0.8) * 0.02;
    // skrzydła — leniwy oddech
    let flare = 0;
    this.head.rotation.x = 0.12 + Math.sin(t * 0.9) * 0.04;
    this.head.rotation.y = Math.sin(t * 0.55) * 0.12;
    this.jaw.rotation.x = 0.04 + Math.sin(t * 1.4) * 0.03;
    this.circle.rotation.z += dt * 0.12;
    this.circleMat.opacity = 0.42 + Math.sin(t * 2.0) * 0.12;
    this.aura.material.opacity = 0.13 + Math.sin(t * 2.2) * 0.035;
    this.coreGlow.material.opacity = 0.45 + Math.sin(t * 3.1) * 0.12;
    let rigRX = 0, rigRZ = 0, rigZ = 0;
    if (this.attack > 0) {
      this.attack -= dt;
      const p = 1 - Math.max(0, this.attack) / this.attackDur;
      if (p < 0.38) {
        const q = p / 0.38, e = q * q;
        rigRX = -0.2 * e; rigZ = 0.1 * e; flare = e;
        this.head.rotation.x = 0.12 - 0.38 * e;
        this.jaw.rotation.x = 0.04 + 0.18 * e;
      } else if (p < 0.68) {
        const q = (p - 0.38) / 0.3;
        rigRX = -0.2 + 0.42 * q; rigZ = 0.1 - 0.4 * q; flare = 1 - q * 0.3;
        this.head.rotation.x = -0.26 + 0.62 * q;
        this.jaw.rotation.x = 0.22 + 0.42 * Math.sin(q * Math.PI);
      } else {
        const q = (p - 0.68) / 0.32, e = 1 - q * q * (3 - 2 * q);
        rigRX = 0.22 * e; rigZ = -0.3 * e; flare = 0.7 * e;
        this.head.rotation.x = 0.12 + 0.36 * e;
        this.jaw.rotation.x = 0.1 + 0.04 * e;
      }
    }
    if (this.attack <= 0) { this.head.rotation.x = 0.12 + Math.sin(t * 0.9) * 0.04; this.jaw.rotation.x = 0.04 + Math.sin(t * 1.4) * 0.03; }
    this.wingR.rotation.z = 0.12 + Math.sin(t * 1.6) * 0.11 + flare * 0.55;
    this.wingL.rotation.z = -0.12 - Math.sin(t * 1.6) * 0.11 - flare * 0.55;
    this.wingR.rotation.x = -0.1 - flare * 0.32;
    this.wingL.rotation.x = -0.1 - flare * 0.32;
    if (this.hit > 0) { this.hit -= dt; rigRZ += Math.sin((this.hit / 0.22) * Math.PI) * 0.04; }
    this.rig.rotation.x = rigRX;
    this.rig.rotation.z = rigRZ;
    this.rig.position.z = rigZ;
    this.body.scale.setScalar(1 + Math.sin(t * 2.1) * 0.012);
  };
  return m;
}
