import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import './style.css';
import * as THREE from 'three';
import {
  createWorld, MACHINE_POS, MACHINE_PAD, KIOSK_PAD, INTAKE_POS, PLAYER_START,
} from './world.js';
import {
  BOUNDS as MAP_BOUNDS, PLAZA as MAP_PLAZA, POND as MAP_POND, PATHS as MAP_PATHS,
  PARK_CENTERS as MAP_PARKS, BUILDINGS as MAP_BUILDINGS, BUILDING_PALETTES, STREET_GRID,
} from './mapLayout.js';
import { createPlayer } from './player.js';
import { createRobot } from './robot.js';
import { PickupManager } from './pickups.js';
import { SoundFX } from './audio.js';
import { createPackagingMesh } from './items.js';
import {
  SAVE_KEY, UPGRADES, UPGRADE_BY_ID, defaultState, formatMoney, formatGrosze,
  plural, capacityOf, itemValueOf, pickupRadiusOf, speedOf, maxLevel, PLAYER_RADIUS,
  GOLD_MULTIPLIER, doubleChanceOf, robotSpeedOf, robotCapacityOf,
} from './config.js';

const $ = (id) => document.getElementById(id);
const els = {
  canvas: $('game-canvas'),
  moneyCard: $('money-card'),
  moneyValue: $('money-value'),
  rateLabel: $('rate-label'),
  bagCard: $('bag-card'),
  bagCount: $('bag-count'),
  bagFill: $('bag-fill'),
  bagSub: $('bag-sub'),
  toasts: $('toasts'),
  summaryBanner: $('summary-banner'),
  summaryItems: $('summary-items'),
  summaryAmount: $('summary-amount'),
  floatLayer: $('float-layer'),
  prompt: $('interact-prompt'),
  soundBtn: $('sound-btn'),
  soundBtnTouch: $('sound-btn-touch'),
  upgradeBtn: $('upgrade-btn'),
  upgradeDot: $('upgrade-dot'),
  touchAction: $('touch-action'),
  touchActionMain: $('touch-action-main'),
  touchActionSub: $('touch-action-sub'),
  joystick: $('joystick'),
  joystickKnob: $('joystick-knob'),
  jumpBtn: $('jump-btn'),
  modal: $('modal'),
  modalBody: $('modal-body'),
  modalMoney: $('modal-money'),
  modalRate: $('modal-rate'),
  upgradeGrid: $('upgrade-grid'),
  modalStats: $('modal-stats'),
  resetBtn: $('reset-btn'),
  loader: $('loader'),
  errorScreen: $('error-screen'),
  errorText: $('error-text'),
  minimap: $('minimap'),
  minimapCanvas: $('minimap-canvas'),
  minimapCount: $('minimap-count'),
};

const UPGRADE_ICON = {
  backpack: 'bag', shoes: 'bolt', magnet: 'magnet', premium: 'coin', lucky: 'lucky', robot: 'robot',
};
const mobileQuery = window.matchMedia('(max-width: 820px)');

// ───────────────────────── Persistent state ─────────────────────────
function readSave() {
  const base = defaultState();
  const result = { state: base, inventory: [], hasProgress: false };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return result;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return result;
    const num = (v, fallback = 0) => (Number.isFinite(Number(v)) ? Math.max(0, Math.floor(Number(v))) : fallback);
    base.money = num(data.money, 0);
    for (const def of UPGRADES) {
      base.upgrades[def.id] = Math.min(maxLevel(def), num(data.upgrades?.[def.id], 0));
    }
    base.stats.collected = num(data.stats?.collected);
    base.stats.deposited = num(data.stats?.deposited);
    base.stats.bottles = num(data.stats?.bottles);
    base.stats.cans = num(data.stats?.cans);
    base.stats.earned = num(data.stats?.earned);
    base.stats.bestBag = num(data.stats?.bestBag);
    base.stats.golden = num(data.stats?.golden);
    base.stats.robotDeposited = num(data.stats?.robotDeposited);
    base.muted = Boolean(data.muted);
    result.hasProgress = base.money > 0
      || base.stats.collected > 0
      || base.stats.deposited > 0
      || Object.values(base.upgrades).some((lvl) => lvl > 0)
      || (Array.isArray(data.inventory) && data.inventory.length > 0);
    // Zapisz też zawartość plecaka (butelki/puszki), żeby postęp nie przepadał po odświeżeniu.
    if (Array.isArray(data.inventory)) {
      const capacity = capacityOf(base);
      result.inventory = data.inventory
        .filter((type) => ['bottle', 'can', 'bottle-gold', 'can-gold'].includes(type))
        .slice(0, capacity);
    }
  } catch {
    return { state: defaultState(), inventory: [], hasProgress: false };
  }
  return result;
}

const loadedSave = readSave();
let state = loadedSave.state;

let saveTimer = 0;
let savePending = false;

function saveState() {
  // W trakcie opróżniania plecaka nie nadpisujemy zapisu niepełnym stanem.
  if (depositing) return;
  if (saveTimer) {
    window.clearTimeout(saveTimer);
    saveTimer = 0;
  }
  savePending = false;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...state, inventory: inv.slice() }));
  } catch {
    /* private mode or full storage — the game still works for this session */
  }
}

function requestSave(delay = 220) {
  savePending = true;
  if (saveTimer) return;
  saveTimer = window.setTimeout(() => {
    saveTimer = 0;
    if (savePending) saveState();
  }, delay);
}

// ───────────────────────── Przedmioty (złote ×15) ─────────────────────────
function isGoldenItem(item) {
  return String(item).endsWith('-gold');
}

function itemBaseType(item) {
  return String(item).startsWith('bottle') ? 'bottle' : 'can';
}

function makeInventoryItem(type, golden) {
  return golden ? `${type}-gold` : type;
}

function itemWorth(item) {
  return itemValueOf(state) * (isGoldenItem(item) ? GOLD_MULTIPLIER : 1);
}

function inventoryValue(items = inv) {
  let total = 0;
  for (const item of items) total += itemWorth(item);
  return total;
}

// ───────────────────────── HUD helpers ─────────────────────────
let lastPromptKey = '';
let lastTouchActionKey = '';
let nearTarget = null;
let modalOpen = false;
let depositing = false;

function pluralize(n, one, few, many) {
  return plural(n, one, few, many);
}

function updateMoneyHud(bump = false) {
  els.moneyValue.textContent = formatMoney(state.money);
  els.rateLabel.textContent = state.upgrades.premium > 0
    ? `${formatGrosze(itemValueOf(state))} za opakowanie (bazowo 50 gr)`
    : '50 gr za opakowanie';
  els.modalMoney.textContent = formatMoney(state.money);
  els.modalRate.textContent = formatGrosze(itemValueOf(state));
  if (bump) {
    els.moneyCard.classList.remove('bump');
    void els.moneyCard.offsetWidth;
    els.moneyCard.classList.add('bump');
  }
}

function updateBagHud() {
  const capacity = capacityOf(state);
  const count = inv.length;
  els.bagCount.textContent = `${count} / ${capacity}`;
  els.bagFill.style.width = `${Math.min(100, (count / capacity) * 100)}%`;
  const full = count >= capacity;
  els.bagCard.classList.toggle('full', full);
  if (count === 0) els.bagSub.textContent = 'Zbieraj butelki i puszki';
  else if (full) els.bagSub.textContent = 'Pełny! Czas na kauciomat';
  else {
    const left = capacity - count;
    els.bagSub.textContent = `Jeszcze ${left} ${pluralize(left, 'miejsce', 'miejsca', 'miejsc')} w plecaku`;
  }
}

function anyUpgradeAffordable() {
  return UPGRADES.some((def) => {
    const level = state.upgrades[def.id];
    return level < maxLevel(def) && state.money >= def.costs[level];
  });
}

function updateUpgradeDot() {
  els.upgradeDot.classList.toggle('hidden', !anyUpgradeAffordable());
}

function updateAllHud(bump = false) {
  updateMoneyHud(bump);
  updateBagHud();
  updateUpgradeDot();
}

function refreshSoundUi() {
  document.body.classList.toggle('muted', state.muted);
  const label = state.muted ? 'Włącz dźwięk' : 'Wycisz dźwięk';
  for (const btn of [els.soundBtn, els.soundBtnTouch]) {
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', `${label} (M)`);
  }
}

function toast(text, tone = '', icon = 'check', duration = 2700) {
  const el = document.createElement('div');
  el.className = `toast ${tone}`.trim();
  el.innerHTML = `<span class="toast-icon"><svg><use href="#i-${icon}"/></svg></span><span>${text}</span>`;
  els.toasts.appendChild(el);
  while (els.toasts.children.length > 3) els.toasts.firstElementChild.remove();
  window.setTimeout(() => {
    el.classList.add('out');
    window.setTimeout(() => el.remove(), 260);
  }, duration);
}

function showSummary(count, total, { doubled = false } = {}) {
  const kicker = els.summaryBanner.querySelector('.summary-copy small');
  if (kicker) kicker.textContent = doubled ? 'SZCZĘŚLIWY KAUCIOMAT • WYPŁATA ×2!' : 'WRZUCONO DO KAUCIOMATU';
  els.summaryBanner.classList.toggle('doubled', doubled);
  els.summaryItems.textContent = `${count} ${pluralize(count, 'opakowanie', 'opakowania', 'opakowań')}`;
  els.summaryAmount.textContent = doubled ? `+${formatMoney(total)} ×2` : `+${formatMoney(total)}`;
  els.summaryBanner.classList.remove('show');
  void els.summaryBanner.offsetWidth;
  els.summaryBanner.classList.add('show');
}

