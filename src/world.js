import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createPackagingMesh } from './items.js';
import { makeTextures, createMachineScreen } from './world/textures.js';
import { formatMoney } from './config.js';

export const BOUNDS = { minX: -20.5, maxX: 20.5, minZ: -16.8, maxZ: 18.2 };
export const MACHINE_POS = new THREE.Vector3(0, 0, -9.2);
export const MACHINE_PAD = { x: 0, z: -6.45, radius: 2.35 };
export const KIOSK_POS = new THREE.Vector3(8.2, 0, -7.1);
export const KIOSK_PAD = { x: 8.2, z: -4.95, radius: 2.1 };
export const INTAKE_POS = new THREE.Vector3(0, 2.05, -8.27);
export const PLAYER_START = { x: 0, z: 9.3, facing: Math.PI };

const SPAWN_POINTS = [
  // Central plaza
  [-5.5, -4.8], [4.8, -4.1], [-7.8, 0.5], [6.2, 0.0], [-2.8, 2.6], [3.4, 5.1],
  [-6.0, 7.8], [5.8, 8.4], [0.4, 9.2], [-3.4, 12.4], [4.1, 12.7], [-11.4, -3.8],
  [10.6, -1.6], [10.8, 6.9], [1.8, 14.4], [-7.0, 14.2],
  // Left park
  [-17.4, -3.2], [-18.8, 4.8], [-16.0, 10.2], [-19.0, 16.0], [-12.6, 16.1],
  // Right park & pond
  [16.3, -3.2], [19.2, 1.4], [15.2, 5.2], [18.3, 7.4], [17.6, 15.5], [11.2, 14.8],
  [10.9, 10.2], [13.2, 8.2], [19.3, 14.8],
  // North strip
  [-6.4, -6.8], [4.4, -5.2], [10.2, -3.8], [-9.8, 9.5],
];

function makeStandard(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.02, ...extra });
}

function rbox(w, h, d, r = 0.1, segments = 3) {
  const radius = Math.max(0.005, Math.min(r, Math.min(w, h, d) * 0.45));
  return new RoundedBoxGeometry(w, h, d, segments, radius);
}

