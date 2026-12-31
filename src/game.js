// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — logika gry (ekonomia, klienci, milicja, dzień)
// ─────────────────────────────────────────────────────────────

import {
  SEASON_DAYS, GOAL, START_CASH, BASE_CAPACITY, DAY_START, DAY_END, MINUTES_PER_SECOND,
  CLOSE_HOUR, QUEUE_MAX, START_INVENTORY, ITEMS, ITEM_BY_ID, UPGRADES, UPGRADE_BY_ID,
  RANKS, eventForDay, dateLabelForDay, CUSTOMERS, NARRATION, NARRATION_EXTRA,
  sayForRankUp, sayForDayEnd,
} from './data.js'
import { QUEUE_SLOTS, EXIT_POINTS } from './layout.js'
import { makeCustomerLook } from './people.js'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

const emptyInventory = () => Object.fromEntries(ITEMS.map(i => [i.id, 0]))

const emptyToday = () => ({
  cashStart: 0, revenue: 0, utarg: 0, itemsSold: 0, served: 0, lost: 0, refused: 0,
  haggleWins: 0, haggleFails: 0, orderSpend: 0, upgradeSpend: 0, takingsGiven: 0, fines: 0,
  bribes: 0, confiscated: 0, cleanChecks: 0, warnedHigh: false, milestone1000: false,
  closeNarrated: false, firstCustomerLine: false, delivered: [], bestSale: null,
})

const OFFICER_LINES = [
  'Obywatelu, kontrola! Milicja wie wszystko. No, prawie wszystko — bo nie wie, ile masz par jeansów.',
  'Ktoś doniósł, że na Zielonym Rynku można dostać prawdziwe jeansy z USA. Milicja sprawdzi osobiście.',
  'Spokojnie, obywatelu. To tylko rutynowa kontrola prywatnej inicjatywy. Bardzo rutynowa.',
]

export class Game {
  constructor() {
    this.listeners = new Map()
    this.reset()
  }

