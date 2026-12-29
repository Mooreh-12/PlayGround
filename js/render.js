// ─────────────────────────────────────────────────────────────
//  ŻYCIORYS — widoki (czysty HTML na podstawie stanu gry)
// ─────────────────────────────────────────────────────────────
import {
  ASSETS, ASSET_BY_ID, COURSES, COURSE_BY_ID, JOBS, BUSINESSES, PROPERTIES,
  HOUSINGS, TRANSPORTS, WELLNESS, ACHIEVEMENTS, DEPOSIT_TERMS, MONTH_SECONDS,
  YEAR_SECONDS, START_AGE, RETIREMENT_AGE, WORK_ENERGY_COST, MAX_ENERGY,
  HELP_STEPS, ORIGINS, AVATARS, SAVINGS_APY, LOAN_TERMS, INFLATION_RATE,
} from './data.js';
import * as E from './engine.js';
import { icon } from './icons.js';
import { sparklineSVG, areaChartHTML } from './charts.js';
import * as F from './format.js';

const esc = F.escapeHTML;

export const NAV = [
  { id: 'pulpit', icon: 'grid', label: 'Pulpit', short: 'Pulpit' },
  { id: 'kariera', icon: 'briefcase', label: 'Kariera', short: 'Kariera' },
  { id: 'inwestycje', icon: 'chart', label: 'Inwestycje', short: 'Rynki' },
  { id: 'biznes', icon: 'store', label: 'Biznes', short: 'Biznes' },
  { id: 'styl', icon: 'sprout', label: 'Styl życia', short: 'Życie' },
  { id: 'kronika', icon: 'book', label: 'Kronika', short: 'Kronika' },
];

export const ALLOC_COLORS = {
  cash: '#B7DD5A',
  stocks: '#4F7BFF',
  crypto: '#F59E0B',
  properties: '#8B5CF6',
  business: '#0E9F6E',
  savings: '#22B8CF',
};

export function allocationParts(s, d) {
  const raw = [
    { key: 'cash', label: 'Gotówka', color: ALLOC_COLORS.cash, value: s.cash },
    { key: 'stocks', label: 'Akcje', color: ALLOC_COLORS.stocks, value: d.stocksValue },
    { key: 'crypto', label: 'Krypto', color: ALLOC_COLORS.crypto, value: d.cryptoValue },
    { key: 'properties', label: 'Nieruchomości', color: ALLOC_COLORS.properties, value: d.propertyValue },
    { key: 'business', label: 'Biznesy', color: ALLOC_COLORS.business, value: d.businessValue },
    { key: 'savings', label: 'Oszczędności', color: ALLOC_COLORS.savings, value: d.savingsValue + d.depositsValue },
  ];
  const total = Math.max(1, raw.reduce((sum, p) => sum + p.value, 0));
  return raw.map((p) => ({ ...p, pct: total > 0 ? (p.value / total) * 100 : 0 }));
}

export function donutGradient(s, d) {
  const parts = allocationParts(s, d);
  let acc = 0;
  const segs = [];
  for (const p of parts) {
    if (p.pct <= 0.0001) continue;
    const from = acc;
    acc += p.pct;
    segs.push(`${p.color} ${from.toFixed(2)}% ${acc.toFixed(2)}%`);
  }
  return `conic-gradient(${segs.join(', ') || '#E8E3D8 0 100%'})`;
}

export function stageFor(age, retired) {
  if (retired || age >= RETIREMENT_AGE) return 'Emerytura';
  if (age < 25) return 'Start w dorosłość';
  if (age < 35) return 'Rozwój kariery';
  if (age < 50) return 'Szczyt możliwości';
  return 'Dojrzałe lata';
}

export function getGoals(s, d) {
  return [
    { id: 'praca', done: s.stats.clicks >= 5, title: 'Zacznij zarabiać', desc: 'Kliknij „Pracuj” 5 razy', tab: 'kariera' },
    { id: 'awans', done: s.jobId !== 'stazysta' || s.retired, title: 'Zdobądź pierwszy awans', desc: 'Ukończ Kurs zawodowy i aplikuj na wyższe stanowisko', tab: 'kariera' },
    { id: 'rynek', done: d.hasStock || d.hasCrypto, title: 'Wejdź na rynek', desc: 'Kup pierwszą akcję lub kryptowalutę', tab: 'inwestycje' },
    { id: 'firma', done: d.businessCount >= 1, title: 'Zbuduj passywny dochód', desc: 'Kup swój pierwszy biznes', tab: 'biznes' },
    { id: 'mieszkanie', done: s.lifestyle.housing !== 'rodzice', title: 'Wynajmij własne mieszkanie', desc: 'Wyprowadź się z rodzinnego domu', tab: 'styl' },
    { id: 'milion', done: d.netWorth >= 1000000, title: 'Zostań milionerem', desc: 'Zgromadź 1 000 000 zł majątku netto', tab: 'inwestycje' },
  ];
}

function brandHTML(light = false) {
  return `<span class="brand-mark">Ż</span><span class="brand-text"><b>Życiorys</b><small>symulator życia</small></span>`;
}

// ─────────────────────────────────────────────────────────────
//  EKRAN TWORZENIA POSTACI
// ─────────────────────────────────────────────────────────────
export function renderCreateScreen(ui) {
  const c = ui.create;
  const leg = ui.legacyOffer;
  const sample = sparklineSVG([18, 22, 20, 27, 31, 29, 36, 34, 41, 45, 43, 52, 56, 54, 63, 61, 70, 76, 73, 84], '#D6F47C', { width: 440, height: 110 });
  const originCards = ORIGINS.map((o) => `
    <button type="button" class="origin-card ${c.originId === o.id ? 'is-selected' : ''}" data-origin="${o.id}" aria-pressed="${c.originId === o.id}">
      <span class="origin-icon">${o.icon}</span>
      <span class="origin-main">
        <span class="origin-name">${esc(o.name)} <em>${esc(o.cashText)} na start</em></span>
        <span class="origin-perk">${esc(o.perk)}</span>
      </span>
      <span class="origin-radio">${icon('check')}</span>
    </button>`).join('');
  const avatarButtons = AVATARS.map((a) => `
    <button type="button" class="avatar-btn ${c.avatarId === a.id ? 'is-selected' : ''}" data-avatar="${a.id}" style="--av-bg:${a.bg}" aria-label="Awatar ${a.id}" aria-pressed="${c.avatarId === a.id}">
      <span>${a.emoji}</span>
    </button>`).join('');
  return `
  <div class="create-screen">
    <section class="create-visual">
      <div class="cv-glow cv-glow-a"></div>
      <div class="cv-glow cv-glow-b"></div>
      <div class="cv-grid-bg"></div>
      <div class="cv-top">
        <div class="brand brand-light">${brandHTML(true)}</div>
        <span class="cv-badge">idle life sim</span>
      </div>
      <div class="cv-copy">
        <p class="eyebrow light">Twoja historia. Twój kapitał.</p>
        <h1>Od pierwszego kliknięcia<br>do <em>pierwszego miliona.</em></h1>
        <p class="cv-lede">Kariera, giełda, kryptowaluty, biznesy i życie prywatne — wszystko w jednym miejscu. Buduj majątek w swoim tempie, także wtedy, gdy nie klikasz.</p>
      </div>
      <div class="cv-collage" aria-hidden="true">
        <div class="cv-card">
          <div class="cv-card-top"><span>Twój majątek netto</span><span class="cv-chip">${icon('arrowUpRight')} 24,8%</span></div>
          <div class="cv-value">128 450 <small>zł</small></div>
          <div class="cv-chart">${sample}</div>
          <div class="cv-mini-row">
            <div><span>Gotówka</span><b>18 200 zł</b></div>
            <div><span>Inwestycje</span><b>42 800 zł</b></div>
            <div><span>Biznesy</span><b>67 450 zł</b></div>
          </div>
        </div>
        <div class="cv-float cv-float-1"><span class="cv-float-ic" style="background:#FFF0C7">📈</span><div><small>Wisła Tech</small><b>+8,42% dziś</b></div></div>
        <div class="cv-float cv-float-2"><span class="cv-float-ic" style="background:#EAF7CC">☕</span><div><small>Kawiarnia „Ziarenko”</small><b>+7 800 zł / mies.</b></div></div>
        <div class="cv-float cv-float-3"><span class="cv-float-ic" style="background:#E4E9FF">🎉</span><div><small>Nowy etap</small><b>Awans!</b></div></div>
      </div>
      <div class="cv-bottom">
        <div><b>8</b><span>szczebli kariery</span></div>
        <div><b>10</b><span>aktywów na rynkach</span></div>
        <div><b>20</b><span>odznak do zdobycia</span></div>
        <div><b>∞</b><span>możliwych życiorysów</span></div>
      </div>
    </section>
    <section class="create-panel">
      <div class="create-form">
      <form id="create-form" novalidate autocomplete="off">
        <p class="eyebrow">Nowa gra</p>
        <h2 class="create-title">Stwórz swoją postać</h2>
        <p class="form-lede">Wpisz imię, wybierz twarz i punkt startu. Reszta należy do Ciebie.</p>
        ${leg ? `<div class="legacy-banner">${icon('sparkles')}<div><b>Dziedzictwo rodu ${esc(leg.previousName || '')}</b><span>Startujesz z ${F.money(leg.inherit)} spadku i stałym bonusem +${Math.round(leg.boost * 100)}% do dochodów.</span></div></div>` : ''}
        <label class="field-label" for="name-input">Jak masz na imię?</label>
        <div class="name-field">
          <input id="name-input" name="name" type="text" maxlength="18" value="${esc(c.name)}" placeholder="np. Alex" aria-describedby="name-error" />
          <span class="name-count" id="name-count">${esc(c.name).length}/18</span>
        </div>
        <p class="field-error" id="name-error" role="alert" hidden></p>
        <div class="field-label">Wybierz awatar</div>
        <div class="avatar-grid" role="group" aria-label="Wybierz awatar">${avatarButtons}</div>
        <div class="field-label">Skąd startujesz?</div>
        <div class="origin-list" role="group" aria-label="Punkt startu">${originCards}</div>
      </form>
        <button type="submit" form="create-form" class="btn btn-primary btn-xl create-submit" aria-label="Start">Rozpocznij życie ${icon('arrowRight')}</button>
        <p class="create-note">${icon('shield')} Postęp zapisuje się automatycznie w tej przeglądarce. 1 rok życia = 36 sekund.</p>
      </div>
    </section>
  </div>`;
}

