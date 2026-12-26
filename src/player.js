import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createBagItemMesh } from './items.js';

function mat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.02, ...extra });
}

function makeRecycleBadgeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.fillStyle = '#c8f23c';
  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#0b4a4f';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Three chunky chasing arrows forming a recycling triangle.
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(128, 132);
    ctx.rotate((i * Math.PI * 2) / 3 + Math.PI / 6);
    ctx.beginPath();
    ctx.moveTo(-42, 34);
    ctx.lineTo(-8, -48);
    ctx.lineTo(38, -36);
    ctx.stroke();
    ctx.fillStyle = '#0b4a4f';
    ctx.beginPath();
    ctx.moveTo(25, -64);
    ctx.lineTo(66, -28);
    ctx.lineTo(20, -12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#0b4a4f';
  ctx.beginPath();
  ctx.arc(128, 132, 17, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function bagLayout(capacity) {
  let cols;
  if (capacity <= 1) cols = 1;
  else if (capacity <= 2) cols = 2;
  else if (capacity <= 4) cols = 2;
  else if (capacity <= 9) cols = 3;
  else if (capacity <= 12) cols = 4;
  else cols = 5;
  const rows = Math.ceil(capacity / cols);
  return {
    cols,
    rows,
    spacingX: 0.255,
    spacingZ: 0.2,
    packW: Math.max(1.22, cols * 0.255 + 0.3),
    packD: Math.max(0.56, rows * 0.2 + 0.26),
  };
}

export function createPlayer(scene) {
  const M = {
    hoodie: mat(0x14a897),
    hoodieDark: mat(0x0b7c72),
    pants: mat(0x263f6b),
    shoe: mat(0xfff8ea),
    sole: mat(0xf2e7cf),
    accent: mat(0xc8f23c),
    skin: mat(0xffd0a4, { roughness: 0.62 }),
    hair: mat(0x4b2d20, { roughness: 0.85 }),
    eye: mat(0x1c2529, { roughness: 0.35 }),
    white: mat(0xffffff, { roughness: 0.25 }),
    blush: new THREE.MeshBasicMaterial({ color: 0xff8a7a, transparent: true, opacity: 0.55 }),
    pack: mat(0x0d6268, { roughness: 0.6 }),
    packDark: mat(0x08474c, { roughness: 0.65 }),
    gold: mat(0xffcb3d, { metalness: 0.35, roughness: 0.32 }),
    smile: new THREE.MeshBasicMaterial({ color: 0x5b2b1f }),
    packOpening: new THREE.MeshBasicMaterial({ color: 0x052f33 }),
    badge: new THREE.MeshBasicMaterial({ map: makeRecycleBadgeTexture(), transparent: true }),
  };

  const root = new THREE.Group();
  root.name = 'player';
  const rig = new THREE.Group();
  root.add(rig);

  // Torso
  const torso = new THREE.Mesh(new RoundedBoxGeometry(1.26, 1.42, 0.72, 4, 0.14), M.hoodie);
  torso.position.y = 1.95;
  rig.add(torso);

  const pocket = new THREE.Mesh(new RoundedBoxGeometry(0.74, 0.34, 0.1, 3, 0.05), M.hoodieDark);
  pocket.position.set(0, 1.72, 0.35);
  rig.add(pocket);

  const zipper = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.16, 0.025), M.accent);
  zipper.position.set(0, 2.03, 0.37);
  rig.add(zipper);

  for (const side of [-1, 1]) {
    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.28, 8), M.white);
    string.position.set(side * 0.16, 2.47, 0.38);
    string.rotation.z = side * 0.12;
    rig.add(string);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.06, 10), M.accent);
    tip.position.set(side * 0.175, 2.32, 0.38);
    rig.add(tip);
  }

  const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 24), M.gold);
  badge.rotation.x = Math.PI / 2;
  badge.position.set(0.43, 2.26, 0.375);
  rig.add(badge);
  const badgeDot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 20), M.hoodieDark);
  badgeDot.rotation.x = Math.PI / 2;
  badgeDot.position.set(0.43, 2.26, 0.385);
  rig.add(badgeDot);

  // Arms
  const armGeo = new RoundedBoxGeometry(0.46, 1.22, 0.56, 3, 0.14);
  const handGeo = new RoundedBoxGeometry(0.4, 0.32, 0.48, 3, 0.1);
  const cuffGeo = new RoundedBoxGeometry(0.48, 0.12, 0.58, 2, 0.045);
  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.85, 2.56, 0);
    const arm = new THREE.Mesh(armGeo, M.hoodie);
    arm.position.y = -0.57;
    const cuff = new THREE.Mesh(cuffGeo, M.hoodieDark);
    cuff.position.y = -1.05;
    const hand = new THREE.Mesh(handGeo, M.skin);
    hand.position.y = -1.24;
    pivot.add(arm, cuff, hand);
    pivot.rotation.z = side * 0.07;
    rig.add(pivot);
    return pivot;
  }
  const armL = makeArm(-1);
  const armR = makeArm(1);

  // Legs
  const legGeo = new RoundedBoxGeometry(0.5, 1.12, 0.6, 3, 0.12);
  const shoeGeo = new RoundedBoxGeometry(0.54, 0.26, 0.78, 3, 0.1);
  const soleGeo = new RoundedBoxGeometry(0.56, 0.08, 0.8, 2, 0.035);
  const stripeGeo = new THREE.BoxGeometry(0.56, 0.07, 0.12);
  function makeLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.335, 1.3, 0);
    const leg = new THREE.Mesh(legGeo, M.pants);
    leg.position.y = -0.56;
    const shoe = new THREE.Mesh(shoeGeo, M.shoe);
    shoe.position.set(0, -1.12, 0.08);
    const sole = new THREE.Mesh(soleGeo, M.sole);
    sole.position.set(0, -1.245, 0.09);
    const stripe = new THREE.Mesh(stripeGeo, M.accent);
    stripe.position.set(0, -1.07, 0.26);
    pivot.add(leg, shoe, sole, stripe);
    rig.add(pivot);
    return pivot;
  }
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  // Head
  const head = new THREE.Group();
  head.position.y = 3.2;
  rig.add(head);

  const face = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.95, 0.94, 4, 0.18), M.skin);
  head.add(face);

  const hairTop = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.3, 0.98, 3, 0.12), M.hair);
  hairTop.position.set(0, 0.385, -0.02);
  head.add(hairTop);
  const hairBack = new THREE.Mesh(new RoundedBoxGeometry(1.04, 0.52, 0.24, 3, 0.1), M.hair);
  hairBack.position.set(0, 0.17, -0.4);
  head.add(hairBack);
  const hairSwoop = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.2, 0.22, 2, 0.08), M.hair);
  hairSwoop.position.set(-0.14, 0.37, 0.4);
  hairSwoop.rotation.z = 0.12;
  head.add(hairSwoop);
  for (const side of [-1, 1]) {
    const sideburn = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.34, 0.42, 2, 0.04), M.hair);
    sideburn.position.set(side * 0.49, 0.15, -0.07);
    head.add(sideburn);

    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 12), M.eye);
    eye.scale.set(1, 1.35, 0.6);
    eye.position.set(side * 0.22, 0.05, 0.462);
    head.add(eye);

    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), M.white);
    glint.position.set(side * 0.195, 0.095, 0.513);
    head.add(glint);

    const blush = new THREE.Mesh(new THREE.CircleGeometry(0.075, 16), M.blush);
    blush.scale.y = 0.6;
    blush.position.set(side * 0.345, -0.045, 0.472);
    head.add(blush);
  }
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.028, 8, 22, Math.PI), M.smile);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.035, 0.478);
  head.add(smile);

  // Backpack (rebuilt when capacity changes)
  const packGroup = new THREE.Group();
  rig.add(packGroup);
  const packItems = new THREE.Group();
  packGroup.add(packItems);
  let packInfo = { capacity: 1, ...bagLayout(1), centerZ: -0.365 - 0.56 / 2 };
  let packTime = 0;

  function rebuildPack(capacity, items = []) {
    while (packGroup.children.length) {
      const child = packGroup.children[0];
      packGroup.remove(child);
      if (child !== packItems) child.geometry?.dispose?.();
    }
    while (packItems.children.length) packItems.remove(packItems.children[0]);
    const layout = bagLayout(capacity);
    const centerZ = -0.365 - layout.packD / 2;
    packInfo = { capacity, ...layout, centerZ };

    const packH = 1.12;
    const centerY = 2.72 - packH / 2;
    const backZ = centerZ - layout.packD / 2;

    const body = new THREE.Mesh(new RoundedBoxGeometry(layout.packW, packH, layout.packD, 4, 0.16), M.pack);
    body.position.set(0, centerY, centerZ);
    body.castShadow = true;
    packGroup.add(body);

    const opening = new THREE.Mesh(new THREE.PlaneGeometry(layout.packW * 0.84, layout.packD * 0.8), M.packOpening);
    opening.rotation.x = -Math.PI / 2;
    opening.position.set(0, 2.725, centerZ);
    packGroup.add(opening);

    const backPocket = new THREE.Mesh(new RoundedBoxGeometry(layout.packW * 0.64, 0.42, 0.12, 3, 0.055), M.packDark);
    backPocket.position.set(0, 1.93, backZ - 0.045);
    backPocket.castShadow = true;
    packGroup.add(backPocket);

    const pocketStripe = new THREE.Mesh(new RoundedBoxGeometry(layout.packW * 0.64, 0.065, 0.04, 2, 0.02), M.accent);
    pocketStripe.position.set(0, 2.07, backZ - 0.11);
    packGroup.add(pocketStripe);

    const badgeBack = new THREE.Mesh(new THREE.CircleGeometry(0.185, 28), M.badge);
    badgeBack.position.set(0, 2.48, backZ - 0.012);
    badgeBack.rotation.y = Math.PI;
    packGroup.add(badgeBack);

    // Chunky buckle on each side of the pack
    for (const side of [-1, 1]) {
      const buckle = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.16, 0.06, 2, 0.02), M.accent);
      buckle.position.set(side * layout.packW * 0.34, 2.62, backZ - 0.025);
      packGroup.add(buckle);
    }

    // Keep the pile of packaging at the top of the group for clean rendering.
    packGroup.add(packItems);
    setBag(items, -1);
  }

  function slotPosition(index) {
    const { cols, rows, spacingX, spacingZ, centerZ } = packInfo;
    const row = Math.floor(index / cols);
    const col = index % cols;
    const inRow = row === rows - 1 ? packInfo.capacity - cols * (rows - 1) : cols;
    const x = (col - (inRow - 1) / 2) * spacingX;
    const z = centerZ - packInfo.packD / 2 + 0.2 + row * spacingZ;
    return { x, z };
  }

  function setBag(items = [], animateIndex = -1) {
    while (packItems.children.length) packItems.remove(packItems.children[0]);
    items.forEach((type, index) => {
      const isBottle = String(type).startsWith('bottle');
      const scale = isBottle ? 0.64 : 0.74;
      const mesh = createBagItemMesh(type, scale);
      mesh.traverse((o) => { o.castShadow = false; });
      const { x, z } = slotPosition(index);
      mesh.position.set(x, 2.545, z);
      mesh.rotation.y = (index % 2 === 0 ? 1 : -1) * 0.45;
      mesh.userData.targetScale = scale;
      mesh.userData.popAt = index === animateIndex ? packTime : -10;
      if (index === animateIndex) mesh.scale.setScalar(0.001);
      packItems.add(mesh);
    });
  }

  rig.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });

  scene.add(root);

  // Soft contact blob keeps the character grounded, especially mid-jump.
  const blobMat = new THREE.MeshBasicMaterial({ color: 0x133c2f, transparent: true, opacity: 0.24, depthWrite: false });
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.86, 28), blobMat);
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.035;
  blob.renderOrder = 1;
  scene.add(blob);

  const state = {
    cycle: 0,
    moveBlend: 0,
  };

  function update(dt, time, { moving = false, speed = 0, grounded = true } = {}) {
    packTime += dt;
    const targetBlend = moving && grounded ? 1 : 0;
    state.moveBlend += (targetBlend - state.moveBlend) * Math.min(1, dt * 11);
    if (moving) state.cycle += dt * speed * 1.72;
    const blend = state.moveBlend;
    const swing = Math.sin(state.cycle) * blend;

    legL.rotation.x = swing * 0.86;
    legR.rotation.x = -swing * 0.86;
    armL.rotation.x = -swing * 0.7;
    armR.rotation.x = swing * 0.7;

    const idleSway = Math.sin(time * 2.1) * (1 - blend);
    armL.rotation.z = -0.07 - idleSway * 0.025;
    armR.rotation.z = 0.07 + Math.sin(time * 2.1 + 0.4) * 0.025 * (1 - blend);

    if (!grounded) {
      legL.rotation.x = -0.42;
      legR.rotation.x = 0.34;
      armL.rotation.x = -0.85;
      armR.rotation.x = -0.85;
      armL.rotation.z = -0.34;
      armR.rotation.z = 0.34;
    }

    rig.position.y = Math.abs(Math.sin(state.cycle)) * 0.075 * blend + Math.sin(time * 2.2) * 0.022 * (1 - blend);
    rig.rotation.x = 0.06 * blend;
    rig.rotation.z = Math.sin(state.cycle) * 0.025 * blend;
    packGroup.rotation.z = -Math.sin(state.cycle) * 0.035 * blend;
    head.rotation.y = Math.sin(time * 0.65) * 0.09 * (1 - blend);
    head.rotation.z = Math.sin(time * 1.15) * 0.02;

    // Pop-in bounce for freshly collected packaging.
    for (const item of packItems.children) {
      const age = packTime - item.userData.popAt;
      const target = item.userData.targetScale || 0.65;
      if (age < 0) continue;
      if (age < 0.3) {
        const t = age / 0.3;
        const c1 = 1.70158;
        const c3 = c1 + 1;
        const eased = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
        item.scale.setScalar(Math.max(0.001, target * (0.25 + 0.75 * eased) * Math.min(1, 0.3 + t * 2.4)));
      } else {
        item.scale.setScalar(target);
      }
    }

    // Keep blob aligned with the feet even while airborne.
    blob.position.x = root.position.x;
    blob.position.z = root.position.z;
    const lift = Math.max(0, root.position.y);
    const blobScale = Math.max(0.62, 1 - lift * 0.16);
    blob.scale.setScalar(blobScale);
    blobMat.opacity = Math.max(0.08, 0.24 - lift * 0.06);
  }

  rebuildPack(1, []);

  return { root, rig, packGroup, packItems, blob, setBag, rebuildPack, update };
}
