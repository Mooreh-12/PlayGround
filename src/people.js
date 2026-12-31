// ─────────────────────────────────────────────────────────────
//  Proceduralne, niskopoligonowe postaci w stylu PRL
// ─────────────────────────────────────────────────────────────

import * as THREE from 'three'

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1)
const HEAD_GEO = new THREE.IcosahedronGeometry(1, 1)
const HAIR_GEO = new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.56)
const SKIRT_GEO = new THREE.CylinderGeometry(0.78, 1.15, 1, 8)
const CYL_GEO = new THREE.CylinderGeometry(1, 1, 1, 10)
const MATS = new Map()

function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts)
  if (!MATS.has(key)) {
    MATS.set(key, new THREE.MeshStandardMaterial({
      color, roughness: 0.88, metalness: 0.0, flatShading: true, ...opts,
    }))
  }
  return MATS.get(key)
}

function part(parent, geo, material, sx, sy, sz, x, y, z, opts = {}) {
  const m = new THREE.Mesh(geo, material)
  m.scale.set(sx, sy, sz)
  m.position.set(x, y, z)
  if (opts.rx) m.rotation.x = opts.rx
  if (opts.ry) m.rotation.y = opts.ry
  if (opts.rz) m.rotation.z = opts.rz
  m.castShadow = opts.cast !== false
  m.receiveShadow = false
  parent.add(m)
  return m
}

function box(parent, material, sx, sy, sz, x, y, z, opts = {}) {
  return part(parent, UNIT_BOX, material, sx, sy, sz, x, y, z, opts)
}

const SKINS = ['#e3b08b', '#d9a37c', '#c98f68', '#efc09c', '#c58c61', '#e8b895']
const HAIRS = ['#2c211a', '#4a3323', '#6a4a2f', '#8a6a45', '#3a2a20', '#5a3a26', '#9a8b7a', '#241d19']
const TOPS = [
  '#8a4b32', '#c78b3a', '#5a6b3c', '#3f5d73', '#7b3b45', '#b56a4a',
  '#9c8b6b', '#4a4a63', '#8f5b3d', '#3f6f66', '#b9a37a', '#6b3f5a',
  '#a84e2c', '#4b6e56', '#d2b56b', '#6d4c3d', '#2f5166', '#9a3f3a',
]
const BOTTOMS = ['#3a3a42', '#4a3f34', '#2f3f55', '#4c4c4c', '#5c4a3a', '#36454f', '#6a5d4f', '#2c3340']
const SHOES = ['#2a1c14', '#1e1a18', '#3a2a20', '#4a3526', '#171717']
const ACCENTS = ['#b23a30', '#2f5a86', '#c6a03c', '#3f6b4a', '#8b4a6a', '#d9c9a8', '#6b3f2a', '#3e5c68']

let lookSeed = 1
function rnd() {
  lookSeed = (lookSeed * 1664525 + 1013904223) >>> 0
  return lookSeed / 4294967296
}
function pick(arr) { return arr[Math.floor(rnd() * arr.length)] }

export function makeCustomerLook(name = '', index = 0) {
  lookSeed = 7919 + index * 131 + 17
  const female = /Pani|Babcia|Studentka|Dorotka|Kasia|Wanda|Koleżanka|Narzeczona|Krystyna|Genowefa|Halina|Ania|Basia|Bożenka|księgowości/i.test(name)
    || (!name && rnd() < 0.5)
  const styleRoll = rnd()
  let style = 'pants'
  if (female) style = styleRoll < 0.42 ? 'dress' : styleRoll < 0.78 ? 'skirt' : 'pants'
  const hatRoll = rnd()
  let hat = null
  if (female) hat = hatRoll < 0.28 ? 'scarf' : hatRoll < 0.52 ? 'hat' : hatRoll < 0.64 ? 'bun' : null
  else hat = hatRoll < 0.24 ? 'cap' : hatRoll < 0.38 ? 'beret' : hatRoll < 0.5 ? 'hat' : hatRoll < 0.57 ? 'bald' : null
  const top = pick(TOPS)
  const accent = pick(ACCENTS)
  const bagRoll = rnd()
  const bag = bagRoll < 0.3 ? 'net' : bagRoll < 0.55 ? 'bag' : bagRoll < 0.68 ? 'briefcase' : null
  return {
    skin: pick(SKINS), hair: pick(HAIRS), top,
    bottom: style === 'dress' ? top : pick(BOTTOMS),
    accent, shoes: pick(SHOES),
    style, hat, female,
    shirtStrip: rnd() < 0.65 ? pick(['#e8dcc3', '#2c2c2c', '#f1e6d0', '#6c8ea6']) : null,
    mustache: !female && rnd() < 0.42,
    glasses: rnd() < 0.25,
    bag, apron: null,
    scale: 0.88 + rnd() * 0.1,
  }
}

