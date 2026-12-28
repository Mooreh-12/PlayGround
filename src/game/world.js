// ---------------------------------------------------------------------------
// Kroniki Aetherii — budowa i animacja otwartego świata
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import {
  TIME_PRESETS, WEATHER_PRESETS, DEFAULT_WORLD_SETTINGS, clamp, lerp,
  ENEMY_SPAWNS, HERB_SPOTS, NPCS, FISHING_SPOTS,
} from '../data.js';
import {
  heightAt, groundHeight, terrainColorAt, WATER_Y, LAKE, WORLD_BOUNDS, lakeDistance, hash2, DOCK_Y,
  ROAD_LINES, LANDMARKS, isWalkable,
} from './terrain.js';
import { glowTexture, cloudTexture, runeCircleTexture, smokeTexture } from './textures.js';
import { buildVillage } from './structures/village.js';
import { G, mat, part, group as makeGroup, glowSprite } from './models/shared.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function distSeg(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const l2 = dx * dx + dz * dz || 1;
  let t = ((px - ax) * dx + (pz - az) * dz) / l2;
  t = clamp(t, 0, 1);
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}

// ---------------------------------------------------------------------------
// Główne wejście
// ---------------------------------------------------------------------------
export function createWorld(scene, renderer) {
  const colliders = [];
  const animated = { banners: [], flames: [], lights: [], chimneys: [], smoke: [], motes: [] };
  const rng = mulberry32(7441);

  scene.fog = new THREE.FogExp2(0xc6defa, 0.0045);

  // ---- światła ----
  const hemi = new THREE.HemisphereLight(0xd7e9ff, 0x708355, 1.1);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xffffff, 0.35);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff3d8, 3.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -46; sun.shadow.camera.right = 46;
  sun.shadow.camera.top = 46; sun.shadow.camera.bottom = -46;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 190;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  scene.add(sun.target);

  const sunDirVec = new THREE.Vector3(0.3, 0.7, -0.5).normalize();

  // ---- niebo (kopuła z gradientem) ----
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uTop: { value: new THREE.Color('#2c63b8') },
      uMid: { value: new THREE.Color('#7ab4ef') },
      uHorizon: { value: new THREE.Color('#bfe0ff') },
      uSunDir: { value: sunDirVec.clone() },
      uSunColor: { value: new THREE.Color('#fff3d8') },
      uNight: { value: 0 },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vDir;
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uNight;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.03, 0.24, h));
        col = mix(col, uTop, smoothstep(0.2, 0.78, h));
        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sd, 18.0) * 0.28 * (1.0 - uNight * 0.55);
        col += uSunColor * pow(sd, 220.0) * 1.8 * (1.0 - uNight * 0.6);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(430, 32, 16), skyMat);
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

  // gwiazdy
  const starGeo = new THREE.BufferGeometry();
  const starPos = [];
  for (let i = 0; i < 800; i++) {
    const a = rng() * Math.PI * 2, y = 0.08 + rng() * 0.92;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    starPos.push(Math.cos(a) * r * 400, y * 400, Math.sin(a) * r * 400);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xdfe9ff, size: 1.7, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const stars = new THREE.Points(starGeo, starMat);
  stars.renderOrder = -9;
  scene.add(stars);

  // słońce / księżyc
  const sunSpriteMat = new THREE.SpriteMaterial({ map: glowTexture('#ffffff'), color: 0xffe2a8, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const sunSprite = new THREE.Sprite(sunSpriteMat);
  sunSprite.scale.set(64, 64, 1);
  sunSprite.renderOrder = -8;
  scene.add(sunSprite);
  const sunCoreMat = new THREE.SpriteMaterial({ map: glowTexture('#ffffff'), color: 0xffffff, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const sunCore = new THREE.Sprite(sunCoreMat);
  sunCore.scale.set(24, 24, 1);
  sunCore.renderOrder = -7;
  scene.add(sunCore);

  // chmury
  const cloudTex = cloudTexture();
  const clouds = [];
  for (let i = 0; i < 16; i++) {
    const m = new THREE.SpriteMaterial({ map: cloudTex, color: 0xffffff, transparent: true, opacity: 0.45 + rng() * 0.3, depthWrite: false, fog: false });
    const s = new THREE.Sprite(m);
    const sc = 46 + rng() * 54;
    s.scale.set(sc, sc * (0.38 + rng() * 0.16), 1);
    s.position.set((rng() - 0.5) * 420, 64 + rng() * 46, (rng() - 0.5) * 420);
    s.renderOrder = -6;
    scene.add(s);
    clouds.push({ sprite: s, mat: m, speed: 0.5 + rng() * 1.1, baseOpacity: m.opacity });
  }

  // ---- teren ----
  const TERRAIN_W = 250, TERRAIN_D = 270, TERRAIN_CZ = -22, SEG_X = 190, SEG_Z = 200;
  const terrainGeo = new THREE.PlaneGeometry(TERRAIN_W, TERRAIN_D, SEG_X, SEG_Z);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  const tCol = new Float32Array(tPos.count * 3);
  const tmpColor = new THREE.Color();
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i), z = tPos.getZ(i) + TERRAIN_CZ;
    const h = heightAt(x, z);
    tPos.setY(i, h);
    const c = terrainColorAt(x, z, h);
    // delikatne mikro-urozmaicenie barwy
    const jitter = 0.94 + hash2(x * 1.7, z * 1.7) * 0.12;
    tmpColor.setRGB(c[0] / 255 * jitter, c[1] / 255 * jitter, c[2] / 255 * jitter, THREE.SRGBColorSpace);
    tCol[i * 3] = tmpColor.r; tCol[i * 3 + 1] = tmpColor.g; tCol[i * 3 + 2] = tmpColor.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3));
  terrainGeo.computeVertexNormals();
  const terrainMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.97, metalness: 0.0 });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.position.z = TERRAIN_CZ;
  terrain.receiveShadow = true;
  scene.add(terrain);

  // ---- woda w Jeziorze Mgieł ----
  const waterMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false,
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color('#17405a') },
      uShallow: { value: new THREE.Color('#3c8ba0') },
      uHighlight: { value: new THREE.Color('#c8ecff') },
      uNight: { value: 0 },
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv; varying float vWave;
      void main() {
        vUv = uv;
        vec3 p = position;
        float w = sin(p.x * 0.32 + uTime * 0.9) * 0.07 + cos(p.y * 0.4 + uTime * 1.15) * 0.055 + sin((p.x + p.y) * 0.2 + uTime * 0.6) * 0.05;
        p.z += w;
        vWave = w;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uHighlight; uniform float uNight;
      varying vec2 vUv; varying float vWave;
      void main() {
        float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x) * smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
        float band = 0.5 + 0.5 * sin(vUv.x * 38.0 + uTime * 1.3) * cos(vUv.y * 42.0 - uTime * 0.9);
        float ripple = smoothstep(0.7, 0.98, band + vWave * 2.2);
        vec3 col = mix(uDeep, uShallow, 0.35 + 0.4 * vUv.y + vWave * 1.8);
        col += uHighlight * ripple * (0.28 + 0.2 * (1.0 - uNight));
        float alpha = mix(0.9, 0.97, edge);
        gl_FragColor = vec4(col, alpha);
      }`,
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(54, 48, 44, 40), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(LAKE.x, WATER_Y, LAKE.z);
  water.renderOrder = 1;
  scene.add(water);

  // ---- drewniany pomost nad Jeziorem Mgieł ----
  {
    const dummy = new THREE.Object3D();
    const woodPlank = mat(0xffffff, { rough: 0.88 });
    const woodDark = mat(0x4d3520, { rough: 0.92 });
    const planks = [];
    // główne przejście od brzegu do platformy
    for (let x = 16.75; x <= 26.35; x += 0.56) planks.push({ x, z: 20.0, sx: 0.48, sz: 2.62 });
    // platforma na końcu pomostu
    for (let z = 17.45; z <= 22.65; z += 0.56) planks.push({ x: 28.3, z, sx: 3.4, sz: 0.48 });
    const deckGeo = new THREE.BoxGeometry(1, 1, 1);
    const deck = new THREE.InstancedMesh(deckGeo, woodPlank, planks.length);
    const palette = [0x8f6539, 0x7d5630, 0x9a6e42, 0x855c34, 0x74502c];
    planks.forEach((p, i) => {
      dummy.position.set(p.x, DOCK_Y - 0.07, p.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(p.sx, 0.14, p.sz);
      dummy.updateMatrix();
      deck.setMatrixAt(i, dummy.matrix);
      deck.setColorAt(i, new THREE.Color(palette[i % palette.length]));
    });
    deck.instanceMatrix.needsUpdate = true;
    if (deck.instanceColor) deck.instanceColor.needsUpdate = true;
    deck.castShadow = true;
    deck.receiveShadow = true;
    scene.add(deck);

    // pale podtrzymujące i barierki
    const beams = [];
    for (let x = 17.2; x <= 29.6; x += 2.6) {
      beams.push({ x, y: 0.34, z: 18.78, sx: 0.22, sy: 1.75, sz: 0.22 });
      beams.push({ x, y: 0.34, z: 21.22, sx: 0.22, sy: 1.75, sz: 0.22 });
    }
    for (const [x, z] of [[26.68, 17.3], [29.92, 17.3], [26.68, 22.7], [29.92, 22.7]]) {
      beams.push({ x, y: 0.3, z, sx: 0.26, sy: 1.85, sz: 0.26 });
    }
    // poręcze wzdłuż przejścia (zostawiamy wejście na platformę)
    beams.push({ x: 21.5, y: 1.16, z: 18.8, sx: 10.2, sy: 0.12, sz: 0.14 });
    beams.push({ x: 21.5, y: 1.16, z: 21.2, sx: 10.2, sy: 0.12, sz: 0.14 });
    // poręcze platformy
    beams.push({ x: 28.3, y: 1.16, z: 17.25, sx: 3.35, sy: 0.12, sz: 0.14 });
    beams.push({ x: 28.3, y: 1.16, z: 22.75, sx: 3.35, sy: 0.12, sz: 0.14 });
    beams.push({ x: 29.97, y: 1.16, z: 20.0, sx: 0.14, sy: 0.12, sz: 5.5 });
    beams.push({ x: 26.62, y: 1.16, z: 17.98, sx: 0.14, sy: 0.12, sz: 1.5 });
    beams.push({ x: 26.62, y: 1.16, z: 22.02, sx: 0.14, sy: 0.12, sz: 1.5 });
    const beamGeo = new THREE.BoxGeometry(1, 1, 1);
    const beamMesh = new THREE.InstancedMesh(beamGeo, woodDark, beams.length);
    beams.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(b.sx, b.sy, b.sz);
      dummy.updateMatrix();
      beamMesh.setMatrixAt(i, dummy.matrix);
    });
    beamMesh.instanceMatrix.needsUpdate = true;
    beamMesh.castShadow = true;
    beamMesh.receiveShadow = true;
    scene.add(beamMesh);

    // latarnia na końcu pomostu
    const lampGroup = makeGroup(scene, [29.55, 0.5, 17.45]);
    part(lampGroup, G.cyl6, woodDark, [0, 1.45, 0], [0.09, 2.9, 0.09]);
    part(lampGroup, G.box, woodDark, [0, 2.86, 0], [0.52, 0.08, 0.52]);
    part(lampGroup, G.box, mat(0xffd27a, { emissive: 0xffb347, emissiveIntensity: 2.0, rough: 0.4 }), [0, 2.54, 0], [0.3, 0.42, 0.3], [0, 0, 0], false);
    part(lampGroup, G.cone, woodDark, [0, 3.02, 0], [0.46, 0.3, 0.46]);
    glowSprite(lampGroup, '#ffd27a', [0, 2.58, 0], 2.6, 0.45);
  }

  // lilie i trzciny na jeziorze
  {
    const padMat = mat(0x3f7a45, { rough: 0.8 });
    const padMat2 = mat(0x4f8f4c, { rough: 0.8 });
    const flowerMat = mat(0xffd6ea, { rough: 0.6, emissive: 0x7a3a55, emissiveIntensity: 0.2 });
    let padGroup = new THREE.Group();
    for (let i = 0; i < 26; i++) {
      const a = rng() * Math.PI * 2, r = 12 + rng() * 7.5;
      const x = LAKE.x + Math.cos(a) * r * 1.04, z = LAKE.z + Math.sin(a) * r;
      if (Math.abs(z - 20) < 1.6 && x < 30.6) continue;
      const pad = part(padGroup, G.cyl12, rng() > 0.5 ? padMat : padMat2, [x, WATER_Y + 0.1, z], [0.38 + rng() * 0.35, 0.025, 0.38 + rng() * 0.35], [0, rng() * 3, 0], false);
      pad.receiveShadow = false;
      if (rng() > 0.62) part(padGroup, G.sphereLow, flowerMat, [x + 0.05, WATER_Y + 0.2, z], [0.11, 0.09, 0.11], [0, 0, 0], false);
    }
    scene.add(padGroup);
    // trzciny przy brzegu
    const reedGroup = new THREE.Group();
    const reedMat = mat(0x5c7f3b, { rough: 0.9 });
    const reedTop = mat(0x6b4a2a, { rough: 0.9 });
    for (let i = 0; i < 54; i++) {
      const a = rng() * Math.PI * 2, r = 19.6 + rng() * 1.9;
      const x = LAKE.x + Math.cos(a) * r * 1.06, z = LAKE.z + Math.sin(a) * r;
      if (Math.abs(z - 20) < 1.8 && x < 31.2) continue;
      const h = heightAt(x, z);
      if (h < WATER_Y - 0.25 || h > 0.75) continue;
      const cnt = 3 + Math.floor(rng() * 3);
      for (let k = 0; k < cnt; k++) {
        const ox = (rng() - 0.5) * 0.5, oz = (rng() - 0.5) * 0.5, hh = 1.0 + rng() * 0.9;
        part(reedGroup, G.cyl6, reedMat, [x + ox, h + hh / 2, z + oz], [0.035, hh, 0.035], [(rng() - 0.5) * 0.22, 0, (rng() - 0.5) * 0.22], false);
        if (rng() > 0.5) part(reedGroup, G.cyl6, reedTop, [x + ox, h + hh + 0.12, z + oz], [0.055, 0.34, 0.055], [0, 0, 0], false);
      }
    }
    scene.add(reedGroup);
  }

  // ---- drogi (wstęgi terenu) ----
  const roadCurves = ROAD_LINES.map((pts) => new THREE.CatmullRomCurve3(
    pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.5,
  ));
  const sampledRoads = roadCurves.map((c) => c.getPoints(90));
  const roadSegments = [];
  for (const pts of sampledRoads) for (let i = 0; i < pts.length - 1; i++) roadSegments.push([pts[i].x, pts[i].z, pts[i + 1].x, pts[i + 1].z]);
  function distToRoad(x, z) {
    let best = Infinity;
    for (const s of roadSegments) { const d = distSeg(x, z, s[0], s[1], s[2], s[3]); if (d < best) best = d; }
    return best;
  }
  function buildRibbon(samples, width, color, yOff) {
    const pos = [], idx = [];
    const n = samples.length;
    for (let i = 0; i < n; i++) {
      const p = samples[i];
      const prev = samples[Math.max(0, i - 1)], next = samples[Math.min(n - 1, i + 1)];
      let tx = next.x - prev.x, tz = next.z - prev.z;
      const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
      const nx = -tz, nz = tx;
      for (const side of [-1, 1]) {
        const x = p.x + nx * width * 0.5 * side, z = p.z + nz * width * 0.5 * side;
        pos.push(x, heightAt(x, z) + yOff, z);
      }
      if (i < n - 1) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 1, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    m.receiveShadow = true;
    return m;
  }
  const roadGroup = new THREE.Group();
  for (const samples of sampledRoads) {
    roadGroup.add(buildRibbon(samples, 3.7, 0x6c5e49, 0.055));
    roadGroup.add(buildRibbon(samples, 2.5, 0xa08a62, 0.085));
  }
  scene.add(roadGroup);

  // ---- wioska ----
  const village = buildVillage(scene, colliders, animated);
  village.traverse((o) => { if (o.userData.chimney) animated.chimneys.push(o.userData.chimney); });

  // dym z kominów
  const smokeTex = smokeTexture();
  for (const ch of animated.chimneys.slice(0, 4)) {
    for (let i = 0; i < 5; i++) {
      const sm = new THREE.SpriteMaterial({ map: smokeTex, color: 0xd8d3cb, transparent: true, opacity: 0.0, depthWrite: false });
      const sp = new THREE.Sprite(sm);
      sp.scale.set(1.2, 1.2, 1);
      scene.add(sp);
      animated.smoke.push({ sprite: sp, mat: sm, origin: ch.clone(), phase: i / 5 });
    }
  }

  // ---- przeszkody świata / drzewa ----
  const spawnList = ENEMY_SPAWNS.map(([type, x, z, r]) => ({ x, z, r: r || 0 }));
  function nearPoints(x, z, pts, dist) {
    for (const p of pts) { if (Math.hypot(x - p.x, z - p.z) < dist) return true; }
    return false;
  }
  const npcPts = NPCS.map((n) => ({ x: n.x, z: n.z }));
  const herbPts = HERB_SPOTS.map(([x, z]) => ({ x, z }));
  const fishPts = FISHING_SPOTS.map((f) => ({ x: f.x, z: f.z }));
  function treeAllowed(x, z) {
    const r = Math.hypot(x - WORLD_BOUNDS.x, z - WORLD_BOUNDS.z);
    if (r > 86) return false;
    const h = heightAt(x, z);
    if (h < -0.25 || h > 7.5) return false;
    if (Math.hypot(x, z - 20) < 24.5) return false;
    if (lakeDistance(x, z) < 22.8) return false;
    if (Math.hypot(x - 36, z + 39) < 12.8) return false;
    if (Math.hypot((x + 8) / 1.03, z + 69) < 18.5) return false;
    if (distToRoad(x, z) < 3.3) return false;
    if (nearPoints(x, z, npcPts, 3.6)) return false;
    if (nearPoints(x, z, herbPts, 2.2)) return false;
    if (nearPoints(x, z, fishPts, 3.2)) return false;
    if (nearPoints(x, z, spawnList, 2.6)) return false;
    if (nearPoints(x, z, LANDMARKS, 6)) return false;
    if (Math.hypot(x - 31.5, z - 20) < 4.5) return false; // okolica pomostu
    return true;
  }
  const trees = [];
  // las wokół Szeptego Lasu
  for (let i = 0; i < 260 && trees.length < 240; i++) {
    const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * 33;
    const x = -42 + Math.cos(a) * r * 1.05, z = 4 + Math.sin(a) * r;
    if (!treeAllowed(x, z)) continue;
    const dead = rng() < 0.05;
    trees.push({ x, z, h: 3.2 + rng() * 2.4, r: 0.34 + rng() * 0.24, type: dead ? 'dead' : (rng() < 0.62 ? 'pine' : 'broad'), dead, seed: rng() * 10 });
  }
  // drzewa rozsiane po Aetherii
  for (let i = 0; i < 420 && trees.length < 340; i++) {
    const a = rng() * Math.PI * 2, r = 26 + rng() * 58;
    const x = Math.cos(a) * r, z = -14 + Math.sin(a) * r;
    if (!treeAllowed(x, z)) continue;
    const nearRuins = Math.hypot(x - 36, z + 39) < 27 || Math.hypot(x + 8, z + 69) < 34;
    const dead = nearRuins && rng() < 0.45;
    trees.push({ x, z, h: 3.0 + rng() * 2.6, r: 0.32 + rng() * 0.24, type: dead ? 'dead' : (rng() < 0.5 ? 'pine' : 'broad'), dead, seed: rng() * 10 });
  }
  buildTrees(scene, trees, rng);
  for (const t of trees) colliders.push({ x: t.x, z: t.z, r: t.r + 0.25, kind: 'tree' });

  // ---- skały ----
  {
    const rockDefs = [];
    for (let i = 0; i < 180 && rockDefs.length < 85; i++) {
      const a = rng() * Math.PI * 2, r = 18 + rng() * 68;
      const x = Math.cos(a) * r, z = -12 + Math.sin(a) * r;
      if (Math.hypot(x, z - 20) < 22) continue;
      if (lakeDistance(x, z) < 23.5) continue;
      if (distToRoad(x, z) < 2.4) continue;
      if (Math.hypot(x - 36, z + 39) < 10) continue;
      if (nearPoints(x, z, npcPts, 3)) continue;
      if (nearPoints(x, z, spawnList, 2.2)) continue;
      if (nearPoints(x, z, LANDMARKS, 5.5)) continue;
      const h = heightAt(x, z);
      if (h < -0.4 || h > 9) continue;
      const s = 0.45 + rng() * 1.25;
      rockDefs.push({ x, z, y: h + s * 0.25, s, rx: rng() * 3, ry: rng() * 3, sy: 0.55 + rng() * 0.5 });
    }
    const rockGeo = new THREE.DodecahedronGeometry(1, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x7d7a78, roughness: 0.96, flatShading: true });
    const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockDefs.length);
    const dummy = new THREE.Object3D();
    rockDefs.forEach((r, i) => {
      dummy.position.set(r.x, r.y, r.z);
      dummy.rotation.set(r.rx, r.ry, 0);
      dummy.scale.set(r.s, r.s * r.sy, r.s * (0.8 + (i % 5) * 0.08));
      dummy.updateMatrix();
      rocks.setMatrixAt(i, dummy.matrix);
      const shade = 0.82 + ((i * 37) % 10) * 0.035;
      rocks.setColorAt(i, new THREE.Color(0x8a8785).multiplyScalar(shade));
      if (r.s > 0.85) colliders.push({ x: r.x, z: r.z, r: r.s * 0.72, kind: 'rock' });
    });
    rocks.castShadow = true; rocks.receiveShadow = true;
    rocks.instanceMatrix.needsUpdate = true;
    if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
    scene.add(rocks);
  }

  // ---- Ruiny Valdoru ----
  const ruinsGroup = new THREE.Group();
  {
    const stone = mat(0x6c6670, { rough: 0.95 });
    const stoneDark = mat(0x4b4552, { rough: 0.95 });
    const runeMat = mat(0xb689ff, { emissive: 0x8f55ff, emissiveIntensity: 2.1, rough: 0.35 });
    const cx = 36, cz = -39;
    // krąg runiczny
    const runePlaneMat = new THREE.MeshBasicMaterial({ map: runeCircleTexture('#b48cff'), transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const runeCircle = new THREE.Mesh(new THREE.PlaneGeometry(17, 17), runePlaneMat);
    runeCircle.rotation.x = -Math.PI / 2;
    runeCircle.position.set(cx, heightAt(cx, cz) + 0.11, cz);
    ruinsGroup.add(runeCircle);
    animated.motes.push({ mesh: runeCircle, kind: 'circle', speed: 0.1, mat: runePlaneMat, base: 0.36 });
    // kolumny w kręgu
    const pillarAngles = [0.2, 0.95, 1.65, 2.45, 3.25, 4.05, 4.75, 5.5];
    pillarAngles.forEach((a, i) => {
      const r = 13.2;
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      const y = heightAt(x, z);
      const g = makeGroup(ruinsGroup, [x, y, z], [0, -a + Math.PI / 2, 0]);
      const tall = i % 3 === 0 ? 4.6 : i % 3 === 1 ? 3.1 : 1.7;
      part(g, G.box, stoneDark, [0, 0.24, 0], [1.5, 0.48, 1.5]);
      part(g, G.box, stone, [0, 0.58, 0], [1.12, 0.24, 1.12]);
      if (tall > 2.0) {
        part(g, G.cyl12, stone, [0, 0.7 + tall / 2, 0], [0.48, tall, 0.48]);
        if (i % 3 === 0) {
          part(g, G.box, stone, [0, 0.7 + tall + 0.16, 0], [1.42, 0.32, 1.42]);
          part(g, G.box, runeMat, [0, 0.7 + tall * 0.62, 0.49], [0.14, 0.85, 0.05], [0, 0, 0], false);
        } else {
          part(g, G.cyl12, stoneDark, [0.08, 0.7 + tall + 0.14, 0.05], [0.47, 0.28, 0.45], [0.12, 0, 0.16]);
        }
      } else {
        part(g, G.cyl12, stone, [0, 0.7 + 0.65, 0], [0.46, 1.3, 0.46]);
        part(g, G.cyl12, stoneDark, [0.35, 0.9, 0.8], [0.46, 1.5, 0.46], [1.35, 0.4, 0.2]);
        part(g, G.box, stone, [-1.4, 0.32, 0.6], [1.5, 0.62, 0.95], [0, 0.5, 0.18]);
      }
      colliders.push({ x, z, r: 0.95, kind: 'ruin' });
    });
    // łuki wejściowe
    for (const sx of [-1, 1]) {
      const ax = cx + sx * 4.6, az = cz + 15.2;
      const g = makeGroup(ruinsGroup, [ax, heightAt(ax, az), az]);
      part(g, G.box, stoneDark, [0, 0.32, 0], [1.6, 0.64, 1.6]);
      part(g, G.box, stone, [0, 3.0, 0], [1.1, 5.2, 1.1]);
      part(g, G.box, stoneDark, [0, 5.7, 0], [1.36, 0.42, 1.36]);
      part(g, G.box, runeMat, [0, 3.4, 0.57], [0.12, 1.25, 0.06], [0, 0, 0], false);
      colliders.push({ x: ax, z: az, r: 0.9, kind: 'ruin' });
    }
    part(ruinsGroup, G.box, stoneDark, [cx, heightAt(cx, cz + 15.2) + 6.35, cz + 15.2], [10.4, 0.62, 1.25]);
    part(ruinsGroup, G.box, stone, [cx, heightAt(cx, cz + 15.2) + 6.78, cz + 15.2], [6.2, 0.28, 1.0]);
    // popękane mury i gruz
    for (let i = 0; i < 12; i++) {
      const a = 0.6 + i * 0.5 + rng() * 0.2;
      const r = 17.5 + rng() * 3;
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      if (Math.abs(x - cx) < 4 && z > cz + 10) continue;
      part(ruinsGroup, G.box, i % 2 ? stone : stoneDark, [x, heightAt(x, z) + 0.25 + rng() * 0.3, z], [1.2 + rng() * 1.4, 0.5 + rng() * 0.7, 0.9 + rng() * 0.6], [rng() * 0.2, rng() * 3, rng() * 0.18], true, true);
    }
    const pl = new THREE.PointLight(0x9b6cff, 26, 38, 2);
    pl.position.set(cx, heightAt(cx, cz) + 4.2, cz);
    ruinsGroup.add(pl);
    animated.ruinLight = pl;
    // unoszące się fioletowe pyłki
    const puffTex = glowTexture('#b78cff');
    for (let i = 0; i < 26; i++) {
      const m = new THREE.SpriteMaterial({ map: glowTexture('#c79bff'), color: 0xffffff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
      const s = new THREE.Sprite(m);
      const a = rng() * Math.PI * 2, r = 3 + rng() * 12;
      const bx = cx + Math.cos(a) * r, bz = cz + Math.sin(a) * r, by = heightAt(bx, bz) + 0.6 + rng() * 4.5;
      s.position.set(bx, by, bz);
      const sc = 0.24 + rng() * 0.34;
      s.scale.set(sc, sc, 1);
      ruinsGroup.add(s);
      animated.motes.push({ sprite: s, bx, by, bz, phase: rng() * 6.28, amp: 0.4 + rng() * 0.8, mat: m, base: 0.4 + rng() * 0.3 });
    }
    if (puffTex) { /* tekstura współdzielona z cache */ }
  }
  scene.add(ruinsGroup);

  // ---- Cytadela Cienia ----
  const citadelGroup = new THREE.Group();
  {
    const obsidian = mat(0x1d1828, { rough: 0.42, metal: 0.35, emissive: 0x1c0d2a, emissiveIntensity: 0.35 });
    const obsidian2 = mat(0x2b2338, { rough: 0.5, metal: 0.3 });
    const lavaMat = mat(0xff6b2c, { emissive: 0xff5a1f, emissiveIntensity: 2.6, rough: 0.45 });
    const runeHot = mat(0xffb14e, { emissive: 0xff8a2e, emissiveIntensity: 2.4, rough: 0.3 });
    const cx = -8, cz = -69;
    // krąg przywołania bossa
    const bossCircleMat = new THREE.MeshBasicMaterial({ map: runeCircleTexture('#ff8748'), transparent: true, opacity: 0.46, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const bossCircle = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), bossCircleMat);
    bossCircle.rotation.x = -Math.PI / 2;
    bossCircle.position.set(cx, heightAt(cx, -80) + 0.14, -80);
    citadelGroup.add(bossCircle);
    animated.motes.push({ mesh: bossCircle, kind: 'circle', speed: -0.08, mat: bossCircleMat, base: 0.42 });
    // iglice obsydianu wokół areny
    const spireCount = 15;
    for (let i = 0; i < spireCount; i++) {
      const a = (i / spireCount) * Math.PI * 2 + 0.15;
      const r = 23.5 + (i % 3) * 1.6;
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      if (Math.abs(x - cx) < 3.6 && z > cz + 20) continue; // przejście od południa
      const y = heightAt(x, z);
      const h = 7.5 + rng() * 9 + (i % 4 === 0 ? 5 : 0);
      const w = 1.5 + rng() * 1.2;
      const g = makeGroup(citadelGroup, [x, y, z], [0, rng() * 3, 0]);
      part(g, G.cone5, i % 3 === 0 ? obsidian2 : obsidian, [0, h * 0.5, 0], [w, h, w], [(rng() - 0.5) * 0.22, 0, (rng() - 0.5) * 0.22]);
      part(g, G.dodeca, obsidian2, [0, 0.5, 0], [w * 0.9, 1.0, w * 0.9], [0.2, 0, 0.1]);
      if (i % 3 === 0) {
        part(g, G.box, lavaMat, [0, h * 0.44, w * 0.55], [0.16, h * 0.34, 0.08], [0, 0, 0.08], false);
        glowSprite(g, '#ff7a36', [0, h * 0.46, w * 0.6], 2.6, 0.5);
      }
      colliders.push({ x, z, r: w * 0.72, kind: 'spire' });
    }
    // brama północna
    const gateX = cx, gateZ = -94;
    const gy = heightAt(gateX, gateZ);
    const gate = makeGroup(citadelGroup, [gateX, gy, gateZ]);
    for (const sx of [-1, 1]) {
      part(gate, G.box, obsidian, [sx * 5.2, 4.4, 0], [2.4, 8.8, 2.6], [0, 0, sx * 0.04]);
      part(gate, G.box, obsidian2, [sx * 5.2, 0.45, 0], [3.2, 0.9, 3.4]);
      part(gate, G.box, lavaMat, [sx * 3.95, 3.4, 0.65], [0.22, 4.8, 0.12], [0, 0, 0], false);
      glowSprite(gate, '#ff8a3c', [sx * 3.95, 3.4, 0.8], 3.4, 0.5);
      colliders.push({ x: gateX + sx * 5.2, z: gateZ, r: 1.8, kind: 'spire' });
    }
    part(gate, G.box, obsidian, [0, 9.2, 0], [13.4, 1.6, 3.2]);
    part(gate, G.box, obsidian2, [0, 10.3, 0], [9.6, 0.9, 2.8]);
    part(gate, G.cone, obsidian, [0, 11.7, 0], [1.6, 2.4, 1.6]);
    part(gate, G.box, runeHot, [0, 9.1, 1.66], [3.6, 0.22, 0.12], [0, 0, 0], false);
    // lawa — żyły na ziemi
    const fissures = [
      [-16, -73, 5.5, 0.75, 0.6], [-4, -78, 7.2, 0.7, -0.5], [7, -72, 4.5, 0.8, 1.0], [-12, -84, 6.0, 0.65, 1.25],
      [8, -86, 4.2, 0.7, 0.2], [17, -79, 3.5, 0.8, 1.7], [-20, -82, 4.5, 0.75, 0.9], [1, -70, 5.0, 0.6, -0.9],
      [-7, -89, 5.2, 0.75, 0.1], [12, -65, 3.2, 0.6, 1.35],
    ];
    for (const [fx, fz, len, wid, rot] of fissures) {
      part(citadelGroup, G.box, lavaMat, [fx, heightAt(fx, fz) + 0.12, fz], [len, 0.06, wid], [0, rot, 0], false);
      part(citadelGroup, G.box, mat(0x120e18, { rough: 0.9 }), [fx, heightAt(fx, fz) + 0.08, fz], [len + 0.8, 0.05, wid + 0.55], [0, rot, 0], false);
    }
    // ołtarz / tron przy bramie
    part(citadelGroup, G.box, obsidian, [cx, heightAt(cx, -89) + 1.1, -89], [4.4, 2.2, 2.6]);
    part(citadelGroup, G.box, obsidian2, [cx, heightAt(cx, -89) + 2.5, -89.4], [3.8, 1.2, 1.4], [-0.2, 0, 0]);
    const pl = new THREE.PointLight(0xff7a36, 42, 54, 2);
    pl.position.set(cx, heightAt(cx, -80) + 5.5, -80);
    citadelGroup.add(pl);
    animated.citadelLight = pl;
    // żarzące się iskry
    for (let i = 0; i < 26; i++) {
      const m = new THREE.SpriteMaterial({ map: glowTexture('#ff9a4e'), color: 0xffffff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false });
      const s = new THREE.Sprite(m);
      const a = rng() * Math.PI * 2, r = 4 + rng() * 17;
      const bx = cx + Math.cos(a) * r, bz = -79 + Math.sin(a) * r * 0.8, by = heightAt(bx, bz) + 0.5 + rng() * 4;
      s.position.set(bx, by, bz);
      const sc = 0.25 + rng() * 0.42;
      s.scale.set(sc, sc, 1);
      citadelGroup.add(s);
      animated.motes.push({ sprite: s, bx, by, bz, phase: rng() * 6.28, amp: 0.5 + rng() * 1.0, mat: m, base: 0.4 + rng() * 0.3 });
    }
  }
  scene.add(citadelGroup);

  // ---- Landmarki i dekoracje nowych stref ----
  {
    const TAU = Math.PI * 2;
    const stone = mat(0x8a8377, { rough: 0.95 });
    const stoneDark = mat(0x5f5a52, { rough: 0.96 });
    const timber = mat(0x5a3f27, { rough: 0.9 });
    const timberLight = mat(0x7b5a38, { rough: 0.92 });
    const warmTrim = mat(0xd9b45a, { rough: 0.4, metal: 0.6 });
    const clothRed = mat(0x8a3c2c, { rough: 0.95, side: THREE.DoubleSide });
    const clothGreen = mat(0x3f6d55, { rough: 0.95, side: THREE.DoubleSide });
    const darkWood = mat(0x3e2c1c, { rough: 0.94 });

    // --- Słoneczne Wzgórza: strażnica Łowczyni Wandy ---
    {
      const def = LANDMARKS.find((l) => l.id === 'watchtower');
      const tx = def.x, tz = def.z, ty = heightAt(tx, tz);
      const g = makeGroup(scene, [tx, ty, tz]);
      part(g, G.cyl12, stoneDark, [0, 0.32, 0], [2.35, 0.6, 2.35]);
      part(g, G.cyl12, stone, [0, 1.15, 0], [1.95, 1.35, 1.95]);
      part(g, G.cyl12, stoneDark, [0, 2.05, 0], [1.82, 0.48, 1.82]);
      // drewniana galeria bojowa
      part(g, G.cyl12, timber, [0, 4.9, 0], [2.55, 0.28, 2.55]);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        const rx = Math.cos(a) * 2.38, rz = Math.sin(a) * 2.38;
        part(g, G.box, timber, [rx, 5.45, rz], [0.15, 0.95, 0.15]);
        const a2 = ((i + 0.5) / 8) * TAU;
        part(g, G.box, timberLight, [Math.cos(a2) * 2.38, 5.95, Math.sin(a2) * 2.38], [1.95, 0.11, 0.11], [0, -a2 + Math.PI / 2, 0]);
      }
      // osłona i stożkowy dach
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * TAU + 0.4;
        part(g, G.box, timber, [Math.cos(a) * 1.4, 6.25, Math.sin(a) * 1.4], [0.16, 2.4, 0.16]);
      }
      part(g, G.cone, mat(0x7b3e2a, { rough: 0.9 }), [0, 8.25, 0], [3.05, 2.5, 3.05]);
      part(g, G.cyl12, warmTrim, [0, 7.05, 0], [2.25, 0.16, 2.25]);
      part(g, G.cone, warmTrim, [0, 9.75, 0], [0.14, 0.75, 0.14]);
      // latarnia na szczycie
      part(g, G.sphereLow, mat(0xffc45a, { emissive: 0xff9a2e, emissiveIntensity: 2.3, rough: 0.3 }), [0, 9.05, 0], [0.34, 0.42, 0.34], [0, 0, 0], false);
      glowSprite(g, '#ffb347', [0, 9.05, 0], 4.2, 0.5);
      // zielono-złote chorągwie Wandy
      for (const [bx, bz, rot] of [[0, 2.5, 0], [2.48, 0, Math.PI / 2]]) {
        part(g, G.box, clothGreen, [bx, 3.55, bz], [1.15, 2.1, 0.06], [0, rot, 0]);
        part(g, G.box, warmTrim, [bx, 4.1, bz], [0.98, 0.16, 0.08], [0, rot, 0]);
        part(g, G.box, warmTrim, [bx, 3.15, bz], [0.28, 0.28, 0.08], [0, rot, 0.78], false);
      }
      // stos strzał i tarcza przy wejściu
      part(g, G.cyl6, darkWood, [1.55, 0.72, 1.55], [0.13, 1.4, 0.13]);
      part(g, G.cyl, mat(0x6d7d4d, { rough: 0.9 }), [1.55, 0.72, 1.55], [0.36, 0.12, 0.36], [Math.PI / 2, 0, 0.3]);
      part(g, G.sphereLow, warmTrim, [1.55, 0.72, 1.66], [0.11, 0.11, 0.05], [0, 0, 0], false);
      colliders.push({ x: tx, z: tz, r: 2.25, kind: 'tower' });
    }

    // --- Słoneczne Wzgórza: obóz zbójów ---
    {
      const def = LANDMARKS.find((l) => l.id === 'bandit_camp');
      const cx = def.x, cz = def.z, cy = heightAt(cx, cz);
      const g = makeGroup(scene, [cx, cy, cz]);
      // ognisko
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU;
        part(g, G.dodeca, stoneDark, [Math.cos(a) * 0.72, 0.12, Math.sin(a) * 0.72], [0.24, 0.18, 0.22], [0, a, 0]);
      }
      for (let i = 0; i < 3; i++) {
        part(g, G.cyl6, darkWood, [Math.cos(i * 2.1) * 0.18, 0.2, Math.sin(i * 2.1) * 0.18], [0.09, 0.95, 0.09], [Math.PI / 2 - 0.25, i * 2.1, 0.35]);
      }
      part(g, G.cone, mat(0xff8a3c, { emissive: 0xff6a1f, emissiveIntensity: 2.2, rough: 0.5 }), [0, 0.55, 0], [0.3, 0.85, 0.3]);
      glowSprite(g, '#ff9a45', [0, 0.7, 0], 2.6, 0.5);
      const fireLight = new THREE.PointLight(0xff9745, 10, 12, 2);
      fireLight.position.set(0, 1.2, 0);
      g.add(fireLight);
      animated.flames.push({ meshes: [], light: fireLight, baseIntensity: 10, phase: 1.3 });
      // namioty
      const tents = [[-1.65, -1.05, 0.4, clothRed], [1.35, 1.55, -0.6, mat(0x7a5a3a, { rough: 0.96, side: THREE.DoubleSide })]];
      for (const [dx, dz, rot, fabric] of tents) {
        const t = makeGroup(g, [dx, 0, dz], [0, rot, 0]);
        part(t, G.cone, fabric, [0, 1.32, 0], [1.3, 2.45, 1.3]);
        part(t, G.box, darkWood, [0, 1.25, 0.82], [0.62, 1.45, 0.1], [0.32, 0, 0]);
        part(t, G.cyl6, darkWood, [0, 2.62, 0], [0.055, 0.55, 0.055]);
        part(t, G.box, clothRed, [0.45, 2.35, 0.05], [0.6, 0.3, 0.04], [0, 0, -0.2]);
        colliders.push({ x: cx + dx, z: cz + dz, r: 1.2, kind: 'tent' });
      }
      // skrzynie i beczka
      part(g, G.box, timber, [1.9, 0.38, -0.8], [0.85, 0.72, 0.85], [0, 0.4, 0]);
      part(g, G.box, timberLight, [1.9, 0.76, -0.8], [0.92, 0.12, 0.92], [0, 0.4, 0]);
      part(g, G.cyl12, timber, [-0.2, 0.55, 1.75], [0.46, 1.1, 0.46]);
      part(g, G.cyl12, darkWood, [-0.2, 0.25, 1.75], [0.49, 0.08, 0.49]);
      part(g, G.cyl12, darkWood, [-0.2, 0.85, 1.75], [0.49, 0.08, 0.49]);
      colliders.push({ x: cx + 1.9, z: cz - 0.8, r: 0.62, kind: 'crate' });
      // maszt z chorągwią
      part(g, G.cyl6, darkWood, [-2.5, 1.7, 1.1], [0.08, 3.4, 0.08]);
      part(g, G.box, clothRed, [-1.95, 2.95, 1.1], [1.1, 0.62, 0.05], [0, 0, -0.08]);
      colliders.push({ x: cx - 2.5, z: cz + 1.1, r: 0.32, kind: 'post' });
    }

    // --- Bagno Milczenia: chata Mireny na palach ---
    {
      const def = LANDMARKS.find((l) => l.id === 'bog_hut');
      const hx = def.x, hz = def.z, hy = heightAt(hx, hz);
      const g = makeGroup(scene, [hx, hy, hz], [0, 0.35, 0]);
      const mossRoof = mat(0x3d5a44, { rough: 0.96 });
      const daub = mat(0x6f6552, { rough: 0.95 });
      const daubDark = mat(0x4f483c, { rough: 0.96 });
      // pale
      for (const sx of [-1.5, 1.5]) for (const sz of [-1.15, 1.15]) {
        part(g, G.cyl6, darkWood, [sx, 0.45, sz], [0.16, 1.9, 0.16]);
        part(g, G.cyl6, timber, [sx, 2.75, sz], [0.14, 1.8, 0.14]);
      }
      // pomost i belki
      part(g, G.box, timber, [0, 1.34, 0], [3.9, 0.2, 3.1]);
      part(g, G.box, timberLight, [0, 1.46, 0], [3.4, 0.06, 2.7]);
      for (const sz of [-1.5, -0.5, 0.5, 1.5]) part(g, G.box, timberLight, [2.25, 1.34, sz], [1.0, 0.14, 0.42], [0, 0, 0]);
      // ściany
      part(g, G.box, daub, [0, 2.5, 0], [3.15, 1.95, 2.5]);
      part(g, G.box, daubDark, [0, 1.68, 0], [3.3, 0.35, 2.66]);
      for (const sx of [-1.55, 1.55]) for (const sz of [-1.24, 1.24]) part(g, G.box, timber, [sx, 2.5, sz], [0.16, 1.95, 0.16]);
      // dach ze strzechy
      part(g, G.cone, mossRoof, [0, 4.15, 0], [3.05, 1.8, 2.85]);
      part(g, G.cone, mat(0x4c6a4c, { rough: 0.97 }), [0.1, 4.55, 0.05], [2.3, 1.2, 2.15], [0, 0.4, 0.04]);
      // komin z dymem
      part(g, G.box, stoneDark, [-0.9, 4.2, -0.6], [0.46, 1.5, 0.46]);
      part(g, G.box, stone, [-0.9, 4.99, -0.6], [0.58, 0.16, 0.58]);
      // drzwi i okno (od strony Mireny)
      part(g, G.box, darkWood, [0.2, 2.2, 1.28], [0.9, 1.5, 0.09]);
      part(g, G.box, mat(0xffd37a, { emissive: 0xffb44a, emissiveIntensity: 1.7, rough: 0.45 }), [1.0, 2.6, 1.29], [0.62, 0.58, 0.06], [0, 0, 0], false);
      part(g, G.box, timber, [1.0, 2.6, 1.33], [0.07, 0.64, 0.05], [0, 0, 0], false);
      part(g, G.box, timber, [1.0, 2.6, 1.33], [0.68, 0.07, 0.05], [0, 0, 0], false);
      // wisząca latarnia
      part(g, G.cyl6, darkWood, [2.15, 2.55, 1.2], [0.06, 1.7, 0.06]);
      part(g, G.box, darkWood, [2.15, 3.4, 1.2], [0.55, 0.08, 0.08]);
      part(g, G.box, mat(0xffe0a0, { emissive: 0xffb04a, emissiveIntensity: 2.1, rough: 0.3 }), [2.36, 3.05, 1.2], [0.2, 0.28, 0.2], [0, 0, 0], false);
      glowSprite(g, '#ffd08a', [2.36, 3.05, 1.2], 1.7, 0.55);
      const lamp = new THREE.PointLight(0xffcf8a, 9, 11, 2);
      lamp.position.set(2.36, 3.05, 1.2);
      g.add(lamp);
      // pnącza i mech na ścianach
      part(g, G.ico, mat(0x496f45, { rough: 0.98 }), [1.35, 1.75, -1.25], [0.5, 0.28, 0.28]);
      part(g, G.ico, mat(0x496f45, { rough: 0.98 }), [-1.3, 1.72, 1.2], [0.42, 0.24, 0.26]);
      colliders.push({ x: hx, z: hz, r: 2.35, kind: 'hut' });
      colliders.push({ x: hx - 2.0, z: hz - 1.8, r: 0.6, kind: 'post' });

      // mgła i świetliki nad bagnem
      for (let i = 0; i < 10; i++) {
        const a = rng() * TAU, r = 4 + rng() * 17;
        const bx = -58 + Math.cos(a) * r, bz = -36 + Math.sin(a) * r * 0.85;
        const by = heightAt(bx, bz) + 1.4 + rng() * 1.6;
        const mm = new THREE.SpriteMaterial({ map: glowTexture('#c8f0db'), color: 0xffffff, transparent: true, opacity: 0.08, depthWrite: false, fog: false });
        const s = new THREE.Sprite(mm);
        s.scale.set(9 + rng() * 6, 4.5 + rng() * 2.5, 1);
        s.position.set(bx, by, bz);
        scene.add(s);
        animated.motes.push({ sprite: s, bx, by, bz, phase: rng() * 6.28, amp: 1.6, mat: mm, base: 0.07 + rng() * 0.05 });
      }
      for (let i = 0; i < 18; i++) {
        const a = rng() * TAU, r = 3 + rng() * 18;
        const bx = -58 + Math.cos(a) * r, bz = -36 + Math.sin(a) * r;
        const by = heightAt(bx, bz) + 0.8 + rng() * 2.2;
        const fm = new THREE.SpriteMaterial({ map: glowTexture('#b6ff9e'), color: 0xffffff, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
        const s = new THREE.Sprite(fm);
        const sc = 0.2 + rng() * 0.26;
        s.scale.set(sc, sc, 1);
        s.position.set(bx, by, bz);
        scene.add(s);
        animated.motes.push({ sprite: s, bx, by, bz, phase: rng() * 6.28, amp: 0.9 + rng() * 0.8, mat: fm, base: 0.42 + rng() * 0.25 });
      }
    }

    // --- Bagno Milczenia: kałuże, trzciny i uschłe drzewa ---
    {
      const poolMat = new THREE.MeshStandardMaterial({ color: 0x243a3a, roughness: 0.2, metalness: 0.25, transparent: true, opacity: 0.86, emissive: 0x0e2422, emissiveIntensity: 0.35 });
      const pools = [[-64.5, -37.5, 4.2], [-52.5, -42.5, 3.6], [-66.5, -44, 3.0], [-49.5, -28.5, 2.6], [-63, -29.5, 2.5], [-57.5, -44.5, 3.1], [-70, -33, 2.8]];
      for (const [px, pz, pr] of pools) {
        let maxH = heightAt(px, pz);
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * TAU;
          maxH = Math.max(maxH, heightAt(px + Math.cos(a) * pr * 0.8, pz + Math.sin(a) * pr * 0.8));
        }
        const geo = new THREE.CircleGeometry(pr, 20);
        geo.rotateX(-Math.PI / 2);
        const mesh = new THREE.Mesh(geo, poolMat);
        mesh.position.set(px, maxH + 0.06, pz);
        mesh.scale.set(1, 1, 0.72 + ((Math.abs(px * 7 + pz * 3)) % 3) * 0.12);
        mesh.receiveShadow = true;
        scene.add(mesh);
      }
      // trzciny (instanced)
      const reedCount = 150;
      const reedGeo = new THREE.CylinderGeometry(0.035, 0.055, 1, 4);
      reedGeo.translate(0, 0.5, 0);
      const reedMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
      const reeds = new THREE.InstancedMesh(reedGeo, reedMat, reedCount);
      const dummy = new THREE.Object3D();
      const reedCols = [new THREE.Color(0x5e7a45), new THREE.Color(0x7f8a4a), new THREE.Color(0x4a6a44), new THREE.Color(0x8a7d48)];
      let ri = 0;
      for (let tries = 0; tries < 900 && ri < reedCount; tries++) {
        const a = rng() * TAU, r = Math.sqrt(rng()) * 22;
        const x = -58 + Math.cos(a) * r, z = -36 + Math.sin(a) * r;
        if (!isWalkable(x, z) || distToRoad(x, z) < 2.3) continue;
        if (Math.hypot(x - (-58.8), z - (-34.4)) < 3.6) continue;
        const h = heightAt(x, z);
        const height = 1.1 + rng() * 1.5;
        dummy.position.set(x, h - 0.04, z);
        dummy.rotation.set((rng() - 0.5) * 0.16, rng() * TAU, (rng() - 0.5) * 0.16);
        dummy.scale.set(1, height, 1);
        dummy.updateMatrix();
        reeds.setMatrixAt(ri, dummy.matrix);
        reeds.setColorAt(ri, reedCols[ri % reedCols.length]);
        ri++;
      }
      reeds.count = ri;
      reeds.instanceMatrix.needsUpdate = true;
      if (reeds.instanceColor) reeds.instanceColor.needsUpdate = true;
      scene.add(reeds);
      // kilka uschłych drzew na skraju bagna
      const bogDead = [[-68.5, -37.5, 4.4], [-60.5, -47.2, 3.8], [-47.5, -43.5, 4.1], [-72, -28, 3.6], [-50.2, -47.8, 3.4]];
      const deadTrunk = mat(0x4a4036, { rough: 0.98 });
      for (const [x, z, h] of bogDead) {
        const y = heightAt(x, z);
        part(scene, G.cyl6, deadTrunk, [x, y + h * 0.45, z], [0.34, h, 0.34], [0.06, rng() * 3, 0.08]);
        part(scene, G.cyl6, deadTrunk, [x + 0.65, y + h * 0.72, z + 0.15], [0.13, 2.2, 0.13], [0.35, 0, -0.85]);
        part(scene, G.cyl6, deadTrunk, [x - 0.55, y + h * 0.62, z - 0.2], [0.11, 1.8, 0.11], [-0.4, 0, 0.95]);
        colliders.push({ x, z, r: 0.5, kind: 'tree' });
      }
    }

    // --- Słoneczne Wzgórza: złota trawa ---
    {
      const grassCount = 220;
      const grassGeo = new THREE.ConeGeometry(0.5, 1, 4);
      grassGeo.translate(0, 0.5, 0);
      const grassMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96 });
      const grass = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
      const dummy = new THREE.Object3D();
      const cols = [new THREE.Color(0xd4b352), new THREE.Color(0xb99a3e), new THREE.Color(0xe0c468), new THREE.Color(0x9f8b3c)];
      let gi = 0;
      for (let tries = 0; tries < 1200 && gi < grassCount; tries++) {
        const a = rng() * TAU, r = Math.sqrt(rng()) * 22;
        const x = 62 + Math.cos(a) * r, z = -10 + Math.sin(a) * r;
        if (lakeDistance(x, z) < 23) continue;
        if (distToRoad(x, z) < 2.1) continue;
        const h = heightAt(x, z);
        if (h < 0.1 || h > 7) continue;
        if (Math.hypot(x - 63.5, z + 8.5) < 3.4 || Math.hypot(x - 61.5, z + 13.5) < 3.4) continue;
        const sc = 0.22 + rng() * 0.22;
        dummy.position.set(x, h - 0.04, z);
        dummy.rotation.set((rng() - 0.5) * 0.28, rng() * TAU, (rng() - 0.5) * 0.28);
        dummy.scale.set(sc, 0.75 + rng() * 0.85, sc);
        dummy.updateMatrix();
        grass.setMatrixAt(gi, dummy.matrix);
        grass.setColorAt(gi, cols[gi % cols.length]);
        gi++;
      }
      grass.count = gi;
      grass.instanceMatrix.needsUpdate = true;
      if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
      scene.add(grass);
      // złote pyłki unoszące się nad wzgórzami
      for (let i = 0; i < 12; i++) {
        const a = rng() * TAU, r = 3 + rng() * 17;
        const bx = 62 + Math.cos(a) * r, bz = -10 + Math.sin(a) * r;
        const by = heightAt(bx, bz) + 0.8 + rng() * 2.6;
        const mm = new THREE.SpriteMaterial({ map: glowTexture('#ffe29a'), color: 0xffffff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false });
        const s = new THREE.Sprite(mm);
        const sc = 0.16 + rng() * 0.2;
        s.scale.set(sc, sc, 1);
        s.position.set(bx, by, bz);
        scene.add(s);
        animated.motes.push({ sprite: s, bx, by, bz, phase: rng() * 6.28, amp: 1.2 + rng() * 0.8, mat: mm, base: 0.32 + rng() * 0.22 });
      }
    }

    // --- Urwiska Garra: kopalnia Garricka ---
    {
      const def = LANDMARKS.find((l) => l.id === 'crag_mine');
      const mx = def.x, mz = def.z, my = heightAt(mx, mz);
      const g = makeGroup(scene, [mx, my, mz], [0, -0.35, 0]);
      const rockA = mat(0x66564c, { rough: 0.98 });
      const rockB = mat(0x4b3f39, { rough: 0.98 });
      const rockC = mat(0x80634d, { rough: 0.97 });
      // skalny masyw wokół wejścia
      part(g, G.ico1, rockA, [0, 1.9, -2.2], [4.4, 3.4, 3.4]);
      part(g, G.ico, rockB, [-3.2, 1.5, -1.6], [2.5, 2.6, 2.7]);
      part(g, G.ico, rockC, [3.3, 1.7, -1.5], [2.4, 2.8, 2.5]);
      part(g, G.ico, rockA, [0.2, 3.9, -2.6], [2.9, 2.2, 2.4]);
      // ciemne wejście do sztolni
      part(g, G.box, mat(0x0d0b0b, { rough: 1 }), [0, 1.55, 1.12], [2.35, 2.75, 0.35], [0, 0, 0], false);
      // drewniana obudowa wejścia
      const mCos = Math.cos(0.35), mSin = Math.sin(0.35);
      for (const sx of [-1.35, 1.35]) {
        part(g, G.cyl6, timber, [sx, 1.55, 1.55], [0.2, 3.1, 0.2]);
        part(g, G.box, timber, [sx * 1.5, 3.05, 1.5], [0.34, 0.3, 3.4], [0, 0, sx * 0.06]);
        colliders.push({ x: mx + sx * mCos + 1.55 * mSin, z: mz - sx * mSin + 1.55 * mCos, r: 0.55, kind: 'mine' });
      }
      part(g, G.box, timberLight, [0, 3.12, 1.55], [3.4, 0.32, 0.42]);
      part(g, G.box, darkWood, [0, 3.38, 1.55], [3.15, 0.16, 0.5]);
      // lampy górnicze
      for (const sx of [-1.08, 1.08]) {
        part(g, G.sphereLow, mat(0xffc45a, { emissive: 0xff9a2e, emissiveIntensity: 2.3, rough: 0.3 }), [sx, 2.45, 1.82], [0.15, 0.19, 0.12], [0, 0, 0], false);
        glowSprite(g, '#ffb347', [sx, 2.45, 1.86], 1.9, 0.55);
      }
      const mineLight = new THREE.PointLight(0xffa24a, 12, 14, 2);
      mineLight.position.set(0, 2.3, 2.2);
      g.add(mineLight);
      // tory i wagonik
      for (let i = 0; i < 5; i++) {
        const rx = 0.0 - i * 0.0, rz = 2.3 + i * 0.62;
        part(g, G.box, timber, [-0.55, 0.08, rz], [0.12, 0.1, 0.55]);
        part(g, G.box, timber, [0.55, 0.08, rz], [0.12, 0.1, 0.55]);
      }
      for (const sx of [-0.48, 0.48]) part(g, G.box, mat(0x4a4d54, { metal: 0.6, rough: 0.5 }), [sx, 0.16, 3.75], [0.08, 0.08, 3.2]);
      const cart = makeGroup(g, [0, 0, 4.55]);
      part(cart, G.box, mat(0x5a4636, { rough: 0.8 }), [0, 0.66, 0], [1.15, 0.62, 1.5]);
      part(cart, G.box, mat(0x332a24, { rough: 0.7 }), [0, 0.84, 0], [0.95, 0.36, 1.28]);
      part(cart, G.ico, mat(0x5b5f69, { rough: 0.8, metal: 0.3 }), [0, 1.02, 0.15], [0.56, 0.34, 0.62]);
      part(cart, G.ico, mat(0x8a5a3c, { rough: 0.85 }), [-0.18, 1.0, -0.24], [0.36, 0.28, 0.34]);
      for (const sx of [-0.6, 0.6]) for (const sz of [-0.48, 0.48]) part(cart, G.cyl, mat(0x2c2a28, { rough: 0.7 }), [sx, 0.34, sz], [0.26, 0.12, 0.26], [0, 0, Math.PI / 2]);
      colliders.push({ x: mx + 4.55 * mSin, z: mz + 4.55 * mCos, r: 1.0, kind: 'cart' });
      // rudy przy wejściu
      for (const [ox, oz, sc] of [[1.95, 2.15, 0.55], [-1.9, 2.2, 0.45], [2.2, 0.8, 0.38]]) {
        part(g, G.ico, mat(0x5d6068, { rough: 0.8, metal: 0.3 }), [ox, 0.34, oz], [sc, sc * 0.75, sc], [0.3, 0.6, 0.2]);
      }
      part(g, G.box, mat(0x2f2b2a, { rough: 0.9 }), [0, 0.06, 2.4], [1.5, 0.08, 2.0], [0, 0, 0], false);
      // iskry i żar z kopalni
      for (let i = 0; i < 14; i++) {
        const a = rng() * TAU, r = 2 + rng() * 13;
        const bx = 65 + Math.cos(a) * r, bz = -50 + Math.sin(a) * r;
        const by = heightAt(bx, bz) + 0.5 + rng() * 3.2;
        const em = new THREE.SpriteMaterial({ map: glowTexture('#ff9a4e'), color: 0xffffff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
        const s = new THREE.Sprite(em);
        const sc = 0.18 + rng() * 0.26;
        s.scale.set(sc, sc, 1);
        s.position.set(bx, by, bz);
        scene.add(s);
        animated.motes.push({ sprite: s, bx, by, bz, phase: rng() * 6.28, amp: 0.6 + rng() * 0.6, mat: em, base: 0.36 + rng() * 0.28 });
      }
    }

    // --- Urwiska Garra: skalne iglice i rozżarzone szczeliny ---
    {
      const spires = [[71, -44, 7.2], [75, -48.5, 6.0], [68.5, -41, 4.6], [74.5, -55.5, 6.2], [56.5, -56, 4.4], [79, -52, 5.0], [51.5, -50.5, 4.2], [72.5, -37.5, 4.8], [62.5, -64, 5.4]];
      const rockA = mat(0x5f4d43, { rough: 0.98 });
      const rockB = mat(0x7a5b47, { rough: 0.97 });
      const emberMat = mat(0xff7a33, { emissive: 0xff5a1f, emissiveIntensity: 2.4, rough: 0.4 });
      for (const [sx, sz, h] of spires) {
        if (!isWalkable(sx, sz)) continue;
        const sy = heightAt(sx, sz);
        const w = 1.1 + (h % 1) * 0.7;
        part(scene, G.cone5, (Math.round(h) % 2) ? rockA : rockB, [sx, sy + h * 0.46, sz], [w, h, w], [(rng() - 0.5) * 0.2, rng() * 3, (rng() - 0.5) * 0.2]);
        part(scene, G.dodeca, rockA, [sx, sy + 0.32, sz], [w * 0.95, 0.75, w * 0.9], [0.2, rng() * 2, 0.1]);
        if ((Math.round(h) % 3) === 0) {
          part(scene, G.box, emberMat, [sx, sy + h * 0.42, sz + w * 0.82], [0.16, h * 0.34, 0.08], [0, 0, 0.1], false);
          glowSprite(scene, '#ff7a36', [sx, sy + h * 0.45, sz + w * 0.9], 2.4, 0.45);
        }
        colliders.push({ x: sx, z: sz, r: w * 0.7, kind: 'spire' });
      }
      const cracks = [[59.5, -54.5, 4.2, 0.7, 0.5], [70.5, -50.5, 5.0, 0.65, -0.6], [63, -61.5, 3.8, 0.8, 1.1], [67.5, -44.5, 3.5, 0.6, -0.2], [54, -48, 3.2, 0.55, 0.9], [74, -59.5, 4.4, 0.6, 0.3]];
      for (const [fx, fz, len, wid, rot] of cracks) {
        if (!isWalkable(fx, fz)) continue;
        const fy = heightAt(fx, fz);
        part(scene, G.box, emberMat, [fx, fy + 0.08, fz], [len, 0.05, wid], [0, rot, 0], false);
        glowSprite(scene, '#ff8a3c', [fx, fy + 0.35, fz], 2.0, 0.32);
      }
      // ciepła łuna nad urwiskami w nocy
      const cragGlow = new THREE.PointLight(0xff7a36, 14, 46, 2);
      cragGlow.position.set(65, heightAt(65, -52) + 6, -52);
      scene.add(cragGlow);
      animated.cragLight = cragGlow;
    }
  }

  // ---- deszcz ----
  const RAIN_COUNT = 520;
  const rainPos = new Float32Array(RAIN_COUNT * 2 * 3);
  const rainDrops = [];
  for (let i = 0; i < RAIN_COUNT; i++) {
    rainDrops.push({ x: (rng() - 0.5) * 56, y: rng() * 30, z: (rng() - 0.5) * 56, s: 28 + rng() * 16 });
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: 0xbcd8ff, transparent: true, opacity: 0.48, depthWrite: false });
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  rain.frustumCulled = false;
  rain.visible = false;
  scene.add(rain);

  // ---- stan czasu i pogody ----
  let currentTimeKey = DEFAULT_WORLD_SETTINGS.time;
  let currentWeatherKey = DEFAULT_WORLD_SETTINGS.weather;
  let currentTime = TIME_PRESETS[currentTimeKey];
  let currentWeather = WEATHER_PRESETS[currentWeatherKey];
  const flameBases = new Map();
  const smokeInit = new Set();

  function applyLighting() {
    const t = currentTime, w = currentWeather;
    const bright = w.brightness;
    sun.color.set(t.sunColor);
    sun.intensity = t.sunIntensity * lerp(0.72, 1.0, bright);
    hemi.color.set(t.hemiSky); hemi.groundColor.set(t.hemiGround);
    hemi.intensity = t.hemiIntensity * lerp(0.78, 1.0, bright);
    ambient.color.set(t.hemiSky);
    ambient.intensity = t.ambient * 1.5 * lerp(0.8, 1.0, bright);
    scene.fog.color.set(t.fogColor).multiplyScalar(lerp(0.72, 1.0, bright));
    scene.fog.density = t.fogDensity * w.fogMul;
    if (renderer) renderer.toneMappingExposure = t.exposure * lerp(0.86, 1.0, bright);
    cloudMatsColor(t, w);
    starMat.opacity = clamp((t.night - 0.12) * 1.25, 0, 0.95);
    skyMat.uniforms.uTop.value.set(t.skyTop).multiplyScalar(lerp(0.75, 1.0, bright));
    skyMat.uniforms.uMid.value.set(t.skyMid).multiplyScalar(lerp(0.75, 1.0, bright));
    skyMat.uniforms.uHorizon.value.set(t.skyHorizon).multiplyScalar(lerp(0.75, 1.0, bright));
    skyMat.uniforms.uNight.value = t.night;
    skyMat.uniforms.uSunColor.value.set(t.sunColor);
    sunDirVec.set(t.sunDir[0], t.sunDir[1], t.sunDir[2]).normalize();
    skyMat.uniforms.uSunDir.value.copy(sunDirVec);
    sunSprite.position.copy(sunDirVec).multiplyScalar(340);
    sunCore.position.copy(sunDirVec).multiplyScalar(338);
    sunSpriteMat.color.set(t.night > 0.7 ? '#b9ccff' : t.sunColor);
    sunCoreMat.color.set(t.night > 0.7 ? '#e9f0ff' : '#fff6e2');
    sunSprite.scale.setScalar(t.night > 0.7 ? 46 : 66);
    sunCore.scale.setScalar(t.night > 0.7 ? 17 : 24);
    // woda
    const deep = new THREE.Color('#17405a').lerp(new THREE.Color('#07101f'), t.night * 0.72).multiplyScalar(lerp(0.8, 1, bright));
    const shallow = new THREE.Color('#3c8ba0').lerp(new THREE.Color('#16324f'), t.night * 0.62).multiplyScalar(lerp(0.8, 1, bright));
    waterMat.uniforms.uDeep.value.copy(deep);
    waterMat.uniforms.uShallow.value.copy(shallow);
    waterMat.uniforms.uHighlight.value.set(t.night > 0.6 ? '#9db8ff' : '#d3efff');
    waterMat.uniforms.uNight.value = t.night;
    animated.nightFactor = t.night;
  }
  function cloudMatsColor(t, w) {
    const fogBoost = w.fogMul > 1.5 ? 1 : 0;
    for (const c of clouds) {
      c.mat.color.set(t.cloudColor).multiplyScalar(lerp(0.7, 1.0, w.brightness));
      c.mat.opacity = clamp(c.baseOpacity * (1 + fogBoost * 0.35) * (currentWeatherKey === 'rain' ? 1.15 : 1), 0, 0.92);
    }
  }
  function applyTime(key) {
    currentTimeKey = TIME_PRESETS[key] ? key : 'golden';
    currentTime = TIME_PRESETS[currentTimeKey];
    applyLighting();
    return currentTimeKey;
  }
  function applyWeather(key) {
    currentWeatherKey = WEATHER_PRESETS[key] ? key : 'clear';
    currentWeather = WEATHER_PRESETS[currentWeatherKey];
    rain.visible = currentWeather.rain > 0;
    rainMat.opacity = currentWeather.rain > 0 ? 0.52 : 0;
    applyLighting();
    return currentWeatherKey;
  }

  // ---- aktualizacja ----
  let lastPlayer = new THREE.Vector3(0, 0, 20);
  function update(dt, time, playerPos) {
    if (playerPos) lastPlayer.copy(playerPos);
    waterMat.uniforms.uTime.value = time;
    sky.position.set(lastPlayer.x, 0, lastPlayer.z);
    stars.position.set(lastPlayer.x, 0, lastPlayer.z);
    // słońce podąża za graczem (cienie)
    sun.position.set(lastPlayer.x + sunDirVec.x * 70, lastPlayer.y + sunDirVec.y * 70 + 12, lastPlayer.z + sunDirVec.z * 70);
    sun.target.position.set(lastPlayer.x, lastPlayer.y, lastPlayer.z + 6);
    sun.target.updateMatrixWorld();

    // chorągwie
    for (const b of animated.banners) {
      b.pivot.rotation.z = Math.sin(time * 1.7 + b.phase) * 0.085;
      b.pivot.rotation.x = Math.sin(time * 2.3 + b.phase * 1.7) * 0.045;
    }
    // płomienie
    for (const f of animated.flames) {
      const ph = f.phase ?? 0;
      f.meshes.forEach((m, i) => {
        if (!flameBases.has(m)) flameBases.set(m, m.scale.clone());
        const base = flameBases.get(m);
        const k = 0.86 + 0.26 * Math.abs(Math.sin(time * 8.5 + i * 1.9 + ph));
        m.scale.set(base.x * (0.94 + 0.1 * Math.sin(time * 12 + i)), base.y * k, base.z * (0.94 + 0.1 * Math.cos(time * 10 + i)));
        m.rotation.y = time * (1.4 + i * 0.4) + i;
        m.rotation.z = Math.sin(time * 5 + i * 2) * 0.09;
      });
      if (f.light) f.light.intensity = (f.baseIntensity ?? 20) * (0.84 + 0.2 * Math.sin(time * 11 + ph) + 0.07 * Math.sin(time * 23.3 + ph));
      if (f.embers) f.embers.material.emissiveIntensity = 2.1 + 0.45 * Math.sin(time * 6 + ph);
    }
    // latarnie — mocniejsze nocą
    const night = animated.nightFactor ?? 0;
    for (const l of animated.lights) {
      const pl = l.group.userData.light;
      if (!pl) continue;
      if (l.baseIntensity == null) l.baseIntensity = pl.intensity;
      pl.intensity = l.baseIntensity * (0.42 + 0.9 * night) * (0.94 + 0.06 * Math.sin(time * 7 + l.group.position.x));
    }
    if (animated.ruinLight) animated.ruinLight.intensity = 22 + 7 * Math.sin(time * 2.2);
    if (animated.citadelLight) animated.citadelLight.intensity = 38 + 10 * Math.sin(time * 3.1);
    if (animated.cragLight) animated.cragLight.intensity = 13 + 4 * Math.sin(time * 2.7 + 1.2);

    // dym z kominów
    for (const sm of animated.smoke) {
      const t = (time * 0.16 + sm.phase) % 1;
      const rise = t * 4.6;
      sm.sprite.position.set(sm.origin.x + Math.sin(time * 0.7 + sm.phase * 9) * (0.15 + t * 0.7) + t * 0.9, sm.origin.y + rise, sm.origin.z + Math.cos(time * 0.6 + sm.phase * 7) * (0.1 + t * 0.4));
      const sc = 0.8 + t * 2.6;
      sm.sprite.scale.set(sc, sc, 1);
      sm.mat.opacity = Math.sin(Math.min(1, t * 1.35) * Math.PI) * 0.26 * (1 - t * 0.35);
    }

    // cząstki stref
    for (const mo of animated.motes) {
      if (mo.kind === 'circle') {
        mo.mesh.rotation.z += dt * mo.speed;
        mo.mat.opacity = mo.base + 0.1 * Math.sin(time * 1.8);
      } else {
        const t = time + mo.phase;
        mo.sprite.position.set(mo.bx + Math.sin(t * 0.45) * mo.amp, mo.by + Math.sin(t * 0.8 + mo.phase) * 0.7, mo.bz + Math.cos(t * 0.38) * mo.amp);
        mo.mat.opacity = mo.base * (0.55 + 0.45 * Math.sin(t * 1.4));
      }
    }

    // chmury
    for (const c of clouds) {
      c.sprite.position.x += c.speed * dt;
      if (c.sprite.position.x > 230) c.sprite.position.x = -230;
    }

    // deszcz
    if (rain.visible) {
      rain.position.set(lastPlayer.x, 0, lastPlayer.z);
      const wind = 5.5;
      for (let i = 0; i < RAIN_COUNT; i++) {
        const d = rainDrops[i];
        d.y -= d.s * dt; d.x += wind * dt * 0.4;
        if (d.y < -1) { d.y += 31; d.x = (rng() - 0.5) * 56; d.z = (rng() - 0.5) * 56; }
        if (d.x > 28) d.x -= 56;
        const o = i * 6;
        rainPos[o] = d.x; rainPos[o + 1] = d.y + 16; rainPos[o + 2] = d.z;
        rainPos[o + 3] = d.x + 0.09; rainPos[o + 4] = d.y + 16 - 1.15; rainPos[o + 5] = d.z + 0.04;
      }
      rainGeo.attributes.position.needsUpdate = true;
    }
  }

  applyTime(currentTimeKey);
  applyWeather(currentWeatherKey);

  return {
    colliders, animated, sun, hemi, ambient, water, sky, terrain, roads: roadGroup, trees,
    applyTime, applyWeather, update,
    getTime: () => currentTimeKey, getWeather: () => currentWeatherKey,
    distToRoad,
  };
}

// ---------------------------------------------------------------------------
// Drzewa — instanced mesh (sosny, liściaste, uschłe)
// ---------------------------------------------------------------------------
function buildTrees(scene, trees, rng) {
  const pines = trees.filter((t) => t.type === 'pine');
  const broads = trees.filter((t) => t.type === 'broad');
  const deads = trees.filter((t) => t.type === 'dead');
  const dummy = new THREE.Object3D();

  // pnie wszystkich drzew
  const trunkGeo = new THREE.CylinderGeometry(0.7, 1, 1, 6);
  trunkGeo.translate(0, 0.5, 0);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a3f2a, roughness: 0.96, flatShading: true });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, trees.length);
  trees.forEach((t, i) => {
    const y = heightAt(t.x, t.z);
    dummy.position.set(t.x, y - 0.12, t.z);
    dummy.rotation.set(0, t.seed, 0);
    dummy.scale.set(t.r, t.h, t.r);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);
    const c = new THREE.Color(t.type === 'dead' ? 0x4c4540 : 0x5e422c).multiplyScalar(0.82 + (i % 7) * 0.04);
    trunks.setColorAt(i, c);
  });
  trunks.castShadow = true; trunks.receiveShadow = true;
  scene.add(trunks);

  // sosny — 3 stożki
  const coneGeo = new THREE.ConeGeometry(1, 1, 7);
  coneGeo.translate(0, 0.5, 0);
  const pineMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
  const pineMesh = new THREE.InstancedMesh(coneGeo, pineMat, Math.max(1, pines.length * 3));
  let pi = 0;
  const matrix = new THREE.Matrix4(), local = new THREE.Matrix4(), q = new THREE.Quaternion();
  pines.forEach((t, ti) => {
    const y = heightAt(t.x, t.z) + t.h * 0.42;
    for (let k = 0; k < 3; k++) {
      const w = (1.75 - k * 0.42) * (0.82 + (t.seed % 1) * 0.35);
      const hh = (2.3 - k * 0.35) * (0.85 + (t.seed % 1) * 0.35);
      dummy.position.set(t.x, y + k * (t.h * 0.31), t.z);
      dummy.rotation.set(0, t.seed * 1.7 + k * 0.6, 0);
      dummy.scale.set(w, hh, w);
      dummy.updateMatrix();
      pineMesh.setMatrixAt(pi, dummy.matrix);
      const base = new THREE.Color(0x2f5c3e).lerp(new THREE.Color(0x4f7f4b), (ti % 9) / 9 + k * 0.05);
      pineMesh.setColorAt(pi, base.multiplyScalar(0.8 + ((ti + k) % 5) * 0.05));
      pi++;
    }
  });
  for (; pi < pines.length * 3; pi++) { dummy.position.set(0, -100, 0); dummy.scale.set(0.001, 0.001, 0.001); dummy.updateMatrix(); pineMesh.setMatrixAt(pi, dummy.matrix); }
  pineMesh.castShadow = true; pineMesh.receiveShadow = true;
  scene.add(pineMesh);

  // liściaste — 2 kłęby
  const icoGeo = new THREE.IcosahedronGeometry(1, 1);
  const broadMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, flatShading: true });
  const broadMesh = new THREE.InstancedMesh(icoGeo, broadMat, Math.max(1, broads.length * 2));
  let bi = 0;
  broads.forEach((t, ti) => {
    const y = heightAt(t.x, t.z) + t.h * 0.95;
    for (let k = 0; k < 2; k++) {
      const s = (k === 0 ? 2.05 : 1.5) * (0.8 + (t.seed % 1) * 0.45);
      dummy.position.set(t.x + (k ? 0.5 : -0.12) * (0.7 + t.seed * 0.1), y + (k ? t.h * 0.34 : 0), t.z + (k ? -0.3 : 0.15));
      dummy.rotation.set(t.seed + k, t.seed * 2.1, k * 0.5);
      dummy.scale.set(s * 1.08, s * 0.82, s);
      dummy.updateMatrix();
      broadMesh.setMatrixAt(bi, dummy.matrix);
      const base = new THREE.Color(0x4d7f3f).lerp(new THREE.Color(0x7da24c), (ti % 7) / 7 * 0.8 + k * 0.15);
      broadMesh.setColorAt(bi, base.multiplyScalar(0.8 + ((ti + k) % 5) * 0.05));
      bi++;
    }
  });
  for (; bi < broads.length * 2; bi++) { dummy.position.set(0, -100, 0); dummy.scale.set(0.001, 0.001, 0.001); dummy.updateMatrix(); broadMesh.setMatrixAt(bi, dummy.matrix); }
  broadMesh.castShadow = true; broadMesh.receiveShadow = true;
  scene.add(broadMesh);

  // uschłe drzewa — bezlistne konary (kilka grup)
  const deadMat = new THREE.MeshStandardMaterial({ color: 0x4a423d, roughness: 0.96, flatShading: true });
  for (const t of deads) {
    const y = heightAt(t.x, t.z);
    const g = new THREE.Group();
    g.position.set(t.x, y, t.z);
    const h = t.h + 1.2;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, t.r * 0.95, h, 6), deadMat);
    trunk.position.y = h / 2; trunk.castShadow = true; g.add(trunk);
    for (let k = 0; k < 4; k++) {
      const len = 1.5 + (k % 2) * 0.7;
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.13, len, 5), deadMat);
      const a = k * 1.6 + t.seed;
      branch.position.set(Math.cos(a) * len * 0.3, h * 0.62 + k * 0.42, Math.sin(a) * len * 0.3);
      branch.rotation.set(Math.sin(a) * 0.85, 0, Math.cos(a) * 0.85);
      branch.castShadow = true; g.add(branch);
    }
    g.rotation.y = t.seed * 2;
    scene.add(g);
  }
  void matrix; void local; void q;
}
