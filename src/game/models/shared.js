import * as THREE from 'three';
import { glowTexture, ringTexture } from '../textures.js';

// ---------------------------------------------------------------------------
// Wspólne geometrie i materiały (oszczędzamy pamięć i draw-calle)
// ---------------------------------------------------------------------------

export const G = {
  sphere: new THREE.SphereGeometry(1, 10, 8),
  sphereLow: new THREE.SphereGeometry(1, 6, 4),
  ico: new THREE.IcosahedronGeometry(1, 0),
  ico1: new THREE.IcosahedronGeometry(1, 1),
  octa: new THREE.OctahedronGeometry(1, 0),
  dodeca: new THREE.DodecahedronGeometry(1, 0),
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 8),
  cyl6: new THREE.CylinderGeometry(1, 1, 1, 6),
  cyl12: new THREE.CylinderGeometry(1, 1, 1, 12),
  cone: new THREE.ConeGeometry(1, 1, 6),
  cone4: new THREE.ConeGeometry(1, 1, 4),
  cone5: new THREE.ConeGeometry(1, 1, 5),
  torus: new THREE.TorusGeometry(1, 0.22, 5, 14),
  disc: new THREE.CircleGeometry(1, 24),
  plane: new THREE.PlaneGeometry(1, 1, 1, 1),
  planeSub: new THREE.PlaneGeometry(1, 1, 6, 6),
};

const taperedCache = new Map();
export function tapered(top, bottom, height, seg = 8) {
  const key = `${top}:${bottom}:${height}:${seg}`;
  if (!taperedCache.has(key)) taperedCache.set(key, new THREE.CylinderGeometry(top, bottom, height, seg, 1, false));
  return taperedCache.get(key);
}

const capeCache = new Map();
export function capeGeometry(width, height, sway = 0.1) {
  const key = `${width}:${height}:${sway}`;
  if (capeCache.has(key)) return capeCache.get(key);
  const segX = 4, segY = 6;
  const pos = [];
  const idx = [];
  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY;
    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX;
      const x = (u - 0.5) * width * (1 - v * 0.2);
      const y = -v * height;
      const z = Math.sin(v * Math.PI) * sway + Math.cos((u - 0.5) * Math.PI) * 0.09 - v * 0.05;
      pos.push(x, y, z);
    }
  }
  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * (segX + 1) + ix, b = a + 1, c = a + segX + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  capeCache.set(key, geo);
  return geo;
}

const matCache = new Map();
export function mat(color, opts = {}) {
  const key = `${color}|${JSON.stringify(opts)}`;
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    color,
    roughness: opts.rough ?? 0.82,
    metalness: opts.metal ?? 0.05,
    flatShading: opts.flat ?? true,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.ei ?? opts.emissiveIntensity ?? 0,
    transparent: !!opts.transparent,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
    depthWrite: opts.depthWrite ?? true,
  });
  matCache.set(key, m);
  return m;
}

export function glass(color, opacity = 0.5) {
  return new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
}

export function part(parent, geo, material, pos = [0, 0, 0], scale = [1, 1, 1], rot = [0, 0, 0], cast = true, receive = false) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(pos[0], pos[1], pos[2]);
  m.scale.set(scale[0], scale[1], scale[2]);
  m.rotation.set(rot[0], rot[1], rot[2]);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

export function group(parent, pos = [0, 0, 0], rot = [0, 0, 0]) {
  const g = new THREE.Group();
  g.position.set(pos[0], pos[1], pos[2]);
  g.rotation.set(rot[0], rot[1], rot[2]);
  if (parent) parent.add(g);
  return g;
}

const spriteMatCache = new Map();
export function glowSprite(parent, colorHex, pos = [0, 0, 0], scale = 1, opacity = 0.7, blink = false) {
  const key = `${colorHex}|${opacity}|${blink}`;
  let m = spriteMatCache.get(key);
  if (!m) {
    m = new THREE.SpriteMaterial({
      map: glowTexture(colorHex), color: 0xffffff, transparent: true, opacity,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    spriteMatCache.set(key, m);
  }
  const s = new THREE.Sprite(m);
  s.position.set(pos[0], pos[1], pos[2]);
  s.scale.set(scale, scale, 1);
  parent.add(s);
  return s;
}

export function ringMesh(parent, colorHex, radius = 1, opacity = 0.8) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2, radius * 2),
    new THREE.MeshBasicMaterial({ map: ringTexture(colorHex), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
  );
  m.rotation.x = -Math.PI / 2;
  parent.add(m);
  return m;
}

export function setShadows(obj, cast = true, receive = false) {
  obj.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = cast;
      o.receiveShadow = receive;
    }
  });
  return obj;
}

export function hexColor(c) {
  return typeof c === 'number' ? c : new THREE.Color(c).getHex();
}

export function pulse(time, speed = 2, phase = 0) {
  return 0.5 + 0.5 * Math.sin(time * speed + phase);
}
