// ─────────────────────────────────────────────────────────────
//  ŻYCIORYS — aplikacja: stan, pętla gry, modale, interakcje
// ─────────────────────────────────────────────────────────────
import * as D from './data.js';
import * as E from './engine.js';
import * as F from './format.js';
import { icon } from './icons.js';
import { sparklineSVG, areaChartHTML } from './charts.js';
import * as R from './render.js';

const PENDING_KEY = 'zyciorys_pending_legacy_v1';
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

let state = null;
let gameTimer = null;
let lastFrame = 0;
let saveAcc = 0;
let hiddenAt = null;
let audioCtx = null;
let lastClickSound = 0;

const ui = {
  tab: 'pulpit',
  investTab: 'stock',
  selectedAsset: 'WTE',
  tradeMode: 'buy',
  bizTab: 'firmy',
  depositTerm: 12,
  loanTerm: 12,
  modal: null,
  modalDismissible: true,
  modalOnClose: null,
  currentEventId: null,
  showAllLog: false,
  offlineInfo: null,
  sound: localStorage.getItem(D.SOUND_KEY) !== '0',
  create: { name: 'Alex', avatarId: 'tech', originId: 'student' },
  namePristine: true,
  legacyOffer: null,
  lastMarketTick: -1,
};

// ── Pomocnicze ──────────────────────────────────────────────
const clampPct = (v) => Math.max(0, Math.min(100, Number.isFinite(v) ? v : 0));
const share = (part, total) => (total > 0 ? (part / total) * 100 : 0);
const allocPct = (s, d, key) => {
  const p = R.allocationParts(s, d).find((x) => x.key === key);
  return p ? p.pct : 0;
};
const shortWorth = (v) => {
  if (v >= 1e6) return `${F.nf2.format(v / 1e6)} mln`;
  if (v >= 10000) return `${F.nf0.format(v / 1000)} tys.`;
  return `${F.nf0.format(v)} zł`;
};
const healthStatus = (v) => (v >= 85 ? 'Świetna forma' : v >= 70 ? 'Dobre samopoczucie' : v >= 55 ? 'Trzeba o siebie zadbać' : v >= 40 ? 'Osłabienie — czas na zmiany' : 'Zaniedbane zdrowie');
const happyStatus = (v) => (v >= 85 ? 'Pełnia radości' : v >= 70 ? 'Uśmiechnięta codzienność' : v >= 55 ? 'Całkiem nieźle' : v >= 40 ? 'Szara rutyna' : 'Potrzebujesz oddechu');

