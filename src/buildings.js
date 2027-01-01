// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — niebo, bruk, bloki z wielkiej płyty i plakaty
// ─────────────────────────────────────────────────────────────

import * as THREE from 'three'
import {
  StaticBatch, mat, basicMat, texturedMat, signMat, shade, rng,
  canvasTexture, signTexture, billboardTexture, addSignPlane, addBoardSign,
  cobbleTexture, asphaltTexture, BOX, PLANE,
} from './gfx.js'

// ── Niebo ────────────────────────────────────────────────────
export function buildSky(scene) {
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      topColor: { value: new THREE.Color('#3f74a8') },
      midColor: { value: new THREE.Color('#f0c98f') },
      bottomColor: { value: new THREE.Color('#e2bc8a') },
    },
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      varying vec3 vWorld;
      void main() {
        float h = normalize(vWorld).y;
        vec3 col = mix(bottomColor, midColor, smoothstep(-0.08, 0.12, h));
        col = mix(col, topColor, smoothstep(0.10, 0.72, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  })
  const sky = new THREE.Mesh(new THREE.SphereGeometry(120, 24, 14), skyMat)
  sky.renderOrder = -10
  scene.add(sky)

  // Słońce – ciepła poświata przy horyzoncie
  const sunTex = canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(255,248,228,1)')
    g.addColorStop(0.16, 'rgba(255,228,168,0.98)')
    g.addColorStop(0.38, 'rgba(255,196,120,0.42)')
    g.addColorStop(0.7, 'rgba(255,170,100,0.12)')
    g.addColorStop(1, 'rgba(255,160,90,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({
    map: sunTex, transparent: true, depthWrite: false, toneMapped: false, fog: false, opacity: 1,
  }))
  sun.position.set(-34, 25, -62)
  sun.scale.set(40, 40, 1)
  scene.add(sun)

  // Niskopoligonowe chmury
  const cloudMat = new THREE.MeshBasicMaterial({
    color: '#f8e5cb', transparent: true, opacity: 0.55, depthWrite: false, fog: false, toneMapped: false,
  })
  const cb = new StaticBatch()
  const cl = [
    [-26, 30, -54, 1.5], [-6, 34, -62, 2.0], [18, 29, -50, 1.6], [36, 33, -58, 1.8], [-42, 26, -44, 1.2],
  ]
  for (const [x, y, z, s] of cl) {
    cb.ico(cloudMat, 2.6, 1, x, y, z, { sx: 1.8 * s, sy: 0.55 * s, sz: 0.8 * s })
    cb.ico(cloudMat, 2.2, 1, x + 2.8 * s, y - 0.2, z, { sx: 1.5 * s, sy: 0.48 * s, sz: 0.75 * s })
    cb.ico(cloudMat, 2.0, 1, x - 2.7 * s, y - 0.25, z + 0.2, { sx: 1.4 * s, sy: 0.42 * s, sz: 0.7 * s })
  }
  cb.build(scene)
}

