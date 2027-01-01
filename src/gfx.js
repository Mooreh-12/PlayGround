// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — narzędzia graficzne (Three.js)
//  Współdzielone geometrie, materiały, batch statyki i tekstury
// ─────────────────────────────────────────────────────────────

import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const BOX = new THREE.BoxGeometry(1, 1, 1)
export const PLANE = new THREE.PlaneGeometry(1, 1)
export const CYL = new THREE.CylinderGeometry(1, 1, 1, 10)
export const ICO0 = new THREE.IcosahedronGeometry(1, 0)
export const ICO1 = new THREE.IcosahedronGeometry(1, 1)

export const FLAG_GEO = (() => {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.16, 0, 0, 0.16, 0, 0, 0, -0.42, 0], 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 0.5, 0], 2))
  g.computeVertexNormals()
  return g
})()

export function shade(hex, dl = 0, ds = 0) {
  const c = new THREE.Color(hex)
  c.offsetHSL(0, ds, dl)
  return '#' + c.getHexString()
}

export function rng(seed = 1) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export const lerp = (a, b, t) => a + (b - a) * t

// ── Materiały ────────────────────────────────────────────────
const MATS = new Map()
export function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts)
  if (!MATS.has(key)) {
    MATS.set(key, new THREE.MeshStandardMaterial({
      color, roughness: 0.88, metalness: 0, flatShading: true, ...opts,
    }))
  }
  return MATS.get(key)
}

export function basicMat(color, opts = {}) {
  const key = 'basic:' + color + JSON.stringify(opts)
  if (!MATS.has(key)) MATS.set(key, new THREE.MeshBasicMaterial({ color, ...opts }))
  return MATS.get(key)
}

export function texturedMat(texture, opts = {}) {
  return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.92, metalness: 0, ...opts })
}

export function signMat(texture, opts = {}) {
  const {
    transparent = false,
    alphaTest = 0,
    doubleSide = false,
    depthWrite = true,
    toneMapped = false,
    side,
    ...rest
  } = opts
  // odfiltruj opcje transformacji/układu, które nie są właściwościami materiału
  const { rx, ry, rz, renderOrder, ...matRest } = rest
  return new THREE.MeshBasicMaterial({
    map: texture,
    toneMapped,
    transparent: !!transparent,
    alphaTest: alphaTest || 0,
    side: side ?? (doubleSide ? THREE.DoubleSide : THREE.FrontSide),
    depthWrite,
    ...matRest,
  })
}

// ── Batch statycznych siatek (jeden mesh na materiał) ────────
export class StaticBatch {
  constructor() {
    this.buckets = new Map()
  }

  addGeometry(geo, material, matrix, cast = false) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone()
    g.applyMatrix4(matrix)
    if (g.hasAttribute('uv2')) g.deleteAttribute('uv2')
    g.clearGroups()
    const key = material.uuid + (cast ? '|c' : '|n')
    if (!this.buckets.has(key)) this.buckets.set(key, { material, cast, geos: [] })
    this.buckets.get(key).geos.push(g)
  }

  _matrix(x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'))
    return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz))
  }

  box(material, w, h, d, x, y, z, opts = {}) {
    this.addGeometry(BOX, material, this._matrix(x, y, z, opts.rx, opts.ry, opts.rz, w, h, d), !!opts.cast)
    return this
  }

  cyl(material, rTop, rBot, h, seg, x, y, z, opts = {}) {
    const geo = new THREE.CylinderGeometry(rTop, rBot, h, seg)
    this.addGeometry(geo, material, this._matrix(x, y, z, opts.rx, opts.ry, opts.rz), !!opts.cast)
    return this
  }

  ico(material, radius, detail, x, y, z, opts = {}) {
    const geo = new THREE.IcosahedronGeometry(radius, detail)
    this.addGeometry(geo, material, this._matrix(x, y, z, opts.rx, opts.ry, opts.rz, opts.sx || 1, opts.sy || 1, opts.sz || 1), !!opts.cast)
    return this
  }

  sphere(material, radius, x, y, z, opts = {}) {
    const geo = new THREE.SphereGeometry(radius, opts.ws || 10, opts.hs || 7)
    this.addGeometry(geo, material, this._matrix(x, y, z, opts.rx, opts.ry, opts.rz, opts.sx || 1, opts.sy || 1, opts.sz || 1), !!opts.cast)
    return this
  }

  build(parent) {
    for (const bucket of this.buckets.values()) {
      if (!bucket.geos.length) continue
      const merged = mergeGeometries(bucket.geos, false)
      for (const g of bucket.geos) g.dispose()
      if (!merged) continue
      const mesh = new THREE.Mesh(merged, bucket.material)
      mesh.castShadow = bucket.cast
      mesh.receiveShadow = true
      parent.add(mesh)
    }
    this.buckets.clear()
    return parent
  }
}

