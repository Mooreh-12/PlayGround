/* Warstwa interfejsu: renderowanie, zdarzenia, modale, dźwięk i pętla gry. */
(function () {
  'use strict';
  const AK = window.AK;
  const D = AK.DATA;
  const G = AK.engine;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- Pomocnicze ---------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function plPlural(n, one, few, many) {
    if (n === 1) return one;
    const m = n % 10, h = n % 100;
    if (m >= 2 && m <= 4 && !(h >= 12 && h <= 14)) return few;
    return many;
  }
  function roman(num) {
    const map = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let n = Math.max(1, Math.floor(num || 1)), out = '';
    for (let i = 0; i < map.length; i++) { while (n >= map[i][0]) { out += map[i][1]; n -= map[i][0]; } }
    return out;
  }
  function fmtClick(v) {
    if (v < 10) {
      const r = Math.round(v * 10) / 10;
      return Number.isInteger(r) ? String(r) : r.toFixed(1).replace('.', ',');
    }
    return G.fmt(v);
  }
  function fmtMult(m) { return '×' + (Math.round(m * 100) / 100).toFixed(2).replace('.', ','); }
  function setText(el, text) { if (el && el.textContent !== text) el.textContent = text; }

  /* ---------- Referencje DOM ---------- */
  const body = document.body;
  const hudPotatoes = $('#hudPotatoes'), hudCps = $('#hudCps'), hudTalons = $('#hudTalons');
  const hudMandates = $('#hudMandates'), hudMandatesFree = $('#hudMandatesFree');
  const soundBtn = $('#soundBtn'), helpBtn = $('#helpBtn'), settingsBtn = $('#settingsBtn');
  const sceneWrap = $('#sceneWrap'), sceneTerm = $('#sceneTerm'), sceneRegion = $('#sceneRegion');
  const sceneStatus = $('#sceneStatus'), sceneStatusText = $('#sceneStatusText');
  const sceneHint = $('#sceneHint'), sceneBubbles = $('#sceneBubbles'), fxLayer = $('#fxLayer');
  const mascotBtn = $('#mascotBtn'), clickYield = $('#clickYield'), heroClick = $('#heroClick');
  const comboMult = $('#comboMult'), comboFill = $('#comboFill');
  const boostBtn = $('#boostBtn'), boostSub = $('#boostSub'), boostPill = $('#boostPill');
  const planCard = $('#planCard'), planCounter = $('#planCounter'), planBody = $('#planBody');
  const statCps = $('#statCps'), statClick = $('#statClick'), statBubbles = $('#statBubbles');
  const statBanners = $('#statBanners'), statRegions = $('#statRegions'), regionPips = $('#regionPips');
  const prestigeCard = $('#prestigeCard'), prestigeTitle = $('#prestigeTitle'), prestigeDesc = $('#prestigeDesc');
  const prestigeGain = $('#prestigeGain'), prestigeBtn = $('#prestigeBtn'), tipText = $('#tipText');
  const buildingList = $('#buildingList');
  const globalUpgradesEl = $('#globalUpgrades'), buildingUpgradesEl = $('#buildingUpgrades');
  const dekretyCount = $('#dekretyCount'), autoAssignBtn = $('#autoAssignBtn'), comradeList = $('#comradeList');
  const polandMap = $('#polandMap'), regionList = $('#regionList'), mapBannerCount = $('#mapBannerCount');
  const statGrid = $('#statGrid'), achievementList = $('#achievementList'), achCount = $('#achCount'), logList = $('#logList');
  const passChip = $('#passChip'), passSummary = $('#passSummary'), passTrack = $('#passTrack');
  const dailyTasksEl = $('#dailyTasks'), dailyBonusEl = $('#dailyBonus'), weeklyTasksEl = $('#weeklyTasks');
  const shopChip = $('#shopChip'), shopOffer = $('#shopOffer'), crateList = $('#crateList'), relicList = $('#relicList');
  const navDekretyBadge = $('#navDekretyBadge'), navKartaBadge = $('#navKartaBadge');
  const eventDrawer = $('#eventDrawer');
  const modalBackdrop = $('#modalBackdrop'), modalBox = $('#modalBox'), modalContent = $('#modalContent'), modalClose = $('#modalClose');
  const toastsEl = $('#toasts'), confettiLayer = $('#confettiLayer');

  /* ---------- Stan pomocniczy UI ---------- */
  const lastHtml = {};
  function setHtml(el, key, html) {
    if (!el) return false;
    if (lastHtml[key] === html) return false;
    lastHtml[key] = html;
    el.innerHTML = html;
    return true;
  }
  function invalidateAll() { Object.keys(lastHtml).forEach(k => { delete lastHtml[k]; }); }
  let upgradeShowAll = false;
  let lastBought = { id: null, until: 0 };
  let hintClicks = 0;
  let lastSave = 0, lastMid = 0, lastSlow = 0, lastKron = 0;
  let nextTipAt = 0;
  let bubbleEls = {};
  let eventTimerEl = null, eventTimerFill = null;

  /* ---------- Dźwięk (WebAudio, bez plików) ---------- */
  let audioCtx = null, audioUnlocked = false;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { audioCtx = new AC(); } catch (e) { return null; }
    }
    if (audioCtx.state === 'suspended') { audioCtx.resume().catch(() => {}); }
    return audioCtx;
  }
  function beep(freq, dur, type, vol, delay) {
    if (!audioUnlocked || !G.state || !G.state.sound) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const t = ctx.currentTime + (delay || 0);
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'triangle';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.05, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + dur + 0.03);
    } catch (e) { /* ignoruj */ }
  }
  function unlockAudio() {
    audioUnlocked = true;
    if (G.state && G.state.sound) ensureAudio();
  }
  document.addEventListener('pointerdown', unlockAudio, { passive: true });
  document.addEventListener('keydown', unlockAudio);

  /* ---------- Toasty, konfetti, efekty ---------- */
  function toast(html, kind, icon) {
    if (!toastsEl) return;
    const el = document.createElement('div');
    el.className = 'toast' + (kind ? ' toast--' + kind : '');
    el.innerHTML = AK.icon(icon || 'info') + '<div>' + html + '</div>';
    toastsEl.appendChild(el);
    while (toastsEl.children.length > 4) toastsEl.firstElementChild.remove();
    setTimeout(() => {
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 300);
    }, 3600);
  }
  function confetti(count) {
    if (reducedMotion || !confettiLayer) return;
    const colors = ['#c22c2f', '#f4c85a', '#45653a', '#2f687e', '#fff3c4', '#e1a83a'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const d = document.createElement('div');
      d.className = 'confetti';
      const dur = 1.9 + Math.random() * 1.4;
      d.style.left = (Math.random() * 100) + '%';
      d.style.background = colors[Math.floor(Math.random() * colors.length)];
      d.style.width = (6 + Math.random() * 6) + 'px';
      d.style.height = (10 + Math.random() * 9) + 'px';
      d.style.setProperty('--dur', dur.toFixed(2) + 's');
      d.style.setProperty('--spin', Math.round((Math.random() * 2 - 1) * 1000) + 'deg');
      d.style.animationDelay = (Math.random() * 0.25).toFixed(2) + 's';
      frag.appendChild(d);
      setTimeout(() => d.remove(), (dur + 0.5) * 1000);
    }
    confettiLayer.appendChild(frag);
  }
  function floatText(text, xPct, yPct, cls) {
    if (!fxLayer) return;
    const el = document.createElement('div');
    el.className = 'float-text' + (cls ? ' ' + cls : '');
    el.textContent = text;
    el.style.left = clamp(xPct, 5, 95) + '%';
    el.style.top = clamp(yPct, 8, 92) + '%';
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
  function spawnParticles(xPct, yPct, count) {
    if (reducedMotion || !fxLayer) return;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      const star = Math.random() < 0.35;
      p.className = 'fx-particle' + (star ? ' is-star' : '');
      const dx = (Math.random() - 0.5) * 150;
      const dy = -40 - Math.random() * 90;
      const dur = 0.65 + Math.random() * 0.35;
      p.style.setProperty('--x', xPct + '%');
      p.style.setProperty('--y', yPct + '%');
      p.style.setProperty('--dx', dx.toFixed(0) + 'px');
      p.style.setProperty('--dy', dy.toFixed(0) + 'px');
      p.style.setProperty('--rot', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      p.style.setProperty('--dur', dur.toFixed(2) + 's');
      p.style.setProperty('--s', (12 + Math.random() * 8).toFixed(0) + 'px');
      if (!star) p.innerHTML = AK.icon('potato');
      fxLayer.appendChild(p);
      setTimeout(() => p.remove(), dur * 1000 + 90);
    }
  }
  function updateSoundButton() {
    if (!soundBtn || !G.state) return;
    const on = !!G.state.sound;
    soundBtn.innerHTML = AK.icon(on ? 'sound' : 'soundOff');
    soundBtn.classList.toggle('is-off', !on);
    soundBtn.setAttribute('aria-label', on ? 'Dźwięk włączony' : 'Dźwięk wyłączony');
    soundBtn.title = on ? 'Dźwięk: włączony' : 'Dźwięk: wyłączony';
  }
  function toggleSound(now) {
    G.state.sound = !G.state.sound;
    updateSoundButton();
    if (G.state.sound) { audioUnlocked = true; beep(620, 0.08, 'triangle', 0.045); }
    G.save(now);
  }

  /* ---------- Karta pięciolatki ---------- */
  function renderPlan(now) {
    const st = G.state;
    const total = D.PLANS.length;
    const plan = G.currentPlan();
    if (!plan) {
      setText(planCounter, total + ' / ' + total);
      setHtml(planBody, 'plan', '' +
        '<div class="plan-chapter"><span>Plan wieczny</span><span>Ukończono</span></div>' +
        '<h3 class="plan-title">Wszystkie pięciolatki wykonane!</h3>' +
        '<p class="plan-story">Partia jest z Ciebie dumna. Możesz dalej rozwijać zakłady, zdobywać sztandary, kolekcjonować osiągnięcia i rozpoczynać nowe kadencje — albo po prostu cieszyć się ziemniakami.</p>' +
        '<div class="plan-note">' + AK.icon('check') + '<span>Plan wieczny trwa. Nowe cele pojawią się w kolejnych pięciolatkach.</span></div>');
      return;
    }
    setText(planCounter, (st.planIndex + 1) + ' / ' + total);
    const prog = G.planProgress(plan);
    const rewards = [];
    if (plan.reward && plan.reward.talons) {
      rewards.push('<span class="reward-chip reward-chip--talon">' + AK.icon('talon') + '+' + plan.reward.talons + ' ' + plPlural(plan.reward.talons, 'Talon', 'Talony', 'Talonów') + '</span>');
    }
    if (plan.reward && plan.reward.potatoes) {
      rewards.push('<span class="reward-chip reward-chip--potato">' + AK.icon('potato') + '+' + G.fmt(plan.reward.potatoes) + '</span>');
    }
    const chapter = D.PLAN_CHAPTERS[plan.ch] || 'Pięciolatka';
    const pct = Math.round(prog.ratio * 100);
    const html = '' +
      '<div class="plan-chapter"><span>' + esc(chapter) + '</span><span>Krok ' + (st.planIndex + 1) + ' z ' + total + '</span></div>' +
      '<h3 class="plan-title">' + esc(plan.title) + '</h3>' +
      '<p class="plan-story">' + esc(plan.story) + '</p>' +
      '<div class="plan-goal">' +
        '<div class="plan-goal-head"><span class="plan-goal-ico">' + AK.icon(plan.icon) + '</span><span>' + esc(plan.goal.text) + '</span></div>' +
        '<div class="plan-goal-text">' + esc(prog.label) + '</div>' +
        '<div class="plan-progress"><div class="plan-bar' + (prog.done ? ' is-done' : '') + '"><span style="width:' + pct + '%"></span></div><b>' + pct + '%</b></div>' +
      '</div>' +
      (rewards.length ? '<div class="plan-rewards">' + rewards.join('') + '</div>' : '') +
      '<div class="plan-actions">' +
        (prog.done
          ? '<button class="btn btn--gold btn--wide btn--ready" type="button" data-claim-plan>' + AK.icon('check') + 'Odbierz nagrodę</button>'
          : '<button class="btn btn--outline btn--wide" type="button" disabled>' + AK.icon('clock') + 'Najpierw wykonaj zadanie</button>') +
      '</div>';
    setHtml(planBody, 'plan', html);
  }
  function celebratePlanCard() {
    if (!planCard) return;
    planCard.classList.remove('is-celebrating');
    void planCard.offsetWidth;
    planCard.classList.add('is-celebrating');
    setTimeout(() => planCard.classList.remove('is-celebrating'), 700);
  }

  /* ---------- Wskaźniki i pipsy regionów ---------- */
  function renderStats(now) {
    const st = G.state;
    setText(statCps, G.fmtRate(G.cps(now)));
    setText(statClick, '+' + fmtClick(G.clickValue(now)));
    setText(statBubbles, G.fmtFull(st.bubblesCollected));
    setText(statBanners, G.bannerCount() + '/' + D.REGIONS.length);
    setText(statRegions, G.unlockedRegionCount() + ' / ' + D.REGIONS.length);
    let pips = '';
    D.REGIONS.forEach((r, i) => {
      const rs = st.regions[r.id];
      const cls = 'region-pip' + (rs.unlocked ? ' is-unlocked' : '') + (rs.banner ? ' is-banner' : '');
      const style = rs.unlocked ? ' style="background:' + r.color + '"' : '';
      pips += '<div class="' + cls + '"' + style + ' title="' + esc(r.name) + (rs.banner ? ' — sztandar' : '') + '">' + roman(i + 1) + '</div>';
    });
    setHtml(regionPips, 'pips', pips);
  }

  /* ---------- Karta nowej kadencji ---------- */
  function renderPrestige(now) {
    const st = G.state;
    const gain = G.prestigeGain();
    const free = G.mandatesFree();
    const canPrestige = gain >= 1;
    const canOpen = canPrestige || free > 0;
    if (prestigeCard) prestigeCard.classList.toggle('is-ready', canPrestige);
    const next = G.prestigeNextThreshold();
    let title, desc;
    if (canPrestige) {
      title = 'Nowa kadencja gotowa!';
      desc = 'Otrzymasz ' + gain + ' ' + plPlural(gain, 'mandat', 'mandaty', 'mandatów') + '. Zakłady i regiony zostaną zresetowane, a talony, dekrety, konstytucja i osiągnięcia zostaną.';
    } else {
      title = 'Zbierz ' + G.fmt(next) + ' ziemniaków';
      desc = 'Masz ' + G.fmt(st.totalEarned) + ' z ' + G.fmt(next) + ' ziemniaków zebranych w tej kadencji.';
    }
    if (free > 0) desc += ' Wolne mandaty: ' + free + ' — wydaj je na poprawki konstytucji.';
    setText(prestigeTitle, title);
    setText(prestigeDesc, desc);
    setText(prestigeGain, '+' + gain);
    prestigeBtn.disabled = !canOpen;
    prestigeBtn.classList.toggle('btn--gold', canPrestige);
    setText(prestigeBtn, canPrestige ? 'Nowa kadencja' : (free > 0 ? 'Konstytucja i mandaty' : 'Nowa kadencja'));
  }

  /* ---------- Prawa kolumna: zakłady pracy ---------- */
  function renderBuildings(now) {
    const st = G.state;
    let html = '';
    let lockedShown = false;
    D.REGIONS.forEach((r, ri) => {
      const rs = st.regions[r.id];
      if (!rs.unlocked) {
        if (!lockedShown) {
          lockedShown = true;
          const bs = G.buildingsInRegion(r.id);
          const first = bs[0];
          html += '<div class="b-region-locked">' + AK.icon('lock') +
            '<div>Następny region: <b>' + esc(r.name) + '</b> — ' + esc(r.desc) +
            (r.unlock ? ' <span style="opacity:.8">(wymaga: ' + esc(r.unlock.text) + ')</span>' : '') + '</div></div>';
        }
        return;
      }
      const rc = G.regionCps(r.id, now);
      html += '<div class="b-region-head"><span>' + esc(r.name) + '</span><span>' + (rs.banner ? '★ sztandar · ' : '') + G.fmtRate(rc) + '</span></div>';
      G.buildingsInRegion(r.id).forEach(b => {
        if (!G.isVisibleBuilding(b)) return;
        const owned = st.buildings[b.id] || 0;
        if (!G.isUnlockedBuilding(b)) {
          const prev = G.prevBuilding(b);
          html += '<div class="b-locked">' + AK.icon('lock') +
            '<div>Wymaga <b>3 × ' + esc(prev.short) + '</b> (masz ' + (st.buildings[prev.id] || 0) + ')</div></div>';
          return;
        }
        const q = G.purchaseQuote(b);
        const affordable = q.amount > 0 && st.potatoes + 1e-9 >= q.cost;
        const out = G.buildingOutput(b);
        const per = b.baseCps * G.buildingMult(b);
        const comrade = G.comradeForBuilding(b.id);
        const u1 = !!st.upgrades[b.id + '_1'], u2 = !!st.upgrades[b.id + '_2'];
        const isNew = lastBought.id === b.id && now < lastBought.until;
        const amountLabel = q.amount > 0 ? 'Kup ×' + q.amount : 'Za drogo';
        html += '<div class="b-row' + (affordable ? ' is-affordable' : '') + (isNew ? ' is-new' : '') + '" data-row="' + b.id + '">' +
          '<div class="b-icon">' + AK.icon(b.icon) + '</div>' +
          '<div class="b-main">' +
            '<div class="b-title"><span class="b-name" title="' + esc(b.name) + '">' + esc(b.short) + '</span><span class="b-count">' + owned + '</span></div>' +
            '<div class="b-desc">' + esc(b.desc) + '</div>' +
            '<div class="b-meta">' +
              (owned > 0
                ? '<span>' + owned + ' × ' + G.fmt(per) + '/s = <b class="b-prod">' + G.fmt(out) + '/s</b></span>'
                : '<span><b>' + G.fmt(per) + '</b>/s za sztukę</span>') +
              (comrade ? '<span class="b-comrade">' + AK.icon('people') + esc(comrade.name) + '</span>' : '') +
              '<span class="b-upg-dots" title="Modernizacje zakładu"><i class="' + (u1 ? 'is-on' : '') + '"></i><i class="' + (u2 ? 'is-on' : '') + '"></i></span>' +
            '</div>' +
          '</div>' +
          '<button class="b-buy' + (affordable ? ' is-affordable' : '') + '" type="button" data-buy-building="' + b.id + '"' + (affordable ? '' : ' disabled') +
            ' aria-label="Kup: ' + esc(b.name) + '"><span class="b-amount">' + amountLabel + '</span>' +
            '<span class="b-cost">' + AK.icon('potato') + G.fmt(q.cost) + '</span></button>' +
        '</div>';
      });
    });
    setHtml(buildingList, 'buildings', html);
  }

  /* ---------- Dekrety i modernizacje ---------- */
  function upgradeGlobalCard(u) {
    const st = G.state;
    const owned = !!st.globalUpgrades[u.id];
    const afford = !owned && st.talons >= u.cost;
    const cls = 'upgrade-card ' + (owned ? 'is-owned' : (afford ? 'is-available is-affordable' : 'is-available'));
    return '<div class="' + cls + '">' +
      '<div class="upgrade-top"><div class="u-ico">' + AK.icon(u.icon) + '</div>' +
      '<div class="u-titles"><div class="u-name">' + esc(u.name) + '</div><div class="u-kind">Dekret ogólny</div></div></div>' +
      '<div class="u-desc">' + esc(u.desc) + '</div>' +
      '<div class="u-foot"><span class="u-effect">' + esc(u.effect) + '</span>' +
      (owned ? '<span class="u-lock-note">Wdrożony</span>'
        : '<button class="u-buy' + (afford ? ' is-affordable' : '') + '" type="button" data-buy-global="' + u.id + '"' + (afford ? '' : ' disabled') + '>' +
          AK.icon('talon') + u.cost + '</button>') +
      '</div>' + (owned ? '<span class="u-owned-stamp">WDROŻONY</span>' : '') + '</div>';
  }
  function upgradeBuildingCard(u) {
    const st = G.state;
    const b = G.building(u.buildingId);
    const state = G.buildingUpgradeState(u);
    const owned = state === 'owned', locked = state === 'locked';
    const afford = !owned && !locked && G.canAffordUpgrade(u);
    const cur = st.buildings[b.id] || 0;
    const cls = 'upgrade-card ' + (owned ? 'is-owned' : (locked ? 'is-locked' : (afford ? 'is-available is-affordable' : 'is-available')));
    const desc = locked ? 'Wymaga ' + u.unlockOwned + ' × ' + b.short + ' (masz ' + cur + '). ' + u.desc : u.desc;
    let foot;
    if (owned) foot = '<span class="u-lock-note">Wdrożone</span>';
    else if (locked) foot = '<span class="u-lock-note">' + AK.icon('lock') + ' Wymaga ' + u.unlockOwned + ' szt. (masz ' + cur + ')</span>';
    else foot = '<button class="u-buy' + (afford ? ' is-affordable' : '') + '" type="button" data-buy-upgrade="' + u.id + '"' + (afford ? '' : ' disabled') + '>' +
      AK.icon(u.currency === 'talons' ? 'talon' : 'potato') + G.fmt(u.cost) + '</button>';
    return '<div class="' + cls + '">' +
      '<div class="upgrade-top"><div class="u-ico">' + AK.icon(u.icon) + '</div>' +
      '<div class="u-titles"><div class="u-name">' + esc(u.name) + '</div><div class="u-kind">' + esc(b.short) + ' · ' + esc(u.kind) + '</div></div></div>' +
      '<div class="u-desc">' + esc(desc) + '</div>' +
      '<div class="u-foot"><span class="u-effect">' + esc(u.effect) + '</span>' + foot + '</div>' +
      (owned ? '<span class="u-owned-stamp">WDROŻONE</span>' : '') + '</div>';
  }
  function renderUpgrades(now) {
    const st = G.state;
    setHtml(globalUpgradesEl, 'globals', D.GLOBAL_UPGRADES.map(upgradeGlobalCard).join(''));
    const list = G.BUILDING_UPGRADES.filter(u => {
      const b = G.building(u.buildingId);
      if (!st.regions[b.region].unlocked) return false;
      const s = G.buildingUpgradeState(u);
      if (s !== 'locked') return true;
      return (st.buildings[b.id] || 0) >= 1;
    });
    function prio(u) {
      const s = G.buildingUpgradeState(u);
      if (s === 'owned') return 3;
      if (s === 'available') return G.canAffordUpgrade(u) ? 0 : 1;
      return 2;
    }
    list.sort((a, b) => {
      const pa = prio(a), pb = prio(b);
      if (pa !== pb) return pa - pb;
      return G.regionOrder(G.building(a.buildingId).region) - G.regionOrder(G.building(b.buildingId).region);
    });
    const LIMIT = 8;
    const shown = upgradeShowAll ? list : list.slice(0, LIMIT);
    let html = shown.map(upgradeBuildingCard).join('');
    if (list.length === 0) {
      html = '<div class="assign-empty" style="grid-column:1/-1">Modernizacje pojawią się, gdy zbudujesz pierwsze zakłady.</div>';
    } else if (list.length > LIMIT) {
      html += '<div class="u-more"><button class="mini-btn" type="button" data-toggle-upgrades>' +
        (upgradeShowAll ? 'Pokaż mniej' : 'Pokaż wszystkie (' + list.length + ')') + '</button></div>';
    }
    setHtml(buildingUpgradesEl, 'buildupgrades', html);
  }

  /* ---------- Kadry kierownicze ---------- */
  function renderKadry(now) {
    const st = G.state;
    let html = '';
    D.COMRADES.forEach(c => {
      const r = G.regionOf(c.region);
      const unlocked = G.hasComrade(c.id);
      const targetId = st.comrades[c.id];
      const b = targetId ? G.building(targetId) : null;
      if (!unlocked) {
        html += '<div class="comrade-card is-unassigned" style="opacity:.62">' +
          '<div class="comrade-avatar">' + AK.avatar(c.id) + '</div>' +
          '<div class="comrade-info">' +
            '<div class="comrade-name">' + esc(c.name) + '</div>' +
            '<div class="comrade-role">' + esc(c.role) + ' · ' + esc(r.name) + '</div>' +
            '<div class="comrade-quote">„' + esc(c.quote) + '”</div>' +
            '<div class="comrade-assign">' + AK.icon('lock') + '<span>Odblokuj region: ' + esc(r.name) + '</span></div>' +
            '<div class="comrade-actions"><span class="comrade-bonus">Premia +' + Math.round(c.bonus * 100) + '%</span></div>' +
          '</div></div>';
        return;
      }
      html += '<div class="comrade-card' + (b ? '' : ' is-unassigned') + '">' +
        '<div class="comrade-avatar">' + AK.avatar(c.id) + '</div>' +
        '<div class="comrade-info">' +
          '<div class="comrade-name">' + esc(c.name) + '</div>' +
          '<div class="comrade-role">' + esc(c.role) + ' · ' + esc(r.name) + '</div>' +
          '<div class="comrade-quote">„' + esc(c.quote) + '”</div>' +
          '<div class="comrade-assign">' + (b ? AK.icon(b.icon) + '<span>' + esc(b.name) + '</span>' : AK.icon('clock') + '<span>Nieprzydzielony — czeka na zakład</span>') + '</div>' +
          '<div class="comrade-actions">' +
            '<span class="comrade-bonus">Premia +' + Math.round(c.bonus * 100) + '%</span>' +
            '<button class="mini-btn' + (b ? '' : ' mini-btn--red') + '" type="button" data-comrade-assign="' + c.id + '">' + (b ? 'Zmień' : 'Przydziel') + '</button>' +
          '</div>' +
        '</div></div>';
    });
    setHtml(comradeList, 'kadry', html);
  }

  /* ---------- Mapa Polski Ludowej ---------- */
  function regionIcon(id) {
    return { mazowsze: 'field', wielkopolska: 'milk', slask: 'mine', pomorze: 'anchor', malopolska: 'cheese', orbita: 'rocket' }[id] || 'flag';
  }
  function renderMap(now) {
    const st = G.state;
    const selected = st.ui.selectedRegion;
    let nodes = '';
    D.REGIONS.forEach((r, i) => {
      const rs = st.regions[r.id];
      const cls = 'map-node' + (rs.unlocked ? ' is-unlocked' : ' is-locked') + (selected === r.id ? ' is-selected' : '') +
        (rs.banner ? ' is-banner' : '') + (r.id === 'orbita' ? ' is-orbita' : '');
      nodes += '<button class="' + cls + '" type="button" data-region-select="' + r.id + '" style="--mx:' + r.mapX + '%;--my:' + r.mapY + '%;--rc:' + r.color + '"' +
        ' aria-label="' + esc(r.name) + '" aria-pressed="' + (selected === r.id ? 'true' : 'false') + '">' +
        '<span class="map-node-dot"><span>' + roman(i + 1) + '</span></span>' +
        '<span class="map-node-label">' + esc(r.name) + '</span></button>';
    });
    const stage = '<div class="map-stage">' + AK.mapSvg() + nodes + '</div>' +
      '<div class="map-legend"><span><i style="background:#a51d24"></i>Region</span>' +
      '<span><i style="background:#f4c85a"></i>Wybrany</span><span>★ Sztandar</span></div>';
    setHtml(polandMap, 'map', stage);
    let list = '';
    D.REGIONS.forEach((r, i) => {
      const rs = st.regions[r.id];
      const isSel = selected === r.id;
      const cls = 'region-card' + (rs.unlocked ? ' is-unlocked' : ' is-locked') + (isSel ? ' is-selected' : '');
      let status = '';
      if (rs.unlocked) {
        const bp = G.regionBannerProgress(r);
        status += '<span class="region-tag">' + AK.icon('potato') + G.fmtRate(G.regionCps(r.id, now)) + '</span>';
        if (rs.banner) {
          status += '<span class="region-tag region-tag--banner">' + AK.icon('banner') + 'Sztandar</span>';
        } else {
          status += '<span class="region-tag">' + AK.icon('banner') + bp.min + '/' + bp.target + ' do sztandaru</span>';
        }
        if (G.comradeInRegion(r.id)) status += '<span class="region-tag">' + AK.icon('people') + 'Kadry</span>';
      } else {
        const up = G.regionUnlockProgress(r);
        status += '<span class="region-tag region-tag--locked">' + AK.icon('lock') + esc(r.unlock ? r.unlock.text : 'Zablokowany') + '</span>';
        if (r.unlock) status += '<span class="region-tag">' + (up.cur || 0) + ' / ' + (up.target || r.unlock.count) + '</span>';
      }
      list += '<button class="' + cls + '" type="button" data-region-select="' + r.id + '" style="--rc:' + r.color + '">' +
        '<span class="region-num">' + roman(i + 1) + '</span>' +
        '<div class="region-body">' +
          '<div class="region-name">' + esc(r.name) + ' <small>' + esc(r.capital) + '</small></div>' +
          '<div class="region-desc">' + esc(r.desc) + '</div>' +
          '<div class="region-status">' + status + '</div>' +
        '</div></button>';
    });
    setHtml(regionList, 'regions', list);
    setText(mapBannerCount, G.bannerCount() + ' / ' + D.REGIONS.length + ' ' + plPlural(D.REGIONS.length, 'sztandaru', 'sztandarów', 'sztandarów'));
  }
  function selectRegion(id) {
    const st = G.state;
    const r = G.regionOf(id);
    if (!r) return;
    st.ui.selectedRegion = id;
    const now = Date.now();
    renderMap(now);
    updateHud(now);
    if (!st.regions[id].unlocked) {
      const up = G.regionUnlockProgress(r);
      toast('Region <b>' + esc(r.name) + '</b> jest jeszcze zablokowany. Wymagane: ' + esc(up.text) + '.', 'warn', 'lock');
    } else {
      const c = G.comradeInRegion(id);
      const rc = G.regionCps(id, now);
      toast('<b>' + esc(r.name) + '</b> · ' + esc(r.capital) + ' · ' + G.fmtRate(rc) + (c ? ' · kadry: ' + esc(c.name) : ''), 'info', 'map');
    }
  }

  /* ---------- Kronika kadencji ---------- */
  function renderKronika(now) {
    const st = G.state;
    const boxes = [
      ['Ziemniaki łącznie', G.fmt(st.allTimeEarned)],
      ['W tej kadencji', G.fmt(st.totalEarned)],
      ['Produkcja', G.fmtRate(G.cps(now))],
      ['Kliknięcia', G.fmtFull(st.clicks)],
      ['Zrywy regionów', G.fmtFull(st.bubblesCollected)],
      ['Wydarzenia', G.fmtFull(st.eventsResolved)],
      ['Czyny społeczne', G.fmtFull(st.boostsUsed)],
      ['Modernizacje', G.fmtFull(st.runUpgrades)],
      ['Kadry', G.assignedCount() + ' / ' + D.COMRADES.filter(c => G.hasComrade(c.id)).length],
      ['Kadencje', roman(st.terms)],
      ['Pięciolatki', st.plansClaimed + ' / ' + D.PLANS.length],
      ['Talony zdobyte', G.fmt(st.totalTalonsEarned)],
      ['Rekord zrywu', fmtMult(1 + 0.05 * Math.min(20, st.bestCombo || 0))],
      ['Czas kadencji', G.fmtDuration((now - (st.termStart || now)) / 1000)]
    ];
    setHtml(statGrid, 'stats', boxes.map(b => '<div class="stat-box"><small>' + esc(b[0]) + '</small><b>' + esc(b[1]) + '</b></div>').join(''));

    let doneCount = 0;
    let achHtml = '';
    D.ACHIEVEMENTS.forEach(a => {
      const done = !!st.achievements[a.id];
      if (done) doneCount++;
      let prog = '';
      if (!done) {
        const cur = Math.min(G.achievementMetric(a), a.target);
        if (a.metric === 'allTime') prog = ' · ' + G.fmt(cur) + ' / ' + G.fmt(a.target);
        else if (a.metric === 'clicks' && a.target >= 1000) prog = ' · ' + G.fmtFull(cur) + ' / ' + G.fmtFull(a.target);
        else prog = ' · ' + cur + ' / ' + a.target;
      }
      achHtml += '<div class="ach-card' + (done ? '' : ' is-locked') + '" title="' + esc(a.desc) + '">' +
        '<div class="ach-ico">' + AK.icon(a.icon) + '</div>' +
        '<div class="ach-body"><div class="ach-name">' + esc(a.name) + '</div>' +
        '<div class="ach-desc">' + esc(a.desc) + prog + ' · +' + a.talons + ' ' + plPlural(a.talons, 'Talon', 'Talony', 'Talonów') + '</div></div></div>';
    });
    setHtml(achievementList, 'achievements', achHtml);
    setText(achCount, doneCount + ' / ' + D.ACHIEVEMENTS.length + ' ' + plPlural(D.ACHIEVEMENTS.length, 'osiągnięcie', 'osiągnięcia', 'osiągnięć'));

    const logHtml = st.log && st.log.length
      ? st.log.map(e => '<li><time>' + G.clock(e.t) + '</time><span>' + esc(e.text) + '</span></li>').join('')
      : '<li class="log-empty">Brak wieści. Gazetka zakładowa jeszcze nie doniosła.</li>';
    setHtml(logList, 'log', logHtml);
  }

  /* ---------- Karta Pracy i zadania ---------- */
  const RARITY_LABEL = { common: 'Zwykły', uncommon: 'Dobry', rare: 'Rzadki', legendary: 'Legendarny' };

  function passRewardInfo(def) {
    if (!def) return { icon: 'gift', label: '—' };
    switch (def.type) {
      case 'potatoes': return { icon: 'potato', label: '+' + def.seconds + ' s plonu' };
      case 'talons': return { icon: 'talon', label: '+' + def.amount + ' ' + plPlural(def.amount, 'Talon', 'Talony', 'Talonów') };
      case 'xp': return { icon: 'star', label: '+' + def.amount + ' PKT' };
      case 'boost': return { icon: 'hammer', label: '×' + String(def.mult).replace('.', ',') + ' · ' + def.seconds + ' s' };
      case 'crate': {
        const c = G.crateDef(def.crateId);
        return { icon: 'box', label: (c ? c.short : 'Skrzynka') + ' ×1' };
      }
      default: return { icon: 'gift', label: 'Nagroda' };
    }
  }

  function taskRewardChips(reward) {
    const chips = [];
    if (!reward) return '';
    if (reward.xp) chips.push('<span class="reward-chip reward-chip--xp">' + AK.icon('star') + '+' + reward.xp + ' PKT</span>');
    if (reward.talons) chips.push('<span class="reward-chip reward-chip--talon">' + AK.icon('talon') + '+' + reward.talons + ' ' + plPlural(reward.talons, 'Talon', 'Talony', 'Talonów') + '</span>');
    if (reward.potatoesSeconds) chips.push('<span class="reward-chip reward-chip--potato">' + AK.icon('potato') + '+' + reward.potatoesSeconds + ' s plonu</span>');
    if (reward.crateId) {
      const c = G.crateDef(reward.crateId);
      chips.push('<span class="reward-chip reward-chip--crate">' + AK.icon('box') + esc(c ? c.short : 'Skrzynka') + ' ×1</span>');
    }
    return chips.join('');
  }

  function passCellHtml(row, track, info, reached, premium) {
    const st = G.state;
    const claimed = !!(track === 'premium' ? st.pass.claimedPremium[row.tier] : st.pass.claimedFree[row.tier]);
    const locked = !reached || (track === 'premium' && !premium);
    const ready = !locked && !claimed;
    const cls = 'pass-reward pass-reward--' + track + (claimed ? ' is-claimed' : (ready ? ' is-ready' : (locked ? ' is-locked' : '')));
    const stateText = claimed ? 'Odebrane' : (track === 'premium' && !premium ? 'Karta Honorowa' : (!reached ? 'Zablokowane' : 'Odbierz'));
    return '<button class="' + cls + '" type="button" data-claim-pass="' + row.tier + '" data-track="' + track + '"' +
      (ready ? '' : ' disabled') + ' title="' + esc((track === 'premium' ? 'Tor honorowy' : 'Tor darmowy') + ' · poziom ' + row.tier + ': ' + info.label) + '">' +
      '<span class="pr-track">' + (track === 'premium' ? 'Honorowy' : 'Darmowy') + '</span>' +
      '<span class="pr-ico">' + AK.icon(info.icon) + '</span>' +
      '<span class="pr-label">' + esc(info.label) + '</span>' +
      '<span class="pr-state">' + stateText + '</span>' +
    '</button>';
  }

  function renderPass(now) {
    const st = G.state;
    if (!st || !st.pass) return;
    const tier = G.passTier();
    const max = G.passMaxTier();
    const per = G.passXpPerTier();
    const xpIn = G.passXpInTier();
    const premium = !!st.pass.premium;
    const ready = G.passReadyCount();
    const overall = Math.min(100, (tier >= max ? max * per : st.pass.xp) / (max * per) * 100);
    setText(passChip, 'Poziom ' + tier + ' / ' + max + (ready > 0 ? ' · ' + ready + ' do odbioru' : ''));

    const summaryHtml =
      '<div class="pass-summary' + (premium ? ' is-premium' : '') + '">' +
        '<div class="pass-level">' +
          '<div class="pass-season">Karta Pracy · Sezon ' + st.pass.season + ' <span id="passTimeLeft"></span></div>' +
          '<div class="pass-tierline"><b>Poziom ' + tier + '<span> / ' + max + '</span></b>' +
            '<span class="pass-xp">' + (tier >= max ? 'Maksymalny poziom!' : xpIn + ' / ' + per + ' PKT') + '</span></div>' +
          '<div class="pass-bar"><span style="width:' + overall.toFixed(1) + '%"></span></div>' +
        '</div>' +
        '<div class="pass-actions">' +
          (premium
            ? '<div class="pass-premium-badge">' + AK.icon('medal') + 'Karta Honorowa aktywna</div>'
            : '<button class="btn btn--gold" type="button" data-unlock-pass>' + AK.icon('medal') + 'Karta Honorowa · ' + G.passPremiumCost() + ' talonów</button>') +
          '<button class="btn btn--outline" type="button" data-claim-all-pass' + (ready > 0 ? '' : ' disabled') + '>' +
            AK.icon('gift') + 'Odbierz wszystko' + (ready > 0 ? ' (' + ready + ')' : '') + '</button>' +
        '</div>' +
      '</div>';
    setHtml(passSummary, 'passSummary', summaryHtml);

    let trackHtml = '';
    D.PASS_REWARDS.forEach(row => {
      const reached = row.tier <= tier;
      const cls = 'pass-tier' + (reached ? ' is-reached' : '') + (row.tier === tier ? ' is-current' : '') + (row.tier % 5 === 0 ? ' is-milestone' : '');
      trackHtml += '<div class="' + cls + '">' +
        '<div class="pass-tier-num"><span>Poz.</span><b>' + row.tier + '</b></div>' +
        passCellHtml(row, 'free', passRewardInfo(row.free), reached, premium) +
        passCellHtml(row, 'premium', passRewardInfo(row.premium), reached, premium) +
      '</div>';
    });
    const prevScroll = passTrack ? passTrack.scrollLeft : 0;
    const trackChanged = setHtml(passTrack, 'passTrack', trackHtml);
    if (trackChanged && passTrack) passTrack.scrollLeft = prevScroll;

    const daily = G.dailyTasks(now);
    const dailyHtml = daily.map(item => {
      const pct = Math.round(item.cur / item.target * 100);
      const cls = 'task-card' + (item.claimed ? ' is-claimed' : (item.done ? ' is-done' : ''));
      return '<div class="' + cls + '">' +
        '<div class="task-head"><span class="task-ico">' + AK.icon(item.def.icon) + '</span>' +
          '<div class="task-titles"><b>' + esc(item.def.name) + '</b><small>' + esc(item.def.desc) + '</small></div></div>' +
        '<div class="task-progress"><div class="task-bar"><span style="width:' + pct + '%"></span></div><span>' + item.cur + ' / ' + item.target + '</span></div>' +
        '<div class="task-foot"><div class="task-rewards">' + taskRewardChips(item.def.reward) + '</div>' +
          '<button class="mini-btn' + (item.claimable ? ' mini-btn--red' : '') + '" type="button" data-claim-daily="' + item.def.id + '"' + (item.claimable ? '' : ' disabled') + '>' +
            (item.claimed ? 'Odebrane' : 'Odbierz') + '</button></div>' +
      '</div>';
    }).join('');
    setHtml(dailyTasksEl, 'dailyTasks', dailyHtml);

    const bonus = G.dailyBonus(now);
    const bonusHtml = '<div class="daily-bonus' + (bonus.claimed ? ' is-claimed' : (bonus.claimable ? ' is-ready' : '')) + '">' +
      '<div class="db-copy">' + AK.icon('calendar') +
        '<div><b>Pieczęć dnia</b><small>Odbierz wszystkie ' + bonus.total + ' zadania dnia: +60 PKT i +1 Talon (' + bonus.claimedCount + '/' + bonus.total + ')</small></div></div>' +
      '<button class="btn btn--gold" type="button" data-claim-daily-bonus' + (bonus.claimable ? '' : ' disabled') + '>' +
        (bonus.claimed ? 'Pieczęć odebrana' : 'Odbierz pieczęć') + '</button>' +
    '</div>';
    setHtml(dailyBonusEl, 'dailyBonus', bonusHtml);

    const weekly = G.weeklyTasks(now);
    let weeklyHtml = '<div class="weekly-meta"><span>Nowy plan tygodniowy za <b id="weeklyTimeLeft"></b></span>' +
      '<span>' + weekly.filter(t => t.claimed).length + ' / ' + weekly.length + ' wykonanych</span></div>';
    weekly.forEach(item => {
      const pct = Math.round(item.cur / item.target * 100);
      const cls = 'task-card task-card--weekly' + (item.claimed ? ' is-claimed' : (item.done ? ' is-done' : ''));
      weeklyHtml += '<div class="' + cls + '">' +
        '<div class="task-head"><span class="task-ico">' + AK.icon(item.def.icon) + '</span>' +
          '<div class="task-titles"><b>' + esc(item.def.name) + '</b><small>' + esc(item.def.desc) + '</small></div></div>' +
        '<div class="task-progress"><div class="task-bar"><span style="width:' + pct + '%"></span></div><span>' + item.cur + ' / ' + item.target + '</span></div>' +
        '<div class="task-foot"><div class="task-rewards">' + taskRewardChips(item.def.reward) + '</div>' +
          '<button class="mini-btn' + (item.claimable ? ' mini-btn--red' : '') + '" type="button" data-claim-weekly="' + item.def.id + '"' + (item.claimable ? '' : ' disabled') + '>' +
            (item.claimed ? 'Odebrane' : 'Odbierz') + '</button></div>' +
      '</div>';
    });
    setHtml(weeklyTasksEl, 'weeklyTasks', weeklyHtml);
  }

  function updatePassClock(now) {
    const pEl = document.getElementById('passTimeLeft');
    if (pEl) setText(pEl, '· koniec za ' + G.fmtDuration(G.passTimeLeft(now) / 1000));
    const wEl = document.getElementById('weeklyTimeLeft');
    if (wEl) setText(wEl, G.fmtDuration(G.weeklyTimeLeft(now) / 1000));
  }

  function scrollPassToCurrent() {
    if (!passTrack) return;
    const cur = passTrack.querySelector('.pass-tier.is-current');
    if (cur) passTrack.scrollLeft = Math.max(0, cur.offsetLeft - passTrack.clientWidth / 2 + cur.offsetWidth / 2);
  }

  /* ---------- Sklep «Central»: skrzynki, szanse, pamiątki ---------- */
  function renderShop(now) {
    const st = G.state;
    if (!st) return;
    const stockTotal = D.CRATES.reduce((s, c) => s + (st.crates[c.id] || 0), 0);
    const relicCount = G.relicCount();
    setText(shopChip, 'Magazyn: ' + stockTotal + ' · Pamiątki: ' + relicCount + '/' + D.RELICS.length);

    const discounted = D.CRATES.filter(c => G.crateDiscount(c.id, now) > 0);
    const offerHtml = discounted.length
      ? '<div class="shop-offer">' + AK.icon('star') +
          '<div><b>Oferta dnia «Central»</b><span>' + discounted.map(c => esc(c.name)).join(', ') +
          ' dziś taniej o 25%! Promocja zmienia się codziennie.</span></div></div>'
      : '';
    setHtml(shopOffer, 'shopOffer', offerHtml);

    const cards = D.CRATES.map(def => {
      const cost = G.crateCost(def.id, now);
      const stock = st.crates[def.id] || 0;
      const afford = cost.currency === 'talons' ? st.talons >= cost.amount : st.potatoes + 1e-9 >= cost.amount;
      const odds = G.crateOdds(def.id);
      const oddsHtml = odds.map(o =>
        '<li class="odds-row odds-row--' + o.rarity + '" title="' + esc(RARITY_LABEL[o.rarity] || o.rarity) + '">' +
          '<span class="odds-dot"></span><span class="odds-name">' + esc(o.label) + '</span>' +
          '<span class="odds-pct">' + String(o.chance).replace('.', ',') + '%</span></li>').join('');
      const costIcon = cost.currency === 'talons' ? 'talon' : 'potato';
      const costShort = cost.currency === 'talons' ? cost.amount + ' ' + plPlural(cost.amount, 'Talon', 'Talony', 'Talonów') : G.fmt(cost.amount) + ' ziemniaków';
      const oldPrice = cost.discount > 0
        ? '<span class="crate-old">było ' + (cost.currency === 'talons' ? cost.base + ' T' : G.fmt(cost.base)) + '</span>'
        : '';
      const multi = Math.min(5, stock);
      return '<div class="crate-card" style="--crate-accent:' + def.accent + '">' +
        '<div class="crate-art">' +
          '<span class="crate-icon">' + AK.icon(def.icon) + '</span>' +
          '<span class="crate-stock">W magazynie: <b>' + stock + '</b></span>' +
          (cost.discount > 0 ? '<span class="crate-sale">−25%</span>' : '') +
        '</div>' +
        '<div class="crate-body">' +
          '<div class="crate-title"><h3>' + esc(def.name) + '</h3><span class="crate-tag">' + esc(def.tag) + '</span></div>' +
          '<p class="crate-desc">' + esc(def.desc) + '</p>' +
          '<div class="odds-head"><span>Możliwe wyniki</span><span>Szansa</span></div>' +
          '<ul class="crate-odds">' + oddsHtml + '</ul>' +
          '<div class="crate-buy-row">' +
            '<button class="btn btn--gold crate-buy" type="button" data-buy-crate="' + def.id + '"' + (afford ? '' : ' disabled') + '>' +
              AK.icon(costIcon) + '<span>Kup · ' + costShort + '</span>' + oldPrice + '</button>' +
          '</div>' +
          '<div class="crate-open-row">' +
            '<button class="mini-btn' + (stock > 0 ? ' mini-btn--red' : '') + '" type="button" data-open-crate="' + def.id + '" data-count="1"' + (stock > 0 ? '' : ' disabled') + '>' +
              AK.icon('box') + 'Otwórz ×1</button>' +
            (stock >= 2
              ? '<button class="mini-btn" type="button" data-open-crate="' + def.id + '" data-count="' + multi + '">Otwórz ×' + multi + '</button>'
              : '') +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
    setHtml(crateList, 'crateList', cards);

    const relicsHtml = D.RELICS.map(r => {
      const owned = !!st.relics[r.id];
      return '<div class="relic-card' + (owned ? ' is-owned' : ' is-locked') + '">' +
        '<div class="relic-ico">' + AK.icon(r.icon) + '</div>' +
        '<div class="relic-body"><b>' + esc(r.name) + '</b>' +
          '<small>' + esc(owned ? r.desc : 'Do zdobycia w skrzynkach') + '</small>' +
          '<span class="relic-bonus">' + esc(r.bonusText) + '</span></div>' +
        '<span class="relic-mark">' + AK.icon(owned ? 'check' : 'lock') + '</span>' +
      '</div>';
    }).join('');
    setHtml(relicList, 'relicList', relicsHtml);
  }

  function crateRevealFx(results) {
    if (!results || !results.length) return;
    const hasLegend = results.some(r => r.rarity === 'legendary');
    const hasRare = results.some(r => r.rarity === 'rare');
    if (hasLegend) {
      confetti(70);
      beep(660, 0.1, 'triangle', 0.05);
      setTimeout(() => beep(880, 0.12, 'triangle', 0.045), 90);
      setTimeout(() => beep(1160, 0.2, 'triangle', 0.04), 200);
    } else if (hasRare) {
      confetti(28);
      beep(700, 0.09, 'triangle', 0.045);
      setTimeout(() => beep(920, 0.13, 'triangle', 0.04), 75);
    } else {
      beep(520, 0.07, 'triangle', 0.04);
      setTimeout(() => beep(660, 0.09, 'triangle', 0.035), 60);
    }
  }

  function openCrateFromUI(id, count) {
    const res = G.openCrate(id, count || 1, Date.now());
    if (res && res.length) {
      openModal('crateResult', { crateId: id, results: res, count: res.length });
      crateRevealFx(res);
    }
  }

  function crateResultModalHtml(data) {
    const def = G.crateDef(data.crateId || '');
    const stock = G.state.crates[data.crateId] || 0;
    const cards = data.results.map((r, i) =>
      '<div class="loot-card loot-card--' + r.rarity + (r.duplicate ? ' is-dupe' : '') + '" style="animation-delay:' + (i * 0.08).toFixed(2) + 's">' +
        '<span class="loot-rarity">' + esc(RARITY_LABEL[r.rarity] || r.rarity) + '</span>' +
        '<span class="loot-ico">' + AK.icon(r.icon) + '</span>' +
        '<b class="loot-label">' + esc(r.label) + '</b>' +
        '<span class="loot-detail">' + esc(r.detail) + '</span>' +
      '</div>').join('');
    const count = data.results.length;
    return '' +
      '<div class="modal-kicker">Sklep «Central» · otwarcie skrzynki</div>' +
      '<h2 class="modal-title" id="modalTitle">' + esc(def ? def.name : 'Skrzynka') + '</h2>' +
      '<p class="modal-lead">' + (count > 1 ? 'Otwarto ' + count + ' skrzynek. Oto co przydzielił plan:' : 'Plan przydzielił Ci:') + '</p>' +
      '<div class="loot-grid loot-grid--' + Math.min(count, 5) + '">' + cards + '</div>' +
      '<p class="plan-note" style="margin-top:12px">' + AK.icon('box') +
        '<span>W magazynie zostało: <b>' + stock + '</b> × ' + esc(def ? def.name : 'Skrzynka') + '. Kolejne kupisz w zakładce Sklep.</span></p>' +
      '<div class="modal-actions">' +
        (stock >= 1 ? '<button class="btn btn--gold" type="button" data-action="open-again" data-crate="' + esc(data.crateId) + '" data-count="1">' + AK.icon('box') + 'Otwórz następną</button>' : '') +
        (stock >= 5 && count === 1 ? '<button class="btn" type="button" data-action="open-again" data-crate="' + esc(data.crateId) + '" data-count="5">Otwórz ×5</button>' : '') +
        '<button class="btn btn--outline" type="button" data-action="close">' + (stock >= 1 ? 'Wróć do sklepu' : 'Do sklepu') + '</button>' +
      '</div>';
  }

  /* ---------- HUD, scena, pasek akcji ---------- */
  function updateHud(now) {
    const st = G.state;
    if (!st) return;
    const cps = G.cps(now);
    const tm = G.timedMult(now);
    setText(hudPotatoes, G.fmt(st.potatoes));
    hudPotatoes.title = G.fmtFull(Math.floor(st.potatoes)) + ' ziemniaków';
    setText(hudCps, '+' + G.fmtRate(cps));
    hudCps.classList.toggle('is-boosted', tm > 1.001);
    hudCps.title = tm > 1.001 ? 'Produkcja z premią ' + fmtMult(tm) + ' (' + G.fmtRate(cps) + ')' : 'Produkcja na sekundę';
    setText(hudTalons, G.fmt(st.talons));
    setText(hudMandates, G.fmt(st.mandates));
    setText(hudMandatesFree, 'wolne: ' + G.fmt(G.mandatesFree()));
    setText(sceneTerm, 'Kadencja ' + roman(st.terms));
    const sel = G.regionOf(st.ui.selectedRegion);
    setText(sceneRegion, 'Region: ' + (sel ? sel.name : '—'));

    const boostActive = G.boostActive(now);
    const eb = G.extraBoost(now);
    if (boostActive || eb) {
      sceneStatus.hidden = false;
      const parts = [];
      let until = 0;
      if (boostActive) { parts.push('Czyn ×3'); until = Math.max(until, st.boost.activeUntil); }
      if (eb) { parts.push('Komitet ×' + String(eb.mult).replace('.', ',')); until = Math.max(until, eb.until); }
      const rem = Math.max(0, Math.ceil((until - now) / 1000));
      setText(sceneStatusText, parts.join(' · ') + ' · ' + rem + ' s');
    } else if (!sceneStatus.hidden) {
      sceneStatus.hidden = true;
    }

    const cv = G.clickValue(now);
    setText(clickYield, '+' + fmtClick(cv));
    setText(heroClick, '+' + fmtClick(cv));
    setText(comboMult, fmtMult(G.comboMult()));
    comboFill.style.width = Math.round(clamp(st.combo || 0, 0, 20) / 20 * 100) + '%';

    boostBtn.classList.toggle('is-active', boostActive);
    const cooling = !boostActive && now < st.boost.cooldownUntil;
    boostBtn.classList.toggle('is-cooling', cooling);
    boostBtn.disabled = cooling;
    boostBtn.setAttribute('aria-pressed', boostActive ? 'true' : 'false');
    if (boostActive) {
      const rem = Math.max(0, Math.ceil((st.boost.activeUntil - now) / 1000));
      setText(boostSub, 'Trwa · ' + rem + ' s');
      boostBtn.title = 'Czyn społeczny trwa jeszcze ' + rem + ' s.';
    } else if (cooling) {
      setText(boostSub, 'Gotowe za ' + G.fmtDuration((st.boost.cooldownUntil - now) / 1000));
      boostBtn.title = 'Brygada odpoczywa. Kolejny czyn społeczny będzie dostępny za ' + G.fmtDuration((st.boost.cooldownUntil - now) / 1000) + '.';
    } else {
      setText(boostSub, 'Gotowy do pracy');
      boostBtn.title = 'Czyn społeczny: natychmiastowy plon i produkcja ×3 na ' + Math.round(G.boostDuration() / 1000) + ' s.';
    }
    setText(boostPill, '×3');
  }

  /* ---------- Bańki zrywów na scenie ---------- */
  function updateBubblesDom(now) {
    const st = G.state;
    D.REGIONS.forEach(r => {
      const bs = st.bubbles[r.id];
      const ready = !!(st.regions[r.id].unlocked && bs && bs.status === 'ready');
      let el = bubbleEls[r.id];
      if (ready && !el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'bubble-btn';
        el.dataset.bubbleRegion = r.id;
        el.style.setProperty('--bx', r.sceneX + '%');
        el.style.setProperty('--by', r.sceneY + '%');
        el.innerHTML = '<span class="bubble-ico">' + AK.icon('zryw') + '</span><span class="bubble-tag">Zryw</span><span class="bubble-time">12</span>';
        el.setAttribute('aria-label', 'Odbierz zryw regionu ' + r.name);
        el.addEventListener('click', function (ev) {
          ev.stopPropagation();
          G.collectBubble(r.id, 'manual', Date.now());
        });
        sceneBubbles.appendChild(el);
        bubbleEls[r.id] = el;
      } else if (!ready && el) {
        el.remove();
        delete bubbleEls[r.id];
        el = null;
      }
      if (ready && el) {
        const auto = !!G.comradeInRegion(r.id) || (st.constitution.samozbior || 0) > 0;
        el.classList.toggle('is-auto', auto);
        const rem = Math.max(0, Math.ceil((bs.expiresAt - now) / 1000));
        const t = el.querySelector('.bubble-time');
        if (t) setText(t, rem + '');
      }
    });
  }

  /* ---------- Wydarzenia: telefon z komitetu ---------- */
  function hideEventDrawer() {
    eventDrawer.hidden = true;
    eventDrawer.innerHTML = '';
    eventTimerEl = null;
    eventTimerFill = null;
  }
  function renderEventDrawer(ce) {
    if (!ce) { hideEventDrawer(); return; }
    const def = ce.def;
    eventDrawer.hidden = false;
    eventDrawer.innerHTML =
      '<div class="event-head">' +
        '<button class="event-dismiss" type="button" data-event-dismiss aria-label="Odłóż telefon">×</button>' +
        AK.icon('phone') +
        '<span>Telefon z komitetu</span>' +
        '<span id="eventTimer" style="margin-right:18px">38 s</span>' +
      '</div>' +
      '<div class="event-timer-track"><span id="eventTimerFill"></span></div>' +
      '<div class="event-body">' +
        '<div class="event-ico">' + AK.icon(def.icon) + '</div>' +
        '<div class="event-copy">' +
          '<h3>' + esc(def.title) + '</h3>' +
          '<p>' + esc(def.text) + '</p>' +
          '<div class="event-options">' +
            def.options.map((o, i) => '<button class="event-opt" type="button" data-event-opt="' + i + '"><b>' + esc(o.label) + '</b><small>' + esc(o.hint) + '</small></button>').join('') +
          '</div>' +
        '</div>' +
      '</div>';
    eventTimerEl = eventDrawer.querySelector('#eventTimer');
    eventTimerFill = eventDrawer.querySelector('#eventTimerFill');
  }
  function updateEventTimer(now) {
    const ce = G.currentEvent;
    if (!ce) {
      if (!eventDrawer.hidden) hideEventDrawer();
      return;
    }
    const total = Math.max(1, ce.expiresAt - ce.startedAt);
    const remaining = Math.max(0, ce.expiresAt - now);
    if (eventTimerEl) setText(eventTimerEl, Math.ceil(remaining / 1000) + ' s');
    if (eventTimerFill) eventTimerFill.style.width = clamp(remaining / total * 100, 0, 100) + '%';
  }

  /* ---------- Landmarki, plakietki, gazetka ---------- */
  function updateLandmarks() {
    const st = G.state;
    $$('.landmark').forEach(el => {
      const id = el.dataset.region;
      if (!id) return;
      const on = !!(st.regions[id] && st.regions[id].unlocked);
      el.classList.toggle('is-unlocked', on);
    });
  }
  function popLandmark(id) {
    const el = document.querySelector('.landmark[data-region="' + id + '"]');
    if (!el) return;
    el.classList.remove('just-unlocked');
    el.classList.add('is-unlocked', 'just-unlocked');
    setTimeout(() => el.classList.remove('just-unlocked'), 1000);
  }
  function updateBadges(now) {
    const st = G.state;
    const avail = G.upgradesAvailableCount();
    navDekretyBadge.hidden = avail <= 0;
    navDekretyBadge.textContent = avail > 0 ? String(avail) : '';
    const ownedCount = D.GLOBAL_UPGRADES.filter(u => st.globalUpgrades[u.id]).length +
      G.BUILDING_UPGRADES.filter(u => st.upgrades[u.id]).length;
    setText(dekretyCount, ownedCount + ' ' + plPlural(ownedCount, 'ulepszenie', 'ulepszenia', 'ulepszeń'));
    const dailyReady = G.dailyTasks(now).filter(t => t.claimable).length + (G.dailyBonus(now).claimable ? 1 : 0);
    const weeklyReady = G.weeklyTasks(now).filter(t => t.claimable).length;
    const passReady = G.passReadyCount();
    const kartaTotal = passReady + dailyReady + weeklyReady;
    if (navKartaBadge) {
      navKartaBadge.hidden = kartaTotal <= 0;
      navKartaBadge.textContent = kartaTotal > 99 ? '99+' : String(kartaTotal);
    }
  }
  let lastTip = -1;
  function updateTip(now, force) {
    if (!force && now < nextTipAt) return;
    let i = Math.floor(Math.random() * D.TIPS.length);
    if (D.TIPS.length > 1 && i === lastTip) i = (i + 1) % D.TIPS.length;
    lastTip = i;
    setText(tipText, D.TIPS[i]);
    nextTipAt = now + 11000;
  }

  /* ---------- System modali ---------- */
  let modalOpen = false, modalKind = null, modalData = null, modalQueue = [], resetArmed = false;

  function helpModalHtml() {
    const steps = [
      ['Zbieraj ziemniaki', 'Klikaj ziemniaka na scenie. Seria szybkich kliknięć zwiększa Zryw aż do ×2, a każdy klik daje procent produkcji.'],
      ['Buduj zakłady', 'W prawej kolumnie (na telefonie: zakładka Zakłady) kupuj kolejne zakłady. Każdy z nich produkuje ziemniaki co sekundę, nawet gdy nie klikasz.'],
      ['Odbieraj zrywy', 'Złote bańki nad regionami dają 15 sekund produkcji regionu. Kliknij je, zanim znikną!'],
      ['Rozwijaj kadry', 'W zakładce Kadry przydziel towarzyszy do zakładów. Dają premię do produkcji i sami odbierają zrywy w swoim regionie.'],
      ['Wydawaj talony', 'Talony zdobywasz za pięciolatki, osiągnięcia i sztandary. Kupuj za nie dekrety ogólne oraz brygady specjalne do zakładów.'],
      ['Zdobywaj regiony i sztandary', 'Zakłady odblokowują się po zbudowaniu 3 poprzednich. Gdy wszystkie zakłady regionu mają poziom 10, zdobywasz sztandar: +10% produkcji i +2 Talony.'],
      ['Pięciolatki i nowa kadencja', 'Lewa kolumna prowadzi Cię przez pięciolatki. Nowa kadencja resetuje zakłady i regiony, ale daje mandaty na stałe poprawki do konstytucji.'],
      ['Karta Pracy i zadania', 'W zakładce Karta zdobywasz punkty pracy za każdą grę i odbierasz nagrody na 20 poziomach. Karta Honorowa odblokowuje tor premium, a zadania dnia i plan tygodniowy resetują się automatycznie.'],
      ['Sklep «Central» i skrzynki', 'W zakładce Sklep kupujesz skrzynki za ziemniaki lub talony. Szanse są jawne, a zdobyte pamiątki PRL-u dają trwałe premie do produkcji, kliknięcia i zrywów.'],
      ['Telefon z komitetu', 'Co jakiś czas pojawia się wydarzenie z dwoma wyborami. Telefon dzwoni tylko 38 sekund — zdecyduj szybko!']
    ];
    return '' +
      '<div class="modal-kicker">Instrukcja</div>' +
      '<h2 class="modal-title" id="modalTitle">Jak zostać bohaterem planu</h2>' +
      '<p class="modal-lead">Kierujesz <em>Polską Ludową</em> od jednego ziemniaka do orbity. Oto wszystko, co musisz wiedzieć, towarzyszu:</p>' +
      '<div class="help-grid">' +
        steps.map((s, i) => '<div class="help-step"><span class="help-num">' + (i + 1) + '</span><div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div></div>').join('') +
      '</div>' +
      '<div class="modal-section"><h3>Legenda ikon</h3>' +
        '<div class="help-legend">' +
          '<span>' + AK.icon('potato') + 'Ziemniaki</span>' +
          '<span>' + AK.icon('talon') + 'Talony</span>' +
          '<span>' + AK.icon('mandat') + 'Mandaty</span>' +
          '<span>' + AK.icon('zryw') + 'Zryw regionu</span>' +
          '<span>' + AK.icon('hammer') + 'Czyn ×3</span>' +
          '<span>' + AK.icon('banner') + 'Sztandar +10%</span>' +
          '<span>' + AK.icon('ticket') + 'Karta Pracy</span>' +
          '<span>' + AK.icon('box') + 'Skrzynki «Central»</span>' +
          '<span>' + AK.icon('phone') + 'Telefon z komitetu</span>' +
        '</div>' +
      '</div>' +
      '<div class="modal-actions"><button class="btn btn--gold" type="button" data-action="close" autofocus>Zrozumiałem, do pracy!</button></div>';
  }

  function settingsModalHtml() {
    const st = G.state;
    return '' +
      '<div class="modal-kicker">Ustawienia</div>' +
      '<h2 class="modal-title" id="modalTitle">Pokój radiowęzła</h2>' +
      '<p class="modal-lead">Gra zapisuje się automatycznie co 10 sekund w pamięci tej przeglądarki (oraz przy ukryciu lub zamknięciu karty). Możesz też zapisać lub wyczyścić postęp ręcznie.</p>' +
      '<div class="modal-section">' +
        '<div class="settings-row"><div><b>Dźwięk</b><div style="font-size:11px;color:var(--ink-soft)">Proste dźwięki radiowęzła przy kliknięciach i zakupach.</div></div>' +
          '<button class="mini-btn" type="button" data-action="toggle-sound">' + (st.sound ? 'Włączony' : 'Wyłączony') + '</button></div>' +
        '<div class="settings-row"><div><b>Zapis automatyczny</b><div style="font-size:11px;color:var(--ink-soft)">Ostatni zapis obejmuje: ' + G.fmt(st.potatoes) + ' ziemniaków, ' + G.fmt(st.talons) + ' talonów, kadencja ' + roman(st.terms) + '.</div></div>' +
          '<button class="mini-btn" type="button" data-action="save-now">Zapisz teraz</button></div>' +
        '<div class="settings-row"><div><b>Nowa gra</b><div style="font-size:11px;color:var(--ink-soft)">Usuwa cały postęp: zakłady, talony, osiągnięcia, konstytucję, pięciolatki, Kartę Pracy, skrzynki i pamiątki.</div></div>' +
          (resetArmed
            ? '<span style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end"><button class="mini-btn mini-btn--red" type="button" data-action="reset-confirm">Na pewno wyczyść</button><button class="mini-btn" type="button" data-action="reset-cancel">Anuluj</button></span>'
            : '<button class="mini-btn" type="button" data-action="reset-arm">Wyczyść zapis</button>') +
        '</div>' +
      '</div>' +
      '<div class="modal-actions"><button class="btn btn--dark" type="button" data-action="close" autofocus>Zamknij</button></div>';
  }

  function prestigeModalHtml() {
    const st = G.state;
    const gain = G.prestigeGain();
    const free = G.mandatesFree();
    const next = G.prestigeNextThreshold();
    const canPrestige = gain >= 1;
    const constCards = D.CONSTITUTION.map(c => {
      const lvl = G.constitutionLevel(c.id);
      const maxed = lvl >= c.max;
      const cost = G.constitutionCost(c);
      const afford = !maxed && free >= cost;
      const bars = [];
      for (let i = 0; i < c.max; i++) bars.push('<i class="' + (i < lvl ? 'is-on' : '') + '"></i>');
      return '<div class="const-card' + (maxed ? ' is-max' : '') + '">' +
        '<div class="const-ico">' + AK.icon(c.icon) + '</div>' +
        '<div class="const-body"><b>' + esc(c.name) + ' <span style="color:var(--red)">(' + lvl + '/' + c.max + ')</span></b>' +
        '<small>' + esc(c.desc) + '</small>' +
        '<span class="const-level">' + bars.join('') + '</span></div>' +
        '<div class="const-buy">' +
          (maxed ? '<span class="u-lock-note">MAX</span>'
            : '<button class="mini-btn' + (afford ? ' mini-btn--red' : '') + '" type="button" data-action="buy-constitution" data-id="' + c.id + '"' + (afford ? '' : ' disabled') + '>' +
              cost + ' ' + plPlural(cost, 'mandat', 'mandaty', 'mandatów') + '</button>') +
        '</div></div>';
    }).join('');
    const progressLine = canPrestige ? '' :
      '<p class="plan-note" style="margin-top:9px">' + AK.icon('clock') + '<span>Do następnego mandatu brakuje ' + G.fmt(Math.max(0, next - st.totalEarned)) + ' ziemniaków zebranych w tej kadencji (razem ' + G.fmt(st.totalEarned) + ' / ' + G.fmt(next) + ').</span></p>';
    return '' +
      '<div class="modal-kicker">Nowa kadencja i konstytucja</div>' +
      '<h2 class="modal-title" id="modalTitle">' + (canPrestige ? 'Czas na nową kadencję' : 'Konstytucja Polskiej Ludowej') + '</h2>' +
      '<p class="modal-lead">Nowa kadencja zeruje zakłady, modernizacje zakładów, regiony, zrywy i produkcję. <em>Zostają z Tobą</em>: talony, dekrety ogólne, konstytucja, osiągnięcia, pięciolatki oraz wszystkie zdobyte mandaty.</p>' +
      '<div class="prestige-summary">' +
        '<div class="ps-box"><small>Kadencja</small><b>' + roman(st.terms) + '</b></div>' +
        '<div class="ps-box ps-box--gain"><small>Nowe mandaty</small><b>+' + gain + '</b></div>' +
        '<div class="ps-box"><small>Wolne mandaty</small><b>' + free + '</b></div>' +
      '</div>' + progressLine +
      '<div class="modal-section"><h3>Poprawki do konstytucji (na stałe)</h3><div class="const-list">' + constCards + '</div></div>' +
      '<div class="modal-actions">' +
        '<button class="btn" type="button" data-action="do-prestige"' + (canPrestige ? '' : ' disabled') + '>' + AK.icon('mandat') + 'Rozpocznij nową kadencję (+' + gain + ')</button>' +
        '<button class="btn btn--outline" type="button" data-action="close">' + (canPrestige ? 'Jeszcze pomyślę' : 'Zamknij') + '</button>' +
      '</div>';
  }

  function assignModalHtml(comradeId) {
    const st = G.state;
    const c = G.comrade(comradeId);
    if (!c) return '<h2 class="modal-title" id="modalTitle">Brak towarzysza</h2><div class="modal-actions"><button class="btn" type="button" data-action="close">Zamknij</button></div>';
    const current = st.comrades[c.id];
    const options = [];
    D.REGIONS.forEach(r => {
      if (!st.regions[r.id].unlocked) return;
      G.buildingsInRegion(r.id).forEach(b => {
        if (G.isUnlockedBuilding(b) && (st.buildings[b.id] || 0) >= 1) options.push(b);
      });
    });
    options.sort((a, b) => G.buildingOutput(b) - G.buildingOutput(a));
    const grid = options.map(b => {
      const occupied = G.comradeForBuilding(b.id);
      const isCurrent = current === b.id;
      const blocked = occupied && occupied.id !== c.id;
      return '<button class="assign-option' + (isCurrent ? ' is-current' : '') + '" type="button" data-action="assign" data-comrade="' + c.id + '" data-building="' + b.id + '"' +
        (blocked ? ' disabled style="opacity:.55"' : '') +
        ' title="' + (blocked ? 'Zajęte przez ' + esc(occupied.name) : 'Przydziel do: ' + esc(b.name)) + '">' +
        '<span class="b-icon">' + AK.icon(b.icon) + '</span>' +
        '<span class="ao-body"><b>' + esc(b.short) + '</b><small>' + (st.buildings[b.id] || 0) + ' szt. · ' + G.fmt(G.buildingOutput(b)) + '/s' +
        (occupied ? ' · ' + esc(occupied.name) : '') + '</small></span></button>';
    }).join('');
    return '' +
      '<div class="modal-kicker">Kadry kierownicze</div>' +
      '<h2 class="modal-title" id="modalTitle">Przydziel towarzysza</h2>' +
      '<div class="assign-current">' +
        '<div class="comrade-avatar">' + AK.avatar(c.id) + '</div>' +
        '<div class="comrade-info"><div class="comrade-name">' + esc(c.name) + '</div>' +
        '<div class="comrade-role">' + esc(c.role) + ' · premia +' + Math.round(c.bonus * 100) + '%</div>' +
        '<div class="comrade-quote">„' + esc(c.quote) + '”</div></div>' +
      '</div>' +
      '<p class="modal-lead">Wybierz zakład, w którym towarzysz obejmie kierownictwo. Przydzielony towarzysz daje zakładowi premię do produkcji i automatycznie odbiera zrywy w swoim regionie.</p>' +
      '<div class="modal-section"><h3>Dostępne zakłady</h3>' +
        (options.length ? '<div class="assign-grid">' + grid + '</div>'
          : '<div class="assign-empty">Nie masz jeszcze żadnego zakładu. Najpierw zbuduj coś w Zakładach pracy!</div>') +
      '</div>' +
      '<div class="modal-actions">' +
        (current ? '<button class="btn btn--outline" type="button" data-action="unassign" data-comrade="' + c.id + '">Zwolnij z funkcji</button>' : '') +
        '<button class="btn btn--dark" type="button" data-action="close">Zamknij</button>' +
      '</div>';
  }

  function regionModalHtml(regionId) {
    const r = G.regionOf(regionId);
    if (!r) return '<h2 class="modal-title" id="modalTitle">Nowy region</h2><div class="modal-actions"><button class="btn" type="button" data-action="close">Zamknij</button></div>';
    const st = G.state;
    const newComrade = D.COMRADES.find(c => c.region === r.id);
    const buildings = G.buildingsInRegion(r.id);
    return '' +
      '<div class="modal-kicker">Nowy region odblokowany</div>' +
      '<h2 class="modal-title" id="modalTitle">' + esc(r.name) + '</h2>' +
      '<div class="region-unlock-art" style="--rc:' + r.color + '">' + AK.icon(regionIcon(r.id)) + '<div><small>Stolica: ' + esc(r.capital) + '</small><b>' + esc(r.name) + '</b></div></div>' +
      '<p class="modal-lead">' + esc(r.desc) + '</p>' +
      '<div class="modal-section"><h3>Co się otwiera</h3>' +
        '<div class="help-grid">' +
          '<div class="help-step"><span class="help-num">1</span><div><b>Nowe zakłady</b><span>' + buildings.map(b => esc(b.name)).join(' · ') + '</span></div></div>' +
          (newComrade ? '<div class="help-step"><span class="help-num">2</span><div><b>Nowa kadra</b><span>' + esc(newComrade.name) + ' — ' + esc(newComrade.role) + ' (+' + Math.round(newComrade.bonus * 100) + '% produkcji zakładu)</span></div></div>' : '') +
        '</div>' +
      '</div>' +
      '<p class="plan-note" style="margin-top:10px">' + AK.icon('info') + '<span>Kolejne zakłady odblokują się po zbudowaniu 3 poprzednich. Sztandar regionu zdobędziesz, gdy wszystkie jego zakłady osiągną poziom 10' + (st.regions[r.id].banner ? ' — już go masz!' : '') + '.</span></p>' +
      '<div class="modal-actions"><button class="btn btn--gold" type="button" data-action="close" autofocus>Do pracy!</button></div>';
  }

  function offlineModalHtml(o) {
    return '' +
      '<div class="modal-kicker">Raport nocnej brygady</div>' +
      '<h2 class="modal-title" id="modalTitle">Zakłady pracowały bez Ciebie</h2>' +
      '<p class="modal-lead">Towarzysze nie próżnowali, gdy Cię nie było. Nocna brygada zbierała plon z 50% wydajnością:</p>' +
      '<div class="offline-big"><small>Zebrane ziemniaki</small><b>+' + G.fmt(o.gain) + '</b></div>' +
      '<p class="modal-lead" style="text-align:center;font-size:12px;margin-top:8px">Nieobecność: ' + G.fmtDuration(o.seconds) + ' · produkcja bazowa: ' + G.fmtRate(o.cps) + '</p>' +
      '<div class="modal-actions"><button class="btn btn--gold" type="button" data-action="close" autofocus>Do pracy, towarzyszu!</button></div>';
  }

  function buildModalHtml(kind, data) {
    switch (kind) {
      case 'help': return helpModalHtml();
      case 'settings': return settingsModalHtml();
      case 'prestige': return prestigeModalHtml();
      case 'assign': return assignModalHtml(data);
      case 'region': return regionModalHtml(data);
      case 'offline': return offlineModalHtml(data);
      case 'crateResult': return crateResultModalHtml(data);
      default: return '';
    }
  }
  function showModalNow(kind, data) {
    modalKind = kind; modalData = data;
    modalContent.innerHTML = buildModalHtml(kind, data);
    modalBackdrop.hidden = false;
    modalOpen = true;
    const focusEl = modalContent.querySelector('[autofocus]') || modalBox.querySelector('.modal-close');
    if (focusEl) { try { focusEl.focus({ preventScroll: true }); } catch (e) { focusEl.focus(); } }
  }
  function openModal(kind, data) {
    if (modalOpen) { modalQueue.push({ kind: kind, data: data }); return; }
    showModalNow(kind, data);
  }
  function replaceModal() {
    if (!modalOpen || !modalKind) return;
    modalContent.innerHTML = buildModalHtml(modalKind, modalData);
    const focusEl = modalContent.querySelector('[autofocus]');
    if (focusEl) { try { focusEl.focus({ preventScroll: true }); } catch (e) { /* ignoruj */ } }
  }
  function closeModal() {
    if (!modalOpen) return;
    modalBackdrop.hidden = true;
    modalOpen = false; modalKind = null; modalData = null; resetArmed = false;
    modalContent.innerHTML = '';
    if (modalQueue.length) {
      const next = modalQueue.shift();
      setTimeout(() => { if (!modalOpen) showModalNow(next.kind, next.data); }, 190);
    }
  }

  function handleModalAction(action, btn) {
    const now = Date.now();
    switch (action) {
      case 'close': closeModal(); break;
      case 'buy-constitution':
        if (G.buyConstitution(btn.dataset.id, now)) {
          replaceModal();
          renderPrestige(now); updateBadges(now);
        }
        break;
      case 'do-prestige':
        if (G.doPrestige(now)) { /* zdarzenie 'prestige' zamyka modal i odświeża UI */ }
        break;
      case 'assign':
        if (G.assignComrade(btn.dataset.comrade, btn.dataset.building, now)) closeModal();
        break;
      case 'unassign':
        if (G.assignComrade(btn.dataset.comrade, null, now)) closeModal();
        break;
      case 'toggle-sound':
        toggleSound(now);
        if (modalKind === 'settings') replaceModal();
        break;
      case 'save-now':
        G.save(now);
        toast('Zapisano stan planu.', 'success', 'check');
        if (modalKind === 'settings') replaceModal();
        break;
      case 'reset-arm':
        resetArmed = true;
        if (modalKind === 'settings') replaceModal();
        break;
      case 'reset-cancel':
        resetArmed = false;
        if (modalKind === 'settings') replaceModal();
        break;
      case 'reset-confirm':
        resetArmed = false;
        G.reset(now);
        G.save(now);
        break;
      case 'open-again': {
        const crateId = btn.dataset.crate;
        const count = Number(btn.dataset.count) || 1;
        const res = G.openCrate(crateId, count, now);
        if (res && res.length) {
          modalKind = 'crateResult';
          modalData = { crateId: crateId, results: res, count: res.length };
          replaceModal();
          crateRevealFx(res);
        }
        break;
      }
    }
  }
  modalContent.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-action]');
    if (!btn || btn.disabled) return;
    e.preventDefault();
    handleModalAction(btn.dataset.action, btn);
  });
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', function (e) { if (e.target === modalBackdrop) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modalOpen) { closeModal(); return; }
      if (!eventDrawer.hidden && G.currentEvent) { G.dismissEvent(Date.now(), false); }
    }
  });

  /* ---------- Reakcje na zdarzenia silnika ---------- */
  function registerEngineListeners() {
    G.on(function (type, p) {
      const now = Date.now();
      switch (type) {
        case 'denied':
          toast(esc(p.message || 'Nie można tego teraz zrobić.'), 'warn', 'warning');
          beep(150, 0.12, 'square', 0.035);
          break;
        case 'bought':
          beep(520, 0.07, 'triangle', 0.045);
          setTimeout(() => beep(680, 0.08, 'triangle', 0.04), 55);
          lastBought = { id: p.building.id, until: now + 460 };
          renderBuildings(now); renderPlan(now); renderStats(now);
          break;
        case 'boughtUpgrade':
          toast('Wdrożono: <b>' + esc(p.def.name) + '</b> (' + esc(p.def.effect) + ')', 'success', 'check');
          beep(660, 0.09, 'triangle', 0.045);
          setTimeout(() => beep(880, 0.1, 'triangle', 0.04), 70);
          renderUpgrades(now); renderBuildings(now); renderPlan(now); renderStats(now);
          break;
        case 'assign':
          if (p.auto) {
            toast('Auto-przydział: <b>' + p.changed + '</b> ' + plPlural(p.changed, 'towarzysz objął', 'towarzyszy objęło', 'towarzyszy objęło') + ' zakłady.', 'success', 'people');
          } else if (p.comrade && p.building) {
            toast('<b>' + esc(p.comrade.name) + '</b> → ' + esc(p.building.short) + ' (+' + Math.round(p.comrade.bonus * 100) + '%)', 'success', 'people');
          } else if (p.comrade) {
            toast('<b>' + esc(p.comrade.name) + '</b> zwolniony z funkcji.', 'info', 'people');
          }
          beep(560, 0.07, 'triangle', 0.04);
          renderKadry(now); renderBuildings(now); renderMap(now);
          break;
        case 'bubbleCollected': {
          const r = p.region;
          floatText('+' + G.fmt(p.value), r.sceneX, r.sceneY, 'is-zryw' + (p.mode === 'auto' ? ' is-small' : ''));
          spawnParticles(r.sceneX, r.sceneY, p.mode === 'auto' ? 3 : 6);
          if (p.mode === 'manual') {
            beep(760, 0.09, 'triangle', 0.045);
            setTimeout(() => beep(980, 0.12, 'triangle', 0.04), 65);
          }
          renderPlan(now); renderStats(now);
          break;
        }
        case 'bubbleSpawned':
          beep(880, 0.06, 'sine', 0.022);
          break;
        case 'banner':
          toast('Sztandar regionu <b>' + esc(p.region.name) + '</b> zdobyty! +10% produkcji i +2 Talony.', 'success', 'banner');
          confetti(55);
          beep(660, 0.1, 'triangle', 0.05);
          setTimeout(() => beep(880, 0.12, 'triangle', 0.045), 90);
          setTimeout(() => beep(1100, 0.16, 'triangle', 0.04), 190);
          renderMap(now); renderBuildings(now); renderKronika(now);
          break;
        case 'achievement':
          toast('Osiągnięcie: <b>' + esc(p.achievement.name) + '</b> (+' + p.achievement.talons + ' ' + plPlural(p.achievement.talons, 'Talon', 'Talony', 'Talonów') + ')', 'success', 'trophy');
          confetti(28);
          beep(840, 0.09, 'triangle', 0.045);
          renderKronika(now); renderUpgrades(now);
          break;
        case 'regionUnlocked':
          toast('Nowy region odblokowany: <b>' + esc(p.region.name) + '</b>!', 'success', 'map');
          confetti(65);
          beep(600, 0.1, 'triangle', 0.05);
          setTimeout(() => beep(800, 0.11, 'triangle', 0.045), 95);
          setTimeout(() => beep(1000, 0.16, 'triangle', 0.04), 195);
          updateLandmarks();
          popLandmark(p.region.id);
          invalidateAll();
          renderPlan(now); renderStats(now); renderPrestige(now); renderBuildings(now);
          renderUpgrades(now); renderKadry(now); renderMap(now); renderKronika(now);
          updateBadges(now);
          openModal('region', p.region.id);
          break;
        case 'planClaimed':
          toast('Pięciolatka wykonana: <b>' + esc(p.plan.title) + '</b>!', 'success', 'scroll');
          confetti(45);
          beep(680, 0.09, 'triangle', 0.05);
          setTimeout(() => beep(900, 0.13, 'triangle', 0.045), 80);
          celebratePlanCard();
          break;
        case 'boughtConstitution':
          toast('Konstytucja znowelizowana: <b>' + esc(p.def.name) + '</b> — poziom ' + p.level + '.', 'success', 'mandat');
          beep(600, 0.08, 'triangle', 0.04);
          renderPrestige(now); renderStats(now);
          break;
        case 'prestige':
          toast('Kadencja <b>' + roman(p.terms) + '</b> rozpoczęta! Zdobyto ' + p.gain + ' ' + plPlural(p.gain, 'mandat', 'mandaty', 'mandatów') + '.', 'success', 'mandat');
          confetti(75);
          beep(600, 0.1, 'triangle', 0.05);
          setTimeout(() => beep(800, 0.12, 'triangle', 0.045), 90);
          setTimeout(() => beep(1050, 0.18, 'triangle', 0.04), 190);
          closeModal();
          hideEventDrawer();
          invalidateAll();
          renderAll(now);
          G.save(now);
          break;
        case 'boost':
          toast('Czyn społeczny! <b>+' + G.fmt(p.instant) + '</b> i produkcja ×3 na ' + Math.round(p.duration / 1000) + ' s.', 'success', 'hammer');
          confetti(24);
          beep(560, 0.09, 'triangle', 0.05);
          setTimeout(() => beep(840, 0.14, 'triangle', 0.045), 80);
          renderBuildings(now); renderPlan(now); renderStats(now); renderMap(now);
          break;
        case 'extraBoost':
          toast('Premia komitetu: produkcja <b>×' + String(p.mult).replace('.', ',') + '</b> na ' + p.seconds + ' s.', 'success', 'star');
          renderBuildings(now); renderPlan(now); renderStats(now); renderMap(now);
          break;
        case 'eventSpawn':
          renderEventDrawer(p.event);
          beep(720, 0.11, 'sine', 0.04);
          setTimeout(() => beep(560, 0.15, 'sine', 0.035), 150);
          break;
        case 'eventResolved':
          toast(p.result, 'info', p.def.icon);
          hideEventDrawer();
          beep(640, 0.09, 'triangle', 0.04);
          renderBuildings(now); renderPlan(now); renderStats(now); renderPrestige(now); renderUpgrades(now);
          break;
        case 'eventClosed':
          hideEventDrawer();
          break;
        case 'passTierUp':
          toast('Karta Pracy: nowy poziom <b>' + p.tier + '</b>! Odbierz nagrody w zakładce Karta.', 'success', 'ticket');
          beep(760, 0.09, 'triangle', 0.045);
          setTimeout(() => beep(980, 0.12, 'triangle', 0.04), 80);
          renderPass(now); updateBadges(now); renderPlan(now); renderStats(now);
          break;
        case 'passSeason':
          toast('Rozpoczął się nowy sezon Karty Pracy nr <b>' + p.season + '</b>.', 'info', 'ticket');
          renderPass(now); updateBadges(now); renderPlan(now);
          break;
        case 'passPremium':
          toast('Karta Honorowa odblokowana! Tor premium czeka na odbiór.', 'success', 'medal');
          confetti(45);
          beep(660, 0.1, 'triangle', 0.05);
          setTimeout(() => beep(860, 0.12, 'triangle', 0.045), 90);
          renderPass(now); renderUpgrades(now); renderKronika(now); updateBadges(now);
          break;
        case 'passClaim':
          if (p.bulk) {
            toast('Odebrano <b>' + p.count + '</b> ' + plPlural(p.count, 'nagrodę', 'nagrody', 'nagród') + ' z Karty Pracy.', 'success', 'gift');
            confetti(40);
            beep(700, 0.1, 'triangle', 0.05);
          } else {
            const txt = p.result ? p.result.text : 'nagroda';
            toast('Karta Pracy · poziom ' + p.tier + ': <b>' + esc(txt) + '</b>', 'success', p.result ? p.result.icon : 'gift');
            confetti(18);
            beep(620 + Math.min(300, p.tier * 12), 0.09, 'triangle', 0.045);
          }
          renderPass(now); renderPlan(now); renderStats(now); renderUpgrades(now); updateBadges(now);
          break;
        case 'dailyClaim':
          toast((p.bonus ? 'Pieczęć dnia: ' : 'Zadanie dnia: ') + '<b>' + esc(p.text || '') + '</b>', 'success', p.bonus ? 'calendar' : 'check');
          beep(640, 0.08, 'triangle', 0.045);
          if (p.bonus) confetti(26);
          renderPass(now); renderPlan(now); renderStats(now); updateBadges(now);
          break;
        case 'weeklyClaim':
          toast('Plan tygodniowy: <b>' + esc(p.text || '') + '</b>', 'success', 'check');
          confetti(22);
          beep(680, 0.09, 'triangle', 0.045);
          renderPass(now); renderPlan(now); renderStats(now); renderUpgrades(now); updateBadges(now);
          break;
        case 'crateBought':
          toast('Kupiono <b>' + esc(p.crate.name) + '</b> (w magazynie: ' + p.stock + '). Otwórz ją poniżej!', 'success', 'box');
          beep(520, 0.07, 'triangle', 0.045);
          setTimeout(() => beep(680, 0.08, 'triangle', 0.04), 55);
          renderShop(now); updateBadges(now);
          break;
        case 'crateOpened':
          renderShop(now); renderPass(now); renderPlan(now); renderStats(now); renderUpgrades(now); updateBadges(now);
          break;
        case 'relic':
          toast('Pamiątka PRL-u: <b>' + esc(p.relic.name) + '</b> — ' + esc(p.relic.bonusText) + '!', 'success', p.relic.icon);
          beep(720, 0.09, 'triangle', 0.045);
          setTimeout(() => beep(960, 0.13, 'triangle', 0.04), 80);
          renderShop(now); renderKronika(now); updateBadges(now);
          break;
        case 'reset':
          closeModal();
          hideEventDrawer();
          invalidateAll();
          renderAll(now);
          break;
      }
    });
  }

  /* ---------- Akcje użytkownika ---------- */
  function handleMascotClick(ev) {
    const now = Date.now();
    const val = G.click(now);
    const st = G.state;
    hintClicks++;
    if (hintClicks >= 3) sceneHint.classList.add('is-hidden');
    const rect = sceneWrap.getBoundingClientRect();
    let x = 50, y = 64;
    if (ev && (ev.clientX || ev.clientY)) {
      x = ((ev.clientX - rect.left) / rect.width) * 100;
      y = ((ev.clientY - rect.top) / rect.height) * 100;
    }
    x = clamp(x, 6, 94); y = clamp(y, 10, 90);
    const crit = (st.combo || 0) >= 20;
    floatText('+' + fmtClick(val), x, y, crit ? 'is-crit' : '');
    spawnParticles(x, y, crit ? 8 : 5);
    mascotBtn.classList.add('is-clicking');
    setTimeout(() => mascotBtn.classList.remove('is-clicking'), 110);
    beep(380 + Math.min(20, st.combo || 0) * 16, 0.055, 'triangle', 0.035);
    updateHud(now); renderPlan(now); renderStats(now); renderPrestige(now);
  }

  function bindStaticControls() {
    mascotBtn.addEventListener('click', handleMascotClick);
    boostBtn.addEventListener('click', function () {
      G.useBoost(Date.now());
      const now = Date.now();
      updateHud(now); renderStats(now); renderPlan(now);
    });
    helpBtn.addEventListener('click', function () { openModal('help'); });
    settingsBtn.addEventListener('click', function () { resetArmed = false; openModal('settings'); });
    soundBtn.addEventListener('click', function () {
      toggleSound(Date.now());
      if (modalKind === 'settings') replaceModal();
    });
    prestigeBtn.addEventListener('click', function () { openModal('prestige'); });
    autoAssignBtn.addEventListener('click', function () {
      G.autoAssign(Date.now());
      renderKadry(Date.now()); renderBuildings(Date.now()); renderMap(Date.now());
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', function () { setDesktopTab(btn.dataset.dtab); });
    });
    document.querySelectorAll('.mobile-nav button').forEach(btn => {
      btn.addEventListener('click', function () { setMobileView(btn.dataset.mview); });
    });
  }

  function setDesktopTab(tab) {
    body.dataset.desktopTab = tab;
    $$('.tab-btn').forEach(b => {
      const active = b.dataset.dtab === tab;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    $$('.tab-panels > .panel').forEach(p => p.classList.toggle('is-active', p.dataset.panel === tab));
  }
  function setMobileView(view) {
    body.dataset.mobileView = view;
    $$('.mobile-nav button').forEach(b => b.classList.toggle('is-active', b.dataset.mview === view));
    if (view === 'dekrety' || view === 'kadry' || view === 'karta' || view === 'sklep') setDesktopTab(view);
    else if (view === 'wiecej') setDesktopTab('mapa');
    if (view === 'karta') scrollPassToCurrent();
    if (window.matchMedia && window.matchMedia('(max-width:1100px)').matches) window.scrollTo(0, 0);
  }

  function bindDelegatedClicks() {
    document.addEventListener('click', function (e) {
      const target = e.target;
      if (!target || !target.closest) return;
      let el;

      if ((el = target.closest('[data-buy-building]'))) {
        G.buyBuilding(el.dataset.buyBuilding, Date.now());
        return;
      }
      if ((el = target.closest('[data-buy-upgrade]'))) {
        G.buyBuildingUpgrade(el.dataset.buyUpgrade, Date.now());
        return;
      }
      if ((el = target.closest('[data-buy-global]'))) {
        G.buyGlobalUpgrade(el.dataset.buyGlobal, Date.now());
        return;
      }
      if ((el = target.closest('[data-toggle-upgrades]'))) {
        upgradeShowAll = !upgradeShowAll;
        renderUpgrades(Date.now());
        return;
      }
      if ((el = target.closest('[data-buy]'))) {
        G.setBuyAmount(el.dataset.buy === 'max' ? 'max' : Number(el.dataset.buy));
        const now = Date.now();
        $$('.buy-toggle button').forEach(b => b.classList.toggle('is-active', b.dataset.buy === String(G.state.buyAmount)));
        renderBuildings(now);
        return;
      }
      if ((el = target.closest('[data-comrade-assign]'))) {
        openModal('assign', el.dataset.comradeAssign);
        return;
      }
      if ((el = target.closest('[data-region-select]'))) {
        selectRegion(el.dataset.regionSelect);
        return;
      }
      if ((el = target.closest('[data-claim-plan]'))) {
        const res = G.claimPlan(Date.now());
        if (res && res.ok) {
          const now = Date.now();
          renderPlan(now); renderStats(now); renderPrestige(now); renderUpgrades(now); updateBadges(now);
        }
        return;
      }
      if ((el = target.closest('[data-event-opt]'))) {
        e.preventDefault();
        G.chooseEvent(Number(el.dataset.eventOpt), Date.now());
        return;
      }
      if ((el = target.closest('[data-event-dismiss]'))) {
        e.preventDefault();
        G.dismissEvent(Date.now(), false);
        return;
      }
      if ((el = target.closest('[data-claim-pass]'))) {
        G.claimPassReward(Number(el.dataset.claimPass), el.dataset.track, Date.now());
        return;
      }
      if ((el = target.closest('[data-claim-all-pass]'))) {
        G.claimAllPass(Date.now());
        return;
      }
      if ((el = target.closest('[data-unlock-pass]'))) {
        G.unlockPassPremium(Date.now());
        return;
      }
      if ((el = target.closest('[data-buy-crate]'))) {
        G.buyCrate(el.dataset.buyCrate, Date.now());
        return;
      }
      if ((el = target.closest('[data-open-crate]'))) {
        openCrateFromUI(el.dataset.openCrate, Number(el.dataset.count) || 1);
        return;
      }
      if ((el = target.closest('[data-claim-daily]'))) {
        G.claimDailyTask(el.dataset.claimDaily, Date.now());
        return;
      }
      if ((el = target.closest('[data-claim-daily-bonus]'))) {
        G.claimDailyBonus(Date.now());
        return;
      }
      if ((el = target.closest('[data-claim-weekly]'))) {
        G.claimWeeklyTask(el.dataset.claimWeekly, Date.now());
        return;
      }
    });
  }

  /* ---------- Renderowanie całości i pętla ---------- */
  function updateBuyToggle() {
    const st = G.state;
    $$('.buy-toggle button').forEach(b => b.classList.toggle('is-active', b.dataset.buy === String(st.buyAmount)));
  }
  function renderAll(now) {
    updateSoundButton();
    updateLandmarks();
    updateBuyToggle();
    updateHud(now);
    updateBubblesDom(now);
    renderPlan(now);
    renderStats(now);
    renderPrestige(now);
    renderBuildings(now);
    renderUpgrades(now);
    renderKadry(now);
    renderPass(now);
    renderShop(now);
    updatePassClock(now);
    renderMap(now);
    renderKronika(now);
    updateBadges(now);
    updateTip(now, true);
    const ce = G.currentEvent;
    if (ce) renderEventDrawer(ce);
  }
  function refreshLoop(now) {
    updateHud(now);
    updateBubblesDom(now);
    updateEventTimer(now);
    renderPlan(now);
    renderStats(now);
    renderPrestige(now);
    renderBuildings(now);
    updatePassClock(now);
    if (now - lastMid > 220) {
      lastMid = now;
      renderUpgrades(now);
      renderKadry(now);
      renderMap(now);
    }
    if (now - lastSlow > 700) {
      lastSlow = now;
      renderPass(now);
      renderShop(now);
      updateBadges(now);
      updateTip(now);
      updateLandmarks();
    }
    if (now - lastKron > 900) {
      lastKron = now;
      renderKronika(now);
    }
  }
  function gameLoop() {
    const now = Date.now();
    G.tick(now);
    refreshLoop(now);
    if (now - lastSave > 10000) {
      lastSave = now;
      G.save(now);
    }
  }

  /* ---------- Start ---------- */
  function initStaticIcons() {
    $$('[data-icon]').forEach(el => { el.innerHTML = AK.icon(el.dataset.icon); });
  }
  function initGame() {
    initStaticIcons();
    const now = Date.now();
    const result = G.init(now);
    updateSoundButton();
    setDesktopTab(body.dataset.desktopTab || 'dekrety');
    const mv = body.dataset.mobileView || 'centrum';
    body.dataset.mobileView = mv;
    $$('.mobile-nav button').forEach(b => b.classList.toggle('is-active', b.dataset.mview === mv));
    bindStaticControls();
    bindDelegatedClicks();
    registerEngineListeners();
    renderAll(now);
    lastSave = now; lastMid = now; lastSlow = now; lastKron = now;
    gameLoop();
    setInterval(gameLoop, 100);

    window.addEventListener('beforeunload', function () { G.save(Date.now()); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) G.save(Date.now());
    });

    if (result.offline) {
      openModal('offline', result.offline);
    } else if (result.fresh) {
      toast('Witaj, towarzyszu! Kliknij ziemniaka i rozpocznij <b>pierwszą pięciolatkę</b>.', 'info', 'potato');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGame);
  else initGame();
})();
