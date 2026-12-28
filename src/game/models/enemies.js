import * as THREE from 'three';
import { G, mat, part, group as makeGroup, glowSprite, tapered, pulse, setShadows } from './shared.js';
import { glowTexture, runeCircleTexture } from '../textures.js';
import { createBossModel } from './boss.js';

function initEnemy(model, attackDur = 0.45) {
  model.phase = Math.random() * 6.28;
  model.attack = 0;
  model.attackDur = attackDur;
  model.hit = 0;
  model.playAttack = function (dur = attackDur) { this.attack = dur; this.attackDur = dur; };
  model.playHit = function () { this.hit = 0.22; };
  return model;
}

function legPivot(parent, x, y, z, r, len, material, pawMat) {
  const g = makeGroup(parent, [x, y, z]);
  part(g, G.cyl, material, [0, -len / 2, 0], [r, len, r]);
  if (pawMat) part(g, G.box, pawMat, [0, -len + 0.04, 0.07], [r * 2.6, 0.16, r * 3.1]);
  return g;
}

// ---------------------------------------------------------------------------
// WILK
// ---------------------------------------------------------------------------
function createWolf() {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const fur = mat(0x5d626b, { rough: 0.95 });
  const furDark = mat(0x3c4048, { rough: 0.95 });
  const furLight = mat(0x8d929a, { rough: 0.95 });
  const dark = mat(0x1b1d21, { rough: 0.7 });
  const eye = mat(0xffb347, { emissive: 0xff8a2a, emissiveIntensity: 2.2, rough: 0.3 });

  part(rig, G.sphere, fur, [0, 1.02, -0.08], [0.5, 0.47, 0.86]);
  part(rig, G.sphere, furLight, [0, 0.98, 0.48], [0.52, 0.52, 0.5]);
  part(rig, G.sphere, furLight, [0, 0.88, 0.15], [0.42, 0.3, 0.7]);
  // sierść na karku
  for (let i = 0; i < 4; i++) part(rig, G.cone, furDark, [0, 1.45 - i * 0.06, 0.35 - i * 0.22], [0.13, 0.34, 0.13], [-0.35, 0, 0]);
  // głowa
  const head = makeGroup(rig, [0, 1.24, 0.86]);
  part(head, G.sphere, fur, [0, 0, 0], [0.33, 0.3, 0.35]);
  part(head, G.box, furLight, [0, -0.05, 0.32], [0.23, 0.2, 0.32]);
  part(head, G.sphereLow, dark, [0, -0.03, 0.5], [0.075, 0.07, 0.06]);
  part(head, G.box, dark, [0, -0.14, 0.35], [0.24, 0.045, 0.27]);
  for (const x of [-0.18, 0.18]) {
    part(head, G.cone, furDark, [x, 0.3, -0.04], [0.105, 0.3, 0.085], [-0.15, 0, x > 0 ? -0.16 : 0.16]);
    part(head, G.sphereLow, eye, [x * 0.85, 0.06, 0.3], [0.06, 0.048, 0.035], [0, 0, 0], false);
    part(head, G.box, dark, [x * 0.85, 0.06, 0.33], [0.022, 0.065, 0.02], [0, 0, 0], false);
    // kły
    part(head, G.cone, mat(0xeee6d2), [x * 0.55, -0.14, 0.43], [0.03, 0.1, 0.03], [Math.PI, 0, 0], false);
  }
  // łapy
  const legs = [
    legPivot(rig, 0.3, 0.74, 0.46, 0.085, 0.66, fur, furDark),
    legPivot(rig, -0.3, 0.74, 0.46, 0.085, 0.66, fur, furDark),
    legPivot(rig, 0.3, 0.74, -0.52, 0.095, 0.66, furDark, furDark),
    legPivot(rig, -0.3, 0.74, -0.52, 0.095, 0.66, furDark, furDark),
  ];
  // ogon
  const tail = makeGroup(rig, [0, 1.22, -0.92], [0.7, 0, 0]);
  part(tail, G.cyl, fur, [0, 0.25, 0], [0.11, 0.62, 0.1]);
  part(tail, G.cone, furLight, [0, 0.62, 0], [0.1, 0.3, 0.09]);
  const m = { root, rig, head, tail, legs, kind: 'wolf', height: 2.15, radius: 0.88 };
  initEnemy(m, 0.42);
  m.update = function (dt, time, moving) {
    if (moving) this.phase += dt * 8.2;
    const s = Math.sin(this.phase), c = Math.cos(this.phase);
    const mf = moving ? 1 : 0;
    this.legs[0].rotation.x = s * 0.58 * mf;
    this.legs[1].rotation.x = -s * 0.58 * mf;
    this.legs[2].rotation.x = -s * 0.58 * mf;
    this.legs[3].rotation.x = s * 0.58 * mf;
    this.rig.position.y = moving ? Math.abs(Math.cos(this.phase)) * 0.07 : Math.sin(time * 1.8 + this.phase) * 0.015;
    this.tail.rotation.z = Math.sin(time * 4 + this.phase) * 0.35;
    this.tail.rotation.x = 0.7 + Math.sin(time * 2.2) * 0.12;
    this.head.rotation.x = moving ? Math.sin(time * 5) * 0.04 : Math.sin(time * 1.3 + this.phase) * 0.05;
    let lunge = 0, tilt = 0;
    if (this.attack > 0) {
      this.attack -= dt;
      const p = 1 - Math.max(0, this.attack) / this.attackDur;
      lunge = Math.sin(p * Math.PI);
      this.rig.position.z = lunge * 0.42;
      this.rig.rotation.x = -lunge * 0.12;
      this.head.rotation.x = -lunge * 0.35;
      if (this.attack <= 0) { this.rig.position.z = 0; this.rig.rotation.x = 0; }
    }
    if (this.hit > 0) {
      this.hit -= dt;
      tilt = Math.sin((this.hit / 0.22) * Math.PI) * 0.13;
      this.rig.rotation.z = tilt;
    } else if (this.attack <= 0) this.rig.rotation.z = 0;
  };
  return m;
}

