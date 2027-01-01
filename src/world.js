// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — świat gry, kamera, gracz, klienci, milicjant
// ─────────────────────────────────────────────────────────────

import * as THREE from 'three'
import { buildSky, buildGround, buildBuildings } from './buildings.js'
import { createStalls } from './stalls.js'
import { createOwnStall } from './ownstall.js'
import { createProps } from './props.js'
import {
  createPerson, animatePerson, lerpAngle, makeCustomerLook,
  PLAYER_LOOK, OFFICER_LOOK,
} from './people.js'
import { clamp } from './gfx.js'
import { QUEUE_SLOTS, EXIT_POINTS, INSPECT_SPOT, OFFICER_PATH } from './layout.js'

export { QUEUE_SLOTS, EXIT_POINTS, INSPECT_SPOT } from './layout.js'

export class World {
  constructor(canvas) {
    this.canvas = canvas
    this.isCoarse = window.matchMedia?.('(pointer: coarse)').matches || false
    this.renderer = new THREE.WebGLRenderer({
      canvas, antialias: !this.isCoarse, powerPreference: 'high-performance', alpha: false,
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isCoarse ? 1.35 : 1.75))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.12
    this.renderer.outputColorSpace = THREE.SRGBColorSpace

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color('#d8b98e')
    this.scene.fog = new THREE.FogExp2('#e7c89f', 0.0068)
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 240)
    this.time = 0
    this.elapsed = 0
    this.viewW = 1
    this.viewH = 1
    this.camInit = false

    this.camPos = new THREE.Vector3()
    this.camLook = new THREE.Vector3()
    this._tmp = new THREE.Vector3()
    this._desPos = new THREE.Vector3()
    this._desLook = new THREE.Vector3()

    // Obrót kamery zza lady. Pozycja gracza i kamera pozostają nieruchome;
    // użytkownik obraca tylko kierunek spojrzenia w ograniczonym zakresie.
    this.cameraYaw = 0
    this.cameraPitch = 0
    this._cameraDragging = false
    this._cameraPointerId = null
    this._cameraLastX = 0
    this._cameraLastY = 0
    this._bindCameraControls()

    this.player = { x: 0.35, z: 1.32, yaw: 0, phase: 0 }
    this.officerState = { mode: 'patrol', pathIndex: 0, returnIndex: 3, x: OFFICER_PATH[0].x, z: OFFICER_PATH[0].z, yaw: 0 }
    this.strollers = []
    this.vendors = []
    this.pigeons = []
    this.emptyCount = 0

    this.obstacles = [
      { x1: -3.36, x2: 3.36, z1: 2.08, z2: 3.03 },   // lada
      { x1: -3.38, x2: -1.80, z1: 0.14, z2: 1.08 },  // biurko z komputerem
      { x1: -0.92, x2: 3.38, z1: -0.78, z2: -0.08 }, // wieszak
      { x1: 2.45, x2: 3.4, z1: 0.12, z2: 1.04 },     // kartony
      { x1: -1.75, x2: -0.86, z1: -0.3, z2: 0.42 },  // kartony przy wieszaku
      { x1: -10.95, x2: -5.7, z1: -0.6, z2: 3.55 },  // stragan lewy
      { x1: 5.7, x2: 11.0, z1: -0.55, z2: 3.55 },    // stragan prawy
      { x1: -11.25, x2: -6.0, z1: 6.25, z2: 10.55 }, // warzywa
      { x1: 6.0, x2: 11.25, z1: 6.2, z2: 10.55 },    // kwiaty
      { x1: -4.85, x2: -3.55, z1: 4.0, z2: 5.0 },    // plakat na stojaku
      { x1: -6.05, x2: -4.85, z1: 5.9, z2: 7.0 },    // latarnia lewa
      { x1: 4.9, x2: 6.1, z1: 5.9, z2: 7.0 },        // latarnia prawa
    ]
    this.bounds = { minX: -11.6, maxX: 11.6, minZ: -4.35, maxZ: 11.8 }