// ── Tekstury ─────────────────────────────────────────────────
export function canvasTexture(w, h, draw, { repeat = null, anisotropy = 4 } = {}) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  draw(ctx, w, h)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = anisotropy
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(repeat[0], repeat[1])
  }
  return tex
}

function fitSize(ctx, text, maxW, start, family, weight = 400) {
  let size = Math.floor(start)
  do {
    ctx.font = `${weight} ${size}px "${family}", sans-serif`
    if (ctx.measureText(text).width <= maxW) break
    size -= 2
  } while (size > 10)
  return size
}

export function signTexture(text, opts = {}) {
  const {
    w = 512, h = 128, bg = '#efe2c4', fg = '#2c2118', border = 8, borderColor = null,
    stripe = null, stripePos = 'both', font = 'Russo One', weight = 400, size = null,
    sub = null, subColor = null, subSize = 0.3, subFont = 'PT Sans', padding = 26,
    grain = 0.08, seed = 7, autoCase = false,
  } = opts
  const label = autoCase ? text.toUpperCase() : text
  return canvasTexture(w, h, (ctx) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    const grad = ctx.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, 'rgba(255,255,255,0.12)')
    grad.addColorStop(0.55, 'rgba(255,255,255,0)')
    grad.addColorStop(1, 'rgba(0,0,0,0.10)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)
    const bc = borderColor || fg
    if (border > 0) {
      ctx.strokeStyle = bc
      ctx.lineWidth = border
      ctx.strokeRect(border / 2 + 2, border / 2 + 2, w - border - 4, h - border - 4)
    }
    if (stripe) {
      ctx.fillStyle = stripe
      const bandH = Math.max(5, h * 0.06)
      if (stripePos !== 'bottom') ctx.fillRect(border + 2, border + 2, w - border * 2 - 4, bandH)
      if (stripePos !== 'top') ctx.fillRect(border + 2, h - border - 2 - bandH, w - border * 2 - 4, bandH)
    }
    if (grain > 0) {
      const r = rng(seed + w)
      const n = Math.floor(w * h / 700 * grain * 8)
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = r() > 0.5 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.07)'
        ctx.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2)
      }
    }
    const maxW = w - padding * 2
    const mainH = sub ? h * (1 - subSize - 0.1) : h
    let fs = size || Math.floor(mainH * 0.62)
    fs = fitSize(ctx, label, maxW, fs, font, weight)
    ctx.fillStyle = fg
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `${weight} ${fs}px "${font}", sans-serif`
    ctx.fillText(label, w / 2, sub ? h * (0.5 - subSize / 2 - 0.02) : h * 0.5 + 2)
    if (sub) {
      let ss = Math.min(h * subSize, w * 0.85 / Math.max(8, sub.length) * 1.75)
      ss = fitSize(ctx, sub, maxW, ss, subFont, 700)
      ctx.fillStyle = subColor || fg
      ctx.font = `700 ${ss}px "${subFont}", sans-serif`
      ctx.fillText(sub, w / 2, h * (0.5 + (1 - subSize) / 2 - 0.01))
    }
  })
}