// ── Ziemia, bruk, jezdnia ────────────────────────────────────
export function buildGround(scene, renderer) {
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 4)

  const base = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), mat('#8f8472', { roughness: 1 }))
  base.rotation.x = -Math.PI / 2
  base.position.y = -0.05
  base.receiveShadow = true
  scene.add(base)

  const cobble = cobbleTexture(11)
  cobble.anisotropy = maxAniso
  cobble.wrapS = cobble.wrapT = THREE.RepeatWrapping
  cobble.repeat.set(11, 6.6)
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(48, 28.2), texturedMat(cobble, { roughness: 0.96 }))
  plaza.rotation.x = -Math.PI / 2
  plaza.position.set(0, 0, 2.7)
  plaza.receiveShadow = true
  scene.add(plaza)

  // Jaśniejszy pas wokół straganów (dekoracyjny „dywan” z kostki)
  const lightTex = cobbleTexture(29, ['#c9bba3', '#b9aa92', '#d1c3aa', '#b1a28c'])
  lightTex.anisotropy = maxAniso
  lightTex.wrapS = lightTex.wrapT = THREE.RepeatWrapping
  lightTex.repeat.set(4.2, 3.4)
  const light = new THREE.Mesh(new THREE.PlaneGeometry(13.6, 11.2), texturedMat(lightTex, { roughness: 0.95 }))
  light.rotation.x = -Math.PI / 2
  light.position.set(0, 0.008, 2.9)
  light.receiveShadow = true
  scene.add(light)

  // Jezdnia za targowiskiem + przejście dla pieszych
  // Centralna jezdnia i przejście tworzą ciągły plan widoku zza lady.
  const b = new StaticBatch()
  const asphalt = asphaltTexture()
  asphalt.wrapS = asphalt.wrapT = THREE.RepeatWrapping
  asphalt.repeat.set(10, 1)
  // Ulica znajduje się przed graczem (za straganami), przy osi patrzenia +Z.
  const road = new THREE.Mesh(new THREE.PlaneGeometry(64, 3.5), texturedMat(asphalt, { roughness: 0.96 }))
  road.rotation.x = -Math.PI / 2
  road.position.set(0, 0.015, 14.2)
  road.receiveShadow = true
  scene.add(road)

  // Jeden ciągły chodnik prowadzi od targu do sklepów w pierzei.
  b.box(mat('#b6ad9e'), 66, 0.12, 1.2, 0, 0.0, 12.05)
  b.box(mat('#a79d8c'), 66, 0.14, 0.5, 0, 0.02, 12.5)
  b.box(mat('#a79d8c'), 66, 0.14, 0.5, 0, 0.02, 15.85)
  b.box(mat('#d3cbb8'), 66, 0.035, 0.055, 0, 0.12, 11.0)
  b.box(mat('#d3cbb8'), 66, 0.035, 0.055, 0, 0.12, 16.9)

  // Płytkowane pasy oraz latarnie uliczne bez blokowania placu.
  for (let x = -28; x <= 28; x += 4.1) {
    b.box(mat('#c2b9a7'), 0.035, 0.018, 1.25, x, 0.065, 15.95)
  }
  for (const x of [-20.5, -6.5, 6.5, 20.5]) {
    b.cyl(mat('#555752'), 0.09, 0.12, 4.6, 8, x, 2.3, 16.15)
    b.box(mat('#555752'), 0.2, 0.16, 0.75, x, 4.55, 15.75)
    b.box(mat('#e8d69c'), 0.58, 0.08, 0.48, x, 4.42, 15.55)
  }

  // Tramwajowy znak i słupy trakcyjne na osi dalszej ulicy.
  b.box(mat('#d1c7ad'), 0.06, 5.8, 0.06, -22, 2.9, 19.5)
  b.box(mat('#d1c7ad'), 0.06, 5.8, 0.06, 22, 2.9, 19.5)
  b.box(mat('#77766f'), 44.5, 0.08, 0.08, 0, 5.55, 19.5)
  b.box(mat('#77766f'), 44.5, 0.08, 0.08, 0, 5.18, 20.7)
  // krawężnik placu
  b.box(mat('#b9b0a0'), 48.4, 0.16, 0.34, 0, 0.02, 11.05)
  b.box(mat('#b9b0a0'), 0.34, 0.16, 28.2, -24.1, 0.02, 2.7)
  b.box(mat('#b9b0a0'), 0.34, 0.16, 28.2, 24.1, 0.02, 2.7)

  const dashMat = mat('#d9cfb8', { roughness: 0.9 })
  for (let x = -27; x <= 27; x += 3.6) {
    if (Math.abs(x) < 2.4) continue
    b.box(dashMat, 1.7, 0.02, 0.13, x, 0.033, 14.2)
  }
  for (let i = 0; i < 7; i++) {
    b.box(dashMat, 0.48, 0.02, 3.0, -2.1 + i * 0.7, 0.034, 14.2)
  }
  // studzienki / łaty na bruku
  b.cyl(mat('#5f5a52'), 0.42, 0.42, 0.025, 12, -6.2, 0.02, 10.6)
  b.cyl(mat('#5f5a52'), 0.35, 0.35, 0.025, 12, 7.0, 0.02, 10.2)
  b.build(scene)
}

