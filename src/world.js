// ─────────────────────────────────────────────────────────────
//  3D world: osiedlowy plac, sterta 100 mln puszek, kaucjomat,
//  bohater, ekipa zbiórki, dron i cała oprawa wizualna.
// ─────────────────────────────────────────────────────────────
import * as THREE from '../vendor/three.bundle.min.js';
import {
  PILE, MACHINE, ZONE, YARD, PLAYER_START, TOTAL_CANS, CART_POS, VACUUM_POS, formatMoney,
} from './config.js';
import { getMachineText } from './i18n.js';
import {
  makeSkyTexture, makeGrassTexture, makeYardTexture, makePathTexture, makePileTexture,
  makeBlobTexture, makeCloudTexture, makeFacadeTexture, makeFrontPanelTexture,
  makeTopperTexture, makeSideDecalTexture, drawPriceBanner, drawScreenTexture,
  makeZoneArrowTexture, mulberry32,
} from './textures.js';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
const lerpAngle = (a, b, t) => {
  let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
  return a + d * t;
};
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInQuad = (t) => t * t;
const UP = new THREE.Vector3(0, 1, 0);

// ── Pile height field (local coordinates centred on PILE.x/PILE.z) ──
export function pileRadiusAt(angle) {
  return PILE.radius * (1 + 0.052 * Math.sin(3 * angle + 0.6) + 0.032 * Math.sin(5 * angle - 1.2) + 0.018 * Math.cos(2 * angle + 2.0));
}

export function pileHeightLocal(lx, lz) {
  const r = Math.hypot(lx, lz);
  const a = Math.atan2(lz, lx);
  const R = pileRadiusAt(a);
  const t = r / R;
  if (t >= 1) return 0;
  const base = PILE.height * Math.pow(Math.cos(t * Math.PI * 0.5), 1.12);
  const bumps = Math.sin(lx * 0.9 + 0.5) * Math.cos(lz * 0.8 - 0.4) * 0.24 + Math.sin(lx * 1.4 + lz * 0.8) * 0.13;
  return Math.max(0, base + bumps * Math.sin(Math.PI * t));
}

function pileNormalLocal(lx, lz, out) {
  const e = 0.3;
  const hx = pileHeightLocal(lx + e, lz) - pileHeightLocal(lx - e, lz);
  const hz = pileHeightLocal(lx, lz + e) - pileHeightLocal(lx, lz - e);
  return out.set(-hx, 2 * e, -hz).normalize();
}

export function terrainHeight(wx, wz, pileScale) {
  const lx = wx - PILE.x, lz = wz - PILE.z;
  return pileHeightLocal(lx, lz) * pileScale;
}

