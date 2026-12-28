// ---------------------------------------------------------------------------
// Rybna Przystań — główna logika gry
// ---------------------------------------------------------------------------
import {
  SAVE_KEY, ZONES, SPECIES, SPECIES_BY_ID, SPECIES_BY_ZONE, RARITY, UPGRADES, AMULETS,
  SHOP_GEAR, SHOP_GEAR_BY_ID, BAIT_PACKS, BAIT_BY_ID, SKILLS, SKILL_BY_ID,
  GEM_PACKS, GEM_PACK_BY_ID, GEM_OFFERS, GEM_OFFER_BY_ID, GEM_PERKS, GEM_PERK_BY_ID, DAILY_REWARDS,
  skillCost, skillTotalSpent, RESPEC_COST, MIN_CAST_TIME, MIN_REST_TIME, MAX_RHYTHM_LEVEL,
  QUESTS, PRESTIGE, MAX_NET_LEVEL, XP_BASE, LEVEL_BONUS,
  formatNumber, formatRate, formatMult, formatPercent, formatWeight, formatTime,
  formatClock, xpNeeded, rarityStars,
} from './data.js';
import { fishSVG } from './fish-art.js';
import { SceneRenderer } from './scene.js';
import { Sfx } from './audio.js';
import { PAYMENT_CONFIG, isDemoPayments, paymentMethodName, startCheckout } from './payments.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const COIN_SVG = '<svg class="coin-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffcf5c"/><circle cx="12" cy="12" r="7.3" fill="none" stroke="#d48420" stroke-width="1.6"/><path d="M7.2 12c1.9-2.8 4.8-2.8 6.9 0-2.1 2.8-5 2.8-6.9 0Zm6.9 0 2.5-2.4v4.8L14.1 12Z" fill="#9a5416"/></svg>';
const PEARL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#d9f1ff"/><circle cx="12" cy="12" r="7" fill="#f8fbff"/><circle cx="9.5" cy="9.5" r="2.6" fill="#fff"/><path d="M6 17c2-2 4-2.5 6-2.5s4 .5 6 2.5" fill="none" stroke="#ffc5df" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></svg>';
const GEM_SVG = '<svg class="gem-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h10l3.5 5.3L12 21 3.5 8.8 7 3.5Z" fill="currentColor"/><path d="M3.8 8.8h16.4M7 3.5l1.8 5.3L12 21l3.2-12.2L17 3.5M8.8 8.8 12 3.5l3.2 5.3" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"></use></svg>`;

const UPGRADE_ICONS = { rod: 'i-rod', bait: 'i-bait', net: 'i-net', luck: 'i-luck' };
const TONE_COLORS = { amber: '#ffc466', rose: '#ff8b7d', teal: '#5fe0cf', violet: '#c19cff' };
const MAX_BAIT_LEVEL = 40;
const MAX_BOOST_TIME = 3600;
const START_SKILL_POINTS = 1;
const PRESTIGE_SKILL_POINTS = 2;

function pearlWord(n) {
  if (n === 1) return 'perła';
  const d = n % 10, h = n % 100;
  if (d >= 2 && d <= 4 && !(h >= 12 && h <= 14)) return 'perły';
  return 'pereł';
}

function gemWord(n) {
  if (n === 1) return 'gem';
  const d = n % 10, h = n % 100;
  if (d >= 2 && d <= 4 && !(h >= 12 && h <= 14)) return 'gemy';
  return 'gemów';
}

// ------------------------------------------------------------------ state
function defaultState() {
  return {
    version: 3,
    coins: 0,
    pearls: 0,
    gems: 0,
    level: 1,
    xp: 0,
    zone: 0,
    unlocked: ZONES.map((_, i) => i === 0),
    upgrades: Object.fromEntries(UPGRADES.map((u) => [u.id, 0])),
    gear: Object.fromEntries(SHOP_GEAR.map((g) => [g.id, 0])),
    bait: null,
    skills: Object.fromEntries(SKILLS.map((sk) => [sk.id, 0])),
    skillPoints: START_SKILL_POINTS,
    perks: Object.fromEntries(GEM_PERKS.map((p) => [p.id, false])),
    gemPacks: {},
    daily: { lastClaim: '', streak: 0 },
    fish: {},
    questIndex: 0,
    stars: 0,
    prestiges: 0,
    boosts: { doubleCoins: 0, doubleCatch: 0 },
    sound: true,
    runEarned: 0,
    stats: {
      fishCaught: 0, earned: 0, rare: 0, golden: 0, upgradesBought: 0,
      playTime: 0, casts: 0, bestCatch: 0, gemsEarned: 0, gemsSpent: 0,
      chestsOpened: 0, purchases: 0, dailyClaims: 0,
    },
    seenIntro: false,
    lastSeen: Date.now(),
  };
}

let hadSave = false;

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    hadSave = true;
    const data = JSON.parse(raw);
    const base = defaultState();
    const st = { ...base, ...data };
    const num = (v, fallback = 0) => (Number.isFinite(Number(v)) ? Number(v) : fallback);
    st.coins = Math.max(0, num(data.coins));
    st.pearls = Math.max(0, Math.floor(num(data.pearls)));
    st.level = Math.max(1, Math.floor(num(data.level, 1)));
    st.xp = Math.max(0, num(data.xp));
    st.zone = clamp(Math.floor(num(data.zone)), 0, ZONES.length - 1);
    st.unlocked = ZONES.map((_, i) => Array.isArray(data.unlocked) ? Boolean(data.unlocked[i]) : i === 0);
    st.unlocked[0] = true;
    if (!st.unlocked[st.zone]) st.zone = 0;
    st.upgrades = {};
    for (const u of UPGRADES) {
      st.upgrades[u.id] = Math.max(0, Math.floor(num(data.upgrades?.[u.id], 0)));
    }
    st.fish = {};
    if (data.fish && typeof data.fish === 'object') {
      for (const [id, rec] of Object.entries(data.fish)) {
        if (!SPECIES_BY_ID[id] || !rec) continue;
        st.fish[id] = { count: Math.max(1, Math.floor(num(rec.count, 1))), best: Math.max(0, num(rec.best)) };
      }
    }
    st.questIndex = clamp(Math.floor(num(data.questIndex)), 0, QUESTS.length);
    st.stars = Math.max(0, Math.floor(num(data.stars)));
    st.prestiges = Math.max(0, Math.floor(num(data.prestiges)));
    st.boosts = { doubleCoins: Math.max(0, num(data.boosts?.doubleCoins)), doubleCatch: Math.max(0, num(data.boosts?.doubleCatch)) };
    st.gear = {};
    for (const g of SHOP_GEAR) {
      st.gear[g.id] = clamp(Math.floor(num(data.gear?.[g.id], 0)), 0, g.tiers.length - 1);
    }
    if (data.bait && BAIT_BY_ID[data.bait.id] && num(data.bait.casts) > 0) {
      st.bait = { id: data.bait.id, casts: Math.max(1, Math.floor(num(data.bait.casts))) };
    } else {
      st.bait = null;
    }
    st.skills = {};
    for (const sk of SKILLS) {
      st.skills[sk.id] = clamp(Math.floor(num(data.skills?.[sk.id], 0)), 0, sk.max);
    }
    if (data.skillPoints === undefined || data.skillPoints === null) {
      // starsze zapisy bez punktów umiejętności: oddaj punkty za poziomy i odbyte rejsy
      st.skillPoints = START_SKILL_POINTS + Math.max(0, st.level - 1) + st.prestiges * PRESTIGE_SKILL_POINTS;
    } else {
      st.skillPoints = Math.max(0, Math.floor(num(data.skillPoints)));
    }
    st.sound = data.sound !== false;
    st.runEarned = Math.max(0, num(data.runEarned));
    st.gems = Math.max(0, Math.floor(num(data.gems)));
    st.perks = {};
    for (const p of GEM_PERKS) st.perks[p.id] = Boolean(data.perks?.[p.id]);
    st.gemPacks = {};
    if (data.gemPacks && typeof data.gemPacks === 'object') {
      for (const p of GEM_PACKS) st.gemPacks[p.id] = Math.max(0, Math.floor(num(data.gemPacks[p.id])));
    }
    const lastClaim = typeof data.daily?.lastClaim === 'string' ? data.daily.lastClaim : '';
    st.daily = {
      lastClaim: /^\d{4}-\d{2}-\d{2}$/.test(lastClaim) ? lastClaim : '',
      streak: Math.max(0, Math.floor(num(data.daily?.streak))),
    };
    st.stats = { ...base.stats, ...(data.stats || {}) };
    for (const k of Object.keys(st.stats)) st.stats[k] = Math.max(0, num(st.stats[k]));
    st.seenIntro = Boolean(data.seenIntro);
    st.lastSeen = num(data.lastSeen, Date.now());
    st.version = 3;
    return st;
  } catch (err) {
    console.warn('Nie udało się wczytać zapisu:', err);
    return null;
  }
}

let state = loadGame() || defaultState();

// ------------------------------------------------------------------ derived
const upgLvl = (id) => state.upgrades[id] || 0;
const skillRank = (id) => state.skills[id] || 0;
const hasPerk = (id) => Boolean(state.perks && state.perks[id]);

function gemCoinMult() { return hasPerk('compass') ? 1.15 : 1; }

function gearOf(id) {
  const g = SHOP_GEAR_BY_ID[id];
  if (!g) return {};
  const idx = clamp(Math.floor(state.gear[id] || 0), 0, g.tiers.length - 1);
  return g.tiers[idx];
}

function nextGearOf(id) {
  const g = SHOP_GEAR_BY_ID[id];
  if (!g) return null;
  const idx = clamp(Math.floor(state.gear[id] || 0), 0, g.tiers.length - 1);
  return g.tiers[idx + 1] || null;
}

function activeBait() {
  if (!state.bait || state.bait.casts <= 0) return null;
  return BAIT_BY_ID[state.bait.id] || null;
}

function baitPower() { return 1 + skillRank('baitmaster') * 0.1; }

function baitValueMult(useBait = true) {
  if (!useBait) return 1;
  const b = activeBait();
  return b && b.valueMult ? 1 + (b.valueMult - 1) * baitPower() : 1;
}

function baitRareMult(useBait = true) {
  if (!useBait) return 1;
  const b = activeBait();
  return b && b.rareMult ? 1 + (b.rareMult - 1) * baitPower() : 1;
}

function baitGoldenAdd() {
  const b = activeBait();
  return b && b.goldenAdd ? b.goldenAdd * baitPower() : 0;
}

function collectorMult() {
  const perSpecies = upgLvl('collector') * 0.01 + skillRank('collector') * 0.005;
  return 1 + uniqueCaught() * perSpecies;
}
function rareValueMult(sp) {
  if (sp.rarity < 3) return 1;
  return (1 + upgLvl('trophy') * 0.25 + skillRank('treasure') * 0.08) * (hasPerk('trophy') ? 1.2 : 1);
}
function rodUpgradeMult() { return Math.pow(1.42, upgLvl('rod')); }
function rodMult() {
  return rodUpgradeMult() * (gearOf('shopRod').valueMult || 1) * (1 + skillRank('eye') * 0.05) * collectorMult();
}

function rawCastDuration() {
  return 3.2 * Math.pow(0.93, upgLvl('bait')) * (gearOf('reel').castMult || 1);
}
function castDuration() {
  return Math.max(MIN_CAST_TIME, rawCastDuration() * Math.max(0.35, 1 - skillRank('patience') * 0.03));
}
function restDuration() {
  return Math.max(MIN_REST_TIME, 0.45 - upgLvl('rhythm') * 0.02 - skillRank('swift') * 0.02);
}
function xpMult() {
  return (1 + upgLvl('sonar') * 0.08) * (gearOf('journal').xpMult || 1) * (1 + skillRank('scholar') * 0.08);
}
function baitCastsBonus() {
  return gearOf('baitbox').baitCasts || 0;
}

function netChance() { return Math.min(0.75, upgLvl('net') * (0.75 / MAX_NET_LEVEL)); }
function extraFishChance() {
  return Math.min(0.95, netChance() + (gearOf('line').extraFish || 0) + skillRank('hook') * 0.015 + (hasPerk('net') ? 0.05 : 0));
}
function goldenChance() {
  return 0.004 + upgLvl('luck') * 0.0025 + skillRank('gold') * 0.0004 + baitGoldenAdd();
}
function starMult() { return 1 + state.stars * PRESTIGE.starBonus; }
function levelMult() { return 1 + (state.level - 1) * LEVEL_BONUS; }
function boostMult(id) { return state.boosts[id] > 0 ? 2 : 1; }

function questCoinBonus() { return 1 + skillRank('merchant') * 0.08; }
function offlineProfile() {
  const cooler = gearOf('cooler');
  return {
    hours: (cooler.offlineHours || 8) + (hasPerk('cooler') ? 2 : 0),
    eff: Math.min(1, (cooler.offlineEff ?? 0.55) + (hasPerk('cooler') ? 0.1 : 0)),
    merchantMult: 1 + skillRank('merchant') * 0.08,
  };
}
function totalSkillSpent() {
  return SKILLS.reduce((sum, sk) => sum + skillTotalSpent(skillRank(sk.id)), 0);
}

function upgradeCost(id) {
  const u = UPGRADES.find((x) => x.id === id);
  return Math.floor(u.baseCost * Math.pow(u.costRate, upgLvl(id)));
}

function upgradeMaxed(id) {
  if (id === 'net') return upgLvl('net') >= MAX_NET_LEVEL;
  if (id === 'bait') return rawCastDuration() <= MIN_CAST_TIME + 0.0001 || upgLvl('bait') >= MAX_BAIT_LEVEL;
  if (id === 'rhythm') return upgLvl('rhythm') >= MAX_RHYTHM_LEVEL || restDuration() <= MIN_REST_TIME + 0.0001;
  return false;
}

function unlockedCount() { return state.unlocked.filter(Boolean).length; }
function uniqueCaught() { return Object.keys(state.fish).length; }

function questValue(type) {
  switch (type) {
    case 'fish': return state.stats.fishCaught;
    case 'upgrades': return state.stats.upgradesBought;
    case 'earned': return state.stats.earned;
    case 'zone': return unlockedCount();
    case 'rare': return state.stats.rare;
    case 'golden': return state.stats.golden;
    case 'species': return uniqueCaught();
    default: return 0;
  }
}

function boostMultLabel() {
  const active = [];
  if (state.boosts.doubleCoins > 0) active.push('×2 monety');
  if (state.boosts.doubleCatch > 0) active.push('+1 ryba');
  const bait = activeBait();
  if (bait) active.push(`${bait.name} ×${state.bait.casts}`);
  return active.join(' · ');
}