// ── Bloki i plakaty ──────────────────────────────────────────
function hash2(a, b, seed = 1) {
  const x = Math.sin(a * 127.1 + b * 311.7 + seed * 74.7) * 43758.5453
  return x - Math.floor(x)
}

function apartment(scene, cfg) {
  const g = new THREE.Group()
  g.position.set(cfg.x, 0, cfg.z)
  g.rotation.y = cfg.ry || 0
  scene.add(g)
  const b = new StaticBatch()
  const r = rng(cfg.seed || 1)
  const h = 3.2 + cfg.floors * 2.8 + 0.45
  const baseColor = cfg.color
  const wall = mat(baseColor)
  const wallDark = mat(shade(baseColor, -0.07))
  const roofMat = mat('#4d4b47')
  const glassMat = mat('#2c3d48', { roughness: 0.3, metalness: 0.15 })
  const litMat = mat('#ffd78c', { emissive: '#ffbb55', emissiveIntensity: 0.75, roughness: 0.5 })
  const sillMat = mat(shade(baseColor, 0.12))
  const concrete = mat('#b6afa2')

  // korpus
  b.box(wall, cfg.w, h, cfg.d, 0, h / 2, 0)
  b.box(wallDark, cfg.w, 0.5, cfg.d + 0.12, 0, 0.25, 0)
  // gzyms między parterem a piętrami
  b.box(wallDark, cfg.w + 0.16, 0.24, cfg.d + 0.16, 0, 3.15, 0)
  // dach i attyka
  b.box(roofMat, cfg.w + 0.5, 0.38, cfg.d + 0.5, 0, h + 0.19, 0)
  b.box(roofMat, cfg.w + 0.24, 0.5, 0.26, 0, h + 0.5, cfg.d / 2 + 0.12)
  b.box(wallDark, cfg.w, 0.34, 0.2, 0, h + 0.56, cfg.d / 2 - 0.05)

  // klatka schodowa – pionowy pas
  const margin = 1.15
  const span = cfg.w - 2 * margin
  const colX = c => -cfg.w / 2 + margin + (c + 0.5) * span / cfg.cols
  if (cfg.stairCol != null) {
    const sx = colX(cfg.stairCol)
    b.box(wallDark, span / cfg.cols * 1.02, h - 3.3, 0.09, sx, 3.2 + (h - 3.2) / 2, cfg.d / 2 + 0.05)
  }

  // okna
  for (let f = 0; f < cfg.floors; f++) {
    for (let c = 0; c < cfg.cols; c++) {
      const mural = cfg.mural && f === cfg.mural.floor && cfg.mural.skipCols.includes(c)
      if (mural) continue
      const x = colX(c)
      const y = 3.2 + f * 2.8 + 1.5
      const lit = hash2(c, f, cfg.seed) < 0.16
      b.box(lit ? litMat : glassMat, 0.88, 1.16, 0.12, x, y, cfg.d / 2 + 0.04)
      b.box(sillMat, 1.02, 0.085, 0.2, x, y - 0.62, cfg.d / 2 + 0.1)
      // rama okienna – delikatny słupek
      b.box(sillMat, 0.055, 1.16, 0.04, x, y, cfg.d / 2 + 0.115)
    }
  }

  // balkony
  const balconyCols = cfg.balconyCols || []
  const laundry = ['#f0e2c8', '#b83c33', '#3c5f88', '#d6ad4a', '#d5c1b0', '#5f7f65']
  for (let f = 0; f < cfg.floors; f++) {
    for (const c of balconyCols) {
      if (cfg.mural && f === cfg.mural.floor && cfg.mural.skipCols.includes(c)) continue
      const x = colX(c) + 0.15
      const yBase = 3.2 + f * 2.8 + 0.34
      const zf = cfg.d / 2 + 0.5
      b.box(concrete, 2.15, 0.13, 1.05, x, yBase, zf)
      b.box(mat('#98948b'), 2.1, 0.84, 0.07, x, yBase + 0.48, zf + 0.49)
      b.box(mat('#c8c1b4'), 2.18, 0.065, 0.12, x, yBase + 0.93, zf + 0.49)
      b.box(concrete, 0.1, 0.86, 1.02, x - 1.03, yBase + 0.47, zf)
      b.box(concrete, 0.1, 0.86, 1.02, x + 1.03, yBase + 0.47, zf)
      if (hash2(c + 9, f, cfg.seed) < 0.42) {
        const col = laundry[Math.floor(r() * laundry.length)]
        b.box(mat(col), 0.34, 0.62, 0.035, x - 0.55, yBase + 0.62, zf + 0.55, { rz: 0.02 })
        b.box(mat(laundry[Math.floor(r() * laundry.length)]), 0.3, 0.52, 0.035, x - 0.18, yBase + 0.56, zf + 0.56, { rz: -0.03 })
      }
    }
  }

  // parter – lokale i szyldy
  const n = cfg.groundSigns?.length || 0
  if (n > 0) {
    b.box(wallDark, cfg.w, 2.72, 0.14, 0, 1.6, cfg.d / 2 + 0.02)
    const segW = cfg.w / n
    cfg.groundSigns.forEach((s, i) => {
      const cx = -cfg.w / 2 + (i + 0.5) * segW
      const z = cfg.d / 2 + 0.13
      // witryna
      b.box(glassMat, segW * 0.58, 1.72, 0.1, cx - segW * 0.09, 1.58, z)
      // ciepłe światło w środku
      const litShop = i % 2 === 0 ? mat('#ffd38a', { emissive: '#ffc266', emissiveIntensity: 0.5, roughness: 0.6 }) : mat('#e8b878', { emissive: '#d99b55', emissiveIntensity: 0.35, roughness: 0.6 })
      b.box(litShop, segW * 0.26, 1.05, 0.05, cx - segW * 0.2, 1.62, z + 0.065)
      b.box(glassMat, 0.055, 1.72, 0.08, cx - segW * 0.09, 1.58, z + 0.09)
      // drzwi
      b.box(mat('#4b3324'), 0.64, 2.1, 0.12, cx + segW * 0.32, 1.2, z + 0.02)
      b.box(mat('#2d3d48', { roughness: 0.35 }), 0.42, 0.72, 0.06, cx + segW * 0.32, 1.65, z + 0.09)
      // daszek
      const awn = s.awning ? mat(s.awning) : null
      if (awn) b.box(awn, segW * 0.84, 0.09, 0.9, cx, 2.56, z + 0.42, { rx: 0.2 })
      // szyld
      const tex = signTexture(s.text, {
        w: 640, h: 140, bg: s.bg || '#efe2c4', fg: s.fg || '#2b2118', sub: s.sub || null,
        subColor: s.subColor || null, stripe: s.stripe || null, border: 8, size: s.size || 62,
        subSize: 0.3, padding: 30, grain: 0.08, seed: (cfg.seed || 1) + i * 7,
      })
      const signW = segW * 0.84
      const signH = 0.64
      b.box(mat(s.board || '#332b24'), signW + 0.14, signH + 0.14, 0.12, cx, 2.98, z + 0.08)
      addSignPlane(g, tex, signW, signH, cx, 2.98, z + 0.15)
      // neonowa rurka pod szyldem
      if (s.neon) b.box(basicMat(s.neon), signW * 0.86, 0.045, 0.03, cx, 2.62, z + 0.18)
    })
  }

  // mural na ostatnim piętrze
  if (cfg.mural) {
    const m = cfg.mural
    const cols = m.skipCols
    const first = cols[0]
    const last = cols[cols.length - 1]
    const cx = (colX(first) + colX(last)) / 2
    const width = Math.abs(colX(last) - colX(first)) + (span / cfg.cols) + 0.5
    const y = 3.2 + m.floor * 2.8 + 1.45
    b.box(mat(shade(baseColor, 0.02)), width + 0.3, 2.45, 0.08, cx, y, cfg.d / 2 + 0.06)
    const tex = signTexture(m.text, {
      w: 1200, h: 240, bg: shade(baseColor, 0.02), fg: m.fg, sub: m.sub || null, subColor: m.fg,
      border: 0, font: 'Russo One', size: 124, subSize: 0.28, padding: 26, grain: 0.22, seed: (cfg.seed || 3) + 50,
    })
    addSignPlane(g, tex, width, 2.3, cx, y, cfg.d / 2 + 0.105)
  }

  // billboard na dachu
  if (cfg.billboard) {
    const bb = cfg.billboard
    const bw = bb.w || 8.4
    const bh = bb.h || 2.6
    const by = h + 1.9
    const bz = cfg.d / 2 - 1.2
    b.box(mat('#4a4642'), 0.18, 2.6, 0.18, -bw * 0.32, h + 0.9, bz - 0.08)
    b.box(mat('#4a4642'), 0.18, 2.6, 0.18, bw * 0.32, h + 0.9, bz - 0.08)
    b.box(mat('#3e3a36'), 0.12, 1.9, 0.12, 0, h + 1.0, bz - 0.06, { rz: 0.7 })
    b.box(mat('#5a554f'), bw + 0.3, bh + 0.3, 0.16, 0, by, bz)
    const tex = billboardTexture({ title: bb.title, sub: bb.sub, top: bb.top })
    addSignPlane(g, tex, bw, bh, 0, by, bz + 0.1)
  }

  // drobnica na dachu: anteny, kominy
  for (let i = 0; i < 3; i++) {
    const ax = -cfg.w * 0.36 + i * cfg.w * 0.34 + r() * 0.8
    const ah = 1.5 + r() * 1.5
    b.box(mat('#4c4b4a'), 0.055, ah, 0.055, ax, h + 0.55 + ah / 2, -cfg.d * 0.18 + r() * 1.2)
    b.box(mat('#4c4b4a'), 0.9, 0.045, 0.045, ax, h + 0.55 + ah * 0.82, -cfg.d * 0.18)
    b.box(mat('#4c4b4a'), 0.6, 0.04, 0.04, ax, h + 0.55 + ah * 0.62, -cfg.d * 0.18)
  }
  b.box(wallDark, 1.6, 0.9, 1.3, cfg.w * 0.28, h + 0.82, -cfg.d * 0.15)
  b.box(mat('#6b6761'), 1.8, 0.1, 1.5, cfg.w * 0.28, h + 1.3, -cfg.d * 0.15)

  b.build(g)
  return g
}

