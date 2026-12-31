// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — stragan gracza „U Zdzisia”
// ─────────────────────────────────────────────────────────────

import * as THREE from 'three'
import {
  StaticBatch, mat, basicMat, texturedMat, shade, canvasTexture,
  signTexture, stripeTexture, valanceTexture, rugTexture, crtTexture,
  chalkTexture, priceTagTexture, addSignPlane,
} from './gfx.js'

function keyboardTexture() {
  return canvasTexture(256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#b7a688'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#4a4136'
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 12; col++) {
        if (row === 3 && col > 2 && col < 9) continue
        ctx.fillRect(8 + col * 20.2, 8 + row * 21, 16, 15)
      }
    }
    ctx.fillRect(68, 71, 120, 15)
  })
}

function addGarment(b, x, y, z, color, type = 'shirt', seed = 1) {
  const cm = mat(color)
  const dark = mat('#4a4037')
  b.box(dark, 0.035, 0.23, 0.035, x, y + 0.43, z + 0.02)
  if (type === 'jeans') {
    b.box(cm, 0.48, 0.2, 0.085, x, y + 0.3, z + 0.03, { rz: 0.015 })
    b.box(cm, 0.2, 0.68, 0.085, x - 0.125, y - 0.08, z + 0.035, { rz: 0.03 })
    b.box(cm, 0.2, 0.68, 0.085, x + 0.125, y - 0.08, z + 0.035, { rz: -0.03 })
    b.box(mat('#d8b56a'), 0.07, 0.11, 0.03, x - 0.125, y - 0.34, z + 0.085)
    b.box(mat('#d8b56a'), 0.07, 0.11, 0.03, x + 0.125, y - 0.34, z + 0.085)
  } else {
    const extra = type === 'jacket' ? 0.03 : 0.0
    b.box(cm, 0.47, 0.68, 0.1 + extra, x, y, z + 0.035, { rz: (seed % 3 - 1) * 0.03 })
    b.box(cm, 0.155, 0.52, 0.105 + extra, x - 0.3, y - 0.06, z + 0.035, { rz: -0.15 })
    b.box(cm, 0.155, 0.52, 0.105 + extra, x + 0.3, y - 0.06, z + 0.035, { rz: 0.15 })
    b.box(mat('#efe2c8'), 0.14, 0.16, 0.035, x, y + 0.27, z + 0.1)
    if (type === 'shirt') b.box(mat('#2d2a26'), 0.035, 0.6, 0.03, x, y, z + 0.095)
  }
}

