// DOM HUD, shop, modals, toasts, floating numbers — all Polish UI lives here.
import {
  TOTAL_CANS, UPGRADES, GEAR, SKILLS, UPGRADE_MAP, UPGRADE_KEYS, GEAR_MAP, SKILL_MAP, SKILL_KEYS,
  formatMoney, formatMoneyCompact, formatInt, formatNumber, formatDuration, deriveStats,
  tierForLevel, xpToNext,
} from './config.js';
import { icon } from './icons.js';
import { upgradeOffer, gearCost } from './state.js';
import {
  POWERS, POWER_MAP, STORY_CHAPTERS, STORY_LENGTH,
  QUEST_TEMPLATE_MAP, ACHIEVEMENTS,
} from './content.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const DOCK_MIN = 1240;
const QUALITY_LABEL = { auto: 'Auto', high: 'Wysoka', low: 'Niska' };
const ORIENTATION_LABEL = { auto: 'Auto', landscape: 'Poziomo', portrait: 'Pionowo' };
const BUY_HINT = { one: 'Najbliższy poziom', five: 'Pakiet do 5 poziomów', max: 'Tyle, ile pozwala portfel' };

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
      soundBtn: $('#soundBtn'), fullscreenBtn: $('#fullscreenBtn'), helpBtn: $('#helpBtn'),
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
      fullscreenBtn2: $('#fullscreenBtn2'), fullscreenValue: $('#fullscreenValue'),
      orientationBtn: $('#orientationBtn'), orientationValue: $('#orientationValue'),
      resetBtn: $('#resetBtn'),
      statLevel: $('#statLevel'), statDelivered: $('#statDelivered'), statCollected: $('#statCollected'), statEarned: $('#statEarned'),
      statAuto: $('#statAuto'), statBottles: $('#statBottles'), statGold: $('#statGold'), statTrips: $('#statTrips'), statTime: $('#statTime'),
      statQuests: $('#statQuests'), statCrates: $('#statCrates'), statPowers: $('#statPowers'), statUpgrades: $('#statUpgrades'),
      statCart: $('#statCart'), statTools: $('#statTools'),
    };

    this.hydrateIcons(document);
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
    this._applyFullscreenState();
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

  openShop(tab = null) {
    if (tab) this.setTab(tab);
    this._setShopOpen(true);
    this.actions.onShopOpen?.();
  }

  closeShop() {
    this._setShopOpen(false);
    this.actions.onShopClose?.();
  }

  toggleShop() {
    if (this.modalOpen) return;
    if (this.shopOpen) this.closeShop(); else this.openShop();
  }

  isInputBlocked() {
    return this.modalOpen || (this.shopOpen && !this.isDock());
  }

  // ── Event binding ─────────────────────────────────────────
  bindEvents() {
    this.el.soundBtn.addEventListener('click', () => this.actions.toggleSound());
    this.el.fullscreenBtn.addEventListener('click', () => this.actions.toggleFullscreen());
    this.el.helpBtn.addEventListener('click', () => this.showHelp());
    this.el.shopFab.addEventListener('click', () => this.openShop());
    this.el.shopClose.addEventListener('click', () => this.closeShop());
    this.el.shopBackdrop.addEventListener('click', () => this.closeShop());
    this.el.levelChip?.addEventListener('click', () => this.openShop('skills'));

    for (const btn of this.el.tabBtns) {
      btn.addEventListener('click', () => this.setTab(btn.dataset.tab));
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
        this.updateHUD(true);
        this.updateStatsTab();
      }
    });

    this.el.qualityBtn.addEventListener('click', () => { this.actions.cycleQuality(); this.updateSettings(); this.updateStatsTab(); });
    this.el.soundBtn2.addEventListener('click', () => this.actions.toggleSound());
    this.el.fullscreenBtn2.addEventListener('click', () => this.actions.toggleFullscreen());
    this.el.orientationBtn?.addEventListener('click', () => this.actions.cycleOrientation());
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
      if (bottles > 0) bits.push(`${formatInt(bottles)} but.`);
      if (gold > 0) bits.push(`★${formatInt(gold)}`);
      const mixStr = bits.join(' ');
      if (e.packMix.textContent !== mixStr) e.packMix.textContent = mixStr;
    }

    const chipStr = `${formatMoney(st.canValue)} puszka · ${formatMoney(st.bottleValue)} butelka`;
    if (force || e.valueChip.textContent !== chipStr) {
      e.valueChip.textContent = chipStr;
      e.valueChip.title = `Puszka: ${formatMoney(st.canValue)} · Butelka: ${formatMoney(st.bottleValue)} · Złota puszka: ${formatMoney(st.canValue * st.goldMultiplier)}`;
    }

    const autoKey = `${st.autoRate.toFixed(3)}|${st.autoIncome.toFixed(2)}`;
    if (force || autoKey !== this._autoKey) {
      this._autoKey = autoKey;
      if (st.autoRate > 0) {
        e.autoChip.classList.remove('hidden');
        e.autoChipText.innerHTML = `Gołębie: <b>${formatNumber(st.autoRate, 1)} szt./s</b> · +${formatMoney(st.autoIncome)}/s`;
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
          e.cartChipText.innerHTML = `Wózek: <b>${formatInt(cartTotal)} / ${formatInt(cap)}</b> · ${pct}%`;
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
    if (e.levelChip) e.levelChip.setAttribute('aria-label', `Poziom ${s.level}, ${pts} pkt umiejętności. Otwórz umiejętności`);
    if (e.skillLevelBig) e.skillLevelBig.textContent = String(s.level);
    if (e.skillXpText) e.skillXpText.textContent = `${formatInt(s.xp || 0)} / ${formatInt(need)} XP`;
    if (e.skillXpBar) e.skillXpBar.style.width = `${pct.toFixed(1)}%`;
    if (e.skillPointsBig) e.skillPointsBig.textContent = String(pts);
    if (e.skillBadge) {
      e.skillBadge.hidden = pts <= 0;
      e.skillBadge.textContent = String(pts);
    }
    if (e.statLevel) e.statLevel.textContent = `Poz. ${s.level}`;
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

  setPadConnected(on, name = 'Pad') {
    const chip = this.el.padChip;
    if (!chip) return;
    chip.classList.toggle('hidden', !on);
    if (on && this.el.padName) this.el.padName.textContent = name;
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
      return `<button class="power-btn tone-${def.tone}" type="button" data-power="${id}" aria-label="${def.name}: ${def.desc}" title="${def.name} — ${def.desc}">
        <span class="power-ico">${icon(def.icon)}</span>
        <span class="power-name">${def.short}</span>
        <span class="power-state">Gotowa</span>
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
      const label = isActive ? `${Math.ceil(it.remaining)} s` : cooling ? `${Math.ceil(it.remaining)} s` : 'Gotowa';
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
      if (cur.reward.sp) rewardBits.push(`<span>${icon('star')} ${cur.reward.sp} pkt umiejętności</span>`);
      if (cur.reward.unlockPower && POWER_MAP[cur.reward.unlockPower]) {
        const pw = POWER_MAP[cur.reward.unlockPower];
        rewardBits.push(`<span>${icon(pw.icon)} moc: ${pw.name}</span>`);
      }
      storyHtml = `<article class="story-card">
        <div class="story-head">
          <div class="item-icon tone-${cur.tone}">${icon(cur.icon)}</div>
          <div class="story-title">
            <span class="story-kicker">Rozdział ${chapterIdx + 1} z ${STORY_LENGTH}</span>
            <h3>${cur.title}</h3>
            <p>${cur.subtitle}</p>
          </div>
        </div>
        <p class="story-req">${req.text}</p>
        <div class="xp-track"><i class="xp-fill" style="width:${pct.toFixed(1)}%"></i></div>
        <div class="story-reward">${rewardBits.join('')}</div>
        <p class="story-hint">Rozdział zaliczy się automatycznie, gdy spełnisz warunek. Fabuła odblokowuje moce specjalne.</p>
      </article>`;
    } else {
      storyHtml = `<article class="story-card done">
        <div class="story-head">
          <div class="item-icon tone-yellow">${icon('crown')}</div>
          <div class="story-title">
            <span class="story-kicker">Kronika placu</span>
            <h3>Wszystkie rozdziały ukończone!</h3>
            <p>Plac należy do Ciebie, a zlecenia wciąż się kręcą.</p>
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
          <div class="quest-reward"><span>${icon('coin')} ${formatMoneyCompact(q.reward.money)}</span><span>${icon('star')} ${formatInt(q.reward.xp)} XP</span></div>
        </div>
      </article>`;
    }).join('') || '<p class="panel-lead">Brak aktywnych zleceń — nowe pojawią się za chwilę.</p>';
    this.el.questList.innerHTML = `<p class="quest-completed">Ukończone zlecenia: <b>${formatInt(s.quests?.completed || 0)}</b> · co 5. daje dodatkowy punkt umiejętności</p>${questsHtml}`;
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
      if (a.reward?.sp) rewards.push(`${icon('star')} ${a.reward.sp} pkt`);
      return `<article class="ach-card${got ? ' unlocked' : ''}">
        <div class="item-icon tone-${a.tone}">${icon(got ? a.icon : 'lock')}</div>
        <div class="ach-main">
          <div class="ach-head"><h3>${a.name}</h3>${got ? '<span class="level-badge max">ZDOBYTE</span>' : ''}</div>
          <p class="item-desc">${a.desc}</p>
          <div class="xp-track"><i class="xp-fill" style="width:${pct.toFixed(1)}%"></i></div>
          <div class="ach-meta"><span>${formatInt(val)} / ${formatInt(a.target)}</span><span>${rewards.join(' · ')}</span></div>
        </div>
      </article>`;
    }).join('');
    this.el.achievementList.innerHTML = html;
    if (this.el.achSummary) this.el.achSummary.innerHTML = `Zdobyte trofea: <b>${unlocked} / ${ACHIEVEMENTS.length}</b> — każde daje nagrodę automatycznie.`;
  }

  // ── Shop: upgrade cards ───────────────────────────────────
  _buyInner(offer, mode, maxed) {
    if (maxed) return `${icon('check')}<span class="buy-qty">MAX</span>`;
    const qty = offer.qty;
    const qtyText = mode === 'max' && !offer.enabled ? 'Kup 1 poz.' : `Kup ${qty} poz.`;
    return `<span class="buy-qty">${qtyText}</span><span class="buy-cost">${icon('coin')}${formatInt(offer.cost)} zł</span>`;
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
      const badge = maxed ? '<span class="level-badge max">MAX</span>' : `<span class="level-badge">Poz. ${level}</span>`;
      const desc = maxed ? (def.id === 'auto' ? 'Gołębie śmigają jak szalone. Pełna moc.' : 'Maksymalny poziom osiągnięty.') : def.tagline;
      const tier = (def.id === 'auto' && level === 0) ? '' : tierForLevel(def, level);
      const meta = maxed
        ? `Maksymalny poziom${tier ? ` · ${tier}` : ''}`
        : (def.id === 'auto' && level === 0 ? `Brak ekipy · 0 z ${def.maxLevel}` : `${tier ? `${tier} · ` : ''}Poziom ${level} z ${def.maxLevel}`);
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
          aria-label="Kup ulepszenie ${def.name}"${maxed || !offer.enabled ? ' disabled' : ''}>${this._buyInner(offer, mode, maxed)}</button>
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
        ? `${icon('check')}<span class="buy-qty">Kupiono</span>`
        : `<span class="buy-qty">Kup sprzęt</span><span class="buy-cost">${icon('coin')}${formatInt(cost)} zł</span>`;
      return `<article class="${cls}" data-gear-card="${def.id}">
        <div class="item-icon tone-${def.tone}">${icon(def.icon)}</div>
        <div class="item-main">
          <div class="item-head"><h3>${def.name}</h3>${owned ? '<span class="level-badge max">KUPIONO</span>' : '<span class="level-badge">Sprzęt</span>'}</div>
          <p class="item-desc">${def.desc}</p>
          <p class="gear-flavor">${def.flavor}</p>
        </div>
        <button class="buy-btn${owned ? ' maxed' : ''}" type="button" data-buy-gear="${def.id}"
          aria-label="${owned ? 'Sprzęt kupiony' : 'Kup sprzęt ' + def.name}"${owned || !enabled ? ' disabled' : ''}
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
        effectHtml = `<span class="effect-now">Brak bonusu</span><span class="effect-arrow">→</span><span class="effect-next">${def.effect(1)}</span>`;
      } else {
        effectHtml = `<span class="effect-now">${def.effect(rank)}</span><span class="effect-arrow">→</span><span class="effect-next">${def.effect(rank + 1)}</span>`;
      }
      const badge = maxed ? '<span class="level-badge max">MAX</span>' : `<span class="level-badge">Stopień ${rank}/${def.maxRank}</span>`;
      const inner = maxed
        ? `${icon('check')}<span class="buy-qty">MAX</span>`
        : `<span class="buy-qty">${enabled ? 'Ulepsz' : 'Brak pkt'}</span><span class="buy-cost">${icon('star')}1 pkt</span>`;
      const cls = `item-card skill-card${maxed ? ' maxed' : ''}${this._flashSkill === def.id ? ' pop' : ''}`;
      return `<article class="${cls}" data-skill-card="${def.id}" data-skill-cat="${def.cat || 'Inne'}">
        <div class="item-icon tone-${def.tone}">${icon(def.icon)}</div>
        <div class="item-main">
          <div class="item-head"><h3>${def.name}</h3>${badge}</div>
          <p class="item-desc">${def.desc}</p>
          <div class="effect-row">${effectHtml}</div>
          <div class="skill-pips" aria-hidden="true">${pips}</div>
        </div>
        <button class="buy-btn skill-buy${maxed ? ' maxed' : ''}" type="button" data-buy-skill="${def.id}"
          aria-label="Kup umiejętność ${def.name} za 1 punkt"${!enabled ? ' disabled' : ''}>${inner}</button>
      </article>`;
    });
    const groups = new Map();
    for (let i = 0; i < cards.length; i++) {
      const cat = SKILLS[i].cat || 'Inne';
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
        : `<span class="buy-qty">${enabled ? 'Ulepsz' : 'Brak pkt'}</span><span class="buy-cost">${icon('star')}1 pkt</span>`;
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
    this.el.buyHint.textContent = BUY_HINT[mode];
    this.renderUpgradeList();
  }

  setTab(tab) {
    if (!['upgrades', 'gear', 'skills', 'missions', 'trophies', 'stats'].includes(tab)) return;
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
  }

  updateSettings() {
    const s = this.state, e = this.el;
    const soundOn = s.settings.sound;
    e.soundBtn.classList.toggle('muted', !soundOn);
    e.soundBtn.setAttribute('aria-label', soundOn ? 'Wyłącz dźwięk' : 'Włącz dźwięk');
    const sbIcon = e.soundBtn.querySelector('[data-icon]');
    if (sbIcon) this.setIcon(sbIcon, soundOn ? 'soundOn' : 'soundOff');
    if (e.soundValue) e.soundValue.textContent = soundOn ? 'Wł.' : 'Wył.';
    const sb2Icon = e.soundBtn2.querySelector('[data-icon]');
    if (sb2Icon) this.setIcon(sb2Icon, soundOn ? 'soundOn' : 'soundOff');
    if (e.qualityValue) e.qualityValue.textContent = QUALITY_LABEL[s.settings.quality] || 'Auto';
    if (e.orientationValue) e.orientationValue.textContent = ORIENTATION_LABEL[s.settings.orientation] || 'Auto';
    this._applyFullscreenState();
  }

  _applyFullscreenState() {
    const fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    const e = this.el;
    if (e.fullscreenBtn) {
      e.fullscreenBtn.classList.toggle('active', fs);
      e.fullscreenBtn.setAttribute('aria-label', fs ? 'Wyjdź z pełnego ekranu' : 'Pełny ekran');
      const ic = e.fullscreenBtn.querySelector('[data-icon]');
      if (ic) this.setIcon(ic, fs ? 'shrink' : 'expand');
    }
    if (e.fullscreenValue) e.fullscreenValue.textContent = fs ? 'Wył.' : 'Włącz';
    const ic2 = e.fullscreenBtn2?.querySelector('[data-icon]');
    if (ic2) this.setIcon(ic2, fs ? 'shrink' : 'expand');
    // iPhone Safari has no element fullscreen API — hide the affordance politely.
    const supported = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
    for (const b of [e.fullscreenBtn, e.fullscreenBtn2]) if (b) b.style.display = supported ? '' : 'none';
  }

  updateStatsTab() {
    const s = this.state, st = s.stats || {}, e = this.el;
    if (!e.statDelivered) return;
    if (e.statLevel) e.statLevel.textContent = `Poz. ${s.level}`;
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

  // ── Modals ────────────────────────────────────────────────
  _openModal({ iconName = 'sparkle', tone = 'yellow', title, bodyHtml, actions = [], dismissible = true, note = '' }) {
    this._modalDismissible = dismissible;
    this._modalActions = actions;
    this.modalOpen = true;
    this.el.modalRoot.innerHTML = `<div class="modal-layer" data-modal-backdrop>
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="${title.replace(/"/g, '&quot;')}">
        <div class="modal-ico tone-${tone}">${icon(iconName)}</div>
        <h3>${title}</h3>
        <div class="modal-body">${bodyHtml}</div>
        <div class="modal-actions">
          ${actions.map((a, i) => `<button type="button" class="${a.className || 'btn-primary'}" data-modal-idx="${i}">${a.label}</button>`).join('')}
        </div>
        ${note ? `<p class="modal-note">${note}</p>` : ''}
      </div>
    </div>`;
    const first = this.el.modalRoot.querySelector('[data-modal-idx]');
    try { first?.focus({ preventScroll: true }); } catch { /* ignore */ }
  }

  closeModal() {
    if (!this.modalOpen) return;
    this.modalOpen = false;
    this._modalActions = [];
    this._modalDismissible = true;
    this.el.modalRoot.innerHTML = '';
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
    const controls = touch
      ? 'Telefon: <strong>lewy drążek</strong> — ruch, przeciąganie ekranu — obrót kamery, przycisk <strong>Sklep</strong> — zakupy i umiejętności.'
      : 'Klawiatura: <strong>WASD</strong> / strzałki — ruch, przeciąganie myszą — kamera, kółko — zoom, <strong>U</strong> — sklep, <strong>H</strong> — pomoc.';
    const pad = 'Pad: <strong>lewa gałka / D-pad</strong> — ruch, <strong>prawa gałka</strong> — kamera, <strong>LB/RB</strong> — zoom, <strong>A</strong> lub <strong>Start</strong> — sklep, <strong>Y</strong> — umiejętności, <strong>B</strong> — zamknij, <strong>X</strong> — pomoc.';
    const bodyHtml = `<ul class="modal-rules">
      <li><span class="rule-ico">${icon('magnet')}</span><div><b>Zbieraj puszki i butelki</b>Chodź po stercie — magnes sam wciąga zdobycz, dopóki masz wolne miejsce w torbie. Butelki są warte 1,6× więcej, a <strong>złote puszki</strong> aż 10×.</div></li>
      <li><span class="rule-ico">${icon('recycle')}</span><div><b>Oddawaj zwroty w kaucjomacie</b>Wejdź na zieloną strefę przed ZWROTPOL MEGA. Puszki i butelki z torby zamienią się w gotówkę i doświadczenie.</div></li>
      <li><span class="rule-ico">${icon('star')}</span><div><b>Poziomy i umiejętności</b>Za każdy nowy poziom dostajesz <strong>1 punkt umiejętności</strong>. W zakładce <strong>Skille</strong> kupisz m.in. większą torbę, chwyt puszek, chwyt butelek i szybszy zrzut.</div></li>
      <li><span class="rule-ico">${icon('shop')}</span><div><b>Rozwijaj złomiarza</b>Kupuj plecak (od koszyka po szambiarkę), magnes, ręce, buty, cenę zwrotów, szybszy kaucjomat i <strong>gołębie na etacie</strong>. Sprzęt daje duże, stałe bonusy.</div></li>
      <li><span class="rule-ico">${icon('shovel')}</span><div><b>Narzędzia: łopata, odkurzacz i wózek</b>Łopata kopie zwroty, gdy stoisz przy stercie. <strong>Odkurzacz przemysłowy</strong> zasysa je sam do plecaka. <strong>Wózek sklepowy</strong> jeździ za Tobą, opróżnia plecak do wielkiego koszyka (z własnymi ulepszeniami i napędem) i opróżnia się w kaucjomacie. Wszystkie narzędzia rozwijasz w zakładce Ulepszenia.</div></li>
      <li><span class="rule-ico">${icon('bird')}</span><div><b>Gołębie pracują offline</b>Po zatrudnieniu gołębi zwroty zbierają się także wtedy, gdy gra jest wyłączona — domyślnie 60% tempa (więcej dzięki umiejętnościom), do 4 godzin.</div></li>
      <li><span class="rule-ico">${icon('contract')}</span><div><b>Zlecenia i fabuła</b>Trzy zlecenia przyjmują się same i zaliczają automatycznie — co 5. daje dodatkowy punkt umiejętności. Rozdziały fabuły odblokowują <strong>moce specjalne</strong> (zakładka Misje).</div></li>
      <li><span class="rule-ico">${icon('bolt')}</span><div><b>Moce specjalne i skrzynki</b>Odblokowane moce uruchamiasz przyciskami na dole ekranu; ładują się same. Na placu pojawiają się też <strong>skrzynki z dostawą</strong> — podejdź do świecącej skrzyni, aby ją odebrać.</div></li>
      <li><span class="rule-ico">${icon('trophy')}</span><div><b>Trofea</b>Za kamienie milowe dostajesz gotówkę i punkty umiejętności. Podgląd postępu znajdziesz w zakładce Trofea.</div></li>
      <li><span class="rule-ico">${icon('gamepad')}</span><div><b>Sterowanie</b>${controls}<br>${pad} Klawisze <strong>1–4</strong> uruchamiają moce specjalne.</div></li>
    </ul>`;
    this._openModal({
      iconName: 'help', tone: 'cyan', title: 'Jak zostać królem puszek?',
      bodyHtml,
      actions: [{ label: 'Do roboty!', className: 'btn-primary' }],
    });
  }

  showResetConfirm() {
    this._openModal({
      iconName: 'trash', tone: 'orange', title: 'Nowa zmiana?',
      bodyHtml: `<p>Cały postęp — <strong>pieniądze, ulepszenia, sprzęt i zebrane puszki</strong> — zniknie bezpowrotnie. Sterta znowu będzie miała 100 000 000 puszek.</p>`,
      actions: [
        { label: 'Zostaw mój postęp', className: 'btn-primary' },
        { label: 'Tak, zacznij od nowa', className: 'btn-secondary danger', onClick: () => this.actions.resetGame() },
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
          label: last ? 'Odbieram nagrodę' : 'Dalej',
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
      ? `<p>Nowe poziomy: <strong>+${levels}</strong> · masz <strong>${this.state.skillPoints || 0}</strong> pkt umiejętności do wydania.</p>`
      : '';
    this._openModal({
      iconName: 'bird', tone: 'cyan', title: 'Gołębie nie próżnowały!',
      bodyHtml: `<p>Było Cię <strong>${formatDuration(away)}</strong>. Twoje gołębie zbierały zwroty przez <strong>${formatDuration(effective)}</strong> i właśnie rozliczyły się z kaucjomatem.</p>
        <div class="modal-highlight">
          <div class="modal-stat"><span>Zwroty</span><strong>${formatInt(cans)}</strong></div>
          <div class="modal-stat"><span>Zarobek</span><strong>${formatMoneyCompact(money)}</strong></div>
        </div>
        ${levelLine}
        <p>Gotówka jest już na Twoim koncie. Wracaj do sterty — reszta czeka!</p>`,
      actions: [{ label: 'Odbieram i zbieram dalej', className: 'btn-primary' }],
      note: 'Efektywność offline: 60% · limit 4 godziny',
    });
  }

  showVictory({ trips, playSeconds, lifetimeEarned }) {
    this._openModal({
      iconName: 'trophy', tone: 'yellow', title: 'Sterta opróżniona!',
      bodyHtml: `<p>Całe <strong>100 000 000 puszek i butelek</strong> trafiło do kaucjomatu. Osiedle jeszcze nigdy nie było tak czyste, a Twój portfel tak ciężki.</p>
        <div class="modal-highlight">
          <div class="modal-stat"><span>Zrzuty</span><strong>${formatInt(trips)}</strong></div>
          <div class="modal-stat"><span>Czas</span><strong>${formatDuration(playSeconds)}</strong></div>
          <div class="modal-stat"><span>Zarobione</span><strong>${formatMoneyCompact(lifetimeEarned)}</strong></div>
        </div>
        <p>Możesz zostać i podziwiać pusty plac albo zacząć nową zmianę z czystą kartą.</p>`,
      actions: [
        { label: 'Nowa zmiana+', className: 'btn-primary', onClick: () => this.actions.resetGame() },
        { label: 'Zostaję i podziwiam', className: 'btn-secondary' },
      ],
      dismissible: false,
    });
  }

  // ── small conveniences for main.js ────────────────────────
  flashUpgradeList() { this.renderUpgradeList(); }
  hasAffordableAnything() {
    for (const id of UPGRADE_KEYS) if (upgradeOffer(this.state, id, 'one').enabled) return true;
    for (const g of GEAR) if (!this.state.gear[g.id] && this.state.money + 1e-9 >= gearCost(this.state, g)) return true;
    return false;
  }
}
