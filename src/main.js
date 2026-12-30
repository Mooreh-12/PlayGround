// WYSPA ŚWIT — main game loop, player, combat, quests, save system and input.
import * as THREE from 'three';
import '@fontsource/bebas-neue';
import '@fontsource-variable/manrope';
import './style.css';
import {
  SAVE_KEY, ITEMS, WEAPONS, RECIPES, CONSUMABLE_PRIORITY, SKILLS,
  ENEMIES, CAMPFIRES, TOWER_DEFS, TOWER_COST, NOTES, DIALOGUES,
  MAIN_QUESTS, xpNeeded, regionAt,
} from './data.js';
import {
  World, clamp, lerp, heightAt, mulberry32,
} from './world.js';
import {
  buildPlayerModel, buildWeaponMesh, buildEnemyModel, updateEnemyHpBar,
} from './models.js';
import { GameUI, recipeOutputId } from './ui.js';
import { AudioEngine } from './audio.js';
import { t, tf, setLang } from './i18n.js';

const MUTE_KEY = 'wyspa_swit_muted_v1';
const LANDSCAPE_KEY = 'wyspa_swit_landscape_v1';
const SAVE_VERSION = 2;
const AUTOSAVE_INTERVAL = 10;
const Y_AXIS = new THREE.Vector3(0, 1, 0);

const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
const angleDiff = (a, b) => {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));

// Classic isometric projection: 45° yaw and ~35.26° pitch (camera sits on the (1,1,1) diagonal).
const ISO_YAW = Math.PI / 4;
const ISO_PITCH = Math.atan(Math.SQRT1_2);
const ISO_OX = Math.sin(ISO_YAW) * Math.cos(ISO_PITCH);
const ISO_OY = Math.sin(ISO_PITCH);
const ISO_OZ = Math.cos(ISO_YAW) * Math.cos(ISO_PITCH);
const CAM_DIST = 120;
const ZOOM_MIN = 0.62;
const ZOOM_MAX = 1.65;

// Enemy population per region. Positions are sampled inside the radius.
const SPAWN_AREAS = [
  { x: 2, z: 27, r: 13, count: 5, types: ['shambler', 'shambler', 'runner', 'shambler', 'runner'] },
  { x: 46, z: 16, r: 13, count: 7, types: ['shambler', 'runner', 'spitter', 'brute', 'shambler', 'runner', 'spitter'] },
  { x: -44, z: 37, r: 11, count: 6, types: ['shambler', 'runner', 'brute', 'runner', 'shambler', 'spitter'] },
  { x: -15, z: -37, r: 15, count: 7, types: ['shambler', 'spitter', 'brute', 'runner', 'shambler', 'spitter', 'brute'] },
  { x: 9, z: 65, r: 11, count: 4, types: ['shambler', 'runner', 'spitter', 'shambler'] },
  { x: -12, z: 8, r: 11, count: 3, types: ['shambler', 'runner', 'shambler'] },
];

// Extra goodies hidden in the four special chests.
const CHEST_BONUS = {
  chest_forest: { cloth: 2, canned: 1, wood: 2 },
  chest_beach: { cloth: 2, apteczka: 1, relic: 1 },
  chest_city: { electronics: 2, scrap: 3, crystal: 1 },
  chest_bog: { crystal: 1, relic: 1, cloth: 1 },
};

const DEBRIS_COLORS = {
  crate: 0xb07a45, barrel: 0xa87443, fence: 0xa87443, table: 0xa87443, chair: 0xa87443,
  mailbox: 0x9aa5ab, trash: 0x78878b, sign: 0xb07a45, vending: 0x5fb6c4, tv: 0x51636a,
  computer: 0x51636a, car: 0x6f8d98, grave: 0xaaa28e, bush: 0x7fa54f, mushroom: 0xe7a56d,
  amber: 0xffb23e, crystal: 0x7aecdf, totem: 0x8a6a50, chest: 0xd6a14a,
};