function addFloatingText(worldPos, text, cls = '') {
  if (!world.camera) return;
  const v = worldPos.clone().project(world.camera);
  if (v.z > 1) return;
  const x = (v.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-v.y * 0.5 + 0.5) * window.innerHeight;
  const el = document.createElement('div');
  el.className = `float-text ${cls}`.trim();
  el.textContent = text;
  el.style.left = `${Math.max(50, Math.min(window.innerWidth - 50, x))}px`;
  el.style.top = `${Math.max(90, Math.min(window.innerHeight - 60, y))}px`;
  els.floatLayer.appendChild(el);
  while (els.floatLayer.children.length > 26) els.floatLayer.firstElementChild.remove();
  window.setTimeout(() => el.remove(), 1100);
}

function setPrompt(key, cls, html) {
  if (key === lastPromptKey) return;
  const hadPrompt = lastPromptKey !== '';
  lastPromptKey = key;
  els.prompt.className = `prompt ${cls}`;
  els.prompt.innerHTML = html;
  if (hadPrompt) {
    els.prompt.classList.remove('bump');
    void els.prompt.offsetWidth;
    els.prompt.classList.add('bump');
  }
}

function setTouchAction(key, kind, main, sub) {
  if (key === lastTouchActionKey) return;
  lastTouchActionKey = key;
  els.touchActionMain.textContent = main;
  els.touchActionSub.textContent = sub;
  els.touchAction.className = kind;
}

function hideTouchAction() {
  if (!lastTouchActionKey) return;
  lastTouchActionKey = '';
  els.touchAction.className = 'hidden';
}

function promptHtmlIconsBottleCan() {
  return '<span class="prompt-icons"><svg><use href="#i-bottle"/></svg><svg><use href="#i-can"/></svg></span>';
}

function updatePromptForContext() {
  if (depositing) {
    setPrompt('busy', 'prompt-action', '<span class="prompt-icons"><svg><use href="#i-recycle"/></svg></span><span>Kauciomat przyjmuje opakowania…</span>');
    hideTouchAction();
    return;
  }

  if (nearTarget === 'machine') {
    if (inv.length > 0) {
      const n = inv.length;
      const total = inventoryValue();
      const goldCount = inv.filter(isGoldenItem).length;
      const goldTag = goldCount > 0 ? ` <b>(${goldCount} złote ×15)</b>` : '';
      setPrompt(
        `machine-${n}-${total}-${goldCount}`,
        'prompt-action',
        `<kbd>E</kbd><span>Oddaj <b>${n}</b> ${pluralize(n, 'opakowanie', 'opakowania', 'opakowań')}${goldTag} <span class="prompt-money">+${formatMoney(total)}</span></span>`,
      );
      setTouchAction(`machine-${n}-${total}-${goldCount}`, 'action-machine', 'ODDAJ', `+${formatMoney(total)}`);
    } else {
      setPrompt('machine-empty', 'prompt-idle', '<span class="prompt-icons"><svg><use href="#i-recycle"/></svg></span><span>Kauciomat czeka — wróć z butelkami i puszkami</span>');
      hideTouchAction();
    }
    return;
  }

  if (nearTarget === 'kiosk') {
    setPrompt('kiosk', 'prompt-action prompt-kiosk', '<kbd>E</kbd><span>Otwórz <b>ulepszenia</b> i rozbuduj swój ekwipunek</span>');
    setTouchAction('kiosk', 'action-kiosk', 'ULEPSZ', 'EKWIPUNEK');
    return;
  }

  const capacity = capacityOf(state);
  if (inv.length >= capacity) {
    setPrompt(
      'full',
      'prompt-full',
      `<span class="prompt-icons"><svg><use href="#i-bag"/></svg></span><span>Plecak pełny — oddaj opakowania w kauciomacie!</span>`,
    );
    hideTouchAction();
    return;
  }

  setPrompt(
    'idle',
    'prompt-idle',
    `${promptHtmlIconsBottleCan()}<span>Zbieraj butelki i puszki — podejdź do kauciomatu, aby je oddać</span>`,
  );
  hideTouchAction();
}

// ───────────────────────── Upgrade modal ─────────────────────────
let resetArmed = false;
let resetToken = 0;

function disarmReset() {
  resetArmed = false;
  resetToken++;
  els.resetBtn.classList.remove('confirm');
  els.resetBtn.querySelector('span').textContent = 'Nowa gra';
}

function renderUpgradeModal({ boughtId = null } = {}) {
  const scrollTop = els.modalBody.scrollTop;
  els.modalMoney.textContent = formatMoney(state.money);
  els.modalRate.textContent = formatGrosze(itemValueOf(state));

  els.upgradeGrid.innerHTML = UPGRADES.map((def) => {
    const level = state.upgrades[def.id];
    const max = maxLevel(def);
    const maxed = level >= max;
    const cost = maxed ? 0 : def.costs[level];
    const affordable = !maxed && state.money >= cost;
    const pips = Array.from({ length: max }, (_, i) => `<span class="pip ${i < level ? 'filled' : ''}"></span>`).join('');
    let button;
    if (maxed) {
      button = `<button class="buy-btn maxed" type="button" disabled><span class="max-check"><svg><use href="#i-check"/></svg></span>Maksymalny poziom</button>`;
    } else if (affordable) {
      button = `<button class="buy-btn affordable" type="button" data-buy="${def.id}"><span>Ulepsz</span><span class="price"><svg><use href="#i-coin"/></svg>${formatMoney(cost)}</span></button>`;
    } else {
      button = `<button class="buy-btn locked" type="button" disabled><span>Brakuje ${formatMoney(cost - state.money)}</span></button>`;
    }
    const classes = [
      'upgrade-card', `theme-${def.id}`, maxed ? 'maxed' : '', affordable ? 'can-buy' : '', boughtId === def.id ? 'just-bought' : '',
    ].filter(Boolean).join(' ');
    return `
      <article class="${classes}" data-card="${def.id}">
        <div class="upgrade-head">
          <div class="upgrade-icon"><svg><use href="#i-${UPGRADE_ICON[def.id]}"/></svg></div>
          <div class="upgrade-title">
            <h3>${def.name}</h3>
            <div class="level-row"><span class="upgrade-level">Poziom ${level} / ${max}</span><span class="pips">${pips}</span></div>
          </div>
        </div>
        <p class="upgrade-desc">${def.description}</p>
        <div class="upgrade-effect">${def.effectLabel(level)}</div>
        ${button}
      </article>`;
  }).join('');

  els.modalStats.innerHTML = `
    <span class="stat-chip"><svg><use href="#i-recycle"/></svg>Oddane: <b>${state.stats.deposited}</b></span>
    <span class="stat-chip"><svg><use href="#i-coin"/></svg>Zarobione: <b>${formatMoney(state.stats.earned)}</b></span>
    <span class="stat-chip"><svg><use href="#i-bottle"/></svg>Butelki: <b>${state.stats.bottles}</b></span>
    <span class="stat-chip"><svg><use href="#i-can"/></svg>Puszki: <b>${state.stats.cans}</b></span>
    <span class="stat-chip"><svg><use href="#i-bag"/></svg>Rekord plecaka: <b>${state.stats.bestBag}</b></span>
    <span class="stat-chip"><svg><use href="#i-lucky"/></svg>Złote sztuki: <b>${state.stats.golden || 0}</b></span>
    <span class="stat-chip"><svg><use href="#i-robot"/></svg>Robot oddał: <b>${state.stats.robotDeposited || 0}</b></span>`;

  els.modalBody.scrollTop = scrollTop;
}

function openModal() {
  if (modalOpen || depositing) return;
  modalOpen = true;
  keys.clear();
  resetJoystickInput();
  disarmReset();
  renderUpgradeModal();
  els.modal.classList.remove('hidden');
  sfx.unlock();
  sfx.play('open');
  window.requestAnimationFrame(() => {
    const closeBtn = els.modal.querySelector('.modal-close');
    closeBtn?.focus({ preventScroll: true });
  });
}

function closeModal() {
  if (!modalOpen) return;
  modalOpen = false;
  els.modal.classList.add('hidden');
  disarmReset();
  sfx.play('close');
  lastPromptKey = '';
  lastTouchActionKey = '';
  updateAllHud();
}

function buyUpgrade(id) {
  if (!modalOpen) return;
  const def = UPGRADE_BY_ID[id];
  if (!def) return;
  const level = state.upgrades[id];
  const max = maxLevel(def);
  if (level >= max) return;
  const cost = def.costs[level];
  sfx.unlock();
  if (state.money < cost) {
    sfx.play('error');
    return;
  }
  state.money -= cost;
  state.upgrades[id] = level + 1;

  if (id === 'backpack') {
    player.rebuildPack(capacityOf(state), inv);
  }
  if (id === 'premium') {
    world.machine.setScreen({ perItem: itemValueOf(state) });
  }
  if (id === 'robot') {
    activateRobot();
    if (level === 0) toast('Robot sprzątający wyrusza na miasto!', 'gold', 'robot', 3200);
  }
  sfx.play('upgrade');
  updateAllHud();
  updateMoneyHud(true);
  saveState();
  renderUpgradeModal({ boughtId: id });
  const nextButton = els.upgradeGrid.querySelector(`[data-card="${id}"] .buy-btn.affordable`);
  if (nextButton) nextButton.focus({ preventScroll: true });
}

function resetGame() {
  disarmReset();
  modalOpen = false;
  els.modal.classList.add('hidden');
  const keepMuted = state.muted;
  const fresh = defaultState();
  fresh.muted = keepMuted;
  state = fresh;
  inv.length = 0;
  depositing = false;
  machinePaidUntil = 0;
  timers.length = 0;
  clearFlyers();
  clearBursts();
  fullWarnCooldown = 0;
  deactivateRobot();
  robotUnloading = false;

  playerPos.set(PLAYER_START.x, 0, PLAYER_START.z);
  playerY = 0;
  playerVelY = 0;
  grounded = true;
  facing = PLAYER_START.facing;
  player.root.position.set(playerPos.x, 0, playerPos.z);
  player.root.rotation.y = facing;
  player.rebuildPack(capacityOf(state), []);
  player.setBag([], -1);

  camYaw = 0;
  const defaults = defaultCamera();
  camPitch = defaults.pitch;
  camDist = defaults.dist;
  camDistSmooth = camDist;
  resetCameraTarget();

  world.machine.setScreen({ perItem: itemValueOf(state), status: 'idle', amount: 0, count: 0, lastTotal: 0 });
  world.machine.pulse = 0;
  nearTarget = null;
  lastPromptKey = '';
  lastTouchActionKey = '';
  updateAllHud();
  saveState();
  sfx.play('upgrade');
  toast('Nowa gra rozpoczęta — miłego zbierania!', 'gold', 'star', 3200);
}