    this._build()
    this._onResize = () => this.resize()
    window.addEventListener('resize', this._onResize)
    this.resize()
  }

  _bindCameraControls() {
    const canvas = this.canvas
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

    const isBlockedTarget = (target) => {
      if (!(target instanceof Element)) return false
      return !!target.closest('#hud, #overlay, .screen, button, input, select, textarea')
    }

    this._cameraPointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      if (isBlockedTarget(e.target)) return
      // Nie pozwalamy przeciągać kamerą z ekranami tytułu, milicji i nakładkami.
      if (this._cameraMode === 'title' || this._cameraMode === 'inspect') return
      this._cameraDragging = true
      this._cameraPointerId = e.pointerId
      this._cameraLastX = e.clientX
      this._cameraLastY = e.clientY
      try { canvas.setPointerCapture(e.pointerId) } catch {}
      canvas.style.cursor = 'grabbing'
    }

    this._cameraPointerMove = (e) => {
      if (!this._cameraDragging || this._cameraPointerId !== e.pointerId) return
      if (isBlockedTarget(e.target)) return
      const dx = e.clientX - this._cameraLastX
      const dy = e.clientY - this._cameraLastY
      this._cameraLastX = e.clientX
      this._cameraLastY = e.clientY
      const sensitivity = e.pointerType === 'touch' ? 0.0042 : 0.0032
      this.cameraYaw = clamp(this.cameraYaw - dx * sensitivity, -0.62, 0.62)
      this.cameraPitch = clamp(this.cameraPitch - dy * sensitivity, -0.22, 0.16)
    }

    this._cameraPointerUp = (e) => {
      if (this._cameraPointerId !== e.pointerId) return
      this._cameraDragging = false
      this._cameraPointerId = null
      canvas.style.cursor = ''
    }

    canvas.addEventListener('pointerdown', this._cameraPointerDown)
    canvas.addEventListener('pointermove', this._cameraPointerMove)
    canvas.addEventListener('pointerup', this._cameraPointerUp)
    canvas.addEventListener('pointercancel', this._cameraPointerUp)
    canvas.addEventListener('lostpointercapture', this._cameraPointerUp)
  }

  _build() {
    const scene = this.scene
    // ── Światło ──
    this.hemi = new THREE.HemisphereLight('#dcecf7', '#7d654d', 1.28)
    scene.add(this.hemi)
    this.sun = new THREE.DirectionalLight('#ffd7a1', 3.35)
    this.sun.position.set(-14, 21, 11)
    this.sun.target.position.set(0, 0, 1.5)
    this.sun.castShadow = true
    const sm = this.isCoarse ? 1024 : 2048
    this.sun.shadow.mapSize.set(sm, sm)
    this.sun.shadow.camera.left = -16
    this.sun.shadow.camera.right = 16
    this.sun.shadow.camera.top = 16
    this.sun.shadow.camera.bottom = -12
    this.sun.shadow.camera.near = 1
    this.sun.shadow.camera.far = 62
    this.sun.shadow.bias = -0.00045
    this.sun.shadow.normalBias = 0.03
    scene.add(this.sun)
    scene.add(this.sun.target)
    const fill = new THREE.DirectionalLight('#a8c4df', 0.5)
    fill.position.set(11, 8, 14)
    scene.add(fill)
    const rim = new THREE.DirectionalLight('#ffe8c8', 0.32)
    rim.position.set(8, 5, -10)
    scene.add(rim)
    const stallGlow = new THREE.PointLight('#ffcc88', 0.55, 18, 2)
    stallGlow.position.set(0.2, 3.2, 2.2)
    scene.add(stallGlow)

    // ── Otoczenie ──
    buildSky(scene)
    buildGround(scene, this.renderer)
    buildBuildings(scene)
    const { vendors } = createStalls(scene)
    this.vendors = vendors
    createOwnStall(scene)
    createProps(scene)

    // ── Gracz ──
    this.player.mesh = createPerson(PLAYER_LOOK)
    this.player.mesh.position.set(this.player.x, 0, this.player.z)
    this.player.mesh.rotation.y = 0
    scene.add(this.player.mesh)

    // ── Milicjant ──
    this.officer = createPerson(OFFICER_LOOK)
    this.officer.position.set(this.officerState.x, 0, this.officerState.z)
    scene.add(this.officer)

    // ── Przechodnie (tło, bez interakcji) ──
    const strollPaths = [
      [[-12.15, 5.0], [-12.15, 11.0], [-9.0, 11.7]],
      [[12.2, 11.4], [12.2, 5.3], [10.3, 4.2]],
      [[-5.8, 10.8], [5.8, 10.8], [8.0, 7.8]],
      [[-4.3, -3.6], [4.3, -3.6]],
      [[-6.8, 6.2], [-2.8, 6.2], [2.2, 7.0], [6.8, 6.0]],
      [[7.4, 3.2], [7.4, 8.4], [4.7, 10.1]],
      [[-7.0, 3.4], [-7.0, 8.0], [-3.8, 9.8]],
    ]
    for (let i = 0; i < strollPaths.length; i++) {
      const mesh = createPerson(makeCustomerLook('', i + 40))
      const pts = strollPaths[i].map(([x, z]) => new THREE.Vector3(x, 0, z))
      mesh.position.copy(pts[i % pts.length])
      this.scene.add(mesh)
      this.strollers.push({ mesh, pts, idx: (i + 1) % pts.length, dir: 1, speed: 0.72 + i * 0.09 })
    }

    // ── Gołębie ──
    const pg = new THREE.IcosahedronGeometry(1, 0)
    const pgMat = new THREE.MeshStandardMaterial({ color: '#8a8d91', roughness: 0.9, flatShading: true })
    const pgDark = new THREE.MeshStandardMaterial({ color: '#4c4f55', roughness: 0.9, flatShading: true })
    const pgBeak = new THREE.MeshBasicMaterial({ color: '#d8a24a' })
    const spots = [[4.4, 7.45], [-3.3, 7.7], [5.6, 8.6], [-5.6, 4.6], [2.2, 6.9], [-2.6, 9.2]]
    for (let i = 0; i < spots.length; i++) {
      const g = new THREE.Group()
      const body = new THREE.Mesh(pg, pgMat)
      body.scale.set(0.095, 0.075, 0.13)
      body.position.y = 0.11
      g.add(body)
      const head = new THREE.Mesh(pg, pgDark)
      head.scale.set(0.055, 0.055, 0.055)
      head.position.set(0, 0.17, 0.1)
      g.add(head)
      const beak = new THREE.Mesh(pg, pgBeak)
      beak.scale.set(0.018, 0.018, 0.04)
      beak.position.set(0, 0.165, 0.155)
      g.add(beak)
      const tail = new THREE.Mesh(pg, pgDark)
      tail.scale.set(0.06, 0.02, 0.09)
      tail.position.set(0, 0.11, -0.14)
      tail.rotation.x = -0.25
      g.add(tail)
      g.position.set(spots[i][0], 0, spots[i][1])
      g.rotation.y = (i * 1.7) % 6.28
      scene.add(g)
      this.pigeons.push({ g, body, baseY: 0.11, phase: i * 1.9, speed: 0.7 + i * 0.13 })
    }

    // ── Pyłki w powietrzu ──
    const N = 110
    const arr = new Float32Array(N * 3)
    this.dustBase = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const x = (Math.random() - 0.5) * 26
      const y = 0.4 + Math.random() * 8
      const z = -8 + Math.random() * 21
      arr[i * 3] = this.dustBase[i * 3] = x
      arr[i * 3 + 1] = this.dustBase[i * 3 + 1] = y
      arr[i * 3 + 2] = this.dustBase[i * 3 + 2] = z
    }
    const dg = new THREE.BufferGeometry()
    dg.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    this.dust = new THREE.Points(dg, new THREE.PointsMaterial({
      color: '#ffe1ab', size: 0.07, transparent: true, opacity: 0.55, depthWrite: false, sizeAttenuation: true, fog: false,
    }))
    scene.add(this.dust)
  }

  resize() {
    this.viewW = window.innerWidth
    this.viewH = window.innerHeight
    this.renderer.setSize(this.viewW, this.viewH, false)
    this.camera.aspect = this.viewW / this.viewH
    this.camera.updateProjectionMatrix()
  }

  onResize() { this._onResize?.() }

  // ── Klienci ────────────────────────────────────────────────
  spawnCustomer(cust) {
    if (cust.mesh) return
    const mesh = createPerson(cust.look)
    mesh.position.set(cust.spawn.x, 0, cust.spawn.z)
    mesh.rotation.y = Math.atan2(cust.target.x - cust.spawn.x, cust.target.z - cust.spawn.z)
    this.scene.add(mesh)
    cust.mesh = mesh
    cust.arrivedExit = false
  }

  removeCustomer(cust) {
    if (!cust.mesh) return
    this.scene.remove(cust.mesh)
    cust.mesh = null
  }

  // ── Milicja ────────────────────────────────────────────────
  callOfficer() {
    const o = this.officerState
    if (o.mode === 'patrol' || o.mode === 'return') o.mode = 'approach'
  }

  releaseOfficer() {
    const o = this.officerState
    if (o.mode === 'approach' || o.mode === 'wait') {
      o.mode = 'return'
      o.returnIndex = 3
    }
  }

  isOfficerAtStall() { return this.officerState.mode === 'wait' }
  get officerMode() { return this.officerState.mode }

  resetOfficer() {
    const o = this.officerState
    o.mode = 'patrol'
    o.pathIndex = 0
    o.x = OFFICER_PATH[0].x
    o.z = OFFICER_PATH[0].z
    o.yaw = 0
    if (this.officer) this.officer.position.set(o.x, 0, o.z)
  }

  // ── Aktualizacja ───────────────────────────────────────────
  update(dt, params) {
    this.elapsed += dt
    const mode = params.mode || 'title'
    this._cameraMode = mode
    if (mode === 'title' || mode === 'inspect') {
      this.cameraYaw *= Math.exp(-dt * 8)
      this.cameraPitch *= Math.exp(-dt * 8)
    }
    const playing = mode === 'play'
    const ambient = playing || mode === 'title'
    if (ambient) this.time += dt

    this._updatePlayer(dt, params.move || { x: 0, z: 0 }, playing)
    this._updateCustomers(dt, params.customers || [], playing)
    this._updateOfficer(dt, ambient, playing)
    this._updateAmbient(dt, ambient)
    this._updateCamera(dt, mode)
    this.renderer.render(this.scene, this.camera)
  }

  _canStand(nx, nz) {
    const r = 0.33
    if (nx < this.bounds.minX || nx > this.bounds.maxX || nz < this.bounds.minZ || nz > this.bounds.maxZ) return false
    for (const ob of this.obstacles) {
      if (nx > ob.x1 - r && nx < ob.x2 + r && nz > ob.z1 - r && nz < ob.z2 + r) return false
    }
    return true
  }

  _updatePlayer(dt, move, active) {
    const p = this.player
    let mx = move.x || 0
    let mz = move.z || 0
    const len = Math.hypot(mx, mz)
    let moving = false
    if (active && len > 0.05) {
      const inv = 1 / Math.max(1, len)
      mx *= inv
      mz *= inv
      const speed = 4.0 * (move.run ? 1.35 : 1)
      const nx = p.x + mx * speed * dt
      const nz = p.z + mz * speed * dt
      if (this._canStand(nx, p.z)) p.x = nx
      if (this._canStand(p.x, nz)) p.z = nz
      const targetYaw = Math.atan2(mx, mz)
      p.yaw = lerpAngle(p.yaw, targetYaw, 1 - Math.exp(-dt * 12))
      moving = true
    }
    p.mesh.position.set(p.x, 0, p.z)
    p.mesh.rotation.y = p.yaw
    p.mesh.visible = false
    animatePerson(p.mesh, dt, 0, this.elapsed)
  }

  _updateCustomers(dt, customers, active) {
    for (const c of customers) {
      if (!c.mesh || !c.target) continue
      const m = c.mesh
      const dx = c.target.x - m.position.x
      const dz = c.target.z - m.position.z
      const dist = Math.hypot(dx, dz)
      let moving = false
      let speed = 0
      if (active || c.leaving) {
        if (dist > 0.07) {
          c.arrived = false
          speed = c.leaving ? 2.9 : 2.15
          const step = Math.min(dist, speed * dt)
          m.position.x += (dx / dist) * step
          m.position.z += (dz / dist) * step
          const targetYaw = Math.atan2(dx, dz)
          m.rotation.y = lerpAngle(m.rotation.y, targetYaw, 1 - Math.exp(-dt * 9))
          moving = true
        } else if (c.leaving) {
          c.arrived = false
          c.arrivedExit = true
        } else {
          c.arrived = true
          if (c.faceYaw != null) {
            m.rotation.y = lerpAngle(m.rotation.y, c.faceYaw, 1 - Math.exp(-dt * 8))
          }
        }
      } else {
        c.arrived = !c.leaving && dist <= 0.07
      }
      animatePerson(m, dt, moving ? speed : 0, this.elapsed)
    }
  }

  _updateOfficer(dt, ambient, playing) {
    const o = this.officerState
    const mesh = this.officer
    let tx = null
    let tz = null
    let speed = 0
    let move = false

    if (o.mode === 'patrol') {
      if (ambient) {
        const wp = OFFICER_PATH[o.pathIndex]
        tx = wp.x; tz = wp.z; speed = 1.72
        const d = Math.hypot(tx - o.x, tz - o.z)
        if (d < 0.12) o.pathIndex = (o.pathIndex + 1) % OFFICER_PATH.length
        else move = true
      }
    } else if (o.mode === 'approach') {
      if (playing) {
        tx = INSPECT_SPOT.x; tz = INSPECT_SPOT.z; speed = 2.55
        const d = Math.hypot(tx - o.x, tz - o.z)
        if (d < 0.1) { o.mode = 'wait'; o.x = tx; o.z = tz }
        else move = true
      }
    } else if (o.mode === 'wait') {
      if (playing) {
        const d = Math.hypot(INSPECT_SPOT.x - o.x, INSPECT_SPOT.z - o.z)
        if (d > 0.05) { tx = INSPECT_SPOT.x; tz = INSPECT_SPOT.z; speed = 2.2; move = true }
      }
    } else if (o.mode === 'return') {
      if (playing) {
        const wp = OFFICER_PATH[o.returnIndex]
        tx = wp.x; tz = wp.z; speed = 1.95
        const d = Math.hypot(tx - o.x, tz - o.z)
        if (d < 0.15) { o.mode = 'patrol'; o.pathIndex = (o.returnIndex + 1) % OFFICER_PATH.length }
        else move = true
      }
    }

    if (move && tx != null) {
      const dx = tx - o.x
      const dz = tz - o.z
      const d = Math.hypot(dx, dz)
      const step = Math.min(d, speed * dt)
      if (d > 0.001) {
        o.x += dx / d * step
        o.z += dz / d * step
        o.yaw = lerpAngle(o.yaw, Math.atan2(dx, dz), 1 - Math.exp(-dt * 9))
      }
    } else if (o.mode === 'wait') {
      o.yaw = lerpAngle(o.yaw, Math.PI, 1 - Math.exp(-dt * 7))
    }
    mesh.position.set(o.x, 0, o.z)
    mesh.rotation.y = o.yaw
    animatePerson(mesh, dt, move ? speed : 0, this.elapsed)
  }

  _updateAmbient(dt, ambient) {
    // sprzedawcy
    for (const v of this.vendors) animatePerson(v, dt, 0, this.elapsed)
    // przechodnie
    for (const s of this.strollers) {
      const m = s.mesh
      let moving = false
      if (ambient) {
        const t = s.pts[s.idx]
        const dx = t.x - m.position.x
        const dz = t.z - m.position.z
        const d = Math.hypot(dx, dz)
        if (d < 0.15) {
          if (s.pts.length === 2) { s.dir *= -1; s.idx = s.dir > 0 ? 1 : 0 }
          else s.idx = (s.idx + 1) % s.pts.length
        } else {
          const step = Math.min(d, s.speed * dt)
          m.position.x += dx / d * step
          m.position.z += dz / d * step
          m.rotation.y = lerpAngle(m.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-dt * 6))
          moving = true
        }
      }
      animatePerson(m, dt, moving ? s.speed : 0, this.elapsed)
    }
    // gołębie
    for (const p of this.pigeons) {
      const t = this.time * p.speed + p.phase
      const peck = Math.max(0, Math.sin(t * 1.7)) ** 8
      p.g.position.y = Math.abs(Math.sin(t * 2.2)) * 0.02 * (ambient ? 1 : 0)
      p.body.rotation.x = peck * 0.6
      p.g.rotation.y += (ambient ? dt * 0.12 : 0) * Math.sin(t * 0.31)
    }
    // pyłki
    const pos = this.dust.geometry.attributes.position
    const t = this.elapsed
    for (let i = 0; i < pos.count; i++) {
      pos.array[i * 3] = this.dustBase[i * 3] + Math.sin(t * 0.25 + i) * 0.5
      pos.array[i * 3 + 1] = this.dustBase[i * 3 + 1] + Math.sin(t * 0.4 + i * 1.7) * 0.25
      pos.array[i * 3 + 2] = this.dustBase[i * 3 + 2] + Math.cos(t * 0.21 + i) * 0.4
    }
    pos.needsUpdate = true
  }

  _updateCamera(dt, mode) {
    const aspect = this.camera.aspect
    const mobile = aspect < 0.82 || this.viewW < 720
    const dp = this._desPos
    const dl = this._desLook
    let fov = 41
    let k = 1 - Math.exp(-dt * 3.5)

    if (mode === 'title') {
      const t = this.time
      if (mobile) {
        const a = Math.sin(t * 0.075) * 0.42 - 0.35
        dp.set(Math.sin(a) * 13.5 + 1.5, 10.2 + Math.sin(t * 0.05) * 0.5, Math.cos(a) * 13.5 + 11.0)
        dl.set(0, 2.5, 2.0)
        fov = 49
      } else {
        const a = Math.sin(t * 0.075) * 0.55 - 0.38
        dp.set(Math.sin(a) * 13.2 - 1.8, 8.1 + Math.sin(t * 0.06) * 0.45, Math.cos(a) * 13.2 + 6.8)
        dl.set(-2.5, 2.35, 1.6)
        fov = 44
      }
      k = 1 - Math.exp(-dt * 1.8)
    } else if (mode === 'inspect') {
      if (mobile) {
        dp.set(2.2, 12.5, 19.5); dl.set(-1.0, 1.6, 3.3); fov = 45
      } else {
        dp.set(2.3, 8.4, 12.1); dl.set(-0.9, 1.7, 3.4); fov = 38
      }
      k = 1 - Math.exp(-dt * 2.6)
    } else {
      const p = this.player
      if (mobile) {
        // Kadr zza lady: blat i szyld pozostają na przedzie, rynek przed nami jest pełniejszy.
        dp.set(p.x, 2.55, p.z - 0.9)
        dl.set(p.x * 0.35, 1.65, p.z + 10.8)
        fov = 62
      } else {
        dp.set(p.x, 2.72, p.z - 0.75)
        dl.set(p.x * 0.42, 1.55, p.z + 11.4)
        fov = 54
      }

      // Tylko kierunek spojrzenia się obraca; pozycja kamery zza lady zostaje stała.
      const baseDirection = dl.clone().sub(dp)
      const distance = baseDirection.length()
      baseDirection.normalize()
      const centerYaw = Math.atan2(baseDirection.x, baseDirection.z)
      const centerPitch = Math.asin(clamp(baseDirection.y, -1, 1))
      const yaw = centerYaw + this.cameraYaw
      const pitch = centerPitch + this.cameraPitch
      dl.set(
        dp.x + Math.sin(yaw) * Math.cos(pitch) * distance,
        dp.y + Math.sin(pitch) * distance,
        dp.z + Math.cos(yaw) * Math.cos(pitch) * distance,
      )
    }

    if (!this.camInit) {
      this.camInit = true
      this.camPos.copy(dp); this.camLook.copy(dl); this.camera.fov = fov
    } else {
      this.camPos.lerp(dp, k)
      this.camLook.lerp(dl, k)
      this.camera.fov += (fov - this.camera.fov) * (1 - Math.exp(-dt * 2.5))
    }
    this.camera.position.copy(this.camPos)
    this.camera.lookAt(this.camLook)
    this.camera.updateProjectionMatrix()
  }

  // Rzutowanie punktu 3D na ekran (dla bąbelków i znaczników DOM)
  project(x, y, z, out = {}) {
    this._tmp.set(x, y, z).project(this.camera)
    out.x = (this._tmp.x * 0.5 + 0.5) * this.viewW
    out.y = (-this._tmp.y * 0.5 + 0.5) * this.viewH
    out.visible = this._tmp.z < 1 && this._tmp.z > -1 && out.x > -40 && out.x < this.viewW + 40 && out.y > -40 && out.y < this.viewH + 40
    return out
  }

  dispose() {
    window.removeEventListener('resize', this._onResize)
    this.canvas.removeEventListener('pointerdown', this._cameraPointerDown)
    this.canvas.removeEventListener('pointermove', this._cameraPointerMove)
    this.canvas.removeEventListener('pointerup', this._cameraPointerUp)
    this.canvas.removeEventListener('pointercancel', this._cameraPointerUp)
    this.canvas.removeEventListener('lostpointercapture', this._cameraPointerUp)
    this.renderer.dispose()
  }
}
