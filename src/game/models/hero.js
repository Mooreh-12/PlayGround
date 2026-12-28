import * as THREE from 'three';
import { CLASSES } from '../../data.js';
import { G, mat, part, group as makeGroup, capeGeometry, tapered, glowSprite, pulse } from './shared.js';
import { buildSword, buildStaff, buildSkullStaff, buildBow, buildHammer, buildFishingRod } from './weapons.js';

const SKIN_TONES = [0xe6b18a, 0xd39a70, 0xf0c4a0, 0xb9805c];

function getStyle(opts) {
  const npc = opts.npc || null;
  let cls = opts.cls || 'warrior';
  if (npc === 'elder') cls = 'mage';
  if (npc === 'smith') cls = 'warrior';
  if (npc === 'fisher') cls = 'archer';
  const base = CLASSES[cls];
  const seed = opts.seed || 0;
  const style = {
    cls, base, npc, seed, low: !!opts.low,
    skin: opts.skin ?? SKIN_TONES[seed % SKIN_TONES.length],
    hair: opts.hair ?? 0x3a2a20,
    armor: base.armor, trim: 0xd9b45a, cloth: base.cloth, cape: base.cape, glow: base.glow,
    accent: base.accent, edge: 0x8a7dff, orb: base.glow, robe: cls === 'mage' || cls === 'shaman', hood: cls === 'archer' && npc !== 'fisher',
    hat: cls === 'mage', strawHat: false, beard: null, apron: false, quiver: cls === 'archer' && npc !== 'fisher',
    weaponType: base.weaponType, eye: 0x1b1512,
  };
  if (npc === 'elder') {
    Object.assign(style, { skin: 0xd8ae8d, hair: 0xe8e2d4, armor: 0x4a3f86, trim: 0xe0be6a, cloth: 0x352b68, cape: 0x5a4a9d, glow: 0x7fe0ff, accent: '#a5e9ff', orb: 0x7fe0ff, robe: true, hat: true, beard: 0xe8e2d4, weaponType: 'staff', eye: 0x201b2d });
  } else if (npc === 'smith') {
    Object.assign(style, { skin: 0xc48d65, hair: null, armor: 0x77716a, trim: 0xc98b4a, cloth: 0x5c3b28, cape: null, glow: 0xff9146, accent: '#ffb06a', beard: 0x5b3a22, apron: true, weaponType: 'hammer', hat: false });
  } else if (npc === 'fisher') {
    Object.assign(style, { skin: 0xd6a078, hair: 0x9a9188, armor: 0x3e7e79, trim: 0xd9b45a, cloth: 0x6c5a3d, cape: null, glow: 0x8ee3f2, accent: '#a9ecf5', beard: 0xcfc9bd, hood: false, quiver: false, robe: false, hat: false, strawHat: true, weaponType: 'rod' });
  } else {
    // lekkie warianty dla graczy-botów
    const hairChoices = [0x33241b, 0x5a3a22, 0x1d1a1a, 0x7a3b22, 0xb59a6a, 0x2c3140, 0x9a3f2a];
    style.hair = hairChoices[(seed * 3 + 1) % hairChoices.length];
    if (opts.cls === 'archer') style.hair = 0x4a3320;
    if (opts.cls === 'warrior') style.cape = 0x8f2a22;
    if (opts.cls === 'shaman') { style.cape = 0x1e5b60; style.hair = 0x221c27; }
    if (opts.cls === 'mage') { style.cape = 0x46359a; style.hair = 0x2a2438; }
  }
  if (opts.palette) Object.assign(style, opts.palette);
  return style;
}

// ---------------------------------------------------------------------------
// Główny budowniczy postaci (gracz, bot, NPC)
// ---------------------------------------------------------------------------