export function billboardTexture({ title, sub, top = 'PRL • 1980', bg = '#efe1c2', fg = '#a62e28', accent = '#2f4f7a', w = 1024, h = 320 }) {
  return canvasTexture(w, h, (ctx) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    // dekoracyjne promienie z lewej
    ctx.save()
    ctx.translate(105, h / 2)
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6)
      ctx.fillStyle = i % 2 ? accent : fg
      ctx.globalAlpha = 0.9
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(260, -24)
      ctx.lineTo(260, 24)
      ctx.closePath()
      ctx.fill()
    }
    ctx.restore()
    ctx.fillStyle = bg
    ctx.beginPath()
    ctx.arc(105, h / 2, 62, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = fg
    ctx.lineWidth = 8
    ctx.stroke()
    ctx.fillStyle = fg
    ctx.font = '400 28px "Russo One", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('★', 105, h / 2 + 11)
    // tekst
    ctx.textAlign = 'center'
    ctx.fillStyle = accent
    ctx.font = '700 26px "PT Mono", monospace'
    ctx.fillText(top, w / 2 + 70, 48)
    ctx.fillStyle = fg
    let fs = 168
    do {
      ctx.font = `400 ${fs}px "Russo One", sans-serif`
      fs -= 4
    } while (ctx.measureText(title).width > w - 360 && fs > 40)
    ctx.fillText(title, w / 2 + 70, h * 0.53)
    if (sub) {
      ctx.fillStyle = accent
      let ss = 32
      do {
        ctx.font = `700 ${ss}px "PT Sans", sans-serif`
        ss -= 2
      } while (ctx.measureText(sub).width > w - 360 && ss > 15)
      ctx.fillText(sub, w / 2 + 70, h - 40)
    }
    ctx.strokeStyle = accent
    ctx.lineWidth = 8
    ctx.strokeRect(14, 14, w - 28, h - 28)
  })
}

export function stripeTexture(accent, cream = '#efe2c4', stripes = 8) {
  return canvasTexture(256, 128, (ctx, w, h) => {
    const sw = w / stripes
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 ? cream : accent
      ctx.fillRect(i * sw, 0, sw + 1, h)
      ctx.fillStyle = 'rgba(0,0,0,0.07)'
      ctx.fillRect(i * sw + sw - 2, 0, 2, h)
    }
    ctx.fillStyle = 'rgba(0,0,0,0.08)'
    ctx.fillRect(0, h - 8, w, 8)
    ctx.fillStyle = 'rgba(255,255,255,0.07)'
    ctx.fillRect(0, 0, w, 10)
  })
}

export function valanceTexture(accent, cream = '#efe2c4', segments = 12) {
  return canvasTexture(768, 84, (ctx, w, h) => {
    const sw = w / segments
    for (let i = 0; i < segments; i++) {
      const x0 = i * sw
      const cx = x0 + sw / 2
      ctx.fillStyle = i % 2 ? cream : accent
      ctx.beginPath()
      ctx.moveTo(x0, 0)
      ctx.lineTo(x0, 24)
      ctx.arc(cx, 24, sw / 2, Math.PI, 0, true)
      ctx.lineTo(x0 + sw, 0)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = 'rgba(0,0,0,0.14)'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillStyle = 'rgba(0,0,0,0.07)'
      ctx.fillRect(x0, 0, 2, 24)
    }
    ctx.fillStyle = 'rgba(0,0,0,0.12)'
    ctx.fillRect(0, 0, w, 6)
  })
}

export function cobbleTexture(seed = 3, palette = ['#b4a58f', '#a69680', '#b9ab95', '#9a8c79', '#c0af96', '#8f8373']) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    const r = rng(seed)
    ctx.fillStyle = '#7e7364'
    ctx.fillRect(0, 0, w, h)
    const rows = 10
    const cols = 6
    const rh = h / rows
    const cw = w / cols
    for (let y = 0; y < rows; y++) {
      const off = (y % 2) * cw * 0.5
      for (let x = -1; x <= cols; x++) {
        const px = x * cw + off + 2.5
        const py = y * rh + 2.5
        const pw = cw - 5
        const ph = rh - 5
        ctx.fillStyle = palette[Math.floor(r() * palette.length)]
        ctx.beginPath()
        const rad = 6
        ctx.roundRect(px, py, pw, ph, rad)
        ctx.fill()
        ctx.fillStyle = 'rgba(255,255,255,0.10)'
        ctx.fillRect(px + 5, py + 4, pw - 10, 3)
        ctx.fillStyle = 'rgba(0,0,0,0.10)'
        ctx.fillRect(px + 5, py + ph - 7, pw - 10, 3)
        if (r() < 0.35) {
          ctx.fillStyle = 'rgba(60,50,40,0.10)'
          ctx.beginPath()
          ctx.arc(px + pw * r(), py + ph * r(), 8 + r() * 16, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'
      ctx.fillRect(r() * w, r() * h, 2, 2)
    }
  })
}

