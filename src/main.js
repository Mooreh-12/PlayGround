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
import { createPlayer } from './player.js';
import { PickupManager } from './pickups.js';
import { SoundFX } from './audio.js';
import { createPackagingMesh } from './items.js';
import {
  SAVE_KEY, UPGRADES, UPGRADE_BY_ID, defaultState, formatMoney, formatGrosze,
  plural, capacityOf, itemValueOf, pickupRadiusOf, speedOf, maxLevel, PLAYER_RADIUS,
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
};

const UPGRADE_ICON = { backpack: 'bag', shoes: 'bolt', magnet: 'magnet', premium: 'coin' };
const mobileQuery = window.matchMedia('(max-width: 820px)');

// ───────────────────────── Persistent state ─────────────────────────
function loadState() {
  const base = defaultState();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return base;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return base;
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
    base.muted = Boolean(data.muted);
  } catch {
    return defaultState();
  }
  return base;
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    /* private mode or full storage — the game still works for this session */
  }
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

function showSummary(count, total) {
  els.summaryItems.textContent = `${count} ${pluralize(count, 'opakowanie', 'opakowania', 'opakowań')}`;
  els.summaryAmount.textContent = `+${formatMoney(total)}`;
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
      const total = n * itemValueOf(state);
      setPrompt(
        `machine-${n}-${itemValueOf(state)}`,
        'prompt-action',
        `<kbd>E</kbd><span>Oddaj <b>${n}</b> ${pluralize(n, 'opakowanie', 'opakowania', 'opakowań')} <span class="prompt-money">+${formatMoney(total)}</span></span>`,
      );
      setTouchAction(`machine-${n}-${itemValueOf(state)}`, 'action-machine', 'ODDAJ', `+${formatMoney(total)}`);
    } else {
      setPrompt('machine-empty', 'prompt-idle', '<span class="prompt-icons"><svg><use href="#i-recycle"/></svg></span><span>Kauciomat czeka — najpierw zbierz butelki i puszki</span>');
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
    `${promptHtmlIconsBottleCan()}<span>Zbieraj butelki i puszki — podejdź bliżej, aby je zgarnąć</span>`,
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
    <span class="stat-chip"><svg><use href="#i-bag"/></svg>Rekord plecaka: <b>${state.stats.bestBag}</b></span>`;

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

const inv = [];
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

function spawnFlyer(type) {
  if (!sparkGeometry) sparkGeometry = new THREE.OctahedronGeometry(1, 0);
  const mesh = createPackagingMesh(type, 0.7);
  const start = new THREE.Vector3(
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
  const total = totalCount * perItem;

  // Turn the character towards the kauciomat.
  facing = Math.atan2(MACHINE_POS.x - playerPos.x, MACHINE_POS.z - playerPos.z);

  sfx.unlock();
  sfx.play('machine-start');
  world.machine.pulse = 1.2;
  world.machine.setScreen({ perItem, status: 'busy', amount: 0, count: 0, lastTotal: 0 });
  lastPromptKey = '';
  updatePromptForContext();

  items.forEach((type, i) => {
    schedule(0.28 + i * 0.34, () => {
      if (!depositing) return;
      const removed = inv.pop() || type;
      spawnFlyer(removed);
      sfx.play('clink');
      world.machine.pulse = Math.max(world.machine.pulse, 0.8);
      const count = i + 1;
      const amount = count * perItem;
      world.machine.setScreen({ perItem, status: 'busy', amount, count, lastTotal: 0 });
      player.setBag(inv, -1);
      updateBagHud();
    });
  });

  schedule(0.5 + totalCount * 0.34 + 0.32, () => finishDeposit(items, total, perItem));
}

function finishDeposit(items, total, perItem) {
  if (!depositing) return;
  const count = items.length;
  let bottles = 0;
  let cans = 0;
  for (const type of items) {
    if (type === 'bottle') bottles++;
    else cans++;
  }
  inv.length = 0;
  depositing = false;

  state.money += total;
  state.stats.earned += total;
  state.stats.deposited += count;
  state.stats.bottles += bottles;
  state.stats.cans += cans;
  state.stats.bestBag = Math.max(state.stats.bestBag || 0, count);

  world.machine.setScreen({ perItem, status: 'paid', amount: total, count, lastTotal: total });
  world.machine.pulse = 1.5;
  machinePaidUntil = simTime + 4.6;
  fullWarnCooldown = simTime + 1.2;

  player.setBag([], -1);
  player.rebuildPack(capacityOf(state), []);
  updateAllHud(true);
  saveState();

  sfx.play('coin');
  burstCoins(total);
  showSummary(count, total);
  addFloatingText(new THREE.Vector3(MACHINE_POS.x, 6.9, MACHINE_POS.z + 0.9), `+${formatMoney(total)}`, 'money');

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
    inv.push(got.type);
    state.stats.collected++;
    player.setBag(inv, inv.length - 1);
    sfx.play(got.type === 'bottle' ? 'pickup-bottle' : 'pickup-can');
    burstSparks(got.position.clone().setY(1.15), got.type === 'bottle' ? 0x4ad3ff : 0xff9a5a, 6, 2.8);
    addFloatingText(
      got.position.clone().setY(2.25),
      got.type === 'bottle' ? '+1 butelka' : '+1 puszka',
      `item-${got.type}`,
    );
    collectedAny = true;
  }

  if (collectedAny) {
    updateBagHud();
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
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveState();
  });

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
    toast(`Plecak: ${capacityOf(state)} szt. • Butelki i puszki odnawiają się same!`, 'gold', 'bag', 4200);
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
    updatePromptForContext();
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
    player.rebuildPack(capacityOf(state), []);
    player.root.position.set(playerPos.x, 0, playerPos.z);
    player.root.rotation.y = facing;

    pickups = new PickupManager(world.scene, world.spawnPoints, {
      activeCount: 30,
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
    resetCameraTarget();
    world.updateEnvironment(0, 0.016, {});
    player.update(0.016, 0, {});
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
          activePickups: pickups.slots.filter((s) => s.active).map((s) => ({
            type: s.type, x: Number(s.root.position.x.toFixed(2)), z: Number(s.root.position.z.toFixed(2)),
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
      refreshState() {
        state = loadState();
      },
    };
  } catch (err) {
    showFatal(err);
  }
}

boot();
