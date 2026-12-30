import {
  TOTAL_CANS, SAVE_KEY, UPGRADE_KEYS, GEAR_KEYS, SKILL_KEYS, RELIC_KEYS,
  UPGRADE_MAP, GEAR_MAP, SKILL_MAP, RELIC_MAP, RELICS,
  deriveStats, upgradeCost, roundMoney, applyXp,
  OFFLINE_CAP_SECONDS, OFFLINE_EFFICIENCY, XP_CAN, XP_BOTTLE, XP_GOLD,
} from './config.js';
import {
  POWER_KEYS, STORY_LENGTH, QUEST_TEMPLATE_MAP, ACHIEVEMENTS,
} from './content.js';

const SAVE_VERSION = 4;
const POWER_KEY_SET = new Set(POWER_KEYS);
const RELIC_KEY_SET = new Set(RELIC_KEYS);
const ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map((a) => a.id));
export const RENOVATION_BASE_DELIVERED = 1_000_000;

function freshLevels() {
  const levels = {};
  for (const id of UPGRADE_KEYS) levels[id] = UPGRADE_MAP[id].startLevel ?? 1;
  return levels;
}

function freshGear() {
  const gear = {};
  for (const id of GEAR_KEYS) gear[id] = false;
  return gear;
}

function freshSkills() {
  const skills = {};
  for (const id of SKILL_KEYS) skills[id] = 0;
  return skills;
}

export function createInitialState(now = Date.now()) {
  return {
    v: SAVE_VERSION,
    money: 0,
    remaining: TOTAL_CANS,
    backpack: 0,
    backpackBottles: 0,
    backpackGold: 0,
    cartCans: 0,
    cartBottles: 0,
    cartGold: 0,
    levels: freshLevels(),
    gear: freshGear(),
    level: 1,
    xp: 0,
    skillPoints: 0,
    skills: freshSkills(),
    stats: {
      totalDelivered: 0, manualDelivered: 0, autoDelivered: 0, droneDelivered: 0,
      bottlesDelivered: 0, goldDelivered: 0, cansDelivered: 0,
      lifetimeEarned: 0, trips: 0, playSeconds: 0, offlineEarned: 0, bestBatch: 0,
      questsDone: 0, upgradesBought: 0, powerUses: 0, cratesOpened: 0, crateEarned: 0,
      cartDelivered: 0, toolCollected: 0, gearBought: 0, powersActivated: 0,
      relicsFound: 0, spendTotal: 0, boostsSeen: 0,
    },
    story: { chapter: 0 },
    quests: { active: [null, null, null], completed: 0, nextId: 1 },
    powers: [],
    relics: [],
    prestige: { stars: 0, renovations: 0 },
    achievements: [],
    settings: { sound: true, quality: 'auto', orientation: 'auto' },
    droneTimer: 0,
    crateTimer: 35,
    lastSeen: now,
    createdAt: now,
  };
}

const clampNum = (v, min, max, fallback) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

function normalizeQuests(raw) {
  const out = { active: [null, null, null], completed: 0, nextId: 1 };
  if (!raw || typeof raw !== 'object') return out;
  out.completed = Math.floor(clampNum(raw.completed, 0, 1e9, 0));
  out.nextId = Math.floor(clampNum(raw.nextId, 1, 1e12, 1));
  out.active = [];
  const list = Array.isArray(raw.active) ? raw.active.slice(0, 3) : [];
  for (const q of list) {
    if (!q || typeof q !== 'object' || !QUEST_TEMPLATE_MAP[q.tpl]) continue;
    const target = Math.floor(clampNum(q.target, 1, 1e12, 1));
    out.active.push({
      uid: Math.floor(clampNum(q.uid, 1, 1e12, out.nextId++)),
      tpl: q.tpl,
      target,
      progress: Math.floor(clampNum(q.progress, 0, target, 0)),
      reward: {
        money: clampNum(q.reward?.money, 0, 1e15, 0),
        xp: clampNum(q.reward?.xp, 0, 1e15, 0),
      },
    });
  }
  while (out.active.length < 3) out.active.push(null);
  return out;
}

