// ---------------------------------------------------------------------------
// Kroniki Aetherii — główny entrypoint gry (Three.js + Web Audio + UI)
// ---------------------------------------------------------------------------
import '@fontsource/cinzel/600.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/cinzel/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './style.css';

import * as THREE from 'three';
import {
  CLASSES, SKILLS, ITEMS, QUESTS, TITLES, NPCS,
  TIME_PRESETS, WEATHER_PRESETS, DEFAULT_WORLD_SETTINGS, BOT_CHAT, BOT_REPLIES,
  MAX_LEVEL, xpToNext, clamp, fmt, zoneAt,
} from './data.js';
import {
  SAVE_KEY, createNewState, normalizeState, computeStats, clampVitals, addItem, grantXp,
  countItem, questStatus, progressQuests, completeQuest as completeQuestState, itemDef,
} from './game/state.js';
import { createWorld } from './game/world.js';
import { groundHeight, isWalkable, isOnDock, WATER_Y } from './game/terrain.js';
import { buildWorldMapCanvas } from './game/mapview.js';
import { createHeroModel } from './game/models/index.js';
import { createUI } from './game/ui.js';
import { createFX } from './game/fx.js';
import { createEntities } from './game/entities.js';
import { createModals } from './game/modals.js';
import { createCombat } from './game/combat.js';
import { createFishing } from './game/fishing.js';
import { sound } from './audio.js';
import { $, esc, icon, refresh, toast, announce } from './game/dom.js';
import {
  accountSaveKey, createGuestProfile, GUEST_SAVE_KEY, isValidNick, listAccounts,
  loginAccount, readLastNick, registerAccount, rememberNick,
} from './game/accounts.js';

const WORLD_SETTINGS_KEY = 'kroniki-aetherii-world-v1';
const TAU = Math.PI * 2;

// ===========================================================================
// Stan gry
// ===========================================================================
const canvas = $('#game-canvas');
const startScreen = $('#start-screen');
const loadingScreen = $('#loading-screen');
const hud = $('#hud');
const nickInput = $('#nick-input');
const classCardsEl = $('#class-cards');
const classDetailEl = $('#class-detail');
const startSummaryEl = $('#start-summary');
const btnStart = $('#btn-start');
const btnStartLabel = $('#btn-start-label');
const btnDeleteSave = $('#btn-delete-save');
const adminHint = $('#admin-hint');
const btnSound = $('#btn-sound');
const authScreen = $('#auth-screen');
const authForm = $('#auth-form');
const authNick = $('#auth-nick');
const authPassword = $('#auth-password');
const authConfirm = $('#auth-confirm');
const authConfirmField = $('#auth-confirm-field');
const authMsg = $('#auth-msg');
const authTitle = $('#auth-title');
const authSubtitle = $('#auth-subtitle');
const authSubmitLabel = $('#auth-submit-label');
const authEye = $('#auth-eye');
const authGuest = $('#auth-guest');
const authAccounts = $('#auth-accounts');
const authAccountChips = $('#auth-account-chips');
const startAccountEl = $('#start-account');
const startAccountNick = $('#start-account-nick');
const btnAccountLogout = $('#btn-account-logout');
const startNote = $('#start-note');

const game = {
  active: false,
  state: null,
  player: null,
  lowQuality: false,
  modalOpen: false,
  xpNeed: 100,
  buffs: { warcry: 0, slowT: 0 },
  cooldowns: [0, 0, 0, 0],
  basicCd: 0,
  basicAnimT: 0,
  target: null,
  approachTarget: null,
  moveTarget: null,
  pendingTalk: null,
  autoAttack: false,
  attackHeld: false,
  interact: null,
  interactFn: null,
  deathPending: false,
  deathT: 0,
  worldSettings: { ...DEFAULT_WORLD_SETTINGS },
  adminLogEntries: [],
  timers: [],
  keys: new Set(),
  attackTimer: 0,
  targetRing: null,
  entities: null,
  world: null,
  scene: null,
  camera: null,
  renderer: null,
  fx: null,
  ui: null,
  modals: null,
  combat: null,
  fishing: null,
  mapCanvas: null,
  after(a, b) { return scheduleTimer(game, a, b); },
};

// ===========================================================================
// Zapis / odczyt
// ===========================================================================
function safeStorage(fn, fallback = null) {
  try { return fn(); } catch { return fallback; }
}

let currentAccount = null;

function activeSaveKey() {
  if (!currentAccount) return SAVE_KEY;
  return currentAccount.guest ? GUEST_SAVE_KEY : accountSaveKey(currentAccount.nick);
}

function loadSave() {
  return safeStorage(() => {
    const raw = localStorage.getItem(activeSaveKey());
    if (!raw) return null;
    return normalizeState(JSON.parse(raw));
  }, null);
}

function loadWorldSettings() {
  const raw = safeStorage(() => JSON.parse(localStorage.getItem(WORLD_SETTINGS_KEY) || 'null'), null);
  const ws = { ...DEFAULT_WORLD_SETTINGS };
  if (raw && typeof raw === 'object') {
    if (TIME_PRESETS[raw.time]) ws.time = raw.time;
    if (WEATHER_PRESETS[raw.weather]) ws.weather = raw.weather;
    for (const k of ['xpMult', 'goldMult', 'dropMult']) {
      if (Number.isFinite(Number(raw[k]))) ws[k] = clamp(Number(raw[k]), 0.5, 10);
    }
    ws.maintenance = !!raw.maintenance;
    ws.chatLocked = !!raw.chatLocked;
  }
  return ws;
}

function saveWorldSettings() {
  safeStorage(() => localStorage.setItem(WORLD_SETTINGS_KEY, JSON.stringify(game.worldSettings)));
}

let lastSaveAt = 0;
function saveGame(silent = false) {
  const s = game.state;
  if (!s) return;
  if (game.player) {
    s.pos = { x: game.player.x, z: game.player.z, facing: game.player.facing };
  }
  s.savedAt = Date.now();
  safeStorage(() => localStorage.setItem(activeSaveKey(), JSON.stringify(s)));
  lastSaveAt = performance.now();
  savedState = normalizeState(JSON.parse(JSON.stringify(s)));
  if (!silent) { /* cichy autozapis */ }
}

function deleteSave() {
  safeStorage(() => localStorage.removeItem(activeSaveKey()));
  savedState = null;
  toast({ title: 'Zapis usunięty', sub: 'Możesz rozpocząć nową przygodę.', type: 'info', icon: 'trash-2' });
}

// ===========================================================================
// Timery logiczne (działają tylko w aktywnej sesji)
// ===========================================================================
function scheduleTimer(g, delay, fn) {
  const t = { t: delay, fn, cancelled: false };
  g.timers.push(t);
  return t;
}

function updateTimers(dt) {
  const list = game.timers;
  for (let i = list.length - 1; i >= 0; i--) {
    const t = list[i];
    if (t.cancelled) { list.splice(i, 1); continue; }
    t.t -= dt;
    if (t.t <= 0) {
      list.splice(i, 1);
      try { t.fn(); } catch (err) { console.warn('timer', err); }
    }
  }
}

function clearTimers() {
  for (const t of game.timers) t.cancelled = true;
  game.timers.length = 0;
}

// ===========================================================================
// Renderer, scena, świat
// ===========================================================================
let savedState = loadSave();
game.xpNeed = savedState ? xpToNext(savedState.level) : 100;
game.lowQuality = savedState?.settings?.quality === 'low';

function initEngine() {
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: !game.lowQuality, powerPreference: 'high-performance',
    alpha: false, stencil: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, game.lowQuality ? 1 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = game.lowQuality ? THREE.BasicShadowMap : THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.domElement.style.touchAction = 'none';

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#7ab4ef');

  const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.12, 460);
  camera.position.set(0, 11, 42);
  camera.lookAt(0, 3, 20);

  game.renderer = renderer;
  game.scene = scene;
  game.camera = camera;

  game.world = createWorld(scene, renderer);
  game.worldSettings = loadWorldSettings();
  game.world.applyTime(game.worldSettings.time);
  game.world.applyWeather(game.worldSettings.weather);
  game.mapCanvas = buildWorldMapCanvas();

  // pierścień celu
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xffcf6e, transparent: true, opacity: 0.82, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.0, 40), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  ring.renderOrder = 5;
  scene.add(ring);
  game.targetRing = ring;

  // moduły
  game.fx = createFX(game);
  game.ui = createUI(game);
  game.modals = createModals(game);
  game.combat = createCombat(game);
  game.fishing = createFishing(game);
  game.lowQuality = savedState?.settings?.quality === 'low';

  game.entities = createEntities(game);
  bindStartScreen();
  bindGlobalUI();
  bindInput();
  game.ui.initChat();
  game.ui.setMetaOnline(1 + game.entities.bots.filter((b) => b.online).length);

  window.addEventListener('resize', onResize);
  onResize();
}

function onResize() {
  if (game.renderer && game.camera) {
    const w = window.innerWidth, h = window.innerHeight;
    game.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, game.lowQuality ? 1 : 1.75));
    game.renderer.setSize(w, h);
    game.camera.aspect = w / Math.max(1, h);
    game.camera.updateProjectionMatrix();
  }
  updateOrientationHint();
}

// ===========================================================================
// Podpowiedź obrotu telefonu (gra w poziomie na urządzeniach dotykowych)
// ===========================================================================
let rotateHintDismissed = false;

function updateOrientationHint() {
  const hint = $('#rotate-hint');
  if (!hint) return;
  const portrait = window.innerHeight > window.innerWidth;
  const touch = document.body.classList.contains('mobile-ui');
  const show = touch && portrait && !rotateHintDismissed && !game.active;
  hint.classList.toggle('hidden', !show);
  if (show) refreshIconsSafe(hint);
}

function syncCameraMatrices() {
  game.camera.updateMatrixWorld();
  game.camera.matrixWorldInverse.copy(game.camera.matrixWorld).invert();
}

// ===========================================================================
// Ekran startowy
// ===========================================================================
let selectedCls = 'warrior';
let useSaved = false;
let lastNick = readLastNick() || '';

function effectiveClass() {
  return useSaved && savedState ? savedState.cls : selectedCls;
}

function validNick(nick) {
  return isValidNick(nick);
}

