// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — punkt wejścia aplikacji
// ─────────────────────────────────────────────────────────────

import '@fontsource/russo-one/latin-400.css'
import '@fontsource/pt-sans/latin-400.css'
import '@fontsource/pt-sans/latin-700.css'
import '@fontsource/pt-mono/latin-400.css'
import './style.css'

import { World } from './world.js'
import { Game } from './game.js'
import { AudioManager } from './audio.js'
import { UI } from './ui.js'

const canvas = document.getElementById('scene')
let world
try {
  world = new World(canvas)
} catch (err) {
  console.error('Nie udało się uruchomić sceny 3D:', err)
  const lead = document.querySelector('.title-lead')
  const actions = document.querySelector('.title-actions')
  if (lead) {
    lead.innerHTML = '<b>Nie udało się uruchomić grafiki 3D w tej przeglądarce.</b> Włącz WebGL lub akcelerację sprzętową i odśwież stronę. Gra potrzebuje WebGL 2, żeby narysować targowisko.'
  }
  if (actions) actions.style.display = 'none'
  throw err
}

const game = new Game()
const audio = new AudioManager()
const ui = new UI({ game, audio, world })
const $ = id => document.getElementById(id)

// ── Klienci w scenie 3D ─────────────────────────────────────
// Zbiór zawiera także klientów, którzy właśnie odchodzą (są już poza kolejką gry,
// ale muszą dojść do wyjścia, zanim usuniemy ich model ze sceny).
const customers = new Set()

game.on('customer:spawn', cust => {
  customers.add(cust)
  world.spawnCustomer(cust)
})

function clearCustomers() {
  for (const c of customers) world.removeCustomer(c)
  customers.clear()
}

game.on('game:start', () => {
  clearCustomers()
  world.resetOfficer()
  world.player.x = 0.35
  world.player.z = 1.32
  world.player.yaw = 0
  world.player.mesh.position.set(world.player.x, 0, world.player.z)
})

game.on('day:start', () => world.resetOfficer())
game.on('day:next', () => clearCustomers())

// ── Klawiatura ──────────────────────────────────────────────
const keys = new Set()
const PREVENT = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'])

window.addEventListener('keydown', e => {
  if (ui.isBlocking() || game.phase !== 'play') return
  if (e.code === 'KeyK') {
    e.preventDefault()
    if (!e.repeat) ui.openComputer()
    return
  }
  if (e.code === 'KeyE') {
    e.preventDefault()
    if (!e.repeat) ui.interact()
    return
  }
  if (e.code === 'KeyP') {
    e.preventDefault()
    if (!e.repeat) ui.togglePause()
    return
  }
  if (PREVENT.has(e.code)) e.preventDefault()
  keys.add(e.code)
})

window.addEventListener('keyup', e => { keys.delete(e.code) })
window.addEventListener('blur', () => {
  keys.clear()
  ui.resetJoystick()
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) keys.clear()
})

function getMove() {
  let x = 0
  let z = 0
  if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1
  if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1
  if (keys.has('KeyW') || keys.has('ArrowUp')) z -= 1
  if (keys.has('KeyS') || keys.has('ArrowDown')) z += 1
  if (ui.joy.active) {
    x += ui.joy.x
    z += ui.joy.z
  }
  const len = Math.hypot(x, z)
  if (len > 1) { x /= len; z /= len }
  return { x, z, run: keys.has('ShiftLeft') || keys.has('ShiftRight') }
}

// ── Pętla gry ───────────────────────────────────────────────
let last = performance.now()
let frames = 0

function frame(now) {
  requestAnimationFrame(frame)
  const dt = Math.min(0.1, Math.max(0, (now - last) / 1000))
  last = now
  frames += 1

  const blocked = ui.isBlocking()
  const playing = game.phase === 'play'

  // Logika gry zatrzymuje się w komputerze, pomocy, pauzie i podczas kontroli.
  if (playing && !game.paused && !blocked) {
    game.update(dt)
  }

  // Milicjant dotarł do straganu — otwieramy decyzję kontroli.
  if (game.pendingInspection && world.isOfficerAtStall() && !game.inspection && !blocked) {
    game.openInspection()
  }

  // Kamera kontroli: podczas dojścia milicjanta world musi jeszcze być w trybie „play”,
  // żeby funkcja _updateOfficer przesuwała mundurowego.
  const inspectionOverlay = blocked && (ui.overlay.type === 'inspection' || ui.overlay.type === 'inspectionResult')
  const inspectionCam = inspectionOverlay
    || !!game.inspection
    || (!!game.pendingInspection && world.isOfficerAtStall())
  const worldMode = game.phase === 'title' ? 'title' : inspectionCam ? 'inspect' : 'play'

  // Tryb „1 osobowy” zza lady: sterowanie postacią jest celowo wyłączone.
  // Interakcje obsługują nadal klawisze E/K i przyciski mobilnego UI.
  const move = { x: 0, z: 0, run: false }

  world.update(dt, {
    mode: worldMode,
    move,
    customers: Array.from(customers),
  })

  // Usuń z sceny klientów, którzy doszli do wyjścia.
  for (const c of Array.from(customers)) {
    if (c.leaving && c.arrivedExit) {
      world.removeCustomer(c)
      customers.delete(c)
    }
  }

  ui.tick(dt)
}

requestAnimationFrame(frame)

// Diagnostyka / testy dymne (nie wpływa na rozgrywkę).
window.__targowisko = {
  game, world, ui, audio,
  get frames() { return frames },
}