export function asphaltTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const r = rng(91)
    ctx.fillStyle = '#6c6964'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 2600; i++) {
      ctx.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.10)'
      ctx.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2)
    }
  })
}

export function rugTexture() {
  return canvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#7c3329'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#d4b277'
    ctx.lineWidth = 10
    ctx.strokeRect(12, 12, w - 24, h - 24)
    ctx.strokeStyle = '#3f2c24'
    ctx.lineWidth = 4
    ctx.strokeRect(28, 28, w - 56, h - 56)
    // centralny romb
    ctx.save()
    ctx.translate(w / 2, h / 2)
    ctx.rotate(Math.PI / 4)
    ctx.fillStyle = '#3c3f48'
    ctx.fillRect(-58, -58, 116, 116)
    ctx.strokeStyle = '#d4b277'
    ctx.lineWidth = 7
    ctx.strokeRect(-58, -58, 116, 116)
    ctx.fillStyle = '#d4b277'
    ctx.fillRect(-22, -22, 44, 44)
    ctx.restore()
    ctx.fillStyle = '#d4b277'
    for (const x of [90, w - 90]) {
      for (const y of [70, h - 70]) {
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(Math.PI / 4)
        ctx.fillRect(-15, -15, 30, 30)
        ctx.restore()
      }
    }
    // frędzle
    ctx.fillStyle = '#d4b277'
    for (let y = 8; y < h; y += 12) {
      ctx.fillRect(0, y, 12, 5)
      ctx.fillRect(w - 12, y, 12, 5)
    }
  })
}

export function crtTexture() {
  return canvasTexture(512, 384, (ctx, w, h) => {
    ctx.fillStyle = '#071a0c'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 4) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)'
      ctx.fillRect(0, y, w, 2)
    }
    ctx.fillStyle = '#8dff92'
    ctx.shadowColor = '#5dff70'
    ctx.shadowBlur = 12
    ctx.font = '400 46px "Russo One", sans-serif'
    ctx.fillText('UNITRA', 30, 62)
    ctx.font = '700 24px "PT Mono", monospace'
    ctx.fillText('MERKURY 80', 32, 94)
    ctx.fillStyle = '#b6ffba'
    ctx.font = '400 22px "PT Mono", monospace'
    ctx.fillText('> SYSTEM ZAOPATRZENIA', 32, 160)
    ctx.fillText('> TARGOWISKO v1.980', 32, 192)
    ctx.fillText('> KATALOG: 12 POZYCJI', 32, 224)
    ctx.fillStyle = '#e1ffe2'
    ctx.fillText('GOTOWY _', 32, 290)
    ctx.fillStyle = '#8dff92'
    ctx.fillRect(32, 318, 448, 4)
    ctx.font = '400 16px "PT Mono", monospace'
    ctx.fillText('NACISNIJ [K] ABY ROZPOCZĄĆ', 32, 352)
    ctx.shadowBlur = 0
  })
}

export function chalkTexture() {
  return canvasTexture(384, 448, (ctx, w, h) => {
    ctx.fillStyle = '#243a32'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a76c'
    ctx.lineWidth = 16
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.fillStyle = '#f3ead7'
    ctx.textAlign = 'center'
    ctx.font = '400 62px "Russo One", sans-serif'
    ctx.fillText('CENNIK', w / 2, 102)
    ctx.strokeStyle = 'rgba(243,234,215,0.7)'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(50, 126)
    ctx.lineTo(w - 50, 128)
    ctx.stroke()
    ctx.font = '700 44px "PT Sans", sans-serif'
    ctx.fillStyle = '#ffd27a'
    ctx.fillText('od 25 zł', w / 2, 194)
    ctx.fillStyle = '#f3ead7'
    ctx.font = '700 34px "PT Sans", sans-serif'
    ctx.fillText('TARGOWANIE', w / 2, 286)
    ctx.fillText('WSKAZANE!', w / 2, 330)
    ctx.font = '700 27px "PT Mono", monospace'
    ctx.fillStyle = '#b8d8c1'
    ctx.fillText('JEANSY USA', w / 2, 392)
  })
}