function bindStartScreen() {
  nickInput?.addEventListener('input', () => {
    const nick = (nickInput.value || '').trim();
    if (savedState && nick.toLowerCase() === savedState.nick.toLowerCase()) {
      useSaved = true;
      selectedCls = savedState.cls;
    } else {
      useSaved = false;
    }
    updateStartUI();
  });
  nickInput?.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') { ev.preventDefault(); tryStart(); }
    ev.stopPropagation();
  });
  classCardsEl?.addEventListener('click', (ev) => {
    const card = ev.target.closest('[data-class]');
    if (!card) return;
    const id = card.dataset.class;
    if (!CLASSES[id]) return;
    selectedCls = id;
    useSaved = !!savedState && (nickInput.value || '').trim().toLowerCase() === savedState.nick.toLowerCase() && savedState.cls === id;
    sound.ui();
    updateStartUI();
  });
  startSummaryEl?.addEventListener('click', (ev) => {
    if (ev.target.closest('#btn-load-save') && savedState) {
      useSaved = true;
      selectedCls = savedState.cls;
      if (nickInput) nickInput.value = savedState.nick;
      sound.ui();
      updateStartUI();
    }
  });
  btnStart?.addEventListener('click', () => tryStart());
  btnDeleteSave?.addEventListener('click', () => {
    const ok = window.confirm('Usunąć zapis i zacząć od nowa? Tej operacji nie można cofnąć.');
    if (!ok) return;
    deleteSave();
    useSaved = false;
    savedState = null;
    renderStart();
  });
}

// ===========================================================================
// Logowanie i rejestracja (lokalne konta offline)
// ===========================================================================
let authMode = 'login';

function setAuthMessage(text = '', ok = false) {
  if (!authMsg) return;
  if (!text) {
    authMsg.className = 'auth-msg hidden';
    authMsg.textContent = '';
    return;
  }
  authMsg.className = `auth-msg${ok ? ' ok' : ''}`;
  authMsg.textContent = text;
}

function renderAuthAccounts() {
  const accounts = listAccounts();
  if (!authAccounts || !authAccountChips) return;
  if (!accounts.length) {
    authAccounts.classList.add('hidden');
    authAccountChips.innerHTML = '';
    return;
  }
  authAccounts.classList.remove('hidden');
  authAccountChips.innerHTML = accounts.slice(0, 5).map((a) =>
    `<button type="button" class="auth-account-chip" data-account-nick="${esc(a.nick)}">${icon('user-round')} ${esc(a.nick)}</button>`).join('');
  refreshIconsSafe(authAccountChips);
}

function setAuthMode(mode, opts = {}) {
  authMode = mode === 'register' ? 'register' : 'login';
  const isRegister = authMode === 'register';
  authScreen?.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    const active = tab.dataset.authTab === authMode;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  authConfirmField?.classList.toggle('hidden', !isRegister);
  if (authTitle) authTitle.textContent = isRegister ? 'Utwórz konto gracza' : 'Logowanie do świata';
  if (authSubtitle) authSubtitle.textContent = isRegister ? 'Zarejestruj się i stwórz swojego bohatera' : 'Zaloguj się na swoje konto gracza';
  if (authSubmitLabel) authSubmitLabel.textContent = isRegister ? 'Utwórz konto i kontynuuj' : 'Zaloguj się do gry';
  setAuthMessage('');
  if (authPassword) authPassword.type = 'password';
  if (authEye) {
    authEye.innerHTML = icon('eye');
    authEye.setAttribute('aria-label', 'Pokaż hasło');
    refreshIconsSafe(authEye);
  }
  if (opts.nick !== undefined && authNick) authNick.value = opts.nick;
  renderAuthAccounts();
}

function showAuthScreen(prefillNick = '') {
  currentAccount = null;
  savedState = null;
  useSaved = false;
  if (nickInput) {
    nickInput.readOnly = false;
    nickInput.value = '';
  }
  document.body.classList.add('auth-locked');
  startScreen?.classList.add('hidden');
  authScreen?.classList.remove('hidden');
  const accounts = listAccounts();
  const last = prefillNick || readLastNick() || accounts[0]?.nick || '';
  setAuthMode(accounts.length ? 'login' : 'register', { nick: last });
  refreshIconsSafe(authScreen);
  updateOrientationHint();
}

function migrateLegacySave(account) {
  if (!account || account.guest) return;
  try {
    const key = accountSaveKey(account.nick);
    if (localStorage.getItem(key)) return;
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const legacy = normalizeState(JSON.parse(raw));
    if (legacy && legacy.nick && legacy.nick.toLowerCase() === account.nick.toLowerCase()) {
      localStorage.setItem(key, raw);
    }
  } catch { /* brak dostępu do localStorage */ }
}

function enterAccount(account) {
  if (!account) return;
  currentAccount = account;
  rememberNick(account.nick);
  lastNick = account.nick;
  migrateLegacySave(account);
  authScreen?.classList.add('hidden');
  document.body.classList.remove('auth-locked');
  startScreen?.classList.remove('hidden', 'closing');
  if (nickInput) {
    nickInput.readOnly = true;
    nickInput.value = account.nick;
  }
  sound.unlock();
  sound.ui();
  renderStart();
  refreshIconsSafe(startScreen);
  updateOrientationHint();
  toast({
    title: account.guest ? 'Wejście jako gość' : `Witaj, ${account.nick}!`,
    sub: account.guest ? 'Grasz na osobnym profilu gościa — zapis działa lokalnie.' : 'Wybierz klasę bohatera i rozpocznij przygodę w Aetherii.',
    type: 'info', icon: account.admin ? 'shield-check' : 'user-check', duration: 2800,
  });
}

function handleAuthSubmit(ev) {
  ev.preventDefault();
  const nick = (authNick?.value || '').trim();
  const pass = authPassword?.value || '';
  if (authMode === 'register') {
    const confirm = authConfirm?.value || '';
    if (pass !== confirm) {
      setAuthMessage('Hasła nie są identyczne. Wpisz to samo hasło ponownie.');
      sound.error();
      authConfirm?.focus();
      return;
    }
    const res = registerAccount(nick, pass);
    if (!res.ok) {
      setAuthMessage(res.error);
      sound.error();
      return;
    }
    enterAccount(res.account);
    return;
  }
  const res = loginAccount(nick, pass);
  if (!res.ok) {
    setAuthMessage(res.error);
    sound.error();
    if (!(authNick?.value || '').trim()) authNick?.focus(); else authPassword?.focus();
    return;
  }
  enterAccount(res.account);
}

function bindAuthScreen() {
  authScreen?.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.authTab;
      if (mode === authMode) return;
      sound.ui();
      setAuthMode(mode);
      authPassword?.focus();
    });
  });
  authForm?.addEventListener('submit', handleAuthSubmit);
  [authNick, authPassword, authConfirm].forEach((inp) => {
    inp?.addEventListener('input', () => { if (authMsg && !authMsg.classList.contains('hidden')) setAuthMessage(''); });
  });
  authEye?.addEventListener('click', () => {
    if (!authPassword) return;
    const show = authPassword.type === 'password';
    authPassword.type = show ? 'text' : 'password';
    authEye.innerHTML = icon(show ? 'eye-off' : 'eye');
    authEye.setAttribute('aria-label', show ? 'Ukryj hasło' : 'Pokaż hasło');
    refreshIconsSafe(authEye);
  });
  authAccountChips?.addEventListener('click', (ev) => {
    const chip = ev.target.closest('[data-account-nick]');
    if (!chip || !authNick) return;
    authNick.value = chip.dataset.accountNick || '';
    setAuthMessage('');
    authPassword?.focus();
  });
  authGuest?.addEventListener('click', () => {
    enterAccount(createGuestProfile());
  });
  btnAccountLogout?.addEventListener('click', () => {
    if (game.active) return;
    const nick = currentAccount?.nick || '';
    showAuthScreen(nick);
  });
}

function renderStart() {
  savedState = loadSave();
  useSaved = false;
  if (currentAccount) {
    lastNick = currentAccount.nick;
    if (nickInput) {
      nickInput.value = currentAccount.nick;
      nickInput.readOnly = true;
    }
  } else if (nickInput) {
    nickInput.readOnly = false;
    if (!nickInput.value) nickInput.value = lastNick || '';
  }
  if (savedState) {
    selectedCls = savedState.cls;
    lastNick = savedState.nick;
    useSaved = true;
  } else if (!CLASSES[selectedCls]) {
    selectedCls = 'warrior';
  }
  if (nickInput && !nickInput.value) nickInput.value = lastNick || '';
  if (savedState && !currentAccount) {
    // jeśli zapisany nick jest inny niż wpisany, nie kontynuuj automatycznie
    useSaved = (nickInput?.value || '').trim().toLowerCase() === savedState.nick.toLowerCase();
  }
  if (startAccountEl) startAccountEl.classList.toggle('hidden', !currentAccount);
  if (startAccountNick) startAccountNick.textContent = currentAccount ? `${currentAccount.nick}${currentAccount.guest ? ' (gość)' : ''}` : '—';
  updateStartUI();
}

function classCardHtml(c, active) {
  return `<button type="button" class="class-card ${active ? 'active' : ''}" data-class="${c.id}" style="--cc:${c.color}" aria-pressed="${active}">
    <span class="cc-icon">${icon(c.icon)}</span>
    <span class="cc-body">
      <span class="cc-name">${esc(c.name)}</span>
      <span class="cc-role">${esc(c.role)}</span>
    </span>
    <span class="cc-meta">
      <span class="cc-tag">${fmt(c.base.hp)} HP</span>
      <span class="cc-tag">${esc(c.basicName)}</span>
    </span>
  </button>`;
}

function classDetailHtml(c) {
  const skills = SKILLS[c.id] || [];
  const statRows = [
    ['Zdrowie', c.base.hp, 260],
    ['Mana', c.base.mp, 130],
    ['Atak', c.base.atk, 26],
    ['Obrona', c.base.def, 12],
    ['Szybkość', c.base.speed, 9],
    ['Zasięg', c.base.range, 20],
  ];
  return `<div class="cd-head">
      <div class="cd-tagline" style="--cc:${c.color}">„${esc(c.tagline)}”</div>
      <p class="cd-desc">${esc(c.desc)}</p>
    </div>
    <div class="cd-columns">
      <div class="cd-stats">
        ${statRows.map(([label, val, max]) => `<div class="cd-stat"><span>${label}</span><div class="cd-stat-bar"><i style="width:${clamp((val / max) * 100, 6, 100).toFixed(0)}%;--cc:${c.color}"></i></div><b>${typeof val === 'number' && !Number.isInteger(val) ? val.toFixed(1) : val}</b></div>`).join('')}
      </div>
      <div class="cd-skills">
        ${skills.map((sk) => `<div class="cd-skill"><span class="cd-skill-icon" style="--sc:${sk.color}">${icon(sk.icon)}</span><div class="cd-skill-body"><strong>${esc(sk.name)}</strong><span>${esc(sk.short || '')} · poziom ${sk.unlock}</span></div></div>`).join('')}
      </div>
    </div>`;
}

