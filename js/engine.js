// ─────────────────────────────────────────────────────────────
//  ŻYCIORYS — silnik gry (ekonomia, rynki, czas, wydarzenia)
// ─────────────────────────────────────────────────────────────
import {
  YEAR_SECONDS, MONTH_SECONDS, MARKET_TICK, HISTORY_LEN, WORK_ENERGY_COST,
  MAX_ENERGY, START_AGE, RETIREMENT_AGE, DEATH_AGE, STOCK_FEE, CRYPTO_FEE,
  SAVINGS_APY, ASSETS, ASSET_BY_ID, COURSES, COURSE_BY_ID, JOBS, JOB_BY_ID,
  BUSINESSES, BUSINESS_BY_ID, PROPERTIES, PROPERTY_BY_ID, HOUSINGS, HOUSING_BY_ID,
  TRANSPORTS, TRANSPORT_BY_ID, WELLNESS, WELLNESS_BY_ID, ORIGINS, EVENTS,
  ACHIEVEMENTS, DEPOSIT_TERMS, BASE_LIVING_COST, INFLATION_RATE, LOAN_TERMS, LOAN_LIMIT_MAX,
} from './data.js';

const ORIGIN_BY_ID = Object.fromEntries(ORIGINS.map((o) => [o.id, o]));
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const randInt = (a, b) => Math.floor(rand(a, b + 1));
let uidCounter = 0;
const uid = () => `d${Date.now().toString(36)}${(uidCounter++).toString(36)}`;

export function fmtZl(n, decimals = 0) {
  return `${new Intl.NumberFormat('pl-PL', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n)} zł`;
}