export function createOwnStall(scene) {
  const b = new StaticBatch()
  const wood = mat('#6b452b')
  const woodDark = mat('#553621')
  const woodLight = mat('#c8995f')
  const pole = mat('#6f675d')
  const accent = '#b33a2e'
  const cream = '#efe2c4'

  // ── Dywan ──
  const rugTex = rugTexture()
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(7.1, 3.55), texturedMat(rugTex, { roughness: 1 }))
  rug.rotation.x = -Math.PI / 2
  rug.position.set(0, 0.02, 1.15)
  rug.receiveShadow = true
  scene.add(rug)

  // ── Markiza ──
  const cy = 3.62
  const cW = 7.7
  const cD = 4.4
  const czC = 1.13
  const canopyMat = texturedMat(stripeTexture(accent, cream, 10), { roughness: 0.95 })
  b.box(canopyMat, cW, 0.1, cD, 0, cy, czC, { cast: true })
  // falbana z przodu i po bokach
  const valTex = valanceTexture(accent, cream, 14)
  addSignPlane(scene, valTex, cW, 0.46, 0, cy - 0.05 - 0.23, czC + cD / 2 + 0.008, { transparent: true, alphaTest: 0.45, doubleSide: true })
  addSignPlane(scene, valTex, cD, 0.42, cW / 2 + 0.005, cy - 0.05 - 0.21, czC, { transparent: true, alphaTest: 0.45, doubleSide: true, ry: Math.PI / 2 })
  addSignPlane(scene, valTex, cD, 0.42, -cW / 2 - 0.005, cy - 0.05 - 0.21, czC, { transparent: true, alphaTest: 0.45, doubleSide: true, ry: -Math.PI / 2 })
  // słupki
  for (const sx of [-1, 1]) {
    b.box(pole, 0.095, cy, 0.095, sx * 3.66, cy / 2, 3.05, { cast: true })
    b.box(pole, 0.095, cy, 0.095, sx * 3.66, cy / 2, -0.82, { cast: true })
    b.box(pole, 0.055, 0.055, 0.85, sx * 3.66, 3.38, 2.6, { rx: 0.6 })
  }
  // żarówki pod markizą
  const bulbMat = basicMat('#ffd58f')
  for (let i = 0; i < 5; i++) {
    const x = -2.8 + i * 1.4
    b.box(mat('#4a4037'), 0.025, 0.14, 0.025, x, cy - 0.12, 2.92)
    b.ico(bulbMat, 0.075, 0, x, cy - 0.23, 2.92)
  }

  // ── Wielki szyld ──
  const signW = 5.8
  const signH = 1.04
  const sy = 4.64
  const sz = -0.7
  b.box(mat('#55211c'), signW + 0.24, signH + 0.24, 0.13, 0, sy, sz - 0.06, { cast: true })
  b.box(pole, 0.07, 0.62, 0.07, -signW * 0.33, sy - signH / 2 - 0.27, sz - 0.07)
  b.box(pole, 0.07, 0.62, 0.07, signW * 0.33, sy - signH / 2 - 0.27, sz - 0.07)
  const signTex = signTexture('U ZDZISIA', {
    w: 1152, h: 200, bg: '#f1e3c6', fg: '#5b241e', sub: 'UBRANIA • MODA • CIUCHY • OD 1980',
    subColor: '#8f2f27', stripe: accent, border: 9, size: 116, subSize: 0.3, padding: 46, grain: 0.1, seed: 17,
  })
  addSignPlane(scene, signTex, signW, signH, 0, sy, sz + 0.015)

  // ── Lada ──
  const counterZ = 2.6
  b.box(wood, 6.4, 0.92, 0.7, 0, 0.46, counterZ, { cast: true })
  b.box(woodLight, 6.74, 0.09, 0.86, 0, 0.955, counterZ, { cast: true })
  b.box(woodDark, 6.1, 0.36, 0.07, 0, 0.24, counterZ + 0.375)
  for (const sx of [-1, 1]) b.box(woodDark, 0.16, 0.95, 0.82, sx * 3.19, 0.475, counterZ)
  // pasy na ladzie
  b.box(mat('#a9794a'), 6.3, 0.07, 0.08, 0, 0.56, counterZ + 0.39)
  const bannerTex = signTexture('CIUCHY • MODA • TARGOWANIE', {
    w: 1152, h: 150, bg: '#8f2f27', fg: '#f4e6ca', sub: 'TARGOWANIE WSKAZANE • CENY PRZYSTĘPNE',
    subColor: '#f2d28e', stripe: '#d9b15c', border: 6, size: 68, subSize: 0.3, padding: 38, grain: 0.07, seed: 23,
  })
  addSignPlane(scene, bannerTex, 4.85, 0.47, 0, 0.62, counterZ + 0.416)
  // markizy nad ladą? nie – czysto

  // ── Radio Unitra ──
  const radioX = -2.0
  const radioZ = 2.62
  b.box(mat('#6a4630'), 0.62, 0.35, 0.23, radioX, 1.185, radioZ, { cast: true })
  b.box(mat('#d4c4a6'), 0.065, 0.35, 0.235, radioX + 0.1, 1.185, radioZ + 0.002)
  b.cyl(mat('#2c2b2a'), 0.115, 0.115, 0.035, 12, radioX - 0.13, 1.19, radioZ + 0.115, { rx: Math.PI / 2 })
  b.cyl(mat('#bd9f6b'), 0.055, 0.055, 0.04, 10, radioX - 0.13, 1.19, radioZ + 0.12, { rx: Math.PI / 2 })
  b.box(mat('#2c2b2a'), 0.035, 0.015, 0.02, radioX + 0.1, 1.25, radioZ + 0.125)
  b.box(mat('#c8b89a'), 0.022, 0.6, 0.022, radioX + 0.22, 1.62, radioZ - 0.05, { rz: -0.35 })

  // ── Ubrania na ladzie ──
  const stacks = [
    { x: -1.28, cols: ['#d08a48', '#c9783b', '#e0a05a'], tag: '34 zł' },
    { x: -0.52, cols: ['#b84a3c', '#a84236', '#c85a48'], tag: '58 zł' },
    { x: 0.26, cols: ['#386a66', '#2f5a58', '#4a7c76'], tag: '86 zł' },
    { x: 1.04, cols: ['#355f96', '#2c527f', '#416ea6'], tag: '295 zł' },
  ]
  for (const s of stacks) {
    s.cols.forEach((c, i) => {
      b.box(mat(c), 0.46 - i * 0.012, 0.078, 0.35 - i * 0.008, s.x + (i % 2 ? 0.012 : -0.012), 1.045 + i * 0.079, 2.57, { ry: (i - 1) * 0.06, cast: i === 2 })
    })
    const tagTex = priceTagTexture(s.tag, { fg: s.tag === '295 zł' ? '#254e82' : '#9a2f27' })
    addSignPlane(scene, tagTex, 0.3, 0.15, s.x, 0.9, counterZ + 0.3 + 0.13, { rx: -0.08 })
    // mały stojak z ceną na blacie
    b.box(mat('#e7d9bc'), 0.32, 0.035, 0.18, s.x, 1.065, 2.36, { rx: -0.25 })
  }
  const jeansSign = signTexture('JEANSY USA', {
    w: 512, h: 240, bg: '#f4ead2', fg: '#254e82', sub: '295 zł', subColor: '#9a2f27', border: 7,
    size: 68, subSize: 0.32, padding: 28, grain: 0.06, seed: 5,
  })
  addSignPlane(scene, jeansSign, 0.68, 0.32, 1.04, 1.43, 2.35, { rx: -0.2, ry: -0.04 })
  b.box(mat('#7a5a3c'), 0.05, 0.42, 0.05, 1.04, 1.21, 2.42)

  // ── Cennik ──
  addSignPlane(scene, chalkTexture(), 0.56, 0.66, 2.8, 1.53, 2.28, { rx: -0.16, ry: -0.24 })
  b.box(mat('#3a2a1e'), 0.62, 0.72, 0.05, 2.8, 1.52, 2.25, { rx: -0.16, ry: -0.24 })

  // ── Stanowisko komputerowe ──
  const dx = -2.58
  const dz = 0.6
  b.box(woodLight, 1.62, 0.075, 0.84, dx, 0.92, dz, { cast: true })
  for (const [lx, lz] of [[-0.72, -0.32], [0.72, -0.32], [-0.72, 0.32], [0.72, 0.32]]) {
    b.box(woodDark, 0.085, 0.9, 0.085, dx + lx, 0.45, dz + lz)
  }
  b.box(wood, 1.4, 0.22, 0.06, dx, 0.76, dz + 0.36)
  b.box(mat('#cdbc9c'), 0.84, 0.62, 0.62, dx - 0.02, 1.3, dz - 0.1, { cast: true })
  b.box(mat('#dbc9a8'), 0.9, 0.7, 0.07, dx - 0.02, 1.3, dz + 0.23, { cast: true })
  b.box(mat('#3c352c'), 0.66, 0.5, 0.04, dx - 0.02, 1.35, dz + 0.25)
  addSignPlane(scene, crtTexture(), 0.64, 0.48, dx - 0.02, 1.36, dz + 0.285)
  // szczeliny wentylacyjne i dioda
  for (let i = 0; i < 4; i++) b.box(mat('#9e8f76'), 0.36, 0.025, 0.02, dx - 0.02, 1.63, dz - 0.41)
  b.box(basicMat('#ff5c4a'), 0.055, 0.035, 0.025, dx + 0.32, 0.985, dz + 0.265)
  b.box(mat('#5a5142'), 0.15, 0.03, 0.025, dx + 0.16, 0.985, dz + 0.265)
  // klawiatura
  b.box(mat('#c4b392'), 0.84, 0.06, 0.3, dx + 0.03, 0.985, dz + 0.48, { rx: 0.06, cast: true })
  addSignPlane(scene, keyboardTexture(), 0.76, 0.245, dx + 0.03, 1.02, dz + 0.48, { rx: -Math.PI / 2 + 0.06 })
  // karteczki i dyskietka
  b.box(mat('#efe4cc'), 0.22, 0.015, 0.3, dx + 0.62, 0.97, dz - 0.18, { ry: 0.3 })
  b.box(mat('#2e3a52'), 0.17, 0.025, 0.17, dx - 0.68, 0.975, dz + 0.25, { ry: -0.25 })
  b.box(mat('#d7d0c2'), 0.1, 0.03, 0.05, dx - 0.68, 0.985, dz + 0.3, { ry: -0.25 })
  // zielona poświata CRT
  const glow = new THREE.PointLight('#79ff86', 1.6, 3.2, 2)
  glow.position.set(dx - 0.02, 1.45, dz + 0.78)
  scene.add(glow)

  // ── Wieszak z ubraniami (tył) ──
  const rz = -0.45
  b.box(pole, 0.07, 2.72, 0.07, -0.82, 1.36, rz)
  b.box(pole, 0.07, 2.72, 0.07, 3.28, 1.36, rz)
  b.box(mat('#55514b'), 4.18, 0.07, 0.07, 1.23, 2.7, rz)
  const rackItems = [
    [-0.4, '#b84a3c', 'shirt'], [0.14, '#d2b073', 'shirt'], [0.68, '#355f96', 'jacket'],
    [1.22, '#3e6c62', 'shirt'], [1.76, '#c9783b', 'jacket'], [2.3, '#d8c7a5', 'shirt'],
    [2.84, '#355f96', 'jeans'],
  ]
  rackItems.forEach(([x, c, t], i) => addGarment(b, x, 2.06, rz + 0.02, c, t, i))

  // ── Kartony i skrzynki ──
  const card = mat('#b28a5a')
  b.box(card, 0.78, 0.6, 0.68, 2.92, 0.3, 0.58, { ry: -0.08, cast: true })
  b.box(mat('#c9a675'), 0.5, 0.34, 0.46, 2.78, 0.78, 0.58, { ry: 0.16, cast: true })
  b.box(mat('#8f6b44'), 0.08, 0.01, 0.7, 2.92, 0.605, 0.58, { ry: -0.08 })
  const pewexLabel = signTexture('PEWEX', { w: 360, h: 128, bg: '#204f8c', fg: '#f8eed9', stripe: '#e0b33f', border: 6, size: 64, padding: 22, grain: 0.05 })
  addSignPlane(scene, pewexLabel, 0.46, 0.2, 2.9, 0.34, 0.925, { ry: -0.08 })
  b.box(card, 0.72, 0.56, 0.6, -1.3, 0.28, 0.05, { ry: 0.12, cast: true })
  b.box(mat('#c19b69'), 0.6, 0.42, 0.52, -1.22, 0.77, 0.06, { ry: -0.08, cast: true })

  // ── Dodatkowe plakaty na słupkach markizy ──
  const small = signTexture('OD 1980', { w: 256, h: 96, bg: '#f1e3c6', fg: '#8f2f27', border: 5, size: 46, padding: 16, grain: 0.07 })
  addSignPlane(scene, small, 0.7, 0.25, -3.66, 2.6, 3.12)
  addSignPlane(scene, small, 0.7, 0.25, 3.66, 2.6, 3.12)

  b.build(scene)
  return { glow }
}
