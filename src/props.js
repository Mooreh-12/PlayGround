// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — latarnie, girlandy, maluchy, plakaty, rekwizyty
// ─────────────────────────────────────────────────────────────

import * as THREE from 'three'
import {
  StaticBatch, mat, basicMat, texturedMat, shade, rng, FLAG_GEO,
  posterTexture, addSignPlane, signTexture, billboardTexture,
} from './gfx.js'

const FLAG_COLORS = ['#b33a2f', '#f0e2c6', '#d7a53a', '#3f6b4a', '#315a86', '#c8683a']

export function createBunting(scene, p1, p2, sag = 0.8, count = 22, seed = 1) {
  const g = new THREE.Group()
  scene.add(g)
  const curve = t => {
    const x = p1[0] + (p2[0] - p1[0]) * t
    const z = p1[2] + (p2[2] - p1[2]) * t
    const y = p1[1] + (p2[1] - p1[1]) * t - sag * 4 * t * (1 - t)
    return new THREE.Vector3(x, y, z)
  }
  // sznurek
  const pts = []
  for (let i = 0; i <= 40; i++) pts.push(curve(i / 40))
  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: '#3d3731' }),
  )
  g.add(line)

  // chorągiewki – instanced per kolor
  const dummy = new THREE.Object3D()
  const perColor = FLAG_COLORS.map(() => [])
  const r = rng(seed * 31 + 9)
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count
    const pos = curve(t)
    perColor[(i + Math.floor(r() * 2)) % FLAG_COLORS.length].push({ pos, tilt: (r() - 0.5) * 0.35, s: 0.86 + r() * 0.26 })
  }
  const dir = new THREE.Vector3(p2[0] - p1[0], 0, p2[2] - p1[2]).normalize()
  const yaw = Math.atan2(dir.x, dir.z) + Math.PI / 2
  perColor.forEach((list, ci) => {
    if (!list.length) return
    const mesh = new THREE.InstancedMesh(FLAG_GEO, mat(FLAG_COLORS[ci], { side: THREE.DoubleSide, roughness: 0.9 }), list.length)
    list.forEach((f, i) => {
      dummy.position.copy(f.pos)
      dummy.rotation.set(0, yaw, f.tilt)
      dummy.scale.setScalar(f.s)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
    mesh.frustumCulled = false
    g.add(mesh)
  })
  return g
}

export function createLamppost(scene, x, z, height = 5.3) {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  scene.add(g)
  const b = new StaticBatch()
  const green = mat('#3e4b43', { roughness: 0.6, metalness: 0.25 })
  b.cyl(green, 0.3, 0.38, 0.26, 10, 0, 0.13, 0)
  b.cyl(green, 0.2, 0.28, 0.34, 10, 0, 0.42, 0)
  b.cyl(green, 0.065, 0.1, height, 8, 0, height / 2 + 0.2, 0, { cast: true })
  b.ico(green, 0.105, 0, 0, height + 0.26, 0)
  // ramiona
  const ay = height - 0.22
  b.box(green, 1.65, 0.07, 0.07, 0, ay, 0, { cast: true })
  for (const sx of [-1, 1]) {
    b.box(green, 0.055, 0.34, 0.055, sx * 0.72, ay - 0.16, 0)
    b.cyl(green, 0.07, 0.27, 0.2, 10, sx * 0.72, ay - 0.38, 0, { cast: true })
    b.ico(basicMat('#ffe2a4'), 0.12, 0, sx * 0.72, ay - 0.48, 0, { cast: false })
  }
  // stara tabliczka z numerem
  const tag = signTexture('TARG 1980', {
    w: 360, h: 110, bg: '#e9dcc1', fg: '#2c3f36', border: 7, size: 52, padding: 22, grain: 0.1, seed: Math.floor(x * 7 + 30),
  })
  b.box(mat('#39463f'), 0.66, 0.24, 0.05, 0, 2.35, 0.09)
  addSignPlane(g, tag, 0.6, 0.19, 0, 2.35, 0.12)
  b.build(g)
  return g
}

function createCar(scene, { x, z, ry = 0, color = '#e2cf8c', kind = 'maluch', roofSign = null, stripe = null, sideText = null }) {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = ry
  scene.add(g)
  const b = new StaticBatch()
  const body = mat(color, { roughness: 0.55, metalness: 0.15 })
  const glass = mat('#2b3d47', { roughness: 0.22, metalness: 0.25 })
  const chrome = mat('#b6b9b7', { roughness: 0.35, metalness: 0.55 })
  const black = mat('#1b1b1c', { roughness: 0.9 })
  const lightMat = basicMat('#ffe7a8')
  const redMat = basicMat('#b9322a')
  const big = kind === 'duzy'
  const W = big ? 1.58 : 1.38
  const L = big ? 3.9 : 2.85

  // koła
  const wz = big ? 1.24 : 0.86
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      b.cyl(black, 0.32, 0.32, 0.2, 12, sx * (W / 2 - 0.02), 0.32, sz * wz, { rz: Math.PI / 2, cast: true })
      b.cyl(chrome, 0.15, 0.15, 0.215, 10, sx * (W / 2 - 0.01), 0.32, sz * wz, { rz: Math.PI / 2 })
    }
  }
  // nadwozie
  b.box(body, W, 0.52, L, 0, 0.62, 0, { cast: true })
  b.box(body, W * 0.94, 0.22, L * 0.24, 0, 0.91, L * 0.36, { cast: true })
  if (big) b.box(body, W * 0.94, 0.22, L * 0.2, 0, 0.91, -L * 0.39, { cast: true })
  // kabina
  const cabL = big ? 1.72 : 1.42
  const cabZ = big ? -0.1 : -0.22
  const cabH = big ? 0.64 : 0.6
  b.box(body, W * 0.88, cabH, cabL, 0, 0.9 + cabH / 2, cabZ, { cast: true })
  // szyby
  b.box(glass, W * 0.74, cabH * 0.66, 0.06, 0, 0.93 + cabH / 2, cabZ + cabL / 2 + 0.035, { rx: -0.05 })
  b.box(glass, W * 0.72, cabH * 0.62, 0.06, 0, 0.93 + cabH / 2, cabZ - cabL / 2 - 0.035)
  for (const sx of [-1, 1]) {
    b.box(glass, 0.06, cabH * 0.56, cabL * 0.38, sx * (W * 0.44 + 0.03), 0.95 + cabH / 2, cabZ + cabL * 0.24)
    b.box(glass, 0.06, cabH * 0.56, cabL * 0.34, sx * (W * 0.44 + 0.03), 0.95 + cabH / 2, cabZ - cabL * 0.22)
    // lusterka
    b.box(black, 0.11, 0.075, 0.05, sx * (W / 2 + 0.08), 1.08, cabZ + cabL / 2 - 0.18)
    // zderzaki
    b.box(chrome, 0.3, 0.1, 0.12, sx * (W / 2 - 0.25), 0.5, L / 2 + 0.05)
    b.box(chrome, 0.3, 0.1, 0.12, sx * (W / 2 - 0.25), 0.5, -L / 2 - 0.05)
  }
  // reflektory i światła
  for (const sx of [-1, 1]) {
    b.cyl(lightMat, 0.115, 0.115, 0.06, 10, sx * W * 0.31, 0.72, L / 2 + 0.015, { rx: Math.PI / 2 })
    b.box(redMat, 0.2, 0.11, 0.05, sx * W * 0.32, 0.72, -L / 2 - 0.015)
  }
  // tablica rejestracyjna
  b.box(mat('#efe8d8'), 0.44, 0.13, 0.04, 0, 0.48, L / 2 + 0.12)
  b.box(mat('#1d1d1d'), 0.3, 0.035, 0.045, 0, 0.49, L / 2 + 0.14)
  // pasek / napis
  if (stripe) {
    b.box(mat(stripe), W + 0.015, 0.16, L * 0.72, 0, 0.7, 0.08)
  }
  if (sideText) {
    const tex = signTexture(sideText, { w: 512, h: 110, bg: '#e7ecec', fg: '#1f3f74', border: 4, size: 68, padding: 20, grain: 0.06, seed: 12 })
    for (const sx of [-1, 1]) {
      addSignPlane(g, tex, 1.25, 0.27, sx * (W / 2 + 0.02), 0.76, 0.2, { ry: sx * Math.PI / 2 })
    }
  }
  if (roofSign) {
    const tex = signTexture(roofSign, { w: 512, h: 130, bg: '#1f3f74', fg: '#fff4df', border: 6, size: 70, padding: 22, grain: 0.05, seed: 8 })
    b.box(mat('#1b2c47'), 0.96, 0.3, 0.24, 0, 0.9 + cabH + 0.16, cabZ + 0.1)
    addSignPlane(g, tex, 0.88, 0.23, 0, 0.9 + cabH + 0.16, cabZ + 0.225)
  }
  // antena
  b.box(mat('#3a3a3a'), 0.025, 0.9, 0.025, W * 0.3, 0.9 + cabH + 0.4, cabZ - cabL * 0.35, { rx: -0.3 })
  b.build(g)
  return g
}