function randn() {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

// ── Rynek ───────────────────────────────────────────────────
function priceStep(asset, price) {
  const dev = Math.log(asset.anchor / price);
  const mu = asset.drift + 0.006 * dev - 0.5 * asset.vol * asset.vol;
  return price * Math.exp(mu + asset.vol * randn());
}

function initMarket(asset) {
  const pts = [asset.start];
  for (let i = 0; i < HISTORY_LEN; i += 1) pts.push(priceStep(asset, pts[pts.length - 1]));
  const scale = asset.start / pts[pts.length - 1];
  const history = pts.map((p) => p * scale);
  return { price: history[history.length - 1], prev: history[history.length - 2], history };
}

const NEWS_TEMPLATES = {
  stock: {
    up: [
      '{name} zaskakuje lepszymi wynikami. Analitycy podnoszą prognozy.',
      '{name} podpisuje duży kontrakt. Inwestorzy biją brawo.',
      '{name} ogłasza skup akcji. Rynek odbiera to entuzjastycznie.',
      '{name} wchodzi na nowy rynek. Kurs reaguje wzrostem.',
    ],
    down: [
      '{name} rozczarowuje wynikami. Kurs idzie w dół.',
      'Prezes {name} niespodziewanie odchodzi. Rynek w nerwach.',
      '{name} zmaga się z rosnącymi kosztami. Inwestorzy liczą straty.',
      'Urząd regulacyjny przygląda się {name}. To nie podoba się giełdzie.',
    ],
  },
  crypto: {
    up: [
      '{name} zyskuje po doniesieniach o popycie instytucjonalnym.',
      'Wielki fundusz ogłasza zakup {name}. Rynek wpada w euforię.',
      'Nowa aktualizacja sieci {name}. Społeczność wierzy w dalsze wzrosty.',
      '{name} błyszczy w rankingu aktywności wielorybów.',
    ],
    down: [
      '{name} pod presją podaży. Krótkoterminowi gracze realizują zyski.',
      'Regulatorzy zaostrzają ton wobec {name}. Kurs się cofa.',
      'Duży portfel przenosi {name} na giełdę. Rynek wyczuwa podaż.',
      ' spekulanci zamykają pozycje na {name}. Zmienność rośnie.'.trim(),
    ],
  },
};

function runMarketTick(state) {
  const tickedIds = [];
  for (const asset of ASSETS) {
    const m = state.markets[asset.id];
    m.prev = m.price;
    m.price = Math.max(0.0001, priceStep(asset, m.price));
    m.history.push(m.price);
    if (m.history.length > 82) m.history.shift();
    tickedIds.push(asset.id);
  }
  state.marketTicks += 1;

  // Od czasu do czasu rynek dostaje mocniejszy impuls i nagłówek.
  if (Math.random() < 0.075) {
    const asset = ASSETS[randInt(0, ASSETS.length - 1)];
    const m = state.markets[asset.id];
    const up = Math.random() < 0.52;
    const isCrypto = asset.type === 'crypto';
    const magnitude = isCrypto ? rand(0.05, 0.12) : rand(0.025, 0.065);
    const factor = up ? 1 + magnitude : 1 - magnitude;
    m.price = Math.max(0.0001, m.price * factor);
    m.history[m.history.length - 1] = m.price;
    const pool = NEWS_TEMPLATES[asset.type][up ? 'up' : 'down'];
    const text = pool[randInt(0, pool.length - 1)].replace('{name}', asset.name);
    state.news.unshift({ t: state.gameTime, assetId: asset.id, text, up, change: (up ? 1 : -1) * magnitude });
    if (state.news.length > 8) state.news.length = 8;
    if ((!isCrypto && magnitude > 0.045) || (isCrypto && magnitude > 0.085)) {
      addLog(state, 'market', `Nagły ruch na rynku: ${text}`);
    }
  }
  return tickedIds;
}

export function getChangePct(state, assetId, lookback) {
  const asset = ASSET_BY_ID[assetId];
  if (!asset) return 0;
  const h = state.markets[assetId].history;
  const lb = lookback ?? (asset.type === 'crypto' ? 18 : 12);
  const ref = h[Math.max(0, h.length - 1 - lb)];
  return ((h[h.length - 1] - ref) / ref) * 100;
}

export function getAssetRange(state, assetId) {
  const h = state.markets[assetId].history;
  return { high: Math.max(...h), low: Math.min(...h) };
}

// ── Pomocnicze ──────────────────────────────────────────────
export function getOrigin(state) {
  return ORIGIN_BY_ID[state.profile.originId] || ORIGINS[0];
}

export function getLifestyleEffects(state) {
  const housing = HOUSING_BY_ID[state.lifestyle.housing] || HOUSINGS[0];
  const transport = TRANSPORT_BY_ID[state.lifestyle.transport] || TRANSPORTS[0];
  const wellness = state.lifestyle.wellness.map((id) => WELLNESS_BY_ID[id]).filter(Boolean);
  let health = 0;
  let happy = 0;
  let energy = 0;
  let cost = housing.cost + transport.cost;
  for (const item of [housing, transport, ...wellness]) {
    health += item.health || 0;
    happy += item.happy || 0;
    energy += item.energy || 0;
  }
  for (const item of wellness) cost += item.cost;
  return { housing, transport, wellness, health, happy, energy, cost };
}

export function getCourseBoost(state) {
  return state.courses.reduce((sum, id) => sum + (COURSE_BY_ID[id]?.salaryBoost || 0), 0);
}

export function getFeeRate(state, assetType) {
  const base = assetType === 'crypto' ? CRYPTO_FEE : STOCK_FEE;
  const origin = getOrigin(state);
  const course = state.courses.includes('inwestowanie') ? 0.5 : 1;
  return base * origin.feeMult * course;
}

export function getCourseCost(state, course) {
  return Math.round((course.cost * (1 - getOrigin(state).courseDiscount)) / 10) * 10;
}

export function getBusinessUpgradeCost(business, currentLevel) {
  const raw = currentLevel <= 0 ? business.cost : business.cost * Math.pow(1.75, currentLevel);
  return Math.round(raw / 100) * 100;
}

export function getPropertyUnitPrice(state, property) {
  return Math.round((property.cost * state.propIndex) / 100) * 100;
}

export function getLivingMonthly(state) {
  return BASE_LIVING_COST * Math.pow(1 + INFLATION_RATE, state.gameTime / YEAR_SECONDS);
}

export function getLoanQuote(amount, months) {
  const term = LOAN_TERMS.find((t) => t.months === Number(months)) || LOAN_TERMS[0];
  const amt = Math.max(0, Number(amount) || 0);
  const r = term.rate / 12;
  const monthlyPayment = amt > 0 ? (amt * r) / (1 - Math.pow(1 + r, -term.months)) : 0;
  const totalRepay = monthlyPayment * term.months;
  return {
    term,
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalRepay: Math.round(totalRepay * 100) / 100,
    totalInterest: Math.round((totalRepay - amt) * 100) / 100,
  };
}

export function getCreditLimit(state, d = null) {
  const derived = d || getDerived(state);
  const monthlyIncome = derived.salaryPaid + derived.businessMonthly + derived.rentMonthly;
  const assets = state.cash + state.savings + derived.depositsValue + derived.marketValue + derived.businessValue + derived.propertyValue;
  const debt = derived.debtBalance || 0;
  const raw = monthlyIncome * 6 + Math.max(0, assets - debt) * 0.2 - debt;
  return Math.max(0, Math.min(LOAN_LIMIT_MAX, Math.floor(raw / 100) * 100));
}

export function getRaiseChance(state) {
  const d = getDerived(state);
  const jobIdx = JOBS.findIndex((j) => j.id === state.jobId);
  return clamp(0.32 + state.courses.length * 0.05 + (d.productivity - 1) * 0.5 + Math.max(0, jobIdx) * 0.025, 0.2, 0.85);
}

export function getAge(state) {
  return START_AGE + Math.floor(state.gameTime / YEAR_SECONDS);
}

export function getDate(state) {
  const totalMonths = Math.floor(state.gameTime / MONTH_SECONDS);
  return { totalMonths, year: 2026 + Math.floor(totalMonths / 12), month: totalMonths % 12 };
}

export function getLifestyleTargets(state) {
  const fx = getLifestyleEffects(state);
  return {
    health: clamp(62 + fx.health + state.healthMod, 5, 100),
    happy: clamp(55 + fx.happy + state.happyMod, 5, 100),
  };
}

export function getEnergyRegen(state) {
  const fx = getLifestyleEffects(state);
  let regen = 2 + fx.energy + getOrigin(state).energyBonus;
  if (state.health >= 80) regen += 0.3;
  if (state.health < 35) regen -= 0.5;
  return Math.max(1, regen);
}

export function getDerived(state) {
  const origin = getOrigin(state);
  const job = JOB_BY_ID[state.jobId] || JOBS[0];
  const fx = getLifestyleEffects(state);
  const targets = getLifestyleTargets(state);
  const energyRegen = getEnergyRegen(state);

  const productivity = clamp(1 + (state.happiness - 50) * 0.004 + (state.health - 50) * 0.003, 0.7, 1.55);
  const courseBoost = getCourseBoost(state);
  const legacyMult = 1 + (state.legacy?.boost || 0);
  const raiseMult = 1 + (state.raiseBoost || 0);
  const rawSalary = job.salary * (1 + courseBoost) * legacyMult * raiseMult;
  const monthlySalary = state.retired ? 0 : rawSalary * productivity;
  const pensionMonthly = state.retired ? state.pension : 0;
  const salaryPaid = state.retired ? pensionMonthly : monthlySalary;

  let businessMonthly = 0;
  let businessValue = 0;
  let businessCount = 0;
  for (const b of BUSINESSES) {
    const lvl = state.businesses[b.id] || 0;
    businessMonthly += lvl * b.income;
    businessValue += lvl * b.cost;
    if (lvl > 0) businessCount += 1;
  }
  businessMonthly *= legacyMult;

  let rentMonthly = 0;
  let propertyValue = 0;
  let propertyCount = 0;
  for (const p of PROPERTIES) {
    const count = state.properties[p.id] || 0;
    if (count > 0) {
      propertyCount += count;
      propertyValue += count * getPropertyUnitPrice(state, p);
      rentMonthly += count * p.rent * state.propIndex;
    }
  }
  rentMonthly *= legacyMult;

  const savingsRatePerSec = Math.pow(1 + SAVINGS_APY, 1 / YEAR_SECONDS) - 1;
  const savingsInterestPerSec = state.savings * savingsRatePerSec;
  const interestMonthly = savingsInterestPerSec * MONTH_SECONDS;

  const livingMonthly = getLivingMonthly(state);
  let debtBalance = 0;
  let loanMonthly = 0;
  for (const loan of state.loans || []) {
    if (loan.balance <= 0) continue;
    debtBalance += loan.balance;
    loanMonthly += Math.min(loan.monthlyPayment, loan.balance);
  }

  const incomeMonthly = salaryPaid + businessMonthly + rentMonthly + interestMonthly;
  const expenseMonthly = fx.cost + livingMonthly + loanMonthly;
  const netMonthly = incomeMonthly - expenseMonthly;
  const cashFlowPerSec = (salaryPaid + businessMonthly + rentMonthly - fx.cost - livingMonthly) / MONTH_SECONDS;

  let stocksValue = 0;
  let cryptoValue = 0;
  let hasStock = false;
  let hasCrypto = false;
  let marketCost = 0;
  for (const asset of ASSETS) {
    const h = state.holdings[asset.id];
    if (!h || h.qty <= 0) continue;
    const value = h.qty * state.markets[asset.id].price;
    marketCost += h.qty * h.avgCost;
    if (asset.type === 'stock') {
      stocksValue += value;
      hasStock = true;
    } else {
      cryptoValue += value;
      hasCrypto = true;
    }
  }
  const marketValue = stocksValue + cryptoValue;
  const depositsValue = state.deposits.reduce((sum, d) => sum + d.amount, 0);
  const savingsValue = state.savings;
  const netWorth = state.cash + savingsValue + depositsValue + marketValue + businessValue + propertyValue - debtBalance;

  const baseDaily = state.retired ? (pensionMonthly * 0.8) / 20 : monthlySalary / 20;
  const clickReward = Math.max(1, baseDaily * origin.clickMult);

  const feeStock = getFeeRate(state, 'stock');
  const feeCrypto = getFeeRate(state, 'crypto');

  return {
    origin, job, fx, targets, energyRegen, productivity, courseBoost, legacyMult, raiseMult,
    monthlySalary, pensionMonthly, salaryPaid, businessMonthly, businessValue, businessCount,
    rentMonthly, propertyValue, propertyCount, savingsRatePerSec, savingsInterestPerSec,
    interestMonthly, livingMonthly, debtBalance, loanMonthly,
    incomeMonthly, expenseMonthly, netMonthly, cashFlowPerSec,
    stocksValue, cryptoValue, hasStock, hasCrypto, marketValue, marketCost, depositsValue,
    savingsValue, netWorth, clickReward, feeStock, feeCrypto,
  };
}

// ── Nowa gra ────────────────────────────────────────────────
export function createInitialState({ name, avatarId, originId, legacy = null }) {
  const origin = ORIGIN_BY_ID[originId] || ORIGINS[0];
  const inherit = legacy?.inherit || 0;
  const generation = legacy?.generation || 1;
  const boost = legacy?.boost || 0;
  const startingCash = origin.cash + inherit;
  const markets = {};
  for (const asset of ASSETS) markets[asset.id] = initMarket(asset);

  const state = {
    version: 1,
    profile: { name, avatarId: avatarId || 'tech', originId: origin.id },
    alive: true,
    ending: null,
    createdAt: Date.now(),
    lastSeen: Date.now(),
    gameTime: 0,
    cash: startingCash,
    savings: 0,
    deposits: [],
    markets,
    marketTicks: 0,
    marketAcc: 0,
    news: [{ t: 0, assetId: 'WTE', text: 'Nowy tydzień na giełdzie. Inwestorzy szukają okazji.', up: true, change: 0 }],
    holdings: {},
    businesses: Object.fromEntries(BUSINESSES.map((b) => [b.id, 0])),
    properties: Object.fromEntries(PROPERTIES.map((p) => [p.id, 0])),
    loans: [],
    propIndex: 1,
    jobId: 'stazysta',
    raiseBoost: 0,
    raiseReadyAt: 0,
    retired: false,
    retirementOffered: false,
    pension: 0,
    courses: [],
    energy: MAX_ENERGY,
    health: 62,
    happiness: 51,
    healthMod: 0,
    happyMod: 0,
    lifestyle: { housing: 'rodzice', transport: 'komunikacja', wellness: [] },
    stats: {
      totalEarned: 0,
      clicks: 0,
      trades: 0,
      bestTrade: 0,
      peakNetWorth: startingCash,
      initialNetWorth: startingCash,
      loansTaken: 0,
      loansRepaid: 0,
      loansMissed: 0,
      raisesTried: 0,
      raisesWon: 0,
    },
    achievements: [],
    log: [],
    nextEventAt: 24 + rand(0, 8),
    pendingEvent: null,
    recentEvents: [],
    legacy: { generation, boost, inherit },
  };

  addLog(
    state,
    'start',
    generation > 1
      ? `Nowe pokolenie: ${name} rozpoczyna dorosłe życie z ${fmtZl(startingCash)} (w tym ${fmtZl(inherit)} dziedzictwa).`
      : `Nowy rozdział: ${name} rozpoczyna dorosłe życie z ${fmtZl(startingCash)}.`
  );
  if (generation > 1) addLog(state, 'milestone', `Dziedzictwo rodu: ${generation}. pokolenie, dochody +${Math.round(boost * 100)}%.`);
  return state;
}

export function getLegacyOffer(state) {
  const d = getDerived(state);
  return {
    generation: (state.legacy?.generation || 1) + 1,
    boost: Math.min(1, (state.legacy?.boost || 0) + 0.05),
    inherit: Math.min(100000, Math.floor(d.netWorth * 0.02)),
    previousName: state.profile.name,
    previousNetWorth: d.netWorth,
    previousAge: getAge(state),
  };
}

// ── Dziennik ────────────────────────────────────────────────
export function addLog(state, type, text) {
  state.log.push({ t: state.gameTime, type, text });
  if (state.log.length > 90) state.log.splice(0, state.log.length - 90);
}

function checkAchievements(state) {
  const d = getDerived(state);
  const unlocked = [];
  for (const ach of ACHIEVEMENTS) {
    if (state.achievements.includes(ach.id)) continue;
    if (ach.check(state, d)) {
      state.achievements.push(ach.id);
      addLog(state, 'achievement', `Odznaka: ${ach.title}`);
      unlocked.push(ach);
    }
  }
  return unlocked;
}

// ── Pętla gry ───────────────────────────────────────────────
export function tick(state, dt) {
  const result = { unlocked: [], eventId: null, marketTicked: false, death: false, matured: [], retired: false, loanEvents: [] };
  if (!state.alive) return result;

  state.gameTime += dt;

  // Rynek
  state.marketAcc = (state.marketAcc || 0) + dt;
  while (state.marketAcc >= MARKET_TICK) {
    state.marketAcc -= MARKET_TICK;
    runMarketTick(state);
    result.marketTicked = true;
  }

  const d = getDerived(state);

  // Energia
  state.energy = clamp(state.energy + d.energyRegen * dt, 0, MAX_ENERGY);

  // Zdrowie i szczęście dążą do celu
  const drift = Math.min(1, 0.14 * dt);
  state.health += (d.targets.health - state.health) * drift;
  state.happiness += (d.targets.happy - state.happiness) * drift;

  // Pensja, biznesy, najem, wydatki
  state.cash = Math.max(0, state.cash + d.cashFlowPerSec * dt);
  state.stats.totalEarned += ((d.salaryPaid + d.businessMonthly + d.rentMonthly) / MONTH_SECONDS) * dt;

  // Odsetki na koncie oszczędnościowym
  const interest = state.savings * d.savingsRatePerSec * dt;
  if (interest > 0) {
    state.savings += interest;
    state.stats.totalEarned += interest;
  }

  // Wartość nieruchomości rośnie ok. 5,8% w skali roku
  state.propIndex *= Math.exp((0.058 / YEAR_SECONDS) * dt);

  // Dojrzałe lokaty
  if (state.deposits.length) {
    const stillOpen = [];
    for (const dep of state.deposits) {
      if (dep.endT <= state.gameTime) {
        const profit = dep.amount * dep.rate;
        state.cash += dep.amount + profit;
        state.stats.totalEarned += profit;
        result.matured.push(dep);
        addLog(state, 'money', `Lokata dojrzała: ${fmtZl(dep.amount + profit)} wróciło na konto (zysk ${fmtZl(profit)}).`);
      } else {
        stillOpen.push(dep);
      }
    }
    state.deposits = stillOpen;
  }

  // Raty kredytów (rozliczane co miesiąc)
  if (state.loans && state.loans.length) {
    const openLoans = [];
    for (const loan of state.loans) {
      while (loan.balance > 0.5 && loan.nextPaymentAt <= state.gameTime) {
        const due = Math.min(loan.monthlyPayment, loan.balance);
        if (state.cash >= due - 1e-9) {
          state.cash -= due;
          loan.balance -= due;
          if (loan.balance <= 0.5) {
            loan.balance = 0;
            state.stats.loansRepaid += 1;
            addLog(state, 'money', `Kredyt spłacony w całości. Wolny od zobowiązań!`);
            result.loanEvents.push({ type: 'closed' });
            break;
          }
        } else {
          const paid = Math.max(0, state.cash);
          state.cash = 0;
          const shortfall = due - paid;
          loan.balance = loan.balance - paid + shortfall;
          loan.missed = (loan.missed || 0) + 1;
          state.stats.loansMissed += 1;
          state.happyMod = clamp(state.happyMod - 1, -30, 30);
          addLog(state, 'money', `Zaległa rata kredytu (${fmtZl(shortfall)}). Dług wzrósł do ${fmtZl(loan.balance)}.`);
          result.loanEvents.push({ type: 'missed', amount: shortfall, balance: loan.balance });
        }
        loan.nextPaymentAt += MONTH_SECONDS;
      }
      if (loan.balance > 0.5) openLoans.push(loan);
    }
    state.loans = openLoans;
  }

  // Emerytura
  const age = getAge(state);
  if (age >= RETIREMENT_AGE && !state.retired && !state.retirementOffered && !state.pendingEvent && state.alive) {
    state.pendingEvent = 'retirement';
    result.retired = true;
  }

  // Kres życia
  const deathAge = DEATH_AGE + clamp(Math.floor((state.health - 50) / 12), -4, 4);
  if (age >= deathAge) {
    state.alive = false;
    state.pendingEvent = null;
    state.ending = {
      age,
      netWorth: d.netWorth,
      earned: state.stats.totalEarned,
      generation: state.legacy.generation,
      legacy: getLegacyOffer(state),
    };
    addLog(state, 'milestone', `${state.profile.name} żegna się ze światem w wieku ${age} lat. Majątek: ${fmtZl(d.netWorth)}.`);
    result.death = true;
    result.eventId = null;
    result.unlocked = checkAchievements(state);
    return result;
  }

  // Losowe wydarzenie
  if (!state.pendingEvent && state.gameTime >= state.nextEventAt) {
    const ev = pickEvent(state);
    if (ev) state.pendingEvent = ev.id;
    else state.nextEventAt = state.gameTime + 15;
  }
  result.eventId = state.pendingEvent;

  // Szczyty majątku
  const latest = getDerived(state);
  if (latest.netWorth > state.stats.peakNetWorth) state.stats.peakNetWorth = latest.netWorth;

  result.unlocked = checkAchievements(state);
  return result;
}

function pickEvent(state) {
  const all = EVENTS.filter((e) => !e.special && e.weight > 0 && (!e.condition || e.condition(state)));
  if (!all.length) return null;
  const fresh = all.filter((e) => !state.recentEvents.includes(e.id));
  const pool = fresh.length ? fresh : all;
  const total = pool.reduce((sum, e) => sum + e.weight, 0);
  let roll = Math.random() * total;
  for (const e of pool) {
    roll -= e.weight;
    if (roll <= 0) return e;
  }
  return pool[pool.length - 1];
}

// ── Akcje: praca i kariera ──────────────────────────────────
export function workClick(state) {
  if (!state.alive) return { ok: false, error: 'To już koniec tej historii.' };
  if (state.energy < WORK_ENERGY_COST) {
    return { ok: false, code: 'energy', error: 'Brak energii! Odpocznij chwilę — energia wraca z czasem.' };
  }
  const d = getDerived(state);
  state.energy -= WORK_ENERGY_COST;
  state.cash += d.clickReward;
  state.stats.totalEarned += d.clickReward;
  state.stats.clicks += 1;
  const unlocked = checkAchievements(state);
  return { ok: true, reward: d.clickReward, unlocked, retired: state.retired };
}

export function buyCourse(state, courseId) {
  const course = COURSE_BY_ID[courseId];
  if (!course) return { ok: false, error: 'Nie znaleziono kursu.' };
  if (state.courses.includes(courseId)) return { ok: false, error: 'Masz już ten kurs ukończony.' };
  for (const req of course.requires) {
    if (!state.courses.includes(req)) {
      return { ok: false, error: `Najpierw ukończ: ${COURSE_BY_ID[req].name}.` };
    }
  }
  const cost = getCourseCost(state, course);
  if (state.cash < cost) return { ok: false, error: `Potrzebujesz ${fmtZl(cost)}. Brakuje ${fmtZl(cost - state.cash)}.` };
  state.cash -= cost;
  state.courses.push(courseId);
  addLog(state, 'career', `Ukończono: ${course.name} (−${fmtZl(cost)}).`);
  const unlocked = checkAchievements(state);
  return { ok: true, message: `Ukończono: ${course.name}`, unlocked };
}

export function applyForJob(state, jobId) {
  if (state.retired) return { ok: false, error: 'Jesteś na emeryturze. Możesz nadal dorabiać, klikając „Dorabiaj”.' };
  const target = JOB_BY_ID[jobId];
  if (!target) return { ok: false, error: 'Nie znaleziono stanowiska.' };
  const currentIdx = JOBS.findIndex((j) => j.id === state.jobId);
  const targetIdx = JOBS.findIndex((j) => j.id === jobId);
  if (targetIdx <= currentIdx) return { ok: false, error: 'Masz już to stanowisko lub wyższe.' };
  const missing = target.req.filter((r) => !state.courses.includes(r));
  if (missing.length) {
    return { ok: false, error: `Brakuje kwalifikacji: ${missing.map((r) => COURSE_BY_ID[r].name).join(', ')}.` };
  }
  state.jobId = jobId;
  const d = getDerived(state);
  addLog(state, 'career', `Awans! Nowe stanowisko: ${target.name} (${fmtZl(d.monthlySalary)}/mies.).`);
  const unlocked = checkAchievements(state);
  return { ok: true, message: `Awans! ${target.name} — ${fmtZl(d.monthlySalary)}/mies.`, unlocked };
}

export function retire(state) {
  if (state.retired) return { ok: false, error: 'Już jesteś na emeryturze.' };
  const age = getAge(state);
  if (age < RETIREMENT_AGE) return { ok: false, error: `Emerytura dostępna od ${RETIREMENT_AGE}. roku życia.` };
  const d = getDerived(state);
  state.retired = true;
  state.retirementOffered = true;
  state.pension = d.monthlySalary * 0.45;
  state.happyMod = clamp(state.happyMod + 6, -30, 30);
  state.happiness = clamp(state.happiness + 3, 0, 100);
  addLog(state, 'milestone', `Przejście na emeryturę. Emerytura: ${fmtZl(state.pension)}/mies. Czas zwolnić tempo.`);
  const unlocked = checkAchievements(state);
  return { ok: true, message: `Jesteś na emeryturze. Emerytura: ${fmtZl(state.pension)}/mies.`, unlocked };
}

// ── Wydarzenia ──────────────────────────────────────────────
const eventHelpers = {
  rand,
  randInt,
  chance: (p) => Math.random() < p,
  money: (n) => fmtZl(n),
  earn(state, amount) {
    const a = Math.round(amount);
    state.cash += a;
    state.stats.totalEarned += a;
  },
  spend(state, amount) {
    const a = Math.min(amount, Math.max(0, state.cash));
    state.cash -= a;
    return a;
  },
  energy(state, delta) {
    state.energy = clamp(state.energy + delta, 0, MAX_ENERGY);
  },
  health(state, delta) {
    state.healthMod = clamp(state.healthMod + delta, -30, 30);
    state.health = clamp(state.health + delta * 0.4, 0, 100);
  },
  happy(state, delta) {
    state.happyMod = clamp(state.happyMod + delta, -30, 30);
    state.happiness = clamp(state.happiness + delta * 0.4, 0, 100);
  },
  salary(state) {
    return getDerived(state).monthlySalary;
  },
  marketShock(state, pct) {
    for (const asset of ASSETS) {
      const m = state.markets[asset.id];
      if (!m) continue;
      m.prev = m.price;
      m.price = Math.max(0.0001, m.price * (1 + pct));
      m.history[m.history.length - 1] = m.price;
    }
    state.news.unshift({
      t: state.gameTime,
      assetId: 'WTE',
      text: 'Światowe rynki w dół. Inwestorzy szukają bezpiecznej przystani.',
      up: false,
      change: pct,
    });
    if (state.news.length > 8) state.news.length = 8;
  },
};

export function getEvent(eventId) {
  return EVENTS.find((e) => e.id === eventId) || null;
}

export function resolveEventChoice(state, eventId, index) {
  const ev = getEvent(eventId);
  if (!ev) return { ok: false, error: 'Nie znaleziono wydarzenia.' };
  const choice = ev.choices[index];
  if (!choice) return { ok: false, error: 'Wybierz jedną z opcji.' };
  if (choice.requires && !choice.requires(state)) {
    return { ok: false, error: 'Nie masz wystarczających środków na tę opcję.' };
  }

  if (state.pendingEvent === eventId) state.pendingEvent = null;
  state.recentEvents.push(eventId);
  if (state.recentEvents.length > 5) state.recentEvents.shift();
  state.nextEventAt = state.gameTime + 26 + rand(0, 14);

  let outcome;
  if (ev.special && eventId === 'retirement') {
    if (index === 0) {
      const res = retire(state);
      outcome = { text: `Przechodzisz na emeryturę. ${res.message}`, type: 'milestone', unlocked: res.unlocked || [] };
    } else {
      state.retirementOffered = true;
      addLog(state, 'career', 'Zostajesz jeszcze w pracy. Emerytura poczeka.');
      outcome = { text: 'Zostajesz przy sterze. Decyzję o emeryturze możesz podjąć w każdej chwili w zakładce Kariera.', type: 'career' };
    }
    return { ok: true, outcome, event: ev, unlocked: outcome.unlocked || [] };
  }

  const result = choice.resolve(state, eventHelpers) || { text: '', type: 'life' };
  addLog(state, result.type || 'life', `${ev.title}: ${result.text}`);
  const unlocked = checkAchievements(state);
  return { ok: true, outcome: result, event: ev, unlocked };
}

// ── Inwestycje: akcje i krypto ──────────────────────────────
export function trade(state, assetId, side, rawQty) {
  const asset = ASSET_BY_ID[assetId];
  if (!asset) return { ok: false, error: 'Nie znaleziono aktywa.' };
  let qty = Number(rawQty);
  if (!Number.isFinite(qty) || qty <= 0) return { ok: false, error: 'Podaj poprawną liczbę jednostek.' };
  qty = Math.floor(qty * 10000) / 10000;
  if (qty <= 0) return { ok: false, error: 'Minimalna ilość to 0,0001.' };
  const price = state.markets[assetId].price;
  const feeRate = getFeeRate(state, asset.type);
  const held = state.holdings[assetId] || { qty: 0, avgCost: 0 };

  if (side === 'buy') {
    const total = qty * price * (1 + feeRate);
    if (total > state.cash + 1e-6) return { ok: false, error: 'Brakuje gotówki na tę transakcję.' };
    state.cash -= total;
    const newQty = held.qty + qty;
    const newAvg = (held.qty * held.avgCost + total) / newQty;
    state.holdings[assetId] = { qty: newQty, avgCost: newAvg };
    state.stats.trades += 1;
    addLog(state, 'market', `Kupiono ${qty.toLocaleString('pl-PL', { maximumFractionDigits: 4 })} ${asset.symbol} za ${fmtZl(total, 2)}.`);
    const unlocked = checkAchievements(state);
    return { ok: true, message: `Kupiono ${qty.toLocaleString('pl-PL', { maximumFractionDigits: 4 })} ${asset.symbol}`, unlocked };
  }

  if (side === 'sell') {
    if (held.qty + 1e-9 < qty) return { ok: false, error: 'Nie masz tylu jednostek na sprzedaż.' };
    if (qty > held.qty) qty = held.qty;
    const proceeds = qty * price * (1 - feeRate);
    const basis = qty * held.avgCost;
    const profit = proceeds - basis;
    state.cash += proceeds;
    const remaining = held.qty - qty;
    if (remaining <= 0.00005) delete state.holdings[assetId];
    else state.holdings[assetId] = { qty: remaining, avgCost: held.avgCost };
    state.stats.trades += 1;
    if (profit > state.stats.bestTrade) state.stats.bestTrade = profit;
    addLog(state, 'market', `Sprzedano ${qty.toLocaleString('pl-PL', { maximumFractionDigits: 4 })} ${asset.symbol} za ${fmtZl(proceeds, 2)} (${profit >= 0 ? 'zysk' : 'strata'} ${fmtZl(Math.abs(profit), 2)}).`);
    const unlocked = checkAchievements(state);
    return { ok: true, message: `Sprzedano ${qty.toLocaleString('pl-PL', { maximumFractionDigits: 4 })} ${asset.symbol} • ${profit >= 0 ? 'zysk' : 'strata'} ${fmtZl(Math.abs(profit), 2)}`, unlocked, profit };
  }

  return { ok: false, error: 'Nieprawidłowy typ transakcji.' };
}

// ── Oszczędności i lokaty ───────────────────────────────────
export function savingsTransfer(state, direction, rawAmount) {
  const amount = Number(rawAmount);
  if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: 'Podaj poprawną kwotę.' };
  if (direction === 'deposit') {
    if (amount > state.cash + 1e-6) return { ok: false, error: 'Nie masz tyle gotówki.' };
    state.cash -= amount;
    state.savings += amount;
    addLog(state, 'money', `Wpłacono ${fmtZl(amount)} na konto oszczędnościowe.`);
    return { ok: true, message: `Wpłacono ${fmtZl(amount)} na konto oszczędnościowe.`, unlocked: checkAchievements(state) };
  }
  if (direction === 'withdraw') {
    if (amount > state.savings + 1e-6) return { ok: false, error: 'Nie masz tyle na koncie oszczędnościowym.' };
    const part = Math.min(amount, state.savings);
    state.savings -= part;
    state.cash += part;
    addLog(state, 'money', `Wypłacono ${fmtZl(part)} z konta oszczędnościowego.`);
    return { ok: true, message: `Wypłacono ${fmtZl(part)} na gotówkę.`, unlocked: checkAchievements(state) };
  }
  return { ok: false, error: 'Nieprawidłowa operacja.' };
}