// ─────────────────────────────────────────────────────────────
//  SZKIELET APLIKACJI
// ─────────────────────────────────────────────────────────────
export function renderShell() {
  const navBtns = NAV.map((n) => `<button class="nav-item" data-tab="${n.id}" type="button">${icon(n.icon)}<span class="nav-label">${n.label}</span><span class="nav-label-short">${n.short}</span></button>`).join('');
  return `
  <div class="app-shell">
    <aside class="sidebar">
      <button class="brand brand-light brand-btn" data-tab="pulpit" type="button" aria-label="Życiorys — pulpit">${brandHTML(true)}</button>
      <div class="side-profile">
        <div class="side-avatar" data-live-html="avatar"></div>
        <div class="side-id">
          <b data-live="profileName"></b>
          <span data-live="sideRole"></span>
          <small data-live="dateAge"></small>
        </div>
      </div>
      <nav class="side-nav" aria-label="Nawigacja główna">${navBtns}</nav>
      <div class="side-foot">
        <span class="side-foot-label">Majątek netto</span>
        <b data-live="netWorth"></b>
        <small><span data-tone="netDeltaPct" data-live="netDeltaPct"></span> od startu</small>
        <div class="side-status"><i class="dot"></i> Autozapis włączony</div>
      </div>
    </aside>
    <div class="main">
      <header class="topbar">
        <div class="topbar-left">
          <span class="top-date" data-live="dateFull"></span>
          <span class="top-dot"></span>
          <span class="top-age" data-live="ageShort"></span>
        </div>
        <div class="topbar-right">
          <div class="cash-chip" title="Gotówka"><span>Gotówka</span><b data-live="cash"></b></div>
          <div class="energy-pill" title="Energia">
            <span class="energy-bolt">${icon('bolt')}</span>
            <span class="energy-track"><i data-live-w="energyPct"></i></span>
            <b data-live="energyInt"></b>
          </div>
          <button class="btn work-quick" data-action="work" type="button" aria-label="Pracuj">${icon('bolt')}<span data-live="workLabel"></span><b data-live="clickReward"></b></button>
          <button class="icon-btn" data-action="open-help" type="button" aria-label="Jak grać">${icon('help')}</button>
          <button class="icon-btn" data-action="open-settings" type="button" aria-label="Ustawienia">${icon('settings')}</button>
        </div>
      </header>
      <main class="view" id="view"></main>
    </div>
    <nav class="mobile-nav" aria-label="Nawigacja mobilna">${navBtns}</nav>
  </div>`;
}

