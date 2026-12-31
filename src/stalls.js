// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — stragany sąsiadów, kioski (Pewex, mleczarnia, Ruch)
// ─────────────────────────────────────────────────────────────

import * as THREE from 'three'
import {
  StaticBatch, mat, basicMat, texturedMat, signMat, shade, rng,
  signTexture, stripeTexture, valanceTexture, magazineTexture, pewexWindowTexture,
  milkBarTexture, posterTexture, addSignPlane, addBoardSign,
} from './gfx.js'
import { createPerson, makeVendorLook } from './people.js'

const FRUIT = ['#b3392f', '#c94b30', '#4f7a3b', '#5d3a72', '#d98f35', '#7f9a5e', '#d97a2e', '#c7a53d']
const BLOOMS = ['#d94b5a', '#f0c24a', '#e9dcc8', '#b45a9a', '#e67a3c', '#d7d0e8', '#c43a4a', '#f2e3a0']

function addHangingClothes(b, rz, cw, colors, seed = 1) {
  const pole = mat('#746c62')
  const bar = mat('#57534d')
  b.box(pole, 0.065, 2.55, 0.065, -cw * 0.4, 1.275, rz)
  b.box(pole, 0.065, 2.55, 0.065, cw * 0.4, 1.275, rz)
  b.box(bar, cw * 0.82, 0.065, 0.065, 0, 2.55, rz)
  const n = 6
  const r = rng(seed * 13 + 5)
  for (let i = 0; i < n; i++) {
    const x = -cw * 0.32 + i * (cw * 0.64 / (n - 1))
    const col = mat(colors[Math.floor(r() * colors.length)])
    const y = 2.05 + (r() - 0.5) * 0.05
    b.box(mat('#4a4037'), 0.035, 0.24, 0.035, x, 2.44, rz + 0.01)
    b.box(col, 0.45, 0.68 + r() * 0.1, 0.085, x, y, rz + 0.03, { rz: (r() - 0.5) * 0.08 })
    b.box(col, 0.15, 0.5, 0.09, x - 0.295, y - 0.06, rz + 0.03, { rz: -0.16 })
    b.box(col, 0.15, 0.5, 0.09, x + 0.295, y - 0.06, rz + 0.03, { rz: 0.16 })
    b.box(mat('#efe2c8'), 0.13, 0.15, 0.03, x, y + 0.26, rz + 0.08)
  }
}

function addClothesCounter(b, cz, topY, cw, accent, seed = 1) {
  const r = rng(seed * 7 + 3)
  const cols = ['#c9783b', '#b84a3c', '#3f6f66', '#355f96', '#c9b383', '#6b4f2d', '#7b3b45', '#e2d5b8']
  for (const dx of [-0.3, 0.05, 0.34]) {
    const x = cw * dx
    const n = 2 + Math.floor(r() * 2)
    for (let i = 0; i < n; i++) {
      b.box(mat(cols[Math.floor(r() * cols.length)]), 0.44 - i * 0.015, 0.075, 0.34, x + (r() - 0.5) * 0.03, topY + 0.04 + i * 0.075, cz + 0.04, { ry: (r() - 0.5) * 0.18 })
    }
  }
  // mały ręcznik / metka na ladzie
  b.box(mat(accent), 0.34, 0.03, 0.2, 0, topY + 0.035, cz - 0.1, { ry: 0.15 })
}

function stallClothes(g, b, cfg, cw, D, cz, topY, rz) {
  addHangingClothes(b, rz, cw, cfg.clothes || ['#b84a3c', '#d7c4a0', '#386a66', '#c9783b', '#355f96', '#d2b56b'], cfg.seed)
  addClothesCounter(b, cz, topY, cw, cfg.accent, cfg.seed)
  // skrzynia z przodu
  b.box(mat('#8b623d'), 0.85, 0.5, 0.55, cw * 0.42, 0.25, D / 2 + 0.2)
  b.box(mat('#6d4a2d'), 0.9, 0.07, 0.6, cw * 0.42, 0.52, D / 2 + 0.2)
}