function startSummaryHtml(c, nick, saved) {
  const cls = CLASSES[c.id];
  const savedNote = saved
    ? `<div class="sum-save">${icon('download')} Kontynuujesz zapis: <b>${esc(saved.nick)}</b> · ${esc(CLASSES[saved.cls]?.name || '')} · poziom ${saved.level} · ${fmt(saved.gold)} zł</div>`
    : (savedState && !saved
      ? `<button type="button" class="btn ghost small" id="btn-load-save">${icon('download')} Wczytaj zapis: ${esc(savedState.nick)} (poz. ${savedState.level})</button>`
      : '');
  return `<div class="sum-hero" style="--cc:${c.color}">
      <div class="sum-sigil">${icon(c.icon)}</div>
      <div>
        <div class="sum-name">${esc(nick || 'Bezimienny')}</div>
        <div class="sum-role">${esc(c.name)} · ${esc(c.role)}</div>
      </div>
    </div>
    <div class="sum-quote" style="--cc:${c.color}">„${esc(c.tagline)}”</div>
    <div class="sum-list">
      <div class="sum-item">${icon('swords')} ${esc(c.basicName)} — atak podstawowy</div>
      <div class="sum-item">${icon('sparkles')} ${(SKILLS[c.id] || []).length} umiejętności klasowe</div>
      <div class="sum-item">${icon('map')} 8 stref otwartego świata Aetherii</div>
      <div class="sum-item">${icon('scroll-text')} 15 zadań, w tym finał z Vorthraxem</div>
      <div class="sum-item">${icon('fish')} Rybołówstwo, kuźnia i zioła</div>
    </div>
    ${savedNote}`;
}

function updateStartUI() {
  const clsId = effectiveClass();
  const c = CLASSES[clsId] || CLASSES.warrior;
  const nick = (nickInput?.value || '').trim() || 'Wędrowiec';
  const saved = !!(useSaved && savedState);

  if (classCardsEl) {
    classCardsEl.innerHTML = Object.values(CLASSES).map((cc) => classCardHtml(cc, cc.id === clsId)).join('');
    refresh(classCardsEl);
  }
  if (classDetailEl) {
    classDetailEl.innerHTML = classDetailHtml(c);
    classDetailEl.style.setProperty('--cc', c.color);
    refresh(classDetailEl);
  }
  if (startSummaryEl) {
    startSummaryEl.innerHTML = startSummaryHtml(c, nick, saved);
    refresh(startSummaryEl);
  }
  if (btnStartLabel) btnStartLabel.textContent = saved ? 'Kontynuuj przygodę' : 'Rozpocznij przygodę';
  if (btnDeleteSave) btnDeleteSave.classList.toggle('hidden', !savedState);
  if (adminHint) {
    const isAdmin = nick === 'Kuba';
    adminHint.classList.toggle('unlocked', isAdmin);
    adminHint.innerHTML = isAdmin
      ? `${icon('shield-check')} Panel administratora odblokowany dla nicku <b>Kuba</b> (klawisz F8).`
      : `${icon('shield-check')} Nick <b>Kuba</b> odblokowuje panel administratora (F8).`;
    refresh(adminHint);
  }
}

function tryStart() {
  const nick = (nickInput?.value || '').trim();
  if (!validNick(nick)) {
    toast({ title: 'Nieprawidłowy nick', sub: 'Użyj 2–16 liter, cyfr, spacji, myślników lub podkreśleń.', type: 'error', icon: 'circle-alert' });
    nickInput?.focus();
    sound.error();
    return;
  }
  lastNick = nick;
  sound.unlock();
  sound.ui();
  const saved = !!(useSaved && savedState && savedState.nick.toLowerCase() === nick.toLowerCase());
  const state = saved ? savedState : createNewState(nick, selectedCls);
  startGame(state);
}

// ===========================================================================
// Start / logout gry
// ===========================================================================
function applyAudioSettings() {
  const s = game.state || savedState;
  if (!s) return;
  const set = s.settings || {};
  sound.volume = clamp(Number(set.volume ?? 0.24), 0, 1);
  sound.setEnabled(!!set.sound);
  if (btnSound) {
    btnSound.innerHTML = icon(set.sound ? 'volume-2' : 'volume-x');
    refresh(btnSound);
    btnSound.classList.toggle('muted', !set.sound);
  }
}

function startGame(state) {
  if (!state) return;
  clearTimers();
  game.state = state;
  game.state.settings = { sound: true, volume: 0.24, labels: true, quality: 'high', ...(game.state.settings || {}) };
  game.xpNeed = xpToNext(game.state.level);
  game.target = null;
  game.approachTarget = null;
  game.moveTarget = null;
  game.pendingTalk = null;
  game.autoAttack = false;
  game.attackHeld = false;
  game.deathPending = false;
  game.deathT = 0;
  game.basicCd = 0;
  game.cooldowns = [0, 0, 0, 0];
  game.buffs = { warcry: 0, slowT: 0 };
  game.keys.clear();
  game.interact = null;
  game.interactFn = null;

  // pozycja startowa
  const c = CLASSES[game.state.cls] || CLASSES.warrior;
  const startX = Number.isFinite(game.state.pos?.x) ? game.state.pos.x : 0;
  const startZ = Number.isFinite(game.state.pos?.z) ? game.state.pos.z : 23.5;
  const px = isWalkable(startX, startZ) ? startX : 0;
  const pz = isWalkable(startX, startZ) ? startZ : 23.5;

  // bohater
  let model;
  try {
    model = createHeroModel({ cls: game.state.cls, seed: 7, low: game.lowQuality });
  } catch (err) {
    console.warn('hero model', err);
    model = createHeroModel({ cls: 'warrior', seed: 7, low: game.lowQuality });
  }
  model.root.position.set(px, groundHeight(px, pz), pz);
  const facing = Number.isFinite(game.state.pos?.facing) ? game.state.pos.facing : Math.PI;
  model.root.rotation.y = facing;
  game.scene.add(model.root);

  game.player = {
    x: px, z: pz, y: groundHeight(px, pz), facing, model, alive: true, movingAuto: false,
  };
  game.state.pos = { x: px, z: pz, facing };
  model.setPlus(game.state.equipment?.weapon?.plus || 0);

  const st = computeStats(game.state);
  game.state.hp = clamp(game.state.hp, 1, st.maxHp);
  game.state.mp = clamp(game.state.mp, 0, st.maxMp);

  // kamera
  cam.yaw = 0; cam.pitch = 0.34; cam.dist = 10.5;
  cam.target.set(px, game.player.y + 1.65, pz);
  snapCamera();

  // UI
  startScreen?.classList.add('closing');
  window.setTimeout(() => { if (game.active) startScreen?.classList.add('hidden'); }, 460);
  hud?.classList.remove('hidden');
  document.body.classList.add('playing');
  document.body.classList.remove('chat-open', 'modal-open');

  game.ui.buildActionBars();
  game.ui.resetChatForNewGame();
  seedBotChat();
  game.ui.applyChatLock();
  game.ui.setMetaOnline(1 + game.entities.bots.filter((b) => b.online).length);
  game.ui.refreshHud();
  game.ui.updateMinimap(true);

  game.active = true;
  applyAudioSettings();
  game.onStatsChanged();
  refreshIconsSafe(hud);

  const zone = zoneAt(px, pz);
  game.uiZoneName = zone.name;
  updateOrientationHint();
  announce({ title: zone.name, sub: zone.sub, duration: 2800 });
  toast({
    title: `Witaj, ${game.state.nick}!`,
    sub: `${c.name} · poziom ${game.state.level} — twoja przygoda w Aetherii się zaczyna.`,
    type: 'epic', icon: c.icon, duration: 4200,
  });
  if (game.state.nick === 'Kuba') {
    toast({ title: 'Panel administratora aktywny', sub: 'Naciśnij F8, aby zarządzać światem.', type: 'info', icon: 'shield-check', duration: 4200 });
  }
  saveGame(true);
}

function logout() {
  if (!game.active) return;
  saveGame(true);
  game.active = false;
  game.fishing?.cancel?.();
  game.modals?.close?.(true);
  clearTimers();
  game.keys.clear();
  game.attackHeld = false;
  game.autoAttack = false;
  game.approachTarget = null;
  game.moveTarget = null;
  game.target = null;
  game.interact = null;
  game.interactFn = null;
  game.deathPending = false;
  game.basicCd = 0;
  game.cooldowns = [0, 0, 0, 0];
  game.buffs = { warcry: 0, slowT: 0 };
  game.modalOpen = false;

  if (game.player?.model?.root?.parent) {
    game.player.model.root.parent.remove(game.player.model.root);
  }
  game.player = null;
  game.state = null;
  game.targetRing && (game.targetRing.visible = false);

  hud?.classList.add('hidden');
  document.body.classList.remove('playing', 'chat-open', 'modal-open');
  if (startScreen) {
    startScreen.classList.remove('hidden', 'closing');
  }
  startScreen?.classList.remove('hidden');
  renderStart();
  refreshIconsSafe(startScreen);
  updateOrientationHint();
}

function respawnPlayer() {
  if (!game.state || !game.player) return;
  const s = game.state;
  const p = game.player;
  const stats = computeStats(s);
  s.hp = stats.maxHp;
  s.mp = stats.maxMp;
  p.x = 0; p.z = 23.5; p.y = groundHeight(0, 23.5); p.facing = Math.PI; p.alive = true;
  p.model.action = null;
  p.model.root.rotation.y = Math.PI;
  p.model.root.position.set(p.x, p.y, p.z);
  game.deathPending = false;
  game.deathT = 0;
  game.basicCd = 0;
  game.cooldowns = [0, 0, 0, 0];
  game.buffs.warcry = 0;
  game.approachTarget = null;
  game.moveTarget = null;
  game.autoAttack = false;
  game.target = null;
  snapCamera();
  game.fx.ring({ x: p.x, y: p.y, z: p.z }, '#ffe4a6', 3, 0.6);
  game.sound?.heal?.();
  toast({ title: 'Odrodziłeś się w Wilczej Polanie', sub: 'Zdrowie i mana zostały w pełni przywrócone.', type: 'success', icon: 'heart-pulse' });
  game.onStatsChanged();
  game.save?.();
}