// ═════════════════════════════════════════════════════════════
export class World {
  constructor(canvas) {
    this.canvas = canvas;
    this.isCoarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    this.lowMem = (navigator.deviceMemory || 8) <= 4;
    this.maxCans = (this.isCoarse || this.lowMem) ? 5200 : 9000;
    this.antialias = !(this.isCoarse || this.lowMem);

    this.renderer = new THREE.WebGLRenderer({
      canvas, antialias: this.antialias, powerPreference: 'high-performance',
      stencil: false, alpha: false, depth: true,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = false;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(46, 1, 0.1, 360);
    this.width = 1; this.height = 1;
    this.time = 0;

    this.cam = {
      yaw: 0, pitch: 0.62, factor: 1, currentDist: 19, currentFov: 46,
      pos: new THREE.Vector3(4, 12, 38), look: new THREE.Vector3(0, 1.5, 17), snapped: false,
    };
    this.player = {
      x: PLAYER_START.x, y: 0, z: PLAYER_START.z, smoothY: 0, vx: 0, vz: 0,
      yaw: Math.PI, walkPhase: 0, moveBlend: 0, depositBlend: 0,
    };

    this.quality = 'auto';
    this.adaptive = 1;
    this.perf = { acc: 0, frames: 0, slow: 0, fast: 0, fps: 60 };
    this.texAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());

    // Reusable temporaries
    this._v1 = new THREE.Vector3(); this._v2 = new THREE.Vector3(); this._v3 = new THREE.Vector3();
    this._q1 = new THREE.Quaternion(); this._q2 = new THREE.Quaternion();
    this._m1 = new THREE.Matrix4(); this._e1 = new THREE.Euler();

    this.buildEnvironment();
    this.buildPile();
    this.buildMachine();
    this.buildCharacter();
    this.buildTools();
    this.buildHelpers();
    this.buildDrone();
    this.buildCoins();
    this.buildGoalMarker();
    this.buildCrate();

    this.resize();
    this.applyPixelRatio();
  }

  // ───────────────────────────────────────────────────────────
  //  Environment
  // ───────────────────────────────────────────────────────────
  buildEnvironment() {
    const { scene, renderer, texAniso } = this;
    const skyTex = makeSkyTexture();
    scene.background = skyTex;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envRT = pmrem.fromEquirectangular(skyTex);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.75;
      pmrem.dispose();
    } catch { /* reflections are a bonus */ }
    scene.fog = new THREE.Fog(0xf2d5b8, 58, 190);

    const hemi = new THREE.HemisphereLight(0xdff2ff, 0x8a765e, 1.05);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff0d2, 2.5);
    sun.position.set(-24, 36, 18);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xbfe2ff, 0.45);
    fill.position.set(20, 14, -25);
    scene.add(fill);

    // Grass
    const grass = new THREE.Mesh(
      new THREE.PlaneGeometry(280, 280),
      new THREE.MeshStandardMaterial({ map: makeGrassTexture(texAniso), roughness: 1, metalness: 0, envMapIntensity: 0.25 }),
    );
    grass.rotation.x = -Math.PI / 2;
    grass.position.set(0, -0.02, 0);
    scene.add(grass);

    // Concrete yard
    const yard = new THREE.Mesh(
      new THREE.CircleGeometry(YARD.radius, 80),
      new THREE.MeshStandardMaterial({ map: makeYardTexture(texAniso), roughness: 0.95, metalness: 0.02, envMapIntensity: 0.3 }),
    );
    yard.rotation.x = -Math.PI / 2;
    yard.position.set(YARD.x, 0.005, YARD.z);
    scene.add(yard);

    // Curb ring
    const curbMat = new THREE.MeshStandardMaterial({ color: 0xd3ccbd, roughness: 0.9, metalness: 0.02, envMapIntensity: 0.25 });
    const curb = new THREE.Mesh(new THREE.RingGeometry(YARD.radius - 0.06, YARD.radius + 0.42, 96, 1), curbMat);
    curb.rotation.x = -Math.PI / 2;
    curb.position.set(YARD.x, 0.048, YARD.z);
    scene.add(curb);
    // dark seam under curb
    const seam = new THREE.Mesh(new THREE.RingGeometry(YARD.radius + 0.42, YARD.radius + 0.58, 96, 1), new THREE.MeshBasicMaterial({ color: 0x5a5446, transparent: true, opacity: 0.45, depthWrite: false }));
    seam.rotation.x = -Math.PI / 2;
    seam.position.set(YARD.x, 0.03, YARD.z);
    scene.add(seam);

    // Painted ring around the drop zone / heap
    const paint = new THREE.Mesh(
      new THREE.RingGeometry(20.15, 20.5, 96, 1),
      new THREE.MeshBasicMaterial({ color: 0xf2c23c, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    paint.rotation.x = -Math.PI / 2;
    paint.position.set(PILE.x, 0.03, PILE.z);
    scene.add(paint);

    // Path from the yard to the south
    const path = new THREE.Mesh(
      new THREE.PlaneGeometry(5.4, 44),
      new THREE.MeshStandardMaterial({ map: makePathTexture(texAniso), roughness: 0.95, metalness: 0.02, envMapIntensity: 0.25 }),
    );
    path.rotation.x = -Math.PI / 2;
    path.position.set(0, 0.018, 42.2);
    scene.add(path);
    const pathCurbMat = new THREE.MeshStandardMaterial({ color: 0xc9c2b4, roughness: 0.9 });
    for (const sx of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 44), pathCurbMat);
      b.position.set(sx * 2.84, 0.055, 42.2);
      scene.add(b);
    }

    // Trees (stylised low-poly)
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6e4a31, roughness: 0.95, flatShading: true });
    const leafMats = [0x3f8b4f, 0x4b9f58, 0x58b062, 0x3a7f4a].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.88, flatShading: true, envMapIntensity: 0.3 }));
    const trunkGeo = new THREE.CylinderGeometry(0.26, 0.38, 2.5, 6);
    const leafGeoA = new THREE.IcosahedronGeometry(1.95, 0);
    const leafGeoB = new THREE.IcosahedronGeometry(1.45, 0);
    const treeSpots = [
      [-24, -22, 1.15], [-33, -4, 1.3], [-29, 14, 1.0], [-17, 25, 1.12], [19, 26, 1.0],
      [31, 11, 1.28], [34, -8, 1.15], [25, -24, 1.3], [9, -35, 1.05], [-11, -36, 1.2],
      [-37, -20, 0.95], [38, -22, 1.0], [-20, 34, 0.9], [24, 35, 0.95],
    ];
    treeSpots.forEach(([x, z, s], idx) => {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(trunkGeo, trunkMat); trunk.position.y = 1.25; g.add(trunk);
      const m = leafMats[idx % leafMats.length];
      const a = new THREE.Mesh(leafGeoA, m); a.position.y = 3.55; a.rotation.set(idx * 0.7, idx * 1.3, 0); a.scale.set(1, 1.15, 1); g.add(a);
      const b = new THREE.Mesh(leafGeoB, leafMats[(idx + 1) % leafMats.length]); b.position.set(0.7, 4.95, 0.25); b.rotation.set(idx, idx * 0.8, 0.2); g.add(b);
      const c = new THREE.Mesh(leafGeoB, m); c.position.set(-0.75, 4.55, -0.3); c.scale.setScalar(0.82); c.rotation.set(0.4, idx, 0.6); g.add(c);
      g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
    });

    // Distant apartment blocks ("wielka płyta")
    const blocks = [
      [-2.58, 58, 28, 20, 10, '#e8d5bd', 11, 7, 8],
      [-1.94, 63, 32, 26, 11, '#cfdbd6', 23, 8, 10],
      [-1.25, 58, 12, 18, 25, '#edc9b6', 37, 5, 8],
      [-0.62, 61, 25, 15, 10, '#f0dfc4', 41, 7, 6],
      [0.62, 62, 24, 19, 10, '#c9d8e6', 53, 7, 8],
      [1.28, 57, 12, 17, 24, '#ecd4bf', 61, 5, 8],
      [2.55, 60, 28, 18, 10, '#d8d2c6', 71, 7, 7],
    ];
    for (const [ang, dist, w, h, d, color, seed, cols, rows] of blocks) {
      const tex = makeFacadeTexture(color, seed, cols, rows);
      const wall = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, metalness: 0, envMapIntensity: 0.25 });
      const roof = new THREE.MeshStandardMaterial({ color: 0x6c6a64, roughness: 0.95 });
      const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [wall, wall, roof, roof, wall, wall]);
      const x = Math.sin(ang) * dist + 0;
      const z = Math.cos(ang) * dist - 2;
      box.position.set(x, h / 2, z);
      box.rotation.y = ang;
      scene.add(box);
      if (h > 17) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.24, 1.4, d * 0.5), roof);
        cap.position.set(x, h + 0.7, z); cap.rotation.y = ang; scene.add(cap);
      }
    }

    // Puffy cloud sprites
    const cloudTex = makeCloudTexture();
    const cloudSpots = [[-58, 34, -120, 34, 17], [42, 42, -130, 42, 21], [108, 30, -70, 30, 15], [-118, 28, -30, 28, 14], [20, 48, -150, 38, 19], [-30, 38, 120, 30, 15], [125, 36, 30, 30, 15]];
    for (const [x, y, z, w, h] of cloudSpots) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.85, depthWrite: false, fog: false, toneMapped: false }));
      sp.position.set(x, y, z); sp.scale.set(w, h, 1); scene.add(sp);
    }
  }

  // ───────────────────────────────────────────────────────────
  //  Pile of 100 000 000 cans
  // ───────────────────────────────────────────────────────────
  buildPile() {
    const { scene, texAniso } = this;
    const group = new THREE.Group();
    group.position.set(PILE.x, 0, PILE.z);
    scene.add(group);
    this.pileGroup = group;

    // Mound geometry (polar grid following the height field)
    const RINGS = 32, SECT = 72;
    const maxExtent = PILE.radius * 1.14;
    const verts = [], uvs = [], idx = [];
    for (let j = 0; j <= RINGS; j++) {
      for (let i = 0; i <= SECT; i++) {
        const a = (i / SECT) * TAU;
        const rad = (j / RINGS) * pileRadiusAt(a) * 1.085;
        const lx = Math.cos(a) * rad, lz = Math.sin(a) * rad;
        const y = j === RINGS ? 0 : pileHeightLocal(lx, lz);
        verts.push(lx, y, lz);
        uvs.push(0.5 + lx / (2 * maxExtent), 0.5 + lz / (2 * maxExtent));
      }
    }
    for (let j = 0; j < RINGS; j++) {
      for (let i = 0; i < SECT; i++) {
        const a = j * (SECT + 1) + i, b = a + 1, c = a + SECT + 1, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const moundMat = new THREE.MeshStandardMaterial({
      map: makePileTexture(texAniso), roughness: 0.7, metalness: 0.28, envMapIntensity: 0.45,
    });
    const mound = new THREE.Mesh(geo, moundMat);
    mound.frustumCulled = false;
    group.add(mound);
    this.mound = mound;

    // Instanced 3D cans (80% slotów) + butelki (20% slotów)
    const count = this.maxCans;
    this.slotCount = count;
    const canSlots = Math.round(count * 0.8);
    const bottleSlots = count - canSlots;
    this.canSlotCount = canSlots;
    this.bottleSlotCount = bottleSlots;

    const canGeo = new THREE.CylinderGeometry(0.175, 0.175, 0.46, 7, 1, false);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.52, roughness: 0.3, envMapIntensity: 1.0 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f7, metalness: 0.88, roughness: 0.24, envMapIntensity: 1.15 });
    const mesh = new THREE.InstancedMesh(canGeo, [bodyMat, capMat], canSlots);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    group.add(mesh);
    this.canMesh = mesh;

    // Bottle geometry (lathe profile) on a second instanced mesh
    const bottlePts = [
      new THREE.Vector2(0.001, 0.0), new THREE.Vector2(0.155, 0.0), new THREE.Vector2(0.185, 0.06),
      new THREE.Vector2(0.185, 0.36), new THREE.Vector2(0.15, 0.46), new THREE.Vector2(0.09, 0.54),
      new THREE.Vector2(0.09, 0.66), new THREE.Vector2(0.108, 0.68), new THREE.Vector2(0.108, 0.73),
      new THREE.Vector2(0.07, 0.73),
    ];
    const bottleGeo = new THREE.LatheGeometry(bottlePts, 8);
    bottleGeo.translate(0, -0.365, 0);
    const bottleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.08, roughness: 0.18, transparent: true, opacity: 0.9, envMapIntensity: 1.15,
    });
    const bottleMesh = new THREE.InstancedMesh(bottleGeo, bottleMat, Math.max(1, bottleSlots));
    bottleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    bottleMesh.frustumCulled = false;
    group.add(bottleMesh);
    this.bottleMesh = bottleMesh;

    // Per-slot data (kind: 0 puszka, 1 butelka, 2 złota puszka)
    this.canKind = new Uint8Array(count);
    this.canPos = new Float32Array(count * 3);
    this.canQuat = new Float32Array(count * 4);
    this.canBaseScale = new Float32Array(count);
    this.canState = new Uint8Array(count);       // 0 hidden, 1 resting, 2 flying
    this.flyT = new Float32Array(count);
    this.flyDur = new Float32Array(count);
    this.flyStart = new Float32Array(count * 3);
    this.flySeed = new Float32Array(count);
    this.inFlight = 0;
    this.pileScale = 1; this.pileTargetScale = 1;
    this.pileAlive = true; this._pileDeadHandled = false;
    this.canBudget = 0; this.bottleBudget = 0;
    this._onArrive = null;
    this._candScratch = [];
    this._hitScratch = [];
    this._goldColor = new THREE.Color('#ffcf3a');
    this._tmpColor = new THREE.Color();
    this.goldenChance = 0.028;

    const canPalette = ['#e23c3c', '#f2b21c', '#2d73d8', '#21a79a', '#f07c28', '#8d5bd4', '#73b83f', '#e8e4da', '#e23c3c', '#2d73d8', '#f2b21c', '#e0447a', '#1c8eb0'];
    const bottlePalette = ['#3c9a56', '#4fae63', '#2f7d47', '#c98a2a', '#8fd1e8', '#d9e8ef', '#6b4a2a', '#3c9a56', '#4fae63', '#2f7d47'];
    this._canPalette = canPalette;
    this._bottlePalette = bottlePalette;
    const rand = mulberry32(4711);
    this._rand = rand;
    const color = new THREE.Color();
    for (let i = 0; i < canSlots; i++) mesh.setColorAt(i, color.set(canPalette[i % canPalette.length]));
    for (let i = 0; i < bottleSlots; i++) bottleMesh.setColorAt(i, color.set(bottlePalette[i % bottlePalette.length]));
    for (let i = 0; i < count; i++) {
      this.flySeed[i] = rand() * TAU;
      this.respawnCan(i, null);
    }
    mesh.instanceColor.needsUpdate = true;
    mesh.instanceMatrix.needsUpdate = true;
    bottleMesh.instanceColor.needsUpdate = true;
    bottleMesh.instanceMatrix.needsUpdate = true;
    this.canDirty = false; this.bottleDirty = false;
  }

  // Place a resting can / bottle on the mound; avoid a world-space spot when respawning.
  respawnCan(i, avoid) {
    const rand = this._rand;
    const isBottleSlot = i >= this.canSlotCount;
    const meshIdx = isBottleSlot ? i - this.canSlotCount : i;
    let lx = 0, lz = 0, y = 0;
    for (let attempt = 0; attempt < 6; attempt++) {
      const a = rand() * TAU;
      const R = pileRadiusAt(a) * 0.955;
      const rad = Math.sqrt(rand()) * R;
      lx = Math.cos(a) * rad; lz = Math.sin(a) * rad;
      y = pileHeightLocal(lx, lz);
      if (!avoid) break;
      const wx = PILE.x + lx * this.pileScale, wz = PILE.z + lz * this.pileScale;
      if (Math.hypot(wx - avoid.x, wz - avoid.z) > 2.6) break;
    }
    const n = pileNormalLocal(lx, lz, this._v1);
    const t1 = this._v2.set(n.z, 0, -n.x);
    if (t1.lengthSq() < 1e-5) t1.set(1, 0, 0);
    t1.normalize();
    const t2 = this._v3.crossVectors(n, t1).normalize();
    const phi = rand() * TAU;
    const c = Math.cos(phi), s = Math.sin(phi);
    const ax = t1.x * c + t2.x * s, ay = t1.y * c + t2.y * s, az = t1.z * c + t2.z * s;
    const q = this._q1.setFromUnitVectors(UP, new THREE.Vector3(ax, ay, az));

    let kind;
    if (isBottleSlot) kind = 1;
    else kind = rand() < this.goldenChance ? 2 : 0;
    this.canKind[i] = kind;

    const lift = kind === 1 ? 0.115 + rand() * 0.07 : 0.085 + rand() * 0.05;
    const px = lx + n.x * lift, py = y + n.y * lift, pz = lz + n.z * lift;
    let sc = kind === 1 ? 0.74 + rand() * 0.24 : 0.88 + rand() * 0.36;
    if (kind === 2) sc *= 1.14;
    this.canPos[i * 3] = px; this.canPos[i * 3 + 1] = py; this.canPos[i * 3 + 2] = pz;
    this.canQuat[i * 4] = q.x; this.canQuat[i * 4 + 1] = q.y; this.canQuat[i * 4 + 2] = q.z; this.canQuat[i * 4 + 3] = q.w;
    this.canBaseScale[i] = sc;
    this.canState[i] = 1;

    const tmpColor = this._tmpColor;
    if (kind === 1) {
      const pal = this._bottlePalette;
      tmpColor.set(pal[(rand() * pal.length) | 0]);
      tmpColor.offsetHSL((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.1, (rand() - 0.5) * 0.08);
      this.bottleMesh.setColorAt(meshIdx, tmpColor);
      this.bottleMesh.instanceColor.needsUpdate = true;
    } else if (kind === 2) {
      this.canMesh.setColorAt(meshIdx, this._goldColor);
      this.canMesh.instanceColor.needsUpdate = true;
    } else {
      const pal = this._canPalette;
      tmpColor.set(pal[(rand() * pal.length) | 0]);
      tmpColor.offsetHSL((rand() - 0.5) * 0.035, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.1);
      this.canMesh.setColorAt(meshIdx, tmpColor);
      this.canMesh.instanceColor.needsUpdate = true;
    }

    this._m1.compose(this._v1.set(px, py, pz), q, this._v2.setScalar(sc));
    if (isBottleSlot) this.bottleMesh.setMatrixAt(meshIdx, this._m1);
    else this.canMesh.setMatrixAt(meshIdx, this._m1);
    this.canDirty = true; this.bottleDirty = true;
  }

  setGoldenChance(chance) {
    const n = Number(chance);
    if (Number.isFinite(n)) this.goldenChance = Math.max(0, Math.min(0.2, n));
  }

  slotMeshInfo(i) {
    if (i >= this.canSlotCount) return { mesh: this.bottleMesh, idx: i - this.canSlotCount, bottle: true };
    return { mesh: this.canMesh, idx: i, bottle: false };
  }

  hideCan(i) {
    this.canState[i] = 0;
    this._m1.makeScale(0, 0, 0);
    const info = this.slotMeshInfo(i);
    info.mesh.setMatrixAt(info.idx, this._m1);
    if (info.bottle) this.bottleDirty = true; else this.canDirty = true;
  }

  setPileRemaining(remaining) {
    this.remaining = remaining;
    if (remaining <= 0) {
      this.pileAlive = false;
      this.pileTargetScale = 0.3;
      if (!this._pileDeadHandled) {
        this._pileDeadHandled = true;
        for (let i = 0; i < this.slotCount; i++) {
          if (this.canState[i] === 1) this.hideCan(i);
        }
      }
    } else {
      this.pileAlive = true; this._pileDeadHandled = false;
      this.pileTargetScale = 0.42 + 0.58 * Math.pow(remaining / TOTAL_CANS, 0.22);
    }
  }

  // Attract and launch cans/bottles.
  // opts: { canRate, bottleRate, canRadius, bottleRadius }
  // onLaunch(kind) -> bool (false = stop); onArrive(kind) called on delivery to backpack.
  pickCans(dt, player, freeSlots, opts, onLaunch, onArrive) {
    this._onArrive = onArrive;
    if (!this.pileAlive) { this.canBudget = 0; this.bottleBudget = 0; return; }
    const canRate = Math.max(0, opts.canRate || 0);
    const bottleRate = Math.max(0, opts.bottleRate || 0);
    const canCap = Math.max(4, canRate * 0.55);
    const bottleCap = Math.max(3, bottleRate * 0.55);
    this.canBudget = Math.min(canCap, this.canBudget + canRate * dt);
    this.bottleBudget = Math.min(bottleCap, this.bottleBudget + bottleRate * dt);
    if (this.canBudget < 1 && this.bottleBudget < 1) return;
    const free = Math.min(freeSlots, Math.floor(this.canBudget + this.bottleBudget));
    if (free <= 0) return;

    const s = this.pileScale;
    const px = player.x - PILE.x, py = player.y + 0.8, pz = player.z - PILE.z;
    const canR2 = (opts.canRadius || 2.4) ** 2;
    const bottleR2 = (opts.bottleRadius || 2.0) ** 2;
    const canSlots = this.canSlotCount;
    const hits = this._hitScratch; hits.length = 0;
    const pos = this.canPos, st = this.canState;
    for (let i = 0; i < this.slotCount; i++) {
      if (st[i] !== 1) continue;
      const dx = pos[i * 3] * s - px, dy = pos[i * 3 + 1] * s - py, dz = pos[i * 3 + 2] * s - pz;
      const d2 = dx * dx + dy * dy + dz * dz;
      const isBottle = i >= canSlots;
      if (d2 <= (isBottle ? bottleR2 : canR2)) hits.push(d2, i);
    }
    if (!hits.length) return;
    const n = hits.length / 2;
    const order = new Array(n);
    for (let k = 0; k < n; k++) order[k] = k;
    order.sort((a, b) => hits[a * 2] - hits[b * 2]);

    let launched = 0;
    for (const k of order) {
      if (launched >= free) break;
      const i = hits[k * 2 + 1];
      const isBottle = i >= canSlots;
      if (isBottle) { if (this.bottleBudget < 1) continue; }
      else if (this.canBudget < 1) continue;
      const kind = this.canKind[i];
      if (!onLaunch(kind)) break;
      if (isBottle) this.bottleBudget -= 1; else this.canBudget -= 1;
      st[i] = 2;
      this.flyT[i] = 0;
      this.flyDur[i] = 0.2 + Math.min(0.14, Math.sqrt(hits[k * 2]) * 0.02);
      this.flyStart[i * 3] = pos[i * 3]; this.flyStart[i * 3 + 1] = pos[i * 3 + 1]; this.flyStart[i * 3 + 2] = pos[i * 3 + 2];
      this.inFlight++;
      launched++;
    }
  }

  updatePile(dt, player) {
    // smooth pile scale
    if (Math.abs(this.pileScale - this.pileTargetScale) > 0.0002) {
      this.pileScale = damp(this.pileScale, this.pileTargetScale, 2.2, dt);
    }
    this.pileGroup.scale.setScalar(this.pileScale);
    this.pileGroup.visible = this.pileAlive || this.inFlight > 0;

    const st = this.canState, pos = this.canPos, fstart = this.flyStart, kinds = this.canKind;
    const canSlots = this.canSlotCount;
    const s = Math.max(0.05, this.pileScale);
    const tx = (player.x - PILE.x) / s, ty = (player.y + 1.0) / s, tz = (player.z - PILE.z) / s;
    const tq = this._q1, qs = this._q2, e = this._e1;
    let canDirty = this.canDirty; this.canDirty = false;
    let bottleDirty = this.bottleDirty; this.bottleDirty = false;
    for (let i = 0; i < this.slotCount; i++) {
      if (st[i] !== 2) continue;
      const isBottle = i >= canSlots;
      const meshIdx = isBottle ? i - canSlots : i;
      let t = this.flyT[i] + dt / this.flyDur[i];
      if (t >= 1) {
        st[i] = 0; this.inFlight = Math.max(0, this.inFlight - 1);
        this._m1.makeScale(0, 0, 0);
        if (isBottle) { this.bottleMesh.setMatrixAt(meshIdx, this._m1); bottleDirty = true; }
        else { this.canMesh.setMatrixAt(meshIdx, this._m1); canDirty = true; }
        const arrivedKind = kinds[i];
        if (this.pileAlive) this.respawnCan(i, { x: player.x, z: player.z });
        if (this._onArrive) this._onArrive(arrivedKind);
        continue;
      }
      this.flyT[i] = t;
      const k = easeInQuad(t);
      const arc = Math.sin(Math.PI * t) * 0.85;
      const px = fstart[i * 3] + (tx - fstart[i * 3]) * k;
      const py = fstart[i * 3 + 1] + (ty - fstart[i * 3 + 1]) * k + arc;
      const pz = fstart[i * 3 + 2] + (tz - fstart[i * 3 + 2]) * k;
      tq.set(this.canQuat[i * 4], this.canQuat[i * 4 + 1], this.canQuat[i * 4 + 2], this.canQuat[i * 4 + 3]);
      e.set(t * 7 + this.flySeed[i], t * 5.3 + this.flySeed[i] * 0.5, t * 3);
      qs.setFromEuler(e).multiply(tq);
      const sc = this.canBaseScale[i] * (1 - 0.32 * t);
      this._m1.compose(this._v1.set(px, py, pz), qs, this._v2.setScalar(sc));
      if (isBottle) { this.bottleMesh.setMatrixAt(meshIdx, this._m1); bottleDirty = true; }
      else { this.canMesh.setMatrixAt(meshIdx, this._m1); canDirty = true; }
    }
    if (canDirty || this.canDirty) { this.canMesh.instanceMatrix.needsUpdate = true; this.canDirty = false; }
    if (bottleDirty || this.bottleDirty) { this.bottleMesh.instanceMatrix.needsUpdate = true; this.bottleDirty = false; }
  }

  // Reset całej sterty po „Nowej zmianie”
  resetPile() {
    this.inFlight = 0;
    this.canBudget = 0; this.bottleBudget = 0;
    this.pileAlive = true; this._pileDeadHandled = false; this.pileTargetScale = 1;
    for (let i = 0; i < this.slotCount; i++) {
      this.flyT[i] = 0;
      this.respawnCan(i, null);
    }
    this._m1.makeScale(0, 0, 0);
    this.canMesh.instanceMatrix.needsUpdate = true;
    this.bottleMesh.instanceMatrix.needsUpdate = true;
    this.canDirty = false; this.bottleDirty = false;
  }

  // ───────────────────────────────────────────────────────────
  //  Kaucjomat + deposit zone
  // ───────────────────────────────────────────────────────────
  buildMachine() {
    const { scene, texAniso } = this;
    const g = new THREE.Group();
    g.position.set(MACHINE.x, 0, MACHINE.z);
    scene.add(g);
    this.machineGroup = g;

    const green = new THREE.MeshStandardMaterial({ color: 0x1f9b63, roughness: 0.46, metalness: 0.22, envMapIntensity: 0.7 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x0f352b, roughness: 0.55, metalness: 0.25, envMapIntensity: 0.6 });
    const cream = new THREE.MeshStandardMaterial({ color: 0xfbf1d8, roughness: 0.62, metalness: 0.05 });
    const black = new THREE.MeshStandardMaterial({ color: 0x08130f, roughness: 0.7, metalness: 0.1 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xffcf3a, metalness: 0.75, roughness: 0.28, envMapIntensity: 1.0 });

    // plinth, body, cornice
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.66, 0.26, 2.12), dark); plinth.position.y = 0.13; g.add(plinth);
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.36, 2.95, 1.86), green); body.position.y = 1.63; g.add(body);
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(3.52, 0.16, 2.0), dark); cornice.position.y = 3.16; g.add(cornice);
    // rounded front pillars
    const pillarGeo = new THREE.CylinderGeometry(0.19, 0.19, 2.9, 12);
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(pillarGeo, green); p.position.set(sx * 1.6, 1.63, 0.78); g.add(p);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.15, 12), dark); cap.position.set(sx * 1.6, 3.12, 0.78); g.add(cap);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.2, 12), dark); foot.position.set(sx * 1.6, 0.3, 0.78); g.add(foot);
    }
    // back vent
    const vent = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.9, 0.12), dark); vent.position.set(0, 2.45, -0.96); g.add(vent);
    for (let i = 0; i < 4; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.06, 0.05), black); slat.position.set(0, 2.2 + i * 0.16, -1.02); g.add(slat);
    }

    // Front illustrated panel
    this.frontTex = makeFrontPanelTexture();
    this.frontMat = new THREE.MeshStandardMaterial({ map: this.frontTex, roughness: 0.55, metalness: 0.08, envMapIntensity: 0.55 });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.75), this.frontMat);
    front.position.set(0, 1.72, 0.936); g.add(front);

    // Dynamic screen
    this.screenCanvas = document.createElement('canvas'); this.screenCanvas.width = 512; this.screenCanvas.height = 160;
    drawScreenTexture(this.screenCanvas, 'idle');
    this.screenTex = new THREE.CanvasTexture(this.screenCanvas); this.screenTex.colorSpace = THREE.SRGBColorSpace; this.screenTex.anisotropy = texAniso;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 0.47), new THREE.MeshBasicMaterial({ map: this.screenTex, toneMapped: false }));
    screen.position.set(0, 2.42, 0.95); g.add(screen);
    this._screenMode = 'idle'; this._screenSub = '';

    // Price banner
    this.priceCanvas = document.createElement('canvas'); this.priceCanvas.width = 640; this.priceCanvas.height = 100;
    drawPriceBanner(this.priceCanvas, 0.5, formatMoney(0.5), formatMoney(0.8));
    this.priceTex = new THREE.CanvasTexture(this.priceCanvas); this.priceTex.colorSpace = THREE.SRGBColorSpace; this.priceTex.anisotropy = texAniso;
    const price = new THREE.Mesh(new THREE.PlaneGeometry(2.24, 0.35), new THREE.MeshBasicMaterial({ map: this.priceTex, toneMapped: false }));
    price.position.set(0, 1.915, 0.952); g.add(price);
    this._shownPrice = -1;

    // Slot frame, hole and animated rubber flap
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.48, 0.12), cream); frame.position.set(0, 1.35, 0.965); g.add(frame);
    const hole = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.25, 0.13), black); hole.position.set(0, 1.35, 1.0); g.add(hole);
    this.flap = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.21, 0.035), new THREE.MeshStandardMaterial({ color: 0x174d3a, roughness: 0.5, metalness: 0.15 }));
    this.flap.position.set(0, 1.35, 1.055); g.add(this.flap);
    this.slotGlow = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.035, 0.04), new THREE.MeshStandardMaterial({ color: 0x0d3a2c, emissive: 0x6dff9e, emissiveIntensity: 1.0, roughness: 0.4 }));
    this.slotGlow.position.set(0, 1.555, 1.035); g.add(this.slotGlow);

    // Coin tray
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.3, 0.12), dark); tray.position.set(1.02, 0.86, 0.97); g.add(tray);
    const trayIn = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, 0.1), black); trayIn.position.set(1.02, 0.86, 1.01); g.add(trayIn);
    const coinGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.035, 14);
    for (let i = 0; i < 4; i++) {
      const c = new THREE.Mesh(coinGeo, gold);
      c.rotation.set(Math.PI / 2 + (i - 1.5) * 0.25, i * 0.5, 0);
      c.position.set(0.9 + i * 0.075, 0.855 + (i % 2) * 0.025, 1.075);
      g.add(c);
    }

    // Status light strips (left/right)
    this.stripMat = new THREE.MeshStandardMaterial({ color: 0x123b2d, emissive: 0x6dff9e, emissiveIntensity: 0.85, roughness: 0.35, metalness: 0.1 });
    for (const sx of [-1, 1]) {
      const backing = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.42, 0.07), dark);
      backing.position.set(sx * 1.47, 1.68, 0.932); g.add(backing);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 0.06), this.stripMat);
      strip.position.set(sx * 1.47, 1.68, 0.968); g.add(strip);
    }

    // Topper sign
    const topper = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.64, 0.3), dark); topper.position.set(0, 3.57, 0.12); g.add(topper);
    this.topTex = makeTopperTexture();
    this.topMat = new THREE.MeshBasicMaterial({ map: this.topTex, toneMapped: false });
    const topFace = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.53), this.topMat);
    topFace.position.set(0, 3.57, 0.273); g.add(topFace);
    this.bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff2b0, emissive: 0xffd23f, emissiveIntensity: 1.1, roughness: 0.4 });
    for (const sx of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.14), dark); post.position.set(sx * 1.1, 3.27, 0.12); g.add(post);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), this.bulbMat); bulb.position.set(sx * 1.38, 3.88, 0.27); g.add(bulb);
    }

    // Side decal
    this.decalTex = makeSideDecalTexture();
    this.decalMat = new THREE.MeshBasicMaterial({ map: this.decalTex, transparent: true, toneMapped: false });
    const decal = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.88), this.decalMat);
    decal.rotation.y = Math.PI / 2; decal.position.set(1.686, 1.86, 0.05); g.add(decal);
    // side vent slats
    for (let i = 0; i < 3; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.08, 0.9), dark);
      slat.position.set(1.686, 0.85 + i * 0.17, 0.0); g.add(slat);
    }

    // machine blob shadow
    const blobTex = makeBlobTexture();
    this._blobTex = blobTex;
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 4.6), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, 0.028, 0.25); shadow.renderOrder = 1; g.add(shadow);

    // Deposit zone ring + painted arrows
    const zone = new THREE.Group();
    zone.position.set(ZONE.x, 0, ZONE.z);
    scene.add(zone);
    this.zoneGroup = zone;
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x9cff4f, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    this.zoneRingMat = ringMat;
    const ring = new THREE.Mesh(new THREE.RingGeometry(3.42, 3.82, 72, 1), ringMat);
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.036; ring.renderOrder = 3; zone.add(ring);
    const fillMat = new THREE.MeshBasicMaterial({ color: 0x9cff4f, transparent: true, opacity: 0.07, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    this.zoneFillMat = fillMat;
    const fill = new THREE.Mesh(new THREE.CircleGeometry(3.42, 64), fillMat);
    fill.rotation.x = -Math.PI / 2; fill.position.y = 0.032; fill.renderOrder = 2; zone.add(fill);
    const innerDash = new THREE.Mesh(new THREE.RingGeometry(2.45, 2.55, 48, 1, 0, Math.PI * 1.25), new THREE.MeshBasicMaterial({ color: 0xfff5d6, transparent: true, opacity: 0.32, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    innerDash.rotation.x = -Math.PI / 2; innerDash.rotation.z = 0.6; innerDash.position.y = 0.035; innerDash.renderOrder = 2; zone.add(innerDash);

    const arrowTex = makeZoneArrowTexture();
    this.arrowMat = new THREE.MeshBasicMaterial({ map: arrowTex, transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false });
    const arrowGeo = new THREE.PlaneGeometry(0.62, 0.86);
    for (const az of [21.9, 20.9, 19.9]) {
      const arrow = new THREE.Mesh(arrowGeo, this.arrowMat);
      arrow.rotation.x = -Math.PI / 2; arrow.position.set(0, 0.042, az); arrow.renderOrder = 4; scene.add(arrow);
    }
    // little marker posts where the zone meets the path (visual only, off the walk line)
    for (const sx of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.86, 8), dark);
      post.position.set(sx * 3.95, 0.43, 22.9); scene.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), this.bulbMat);
      cap.position.set(sx * 3.95, 0.95, 22.9); scene.add(cap);
    }

    this.depositBlend = 0;
    this.machineActive = false;
  }

  setPrice(value, bottleValue = value * 1.6) {
    if (Math.abs(value - this._shownPrice) < 1e-6 && Math.abs(bottleValue - (this._shownBottlePrice ?? -1)) < 1e-6) return;
    this._shownPrice = value;
    this._shownBottlePrice = bottleValue;
    drawPriceBanner(this.priceCanvas, value, formatMoney(value), formatMoney(bottleValue));
    this.priceTex.needsUpdate = true;
  }

  // Redraw every localized machine texture after a language switch.
  refreshLanguage() {
    if (this.frontTex && this.frontMat) {
      const next = makeFrontPanelTexture();
      this.frontMat.map = next;
      this.frontMat.needsUpdate = true;
      this.frontTex.dispose();
      this.frontTex = next;
    }
    if (this.topTex && this.topMat) {
      const next = makeTopperTexture();
      this.topMat.map = next;
      this.topMat.needsUpdate = true;
      this.topTex.dispose();
      this.topTex = next;
    }
    if (this.decalTex && this.decalMat) {
      const next = makeSideDecalTexture();
      this.decalMat.map = next;
      this.decalMat.needsUpdate = true;
      this.decalTex.dispose();
      this.decalTex = next;
    }
    if (this.screenCanvas && this.screenTex) {
      const mode = this._screenMode || 'idle';
      this._screenSub = getMachineText(mode === 'deposit' ? 'screenSubDeposit' : 'screenSubIdle', '');
      drawScreenTexture(this.screenCanvas, mode, this._screenSub);
      this.screenTex.needsUpdate = true;
    }
    if (this.priceCanvas && this.priceTex && Number.isFinite(this._shownPrice)) {
      drawPriceBanner(this.priceCanvas, this._shownPrice, formatMoney(this._shownPrice), formatMoney(this._shownBottlePrice ?? this._shownPrice * 1.6));
      this.priceTex.needsUpdate = true;
    }
  }

  updateMachine(dt, t, depositActive) {
    this.depositBlend = damp(this.depositBlend, depositActive ? 1 : 0, 7, dt);
    const b = this.depositBlend;
    const pulse = 0.72 + b * (0.95 + Math.sin(t * 9) * 0.35);
    this.stripMat.emissiveIntensity = pulse;
    this.slotGlow.material.emissiveIntensity = 0.8 + b * (1.4 + Math.sin(t * 12) * 0.4);
    this.bulbMat.emissiveIntensity = 0.9 + b * 0.8 + Math.sin(t * 3.1) * 0.15;
    this.flap.rotation.x = -(b * (0.55 + Math.sin(t * 16) * 0.16));
    this.flap.position.y = 1.35 + b * 0.036;
    this.zoneRingMat.opacity = 0.38 + b * 0.28 + Math.sin(t * 2.4) * 0.07;
    this.zoneFillMat.opacity = 0.055 + b * 0.06 + Math.sin(t * 2.4) * 0.012;
    this.zoneGroup.scale.setScalar(1 + b * 0.028 + Math.sin(t * 2.4) * 0.006);
    this.arrowMat.opacity = 0.55 + 0.25 * Math.sin(t * 2.8) + b * 0.2;

    // Screen state changes
    const mode = depositActive ? 'deposit' : 'idle';
    const sub = getMachineText(depositActive ? 'screenSubDeposit' : 'screenSubIdle', '');
    if (mode !== this._screenMode || sub !== this._screenSub) {
      this._screenMode = mode; this._screenSub = sub;
      drawScreenTexture(this.screenCanvas, mode, sub);
      this.screenTex.needsUpdate = true;
    }
  }

  // ───────────────────────────────────────────────────────────
  //  Player character
  // ───────────────────────────────────────────────────────────
  buildCharacter() {
    const { scene } = this;
    const root = new THREE.Group();
    scene.add(root);
    this.charRoot = root;
    const rig = new THREE.Group();
    root.add(rig);
    this.charRig = rig;

    const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0.02, envMapIntensity: 0.4, ...o });
    const hoodie = mat(0xff7a1f);
    const hoodieDark = mat(0xd95712);
    const vest = mat(0xd8f34a, { roughness: 0.65 });
    const jeans = mat(0x2c4566);
    const skin = mat(0xf3b98f);
    const capRed = mat(0xd93b2f);
    const shoe = mat(0xf5f1e6);
    const shoeAccent = mat(0x1f3b3a);
    const packMat = mat(0x1d5142, { roughness: 0.82 });
    const packStrap = mat(0xffd23f, { roughness: 0.6 });
    const darkMat = mat(0x152220);

    // legs (pivot at hip)
    const makeLeg = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(0.17 * side, 0.86, 0);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.42, 4, 8), jeans);
      leg.position.y = -0.34; pivot.add(leg);
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.18, 0.4), shoe);
      boot.position.set(0, -0.68, 0.07); pivot.add(boot);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.41), shoeAccent);
      sole.position.set(0, -0.79, 0.07); pivot.add(sole);
      rig.add(pivot);
      return pivot;
    };
    this.legL = makeLeg(-1); this.legR = makeLeg(1);

    // torso group (for subtle lean)
    const torso = new THREE.Group();
    torso.position.y = 0.86;
    rig.add(torso);
    this.torso = torso;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 0.42, 5, 10), hoodie);
    body.position.y = 0.43; torso.add(body);
    // high-vis vest panels
    const vestL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.05), vest); vestL.position.set(-0.16, 0.46, 0.315); torso.add(vestL);
    const vestR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.05), vest); vestR.position.set(0.16, 0.46, 0.315); torso.add(vestR);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.075, 0.06), mat(0xf7f2dd)); stripe.position.set(0, 0.33, 0.305); torso.add(stripe);
    // hoodie pocket
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.06), hoodieDark); pocket.position.set(0, 0.13, 0.32); torso.add(pocket);

    // arms
    const makeArm = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(0.42 * side, 1.26, 0);
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.34, 4, 8), hoodie);
      sleeve.position.y = -0.28; pivot.add(sleeve);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.11, 0.09, 8), vest); cuff.position.y = -0.49; pivot.add(cuff);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), skin); hand.position.y = -0.58; pivot.add(hand);
      rig.add(pivot);
      return pivot;
    };
    this.armL = makeArm(-1); this.armR = makeArm(1);

    // head
    const head = new THREE.Group();
    head.position.set(0, 1.58, 0.02);
    rig.add(head);
    this.head = head;
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.265, 16, 12), skin); head.add(skull);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), skin); nose.position.set(0, -0.02, 0.26); head.add(nose);
    for (const sx of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), darkMat); eye.position.set(sx * 0.095, 0.05, 0.24); head.add(eye);
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), skin); ear.position.set(sx * 0.265, -0.01, 0); head.add(ear);
    }
    // cap
    const capDome = new THREE.Mesh(new THREE.SphereGeometry(0.285, 14, 8, 0, TAU, 0, Math.PI * 0.52), capRed);
    capDome.position.y = 0.06; head.add(capDome);
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.3), capRed);
    brim.position.set(0, 0.095, 0.27); brim.rotation.x = 0.12; head.add(brim);
    const capBtn = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), mat(0xffd23f)); capBtn.position.y = 0.345; head.add(capBtn);
    // hair tufts at the back
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8, 0, Math.PI * 1.2, Math.PI * 0.35, Math.PI * 0.35), mat(0x3b2618));
    hair.position.set(0, 0.0, -0.06); hair.rotation.y = Math.PI * 0.9; head.add(hair);

    // backpack (on the back = local -Z)
    const pack = new THREE.Group();
    pack.position.set(0, 1.13, -0.36);
    rig.add(pack);
    this.packGroup = pack;
    const packBody = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.74, 0.36), packMat); packBody.position.z = -0.04; pack.add(packBody);
    const packTop = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.16, 0.38), packMat); packTop.position.set(0, 0.39, -0.04); pack.add(packTop);
    const packPocket = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.26, 0.12), mat(0x2a6b57)); packPocket.position.set(0, -0.16, -0.26); pack.add(packPocket);
    const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.39), packStrap); strapL.position.set(-0.21, 0.0, -0.04); pack.add(strapL);
    const strapR = strapL.clone(); strapR.position.x = 0.21; pack.add(strapR);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.04), darkMat); buckle.position.set(0, 0.24, -0.235); pack.add(buckle);
    // rolled mat on top
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.58, 10), mat(0x4b8fb8));
    roll.rotation.z = Math.PI / 2; roll.position.set(0, 0.5, -0.08); pack.add(roll);

    // visible cans sticking out of the backpack, shown by load
    this.packCans = [];
    const canCols = [0xf2b21c, 0xe23c3c, 0x2d73d8, 0x21a79a, 0xf07c28];
    const miniCanGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.28, 8);
    for (let i = 0; i < 5; i++) {
      const cm = new THREE.Mesh(miniCanGeo, new THREE.MeshStandardMaterial({ color: canCols[i], roughness: 0.35, metalness: 0.5, envMapIntensity: 0.9 }));
      cm.position.set(-0.22 + i * 0.11, 0.57, -0.12 + (i % 2) * 0.07);
      cm.rotation.z = (i - 2) * 0.11;
      cm.rotation.x = 0.12 * ((i % 2) * 2 - 1);
      cm.visible = false;
      pack.add(cm); this.packCans.push(cm);
    }

    // magnet ring (hologram aura)
    const ringGeo = new THREE.RingGeometry(0.955, 1.0, 72, 1);
    this.magnetRingMat = new THREE.MeshBasicMaterial({ color: 0x7af7ff, transparent: true, opacity: 0.22, depthWrite: false, depthTest: false, toneMapped: false, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, this.magnetRingMat);
    ring.rotation.x = -Math.PI / 2; ring.renderOrder = 8; scene.add(ring);
    this.magnetRing = ring;

    // blob shadow
    this.playerShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.75), new THREE.MeshBasicMaterial({ map: this._blobTex, transparent: true, opacity: 0.62, depthWrite: false, toneMapped: false }));
    this.playerShadow.rotation.x = -Math.PI / 2; this.playerShadow.position.y = 0.03; this.playerShadow.renderOrder = 1; scene.add(this.playerShadow);
  }

  // ───────────────────────────────────────────────────────────
  //  Narzędzia: łopata, odkurzacz przemysłowy i wózek sklepowy
  // ───────────────────────────────────────────────────────────
  buildTools() {
    const { scene } = this;

    // Łopata trzymana w prawej ręce
    const shovel = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0x9a6428, roughness: 0.82 });
    const steel = new THREE.MeshStandardMaterial({ color: 0xc3ccd2, roughness: 0.32, metalness: 0.8, envMapIntensity: 1.0 });
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.042, 1.15, 8), wood);
    shovel.add(handle);
    const grip = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 6, 12), steel);
    grip.position.y = -0.56; grip.rotation.y = Math.PI / 2; shovel.add(grip);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.055), steel);
    blade.position.y = 0.7; shovel.add(blade);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.26, 4), steel);
    tip.position.y = 0.99; tip.rotation.y = Math.PI / 4; tip.scale.z = 0.25; shovel.add(tip);
    shovel.position.set(0, -0.58, 0.1);
    shovel.rotation.x = 1.18;
    shovel.visible = false;
    this.armR.add(shovel);
    this.shovelProp = shovel;

    // Stacjonarny odkurzacz przemysłowy przy stercie
    const vac = new THREE.Group();
    vac.position.set(VACUUM_POS.x, 0, VACUUM_POS.z);
    const vacBody = new THREE.MeshStandardMaterial({ color: 0x2c7f8f, roughness: 0.42, metalness: 0.35, envMapIntensity: 0.8 });
    const vacDark = new THREE.MeshStandardMaterial({ color: 0x16353c, roughness: 0.55, metalness: 0.3 });
    const vacGlow = new THREE.MeshStandardMaterial({ color: 0xb8f7ff, emissive: 0x4de3ff, emissiveIntensity: 1.2, roughness: 0.35 });
    this.vacuumGlowMat = vacGlow;
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 1.35, 16), vacBody);
    tank.position.y = 0.86; vac.add(tank);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.14, 16), vacDark);
    band.position.y = 1.34; vac.add(band);
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.62, 16, 8, 0, TAU, 0, Math.PI * 0.45), vacDark);
    lid.position.y = 1.4; vac.add(lid);
    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.42, 0.72), vacDark);
    motor.position.y = 1.78; vac.add(motor);
    const fan = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const bladeM = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.035, 0.13), vacGlow);
      bladeM.rotation.y = (i / 3) * Math.PI * 2; bladeM.position.y = i === 0 ? 0 : 0.02; fan.add(bladeM);
    }
    fan.position.y = 2.02; vac.add(fan);
    this.vacuumFan = fan;
    for (const sx of [-0.48, 0.48]) {
      for (const sz of [-0.42, 0.42]) {
        const wheelGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.11, 12);
        wheelGeo.rotateZ(Math.PI / 2);
        const w = new THREE.Mesh(wheelGeo, vacDark);
        w.position.set(sx, 0.17, sz); vac.add(w);
      }
    }
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.5, 12, 1, true), vacBody);
    nozzle.position.set(1.35, 0.95, -0.9);
    nozzle.rotation.set(0.95, 0.25, -0.82);
    vac.add(nozzle);
    const nozzleGlow = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.045, 8, 20), vacGlow);
    nozzleGlow.position.set(1.95, 1.42, -1.35);
    nozzleGlow.rotation.set(0.95, 0.25, -0.82);
    vac.add(nozzleGlow);
    this.vacuumRing = nozzleGlow;
    // Krótki wąż do zbiornika
    const hosePts = [
      new THREE.Vector3(0.48, 1.42, 0.05),
      new THREE.Vector3(0.95, 1.35, -0.35),
      new THREE.Vector3(1.28, 1.12, -0.82),
    ];
    const hoseCurve = new THREE.CatmullRomCurve3(hosePts);
    const hose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 14, 0.085, 8, false), vacDark);
    vac.add(hose);
    vac.visible = false;
    scene.add(vac);
    this.vacuumGroup = vac;

    // Wózek sklepowy — jeździ za graczem, ładuje plecak i opróżnia się w kaucjomacie
    const cart = new THREE.Group();
    const cartMat = new THREE.MeshStandardMaterial({ color: 0x2f9a63, roughness: 0.5, metalness: 0.32, envMapIntensity: 0.7 });
    const cartDark = new THREE.MeshStandardMaterial({ color: 0x153d2e, roughness: 0.6, metalness: 0.25 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xd4dde0, roughness: 0.25, metalness: 0.85, envMapIntensity: 1.1 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.09, 1.18), cartDark);
    base.position.y = 0.58; cart.add(base);
    // kratka koszyka
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 4; i++) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.06, 1.16), cartMat);
        rail.position.set(side * 0.45, 0.72 + i * 0.16, 0); cart.add(rail);
      }
      for (let i = 0; i < 5; i++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.56, 0.045), cartMat);
        bar.position.set(side * 0.45, 0.94, -0.5 + i * 0.25); cart.add(bar);
      }
    }
    for (const sz of [-0.59, 0.59]) {
      for (let i = 0; i < 4; i++) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.055, 0.05), cartMat);
        rail.position.set(0, 0.7 + i * 0.16, sz); cart.add(rail);
      }
      for (const sx of [-0.42, 0.42]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.6, 0.055), cartDark);
        post.position.set(sx, 0.94, sz); cart.add(post);
      }
    }
    // rączka z przodu w lokalnym -Z (bliżej gracza)
    for (const sx of [-0.38, 0.38]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.06, 0.5), chrome);
      arm.position.set(sx, 1.2, -0.78); arm.rotation.x = -0.28; cart.add(arm);
    }
    const gripBar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.92, 10), chrome);
    gripBar.rotation.z = Math.PI / 2; gripBar.position.set(0, 1.29, -1.0); cart.add(gripBar);
    // kółka
    const cartWheels = [];
    const cwGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.09, 12);
    cwGeo.rotateZ(Math.PI / 2);
    for (const sx of [-0.44, 0.44]) {
      for (const sz of [-0.42, 0.42]) {
        const w = new THREE.Mesh(cwGeo, cartDark);
        w.position.set(sx, 0.14, sz); cart.add(w); cartWheels.push(w);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.11, 8), chrome);
        hub.rotation.z = Math.PI / 2; hub.position.set(sx, 0.14, sz); cart.add(hub);
      }
    }
    // widoczne puszki w koszyku
    const cartCans = [];
    const miniGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.25, 7);
    const cols = [0xe23c3c, 0x2d73d8, 0xf2b21c, 0x21a79a, 0x8d5bd4, 0xf07c28];
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(miniGeo, new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: 0.36, metalness: 0.5 }));
      m.position.set(-0.27 + (i % 4) * 0.18, 0.72 + Math.floor(i / 4) * 0.12, -0.36 + Math.floor((i % 4) / 2) * 0.38 + (i % 2) * 0.1);
      m.rotation.z = ((i % 3) - 1) * 0.16; m.visible = false; cart.add(m); cartCans.push(m);
    }
    cart.position.set(CART_POS.x, 0, CART_POS.z);
    cart.visible = false;
    scene.add(cart);
    this.cartGroup = cart;
    this.cartCans = cartCans;
    this.cartWheels = cartWheels;
    this.cartState = { owned: false, x: CART_POS.x, z: CART_POS.z, yaw: 0, moved: 0 };
  }

  resetTools() {
    const cs = this.cartState;
    cs.owned = false; cs.x = CART_POS.x; cs.z = CART_POS.z; cs.yaw = 0; cs.moved = 0;
    this.cartGroup.position.set(CART_POS.x, 0, CART_POS.z);
    this.cartGroup.visible = false;
    this.shovelProp.visible = false;
    this.vacuumGroup.visible = false;
  }

  updateTools(dt, t, frame, P, tx, tz) {
    const hasShovel = (frame.shovelLevel || 0) > 0;
    this.shovelProp.visible = hasShovel;
    if (hasShovel && frame.shoveling) {
      this.armR.rotation.x = -0.55 + Math.sin(t * 11) * 0.62;
      this.armR.rotation.z = -0.18;
    }

    const hasVac = (frame.vacuumLevel || 0) > 0;
    this.vacuumGroup.visible = hasVac;
    if (hasVac) {
      this.vacuumFan.rotation.y += dt * (frame.vacuumActive ? 17 : 2);
      const pulse = frame.vacuumActive ? 0.65 + Math.sin(t * 12) * 0.35 : 0.3;
      this.vacuumGlowMat.emissiveIntensity = 0.7 + pulse * 1.5;
      this.vacuumRing.scale.setScalar(1 + (frame.vacuumActive ? Math.sin(t * 14) * 0.08 : 0));
    }

    const hasCart = (frame.cartLevel || 0) > 0;
    const cs = this.cartState;
    const wasOwned = cs.owned;
    cs.owned = hasCart;
    this.cartGroup.visible = hasCart;
    if (hasCart) {
      const fx = Math.sin(P.yaw), fz = Math.cos(P.yaw);
      const rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
      let wantX = tx - fx * 1.22 + rx * 0.7;
      let wantZ = tz - fz * 1.22 + rz * 0.7;
      const yx = wantX - YARD.x, yz = wantZ - YARD.z, yd = Math.hypot(yx, yz);
      const maxR = YARD.radius - 0.9;
      if (yd > maxR) { wantX = YARD.x + (yx / yd) * maxR; wantZ = YARD.z + (yz / yd) * maxR; }
      const prevX = cs.x, prevZ = cs.z;
      if (!wasOwned) {
        cs.x = wantX; cs.z = wantZ;
      } else {
        cs.x = damp(cs.x, wantX, 5.5, dt);
        cs.z = damp(cs.z, wantZ, 5.5, dt);
        // Leash: even at max speed the cart keeps within loading range of the player.
        const lx = cs.x - wantX, lz = cs.z - wantZ, lag = Math.hypot(lx, lz);
        if (lag > 0.75) {
          cs.x = wantX + (lx / lag) * 0.75;
          cs.z = wantZ + (lz / lag) * 0.75;
        }
      }
      const moved = Math.hypot(cs.x - prevX, cs.z - prevZ);
      cs.moved += moved;
      cs.yaw = P.yaw + Math.PI;
      const y = terrainHeight(cs.x, cs.z, this.pileScale) + 0.015;
      this.cartGroup.position.set(cs.x, y, cs.z);
      this.cartGroup.rotation.y = cs.yaw;
      this.cartGroup.rotation.z = Math.sin(t * 7) * 0.012 * Math.min(1, moved * 20);
      for (const w of this.cartWheels) w.rotation.x += moved / 0.14;
      const frac = clamp(frame.cartFrac || 0, 0, 1);
      const show = frac <= 0.001 ? 0 : Math.max(1, Math.ceil(frac * this.cartCans.length));
      for (let i = 0; i < this.cartCans.length; i++) this.cartCans[i].visible = i < show;
    }
  }

  // ───────────────────────────────────────────────────────────
  //  Auto-collection rovers
  // ───────────────────────────────────────────────────────────
  // Gołębie na etacie — krążą nad stertą z koszykami (miejskie, pocztowe, grzebacze)
  buildHelpers() {
    this.helpers = [];
    const { scene } = this;
    const feathers = [
      { body: 0x8d99a6, head: 0x6f7c8a },
      { body: 0xf1efe8, head: 0xdfe6ea },
      { body: 0x9c7b5e, head: 0x7d6048 },
      { body: 0x7e8fa0, head: 0x5f7386 },
      { body: 0xe6dcc3, head: 0xd3c6a6 },
    ];
    const beakMat = new THREE.MeshStandardMaterial({ color: 0xffa62b, roughness: 0.55 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x101614, roughness: 0.4 });
    const basketMat = new THREE.MeshStandardMaterial({ color: 0xa9743c, roughness: 0.82 });
    const legMat = new THREE.MeshStandardMaterial({ color: 0xf07a54, roughness: 0.6 });
    const canMats = [0xe23c3c, 0x2d73d8, 0x21a79a, 0xf2b21c, 0x8d5bd4].map((color) =>
      new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.5 }));
    for (let k = 0; k < 5; k++) {
      const f = feathers[k];
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: f.body, roughness: 0.78 });
      const headMat = new THREE.MeshStandardMaterial({ color: f.head, roughness: 0.72 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), bodyMat);
      body.scale.set(0.9, 0.82, 1.45); g.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 9, 8), headMat);
      head.position.set(0, 0.2, 0.32); g.add(head);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.14, 8), headMat);
      neck.position.set(0, 0.11, 0.26); neck.rotation.x = 0.35; g.add(neck);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.16, 6), beakMat);
      beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.18, 0.48); g.add(beak);
      for (const sx of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), eyeMat);
        eye.position.set(sx * 0.07, 0.24, 0.41); g.add(eye);
      }
      const wingGeo = new THREE.BoxGeometry(0.46, 0.045, 0.34);
      const wingL = new THREE.Mesh(wingGeo, bodyMat);
      wingL.position.set(-0.26, 0.05, -0.02); wingL.rotation.z = 0.22; g.add(wingL);
      const wingR = new THREE.Mesh(wingGeo, bodyMat);
      wingR.position.set(0.26, 0.05, -0.02); wingR.rotation.z = -0.22; g.add(wingR);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.035, 0.26), bodyMat);
      tail.position.set(0, 0.04, -0.4); tail.rotation.x = -0.15; g.add(tail);
      // koszyk z puszką pod brzuchem
      const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.16, 8, 1, true), basketMat);
      basket.position.set(0, -0.24, 0.02); g.add(basket);
      const bCan = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.17, 7), canMats[k]);
      bCan.position.set(0.03, -0.19, 0.02); bCan.rotation.z = 0.35; g.add(bCan);
      for (const sx of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.15, 5), legMat);
        leg.position.set(sx * 0.07, -0.25, 0.06); leg.rotation.x = 1.0; g.add(leg);
      }
      g.visible = false;
      scene.add(g);
      this.helpers.push({ group: g, wingL, wingR, phase: k * 1.37 + 0.4, speed: 0.22 + k * 0.028, dir: k % 2 === 0 ? 1 : -1 });
    }
  }

  // ───────────────────────────────────────────────────────────
  //  Delivery drone
  // ───────────────────────────────────────────────────────────
  buildDrone() {
    const g = new THREE.Group();
    g.visible = false;
    const dark = new THREE.MeshStandardMaterial({ color: 0x1b3330, roughness: 0.45, metalness: 0.45, envMapIntensity: 0.8 });
    const orange = new THREE.MeshStandardMaterial({ color: 0xff8a2a, roughness: 0.4, metalness: 0.25, envMapIntensity: 0.7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.22, 0.58), dark); g.add(body);
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.1, 0.36), orange); top.position.y = 0.14; g.add(top);
    this.rotors = [];
    const rotorGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.025, 16);
    const rotorMat = new THREE.MeshStandardMaterial({ color: 0x9fd8d2, transparent: true, opacity: 0.38, roughness: 0.3, metalness: 0.2 });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.08), dark);
      arm.position.set(sx * 0.34, 0.02, sz * 0.34); arm.rotation.y = -sx * sz * Math.PI / 4; g.add(arm);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.12, 8), orange); hub.position.set(sx * 0.56, 0.08, sz * 0.56); g.add(hub);
      const rotor = new THREE.Mesh(rotorGeo, rotorMat); rotor.position.set(sx * 0.56, 0.15, sz * 0.56); g.add(rotor); this.rotors.push(rotor);
    }
    const lightMat = new THREE.MeshStandardMaterial({ color: 0xb8ffe0, emissive: 0x4dffb0, emissiveIntensity: 1.4 });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), lightMat); lamp.position.set(0, -0.02, 0.32); g.add(lamp);
    // cargo crate with a can
    this.droneCargo = new THREE.Group();
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.42), new THREE.MeshStandardMaterial({ color: 0xf2c23c, roughness: 0.65, metalness: 0.1 }));
    crate.position.y = -0.34; this.droneCargo.add(crate);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.1), dark); strap.position.y = -0.3; this.droneCargo.add(strap);
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.28, 8), new THREE.MeshStandardMaterial({ color: 0xe23c3c, roughness: 0.35, metalness: 0.5 }));
    can.position.set(0.13, -0.12, -0.1); can.rotation.z = -0.3; this.droneCargo.add(can);
    this.droneCargo.visible = false; g.add(this.droneCargo);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ map: this._blobTex, transparent: true, opacity: 0.35, depthWrite: false, toneMapped: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = -2.55; g.add(sh);
    this.scene.add(g);
    this.drone = g;
    this.droneState = { mode: 'idle', t: 0, start: new THREE.Vector3(), drop: new THREE.Vector3(MACHINE.x + 0.45, 4.4, MACHINE.z + 1.25) };
    this.dronePos = new THREE.Vector3(PLAYER_START.x + 1.5, 3, PLAYER_START.z);
  }

  launchDrone() {
    const ds = this.droneState;
    if (ds.mode !== 'idle') return false;
    ds.mode = 'out'; ds.t = 0; ds.start.copy(this.drone.position);
    this.droneCargo.visible = true;
    this.spawnCoins(4, new THREE.Vector3(PLAYER_START.x + 0.5, 2.5, PLAYER_START.z + 0.4));
    return true;
  }

  // ───────────────────────────────────────────────────────────
  //  Coin burst pool
  // ───────────────────────────────────────────────────────────
  buildCoins() {
    this.coins = [];
    const geo = new THREE.CylinderGeometry(0.105, 0.105, 0.035, 12);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffcf3a, metalness: 0.85, roughness: 0.22, emissive: 0x6b4300, emissiveIntensity: 0.35, envMapIntensity: 1.2 });
    for (let i = 0; i < 22; i++) {
      const m = new THREE.Mesh(geo, mat); m.visible = false; this.scene.add(m);
      this.coins.push({ mesh: m, vel: new THREE.Vector3(), life: 0, dur: 1, spin: new THREE.Vector3(), groundY: 0.1 });
    }
    this._coinCursor = 0;
  }

  spawnCoins(n, origin = null) {
    const base = origin || this._v3.set(MACHINE.x + 0.95, 1.02, MACHINE.z + 1.0);
    for (let k = 0; k < n; k++) {
      const c = this.coins[this._coinCursor++ % this.coins.length];
      c.mesh.position.set(base.x + (Math.random() - 0.5) * 0.25, base.y + Math.random() * 0.15, base.z + (Math.random() - 0.5) * 0.2);
      c.vel.set((Math.random() - 0.35) * 2.4, 2.6 + Math.random() * 2.3, 1.2 + Math.random() * 1.9);
      c.life = 0.95 + Math.random() * 0.35; c.dur = c.life;
      c.spin.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 16);
      c.mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      c.mesh.scale.setScalar(1); c.mesh.visible = true;
    }
  }

  updateCoins(dt) {
    for (const c of this.coins) {
      if (!c.mesh.visible) continue;
      c.life -= dt;
      if (c.life <= 0) { c.mesh.visible = false; continue; }
      c.vel.y -= 11 * dt;
      c.mesh.position.addScaledVector(c.vel, dt);
      if (c.mesh.position.y < 0.16) { c.mesh.position.y = 0.16; c.vel.y = Math.abs(c.vel.y) * 0.38; c.vel.x *= 0.7; c.vel.z *= 0.7; }
      c.mesh.rotation.x += c.spin.x * dt; c.mesh.rotation.y += c.spin.y * dt; c.mesh.rotation.z += c.spin.z * dt;
      const f = Math.min(1, c.life / (c.dur * 0.3));
      c.mesh.scale.setScalar(0.4 + 0.6 * f);
    }
  }

  // ───────────────────────────────────────────────────────────
  //  Floating goal marker
  // ───────────────────────────────────────────────────────────
  buildGoalMarker() {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0xffdf4d, toneMapped: false });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.62, 4), mat);
    cone.rotation.x = Math.PI; cone.rotation.y = Math.PI / 4; g.add(cone);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.06, 8, 28), mat);
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.48; g.add(ring);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), mat); dot.position.y = 0.48; g.add(dot);
    g.visible = false;
    this.scene.add(g);
    this.goalMarker = g;
    this._goalPos = new THREE.Vector3();
    this._goalVisible = false;
  }

  // ───────────────────────────────────────────────────────────
  //  Supply crate (skrzynka z dostawą)
  // ───────────────────────────────────────────────────────────
  buildCrate() {
    const g = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0xf0b43a, roughness: 0.62, metalness: 0.12 });
    const woodDark = new THREE.MeshStandardMaterial({ color: 0xa86a1f, roughness: 0.7 });
    const glow = new THREE.MeshStandardMaterial({ color: 0xfff0a0, emissive: 0xffc220, emissiveIntensity: 1.15, roughness: 0.35 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.82, 1.15), wood);
    body.position.y = 0.44; g.add(body);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.16, 1.28), woodDark);
    lid.position.y = 0.93; g.add(lid);
    for (const sx of [-0.38, 0.38]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.96, 1.21), woodDark);
      strap.position.set(sx, 0.47, 0); g.add(strap);
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.24), glow);
      band.position.set(sx, 0.5, 0); g.add(band);
    }
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.08), glow);
    latch.position.set(0, 0.86, 0.64); g.add(latch);
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 1.0, 9, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffe36b, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }),
    );
    beam.position.y = 5.4; g.add(beam);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.85, 1.1, 28),
      new THREE.MeshBasicMaterial({ color: 0xffe36b, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }),
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; g.add(ring);
    g.visible = false;
    this.scene.add(g);
    this.crate = g;
    this.crateBeam = beam;
    this.crateRing = ring;
    this.crateState = { active: false, x: 0, z: 0, baseY: 0, t: 0 };
  }

  spawnCrate(x, z) {
    const y = terrainHeight(x, z, this.pileScale);
    const cs = this.crateState;
    cs.active = true; cs.x = x; cs.z = z; cs.baseY = y + 0.05; cs.t = 0;
    this.crate.position.set(x, cs.baseY, z);
    this.crate.rotation.y = Math.random() * TAU;
    this.crate.scale.setScalar(0.01);
    this.crate.visible = true;
  }

  removeCrate() {
    this.crateState.active = false;
    this.crate.visible = false;
  }

  // ───────────────────────────────────────────────────────────
  //  Update everything that isn't gameplay economics
  // ───────────────────────────────────────────────────────────
  update(dt, t, frame) {
    this.time = t;
    const P = this.player;

    // Player visuals
    const tx = frame.x, tz = frame.z;
    const speed = Math.hypot(frame.vx, frame.vz);
    P.x = tx; P.z = tz; P.vx = frame.vx; P.vz = frame.vz;
    P.smoothY = damp(P.smoothY, frame.y, 16, dt);
    P.moveBlend = damp(P.moveBlend, speed > 0.35 ? 1 : 0, 10, dt);
    P.depositBlend = damp(P.depositBlend, frame.depositActive && speed < 0.5 ? 1 : 0, 8, dt);
    const moving = speed > 0.35;
    if (moving) {
      P.yaw = lerpAngle(P.yaw, Math.atan2(frame.vx, frame.vz), 1 - Math.exp(-13 * dt));
    } else if (P.depositBlend > 0.1) {
      P.yaw = lerpAngle(P.yaw, Math.atan2(MACHINE.x - tx, MACHINE.z - tz), 1 - Math.exp(-9 * dt));
    }
    P.walkPhase += dt * (4.6 + speed * 1.35) * (0.25 + 0.75 * P.moveBlend);

    this.charRoot.position.set(tx, P.smoothY, tz);
    this.charRoot.rotation.y = P.yaw;
    const mb = P.moveBlend, db = P.depositBlend, ph = P.walkPhase;
    const swing = Math.sin(ph) * 0.72 * mb;
    this.legL.rotation.x = swing; this.legR.rotation.x = -swing;
    const armSwing = -Math.sin(ph) * 0.58 * mb;
    const depositArm = -1.18 + Math.sin(t * 9) * 0.14;
    this.armL.rotation.x = armSwing * (1 - db) + depositArm * db;
    this.armR.rotation.x = -armSwing * (1 - db) + depositArm * db;
    this.armL.rotation.z = 0.07 + Math.sin(t * 1.7) * 0.015;
    this.armR.rotation.z = -0.07 - Math.sin(t * 1.7) * 0.015;
    this.charRig.position.y = Math.abs(Math.sin(ph)) * 0.055 * mb + Math.sin(t * 1.9) * 0.012 * (1 - mb);
    this.charRig.rotation.z = Math.sin(ph) * 0.028 * mb;
    this.torso.rotation.x = 0.06 * mb + 0.08 * db + Math.sin(t * 2.1) * 0.012;
    this.head.rotation.y = Math.sin(t * 0.7) * 0.09 * (1 - mb) * (1 - db);
    this.head.rotation.x = Math.sin(t * 1.5) * 0.02;

    // Cans peeking out of the backpack
    const frac = clamp(frame.backpackFrac || 0, 0, 1);
    const visibleCans = frac <= 0.001 ? 0 : Math.max(1, Math.ceil(frac * 5));
    for (let i = 0; i < this.packCans.length; i++) {
      const c = this.packCans[i];
      c.visible = i < visibleCans;
      if (c.visible) c.position.y = 0.57 + Math.sin(t * 5 + i * 1.3) * 0.012 * mb;
    }

    this.updateTools(dt, t, frame, P, tx, tz);

    // Shadow + magnet ring
    this.playerShadow.position.set(tx, frame.y + 0.05, tz);
    const ringR = frame.magnetRadius || 2.4;
    this.magnetRing.position.set(tx, frame.y + 0.07, tz);
    this.magnetRing.scale.setScalar(ringR);
    this.magnetRingMat.opacity = 0.15 + 0.06 * Math.sin(t * 3.2) + (frame.pulling ? 0.14 : 0);

    // Pile, machine, effects
    this.updatePile(dt, { x: tx, y: frame.y, z: tz });
    this.updateMachine(dt, t, frame.depositActive || frame.droneBusy);

    // Gołębie na etacie krążą nad stertą
    const helperCount = frame.autoLevel > 0 ? Math.min(5, 1 + Math.floor((frame.autoLevel - 1) / 4)) : 0;
    const orbitR = PILE.radius * this.pileScale + 3.0;
    for (let k = 0; k < this.helpers.length; k++) {
      const h = this.helpers[k];
      h.group.visible = k < helperCount;
      if (!h.group.visible) continue;
      const a = t * h.speed * h.dir + h.phase;
      const rr = orbitR + (k % 2) * 1.05 + Math.sin(t * 0.7 + k * 1.1) * 0.35;
      const x = PILE.x + Math.cos(a) * rr, z = PILE.z + Math.sin(a) * rr;
      const y = 2.45 + (k % 3) * 0.5 + Math.sin(t * 2.1 + k * 1.3) * 0.3;
      h.group.position.set(x, y, z);
      const dx = -Math.sin(a) * h.dir, dz = Math.cos(a) * h.dir;
      h.group.rotation.y = Math.atan2(dx, dz);
      h.group.rotation.z = -0.22 * h.dir;
      const flap = Math.sin(t * 10 + k * 1.7) * 0.55;
      h.wingL.rotation.z = 0.22 + flap;
      h.wingR.rotation.z = -0.22 - flap;
    }

    // Drone
    const ds = this.droneState;
    const hasDrone = !!frame.gear.drone;
    this.drone.visible = hasDrone;
    if (hasDrone) {
      const hoverX = tx + 1.55, hoverY = P.smoothY + 2.85 + Math.sin(t * 2.4) * 0.12, hoverZ = tz - 0.35;
      if (ds.mode === 'idle') {
        const k = 1 - Math.exp(-3.5 * dt);
        this.drone.position.x += (hoverX - this.drone.position.x) * k;
        this.drone.position.y += (hoverY - this.drone.position.y) * k;
        this.drone.position.z += (hoverZ - this.drone.position.z) * k;
        this.droneCargo.visible = false;
      } else if (ds.mode === 'out') {
        ds.t += dt / 0.9;
        const k = easeOutCubic(clamp(ds.t, 0, 1));
        this.drone.position.lerpVectors(ds.start, ds.drop, k);
        this.drone.position.y += Math.sin(Math.PI * clamp(ds.t, 0, 1)) * 1.2;
        if (ds.t >= 1) { ds.mode = 'back'; ds.t = 0; ds.start.copy(this.drone.position); this.droneCargo.visible = false; this.spawnCoins(3, ds.drop); }
      } else if (ds.mode === 'back') {
        ds.t += dt / 1.05;
        const k = easeOutCubic(clamp(ds.t, 0, 1));
        this._v1.set(hoverX, hoverY, hoverZ);
        this.drone.position.lerpVectors(ds.start, this._v1, k);
        if (ds.t >= 1) ds.mode = 'idle';
      }
      // face travel direction; spin rotors
      const dirX = Math.sin(t * 0.4) * 0.1;
      this.drone.rotation.y = damp(this.drone.rotation.y, dirX, 2, dt);
      this.drone.rotation.z = Math.sin(t * 2.2) * 0.03;
      for (const r of this.rotors) r.rotation.y += dt * 34;
    } else {
      ds.mode = 'idle'; this.droneCargo.visible = false;
    }

    this.updateCoins(dt);

    // Supply crate
    const cs = this.crateState;
    if (cs.active) {
      cs.t += dt;
      const grow = Math.min(1, 0.25 + cs.t * 2.4);
      const pop = grow < 1 ? 1 - Math.pow(1 - grow, 3) : 1;
      this.crate.scale.setScalar(pop * (1 + Math.sin(t * 2.4) * 0.015));
      this.crate.position.y = cs.baseY + Math.sin(t * 2.2) * 0.07;
      this.crate.rotation.y += dt * 0.55;
      this.crateBeam.material.opacity = 0.1 + 0.06 * Math.sin(t * 3.1);
      this.crateRing.material.opacity = 0.3 + 0.2 * Math.sin(t * 3.1);
      this.crateRing.rotation.z += dt * 0.8;
    }

    // Goal marker
    const goal = frame.goal;
    if (goal && goal.visible) {
      if (!this._goalVisible) { this._goalPos.set(goal.x, goal.y, goal.z); this._goalVisible = true; }
      this._goalPos.x = damp(this._goalPos.x, goal.x, 7, dt);
      this._goalPos.y = damp(this._goalPos.y, goal.y, 7, dt);
      this._goalPos.z = damp(this._goalPos.z, goal.z, 7, dt);
      this.goalMarker.visible = true;
      this.goalMarker.position.set(this._goalPos.x, this._goalPos.y + 0.25 + Math.sin(t * 3.2) * 0.16, this._goalPos.z);
      this.goalMarker.rotation.y = t * 1.6;
      const pulse = 1 + Math.sin(t * 4.6) * 0.08;
      this.goalMarker.scale.setScalar(pulse);
    } else {
      this._goalVisible = false;
      this.goalMarker.visible = false;
    }

    // Camera
    this.updateCamera(dt, frame);
  }

  updateCamera(dt, frame) {
    const c = this.cam;
    const portrait = this.height > this.width * 1.15;
    const baseDist = portrait ? 24.5 : 18.6;
    const wantDist = baseDist * c.factor;
    c.currentDist = damp(c.currentDist, wantDist, 5, dt);
    const wantFov = portrait ? 51 : 46;
    c.currentFov = damp(c.currentFov, wantFov, 5, dt);
    if (Math.abs(this.camera.fov - c.currentFov) > 0.02) { this.camera.fov = c.currentFov; this.camera.updateProjectionMatrix(); }

    const yaw = c.yaw, pitch = c.pitch;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);     // camera forward on ground
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);      // camera right
    const dist = c.currentDist;
    const horiz = Math.cos(pitch) * dist;
    const vert = Math.sin(pitch) * dist;
    const pivotY = frame.y * 0.72 + (portrait ? 1.75 : 1.55);
    const lookAhead = portrait ? 1.4 : 3.0;
    const lookUp = portrait ? -0.25 : 0.1;

    const desiredPos = this._v1.set(
      frame.x - fx * horiz,
      pivotY + vert + 0.4,
      frame.z - fz * horiz,
    );
    const desiredLook = this._v2.set(
      frame.x + fx * lookAhead + rx * (frame.lookShift || 0),
      pivotY + lookUp,
      frame.z + fz * lookAhead + rz * (frame.lookShift || 0),
    );
    if (!c.snapped) { c.pos.copy(desiredPos); c.look.copy(desiredLook); c.snapped = true; }
    const k = 1 - Math.exp(-9 * dt), kl = 1 - Math.exp(-11 * dt);
    c.pos.lerp(desiredPos, k); c.look.lerp(desiredLook, kl);
    this.camera.position.copy(c.pos);
    this.camera.lookAt(c.look);
  }

  // ───────────────────────────────────────────────────────────
  //  Viewport, quality, rendering
  // ───────────────────────────────────────────────────────────
  resize() {
    this.width = Math.max(320, window.innerWidth);
    this.height = Math.max(320, window.innerHeight);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height, false);
  }

  setQuality(q) {
    this.quality = q;
    this.adaptive = 1;
    this.perf.slow = 0; this.perf.fast = 0;
    this.applyPixelRatio();
  }

  applyPixelRatio() {
    const dpr = window.devicePixelRatio || 1;
    let cap;
    if (this.quality === 'low') cap = 0.85;
    else if (this.quality === 'high') cap = this.isCoarse ? 2.0 : 2.0;
    else cap = this.isCoarse ? 1.35 : 1.75;
    let pr = Math.min(dpr, cap);
    if (this.quality === 'low') pr = Math.min(pr, 0.85) * this.adaptive;
    else if (this.quality === 'auto') pr = pr * this.adaptive;
    this.pixelRatio = Math.max(0.6, pr);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(this.width, this.height, false);
  }

  // Feed real frame time so Auto quality can adapt resolution on slow phones.
  trackPerformance(rawDt) {
    if (!(rawDt > 0) || rawDt > 0.5) return;
    const p = this.perf;
    p.acc += rawDt; p.frames++;
    if (p.acc < 1.8) return;
    const fps = p.frames / p.acc;
    p.fps = fps; p.acc = 0; p.frames = 0;
    if (this.quality !== 'auto') return;
    if (fps < 32) {
      p.slow++; p.fast = 0;
      if (p.slow >= 2 && this.adaptive > 0.66) { this.adaptive = Math.max(0.66, this.adaptive - 0.12); p.slow = 0; this.applyPixelRatio(); }
    } else if (fps > 56) {
      p.fast++; p.slow = 0;
      if (p.fast >= 4 && this.adaptive < 1) { this.adaptive = Math.min(1, this.adaptive + 0.06); p.fast = 0; this.applyPixelRatio(); }
    } else { p.slow = 0; p.fast = 0; }
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  projectToScreen(x, y, z) {
    const v = this._v3.set(x, y, z).project(this.camera);
    return {
      x: (v.x * 0.5 + 0.5) * this.width,
      y: (-v.y * 0.5 + 0.5) * this.height,
      visible: v.z < 1 && v.z > -1,
    };
  }

  playerPopupPoint() {
    const p = this.projectToScreen(this.player.x, this.player.smoothY + 2.35, this.player.z);
    return p;
  }

  resetCamera() {
    const c = this.cam;
    c.yaw = 0; c.pitch = 0.62; c.factor = 1; c.snapped = false;
  }
}
