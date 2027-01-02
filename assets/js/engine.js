/* Silnik gry: ekonomia, zakłady, zrywy, kadry, dekrety, pięciolatki, wydarzenia, zapis. */
(function () {
  'use strict';
  const AK = (window.AK = window.AK || {});
  const D = AK.DATA;
  const SAVE_KEY = 'adventure_komunizm_polska_v1';
  const PRESTIGE_UNIT = 1e7;
  const OFFLINE_CAP_SECONDS = 4 * 3600;
  const OFFLINE_EFFICIENCY = 0.5;
  const BUBBLE_SECONDS = 15;
  const BUBBLE_LIFE_MS = 12000;
  const BOOST_MULT = 3;
  const listeners = [];
  let state = null;
  let checking = false;
  let lastProgressCheck = 0;
  let eventCounter = 0;

  const G = (AK.engine = { state: null, currentEvent: null });

  /* ---------- Losowość i formatowanie ---------- */
  function rand(min, max) { return min + Math.random() * (max - min); }
  function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function groupInt(n) { return String(Math.floor(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  G.fmt = function (n, decimals) {
    if (n === Infinity) return '∞';
    if (!Number.isFinite(n)) return '0';
    if (n < 0) return '−' + G.fmt(-n, decimals);
    if (n < 1000) {
      if (decimals != null) return n.toFixed(decimals).replace('.', ',');
      if (n >= 100) return String(Math.round(n));
      if (n >= 10) return String(Math.round(n));
      if (Math.abs(n - Math.round(n)) < 0.05) return String(Math.round(n));
      return n.toFixed(1).replace('.', ',');
    }
    const units = [[1e18, 'trylion'], [1e15, 'bld'], [1e12, 'bln'], [1e9, 'mld'], [1e6, 'mln'], [1e3, 'tys.']];
    for (let i = 0; i < units.length; i++) {
      if (n >= units[i][0]) {
        const v = n / units[i][0];
        const dec = v < 10 ? 2 : v < 100 ? 1 : 0;
        return v.toFixed(dec).replace('.', ',') + ' ' + units[i][1];
      }
    }
    return String(Math.round(n));
  };
  G.fmtRate = function (n) {
    if (n < 100) return G.fmt(Math.round(n * 10) / 10, 1) + '/s';
    return G.fmt(n) + '/s';
  };
  G.fmtFull = function (n) { return groupInt(n); };
  G.fmtDuration = function (seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    if (s < 60) return s + ' s';
    const m = Math.floor(s / 60), r = s % 60;
    if (m < 60) return m + ' min ' + (r ? r + ' s' : '');
    const h = Math.floor(m / 60), mm = m % 60;
    return h + ' godz. ' + (mm ? mm + ' min' : '');
  };
  G.clock = function (ts) {
    const d = new Date(ts);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  };
  function fmtRewardNumber(n) { return n >= 1000 ? G.fmt(n) : groupInt(n); }
  G.fmtReward = fmtRewardNumber;

  /* ---------- Zdarzenia wewnętrzne ---------- */
  function emit(type, payload) {
    for (let i = 0; i < listeners.length; i++) {
      try { listeners[i](type, payload || {}); } catch (err) { console.error('[AK event]', type, err); }
    }
  }
  G.on = function (fn) { listeners.push(fn); return () => { const i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); }; };
  G.emit = emit;

  /* ---------- Stan początkowy ---------- */
  function emptyMaps() {
    const buildings = {}, upgrades = {}, globalUpgrades = {}, constitution = {}, comrades = {}, regions = {}, bubbles = {};
    D.BUILDINGS.forEach(b => {
      buildings[b.id] = 0;
      upgrades[b.id + '_1'] = false;
      upgrades[b.id + '_2'] = false;
    });
    D.GLOBAL_UPGRADES.forEach(u => { globalUpgrades[u.id] = false; });
    D.CONSTITUTION.forEach(c => { constitution[c.id] = 0; });
    D.COMRADES.forEach(c => { comrades[c.id] = null; });
    D.REGIONS.forEach((r, i) => {
      regions[r.id] = { unlocked: i === 0, banner: false };
      bubbles[r.id] = { status: 'idle', timer: i === 0 ? 6 : rand(9, 14), expiresAt: 0, readyAt: 0 };
    });
    return { buildings, upgrades, globalUpgrades, constitution, comrades, regions, bubbles };
  }

  function defaultState(now) {
    const maps = emptyMaps();
    return Object.assign({
      v: 1,
      potatoes: 0, totalEarned: 0, allTimeEarned: 0,
      talons: 0, totalTalonsEarned: 0,
      mandates: 0, mandatesSpent: 0, terms: 1,
      bubblesCollected: 0, eventsResolved: 0, boostsUsed: 0, runUpgrades: 0, upgradesBought: 0,
      clicks: 0, plansClaimed: 0, planIndex: 0,
      achievements: {}, log: [],
      combo: 0, lastClickAt: 0, bestCombo: 0,
      boost: { activeUntil: 0, cooldownUntil: 0 },
      extraBoost: { mult: 1, until: 0 },
      nextEventAt: now + 60000, lastEventId: null,
      buyAmount: 1, sound: true, lastTick: now, termStart: now,
      ui: { selectedRegion: 'mazowsze' }
    }, maps);
  }

  /* ---------- Zapis i wczytywanie ---------- */
  function sanitizeState(loaded, now) {
    const def = defaultState(now);
    const s = Object.assign({}, def, loaded);
    // Pola liczbowe
    ['potatoes', 'totalEarned', 'allTimeEarned', 'talons', 'totalTalonsEarned', 'mandates', 'mandatesSpent', 'bubblesCollected',
      'eventsResolved', 'boostsUsed', 'runUpgrades', 'upgradesBought', 'clicks', 'plansClaimed', 'bestCombo'].forEach(k => {
      s[k] = Number.isFinite(Number(s[k])) ? Number(s[k]) : 0;
    });
    s.terms = Math.max(1, Math.floor(Number(s.terms) || 1));
    s.planIndex = clamp(Math.floor(Number(s.planIndex) || 0), 0, D.PLANS.length);
    s.plansClaimed = Math.max(s.plansClaimed, s.planIndex);
    s.buyAmount = [1, 10, 'max'].includes(s.buyAmount) ? s.buyAmount : 1;
    s.sound = s.sound !== false;
    s.combo = 0;
    s.ui = Object.assign({ selectedRegion: 'mazowsze' }, def.ui, loaded.ui || {});
    if (!D.REGIONS.some(r => r.id === s.ui.selectedRegion)) s.ui.selectedRegion = 'mazowsze';
    s.boost = { activeUntil: Number(loaded.boost && loaded.boost.activeUntil) || 0, cooldownUntil: Number(loaded.boost && loaded.boost.cooldownUntil) || 0 };
    s.extraBoost = { mult: Number(loaded.extraBoost && loaded.extraBoost.mult) || 1, until: Number(loaded.extraBoost && loaded.extraBoost.until) || 0 };
    s.achievements = Object.assign({}, loaded.achievements || {});
    s.log = Array.isArray(loaded.log) ? loaded.log.slice(0, 40) : [];

    const m = emptyMaps();
    D.BUILDINGS.forEach(b => { s.buildings[b.id] = Math.max(0, Math.floor(Number(loaded.buildings && loaded.buildings[b.id]) || 0)); s.upgrades[b.id + '_1'] = !!(loaded.upgrades && loaded.upgrades[b.id + '_1']); s.upgrades[b.id + '_2'] = !!(loaded.upgrades && loaded.upgrades[b.id + '_2']); });
    D.GLOBAL_UPGRADES.forEach(u => { s.globalUpgrades[u.id] = !!(loaded.globalUpgrades && loaded.globalUpgrades[u.id]); });
    D.CONSTITUTION.forEach(c => { s.constitution[c.id] = clamp(Math.floor(Number(loaded.constitution && loaded.constitution[c.id]) || 0), 0, c.max); });
    D.COMRADES.forEach(c => {
      const target = loaded.comrades && loaded.comrades[c.id];
      s.comrades[c.id] = (target && D.BUILDINGS.some(b => b.id === target)) ? target : null;
    });
    D.REGIONS.forEach((r, i) => {
      const loadedR = loaded.regions && loaded.regions[r.id];
      s.regions[r.id] = { unlocked: i === 0 ? true : !!(loadedR && loadedR.unlocked), banner: !!(loadedR && loadedR.banner) };
      const lb = loaded.bubbles && loaded.bubbles[r.id];
      s.bubbles[r.id] = { status: 'idle', timer: (i === 0 ? 6 : rand(8, 13)), expiresAt: 0, readyAt: 0 };
      if (lb && lb.status === 'idle' && Number.isFinite(lb.timer)) s.bubbles[r.id].timer = clamp(lb.timer, 1, 30);
    });
    // Spójność: cofnięty region nie może mieć sztandaru ani przypisanych zakładów.
    D.REGIONS.forEach((r) => {
      if (!s.regions[r.id].unlocked) {
        s.regions[r.id].banner = false;
        D.BUILDINGS.filter(b => b.region === r.id).forEach(b => { s.buildings[b.id] = 0; });
      }
    });
    s.nextEventAt = Number.isFinite(Number(loaded.nextEventAt)) ? Number(loaded.nextEventAt) : now + 60000;
    s.lastEventId = loaded.lastEventId || null;
    s.lastTick = Number.isFinite(Number(loaded.lastTick)) ? Number(loaded.lastTick) : now;
    s.termStart = Number.isFinite(Number(loaded.termStart)) ? Number(loaded.termStart) : now;
    return s;
  }

  G.save = function (now) {
    if (!state) return;
    state.lastTick = now || Date.now();
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (err) { /* prywatny tryb lub pełny magazyn */ }
  };

  function hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (err) { return false; } }
  G.hasSave = hasSave;

  G.init = function (now) {
    now = now || Date.now();
    G.currentEvent = null;
    let offline = null, fresh = true, loaded = null;
    try { loaded = hasSave() ? JSON.parse(localStorage.getItem(SAVE_KEY)) : null; } catch (err) { loaded = null; }
    if (loaded && typeof loaded === 'object') {
      state = sanitizeState(loaded, now);
      fresh = false;
      const elapsed = clamp((now - (Number(loaded.lastTick) || now)) / 1000, 0, OFFLINE_CAP_SECONDS);
      // Nocna brygada: produkcja bez czasowych premii, z 50% wydajnością.
      const base = G.coreCps(now);
      const gain = Math.floor(base * elapsed * OFFLINE_EFFICIENCY);
      if (elapsed >= 60 && gain >= 1) {
        state.potatoes += gain; state.totalEarned += gain; state.allTimeEarned += gain;
        offline = { seconds: elapsed, gain: gain, cps: base };
      }
      if (state.nextEventAt < now) state.nextEventAt = now + 25000;
    } else {
      state = defaultState(now);
      state.log.unshift({ t: now, text: 'Kadencja I rozpoczęta. Partia powierza Ci ziemniaka, pole i wielkie nadzieje.', type: 'info' });
    }
    G.state = state;
    state.lastTick = now;
    lastProgressCheck = 0;
    eventCounter = 0;
    checkProgression(now);
    return { offline, fresh, loaded: !fresh };
  };

  G.reset = function (now) {
    now = now || Date.now();
    try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
    G.currentEvent = null;
    state = defaultState(now);
    state.log.unshift({ t: now, text: 'Nowy start. Partia znów w Ciebie wierzy — tym razem na poważnie.', type: 'info' });
    G.state = state;
    state.lastTick = now;
    lastProgressCheck = 0;
    emit('reset', {});
    return state;
  };
  G.hardReset = G.reset;

  function addLog(text, type, now) {
    state.log.unshift({ t: now || Date.now(), text: text, type: type || 'info' });
    if (state.log.length > 40) state.log.length = 40;
  }
  G.addLog = addLog;

  /* ---------- Definicje modernizacji zakładów ---------- */
  const REGION_ORDER = {};
  D.REGIONS.forEach((r, i) => { REGION_ORDER[r.id] = i; });
  const BUILDING_UPGRADES = [];
  const BUILDING_UPGRADES_BY_ID = {};
  D.BUILDINGS.forEach(b => {
    const ro = REGION_ORDER[b.region];
    const u1 = {
      id: b.id + '_1', buildingId: b.id, tier: 1, kind: 'Modernizacja', name: 'Modernizacja: ' + b.short,
      desc: 'Produkcja zakładu ×2. Wymaga 5 posiadanych zakładów.', effect: 'Produkcja ×2', icon: b.icon,
      currency: 'potatoes', cost: Math.ceil(b.baseCost * Math.pow(b.growth, 5) * 16), unlockOwned: 5, mult: 2
    };
    const talonCost = ro <= 1 ? 1 : ro <= 4 ? 2 : 3;
    const u2 = {
      id: b.id + '_2', buildingId: b.id, tier: 2, kind: 'Brygada specjalna', name: 'Brygada specjalna: ' + b.short,
      desc: 'Produkcja zakładu ×2,5. Wymaga 15 posiadanych zakładów.', effect: 'Produkcja ×2,5', icon: b.icon,
      currency: 'talons', cost: talonCost, unlockOwned: 15, mult: 2.5
    };
    BUILDING_UPGRADES.push(u1, u2);
    BUILDING_UPGRADES_BY_ID[u1.id] = u1; BUILDING_UPGRADES_BY_ID[u2.id] = u2;
  });
  G.BUILDING_UPGRADES = BUILDING_UPGRADES;
  G.buildingUpgrade = id => BUILDING_UPGRADES_BY_ID[id] || null;
  G.regionOf = id => D.REGIONS.find(r => r.id === id);
  G.building = id => D.BUILDINGS.find(b => b.id === id);
  G.comrade = id => D.COMRADES.find(c => c.id === id);
  G.regionOrder = id => REGION_ORDER[id];

  /* ---------- Budynki, dostępność, koszty ---------- */
  const BUILDINGS_BY_REGION = {};
  D.BUILDINGS.forEach(b => { (BUILDINGS_BY_REGION[b.region] = BUILDINGS_BY_REGION[b.region] || []).push(b); });
  G.buildingsInRegion = regionId => BUILDINGS_BY_REGION[regionId] || [];
  function indexInRegion(b) { return BUILDINGS_BY_REGION[b.region].indexOf(b); }

  G.isUnlockedBuilding = function (b) {
    if (!state.regions[b.region].unlocked) return false;
    const idx = indexInRegion(b);
    if (idx === 0) return true;
    const prev = BUILDINGS_BY_REGION[b.region][idx - 1];
    return state.buildings[prev.id] >= 3;
  };
  G.isVisibleBuilding = function (b) {
    if (!state.regions[b.region].unlocked) return false;
    const idx = indexInRegion(b);
    if (idx === 0) return true;
    const prev = BUILDINGS_BY_REGION[b.region][idx - 1];
    return state.buildings[prev.id] >= 1;
  };
  G.prevBuilding = function (b) {
    const idx = indexInRegion(b);
    return idx > 0 ? BUILDINGS_BY_REGION[b.region][idx - 1] : null;
  };
  G.buildingCostAt = function (b, owned) {
    return Math.max(1, Math.ceil(b.baseCost * Math.pow(b.growth, owned) - 1e-7));
  };
  G.costFor = function (b, owned, amount) {
    let total = 0;
    for (let i = 0; i < amount; i++) total += G.buildingCostAt(b, owned + i);
    return total;
  };
  G.maxAffordable = function (b) {
    let n = 0, cur = state.buildings[b.id], total = 0, limit = 10000;
    while (n < limit) {
      const c = G.buildingCostAt(b, cur + n);
      if (total + c > state.potatoes + 1e-9) break;
      total += c; n++;
    }
    return { amount: n, cost: total };
  };
  G.unlockedRegionCount = function () { return D.REGIONS.filter(r => state.regions[r.id].unlocked).length; };
  G.maxRegionOrder = function () {
    let m = 0;
    D.REGIONS.forEach((r, i) => { if (state.regions[r.id].unlocked) m = i; });
    return m;
  };

  /* ---------- Mnożniki i produkcja ---------- */
  G.hasComrade = function (comradeId) {
    const c = G.comrade(comradeId);
    return !!(c && state.regions[c.region].unlocked);
  };
  G.comradeForBuilding = function (buildingId) {
    for (let i = 0; i < D.COMRADES.length; i++) {
      const c = D.COMRADES[i];
      if (state.comrades[c.id] === buildingId && state.regions[c.region].unlocked) return c;
    }
    return null;
  };
  G.buildingComradeBonus = function (b) {
    const c = G.comradeForBuilding(b.id);
    return c ? 1 + c.bonus : 1;
  };
  G.comradeInRegion = function (regionId) {
    for (let i = 0; i < D.COMRADES.length; i++) {
      const c = D.COMRADES[i];
      const target = state.comrades[c.id];
      if (target && state.regions[c.region].unlocked) {
        const tb = G.building(target);
        if (tb && tb.region === regionId) return c;
      }
    }
    return null;
  };
  G.buildingMult = function (b) {
    let m = 1;
    if (state.upgrades[b.id + '_1']) m *= 2;
    if (state.upgrades[b.id + '_2']) m *= 2.5;
    m *= G.buildingComradeBonus(b);
    return m;
  };
  G.buildingOutput = function (b) {
    return (state.buildings[b.id] || 0) * b.baseCps * G.buildingMult(b);
  };
  G.baseCps = function () {
    let s = 0;
    for (let i = 0; i < D.BUILDINGS.length; i++) s += G.buildingOutput(D.BUILDINGS[i]);
    return s;
  };
  G.bannerCount = function () { return D.REGIONS.filter(r => state.regions[r.id].banner).length; };
  G.permanentMult = function () {
    let m = 1 + 0.1 * state.mandates;
    m *= 1 + 0.2 * (state.constitution.ziemniak || 0);
    if (state.globalUpgrades.planowanie) m *= 1.25;
    m *= 1 + 0.1 * G.bannerCount();
    return m;
  };
  G.boostDuration = function () { return state.globalUpgrades.glosniki ? 45000 : 30000; };
  G.boostCooldown = function () { return state.globalUpgrades.glosniki ? 90000 : 120000; };
  G.boostActive = function (now) { return (now || Date.now()) < state.boost.activeUntil; };
  G.boostReadyAt = function () { return state.boost.cooldownUntil; };
  G.extraBoost = function (now) {
    now = now || Date.now();
    if (now < state.extraBoost.until && state.extraBoost.mult > 1) return { mult: state.extraBoost.mult, until: state.extraBoost.until };
    return null;
  };
  G.timedMult = function (now) {
    now = now || Date.now();
    let m = 1;
    if (G.boostActive(now)) m *= BOOST_MULT;
    const eb = G.extraBoost(now);
    if (eb) m *= eb.mult;
    return m;
  };
  G.coreCps = function () { return G.baseCps() * G.permanentMult(); };
  G.cps = function (now) { return G.coreCps() * G.timedMult(now); };
  G.regionCps = function (regionId, now) {
    let s = 0;
    BUILDINGS_BY_REGION[regionId].forEach(b => { s += G.buildingOutput(b); });
    return s * G.permanentMult() * G.timedMult(now);
  };
  G.comboMult = function () { return 1 + 0.05 * clamp(state.combo || 0, 0, 20); };
  G.clickMult = function () { return (state.globalUpgrades.plakat ? 2 : 1) * (1 + 0.5 * (state.constitution.mlot || 0)); };
  G.clickValue = function (now) {
    return Math.max(1, G.coreCps() * 0.08) * G.clickMult() * G.timedMult(now) * G.comboMult();
  };

  /* ---------- Dodawanie i wydawanie zasobów ---------- */
  function addPotatoes(amount, source) {
    if (!Number.isFinite(amount) || amount <= 0) return 0;
    state.potatoes += amount; state.totalEarned += amount; state.allTimeEarned += amount;
    return amount;
  }
  G.addPotatoes = addPotatoes;
  function addTalons(n) { state.talons += n; state.totalTalonsEarned += n; }
  G.addTalons = function (n) { addTalons(n); };
  G.mandatesFree = function () { return Math.max(0, state.mandates - state.mandatesSpent); };

  /* ---------- Akcje: klikanie, czyn społeczny ---------- */
  G.click = function (now) {
    now = now || Date.now();
    const gap = now - (state.lastClickAt || 0);
    state.combo = gap < 1350 ? Math.min(20, (state.combo || 0) + 1) : 0;
    state.lastClickAt = now;
    state.bestCombo = Math.max(state.bestCombo || 0, state.combo);
    state.clicks += 1;
    const value = G.clickValue(now);
    addPotatoes(value, 'click');
    emit('click', { value: value, combo: state.combo, maxCombo: state.combo >= 20 });
    return value;
  };
  G.useBoost = function (now) {
    now = now || Date.now();
    if (G.boostActive(now)) { emit('denied', { reason: 'boostActive', message: 'Czyn społeczny już trwa!' }); return false; }
    if (now < state.boost.cooldownUntil) {
      emit('denied', { reason: 'boostCooldown', message: 'Brygada odpoczywa jeszcze ' + G.fmtDuration((state.boost.cooldownUntil - now) / 1000) + '.' });
      return false;
    }
    const instant = G.cps(now) * 30;
    addPotatoes(instant, 'boost');
    state.boostsUsed += 1;
    state.boost.activeUntil = now + G.boostDuration();
    state.boost.cooldownUntil = now + G.boostCooldown();
    emit('boost', { instant: instant, duration: G.boostDuration() });
    checkProgression(now);
    return true;
  };

  /* ---------- Akcje: zakłady ---------- */
  G.amountFor = function (b) {
    if (state.buyAmount === 'max') return G.maxAffordable(b).amount;
    return state.buyAmount;
  };
  G.purchaseQuote = function (b) {
    const owned = state.buildings[b.id] || 0;
    let amount = G.amountFor(b);
    if (state.buyAmount === 'max') {
      const q = G.maxAffordable(b);
      return { amount: q.amount, cost: q.cost, affordable: q.amount > 0 };
    }
    const cost = G.costFor(b, owned, amount);
    return { amount: amount, cost: cost, affordable: state.potatoes + 1e-9 >= cost };
  };
  G.buyBuilding = function (id, now) {
    now = now || Date.now();
    const b = G.building(id);
    if (!b) return false;
    if (!G.isUnlockedBuilding(b)) { emit('denied', { reason: 'locked', message: 'Ten zakład jest jeszcze zablokowany.' }); return false; }
    const q = G.purchaseQuote(b);
    if (q.amount <= 0 || state.potatoes + 1e-9 < q.cost) {
      emit('denied', { reason: 'poor', message: state.buyAmount === 'max' ? 'Brakuje ziemniaków na choćby jeden zakład.' : 'Brakuje ziemniaków. Kliknij ziemniaka albo poczekaj na plon!' });
      return false;
    }
    state.potatoes -= q.cost;
    state.buildings[b.id] += q.amount;
    emit('bought', { building: b, amount: q.amount, cost: q.cost });
    checkProgression(now);
    return true;
  };
  G.setBuyAmount = function (value) {
    if (![1, 10, 'max'].includes(value)) return;
    state.buyAmount = value;
    emit('buyAmount', { value: value });
  };

  /* ---------- Akcje: dekrety i modernizacje ---------- */
  G.isGlobalUpgradeOwned = u => !!state.globalUpgrades[u.id];
  G.buyGlobalUpgrade = function (id, now) {
    now = now || Date.now();
    const u = D.GLOBAL_UPGRADES.find(x => x.id === id);
    if (!u || state.globalUpgrades[id]) return false;
    if (state.talons < u.cost) { emit('denied', { reason: 'talons', message: 'Brakuje talonów na ten dekret.' }); return false; }
    state.talons -= u.cost;
    state.globalUpgrades[id] = true;
    addLog('Dekret wdrożony: ' + u.name + '.', 'upgrade', now);
    emit('boughtUpgrade', { def: u, kind: 'global' });
    checkProgression(now);
    return true;
  };
  G.buildingUpgradeState = function (def) {
    if (state.upgrades[def.id]) return 'owned';
    if ((state.buildings[def.buildingId] || 0) < def.unlockOwned) return 'locked';
    return 'available';
  };
  G.canAffordUpgrade = function (def) {
    if (def.currency === 'talons') return state.talons >= def.cost;
    return state.potatoes + 1e-9 >= def.cost;
  };
  G.buyBuildingUpgrade = function (id, now) {
    now = now || Date.now();
    const def = BUILDING_UPGRADES_BY_ID[id];
    if (!def) return false;
    const st = G.buildingUpgradeState(def);
    if (st === 'owned') return false;
    if (st === 'locked') { emit('denied', { reason: 'lockedUpgrade', message: 'Najpierw zbuduj ' + def.unlockOwned + ' takich zakładów.' }); return false; }
    if (!G.canAffordUpgrade(def)) {
      emit('denied', { reason: def.currency === 'talons' ? 'talons' : 'poor', message: def.currency === 'talons' ? 'Brakuje talonów na brygadę specjalną.' : 'Brakuje ziemniaków na tę modernizację.' });
      return false;
    }
    if (def.currency === 'talons') state.talons -= def.cost; else state.potatoes -= def.cost;
    state.upgrades[id] = true;
    state.runUpgrades += 1;
    state.upgradesBought += 1;
    addLog('Ulepszenie wdrożone: ' + def.name + ' (' + def.effect + ').', 'upgrade', now);
    emit('boughtUpgrade', { def: def, kind: 'building' });
    checkProgression(now);
    return true;
  };
  G.upgradesAvailableCount = function () {
    let n = 0;
    D.GLOBAL_UPGRADES.forEach(u => { if (!state.globalUpgrades[u.id] && state.talons >= u.cost) n++; });
    BUILDING_UPGRADES.forEach(u => { if (G.buildingUpgradeState(u) === 'available' && G.canAffordUpgrade(u)) n++; });
    return n;
  };

  /* ---------- Akcje: kadry ---------- */
  G.assignComrade = function (comradeId, buildingId, now) {
    now = now || Date.now();
    const c = G.comrade(comradeId);
    if (!c || !G.hasComrade(comradeId)) return false;
    if (buildingId === null) {
      state.comrades[comradeId] = null;
      emit('assign', { comrade: c, building: null });
      return true;
    }
    const b = G.building(buildingId);
    if (!b || !G.isUnlockedBuilding(b) || (state.buildings[buildingId] || 0) < 1) { emit('denied', { reason: 'assign', message: 'Nie można przydzielić do niedostępnego zakładu.' }); return false; }
    const occupant = G.comradeForBuilding(buildingId);
    if (occupant && occupant.id !== comradeId) {
      emit('denied', { reason: 'occupied', message: 'Ten zakład prowadzi już ' + occupant.name + '. Najpierw zwolnij go z funkcji.' });
      return false;
    }
    state.comrades[comradeId] = buildingId;
    emit('assign', { comrade: c, building: b });
    checkProgression(now);
    return true;
  };
  G.autoAssign = function (now) {
    now = now || Date.now();
    let changed = 0;
    D.COMRADES.forEach(c => {
      if (!G.hasComrade(c.id)) return;
      if (state.comrades[c.id]) return;
      let best = null, bestScore = -1;
      D.BUILDINGS.forEach(b => {
        if (!G.isUnlockedBuilding(b) || (state.buildings[b.id] || 0) < 1) return;
        if (G.comradeForBuilding(b.id)) return;
        const score = b.baseCps * state.buildings[b.id] * (state.upgrades[b.id + '_1'] ? 2 : 1) * (state.upgrades[b.id + '_2'] ? 2.5 : 1) * G.permanentMult();
        if (score > bestScore) { bestScore = score; best = b; }
      });
      if (best) { state.comrades[c.id] = best.id; changed++; }
    });
    if (changed) {
      addLog('Auto-przydział: ' + changed + ' towarzyszy objęło zakłady.', 'assign', now);
      emit('assign', { auto: true, changed: changed });
      checkProgression(now);
    } else {
      emit('denied', { reason: 'autoAssign', message: 'Brak wolnych towarzyszy albo wolnych zakładów do obsadzenia.' });
    }
    return changed;
  };
  G.assignedCount = function () { return D.COMRADES.filter(c => G.hasComrade(c.id) && state.comrades[c.id]).length; };

  /* ---------- Zrywy regionów ---------- */
  function nextBubbleInterval() {
    return rand(9, 14) * (state.globalUpgrades.szlaki ? 0.75 : 1);
  }
  G.bubbleValue = function (regionId, now) {
    return G.regionCps(regionId, now) * BUBBLE_SECONDS * (state.globalUpgrades.szlaki ? 1.5 : 1);
  };
  function updateBubbles(now, dt) {
    D.REGIONS.forEach(r => {
      if (!state.regions[r.id].unlocked) return;
      const rc = G.regionCps(r.id, now);
      if (rc <= 0) return;
      const b = state.bubbles[r.id];
      if (b.status === 'idle') {
        b.timer -= dt;
        if (b.timer <= 0) {
          b.status = 'ready'; b.readyAt = now; b.expiresAt = now + BUBBLE_LIFE_MS;
          emit('bubbleSpawned', { region: r });
        }
      } else if (b.status === 'ready') {
        const comrade = G.comradeInRegion(r.id);
        const sam = state.constitution.samozbior || 0;
        if (comrade) {
          if (now - b.readyAt >= 2400) G.collectBubble(r.id, 'comrade', now);
        } else if (sam > 0) {
          if (now - b.readyAt >= 6000) G.collectBubble(r.id, 'auto', now);
        } else if (now >= b.expiresAt) {
          b.status = 'idle'; b.timer = nextBubbleInterval(); b.expiresAt = 0;
          emit('bubbleExpired', { region: r });
        }
      }
    });
  }
  G.collectBubble = function (regionId, mode, now) {
    mode = mode || 'manual'; now = now || Date.now();
    const r = G.regionOf(regionId);
    const b = state.bubbles[regionId];
    if (!r || !b || b.status !== 'ready') return 0;
    let factor = 1;
    if (mode === 'auto') {
      const lvl = clamp(state.constitution.samozbior || 0, 0, 3);
      factor = [0, 0.5, 0.75, 1][lvl] || 0;
      if (factor <= 0) return 0;
    }
    const value = G.bubbleValue(regionId, now) * factor;
    addPotatoes(value, 'zryw');
    state.bubblesCollected += 1;
    b.status = 'idle'; b.timer = nextBubbleInterval(); b.expiresAt = 0; b.readyAt = 0;
    emit('bubbleCollected', { region: r, value: value, mode: mode, factor: factor });
    checkProgression(now);
    return value;
  };
  G.bubbleRemaining = function (regionId, now) {
    const b = state.bubbles[regionId];
    if (!b || b.status !== 'ready') return 0;
    return Math.max(0, (b.expiresAt - (now || Date.now())) / 1000);
  };

  /* ---------- Regiony, sztandary, osiągnięcia ---------- */
  function unlockRegion(r, now) {
    const rs = state.regions[r.id];
    if (rs.unlocked) return;
    rs.unlocked = true;
    // Jeśli gracz od razu spełnia warunek kolejnego regionu, pętla w checkProgression to obsłuży.
    state.bubbles[r.id] = { status: 'idle', timer: 7, expiresAt: 0, readyAt: 0 };
    // Towarzysz z nowego regionu jest dostępny, ale nieprzypisany.
    addLog('Odblokowano region: ' + r.name + ' (' + r.capital + ').', 'region', now);
    emit('regionUnlocked', { region: r });
  }
  function regionBannerReady(r) {
    const bs = BUILDINGS_BY_REGION[r.id];
    return bs && bs.length > 0 && bs.every(b => (state.buildings[b.id] || 0) >= 10);
  }
  function grantBanner(r, now) {
    state.regions[r.id].banner = true;
    addTalons(2);
    addLog('Sztandar regionu ' + r.name + ' zdobyty! +10% produkcji, +2 Talony.', 'banner', now);
    emit('banner', { region: r });
  }
  G.metric = function (metric, id) {
    switch (metric) {
      case 'clicks': return state.clicks;
      case 'allTime': return state.allTimeEarned;
      case 'building': return state.buildings[id] || 0;
      case 'assigned': return G.assignedCount();
      case 'bubbles': return state.bubblesCollected;
      case 'events': return state.eventsResolved;
      case 'boosts': return state.boostsUsed;
      case 'upgrades': return state.runUpgrades;
      case 'banner': return state.regions[id] && state.regions[id].banner ? 1 : 0;
      case 'region': return state.regions[id] && state.regions[id].unlocked ? 1 : 0;
      case 'terms': return state.terms;
      case 'plansClaimed': return state.plansClaimed;
      case 'regions': return G.unlockedRegionCount();
      default: return 0;
    }
  };
  function awardAchievement(a, now) {
    state.achievements[a.id] = true;
    addTalons(a.talons);
    addLog('Osiągnięcie: ' + a.name + ' (+' + a.talons + ' ' + (a.talons === 1 ? 'Talon' : 'Talony') + ').', 'ach', now);
    emit('achievement', { achievement: a });
  }
  function checkProgression(now) {
    if (!state) return;
    if (checking) return;
    checking = true;
    now = now || Date.now();
    try {
      let changed = true, guard = 0;
      while (changed && guard++ < 20) {
        changed = false;
        D.REGIONS.forEach((r, i) => {
          if (i === 0 || state.regions[r.id].unlocked || !r.unlock) return;
          const prevRegion = D.REGIONS[i - 1];
          if (!state.regions[prevRegion.id].unlocked) return;
          if ((state.buildings[r.unlock.building] || 0) >= r.unlock.count) { unlockRegion(r, now); changed = true; }
        });
        D.REGIONS.forEach(r => {
          if (!state.regions[r.id].unlocked || state.regions[r.id].banner) return;
          if (regionBannerReady(r)) { grantBanner(r, now); changed = true; }
        });
        D.ACHIEVEMENTS.forEach(a => {
          if (state.achievements[a.id]) return;
          if (G.metric(a.metric, a.id) >= a.target) { awardAchievement(a, now); changed = true; }
        });
      }
    } finally { checking = false; }
  }
  G.checkProgression = function () { checkProgression(Date.now()); };

  /* ---------- Pięciolatki ---------- */
  G.currentPlan = function () { return state.planIndex < D.PLANS.length ? D.PLANS[state.planIndex] : null; };
  G.planProgress = function (plan) {
    if (!plan) return { cur: 0, target: 1, ratio: 1, done: true, label: 'Wszystkie plany wykonane!' };
    const g = plan.goal;
    let cur = 0, target = g.target || 1, label = '';
    switch (g.type) {
      case 'building': cur = state.buildings[g.id] || 0; target = g.target; label = 'Posiadane: ' + cur + ' / ' + target; break;
      case 'banner': cur = state.regions[g.id].banner ? 1 : 0; target = 1; label = cur ? 'Sztandar zdobyty!' : 'Sztandar jeszcze niezdobyty'; break;
      case 'region': cur = state.regions[g.id].unlocked ? 1 : 0; target = 1; label = cur ? 'Region odblokowany!' : 'Region jeszcze zablokowany'; break;
      case 'clicks': cur = state.clicks; target = g.target; label = 'Kliknięcia: ' + groupInt(Math.min(cur, target)) + ' / ' + groupInt(target); break;
      case 'allTime': cur = state.allTimeEarned; target = g.target; label = 'Zebrane: ' + G.fmt(Math.min(cur, target)) + ' / ' + G.fmt(target); break;
      case 'bubbles': cur = state.bubblesCollected; target = g.target; label = 'Zrywy: ' + Math.min(cur, target) + ' / ' + target; break;
      case 'events': cur = state.eventsResolved; target = g.target; label = 'Wydarzenia: ' + Math.min(cur, target) + ' / ' + target; break;
      case 'boosts': cur = state.boostsUsed; target = g.target; label = 'Czyny społeczne: ' + Math.min(cur, target) + ' / ' + target; break;
      case 'upgrades': cur = state.runUpgrades; target = g.target; label = 'Modernizacje: ' + Math.min(cur, target) + ' / ' + target; break;
      case 'assigned': cur = G.assignedCount(); target = g.target; label = 'Przydzieleni: ' + Math.min(cur, target) + ' / ' + target; break;
      case 'terms': cur = state.terms; target = g.target; label = 'Kadencje: ' + Math.min(cur, target) + ' / ' + target; break;
      default: cur = 0; target = 1; label = '';
    }
    const done = cur >= target;
    return { cur: Math.min(cur, target), target: target, ratio: clamp(cur / target, 0, 1), done: done, label: label };
  };
  G.claimPlan = function (now) {
    now = now || Date.now();
    const plan = G.currentPlan();
    if (!plan) return { ok: false };
    const prog = G.planProgress(plan);
    if (!prog.done) { emit('denied', { reason: 'plan', message: 'Plan nie jest jeszcze wykonany.' }); return { ok: false }; }
    const reward = plan.reward || {};
    if (reward.talons) addTalons(reward.talons);
    if (reward.potatoes) addPotatoes(reward.potatoes, 'plan');
    state.planIndex += 1;
    state.plansClaimed += 1;
    addLog('Pięciolatka wykonana: „' + plan.title + '”. Nagroda: ' + (reward.talons || 0) + ' Talonów' + (reward.potatoes ? ' i ' + G.fmt(reward.potatoes) + ' ziemniaków' : '') + '.', 'plan', now);
    emit('planClaimed', { plan: plan, reward: reward, index: state.planIndex });
    checkProgression(now);
    return { ok: true, plan: plan, reward: reward };
  };

  /* ---------- Prestiges: nowa kadencja i konstytucja ---------- */
  G.prestigeGain = function () { return Math.floor(Math.sqrt(Math.max(0, state.totalEarned) / PRESTIGE_UNIT)); };
  G.prestigeNextThreshold = function () {
    const nextGain = G.prestigeGain() + 1;
    return nextGain * nextGain * PRESTIGE_UNIT;
  };
  G.constitutionCost = function (def) { return def.baseCost + def.costStep * (state.constitution[def.id] || 0); };
  G.constitutionLevel = function (id) { return state.constitution[id] || 0; };
  G.buyConstitution = function (id, now) {
    now = now || Date.now();
    const def = D.CONSTITUTION.find(c => c.id === id);
    if (!def) return false;
    const lvl = state.constitution[id] || 0;
    if (lvl >= def.max) { emit('denied', { reason: 'max', message: 'Ten artykuł konstytucji jest już w pełni rozwinięty.' }); return false; }
    const cost = G.constitutionCost(def);
    if (G.mandatesFree() < cost) { emit('denied', { reason: 'mandates', message: 'Brakuje wolnych mandatów. Zdobywasz je, rozpoczynając nową kadencję.' }); return false; }
    state.mandatesSpent += cost;
    state.constitution[id] = lvl + 1;
    addLog('Konstytucja znowelizowana: ' + def.name + ' (poziom ' + (lvl + 1) + ').', 'prestige', now);
    emit('boughtConstitution', { def: def, level: lvl + 1 });
    return true;
  };
  G.doPrestige = function (now) {
    now = now || Date.now();
    const gain = G.prestigeGain();
    if (gain < 1) { emit('denied', { reason: 'prestige', message: 'Potrzebujesz co najmniej 10 mln ziemniaków zebranych w tej kadencji.' }); return 0; }
    state.mandates += gain;
    state.terms += 1;
    // Reset dorobku kadencji
    state.potatoes = 0; state.totalEarned = 0;
    const maps = emptyMaps();
    state.buildings = maps.buildings; state.upgrades = maps.upgrades; state.regions = maps.regions; state.bubbles = maps.bubbles;
    state.comrades = maps.comrades;
    // Start z brygadą z konstytucji
    const seed = 3 * (state.constitution.brygada || 0);
    if (seed > 0) state.buildings.spoldzielnia = seed;
    state.runUpgrades = 0;
    state.combo = 0; state.lastClickAt = 0;
    state.boost = { activeUntil: 0, cooldownUntil: 0 };
    state.extraBoost = { mult: 1, until: 0 };
    state.nextEventAt = now + 45000; state.lastEventId = null;
    state.lastTick = now; state.termStart = now;
    state.bubbles.mazowsze.timer = 6;
    addLog('Nowa kadencja nr ' + state.terms + ' rozpoczęta! Zdobyto ' + gain + ' mandatów. Konstytucja i dekrety zostają z Tobą.', 'prestige', now);
    emit('prestige', { gain: gain, terms: state.terms });
    checkProgression(now);
    return gain;
  };

  /* ---------- Wydarzenia (telefon z komitetu) ---------- */
  function pickEvent(now) {
    const maxReg = G.maxRegionOrder();
    const pool = D.EVENTS.filter(e => e.minRegion <= maxReg && e.id !== state.lastEventId);
    const fallback = D.EVENTS.filter(e => e.minRegion <= maxReg);
    const list = pool.length ? pool : fallback;
    if (!list.length) return null;
    return list[Math.floor(Math.random() * list.length)];
  }
  G.maybeSpawnEvent = function (now) {
    now = now || Date.now();
    if (G.currentEvent) return;
    if (now < state.nextEventAt) return;
    const def = pickEvent(now);
    if (!def) return;
    eventCounter += 1;
    G.currentEvent = { def: def, expiresAt: now + 38000, startedAt: now, token: eventCounter };
    emit('eventSpawn', { event: G.currentEvent });
  };
  G.forceEvent = function (now) {
    now = now || Date.now();
    if (G.currentEvent) return false;
    const def = pickEvent(now);
    if (!def) return false;
    eventCounter += 1;
    G.currentEvent = { def: def, expiresAt: now + 38000, startedAt: now, token: eventCounter };
    state.nextEventAt = now + 80000;
    emit('eventSpawn', { event: G.currentEvent });
    return true;
  };
  function eventApi(now) {
    return {
      spendPct: function (p) {
        const amount = state.potatoes * p;
        state.potatoes = Math.max(0, state.potatoes - amount);
        return amount;
      },
      gainSeconds: function (sec) { return addPotatoes(G.cps(now) * sec, 'event'); },
      boost: function (mult, sec) {
        const current = G.extraBoost(now);
        state.extraBoost.mult = current ? Math.max(current.mult, mult) : mult;
        state.extraBoost.until = Math.max(now, state.extraBoost.until || 0) + sec * 1000;
        emit('extraBoost', { mult: state.extraBoost.mult, seconds: sec, until: state.extraBoost.until });
        return state.extraBoost.until;
      },
      addTalons: function (n) { addTalons(n); return n; },
      roll: function (p) { return Math.random() < p; }
    };
  }
  G.chooseEvent = function (index, now) {
    now = now || Date.now();
    const ce = G.currentEvent;
    if (!ce) return null;
    const opt = ce.def.options[index];
    if (!opt) return null;
    const result = opt.apply(eventApi(now));
    state.eventsResolved += 1;
    state.lastEventId = ce.def.id;
    G.currentEvent = null;
    state.nextEventAt = now + rand(65000, 100000);
    addLog('Telefon z komitetu: „' + ce.def.title + '” — ' + opt.label + '. ' + result, 'event', now);
    emit('eventResolved', { def: ce.def, option: opt, result: result, index: index });
    checkProgression(now);
    return { def: ce.def, option: opt, result: result };
  };
  G.dismissEvent = function (now, silent) {
    now = now || Date.now();
    const ce = G.currentEvent;
    if (!ce) return;
    state.lastEventId = ce.def.id;
    G.currentEvent = null;
    state.nextEventAt = now + rand(60000, 95000);
    if (!silent) addLog('Telefon z komitetu: „' + ce.def.title + '” odłożony bez decyzji. Wnioski bez zmian.', 'event', now);
    emit('eventClosed', { silent: !!silent, def: ce.def });
  };

  /* ---------- Główna pętla ---------- */
  G.tick = function (now) {
    now = now || Date.now();
    if (!state) return;
    let dt = (now - state.lastTick) / 1000;
    if (!Number.isFinite(dt) || dt < 0) dt = 0;
    if (dt > 8) dt = 8; // po uśpieniu komputera offline liczy się przy powrocie
    state.lastTick = now;
    if (dt > 0) {
      const cps = G.cps(now);
      if (cps > 0) {
        const gained = cps * dt;
        state.potatoes += gained; state.totalEarned += gained; state.allTimeEarned += gained;
      }
      updateBubbles(now, dt);
    }
    if (state.combo > 0 && now - state.lastClickAt > 1350) state.combo = 0;
    if (G.currentEvent && now >= G.currentEvent.expiresAt) G.dismissEvent(now, false);
    G.maybeSpawnEvent(now);
    if (now - lastProgressCheck > 400) { lastProgressCheck = now; checkProgression(now); }
  };

  /* ---------- Pomocnicze dla UI ---------- */
  G.achievementMetric = function (a) {
    if (a.metric === 'assigned') return G.assignedCount();
    return G.metric(a.metric, a.id);
  };
  G.regionUnlockProgress = function (r) {
    if (!r.unlock) return { text: 'Region startowy', ratio: 1, done: true };
    const cur = state.buildings[r.unlock.building] || 0;
    return { text: r.unlock.text, cur: Math.min(cur, r.unlock.count), target: r.unlock.count, ratio: clamp(cur / r.unlock.count, 0, 1), done: cur >= r.unlock.count };
  };
  G.regionBannerProgress = function (r) {
    const bs = BUILDINGS_BY_REGION[r.id];
    const min = Math.min.apply(null, bs.map(b => state.buildings[b.id] || 0));
    return { min: Math.min(min, 10), target: 10, ratio: clamp(min / 10, 0, 1) };
  };

  G.getState = function () { return state; };
})();