function stallProduce(g, b, cfg, cw, D, cz, topY, rz, seed) {
  const r = rng(seed * 19 + 1)
  // słoiki i skrzynki na zapleczu
  for (let i = 0; i < 4; i++) {
    b.box(mat('#a97c4f'), 0.48, 0.32, 0.36, -cw * 0.33 + i * 0.5, 0.16, rz)
    for (let j = 0; j < 3; j++) {
      b.ico(mat(FRUIT[Math.floor(r() * FRUIT.length)]), 0.09, 0, -cw * 0.33 + i * 0.5 + (j - 1) * 0.11, 0.38, rz + (r() - 0.5) * 0.12)
    }
  }
  // skrzynki na blacie
  for (let i = 0; i < 4; i++) {
    const x = -cw * 0.33 + i * cw * 0.22
    b.box(mat('#b08a5a'), 0.68, 0.11, 0.44, x, topY + 0.07, cz)
    b.box(mat('#8d6b44'), 0.68, 0.04, 0.46, x, topY + 0.16, cz)
    const col = FRUIT[i % FRUIT.length]
    const col2 = FRUIT[(i + 3) % FRUIT.length]
    for (let j = 0; j < 9; j++) {
      b.ico(mat(j % 4 === 0 ? col2 : col), 0.105, 0, x + ((j % 3) - 1) * 0.19 + (r() - 0.5) * 0.04, topY + 0.23 + (j > 5 ? 0.1 : 0), cz + (Math.floor(j / 3) - 1) * 0.13)
    }
    // tabliczka
    b.box(mat('#efe2c4'), 0.34, 0.16, 0.03, x, topY + 0.02, cz + 0.27, { rx: -0.25 })
    b.box(mat('#9f322b'), 0.2, 0.035, 0.04, x, topY + 0.03, cz + 0.29, { rx: -0.25 })
  }
  // waga szalkowa
  b.box(mat('#8d8a84'), 0.12, 0.42, 0.12, cw * 0.37, topY + 0.25, cz - 0.02)
  b.box(mat('#6f6d68'), 0.85, 0.06, 0.08, cw * 0.37, topY + 0.46, cz - 0.02)
  b.cyl(mat('#8b8882'), 0.2, 0.15, 0.08, 10, cw * 0.37 - 0.42, topY + 0.52, cz - 0.02)
  b.cyl(mat('#8b8882'), 0.2, 0.15, 0.08, 10, cw * 0.37 + 0.42, topY + 0.52, cz - 0.02)
}

function stallFlowers(g, b, cfg, cw, D, cz, topY, rz, seed) {
  const r = rng(seed * 23 + 7)
  const buckets = [
    [-cw * 0.34, 0, cz + 0.04, .62], [-cw * 0.12, 0, cz + 0.04, .66],
    [cw * 0.12, 0, cz - 0.04, .6], [cw * 0.33, 0, cz + 0.02, .64],
    [-cw * 0.42, 1, D / 2 + 0.25, .72], [-cw * 0.14, 1, D / 2 + 0.3, .78], [cw * 0.2, 1, D / 2 + 0.25, .7],
  ]
  for (const [x, onGround, z, h] of buckets) {
    const baseY = onGround ? 0 : topY
    const bucketMat = mat(r() > 0.5 ? '#6e7f8d' : '#8e9aa3', { metalness: 0.25, roughness: 0.5 })
    b.cyl(bucketMat, 0.19, 0.15, 0.32, 10, x, baseY + 0.16, z)
    const count = 6
    for (let j = 0; j < count; j++) {
      const fx = x + (r() - 0.5) * 0.34
      const fz = z + (r() - 0.5) * 0.26
      const fh = h + (r() - 0.5) * 0.18
      b.box(mat('#4c7040'), 0.025, fh, 0.025, fx, baseY + 0.32 + fh / 2 - 0.05, fz, { rz: (r() - 0.5) * 0.16 })
      b.ico(mat(BLOOMS[Math.floor(r() * BLOOMS.length)]), 0.105, 0, fx, baseY + 0.34 + fh - 0.04, fz)
      b.ico(mat('#e8c24f'), 0.045, 0, fx, baseY + 0.38 + fh - 0.04, fz + 0.07)
    }
  }
  // wiszące pęki u góry
  for (const dx of [-0.3, 0.28]) {
    b.box(mat('#5b4a38'), 0.03, 0.35, 0.03, cw * dx, 2.55, rz + 0.02)
    b.ico(mat(BLOOMS[dx > 0 ? 1 : 0]), 0.22, 0, cw * dx, 2.36, rz + 0.04, { sy: 1.15 })
  }
}