// Merge a parsed save into a valid state object.
export function normalizeState(raw, now = Date.now()) {
  const base = createInitialState(now);
  if (!raw || typeof raw !== 'object') return base;
  base.money = clampNum(raw.money, 0, 1e15, 0);
  base.remaining = Math.floor(clampNum(raw.remaining, 0, TOTAL_CANS, TOTAL_CANS));
  base.backpack = Math.floor(clampNum(raw.backpack, 0, 1e9, 0));
  base.backpackBottles = Math.floor(clampNum(raw.backpackBottles, 0, 1e9, 0));
  base.backpackGold = Math.floor(clampNum(raw.backpackGold, 0, 1e9, 0));
  base.cartCans = Math.floor(clampNum(raw.cartCans, 0, 1e12, 0));
  base.cartBottles = Math.floor(clampNum(raw.cartBottles, 0, 1e12, 0));
  base.cartGold = Math.floor(clampNum(raw.cartGold, 0, 1e12, 0));
  for (const id of UPGRADE_KEYS) {
    const def = UPGRADE_MAP[id];
    const start = def.startLevel ?? 1;
    base.levels[id] = Math.floor(clampNum(raw.levels?.[id], start, def.maxLevel, start));
  }
  for (const id of GEAR_KEYS) base.gear[id] = Boolean(raw.gear?.[id]);

  base.level = Math.floor(clampNum(raw.level, 1, 999, 1));
  base.xp = clampNum(raw.xp, 0, 1e12, 0);
  base.skillPoints = Math.floor(clampNum(raw.skillPoints, 0, 9999, 0));
  for (const id of SKILL_KEYS) {
    const def = SKILL_MAP[id];
    base.skills[id] = Math.floor(clampNum(raw.skills?.[id], 0, def.maxRank, 0));
  }

  const s = raw.stats || {};
  for (const k of Object.keys(base.stats)) base.stats[k] = clampNum(s[k], 0, 1e15, 0);

  // Fabuła, moce, zlecenia i trofea (nowe w wersji 3 — stare zapisy dostają wartości domyślne).
  base.story.chapter = Math.floor(clampNum(raw.story?.chapter, 0, STORY_LENGTH, 0));
  if (Array.isArray(raw.powers)) {
    for (const id of raw.powers) if (POWER_KEY_SET.has(id) && !base.powers.includes(id)) base.powers.push(id);
  }
  base.quests = normalizeQuests(raw.quests);
  if (Array.isArray(raw.achievements)) {
    for (const id of raw.achievements) if (ACHIEVEMENT_IDS.has(id) && !base.achievements.includes(id)) base.achievements.push(id);
  }
  if (Array.isArray(raw.relics)) {
    for (const id of raw.relics) if (RELIC_KEY_SET.has(id) && !base.relics.includes(id)) base.relics.push(id);
  }
  base.prestige.stars = Math.floor(clampNum(raw.prestige?.stars, 0, 1e6, 0));
  base.prestige.renovations = Math.floor(clampNum(raw.prestige?.renovations, 0, 1e6, 0));
  base.crateTimer = clampNum(raw.crateTimer, 5, 120, 35);

  if (raw.settings && typeof raw.settings === 'object') {
    base.settings.sound = raw.settings.sound !== false;
    base.settings.quality = ['auto', 'high', 'low'].includes(raw.settings.quality) ? raw.settings.quality : 'auto';
    base.settings.orientation = ['auto', 'landscape', 'portrait'].includes(raw.settings.orientation) ? raw.settings.orientation : 'auto';
  }
  base.droneTimer = base.gear.drone ? 16 : 0;
  base.lastSeen = Number.isFinite(Number(raw.lastSeen)) ? Number(raw.lastSeen) : now;
  base.createdAt = Number.isFinite(Number(raw.createdAt)) ? Number(raw.createdAt) : now;
  base.v = SAVE_VERSION;

  // Torba i wózek nie mogą być przepełnione (np. po zmianie wersji zapisu).
  const st = deriveStats(base);
  let over = base.backpack + base.backpackBottles + base.backpackGold - st.capacity;
  if (over > 0) {
    const cutCans = Math.min(base.backpack, over); base.backpack -= cutCans; over -= cutCans;
    const cutBottles = Math.min(base.backpackBottles, over); base.backpackBottles -= cutBottles; over -= cutBottles;
    const cutGold = Math.min(base.backpackGold, over); base.backpackGold -= cutGold;
  }
  let cartOver = base.cartCans + base.cartBottles + base.cartGold - (st.cartCapacity || 0);
  if (cartOver > 0) {
    const cutCans = Math.min(base.cartCans, cartOver); base.cartCans -= cutCans; cartOver -= cutCans;
    const cutBottles = Math.min(base.cartBottles, cartOver); base.cartBottles -= cutBottles; cartOver -= cutBottles;
    const cutGold = Math.min(base.cartGold, cartOver); base.cartGold -= cutGold;
  }
  // XP spójny z poziomem (gdyby zapis był z przyszłej wersji)
  if (!Number.isFinite(Number(raw.level))) { base.level = 1; base.xp = 0; base.skillPoints = 0; }
  return base;
}