export function createHeroModel(opts = {}) {
  const st = getStyle(opts);
  const { cls, base, low, robe } = st;
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  root.scale.setScalar(opts.scale ?? 0.94);

  const mSkin = mat(st.skin, { rough: 0.82 });
  const mArmor = mat(st.armor, { rough: 0.62, metal: 0.25 });
  const mTrim = mat(st.trim, { rough: 0.38, metal: 0.68 });
  const mCloth = mat(st.cloth, { rough: 0.92 });
  const mHair = st.hair != null ? mat(st.hair, { rough: 0.9 }) : null;
  const mDark = mat(0x2b211a, { rough: 0.85 });
  const mLeather = mat(0x50351f, { rough: 0.88 });
  const mGlow = mat(st.glow, { emissive: st.glow, emissiveIntensity: 1.5, rough: 0.3, flat: true });

  // ---- nogi ----
  const legR = makeGroup(rig, [0.185, 0.96, 0]);
  const legL = makeGroup(rig, [-0.185, 0.96, 0]);
  const legMat = robe ? mCloth : cls === 'warrior' ? mat(0x565b63, { rough: 0.65, metal: 0.25 }) : mat(0x4c3a2b, { rough: 0.9 });
  for (const [leg, side] of [[legR, 1], [legL, -1]]) {
    if (robe) {
      part(leg, G.cyl, mat(st.cloth, { rough: 0.92 }), [0, -0.36, 0], [0.13, 0.62, 0.13]);
    } else {
      part(leg, G.cyl, legMat, [0, -0.35, 0], [0.135, 0.62, 0.15]);
      if (cls === 'warrior' || st.npc === 'smith') part(leg, G.sphereLow, mArmor, [0, -0.2, 0.085], [0.14, 0.16, 0.1]);
    }
    part(leg, G.box, mDark, [0, -0.84, 0.07], [0.27, 0.24, 0.42]);
    part(leg, G.box, st.trim ? mLeather : mDark, [0, -0.915, 0.1], [0.29, 0.06, 0.45]);
    if (!low) part(leg, G.sphereLow, mTrim, [0, -0.7, 0.12 + side * 0.01], [0.075, 0.065, 0.065]);
  }

  // ---- spódnica / szata ----
  if (robe) {
    part(rig, tapered(0.315, 0.56, 0.94, 8), mCloth, [0, 0.55, 0]);
    part(rig, tapered(0.565, 0.58, 0.055, 8), mTrim, [0, 0.09, 0], [1, 1, 1], [0, 0, 0], false);
    part(rig, G.box, mTrim, [0, 0.55, 0.49], [0.075, 0.86, 0.03], [0.2, 0, 0], false);
    part(rig, G.box, mTrim, [0.26, 0.55, 0.335], [0.03, 0.86, 0.03], [0.32, -0.42, 0.0], false);
    part(rig, G.box, mTrim, [-0.26, 0.55, 0.335], [0.03, 0.86, 0.03], [0.32, 0.42, 0.0], false);
  }

  // ---- tułów ----
  const body = makeGroup(rig, [0, 1.0, 0]);
  const torsoTop = robe ? 0.32 : (cls === 'warrior' || st.npc === 'smith' ? 0.43 : 0.37);
  const torsoBottom = robe ? 0.27 : 0.29;
  part(body, tapered(torsoTop, torsoBottom, 0.68, 7), cls === 'warrior' || st.npc === 'smith' ? mArmor : mCloth, [0, 0.31, 0], [1, 1, 0.8]);
  // pas
  part(body, G.cyl, mLeather, [0, 0.02, 0], [0.305, 0.085, 0.25]);
  part(body, G.box, mTrim, [0, 0.02, 0.235], [0.115, 0.115, 0.045]);

  if (cls === 'warrior' || st.npc === 'smith') {
    // napierśnik i pauldrony
    part(body, G.box, mArmor, [0, 0.36, 0.24], [0.46, 0.33, 0.09]);
    part(body, G.box, mTrim, [0, 0.5, 0.285], [0.3, 0.035, 0.03]);
    part(body, G.box, mTrim, [0, 0.2, 0.292], [0.24, 0.035, 0.03]);
    for (const x of [-0.5, 0.5]) {
      part(body, G.sphereLow, mArmor, [x, 0.585, 0], [0.225, 0.155, 0.255]);
      if (!low) part(body, G.sphereLow, mTrim, [x * 1.02, 0.66, 0], [0.085, 0.05, 0.14]);
    }
    // fartuch kowala
    if (st.npc === 'smith' || st.apron) {
      part(body, G.box, mat(0x3b2a1e, { rough: 0.92 }), [0, -0.02, 0.255], [0.46, 0.74, 0.045]);
      part(body, G.box, mat(0x8a5d32), [0, -0.16, 0.28], [0.27, 0.22, 0.05]);
    } else {
      // skórzane folgowniki
      part(body, G.box, mat(0x6b2a22, { rough: 0.92 }), [0.17, -0.13, 0.16], [0.2, 0.34, 0.05], [0.08, 0, -0.04]);
      part(body, G.box, mat(0x6b2a22, { rough: 0.92 }), [-0.17, -0.13, 0.16], [0.2, 0.34, 0.05], [0.08, 0, 0.04]);
    }
  } else if (cls === 'archer') {
    // skórzana kurtka, pasy, kołczan
    part(body, G.sphere, mat(st.cape ?? 0x2f5c34, { rough: 0.85 }), [0, 0.56, 0], [0.42, 0.16, 0.28]);
    part(body, G.box, mLeather, [0, 0.35, 0.24], [0.085, 0.62, 0.055], [0, 0, -0.72]);
    part(body, G.box, mTrim, [0, 0.24, 0.25], [0.62, 0.06, 0.06], [0, 0, 0.0]);
    if (st.quiver) {
      part(body, G.cyl, mLeather, [0.16, 0.44, -0.3], [0.115, 0.62, 0.115], [0.12, 0, 0.34]);
      for (let i = 0; i < 3; i++) {
        const ox = 0.1 + i * 0.055;
        part(body, G.cyl, mTrim, [ox, 0.79, -0.345], [0.016, 0.2, 0.016], [0.12, 0, 0.34], false);
        part(body, G.cone, mat(0xdfd7c2), [ox - 0.035 + i * 0.0, 0.9, -0.36 + i * 0.03], [0.045, 0.13, 0.045], [0.12, 0, 0.34 + i], false);
      }
    }
  } else if (robe) {
    // szata: kołnierz, lamówka, naszyjnik
    part(body, G.sphere, mat(st.cloth, { rough: 0.92 }), [0, 0.58, 0], [0.42, 0.15, 0.29]);
    part(body, G.box, mTrim, [0, 0.32, 0.235], [0.07, 0.55, 0.045], [0.03, 0, 0]);
    part(body, G.box, mTrim, [0, 0.13, 0.245], [0.26, 0.045, 0.045]);
    if (cls === 'shaman' || st.npc === 'elder') {
      // naszyjnik z kłów
      for (let i = -2; i <= 2; i++) {
        part(body, G.cone, mat(i % 2 ? 0xe8e1cf : 0x6cf7de, { rough: 0.6, emissive: i % 2 ? 0x000000 : 0x2fae9b, ei: i % 2 ? 0 : 0.4 }), [i * 0.085, 0.47 - Math.abs(i) * 0.025, 0.255], [0.035, 0.11, 0.03], [0.15, 0, 0], false);
      }
    }
  }

  // ---- peleryna ----
  let capePivot = null, capeMesh = null;
  if (st.cape != null) {
    capePivot = makeGroup(body, [0, 0.59, -0.25]);
    const cw = cls === 'mage' || cls === 'shaman' ? 0.86 : 0.92;
    const ch = cls === 'mage' || cls === 'shaman' ? 1.22 : 1.08;
    capeMesh = part(capePivot, capeGeometry(cw, ch, 0.09), mat(st.cape, { rough: 0.95, side: THREE.DoubleSide }), [0, 0, 0], [1, 1, 1], [0, 0, 0], true);
    if (!low) {
      part(capePivot, G.disc, mat(st.trim, { rough: 0.38, metal: 0.68, side: THREE.DoubleSide }), [0, -0.34, 0.035], [0.11, 0.11, 1], [0, 0, 0], false);
      part(body, G.sphereLow, mTrim, [-0.27, 0.6, -0.2], [0.07, 0.07, 0.07], [0, 0, 0], false);
      part(body, G.sphereLow, mTrim, [0.27, 0.6, -0.2], [0.07, 0.07, 0.07], [0, 0, 0], false);
    }
  }

  // ---- ramiona ----
  const armR = makeGroup(body, [0.44, 0.54, 0]);
  const armL = makeGroup(body, [-0.44, 0.54, 0]);
  const armMat = cls === 'warrior' || st.npc === 'smith' ? mArmor : mCloth;
  for (const arm of [armR, armL]) {
    part(arm, G.cyl, armMat, [0, -0.25, 0], [0.115, 0.46, 0.12]);
    part(arm, G.cyl, cls === 'warrior' || st.npc === 'smith' ? mLeather : mTrim, [0, -0.49, 0], [0.112, 0.2, 0.115]);
    part(arm, G.sphereLow, mSkin, [0, -0.64, 0], [0.105, 0.11, 0.105]);
    if (!low && (cls === 'warrior' || cls === 'shaman')) {
      part(arm, G.sphereLow, mTrim, [0, -0.38, 0.05], [0.125, 0.045, 0.1]);
    }
  }

  // ---- głowa ----
  const head = makeGroup(body, [0, 0.93, 0]);
  // szyja
  part(body, G.cyl, mSkin, [0, 0.64, 0], [0.105, 0.16, 0.105]);
  part(head, G.sphere, mSkin, [0, 0, 0.02], [0.275, 0.3, 0.27]);
  // uszy
  if (!low) {
    part(head, G.sphereLow, mSkin, [0.27, 0.0, 0.02], [0.055, 0.085, 0.05]);
    part(head, G.sphereLow, mSkin, [-0.27, 0.0, 0.02], [0.055, 0.085, 0.05]);
  }
  // oczy, brwi, nos
  if (!low) {
    for (const x of [-0.095, 0.095]) {
      part(head, G.box, mat(st.eye, { rough: 0.4 }), [x, 0.025, 0.268], [0.042, 0.05, 0.03], [0, 0, 0], false);
      if (mHair) part(head, G.box, mHair, [x, 0.095, 0.262], [0.085, 0.022, 0.03], [0, 0, x > 0 ? -0.12 : 0.12], false);
    }
    part(head, G.cone, mSkin, [0, -0.02, 0.3], [0.038, 0.09, 0.038], [1.35, 0, 0], false);
    // usta
    part(head, G.box, mat(0x7a3d36, { rough: 0.8 }), [0, -0.115, 0.258], [0.09, 0.018, 0.025], [0, 0, 0], false);
  }

  // fryzura / nakrycie głowy
  if (cls === 'archer' && st.hood) {
    if (!low) {
      part(head, G.sphere, mat(st.cape ?? st.cloth, { rough: 0.9 }), [0, 0.045, -0.055], [0.325, 0.345, 0.315]);
      part(head, G.cone, mat(st.cape ?? st.cloth, { rough: 0.9 }), [0, 0.27, -0.27], [0.13, 0.34, 0.13], [-0.75, 0, 0]);
    }
    part(head, G.sphere, mHair, [0, 0.135, 0.235], [0.225, 0.085, 0.06], [0.35, 0, 0], false);
    if (!low) part(head, G.cyl, mTrim, [0, 0.06, 0.0], [0.324, 0.045, 0.315], [0, 0, 0], false);
  } else if (cls === 'mage' && st.hat) {
    const hatColor = st.npc === 'elder' ? 0x3d3474 : 0x35286f;
    const mHat = mat(hatColor, { rough: 0.9 });
    part(head, G.cyl, mHat, [0, 0.235, -0.01], [0.49, 0.045, 0.47], [0.04, 0, -0.05]);
    part(head, G.cone, mHat, [0, 0.55, -0.06], [0.275, 0.62, 0.275], [-0.12, 0, -0.1]);
    part(head, G.cyl, mTrim, [0, 0.275, -0.02], [0.295, 0.058, 0.285], [0.04, 0, -0.05]);
    part(head, G.torus, mTrim, [0, 0.265, -0.005], [0.3, 0.3, 0.12], [Math.PI / 2, 0, 0], false);
    // kosmyki włosów
    if (mHair) {
      part(head, G.sphereLow, mHair, [0.255, -0.06, -0.04], [0.075, 0.2, 0.11], [0, 0, 0.1], false);
      part(head, G.sphereLow, mHair, [-0.255, -0.06, -0.04], [0.075, 0.2, 0.11], [0, 0, -0.1], false);
    }
  } else if (st.strawHat) {
    const straw = mat(0xc8a86a, { rough: 0.95 });
    part(head, G.cyl, straw, [0, 0.22, 0], [0.52, 0.04, 0.5]);
    part(head, G.cyl, straw, [0, 0.34, 0], [0.255, 0.22, 0.245]);
    part(head, G.cyl, mat(0x6b4a2a, { rough: 0.9 }), [0, 0.27, 0], [0.265, 0.055, 0.255]);
  } else if (st.npc === 'smith') {
    // łysy kowal z opaską
    part(head, G.torus, mat(0x6b2a22, { rough: 0.9 }), [0, 0.11, 0], [0.283, 0.29, 0.16], [Math.PI / 2, 0, 0], false);
    part(head, G.sphereLow, mSkin, [0.08, 0.2, 0.2], [0.08, 0.06, 0.06], [0, 0, 0], false);
  } else {
    // włosy + opaska
    if (mHair) {
      part(head, G.sphere, mHair, [0, 0.135, -0.02], [0.292, 0.235, 0.29]);
      part(head, G.sphereLow, mHair, [0, -0.02, -0.2], [0.24, 0.23, 0.12]);
      part(head, G.box, mHair, [0.1, 0.17, 0.235], [0.19, 0.075, 0.06], [0.25, 0, -0.25], false);
      part(head, G.box, mHair, [-0.08, 0.18, 0.235], [0.18, 0.075, 0.06], [0.25, 0, 0.28], false);
    }
    if (cls === 'warrior') {
      part(head, G.torus, mTrim, [0, 0.14, 0], [0.288, 0.295, 0.1], [Math.PI / 2, 0, 0], false);
      part(head, G.cone, mTrim, [0, 0.25, 0.215], [0.055, 0.15, 0.04], [0.2, 0, 0], false);
    } else if (cls === 'shaman') {
      part(head, G.torus, mTrim, [0, 0.12, 0], [0.286, 0.295, 0.14], [Math.PI / 2, 0, 0], false);
      // pióra
      const featherCols = [0x6cf7de, 0xef8a4b, 0xe8e1cf, 0x3f9f9b, 0xf2c15c];
      for (let i = -2; i <= 2; i++) {
        const a = i * 0.33;
        const fm = mat(featherCols[i + 2], { rough: 0.8 });
        part(head, G.cone, fm, [Math.sin(a) * 0.26, 0.37 + (2 - Math.abs(i)) * 0.035, -0.1 + Math.cos(a) * 0.04], [0.06, 0.4 + (2 - Math.abs(i)) * 0.06, 0.035], [-0.3, 0, -a * 1.15], false);
      }
    }
  }

  // broda
  if (st.beard != null) {
    const mBeard = mat(st.beard, { rough: 0.92 });
    const long = st.npc === 'elder';
    part(head, G.cone, mBeard, [0, long ? -0.33 : -0.22, 0.16], [long ? 0.18 : 0.2, long ? 0.62 : 0.34, 0.13], [long ? 0.2 : 0.12, 0, 0], false);
    if (!low) {
      part(head, G.sphereLow, mBeard, [0.11, -0.07, 0.245], [0.135, 0.045, 0.06], [0, 0, -0.22], false);
      part(head, G.sphereLow, mBeard, [-0.11, -0.07, 0.245], [0.135, 0.045, 0.06], [0, 0, 0.22], false);
    }
  }

  // ---- broń ----
  let weapon = null;
  let baseArmR = -0.16, baseArmL = -0.1, baseArmRz = 0.06, baseArmLz = -0.06;
  if (st.weaponType === 'sword') {
    baseArmR = -0.2;
    weapon = buildSword(armR, { trim: st.trim, accent: st.accent, edge: st.edge, glow: st.glow }, low);
  } else if (st.weaponType === 'staff') {
    baseArmR = st.npc === 'elder' ? -0.25 : -0.18;
    weapon = buildStaff(armR, { wood: st.npc === 'elder' ? 0xd9d2c2 : undefined, trim: st.trim, orb: st.orb, glow: st.glow }, { orbEi: 1.5 });
  } else if (st.weaponType === 'totem') {
    baseArmR = -0.2;
    weapon = buildSkullStaff(armR, { trim: st.trim, glow: st.glow });
  } else if (st.weaponType === 'bow' || st.weaponType === 'rod') {
    baseArmL = st.weaponType === 'rod' ? -0.48 : -1.16;
    baseArmR = st.weaponType === 'rod' ? -0.5 : -0.16;
    baseArmRz = st.weaponType === 'rod' ? -0.18 : 0.04;
    baseArmLz = st.weaponType === 'rod' ? 0.14 : -0.08;
    weapon = st.weaponType === 'rod' ? buildFishingRod(armR, {}) : buildBow(armL, { trim: st.trim, wood: 0x6d4a2b, glow: st.glow }, low);
  } else if (st.weaponType === 'hammer') {
    baseArmR = -0.22;
    weapon = buildHammer(armR, { trim: st.trim });
  }

  // ---- stan animacji ----
  const model = {
    root, rig, body, head, armR, armL, legR, legL, capePivot, capeMesh, weapon, style: st, cls,
    phase: (opts.seed || 0) * 1.7, action: null, plus: 0, time: 0, moving: false, seed: opts.seed || 0,
    baseArmR, baseArmL, baseArmRz, baseArmLz, height: 2.18, isHero: true,
    playAction(type, dur = 0.5) { this.action = { type, t: 0, dur }; },
    getTipWorld(out) { if (weapon && weapon.tip) return weapon.tip.getWorldPosition(out); return this.head.getWorldPosition(out); },
    setPlus(plus) {
      this.plus = plus;
      if (!weapon) return;
      const p = plus || 0;
      if (weapon.edge) weapon.edge.visible = p >= 3;
      if (weapon.glow) {
        if (weapon.kind === 'bow') { weapon.glow.visible = false; }
        else {
          weapon.glow.visible = p >= 1;
          const col = p >= 7 ? '#ff8b3d' : p >= 3 ? '#b47bff' : '#8ec5ff';
          weapon.glow.material.color.set(col);
          weapon.glow.material.opacity = Math.min(0.9, 0.35 + p * 0.07);
          const s = 0.75 + Math.min(1.1, p * 0.12);
          weapon.glow.scale.set(s * (p >= 3 ? 1.35 : 1), s * (p >= 3 ? 1.35 : 1), 1);
          if (weapon.edge) { weapon.edge.material.emissive.set(col); }
        }
      }
      if (weapon.orb) { weapon.orb.material.emissiveIntensity = 1.3 + Math.min(1.2, p * 0.12); }
      this.weaponPlus = p;
    },
    update(dt, time, moving = false, moveFactor = 1) {
      this.time = time;
      this.moving = moving;
      const mf = moving ? Math.max(0.55, Math.min(1.4, moveFactor)) : 0;
      if (moving) this.phase += dt * (cls === 'archer' ? 8.2 : cls === 'warrior' ? 7.4 : 7.0) * mf;
      const s = Math.sin(this.phase), c = Math.cos(this.phase);
      const tw = time * 1.7 + this.seed * 1.31;
      let legRx = moving ? s * 0.68 * mf : 0;
      let legLx = moving ? -s * 0.68 * mf : 0;
      let armRx = baseArmR + (moving ? s * 0.22 * mf : Math.sin(tw) * 0.03);
      let armLx = baseArmL + (moving ? -s * 0.4 * mf : Math.sin(tw + 0.8) * 0.03);
      let armRz = baseArmRz, armLz = baseArmLz, armRy = 0, armLy = 0;
      let armRrotZBase = baseArmRz, armLrotZBase = baseArmLz;
      if (st.weaponType === 'rod') armRrotZBase = baseArmRz;
      let bodyX = moving ? 0.045 : 0;
      let bodyY = moving ? s * 0.065 * mf : Math.sin(time * 0.85 + this.seed) * 0.02;
      let bob = moving ? Math.abs(Math.sin(this.phase)) * 0.055 * mf : Math.sin(time * 2 + this.seed) * 0.014;
      let capeX = 0.15 + (moving ? 0.16 + Math.sin(time * 4.8 + this.seed) * 0.045 : Math.sin(time * 1.6 + this.seed) * 0.035);
      let rigRx = 0, rigRz = moving ? c * 0.025 * mf : 0, yOff = 0;
      let headX = moving ? -0.03 : Math.sin(tw * 0.5) * 0.02;

      if (this.action) {
        const a = this.action;
        a.t += dt;
        const p = Math.min(1, a.t / a.dur);
        const sn = Math.sin(p * Math.PI);
        switch (a.type) {
          case 'attack': {
            if (p < 0.36) {
              const q = p / 0.36, e = q * q;
              armRx = baseArmR - e * 2.1;
              bodyY = -0.42 * e;
              bodyX = -0.06 * e;
              armRz = baseArmRz + 0.3 * e;
              armLx = baseArmL - 0.35 * e;
              legRx = 0.2 * e; legLx = -0.15 * e;
            } else {
              const q = (p - 0.36) / 0.64, e = 1 - Math.pow(1 - q, 2.2);
              armRx = baseArmR - 2.1 + e * 2.3;
              bodyY = -0.42 + e * 0.95;
              bodyX = -0.06 + e * 0.24;
              armRz = baseArmRz + 0.3 - e * 0.26;
              armLx = baseArmL - 0.35 + e * 0.3;
              armLz = baseArmLz - 0.35 * sn;
              legRx = 0.2 - e * 0.2; legLx = -0.15 + e * 0.15;
            }
            rigRz = 0; bob += sn * 0.03;
            break;
          }
          case 'shoot': {
            if (p < 0.58) {
              const q = p / 0.58;
              armRx = baseArmR - 1.25 * q;
              armRy = -0.42 * q;
              bodyY = -0.24 * q;
            } else {
              const q = (p - 0.58) / 0.42, e = 1 - Math.pow(1 - q, 3);
              armRx = baseArmR - 1.25 + e * 1.45;
              armRy = -0.42 + e * 0.42;
              bodyY = -0.24 + e * 0.38;
            }
            armLx = baseArmL + 0.02 * sn;
            armLz = baseArmLz + 0.04;
            break;
          }
          case 'cast': {
            const q = Math.sin(Math.min(1, p * 1.15) * Math.PI);
            armRx = baseArmR - 1.12 * q;
            armRz = baseArmRz + 0.16 * q;
            armLx = baseArmL - 0.5 * q;
            armLz = baseArmLz - 0.45 * q;
            bodyX = -0.04 * q + 0.05 * Math.max(0, p - 0.6) * 2.5 * q;
            bob += 0.035 * q;
            capeX += 0.16 * q;
            legLx = -0.14 * q; legRx = 0.14 * q;
            break;
          }
          case 'hit': {
            rigRx = -0.17 * sn; bodyX = -0.12 * sn; armRz = baseArmRz + 0.25 * sn; armLz = baseArmLz - 0.25 * sn;
            break;
          }
          case 'fish': {
            armRx = -1.12; armRy = -0.38; armRz = baseArmRz;
            armLx = -1.0; armLy = 0.32; armLz = baseArmLz - 0.12;
            bodyX = 0.05 + 0.025 * sn;
            legLx = -0.12; legRx = 0.12;
            bob *= 0.3; capeX = 0.1;
            break;
          }
          case 'gather': {
            bodyX = 0.62 * sn - 0.05;
            armRx = baseArmR - 0.75 * sn;
            armLx = baseArmL - 0.6 * sn;
            yOff = -0.1 * sn;
            capeX = 0.1;
            break;
          }
          case 'cheer': {
            const q = 0.55 + 0.45 * Math.sin(p * Math.PI * 2);
            armRx = baseArmR - 2.55 * q; armRz = baseArmRz + 0.35 * q;
            armLx = baseArmL - 2.55 * q; armLz = baseArmLz - 0.35 * q;
            bob += Math.abs(Math.sin(p * Math.PI * 3)) * 0.1;
            break;
          }
          case 'drink': {
            armRx = baseArmR - 1.85 * sn; armRy = -0.35 * sn; armRz = baseArmRz - 0.2 * sn;
            bodyX = -0.06 * sn;
            break;
          }
          case 'death': {
            rigRx = -p * 1.4; yOff = sn * 0.12;
            armRx = baseArmR - 0.7 * sn; armLx = baseArmL - 0.9 * sn;
            armRz = baseArmRz + 0.5 * sn; armLz = baseArmLz - 0.5 * sn;
            legLx = -0.3 * sn; legRx = 0.25 * sn;
            capeX = 0.05;
            break;
          }
          case 'dash': {
            bodyX = 0.35 * sn; armRx = baseArmR - 0.9 * sn; armLx = baseArmL + 0.5 * sn;
            capeX += 0.5 * sn;
            break;
          }
          default: break;
        }
        if (a.t >= a.dur) this.action = null;
      }

      // ruch kończyn
      legR.rotation.x = legRx;
      legL.rotation.x = legLx;
      armR.rotation.set(armRx, armRy, armRz);
      armL.rotation.set(armLx, armLy, armLz);
      body.rotation.set(bodyX, bodyY, 0);
      head.rotation.x = headX;
      rig.position.y = bob + yOff;
      rig.rotation.x = rigRx;
      rig.rotation.z = rigRz;
      if (capePivot) capePivot.rotation.x = capeX;
      // łuk zawsze pionowo, mimo uniesionego ramienia
      if (weapon && weapon.kind === 'bow') weapon.group.rotation.x = -armL.rotation.x;
      // lekkie pulsowanie kryształu / ognika
      if (weapon && weapon.orb) {
        const base = 1.3 + Math.min(1.2, (this.weaponPlus || 0) * 0.12);
        weapon.orb.material.emissiveIntensity = base + Math.sin(time * 4 + this.seed) * 0.25;
      }
      if (weapon && weapon.kind === 'sword' && weapon.edge && weapon.edge.visible) {
        weapon.edge.material.emissiveIntensity = 0.8 + Math.sin(time * 5) * 0.25;
      }
    },
  };
  model.setPlus(0);
  return model;
}