// ─────────────────────────────────────────────────────────────
//  PULPIT
// ─────────────────────────────────────────────────────────────
function viewPulpit(s, ui) {
  const d = E.getDerived(s);
  const gen = s.legacy.generation;
  const goals = getGoals(s, d);
  const doneGoals = goals.filter((g) => g.done).length;
  const alloc = allocationParts(s, d);
  const movers = ASSETS.map((a) => ({ a, ch: E.getChangePct(s, a.id) })).sort((x, y) => Math.abs(y.ch) - Math.abs(x.ch)).slice(0, 3);
  const news = s.news[0] || { text: '', assetId: 'WTE', change: 0 };
  const newsAsset = ASSET_BY_ID[news.assetId] || ASSETS[0];
  const heroWave = sparklineSVG([22, 26, 24, 31, 29, 36, 34, 42, 40, 49, 47, 55, 53, 62, 68, 64, 74, 79, 77, 86], '#D6F47C', { width: 440, height: 110 });
  const flowRows = [
    { label: 'Praca', valKey: 'incSalary', pctKey: 'incSalaryPct', amount: d.salaryPaid, color: '#12271E' },
    { label: 'Biznesy', valKey: 'incBusiness', pctKey: 'incBusinessPct', amount: d.businessMonthly, color: '#F59E0B' },
    { label: 'Nieruchomości', valKey: 'incRent', pctKey: 'incRentPct', amount: d.rentMonthly, color: '#8B5CF6' },
    { label: 'Odsetki', valKey: 'incInterest', pctKey: 'incInterestPct', amount: d.interestMonthly, color: '#22B8CF' },
  ];
  return `
  <div class="page page-pulpit">
    <header class="page-head">
      <div>
        <p class="eyebrow">Pulpit • <span data-live="dateFull"></span></p>
        <h1 class="page-title">Dzień dobry, ${esc(firstName(s))}.</h1>
        <p class="page-sub">${gen > 1 ? `Pokolenie ${gen} buduje na dorobku przodków. ` : ''}Twoja historia się rozkręca — oto, co dziś najważniejsze.</p>
      </div>
      <span class="stage-pill">${icon('sprout')} <span data-live="stageLabel"></span></span>
    </header>

    <div class="hero-grid">
      <section class="hero-card">
        <div class="hero-wave" aria-hidden="true">${heroWave}</div>
        <div class="hero-top">
          <span class="eyebrow light">Twój majątek netto</span>
          <span class="hero-gen">${icon('sparkles')} ${gen > 1 ? `Pokolenie ${gen}` : 'Nowy początek'}</span>
        </div>
        <div class="hero-value" data-live="netWorth"></div>
        <div class="hero-meta">
          <span class="delta-pill"><span data-tone="netDeltaPct" data-live="netDeltaPct"></span> od startu</span>
          <span class="hero-flow">Przepływ netto <b data-live="netPerSecShort"></b></span>
        </div>
        <div class="hero-split">
          <div><span>Gotówka</span><b data-live="cash"></b></div>
          <div><span>Inwestycje</span><b data-live="heroInvest"></b></div>
          <div><span>Biznes i nieruchomości</span><b data-live="heroBiz"></b></div>
          <div><span>Oszczędności</span><b data-live="heroSavings"></b></div>
        </div>
      </section>

      <section class="clicker-card">
        <div class="clicker-top">
          <span class="eyebrow">Szybka praca</span>
          <span class="clicker-energy">${icon('bolt')} <b data-live="energyInt"></b> / 100 energii</span>
        </div>
        <div class="clicker-amount">
          <span data-live="clickReward"></span>
          <small data-live="workHint"></small>
        </div>
        <div class="progress clicker-progress"><i data-live-w="energyPct"></i></div>
        <button class="work-big" data-action="work" type="button" aria-label="Pracuj i zarób">
          <span class="work-big-ic">${icon('bolt')}</span>
          <span class="work-big-text"><b data-live="workLabel"></b><small>kliknij, by zgarnąć dniówkę</small></span>
          <span class="work-big-arrow">${icon('arrowUpRight')}</span>
        </button>
        <p class="clicker-foot">${icon('info')} Kliknięcie zużywa ${WORK_ENERGY_COST} energii. Wraca ona sama — nawet gdy inwestujesz.</p>
      </section>
    </div>

    <div class="wellbeing-grid">
      <div class="metric-card">
        <div class="metric-top"><span class="metric-ic tone-coral">${icon('heart')}</span><span class="metric-label">Zdrowie</span></div>
        <div class="metric-value" data-live="healthLabel"></div>
        <div class="progress tone-coral"><i data-live-w="healthPct"></i></div>
        <small class="metric-hint" data-live="healthHint"></small>
      </div>
      <div class="metric-card">
        <div class="metric-top"><span class="metric-ic tone-amber">${icon('sparkles')}</span><span class="metric-label">Szczęście</span></div>
        <div class="metric-value" data-live="happyLabel"></div>
        <div class="progress tone-amber"><i data-live-w="happyPct"></i></div>
        <small class="metric-hint" data-live="happyHint"></small>
      </div>
      <div class="metric-card">
        <div class="metric-top"><span class="metric-ic tone-green">${icon('bolt')}</span><span class="metric-label">Energia</span></div>
        <div class="metric-value" data-live="energyLabel"></div>
        <div class="progress tone-green"><i data-live-w="energyPct"></i></div>
        <small class="metric-hint" data-live="energyHint"></small>
      </div>
      <div class="metric-card">
        <div class="metric-top"><span class="metric-ic tone-blue">${icon('clock')}</span><span class="metric-label">Wiek i etap</span></div>
        <div class="metric-value" data-live="ageBig"></div>
        <div class="progress tone-blue"><i data-live-w="agePct"></i></div>
        <small class="metric-hint" data-live="ageHint"></small>
      </div>
    </div>

    <div class="dash-grid">
      <section class="card flow-card">
        <div class="card-head">
          <div><p class="eyebrow">Budżet</p><h3>Miesięczne przepływy</h3></div>
          <div class="flow-net"><small>Netto</small><b data-live="netMonthly"></b></div>
        </div>
        <div class="flow-summary">
          <div><small>Wpływy</small><b class="pos" data-live="incomeMonthly"></b></div>
          <div><small>Wydatki</small><b class="neg" data-live="expenseMonthly"></b></div>
          <div><small>Na sekundę</small><b data-live="netPerSecShort"></b></div>
        </div>
        <div class="stack-bar" aria-hidden="true">
          ${flowRows.map((r) => `<i style="background:${r.color}" data-live-w="${r.pctKey}"></i>`).join('')}
        </div>
        <div class="flow-list">
          ${flowRows.map((r) => `
            <div class="flow-row">
              <span class="flow-dot" style="background:${r.color}"></span>
              <span class="flow-name">${r.label}</span>
              <span class="flow-bar"><i style="background:${r.color}" data-live-w="${r.pctKey}"></i></span>
              <b data-live="${r.valKey}"></b>
            </div>`).join('')}
          <div class="flow-row flow-expense">
            <span class="flow-dot" style="background:#E5644B"></span>
            <span class="flow-name">Styl życia</span>
            <span class="flow-bar"><i style="background:#E5644B" data-live-w="expLifestylePct"></i></span>
            <b class="neg" data-live="expLifestyle"></b>
          </div>
          <div class="flow-row flow-subexpense">
            <span class="flow-dot" style="background:#B9773D"></span>
            <span class="flow-name">Utrzymanie</span>
            <span class="flow-bar"><i style="background:#B9773D" data-live-w="expLivingPct"></i></span>
            <b class="neg" data-live="expLiving"></b>
          </div>
          <div class="flow-row flow-subexpense">
            <span class="flow-dot" style="background:#8B5CF6"></span>
            <span class="flow-name">Raty kredytów</span>
            <span class="flow-bar"><i style="background:#8B5CF6" data-live-w="expLoanPct"></i></span>
            <b class="neg" data-live="expLoan"></b>
          </div>
        </div>
        <p class="card-note">${icon('info')} Miesiąc w grze trwa ${MONTH_SECONDS} s. Koszty utrzymania rosną z inflacją ${Math.round(INFLATION_RATE * 100)}% rocznie.</p>
      </section>

      <section class="card alloc-card">
        <div class="card-head">
          <div><p class="eyebrow">Portfel</p><h3>Struktura majątku</h3></div>
        </div>
        <div class="alloc-body">
          <div class="donut" data-live-style="donut">
            <div class="donut-hole"><small>Netto</small><b data-live="netWorthShort"></b></div>
          </div>
          <div class="alloc-legend">
            ${alloc.map((p) => `
              <div class="alloc-row">
                <span class="flow-dot" style="background:${p.color}"></span>
                <span class="alloc-name">${p.label}</span>
                <span class="alloc-pct" data-live="alloc_${p.key}_pct"></span>
                <b data-live="alloc_${p.key}_val"></b>
              </div>`).join('')}
          </div>
        </div>
      </section>
    </div>

    <div class="dash-grid dash-grid-bottom">
      <section class="card goals-card">
        <div class="card-head">
          <div><p class="eyebrow">Plan na życie</p><h3>Twoje kolejne kroki</h3></div>
          <span class="count-pill">${doneGoals} / ${goals.length}</span>
        </div>
        <div class="goal-list">
          ${goals.map((g) => `
            <button class="goal-row ${g.done ? 'is-done' : ''}" type="button" data-goto="${g.tab}" data-goal="${g.id}">
              <span class="goal-check">${g.done ? icon('check') : ''}</span>
              <span class="goal-text"><b>${g.title}</b><small>${g.desc}</small></span>
              <span class="goal-arrow">${icon('chevronRight')}</span>
            </button>`).join('')}
        </div>
      </section>

      <section class="card market-mini-card">
        <div class="card-head">
          <div><p class="eyebrow">Rynki</p><h3>Co się dzieje</h3></div>
          <button class="link-btn" type="button" data-goto="inwestycje">Otwórz rynki ${icon('arrowRight')}</button>
        </div>
        <div class="news-box">
          <div class="news-box-top"><span class="news-tag">${icon('sparkles')} Nagłówek</span><span class="news-meta" data-live="latestNewsMeta"></span></div>
          <p data-live="latestNews"></p>
        </div>
        <div class="mover-list">
          ${movers.map(({ a }) => `
            <button class="mover-row" type="button" data-goto="inwestycje" data-invest-tab="${a.type}" data-asset-pick="${a.id}">
              <span class="asset-logo sm" style="background:${a.color}1f;color:${a.color}">${a.symbol.slice(0, 2)}</span>
              <span class="mover-name"><b>${a.name}</b><small>${a.symbol}</small></span>
              <span class="spark-slot sm" data-spark="${a.id}"></span>
              <span class="mover-price"><b data-live="px-${a.id}"></b><small data-tone="ch-${a.id}" data-live="ch-${a.id}"></small></span>
            </button>`).join('')}
        </div>
      </section>
    </div>
  </div>`;
}

// ─────────────────────────────────────────────────────────────
//  KARIERA
// ─────────────────────────────────────────────────────────────
function reqChips(req, owned, { done = false } = {}) {
  if (!req.length) return '<span class="req-chip ok">Bez wymagań</span>';
  return req.map((r) => {
    const has = owned.includes(r);
    return `<span class="req-chip ${has ? 'ok' : 'missing'}">${has ? icon('check') : icon('lock')} ${COURSE_BY_ID[r].name}</span>`;
  }).join('');
}