// ---------------------------------------------------------------------------
// DZIK
// ---------------------------------------------------------------------------
function createBoar() {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const hide = mat(0x5d4030, { rough: 0.95 });
  const hideDark = mat(0x3b281e, { rough: 0.95 });
  const hideLight = mat(0x86604a, { rough: 0.95 });
  const ivory = mat(0xf0e3c2, { rough: 0.5 });
  const dark = mat(0x1b1512);
  const eye = mat(0xff7a3c, { emissive: 0xff5a1f, emissiveIntensity: 2.0 });

  part(rig, G.sphere, hide, [0, 1.02, -0.05], [0.66, 0.64, 1.02]);
  part(rig, G.sphere, hideLight, [0, 0.98, 0.58], [0.62, 0.6, 0.5]);
  part(rig, tapered(0.25, 0.55, 0.7, 6), hideDark, [0, 1.47, -0.08], [1, 1, 0.55], [Math.PI / 2, 0, 0]);
  // kolce na grzbiecie
  for (let i = 0; i < 6; i++) {
    const z = 0.68 - i * 0.27;
    part(rig, G.cone, hideDark, [0, 1.58 + Math.sin(i) * 0.03, z], [0.11, 0.34 - i * 0.022, 0.1], [-0.3, 0, 0]);
  }
  const head = makeGroup(rig, [0, 1.07, 1.02]);
  part(head, G.sphere, hide, [0, 0, 0], [0.46, 0.44, 0.46]);
  part(head, G.cyl, hideLight, [0, -0.08, 0.42], [0.24, 0.27, 0.24], [Math.PI / 2, 0, 0]);
  part(head, G.cyl, hideDark, [0, -0.08, 0.57], [0.16, 0.035, 0.16], [Math.PI / 2, 0, 0]);
  for (const x of [-0.3, 0.3]) {
    part(head, G.cone, ivory, [x, 0.08, 0.34], [0.07, 0.4, 0.07], [-0.9, 0, x > 0 ? -0.45 : 0.45]);
    part(head, G.sphereLow, eye, [x * 0.55, 0.16, 0.37], [0.058, 0.05, 0.04], [0, 0, 0], false);
    // uszy
    part(head, G.cone, hideDark, [x * 0.9, 0.38, -0.05], [0.13, 0.25, 0.08], [-0.3, 0, x > 0 ? -0.35 : 0.35]);
  }
  part(head, G.box, dark, [0, -0.2, 0.42], [0.24, 0.05, 0.18]);
  const legs = [
    legPivot(rig, 0.4, 0.62, 0.55, 0.12, 0.58, hideDark, dark),
    legPivot(rig, -0.4, 0.62, 0.55, 0.12, 0.58, hideDark, dark),
    legPivot(rig, 0.4, 0.62, -0.58, 0.125, 0.58, hideDark, dark),
    legPivot(rig, -0.4, 0.62, -0.58, 0.125, 0.58, hideDark, dark),
  ];
  const tail = makeGroup(rig, [0, 1.2, -1.05], [0.5, 0, 0]);
  part(tail, G.cyl, hideDark, [0, 0.12, 0], [0.045, 0.3, 0.045]);
  part(tail, G.cone, hideDark, [0, 0.32, 0], [0.075, 0.2, 0.075]);
  const m = { root, rig, head, tail, legs, kind: 'boar', height: 2.3, radius: 1.02 };
  initEnemy(m, 0.5);
  m.update = function (dt, time, moving) {
    if (moving) this.phase += dt * 7.0;
    const s = Math.sin(this.phase), mf = moving ? 1 : 0;
    this.legs[0].rotation.x = s * 0.5 * mf; this.legs[1].rotation.x = -s * 0.5 * mf;
    this.legs[2].rotation.x = -s * 0.5 * mf; this.legs[3].rotation.x = s * 0.5 * mf;
    this.rig.position.y = moving ? Math.abs(Math.cos(this.phase)) * 0.055 : Math.sin(time * 1.6 + this.phase) * 0.015;
    this.tail.rotation.z = Math.sin(time * 5 + this.phase) * 0.45;
    this.head.rotation.x = moving ? Math.sin(time * 4.5) * 0.03 : Math.sin(time * 1.1 + this.phase) * 0.04;
    if (this.attack > 0) {
      this.attack -= dt;
      const p = 1 - Math.max(0, this.attack) / this.attackDur;
      const l = Math.sin(p * Math.PI);
      this.rig.position.z = l * 0.42;
      this.head.rotation.x = l * 0.55;
      if (this.attack <= 0) { this.rig.position.z = 0; this.head.rotation.x = 0; }
    }
    if (this.hit > 0) { this.hit -= dt; this.rig.rotation.z = Math.sin((this.hit / 0.22) * Math.PI) * 0.1; } else this.rig.rotation.z = 0;
  };
  return m;
}

