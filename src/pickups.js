import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createPackagingMesh } from './items.js';
import { GOLD_EVERY } from './config.js';

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

const COLOR_BOTTLE = 0x36c8ff;
const COLOR_CAN = 0xff8a4d;

// Merge all parts of a packaging model that share a material into one geometry,
// so every bottle/can type needs only a few instanced draw calls on the whole map.
function buildInstancedPackaging(type) {
  const template = createPackagingMesh(type, 1);
  template.updateMatrixWorld(true);
  const byMaterial = new Map();
  template.traverse((o) => {
    if (!o.isMesh) return;
    const geo = o.geometry.clone();
    geo.applyMatrix4(o.matrixWorld);
    const list = byMaterial.get(o.material) || [];
    list.push(geo);
    byMaterial.set(o.material, list);
  });
  return [...byMaterial.entries()].map(([material, geometries]) => {
    const merged = geometries.length > 1 ? mergeGeometries(geometries, false) : geometries[0];
    if (geometries.length > 1) geometries.forEach((g) => g.dispose?.());
    return { material, geometry: merged || geometries[0] };
  });
}

export class PickupManager {
  constructor(scene, spawnPoints, { activeCount = 22, world, avoid = null } = {}) {
    this.scene = scene;
    this.spawnPoints = spawnPoints;
    this.world = world;
    this.avoid = avoid;
    this.activeCount = Math.min(activeCount, Math.max(0, spawnPoints.length - 2));
    this.slots = [];
    this.pending = [];
    this.time = 0;
    // Licznik odnowionych opakowań — butelki i puszki wracają na miasto bez końca.
    this.restocked = 0;
    // Co GOLD_EVERY-te zrespione opakowanie jest złote (warte ×15).
    this.spawnCount = 0;

    const ringGeo = new THREE.RingGeometry(0.56, 0.7, 44);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMatBottle = new THREE.MeshBasicMaterial({
      color: COLOR_BOTTLE, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false, toneMapped: false,
    });
    const ringMatCan = new THREE.MeshBasicMaterial({
      color: COLOR_CAN, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false, toneMapped: false,
    });
    const ringMatGold = new THREE.MeshBasicMaterial({
      color: 0xffd23f, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false, toneMapped: false,
    });
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xfff7c9, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false,
    });
    const sparkGeo = new THREE.OctahedronGeometry(0.085, 0);

    const makeInstanced = (geometry, material, renderOrder = 0) => {
      const inst = new THREE.InstancedMesh(geometry, material, this.activeCount);
      const zero = new THREE.Matrix4().makeScale(0, 0, 0);
      for (let i = 0; i < this.activeCount; i++) inst.setMatrixAt(i, zero);
      inst.instanceMatrix.needsUpdate = true;
      inst.frustumCulled = false;
      inst.castShadow = false;
      inst.receiveShadow = false;
      inst.renderOrder = renderOrder;
      scene.add(inst);
      return inst;
    };

    this.bottleParts = buildInstancedPackaging('bottle').map(({ geometry, material }) => makeInstanced(geometry, material));
    this.canParts = buildInstancedPackaging('can').map(({ geometry, material }) => makeInstanced(geometry, material));
    this.bottleGoldParts = buildInstancedPackaging('bottle-gold').map(({ geometry, material }) => makeInstanced(geometry, material));
    this.canGoldParts = buildInstancedPackaging('can-gold').map(({ geometry, material }) => makeInstanced(geometry, material));
    this.ringBottle = makeInstanced(ringGeo, ringMatBottle, 2);
    this.ringCan = makeInstanced(ringGeo, ringMatCan, 2);
    this.ringGold = makeInstanced(ringGeo, ringMatGold, 2);
    this.spark = makeInstanced(sparkGeo, sparkMat, 0);
    this.dummy = new THREE.Object3D();
    this.zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
    this.allParts = [
      ...this.bottleParts, ...this.canParts, ...this.bottleGoldParts, ...this.canGoldParts,
      this.ringBottle, this.ringCan, this.ringGold, this.spark,
    ];

    for (let i = 0; i < this.activeCount; i++) {
      // Lightweight logical root; the actual meshes are instanced above.
      const root = new THREE.Object3D();
      root.visible = false;
      root.name = `pickup-${i}`;
      this.slots.push({
        index: i, root,
        active: false, type: 'bottle', golden: false, phase: i * 1.37, spawnedAt: -99, pointIndex: -1, scaleBottle: 1.16, scaleCan: 1.3,
      });
    }

    this.shufflePoints();
    for (const slot of this.slots) this.placeInitial(slot);
    this.syncInstances();
  }

  shufflePoints() {
    this.pointOrder = this.spawnPoints.map((_, i) => i);
    for (let i = this.pointOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.pointOrder[i], this.pointOrder[j]] = [this.pointOrder[j], this.pointOrder[i]];
    }
  }

  jitter(point) {
    if (!this.world) return { x: point.x, z: point.z };
    for (let attempt = 0; attempt < 16; attempt++) {
      const radius = attempt === 0 ? 0.25 : 0.72;
      const x = point.x + (Math.random() * 2 - 1) * radius;
      const z = point.z + (Math.random() * 2 - 1) * radius;
      if (this.world.isFree(x, z, 0.62)) return { x, z };
    }
    return { x: point.x, z: point.z };
  }

  usedPoints() {
    const used = new Set();
    for (const s of this.slots) if (s.active) used.add(s.pointIndex);
    return used;
  }

  choosePoint(playerPos = null, minDist = 0) {
    const used = this.usedPoints();
    const candidates = this.pointOrder.filter((idx) => {
      if (used.has(idx)) return false;
      if (!playerPos) return true;
      const p = this.spawnPoints[idx];
      const dx = p.x - playerPos.x;
      const dz = p.z - playerPos.z;
      return dx * dx + dz * dz > minDist * minDist;
    });
    if (!candidates.length) return -1;
    // Prefer points a little away from the player so items do not pop in their face.
    if (playerPos && candidates.length > 3) {
      for (let tries = 0; tries < 4; tries++) {
        const idx = candidates[Math.floor(Math.random() * candidates.length)];
        const p = this.spawnPoints[idx];
        const dx = p.x - playerPos.x;
        const dz = p.z - playerPos.z;
        if (dx * dx + dz * dz > (minDist + 2.5) * (minDist + 2.5)) return idx;
      }
    }
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  spawnSlot(slot, pointIndex, time, initial = false) {
    const point = this.spawnPoints[pointIndex];
    const pos = this.jitter(point);
    this.spawnCount += 1;
    slot.pointIndex = pointIndex;
    slot.root.position.set(pos.x, 0, pos.z);
    slot.type = Math.random() < 0.54 ? 'bottle' : 'can';
    slot.golden = this.spawnCount % GOLD_EVERY === 0;
    slot.root.visible = true;
    slot.active = true;
    slot.spawnedAt = initial ? -10 : time;
    slot.phase = Math.random() * Math.PI * 2;
  }

  placeInitial(slot) {
    const idx = this.choosePoint(this.avoid, this.avoid?.radius || 0);
    if (idx >= 0) this.spawnSlot(slot, idx, 0, true);
  }

  collect(slot, time) {
    if (!slot.active) return null;
    const type = slot.type;
    const golden = slot.golden;
    const position = slot.root.position.clone();
    slot.active = false;
    slot.root.visible = false;
    // Szybkie odnowienie: nowa butelka lub puszka wraca po 2–4 sekundach.
    this.pending.push({ slot, at: time + 2.1 + Math.random() * 2.1 });
    return { type, golden, position };
  }

  findNearest(pos, radius) {
    let best = null;
    let bestD2 = radius * radius;
    for (const slot of this.slots) {
      if (!slot.active) continue;
      const dx = slot.root.position.x - pos.x;
      const dz = slot.root.position.z - pos.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        best = slot;
      }
    }
    return best;
  }

  countNear(pos, radius) {
    let count = 0;
    const r2 = radius * radius;
    for (const slot of this.slots) {
      if (!slot.active) continue;
      const dx = slot.root.position.x - pos.x;
      const dz = slot.root.position.z - pos.z;
      if (dx * dx + dz * dz < r2) count++;
    }
    return count;
  }

  setMatrix(inst, index, x, y, z, rotY, scale) {
    const d = this.dummy;
    d.position.set(x, y, z);
    d.rotation.set(0, rotY, 0);
    d.scale.setScalar(scale);
    d.updateMatrix();
    inst.setMatrixAt(index, d.matrix);
  }

  syncInstances() {
    const time = this.time;
    const zero = this.zeroMatrix;
    for (const slot of this.slots) {
      const i = slot.index;
      const isBottle = slot.type === 'bottle';
      if (!slot.active) {
        for (const inst of this.allParts) inst.setMatrixAt(i, zero);
        continue;
      }
      const golden = slot.golden;
      const x = slot.root.position.x;
      const z = slot.root.position.z;
      const age = time - slot.spawnedAt;
      const pop = age < 0.34 ? Math.max(0.01, easeOutBack(Math.max(0, age / 0.34))) : 1;
      const base = (isBottle ? slot.scaleBottle : slot.scaleCan) * (golden ? 1.14 : 1);
      const bob = Math.sin(time * 2.3 + slot.phase) * 0.11;
      const rotY = time * (golden ? 1.8 : 1.3) + slot.phase;
      const activeParts = isBottle
        ? (golden ? this.bottleGoldParts : this.bottleParts)
        : (golden ? this.canGoldParts : this.canParts);
      for (const inst of this.allParts) {
        if (!activeParts.includes(inst)) inst.setMatrixAt(i, zero);
      }
      for (const inst of activeParts) this.setMatrix(inst, i, x, 0.56 + bob, z, rotY, base * pop);
      const ringActive = golden ? this.ringGold : (isBottle ? this.ringBottle : this.ringCan);
      const ringScale = (golden ? 1.18 : 0.94) + 0.09 * Math.sin(time * (golden ? 4.4 : 3.1) + slot.phase);
      this.setMatrix(ringActive, i, x, 0.055, z, 0, ringScale);
      const ss = (golden ? 1.15 : 0.85) + 0.25 * Math.sin(time * 4 + slot.phase);
      this.setMatrix(this.spark, i, x, (golden ? 2.35 : 1.98) + Math.sin(time * 2.8 + slot.phase * 1.7) * 0.1, z, time * 2 + slot.phase, ss);
    }
    for (const inst of this.allParts) inst.instanceMatrix.needsUpdate = true;
  }

  update(time, dt, playerPos) {
    this.time = time;

    // Respawn collected packaging after a short break.
    for (let i = this.pending.length - 1; i >= 0; i--) {
      const task = this.pending[i];
      if (time < task.at) continue;
      const pointIndex = this.choosePoint(playerPos, 4.0);
      if (pointIndex < 0) {
        task.at = time + 0.35;
        continue;
      }
      this.spawnSlot(task.slot, pointIndex, time, false);
      this.restocked++;
      this.pending.splice(i, 1);
    }

    this.syncInstances();
  }
}