function viewKariera(s, ui) {
  const d = E.getDerived(s);
  const jobIdx = JOBS.findIndex((j) => j.id === s.jobId);
  const nextJob = JOBS[jobIdx + 1] || null;
  const age = E.getAge(s);
  const salaryFor = (job) => job.salary * (1 + d.courseBoost) * d.legacyMult * d.raiseMult * d.productivity;
  const coursesDone = s.courses.length;
  const nextMissing = nextJob ? nextJob.req.filter((r) => !s.courses.includes(r)) : [];
  const nextSalary = nextJob ? salaryFor(nextJob) : 0;

  const nextCard = s.retired
    ? `<section class="card next-card next-card-retired">
        <p class="eyebrow">Emerytura</p>
        <h3>Zasłużony odpoczynek</h3>
        <p class="next-desc">Twoja emerytura wynosi <b data-live="pensionMonthly"></b> miesięcznie. Nadal możesz dorabiać, klikając „Dorabiaj”.</p>
        <div class="next-list"><div class="next-line done">${icon('check')} Emerytura wypłacana automatycznie</div><div class="next-line done">${icon('check')} Możesz nadal inwestować i rozwijać biznesy</div></div>
        <button class="btn btn-dark btn-lg btn-full" data-action="work" type="button">${icon('bolt')} Dorabiaj <span data-live="clickReward"></span></button>
      </section>`
    : nextJob
      ? `<section class="card next-card">
          <p class="eyebrow">Następny krok</p>
          <div class="next-job-head"><span class="job-icon-lg">${nextJob.icon}</span><div><small>Następne stanowisko</small><h3>${nextJob.name}</h3></div></div>
          <p class="next-desc">${nextJob.desc}</p>
          <div class="next-salary"><span>Pensja po awansie</span><b>${F.money(nextSalary)} <small>/ mies.</small></b><em>${nextSalary > d.monthlySalary ? `+${F.money(nextSalary - d.monthlySalary)}` : ''}</em></div>
          <div class="next-list">
            ${nextJob.req.length ? nextJob.req.map((r) => `<div class="next-line ${s.courses.includes(r) ? 'done' : 'todo'}">${s.courses.includes(r) ? icon('check') : icon('lock')} ${COURSE_BY_ID[r].name}</div>`).join('') : `<div class="next-line done">${icon('check')} Wystarczą chęci — startujesz od razu</div>`}
          </div>
          <button class="btn btn-primary btn-lg btn-full" data-action="job" data-job="${nextJob.id}" type="button" ${nextMissing.length ? 'disabled' : ''}>${nextMissing.length ? `${icon('lock')} Najpierw zdobądź kwalifikacje` : `Aplikuj o awans ${icon('arrowRight')}`}</button>
          ${age >= RETIREMENT_AGE ? `<button class="btn btn-ghost btn-lg btn-full retire-btn" data-action="retire" type="button">${icon('sprout')} Przejdź na emeryturę</button>` : ''}
        </section>`
      : `<section class="card next-card">
          <p class="eyebrow">Szczyt kariery</p>
          <h3>Jesteś na szczycie!</h3>
          <p class="next-desc">Właściciel holdingu — więcej zarabiają tylko Ci, którzy mają własny kapitał. Czas na inwestycje i biznesy.</p>
          <div class="next-emoji">👑</div>
          <button class="btn btn-dark btn-lg btn-full" type="button" data-goto="inwestycje">Pomnóż kapitał ${icon('arrowRight')}</button>
          ${age >= RETIREMENT_AGE ? `<button class="btn btn-ghost btn-lg btn-full retire-btn" data-action="retire" type="button">${icon('sprout')} Przejdź na emeryturę</button>` : ''}
        </section>`;

  const jobCards = JOBS.map((job, i) => {
    const isCurrent = job.id === s.jobId;
    const passed = i < jobIdx || (s.retired && i <= jobIdx);
    const missing = job.req.filter((r) => !s.courses.includes(r));
    const canApply = !s.retired && i > jobIdx && missing.length === 0;
    let btn;
    if (s.retired) btn = `<span class="job-status done">${icon('check')} ${isCurrent ? 'Ostatnie stanowisko' : passed ? 'Zaliczone' : 'Poza karierą'}</span>`;
    else if (isCurrent) btn = `<span class="job-status current">${icon('check')} Obecne stanowisko</span>`;
    else if (passed) btn = `<span class="job-status done">${icon('check')} Zaliczone</span>`;
    else btn = `<button class="btn btn-sm ${canApply ? 'btn-dark' : 'btn-locked'}" type="button" data-action="job" data-job="${job.id}" ${canApply ? '' : 'disabled'}>${canApply ? 'Aplikuj' : `${icon('lock')} Wymagania`}</button>`;
    return `
      <article class="job-card ${isCurrent ? 'is-current' : ''} ${passed && !isCurrent ? 'is-passed' : ''}">
        <div class="job-card-top">
          <span class="job-icon">${job.icon}</span>
          <div class="job-title"><small>Szczebel ${i + 1}</small><h4>${job.name}</h4></div>
          ${btn}
        </div>
        <p class="job-desc">${job.desc}</p>
        <div class="job-bottom">
          <span class="job-salary">${F.money(salaryFor(job))} <small>/ mies.</small></span>
          <span class="job-reqs">${reqChips(job.req, s.courses)}</span>
        </div>
      </article>`;
  }).join('');

  const courseCards = COURSES.map((c) => {
    const owned = s.courses.includes(c.id);
    const missing = c.requires.filter((r) => !s.courses.includes(r));
    const locked = missing.length > 0 && !owned;
    const cost = E.getCourseCost(s, c);
    const discount = E.getOrigin(s).courseDiscount > 0 && !owned;
    return `
      <article class="course-card ${owned ? 'is-owned' : ''} ${locked ? 'is-locked' : ''}">
        <div class="course-top">
          <span class="course-icon">${c.icon}</span>
          <span class="course-effect">${esc(c.effect)}</span>
        </div>
        <h4>${c.name}</h4>
        <p>${c.desc}</p>
        ${c.requires.length && !owned ? `<span class="course-req ${locked ? 'missing' : 'ok'}">${locked ? icon('lock') : icon('check')} Wymaga: ${c.requires.map((r) => COURSE_BY_ID[r].name).join(', ')}</span>` : ''}
        ${owned
          ? `<span class="course-done">${icon('check')} Ukończono</span>`
          : `<button class="btn btn-sm btn-course" type="button" data-action="course" data-course="${c.id}" ${locked ? 'disabled' : ''}>${locked ? `${icon('lock')} Zablokowany` : `Ukończ za ${F.money(cost)}${discount ? ' <s>−25%</s>' : ''}`}</button>`}
      </article>`;
  }).join('');

  return `
  <div class="page page-kariera">
    <header class="page-head">
      <div>
        <p class="eyebrow">Kariera</p>
        <h1 class="page-title">Twoja droga zawodowa</h1>
        <p class="page-sub">Zbieraj kwalifikacje, awansuj i pilnuj energii. Każdy szczebel to wyższa pensja i nowe możliwości.</p>
      </div>
      <div class="head-stat">
        <span>${s.retired ? 'Emerytura' : 'Obecna pensja'}</span>
        <b data-live="salaryPaidMonthly"></b>
        <small data-live="salaryDetail"></small>
      </div>
    </header>

    <div class="career-top-grid">
      <section class="card work-panel">
        <div class="work-head">
          <span class="job-icon-xl" data-live-html="jobIcon"></span>
          <div class="work-title">
            <p class="eyebrow">Obecne stanowisko</p>
            <h2 data-live="jobName"></h2>
            <span data-live="jobStep"></span>
          </div>
          <span class="work-level-pill" data-live="workLevelPill"></span>
        </div>
        <div class="work-stats">
          <div><small>Pensja miesięczna</small><b data-live="salaryMonthly"></b></div>
          <div><small>Stawka za klik</small><b data-live="clickReward"></b></div>
          <div><small>Produktywność</small><b data-live="productivityLabel"></b></div>
          <div><small>Regeneracja energii</small><b data-live="energyRegenLabel"></b></div>
        </div>
        <div class="work-energy-row">
          <div class="work-energy-label"><span>${icon('bolt')} Energia</span><b data-live="energyLabel"></b></div>
          <div class="progress tone-green big"><i data-live-w="energyPct"></i></div>
        </div>
        <button class="btn btn-work-panel" data-action="work" type="button">
          <span class="work-panel-ic">${icon('bolt')}</span>
          <span><b data-live="workLabel"></b><small>${s.retired ? 'dorabianie na emeryturze' : 'weź dniówkę od razu'} • ${WORK_ENERGY_COST} energii</small></span>
          <strong data-live="clickReward"></strong>
        </button>
        <div class="raise-box">
          <div class="raise-info">
            <span class="raise-ic">🤝</span>
            <div><b>Negocjuj podwyżkę</b><small data-live="raiseHint"></small></div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="negotiate-raise" ${s.retired || s.gameTime < (s.raiseReadyAt || 0) ? 'disabled' : ''}>${s.retired ? 'Emerytura' : s.gameTime < (s.raiseReadyAt || 0) ? 'Odczekaj' : 'Porozmawiaj z szefem'}</button>
        </div>
        <p class="card-note">${icon('info')} Energia regeneruje się z czasem. Kliknięcia przyspieszają zdobywanie gotówki, a pensja i tak wpływa automatycznie. Udane negocjacje dają stały bonus do pensji (łącznie <span data-live="raiseBoostLabel">${d.raiseMult > 1 ? `+${Math.round((d.raiseMult - 1) * 100)}%` : '—'}</span>).</p>
      </section>

      ${nextCard}
    </div>

    <section class="section-block">
      <div class="section-head">
        <div><p class="eyebrow">Szczeble kariery</p><h3>Drabinka stanowisk</h3></div>
        <span class="section-meta">${jobIdx + 1} z ${JOBS.length} szczebli</span>
      </div>
      <div class="job-grid">${jobCards}</div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <div><p class="eyebrow">Edukacja</p><h3>Kursy i studia</h3></div>
        <span class="section-meta">${coursesDone} / ${COURSES.length} ukończonych • bonus do pensji +${Math.round(d.courseBoost * 100)}%</span>
      </div>
      <div class="course-grid">${courseCards}</div>
    </section>
  </div>`;
}

// ─────────────────────────────────────────────────────────────
//  INWESTYCJE
// ─────────────────────────────────────────────────────────────
function sparkSlot(id) {
  return `<span class="spark-slot" data-spark="${id}"></span>`;
}