// ───────────────────────── Runtime state ─────────────────────────
let world = null;
let player = null;
let pickups = null;
let sfx = null;
let gameReady = false;

const inv = loadedSave.inventory.slice();
const playerPos = new THREE.Vector3(PLAYER_START.x, 0, PLAYER_START.z);
const velocity = new THREE.Vector3();
let playerY = 0;
let playerVelY = 0;
let grounded = true;
let facing = PLAYER_START.facing;

let camYaw = 0;
let camPitch = 0.42;
let camDist = 10.8;
let camDistSmooth = 10.8;
const camTarget = new THREE.Vector3(PLAYER_START.x, 2.05, PLAYER_START.z);

let simTime = 0;
let machinePaidUntil = 0;
let fullWarnCooldown = 0;
let clockLast = 0;

const keys = new Set();
const timers = [];
const flyers = [];
const bursts = [];

// ── Robot sprzątający ──
let robotModel = null;
let robotActive = false;
const robotPos = new THREE.Vector3(0, 0, 4.5);
let robotYaw = Math.PI;
const robotCargo = [];
let robotGoal = null;
let robotPath = [];
let robotPathIndex = 0;
let robotStuckTimer = 0;
let robotStuckCheckPos = { x: 0, z: 0 };
let robotStuckRepaths = 0;
let robotUnloading = false;
let robotUnloadQueue = [];
let robotUnloadBatch = null;
let robotUnloadTimer = 0;
let robotUnloadDoneTimer = 0;
let robotUnloadPaid = 0;
let robotUnloadProcessed = 0;
let robotDropoff = { x: -1.8, z: -4.4 };
let robotNav = null;
const ROBOT_RADIUS = 0.4;
const ROBOT_NAV_CELL = 2.2;

// ── Minimapa ──
let minimapBase = null;
let minimapCtx = null;
let minimapFrame = 0;

const jo = { active: false, pointerId: null, x: 0, y: 0 };

const GRAVITY = 27;
const JUMP_VELOCITY = 9.4;

function defaultCamera() {
  return { pitch: 0.42, dist: 10.8 };
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerpAngle(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

function schedule(delay, fn) {
  timers.push({ at: simTime + delay, fn });
}

function runTimers() {
  if (!timers.length) return;
  const due = timers.filter((t) => t.at <= simTime).sort((a, b) => a.at - b.at);
  if (!due.length) return;
  for (const t of due) {
    const idx = timers.indexOf(t);
    if (idx >= 0) timers.splice(idx, 1);
  }
  for (const t of due) t.fn();
}

// ───────────────────────── Juice: flying items & particles ─────────────────────────
let sparkGeometry = null;
const tempVec = new THREE.Vector3();

function spawnFlyer(type, origin = null) {
  if (!sparkGeometry) sparkGeometry = new THREE.OctahedronGeometry(1, 0);
  const mesh = createPackagingMesh(type, 0.7);
  const start = origin
    ? origin.clone()
    : new THREE.Vector3(
      playerPos.x + (Math.random() - 0.5) * 0.5,
      playerY + 2.75,
      playerPos.z + (Math.random() - 0.5) * 0.35,
    );
  mesh.position.copy(start);
  mesh.rotation.set(Math.random() * 0.6, Math.random() * Math.PI, Math.random() * 0.5);
  mesh.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  world.scene.add(mesh);
  const end = INTAKE_POS.clone();
  const dur = 0.5;
  flyers.push({
    mesh,
    start,
    end,
    t: 0,
    dur,
    arc: 1.35 + Math.random() * 0.55,
    mid: start.clone().lerp(end, 0.5).add(new THREE.Vector3((Math.random() - 0.5) * 1.8, 1.2, 0.6)),
    spinX: (Math.random() - 0.5) * 10,
    spinY: (Math.random() - 0.5) * 12,
  });
}

function updateFlyers(dt) {
  for (let i = flyers.length - 1; i >= 0; i--) {
    const f = flyers[i];
    f.t += dt / f.dur;
    const t = Math.min(1, f.t);
    const e = t * t * (3 - 2 * t);
    // Quadratic bezier with a lifted midpoint.
    const a = (1 - e) * (1 - e);
    const b = 2 * (1 - e) * e;
    const c = e * e;
    f.mesh.position.set(
      a * f.start.x + b * f.mid.x + c * f.end.x,
      a * f.start.y + b * f.mid.y + c * f.end.y,
      a * f.start.z + b * f.mid.z + c * f.end.z,
    );
    f.mesh.rotation.x += f.spinX * dt;
    f.mesh.rotation.y += f.spinY * dt;
    const scale = 0.7 * (t > 0.72 ? Math.max(0.05, 1 - (t - 0.72) / 0.28) : 1);
    f.mesh.scale.setScalar(scale);
    if (t >= 1) {
      world.scene.remove(f.mesh);
      flyers.splice(i, 1);
      burstSparks(INTAKE_POS.clone(), 0xc8f23c, 5, 2.6);
      world.machine.pulse = Math.max(world.machine.pulse, 0.9);
    }
  }
}

function clearFlyers() {
  for (const f of flyers) world?.scene.remove(f.mesh);
  flyers.length = 0;
}

function burstSparks(position, color = 0xc8f23c, count = 8, power = 3.6) {
  if (!world) return;
  if (!sparkGeometry) sparkGeometry = new THREE.OctahedronGeometry(1, 0);
  for (let i = 0; i < count; i++) {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1, toneMapped: false });
    const mesh = new THREE.Mesh(sparkGeometry, mat);
    const size = 0.07 + Math.random() * 0.08;
    mesh.scale.setScalar(size);
    mesh.position.copy(position);
    mesh.position.x += (Math.random() - 0.5) * 0.35;
    mesh.position.z += (Math.random() - 0.5) * 0.35;
    world.scene.add(mesh);
    const ang = Math.random() * Math.PI * 2;
    const radial = power * (0.35 + Math.random() * 0.65);
    bursts.push({
      mesh,
      mat,
      kind: 'spark',
      vel: new THREE.Vector3(Math.cos(ang) * radial, 2.2 + Math.random() * power, Math.sin(ang) * radial * 0.7),
      gravity: 9,
      age: 0,
      life: 0.55 + Math.random() * 0.35,
      baseScale: size,
      spin: (Math.random() - 0.5) * 12,
    });
  }
}

function burstCoins(amount) {
  if (!world) return;
  const origin = new THREE.Vector3(MACHINE_POS.x, 3.2, MACHINE_POS.z + 1.35);
  const count = clamp(6 + Math.round(amount / 180), 7, 14);
  for (let i = 0; i < count; i++) {
    const mat = new THREE.SpriteMaterial({
      map: world.textures.coin,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    });
    const sprite = new THREE.Sprite(mat);
    const base = 0.42 + Math.random() * 0.22;
    sprite.scale.setScalar(base);
    sprite.position.copy(origin);
    sprite.position.x += (Math.random() - 0.5) * 1.6;
    world.scene.add(sprite);
    bursts.push({
      mesh: sprite,
      mat,
      kind: 'coin',
      vel: new THREE.Vector3((Math.random() - 0.5) * 5.2, 4.2 + Math.random() * 4.2, 0.8 + Math.random() * 3.6),
      gravity: 10.5,
      age: 0,
      life: 1.15 + Math.random() * 0.5,
      baseScale: base,
      spin: (Math.random() - 0.5) * 5,
    });
  }
  burstSparks(origin.clone(), 0xffd23f, 12, 5.2);
  burstSparks(INTAKE_POS.clone(), 0xc8f23c, 9, 4.2);
}

function updateBursts(dt) {
  for (let i = bursts.length - 1; i >= 0; i--) {
    const p = bursts[i];
    p.age += dt;
    const t = p.age / p.life;
    if (t >= 1) {
      world.scene.remove(p.mesh);
      p.mat.dispose();
      bursts.splice(i, 1);
      continue;
    }
    p.vel.y -= p.gravity * dt;
    p.mesh.position.addScaledVector(p.vel, dt);
    p.mesh.rotation.z += p.spin * dt;
    p.mesh.rotation.x += p.spin * dt * 0.6;
    const fade = t > 0.62 ? Math.max(0, 1 - (t - 0.62) / 0.38) : 1;
    if (p.kind === 'coin') {
      p.mat.opacity = fade;
      p.mesh.scale.setScalar(p.baseScale * (1 - 0.25 * t));
    } else {
      p.mat.opacity = fade;
      p.mesh.scale.setScalar(p.baseScale * (1 - 0.65 * t));
    }
  }
}

function clearBursts() {
  for (const p of bursts) {
    world?.scene.remove(p.mesh);
    p.mat.dispose();
  }
  bursts.length = 0;
}

function updateEffects(dt) {
  updateFlyers(dt);
  updateBursts(dt);
}

