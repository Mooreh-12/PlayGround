import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

function mat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.12, ...extra });
}

/**
 * Mały robot sprzątający: jeździ po Sosnowcu, zbiera opakowania i oddaje je w kauciomacie.
 * Model patrzy w kierunku +Z (tak jak gracz), więc rotation.y = atan2(dx, dz).
 */
export function createRobot(scene) {
  const root = new THREE.Group();
  root.name = 'robot-sprzatajacy';
  root.visible = false;

  const rig = new THREE.Group();
  root.add(rig);

  const teal = mat(0x16a897);
  const tealDark = mat(0x0b6f6b);
  const cream = mat(0xfff7e6, { roughness: 0.45 });
  const charcoal = mat(0x24343a, { roughness: 0.7 });
  const lime = mat(0xc8f23c, { emissive: 0x8ecf08, emissiveIntensity: 0.9, roughness: 0.35 });
  const gold = mat(0xffcb3d, { metalness: 0.55, roughness: 0.28 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x9ffcf0, toneMapped: false });
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0x8bf0dd, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
  });

  // Podwozie i korpus.
  const chassis = new THREE.Mesh(new RoundedBoxGeometry(0.94, 0.28, 0.78, 3, 0.11), tealDark);
  chassis.position.y = 0.34;
  rig.add(chassis);

  const body = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.5, 0.82, 4, 0.2), teal);
  body.position.y = 0.66;
  rig.add(body);

  const stripe = new THREE.Mesh(new RoundedBoxGeometry(1.02, 0.12, 0.84, 2, 0.05), lime);
  stripe.position.y = 0.66;
  rig.add(stripe);

  // Głowa z ekranem-oczami i czułkiem.
  const head = new THREE.Group();
  head.position.set(0, 1.08, 0.05);
  const skull = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.5, 0.64, 4, 0.17), cream);
  head.add(skull);
  const visor = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.22, 0.1, 3, 0.08), charcoal);
  visor.position.set(0, 0.03, 0.3);
  head.add(visor);
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.CircleGeometry(0.055, 14), eyeMat);
    eye.position.set(sx * 0.14, 0.03, 0.358);
    head.add(eye);
  }
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.34, 8), charcoal);
  antenna.position.set(0.2, 0.38, 0);
  head.add(antenna);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), lime);
  beacon.position.set(0.2, 0.57, 0);
  head.add(beacon);
  rig.add(head);

  // Kosz z tyłu (z -Z) na zebrane opakowania.
  const basket = new THREE.Mesh(new RoundedBoxGeometry(0.74, 0.38, 0.46, 3, 0.08), tealDark);
  basket.position.set(0, 0.72, -0.55);
  rig.add(basket);
  const cargo = [];
  for (let i = 0; i < 3; i++) {
    const item = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.28, 10), i === 2 ? gold : (i === 0 ? mat(0x7fd9f2, { metalness: 0.1 }) : mat(0xff9a5a)));
    item.position.set(-0.22 + i * 0.22, 0.92, -0.55);
    item.visible = false;
    rig.add(item);
    cargo.push(item);
  }

  // Cztery kółka.
  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 16);
  const hubGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.17, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const wheel = new THREE.Group();
      wheel.position.set(sx * 0.5, 0.24, sz * 0.27);
      const tyre = new THREE.Mesh(wheelGeo, charcoal);
      tyre.rotation.z = Math.PI / 2;
      const hub = new THREE.Mesh(hubGeo, gold);
      hub.rotation.z = Math.PI / 2;
      wheel.add(tyre, hub);
      rig.add(wheel);
      wheels.push(wheel);
    }
  }

  // Delikatna poświata pod robotem.
  const glow = new THREE.Mesh(new THREE.RingGeometry(0.52, 0.72, 32), glowMat);
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = 0.045;
  scene.add(glow);

  rig.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  scene.add(root);

  let cargoCount = 0;

  function setCargo(count) {
    cargoCount = count;
    cargo.forEach((item, i) => { item.visible = i < Math.min(3, Math.ceil(count / 2)); });
  }

  function setActive(active) {
    root.visible = active;
    glow.visible = active;
    if (!active) setCargo(0);
  }

  function update(dt, time, { moving = false, speed = 0 } = {}) {
    if (!root.visible) return;
    const spin = moving ? speed : 0;
    for (const w of wheels) w.rotation.x -= spin * dt * 2.4;
    rig.position.y = Math.sin(time * 6.5) * 0.018 * (moving ? 1 : 0.35);
    beacon.material.emissiveIntensity = 0.75 + 0.35 * Math.sin(time * 6);
    glowMat.opacity = 0.28 + 0.08 * Math.sin(time * 3.4);
    glow.position.x = root.position.x;
    glow.position.z = root.position.z;
    const pulse = 1 + 0.04 * Math.sin(time * 4);
    glow.scale.setScalar(pulse);
    head.rotation.y = Math.sin(time * 1.8) * 0.16;
  }

  return { root, rig, setCargo, setActive, update };
}
