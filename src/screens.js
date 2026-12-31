// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — widoki ekranów (czysty HTML, bez stanu)
// ─────────────────────────────────────────────────────────────

import {
  ITEMS, RANKS, UPGRADES, UPGRADE_BY_ID, GOAL, NARRATION, CLOSE_HOUR, DAY_START, DAY_END,
} from './data.js'
import { itemIcon, upgradeIcon, formatZl, formatNum } from './icons.js'

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

function pendingQty(game, id) {
  return game.pendingOrders.reduce((a, o) => a + (o.itemId === id ? o.qty : 0), 0)
}

function cartTotals(game, cart) {
  let count = 0
  let cost = 0
  for (const it of ITEMS) {
    const q = cart[it.id] || 0
    if (q > 0) { count += q; cost += q * game.itemCost(it) }
  }
  return { count, cost }
}

// ── Komputer Unitra Merkury 80 ──────────────────────────────
export function computerHTML({ game, tab = 'catalog', cart = {}, message = null }) {
  const { count: cartCount, cost: cartCost } = cartTotals(game, cart)
  const used = game.stockTotal + game.pendingTotal
  const capLeft = game.capacity - used - cartCount
  const cashAfter = game.cash - cartCost
  const cartBlocked = cartCount > 0 && (cashAfter < 0 || capLeft < 0)

  const status = `
    <div class="crt-status">
      <span>KASA: <b>${formatZl(game.cash)}</b></span>
      <span>ZAPAS: <b>${game.stockTotal} / ${game.capacity}</b></span>
      <span>W DRODZE: <b>${game.pendingTotal} szt.</b></span>
      <span>RANGA: <b>${esc(game.rank.name)}</b></span>
      <span>REP: <b>${game.rep} pkt</b></span>
      <span>DZIEŃ: <b>${game.day} / ${game.seasonDays}</b></span>
    </div>`

  let body = ''
  if (tab === 'missions') {
    const cards = game.missions.map(mission => {
      const progress = Math.min(mission.progress ?? 0, mission.target)
      const pct = mission.target > 0 ? (progress / mission.target) * 100 : 100
      const state = mission.claimed ? 'ODEBRANO' : mission.completed ? 'GOTOWA' : 'W TRAKCIE'
      const reward = []
      if (mission.reward?.cash) reward.push(`${formatZl(mission.reward.cash)} gotówki`)
      if (mission.reward?.rep) reward.push(`+${mission.reward.rep} rep.`)
      return `
        <div class="crt-mission ${mission.completed ? 'completed' : ''} ${mission.claimed ? 'claimed' : ''}">
          <div class="crt-mission-head">
            <div>
              <b>${esc(mission.title)}</b>
              <small>${esc(mission.text)}</small>
            </div>
            <span class="crt-mission-state">${state}</span>
          </div>
          <div class="crt-progress" role="progressbar" aria-label="${esc(mission.title)}" aria-valuemin="0" aria-valuemax="${mission.target}" aria-valuenow="${progress}">
            <i style="width:${clamp(pct, 0, 100).toFixed(1)}%"></i>
          </div>
          <div class="crt-mission-meta">
            <span>POSTĘP: <b>${progress} / ${mission.target}</b></span>
            <span>NAGRODA: <b>${esc(reward.join(' • ') || '—')}</b></span>
          </div>
          <button type="button" class="crt-btn ${mission.completed && !mission.claimed ? 'primary' : 'ghost'}" data-act="mission-claim" data-id="${mission.id}" ${mission.completed && !mission.claimed ? '' : 'disabled'}>
            ${mission.claimed ? 'ODEBRANO' : mission.completed ? 'ODBierz NAGRODĘ' : 'WYMAGA UKOŃCZENIA'}
          </button>
        </div>`
    }).join('')
    body = `<div class="crt-section-note">MISJE WYMAGAJĄ RĘCZNEGO ODBIORU NAGRODY.</div>${cards}`
  } else if (tab === 'achievements') {
    const cards = game.achievements.map(achievement => {
      const progress = Math.min(achievement.progress ?? 0, achievement.target)
      const pct = achievement.target > 0 ? (progress / achievement.target) * 100 : 100
      return `
        <div class="crt-achievement ${achievement.unlocked ? 'unlocked' : 'locked'}">
          <div class="crt-ach-icon" aria-hidden="true">${esc(achievement.icon || '🏆')}</div>
          <div class="crt-ach-main">
            <div class="crt-ach-head">
              <div>
                <b>${esc(achievement.title)}</b>
                <small>${esc(achievement.text)}</small>
              </div>
              <span class="crt-ach-state">${achievement.unlocked ? 'ODBLOCKOWANE' : 'ZABLOKOWANE'}</span>
            </div>
            <div class="crt-progress" role="progressbar" aria-label="${esc(achievement.title)}" aria-valuemin="0" aria-valuemax="${achievement.target}" aria-valuenow="${progress}">
              <i style="width:${clamp(pct, 0, 100).toFixed(1)}%"></i>
            </div>
            <div class="crt-ach-meta">POSTĘP: <b>${progress} / ${achievement.target}</b></div>
          </div>
        </div>`
    }).join('')
    body = `<div class="crt-section-note">OSIĄGNIĘCIA OD BLOKUJĄ SIĘ AUTOMATYCZNIE PO SPEŁNIENIU CELU.</div>${cards}`
  } else if (tab === 'catalog') {
    const cards = ITEMS.map(item => {
      const unlocked = game.isUnlocked(item)
      const reqRank = item.req?.rank
      const qty = cart[item.id] || 0
      const stock = game.inventory[item.id] || 0
      const pending = pendingQty(game, item.id)
      const limit = game.orderLimit(item)
      const unit = game.itemCost(item)
      const market = game.itemMarketPrice(item)
      const margin = game.itemMargin(item)
      const canPlus = unlocked && qty < limit && used + cartCount + 1 <= game.capacity && cartCost + unit <= game.cash
      const reqName = reqRank != null ? RANKS[reqRank]?.name : null
      const missingRep = reqRank != null ? Math.max(0, (RANKS[reqRank]?.min || 0) - game.rep) : 0
      return `
        <div class="crt-item ${unlocked ? '' : 'locked'}">
          <div class="crt-item-top">
            <span class="crt-item-icon">${itemIcon(item)}</span>
            <div class="crt-item-name">
              <b>${esc(item.name)}</b>
              <small>${esc(item.desc)}</small>
            </div>
            <span class="crt-badge ${item.tier === 'west' ? 'west' : 'pl'}">${item.tier === 'west' ? 'ZACHÓD' : 'KRAJ'}</span>
          </div>
          <div class="crt-item-stats">
            <span>Zakup: <b>${formatNum(unit)} zł</b></span>
            <span>Cena rynkowa: <b>${formatNum(market)} zł</b></span>
            <span>Marża: <b>+${formatNum(margin)} zł</b></span>
            <span>Reputacja: <b>+${item.rep}/szt.</b></span>
            <span>Ryzyko: <b>${item.risk > 0 ? `+${item.risk}` : '0'}</b></span>
          </div>
          <div class="crt-item-meta">
            <span class="${stock > 0 ? 'stock-ok' : 'stock-none'}">Na stanie: ${stock} szt.</span>
            <span>W drodze: ${pending} szt.</span>
            <span>Limit zamówienia: ${limit} szt.</span>
          </div>
          ${unlocked ? `
          <div class="crt-item-buy">
            <div class="crt-qty">
              <button type="button" data-act="comp-qty" data-id="${item.id}" data-delta="-1" ${qty <= 0 ? 'disabled' : ''} aria-label="Zmniejsz ilość: ${esc(item.name)}">−</button>
              <span aria-label="Ilość w koszyku">${qty}</span>
              <button type="button" data-act="comp-qty" data-id="${item.id}" data-delta="1" ${canPlus ? '' : 'disabled'} aria-label="Zwiększ ilość: ${esc(item.name)}">+</button>
              <span class="crt-qty-label">w koszyku</span>
            </div>
            <span class="crt-line-total">${qty > 0 ? formatZl(unit * qty) : '—'}</span>
          </div>` : `
          <div class="crt-locked">🔒 ZABLOKOWANE — wymaga rangi „${esc(reqName || 'wyższa ranga')}”${missingRep > 0 ? ` (brakuje ${missingRep} pkt reputacji)` : ''}.</div>`}
        </div>`
    }).join('')
    body = `${cards}
      <div class="crt-catalog-note">
        ZAMÓWIENIA REALIZOWANE SĄ NASTĘPNEGO DNIA O 7:00. Płatność pobierana od razu z kasy.
        ${game.pendingTotal > 0 ? ` Na jutro zamówiono już ${game.pendingTotal} szt.` : ''}
      </div>`
  } else {
    const cards = UPGRADES.map(u => {
      const lvl = game.upgrades[u.id] || 0
      const cost = game.upgradeCost(u.id)
      const maxed = cost == null
      const canBuy = !maxed && game.cash >= cost
      const pips = Array.from({ length: u.max }, (_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('')
      const label = maxed ? 'MAKS. POZIOM' : canBuy ? `KUP ▸ ${formatZl(cost)}` : `BRAKUJE ${formatZl(cost - game.cash)}`
      return `
        <div class="crt-upgrade">
          <div class="crt-up-top">
            <span class="up-icon">${upgradeIcon(u)}</span>
            <div>
              <b>${esc(u.name)}</b>
              <small>${esc(u.desc)}</small>
            </div>
          </div>
          <div class="crt-up-meta">
            <span class="up-pips" aria-label="Poziom ${lvl} z ${u.max}">${pips}</span>
            <span>POZIOM: <b>${lvl} / ${u.max}</b></span>
            <span class="crt-up-effect">DZIAŁA: <b>${esc(u.effect(lvl))}</b>${!maxed ? ` → <b>${esc(u.effect(lvl + 1))}</b>` : ''}</span>
          </div>
          <div class="crt-up-buy">
            <button type="button" class="crt-btn ${canBuy ? 'primary' : ''}" data-act="comp-upgrade" data-id="${u.id}" ${canBuy ? '' : 'disabled'}>${label}</button>
          </div>
        </div>`
    }).join('')
    body = `<div class="crt-catalog-note">INWESTYCJE DZIAŁAJĄ OD ZARAZ I NIE ZAJMUJĄ MIEJSCA W MAGAZYKU. Zakupy robisz raz — zostają do końca sezonu.</div>${cards}`
  }

  const pendingList = game.pendingOrders.length
    ? game.pendingOrders.map(o => `${ITEMS.find(i => i.id === o.itemId)?.name || o.itemId} ×${o.qty}`).join(' • ')
    : ''

  return `
  <div class="computer-shell">
    <div class="crt-frame">
      <div class="crt-bezel-top">
        <span class="crt-brand">UNITRA</span>
        <span class="crt-model">MERKURY 80 • SYSTEM HANDLOWY „TARG” 1.0</span>
        <span class="crt-led" aria-hidden="true"></span>
      </div>
      <div class="crt-screen">
        <div class="crt-inner">
          <div class="crt-head">
            <div>
              <div class="crt-title">UNITRA <span>MERKURY 80</span></div>
              <div class="crt-sub">ZIELONY RYNEK • ${esc(game.dateLabel())} • ${esc(game.event.label.toUpperCase())}</div>
            </div>
            <button type="button" class="crt-close" data-act="comp-close">[ESC] WYŁĄCZ</button>
          </div>
          ${status}
          <div class="crt-tabs" role="tablist" aria-label="Program komputerowy">
            <button type="button" class="crt-tab ${tab === 'catalog' ? 'active' : ''}" data-act="comp-tab" data-tab="catalog" role="tab" aria-selected="${tab === 'catalog'}">▣ KATALOG TOWARU</button>
            <button type="button" class="crt-tab ${tab === 'upgrades' ? 'active' : ''}" data-act="comp-tab" data-tab="upgrades" role="tab" aria-selected="${tab === 'upgrades'}">⚙ INWESTYCJE</button>
            <button type="button" class="crt-tab ${tab === 'missions' ? 'active' : ''}" data-act="comp-tab" data-tab="missions" role="tab" aria-selected="${tab === 'missions'}">★ MISJE</button>
            <button type="button" class="crt-tab ${tab === 'achievements' ? 'active' : ''}" data-act="comp-tab" data-tab="achievements" role="tab" aria-selected="${tab === 'achievements'}">🏆 OSIĄGNIĘCIA</button>
          </div>
          ${message ? `<div class="crt-message ${message.tone === 'err' ? 'err' : ''}" role="status">${esc(message.text)}</div>` : ''}
          <div class="crt-body">${body}</div>
          <div class="crt-footer">
            <div class="crt-cart">
              <div class="crt-cart-info">
                <span>KOSZYK: <b>${cartCount} szt.</b></span>
                <span>KOSZT: <b class="${cashAfter < 0 ? 'warn' : ''}">${formatZl(cartCost)}</b></span>
                <span>WOLNE MIEJSCE: <b class="${capLeft < 0 ? 'warn' : ''}">${capLeft}</b></span>
                <span>KASA PO ZAKUPIE: <b class="${cashAfter < 0 ? 'warn' : ''}">${formatZl(cashAfter)}</b></span>
              </div>
              <div class="crt-cart-actions">
                <button type="button" class="crt-btn ghost" data-act="comp-clear" ${cartCount === 0 ? 'disabled' : ''}>WYCZYŚĆ</button>
                <button type="button" class="crt-btn primary" data-act="comp-order" ${cartCount === 0 || cartBlocked ? 'disabled' : ''}>ZAMÓW ▸</button>
              </div>
            </div>
            <div class="crt-pending">${pendingList ? `<b>W DRODZE NA JUTRO:</b> ${esc(pendingList)}` : 'BRAK ZAMÓWIEŃ W DRODZE. Dostawa następnego dnia o 7:00.'}</div>
          </div>
        </div>
        <div class="crt-scanlines" aria-hidden="true"></div>
      </div>
      <div class="crt-bezel-bottom">
        <span>ZAKŁADY TELEWIZYJNE UNITRA • ELWRO 1980</span>
        <span class="crt-vents" aria-hidden="true"></span>
        <span>MODEL 80 • 220V</span>
      </div>
    </div>
  </div>`
}

// ── Kontrola milicji ────────────────────────────────────────
export function inspectionHTML(snap) {
  const raid = snap.reason === 'raid'
  const hasJeans = snap.jeans >= 1
  const clean = snap.westStock === 0
  const reasonText = raid
    ? 'Sektorowy zwiad doniósł, że w tym sektorze kwitnie prywatna inicjatywa. Kapitan Nowak postanowił sprawdzić osobiście — podobno ma dzisiaj dobry humor.'
    : 'Rutynowa kontrola prywatnej inicjatywy. Kapitan Nowak twierdzi, że to czysta formalność. Teczka pod pachą mówi co innego.'
  return `
  <div class="inspection-modal" role="document">
    <div class="insp-stripe" aria-hidden="true"></div>
    <div class="insp-head">
      <div class="insp-badge" aria-hidden="true">👮</div>
      <div>
        <div class="insp-kicker">KONTROLA MILICJI OBYWATELSKIEJ • ${raid ? 'NALOT' : 'PATROL'}</div>
        <h2 class="insp-title">Kontrola!</h2>
        <p class="insp-sub">„Obywatelu, a co to tutaj mamy? Prawdziwe jeansy z USA?”</p>
      </div>
    </div>
    <p class="insp-text">${reasonText}</p>
    <div class="insp-case" aria-label="Stan straganu podczas kontroli">
      <div><span>Jeansy USA</span><b>${snap.jeans} szt.</b></div>
      <div><span>Towar z Zachodu</span><b>${snap.westStock} szt.</b></div>
      <div><span>Dolary w teczce</span><b>${snap.usd || 0} USD</b></div>
      <div><span>Utarg dnia</span><b>${formatZl(snap.utarg)}</b></div>
      <div><span>Kasa</span><b>${formatZl(snap.cash)}</b></div>
    </div>
    <div class="insp-options">
      <button type="button" class="insp-opt ${hasJeans ? 'recommended' : ''}" data-act="insp-choice" data-choice="bribe" ${hasJeans ? '' : 'disabled'}>
        <span class="opt-key">1</span>
        <div>
          <b>Wręcz łapówkę: jeansy USA</b>
          <small>${hasJeans ? 'Kapitan spojrzy w drugą stronę. Podejrzenia spadają do zera, towar zostaje w kieszeni.' : 'Potrzebujesz co najmniej 1 pary jeansów USA, żeby zapłacić capie.'}</small>
        </div>
        <span class="opt-tag">-1 jeans USA</span>
      </button>
      <button type="button" class="insp-opt ${snap.usd >= 5 ? '' : ''}" data-act="insp-choice" data-choice="usdBribe" ${snap.usd >= 5 ? '' : 'disabled'}>
        <span class="opt-key">4</span>
        <div><b>„Pamiątka z wczasów”: oddaj 5 USD</b><small>${snap.usd >= 5 ? 'Dolarami można kupić ciszę, ale każdy banknot może wrócić w protokole.' : 'Potrzebujesz 5 USD z wymiany u cinkciarza.'}</small></div>
        <span class="opt-tag">−5 USD</span>
      </button>
      <button type="button" class="insp-opt" data-act="insp-choice" data-choice="takings">
        <span class="opt-key">2</span>
        <div>
          <b>Oddaj cały dzisiejszy utarg</b>
          <small>Kapitan weźmie wszystko, co dziś zarobiłeś, i wróci do patrolu. Podejrzenia spadają do zera, towar zostaje.</small>
        </div>
        <span class="opt-tag">-${formatZl(snap.utarg)}</span>
      </button>
      <button type="button" class="insp-opt ${clean ? 'recommended' : 'danger'}" data-act="insp-choice" data-choice="bluff">
        <span class="opt-key">3</span>
        <div>
          <b>${clean ? 'Pokaż puste skrzynki' : 'Nie masz nic do ukrycia'}</b>
          <small>${clean ? 'Na straganie nie ma towaru z Zachodu. Milicjant przeprosi, a ty zyskasz +3 reputacji.' : `Milicjant przeszuka skrzynki. Jeśli znajdzie towar z Zachodu: mandat do 400 zł, konfiskata wszystkich ${snap.westStock} szt. i -8 reputacji.`}</small>
        </div>
        <span class="opt-tag">${clean ? '+3 reputacji' : 'RYZYKO'}</span>
      </button>
    </div>
    <div class="insp-foot">Kontrola wstrzymuje czas. Wybierz świadomie — milicjant nie lubi, gdy każe na siebie czekać.</div>
  </div>`
}

// ── Dziennik fabularny ──────────────────────────────────────
export function storyHTML(chapter, game) {
  const progress = game.storyMetric(chapter.objective.type)
  const done = progress >= chapter.objective.target
  const choice = chapter.choice
  const chosen = game.storyChoices[chapter.id]
  return `
  <div class="story-modal paper" role="document">
    <div class="modal-stripe" aria-hidden="true"></div>
    <div class="story-head">
      <div class="modal-kicker">${esc(chapter.kicker)} • ${esc(game.dateLabel())}</div>
      <h2 class="story-title">${esc(chapter.title)}</h2>
      <p class="story-lead">${esc(chapter.lead)}</p>
    </div>
    <div class="story-body">
      ${chapter.body.map((p, i) => `<p class="story-paragraph ${i === 0 ? 'dropcap' : ''}">${esc(p)}</p>`).join('')}
      ${choice ? `<section class="story-choice"><h3>${esc(choice.prompt)}</h3>${choice.options.map(opt => `
        <button class="story-option ${chosen === opt.id ? 'selected' : ''}" type="button" data-act="story-choice" data-id="${esc(opt.id)}" ${chosen ? 'disabled' : ''}>
          <b>${esc(opt.label)}</b><small>${esc(chosen === opt.id ? opt.result : opt.bonus?.rep ? `Nagroda: +${opt.bonus.rep} reputacji` : opt.bonus?.suspicion ? 'Mniejsza uwaga milicji' : 'Zobacz, dokąd zaprowadzi ta decyzja')}</small>
        </button>`).join('')}
        ${chosen ? `<p class="story-result">${esc(choice.options.find(o => o.id === chosen)?.result || '')}</p>` : ''}
      </section>` : ''}
      <div class="story-objective ${done ? 'complete' : ''}">
        <span>${done ? '✓ CEL WYKONANY' : 'ZADANIE FABULARNE'}</span>
        <b>${esc(chapter.objective.label)}</b>
        <div class="meter"><div class="meter-fill ${done ? 'rank' : 'gold'}" style="width:${clamp(progress / chapter.objective.target * 100, 0, 100)}%"></div></div>
        <small>${done ? 'Rozdział zostanie zamknięty po wznowieniu dnia.' : `${Math.min(progress, chapter.objective.target)} / ${chapter.objective.target}`}</small>
      </div>
    </div>
    <div class="story-actions"><button type="button" class="btn btn-primary btn-lg" data-act="story-close">${choice && !chosen ? 'Zdecyduj później' : 'Wróć do targu →'}</button></div>
  </div>`
}

export function inspectionResultHTML(res, game) {
  const ok = res.ok !== false
  const icon = res.choice === 'bribe' ? '🤝' : res.choice === 'takings' ? '💸' : ok ? '✅' : '🚨'
  const chips = []
  if (res.choice === 'bribe') chips.push('−1 jeans USA', 'podejrzenia: 0')
  if (res.choice === 'takings') chips.push(`−${formatZl(res.amount || 0)} utargu`, 'podejrzenia: 0')
  if (res.choice === 'bluff' && cleanBluff(res)) chips.push('+3 reputacji', 'czysta kontrola')
  if (res.choice === 'bluff' && !ok) chips.push(`mandat ${formatZl(res.fine || 0)}`, `konfiskata ${res.confiscated || 0} szt.`, '−8 reputacji')
  chips.push(`kasa: ${formatZl(game.cash)}`, `reputacja: ${game.rep}`)
  return `
  <div class="inspection-modal result" role="document">
    <div class="insp-stripe" aria-hidden="true"></div>
    <div class="insp-result-icon" aria-hidden="true">${icon}</div>
    <div class="insp-kicker">KONTROLA ZAKOŃCZONA</div>
    <h2 class="insp-title">${esc(res.title)}</h2>
    <p class="insp-text">${esc(res.text)}</p>
    ${res.detail ? `<div class="insp-quote">${esc(res.detail)}</div>` : ''}
    <div class="insp-result-stats">${chips.map(c => `<span>${esc(c)}</span>`).join('')}</div>
    <button type="button" class="btn btn-primary btn-lg" data-act="insp-continue">Wracam do handlu</button>
  </div>`
}

function cleanBluff(res) {
  return res.choice === 'bluff' && res.ok !== false && !res.fine && !res.confiscated
}

// ── Podsumowanie dnia / zwycięstwo / koniec sezonu ──────────
export function summaryHTML(payload) {
  const s = payload.summary
  const outcome = payload.outcome
  const pct = clamp((s.cash / s.goal) * 100, 0, 100)
  const deltaSign = s.delta >= 0 ? '+' : '−'
  const deltaAbs = formatZl(Math.abs(s.delta))

  const title = outcome === 'victory' ? 'Własny sklep!' : outcome === 'seasonEnd' ? 'Sezon minął…' : `Dzień ${s.day} za nami`
  const kicker = outcome === 'victory' ? 'CEL OSIĄGNIĘTY • GRATULACJE' : outcome === 'seasonEnd' ? 'KONIEC SEZONU' : 'PODSUMOWANIE DNIA'
  const story = outcome === 'victory'
    ? NARRATION.victory
    : outcome === 'seasonEnd'
      ? `Do własnego sklepu zabrakło ${formatZl(Math.max(0, s.goal - s.cash))}. Sezon się skończył, ale partia w ciebie wierzy — możesz dograć jeszcze pięć dni.`
      : `Zamknięte, policzone, zapisane w zeszycie. Jutro znowu otwieramy o 8:00.`

  const best = s.bestSale
    ? `${esc(s.bestSale.name)} ×${s.bestSale.qty} — ${formatZl(s.bestSale.total)}`
    : 'Brak transakcji'

  const milicjaBits = []
  if (s.bribes) milicjaBits.push(`${s.bribes}× łapówka jeansami`)
  if (s.takingsGiven) milicjaBits.push(`oddany utarg ${formatZl(s.takingsGiven)}`)
  if (s.fines) milicjaBits.push(`mandat ${formatZl(s.fines)}`)
  if (s.confiscated) milicjaBits.push(`konfiskata ${s.confiscated} szt.`)
  if (s.cleanChecks) milicjaBits.push(`${s.cleanChecks}× czysta kontrola`)
  const milicjaValue = milicjaBits.length ? (s.fines || s.confiscated ? 'Wpadka' : 'Jakoś poszło') : 'Spokój'
  const milicjaSub = milicjaBits.length ? milicjaBits.join(' • ') : 'Nikt nie zaglądał do skrzynek.'

  const delivered = s.delivered.length
    ? s.delivered.map(d => `${esc(d.item.name)} ×${d.qty}`).join(' • ')
    : null
  const pending = s.pendingOrders.length
    ? s.pendingOrders.map(d => `${esc(d.item.name)} ×${d.qty}`).join(' • ')
    : null

  const card = (label, value, sub, tone = '') => `
    <div class="sum-stat ${tone}">
      <span>${esc(label)}</span>
      <b>${value}</b>
      <small>${sub}</small>
    </div>`

  let actions = ''
  if (outcome === 'victory') {
    actions = `
      <button type="button" class="btn btn-primary btn-lg" data-act="summary-next">Graj dalej →</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="summary-new">Nowa gra</button>`
  } else if (outcome === 'seasonEnd') {
    actions = `
      <button type="button" class="btn btn-primary btn-lg" data-act="summary-extend">Dograj 5 dni →</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="summary-new">Nowa gra</button>`
  } else {
    actions = `<button type="button" class="btn btn-primary btn-lg" data-act="summary-next">Następny dzień →</button>`
  }

  return `
  <div class="summary-modal paper ${outcome}" role="document">
    <div class="sum-top ${outcome}">
      <div class="sum-kicker">${kicker}</div>
      <h2 class="sum-title">${esc(title)}</h2>
      <p class="sum-sub">${esc(s.date)} • ${esc(s.event.label)} • ranga: ${esc(s.rank.name)}</p>
    </div>
    <div class="sum-body">
      <p class="sum-story ${outcome}">${esc(story)}</p>
      <div class="sum-hero">
        <div class="sum-cash">
          <span>KASA</span>
          <b>${formatZl(s.cash)}</b>
          <em class="${s.delta >= 0 ? 'up' : 'down'}">${deltaSign}${deltaAbs} względem poranka</em>
        </div>
        <div class="sum-goal">
          <div class="sum-goal-row"><span>Cel: własny sklep</span><b>${formatNum(s.cash)} / ${formatNum(s.goal)} zł</b></div>
          <div class="meter"><div class="meter-fill gold" style="width:${pct}%"></div></div>
          <small>${s.goalReached ? 'Cel osiągnięty! Możesz grać dalej dla rekordu.' : `Brakuje ${formatZl(Math.max(0, s.goal - s.cash))}. Do końca sezonu: ${Math.max(0, s.seasonDays - s.day)} dni.`}</small>
        </div>
      </div>
      <div class="sum-grid">
        ${card('Utarg dnia', formatZl(s.revenue), `${s.served} transakcji • ${s.itemsSold} szt.`)}
        ${card('Klienci', `${s.served} obsłużonych`, `straceni: ${s.lost} • odmowy: ${s.refused}`, s.lost > 0 ? 'warn' : '')}
        ${card('Targowanie', `${s.haggleWins} wygrane`, `${s.haggleFails} przegrane`, s.haggleFails > 0 ? 'warn' : '')}
        ${card('Zakupy i inwestycje', `−${formatZl(s.orderSpend + s.upgradeSpend)}`, `towar: ${formatZl(s.orderSpend)} • inwestycje: ${formatZl(s.upgradeSpend)}`)}
        ${card('Milicja', esc(milicjaValue), esc(milicjaSub), s.fines > 0 || s.confiscated > 0 ? 'bad' : '')}
        ${card('Największa transakcja', best, `${s.cleanChecks} czystych kontroli • ${s.bribes} łapówek`)}
      </div>
      <div class="sum-notes">
        ${delivered ? `<div><b>Dostarczono dziś:</b> ${delivered}</div>` : ''}
        ${pending ? `<div><b>W drodze na jutro:</b> ${pending}</div>` : ''}
        <div><b>Stan interesu:</b> reputacja ${s.rep} pkt • ranga „${esc(s.rank.name)}”${s.nextRank ? ` • do rangi „${esc(s.nextRank.name)}”: ${Math.max(0, s.nextRank.min - s.rep)} pkt` : ' • najwyższa ranga'}</div>
        <div><b>Cały sezon:</b> ${s.totals.days} dni • ${formatZl(s.totals.revenue)} przychodu • ${s.totals.customersLost} straconych klientów • ${s.totals.bribes} łapówek • ${s.totals.confiscated} skonfiskowanych szt.</div>
      </div>
    </div>
    <div class="sum-actions">${actions}</div>
  </div>`
}

// ── Pomoc ───────────────────────────────────────────────────
export function helpHTML() {
  return `
  <div class="info-modal paper" role="document">
    <div class="modal-stripe" aria-hidden="true"></div>
    <div class="info-head">
      <div>
        <div class="modal-kicker">INSTRUKCJA OBOWIĄZKOWA • DO ZAPOZNANIA SIĘ</div>
        <h2 class="info-title">Jak handlować w 1980 roku?</h2>
      </div>
      <button type="button" class="btn btn-ghost" data-act="help-close">Zamknij [Esc]</button>
    </div>
    <div class="info-body">
      <div class="help-grid">
        <section class="help-card">
          <h3>🎯 Cel</h3>
          <p>Uzbieraj <b>${formatNum(GOAL)} zł</b> w kasie i kup własny sklep. Sezon ma <b>18 dni</b>. Kasa to jednocześnie Twój cel i portfel — zamówienia oraz inwestycje płacisz od razu.</p>
        </section>
        <section class="help-card">
          <h3>🕗 Rytm dnia</h3>
          <p>Stragan otwarty jest od <b>8:00</b>. Klienci podchodzą do lady, mają ograniczoną cierpliwość i ustawiają się w kolejce. Po <b>18:00</b> możesz użyć przycisku <b>„Zamknij dzień”</b>; jeśli kolejka jest pusta, dzień zamknie się sam.</p>
        </section>
        <section class="help-card">
          <h3>👕 Sprzedaż</h3>
          <p>Karta klienta pokazuje, czego chce i ile oferuje. <b>Sprzedaj</b> — bierzesz ofertę. <b>Targuj się</b> — masz szansę na wyższą cenę, ale nieudane targowanie obraża klienta (−2 reputacji). <b>Odmów</b> — klient odchodzi (−1 reputacji, jeśli miałeś towar).</p>
        </section>
        <section class="help-card">
          <h3>💻 Unitra Merkury 80</h3>
          <p>Otwórz komputer klawiszem <kbd>K</kbd>, przyciskiem w HUD lub podejdź do biurka i naciśnij <kbd>E</kbd>. Towar krajowy jest tani; import z Zachodu drogi, ale daje większą marżę i reputację. Dostawa przychodzi <b>następnego dnia o 7:00</b>. Uważaj na limit miejsca w magazynku.</p>
        </section>
        <section class="help-card">
          <h3>🚔 Milicja</h3>
          <p>Sprzedaż towaru z Zachodu podnosi <b>podejrzenie</b>. Kontrole wypadają około <b>12:40</b> i <b>16:35</b>, a w dni „Wzmocnionych patroli” częściej. Gdy milicja Cię złapie, masz trzy wyjścia: dać <b>1 parę jeansów USA</b> w łapówce, oddać <b>cały dzisiejszy utarg</b> albo ryzykować przeszukanie (czysty stragan = +3 reputacji; towar z Zachodu = mandat do 400 zł, konfiskata i −8 reputacji).</p>
        </section>
        <section class="help-card">
          <h3>📈 Rozwój</h3>
          <p>Reputacja zdobywana sprzedażą podnosi rangę. Wyższe rangi dają lepsze ceny, więcej klientów i odblokowują droższe towary. W zakładce <b>Inwestycje</b> kupisz szyld, gablotę, magazynek, kalkulator, parawan i kontakty w Pewexie.</p>
        </section>
      </div>
      <div class="help-controls">
        <div><b>Klawiatura:</b> <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / strzałki — ruch • <kbd>Shift</kbd> — bieg • <kbd>E</kbd> — interakcja / sprzedaż • <kbd>K</kbd> — komputer • <kbd>P</kbd> — pauza • <kbd>Esc</kbd> — zamknij okno</div>
        <div><b>Dotyk:</b> lewy drążek — ruch • przycisk 💻 — komputer • przycisk ✋ — obsłuż klienta lub podejdź do komputera • wszystkie akcje klienta są na karcie na dole ekranu.</div>
        <div><b>Kontrola milicji:</b> klawisze <kbd>1</kbd>, <kbd>2</kbd>, <kbd>3</kbd> wybierają opcję, <kbd>Enter</kbd> zamyka wynik.</div>
      </div>
    </div>
  </div>`
}

// ── Pauza ───────────────────────────────────────────────────
export function pauseHTML(game) {
  return `
  <div class="pause-modal paper" role="document">
    <div class="modal-stripe" aria-hidden="true"></div>
    <div class="pause-head">
      <div class="modal-kicker">TARGOWISKO '80 • ${esc(game.dateLabel())}</div>
      <h2 class="pause-title">Pauza</h2>
      <p class="pause-sub">Handel poczeka. Milicja też. Podobno.</p>
    </div>
    <div class="pause-body">
      <div class="pause-facts">
        <div><span>Kasa</span><b>${formatZl(game.cash)}</b></div>
        <div><span>Cel</span><b>${formatNum(GOAL)} zł</b></div>
        <div><span>Ranga</span><b>${esc(game.rank.name)}</b></div>
        <div><span>Dzień</span><b>${game.day} / ${game.seasonDays}</b></div>
      </div>
      <p class="pause-tip">Postęp zapisuje się tylko w tej karcie przeglądarki. Nowa gra wyczyści kasę, magazynek, inwestycje i rangę.</p>
    </div>
    <div class="pause-actions">
      <button type="button" class="btn btn-primary btn-lg" data-act="pause-resume">Wznów grę [P]</button>
      <button type="button" class="btn btn-ghost btn-lg" data-act="pause-new">Nowa gra</button>
    </div>
  </div>`
}

// Eksport pomocniczy dla HUD (np. etykiety godzin)
export function clockLabel(minutes) {
  const m = Math.max(DAY_START, Math.min(DAY_END, Math.floor(minutes)))
  const h = Math.floor(m / 60) % 24
  const mm = m % 60
  return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
}

export { CLOSE_HOUR, DAY_START, DAY_END, UPGRADE_BY_ID }