function addMesh(parent, geometry, material, x = 0, y = 0, z = 0, { cast = true, receive = false } = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

function addBox(parent, w, h, d, material, x, y, z, opts = {}) {
  return addMesh(parent, new THREE.BoxGeometry(w, h, d), material, x, y, z, opts);
}

function addRBox(parent, w, h, d, r, material, x, y, z, opts = {}) {
  return addMesh(parent, rbox(w, h, d, r, opts.segments ?? 3), material, x, y, z, opts);
}

function createColliders() {
  const circles = [];
  const boxes = [];
  return {
    circles,
    boxes,
    addCircle(x, z, r) { circles.push({ x, z, r }); },
    addBox(minX, maxX, minZ, maxZ) { boxes.push({ minX, maxX, minZ, maxZ }); },
    isFree(x, z, radius = 0.6) {
      if (x < BOUNDS.minX + radius || x > BOUNDS.maxX - radius) return false;
      if (z < BOUNDS.minZ + radius || z > BOUNDS.maxZ - radius) return false;
      for (const c of circles) {
        const dx = x - c.x;
        const dz = z - c.z;
        if (dx * dx + dz * dz < (c.r + radius) * (c.r + radius)) return false;
      }
      for (const b of boxes) {
        if (x > b.minX - radius && x < b.maxX + radius && z > b.minZ - radius && z < b.maxZ + radius) return false;
      }
      return true;
    },
    resolve(pos, radius) {
      pos.x = Math.max(BOUNDS.minX, Math.min(BOUNDS.maxX, pos.x));
      pos.z = Math.max(BOUNDS.minZ, Math.min(BOUNDS.maxZ, pos.z));
      for (let pass = 0; pass < 2; pass++) {
        for (const c of circles) {
          const dx = pos.x - c.x;
          const dz = pos.z - c.z;
          const min = c.r + radius;
          const d2 = dx * dx + dz * dz;
          if (d2 < min * min) {
            const d = Math.sqrt(d2) || 0.0001;
            pos.x = c.x + (dx / d) * min;
            pos.z = c.z + (dz / d) * min;
          }
        }
        for (const b of boxes) {
          const cx = Math.max(b.minX, Math.min(b.maxX, pos.x));
          const cz = Math.max(b.minZ, Math.min(b.maxZ, pos.z));
          let dx = pos.x - cx;
          let dz = pos.z - cz;
          const d2 = dx * dx + dz * dz;
          if (d2 < radius * radius) {
            if (d2 > 0.000001) {
              const d = Math.sqrt(d2);
              pos.x = cx + (dx / d) * radius;
              pos.z = cz + (dz / d) * radius;
            } else {
              const left = pos.x - b.minX;
              const right = b.maxX - pos.x;
              const top = pos.z - b.minZ;
              const bottom = b.maxZ - pos.z;
              const m = Math.min(left, right, top, bottom);
              if (m === left) pos.x = b.minX - radius;
              else if (m === right) pos.x = b.maxX + radius;
              else if (m === top) pos.z = b.minZ - radius;
              else pos.z = b.maxZ + radius;
            }
          }
        }
        pos.x = Math.max(BOUNDS.minX, Math.min(BOUNDS.maxX, pos.x));
        pos.z = Math.max(BOUNDS.minZ, Math.min(BOUNDS.maxZ, pos.z));
      }
      return pos;
    },
  };
}

function buildSky(scene, textures) {
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(190, 36, 22),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: new THREE.Color(0x2476e8) },
        mid: { value: new THREE.Color(0x6fc4ff) },
        horizon: { value: new THREE.Color(0xd8f3ff) },
        low: { value: new THREE.Color(0xffe7ba) },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vDir;
        uniform vec3 top;
        uniform vec3 mid;
        uniform vec3 horizon;
        uniform vec3 low;
        void main() {
          float h = normalize(vDir).y;
          vec3 c;
          if (h > 0.0) {
            c = mix(horizon, mid, smoothstep(0.0, 0.24, h));
            c = mix(c, top, smoothstep(0.2, 0.78, h));
          } else {
            c = mix(horizon, low, smoothstep(0.0, -0.32, h));
          }
          gl_FragColor = vec4(c, 1.0);
        }
      `,
    }),
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

  const sun = new THREE.Sprite(new THREE.SpriteMaterial({
    map: textures.sun,
    transparent: true,
    depthWrite: false,
    fog: false,
    toneMapped: false,
    blending: THREE.AdditiveBlending,
  }));
  sun.position.set(-48, 52, -105);
  sun.scale.set(46, 46, 1);
  scene.add(sun);
}

function buildClouds(scene) {
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, transparent: true, opacity: 0.96 });
  const cloudShade = new THREE.MeshBasicMaterial({ color: 0xe3f2ff, fog: false, transparent: true, opacity: 0.9 });
  const puffGeo = new THREE.SphereGeometry(1, 12, 9);
  const clouds = [];
  const defs = [
    [-34, 22, -46, 1.45], [-10, 26, -56, 1.2], [16, 21, -44, 1.35], [38, 25, -52, 1.5],
    [-48, 19, -24, 1.1], [48, 20, -28, 1.15], [2, 30, -68, 1.65], [-24, 18, -34, 0.85],
  ];
  for (const [x, y, z, s] of defs) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const puffs = [
      [-2.6, 0.0, 0.0, 2.0, 0.85, 1.3, cloudShade],
      [-1.0, 0.45, 0.1, 2.3, 1.15, 1.5, cloudMat],
      [1.1, 0.3, 0.0, 2.1, 1.05, 1.4, cloudMat],
      [2.8, -0.05, 0.1, 1.7, 0.8, 1.2, cloudShade],
      [0.4, -0.25, 0.7, 2.4, 0.75, 1.3, cloudShade],
    ];
    for (const [px, py, pz, sx, sy, sz, mat] of puffs) {
      const m = new THREE.Mesh(puffGeo, mat);
      m.position.set(px, py, pz);
      m.scale.set(sx, sy, sz);
      g.add(m);
    }
    g.scale.setScalar(s);
    scene.add(g);
    clouds.push({ group: g, speed: 0.25 + Math.random() * 0.35, startX: x });
  }
  return clouds;
}

function buildGround(scene, textures) {
  // Grass carpet
  const grassMat = new THREE.MeshStandardMaterial({ map: textures.grass, roughness: 1, metalness: 0 });
  const grass = addMesh(scene, new THREE.PlaneGeometry(86, 86), grassMat, 0, 0, 0, { cast: false, receive: true });
  grass.rotation.x = -Math.PI / 2;

  // Plaza paving
  const paverMat = new THREE.MeshStandardMaterial({ map: textures.pavers, roughness: 0.95, metalness: 0 });
  const plaza = addMesh(scene, new THREE.PlaneGeometry(30.6, 26.2), paverMat, 0, 0.03, 2.0, { cast: false, receive: true });
  plaza.rotation.x = -Math.PI / 2;

  // Raised cream border around the plaza
  const borderMat = makeStandard(0xe6d3ae, { roughness: 0.9 });
  addBox(scene, 31.0, 0.1, 0.26, borderMat, 0, 0.05, -11.12, { cast: false, receive: true });
  addBox(scene, 31.0, 0.1, 0.26, borderMat, 0, 0.05, 15.12, { cast: false, receive: true });
  addBox(scene, 0.26, 0.1, 26.45, borderMat, -15.36, 0.05, 2.0, { cast: false, receive: true });
  addBox(scene, 0.26, 0.1, 26.45, borderMat, 15.36, 0.05, 2.0, { cast: false, receive: true });

  // Plaza medallion decal
  const medallion = addMesh(
    scene,
    new THREE.PlaneGeometry(6.7, 6.7),
    new THREE.MeshBasicMaterial({ map: textures.medallion, transparent: true, depthWrite: false, toneMapped: false }),
    0, 0.06, 4.0, { cast: false },
  );
  medallion.rotation.x = -Math.PI / 2;
  medallion.renderOrder = 1;

  // Sidewalk + road to the south
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: textures.sidewalk, roughness: 0.95 });
  const sidewalk = addMesh(scene, new THREE.PlaneGeometry(86, 2.3), sidewalkMat, 0, 0.022, 20.0, { cast: false, receive: true });
  sidewalk.rotation.x = -Math.PI / 2;
  addBox(scene, 86, 0.16, 0.28, makeStandard(0xc4bca9), 0, 0.08, 18.95, { cast: false, receive: true });

  const roadMat = makeStandard(0x3d4755, { roughness: 0.96 });
  const road = addMesh(scene, new THREE.PlaneGeometry(86, 9.2), roadMat, 0, 0.012, 25.4, { cast: false });
  road.rotation.x = -Math.PI / 2;
  const dashMat = new THREE.MeshBasicMaterial({ color: 0xf3e8c7, toneMapped: false });
  for (let x = -40; x <= 40; x += 6.2) {
    const dash = addMesh(scene, new THREE.PlaneGeometry(2.8, 0.18), dashMat, x, 0.025, 25.4, { cast: false });
    dash.rotation.x = -Math.PI / 2;
  }

  // Curbs across the road edge
  addBox(scene, 86, 0.14, 0.22, makeStandard(0xb7ae9a), 0, 0.07, 30.1, { cast: false });
}

function buildFence(scene) {
  const white = makeStandard(0xfff6e2, { roughness: 0.8 });
  const picketGeo = new THREE.BoxGeometry(0.16, 1.0, 0.09);
  const pickets = [];
  for (let x = -20.6; x <= -3.5; x += 0.48) pickets.push(x);
  for (let x = 3.5; x <= 20.6; x += 0.48) pickets.push(x);
  const inst = new THREE.InstancedMesh(picketGeo, white, pickets.length);
  const dummy = new THREE.Object3D();
  pickets.forEach((x, i) => {
    dummy.position.set(x, 0.56, 18.74);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
  });
  inst.castShadow = true;
  inst.receiveShadow = true;
  scene.add(inst);
  // Rails
  for (const [xa, xb] of [[-20.85, -3.3], [3.3, 20.85]]) {
    const cx = (xa + xb) / 2;
    const len = xb - xa;
    addBox(scene, len, 0.12, 0.08, white, cx, 0.38, 18.68, { cast: true });
    addBox(scene, len, 0.12, 0.08, white, cx, 0.82, 18.68, { cast: true });
  }
  // Posts
  for (const x of [-20.85, -17.0, -13.1, -9.2, -5.3, -3.3, 3.3, 5.3, 9.2, 13.1, 17.0, 20.85]) {
    addRBox(scene, 0.26, 1.26, 0.26, 0.06, white, x, 0.64, 18.72, { segments: 2 });
    addRBox(scene, 0.36, 0.12, 0.36, 0.05, white, x, 1.3, 18.72, { segments: 2 });
  }
}

function buildHedges(scene) {
  const hedge = makeStandard(0x338f54, { roughness: 0.95 });
  const hedgeLight = makeStandard(0x4aa961, { roughness: 0.95 });
  const hedgeDark = makeStandard(0x277a49, { roughness: 0.95 });
  const sections = [
    // [x, z, w, d, h]
    [-14.2, -18.0, 13.0, 1.5, 1.6],
    [0, -18.0, 10.0, 1.5, 1.6],
    [14.2, -18.0, 13.0, 1.5, 1.6],
    [-21.25, 0.6, 1.5, 36.6, 1.5],
    [21.25, 0.6, 1.5, 36.6, 1.5],
  ];
  for (const [x, z, w, d, h] of sections) {
    addRBox(scene, w, h, d, 0.3, hedge, x, h / 2, z, { receive: true, segments: 3 });
    addRBox(scene, w * 0.94, 0.2, d * 0.7, 0.1, hedgeLight, x, h + 0.05, z, { receive: true, segments: 2 });
    addBox(scene, w * 0.96, 0.18, d * 0.96, hedgeDark, x, 0.14, z, { receive: true, cast: false });
  }
  // Fluffy blobs breaking up the straight hedge tops
  const blobGeo = new THREE.IcosahedronGeometry(0.72, 1);
  const blobSpots = [
    [-19.5, 1.42, -18.0], [-15.6, 1.48, -18.05], [-10.4, 1.42, -18.0], [-4.1, 1.45, -17.95],
    [4.2, 1.45, -18.0], [10.5, 1.42, -18.0], [15.8, 1.48, -18.02], [19.6, 1.42, -18.0],
    [-21.2, 1.4, -12.5], [-21.2, 1.44, -3.4], [-21.25, 1.42, 6.0], [-21.2, 1.42, 14.0],
    [21.2, 1.4, -11.5], [21.25, 1.44, -2.2], [21.2, 1.42, 7.2], [21.25, 1.42, 15.5],
  ];
  for (const [x, y, z] of blobSpots) {
    const blob = addMesh(scene, blobGeo, hedgeLight, x, y, z, { cast: false, receive: true });
    blob.scale.set(1.3, 0.62, 1.05);
    blob.rotation.y = x * 1.7;
  }
}

function buildTrees(scene, colliders, defs) {
  const trunkGeo = new THREE.CylinderGeometry(0.3, 0.46, 2.6, 9);
  const blobGeo = new THREE.IcosahedronGeometry(1.3, 1);
  const trunkMat = makeStandard(0x8b5a3c, { roughness: 0.92 });
  const trunkDark = makeStandard(0x6e452d, { roughness: 0.95 });
  const palettes = [
    [0x3fa65a, 0x4fbb63, 0x2f8f52],
    [0x49b25e, 0x62c96f, 0x36964f],
    [0x3a9c58, 0x52b765, 0x2c864b],
    [0x54b85c, 0x72cd70, 0x3d9a52],
  ];
  const mats = palettes.flat().map((c) => makeStandard(c, { roughness: 0.93 }));
  defs.forEach(([x, z, s = 1], index) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pal = palettes[index % palettes.length];
    const m = pal.map((c) => mats[mats.findIndex((mm) => mm.color.getHex() === c)]);
    const trunk = addMesh(g, trunkGeo, index % 3 === 0 ? trunkDark : trunkMat, 0, 1.3 * s, 0);
    trunk.scale.set(s, s, s);
    const blobs = [
      [0, 3.55, 0, 1.45, 1.22, 1.45, 0],
      [0.92, 3.15, 0.18, 1.02, 0.9, 1.02, 1],
      [-0.82, 4.02, -0.22, 1.06, 0.92, 1.04, 1],
      [-0.3, 3.2, 0.8, 0.92, 0.78, 0.92, 2],
      [0.32, 4.42, -0.1, 0.86, 0.75, 0.86, 2],
    ];
    for (const [bx, by, bz, sx, sy, sz, ci] of blobs) {
      const b = addMesh(g, blobGeo, m[ci], bx * s, by * s, bz * s, { cast: ci === 0 });
      b.scale.set(sx * s, sy * s, sz * s);
      b.rotation.set(index * 0.7 + bx, index * 1.3 + bz, bx * 0.5);
    }
    // a few lighter leaf clusters
    for (let k = 0; k < 3; k++) {
      const a = index * 1.1 + k * 2.1;
      const leaf = addMesh(g, blobGeo, mats[(index * 3 + k * 2 + 8) % mats.length], Math.cos(a) * 1.25 * s, (3.4 + k * 0.55) * s, Math.sin(a) * 1.1 * s, { cast: false });
      leaf.scale.set(0.42 * s, 0.34 * s, 0.42 * s);
    }
    scene.add(g);
    colliders.addCircle(x, z, 0.78 * s);
  });
}

function buildFlowerBeds(scene, colliders) {
  const beds = [
    { x: -11.9, z: 6.1, r: 1.35, n: 15, colors: [0xff6b7a, 0xffd23f, 0xffffff, 0xff9f43, 0xc084fc] },
    { x: 4.8, z: 15.9, r: 1.15, n: 12, colors: [0xffd23f, 0xff7a66, 0xffffff, 0xff4d8d] },
    { x: -16.6, z: 11.8, r: 1.1, n: 11, colors: [0x9b7bff, 0xffd23f, 0xff7a66, 0xffffff] },
  ];
  const dirtMat = makeStandard(0x8a5d3b, { roughness: 1 });
  const rimMat = makeStandard(0xe6d5b2, { roughness: 0.9 });
  const stemMat = makeStandard(0x3f9b4e, { roughness: 0.9 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65, metalness: 0 });
  let total = 0;
  for (const b of beds) total += b.n;
  const stemGeo = new THREE.CylinderGeometry(0.028, 0.035, 0.36, 6);
  const headGeo = new THREE.SphereGeometry(0.16, 9, 7);
  const stems = new THREE.InstancedMesh(stemGeo, stemMat, total);
  const heads = new THREE.InstancedMesh(headGeo, headMat, total);
  stems.castShadow = true;
  heads.castShadow = true;
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  let idx = 0;
  beds.forEach((b, bi) => {
    addMesh(scene, new THREE.CylinderGeometry(b.r, b.r + 0.03, 0.13, 28), dirtMat, b.x, 0.065, b.z, { cast: false, receive: true });
    const rim = addMesh(scene, new THREE.TorusGeometry(b.r, 0.085, 8, 36), rimMat, b.x, 0.1, b.z, { cast: true, receive: true });
    rim.rotation.x = Math.PI / 2;
    for (let i = 0; i < b.n; i++) {
      const ang = (i / b.n) * Math.PI * 2 + bi * 0.7 + (i % 3) * 0.14;
      const rad = b.r * (0.22 + ((i * 37) % 10) / 15);
      const fx = b.x + Math.cos(ang) * rad;
      const fz = b.z + Math.sin(ang) * rad;
      const h = 0.34 + ((i * 13) % 7) * 0.025;
      dummy.position.set(fx, 0.12 + h / 2, fz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, h / 0.36, 1);
      dummy.updateMatrix();
      stems.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(fx, 0.12 + h + 0.06, fz);
      dummy.rotation.set((i % 5) * 0.25, i, 0);
      dummy.scale.set(1, 0.82, 1);
      dummy.updateMatrix();
      heads.setMatrixAt(idx, dummy.matrix);
      color.setHex(b.colors[i % b.colors.length]);
      heads.setColorAt(idx, color);
      idx++;
    }
    colliders.addCircle(b.x, b.z, b.r + 0.08);
  });
  heads.instanceColor.needsUpdate = true;
  scene.add(stems, heads);
}

function buildBench(scene, colliders, x, z, rotY = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  const wood = makeStandard(0xc88c52, { roughness: 0.86 });
  const woodDark = makeStandard(0xa66f3d, { roughness: 0.9 });
  const metal = makeStandard(0x214b4e, { roughness: 0.55, metalness: 0.35 });

  for (const s of [-1, 1]) {
    addRBox(g, 0.12, 0.76, 0.62, 0.04, metal, s * 0.88, 0.4, 0.04, { segments: 2 });
    const post = addRBox(g, 0.11, 1.02, 0.12, 0.04, metal, s * 0.9, 0.98, -0.35, { segments: 2 });
    post.rotation.x = -0.13;
    addRBox(g, 0.13, 0.1, 0.7, 0.04, metal, s * 0.93, 1.04, 0.0, { segments: 2 });
    addRBox(g, 0.08, 0.3, 0.08, 0.03, metal, s * 0.93, 0.91, 0.27, { segments: 2 });
  }
  for (const [sy, sz] of [[0.8, -0.08], [0.8, 0.2], [1.12, -0.36], [1.4, -0.39]]) {
    const slat = addRBox(g, 2.2, sy > 1 ? 0.19 : 0.1, sy > 1 ? 0.085 : 0.25, 0.035, sy > 1 ? woodDark : wood, 0, sy, sz, { segments: 2 });
    if (sy > 1) slat.rotation.x = -0.13;
  }
  scene.add(g);
  const c = Math.abs(Math.cos(rotY));
  const s = Math.abs(Math.sin(rotY));
  const hw = 1.18;
  const hd = 0.5;
  const ex = c * hw + s * hd;
  const ez = s * hw + c * hd;
  colliders.addBox(x - ex, x + ex, z - ez, z + ez);
}

function buildLamp(scene, colliders, x, z, lightMat) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const poleMat = makeStandard(0x1e4a4c, { roughness: 0.55, metalness: 0.35 });
  addMesh(g, new THREE.CylinderGeometry(0.27, 0.34, 0.32, 12), poleMat, 0, 0.16, 0);
  addMesh(g, new THREE.CylinderGeometry(0.09, 0.15, 4.5, 10), poleMat, 0, 2.4, 0);
  addMesh(g, new THREE.CylinderGeometry(0.16, 0.12, 0.2, 10), poleMat, 0, 4.62, 0);
  const glass = addRBox(g, 0.36, 0.42, 0.36, 0.08, lightMat, 0, 4.88, 0, { segments: 2 });
  glass.castShadow = false;
  addRBox(g, 0.52, 0.1, 0.52, 0.04, poleMat, 0, 5.12, 0, { segments: 2 });
  const roof = addMesh(g, new THREE.ConeGeometry(0.4, 0.32, 4), poleMat, 0, 5.32, 0);
  roof.rotation.y = Math.PI / 4;
  scene.add(g);
  colliders.addCircle(x, z, 0.32);
}

function buildPond(scene, colliders) {
  const cx = 17.2;
  const cz = 11.2;
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x3bb9e8,
    roughness: 0.16,
    metalness: 0.12,
    transparent: true,
    opacity: 0.9,
    emissive: 0x0b5f89,
    emissiveIntensity: 0.22,
  });
  const rimMat = makeStandard(0xd9cfbb, { roughness: 0.92 });
  const rim = addMesh(scene, new THREE.RingGeometry(2.42, 2.98, 56), rimMat, cx, 0.035, cz, { cast: false, receive: true });
  rim.rotation.x = -Math.PI / 2;
  const water = addMesh(scene, new THREE.CircleGeometry(2.46, 56), waterMat, cx, 0.07, cz, { cast: false, receive: true });
  water.rotation.x = -Math.PI / 2;

  // Stone ring
  const stoneGeo = new THREE.DodecahedronGeometry(0.3, 0);
  const stoneMats = [makeStandard(0xd8cfbf, { roughness: 0.95 }), makeStandard(0xc4b8a4, { roughness: 0.95 }), makeStandard(0xe6ddcd, { roughness: 0.95 })];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const s = addMesh(scene, stoneGeo, stoneMats[i % 3], cx + Math.cos(a) * 2.72, 0.16, cz + Math.sin(a) * 2.72);
    s.scale.set(1.25 + (i % 3) * 0.1, 0.62, 0.92);
    s.rotation.set(i * 0.4, a * 1.7, i * 0.25);
  }

  // Lily pads
  const padMat = makeStandard(0x48b45c, { roughness: 0.8 });
  const pads = [
    [cx - 1.25, cz + 0.75, 0.42], [cx + 0.95, cz + 1.15, 0.36], [cx + 1.5, cz - 0.75, 0.3], [cx - 0.4, cz - 1.3, 0.34],
  ];
  for (const [px, pz, pr] of pads) {
    const pad = addMesh(scene, new THREE.CylinderGeometry(pr, pr, 0.035, 18, 1, false, 0.3, Math.PI * 1.82), padMat, px, 0.095, pz, { cast: false });
    pad.rotation.y = px * 2.3;
  }
  const lotus = addMesh(scene, new THREE.SphereGeometry(0.14, 9, 7), makeStandard(0xff8fb5, { roughness: 0.6 }), cx - 1.2, 0.19, cz + 0.76);
  lotus.scale.y = 0.8;

  // Two little ducks going in circles
  const ducks = [];
  const white = makeStandard(0xfffdf5, { roughness: 0.75 });
  const yellow = makeStandard(0xffc02e, { roughness: 0.6 });
  const dark = makeStandard(0x243336, { roughness: 0.4 });
  for (let i = 0; i < 2; i++) {
    const d = new THREE.Group();
    const body = addMesh(d, new THREE.SphereGeometry(0.3, 14, 10), white, 0, 0.16, 0);
    body.scale.set(1.35, 0.9, 1.0);
    const tail = addMesh(d, new THREE.ConeGeometry(0.13, 0.3, 8), white, -0.4, 0.27, 0);
    tail.rotation.z = 0.8;
    const head = addMesh(d, new THREE.SphereGeometry(0.21, 14, 10), white, 0.27, 0.39, 0);
    const beak = addMesh(d, new THREE.ConeGeometry(0.085, 0.22, 8), yellow, 0.5, 0.36, 0);
    beak.rotation.z = -Math.PI / 2;
    for (const sz of [-1, 1]) {
      const eye = addMesh(d, new THREE.SphereGeometry(0.03, 8, 6), dark, 0.35, 0.45, sz * 0.16, { cast: false });
      eye.scale.set(1, 1, 0.6);
    }
    d.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    scene.add(d);
    ducks.push({ group: d, phase: i * Math.PI + 0.4, radius: i === 0 ? 1.15 : 0.75, speed: i === 0 ? 0.22 : -0.3, cy: 0.11 });
  }

  const bubbles = [];
  const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xd6f6ff, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false });
  for (let i = 0; i < 5; i++) {
    const b = addMesh(scene, new THREE.RingGeometry(0.16 + i * 0.02, 0.2 + i * 0.02, 20), bubbleMat, cx - 0.6 + i * 0.3, 0.085, cz - 0.4 + (i % 2) * 0.5, { cast: false });
    b.rotation.x = -Math.PI / 2;
    bubbles.push({ mesh: b, phase: i * 1.2 });
  }

  scene.add(new THREE.Group());
  colliders.addCircle(cx, cz, 3.02);
  return { water, waterMat, ducks, bubbles, center: { x: cx, z: cz } };
}

function buildCrates(scene, colliders, textures) {
  const crates = [
    { x: -9.8, y: 0.26, z: -8.72, color: 0x1e7fc4, rot: 0.06, fill: true },
    { x: -10.98, y: 0.26, z: -8.66, color: 0xff8a3d, rot: -0.08, fill: false },
    { x: -9.82, y: 0.79, z: -8.74, color: 0x14a99a, rot: -0.04, fill: true },
  ];
  const innerMat = new THREE.MeshBasicMaterial({ color: 0x0a3235 });
  const labelMats = [makeStandard(0xffffff, { roughness: 0.6 })];
  crates.forEach((c, ci) => {
    const g = new THREE.Group();
    g.position.set(c.x, c.y, c.z);
    g.rotation.y = c.rot;
    const mat = makeStandard(c.color, { roughness: 0.65 });
    addRBox(g, 1.04, 0.54, 0.72, 0.09, mat, 0, 0, 0, { segments: 3 });
    // crate handle cut-outs / dark openings
    addBox(g, 0.9, 0.045, 0.62, innerMat, 0, 0.265, 0, { cast: false });
    for (const sx of [-1, 1]) addRBox(g, 0.07, 0.4, 0.06, 0.02, labelMats[0], sx * 0.36, 0.05, 0.365, { segments: 2 });
    if (c.fill) {
      const types = ci === 0 ? ['bottle', 'can', 'bottle', 'bottle', 'can', 'bottle'] : ['can', 'bottle', 'can', 'bottle', 'bottle', 'can', 'can'];
      types.forEach((type, i) => {
        const item = createPackagingMesh(type, 0.5);
        item.traverse((o) => { if (o.isMesh) o.castShadow = false; });
        const col = i % 4;
        const row = Math.floor(i / 4);
        item.position.set(-0.38 + col * 0.25, 0.1 + (i % 2) * 0.02, -0.17 + row * 0.24);
        item.rotation.y = i * 0.8;
        g.add(item);
      });
    }
    scene.add(g);
  });
  colliders.addBox(-11.62, -9.22, -9.17, -8.25);

  // Leaning A-frame promo sign near the crates
  const sign = new THREE.Group();
  sign.position.set(-8.42, 0, -8.45);
  sign.rotation.y = 0.22;
  const face = addMesh(sign, new THREE.PlaneGeometry(0.88, 1.1), new THREE.MeshBasicMaterial({ map: textures.crateSign, side: THREE.DoubleSide, toneMapped: false }), 0, 0.66, 0.17, { cast: false });
  face.rotation.x = -0.2;
  const frameMat = makeStandard(0xf2e3c2, { roughness: 0.85 });
  const legL = addRBox(sign, 0.08, 1.2, 0.08, 0.025, frameMat, -0.4, 0.6, 0.07, { segments: 2 });
  legL.rotation.x = 0.0;
  const legR = addRBox(sign, 0.08, 1.2, 0.08, 0.025, frameMat, 0.4, 0.6, 0.07, { segments: 2 });
  addRBox(sign, 0.88, 0.08, 0.3, 0.03, frameMat, 0, 0.04, 0, { segments: 2 });
  scene.add(sign);
  colliders.addCircle(-8.42, -8.45, 0.48);
}

function buildShop(scene, colliders, blockers, textures) {
  const g = new THREE.Group();
  g.position.set(-13.6, 0, -12.4);
  const wallMat = makeStandard(0xffe2a4, { roughness: 0.88 });
  const tealMat = makeStandard(0x126f6c, { roughness: 0.8 });
  const roofMat = makeStandard(0x0d585b, { roughness: 0.8 });
  const creamMat = makeStandard(0xfff4d8, { roughness: 0.85 });

  addRBox(g, 9.2, 6.6, 6.2, 0.22, wallMat, 0, 3.3, 0, { segments: 3, receive: true });
  addRBox(g, 9.27, 1.28, 6.27, 0.14, tealMat, 0, 0.64, 0, { segments: 3 });
  addRBox(g, 9.72, 0.46, 6.72, 0.14, roofMat, 0, 6.82, 0, { segments: 3 });
  addRBox(g, 9.86, 0.16, 6.86, 0.06, creamMat, 0, 6.62, 0, { segments: 2 });

  const facade = addMesh(
    g,
    new THREE.PlaneGeometry(8.66, 4.74),
    new THREE.MeshBasicMaterial({ map: textures.shopFacade, transparent: true, toneMapped: false, depthWrite: false }),
    0, 3.08, 3.156, { cast: false },
  );
  facade.renderOrder = 2;

  // Sign
  addRBox(g, 8.0, 1.22, 0.3, 0.12, makeStandard(0x0c4448, { roughness: 0.7 }), 0, 5.99, 3.18, { segments: 3 });
  addMesh(g, new THREE.PlaneGeometry(7.5, 1.17), new THREE.MeshBasicMaterial({ map: textures.shopSign, toneMapped: false }), 0, 5.99, 3.335, { cast: false });

  // Striped awning
  const awningMat = makeStandard(0xffffff, { map: textures.awning, roughness: 0.86 });
  const awning = addRBox(g, 8.86, 0.15, 1.62, 0.06, awningMat, 0, 5.25, 3.72, { segments: 2 });
  awning.rotation.x = 0.3;
  const valance = addBox(g, 8.86, 0.28, 0.07, awningMat, 0, 4.92, 4.49);
  valance.rotation.x = 0;
  // Awning support rods
  for (const sx of [-4.05, 4.05]) {
    const rod = addMesh(g, new THREE.CylinderGeometry(0.035, 0.035, 1.5, 8), creamMat, sx, 5.12, 3.75);
    rod.rotation.x = 1.15;
  }

  // Roof AC unit and vent
  addRBox(g, 1.45, 0.68, 1.05, 0.1, makeStandard(0xd7dde0, { roughness: 0.6, metalness: 0.25 }), -3.05, 7.38, -1.1);
  addBox(g, 0.06, 0.45, 0.8, makeStandard(0x8c9aa0, { roughness: 0.6 }), -2.3, 7.38, -1.1);
  addMesh(g, new THREE.CylinderGeometry(0.36, 0.36, 0.55, 14), makeStandard(0xc5cdd2, { roughness: 0.6, metalness: 0.2 }), 3.1, 7.32, -1.4);
  // Side stripe + window
  addBox(g, 0.1, 0.34, 5.4, makeStandard(0xffd23f, { roughness: 0.8 }), 4.61, 1.78, 0, { cast: false });
  const sideWin = addBox(g, 0.08, 1.5, 2.2, makeStandard(0x2a8fa5, { roughness: 0.2, metalness: 0.2, emissive: 0x0c4258, emissiveIntensity: 0.3 }), 4.63, 3.55, 0.3, { cast: false });
  addBox(g, 0.1, 1.66, 2.36, creamMat, 4.58, 3.55, 0.3, { cast: false });
  sideWin.position.x = 4.65;

  // Flower box under the right shop window
  addRBox(g, 2.2, 0.3, 0.42, 0.08, makeStandard(0x2f8a63, { roughness: 0.8 }), 2.15, 1.13, 3.45);
  for (let i = 0; i < 7; i++) {
    const fl = addMesh(g, new THREE.SphereGeometry(0.14, 8, 6), makeStandard([0xff6b7a, 0xffd23f, 0xffffff][i % 3]), 1.35 + i * 0.28, 1.36 + (i % 2) * 0.05, 3.46 + (i % 2) * 0.06);
    fl.castShadow = false;
  }

  scene.add(g);
  const box = { minX: -18.3, maxX: -8.95, minZ: -15.55, maxZ: -9.2 };
  colliders.addBox(box.minX, box.maxX, box.minZ, box.maxZ);
  blockers.push(box);
}

function buildBackdrop(scene) {
  const windowPositions = [];
  const windowGeo = new THREE.BoxGeometry(0.92, 1.15, 0.12);
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0xfff0b8,
    emissive: 0xffc86b,
    emissiveIntensity: 0.55,
    roughness: 0.35,
    metalness: 0.1,
  });
  const dummy = new THREE.Object3D();

  function building({ x, z, w, h, d, color, accent, roof = 'flat' }) {
    const wall = makeStandard(color, { roughness: 0.9 });
    const trim = makeStandard(accent, { roughness: 0.85 });
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    addRBox(g, w, h, d, 0.2, wall, 0, h / 2, 0, { cast: false, segments: 2 });
    addRBox(g, w + 0.45, 0.4, d + 0.45, 0.12, trim, 0, h + 0.15, 0, { cast: false, segments: 2 });
    addBox(g, w + 0.05, 0.9, d + 0.05, trim, 0, 0.45, 0, { cast: false });
    // Pilaster strips
    for (const sx of [-1, 1]) addBox(g, 0.5, h, 0.12, trim, sx * (w / 2 - 0.3), h / 2, d / 2 + 0.02, { cast: false });
    if (roof === 'tower') {
      addRBox(g, w * 0.38, 2.2, d * 0.55, 0.16, trim, 0, h + 1.35, -0.2, { cast: false, segments: 2 });
      addBox(g, 0.14, 1.6, 0.14, trim, w * 0.28, h + 3.1, -0.6, { cast: false });
    } else if (roof === 'tank') {
      addMesh(g, new THREE.CylinderGeometry(1.15, 1.15, 1.7, 14), trim, 2.2, h + 1.2, -0.6, { cast: false });
      addMesh(g, new THREE.ConeGeometry(1.25, 0.6, 14), trim, 2.2, h + 2.35, -0.6, { cast: false });
      for (const [lx, lz] of [[1.4, -1.2], [3.0, -1.2], [1.4, 0], [3.0, 0]]) addBox(g, 0.12, 0.9, 0.12, trim, lx, h + 0.55, lz, { cast: false });
    } else {
      addRBox(g, w * 0.3, 0.8, d * 0.4, 0.1, trim, -w * 0.18, h + 0.65, 0, { cast: false, segments: 2 });
    }
    // windows
    const cols = Math.max(2, Math.floor((w - 2.0) / 1.7));
    const rows = Math.max(1, Math.floor((h - 3.0) / 2.0));
    const gapX = (w - 1.8) / cols;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = x - (w - 1.8) / 2 + gapX * (c + 0.5);
        const wy = 2.6 + r * 2.0;
        windowPositions.push({ x: wx, y: wy, z: z + d / 2 + 0.07 });
      }
    }
    scene.add(g);
  }

  building({ x: -14.9, z: -25.4, w: 11, h: 11.2, d: 6, color: 0xffb387, accent: 0x9c4f5c, roof: 'tank' });
  building({ x: -3.1, z: -27.0, w: 8.2, h: 8.6, d: 6, color: 0x8fd4e8, accent: 0x31617a, roof: 'flat' });
  building({ x: 7.9, z: -25.6, w: 9.4, h: 12.6, d: 6, color: 0xffe19a, accent: 0xb05b3c, roof: 'tower' });
  building({ x: 18.4, z: -26.6, w: 8.2, h: 9.6, d: 6, color: 0xd7b6ee, accent: 0x5a447c, roof: 'flat' });

  const inst = new THREE.InstancedMesh(windowGeo, windowMat, windowPositions.length);
  windowPositions.forEach((w, i) => {
    dummy.position.set(w.x, w.y, w.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
  });
  inst.castShadow = false;
  inst.receiveShadow = false;
  scene.add(inst);

  // Distant rolling hills
  const hillGeo = new THREE.SphereGeometry(1, 22, 14);
  const hillDefs = [
    [-36, -3.5, -64, 30, 10, 14, 0x6cbc78], [-4, -4, -70, 34, 12, 14, 0x5fb173],
    [30, -3.5, -64, 30, 10.5, 14, 0x74c37f], [62, -3, -58, 26, 9, 14, 0x63b575],
    [-66, -3, -56, 26, 8.5, 14, 0x69b878],
  ];
  for (const [x, y, z, sx, sy, sz, color] of hillDefs) {
    const hill = addMesh(scene, hillGeo, makeStandard(color, { roughness: 1 }), x, y, z, { cast: false });
    hill.scale.set(sx, sy, sz);
  }
}

function buildCar(scene, { vehicle = 'car', color = 0xffd23f, x = 0, z = 25, velocity = 6 }) {
  const g = new THREE.Group();
  g.position.set(x, 0.02, z);
  g.rotation.y = velocity >= 0 ? 0 : Math.PI;
  const bodyMat = makeStandard(color, { roughness: 0.5, metalness: 0.2 });
  const glassMat = makeStandard(0x23465a, { roughness: 0.18, metalness: 0.35, emissive: 0x0c2e3f, emissiveIntensity: 0.3 });
  const darkMat = makeStandard(0x20272d, { roughness: 0.8 });
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xfff3b8, toneMapped: false });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff5d4a, toneMapped: false });
  const wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.26, 14);
  let len = 3.1;
  if (vehicle === 'van') {
    len = 3.9;
    addRBox(g, len, 1.15, 1.72, 0.28, bodyMat, 0, 0.98, 0, { cast: false, segments: 2 });
    addRBox(g, len * 0.82, 0.78, 1.64, 0.24, bodyMat, -0.18, 1.76, 0, { cast: false, segments: 2 });
    addRBox(g, 1.05, 0.56, 1.68, 0.16, glassMat, 1.12, 1.78, 0, { cast: false, segments: 2 });
    addBox(g, 0.08, 0.56, 1.3, glassMat, -0.95, 1.8, 0, { cast: false });
    addRBox(g, len * 0.86, 0.12, 1.6, 0.05, makeStandard(0xffffff, { roughness: 0.6 }), -0.18, 2.16, 0, { cast: false, segments: 2 });
  } else {
    addRBox(g, len, 0.72, 1.62, 0.3, bodyMat, 0, 0.86, 0, { cast: false, segments: 3 });
    addRBox(g, 1.72, 0.64, 1.4, 0.28, bodyMat, -0.16, 1.42, 0, { cast: false, segments: 3 });
    addRBox(g, 1.5, 0.44, 1.44, 0.16, glassMat, -0.12, 1.46, 0, { cast: false, segments: 2 });
    addBox(g, 0.12, 0.08, 1.46, bodyMat, 2.0, 0.48, 0, { cast: false });
  }
  const wheelX = len * 0.31;
  for (const wx of [-wheelX, wheelX]) {
    for (const wz of [-0.82, 0.82]) {
      const wheel = addMesh(g, wheelGeo, darkMat, wx, 0.4, wz, { cast: false });
      wheel.rotation.x = Math.PI / 2;
      const hub = addMesh(g, new THREE.CylinderGeometry(0.17, 0.17, 0.28, 12), makeStandard(0xcbd3d8, { roughness: 0.4, metalness: 0.5 }), wx, 0.4, wz, { cast: false });
      hub.rotation.x = Math.PI / 2;
    }
  }
  for (const wz of [-0.52, 0.52]) {
    addBox(g, 0.08, 0.2, 0.32, lightMat, len / 2 + 0.02, 0.9, wz, { cast: false });
    addBox(g, 0.08, 0.18, 0.28, tailMat, -len / 2 - 0.02, 0.9, wz, { cast: false });
  }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  scene.add(g);
  return { group: g, velocity };
}

function buildTraffic(scene) {
  return [
    buildCar(scene, { vehicle: 'van', color: 0xffd23f, x: -14, z: 23.0, velocity: -6.2 }),
    buildCar(scene, { vehicle: 'car', color: 0x4d9ef7, x: 8, z: 27.8, velocity: 6.8 }),
    buildCar(scene, { vehicle: 'car', color: 0xff7a66, x: 34, z: 23.1, velocity: -7.4 }),
    buildCar(scene, { vehicle: 'car', color: 0x19b3a3, x: -36, z: 27.7, velocity: 6.0 }),
  ];
}

function buildPad(scene, x, z, color, outer, inner) {
  const g = new THREE.Group();
  g.position.set(x, 0.075, z);
  const makeMat = (opacity) => new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, toneMapped: false,
  });
  const outerMat = makeMat(0.9);
  const middleMat = makeMat(0.35);
  const innerMat = makeMat(0.7);
  const ringOuter = addMesh(g, new THREE.RingGeometry(outer - 0.15, outer, 64), outerMat, 0, 0, 0, { cast: false });
  ringOuter.rotation.x = -Math.PI / 2;
  const mid = addMesh(g, new THREE.RingGeometry(outer - 0.34, outer - 0.29, 64), middleMat, 0, 0.001, 0, { cast: false });
  mid.rotation.x = -Math.PI / 2;
  const ringInner = addMesh(g, new THREE.RingGeometry(inner - 0.06, inner, 64), innerMat, 0, 0.002, 0, { cast: false });
  ringInner.rotation.x = -Math.PI / 2;
  // four little ticks pointing inwards
  for (let i = 0; i < 4; i++) {
    const tick = addMesh(g, new THREE.PlaneGeometry(0.1, 0.24), outerMat, 0, 0.003, 0, { cast: false });
    const a = (i * Math.PI) / 2;
    tick.position.set(Math.sin(a) * (outer + 0.18), 0.003, Math.cos(a) * (outer + 0.18));
    tick.rotation.set(-Math.PI / 2, 0, -a);
  }
  g.renderOrder = 3;
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 3; });
  scene.add(g);
  return { group: g, outerMat, middleMat, innerMat, ringOuter, ringInner, outer };
}

function buildMachine(scene, colliders, blockers, textures) {
  const g = new THREE.Group();
  g.name = 'kauciomat';
  g.position.copy(MACHINE_POS);
  const bodyMat = makeStandard(0x0f686c, { roughness: 0.48, metalness: 0.14 });
  const bodyDark = makeStandard(0x0a464b, { roughness: 0.55, metalness: 0.12 });
  const mint = makeStandard(0x8bf0dd, { roughness: 0.42, metalness: 0.1 });
  const gold = makeStandard(0xffcc3a, { roughness: 0.36, metalness: 0.25 });
  const lime = makeStandard(0xc8f23c, { emissive: 0x8fcc08, emissiveIntensity: 0.7, roughness: 0.4 });
  const glow = makeStandard(0x73f4e2, { emissive: 0x44ead4, emissiveIntensity: 1.3, roughness: 0.35 });
  const black = new THREE.MeshBasicMaterial({ color: 0x031a1c, toneMapped: false });

  // Plinth + main cabinet
  addRBox(g, 4.6, 0.54, 2.4, 0.14, bodyDark, 0, 0.27, 0, { segments: 3, receive: true });
  addRBox(g, 3.9, 4.5, 1.8, 0.26, bodyMat, 0, 2.7, 0, { segments: 4 });
  addRBox(g, 4.2, 0.26, 2.05, 0.12, bodyDark, 0, 5.06, 0, { segments: 3 });
  // Mint corner columns
  for (const sx of [-1, 1]) {
    addRBox(g, 0.34, 4.2, 0.46, 0.12, mint, sx * 1.72, 2.7, 0.86, { segments: 3 });
    addBox(g, 0.065, 3.05, 0.05, glow, sx * 1.72, 2.82, 1.1, { cast: false });
  }
  // Side accents
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) addBox(g, 0.05, 0.11, 0.95, bodyDark, sx * 1.958, 1.45 + i * 0.24, -0.25, { cast: false });
    addBox(g, 0.05, 2.7, 0.2, gold, sx * 1.96, 2.55, 0.4, { cast: false });
  }
  // Screen frame + live screen
  addRBox(g, 3.25, 1.47, 0.12, 0.08, bodyDark, 0, 3.86, 0.9, { segments: 3 });
  const screen = createMachineScreen(8);
  const screenMesh = addMesh(g, new THREE.PlaneGeometry(3.04, 1.25), new THREE.MeshBasicMaterial({ map: screen.texture, toneMapped: false }), 0, 3.86, 0.968, { cast: false });
  screenMesh.renderOrder = 2;

  // Intake portal
  const backing = addMesh(g, new THREE.CircleGeometry(0.82, 40), makeStandard(0x083b3f, { roughness: 0.55 }), 0, 2.06, 0.907, { cast: false });
  const hole = addMesh(g, new THREE.CircleGeometry(0.42, 36), black, 0, 2.06, 0.912, { cast: false });
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xc8f23c, emissive: 0x9bdc0c, emissiveIntensity: 1.0, roughness: 0.35, metalness: 0.1,
  });
  const ring = addMesh(g, new THREE.TorusGeometry(0.53, 0.105, 14, 44), ringMat, 0, 2.06, 0.955);
  ring.name = 'intake-ring';
  const ringThin = addMesh(
    g, new THREE.TorusGeometry(0.69, 0.026, 10, 48),
    new THREE.MeshStandardMaterial({ color: 0x8bf0dd, emissive: 0x38dcc5, emissiveIntensity: 0.9, roughness: 0.4 }),
    0, 2.06, 0.92, { cast: false },
  );
  backing.position.z = 0.907;
  hole.position.z = 0.913;
  // Chevrons around the intake
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const dot = addMesh(g, new THREE.CircleGeometry(0.045, 10), new THREE.MeshBasicMaterial({ color: 0xc8f23c, toneMapped: false }), Math.cos(a) * 0.74, 2.06 + Math.sin(a) * 0.74, 0.925, { cast: false });
  }
  // Loading tray + label
  addRBox(g, 1.3, 0.2, 0.42, 0.07, bodyDark, 0, 1.5, 1.0, { segments: 3 });
  addRBox(g, 1.1, 0.05, 0.3, 0.025, mint, 0, 1.615, 1.01, { segments: 2 });
  const labelTex = (() => {
    const c = document.createElement('canvas');
    c.width = 768; c.height = 150;
    const x = c.getContext('2d');
    x.clearRect(0, 0, 768, 150);
    x.fillStyle = '#0a464b';
    rrHelper(x, 4, 4, 760, 142, 34); x.fill();
    x.fillStyle = '#d9fbf3';
    x.font = '900 62px "DejaVu Sans", Arial, sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('BUTELKA  •  PUSZKA', 384, 76);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  })();
  addMesh(g, new THREE.PlaneGeometry(1.78, 0.35), new THREE.MeshBasicMaterial({ map: labelTex, transparent: true, toneMapped: false }), 0, 1.2, 0.91, { cast: false });

  // Marquee header
  addRBox(g, 3.86, 0.74, 0.36, 0.12, gold, 0, 5.44, 0.7, { segments: 3 });
  addMesh(g, new THREE.PlaneGeometry(3.62, 0.64), new THREE.MeshBasicMaterial({ map: textures.header, toneMapped: false }), 0, 5.44, 0.886, { cast: false });
  // Sparkle studs on header ends
  for (const sx of [-1, 1]) {
    const stud = addMesh(g, new THREE.SphereGeometry(0.09, 12, 10), lime, sx * 1.96, 5.44, 0.74, { cast: false });
  }

  // Spinning(ish) 50 gr coin
  const coinGroup = new THREE.Group();
  coinGroup.position.set(0, 6.4, 0.18);
  const coinFace = new THREE.MeshBasicMaterial({ map: textures.coin, toneMapped: false });
  const coinMats = [gold, coinFace, coinFace];
  const coinMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.17, 40), coinMats);
  coinMesh.rotation.x = Math.PI / 2;
  coinMesh.castShadow = true;
  coinGroup.add(coinMesh);
  g.add(coinGroup);
  // small pedestal under coin
  addMesh(g, new THREE.CylinderGeometry(0.2, 0.28, 0.16, 14), gold, 0, 5.86, 0.18);

  // Front decals near the top corners
  for (const sx of [-1, 1]) {
    const cap = addMesh(g, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 16), gold, sx * 1.72, 4.95, 1.09, { cast: false });
    cap.rotation.x = Math.PI / 2;
  }

  scene.add(g);

  const pad = buildPad(scene, MACHINE_PAD.x, MACHINE_PAD.z, 0xc8f23c, 1.22, 0.86);
  const light = new THREE.PointLight(0x7ef5e2, 5, 9, 2);
  light.position.set(MACHINE_POS.x, 3.3, MACHINE_POS.z + 2.2);
  scene.add(light);

  const box = { minX: -2.3, maxX: 2.3, minZ: -10.45, maxZ: -8.0 };
  colliders.addBox(box.minX, box.maxX, box.minZ, box.maxZ);
  blockers.push(box);

  let lastPayload = { perItem: 50, status: 'idle', amount: 0, count: 0, lastTotal: 0 };
  const machine = {
    group: g,
    pad,
    ring,
    ringMat,
    ringThin,
    coinGroup,
    light,
    screen,
    pulse: 0,
    lastPayload,
    setScreen(payload) {
      lastPayload = { ...lastPayload, ...payload };
      screen.draw(lastPayload);
    },
    refresh() { screen.draw(lastPayload); },
  };
  return machine;
}

function buildKiosk(scene, colliders, blockers, textures) {
  const g = new THREE.Group();
  g.name = 'ulepszarnia';
  g.position.copy(KIOSK_POS);
  const orange = makeStandard(0xff9b2f, { roughness: 0.55, metalness: 0.05 });
  const orangeDark = makeStandard(0xd96f12, { roughness: 0.65 });
  const dark = makeStandard(0x123f43, { roughness: 0.6, metalness: 0.1 });
  const cream = makeStandard(0xfff6de, { roughness: 0.78 });
  const lime = makeStandard(0xc8f23c, { roughness: 0.4, emissive: 0x87bf08, emissiveIntensity: 0.45 });
  const gold = makeStandard(0xffcc3a, { roughness: 0.36, metalness: 0.25 });

  addRBox(g, 2.95, 0.42, 1.52, 0.12, dark, 0, 0.21, 0, { segments: 3, receive: true });
  addRBox(g, 2.5, 3.1, 1.2, 0.24, orange, 0, 2.0, 0, { segments: 4 });
  addRBox(g, 2.38, 0.28, 1.2, 0.1, orangeDark, 0, 0.58, 0, { segments: 3 });
  // Cream pillars
  for (const sx of [-1, 1]) {
    addRBox(g, 0.2, 2.95, 0.2, 0.07, cream, sx * 1.1, 2.06, 0.54, { segments: 3 });
  }
  // Poster
  const posterFrame = addRBox(g, 2.24, 2.0, 0.1, 0.1, cream, 0, 1.96, 0.585, { segments: 3 });
  addMesh(g, new THREE.PlaneGeometry(2.08, 1.84), new THREE.MeshBasicMaterial({ map: textures.kioskPoster, toneMapped: false }), 0, 1.96, 0.638, { cast: false });
  // Header
  addRBox(g, 2.72, 0.68, 0.28, 0.12, cream, 0, 3.58, 0.5, { segments: 3 });
  addMesh(g, new THREE.PlaneGeometry(2.52, 0.6), new THREE.MeshBasicMaterial({ map: textures.kioskHeader, toneMapped: false }), 0, 3.58, 0.648, { cast: false });
  // Side vents and coins
  for (const sx of [-1, 1]) {
    addBox(g, 0.05, 0.9, 0.6, orangeDark, sx * 1.258, 2.2, -0.05, { cast: false });
    addMesh(g, new THREE.CylinderGeometry(0.22, 0.22, 0.06, 20), gold, sx * 1.25, 3.05, -0.05, { cast: false }).rotation.z = Math.PI / 2;
  }
  // Level-up arrow on the roof
  const arrow = new THREE.Group();
  arrow.position.set(0, 4.08, 0.05);
  addRBox(arrow, 0.27, 0.55, 0.27, 0.08, lime, 0, 0.28, 0, { segments: 3 });
  const cone = addMesh(arrow, new THREE.ConeGeometry(0.38, 0.46, 4), lime, 0, 0.79, 0);
  cone.rotation.y = Math.PI / 4;
  g.add(arrow);

  scene.add(g);

  const pad = buildPad(scene, KIOSK_PAD.x, KIOSK_PAD.z, 0xffb02e, 1.08, 0.76);
  const light = new THREE.PointLight(0xffb54a, 4, 7, 2);
  light.position.set(KIOSK_POS.x, 2.8, KIOSK_POS.z + 1.9);
  scene.add(light);

  const box = { minX: 6.78, maxX: 9.62, minZ: -7.86, maxZ: -6.42 };
  colliders.addBox(box.minX, box.maxX, box.minZ, box.maxZ);
  blockers.push(box);

  return { group: g, pad, arrow, light };
}

function rrHelper(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x9ad9ff, 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xc1e7ff, 42, 118);
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 340);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const textures = makeTextures(aniso);
  const colliders = createColliders();
  const cameraBlockers = [];

  // Lights: warm afternoon sun from the south-west + cool sky fill.
  const hemi = new THREE.HemisphereLight(0xdcf4ff, 0x8fc36d, 1.02);
  scene.add(hemi);
  const sunLight = new THREE.DirectionalLight(0xfff0d0, 2.5);
  sunLight.position.set(-17, 28, 19);
  sunLight.target.position.set(0, 0, -2);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.left = -29;
  sunLight.shadow.camera.right = 29;
  sunLight.shadow.camera.top = 29;
  sunLight.shadow.camera.bottom = -29;
  sunLight.shadow.camera.near = 4;
  sunLight.shadow.camera.far = 82;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.035;
  scene.add(sunLight, sunLight.target);
  const fillLight = new THREE.DirectionalLight(0xa9dcff, 0.32);
  fillLight.position.set(14, 12, -18);
  scene.add(fillLight);

  buildSky(scene, textures);
  const clouds = buildClouds(scene);
  buildGround(scene, textures);
  buildFence(scene);
  buildHedges(scene);

  // Trees: park corners, plaza edges, behind the machine.
  buildTrees(scene, colliders, [
    [-18.3, -6.1, 1.0], [-19.2, 1.5, 1.1], [-18.0, 7.9, 0.95], [-19.0, 13.8, 1.05],
    [-15.0, 16.9, 0.95], [18.9, -6.2, 1.0], [19.3, -0.9, 0.95], [14.5, 1.2, 0.9],
    [19.2, 5.4, 1.05], [12.4, -4.7, 0.9], [12.2, 16.9, 0.95], [19.2, 16.6, 1.0],
    [5.0, -13.2, 1.05], [-4.9, -13.6, 1.0],
  ]);
  // Decorative trees beyond the back hedge (outside playable bounds).
  const ghostColliders = { circles: [], boxes: [], addCircle() {}, addBox() {} };
  buildTrees(scene, ghostColliders, [[-9.2, -21.3, 1.2], [6.4, -21.6, 1.3], [20.8, -21.2, 1.15], [-20.6, -21.0, 1.2]]);

  buildFlowerBeds(scene, colliders);
  buildBench(scene, colliders, -11.7, 2.2, Math.PI / 2);
  buildBench(scene, colliders, 12.6, 3.7, -Math.PI / 2);
  buildBench(scene, colliders, 12.8, 14.2, Math.PI / 2);

  const lampGlassMat = new THREE.MeshStandardMaterial({ color: 0xfff2bf, emissive: 0xffce62, emissiveIntensity: 1.15, roughness: 0.4 });
  for (const [lx, lz] of [[-15.4, -7.6], [15.4, -7.9], [-9.4, 14.9], [9.4, 14.9], [-20.0, 9.3], [20.0, 13.6]]) {
    buildLamp(scene, colliders, lx, lz, lampGlassMat);
  }

  const pond = buildPond(scene, colliders);
  buildCrates(scene, colliders, textures);
  buildShop(scene, colliders, cameraBlockers, textures);
  buildBackdrop(scene);
  const traffic = buildTraffic(scene);
  const machine = buildMachine(scene, colliders, cameraBlockers, textures);
  const kiosk = buildKiosk(scene, colliders, cameraBlockers, textures);

  const spawnPoints = SPAWN_POINTS
    .map(([x, z]) => ({ x, z }))
    .filter((p) => colliders.isFree(p.x, p.z, 0.7));

  function updateEnvironment(time, dt, opts = {}) {
    const { machineActive = false, kioskActive = false } = opts;

    for (const c of clouds) {
      c.group.position.x += c.speed * dt;
      if (c.group.position.x > 62) c.group.position.x = -62;
    }

    // Treasure coin gently rocks above the machine.
    machine.coinGroup.rotation.y = Math.sin(time * 0.85) * 0.62;
    machine.coinGroup.position.y = 6.4 + Math.sin(time * 1.8) * 0.05;
    machine.pulse = Math.max(0, machine.pulse - dt * 1.35);
    const ringPulse = 0.5 + 0.5 * Math.sin(time * 4.2);
    machine.ringMat.emissiveIntensity = 0.85 + ringPulse * 0.35 + machine.pulse * 2.6;
    machine.ring.scale.setScalar(1 + ringPulse * 0.035 + machine.pulse * 0.1);
    machine.ringThin.rotation.z = time * 0.5;
    machine.light.intensity = 4.2 + machine.pulse * 22 + ringPulse * 0.8;

    const applyPad = (pad, active, phase) => {
      const p = 0.5 + 0.5 * Math.sin(time * 3.2 + phase);
      pad.outerMat.opacity = (active ? 0.95 : 0.62) + p * 0.12;
      pad.middleMat.opacity = active ? 0.58 : 0.28;
      pad.innerMat.opacity = active ? 0.88 : 0.5;
      pad.group.scale.setScalar((active ? 1.05 : 1) + p * 0.03);
    };
    applyPad(machine.pad, machineActive, 0);
    applyPad(kiosk.pad, kioskActive, 1.3);

    kiosk.arrow.position.y = 4.08 + Math.sin(time * 2.7) * 0.11;
    kiosk.arrow.rotation.y = time * 0.9;
    kiosk.light.intensity = 3.4 + (kioskActive ? 2.6 : 0) + Math.sin(time * 2.2) * 0.35;

    // Pond life
    pond.water.position.y = 0.07 + Math.sin(time * 1.4) * 0.008;
    for (const d of pond.ducks) {
      const a = d.phase + time * d.speed;
      const x = pond.center.x + Math.cos(a) * d.radius;
      const z = pond.center.z + Math.sin(a) * d.radius * 0.78;
      d.group.position.set(x, d.cy + Math.sin(time * 2.4 + d.phase) * 0.025, z);
      const dx = -Math.sin(a) * d.radius * d.speed;
      const dz = Math.cos(a) * d.radius * 0.78 * d.speed;
      d.group.rotation.y = Math.atan2(-dz, dx);
    }
    for (const b of pond.bubbles) {
      const p = 0.5 + 0.5 * Math.sin(time * 1.7 + b.phase);
      b.mesh.scale.setScalar(0.7 + p * 0.55);
    }

    for (const car of traffic) {
      car.group.position.x += car.velocity * dt;
      if (car.group.position.x > 52) car.group.position.x = -52;
      if (car.group.position.x < -52) car.group.position.x = 52;
    }
  }

  function resize(width, height) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function cameraBlockedAt(x, z, margin = 0.45) {
    for (const b of cameraBlockers) {
      if (x > b.minX - margin && x < b.maxX + margin && z > b.minZ - margin && z < b.maxZ + margin) return true;
    }
    return false;
  }

  return {
    renderer,
    scene,
    camera,
    textures,
    clouds,
    pond,
    traffic,
    machine,
    kiosk,
    spawnPoints,
    cameraBlockers,
    isFree: (x, z, r = 0.6) => colliders.isFree(x, z, r),
    resolveCollisions: (pos, radius) => colliders.resolve(pos, radius),
    cameraBlockedAt,
    updateEnvironment,
    resize,
  };
}