export function openDeposit(state, rawAmount, months) {
  const amount = Number(rawAmount);
  const term = DEPOSIT_TERMS.find((t) => t.months === Number(months));
  if (!term) return { ok: false, error: 'Wybierz okres lokaty.' };
  if (!Number.isFinite(amount) || amount < 100) return { ok: false, error: 'Minimalna kwota lokaty to 100 zł.' };
  if (amount > state.cash + 1e-6) return { ok: false, error: 'Nie masz tyle gotówki.' };
  state.cash -= amount;
  const dep = {
    id: uid(),
    amount,
    rate: term.rate,
    months: term.months,
    startT: state.gameTime,
    endT: state.gameTime + term.months * MONTH_SECONDS,
  };
  state.deposits.push(dep);
  addLog(state, 'money', `Założono lokatę ${term.label}: ${fmtZl(amount)} (${term.badge}).`);
  return { ok: true, message: `Lokata założona: ${fmtZl(amount)} na ${term.label}.`, unlocked: checkAchievements(state) };
}

export function breakDeposit(state, depositId) {
  const idx = state.deposits.findIndex((d) => d.id === depositId);
  if (idx === -1) return { ok: false, error: 'Nie znaleziono lokaty.' };
  const dep = state.deposits[idx];
  state.deposits.splice(idx, 1);
  state.cash += dep.amount;
  addLog(state, 'money', `Zerwano lokatę przed terminem: ${fmtZl(dep.amount)} wróciło bez odsetek.`);
  return { ok: true, message: `Zerwano lokatę. Na konto wróciło ${fmtZl(dep.amount)} (bez odsetek).`, unlocked: checkAchievements(state) };
}

