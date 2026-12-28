// ---------------------------------------------------------------------------
// Kroniki Aetherii — HUD, pasek akcji, etykiety świata, minimapa, czat
// ---------------------------------------------------------------------------
import {
  CLASSES, SKILLS, TITLES, QUESTS, TIME_PRESETS, WEATHER_PRESETS, zoneAt, fmt, fmtTime, clamp,
} from '../data.js';
import {
  computeStats, countItem, questStatus, questReady, objectiveProgress, bestTitleName,
} from './state.js';
import { drawMapScene } from './mapview.js';
import { $, $$, esc, icon, refresh, toast } from './dom.js';

export function createUI(game) {
  const slotEls = new Map();
  let slotDefs = [];
  let lastHudSync = 0;
  let lastMini = 0;
  let lastZone = '';
  let lastTargetId = null;
  let lastTimeKey = '';
  let lastWeatherKey = '';
  let ping = 24;
  let onlineCount = 13;

  // =========================================================================
  // Pasek akcji
  // =========================================================================
  function getSlotDefs() {
    const s = game.state;
    if (!s) return [];
    const c = CLASSES[s.cls];
    const skills = SKILLS[s.cls] || [];
    const defs = [];
    defs.push({
      action: 'basic', cls: 'attack', key: 'LPM', icon: c.icon, name: c.basicName, color: c.color,
      tipTitle: c.basicName, tipMeta: ['Darmowe', 'Zasięg ' + c.base.range.toFixed(0) + ' m'],
      tipDesc: 'Podstawowy atak klasowy. Automatycznie powtarzany, gdy cel jest w zasięgu.',
    });
    skills.forEach((sk, i) => {
      const locked = s.level < sk.unlock;
      defs.push({
        action: `skill:${i}`, key: String(i + 1), icon: sk.icon, name: sk.name, color: sk.color,
        cost: sk.mp, locked, unlock: sk.unlock,
        tipTitle: sk.name,
        tipMeta: [`${sk.mp} many`, `${sk.cd} s`, locked ? `Poziom ${sk.unlock}` : 'Dostępna'],
        tipDesc: sk.desc || sk.short || '',
        tipLock: locked ? `Umiejętność odblokuje się na poziomie ${sk.unlock}.` : '',
      });
    });
    defs.push({
      action: 'potion:hp', key: '5', icon: 'flask-conical', name: 'Mikstura HP', color: '#e35555',
      tipTitle: 'Mikstura zdrowia', tipMeta: ['Klawisz 5'], tipDesc: 'Wypija najlepszą dostępną miksturę przywracającą zdrowie.',
    });
    defs.push({
      action: 'potion:mp', key: '6', icon: 'flask-round', name: 'Mikstura MP', color: '#4c8dff',
      tipTitle: 'Mikstura many', tipMeta: ['Klawisz 6'], tipDesc: 'Wypija najlepszą dostępną miksturę przywracającą manę.',
    });
    defs.push({ divider: true });
    defs.push({
      action: 'interact', key: 'F', icon: 'hand', name: 'Interakcja', color: '#a8f095',
      tipTitle: 'Interakcja', tipMeta: ['Klawisz F'], tipDesc: 'Rozmowa z NPC, zbieranie ziół, łowienie ryb lub oddanie zadania.',
    });
    return defs;
  }

  function slotHtml(def, mobile) {
    if (def.divider) return '<div class="slot-divider"></div>';
    const tip = mobile ? '' : `
      <div class="slot-tip">
        <strong>${esc(def.tipTitle)}</strong>
        <div class="tip-meta">${(def.tipMeta || []).map((m) => `<span>${esc(m)}</span>`).join('')}</div>
        <em>${esc(def.tipDesc)}</em>
        ${def.tipLock ? `<span class="tip-lock">${esc(def.tipLock)}</span>` : ''}
      </div>`;
    return `<button class="slot ${def.cls || ''}" data-action="${esc(def.action)}" style="--sc:${def.color}" type="button" aria-label="${esc(def.name)}">
      <span class="slot-key">${esc(def.key)}</span>
      <span class="slot-icon">${icon(def.icon)}</span>
      ${def.cost ? `<span class="slot-cost">${def.cost}</span>` : ''}
      <span class="slot-count hidden"></span>
      <span class="slot-cd"></span>
      ${def.locked ? `<span class="slot-lock">${icon('lock')}</span>` : ''}
      <span class="slot-name">${esc(def.name)}</span>
      ${tip}
    </button>`;
  }

  function buildActionBars() {
    slotEls.clear();
    slotDefs = getSlotDefs();
    const desktop = $('#action-bar');
    const mobile = $('#mobile-action-bar');
    if (desktop) desktop.innerHTML = slotDefs.map((d) => slotHtml(d, false)).join('');
    if (mobile) mobile.innerHTML = slotDefs.map((d) => slotHtml(d, true)).join('');
    for (const host of [desktop, mobile]) {
      if (!host) continue;
      for (const el of $$('.slot', host)) {
        const action = el.dataset.action;
        if (!slotEls.has(action)) slotEls.set(action, []);
        slotEls.get(action).push(el);
        el.addEventListener('click', (ev) => { ev.preventDefault(); game.onAction?.(action); });
      }
    }
    refresh(desktop);
    refresh(mobile);
  }

  // =========================================================================
  // Pasek postaci / cel / boss / świat
  // =========================================================================
  function refreshHud(game) {
    const s = game.state;
    if (!s) return;
    const c = CLASSES[s.cls];
    const stats = computeStats(s);
    const frame = $('#player-frame');
    if (frame) frame.style.setProperty('--cls', c.color);
    const emblem = $('#pf-emblem');
    if (emblem) emblem.innerHTML = icon(c.icon);
    refresh(emblem);
    const nameEl = $('#pf-name');
    if (nameEl) nameEl.textContent = s.nick;
    const titleEl = $('#pf-title');
    if (titleEl) titleEl.textContent = TITLES[s.activeTitle] || TITLES.nowicjusz;
    const lvl = $('#pf-level');
    if (lvl) lvl.textContent = String(s.level);
    setBar('#hp-bar-fill', '#hp-text', s.hp, stats.maxHp);
    setBar('#mp-bar-fill', '#mp-text', s.mp, stats.maxMp);
    const xpNeed = game.xpNeed || 1;
    setBar('#xp-bar-fill', '#xp-text', s.xp, xpNeed, ' / ');
    refreshQuestTracker();
    updateBuffs(stats);
  }

  function setBar(fillSel, textSel, value, max, sep = ' / ') {
    const f = $(fillSel), t = $(textSel);
    const pct = max > 0 ? clamp(value / max, 0, 1) * 100 : 0;
    if (f) f.style.width = `${pct.toFixed(1)}%`;
    if (t) t.textContent = `${fmt(Math.max(0, value))}${sep}${fmt(max)}`;
  }

  function updateBuffs(stats) {
    const host = $('#pf-buffs');
    if (!host || !game.state) return;
    const chips = [];
    if (game.buffs.warcry > 0) chips.push(`<span class="buff-chip good">${icon('shield')} Okrzyk ${Math.ceil(game.buffs.warcry)}s</span>`);
    if (game.buffs.slowT > 0) chips.push(`<span class="buff-chip bad">${icon('snowflake')} Spowolnienie ${Math.ceil(game.buffs.slowT)}s</span>`);
    const html = chips.join('');
    if (host.dataset.sig !== html) {
      host.dataset.sig = html;
      host.innerHTML = html;
      refresh(host);
    }
  }

  function refreshQuestTracker() {
    const host = $('#quest-tracker-list');
    const s = game.state;
    if (!host || !s) return;
    const active = [];
    for (const id of Object.keys(QUESTS)) {
      const st = s.quests[id];
      if (!st || st.status !== 'active') continue;
      active.push({ q: QUESTS[id], ready: questReady(s, id) });
    }
    active.sort((a, b) => Number(b.ready) - Number(a.ready));
    if (!active.length) {
      host.innerHTML = '<div class="qt-empty">Brak aktywnych zadań. Porozmawiaj z mieszkańcami Wilczej Polany.</div>';
      return;
    }
    host.innerHTML = active.map(({ q, ready }) => {
      const objs = q.objectives.map((o, i) => {
        const cur = objectiveProgress(s, q, o, i);
        const done = cur >= o.count;
        return `<div class="qt-obj ${done ? 'done' : ''}">${icon(done ? 'check' : 'circle-dot')}<span>${esc(o.label)}</span><b>${cur}/${o.count}</b></div>`;
      }).join('');
      const giver = game.entities?.npcs.find((n) => n.def.id === q.giver);
      const cta = ready
        ? `<div class="qt-cta">${icon('map-pin')} Wróć do: ${esc(giver?.def.name || q.giver)} — oddaj zadanie</div>`
        : '';
      return `<div class="qt-quest">
        <div class="qt-title"><span class="qt-cat ${q.category}">${q.category === 'main' ? 'Główny' : 'Poboczny'}</span><strong>${esc(q.title)}</strong></div>
        ${objs}${cta}
      </div>`;
    }).join('');
    refresh(host);
  }

  function updateTarget() {
    const s = game.state;
    const t = game.target;
    const frame = $('#target-frame');
    const bossBar = $('#boss-bar');
    const hud = $('#hud');
    if (!frame || !hud) return;
    if (!t || !t.alive || !s) {
      frame.classList.add('hidden');
      bossBar?.classList.add('hidden');
      hud.classList.remove('boss-active');
      lastTargetId = null;
      return;
    }
    frame.classList.remove('hidden');
    const isElite = !!t.def.elite;
    frame.classList.toggle('elite', isElite);
    const nameEl = $('#target-name');
    if (nameEl) nameEl.textContent = t.def.boss || isElite ? t.name : t.name;
    const lvlEl = $('#target-level');
    if (lvlEl) lvlEl.textContent = `Poz. ${t.level}${t.def.boss ? ' · Boss' : isElite ? ' · Elita' : ''}`;
    setBar('#target-hp-fill', '#target-hp-text', t.hp, t.maxHp);
    const em = $('#target-emblem');
    if (em && em.dataset.kind !== (t.def.boss ? 'boss' : t.def.stationary ? 'metin' : isElite ? 'elite' : 'enemy')) {
      em.dataset.kind = t.def.boss ? 'boss' : t.def.stationary ? 'metin' : isElite ? 'elite' : 'enemy';
      em.innerHTML = icon(t.def.boss ? 'crown' : t.def.stationary ? 'gem' : isElite ? 'shield-alert' : 'skull');
      refresh(em);
    }
    const status = $('#target-status');
    if (status) {
      const chips = [];
      if (t.stun > 0) chips.push(`<span class="buff-chip good">Ogłuszenie ${t.stun.toFixed(1)}s</span>`);
      if (t.slowT > 0) chips.push(`<span class="buff-chip">Spowolnienie</span>`);
      if (t.dots?.length) chips.push(`<span class="buff-chip bad">Trucizna</span>`);
      const html = chips.join('');
      if (status.dataset.sig !== html) { status.dataset.sig = html; status.innerHTML = html; }
    }
    if (t.def.boss) {
      bossBar?.classList.remove('hidden');
      hud.classList.add('boss-active');
      const bn = $('#boss-name'), bl = $('#boss-level');
      if (bn) bn.textContent = t.name;
      if (bl) bl.textContent = `Poz. ${t.level}`;
      setBar('#boss-hp-fill', '#boss-hp-text', t.hp, t.maxHp);
    } else {
      bossBar?.classList.add('hidden');
      hud.classList.remove('boss-active');
    }
  }

  function updateWorldStrip() {
    const s = game.state;
    if (!s) return;
    const p = game.player;
    const zone = zoneAt(p.x, p.z);
    if (zone.id !== lastZone) {
      lastZone = zone.id;
      const zn = $('#zone-name'), zs = $('#zone-sub');
      if (zn) zn.textContent = zone.name;
      if (zs) zs.textContent = zone.sub;
      const zchip = $('.zone-chip');
      if (zchip) zchip.style.setProperty('--zone-color', zone.color);
      const pin = $('#zone-pin');
      if (pin) pin.style.background = zone.color, pin.style.boxShadow = `0 0 12px ${zone.color}`;
      const mz = $('#minimap-zone'), mr = $('#minimap-rec');
      if (mz) mz.textContent = zone.name;
      if (mr) mr.textContent = zone.rec;
      game.onZoneChange?.(zone);
    }
    const tk = game.world.getTime();
    if (tk !== lastTimeKey) {
      lastTimeKey = tk;
      const tl = $('#time-label');
      if (tl) tl.textContent = TIME_PRESETS[tk]?.label || tk;
      const mi = $('#meta-time');
      if (mi) {
        const ic = mi.querySelector('svg, i');
        if (ic) { const tmp = document.createElement('span'); tmp.innerHTML = icon(TIME_PRESETS[tk]?.icon || 'sun'); ic.replaceWith(tmp.firstElementChild); refresh(mi); }
      }
    }
    const wk = game.world.getWeather();
    if (wk !== lastWeatherKey) {
      lastWeatherKey = wk;
      const wl = $('#weather-label');
      if (wl) wl.textContent = WEATHER_PRESETS[wk]?.label || wk;
      const mi = $('#meta-weather');
      if (mi) {
        const ic = mi.querySelector('svg, i');
        if (ic) { const tmp = document.createElement('span'); tmp.innerHTML = icon(WEATHER_PRESETS[wk]?.icon || 'cloud-sun'); ic.replaceWith(tmp.firstElementChild); refresh(mi); }
      }
    }
    const oc = $('#online-count');
    if (oc) oc.textContent = String(onlineCount);
    const pl = $('#ping-label');
    if (pl) pl.textContent = `${ping} ms`;
    const badge = $('#mode-badge');
    if (badge) badge.classList.toggle('hidden', !game.worldSettings.maintenance);
  }

  // =========================================================================
  // Minimapa
  // =========================================================================
  function getMapData() {
    const s = game.state;
    const ents = game.entities;
    const p = game.player;
    return {
      herbs: ents.herbs,
      fishSpots: ents.fishSpots,
      bots: ents.bots.map((b) => ({ nick: b.def.nick, x: b.x, z: b.z, online: b.online })),
      enemies: ents.enemies,
      npcs: ents.npcs.map((n) => ({ name: n.def.name, x: n.x, z: n.z })),
      target: game.target && game.target.alive ? game.target : null,
      player: s ? { x: p.x, z: p.z, facing: p.facing, nick: s.nick } : null,
    };
  }

  function updateMinimap(force = false) {
    const canvas = $('#minimap-canvas');
    if (!canvas || !game.mapCanvas) return;
    const now = performance.now();
    if (!force && now - lastMini < 110) return;
    lastMini = now;
    const ctx = canvas.getContext('2d');
    const view = { mode: 'mini', w: canvas.width, h: canvas.height, cx: game.player.x, cz: game.player.z, radius: 40 };
    drawMapScene(ctx, game.mapCanvas, view, getMapData());
    const coords = $('#minimap-coords');
    if (coords) coords.textContent = `${Math.round(game.player.x)}, ${Math.round(game.player.z)}`;
  }

  // =========================================================================
  // Etykiety świata
  // =========================================================================
  const hiddenLabel = (el) => { if (el.style.display !== 'none') el.style.display = 'none'; };

  function placeLabel(label, x, y, z, maxDist) {
    if (!label) return;
    const fx = game.fx;
    const p = fx.projectXYZ(x, y, z);
    const d = Math.hypot(x - game.player.x, z - game.player.z);
    if (!p.visible || p.x < -60 || p.x > window.innerWidth + 60 || p.y < -60 || p.y > window.innerHeight + 80 || d > maxDist) {
      hiddenLabel(label.el);
      return;
    }
    if (label.el.style.display === 'none') label.el.style.display = '';
    label.el.style.left = `${p.x.toFixed(1)}px`;
    label.el.style.top = `${p.y.toFixed(1)}px`;
    label.el.style.opacity = d > maxDist * 0.8 ? String(clamp(1 - (d - maxDist * 0.8) / (maxDist * 0.2), 0, 1)) : '';
  }

  function updateLabels() {
    if (!game.active || !game.state) return;
    const ents = game.entities;
    const s = game.state;
    const show = s.settings.labels;

    // NPC
    for (const n of ents.npcs) {
      if (!show) { hiddenLabel(n.label.el); continue; }
      let ready = false, avail = false;
      for (const qid of n.def.quests || []) {
        const st = questStatus(s, qid);
        if (st === 'ready') ready = true;
        if (st === 'available') avail = true;
      }
      n.label.el.classList.toggle('quest-ready', ready);
      const sub = ready ? 'Oddaj zadanie' : avail ? 'Nowe zadanie' : n.def.title;
      if (n.label.lastSub !== sub) { n.label.lastSub = sub; n.label.subEl.textContent = sub; }
      placeLabel(n.label, n.x, n.y + 2.45, n.z, 44);
    }

    // boty
    for (const b of ents.bots) {
      if (!show || !b.online) { hiddenLabel(b.label.el); continue; }
      placeLabel(b.label, b.x, b.y + 2.25, b.z, 36);
    }

    // przeciwnicy
    for (const e of ents.enemies) {
      const lbl = e.label;
      if (!lbl) continue;
      if (!show || !e.alive) { hiddenLabel(lbl.el); continue; }
      const dist = Math.hypot(e.x - game.player.x, e.z - game.player.z);
      const isTarget = game.target === e;
      const maxD = isTarget ? 70 : e.def.boss ? 46 : 34;
      if (dist > maxD) { hiddenLabel(lbl.el); continue; }
      if (e.def.boss && (isTarget || e.aggroed)) {
        if (lbl.el.style.display !== 'none') lbl.el.style.display = 'none';
        continue;
      }
      lbl.el.classList.toggle('targeted', isTarget);
      if (lbl.fillEl) lbl.fillEl.style.width = `${clamp(e.hp / e.maxHp, 0, 1) * 100}%`;
      if (lbl.lastHp !== Math.round(e.hp)) { lbl.lastHp = Math.round(e.hp); }
      placeLabel(lbl, e.x, e.y + e.height + 0.42, e.z, maxD);
    }
  }

  // =========================================================================
  // Pętla HUD
  // =========================================================================
  const tmpVec = { x: 0, y: 0, z: 0 };

  function updateHud(dt, time) {
    if (!game.state) return;
    updateTarget();
    updateBuffs();
    updateWorldStrip();
    updateLabels();
    updateMinimap();

    // pasek akcji
    const s = game.state;
    const skills = SKILLS[s.cls] || [];
    for (const [action, els] of slotEls) {
      for (const el of els) {
        const cdEl = el.querySelector('.slot-cd');
        const countEl = el.querySelector('.slot-count');
        if (action === 'basic') {
          const cd = game.basicCd;
          el.classList.toggle('cooling', cd > 0.05);
          if (cdEl) cdEl.textContent = cd > 0 ? cd.toFixed(1) : '';
          el.classList.toggle('locked', !game.target || !game.target.alive || game.target.def.stationary ? false : false);
        } else if (action.startsWith('skill:')) {
          const i = Number(action.split(':')[1]);
          const sk = skills[i];
          if (!sk) continue;
          const cd = game.cooldowns[i] || 0;
          const locked = s.level < sk.unlock;
          el.classList.toggle('locked', locked);
          el.classList.toggle('cooling', !locked && cd > 0.05);
          el.classList.toggle('unaffordable', !locked && s.mp < sk.mp);
          el.classList.toggle('active', sk.id === 'warcry' && game.buffs.warcry > 0);
          if (cdEl) cdEl.textContent = cd > 0 ? (cd >= 10 ? String(Math.ceil(cd)) : cd.toFixed(1)) : '';
          const costEl = el.querySelector('.slot-cost');
          if (costEl) costEl.textContent = sk.mp;
        } else if (action === 'potion:hp' || action === 'potion:mp') {
          const count = action === 'potion:hp'
            ? countItem(s, 'hp_small') + countItem(s, 'hp_large') + countItem(s, 'elixir')
            : countItem(s, 'mp_small') + countItem(s, 'mp_large') + countItem(s, 'elixir');
          if (countEl) {
            countEl.classList.remove('hidden');
            countEl.textContent = `×${count}`;
            countEl.classList.toggle('zero', count <= 0);
          }
          el.classList.toggle('unaffordable', count <= 0);
        } else if (action === 'interact') {
          const ready = !!game.interact;
          el.classList.toggle('ready', ready);
          el.classList.toggle('locked', !ready);
        }
      }
    }

    // podpowiedź interakcji
    const prompt = $('#interact-prompt');
    const label = $('#interact-label');
    if (prompt) {
      const showPrompt = game.active && game.interact && !game.modalOpen && !game.fishing?.active;
      prompt.classList.toggle('hidden', !showPrompt);
      if (showPrompt && label) label.textContent = game.interact.label;
    }

    // światła obrażeń
    updateVignette();
  }

  function updateVignette() {
    const vig = $('#damage-vignette');
    if (!vig || !game.state) return;
    const stat = computeStats(game.state);
    const low = game.state.hp > 0 && game.state.hp / stat.maxHp < 0.25;
    vig.classList.toggle('low', low);
  }

  function hurtFlash() {
    const vig = $('#damage-vignette');
    if (!vig) return;
    vig.classList.add('hurt');
    setTimeout(() => vig.classList.remove('hurt'), 130);
  }

  // =========================================================================
  // Czat
  // =========================================================================
  const chat = { messages: [], tab: 'global', unread: 0 };
  const CH_TAG = { global: 'Globalny', guild: 'Gildia', system: 'System' };

  function initChat() {
    const tabs = $('#chat-tabs');
    tabs?.addEventListener('click', (ev) => {
      const btn = ev.target.closest('button[data-chat-tab]');
      if (!btn) return;
      setChatTab(btn.dataset.chatTab);
    });
    const form = $('#chat-form');
    form?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      submitChat();
    });
    const close = $('#chat-close');
    close?.addEventListener('click', () => {
      document.body.classList.remove('chat-open');
      lastUnreadReset();
    });
    const mob = $('#btn-chat-mobile');
    mob?.addEventListener('click', () => {
      document.body.classList.toggle('chat-open');
      if (document.body.classList.contains('chat-open')) {
        chat.unread = 0; updateUnread(); $('#chat-input')?.focus();
      }
    });
    const input = $('#chat-input');
    input?.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { input.blur(); document.body.classList.remove('chat-open'); }
      ev.stopPropagation();
    });
    setChatTab('global');
    applyChatLock();
  }

  function lastUnreadReset() { chat.unread = 0; updateUnread(); }
  function updateUnread() {
    const el = $('#btn-chat-mobile');
    if (!el) return;
    el.classList.toggle('has-unread', chat.unread > 0);
  }

  function setChatTab(tab) {
    chat.tab = tab;
    for (const btn of $$('#chat-tabs button')) btn.classList.toggle('active', btn.dataset.chatTab === tab);
    const ch = $('#chat-channel-label');
    if (ch) {
      ch.textContent = `[${CH_TAG[tab]}]`;
      ch.classList.toggle('guild', tab === 'guild');
    }
    applyChatLock();
    renderChat();
    updateUnread();
  }

  function applyChatLock() {
    const input = $('#chat-input');
    const note = $('#chat-lock-note');
    const locked = !!game.worldSettings.chatLocked;
    if (note) note.classList.toggle('hidden', !locked);
    if (input) {
      const sys = chat.tab === 'system';
      input.disabled = locked || sys;
      input.placeholder = locked ? 'Czat zablokowany przez administratora…' : sys ? 'Kanał systemowy (tylko odczyt)' : 'Napisz wiadomość… (Enter)';
    }
  }

  function renderChat() {
    const host = $('#chat-messages');
    if (!host) return;
    const list = chat.messages.filter((m) => m.ch === chat.tab);
    host.innerHTML = list.map((m) => {
      const cls = [`chat-msg`, `ch-${m.ch}`, m.cls || ''].join(' ').trim();
      return `<div class="${cls}"><span class="ch-tag">${CH_TAG[m.ch] || ''}</span>${m.name ? `<span class="ch-name">${esc(m.name)}</span>` : ''}<span class="ch-text">${esc(m.text)}</span></div>`;
    }).join('');
    host.scrollTop = host.scrollHeight;
  }

  function addChat(msg) {
    const m = { ch: 'global', name: '', text: '', cls: '', ...msg };
    chat.messages.push(m);
    if (chat.messages.length > 90) chat.messages.splice(0, chat.messages.length - 90);
    if (m.ch === chat.tab) {
      renderChat();
    } else if (m.ch !== 'system') {
      chat.unread++;
      updateUnread();
    }
    if (m.ch === 'system' && chat.tab === 'system') renderChat();
  }

  function submitChat() {
    if (!game.state) return;
    if (game.worldSettings.chatLocked) {
      toast({ title: 'Czat zablokowany', sub: 'Administrator wyłączył czat globalny.', type: 'error', icon: 'lock' });
      return;
    }
    if (chat.tab === 'system') return;
    const input = $('#chat-input');
    const text = (input?.value || '').trim();
    if (!text) return;
    addChat({ ch: chat.tab, name: game.state.nick, text, cls: 'me' });
    if (input) input.value = '';
    game.sound?.ui?.();
    game.onPlayerChat?.(chat.tab, text);
  }

  function seedChat() {
    addChat({ ch: 'system', name: '', text: 'Witaj w Kronikach Aetherii! Świat czeka na twoją historię.' });
    addChat({ ch: 'system', name: '', text: 'Naciśnij Enter, aby otworzyć czat. F8 otwiera panel administratora (tylko Kuba).' });
  }

  function resetChatForNewGame() {
    chat.messages = [];
    chat.unread = 0;
    chat.tab = 'global';
    seedChat();
    setChatTab('global');
  }

  function noteBotsOnline() { /* rezerwa */ }

  function setMetaOnline(count) { onlineCount = count; }

  return {
    buildActionBars, refreshHud, refreshQuestTracker, updateHud, updateMinimap, updateTarget,
    hurtFlash, updateLabels, getMapData,
    initChat, addChat, resetChatForNewGame, setChatTab, applyChatLock, seedChat,
    setMetaOnline, setPing(v) { ping = v; },
    get chat() { return chat; },
  };
}