function marketPanel(s, ui, type) {
  let asset = ASSET_BY_ID[ui.selectedAsset];
  if (!asset || asset.type !== type) {
    asset = ASSETS.find((a) => a.type === type);
    ui.selectedAsset = asset.id;
  }
  const list = ASSETS.filter((a) => a.type === type);
  const isCrypto = type === 'crypto';
  const price = s.markets[asset.id].price;
  const change = E.getChangePct(s, asset.id);
  const range = E.getAssetRange(s, asset.id);
  const held = s.holdings[asset.id] || { qty: 0, avgCost: 0 };
  const feeRate = E.getFeeRate(s, type);
  const mode = ui.tradeMode === 'sell' ? 'sell' : 'buy';
  const hist = s.markets[asset.id].history.slice(-64);
  const rows = list.map((a) => {
    const h = s.holdings[a.id];
    return `
      <button class="asset-row ${a.id === asset.id ? 'is-active' : ''}" type="button" data-action="select-asset" data-asset="${a.id}" aria-pressed="${a.id === asset.id}">
        <span class="asset-logo" style="background:${a.color}1f;color:${a.color}">${a.symbol.slice(0, 2)}</span>
        <span class="asset-main"><b>${a.name}</b><small>${h && h.qty > 0 ? `Posiadasz ${F.qty(h.qty)} ${a.symbol}` : a.sector}</small></span>
        ${sparkSlot(a.id)}
        <span class="asset-price"><b data-live="px-${a.id}"></b><small data-tone="ch-${a.id}" data-live="ch-${a.id}"></small></span>
      </button>`;
  }).join('');

  const newsItems = s.news.slice(0, 3).map((n) => {
    const na = ASSET_BY_ID[n.assetId] || ASSETS[0];
    return `<div class="news-item"><span class="news-pill" style="background:${na.color}1a;color:${na.color}">${na.symbol} ${n.change ? F.pct(n.change * 100) : '•'}</span><p>${esc(n.text)}</p></div>`;
  }).join('');

  return `
    <div class="market-layout">
      <aside class="card watchlist">
        <div class="watch-head">
          <div><p class="eyebrow">${isCrypto ? 'Krypto • 24/7' : 'Giełda • symulacja'}</p><h3>${isCrypto ? 'Kryptowaluty' : 'Spółki na parkiecie'}</h3></div>
          <span class="live-pill"><i></i> Na żywo</span>
        </div>
        <div class="asset-list">${rows}</div>
        <p class="watch-note">${icon('info')} ${isCrypto ? 'Krypto jest mocno zmienne — nawet o kilka procent w kilka sekund.' : 'Kursy są symulowane i odświeżają się co ok. 1,2 s. Prowizja za transakcję wynosi ' + F.num(feeRate * 100, 2) + '%.'}</p>
      </aside>

      <section class="card asset-detail">
        <div class="detail-head">
          <div class="detail-id">
            <span class="asset-logo lg" style="background:${asset.color}1f;color:${asset.color}">${asset.symbol.slice(0, 2)}</span>
            <div><div class="detail-name-row"><h2>${asset.name}</h2><span class="ticker">${asset.symbol}</span></div><p>${asset.desc || asset.sector}</p></div>
          </div>
          <div class="detail-price">
            <span class="detail-price-label">Kurs ${isCrypto ? '24/7' : 'giełdowy'}</span>
            <b data-live="selPrice">${F.price(price)}</b>
            <span class="change-pill"><span data-tone="selChange" data-live="selChange">${F.pct(change)}</span> <small>${isCrypto ? '24h' : 'sesja'}</small></span>
          </div>
        </div>

        <div id="price-chart" class="price-chart">${areaChartHTML(hist, asset.color, (v) => F.price(v, 'axis'), { height: 220, width: 720 })}</div>

        <div class="detail-stats">
          <div><small>Maksimum (okres)</small><b data-live="selHigh">${F.price(range.high)}</b></div>
          <div><small>Minimum (okres)</small><b data-live="selLow">${F.price(range.low)}</b></div>
          <div><small>Twoje jednostki</small><b data-live="selQty">${held.qty > 0 ? `${F.qty(held.qty)} ${asset.symbol}` : '—'}</b></div>
          <div><small>Wartość pozycji</small><b data-live="selValue">${held.qty > 0 ? F.money(held.qty * price) : '—'}</b></div>
        </div>

        <div class="trade-grid">
          <div class="trade-panel">
            <div class="trade-mode-switch" role="group" aria-label="Kup lub sprzedaj">
              <button type="button" class="${mode === 'buy' ? 'is-active' : ''}" data-action="trade-mode" data-mode="buy">Kup</button>
              <button type="button" class="${mode === 'sell' ? 'is-active' : ''}" data-action="trade-mode" data-mode="sell">Sprzedaj</button>
            </div>
            <label class="field-label sm" for="trade-qty">Liczba jednostek (${asset.symbol})</label>
            <div class="qty-field">
              <input id="trade-qty" type="number" min="0" step="0.0001" inputmode="decimal" placeholder="0" autocomplete="off" aria-label="Liczba jednostek" />
              <span>${asset.symbol}</span>
            </div>
            <div class="quick-row">
              <button type="button" class="quick-chip" data-action="trade-quick" data-quick="0.25">25%</button>
              <button type="button" class="quick-chip" data-action="trade-quick" data-quick="0.5">50%</button>
              <button type="button" class="quick-chip" data-action="trade-quick" data-quick="1">MAX</button>
              <small id="trade-max-hint"></small>
            </div>
            <div class="est-list">
              <div><span>Wartość</span><b id="trade-gross">—</b></div>
              <div><span>Prowizja <em>${F.num(feeRate * 100, 2)}%</em></span><b id="trade-fee">—</b></div>
              <div class="est-total"><span>${mode === 'buy' ? 'Do zapłaty' : 'Otrzymasz'}</span><b id="trade-total">—</b></div>
            </div>
            <p class="trade-error" id="trade-error" role="alert" hidden></p>
            <button type="button" id="trade-submit" class="btn btn-lg btn-full ${mode === 'buy' ? 'btn-primary' : 'btn-sell'}" data-action="trade-submit" disabled>${mode === 'buy' ? `Kup ${asset.symbol}` : `Sprzedaj ${asset.symbol}`}</button>
          </div>

          <div class="position-panel">
            <div class="pos-head"><span class="eyebrow">Twoja pozycja</span><span class="pos-badge" data-live="selQtyShort"></span></div>
            <div class="pos-row"><span>Średni koszt zakupu</span><b data-live="selAvg"></b></div>
            <div class="pos-row"><span>Zainwestowano</span><b data-live="selCost"></b></div>
            <div class="pos-row"><span>Wartość rynkowa</span><b data-live="selValue"></b></div>
            <div class="pos-row pos-result"><span>Wynik nierozliczony</span><b data-tone="selPLText" data-live="selPLText"></b></div>
            <p class="pos-note">${icon('info')} Wynik obejmuje prowizje. Sprzedaż nie kończy się podatkiem — to symulacja.</p>
          </div>
        </div>
      </section>
    </div>

    <section class="card news-strip">
      <div class="news-strip-head"><span class="eyebrow">${icon('sparkles')} Sygnały z rynku</span><span class="section-meta">Symulowane nagłówki wpływają na kursy</span></div>
      <div class="news-strip-list">${newsItems}</div>
    </section>`;
}

function savingsPanel(s, ui) {
  const d = E.getDerived(s);
  const term = DEPOSIT_TERMS.find((t) => t.months === ui.depositTerm) || DEPOSIT_TERMS[1];
  const terms = DEPOSIT_TERMS.map((t) => `
    <button type="button" class="term-card ${t.months === term.months ? 'is-selected' : ''}" data-action="deposit-term" data-term="${t.months}">
      <span>${t.label}</span><b>${t.badge}</b><i>${icon('check')}</i>
    </button>`).join('');
  const deposits = s.deposits.length
    ? s.deposits.map((dep) => {
        const p = Math.max(0, Math.min(1, (s.gameTime - dep.startT) / (dep.endT - dep.startT)));
        return `
        <div class="deposit-row" data-deposit="${dep.id}">
          <div class="deposit-main">
            <span class="deposit-ic">${icon('shield')}</span>
            <div><b>${F.money(dep.amount)}</b><small>${dep.months} mies. • oprocentowanie ${F.num(dep.rate * 100, 1)}% • wypłata ${F.money(dep.amount * (1 + dep.rate))} (${F.dateLabelFull(dep.endT)})</small></div>
          </div>
          <div class="deposit-progress">
            <div class="progress"><i data-deposit-bar style="width:${(p * 100).toFixed(1)}%"></i></div>
            <small data-deposit-left>do wypłaty: ${F.timeLeft(dep.endT - s.gameTime)}</small>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="deposit-break" data-id="${dep.id}">Zerwij</button>
        </div>`;
      }).join('')
    : `<div class="empty-state">${icon('shield')}<b>Brak aktywnych lokat</b><span>Założ pierwszą lokatę, aby zablokować środki na wybrany okres i odebrać gwarantowany zysk.</span></div>`;

  return `
    <div class="savings-grid">
      <section class="card savings-account-card">
        <div class="card-head">
          <div><p class="eyebrow">Konto oszczędnościowe</p><h3>Spokojny portfel</h3></div>
          <span class="apy-pill">${F.num(SAVINGS_APY * 100, 1)}% w skali roku</span>
        </div>
        <div class="savings-balance">
          <span>Twoje oszczędności</span>
          <b data-live="savingsBalance">${F.money(d.savingsValue, 2)}</b>
          <small>Odsetki naliczane nieprzerwanie • <span data-live="savingsInterestMonth">+${F.money(d.interestMonthly, 2)} / mies.</span></small>
        </div>
        <div class="money-form">
          <label class="field-label sm" for="savings-amount">Kwota (zł)</label>
          <div class="money-input-row">
            <div class="qty-field"><input id="savings-amount" type="number" min="0" step="1" inputmode="decimal" placeholder="np. 5000" autocomplete="off" aria-label="Kwota przelewu" /><span>zł</span></div>
            <button type="button" class="btn btn-primary" data-action="savings-deposit">Wpłać</button>
            <button type="button" class="btn btn-ghost" data-action="savings-withdraw">Wypłać</button>
          </div>
          <div class="quick-row">
            <button type="button" class="quick-chip" data-action="savings-quick" data-pct="0.25">25% gotówki</button>
            <button type="button" class="quick-chip" data-action="savings-quick" data-pct="0.5">50% gotówki</button>
            <button type="button" class="quick-chip" data-action="savings-quick" data-pct="1">Cała gotówka</button>
            <button type="button" class="quick-link" data-action="savings-withdraw-all">Wypłać wszystko</button>
          </div>
        </div>
        <p class="card-note">${icon('info')} Wpłaty i wypłaty są natychmiastowe. Odsetki dodawane są do salda automatycznie.</p>
      </section>

      <section class="card deposit-open-card">
        <div class="card-head">
          <div><p class="eyebrow">Nowa lokata</p><h3>Zablokuj kapitał, odbierz zysk</h3></div>
        </div>
        <div class="term-grid" role="group" aria-label="Okres lokaty">${terms}</div>
        <div class="money-form">
          <label class="field-label sm" for="deposit-amount">Kwota lokaty (min. 100 zł)</label>
          <div class="money-input-row">
            <div class="qty-field"><input id="deposit-amount" type="number" min="100" step="100" inputmode="decimal" placeholder="np. 10000" autocomplete="off" aria-label="Kwota lokaty" /><span>zł</span></div>
            <button type="button" class="btn btn-dark" data-action="deposit-open">Załóż lokatę</button>
          </div>
          <div class="quick-row">
            <button type="button" class="quick-chip" data-action="deposit-quick" data-amount="1000">1 000</button>
            <button type="button" class="quick-chip" data-action="deposit-quick" data-amount="10000">10 000</button>
            <button type="button" class="quick-chip" data-action="deposit-quick" data-amount="max">MAX</button>
          </div>
        </div>
        <div class="deposit-preview" id="deposit-preview">Wpisz kwotę, aby zobaczyć zysk.</div>
      </section>
    </div>

    <section class="card deposits-card">
      <div class="card-head">
        <div><p class="eyebrow">Twoje lokaty</p><h3>Aktywne zobowiązania</h3></div>
        <span class="count-pill">${s.deposits.length} ${s.deposits.length === 1 ? 'lokata' : 'lokat'}</span>
      </div>
      <div class="deposit-list">${deposits}</div>
    </section>`;
}