export const PLAYER_LOOK = {
  skin: '#dcab84', hair: '#3a281c', top: '#6d4a31', bottom: '#3b5c84', accent: '#e9dcc0',
  shoes: '#2a1c14', style: 'pants', hat: null, female: false, shirtStrip: '#eadfc8',
  mustache: true, glasses: false, bag: null, apron: null, scale: 0.95,
}

export const OFFICER_LOOK = {
  skin: '#d8a27c', hair: '#3d2c20', top: '#253550', bottom: '#1c2940', accent: '#b4372e',
  shoes: '#121212', style: 'pants', hat: 'milicja', female: false, shirtStrip: '#e8e2d2',
  mustache: true, glasses: false, bag: null, apron: null, scale: 0.98,
}

export function makeVendorLook(index = 0) {
  lookSeed = 4231 + index * 97
  return {
    skin: pick(SKINS), hair: pick(HAIRS), top: pick(TOPS), bottom: pick(BOTTOMS),
    accent: pick(ACCENTS), shoes: pick(SHOES), style: 'pants',
    hat: index % 2 ? 'scarf' : 'cap', female: index % 2 === 1,
    shirtStrip: '#e8dcc3', mustache: index % 2 === 0, glasses: index % 3 === 0,
    bag: null, apron: pick(['#e7dfcc', '#d9cdb3', '#c9d3d8']), scale: 0.94,
  }
}