// ── Kredyty ─────────────────────────────────────────────────
export function borrowLoan(state, rawAmount, months) {
  const amount = Number(rawAmount);
  const term = LOAN_TERMS.find((t) => t.months === Number(months));
  if (!term) return { ok: false, error: 'Wybierz okres kredytu.' };
  if (!Number.isFinite(amount) || amount < 1000) return { ok: false, error: 'Minimalna kwota kredytu to 1 000 zł.' };
  const d = getDerived(state);
  const limit = getCreditLimit(state, d);
  if (amount > limit + 1e-6) {
    return { ok: false, error: limit > 0 ? `Twój limit kredytowy to ${fmtZl(limit)}.` : 'Nie masz jeszcze zdolności kredytowej.' };
  }
  const quote = getLoanQuote(amount, term.months);
  const loan = {
    id: uid(),
    principal: amount,
    balance: amount,
    rate: term.rate,
    months: term.months,
    termMonths: term.months,
    monthlyPayment: quote.monthlyPayment,
    startT: state.gameTime,
    nextPaymentAt: state.gameTime + MONTH_SECONDS,
    missed: 0,
  };
  state.loans.push(loan);
  state.cash += amount;
  state.stats.loansTaken += 1;
  addLog(state, 'money', `Wzięto kredyt: ${fmtZl(amount)} na ${term.label} (${term.badge}, rata ${fmtZl(quote.monthlyPayment)}/mies.).`);
  const unlocked = checkAchievements(state);
  return {
    ok: true,
    message: `Kredyt ${fmtZl(amount)} na koncie. Rata: ${fmtZl(quote.monthlyPayment)}/mies.`,
    unlocked,
  };
}

