// ─────────────────────────────────────────────────────────────
//  PUSZKOMAT 100 000 000 — pętla gry, sterowanie, zapis, ekonomia
//  Puszki + butelki + złote puszki, poziomy, skille, gołębie, pad
// ─────────────────────────────────────────────────────────────
import {
  TOTAL_CANS, PILE, MACHINE, ZONE, YARD, PLAYER_START,
  UPGRADE_MAP, GEAR_MAP, SKILL_MAP, BOOSTS, RELIC_MAP,
  deriveStats, applyXp, formatMoney, formatMoneyCompact, formatInt, roundMoney,
} from './config.js';
import {
  loadState, saveState, resetGameState, buyUpgrade, buyGear, buySkill,
  computeOffline, applyOffline, rollRelic, renovationRequirement, performRenovation,
} from './state.js';
import {
  POWERS, POWER_MAP, powerUnlocked, STORY_CHAPTERS, STORY_LENGTH,
  QUEST_TEMPLATE_MAP, buildInitialQuests, questEvent, checkAchievements,
} from './content.js';
import { World, terrainHeight } from './world.js';
import { GameUI } from './ui.js';
import { SoundEngine } from './audio.js';
import {
  t, setLanguage, loadStoredLanguage, saveStoredLanguage, nextLanguage, getLanguageLabel,
} from './i18n.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const dampN = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
function readStickAxes(axes, ix, iy, dz = 0.22) {
  const x = Number(axes?.[ix]) || 0;
  const y = Number(axes?.[iy]) || 0;
  const mag = Math.hypot(x, y);
  if (!Number.isFinite(mag) || mag <= dz) return { x: 0, y: 0, mag: 0 };
  // Radial deadzone keeps diagonal movement and camera speed natural.
  const scaled = Math.min(1, (mag - dz) / (1 - dz));
  return { x: (x / mag) * scaled, y: (y / mag) * scaled, mag: scaled };
}

function menuDirectionFromStick(axes, current) {
  const x = Number(axes?.[0]) || 0;
  const y = Number(axes?.[1]) || 0;
  const absX = Math.abs(x);
  const absY = Math.abs(y);
  if (current) {
    const curVal = current === 'left' ? -x : current === 'right' ? x : current === 'up' ? -y : y;
    const otherVal = (current === 'left' || current === 'right') ? absY : absX;
    // Hysteresis prevents rapid direction flicker around diagonals.
    if (curVal >= 0.36 && curVal >= otherVal - 0.08) return current;
  }
  if (Math.max(absX, absY) < 0.55) return null;
  if (absX >= absY) return x > 0 ? 'right' : 'left';
  return y > 0 ? 'down' : 'up';
}

function bootFail(message) {
  const boot = document.getElementById('boot');
  if (!boot) return;
  boot.classList.add('error');
  boot.classList.remove('done');
  const msg = document.getElementById('bootMsg');
  if (msg) msg.textContent = message;
}