// ───────────────────────── Recycling machine deposit flow ─────────────────────────
function startDeposit() {
  if (depositing || inv.length === 0) return;
  depositing = true;
  keys.clear();
  resetJoystickInput();
  velocity.set(0, 0);
  hideTouchAction();

  const items = inv.slice();
  const totalCount = items.length;
  const perItem = itemValueOf(state);
  const total = inventoryValue(items);
  let paidSoFar = 0;

  // Turn the character towards the kauciomat.
  facing = Math.atan2(MACHINE_POS.x - playerPos.x, MACHINE_POS.z - playerPos.z);

  sfx.unlock();
  sfx.play('machine-start');
  world.machine.pulse = 1.2;
  world.machine.setScreen({ perItem, status: 'busy', amount: 0, count: 0, lastTotal: 0 });
  lastPromptKey = '';
  updatePromptForContext();

  // Szybkie przyjmowanie: cała partia leci do maszyny w ~1–2 s, nawet przy pełnym plecaku.
  const startDelay = 0.16;
  const step = Math.max(0.045, Math.min(0.11, 0.85 / totalCount));
  const clinkEvery = Math.max(1, Math.ceil(totalCount / 8));

  items.forEach((type, i) => {
    schedule(startDelay + i * step, () => {
      if (!depositing) return;
      const removed = inv.pop();
      if (!removed) return;
      paidSoFar += itemWorth(removed);
      spawnFlyer(removed);
      if (i % clinkEvery === 0) sfx.play('clink');
      world.machine.pulse = Math.max(world.machine.pulse, 0.8);
      const count = i + 1;
      const amount = paidSoFar;
      world.machine.setScreen({ perItem, status: 'busy', amount, count, lastTotal: 0 });
      player.setBag(inv, -1);
      updateBagHud();
    });
  });

  schedule(startDelay + totalCount * step + 0.24, () => finishDeposit(items, total, perItem));
}

function finishDeposit(items, total, perItem) {
  if (!depositing) return;
  const count = items.length;
  let bottles = 0;
  let cans = 0;
  let golden = 0;
  for (const type of items) {
    if (itemBaseType(type) === 'bottle') bottles++;
    else cans++;
    if (isGoldenItem(type)) golden++;
  }
  inv.length = 0;
  depositing = false;

  // Szansa na podwójną kaucję (×2) z ulepszenia "Szczęśliwy kauciomat".
  const doubled = doubleChanceOf(state) > 0 && Math.random() < doubleChanceOf(state);
  const payout = doubled ? total * 2 : total;

  state.money += payout;
  state.stats.earned += payout;
  state.stats.deposited += count;
  state.stats.bottles += bottles;
  state.stats.cans += cans;
  state.stats.golden += golden;
  state.stats.bestBag = Math.max(state.stats.bestBag || 0, count);

  world.machine.setScreen({ perItem, status: 'paid', amount: payout, count, lastTotal: payout });
  world.machine.pulse = 1.5;
  machinePaidUntil = simTime + 4.6;
  fullWarnCooldown = simTime + 1.2;

  player.setBag([], -1);
  player.rebuildPack(capacityOf(state), []);
  updateAllHud(true);
  saveState();

  sfx.play('coin');
  burstCoins(payout);
  showSummary(count, payout, { doubled });
  addFloatingText(
    new THREE.Vector3(MACHINE_POS.x, 6.9, MACHINE_POS.z + 0.9),
    doubled ? `+${formatMoney(payout)} ×2!` : `+${formatMoney(payout)}`,
    'money',
  );
  if (doubled) {
    setTimeout(() => sfx.play('coin'), 160);
    toast('Szczęśliwy kauciomat! Podwójna wypłata ×2!', 'gold', 'lucky', 3200);
  }

  lastPromptKey = '';
  updatePromptForContext();
}

// ───────────────────────── Movement & pickups ─────────────────────────
function tryJump() {
  if (!gameReady || modalOpen || depositing || !grounded) return;
  grounded = false;
  playerVelY = JUMP_VELOCITY;
  sfx.unlock();
  sfx.play('jump');
  burstSparks(new THREE.Vector3(playerPos.x, 0.15, playerPos.z), 0xfff3c4, 4, 1.6);
}

function updatePlayer(dt) {
  // Input from keyboard and the virtual joystick (joystick y is screen-down).
  let fwd = 0;
  let strafe = 0;
  if (!modalOpen && !depositing) {
    if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) strafe += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) strafe -= 1;
    fwd -= jo.y;
    strafe += jo.x;
  }
  const mag = Math.hypot(fwd, strafe);
  if (mag > 1) {
    fwd /= mag;
    strafe /= mag;
  }

  // Camera-relative basis on the ground plane.
  const fx = -Math.sin(camYaw);
  const fz = -Math.cos(camYaw);
  const rx = Math.cos(camYaw);
  const rz = -Math.sin(camYaw);
  let dx = fx * fwd + rx * strafe;
  let dz = fz * fwd + rz * strafe;

  const maxSpeed = speedOf(state) * (depositing ? 0 : 1);
  const targetVx = dx * maxSpeed;
  const targetVz = dz * maxSpeed;
  const accel = 1 - Math.exp(-dt * (mag > 0.05 ? 15 : 12));
  velocity.x += (targetVx - velocity.x) * accel;
  velocity.z += (targetVz - velocity.z) * accel;
  if (Math.abs(velocity.x) < 0.01) velocity.x = 0;
  if (Math.abs(velocity.z) < 0.01) velocity.z = 0;

  if (!depositing) {
    playerPos.x += velocity.x * dt;
    playerPos.z += velocity.z * dt;
    world.resolveCollisions(playerPos, PLAYER_RADIUS);
  } else {
    velocity.set(0, 0);
    facing = lerpAngle(facing, Math.atan2(MACHINE_POS.x - playerPos.x, MACHINE_POS.z - playerPos.z), 1 - Math.exp(-dt * 12));
  }

  // Vertical motion (jump).
  if (!grounded || playerY > 0) {
    playerVelY -= GRAVITY * dt;
    playerY += playerVelY * dt;
    if (playerY <= 0) {
      const impact = Math.min(1, Math.abs(playerVelY) / 14);
      playerY = 0;
      playerVelY = 0;
      grounded = true;
      if (impact > 0.25) {
        burstSparks(new THREE.Vector3(playerPos.x, 0.12, playerPos.z), 0xf4ead2, 4, 1.4);
        sfx.play('click');
      }
    }
  } else {
    playerY = 0;
  }

  const moving = Math.hypot(velocity.x, velocity.z) > 0.35 && (mag > 0.05 || !grounded);
  if (moving && !depositing) {
    const targetFacing = Math.atan2(velocity.x, velocity.z);
    facing = lerpAngle(facing, targetFacing, 1 - Math.exp(-dt * 14));
  }

  player.root.position.set(playerPos.x, playerY, playerPos.z);
  player.root.rotation.y = facing;
  player.update(dt, simTime, {
    moving,
    speed: moving ? Math.hypot(velocity.x, velocity.z) : 0,
    grounded,
  });
}

function updatePickupsAndTargets(dt) {
  pickups.update(simTime, dt, playerPos);

  // The paid message on the machine returns to its idle screen after a moment.
  if (!depositing && machinePaidUntil && simTime >= machinePaidUntil) {
    machinePaidUntil = 0;
    world.machine.setScreen({ perItem: itemValueOf(state), status: 'idle', amount: 0, count: 0, lastTotal: 0 });
  }

  // Which interactable are we standing at?
  const dmx = playerPos.x - MACHINE_PAD.x;
  const dmz = playerPos.z - MACHINE_PAD.z;
  const dkx = playerPos.x - KIOSK_PAD.x;
  const dkz = playerPos.z - KIOSK_PAD.z;
  if (dmx * dmx + dmz * dmz <= MACHINE_PAD.radius * MACHINE_PAD.radius) nearTarget = 'machine';
  else if (dkx * dkx + dkz * dkz <= KIOSK_PAD.radius * KIOSK_PAD.radius) nearTarget = 'kiosk';
  else nearTarget = null;

  if (depositing || modalOpen) return;

  // Wystarczy podejść do kauciomatu — opakowania oddają się same.
  if (nearTarget === 'machine' && inv.length > 0) {
    startDeposit();
    return;
  }

  const capacity = capacityOf(state);
  const radius = pickupRadiusOf(state);

  // Vacuum up everything within the magnet radius while there is room.
  let collectedAny = false;
  for (let i = 0; i < 5; i++) {
    if (inv.length >= capacity) break;
    const slot = pickups.findNearest(playerPos, radius);
    if (!slot) break;
    const got = pickups.collect(slot, simTime);
    if (!got) break;
    inv.push(makeInventoryItem(got.type, got.golden));
    state.stats.collected++;
    if (got.golden) state.stats.golden++;
    player.setBag(inv, inv.length - 1);
    if (got.golden) {
      sfx.play('coin');
      burstSparks(got.position.clone().setY(1.15), 0xffd23f, 12, 3.8);
      addFloatingText(
        got.position.clone().setY(2.35),
        `ZŁOTA ${got.type === 'bottle' ? 'butelka' : 'puszka'} ×15!`,
        'money',
      );
    } else {
      sfx.play(got.type === 'bottle' ? 'pickup-bottle' : 'pickup-can');
      burstSparks(got.position.clone().setY(1.15), got.type === 'bottle' ? 0x4ad3ff : 0xff9a5a, 6, 2.8);
      addFloatingText(
        got.position.clone().setY(2.25),
        got.type === 'bottle' ? '+1 butelka' : '+1 puszka',
        `item-${got.type}`,
      );
    }
    collectedAny = true;
  }

  if (collectedAny) {
    updateBagHud();
    requestSave(140);
    if (inv.length >= capacity) {
      sfx.play('full');
      toast('Plecak pełny! Czas na kauciomat.', 'coral', 'bag', 2400);
      fullWarnCooldown = simTime + 5;
    }
  } else if (inv.length >= capacity && simTime > fullWarnCooldown) {
    if (pickups.countNear(playerPos, radius) > 0) {
      sfx.play('full');
      toast('Plecak pełny — oddaj opakowania w kauciomacie!', 'coral', 'bag', 2300);
      fullWarnCooldown = simTime + 5;
    }
  }
}