function createPosterBoard(scene, { x, z, ry = 0, poster, w = 1.15, h = 1.52, stand = 0.45, seed = 1, legs = true }) {
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = ry
  scene.add(g)
  const b = new StaticBatch()
  const frame = mat('#60452e')
  const bottom = stand + h / 2
  if (legs) {
    b.box(frame, 0.09, bottom + h / 2 + 0.1, 0.09, -w / 2 - 0.06, (bottom + h / 2) / 2, 0, { cast: true })
    b.box(frame, 0.09, bottom + h / 2 + 0.1, 0.09, w / 2 + 0.06, (bottom + h / 2) / 2, 0, { cast: true })
    b.box(frame, w + 0.3, 0.09, 0.12, 0, bottom + 0.3, -0.02)
    b.box(frame, 0.07, 0.07, 0.9, 0, bottom - h / 2 - 0.27, -0.26, { rx: 0.65 })
  } else {
    b.box(frame, w + 0.22, h + 0.22, 0.14, 0, bottom, -0.07)
  }
  b.box(frame, w + 0.18, 0.1, 0.14, 0, bottom + h / 2 + 0.05, -0.04)
  b.box(frame, w + 0.18, 0.1, 0.14, 0, bottom - h / 2 - 0.05, -0.04)
  b.build(g)
  addSignPlane(g, poster, w, h, 0, bottom, 0.015)
  return g
}