// ---------------------------------------------------------------------------
// GOBLIN
// ---------------------------------------------------------------------------
function createGoblin() {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const skin = mat(0x719d4c, { rough: 0.9 });
  const skinDark = mat(0x4f7637, { rough: 0.92 });
  const leather = mat(0x5c3c27, { rough: 0.92 });
  const cloth = mat(0x7c3d2c, { rough: 0.94 });
  const wood = mat(0x5a3c25, { rough: 0.9 });
  const ivory = mat(0xece2c8);
  const dark = mat(0x161410);
  const eye = mat(0xffd34e, { emissive: 0xffb21f, emissiveIntensity: 2.0 });

  const legR = legPivot(rig, 0.17, 0.66, 0, 0.095, 0.6, skinDark, dark);
  const legL = legPivot(rig, -0.17, 0.66, 0, 0.095, 0.6, skinDark, dark);
  part(rig, G.sphere, leather, [0, 0.66, 0], [0.3, 0.2, 0.24]);
  part(rig, tapered(0.22, 0.3, 0.2, 6), cloth, [0, 0.52, 0], [1, 1, 0.8]);
  const body = makeGroup(rig, [0, 0.82, 0.02]);
  part(body, G.sphere, leather, [0, 0.24, 0], [0.38, 0.4, 0.3]);
  part(body, G.box, skin, [0, 0.42, 0.21], [0.34, 0.24, 0.12]);
  part(body, G.cyl, cloth, [0, 0.02, 0], [0.31, 0.08, 0.26]);
  // głowa
  const head = makeGroup(body, [0, 0.8, 0.04]);
  part(head, G.sphere, skin, [0, 0, 0], [0.3, 0.28, 0.28]);
  for (const x of [-0.36, 0.36]) {
    part(head, G.cone, skin, [x, 0.08, -0.02], [0.11, 0.34, 0.055], [0, 0, x > 0 ? -1.25 : 1.25]);
  }
  part(head, G.cone, skinDark, [0, -0.04, 0.3], [0.055, 0.2, 0.06], [1.45, 0, 0], false);
  for (const x of [-0.115, 0.115]) {
    part(head, G.sphereLow, eye, [x, 0.055, 0.245], [0.07, 0.055, 0.04], [0, 0, 0], false);
    part(head, G.box, dark, [x, 0.055, 0.275], [0.024, 0.07, 0.02], [0, 0, 0], false);
    part(head, G.box, cloth, [x, 0.14, 0.235], [0.13, 0.035, 0.04], [0, 0, x > 0 ? 0.3 : -0.3], false);
  }
  part(head, G.box, dark, [0, -0.13, 0.25], [0.21, 0.06, 0.05], [0, 0, 0], false);
  for (const x of [-0.075, 0.075]) part(head, G.cone, ivory, [x, -0.11, 0.275], [0.025, 0.085, 0.025], [0, 0, x > 0 ? -0.2 : 0.2], false);
  // ramiona
  const armR = makeGroup(body, [0.36, 0.46, 0]);
  const armL = makeGroup(body, [-0.36, 0.46, 0]);
  for (const arm of [armR, armL]) {
    part(arm, G.cyl, skinDark, [0, -0.24, 0], [0.085, 0.48, 0.085]);
    part(arm, G.cyl, leather, [0, -0.32, 0], [0.095, 0.12, 0.095]);
    part(arm, G.sphereLow, skin, [0, -0.52, 0], [0.105, 0.105, 0.1]);
    part(arm, G.cone, skin, [0.08, -0.56, 0.02], [0.03, 0.13, 0.03], [0, 0, -2.1], false);
    part(arm, G.cone, skin, [-0.08, -0.56, 0.02], [0.03, 0.13, 0.03], [0, 0, 2.1], false);
  }
  // maczuga w prawej dłoni
  const club = makeGroup(armR, [0, -0.56, 0], [-0.25, 0, 0]);
  part(club, G.cyl, wood, [0, -0.35, 0], [0.06, 0.9, 0.065]);
  part(club, G.ico, wood, [0, -0.82, 0], [0.17, 0.22, 0.17]);
  part(club, G.cone, wood, [0, -0.99, 0], [0.07, 0.2, 0.07], [Math.PI, 0, 0]);
  part(club, G.cone, wood, [0.15, -0.8, 0], [0.055, 0.18, 0.055], [0, 0, -1.2]);
  part(club, G.cyl, cloth, [0, -0.04, 0], [0.072, 0.08, 0.072]);
  // worek / zawieszka
  part(body, G.cyl, cloth, [0.18, 0.34, 0.2], [0.04, 0.6, 0.04], [0, 0, -0.7], false);

  const m = { root, rig, body, head, armR, armL, legR, legL, weapon: club, kind: 'goblin', height: 1.95, radius: 0.78 };
  initEnemy(m, 0.5);
  m.update = function (dt, time, moving) {
    if (moving) this.phase += dt * 9.5;
    const s = Math.sin(this.phase), mf = moving ? 1 : 0;
    this.legR.rotation.x = s * 0.68 * mf; this.legL.rotation.x = -s * 0.68 * mf;
    let armRx = -0.3 + s * 0.35 * mf, armLx = 0.1 - s * 0.4 * mf;
    let bodyX = moving ? 0.14 : 0.04 + Math.sin(time * 1.7 + this.phase) * 0.03;
    let bodyY = moving ? s * 0.1 * mf : Math.sin(time * 0.9 + this.phase) * 0.08;
    this.rig.position.y = moving ? Math.abs(Math.cos(this.phase)) * 0.06 : Math.sin(time * 2 + this.phase) * 0.012;
    let hitTilt = 0;
    if (this.attack > 0) {
      this.attack -= dt;
      const p = 1 - Math.max(0, this.attack) / this.attackDur;
      if (p < 0.4) { const q = p / 0.4; armRx = -0.3 - q * 2.1; bodyY = -0.4 * q; }
      else { const q = (p - 0.4) / 0.6, e = 1 - Math.pow(1 - q, 2.2); armRx = -2.4 + e * 2.2; bodyY = -0.4 + e * 0.95; bodyX += 0.15 * e; }
      this.rig.position.z = Math.sin(p * Math.PI) * 0.22;
      if (this.attack <= 0) this.rig.position.z = 0;
    }
    if (this.attack <= 0) this.rig.position.z = 0;
    if (this.hit > 0) { this.hit -= dt; hitTilt = Math.sin((this.hit / 0.22) * Math.PI) * 0.12; } 
    this.armR.rotation.set(armRx, 0, 0.15); this.armL.rotation.set(armLx, 0, -0.1);
    this.body.rotation.set(bodyX, bodyY, hitTilt);
    this.head.rotation.y = moving ? Math.sin(time * 3) * 0.06 : Math.sin(time * 0.8 + this.phase) * 0.2;
  };
  return m;
}

