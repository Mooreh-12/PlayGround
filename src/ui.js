// DOM HUD, shop, modals, toasts, floating numbers — localized via i18n.js.
import {
  TOTAL_CANS, UPGRADES, GEAR, SKILLS, UPGRADE_MAP, UPGRADE_KEYS, GEAR_MAP, SKILL_MAP, SKILL_KEYS,
  formatMoney, formatMoneyCompact, formatMoneyWhole, formatInt, formatNumber, formatDuration, deriveStats,
  tierForLevel, xpToNext,
} from './config.js';
import { icon } from './icons.js';
import { upgradeOffer, gearCost } from './state.js';
import {
  POWERS, POWER_MAP, STORY_CHAPTERS, STORY_LENGTH,
  QUEST_TEMPLATE_MAP, ACHIEVEMENTS,
} from './content.js';
import { t, getLanguageLabel } from './i18n.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const DOCK_MIN = 1240;
const SHOP_TABS = ['upgrades', 'gear', 'skills', 'missions', 'trophies', 'stats'];
const PAD_FOCUS_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
// Gamepad shortcuts: power 1 = A/Cross, 2 = B/Circle, 3 = LT/L2, 4 = RT/R2.
const PAD_POWER_BUTTONS = [0, 1, 6, 7];
const PAD_LAYOUT_LABELS = {
  xbox: {
    0: 'A', 1: 'B', 2: 'X', 3: 'Y', 4: 'LB', 5: 'RB', 6: 'LT', 7: 'RT',
    8: 'View', 9: 'Menu', 10: 'LS', 11: 'RS',
    12: '▲', 13: '▼', 14: '◀', 15: '▶', 16: '⌂',
  },
  playstation: {
    0: '✕', 1: '○', 2: '□', 3: '△', 4: 'L1', 5: 'R1', 6: 'L2', 7: 'R2',
    8: 'Create', 9: 'Options', 10: 'L3', 11: 'R3',
    12: '▲', 13: '▼', 14: '◀', 15: '▶', 16: 'PS',
  },
  standard: {
    0: 'A', 1: 'B', 2: 'X', 3: 'Y', 4: 'LB', 5: 'RB', 6: 'LT', 7: 'RT',
    8: 'Select', 9: 'Start', 10: 'L3', 11: 'R3',
    12: '▲', 13: '▼', 14: '◀', 15: '▶', 16: 'Home',
  },
};

export class GameUI {
  constructor({ state, stats, actions }) {
    this.state = state;
    this.stats = stats;
    this.actions = actions;
    this.buyMode = 'one';
    this.activeTab = 'upgrades';
    this.shopOpen = false;
    this.modalOpen = false;
    this._lastDock = null;
    this._modalDismissible = true;
    this._flashUpgrade = null;
    this._flashGear = null;
    this._flashSkill = null;
    this._offerKeys = new Map();
    this._skillKeys = new Map();
    this._levelKey = '';
    this._boostKey = '';
    this._objective = { text: '', tone: '', icon: '' };
    this._autoKey = '';
    this._powerSig = '';
    this._powerUIKey = '';
    this._powerChipKey = '';
    this._questKey = '';
    this._cartKey = '';
    this._missionsKey = '';
    this._trophiesKey = '';
    this._focusBeforeModal = null;
    this.padConnected = false;
    this.padLayout = 'standard';
    this.padMuteAvailable = false;

    this.el = {
      body: document.body,
      money: $('#moneyValue'), cardMoney: $('#cardMoney'), valueChip: $('#valueChip'),
      pileValue: $('#pileValue'), pilePercent: $('#pilePercent'), pileBar: $('#pileBar'),
      packValue: $('#packValue'), packCap: $('#packCap'), packBar: $('#packBar'), cardPack: $('#cardPack'),
      packMix: $('#packMix'),
      brandLevel: $('#brandLevel'), brandPts: $('#brandPts'), brandXpBar: $('#brandXpBar'), levelChip: $('#levelChip'),
      objective: $('#objective'), objectiveText: $('#objectiveText'), objectiveIcon: $('#objectiveIcon'),
      autoChip: $('#autoChip'), autoChipText: $('#autoChipText'),
      boostChip: $('#boostChip'), boostChipText: $('#boostChipText'),
      padChip: $('#padChip'), padName: $('#padName'),
      questChip: $('#questChip'), questChipText: $('#questChipText'),
      powerChip: $('#powerChip'), powerChipText: $('#powerChipText'),
      cartChip: $('#cartChip'), cartChipText: $('#cartChipText'),
      powerBar: $('#powerBar'),
      missionBadge: $('#missionBadge'),
      storyPanel: $('#storyPanel'), questList: $('#questList'),
      achievementList: $('#achievementList'), achSummary: $('#achSummary'),
      soundBtn: $('#soundBtn'), helpBtn: $('#helpBtn'),
      shop: $('#shop'), shopBackdrop: $('#shopBackdrop'), shopFab: $('#shopFab'), shopClose: $('#shopClose'),
      shopMoney: $('#shopMoney'), shopScroll: $('#shopScroll'), shopFabDot: $('#fabDot'),
      upgradeList: $('#upgradeList'), gearList: $('#gearList'), buyMode: $('#buyMode'), buyHint: $('#buyHint'),
      gearBadge: $('#gearBadge'), skillBadge: $('#skillBadge'), tabBtns: $$('.shop-tab-btn'),
      panels: {
        upgrades: $('#tab-upgrades'), gear: $('#tab-gear'), skills: $('#tab-skills'),
        missions: $('#tab-missions'), trophies: $('#tab-trophies'), stats: $('#tab-stats'),
      },
      skillList: $('#skillList'), skillLevelBig: $('#skillLevelBig'), skillXpText: $('#skillXpText'),
      skillXpBar: $('#skillXpBar'), skillPointsBig: $('#skillPointsBig'),
      toasts: $('#toasts'), floatLayer: $('#floatLayer'), modalRoot: $('#modalRoot'),
      qualityBtn: $('#qualityBtn'), qualityValue: $('#qualityValue'),
      soundBtn2: $('#soundBtn2'), soundValue: $('#soundValue'),
      orientationBtn: $('#orientationBtn'), orientationValue: $('#orientationValue'),
      languageBtn: $('#languageBtn'), languageValue: $('#languageValue'),
      resetBtn: $('#resetBtn'),
      statLevel: $('#statLevel'), statDelivered: $('#statDelivered'), statCollected: $('#statCollected'), statEarned: $('#statEarned'),
      statAuto: $('#statAuto'), statBottles: $('#statBottles'), statGold: $('#statGold'), statTrips: $('#statTrips'), statTime: $('#statTime'),
      statQuests: $('#statQuests'), statCrates: $('#statCrates'), statPowers: $('#statPowers'), statUpgrades: $('#statUpgrades'),
      statCart: $('#statCart'), statTools: $('#statTools'),
    };

    this.hydrateIcons(document);
    this.refreshPadBadges();
    this.renderUpgradeList();
    this.renderGearList();
    this.renderSkillList();
    this.renderPowerBar();
    this.renderMissions(true);
    this.renderTrophies(true);
    this.updateHUD(true);
    this.updateSettings();
    this.updateStatsTab();
    this.bindEvents();
    this.syncLayout();
    // Pointer input switches back to pointer affordances; gamepad navigation
    // restores its focus ring the next time the D-pad/stick is used.
    document.addEventListener('pointerdown', () => {
      document.body.classList.remove('pad-nav');
      for (const el of $$('.pad-focus')) el.classList.remove('pad-focus');
    }, { passive: true });
  }

  hydrateIcons(root = document) {
    for (const el of $$('[data-icon]', root)) el.innerHTML = icon(el.dataset.icon);
  }

  setIcon(el, name) {
    if (!el) return;
    el.dataset.icon = name;
    el.innerHTML = icon(name);
  }

  syncState(state, stats) {
    this.state = state; this.stats = stats;
    this._offerKeys.clear(); this._skillKeys.clear(); this._levelKey = '';
    this._powerSig = ''; this._powerUIKey = ''; this._powerChipKey = '';
    this._questKey = ''; this._missionsKey = ''; this._trophiesKey = '';
    this.renderUpgradeList(); this.renderGearList(); this.renderSkillList();
    this.renderPowerBar(); this.renderMissions(true); this.renderTrophies(true);
    this.updateStatsTab(); this.updateHUD(true); this.updateSettings();
  }

  // ── Layout / shop open state ──────────────────────────────
  isDock() { return window.innerWidth >= DOCK_MIN; }