export function buildBuildings(scene) {
  // ── Pierzeja północna (od strony kamery: lewa → prawa) ──
  // Dwa duże lokale w jednej, murowanej północnej pierzei.
  // Znajdują się na osi patrzenia zza lady i są odwrócone ku targowemu placowi.
  // Budynki publiczne stoją za ulicą i mają fasady zwrócone ku graczowi (+Z -> −Z).
  apartment(scene, {
    x: -8.3, z: 20.5, w: 14.6, d: 8.6, floors: 4, cols: 7, seed: 11,
    ry: Math.PI,
    color: '#a8a49b', stairCol: 2, balconyCols: [1, 4],
    groundSigns: [{
      text: 'BAR MLECZNY', sub: 'ZUPA • PLACEK • NABIAŁ', bg: '#f0e3c8', fg: '#9e2f29',
      stripe: '#9e2f29', board: '#d9caad', awning: '#b33a2f', neon: '#f3d9a0',
    }],
  })

  // Pewex — fasada i szyld zwrócone ku kamerze zza lady.
  apartment(scene, {
    x: 8.3, z: 20.5, w: 17.6, d: 8.6, floors: 5, cols: 9, seed: 23,
    ry: Math.PI,
    color: '#b9aa8d', stairCol: 4, balconyCols: [2, 5, 7],
    groundSigns: [{
      text: 'PEWEX', sub: 'TOWARY Z IMPORTU', bg: '#204f8c', fg: '#f8eed9', subColor: '#ffd766',
      stripe: '#e0b33f', board: '#1d3b63', awning: '#234f8a', neon: '#ffd766',
    }],
    billboard: { title: 'POKÓJ', sub: 'NIECH ŻYJE POKÓJ NA ŚWIECIE', top: 'PRL • LIPIEC 1980', w: 8.8, h: 2.75 },
  })

  apartment(scene, {
    x: 20.3, z: 20.5, w: 11.8, d: 7.8, floors: 4, cols: 5, seed: 37,
    ry: Math.PI,
    color: '#9fa19c', stairCol: 1, balconyCols: [0, 3],
    groundSigns: [{
      text: 'KSIĄŻKI • PRASA', sub: 'RUCH • PISMA • KSIĄŻKI', bg: '#e8d9b9', fg: '#293d4d',
      stripe: '#b33a2f', board: '#cbbda0', awning: '#33556f',
    }],
  })

  // ── Pierzeje boczne (zwrócone do rynku) ──
  apartment(scene, {
    x: -23.6, z: -4.8, w: 16, d: 8, floors: 5, cols: 7, seed: 41, ry: Math.PI / 2,
    color: '#9c9992', stairCol: 2, balconyCols: [0, 3, 6],
    groundSigns: [
      {
        text: 'SKLEP SPOŻYWCZY', sub: 'ARTYKUŁY ŻYWNOŚCIOWE', bg: '#e9dcc2', fg: '#3e5f3e',
        stripe: '#3e5f3e', board: '#d2c4a7', awning: '#4c6e4a',
      },
      {
        text: 'MIĘSO I WĘDLINY', sub: 'ŚWIEŻE • CODZIENNIE', bg: '#f0e0c3', fg: '#9e2f29',
        stripe: '#9e2f29', board: '#ddcaad', awning: '#a43a2f',
      },
    ],
    mural: {
      text: 'Czyn społeczny', sub: 'BUDUJE NASZĄ WSPÓLNĄ PRZYSZŁOŚĆ', floor: 4, skipCols: [2, 3, 4, 5],
      bg: '#9c9992', fg: '#efe0c2',
    },
  })

  apartment(scene, {
    x: 23.6, z: -5.0, w: 16, d: 8, floors: 5, cols: 7, seed: 53, ry: -Math.PI / 2,
    color: '#b2a588', stairCol: 5, balconyCols: [0, 3, 6],
    groundSigns: [
      {
        text: 'KINO POKÓJ', sub: 'FILM RADZIECKI • BILETY 15 zł', bg: '#2d2b4a', fg: '#ffd77a',
        subColor: '#f2ece0', stripe: '#c94a4a', board: '#201e38', awning: '#3c3a66', neon: '#ffcf5a',
      },
      {
        text: 'KWIACIARNIA', sub: 'KWIATY CIĘTE I DONICZKOWE', bg: '#f2e5ca', fg: '#a1352d',
        stripe: '#4f7c4a', board: '#dccdb0', awning: '#b33a2f',
      },
    ],
    mural: {
      text: 'PRZODUJEMY W PRACY', sub: 'BRYGADA SOCJALISTYCZNEJ PRACY', floor: 4, skipCols: [1, 2, 3, 4, 5],
      bg: '#b2a588', fg: '#8e2d27',
    },
  })

  // Akcenty uliczne przy fasadach: przystanek, witryny i mała miejska infrastruktura.
  const street = new StaticBatch()
  const streetRed = mat('#a94438')
  const streetBlue = mat('#31536b')
  street.box(mat('#c9b99b'), 8.4, 0.14, 1.25, -20.5, 0.12, 17.1)
  street.box(mat('#5e5b54'), 0.16, 2.25, 0.16, -24.35, 1.12, 17.05)
  street.box(mat('#e2d7bc'), 3.2, 0.58, 0.12, -22.8, 2.18, 17.05)
  street.box(streetBlue, 2.7, 0.42, 0.10, -22.8, 2.05, 17.15)
  street.box(mat('#efe6cd'), 1.35, 0.25, 0.06, -22.8, 2.02, 17.22)
  street.box(streetRed, 1.0, 0.12, 0.1, -22.8, 1.85, 17.22)

  // Napisy drogowe i tablica przystankowa są bliżej ulicy niż kioski, więc zachowują miejsce.
  street.box(mat('#6b6b64'), 0.12, 2.0, 0.12, 17.4, 1.0, 17.1)
  street.box(mat('#31536b'), 2.65, 0.95, 0.12, 17.4, 2.12, 17.1)
  street.box(mat('#f5e8c8'), 2.35, 0.12, 0.14, 17.4, 2.30, 17.18)
  street.box(mat('#f5e8c8'), 0.18, 0.44, 0.14, 16.65, 1.97, 17.18)
  street.box(mat('#f5e8c8'), 0.18, 0.44, 0.14, 18.15, 1.97, 17.18)

  // Kontener śmieciowy i skrzynka pocztowa obok dalej ciągnącej się pierzei.
  street.box(mat('#4d6d58'), 1.8, 1.35, 1.2, -25.8, 0.68, 17.15)
  street.cyl(mat('#efddb3'), 0.58, 0.58, 1.15, 12, -28.2, 0.58, 17.1)
  street.box(mat('#efddb3'), 0.95, 0.12, 0.7, -28.2, 1.18, 17.1)
  street.box(streetRed, 1.25, 0.25, 0.62, -28.2, 0.78, 17.1)
  street.build(scene)

  // ── Dalekie tło: wieżowce i bloki w mgle ──
  const b = new StaticBatch()
  const farMat = mat('#9d9b96')
  const farMat2 = mat('#aaa298')
  const farWin = mat('#6f7780', { roughness: 0.5 })
  const blocks = [
    [-24, -35, 10, 26, 9, farMat2], [-10, -38, 11, 31, 10, farMat],
    [6, -36, 9, 24, 9, farMat2], [20, -39, 12, 29, 10, farMat], [33, -35, 9, 21, 9, farMat2],
  ]
  for (const [x, z, w, h, d, m] of blocks) {
    b.box(m, w, h, d, x, h / 2, z)
    b.box(mat('#74716c'), w + 0.4, 0.45, d + 0.4, x, h + 0.2, z)
    const rr = rng(Math.floor(x * 7 + 99))
    for (let fy = 0; fy < Math.floor((h - 4) / 3); fy++) {
      for (let cx = 0; cx < 4; cx++) {
        if (rr() < 0.25) continue
        b.box(rr() < 0.15 ? mat('#e9c17a') : farWin, 0.95, 1.25, 0.12, x - w / 2 + 1.3 + cx * (w - 2.6) / 3, 4.2 + fy * 3, z + d / 2 + 0.05)
      }
    }
    b.box(mat('#55524e'), 0.08, 3.2, 0.08, x + w * 0.2, h + 1.6, z - 1)
  }
  // komin ciepłowni w tle
  b.cyl(mat('#a7a29a'), 1.1, 1.9, 34, 10, -36, 17, -52)
  b.cyl(mat('#b84a3e'), 1.14, 1.14, 3.0, 10, -36, 32, -52)

  // Kopalnia i szyb wydobywczo-winda jako czytelny element industrialnego horyzontu.
  const mine = new StaticBatch()
  const mineWall = mat('#5f5d58')
  const mineDark = mat('#343936')
  const mineRoof = mat('#725a42')
  mine.box(mineWall, 12, 5.2, 7, -31, 2.6, -58)
  mine.box(mineRoof, 13.4, 0.45, 8.4, -31, 5.65, -58, { rx: 0.03 })
  mine.box(mineDark, 5.2, 3.6, 0.25, -31, 2.2, -54.32)
  mine.box(mineRoof, 6.2, 0.35, 0.55, -31, 4.25, -54.05)
  for (const px of [-35.5, -26.5]) {
    mine.box(mineDark, 0.22, 11.5, 0.22, px, 5.75, -56.5)
  }
  mine.box(mineDark, 9.2, 0.35, 0.35, -31, 11.2, -56.5)
  mine.box(mineDark, 0.45, 9.5, 0.45, -31, 7.0, -56.5)
  mine.box(mat('#b8a37f'), 1.8, 1.0, 0.35, -31, 7.9, -56.2)
  mine.cyl(mat('#7d7b73'), 1.15, 1.15, 1.8, 12, -31, 10.2, -56.5)
  mine.box(mineRoof, 1.8, 0.22, 2.2, -31, 11.35, -56.5)
  mine.box(mat('#d3bd82'), 0.32, 0.32, 0.12, -31, 7.9, -55.95)
  mine.build(scene)
  b.build(scene)
}