class Game {
  constructor() {
    this.audio = new AudioEngine();
    try { this.audio.muted = localStorage.getItem(MUTE_KEY) === '1'; } catch { /* ignore */ }

    this.input = { joyX: 0, joyY: 0, joyActive: false, touchAttack: false };
    this.modal = 'loading';
    this.state = null;
    this.world = null;
    this.ui = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.playerModel = null;
    this.weaponMesh = null;

    this.enemies = [];
    this.projectiles = [];
    this.effects = [];
    this.telegraphs = [];
    this.particles = [];
    this.particleMats = new Map();
    this.orbMats = new Map();

    this.player = {
      x: 0, z: 49.2, y: 0, facing: Math.PI, radius: 0.42,
      walk: 0, moving: false, invuln: 0, dodgeT: 0, dodgeDur: 0.28, dodgeX: 0, dodgeZ: 0,
    };
    this.stamina = 100;
    this.staminaDelay = 0;

    this.cam = { yaw: ISO_YAW, pitch: ISO_PITCH, zoom: 1, shake: 0, tx: 0, ty: 0, tz: 0, ready: false };
    this._viewH = 0;
    this._viewA = 0;
    this._viewCur = null;
    this.keys = new Set();
    this.pad = null;
    this.padPrev = [];
    this.padNavDir = null;
    this.padNavNext = 0;
    this.padPrevModal = false;
    this.padConnected = false;
    this._nativeFullscreen = true;
    this.landscapePreferred = false;
    try { this.landscapePreferred = localStorage.getItem(LANDSCAPE_KEY) === '1'; } catch { /* ignore */ }
    this.dragId = null;
    this.dragMoved = 0;
    this.dragX = 0;
    this.dragY = 0;
    this.dragButton = 0;
    this.mouseAttackHeld = false;
    this.lastPointerType = 'mouse';

    this.time = 0;
    this.lastAttack = -10;
    this.attackAnim = 0;
    this.attackDur = 0.3;
    this.swingDir = 1;
    this.bombCd = 0;
    this.healMsgCd = 0;
    this.dodgeMsgCd = 0;
    this.hungerWarned = false;
    this.restartArmedAt = -99999;
    this.endTimer = -1;

    this.prompt = null;
    this.currentRegion = null;
    this.regionTarget = null;
    this.regionTimer = 0;
    this.hudAcc = 0;
    this.saveAcc = 0;

    this.lastT = 0;
    this.lowPower = false;
    this._v = new THREE.Vector3();

    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);
    this.onResize = this.onResize.bind(this);
    this.onBlur = this.onBlur.bind(this);
  }

  // ===================================================================
  //  BOOT
  // ===================================================================
  async boot() {
    this.canvas = document.getElementById('scene');
    this.ui = new GameUI(this);
    this.ui.setSoundIcon(this.audio.muted);
    this.ui.setLoadingText(t('ui.loading.wake'));

    const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    this.lowPower = coarse || window.innerWidth <= 820 || (navigator.hardwareConcurrency || 8) <= 4;

    await nextFrame();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: this.canvas, antialias: !this.lowPower, powerPreference: 'high-performance',
      });
    } catch (err) {
      this.ui.setLoadingText(t('ui.loading.noWebgl'));
      throw err;
    }
    this.renderer = renderer;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.lowPower ? 1.35 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = this.lowPower ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    this.scene = new THREE.Scene();
    // Isometric orthographic camera — no perspective distortion, fixed 45° viewing angle.
    this.camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 800);
    this.applyCameraView(15);
    this.camera.position.set(ISO_OX * CAM_DIST, ISO_OY * CAM_DIST, ISO_OZ * CAM_DIST);
    this.camera.lookAt(0, 0, 0);

    this.ui.setLoadingText(t('ui.loading.raise'));
    await nextFrame();

    // Build the island in a couple of slices so the loading text can paint.
    this.world = new World(this.scene, { lowPower: this.lowPower });
    this.ui.setLoadingText(t('ui.loading.tune'));
    await nextFrame();

    this.setupSharedAssets();
    this.setupPlayer();
    this.setupTitleAmbient();
    this.bindInput();
    this.onResize();
    window.addEventListener('resize', this.onResize);
    window.addEventListener('beforeunload', () => { if (this.state && this.state.hp > 0) this.saveGame(false); });
    window.addEventListener('pagehide', () => { if (this.state && this.state.hp > 0) this.saveGame(false); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state && this.state.hp > 0) this.saveGame(false);
    });
    document.addEventListener('fullscreenchange', () => this.ui.updateSystemState(true));
    document.addEventListener('webkitfullscreenchange', () => this.ui.updateSystemState(true));
    window.addEventListener('gamepadconnected', () => this.syncPadConnection());
    window.addEventListener('gamepaddisconnected', () => this.syncPadConnection());

    // Warm up shaders before revealing the title.
    this.updateCamera(0.016);
    this.renderer.compile(this.scene, this.camera);
    this.renderer.render(this.scene, this.camera);

    this.ui.hideLoading();
    this.modal = 'title';
    this.ui.showTitle();
    this.ui.syncChrome();
    this.initSystemPreferences();
    this.syncPadConnection();
    this.ui.updateSystemState();

    this.lastT = performance.now();
    const loop = (now) => {
      this.frame(now);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    window.__wyspa = this;
  }

  setupSharedAssets() {
    // Shared geometry/materials used by all transient effects.
    this._particleGeo = new THREE.BoxGeometry(0.17, 0.17, 0.17);
    this._ringGeo = new THREE.RingGeometry(0.8, 1, 44);
    this._orbGeo = new THREE.IcosahedronGeometry(1, 0);
    this._bombGeo = new THREE.IcosahedronGeometry(0.17, 0);
    this._bombMat = new THREE.MeshStandardMaterial({ color: 0x2a3033, roughness: 0.55, metalness: 0.35, flatShading: true });
    this._bombGlowGeo = new THREE.SphereGeometry(0.065, 6, 4);
    this._bombGlowMat = new THREE.MeshBasicMaterial({ color: 0xffb24a });
    this._hpQ = new THREE.Quaternion();
    this._tmpQ = new THREE.Quaternion();
    this._startPos = { x: 0, z: 49.2, facing: Math.PI };
  }

  setupPlayer() {
    this.playerModel = buildPlayerModel();
    this.scene.add(this.playerModel);
    // Weapon is held diagonally upward in the right hand.
    this.playerModel.userData.weaponMount.rotation.set(-1.12, 0, -0.12);
    this.setWeaponMesh('kij');
    this.player.x = this._startPos.x;
    this.player.z = this._startPos.z;
    this.player.facing = this._startPos.facing;
    this.playerModel.position.set(this.player.x, heightAt(this.player.x, this.player.z), this.player.z);
    this.playerModel.rotation.y = this.player.facing;
  }

  setupTitleAmbient() {
    // A couple of demo bobbing monsters make the title vista feel alive.
    this.titleEnemies = [];
    for (const [type, x, z] of [['shambler', 16, 34], ['runner', -8, 30], ['shambler', -3, 25]]) {
      const def = ENEMIES[type];
      const model = buildEnemyModel(type, def);
      model.position.set(x, heightAt(x, z), z);
      model.rotation.y = Math.random() * Math.PI * 2;
      this.scene.add(model);
      this.titleEnemies.push({ model, x, z, y: heightAt(x, z), def, type, t: Math.random() * 5, dir: Math.random() < 0.5 ? 1 : -1 });
    }
  }

  setWeaponMesh(id) {
    const mount = this.playerModel.userData.weaponMount;
    for (let i = mount.children.length - 1; i >= 0; i--) mount.remove(mount.children[i]);
    this.weaponMesh = buildWeaponMesh(id);
    mount.add(this.weaponMesh);
  }

  // ===================================================================
  //  STATE & SAVE
  // ===================================================================
  defaultState() {
    return {
      v: SAVE_VERSION,
      level: 1, xp: 0, skillPoints: 0,
      hp: 100, hunger: 100,
      weapon: 'kij',
      weapons: { kij: true },
      skills: { sila: 0, kondycja: 0, zwinnosc: 0, zlomiarz: 0 },
      inv: {
        scrap: 0, wood: 0, cloth: 0, electronics: 0, herbs: 0, mushroom: 0,
        canned: 0, fish: 0, crystal: 0, amber: 0, relic: 0,
        apteczka: 0, grilled_fish: 0, firecracker: 0,
      },
      quests: {
        stage: 'q_talk', craftedAxe: false, amberOffered: false,
        amberFound: 0, amberDone: false, bossDefeated: false,
      },
      bonusHp: 0,
      towers: { city: false, forest: false, bog: false },
      campfires: { camp: true, forest: false, bog: false, city: false },
      notes: {},
      brokenProps: {},
      playTime: 0,
      stats: { kills: 0, broken: 0, crafted: 0, deaths: 0 },
      x: this._startPos.x, z: this._startPos.z, facing: this._startPos.facing,
      savedAt: 0,
    };
  }

  normalizeState(raw) {
    const def = this.defaultState();
    const s = { ...def, ...raw };
    s.v = SAVE_VERSION;
    s.inv = { ...def.inv, ...(raw.inv || {}) };
    s.weapons = { ...def.weapons, ...(raw.weapons || {}) };
    s.skills = { ...def.skills, ...(raw.skills || {}) };
    s.quests = { ...def.quests, ...(raw.quests || {}) };
    s.towers = { ...def.towers, ...(raw.towers || {}) };
    s.campfires = { ...def.campfires, ...(raw.campfires || {}) };
    s.stats = { ...def.stats, ...(raw.stats || {}) };
    s.notes = { ...(raw.notes || {}) };
    s.brokenProps = { ...(raw.brokenProps || {}) };
    s.level = Math.max(1, Math.floor(Number(s.level) || 1));
    s.xp = Math.max(0, Number(s.xp) || 0);
    s.skillPoints = Math.max(0, Math.floor(Number(s.skillPoints) || 0));
    s.bonusHp = Math.max(0, Number(s.bonusHp) || 0);
    s.playTime = Math.max(0, Number(s.playTime) || 0);
    if (!WEAPONS[s.weapon] || !s.weapons[s.weapon]) s.weapon = 'kij';
    s.weapons.kij = true;
    for (const k of Object.keys(s.inv)) s.inv[k] = Math.max(0, Math.floor(Number(s.inv[k]) || 0));
    for (const k of Object.keys(s.skills)) s.skills[k] = clamp(Math.floor(Number(s.skills[k]) || 0), 0, 4);
    if (!MAIN_QUESTS[s.quests.stage]) s.quests.stage = 'q_talk';
    s.hp = clamp(Number(s.hp) || 1, 1, 100 + 22 * s.skills.kondycja + s.bonusHp);
    s.hunger = clamp(Number(s.hunger) || 100, 0, 100);
    if (!Number.isFinite(s.x) || !Number.isFinite(s.z)) { s.x = def.x; s.z = def.z; }
    s.x = clamp(s.x, -92, 92); s.z = clamp(s.z, -92, 92);
    s.facing = Number.isFinite(Number(s.facing)) ? Number(s.facing) : def.facing;
    return s;
  }

  hasSave() {
    try {
      const txt = localStorage.getItem(SAVE_KEY);
      if (!txt) return false;
      const raw = JSON.parse(txt);
      return !!(raw && typeof raw === 'object' && Number(raw.v) >= 1);
    } catch { return false; }
  }

  saveGame(manual = false) {
    const s = this.state;
    if (!s) return;
    if (s.hp <= 0) {
      if (manual) this.ui.toast(t('ui.msg.saveFight'), 'lock', 'red', 2000);
      return;
    }
    s.v = SAVE_VERSION;
    s.x = this.player.x; s.z = this.player.z; s.facing = this.player.facing;
    s.savedAt = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(s));
    } catch {
      if (manual) this.ui.toast(t('ui.msg.saveFailed'), 'lock', 'red', 2600);
      return;
    }
    this.saveAcc = 0;
    if (manual) {
      this.audio.play('pickup', { pitch: 3 });
      this.ui.toast(t('ui.msg.saved'), 'check', 'green', 2000);
    }
  }

  // ===================================================================
  //  FULLSCREEN, ORIENTATION & GAMEPAD CONNECTION
  // ===================================================================
  initSystemPreferences() {
    const bridge = window.AndroidGame;
    if (bridge && typeof bridge.isFullscreen === 'function') {
      try { this._nativeFullscreen = !!bridge.isFullscreen(); } catch { /* ignore */ }
    }
    if (this.landscapePreferred) {
      if (bridge && typeof bridge.setLandscape === 'function') {
        try { bridge.setLandscape(true); } catch { /* ignore */ }
      } else {
        this.applyOrientation(true);
      }
    }
  }

  fullscreenActive() {
    const bridge = window.AndroidGame;
    if (bridge && typeof bridge.isFullscreen === 'function') {
      try { return !!bridge.isFullscreen(); } catch { return this._nativeFullscreen; }
    }
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  async enterFullscreen() {
    const bridge = window.AndroidGame;
    if (bridge && typeof bridge.setFullscreen === 'function') {
      bridge.setFullscreen(true);
      this._nativeFullscreen = true;
      this.ui.updateSystemState(true);
      return true;
    }
    if (document.fullscreenElement || document.webkitFullscreenElement) return true;
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!req) return false;
    try {
      if (el.requestFullscreen) await el.requestFullscreen({ navigationUI: 'hide' });
      else await req.call(el);
      this.ui.updateSystemState(true);
      return true;
    } catch { return false; }
  }

  async exitFullscreen() {
    const bridge = window.AndroidGame;
    if (bridge && typeof bridge.setFullscreen === 'function') {
      bridge.setFullscreen(false);
      this._nativeFullscreen = false;
      this.ui.updateSystemState(true);
      return;
    }
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (!exit || !(document.fullscreenElement || document.webkitFullscreenElement)) return;
    try { await exit.call(document); } catch { /* ignore */ }
    this.ui.updateSystemState(true);
  }

  async toggleFullscreen() {
    this.audio.init();
    if (!this.audio.muted) this.audio.play('ui');
    if (this.fullscreenActive()) {
      await this.exitFullscreen();
    } else {
      const ok = await this.enterFullscreen();
      if (!ok) this.ui.toast(t('ui.msg.fullscreenFail'), 'fullscreen', 'red', 3200);
    }
    this.ui.updateSystemState(true);
  }

  toggleLandscape() {
    this.audio.init();
    if (!this.audio.muted) this.audio.play('ui');
    this.landscapePreferred = !this.landscapePreferred;
    try { localStorage.setItem(LANDSCAPE_KEY, this.landscapePreferred ? '1' : '0'); } catch { /* ignore */ }
    this.applyOrientation();
    this.ui.updateSystemState(true);
    this.ui.toast(
      t(this.landscapePreferred ? 'ui.msg.landscapeOn' : 'ui.msg.landscapeOff'),
      'rotate',
      this.landscapePreferred ? 'green' : '',
      2200,
    );
  }

  async applyOrientation(silent = false) {
    const bridge = window.AndroidGame;
    if (bridge && typeof bridge.setLandscape === 'function') {
      try { bridge.setLandscape(this.landscapePreferred); } catch { /* ignore */ }
      return;
    }
    const so = window.screen && window.screen.orientation;
    if (!this.landscapePreferred) {
      if (so && so.unlock) { try { so.unlock(); } catch { /* ignore */ } }
      return;
    }
    if (!so || typeof so.lock !== 'function') {
      if (!silent) this.ui.toast(t('ui.msg.landscapeUnsupported'), 'rotate', 'red', 3400);
      return;
    }
    try {
      await so.lock('landscape');
      return;
    } catch { /* usually requires fullscreen on mobile browsers */ }
    const mobile = this.ui.isTouch || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
    if (mobile && !this.fullscreenActive()) {
      try {
        if (await this.enterFullscreen()) {
          await so.lock('landscape');
          return;
        }
      } catch { /* fall through */ }
    }
    if (!silent) this.ui.toast(t('ui.msg.landscapeUnsupported'), 'rotate', 'red', 3400);
  }

  syncPadConnection() {
    let connected = false;
    try {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const p of pads) if (p && p.connected) { connected = true; break; }
    } catch { /* ignore */ }
    this.setPadConnected(connected);
  }

  setPadConnected(connected) {
    if (this.padConnected === connected) return;
    this.padConnected = connected;
    if (this.ui) this.ui.setGamepadConnected(connected);
  }

  applyWorldState() {
    const s = this.state, w = this.world;
    if (!s || !w) return;
    for (const p of w.props) {
      if (s.brokenProps[p.id]) w.destroyProp(p);
      else w.restoreProp(p);
    }
    for (const cf of w.campfires) w.setCampfireActive(cf.id, !!s.campfires[cf.id]);
    for (const t of w.towers) {
      const on = !!s.towers[t.id];
      s.towers[t.id] = on;
      w.setTowerActive(t.id, on);
    }
    for (const n of w.notes) {
      n.collected = !!s.notes[n.id];
      n.diamond.visible = !n.collected;
      n.halo.visible = !n.collected;
    }
    for (const f of w.fishing) f.cooldown = 0;
    const allTowers = TOWER_DEFS.every((t) => s.towers[t.id]);
    if (allTowers) {
      w.openBarrier(true);
    } else {
      w.barrierActive = true;
      w.barrierFade = 0;
      if (w.barrierGroup) { w.barrierGroup.visible = true; w.barrierGroup.scale.set(1, 1, 1); }
      if (w.barrierUniforms) w.barrierUniforms.uOpacity.value = 1;
    }
  }

  resetTransient() {
    this.stamina = this.maxStamina();
    this.staminaDelay = 0;
    this.lastAttack = -10;
    this.attackAnim = 0;
    this.bombCd = 0;
    this.endTimer = -1;
    this.player.invuln = 0;
    this.player.dodgeT = 0;
    this.player.moving = false;
    this.player.walk = 0;
    this.prompt = null;
    this.ui.setPrompt(null);
    this.clearProjectiles();
    this.clearEffects();
    this.ui.clearFloaters();
    this.hungerWarned = false;
    this.saveAcc = 0;
    this.hudAcc = 0;
    this.cam.shake = 0;
    this.cam.ready = false;
    this.clearEnemies();
    this.dodgeMsgCd = 0;
    if (this.titleEnemies) {
      for (const te of this.titleEnemies) this.scene.remove(te.model);
      this.titleEnemies = null;
    }
  }

  startNewGame() {
    if (!this.world) return;
    this.audio.init();
    if (this.audio.ctx) this.audio.setMuted(this.audio.muted);
    this.ui.closeAllOverlays();
    this.ui.hideDeath();
    this.ui.hideEnding();
    this.modal = null;
    this.state = this.defaultState();
    this.resetTransient();
    this.applyWorldState();
    this.player.x = this.state.x; this.player.z = this.state.z; this.player.facing = this.state.facing;
    this.cam.yaw = ISO_YAW; this.cam.pitch = ISO_PITCH; this.cam.zoom = 1;
    this.cam.tx = this.player.x; this.cam.tz = this.player.z; this.cam.ty = heightAt(this.player.x, this.player.z) + 1.4;
    this.audio.intensity = 0.08;
    this.ui.hideTitle();
    this.ui.showHUD();
    this.ui.syncChrome();
    this.spawnEnemies();
    this.setWeaponMesh(this.state.weapon);
    this.hudAcc = 1;
    this.saveGame(false);
    const reg = regionAt(this.player.x, this.player.z);
    this.currentRegion = reg ? reg.id : null;
    this.ui.showBanner(reg);
    this.ui.toast(t('ui.msg.newGameQuest'), 'quest', 'quest', 3400);
    this.ui.toast(
      t(this.ui.isTouch ? 'ui.msg.controlsTouch' : 'ui.msg.controlsKeys'),
      'interact', '', 5200,
    );
  }

  continueGame() {
    if (!this.world) return;
    let raw;
    try {
      const txt = localStorage.getItem(SAVE_KEY);
      if (!txt) { this.startNewGame(); return; }
      raw = JSON.parse(txt);
    } catch { this.startNewGame(); return; }

    this.audio.init();
    if (this.audio.ctx) this.audio.setMuted(this.audio.muted);
    this.ui.closeAllOverlays();
    this.ui.hideDeath();
    this.ui.hideEnding();
    this.modal = null;
    this.state = this.normalizeState(raw);

    // Repair quest progression if an older save was mid-transition.
    const s = this.state, q = s.quests;
    const allTowers = TOWER_DEFS.every((t) => s.towers[t.id]);
    if (s.weapons.topor) q.craftedAxe = true;
    if (q.bossDefeated) q.stage = 'q_done';
    else if (allTowers && (q.stage === 'q_gather' || q.stage === 'q_towers')) q.stage = 'q_boss';
    else if (q.craftedAxe && q.stage === 'q_gather') q.stage = 'q_towers';
    const brokenAmber = this.world.props.filter((p) => p.kind === 'amber' && s.brokenProps[p.id]).length;
    q.amberFound = Math.max(q.amberFound || 0, brokenAmber);

    this.resetTransient();
    this.applyWorldState();
    this.player.x = s.x; this.player.z = s.z; this.player.facing = s.facing;
    if (this.world.blocked(this.player.x, this.player.z, this.player.radius)) {
      this.player.x = this._startPos.x; this.player.z = this._startPos.z; this.player.facing = this._startPos.facing;
    }
    this.cam.yaw = ISO_YAW; this.cam.pitch = ISO_PITCH; this.cam.zoom = 1;
    this.cam.tx = this.player.x; this.cam.tz = this.player.z; this.cam.ty = heightAt(this.player.x, this.player.z) + 1.4;
    this.audio.intensity = 0.08;
    this.ui.hideTitle();
    this.ui.showHUD();
    this.ui.syncChrome();
    this.spawnEnemies();
    this.setWeaponMesh(s.weapon);
    this.hudAcc = 1;
    this.saveAcc = 0;
    const reg = regionAt(this.player.x, this.player.z);
    this.currentRegion = reg ? reg.id : null;
    this.ui.showBanner(reg);
    this.ui.toast(t('ui.msg.loaded'), 'check', 'green', 2200);
  }

  // ===================================================================
  //  INPUT
  // ===================================================================
  bindInput() {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);

    const cv = this.canvas;
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (this.dragId !== null) return;
      this.dragId = e.pointerId;
      this.dragMoved = 0;
      this.dragX = e.clientX; this.dragY = e.clientY;
      this.dragButton = e.button;
      this.lastPointerType = e.pointerType;
      try { cv.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      if (e.pointerType === 'mouse' && e.button === 0) this.mouseAttackHeld = true;
    });
    cv.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.dragId) return;
      const dx = e.clientX - this.dragX, dy = e.clientY - this.dragY;
      this.dragX = e.clientX; this.dragY = e.clientY;
      this.dragMoved += Math.abs(dx) + Math.abs(dy);
      // The isometric view is fixed; dragging no longer rotates the camera.
    });
    const endDrag = (e) => {
      if (e.pointerId !== this.dragId) return;
      this.dragId = null;
      this.mouseAttackHeld = false;
      try { cv.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    };
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);
    cv.addEventListener('lostpointercapture', (e) => { if (e.pointerId === this.dragId) { this.dragId = null; this.mouseAttackHeld = false; } });
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.cam.zoom = clamp(this.cam.zoom + e.deltaY * 0.0011, ZOOM_MIN, ZOOM_MAX);
    }, { passive: false });
  }

  onBlur() {
    this.keys.clear();
    this.input.touchAttack = false;
    this.mouseAttackHeld = false;
    this.dragId = null;
  }

  applyCameraView(viewHeight) {
    const cam = this.camera;
    if (!cam) return;
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    if (Math.abs(this._viewH - viewHeight) < 0.0005 && Math.abs(this._viewA - aspect) < 0.0005) return;
    this._viewH = viewHeight;
    this._viewA = aspect;
    const halfH = viewHeight * 0.5;
    cam.top = halfH;
    cam.bottom = -halfH;
    cam.left = -halfH * aspect;
    cam.right = halfH * aspect;
    cam.updateProjectionMatrix();
  }

  onResize() {
    if (!this.renderer || !this.camera) return;
    const w = window.innerWidth, h = Math.max(1, window.innerHeight);
    this.renderer.setSize(w, h, false);
    this._viewA = 0;
  }

  onKeyDown(e) {
    const code = e.code;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) e.preventDefault();
    if (e.repeat) {
      if (['Tab', 'KeyM', 'Escape', 'KeyE', 'KeyQ', 'KeyR', 'Space', 'Enter'].includes(code)) return;
    }
    this.keys.add(code);

    const ui = this.ui;
    if (code === 'KeyF' && !e.repeat) {
      this.toggleFullscreen();
      return;
    }
    if (code === 'Escape') {
      switch (this.modal) {
        case 'menu': ui.closeMenu(); break;
        case 'campfire': ui.closeCampfire(); break;
        case 'note': ui.closeNote(); break;
        case 'help': ui.closeHelp(); break;
        case 'dialogue': ui.advanceDialogue(); break;
        case null:
        case undefined:
          if (this.state) this.openMenu('more');
          break;
        default: break;
      }
      return;
    }
    if (this.modal === 'dialogue') {
      if (code === 'KeyE' || code === 'Space' || code === 'Enter') ui.advanceDialogue();
      return;
    }
    if (this.modal === 'title') {
      if (code === 'Enter') {
        if (this.hasSave()) this.continueGame(); else this.startNewGame();
      }
      return;
    }
    if (code === 'Tab') {
      if (this.modal === 'menu') ui.closeMenu();
      else if (!this.modal && this.state) this.openMenu('eq');
      return;
    }
    if (code === 'KeyM') {
      if (this.modal === 'menu') ui.closeMenu();
      else if (!this.modal && this.state) this.openMenu('map');
      return;
    }
    if (this.modal) return;
    if (!this.state) return;
    switch (code) {
      case 'KeyE': this.doInteract(); break;
      case 'KeyQ': this.tryHeal(); break;
      case 'KeyR': this.tryBomb(); break;
      case 'KeyJ': this.tryAttack(); break;
      case 'Space': this.tryDodge(); break;
      default: break;
    }
  }

  onKeyUp(e) {
    this.keys.delete(e.code);
  }

  pollGamepad(dt) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let pad = null;
    for (const p of pads) if (p && p.connected) { pad = p; break; }
    if (!pad) {
      this.setPadConnected(false);
      this.pad = null;
      this.padPrev = [];
      this.padNavDir = null;
      return;
    }
    this.setPadConnected(true);
    const dz = (v) => (Math.abs(v) < 0.22 ? 0 : (v - Math.sign(v) * 0.22) / 0.78);
    const ax = pad.axes;
    const lx = dz(ax[0] || 0), ly = dz(ax[1] || 0), rx = dz(ax[2] || 0), ry = dz(ax[3] || 0);
    const pressed = (i) => !!(pad.buttons[i] && pad.buttons[i].pressed);
    const just = (i) => pressed(i) && !this.padPrev[i];
    let anyInput = Math.abs(lx) > 0.45 || Math.abs(ly) > 0.45;
    for (let i = 0; i < pad.buttons.length && !anyInput; i++) if (pressed(i)) anyInput = true;
    if (anyInput) this.ui.padUIActive = true;

    if (this.state && !this.modal && this.state.hp > 0) {
      if (just(0)) this.doInteract();
      if (just(1) || just(5)) this.tryDodge();
      if (just(2) || just(7) || pressed(7)) this.tryAttack();
      if (just(3)) this.tryHeal();
      if (just(4)) this.tryBomb();
      if (just(8)) this.openMenu('map');
      if (just(9)) this.openMenu('more');
      if (just(10)) this.openMenu('eq');
      if (just(11)) this.toggleFullscreen();
      // Right stick zooms the isometric view (vertical axis).
      if (ry) this.cam.zoom = clamp(this.cam.zoom + ry * 0.95 * dt, ZOOM_MIN, ZOOM_MAX);
    } else if (this.modal) {
      // D-pad / left stick: move the selection around the active screen.
      let dir = null;
      const dpadJust = just(12) || just(13) || just(14) || just(15);
      if (just(12)) dir = 'up';
      else if (just(13)) dir = 'down';
      else if (just(14)) dir = 'left';
      else if (just(15)) dir = 'right';
      if (!dir && (Math.abs(lx) > 0.5 || Math.abs(ly) > 0.5)) {
        if (Math.abs(lx) >= Math.abs(ly)) dir = lx < 0 ? 'left' : 'right';
        else dir = ly < 0 ? 'up' : 'down';
      }
      if (dir) {
        const now = performance.now();
        if (dir !== this.padNavDir) {
          this.padNavDir = dir;
          this.padNavNext = now + 380;
          this.ui.padNav(dir);
        } else if (dpadJust) {
          this.ui.padNav(dir);
          this.padNavNext = now + 380;
        } else if (now >= this.padNavNext) {
          this.ui.padNav(dir);
          this.padNavNext = now + 130;
        }
      } else {
        this.padNavDir = null;
      }

      // Right stick scrolls the active list / screen content.
      if (Math.abs(rx) > 0.02 || Math.abs(ry) > 0.02) this.ui.padScroll(rx, ry, dt);

      // A / Cross activates the highlighted control.
      if (just(0)) this.ui.padActivate();
      // B / Circle and Start / Options close or go back.
      if (just(1) || just(9)) {
        if (this.modal === 'menu') this.ui.closeMenu();
        else if (this.modal === 'campfire') this.ui.closeCampfire();
        else if (this.modal === 'note') this.ui.closeNote();
        else if (this.modal === 'help') this.ui.closeHelp();
        else if (this.modal === 'dialogue') this.ui.advanceDialogue();
      }
      // LB / RB switch menu tabs.
      if (this.modal === 'menu') {
        if (just(4)) this.ui.padCycleTab(-1);
        if (just(5)) this.ui.padCycleTab(1);
      }
      if (just(11)) this.toggleFullscreen();
    }
    for (let i = 0; i < pad.buttons.length; i++) this.padPrev[i] = pressed(i);
    const dx = (pressed(15) ? 1 : 0) - (pressed(14) ? 1 : 0);
    const dy = (pressed(12) ? 1 : 0) - (pressed(13) ? 1 : 0);
    this.pad = { lx, ly, rx, ry, dx, dy };
  }

  getMoveAxes() {
    let mx = 0, my = 0;
    const k = this.keys;
    if (k.has('KeyW') || k.has('ArrowUp')) my += 1;
    if (k.has('KeyS') || k.has('ArrowDown')) my -= 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) mx -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) mx += 1;
    if (this.input.joyActive) { mx += this.input.joyX; my += this.input.joyY; }
    if (this.pad) { mx += this.pad.lx + this.pad.dx; my += -this.pad.ly + this.pad.dy; }
    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }
    return { mx, my, len: Math.min(1, len) };
  }

  // ===================================================================
  //  MAIN LOOP
  // ===================================================================
  frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastT) / 1000));
    this.lastT = now;
    this.time += dt;
    try {
      this.update(dt);
      this.renderer.render(this.scene, this.camera);
    } catch (err) {
      // Avoid a hard crash loop if something goes wrong in a frame.
      if (!this._errLogged) { this._errLogged = true; console.error('WYSPA ŚWIT — błąd klatki:', err); }
    }
  }

  update(dt) {
    this.pollGamepad(dt);
    const s = this.state;
    const active = !!s && !this.modal && s.hp > 0;

    // Auto-attack while holding the attack input.
    if (active) {
      if (this.keys.has('KeyJ') || this.input.touchAttack || (this.mouseAttackHeld && this.dragMoved < 8)) {
        this.tryAttack();
      }
      // Keyboard zoom for the isometric view.
      if (this.keys.has('KeyZ')) this.cam.zoom = clamp(this.cam.zoom - 0.9 * dt, ZOOM_MIN, ZOOM_MAX);
      if (this.keys.has('KeyX')) this.cam.zoom = clamp(this.cam.zoom + 0.9 * dt, ZOOM_MIN, ZOOM_MAX);
    }

    if (s) {
      if (active) {
        s.playTime += dt;
        this.updatePlayer(dt);
        this.updateEnemies(dt);
        this.updateProjectiles(dt);
        this.updateTimers(dt);
        this.updateRegion(dt);
        this.updateEffects(dt);
        for (const f of this.world.fishing) if (f.cooldown > 0) f.cooldown -= dt;
        if (!this.modal) this.updateInteractions();
        else this.ui.setPrompt(null);
        // Smooth combat music intensity.
        const anyAggro = this.enemies.some((e) => !e.dead && e.aggro);
        const target = anyAggro ? (this.enemies.some((e) => e.isBoss && !e.dead && e.aggro) ? 1 : 0.55) : 0.08;
        this.audio.intensity += (target - this.audio.intensity) * Math.min(1, dt * 2.5);
      } else {
        this.updateEffects(dt * 0.35);
        this.ui.setPrompt(null);
      }
      this.world.update(dt, this.player.x, this.player.z);
    } else {
      this.updateEffects(dt);
      this.world.update(dt, this.player.x, this.player.z);
      this.updateTitleEnemies(dt);
    }

    this.updateCamera(dt);
    this.updatePlayerVisual(dt);
    this.ui.updateFloaters(dt, this.camera);

    if (s && this.ui.hudShown) {
      this.hudAcc += dt;
      if (this.hudAcc >= 0.06) {
        this.hudAcc = 0;
        this.ui.updateHUD();
        this.ui.updateQuestCard();
        const boss = this.enemies.find((e) => e.isBoss && !e.dead);
        this.ui.updateBossBar(boss);
        this.ui.drawMinimap(dt);
      }
    }
  }

  updateTitleEnemies(dt) {
    if (!this.titleEnemies) return;
    for (const e of this.titleEnemies) {
      e.t += dt;
      // Slow patrol around their spawn point.
      const nx = e.x + Math.cos(e.t * 0.22) * 2.4 * e.dir;
      const nz = e.z + Math.sin(e.t * 0.17) * 2.0;
      const gy = heightAt(nx, nz);
      if (gy > 0.5) {
        e.model.position.set(nx, gy, nz);
        e.model.rotation.y = Math.atan2(Math.cos(e.t * 0.22) * e.dir, Math.cos(e.t * 0.17) * 0.8);
      }
      const u = e.model.userData;
      u.bodyGroup.position.y = Math.abs(Math.sin(e.t * 3.2)) * 0.06;
      u.hp.visible = false;
    }
  }

  applyViewSmooth(targetView, dt) {
    if (this._viewCur == null) this._viewCur = targetView;
    const k = dt > 0 ? 1 - Math.exp(-dt * 7) : 1;
    this._viewCur += (targetView - this._viewCur) * k;
    if (Math.abs(this._viewCur - targetView) < 0.01) this._viewCur = targetView;
    this.applyCameraView(this._viewCur);
  }

  updateCamera(dt) {
    const cam = this.camera;
    if (!cam) return;
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    // Title vista: fixed isometric angle with a slow, gentle pan over camp & lake.
    if (!this.state || this.modal === 'title') {
      const view = (aspect < 0.75 ? 60 : aspect < 1.05 ? 55 : 48) * (1 + Math.sin(this.time * 0.09) * 0.025);
      this.applyViewSmooth(view, dt);
      const drift = this.time * 0.05;
      const tx = 4 + Math.sin(drift) * 9;
      const ty = 2.2;
      const tz = 37 + Math.cos(drift * 0.72) * 7;
      cam.position.set(tx + ISO_OX * CAM_DIST, ty + ISO_OY * CAM_DIST, tz + ISO_OZ * CAM_DIST);
      cam.lookAt(tx, ty, tz);
      return;
    }
    const p = this.player;
    const gy = heightAt(p.x, p.z) + 1.45;
    if (!this.cam.ready) {
      this.cam.tx = p.x; this.cam.ty = gy; this.cam.tz = p.z; this.cam.ready = true;
    }
    const k = 1 - Math.exp(-dt * 9);
    this.cam.tx += (p.x - this.cam.tx) * k;
    this.cam.ty += (gy - this.cam.ty) * k;
    this.cam.tz += (p.z - this.cam.tz) * k;

    const baseView = aspect < 0.75 ? 17.5 : aspect < 1.05 ? 16.5 : 15;
    this.applyViewSmooth(baseView * this.cam.zoom, dt);

    let shakeX = 0, shakeY = 0, shakeZ = 0;
    if (this.cam.shake > 0) {
      this.cam.shake = Math.max(0, this.cam.shake - dt * 2.2);
      const m = this.cam.shake * this.cam.shake * 0.55;
      shakeX = (Math.random() - 0.5) * m;
      shakeY = (Math.random() - 0.5) * m;
      shakeZ = (Math.random() - 0.5) * m;
    }
    cam.position.set(
      this.cam.tx + ISO_OX * CAM_DIST + shakeX,
      this.cam.ty + ISO_OY * CAM_DIST + shakeY,
      this.cam.tz + ISO_OZ * CAM_DIST + shakeZ,
    );
    cam.lookAt(this.cam.tx, this.cam.ty + 0.1, this.cam.tz);
  }

  // ===================================================================
  //  PLAYER
  // ===================================================================
  readMoveDir() {
    const { mx, my, len } = this.getMoveAxes();
    if (len < 0.04) return null;
    const yaw = this.cam.yaw;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    let dx = fx * my + rx * mx;
    let dz = fz * my + rz * mx;
    const l = Math.hypot(dx, dz) || 1;
    dx /= l; dz /= l;
    return { dx, dz, mag: Math.min(1, len) };
  }

  updatePlayer(dt) {
    const s = this.state, p = this.player;
    if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
    const dir = this.readMoveDir();
    p.moving = false;

    if (p.dodgeT > 0) {
      p.dodgeT = Math.max(0, p.dodgeT - dt);
      const sp = 14.5 * (p.dodgeT > 0 ? 1 : 0);
      const res = this.world.tryMove(p.x, p.z, p.dodgeX * sp * dt, p.dodgeZ * sp * dt, p.radius);
      p.x = res.x; p.z = res.z;
      p.facing = Math.atan2(p.dodgeX, p.dodgeZ);
      p.moving = true;
      if (Math.random() < dt * 22) {
        this.spawnBurst(p.x - p.dodgeX * 0.3, heightAt(p.x, p.z) + 0.25, p.z - p.dodgeZ * 0.3, 0xe8dcc0, 1, 1.3);
      }
      return;
    }

    if (dir) {
      let speed = 5.3;
      if (this.attackAnim > 0) speed *= 0.52;
      if (s.hunger <= 0) speed *= 0.86;
      const res = this.world.tryMove(p.x, p.z, dir.dx * speed * dir.mag * dt, dir.dz * speed * dir.mag * dt, p.radius);
      p.x = res.x; p.z = res.z;
      p.moving = true;
      const want = Math.atan2(dir.dx, dir.dz);
      const diff = angleDiff(want, p.facing);
      p.facing += diff * Math.min(1, dt * 14);
    }
    p.y = heightAt(p.x, p.z);
  }

  updatePlayerVisual(dt) {
    if (!this.playerModel) return;
    const p = this.player, u = this.playerModel.userData;
    const gy = heightAt(p.x, p.z);
    p.y = gy;
    this.playerModel.position.set(p.x, gy, p.z);
    this.playerModel.rotation.y = p.facing;

    const moving = p.moving && this.state && !this.modal;
    if (moving) p.walk += dt * (p.dodgeT > 0 ? 17 : 9.5);
    const sw = Math.sin(p.walk), cw = Math.cos(p.walk);
    const stride = moving ? 0.62 : 0;
    u.legL.rotation.x += (sw * stride - u.legL.rotation.x) * Math.min(1, dt * 16);
    u.legR.rotation.x += (-sw * stride - u.legR.rotation.x) * Math.min(1, dt * 16);
    u.visual.position.y = moving ? Math.abs(cw) * 0.055 : Math.sin(this.time * 1.8) * 0.015;
    u.armL.rotation.x += ((0.15 - sw * stride * 0.75) - u.armL.rotation.x) * Math.min(1, dt * 14);
    u.visual.rotation.z += ((p.dodgeT > 0 ? 0.22 : 0) - u.visual.rotation.z) * Math.min(1, dt * 14);

    if (this.attackAnim > 0) {
      this.attackAnim = Math.max(0, this.attackAnim - dt / Math.max(0.1, this.attackDur));
      const t = 1 - this.attackAnim; // 0..1
      let a;
      if (t < 0.28) a = -0.35 - (t / 0.28) * 2.05;
      else a = -2.4 + ((t - 0.28) / 0.72) * 2.25;
      u.armR.rotation.x = a;
      u.armR.rotation.z = 0.14 + this.swingDir * Math.sin(t * Math.PI) * 0.32;
      u.visual.rotation.y = this.swingDir * Math.sin(t * Math.PI) * 0.3;
    } else {
      u.armR.rotation.x += (-0.35 - u.armR.rotation.x) * Math.min(1, dt * 10);
      u.armR.rotation.z += (0.14 - u.armR.rotation.z) * Math.min(1, dt * 10);
      u.visual.rotation.y += (0 - u.visual.rotation.y) * Math.min(1, dt * 10);
    }
    // Flicker briefly while invulnerable after a hit (not while dodging).
    const blink = p.invuln > 0 && p.dodgeT <= 0 && this.state && !this.modal;
    u.visual.visible = !blink || Math.sin(this.time * 46) > -0.4;
  }

  updateTimers(dt) {
    const s = this.state, p = this.player;
    this.bombCd = Math.max(0, this.bombCd - dt);
    this.healMsgCd = Math.max(0, this.healMsgCd - dt);
    this.dodgeMsgCd = Math.max(0, this.dodgeMsgCd - dt);

    // Stamina regeneration.
    if (this.staminaDelay > 0) this.staminaDelay -= dt;
    else this.stamina = Math.min(this.maxStamina(), this.stamina + 17 * dt);

    // Hunger slowly drains; starvation hurts.
    s.hunger = Math.max(0, s.hunger - dt * 0.12);
    if (s.hunger < 20 && !this.hungerWarned) {
      this.hungerWarned = true;
      this.ui.toast(t('ui.msg.hungry'), 'canned', 'red', 3200);
    } else if (s.hunger > 32) this.hungerWarned = false;
    if (s.hunger <= 0) {
      s.hp -= dt * 1.3;
      if (s.hp <= 0) { s.hp = 0; this.die(); return; }
    }
    if (s.hp > this.maxHp()) s.hp = this.maxHp();

    // Autosave every ~10 seconds of play.
    this.saveAcc += dt;
    if (this.saveAcc >= AUTOSAVE_INTERVAL) this.saveGame(false);

    // Delayed ending after the boss falls.
    if (this.endTimer >= 0) {
      this.endTimer -= dt;
      if (this.endTimer <= 0) { this.endTimer = -1; this.triggerEnding(); }
    }
  }

  updateRegion(dt) {
    const reg = regionAt(this.player.x, this.player.z);
    if (!reg) return;
    if (!this.currentRegion) {
      this.currentRegion = reg.id; this.regionTarget = reg; this.regionTimer = 0.8;
    } else if (reg.id !== this.currentRegion) {
      this.currentRegion = reg.id; this.regionTarget = reg; this.regionTimer = 0.5;
    }
    if (this.regionTimer > 0) {
      this.regionTimer -= dt;
      if (this.regionTimer <= 0 && this.regionTarget) {
        this.ui.showBanner(this.regionTarget);
        this.regionTarget = null;
      }
    }
  }

  // ===================================================================
  //  STATS / PROGRESSION
  // ===================================================================
  maxHp() {
    const s = this.state;
    if (!s) return 100;
    return 100 + 22 * (s.skills.kondycja || 0) + (s.bonusHp || 0);
  }

  maxStamina() {
    const s = this.state;
    if (!s) return 100;
    return 100 + 16 * (s.skills.zwinnosc || 0);
  }

  addXp(n, pos = null) {
    const s = this.state;
    if (!s || !n) return;
    s.xp += n;
    if (pos) this.ui.addFloater(pos, `+${n} XP`, 'xp');
    while (s.xp >= xpNeeded(s.level)) {
      s.xp -= xpNeeded(s.level);
      s.level += 1;
      s.skillPoints = (s.skillPoints || 0) + 1;
      s.hp = Math.min(this.maxHp(), s.hp + 35);
      this.audio.play('levelup');
      this.ui.toast(tf('ui.msg.levelUp', { level: s.level }), 'star', 'quest', 3600);
      this.ui.addFloater({ x: this.player.x, y: heightAt(this.player.x, this.player.z) + 2.5, z: this.player.z }, t('ui.msg.newLevel'), 'big');
      this.spawnRing(this.player.x, this.player.z, 0xffd15c, 0.4, 2.4, 0.6);
    }
  }

  advanceQuest(next) {
    const s = this.state;
    if (!s || !MAIN_QUESTS[next] || s.quests.stage === next) return;
    s.quests.stage = next;
    this.audio.play('quest');
    this.ui.toast(tf('ui.msg.newQuest', { name: MAIN_QUESTS[next].title }), 'quest', 'quest', 3600);
    this.saveGame(false);
  }

  syncQuestProgress() {
    const s = this.state;
    if (!s) return;
    const q = s.quests;
    if (q.stage === 'q_gather' && q.craftedAxe) this.advanceQuest('q_towers');
    if (q.stage === 'q_towers' && TOWER_DEFS.every((t) => s.towers[t.id])) this.advanceQuest('q_boss');
  }

  canCraft(rec) {
    const s = this.state;
    if (!s || !rec) return false;
    const outId = recipeOutputId(rec);
    if (rec.type === 'weapon' && s.weapons[outId]) return false;
    return Object.entries(rec.need).every(([k, n]) => (s.inv[k] || 0) >= n);
  }

  craft(recId) {
    const s = this.state;
    if (!s || this.modal === 'title') return;
    const rec = RECIPES.find((r) => r.id === recId);
    if (!rec) return;
    const outId = recipeOutputId(rec);
    if (rec.type === 'weapon' && s.weapons[outId]) return;
    if (!this.canCraft(rec)) {
      this.audio.play('uiClose');
      this.ui.toast(t('ui.msg.missingMats'), 'lock', 'red', 2000);
      return;
    }
    for (const [k, n] of Object.entries(rec.need)) s.inv[k] -= n;
    s.stats.crafted = (s.stats.crafted || 0) + 1;
    if (rec.type === 'weapon') {
      s.weapons[outId] = true;
      s.weapon = outId;
      this.setWeaponMesh(outId);
      if (outId === 'topor') s.quests.craftedAxe = true;
      this.audio.play('quest');
      this.ui.toast(tf('ui.msg.craftedEquip', { name: rec.name }), outId, 'quest', 2800);
      this.addXp(15);
    } else {
      s.inv[outId] = (s.inv[outId] || 0) + 1;
      this.audio.play('pickup', { pitch: 2 });
      this.ui.toast(tf('ui.msg.crafted', { name: rec.name }), outId, 'teal', 2400);
      this.addXp(8);
    }
    this.syncQuestProgress();
    this.saveGame(false);
  }

  equipWeapon(id) {
    const s = this.state;
    if (!s || !s.weapons[id] || !WEAPONS[id] || s.weapon === id) return;
    s.weapon = id;
    this.setWeaponMesh(id);
    this.audio.play('ui');
    this.ui.toast(tf('ui.msg.equipped', { name: WEAPONS[id].name }), id, 'teal', 1800);
    this.saveGame(false);
  }

  upgradeSkill(id) {
    const s = this.state;
    if (!s) return;
    const sk = SKILLS.find((x) => x.id === id);
    if (!sk) return;
    const lvl = s.skills[id] || 0;
    if ((s.skillPoints || 0) <= 0 || lvl >= sk.max) return;
    s.skills[id] = lvl + 1;
    s.skillPoints -= 1;
    if (id === 'kondycja') s.hp = Math.min(this.maxHp(), s.hp + 22);
    if (id === 'zwinnosc') this.stamina = Math.min(this.maxStamina(), this.stamina + 16);
    this.audio.play('quest');
    this.ui.toast(tf('ui.msg.skillLevel', { name: sk.name, level: lvl + 1 }), 'star', 'teal', 2200);
    this.saveGame(false);
  }

  useItem(id) {
    const s = this.state, it = ITEMS[id];
    if (!s || !it || (s.inv[id] || 0) <= 0) return false;
    const heal = it.heal || 0, hunger = it.hunger || 0;
    if ((!heal || s.hp >= this.maxHp() - 0.5) && (!hunger || s.hunger >= 99.5)) {
      if (this.healMsgCd <= 0) {
        this.healMsgCd = 1.2;
        this.ui.toast(t('ui.msg.dontNeed'), 'check', '', 1600);
      }
      return false;
    }
    s.inv[id] -= 1;
    const before = s.hp;
    if (heal) s.hp = Math.min(this.maxHp(), s.hp + heal);
    if (hunger) s.hunger = Math.min(100, s.hunger + hunger);
    const gained = Math.round(s.hp - before);
    if (gained > 0) {
      this.ui.addFloater({ x: this.player.x, y: heightAt(this.player.x, this.player.z) + 2.1, z: this.player.z }, `+${gained}`, 'heal');
    }
    this.audio.play('heal');
    this.ui.toast(tf('ui.msg.used', { name: it.name }), id, 'green', 1800);
    this.saveAcc = Math.max(this.saveAcc, 10);
    return true;
  }

  tryHeal() {
    const s = this.state;
    if (!s || this.modal) return;
    const id = CONSUMABLE_PRIORITY.find((k) => (s.inv[k] || 0) > 0);
    if (!id) {
      if (this.healMsgCd <= 0) {
        this.healMsgCd = 1.4;
        this.audio.play('uiClose');
        this.ui.toast(t('ui.msg.noHeal'), 'apteczka', 'red', 2400);
      }
      return;
    }
    if (!this.useItem(id) && this.healMsgCd > 0) this.audio.play('uiClose');
  }

  // ===================================================================
  //  PLAYER COMBAT
  // ===================================================================
  tryAttack() {
    const s = this.state, p = this.player;
    if (!s || this.modal || s.hp <= 0) return;
    if (p.dodgeT > 0.06) return;
    const wdef = WEAPONS[s.weapon] || WEAPONS.kij;
    if (this.time - this.lastAttack < wdef.cd || this.attackAnim > 0.05) return;

    this.lastAttack = this.time;
    this.attackDur = clamp(wdef.cd * 0.86, 0.24, 0.42);
    this.attackAnim = 1;
    this.swingDir = this.swingDir === 1 ? -1 : 1;
    this.audio.play('swing', { power: 0.25 + wdef.tier * 0.18 });

    // Soft auto-aim: face the closest enemy within reach if it's roughly in front.
    let target = null, targetDist = Infinity;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const dx = e.x - p.x, dz = e.z - p.z;
      const d = Math.hypot(dx, dz);
      if (d > wdef.range + 2.4 || d >= targetDist) continue;
      const diff = Math.abs(angleDiff(Math.atan2(dx, dz), p.facing));
      if (diff <= 1.25) { target = e; targetDist = d; }
    }
    if (target) p.facing = Math.atan2(target.x - p.x, target.z - p.z);

    const halfArc = wdef.arc * 0.5 + 0.1;
    const silaMul = 1 + 0.12 * (s.skills.sila || 0);
    let hits = 0;

    // Enemies in the swing cone.
    for (const e of this.enemies) {
      if (e.dead) continue;
      const dx = e.x - p.x, dz = e.z - p.z;
      const d = Math.hypot(dx, dz);
      if (d - e.radius > wdef.range) continue;
      const diff = Math.abs(angleDiff(Math.atan2(dx, dz), p.facing));
      if (d > 0.95 && diff > halfArc + (e.radius / Math.max(0.6, d))) continue;
      const crit = Math.random() < 0.08;
      let dmg = wdef.dmg * silaMul * (0.92 + Math.random() * 0.16);
      if (crit) dmg *= 1.5;
      dmg = Math.max(1, Math.round(dmg));
      this.damageEnemy(e, dmg, { crit, stun: wdef.stun || 0 });
      hits++;
    }

    // Destructible props in the swing cone (skip tiny flora when an enemy was hit).
    for (const prop of this.world.props) {
      if (!prop.alive) continue;
      const dx = prop.x - p.x, dz = prop.z - p.z;
      const d = Math.hypot(dx, dz);
      if (d - prop.radius > wdef.range) continue;
      const diff = Math.abs(angleDiff(Math.atan2(dx, dz), p.facing));
      if (d > 1.0 && diff > halfArc + (prop.radius / Math.max(0.6, d))) continue;
      let dmg = Math.max(1, Math.round(wdef.dmg * (0.92 + Math.random() * 0.16)));
      this.damageProp(prop, dmg, {});
      hits++;
    }
    if (!hits) this.attackAnim = Math.min(1, this.attackAnim);
  }

  damageEnemy(e, dmg, opts = {}) {
    if (!e || e.dead) return;
    e.hp -= dmg;
    e.aggro = true;
    e.hitFlash = 1;
    const top = e.y + 1.55 * e.def.scale + 0.25;
    this.ui.addFloater({ x: e.x, y: top, z: e.z }, String(dmg), opts.crit ? 'big' : 'dmg');
    this.audio.play('hit');
    this.spawnBurst(e.x, e.y + 1.0 * e.def.scale, e.z, 0xffb27a, opts.crit ? 5 : 2, 2.6);
    if (opts.stun) {
      const stun = e.isBoss ? opts.stun * 0.25 : opts.stun;
      if (stun > (e.stunT || 0)) {
        e.stunT = stun;
        if (e.windupKind === 'slam') {
          if (e.telegraph) { this.cancelTelegraph(e.telegraph); e.telegraph = null; }
          e.windup = 0; e.windupKind = null;
        }
      }
      if (opts.stun > 0) this.spawnBurst(e.x, e.y + 1.1 * e.def.scale, e.z, 0x7afff2, 3, 3.2);
    }
    // Small knockback for regular enemies.
    if (!e.isBoss && !e.dead) {
      const dx = e.x - this.player.x, dz = e.z - this.player.z;
      const l = Math.hypot(dx, dz) || 1;
      const res = this.world.tryMove(e.x, e.z, (dx / l) * 0.22, (dz / l) * 0.22, e.radius * 0.8);
      e.x = res.x; e.z = res.z;
    }
    if (e.hp <= 0) this.killEnemy(e);
  }

  killEnemy(e) {
    if (e.dead) return;
    e.dead = true;
    e.hp = 0;
    e.aggro = false;
    e.deathT = 0;
    e.windup = 0;
    e.windupKind = null;
    if (e.telegraph) { this.cancelTelegraph(e.telegraph); e.telegraph = null; }
    const s = this.state;
    s.stats.kills = (s.stats.kills || 0) + 1;
    this.spawnBurst(e.x, e.y + 0.9 * e.def.scale, e.z, e.def.color || 0x7e9c67, e.isBoss ? 18 : 7, e.isBoss ? 7 : 4);
    this.audio.play(e.isBoss ? 'roar' : 'break');
    this.rollLoot(e.def.loot, { x: e.x, y: e.y + 1.2, z: e.z });
    this.addXp(e.def.xp, { x: e.x, y: e.y + 1.9 * e.def.scale + 0.5, z: e.z });
    this.cam.shake = Math.max(this.cam.shake, e.isBoss ? 0.9 : 0.14);
    if (e.isBoss) this.onBossDefeated(e);
    this.saveAcc = Math.max(this.saveAcc, 8);
  }

  onBossDefeated() {
    const s = this.state;
    if (!s || s.quests.bossDefeated) return;
    s.quests.bossDefeated = true;
    s.quests.stage = 'q_done';
    this.audio.play('quest');
    this.ui.toast(t('ui.msg.bossDefeated'), 'shield', 'quest', 4200);
    this.ui.addFloater({ x: this.player.x, y: heightAt(this.player.x, this.player.z) + 2.6, z: this.player.z }, t('ui.msg.victory'), 'big');
    const echo = this.world.echoCrystal;
    if (echo && echo.material) {
      echo.material.color.set(0xffe6a0);
      echo.material.emissive.set(0xffc266);
      echo.material.emissiveIntensity = 1.6;
    }
    this.saveGame(false);
    this.endTimer = 1.9;
  }

  triggerEnding() {
    const s = this.state;
    if (!s) return;
    const found = NOTES.filter((n) => s.notes[n.id]).length;
    const amberBroken = s.quests.amberDone ? 3 : Math.min(3, s.quests.amberFound || 0);
    const stats = [
      { k: t('ui.ending.statsTime'), v: fmtTime(s.playTime) },
      { k: t('ui.ending.statsLevel'), v: String(s.level) },
      { k: t('ui.ending.statsKills'), v: String(s.stats.kills || 0) },
      { k: t('ui.ending.statsBroken'), v: String(s.stats.broken || 0) },
      { k: t('ui.ending.statsNotes'), v: `${found}/${NOTES.length}` },
      { k: t('ui.ending.statsAmber'), v: `${amberBroken}/3` },
    ];
    this.audio.play('quest');
    this.ui.showEnding(stats);
  }

  closeEnding() {
    this.ui.hideEnding();
    if (this.modal === 'ending') this.modal = null;
    this.ui.syncChrome();
    this.saveGame(false);
    this.ui.toast(t('ui.msg.islandYours'), 'check', 'green', 3200);
  }

  // ===================================================================
  //  PROPS & LOOT
  // ===================================================================
  damageProp(prop, dmg, opts = {}) {
    if (!prop || !prop.alive) return;
    prop.hp -= dmg;
    prop.shake = 1;
    if (!opts.silent) {
      this.ui.addFloater({ x: prop.x, y: prop.y + 1.15, z: prop.z }, String(Math.round(dmg)), 'dmg');
    }
    if (prop.hp <= 0) this.breakProp(prop, opts);
    else if (!opts.silent) this.audio.play('hit');
  }

  breakProp(prop) {
    const s = this.state;
    if (!s || !prop.alive) return;
    this.world.destroyProp(prop);
    s.brokenProps[prop.id] = true;
    s.stats.broken = (s.stats.broken || 0) + 1;
    const big = ['car', 'chest', 'vending', 'totem', 'crystal', 'amber', 'grave', 'computer', 'tv'].includes(prop.kind);
    this.audio.play(big ? 'breakBig' : 'break');
    this.cam.shake = Math.max(this.cam.shake, big ? 0.28 : 0.1);
    const col = DEBRIS_COLORS[prop.kind] || 0xcfa36b;
    this.spawnBurst(prop.x, prop.y + 0.6, prop.z, col, big ? 12 : 6, big ? 5.2 : 3.6);
    if (big) this.spawnRing(prop.x, prop.z, 0xffd9a0, 0.4, 2.4, 0.35);

    const pos = { x: prop.x, y: prop.y + 1.4, z: prop.z };
    this.rollLoot(prop.def.loot, pos);
    if (prop.special && CHEST_BONUS[prop.special]) this.rollLoot(CHEST_BONUS[prop.special], pos);
    if (prop.kind === 'amber') {
      const found = this.world.props.filter((p) => p.kind === 'amber' && s.brokenProps[p.id]).length;
      s.quests.amberFound = Math.max(s.quests.amberFound || 0, found);
      this.ui.addFloater(pos, t('ui.msg.amberFound'), 'loot');
      this.audio.play('quest');
    }
    if (prop.kind === 'crystal') this.ui.addFloater(pos, t('ui.msg.crystalFound'), 'loot');
    this.addXp(prop.def.xp || 0, { x: prop.x, y: prop.y + 2.0, z: prop.z });
    this.saveGame(false);
  }

  rollLoot(table, pos) {
    const s = this.state;
    if (!s || !table) return {};
    const got = {};
    // Złomiarz: chance for one extra scrap per broken object.
    const bonusChance = 0.18 * (s.skills.zlomiarz || 0);
    const rows = Object.entries(table);
    for (const [id, range] of rows) {
      const min = range[0] || 0, max = range[1] ?? min;
      let n = min + Math.floor(Math.random() * (max - min + 1));
      if (n > 0) got[id] = (got[id] || 0) + n;
    }
    if (bonusChance > 0 && Math.random() < bonusChance) got.scrap = (got.scrap || 0) + 1;
    let pitch = 0;
    for (const [id, n] of Object.entries(got)) {
      if (n <= 0) continue;
      s.inv[id] = (s.inv[id] || 0) + n;
      this.ui.notifyPickup(id, n);
      this.audio.play('pickup', { pitch: Math.min(5, pitch++) });
    }
    return got;
  }

  addItem(id, n) {
    const s = this.state;
    if (!s || !ITEMS[id] || n <= 0) return;
    s.inv[id] = (s.inv[id] || 0) + n;
    this.ui.notifyPickup(id, n);
    this.audio.play('pickup');
  }

  // ===================================================================
  //  INTERACTIONS
  // ===================================================================
  updateInteractions() {
    const s = this.state;
    if (!s || this.modal || s.hp <= 0) { this.prompt = null; this.ui.setPrompt(null); return; }
    const px = this.player.x, pz = this.player.z, w = this.world;
    let best = null, bestD = Infinity;
    const consider = (type, ref, id, label, d, range) => {
      if (d > range || d >= bestD) return;
      bestD = d; best = { type, ref, id, label };
    };
    if (w.barnaba) consider('barnaba', w.barnaba, null, t('ui.msg.promptTalk'), Math.hypot(px - w.barnaba.x, pz - w.barnaba.z), 3.15);
    if (w.workbench) consider('workbench', w.workbench, null, t('ui.msg.promptWorkbench'), Math.hypot(px - w.workbench.x, pz - w.workbench.z), 2.95);
    for (const cf of w.campfires) {
      const d = Math.hypot(px - cf.x, pz - cf.z);
      if (d > 2.75) continue;
      if (s.campfires[cf.id]) consider('campfire', cf, cf.id, tf('ui.msg.promptRest', { name: cf.name }), d, 2.75);
      else consider('campfire', cf, cf.id, tf('ui.msg.promptLight', { name: cf.name }), d, 2.75);
    }
    for (const t of w.towers) {
      if (s.towers[t.id]) continue;
      const d = Math.hypot(px - t.x, pz - t.z);
      consider('tower', t, t.id, tf('ui.msg.promptActivate', { name: t.name, scrap: TOWER_COST.scrap, electronics: TOWER_COST.electronics }), d, 4.1);
    }
    for (const n of w.notes) {
      if (n.collected) continue;
      const d = Math.hypot(px - n.x, pz - n.z);
      consider('note', n, n.id, tf('ui.msg.promptRead', { title: n.title }), d, 2.45);
    }
    for (const f of w.fishing) {
      if (f.cooldown > 0) continue;
      const d = Math.hypot(px - f.x, pz - f.z);
      consider('fishing', f, f.id, tf('ui.msg.promptFish', { name: f.name }), d, 3.15);
    }
    this.prompt = best;
    this.ui.setPrompt(best ? { label: best.label } : null);
  }

  doInteract() {
    const s = this.state;
    if (!s || this.modal || s.hp <= 0) return;
    this.updateInteractions();
    const p = this.prompt;
    if (!p) return;
    switch (p.type) {
      case 'barnaba': this.talkBarnaba(); break;
      case 'workbench': this.openMenu('craft'); break;
      case 'campfire': this.useCampfire(p.ref, p.id); break;
      case 'tower': this.tryActivateTower(p.ref); break;
      case 'note': this.readNote(p.ref); break;
      case 'fishing': this.tryFish(p.ref); break;
      default: break;
    }
  }

  talkBarnaba() {
    const s = this.state, q = s.quests;
    this.audio.play('ui');
    if (q.stage === 'q_talk') {
      this.ui.openDialogue(t('content.names.barnaba'), DIALOGUES.barnaba_intro, () => {
        this.advanceQuest('q_gather');
        if (!q.amberOffered) {
          q.amberOffered = true;
          this.ui.openDialogue(t('content.names.barnaba'), DIALOGUES.barnaba_amber_offer, () => {
            this.audio.play('quest');
            this.ui.toast(t('ui.msg.sideQuestNew'), 'amber', 'quest', 3600);
            this.saveGame(false);
          });
        } else {
          this.syncQuestProgress();
          this.saveGame(false);
        }
      });
      return;
    }
    if (q.amberOffered && !q.amberDone) {
      if ((s.inv.amber || 0) >= 3) {
        this.ui.openDialogue(t('content.names.barnaba'), DIALOGUES.barnaba_amber_done, () => {
          s.inv.amber -= 3;
          q.amberDone = true;
          s.bonusHp = (s.bonusHp || 0) + 30;
          s.skillPoints = (s.skillPoints || 0) + 1;
          s.hp = Math.min(this.maxHp(), s.hp + 30);
          this.audio.play('quest');
          this.audio.play('levelup');
          this.ui.toast(t('ui.msg.amulet'), 'amber', 'quest', 4400);
          this.addXp(60);
          this.saveGame(false);
        });
      } else {
        this.ui.openDialogue(t('content.names.barnaba'), DIALOGUES.barnaba_amber_wait);
      }
      return;
    }
    this.ui.openDialogue(t('content.names.barnaba'), [DIALOGUES.barnaba_after[0]]);
  }

  useCampfire(cf, id) {
    const s = this.state;
    if (s.campfires[id]) {
      this.audio.play('ui');
      this.ui.openCampfire({ id, name: cf.name });
      return;
    }
    if ((s.inv.wood || 0) >= 2) {
      s.inv.wood -= 2;
      s.campfires[id] = true;
      this.world.setCampfireActive(id, true);
      this.audio.play('campfire');
      this.spawnBurst(cf.x, cf.y + 0.5, cf.z, 0xffa34d, 10, 3.2);
      this.ui.toast(tf('ui.msg.campfireLit', { name: cf.name }), 'camp', 'green', 2800);
      this.addXp(14);
      this.saveGame(false);
    } else {
      this.audio.play('uiClose');
      this.ui.toast(t('ui.msg.needWood'), 'wood', 'red', 2400);
    }
  }

  tryActivateTower(t) {
    const s = this.state;
    if (!t || s.towers[t.id]) return;
    const need = TOWER_COST;
    if ((s.inv.scrap || 0) < need.scrap || (s.inv.electronics || 0) < need.electronics) {
      this.audio.play('uiClose');
      const miss = [];
      if ((s.inv.scrap || 0) < need.scrap) miss.push(tf('ui.msg.scrapShort', { have: s.inv.scrap || 0, need: need.scrap }));
      if ((s.inv.electronics || 0) < need.electronics) miss.push(tf('ui.msg.electronicsShort', { have: s.inv.electronics || 0, need: need.electronics }));
      this.ui.toast(tf('ui.msg.missingList', { list: miss.join(', ') }), 'lock', 'red', 2800);
      return;
    }
    s.inv.scrap -= need.scrap;
    s.inv.electronics -= need.electronics;
    s.towers[t.id] = true;
    this.world.setTowerActive(t.id, true);
    this.audio.play('tower');
    this.cam.shake = Math.max(this.cam.shake, 0.3);
    this.spawnRing(t.x, t.z, 0x58f0e2, 1.2, 6.5, 0.9);
    this.spawnBurst(t.x, heightAt(t.x, t.z) + 2.2, t.z, 0x8bfff0, 14, 5);
    this.ui.toast(tf('ui.msg.towerActive', { name: t.name }), 'shield', 'teal', 3200);
    this.addXp(35);

    if (TOWER_DEFS.every((d) => s.towers[d.id])) {
      this.world.openBarrier();
      this.audio.play('barrier');
      this.cam.shake = Math.max(this.cam.shake, 0.55);
      this.ui.showBanner({ name: t('ui.msg.barrierName'), sub: t('ui.msg.barrierSub') });
      this.ui.toast(t('ui.msg.allTowers'), 'shield', 'quest', 4600);
      this.addXp(80);
    }
    this.syncQuestProgress();
    this.saveGame(false);
  }

  readNote(note) {
    const s = this.state;
    if (!note || note.collected) return;
    s.notes[note.id] = true;
    note.collected = true;
    note.diamond.visible = false;
    note.halo.visible = false;
    this.audio.play('pickup', { pitch: 1 });
    this.ui.openNote(note);
    this.addXp(14);
    this.saveGame(false);
    const found = NOTES.filter((n) => s.notes[n.id]).length;
    if (found === NOTES.length) {
      this.audio.play('quest');
      this.ui.toast(t('ui.msg.allNotes'), 'note', 'quest', 3600);
      this.addXp(100);
    }
  }

  tryFish(f) {
    if (!f || f.cooldown > 0) return;
    f.cooldown = 9 + Math.random() * 4;
    const n = Math.random() < 0.25 ? 2 : 1;
    this.addItem('fish', n);
    this.audio.play('splash');
    this.world.spawn?.(0, 0, 0); // no-op guard for older world builds
    this.spawnRing(f.x, f.z, 0x9fe6ff, 0.4, 2.6, 0.7);
    this.spawnBurst(f.x, 0.5, f.z, 0xd9fff8, 8, 3);
    this.ui.addFloater({ x: f.x, y: 1.8, z: f.z }, tf('ui.msg.fishFloater', { n }), 'loot');
    this.addXp(6);
  }

  // ===================================================================
  //  ENEMIES
  // ===================================================================
  clearEnemies() {
    for (const e of this.enemies) {
      if (e.model) this.scene.remove(e.model);
      if (e.telegraph) { this.cancelTelegraph(e.telegraph); e.telegraph = null; }
    }
    this.enemies = [];
  }

  spawnEnemies() {
    this.clearEnemies();
    this.clearProjectiles();
    const s = this.state;
    if (!s) return;
    const rng = mulberry32((Date.now() & 0xffffff) ^ 0x9e3779b9);
    const w = this.world;
    const mul = this.lowPower ? 0.8 : 1;

    const blockedSpot = (x, z, rad) => {
      if (heightAt(x, z) < 0.75) return true;
      if (w.blocked(x, z, rad + 0.5)) return true;
      if (Math.hypot(x - this.player.x, z - this.player.z) < 12) return true;
      for (const cf of CAMPFIRES) if (Math.hypot(x - cf.x, z - cf.z) < 11) return true;
      for (const t of TOWER_DEFS) if (Math.hypot(x - t.x, z - t.z) < 7) return true;
      if (Math.hypot(x - 5.7, z - 43.6) < 10 || Math.hypot(x - 4.6, z - 46.9) < 7) return true;
      for (const f of w.fishing) if (Math.hypot(x - f.x, z - f.z) < 4.5) return true;
      for (const n of NOTES) if (Math.hypot(x - n.x, z - n.z) < 4) return true;
      return false;
    };

    for (const area of SPAWN_AREAS) {
      const count = Math.max(1, Math.round(area.count * mul));
      for (let i = 0; i < count; i++) {
        const type = area.types[i % area.types.length];
        const def = ENEMIES[type];
        for (let tries = 0; tries < 50; tries++) {
          const ang = rng() * Math.PI * 2;
          const rr = Math.sqrt(rng()) * area.r;
          const x = area.x + Math.sin(ang) * rr;
          const z = area.z + Math.cos(ang) * rr;
          if (blockedSpot(x, z, def.radius)) continue;
          this.createEnemy(type, x, z, rng() * Math.PI * 2);
          break;
        }
      }
    }

    // Temple encounter: the Steward of Dawn and two spitters guard the arena.
    if (!s.quests.bossDefeated) {
      this.createEnemy('boss', 38, -45.2, 0);
      this.createEnemy('spitter', 33.4, -45.4, 1.2);
      this.createEnemy('spitter', 42.6, -45.4, -1.2);
    }
  }

  createEnemy(type, x, z, facing = 0) {
    const def = ENEMIES[type];
    if (!def) return null;
    const gy = heightAt(x, z);
    const model = buildEnemyModel(type, def);
    model.position.set(x, gy, z);
    model.rotation.y = facing;
    this.scene.add(model);
    const e = {
      type, def, model, x, z, y: gy, facing,
      hp: def.hp, maxHp: def.hp, dead: false, isBoss: !!def.boss,
      aggro: false, stunT: 0, attackCd: 0.4 + Math.random() * 0.7,
      windup: 0, windupMax: 0, windupKind: null,
      slamCd: 2.2, volleyCd: 2.4, slamX: 0, slamZ: 0,
      hitFlash: 0, animT: Math.random() * 5, deathT: 0,
      radius: def.radius, telegraph: null, moving: false,
      baseTilt: type === 'runner' ? 0.16 : type === 'brute' ? 0.06 : 0,
    };
    this.enemies.push(e);
    return e;
  }

  updateEnemies(dt) {
    const p = this.player, px = p.x, pz = p.z;
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      const u = e.model.userData;

      if (e.dead) {
        e.deathT += dt;
        const fall = Math.min(1, e.deathT / 0.45);
        e.model.rotation.x = -fall * 1.4;
        e.model.position.y = e.y - Math.max(0, e.deathT - 0.7) * 1.1;
        u.hp.visible = false;
        if (e.deathT > 1.45 || e.model.position.y < e.y - 3.2) {
          this.scene.remove(e.model);
          this.enemies.splice(i, 1);
        }
        continue;
      }

      const dx = px - e.x, dz = pz - e.z;
      const dist = Math.hypot(dx, dz) || 0.0001;
      e.hitFlash = Math.max(0, e.hitFlash - dt * 5);
      e.attackCd = Math.max(0, e.attackCd - dt);
      e.slamCd = Math.max(0, e.slamCd - dt);
      e.volleyCd = Math.max(0, e.volleyCd - dt);
      e.moving = false;

      // Aggro triggers.
      if (!e.aggro) {
        if (e.isBoss) {
          if (dist < 18 && this.state.quests.stage === 'q_boss') {
            e.aggro = true;
            this.audio.play('roar');
            this.cam.shake = Math.max(this.cam.shake, 0.5);
            this.ui.showBanner({ name: t('ui.hud.bossName'), sub: t('ui.msg.bossSub') });
            this.ui.toast(t('ui.msg.bossWakes'), 'shield', 'red', 3600);
          }
        } else if (dist < e.def.aggro) {
          e.aggro = true;
          if (Math.random() < 0.3) this.audio.play('zombie');
        }
      } else if (!e.isBoss && dist > e.def.aggro * 1.9) {
        e.aggro = false;
        e.windup = 0; e.windupKind = null;
      }

      // Stunned: skip actions.
      if (e.stunT > 0) {
        e.stunT = Math.max(0, e.stunT - dt);
        this.animateEnemy(e, dt, false);
        continue;
      }

      let moveX = 0, moveZ = 0;
      const enraged = e.isBoss && e.hp < e.maxHp * 0.4;
      const speed = e.def.speed * (enraged ? 1.22 : 1);

      if (e.windup > 0) {
        e.windup -= dt;
        if (e.windup <= 0) this.resolveEnemyAttack(e);
      } else if (e.aggro) {
        const toFace = Math.atan2(dx, dz);
        e.facing += angleDiff(toFace, e.facing) * Math.min(1, dt * 8);

        if (e.isBoss) {
          if (e.slamCd <= 0 && dist < 9) {
            // Telegraphed slam aimed at the player's current position.
            e.slamX = px; e.slamZ = pz;
            e.windup = 1.22; e.windupMax = 1.22; e.windupKind = 'slam';
            e.slamCd = enraged ? 3.8 : 5.0;
            e.telegraph = this.spawnTelegraph(px, pz, 4.6, 1.22);
            this.audio.play('roar');
          } else if (e.volleyCd <= 0 && dist > 5.5 && dist < 21) {
            e.windup = 0.62; e.windupMax = 0.62; e.windupKind = 'volley';
            e.volleyCd = enraged ? 2.8 : 3.7;
            this.audio.play('zombie');
          } else if (dist > e.def.range - 0.4) {
            moveX = (dx / dist) * speed; moveZ = (dz / dist) * speed;
          } else if (e.attackCd <= 0) {
            e.windup = 0.5; e.windupMax = 0.5; e.windupKind = 'melee';
            e.attackCd = e.def.atkCd * (enraged ? 0.8 : 1);
          }
        } else if (e.def.ranged) {
          if (dist < 4.2) {
            // Spitters try to keep their distance.
            moveX = -(dx / dist) * speed * 0.72; moveZ = -(dz / dist) * speed * 0.72;
          } else if (dist > e.def.range) {
            moveX = (dx / dist) * speed; moveZ = (dz / dist) * speed;
          }
          if (dist <= e.def.range && e.attackCd <= 0) {
            e.windup = 0.52; e.windupMax = 0.52; e.windupKind = 'spit';
            e.attackCd = e.def.atkCd;
          }
        } else {
          if (dist > e.def.range - 0.35) {
            moveX = (dx / dist) * speed; moveZ = (dz / dist) * speed;
          }
          if (dist <= e.def.range && e.attackCd <= 0) {
            e.windup = e.type === 'brute' ? 0.62 : 0.38;
            e.windupMax = e.windup;
            e.windupKind = 'melee';
            e.attackCd = e.def.atkCd;
          }
        }
      }

      // Apply movement with collision and simple separation.
      if (moveX || moveZ) {
        const res = this.world.tryMove(e.x, e.z, moveX * dt, moveZ * dt, e.radius * 0.82);
        let nx = res.x, nz = res.z;
        // Don't walk through the player.
        const pdx = nx - px, pdz = nz - pz;
        const pd = Math.hypot(pdx, pdz);
        const minD = e.radius + p.radius + 0.05;
        if (pd < minD) {
          if (pd > 0.0001) { nx = px + (pdx / pd) * minD; nz = pz + (pdz / pd) * minD; }
          else { nx = e.x; nz = e.z; }
          if (this.world.blocked(nx, nz, e.radius * 0.8)) { nx = e.x; nz = e.z; }
        }
        // Keep a little distance from fellow monsters.
        for (const o of this.enemies) {
          if (o === e || o.dead) continue;
          const odx = nx - o.x, odz = nz - o.z;
          const od = Math.hypot(odx, odz);
          const oMin = e.radius + o.radius;
          if (od > 0.0001 && od < oMin) {
            const push = (oMin - od) * 0.5;
            nx += (odx / od) * push; nz += (odz / od) * push;
          }
        }
        if (!this.world.blocked(nx, nz, e.radius * 0.82)) { e.x = nx; e.z = nz; e.moving = true; }
      }

      e.y = heightAt(e.x, e.z);
      e.model.position.set(e.x, e.y, e.z);
      e.model.rotation.y = e.facing;
      this.animateEnemy(e, dt, true);
    }
  }

  animateEnemy(e, dt, active) {
    const u = e.model.userData;
    e.animT += dt * (e.moving ? 8.5 * Math.min(1.6, e.def.speed / 2.2) : 1.7);
    const walk = e.moving ? Math.abs(Math.sin(e.animT)) * 0.075 : Math.sin(this.time * 1.7 + e.animT * 0.2) * 0.02;
    u.bodyGroup.position.y = walk;
    let tilt = e.baseTilt;
    if (e.windup > 0 && e.windupMax > 0) {
      const k = 1 - Math.max(0, e.windup) / e.windupMax;
      tilt += k * (e.windupKind === 'slam' ? -0.35 : e.windupKind === 'spit' || e.windupKind === 'volley' ? -0.2 : 0.28);
    }
    u.bodyGroup.rotation.x += (tilt - u.bodyGroup.rotation.x) * Math.min(1, dt * 14);
    const stunWobble = e.stunT > 0 ? Math.sin(this.time * 42) * 0.07 : 0;
    u.bodyGroup.rotation.z = stunWobble;
    const sc = e.def.scale * (1 + e.hitFlash * 0.09);
    u.bodyGroup.scale.setScalar(sc);
    u.eyes.visible = e.stunT <= 0 || Math.sin(this.time * 30) > 0;

    // Health bar billboarded toward the camera, only when relevant.
    const showBar = e.aggro || e.hp < e.maxHp;
    u.hp.visible = showBar && active !== false;
    if (u.hp.visible) {
      updateEnemyHpBar(e.model, e.hp / e.maxHp);
      this._hpQ.setFromAxisAngle(Y_AXIS, -e.model.rotation.y);
      u.hp.quaternion.copy(this._hpQ).multiply(this.camera.quaternion);
    }
    if (u.aura) {
      u.aura.rotation.z += dt * 0.9;
      const pulse = 0.22 + 0.12 * Math.sin(this.time * 3.2);
      u.aura.material.opacity = e.hp < e.maxHp * 0.4 ? 0.55 : pulse;
      u.aura.scale.setScalar(e.hp < e.maxHp * 0.4 ? 1.1 : 1);
    }
  }

  resolveEnemyAttack(e) {
    const kind = e.windupKind;
    e.windupKind = null; e.windup = 0;
    const p = this.player;
    const dx = p.x - e.x, dz = p.z - e.z;
    const dist = Math.hypot(dx, dz) || 0.0001;

    if (kind === 'spit') {
      if (dist <= e.def.range + 1.8) {
        this.fireEnemyProjectile(e.x, e.z, p.x, p.z, { speed: 8.6, dmg: e.def.dmg, color: 0xc7f06d, radius: 0.22, life: 2.3 });
      }
      this.audio.play('zombie');
    } else if (kind === 'volley') {
      const base = Math.atan2(dx, dz);
      for (const off of [-0.32, 0, 0.32]) {
        const a = base + off;
        this.fireEnemyProjectile(e.x, e.z, e.x + Math.sin(a) * 6, e.z + Math.cos(a) * 6, {
          speed: 9.5, dmg: 13, color: 0xff6a52, radius: 0.3, life: 2.6, offsetY: 1.7,
        });
      }
      this.audio.play('swing', { power: 1 });
    } else if (kind === 'slam') {
      const cx = e.slamX, cz = e.slamZ, r = 4.6;
      if (e.telegraph) { this.cancelTelegraph(e.telegraph); e.telegraph = null; }
      this.spawnRing(cx, cz, 0xff7a4a, r * 1.08, r * 0.22, 0.45);
      this.spawnRing(cx, cz, 0xffe6b0, r * 0.55, r * 0.08, 0.3);
      this.spawnBurst(cx, heightAt(cx, cz) + 0.5, cz, 0xffa34d, 16, 6.5);
      this.audio.play('explosion');
      this.cam.shake = Math.max(this.cam.shake, 0.62);
      if (Math.hypot(p.x - cx, p.z - cz) < r) this.damagePlayer(26, { x: cx, z: cz });
    } else {
      // Melee strike. Still hits if the player is close even when slightly off-angle.
      const diff = Math.abs(angleDiff(e.facing, Math.atan2(dx, dz)));
      if (dist <= e.def.range + 0.55 && diff < 1.15) {
        this.damagePlayer(e.def.dmg, e);
        this.spawnBurst(p.x, heightAt(p.x, p.z) + 1.1, p.z, 0xff8a70, 3, 2.4);
      } else {
        this.audio.play('swing', { power: 0.35 });
      }
    }
  }

  // ===================================================================
  //  PLAYER DAMAGE / DEATH / RESPAWN
  // ===================================================================
  damagePlayer(amount, source = null) {
    const s = this.state, p = this.player;
    if (!s || this.modal || s.hp <= 0) return;
    if (p.invuln > 0) return;
    const dmg = Math.max(1, Math.round(amount));
    s.hp -= dmg;
    p.invuln = 0.45;
    this.ui.hurtFlash();
    this.audio.play('hurtPlayer');
    this.cam.shake = Math.max(this.cam.shake, 0.32 + Math.min(0.3, dmg * 0.012));
    this.ui.addFloater({ x: p.x, y: heightAt(p.x, p.z) + 2.05, z: p.z }, `-${dmg}`, 'hurt');
    if (source) {
      const dx = p.x - source.x, dz = p.z - source.z;
      const l = Math.hypot(dx, dz);
      if (l > 0.001) {
        const res = this.world.tryMove(p.x, p.z, (dx / l) * 0.5, (dz / l) * 0.5, p.radius);
        p.x = res.x; p.z = res.z;
      }
    }
    if (s.hp <= 0) { s.hp = 0; this.die(); }
  }

  die() {
    const s = this.state;
    if (!s || this.modal === 'death') return;
    s.hp = 0;
    s.stats.deaths = (s.stats.deaths || 0) + 1;
    this.modal = 'death';
    this.prompt = null;
    this.ui.setPrompt(null);
    this.clearProjectiles();
    this.audio.play('hurt');
    this.ui.showDeath(tf('ui.msg.deathStats', { time: fmtTime(s.playTime), level: s.level, kills: s.stats.kills || 0 }));
  }

  respawn() {
    const s = this.state;
    if (!s) return;
    s.hp = this.maxHp();
    s.hunger = Math.max(s.hunger, 80);
    this.stamina = this.maxStamina();
    this.player.x = 0.8; this.player.z = 49.0; this.player.facing = Math.PI;
    this.player.invuln = 1.2; this.player.dodgeT = 0;
    this.cam.yaw = ISO_YAW; this.cam.pitch = ISO_PITCH; this.cam.ready = false;
    this.ui.hideDeath();
    this.modal = null;
    this.ui.syncChrome();
    this.clearEffects();
    this.spawnEnemies();
    this.ui.setPrompt(null);
    const reg = regionAt(this.player.x, this.player.z);
    this.currentRegion = reg ? reg.id : null;
    this.ui.showBanner(reg);
    this.ui.toast(t('ui.msg.respawned'), 'camp', 'green', 2600);
    this.saveGame(false);
  }

  // ===================================================================
  //  MENU, CAMPFIRE & RESTART
  // ===================================================================
  openMenu(tab = 'eq') {
    const s = this.state;
    if (!s || s.hp <= 0 || this.modal) return;
    this.modal = 'menu';
    this.ui.menuTab = tab;
    this.ui.renderMenu();
    this.ui.el.menuOverlay.classList.remove('hidden');
    this.audio.play('uiOpen');
    this.ui.syncChrome();
    if (this.ui.padUIActive) this.ui.padEnsureFocus();
  }

  setLanguage(code) {
    setLang(code);
    this.ui.applyLanguage();
    if (this.state) this.updateInteractions();
  }

  toggleSound() {
    this.audio.init();
    this.audio.setMuted(!this.audio.muted);
    try { localStorage.setItem(MUTE_KEY, this.audio.muted ? '1' : '0'); } catch { /* ignore */ }
    this.ui.setSoundIcon(this.audio.muted);
    if (!this.audio.muted) this.audio.play('ui');
    this.ui.toast(t(this.audio.muted ? 'ui.msg.soundOff' : 'ui.msg.soundOn'), this.audio.muted ? 'soundOff' : 'soundOn', '', 1500);
  }

  restAt(id) {
    const s = this.state;
    if (!s || this.modal !== 'campfire') return;
    const cf = this.world.campfires.find((c) => c.id === id);
    if (!cf || !s.campfires[id]) return;
    this.ui.closeCampfire();
    s.hp = this.maxHp();
    s.hunger = 100;
    this.stamina = this.maxStamina();
    this.staminaDelay = 0;
    this.player.invuln = 1.2;
    this.clearProjectiles();
    this.clearEffects();
    this.spawnEnemies();
    this.cam.ready = false;
    this.audio.play('campfire');
    this.spawnRing(cf.x, cf.z, 0xffb86b, 0.6, 5.2, 0.9);
    this.spawnBurst(cf.x, cf.y + 0.8, cf.z, 0xffc27a, 12, 3.5);
    this.ui.addFloater({ x: this.player.x, y: heightAt(this.player.x, this.player.z) + 2.1, z: this.player.z }, t('ui.msg.restFloater'), 'heal');
    this.saveGame(false);
    this.ui.toast(t('ui.msg.rested'), 'camp', 'green', 3400);
  }

  travelTo(id) {
    const s = this.state;
    if (!s || this.modal !== 'campfire' || !s.campfires[id]) return;
    const cf = this.world.campfires.find((c) => c.id === id);
    if (!cf) return;
    // Pick a free spot beside the campfire, still within interaction range.
    let tx = cf.x, tz = cf.z + 1.9;
    for (let ring = 0; ring < 3; ring++) {
      const rad = 1.9 + ring * 0.35;
      let found = false;
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2 + ring * 0.35;
        const x = cf.x + Math.sin(a) * rad, z = cf.z + Math.cos(a) * rad;
        if (!this.world.blocked(x, z, this.player.radius) && heightAt(x, z) > 0.5) { tx = x; tz = z; found = true; break; }
      }
      if (found) break;
    }
    this.ui.closeCampfire();
    this.player.x = tx; this.player.z = tz;
    this.player.facing = Math.atan2(cf.x - tx, cf.z - tz);
    this.player.invuln = 1.2;
    this.player.dodgeT = 0;
    this.cam.ready = false;
    this.clearProjectiles();
    this.clearEffects();
    const reg = regionAt(tx, tz);
    this.currentRegion = reg ? reg.id : null;
    this.regionTarget = null;
    this.regionTimer = 0;
    this.ui.showBanner(reg);
    this.audio.play('campfire');
    this.spawnRing(cf.x, cf.z, 0xffb86b, 0.5, 4.0, 0.8);
    this.saveGame(false);
    this.ui.toast(tf('ui.msg.travel', { name: cf.name }), 'camp', 'green', 2600);
  }

  requestRestart() {
    const now = performance.now();
    if (now - this.restartArmedAt > 4000) {
      this.restartArmedAt = now;
      this.audio.play('ui');
      return;
    }
    this.restartArmedAt = -99999;
    try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
    this.startNewGame();
    this.ui.toast(t('ui.msg.newGameStarted'), 'check', 'green', 2000);
  }

  // ===================================================================
  //  PLAYER ABILITIES: DODGE & FIRECRACKER
  // ===================================================================
  tryDodge() {
    const s = this.state, p = this.player;
    if (!s || this.modal || s.hp <= 0) return;
    if (p.dodgeT > 0) return;
    const cost = Math.max(12, 22 - 3 * (s.skills.zwinnosc || 0));
    if (this.stamina < cost) {
      if (this.dodgeMsgCd <= 0) {
        this.dodgeMsgCd = 1.2;
        this.audio.play('uiClose');
        this.ui.toast(t('ui.msg.noStamina'), 'dodge', 'red', 1500);
      }
      return;
    }
    const dir = this.readMoveDir();
    let dx, dz;
    if (dir) { dx = dir.dx; dz = dir.dz; }
    else { dx = Math.sin(p.facing); dz = Math.cos(p.facing); }
    p.dodgeX = dx; p.dodgeZ = dz;
    p.dodgeT = p.dodgeDur;
    p.invuln = Math.max(p.invuln, p.dodgeDur + 0.12);
    p.facing = Math.atan2(dx, dz);
    this.stamina = Math.max(0, this.stamina - cost);
    this.staminaDelay = 0.65;
    this.audio.play('dodge');
    this.spawnBurst(p.x, heightAt(p.x, p.z) + 0.25, p.z, 0xe8dcc0, 5, 2.2);
  }

  tryBomb() {
    const s = this.state, p = this.player;
    if (!s || this.modal || s.hp <= 0 || this.bombCd > 0) return;
    if ((s.inv.firecracker || 0) <= 0) {
      if (this.healMsgCd <= 0) {
        this.healMsgCd = 1.2;
        this.audio.play('uiClose');
        this.ui.toast(t('ui.msg.noBombs'), 'bomb', 'red', 2600);
      }
      return;
    }
    s.inv.firecracker -= 1;
    this.bombCd = 0.75;
    this.audio.play('swing', { power: 0.9 });
    let dist = 5.2;
    let tx = p.x, tz = p.z;
    for (let i = 0; i < 5; i++) {
      tx = p.x + Math.sin(p.facing) * dist;
      tz = p.z + Math.cos(p.facing) * dist;
      if (heightAt(tx, tz) > 0.35 && !this.world.blocked(tx, tz, 0.25)) break;
      dist *= 0.72;
    }
    this.throwBomb(p.x, p.z, tx, tz);
  }

  throwBomb(sx, sz, tx, tz) {
    const sy = heightAt(sx, sz) + 1.15;
    const ty = heightAt(tx, tz) + 0.2;
    const mesh = new THREE.Mesh(this._bombGeo, this._bombMat);
    const glow = new THREE.Mesh(this._bombGlowGeo, this._bombGlowMat);
    glow.position.set(0, 0.4, 0);
    mesh.add(glow);
    mesh.position.set(sx, sy, sz);
    mesh.castShadow = true;
    this.scene.add(mesh);
    const d = Math.hypot(tx - sx, tz - sz);
    this.projectiles.push({
      kind: 'bomb', mesh, sx, sz, sy, x: sx, z: sz, y: sy, tx, tz, ty,
      t: 0, dur: Math.max(0.42, d / 10), spin: 9,
    });
  }

  explodeBomb(x, z) {
    const R = 4.1;
    const gy = heightAt(x, z);
    this.audio.play('explosion');
    this.cam.shake = Math.max(this.cam.shake, 0.55);
    this.spawnRing(x, z, 0xff8d4a, R * 1.05, R * 0.2, 0.42);
    this.spawnRing(x, z, 0xffe6b0, R * 0.62, R * 0.08, 0.3);
    this.spawnBurst(x, gy + 0.5, z, 0xffa34d, 18, 7);
    this.spawnBurst(x, gy + 0.4, z, 0x5b6163, 8, 4.5);
    for (const e of this.enemies.slice()) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - x, e.z - z);
      if (d - e.radius > R) continue;
      const falloff = Math.max(0.45, 1 - (d / (R + 1.5)) * 0.55);
      this.damageEnemy(e, Math.round(72 * falloff), { stun: 0.45 });
    }
    for (const prop of this.world.props.slice()) {
      if (!prop.alive) continue;
      const d = Math.hypot(prop.x - x, prop.z - z);
      if (d - prop.radius > R) continue;
      const falloff = Math.max(0.5, 1 - (d / (R + 1.5)) * 0.5);
      this.damageProp(prop, Math.round(90 * falloff), { silent: true });
    }
    const dp = Math.hypot(this.player.x - x, this.player.z - z);
    if (dp < R * 0.62) {
      this.spawnBurst(this.player.x, gy + 1.0, this.player.z, 0xffb27a, 4, 2.4);
    }
  }

  // ===================================================================
  //  VISUAL EFFECTS & PROJECTILES
  // ===================================================================
  particleMat(color) {
    if (!this.particleMats.has(color)) {
      this.particleMats.set(color, new THREE.MeshBasicMaterial({ color, fog: false }));
    }
    return this.particleMats.get(color);
  }

  orbMat(color) {
    if (!this.orbMats.has(color)) {
      this.orbMats.set(color, new THREE.MeshBasicMaterial({ color, fog: false }));
    }
    return this.orbMats.get(color);
  }

  spawnBurst(x, y, z, color = 0xffffff, count = 6, speed = 3.2) {
    if (!this.scene) return;
    const mat = this.particleMat(color);
    const n = Math.max(1, Math.min(26, Math.round(count)));
    for (let i = 0; i < n; i++) {
      if (this.particles.length > 170) {
        const old = this.particles.shift();
        this.scene.remove(old.mesh);
      }
      const mesh = new THREE.Mesh(this._particleGeo, mat);
      mesh.position.set(x + (Math.random() - 0.5) * 0.25, y + (Math.random() - 0.5) * 0.25, z + (Math.random() - 0.5) * 0.25);
      const base = 0.55 + Math.random() * 0.85;
      mesh.scale.setScalar(base);
      mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      this.scene.add(mesh);
      const ang = Math.random() * Math.PI * 2;
      const sp = speed * (0.35 + Math.random() * 0.75);
      const life = 0.38 + Math.random() * 0.38;
      this.particles.push({
        mesh, base, life, max: life,
        vx: Math.cos(ang) * sp, vy: speed * (0.45 + Math.random() * 0.7), vz: Math.sin(ang) * sp,
        rx: (Math.random() - 0.5) * 13, rz: (Math.random() - 0.5) * 13,
      });
    }
  }

  spawnRing(x, z, color = 0xffffff, r0 = 0.4, r1 = 2.4, duration = 0.5, opacity = 0.85) {
    if (!this.scene) return;
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, fog: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(this._ringGeo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, Math.max(0.12, heightAt(x, z) + 0.1), z);
    mesh.scale.setScalar(Math.max(0.05, r0));
    mesh.renderOrder = 3;
    this.scene.add(mesh);
    this.effects.push({ kind: 'ring', mesh, mat, life: duration, max: duration, r0, r1, opacity });
  }

  spawnTelegraph(x, z, r, duration = 1.2) {
    if (!this.scene) return null;
    const group = new THREE.Group();
    group.position.set(x, Math.max(0.12, heightAt(x, z) + 0.11), z);
    const fillMat = new THREE.MeshBasicMaterial({
      color: 0xff4a36, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false, fog: false,
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff7a52, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false, fog: false,
    });
    const fill = new THREE.Mesh(new THREE.CircleGeometry(1, 44), fillMat);
    fill.rotation.x = -Math.PI / 2;
    fill.position.y = 0.005;
    const rim = new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 56), ringMat);
    rim.rotation.x = -Math.PI / 2;
    group.add(fill, rim);
    group.scale.setScalar(r);
    group.renderOrder = 2;
    this.scene.add(group);
    const tg = { group, fillMat, ringMat, fill, rim, x, z, r, life: duration, max: duration, radius: r };
    this.telegraphs.push(tg);
    return tg;
  }

  cancelTelegraph(tg) {
    if (!tg) return;
    if (tg.group && tg.group.parent) tg.group.parent.remove(tg.group);
    if (tg.fill && tg.fill.geometry) tg.fill.geometry.dispose();
    if (tg.rim && tg.rim.geometry) tg.rim.geometry.dispose();
    if (tg.fillMat) tg.fillMat.dispose();
    if (tg.ringMat) tg.ringMat.dispose();
    const i = this.telegraphs.indexOf(tg);
    if (i >= 0) this.telegraphs.splice(i, 1);
  }

  fireEnemyProjectile(x, z, tx, tz, opts = {}) {
    const dx = tx - x, dz = tz - z;
    const len = Math.hypot(dx, dz) || 1;
    const speed = opts.speed || 8.5;
    const radius = opts.radius || 0.24;
    const color = opts.color || 0xc7f06d;
    const y = heightAt(x, z) + 1.1 + (opts.offsetY || 0);
    const mesh = new THREE.Mesh(this._orbGeo, this.orbMat(color));
    mesh.scale.setScalar(radius);
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
    this.projectiles.push({
      kind: 'projectile', mesh, x, z, y,
      vx: (dx / len) * speed, vz: (dz / len) * speed,
      dmg: opts.dmg || 8, radius, life: opts.life || 2.3, color, spin: 5 + Math.random() * 6,
    });
  }

  updateProjectiles(dt) {
    const p = this.player;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      if (pr.kind === 'bomb') {
        pr.t += dt / pr.dur;
        const k = Math.min(1, pr.t);
        pr.x = lerp(pr.sx, pr.tx, k);
        pr.z = lerp(pr.sz, pr.tz, k);
        pr.y = lerp(pr.sy, pr.ty, k) + Math.sin(k * Math.PI) * 2.2;
        pr.mesh.position.set(pr.x, pr.y, pr.z);
        pr.mesh.rotation.x += dt * pr.spin;
        pr.mesh.rotation.z += dt * pr.spin * 0.6;
        if (pr.t >= 1) {
          this.scene.remove(pr.mesh);
          this.projectiles.splice(i, 1);
          this.explodeBomb(pr.tx, pr.tz);
        }
        continue;
      }
      pr.life -= dt;
      const nx = pr.x + pr.vx * dt, nz = pr.z + pr.vz * dt;
      const gy = heightAt(nx, nz);
      if (pr.life <= 0 || gy < 0.12 || this.world.blocked(nx, nz, 0.02)) {
        this.scene.remove(pr.mesh);
        this.projectiles.splice(i, 1);
        this.spawnBurst(nx, Math.max(0.3, gy + 0.5), nz, pr.color, 3, 2.0);
        continue;
      }
      pr.x = nx; pr.z = nz;
      pr.y = gy + 1.08;
      pr.mesh.position.set(pr.x, pr.y, pr.z);
      pr.mesh.rotation.x += dt * pr.spin;
      pr.mesh.rotation.y += dt * pr.spin * 0.7;
      const pd = Math.hypot(p.x - pr.x, p.z - pr.z);
      if (pd < pr.radius + p.radius + 0.12 && p.invuln <= 0) {
        this.scene.remove(pr.mesh);
        this.projectiles.splice(i, 1);
        this.damagePlayer(pr.dmg, pr);
        this.spawnBurst(pr.x, pr.y, pr.z, pr.color, 5, 2.8);
      }
    }
  }

  clearProjectiles() {
    for (const pr of this.projectiles) if (pr.mesh) this.scene.remove(pr.mesh);
    this.projectiles.length = 0;
  }

  updateEffects(dt) {
    // Particles: simple ballistic debris.
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.scene.remove(pt.mesh);
        this.particles.splice(i, 1);
        continue;
      }
      pt.vy -= 11 * dt;
      pt.mesh.position.x += pt.vx * dt;
      pt.mesh.position.y += pt.vy * dt;
      pt.mesh.position.z += pt.vz * dt;
      pt.mesh.rotation.x += pt.rx * dt;
      pt.mesh.rotation.z += pt.rz * dt;
      const floor = heightAt(pt.mesh.position.x, pt.mesh.position.z) + 0.05;
      if (pt.mesh.position.y < floor) {
        pt.mesh.position.y = floor;
        pt.vy = Math.abs(pt.vy) * 0.25;
        pt.vx *= 0.6; pt.vz *= 0.6;
      }
      pt.mesh.scale.setScalar(pt.base * Math.max(0.05, pt.life / pt.max));
    }

    // Expanding additive shockwave rings.
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      fx.life -= dt;
      if (fx.life <= 0) {
        this.scene.remove(fx.mesh);
        fx.mat.dispose();
        this.effects.splice(i, 1);
        continue;
      }
      const k = 1 - fx.life / fx.max;
      const e = 1 - Math.pow(1 - k, 2);
      fx.mesh.scale.setScalar(Math.max(0.05, lerp(fx.r0, fx.r1, e)));
      fx.mat.opacity = fx.opacity * Math.pow(1 - k, 1.6);
    }

    // Boss attack telegraph circles.
    for (let i = this.telegraphs.length - 1; i >= 0; i--) {
      const tg = this.telegraphs[i];
      tg.life -= dt;
      if (tg.life <= 0) {
        this.cancelTelegraph(tg);
        continue;
      }
      const k = 1 - tg.life / tg.max;
      const pulse = 1 + Math.sin(this.time * 22) * 0.018;
      tg.group.scale.setScalar(tg.r * pulse);
      tg.fillMat.opacity = 0.1 + k * 0.24;
      tg.ringMat.opacity = 0.55 + 0.4 * k;
    }
  }

  clearEffects() {
    for (const tg of this.telegraphs.slice()) this.cancelTelegraph(tg);
    for (const fx of this.effects) {
      if (fx.mesh) this.scene.remove(fx.mesh);
      if (fx.mat) fx.mat.dispose();
    }
    this.effects.length = 0;
    for (const pt of this.particles) if (pt.mesh) this.scene.remove(pt.mesh);
    this.particles.length = 0;
  }
}

// === BOOTSTRAP ===
const game = new Game();
game.boot().catch((err) => {
  console.error('WYSPA ŚWIT — błąd uruchamiania:', err);
  const el = document.getElementById('loading-text');
  if (el) el.textContent = t('ui.loading.bootFail');
});