export function createProps(scene) {
  createLamppost(scene, -5.45, 6.3, 5.35)
  createLamppost(scene, 5.5, 6.3, 5.35)

  // Girlandy chorągiewek
  createBunting(scene, [-9.55, 3.95, -6.75], [10.05, 3.95, -6.82], 0.8, 28, 4)
  createBunting(scene, [-5.45, 5.12, 6.3], [5.5, 5.12, 6.3], 0.72, 22, 9)

  // Maluch i milicyjny duży Fiat
  createCar(scene, { x: -12.45, z: -3.1, ry: 0.15, color: '#e3d08c', kind: 'maluch' })
  createCar(scene, { x: 12.55, z: -3.45, ry: -0.13, color: '#c7d7de', kind: 'duzy', roofSign: 'MILICJA', stripe: '#2b4e85' })

  // Plakaty na stojakach
  const p1 = posterTexture({ top: 'TARGOWISKO MIEJSKIE', title: 'KUPUJ TANIO', sub: 'I SMACZNIE!', bg: '#efe1c2', fg: '#25201c', accent: '#b1372e', motif: 'sun' })
  const p2 = posterTexture({ top: 'PEWEX ZAPRASZA', title: 'MODA Z ZACHODU', sub: 'DOSTĘPNA OD RĘKI', bg: '#1e4a82', fg: '#f5ead3', accent: '#e0b33f', motif: 'diamond' })
  const p3 = posterTexture({ top: 'KAMPANIA SPOŁECZNA', title: 'CZYSTE TARGOWISKO', sub: 'TO NASZA WSPÓLNA SPRAWA', bg: '#e7d8b8', fg: '#2b342c', accent: '#3f6b4a', motif: 'bars' })
  createPosterBoard(scene, { x: -4.35, z: -5.35, ry: 0.14, poster: p1, w: 1.12, h: 1.5, stand: 0.55, seed: 1 })
  createPosterBoard(scene, { x: 4.45, z: -5.5, ry: -0.16, poster: p2, w: 1.1, h: 1.46, stand: 0.55, seed: 2 })
  createPosterBoard(scene, { x: -4.2, z: 4.5, ry: 0.35, poster: p3, w: 0.92, h: 1.22, stand: 0.42, seed: 3, legs: true })

  // Skrzynki i kosze w zaułkach
  const b = new StaticBatch()
  const crate = mat('#8f6c45')
  b.box(crate, 0.8, 0.55, 0.62, -11.4, 0.275, 4.1, { ry: 0.2, cast: true })
  b.box(mat('#a17c53'), 0.7, 0.48, 0.55, -11.5, 0.8, 4.15, { ry: -0.1, cast: true })
  b.box(crate, 0.78, 0.5, 0.6, 11.5, 0.25, 4.4, { ry: -0.25, cast: true })
  b.cyl(mat('#4e5d50'), 0.26, 0.21, 0.62, 10, -12.1, 0.31, 6.2)
  b.cyl(mat('#3c4940'), 0.28, 0.28, 0.05, 10, -12.1, 0.63, 6.2)
  b.cyl(mat('#4e5d50'), 0.26, 0.21, 0.62, 10, 12.15, 0.31, 6.1)
  b.cyl(mat('#3c4940'), 0.28, 0.28, 0.05, 10, 12.15, 0.63, 6.1)
  b.build(scene)
}
