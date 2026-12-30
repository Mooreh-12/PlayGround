import * as THREE from 'three';
import {
  ITEMS, ITEM_ORDER, WEAPONS, WEAPON_ORDER, RECIPES, CONSUMABLE_PRIORITY, SKILLS,
  ENEMIES, CAMPFIRES, TOWER_DEFS, TOWER_COST, AMBER_SPOTS, NOTES,
  MAIN_QUESTS, SIDE_QUEST, xpNeeded, getTips, regionAt,
} from './data.js';
import { t, tf, LANG_ORDER, LANG_SHORT, LANG_LABELS, getLang, applyDocumentLanguage } from './i18n.js';
import { PATHS, LAKE, TEMPLE, PLAZA, SHIP, WORLD_HALF, samplePath, heightAt, groundColor } from './world.js';
import { icon, itemIcon } from './icons.js';

export const recipeOutputId = (rec) => (rec.id === 'grillowana_ryba' ? 'grilled_fish' : rec.id);

const $ = (id) => document.getElementById(id);
const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
const fmtNum = (n) => String(Math.round(n));

const MENU_TABS = [
  { id: 'eq', icon: 'bag' },
  { id: 'craft', icon: 'scrap' },
  { id: 'skills', icon: 'star' },
  { id: 'quests', icon: 'quest' },
  { id: 'journal', icon: 'note' },
  { id: 'map', icon: 'map' },
  { id: 'more', icon: 'menu' },
];

const MAP_COLORS = {
  towerOn: '#58f0e2', towerOff: '#ffb24a', campOn: '#ff9a4a', campOff: '#8b9694',
  note: '#ffd15c', fishing: '#9fe6ff', amber: '#ff9d3c', player: '#fff3dc', boss: '#ff5a4a',
};

export class GameUI {
  constructor(game) {
    this.game = game;
    this.isTouch = false;
    this.floaters = [];
    this.promptLabel = null;
    this.lastPickup = null;
    this.promptAvailable = false;
    this.menuTab = 'eq';
    this.menuSig = '';
    this.questSig = '';
    this.bannerTimer = null;
    this.dialog = null;
    this.helpFromTitle = false;
    this.hudShown = false;
    this.overlayOpen = false;
    this.minimapAcc = 0;
    this.confirmRestartAt = 0;
    this.baseMap = null;
    this.pathSamples = PATHS.map((p) => ({ ...p, samples: samplePath(p, 6) }));
    this._v = new THREE.Vector3();
    this.padUIActive = false;
    this.padConnected = false;
    this.padFocusEl = null;
    this.padFocusKey = null;
    this._padModal = undefined;
    this.helpReturn = null;

    this.el = {
      body: document.body, loading: $('loading'), loadingText: $('loading-text'),
      title: $('title-screen'), btnStart: $('btn-start'), btnContinue: $('btn-continue'), btnHowto: $('btn-howto'),
      btnFullscreenTitle: $('btn-fullscreen-title'), btnLandscapeTitle: $('btn-landscape-title'),
      hud: $('hud'), touchUI: $('touch-ui'), joystick: $('joystick'), joyKnob: $('joystick-knob'),
      level: $('hud-level'), barHp: $('bar-hp'), barSta: $('bar-sta'), barHunger: $('bar-hunger'), txtHp: $('txt-hp'),
      qTitle: $('q-title'), qSteps: $('q-steps'), qSide: $('q-side'),
      btnBag: $('btn-bag'), btnMap: $('btn-map'), btnSound: $('btn-sound'), btnFullscreenHud: $('btn-fullscreen-hud'), btnPause: $('btn-pause'),
      minimap: $('minimap'), bossBar: $('boss-bar'), bossName: $('boss-name'), bossFill: $('boss-fill'), bossHp: $('boss-hp'),
      hotbar: $('hotbar'), quickHeal: $('quick-heal'), quickHealIco: $('quick-heal-ico'), quickHealName: $('quick-heal-name'), quickHealCount: $('quick-heal-count'), quickBomb: $('quick-bomb'), quickBombCount: $('quick-bomb-count'),
      prompt: $('interact-prompt'), promptText: $('prompt-text'),
      tAttack: $('t-attack'), tDodge: $('t-dodge'), tInteract: $('t-interact'), tHeal: $('t-heal'), tBomb: $('t-bomb'),
      toasts: $('toasts'), banner: $('region-banner'), rbName: $('rb-name'), rbSub: $('rb-sub'),
      floaters: $('floaters'), vignette: $('vignette'),
      menuOverlay: $('menu-overlay'), menuTitle: $('menu-title'), menuSub: $('menu-sub'), menuClose: $('menu-close'), menuTabs: $('menu-tabs'), menuBody: $('menu-body'),
      campOverlay: $('campfire-overlay'), campTitle: $('campfire-title'), campSub: $('campfire-sub'), campClose: $('campfire-close'), campBody: $('campfire-body'),
      noteOverlay: $('note-overlay'), notePlace: $('note-place'), noteTitle: $('note-title'), noteText: $('note-text'), noteClose: $('note-close'),
      helpOverlay: $('help-overlay'), helpClose: $('help-close'), helpBody: $('help-body'),
      dialogue: $('dialogue-overlay'), dlgAvatar: $('dlg-avatar'), dlgName: $('dlg-name'), dlgText: $('dlg-text'), dlgDots: $('dlg-dots'), dlgNext: $('dlg-next'),
      death: $('death-overlay'), deathStats: $('death-stats'), btnRespawn: $('btn-respawn'),
      ending: $('ending-overlay'), endingStats: $('ending-stats'), btnEndingContinue: $('btn-ending-continue'),
    };

    this.el.miniCtx = this.el.minimap.getContext('2d');
    this.fillIcons();
    this.setupPadBadges();
    this.bind();
    this.detectTouch();
    this.el.helpBody.innerHTML = this.helpHTML();
    this.applyLanguage();
    this.updateSystemState();
  }

  setupPadBadges() {
    const badges = [
      ['#t-attack', 'x', 'X'],
      ['#t-dodge', 'b', 'B'],
      ['#t-interact', 'a', 'A'],
      ['#t-heal', 'y', 'Y'],
      ['#t-bomb', 'lb', 'LB'],
      ['#quick-heal', 'y', 'Y'],
      ['#quick-bomb', 'lb', 'LB'],
      ['#btn-bag', 'l3', 'L3'],
      ['#btn-map', 'back', 'Back'],
      ['#btn-fullscreen-hud', 'r3', 'R3'],
      ['#btn-pause', 'start', 'Start'],
      ['#interact-prompt', 'a', 'A'],
    ];
    for (const [sel, cls, label] of badges) {
      const el = document.querySelector(sel);
      if (!el || el.querySelector(`.pad-badge.pad-${cls}`)) continue;
      const badge = document.createElement('span');
      badge.className = `pad-badge pad-${cls}`;
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = label;
      if (sel === '#interact-prompt') el.prepend(badge);
      else el.appendChild(badge);
    }
  }

  setIconKeepBadge(el, name) {
    if (!el) return;
    const badge = el.querySelector('.pad-badge');
    el.innerHTML = icon(name);
    if (badge) el.appendChild(badge);
  }

  updateSystemState(rerenderMenu = false) {
    const g = this.game;
    const full = !!g.fullscreenActive();
    const land = !!g.landscapePreferred;
    document.body.classList.toggle('is-fullscreen', full);
    document.body.classList.toggle('landscape-pref', land);
    if (this.el.btnFullscreenHud) {
      this.setIconKeepBadge(this.el.btnFullscreenHud, full ? 'fullscreenExit' : 'fullscreen');
      this.el.btnFullscreenHud.classList.toggle('active', full);
      this.el.btnFullscreenHud.setAttribute('aria-label', t(full ? 'ui.more.fullscreenOn' : 'ui.more.fullscreenOff'));
    }
    if (this.el.btnFullscreenTitle) {
      this.el.btnFullscreenTitle.innerHTML = `${icon(full ? 'fullscreenExit' : 'fullscreen')}<span>${this.esc(t(full ? 'ui.more.fullscreenOn' : 'ui.more.fullscreenOff'))}</span>`;
      this.el.btnFullscreenTitle.classList.toggle('active', full);
    }
    if (this.el.btnLandscapeTitle) {
      this.el.btnLandscapeTitle.innerHTML = `${icon('rotate')}<span>${this.esc(t(land ? 'ui.more.landscapeOn' : 'ui.more.landscapeOff'))}</span>`;
      this.el.btnLandscapeTitle.classList.toggle('active', land);
    }
    if (rerenderMenu && g.modal === 'menu') this.renderMenu(true);
  }

  setGamepadConnected(connected) {
    if (this.padConnected === connected) return;
    this.padConnected = connected;
    document.body.classList.toggle('pad-connected', connected);
    if (connected) this.toast(t('ui.msg.padConnected'), 'shield', 'teal', 2600);
  }