function buildStall(scene, cfg, vendors) {
  const g = new THREE.Group()
  g.position.set(cfg.x, 0, cfg.z)
  g.rotation.y = cfg.ry || 0
  scene.add(g)
  const b = new StaticBatch()
  const W = cfg.width || 4.6
  const D = cfg.depth || 3.2
  const accent = cfg.accent
  const cream = cfg.cream || '#efe2c4'
  const cw = W * 0.92
  const cz = D / 2 - 0.36
  const ch = 0.92
  const topY = ch + 0.075
  const rz = -D / 2 + 0.38

  // dywanik / wycieraczka
  b.box(mat(shade(accent, -0.32)), W + 0.7, 0.02, D + 0.55, 0, 0.012, 0.08)
  b.box(mat('#c9b17d'), W + 0.4, 0.023, D + 0.25, 0, 0.013, 0.08)
  b.box(mat(shade(accent, -0.32)), W + 0.26, 0.025, D + 0.11, 0, 0.014, 0.08)

  // lada
  const wood = mat('#6b462c')
  b.box(wood, cw, ch, 0.62, 0, ch / 2, cz)
  b.box(mat('#c79a60'), cw + 0.22, 0.09, 0.8, 0, ch + 0.045, cz)
  b.box(mat(shade('#6b462c', -0.07)), cw, 0.36, 0.06, 0, 0.27, cz + 0.34)
  b.box(mat(shade(accent, -0.12)), cw * 0.94, 0.075, 0.08, 0, 0.55, cz + 0.345)

  const banner = signTexture(cfg.name, {
    w: 900, h: 170, bg: accent, fg: '#f7ecd5', sub: cfg.sub || null, subColor: '#ffe1a3',
    border: 6, size: 86, subSize: 0.27, padding: 34, grain: 0.05, seed: cfg.seed + 2,
  })
  addSignPlane(g, banner, cw * 0.82, 0.48, 0, 0.38, cz + 0.385)

  if (cfg.type === 'produce') stallProduce(g, b, cfg, cw, D, cz, topY, rz, cfg.seed)
  else if (cfg.type === 'flowers') stallFlowers(g, b, cfg, cw, D, cz, topY, rz, cfg.seed)
  else stallClothes(g, b, cfg, cw, D, cz, topY, rz)

  // markiza
  const cW = W + 0.65
  const cD = D + 0.95
  const cy = 3.08
  const czC = 0.1
  const canopy = texturedMat(stripeTexture(accent, cream, 8), { roughness: 0.95 })
  b.box(canopy, cW, 0.11, cD, 0, cy, czC, { cast: true })
  // falbanka
  const valTex = valanceTexture(accent, cream, 12)
  addSignPlane(g, valTex, cW, 0.46, 0, cy - 0.05 - 0.23, czC + cD / 2 + 0.006, { transparent: true, alphaTest: 0.45, doubleSide: true })
  addSignPlane(g, valTex, cW, 0.4, 0, cy - 0.05 - 0.2, czC - cD / 2 - 0.006, { transparent: true, alphaTest: 0.45, doubleSide: true, ry: Math.PI })
  // słupki
  const pole = mat('#6f675d')
  for (const sx of [-1, 1]) {
    b.box(pole, 0.085, cy, 0.085, sx * (cW / 2 - 0.12), cy / 2, czC + cD / 2 - 0.16, { cast: true })
    b.box(pole, 0.085, cy, 0.085, sx * (cW / 2 - 0.12), cy / 2, czC - cD / 2 + 0.16, { cast: true })
    // zastrzał
    b.box(pole, 0.05, 0.05, 0.8, sx * (cW / 2 - 0.12), 2.92, czC + cD / 2 - 0.45, { rx: 0.65 })
  }
  // szyld nad markizą
  const signW = W * 0.82
  const signH = 0.68
  const sy = cy + 0.62
  const sz = czC + cD / 2 - 0.2
  b.box(mat(shade(accent, -0.3)), signW + 0.18, signH + 0.18, 0.1, 0, sy, sz - 0.06)
  b.box(pole, 0.06, 0.55, 0.06, -signW * 0.36, sy - signH / 2 - 0.22, sz - 0.07)
  b.box(pole, 0.06, 0.55, 0.06, signW * 0.36, sy - signH / 2 - 0.22, sz - 0.07)
  const tex = signTexture(cfg.name, {
    w: 900, h: 150, bg: cream, fg: shade(accent, -0.25), sub: cfg.sub || null, subColor: shade(accent, -0.15),
    stripe: accent, border: 7, size: 82, subSize: 0.28, padding: 34, grain: 0.09, seed: cfg.seed + 5,
  })
  addSignPlane(g, tex, signW, signH, 0, sy, sz + 0.01)

  // skrzynki po bokach
  b.box(mat('#98754d'), 0.62, 0.42, 0.5, -cw * 0.46, 0.21, cz + 0.48, { ry: 0.16 })
  b.box(mat('#805f3d'), 0.5, 0.3, 0.4, cw * 0.45, 0.15, cz + 0.5, { ry: -0.2, cast: true })

  b.build(g)

  // sprzedawca za ladą
  const vendor = createPerson(makeVendorLook(cfg.seed))
  vendor.position.set(cfg.type === 'clothes' ? 0.15 : -0.3, 0, -0.02)
  vendor.rotation.y = 0.05
  g.add(vendor)
  vendors.push(vendor)
  return g
}