// ---------------------------------------------------------------------------
// Kupiec Borak — osobny, przysadzisty model z brzuszkiem i czapką
// ---------------------------------------------------------------------------

export function createMerchantModel(opts = {}) {
  const seed = opts.seed || 0;
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);
  root.scale.setScalar(0.95);
  const skin = mat(0xd9a47a, { rough: 0.82 });
  const tunic = mat(0xb8793b, { rough: 0.9 });
  const vest = mat(0x6e3324, { rough: 0.86 });
  const gold = mat(0xe0bf6a, { rough: 0.36, metal: 0.65 });
  const dark = mat(0x2a211b, { rough: 0.9 });
  const cream = mat(0xe8dcc0, { rough: 0.9 });
  // nogi
  const legR = makeGroup(rig, [0.22, 0.72, 0]);
  const legL = makeGroup(rig, [-0.22, 0.72, 0]);
  for (const leg of [legR, legL]) {
    part(leg, G.cyl, mat(0x533925, { rough: 0.9 }), [0, -0.2, 0], [0.15, 0.4, 0.16]);
    part(leg, G.box, dark, [0, -0.63, 0.08], [0.29, 0.18, 0.42]);
  }
  const body = makeGroup(rig, [0, 0.92, 0]);
  // wielki brzuch
  part(body, G.sphere, tunic, [0, 0.2, 0.05], [0.54, 0.52, 0.46]);
  part(body, G.sphere, vest, [0, 0.46, 0.02], [0.5, 0.3, 0.38]);
  // złote guziki
  for (let i = 0; i < 3; i++) part(body, G.sphereLow, gold, [0, 0.34 - i * 0.14, 0.47 - i * 0.025], [0.045, 0.045, 0.03], [0, 0, 0], false);
  // pas z mieszkami
  part(body, G.cyl, mat(0x4b2f1e, { rough: 0.9 }), [0, 0.03, 0.05], [0.5, 0.09, 0.45]);
  part(body, G.box, gold, [0.05, 0.03, 0.5], [0.13, 0.13, 0.05]);
  part(body, G.sphere, mat(0x6e4a2e, { rough: 0.92 }), [0.3, 0.02, 0.34], [0.13, 0.15, 0.11]);
  // ramiona
  const armR = makeGroup(body, [0.5, 0.48, 0]);
  const armL = makeGroup(body, [-0.5, 0.48, 0]);
  for (const arm of [armR, armL]) {
    part(arm, G.cyl, tunic, [0, -0.22, 0], [0.135, 0.4, 0.14]);
    part(arm, G.cyl, vest, [0, -0.4, 0], [0.14, 0.1, 0.14]);
    part(arm, G.sphereLow, skin, [0, -0.55, 0], [0.11, 0.12, 0.11]);
  }
  // głowa
  const head = makeGroup(body, [0, 0.88, 0.03]);
  part(body, G.cyl, skin, [0, 0.68, 0.03], [0.13, 0.14, 0.13]);
  part(head, G.sphere, skin, [0, 0, 0.02], [0.3, 0.31, 0.28]);
  part(head, G.sphereLow, skin, [0.07, -0.03, 0.3], [0.075, 0.075, 0.085]);
  for (const x of [-0.1, 0.1]) {
    part(head, G.box, mat(0x2a1e17), [x, 0.04, 0.275], [0.05, 0.05, 0.03], [0, 0, 0], false);
    part(head, G.sphereLow, cream, [x, -0.06, 0.28], [0.12, 0.055, 0.055], [0, 0, x > 0 ? 0.28 : -0.28], false);
  }
  part(head, G.sphereLow, cream, [0, -0.14, 0.22], [0.14, 0.13, 0.12]);
  // wąsy
  part(head, G.sphereLow, mat(0x4a3020, { rough: 0.9 }), [0.15, -0.075, 0.27], [0.14, 0.05, 0.06], [0, 0, -0.3], false);
  part(head, G.sphereLow, mat(0x4a3020, { rough: 0.9 }), [-0.15, -0.075, 0.27], [0.14, 0.05, 0.06], [0, 0, 0.3], false);
  // czerwony fez z frędzlem
  part(head, G.cyl, mat(0x9a2f2a, { rough: 0.85 }), [0, 0.36, -0.01], [0.26, 0.3, 0.25]);
  part(head, G.cyl, gold, [0, 0.22, -0.01], [0.275, 0.045, 0.265]);
  part(head, G.cyl, mat(0x1f1a19, { rough: 0.7 }), [0.04, 0.54, -0.02], [0.014, 0.14, 0.014], [0, 0, -0.25], false);
  // peleryna kupiecka z futrem
  const capePivot = makeGroup(body, [0, 0.62, -0.27]);
  part(capePivot, capeGeometry(0.92, 0.9, 0.07), mat(0x6e2f26, { rough: 0.94, side: THREE.DoubleSide }), [0, 0, 0]);
  part(capePivot, G.sphere, cream, [0, 0.0, 0.0], [0.47, 0.12, 0.15], [0, 0, 0], false);
  // mieszek w lewej dłoni
  part(armL, G.sphere, mat(0x5e3f28, { rough: 0.9 }), [0, -0.64, 0.02], [0.16, 0.2, 0.14]);
  part(armL, G.sphereLow, gold, [0.05, -0.7, 0.12], [0.12, 0.06, 0.06], [0, 0, 0], false);

  const model = {
    root, rig, body, head, armR, armL, legR, legL, capePivot, style: { cls: 'merchant', glow: 0xe0bf6a },
    phase: 0, action: null, seed, isHero: true, isMerchant: true, height: 2.1,
    playAction(type, dur = 0.6) { this.action = { type, t: 0, dur }; },
    getTipWorld(out) { return head.getWorldPosition(out); },
    update(dt, time, moving = false) {
      const tw = time * 1.4 + seed;
      let bob = Math.sin(time * 2 + seed) * 0.016;
      let armRz = 0.12, armLz = -0.1, armRx = -0.15 + Math.sin(tw) * 0.04, armLx = -0.25 + Math.sin(tw + 0.8) * 0.04;
      let bodyY = Math.sin(time * 0.7 + seed) * 0.05;
      let capeX = 0.12 + Math.sin(time * 1.5 + seed) * 0.03;
      if (this.action) {
        const a = this.action; a.t += dt; const p = Math.min(1, a.t / a.dur); const sn = Math.sin(p * Math.PI);
        if (a.type === 'cheer') { armRz = 0.12 + 1.7 * sn; armRx = -0.15 - 1.3 * sn; bob += Math.abs(sn) * 0.06; bodyY = Math.sin(p * Math.PI * 4) * 0.15; }
        if (p >= 1) this.action = null;
      }
      armR.rotation.set(armRx, 0, armRz);
      armL.rotation.set(armLx, 0, armLz);
      body.rotation.y = bodyY;
      rig.position.y = bob;
      capePivot.rotation.x = capeX;
    },
  };
  return model;
}