function handleInteract() {
  if (!gameReady || modalOpen || depositing) return;
  sfx.unlock();
  if (nearTarget === 'machine') {
    if (inv.length === 0) {
      sfx.play('error');
      return;
    }
    startDeposit();
  } else if (nearTarget === 'kiosk') {
    openModal();
  }
}

// ───────────────────────── Robot sprzątający: logika ─────────────────────────
function buildRobotNav() {
  if (robotNav) return;
  const cell = ROBOT_NAV_CELL;
  const cols = Math.ceil((MAP_BOUNDS.maxX - MAP_BOUNDS.minX) / cell);
  const rows = Math.ceil((MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ) / cell);
  const walkable = new Uint8Array(cols * rows);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = MAP_BOUNDS.minX + (c + 0.5) * cell;
      const z = MAP_BOUNDS.minZ + (r + 0.5) * cell;
      walkable[r * cols + c] = world.isFree(x, z, 0.62) ? 1 : 0;
    }
  }
  robotNav = { cell, cols, rows, walkable };
}

function findRobotDropoff() {
  const candidates = [
    [-1.8, -4.4], [1.8, -4.4], [0, -3.9], [-2.8, -4.8], [2.8, -4.8],
    [-1.8, -3.6], [1.8, -3.6], [0, -5.1], [-3.4, -4.1], [3.4, -4.1],
  ];
  for (const [x, z] of candidates) {
    if (world.isFree(x, z, 0.56)) return { x, z };
  }
  return { x: 0, z: -4.2 };
}

function robotNavCellAt(x, z) {
  const nav = robotNav;
  if (!nav) return null;
  const cx = clamp(Math.floor((x - MAP_BOUNDS.minX) / nav.cell), 0, nav.cols - 1);
  const cz = clamp(Math.floor((z - MAP_BOUNDS.minZ) / nav.cell), 0, nav.rows - 1);
  let best = -1;
  let bestD = Infinity;
  for (let ring = 0; ring <= 12; ring++) {
    const x0 = Math.max(0, cx - ring);
    const x1 = Math.min(nav.cols - 1, cx + ring);
    const z0 = Math.max(0, cz - ring);
    const z1 = Math.min(nav.rows - 1, cz + ring);
    for (let r = z0; r <= z1; r++) {
      for (let c = x0; c <= x1; c++) {
        if (ring > 0 && c > x0 && c < x1 && r > z0 && r < z1) continue;
        const idx = r * nav.cols + c;
        if (!nav.walkable[idx]) continue;
        const px = MAP_BOUNDS.minX + (c + 0.5) * nav.cell;
        const pz = MAP_BOUNDS.minZ + (r + 0.5) * nav.cell;
        const d = (px - x) * (px - x) + (pz - z) * (pz - z);
        if (d < bestD) {
          bestD = d;
          best = idx;
        }
      }
    }
    if (best >= 0 && ring >= 1) break;
  }
  return best;
}

function robotLineOfSight(x1, z1, x2, z2) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.9) return true;
  const steps = Math.ceil(dist / 0.4);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (!world.isFree(x1 + dx * t, z1 + dz * t, 0.44)) return false;
  }
  return true;
}

function findRobotPath(sx, sz, tx, tz) {
  // Prosty strzał, jeśli droga jest wolna.
  if (robotLineOfSight(sx, sz, tx, tz)) return [{ x: tx, z: tz }];
  buildRobotNav();
  const nav = robotNav;
  const start = robotNavCellAt(sx, sz);
  const goalIdx = robotNavCellAt(tx, tz);
  if (start == null || goalIdx == null || start < 0 || goalIdx < 0) {
    return [{ x: tx, z: tz }];
  }
  const n = nav.cols * nav.rows;
  const gScore = new Float32Array(n).fill(Infinity);
  const came = new Int32Array(n).fill(-1);
  const closed = new Uint8Array(n);
  const heap = [];
  const pushHeap = (idx, f) => {
    heap.push({ idx, f });
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p].f <= heap[i].f) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const popHeap = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = i * 2 + 1;
        const r = l + 1;
        let m = i;
        if (l < heap.length && heap[l].f < heap[m].f) m = l;
        if (r < heap.length && heap[r].f < heap[m].f) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  const heuristic = (idx) => {
    const cx = idx % nav.cols;
    const cz = (idx / nav.cols) | 0;
    const gx = goalIdx % nav.cols;
    const gz = (goalIdx / nav.cols) | 0;
    const dx = Math.abs(cx - gx);
    const dz = Math.abs(cz - gz);
    return Math.max(dx, dz) + 0.4142 * Math.min(dx, dz);
  };
  gScore[start] = 0;
  pushHeap(start, heuristic(start));
  let found = false;
  while (heap.length) {
    const { idx } = popHeap();
    if (closed[idx]) continue;
    if (idx === goalIdx) { found = true; break; }
    closed[idx] = 1;
    const cx = idx % nav.cols;
    const cz = (idx / nav.cols) | 0;
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dz) continue;
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= nav.cols || nz >= nav.rows) continue;
        const ni = nz * nav.cols + nx;
        if (!nav.walkable[ni] || closed[ni]) continue;
        if (dx && dz) {
          if (!nav.walkable[cz * nav.cols + nx] || !nav.walkable[nz * nav.cols + cx]) continue;
        }
        const stepCost = dx && dz ? 1.4142 : 1;
        const ng = gScore[idx] + stepCost;
        if (ng < gScore[ni]) {
          gScore[ni] = ng;
          came[ni] = idx;
          pushHeap(ni, ng + heuristic(ni));
        }
      }
    }
  }
  if (!found) return [{ x: tx, z: tz }];
  const cells = [];
  for (let idx = goalIdx; idx !== -1; idx = came[idx]) cells.push(idx);
  cells.reverse();
  const raw = [{ x: sx, z: sz }];
  for (const idx of cells) {
    const cx = idx % nav.cols;
    const cz = (idx / nav.cols) | 0;
    raw.push({
      x: MAP_BOUNDS.minX + (cx + 0.5) * nav.cell,
      z: MAP_BOUNDS.minZ + (cz + 0.5) * nav.cell,
    });
  }
  if (world.isFree(tx, tz, 0.42)) raw.push({ x: tx, z: tz });
  // Wyprostuj ścieżkę (string pulling), aby robot nie zygzakował po siatce.
  const out = [];
  let anchor = raw[0];
  let i = 1;
  while (i < raw.length) {
    let far = i;
    for (let j = raw.length - 1; j > i; j--) {
      if (robotLineOfSight(anchor.x, anchor.z, raw[j].x, raw[j].z)) {
        far = j;
        break;
      }
    }
    anchor = raw[far];
    out.push(anchor);
    i = far + 1;
  }
  return out;
}

function pickRobotGoal() {
  if (!robotActive) return null;
  const capacity = robotCapacityOf(state);
  if (robotCargo.length >= capacity) {
    return { kind: 'machine', x: robotDropoff.x, z: robotDropoff.z };
  }
  let best = null;
  let bestD = Infinity;
  for (const slot of pickups.slots) {
    if (!slot.active) continue;
    const dx = slot.root.position.x - robotPos.x;
    const dz = slot.root.position.z - robotPos.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < bestD) {
      bestD = d2;
      best = slot;
    }
  }
  if (!best) return null;
  return {
    kind: 'pickup',
    slot: best,
    x: best.root.position.x,
    z: best.root.position.z,
  };
}

function activateRobot() {
  const speed = robotSpeedOf(state);
  if (speed <= 0 || !robotModel) return false;
  buildRobotNav();
  robotDropoff = findRobotDropoff();
  if (!robotActive) {
    let px = playerPos.x + 2.1;
    let pz = playerPos.z + 1.2;
    if (!world.isFree(px, pz, 0.55)) {
      px = robotDropoff.x;
      pz = robotDropoff.z;
    }
    robotPos.set(px, 0, pz);
    robotYaw = Math.atan2(MACHINE_POS.x - px, MACHINE_POS.z - pz);
    robotCargo.length = 0;
    robotUnloading = false;
    robotUnloadQueue = [];
    robotUnloadBatch = null;
    robotGoal = null;
    robotPath = [];
    robotPathIndex = 0;
    robotActive = true;
  }
  robotModel.setActive(true);
  robotModel.root.position.set(robotPos.x, 0, robotPos.z);
  robotModel.root.rotation.y = robotYaw;
  robotModel.setCargo(robotCargo.length);
  return true;
}

function deactivateRobot() {
  robotActive = false;
  robotUnloading = false;
  robotCargo.length = 0;
  robotUnloadQueue = [];
  robotUnloadBatch = null;
  robotGoal = null;
  robotPath = [];
  robotPathIndex = 0;
  robotModel?.setCargo(0);
  robotModel?.setActive(false);
}

function startRobotUnload() {
  if (!robotCargo.length) return;
  robotUnloadBatch = robotCargo.slice();
  robotUnloadQueue = robotCargo.slice();
  robotCargo.length = 0;
  robotModel.setCargo(0);
  robotUnloading = true;
  robotUnloadTimer = 0;
  robotUnloadDoneTimer = 0;
  robotUnloadPaid = 0;
  robotUnloadProcessed = 0;
  robotGoal = null;
  robotPath = [];
  world.machine.pulse = Math.max(world.machine.pulse, 0.9);
}