export function repayLoan(state, loanId, rawAmount) {
  const loan = state.loans.find((l) => l.id === loanId);
  if (!loan) return { ok: false, error: 'Nie znaleziono kredytu.' };
  let amount = Number(rawAmount);
  if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: 'Podaj poprawną kwotę spłaty.' };
  amount = Math.min(amount, loan.balance);
  amount = Math.round(amount * 100) / 100;
  if (amount <= 0) return { ok: false, error: 'Ten kredyt jest już spłacony.' };
  if (state.cash + 1e-6 < amount) {
    return { ok: false, error: `Brakuje ${fmtZl(amount - state.cash)} gotówki na tę spłatę.` };
  }
  state.cash -= amount;
  loan.balance = Math.round((loan.balance - amount) * 100) / 100;
  const closed = loan.balance <= 0.5;
  if (closed) {
    loan.balance = 0;
    state.loans = state.loans.filter((l) => l.id !== loanId);
    state.stats.loansRepaid += 1;
    addLog(state, 'money', `Spłacono kredyt przed terminem: ${fmtZl(amount)}. Zobowiązanie zamknięte.`);
  } else {
    addLog(state, 'money', `Nadpłacono kredyt: ${fmtZl(amount)}. Pozostało ${fmtZl(loan.balance)}.`);
  }
  const unlocked = checkAchievements(state);
  return {
    ok: true,
    message: closed ? `Kredyt spłacony! Zobowiązanie zamknięte.` : `Nadpłata ${fmtZl(amount)}. Pozostały dług: ${fmtZl(loan.balance)}.`,
    unlocked,
  };
}