// ===========================================================================
// Hooki gry używane przez moduły
// ===========================================================================
game.save = (silent = true) => saveGame(silent);
game.deleteSave = deleteSave;
game.logout = logout;
game.respawnPlayer = respawnPlayer;

game.onStatsChanged = () => {
  const s = game.state;
  if (!s) return null;
  const stats = computeStats(s);
  clampVitals(s, stats);
  game.xpNeed = xpToNext(s.level);
  if (game.player?.model) game.player.model.setPlus(s.equipment?.weapon?.plus || 0);
  game.ui?.refreshHud();
  if (game.modals?.current && ['character', 'inventory'].includes(game.modals.current) && !game.modalOpen) {
    // nic — modale odświeżają się same po akcjach
  }
  return stats;
};

game.onEquipmentChanged = () => {
  const s = game.state;
  if (!s) return;
  if (game.player?.model) game.player.model.setPlus(s.equipment?.weapon?.plus || 0);
  game.onStatsChanged();
  game.save?.(true);
};

game.onLevelUp = (levels) => {
  const s = game.state;
  if (!s) return;
  const stats = computeStats(s);
  s.hp = stats.maxHp;
  s.mp = stats.maxMp;
  game.xpNeed = xpToNext(s.level);
  game.sound?.levelUp?.();
  if (game.player) {
    game.fx.levelUp({ x: game.player.x, y: game.player.y, z: game.player.z }, '#ffe08a');
    game.player.model.playAction('cheer', 0.9);
  }
  announce({
    title: `POZIOM ${s.level}!`,
    sub: `+3 punkty atrybutów · nowe umiejętności czekają`,
    variant: 'level', duration: 3200,
  });
  toast({
    title: `Awans na poziom ${s.level}`,
    sub: `Zdrowie i mana odnowione. Otrzymujesz 3 punkty atrybutów (masz ${s.attrPoints}).`,
    type: 'epic', icon: 'sparkles', duration: 4200,
  });
  game.ui.buildActionBars();
  game.onStatsChanged();
  saveGame(true);
  void levels;
};

game.onQuestReady = (ids) => {
  const s = game.state;
  if (!s) return;
  game.sound?.quest?.();
  for (const id of ids) {
    const q = QUESTS[id];
    if (!q) continue;
    const giver = NPCS.find((n) => n.id === q.giver);
    toast({
      title: 'Zadanie gotowe do oddania!',
      sub: `${q.title} — wróć do ${giver?.name || 'zleceniodawcy'}.`,
      type: 'epic', icon: 'scroll-text', duration: 4200,
    });
  }
  game.ui.refreshQuestTracker();
  game.ui.refreshHud();
  saveGame(true);
};

game.onQuestChanged = () => {
  game.ui?.refreshQuestTracker();
  game.ui?.refreshHud();
  saveGame(true);
};

game.onZoneChange = (zone) => {
  game.uiZoneName = zone.name;
  if (!game.active) return;
  announce({ title: zone.name, sub: zone.sub, duration: 2200 });
};

game.onBossAggro = (e) => {
  game.sound?.broadcast?.();
  announce({ title: e.name, sub: 'Władca Cienia obudził się w Cytadeli!', variant: 'boss', duration: 3600 });
  toast({ title: e.name, sub: 'Boss zaatakował! Uważaj na jego potężne ciosy.', type: 'epic', icon: 'crown', duration: 4200 });
  game.setTarget?.(e);
};

game.onBossDefeated = (e, rewards) => {
  announce({ title: 'VORTHRAX POKONANY!', sub: 'Cień nad Aetherią rzednie...', variant: 'boss', duration: 5600 });
  game.sound?.levelUp?.();
  const drops = rewards?.drops?.map((d) => `${ITEMS[d.id]?.name || d.id} ×${d.qty}`).join(', ');
  toast({
    title: 'Vorthrax, Cień Aetherii pokonany!',
    sub: `+${fmt(rewards?.xpGain || 0)} PD · +${fmt(rewards?.goldGain || 0)} zł${drops ? ` · ${drops}` : ''}`,
    type: 'epic', icon: 'crown', duration: 6000,
  });
  saveGame(true);
};

game.onForgeSuccess = () => {
  const s = game.state;
  if (!s) return;
  const prog = progressQuests(s, 'upgrade', null, 1);
  if (prog.changed.length) {
    game.ui.refreshQuestTracker();
    if (prog.ready.length) game.onQuestReady(prog.ready);
  }
  saveGame(true);
};

game.completeQuest = (id) => {
  const s = game.state;
  if (!s) return null;
  const res = completeQuestState(s, id);
  if (!res) return null;
  game.sound?.quest?.();
  const parts = [];
  if (res.xp) parts.push(`+${fmt(res.xp)} PD`);
  if (res.gold) parts.push(`+${fmt(res.gold)} zł`);
  for (const it of res.items || []) {
    if (it.qty > 0) parts.push(`${ITEMS[it.id]?.name || it.id} ×${it.qty}`);
  }
  toast({
    title: `Zadanie ukończone: ${res.title}`,
    sub: parts.join(' · ') || 'Nagroda odebrana.',
    type: 'epic', icon: 'circle-check', duration: 4600,
  });
  if (res.titleUnlocked) {
    const tname = TITLES[res.titleUnlocked] || res.titleUnlocked;
    announce({ title: 'NOWY TYTUŁ', sub: tname, variant: 'level', duration: 3600 });
  }
  if (res.levels > 0) game.onLevelUp(res.levels);
  game.onStatsChanged();
  saveGame(true);
  return res;
};

game.useItem = (id, index) => {
  const s = game.state;
  if (!s || game.deathPending || game.worldSettings.maintenance) return false;
  const ok = game.combat.applyConsumable(id, true);
  if (ok) saveGame(true);
  return ok;
};

game.buyItem = (id, price) => {
  const s = game.state;
  if (!s) return;
  const def = ITEMS[id];
  if (!def) return;
  if (game.worldSettings.maintenance) {
    toast({ title: 'Trwa konserwacja', sub: 'Handel jest chwilowo niedostępny.', type: 'info', icon: 'wrench' });
    game.sound?.error?.();
    return;
  }
  if (s.gold < price) {
    toast({ title: 'Za mało złota', sub: `Potrzebujesz ${fmt(price)} zł.`, type: 'error', icon: 'coins' });
    game.sound?.error?.();
    return;
  }
  const added = addItem(s, id, 1);
  if (added <= 0) {
    toast({ title: 'Plecak pełny', sub: 'Zwolnij miejsce, aby kupić przedmiot.', type: 'error', icon: 'backpack' });
    game.sound?.error?.();
    return;
  }
  s.gold -= price;
  game.sound?.coin?.();
  toast({ title: 'Kupiono przedmiot', sub: `${def.name} za ${fmt(price)} zł`, type: 'success', icon: def.icon || 'coins' });
  game.onEquipmentChanged();
};

game.sellItem = (index) => {
  const s = game.state;
  if (!s) return;
  const it = s.inventory[index];
  if (!it) return;
  const def = itemDef(it);
  if (!def) return;
  const price = Math.max(1, Math.round((def.sell || 1) * (it.plus ? 1 + it.plus * 0.18 : 1)));
  if ((it.qty || 1) > 1) it.qty -= 1;
  else s.inventory.splice(index, 1);
  s.gold += price;
  game.sound?.coin?.();
  toast({ title: 'Sprzedano przedmiot', sub: `${def.name}${it.plus ? ` +${it.plus}` : ''} za ${fmt(price)} zł`, type: 'success', icon: 'coins' });
  game.onEquipmentChanged();
};

game.applyAudioSettings = applyAudioSettings;

game.teleportPlayer = (x, z) => {
  const p = game.player;
  if (!p) return;
  let tx = x, tz = z;
  if (!isWalkable(tx, tz)) {
    // znajdź najbliższy punkt na lądzie
    let found = false;
    for (let r = 1; r <= 16 && !found; r += 1) {
      for (let a = 0; a < 16; a++) {
        const ang = (a / 16) * TAU;
        const nx = x + Math.cos(ang) * r, nz = z + Math.sin(ang) * r;
        if (isWalkable(nx, nz) && !hitCollider(nx, nz)) { tx = nx; tz = nz; found = true; break; }
      }
    }
  }
  p.x = tx; p.z = tz; p.y = groundHeight(tx, tz);
  p.model.root.position.set(p.x, p.y, p.z);
  game.moveTarget = null;
  game.approachTarget = null;
  game.autoAttack = false;
  game.fx.ring({ x: p.x, y: p.y, z: p.z }, '#c8a4ff', 3.2, 0.6);
  game.fx.burst({ x: p.x, y: p.y + 1.2, z: p.z }, '#c8a4ff', 12, 4.2);
  snapCamera();
  saveGame(true);
};

game.adminLog = (text) => {
  const time = new Date().toLocaleTimeString('pl-PL');
  game.adminLogEntries.unshift({ time, text });
  if (game.adminLogEntries.length > 50) game.adminLogEntries.length = 50;
};

game.updateWorldSettings = (patch) => {
  if (!patch) return;
  const ws = game.worldSettings;
  for (const [k, v] of Object.entries(patch)) {
    if (k === 'time') { game.setWorldTime(v); continue; }
    if (k === 'weather') { game.setWorldWeather(v); continue; }
    ws[k] = v;
  }
  if (patch.maintenance != null) {
    if (patch.maintenance) {
      game.moveTarget = null; game.approachTarget = null; game.autoAttack = false; game.keys.clear();
      game.fishing?.cancel?.();
      announce({ title: 'TRYB KONSERWACJI', sub: 'Walka i interakcje są chwilowo wyłączone.', variant: 'boss', duration: 3600 });
    }
    toast({ title: patch.maintenance ? 'Konserwacja włączona' : 'Konserwacja wyłączona', type: 'info', icon: 'wrench' });
  }
  if (patch.chatLocked != null) {
    game.ui?.applyChatLock();
    toast({ title: patch.chatLocked ? 'Czat globalny zablokowany' : 'Czat globalny odblokowany', type: 'info', icon: 'lock' });
  }
  saveWorldSettings();
  game.ui?.refreshHud();
  game.ui?.updateTarget();
};

game.setWorldTime = (key) => {
  if (!TIME_PRESETS[key]) return;
  game.worldSettings.time = key;
  game.world?.applyTime(key);
  saveWorldSettings();
  game.adminLog?.(`Zmieniono porę dnia na <b>${esc(TIME_PRESETS[key].label)}</b>.`);
  game.sound?.admin?.();
  game.ui?.updateHud(0, 0);
};