function zoneWeights(zoneIndex, useBait = true) {
  const luck = upgLvl('luck');
  const hunter = 1 + skillRank('hunter') * 0.08;
  const rareBait = baitRareMult(useBait);
  const lantern = gearOf('lantern').rareWeight || 1;
  return SPECIES_BY_ZONE[zoneIndex].map((sp) => ({
    sp,
    w: RARITY[sp.rarity].weight * (1 + luck * (sp.rarity - 1) * 0.045) * (sp.rarity > 1 ? hunter * rareBait * lantern : 1),
  }));
}

function pickSpecies(zoneIndex) {
  const list = zoneWeights(zoneIndex);
  const total = list.reduce((s, e) => s + e.w, 0);
  let r = Math.random() * total;
  for (const e of list) {
    r -= e.w;
    if (r <= 0) return e.sp;
  }
  return list[list.length - 1].sp;
}

function avgCoinsPerCast(zoneIndex = state.zone, useBait = true) {
  const list = zoneWeights(zoneIndex, useBait);
  const total = list.reduce((s, e) => s + e.w, 0);
  const avgBase = list.reduce((s, e) => s + e.w * e.sp.base * rareValueMult(e.sp), 0) / total;
  const fishPerCast = 1 + extraFishChance() + (state.boosts.doubleCatch > 0 ? 1 : 0);
  const goldChance = useBait ? goldenChance() : Math.max(0, goldenChance() - baitGoldenAdd());
  const goldExpected = 1 + goldChance * 4; // złota ryba = ×5 wartości (czyli +4×)
  const valueBait = baitValueMult(useBait);
  return avgBase * ZONES[zoneIndex].mult * rodMult() * levelMult() * starMult() * valueBait * fishPerCast * goldExpected * gemCoinMult();
}

function incomePerSecond() {
  return avgCoinsPerCast() * boostMult('doubleCoins') / (castDuration() + restDuration());
}

// ------------------------------------------------------------------ DOM refs
const sceneCanvas = $('sceneCanvas');
const fxLayer = $('fxLayer');
const castBtn = $('castBtn');
const castTitle = $('castTitle');
const castTime = $('castTime');
const castFill = $('castFill');
const castKnob = $('castKnob');
const castRate = $('castRate');
const catchToast = $('catchToast');
const levelupBanner = $('levelupBanner');
const boostStack = $('boostStack');
const questFloat = $('questFloat');
const questMobile = $('questMobile');
const paneUpgrades = $('pane-upgrades');
const paneShop = $('pane-shop');
const paneSkills = $('pane-skills');
const paneGems = $('pane-gems');
const paneAtlas = $('pane-atlas');
const paneVoyage = $('pane-voyage');
const tabBody = $('tabBody');
const modalBackdrop = $('modalBackdrop');
const modal = $('modal');
const toastStack = $('toastStack');
const soundBtn = $('soundBtn');
const settingsBtn = $('settingsBtn');
const dailyBtn = $('dailyBtn');
const dailyDot = $('dailyDot');
const coinPill = $('coinPill');
const gemPill = $('gemPill');
const pearlPill = $('pearlPill');

const renderer = new SceneRenderer(sceneCanvas);
const sfx = new Sfx(state.sound);

// ------------------------------------------------------------------ runtime
let cast = { phase: 'cast', elapsed: 0, duration: 3.2, targetX: 0.42 };
let lastTs = 0;
let uiAccum = 0;
let atlasFilter = 'all';
let atlasDirty = true;
let catchToastTimer = 0;
let levelBannerTimer = 0;
let resetArmTimer = 0;
let resetArmed = false;
let questHtmlCache = '';
let boostHtmlCache = null;
let lastQuestDoneKey = '';
let pendingOffline = null;
let activeTab = 'upgrades';
let pendingCheckout = null;
let checkoutBusy = false;
let checkoutResult = null;
let pendingChest = null;
let dailyToast = '';

// ------------------------------------------------------------------ helpers
function setText(el, text) {
  if (el && el._txt !== text) { el.textContent = text; el._txt = text; }
}
function setStyle(el, prop, value) {
  if (!el) return;
  const key = '_s_' + prop;
  if (el[key] !== value) { el.style[prop] = value; el[key] = value; }
}
function setClass(el, cls, on) {
  if (el) el.classList.toggle(cls, Boolean(on));
}

function save(updateSeen = true) {
  if (updateSeen) state.lastSeen = Date.now();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (err) { /* ignore quota */ }
}

function showToast(text, tone = '', iconId = 'i-spark') {
  const el = document.createElement('div');
  el.className = 'toast ' + tone;
  el.innerHTML = `${icon(iconId)}<span>${text}</span>`;
  toastStack.appendChild(el);
  while (toastStack.children.length > 3) toastStack.firstElementChild.remove();
  setTimeout(() => {
    el.classList.add('leaving');
    setTimeout(() => el.remove(), 320);
  }, 2600);
}

function rewardLabel(reward) {
  if (reward.coins) return `${COIN_SVG.replace('class="coin-svg" ', '')}${formatNumber(Math.round(reward.coins * questCoinBonus()))}`;
  if (reward.pearls) return `${PEARL_SVG}${reward.pearls} ${pearlWord(reward.pearls)}`;
  return '';
}

function skillPointWord(n) {
  if (n === 1) return 'punkt umiejętności';
  const d = n % 10, h = n % 100;
  if (d >= 2 && d <= 4 && !(h >= 12 && h <= 14)) return 'punkty umiejętności';
  return 'punktów umiejętności';
}

function bumpPill(el) {
  if (!el) return;
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

function grantCoins(amount) {
  if (amount <= 0) return;
  const v = Math.round(amount);
  state.coins += v;
  state.stats.earned += v;
  state.runEarned += v;
  bumpPill(coinPill);
}

function grantGems(amount) {
  const v = Math.max(0, Math.floor(Number(amount) || 0));
  if (v <= 0) return 0;
  state.gems += v;
  state.stats.gemsEarned += v;
  bumpPill(gemPill);
  return v;
}

function spendGems(amount) {
  const v = Math.max(0, Math.floor(Number(amount) || 0));
  if (state.gems < v) return false;
  state.gems -= v;
  state.stats.gemsSpent += v;
  return true;
}

function addBoost(id, seconds) {
  if (!id || !(seconds > 0)) return 0;
  const before = state.boosts[id] || 0;
  state.boosts[id] = Math.min(MAX_BOOST_TIME, before + seconds);
  return state.boosts[id] - before;
}

// ------------------------------------------------------------------ dzienna nagroda
function dateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function dateKeyTime(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).getTime();
}

function dayGap(fromKey, toKey) {
  return Math.round((dateKeyTime(toKey) - dateKeyTime(fromKey)) / 86400000);
}

function dailyInfo() {
  const last = state.daily.lastClaim;
  const streak = state.daily.streak || 0;
  if (!last) return { available: true, claimedToday: false, streak: 0, nextDay: 1, currentDay: 1, broken: false, gap: null };
  const gap = dayGap(last, dateKey());
  if (gap <= 0) {
    const current = ((Math.max(1, streak) - 1) % 7) + 1;
    return { available: false, claimedToday: true, streak, nextDay: current, currentDay: current, broken: false, gap };
  }
  if (gap === 1) {
    const next = (streak % 7) + 1;
    return { available: true, claimedToday: false, streak, nextDay: next, currentDay: next, broken: false, gap };
  }
  return { available: true, claimedToday: false, streak: 0, nextDay: 1, currentDay: 1, broken: true, gap };
}

function updateDailyUi() {
  const info = dailyInfo();
  if (dailyBtn) dailyBtn.classList.toggle('has-reward', info.available);
  if (dailyDot) dailyDot.style.display = info.available ? '' : 'none';
  if (gemPill) gemPill.classList.toggle('has-daily', info.available);
  const banner = $('dailyBanner');
  if (banner) banner.classList.toggle('ready', info.available);
}

// ------------------------------------------------------------------ skrzynie
function rollChest(kind = 'chest') {
  const royal = kind === 'royal' || kind === 'royalChest';
  const rnd = Math.random;
  const loot = { kind: royal ? 'royalChest' : 'chest', coins: 0, pearls: 0, gems: 0, boosts: [], bait: null };
  if (royal) {
    loot.coins = Math.max(4000, Math.floor(incomePerSecond() * (1500 + rnd() * 1800)));
    loot.pearls = 3 + Math.floor(rnd() * 5);
    if (rnd() < 0.65) loot.gems = 18 + Math.floor(rnd() * 28);
    loot.boosts.push({ id: 'doubleCoins', duration: 300 + Math.floor(rnd() * 301) });
    if (rnd() < 0.6) loot.boosts.push({ id: 'doubleCatch', duration: 120 + Math.floor(rnd() * 121) });
    if (rnd() < 0.65) loot.bait = { id: rnd() < 0.5 ? 'celestial' : 'cosmic', casts: 8 + Math.floor(rnd() * 8) };
  } else {
    loot.coins = Math.max(400, Math.floor(incomePerSecond() * (300 + rnd() * 600)));
    if (rnd() < 0.72) loot.pearls = 1 + Math.floor(rnd() * 3);
    if (rnd() < 0.36) loot.gems = 5 + Math.floor(rnd() * 11);
    loot.boosts.push({ id: rnd() < 0.6 ? 'doubleCoins' : 'doubleCatch', duration: 120 + Math.floor(rnd() * 181) });
    if (rnd() < 0.34) loot.bait = { id: rnd() < 0.5 ? 'feast' : 'sun', casts: 5 + Math.floor(rnd() * 6) };
  }
  return loot;
}

function applyChestLoot(loot) {
  const parts = [];
  if (loot.coins > 0) {
    grantCoins(loot.coins);
    parts.push(`${COIN_SVG}<span>+${formatNumber(loot.coins)} monet</span>`);
  }
  if (loot.gems > 0) {
    const g = grantGems(loot.gems);
    parts.push(`${GEM_SVG}<span>+${formatNumber(g)} ${gemWord(g)}</span>`);
  }
  if (loot.pearls > 0) {
    state.pearls += loot.pearls;
    parts.push(`${PEARL_SVG}<span>+${loot.pearls} ${pearlWord(loot.pearls)}</span>`);
  }
  for (const b of loot.boosts) {
    const added = addBoost(b.id, b.duration);
    const name = b.id === 'doubleCatch' ? '+1 ryba' : '×2 monety';
    parts.push(`${icon(b.id === 'doubleCatch' ? 'i-hook' : 'i-star')}<span>${name} na ${formatTime(added)}</span>`);
  }
  if (loot.bait) {
    const b = BAIT_BY_ID[loot.bait.id];
    if (b) {
      const total = loot.bait.casts + baitCastsBonus();
      if (state.bait && state.bait.id === b.id) state.bait.casts += total;
      else state.bait = { id: b.id, casts: total };
      parts.push(`${icon(b.icon)}<span>${b.name} · ${total} zarzutów</span>`);
      boostHtmlCache = null;
      updateBoostUi();
    }
  }
  return parts;
}

function addXp(amount) {
  if (amount <= 0) return;
  state.xp += amount;
  let gained = 0;
  while (state.xp >= xpNeeded(state.level)) {
    state.xp -= xpNeeded(state.level);
    state.level += 1;
    state.pearls += 1;
    state.skillPoints += 1;
    gained += 1;
  }
  if (gained > 0) {
    onLevelUp(gained);
    if (activeTab === 'skills') renderSkills();
  }
}

function onLevelUp(gained) {
  sfx.levelUp();
  levelupBanner.innerHTML = `${icon('i-star')}<span>Poziom ${state.level}!${gained > 1 ? ` (+${gained})` : ''}</span>`;
  levelupBanner.classList.remove('show');
  void levelupBanner.offsetWidth;
  levelupBanner.classList.add('show');
  clearTimeout(levelBannerTimer);
  levelBannerTimer = setTimeout(() => levelupBanner.classList.remove('show'), 2000);
  showToast(`Poziom ${state.level}! +${gained} ${pearlWord(gained)}, +${gained} ${skillPointWord(gained)} i +4% monet`, 'pink', 'i-star');
  spawnLevelFx();
}