function loansPanel(s, ui) {
  const d = E.getDerived(s);
  const limit = E.getCreditLimit(s, d);
  const term = LOAN_TERMS.find((t) => t.months === ui.loanTerm) || LOAN_TERMS[0];
  const termCards = LOAN_TERMS.map((t) => `
    <button type="button" class="term-card loan-term ${t.months === term.months ? 'is-selected' : ''}" data-action="loan-term" data-term="${t.months}">
      <span>${t.label}</span><b>${t.badge}</b><i>${icon('check')}</i>
    </button>`).join('');
  const activeLoans = (s.loans || []).length
    ? s.loans.map((loan) => {
        const paid = Math.max(0, Math.min(1, 1 - loan.balance / Math.max(1, loan.principal)));
        const remaining = Math.max(1, Math.ceil(loan.balance / loan.monthlyPayment));
        return `
        <div class="deposit-row loan-row" data-loan="${loan.id}">
          <div class="deposit-main">
            <span class="deposit-ic loan-ic">${icon('banknote')}</span>
            <div><b data-loan-balance>${F.money(loan.balance)}</b><small>rata ${F.money(loan.monthlyPayment)}/mies. • ${F.num(loan.rate * 100, 1)}% rocznie • ok. ${remaining} mies. do spłaty${loan.missed ? ` • zaległe raty: ${loan.missed}` : ''}</small></div>
          </div>
          <div class="deposit-progress">
            <div class="progress tone-coral"><i data-loan-bar style="width:${(paid * 100).toFixed(1)}%"></i></div>
            <small data-loan-next>następna rata: ${F.dateLabelFull(loan.nextPaymentAt)}</small>
          </div>
          <div class="loan-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-action="loan-overpay" data-id="${loan.id}" data-loan-over>Nadpłać ${F.money(Math.min(loan.monthlyPayment, loan.balance))}</button>
            <button type="button" class="btn btn-dark btn-sm" data-action="loan-repay-full" data-id="${loan.id}" data-loan-full>Spłać ${F.money(loan.balance)}</button>
          </div>
        </div>`;
      }).join('')
    : `<div class="empty-state">${icon('shield')}<b>Brak aktywnych kredytów</b><span>Nie masz żadnych zobowiązań. Jeśli potrzebujesz gotówki, możesz pożyczyć środki w ramach swojego limitu.</span></div>`;

  return `
    <div class="info-banner warn-banner">${icon('info')} <span>Kredyt zasila gotówkę od razu, ale rata co miesiąc obciąża budżet. Jeśli zabraknie na ratę, zaległość powiększy dług. Możesz nadpłacać lub spłacić kredyt wcześniej — bez dodatkowych opłat.</span></div>
    <div class="savings-grid loan-grid">
      <section class="card savings-account-card">
        <div class="card-head">
          <div><p class="eyebrow">Kredyt gotówkowy</p><h3>Gotówka na już</h3></div>
          <span class="apy-pill">Limit: <span data-live="creditLimit">${F.money(limit)}</span></span>
        </div>
        <div class="savings-balance loan-balance">
          <span>Twoje zadłużenie</span>
          <b data-live="debtBalance">${F.money(d.debtBalance)}</b>
          <small>Miesięczne raty: <span data-live="loanMonthly">${F.money(d.loanMonthly)} / mies.</span></small>
        </div>
        <div class="term-grid" role="group" aria-label="Okres kredytu" style="margin-top:14px">${termCards}</div>
        <div class="money-form">
          <label class="field-label sm" for="loan-amount">Kwota kredytu (min. 1 000 zł)</label>
          <div class="money-input-row">
            <div class="qty-field"><input id="loan-amount" type="number" min="1000" step="100" inputmode="decimal" placeholder="np. 10000" autocomplete="off" aria-label="Kwota kredytu" /><span>zł</span></div>
            <button type="button" id="loan-submit" class="btn btn-dark" data-action="loan-borrow" disabled>Weź kredyt</button>
          </div>
          <div class="quick-row">
            <button type="button" class="quick-chip" data-action="loan-quick" data-amount="5000">5 000</button>
            <button type="button" class="quick-chip" data-action="loan-quick" data-amount="15000">15 000</button>
            <button type="button" class="quick-chip" data-action="loan-quick" data-amount="max">MAX limitu</button>
          </div>
        </div>
        <div class="deposit-preview" id="loan-preview">Wpisz kwotę, aby zobaczyć ratę i koszt kredytu.</div>
      </section>
      <section class="card deposits-card loan-list-card">
        <div class="card-head">
          <div><p class="eyebrow">Twoje kredyty</p><h3>Harmonogram spłat</h3></div>
          <span class="count-pill">${(s.loans || []).length} ${(s.loans || []).length === 1 ? 'kredyt' : 'kredytów'}</span>
        </div>
        <div class="deposit-list">${activeLoans}</div>
      </section>
    </div>`;
}

function viewInwestycje(s, ui) {
  const d = E.getDerived(s);
  const tab = ui.investTab || 'stock';
  const marketPL = d.marketValue - d.marketCost;
  const marketPLPct = d.marketCost > 0 ? (marketPL / d.marketCost) * 100 : 0;
  let content;
  if (tab === 'stock') content = marketPanel(s, ui, 'stock');
  else if (tab === 'crypto') content = marketPanel(s, ui, 'crypto');
  else if (tab === 'loans') content = loansPanel(s, ui);
  else content = savingsPanel(s, ui);
  const tabs = [
    { id: 'stock', label: 'Giełda', icon: 'chart' },
    { id: 'crypto', label: 'Krypto', icon: 'sparkles' },
    { id: 'savings', label: 'Oszczędności', icon: 'shield' },
    { id: 'loans', label: 'Kredyty', icon: 'banknote' },
  ].map((t) => `<button type="button" class="seg-btn ${tab === t.id ? 'is-active' : ''}" data-action="invest-tab" data-tab-target="${t.id}">${icon(t.icon)} ${t.label}</button>`).join('');

  return `
  <div class="page page-inwestycje">
    <header class="page-head">
      <div>
        <p class="eyebrow">Inwestycje</p>
        <h1 class="page-title">Pomnażaj kapitał</h1>
        <p class="page-sub">Giełda, kryptowaluty i oszczędności. Kupuj tanio, myśl długoterminowo — albo zaryzykuj na krypto.</p>
      </div>
      <div class="head-stat">
        <span>Portfel rynkowy</span>
        <b data-live="marketValue"></b>
        <small><span data-tone="marketPL" data-live="marketPLText"></span></small>
      </div>
    </header>

    <div class="invest-summary">
      <div class="sum-tile"><span class="sum-ic tone-blue">${icon('chart')}</span><div><small>Akcje i krypto</small><b data-live="marketValue"></b></div></div>
      <div class="sum-tile"><span class="sum-ic tone-green">${icon('wallet')}</span><div><small>Gotówka</small><b data-live="cash"></b></div></div>
      <div class="sum-tile"><span class="sum-ic tone-cyan">${icon('shield')}</span><div><small>Oszczędności i lokaty</small><b data-live="savingsTotal"></b></div></div>
      <div class="sum-tile"><span class="sum-ic tone-amber">${icon('percent')}</span><div><small>Prowizje: akcje / krypto</small><b data-live="feeRates"></b></div></div>
    </div>

    <div class="segmented" role="tablist" aria-label="Rodzaj inwestycji">${tabs}</div>
    ${content}
  </div>`;
}