// ── Negocjacje podwyżki ─────────────────────────────────────
export function negotiateRaise(state) {
  if (state.retired) return { ok: false, error: 'Na emeryturze nie negocjujesz już pensji.' };
  if (state.gameTime < (state.raiseReadyAt || 0)) {
    const monthsLeft = Math.max(1, Math.ceil(((state.raiseReadyAt || 0) - state.gameTime) / MONTH_SECONDS));
    return { ok: false, error: `Kolejna rozmowa o podwyżkę możliwa za ${monthsLeft} mies.` };
  }
  const chance = getRaiseChance(state);
  state.stats.raisesTried += 1;
  if (Math.random() < chance) {
    const inc = 0.04 + rand(0, 0.05);
    state.raiseBoost = Math.min(0.8, (state.raiseBoost || 0) + inc);
    state.stats.raisesWon += 1;
    state.raiseReadyAt = state.gameTime + YEAR_SECONDS;
    state.happyMod = clamp(state.happyMod + 2, -30, 30);
    const pct = Math.round(inc * 100);
    addLog(state, 'career', `Udana negocjacja podwyżki: +${pct}% do pensji (łącznie +${Math.round(state.raiseBoost * 100)}%).`);
    return {
      ok: true,
      success: true,
      message: `Szef się zgodził! Twoja pensja rośnie o ${pct}%.`,
      unlocked: checkAchievements(state),
    };
  }
  state.raiseReadyAt = state.gameTime + YEAR_SECONDS * 0.5;
  state.happyMod = clamp(state.happyMod - 2, -30, 30);
  addLog(state, 'career', 'Nieudana rozmowa o podwyżkę. Szef prosi o powrót za pół roku.');
  return {
    ok: true,
    success: false,
    message: 'Szef nie był dziś gotowy na podwyżkę. Spróbujesz ponownie za pół roku.',
    unlocked: checkAchievements(state),
  };
}

