import * as THREE from 'three';
import { createPackagingMesh } from './items.js';

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

const COLOR_BOTTLE = 0x36c8ff;
const COLOR_CAN = 0xff8a4d;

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
    // Licznik odnowionych opakowań — butelki i puszki wracają na osiedle bez końca.
    this.restocked = 0;

    const ringGeo = new THREE.RingGeometry(0.56, 0.7, 44);
    ringGeo.rotateX(-Math.PI / 2);

    for (let i = 0; i < this.activeCount; i++) {
      const root = new THREE.Group();
      root.visible = false;
      root.name = `pickup-${i}`;
      const ringMat = new THREE.MeshBasicMaterial({
        color: COLOR_BOTTLE, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false, toneMapped: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.055;
      ring.renderOrder = 2;
      root.add(ring);

      const bottle = createPackagingMesh('bottle', 1.16);
      const can = createPackagingMesh('can', 1.3);
      for (const m of [bottle, can]) {
        m.visible = false;
        m.position.y = 0.56;
        m.traverse((o) => { if (o.isMesh) o.castShadow = false; });
        root.add(m);
      }
      // Sparkle dot hovering over each pickup for readability from far away.
      const sparkMat = new THREE.MeshBasicMaterial({ color: 0xfff7c9, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false });
      const spark = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), sparkMat);
      spark.position.y = 1.95;
      root.add(spark);

      scene.add(root);
      this.slots.push({
        index: i, root, ring, ringMat, bottle, can, spark, sparkMat,
        active: false, type: 'bottle', phase: i * 1.37, spawnedAt: -99, pointIndex: -1, scaleBottle: 1.16, scaleCan: 1.3,
      });
    }

    this.shufflePoints();
    for (const slot of this.slots) this.placeInitial(slot);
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
    slot.pointIndex = pointIndex;
    slot.root.position.set(pos.x, 0, pos.z);
    slot.type = Math.random() < 0.54 ? 'bottle' : 'can';
    const isBottle = slot.type === 'bottle';
    slot.bottle.visible = isBottle;
    slot.can.visible = !isBottle;
    slot.ringMat.color.setHex(isBottle ? COLOR_BOTTLE : COLOR_CAN);
    slot.ringMat.opacity = 0.8;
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
    const position = slot.root.position.clone();
    slot.active = false;
    slot.root.visible = false;
    // Szybkie odnowienie: nowa butelka lub puszka wraca po 2–4 sekundach.
    this.pending.push({ slot, at: time + 2.1 + Math.random() * 2.1 });
    return { type, position };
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

    for (const slot of this.slots) {
      if (!slot.active) continue;
      const age = time - slot.spawnedAt;
      const pop = age < 0.34 ? Math.max(0.01, easeOutBack(Math.max(0, age / 0.34))) : 1;
      const model = slot.type === 'bottle' ? slot.bottle : slot.can;
      const base = slot.type === 'bottle' ? slot.scaleBottle : slot.scaleCan;
      model.scale.setScalar(base * pop);
      model.position.y = 0.56 + Math.sin(time * 2.3 + slot.phase) * 0.11;
      model.rotation.y = time * 1.3 + slot.phase;
      slot.ring.scale.setScalar(0.94 + 0.09 * Math.sin(time * 3.1 + slot.phase));
      slot.ringMat.opacity = 0.66 + 0.22 * Math.sin(time * 3.1 + slot.phase);
      slot.spark.position.y = 1.98 + Math.sin(time * 2.8 + slot.phase * 1.7) * 0.1;
      slot.spark.rotation.y = time * 2 + slot.phase;
      const ss = 0.85 + 0.25 * Math.sin(time * 4 + slot.phase);
      slot.spark.scale.setScalar(ss);
      slot.sparkMat.opacity = 0.65 + 0.3 * Math.sin(time * 4 + slot.phase);
    }
  }
}