// ─────────────────────────────────────────────────────────────
//  BIZNES I NIERUCHOMOŚCI
// ─────────────────────────────────────────────────────────────
function businessPanel(s, ui) {
  const cards = BUSINESSES.map((b) => {
    const level = s.businesses[b.id] || 0;
    const cost = E.getBusinessUpgradeCost(b, level);
    const missing = b.req.filter((r) => !s.courses.includes(r));
    const locked = level === 0 && missing.length > 0;
    const currentIncome = b.income * level;
    const nextIncome = b.income * (level + 1);
    const payback = Math.round(cost / b.income);
    return `
      <article class="biz-card ${level > 0 ? 'is-owned' : ''} ${locked ? 'is-locked' : ''}">
        <div class="biz-top">
          <span class="biz-icon" style="background:${b.color}1f">${b.icon}</span>
          <div class="biz-title"><div class="biz-name-row"><h3>${b.name}</h3>${level > 0 ? `<span class="level-badge">Poziom ${level}</span>` : ''}</div><p>${b.desc}</p></div>
        </div>
        <div class="biz-metrics">
          <div><small>Dochód miesięczny</small><b>${level > 0 ? `${F.money(currentIncome)} / mies.` : '—'}</b></div>
          <div><small>Po rozwoju</small><b class="pos">+${F.money(nextIncome)} / mies.</b></div>
          <div><small>Zwrot inwestycji</small><b>≈ ${payback} mies.</b></div>
        </div>
        <div class="biz-foot">
          ${locked
            ? `<span class="biz-lock">${icon('lock')} Wymaga: ${missing.map((r) => COURSE_BY_ID[r].name).join(', ')}</span><button type="button" class="btn btn-locked btn-full" disabled>${icon('lock')} Zablokowane</button>`
            : `<span class="biz-cost"><small>${level === 0 ? 'Cena zakupu' : `Rozwój do poziomu ${level + 1}`}</small><b>${F.money(cost)}</b></span>
               <button type="button" class="btn ${level === 0 ? 'btn-primary' : 'btn-dark'}" data-action="buy-business" data-id="${b.id}">${level === 0 ? 'Kup biznes' : 'Rozwiń'} ${icon('arrowRight')}</button>`}
        </div>
      </article>`;
  }).join('');

  return `<div class="biz-grid">${cards}</div>`;
}

function propertiesPanel(s, ui) {
  const cards = PROPERTIES.map((p) => {
    const count = s.properties[p.id] || 0;
    const price = E.getPropertyUnitPrice(s, p);
    const rent = Math.round(p.rent * s.propIndex);
    return `
      <article class="biz-card prop-card ${count > 0 ? 'is-owned' : ''}">
        <div class="biz-top">
          <span class="biz-icon" style="background:${p.color}1f">${p.icon}</span>
          <div class="biz-title"><div class="biz-name-row"><h3>${p.name}</h3><span class="level-badge ${count > 0 ? '' : 'muted'}">${count > 0 ? `Posiadasz: ${count}` : 'Na sprzedaż'}</span></div><p>${p.desc}</p></div>
        </div>
        <div class="biz-metrics three">
          <div><small>Cena za lokal</small><b data-live="propPrice-${p.id}">${F.money(price)}</b></div>
          <div><small>Czynsz miesięczny</small><b class="pos"><span data-live="propRent-${p.id}">${F.money(rent)}</span> / mies.</b></div>
          <div><small>Wartość Twoich</small><b data-live="propValue-${p.id}">${count > 0 ? F.money(count * price) : '—'}</b></div>
        </div>
        <div class="biz-foot">
          <span class="biz-cost"><small>Indeks nieruchomości</small><b data-live="propIndexGrowth"></b></span>
          <div class="prop-actions">
            ${count > 0 ? `<button type="button" class="btn btn-ghost btn-sell" data-action="sell-property" data-id="${p.id}">Sprzedaj za <span data-live="propSell-${p.id}">${F.money(Math.round(price * 0.97))}</span></button>` : ''}
            <button type="button" class="btn btn-primary" data-action="buy-property" data-id="${p.id}">Kup za <span data-live="propPrice-${p.id}">${F.money(price)}</span></button>
          </div>
        </div>
      </article>`;
  }).join('');

  return `
    <div class="info-banner">${icon('info')} <span>Nieruchomości generują czynsz co miesiąc, a ich wartość rośnie wraz z indeksem rynkowym (ok. 5,8% rocznie). Sprzedaż obciąża prowizja 3%.</span></div>
    <div class="biz-grid">${cards}</div>`;
}

function viewBiznes(s, ui) {
  const d = E.getDerived(s);
  const tab = ui.bizTab || 'firmy';
  const segs = [
    { id: 'firmy', label: 'Firmy', icon: 'store', count: d.businessCount },
    { id: 'nieruchomosci', label: 'Nieruchomości', icon: 'layers', count: d.propertyCount },
  ].map((t) => `<button type="button" class="seg-btn ${tab === t.id ? 'is-active' : ''}" data-action="biz-tab" data-tab-target="${t.id}">${icon(t.icon)} ${t.label} <span class="seg-count">${t.count}</span></button>`).join('');

  return `
  <div class="page page-biznes">
    <header class="page-head">
      <div>
        <p class="eyebrow">Biznes</p>
        <h1 class="page-title">Buduj źródła dochodu</h1>
        <p class="page-sub">Firmy i nieruchomości pracują, gdy Ty odpoczywasz. Kupuj, rozwijaj i dbaj o miesięczny cash flow.</p>
      </div>
      <div class="head-stat">
        <span>Dochód pasywny</span>
        <b data-live="passiveMonthly"></b>
        <small data-live="passivePerSec"></small>
      </div>
    </header>

    <div class="invest-summary">
      <div class="sum-tile"><span class="sum-ic tone-green">${icon('store')}</span><div><small>Dochód z biznesów</small><b data-live="businessMonthlyTotal"></b></div></div>
      <div class="sum-tile"><span class="sum-ic tone-purple">${icon('layers')}</span><div><small>Wartość biznesów</small><b data-live="businessValueTotal"></b></div></div>
      <div class="sum-tile"><span class="sum-ic tone-blue">${icon('banknote')}</span><div><small>Czynsz z nieruchomości</small><b data-live="rentMonthlyTotal"></b></div></div>
      <div class="sum-tile"><span class="sum-ic tone-amber">${icon('trophy')}</span><div><small>Wartość nieruchomości</small><b data-live="propertiesValueTotal"></b></div></div>
    </div>

    <div class="segmented" role="tablist" aria-label="Rodzaj majątku">${segs}</div>
    ${tab === 'firmy' ? businessPanel(s, ui) : propertiesPanel(s, ui)}
  </div>`;
}

// ─────────────────────────────────────────────────────────────
//  STYL ŻYCIA
// ─────────────────────────────────────────────────────────────
function lifestyleCard(item, kind, selected, locked, d) {
  const chips = [];
  if (item.health) chips.push(`<span class="mini-chip ${item.health > 0 ? 'good' : 'bad'}">${item.health > 0 ? '+' : ''}${item.health} zdrowia</span>`);
  if (item.happy) chips.push(`<span class="mini-chip ${item.happy > 0 ? 'good' : 'bad'}">${item.happy > 0 ? '+' : ''}${item.happy} szczęścia</span>`);
  if (item.energy) chips.push(`<span class="mini-chip good">+${String(item.energy).replace('.', ',')} energii/s</span>`);
  if (!chips.length) chips.push('<span class="mini-chip neutral">Bez zmian w statystykach</span>');
  const action = kind === 'housing' ? 'set-housing' : kind === 'transport' ? 'set-transport' : 'toggle-wellness';
  return `
    <button type="button" class="life-card ${selected ? 'is-selected' : ''} ${locked ? 'is-locked' : ''} ${kind === 'wellness' ? 'is-toggle' : ''}" data-action="${action}" data-id="${item.id}" aria-pressed="${selected}" ${locked ? 'disabled' : ''}>
      <span class="life-card-top">
        <span class="life-icon" style="${selected ? 'background:#D6F47C' : ''}">${item.icon}</span>
        <span class="life-state">${selected ? icon('check') : locked ? icon('lock') : kind === 'wellness' ? '<i class="toggle-dot"></i>' : '<i class="radio-dot"></i>'}</span>
      </span>
      <span class="life-card-body">
        <b class="life-name">${item.name}</b>
        <span class="life-desc">${item.desc}</span>
      </span>
      <span class="life-cost">${item.cost === 0 ? 'Bez czynszu' : `${F.money(item.cost)} <small>/ mies.</small>`}</span>
      <span class="life-chips">${chips.join('')}</span>
      ${locked ? `<span class="life-lock">${icon('lock')} Wymagany majątek: ${F.money(item.req)}</span>` : ''}
    </button>`;
}