// ---------------------------------------------------------------------------
// SZKIELET
// ---------------------------------------------------------------------------
function createSkeleton(opts = {}) {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const bone = mat(opts.bone ?? 0xe4dfcf, { rough: 0.8 });
  const boneDark = mat(0xb8b19f, { rough: 0.9 });
  const rust = mat(0x5c5049, { rough: 0.6, metal: 0.5 });
  const cloth = mat(opts.cloth ?? 0x352b45, { rough: 0.95, side: THREE.DoubleSide });
  const dark = mat(0x0d0c0d);
  const eye = mat(opts.eye ?? 0x62d8ff, { emissive: opts.eye ?? 0x40c4ff, emissiveIntensity: 2.6 });

  const legR = makeGroup(rig, [0.18, 0.94, 0]);
  const legL = makeGroup(rig, [-0.18, 0.94, 0]);
  for (const leg of [legR, legL]) {
    part(leg, G.cyl, boneDark, [0, -0.33, 0], [0.055, 0.62, 0.055]);
    part(leg, G.sphereLow, bone, [0, -0.04, 0], [0.085, 0.08, 0.085]);
    part(leg, G.sphereLow, bone, [0, -0.66, 0], [0.075, 0.075, 0.075]);
    part(leg, G.box, boneDark, [0, -0.88, 0.08], [0.2, 0.1, 0.36]);
  }
  const body = makeGroup(rig, [0, 0.98, 0]);
  // miednica
  part(body, G.box, boneDark, [0, 0, 0], [0.4, 0.17, 0.24]);
  // poszarpana spódnica
  part(body, G.box, cloth, [0.13, -0.18, 0.13], [0.23, 0.46, 0.04], [0.06, 0, -0.1]);
  part(body, G.box, cloth, [-0.13, -0.2, 0.12], [0.22, 0.42, 0.04], [0.08, 0, 0.12]);
  part(body, G.box, cloth, [0, -0.26, -0.14], [0.44, 0.5, 0.04], [-0.1, 0, 0]);
  // kręgosłup i żebra
  part(body, G.cyl, bone, [0, 0.34, -0.02], [0.055, 0.68, 0.055]);
  for (let i = 0; i < 4; i++) {
    part(body, G.torus, bone, [0, 0.24 + i * 0.125, 0.03], [0.25 - Math.abs(i - 1.2) * 0.035, 0.16 + i * 0.01, 0.26], [Math.PI / 2, 0, 0]);
  }
  // mostek / obojczyki
  part(body, G.box, bone, [0, 0.62, 0.17], [0.56, 0.065, 0.07]);
  part(body, G.box, bone, [0, 0.38, 0.25], [0.075, 0.44, 0.055]);
  // ramiona
  const armR = makeGroup(body, [0.42, 0.6, 0]);
  const armL = makeGroup(body, [-0.42, 0.6, 0]);
  for (const arm of [armR, armL]) {
    part(arm, G.sphereLow, bone, [0, 0, 0], [0.105, 0.1, 0.105]);
    part(arm, G.cyl, bone, [0, -0.24, 0], [0.052, 0.44, 0.052]);
    part(arm, G.sphereLow, boneDark, [0, -0.46, 0], [0.07, 0.065, 0.07]);
    part(arm, G.cyl, bone, [0, -0.68, 0], [0.048, 0.42, 0.048]);
    part(arm, G.sphereLow, bone, [0, -0.9, 0], [0.085, 0.085, 0.075]);
  }
  // tarcza na lewym ramieniu (opcjonalna)
  if (opts.shield) {
    const shield = makeGroup(armL, [-0.14, -0.58, 0.04], [0, 0, 0.1]);
    part(shield, G.cyl, rust, [0, 0, 0], [0.36, 0.075, 0.42], [0, 0, Math.PI / 2]);
    part(shield, G.sphereLow, mat(0xb08a4a, { metal: 0.65, rough: 0.4 }), [0.01, 0, 0.03], [0.1, 0.13, 0.1], [0, 0, 0], false);
    part(shield, G.box, mat(0xb08a4a, { metal: 0.65, rough: 0.4 }), [0.01, 0, 0.02], [0.06, 0.56, 0.07], [0, 0, 0], false);
  }
  // miecz (zardzewiały)
  const weapon = makeGroup(armR, [0, -0.92, 0]);
  part(weapon, G.cyl, mat(0x3e2a1c), [0, 0.02, 0], [0.035, 0.26, 0.035]);
  part(weapon, G.box, rust, [0, -0.12, 0], [0.28, 0.055, 0.07]);
  part(weapon, G.box, rust, [0, -0.55, 0], [0.13, 0.84, 0.04]);
  part(weapon, G.cone4, rust, [0, -1.02, 0], [0.09, 0.16, 0.03], [0, Math.PI / 4, Math.PI]);
  // głowa
  const head = makeGroup(body, [0, 0.96, 0.02]);
  part(head, G.cyl, boneDark, [0, -0.2, 0], [0.055, 0.16, 0.055]);
  part(head, G.sphere, bone, [0, 0.06, 0.02], [0.26, 0.28, 0.26]);
  part(head, G.box, bone, [0, -0.16, 0.14], [0.26, 0.14, 0.22], [0.15, 0, 0]);
  part(head, G.box, dark, [0.09, 0.07, 0.25], [0.09, 0.09, 0.05], [0, 0, 0], false);
  part(head, G.box, dark, [-0.09, 0.07, 0.25], [0.09, 0.09, 0.05], [0, 0, 0], false);
  part(head, G.sphereLow, eye, [0.09, 0.07, 0.265], [0.035, 0.04, 0.03], [0, 0, 0], false);
  part(head, G.sphereLow, eye, [-0.09, 0.07, 0.265], [0.035, 0.04, 0.03], [0, 0, 0], false);
  part(head, G.cone, dark, [0, -0.05, 0.27], [0.035, 0.09, 0.04], [1.45, 0, 0], false);
  // szczęka z zębami
  part(head, G.box, boneDark, [0, -0.2, 0.2], [0.18, 0.06, 0.14]);
  for (let i = -2; i <= 2; i++) part(head, G.box, bone, [i * 0.034, -0.16, 0.26], [0.022, 0.07, 0.025], [0, 0, 0], false);
  // hełm / korona
  if (opts.crown) {
    const crownMat = mat(0x4a4358, { metal: 0.6, rough: 0.4 });
    part(head, G.cyl, crownMat, [0, 0.26, 0], [0.285, 0.14, 0.28]);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; part(head, G.cone, crownMat, [Math.cos(a) * 0.25, 0.46, Math.sin(a) * 0.25], [0.06, 0.26, 0.06], [0, 0, -Math.cos(a) * 0.25]); }
    part(head, G.box, mat(0x8a2f2a, { emissive: 0x6b1f1c, emissiveIntensity: 0.6 }), [0, 0.4, 0.25], [0.07, 0.24, 0.035], [0, 0, 0], false);
  }

  const m = { root, rig, body, head, armR, armL, legR, legL, weapon, kind: 'skeleton', height: 2.4, radius: 0.82 };
  initEnemy(m, 0.55);
  m.update = function (dt, time, moving) {
    if (moving) this.phase += dt * 7.4;
    const s = Math.sin(this.phase), mf = moving ? 1 : 0;
    this.legR.rotation.x = s * 0.62 * mf; this.legL.rotation.x = -s * 0.62 * mf;
    let armRx = -0.18 + s * 0.22 * mf, armLx = 0.05 - s * 0.32 * mf;
    let bodyX = moving ? 0.05 : 0.02 + Math.sin(time * 1.5 + this.phase) * 0.025;
    let bodyY = moving ? s * 0.07 * mf : Math.sin(time * 0.7 + this.phase) * 0.05;
    this.rig.position.y = moving ? Math.abs(Math.cos(this.phase)) * 0.045 : Math.sin(time * 1.8 + this.phase) * 0.012;
    let tilt = 0;
    if (this.attack > 0) {
      this.attack -= dt;
      const p = 1 - Math.max(0, this.attack) / this.attackDur;
      if (p < 0.38) { const q = p / 0.38; armRx = -0.18 - q * 2.15; bodyY = -0.42 * q; bodyX = -0.05 * q; }
      else { const q = (p - 0.38) / 0.62, e = 1 - Math.pow(1 - q, 2.1); armRx = -2.33 + e * 2.25; bodyY = -0.42 + e * 0.95; bodyX = -0.05 + e * 0.24; }
      this.rig.position.z = Math.sin(p * Math.PI) * 0.2;
    }
    if (this.attack <= 0) this.rig.position.z = 0;
    if (this.hit > 0) { this.hit -= dt; tilt = Math.sin((this.hit / 0.22) * Math.PI) * 0.1; }
    this.armR.rotation.set(armRx, 0, 0.12); this.armL.rotation.set(armLx, 0, -0.1);
    this.body.rotation.set(bodyX, bodyY, tilt);
    this.head.rotation.y = Math.sin(time * 0.8 + this.phase) * 0.08;
  };
  return m;
}