function finishRobotDeposit() {
  const batch = robotUnloadBatch || [];
  const baseTotal = robotUnloadPaid;
  robotUnloading = false;
  robotUnloadBatch = null;
  robotUnloadQueue = [];
  if (!batch.length) return;
  const count = batch.length;
  let bottles = 0;
  let cans = 0;
  let golden = 0;
  for (const type of batch) {
    if (itemBaseType(type) === 'bottle') bottles++;
    else cans++;
    if (isGoldenItem(type)) golden++;
  }
  const chance = doubleChanceOf(state);
  const doubled = chance > 0 && Math.random() < chance;
  const payout = doubled ? baseTotal * 2 : baseTotal;
  state.money += payout;
  state.stats.earned += payout;
  state.stats.deposited += count;
  state.stats.bottles += bottles;
  state.stats.cans += cans;
  state.stats.golden += golden;
  state.stats.robotDeposited = (state.stats.robotDeposited || 0) + count;

  world.machine.pulse = 1.4;
  if (!depositing) {
    world.machine.setScreen({
      perItem: itemValueOf(state), status: 'paid', amount: payout, count, lastTotal: payout,
    });
    machinePaidUntil = simTime + 4.2;
  }
  updateAllHud(true);
  saveState();
  sfx.play('coin');
  burstCoins(payout);
  addFloatingText(
    new THREE.Vector3(MACHINE_POS.x, 6.9, MACHINE_POS.z + 0.9),
    `Robot: +${formatMoney(payout)}${doubled ? ' ×2!' : ''}`,
    'money',
  );
  if (doubled) {
    toast('Robot trafił na szczęśliwy kauciomat — wypłata ×2!', 'gold', 'lucky', 3400);
  } else if (golden > 0) {
    toast(`Robot oddał ${golden} ${pluralize(golden, 'złotą sztukę', 'złote sztuki', 'złotych sztuk')} ×15!`, 'gold', 'robot', 3000);
  }
}

function updateRobot(dt) {
  if (!robotModel) return;
  const speed = robotSpeedOf(state);
  if (speed <= 0) {
    if (robotActive) deactivateRobot();
    return;
  }
  if (!robotActive && !activateRobot()) return;

  if (robotUnloading) {
    robotUnloadTimer -= dt;
    if (robotUnloadQueue.length && robotUnloadTimer <= 0) {
      const type = robotUnloadQueue.shift();
      robotUnloadTimer = 0.13;
      robotUnloadProcessed += 1;
      robotUnloadPaid += itemWorth(type);
      spawnFlyer(type, new THREE.Vector3(robotPos.x, 1.08, robotPos.z));
      if (robotUnloadProcessed === 1 || robotUnloadProcessed % 2 === 0) sfx.play('clink');
      world.machine.pulse = Math.max(world.machine.pulse, 0.85);
      if (!depositing) {
        world.machine.setScreen({
          perItem: itemValueOf(state),
          status: 'busy',
          amount: robotUnloadPaid,
          count: robotUnloadProcessed,
          lastTotal: 0,
        });
      }
    }
    if (!robotUnloadQueue.length) {
      robotUnloadDoneTimer += dt;
      if (robotUnloadDoneTimer > 0.3) finishRobotDeposit();
    }
    robotModel.root.position.set(robotPos.x, 0, robotPos.z);
    robotModel.root.rotation.y = robotYaw;
    robotModel.update(dt, simTime, { moving: false, speed: 0 });
    return;
  }

  const capacity = robotCapacityOf(state);
  if (robotCargo.length >= capacity) {
    if (!robotGoal || robotGoal.kind !== 'machine') {
      robotGoal = pickRobotGoal();
      robotPath = [];
      robotPathIndex = 0;
    }
  } else if (robotGoal?.kind === 'machine') {
    // Capacity increased via an upgrade — go back to collecting.
    robotGoal = null;
    robotPath = [];
  }
  if (robotGoal?.kind === 'pickup' && (!robotGoal.slot || !robotGoal.slot.active)) {
    robotGoal = null;
    robotPath = [];
  }
  if (!robotGoal) {
    robotGoal = pickRobotGoal();
    robotPath = [];
    robotPathIndex = 0;
    robotStuckTimer = 0;
    robotStuckRepaths = 0;
    robotStuckCheckPos = { x: robotPos.x, z: robotPos.z };
  }
  if (!robotGoal) {
    robotModel.root.position.set(robotPos.x, 0, robotPos.z);
    robotModel.root.rotation.y = robotYaw;
    robotModel.update(dt, simTime, { moving: false, speed: 0 });
    return;
  }

  // Cel osiągnięty?
  const gdx = robotGoal.x - robotPos.x;
  const gdz = robotGoal.z - robotPos.z;
  const goalDist = Math.hypot(gdx, gdz);
  if (robotGoal.kind === 'pickup' && goalDist < 0.95) {
    const got = pickups.collect(robotGoal.slot, simTime);
    if (got) {
      const item = makeInventoryItem(got.type, got.golden);
      robotCargo.push(item);
      state.stats.collected++;
      if (got.golden) {
        state.stats.golden++;
        sfx.play('coin');
        burstSparks(got.position.clone().setY(1.1), 0xffd23f, 10, 3.4);
        addFloatingText(
          got.position.clone().setY(2.3),
          `ROBOT: złota ${got.type === 'bottle' ? 'butelka' : 'puszka'} ×15!`,
          'money',
        );
      } else {
        burstSparks(got.position.clone().setY(1.0), got.type === 'bottle' ? 0x4ad3ff : 0xff9a5a, 5, 2.2);
      }
      robotModel.setCargo(robotCargo.length);
      requestSave(500);
    }
    robotGoal = null;
    robotPath = [];
    robotPathIndex = 0;
    robotStuckTimer = 0;
    robotStuckRepaths = 0;
    robotModel.root.position.set(robotPos.x, 0, robotPos.z);
    robotModel.root.rotation.y = robotYaw;
    robotModel.update(dt, simTime, { moving: false, speed: 0 });
    return;
  }
  if (robotGoal.kind === 'machine' && goalDist < 1.05) {
    startRobotUnload();
    return;
  }

  // Ścieżka i ruch.
  if (!robotPath.length || robotPathIndex >= robotPath.length) {
    robotPath = findRobotPath(robotPos.x, robotPos.z, robotGoal.x, robotGoal.z);
    robotPathIndex = 0;
  }
  let waypoint = robotPath[robotPathIndex];
  if (!waypoint) {
    waypoint = { x: robotGoal.x, z: robotGoal.z };
  }
  let wdx = waypoint.x - robotPos.x;
  let wdz = waypoint.z - robotPos.z;
  let wdist = Math.hypot(wdx, wdz);
  while (wdist < 0.5 && robotPathIndex < robotPath.length - 1) {
    robotPathIndex++;
    waypoint = robotPath[robotPathIndex];
    wdx = waypoint.x - robotPos.x;
    wdz = waypoint.z - robotPos.z;
    wdist = Math.hypot(wdx, wdz);
  }
  if (wdist < 0.02) {
    if (robotGoal.kind === 'pickup' && goalDist < 1.25) {
      const got = pickups.collect(robotGoal.slot, simTime);
      if (got) {
        const item = makeInventoryItem(got.type, got.golden);
        robotCargo.push(item);
        state.stats.collected++;
        if (got.golden) {
          state.stats.golden++;
          sfx.play('coin');
          addFloatingText(got.position.clone().setY(2.3), `ROBOT: złota ${got.type === 'bottle' ? 'butelka' : 'puszka'} ×15!`, 'money');
        }
        robotModel.setCargo(robotCargo.length);
        requestSave(500);
      }
      robotGoal = null;
      robotPath = [];
      robotPathIndex = 0;
    } else if (robotGoal.kind === 'machine' && goalDist < 1.3) {
      startRobotUnload();
      return;
    } else {
      robotPath = findRobotPath(robotPos.x, robotPos.z, robotGoal.x, robotGoal.z);
      robotPathIndex = 0;
    }
    robotModel.root.position.set(robotPos.x, 0, robotPos.z);
    robotModel.root.rotation.y = robotYaw;
    robotModel.update(dt, simTime, { moving: false, speed: 0 });
    return;
  }

  const move = Math.min(wdist, speed * dt);
  const nx = wdx / wdist;
  const nz = wdz / wdist;
  const beforeX = robotPos.x;
  const beforeZ = robotPos.z;
  robotPos.x += nx * move;
  robotPos.z += nz * move;
  world.resolveCollisions(robotPos, ROBOT_RADIUS);

  // Wykrywanie zablokowania i ponowne planowanie trasy.
  robotStuckTimer += dt;
  if (robotStuckTimer >= 0.8) {
    const moved = Math.hypot(robotPos.x - robotStuckCheckPos.x, robotPos.z - robotStuckCheckPos.z);
    if (moved < Math.max(0.18, speed * 0.14)) {
      robotStuckRepaths++;
      robotPath = findRobotPath(robotPos.x, robotPos.z, robotGoal.x, robotGoal.z);
      robotPathIndex = 0;
      if (robotStuckRepaths > 4 && robotGoal.kind === 'pickup' && robotGoal.slot) {
        // Zablokowany cel — pomiń go i poszukaj innego.
        robotGoal = null;
        robotStuckRepaths = 0;
      }
    } else {
      robotStuckRepaths = 0;
    }
    robotStuckTimer = 0;
    robotStuckCheckPos = { x: robotPos.x, z: robotPos.z };
  }

  const movedNow = Math.hypot(robotPos.x - beforeX, robotPos.z - beforeZ);
  if (movedNow > 0.0005) {
    const targetYaw = Math.atan2(robotPos.x - beforeX, robotPos.z - beforeZ);
    robotYaw = lerpAngle(robotYaw, targetYaw, 1 - Math.exp(-dt * 12));
  }
  robotModel.root.position.set(robotPos.x, 0, robotPos.z);
  robotModel.root.rotation.y = robotYaw;
  robotModel.update(dt, simTime, { moving: movedNow > 0.001, speed });
}

// ───────────────────────── Minimapa ─────────────────────────
function mapToMinimap(x, z, w, h) {
  return {
    x: ((x - MAP_BOUNDS.minX) / (MAP_BOUNDS.maxX - MAP_BOUNDS.minX)) * w,
    y: ((z - MAP_BOUNDS.minZ) / (MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ)) * h,
  };
}