  // ── Zdarzenia ──────────────────────────────────────────────
  on(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, [])
    this.listeners.get(type).push(fn)
    return () => {
      const arr = this.listeners.get(type)
      const i = arr ? arr.indexOf(fn) : -1
      if (i >= 0) arr.splice(i, 1)
    }
  }

  emit(type, data) {
    const list = this.listeners.get(type)
    if (!list) return
    for (const fn of list.slice()) {
      try { fn(data) } catch (err) { console.error(`[game:${type}]`, err) }
    }
  }

  narrate(text, opts = {}) {
    if (!text) return
    this.emit('narrate', { text, ...opts })
  }

  // ── Stan początkowy ────────────────────────────────────────
  reset() {
    this.phase = 'title'
    this.paused = false
    this.day = 1
    this.seasonDays = SEASON_DAYS
    this.time = DAY_START
    this.cash = START_CASH
    this.rep = 0
    this.rankIndex = 0
    this.inventory = emptyInventory()
    for (const [k, v] of Object.entries(START_INVENTORY)) this.inventory[k] = v
    this.upgrades = Object.fromEntries(UPGRADES.map(u => [u.id, 0]))
    this.today = emptyToday()
    this.event = eventForDay(1)
    this.eventKey = this.event.key
    this.queue = []
    this.pendingOrders = []
    this.checks = []
    this.nextCustomerAt = DAY_START + 8
    this.suspicion = 0
    this.pendingInspection = null
    this.inspection = null
    this.inspectionCooldownUntil = 0
    this.nextId = 1
    this.flags = { firstComputer: false }
    this.totals = {
      itemsSold: 0, revenue: 0, bribes: 0, takingsLost: 0, fines: 0, upgrades: 0,
      days: 0, haggleWins: 0, haggleFails: 0, customersLost: 0, bestDay: 0, confiscated: 0,
    }
    this.victoryShown = false
    this.extensions = 0
  }

  // ── Właściwości pochodne ───────────────────────────────────
  get rank() { return RANKS[this.rankIndex] }
  get nextRank() { return RANKS[this.rankIndex + 1] || null }
  get priceMult() {
    return (1 + this.rank.priceBonus) * (1 + 0.06 * this.upgrades.stand + 0.03 * this.upgrades.calc)
  }
  get capacity() { return BASE_CAPACITY + 8 * this.upgrades.storage }
  get stockTotal() { return Object.values(this.inventory).reduce((a, b) => a + b, 0) }
  get pendingTotal() { return this.pendingOrders.reduce((a, l) => a + l.qty, 0) }
  get westStockUnits() {
    return ITEMS.reduce((a, it) => a + (it.tier === 'west' ? (this.inventory[it.id] || 0) : 0), 0)
  }
  get trafficMult() {
    return this.event.traffic
      * (1 + this.rank.trafficBonus)
      * (1 + 0.14 * this.upgrades.sign)
      * (1 + Math.min(0.24, (this.day - 1) * 0.012))
  }
  get importCostMult() {
    return (1 - 0.12 * this.upgrades.pewex) * (this.rankIndex >= 3 ? 0.92 : 1)
  }
  get activeCustomer() {
    const c = this.queue[0]
    return c && c.arrived && !c.leaving ? c : null
  }

  dateLabel() { return dateLabelForDay(this.day) }
  isUnlocked(item) { return (item.req?.rank || 0) <= this.rankIndex }
  itemCost(item) { return item.tier === 'west' ? Math.round(item.cost * this.importCostMult) : item.cost }
  itemMarketPrice(item) { return Math.round(item.price * this.priceMult) }
  itemMargin(item) { return this.itemMarketPrice(item) - this.itemCost(item) }
  orderLimit(item) {
    return item.tier === 'west'
      ? 2 + Math.floor(this.rankIndex / 2) + this.upgrades.pewex
      : 4 + this.rankIndex * 2
  }
  haggleChance(cust) {
    return clamp(
      0.42 + 0.05 * this.rankIndex + 0.10 * this.upgrades.calc + 0.12 * (cust.patience / cust.patienceMax),
      0.1, 0.93,
    )
  }
  upgradeCost(id) {
    const u = UPGRADE_BY_ID[id]
    if (!u) return null
    const lvl = this.upgrades[id] || 0
    return lvl < u.max ? u.costs[lvl] : null
  }

  // ── Start gry i dni ────────────────────────────────────────
  startGame() {
    this.reset()
    this.phase = 'play'
    this.emit('game:start')
    this._beginDay(true)
    this.narrate(NARRATION.intro, { force: true })
  }

  _beginDay(first = false) {
    this.time = DAY_START
    this.event = eventForDay(this.day)
    this.eventKey = this.event.key
    const delivered = []
    for (const line of this.pendingOrders) {
      this.inventory[line.itemId] = (this.inventory[line.itemId] || 0) + line.qty
      delivered.push({ ...line, item: ITEM_BY_ID[line.itemId] })
    }
    this.pendingOrders = []
    const cashStart = this.cash
    this.today = emptyToday()
    this.today.cashStart = cashStart
    this.today.delivered = delivered
    this.queue = []
    this.pendingInspection = null
    this.inspection = null
    this.inspectionCooldownUntil = 0
    this.nextCustomerAt = DAY_START + 6 + Math.random() * 5
    const base = 5 + this.westStockUnits * 4 + (this.day >= 4 ? 4 : 0) + (this.rankIndex >= 3 ? 4 : 0)
    this.suspicion = clamp(Math.round(base * this.event.risk * (1 - 0.2 * this.upgrades.screen)), 0, 100)
    this.checks = [
      { at: 12 * 60 + 40, kind: 'routine', done: false },
      { at: 16 * 60 + 35, kind: 'routine', done: false },
    ]
    if (this.eventKey === 'kontrola') {
      this.checks.push({ at: 10 * 60 + 15, kind: 'raid', done: false })
      this.checks.push({ at: 14 * 60 + 50, kind: 'raid', done: false })
    }
    this.checks.sort((a, b) => a.at - b.at)
    this.emit('day:start', { day: this.day, event: this.event, delivered, first })
    if (this.suspicion >= 70) {
      this.today.warnedHigh = true
      this.emit('toast', { text: 'Milicja już coś podejrzewa — masz dużo towaru z Zachodu.', tone: 'bad' })
    }
  }

  // ── Pętla czasu ────────────────────────────────────────────
  update(dt) {
    if (this.phase !== 'play' || this.paused || this.pendingInspection || this.inspection) return
    const minutes = dt * MINUTES_PER_SECOND
    const prev = this.time
    this.time += minutes

    if (!this.today.closeNarrated && this.time >= CLOSE_HOUR && prev < CLOSE_HOUR) {
      this.today.closeNarrated = true
      this.emit('day:closing')
      this.narrate(NARRATION.closed, { soft: true })
    }

    if (this.time >= this.inspectionCooldownUntil) {
      for (const ch of this.checks) {
        if (!ch.done && this.time >= ch.at) {
          ch.done = true
          this._evaluateCheck(ch)
          if (this.pendingInspection || this.inspection) return
        }
      }
    }

    const front = this.queue[0]
    if (front && front.arrived && !front.leaving) {
      front.patience = Math.max(0, front.patience - minutes)
      if (front.patience <= 0) this._expireActive(front)
    }

    if (this.time < CLOSE_HOUR && this.time >= this.nextCustomerAt) {
      if (this.queue.length < QUEUE_MAX) this._spawnCustomer()
      else this.nextCustomerAt = this.time + 4
    }

    if (this.time >= DAY_END) { this.endDay('auto'); return }
    if (this.time >= CLOSE_HOUR + 25 && this.queue.length === 0) this.endDay('auto')
  }

  // ── Klienci ────────────────────────────────────────────────
  _spawnCustomer() {
    const tpl = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)]
    const unlocked = ITEMS.filter(it => this.isUnlocked(it))
    const inStock = unlocked.filter(it => (this.inventory[it.id] || 0) > 0)
    let item
    if (inStock.length && Math.random() < 0.8) item = inStock[Math.floor(Math.random() * inStock.length)]
    else item = unlocked[Math.floor(Math.random() * unlocked.length)]
    const stock = this.inventory[item.id] || 0
    const qty = stock >= 2 && Math.random() < (item.tier === 'west' ? 0.16 : 0.26) ? 2 : 1
    const base = item.price * this.priceMult
    const roll = item.tier === 'west' ? 0.94 + Math.random() * 0.2 : 0.86 + Math.random() * 0.28
    const offer = Math.max(1, Math.round(base * roll))
    const patienceMax = 88 + Math.random() * 68
    const exit = EXIT_POINTS[Math.floor(Math.random() * EXIT_POINTS.length)]
    const id = this.nextId++
    const cust = {
      id, name: tpl.name, quote: tpl.quote, look: makeCustomerLook(tpl.name, id),
      itemId: item.id, qty, offer, patience: patienceMax, patienceMax,
      arrived: false, leaving: false, state: 'walking',
      spawn: { x: exit.x, z: exit.z }, target: { ...QUEUE_SLOTS[0] }, faceYaw: Math.PI,
    }
    this.queue.push(cust)
    this._syncQueueTargets()
    this.nextCustomerAt = Math.min(CLOSE_HOUR, this.time + (38 + Math.random() * 24) / this.trafficMult)
    this.emit('customer:spawn', cust)
    if (!this.today.firstCustomerLine) {
      this.today.firstCustomerLine = true
      this.emit('first-customer', cust)
    }
    return cust
  }

  _syncQueueTargets() {
    this.queue.forEach((c, i) => {
      if (c.leaving) return
      const slot = QUEUE_SLOTS[Math.min(i, QUEUE_SLOTS.length - 1)]
      c.target = { x: slot.x, z: slot.z }
      c.faceYaw = Math.PI
    })
  }

  _leaveCustomer(cust, reason) {
    const idx = this.queue.indexOf(cust)
    if (idx >= 0) this.queue.splice(idx, 1)
    cust.leaving = true
    cust.arrived = false
    cust.state = 'leaving'
    const exit = EXIT_POINTS[cust.id % EXIT_POINTS.length]
    cust.target = {
      x: exit.x + (((cust.id % 5) - 2) * 0.35),
      z: exit.z + (((cust.id % 3) - 1) * 0.3),
    }
    this._syncQueueTargets()
    this.emit('customer:leave', { cust, reason })
  }

  _expireActive(cust) {
    this.rep = Math.max(0, this.rep - 2)
    this.today.lost += 1
    this.totals.customersLost += 1
    this._leaveCustomer(cust, 'patience')
    this.emit('toast', { text: `${cust.name} nie doczekał się obsługi i odszedł. -2 reputacji.`, tone: 'bad' })
  }

  // ── Sprzedaż ───────────────────────────────────────────────
  acceptSale() {
    if (this.pendingInspection || this.inspection) return { ok: false, error: 'Trwa kontrola milicji.' }
    const cust = this.activeCustomer
    if (!cust) return { ok: false, error: 'Brak klienta przy ladzie.' }
    const item = ITEM_BY_ID[cust.itemId]
    if ((this.inventory[item.id] || 0) < cust.qty) {
      this.emit('error', { text: `Brak na stanie: ${item.name} (${cust.qty} szt.).` })
      return { ok: false, error: 'stock' }
    }
    return this._completeSale(cust, cust.offer, false)
  }

  haggleSale() {
    if (this.pendingInspection || this.inspection) return { ok: false, error: 'Trwa kontrola milicji.' }
    const cust = this.activeCustomer
    if (!cust) return { ok: false, error: 'Brak klienta przy ladzie.' }
    const item = ITEM_BY_ID[cust.itemId]
    if ((this.inventory[item.id] || 0) < cust.qty) {
      this.emit('error', { text: `Brak na stanie: ${item.name} (${cust.qty} szt.).` })
      return { ok: false, error: 'stock' }
    }
    const chance = this.haggleChance(cust)
    if (Math.random() < chance) {
      const unit = Math.max(cust.offer + 2, Math.round(cust.offer * 1.14))
      this.today.haggleWins += 1
      this.totals.haggleWins += 1
      const res = this._completeSale(cust, unit, true)
      if (res.ok) this.narrate(NARRATION.haggle_success, { soft: true })
      return { ...res, haggle: true, success: true }
    }
    this.today.haggleFails += 1
    this.totals.haggleFails += 1
    this.rep = Math.max(0, this.rep - 2)
    this._leaveCustomer(cust, 'haggled')
    this.emit('haggle:fail', { cust })
    this.narrate(NARRATION.haggle_fail, { soft: true })
    return { ok: false, haggle: true, success: false, error: 'haggle' }
  }

  refuseActive() {
    if (this.pendingInspection || this.inspection) return { ok: false, error: 'Trwa kontrola milicji.' }
    const cust = this.activeCustomer
    if (!cust) return { ok: false, error: 'Brak klienta przy ladzie.' }
    const hadStock = (this.inventory[cust.itemId] || 0) >= cust.qty
    if (hadStock) this.rep = Math.max(0, this.rep - 1)
    this.today.refused += 1
    this._leaveCustomer(cust, 'refused')
    this.emit('toast', {
      text: hadStock ? `Odmówiono klientowi (${cust.name}). -1 reputacji.` : `${cust.name} chciał towar, którego nie masz.`,
      tone: hadStock ? 'info' : 'bad',
    })
    if (!hadStock) this.narrate(NARRATION.no_stock, { soft: true })
    return { ok: true, hadStock }
  }

  _completeSale(cust, unitPrice, haggled) {
    const item = ITEM_BY_ID[cust.itemId]
    this.inventory[item.id] -= cust.qty
    const total = unitPrice * cust.qty
    this.cash += total
    this.today.revenue += total
    this.today.utarg += total
    this.today.itemsSold += cust.qty
    this.today.served += 1
    this.rep += item.rep * cust.qty + (haggled ? 1 : 0)
    this.totals.itemsSold += cust.qty
    this.totals.revenue += total
    if (!this.today.bestSale || total > this.today.bestSale.total) {
      this.today.bestSale = { name: item.name, total, qty: cust.qty }
    }
    if (item.tier === 'west') this._addSuspicion(item.risk * cust.qty * 0.55)

    const newRank = this._checkRankUp()
    let speech = null
    let speechForce = false
    if (newRank) {
      speech = sayForRankUp(newRank.name)
      speechForce = true
    } else if (item.tier === 'west' && !this.flags.firstWestSale) {
      this.flags.firstWestSale = true
      speech = NARRATION.first_west_sale
      speechForce = true
    } else if (!this.flags.firstSale) {
      this.flags.firstSale = true
      speech = NARRATION.first_sale
      speechForce = true
    } else if (this.today.revenue >= 1000 && !this.today.milestone1000) {
      this.today.milestone1000 = true
      speech = NARRATION.milestone1000
      speechForce = true
    }

    this._leaveCustomer(cust, 'served')
    const payload = {
      cust, item, qty: cust.qty, unitPrice, total, offer: cust.offer,
      haggled, rankUp: newRank, speech,
    }
    if (newRank) this.emit('rank:up', { rank: newRank, rankIndex: this.rankIndex })
    this.emit('sale', payload)
    if (speech) this.narrate(speech, { force: speechForce })
    return { ok: true, ...payload }
  }

  _checkRankUp() {
    let newRank = null
    while (this.rankIndex < RANKS.length - 1 && this.rep >= RANKS[this.rankIndex + 1].min) {
      this.rankIndex += 1
      newRank = RANKS[this.rankIndex]
    }
    return newRank
  }

  _addSuspicion(raw) {
    if (raw <= 0) return
    const gain = raw * this.event.risk * (1 - 0.2 * this.upgrades.screen)
    this.suspicion = clamp(this.suspicion + gain, 0, 100)
    if (this.suspicion >= 70 && !this.today.warnedHigh) {
      this.today.warnedHigh = true
      this.narrate(NARRATION.high_suspicion, { soft: true })
      this.emit('toast', { text: 'Podejrzenie milicji jest wysokie!', tone: 'bad' })
    }
    this.emit('suspicion', this.suspicion)
  }

  // ── Milicja ────────────────────────────────────────────────
  _evaluateCheck(ch) {
    const chance = clamp((ch.kind === 'raid' ? 0.42 : 0.05) + this.suspicion * this.event.risk * 0.011, 0.03, 0.95)
    if (Math.random() < chance) {
      this.pendingInspection = { reason: ch.kind }
      this.emit('militia:approach', { reason: ch.kind })
    }
  }

  inspectionSnapshot() {
    return {
      westStock: this.westStockUnits,
      jeans: this.inventory.jeansy || 0,
      utarg: this.today.utarg,
      cash: this.cash,
      fine: Math.min(this.cash, 400),
      reason: this.inspection?.reason || 'routine',
    }
  }

  openInspection() {
    if (!this.pendingInspection || this.inspection) return null
    const reason = this.pendingInspection.reason
    this.pendingInspection = null
    this.inspection = { reason }
    const snap = this.inspectionSnapshot()
    this.emit('inspection:open', snap)
    return snap
  }

  resolveInspection(choice) {
    if (!this.inspection) return null
    const snap = this.inspectionSnapshot()
    const res = { choice, ok: true }
    if (choice === 'bribe') {
      if (snap.jeans < 1) return null
      this.inventory.jeansy -= 1
      this.today.bribes += 1
      this.totals.bribes += 1
      this.suspicion = 0
      res.title = 'Umowa stoi'
      res.text = 'Kapitan znika za rogiem, a teczka zrobiła się podejrzanie wypukła.'
      res.detail = '„Nie widziałem niczego, obywatelu. Miłego handlu.”'
      res.speech = this.flags.firstBribe ? NARRATION_EXTRA.bribe_done : NARRATION.first_bribe
      this.flags.firstBribe = true
    } else if (choice === 'takings') {
      const amount = this.today.utarg
      this.cash -= amount
      this.today.utarg = 0
      this.today.takingsGiven += amount
      this.totals.takingsLost += amount
      this.suspicion = 0
      res.amount = amount
      res.title = 'Utarg oddany'
      res.text = amount > 0
        ? `Cały dzisiejszy utarg — ${amount} zł — znika w kieszeni kapitana.`
        : 'Dziś jeszcze nic nie zarobiłeś. Kapitan wzdycha i odchodzi.'
      res.detail = '„Na fundusz remontu komisariatu. Obywatelska postawa.”'
      res.speech = this.flags.firstTakings ? NARRATION_EXTRA.takings_done : NARRATION.first_takings
      this.flags.firstTakings = true
    } else if (choice === 'bluff') {
      if (snap.westStock === 0) {
        this.rep += 3
        this.today.cleanChecks += 1
        this.suspicion = 0
        res.title = 'Czysto!'
        res.text = 'Milicjant przeszukał skrzynki, znalazł dwie skarpetki i gazetę. Przeprosił.'
        res.detail = '„Nie ma towaru z importu. Kolejny fałszywy donos.” (+3 reputacji)'
        res.speech = NARRATION.clean_check
      } else {
        const fine = Math.min(this.cash, 400)
        this.cash -= fine
        let units = 0
        for (const it of ITEMS) {
          if (it.tier !== 'west') continue
          units += this.inventory[it.id] || 0
          this.inventory[it.id] = 0
        }
        this.rep = Math.max(0, this.rep - 8)
        this.today.fines += fine
        this.today.confiscated += units
        this.totals.fines += fine
        this.totals.confiscated += units
        this.suspicion = 0
        res.ok = false
        res.fine = fine
        res.confiscated = units
        res.title = 'Mandat i konfiskata'
        res.text = `W skrzynkach znaleziono ${units} szt. towaru z Zachodu. Mandat: ${fine} zł, towar przepada.`
        res.detail = '„Następnym razem lepiej mieć jeansy na łapówkę.”'
        res.speech = 'No i po interesie. Mandat, konfiskata i wpis do kroniki. Następnym razem miej jeansy na łapówkę.'
      }
    } else {
      return null
    }
    this.today.warnedHigh = false
    this.inspectionCooldownUntil = this.time + 110
    this.inspection = null
    const result = { ...res, snapshot: snap }
    this.emit('inspection:resolved', result)
    return result
  }

  // ── Zamówienia i inwestycje ────────────────────────────────
  order(cart) {
    if (this.phase !== 'play') return { ok: false, error: 'Gra nie jest w toku.' }
    const lines = []
    let total = 0
    let qtySum = 0
    const errors = []
    for (const [itemId, rawQty] of Object.entries(cart || {})) {
      const qty = Math.floor(rawQty || 0)
      if (!qty) continue
      const item = ITEM_BY_ID[itemId]
      if (!item) continue
      if (!this.isUnlocked(item)) { errors.push(`${item.name}: wymaga wyższej rangi.`); continue }
      const limit = this.orderLimit(item)
      if (qty > limit) { errors.push(`${item.name}: limit ${limit} szt.`); continue }
      const unitCost = this.itemCost(item)
      lines.push({ itemId, qty, unitCost, cost: unitCost * qty, item })
      total += unitCost * qty
      qtySum += qty
    }
    if (!lines.length) return { ok: false, error: errors[0] || 'Koszyk jest pusty.' }
    if (errors.length) return { ok: false, error: errors[0] }
    const used = this.stockTotal + this.pendingTotal + qtySum
    if (used > this.capacity) return { ok: false, error: `Brak miejsca w magazynku (${used}/${this.capacity}).` }
    if (total > this.cash) return { ok: false, error: `Brakuje ${total - this.cash} zł w kasie.` }

    this.cash -= total
    this.today.orderSpend += total
    for (const l of lines) {
      const existing = this.pendingOrders.find(o => o.itemId === l.itemId)
      if (existing) existing.qty += l.qty
      else this.pendingOrders.push({ itemId: l.itemId, qty: l.qty })
    }
    const hasWest = lines.some(l => l.item.tier === 'west')
    let speech
    let soft = true
    if (hasWest && !this.flags.orderedWest) {
      speech = NARRATION.first_order_west
      soft = false
      this.flags.orderedWest = true
      this.flags.orderedPl = true
    } else if (!this.flags.orderedPl) {
      speech = NARRATION.first_order_pl
      soft = false
      this.flags.orderedPl = true
    } else {
      speech = NARRATION_EXTRA.order_ok
    }
    this.narrate(speech, { soft })
    const result = {
      ok: true,
      total,
      qtySum,
      hasWest,
      lines: lines.map(({ item, ...rest }) => ({ ...rest, name: item.name })),
    }
    this.emit('order', result)
    return result
  }

  buyUpgrade(id) {
    const u = UPGRADE_BY_ID[id]
    if (!u) return { ok: false, error: 'Nie ma takiej inwestycji.' }
    const lvl = this.upgrades[id] || 0
    if (lvl >= u.max) return { ok: false, error: 'Maksymalny poziom.' }
    const cost = u.costs[lvl]
    if (this.cash < cost) return { ok: false, error: `Brakuje ${cost - this.cash} zł.` }
    this.cash -= cost
    this.upgrades[id] = lvl + 1
    this.today.upgradeSpend += cost
    this.totals.upgrades += 1
    const result = { ok: true, id, lvl: lvl + 1, cost }
    this.emit('upgrade', result)
    return result
  }

  // ── Koniec dnia ────────────────────────────────────────────
  endDay(reason = 'manual') {
    if (this.phase !== 'play') return null
    this.phase = 'summary'
    this.pendingInspection = null
    this.inspection = null
    for (const c of this.queue.slice()) this._leaveCustomer(c, 'closing')
    this.queue = []
    this.today.closeReason = reason
    this.totals.days += 1
    this.totals.bestDay = Math.max(this.totals.bestDay, this.today.revenue)

    let outcome = 'summary'
    if (this.cash >= GOAL && !this.victoryShown) {
      outcome = 'victory'
      this.victoryShown = true
    } else if (this.day >= this.seasonDays) {
      outcome = 'seasonEnd'
    }
    const payload = { outcome, summary: this.buildSummary(), day: this.day }
    this.emit('day:end', payload)
    this.narrate(sayForDayEnd(this.day, this.cash), { soft: true })
    return payload
  }

  buildSummary() {
    const t = this.today
    return {
      day: this.day,
      date: dateLabelForDay(this.day),
      event: this.event,
      cash: this.cash,
      cashStart: t.cashStart,
      delta: this.cash - t.cashStart,
      revenue: t.revenue,
      utarg: t.utarg,
      itemsSold: t.itemsSold,
      served: t.served,
      lost: t.lost,
      refused: t.refused,
      haggleWins: t.haggleWins,
      haggleFails: t.haggleFails,
      orderSpend: t.orderSpend,
      upgradeSpend: t.upgradeSpend,
      takingsGiven: t.takingsGiven,
      fines: t.fines,
      bribes: t.bribes,
      confiscated: t.confiscated,
      cleanChecks: t.cleanChecks,
      delivered: t.delivered,
      pendingOrders: this.pendingOrders.map(l => ({ ...l, item: ITEM_BY_ID[l.itemId] })),
      bestSale: t.bestSale,
      goal: GOAL,
      goalReached: this.cash >= GOAL,
      rep: this.rep,
      rankIndex: this.rankIndex,
      rank: this.rank,
      nextRank: this.nextRank,
      seasonDays: this.seasonDays,
      dayOfSeason: this.day,
      extensions: this.extensions,
      totals: { ...this.totals },
      upgrades: { ...this.upgrades },
    }
  }

  nextDay() {
    this.day += 1
    this.phase = 'play'
    this._beginDay(false)
    this.emit('day:next', { day: this.day })
  }

  extendSeason() {
    this.seasonDays += 5
    this.extensions += 1
    this.nextDay()
    this.narrate(NARRATION.extend, { force: true })
  }
}