  syncLayout() {
    const dock = this.isDock();
    const mobile = window.innerWidth <= 780;
    const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    document.body.classList.toggle('dock', dock);
    document.body.classList.toggle('mobile-ui', mobile);
    document.body.classList.toggle('touch-ui', touch);
    document.body.classList.toggle('portrait-ui', window.innerHeight > window.innerWidth);
    if (this._lastDock === null) {
      this._lastDock = dock;
      if (dock) this._setShopOpen(true);
    } else if (dock !== this._lastDock) {
      this._lastDock = dock;
      this._setShopOpen(dock);
    } else {
      this._applyShopClasses();
    }
  }

  _applyShopClasses() {
    const dock = this.isDock();
    this.el.shop.classList.toggle('open', this.shopOpen);
    this.el.shop.setAttribute('aria-hidden', String(!this.shopOpen));
    this.el.shopBackdrop.classList.toggle('show', this.shopOpen && !dock);
    document.body.classList.toggle('shop-open', this.shopOpen);
  }

  _setShopOpen(open) {
    this.shopOpen = !!open;
    this._applyShopClasses();
    if (open) {
      this.updateHUD(true);
      this._flashUpgrade = null; this._flashGear = null;
    }
  }

  openShop(tab = null, { focus = false } = {}) {
    if (tab) this.setTab(tab);
    this._setShopOpen(true);
    this.actions.onShopOpen?.();
    if (focus) this.padFocusInitial();
  }

  closeShop() {
    const hadFocus = document.activeElement && this.el.shop.contains(document.activeElement);
    this._setShopOpen(false);
    for (const el of $$('.pad-focus', this.el.shop)) el.classList.remove('pad-focus');
    if (hadFocus) {
      try { this.el.shopFab?.focus({ preventScroll: true }); } catch { /* ignore */ }
    }
    this.actions.onShopClose?.();
  }

  toggleShop(options = {}) {
    if (this.modalOpen) return;
    if (this.shopOpen) this.closeShop(); else this.openShop(null, options);
  }

  isInputBlocked() {
    return this.modalOpen || (this.shopOpen && !this.isDock());
  }