// ── Biznesy i nieruchomości ─────────────────────────────────
export function upgradeBusiness(state, businessId) {
  const b = BUSINESS_BY_ID[businessId];
  if (!b) return { ok: false, error: 'Nie znaleziono biznesu.' };
  const level = state.businesses[b.id] || 0;
  const missing = b.req.filter((r) => !state.courses.includes(r));
  if (level === 0 && missing.length) {
    return { ok: false, error: `Wymagane kwalifikacje: ${missing.map((r) => COURSE_BY_ID[r].name).join(', ')}.` };
  }
  const cost = getBusinessUpgradeCost(b, level);
  if (state.cash < cost) return { ok: false, error: `Potrzebujesz ${fmtZl(cost)}. Brakuje ${fmtZl(cost - state.cash)}.` };
  state.cash -= cost;
  state.businesses[b.id] = level + 1;
  const newLevel = level + 1;
  const d = getDerived(state);
  addLog(state, 'money', level === 0
    ? `Kupiono biznes: ${b.name} (−${fmtZl(cost)}). Dochód: ${fmtZl(b.income)}/mies.`
    : `Rozwinięto: ${b.name} do poziomu ${newLevel} (−${fmtZl(cost)}).`);
  const unlocked = checkAchievements(state);
  return {
    ok: true,
    message: level === 0 ? `Kupiono: ${b.name}` : `${b.name} — poziom ${newLevel}`,
    unlocked,
    incomeMonthly: d.businessMonthly,
  };
}