export function createPerson(look) {
  const L = look
  const root = new THREE.Group()
  root.name = 'person'
  const body = new THREE.Group()
  root.add(body)
  const scale = L.scale ?? 0.94
  root.scale.setScalar(scale)

  const skin = mat(L.skin)
  const top = mat(L.top)
  const bottom = mat(L.bottom)
  const accent = mat(L.accent)
  const shoes = mat(L.shoes)
  const hair = mat(L.hair)
  const dark = mat('#1e1a17')

  // Nogi
  const legGeo = UNIT_BOX
  const rig = { body, legL: null, legR: null, armL: null, armR: null, head: null, phase: rnd() * 6 }

  const makeLeg = side => {
    const pivot = new THREE.Group()
    pivot.position.set(side * 0.145, 0.86, 0)
    const legMat = L.style === 'dress' ? skin : bottom
    part(pivot, legGeo, legMat, 0.185, 0.68, 0.2, 0, -0.34, 0)
    if (L.style !== 'dress') {
      part(pivot, legGeo, legMat, 0.19, 0.26, 0.21, 0, -0.64, 0.0)
    }
    part(pivot, legGeo, shoes, 0.21, 0.115, 0.34, 0, -0.795, 0.075)
    body.add(pivot)
    return pivot
  }
  rig.legL = makeLeg(-1)
  rig.legR = makeLeg(1)

  // Spódnica / sukienka
  if (L.style === 'skirt' || L.style === 'dress') {
    const skirtMat = L.style === 'dress' ? top : bottom
    const skirt = part(body, SKIRT_GEO, skirtMat, 0.285, 0.5, 0.265, 0, 0.72, 0)
    skirt.castShadow = true
  }

  // Tors
  const torsoW = L.female ? 0.48 : 0.54
  part(body, legGeo, top, torsoW, 0.64, 0.31, 0, 1.2, 0)
  // pasek
  part(body, legGeo, dark, torsoW + 0.015, 0.07, 0.325, 0, 0.91, 0)
  part(body, legGeo, mat('#b79a5a'), 0.09, 0.075, 0.03, 0, 0.91, 0.162)
  // koszula / dekolt
  if (L.shirtStrip) {
    part(body, legGeo, mat(L.shirtStrip), 0.105, 0.5, 0.02, 0, 1.25, 0.16)
  }
  // klapy marynarki
  if (L.style !== 'dress') {
    part(body, legGeo, top, 0.12, 0.33, 0.035, -0.115, 1.39, 0.17, { rz: -0.2, rx: 0.05 })
    part(body, legGeo, top, 0.12, 0.33, 0.035, 0.115, 1.39, 0.17, { rz: 0.2, rx: 0.05 })
  }
  if (L.apron) {
    part(body, legGeo, mat(L.apron), 0.39, 0.7, 0.035, 0, 1.03, 0.175)
    part(body, legGeo, mat(L.apron), 0.24, 0.12, 0.045, 0, 1.08, 0.195)
  }

  // Ramiona
  const makeArm = side => {
    const pivot = new THREE.Group()
    pivot.position.set(side * (torsoW / 2 + 0.065), 1.46, 0)
    part(pivot, legGeo, top, 0.155, 0.6, 0.18, 0, -0.28, 0)
    part(pivot, CYL_GEO, mat(L.female && L.style === 'dress' ? L.skin : L.top), 0.08, 0.08, 0.085, 0, -0.59, 0)
    part(pivot, HEAD_GEO, skin, 0.086, 0.095, 0.086, 0, -0.65, 0)
    pivot.rotation.z = side * 0.06
    body.add(pivot)
    return pivot
  }
  rig.armL = makeArm(-1)
  rig.armR = makeArm(1)

  // Dodatki: siatka, teczka, torebka
  if (L.bag === 'net') {
    const bagMat = mat('#e6dfcf', { roughness: 0.95 })
    part(rig.armR, HEAD_GEO, bagMat, 0.15, 0.19, 0.12, 0.02, -0.9, 0.02)
    part(rig.armR, legGeo, mat('#8a8378'), 0.02, 0.14, 0.02, 0, -0.73, 0.02)
  } else if (L.bag === 'bag') {
    part(rig.armR, legGeo, mat(pick(ACCENTS)), 0.26, 0.25, 0.13, 0.03, -0.86, 0.02)
    part(rig.armR, legGeo, mat('#3a2a20'), 0.045, 0.2, 0.03, 0.03, -0.69, 0.02)
  } else if (L.bag === 'briefcase') {
    part(rig.armR, legGeo, mat('#5a3c27'), 0.36, 0.29, 0.11, 0.03, -0.88, 0.02)
    part(rig.armR, legGeo, mat('#3a2618'), 0.1, 0.05, 0.12, 0.03, -0.74, 0.02)
    part(rig.armR, legGeo, mat('#c7a85c'), 0.05, 0.05, 0.14, 0.03, -0.87, 0.04)
  }

  // Szyja
  part(body, CYL_GEO, skin, 0.085, 0.14, 0.085, 0, 1.55, 0)

  // Głowa
  const head = new THREE.Group()
  head.position.set(0, 1.76, 0)
  body.add(head)
  rig.head = head
  part(head, HEAD_GEO, skin, 0.21, 0.235, 0.205, 0, 0, 0)
  part(head, legGeo, skin, 0.065, 0.075, 0.075, 0, -0.015, 0.205)
  part(head, legGeo, skin, 0.055, 0.1, 0.07, -0.21, 0, 0)
  part(head, legGeo, skin, 0.055, 0.1, 0.07, 0.21, 0, 0)

  // Włosy
  if (L.hat !== 'bald') {
    const hairTop = part(head, HAIR_GEO, hair, 0.222, 0.235, 0.22, 0, 0.035, -0.015, { rx: -0.08 })
    hairTop.castShadow = false
  } else {
    part(head, legGeo, hair, 0.055, 0.13, 0.16, -0.205, 0.02, -0.02)
    part(head, legGeo, hair, 0.055, 0.13, 0.16, 0.205, 0.02, -0.02)
  }
  if (L.female) {
    part(head, legGeo, hair, 0.37, 0.34, 0.14, 0, -0.06, -0.12)
    part(head, legGeo, hair, 0.085, 0.32, 0.15, -0.2, -0.07, -0.05)
    part(head, legGeo, hair, 0.085, 0.32, 0.15, 0.2, -0.07, -0.05)
  }

  // Oczy, brwi, usta, wąsy, okulary
  const eyeMat = mat('#221a15')
  part(head, legGeo, eyeMat, 0.042, 0.048, 0.02, -0.075, 0.04, 0.197)
  part(head, legGeo, eyeMat, 0.042, 0.048, 0.02, 0.075, 0.04, 0.197)
  part(head, legGeo, hair, 0.075, 0.022, 0.02, -0.078, 0.105, 0.19, { rz: L.female ? 0.08 : -0.08 })
  part(head, legGeo, hair, 0.075, 0.022, 0.02, 0.078, 0.105, 0.19, { rz: L.female ? -0.08 : 0.08 })
  part(head, legGeo, mat('#7a3f36'), 0.09, 0.025, 0.02, 0, -0.105, 0.195)
  if (L.mustache) {
    part(head, legGeo, hair, 0.17, 0.052, 0.035, 0, -0.058, 0.208)
    part(head, legGeo, hair, 0.07, 0.036, 0.03, -0.1, -0.068, 0.2, { rz: -0.3 })
    part(head, legGeo, hair, 0.07, 0.036, 0.03, 0.1, -0.068, 0.2, { rz: 0.3 })
  }
  if (L.glasses) {
    const gMat = mat('#1a1612', { roughness: 0.5 })
    part(head, legGeo, gMat, 0.115, 0.03, 0.025, -0.075, 0.045, 0.216)
    part(head, legGeo, gMat, 0.115, 0.03, 0.025, 0.075, 0.045, 0.216)
    part(head, legGeo, gMat, 0.03, 0.025, 0.025, 0, 0.045, 0.216)
    part(head, legGeo, gMat, 0.03, 0.025, 0.2, -0.13, 0.045, 0.11)
    part(head, legGeo, gMat, 0.03, 0.025, 0.2, 0.13, 0.045, 0.11)
  }

  // Nakrycia głowy
  const hatY = 0.15
  if (L.hat === 'cap') {
    const capMat = mat(L.accent === '#d9c9a8' ? '#5c5142' : L.accent)
    part(head, CYL_GEO, capMat, 0.235, 0.13, 0.235, 0, hatY + 0.12, 0)
    part(head, legGeo, capMat, 0.36, 0.055, 0.32, 0, hatY + 0.19, 0)
    part(head, legGeo, capMat, 0.27, 0.035, 0.19, 0, hatY + 0.075, 0.225, { rx: 0.12 })
  } else if (L.hat === 'beret') {
    const bMat = mat(L.accent === '#d9c9a8' ? '#6f563c' : L.accent)
    part(head, HEAD_GEO, bMat, 0.28, 0.115, 0.255, 0.035, hatY + 0.18, -0.015, { rz: 0.2 })
    part(head, CYL_GEO, bMat, 0.025, 0.06, 0.025, 0.04, hatY + 0.3, 0)
  } else if (L.hat === 'scarf') {
    const sMat = mat(L.accent)
    part(head, HAIR_GEO, sMat, 0.25, 0.25, 0.245, 0, 0.025, -0.025, { rx: -0.1 })
    part(head, legGeo, sMat, 0.16, 0.16, 0.12, 0, -0.13, -0.13)
    part(head, legGeo, sMat, 0.13, 0.1, 0.08, 0, -0.17, 0.15, { rx: 0.25 })
  } else if (L.hat === 'bun') {
    part(head, HEAD_GEO, hair, 0.125, 0.125, 0.125, 0, 0.17, -0.24)
    part(head, CYL_GEO, hair, 0.09, 0.04, 0.09, 0, 0.22, -0.2, { rx: 0.5 })
  } else if (L.hat === 'hat') {
    const hMat = mat(L.accent === '#d9c9a8' ? '#c9b383' : '#b39a6a')
    part(head, CYL_GEO, hMat, 0.33, 0.03, 0.31, 0, hatY + 0.105, 0)
    part(head, CYL_GEO, hMat, 0.2, 0.17, 0.19, 0, hatY + 0.2, 0)
    part(head, CYL_GEO, mat('#5b3a2a'), 0.207, 0.055, 0.197, 0, hatY + 0.155, 0)
  } else if (L.hat === 'milicja') {
    const navy = mat('#22314c')
    const red = mat('#a82d2b')
    part(head, CYL_GEO, navy, 0.215, 0.08, 0.215, 0, hatY + 0.06, 0)
    part(head, CYL_GEO, navy, 0.26, 0.15, 0.25, 0, hatY + 0.16, 0.015)
    part(head, CYL_GEO, red, 0.222, 0.028, 0.222, 0, hatY + 0.1, 0)
    part(head, legGeo, mat('#121722'), 0.34, 0.04, 0.22, 0, hatY + 0.035, 0.215, { rx: 0.12 })
    part(head, legGeo, mat('#d7b34e'), 0.075, 0.075, 0.025, 0, hatY + 0.17, 0.272)
    part(head, legGeo, mat('#d7b34e'), 0.045, 0.045, 0.02, 0, hatY + 0.17, 0.286)
  }

  // Mundur: naramiennik i odznaka
  if (L.hat === 'milicja') {
    part(rig.armL, legGeo, mat('#b4372e'), 0.17, 0.065, 0.19, 0, -0.06, 0)
    part(body, legGeo, mat('#d7b34e'), 0.055, 0.07, 0.02, -0.12, 1.42, 0.165)
    part(body, legGeo, mat('#9c8f7c'), 0.52, 0.055, 0.335, 0, 0.955, 0)
    part(body, legGeo, mat('#9c8f7c'), 0.07, 0.07, 0.03, 0, 0.955, 0.17)
  }

  root.userData.rig = rig
  root.userData.look = L
  return root
}