function readSave() {
  try {
    const raw = localStorage.getItem(D.SAVE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function readPendingLegacy() {
  try {
    const raw = localStorage.getItem(PENDING_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function saveGame() {
  if (!state) return;
  try {
    state.lastSeen = Date.now();
    localStorage.setItem(D.SAVE_KEY, JSON.stringify(state));
  } catch { /* brak miejsca / prywatny tryb */ }
}

// ── Pętla gry ───────────────────────────────────────────────
function startLoop() {
  stopLoop();
  lastFrame = performance.now();
  saveAcc = 0;
  gameTimer = setInterval(loop, 100);
}
function stopLoop() {
  if (gameTimer) clearInterval(gameTimer);
  gameTimer = null;
}

function loop() {
  if (!state || !state.alive || document.hidden) return;
  const now = performance.now();
  const dt = Math.min(0.5, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  if (dt <= 0) return;
  const res = E.tick(state, dt);
  handleTick(res);
  refreshLive();
  saveAcc += dt;
  if (saveAcc >= 5) {
    saveAcc = 0;
    saveGame();
  }
}

function handleTick(res) {
  if (!res || !state) return;
  if (res.marketTicked) refreshMarketVisuals();
  if (res.unlocked?.length) handleUnlocked(res.unlocked);
  if (res.matured?.length) {
    for (const dep of res.matured) {
      showToast(`Lokata dojrzała: +${F.money(dep.amount * (1 + dep.rate))}`, 'success', { icon: '🏦', title: 'Zysk naliczony' });
    }
    sfx('cash');
    if (ui.tab === 'inwestycje' && ui.investTab === 'savings') renderTab();
  }
  if (res.loanEvents?.length) {
    for (const ev of res.loanEvents) {
      if (ev.type === 'missed') {
        showToast(`Nie starczyło gotówki na ratę. Dług wzrósł o ${F.money(ev.amount)}.`, 'error', { title: 'Zaległa rata', icon: 'info', duration: 4200 });
        sfx('error');
      } else if (ev.type === 'closed') {
        showToast('Ostatnia rata została pobrana. Zobowiązanie zamknięte.', 'success', { title: 'Kredyt spłacony', icon: 'check' });
        sfx('cash');
      }
    }
    if (ui.tab === 'inwestycje' && ui.investTab === 'loans') renderTab();
  }
  if (res.death) {
    saveGame();
    openEndingModal();
    return;
  }
  if (res.eventId && !ui.modal) openEventModal(res.eventId);
}

function startFromLoaded(loaded) {
  state = loaded;
  ui.tab = 'pulpit';
  ui.investTab = 'stock';
  ui.selectedAsset = 'WTE';
  ui.tradeMode = 'buy';
  ui.bizTab = 'firmy';
  ui.depositTerm = 12;
  ui.loanTerm = 12;
  ui.modal = null;
  ui.showAllLog = false;
  $('#app').innerHTML = R.renderShell();
  updateShellActive();
  renderTab();
  startLoop();
  window.scrollTo(0, 0);
  if (state.alive) {
    const elapsed = (Date.now() - (state.lastSeen || Date.now())) / 1000;
    const info = E.applyOffline(state, elapsed);
    if (info && info.reward > 0) {
      ui.offlineInfo = info;
      setTimeout(() => { if (!ui.modal) openOfflineModal(info); }, 420);
    }
    refreshLive();
  } else {
    setTimeout(() => openEndingModal(), 350);
  }
}

function initGame() {
  bindEvents();
  const saved = readSave();
  const loaded = saved ? E.validateLoadedState(saved) : null;
  if (loaded) {
    startFromLoaded(loaded);
    return;
  }
  const pending = readPendingLegacy();
  if (pending) {
    ui.legacyOffer = pending;
    ui.create = { name: '', avatarId: 'tech', originId: 'student' };
    ui.namePristine = false;
  } else {
    ui.create = { name: 'Alex', avatarId: 'tech', originId: 'student' };
    ui.namePristine = true;
  }
  renderCreate();
}

// ── Tworzenie postaci ───────────────────────────────────────
function renderCreate() {
  $('#app').innerHTML = R.renderCreateScreen(ui);
  $('#modal-root').innerHTML = '';
  document.body.classList.remove('modal-open');
  const input = $('#name-input');
  if (input) {
    input.addEventListener('focus', () => {
      if (ui.namePristine && ui.create.name === 'Alex') {
        input.select();
        ui.namePristine = false;
      }
    });
  }
}

function validateName(raw) {
  const v = String(raw || '').trim().replace(/\s+/g, ' ');
  if (v.length < 2) return { error: 'Imię musi mieć co najmniej 2 znaki.' };
  if (v.length > 18) return { error: 'Imię może mieć maksymalnie 18 znaków.' };
  if (!/^[\p{L}][\p{L}\s'-]*$/u.test(v)) return { error: 'Użyj tylko liter, spacji, apostrofu lub myślnika.' };
  return { value: v };
}

function submitCreate(e) {
  if (e) e.preventDefault();
  const input = $('#name-input');
  const errEl = $('#name-error');
  const res = validateName(input ? input.value : '');
  if (res.error) {
    if (errEl) {
      errEl.textContent = res.error;
      errEl.hidden = false;
    }
    if (input) {
      input.closest('.name-field')?.classList.add('has-error');
      input.focus();
    }
    sfx('error');
    return;
  }
  const avatar = D.AVATARS.find((a) => a.id === ui.create.avatarId) || D.AVATARS[0];
  const origin = D.ORIGINS.find((o) => o.id === ui.create.originId) || D.ORIGINS[0];
  state = E.createInitialState({
    name: res.value,
    avatarId: avatar.id,
    originId: origin.id,
    legacy: ui.legacyOffer,
  });
  try { localStorage.removeItem(PENDING_KEY); } catch { /* ignore */ }
  ui.legacyOffer = null;
  ui.tab = 'pulpit';
  ui.selectedAsset = 'WTE';
  ui.investTab = 'stock';
  ui.tradeMode = 'buy';
  ui.loanTerm = 12;
  ui.modal = null;
  ui.showAllLog = false;
  $('#app').innerHTML = R.renderShell();
  updateShellActive();
  renderTab();
  startLoop();
  saveGame();
  refreshLive();
  window.scrollTo(0, 0);
  sfx('achievement');
  const first = res.value.split(/\s+/)[0];
  setTimeout(() => showToast(`Witaj w dorosłości, ${first}! Kliknij „Pracuj”, zdobywaj kwalifikacje i pomnażaj kapitał.`, 'info', { title: 'Nowy rozdział', icon: '🌱', duration: 4200 }), 500);
}

// ── Nawigacja ───────────────────────────────────────────────
function updateShellActive() {
  $$('.nav-item').forEach((btn) => {
    const active = btn.dataset.tab === ui.tab;
    btn.classList.toggle('is-active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
}

function setTab(tab, opts = {}) {
  if (!state) return;
  if (!R.NAV.some((n) => n.id === tab)) tab = 'pulpit';
  if (opts.investTab) {
    ui.investTab = opts.investTab;
    ui.tradeMode = 'buy';
  }
  if (opts.bizTab) ui.bizTab = opts.bizTab;
  if (opts.assetPick && D.ASSET_BY_ID[opts.assetPick]) {
    ui.selectedAsset = opts.assetPick;
    const a = D.ASSET_BY_ID[opts.assetPick];
    ui.investTab = a.type === 'crypto' ? 'crypto' : 'stock';
  }
  const changed = ui.tab !== tab;
  ui.tab = tab;
  if (tab === 'kronika') ui.showAllLog = false;
  updateShellActive();
  renderTab();
  if (changed) window.scrollTo(0, 0);
}

function renderTab() {
  if (!state) return;
  const view = $('#view');
  if (!view) return;
  view.innerHTML = R.renderView(ui.tab, state, ui);
  refreshLive();
  refreshMarketVisuals();
  if (ui.tab === 'inwestycje' && ui.investTab === 'savings') updateDepositPreview();
  if (ui.tab === 'inwestycje' && ui.investTab === 'loans') updateLoanPreview();
}

// ── Bindings: teksty, szerokości, kolory ────────────────────
const LIVE = {};
const WIDTH = {};
const STYLE = {};
const TONE = {};

const selectedAsset = () => D.ASSET_BY_ID[ui.selectedAsset] || D.ASSETS[0];
function selectedPosition(s) {
  const a = selectedAsset();
  const m = s.markets[a.id];
  const held = s.holdings[a.id] || { qty: 0, avgCost: 0 };
  const value = held.qty * m.price;
  const cost = held.qty * held.avgCost;
  return { a, price: m.price, qty: held.qty, avgCost: held.avgCost, value, cost, pl: value - cost };
}

LIVE.avatar = (s) => {
  const av = D.AVATARS.find((a) => a.id === s.profile.avatarId) || D.AVATARS[0];
  return `<span class="avatar-emoji" style="background:${av.bg}">${av.emoji}</span>`;
};
LIVE.jobIcon = (s, d) => `<span class="job-icon-emoji">${d.job.icon}</span>`;
LIVE.profileName = (s) => s.profile.name;
LIVE.sideRole = (s, d) => (s.retired ? `Emeryt • ${d.job.name}` : d.job.name);
LIVE.dateAge = (s) => `${F.dateLabelFull(s.gameTime)} • ${E.getAge(s)} lat`;
LIVE.dateFull = (s) => F.dateLabelFull(s.gameTime);
LIVE.ageShort = (s) => `Wiek ${E.getAge(s)} lat`;
LIVE.stageLabel = (s) => R.stageFor(E.getAge(s), s.retired);

LIVE.cash = (s) => F.money(s.cash);
LIVE.netWorth = (s, d) => F.money(d.netWorth);
LIVE.netWorthShort = (s, d) => shortWorth(d.netWorth);
LIVE.netDeltaPct = (s, d) => F.pct(((d.netWorth - s.stats.initialNetWorth) / Math.max(1, s.stats.initialNetWorth)) * 100);
LIVE.heroInvest = (s, d) => F.money(d.marketValue);
LIVE.heroBiz = (s, d) => F.money(d.businessValue + d.propertyValue);
LIVE.heroSavings = (s, d) => F.money(d.savingsValue + d.depositsValue);
LIVE.netMonthly = (s, d) => `${F.moneySigned(d.netMonthly)} / mies.`;
LIVE.incomeMonthly = (s, d) => F.money(d.incomeMonthly);
LIVE.expenseMonthly = (s, d) => F.money(d.expenseMonthly);
LIVE.expLifestyle = (s, d) => `−${F.money(d.fx.cost)}`;
LIVE.expLiving = (s, d) => `−${F.money(d.livingMonthly)}`;
LIVE.expLoan = (s, d) => `−${F.money(d.loanMonthly)}`;
LIVE.livingMonthly = (s, d) => `${F.money(d.livingMonthly)} / mies.`;
LIVE.debtBalance = (s, d) => F.money(d.debtBalance);
LIVE.netPerSecShort = (s, d) => `${F.moneySigned(d.netMonthly / D.MONTH_SECONDS)}/s`;
LIVE.incSalary = (s, d) => F.money(d.salaryPaid);
LIVE.incBusiness = (s, d) => F.money(d.businessMonthly);
LIVE.incRent = (s, d) => F.money(d.rentMonthly);
LIVE.incInterest = (s, d) => F.money(d.interestMonthly);

LIVE.energyInt = (s) => String(Math.floor(s.energy));
LIVE.energyLabel = (s) => `${Math.round(s.energy)} / 100`;
LIVE.energyHint = (s, d) => `+${F.num(d.energyRegen, 1)} energii na sekundę`;
LIVE.energyRegenLabel = (s, d) => `+${F.num(d.energyRegen, 1)}/s`;
LIVE.clickReward = (s, d) => `+ ${F.money(d.clickReward)}`;
LIVE.workHint = (s) => (s.retired ? `dorabianie • −${D.WORK_ENERGY_COST} energii` : `1 dzień pracy • −${D.WORK_ENERGY_COST} energii`);
LIVE.workLabel = (s) => (s.retired ? 'Dorabiaj' : 'Pracuj');
LIVE.healthLabel = (s) => `${Math.round(s.health)} / 100`;
LIVE.happyLabel = (s) => `${Math.round(s.happiness)} / 100`;
LIVE.healthHint = (s) => healthStatus(s.health);
LIVE.happyHint = (s) => happyStatus(s.happiness);
LIVE.ageBig = (s) => F.ageLabel(E.getAge(s));
LIVE.ageHint = (s) => {
  const age = E.getAge(s);
  if (s.retired) return `Emerytura od ${Math.max(0, age - D.RETIREMENT_AGE)} lat`;
  const left = Math.max(0, D.RETIREMENT_AGE - age);
  return left > 0 ? `Do emerytury: ${left} lat` : 'Czas na decyzję o emeryturze';
};
LIVE.latestNews = (s) => s.news[0]?.text || '';
LIVE.latestNewsMeta = (s) => {
  const n = s.news[0];
  if (!n) return '';
  const a = D.ASSET_BY_ID[n.assetId];
  return `${a ? a.symbol : ''}${n.change ? ` • ${F.pct(n.change * 100)}` : ''}`;
};

// Kariera
LIVE.salaryPaidMonthly = (s, d) => `${F.money(d.salaryPaid)} / mies.`;
LIVE.salaryMonthly = (s, d) => (d.monthlySalary > 0 ? `${F.money(d.monthlySalary)} / mies.` : '—');
LIVE.salaryDetail = (s, d) => (s.retired ? `Emerytura: ${F.money(d.pensionMonthly)} / mies.` : `Produktywność ${Math.round(d.productivity * 100)}%${d.raiseMult > 1 ? ` • negocjacje +${Math.round((d.raiseMult - 1) * 100)}%` : ''} • emerytura ${F.money(d.monthlySalary * 0.45)} / mies.`);
LIVE.raiseBoostLabel = (s, d) => (d.raiseMult > 1 ? `+${Math.round((d.raiseMult - 1) * 100)}%` : '—');
LIVE.raiseHint = (s) => {
  if (s.retired) return 'Emerytura zamknęła temat podwyżek.';
  const ready = s.raiseReadyAt || 0;
  if (s.gameTime < ready) {
    const months = Math.max(1, Math.ceil((ready - s.gameTime) / D.MONTH_SECONDS));
    return `Kolejna rozmowa możliwa za ${months} mies.`;
  }
  return `Szansa na sukces: ${Math.round(E.getRaiseChance(s) * 100)}% • kolejna rozmowa za rok`;
};
LIVE.pensionMonthly = (s, d) => `${F.money(d.pensionMonthly)} / mies.`;
LIVE.productivityLabel = (s, d) => `${Math.round(d.productivity * 100)}%`;
LIVE.jobName = (s, d) => d.job.name;
LIVE.jobStep = (s, d) => `Szczebel ${D.JOBS.findIndex((j) => j.id === s.jobId) + 1} z ${D.JOBS.length}${s.retired ? ' • emerytura' : ''}`;
LIVE.workLevelPill = (s) => (s.retired ? 'Emeryt' : `Poziom ${D.JOBS.findIndex((j) => j.id === s.jobId) + 1}`);

// Inwestycje
LIVE.marketValue = (s, d) => F.money(d.marketValue);
LIVE.marketPL = (s, d) => d.marketValue - d.marketCost;
LIVE.marketPLText = (s, d) => {
  const pl = d.marketValue - d.marketCost;
  if (d.marketCost <= 0) return 'Brak otwartych pozycji';
  return `${F.moneySigned(pl)} (${F.pct((pl / d.marketCost) * 100)})`;
};
LIVE.savingsTotal = (s, d) => F.money(d.savingsValue + d.depositsValue);
LIVE.creditLimit = (s, d) => F.money(E.getCreditLimit(s, d));
LIVE.loanMonthly = (s, d) => `${F.money(d.loanMonthly)} / mies.`;
LIVE.feeRates = (s, d) => `${F.num(d.feeStock * 100, 2)}% / ${F.num(d.feeCrypto * 100, 2)}%`;
LIVE.savingsBalance = (s, d) => F.money(d.savingsValue, 2);
LIVE.savingsInterestMonth = (s, d) => `+${F.money(d.interestMonthly, 2)} / mies.`;

for (const a of D.ASSETS) {
  LIVE[`px-${a.id}`] = (s) => F.price(s.markets[a.id].price);
  LIVE[`ch-${a.id}`] = (s) => F.pct(E.getChangePct(s, a.id));
  TONE[`ch-${a.id}`] = (s) => E.getChangePct(s, a.id);
}
LIVE.selPrice = (s) => {
  const a = selectedAsset();
  return F.price(s.markets[a.id].price);
};
LIVE.selChange = (s) => F.pct(E.getChangePct(s, selectedAsset().id));
TONE.selChange = (s) => E.getChangePct(s, selectedAsset().id);
LIVE.selHigh = (s) => {
  const a = selectedAsset();
  return F.price(E.getAssetRange(s, a.id).high);
};
LIVE.selLow = (s) => {
  const a = selectedAsset();
  return F.price(E.getAssetRange(s, a.id).low);
};
LIVE.selQty = (s) => {
  const p = selectedPosition(s);
  return p.qty > 0 ? `${F.qty(p.qty)} ${p.a.symbol}` : '—';
};
LIVE.selQtyShort = (s) => {
  const p = selectedPosition(s);
  return p.qty > 0 ? `${F.qty(p.qty)} ${p.a.symbol}` : 'Brak pozycji';
};
LIVE.selValue = (s) => {
  const p = selectedPosition(s);
  return p.qty > 0 ? F.money(p.value) : '—';
};
LIVE.selAvg = (s) => {
  const p = selectedPosition(s);
  return p.qty > 0 ? F.price(p.avgCost) : '—';
};
LIVE.selCost = (s) => {
  const p = selectedPosition(s);
  return p.qty > 0 ? F.money(p.cost) : '—';
};
LIVE.selPLText = (s) => {
  const p = selectedPosition(s);
  if (p.qty <= 0) return '—';
  return `${F.moneySigned(p.pl)} (${F.pct(p.cost > 0 ? (p.pl / p.cost) * 100 : 0)})`;
};
TONE.selPLText = (s) => {
  const p = selectedPosition(s);
  return p.qty > 0 ? p.pl : 0;
};

for (const key of ['cash', 'stocks', 'crypto', 'properties', 'business', 'savings']) {
  LIVE[`alloc_${key}_val`] = (s, d) => {
    const p = R.allocationParts(s, d).find((x) => x.key === key);
    return p ? F.money(p.value) : '—';
  };
  LIVE[`alloc_${key}_pct`] = (s, d) => `${F.num(allocPct(s, d, key), 0)}%`;
}

// Biznes
LIVE.businessMonthlyTotal = (s, d) => F.money(d.businessMonthly);
LIVE.businessValueTotal = (s, d) => F.money(d.businessValue);
LIVE.rentMonthlyTotal = (s, d) => F.money(d.rentMonthly);
LIVE.propertiesValueTotal = (s, d) => F.money(d.propertyValue);
LIVE.passiveMonthly = (s, d) => `${F.money(d.businessMonthly + d.rentMonthly)} / mies.`;
LIVE.passivePerSec = (s, d) => `≈ ${F.money((d.businessMonthly + d.rentMonthly) / D.MONTH_SECONDS)} brutto na sekundę`;
LIVE.propIndexGrowth = (s) => F.pct((s.propIndex - 1) * 100, { digits: 1 });
for (const p of D.PROPERTIES) {
  LIVE[`propPrice-${p.id}`] = (s) => F.money(E.getPropertyUnitPrice(s, p));
  LIVE[`propRent-${p.id}`] = (s) => F.money(Math.round(p.rent * s.propIndex));
  LIVE[`propValue-${p.id}`] = (s) => {
    const count = s.properties[p.id] || 0;
    return count > 0 ? F.money(count * E.getPropertyUnitPrice(s, p)) : '—';
  };
  LIVE[`propSell-${p.id}`] = (s) => F.money(Math.round(E.getPropertyUnitPrice(s, p) * 0.97));
}

// Szerokości pasków
WIDTH.energyPct = (s) => s.energy;
WIDTH.healthPct = (s) => s.health;
WIDTH.happyPct = (s) => s.happiness;
WIDTH.agePct = (s) => ((E.getAge(s) - D.START_AGE) / (D.DEATH_AGE - D.START_AGE)) * 100;
WIDTH.incSalaryPct = (s, d) => share(d.salaryPaid, d.incomeMonthly);
WIDTH.incBusinessPct = (s, d) => share(d.businessMonthly, d.incomeMonthly);
WIDTH.incRentPct = (s, d) => share(d.rentMonthly, d.incomeMonthly);
WIDTH.incInterestPct = (s, d) => share(d.interestMonthly, d.incomeMonthly);
WIDTH.expensePct = (s, d) => share(d.expenseMonthly, d.incomeMonthly || Math.max(1, d.expenseMonthly));
WIDTH.expLifestylePct = (s, d) => share(d.fx.cost, d.incomeMonthly || Math.max(1, d.expenseMonthly));
WIDTH.expLivingPct = (s, d) => share(d.livingMonthly, d.incomeMonthly || Math.max(1, d.expenseMonthly));
WIDTH.expLoanPct = (s, d) => share(d.loanMonthly, d.incomeMonthly || Math.max(1, d.expenseMonthly));

// Style
STYLE.donut = (s, d) => R.donutGradient(s, d);

// Tony (kolory dodatnie/ujemne)
TONE.netDeltaPct = (s, d) => d.netWorth - s.stats.initialNetWorth;
TONE.marketPL = (s, d) => d.marketValue - d.marketCost;

function refreshLive() {
  if (!state) return;
  const s = state;
  const d = E.getDerived(s);
  for (const el of $$('[data-live]')) {
    const fn = LIVE[el.dataset.live];
    if (!fn) continue;
    const txt = fn(s, d);
    if (el.textContent !== txt) el.textContent = txt;
  }
  for (const el of $$('[data-live-html]')) {
    const fn = LIVE[el.dataset.liveHtml];
    if (!fn) continue;
    const html = fn(s, d);
    if (el.dataset.cache !== html) {
      el.innerHTML = html;
      el.dataset.cache = html;
    }
  }
  for (const el of $$('[data-live-w]')) {
    const fn = WIDTH[el.dataset.liveW];
    if (!fn) continue;
    el.style.width = `${clampPct(fn(s, d)).toFixed(1)}%`;
  }
  for (const el of $$('[data-live-style]')) {
    const fn = STYLE[el.dataset.liveStyle];
    if (!fn) continue;
    el.style.background = fn(s, d);
  }
  for (const el of $$('[data-tone]')) {
    const fn = TONE[el.dataset.tone];
    if (!fn) continue;
    const v = fn(s, d);
    el.classList.toggle('pos', v > 1e-9);
    el.classList.toggle('neg', v < -1e-9);
  }
  updateDepositsLive(s);
  updateLoansLive(s);
}

function updateDepositsLive(s) {
  for (const el of $$('[data-deposit]')) {
    const dep = s.deposits.find((x) => x.id === el.dataset.deposit);
    if (!dep) continue;
    const p = Math.max(0, Math.min(1, (s.gameTime - dep.startT) / (dep.endT - dep.startT)));
    const bar = el.querySelector('[data-deposit-bar]');
    const left = el.querySelector('[data-deposit-left]');
    if (bar) bar.style.width = `${(p * 100).toFixed(1)}%`;
    if (left) left.textContent = `do wypłaty: ${F.timeLeft(dep.endT - s.gameTime)}`;
  }
}

function updateLoansLive(s) {
  for (const el of $$('[data-loan]')) {
    const loan = (s.loans || []).find((x) => x.id === el.dataset.loan);
    if (!loan) continue;
    const bal = el.querySelector('[data-loan-balance]');
    if (bal) bal.textContent = F.money(loan.balance);
    const bar = el.querySelector('[data-loan-bar]');
    if (bar) {
      const paid = Math.max(0, Math.min(1, 1 - loan.balance / Math.max(1, loan.principal)));
      bar.style.width = `${(paid * 100).toFixed(1)}%`;
    }
    const next = el.querySelector('[data-loan-next]');
    if (next) next.textContent = `następna rata: ${F.dateLabelFull(loan.nextPaymentAt)}`;
    const full = el.querySelector('[data-loan-full]');
    if (full) full.textContent = `Spłać ${F.money(loan.balance)}`;
    const over = el.querySelector('[data-loan-over]');
    if (over) over.textContent = `Nadpłać ${F.money(Math.min(loan.monthlyPayment, loan.balance))}`;
  }
}

// ── Rynek: iskry, wykres, animacje ticków ───────────────────
function refreshMarketVisuals() {
  if (!state) return;
  const s = state;
  for (const el of $$('[data-spark]')) {
    const id = el.dataset.spark;
    const a = D.ASSET_BY_ID[id];
    if (!a) continue;
    const hist = s.markets[id].history.slice(-26);
    const up = E.getChangePct(s, id) >= 0;
    el.innerHTML = sparklineSVG(hist, up ? '#0E9F6E' : '#D5644B', { width: 72, height: 34 });
  }
  if (ui.tab === 'inwestycje' && (ui.investTab === 'stock' || ui.investTab === 'crypto')) {
    const chartEl = $('#price-chart');
    const a = D.ASSET_BY_ID[ui.selectedAsset];
    if (chartEl && a) {
      const hist = s.markets[a.id].history.slice(-64);
      chartEl.innerHTML = areaChartHTML(hist, a.color, (v) => F.price(v, 'axis'), { height: 220, width: 720 });
    }
    if (ui.lastMarketTick !== s.marketTicks) {
      ui.lastMarketTick = s.marketTicks;
      for (const id of [ui.selectedAsset, ...D.ASSETS.map((x) => x.id)]) {
        const m = s.markets[id];
        if (!m) continue;
        const dir = m.price > m.prev ? 'tick-up' : m.price < m.prev ? 'tick-down' : '';
        if (!dir) continue;
        for (const el of $$(`[data-live="px-${id}"]`)) {
          el.classList.remove('tick-up', 'tick-down');
          // wymuś restart animacji
          void el.offsetWidth;
          el.classList.add(dir);
          setTimeout(() => el.classList.remove(dir), 700);
        }
      }
    }
    updateTradeEstimate();
  }
}

function refreshSelectedChart() {
  if (!state) return;
  const chartEl = $('#price-chart');
  const a = D.ASSET_BY_ID[ui.selectedAsset];
  if (!chartEl || !a) return;
  const hist = state.markets[a.id].history.slice(-64);
  chartEl.innerHTML = areaChartHTML(hist, a.color, (v) => F.price(v, 'axis'), { height: 220, width: 720 });
}

// ── Formularze transakcji ───────────────────────────────────
function setText(id, text) {
  const el = document.getElementById(id);
  if (el && el.textContent !== text) el.textContent = text;
}

function updateTradeEstimate() {
  if (!state) return;
  const input = $('#trade-qty');
  if (!input) return;
  const a = selectedAsset();
  const price = state.markets[a.id].price;
  const feeRate = E.getFeeRate(state, a.type);
  const mode = ui.tradeMode;
  const held = state.holdings[a.id]?.qty || 0;
  const raw = String(input.value).trim().replace(',', '.');
  const qty = raw === '' ? NaN : Number(raw);
  const valid = Number.isFinite(qty) && qty > 0;
  const gross = valid ? qty * price : 0;
  const fee = gross * feeRate;
  const total = mode === 'buy' ? gross + fee : gross - fee;
  let error = '';
  if (valid) {
    if (mode === 'buy' && total > state.cash + 1e-6) error = `Brakuje ${F.money(total - state.cash)} gotówki.`;
    if (mode === 'sell' && qty > held + 1e-9) error = held > 0 ? `Masz tylko ${F.qty(held)} ${a.symbol}.` : `Nie masz ${a.symbol} na sprzedaż.`;
  }
  const maxQty = mode === 'buy' ? state.cash / (price * (1 + feeRate)) : held;
  const hint = $('#trade-max-hint');
  if (hint) hint.textContent = maxQty > 0.00005 ? `Maks. ${F.qty(Math.floor(maxQty * 10000) / 10000)} ${a.symbol}` : 'Brak środków';
  setText('trade-gross', valid ? F.money(gross, 2) : '—');
  setText('trade-fee', valid ? F.money(fee, 2) : '—');
  setText('trade-total', valid ? F.money(total, 2) : '—');
  const errEl = $('#trade-error');
  if (errEl) {
    if (errEl.textContent !== error) errEl.textContent = error;
    errEl.hidden = !error;
  }
  const btn = $('#trade-submit');
  if (btn) btn.disabled = !valid || Boolean(error);
}

function applyTradeQuick(frac) {
  if (!state) return;
  const input = $('#trade-qty');
  if (!input) return;
  const a = selectedAsset();
  const price = state.markets[a.id].price;
  const feeRate = E.getFeeRate(state, a.type);
  const held = state.holdings[a.id]?.qty || 0;
  let target = 0;
  if (ui.tradeMode === 'buy') {
    const maxQty = state.cash / (price * (1 + feeRate));
    target = Math.floor(maxQty * frac * 10000) / 10000;
  } else {
    target = frac >= 1 ? held : Math.floor(held * frac * 10000) / 10000;
  }
  if (target > 0) input.value = String(target);
  else input.value = '';
  updateTradeEstimate();
  input.focus();
  sfx('click');
}

function submitTrade() {
  if (!state) return;
  const input = $('#trade-qty');
  const btn = $('#trade-submit');
  if (!input || btn?.disabled) return;
  const res = E.trade(state, ui.selectedAsset, ui.tradeMode, input.value);
  if (!res.ok) {
    showToast(res.error, 'error');
    sfx('error');
    updateTradeEstimate();
    return;
  }
  handleResult(res, { emoji: res.profit !== undefined && res.profit < 0 ? '📉' : '📈', sound: 'cash' });
  renderTab();
  saveGame();
}

function updateDepositPreview() {
  const el = $('#deposit-preview');
  if (!el) return;
  const term = D.DEPOSIT_TERMS.find((t) => t.months === ui.depositTerm) || D.DEPOSIT_TERMS[1];
  const input = $('#deposit-amount');
  const raw = input ? String(input.value).trim().replace(',', '.') : '';
  const amount = raw === '' ? NaN : Number(raw);
  if (!Number.isFinite(amount) || amount <= 0) {
    el.innerHTML = `Wpisz kwotę, aby zobaczyć zysk. Minimalna lokata to <b>100 zł</b>.`;
    return;
  }
  if (amount < 100) {
    el.innerHTML = `Minimalna kwota lokaty to <b>100 zł</b>.`;
    return;
  }
  const profit = amount * term.rate;
  el.innerHTML = `Po ${term.label}: odbierzesz <b>${F.money(amount + profit)}</b> <span class="pos">(zysk +${F.money(profit)})</span>`;
}

function updateLoanPreview() {
  if (!state) return;
  const el = $('#loan-preview');
  if (!el) return;
  const limit = E.getCreditLimit(state);
  const term = D.LOAN_TERMS.find((t) => t.months === ui.loanTerm) || D.LOAN_TERMS[0];
  const input = $('#loan-amount');
  const raw = input ? String(input.value).trim().replace(/\s/g, '').replace(',', '.') : '';
  const amount = raw === '' ? NaN : Number(raw);
  const btn = $('#loan-submit');
  if (!Number.isFinite(amount) || amount <= 0) {
    el.innerHTML = `Wpisz kwotę, aby zobaczyć ratę. Twój limit: <b>${F.money(limit)}</b>. Minimalny kredyt to <b>1 000 zł</b>.`;
    if (btn) btn.disabled = true;
    return;
  }
  let error = '';
  if (amount < 1000) error = 'Minimalna kwota kredytu to 1 000 zł.';
  else if (amount > limit + 1e-6) error = limit > 0 ? `Przekraczasz limit kredytowy (${F.money(limit)}).` : 'Nie masz jeszcze zdolności kredytowej.';
  if (error) {
    el.innerHTML = `<span class="neg">${error}</span> • Limit: <b>${F.money(limit)}</b>`;
  } else {
    const q = E.getLoanQuote(amount, ui.loanTerm);
    el.innerHTML = `Rata: <b>${F.money(q.monthlyPayment)} / mies.</b> przez ${term.label} • odsetki łącznie <b>${F.money(q.totalInterest)}</b> • oddasz <b>${F.money(q.totalRepay)}</b>`;
  }
  if (btn) btn.disabled = Boolean(error);
}

function applySavingsQuick(pct) {
  if (!state) return;
  const input = $('#savings-amount');
  if (!input) return;
  const value = Math.floor(state.cash * pct);
  input.value = value > 0 ? String(value) : '';
  input.focus();
  sfx('click');
}

// ── Modale ──────────────────────────────────────────────────
function openModal({ type, html, dismissible = true, label = '', onClose = null }) {
  const root = $('#modal-root');
  if (!root) return;
  ui.modal = type;
  ui.modalDismissible = dismissible;
  ui.modalOnClose = onClose;
  root.innerHTML = `<div class="modal-backdrop" data-backdrop="1" data-dismissible="${dismissible ? '1' : '0'}"><div class="modal modal-${type}" role="dialog" aria-modal="true" aria-label="${F.escapeHTML(label)}">${html}</div></div>`;
  document.body.classList.add('modal-open');
  const backdrop = root.firstElementChild;
  requestAnimationFrame(() => backdrop.classList.add('is-open'));
  const focusEl = root.querySelector('[data-autofocus]') || root.querySelector('button:not([disabled]), input, [tabindex]');
  if (focusEl) setTimeout(() => { try { focusEl.focus({ preventScroll: true }); } catch { /* ignore */ } }, 50);
}

function closeModal(force = false) {
  if (!ui.modal) return;
  if (!force && !ui.modalDismissible) return;
  const cb = ui.modalOnClose;
  ui.modal = null;
  ui.modalDismissible = true;
  ui.modalOnClose = null;
  const root = $('#modal-root');
  if (root) root.innerHTML = '';
  document.body.classList.remove('modal-open');
  if (typeof cb === 'function') cb();
  if (state && state.alive && state.pendingEvent && !ui.modal) {
    setTimeout(() => {
      if (state && state.alive && state.pendingEvent && !ui.modal) openEventModal(state.pendingEvent);
    }, 420);
  }
}

function openHelpModal() {
  const steps = D.HELP_STEPS.map((st, i) => `
    <div class="help-step">
      <span class="help-num">${i + 1}</span>
      <div><b>${st.icon} ${st.title}</b><p>${st.text}</p></div>
    </div>`).join('');
  openModal({
    type: 'help', dismissible: true, label: 'Jak grać',
    html: `
      <div class="modal-head">
        <div><span class="event-tag">${icon('help')} Pomoc</span><h2 class="modal-title">Twój plan na życie</h2></div>
        <button type="button" class="icon-btn modal-close" data-action="close-modal" aria-label="Zamknij">${icon('x')}</button>
      </div>
      <div class="help-list">${steps}</div>
      <div class="help-tip">${icon('info')}<span>Gra zapisuje się automatycznie. Gdy Cię nie ma, postać się nie starzeje, a pasywny dochód nalicza się do 2 godzin nieobecności (50% tempa).</span></div>
      <button type="button" class="btn btn-primary btn-lg btn-full" data-action="close-modal" data-autofocus>Rozumiem, do dzieła! ${icon('arrowRight')}</button>`,
  });
}

function openSettingsModal() {
  openModal({
    type: 'settings', dismissible: true, label: 'Ustawienia',
    html: `
      <div class="modal-head">
        <div><span class="event-tag">${icon('settings')} Ustawienia</span><h2 class="modal-title">Dopasuj grę</h2></div>
        <button type="button" class="icon-btn modal-close" data-action="close-modal" aria-label="Zamknij">${icon('x')}</button>
      </div>
      <div class="settings-list">
        <div class="settings-row">
          <span class="settings-ic">🔊</span>
          <div class="settings-text"><b>Dźwięki gry</b><small>Delikatne kliknięcia i powiadomienia</small></div>
          <button type="button" class="toggle ${ui.sound ? 'is-on' : ''}" data-action="toggle-sound" role="switch" aria-checked="${ui.sound}" aria-label="Dźwięki">${'<i></i>'}</button>
        </div>
        <div class="settings-row">
          <span class="settings-ic">💾</span>
          <div class="settings-text"><b>Autozapis</b><small>Postęp zapisuje się w tej przeglądarce co kilka sekund.</small></div>
          <span class="badge-ok">Włączony</span>
        </div>
        <div class="settings-row danger">
          <span class="settings-ic">🔄</span>
          <div class="settings-text"><b>Nowa gra</b><small>Usuwa obecną postać, majątek i dziedzictwo.</small></div>
          <button type="button" class="btn btn-ghost-danger btn-sm" data-action="reset-game">Zacznij od nowa</button>
        </div>
      </div>
      <button type="button" class="btn btn-dark btn-lg btn-full" data-action="close-modal" data-autofocus>Wróć do gry</button>`,
  });
}

function openResetConfirm() {
  openModal({
    type: 'settings', dismissible: true, label: 'Potwierdź nową grę',
    html: `
      <div class="confirm-box">
        <div class="result-icon warn">⚠️</div>
        <h2 class="modal-title">Zaczynamy od nowa?</h2>
        <p class="event-text">Cała historia postaci, majątek, firmy, inwestycje i odznaki zostaną trwale usunięte. Tej operacji nie można cofnąć.</p>
        <div class="confirm-actions">
          <button type="button" class="btn btn-ghost" data-action="reset-cancel" data-autofocus>Zostaw moją postać</button>
          <button type="button" class="btn btn-danger" data-action="reset-confirm">Tak, usuń i zacznij od nowa</button>
        </div>
      </div>`,
  });
}

function openOfflineModal(info) {
  if (!state) return;
  const cappedNote = info.seconds > info.capped ? ' (limit 2 godzin)' : '';
  openModal({
    type: 'offline', dismissible: true, label: 'Pasywny dochód',
    html: `
      <div class="event-modal offline-modal">
        <div class="result-icon moon">🌙</div>
        <span class="event-tag">${icon('sparkles')} Pasywny dochód</span>
        <h2 class="modal-title">Dobrze Cię widzieć!</h2>
        <p class="event-text">Nie było Cię ${F.timeLeft(info.seconds)}${cappedNote}. Twoja postać odpoczywała, a pasywne źródła dochodu pracowały na pół gwizdka.</p>
        <div class="offline-reward">
          <small>Dopisało się do gotówki</small>
          <b>+${F.money(info.reward)}</b>
          <span>≈ ${F.money(info.ratePerSec)} / s • rozliczono ${F.timeLeft(info.capped)}</span>
        </div>
        <button type="button" class="btn btn-primary btn-lg btn-full" data-action="close-modal" data-autofocus>Odbierz i wróć do gry ${icon('arrowRight')}</button>
      </div>`,
  });
}

function openEndingModal() {
  if (!state || !state.ending) return;
  const e = state.ending;
  const leg = e.legacy || E.getLegacyOffer(state);
  const unlocked = state.achievements.length;
  openModal({
    type: 'ending', dismissible: false, label: 'Koniec życia',
    html: `
      <div class="ending-modal">
        <div class="ending-top"><span class="event-tag">${icon('sparkles')} Koniec epoki</span><span class="ending-gen">Pokolenie ${e.generation}</span></div>
        <div class="result-icon">🕊️</div>
        <h2 class="modal-title">${escName(state.profile.name)} — życie dobiegło końca</h2>
        <p class="event-text">Kronika zamyka ten rozdział w wieku ${e.age} lat. To, co zostało zbudowane, przetrwa dalej.</p>
        <div class="ending-stats">
          <div><small>Majątek netto</small><b>${F.money(e.netWorth)}</b></div>
          <div><small>Łącznie zarobione</small><b>${F.money(e.earned)}</b></div>
          <div><small>Zdobyte odznaki</small><b>${unlocked} / ${D.ACHIEVEMENTS.length}</b></div>
          <div><small>Przeżyte lata</small><b>${e.age}</b></div>
        </div>
        <div class="legacy-box">
          <span class="legacy-ic">${icon('sprout')}</span>
          <div>
            <b>Dziedzictwo dla kolejnego pokolenia</b>
            <p>Start z <strong>${F.money(leg.inherit)}</strong> spadku oraz stały bonus <strong>+${Math.round(leg.boost * 100)}%</strong> do wszystkich dochodów.</p>
          </div>
        </div>
        <button type="button" class="btn btn-primary btn-lg btn-full" data-action="new-generation" data-autofocus>Rozpocznij kolejne pokolenie ${icon('arrowRight')}</button>
      </div>`,
  });
}

function escName(name) {
  return F.escapeHTML(String(name || '').split(/\s+/)[0] || name);
}

function startNextGeneration() {
  if (!state) return;
  const offer = state.ending?.legacy || E.getLegacyOffer(state);
  const prevAvatar = state.profile.avatarId;
  try {
    localStorage.removeItem(D.SAVE_KEY);
    localStorage.setItem(PENDING_KEY, JSON.stringify({ ...offer, avatarId: prevAvatar }));
  } catch { /* ignore */ }
  stopLoop();
  state = null;
  ui.modal = null;
  ui.modalDismissible = true;
  ui.modalOnClose = null;
  ui.currentEventId = null;
  const root = $('#modal-root');
  if (root) root.innerHTML = '';
  document.body.classList.remove('modal-open');
  ui.legacyOffer = offer;
  ui.create = { name: '', avatarId: prevAvatar, originId: 'student' };
  ui.namePristine = false;
  renderCreate();
}

function openEventModal(eventId) {
  if (!state || ui.modal) return;
  const ev = D.EVENTS.find((x) => x.id === eventId);
  if (!ev) return;
  ui.currentEventId = ev.id;
  let firstEnabled = true;
  const choices = ev.choices.map((c, i) => {
    const ok = !c.requires || c.requires(state);
    const auto = ok && firstEnabled;
    if (auto) firstEnabled = false;
    return `
      <button type="button" class="choice-btn" data-event-choice="${i}" ${ok ? '' : 'disabled'} ${auto ? 'data-autofocus' : ''}>
        <span class="choice-num">${i + 1}</span>
        <span class="choice-main"><b>${F.escapeHTML(c.label)}</b><small>${ok ? F.escapeHTML(c.hint || '') : 'Brak wystarczających środków'}</small></span>
        <span class="choice-arrow">${icon(ok ? 'arrowRight' : 'lock')}</span>
      </button>`;
  }).join('');
  openModal({
    type: 'event', dismissible: false, label: ev.title,
    html: `
      <div class="event-modal">
        <div class="event-top"><span class="event-tag">${icon('sparkles')} ${F.escapeHTML(ev.tag || 'Wydarzenie')}</span><span class="event-step">${ev.special ? 'Przełom w życiu' : 'Wydarzenie z życia'}</span></div>
        <div class="event-icon">${ev.icon}</div>
        <h2 class="modal-title">${F.escapeHTML(ev.title)}</h2>
        <p class="event-text">${F.escapeHTML(ev.text)}</p>
        <div class="choice-list">${choices}</div>
      </div>`,
  });
}

function resolveEventClick(index) {
  if (!state || !ui.currentEventId) return;
  const ev = D.EVENTS.find((x) => x.id === ui.currentEventId);
  const res = E.resolveEventChoice(state, ui.currentEventId, index);
  if (!res.ok) {
    showToast(res.error, 'error');
    sfx('error');
    return;
  }
  handleUnlocked(res.unlocked || []);
  sfx(res.outcome.type === 'money' ? 'cash' : 'achievement');
  saveGame();
  refreshLive();
  openModal({
    type: 'event-result', dismissible: true, label: 'Wynik wydarzenia',
    onClose: () => {
      ui.currentEventId = null;
      if (state) {
        renderTab();
        saveGame();
      }
    },
    html: `
      <div class="event-modal event-result">
        <div class="event-result-ic">${ev.icon}</div>
        <span class="event-tag">${F.escapeHTML(ev.title)}</span>
        <h2 class="modal-title">Co się stało?</h2>
        <p class="event-text">${F.escapeHTML(res.outcome.text)}</p>
        <button type="button" class="btn btn-primary btn-lg btn-full" data-action="close-modal" data-autofocus>Kontynuuj ${icon('arrowRight')}</button>
      </div>`,
  });
}

// ── Powiadomienia, dźwięki, efekty ──────────────────────────
function showToast(text, type = 'info', options = {}) {
  const root = $('#toasts');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  let leading;
  if (options.emoji) leading = `<span class="toast-emoji">${options.emoji}</span>`;
  else {
    const icName = options.icon || (type === 'success' ? 'check' : type === 'error' ? 'info' : type === 'achievement' ? 'trophy' : 'sparkles');
    leading = `<span class="toast-svg">${icon(icName)}</span>`;
  }
  el.innerHTML = `${leading}<div class="toast-body">${options.title ? `<b>${F.escapeHTML(options.title)}</b>` : ''}<span>${F.escapeHTML(text)}</span></div>`;
  root.appendChild(el);
  while (root.children.length > 4) root.firstElementChild.remove();
  const life = options.duration || 3400;
  setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 280);
  }, life);
}

function handleUnlocked(list) {
  if (!list || !list.length) return;
  list.forEach((ach, i) => {
    setTimeout(() => {
      showToast(`${ach.title} — ${ach.desc}`, 'achievement', { title: 'Nowa odznaka', emoji: ach.icon, duration: 4800 });
    }, 150 + i * 650);
  });
  sfx('achievement');
}

function handleResult(res, opts = {}) {
  if (!res) return false;
  if (!res.ok) {
    if (res.error) {
      showToast(res.error, 'error');
      sfx('error');
    }
    return false;
  }
  if (opts.toast !== false && res.message) {
    showToast(res.message, opts.type || 'success', { emoji: opts.emoji, duration: 3000 });
    sfx(opts.sound || 'success');
  }
  if (res.unlocked?.length) handleUnlocked(res.unlocked);
  return true;
}

function spawnFloater(anchor, amount) {
  const layer = $('#fx-root');
  if (!layer || !anchor) return;
  const r = anchor.getBoundingClientRect();
  const el = document.createElement('span');
  el.className = 'floater';
  el.textContent = `+${F.money(amount)}`;
  const inTopbar = Boolean(anchor.closest('.topbar'));
  el.style.left = `${r.left + r.width / 2}px`;
  el.style.top = `${inTopbar ? r.bottom - 4 : r.top + r.height * 0.28}px`;
  if (inTopbar) el.classList.add('floater-down');
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1050);
}

function pulseElement(el) {
  if (!el) return;
  el.classList.remove('is-pressed');
  void el.offsetWidth;
  el.classList.add('is-pressed');
  setTimeout(() => el.classList.remove('is-pressed'), 220);
}

function sfx(kind) {
  if (!ui.sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const tone = (freq, start, dur, type = 'sine', vol = 0.04, endFreq) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + start);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + start + dur);
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(vol, now + start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.03);
    };
    if (kind === 'click') {
      const t = performance.now();
      if (t - lastClickSound < 45) return;
      lastClickSound = t;
      tone(620, 0, 0.055, 'triangle', 0.032, 760);
    } else if (kind === 'success') {
      tone(523, 0, 0.09, 'sine', 0.04);
      tone(784, 0.07, 0.12, 'sine', 0.04);
    } else if (kind === 'cash') {
      tone(1040, 0, 0.07, 'sine', 0.034);
      tone(1480, 0.055, 0.1, 'sine', 0.03);
    } else if (kind === 'error') {
      tone(190, 0, 0.14, 'sawtooth', 0.022, 120);
    } else if (kind === 'achievement') {
      tone(523, 0, 0.1, 'triangle', 0.04);
      tone(659, 0.09, 0.1, 'triangle', 0.04);
      tone(784, 0.18, 0.16, 'triangle', 0.045);
    }
  } catch { /* audio niedostępne */ }
}

// ── Akcje i interakcje ──────────────────────────────────────
function parseAmount(sel) {
  const el = $(sel);
  if (!el) return NaN;
  const raw = String(el.value).trim().replace(/\s/g, '').replace(',', '.');
  if (raw === '') return NaN;
  return Number(raw);
}

function doWork(anchor) {
  if (!state) return;
  const res = E.workClick(state);
  if (!res.ok) {
    showToast(res.error, 'error');
    sfx('error');
    return;
  }
  spawnFloater(anchor, res.reward);
  pulseElement(anchor);
  sfx('click');
  if (res.unlocked?.length) handleUnlocked(res.unlocked);
  refreshLive();
}

function refreshAfterAction() {
  renderTab();
  saveGame();
}

function resetGame() {
  stopLoop();
  try {
    localStorage.removeItem(D.SAVE_KEY);
    localStorage.removeItem(PENDING_KEY);
  } catch { /* ignore */ }
  state = null;
  hiddenAt = null;
  ui.modal = null;
  ui.modalDismissible = true;
  ui.modalOnClose = null;
  ui.currentEventId = null;
  ui.legacyOffer = null;
  ui.offlineInfo = null;
  ui.tab = 'pulpit';
  ui.loanTerm = 12;
  ui.create = { name: '', avatarId: 'tech', originId: 'student' };
  ui.namePristine = false;
  const root = $('#modal-root');
  if (root) root.innerHTML = '';
  document.body.classList.remove('modal-open');
  renderCreate();
  sfx('click');
}

function toggleSound(btn) {
  ui.sound = !ui.sound;
  try { localStorage.setItem(D.SOUND_KEY, ui.sound ? '1' : '0'); } catch { /* ignore */ }
  if (btn) {
    btn.classList.toggle('is-on', ui.sound);
    btn.setAttribute('aria-checked', String(ui.sound));
  }
  if (ui.sound) sfx('click');
  showToast(ui.sound ? 'Dźwięki włączone.' : 'Dźwięki wyłączone.', 'info', { duration: 1800 });
}

function selectCreateChoice(selector, attr, value) {
  ui.create[attr] = value;
  $$(selector).forEach((el) => {
    const active = el.dataset[attr === 'originId' ? 'origin' : 'avatar'] === value;
    el.classList.toggle('is-selected', active);
    el.setAttribute('aria-pressed', String(active));
  });
  sfx('click');
}

function handleAction(action, el, e) {
  if (!action) return;
  switch (action) {
    case 'work': {
      doWork(el);
      break;
    }
    case 'open-help': {
      openHelpModal();
      sfx('click');
      break;
    }
    case 'open-settings': {
      openSettingsModal();
      sfx('click');
      break;
    }
    case 'close-modal': {
      closeModal();
      break;
    }
    case 'toggle-log': {
      ui.showAllLog = !ui.showAllLog;
      renderTab();
      sfx('click');
      break;
    }
    case 'toggle-sound': {
      toggleSound(el);
      break;
    }
    case 'reset-game': {
      openResetConfirm();
      sfx('click');
      break;
    }
    case 'reset-cancel': {
      openSettingsModal();
      sfx('click');
      break;
    }
    case 'reset-confirm': {
      resetGame();
      break;
    }
    case 'new-generation': {
      startNextGeneration();
      break;
    }
    case 'invest-tab': {
      ui.investTab = el.dataset.tabTarget || 'stock';
      ui.tradeMode = 'buy';
      renderTab();
      sfx('click');
      break;
    }
    case 'biz-tab': {
      ui.bizTab = el.dataset.tabTarget || 'firmy';
      renderTab();
      sfx('click');
      break;
    }
    case 'select-asset': {
      if (D.ASSET_BY_ID[el.dataset.asset]) {
        ui.selectedAsset = el.dataset.asset;
        ui.tradeMode = 'buy';
        renderTab();
        sfx('click');
      }
      break;
    }
    case 'trade-mode': {
      ui.tradeMode = el.dataset.mode === 'sell' ? 'sell' : 'buy';
      renderTab();
      sfx('click');
      break;
    }
    case 'trade-quick': {
      applyTradeQuick(Number(el.dataset.quick) || 0);
      break;
    }
    case 'trade-submit': {
      submitTrade();
      break;
    }
    case 'job': {
      if (!state) break;
      const res = E.applyForJob(state, el.dataset.job);
      if (handleResult(res, { emoji: '🎉' })) refreshAfterAction();
      break;
    }
    case 'course': {
      if (!state) break;
      const res = E.buyCourse(state, el.dataset.course);
      if (handleResult(res, { emoji: '🎓' })) refreshAfterAction();
      break;
    }
    case 'retire': {
      if (!state) break;
      const res = E.retire(state);
      if (handleResult(res, { emoji: '🌴' })) refreshAfterAction();
      break;
    }
    case 'savings-quick': {
      applySavingsQuick(Number(el.dataset.pct) || 0);
      break;
    }
    case 'savings-deposit': {
      if (!state) break;
      const res = E.savingsTransfer(state, 'deposit', parseAmount('#savings-amount'));
      if (handleResult(res, { emoji: '🏦' })) {
        const inp = $('#savings-amount');
        if (inp) inp.value = '';
        refreshAfterAction();
      }
      break;
    }
    case 'savings-withdraw': {
      if (!state) break;
      const res = E.savingsTransfer(state, 'withdraw', parseAmount('#savings-amount'));
      if (handleResult(res, { emoji: '💸' })) {
        const inp = $('#savings-amount');
        if (inp) inp.value = '';
        refreshAfterAction();
      }
      break;
    }
    case 'savings-withdraw-all': {
      if (!state) break;
      if (state.savings <= 0) {
        showToast('Konto oszczędnościowe jest puste.', 'error');
        sfx('error');
        break;
      }
      const res = E.savingsTransfer(state, 'withdraw', state.savings);
      if (handleResult(res, { emoji: '💸' })) refreshAfterAction();
      break;
    }
    case 'deposit-term': {
      ui.depositTerm = Number(el.dataset.term) || 12;
      $$('.term-card').forEach((card) => {
        const active = Number(card.dataset.term) === ui.depositTerm;
        card.classList.toggle('is-selected', active);
      });
      updateDepositPreview();
      sfx('click');
      break;
    }
    case 'deposit-quick': {
      if (!state) break;
      const input = $('#deposit-amount');
      if (!input) break;
      const raw = el.dataset.amount;
      const value = raw === 'max' ? Math.floor(state.cash) : Number(raw);
      input.value = value > 0 ? String(value) : '';
      input.focus();
      updateDepositPreview();
      sfx('click');
      break;
    }
    case 'deposit-open': {
      if (!state) break;
      const res = E.openDeposit(state, parseAmount('#deposit-amount'), ui.depositTerm);
      if (handleResult(res, { emoji: '🔒' })) {
        const inp = $('#deposit-amount');
        if (inp) inp.value = '';
        refreshAfterAction();
      }
      break;
    }
    case 'deposit-break': {
      if (!state) break;
      const res = E.breakDeposit(state, el.dataset.id);
      if (handleResult(res, { emoji: '🔓' })) refreshAfterAction();
      break;
    }
    case 'loan-term': {
      ui.loanTerm = Number(el.dataset.term) || 12;
      renderTab();
      updateLoanPreview();
      sfx('click');
      break;
    }
    case 'loan-quick': {
      if (!state) break;
      const input = $('#loan-amount');
      if (!input) break;
      const value = el.dataset.amount === 'max' ? Math.floor(E.getCreditLimit(state)) : Number(el.dataset.amount);
      input.value = value > 0 ? String(value) : '';
      input.focus();
      updateLoanPreview();
      sfx('click');
      break;
    }
    case 'loan-borrow': {
      if (!state) break;
      const res = E.borrowLoan(state, parseAmount('#loan-amount'), ui.loanTerm);
      if (handleResult(res, { emoji: '🏦' })) {
        const inp = $('#loan-amount');
        if (inp) inp.value = '';
        refreshAfterAction();
      }
      break;
    }
    case 'loan-repay-full': {
      if (!state) break;
      const res = E.repayLoan(state, el.dataset.id, Number.MAX_SAFE_INTEGER);
      if (handleResult(res, { emoji: '🧾' })) refreshAfterAction();
      break;
    }
    case 'loan-overpay': {
      if (!state) break;
      const loan = (state.loans || []).find((l) => l.id === el.dataset.id);
      if (!loan) break;
      const res = E.repayLoan(state, el.dataset.id, Math.min(loan.monthlyPayment, loan.balance));
      if (handleResult(res, { emoji: '💸' })) refreshAfterAction();
      break;
    }
    case 'negotiate-raise': {
      if (!state) break;
      const res = E.negotiateRaise(state);
      if (handleResult(res, { emoji: res.success ? '📈' : '😬', type: res.success ? 'success' : 'info', sound: res.success ? 'success' : 'error' })) refreshAfterAction();
      break;
    }
    case 'buy-business': {
      if (!state) break;
      const res = E.upgradeBusiness(state, el.dataset.id);
      if (handleResult(res, { emoji: '🏪' })) refreshAfterAction();
      break;
    }
    case 'buy-property': {
      if (!state) break;
      const res = E.buyProperty(state, el.dataset.id);
      if (handleResult(res, { emoji: '🔑' })) refreshAfterAction();
      break;
    }
    case 'sell-property': {
      if (!state) break;
      const res = E.sellProperty(state, el.dataset.id);
      if (handleResult(res, { emoji: '🏠' })) refreshAfterAction();
      break;
    }
    case 'set-housing':
    case 'set-transport': {
      if (!state) break;
      const group = action === 'set-housing' ? 'housing' : 'transport';
      const res = E.setLifestyle(state, group, el.dataset.id);
      if (res.ok && res.silent) break;
      if (handleResult(res, { emoji: '🏡' })) refreshAfterAction();
      break;
    }
    case 'toggle-wellness': {
      if (!state) break;
      const res = E.toggleWellness(state, el.dataset.id);
      if (handleResult(res, { emoji: '🌿' })) refreshAfterAction();
      break;
    }
    default:
      break;
  }
}

function bindEvents() {
  document.addEventListener('click', (e) => {
    const eventChoice = e.target.closest('[data-event-choice]');
    if (eventChoice) {
      if (!eventChoice.disabled) resolveEventClick(Number(eventChoice.dataset.eventChoice));
      return;
    }

    const avatarBtn = e.target.closest('[data-avatar]');
    if (avatarBtn) {
      selectCreateChoice('.avatar-btn', 'avatarId', avatarBtn.dataset.avatar);
      return;
    }

    const originBtn = e.target.closest('[data-origin]');
    if (originBtn) {
      selectCreateChoice('.origin-card', 'originId', originBtn.dataset.origin);
      return;
    }

    if (e.target.matches('[data-backdrop]')) {
      if (e.target.dataset.dismissible === '1') closeModal();
      return;
    }

    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn && state) {
      setTab(tabBtn.dataset.tab);
      sfx('click');
      return;
    }

    const goto = e.target.closest('[data-goto]');
    if (goto && state) {
      setTab(goto.dataset.goto, {
        investTab: goto.dataset.investTab,
        bizTab: goto.dataset.bizTab,
        assetPick: goto.dataset.assetPick,
      });
      sfx('click');
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl) handleAction(actionEl.dataset.action, actionEl, e);
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'create-form') submitCreate(e);
  });

  document.addEventListener('input', (e) => {
    const target = e.target;
    if (target.id === 'name-input') {
      ui.create.name = target.value;
      ui.namePristine = false;
      const count = $('#name-count');
      if (count) count.textContent = `${target.value.length}/18`;
      const err = $('#name-error');
      if (err) err.hidden = true;
      target.closest('.name-field')?.classList.remove('has-error');
    } else if (target.id === 'trade-qty') {
      updateTradeEstimate();
    } else if (target.id === 'deposit-amount') {
      updateDepositPreview();
    } else if (target.id === 'loan-amount') {
      updateLoanPreview();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!ui.modal) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (ui.modal === 'event' && (e.key === '1' || e.key === '2') && !/input|textarea|select/i.test(document.activeElement?.tagName || '')) {
      const btn = $(`[data-event-choice="${Number(e.key) - 1}"]`);
      if (btn && !btn.disabled) {
        e.preventDefault();
        resolveEventClick(Number(e.key) - 1);
      }
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!state) return;
    if (document.hidden) {
      hiddenAt = Date.now();
      saveGame();
      return;
    }
    if (state.alive && hiddenAt) {
      const elapsed = (Date.now() - hiddenAt) / 1000;
      const info = E.applyOffline(state, elapsed);
      if (info && info.reward > 0 && !ui.modal) {
        ui.offlineInfo = info;
        openOfflineModal(info);
      }
      refreshLive();
      saveGame();
    }
    hiddenAt = null;
    lastFrame = performance.now();
  });

  window.addEventListener('beforeunload', () => {
    if (state) saveGame();
  });
  window.addEventListener('pagehide', () => {
    if (state) saveGame();
  });
}

initGame();