function buildKiosk(scene, cfg) {
  const g = new THREE.Group()
  g.position.set(cfg.x, 0, cfg.z)
  g.rotation.y = cfg.ry || 0
  scene.add(g)
  const b = new StaticBatch()
  const W = cfg.w
  const D = cfg.d
  const H = cfg.h
  const body = mat(cfg.color)
  b.box(body, W, H, D, 0, H / 2, 0)
  b.box(mat(shade(cfg.color, -0.12)), W + 0.2, 0.45, D + 0.2, 0, 0.225, 0)
  b.box(mat('#524e49'), W + 0.5, 0.26, D + 0.5, 0, H + 0.13, 0)
  b.box(mat('#3f3c38'), W + 0.2, 0.3, 0.2, 0, H + 0.4, D / 2 + 0.02)

  // witryna
  const winW = W * 0.62
  const winX = -W * 0.12
  const winZ = D / 2 + 0.1
  b.box(mat('#2a3b44', { roughness: 0.3, metalness: 0.15 }), winW + 0.16, 2.12, 0.12, winX, 1.78, winZ)
  if (cfg.windowTexture) {
    addSignPlane(g, cfg.windowTexture, winW, 1.92, winX, 1.78, winZ + 0.075)
  } else {
    b.box(mat('#f2d391', { emissive: '#f0b660', emissiveIntensity: 0.55, roughness: 0.6 }), winW - 0.12, 1.9, 0.05, winX, 1.78, winZ + 0.07)
  }
  // drzwi
  b.box(mat('#4a3325'), 0.78, 2.15, 0.12, W * 0.36, 1.22, D / 2 + 0.08)
  b.box(mat('#2b3b44', { roughness: 0.3 }), 0.5, 1.0, 0.06, W * 0.36, 1.68, D / 2 + 0.15)
  // daszek
  if (cfg.awning) {
    const awnMat = texturedMat(stripeTexture(cfg.awning, '#efe2c4', 8))
    b.box(awnMat, W * 0.92, 0.09, 1.05, 0, 2.78, D / 2 + 0.48, { rx: 0.2, cast: true })
  }
  // szyld
  const tex = signTexture(cfg.name, {
    w: 900, h: 160, bg: cfg.signBg || '#efe2c4', fg: cfg.signFg || '#2c2118',
    sub: cfg.sub || null, subColor: cfg.subColor || null, stripe: cfg.stripe || null,
    border: 8, size: 88, subSize: 0.28, padding: 36, grain: 0.08, seed: cfg.seed || 3,
  })
  const sw = W * 0.88
  b.box(mat(cfg.board || '#302a25'), sw + 0.18, 0.92, 0.12, 0, H - 0.2, D / 2 + 0.02)
  addSignPlane(g, tex, sw, 0.78, 0, H - 0.2, D / 2 + 0.09)
  b.build(g)
  return g
}