export function buyProperty(state, propertyId) {
  const p = PROPERTY_BY_ID[propertyId];
  if (!p) return { ok: false, error: 'Nie znaleziono nieruchomości.' };
  const price = getPropertyUnitPrice(state, p);
  if (state.cash < price) return { ok: false, error: `Potrzebujesz ${fmtZl(price)}. Brakuje ${fmtZl(price - state.cash)}.` };
  state.cash -= price;
  state.properties[p.id] = (state.properties[p.id] || 0) + 1;
  addLog(state, 'money', `Kupiono nieruchomość: ${p.name} za ${fmtZl(price)}. Czynsz: ${fmtZl(Math.round(p.rent * state.propIndex))}/mies.`);
  return { ok: true, message: `Kupiono: ${p.name}`, unlocked: checkAchievements(state) };
}

export function sellProperty(state, propertyId) {
  const p = PROPERTY_BY_ID[propertyId];
  if (!p) return { ok: false, error: 'Nie znaleziono nieruchomości.' };
  const count = state.properties[p.id] || 0;
  if (count <= 0) return { ok: false, error: 'Nie masz tej nieruchomości.' };
  const price = Math.round(getPropertyUnitPrice(state, p) * 0.97);
  state.properties[p.id] = count - 1;
  state.cash += price;
  addLog(state, 'money', `Sprzedano nieruchomość: ${p.name} za ${fmtZl(price)} (po prowizji 3%).`);
  return { ok: true, message: `Sprzedano: ${p.name} za ${fmtZl(price)}`, unlocked: checkAchievements(state) };
}

// ── Styl życia ──────────────────────────────────────────────
export function setLifestyle(state, group, itemId) {
  const d = getDerived(state);
  if (group === 'housing') {
    const item = HOUSING_BY_ID[itemId];
    if (!item) return { ok: false, error: 'Nie znaleziono mieszkania.' };
    if (item.req > d.netWorth) return { ok: false, error: `Wymagany majątek netto: ${fmtZl(item.req)}.` };
    if (state.lifestyle.housing === itemId) return { ok: true, silent: true };
    const old = HOUSING_BY_ID[state.lifestyle.housing];
    state.lifestyle.housing = itemId;
    addLog(state, 'life', `Zmiana mieszkania: ${old.name} → ${item.name} (${item.cost === 0 ? 'bez czynszu' : `${fmtZl(item.cost)}/mies.`}).`);
  } else if (group === 'transport') {
    const item = TRANSPORT_BY_ID[itemId];
    if (!item) return { ok: false, error: 'Nie znaleziono środka transportu.' };
    if (item.req > d.netWorth) return { ok: false, error: `Wymagany majątek netto: ${fmtZl(item.req)}.` };
    if (state.lifestyle.transport === itemId) return { ok: true, silent: true };
    const old = TRANSPORT_BY_ID[state.lifestyle.transport];
    state.lifestyle.transport = itemId;
    addLog(state, 'life', `Zmiana transportu: ${old.name} → ${item.name} (${fmtZl(item.cost)}/mies.).`);
  } else {
    return { ok: false, error: 'Nieprawidłowa grupa.' };
  }
  return { ok: true, message: 'Styl życia zaktualizowany.', unlocked: checkAchievements(state) };
}

export function toggleWellness(state, itemId) {
  const item = WELLNESS_BY_ID[itemId];
  if (!item) return { ok: false, error: 'Nie znaleziono usługi.' };
  const idx = state.lifestyle.wellness.indexOf(itemId);
  if (idx >= 0) {
    state.lifestyle.wellness.splice(idx, 1);
    addLog(state, 'life', `Zrezygnowano: ${item.name} (−${fmtZl(item.cost)}/mies.).`);
    return { ok: true, message: `Zrezygnowano: ${item.name}`, unlocked: checkAchievements(state) };
  }
  state.lifestyle.wellness.push(itemId);
  addLog(state, 'life', `Włączono: ${item.name} (+${fmtZl(item.cost)}/mies.).`);
  return { ok: true, message: `Włączono: ${item.name}`, unlocked: checkAchievements(state) };
}

// ── Offline ─────────────────────────────────────────────────
export function applyOffline(state, elapsedSec) {
  if (!state.alive || elapsedSec < 45) return null;
  const capped = Math.min(elapsedSec, 2 * 3600);
  const d = getDerived(state);
  const cashRate = d.cashFlowPerSec;
  const reward = Math.max(0, cashRate * capped * 0.5);
  if (reward > 0) {
    state.cash += reward;
    state.stats.totalEarned += reward;
    addLog(state, 'money', `Nieobecność (${Math.round(capped / 60)} min): pasywne wpływy dodały ${fmtZl(reward)}.`);
  }
  state.lastSeen = Date.now();
  return { seconds: elapsedSec, capped, reward, ratePerSec: Math.max(0, cashRate * 0.5) };
}

// ── Zapis / odczyt ──────────────────────────────────────────
export function validateLoadedState(raw) {
  if (!raw || raw.version !== 1 || !raw.profile?.name || !raw.markets || !raw.stats) return null;
  // Uzupełnienie brakujących pól (odporność na starsze zapisy)
  raw.deposits ||= [];
  raw.news ||= [];
  raw.holdings ||= {};
  raw.courses ||= [];
  raw.achievements ||= [];
  raw.log ||= [];
  raw.recentEvents ||= [];
  raw.lifestyle ||= { housing: 'rodzice', transport: 'komunikacja', wellness: [] };
  raw.legacy ||= { generation: 1, boost: 0, inherit: 0 };
  raw.businesses ||= {};
  raw.properties ||= {};
  for (const b of BUSINESSES) raw.businesses[b.id] ||= 0;
  for (const p of PROPERTIES) raw.properties[p.id] ||= 0;
  for (const a of ASSETS) {
    if (!raw.markets[a.id]) raw.markets[a.id] = initMarket(a);
    raw.markets[a.id].prev ??= raw.markets[a.id].price;
  }
  raw.loans ||= [];
  raw.raiseBoost ??= 0;
  raw.raiseReadyAt ??= 0;
  raw.stats.loansTaken ??= 0;
  raw.stats.loansRepaid ??= 0;
  raw.stats.loansMissed ??= 0;
  raw.stats.raisesTried ??= 0;
  raw.stats.raisesWon ??= 0;
  raw.pendingEvent ??= null;
  raw.propIndex ??= 1;
  raw.marketAcc ??= 0;
  raw.healthMod ??= 0;
  raw.happyMod ??= 0;
  raw.pension ??= 0;
  raw.retired ??= false;
  raw.retirementOffered ??= false;
  raw.alive ??= true;
  raw.ending ??= null;
  return raw;
}