export function loadState(storage = globalThis.localStorage, now = Date.now()) {
  try {
    const text = storage?.getItem(SAVE_KEY);
    if (!text) return createInitialState(now);
    return normalizeState(JSON.parse(text), now);
  } catch {
    return createInitialState(now);
  }
}

export function saveState(state, storage = globalThis.localStorage) {
  try {
    storage?.setItem(SAVE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearSave(storage = globalThis.localStorage) {
  try { storage?.removeItem(SAVE_KEY); } catch { /* ignore */ }
}

// Preview what a given buy mode would purchase right now.
//  one  – exactly 1 level (must be fully affordable)
//  five – up to 5 levels (all 5, or fewer near the level cap; must be fully affordable)
//  max  – as many levels as the wallet allows (at least 1), or disabled with the next price
function upgradeUnitCost(state, def, level, discount) {
  return roundMoney(upgradeCost(def, level) * discount);
}

export function gearCost(state, idOrDef) {
  const def = typeof idOrDef === 'string' ? GEAR_MAP[idOrDef] : idOrDef;
  if (!def) return 0;
  const discount = 1 - Math.min(0.18, Math.max(0, deriveStats(state).gearDiscount || 0));
  return roundMoney(def.cost * discount);
}

export function upgradeOffer(state, id, mode = 'one') {
  const def = UPGRADE_MAP[id];
  const level = state.levels[id];
  if (!def) return { maxed: true, qty: 0, cost: 0, enabled: false };
  if (level >= def.maxLevel) return { maxed: true, qty: 0, cost: 0, enabled: false };
  const remaining = def.maxLevel - level;
  const discount = 1 - Math.min(0.2, Math.max(0, deriveStats(state).upgradeDiscount || 0));
  if (mode === 'max') {
    let qty = 0, cost = 0;
    while (qty < remaining) {
      const c = upgradeUnitCost(state, def, level + qty, discount);
      if (cost + c > state.money + 1e-9) break;
      cost = roundMoney(cost + c);
      qty++;
    }
    if (qty > 0) return { maxed: false, qty, cost, enabled: true };
    return { maxed: false, qty: 1, cost: upgradeUnitCost(state, def, level, discount), enabled: false };
  }
  const qty = Math.min(mode === 'five' ? 5 : 1, remaining);
  let cost = 0;
  for (let i = 0; i < qty; i++) cost = roundMoney(cost + upgradeUnitCost(state, def, level + i, discount));
  return { maxed: false, qty, cost, enabled: state.money + 1e-9 >= cost };
}

export function buyUpgrade(state, id, mode = 'one') {
  const def = UPGRADE_MAP[id];
  if (!def) return { ok: false, reason: 'unknown' };
  const offer = upgradeOffer(state, id, mode);
  if (offer.maxed) return { ok: false, reason: 'max' };
  if (!offer.enabled) return { ok: false, reason: 'money', cost: offer.cost };
  const level = state.levels[id];
  state.money = roundMoney(state.money - offer.cost);
  state.levels[id] = level + offer.qty;
  state.stats.upgradesBought = (state.stats.upgradesBought || 0) + offer.qty;
  return { ok: true, qty: offer.qty, cost: offer.cost, from: level, to: level + offer.qty };
}

export function buyGear(state, id) {
  const def = GEAR_MAP[id];
  if (!def) return { ok: false, reason: 'unknown' };
  if (state.gear[id]) return { ok: false, reason: 'owned' };
  const cost = gearCost(state, def);
  if (state.money + 1e-9 < cost) return { ok: false, reason: 'money', cost };
  state.money = roundMoney(state.money - cost);
  state.gear[id] = true;
  state.stats.gearBought = (state.stats.gearBought || 0) + 1;
  if (id === 'drone') state.droneTimer = 16;
  const st = deriveStats(state);
  let over = state.backpack + state.backpackBottles + state.backpackGold - st.capacity;
  if (over > 0) {
    const cutCans = Math.min(state.backpack, over); state.backpack -= cutCans; over -= cutCans;
    const cutBottles = Math.min(state.backpackBottles, over); state.backpackBottles -= cutBottles; over -= cutBottles;
    const cutGold = Math.min(state.backpackGold, over); state.backpackGold -= cutGold;
  }
  return { ok: true, cost };
}

// ── Umiejętności: 1 punkt za stopień ────────────────────────
export function buySkill(state, id) {
  const def = SKILL_MAP[id];
  if (!def) return { ok: false, reason: 'unknown' };
  const rank = state.skills?.[id] || 0;
  if (rank >= def.maxRank) return { ok: false, reason: 'max' };
  if ((state.skillPoints || 0) < 1) return { ok: false, reason: 'points' };
  state.skillPoints -= 1;
  state.skills[id] = rank + 1;
  return { ok: true, id, from: rank, to: rank + 1 };
}

// ── Muzeum Złomu: pamiątki ze skrzynek ──────────────────────
// Unowned relics are weighted higher so the collection fills up, but
// duplicates still happen and are converted into a museum donation.
export function rollRelic(state, rng = Math.random) {
  const owned = new Set(state.relics || []);
  let total = 0;
  const weights = RELICS.map((def) => {
    const w = (Number(def.weight) || 1) * (owned.has(def.id) ? 1 : 1.75);
    total += w;
    return w;
  });
  let roll = rng() * total;
  for (let i = 0; i < RELICS.length; i++) {
    roll -= weights[i];
    if (roll <= 0) {
      const def = RELICS[i];
      const duplicate = owned.has(def.id);
      if (!duplicate) state.relics.push(def.id);
      return { def, duplicate };
    }
  }
  const def = RELICS[RELIC_KEYS.length - 1];
  const duplicate = owned.has(def.id);
  if (!duplicate) state.relics.push(def.id);
  return { def, duplicate };
}

export function relicById(id) {
  return RELIC_MAP[id] || null;
}

// ── Renowacja placu (prestiż: gwiazdy na stałe) ─────────────
export function renovationRequirement(state) {
  const stars = Math.max(0, Math.floor(Number(state.prestige?.stars) || 0));
  const renovations = Math.max(0, Math.floor(Number(state.prestige?.renovations) || 0));
  const required = (stars + 1) * RENOVATION_BASE_DELIVERED;
  const delivered = Number(state.stats?.totalDelivered) || 0;
  const reward = 1 + Math.floor(stars / 3);
  return {
    stars, renovations, required, delivered, reward,
    progress: Math.min(delivered, required),
    can: delivered >= required,
  };
}

export function performRenovation(state) {
  const req = renovationRequirement(state);
  if (!req.can) return { ok: false, reason: 'requirement', requirement: req };
  const keep = {
    stats: state.stats,
    achievements: state.achievements,
    relics: state.relics,
    settings: state.settings,
    prestige: state.prestige,
    createdAt: state.createdAt,
  };
  const fresh = createInitialState(Date.now());
  fresh.stats = keep.stats;
  fresh.achievements = keep.achievements;
  fresh.relics = keep.relics;
  fresh.settings = keep.settings;
  fresh.prestige = {
    stars: req.stars + req.reward,
    renovations: req.renovations + 1,
  };
  fresh.createdAt = keep.createdAt;
  fresh.lastSeen = Date.now();
  Object.assign(state, fresh);
  return { ok: true, stars: req.reward, totalStars: state.prestige.stars, renovations: state.prestige.renovations };
}

export function computeOffline(state, stats, now = Date.now()) {
  const away = Math.max(0, (now - state.lastSeen) / 1000);
  const effective = Math.min(away, OFFLINE_CAP_SECONDS);
  if (!(stats.autoRate > 0) || state.remaining <= 0 || effective <= 0) {
    return { away, effective, cans: 0, bottles: 0, money: 0, xp: 0 };
  }
  const efficiency = Math.max(0, Math.min(0.98, stats.offlineEfficiency ?? OFFLINE_EFFICIENCY));
  const cans = Math.min(state.remaining, Math.floor(stats.autoRate * effective * efficiency));
  const bottles = Math.floor(cans * 0.2);
  const money = roundMoney(cans * (stats.avgValue ?? stats.canValue));
  const xp = cans * (stats.avgXp ?? stats.xpCan ?? XP_CAN);
  return { away, effective, cans, bottles, money, xp };
}

export function applyOffline(state, offline) {
  if (offline.cans <= 0) return { levelsGained: 0 };
  state.remaining -= offline.cans;
  state.money = roundMoney(state.money + offline.money);
  state.stats.autoDelivered += offline.cans;
  state.stats.totalDelivered += offline.cans;
  const bottles = offline.bottles || 0;
  state.stats.bottlesDelivered = (state.stats.bottlesDelivered || 0) + bottles;
  state.stats.cansDelivered = (state.stats.cansDelivered || 0) + Math.max(0, offline.cans - bottles);
  state.stats.lifetimeEarned = roundMoney(state.stats.lifetimeEarned + offline.money);
  state.stats.offlineEarned = roundMoney(state.stats.offlineEarned + offline.money);
  const levelsGained = applyXp(state, offline.xp ?? offline.cans * (XP_CAN));
  state.lastSeen = Date.now();
  return { levelsGained };
}

export function resetGameState() {
  clearSave();
  return createInitialState();
}

export { XP_BOTTLE, XP_GOLD };