function spawnLevelFx() {
  const cx = renderer.w / 2;
  const cy = renderer.h * 0.42;
  for (let i = 0; i < 14; i++) {
    const spark = document.createElement('div');
    spark.className = 'fx-spark';
    spark.style.left = cx + 'px';
    spark.style.top = cy + 'px';
    fxLayer.appendChild(spark);
    const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
    const dist = 60 + Math.random() * 90;
    spark.animate(
      [
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(0.2)`, opacity: 0 },
      ],
      { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)' },
    ).onfinish = () => spark.remove();
  }
}

// ------------------------------------------------------------------ modals
function openModal(html, kind = '') {
  modal.innerHTML = html;
  modal.dataset.kind = kind;
  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  modal.dataset.kind = '';
  pendingCheckout = null;
  checkoutResult = null;
  checkoutBusy = false;
  pendingChest = null;
  dailyToast = '';
  resetArmed = false;
  clearTimeout(resetArmTimer);
}
const modalCloseBtn = `<button class="modal-close" type="button" data-action="close-modal" aria-label="Zamknij">${icon('i-close')}</button>`;

function openIntroModal() {
  openModal(`
    ${modalCloseBtn}
    <div class="modal-icon gold">${icon('i-hook')}</div>
    <h2>Witamy w Rybnej Przystani!</h2>
    <p class="modal-lead">Twój rybak łowi <b>automatycznie</b>, nawet gdy nie patrzysz. Ty decydujesz, jak szybko rozwiniesz przystań.</p>
    <div class="modal-stats">
      <div class="modal-stat">${icon('i-hook')}<strong>Auto</strong><small>ciągły połów</small></div>
      <div class="modal-stat">${icon('i-compass')}<strong>${ZONES.length}</strong><small>łowisk</small></div>
      <div class="modal-stat">${icon('i-book')}<strong>${SPECIES.length}</strong><small>gatunków</small></div>
    </div>
    <div class="help-card">
      <h4>${icon('i-spark')}Jak grać?</h4>
      <p>Kliknij wielki przycisk lub naciśnij <kbd>Spacja</kbd>, aby podciągnąć linkę (<b>−0,8 s</b>). Ryby sprzedają się same — monety wydaj na ulepszenia, <b>stały sprzęt</b>, przynęty i nowe łowiska. W <b>Sklepie</b> kupisz trwałe ulepszenia, w <b>Skillach</b> wydasz punkty z poziomów, a w zakładce <b>Gemy</b> znajdziesz pakiety premium, skrzynie, boostery i codzienną nagrodę. Perły przydają się na amulety i reset umiejętności.</p>
    </div>
    <div class="modal-actions">
      <button class="btn-primary" type="button" data-action="close-modal">${icon('i-hook')}Zaczynajmy!</button>
    </div>
  `, 'intro');
}

function openOfflineModal(info) {
  const totalAway = info.actualAway ?? info.away;
  const capped = totalAway > info.away + 1;
  const eff = info.eff ?? 1;
  openModal(`
    ${modalCloseBtn}
    <div class="modal-icon gold">${icon('i-moon')}</div>
    <h2>Twój rybak nie próżnował!</h2>
    <p class="modal-lead">Nie było Cię <b>${formatTime(totalAway)}</b>. Rybak pracował przez <b>${formatTime(info.away)}</b>${capped ? ` (limit chłodni: ${info.capHours} godz.)` : ''} z wydajnością <b>${formatPercent(eff)}</b> i zarobił <b>${formatNumber(info.coins)} monet</b>.</p>
    <div class="modal-stats">
      <div class="modal-stat">${icon('i-star')}<strong>${formatNumber(info.coins)}</strong><small>monet</small></div>
      <div class="modal-stat">${icon('i-hook')}<strong>${formatNumber(info.fish)}</strong><small>ryb</small></div>
      <div class="modal-stat">${icon('i-clock')}<strong>${formatTime(info.away)}</strong><small>czasu pracy</small></div>
    </div>
    <div class="modal-actions">
      <button class="btn-primary" type="button" data-action="close-modal">${icon('i-check')}Odbierz</button>
    </div>
  `, 'offline');
}

function openFishModal(sp) {
  const rec = state.fish[sp.id];
  const locked = !rec;
  const zone = ZONES[sp.zone];
  let statsHtml;
  if (locked) {
    statsHtml = `
      <div><strong>?</strong><small>Złowiono</small></div>
      <div><strong>?</strong><small>Rekord</small></div>
      <div><strong>${formatNumber(sp.base)}</strong><small>Wartość bazowa</small></div>`;
  } else {
    statsHtml = `
      <div><strong>${formatNumber(rec.count)}</strong><small>Złowiono</small></div>
      <div><strong>${formatWeight(rec.best)}</strong><small>Rekord</small></div>
      <div><strong>${formatNumber(sp.base)}</strong><small>Wartość bazowa</small></div>`;
  }
  openModal(`
    ${modalCloseBtn}
    <div class="fish-detail">
      <div class="fish-detail-art r${sp.rarity}${locked ? ' locked' : ''}">
        <span class="fish-detail-badge r${sp.rarity}">${locked ? 'Nieodkryta' : RARITY[sp.rarity].label}</span>
        ${fishSVG(sp)}
      </div>
      <h2>${locked ? '???' : sp.name}</h2>
      <div class="stars-line">${rarityStars(sp.rarity)}</div>
      <p class="desc">${locked ? `Ten gatunek wciąż ukrywa się przed Tobą. Spróbuj szczęścia na łowisku <b>${zone.name}</b> (${zone.climate.toLowerCase()}).` : sp.desc}</p>
      <div class="fish-detail-stats">${statsHtml}</div>
      <div class="modal-actions">
        <button class="btn-primary" type="button" data-action="close-modal">${locked ? 'Poszukam go!' : 'Piękna ryba!'}</button>
      </div>
    </div>
  `, 'fish');
}

function settingsHtml() {
  const s = state.stats;
  return `
    ${modalCloseBtn}
    <div class="modal-settings">
      <h2>Ustawienia</h2>
      <p class="modal-lead">Dostosuj grę i sprawdź swoje statystyki.</p>
      <button class="setting-row" type="button" data-action="toggle-sound">
        <span><strong>Dźwięki gry</strong><small>Delikatne melodie połowu i ulepszeń</small></span>
        <span class="switch ${state.sound ? 'on' : ''}" aria-hidden="true"></span>
      </button>
      <div class="help-card">
        <h4>${icon('i-spark')}Skróty i wskazówki</h4>
        <p><kbd>Spacja</kbd> — podciągnij linkę (−0,8 s).<br>Auto-łów działa cały czas, a postęp zapisuje się automatycznie. Po powrocie rybak odda połowy z czasu nieobecności (do ${offlineProfile().hours} godz., wydajność ${formatPercent(offlineProfile().eff)}). Chłodnia i skille zwiększają ten zysk.</p>
      </div>
      <div class="settings-stats">
        <div><strong>${formatNumber(s.fishCaught)}</strong><small>Złowione ryby</small></div>
        <div><strong>${formatNumber(s.earned)}</strong><small>Zarobione monety</small></div>
        <div><strong>${formatNumber(uniqueCaught())}/${SPECIES.length}</strong><small>Atlas</small></div>
        <div><strong>${formatTime(s.playTime)}</strong><small>Czas gry</small></div>
        <div><strong>${formatNumber(s.golden)}</strong><small>Złote rybki</small></div>
        <div><strong>${state.stars} ★</strong><small>Gwiazdy emerytalne</small></div>
      </div>
      <div class="modal-actions">
        <button class="btn-ghost danger ${resetArmed ? 'armed' : ''}" type="button" data-action="reset-save">${resetArmed ? 'Na pewno? Kliknij ponownie' : 'Resetuj postęp'}</button>
        <button class="btn-primary" type="button" data-action="close-modal">Zamknij</button>
      </div>
      <p class="settings-reset-note">Reset czyści monety, poziomy, atlas i zwykłe ulepszenia. Gemy, stałe ulepszenia z gemów, kupione paczki i codzienna seria zostają.</p>
    </div>
  `;
}

function openSettings() {
  resetArmed = false;
  openModal(settingsHtml(), 'settings');
}

function openPrestigeModal() {
  const gain = PRESTIGE.starsFor(state.runEarned);
  if (gain <= 0) {
    sfx.error();
    showToast(`Potrzebujesz ${formatNumber(PRESTIGE.threshold)} monet w tym rejsie, aby odpocząć`, '', 'i-clock');
    return;
  }
  openModal(`
    ${modalCloseBtn}
    <div class="modal-icon gold">${icon('i-star')}</div>
    <h2>Nowy rejs?</h2>
    <p class="modal-lead">Zaczniesz od <b>poziomu 1</b>, z pustą skrzynką i tylko pierwszym łowiskiem. Zachowasz atlas, perły, zadania, statystyki, <b>stały sprzęt</b>, umiejętności oraz <b>${state.stars + gain} gwiazd</b> (+${Math.round((state.stars + gain) * PRESTIGE.starBonus * 100)}% monet na zawsze). Otrzymasz też <b>+${PRESTIGE_SKILL_POINTS} pkt umiejętności</b>.</p>
    <div class="modal-stats">
      <div class="modal-stat">${icon('i-star')}<strong>+${gain} ★</strong><small>zdobyte gwiazdy</small></div>
      <div class="modal-stat">${icon('i-spark')}<strong>+${PRESTIGE_SKILL_POINTS} pkt</strong><small>na umiejętności</small></div>
      <div class="modal-stat">${icon('i-book')}<strong>${uniqueCaught()}/${SPECIES.length}</strong><small>atlas zostaje</small></div>
    </div>
    <div class="modal-actions">
      <button class="btn-primary" type="button" data-action="prestige-confirm">${icon('i-compass')}Tak, nowy rejs!</button>
      <button class="btn-ghost" type="button" data-action="close-modal">Jeszcze nie</button>
    </div>
  `, 'prestige');
}

// ------------------------------------------------------------------ sklep z gemami: płatność, skrzynia, nagroda dzienna
function checkoutHtml() {
  const pack = pendingCheckout ? GEM_PACK_BY_ID[pendingCheckout.packId] : null;
  if (!pack) return '';

  if (checkoutResult) {
    return `
      ${modalCloseBtn}
      <div class="modal-icon gem">${GEM_SVG}</div>
      <h2>Gemy dodane!</h2>
      <p class="modal-lead">Paczka <b>${pack.name}</b> jest już w Twojej sakiewce. Wydaj gemy na skrzynie, boostery, przynęty premium i stałe ulepszenia.</p>
      <div class="checkout-success">
        <span class="checkout-success-gems">${GEM_SVG}<b>+${formatNumber(checkoutResult.amount)}</b></span>
        <small>${checkoutResult.first ? 'w tym jednorazowy bonus pierwszego zakupu' : 'zakup zakończony'} · nr ${checkoutResult.orderId}</small>
      </div>
      <div class="modal-actions">
        <button class="btn-primary" type="button" data-action="gem-success">${icon('i-gem')}Do sklepu</button>
        <button class="btn-ghost" type="button" data-action="close-modal">Zamknij</button>
      </div>
    `;
  }

  const first = !(state.gemPacks[pack.id] > 0);
  const total = pack.base + pack.bonus + (first ? pack.firstBonus : 0);
  const methods = PAYMENT_CONFIG.methods.map((m) => `
    <button class="pay-method ${pendingCheckout.method === m.id ? 'active' : ''}" type="button" data-action="gem-method" data-method="${m.id}" ${checkoutBusy ? 'disabled' : ''}>
      <strong>${m.name}</strong><small>${m.hint}</small>
    </button>`).join('');

  return `
    ${modalCloseBtn}
    <div class="modal-icon gem">${GEM_SVG}</div>
    <h2>Doładuj gemy</h2>
    <p class="modal-lead">Paczka <b>${pack.name}</b> · <b>${formatNumber(total)} ${gemWord(total)}</b>${first ? ` <span class="first-tag">×2 pierwszy zakup</span>` : ''}</p>
    <div class="checkout-summary">
      <div><span>Paczka</span><strong>${pack.base}${pack.bonus ? ` + ${pack.bonus}` : ''} gemów</strong></div>
      ${first ? `<div><span>Bonus pierwszego zakupu</span><strong>+${pack.firstBonus}</strong></div>` : ''}
      <div class="checkout-total"><span>Razem otrzymasz</span><strong>${GEM_SVG}${formatNumber(total)}</strong></div>
    </div>
    <div class="pay-methods-label">Wybierz metodę płatności</div>
    <div class="pay-methods">${methods}</div>
    ${isDemoPayments() ? `<p class="checkout-demo-note">${icon('i-spark')}Tryb demonstracyjny — żadne prawdziwe pieniądze nie zostaną pobrane. Sklep i saldo działają w pełni.</p>` : `<p class="checkout-demo-note">Płatność obsługiwana bezpiecznie przez operatora.</p>`}
    <div class="modal-actions">
      <button class="btn-primary checkout-pay" id="checkoutPayBtn" type="button" data-action="gem-pay" ${checkoutBusy ? 'disabled' : ''}>${checkoutBusy ? '<span class="spinner"></span>Przetwarzanie…' : `${icon('i-gem')}Zapłać ${pack.priceLabel}`}</button>
      <button class="btn-ghost" type="button" data-action="close-modal" ${checkoutBusy ? 'disabled' : ''}>Anuluj</button>
    </div>
  `;
}

function openCheckout(packId) {
  const pack = GEM_PACK_BY_ID[packId];
  if (!pack) return;
  pendingCheckout = { packId, method: PAYMENT_CONFIG.methods[0]?.id || 'blik' };
  checkoutBusy = false;
  checkoutResult = null;
  sfx.unlock();
  openModal(checkoutHtml(), 'checkout');
}

async function confirmCheckout() {
  if (checkoutBusy || !pendingCheckout || checkoutResult) return;
  const pack = GEM_PACK_BY_ID[pendingCheckout.packId];
  if (!pack) return;
  const method = pendingCheckout.method;
  checkoutBusy = true;
  const payBtn = $('checkoutPayBtn');
  if (payBtn) {
    payBtn.disabled = true;
    payBtn.innerHTML = '<span class="spinner"></span>Przetwarzanie…';
  }
  modal.querySelectorAll('[data-action="gem-method"]').forEach((b) => { b.disabled = true; });
  try {
    const result = await startCheckout(pack, method);
    if (!pendingCheckout || pendingCheckout.packId !== pack.id) { checkoutBusy = false; return; }
    checkoutBusy = false;
    if (!result.ok) {
      modal.innerHTML = checkoutHtml();
      return;
    }
    const first = !(state.gemPacks[pack.id] > 0);
    const amount = pack.base + pack.bonus + (first ? pack.firstBonus : 0);
    state.gemPacks[pack.id] = (state.gemPacks[pack.id] || 0) + 1;
    state.stats.purchases += 1;
    grantGems(amount);
    checkoutResult = { amount, first, orderId: result.orderId, method: paymentMethodName(method) };
    sfx.quest();
    showToast(`+${formatNumber(amount)} ${gemWord(amount)} · ${pack.name}`, 'violet', 'i-gem');
    updateHud();
    updateDailyUi();
    if (activeTab === 'gems') renderGems();
    save();
    modal.innerHTML = checkoutHtml();
  } catch (err) {
    checkoutBusy = false;
    if (modal.dataset.kind === 'checkout' && pendingCheckout) modal.innerHTML = checkoutHtml();
    sfx.error();
    showToast('Płatność nie powiodła się. Spróbuj ponownie.', '', 'i-clock');
  }
}

function dailyRewardIcon(r) {
  if (r.chest) return icon('i-chest');
  if (r.gems) return GEM_SVG;
  if (r.coinsSec) return COIN_SVG;
  if (r.pearls) return PEARL_SVG;
  if (r.boost) return icon(r.boost.id === 'doubleCatch' ? 'i-hook' : 'i-star');
  return icon('i-gift');
}

function dailyHtml() {
  const info = dailyInfo();
  const cards = DAILY_REWARDS.map((r) => {
    let status = 'future';
    if (info.claimedToday) {
      if (r.day < info.currentDay) status = 'claimed';
      else if (r.day === info.currentDay) status = 'claimed today';
    } else if (!info.broken) {
      if (r.day < info.nextDay) status = 'claimed';
      else if (r.day === info.nextDay) status = 'today';
    } else if (r.day === 1) status = 'today';
    return `<div class="daily-day ${status.replace(' ', ' is-')}">
      <span class="dnum">Dzień ${r.day}</span>
      <span class="dicon">${dailyRewardIcon(r)}</span>
      <strong>${r.label}</strong>
      ${status.startsWith('claimed') ? `<span class="dcheck">${icon('i-check')}</span>` : ''}
    </div>`;
  }).join('');

  const claimed = dailyToast
    ? `<div class="daily-claimed"><span class="daily-claimed-title">${icon('i-check')}Odebrano nagrodę!</span><div class="loot-list">${dailyToast.split('|').map((p) => `<div class="loot-item">${p}</div>`).join('')}</div></div>`
    : '';

  return `
    ${modalCloseBtn}
    <div class="modal-icon gift">${icon('i-gift')}</div>
    <h2>Codzienna nagroda</h2>
    <p class="modal-lead">${info.claimedToday
    ? `Wracaj jutro po kolejną nagrodę! ${info.streak > 1 ? `Twoja seria: <b>${info.streak} dni</b>.` : ''}`
    : info.broken
      ? `Twoja seria została przerwana — zaczynasz od <b>dnia 1</b>. Odbierz nagrodę i wracaj codziennie!`
      : `Dzień <b>${info.nextDay} z 7</b> czeka na Ciebie.${info.streak > 0 ? ` Seria: <b>${info.streak} ${info.streak === 1 ? 'dzień' : 'dni'}</b>.` : ''}`}</p>
    <div class="daily-grid">${cards}</div>
    ${claimed}
    <div class="modal-actions">
      ${info.available
    ? `<button class="btn-primary" type="button" data-action="daily-claim">${icon('i-gift')}Odbierz dzień ${info.nextDay}</button>`
    : `<button class="btn-primary" type="button" data-action="close-modal">${icon('i-check')}Do zobaczenia jutro!</button>`}
    </div>
  `;
}

function openDailyModal() {
  dailyToast = '';
  sfx.unlock();
  openModal(dailyHtml(), 'daily');
}

function claimDaily() {
  const info = dailyInfo();
  if (!info.available) { sfx.error(); return; }
  const reward = DAILY_REWARDS[info.nextDay - 1];
  const parts = [];
  state.daily.streak = info.broken ? 1 : info.streak + 1;
  state.daily.lastClaim = dateKey();
  state.stats.dailyClaims += 1;

  if (reward.gems) {
    const g = grantGems(reward.gems);
    parts.push(`${GEM_SVG}<span>+${formatNumber(g)} ${gemWord(g)}</span>`);
  }
  if (reward.coinsSec) {
    const coins = Math.max(150, Math.floor(incomePerSecond() * reward.coinsSec));
    grantCoins(coins);
    parts.push(`${COIN_SVG}<span>+${formatNumber(coins)} monet</span>`);
  }
  if (reward.pearls) {
    state.pearls += reward.pearls;
    parts.push(`${PEARL_SVG}<span>+${reward.pearls} ${pearlWord(reward.pearls)}</span>`);
  }
  if (reward.boost) {
    const added = addBoost(reward.boost.id, reward.boost.duration);
    const name = reward.boost.id === 'doubleCatch' ? '+1 ryba' : '×2 monety';
    parts.push(`${icon(reward.boost.id === 'doubleCatch' ? 'i-hook' : 'i-star')}<span>${name} na ${formatTime(added)}</span>`);
  }
  if (reward.chest) {
    const loot = rollChest(reward.chest);
    state.stats.chestsOpened += 1;
    parts.push(...applyChestLoot(loot));
  }

  dailyToast = parts.join('|');
  sfx.quest();
  showToast(`Dzień ${info.nextDay}: codzienna nagroda odebrana!`, 'gold', 'i-gift');
  updateBoostUi();
  updateHud();
  updateDailyUi();
  if (activeTab === 'gems') renderGems();
  renderQuests();
  save();
  modal.innerHTML = dailyHtml();
}

function chestHtml() {
  if (!pendingChest) return '';
  const royal = pendingChest.kind === 'royalChest';
  return `
    ${modalCloseBtn}
    <div class="modal-icon chest ${royal ? 'gold' : ''}">${icon(royal ? 'i-crown' : 'i-chest')}</div>
    <h2>${royal ? 'Królewska skrzynia otwarta!' : 'Skrzynia skarbów otwarta!'}</h2>
    <p class="modal-lead">${royal ? 'Sporo dobrego! Królewska skrzynia sypnęła skarbami.' : 'Zajrzałeś do środka i znalazłeś całkiem niezły łup.'}</p>
    <div class="loot-list">${pendingChest.parts.map((p) => `<div class="loot-item">${p}</div>`).join('')}</div>
    <div class="modal-actions">
      <button class="btn-primary" type="button" data-action="close-modal">${icon('i-check')}Super!</button>
      <button class="btn-ghost" type="button" data-action="chest-again" data-offer-id="${pendingChest.kind}">${icon('i-chest')}Otwórz kolejną</button>
    </div>
  `;
}

function openGemChest(offerId) {
  const offer = GEM_OFFER_BY_ID[offerId];
  if (!offer) return;
  if (state.gems < offer.cost) {
    sfx.error();
    showToast(`Potrzebujesz ${offer.cost} ${gemWord(offer.cost)} na tę skrzynię (brakuje ${offer.cost - state.gems})`, '', 'i-gem');
    return;
  }
  spendGems(offer.cost);
  state.stats.chestsOpened += 1;
  const loot = rollChest(offerId);
  const parts = applyChestLoot(loot);
  pendingChest = { kind: offerId, parts };
  sfx.quest();
  updateHud();
  updateDailyUi();
  if (activeTab === 'gems') renderGems();
  updateBoostUi();
  save();
  openModal(chestHtml(), 'chest');
}

// ------------------------------------------------------------------ render: HUD
function updateHud() {
  setText($('coinValue'), formatNumber(state.coins));
  setText($('incomeRate'), '+' + formatRate(incomePerSecond()) + ' / s');
  setText($('gemValue'), formatNumber(state.gems));
  setText($('gemShopWalletValue'), formatNumber(state.gems));
  setText($('coinShopWalletValue'), formatNumber(state.coins));
  setText($('pearlValue'), formatNumber(state.pearls));
  setText($('shopWalletValue'), formatNumber(state.coins));
  setText($('skillPointsValue'), String(state.skillPoints));
  updateDailyUi();
  setText($('levelLabel'), String(state.level));
  setText($('levelBadge'), String(state.level));
  const need = xpNeeded(state.level);
  setStyle($('xpFill'), 'width', clamp((state.xp / need) * 100, 0, 100).toFixed(1) + '%');
  setText($('xpText'), `${formatNumber(state.xp)}/${formatNumber(need)}`);
  setText($('atlasBadge'), `${uniqueCaught()}/${SPECIES.length}`);
  const skillBadge = $('skillBadge');
  if (skillBadge) {
    setText(skillBadge, String(state.skillPoints));
    setStyle(skillBadge, 'display', state.skillPoints > 0 ? '' : 'none');
  }
  setText(castRate, '≈ ' + formatRate(incomePerSecond()) + ' / s');
}

function updateSceneChip() {
  const zone = ZONES[state.zone];
  setText($('locClimate'), zone.climate);
  setText($('locName'), zone.name);
  setText($('locMult'), '×' + formatMult(zone.mult));
}

function updateCastUi() {
  const total = cast.duration;
  const pct = clamp(cast.elapsed / total, 0, 1) * 100;
  setStyle(castFill, 'width', pct.toFixed(1) + '%');
  setStyle(castKnob, 'left', pct.toFixed(1) + '%');
  if (cast.phase === 'cast') {
    const rem = Math.max(0, cast.duration - cast.elapsed);
    const biting = rem <= 0.55;
    setText(castTitle, biting ? 'Branie! Podciągnij linkę!' : 'Zarzucono — czekamy na branie…');
    setText(castTime, rem.toFixed(1).replace('.', ',') + ' s');
    setClass(castBtn, 'biting', biting);
  } else {
    setText(castTitle, 'Złowiono! Zarzucamy ponownie…');
    setText(castTime, '0,0 s');
    setClass(castBtn, 'biting', false);
  }
}

function updateBoostUi() {
  const parts = [];
  const bait = activeBait();
  if (bait) {
    parts.push(`<div class="boost-pill bait">${icon(bait.icon)}<span>${bait.name}</span><b>${state.bait.casts} zarz.</b></div>`);
  }
  for (const a of AMULETS) {
    const left = state.boosts[a.id] || 0;
    if (left > 0) {
      const blue = a.id === 'doubleCatch' ? ' blue' : '';
      parts.push(`<div class="boost-pill${blue}">${icon(a.id === 'doubleCatch' ? 'i-hook' : 'i-star')}<span>${a.name}</span><b>${formatClock(left)}</b></div>`);
    }
  }
  const html = parts.join('');
  if (html !== boostHtmlCache) {
    boostHtmlCache = html;
    boostStack.innerHTML = html;
  }
}

function updateAffordability() {
  document.querySelectorAll('[data-cost]').forEach((el) => {
    const currency = el.dataset.currency || 'coins';
    const cost = Number(el.dataset.cost);
    let have = state.coins;
    if (currency === 'pearls') have = state.pearls;
    else if (currency === 'gems') have = state.gems;
    else if (currency === 'skillPoints') have = state.skillPoints;
    const ok = have >= cost;
    el.classList.toggle('can', ok);
    const row = el.closest('.upg');
    if (row) row.classList.toggle('affordable', ok);
  });
  updatePrestigeUi();
}

function updatePrestigeUi() {
  const card = $('prestigeCard');
  if (!card) return;
  const gain = PRESTIGE.starsFor(state.runEarned);
  card.classList.toggle('ready', gain > 0);
  let progress;
  if (gain <= 0) {
    progress = state.runEarned / PRESTIGE.threshold;
  } else {
    const prev = PRESTIGE.threshold * Math.pow(gain / 3, 2);
    const next = PRESTIGE.threshold * Math.pow((gain + 1) / 3, 2);
    progress = (state.runEarned - prev) / Math.max(1, next - prev);
  }
  setStyle($('prestigeBarFill'), 'width', (clamp(progress, 0, 1) * 100).toFixed(1) + '%');
  setText($('prestigeGain'), '+' + gain + ' ★');
  setText($('prestigeBonus'), '+' + Math.round(state.stars * PRESTIGE.starBonus * 100) + '%');
  setText($('prestigeTotal'), state.stars + ' ★');
  const btn = $('prestigeBtn');
  if (btn) {
    btn.classList.toggle('can', gain > 0);
    setText(btn, gain > 0 ? `Przejdź na emeryturę · +${gain} ★` : `Potrzebujesz ${formatNumber(Math.max(0, PRESTIGE.threshold - state.runEarned))} monet`);
  }
}

// ------------------------------------------------------------------ render: quests
function renderQuests() {
  const q = QUESTS[state.questIndex];
  let desktopHtml;
  let mobileHtml;
  if (!q) {
    desktopHtml = `<div class="quest-card done">
      <div class="quest-top"><span class="quest-kicker">Zadania ukończone</span><span class="quest-reward">${icon('i-star')}Legenda</span></div>
      <div class="quest-title">Jesteś legendą przystani!</div>
      <div class="quest-foot"><span class="quest-hint">Wszystkie zadania wykonane. Miłego łowienia!</span></div>
    </div>`;
    mobileHtml = `<div class="quest-card done"><div class="quest-top"><div class="quest-headline"><span class="quest-title">Wszystkie zadania ukończone!</span></div></div></div>`;
  } else {
    const val = Math.min(questValue(q.type), q.target);
    const pct = clamp(val / q.target, 0, 1) * 100;
    const done = val >= q.target;
    const count = `${formatNumber(val)}/${formatNumber(q.target)}`;
    const reward = rewardLabel(q.reward);
    desktopHtml = `<div class="quest-card ${done ? 'done' : ''}">
      <div class="quest-top">
        <span class="quest-kicker">Zadanie ${state.questIndex + 1}/${QUESTS.length}</span>
        <span class="quest-reward">${reward}</span>
      </div>
      <div class="quest-title">${q.title}</div>
      <div class="quest-progress">
        <div class="quest-bar"><span style="width:${pct.toFixed(1)}%"></span></div>
        <span class="quest-count">${count}</span>
      </div>
      <div class="quest-foot">
        ${done
    ? `<button class="quest-claim" type="button" data-action="quest-claim">${icon('i-check')}Odbierz nagrodę</button>`
    : `<span class="quest-hint">${q.text}</span>`}
      </div>
    </div>`;
    mobileHtml = `<div class="quest-card ${done ? 'done' : ''}">
      <div class="quest-top">
        <div class="quest-headline">
          <span class="quest-kicker">Zadanie ${state.questIndex + 1}/${QUESTS.length}</span>
          <span class="quest-title">${q.text}</span>
        </div>
        <div class="quest-progress">
          <div class="quest-bar"><span style="width:${pct.toFixed(1)}%"></span></div>
          <span class="quest-count">${count}</span>
        </div>
        <div class="quest-foot">
          ${done
    ? `<button class="quest-claim" type="button" data-action="quest-claim">${icon('i-check')}Odbierz</button>`
    : ''}
        </div>
      </div>
    </div>`;
  }
  const key = desktopHtml + '|' + mobileHtml;
  if (key !== questHtmlCache) {
    questHtmlCache = key;
    questFloat.innerHTML = desktopHtml;
    questMobile.innerHTML = mobileHtml;
  }
  const doneKey = q ? `${state.questIndex}:${questValue(q.type) >= q.target}` : 'done';
  if (q && doneKey.endsWith(':true') && lastQuestDoneKey !== doneKey) {
    if (lastQuestDoneKey !== '') showToast(`Zadanie gotowe: ${q.title}`, 'gold', 'i-check');
  }
  lastQuestDoneKey = doneKey;
}

function claimQuest() {
  const q = QUESTS[state.questIndex];
  if (!q) return;
  if (questValue(q.type) < q.target) { sfx.error(); return; }
  const reward = q.reward;
  const parts = [];
  if (reward.coins) {
    const coins = Math.round(reward.coins * questCoinBonus());
    grantCoins(coins);
    parts.push(`${formatNumber(coins)} monet`);
  }
  if (reward.pearls) {
    state.pearls += reward.pearls;
    const w = reward.pearls === 1 ? 'perłę' : reward.pearls % 10 >= 2 && reward.pearls % 10 <= 4 && !(reward.pearls % 100 >= 12 && reward.pearls % 100 <= 14) ? 'perły' : 'pereł';
    parts.push(`${reward.pearls} ${w}`);
  }
  state.questIndex += 1;
  lastQuestDoneKey = '';
  sfx.quest();
  showToast(`Zadanie ukończone: ${q.title} · +${parts.join(' i +')}`, 'gold', 'i-check');
  renderQuests();
  renderUpgrades();
  renderVoyage();
  renderAtlas();
  updateHud();
  save();
}

// ------------------------------------------------------------------ render: upgrades
function upgradeEffectHtml(id) {
  const lvl = upgLvl(id);
  switch (id) {
    case 'rod':
      return `<b>Wartość ryb ×${formatMult(rodMult())}</b> <i>· +42% / poz.</i>`;
    case 'bait':
      return `<b>Czas brania ${castDuration().toFixed(2).replace('.', ',')} s</b> <i>· min. 0,45 s</i>`;
    case 'net':
      return `<b>Dodatkowa ryba: ${formatPercent(netChance())}</b> <i>· maks. 75%</i>`;
    case 'luck':
      return `<b>Złote rybki: ${formatPercent(goldenChance(), 1)}</b> <i>· więcej rzadkich</i>`;
    case 'sonar':
      return `<b>Doświadczenie ×${formatMult(xpMult())}</b> <i>· +8% / poz.</i>`;
    case 'trophy':
      return `<b>Rzadkie ryby ×${formatMult(1 + upgLvl('trophy') * 0.25 + skillRank('treasure') * 0.08)}</b> <i>· +25% / poz.</i>`;
    case 'collector':
      return `<b>Bonus atlasu +${formatPercent(collectorMult() - 1, 1)}</b> <i>· +1% / gatunek / poz.</i>`;
    case 'rhythm':
      return `<b>Przerwa ${restDuration().toFixed(2).replace('.', ',')} s</b> <i>· min. 0,20 s</i>`;
    default:
      return '';
  }
}

function renderUpgrades() {
  const upgHtml = UPGRADES.map((u) => {
    const lvl = upgLvl(u.id);
    const maxed = upgradeMaxed(u.id);
    const cost = upgradeCost(u.id);
    return `<div class="upg" data-upg="${u.id}" style="--upg-color:${TONE_COLORS[u.color] || '#ffc466'}">
      <div class="upg-icon ${u.color}">${icon(UPGRADE_ICONS[u.id] || u.icon || 'i-spark')}</div>
      <div class="upg-main">
        <div class="upg-title"><h3>${u.name}</h3><span class="upg-level">Poz. ${lvl}</span></div>
        <div class="upg-effect">${upgradeEffectHtml(u.id)}</div>
      </div>
      ${maxed
    ? `<button class="buy-btn maxed" type="button" disabled><span class="buy-cost">MAX</span><small>Maks.</small></button>`
    : `<button class="buy-btn" type="button" data-action="buy-upgrade" data-upg-click="${u.id}" data-currency="coins" data-cost="${cost}"><span class="buy-cost">${COIN_SVG}${formatNumber(cost)}</span><small>Kup</small></button>`}
    </div>`;
  }).join('');

  const amuletsHtml = AMULETS.map((a) => {
    const gold = a.id === 'doubleCoins';
    const active = (state.boosts[a.id] || 0) > 0;
    const left = state.boosts[a.id] || 0;
    return `<div class="amulet">
      <div class="amulet-icon ${gold ? 'gold' : ''}">${icon(gold ? 'i-star' : 'i-hook')}</div>
      <div class="amulet-info">
        <strong>${a.name}</strong>
        <small>${a.desc} · ${a.duration} s${active ? ` · <b style="color:#ffe3a4">aktywne ${formatClock(left)}</b>` : ''}</small>
      </div>
      <button class="amulet-btn ${gold ? 'gold' : ''}" type="button" data-action="buy-amulet" data-amulet="${a.id}" data-currency="pearls" data-cost="${a.cost}" title="Koszt: ${a.cost} perły">${PEARL_SVG.replace('class="coin-svg" ', '')}${a.cost}</button>
    </div>`;
  }).join('');

  paneUpgrades.innerHTML = `
    <div class="section-head">
      <div>
        <h2>Rozwój sprzętu</h2>
        <p>Ulepszaj wędkę, przynętę, sieć i szczęście. Każdy poziom działa od razu.</p>
      </div>
    </div>
    <div class="upg-list">${upgHtml}</div>
    <div class="sub-head">
      <h3>${icon('i-spark')}Amulety</h3>
      <span>${state.pearls} ${pearlWord(state.pearls)}</span>
    </div>
    ${amuletsHtml}
    <p class="panel-note">Perły zdobywasz za poziomy rybaka, złote rybki i zadania • bonus poziomu: +${Math.round((state.level - 1) * LEVEL_BONUS * 100)}% monet</p>
  `;
  updateAffordability();
}

// ------------------------------------------------------------------ render: shop
function gearEffectHtml(g, tier) {
  switch (g.id) {
    case 'shopRod':
      return `<b>Wartość ryb ×${formatMult(tier.valueMult)}</b> <i>· stały mnożnik</i>`;
    case 'reel':
      return `<b>Czas zarzutu ×${formatMult(tier.castMult)}</b> <i>· ${Math.round((1 - tier.castMult) * 100)}% szybciej</i>`;
    case 'line':
      return `<b>Dodatkowa ryba +${formatPercent(tier.extraFish)}</b> <i>· do szansy z sieci</i>`;
    case 'cooler':
      return `<b>Offline ${tier.offlineHours} godz. · ${formatPercent(tier.offlineEff)}</b> <i>· wydajność</i>`;
    case 'baitbox':
      return `<b>Bonus do przynęt +${tier.baitCasts} zarzutów</b> <i>· każdy pakiet</i>`;
    case 'lantern':
      return `<b>Rzadkie ryby ×${formatMult(tier.rareWeight)}</b> <i>· szansa na okazy</i>`;
    case 'journal':
      return `<b>Doświadczenie ×${formatMult(tier.xpMult)}</b> <i>· szybsze awanse</i>`;
    default:
      return '';
  }
}

function renderShop() {
  const gearHtml = SHOP_GEAR.map((g) => {
    const idx = clamp(Math.floor(state.gear[g.id] || 0), 0, g.tiers.length - 1);
    const tier = g.tiers[idx];
    const next = g.tiers[idx + 1] || null;
    const dots = g.tiers.map((_, i) => `<span class="${i <= idx ? 'on' : ''}"></span>`).join('');
    return `<div class="upg shop-item" data-gear="${g.id}" style="--upg-color:${TONE_COLORS[g.color] || '#ffc466'}">
      <div class="upg-icon ${g.color}">${icon(g.icon)}</div>
      <div class="upg-main">
        <div class="upg-title"><h3>${g.name}</h3><span class="upg-level">${tier.name}</span></div>
        <div class="upg-effect">${gearEffectHtml(g, tier)}${next ? ` <i>· dalej: ${next.name}</i>` : ''}</div>
        <div class="gear-dots" aria-hidden="true">${dots}</div>
      </div>
      ${next
    ? `<button class="buy-btn" type="button" data-action="buy-gear" data-gear-id="${g.id}" data-currency="coins" data-cost="${next.cost}"><span class="buy-cost">${COIN_SVG}${formatNumber(next.cost)}</span><small>Kup</small></button>`
    : `<button class="buy-btn maxed" type="button" disabled><span class="buy-cost">MAX</span><small>Maks.</small></button>`}
    </div>`;
  }).join('');

  const bait = activeBait();
  const activeHtml = bait
    ? `<div class="bait-active on">
        <div class="bait-icon ${bait.color}">${icon(bait.icon)}</div>
        <div class="bait-active-info">
          <strong>${bait.name}</strong>
          <small>${bait.desc} · siła przynęt ×${(1 + skillRank('baitmaster') * 0.1).toFixed(2).replace('.', ',')}</small>
        </div>
        <span class="bait-left"><b>${state.bait.casts}</b><small>zarzutów</small></span>
      </div>`
    : `<div class="bait-active">
        <div class="bait-icon muted">${icon('i-bait')}</div>
        <div class="bait-active-info">
          <strong>Brak aktywnej przynęty</strong>
          <small>Kup pakiet poniżej — przynęta zadziała przez określoną liczbę zarzutów.</small>
        </div>
      </div>`;

  const baitBonus = baitCastsBonus();
  const baitHtml = BAIT_PACKS.filter((b) => b.currency !== 'gems').map((b) => {
    const on = bait && state.bait.id === b.id;
    const totalCasts = b.casts + baitBonus;
    const pay = b.currency === 'pearls'
      ? `${PEARL_SVG.replace('class="coin-svg" ', '')}${formatNumber(b.cost)}`
      : `${COIN_SVG}${formatNumber(b.cost)}`;
    return `<button class="bait-card${on ? ' active' : ''}" type="button" data-action="buy-bait" data-bait-id="${b.id}" data-currency="${b.currency}" data-cost="${b.cost}">
      <span class="bait-icon ${b.color}">${icon(b.icon)}</span>
      <span class="bait-info">
        <strong>${b.name}</strong>
        <small>${b.desc}${baitBonus > 0 ? ` · +${baitBonus} z pudełka` : ''}</small>
      </span>
      <span class="bait-foot">
        <span class="bait-casts">${totalCasts} zarzutów${on ? ' · aktywna' : ''}</span>
        <span class="bait-cost">${pay}</span>
      </span>
    </button>`;
  }).join('');

  paneShop.innerHTML = `
    <div class="pane-head">
      <div>
        <h2>Sklep rybaka</h2>
        <p>Stały sprzęt kupujesz raz i działa już zawsze — nawet po nowym rejsie.</p>
      </div>
      <div class="wallet-chip">${COIN_SVG}<span id="shopWalletValue">${formatNumber(state.coins)}</span></div>
    </div>
    <div class="sub-head shop-first">
      <h3>${icon('i-rod')}Stały sprzęt</h3>
      <span>${SHOP_GEAR.length} kategorii</span>
    </div>
    <div class="upg-list">${gearHtml}</div>
    <div class="sub-head">
      <h3>${icon('i-bait')}Przynęty</h3>
      <span>na zarzuty</span>
    </div>
    ${activeHtml}
    <div class="bait-grid">${baitHtml}</div>
    <p class="panel-note">Przynęta zużywa 1 zarzut na każdy połów • nowa przynęta zastępuje poprzednią</p>
  `;
  updateAffordability();
}

// ------------------------------------------------------------------ render: skills
function skillEffectHtml(s, rank) {
  const pct = (v, d = 0) => (v * 100).toFixed(d).replace('.', ',') + '%';
  switch (s.id) {
    case 'eye':
      return `<b>+${pct(rank * 0.05)} wartości ryb</b> <i>· +5% / ranga</i>`;
    case 'patience':
      return `<b>-${pct(rank * 0.03)} czasu brania</b> <i>· -3% / ranga</i>`;
    case 'hook':
      return `<b>+${pct(rank * 0.015, 1)} szansy na dodatkową rybę</b> <i>· +1,5% / ranga</i>`;
    case 'hunter':
      return `<b>+${pct(rank * 0.08)} szansy na rzadkie ryby</b> <i>· +8% / ranga</i>`;
    case 'gold':
      return `<b>+${pct(rank * 0.0004, 2)} szansy na złotą rybkę</b> <i>· +0,04% / ranga</i>`;
    case 'baitmaster':
      return `<b>Siła przynęt ×${(1 + rank * 0.1).toFixed(2).replace('.', ',')}</b> <i>· +10% / ranga</i>`;
    case 'merchant':
      return `<b>+${pct(rank * 0.08)} monet z zadań i offline</b> <i>· +8% / ranga</i>`;
    case 'scholar':
      return `<b>Doświadczenie +${pct(rank * 0.08)}</b> <i>· +8% / ranga</i>`;
    case 'treasure':
      return `<b>Rzadkie ryby +${pct(rank * 0.08)} wartości</b> <i>· +8% / ranga</i>`;
    case 'collector':
      return `<b>+${pct(rank * 0.005 * uniqueCaught(), 1)} wartości (${uniqueCaught()} gat.)</b> <i>· +0,5% / gatunek / ranga</i>`;
    case 'swift':
      return `<b>Przerwa -${(rank * 0.02).toFixed(2).replace('.', ',')} s</b> <i>· -0,02 s / ranga</i>`;
    case 'pearlhunter':
      return `<b>+${pct(rank * 0.04)} szansy na perłę z rzadkiej</b> <i>· +4% / ranga</i>`;
    default:
      return '';
  }
}

function renderSkills() {
  const spent = totalSkillSpent();
  const skillsHtml = SKILLS.map((s) => {
    const rank = skillRank(s.id);
    const maxed = rank >= s.max;
    const cost = skillCost(rank);
    return `<div class="upg skill-row" data-skill="${s.id}" style="--upg-color:${TONE_COLORS[s.color] || '#ffc466'}">
      <div class="upg-icon ${s.color}">${icon(s.icon)}</div>
      <div class="upg-main">
        <div class="upg-title"><h3>${s.name}</h3><span class="upg-level">Ranga ${rank}/${s.max}</span></div>
        <div class="upg-effect">${skillEffectHtml(s, rank)}</div>
        <div class="skill-bar" aria-hidden="true"><span style="width:${(rank / s.max * 100).toFixed(1)}%"></span></div>
      </div>
      ${maxed
    ? `<button class="buy-btn maxed" type="button" disabled><span class="buy-cost">MAX</span><small>Maks.</small></button>`
    : `<button class="buy-btn skill-buy" type="button" data-action="buy-skill" data-skill-id="${s.id}" data-currency="skillPoints" data-cost="${cost}" title="Koszt: ${cost} pkt umiejętności"><span class="buy-cost">${icon('i-spark')}${cost}</span><small>${rank === 0 ? 'Naucz' : 'Rozwiń'}</small></button>`}
    </div>`;
  }).join('');

  paneSkills.innerHTML = `
    <div class="pane-head">
      <div>
        <h2>Umiejętności</h2>
        <p>Punkty zdobywasz za każdy nowy poziom rybaka (+1) oraz nowy rejs (+${PRESTIGE_SKILL_POINTS}).</p>
      </div>
      <div class="skill-points"><b id="skillPointsValue">${state.skillPoints}</b><span>pkt</span></div>
    </div>
    <div class="upg-list">${skillsHtml}</div>
    <div class="respec-card">
      <div>
        <strong>Reset umiejętności</strong>
        <small>Odzyskasz wszystkie wydane punkty (${spent}) za ${RESPEC_COST} perły.</small>
      </div>
      <button class="amulet-btn" type="button" data-action="skill-respec" data-currency="pearls" data-cost="${RESPEC_COST}" title="Koszt: ${RESPEC_COST} perły">${PEARL_SVG.replace('class="coin-svg" ', '')}${RESPEC_COST}</button>
    </div>
    <p class="panel-note">Umiejętności działają we wszystkich łowiskach i zostają po nowym rejsie</p>
  `;
  updateAffordability();
}

// ------------------------------------------------------------------ render: gemy
function renderGems() {
  const info = dailyInfo();
  const packsHtml = GEM_PACKS.map((p) => {
    const bought = state.gemPacks[p.id] || 0;
    const first = bought === 0;
    const total = p.base + p.bonus + (first ? p.firstBonus : 0);
    return `<button class="gem-pack ${p.color}${p.badge ? ' featured' : ''}" type="button" data-action="gem-buy" data-pack-id="${p.id}" aria-label="Kup paczkę ${p.name} za ${p.priceLabel}">
      ${p.badge ? `<span class="pack-badge">${p.badge}</span>` : ''}
      <span class="pack-art">${GEM_SVG}<b>${formatNumber(p.base)}</b></span>
      <span class="pack-name">${p.name}</span>
      <span class="pack-gain">${p.bonus ? `+${formatNumber(p.bonus)} bonus · ` : ''}razem ${formatNumber(total)}</span>
      <span class="pack-first ${first ? 'on' : ''}">${first ? `+${formatNumber(p.firstBonus)} na pierwszy zakup` : `Kupiono ${bought}×`}</span>
      <span class="pack-price">${p.priceLabel}</span>
    </button>`;
  }).join('');

  const offersHtml = GEM_OFFERS.map((o) => {
    const chest = o.id === 'chest' || o.id === 'royalChest';
    const action = chest ? 'open-chest' : 'buy-gem-offer';
    return `<div class="gem-offer ${o.color}" data-offer="${o.id}">
      <div class="offer-head">
        <span class="offer-icon ${o.color}">${icon(o.icon)}</span>
        <span class="offer-name">${o.name}</span>
      </div>
      <p>${o.desc}</p>
      <button class="offer-buy" type="button" data-action="${action}" data-offer-id="${o.id}" data-currency="gems" data-cost="${o.cost}">${GEM_SVG}<span>${o.cost}</span><small>${chest ? 'Otwórz' : 'Kup'}</small></button>
    </div>`;
  }).join('');

  const perksHtml = GEM_PERKS.map((p) => {
    const owned = hasPerk(p.id);
    return `<div class="upg perk-row ${owned ? 'owned' : ''}" data-perk="${p.id}" style="--upg-color:${TONE_COLORS[p.color] || '#ffc466'}">
      <div class="upg-icon ${p.color}">${icon(p.icon)}</div>
      <div class="upg-main">
        <div class="upg-title"><h3>${p.name}</h3><span class="upg-level">${owned ? 'Aktywne' : 'Na stałe'}</span></div>
        <div class="upg-effect"><b>${p.desc}</b></div>
      </div>
      ${owned
    ? `<button class="buy-btn maxed" type="button" disabled><span class="buy-cost">${icon('i-check')}</span><small>Masz</small></button>`
    : `<button class="buy-btn perk-buy" type="button" data-action="buy-perk" data-perk-id="${p.id}" data-currency="gems" data-cost="${p.cost}"><span class="buy-cost">${GEM_SVG}${p.cost}</span><small>Kup</small></button>`}
    </div>`;
  }).join('');

  const bait = activeBait();
  const baitHtml = BAIT_PACKS.filter((b) => b.currency === 'gems').map((b) => {
    const on = bait && state.bait.id === b.id;
    const totalCasts = b.casts + baitCastsBonus();
    return `<button class="bait-card${on ? ' active' : ''}" type="button" data-action="buy-bait" data-bait-id="${b.id}" data-currency="gems" data-cost="${b.cost}">
      <span class="bait-icon ${b.color}">${icon(b.icon)}</span>
      <span class="bait-info">
        <strong>${b.name}</strong>
        <small>${b.desc}${baitCastsBonus() > 0 ? ` · +${baitCastsBonus()} z pudełka` : ''}</small>
      </span>
      <span class="bait-foot">
        <span class="bait-casts">${totalCasts} zarzutów${on ? ' · aktywna' : ''}</span>
        <span class="bait-cost">${GEM_SVG}${formatNumber(b.cost)}</span>
      </span>
    </button>`;
  }).join('');

  const dailySummary = info.available
    ? `Dzień ${info.nextDay} z 7 czeka — odbierz ${DAILY_REWARDS[info.nextDay - 1].label}${info.streak > 0 ? ` · seria ${info.streak} dni` : ''}.`
    : `Dzisiejsza nagroda odebrana. Wróć jutro${info.streak > 1 ? ` · seria ${info.streak} dni` : ''}.`;

  paneGems.innerHTML = `
    <div class="pane-head">
      <div>
        <h2>Sklep z gemami</h2>
        <p>Doładuj gemy za prawdziwe pieniądze i wymieniaj je na skrzynie, boostery, przynęty premium oraz stałe ulepszenia.</p>
      </div>
      <div class="wallet-chip gem-wallet">${GEM_SVG}<span id="gemShopWalletValue">${formatNumber(state.gems)}</span></div>
    </div>
    <div class="daily-banner ${info.available ? 'ready' : ''}" id="dailyBanner">
      <div class="daily-banner-icon">${icon('i-gift')}</div>
      <div class="daily-banner-text"><strong>Codzienna nagroda</strong><small>${dailySummary}</small></div>
      <button class="daily-banner-btn" type="button" data-action="daily-open">${info.available ? 'Odbierz' : 'Zobacz'}</button>
    </div>

    <div class="sub-head">
      <h3>${icon('i-gem')}Doładuj gemy</h3>
      <span>za prawdziwe pieniądze</span>
    </div>
    <div class="gem-pack-grid">${packsHtml}</div>
    ${isDemoPayments() ? `<p class="gem-demo-note">${icon('i-spark')}Płatności demonstracyjne — nie pobieramy prawdziwych pieniędzy. Sklep i saldo działają w pełni.</p>` : ''}

    <div class="sub-head">
      <h3>${icon('i-chest')}Skrzynie i boostery</h3>
      <span>wydaj gemy</span>
    </div>
    <div class="gem-offer-grid">${offersHtml}</div>

    <div class="sub-head">
      <h3>${icon('i-bait')}Przynęty premium</h3>
      <span>na zarzuty</span>
    </div>
    <div class="bait-grid">${baitHtml}</div>

    <div class="sub-head">
      <h3>${icon('i-crown')}Stałe ulepszenia</h3>
      <span>zostają na zawsze</span>
    </div>
    <div class="upg-list">${perksHtml}</div>
    <p class="panel-note">Gemy, stałe ulepszenia i codzienna seria zostają po nowym rejsie • skrzynie można otwierać wielokrotnie</p>
  `;
  updateAffordability();
  updateDailyUi();
}

// ------------------------------------------------------------------ render: atlas
function renderAtlas() {
  const caught = uniqueCaught();
  const chips = [`<button class="chip ${atlasFilter === 'all' ? 'active' : ''}" type="button" data-action="atlas-filter" data-zone="all">Wszystkie</button>`]
    .concat(ZONES.map((z, i) => {
      const list = SPECIES_BY_ZONE[i];
      const got = list.filter((s) => state.fish[s.id]).length;
      return `<button class="chip ${String(atlasFilter) === String(i) ? 'active' : ''}" type="button" data-action="atlas-filter" data-zone="${i}">${z.short} ${got}/${list.length}</button>`;
    })).join('');

  let cards = '';
  ZONES.forEach((z, zi) => {
    if (atlasFilter !== 'all' && Number(atlasFilter) !== zi) return;
    for (const sp of SPECIES_BY_ZONE[zi]) {
      const rec = state.fish[sp.id];
      const locked = !rec;
      cards += `<button class="fish-card r${sp.rarity}${locked ? ' locked' : ''}" type="button" data-action="fish-info" data-fish="${sp.id}">
        <div class="fish-art-wrap">${fishSVG(sp)}</div>
        <div class="fish-info">
          <span class="fish-name">${locked ? '???' : sp.name}</span>
          <span class="fish-stars">${rarityStars(sp.rarity)}</span>
          <span class="fish-meta">${locked ? `Nieodkryta · ${z.short}` : `${formatNumber(rec.count)} szt. · rekord ${formatWeight(rec.best)}`}</span>
        </div>
      </button>`;
    }
  });

  paneAtlas.innerHTML = `
    <div class="pane-head">
      <div>
        <h2>Atlas ryb</h2>
        <p>Każdy złowiony gatunek trafia do Twojej kolekcji.</p>
      </div>
      <div class="atlas-progress"><b>${caught}</b><span>/ ${SPECIES.length}</span></div>
    </div>
    <div class="atlas-bar"><span style="width:${((caught / SPECIES.length) * 100).toFixed(1)}%"></span></div>
    <div class="chips">${chips}</div>
    <div class="atlas-grid">${cards || '<div class="atlas-empty">Brak ryb w tej części atlasu.</div>'}</div>
  `;
  atlasDirty = false;
}

// ------------------------------------------------------------------ render: voyage
function renderVoyage() {
  const zonesHtml = ZONES.map((z, i) => {
    const unlocked = state.unlocked[i];
    const active = state.zone === i;
    const list = SPECIES_BY_ZONE[i];
    const got = list.filter((s) => state.fish[s.id]).length;
    if (active) {
      // aktywna karta
    }
    let btn;
    if (active) {
      btn = `<button class="zone-btn here" type="button" aria-current="true">${icon('i-pin')}Tutaj łowisz</button>`;
    } else if (unlocked) {
      btn = `<button class="zone-btn can" type="button" data-action="zone" data-zone-id="${z.id}">${icon('i-waves')}Popłyń</button>`;
    } else if (i > 0 && state.unlocked[i - 1]) {
      btn = `<button class="zone-btn" type="button" data-action="zone" data-zone-id="${z.id}" data-currency="coins" data-cost="${z.cost}">${COIN_SVG}${formatNumber(z.cost)}</button>`;
    } else {
      btn = `<button class="zone-btn" type="button" disabled>${icon('i-lock')}Zablokowane</button>`;
    }
    return `<div class="zone-card ${active ? 'active' : ''} ${unlocked ? '' : 'locked'}" data-zone-card="${i}">
      <div class="zone-art" style="background:${z.art}">
        <span class="zone-num">ŁOWISKO ${String(i + 1).padStart(2, '0')}</span>
        <span class="zone-name">${z.name}</span>
        <span class="zone-mult">×${formatMult(z.mult)}</span>
      </div>
      <div class="zone-body">
        <div class="zone-info">
          <p>${z.tagline}</p>
          <span class="zone-meta">${icon('i-mappin')}${got}/${list.length} gatunków · ${z.climate}</span>
        </div>
        ${btn}
      </div>
    </div>`;
  }).join('');

  const gain = PRESTIGE.starsFor(state.runEarned);
  const nextStars = state.stars + gain;
  paneVoyage.innerHTML = `
    <div class="pane-head">
      <div>
        <h2>Rejs po łowiskach</h2>
        <p>Każde kolejne łowisko daje większy mnożnik wartości ryb i nowe gatunki.</p>
      </div>
    </div>
    <div class="zone-list">${zonesHtml}</div>
    <div class="prestige-card ${gain > 0 ? 'ready' : ''}" id="prestigeCard">
      <div class="prestige-head">
        <div class="prestige-icon">${icon('i-star')}</div>
        <div>
          <h3>Drugi oddech</h3>
          <p>Zacznij rejs od nowa, zachowując atlas, perły, zadania, stały sprzęt i umiejętności. Każda gwiazda daje +${Math.round(PRESTIGE.starBonus * 100)}% monet na zawsze, a nowy rejs +${PRESTIGE_SKILL_POINTS} pkt umiejętności.</p>
        </div>
      </div>
      <div class="prestige-stats">
        <div><small>Gwiazdy</small><strong id="prestigeTotal">${state.stars} ★</strong></div>
        <div><small>Bonus monet</small><strong id="prestigeBonus">+${Math.round(state.stars * PRESTIGE.starBonus * 100)}%</strong></div>
        <div><small>Po resecie</small><strong id="prestigeGain">+${gain} ★</strong></div>
      </div>
      <div class="prestige-bar"><span id="prestigeBarFill"></span></div>
      <button class="prestige-btn ${gain > 0 ? 'can' : ''}" id="prestigeBtn" type="button" data-action="prestige"></button>
    </div>
    <p class="panel-note">Postęp zapisuje się automatycznie • offline do ${offlineProfile().hours} godz. (${formatPercent(offlineProfile().eff)}) • stały sprzęt i umiejętności zostają po nowym rejsie</p>
  `;
  updatePrestigeUi();
  updateAffordability();
}

// ------------------------------------------------------------------ tabs
function setTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab').forEach((t) => {
    const on = t.dataset.tab === tab;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  document.querySelectorAll('.pane').forEach((p) => p.classList.toggle('active', p.dataset.pane === tab));
  if (tab === 'upgrades') renderUpgrades();
  if (tab === 'shop') renderShop();
  if (tab === 'skills') renderSkills();
  if (tab === 'gems') renderGems();
  if (tab === 'atlas' && atlasDirty) renderAtlas();
  if (tab === 'voyage') renderVoyage();
  if (tabBody) tabBody.scrollTop = 0;
  updateDailyUi();
}

// ------------------------------------------------------------------ gameplay
function startNewCast() {
  cast = {
    phase: 'cast',
    elapsed: 0,
    duration: castDuration(),
    targetX: 0.26 + Math.random() * 0.36,
  };
  renderer.setCast(cast);
  setClass(castBtn, 'biting', false);
}

function refreshBaitUi(expired = false) {
  boostHtmlCache = null;
  if (activeTab !== 'shop') return;
  if (expired) { renderShop(); return; }
  const b = activeBait();
  const counter = paneShop.querySelector('.bait-left b');
  if (!b || !counter) { if (!b) renderShop(); return; }
  counter.textContent = String(state.bait.casts);
  const card = paneShop.querySelector(`.bait-card[data-bait-id="${state.bait.id}"] .bait-casts`);
  if (card) card.textContent = `${state.bait.casts} zarzutów · aktywna`;
}

function tickBoosts(dt) {
  let changed = false;
  for (const a of AMULETS) {
    if (state.boosts[a.id] > 0) {
      state.boosts[a.id] = Math.max(0, state.boosts[a.id] - dt);
      if (state.boosts[a.id] <= 0) {
        state.boosts[a.id] = 0;
        showToast(`Amulet wygasł: ${a.name}`, '', 'i-clock');
        changed = true;
      }
    }
  }
  return changed;
}

function rollCatch() {
  const sp = pickSpecies(state.zone);
  const zone = ZONES[state.zone];
  const r = Math.random();
  const weight = sp.w[0] + (sp.w[1] - sp.w[0]) * Math.pow(r, 1.5);
  const sizeFrac = (weight - sp.w[0]) / Math.max(0.0001, sp.w[1] - sp.w[0]);
  const golden = Math.random() < goldenChance();
  const variance = 0.88 + Math.random() * 0.42;
  let value = sp.base * rareValueMult(sp) * zone.mult * rodMult() * levelMult() * starMult() * baitValueMult() * variance * (0.88 + sizeFrac * 0.32) * gemCoinMult();
  if (golden) value *= 5;
  if (state.boosts.doubleCoins > 0) value *= 2;
  return {
    sp,
    weight,
    golden,
    value: Math.max(1, Math.round(value)),
    isNew: !state.fish[sp.id],
    rarity: sp.rarity,
  };
}

function resolveCatch() {
  let count = 1;
  if (Math.random() < extraFishChance()) count += 1;
  if (state.boosts.doubleCatch > 0) count += 1;

  const catches = [];
  for (let i = 0; i < count; i++) catches.push(rollCatch());

  let totalCoins = 0;
  let totalXp = 0;
  let rareCount = 0;
  let goldenCount = 0;
  let rarePearls = 0;
  let anyNew = false;
  const pearlChance = skillRank('pearlhunter') * 0.04;

  for (const c of catches) {
    const rec = state.fish[c.sp.id];
    if (rec) {
      rec.count += 1;
      rec.best = Math.max(rec.best, c.weight);
    } else {
      state.fish[c.sp.id] = { count: 1, best: c.weight };
      atlasDirty = true;
    }
    if (c.isNew) anyNew = true;
    totalCoins += c.value;
    totalXp += 4 + c.rarity * 2 + state.zone * 2;
    if (c.rarity >= 3) {
      state.stats.rare += 1;
      rareCount += 1;
      if (pearlChance > 0 && Math.random() < pearlChance) rarePearls += 1;
    }
    if (c.golden) { state.stats.golden += 1; goldenCount += 1; }
    if (c.value > state.stats.bestCatch) state.stats.bestCatch = c.value;
  }

  state.stats.fishCaught += catches.length;
  state.stats.casts += 1;

  // zużyj jeden zarzut aktywnej przynęty
  if (state.bait && state.bait.casts > 0) {
    const used = BAIT_BY_ID[state.bait.id];
    state.bait.casts -= 1;
    if (state.bait.casts <= 0) {
      state.bait = null;
      if (used) showToast(`Przynęta wygasła: ${used.name}`, '', 'i-bait');
    }
    refreshBaitUi(state.bait === null);
  }

  // główna ryba = najcenniejsza z połowu
  const primary = catches.reduce((a, b) => (b.value > a.value ? b : a), catches[0]);

  grantCoins(totalCoins);
  if (goldenCount > 0) state.pearls += goldenCount;
  if (rarePearls > 0) {
    state.pearls += rarePearls;
    showToast(`+${rarePearls} ${pearlWord(rarePearls)} za rzadki okaz`, 'pink', 'i-spark');
  }
  addXp(Math.round(totalXp * xpMult()));

  sfx.catchFish(primary.rarity, primary.golden);

  // scena: faza zacięcia
  cast = { phase: 'caught', elapsed: 0, duration: restDuration(), targetX: cast.targetX };
  renderer.setCast(cast);

  const pos = getBobberPos();
  renderer.spawnSplash(pos.x, pos.y, primary.golden ? 28 : primary.rarity >= 3 ? 22 : 14,
    primary.golden ? [255, 220, 130] : [210, 245, 250]);

  showCatchToast(primary, catches.length, totalCoins, anyNew, goldenCount);
  spawnCatchFx(primary, totalCoins, pos);

  if (atlasDirty) renderAtlas();
  renderQuests();
  updateHud();
}

function getBobberPos() {
  const b = renderer.bobber;
  if (b && Number.isFinite(b.targetX) && Number.isFinite(b.targetY)) {
    return { x: b.targetX, y: b.targetY };
  }
  return { x: renderer.w * (cast.targetX || 0.42), y: renderer.h * 0.75 };
}

function showCatchToast(primary, count, totalCoins, anyNew, goldenCount) {
  const sp = primary.sp;
  const goldTag = primary.golden ? '<span class="new-tag">ZŁOTA!</span>' : '';
  const newTag = anyNew && !primary.golden ? '<span class="new-tag">NOWA!</span>' : (anyNew ? '<span class="new-tag">NOWA!</span>' : '');
  const extra = count > 1 ? ` · +${count - 1} ${count - 1 === 1 ? 'ryba' : 'ryby'}` : '';
  catchToast.className = 'catch-toast' + (primary.golden ? ' golden' : '');
  catchToast.innerHTML = `
    <div class="toast-art">${fishSVG(sp)}</div>
    <div class="toast-text">
      <span class="toast-name">${sp.name}${newTag}${goldTag}</span>
      <span class="toast-meta">${RARITY[sp.rarity].label} · ${formatWeight(primary.weight)}${extra}</span>
    </div>
    <span class="toast-reward">+${formatNumber(totalCoins)}</span>
  `;
  void catchToast.offsetWidth;
  catchToast.classList.add('show', 'pop');
  clearTimeout(catchToastTimer);
  catchToastTimer = setTimeout(() => catchToast.classList.remove('show', 'pop'), 1900);
}

function spawnCatchFx(primary, totalCoins, pos) {
  const x = clamp(pos.x, 30, Math.max(30, renderer.w - 30));
  const y = clamp(pos.y, 30, Math.max(30, renderer.h - 30));
  const rare = primary.rarity >= 3;

  // fala
  const ring = document.createElement('div');
  ring.className = 'fx-ring';
  ring.style.left = x + 'px';
  ring.style.top = y + 'px';
  ring.style.width = ring.style.height = (26 + (primary.golden ? 14 : 0)) + 'px';
  fxLayer.appendChild(ring);
  ring.animate(
    [
      { transform: 'translate(-50%,-50%) scale(0.2)', opacity: 0.85 },
      { transform: 'translate(-50%,-50%) scale(3.2)', opacity: 0 },
    ],
    { duration: 700, easing: 'cubic-bezier(.2,.7,.3,1)' },
  ).onfinish = () => ring.remove();

  // ryba lecąca do wyniku
  const fishEl = document.createElement('div');
  fishEl.className = 'fx-fish' + (primary.golden ? ' golden' : '');
  fishEl.innerHTML = fishSVG(primary.sp);
  fishEl.style.left = x + 'px';
  fishEl.style.top = y + 'px';
  fxLayer.appendChild(fishEl);
  const dx = renderer.w * 0.5 - x;
  const dy = 66 - y;
  fishEl.animate(
    [
      { transform: 'translate(0, 0) scale(0.45) rotate(-12deg)', opacity: 0 },
      { offset: 0.22, transform: 'translate(0, -18px) scale(1.1) rotate(4deg)', opacity: 1 },
      { offset: 0.62, transform: 'translate(0, -22px) scale(1) rotate(-3deg)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.42) rotate(10deg)`, opacity: 0 },
    ],
    { duration: 820, easing: 'cubic-bezier(.3,.6,.2,1)' },
  ).onfinish = () => fishEl.remove();

  // nagroda
  const reward = document.createElement('div');
  reward.className = 'fx-reward' + (primary.golden ? ' golden' : rare ? ' rare' : '');
  reward.textContent = '+' + formatNumber(totalCoins);
  reward.style.left = x + 'px';
  reward.style.top = (y - 18) + 'px';
  fxLayer.appendChild(reward);
  reward.animate(
    [
      { transform: 'translate(-50%,-50%) scale(0.7)', opacity: 0 },
      { offset: 0.2, transform: 'translate(-50%,-70%) scale(1.08)', opacity: 1 },
      { transform: 'translate(-50%,-190%) scale(1)', opacity: 0 },
    ],
    { duration: 1050, easing: 'cubic-bezier(.2,.8,.3,1)' },
  ).onfinish = () => reward.remove();

  // iskry
  const sparks = primary.golden ? 14 : rare ? 9 : 3;
  for (let i = 0; i < sparks; i++) {
    const s = document.createElement('div');
    s.className = 'fx-spark';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    if (primary.golden) { s.style.background = '#ffe9a6'; s.style.boxShadow = '0 0 10px rgba(255,210,110,.95)'; }
    else if (rare) { s.style.background = '#d9c1ff'; s.style.boxShadow = '0 0 8px rgba(180,130,255,.9)'; }
    fxLayer.appendChild(s);
    const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
    const dist = 34 + Math.random() * 70;
    s.animate(
      [
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(0.2)`, opacity: 0 },
      ],
      { duration: 550 + Math.random() * 450, easing: 'cubic-bezier(.2,.7,.3,1)' },
    ).onfinish = () => s.remove();
  }
}

function pull() {
  if (modalBackdrop.classList.contains('open')) return;
  sfx.unlock();
  if (cast.phase !== 'cast') return;
  castBtn.classList.add('pressed');
  setTimeout(() => castBtn.classList.remove('pressed'), 110);
  sfx.pull();
  cast.elapsed += 0.8;
  renderer.setCast(cast);
  const pos = getBobberPos();
  renderer.spawnSplash(pos.x, pos.y, 5, [220, 248, 255]);
  if (cast.elapsed >= cast.duration) resolveCatch();
}

// ------------------------------------------------------------------ actions
function buyUpgrade(id) {
  const u = UPGRADES.find((x) => x.id === id);
  if (!u) return;
  if (upgradeMaxed(id)) { sfx.error(); return; }
  const cost = upgradeCost(id);
  if (state.coins < cost) {
    sfx.error();
    showToast(`Brakuje ${formatNumber(cost - Math.floor(state.coins))} monet`, '', 'i-clock');
    return;
  }
  state.coins -= cost;
  state.upgrades[id] += 1;
  state.stats.upgradesBought += 1;
  sfx.upgrade();
  renderUpgrades();
  const row = paneUpgrades.querySelector(`.upg[data-upg="${id}"]`);
  if (row) {
    row.classList.add('bought');
    setTimeout(() => row.classList.remove('bought'), 500);
  }
  renderQuests();
  updateHud();
  save();
}

function buyAmulet(id) {
  const a = AMULETS.find((x) => x.id === id);
  if (!a) return;
  if (state.pearls < a.cost) {
    sfx.error();
    showToast(`Potrzebujesz ${a.cost} ${a.cost === 1 ? 'perły' : 'pereł'} na ten amulet`, '', 'i-clock');
    return;
  }
  state.pearls -= a.cost;
  addBoost(a.id, a.duration);
  sfx.quest();
  showToast(`Aktywny amulet: ${a.name} (${a.duration} s)`, 'pink', 'i-spark');
  updateBoostUi();
  renderUpgrades();
  updateHud();
  save();
}

function buyGear(id) {
  const g = SHOP_GEAR_BY_ID[id];
  if (!g) return;
  const idx = clamp(Math.floor(state.gear[id] || 0), 0, g.tiers.length - 1);
  const next = g.tiers[idx + 1];
  if (!next) { sfx.error(); return; }
  if (state.coins < next.cost) {
    sfx.error();
    showToast(`Brakuje ${formatNumber(next.cost - Math.floor(state.coins))} monet`, '', 'i-clock');
    return;
  }
  state.coins -= next.cost;
  state.gear[id] = idx + 1;
  sfx.upgrade();
  showToast(`Nowy sprzęt: ${g.name} — ${next.name}`, 'gold', g.icon);
  renderShop();
  renderUpgrades();
  const row = paneShop.querySelector(`.shop-item[data-gear="${id}"]`);
  if (row) {
    row.classList.add('bought');
    setTimeout(() => row.classList.remove('bought'), 500);
  }
  boostHtmlCache = null;
  updateBoostUi();
  renderQuests();
  updateHud();
  save();
}

function buyBait(id) {
  const b = BAIT_BY_ID[id];
  if (!b) return;
  const currency = b.currency === 'pearls' ? 'pearls' : b.currency === 'gems' ? 'gems' : 'coins';
  const have = currency === 'pearls' ? state.pearls : currency === 'gems' ? state.gems : state.coins;
  if (have < b.cost) {
    sfx.error();
    const missing = Math.ceil(b.cost - have);
    const msg = currency === 'pearls'
      ? `Potrzebujesz ${b.cost} ${pearlWord(b.cost)} na tę przynętę (brakuje ${missing})`
      : currency === 'gems'
        ? `Potrzebujesz ${b.cost} ${gemWord(b.cost)} na tę przynętę (brakuje ${missing})`
        : `Brakuje ${formatNumber(missing)} monet na tę przynętę`;
    showToast(msg, '', 'i-clock');
    return;
  }
  if (currency === 'pearls') state.pearls -= b.cost;
  else if (currency === 'gems') spendGems(b.cost);
  else state.coins -= b.cost;
  const totalCasts = b.casts + baitCastsBonus();
  if (state.bait && state.bait.id === b.id) state.bait.casts += totalCasts;
  else state.bait = { id: b.id, casts: totalCasts };
  sfx.quest();
  showToast(`Aktywna przynęta: ${b.name} (${totalCasts} zarzutów)`, 'pink', b.icon);
  renderShop();
  if (activeTab === 'gems') renderGems();
  boostHtmlCache = null;
  updateBoostUi();
  updateHud();
  save();
}

function buyGemOffer(id) {
  const o = GEM_OFFER_BY_ID[id];
  if (!o || o.id === 'chest' || o.id === 'royalChest') return;
  if (state.gems < o.cost) {
    sfx.error();
    showToast(`Brakuje ${o.cost - state.gems} ${gemWord(o.cost - state.gems)} na „${o.name}”`, '', 'i-gem');
    return;
  }
  spendGems(o.cost);
  let added = 0;
  let boostName = '';
  if (o.id === 'boostGold') { added = addBoost('doubleCoins', 600); boostName = '×2 monety'; }
  if (o.id === 'boostCatch') { added = addBoost('doubleCatch', 300); boostName = '+1 ryba'; }
  sfx.quest();
  showToast(`${o.name} aktywny: ${boostName} na ${formatTime(added)}`, 'gold', o.icon);
  boostHtmlCache = null;
  updateBoostUi();
  updateHud();
  if (activeTab === 'gems') renderGems();
  save();
}

function buyPerk(id) {
  const p = GEM_PERK_BY_ID[id];
  if (!p) return;
  if (hasPerk(id)) { sfx.error(); return; }
  if (state.gems < p.cost) {
    sfx.error();
    showToast(`Brakuje ${p.cost - state.gems} ${gemWord(p.cost - state.gems)} na „${p.name}”`, '', 'i-gem');
    return;
  }
  spendGems(p.cost);
  state.perks[id] = true;
  sfx.upgrade();
  showToast(`Stałe ulepszenie aktywne: ${p.name}`, 'gold', p.icon);
  renderGems();
  boostHtmlCache = null;
  updateBoostUi();
  updateHud();
  save();
}

function buySkill(id) {
  const sk = SKILL_BY_ID[id];
  if (!sk) return;
  const rank = skillRank(id);
  if (rank >= sk.max) { sfx.error(); return; }
  const cost = skillCost(rank);
  if (state.skillPoints < cost) {
    sfx.error();
    showToast(`Potrzebujesz ${cost} ${skillPointWord(cost)} na tę umiejętność`, '', 'i-clock');
    return;
  }
  state.skillPoints -= cost;
  state.skills[id] = rank + 1;
  sfx.upgrade();
  showToast(`Umiejętność: ${sk.name} — ranga ${rank + 1}${rank + 1 >= sk.max ? ' (maks.)' : ''}`, 'pink', sk.icon);
  renderSkills();
  renderUpgrades();
  const row = paneSkills.querySelector(`.skill-row[data-skill="${id}"]`);
  if (row) {
    row.classList.add('bought');
    setTimeout(() => row.classList.remove('bought'), 500);
  }
  boostHtmlCache = null;
  updateBoostUi();
  updateHud();
  save();
}

function respecSkills() {
  const spent = totalSkillSpent();
  if (spent <= 0) {
    sfx.error();
    showToast('Nie masz wydanych punktów umiejętności do zwrotu', '', 'i-clock');
    return;
  }
  if (state.pearls < RESPEC_COST) {
    sfx.error();
    showToast(`Potrzebujesz ${RESPEC_COST} ${pearlWord(RESPEC_COST)} na reset umiejętności`, '', 'i-clock');
    return;
  }
  state.pearls -= RESPEC_COST;
  for (const sk of SKILLS) state.skills[sk.id] = 0;
  state.skillPoints += spent;
  sfx.quest();
  showToast(`Umiejętności zresetowane — odzyskano ${spent} ${skillPointWord(spent)}`, 'pink', 'i-spark');
  renderSkills();
  renderUpgrades();
  boostHtmlCache = null;
  updateBoostUi();
  updateHud();
  save();
}

function selectZone(id) {
  const idx = ZONES.findIndex((z) => z.id === id);
  if (idx < 0) return;
  if (state.zone === idx) return;
  if (!state.unlocked[idx]) {
    const cost = ZONES[idx].cost;
    if (idx > 0 && !state.unlocked[idx - 1]) {
      sfx.error();
      showToast('Najpierw odkryj poprzednie łowisko', '', 'i-lock');
      return;
    }
    if (state.coins < cost) {
      sfx.error();
      showToast(`Brakuje ${formatNumber(cost - Math.floor(state.coins))} monet na to łowisko`, '', 'i-clock');
      return;
    }
    state.coins -= cost;
    state.unlocked[idx] = true;
    showToast(`Odblokowano łowisko: ${ZONES[idx].name}!`, 'green', 'i-compass');
  }
  state.zone = idx;
  renderer.setZone(idx);
  sfx.zone();
  startNewCast();
  updateSceneChip();
  renderVoyage();
  renderQuests();
  updateHud();
  save();
}

function confirmPrestige() {
  const gain = PRESTIGE.starsFor(state.runEarned);
  if (gain <= 0) { closeModal(); return; }
  state.stars += gain;
  state.prestiges += 1;
  state.coins = 0;
  state.level = 1;
  state.xp = 0;
  state.zone = 0;
  state.unlocked = ZONES.map((_, i) => i === 0);
  state.upgrades = Object.fromEntries(UPGRADES.map((u) => [u.id, 0]));
  state.bait = null;
  state.skillPoints += PRESTIGE_SKILL_POINTS;
  state.runEarned = 0;
  state.boosts = { doubleCoins: 0, doubleCatch: 0 };
  closeModal();
  renderer.setZone(0);
  startNewCast();
  updateSceneChip();
  renderUpgrades();
  if (activeTab === 'shop') renderShop();
  if (activeTab === 'skills') renderSkills();
  if (activeTab === 'gems') renderGems();
  renderVoyage();
  renderQuests();
  renderAtlas();
  boostHtmlCache = null;
  updateBoostUi();
  updateHud();
  sfx.zone();
  showToast(`Nowy rejs rozpoczęty! Zdobyto ${gain} ★ (+${Math.round(gain * PRESTIGE.starBonus * 100)}% monet) i +${PRESTIGE_SKILL_POINTS} pkt umiejętności`, 'gold', 'i-star');
  save();
}

function toggleSound() {
  state.sound = !state.sound;
  sfx.setEnabled(state.sound);
  refreshSoundUi();
  if (state.sound) sfx.upgrade();
  if (modal.dataset.kind === 'settings') {
    modal.innerHTML = settingsHtml();
  }
  save();
}

function refreshSoundUi() {
  setClass(soundBtn, 'off', !state.sound);
  const use = soundBtn.querySelector('use');
  if (use) use.setAttribute('href', state.sound ? '#i-sound' : '#i-mute');
  soundBtn.title = state.sound ? 'Dźwięk włączony' : 'Dźwięk wyłączony';
  soundBtn.setAttribute('aria-label', soundBtn.title);
}

function resetProgress() {
  try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
  const keep = {
    sound: state.sound,
    gems: state.gems,
    perks: { ...state.perks },
    gemPacks: { ...state.gemPacks },
    daily: { ...state.daily },
    stats: {
      gemsEarned: state.stats.gemsEarned,
      gemsSpent: state.stats.gemsSpent,
      purchases: state.stats.purchases,
      chestsOpened: state.stats.chestsOpened,
      dailyClaims: state.stats.dailyClaims,
    },
  };
  state = defaultState();
  state.sound = keep.sound;
  state.gems = keep.gems;
  state.perks = { ...state.perks, ...keep.perks };
  state.gemPacks = { ...keep.gemPacks };
  state.daily = { ...keep.daily };
  Object.assign(state.stats, keep.stats);
  state.seenIntro = true;
  closeModal();
  renderer.setZone(0);
  startNewCast();
  updateSceneChip();
  boostHtmlCache = null;
  questHtmlCache = '';
  lastQuestDoneKey = '';
  updateBoostUi();
  refreshSoundUi();
  sfx.setEnabled(state.sound);
  renderUpgrades();
  if (activeTab === 'shop') renderShop();
  if (activeTab === 'skills') renderSkills();
  if (activeTab === 'gems') renderGems();
  renderVoyage();
  renderAtlas();
  renderQuests();
  updateHud();
  sfx.zone();
  showToast('Postęp zresetowany — miłego łowienia!', 'green', 'i-check');
  save();
}

function handleAction(action, el, event) {
  switch (action) {
    case 'cast': {
      event.preventDefault();
      pull();
      break;
    }
    case 'tab':
      setTab(el.dataset.tab);
      break;
    case 'goto-zones':
      setTab('voyage');
      break;
    case 'buy-upgrade':
      buyUpgrade(el.dataset.upgClick);
      break;
    case 'buy-amulet':
      buyAmulet(el.dataset.amulet);
      break;
    case 'buy-gear':
      buyGear(el.dataset.gearId);
      break;
    case 'buy-bait':
      buyBait(el.dataset.baitId);
      break;
    case 'buy-skill':
      buySkill(el.dataset.skillId);
      break;
    case 'skill-respec':
      respecSkills();
      break;
    case 'gem-buy':
      openCheckout(el.dataset.packId);
      break;
    case 'gem-pay':
      confirmCheckout();
      break;
    case 'gem-method':
      if (!checkoutBusy && pendingCheckout && !checkoutResult) {
        pendingCheckout.method = el.dataset.method;
        modal.innerHTML = checkoutHtml();
      }
      break;
    case 'gem-success':
      closeModal();
      setTab('gems');
      break;
    case 'daily-open':
      openDailyModal();
      break;
    case 'daily-claim':
      claimDaily();
      break;
    case 'open-chest':
      openGemChest(el.dataset.offerId);
      break;
    case 'chest-again': {
      const id = el.dataset.offerId;
      closeModal();
      openGemChest(id);
      break;
    }
    case 'buy-gem-offer':
      buyGemOffer(el.dataset.offerId);
      break;
    case 'buy-perk':
      buyPerk(el.dataset.perkId);
      break;
    case 'zone':
      selectZone(el.dataset.zoneId);
      break;
    case 'atlas-filter':
      atlasFilter = el.dataset.zone === 'all' ? 'all' : Number(el.dataset.zone);
      renderAtlas();
      break;
    case 'fish-info': {
      const sp = SPECIES_BY_ID[el.dataset.fish];
      if (sp) openFishModal(sp);
      break;
    }
    case 'quest-claim':
      claimQuest();
      break;
    case 'prestige':
      openPrestigeModal();
      break;
    case 'prestige-confirm':
      confirmPrestige();
      break;
    case 'close-modal':
      closeModal();
      break;
    case 'toggle-sound':
      toggleSound();
      break;
    case 'reset-save':
      if (!resetArmed) {
        resetArmed = true;
        modal.innerHTML = settingsHtml();
        clearTimeout(resetArmTimer);
        resetArmTimer = setTimeout(() => {
          if (resetArmed && modal.dataset.kind === 'settings') {
            resetArmed = false;
            modal.innerHTML = settingsHtml();
          }
        }, 4000);
      } else {
        resetArmed = false;
        clearTimeout(resetArmTimer);
        resetProgress();
      }
      break;
    default:
      break;
  }
}

// ------------------------------------------------------------------ offline
function applyOffline(awaySeconds) {
  const prof = offlineProfile();
  const secs = Math.min(awaySeconds, prof.hours * 3600);
  if (secs < 10) return null;
  const fishPerCast = 1 + extraFishChance();
  const cycle = castDuration() + restDuration();
  const casts = secs / cycle;
  const fullCasts = Math.floor(casts);
  const fishCount = Math.max(1, Math.floor(casts * fishPerCast));

  // przynęta działa przez dostępną liczbę zarzutów, potem liczymy stawkę bazową
  const basePer = avgCoinsPerCast(state.zone, false);
  const baitPer = avgCoinsPerCast(state.zone, true);
  const baitCasts = state.bait && fullCasts > 0 ? Math.min(fullCasts, state.bait.casts) : 0;
  const rawCoins = baitCasts * baitPer + (casts - baitCasts) * basePer;
  const coins = Math.floor(rawCoins * boostMult('doubleCoins') * prof.eff * prof.merchantMult);
  const xp = Math.floor(casts * fishPerCast * 8 * xpMult());
  if (coins <= 0) return null;

  if (baitCasts > 0) {
    state.bait.casts -= baitCasts;
    if (state.bait.casts <= 0) state.bait = null;
    refreshBaitUi(state.bait === null);
  }

  state.coins += coins;
  state.stats.earned += coins;
  state.runEarned += coins;
  state.stats.fishCaught += fishCount;
  state.stats.casts += fullCasts;
  if (coins > state.stats.bestCatch) state.stats.bestCatch = coins;
  addXp(xp);

  // amulety również płyną z czasem
  const rest = Math.max(0, awaySeconds - secs);
  if (rest > 0 && state.boosts.doubleCoins > 0) state.boosts.doubleCoins = 0;
  if (rest > 0 && state.boosts.doubleCatch > 0) state.boosts.doubleCatch = 0;

  return {
    away: secs,
    actualAway: awaySeconds,
    capHours: prof.hours,
    eff: prof.eff,
    fish: fishCount,
    coins,
  };
}

function applyAwayDecay(awaySeconds) {
  for (const a of AMULETS) {
    if (state.boosts[a.id] > 0) state.boosts[a.id] = Math.max(0, state.boosts[a.id] - awaySeconds);
  }
}

// ------------------------------------------------------------------ init
function renderAll() {
  refreshSoundUi();
  updateSceneChip();
  renderUpgrades();
  renderAtlas();
  renderVoyage();
  renderQuests();
  boostHtmlCache = null;
  updateBoostUi();
  updateHud();
  setTab('upgrades');
  updateCastUi();
}

function boot() {
  refreshSoundUi();
  renderer.setZone(state.zone);

  const now = Date.now();
  const away = Math.max(0, (now - state.lastSeen) / 1000);
  if (hadSave && away > 10) {
    applyAwayDecay(away);
    pendingOffline = applyOffline(away);
  }

  startNewCast();
  renderAll();

  if (pendingOffline) {
    // pokaż okno offline po starcie (po zamknięciu ekranu powitalnego, jeśli jest)
    showToast(`Rybak zarobił offline +${formatNumber(pendingOffline.coins)} monet`, 'gold', 'i-moon');
  }
  if (!state.seenIntro) {
    openIntroModal();
    state.seenIntro = true;
  } else if (pendingOffline) {
    openOfflineModal(pendingOffline);
  }
  save();

  // zdarzenia UI
  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    handleAction(el.dataset.action, el, event);
  });
  soundBtn.addEventListener('click', () => { sfx.unlock(); toggleSound(); });
  settingsBtn.addEventListener('click', () => { sfx.unlock(); openSettings(); });
  modalBackdrop.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.code === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
      return;
    }
    if (event.code === 'Space' || event.key === ' ') {
      const tag = (event.target && event.target.tagName) || '';
      if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (modalBackdrop.classList.contains('open')) return;
      event.preventDefault();
      pull();
    }
  });
  document.addEventListener('pointerdown', () => sfx.unlock(), { passive: true });

  // autozapis (w tle nie przesuwamy znacznika ostatniej obecności)
  setInterval(() => save(!document.hidden), 5000);
  window.addEventListener('beforeunload', () => save(!document.hidden));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) save(true);
    else { lastTs = 0; save(true); }
  });

  // pętla gry
  lastTs = 0;
  requestAnimationFrame(function frame(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.1, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;

    state.stats.playTime += dt;
    tickBoosts(dt);

    if (cast.phase === 'cast') {
      cast.elapsed += dt;
      if (cast.elapsed >= cast.duration) resolveCatch();
    } else {
      cast.elapsed += dt;
      if (cast.elapsed >= cast.duration) startNewCast();
    }

    renderer.setCast(cast);
    renderer.render(dt);

    uiAccum += dt;
    updateCastUi();
    updateHud();
    if (uiAccum >= 0.25) {
      uiAccum = 0;
      updateAffordability();
      updateBoostUi();
      renderQuests();
    }

    requestAnimationFrame(frame);
  });
}

boot();

// eksport dla testów / konsoli
if (typeof window !== 'undefined') {
  window.__rybna = {
    get state() { return state; },
    get cast() { return cast; },
    pull,
    resolveCatch,
    applyOffline,
    openOfflineModal,
    save,
  };
}
