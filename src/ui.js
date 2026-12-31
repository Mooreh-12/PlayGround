// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — interfejs: HUD, komputer, milicja, podsumowania
// ─────────────────────────────────────────────────────────────

import {
  ITEM_BY_ID, ITEMS, UPGRADE_BY_ID, NARRATION, NARRATION_EXTRA, GOAL, CLOSE_HOUR, QUEUE_MAX,
} from './data.js'
import { TERMINAL_POS } from './layout.js'
import { customerAvatar, itemIcon, formatZl, formatNum } from './icons.js'
import {
  computerHTML, inspectionHTML, inspectionResultHTML, summaryHTML, helpHTML, pauseHTML, storyHTML, clockLabel,
} from './screens.js'

const $ = id => document.getElementById(id)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

function setText(id, text) {
  const el = typeof id === 'string' ? $(id) : id
  if (el && el.textContent !== text) el.textContent = text
}
function setWidth(id, pct) {
  const el = typeof id === 'string' ? $(id) : id
  if (!el) return
  const v = `${clamp(pct, 0, 100).toFixed(1)}%`
  if (el.style.width !== v) el.style.width = v
}

export class UI {
  constructor({ game, audio, world }) {
    this.game = game
    this.audio = audio
    this.world = world
    this.overlay = null
    this.paused = false
    this.cart = {}
    this.compTab = 'catalog'
    this.compMsg = null
    this.joy = { x: 0, z: 0, active: false, pointerId: null }
    this._hudT = 0
    this._lastNarr = -1e9
    this._lastNarrText = ''
    this._narrTimer = null
    this._bannerTimer = null
    this._stockSig = ''
    this._cardMode = ''
    this._idleKey = ''
    this._custId = null
    this._custStatic = ''
    this._patienceLevel = ''
    this._promptSig = ''
    this._bubbleCustId = null
    this._proj = {}
    this._wasBlocked = false
    this._cardH = 0

    this.contentEl = $('overlay-content')
    this.overlayEl = $('overlay')

    this._bindStatic()
    this._bindOverlay()
    this._bindJoystick()
    this._bindGame()
    this._bindOverlayKeys()
    this._syncAudioButtons()
    this._detectTouch()
    window.addEventListener('resize', () => {
      this._cardH = 0
      setTimeout(() => this._syncCardHeight(), 60)
    })
    setTimeout(() => this._syncCardHeight(), 400)
    try { document.fonts?.ready?.then(() => setTimeout(() => this._syncCardHeight(), 50)) } catch {}
  }

  // Wysokość karty klienta jest współdzielona z CSS (joystick, lektor, toasty)
  _syncCardHeight() {
    const card = $('customer-card')
    if (!card) return
    const h = Math.round(card.offsetHeight)
    if (h > 0 && Math.abs(h - this._cardH) > 1) {
      this._cardH = h
      document.documentElement.style.setProperty('--card-h', `${h}px`)
    }
  }