export function priceTagTexture(text, { fg = '#9a2f27', bg = '#f4ead2' } = {}) {
  return canvasTexture(256, 128, (ctx, w, h) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = fg
    ctx.lineWidth = 7
    ctx.strokeRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = fg
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    let s = 62
    do {
      ctx.font = `400 ${s}px "Russo One", sans-serif`
      s -= 2
    } while (ctx.measureText(text).width > w - 40 && s > 20)
    ctx.fillText(text, w / 2, h / 2 + 3)
  })
}

export function magazineTexture() {
  return canvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d5c7aa'
    ctx.fillRect(0, 0, w, h)
    const items = [
      ['TYGODNIK', '#b63a2f', '#f5e6c8'], ['KRONIKA', '#2e4f7c', '#f5e6c8'],
      ['MALUCH', '#d7a534', '#2c241c'], ['MODA', '#e7d7b8', '#8e2f66'],
      ['SPORT', '#3c6b4a', '#f5e6c8'], ['FILM', '#6a3f76', '#ffd77a'],
      ['GIEŁDA', '#e8dcc3', '#2c5a6a'], ['DZIAŁKOWIEC', '#4c7a3d', '#f5e6c8'],
    ]
    const cw = w / 4
    const ch = h / 2
    for (let i = 0; i < 8; i++) {
      const x = (i % 4) * cw
      const y = Math.floor(i / 4) * ch
      const [name, bg, fg] = items[i]
      ctx.fillStyle = bg
      ctx.fillRect(x + 6, y + 6, cw - 12, ch - 12)
      ctx.fillStyle = 'rgba(0,0,0,0.15)'
      ctx.fillRect(x + cw - 11, y + 6, 5, ch - 12)
      ctx.fillStyle = fg
      ctx.textAlign = 'center'
      let s = 29
      do {
        ctx.font = `400 ${s}px "Russo One", sans-serif`
        s -= 2
      } while (ctx.measureText(name).width > cw - 24 && s > 12)
      ctx.fillText(name, x + cw / 2, y + 46)
      ctx.globalAlpha = 0.5
      ctx.fillRect(x + 24, y + 64, cw - 48, ch - 88)
      ctx.globalAlpha = 1
      ctx.fillStyle = bg
      ctx.beginPath()
      ctx.arc(x + cw / 2, y + 64 + (ch - 88) / 2, 16, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

export function posterTexture({ top = 'TARGOWISKO MIEJSKIE', title = 'KUPUJ TANIO', sub = 'I SMACZNIE!', bg = '#efe1c2', fg = '#25201c', accent = '#b1372e', motif = 'sun' }) {
  return canvasTexture(384, 512, (ctx, w, h) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = accent
    if (motif === 'sun') {
      ctx.beginPath()
      ctx.arc(w / 2, 200, 118, Math.PI, 0)
      ctx.fill()
      for (let i = 0; i < 7; i++) {
        ctx.save()
        ctx.translate(w / 2, 200)
        ctx.rotate(-Math.PI + (i + 0.5) * Math.PI / 7)
        ctx.fillRect(-5, -170, 10, 52)
        ctx.restore()
      }
    } else if (motif === 'bars') {
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = i % 2 ? fg : accent
        ctx.fillRect(0, 70 + i * 42, w, 30)
      }
    } else if (motif === 'diamond') {
      ctx.save()
      ctx.translate(w / 2, 200)
      ctx.rotate(Math.PI / 4)
      ctx.fillRect(-105, -105, 210, 210)
      ctx.fillStyle = bg
      ctx.fillRect(-60, -60, 120, 120)
      ctx.fillStyle = accent
      ctx.fillRect(-26, -26, 52, 52)
      ctx.restore()
    }
    ctx.fillStyle = fg
    ctx.textAlign = 'center'
    ctx.font = '700 23px "PT Mono", monospace'
    ctx.fillText(top.toUpperCase(), w / 2, 42)
    ctx.font = '400 52px "Russo One", sans-serif'
    let s = 54
    do {
      ctx.font = `400 ${s}px "Russo One", sans-serif`
      s -= 2
    } while (ctx.measureText(title).width > w - 40 && s > 24)
    ctx.fillText(title, w / 2, 374)
    ctx.fillStyle = accent
    ctx.font = '700 37px "PT Sans", sans-serif'
    let s2 = 38
    do {
      ctx.font = `700 ${s2}px "PT Sans", sans-serif`
      s2 -= 2
    } while (ctx.measureText(sub).width > w - 40 && s2 > 18)
    ctx.fillText(sub, w / 2, 426)
    ctx.strokeStyle = fg
    ctx.lineWidth = 8
    ctx.strokeRect(12, 12, w - 24, h - 24)
    ctx.fillStyle = fg
    ctx.fillRect(40, 456, w - 80, 5)
    ctx.font = '700 19px "PT Mono", monospace'
    ctx.fillText('PRL • HANDEL • 1980', w / 2, 490)
  })
}

export function pewexWindowTexture() {
  return canvasTexture(512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#1c4d88'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#e2b63f'
    ctx.save()
    ctx.translate(w / 2, h / 2)
    ctx.rotate(-0.08)
    ctx.fillRect(-w, -62, w * 2, 112)
    ctx.restore()
    ctx.fillStyle = '#16283e'
    ctx.textAlign = 'center'
    ctx.font = '400 86px "Russo One", sans-serif'
    ctx.fillText('PEWEX', w / 2, h / 2 + 22)
    ctx.fillStyle = '#f5e9cf'
    ctx.font = '700 30px "PT Sans", sans-serif'
    ctx.fillText('TOWARY Z IMPORTU', w / 2, 68)
    ctx.font = '700 25px "PT Mono", monospace'
    ctx.fillText('JEANSY • ADIDASY • KOSMETYKI', w / 2, h - 36)
    ctx.strokeStyle = '#f5e9cf'
    ctx.lineWidth = 8
    ctx.strokeRect(10, 10, w - 20, h - 20)
  })
}