game.setWorldWeather = (key) => {
  if (!WEATHER_PRESETS[key]) return;
  game.worldSettings.weather = key;
  game.world?.applyWeather(key);
  saveWorldSettings();
  game.adminLog?.(`Zmieniono pogodę na <b>${esc(WEATHER_PRESETS[key].label)}</b>.`);
  game.sound?.admin?.();
  game.ui?.updateHud(0, 0);
};

game.adminBroadcast = (text) => {
  const clean = String(text || '').trim().slice(0, 140);
  if (!clean) return;
  game.ui?.addChat({ ch: 'system', name: '', text: `[OGŁOSZENIE] ${clean}`, cls: 'broadcast' });
  announce({ title: 'OGŁOSZENIE SERWEROWE', sub: clean, variant: 'admin', duration: 5400 });
  game.sound?.broadcast?.();
  game.adminLog?.(`Wysłano ogłoszenie: <i>${esc(clean)}</i>`);
  saveWorldSettings();
};

game.adminGrantXp = (n) => {
  const s = game.state;
  if (!s) return;
  const amount = Math.max(1, Math.floor(Number(n) || 1));
  const res = grantXpSafe(s, amount);
  toast({ title: `+${fmt(res.gained)} PD`, type: 'success', icon: 'sparkles' });
  if (res.levels > 0) game.onLevelUp(res.levels);
  game.onStatsChanged();
  saveGame(true);
};

function grantXpSafe(s, amount) {
  const res = grantXp(s, amount);
  if (s.level >= MAX_LEVEL) s.xp = Math.min(s.xp, xpToNext(MAX_LEVEL));
  return res;
}

game.zoneNameFor = (x, z) => zoneAt(x, z).name;
game.uiZoneName = 'Wilcza Polana';

// ===========================================================================
// Interakcje
// ===========================================================================
function nearestWalkableSpot(x, z, maxR = 8) {
  if (isWalkable(x, z) && !hitCollider(x, z)) return { x, z };
  for (let r = 0.8; r <= maxR; r += 0.8) {
    for (let a = 0; a < 14; a++) {
      const ang = (a / 14) * TAU;
      const nx = x + Math.cos(ang) * r, nz = z + Math.sin(ang) * r;
      if (isWalkable(nx, nz) && !hitCollider(nx, nz)) return { x: nx, z: nz };
    }
  }
  return null;
}

function openDialogue(npc) {
  if (!npc || !game.active) return;
  game.keys.clear();
  game.moveTarget = null;
  game.pendingTalk = null;
  game.approachTarget = null;
  game.autoAttack = false;
  game.attackHeld = false;
  game.modals.open('dialogue', { npcId: npc.def.id });
}

function gatherHerb(h) {
  const s = game.state;
  if (!s || !h || h.taken) return;
  const added = addItem(s, 'herb', 1);
  if (added <= 0) {
    toast({ title: 'Plecak pełny', sub: 'Nie masz miejsca na zioło.', type: 'error', icon: 'backpack' });
    game.sound?.error?.();
    return;
  }
  h.taken = true;
  h.group.visible = false;
  h.respawnT = 28;
  game.player.model.playAction('gather', 0.55);
  game.fx.burst({ x: h.x, y: h.y + 0.6, z: h.z }, '#9ff2ff', 10, 3.2);
  game.fx.floatXYZ(h.x, h.y + 1.8, h.z, '+Zioło księżycowe', 'xp');
  game.sound?.loot?.();
  const count = countItem(s, 'herb');
  toast({ title: 'Zebrano zioło księżycowe', sub: `Masz ${count} szt. w plecaku.`, type: 'success', icon: 'leaf', duration: 2400 });
  const prog = progressQuests(s, 'collect', 'herb', 1);
  if (prog.changed.length) game.ui.refreshQuestTracker();
  if (prog.ready.length) game.onQuestReady(prog.ready);
  game.onEquipmentChanged();
  saveGame(true);
}

function startFishing(spot) {
  if (!game.active || !spot) return;
  if (game.worldSettings.maintenance) {
    toast({ title: 'Trwa konserwacja', sub: 'Łowienie jest chwilowo niedostępne.', type: 'info', icon: 'wrench' });
    return;
  }
  game.keys.clear();
  game.moveTarget = null;
  game.approachTarget = null;
  game.autoAttack = false;
  game.attackHeld = false;
  game.fishing.start(spot);
}

function doInteract() {
  if (!game.active || game.modalOpen || game.fishing?.active || game.worldSettings.maintenance) return;
  findInteract();
  if (!game.interact || !game.interactFn) {
    // jeśli nie ma nic w zasięgu — nie rób nic
    return;
  }
  game.interactFn();
}

function findInteract() {
  if (!game.active || !game.state || !game.player || !game.player.alive || game.modalOpen || game.fishing?.active) {
    game.interact = null;
    game.interactFn = null;
    return;
  }
  const p = game.player;
  const s = game.state;
  let best = null, bestScore = Infinity, bestFn = null;

  for (const n of game.entities.npcs) {
    const d = Math.hypot(n.x - p.x, n.z - p.z);
    if (d > 3.9) continue;
    const ready = (n.def.quests || []).some((qid) => questStatus(s, qid) === 'ready');
    const avail = (n.def.quests || []).some((qid) => questStatus(s, qid) === 'available');
    const score = d - (ready ? 1.6 : avail ? 0.7 : 0);
    if (score < bestScore) {
      bestScore = score;
      best = { type: 'npc', ref: n, label: ready ? `Oddaj zadanie: ${n.def.name}` : `Porozmawiaj: ${n.def.name}` };
      bestFn = () => openDialogue(n);
    }
  }
  for (const f of game.entities.fishSpots) {
    const d = Math.hypot(f.x - p.x, f.z - p.z);
    if (d > 3.4) continue;
    const score = d + 0.15;
    if (score < bestScore) {
      bestScore = score;
      best = { type: 'fish', ref: f, label: `Łów ryby: ${f.def.name}` };
      bestFn = () => startFishing(f);
    }
  }
  for (const h of game.entities.herbs) {
    if (h.taken) continue;
    const d = Math.hypot(h.x - p.x, h.z - p.z);
    if (d > 2.7) continue;
    const score = d + 0.25;
    if (score < bestScore) {
      bestScore = score;
      best = { type: 'herb', ref: h, label: 'Zbierz zioło księżycowe' };
      bestFn = () => gatherHerb(h);
    }
  }
  game.interact = best;
  game.interactFn = bestFn;
}

// ===========================================================================
// Cel
// ===========================================================================
game.setTarget = (e, opts = {}) => {
  if (e && !e.alive) e = null;
  game.target = e || null;
  if (!game.target) game.autoAttack = false;
  if (game.target && opts.silent !== true) game.sound?.ui?.();
  game.ui?.updateTarget();
};

function cycleTarget() {
  if (!game.active || !game.player?.alive) return;
  const p = game.player;
  const list = game.entities.enemies
    .filter((e) => e.alive && Math.hypot(e.x - p.x, e.z - p.z) < 52)
    .sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));
  if (!list.length) {
    if (game.target) game.setTarget(null);
    toast({ title: 'Brak przeciwników w pobliżu', type: 'info', icon: 'crosshair', duration: 1600 });
    return;
  }
  let idx = list.indexOf(game.target);
  idx = (idx + 1) % list.length;
  const next = list[idx];
  game.setTarget(next, { silent: idx === 0 && !game.target });
  game.autoAttack = false;
  game.approachTarget = null;
  if (next) {
    game.fx.ring({ x: next.x, y: next.y, z: next.z }, next.def.boss ? '#ff8a55' : '#ffd36e', Math.max(1.8, next.radius + 1.1), 0.4);
  }
}

// ===========================================================================
// Wejście: klawiatura, mysz, dotyk
// ===========================================================================
const keys = game.keys;
const cam = { yaw: 0, pitch: 0.34, dist: 10.5, target: new THREE.Vector3(0, 1.65, 23.5) };
const joy = { active: false, pointerId: null, x: 0, y: 0, cx: 0, cy: 0, radius: 40 };
const ptr = {
  down: false, button: 0, x: 0, y: 0, startX: 0, startY: 0, moved: 0, time: 0, touch: false,
  camDrag: false, lastX: 0, lastY: 0, id: null,
};

function isTypingTarget(ev) {
  const t = ev.target;
  if (!t) return false;
  const tag = t.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable;
}

function bindGlobalUI() {
  document.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!game.active) return;
      const name = btn.dataset.open;
      if (game.modalOpen) {
        if (game.modals.current === name) { game.modals.close(); return; }
        if (game.modals.current === 'death') return;
      }
      openModal(name);
    });
  });
  btnSound?.addEventListener('click', () => {
    const s = game.state;
    if (!s) return;
    s.settings.sound = !s.settings.sound;
    applyAudioSettings();
    if (s.settings.sound) sound.ui();
    saveGame(true);
    if (game.modals?.current === 'menu') game.modals.refresh();
  });
  $('#btn-target-mobile')?.addEventListener('click', () => cycleTarget());

  // joystick
  const joyEl = $('#joystick');
  const knob = $('#joy-knob');
  const setJoyFromEvent = (ev) => {
    const dx = ev.clientX - joy.cx;
    const dy = ev.clientY - joy.cy;
    const len = Math.hypot(dx, dy);
    const lim = joy.radius;
    const cl = Math.min(1, len / lim);
    if (len > 0.001) {
      joy.x = (dx / len) * cl;
      joy.y = (dy / len) * cl;
    } else {
      joy.x = 0; joy.y = 0;
    }
    if (knob) knob.style.transform = `translate(calc(-50% + ${(joy.x * lim).toFixed(1)}px), calc(-50% + ${(joy.y * lim).toFixed(1)}px))`;
  };
  const resetJoy = () => {
    joy.active = false; joy.pointerId = null; joy.x = 0; joy.y = 0;
    joyEl?.classList.remove('active');
    if (knob) knob.style.transform = 'translate(-50%, -50%)';
  };
  joyEl?.addEventListener('pointerdown', (ev) => {
    if (!game.active || game.modalOpen || game.fishing?.active) return;
    ev.preventDefault(); ev.stopPropagation();
    const rect = joyEl.getBoundingClientRect();
    joy.radius = Math.max(28, rect.width * 0.34);
    joy.cx = rect.left + rect.width / 2;
    joy.cy = rect.top + rect.height / 2;
    joy.active = true;
    joy.pointerId = ev.pointerId;
    joyEl.classList.add('active');
    try { joyEl.setPointerCapture(ev.pointerId); } catch { /* ignore */ }
    setJoyFromEvent(ev);
  });
  joyEl?.addEventListener('pointermove', (ev) => {
    if (!joy.active || ev.pointerId !== joy.pointerId) return;
    ev.preventDefault();
    setJoyFromEvent(ev);
  });
  const endJoy = (ev) => {
    if (!joy.active || (ev && ev.pointerId !== joy.pointerId)) return;
    resetJoy();
  };
  joyEl?.addEventListener('pointerup', endJoy);
  joyEl?.addEventListener('pointercancel', endJoy);
  joyEl?.addEventListener('lostpointercapture', endJoy);
}