export function createStalls(scene) {
  const vendors = []
  // Stragany wokół placu
  buildStall(scene, {
    x: -8.3, z: 1.45, ry: 0.24, width: 4.6, depth: 3.2, type: 'clothes', seed: 3,
    accent: '#3a6a5c', name: 'MODA MĘSKA', sub: 'U ZBYSZKA • OD 30 ZŁ',
    clothes: ['#6b5b45', '#3a5b70', '#9c5a3a', '#b9aa8d', '#4e5f3b', '#7b3b45'],
  }, vendors)
  buildStall(scene, {
    x: 8.35, z: 1.5, ry: -0.24, width: 4.7, depth: 3.2, type: 'clothes', seed: 8,
    accent: '#2d4f7c', name: 'TEKSAS & DŻINSY', sub: 'TOWAR Z IMPORTU',
    clothes: ['#355f96', '#3f6f9a', '#56789b', '#b84a3c', '#d9c9a8', '#2c3e59'],
  }, vendors)
  buildStall(scene, {
    x: -8.6, z: 8.45, ry: 0.36, width: 4.5, depth: 3.0, type: 'produce', seed: 14,
    accent: '#4f7a3f', name: 'WARZYWA I OWOCE', sub: 'ŚWIEŻE • CODZIENNIE',
  }, vendors)
  buildStall(scene, {
    x: 8.6, z: 8.4, ry: -0.36, width: 4.4, depth: 3.0, type: 'flowers', seed: 21,
    accent: '#b3423a', name: 'KWIATY', sub: 'CIĘTE I DONICZKOWE',
  }, vendors)

  // Kioski z tyłu placu
  buildKiosk(scene, {
    x: -7.35, z: -8.15, w: 4.8, d: 3.1, h: 3.25, color: '#b9ac92', board: '#5a4e42',
    name: 'BAR MLECZNY', sub: 'ZUPA 5 zł • PLACEK 8 zł', signBg: '#f0e4ca', signFg: '#9e2f29',
    stripe: '#9e2f29', awning: '#4f7048', windowTexture: milkBarTexture(), seed: 31,
  })
  buildKiosk(scene, {
    x: 7.55, z: -8.25, w: 5.2, d: 3.3, h: 3.45, color: '#b5b0a5', board: '#1d3b63',
    name: 'PEWEX', sub: 'TOWARY Z IMPORTU', signBg: '#204f8c', signFg: '#f8eed9', subColor: '#ffd766',
    stripe: '#e0b33f', awning: '#234f8a', windowTexture: pewexWindowTexture(), seed: 37,
  })
  buildKiosk(scene, {
    x: -12.55, z: -8.0, w: 2.1, d: 1.8, h: 2.65, color: '#d4c5a6', board: '#5a2a24',
    name: 'RUCH', sub: 'PISMA • KSIĄŻKI', signBg: '#b3362c', signFg: '#f7ecd5', stripe: '#f7ecd5',
    windowTexture: magazineTexture(), awning: null, seed: 43,
  })

  return { vendors }
}