export function milkBarTexture() {
  return canvasTexture(512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#f0e4ca'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#a5322b'
    ctx.fillRect(0, 0, w, 88)
    ctx.fillStyle = '#f7ecd4'
    ctx.textAlign = 'center'
    ctx.font = '400 58px "Russo One", sans-serif'
    ctx.fillText('BAR MLECZNY', w / 2, 64)
    ctx.fillStyle = '#2b241d'
    ctx.font = '700 30px "PT Mono", monospace'
    ctx.fillText('ZUPA POMIDOROWA .... 5 zł', w / 2, 140)
    ctx.fillText('PLACEK ZIEMNIACZANY ... 8 zł', w / 2, 182)
    ctx.fillText('KOMBINAT NALEŚNIKOWY .... 9 zł', w / 2, 224)
    ctx.fillStyle = '#a5322b'
    ctx.font = '700 24px "PT Sans", sans-serif'
    ctx.fillText('ZAPRASZAMY! SMACZNEGO!', w / 2, 282)
    ctx.strokeStyle = '#2b241d'
    ctx.lineWidth = 8
    ctx.strokeRect(8, 8, w - 16, h - 16)
  })
}

// ── Płaskie tablice tekstowe ─────────────────────────────────
export function addSignPlane(parent, texture, w, h, x, y, z, opts = {}) {
  const material = signMat(texture, opts)
  const mesh = new THREE.Mesh(PLANE, material)
  mesh.scale.set(w, h, 1)
  mesh.position.set(x, y, z)
  mesh.rotation.set(opts.rx || 0, opts.ry || 0, opts.rz || 0, 'YXZ')
  mesh.renderOrder = opts.renderOrder || 0
  parent.add(mesh)
  return mesh
}

// Tablica z tłem (batch) + płaszczyzna z teksturą
export function addBoardSign(parent, batch, texture, { w, h, x, y, z, ry = 0, rx = 0, board = '#2f2a25', border = 0.12, depth = 0.1, boardMat = null }) {
  if (board && batch) {
    batch.box(boardMat || mat(board), w + border * 2, h + border * 2, depth, x, y, z - depth / 2 - 0.005, { ry, rx })
  }
  return addSignPlane(parent, texture, w, h, x, y, z + 0.01, { ry, rx })
}

export function makePlaneMesh(w, h, material) {
  const m = new THREE.Mesh(PLANE, material)
  m.scale.set(w, h, 1)
  return m
}