function viewStyl(s, ui) {
  const d = E.getDerived(s);
  const fx = d.fx;
  const housingCards = HOUSINGS.map((h) => lifestyleCard(h, 'housing', s.lifestyle.housing === h.id, h.req > d.netWorth, d)).join('');
  const transportCards = TRANSPORTS.map((t) => lifestyleCard(t, 'transport', s.lifestyle.transport === t.id, t.req > d.netWorth, d)).join('');
  const wellnessCards = WELLNESS.map((w) => lifestyleCard(w, 'wellness', s.lifestyle.wellness.includes(w.id), false, d)).join('');
  return `
  <div class="page page-styl">
    <header class="page-head">
      <div>
        <p class="eyebrow">Styl życia</p>
        <h1 class="page-title">Życie poza pracą</h1>
        <p class="page-sub">Mieszkanie, transport i dobrostan kształtują Twoje zdrowie, szczęście i energię. Wybieraj świadomie — to też wpływa na budżet.</p>
      </div>
      <div class="head-stat">
        <span>Wydatki miesięczne</span>
        <b class="neg" data-live="expenseMonthly"></b>
        <small><span data-live="livingMonthly"></span> na utrzymanie • inflacja ${Math.round(INFLATION_RATE * 100)}% rocznie</small>
      </div>
    </header>

    <div class="wellbeing-grid life-summary">
      <div class="metric-card">
        <div class="metric-top"><span class="metric-ic tone-coral">${icon('heart')}</span><span class="metric-label">Zdrowie</span></div>
        <div class="metric-value" data-live="healthLabel"></div>
        <div class="progress tone-coral"><i data-live-w="healthPct"></i></div>
        <small class="metric-hint">Cel: ${Math.round(d.targets.health)} / 100 • wpływa na produktywność</small>
      </div>
      <div class="metric-card">
        <div class="metric-top"><span class="metric-ic tone-amber">${icon('sparkles')}</span><span class="metric-label">Szczęście</span></div>
        <div class="metric-value" data-live="happyLabel"></div>
        <div class="progress tone-amber"><i data-live-w="happyPct"></i></div>
        <small class="metric-hint">Cel: ${Math.round(d.targets.happy)} / 100 • wpływa na pensję i kliknięcia</small>
      </div>
      <div class="metric-card">
        <div class="metric-top"><span class="metric-ic tone-green">${icon('bolt')}</span><span class="metric-label">Regeneracja energii</span></div>
        <div class="metric-value" data-live="energyRegenLabel"></div>
        <div class="progress tone-green"><i data-live-w="energyPct"></i></div>
        <small class="metric-hint">Obecnie: <span data-live="energyLabel"></span></small>
      </div>
      <div class="metric-card">
        <div class="metric-top"><span class="metric-ic tone-blue">${icon('wallet')}</span><span class="metric-label">Standard życia</span></div>
        <div class="metric-value standard-value">${fx.housing.icon} ${fx.housing.name.replace('Kąt u ', '')}</div>
        <div class="progress tone-blue"><i data-live-w="expensePct"></i></div>
        <small class="metric-hint">${fx.transport.icon} ${fx.transport.name}</small>
      </div>
    </div>

    <section class="section-block">
      <div class="section-head">
        <div><p class="eyebrow">Mieszkanie</p><h3>Gdzie mieszkasz?</h3></div>
        <span class="section-meta">Wybór wpływa na szczęście, zdrowie i energię</span>
      </div>
      <div class="life-grid">${housingCards}</div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <div><p class="eyebrow">Transport</p><h3>Jak się poruszasz?</h3></div>
        <span class="section-meta">Mniej stresu w drodze = więcej energii</span>
      </div>
      <div class="life-grid">${transportCards}</div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <div><p class="eyebrow">Dobrostan</p><h3>Inwestycja w siebie</h3></div>
        <span class="section-meta">Usługi abonamentowe — włączaj i wyłączaj w dowolnym momencie</span>
      </div>
      <div class="life-grid">${wellnessCards}</div>
    </section>
  </div>`;
}

// ─────────────────────────────────────────────────────────────
//  KRONIKA
// ─────────────────────────────────────────────────────────────
const LOG_ICONS = {
  start: 'sparkles', career: 'briefcase', money: 'banknote', market: 'chart',
  life: 'sprout', achievement: 'trophy', milestone: 'flag', talent: 'sparkles',
};

function viewKronika(s, ui) {
  const d = E.getDerived(s);
  const unlocked = s.achievements.length;
  const logs = s.log.slice().reverse();
  const visible = ui.showAllLog ? logs : logs.slice(0, 9);
  const statCards = [
    { icon: 'banknote', label: 'Łącznie zarobione', value: F.money(s.stats.totalEarned), tone: 'green' },
    { icon: 'trophy', label: 'Majątek szczytowy', value: F.money(s.stats.peakNetWorth), tone: 'amber' },
    { icon: 'bolt', label: 'Kliknięcia „Pracuj”', value: F.num(s.stats.clicks), tone: 'blue' },
    { icon: 'chart', label: 'Transakcje rynkowe', value: F.num(s.stats.trades), tone: 'purple' },
    { icon: 'percent', label: 'Najlepsza transakcja', value: s.stats.trades > 0 ? F.moneySigned(s.stats.bestTrade) : '—', tone: 'coral' },
    { icon: 'layers', label: 'Pokolenie', value: `${s.legacy.generation}${s.legacy.boost > 0 ? ` • +${Math.round(s.legacy.boost * 100)}%` : ''}`, tone: 'cyan' },
    { icon: 'banknote', label: 'Aktualny dług', value: d.debtBalance > 0 ? F.money(d.debtBalance) : 'Brak', tone: 'coral' },
    { icon: 'briefcase', label: 'Udane negocjacje', value: `${s.stats.raisesWon || 0} • +${Math.round((d.raiseMult - 1) * 100)}%`, tone: 'green' },
  ];
  const achCards = ACHIEVEMENTS.map((a) => {
    const has = s.achievements.includes(a.id);
    return `
      <div class="achievement ${has ? 'is-unlocked' : 'is-locked'}">
        <span class="ach-icon">${a.icon}</span>
        <div class="ach-body"><b>${a.title}</b><small>${a.desc}</small></div>
        <span class="ach-state">${has ? icon('check') : icon('lock')}</span>
      </div>`;
  }).join('');
  return `
  <div class="page page-kronika">
    <header class="page-head">
      <div>
        <p class="eyebrow">Kronika</p>
        <h1 class="page-title">Twoja historia w liczbach</h1>
        <p class="page-sub">Każda decyzja zostawia ślad. Przeglądaj osiągnięcia, statystyki i dziennik życia ${esc(firstName(s))}.</p>
      </div>
      <span class="stage-pill">${icon('book')} ${F.ageLabel(E.getAge(s))} życia</span>
    </header>

    <div class="chronicle-stats">
      ${statCards.map((c) => `<div class="chron-stat"><span class="sum-ic tone-${c.tone}">${icon(c.icon)}</span><div><small>${c.label}</small><b>${c.value}</b></div></div>`).join('')}
    </div>

    <section class="card achievements-card">
      <div class="card-head">
        <div><p class="eyebrow">Odznaki</p><h3>Osiągnięcia życiowe</h3></div>
        <span class="count-pill">${unlocked} / ${ACHIEVEMENTS.length}</span>
      </div>
      <div class="progress ach-progress"><i style="width:${(unlocked / ACHIEVEMENTS.length * 100).toFixed(1)}%"></i></div>
      <div class="achievements-grid">${achCards}</div>
    </section>

    <section class="card timeline-card">
      <div class="card-head">
        <div><p class="eyebrow">Dziennik</p><h3>Kronika życia</h3></div>
        <span class="count-pill">${s.log.length} ${s.log.length === 1 ? 'wpis' : 'wpisów'}</span>
      </div>
      <div class="timeline">
        ${visible.map((l) => `
          <div class="timeline-item type-${l.type}">
            <span class="timeline-ic">${icon(LOG_ICONS[l.type] || 'info')}</span>
            <div class="timeline-body"><p>${esc(l.text)}</p><small>${F.logStamp(l.t)}</small></div>
          </div>`).join('')}
      </div>
      ${logs.length > 9 ? `<button type="button" class="btn btn-ghost btn-full timeline-more" data-action="toggle-log">${ui.showAllLog ? 'Pokaż mniej' : `Pokaż całą kronikę (${logs.length})`}</button>` : ''}
    </section>
  </div>`;
}

function firstName(s) {
  return String(s.profile.name || '').trim().split(/\s+/)[0] || s.profile.name;
}

export function renderView(tab, s, ui) {
  switch (tab) {
    case 'kariera': return viewKariera(s, ui);
    case 'inwestycje': return viewInwestycje(s, ui);
    case 'biznes': return viewBiznes(s, ui);
    case 'styl': return viewStyl(s, ui);
    case 'kronika': return viewKronika(s, ui);
    default: return viewPulpit(s, ui);
  }
}