  // ── Event binding ─────────────────────────────────────────
  bindEvents() {
    this.el.soundBtn.addEventListener('click', () => this.actions.toggleSound());
    this.el.helpBtn.addEventListener('click', () => this.showHelp());
    this.el.shopFab.addEventListener('click', () => this.openShop());
    this.el.shopClose.addEventListener('click', () => this.closeShop());
    this.el.shopBackdrop.addEventListener('click', () => this.closeShop());
    this.el.levelChip?.addEventListener('click', () => this.openShop('skills'));

    for (const btn of this.el.tabBtns) {
      btn.addEventListener('click', () => {
        this.setTab(btn.dataset.tab);
        if (document.body.classList.contains('pad-nav')) this.padFocusInitial({ scroll: true });
      });
    }
    this.el.buyMode.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-mode]');
      if (!btn) return;
      this.setBuyMode(btn.dataset.mode);
    });

    this.el.upgradeList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-buy-upgrade]');
      if (!btn || btn.disabled) return;
      const id = btn.dataset.buyUpgrade;
      const res = this.actions.buyUpgrade(id, this.buyMode);
      if (res?.ok) {
        this._flashUpgrade = id;
        this.renderUpgradeList();
        this._restoreListFocus(
          `[data-buy-upgrade="${id}"]`, `[data-upgrade-card="${id}"]`,
          document.body.classList.contains('pad-nav'),
        );
        this.updateHUD(true);
        this.updateStatsTab();
      }
    });
    this.el.gearList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-buy-gear]');
      if (!btn || btn.disabled) return;
      const id = btn.dataset.buyGear;
      const res = this.actions.buyGear(id);
      if (res?.ok) {
        this._flashGear = id;
        this.renderGearList();
        this._restoreListFocus(
          `[data-buy-gear="${id}"]`, `[data-gear-card="${id}"]`,
          document.body.classList.contains('pad-nav'),
        );
        this.renderUpgradeList();
        this.updateHUD(true);
        this.updateStatsTab();
      }
    });
    this.el.skillList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-buy-skill]');
      if (!btn || btn.disabled) return;
      const id = btn.dataset.buySkill;
      const res = this.actions.buySkill(id);
      if (res?.ok) {
        this._flashSkill = id;
        this._levelKey = '';
        this.renderSkillList();
        this._restoreListFocus(
          `[data-buy-skill="${id}"]`, `[data-skill-card="${id}"]`,
          document.body.classList.contains('pad-nav'),
        );
        this.updateHUD(true);
        this.updateStatsTab();
      }
    });

    this.el.qualityBtn.addEventListener('click', () => { this.actions.cycleQuality(); this.updateSettings(); this.updateStatsTab(); });
    this.el.soundBtn2.addEventListener('click', () => this.actions.toggleSound());
    this.el.orientationBtn?.addEventListener('click', () => this.actions.cycleOrientation());
    this.el.languageBtn?.addEventListener('click', () => this.actions.cycleLanguage?.());
    this.el.resetBtn.addEventListener('click', () => this.showResetConfirm());
    this.el.powerBar?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-power]');
      if (!btn || btn.disabled) return;
      this.actions.activatePower?.(btn.dataset.power);
    });

    this.el.modalRoot.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-modal-idx]');
      if (actionBtn) {
        const list = this._modalActions || [];
        const act = list[Number(actionBtn.dataset.modalIdx)];
        if (!act) return;
        const close = act.close !== false;
        if (close) this.closeModal();
        act.onClick?.();
        return;
      }
      if (e.target.matches?.('[data-modal-backdrop]') && this._modalDismissible) this.closeModal();
    });

    window.addEventListener('resize', () => this.syncLayout());
    window.addEventListener('orientationchange', () => setTimeout(() => this.syncLayout(), 80));
  }

  // ── HUD ───────────────────────────────────────────────────
  updateHUD(force = false) {
    const s = this.state, st = this.stats, e = this.el;
    const removed = TOTAL_CANS - s.remaining;

    const moneyStr = formatMoneyCompact(s.money);
    if (force || e.money.textContent !== moneyStr) {
      e.money.textContent = moneyStr;
      if (e.shopMoney.textContent !== moneyStr) e.shopMoney.textContent = moneyStr;
    }
    const pileStr = formatInt(s.remaining);
    if (force || e.pileValue.textContent !== pileStr) e.pileValue.textContent = pileStr;
    const pct = removed <= 0 ? 0 : (removed / TOTAL_CANS) * 100;
    const pctStr = removed <= 0 ? '0%' : (pct < 0.01 ? '<0,01%' : `${formatNumber(pct, 2)}%`);
    if (force || e.pilePercent.textContent !== pctStr) e.pilePercent.textContent = pctStr;
    const pileWidth = removed <= 0 ? 0 : Math.max(1.2, Math.min(100, pct));
    const pileW = `${pileWidth.toFixed(2)}%`;
    if (force || e.pileBar.style.width !== pileW) e.pileBar.style.width = pileW;

    const bottles = s.backpackBottles || 0;
    const gold = s.backpackGold || 0;
    const packTotal = s.backpack + bottles + gold;
    const packStr = formatInt(packTotal);
    if (force || e.packValue.textContent !== packStr) e.packValue.textContent = packStr;
    const capStr = `/ ${formatInt(st.capacity)}`;
    if (force || e.packCap.textContent !== capStr) e.packCap.textContent = capStr;
    const packPct = st.capacity > 0 ? Math.min(100, (packTotal / st.capacity) * 100) : 0;
    e.packBar.style.width = `${packPct.toFixed(1)}%`;
    const full = st.capacity > 0 && packTotal >= st.capacity;
    e.cardPack.classList.toggle('full', full);
    if (e.packMix) {
      const bits = [];
      if (bottles > 0) bits.push(`${formatInt(bottles)} ${t('hud.packBottles')}`);
      if (gold > 0) bits.push(`★${formatInt(gold)}`);
      const mixStr = bits.join(' ');
      if (e.packMix.textContent !== mixStr) e.packMix.textContent = mixStr;
    }

    const chipStr = t('hud.valueChip', { can: formatMoney(st.canValue), bottle: formatMoney(st.bottleValue) });
    if (force || e.valueChip.textContent !== chipStr) {
      e.valueChip.textContent = chipStr;
      e.valueChip.title = t('hud.valueChipTitle', {
        can: formatMoney(st.canValue),
        bottle: formatMoney(st.bottleValue),
        gold: formatMoney(st.canValue * st.goldMultiplier),
      });
    }

    const autoKey = `${st.autoRate.toFixed(3)}|${st.autoIncome.toFixed(2)}`;
    if (force || autoKey !== this._autoKey) {
      this._autoKey = autoKey;
      if (st.autoRate > 0) {
        e.autoChip.classList.remove('hidden');
        e.autoChipText.innerHTML = t('hud.pigeonChip', {
          rate: formatNumber(st.autoRate, 1),
          pps: t('common.pcsPerSec'),
          income: formatMoney(st.autoIncome),
          sec: t('common.sec'),
        });
      } else {
        e.autoChip.classList.add('hidden');
      }
    }

    if (e.cartChip && e.cartChipText) {
      const cap = st.cartCapacity || 0;
      const cartTotal = (s.cartCans || 0) + (s.cartBottles || 0) + (s.cartGold || 0);
      const cartKey = `${cap}|${cartTotal}`;
      if (force || cartKey !== this._cartKey) {
        this._cartKey = cartKey;
        if (cap > 0) {
          e.cartChip.classList.remove('hidden');
          const pct = Math.min(100, Math.round((cartTotal / cap) * 100));
          e.cartChipText.innerHTML = t('hud.cartChip', {
            cur: formatInt(cartTotal), cap: formatInt(cap), pct,
          });
        } else {
          e.cartChip.classList.add('hidden');
        }
      }
    }

    this.updateLevelUI();
    this.updateAffordability();
    this.updateMissionBadge();
    if (this.activeTab === 'stats' && (this.shopOpen || force)) this.updateStatsTab();
    if (this.activeTab === 'missions' && this.shopOpen) this.renderMissions();
    if (this.activeTab === 'trophies' && this.shopOpen) this.renderTrophies();
  }

  updateMissionBadge() {
    const badge = this.el.missionBadge;
    if (!badge) return;
    const chapter = this.state.story?.chapter || 0;
    const cur = chapter < STORY_LENGTH ? STORY_CHAPTERS[chapter] : null;
    let ready = false;
    if (cur) { try { ready = !!cur.req(this.state, this.stats).done; } catch { ready = false; } }
    badge.hidden = !ready;
    badge.textContent = '!';
  }

  updateLevelUI() {
    const s = this.state, e = this.el;
    const need = xpToNext(s.level);
    const pct = Math.max(0, Math.min(100, ((s.xp || 0) / need) * 100));
    const pts = s.skillPoints || 0;
    const key = `${s.level}|${Math.floor(s.xp || 0)}|${need}|${pts}`;
    if (key === this._levelKey) return;
    this._levelKey = key;
    if (e.brandLevel) e.brandLevel.textContent = String(s.level);
    if (e.brandPts) {
      e.brandPts.hidden = pts <= 0;
      e.brandPts.textContent = String(pts);
    }
    if (e.brandXpBar) e.brandXpBar.style.width = `${pct.toFixed(1)}%`;
    if (e.levelChip) e.levelChip.setAttribute('aria-label', t('a11y.levelChip', { level: s.level, points: pts }));
    if (e.skillLevelBig) e.skillLevelBig.textContent = String(s.level);
    if (e.skillXpText) e.skillXpText.textContent = `${formatInt(s.xp || 0)} / ${formatInt(need)} XP`;
    if (e.skillXpBar) e.skillXpBar.style.width = `${pct.toFixed(1)}%`;
    if (e.skillPointsBig) e.skillPointsBig.textContent = String(pts);
    if (e.skillBadge) {
      e.skillBadge.hidden = pts <= 0;
      e.skillBadge.textContent = String(pts);
    }
    if (e.statLevel) e.statLevel.textContent = `${t('common.levelShort')} ${s.level}`;
  }

  setBoost(info) {
    const chip = this.el.boostChip, textEl = this.el.boostChipText;
    if (!chip || !textEl) return;
    if (!info) {
      if (this._boostKey !== '') { this._boostKey = ''; chip.classList.add('hidden'); }
      return;
    }
    const secs = Math.max(0, Math.ceil(info.remaining));
    const key = `${info.icon}|${info.name}|${secs}`;
    if (key === this._boostKey) return;
    this._boostKey = key;
    chip.classList.remove('hidden');
    const ico = chip.querySelector('[data-icon]');
    if (ico && ico.dataset.icon !== info.icon) this.setIcon(ico, info.icon);
    textEl.innerHTML = `<b>${info.name}</b> · ${secs} s`;
  }

  _padLabels() {
    return PAD_LAYOUT_LABELS[this.padLayout] || PAD_LAYOUT_LABELS.standard;
  }

  padButtonLabel(btn) {
    return this._padLabels()[btn] || '';
  }

  padBadge(btn, extraClass = '') {
    const label = this.padButtonLabel(btn);
    return `<span class="pad-badge${extraClass ? ` ${extraClass}` : ''}" data-pad-btn="${btn}" aria-hidden="true">${label}</span>`;
  }

  refreshPadBadges(root = document) {
    const labels = this._padLabels();
    for (const el of $$('[data-pad-btn]', root)) {
      const idx = Number(el.dataset.padBtn);
      const label = labels[idx] ?? '';
      if (el.textContent !== label) el.textContent = label;
    }
  }

  setPadConnected(on, name = 'Pad', layout = 'standard') {
    this.padConnected = !!on;
    this.padLayout = PAD_LAYOUT_LABELS[layout] ? layout : 'standard';
    document.body.classList.toggle('pad-connected', this.padConnected);
    if (!this.padConnected) this.setPadMuteAvailable(false);
    const chip = this.el.padChip;
    if (chip) {
      chip.classList.toggle('hidden', !this.padConnected);
      chip.dataset.layout = this.padLayout;
    }
    if (this.padConnected && this.el.padName) this.el.padName.textContent = name;
    this.refreshPadBadges();
  }

  setPadMuteAvailable(available) {
    this.padMuteAvailable = !!available;
    for (const el of $$('[data-pad-mute]')) el.hidden = !this.padMuteAvailable;
  }

  setObjective({ text, tone = 'go', iconName = 'target' }) {
    if (this._objective.text === text && this._objective.tone === tone && this._objective.icon === iconName) return;
    const changed = this._objective.text !== text;
    this._objective = { text, tone, iconName };
    this.el.objectiveText.textContent = text;
    this.el.objective.dataset.tone = tone;
    this.setIcon(this.el.objectiveIcon, iconName);
    if (changed) {
      this.el.objective.classList.remove('flash');
      // restart the animation
      void this.el.objective.offsetWidth;
      this.el.objective.classList.add('flash');
    }
  }

  bumpMoney() {
    const c = this.el.cardMoney;
    c.classList.remove('bump');
    void c.offsetWidth;
    c.classList.add('bump');
  }

  // ── Special powers (HUD bar + active chip) ────────────────
  renderPowerBar() {
    const unlocked = (this.state.powers || []).filter((id) => POWER_MAP[id]);
    const sig = unlocked.join(',');
    if (sig === this._powerSig && this.el.powerBar.childElementCount === unlocked.length) return;
    this._powerSig = sig;
    this._powerUIKey = '';
    this._powerChipKey = '';
    const bar = this.el.powerBar;
    if (!bar) return;
    if (!unlocked.length) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      this.setPowerChip(null);
      return;
    }
    bar.classList.remove('hidden');
    bar.innerHTML = unlocked.map((id) => {
      const def = POWER_MAP[id];
      const powerIdx = POWERS.findIndex((p) => p.id === id);
      const keyNum = Math.max(1, powerIdx + 1);
      const padBtn = PAD_POWER_BUTTONS[Math.max(0, powerIdx)] ?? 0;
      const hotkey = t('powers.hotkey', { key: keyNum });
      const padKey = this.padButtonLabel(padBtn);
      return `<button class="power-btn tone-${def.tone}" type="button" data-power="${id}" data-power-key="${keyNum}" aria-label="${def.name}: ${def.desc} (${hotkey}${padKey ? ` · ${padKey}` : ''})" aria-keyshortcuts="${keyNum}" title="${def.name} — ${def.desc} · ${hotkey}${padKey ? ` · ${padKey}` : ''}">
        <span class="power-key" aria-hidden="true">${keyNum}</span>
        ${this.padBadge(padBtn, 'power-pad')}
        <span class="power-ico">${icon(def.icon)}</span>
        <span class="power-name">${def.short}</span>
        <span class="power-state">${t('powers.ready')}</span>
        <i class="power-fill"></i>
      </button>`;
    }).join('');
  }

  setPowers(info) {
    const unlocked = (this.state.powers || []).filter((id) => POWER_MAP[id]);
    if (unlocked.join(',') !== this._powerSig) { this.renderPowerBar(); this._powerUIKey = ''; }
    const bar = this.el.powerBar;
    if (!unlocked.length || !bar) { this.setPowerChip(null); return; }
    const active = info?.active || null;
    const key = unlocked.map((id) => {
      const it = info?.items?.[id];
      return it ? `${it.state}:${Math.ceil(it.remaining)}` : 'x';
    }).join('|') + `|${active ? `${active.id}:${Math.ceil(active.remaining)}` : ''}`;
    if (key === this._powerUIKey) return;
    this._powerUIKey = key;
    for (const id of unlocked) {
      const btn = bar.querySelector(`button[data-power="${id}"]`);
      if (!btn) continue;
      const it = info?.items?.[id] || { state: 'ready', remaining: 0, total: 1 };
      const isActive = it.state === 'active';
      const cooling = it.state === 'cooldown';
      btn.classList.toggle('active', isActive);
      btn.classList.toggle('cooling', cooling);
      btn.disabled = isActive || cooling;
      btn.setAttribute('aria-disabled', String(isActive || cooling));
      const stateEl = btn.querySelector('.power-state');
      const fillEl = btn.querySelector('.power-fill');
      const label = isActive || cooling ? `${Math.ceil(it.remaining)} ${t('common.sec')}` : t('powers.ready');
      if (stateEl.textContent !== label) stateEl.textContent = label;
      let pct = 100;
      if (isActive && it.total > 0) pct = (it.total - it.remaining) / it.total * 100;
      else if (cooling && it.total > 0) pct = (1 - it.remaining / it.total) * 100;
      else if (cooling) pct = 0;
      fillEl.style.width = `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`;
    }
    this.setPowerChip(active);
  }

  setPowerChip(active) {
    const chip = this.el.powerChip, text = this.el.powerChipText;
    if (!chip || !text) return;
    if (!active) {
      if (this._powerChipKey !== '') { this._powerChipKey = ''; chip.classList.add('hidden'); }
      return;
    }
    const secs = Math.max(0, Math.ceil(active.remaining));
    const key = `${active.id}|${secs}`;
    if (key === this._powerChipKey) return;
    this._powerChipKey = key;
    chip.classList.remove('hidden');
    const ico = chip.querySelector('[data-icon]');
    if (ico && ico.dataset.icon !== (active.icon || 'bolt')) this.setIcon(ico, active.icon || 'bolt');
    text.innerHTML = `<b>${active.name}</b> · ${secs} s`;
  }

  setQuestHud(info) {
    const chip = this.el.questChip, text = this.el.questChipText;
    if (!chip || !text) return;
    if (!info) {
      if (this._questKey !== 'none') { this._questKey = 'none'; chip.classList.add('hidden'); }
      return;
    }
    const key = `${info.title}|${info.progress}|${info.target}`;
    if (key === this._questKey) return;
    this._questKey = key;
    chip.classList.remove('hidden');
    text.innerHTML = `<b>${info.title}</b> · ${formatInt(info.progress)}/${formatInt(info.target)}`;
    chip.title = info.desc || info.title;
  }

  // ── Missions: story + auto-accepted quests ────────────────
  renderMissions(force = false) {
    if (!this.el.storyPanel) return;
    const s = this.state, st = this.stats;
    const chapterIdx = Math.min(s.story?.chapter || 0, STORY_LENGTH);
    const allDone = chapterIdx >= STORY_LENGTH;
    const cur = allDone ? null : STORY_CHAPTERS[chapterIdx];
    let req = null;
    try { req = cur ? cur.req(s, st) : null; } catch { req = null; }
    const activeQuests = (s.quests?.active || []).filter(Boolean);
    const sig = JSON.stringify([
      chapterIdx, req?.current, req?.target, cur?.id,
      s.quests?.completed || 0,
      activeQuests.map((q) => [q.uid, q.tpl, q.progress, q.target, q.reward?.money, q.reward?.xp]),
    ]);
    if (!force && sig === this._missionsKey) return;
    this._missionsKey = sig;

    let storyHtml;
    if (cur && req) {
      const pct = Math.min(100, (req.current / Math.max(1, req.target)) * 100);
      const rewardBits = [];
      if (cur.reward.money) rewardBits.push(`<span>${icon('coin')} ${formatMoneyCompact(cur.reward.money)}</span>`);
      if (cur.reward.sp) rewardBits.push(`<span>${icon('star')} ${t('shop.missions.rewardPoints', { sp: cur.reward.sp })}</span>`);
      if (cur.reward.unlockPower && POWER_MAP[cur.reward.unlockPower]) {
        const pw = POWER_MAP[cur.reward.unlockPower];
        rewardBits.push(`<span>${icon(pw.icon)} ${t('shop.missions.unlockPower', { name: pw.name })}</span>`);
      }
      storyHtml = `<article class="story-card">
        <div class="story-head">
          <div class="item-icon tone-${cur.tone}">${icon(cur.icon)}</div>
          <div class="story-title">
            <span class="story-kicker">${t('shop.missions.chapterKicker', { chapter: chapterIdx + 1, total: STORY_LENGTH })}</span>
            <h3>${cur.title}</h3>
            <p>${cur.subtitle}</p>
          </div>
        </div>
        <p class="story-req">${req.text}</p>
        <div class="xp-track"><i class="xp-fill" style="width:${pct.toFixed(1)}%"></i></div>
        <div class="story-reward">${rewardBits.join('')}</div>
        <p class="story-hint">${t('shop.missions.hint')}</p>
      </article>`;
    } else {
      storyHtml = `<article class="story-card done">
        <div class="story-head">
          <div class="item-icon tone-yellow">${icon('crown')}</div>
          <div class="story-title">
            <span class="story-kicker">${t('shop.missions.allDoneKicker')}</span>
            <h3>${t('shop.missions.allDoneTitle')}</h3>
            <p>${t('shop.missions.allDoneSub')}</p>
          </div>
        </div>
      </article>`;
    }
    const chaptersHtml = STORY_CHAPTERS.map((ch, i) => {
      const cls = i < chapterIdx ? 'done' : i === chapterIdx ? 'current' : 'locked';
      return `<li class="story-row ${cls}"><span class="story-row-ico">${icon(cls === 'done' ? 'check' : cls === 'current' ? ch.icon : 'lock')}</span><span class="story-row-name">${ch.title}</span></li>`;
    }).join('');
    this.el.storyPanel.innerHTML = `${storyHtml}<ol class="story-list">${chaptersHtml}</ol>`;

    const questsHtml = activeQuests.map((q) => {
      const def = QUEST_TEMPLATE_MAP[q.tpl];
      if (!def) return '';
      const pct = Math.min(100, (q.progress / Math.max(1, q.target)) * 100);
      return `<article class="quest-card" data-quest-tpl="${q.tpl}">
        <div class="item-icon tone-${def.tone}">${icon(def.icon)}</div>
        <div class="quest-main">
          <div class="quest-head"><h3>${def.title}</h3><span class="quest-prog">${formatInt(q.progress)} / ${formatInt(q.target)}</span></div>
          <p class="item-desc">${def.desc(q.target)}</p>
          <div class="xp-track"><i class="xp-fill" style="width:${pct.toFixed(1)}%"></i></div>
          <div class="quest-reward"><span>${icon('coin')} ${formatMoneyCompact(q.reward.money)}</span><span>${icon('star')} ${formatInt(q.reward.xp)} ${t('common.xp')}</span></div>
        </div>
      </article>`;
    }).join('') || `<p class="panel-lead">${t('shop.missions.noQuests')}</p>`;
    this.el.questList.innerHTML = `<p class="quest-completed">${t('shop.missions.completed', { count: formatInt(s.quests?.completed || 0) })}</p>${questsHtml}`;
    this.updateMissionBadge();
  }

  // ── Trophies (achievements) ───────────────────────────────
  renderTrophies(force = false) {
    if (!this.el.achievementList) return;
    const s = this.state, st = this.stats;
    const have = new Set(s.achievements || []);
    const now = performance.now();
    if (!force && now - (this._trophyRenderAt || 0) < 450) return;
    this._trophyRenderAt = now;
    let unlocked = 0;
    const html = ACHIEVEMENTS.map((a) => {
      const got = have.has(a.id);
      if (got) unlocked++;
      let val = 0;
      try { val = Math.min(a.target, Math.max(0, Math.floor(a.metric(s, st)))); } catch { val = 0; }
      const pct = got ? 100 : Math.min(100, (val / Math.max(1, a.target)) * 100);
      const rewards = [];
      if (a.reward?.money) rewards.push(`${icon('coin')} ${formatMoneyCompact(a.reward.money)}`);
      if (a.reward?.sp) rewards.push(`${icon('star')} ${t('shop.trophies.points', { sp: a.reward.sp })}`);
      return `<article class="ach-card${got ? ' unlocked' : ''}">
        <div class="item-icon tone-${a.tone}">${icon(got ? a.icon : 'lock')}</div>
        <div class="ach-main">
          <div class="ach-head"><h3>${a.name}</h3>${got ? `<span class="level-badge max">${t('shop.trophies.earnedBadge')}</span>` : ''}</div>
          <p class="item-desc">${a.desc}</p>
          <div class="xp-track"><i class="xp-fill" style="width:${pct.toFixed(1)}%"></i></div>
          <div class="ach-meta"><span>${formatInt(val)} / ${formatInt(a.target)}</span><span>${rewards.join(' · ')}</span></div>
        </div>
      </article>`;
    }).join('');
    this.el.achievementList.innerHTML = html;
    if (this.el.achSummary) this.el.achSummary.innerHTML = t('shop.trophies.summary', {
      unlocked: formatInt(unlocked), total: formatInt(ACHIEVEMENTS.length),
    });
  }

  // ── Shop: upgrade cards ───────────────────────────────────
  _buyInner(offer, mode, maxed) {
    if (maxed) return `${icon('check')}<span class="buy-qty">MAX</span>`;
    const qty = offer.qty;
    const qtyText = mode === 'max' && !offer.enabled
      ? t('shop.upgrade.buyOne')
      : t('shop.upgrade.buyQty', { qty });
    return `<span class="buy-qty">${qtyText}</span><span class="buy-cost">${icon('coin')}${formatMoneyWhole(offer.cost)}</span>`;
  }

  renderUpgradeList() {
    const s = this.state, mode = this.buyMode;
    const html = UPGRADES.map((def) => {
      const level = s.levels[def.id];
      const maxed = level >= def.maxLevel;
      const offer = upgradeOffer(s, def.id, mode);
      const start = def.startLevel ?? 1;
      const progress = maxed ? 100 : Math.max(0, Math.min(100, ((level - start) / (def.maxLevel - start)) * 100));
      const nowVal = def.value(level);
      const previewLevel = Math.min(def.maxLevel, level + Math.max(1, offer.maxed ? 1 : offer.qty));
      let effectHtml;
      if (maxed) {
        effectHtml = `<span class="effect-now">${def.maxLabel ? def.maxLabel(nowVal) : def.format(nowVal)}</span>`;
      } else {
        effectHtml = `<span class="effect-now">${def.format(nowVal)}</span><span class="effect-arrow">→</span><span class="effect-next">${def.format(def.value(previewLevel))}</span>`;
      }
      const badge = maxed ? '<span class="level-badge max">MAX</span>' : `<span class="level-badge">${t('shop.upgrade.levelBadge', { level })}</span>`;
      const desc = maxed
        ? t(def.id === 'auto' ? 'shop.upgrade.maxDescAuto' : 'shop.upgrade.maxDesc')
        : def.tagline;
      const tier = (def.id === 'auto' && level === 0) ? '' : tierForLevel(def, level);
      const meta = maxed
        ? t('shop.upgrade.maxMeta', { tier: tier ? ` · ${tier}` : '' })
        : (def.id === 'auto' && level === 0
          ? t('shop.upgrade.noTeam', { max: def.maxLevel })
          : t('shop.upgrade.meta', { tier: tier ? `${tier} · ` : '', level, max: def.maxLevel }));
      const cls = `item-card upgrade-card${maxed ? ' maxed' : ''}${this._flashUpgrade === def.id ? ' pop' : ''}`;
      return `<article class="${cls}" data-upgrade-card="${def.id}">
        <div class="item-icon tone-${def.tone}">${icon(def.icon)}</div>
        <div class="item-main">
          <div class="item-head"><h3>${def.name}</h3>${badge}</div>
          <p class="item-desc">${desc}</p>
          <div class="effect-row">${effectHtml}</div>
          <div class="xp-track"><i class="xp-fill" style="width:${progress.toFixed(1)}%"></i></div>
          <div class="xp-meta">${meta}</div>
        </div>
        <button class="buy-btn${maxed ? ' maxed' : ''}" type="button" data-buy-upgrade="${def.id}"
          aria-label="${t('shop.upgrade.ariaBuy', { name: def.name })}"${maxed || !offer.enabled ? ' disabled' : ''}>${this._buyInner(offer, mode, maxed)}</button>
      </article>`;
    }).join('');
    this.el.upgradeList.innerHTML = html;
    this._flashUpgrade = null;
    this._offerKeys.clear();
    this.updateAffordability();
  }

  renderGearList() {
    const s = this.state;
    const html = GEAR.map((def) => {
      const owned = !!s.gear[def.id];
      const cost = gearCost(s, def);
      const enabled = s.money + 1e-9 >= cost;
      const cls = `item-card gear-card${owned ? ' owned' : ''}${this._flashGear === def.id ? ' pop' : ''}`;
      const inner = owned
        ? `${icon('check')}<span class="buy-qty">${t('shop.gear.bought')}</span>`
        : `<span class="buy-qty">${t('shop.gear.buy')}</span><span class="buy-cost">${icon('coin')}${formatMoneyWhole(cost)}</span>`;
      return `<article class="${cls}" data-gear-card="${def.id}">
        <div class="item-icon tone-${def.tone}">${icon(def.icon)}</div>
        <div class="item-main">
          <div class="item-head"><h3>${def.name}</h3>${owned ? `<span class="level-badge max">${t('shop.gear.ownedBadge')}</span>` : `<span class="level-badge">${t('shop.gear.badge')}</span>`}</div>
          <p class="item-desc">${def.desc}</p>
          <p class="gear-flavor">${def.flavor}</p>
        </div>
        <button class="buy-btn${owned ? ' maxed' : ''}" type="button" data-buy-gear="${def.id}"
          aria-label="${owned ? t('shop.gear.ariaOwned') : t('shop.gear.ariaBuy', { name: def.name })}"${owned || !enabled ? ' disabled' : ''}
          data-gear-key="${owned ? 'owned' : (enabled ? 'yes' : 'no')}">${inner}</button>
      </article>`;
    }).join('');
    this.el.gearList.innerHTML = html;
    this._flashGear = null;
  }

  renderSkillList() {
    const s = this.state;
    const pts = s.skillPoints || 0;
    const cards = SKILLS.map((def) => {
      const rank = s.skills?.[def.id] || 0;
      const maxed = rank >= def.maxRank;
      const enabled = !maxed && pts >= 1;
      const pips = Array.from({ length: def.maxRank }, (_, i) => `<i class="${i < rank ? 'on' : ''}"></i>`).join('');
      let effectHtml;
      if (maxed) {
        effectHtml = `<span class="effect-now">${def.effect(rank)}</span>`;
      } else if (rank === 0) {
        effectHtml = `<span class="effect-now">${t('shop.skills.noBonus')}</span><span class="effect-arrow">→</span><span class="effect-next">${def.effect(1)}</span>`;
      } else {
        effectHtml = `<span class="effect-now">${def.effect(rank)}</span><span class="effect-arrow">→</span><span class="effect-next">${def.effect(rank + 1)}</span>`;
      }
      const badge = maxed ? '<span class="level-badge max">MAX</span>' : `<span class="level-badge">${t('shop.skills.rankBadge', { rank, max: def.maxRank })}</span>`;
      const inner = maxed
        ? `${icon('check')}<span class="buy-qty">MAX</span>`
        : `<span class="buy-qty">${enabled ? t('shop.skills.upgrade') : t('shop.skills.noPoints')}</span><span class="buy-cost">${icon('star')}${t('shop.skills.onePoint')}</span>`;
      const cls = `item-card skill-card${maxed ? ' maxed' : ''}${this._flashSkill === def.id ? ' pop' : ''}`;
      return `<article class="${cls}" data-skill-card="${def.id}" data-skill-cat="${def.cat || t('shop.skills.otherCat')}">
        <div class="item-icon tone-${def.tone}">${icon(def.icon)}</div>
        <div class="item-main">
          <div class="item-head"><h3>${def.name}</h3>${badge}</div>
          <p class="item-desc">${def.desc}</p>
          <div class="effect-row">${effectHtml}</div>
          <div class="skill-pips" aria-hidden="true">${pips}</div>
        </div>
        <button class="buy-btn skill-buy${maxed ? ' maxed' : ''}" type="button" data-buy-skill="${def.id}"
          aria-label="${t('shop.skills.ariaBuy', { name: def.name })}"${!enabled ? ' disabled' : ''}>${inner}</button>
      </article>`;
    });
    const groups = new Map();
    for (let i = 0; i < cards.length; i++) {
      const cat = SKILLS[i].cat || t('shop.skills.otherCat');
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat).push(cards[i]);
    }
    let html = '';
    for (const [cat, items] of groups) {
      html += `<h4 class="panel-title skill-cat">${cat}</h4>${items.join('')}`;
    }
    this.el.skillList.innerHTML = html;
    this._flashSkill = null;
    this._skillKeys.clear();
    this._levelKey = '';
    this.updateLevelUI();
    this.updateAffordability();
  }

  updateAffordability() {
    const s = this.state, mode = this.buyMode;
    let anyUpgrade = false, affordableGear = 0, anySkill = false;
    for (const id of UPGRADE_KEYS) {
      const offer1 = upgradeOffer(s, id, 'one');
      if (offer1.enabled) anyUpgrade = true;
      const card = this.el.upgradeList.querySelector(`[data-upgrade-card="${id}"]`);
      if (!card) continue;
      const def = UPGRADE_MAP[id];
      const maxed = s.levels[id] >= def.maxLevel;
      const offer = upgradeOffer(s, id, mode);
      const key = `${maxed ? 1 : 0}|${offer.enabled ? 1 : 0}|${offer.qty}|${offer.cost}`;
      if (this._offerKeys.get(id) === key) continue;
      this._offerKeys.set(id, key);
      const btn = card.querySelector('button[data-buy-upgrade]');
      if (!btn) continue;
      btn.disabled = maxed || !offer.enabled;
      btn.classList.toggle('maxed', maxed);
      btn.innerHTML = this._buyInner(offer, mode, maxed);
    }
    for (const def of GEAR) {
      const owned = !!s.gear[def.id];
      const enabled = !owned && s.money + 1e-9 >= gearCost(s, def);
      if (enabled) affordableGear++;
      const btn = this.el.gearList.querySelector(`button[data-buy-gear="${def.id}"]`);
      if (!btn || owned) continue;
      const key = enabled ? 'yes' : 'no';
      if (btn.dataset.gearKey !== key) {
        btn.dataset.gearKey = key;
        btn.disabled = !enabled;
      }
    }
    // Umiejętności — przyciski zależą tylko od liczby punktów i stopnia
    const pts = s.skillPoints || 0;
    for (const id of SKILL_KEYS) {
      const def = SKILL_MAP[id];
      const card = this.el.skillList.querySelector(`[data-skill-card="${id}"]`);
      if (!card) continue;
      const rank = s.skills?.[id] || 0;
      const maxed = rank >= def.maxRank;
      const enabled = !maxed && pts >= 1;
      if (enabled) anySkill = true;
      const key = `${rank}|${enabled ? 1 : 0}|${maxed ? 1 : 0}`;
      if (this._skillKeys.get(id) === key) continue;
      this._skillKeys.set(id, key);
      const btn = card.querySelector('button[data-buy-skill]');
      if (!btn) continue;
      btn.disabled = !enabled;
      btn.classList.toggle('maxed', maxed);
      btn.innerHTML = maxed
        ? `${icon('check')}<span class="buy-qty">MAX</span>`
        : `<span class="buy-qty">${enabled ? t('shop.skills.upgrade') : t('shop.skills.noPoints')}</span><span class="buy-cost">${icon('star')}${t('shop.skills.onePoint')}</span>`;
    }
    const actionAvailable = anyUpgrade || affordableGear > 0 || anySkill;
    this.el.shopFabDot.hidden = !actionAvailable;
    if (affordableGear > 0) {
      this.el.gearBadge.hidden = false;
      this.el.gearBadge.textContent = String(affordableGear);
    } else {
      this.el.gearBadge.hidden = true;
    }
    if (this.el.skillBadge) {
      this.el.skillBadge.hidden = pts <= 0;
      this.el.skillBadge.textContent = String(pts);
    }
  }

  setBuyMode(mode) {
    if (!['one', 'five', 'max'].includes(mode)) return;
    this.buyMode = mode;
    for (const btn of $$('button[data-mode]', this.el.buyMode)) btn.classList.toggle('active', btn.dataset.mode === mode);
    this.el.buyHint.textContent = t(`shop.buyHint.${mode}`);
    this.renderUpgradeList();
  }

  setTab(tab, { focus = false, scroll = true } = {}) {
    if (!SHOP_TABS.includes(tab)) return;
    this.activeTab = tab;
    for (const btn of this.el.tabBtns) {
      const on = btn.dataset.tab === tab;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    }
    for (const key of Object.keys(this.el.panels)) this.el.panels[key].hidden = key !== tab;
    this.el.shopScroll.scrollTop = 0;
    if (tab === 'stats') this.updateStatsTab();
    if (tab === 'skills') { this._levelKey = ''; this.updateLevelUI(); }
    if (tab === 'missions') this.renderMissions(true);
    if (tab === 'trophies') this.renderTrophies(true);
    if (tab === 'upgrades' || tab === 'gear' || tab === 'skills') this.updateAffordability();
    if (focus) this.padFocusInitial({ scroll });
  }

  padCycleTab(direction) {
    const cur = SHOP_TABS.indexOf(this.activeTab);
    const next = SHOP_TABS[(cur + (direction < 0 ? -1 : 1) + SHOP_TABS.length) % SHOP_TABS.length];
    this.setTab(next, { focus: true, scroll: true });
    return next;
  }

  updateSettings() {
    const s = this.state, e = this.el;
    const soundOn = s.settings.sound;
    e.soundBtn.classList.toggle('muted', !soundOn);
    e.soundBtn.setAttribute('aria-label', t(soundOn ? 'a11y.soundMute' : 'a11y.soundUnmute'));
    const sbIcon = e.soundBtn.querySelector('[data-icon]');
    if (sbIcon) this.setIcon(sbIcon, soundOn ? 'soundOn' : 'soundOff');
    if (e.soundValue) e.soundValue.textContent = t(soundOn ? 'common.on' : 'common.off');
    const sb2Icon = e.soundBtn2.querySelector('[data-icon]');
    if (sb2Icon) this.setIcon(sb2Icon, soundOn ? 'soundOn' : 'soundOff');
    if (e.qualityValue) e.qualityValue.textContent = t(`settings.qualityLabels.${s.settings.quality}`) || t('common.auto');
    if (e.orientationValue) e.orientationValue.textContent = t(`settings.orientationLabels.${s.settings.orientation}`) || t('common.auto');
    if (e.languageValue) e.languageValue.textContent = getLanguageLabel();
  }

  updateStatsTab() {
    const s = this.state, st = s.stats || {}, e = this.el;
    if (!e.statDelivered) return;
    if (e.statLevel) e.statLevel.textContent = `${t('common.levelShort')} ${s.level}`;
    e.statDelivered.textContent = formatInt(st.totalDelivered || 0);
    e.statCollected.textContent = formatInt(TOTAL_CANS - s.remaining);
    e.statEarned.textContent = formatMoneyCompact(st.lifetimeEarned || 0);
    e.statAuto.textContent = formatInt(st.autoDelivered || 0);
    if (e.statBottles) e.statBottles.textContent = formatInt(st.bottlesDelivered || 0);
    if (e.statGold) e.statGold.textContent = formatInt(st.goldDelivered || 0);
    e.statTrips.textContent = formatInt(st.trips || 0);
    e.statTime.textContent = formatDuration(st.playSeconds || 0);
    if (e.statQuests) e.statQuests.textContent = formatInt(st.questsDone || 0);
    if (e.statCrates) e.statCrates.textContent = formatInt(st.cratesOpened || 0);
    if (e.statPowers) e.statPowers.textContent = formatInt(st.powerUses || 0);
    if (e.statUpgrades) e.statUpgrades.textContent = formatInt(st.upgradesBought || 0);
    if (e.statCart) e.statCart.textContent = formatInt(st.cartDelivered || 0);
    if (e.statTools) e.statTools.textContent = formatInt(st.toolCollected || 0);
  }

  // ── Toasts, floaters ──────────────────────────────────────
  toast(message, { iconName = 'sparkle', tone = '', duration = 2800 } = {}) {
    const box = this.el.toasts;
    while (box.children.length >= 3) box.firstElementChild.remove();
    const div = document.createElement('div');
    div.className = `toast ${tone}`;
    div.innerHTML = `<span class="toast-ico">${icon(iconName)}</span><span>${message}</span>`;
    box.appendChild(div);
    const remove = () => { div.classList.add('out'); setTimeout(() => div.remove(), 300); };
    const timer = setTimeout(remove, duration);
    div.addEventListener('click', () => { clearTimeout(timer); remove(); });
    return div;
  }

  floater(text, x, y, cls = '') {
    const layer = this.el.floatLayer;
    if (layer.children.length > 14) layer.firstElementChild.remove();
    const span = document.createElement('span');
    span.className = `floater ${cls}`;
    span.textContent = text;
    span.style.left = `${Math.round(x)}px`;
    span.style.top = `${Math.round(y)}px`;
    layer.appendChild(span);
    span.addEventListener('animationend', () => span.remove(), { once: true });
  }

  // ── Gamepad menu navigation ───────────────────────────────
  _padScope() {
    if (this.modalOpen) return this.el.modalRoot;
    if (this.shopOpen) return this.el.shop;
    return null;
  }

  _padCandidates(scope = this._padScope()) {
    if (!scope) return [];
    return $$(PAD_FOCUS_SELECTOR, scope).filter((el) => {
      if (el.disabled || el.getAttribute('aria-disabled') === 'true') return false;
      if (el.hidden || el.closest('[hidden]')) return false;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
      const r = el.getBoundingClientRect();
      return r.width > 1 && r.height > 1;
    });
  }

  _padFocus(el, { scroll = true } = {}) {
    if (!el) return null;
    document.body.classList.add('pad-nav');
    for (const old of $$('.pad-focus')) old.classList.remove('pad-focus');
    el.classList.add('pad-focus');
    try { el.focus({ preventScroll: true }); } catch { /* ignore */ }
    // Scroll only inside the owning panel instead of calling scrollIntoView,
    // which can move the whole page/panel while the shop drawer is animating.
    if (scroll) this._padScrollIntoView(el);
    return el;
  }

  _padScrollIntoView(el) {
    const container = el.closest('.shop-scroll, .shop-tabs, .modal-card');
    if (!container) return;
    const c = container.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const padY = 8;
    const padX = 8;
    if (r.top < c.top + padY) container.scrollTop -= (c.top + padY - r.top);
    else if (r.bottom > c.bottom - padY) container.scrollTop += (r.bottom - (c.bottom - padY));
    if (r.left < c.left + padX) container.scrollLeft -= (c.left + padX - r.left);
    else if (r.right > c.right - padX) container.scrollLeft += (r.right - (c.right - padX));
  }

  _restoreListFocus(primarySelector, fallbackSelector, usePadRing) {
    const primary = $(primarySelector);
    if (primary && !primary.disabled) {
      if (usePadRing) this._padFocus(primary);
      else {
        try { primary.focus({ preventScroll: true }); } catch { /* ignore */ }
      }
      return;
    }
    const fallback = $(fallbackSelector);
    if (fallback) {
      fallback.tabIndex = -1;
      if (usePadRing) this._padFocus(fallback);
      else {
        try { fallback.focus({ preventScroll: true }); } catch { /* ignore */ }
      }
    }
  }

  padFocusInitial({ scroll = false } = {}) {
    const scope = this._padScope();
    if (!scope) return null;
    const candidates = this._padCandidates(scope);
    if (!candidates.length) return null;
    if (this.modalOpen) return this._padFocus(candidates[0]);
    const panel = this.el.panels[this.activeTab];
    const panelPool = panel ? candidates.filter((el) => panel.contains(el)) : [];
    let target = null;
    if (['upgrades', 'gear', 'skills'].includes(this.activeTab)) {
      target = panelPool.find((el) => el.matches('[data-buy-upgrade], [data-buy-gear], [data-buy-skill]'));
    }
    if (!target) target = panelPool[0];
    if (!target) {
      target = candidates.find((el) => el.classList.contains('shop-tab-btn') && el.dataset.tab === this.activeTab);
    }
    // The shop's first target sits at the top of the panel already. Skipping
    // scrolling during the drawer slide-in avoids fighting the animation on
    // phones; tab switches and modal returns explicitly ask to scroll instead.
    return this._padFocus(target || candidates[0], { scroll });
  }

  _padScrollContainer() {
    if (this.modalOpen) return this.el.modalRoot.querySelector('.modal-card');
    if (this.shopOpen) return this.el.shopScroll;
    return null;
  }

  // Right stick scrolls the open menu content only (never the game camera).
  padScroll(dx = 0, dy = 0, dt = 1 / 60) {
    const container = this._padScrollContainer();
    if (!container) return false;
    const speedY = 760;
    const speedX = 480;
    const maxTop = Math.max(0, container.scrollHeight - container.clientHeight);
    const maxLeft = Math.max(0, container.scrollWidth - container.clientWidth);
    if (maxTop > 0 && dy) {
      container.scrollTop = Math.max(0, Math.min(maxTop, container.scrollTop + dy * speedY * dt));
    }
    if (maxLeft > 0 && dx) {
      container.scrollLeft = Math.max(0, Math.min(maxLeft, container.scrollLeft + dx * speedX * dt));
    }
    return true;
  }

  // LT/RT page-scroll the open menu (shop list or modal/FAQ).
  padScrollPage(direction = 1) {
    const container = this._padScrollContainer();
    if (!container) return false;
    const maxTop = Math.max(0, container.scrollHeight - container.clientHeight);
    if (maxTop <= 0) return false;
    const page = Math.max(120, container.clientHeight * 0.82);
    const dir = direction < 0 ? -1 : 1;
    container.scrollTop = Math.max(0, Math.min(maxTop, container.scrollTop + dir * page));
    return true;
  }

  // L3/R3 jump to the start/end of the open menu.
  padScrollTo(where = 'top') {
    const container = this._padScrollContainer();
    if (!container) return false;
    const maxTop = Math.max(0, container.scrollHeight - container.clientHeight);
    container.scrollTop = where === 'bottom' ? maxTop : 0;
    return true;
  }

  padNavigate(direction) {
    const scope = this._padScope();
    if (!scope) return false;
    const candidates = this._padCandidates(scope);
    if (!candidates.length) return false;
    const current = document.activeElement;
    if (this.modalOpen && current && current.classList.contains('modal-card')) {
      this._padFocus(candidates[0]);
      return true;
    }
    const currentValid = current && (candidates.includes(current) || (scope.contains(current) && current.getBoundingClientRect().width > 0));
    if (!currentValid) {
      this.padFocusInitial({ scroll: true });
      return true;
    }
    const dx = direction === 'left' ? -1 : direction === 'right' ? 1 : 0;
    const dy = direction === 'up' ? -1 : direction === 'down' ? 1 : 0;
    if (!dx && !dy) return false;

    // Build visual rows from element geometry so Up/Down always walk the menu
    // one row at a time (buy modes, card buttons, settings, tabs, modal actions)
    // instead of skipping controls that are slightly off the current column.
    const items = candidates.map((el) => {
      const r = el.getBoundingClientRect();
      return { el, x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }).sort((a, b) => a.y - b.y);
    const rows = [];
    for (const item of items) {
      const row = rows[rows.length - 1];
      if (row && Math.abs(item.y - row.y) <= 18) {
        row.items.push(item);
        row.y = row.items.reduce((sum, it) => sum + it.y, 0) / row.items.length;
      } else {
        rows.push({ y: item.y, items: [item] });
      }
    }

    const cr = current.getBoundingClientRect();
    const cx = cr.left + cr.width / 2;
    const cy = cr.top + cr.height / 2;
    let currentRow = rows.find((row) => row.items.some((it) => it.el === current));
    if (!currentRow) {
      currentRow = rows.reduce((best, row) => (
        !best || Math.abs(row.y - cy) < Math.abs(best.y - cy) ? row : best
      ), null) || { y: cy, items: [] };
    }

    if (dy) {
      const ordered = rows
        .filter((row) => row !== currentRow && (dy < 0 ? row.y < currentRow.y - 2 : row.y > currentRow.y + 2))
        .sort((a, b) => Math.abs(a.y - currentRow.y) - Math.abs(b.y - currentRow.y));
      const targetRow = ordered[0];
      if (targetRow) {
        let best = null;
        let bestDist = Infinity;
        for (const it of targetRow.items) {
          const dist = Math.abs(it.x - cx);
          if (dist < bestDist) { bestDist = dist; best = it.el; }
        }
        if (best) { this._padFocus(best); return true; }
      }
      // Small dialogs wrap their action buttons in either vertical direction.
      if (this.modalOpen && candidates.length > 1) {
        const idx = Math.max(0, candidates.indexOf(current));
        const step = dy > 0 ? 1 : -1;
        this._padFocus(candidates[(idx + step + candidates.length) % candidates.length]);
        return true;
      }
      return false;
    }

    // Left/Right stay within the current visual row.
    let best = null;
    let bestDist = Infinity;
    for (const it of currentRow.items) {
      if (it.el === current) continue;
      const delta = (it.x - cx) * dx;
      if (delta <= 2) continue;
      if (delta < bestDist) { bestDist = delta; best = it.el; }
    }
    if (best) {
      this._padFocus(best);
      return true;
    }
    if (this.modalOpen && currentRow.items.length <= 1 && candidates.length > 1) {
      const idx = Math.max(0, candidates.indexOf(current));
      const step = dx > 0 ? 1 : -1;
      this._padFocus(candidates[(idx + step + candidates.length) % candidates.length]);
      return true;
    }
    return false;
  }

  padActivate() {
    const scope = this._padScope();
    if (!scope) return false;
    const active = document.activeElement;
    if (this.modalOpen && active && active.classList.contains('modal-card')) {
      const first = this.el.modalRoot.querySelector('[data-modal-idx]');
      if (first) { first.click(); return true; }
    }
    if (active && scope.contains(active) && !active.disabled && active.getAttribute('aria-disabled') !== 'true') {
      active.click();
      return true;
    }
    this.padFocusInitial({ scroll: true });
    return false;
  }

  // ── Modals ────────────────────────────────────────────────
  _openModal({ iconName = 'sparkle', tone = 'yellow', title, bodyHtml, actions = [], dismissible = true, note = '', focusSelector = null }) {
    this._focusBeforeModal = (document.activeElement && document.activeElement !== document.body)
      ? document.activeElement : null;
    this._modalDismissible = dismissible;
    this._modalActions = actions;
    this.modalOpen = true;
    this.el.modalRoot.innerHTML = `<div class="modal-layer" data-modal-backdrop>
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="${title.replace(/"/g, '&quot;')}">
        <div class="modal-ico tone-${tone}">${icon(iconName)}</div>
        <h3>${title}</h3>
        <div class="modal-body">${bodyHtml}</div>
        <div class="modal-actions">
          ${actions.map((a, i) => `<button type="button" class="${a.className || 'btn-primary'}" data-modal-idx="${i}">${a.label}${a.padBtn != null ? this.padBadge(a.padBtn) : ''}</button>`).join('')}
        </div>
        ${note ? `<p class="modal-note">${note}</p>` : ''}
      </div>
    </div>`;
    const first = this.el.modalRoot.querySelector('[data-modal-idx]');
    if (document.body.classList.contains('pad-nav')) {
      if (focusSelector) {
        const target = this.el.modalRoot.querySelector(focusSelector);
        if (target) {
          target.tabIndex = -1;
          this._padFocus(target, { scroll: false });
          return;
        }
      }
      if (first) this._padFocus(first);
    } else { try { first?.focus({ preventScroll: true }); } catch { /* ignore */ } }
  }

  closeModal() {
    if (!this.modalOpen) return;
    const prev = this._focusBeforeModal;
    this._focusBeforeModal = null;
    this.modalOpen = false;
    this._modalActions = [];
    this._modalDismissible = true;
    this.el.modalRoot.innerHTML = '';
    for (const el of $$('.pad-focus', this.el.modalRoot)) el.classList.remove('pad-focus');
    if (this.shopOpen) {
      if (prev && prev.isConnected && this.el.shop.contains(prev)) {
        try { prev.focus({ preventScroll: true }); } catch { /* ignore */ }
        if (document.body.classList.contains('pad-nav')) this._padFocus(prev);
      } else if (document.body.classList.contains('pad-nav')) {
        this.padFocusInitial({ scroll: true });
      }
    }
  }

  // Returns true when something (modal or shop) was closed.
  closeTop() {
    if (this.modalOpen) {
      if (this._modalDismissible) this.closeModal();
      return true;
    }
    if (this.shopOpen) { this.closeShop(); return true; }
    return false;
  }

  showHelp() {
    const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    const controls = touch ? t('help.touchControls') : t('help.keyboardControls');
    const pad = t('help.padControls');
    const padMenus = t('help.padMenus');
    const padMute = t('help.padMute');
    const rules = [
      ['magnet', 'collect'],
      ['recycle', 'deliver'],
      ['star', 'levels'],
      ['shop', 'scrap'],
      ['shovel', 'tools'],
      ['bird', 'pigeons'],
      ['contract', 'quests'],
      ['bolt', 'powers'],
      ['trophy', 'trophies'],
    ];
    const rulesHtml = rules.map(([ico, key]) => (
      `<li><span class="rule-ico">${icon(ico)}</span><div><b>${t(`help.rules.${key}.title`)}</b>${t(`help.rules.${key}.body`)}</div></li>`
    )).join('');
    const bodyHtml = `<p class="help-faq-title">${t('help.faqTitle')}</p>
      <ul class="modal-rules">
      ${rulesHtml}
      <li><span class="rule-ico">${icon('gamepad')}</span><div><b>${t('help.rules.controls.title')}</b>
        <span class="help-line">${controls}</span>
        <span class="help-line">${pad}</span>
        <span class="help-line">${padMenus}</span>
        <span class="help-line">${t('help.powerKeys')}</span>
        <span class="help-line">${padMute}</span>
      </div></li>
    </ul>`;
    this._openModal({
      iconName: 'help', tone: 'cyan', title: t('help.title'),
      bodyHtml,
      actions: [{ label: t('help.done'), className: 'btn-primary', padBtn: 0 }],
      focusSelector: '.modal-card',
    });
  }

  showResetConfirm() {
    this._openModal({
      iconName: 'trash', tone: 'orange', title: t('modals.reset.title'),
      bodyHtml: `<p>${t('modals.reset.body')}</p>`,
      actions: [
        { label: t('modals.reset.keep'), className: 'btn-primary' },
        { label: t('modals.reset.confirm'), className: 'btn-secondary danger', onClick: () => this.actions.resetGame() },
      ],
    });
  }

  // ── Story dialogue (chapter unlock) ───────────────────────
  showDialogue({ chapter, lines, onDone }) {
    let idx = 0;
    const show = () => {
      const line = lines[idx];
      const last = idx >= lines.length - 1;
      const dots = lines.map((_, i) => `<i class="${i === idx ? 'on' : ''}"></i>`).join('');
      this._openModal({
        iconName: chapter.icon || 'book', tone: chapter.tone || 'cyan',
        title: chapter.title,
        bodyHtml: `<p class="story-sub">${chapter.subtitle || ''}</p>
          <div class="dialogue-box">
            <span class="dialogue-who">${line.who}</span>
            <p>${line.text}</p>
          </div>
          <div class="dialogue-dots" aria-hidden="true">${dots}</div>`,
        actions: [{
          label: last ? t('modals.dialogue.reward') : t('modals.dialogue.next'),
          className: 'btn-primary',
          onClick: () => {
            if (!last) { idx += 1; show(); }
            else onDone?.();
          },
        }],
        dismissible: false,
      });
    };
    show();
  }

  showOffline({ away, effective, cans, money, levels = 0 }) {
    const levelLine = levels > 0
      ? `<p>${t('modals.offline.levels', { levels, points: this.state.skillPoints || 0 })}</p>`
      : '';
    this._openModal({
      iconName: 'bird', tone: 'cyan', title: t('modals.offline.title'),
      bodyHtml: `<p>${t('modals.offline.intro', { away: formatDuration(away), effective: formatDuration(effective) })}</p>
        <div class="modal-highlight">
          <div class="modal-stat"><span>${t('modals.offline.cans')}</span><strong>${formatInt(cans)}</strong></div>
          <div class="modal-stat"><span>${t('modals.offline.earnings')}</span><strong>${formatMoneyCompact(money)}</strong></div>
        </div>
        ${levelLine}
        <p>${t('modals.offline.outro')}</p>`,
      actions: [{ label: t('modals.offline.button'), className: 'btn-primary' }],
      note: t('modals.offline.note'),
    });
  }

  showVictory({ trips, playSeconds, lifetimeEarned }) {
    this._openModal({
      iconName: 'trophy', tone: 'yellow', title: t('modals.victory.title'),
      bodyHtml: `<p>${t('modals.victory.intro')}</p>
        <div class="modal-highlight">
          <div class="modal-stat"><span>${t('modals.victory.trips')}</span><strong>${formatInt(trips)}</strong></div>
          <div class="modal-stat"><span>${t('modals.victory.time')}</span><strong>${formatDuration(playSeconds)}</strong></div>
          <div class="modal-stat"><span>${t('modals.victory.earned')}</span><strong>${formatMoneyCompact(lifetimeEarned)}</strong></div>
        </div>
        <p>${t('modals.victory.outro')}</p>`,
      actions: [
        { label: t('modals.victory.again'), className: 'btn-primary', onClick: () => this.actions.resetGame() },
        { label: t('modals.victory.stay'), className: 'btn-secondary' },
      ],
      dismissible: false,
    });
  }

  // Re-render every localized dynamic view after a language switch.
  refreshLanguage() {
    this._offerKeys.clear();
    this._skillKeys.clear();
    this._levelKey = '';
    this._boostKey = '';
    this._objective = { text: '', tone: '', icon: '' };
    this._autoKey = '';
    this._powerSig = '';
    this._powerUIKey = '';
    this._powerChipKey = '';
    this._questKey = '';
    this._cartKey = '';
    this._missionsKey = '';
    this._trophiesKey = '';
    this.hydrateIcons(document);
    this.refreshPadBadges();
    this.renderUpgradeList();
    this.renderGearList();
    this.renderSkillList();
    this.renderPowerBar();
    this.renderMissions(true);
    this.renderTrophies(true);
    this.updateHUD(true);
    this.updateSettings();
    this.updateStatsTab();
  }

  // ── small conveniences for main.js ────────────────────────
  flashUpgradeList() { this.renderUpgradeList(); }
  hasAffordableAnything() {
    for (const id of UPGRADE_KEYS) if (upgradeOffer(this.state, id, 'one').enabled) return true;
    for (const g of GEAR) if (!this.state.gear[g.id] && this.state.money + 1e-9 >= gearCost(this.state, g)) return true;
    return false;
  }
}