function buildMinimapBase() {
  const canvas = document.createElement('canvas');
  canvas.width = els.minimapCanvas?.width || 448;
  canvas.height = els.minimapCanvas?.height || 368;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const sx = W / (MAP_BOUNDS.maxX - MAP_BOUNDS.minX);
  const sz = H / (MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ);

  ctx.fillStyle = '#8bc96c';
  ctx.fillRect(0, 0, W, H);

  // Skwery.
  for (const [cx, cz] of MAP_PARKS) {
    const p = mapToMinimap(cx, cz, W, H);
    ctx.fillStyle = '#75bd5c';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, 10.5 * sx, 8.5 * sz, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(54, 112, 55, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Rynek.
  const plaza = mapToMinimap(MAP_PLAZA.x - MAP_PLAZA.w / 2, MAP_PLAZA.z - MAP_PLAZA.d / 2, W, H);
  ctx.fillStyle = '#e7d9bf';
  ctx.fillRect(plaza.x, plaza.y, MAP_PLAZA.w * sx, MAP_PLAZA.d * sz);
  const plazaC = mapToMinimap(MAP_PLAZA.x, MAP_PLAZA.z, W, H);
  ctx.strokeStyle = 'rgba(150, 118, 72, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(plazaC.x, plazaC.y, 5.2 * sx, 0, Math.PI * 2);
  ctx.stroke();

  // Chodniki i jezdnie.
  ctx.fillStyle = '#d7cdb8';
  for (const p of MAP_PATHS) {
    const q = mapToMinimap(p.x - p.w / 2, p.z - p.d / 2, W, H);
    ctx.fillRect(q.x - 1.0 * sx, q.y - 1.0 * sz, (p.w + 2.0) * sx, (p.d + 2.0) * sz);
  }
  ctx.fillStyle = '#4e5b64';
  for (const p of MAP_PATHS) {
    const q = mapToMinimap(p.x - p.w / 2, p.z - p.d / 2, W, H);
    ctx.fillRect(q.x, q.y, p.w * sx, p.d * sz);
  }
  // Przerywana oś ulic.
  ctx.strokeStyle = 'rgba(245, 231, 190, 0.55)';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 4]);
  for (const p of MAP_PATHS) {
    if (p.w > p.d) {
      const a = mapToMinimap(p.x - p.w / 2 + 1.2, p.z, W, H);
      const b = mapToMinimap(p.x + p.w / 2 - 1.2, p.z, W, H);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    } else {
      const a = mapToMinimap(p.x, p.z - p.d / 2 + 1.2, W, H);
      const b = mapToMinimap(p.x, p.z + p.d / 2 - 1.2, W, H);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }
  ctx.setLineDash([]);

  // Staw.
  const pond = mapToMinimap(MAP_POND.x, MAP_POND.z, W, H);
  ctx.fillStyle = '#5bb6e0';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(pond.x, pond.y, MAP_POND.r * sx, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Kamienice.
  for (const b of MAP_BUILDINGS) {
    const pal = BUILDING_PALETTES[Math.max(0, Math.min(BUILDING_PALETTES.length - 1, b.palette))];
    const q = mapToMinimap(b.x - b.w / 2, b.z - b.d / 2, W, H);
    ctx.fillStyle = `#${pal.wall.toString(16).padStart(6, '0')}`;
    ctx.fillRect(q.x, q.y, b.w * sx, b.d * sz);
    ctx.strokeStyle = 'rgba(48, 43, 36, 0.5)';
    ctx.lineWidth = 1;
    ctx.strokeRect(q.x + 0.5, q.y + 0.5, Math.max(1, b.w * sx - 1), Math.max(1, b.d * sz - 1));
  }

  return canvas;
}

function drawMinimap() {
  if (!els.minimapCanvas) return;
  if (!minimapCtx) minimapCtx = els.minimapCanvas.getContext('2d');
  if (!minimapBase) minimapBase = buildMinimapBase();
  const ctx = minimapCtx;
  const W = els.minimapCanvas.width;
  const H = els.minimapCanvas.height;
  const sx = W / (MAP_BOUNDS.maxX - MAP_BOUNDS.minX);
  const sz = H / (MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ);
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(minimapBase, 0, 0);

  // Aktywne opakowania.
  let activeCount = 0;
  if (pickups) {
    for (const slot of pickups.slots) {
      if (!slot.active) continue;
      activeCount++;
      const p = mapToMinimap(slot.root.position.x, slot.root.position.z, W, H);
      const golden = slot.golden;
      const color = golden ? '#ffd23f' : (slot.type === 'bottle' ? '#34c7ff' : '#ff8a4d');
      if (golden) {
        ctx.save();
        ctx.shadowColor = '#ffd23f';
        ctx.shadowBlur = 10;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.strokeStyle = '#5a3a00';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(8, 45, 48, 0.85)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
    }
  }

  // Kauciomat.
  const mp = mapToMinimap(MACHINE_POS.x, MACHINE_POS.z, W, H);
  ctx.save();
  ctx.translate(mp.x, mp.y);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#c8f23c';
  ctx.strokeStyle = '#083f43';
  ctx.lineWidth = 2.4;
  ctx.fillRect(-7, -7, 14, 14);
  ctx.strokeRect(-7, -7, 14, 14);
  ctx.restore();
  ctx.fillStyle = '#083f43';
  ctx.beginPath();
  ctx.arc(mp.x, mp.y, 2.4, 0, Math.PI * 2);
  ctx.fill();

  // Robot.
  if (robotActive && robotModel) {
    const rp = mapToMinimap(robotPos.x, robotPos.z, W, H);
    ctx.fillStyle = '#20c2ae';
    ctx.strokeStyle = '#053f3f';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(rp.x, rp.y, 5.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff8e7';
    ctx.beginPath();
    ctx.arc(rp.x, rp.y, 1.9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gracz ze strzałką kierunku.
  const pp = mapToMinimap(playerPos.x, playerPos.z, W, H);
  const fx = Math.sin(facing);
  const fz = Math.cos(facing);
  ctx.save();
  ctx.translate(pp.x, pp.y);
  ctx.rotate(Math.atan2(fz, fx) + Math.PI / 2);
  // Prosty trójkąt skierowany w stronę ruchu.
  ctx.fillStyle = '#fff8e7';
  ctx.strokeStyle = '#083f43';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.lineTo(7.2, 7);
  ctx.lineTo(0, 3.4);
  ctx.lineTo(-7.2, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#083f43';
  ctx.beginPath();
  ctx.arc(pp.x, pp.y, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c8f23c';
  ctx.beginPath();
  ctx.arc(pp.x, pp.y, 1.8, 0, Math.PI * 2);
  ctx.fill();

  if (els.minimapCount && pickups) {
    const robotTag = robotActive ? ` • R${robotCargo.length}` : '';
    els.minimapCount.textContent = `${activeCount} / ${pickups.slots.length}${robotTag}`;
  }
}

// ───────────────────────── Camera ─────────────────────────
function updateCamera(dt, snap = false) {
  camPitch = clamp(camPitch, 0.28, 1.2);
  camDist = clamp(camDist, 6.0, 14.5);

  tempVec.set(playerPos.x, 2.05 + playerY * 0.45, playerPos.z);
  camTarget.lerp(tempVec, snap ? 1 : 1 - Math.exp(-dt * 10));
  camDistSmooth += (camDist - camDistSmooth) * (snap ? 1 : 1 - Math.exp(-dt * 9));

  const cp = Math.cos(camPitch);
  const sp = Math.sin(camPitch);
  const sx = Math.sin(camYaw);
  const cz = Math.cos(camYaw);

  // Pull the camera in if a tall structure would block the view.
  let dist = camDistSmooth;
  let cx = camTarget.x + sx * cp * dist;
  let czp = camTarget.z + cz * cp * dist;
  for (let i = 0; i < 14; i++) {
    if (!world.cameraBlockedAt(cx, czp, 0.34)) break;
    dist *= 0.88;
    cx = camTarget.x + sx * cp * dist;
    czp = camTarget.z + cz * cp * dist;
  }
  const cy = Math.max(1.15, camTarget.y + sp * dist);
  world.camera.position.set(cx, cy, czp);
  world.camera.lookAt(camTarget);
}

function resetCameraTarget() {
  camTarget.set(playerPos.x, 2.05 + playerY * 0.45, playerPos.z);
  camDistSmooth = camDist;
  updateCamera(0.016, true);
}

function handleResize() {
  if (!world) return;
  const width = Math.max(1, window.innerWidth);
  const height = Math.max(1, window.innerHeight);
  world.resize(width, height);
}

// ───────────────────────── Sound ─────────────────────────
function toggleMute() {
  state.muted = !state.muted;
  sfx.setMuted(state.muted);
  refreshSoundUi();
  saveState();
  if (!state.muted) {
    sfx.unlock();
    sfx.play('click');
  }
}

// ───────────────────────── Virtual joystick ─────────────────────────
function updateJoystickFromEvent(e) {
  const rect = els.joystick.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const max = rect.width * 0.3;
  let dx = e.clientX - cx;
  let dy = e.clientY - cy;
  const len = Math.hypot(dx, dy);
  if (len > max) {
    dx = (dx / len) * max;
    dy = (dy / len) * max;
  }
  jo.x = dx / max;
  jo.y = dy / max;
  els.joystickKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
}

function resetJoystickInput() {
  jo.active = false;
  jo.pointerId = null;
  jo.x = 0;
  jo.y = 0;
  if (els.joystickKnob) els.joystickKnob.style.transform = 'translate(0px, 0px)';
}

// ───────────────────────── Events ─────────────────────────
let resetArmTimer = 0;

function bindEvents() {
  // ── Keyboard
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyM' && !e.repeat) {
      sfx.unlock();
      toggleMute();
      return;
    }
    if (e.code === 'Escape') {
      if (modalOpen) {
        e.preventDefault();
        closeModal();
      }
      return;
    }
    if (e.code === 'KeyU' && !e.repeat) {
      e.preventDefault();
      sfx.unlock();
      if (!gameReady) return;
      if (modalOpen) closeModal();
      else openModal();
      return;
    }
    if (modalOpen) return;
    sfx.unlock();

    if (e.code === 'KeyE' && !e.repeat) {
      handleInteract();
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      if (!e.repeat) tryJump();
      return;
    }
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
      if (gameReady) keys.add(e.code);
    }
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });

  window.addEventListener('blur', () => {
    keys.clear();
    drag = null;
    resetJoystickInput();
    if (!modalOpen) velocity.set(0, 0);
  });

  // ── Mouse / touch camera orbit on the canvas
  els.canvas.addEventListener('pointerdown', (e) => {
    if (modalOpen || !gameReady) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    try { els.canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    sfx.unlock();
  });

  els.canvas.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    camYaw -= dx * 0.0052;
    camPitch = clamp(camPitch + dy * 0.0042, 0.28, 1.2);
  });

  const endDrag = (e) => {
    if (drag && drag.id === e.pointerId) drag = null;
  };
  els.canvas.addEventListener('pointerup', endDrag);
  els.canvas.addEventListener('pointercancel', endDrag);
  els.canvas.addEventListener('lostpointercapture', endDrag);

  els.canvas.addEventListener('wheel', (e) => {
    if (modalOpen) return;
    e.preventDefault();
    camDist = clamp(camDist + e.deltaY * 0.0038, 6.0, 14.5);
  }, { passive: false });

  els.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // ── Touch controls
  els.joystick.addEventListener('pointerdown', (e) => {
    if (modalOpen || depositing) return;
    e.preventDefault();
    sfx.unlock();
    jo.active = true;
    jo.pointerId = e.pointerId;
    try { els.joystick.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    updateJoystickFromEvent(e);
  });
  els.joystick.addEventListener('pointermove', (e) => {
    if (!jo.active || jo.pointerId !== e.pointerId) return;
    e.preventDefault();
    updateJoystickFromEvent(e);
  });
  const endJoy = (e) => {
    if (jo.pointerId === e.pointerId) resetJoystickInput();
  };
  els.joystick.addEventListener('pointerup', endJoy);
  els.joystick.addEventListener('pointercancel', endJoy);
  els.joystick.addEventListener('lostpointercapture', endJoy);

  els.jumpBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    tryJump();
  });

  els.touchAction.addEventListener('click', (e) => {
    e.preventDefault();
    handleInteract();
  });

  // ── HUD buttons
  els.upgradeBtn.addEventListener('click', () => {
    sfx.unlock();
    openModal();
  });
  els.soundBtn.addEventListener('click', () => {
    sfx.unlock();
    toggleMute();
  });
  els.soundBtnTouch.addEventListener('click', () => {
    sfx.unlock();
    toggleMute();
  });

  // ── Upgrade modal
  els.modal.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    if (target.closest('[data-close-modal]')) {
      closeModal();
      return;
    }
    const buy = target.closest('[data-buy]');
    if (buy) buyUpgrade(buy.getAttribute('data-buy'));
  });

  els.resetBtn.addEventListener('click', () => {
    sfx.unlock();
    if (!resetArmed) {
      resetArmed = true;
      const token = ++resetToken;
      els.resetBtn.classList.add('confirm');
      els.resetBtn.querySelector('span').textContent = 'Kliknij ponownie';
      sfx.play('open');
      window.clearTimeout(resetArmTimer);
      resetArmTimer = window.setTimeout(() => {
        if (resetToken === token) disarmReset();
      }, 3200);
      return;
    }
    window.clearTimeout(resetArmTimer);
    resetGame();
  });

  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', () => window.setTimeout(handleResize, 120));

  window.addEventListener('pagehide', saveState);
  window.addEventListener('beforeunload', saveState);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveState();
  });
  // Okresowy autozapis na wypadek nagłego zamknięcia karty.
  window.setInterval(() => {
    if (gameReady && !modalOpen && !depositing) saveState();
  }, 8000);

  els.canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    world?.renderer.setAnimationLoop(null);
    els.errorText.textContent = 'Kontekst graficzny został utracony. Odśwież stronę, aby wrócić do gry.';
    showFatal(new Error('WebGL context lost'));
  });
}