function openModal(name) {
  if (!game.active || !game.state) return;
  if (name === 'admin' && game.state.nick !== 'Kuba') {
    toast({ title: 'Brak uprawnień', sub: 'Panel administratora jest dostępny tylko dla nicku Kuba.', type: 'error', icon: 'lock' });
    game.sound?.error?.();
    return;
  }
  if (game.modals.isOpen(name)) { game.modals.close(); return; }
  game.keys.clear();
  game.moveTarget = null;
  game.pendingTalk = null;
  game.approachTarget = null;
  game.autoAttack = false;
  game.attackHeld = false;
  const ok = game.modals.open(name, name === 'dialogue' ? { npcId: game.currentNpcId } : {});
  if (ok) {
    document.body.classList.add('modal-open');
    if (name === 'map') {
      // odśwież rysowanie mapy po wyrenderowaniu modala
      window.requestAnimationFrame(() => {
        if (game.modals.current === 'map' && game.modals.isOpen('map')) game.ui.updateMinimap?.(true);
      });
    }
  }
}

// hook: po zamknięciu modala (modals.close nie woła main) — obserwujemy modal layer
function watchModalLayer() {
  const layer = $('#modal-layer');
  if (!layer) return;
  const sync = () => {
    const visible = !layer.classList.contains('hidden');
    if (!visible) document.body.classList.remove('modal-open');
  };
  const obs = new MutationObserver(sync);
  obs.observe(layer, { attributes: true, attributeFilter: ['class'] });
}

function bindInput() {
  // ---------- klawiatura ----------
  window.addEventListener('keydown', (ev) => {
    if (isTypingTarget(ev)) return;

    // łowienie przechwytuje klawisze
    if (game.active && game.fishing?.active) {
      if (ev.code === 'Escape' || ev.code === 'KeyF' || ev.code === 'Space') {
        game.fishing.onKeyDown(ev);
        if (ev.code === 'KeyF' || ev.code === 'Space' || ev.code === 'Escape') ev.preventDefault();
      }
      return;
    }

    if (ev.code === 'F8') {
      ev.preventDefault();
      if (!game.active) return;
      if (game.state?.nick !== 'Kuba') {
        toast({ title: 'Brak uprawnień', sub: 'Panel administratora jest dostępny tylko dla nicku Kuba.', type: 'error', icon: 'lock' });
        game.sound?.error?.();
        return;
      }
      if (game.modals.isOpen('admin')) { game.modals.close(); document.body.classList.remove('modal-open'); }
      else openModal('admin');
      return;
    }

    if (ev.code === 'Escape') {
      if (game.modalOpen) {
        if (game.modals.current !== 'death') {
          game.modals.close();
          document.body.classList.remove('modal-open');
        }
        ev.preventDefault();
        return;
      }
      if (document.body.classList.contains('chat-open')) {
        document.body.classList.remove('chat-open');
        $('#chat-input')?.blur();
        return;
      }
      if (game.active) {
        openModal('menu');
        ev.preventDefault();
      }
      return;
    }

    if (!game.active) return;

    if (game.modalOpen) {
      ev.preventDefault();
      return;
    }

    if (ev.code === 'Enter') {
      if (document.activeElement === $('#chat-input')) return;
      document.body.classList.add('chat-open');
      const inp = $('#chat-input');
      inp?.focus();
      ev.preventDefault();
      return;
    }

    if (ev.code === 'Tab') {
      ev.preventDefault();
      if (!ev.repeat) cycleTarget();
      return;
    }
    if (ev.code === 'Space') {
      if (game.fishing?.active) return;
      ev.preventDefault();
      if (!ev.repeat) game.attackHeld = true;
      return;
    }
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(ev.code)) {
      ev.preventDefault();
      keys.add(ev.code);
      game.moveTarget = null;
      game.pendingTalk = null;
      game.approachTarget = null;
      game.autoAttack = false;
      return;
    }
    if (ev.repeat) return;
    switch (ev.code) {
      case 'KeyF': doInteract(); break;
      case 'Digit1': game.onAction('skill:0'); break;
      case 'Digit2': game.onAction('skill:1'); break;
      case 'Digit3': game.onAction('skill:2'); break;
      case 'Digit4': game.onAction('skill:3'); break;
      case 'Digit5': game.onAction('potion:hp'); break;
      case 'Digit6': game.onAction('potion:mp'); break;
      case 'KeyI': openModal('inventory'); break;
      case 'KeyK': openModal('character'); break;
      case 'KeyL': openModal('quests'); break;
      case 'KeyM': openModal('map'); break;
      case 'KeyB': openModal('inventory'); break;
      default: break;
    }
  }, { passive: false });

  window.addEventListener('keyup', (ev) => {
    if (game.fishing?.active) { game.fishing.onKeyUp(ev); return; }
    keys.delete(ev.code);
    if (ev.code === 'Space') game.attackHeld = false;
  });

  window.addEventListener('blur', () => {
    keys.clear();
    game.attackHeld = false;
    resetPointer();
    if (game.fishing?.active) game.fishing.onKeyUp({ code: 'KeyF' });
  });

  // ---------- mysz / dotyk na kanwie ----------
  const resetPointer = () => {
    if (ptr.camDrag && ptr.touch) ptr.camDrag = false;
    ptr.camDrag = false;
    ptr.down = false;
    ptr.id = null;
    game.attackHeld = false;
  };

  canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());

  canvas.addEventListener('pointerdown', (ev) => {
    if (!game.active || game.modalOpen || game.fishing?.active || game.deathPending) return;
    const touch = ev.pointerType === 'touch';
    ptr.down = true;
    ptr.id = ev.pointerId;
    ptr.button = ev.button;
    ptr.touch = touch;
    ptr.startX = ev.clientX; ptr.startY = ev.clientY;
    ptr.lastX = ev.clientX; ptr.lastY = ev.clientY;
    ptr.moved = 0;
    ptr.time = performance.now();
    if (ev.button === 2 || ev.button === 1) {
      ptr.camDrag = true;
    } else if (ev.button === 0) {
      // dotyk: tap = kliknięcie w świat, przeciągnięcie = obrót kamery
      ptr.camDrag = false;
      game.attackHeld = true;
    }
    try { canvas.setPointerCapture(ev.pointerId); } catch { /* ignore */ }
    ev.preventDefault();
  });

  canvas.addEventListener('pointermove', (ev) => {
    if (!ptr.down || ev.pointerId !== ptr.id) return;
    if (ptr.touch && !ptr.camDrag) {
      const tx = ev.clientX - ptr.startX, ty = ev.clientY - ptr.startY;
      const total = Math.hypot(tx, ty);
      if (total > 8) {
        ptr.camDrag = true;
        game.attackHeld = false;
        ptr.lastX = ev.clientX; ptr.lastY = ev.clientY;
      }
      ptr.moved = Math.max(ptr.moved, total);
      return;
    }
    if (ptr.camDrag) {
      const dx = ev.clientX - ptr.lastX;
      const dy = ev.clientY - ptr.lastY;
      ptr.moved += Math.abs(dx) + Math.abs(dy);
      cam.yaw -= dx * 0.0048;
      cam.pitch = clamp(cam.pitch + dy * 0.0036, 0.06, 1.22);
      ptr.lastX = ev.clientX; ptr.lastY = ev.clientY;
      game.moveTarget = null;
      game.pendingTalk = null;
    } else {
      ptr.moved = Math.max(ptr.moved, Math.hypot(ev.clientX - ptr.startX, ev.clientY - ptr.startY));
    }
  });

  const endCanvasPointer = (ev) => {
    if (!ptr.down || (ev && ev.pointerId !== ptr.id)) return;
    const wasDrag = ptr.camDrag;
    const moved = ptr.moved || Math.hypot((ev?.clientX || ptr.startX) - ptr.startX, (ev?.clientY || ptr.startY) - ptr.startY);
    const dt = performance.now() - ptr.time;
    const isClick = !wasDrag && moved < 7 && dt < 420 && ev && ev.type === 'pointerup';
    if (isClick) handleCanvasClick(ev.clientX, ev.clientY);
    ptr.down = false; ptr.camDrag = false; ptr.id = null;
    game.attackHeld = false;
    void wasDrag;
  };
  canvas.addEventListener('pointerup', endCanvasPointer);
  canvas.addEventListener('pointercancel', endCanvasPointer);

  canvas.addEventListener('wheel', (ev) => {
    if (!game.active || game.modalOpen) return;
    ev.preventDefault();
    cam.dist = clamp(cam.dist * Math.exp(ev.deltaY * 0.0011), 4.2, 21);
  }, { passive: false });

  // wykrywanie urządzeń dotykowych
  const coarse = safeStorage(() => window.matchMedia('(pointer: coarse)').matches, false);
  const touchDevice = coarse || (navigator.maxTouchPoints || 0) > 0;
  if (touchDevice) document.body.classList.add('mobile-ui');

  watchModalLayer();
}

// ===========================================================================
// Akcje paska
// ===========================================================================
game.onAction = (action) => {
  if (!game.active || !game.state || game.modalOpen || game.deathPending) return;
  if (game.worldSettings.maintenance) {
    toast({ title: 'Trwa konserwacja', sub: 'Walka i interakcje są chwilowo wyłączone.', type: 'info', icon: 'wrench', duration: 1800 });
    return;
  }
  if (action === 'basic') {
    game.autoAttack = true;
    game.combat.tryBasic();
  } else if (action.startsWith('skill:')) {
    const i = Number(action.split(':')[1]);
    game.combat.trySkill(i);
  } else if (action === 'potion:hp') {
    game.combat.usePotion('hp');
  } else if (action === 'potion:mp') {
    game.combat.usePotion('mp');
  } else if (action === 'interact') {
    doInteract();
  }
};