  // ---------------------------------------------------------------- language
  applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
  }

  langButtonsHtml() {
    const lang = getLang();
    return LANG_ORDER.map((code) =>
      `<button class="lang-btn${code === lang ? ' active' : ''}" data-set-lang="${code}" title="${LANG_LABELS[code]}" aria-label="${LANG_LABELS[code]}" aria-pressed="${code === lang}">${LANG_SHORT[code]}</button>`).join('');
  }

  applyLanguage() {
    applyDocumentLanguage();
    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));
    this.applyI18n();
    const logoHtml = `${this.esc(t('meta.logo1'))}<br><em>${this.esc(t('meta.logo2'))}</em>`;
    document.querySelectorAll('.title-logo, .loading-logo').forEach((el) => { el.innerHTML = logoHtml; });
    const titleLang = document.getElementById('title-lang');
    if (titleLang) {
      titleLang.innerHTML = this.langButtonsHtml();
      titleLang.setAttribute('aria-label', t('ui.language.label'));
    }
    this.el.helpBody.innerHTML = this.helpHTML();
    this.questSig = '';
    this.promptLabel = null;
    this.lastPickup = null;
    this.updateSystemState();
    if (this.game.state) { this.updateHUD(); this.updateQuestCard(); }
    if (this.game.modal === 'menu') this.renderMenu(true);
    if (this.padUIActive) this.restorePadFocus();
  }

  fillIcons() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = icon(el.getAttribute('data-icon'));
    });
    this.el.quickHealIco.innerHTML = icon('apteczka');
  }

  detectTouch() {
    const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    this.isTouch = coarse || 'ontouchstart' in window || window.innerWidth <= 900;
    document.body.classList.toggle('touch', this.isTouch);
    this.syncChrome();
  }

  syncChrome() {
    this.el.touchUI.classList.toggle('hidden', !(this.hudShown && this.isTouch));
    const modal = this.game.modal;
    if (modal !== this._padModal) {
      this._padModal = modal;
      this.clearPadFocus();
    }
    document.body.classList.toggle('modal-open', !!modal && modal !== 'title');
  }

  // ---------------------------------------------------------------- binding
  bind() {
    const g = this.game;
    this.el.btnStart.addEventListener('click', () => g.startNewGame());
    this.el.btnContinue.addEventListener('click', () => g.continueGame());
    this.el.btnHowto.addEventListener('click', () => this.openHelp());
    this.el.title.addEventListener('click', (e) => {
      const b = e.target.closest('[data-set-lang]');
      if (b) g.setLanguage(b.getAttribute('data-set-lang'));
    });

    this.el.btnBag.addEventListener('click', () => g.openMenu('eq'));
    this.el.btnMap.addEventListener('click', () => g.openMenu('map'));
    this.el.btnPause.addEventListener('click', () => g.openMenu('more'));
    this.el.btnSound.addEventListener('click', () => g.toggleSound());
    if (this.el.btnFullscreenHud) this.el.btnFullscreenHud.addEventListener('click', () => g.toggleFullscreen());
    if (this.el.btnFullscreenTitle) this.el.btnFullscreenTitle.addEventListener('click', () => g.toggleFullscreen());
    if (this.el.btnLandscapeTitle) this.el.btnLandscapeTitle.addEventListener('click', () => g.toggleLandscape());

    this.el.quickHeal.addEventListener('click', () => g.tryHeal());
    this.el.quickBomb.addEventListener('click', () => g.tryBomb());

    this.el.menuClose.addEventListener('click', () => this.closeMenu());
    this.el.menuOverlay.addEventListener('click', (e) => { if (e.target === this.el.menuOverlay) this.closeMenu(); });
    this.el.menuTabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tab]');
      if (!b) return;
      this.menuTab = b.getAttribute('data-tab');
      g.audio.play('ui');
      this.renderMenu();
    });
    this.el.menuBody.addEventListener('click', (e) => this.onMenuClick(e));

    this.el.campClose.addEventListener('click', () => this.closeCampfire());
    this.el.campOverlay.addEventListener('click', (e) => { if (e.target === this.el.campOverlay) this.closeCampfire(); });
    this.el.campBody.addEventListener('click', (e) => {
      const b = e.target.closest('[data-camp]');
      if (!b) return;
      const action = b.getAttribute('data-camp');
      if (action === 'rest') { g.restAt(b.getAttribute('data-id')); }
      else if (action === 'travel') { g.travelTo(b.getAttribute('data-id')); }
      else if (action === 'close') this.closeCampfire();
    });

    this.el.noteClose.addEventListener('click', () => this.closeNote());
    this.el.noteOverlay.addEventListener('click', (e) => { if (e.target === this.el.noteOverlay) this.closeNote(); });

    this.el.helpClose.addEventListener('click', () => this.closeHelp());
    this.el.helpOverlay.addEventListener('click', (e) => { if (e.target === this.el.helpOverlay) this.closeHelp(); });

    this.el.dlgNext.addEventListener('click', (e) => { e.stopPropagation(); this.advanceDialogue(); });
    this.el.dialogue.addEventListener('click', (e) => {
      if (e.target.closest('#dlg-next')) return;
      if (e.target === this.el.dialogue || e.target.closest('.dialogue-card')) this.advanceDialogue();
    });

    this.el.btnRespawn.addEventListener('click', () => g.respawn());
    this.el.btnEndingContinue.addEventListener('click', () => g.closeEnding());

    this.bindTouch();
    window.addEventListener('resize', () => this.detectTouch());
    window.addEventListener('pointerdown', () => {
      this.padUIActive = false;
      this.clearPadFocus();
    }, true);
  }

  bindTouch() {
    const g = this.game;
    const joy = this.el.joystick, knob = this.el.joyKnob;
    let joyId = null;
    const setJoy = (e) => {
      const r = joy.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const max = r.width * 0.34;
      const len = Math.hypot(dx, dy);
      if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
      knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      g.input.joyX = dx / max;
      g.input.joyY = -dy / max;
      g.input.joyActive = true;
    };
    const endJoy = (e) => {
      if (joyId !== e.pointerId) return;
      joyId = null;
      joy.classList.remove('active');
      knob.style.transform = 'translate(0px, 0px)';
      g.input.joyX = 0; g.input.joyY = 0; g.input.joyActive = false;
    };
    joy.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (joyId !== null) return;
      joyId = e.pointerId;
      try { joy.setPointerCapture(joyId); } catch { /* ignore */ }
      joy.classList.add('active');
      setJoy(e);
    });
    joy.addEventListener('pointermove', (e) => { if (e.pointerId === joyId) { e.preventDefault(); setJoy(e); } });
    joy.addEventListener('pointerup', endJoy);
    joy.addEventListener('pointercancel', endJoy);
    joy.addEventListener('lostpointercapture', endJoy);

    const tap = (el, fn) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        el.classList.add('pressed');
        try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        fn(e);
      });
      const up = () => el.classList.remove('pressed');
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('lostpointercapture', up);
    };
    // Attack can be held for repeated swings.
    this.el.tAttack.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.el.tAttack.classList.add('pressed');
      try { this.el.tAttack.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      g.input.touchAttack = true;
      g.tryAttack();
    });
    const attackUp = () => { this.el.tAttack.classList.remove('pressed'); g.input.touchAttack = false; };
    this.el.tAttack.addEventListener('pointerup', attackUp);
    this.el.tAttack.addEventListener('pointercancel', attackUp);
    this.el.tAttack.addEventListener('lostpointercapture', attackUp);
    tap(this.el.tDodge, () => g.tryDodge());
    tap(this.el.tInteract, () => g.doInteract());
    tap(this.el.tHeal, () => g.tryHeal());
    tap(this.el.tBomb, () => g.tryBomb());
  }

  // ---------------------------------------------------------------- sound icon
  setSoundIcon(muted) {
    this.setIconKeepBadge(this.el.btnSound, muted ? 'soundOff' : 'soundOn');
  }

  // ---------------------------------------------------------------- loading / title / chrome
  hideLoading() { this.el.loading.classList.add('hidden'); }
  setLoadingText(t) { if (this.el.loadingText) this.el.loadingText.textContent = t; }

  showTitle() {
    this.el.title.classList.remove('hidden');
    this.el.btnContinue.classList.toggle('hidden', !this.game.hasSave());
    this.hudShown = false;
    this.el.hud.classList.add('hidden');
    this.syncChrome();
    if (this.padUIActive) this.padEnsureFocus();
  }
  hideTitle() { this.el.title.classList.add('hidden'); }

  showHUD() {
    this.hudShown = true;
    this.el.hud.classList.remove('hidden');
    this.syncChrome();
  }
  hideHUD() {
    this.hudShown = false;
    this.el.hud.classList.add('hidden');
    this.syncChrome();
  }

  // ---------------------------------------------------------------- prompt
  setPrompt(prompt) {
    const label = prompt ? prompt.label : null;
    this.promptAvailable = !!prompt;
    this.el.tInteract.classList.toggle('available', !!prompt);
    this.el.tInteract.classList.toggle('empty', !prompt);
    if (label === this.promptLabel) return;
    this.promptLabel = label;
    if (!label) { this.el.prompt.classList.add('hidden'); return; }
    this.el.promptText.textContent = label;
    this.el.prompt.classList.remove('hidden');
  }

  // ---------------------------------------------------------------- toasts
  toast(text, iconName = 'check', tone = '', duration = 2800) {
    const el = document.createElement('div');
    el.className = `toast ${tone}`;
    el.innerHTML = `${icon(iconName)}<span class="toast-txt"></span>`;
    el.querySelector('.toast-txt').textContent = text;
    this.el.toasts.appendChild(el);
    while (this.el.toasts.children.length > 5) this.el.toasts.firstElementChild.remove();
    const timer = setTimeout(() => this.dismissToast(el), duration);
    el._timer = timer;
    return el;
  }

  dismissToast(el) {
    if (!el || !el.isConnected || el.classList.contains('out')) return;
    clearTimeout(el._timer);
    el.classList.add('out');
    setTimeout(() => el.remove(), 240);
  }

  notifyPickup(id, n) {
    const item = ITEMS[id];
    if (!item) return;
    const now = performance.now();
    const last = this.lastPickup;
    if (last && last.id === id && now - last.t < 1200 && last.el.isConnected) {
      last.n += n; last.t = now;
      last.el.querySelector('.toast-txt').textContent = `+${last.n} ${item.name}`;
      clearTimeout(last.el._timer);
      last.el._timer = setTimeout(() => this.dismissToast(last.el), 2300);
      return;
    }
    const el = this.toast(`+${n} ${item.name}`, id, '', 2300);
    last && clearTimeout(last.el._timer);
    this.lastPickup = { id, n, t: now, el };
  }

  // ---------------------------------------------------------------- floaters
  addFloater(pos, text, cls = 'dmg') {
    if (!pos) return;
    if (this.floaters.length > 26) {
      const old = this.floaters.shift();
      old.el.remove();
    }
    const el = document.createElement('span');
    el.className = `floater ${cls}`;
    el.textContent = text;
    el.style.opacity = '1';
    this.el.floaters.appendChild(el);
    this.floaters.push({
      el, pos: new THREE.Vector3(pos.x, pos.y, pos.z), life: 0.9, max: 0.9,
      dx: (Math.random() - 0.5) * 42,
    });
  }

  clearFloaters() {
    for (const f of this.floaters) f.el.remove();
    this.floaters.length = 0;
  }

  updateFloaters(dt, camera) {
    if (!this.floaters.length) return;
    const w = window.innerWidth, h = window.innerHeight, v = this._v;
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.life -= dt;
      if (f.life <= 0) { f.el.remove(); this.floaters.splice(i, 1); continue; }
      const k = 1 - f.life / f.max;
      v.copy(f.pos);
      v.y += k * 1.15;
      v.project(camera);
      if (v.z > 1) { f.el.style.opacity = '0'; continue; }
      const x = (v.x * 0.5 + 0.5) * w + f.dx * k;
      const y = (-v.y * 0.5 + 0.5) * h;
      const sc = 0.72 + Math.min(1, k * 7) * 0.28 + (f.life < 0.2 ? 0.12 : 0);
      f.el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${sc.toFixed(3)})`;
      f.el.style.opacity = f.life < 0.25 ? String(Math.max(0, f.life / 0.25)) : '1';
    }
  }

  hurtFlash() {
    const v = this.el.vignette;
    v.classList.remove('hurt');
    void v.offsetWidth;
    v.classList.add('hurt');
  }
  setLowHp(on) { this.el.vignette.classList.toggle('low-hp', !!on); }

  // ---------------------------------------------------------------- HUD
  updateHUD() {
    const g = this.game, s = g.state;
    if (!s) return;
    const maxHp = g.maxHp(), maxSta = g.maxStamina();
    this.el.level.textContent = String(s.level);
    this.el.barHp.style.width = `${Math.max(0, Math.min(100, (s.hp / maxHp) * 100))}%`;
    this.el.barSta.style.width = `${Math.max(0, Math.min(100, (g.stamina / maxSta) * 100))}%`;
    this.el.barHunger.style.width = `${Math.max(0, Math.min(100, s.hunger))}%`;
    this.el.txtHp.textContent = `${Math.ceil(Math.max(0, s.hp))} / ${Math.round(maxHp)}`;

    const healKey = CONSUMABLE_PRIORITY.find((k) => (s.inv[k] || 0) > 0);
    const healTotal = CONSUMABLE_PRIORITY.reduce((a, k) => a + (s.inv[k] || 0), 0);
    const healItem = healKey ? ITEMS[healKey] : null;
    if (healItem) {
      if (this.el.quickHealIco.dataset.cur !== healKey) {
        this.el.quickHealIco.dataset.cur = healKey;
        this.el.quickHealIco.innerHTML = icon(healKey);
      }
      this.el.quickHealName.textContent = healItem.name;
      this.el.quickHealCount.textContent = String(healTotal);
    } else {
      this.el.quickHealName.textContent = t('ui.hud.noFood');
      this.el.quickHealCount.textContent = '0';
    }
    this.el.quickHeal.classList.toggle('empty', healTotal <= 0);
    this.el.tHeal.classList.toggle('empty', healTotal <= 0);
    this.el.quickBombCount.textContent = String(s.inv.firecracker || 0);
    this.el.quickBomb.classList.toggle('empty', (s.inv.firecracker || 0) <= 0);
    this.el.tBomb.classList.toggle('empty', (s.inv.firecracker || 0) <= 0);
    this.el.tHeal.classList.toggle('empty', healTotal <= 0);
    this.setLowHp(s.hp / maxHp < 0.28);
  }

  updateQuestCard() {
    const s = this.game.state;
    if (!s) return;
    const q = MAIN_QUESTS[s.quests.stage] || MAIN_QUESTS.q_talk;
    const steps = q.steps(s).map((st) => (typeof st === 'string' ? { text: st, done: false } : st));
    const stepsKey = steps.map((x) => `${x.done ? 1 : 0}:${x.text}`).join('|');
    const sideOn = s.quests.amberOffered && !s.quests.amberDone;
    const sideKey = sideOn ? `amber:${s.quests.amberFound}:${s.inv.amber}` : 'off';
    const sig = `${s.quests.stage}|${stepsKey}|${sideKey}`;
    if (sig === this.questSig) return;
    this.questSig = sig;
    this.el.qTitle.textContent = q.title;
    this.el.qSteps.innerHTML = steps.map((st) => `<div class="q-step${st.done ? ' done' : ''}">${this.esc(st.text)}</div>`).join('');
    if (sideOn) {
      this.el.qSide.classList.remove('hidden');
      this.el.qSide.innerHTML = `${icon('amber')}<span>${this.esc(tf('ui.hud.sideQuest', { n: Math.min(3, s.inv.amber) }))}</span>`;
    } else {
      this.el.qSide.classList.add('hidden');
    }
  }

  updateBossBar(boss) {
    if (!boss || boss.dead || !boss.aggro) {
      this.el.bossBar.classList.add('hidden');
      return;
    }
    this.el.bossBar.classList.remove('hidden');
    this.el.bossName.textContent = boss.def.name;
    const r = Math.max(0, Math.min(1, boss.hp / boss.maxHp));
    this.el.bossFill.style.width = `${(r * 100).toFixed(1)}%`;
    this.el.bossHp.textContent = `${Math.ceil(Math.max(0, boss.hp))} / ${boss.maxHp}`;
  }

  showBanner(region) {
    if (!region) return;
    this.el.rbName.textContent = region.name;
    this.el.rbSub.textContent = region.sub || '';
    this.el.banner.classList.add('show');
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => this.el.banner.classList.remove('show'), 2900);
  }

  esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  // ---------------------------------------------------------------- menu
  renderMenu(keepScroll = false) {
    const s = this.game.state;
    if (!s) return;
    const tab = MENU_TABS.find((tb) => tb.id === this.menuTab) || MENU_TABS[0];
    this.el.menuTitle.textContent = t(`ui.tabs.${tab.id}.title`);
    this.el.menuSub.textContent = t(`ui.tabs.${tab.id}.sub`);
    this.el.menuTabs.innerHTML = MENU_TABS.map((tb) =>
      `<button class="tab-btn${tb.id === tab.id ? ' active' : ''}" data-tab="${tb.id}">${icon(tb.icon)}<span>${this.esc(t(`ui.tabs.${tb.id}.label`))}</span></button>`).join('');
    const scroll = keepScroll ? this.el.menuBody.scrollTop : 0;
    let html = '';
    switch (tab.id) {
      case 'eq': html = this.menuEquip(s); break;
      case 'craft': html = this.menuCraft(s); break;
      case 'skills': html = this.menuSkills(s); break;
      case 'quests': html = this.menuQuests(s); break;
      case 'journal': html = this.menuJournal(s); break;
      case 'map': html = this.menuMap(s); break;
      default: html = this.menuMore(s); break;
    }
    this.el.menuBody.innerHTML = html;
    this.el.menuBody.scrollTop = scroll;
    if (tab.id === 'map') this.drawBigMap();
    if (this.padUIActive) this.restorePadFocus();
  }

  menuEquip(s) {
    const g = this.game;
    const wdef = WEAPONS[s.weapon] || WEAPONS.kij;
    const dmg = Math.round(wdef.dmg * (1 + 0.12 * (s.skills.sila || 0)));
    const xpPct = Math.min(100, (s.xp / xpNeeded(s.level)) * 100);
    let html = `<div class="inv-summary">
      <div class="stat-pill">${icon('star')}<span>${this.esc(t('ui.hud.level'))}</span><b>${s.level}</b></div>
      <div class="stat-pill">${icon('attack')}<span>${this.esc(t('ui.hud.damage'))}</span><b>${dmg}</b></div>
      <div class="stat-pill">${icon('heart')}<span>${this.esc(t('ui.hud.life'))}</span><b>${Math.ceil(Math.max(0, s.hp))}/${Math.round(g.maxHp())}</b></div>
      <div class="stat-pill">${icon('camp')}<span>${this.esc(t('ui.hud.time'))}</span><b>${fmtTime(s.playTime)}</b></div>
      <div class="xp-track" title="${this.esc(t('ui.hud.xp'))}"><i style="width:${xpPct.toFixed(1)}%"></i></div>
    </div>`;

    const owned = WEAPON_ORDER.filter((id) => s.weapons[id]);
    html += `<div class="sec-title">${icon('attack')} ${this.esc(t('ui.hud.weapons'))} <span class="count">${owned.length}/${WEAPON_ORDER.length}</span></div><div class="item-list">`;
    for (const id of WEAPON_ORDER) {
      const w = WEAPONS[id];
      const has = !!s.weapons[id];
      const eq = s.weapon === id;
      html += `<div class="item-card${eq ? ' equipped' : ''}"${has ? '' : ' style="opacity:.5"'}>
        <div class="item-ico">${icon(has ? id : 'lock')}</div>
        <div class="item-main">
          <div class="item-name">${this.esc(w.name)} <span class="badge">${this.esc(tf('ui.hud.dmgBadge', { n: w.dmg }))}</span>${eq ? `<span class="badge amber">${this.esc(t('ui.hud.equipped'))}</span>` : ''}</div>
          <div class="item-desc">${has ? this.esc(w.desc) : this.esc(t('ui.hud.craftWeaponHint'))}</div>
        </div>
        ${has && !eq ? `<button class="btn-sm" data-equip="${id}">${this.esc(t('ui.hud.equip'))}</button>` : ''}
      </div>`;
    }
    html += '</div>';

    const healIds = CONSUMABLE_PRIORITY.filter((id) => (s.inv[id] || 0) > 0);
    html += `<div class="sec-title">${icon('heal')} ${this.esc(t('ui.hud.healFood'))} <span class="count">${healIds.length}</span></div>`;
    if (healIds.length) {
      html += '<div class="item-list">';
      for (const id of healIds) {
        const it = ITEMS[id];
        html += `<div class="item-card">
          <div class="item-ico">${icon(id)}</div>
          <div class="item-main">
            <div class="item-name">${this.esc(it.name)} <span class="badge amber">×${s.inv[id]}</span></div>
            <div class="item-desc">${this.esc(it.desc)}</div>
          </div>
          <button class="btn-sm teal" data-use="${id}">${this.esc(t('ui.hud.use'))}</button>
        </div>`;
      }
      html += '</div>';
    } else {
      html += `<div class="help-note">${this.esc(t('ui.hud.noFoodHint'))}</div>`;
    }

    const mats = ITEM_ORDER.filter((id) => id !== 'crystal' && id !== 'amber' && id !== 'relic');
    const ownedMats = mats.filter((id) => (s.inv[id] || 0) > 0);
    html += `<div class="sec-title">${icon('scrap')} ${this.esc(t('ui.hud.materials'))} <span class="count">${ownedMats.length}/${mats.length}</span></div>`;
    if (ownedMats.length) {
      html += '<div class="mat-grid">';
      for (const id of ownedMats) {
        const it = ITEMS[id];
        html += `<div class="mat-tile">
          <div class="mat-top"><span class="item-ico">${icon(id)}</span><span class="mat-count">${s.inv[id]}</span></div>
          <div class="mat-name">${this.esc(it.name)}</div><div class="mat-desc">${this.esc(it.desc)}</div>
        </div>`;
      }
      html += '</div>';
    } else {
      html += `<div class="help-note">${this.esc(t('ui.hud.emptyMats'))}</div>`;
    }

    const special = ['amber', 'relic', 'crystal'].filter((id) => (s.inv[id] || 0) > 0);
    if (special.length) {
      html += `<div class="sec-title">${icon('star')} ${this.esc(t('ui.hud.special'))}</div><div class="mat-grid">`;
      for (const id of special) {
        const it = ITEMS[id];
        html += `<div class="mat-tile">
          <div class="mat-top"><span class="item-ico">${icon(id)}</span><span class="mat-count">${s.inv[id]}</span></div>
          <div class="mat-name">${this.esc(it.name)}</div><div class="mat-desc">${this.esc(it.desc)}</div>
        </div>`;
      }
      html += '</div>';
    }
    return html;
  }

  menuCraft(s) {
    const g = this.game;
    let html = `<div class="help-note">${t('ui.craft.hint')}</div>`;
    for (const rec of RECIPES) {
      const outId = recipeOutputId(rec);
      const isWeapon = rec.type === 'weapon';
      const has = isWeapon && !!s.weapons[outId];
      const can = !has && g.canCraft(rec);
      const needs = Object.entries(rec.need).map(([k, n]) => {
        const have = s.inv[k] || 0;
        return `<span class="need ${have >= n ? 'ok' : 'miss'}">${icon(k)} ${this.esc(ITEMS[k].name)} ${have}/${n}</span>`;
      }).join('');
      html += `<div class="item-list one" style="margin-bottom:8px"><div class="item-card recipe">
        <div class="item-ico">${icon(outId)}</div>
        <div class="item-main">
          <div class="item-name">${this.esc(rec.name)} <span class="badge ${isWeapon ? 'amber' : 'teal'}">${this.esc(t(isWeapon ? 'ui.craft.weapon' : 'ui.craft.item'))}</span></div>
          <div class="item-desc">${this.esc(rec.desc)}</div>
          <div class="needs">${needs}</div>
        </div>
        <div class="recipe-foot">
          <div class="recipe-status">${this.esc(t(has ? 'ui.craft.owned' : can ? 'ui.craft.can' : 'ui.craft.missing'))}</div>
          <button class="btn-sm${isWeapon ? '' : ' teal'}" data-craft="${rec.id}" ${can ? '' : 'disabled'}>${this.esc(t(has ? 'ui.craft.crafted' : 'ui.craft.craft'))}</button>
        </div>
      </div></div>`;
    }
    return html;
  }

  menuSkills(s) {
    const pts = s.skillPoints || 0;
    let html = `<div class="skill-pts">${icon('star')} ${this.esc(t('ui.skills.available'))} <b>${pts}</b></div>`;
    for (const sk of SKILLS) {
      const lvl = s.skills[sk.id] || 0;
      const maxed = lvl >= sk.max;
      const pips = Array.from({ length: sk.max }, (_, i) => `<span class="pip${i < lvl ? ' on' : ''}"></span>`).join('');
      html += `<div class="skill-card">
        <div class="item-ico">${icon(sk.icon)}</div>
        <div class="item-main">
          <div class="skill-name">${this.esc(sk.name)} <span class="badge">${lvl}/${sk.max}</span></div>
          <div class="skill-desc">${this.esc(sk.desc)}</div>
          <div class="pips">${pips}</div>
        </div>
        <button class="btn-sm teal" data-skill="${sk.id}" ${(pts <= 0 || maxed) ? 'disabled' : ''}>${this.esc(t(maxed ? 'ui.skills.max' : 'ui.skills.upgrade'))}</button>
      </div>`;
    }
    html += `<div class="help-note" style="margin-top:4px">${t('ui.skills.pointsHint')}</div>`;
    return html;
  }

  questBlock(q, cls, kicker, steps, desc) {
    const rows = steps.map((raw) => {
      const st = typeof raw === 'string' ? { text: raw, done: false } : raw;
      return `<div class="step-row${st.done ? ' done' : ''}"><span class="step-box">${icon('check')}</span><span>${this.esc(st.text)}</span></div>`;
    }).join('');
    return `<div class="quest-block ${cls}">
      <div class="qb-kicker">${icon(cls === 'side' ? 'amber' : 'quest')} ${this.esc(kicker)}</div>
      <div class="qb-title">${this.esc(q.title)}</div>
      <div class="qb-desc">${this.esc(q.desc)}</div>
      ${rows}
    </div>`;
  }

  menuQuests(s) {
    const stage = s.quests.stage;
    const mq = MAIN_QUESTS[stage] || MAIN_QUESTS.q_talk;
    let html = this.questBlock(mq, stage === 'q_done' ? 'done' : '', t('ui.quests.main'), mq.steps(s), mq.desc);
    if (s.quests.amberOffered) {
      const sq = SIDE_QUEST.s_amber;
      html += this.questBlock(sq, s.quests.amberDone ? 'done' : 'side', t(s.quests.amberDone ? 'ui.quests.sideDone' : 'ui.quests.side'), sq.steps(s), sq.desc);
    } else {
      html += `<div class="help-note">${t('ui.quests.sideHint')}</div>`;
    }
    const notesFound = NOTES.filter((n) => s.notes[n.id]).length;
    const fires = CAMPFIRES.filter((c) => s.campfires[c.id]).length;
    html += `<div class="sec-title">${icon('map')} ${this.esc(t('ui.quests.progress'))}</div><div class="inv-summary">
      <div class="stat-pill">${icon('note')}<span>${this.esc(t('ui.quests.notes'))}</span><b>${notesFound}/${NOTES.length}</b></div>
      <div class="stat-pill">${icon('scrap')}<span>${this.esc(t('ui.quests.broken'))}</span><b>${s.stats.broken || 0}</b></div>
      <div class="stat-pill">${icon('attack')}<span>${this.esc(t('ui.quests.kills'))}</span><b>${s.stats.kills || 0}</b></div>
      <div class="stat-pill">${icon('camp')}<span>${this.esc(t('ui.quests.campfires'))}</span><b>${fires}/${CAMPFIRES.length}</b></div>
    </div>`;
    return html;
  }

  menuJournal(s) {
    const found = NOTES.filter((n) => s.notes[n.id]).length;
    let html = `<div class="sec-title">${icon('note')} ${this.esc(t('ui.journal.title'))} <span class="count">${found}/${NOTES.length}</span></div>`;
    for (const n of NOTES) {
      if (s.notes[n.id]) {
        html += `<details class="jnote">
          <summary data-journal="${n.id}"><span class="item-ico">${icon('note')}</span><span><span class="jtitle">${this.esc(n.title)}</span><br><span class="jplace">${this.esc(n.place)}</span></span></summary>
          <div class="jtext">${this.esc(n.text)}</div>
        </details>`;
      } else {
        html += `<div class="jnote locked"><div style="display:flex;align-items:center;gap:9px">
          <span class="item-ico">${icon('lock')}</span>
          <span><span class="jtitle">${this.esc(t('ui.journal.locked'))}</span><br><span class="jplace">${this.esc(n.place)}</span></span>
        </div></div>`;
      }
    }
    if (!found) {
      html += `<div class="help-note" style="margin-top:10px">${this.esc(t('ui.journal.hint'))}</div>`;
    }
    return html;
  }

  menuMap() {
    const lg = (key, color) => `<span class="lg"><i style="background:${color}"></i>${this.esc(t(`ui.map.${key}`))}</span>`;
    return `<div class="map-wrap">
      <canvas id="big-map" width="600" height="600" aria-label="${this.esc(t('ui.map.aria'))}"></canvas>
      <div class="map-legend">
        ${lg('player', MAP_COLORS.player)}
        ${lg('towerOn', MAP_COLORS.towerOn)}
        ${lg('towerOff', MAP_COLORS.towerOff)}
        ${lg('camp', MAP_COLORS.campOn)}
        ${lg('note', MAP_COLORS.note)}
        ${lg('amber', MAP_COLORS.amber)}
        ${lg('fishing', MAP_COLORS.fishing)}
        ${lg('boss', MAP_COLORS.boss)}
      </div>
    </div>`;
  }

  menuMore(s) {
    const g = this.game;
    const muted = g.audio.muted;
    const full = g.fullscreenActive();
    const land = !!g.landscapePreferred;
    const tipList = getTips();
    const tip = tipList.length ? tipList[Math.floor((s.playTime || 0) / 50) % tipList.length] : '';
    const armed = performance.now() - g.restartArmedAt < 4000;
    const savedTime = s.savedAt
      ? new Date(s.savedAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      : '—';
    const e = (v) => this.esc(v);
    return `<div class="more-grid">
      <button class="more-btn" data-action="resume">${icon('arrow')}<span>${e(t('ui.more.resume'))}<small>${e(t('ui.more.resumeSub'))}</small></span></button>
      <button class="more-btn" data-action="save">${icon('check')}<span>${e(t('ui.more.save'))}<small>${e(t('ui.more.saveSub'))}</small></span></button>
      <button class="more-btn" data-action="help">${icon('interact')}<span>${e(t('ui.more.help'))}<small>${e(t('ui.more.helpSub'))}</small></span></button>
      <button class="more-btn" data-action="sound">${icon(muted ? 'soundOff' : 'soundOn')}<span>${e(t(muted ? 'ui.more.soundOff' : 'ui.more.soundOn'))}<small>${e(t('ui.more.soundSub'))}</small></span></button>
      <button class="more-btn${full ? ' active' : ''}" data-action="fullscreen">${icon(full ? 'fullscreenExit' : 'fullscreen')}<span>${e(t(full ? 'ui.more.fullscreenOn' : 'ui.more.fullscreenOff'))}<small>${e(t('ui.more.fullscreenSub'))}</small></span></button>
      <button class="more-btn${land ? ' active' : ''}" data-action="landscape">${icon('rotate')}<span>${e(t(land ? 'ui.more.landscapeOn' : 'ui.more.landscapeOff'))}<small>${e(t('ui.more.landscapeSub'))}</small></span></button>
      <button class="more-btn danger" data-action="restart">${icon(armed ? 'shield' : 'close')}<span>${e(t(armed ? 'ui.more.restartConfirm' : 'ui.more.restart'))}<small>${e(t(armed ? 'ui.more.restartConfirmSub' : 'ui.more.restartSub'))}</small></span></button>
    </div>
    <div class="more-lang">
      <div class="sec-title">${icon('star')} ${e(t('ui.language.label'))}</div>
      <div class="lang-switch">${this.langButtonsHtml()}</div>
    </div>
    <div class="help-note" style="margin-top:12px">${e(t('ui.more.autoSaveInfo', { time: savedTime }))}</div>
    <div class="help-note">${t('ui.more.tip', { tip: e(tip) })}</div>
    <div class="credits">${t('ui.more.credits')}</div>`;
  }

  onMenuClick(e) {
    const g = this.game;
    const langBtn = e.target.closest('[data-set-lang]');
    if (langBtn) { g.setLanguage(langBtn.getAttribute('data-set-lang')); return; }
    const act = e.target.closest('[data-action]');
    if (act) {
      const a = act.getAttribute('data-action');
      if (a === 'resume') this.closeMenu();
      else if (a === 'save') { g.saveGame(true); this.renderMenu(true); }
      else if (a === 'help') this.openHelp();
      else if (a === 'sound') { g.toggleSound(); this.renderMenu(true); }
      else if (a === 'fullscreen') { g.toggleFullscreen(); }
      else if (a === 'landscape') { g.toggleLandscape(); }
      else if (a === 'restart') { g.requestRestart(); this.renderMenu(true); }
      return;
    }
    const eq = e.target.closest('[data-equip]');
    if (eq) { g.equipWeapon(eq.getAttribute('data-equip')); this.renderMenu(true); return; }
    const use = e.target.closest('[data-use]');
    if (use) { g.useItem(use.getAttribute('data-use')); this.renderMenu(true); return; }
    const craft = e.target.closest('[data-craft]');
    if (craft) { g.craft(craft.getAttribute('data-craft')); this.renderMenu(true); return; }
    const skill = e.target.closest('[data-skill]');
    if (skill) { g.upgradeSkill(skill.getAttribute('data-skill')); this.renderMenu(true); return; }
  }

  closeMenu() {
    const g = this.game;
    this.el.menuOverlay.classList.add('hidden');
    if (g.modal === 'menu') g.modal = null;
    g.audio.play('uiClose');
    this.syncChrome();
  }

  // ---------------------------------------------------------------- help
  openHelp() {
    const g = this.game;
    const fromMenu = g.modal === 'menu';
    this.helpReturn = g.modal;
    this.helpFromTitle = g.modal === 'title' || (!this.hudShown && !fromMenu);
    if (fromMenu) this.el.menuOverlay.classList.add('hidden');
    g.modal = 'help';
    g.audio.play('uiOpen');
    this.el.helpBody.innerHTML = this.helpHTML();
    this.el.helpOverlay.classList.remove('hidden');
    this.syncChrome();
    if (this.padUIActive) this.padEnsureFocus();
  }

  closeHelp() {
    const g = this.game;
    const ret = this.helpReturn;
    this.helpReturn = null;
    this.el.helpOverlay.classList.add('hidden');
    g.audio.play('uiClose');
    if (ret === 'title') {
      g.modal = 'title';
      this.el.title.classList.remove('hidden');
    } else if (ret === 'menu') {
      g.modal = 'menu';
      this.el.menuOverlay.classList.remove('hidden');
    } else {
      g.modal = null;
    }
    this.syncChrome();
    if (this.padUIActive && g.modal) this.padEnsureFocus();
  }

  helpHTML() {
    const e = (v) => this.esc(v);
    const row = (labelKey, valKey) => `<div class="help-row"><span>${e(t(`ui.help.${labelKey}`))}</span><span>${t(`ui.help.${valKey}`)}</span></div>`;
    return `<div class="help-cols three">
      <div class="help-col">
        <h4>${icon('interact')} ${e(t('ui.help.touchTitle'))}</h4>
        ${row('move', 'touchMoveVal')}
        ${row('attack', 'touchAttackVal')}
        ${row('dodge', 'touchDodgeVal')}
        ${row('interact', 'touchInteractVal')}
        ${row('heal', 'touchHealVal')}
        ${row('bomb', 'touchBombVal')}
        ${row('camera', 'touchCameraVal')}
      </div>
      <div class="help-col">
        <h4>${icon('attack')} ${e(t('ui.help.keyboardTitle'))}</h4>
        ${row('move', 'keyMoveVal')}
        ${row('attack', 'keyAttackVal')}
        ${row('dodge', 'keyDodgeVal')}
        ${row('interact', 'keyInteractVal')}
        ${row('heal', 'keyHealVal')}
        ${row('bomb', 'keyBombVal')}
        ${row('camera', 'keyCameraVal')}
        ${row('menuRow', 'keyMenuVal')}
      </div>
      <div class="help-col">
        <h4>${icon('shield')} ${e(t('ui.help.padTitle'))}</h4>
        ${row('move', 'padMoveVal')}
        ${row('attack', 'padAttackVal')}
        ${row('dodge', 'padDodgeVal')}
        ${row('interact', 'padInteractVal')}
        ${row('heal', 'padHealVal')}
        ${row('bomb', 'padBombVal')}
        ${row('camera', 'padCameraVal')}
        ${row('menuRow', 'padMenuVal')}
      </div>
    </div>
    <div class="help-tip">${t('ui.help.tip')}</div>`;
  }

  // ---------------------------------------------------------------- campfire
  openCampfire(cf) {
    const g = this.game, s = g.state;
    if (!s) return;
    const e = (v) => this.esc(v);
    this.campfireId = cf.id;
    this.el.campTitle.textContent = cf.name;
    this.el.campSub.textContent = t('ui.camp.sub');
    const others = CAMPFIRES.filter((c) => c.id !== cf.id && s.campfires[c.id]);
    const travelHtml = others.length
      ? others.map((c) => `<button class="camp-opt" data-camp="travel" data-id="${c.id}">
          <span class="item-ico">${icon('camp')}</span>
          <span><b>${e(c.name)}</b><small>${e(regionAt(c.x, c.z)?.name || t('ui.camp.unknownRegion'))}</small></span>
          <span class="go">${icon('arrow')}</span>
        </button>`).join('')
      : `<div class="help-note" style="margin:0">${e(t('ui.camp.noOthers'))}</div>`;
    this.el.campBody.innerHTML = `<div class="help-note">${t('ui.camp.restInfo')}</div>
      <div class="camp-list">
        <button class="camp-opt primary-opt" data-camp="rest" data-id="${cf.id}">
          <span class="item-ico">${icon('camp')}</span>
          <span><b>${e(t('ui.camp.rest'))}</b><small>${e(t('ui.camp.restSub'))}</small></span>
          <span class="go">${icon('arrow')}</span>
        </button>
      </div>
      <div class="sec-title">${icon('map')} ${e(t('ui.camp.travel'))}</div>
      <div class="camp-list">${travelHtml}</div>
      <div style="display:flex;justify-content:flex-end;margin-top:12px">
        <button class="btn ghost small" data-camp="close">${e(t('ui.camp.back'))}</button>
      </div>`;
    g.modal = 'campfire';
    g.audio.play('uiOpen');
    this.el.campOverlay.classList.remove('hidden');
    this.syncChrome();
    if (this.padUIActive) this.padEnsureFocus();
  }

  closeCampfire() {
    const g = this.game;
    this.el.campOverlay.classList.add('hidden');
    if (g.modal === 'campfire') g.modal = null;
    g.audio.play('uiClose');
    this.syncChrome();
  }

  // ---------------------------------------------------------------- note
  openNote(note) {
    const g = this.game;
    this.el.notePlace.textContent = note.place;
    this.el.noteTitle.textContent = note.title;
    this.el.noteText.textContent = note.text;
    g.modal = 'note';
    g.audio.play('uiOpen');
    this.el.noteOverlay.classList.remove('hidden');
    this.syncChrome();
    if (this.padUIActive) this.padEnsureFocus();
  }

  closeNote() {
    const g = this.game;
    this.el.noteOverlay.classList.add('hidden');
    if (g.modal === 'note') g.modal = null;
    g.audio.play('uiClose');
    this.syncChrome();
  }

  // ---------------------------------------------------------------- dialogue
  openDialogue(name, lines, onDone = null) {
    const g = this.game;
    this.dialog = { name, lines: Array.isArray(lines) ? lines.slice() : [lines], idx: 0, onDone };
    this.el.dlgName.textContent = name;
    this.el.dlgAvatar.textContent = name.trim().charAt(0).toUpperCase();
    g.modal = 'dialogue';
    g.audio.play('uiOpen');
    this.el.dialogue.classList.remove('hidden');
    this.renderDialogue();
    this.syncChrome();
    if (this.padUIActive) this.padEnsureFocus();
  }

  renderDialogue() {
    const d = this.dialog;
    if (!d) return;
    this.el.dlgText.textContent = d.lines[d.idx];
    this.el.dlgDots.innerHTML = d.lines.map((_, i) => `<span class="dlg-dot${i === d.idx ? ' on' : ''}"></span>`).join('');
    this.el.dlgNext.textContent = t(d.idx >= d.lines.length - 1 ? 'ui.dialogue.end' : 'ui.dialogue.next');
  }

  advanceDialogue() {
    const d = this.dialog;
    if (!d) return;
    const g = this.game;
    g.audio.play('ui');
    if (d.idx < d.lines.length - 1) {
      d.idx++;
      this.renderDialogue();
      return;
    }
    this.el.dialogue.classList.add('hidden');
    this.dialog = null;
    if (g.modal === 'dialogue') g.modal = null;
    this.syncChrome();
    if (d.onDone) d.onDone();
  }

  // ---------------------------------------------------------------- death / ending
  showDeath(text) {
    const g = this.game;
    if (text) this.el.deathStats.textContent = text;
    g.modal = 'death';
    this.el.death.classList.remove('hidden');
    this.syncChrome();
    if (this.padUIActive) this.padEnsureFocus();
  }

  hideDeath() {
    this.el.death.classList.add('hidden');
  }

  showEnding(stats) {
    const g = this.game;
    this.el.endingStats.innerHTML = stats.map((st) =>
      `<div class="ending-stat"><b>${this.esc(st.v)}</b><span>${this.esc(st.k)}</span></div>`).join('');
    g.modal = 'ending';
    this.el.ending.classList.remove('hidden');
    this.syncChrome();
    if (this.padUIActive) this.padEnsureFocus();
  }

  hideEnding() {
    this.el.ending.classList.add('hidden');
  }

  closeAllOverlays() {
    for (const el of [this.el.menuOverlay, this.el.campOverlay, this.el.noteOverlay, this.el.helpOverlay, this.el.death, this.el.ending]) {
      el.classList.add('hidden');
    }
    this.el.dialogue.classList.add('hidden');
    this.dialog = null;
    this.promptLabel = null;
    this.el.prompt.classList.add('hidden');
  }

  // ---------------------------------------------------------------- gamepad UI navigation
  padKeyFor(el) {
    if (!el) return null;
    if (el.id) return `#${el.id}`;
    const esc = (v) => ((window.CSS && CSS.escape) ? CSS.escape(v) : String(v).replace(/["\\]/g, '\\$&'));
    for (const attr of ['data-tab', 'data-action', 'data-set-lang', 'data-equip', 'data-use', 'data-craft', 'data-skill', 'data-camp', 'data-journal']) {
      if (el.hasAttribute(attr)) {
        let sel = `${el.tagName.toLowerCase()}[${attr}="${esc(el.getAttribute(attr))}"]`;
        if (el.hasAttribute('data-id')) sel += `[data-id="${esc(el.getAttribute('data-id'))}"]`;
        return sel;
      }
    }
    return null;
  }

  padFindByKey(key) {
    if (!key) return null;
    try { return document.querySelector(key); } catch { return null; }
  }

  padRootAndSelector() {
    switch (this.game.modal) {
      case 'title':
        return { root: this.el.title, selector: '#btn-start, #btn-continue, #btn-howto, #btn-fullscreen-title, #btn-landscape-title, #title-lang .lang-btn', forceVisible: true };
      case 'menu':
        return { root: this.el.menuOverlay, selector: '#menu-close, #menu-tabs .tab-btn, #menu-body button:not([disabled]), #menu-body summary[data-journal]' };
      case 'campfire':
        return { root: this.el.campOverlay, selector: '#campfire-close, #campfire-body [data-camp]' };
      case 'note':
        return { root: this.el.noteOverlay, selector: '#note-close' };
      case 'help':
        return { root: this.el.helpOverlay, selector: '#help-close' };
      case 'dialogue':
        return { root: this.el.dialogue, selector: '#dlg-next' };
      case 'death':
        return { root: this.el.death, selector: '#btn-respawn' };
      case 'ending':
        return { root: this.el.ending, selector: '#btn-ending-continue' };
      default:
        return null;
    }
  }

  padCandidates() {
    const info = this.padRootAndSelector();
    if (!info || !info.root) return [];
    if (!info.forceVisible && info.root.classList.contains('hidden')) return [];
    const seen = new Set();
    const out = [];
    for (const el of info.root.querySelectorAll(info.selector)) {
      if (seen.has(el) || el.disabled) continue;
      if (el.classList.contains('hidden') || el.closest('.hidden')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      if (getComputedStyle(el).visibility === 'hidden' || getComputedStyle(el).display === 'none') continue;
      seen.add(el);
      out.push(el);
    }
    return out;
  }

  padDefaultCandidate(cands) {
    const modal = this.game.modal;
    if (modal === 'menu') {
      const active = this.el.menuTabs.querySelector('.tab-btn.active');
      if (active && cands.includes(active)) return active;
    } else if (modal === 'campfire') {
      const rest = this.el.campBody.querySelector('[data-camp="rest"]');
      if (rest && cands.includes(rest)) return rest;
    } else if (modal === 'title') {
      if (cands.includes(this.el.btnStart)) return this.el.btnStart;
      const cont = document.getElementById('btn-continue');
      if (cont && cands.includes(cont)) return cont;
    }
    return cands[0] || null;
  }

  clearPadFocus() {
    if (this.padFocusEl) this.padFocusEl.classList.remove('pad-focus');
    this.padFocusEl = null;
    this.padFocusKey = null;
  }

  setPadFocus(el) {
    if (this.padFocusEl && this.padFocusEl !== el) this.padFocusEl.classList.remove('pad-focus');
    this.padFocusEl = el || null;
    this.padFocusKey = el ? this.padKeyFor(el) : null;
    if (!el) return;
    el.classList.add('pad-focus');
    try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch { /* ignore */ }
  }

  restorePadFocus() {
    if (!this.padUIActive) return;
    const cands = this.padCandidates();
    if (!cands.length) { this.clearPadFocus(); return; }
    let el = (this.padFocusEl && cands.includes(this.padFocusEl)) ? this.padFocusEl : null;
    if (!el && this.padFocusKey) {
      const found = this.padFindByKey(this.padFocusKey);
      if (found && cands.includes(found)) el = found;
    }
    if (!el) el = this.padDefaultCandidate(cands);
    if (el) this.setPadFocus(el);
    else this.clearPadFocus();
  }

  padEnsureFocus() {
    this.padUIActive = true;
    this.restorePadFocus();
  }

  padFindNext(cands, current, dir) {
    const cur = current.getBoundingClientRect();
    if (cur.width < 1 && cur.height < 1) return null;
    const ccx = (cur.left + cur.right) / 2, ccy = (cur.top + cur.bottom) / 2;
    // Prefer a control in the same row/column (overlapping), then a nearby
    // diagonal within ~50 degrees. Never jump across the whole screen.
    let bestFit = null, bestFitScore = Infinity;
    let bestCone = null, bestConeScore = Infinity;
    for (const el of cands) {
      if (el === current) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      const cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
      const dx = cx - ccx, dy = cy - ccy;
      let primary = 0, secondary = 0, overlap = 0;
      if (dir === 'left') {
        if (dx >= -4) continue;
        primary = -dx; secondary = Math.abs(dy);
        overlap = Math.min(cur.bottom, r.bottom) - Math.max(cur.top, r.top);
      } else if (dir === 'right') {
        if (dx <= 4) continue;
        primary = dx; secondary = Math.abs(dy);
        overlap = Math.min(cur.bottom, r.bottom) - Math.max(cur.top, r.top);
      } else if (dir === 'up') {
        if (dy >= -4) continue;
        primary = -dy; secondary = Math.abs(dx);
        overlap = Math.min(cur.right, r.right) - Math.max(cur.left, r.left);
      } else if (dir === 'down') {
        if (dy <= 4) continue;
        primary = dy; secondary = Math.abs(dx);
        overlap = Math.min(cur.right, r.right) - Math.max(cur.left, r.left);
      } else continue;
      if (overlap > 0) {
        const score = primary + secondary * 0.45;
        if (score < bestFitScore) { bestFitScore = score; bestFit = el; }
      } else if (secondary <= primary * 1.2) {
        const score = primary + secondary * 1.6;
        if (score < bestConeScore) { bestConeScore = score; bestCone = el; }
      }
    }
    return bestFit || bestCone;
  }

  // Dedicated menu navigation: tab strip on top, scrollable body below.
  // Left/right on tabs moves along the strip, up/down moves between the strip
  // and the body, and navigation inside the body never jumps into the tabs
  // unless pressing up at the top of the list.
  padMenuNav(dir, cands, current) {
    const tabs = cands.filter((el) => el.closest('#menu-tabs'));
    const body = cands.filter((el) => el.closest('#menu-body'));
    const close = this.el.menuClose && cands.includes(this.el.menuClose) ? this.el.menuClose : null;
    const activeTab = tabs.find((el) => el.getAttribute('data-tab') === this.menuTab) || tabs[0] || null;
    if (!current) {
      const def = this.padDefaultCandidate(cands);
      if (def) this.setPadFocus(def);
      return true;
    }
    if (tabs.includes(current)) {
      if (dir === 'up') {
        if (close) this.setPadFocus(close);
      } else if (dir === 'down') {
        if (body.length) this.setPadFocus(body[0]);
      } else {
        const next = this.padFindNext(tabs, current, dir);
        if (next) this.setPadFocus(next);
      }
      return true;
    }
    if (body.includes(current)) {
      const next = this.padFindNext(body, current, dir);
      if (next) { this.setPadFocus(next); return true; }
      if (dir === 'up' && activeTab) this.setPadFocus(activeTab);
      return true;
    }
    if (current === close) {
      if (dir === 'down') {
        if (activeTab) this.setPadFocus(activeTab);
      } else if (dir === 'left' || dir === 'right') {
        if (tabs.length) this.setPadFocus(activeTab || tabs[0]);
      }
      return true;
    }
    const next = this.padFindNext(cands, current, dir);
    if (next) this.setPadFocus(next);
    return true;
  }

  padNav(dir) {
    this.padUIActive = true;
    const cands = this.padCandidates();
    if (!cands.length) { this.clearPadFocus(); return; }
    let current = (this.padFocusEl && cands.includes(this.padFocusEl)) ? this.padFocusEl : null;
    if (!current && this.padFocusKey) {
      const found = this.padFindByKey(this.padFocusKey);
      if (found && cands.includes(found)) current = found;
    }
    if (!current) {
      const el = this.padDefaultCandidate(cands);
      if (el) this.setPadFocus(el);
      return;
    }
    if (this.padFocusEl !== current) this.setPadFocus(current);
    if (this.game.modal === 'menu') {
      this.padMenuNav(dir, cands, current);
      return;
    }
    const next = this.padFindNext(cands, current, dir);
    if (next) this.setPadFocus(next);
  }

  padActivate() {
    this.padUIActive = true;
    const modal = this.game.modal;
    if (!modal) return;
    const cands = this.padCandidates();
    if (!cands.length) return;
    let el = (this.padFocusEl && cands.includes(this.padFocusEl)) ? this.padFocusEl : null;
    if (!el && this.padFocusKey) {
      const found = this.padFindByKey(this.padFocusKey);
      if (found && cands.includes(found)) el = found;
    }
    if (!el) el = this.padDefaultCandidate(cands);
    if (!el) return;
    if (this.padFocusEl !== el) this.setPadFocus(el);
    el.click();
    if (this.game.modal === modal) {
      const now = this.padCandidates();
      if (!now.includes(this.padFocusEl)) this.restorePadFocus();
    }
  }

  padCycleTab(delta) {
    if (this.game.modal !== 'menu') return;
    this.padUIActive = true;
    const idx = MENU_TABS.findIndex((tb) => tb.id === this.menuTab);
    const next = MENU_TABS[(idx + delta + MENU_TABS.length) % MENU_TABS.length];
    if (!next) return;
    this.menuTab = next.id;
    this.clearPadFocus();
    this.padFocusKey = this.padKeyFor(this.el.menuTabs.querySelector(`[data-tab="${next.id}"]`) || null) || `button[data-tab="${next.id}"]`;
    this.game.audio.play('ui');
    this.renderMenu();
  }

  padScrollTarget() {
    switch (this.game.modal) {
      case 'menu': return this.el.menuBody;
      case 'campfire': return this.el.campBody;
      case 'help': return this.el.helpBody;
      case 'note': return this.el.noteOverlay.querySelector('.note-paper');
      case 'title': return this.el.title;
      default: return null;
    }
  }

  padScroll(rx, ry, dt) {
    const el = this.padScrollTarget();
    if (!el) return;
    const maxV = Math.max(0, el.scrollHeight - el.clientHeight);
    if (maxV > 0 && Math.abs(ry) > 0.02) {
      el.scrollTop = Math.max(0, Math.min(maxV, el.scrollTop + ry * 760 * dt));
    }
    const maxH = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxH > 0 && Math.abs(rx) > 0.02) {
      el.scrollLeft = Math.max(0, Math.min(maxH, el.scrollLeft + rx * 680 * dt));
    }
  }

  // ---------------------------------------------------------------- maps
  ensureBaseMap() {
    if (this.baseMap) return this.baseMap;
    const S = 192;
    const cv = document.createElement('canvas');
    cv.width = S; cv.height = S;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(S, S);
    const data = img.data;
    const c = new THREE.Color();
    const R = WORLD_HALF;
    for (let py = 0; py < S; py++) {
      const z = ((py + 0.5) / S * 2 - 1) * R;
      for (let px = 0; px < S; px++) {
        const x = ((px + 0.5) / S * 2 - 1) * R;
        const h = heightAt(x, z);
        let r, g, b;
        if (h < 0.34) {
          const d = Math.min(1, Math.max(0, (0.34 - h) / 3.2));
          const t = 0.5 + 0.5 * Math.sin(x * 0.11 + z * 0.07);
          r = 24 + (1 - d) * 52 + t * 5;
          g = 88 + (1 - d) * 66 + t * 7;
          b = 102 + (1 - d) * 52 + t * 7;
        } else {
          groundColor(x, z, h, c);
          const sh = 0.9 + Math.min(0.24, (h - 0.3) * 0.032);
          r = Math.min(255, c.r * 255 * 1.08 * sh);
          g = Math.min(255, c.g * 255 * 1.08 * sh);
          b = Math.min(255, c.b * 255 * 1.08 * sh);
        }
        const i = (py * S + px) * 4;
        data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const toPx = (v) => ((v + R) / (2 * R)) * S;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const p of this.pathSamples) {
      ctx.beginPath();
      p.samples.forEach((pt, i) => {
        const X = toPx(pt.x), Y = toPx(pt.z);
        if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      });
      ctx.strokeStyle = p.kind === 'asphalt' ? 'rgba(92,98,94,0.92)' : p.kind === 'sand' ? 'rgba(240,211,156,0.9)' : 'rgba(201,163,108,0.92)';
      ctx.lineWidth = Math.max(1.5, (p.width / (2 * R)) * S * 1.05);
      ctx.stroke();
    }
    this.baseMap = cv;
    return cv;
  }

  mapPos(x, z, size) {
    const R = WORLD_HALF;
    return [((x + R) / (2 * R)) * size, ((z + R) / (2 * R)) * size];
  }

  drawDot(ctx, x, y, r, color, ring = false) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    if (ring) {
      ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(8,21,25,0.85)';
      ctx.stroke();
    }
  }

  drawArrow(ctx, x, y, facing, size, color) {
    const dx = Math.sin(facing), dy = Math.cos(facing);
    const px = -dy, py = dx;
    ctx.beginPath();
    ctx.moveTo(x + dx * size, y + dy * size);
    ctx.lineTo(x - dx * size * 0.62 + px * size * 0.58, y - dy * size * 0.62 + py * size * 0.58);
    ctx.lineTo(x - dx * size * 0.28, y - dy * size * 0.28);
    ctx.lineTo(x - dx * size * 0.62 - px * size * 0.58, y - dy * size * 0.62 - py * size * 0.58);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = Math.max(1.2, size * 0.16);
    ctx.strokeStyle = 'rgba(8,21,25,0.9)';
    ctx.stroke();
  }

  mapLabel(ctx, text, x, y, size = 13, color = '#fff3dc', weight = 800) {
    ctx.font = `${weight} ${size}px Manrope, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(6,18,22,0.82)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  drawBigMap() {
    const cv = document.getElementById('big-map');
    const g = this.game, s = g.state;
    if (!cv || !s) return;
    const ctx = cv.getContext('2d');
    const S = cv.width;
    ctx.clearRect(0, 0, S, S);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.ensureBaseMap(), 0, 0, S, S);
    ctx.textBaseline = 'middle';

    // Buildings from the world map data
    const buildings = g.world?.mapData?.buildings || [];
    for (const b of buildings) {
      const [x, y] = this.mapPos(b.x, b.z, S);
      const w = (b.w / (2 * WORLD_HALF)) * S, h = (b.d / (2 * WORLD_HALF)) * S;
      ctx.fillStyle = 'rgba(46,52,54,0.68)';
      ctx.fillRect(x - w / 2, y - h / 2, w, h);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(255,236,200,0.45)';
      ctx.strokeRect(x - w / 2, y - h / 2, w, h);
    }

    // Barrier / temple
    if (g.world) {
      const [tx, ty] = this.mapPos(TEMPLE.x, TEMPLE.z, S);
      const tr = (TEMPLE.r / (2 * WORLD_HALF)) * S;
      ctx.beginPath(); ctx.arc(tx, ty, tr, 0, Math.PI * 2);
      if (g.world.barrierActive) {
        ctx.fillStyle = 'rgba(255,150,70,0.2)';
        ctx.fill();
        ctx.setLineDash([7, 5]);
        ctx.lineWidth = 2.2; ctx.strokeStyle = 'rgba(255,178,74,0.9)';
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(88,240,226,0.55)';
        ctx.stroke();
      }
    }

    // Campfires
    for (const cf of CAMPFIRES) {
      const on = !!s.campfires[cf.id];
      const [x, y] = this.mapPos(cf.x, cf.z, S);
      this.drawDot(ctx, x, y, on ? 7 : 5, on ? MAP_COLORS.campOn : MAP_COLORS.campOff, true);
      if (on) {
        ctx.beginPath(); ctx.arc(x, y, 11.5, 0, Math.PI * 2);
        ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,154,74,0.45)'; ctx.stroke();
      }
    }

    // Fishing spots
    if (g.world) {
      for (const f of g.world.fishing) {
        const [x, y] = this.mapPos(f.x, f.z, S);
        ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.lineWidth = 2; ctx.strokeStyle = MAP_COLORS.fishing; ctx.stroke();
      }
    }

    // Amber boulders (only while the side quest is active)
    if (s.quests.amberOffered && !s.quests.amberDone && g.world) {
      for (const spot of AMBER_SPOTS) {
        const prop = g.world.props.find((p) => p.kind === 'amber' && Math.abs(p.x - spot.x) < 0.1 && Math.abs(p.z - spot.z) < 0.1);
        if (prop && s.brokenProps[prop.id]) continue;
        const [x, y] = this.mapPos(spot.x, spot.z, S);
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
        ctx.fillStyle = MAP_COLORS.amber; ctx.fillRect(-4.2, -4.2, 8.4, 8.4);
        ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(8,21,25,0.85)'; ctx.strokeRect(-4.2, -4.2, 8.4, 8.4);
        ctx.restore();
      }
    }

    // Towers
    for (const t of TOWER_DEFS) {
      const on = !!s.towers[t.id];
      const [x, y] = this.mapPos(t.x, t.z, S);
      const col = on ? MAP_COLORS.towerOn : MAP_COLORS.towerOff;
      ctx.beginPath(); ctx.arc(x, y, on ? 11 : 8.5, 0, Math.PI * 2);
      ctx.fillStyle = on ? 'rgba(88,240,226,0.22)' : 'rgba(255,178,74,0.14)';
      ctx.fill();
      this.drawDot(ctx, x, y, 6, col, true);
      // little beacon mast
      ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.lineTo(x, y - 5);
      ctx.lineWidth = 2.2; ctx.strokeStyle = col; ctx.stroke();
      this.mapLabel(ctx, t.name, x, y + 19, 12.5, on ? '#a8fff4' : '#ffe1b5');
    }

    // Notes
    for (const n of NOTES) {
      if (s.notes[n.id]) continue;
      const [x, y] = this.mapPos(n.x, n.z, S);
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = MAP_COLORS.note; ctx.fillRect(-4.6, -4.6, 9.2, 9.2);
      ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(8,21,25,0.85)'; ctx.strokeRect(-4.6, -4.6, 9.2, 9.2);
      ctx.restore();
    }

    // Region labels
    this.mapLabel(ctx, t('ui.map.labelTemple'), ...this.mapPos(TEMPLE.x, TEMPLE.z + 16, S), 12.5, '#ffe9c4', 800);
    this.mapLabel(ctx, t('ui.map.labelCamp'), ...this.mapPos(0, 45.2, S).map((v, i) => v + (i === 1 ? -34 : 0)), 12, '#ffe9c4', 800);
    this.mapLabel(ctx, t('ui.map.labelCity'), ...this.mapPos(43, 35, S), 12, '#ffe9c4', 800);
    this.mapLabel(ctx, t('ui.map.labelForest'), ...this.mapPos(-48, 54, S), 12, '#ffe9c4', 800);
    this.mapLabel(ctx, t('ui.map.labelMarsh'), ...this.mapPos(-4, -62, S), 12, '#ffe9c4', 800);
    this.mapLabel(ctx, t('ui.map.labelBeach'), ...this.mapPos(4, 78, S), 12, '#ffe9c4', 800);

    // Boss or player
    const boss = g.enemies?.find((e) => e.isBoss && !e.dead);
    if (boss) {
      const [x, y] = this.mapPos(boss.x, boss.z, S);
      this.drawDot(ctx, x, y, 8, MAP_COLORS.boss, true);
      ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2);
      ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(255,90,74,0.6)'; ctx.stroke();
      this.mapLabel(ctx, t('ui.map.bossLabel'), x, y - 21, 12, '#ffb3a9');
    }
    const [px, py] = this.mapPos(g.player.x, g.player.z, S);
    ctx.beginPath(); ctx.arc(px, py, 13, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,243,220,0.16)'; ctx.fill();
    this.drawArrow(ctx, px, py, g.player.facing, 11, MAP_COLORS.player);

    // Compass + border
    ctx.beginPath(); ctx.arc(S - 34, 34, 18, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(8,21,25,0.65)'; ctx.fill();
    this.mapLabel(ctx, t('ui.map.north'), S - 34, 35, 16, '#ffd28a', 800);
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,220,160,0.25)';
    ctx.strokeRect(1.5, 1.5, S - 3, S - 3);
  }

  drawMinimap(dt) {
    this.minimapAcc += dt;
    if (this.minimapAcc < 0.1) return;
    this.minimapAcc = 0;
    const g = this.game, s = g.state;
    if (!s || !g.player) return;
    const cv = this.el.minimap, ctx = this.el.miniCtx;
    const S = cv.width, half = S / 2;
    const base = this.ensureBaseMap();
    const R = WORLD_HALF, bS = base.width;
    const view = 84;
    const px = g.player.x, pz = g.player.z;
    const left = px - view / 2, top = pz - view / 2;
    const scale = S / view;

    ctx.save();
    ctx.clearRect(0, 0, S, S);
    ctx.beginPath(); ctx.arc(half, half, half - 2, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#12313a'; ctx.fillRect(0, 0, S, S);
    const sx0 = Math.max(0, ((left + R) / (2 * R)) * bS);
    const sy0 = Math.max(0, ((top + R) / (2 * R)) * bS);
    const sx1 = Math.min(bS, ((left + view + R) / (2 * R)) * bS);
    const sy1 = Math.min(bS, ((top + view + R) / (2 * R)) * bS);
    if (sx1 > sx0 && sy1 > sy0) {
      const wx0 = (sx0 / bS) * 2 * R - R, wz0 = (sy0 / bS) * 2 * R - R;
      const wx1 = (sx1 / bS) * 2 * R - R, wz1 = (sy1 / bS) * 2 * R - R;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(base, sx0, sy0, sx1 - sx0, sy1 - sy0, (wx0 - left) * scale, (wz0 - top) * scale, (wx1 - wx0) * scale, (wz1 - wz0) * scale);
    }
    const toMini = (x, z) => [half + (x - px) * scale, half + (z - pz) * scale];
    const dot = (X, Y, r, color, ring = false) => {
      if (X < -r || Y < -r || X > S + r || Y > S + r) return;
      ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
      if (ring) { ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(8,21,25,0.85)'; ctx.stroke(); }
    };
    const rimDot = (X, Y, r, color) => {
      const dx = X - half, dy = Y - half;
      const d = Math.hypot(dx, dy);
      const maxR = half - 11;
      if (d <= maxR) { dot(X, Y, r, color, true); return; }
      const k = maxR / d;
      ctx.beginPath(); ctx.arc(half + dx * k, half + dy * k, r * 0.8, 0, Math.PI * 2);
      ctx.globalAlpha = 0.75; ctx.fillStyle = color; ctx.fill(); ctx.globalAlpha = 1;
      ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(8,21,25,0.8)'; ctx.stroke();
    };

    if (g.world) {
      for (const f of g.world.fishing) {
        const [X, Y] = toMini(f.x, f.z);
        if (Math.hypot(X - half, Y - half) < half - 8) {
          ctx.beginPath(); ctx.arc(X, Y, 6.5, 0, Math.PI * 2);
          ctx.lineWidth = 2.2; ctx.strokeStyle = MAP_COLORS.fishing; ctx.stroke();
        }
      }
    }
    if (s.quests.amberOffered && !s.quests.amberDone && g.world) {
      for (const spot of AMBER_SPOTS) {
        const prop = g.world.props.find((p) => p.kind === 'amber' && Math.abs(p.x - spot.x) < 0.1 && Math.abs(p.z - spot.z) < 0.1);
        if (prop && s.brokenProps[prop.id]) continue;
        const [X, Y] = toMini(spot.x, spot.z);
        if (Math.hypot(X - half, Y - half) < half - 10) dot(X, Y, 4.5, MAP_COLORS.amber, true);
      }
    }
    for (const n of NOTES) {
      if (s.notes[n.id]) continue;
      const [X, Y] = toMini(n.x, n.z);
      if (Math.hypot(X - half, Y - half) < half - 10) {
        ctx.save(); ctx.translate(X, Y); ctx.rotate(Math.PI / 4);
        ctx.fillStyle = MAP_COLORS.note; ctx.fillRect(-4, -4, 8, 8);
        ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(8,21,25,0.85)'; ctx.strokeRect(-4, -4, 8, 8);
        ctx.restore();
      }
    }
    for (const cf of CAMPFIRES) {
      const on = !!s.campfires[cf.id];
      const [X, Y] = toMini(cf.x, cf.z);
      if (on) rimDot(X, Y, 6.2, MAP_COLORS.campOn);
      else if (Math.hypot(X - half, Y - half) < half - 10) dot(X, Y, 4.2, MAP_COLORS.campOff, true);
    }
    for (const t of TOWER_DEFS) {
      const [X, Y] = toMini(t.x, t.z);
      rimDot(X, Y, 6.6, s.towers[t.id] ? MAP_COLORS.towerOn : MAP_COLORS.towerOff);
    }
    for (const e of g.enemies || []) {
      if (e.dead) continue;
      const [X, Y] = toMini(e.x, e.z);
      if (Math.hypot(X - half, Y - half) > half - 8) continue;
      if (e.isBoss) {
        dot(X, Y, 7.5, MAP_COLORS.boss, true);
        ctx.beginPath(); ctx.arc(X, Y, 12, 0, Math.PI * 2);
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,90,74,0.6)'; ctx.stroke();
      } else if (e.aggro || Math.hypot(e.x - px, e.z - pz) < 22) {
        dot(X, Y, e.def.scale > 1.2 ? 5 : 3.6, e.aggro ? '#ff6b5e' : 'rgba(255,140,120,0.65)');
      }
    }
    // Player marker at the center
    ctx.beginPath(); ctx.arc(half, half, 14, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,243,220,0.14)'; ctx.fill();
    this.drawArrow(ctx, half, half, g.player.facing, 11, MAP_COLORS.player);
    ctx.restore();

    ctx.beginPath(); ctx.arc(half, half, half - 3, 0, Math.PI * 2);
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,220,160,0.3)'; ctx.stroke();
    ctx.font = '800 15px Manrope, system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(255,243,220,0.85)';
    ctx.fillText(t('ui.map.north'), half, 17);
  }
}