  // ── Detekcja dotyku ─────────────────────────────────────────
  _detectTouch() {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches
    const touch = coarse || (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window
    if (touch) document.body.classList.add('touch')
    window.addEventListener('touchstart', () => document.body.classList.add('touch'), { once: true, passive: true })
  }

  // ── Pasek audio ─────────────────────────────────────────────
  _syncAudioButtons() {
    const s = this.audio.soundOn
    const v = this.audio.voiceOn
    const ts = $('toggle-sound-title'); if (ts) { ts.setAttribute('aria-pressed', String(s)); ts.textContent = `♪ Dźwięk: ${s ? 'WŁ.' : 'WYŁ.'}` }
    const tv = $('toggle-voice-title'); if (tv) { tv.setAttribute('aria-pressed', String(v)); tv.textContent = `🎙 Lektor: ${v ? 'WŁ.' : 'WYŁ.'}` }
    const hs = $('btn-sound'); if (hs) hs.setAttribute('aria-pressed', String(s))
    const hv = $('btn-voice'); if (hv) hv.setAttribute('aria-pressed', String(v))
  }

  toggleSound() {
    const next = !this.audio.soundOn
    if (next) { this.audio.init(); this.audio.resume() }
    this.audio.setSound(next)
    this._syncAudioButtons()
    if (next && this.audio.ctx) this.audio.click()
  }

  toggleVoice() {
    const next = !this.audio.voiceOn
    this.audio.setVoice(next)
    this._syncAudioButtons()
    this.audio.init()
    this.audio.resume()
    if (next) {
      this.audio.beep()
      // Krótka próbka lektora dopiero po wczytaniu głosów
      if (!this.audio.voice) this.audio._loadVoices?.()
      if (this.audio.voice) this.audio.speak('Lektor gotowy do pracy.')
    }
  }

  // ── Statyczne przyciski ─────────────────────────────────────
  _bindStatic() {
    $('btn-start')?.addEventListener('click', () => this.startGame())
    $('btn-howto')?.addEventListener('click', () => this.openHelp())
    $('toggle-sound-title')?.addEventListener('click', () => this.toggleSound())
    $('toggle-voice-title')?.addEventListener('click', () => this.toggleVoice())
    $('btn-open-computer')?.addEventListener('click', () => this.openComputer())
    $('btn-sound')?.addEventListener('click', () => this.toggleSound())
    $('btn-voice')?.addEventListener('click', () => this.toggleVoice())
    $('btn-pause')?.addEventListener('click', () => this.togglePause())
    $('btn-help')?.addEventListener('click', () => this.openHelp())
    $('btn-close-day')?.addEventListener('click', () => this.closeDay())
    $('btn-touch-computer')?.addEventListener('click', () => this.openComputer())
    $('btn-touch-interact')?.addEventListener('click', () => this.interact())

    $('btn-sell')?.addEventListener('click', () => this.sellActive())
    $('btn-haggle')?.addEventListener('click', () => this.haggleActive())
    $('btn-refuse')?.addEventListener('click', () => this.refuseActive())
    $('btn-usd-buy')?.addEventListener('click', () => this.exchangeUsd('buy'))
    $('btn-usd-sell')?.addEventListener('click', () => this.exchangeUsd('sell'))
    $('btn-usd-refuse')?.addEventListener('click', () => this.refuseActive())
  }

  // ── Zdarzenia gry ───────────────────────────────────────────
  _bindGame() {
    const g = this.game
    g.on('game:start', () => {
      $('title-screen')?.classList.add('hidden')
      $('hud')?.classList.remove('hidden')
      document.body.classList.add('playing')
      if (this.overlay) this.closeOverlay(true)
      this.paused = false
      this.cart = {}
      this.compTab = 'catalog'
      this.compMsg = null
      $('toasts').innerHTML = ''
      $('day-banner')?.classList.add('hidden')
      $('narrator')?.classList.add('hidden')
      this._stockSig = ''
      this._cardMode = ''
      this._custId = null
      this._idleKey = ''
      this._promptSig = ''
      this._hudT = 0
      this._syncAudioButtons()
      this.updateHUD(true)
      setTimeout(() => this._syncCardHeight(), 0)
    })

    g.on('day:start', ({ day, event, delivered }) => {
      this._showBanner(day, event)
      if (delivered && delivered.length) {
        const txt = delivered.map(d => `${d.item.name} ×${d.qty}`).join(', ')
        this.addToast({ text: `Dostawa przyjęta: ${txt}.`, tone: 'good', duration: 3800 })
      }
      this._stockSig = ''
      this._cardMode = ''
      this._custId = null
      this.updateHUD(true)
    })

    g.on('day:next', () => this.updateHUD(true))

    g.on('day:closing', () => {
      this.addToast({ text: '18:00 — stragan zaraz zamyka się. Dokończ kolejkę albo kliknij „Zamknij dzień”.', tone: 'gold' })
    })

    g.on('customer:spawn', () => { this._cardMode = '' })

    g.on('sale', ({ item, qty, total, haggled, offer }) => {
      this.audio.sale()
      this.audio.cash()
      if (haggled) {
        this.addToast({ text: `Wytargowane! ${item.name} ×${qty} — ${formatZl(total)} (zamiast ${formatZl(offer * qty)}).`, tone: 'gold' })
      } else {
        this.addToast({ text: `Sprzedano: ${item.name} ×${qty} za ${formatZl(total)}.`, tone: 'good' })
      }
      this.updateHUD(true)
    })

    g.on('rank:up', ({ rank }) => {
      this.audio.rankUp()
      this.addToast({ text: `Awans! Nowa ranga: „${rank.name}”.`, tone: 'gold', duration: 5200 })
    })

    g.on('haggle:fail', () => {
      this.audio.error()
      this.addToast({ text: 'Targowanie nie wyszło — klient obrażony odchodzi. −2 reputacji.', tone: 'bad' })
    })

    g.on('militia:approach', ({ reason }) => {
      this.audio.siren()
      this.world.callOfficer()
      this.addToast({
        text: reason === 'raid' ? 'NALOT! Milicja idzie do straganu!' : 'Kontrola! Milicja zmierza do straganu.',
        tone: 'bad', duration: 3600,
      })
      g.narrate(NARRATION_EXTRA.inspection_risk, { force: true })
    })

    g.on('inspection:open', snap => {
      this.audio.alarm()
      this._mount('inspection', inspectionHTML(snap), { canClose: false, overlayClass: 'inspection-open' })
      this.resetJoystick()
    })

    g.on('inspection:resolved', res => {
      if (res.choice === 'bluff' && res.ok === false) this.audio.siren()
      else if (res.choice === 'bribe') this.audio.cash()
      else if (res.choice === 'takings') this.audio.error()
      else this.audio.beep()
      this._mount('inspectionResult', inspectionResultHTML(res, g), { canClose: false, overlayClass: 'inspection-open' })
      this.addToast({ text: `Kontrola zakończona: ${res.title}.`, tone: res.ok === false ? 'bad' : 'info' })
      this.updateHUD(true)
    })

    g.on('order', res => {
      this.audio.order()
      this.addToast({ text: `Zamówienie przyjęte: ${res.qtySum} szt. za ${formatZl(res.total)}. Dostawa jutro o 7:00.`, tone: 'good' })
    })

    g.on('upgrade', res => {
      this.audio.upgrade()
      this.addToast({ text: `Inwestycja: ${UPGRADE_BY_ID[res.id]?.name || res.id} — poziom ${res.lvl}.`, tone: 'good' })
    })

    g.on('error', ({ text }) => {
      this.audio.error()
      this.addToast({ text, tone: 'bad' })
    })

    g.on('narrate', ({ text, force, soft }) => this.showNarration(text, { force, soft }))

    g.on('story:open', ({ chapter, index }) => {
      this.audio.click()
      this._mount('story', storyHTML(chapter, g), { canClose: true, overlayClass: 'story-open' })
    })

    g.on('story:choice', ({ chapter, option }) => {
      this.audio.key()
      this.addToast({ text: `Decyzja: ${option.label}`, tone: 'gold', duration: 4200 })
      this._refresh(storyHTML(chapter, g))
      this.updateHUD(true)
    })

    g.on('story:complete', ({ chapter, reward }) => {
      this.audio.rankUp()
      this.addToast({ text: `Rozdział „${chapter.title}” ukończony.`, tone: 'good', duration: 5200 })
      if (this.overlay?.type === 'story') this._refresh(storyHTML(chapter, g))
      this.updateHUD(true)
    })

    g.on('exchange', ({ side, qty, rate, total, usdAfter, cashAfter }) => {
      this.audio.cash()
      const action = side === 'buy' ? 'Kupiono' : 'Sprzedano'
      this.addToast({
        text: `${action} ${qty} USD po ${rate} zł • aktualnie ${usdAfter} USD, ${formatZl(cashAfter)}.`,
        tone: 'gold', duration: 5200,
      })
      this.updateHUD(true)
    })

    g.on('day:end', payload => {
      this.resetJoystick()
      const outcome = payload.outcome
      if (outcome === 'victory') this.audio.rankUp()
      else if (outcome === 'seasonEnd') this.audio.whoosh()
      else this.audio.click()
      this._mount('summary', summaryHTML(payload), { canClose: false, overlayClass: 'summary-open' })
      this.updateHUD(true)
    })
  }

  // ── Dźwięk / lektor / narracja ──────────────────────────────
  showNarration(text, { force = false, soft = false } = {}) {
    if (!text) return
    const now = performance.now()
    if (!force && soft && now - this._lastNarr < 4200) return
    if (!force && text === this._lastNarrText && now - this._lastNarr < 1800) return
    this._lastNarr = now
    this._lastNarrText = text
    const el = $('narrator')
    const txt = $('narrator-text')
    if (el && txt) {
      txt.textContent = text
      el.classList.remove('hidden')
      clearTimeout(this._narrTimer)
      this._narrTimer = setTimeout(() => el.classList.add('hidden'), force ? 7800 : soft ? 5200 : 6500)
    }
    this.audio.speak(text)
  }

  addToast({ text, tone = 'info', duration = 3000 }) {
    const wrap = $('toasts')
    if (!wrap || !text) return
    while (wrap.children.length >= 4) wrap.firstElementChild.remove()
    const el = document.createElement('div')
    el.className = `toast ${tone}`
    el.textContent = text
    wrap.appendChild(el)
    setTimeout(() => {
      el.classList.add('out')
      setTimeout(() => el.remove(), 300)
    }, duration)
  }

  _showBanner(day, event) {
    const el = $('day-banner')
    if (!el) return
    setText('day-banner-label', `DZIEŃ ${day}`)
    setText('day-banner-title', event.headline)
    setText('day-banner-deck', event.deck)
    el.classList.remove('hidden')
    clearTimeout(this._bannerTimer)
    this._bannerTimer = setTimeout(() => el.classList.add('hidden'), 6200)
  }

  // ── Start / pauza / nowa gra ────────────────────────────────
  startGame() {
    this.audio.init()
    this.audio.resume()
    this.closeOverlay(true)
    this.paused = false
    this.game.paused = false
    this.cart = {}
    this.compTab = 'catalog'
    this.compMsg = null
    this.game.startGame()
  }

  restartGame() {
    this.audio.init()
    this.audio.resume()
    this.closeOverlay(true)
    this.paused = false
    this.game.paused = false
    this.cart = {}
    this.compTab = 'catalog'
    this.compMsg = null
    this.game.startGame()
  }

  togglePause() {
    if (this.overlay) {
      if (this.overlay.type === 'pause') this.closeOverlay()
      return
    }
    if (this.game.phase !== 'play') return
    this.paused = true
    this.game.paused = true
    this.resetJoystick()
    this.audio.click()
    this._mount('pause', pauseHTML(this.game), { canClose: true })
  }

  closeDay() {
    if (this.overlay || this.game.phase !== 'play') return
    if (this.game.pendingInspection || this.game.inspection) return
    this.game.endDay('manual')
  }

  // ── Nakładka ────────────────────────────────────────────────
  isBlocking() { return !!this.overlay }

  _mount(type, html, { canClose = false, overlayClass = '' } = {}) {
    this.overlay = { type, canClose }
    const ov = this.overlayEl
    ov.className = `overlay${overlayClass ? ` ${overlayClass}` : ''}`
    ov.setAttribute('aria-hidden', 'false')
    this.contentEl.className = 'overlay-content'
    this.contentEl.scrollTop = 0
    this.contentEl.innerHTML = html
    this.resetJoystick()
  }

  _refresh(html) {
    const scroll = this.contentEl.scrollTop
    const crtBody = this.contentEl.querySelector('.crt-body')
    const crtScroll = crtBody ? crtBody.scrollTop : 0
    this.contentEl.innerHTML = html
    this.contentEl.scrollTop = scroll
    const newBody = this.contentEl.querySelector('.crt-body')
    if (newBody) newBody.scrollTop = crtScroll
  }

  closeOverlay(force = false) {
    if (!this.overlay) return false
    if (!force && !this.overlay.canClose) return false
    const was = this.overlay
    this.overlay = null
    this.overlayEl.className = 'overlay hidden'
    this.overlayEl.setAttribute('aria-hidden', 'true')
    this.contentEl.className = 'overlay-content'
    this.contentEl.innerHTML = ''
    this.resetJoystick()
    if (was.type === 'computer') {
      this.audio.computerOff()
      this.compMsg = null
    }
    if (was.type === 'pause') {
      this.paused = false
      this.game.paused = false
      this.audio.click()
    }
    if (was.type === 'inspectionResult') {
      this.world.releaseOfficer()
    }
    return true
  }

  _bindOverlay() {
    this.contentEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-act]')
      if (!btn || btn.disabled || !this.overlay) return
      const act = btn.dataset.act
      if (act === 'comp-close') { this.closeOverlay(); return }
      if (act === 'comp-tab') {
        const tab = btn.dataset.tab
        this.compTab = ['catalog', 'upgrades', 'missions', 'achievements'].includes(tab) ? tab : 'catalog'
        this.compMsg = null
        this.audio.key()
        this.renderComputer(true)
        return
      }
      if (act === 'mission-claim') {
        const id = btn.dataset.id
        const res = this.game.claimMission(id)
        if (res.ok) {
          this.compMsg = { text: `Odebrano nagrodę: ${res.mission.title}.` }
          this.audio.click()
        } else {
          this.compMsg = { tone: 'err', text: 'Nagroda jest niedostępna lub została już odebrana.' }
          this.audio.error()
        }
        this.renderComputer(true)
        this.updateHUD(true)
        return
      }
      if (act === 'comp-qty') {
        const id = btn.dataset.id
        const delta = Number(btn.dataset.delta) || 0
        const qty = Math.max(0, (this.cart[id] || 0) + delta)
        if (qty > 0) this.cart[id] = qty
        else delete this.cart[id]
        this.compMsg = null
        this.audio.key()
        this.renderComputer(true)
        return
      }
      if (act === 'comp-clear') {
        this.cart = {}
        this.compMsg = null
        this.audio.click()
        this.renderComputer(true)
        return
      }
      if (act === 'comp-order') {
        const res = this.game.order(this.cart)
        if (res.ok) {
          this.cart = {}
          this.compMsg = { text: `Zamówienie przyjęte: ${res.qtySum} szt. za ${formatZl(res.total)}. Dostawa jutro o 7:00.` }
        } else {
          this.audio.error()
          this.compMsg = { tone: 'err', text: res.error || 'Nie udało się złożyć zamówienia.' }
        }
        this.renderComputer(true)
        this.updateHUD(true)
        return
      }
      if (act === 'comp-upgrade') {
        const id = btn.dataset.id
        const res = this.game.buyUpgrade(id)
        if (res.ok) {
          this.compMsg = { text: `Zainstalowano: ${UPGRADE_BY_ID[id]?.name || id} — poziom ${res.lvl}.` }
        } else {
          this.audio.error()
          this.compMsg = { tone: 'err', text: res.error || 'Nie udało się kupić inwestycji.' }
        }
        this.renderComputer(true)
        this.updateHUD(true)
        return
      }
      if (act === 'story-choice') {
        const res = this.game.chooseStoryOption(btn.dataset.id)
        if (!res.ok) {
          this.audio.error()
          this.addToast({ text: res.error || 'Nie można podjąć tej decyzji.', tone: 'bad' })
        }
        return
      }
      if (act === 'story-close') { this.closeOverlay(); return }
      if (act === 'insp-choice') {
        const res = this.game.resolveInspection(btn.dataset.choice)
        if (!res) {
          this.audio.error()
          this.addToast({ text: 'Ta opcja jest teraz niedostępna.', tone: 'bad' })
        }
        return
      }
      if (act === 'insp-continue') { this.continueInspection(); return }
      if (act === 'help-close') { this.closeOverlay(); return }
      if (act === 'pause-resume') { this.closeOverlay(); return }
      if (act === 'pause-new') { this.restartGame(); return }
      if (act === 'summary-next') {
        this.closeOverlay(true)
        this.audio.click()
        this.game.nextDay()
        this.updateHUD(true)
        return
      }
      if (act === 'summary-extend') {
        this.closeOverlay(true)
        this.audio.click()
        this.game.extendSeason()
        this.updateHUD(true)
        return
      }
      if (act === 'summary-new') { this.restartGame(); return }
    })
  }

  _bindOverlayKeys() {
    window.addEventListener('keydown', e => {
      if (!this.overlay || e.repeat) return
      const type = this.overlay.type
      let handled = true
      if (e.code === 'Escape' && this.overlay.canClose) {
        this.closeOverlay()
      } else if (type === 'pause' && e.code === 'KeyP') {
        this.closeOverlay()
      } else if (type === 'inspection' && ['Digit1', 'Digit2', 'Digit3', 'Numpad1', 'Numpad2', 'Numpad3'].includes(e.code)) {
        const choice = { 1: 'bribe', 2: 'takings', 3: 'bluff' }[Number(e.code.slice(-1))]
        const btn = this.contentEl.querySelector(`[data-act="insp-choice"][data-choice="${choice}"]`)
        if (btn && !btn.disabled) btn.click()
      } else if (type === 'inspectionResult' && ['Enter', 'Space', 'KeyE'].includes(e.code)) {
        this.continueInspection()
      } else {
        handled = false
      }
      if (handled) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
    }, true)
  }

  // ── Komputer ────────────────────────────────────────────────
  openComputer() {
    const g = this.game
    if (g.phase !== 'play' || this.overlay || g.pendingInspection || g.inspection) return false
    this.audio.init()
    this.audio.resume()
    this.cart = {}
    this.compTab = 'catalog'
    this.compMsg = null
    this.audio.computerOn()
    if (!g.flags.firstComputer) {
      g.flags.firstComputer = true
      g.narrate(NARRATION.first_computer, { force: true })
    }
    this.renderComputer(false)
    return true
  }

  renderComputer(rerender = false) {
    const html = computerHTML({
      game: this.game, tab: this.compTab, cart: this.cart, message: this.compMsg,
    })
    if (rerender && this.overlay?.type === 'computer') this._refresh(html)
    else this._mount('computer', html, { canClose: true, overlayClass: 'computer-open' })
  }

  // ── Pomoc ───────────────────────────────────────────────────
  openHelp() {
    if (this.overlay) return
    this.audio.init()
    this.audio.click()
    this._mount('help', helpHTML(), { canClose: true, overlayClass: 'help-open' })
  }

  // ── Akcje klienta / interakcja ──────────────────────────────
  nearComputer() {
    const p = this.world.player
    return Math.hypot(p.x - TERMINAL_POS.x, p.z - TERMINAL_POS.z) < 2.15
  }

  interact() {
    const g = this.game
    if (g.phase !== 'play' || this.overlay || g.pendingInspection || g.inspection) return
    if (this.nearComputer()) { this.openComputer(); return }
    const cust = g.activeCustomer
    if (cust) {
      const res = g.acceptSale()
      if (res.ok) return
      if (res.error === 'stock') {
        this.audio.error()
        this.addToast({ text: 'Brak towaru na stanie. Otwórz komputer (K) i zamów dostawę na jutro.', tone: 'bad' })
      }
    }
  }

  sellActive() {
    const g = this.game
    if (g.phase !== 'play' || this.overlay || g.pendingInspection || g.inspection) return
    if (!g.activeCustomer) return
    const res = g.acceptSale()
    if (res.ok) this.audio.click()
  }

  haggleActive() {
    const g = this.game
    if (g.phase !== 'play' || this.overlay || g.pendingInspection || g.inspection) return
    const cust = g.activeCustomer
    if (!cust) return
    if ((g.inventory[cust.itemId] || 0) < cust.qty) { this.audio.error(); return }
    this.audio.click()
    g.haggleSale()
  }

  refuseActive() {
    const g = this.game
    if (g.phase !== 'play' || this.overlay || g.pendingInspection || g.inspection) return
    if (!g.activeCustomer) return
    this.audio.click()
    g.refuseActive()
  }

  continueInspection() {
    if (this.overlay?.type !== 'inspectionResult') return
    this.audio.click()
    this.closeOverlay(true)
    this.world.releaseOfficer()
    this.updateHUD(true)
  }

  exchangeUsd(side) {
    const g = this.game
    if (g.phase !== 'play' || this.overlay || g.pendingInspection || g.inspection) return
    const cust = g.activeCustomer
    if (!cust || cust.kind !== 'cinkciarz') {
      this.audio.error()
      this.addToast({ text: 'Wymiana jest możliwa tylko z Bronkiem przy ladzie.', tone: 'bad' })
      return
    }
    const res = g.exchangeCurrency(side)
    if (!res.ok) {
      this.audio.error()
      this.addToast({ text: res.error || 'Wymiana się nie udała.', tone: 'bad' })
    }
  }

  // ── Joystick dotykowy ───────────────────────────────────────
  resetJoystick() {
    this.joy.x = 0
    this.joy.z = 0
    this.joy.active = false
    this.joy.pointerId = null
    const knob = $('joystick-knob')
    if (knob) knob.style.transform = 'translate(-50%, -50%)'
  }

  _bindJoystick() {
    const el = $('joystick')
    const knob = $('joystick-knob')
    if (!el || !knob) return
    const move = e => {
      const rect = el.getBoundingClientRect()
      if (!rect.width) return
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const max = rect.width * 0.27
      let dx = e.clientX - cx
      let dy = e.clientY - cy
      const len = Math.hypot(dx, dy)
      if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max }
      this.joy.x = dx / max
      this.joy.z = dy / max
      this.joy.active = Math.hypot(dx, dy) > 3
      knob.style.transform = `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px))`
    }
    el.addEventListener('pointerdown', e => {
      if (this.overlay) return
      e.preventDefault()
      this.joy.pointerId = e.pointerId
      try { el.setPointerCapture(e.pointerId) } catch {}
      move(e)
    })
    el.addEventListener('pointermove', e => {
      if (this.joy.pointerId !== e.pointerId) return
      e.preventDefault()
      move(e)
    })
    const end = e => {
      if (this.joy.pointerId !== e.pointerId) return
      this.resetJoystick()
    }
    el.addEventListener('pointerup', end)
    el.addEventListener('pointercancel', end)
    el.addEventListener('lostpointercapture', end)
  }

  // ── HUD ─────────────────────────────────────────────────────
  tick(dt) {
    if (this.game.phase === 'title') return
    const blocked = !!this.overlay
    if (blocked !== this._wasBlocked) {
      this._wasBlocked = blocked
      this._promptSig = ''
    }
    this._hudT -= dt
    if (this._hudT <= 0) {
      this._hudT = 0.1
      this.updateHUD()
    }
    this.updateCustomerCard()
    this.updateBubbles()
    this.updatePrompt()
  }

  updateHUD(force = false) {
    const g = this.game
    if (g.phase === 'title') return

    setText('hud-date', g.dateLabel())
    setText('hud-event', g.event.label)
    setText('hud-clock', clockLabel(g.time))
    setText('hud-day-count', `Dzień ${g.day} / ${g.seasonDays}`)
    setText('hud-cash', formatZl(g.cash))
    setText('hud-usd', `${g.usd} USD`)
    setText('hud-utarg', formatZl(g.today.utarg))
    setText('hud-goal', `${formatNum(g.cash)} / ${formatNum(GOAL)} zł`)
    setWidth('hud-goal-bar', (g.cash / GOAL) * 100)

    // Ranga i reputacja
    const r = g.rank
    const nr = g.nextRank
    setText('hud-rank', r.name)
    if (nr) {
      setText('hud-rep', `${g.rep} / ${nr.min} pkt`)
      setWidth('hud-rep-bar', ((g.rep - r.min) / Math.max(1, nr.min - r.min)) * 100)
      setText('hud-rep-hint', `Do rangi „${nr.name}”: ${Math.max(0, nr.min - g.rep)} pkt reputacji.`)
    } else {
      setText('hud-rep', `${g.rep} pkt • MAX`)
      setWidth('hud-rep-bar', 100)
      setText('hud-rep-hint', 'Najwyższa ranga — jesteś legendą Zielonego Rynku.')
    }

    // Podejrzenie milicji
    const risk = g.suspicion
    let label = 'SPOKÓJ'
    let level = 'low'
    let hint = 'Trzymaj czysty interes albo miej jeansy USA na łapówkę.'
    if (risk >= 85) {
      label = 'GORĄCO'; level = 'max'
      hint = 'Milicja niemal na pewno Cię sprawdzi. Przygotuj jeansy albo gotówkę.'
    } else if (risk >= 70) {
      label = 'WYSOKIE'; level = 'high'
      hint = 'Szykuje się kontrola. Przygotuj jeansy na łapówkę albo utarg do oddania.'
    } else if (risk >= 40) {
      label = 'UWAGA'; level = 'mid'
      hint = 'Kapitan zaczyna się przyglądać. Kolejne zachodnie sztuki zwiększą ryzyko.'
    }
    const rl = $('hud-risk-label')
    const rf = $('hud-risk-fill')
    if (rl) {
      if (rl.textContent !== label) rl.textContent = label
      if (rl.dataset.level !== level) rl.dataset.level = level
    }
    if (rf) {
      if (rf.dataset.level !== level) rf.dataset.level = level
      setWidth(rf, risk)
    }
    setText('hud-risk-hint', hint)

    this._renderStock()

    const closeBtn = $('btn-close-day')
    if (closeBtn) {
      const show = g.phase === 'play' && g.time >= CLOSE_HOUR
      closeBtn.classList.toggle('hidden', !show)
    }
  }

  _renderStock() {
    const g = this.game
    const pendingText = g.pendingOrders.map(o => `${o.itemId}:${o.qty}`).join(',')
    const sig = `${ITEMS.map(i => g.inventory[i.id] || 0).join(',')}|${pendingText}|${g.capacity}`
    if (sig === this._stockSig) return
    this._stockSig = sig

    const parts = []
    for (const item of ITEMS) {
      const qty = g.inventory[item.id] || 0
      if (qty > 0) {
        parts.push(`<div class="stock-item"><span class="si-ico">${itemIcon(item)}</span><span class="si-name">${item.short}</span><span class="si-qty">${qty}</span></div>`)
      }
    }
    for (const o of g.pendingOrders) {
      const item = ITEM_BY_ID[o.itemId]
      if (!item) continue
      parts.push(`<div class="stock-item pending"><span class="si-ico">📦</span><span class="si-name">${item.short} (w drodze)</span><span class="si-qty">+${o.qty}</span></div>`)
    }
    if (!parts.length) parts.push('<div class="stock-empty">Magazynek pusty — zamów towar w komputerze (K).</div>')
    const list = $('stock-list')
    if (list) list.innerHTML = parts.join('')

    setText('stock-count', `${g.stockTotal} / ${g.capacity}`)
    setWidth('stock-bar', (g.stockTotal / g.capacity) * 100)
    setText('stock-pending', g.pendingTotal > 0 ? `W drodze na jutro: ${g.pendingTotal} szt.` : '')
  }

  updateCustomerCard() {
    const g = this.game
    const cust = g.activeCustomer
    const idleEl = $('cust-idle')
    const activeEl = $('cust-active')
    if (!idleEl || !activeEl) return

    if (!cust) {
      if (this._cardMode !== 'idle' || this._custId !== null) {
        this._cardMode = 'idle'
        this._custId = null
        activeEl.classList.add('hidden')
        idleEl.classList.remove('hidden')
        this._idleKey = ''
      }
      const front = g.queue[0]
      let title, sub, alert = false
      if (front) {
        title = 'Klient idzie do straganu…'
        sub = `${front.name} już zmierza do lady. Przygotuj towar.`
      } else if (g.time >= CLOSE_HOUR) {
        title = 'Czas zamykać stragan'
        sub = 'Kliknij „Zamknij dzień” w prawym górnym rogu, żeby policzyć utarg.'
        alert = true
      } else {
        title = 'Kolejka pusta'
        sub = 'Klienci zaraz podejdą. Możesz zamówić towar w komputerze (K).'
      }
      const key = `${title}|${sub}|${alert}`
      if (key !== this._idleKey) {
        this._idleKey = key
        setText('cust-idle-title', title)
        setText('cust-idle-sub', sub)
        idleEl.classList.toggle('alert', alert)
        this._syncCardHeight()
      }
      return
    }

    const locked = !!(g.pendingInspection || g.inspection)

    if (cust.kind === 'cinkciarz') {
      const staticKey = `${cust.id}|${g.usd}|${g.cash}|${cust.usdBuyRate}|${cust.usdSellRate}|${g.queue.length}|${locked ? 1 : 0}`
      if (this._cardMode !== 'cinkciarz' || this._custId !== cust.id || this._custStatic !== staticKey) {
        this._cardMode = 'cinkciarz'
        this._custId = cust.id
        this._custStatic = staticKey
        idleEl.classList.add('hidden')
        activeEl.classList.remove('hidden')

        setText('cust-avatar', '💵')
        setText('cust-name', cust.name)
        setText('cust-quote', cust.quote)
        setText('cust-queue', `${g.queue.length} os.`)
        setText('cust-item', 'Nielegalna wymiana USD')
        const iconEl = $('cust-icon')
        if (iconEl) {
          iconEl.textContent = '💵'
          iconEl.classList.remove('west')
        }
        const labelEl = activeEl.querySelector('.want-price-label')
        if (labelEl) labelEl.textContent = 'Partia'
        setText('cust-price', `${cust.tradeQty} USD`)
        const meta = $('cust-meta')
        if (meta) {
          meta.textContent = `kupno ${cust.usdSellRate} zł/USD • skup ${cust.usdBuyRate} zł/USD • masz ${g.usd} USD`
          meta.classList.toggle('missing', g.usd < cust.tradeQty)
        }
        const warn = $('cust-warning')
        if (warn) {
          warn.classList.remove('hidden')
          warn.textContent = 'Wymiana waluty podnosi podejrzenie milicji. Kurs ważny tylko przy Bronku.'
        }
        const regularActions = activeEl.querySelector('.cust-actions')
        if (regularActions) regularActions.classList.add('hidden')
        const currencyActions = $('currency-actions')
        if (currencyActions) currencyActions.classList.remove('hidden')
        const buy = $('btn-usd-buy')
        if (buy) {
          buy.disabled = locked || g.cash < cust.usdSellRate * cust.tradeQty
          buy.textContent = `Kup ${cust.tradeQty} USD`
        }
        const sell = $('btn-usd-sell')
        if (sell) {
          sell.disabled = locked || g.usd < cust.tradeQty
          sell.textContent = `Sprzedaj ${cust.tradeQty} USD`
        }
        const refuse = $('btn-usd-refuse')
        if (refuse) refuse.disabled = locked
        const note = $('currency-note')
        if (note) note.textContent = `Bronek kupuje po ${cust.usdBuyRate} zł/USD, sprzedaje po ${cust.usdSellRate} zł/USD.`
        this._patienceLevel = ''
        this._syncCardHeight()
      }
    } else {
      const item = ITEM_BY_ID[cust.itemId]
      if (!item) return
      const stock = g.inventory[cust.itemId] || 0
      const missing = stock < cust.qty
      const staticKey = `${cust.id}|${stock}|${cust.qty}|${g.queue.length}|${locked ? 1 : 0}|${g.upgrades.calc}|${g.rankIndex}`

    if (this._cardMode !== 'active' || this._custId !== cust.id || this._custStatic !== staticKey) {
      this._cardMode = 'active'
      this._custId = cust.id
      this._custStatic = staticKey
      idleEl.classList.add('hidden')
      activeEl.classList.remove('hidden')

      setText('cust-avatar', customerAvatar(cust))
      setText('cust-name', cust.name)
      setText('cust-quote', cust.quote)
      setText('cust-queue', `${g.queue.length} os.`)
      setText('cust-item', item.name)
      const regularActions = activeEl.querySelector('.cust-actions')
      if (regularActions) regularActions.classList.remove('hidden')
      const currencyActions = $('currency-actions')
      if (currencyActions) currencyActions.classList.add('hidden')
      const iconEl = $('cust-icon')
      if (iconEl) {
        iconEl.textContent = itemIcon(item)
        iconEl.classList.toggle('west', item.tier === 'west')
      }
      const labelEl = activeEl.querySelector('.want-price-label')
      if (labelEl) labelEl.textContent = cust.qty > 1 ? 'Oferta / szt.' : 'Oferta'
      setText('cust-price', formatZl(cust.offer))
      const meta = $('cust-meta')
      if (meta) {
        meta.textContent = `${cust.qty} szt. • na stanie: ${stock}`
        meta.classList.toggle('missing', missing)
      }
      const warn = $('cust-warning')
      if (warn) {
        warn.classList.toggle('hidden', !missing)
        warn.textContent = `Brak towaru: potrzebujesz ${cust.qty} szt. „${item.name}”. Przeproś klienta lub zamów dostawę w komputerze.`
      }
      const btnSell = $('btn-sell')
      if (btnSell) {
        btnSell.disabled = missing || locked
        btnSell.innerHTML = `Sprzedaj <b>${formatZl(cust.offer * cust.qty)}</b>`
      }
      const btnHaggle = $('btn-haggle')
      if (btnHaggle) {
        btnHaggle.disabled = missing || locked
        const chance = Math.round(g.haggleChance(cust) * 100)
        btnHaggle.innerHTML = `Targuj się <small>${chance}%</small>`
      }
      const btnRefuse = $('btn-refuse')
      if (btnRefuse) btnRefuse.disabled = locked
      this._patienceLevel = ''
      this._syncCardHeight()
      }
    }

    const frac = clamp(cust.patience / cust.patienceMax, 0, 1)
    setWidth('cust-patience', frac * 100)
    const level = frac > 0.55 ? 'high' : frac > 0.25 ? 'mid' : 'low'
    if (level !== this._patienceLevel) {
      this._patienceLevel = level
      const bar = $('cust-patience')
      if (bar) bar.dataset.level = level
    }
  }

  // ── Dymki nad postaciami ────────────────────────────────────
  _placeBubble(el, x, y, z, show) {
    if (!el) return
    if (!show) {
      if (!el.classList.contains('hidden')) el.classList.add('hidden')
      return
    }
    const p = this.world.project(x, y, z, this._proj)
    if (!p.visible) {
      if (!el.classList.contains('hidden')) el.classList.add('hidden')
      return
    }
    el.classList.remove('hidden')
    el.style.transform = `translate(${Math.round(p.x)}px, ${Math.round(p.y)}px) translate(-50%, -100%)`
  }

  updateBubbles() {
    const g = this.game
    const bubble = $('customer-bubble')
    const officerBubble = $('officer-bubble')
    if (this.overlay || g.phase !== 'play') {
      this._placeBubble(bubble, 0, 0, 0, false)
      this._placeBubble(officerBubble, 0, 0, 0, false)
      return
    }
    const cust = g.activeCustomer
    if (cust && cust.mesh) {
      if (this._bubbleCustId !== cust.id) {
        this._bubbleCustId = cust.id
        if (bubble) bubble.textContent = cust.quote
      }
      this._placeBubble(bubble, cust.mesh.position.x, 2.12, cust.mesh.position.z, true)
    } else {
      this._placeBubble(bubble, 0, 0, 0, false)
    }
    const o = this.world.officerState
    const showOfficer = o.mode === 'approach' || o.mode === 'wait'
    this._placeBubble(officerBubble, o.x, 2.25, o.z, showOfficer)
  }

  updatePrompt() {
    const g = this.game
    const el = $('hud-prompt')
    if (!el) return
    let text = ''
    if (!this.overlay && g.phase === 'play' && !g.pendingInspection && !g.inspection) {
      if (this.nearComputer()) text = 'Otwórz Unitrę Merkury 80'
      else {
        const cust = g.activeCustomer
        if (cust) {
          const item = ITEM_BY_ID[cust.itemId]
          const stock = g.inventory[cust.itemId] || 0
          if (item && stock >= cust.qty) text = `Sprzedaj: ${item.name} ×${cust.qty} za ${formatZl(cust.offer * cust.qty)}`
          else if (item) text = `Brak towaru: ${item.name} — otwórz komputer (K)`
        }
      }
    }
    if (text !== this._promptSig) {
      this._promptSig = text
      const txt = $('hud-prompt-text')
      if (txt) txt.textContent = text
      el.classList.toggle('hidden', !text)
    }
  }
}