// ===========================================================================
// Klikanie w świat
// ===========================================================================
const _proj = new THREE.Vector3();
const _ray = new THREE.Raycaster();
const _plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _hitPoint = new THREE.Vector3();

function screenOf(x, y, z) {
  const w = window.innerWidth, h = window.innerHeight;
  _proj.set(x, y, z).project(game.camera);
  return {
    x: (_proj.x * 0.5 + 0.5) * w,
    y: (-_proj.y * 0.5 + 0.5) * h,
    visible: _proj.z > -1 && _proj.z < 1,
    depth: _proj.z,
  };
}

function handleCanvasClick(cx, cy) {
  if (!game.active || !game.player?.alive || game.modalOpen) return;
  const p = game.player;
  // 1) najbliższy wróg pod kursorem
  let bestE = null, bestEScore = Infinity;
  const hScale = window.innerHeight / (2 * Math.tan(THREE.MathUtils.degToRad(game.camera.fov / 2)));
  for (const e of game.entities.enemies) {
    if (!e.alive) continue;
    const dist3 = Math.hypot(e.x - p.x, e.z - p.z);
    if (dist3 > 65) continue;
    const sc = screenOf(e.x, e.y + e.height * 0.55, e.z);
    if (!sc.visible) continue;
    const radiusPx = Math.max(26, ((e.radius || 1) * 1.65 / Math.max(3, dist3)) * hScale);
    const d = Math.hypot(sc.x - cx, sc.y - cy);
    if (d > radiusPx) continue;
    const score = d / radiusPx + dist3 * 0.002;
    if (score < bestEScore) { bestEScore = score; bestE = e; }
  }
  if (bestE) {
    game.moveTarget = null;
    game.pendingTalk = null;
    game.setTarget(bestE);
    game.autoAttack = true;
    if (!game.combat.tryBasic()) {
      // tryBasic sam ustawia approachTarget, jeśli cel jest poza zasięgiem
      if (game.target && game.target.alive) game.approachTarget = game.target;
    }
    return;
  }

  // 2) NPC pod kursorem
  let bestN = null, bestNScore = Infinity;
  for (const n of game.entities.npcs) {
    const dist3 = Math.hypot(n.x - p.x, n.z - p.z);
    if (dist3 > 58) continue;
    const sc = screenOf(n.x, n.y + 1.3, n.z);
    if (!sc.visible) continue;
    const d = Math.hypot(sc.x - cx, sc.y - cy);
    if (d > 42) continue;
    const score = d + dist3 * 0.05;
    if (score < bestNScore) { bestNScore = score; bestN = n; }
  }
  if (bestN) {
    const d = Math.hypot(bestN.x - p.x, bestN.z - p.z);
    if (d <= 3.9) {
      openDialogue(bestN);
    } else {
      const spot = nearestWalkableSpot(bestN.x, bestN.z + 1.8, 4) || nearestWalkableSpot(bestN.x, bestN.z, 5);
      if (spot) {
        game.moveTarget = { x: spot.x, z: spot.z, stop: 1.1 };
        game.pendingTalk = bestN;
        game.autoAttack = false;
        game.approachTarget = null;
        game.fx.ring({ x: spot.x, y: groundHeight(spot.x, spot.z), z: spot.z }, '#ffe08a', 0.8, 0.4);
      }
    }
    return;
  }

  // 3) kliknięcie w ziemię — ruch
  const ndc = new THREE.Vector2((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
  _ray.setFromCamera(ndc, game.camera);
  _plane.constant = -p.y;
  const hit = _ray.ray.intersectPlane(_plane, _hitPoint);
  if (hit) {
    const tx = _hitPoint.x, tz = _hitPoint.z;
    if (Math.hypot(tx - p.x, tz - p.z) > 90) return;
    const spot = nearestWalkableSpot(tx, tz, 6);
    if (spot) {
      game.moveTarget = { x: spot.x, z: spot.z, stop: 0.25 };
      game.pendingTalk = null;
      game.autoAttack = false;
      game.approachTarget = null;
      game.fx.ring({ x: spot.x, y: groundHeight(spot.x, spot.z), z: spot.z }, '#ffe08a', 0.55, 0.45);
    }
  }
}

// ===========================================================================
// Ruch i kolizje
// ===========================================================================
function hitCollider(x, z, pad = 0.38) {
  const cols = game.world?.colliders || [];
  for (const c of cols) {
    const dx = x - c.x, dz = z - c.z;
    if (Math.abs(dx) > c.r + 1 || Math.abs(dz) > c.r + 1) continue;
    if (dx * dx + dz * dz < (c.r + pad) * (c.r + pad)) return true;
  }
  return false;
}

function canStand(x, z) {
  if (!isWalkable(x, z)) return false;
  if (hitCollider(x, z)) return false;
  return true;
}

game.tryMovePlayer = (nx, nz) => {
  const p = game.player;
  if (!p) return false;
  const r = Math.hypot(nx - p.x, nz - p.z);
  if (r > 5) return false;
  if (canStand(nx, nz)) { p.x = nx; p.z = nz; return true; }
  return false;
};

function movePlayerInput(dt, moveX, moveZ) {
  const p = game.player;
  const st = game.combat.stats;
  const len = Math.hypot(moveX, moveZ);
  if (len < 0.001) return false;
  moveX /= len; moveZ /= len;
  const step = st.speed * dt;
  const nx = p.x + moveX * step;
  const nz = p.z + moveZ * step;
  let moved = false;
  if (game.tryMovePlayer(nx, nz)) moved = true;
  else if (game.tryMovePlayer(nx, p.z)) moved = true;
  else if (game.tryMovePlayer(p.x, nz)) moved = true;
  if (moved) {
    const targetAngle = Math.atan2(moveX, moveZ);
    p.facing = lerpAngle(p.facing, targetAngle, 1 - Math.exp(-14 * dt));
    if (game.pendingTalk) game.pendingTalk = null;
  }
  return moved;
}

function lerpAngle(a, b, t) {
  let d = ((b - a + Math.PI) % TAU) - Math.PI;
  if (d < -Math.PI) d += TAU;
  return a + d * clamp(t, 0, 1);
}

function updateMoveTarget(dt) {
  const mt = game.moveTarget;
  const p = game.player;
  if (!mt) return false;
  const dx = mt.x - p.x, dz = mt.z - p.z;
  const d = Math.hypot(dx, dz);
  if (d <= (mt.stop || 0.25)) {
    game.moveTarget = null;
    if (game.pendingTalk) {
      const npc = game.pendingTalk;
      game.pendingTalk = null;
      if (Math.hypot(npc.x - p.x, npc.z - p.z) <= 4.6) openDialogue(npc);
    }
    return false;
  }
  const st = game.combat.stats;
  const step = Math.min(d, st.speed * dt);
  const nx = p.x + (dx / d) * step, nz = p.z + (dz / d) * step;
  let moved = false;
  if (game.tryMovePlayer(nx, nz)) moved = true;
  else if (game.tryMovePlayer(nx, p.z)) moved = true;
  else if (game.tryMovePlayer(p.x, nz)) moved = true;
  if (moved) {
    p.facing = lerpAngle(p.facing, Math.atan2(dx, dz), 1 - Math.exp(-14 * dt));
  } else {
    game.moveTarget = null;
  }
  return moved;
}

// ===========================================================================
// Kamera
// ===========================================================================
function snapCamera() {
  const p = game.player;
  if (!p) return;
  cam.target.set(p.x, p.y + 1.65, p.z);
  updateCamera(0, true);
}

function updateCamera(dt, snap = false) {
  const p = game.player;
  if (!p) return;
  const desired = cam.target.copy ? { x: p.x, y: p.y + 1.65, z: p.z } : null;
  const k = snap ? 1 : 1 - Math.exp(-12 * dt);
  if (!cam.target || typeof cam.target.x !== 'number') cam.target = new THREE.Vector3();
  cam.target.x += (desired.x - cam.target.x) * k;
  cam.target.y += (desired.y - cam.target.y) * k;
  cam.target.z += (desired.z - cam.target.z) * k;
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  let cx = cam.target.x + Math.sin(cam.yaw) * cp * cam.dist;
  let cy = cam.target.y + sp * cam.dist;
  let cz = cam.target.z + Math.cos(cam.yaw) * cp * cam.dist;
  const floor = Math.max(groundHeight(cx, cz), WATER_Y) + 0.85;
  if (cy < floor) cy = floor;
  game.camera.position.set(cx, cy, cz);
  game.camera.lookAt(cam.target);
  syncCameraMatrices();
}

function updateAmbientCamera(time) {
  const a = time * 0.045 + 0.55;
  const cx = Math.sin(a) * 24;
  const cz = 20 + Math.cos(a) * 24;
  const cy = 9.5 + Math.sin(time * 0.17) * 1.3;
  game.camera.position.set(cx, cy, cz);
  game.camera.lookAt(0, 3.2, 20);
  syncCameraMatrices();
}

// ===========================================================================
// Aktualizacja sesji
// ===========================================================================
let botChatTimer = 3.5;
let pingTimer = 0;
let saveTimer = 0;
let announceFirstZone = false;
const _worldPlayer = new THREE.Vector3();

function seedBotChat() {
  const pick = [...BOT_CHAT].sort(() => Math.random() - 0.5).slice(0, 6);
  for (const m of pick) {
    game.ui.addChat({ ch: m.ch, name: m.name, text: m.text });
  }
  game.ui.addChat({ ch: 'system', name: '', text: 'Wskazówka: kliknij przeciwnika lub naciśnij Tab, aby wybrać cel. F — interakcja.' });
}

function updateGame(dt, time) {
  const s = game.state;
  const p = game.player;
  if (!s || !p) return;

  // czas gry
  s.stats.playTime = (s.stats.playTime || 0) + dt;

  // cooldowny i czasy
  game.basicCd = Math.max(0, game.basicCd - dt);
  game.basicAnimT = Math.max(0, game.basicAnimT - dt);
  for (let i = 0; i < game.cooldowns.length; i++) game.cooldowns[i] = Math.max(0, game.cooldowns[i] - dt);
  if (game.buffs.warcry > 0) game.buffs.warcry = Math.max(0, game.buffs.warcry - dt);
  if (game.buffs.slowT > 0) game.buffs.slowT = Math.max(0, game.buffs.slowT - dt);
  if (game.deathT > 0) game.deathT = Math.max(0, game.deathT - dt);

  updateTimers(dt);
  if (!game.active || !game.state) return;

  // regen
  if (p.alive && !game.deathPending) {
    const st = computeStats(s);
    if (s.hp > 0 && s.hp < st.maxHp) s.hp = Math.min(st.maxHp, s.hp + st.maxHp * st.regenHp * dt);
    if (s.mp < st.maxMp) s.mp = Math.min(st.maxMp, s.mp + st.maxMp * st.regenMp * dt);
  }

  // sterowanie ruchem
  let moved = false;
  let moveX = 0, moveZ = 0;
  const blocked = !p.alive || game.modalOpen || game.fishing?.active || game.deathPending || game.worldSettings.maintenance;
  if (!blocked) {
    const kx = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
    const ky = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
    const jx = joy.active ? joy.x : 0;
    const jy = joy.active ? -joy.y : 0;
    const ix = kx + jx;
    const iy = ky + jy;
    if (Math.abs(ix) > 0.02 || Math.abs(iy) > 0.02) {
      game.moveTarget = null;
      game.pendingTalk = null;
      // kamera: przód = (-sin yaw, -cos yaw), prawo = (cos yaw, -sin yaw)
      const fx = -Math.sin(cam.yaw), fz = -Math.cos(cam.yaw);
      const rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw);
      moveX = fx * iy + rx * ix;
      moveZ = fz * iy + rz * ix;
      const mag = Math.hypot(moveX, moveZ);
      if (mag > 1) { moveX /= mag; moveZ /= mag; }
      moved = movePlayerInput(dt, moveX, moveZ) || moved;
    }
    if (!moved && game.moveTarget) {
      moved = updateMoveTarget(dt) || moved;
    }
  }

  // podejście do celu / autom. atak
  p.movingAuto = false;
  if (!blocked) {
    const t = game.target;
    if (t && (!t.alive || Math.hypot(t.x - p.x, t.z - p.z) > 85)) {
      game.setTarget(null, { silent: true });
    }
    if (game.target && game.target.alive && (game.autoAttack || game.attackHeld)) {
      const t2 = game.target;
      const d = Math.hypot(t2.x - p.x, t2.z - p.z);
      const inR = d <= game.combat.stats.range + t2.radius + 0.6;
      if (!inR && !game.approachTarget) {
        if (d < 46) game.approachTarget = t2;
        else { game.approachTarget = null; game.autoAttack = false; }
      }
      if (inR) game.approachTarget = null;
    }
    if (game.attackHeld && !game.target) {
      const near = game.combat.ensureTarget(game.combat.stats.range + 6);
      if (near) { game.setTarget(near, { silent: true }); game.autoAttack = true; }
      else game.attackHeld = false;
    }
    game.combat.update(dt);
    if (p.movingAuto) moved = true;

    // automatyczne powtarzanie ataku podstawowego
    if (game.target && game.target.alive && (game.autoAttack || game.attackHeld) && game.basicCd <= 0.02) {
      const t2 = game.target;
      const d = Math.hypot(t2.x - p.x, t2.z - p.z);
      if (d <= game.combat.stats.range + t2.radius + 0.75) {
        game.combat.tryBasic();
      }
    }
  } else {
    game.approachTarget = null;
  }

  // pozycja i animacja bohatera
  p.y = groundHeight(p.x, p.z);
  const stats = computeStats(s);
  p.model.root.position.set(p.x, p.y, p.z);
  p.model.root.rotation.y = p.facing;
  if (!p.alive) {
    // animacja śmierci odtwarzana przez model
  }
  p.model.update(dt, time, moved && p.alive, clamp(stats.speed / 7, 0.65, 1.3));

  // encje, świat, efekty, rybołówstwo
  game.entities.update(dt, time, p);
  _worldPlayer.set(p.x, p.y, p.z);
  game.world.update(dt, time, _worldPlayer);
  game.fishing.update(dt);
  game.fx.update(dt, time);

  // pierścień celu
  const ring = game.targetRing;
  const t = game.target;
  if (ring) {
    if (t && t.alive) {
      ring.visible = true;
      ring.position.set(t.x, t.y + 0.09, t.z);
      const base = Math.max(1.1, t.radius * 1.45);
      const pulse = 1 + Math.sin(time * 5) * 0.045;
      ring.scale.setScalar(base * pulse);
      ring.rotation.z = time * 0.7;
      ring.material.color.set(t.def.boss ? '#ff7a45' : t.def.elite ? '#ffc65c' : t.def.stationary ? '#c28cff' : '#ffd36e');
      ring.material.opacity = 0.7 + Math.sin(time * 5) * 0.15;
    } else {
      ring.visible = false;
    }
  }

  // interakcja
  findInteract();

  // kamera
  updateCamera(dt);

  // HUD
  game.ui.updateHud(dt, time);

  // czat botów
  botChatTimer -= dt;
  if (botChatTimer <= 0) {
    botChatTimer = 11 + Math.random() * 9;
    const online = game.entities.bots.filter((b) => b.online);
    if (online.length) {
      const pool = Math.random() < 0.55 ? BOT_CHAT : BOT_REPLIES.map((text) => ({ ch: 'global', name: '', text }));
      const entry = pool[Math.floor(Math.random() * pool.length)];
      if (entry) {
        const bot = online[Math.floor(Math.random() * online.length)];
        const ch = entry.ch || (Math.random() < 0.75 ? 'global' : 'guild');
        const name = entry.name || bot.def.nick;
        const text = entry.text;
        game.ui.addChat({ ch, name, text });
      }
    }
  }

  // ping
  pingTimer -= dt;
  if (pingTimer <= 0) {
    pingTimer = 1.8 + Math.random() * 1.6;
    game.ui.setPing(Math.round(19 + Math.random() * 20));
    game.ui.setMetaOnline(1 + game.entities.bots.filter((b) => b.online).length);
  }

  // autozapis
  saveTimer += dt;
  if (saveTimer >= 15) {
    saveTimer = 0;
    saveGame(true);
  }
}

function onPlayerChat(channel, text) {
  if (!game.active || !game.state) return;
  if (channel === 'system') return;
  const online = game.entities?.bots.filter((b) => b.online) || [];
  if (!online.length) return;
  const delay = 900 + Math.random() * 1600;
  game.after(delay / 1000, () => {
    if (!game.active) return;
    const s = game.state.nick.toLowerCase();
    const names = ['witaj', 'cześć', 'hej', 'siema', 'pomoc', 'pomóż', 'gdzie', 'ktoś', 'szukam', 'kupię', 'sprzedam', 'polowanie', 'metin', 'boss', 'vorthrax', 'ryby', 'łowić'];
    const asks = names.some((n) => text.toLowerCase().includes(n));
    let bot = online[Math.floor(Math.random() * online.length)];
    if (channel === 'guild') {
      const pool = BOT_REPLIES.filter((r) => !/przodkowie|szlaku|masz rację/i.test(r));
      const reply = asks || Math.random() < 0.8
        ? pool[Math.floor(Math.random() * pool.length)]
        : BOT_REPLIES[Math.floor(Math.random() * BOT_REPLIES.length)];
      game.ui.addChat({ ch: 'guild', name: bot.def.nick, text: reply });
    } else {
      const reply = asks
        ? BOT_REPLIES[Math.floor(Math.random() * BOT_REPLIES.length)]
        : (Math.random() < 0.7 ? BOT_REPLIES[Math.floor(Math.random() * BOT_REPLIES.length)] : '...');
      const other = Math.random() < 0.35 ? online.filter((b) => b !== bot) : [];
      const speaker = other.length ? other[Math.floor(Math.random() * other.length)] : bot;
      game.ui.addChat({ ch: 'global', name: speaker.def.nick, text: reply });
    }
    void s;
  });
}

game.onPlayerChat = onPlayerChat;

// ===========================================================================
// Pętla animacji
// ===========================================================================
let elapsed = 0;
let frameErrors = 0;
let lastFrameAt = performance.now();

function animate(now = performance.now()) {
  window.requestAnimationFrame(animate);
  try {
    const rawDt = (now - lastFrameAt) / 1000;
    lastFrameAt = now;
    const dt = Math.min(0.05, Math.max(0.0001, rawDt > 0 ? rawDt : 0.016));
    elapsed += dt;
    if (game.active && game.state && game.player) {
      updateGame(dt, elapsed);
    } else {
      updateAmbientCamera(elapsed);
      _worldPlayer.set(0, 0, 20);
      game.world.update(dt, elapsed, _worldPlayer);
      if (game.modals?.current === 'death') {
        // nic — modal śmierci jest obsługiwany przez przyciski
      }
    }
    game.renderer.render(game.scene, game.camera);
  } catch (err) {
    frameErrors++;
    if (frameErrors <= 3) console.error('frame error', err);
  }
}

// ===========================================================================
// Start aplikacji
// ===========================================================================
function refreshIconsSafe(root = document) {
  try { refresh(root); } catch (err) { console.warn('icons', err); }
}

function boot() {
  const isApp = /KronikiAetherii/i.test(navigator.userAgent || '');
  if (isApp) {
    document.body.classList.add('in-app');
    $('#link-apk')?.classList.add('hidden');
    if (startNote) startNote.textContent = 'Aplikacja offline — wszystkie pliki gry są zapisane na tym urządzeniu.';
  }
  $('#btn-rotate-dismiss')?.addEventListener('click', () => {
    rotateHintDismissed = true;
    updateOrientationHint();
  });
  try {
    initEngine();
  } catch (err) {
    console.error('Nie udało się zainicjalizować świata:', err);
    const txt = $('#loading-text');
    if (txt) txt.textContent = 'Nie udało się uruchomić grafiki 3D (WebGL). Spróbuj włączyć akcelerację sprzętową lub odświeżyć stronę.';
    return;
  }
  bindAuthScreen();
  showAuthScreen();
  renderStart();
  applyAudioSettings();
  refreshIconsSafe();
  updateOrientationHint();
  // ukryj ekran ładowania po pierwszej klatce
  window.requestAnimationFrame(() => {
    loadingScreen?.classList.add('fade');
    window.setTimeout(() => loadingScreen?.remove?.(), 700);
  });
  animate();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.active) saveGame(true);
  });
  window.addEventListener('beforeunload', () => {
    if (game.active) saveGame(true);
  });
  window.addEventListener('pointerdown', () => { if (game.active) sound.unlock(); }, { passive: true });
}

// globalny uchwyt diagnostyczny (przydatny w testach)
window.__AETHERIA__ = game;

boot();