// ---------------------------------------------------------------------------
// ZJAW CIENIA
// ---------------------------------------------------------------------------
function createWraith() {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const robe = mat(0x2c2249, { rough: 0.9, transparent: true, opacity: 0.93 });
  const robeDark = mat(0x19132d, { rough: 0.92 });
  const bone = mat(0xcfd0df, { rough: 0.6 });
  const metal = mat(0x4c4560, { rough: 0.35, metal: 0.7 });
  const voidMat = mat(0x050408, { rough: 1 });
  const eye = mat(0xc59bff, { emissive: 0xa56bff, emissiveIntensity: 3.0 });

  // dolna część (duchowa) — zwęża się ku dołowi
  const lower = makeGroup(rig, [0, 0.2, 0]);
  part(lower, tapered(0.34, 0.06, 1.2, 8), robe, [0, 0.6, 0]);
  part(lower, tapered(0.3, 0.48, 0.5, 8), robeDark, [0, 1.3, 0]);
  // strzępy
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    part(lower, G.cone, robeDark, [Math.cos(a) * 0.24, 0.16, Math.sin(a) * 0.24], [0.12, 0.42, 0.08], [Math.PI, a, 0]);
  }
  const body = makeGroup(rig, [0, 1.45, 0]);
  // kołnierz / peleryna
  part(body, G.sphere, robeDark, [0, 0.28, -0.02], [0.48, 0.22, 0.36]);
  for (const x of [-0.38, 0.38]) {
    part(body, G.box, robe, [x, 0.1, -0.06], [0.26, 0.55, 0.06], [0.1, 0, x > 0 ? -0.2 : 0.2]);
  }
  // kaptur
  const head = makeGroup(body, [0, 0.64, 0]);
  part(head, G.sphere, robeDark, [0, 0.06, -0.04], [0.34, 0.38, 0.34]);
  part(head, G.cone, robeDark, [0, 0.36, -0.16], [0.17, 0.42, 0.17], [-0.65, 0, 0]);
  part(head, G.sphere, voidMat, [0, 0.02, 0.17], [0.235, 0.27, 0.17]);
  for (const x of [-0.09, 0.09]) part(head, G.sphereLow, eye, [x, 0.04, 0.31], [0.05, 0.07, 0.035], [0, 0, 0], false);
  // ręce
  const armR = makeGroup(body, [0.42, 0.32, 0]);
  const armL = makeGroup(body, [-0.42, 0.32, 0]);
  for (const arm of [armR, armL]) {
    part(arm, G.cyl, robe, [0, -0.3, 0], [0.13, 0.62, 0.12]);
    part(arm, G.cone, robeDark, [0, -0.6, 0.02], [0.15, 0.3, 0.14], [Math.PI, 0, 0]);
    part(arm, G.sphereLow, bone, [0, -0.74, 0.1], [0.075, 0.09, 0.08]);
  }
  // kosa
  const scythe = makeGroup(armR, [0, -0.72, 0], [-0.15, 0, 0]);
  part(scythe, G.cyl, mat(0x2f2a3a, { rough: 0.5, metal: 0.4 }), [0, 0.35, 0], [0.045, 2.25, 0.045]);
  part(scythe, G.box, metal, [0.33, 1.4, 0], [0.85, 0.11, 0.045], [0, 0, 0.12]);
  part(scythe, G.cone4, metal, [0.85, 1.48, 0], [0.18, 0.42, 0.04], [0, 0, 1.1]);
  part(scythe, G.sphereLow, eye, [0, 1.5, 0.02], [0.09, 0.09, 0.06], [0, 0, 0], false);
  // aura
  const aura = glowSprite(rig, '#8f5dff', [0, 1.45, 0], 2.7, 0.28);
  glowSprite(scythe, '#c59bff', [0, 1.5, 0], 0.7, 0.6);

  const m = { root, rig, body, head, armR, armL, lower, scythe, aura, kind: 'wraith', height: 2.7, radius: 0.9 };
  initEnemy(m, 0.6);
  m.update = function (dt, time, moving) {
    const t = time + this.phase;
    this.rig.position.y = 0.12 + Math.sin(t * 2.1) * 0.12;
    this.lower.rotation.z = Math.sin(t * 1.4) * 0.05;
    this.body.rotation.y = Math.sin(t * 0.8) * 0.12 + (moving ? Math.sin(t * 3) * 0.1 : 0);
    this.head.rotation.x = Math.sin(t * 1.3) * 0.06;
    this.armL.rotation.set(0.1 + Math.sin(t * 1.7) * 0.12, 0, -0.3);
    let armRx = -0.25 + Math.sin(t * 1.5) * 0.08;
    this.armR.rotation.z = 0.22;
    this.aura.material.opacity = 0.22 + Math.sin(t * 2.4) * 0.07;
    if (this.attack > 0) {
      this.attack -= dt;
      const p = 1 - Math.max(0, this.attack) / this.attackDur;
      const l = Math.sin(p * Math.PI);
      if (p < 0.45) armRx = -0.25 - (p / 0.45) * 2.0;
      else armRx = -2.25 + ((p - 0.45) / 0.55) * 2.5;
      this.rig.position.z = l * 0.3;
      this.rig.rotation.x = -l * 0.08;
    }
    if (this.attack <= 0) { this.rig.position.z = 0; this.rig.rotation.x = 0; }
    this.armR.rotation.x = armRx;
    if (this.hit > 0) { this.hit -= dt; this.rig.rotation.z = Math.sin((this.hit / 0.22) * Math.PI) * 0.15; } else if (this.attack <= 0) this.rig.rotation.z = 0;
  };
  return m;
}