function init() {
  // Load and apply the saved language before any visible string is rendered.
  setLanguage(loadStoredLanguage());

  const canvas = document.getElementById('game');
  const boot = document.getElementById('boot');

  // ── Sound ───────────────────────────────────────────────
  const sound = new SoundEngine();

  // ── World ───────────────────────────────────────────────
  let world;
  try {
    world = new World(canvas);
  } catch (err) {
    console.error('WebGL init failed', err);
    bootFail(t('toasts.bootGraphicsFail'));
    return;
  }

  // ── Persistent state ────────────────────────────────────
  let state = loadState();
  let stats = deriveStats(state);
  sound.enabled = state.settings.sound !== false;
  world.setQuality(state.settings.quality || 'auto');
  world.setPrice(stats.canValue, stats.bottleValue);
  world.setGoldenChance(stats.goldenChance);
  world.setPileRemaining(state.remaining);
  if (typeof world.setRelics === 'function') world.setRelics(state.relics || []);

  // Offline earnings are computed once, on load, before anything else.
  const bootNow = Date.now();
  const bootOffline = computeOffline(state, stats, bootNow);
  let bootLevels = 0;
  if (bootOffline.cans > 0) bootLevels = applyOffline(state, bootOffline)?.levelsGained || 0;
  if (bootLevels > 0) {
    bootOffline.levels = bootLevels;
    Object.assign(stats, deriveStats(state));
    world.setPrice(stats.canValue, stats.bottleValue);
    world.setGoldenChance(stats.goldenChance);
  }
  state.lastSeen = bootNow;
  world.setPileRemaining(state.remaining);
  let pendingOfflineModal = (bootOffline.cans > 0 && bootOffline.away >= 90) ? bootOffline : null;

  // Ensure the auto-accepted quest board is populated (new game or old save).
  if (!state.quests.active.some(Boolean)) buildInitialQuests(state, stats);

  // ── Runtime-only variables ──────────────────────────────
  const player = { x: PLAYER_START.x, z: PLAYER_START.z, y: 0, vx: 0, vz: 0 };
  let droneTimer = state.gear.drone ? (stats.droneInterval || 16) : 0;
  let autoAccum = 0;
  let autoSerial = 0;
  let depositAccum = 0, batchMoney = 0, batchCans = 0, batchTimer = 0, batchTripCounted = false, wasDepositing = false, coinAccum = 0;
  const shovelAcc = { v: 0 }, vacAcc = { v: 0 };
  let cartLoadAccum = 0, cartUnloadAccum = 0, cartTripCounted = false;
  let cartBatchMoney = 0, cartBatchCans = 0, cartBatchTimer = 0;
  let toolSoundAccum = 0;
  let hudDirty = true, lastHud = -1, lastSave = performance.now();
  let elapsed = 0, lastFrame = performance.now();
  let bootDismissed = false, victoryShown = state.remaining <= 0;
  let lastObjective = null;
  let qualityIndex = 0;

  // Wzmocnienia z wydarzeń (kebab, energetyk, kawa, złota godzina)
  const boost = { active: null };
  let nextEventAt = 30 + Math.random() * 14;

  // Moce specjalne (odnowienia i aktywna moc — stan runtime)
  const powerRT = { active: null, cooldowns: {} };
  // Skrzynia z dostawą (stan runtime)
  const crate = { active: false, x: 0, z: 0, timer: state.crateTimer || 35 };
  let storyAccum = 0, achieveAccum = 0;
  let bootQuestsPending = bootOffline.cans > 0;

  // Pad (Gamepad API) — stan i poprzednie przyciski do wykrywania krawędzi
  const gamepad = {
    connected: false, index: null, id: '', name: 'Pad', type: 'standard',
    moveX: 0, moveY: 0, prev: [], announced: false, soundUnlocked: false,
    navDir: null, navNextAt: 0, scrollDir: 0, scrollNextAt: 0, menuActive: false,
    muteIndex: null, muteWasDown: false, lastMuteAt: 0,
    r3Down: false, r3HoldStart: 0, r3LongFired: false, r3Cycle: 0,
  };
  // Gameplay shortcuts: 1=A/Cross, 2=B/Circle, 3=LT/L2, 4=RT/R2.
  // Powers 5-8 use R3 (tap = first ready, hold = next ready) or keys 5-8.
  const PAD_POWER_BUTTONS = [0, 1, 6, 7];

  // ── Input state (needed by actions / UI callbacks) ──────
  const keys = new Set();
  const MOVE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);
  function powerShortcutIndex(e) {
    const code = e.code || '';
    const m = /^(?:Digit|Numpad)([1-8])$/.exec(code);
    if (m) return Number(m[1]) - 1;
    // Fallback for WebViews / layouts where e.code is missing.
    const key = e.key || '';
    if (/^[1-8]$/.test(key)) return Number(key) - 1;
    return -1;
  }
  const joystickEl = document.getElementById('joystick');
  const joyKnob = document.getElementById('joyKnob');
  const joy = { active: false, id: null, nx: 0, ny: 0, max: 37 };
  const orbit = { id: null, lastX: 0, lastY: 0 };

  function resetJoystick() {
    joy.active = false; joy.id = null; joy.nx = 0; joy.ny = 0;
    if (joyKnob) joyKnob.style.transform = 'translate(0px, 0px)';
  }

  function clearMovementInput() {
    keys.clear();
    resetJoystick();
    orbit.id = null;
    canvas.classList.remove('dragging');
  }

  function resetGamepadInput(resetPrev = false) {
    gamepad.moveX = 0; gamepad.moveY = 0;
    gamepad.navDir = null; gamepad.navNextAt = 0;
    gamepad.scrollDir = 0; gamepad.scrollNextAt = 0;
    if (resetPrev) gamepad.prev = [];
  }

  function totalBackpack(s = state) {
    return s.backpack + (s.backpackBottles || 0) + (s.backpackGold || 0);
  }

  function takeFromBackpack(s, n) {
    let left = Math.max(0, n);
    const cans = Math.min(s.backpack, left); s.backpack -= cans; left -= cans;
    const bottles = Math.min(s.backpackBottles || 0, left); s.backpackBottles -= bottles; left -= bottles;
    const gold = Math.min(s.backpackGold || 0, left); s.backpackGold -= gold; left -= gold;
    return { cans, bottles, gold, total: cans + bottles + gold };
  }

  function totalCart(s = state) {
    return (s.cartCans || 0) + (s.cartBottles || 0) + (s.cartGold || 0);
  }

  function takeFromCart(s, n) {
    let left = Math.max(0, n);
    const cans = Math.min(s.cartCans || 0, left); s.cartCans -= cans; left -= cans;
    const bottles = Math.min(s.cartBottles || 0, left); s.cartBottles -= bottles; left -= bottles;
    const gold = Math.min(s.cartGold || 0, left); s.cartGold -= gold; left -= gold;
    return { cans, bottles, gold, total: cans + bottles + gold };
  }

  function addCollectedItem(run = getRunStats()) {
    if (state.remaining <= 0) return -1;
    const roll = Math.random();
    let kind = 0;
    if (roll < run.goldenChance) kind = 2;
    else if (roll < run.goldenChance + 0.2 * (1 - run.goldenChance)) kind = 1;
    state.remaining -= 1;
    if (kind === 1) state.backpackBottles = (state.backpackBottles || 0) + 1;
    else if (kind === 2) state.backpackGold = (state.backpackGold || 0) + 1;
    else state.backpack += 1;
    return kind;
  }

  function collectWithTool(rate, dt, accum) {
    if (!(rate > 0) || state.remaining <= 0) { accum.v = 0; return 0; }
    const free = Math.max(0, stats.capacity - totalBackpack() - world.inFlight);
    if (free <= 0) { accum.v = Math.min(accum.v + rate * dt, 2); return 0; }
    accum.v = Math.min(accum.v + rate * dt, 600);
    let n = Math.floor(accum.v);
    if (n <= 0) return 0;
    n = Math.min(n, free, state.remaining, 400);
    let got = 0;
    const run = getRunStats();
    for (let i = 0; i < n; i++) {
      if (addCollectedItem(run) < 0) break;
      got++;
    }
    accum.v = Math.max(0, accum.v - got);
    if (got > 0) {
      state.stats.toolCollected = (state.stats.toolCollected || 0) + got;
      hudDirty = true;
      toolSoundAccum += got;
      if (toolSoundAccum >= 6) {
        toolSoundAccum = 0;
        sound.pickup(0);
      }
      trackQuest('tool', got);
    }
    return got;
  }

  function itemsValue(items, extraMult = 1) {
    const run = getRunStats();
    const mult = (run.itemValueMult || 1) * extraMult;
    return roundMoney(
      (items.cans * run.canValue +
        items.bottles * run.bottleValue +
        items.gold * run.canValue * run.goldMultiplier) * mult,
    );
  }

  function itemsXp(items) {
    return items.cans * stats.xpCan + items.bottles * stats.xpBottle + items.gold * stats.xpGold;
  }

  function getRunStats() {
    const b = boost.active?.def;
    const activePower = powerRT.active ? POWER_MAP[powerRT.active.id] : null;
    if (!b && !activePower) return stats;
    const s = { ...stats };
    if (b) {
      if (b.stat && b.mult) s[b.stat] = (s[b.stat] || 0) * b.mult;
      if (b.stat && b.add) s[b.stat] = (s[b.stat] || 0) + b.add;
      if (b.radiusStat && b.radiusMult) s[b.radiusStat] = (s[b.radiusStat] || 0) * b.radiusMult;
      if (b.multStats) {
        for (const [key, mult] of Object.entries(b.multStats)) s[key] = (s[key] || 0) * mult;
      }
      if (b.valueMult) s.itemValueMult = (s.itemValueMult || 1) * b.valueMult;
      if (b.crateRewardMult) s.crateRewardMult = (s.crateRewardMult || 1) * b.crateRewardMult;
      if (b.autoMult) {
        s.autoRate *= b.autoMult;
        s.autoIncome *= b.autoMult;
      }
      if (b.stat === 'autoRate' && b.mult) s.autoIncome = (s.autoIncome || 0) * b.mult;
    }
    const fx = activePower?.fx;
    if (fx) {
      if (fx.radiusMult) {
        s.canRadius *= fx.radiusMult;
        s.bottleRadius *= fx.radiusMult;
        s.magnetRadius *= fx.radiusMult;
      }
      if (fx.pickupMult) {
        s.pickupRate *= fx.pickupMult;
        s.bottleRate *= fx.pickupMult;
      }
      if (fx.goldAdd) s.goldenChance = Math.min(0.6, s.goldenChance + fx.goldAdd);
      if (fx.valueMult) s.itemValueMult = (s.itemValueMult || 1) * fx.valueMult;
      if (fx.autoMult) {
        s.autoRate *= fx.autoMult;
        s.autoIncome *= fx.autoMult;
      }
    }
    return s;
  }

  function refreshStats() {
    Object.assign(stats, deriveStats(state));
    world.setPrice(stats.canValue, stats.bottleValue);
    world.setGoldenChance(getRunStats().goldenChance);
    if (typeof world.setRelics === 'function') world.setRelics(state.relics || []);
  }

  function persist() {
    state.lastSeen = Date.now();
    state.droneTimer = droneTimer;
    state.crateTimer = crate.active ? 25 : Math.max(5, crate.timer);
    saveState(state);
  }

  // ── Level / XP ──────────────────────────────────────────
  function handleLevelUp(gained) {
    if (!gained || gained <= 0) return;
    sound.levelUp();
    ui.toast(t('toasts.levelUp', { level: state.level, points: gained }), {
      iconName: 'star', tone: 'good', duration: 3800,
    });
    hudDirty = true;
  }

  function grantXp(amount) {
    if (!(amount > 0)) return 0;
    const gained = applyXp(state, amount);
    if (gained > 0) handleLevelUp(gained);
    return gained;
  }

  // ── Trofea ──────────────────────────────────────────────
  function checkAllAchievements() {
    const unlocked = checkAchievements(state, stats);
    if (!unlocked.length) return;
    for (const a of unlocked) {
      sound.coin();
      const extra = `${a.reward?.money ? t('toasts.trophyMoney', { money: formatMoneyCompact(a.reward.money) }) : ''}${a.reward?.sp ? t('toasts.trophyPoints', { points: a.reward.sp }) : ''}`;
      ui.toast(t('toasts.trophy', { name: a.name, extra }), {
        iconName: a.icon || 'trophy', tone: 'good', duration: 4200,
      });
    }
    ui.bumpMoney();
    ui.updateLevelUI();
    hudDirty = true;
    persist();
  }

  // ── Zlecenia (automatycznie przyjmowane) ────────────────
  function trackQuest(event, amount) {
    if (!(amount > 0)) return;
    const res = questEvent(state, stats, event, amount);
    if (res.levelsGained > 0) handleLevelUp(res.levelsGained);
    if (res.completed.length) {
      for (const c of res.completed) {
        sound.coin();
        ui.toast(t('toasts.questDone', {
          title: c.title,
          money: formatMoneyCompact(c.reward.money),
          extra: c.bonusSp ? t('toasts.questBonusSp') : '',
        }), {
          iconName: 'contract', tone: 'good', duration: 3600,
        });
      }
      ui.bumpMoney();
      hudDirty = true;
      persist();
    }
    if (res.completed.length || res.levelsGained > 0) checkAllAchievements();
  }

  // ── Economy helpers ─────────────────────────────────────
  function settleItems(items, source, extraMult = 1) {
    if (items.total <= 0) return { gain: 0, xp: 0, levels: 0 };
    const gain = itemsValue(items, extraMult);
    const xp = itemsXp(items);
    state.money = roundMoney(state.money + gain);
    state.stats.totalDelivered += items.total;
    if (source === 'drone') state.stats.droneDelivered += items.total;
    else state.stats.manualDelivered += items.total;
    if (source === 'cart') state.stats.cartDelivered = (state.stats.cartDelivered || 0) + items.total;
    state.stats.cansDelivered = (state.stats.cansDelivered || 0) + items.cans;
    state.stats.bottlesDelivered = (state.stats.bottlesDelivered || 0) + items.bottles;
    state.stats.goldDelivered = (state.stats.goldDelivered || 0) + items.gold;
    state.stats.lifetimeEarned = roundMoney(state.stats.lifetimeEarned + gain);
    const levels = grantXp(xp);
    trackQuest('deliver', items.total);
    trackQuest('can', items.cans);
    trackQuest('bottle', items.bottles);
    trackQuest('gold', items.gold);
    trackQuest('earn', gain);
    checkAllAchievements();
    return { gain, xp, levels };
  }

  function flushBatchPopup() {
    if (batchCans <= 0) { batchMoney = 0; batchCans = 0; batchTimer = 0; return; }
    const p = world.playerPopupPoint();
    if (p.visible && batchMoney >= 0.005) ui.floater(`+${formatMoney(batchMoney)}`, p.x, p.y, 'money');
    batchMoney = 0; batchCans = 0; batchTimer = 0;
  }

  function flushCartPopup() {
    if (cartBatchCans <= 0) { cartBatchMoney = 0; cartBatchCans = 0; cartBatchTimer = 0; return; }
    const p = world.playerPopupPoint();
    if (p.visible && cartBatchMoney >= 0.005) ui.floater(t('toasts.floaters.cart', { money: formatMoney(cartBatchMoney) }), p.x, p.y, 'money');
    cartBatchMoney = 0; cartBatchCans = 0; cartBatchTimer = 0;
  }

  function deliverWithDrone() {
    if (world.droneState.mode !== 'idle') return;
    const total = totalBackpack();
    if (total <= 0) return;
    const items = takeFromBackpack(state, total);
    depositAccum = 0;
    const { gain } = settleItems(items, 'drone');
    state.stats.trips += 1;
    trackQuest('trip', 1);
    droneTimer = 0;
    world.launchDrone();
    sound.whoosh(); sound.coin();
    const p = world.playerPopupPoint();
    if (p.visible) ui.floater(t('toasts.floaters.drone', { money: formatMoney(gain) }), p.x, p.y, 'drone');
    ui.bumpMoney();
    hudDirty = true;
  }

  // ── Moce specjalne ──────────────────────────────────────
  function getPowerState(id) {
    const def = POWER_MAP[id];
    if (!def) return { state: 'cooldown', remaining: 0, total: 1 };
    const cooldownTotal = def.cooldown * stats.powerCooldownMult;
    const durationTotal = def.duration * stats.powerDurationMult;
    if (powerRT.active?.id === id) {
      return { state: 'active', remaining: Math.max(0, powerRT.active.endsAt - elapsed), total: powerRT.active.total };
    }
    const readyAt = powerRT.cooldowns[id] || 0;
    const remaining = Math.max(0, readyAt - elapsed);
    if (remaining > 0) {
      return { state: 'cooldown', remaining, total: Math.max(cooldownTotal, durationTotal || 0, 1) };
    }
    return { state: 'ready', remaining: 0, total: Math.max(cooldownTotal, 1) };
  }

  function getPowerInfo() {
    const items = {};
    for (const id of state.powers || []) items[id] = getPowerState(id);
    let active = null;
    if (powerRT.active) {
      const def = POWER_MAP[powerRT.active.id];
      if (def) {
        active = {
          id: def.id, name: def.name, icon: def.icon,
          remaining: Math.max(0, powerRT.active.endsAt - elapsed),
        };
      }
    }
    return { items, active };
  }

  function activatePower(id) {
    const def = POWER_MAP[id];
    if (!def || !powerUnlocked(state, id)) return { ok: false, reason: 'locked' };
    if (powerRT.active) {
      ui.toast(t('toasts.powerAlreadyActive'), { iconName: 'bolt', tone: 'warn', duration: 2200 });
      sound.denied();
      return { ok: false, reason: 'active' };
    }
    const ps = getPowerState(id);
    if (ps.state !== 'ready') { sound.denied(); return { ok: false, reason: ps.state }; }

    const cooldownTotal = Math.max(1, def.cooldown * stats.powerCooldownMult);

    if (def.fx?.instantMult) {
      const total = totalBackpack();
      if (total <= 0) {
        sound.denied();
        ui.toast(t('toasts.powerEmpty', { name: def.name }), { iconName: def.icon, tone: 'warn', duration: 2400 });
        return { ok: false, reason: 'empty' };
      }
      const items = takeFromBackpack(state, total);
      depositAccum = 0;
      batchTripCounted = false;
      const res = settleItems(items, 'manual', def.fx.instantMult);
      state.stats.trips += 1;
      trackQuest('trip', 1);
      powerRT.cooldowns[id] = elapsed + cooldownTotal;
      state.stats.powerUses = (state.stats.powerUses || 0) + 1;
      trackQuest('power', 1);
      world.spawnCoins(10);
      sound.whoosh(); sound.coin();
      const p = world.playerPopupPoint();
      if (p.visible) ui.floater(t('toasts.floaters.express', { money: formatMoneyCompact(res.gain) }), p.x, p.y, 'money');
      ui.toast(t('toasts.express', { name: def.name, gain: formatMoneyCompact(res.gain) }), {
        iconName: def.icon, tone: 'good', duration: 3400,
      });
      ui.bumpMoney();
      hudDirty = true;
      persist();
      checkAllAchievements();
      ui.setPowers(getPowerInfo());
      return { ok: true, gain: res.gain };
    }

    const dur = Math.max(1, def.duration * stats.powerDurationMult);
    powerRT.active = { id, endsAt: elapsed + dur, total: dur };
    powerRT.cooldowns[id] = elapsed + cooldownTotal;
    state.stats.powerUses = (state.stats.powerUses || 0) + 1;
    world.setGoldenChance(getRunStats().goldenChance);
    sound.whoosh();
    trackQuest('power', 1);
    ui.toast(t('toasts.powerStart', { name: def.name, desc: def.desc }), { iconName: def.icon, tone: 'info', duration: 3400 });
    hudDirty = true;
    persist();
    checkAllAchievements();
    ui.setPowers(getPowerInfo());
    return { ok: true };
  }

  function updatePowerTimers() {
    if (!powerRT.active) return;
    if (elapsed >= powerRT.active.endsAt) {
      const def = POWER_MAP[powerRT.active.id];
      powerRT.active = null;
      world.setGoldenChance(getRunStats().goldenChance);
      if (def) ui.toast(t('toasts.powerExpired', { name: def.name }), { iconName: def.icon, tone: 'info', duration: 1800 });
      ui.setPowers(getPowerInfo());
    }
  }

  // ── Skrzynia z dostawą ──────────────────────────────────
  function trySpawnCrate() {
    if (crate.active || state.remaining <= 0) return;
    let x = 0, z = 0;
    for (let attempt = 0; attempt < 8; attempt++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.min(YARD.radius - 3.5, PILE.radius * world.pileScale + 5 + Math.random() * 7);
      x = PILE.x + Math.cos(angle) * radius;
      z = PILE.z + Math.sin(angle) * radius;
      const dx = x - YARD.x, dz = z - YARD.z, d = Math.hypot(dx, dz);
      const maxR = YARD.radius - 2.2;
      if (d > maxR) { x = YARD.x + (dx / d) * maxR; z = YARD.z + (dz / d) * maxR; }
      const nearMachine = x > MACHINE.collisionMinX - 1.6 && x < MACHINE.collisionMaxX + 1.6
        && z > MACHINE.collisionMinZ - 1.6 && z < MACHINE.collisionMaxZ + 1.6;
      if (!nearMachine) break;
    }
    crate.active = true; crate.x = x; crate.z = z;
    world.spawnCrate(x, z);
    sound.whoosh();
    ui.toast(t('toasts.crateLanded'), {
      iconName: 'box', tone: 'info', duration: 3800,
    });
  }

  function collectCrate() {
    if (!crate.active) return;
    crate.active = false;
    world.removeCrate();
    const cap = stats.capacity || 25;
    const crateMult = stats.crateRewardMult || 1;
    const money = roundMoney(Math.max(120, stats.avgValue * cap * 2 + stats.autoIncome * 25) * stats.questRewardMult * crateMult);
    const xp = Math.max(60, stats.avgXp * cap * 0.8) * crateMult;
    state.money = roundMoney(state.money + money);
    state.stats.lifetimeEarned = roundMoney(state.stats.lifetimeEarned + money);
    state.stats.crateEarned = roundMoney((state.stats.crateEarned || 0) + money);
    state.stats.cratesOpened = (state.stats.cratesOpened || 0) + 1;
    grantXp(xp);
    for (const id of Object.keys(powerRT.cooldowns)) {
      powerRT.cooldowns[id] = Math.max(elapsed, powerRT.cooldowns[id] - 12);
    }
    state.crateTimer = (55 + Math.random() * 30) * (stats.crateCooldownMult || 1);
    crate.timer = state.crateTimer;
    world.spawnCoins(10, world.crate.position);
    sound.coin();
    ui.toast(t('toasts.crateCollected', { money: formatMoneyCompact(money), xp: formatInt(xp) }), {
      iconName: 'box', tone: 'good', duration: 3800,
    });
    const p = world.playerPopupPoint();
    if (p.visible) ui.floater(t('toasts.floaters.crate', { money: formatMoneyCompact(money) }), p.x, p.y, 'money');
    trackQuest('crate', 1);
    ui.bumpMoney();
    hudDirty = true;
    checkAllAchievements();
    persist();
  }

  // ── Fabuła (rozdziały) ──────────────────────────────────
  function checkStory() {
    if (ui.modalOpen) return;
    if ((state.story?.chapter || 0) >= STORY_LENGTH) return;
    const idx = state.story.chapter || 0;
    const chapter = STORY_CHAPTERS[idx];
    if (!chapter) return;
    let req;
    try { req = chapter.req(state, stats); } catch { return; }
    if (!req?.done) return;

    state.story.chapter = idx + 1;
    state.stats.storyDone = (state.stats.storyDone || 0) + 1;
    const money = chapter.reward?.money || 0;
    const sp = chapter.reward?.sp || 0;
    if (money > 0) {
      state.money = roundMoney(state.money + money);
      state.stats.lifetimeEarned = roundMoney(state.stats.lifetimeEarned + money);
    }
    if (sp > 0) state.skillPoints = (state.skillPoints || 0) + sp;
    let powerName = '';
    if (chapter.reward?.unlockPower && !state.powers.includes(chapter.reward.unlockPower)) {
      state.powers.push(chapter.reward.unlockPower);
      const pw = POWER_MAP[chapter.reward.unlockPower];
      powerName = pw ? pw.name : '';
    }
    hudDirty = true;
    ui.renderPowerBar();
    ui.updateLevelUI();
    sound.coin();
    persist();
    checkAllAchievements();

    const doneToast = () => {
      const bits = [];
      if (money > 0) bits.push(t('toasts.chapterMoney', { money: formatMoneyCompact(money) }));
      if (sp > 0) bits.push(t('toasts.chapterPoints', { sp }));
      if (powerName) bits.push(t('toasts.chapterPower', { name: powerName }));
      ui.toast(t('toasts.chapterComplete', {
        title: chapter.title,
        extra: bits.length ? ` · ${bits.join(' · ')}` : '',
      }), {
        iconName: chapter.icon, tone: 'good', duration: 4400,
      });
      ui.updateHUD(true);
    };
    const lines = chapter.dialogue || [];
    if (lines.length) ui.showDialogue({ chapter, lines, onDone: doneToast });
    else doneToast();
  }

  // ── Boosty (losowe wydarzenia na placu) ─────────────────
  function startBoost(def) {
    const dur = def.duration * (stats.boostDurationMult || 1);
    boost.active = { def, endsAt: elapsed + dur };
    state.stats.boostsSeen = (state.stats.boostsSeen || 0) + 1;
    world.setGoldenChance(getRunStats().goldenChance);
    sound.whoosh();
    ui.toast(def.intro, { iconName: def.icon, tone: 'info', duration: 3800 });
  }

  function updateBoost() {
    if (boost.active) {
      const remaining = boost.active.endsAt - elapsed;
      if (remaining <= 0) {
        boost.active = null;
        ui.setBoost(null);
        world.setGoldenChance(stats.goldenChance);
      } else {
        ui.setBoost({ name: boost.active.def.name, icon: boost.active.def.icon, remaining });
      }
    }
    if (!boost.active && elapsed >= nextEventAt && state.remaining > 0) {
      const def = BOOSTS[(Math.random() * BOOSTS.length) | 0];
      startBoost(def);
      nextEventAt = elapsed + (42 + Math.random() * 28) * (stats.boostIntervalMult || 1);
    }
  }

  // ── Actions passed to the UI ────────────────────────────
  function onBoughtUpgrade(id, res) {
    refreshStats();
    world.setPrice(stats.canValue, stats.bottleValue);
    sound.buy();
    const def = UPGRADE_MAP[id];
    const name = def ? def.name : id;
    const iconName = def ? def.icon : 'sparkle';
    ui.toast(t('toasts.upgradeBought', {
      name,
      level: res.to,
      extra: res.qty > 1 ? ` <span style="opacity:.75">(+${res.qty})</span>` : '',
    }), { iconName, tone: 'good', duration: 2300 });
    if (id === 'auto' && res.from === 0) {
      sound.whoosh();
      ui.toast(t('toasts.autoHired'), { iconName: 'bird', tone: 'info', duration: 4200 });
    } else if (id === 'auto' && res.to > res.from) {
      sound.whoosh();
    } else if (id === 'cart' && res.from === 0) {
      sound.whoosh();
      ui.toast(t('toasts.cartUnlocked'), { iconName: 'cart', tone: 'info', duration: 4600 });
    } else if (id === 'shovel' && res.from === 0) {
      ui.toast(t('toasts.shovelUnlocked'), { iconName: 'shovel', tone: 'info', duration: 3600 });
    } else if (id === 'vacuum' && res.from === 0) {
      sound.whoosh();
      ui.toast(t('toasts.vacuumUnlocked'), { iconName: 'vacuum', tone: 'info', duration: 3800 });
    }
    ui.updateLevelUI();
    hudDirty = true;
    persist();
    trackQuest('upgrade', res.qty || 1);
  }

  function onBoughtGear(id, res) {
    refreshStats();
    const def = GEAR_MAP[id];
    sound.buy();
    if (id === 'drone') { droneTimer = stats.droneInterval || 16; sound.whoosh(); }
    ui.toast(t('toasts.newGear', { name: def ? def.name : id }), { iconName: def ? def.icon : 'wrench', tone: 'good', duration: 3000 });
    ui.updateLevelUI();
    hudDirty = true;
    persist();
    trackQuest('gear', 1);
    checkAllAchievements();
  }

  function toggleSound() {
    state.settings.sound = !state.settings.sound;
    sound.setEnabled(state.settings.sound);
    if (state.settings.sound) { sound.unlock(); sound.coin(); }
    ui.updateSettings();
    ui.toast(t(state.settings.sound ? 'toasts.soundOn' : 'toasts.soundOff'), {
      iconName: state.settings.sound ? 'soundOn' : 'soundOff',
      tone: state.settings.sound ? 'info' : 'warn',
      duration: 1700,
    });
    persist();
    return state.settings.sound;
  }

  function cycleQuality() {
    const order = ['auto', 'high', 'low'];
    qualityIndex = (order.indexOf(state.settings.quality) + 1) % order.length;
    state.settings.quality = order[qualityIndex];
    world.setQuality(state.settings.quality);
    ui.updateSettings();
    const label = t(`settings.qualityLabels.${state.settings.quality}`);
    ui.toast(t('toasts.quality', { label }), { iconName: 'sparkle', tone: 'info', duration: 2000 });
    persist();
    return state.settings.quality;
  }

  const ORIENTATION_ORDER = ['auto', 'landscape', 'portrait'];

  async function applyOrientation() {
    const mode = state.settings.orientation || 'auto';
    let applied = true;
    try {
      if (window.PuszkomatAndroid && typeof window.PuszkomatAndroid.setOrientation === 'function') {
        window.PuszkomatAndroid.setOrientation(mode);
      } else if (typeof screen !== 'undefined' && screen.orientation) {
        if (mode === 'auto') {
          if (typeof screen.orientation.unlock === 'function') screen.orientation.unlock();
        } else if (typeof screen.orientation.lock === 'function') {
          await screen.orientation.lock(mode);
        } else {
          applied = false;
        }
      } else {
        applied = false;
      }
    } catch {
      applied = false;
    }
    setTimeout(() => {
      try { world.resize(); ui.syncLayout(); } catch { /* boot in progress */ }
    }, 160);
    return applied;
  }

  function cycleOrientation() {
    const cur = state.settings.orientation || 'auto';
    const next = ORIENTATION_ORDER[(ORIENTATION_ORDER.indexOf(cur) + 1) % ORIENTATION_ORDER.length];
    state.settings.orientation = next;
    ui.updateSettings();
    persist();
    applyOrientation().then((applied) => {
      const label = t(`settings.orientationLabels.${next}`);
      const note = next !== 'auto' && !applied
        ? t('toasts.orientationLockNote')
        : next === 'auto' ? t('toasts.orientationAutoNote') : '';
      ui.toast(t('toasts.orientation', { label, note }), { iconName: 'rotate', tone: 'info', duration: 2800 });
    });
    return next;
  }

  function handleBack() {
    if (ui.modalOpen) { ui.closeTop(); return true; }
    if (ui.shopOpen) { ui.closeShop(); return true; }
    return false;
  }

  function hasNativeFullscreen() {
    return !!(window.PuszkomatAndroid && typeof window.PuszkomatAndroid.isFullscreen === 'function');
  }

  let autoFullscreenAttempted = false;
  let lastAutoFullscreenTry = 0;
  function requestAutoFullscreen() {
    if (autoFullscreenAttempted || hasNativeFullscreen()) return false;
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      autoFullscreenAttempted = true;
      return false;
    }
    const now = performance.now();
    if (now - lastAutoFullscreenTry < 700) return false;
    lastAutoFullscreenTry = now;
    const root = document.documentElement;
    const req = root.requestFullscreen || root.webkitRequestFullscreen;
    if (!req || (typeof document.fullscreenEnabled === 'boolean' && !document.fullscreenEnabled)) {
      autoFullscreenAttempted = true;
      return false;
    }
    try {
      const standalone = typeof matchMedia === 'function' && (
        matchMedia('(display-mode: fullscreen)').matches
        || matchMedia('(display-mode: standalone)').matches
      );
      if (standalone) {
        autoFullscreenAttempted = true;
        return false;
      }
      const pending = req.call(root, { navigationUI: 'hide' });
      if (pending && typeof pending.then === 'function') {
        pending.then(() => { autoFullscreenAttempted = true; }).catch(() => {
          // Not a user gesture (e.g. gamepad poll): allow the next real gesture to retry.
        });
      }
      return true;
    } catch {
      return false;
    }
  }

  function onAutoFullscreenGesture() {
    requestAutoFullscreen();
  }
  // Open the browser/PWA build fullscreen by default on the first interaction.
  window.addEventListener('pointerdown', onAutoFullscreenGesture, { capture: true, passive: true });
  window.addEventListener('keydown', onAutoFullscreenGesture, { capture: true });

  function resetGame() {
    const fresh = resetGameState();
    state = fresh;
    refreshStats();
    if (!state.quests.active.some(Boolean)) buildInitialQuests(state, stats);
    droneTimer = state.gear.drone ? (stats.droneInterval || 16) : 0;
    autoAccum = 0; autoSerial = 0; depositAccum = 0; batchMoney = 0; batchCans = 0; batchTimer = 0; batchTripCounted = false; wasDepositing = false; coinAccum = 0;
    shovelAcc.v = 0; vacAcc.v = 0; cartLoadAccum = 0; cartUnloadAccum = 0; cartTripCounted = false;
    cartBatchMoney = 0; cartBatchCans = 0; cartBatchTimer = 0; toolSoundAccum = 0;
    boost.active = null;
    powerRT.active = null; powerRT.cooldowns = {};
    crate.active = false; crate.timer = state.crateTimer || 35;
    storyAccum = 0; achieveAccum = 0; bootQuestsPending = false;
    nextEventAt = elapsed + 30 + Math.random() * 14;
    victoryShown = false; pendingOfflineModal = null;
    player.x = PLAYER_START.x; player.z = PLAYER_START.z; player.y = 0; player.vx = 0; player.vz = 0;
    world.setPrice(stats.canValue, stats.bottleValue);
    world.setGoldenChance(stats.goldenChance);
    world.resetPile();
    world.resetTools();
    world.resetCamera();
    world.removeCrate();
    world.droneState.mode = 'idle'; world.droneCargo.visible = false;
    clearMovementInput();
    resetGamepadInput(true);
    gamepad.menuActive = false;
    ui.setBoost(null);
    ui.closeModal();
    if (!ui.isDock()) ui.closeShop();
    ui.setBuyMode('one');
    ui.setTab('upgrades');
    ui.syncState(state, stats);
    ui.setPowers(getPowerInfo());
    hudDirty = true; lastHud = -1; lastFrame = performance.now();
    persist();
    ui.toast(t('toasts.newShift'), { iconName: 'recycle', tone: 'good', duration: 3400 });
  }

  function changeLanguage(code, { announce = true } = {}) {
    const next = setLanguage(code);
    saveStoredLanguage(next);
    if (typeof world !== 'undefined' && world?.refreshLanguage) world.refreshLanguage();
    if (typeof ui !== 'undefined') {
      ui.refreshLanguage();
      lastObjective = null;
      hudDirty = true;
      lastHud = -1;
      if (announce) {
        ui.toast(t('toasts.languageChanged', { label: getLanguageLabel(next) }), {
          iconName: 'book', tone: 'info', duration: 2200,
        });
      }
    }
    return next;
  }

  function cycleLanguage() {
    return changeLanguage(nextLanguage());
  }

  const actions = {
    get state() { return state; },
    buyUpgrade(id, mode) {
      const res = buyUpgrade(state, id, mode);
      if (res.ok) onBoughtUpgrade(id, res);
      else if (res.reason === 'money') sound.denied();
      return res;
    },
    buyGear(id) {
      const res = buyGear(state, id);
      if (res.ok) onBoughtGear(id, res);
      else if (res.reason === 'money') sound.denied();
      return res;
    },
    buySkill(id) {
      const res = buySkill(state, id);
      if (res.ok) {
        refreshStats();
        sound.buy();
        const def = SKILL_MAP[id];
        ui.toast(t('toasts.skillBought', {
          name: def ? def.name : id, rank: res.to, max: def ? def.maxRank : '?',
        }), {
          iconName: def ? def.icon : 'star', tone: 'good', duration: 2800,
        });
        if (id === 'bigBag' || id === 'canCatch' || id === 'bottleCatch') world.setGoldenChance(getRunStats().goldenChance);
        hudDirty = true;
        persist();
      } else if (res.reason === 'points') {
        sound.denied();
      }
      return res;
    },
    toggleSound,
    cycleQuality,
    cycleOrientation,
    cycleLanguage,
    setLanguage: (code) => changeLanguage(code),
    resetGame,
    activatePower,
    onShopOpen() {
      clearMovementInput();
      resetGamepadInput();
      sound.unlock();
    },
    onShopClose() {
      clearMovementInput();
      resetGamepadInput();
      gamepad.menuActive = false;
    },
  };

  const ui = new GameUI({ state, stats, actions });

  // Offline deliveries count toward quests/trophies too (after UI exists for toasts).
  if (bootQuestsPending) {
    bootQuestsPending = false;
    trackQuest('deliver', bootOffline.cans);
    trackQuest('earn', bootOffline.money);
    trackQuest('can', Math.max(0, bootOffline.cans - (bootOffline.bottles || 0)));
    trackQuest('bottle', bootOffline.bottles || 0);
    checkAllAchievements();
  }

  // Apply the saved screen orientation preference (auto respects device rotation).
  applyOrientation();

  // ── Sound unlock on the first user gesture ──────────────
  window.addEventListener('pointerdown', () => sound.unlock(), { passive: true });
  window.addEventListener('keydown', () => sound.unlock(), { passive: true });
  // DualSense / compatible controller mute key forwarded by the Android shell.
  window.addEventListener('puszkomat-pad-mute', handlePadMute);
  // Clicking the game surface leaves the docked shop's pad menu mode.
  window.addEventListener('pointerdown', (e) => {
    if (gamepad.menuActive && ui.isDock()) {
      const t = e.target;
      if (!(t && typeof t.closest === 'function' && t.closest('#shop, #modalRoot'))) {
        gamepad.menuActive = false;
      }
    }
  }, { capture: true, passive: true });

  // ── Keyboard ────────────────────────────────────────────
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (ui.modalOpen) {
      if (e.code === 'Escape') { e.preventDefault(); ui.closeTop(); }
      return;
    }
    if (e.code === 'KeyU') { e.preventDefault(); ui.toggleShop(); return; }
    if (e.code === 'KeyH') { e.preventDefault(); ui.showHelp(); return; }
    if (e.code === 'KeyK') { e.preventDefault(); if (ui.shopOpen) ui.setTab('skills'); else ui.openShop('skills'); return; }
    if (e.code === 'KeyM') { e.preventDefault(); if (ui.shopOpen) ui.setTab('missions'); else ui.openShop('missions'); return; }
    const powerIdx = powerShortcutIndex(e);
    if (powerIdx >= 0) {
      const id = POWERS[powerIdx]?.id;
      if (id) {
        e.preventDefault();
        if (!e.repeat) activatePower(id);
      }
      return;
    }
    if (e.code === 'Escape') { if (ui.closeTop()) e.preventDefault(); return; }
    if (MOVE_KEYS.has(e.code)) {
      e.preventDefault();
      if (e.repeat) return;
      if (ui.isInputBlocked()) return;
      keys.add(e.code);
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => {
    clearMovementInput();
    resetGamepadInput(true);
  });

  // ── Virtual joystick ────────────────────────────────────
  function joyUpdate(e) {
    if (!joy.active || e.pointerId !== joy.id) return;
    const rect = joystickEl.getBoundingClientRect();
    if (!rect.width) return;
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const len = Math.hypot(dx, dy);
    const max = rect.width * 0.285;
    joy.max = max;
    if (len > max) { dx = dx / len * max; dy = dy / len * max; }
    joy.nx = clamp(dx / max, -1, 1);
    joy.ny = clamp(dy / max, -1, 1);
    joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  }
  function joyStart(e) {
    if (ui.isInputBlocked()) return;
    e.preventDefault(); e.stopPropagation();
    sound.unlock();
    joy.active = true; joy.id = e.pointerId;
    try { joystickEl.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    joyUpdate(e);
  }
  function joyEnd(e) {
    if (joy.id !== null && e.pointerId !== undefined && e.pointerId !== joy.id) return;
    resetJoystick();
  }
  joystickEl.addEventListener('pointerdown', joyStart);
  joystickEl.addEventListener('pointermove', joyUpdate);
  joystickEl.addEventListener('pointerup', joyEnd);
  joystickEl.addEventListener('pointercancel', joyEnd);
  joystickEl.addEventListener('lostpointercapture', joyEnd);

  // ── Camera orbit (drag on canvas) + zoom ────────────────
  canvas.addEventListener('pointerdown', (e) => {
    if (ui.isInputBlocked()) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    orbit.id = e.pointerId; orbit.lastX = e.clientX; orbit.lastY = e.clientY;
    canvas.classList.add('dragging');
    try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    e.preventDefault();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (orbit.id !== e.pointerId) return;
    const dx = e.clientX - orbit.lastX, dy = e.clientY - orbit.lastY;
    orbit.lastX = e.clientX; orbit.lastY = e.clientY;
    world.cam.yaw -= dx * 0.0062;
    world.cam.pitch = clamp(world.cam.pitch + dy * 0.004, 0.38, 1.08);
    joystickEl.classList.remove('hint-off');
  });
  const orbitEnd = (e) => {
    if (orbit.id === null || (e.pointerId !== undefined && e.pointerId !== orbit.id)) return;
    orbit.id = null; canvas.classList.remove('dragging');
  };
  canvas.addEventListener('pointerup', orbitEnd);
  canvas.addEventListener('pointercancel', orbitEnd);
  canvas.addEventListener('lostpointercapture', orbitEnd);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('wheel', (e) => {
    if (ui.isInputBlocked()) return;
    e.preventDefault();
    world.cam.factor = clamp(world.cam.factor + e.deltaY * 0.00085, 0.72, 1.28);
  }, { passive: false });
  canvas.addEventListener('dblclick', () => { world.cam.yaw = 0; world.cam.pitch = 0.62; world.cam.factor = 1; });
  // Stop iOS pinch-zoom / double-tap zoom on the game surface
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });

  // ── Gamepad ─────────────────────────────────────────────
  function prettyPadName(id) {
    if (!id) return 'Pad';
    const raw = String(id);
    if (/xbox|xinput|microsoft|045e/i.test(raw)) return 'Xbox';
    if (/dualsense|dual\s*sense|ps5|054c.*0ce6/i.test(raw)) return 'DualSense';
    if (/dualshock|dual\s*shock|wireless controller|ps4/i.test(raw)) return 'DualShock 4';
    const base = raw.split(' (')[0].replace(/^Standard Gamepad.*$/i, 'Pad').trim();
    return base.length > 22 ? `${base.slice(0, 21)}…` : (base || 'Pad');
  }

  function padLayoutFor(id) {
    const raw = String(id || '');
    if (/xbox|xinput|microsoft|045e/i.test(raw)) return 'xbox';
    if (/dualshock|dual\s*shock|dual\s*sense|wireless controller|playstation|ps[345]|sony|054c/i.test(raw)) return 'playstation';
    if (/nintendo|switch|joy-?con/i.test(raw)) return 'standard';
    return 'standard';
  }

  // Chrome/WebView hides the DualSense mute button from the standard mapping.
  // The Android shell forwards its mic-mute key as a custom event; browsers
  // that expose it as an extra gamepad button use index 18 (after touchpad 17).
  function guessPadMuteIndex(pad, layout) {
    if (!pad) return null;
    const raw = String(pad.id || '');
    const buttons = pad.buttons || [];
    const isDualSense = /dualsense|dual\s*sense|ps5|0ce6|0df2/i.test(raw)
      || (layout === 'playstation' && buttons.length >= 19);
    if (isDualSense && buttons.length >= 19) return 18;
    return null;
  }

  function handlePadMute() {
    const now = performance.now();
    if (now - gamepad.lastMuteAt < 180) return;
    gamepad.lastMuteAt = now;
    sound.unlock();
    if (typeof ui !== 'undefined' && ui?.setPadMuteAvailable) ui.setPadMuteAvailable(true);
    toggleSound();
  }

  function gamepadDisconnected(showChip = true) {
    const was = gamepad.connected;
    gamepad.connected = false;
    gamepad.index = null;
    gamepad.menuActive = false;
    gamepad.muteIndex = null;
    gamepad.muteWasDown = false;
    gamepad.soundUnlocked = false;
    resetGamepadInput(true);
    gamepad.announced = false;
    document.body.classList.remove('pad-nav');
    if (showChip) ui.setPadConnected(false);
    if (was) ui.toast(t('toasts.padDisconnected'), { iconName: 'gamepad', tone: 'info', duration: 2200 });
  }

  // Overlay shop/modal always captures the pad. On wide screens the shop is
  // docked beside a playable game, so pad menu mode is entered explicitly
  // (A/Start/Y/Select/LB/RB) and left with B — the left stick keeps moving
  // the player while the docked shop is just visible in pointer mode.
  function isPadMenuOpen() {
    return ui.modalOpen || (ui.shopOpen && (!ui.isDock() || gamepad.menuActive));
  }

  function openPadMenu(tab = 'upgrades') {
    gamepad.menuActive = true;
    document.body.classList.add('pad-nav');
    if (ui.modalOpen) return;
    ui.openShop(tab, { focus: true });
  }

  function pollGamepad(dt) {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return;
    let pads = [];
    try { pads = navigator.getGamepads() || []; } catch { return; }
    let pad = null;
    for (let i = 0; i < pads.length; i++) {
      const p = pads[i];
      if (p && p.connected) { pad = p; break; }
    }
    if (!pad) {
      if (gamepad.connected) gamepadDisconnected(true);
      return;
    }
    if (!gamepad.connected || gamepad.index !== pad.index || gamepad.id !== pad.id) {
      gamepad.connected = true;
      gamepad.index = pad.index;
      gamepad.id = pad.id;
      gamepad.name = prettyPadName(pad.id);
      gamepad.type = padLayoutFor(pad.id);
      gamepad.muteIndex = guessPadMuteIndex(pad, gamepad.type);
      gamepad.muteWasDown = false;
      resetGamepadInput(true);
      ui.setPadConnected(true, gamepad.name, gamepad.type);
      if (gamepad.muteIndex != null) ui.setPadMuteAvailable(true);
      if (!gamepad.announced) {
        gamepad.announced = true;
        ui.toast(t('toasts.padConnected', { name: gamepad.name }), {
          iconName: 'gamepad', tone: 'info', duration: 3600,
        });
      }
    }

    const buttons = pad.buttons || [];
    const axes = pad.axes || [];
    // Buttons 6/7 are LT/RT. Some non-standard mappings expose triggers as
    // axes[4]/[5] instead of button objects, so accept both representations.
    const triggerDown = (i) => {
      const b = buttons[i];
      if (b && (b.pressed || Number(b.value) > 0.5)) return true;
      const axis = i === 6 ? axes[4] : axes[5];
      return Number(axis) > 0.5;
    };
    const pressed = (i) => (i === 6 || i === 7)
      ? triggerDown(i)
      : !!(buttons[i] && buttons[i].pressed);
    const prev = gamepad.prev;
    const justPressed = (i) => pressed(i) && !prev[i];
    const menuOpen = isPadMenuOpen();
    const now = performance.now();

    // Any pad button unlocks audio in a controller-only session.
    const anyPadDown = buttons.some((b) => b && (b.pressed || Number(b.value) > 0.5))
      || Number(axes[4]) > 0.5 || Number(axes[5]) > 0.5;
    if (!gamepad.soundUnlocked && anyPadDown) {
      gamepad.soundUnlocked = true;
      sound.unlock();
    }

    // Optional mute key (DualSense mic mute, if the browser exposes it as an
    // extra button). The native Android shell reports the same key via event.
    if (gamepad.muteIndex != null) {
      const muteDown = pressed(gamepad.muteIndex);
      if (muteDown && !gamepad.muteWasDown) handlePadMute();
      gamepad.muteWasDown = muteDown;
    }

    // PS button (16) and the PS4 touchpad click (17) are intentionally ignored.
    // Touchpad pointer events are also consumed natively in the Android shell.

    // Try to enter fullscreen from a gamepad-only browser session too.
    if (!hasNativeFullscreen()
        && (justPressed(0) || justPressed(9) || justPressed(12) || justPressed(13)
          || justPressed(14) || justPressed(15))) {
      requestAutoFullscreen();
    }

    // Lewa gałka + D-pad → ruch w grze / nawigacja w menu
    const left = readStickAxes(pad.axes, 0, 1);
    let mx = pressed(14) ? -1 : pressed(15) ? 1 : left.x;
    let my = pressed(12) ? -1 : pressed(13) ? 1 : left.y;
    const mm = Math.hypot(mx, my);
    if (mm > 1) { mx /= mm; my /= mm; }
    if (menuOpen) {
      gamepad.moveX = 0;
      gamepad.moveY = 0;
      let nav = null;
      if (pressed(12)) nav = 'up';
      else if (pressed(13)) nav = 'down';
      else if (pressed(14)) nav = 'left';
      else if (pressed(15)) nav = 'right';
      else nav = menuDirectionFromStick(pad.axes, gamepad.navDir);
      if (nav !== gamepad.navDir) {
        gamepad.navDir = nav;
        gamepad.navNextAt = nav ? now + 340 : 0;
        if (nav) {
          document.body.classList.add('pad-nav');
          ui.padNavigate(nav);
        }
      } else if (nav && now >= gamepad.navNextAt) {
        ui.padNavigate(nav);
        gamepad.navNextAt = now + 105;
      }
      // Right stick scrolls the open menu panel (shop list / modal) only.
      const scrollStick = readStickAxes(pad.axes, 2, 3);
      if (scrollStick.mag > 0) ui.padScroll(scrollStick.x, scrollStick.y, dt);
      // LT/RT page-scroll the open menu (hold repeats slowly for big lists).
      const scrollDir = pressed(7) ? 1 : pressed(6) ? -1 : 0;
      if (scrollDir) {
        if (scrollDir !== gamepad.scrollDir) {
          gamepad.scrollDir = scrollDir;
          gamepad.scrollNextAt = now + 300;
          ui.padScrollPage(scrollDir);
        } else if (now >= gamepad.scrollNextAt) {
          ui.padScrollPage(scrollDir);
          gamepad.scrollNextAt = now + 125;
        }
      } else {
        gamepad.scrollDir = 0; gamepad.scrollNextAt = 0;
      }
      if (justPressed(10)) ui.padScrollTo('top');   // L3 — top of the list
      if (justPressed(11)) ui.padScrollTo('bottom'); // R3 — bottom of the list
    } else {
      gamepad.navDir = null; gamepad.navNextAt = 0;
      gamepad.scrollDir = 0; gamepad.scrollNextAt = 0;
      gamepad.moveX = clamp(mx, -1, 1);
      gamepad.moveY = clamp(my, -1, 1);
    }

    // Przyciski (edge)
    if (justPressed(0)) { // A / Cross — wybierz / kup w menu; w grze moc 1
      sound.unlock();
      if (ui.modalOpen || menuOpen) ui.padActivate();
    }
    if (justPressed(1)) { // B / Circle — wstecz / zamknij
      if (ui.modalOpen) {
        if (ui._modalDismissible) ui.closeModal();
      } else if (menuOpen && ui.shopOpen) {
        ui.closeShop();
      }
    }
    if (justPressed(2)) { // X / Square — pomoc
      if (!ui.modalOpen) {
        document.body.classList.add('pad-nav');
        ui.showHelp();
      }
    }
    if (justPressed(3)) { // Y / Triangle — sklep
      if (!ui.modalOpen) openPadMenu('upgrades');
    }
    if (justPressed(9)) { // Start / Options — umiejętności / potwierdź modal
      if (ui.modalOpen) ui.padActivate();
      else if (menuOpen && ui.shopOpen && ui.activeTab === 'skills') ui.closeShop();
      else openPadMenu('skills');
    }
    if (justPressed(8)) { // Select / Share — misje
      if (!ui.modalOpen) openPadMenu('missions');
    }
    if (!ui.modalOpen && menuOpen && ui.shopOpen) {
      if (justPressed(4)) ui.padCycleTab(-1); // LB — poprzednia zakładka
      if (justPressed(5)) ui.padCycleTab(1);  // RB — następna zakładka
    }
    // Gameplay: four direct power shortcuts + R3 quick-use first ready power.
    // A/Cross=1, B/Circle=2, LT/L2=3, RT/R2=4. In menus these buttons are
    // confirm/back/page-scroll instead, so gameplay powers never fire there.
    if (!ui.modalOpen && !menuOpen && !ui.isInputBlocked()) {
      for (let i = 0; i < PAD_POWER_BUTTONS.length; i++) {
        if (justPressed(PAD_POWER_BUTTONS[i])) {
          const id = POWERS[i]?.id;
          if (id) activatePower(id);
        }
      }
      if (justPressed(11)) { // R3 — quick-use first ready power
        const readyId = (state.powers || []).find((id) => getPowerState(id).state === 'ready');
        if (readyId) activatePower(readyId);
      }
    }

    // Prawa gałka → kamera, LB/RB → zoom, L3 → reset kamery (poza menu)
    if (!ui.isInputBlocked() && !menuOpen) {
      const right = readStickAxes(pad.axes, 2, 3);
      if (right.mag > 0) {
        world.cam.yaw -= right.x * 2.1 * dt;
        world.cam.pitch = clamp(world.cam.pitch + right.y * 1.5 * dt, 0.38, 1.08);
      }
      if (pressed(4)) world.cam.factor = clamp(world.cam.factor - 0.9 * dt, 0.72, 1.28);
      if (pressed(5)) world.cam.factor = clamp(world.cam.factor + 0.9 * dt, 0.72, 1.28);
      if (justPressed(10)) { world.cam.yaw = 0; world.cam.pitch = 0.62; world.cam.factor = 1; }
    }

    const prevCount = Math.max(buttons.length, 8);
    for (let i = 0; i < prevCount; i++) prev[i] = pressed(i);
  }

  window.addEventListener('gamepadconnected', (e) => {
    const gp = e.gamepad;
    if (!gp) return;
    if (gamepad.connected && gamepad.index !== null && gamepad.index !== gp.index) return;
    gamepad.connected = true;
    gamepad.index = gp.index;
    gamepad.id = gp.id;
    gamepad.name = prettyPadName(gp.id);
    gamepad.type = padLayoutFor(gp.id);
    gamepad.muteIndex = guessPadMuteIndex(gp, gamepad.type);
    gamepad.muteWasDown = false;
    resetGamepadInput(true);
    ui.setPadConnected(true, gamepad.name, gamepad.type);
    if (gamepad.muteIndex != null) ui.setPadMuteAvailable(true);
    if (!gamepad.announced) {
      gamepad.announced = true;
      ui.toast(t('toasts.padConnected', { name: gamepad.name }), {
        iconName: 'gamepad', tone: 'info', duration: 3600,
      });
    }
  });
  window.addEventListener('gamepaddisconnected', (e) => {
    if (e.gamepad && gamepad.index !== null && e.gamepad.index !== gamepad.index) return;
    gamepadDisconnected(true);
  });

  // ── Resize / fullscreen / visibility ────────────────────
  window.addEventListener('resize', () => {
    world.resize();
  });
  window.addEventListener('orientationchange', () => setTimeout(() => world.resize(), 120));
  const onFullscreenChange = () => {
    ui.updateSettings();
    setTimeout(() => { applyOrientation(); world.resize(); ui.syncLayout(); }, 120);
  };
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('webkitfullscreenchange', onFullscreenChange);

  function offlineCatchUp(showModalIfLong) {
    const off = computeOffline(state, stats, Date.now());
    if (off.cans > 0) {
      const res = applyOffline(state, off) || {};
      off.levels = res.levelsGained || 0;
      hudDirty = true;
      sound.coin();
      if (off.levels > 0) {
        sound.levelUp();
        ui.toast(t('toasts.levelUpOffline', { level: state.level, points: off.levels }), {
          iconName: 'star', tone: 'good', duration: 3600,
        });
      }
      trackQuest('deliver', off.cans);
      trackQuest('earn', off.money);
      trackQuest('can', Math.max(0, off.cans - (off.bottles || 0)));
      trackQuest('bottle', off.bottles || 0);
      checkAllAchievements();
      if (showModalIfLong && off.away >= 90) {
        ui.updateHUD(true);
        ui.showOffline(off);
      } else {
        ui.toast(t('toasts.offlinePigeons', { cans: formatInt(off.cans), money: formatMoneyCompact(off.money) }), { iconName: 'bird', tone: 'info', duration: 3600 });
      }
    }
    state.lastSeen = Date.now();
  }

  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hiddenAt = Date.now();
      persist();
      clearMovementInput();
      resetGamepadInput(true);
      sound.suspend();
    } else {
      if (hiddenAt) {
        const away = (Date.now() - hiddenAt) / 1000;
        if (away > 4 && !ui.modalOpen) offlineCatchUp(away >= 90 && !ui.shopOpen);
        else state.lastSeen = Date.now();
        hiddenAt = 0;
      }
      lastFrame = performance.now();
      sound.resume();
    }
  });
  window.addEventListener('pagehide', () => persist());
  window.addEventListener('beforeunload', () => persist());

  // ── Player movement ─────────────────────────────────────
  function updatePlayer(dt) {
    const blocked = ui.isInputBlocked();
    let ix = 0, iz = 0;
    if (!blocked) {
      ix = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
      iz = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
      if (joy.active) {
        const m = Math.hypot(joy.nx, joy.ny);
        if (m > 0.13) {
          const sc = Math.min(1, (m - 0.13) / 0.82);
          ix += (joy.nx / m) * sc;
          iz += (-joy.ny / m) * sc;
        }
      }
      if (gamepad.connected && !isPadMenuOpen()) {
        ix += gamepad.moveX;
        iz += -gamepad.moveY;
      }
    }
    const yaw = world.cam.yaw;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    let mx = rx * ix + fx * iz, mz = rz * ix + fz * iz;
    const ml = Math.hypot(mx, mz);
    if (ml > 1) { mx /= ml; mz /= ml; }
    const speedStat = getRunStats().speed;
    const tvx = mx * speedStat, tvz = mz * speedStat;
    player.vx = dampN(player.vx, tvx, ml > 0.02 ? 12 : 15, dt);
    player.vz = dampN(player.vz, tvz, ml > 0.02 ? 12 : 15, dt);
    if (ml <= 0.02 && Math.hypot(player.vx, player.vz) < 0.06) { player.vx = 0; player.vz = 0; }

    let nx = player.x + player.vx * dt, nz = player.z + player.vz * dt;
    // Stay inside the yard
    const dx = nx - YARD.x, dz = nz - YARD.z, d = Math.hypot(dx, dz);
    const maxR = YARD.radius - 0.62;
    if (d > maxR) { nx = YARD.x + (dx / d) * maxR; nz = YARD.z + (dz / d) * maxR; }
    // Solid kaucjomat
    const m = MACHINE;
    if (nx > m.collisionMinX && nx < m.collisionMaxX && nz > m.collisionMinZ && nz < m.collisionMaxZ) {
      const dl = nx - m.collisionMinX, dr = m.collisionMaxX - nx, dn = nz - m.collisionMinZ, df = m.collisionMaxZ - nz;
      const min = Math.min(dl, dr, dn, df);
      if (min === df) nz = m.collisionMaxZ;
      else if (min === dn) nz = m.collisionMinZ;
      else if (min === dl) nx = m.collisionMinX;
      else nx = m.collisionMaxX;
    }
    player.x = nx; player.z = nz;
    player.y = terrainHeight(nx, nz, world.pileScale);
  }

  function computeGoal(inZone) {
    const scale = world.pileScale;
    const rdx = PILE.x - player.x, rdz = PILE.z - player.z;
    const distPile = Math.hypot(rdx, rdz);
    const ang = Math.atan2(-rdz, -rdx); // angle from pile centre toward the player
    const edgeLocalR = PILE.radius * (1 + 0.052 * Math.sin(3 * ang + 0.6) + 0.032 * Math.sin(5 * ang - 1.2) + 0.018 * Math.cos(2 * ang + 2.0));
    const edgeDist = edgeLocalR * scale;
    const carrying = totalBackpack() > 0 || totalCart() > 0;
    let goal = { visible: false, x: 0, y: 0, z: 0 };
    if (state.remaining > 0 && !carrying) {
      if (distPile > edgeDist * 0.96) {
        const a = Math.atan2(rdz, rdx);
        const ex = PILE.x + Math.cos(a) * edgeDist;
        const ez = PILE.z + Math.sin(a) * edgeDist;
        goal = { visible: true, x: ex, y: terrainHeight(ex, ez, scale) + 1.25, z: ez };
      }
    } else if (carrying && !inZone) {
      goal = { visible: true, x: MACHINE.x, y: 4.65, z: MACHINE.z + 0.55 };
    }
    return goal;
  }

  function computeObjective(inZone, full) {
    const carry = totalBackpack();
    const cartCarry = totalCart();
    const cartCap = stats.cartCapacity || 0;
    const carrying = carry > 0 || cartCarry > 0;
    if (state.remaining <= 0 && !carrying) {
      return { text: t('objectives.done'), tone: 'done', iconName: 'trophy' };
    }
    if (inZone && carrying) {
      if (cartCarry > 0 && carry <= 0) return { text: t('objectives.depositCart'), tone: 'deposit', iconName: 'cart' };
      return { text: t('objectives.deposit'), tone: 'deposit', iconName: 'recycle' };
    }
    if (carrying) {
      if (full) {
        return {
          text: t('objectives.full', { cur: formatInt(carry), cap: formatInt(stats.capacity) }),
          tone: 'full', iconName: 'backpack',
        };
      }
      if (cartCap > 0 && cartCarry > 0) {
        return {
          text: t('objectives.cartCarry', { cur: formatInt(cartCarry), cap: formatInt(cartCap) }),
          tone: 'deposit', iconName: 'cart',
        };
      }
      return { text: t('objectives.carry', { count: formatInt(carry) }), tone: 'deposit', iconName: 'recycle' };
    }
    if (state.remaining <= 0) {
      return { text: t('objectives.done'), tone: 'done', iconName: 'trophy' };
    }
    if (inZone) return { text: t('objectives.collect'), tone: 'go', iconName: 'pile' };
    return { text: t('objectives.approach'), tone: 'go', iconName: 'target' };
  }

  // ── Main simulation step ────────────────────────────────
  function simulate(dt) {
    state.stats.playSeconds += dt;
    updateBoost();
    updatePowerTimers();
    updatePlayer(dt);

    const run = getRunStats();
    const inZone = Math.hypot(player.x - ZONE.x, player.z - ZONE.z) <= ZONE.radius;

    // 1. Gołębie na etacie (online) — 80% puszek, 20% butelek
    if (run.autoRate > 0 && state.remaining > 0) {
      autoAccum += run.autoRate * dt;
      let n = Math.min(Math.floor(autoAccum), state.remaining);
      if (n > 0) {
        autoAccum -= n;
        let bottles = 0;
        for (let k = 0; k < n; k++) {
          autoSerial += 1;
          if (autoSerial % 5 === 0) bottles += 1;
        }
        const cans = n - bottles;
        const vMult = run.itemValueMult || 1;
        const gain = roundMoney((cans * stats.canValue + bottles * stats.bottleValue) * vMult);
        state.remaining -= n;
        state.money = roundMoney(state.money + gain);
        state.stats.autoDelivered += n;
        state.stats.totalDelivered += n;
        state.stats.cansDelivered = (state.stats.cansDelivered || 0) + cans;
        state.stats.bottlesDelivered = (state.stats.bottlesDelivered || 0) + bottles;
        state.stats.lifetimeEarned = roundMoney(state.stats.lifetimeEarned + gain);
        grantXp(cans * stats.xpCan + bottles * stats.xpBottle);
        trackQuest('deliver', n);
        trackQuest('can', cans);
        trackQuest('bottle', bottles);
        trackQuest('earn', gain);
        hudDirty = true;
      }
    } else {
      autoAccum = Math.min(autoAccum, 0.5);
    }

    // 1b. Narzędzia: łopata przy stercie oraz odkurzacz przemysłowy
    let shoveling = false, vacuumActive = false;
    if (run.shovelRate > 0 && state.remaining > 0) {
      const edge = PILE.radius * world.pileScale + 1.5;
      const nearPile = Math.hypot(player.x - PILE.x, player.z - PILE.z) <= edge;
      if (nearPile) {
        shoveling = true;
        collectWithTool(run.shovelRate, dt, shovelAcc);
      } else shovelAcc.v = 0;
    } else shovelAcc.v = 0;
    if (run.vacuumRate > 0 && state.remaining > 0) {
      vacuumActive = true;
      collectWithTool(run.vacuumRate, dt, vacAcc);
    } else vacAcc.v = 0;

    // 1c. Wózek sklepowy — przenoszenie plecaka do koszyka poza strefą
    const cartCap = stats.cartCapacity || 0;
    const cartOwned = cartCap > 0;
    const cartDist = Math.hypot(player.x - world.cartState.x, player.z - world.cartState.z);
    const cartNear = cartOwned && cartDist <= Math.max(1.6, run.cartRange);
    if (!inZone && cartNear && totalCart() < cartCap && totalBackpack() > 0) {
      cartLoadAccum = Math.min(cartLoadAccum + run.cartLoadRate * dt, 320);
      let batch = Math.floor(cartLoadAccum);
      if (batch > 0) {
        const room = cartCap - totalCart();
        const n = Math.min(batch, room, totalBackpack());
        if (n > 0) {
          const items = takeFromBackpack(state, n);
          state.cartCans = (state.cartCans || 0) + items.cans;
          state.cartBottles = (state.cartBottles || 0) + items.bottles;
          state.cartGold = (state.cartGold || 0) + items.gold;
          cartLoadAccum = Math.max(0, cartLoadAccum - n);
          hudDirty = true;
        } else {
          cartLoadAccum = Math.min(cartLoadAccum, 2);
        }
      }
    } else {
      cartLoadAccum = 0;
    }

    // 2. Strefa zwrotów — plecak i wózek
    let depositActive = false;
    const backpackInZone = inZone && totalBackpack() > 0;
    if (backpackInZone) {
      depositActive = true;
      depositAccum += run.depositRate * dt;
      const batch = Math.floor(depositAccum);
      if (batch > 0) {
        const items = takeFromBackpack(state, batch);
        depositAccum -= items.total;
        const { gain } = settleItems(items, 'manual');
        if (!batchTripCounted) { state.stats.trips += 1; batchTripCounted = true; trackQuest('trip', 1); }
        if (items.total > state.stats.bestBatch) state.stats.bestBatch = items.total;
        sound.deposit();
        batchMoney += gain; batchCans += items.total; batchTimer += dt;
        coinAccum += items.total;
        while (coinAccum >= 9) { coinAccum -= 9; world.spawnCoins(2); }
        ui.bumpMoney();
        hudDirty = true;
        if (batchTimer >= 0.42 || totalBackpack() === 0) flushBatchPopup();
        if (totalBackpack() === 0) depositAccum = 0;
      } else {
        // Częściowy postęp — pilnuj, żeby licznik zdążył się pokazać
        batchTimer += dt;
        if (batchTimer >= 0.5) flushBatchPopup();
      }
    } else {
      depositAccum = 0;
      if (batchCans > 0) flushBatchPopup();
    }
    if (!backpackInZone) {
      if (wasDepositing && batchCans > 0) flushBatchPopup();
      batchTripCounted = false;
    }
    wasDepositing = backpackInZone;

    const cartUnloading = inZone && cartOwned && totalCart() > 0;
    if (cartUnloading) {
      depositActive = true;
      cartUnloadAccum += run.cartUnloadRate * dt;
      const batch = Math.min(400, Math.floor(cartUnloadAccum));
      if (batch > 0) {
        const items = takeFromCart(state, batch);
        cartUnloadAccum = Math.max(0, cartUnloadAccum - items.total);
        const { gain } = settleItems(items, 'cart');
        if (!cartTripCounted) { cartTripCounted = true; state.stats.trips += 1; trackQuest('trip', 1); }
        if (items.total > state.stats.bestBatch) state.stats.bestBatch = items.total;
        trackQuest('cart', items.total);
        sound.deposit();
        cartBatchMoney += gain; cartBatchCans += items.total; cartBatchTimer += dt;
        coinAccum += items.total;
        while (coinAccum >= 9) { coinAccum -= 9; world.spawnCoins(2); }
        ui.bumpMoney();
        hudDirty = true;
        if (cartBatchTimer >= 0.45 || totalCart() === 0) flushCartPopup();
        if (totalCart() === 0) cartUnloadAccum = 0;
      } else {
        cartBatchTimer += dt;
        if (cartBatchTimer >= 0.5) flushCartPopup();
      }
    } else {
      cartUnloadAccum = 0;
      if (cartBatchCans > 0) flushCartPopup();
      cartTripCounted = false;
    }

    // 3. Dron kurierski
    if (state.gear.drone) {
      const interval = stats.droneInterval || 16;
      droneTimer = Math.min(interval, droneTimer + dt);
      const threshold = Math.max(1, Math.ceil(stats.capacity * (stats.droneThreshold ?? 0.35)));
      if (droneTimer >= interval && totalBackpack() >= threshold) {
        deliverWithDrone();
      }
    }

    // 3b. Skrzynia z dostawą
    if (crate.active) {
      if (Math.hypot(player.x - crate.x, player.z - crate.z) <= 2.35) collectCrate();
    } else if (state.remaining > 0) {
      crate.timer -= dt;
      if (crate.timer <= 0) trySpawnCrate();
    }

    // 3c. Fabuła i trofea (sprawdzane okresowo)
    storyAccum += dt;
    if (storyAccum >= 0.4) {
      storyAccum = 0;
      checkStory();
    }
    achieveAccum += dt;
    if (achieveAccum >= 1.2) {
      achieveAccum = 0;
      checkAllAchievements();
    }

    // 4. Magnes — puszki, butelki i złote puszki
    const free = Math.max(0, stats.capacity - totalBackpack() - world.inFlight);
    if (free > 0 && state.remaining > 0) {
      world.pickCans(
        dt, { x: player.x, y: player.y, z: player.z }, free,
        { canRate: run.pickupRate, bottleRate: run.bottleRate, canRadius: run.canRadius, bottleRadius: run.bottleRadius },
        () => {
          if (state.remaining <= 0) return false;
          state.remaining -= 1;
          return true;
        },
        (kind) => {
          if (kind === 1) state.backpackBottles = (state.backpackBottles || 0) + 1;
          else if (kind === 2) state.backpackGold = (state.backpackGold || 0) + 1;
          else state.backpack += 1;
          sound.pickup(kind);
          hudDirty = true;
        },
      );
    }
    world.setPileRemaining(state.remaining);

    // 5. Warunek zwycięstwa
    if (!victoryShown && state.remaining <= 0 && totalBackpack() === 0 && totalCart() === 0 && world.inFlight === 0) {
      victoryShown = true;
      persist();
      sound.fanfare();
      ui.showVictory({ trips: state.stats.trips, playSeconds: state.stats.playSeconds, lifetimeEarned: state.stats.lifetimeEarned });
    }

    // 6. Cel + znacznik
    const full = stats.capacity > 0 && totalBackpack() >= stats.capacity;
    const obj = computeObjective(inZone, full);
    if (!lastObjective || lastObjective.text !== obj.text || lastObjective.tone !== obj.tone) {
      ui.setObjective(obj);
      lastObjective = obj;
    }
    const goal = computeGoal(inZone);

    return { inZone, depositActive, full, goal, shoveling, vacuumActive };
  }

  // ── Frame loop ──────────────────────────────────────────
  function frame(now) {
    requestAnimationFrame(frame);
    const rawDt = (now - lastFrame) / 1000;
    lastFrame = now;
    if (!(rawDt > 0)) return;
    world.trackPerformance(rawDt);
    const dt = Math.min(rawDt, 0.05);
    elapsed += dt;

    pollGamepad(dt);
    const sim = simulate(dt);
    const dockOpen = ui.isDock() && ui.shopOpen;
    const portrait = world.height > world.width * 1.15;
    const lookShift = dockOpen ? 1.2 : (portrait ? -1.25 : (world.width < 1040 ? 0.1 : 0.3));
    world.update(dt, elapsed, {
      x: player.x, y: player.y, z: player.z, vx: player.vx, vz: player.vz,
      depositActive: sim.depositActive,
      droneBusy: world.droneState.mode === 'out',
      backpackFrac: totalBackpack() / Math.max(1, stats.capacity),
      magnetRadius: getRunStats().magnetRadius,
      pulling: world.inFlight > 0,
      gear: state.gear,
      autoLevel: state.levels.auto,
      shovelLevel: state.levels.shovel,
      vacuumLevel: state.levels.vacuum,
      cartLevel: state.levels.cart,
      shoveling: sim.shoveling,
      vacuumActive: sim.vacuumActive,
      cartFrac: stats.cartCapacity > 0 ? totalCart() / stats.cartCapacity : 0,
      goal: sim.goal,
      lookShift,
    });
    world.render();

    if (!bootDismissed) {
      bootDismissed = true;
      boot.classList.add('done');
      setTimeout(() => boot.remove(), 700);
      if (pendingOfflineModal) {
        const off = pendingOfflineModal; pendingOfflineModal = null;
        setTimeout(() => ui.showOffline(off), 120);
      }
    }

    if (hudDirty || lastHud < 0 || elapsed - lastHud >= 0.085) {
      ui.updateHUD();
      ui.setPowers(getPowerInfo());
      const activeQuest = (state.quests?.active || []).find(Boolean);
      if (activeQuest) {
        const qdef = QUEST_TEMPLATE_MAP[activeQuest.tpl];
        ui.setQuestHud(qdef ? {
          title: qdef.title, progress: activeQuest.progress, target: activeQuest.target, desc: qdef.desc(activeQuest.target),
        } : null);
      } else {
        ui.setQuestHud(null);
      }
      lastHud = elapsed; hudDirty = false;
    }

    if (now - lastSave > 4000) {
      lastSave = now;
      persist();
    }
  }

  // Global error visibility (helps diagnose WebGL/context loss)
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sound.denied();
    ui.toast(t('toasts.contextLost'), { iconName: 'info', tone: 'warn', duration: 6000 });
  });
  window.addEventListener('error', (e) => {
    if (!bootDismissed) bootFail(t('toasts.bootGenericFail'));
    console.error(e.error || e.message);
  });

  // If the page loads while offline earnings are waiting, make sure HUD reflects them.
  if (bootOffline.cans > 0) {
    ui.updateHUD(true);
    ui.updateStatsTab();
    if (!pendingOfflineModal) {
      const extra = bootOffline.levels
        ? t('toasts.offlineBootLevels', { points: bootOffline.levels })
        : '';
      ui.toast(t('toasts.offlineBoot', {
        cans: formatInt(bootOffline.cans),
        money: formatMoneyCompact(bootOffline.money),
        extra,
      }), { iconName: 'bird', tone: 'info', duration: 3800 });
    }
  }

  // Debug hook for automated tests (never required to play).
  try {
    window.__puszkomat = {
      version: 2,
      getState: () => state,
      getStats: () => stats,
      actions,
      ui,
      world,
      player,
      teleport(x, z) { player.x = x; player.z = z; player.vx = 0; player.vz = 0; },
      applyOrientation,
      handleBack,
      startBoost(id) {
        const def = BOOSTS.find((b) => b.id === id);
        if (def) { boost.active = null; startBoost(def); }
      },
      activatePower,
      getPowerInfo,
      getPowerState,
      getRunStats,
      spawnCrate: trySpawnCrate,
      crateState: () => ({ ...crate }),
      clearActivePower() {
        powerRT.active = null;
        world.setGoldenChance(getRunStats().goldenChance);
        ui.setPowers(getPowerInfo());
      },
      checkStory,
      checkAchievements: checkAllAchievements,
      questEvent(event, amount) { trackQuest(event, amount); },
      totalCart,
      collectWithTool(rate, amount) { return collectWithTool(rate, amount, { v: 0 }); },
    };
  } catch { /* ignore */ }

  persist();
  requestAnimationFrame(frame);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