let drag = null;

// ───────────────────────── Main loop & boot ─────────────────────────
const ready = { frames: 0, scheduled: false };

function hideLoader() {
  if (gameReady) return;
  gameReady = true;
  els.loader.classList.add('loader-done');
  document.body.dataset.ready = 'true';
  lastPromptKey = '';
  updatePromptForContext();
  // Krótka informacja po starcie (po zniknięciu ekranu ładowania).
  window.setTimeout(() => {
    if (!gameReady) return;
    toast(`Plecak: ${capacityOf(state)} szt. • Podejdź do kauciomatu, aby oddać opakowania!`, 'gold', 'bag', 4200);
    if (loadedSave.hasProgress) {
      window.setTimeout(() => {
        if (!gameReady) return;
        toast(`Wczytano postęp: ${formatMoney(state.money)} • plecak ${inv.length}/${capacityOf(state)}`, 'gold', 'check', 4200);
      }, 650);
    }
  }, 1500);
}

function showFatal(err) {
  console.error(err);
  gameReady = false;
  els.loader.classList.add('loader-done');
  els.errorScreen.classList.remove('hidden');
  document.body.dataset.ready = 'error';
}

function frame(now) {
  const dt = clockLast ? clamp((now - clockLast) / 1000, 0.001, 0.1) : 0.016;
  clockLast = now;
  simTime += dt;

  runTimers();

  if (gameReady) {
    updatePlayer(dt);
    updatePickupsAndTargets(dt);
    updateRobot(dt);
    updatePromptForContext();
    drawMinimap();
  }

  world.updateEnvironment(simTime, dt, {
    machineActive: nearTarget === 'machine' || depositing,
    kioskActive: nearTarget === 'kiosk',
  });
  updateEffects(dt);
  updateCamera(dt);
  world.renderer.render(world.scene, world.camera);

  if (!gameReady && !ready.scheduled) {
    ready.frames++;
    if (ready.frames >= 2) {
      ready.scheduled = true;
      window.setTimeout(hideLoader, 280);
    }
  }
}

function boot() {
  try {
    world = createWorld(els.canvas);
    sfx = new SoundFX(state.muted);
    refreshSoundUi();

    player = createPlayer(world.scene);
    player.rebuildPack(capacityOf(state), inv);
    player.root.position.set(playerPos.x, 0, playerPos.z);
    player.root.rotation.y = facing;

    robotModel = createRobot(world.scene);
    robotModel.setActive(false);

    pickups = new PickupManager(world.scene, world.spawnPoints, {
      activeCount: 46,
      world,
      avoid: { x: playerPos.x, z: playerPos.z, radius: 3.4 },
    });

    world.machine.setScreen({
      perItem: itemValueOf(state),
      status: 'idle',
      amount: 0,
      count: 0,
      lastTotal: 0,
    });

    bindEvents();
    handleResize();
    updateAllHud();
    if (robotSpeedOf(state) > 0) activateRobot();
    resetCameraTarget();
    world.updateEnvironment(0, 0.016, {});
    player.update(0.016, 0, {});
    drawMinimap();
    world.renderer.render(world.scene, world.camera);

    clockLast = 0;
    world.renderer.setAnimationLoop(frame);

    // Small debug/automation hook — useful for smoke tests and screenshots.
    window.__kauca = {
      get ready() { return gameReady; },
      snapshot() {
        return {
          ready: gameReady,
          money: state.money,
          upgrades: { ...state.upgrades },
          stats: { ...state.stats },
          muted: state.muted,
          inventory: inv.slice(),
          capacity: capacityOf(state),
          itemValue: itemValueOf(state),
          pickupRadius: pickupRadiusOf(state),
          speed: speedOf(state),
          nearTarget,
          depositing,
          modalOpen,
          player: { x: Number(playerPos.x.toFixed(2)), z: Number(playerPos.z.toFixed(2)), y: Number(playerY.toFixed(2)) },
          camera: { yaw: Number(camYaw.toFixed(2)), pitch: Number(camPitch.toFixed(2)), dist: Number(camDist.toFixed(2)) },
          restocked: pickups.restocked,
          pendingRespawns: pickups.pending.length,
          spawnPoints: pickups.spawnPoints.length,
          goldenPickups: pickups.slots.filter((s) => s.active && s.golden).length,
          robot: {
            active: robotActive,
            level: state.upgrades.robot,
            x: Number(robotPos.x.toFixed(2)),
            z: Number(robotPos.z.toFixed(2)),
            cargo: robotCargo.length,
            capacity: robotCapacityOf(state),
            unloading: robotUnloading,
          },
          activePickups: pickups.slots.filter((s) => s.active).map((s) => ({
            type: s.type, golden: s.golden, x: Number(s.root.position.x.toFixed(2)), z: Number(s.root.position.z.toFixed(2)),
          })),
        };
      },
      teleport(x, z) {
        playerPos.set(x, 0, z);
        world.resolveCollisions(playerPos, PLAYER_RADIUS);
        velocity.set(0, 0);
        playerY = 0;
        playerVelY = 0;
        grounded = true;
        resetCameraTarget();
      },
      interact() { handleInteract(); },
      openUpgrades() { openModal(); },
      closeUpgrades() { closeModal(); },
      setCamera(yaw, pitch = camPitch, dist = camDist) {
        camYaw = yaw;
        camPitch = clamp(pitch, 0.28, 1.2);
        camDist = clamp(dist, 6.0, 14.5);
        updateCamera(0.016, true);
      },
      renderInfo() {
        const info = world?.renderer.info;
        if (!info) return null;
        return {
          calls: info.render.calls,
          triangles: info.render.triangles,
          geometries: info.memory.geometries,
          textures: info.memory.textures,
        };
      },
      refreshState() {
        const saved = readSave();
        state = saved.state;
        inv.length = 0;
        inv.push(...saved.inventory);
        player?.rebuildPack(capacityOf(state), inv);
        updateAllHud();
      },
    };
  } catch (err) {
    showFatal(err);
  }
}

boot();