export function animatePerson(root, dt, speed, elapsed) {
  const rig = root.userData.rig
  if (!rig) return
  const moving = speed > 0.12
  if (moving) {
    rig.phase += dt * (4.6 + speed * 1.5)
    const amp = Math.min(1, speed / 2.2) * 0.62
    const s = Math.sin(rig.phase)
    rig.legL.rotation.x = s * amp
    rig.legR.rotation.x = -s * amp
    rig.armL.rotation.x = -s * amp * 0.72
    rig.armR.rotation.x = s * amp * 0.72
    rig.armL.rotation.z = -0.06
    rig.armR.rotation.z = 0.06
    rig.body.position.y = Math.abs(Math.cos(rig.phase)) * 0.035
    rig.body.rotation.z = s * 0.025
  } else {
    // delikatne bujanie w miejscu
    const k = 1 - Math.exp(-dt * 8)
    rig.legL.rotation.x += (0 - rig.legL.rotation.x) * k
    rig.legR.rotation.x += (0 - rig.legR.rotation.x) * k
    const sway = Math.sin(elapsed * 1.25 + rig.phase) * 0.035
    rig.armL.rotation.x += (sway - rig.armL.rotation.x) * k
    rig.armR.rotation.x += (-sway - rig.armR.rotation.x) * k
    rig.body.position.y = Math.sin(elapsed * 1.5 + rig.phase) * 0.012
    rig.body.rotation.z *= 0.9
    if (rig.head) rig.head.rotation.y = Math.sin(elapsed * 0.65 + rig.phase) * 0.12
  }
}

export function setPersonFacing(root, dx, dz) {
  if (!dx && !dz) return
  root.rotation.y = Math.atan2(dx, dz)
}

export function lerpAngle(current, target, t) {
  let d = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI
  if (d < -Math.PI) d += Math.PI * 2
  return current + d * t
}