// ---------------------------------------------------------------------------
// KAMIENNY STRAŻNIK (GOLEM)
// ---------------------------------------------------------------------------
function createGolem() {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const stone = mat(0x6f6d74, { rough: 0.98 });
  const stoneDark = mat(0x4a4850, { rough: 0.98 });
  const stoneLight = mat(0x8b8890, { rough: 0.96 });
  const moss = mat(0x4e6f3c, { rough: 1 });
  const runeMat = mat(0xb687ff, { emissive: 0x8d55ff, emissiveIntensity: 2.2, rough: 0.4 });
  const eye = mat(0xd4b2ff, { emissive: 0xa56bff, emissiveIntensity: 2.8 });

  const legR = makeGroup(rig, [0.38, 1.06, 0]);
  const legL = makeGroup(rig, [-0.38, 1.06, 0]);
  for (const leg of [legR, legL]) {
    part(leg, G.ico, stoneDark, [0, -0.28, 0], [0.36, 0.46, 0.38]);
    part(leg, G.ico, stone, [0, -0.78, 0.06], [0.42, 0.32, 0.5]);
    part(leg, G.box, stoneDark, [0, -1.02, 0.12], [0.6, 0.2, 0.76]);
  }
  const body = makeGroup(rig, [0, 1.42, 0]);
  part(body, G.ico1, stone, [0, 0.52, 0], [0.88, 0.82, 0.66]);
  part(body, G.ico, stoneDark, [0, 0.15, 0.05], [0.6, 0.4, 0.5]);
  // płyty i runy
  part(body, G.box, stoneLight, [0, 0.68, 0.55], [0.62, 0.5, 0.14], [0.08, 0, 0]);
  part(body, G.box, runeMat, [0, 0.74, 0.635], [0.1, 0.32, 0.03], [0, 0, 0.2], false);
  part(body, G.box, runeMat, [0.13, 0.61, 0.63], [0.22, 0.075, 0.03], [0, 0, -0.5], false);
  part(body, G.box, runeMat, [-0.13, 0.61, 0.63], [0.22, 0.075, 0.03], [0, 0, 0.5], false);
  // mech
  part(body, G.ico, moss, [0.42, 0.95, 0.12], [0.3, 0.15, 0.3]);
  part(body, G.ico, moss, [-0.55, 1.06, -0.05], [0.26, 0.14, 0.26]);
  part(body, G.ico, moss, [0.1, 0.2, -0.4], [0.45, 0.3, 0.25]);
  // barki
  const armR = makeGroup(body, [0.95, 0.82, 0]);
  const armL = makeGroup(body, [-0.95, 0.82, 0]);
  part(body, G.ico, stoneDark, [1.02, 0.92, 0], [0.52, 0.45, 0.5]);
  part(body, G.ico, stoneDark, [-1.02, 0.92, 0], [0.52, 0.45, 0.5]);
  for (const arm of [armR, armL]) {
    part(arm, G.ico, stone, [0, -0.34, 0.04], [0.4, 0.52, 0.4]);
    part(arm, G.ico, stoneLight, [0, -0.9, 0.12], [0.37, 0.46, 0.38]);
    part(arm, G.ico1, stone, [0, -1.42, 0.22], [0.5, 0.42, 0.5]);
    part(arm, G.box, runeMat, [0, -0.84, 0.47], [0.12, 0.16, 0.035], [0.1, 0, 0.3], false);
  }
  // głowa
  const head = makeGroup(body, [0, 1.45, 0.16]);
  part(head, G.ico, stoneDark, [0, 0, 0], [0.38, 0.35, 0.36]);
  part(head, G.box, stoneLight, [0, 0.06, 0.3], [0.5, 0.22, 0.14], [0.12, 0, 0]);
  for (const x of [-0.13, 0.13]) part(head, G.box, eye, [x, 0.05, 0.37], [0.1, 0.055, 0.04], [0.12, 0, x > 0 ? -0.15 : 0.15], false);
  // kryształowe kolce na plecach
  for (let i = -1; i <= 1; i++) part(body, G.octa, runeMat, [i * 0.32, 1.32 - Math.abs(i) * 0.15, -0.3], [0.15, 0.42, 0.15], [-0.35, 0, i * -0.25]);

  root.scale.setScalar(1.02);
  const m = { root, rig, body, head, armR, armL, legR, legL, kind: 'golem', height: 3.75, radius: 1.3 };
  initEnemy(m, 0.85);
  m.update = function (dt, time, moving) {
    if (moving) this.phase += dt * 4.2;
    const s = Math.sin(this.phase), mf = moving ? 1 : 0;
    this.legR.rotation.x = s * 0.42 * mf; this.legL.rotation.x = -s * 0.42 * mf;
    this.rig.position.y = moving ? Math.abs(Math.cos(this.phase)) * 0.06 : Math.sin(time * 1.2 + this.phase) * 0.02;
    this.rig.rotation.z = moving ? Math.cos(this.phase) * 0.035 * mf : 0;
    let armRx = -0.1 + s * 0.25 * mf, armLx = -0.1 - s * 0.25 * mf;
    this.body.rotation.y = moving ? s * 0.06 * mf : Math.sin(time * 0.6 + this.phase) * 0.04;
    let bodyX = moving ? 0.05 : Math.sin(time * 1.1 + this.phase) * 0.015;
    if (this.attack > 0) {
      this.attack -= dt;
      const p = 1 - Math.max(0, this.attack) / this.attackDur;
      if (p < 0.5) { const q = p / 0.5; armRx = -0.1 - q * 2.3; armLx = -0.1 - q * 2.3; bodyX = -0.12 * q; }
      else { const q = (p - 0.5) / 0.5, e = q * q; armRx = -2.4 + e * 2.1; armLx = -2.4 + e * 2.1; bodyX = -0.12 + e * 0.5; }
      this.rig.position.z = Math.sin(p * Math.PI) * 0.28;
    }
    if (this.attack <= 0) this.rig.position.z = 0;
    this.armR.rotation.set(armRx, 0, 0.2); this.armL.rotation.set(armLx, 0, -0.2);
    this.body.rotation.x = bodyX;
    if (this.hit > 0) { this.hit -= dt; this.rig.rotation.x = -Math.sin((this.hit / 0.22) * Math.PI) * 0.07; } else this.rig.rotation.x = 0;
  };
  return m;
}

// ---------------------------------------------------------------------------
// KAMIEŃ METIN
// ---------------------------------------------------------------------------
function createMetin() {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  const obsidian = mat(0x2c1e4b, { rough: 0.28, metal: 0.45, emissive: 0x3b1d7a, emissiveIntensity: 0.45 });
  const crystal = mat(0x4b3186, { rough: 0.2, metal: 0.35, emissive: 0x6331c9, emissiveIntensity: 0.55 });
  const rock = mat(0x4c4653, { rough: 0.98 });
  const rune = mat(0xdc9cff, { emissive: 0xb45cff, emissiveIntensity: 2.6, rough: 0.3 });
  const runeBlue = mat(0x8fd7ff, { emissive: 0x5aa9ff, emissiveIntensity: 2.2, rough: 0.3 });

  // podstawa
  part(rig, G.dodeca, rock, [0, 0.34, 0], [1.15, 0.55, 1.1]);
  const chunkPos = [[-0.85, 0.25, 0.3, 0.5], [0.8, 0.22, -0.35, 0.56], [0.3, 0.2, 0.8, 0.45], [-0.4, 0.24, -0.7, 0.5], [0.9, 0.18, 0.6, 0.34]];
  for (const [x, y, z, s] of chunkPos) part(rig, G.ico, y > 0.22 ? rock : mat(0x3c3742, { rough: 1 }), [x, y, z], [s, s * 0.8, s], [Math.random(), Math.random(), Math.random()]);
  // główny kryształ
  const core = part(rig, G.octa, obsidian, [0, 1.85, 0], [0.68, 1.62, 0.68]);
  part(rig, G.octa, crystal, [0.05, 1.8, 0.33], [0.28, 1.25, 0.2]);
  // poboczne kryształy
  const sideDefs = [[-0.72, 0.95, 0.12, 0.3, 0.95, 0.3, 0.38], [0.7, 1.02, -0.15, 0.32, 1.02, 0.3, -0.42], [0.18, 0.82, -0.66, 0.27, 0.8, 0.26, -0.15], [-0.3, 0.7, 0.62, 0.22, 0.68, 0.22, 0.2]];
  for (const [x, y, z, sx, sy, sz, rz] of sideDefs) {
    part(rig, G.octa, crystal, [x, y, z], [sx, sy, sz], [rz * 0.4, 0, rz]);
  }
  // świecące runy na głównym krysztale
  for (let i = 0; i < 4; i++) {
    const y = 1.25 + i * 0.38;
    const w = 0.52 - Math.abs(i - 1.5) * 0.11;
    part(rig, G.box, i % 2 ? runeBlue : rune, [0, y, 0.43 - Math.abs(i - 1.5) * 0.09], [w, 0.065, 0.06], [0, 0, i % 2 ? 0.18 : -0.18], false);
  }
  part(rig, G.box, rune, [0.28, 1.8, 0.16], [0.055, 0.56, 0.05], [0, 0.4, 0.3], false);
  part(rig, G.box, runeBlue, [-0.27, 1.72, 0.16], [0.055, 0.44, 0.05], [0, -0.4, -0.28], false);
  // unoszące się odłamki
  const shards = [];
  for (let i = 0; i < 4; i++) {
    const sh = part(rig, G.octa, i % 2 ? rune : crystal, [0, 0, 0], [0.16, 0.36, 0.16]);
    shards.push({ mesh: sh, phase: i * 1.57, radius: 1.35 + (i % 2) * 0.3, y: 1.2 + i * 0.4, speed: 0.8 + i * 0.15 });
  }
  // krąg runiczny
  const circleMat = new THREE.MeshBasicMaterial({ map: runeCircleTexture('#c58cff'), transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const circle = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), circleMat);
  circle.rotation.x = -Math.PI / 2;
  circle.position.y = 0.08;
  root.add(circle);
  const aura = glowSprite(rig, '#9b5cff', [0, 1.9, 0], 4.8, 0.35);
  glowSprite(rig, '#d59cff', [0, 2.9, 0], 1.5, 0.6);

  const m = { root, rig, core, circle, circleMat, aura, shards, rune, runeBlue, kind: 'metin', height: 4.0, radius: 1.75, stationary: true };
  initEnemy(m, 1);
  m.update = function (dt, time, moving) {
    const t = time + this.phase;
    this.rig.position.y = Math.sin(t * 1.1) * 0.06;
    this.rig.rotation.y = Math.sin(t * 0.4) * 0.08;
    this.circle.rotation.z += dt * 0.25;
    this.circleMat.opacity = 0.55 + Math.sin(t * 2.2) * 0.16;
    this.aura.material.opacity = 0.26 + Math.sin(t * 2.6) * 0.1;
    for (const sh of this.shards) {
      const a = t * sh.speed + sh.phase;
      sh.mesh.position.set(Math.cos(a) * sh.radius, sh.y + Math.sin(t * 1.8 + sh.phase) * 0.25, Math.sin(a) * sh.radius);
      sh.mesh.rotation.y = a * 1.7; sh.mesh.rotation.x = a * 0.6;
    }
    const glow = 0.45 + Math.sin(t * 2.4) * 0.12;
    this.core.material.emissiveIntensity = glow;
    this.rune.material.emissiveIntensity = 2.1 + Math.sin(t * 3.1) * 0.6;
    this.runeBlue.material.emissiveIntensity = 1.9 + Math.cos(t * 2.7) * 0.5;
    if (this.hit > 0) {
      this.hit -= dt;
      this.rig.rotation.z = Math.sin((this.hit / 0.22) * Math.PI) * 0.07;
    } else this.rig.rotation.z = 0;
  };
  return m;
}

export function createEnemyModel(kind) {
  switch (kind) {
    case 'wolf': return createWolf();
    case 'boar': return createBoar();
    case 'goblin': return createGoblin();
    case 'skeleton': return createSkeleton();
    case 'shadow_skeleton': return createSkeleton({ bone: 0xbfc3cc, cloth: 0x4a1e2a, eye: 0xc79bff, crown: true, shield: false });
    case 'boss': return createBossModel();
    case 'wraith': return createWraith();
    case 'golem': return createGolem();
    case 'metin': return createMetin();
    default: return createWolf();
  }
}
