// ELDORIA ONLINE — application shell, HUD, touch controls and panels.
import {
  CLASSES, GEAR, GEAR_SLOTS, POTIONS, QUEST_ITEMS, RARITY, SAVE_KEY, MAX_LEVEL, xpNeeded,
} from './data-core.js?v=20261228-1';
import { MAPS, NPCS, MAP_ORDER, MOBS, WORLD_CHAT } from './data-world.js?v=20261228-1';
import { QUESTS } from './data-quests.js?v=20261228-1';
import { GameAudio } from './audio.js?v=20261228-1';
import { Game } from './game.js?v=20261228-1';
import { getWorld } from './world.js?v=20261228-1';
import { renderGame } from './render.js?v=20261228-1';
import { renderPortrait } from './art-heroes.js?v=20261228-1';
import { icon } from './icons.js?v=20261228-1';
import { net, CHAT_CHANNELS } from './net.js?v=20261228-1';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const fmt = (n) => Math.round(n).toLocaleString('pl-PL');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmtTime = (sec) => { const s = Math.floor(sec); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return h ? `${h} godz. ${m} min` : `${m} min`; };

function statsLine(stats = {}) {
  const map = { atk: 'Atak', def: 'Obrona', hp: 'Życie', mana: 'Mana', crit: 'Kryt.' };
  return Object.entries(stats).map(([k, v]) => {
    if (k === 'crit') return `Kryt. +${Math.round(v * 100)}%`;
    if (k === 'atk' || k === 'def') return `${map[k] || k} +${Math.round(v * 10) / 10}`;
    return `${map[k] || k} +${Math.round(v)}`;
  }).join(' · ');
}

// Fill declarative icon slots.
function hydrateIcons(root = document) {
  $$('[data-i]', root).forEach((el) => {
    if (el.dataset.iReady) return;
    el.innerHTML = icon(el.dataset.i);
    const svg = el.querySelector('svg');
    if (svg && el.classList.contains('ico') === false && el.children.length === 1 && el.dataset.raw !== '1') {
      // keep wrapper styling where present; plain data-i spans act as .ico
      el.classList.add('ico');
    }
    el.dataset.iReady = '1';
  });
}

// ══════════════════════════════════════════════════════════════
// state
// ══════════════════════════════════════════════════════════════
const audio = new GameAudio();
const state = {
  screen: 'landing',
  selectedClass: 'warrior',
  modal: null,
  modalData: null,
  modalLocked: false,
  shopMsg: '',
  adminMsg: '',
  hudBuilt: false,
  questDirty: true,
  targetMob: null,
  saveDirtyAt: 0,
  lastSaveAt: 0,
  lastMiniAt: 0,
  lastMarkerAt: 0,
  lastTrackerAt: 0,
  quality: 1,
  perfAcc: 0,
  perfFrames: 0,
  lastChatAt: 0,
  chatIdx: 0,
  bannerTimer: 0,
  accountMode: 'login',
  accountDraftName: '',
  accountMsg: '',
  accountBusy: false,
  cloudStatus: 'idle',
  social: { tab: 'rank', metric: 'level', channel: 'swiat', msg: '', error: '', loading: false },
  unreadChat: 0,
  cloudConflictNotified: false,
  cloudSavedAt: 0,
  socialPulseAt: 0,
  remotePlayers: new Map(),
  keys: new Set(),
  joyPointer: null,
  attackPointer: null,
  canvasW: 1280,
  canvasH: 720,
  dpr: 1,
  viewW: 1280,
  viewH: 720,
};

let game = null;
let canvas, ctx;
let pfPortraitCanvas, miniCanvas, landingPortraitCanvas;
let hudEls = null;

// ══════════════════════════════════════════════════════════════
// portraits — painted once per class/size instead of being cleared and
// redrawn in the animation loop (which looked like flicker on phones)
// ══════════════════════════════════════════════════════════════
function paintPortrait(cv, kind, key, force = false) {
  if (!cv) return;
  const rect = cv.getBoundingClientRect();
  const cssW = rect.width || cv.clientWidth || 0;
  const cssH = rect.height || cv.clientHeight || 0;
  // Hidden canvases (e.g. minimap/portrait behind a modal) are painted when shown.
  if (cssW < 2 || cssH < 2) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const pw = Math.max(1, Math.round(cssW * dpr));
  const ph = Math.max(1, Math.round(cssH * dpr));
  const sig = `${kind}|${key}|${pw}x${ph}`;
  if (!force && cv.dataset.portraitSig === sig) return;
  cv.dataset.portraitSig = sig;
  if (cv.width !== pw) cv.width = pw;
  if (cv.height !== ph) cv.height = ph;
  renderPortrait(cv, kind, key, 0.35);
}

function refreshPortraits() {
  if (state.screen === 'landing' && landingPortraitCanvas) {
    paintPortrait(landingPortraitCanvas, 'hero', state.selectedClass);
  }
  if (state.screen === 'game' && pfPortraitCanvas && game?.player) {
    paintPortrait(pfPortraitCanvas, 'hero', game.player.cls);
  }
  if (state.modal === 'npc') {
    const cvs = $('#npcPortrait');
    const npc = NPCS[state.modalData?.npcId];
    if (cvs && npc) paintPortrait(cvs, 'npc', npc.look);
  }
}

function cacheHudEls() {
  hudEls = {
    hp: $('#pfHp'), hpText: $('#pfHpText'), mana: $('#pfMana'), manaText: $('#pfManaText'),
    xp: $('#pfXp'), lvl: $('#pfLvl'), gold: $('#pfGold'), title: $('#pfTitle'),
    hpPot: $('#cntHpPot'), mpPot: $('#cntMpPot'), hpBtn: $('#btnPotionHp'), mpBtn: $('#btnPotionMp'),
    tf: $('#targetFrame'), tfName: $('#tfName'), tfLvl: $('#tfLvl'), tfHp: $('#tfHp'), tfSub: $('#tfSub'),
    coords: $('#miniCoords'), badge: $('#questBadge'), questTracker: $('#questTracker'),
  };
}

// ══════════════════════════════════════════════════════════════
// save / load
// ══════════════════════════════════════════════════════════════
function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !data.player || !CLASSES[data.player.cls]) return null;
    return data;
  } catch { return null; }
}
function writeSave(silent = true) {
  if (!game || !game.player || game.player.dead) return false;
  try {
    const data = game.serialize();
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    state.lastSaveAt = performance.now();
    if (net.account) net.queueSave(data);
    if (!silent) toast('Postęp zapisany.', 'info');
    return true;
  } catch { return false; }
}

// ══════════════════════════════════════════════════════════════
// landing
// ══════════════════════════════════════════════════════════════
function buildLanding() {
  $('#brandMark').innerHTML = icon('warrior');
  buildClassPicker();
  buildRegionsStrip();
  selectClass(state.selectedClass);
  hydrateIcons();
  refreshLandingMeta();

  $('#btnStart').addEventListener('click', () => {
    audio.init(); audio.click();
    startNewGame();
  });
  $('#btnContinue').addEventListener('click', () => {
    audio.init(); audio.click();
    continueGame();
  });
  $('#btnLandingSound').addEventListener('click', () => {
    audio.init(); toggleSound();
  });
  $('#btnHowTo').addEventListener('click', () => { audio.init(); openHelp('landing'); });
  const accBtn = $('#btnAccount');
  if (accBtn) accBtn.addEventListener('click', () => { audio.init(); audio.click(); openAccount(); });
  $('#heroName').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); audio.init(); startNewGame(); } });
  updateSoundButtons();
  updateAccountUi();
}

function buildClassPicker() {
  const wrap = $('#classPicker');
  wrap.innerHTML = Object.values(CLASSES).map(c => `
    <button class="class-card${c.id === state.selectedClass ? ' selected' : ''}" data-cls="${c.id}">
      <span class="cc-ico">${icon(c.id)}</span>
      <span><span class="cc-name">${esc(c.name)}</span><span class="cc-role">${esc(c.role)}</span></span>
      <span class="cc-check">${icon('check')}</span>
    </button>`).join('');
  $$('.class-card', wrap).forEach(btn => btn.addEventListener('click', () => {
    audio.init(); audio.click(); selectClass(btn.dataset.cls);
  }));
}

function selectClass(clsId) {
  state.selectedClass = clsId;
  const c = CLASSES[clsId];
  $$('.class-card').forEach(b => b.classList.toggle('selected', b.dataset.cls === clsId));
  $('#classRole').textContent = c.role;
  $('#className').textContent = c.name;
  $('#classTag').textContent = `„${c.tagline}”`;
  $('#classDesc').textContent = c.desc;
  const st = c.base;
  $('#classStats').innerHTML = `
    <div class="cstat"><b>${st.hp}</b><span>Życie</span></div>
    <div class="cstat"><b>${st.mana}</b><span>Mana</span></div>
    <div class="cstat"><b>${st.atk}</b><span>Atak</span></div>
    <div class="cstat"><b>${st.def}</b><span>Obrona</span></div>
    <div class="cstat"><b>${Math.round(st.crit * 100)}%</b><span>Kryt.</span></div>`;
  $('#classAbilities').innerHTML = c.abilities.map(a => `
    <div class="cab"><span class="cab-ico">${icon(a.icon)}</span><span><b>${esc(a.name)}</b> — ${esc(a.desc.split('.')[0])}.</span><small>Poz. ${a.lvl} · ${a.mana} many</small></div>`).join('');
  landingPortraitCanvas = $('#classPortrait');
  paintPortrait(landingPortraitCanvas, 'hero', state.selectedClass);
}

function buildRegionsStrip() {
  $('#regionsStrip').innerHTML = MAP_ORDER.map(id => {
    const m = MAPS[id];
    return `<span class="region-chip"><span class="rc-dot" style="background:${m.accent}"></span>${esc(m.name)} <small>${m.level[0]}–${m.level[1]}</small></span>`;
  }).join('');
}

function refreshLandingMeta() {
  const save = readSave();
  const best = $('#metaBest'), cont = $('#btnContinue');
  if (save) {
    const cls = CLASSES[save.player.cls];
    const map = MAPS[save.map] || MAPS.meadow;
    best.textContent = `Zapis: ${save.player.name} · ${cls.name} · poz. ${save.player.level} · ${map.name}`;
    cont.hidden = false;
    const nm = $('#heroName');
    if (nm && !nm.value) nm.placeholder = save.player.name;
  } else {
    best.textContent = 'Nowa przygoda czeka · 3 klasy · 4 krainy · 17 questów';
    cont.hidden = true;
  }
}

function updateAccountUi() {
  const acc = net.account;
  const label = $('#accountLabel');
  if (label) label.textContent = acc ? acc.name : 'Zaloguj się';
  const btn = $('#btnAccount');
  if (btn) btn.classList.toggle('on', !!acc);
  const cloud = $('#metaCloud'), txt = $('#metaCloudText');
  if (cloud && txt) {
    cloud.classList.toggle('online', !!acc);
    if (acc) {
      const status = net.connected ? 'czat na żywo' : net.streamState === 'connecting' ? 'łączenie…' : 'offline';
      const cloud = state.cloudStatus === 'saving' ? 'zapisuję…' : state.cloudStatus === 'error' ? 'błąd zapisu' : state.cloudStatus === 'saved' ? 'zapisano' : 'gotowa';
      txt.textContent = `Konto: ${acc.name} · chmura: ${cloud} · ${status}`;
    } else {
      txt.textContent = 'Tryb gościa — zapis lokalny. Zaloguj się, by trafić do rankingu i czatu.';
    }
  }
  updateOnlineBadge();
}

function updateOnlineBadge() {
  const n = net.presence?.online || 0;
  const el = $('#onlineCount');
  if (el) el.textContent = n > 99 ? '99+' : String(n);
  const dot = $('#chatDot');
  if (dot) dot.hidden = state.unreadChat <= 0 || state.modal === 'social';
  const sp = $('#btnSocial');
  if (sp) sp.classList.toggle('offline', !net.connected);
}

// Merge a save coming from the authenticated server into local storage.
function adoptCloudSave(save) {
  if (!save || !save.player || !CLASSES[save.player.cls]) return false;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { return false; }
  return true;
}

function updateSoundButtons() {
  const btn = $('#btnLandingSound');
  if (btn) btn.innerHTML = `${icon(audio.muted ? 'mute' : 'sound')}<span>${audio.muted ? 'Dźwięk wył.' : 'Dźwięk wł.'}</span>`;
  const mb = $('#menuSoundBtn');
  if (mb) { mb.innerHTML = `${icon(audio.muted ? 'mute' : 'sound')}<span>${audio.muted ? 'Włącz dźwięk' : 'Wycisz dźwięk'}</span>`; }
}
function toggleSound() {
  audio.setMuted(!audio.muted);
  audio.click();
  updateSoundButtons();
  if (state.modal === 'menu') renderModal();
}

// ══════════════════════════════════════════════════════════════
// start / continue / leave game
// ══════════════════════════════════════════════════════════════
function startNewGame() {
  if (state.screen === 'game') return;
  const typed = ($('#heroName').value || '').trim();
  const name = net.account ? net.account.name : (typed || 'Aldon');
  if (net.account && typed && typed.toLowerCase() !== net.account.name.toLowerCase()) {
    toast(`Grasz na koncie „${net.account.name}” — imię postaci pochodzi z konta.`, 'info');
  }
  game.newGame(name, state.selectedClass);
  showGame();
  if (game.isAdmin()) toast('Tryb administratora aktywny — otwórz panel Admin.', 'boss');
  else toast('Podejdź do Marceline (znak !) i porozmawiaj, aby przyjąć pierwsze zadanie.', 'quest');
}

function continueGame() {
  if (state.screen === 'game') return;
  const save = readSave();
  if (!save) { toast('Brak zapisu.', 'warn'); return; }
  game.loadSave(save);
  if (net.account) game.player.name = net.account.name;
  showGame();
}

function showGame() {
  state.screen = 'game';
  closeModal(true);
  $('#landing').classList.remove('active');
  $('#game').classList.add('active');
  resizeCanvas();
  state.lastChatAt = performance.now() + 6000;
  state.lastSaveAt = performance.now();
  state.unreadChat = 0;
  state.remotePlayers.clear();
  updateOnlineBadge();
  if (net.account) net.startPresence(presencePayload);
  initHUDForPlayer();
  addLog('Witaj w Eldorii! Przemierzaj świat, wykonuj zadania i rośnij w siłę.', 'xp');
  // Paint the first frame synchronously so the canvas never shows an empty
  // frame between the landing screen and the game world.
  if (game.player && game.map) {
    ctx.save();
    renderGame(ctx, game, state.canvasW, state.canvasH);
    ctx.restore();
    updateHUD(performance.now(), true);
  }
  scheduleFrame();
}

function backToLanding() {
  writeSave();
  if (net.account) net.flushSaveNow();
  net.stopPresence();
  closeModal(true);
  if (game) { game.active = false; }
  state.remotePlayers.clear();
  state.screen = 'landing';
  $('#game').classList.remove('active');
  $('#landing').classList.add('active');
  refreshLandingMeta();
  selectClass(state.selectedClass);
  stopMovement();
}

// ══════════════════════════════════════════════════════════════
// HUD
// ══════════════════════════════════════════════════════════════
function initHUDForPlayer() {
  const p = game.player, cls = CLASSES[p.cls], map = game.map;
  pfPortraitCanvas = $('#pfPortrait');
  miniCanvas = $('#minimap');
  state.hudBuilt = true;
  state.questDirty = true;
  state.targetMob = null;
  $('#pfName').textContent = p.name;
  $('#pfTitle').textContent = p.title || '';
  const adminBtn = $('#btnAdmin');
  if (adminBtn) adminBtn.hidden = !game.isAdmin();
  $('#zoneName').textContent = map.name;
  $('#zoneLvl').textContent = `${map.level[0]}–${map.level[1]}`;
  $('#miniRegion').textContent = map.name;

  // ability buttons
  const cluster = $('#abilityCluster');
  cluster.innerHTML = cls.abilities.map((a, i) => `
    <button class="cbtn ability" data-ab="${i}" title="${esc(a.name)} — ${esc(a.desc)}">
      <span class="ico">${icon(a.icon)}</span>
      <span class="keycap">${i + 1}</span>
      <span class="mana">${a.mana} MP</span>
      ${p.level < a.lvl ? `<span class="lvl-req">Poz. ${a.lvl}</span>` : ''}
      <span class="cd" hidden></span>
    </button>`).join('');
  state.abilityBtns = $$('.cbtn.ability', cluster);
  state.abilityMeta = state.abilityBtns.map((btn, i) => ({ btn, a: cls.abilities[i], cd: btn.querySelector('.cd'), lock: btn.querySelector('.lvl-req') }));
  state.abilityBtns.forEach(btn => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (state.modal || !game) return;
      game.castAbility(Number(btn.dataset.ab));
      flashButton(btn);
    });
  });
  refreshPortraits();
  updateHUD(performance.now(), true);
  renderMiniMap();
}

function setText(el, text) { if (el && el.textContent !== text) el.textContent = text; }
function setBar(el, pct) { if (!el) return; const v = `${clamp(pct, 0, 1) * 100}%`; if (el.style.width !== v) el.style.width = v; }

function updateHUD(now, force = false) {
  if (!game || !game.player || state.screen !== 'game') return;
  if (!hudEls) cacheHudEls();
  const p = game.player, h = hudEls;
  // bars
  setBar(h.hp, p.hp / p.maxHp);
  setText(h.hpText, `${Math.max(0, Math.ceil(p.hp))} / ${p.maxHp}`);
  setBar(h.mana, p.mana / p.maxMana);
  setText(h.manaText, `${Math.max(0, Math.floor(p.mana))} / ${p.maxMana}`);
  const need = xpNeeded(p.level);
  setBar(h.xp, p.level >= MAX_LEVEL ? 1 : p.xp / need);
  setText(h.lvl, String(p.level));
  setText(h.gold, fmt(p.gold));
  setText(h.title, p.title || '');
  const hpCount = (p.potions.potion_hp || 0) + (p.potions.potion_hp2 || 0);
  const mpCount = (p.potions.potion_mp || 0) + (p.potions.potion_mp2 || 0);
  setText(h.hpPot, String(hpCount));
  setText(h.mpPot, String(mpCount));
  if (h.hpBtn) h.hpBtn.classList.toggle('off', !hpCount);
  if (h.mpBtn) h.mpBtn.classList.toggle('off', !mpCount);

  // target frame
  const tf = h.tf;
  const t = game.target && !game.target.dead ? game.target : null;
  if (t) {
    if (tf.hidden) tf.hidden = false;
    setText(h.tfName, t.def.name);
    setText(h.tfLvl, `Poz. ${t.level}`);
    setBar(h.tfHp, t.hp / t.maxHp);
    const goldTxt = t.def.gold ? `${t.def.gold[0]}–${t.def.gold[1]} zł` : '';
    setText(h.tfSub, `${t.elite ? '★ Elita · ' : ''}Nagroda: ${t.xp} XP${goldTxt ? ` · ${goldTxt}` : ''}`);
    const col = t.elite ? '#ffcf8e' : 'var(--muted)';
    if (h.tfSub.style.color !== col) h.tfSub.style.color = col;
  } else if (!tf.hidden) {
    tf.hidden = true;
  }

  // ability cooldowns
  const hasWarcry = p.buffs.some(b => b.id === 'warcry');
  for (const m of state.abilityMeta || []) {
    const a = m.a, btn = m.btn, cdEl = m.cd;
    if (!a || !btn) continue;
    const cd = p.cooldowns[a.id] || 0;
    const locked = p.level < a.lvl;
    const noMana = p.mana < a.mana;
    btn.classList.toggle('ready-glow', !locked && cd <= 0 && !noMana);
    btn.classList.toggle('active', hasWarcry && a.id === 'warcry');
    if (cd > 0) { cdEl.hidden = false; cdEl.textContent = cd >= 1 ? Math.ceil(cd) : cd.toFixed(1); }
    else if (!cdEl.hidden) cdEl.hidden = true;
    if (locked && !m.lock) {
      m.lock = document.createElement('span'); m.lock.className = 'lvl-req'; m.lock.textContent = `Poz. ${a.lvl}`; btn.appendChild(m.lock);
    } else if (!locked && m.lock) { m.lock.remove(); m.lock = null; }
  }

  // minimap (10 fps)
  if (miniCanvas && now - state.lastMiniAt > 95) { state.lastMiniAt = now; renderMiniMap(); }
  if (h.coords) setText(h.coords, `${Math.round(p.x)}, ${Math.round(p.y)}`);

  // npc quest markers (every 350ms)
  if (now - state.lastMarkerAt > 350) {
    state.lastMarkerAt = now;
    if (game.world?.npcs) {
      for (const n of game.world.npcs) {
        if (n.role === 'merchant' && !game.questsForNpc(n.id).length) { n._mark = null; continue; }
        const qs = game.questsForNpc(n.id);
        if (qs.some(q => q.status === 'ready')) n._mark = '?';
        else if (qs.some(q => q.status === 'available')) n._mark = '!';
        else if (qs.some(q => q.status === 'active')) n._mark = '…';
        else n._mark = null;
      }
    }
  }

  // tracker + quest badge rebuild (every 500ms or when dirty)
  if (state.questDirty || now - state.lastTrackerAt > 500) {
    state.lastTrackerAt = now;
    state.questDirty = false;
    renderQuestTracker();
    const active = game.activeQuests();
    const readyCount = active.filter(q => q.status === 'ready').length;
    const badge = hudEls?.badge;
    const total = readyCount || active.length;
    if (badge) {
      if (total > 0) { badge.hidden = false; badge.textContent = String(total); badge.classList.toggle('ready', readyCount > 0); }
      else badge.hidden = true;
    }
  }
}

function renderQuestTracker() {
  const wrap = hudEls?.questTracker || $('#questTracker');
  if (!wrap || !game?.player) return;
  const list = game.activeQuests().sort((a, b) => (a.status === 'ready' ? -1 : 0) - (b.status === 'ready' ? -1 : 0));
  if (!list.length) { wrap.innerHTML = ''; return; }
  wrap.innerHTML = list.slice(0, 3).map(({ q, status, goals }) => `
    <div class="qt">
      <div class="qt-top">${icon('scroll')}<span>${esc(q.title)}</span>${status === 'ready' ? '<span class="qt-ready">Oddaj u zleceniodawcy</span>' : ''}</div>
      ${goals.map(g => `<div class="qt-goal${g.done ? ' done' : ''}"><span>${esc(goalLabel(g))}</span><span class="qbar"><i style="width:${Math.round(g.cur / g.count * 100)}%"></i></span><b>${g.cur}/${g.count}</b></div>`).join('')}
    </div>`).join('');
}

function goalLabel(o) {
  const giver = NPCS[QUESTS[o.qid]?.giver];
  if (o.type === 'kill') return `Pokonaj: ${MOBS[o.mob]?.name || o.mob}`;
  if (o.type === 'collect') return `Zdobądź: ${QUEST_ITEMS[o.item]?.name || o.item}`;
  if (o.type === 'visit') return `Odwiedź: ${MAPS[o.map]?.name || o.map}`;
  void giver;
  return '';
}

function renderMiniMap() {
  if (!miniCanvas || !game?.world || !game.player) return;
  const c = miniCanvas.getContext('2d');
  const W = miniCanvas.width, H = miniCanvas.height;
  const map = game.map, world = game.world, p = game.player;
  c.clearRect(0, 0, W, H);
  c.drawImage(world.mini, 0, 0, W, H);
  const sx = W / map.size[0], sy = H / map.size[1];
  // zone glows
  for (const z of map.zones) {
    if (z.count === 1) {
      c.strokeStyle = 'rgba(255,170,90,.75)'; c.lineWidth = 2;
      c.beginPath(); c.arc(z.x * sx, z.y * sy, 5, 0, Math.PI * 2); c.stroke();
    }
  }
  // npcs
  for (const n of world.npcs) {
    c.fillStyle = '#7fe6ff';
    c.beginPath(); c.arc(n.x * sx, n.y * sy, 3.4, 0, Math.PI * 2); c.fill();
    if (n._mark) {
      c.fillStyle = '#ffd166'; c.font = 'bold 16px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'bottom';
      c.fillText(n._mark, n.x * sx, n.y * sy - 4);
    }
  }
  // obelisk
  c.fillStyle = '#c7a8ff'; c.beginPath(); c.arc(map.obelisk.x * sx, map.obelisk.y * sy, 3, 0, Math.PI * 2); c.fill();
  // mobs
  for (const m of game.mobs) {
    if (m.dead) continue;
    const mx = m.x * sx, my = m.y * sy;
    if (m.elite) {
      c.fillStyle = '#ffb347'; c.beginPath(); c.arc(mx, my, 4.5, 0, Math.PI * 2); c.fill();
    } else {
      c.fillStyle = m.aggro ? '#ff6b6b' : 'rgba(255,130,110,.72)';
      c.beginPath(); c.arc(mx, my, 2.4, 0, Math.PI * 2); c.fill();
    }
  }
  // other online adventurers in this region
  for (const rp of state.remotePlayers.values()) {
    const rx = rp.x * sx, ry = rp.y * sy;
    c.fillStyle = '#8fe0ff'; c.strokeStyle = 'rgba(6,14,20,.85)'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(rx, ry, 3.2, 0, Math.PI * 2); c.fill(); c.stroke();
  }
  // target
  if (game.target && !game.target.dead) {
    c.strokeStyle = '#ffe08a'; c.lineWidth = 2;
    c.beginPath(); c.arc(game.target.x * sx, game.target.y * sy, 7, 0, Math.PI * 2); c.stroke();
  }
  // player
  const px = p.x * sx, py = p.y * sy;
  c.fillStyle = 'rgba(255,225,140,.28)'; c.beginPath(); c.arc(px, py, 9, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#fff3cf'; c.strokeStyle = '#2a1a08'; c.lineWidth = 2;
  c.beginPath(); c.arc(px, py, 4.4, 0, Math.PI * 2); c.fill(); c.stroke();
}

// ══════════════════════════════════════════════════════════════
// feedback: toasts, banner, levelup, log
// ══════════════════════════════════════════════════════════════
function toast(text, kind = 'info') {
  const wrap = $('#toasts');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = `toast ${kind}`;
  const icoName = kind === 'quest' ? 'scroll' : kind === 'loot' ? 'bag' : kind === 'warn' ? 'shield' : kind === 'boss' ? 'skull' : 'star';
  el.innerHTML = `${icon(icoName)}<span>${esc(text)}</span>`;
  wrap.appendChild(el);
  while (wrap.children.length > 4) wrap.removeChild(wrap.firstChild);
  setTimeout(() => { if (el.parentNode === wrap) wrap.removeChild(el); }, 3400);
}

function showBanner(title, subtitle) {
  const b = $('#banner');
  if (!b) return;
  $('#bannerTitle').textContent = title || '';
  $('#bannerSub').textContent = subtitle || '';
  b.classList.remove('show');
  void b.offsetWidth;
  b.classList.add('show');
}

function showLevelUp(level, unlocked = []) {
  const fx = $('#levelupFx');
  if (!fx) return;
  $('#luNum').textContent = String(level);
  const names = unlocked.map(a => a.name);
  $('#luSub').textContent = names.length ? `Nowa umiejętność: ${names.join(', ')}` : 'Statystyki wzrosły — zdrowie i mana odnowione!';
  fx.classList.remove('show');
  void fx.offsetWidth;
  fx.classList.add('show');
}

function addLog(text, cls = '') {
  const wrap = $('#combatLog');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = `cl-line ${cls}`;
  el.textContent = text;
  wrap.appendChild(el);
  while (wrap.children.length > 6) wrap.removeChild(wrap.firstChild);
  setTimeout(() => { if (el.parentNode === wrap) wrap.removeChild(el); }, 5000);
}

function flashButton(btn) {
  if (!btn) return;
  btn.style.transform = 'scale(0.9)';
  setTimeout(() => { btn.style.transform = ''; }, 100);
}

// ══════════════════════════════════════════════════════════════
// input — keyboard
// ══════════════════════════════════════════════════════════════
function recomputeKeysMove() {
  if (!game || state.screen !== 'game' || state.modal) return;
  const k = state.keys;
  let x = 0, y = 0;
  if (k.has('KeyA') || k.has('ArrowLeft')) x -= 1;
  if (k.has('KeyD') || k.has('ArrowRight')) x += 1;
  if (k.has('KeyW') || k.has('ArrowUp')) y -= 1;
  if (k.has('KeyS') || k.has('ArrowDown')) y += 1;
  if (x || y) stopJoystickVisual();
  game.setMove(x, y);
}
function stopMovement() {
  state.keys.clear();
  if (game) { game.setMove(0, 0); game.setAttack(false); }
  stopJoystickVisual();
}

function cycleTarget() {
  if (!game || !game.player || state.modal) return;
  const p = game.player;
  const list = game.mobs.filter(m => !m.dead && Math.hypot(m.x - p.x, m.y - p.y) < 620).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y));
  if (!list.length) { toast('Brak przeciwników w pobliżu', 'info'); return; }
  const idx = list.indexOf(game.target);
  game.target = list[(idx + 1) % list.length];
  audio.click();
}

function interact() {
  if (!game || !game.player || state.modal) return;
  if (game.nearNpc) { openNpc(game.nearNpc.id); return; }
  if (game.nearObelisk) { openMap('travel'); return; }
}

function bindKeyboard() {
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (state.screen !== 'game') return;
    if (e.code === 'F2' && game?.isAdmin()) {
      e.preventDefault();
      if (state.modal === 'admin') { if (!state.modalLocked) closeModal(); }
      else if (!state.modal) openAdmin();
      return;
    }
    if (e.code === 'Escape') {
      e.preventDefault();
      if (state.modal) { if (!state.modalLocked) closeModal(); }
      else openMenu();
      return;
    }
    if (state.modal) {
      if (e.code === 'KeyB' && state.modal === 'menu') { e.preventDefault(); openBag(); }
      return;
    }
    if (game.player?.dead) return;
    switch (e.code) {
      case 'Space': case 'KeyJ':
        e.preventDefault(); state.keys.add('attack');
        if (!e.repeat) game.setAttack(true);
        break;
      case 'Digit1': case 'Numpad1': game.castAbility(0); flashButton($$('.cbtn.ability')[0]); break;
      case 'Digit2': case 'Numpad2': game.castAbility(1); flashButton($$('.cbtn.ability')[1]); break;
      case 'Digit3': case 'Numpad3': game.castAbility(2); flashButton($$('.cbtn.ability')[2]); break;
      case 'KeyQ': case 'KeyE': e.preventDefault(); interact(); break;
      case 'KeyH': game.usePotion('hp'); audio.click(); break;
      case 'KeyM': game.usePotion('mp'); audio.click(); break;
      case 'Tab': e.preventDefault(); cycleTarget(); break;
      case 'KeyB': e.preventDefault(); openBag(); break;
      case 'KeyL': case 'KeyK': e.preventDefault(); openQuests(); break;
      case 'KeyT': e.preventDefault(); openMap('travel'); break;
      case 'KeyW': case 'KeyA': case 'KeyS': case 'KeyD': case 'ArrowUp': case 'ArrowDown': case 'ArrowLeft': case 'ArrowRight':
        e.preventDefault(); state.keys.add(e.code); recomputeKeysMove(); break;
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space' || e.code === 'KeyJ') {
      state.keys.delete('attack');
      if (game && state.screen === 'game') game.setAttack(false);
      if (state.screen === 'game') e.preventDefault();
    } else if (state.keys.has(e.code)) {
      state.keys.delete(e.code); recomputeKeysMove();
    }
  });
  window.addEventListener('blur', () => {
    if (state.screen === 'game') stopMovement();
  });
}

// ══════════════════════════════════════════════════════════════
// input — touch joystick, buttons, canvas
// ══════════════════════════════════════════════════════════════
function stopJoystickVisual() {
  const knob = $('#joystickKnob');
  if (knob) knob.style.transform = '';
}

function bindTouchControls() {
  const joy = $('#joystick'), knob = $('#joystickKnob'), base = $('.joystick-base', joy);
  const applyJoy = (e) => {
    const r = base.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const max = r.width * 0.34;
    const len = Math.hypot(dx, dy);
    if (len > max) { dx = dx / len * max; dy = dy / len * max; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    let nx = dx / max, ny = dy / max;
    const mag = Math.hypot(nx, ny);
    if (mag < 0.18) { nx = 0; ny = 0; }
    if (game && !state.modal) game.setMove(nx, ny);
  };
  joy.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (state.modal || !game) return;
    state.joyPointer = e.pointerId;
    try { joy.setPointerCapture(e.pointerId); } catch {}
    state.keys.clear();
    applyJoy(e);
  });
  joy.addEventListener('pointermove', (e) => {
    if (state.joyPointer !== e.pointerId) return;
    e.preventDefault();
    applyJoy(e);
  });
  const endJoy = (e) => {
    if (state.joyPointer !== e.pointerId) return;
    state.joyPointer = null;
    stopJoystickVisual();
    if (game && !state.keys.size) game.setMove(0, 0);
  };
  joy.addEventListener('pointerup', endJoy);
  joy.addEventListener('pointercancel', endJoy);
  joy.addEventListener('lostpointercapture', () => { state.joyPointer = null; stopJoystickVisual(); if (game) game.setMove(0, 0); });

  const atk = $('#btnAttack');
  atk.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (state.modal || !game || game.player?.dead) return;
    state.attackPointer = e.pointerId;
    try { atk.setPointerCapture(e.pointerId); } catch {}
    game.setAttack(true);
    atk.style.transform = 'scale(0.92)';
  });
  const endAtk = (e) => {
    if (state.attackPointer !== null && e.pointerId !== state.attackPointer) return;
    state.attackPointer = null;
    atk.style.transform = '';
    if (game) game.setAttack(false);
  };
  atk.addEventListener('pointerup', endAtk);
  atk.addEventListener('pointercancel', endAtk);
  atk.addEventListener('lostpointercapture', endAtk);

  $('#btnPotionHp').addEventListener('pointerdown', (e) => { e.preventDefault(); if (!state.modal && game && !game.player?.dead) game.usePotion('hp'); });
  $('#btnPotionMp').addEventListener('pointerdown', (e) => { e.preventDefault(); if (!state.modal && game && !game.player?.dead) game.usePotion('mp'); });
  $('#interactPrompt').addEventListener('click', () => interact());
  $('#btnQuests').addEventListener('click', () => openQuests());
  $('#btnBag').addEventListener('click', () => openBag());
  $('#btnMap').addEventListener('click', () => openMap('travel'));
  $('#btnMenu').addEventListener('click', () => openMenu());
  const adminBtn = $('#btnAdmin');
  if (adminBtn) adminBtn.addEventListener('click', () => openAdmin());
  const socialBtn = $('#btnSocial');
  if (socialBtn) socialBtn.addEventListener('click', () => { audio.click(); openSocial('rank'); });
  $('#modalClose').addEventListener('click', () => { if (!state.modalLocked) closeModal(); });
  $('#modalLayer').addEventListener('pointerdown', (e) => {
    if (e.target.dataset.close && !state.modalLocked) closeModal();
  });

  // Tap on the world: pick a mob under the finger/click
  canvas.addEventListener('pointerdown', (e) => {
    if (state.screen !== 'game' || state.modal || !game?.player || game.player.dead) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const rect = canvas.getBoundingClientRect();
    const W = rect.width, H = rect.height;
    const zoom = game.zoom || 1;
    const wx = (e.clientX - rect.left - W / 2) / zoom + game.camera.x;
    const wy = (e.clientY - rect.top - H / 2) / zoom + game.camera.y;
    let best = null, bd = 62 / zoom + 18;
    for (const m of game.mobs) {
      if (m.dead) continue;
      const d = Math.hypot(m.x - wx, (m.y - m.def.height * (m.def.size || 1) * 0.4) - wy);
      if (d < bd) { bd = d; best = m; }
    }
    if (best) {
      game.target = best;
      const cls = CLASSES[game.player.cls];
      const dist = Math.hypot(best.x - game.player.x, best.y - game.player.y);
      if (dist <= cls.range + best.def.bodyR + 24) game.doBasicAttack(best);
    } else if (wy < game.player.y && e.pointerType === 'mouse') {
      // clicking empty ground near the hero keeps current target but gives a swing for feedback
    }
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}

// ══════════════════════════════════════════════════════════════
// modal framework
// ══════════════════════════════════════════════════════════════
function openModal(type, data = {}, opts = {}) {
  state.modal = type;
  state.modalData = data;
  state.modalLocked = !!opts.locked;
  state.shopMsg = opts.shopMsg || '';
  if (game) game.modal = true;
  stopMovement();
  $('#modalLayer').hidden = false;
  renderModal();
  $('#modalBody').scrollTop = 0;
  audio.open();
}
function closeModal(silent = false) {
  if (!state.modal && $('#modalLayer').hidden) return;
  const was = state.modal;
  state.modal = null; state.modalData = null; state.modalLocked = false;
  $('#modalLayer').hidden = true;
  $('#modalPanel').className = 'modal-panel glass-strong';
  if (game) game.modal = false;
  if (!silent && was) audio.close();
  scheduleFrame();
}
function renderModal() {
  const type = state.modal;
  if (!type) return;
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.className = 'modal-panel glass-strong';
  head.style.display = '';
  $('#modalClose').style.display = state.modalLocked ? 'none' : '';
  head.innerHTML = ''; body.innerHTML = ''; foot.innerHTML = '';
  if (type === 'npc') renderNpcModal();
  else if (type === 'shop') renderShopModal();
  else if (type === 'quests') renderQuestsModal();
  else if (type === 'bag') renderBagModal();
  else if (type === 'travel') renderTravelModal();
  else if (type === 'menu') renderMenuModal();
  else if (type === 'help') renderHelpModal();
  else if (type === 'admin') renderAdminModal();
  else if (type === 'death') renderDeathModal();
  else if (type === 'account') renderAccountModal();
  else if (type === 'social') renderSocialModal();
  hydrateIcons(panel);
  const closeBtn = $('#modalClose');
  closeBtn.hidden = state.modalLocked;
  closeBtn.onclick = () => { if (!state.modalLocked) closeModal(); };
}

// ── NPC dialogue ────────────────────────────────────────────
function openNpc(npcId) {
  audio.click();
  openModal('npc', { npcId });
}

function renderNpcModal() {
  const npc = NPCS[state.modalData.npcId];
  if (!npc) { closeModal(); return; }
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.classList.add('narrow');
  panel.style.width = '';
  head.innerHTML = `<span class="mh-ico">${icon(npc.role === 'merchant' ? 'shop' : 'users')}</span><div><h2>${esc(npc.name)}</h2><div class="mh-sub">${esc(npc.title)} · ${esc(MAPS[npc.map].name)}</div></div>`;
  const qs = game.questsForNpc(npc.id);
  const visible = qs.filter(q => q.status !== 'done' && q.status !== 'locked');
  const locked = qs.filter(q => q.status === 'locked');
  const done = qs.filter(q => q.status === 'done');

  const questCard = (q) => {
    const f = QUESTS[q.id];
    const rw = f.rewards || {};
    const rwChips = [];
    if (rw.xp) rwChips.push(`<span class="rw-chip">${icon('xp')}${rw.xp} XP</span>`);
    if (rw.gold) rwChips.push(`<span class="rw-chip">${icon('coin')}${rw.gold} zł</span>`);
    for (const it of rw.items || []) {
      if (POTIONS[it.id]) rwChips.push(`<span class="rw-chip">${icon(POTIONS[it.id].icon)}${it.count}× ${esc(POTIONS[it.id].name)}</span>`);
    }
    if (rw.gear && GEAR[rw.gear]) rwChips.push(`<span class="rw-chip" style="color:${RARITY[GEAR[rw.gear].rarity].color}">${icon(GEAR[rw.gear].icon)}${esc(GEAR[rw.gear].name)}</span>`);
    if (rw.title) rwChips.push(`<span class="rw-chip">${icon('crown')}${esc(rw.title)}</span>`);
    const goals = q.goals.map(g => `
      <div class="qc-goal${g.done ? ' done' : ''}"><span class="tick">${icon('check')}</span><span>${esc(goalLabel({ ...g, qid: q.id }))}</span><span class="qcount">${g.cur}/${g.count}</span></div>`).join('');
    let action = '';
    if (q.status === 'available') action = `<button class="btn primary sm" data-qact="accept" data-qid="${q.id}">Przyjmij zadanie</button>`;
    else if (q.status === 'active') action = `<span class="qc-lvl" style="color:var(--gold)">W trakcie</span>`;
    else if (q.status === 'ready') action = `<button class="btn primary sm" data-qact="turnin" data-qid="${q.id}">Oddaj zadanie</button>`;
    else if (q.status === 'done') action = `<span class="qc-lvl" style="color:#8dffb5">Ukończone</span>`;
    else if (q.status === 'locked') action = `<span class="qc-lvl"><span class="ico" style="width:12px;height:12px;vertical-align:-2px">${icon('lock')}</span> Zablokowane</span>`;
    return `<div class="quest-card ${q.status === 'done' ? 'done' : q.status}">
      <div class="qc-top"><span class="qc-title">${esc(f.title)}</span><span class="qc-lvl">Poz. ${f.level}</span></div>
      <div class="qc-story">${esc(f.story)}</div>
      <div class="qc-goals">${goals}</div>
      <div class="qc-rewards">${rwChips.join('')}</div>
      <div class="qc-actions">${action}</div>
    </div>`;
  };

  let html = `<div class="npc-layout">
    <div class="npc-card"><canvas id="npcPortrait" width="240" height="300"></canvas><div class="npc-name">${esc(npc.name)}</div><div class="npc-title">${esc(npc.title)}</div></div>
    <div>
      <div class="npc-greeting">„${esc(npc.greeting)}”</div>`;
  if (npc.role === 'merchant') {
    const tierNames = { 1: 'Złotobrzeg', 2: 'Szeptlas', 3: 'Popielne Wzgórza', 4: 'Lodowa Grań' };
    html += `<div class="npc-shop-cta"><div><b>Kupiec — ${tierNames[npc.shopTier] || ''}</b><small>Mikstury, broń, zbroje, amulety, pierścienie, buty i naszyjniki z losowymi statystykami.</small></div><button class="btn gold sm" data-shop="1">${icon('shop')}<span>Otwórz sklep</span></button></div>`;
  }
  if (visible.length) html += `<div class="section-label">Zadania</div><div class="npc-quests">${visible.map(questCard).join('')}</div>`;
  if (!visible.length && !locked.length) html += `<div class="empty-note">${npc.role === 'merchant' ? 'Kupiec nie ma dla ciebie zleceń — zajrzyj do sklepu albo do innych mieszkańców.' : 'Na razie nie mam dla ciebie nowych zleceń. Wróć, gdy zrobisz postępy.'}</div>`;
  if (locked.length) html += `<div class="section-label" style="margin-top:12px">Zablokowane zadania</div><div class="npc-quests">${locked.map(questCard).join('')}</div>`;
  if (done.length) html += `<div class="section-label" style="margin-top:12px">Ukończone (${done.length})</div><div class="npc-quests">${done.map(questCard).join('')}</div>`;
  html += `</div></div>`;
  body.innerHTML = html;
  foot.innerHTML = `<span>${icon('coin')} Złoto: <b style="color:#ffe19a">${fmt(game.player.gold)}</b></span><button class="btn ghost sm" data-close-npc="1">Zakończ rozmowę</button>`;

  const cvs = $('#npcPortrait');
  if (cvs) paintPortrait(cvs, 'npc', npc.look);
  $$('[data-qact]', body).forEach(btn => btn.addEventListener('click', () => {
    const qid = btn.dataset.qid;
    if (btn.dataset.qact === 'accept') game.acceptQuest(qid);
    else if (btn.dataset.qact === 'turnin') game.turnInQuest(qid);
    state.questDirty = true;
    renderModal();
  }));
  const shopBtn = $('[data-shop]', body);
  if (shopBtn) shopBtn.addEventListener('click', () => openShop(npc.id));
  const endBtn = $('[data-close-npc]', foot);
  if (endBtn) endBtn.addEventListener('click', () => closeModal());
}

// ── shop ────────────────────────────────────────────────────
function openShop(npcId) {
  audio.click();
  openModal('shop', { npcId });
  state.shopMsg = '';
}

function renderShopModal() {
  const npc = NPCS[state.modalData.npcId];
  const p = game.player;
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.classList.add('narrow');
  const items = game.shopForNpc(npc);
  head.innerHTML = `<span class="mh-ico">${icon('shop')}</span><div><h2>Sklep — ${esc(npc.name)}</h2><div class="mh-sub">${esc(npc.title)} · asortyment dopasowany do twojej klasy (${esc(CLASSES[p.cls].name)})</div></div>`;
  body.innerHTML = `<div class="shop-list">${items.map((it, i) => {
    const g = it.gear;
    const owned = !!g && p.owned.some(x => x.baseId === g.baseId);
    const equipped = !!g && p.gear[g.slot]?.uid === g.uid;
    const reqLocked = !!g && p.level < (g.req || 1);
    const rar = RARITY[it.rarity] || RARITY.common;
    const bonus = g?.legendaryBonus ? ` · <span style="color:#ffcf7a">✦ bonus legendarny +${Math.round(g.legendaryBonus * 100)}%</span>` : '';
    return `<div class="shop-item${owned ? ' owned' : ''}">
      <span class="shop-ico">${icon(it.icon)}</span>
      <div class="shop-info">
        <div class="shop-name">${esc(it.name)}<span class="rar" style="color:${rar.color}">${rar.label}</span></div>
        <div class="shop-desc">${esc(it.desc)}</div>
        ${g ? `<div class="shop-stats">${statsLine(g.stats)}${bonus}${reqLocked ? ` · <span class="shop-req">wymaga poz. ${g.req}</span>` : ''}</div>` : `<div class="shop-stats">${it.kind === 'hp' ? 'Leczenie' : 'Mana'} +${Math.round((POTIONS[it.id]?.pct || 0) * 100)}%</div>`}
      </div>
      <div class="shop-buy">
        <span class="shop-price">${icon('coin')}${it.price}</span>
        <button class="btn ${owned ? 'ghost' : 'primary'} sm" data-buy="${i}" ${owned || reqLocked ? 'disabled' : ''}>${equipped ? 'Założone' : owned ? 'Posiadane' : 'Kup'}</button>
      </div>
    </div>`;
  }).join('')}</div>`;
  foot.innerHTML = `<span>${state.shopMsg ? esc(state.shopMsg) : `Twoje złoto: <b style="color:#ffe19a">${fmt(p.gold)}</b>`}</span><span style="display:flex;gap:7px"><button class="btn ghost sm" data-back-npc="1">Wróć do rozmowy</button><button class="btn ghost sm" data-close-shop="1">Zamknij</button></span>`;
  $$('[data-buy]', body).forEach(btn => btn.addEventListener('click', () => {
    const it = items[Number(btn.dataset.buy)];
    const res = game.buyItem(npc, it);
    state.shopMsg = res.msg;
    if (res.ok) toast(res.msg, 'loot'); else audio.error();
    state.questDirty = true;
    renderModal();
  }));
  const back = $('[data-back-npc]', foot); if (back) back.addEventListener('click', () => openNpc(npc.id));
  const cls = $('[data-close-shop]', foot); if (cls) cls.addEventListener('click', () => closeModal());
}

// ── quest log ───────────────────────────────────────────────
function openQuests() {
  if (!game?.player || game.player.dead) return;
  audio.click();
  openModal('quests');
}

function renderQuestsModal() {
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.classList.add('narrow');
  head.innerHTML = `<span class="mh-ico">${icon('scroll')}</span><div><h2>Dziennik zadań</h2><div class="mh-sub">Ukończono ${game.completedCount()} z ${Object.keys(QUESTS).length} zadań</div></div>`;
  const active = game.activeQuests().sort((a, b) => (a.status === 'ready' ? -1 : 0) - (b.status === 'ready' ? -1 : 0));
  const done = Object.keys(game.player.quests).filter(id => game.player.quests[id].status === 'done');
  let html = '';
  if (active.length) {
    html += active.map(({ id, q, status, goals }) => {
      const giver = NPCS[q.giver];
      const rw = q.rewards || {};
      const chips = [];
      if (rw.xp) chips.push(`<span class="rw-chip">${icon('xp')}${rw.xp} XP</span>`);
      if (rw.gold) chips.push(`<span class="rw-chip">${icon('coin')}${rw.gold} zł</span>`);
      if (rw.gear && GEAR[rw.gear]) chips.push(`<span class="rw-chip" style="color:${RARITY[GEAR[rw.gear].rarity].color}">${icon(GEAR[rw.gear].icon)}${esc(GEAR[rw.gear].name)}</span>`);
      if (rw.title) chips.push(`<span class="rw-chip">${icon('crown')}${esc(rw.title)}</span>`);
      return `<div class="quest-card ${status}" style="margin-bottom:9px">
        <div class="qc-top"><span class="qc-title">${esc(q.title)}</span><span class="qc-lvl">${esc(MAPS[q.map].name)} · Poz. ${q.level}</span></div>
        <div class="qc-story">${esc(q.story)}</div>
        <div class="qc-goals">${goals.map(g => `<div class="qc-goal${g.done ? ' done' : ''}"><span class="tick">${icon('check')}</span><span>${esc(goalLabel({ ...g, qid: id }))}</span><span class="qcount">${g.cur}/${g.count}</span></div>`).join('')}</div>
        <div class="qc-rewards">${chips.join('')}</div>
        <div class="qc-actions">${status === 'ready' ? `<span class="qc-lvl" style="color:#8dffb5">Gotowe — oddaj u: ${esc(giver?.name || 'zleceniodawca')}</span>` : `<span class="qc-lvl">Zleceniodawca: ${esc(giver?.name || '—')} (${esc(MAPS[q.map].name)})</span>`}</div>
      </div>`;
    }).join('');
  } else {
    html += `<div class="empty-note">Brak aktywnych zadań. Znajdź mieszkańców z żółtym wykrzyknikiem <b style="color:var(--gold)">!</b> nad głową — pierwszą rozmowę znajdziesz w Złotobrzegu, obok placu z Kamieniem Podróży.</div>`;
  }
  if (done.length) {
    html += `<div class="section-label" style="margin-top:14px">Ukończone (${done.length})</div><div class="grid-2">${done.map(id => `<div class="quest-card done"><div class="qc-top"><span class="qc-title">${esc(QUESTS[id].title)}</span><span class="qc-lvl">${esc(MAPS[QUESTS[id].map].name)}</span></div></div>`).join('')}</div>`;
  }
  body.innerHTML = html;
  foot.innerHTML = `<span>Aktywne: <b style="color:#ffe19a">${active.length}</b> · Ukończone: <b style="color:#9df0bf">${done.length}</b></span><button class="btn ghost sm" data-close-q="1">Zamknij</button>`;
  const b = $('[data-close-q]', foot); if (b) b.addEventListener('click', () => closeModal());
}

// ── bag & gear ──────────────────────────────────────────────
function openBag() {
  if (!game?.player || game.player.dead) return;
  audio.click();
  openModal('bag');
}

function renderBagModal() {
  const p = game.player, cls = CLASSES[p.cls];
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  head.innerHTML = `<span class="mh-ico">${icon('bag')}</span><div><h2>Plecak i ekwipunek</h2><div class="mh-sub">${esc(p.name)} · ${esc(cls.name)} · poziom ${p.level}</div></div>`;
  const slotInfo = {
    weapon: ['Broń', 'swordLine'], armor: ['Zbroja', 'armor'], trinket: ['Amulet', 'amulet'],
    ring: ['Pierścień', 'ring'], boots: ['Buty', 'boots'], necklace: ['Naszyjnik', 'necklace'],
  };
  const slotsHtml = GEAR_SLOTS.map(slot => {
    const g = p.gear[slot] || null;
    const [label, ic] = slotInfo[slot];
    const rar = g ? (RARITY[g.rarity] || RARITY.common) : null;
    const bonus = g?.legendaryBonus ? ` · ✦ +${Math.round(g.legendaryBonus * 100)}%` : '';
    return `<div class="gear-slot">
      <span class="gs-ico">${icon(g ? g.icon : ic)}</span>
      <div><div class="gs-name" style="${g ? `color:${rar.color}` : 'color:var(--muted)'}">${g ? esc(g.name) : 'Brak przedmiotu'}</div><div class="gs-sub">${g ? `${statsLine(g.stats)}${bonus}` : 'Kup lub zdobądź u kupca / za zadania'}</div></div>
      <span class="gs-slot">${label}</span>
    </div>`;
  }).join('');
  const st = p.stats;
  const ownedHtml = p.owned.length ? p.owned.map(g => {
    if (!g) return '';
    const rar = RARITY[g.rarity] || RARITY.common;
    const equipped = p.gear[g.slot]?.uid === g.uid;
    const wrongClass = g.cls && g.cls !== p.cls;
    const lvlLocked = p.level < (g.req || 1);
    const bonus = g.legendaryBonus ? ` · ✦ bonus legendarny +${Math.round(g.legendaryBonus * 100)}%` : '';
    return `<div class="inv-item${equipped ? ' equipped' : ''}">
      <span class="ii-ico">${icon(g.icon)}</span>
      <div class="ii-info"><div class="ii-name" style="color:${rar.color}">${g.legendaryBonus ? '✦ ' : ''}${esc(g.name)} <small style="color:var(--muted);font-weight:600">· ${esc(rar.label)}</small></div><div class="ii-desc">${statsLine(g.stats)}${bonus} · ${esc(g.flavor || '')}</div></div>
      <button class="btn ${equipped ? 'ghost' : 'gold'} sm" data-equip="${esc(g.uid)}" ${equipped || wrongClass || lvlLocked ? 'disabled' : ''}>${equipped ? 'Założone' : wrongClass ? 'Inna klasa' : lvlLocked ? `Poz. ${g.req}` : 'Załóż'}</button>
    </div>`;
  }).join('') : `<div class="empty-note">Plecak na przedmioty jest pusty. Odwiedź kupca w obozie — sprzedaje broń, zbroje, pierścienie, buty, naszyjniki i mikstury. Nagrody za zadania oraz łup z potworów też trafiają tutaj.</div>`;

  const qi = Object.entries(p.questItems).filter(([, n]) => n > 0);
  const qiHtml = qi.length ? `<div class="section-label" style="margin-top:12px">Przedmioty zadaniowe</div><div class="potion-row">${qi.map(([id, n]) => `<div class="potion-pill">${icon(QUEST_ITEMS[id]?.icon || 'bag')}<span>${esc(QUEST_ITEMS[id]?.name || id)}</span><b>${n}</b></div>`).join('')}</div>` : '';

  body.innerHTML = `<div class="bag-layout">
    <div>
      <div class="section-label">Założony ekwipunek</div>
      <div class="gear-slots">${slotsHtml}</div>
      <div class="stat-grid">
        <div class="stat-box"><b>${Math.round(st.atk * 10) / 10}</b><span>Atak</span></div>
        <div class="stat-box"><b>${Math.round(st.def * 10) / 10}</b><span>Obrona</span></div>
        <div class="stat-box"><b>${Math.round(st.crit * 100)}%</b><span>Kryt.</span></div>
        <div class="stat-box"><b>${st.hp}</b><span>Życie</span></div>
        <div class="stat-box"><b>${st.mana}</b><span>Mana</span></div>
        <div class="stat-box"><b>${p.level}</b><span>Poziom</span></div>
      </div>
      <div class="section-label" style="margin-top:12px">Mikstury</div>
      <div class="potion-row">
        <div class="potion-pill">${icon('potionHp')}<span>Zdrowie</span><b>${(p.potions.potion_hp || 0) + (p.potions.potion_hp2 || 0)}</b></div>
        <div class="potion-pill">${icon('potionMp')}<span>Mana</span><b>${(p.potions.potion_mp || 0) + (p.potions.potion_mp2 || 0)}</b></div>
      </div>
      ${qiHtml}
    </div>
    <div>
      <div class="section-label">Przedmioty w plecaku (${p.owned.length})</div>
      <div class="inv-list">${ownedHtml}</div>
    </div>
  </div>`;
  foot.innerHTML = `<span>${icon('coin')} Złoto: <b style="color:#ffe19a">${fmt(p.gold)}</b> · Zabójstwa: ${p.kills}</span><button class="btn ghost sm" data-close-b="1">Zamknij</button>`;
  $$('[data-equip]', body).forEach(btn => btn.addEventListener('click', () => {
    if (game.equipGear(btn.dataset.equip)) { renderModal(); state.questDirty = true; writeSave(true); }
  }));
  const b = $('[data-close-b]', foot); if (b) b.addEventListener('click', () => closeModal());
}

// ── map / travel ────────────────────────────────────────────
function openMap() {
  if (!game?.player || game.player.dead) return;
  audio.click();
  openModal('travel');
}

function renderTravelModal() {
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.classList.add('wide');
  const p = game.player;
  head.innerHTML = `<span class="mh-ico">${icon('portal')}</span><div><h2>Kamienie Podróży</h2><div class="mh-sub">Cztery krainy, przeciwnicy skalujący się do twojego poziomu. Nowe szlaki otwierają się z poziomem.</div></div>`;
  const opts = game.travelOptions();
  body.innerHTML = `<div class="travel-grid">${opts.map(o => {
    const m = o.map;
    const stateTxt = o.current ? 'Jesteś tutaj' : !o.unlocked ? `Zablokowane — wymagany poziom ${o.unlock}` : o.visited ? 'Odkryta wcześniej' : 'Nowa kraina!';
    const btnLabel = o.current ? 'Aktualna kraina' : !o.unlocked ? `Wymagany poz. ${o.unlock}` : o.visited ? 'Podróżuj' : 'Odkryj krainę';
    return `<div class="travel-card${o.current ? ' current' : ''}">
      <div class="travel-art" style="background:${m.cardGrad}">
        <span class="ta-lvl">Poz. ${m.level[0]}–${m.level[1]}</span>
        <span class="ta-name">${esc(m.name)}</span>
      </div>
      <div class="travel-info">
        <div class="travel-desc">${esc(m.desc)}</div>
        <div class="travel-mobs">${esc(m.mobsBlurb)}</div>
        <div class="travel-state${!o.unlocked ? ' travel-lock' : ''}">${icon(!o.unlocked ? 'lock' : o.visited ? 'check' : 'pin')}<span>${stateTxt}</span></div>
        <button class="btn ${o.current ? 'ghost' : o.unlocked ? 'primary' : 'ghost'} sm" data-travel="${o.id}" ${o.current || !o.unlocked ? 'disabled' : ''}>${btnLabel}</button>
      </div>
    </div>`;
  }).join('')}</div>`;
  foot.innerHTML = `<span>Poziom bohatera: <b style="color:#ffe19a">${p.level}</b> · Odwiedzone krainy: ${MAP_ORDER.filter(id => p.visited[id]).length}/4</span><button class="btn ghost sm" data-close-t="1">Zamknij</button>`;
  $$('[data-travel]', body).forEach(btn => btn.addEventListener('click', () => {
    const res = game.travelTo(btn.dataset.travel);
    if (res.ok) {
      closeModal(true);
      state.questDirty = true;
      state.lastSaveAt = 0;
      const map = game.map;
      $('#zoneName').textContent = map.name;
      $('#zoneLvl').textContent = `${map.level[0]}–${map.level[1]}`;
      $('#miniRegion').textContent = map.name;
      writeSave();
    } else { toast(res.msg, 'warn'); audio.error(); }
  }));
  const b = $('[data-close-t]', foot); if (b) b.addEventListener('click', () => closeModal());
}

// ── pause / settings menu ───────────────────────────────────
function openMenu() {
  if (!game?.player || game.player.dead) return;
  audio.click();
  openModal('menu');
}

function renderMenuModal() {
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.classList.add('narrow');
  const p = game.player, cls = CLASSES[p.cls], map = game.map;
  head.innerHTML = `<span class="mh-ico">${icon('gear')}</span><div><h2>Menu gry</h2><div class="mh-sub">${esc(p.name)} · ${esc(cls.name)} · poziom ${p.level} · ${esc(map.name)}</div></div>`;
  body.innerHTML = `
    <div class="grid-2" style="margin-bottom:12px">
      <div class="stat-box"><b>${fmtTime(p.playTime)}</b><span>Czas gry</span></div>
      <div class="stat-box"><b>${p.kills} / ${p.deaths}</b><span>Zabójstwa / śmierci</span></div>
    </div>
    <div class="menu-grid">
      <button class="menu-tile" data-m="quests">${icon('scroll')}<span>Dziennik zadań<small>Aktywne i ukończone questy</small></span></button>
      <button class="menu-tile" data-m="bag">${icon('bag')}<span>Plecak i ekwipunek<small>Broń, zbroja, amulet, pierścień, buty, naszyjnik</small></span></button>
      <button class="menu-tile" data-m="travel">${icon('map')}<span>Mapa krain<small>Podróżuj Kamieniami Podróży</small></span></button>
      <button class="menu-tile" id="menuSoundBtn" data-m="sound">${icon(audio.muted ? 'mute' : 'sound')}<span>${audio.muted ? 'Włącz dźwięk' : 'Wycisz dźwięk'}<small>Muzyka i efekty generowane na żywo</small></span></button>
      <button class="menu-tile" data-m="save">${icon('check')}<span>Zapisz postęp<small>Automatyczny zapis też działa</small></span></button>
      <button class="menu-tile" data-m="help">${icon('users')}<span>Jak grać<small>Sterowanie klawiaturą i dotykiem</small></span></button>
      <button class="menu-tile" data-m="social">${icon('trophy')}<span>Społeczność i ranking<small>Czat, gracze online, tabela najlepszych</small></span></button>
      <button class="menu-tile" data-m="account">${icon(net.account ? 'shield' : 'cloud')}<span>${net.account ? `Konto: ${esc(net.account.name)}` : 'Konto i chmura'}<small>${net.account ? `Zapis w chmurze: ${state.cloudStatus === 'saved' ? 'OK' : 'automatyczny'} · wylogowanie` : 'Zaloguj się lub załóż konto bohatera'}</small></span></button>
      ${game.isAdmin() ? `<button class="menu-tile admin" data-m="admin">${icon('admin')}<span>Panel administratora<small>Kuba — złoto, poziomy, przedmioty, teleport</small></span></button>` : ''}
    </div>`;
  foot.innerHTML = `<span>${net.account ? `Postęp zapisuje się lokalnie i w chmurze (${esc(net.account.name)}).` : 'Postęp zapisuje się automatycznie lokalnie.'}</span><span style="display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end"><button class="btn danger sm" data-m="title">Wróć do ekranu tytułowego</button><button class="btn primary sm" data-m="resume">Wróć do gry</button></span>`;
  $$('[data-m]', panel).forEach(btn => btn.addEventListener('click', () => {
    const m = btn.dataset.m;
    if (m === 'quests') openQuests();
    else if (m === 'bag') openBag();
    else if (m === 'travel') openMap();
    else if (m === 'sound') toggleSound();
    else if (m === 'save') { const ok = writeSave(true); toast(ok ? 'Postęp zapisany.' : 'Nie udało się zapisać.', ok ? 'loot' : 'warn'); state.lastSaveAt = performance.now() + 99999; }
    else if (m === 'help') openHelp('game');
    else if (m === 'social') openSocial('rank');
    else if (m === 'account') openAccount();
    else if (m === 'admin') openAdmin();
    else if (m === 'resume') closeModal();
    else if (m === 'title') backToLanding();
  }));
}

// ── help ────────────────────────────────────────────────────
function openHelp(from = 'game') {
  openModal('help', { from });
}

function renderHelpModal() {
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.classList.add('narrow');
  head.innerHTML = `<span class="mh-ico">${icon('users')}</span><div><h2>Jak grać w Eldorię</h2><div class="mh-sub">Sterowanie dotykowe na telefonie i klawiatura na komputerze</div></div>`;
  body.innerHTML = `
    <div class="section-label">Telefon / tablet (poziomo lub pionowo)</div>
    <div class="help-list" style="margin-bottom:12px">
      <div><span class="kbd">Orientacja</span> Gra działa w poziomie i w pionie — nie musisz obracać ekranu</div>
      <div><span class="kbd">Lewy drążek</span> Ruch bohatera</div>
      <div><span class="kbd">Duży przycisk</span> Atak (przytrzymaj, by atakować dalej)</div>
      <div><span class="kbd">1 · 2 · 3</span> Umiejętności klasy (zużywają manę)</div>
      <div><span class="kbd">Mikstury</span> Leczenie oraz mana — po prawej stronie</div>
      <div><span class="kbd">Interakcja</span> Podchodź do NPC i Kamienia Podróży — pojawi się przycisk</div>
      <div><span class="kbd">Dotknij wroga</span> Aby go zaznaczyć i zaatakować z dystansu</div>
      <div><span class="kbd">Społeczność</span> Przycisk pod strefą: ranking, czat i gracze online w krainie</div>
    </div>
    <div class="section-label">Klawiatura</div>
    <div class="help-list" style="margin-bottom:12px">
      <div><span class="kbd">W A S D</span> Ruch</div>
      <div><span class="kbd">Spacja</span> Atak</div>
      <div><span class="kbd">1 2 3</span> Umiejętności</div>
      <div><span class="kbd">E</span> Interakcja z NPC / Kamieniem</div>
      <div><span class="kbd">H / M</span> Mikstura zdrowia / many</div>
      <div><span class="kbd">Tab</span> Wybierz najbliższy cel</div>
      <div><span class="kbd">L</span> Dziennik zadań</div>
      <div><span class="kbd">B</span> Plecak</div>
      <div><span class="kbd">T</span> Mapa krain</div>
      <div><span class="kbd">Esc</span> Menu</div>
    </div>
    <div class="section-label">Wskazówki</div>
    <div class="help-list">
      <div><span class="kbd">!</span> NPC ma nowe zadanie</div>
      <div><span class="kbd">?</span> Zadanie gotowe do oddania</div>
      <div><span class="kbd">Bezpieczeństwo</span> W obrębie obozu potwory cię nie atakują</div>
      <div><span class="kbd">Elity</span> Złote pierścienie i większe zdrowie — walcz z miksturami</div>
      <div><span class="kbd">Poziom</span> Nowe krainy: Szeptlas (4), Popielne Wzgórza (8), Lodowa Grań (13)</div>
      <div><span class="kbd">Zapis</span> Gra zapisuje się lokalnie, a po zalogowaniu także w chmurze</div>
      <div><span class="kbd">Konto</span> Zaloguj się, aby pisać na czacie, widzieć innych graczy i trafić do rankingu</div>
    </div>`;
  foot.innerHTML = `<span>Powodzenia, bohaterze!</span><button class="btn primary sm" data-close-h="1">Rozumiem</button>`;
  const b = $('[data-close-h]', foot); if (b) b.addEventListener('click', () => closeModal());
}

// ── admin panel (postać o imieniu Kuba) ────────────────────
function openAdmin() {
  if (!game?.player || !game.isAdmin() || game.player.dead) return;
  audio.click();
  state.adminMsg = '';
  openModal('admin');
}

function renderAdminModal() {
  if (!game?.player || !game.isAdmin()) { closeModal(); return; }
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  const p = game.player, map = game.map;
  panel.classList.add('wide');
  head.innerHTML = `<span class="mh-ico">${icon('admin')}</span><div><h2>Panel administracyjny</h2><div class="mh-sub">Kuba · tryb administratora · ${esc(map.name)} · poziom ${p.level}</div></div>`;
  const actBtn = (act, label, extra = '') => `<button class="btn ghost sm ${extra}" data-admin="${act}">${esc(label)}</button>`;
  const travel = MAP_ORDER.map(id => `<button class="btn ${id === game.mapId ? 'ghost' : 'gold'} sm" data-admin="travel" data-map="${id}" ${id === game.mapId ? 'disabled' : ''}><span class="ad-dot" style="background:${MAPS[id].accent}"></span>${esc(MAPS[id].name)}</button>`).join('');
  body.innerHTML = `<div class="admin-status">
      <div class="stat-box"><b>${p.level} / ${MAX_LEVEL}</b><span>Poziom</span></div>
      <div class="stat-box"><b>${fmt(p.gold)}</b><span>Złoto</span></div>
      <div class="stat-box"><b>${Math.max(0, Math.ceil(p.hp))} / ${p.maxHp}</b><span>Życie</span></div>
      <div class="stat-box"><b>${Math.max(0, Math.floor(p.mana))} / ${p.maxMana}</b><span>Mana</span></div>
      <div class="stat-box"><b>${esc(map.name)}</b><span>Kraina</span></div>
      <div class="stat-box"><b>${p.adminGod ? 'WŁ.' : 'WYŁ.'}</b><span>Nieśmiertelność</span></div>
    </div>
    <div class="admin-layout">
      <div class="admin-card">
        <h3>${icon('swordLine')} Postać</h3>
        <div class="admin-actions">
          ${actBtn('gold1k', '+1 000 zł')}
          ${actBtn('gold10k', '+10 000 zł')}
          ${actBtn('xp500', '+500 XP')}
          ${actBtn('xp5k', '+5 000 XP')}
          ${actBtn('lvl1', 'Poziom +1')}
          ${actBtn('lvlmax', `Maks. poziom (${MAX_LEVEL})`)}
          ${actBtn('heal', 'Pełne leczenie')}
          ${actBtn('god', p.adminGod ? 'Nieśmiertelność: WŁ.' : 'Nieśmiertelność: WYŁ.', p.adminGod ? 'on' : '')}
        </div>
      </div>
      <div class="admin-card">
        <h3>${icon('bag')} Ekwipunek i mikstury</h3>
        <div class="admin-actions">
          ${actBtn('allgear', 'Dodaj cały ekwipunek')}
          ${actBtn('bestgear', 'Załóż najlepszy sprzęt')}
          ${actBtn('potions', '+10 mikstur (HP i MP)')}
          ${actBtn('bigpotions', '+5 wielkich mikstur')}
        </div>
        <div class="admin-note">Posiadane przedmioty: ${p.owned.length} (unikalne rodzaje: ${new Set(p.owned.map(it => it.baseId)).size} / ${Object.keys(GEAR).length}) · 6 slotów ekwipunku · losowe statystyki i bonus legendarnych.</div>
      </div>
      <div class="admin-card">
        <h3>${icon('scroll')} Zadania</h3>
        <div class="admin-actions">
          ${actBtn('acceptall', 'Przyjmij dostępne zadania')}
          ${actBtn('finishactive', 'Zalicz cele aktywnych zadań')}
        </div>
        <div class="admin-note">Aktywne: ${game.activeQuests().length} · Ukończone: ${game.completedCount()} / ${Object.keys(QUESTS).length}</div>
      </div>
      <div class="admin-card">
        <h3>${icon('skull')} Świat</h3>
        <div class="admin-actions">${actBtn('killall', 'Pokonaj wszystkich wrogów')}</div>
        <div class="admin-note">Zabójstwa: ${p.kills} · Śmierci: ${p.deaths} · Mikstury: ${(p.potions.potion_hp || 0) + (p.potions.potion_mp || 0)}</div>
      </div>
      <div class="admin-card wide">
        <h3>${icon('portal')} Teleportacja bez ograniczeń</h3>
        <div class="admin-travel">${travel}</div>
      </div>
    </div>`;
  foot.innerHTML = `<span class="${state.adminMsg ? 'admin-msg' : ''}">${state.adminMsg ? esc(state.adminMsg) : 'Wszystkie zmiany działają natychmiast i zapisują się automatycznie.'}</span><button class="btn primary sm" data-admin-close="1">Wróć do gry</button>`;
  const refresh = (msg) => {
    state.adminMsg = msg;
    state.questDirty = true;
    writeSave(true);
    state.lastSaveAt = performance.now();
    renderModal();
  };
  $$('[data-admin]', body).forEach(btn => btn.addEventListener('click', () => {
    const act = btn.dataset.admin;
    if (act === 'gold1k') { game.adminAddGold(1000); refresh('Dodano 1 000 zł.'); }
    else if (act === 'gold10k') { game.adminAddGold(10000); refresh('Dodano 10 000 zł.'); }
    else if (act === 'xp500') { const n = game.adminAddXp(500); refresh(n > 0 ? `Dodano ${n} XP.` : 'Postać ma już maksymalny poziom.'); }
    else if (act === 'xp5k') { const n = game.adminAddXp(5000); refresh(n > 0 ? `Dodano ${n} XP.` : 'Postać ma już maksymalny poziom.'); }
    else if (act === 'lvl1') { const lvl = game.adminSetLevel(p.level + 1); refresh(`Poziom ustawiony na ${lvl}.`); }
    else if (act === 'lvlmax') { const lvl = game.adminSetLevel(MAX_LEVEL); refresh(`Poziom ustawiony na ${lvl}.`); }
    else if (act === 'heal') { game.adminHeal(); refresh('Życie i mana przywrócone do maksimum.'); }
    else if (act === 'god') { const on = game.adminToggleGod(); refresh(on ? 'Nieśmiertelność włączona.' : 'Nieśmiertelność wyłączona.'); }
    else if (act === 'allgear') { const n = game.adminGrantAllGear(); refresh(`Dodano przedmioty do plecaka (${n} nowych).`); }
    else if (act === 'bestgear') { game.adminEquipBest(); refresh('Założono najlepszy dostępny sprzęt.'); }
    else if (act === 'potions') { game.adminGivePotions(false); refresh('Dodano mikstury zdrowia i many.'); }
    else if (act === 'bigpotions') { game.adminGivePotions(true); refresh('Dodano wielkie mikstury.'); }
    else if (act === 'acceptall') { const n = game.adminAcceptAvailableQuests(); refresh(n ? `Przyjęto ${n} zadań.` : 'Brak nowych zadań do przyjęcia.'); }
    else if (act === 'finishactive') { const n = game.adminCompleteActiveQuests(); refresh(n ? `Zaliczono cele ${n} aktywnych zadań.` : 'Brak aktywnych zadań.'); }
    else if (act === 'killall') { const n = game.adminKillAll(); refresh(n ? `Pokonano ${n} wrogów.` : 'Brak żywych wrogów w tej krainie.'); }
    else if (act === 'travel') {
      const res = game.adminTeleport(btn.dataset.map);
      if (res.ok) {
        closeModal(true);
        state.questDirty = true;
        writeSave(true);
        state.lastSaveAt = performance.now();
        const m = game.map;
        $('#zoneName').textContent = m.name;
        $('#zoneLvl').textContent = `${m.level[0]}–${m.level[1]}`;
        $('#miniRegion').textContent = m.name;
        state.adminMsg = '';
        toast(`Teleportacja: ${m.name}`, 'boss');
      } else { state.adminMsg = res.msg || 'Teleportacja nieudana.'; renderModal(); }
      return;
    }
  }));
  const close = $('[data-admin-close]', foot);
  if (close) close.addEventListener('click', () => closeModal());
}

// ── account (login / register) ──────────────────────────────
function openAccount() {
  audio.click();
  state.accountMsg = '';
  if (!net.account && !['login', 'register'].includes(state.accountMode)) state.accountMode = 'login';
  openModal('account');
}

function fmtDate(ts) {
  try { return new Date(ts).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch { return '—'; }
}

function renderAccountModal() {
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.classList.add('narrow');
  const acc = net.account;
  if (acc) {
    const save = readSave();
    const rankInfo = net.leaderboard?.own && net.leaderboard.metric === 'level'
      ? `#${net.leaderboard.own.rank} w rankingu poziomu` : 'Zapisz postać, aby znaleźć się w rankingu';
    head.innerHTML = `<span class="mh-ico">${icon('shield')}</span><div><h2>Twoje konto</h2><div class="mh-sub">${esc(acc.name)} · bohater zsynchronizowany z chmurą</div></div>`;
    body.innerHTML = `
      <div class="account-card">
        <div class="account-badge">${icon('crown')}</div>
        <div class="account-main">
          <div class="account-name">${esc(acc.name)}</div>
          <div class="account-sub">Konto utworzone ${fmtDate(acc.createdAt)} · ${esc(rankInfo)}</div>
        </div>
      </div>
      <div class="stat-grid account-stats">
        <div class="stat-box"><b>${net.connected ? 'Online' : 'Offline'}</b><span>Status czatu</span></div>
        <div class="stat-box"><b>${net.presence?.online || 0}</b><span>Graczy online</span></div>
        <div class="stat-box"><b>${save ? `poz. ${save.player.level}` : '—'}</b><span>Zapis w chmurze</span></div>
      </div>
      <div class="account-note">${icon('cloud')}<span>Postęp zapisuje się automatycznie lokalnie i w chmurze. Ranking liczy statystyki z zapisu po stronie serwera.${acc.name.trim().toLowerCase() === 'kuba' ? ' Konto administratora nie jest klasyfikowane w rankingu.' : ''}</span></div>`;
    foot.innerHTML = `<span>${icon('lock')} Sesja chroniona tokenem</span><span style="display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end"><button class="btn ghost sm" data-acc-logout="1">${icon('logout')}<span>Wyloguj się</span></button><button class="btn primary sm" data-acc-social="1">${icon('trophy')}<span>Ranking i czat</span></button></span>`;
    const social = $('[data-acc-social]', foot);
    if (social) social.addEventListener('click', () => openSocial('rank'));
    const logout = $('[data-acc-logout]', foot);
    if (logout) logout.addEventListener('click', async () => {
      logout.disabled = true;
      await doLogout();
    });
    return;
  }

  const mode = state.accountMode;
  head.innerHTML = `<span class="mh-ico">${icon('users')}</span><div><h2>${mode === 'register' ? 'Załóż konto bohatera' : 'Zaloguj się'}</h2><div class="mh-sub">Chmura, ranking, czat na żywo i obecność graczy w krainach</div></div>`;
  body.innerHTML = `
    <div class="auth-tabs">
      <button class="auth-tab${mode === 'login' ? ' active' : ''}" data-auth-mode="login">Logowanie</button>
      <button class="auth-tab${mode === 'register' ? ' active' : ''}" data-auth-mode="register">Rejestracja</button>
    </div>
    <form class="auth-form" id="accountForm" autocomplete="on" novalidate>
      <label class="auth-field"><span>Imię bohatera</span><input id="accName" name="username" maxlength="14" placeholder="np. Aldon" autocomplete="username" spellcheck="false" value="${esc(state.accountDraftName || '')}" /></label>
      <label class="auth-field"><span>Hasło</span><input id="accPass" name="password" type="password" maxlength="128" placeholder="co najmniej 6 znaków" autocomplete="${mode === 'register' ? 'new-password' : 'current-password'}" /></label>
      ${mode === 'register' ? `<label class="auth-field"><span>Powtórz hasło</span><input id="accPass2" type="password" maxlength="128" placeholder="jeszcze raz" autocomplete="new-password" /></label>` : ''}
      <div class="auth-error" id="accountError" hidden></div>
      <button class="btn primary" id="accSubmit" type="submit">${mode === 'register' ? 'Załóż konto i graj' : 'Zaloguj się'}</button>
    </form>
    <div class="account-guest-note">${icon('shield')}<span>${mode === 'register' ? 'Nazwy są unikalne. Konto „Kuba” otrzymuje panel administratora i jest wyłączone z rankingu.' : 'Bez konta grasz w trybie gościa — zapis zostaje w tej przeglądarce, a ranking i czat są tylko do czytania.'}</span></div>`;
  foot.innerHTML = `<span>${icon('cloud')} Hasła są solone i hashowane (scrypt).</span><button class="btn ghost sm" data-auth-close="1">Graj jako gość</button>`;

  $$('[data-auth-mode]', body).forEach(btn => btn.addEventListener('click', () => {
    const nameEl = $('#accName');
    state.accountDraftName = nameEl ? nameEl.value : '';
    state.accountMode = btn.dataset.authMode;
    state.accountMsg = '';
    renderModal();
  }));
  const setErr = (msg) => {
    const el = $('#accountError');
    if (!el) return;
    el.textContent = msg || '';
    el.hidden = !msg;
  };
  const form = $('#accountForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state.accountBusy) return;
    const name = ($('#accName')?.value || '').trim();
    const pass = $('#accPass')?.value || '';
    const pass2 = $('#accPass2')?.value || '';
    if (name.length < 3) { setErr('Imię bohatera musi mieć co najmniej 3 znaki.'); return; }
    if (pass.length < 6) { setErr('Hasło musi mieć co najmniej 6 znaków.'); return; }
    if (mode === 'register' && pass !== pass2) { setErr('Hasła nie są identyczne.'); return; }
    state.accountBusy = true;
    state.accountDraftName = name;
    const btn = $('#accSubmit');
    if (btn) { btn.disabled = true; btn.textContent = mode === 'register' ? 'Tworzę konto…' : 'Logowanie…'; }
    setErr('');
    try {
      const data = mode === 'register' ? await net.register(name, pass) : await net.login(name, pass);
      state.accountBusy = false;
      await onAuthSuccess(data, mode);
    } catch (err) {
      state.accountBusy = false;
      if (btn) { btn.disabled = false; btn.textContent = mode === 'register' ? 'Załóż konto i graj' : 'Zaloguj się'; }
      setErr(err.message || 'Nie udało się połączyć z serwerem.');
      audio.error();
    }
  });
  const close = $('[data-auth-close]', foot);
  if (close) close.addEventListener('click', () => closeModal());
}

async function onAuthSuccess(data, mode) {
  state.accountMsg = '';
  state.accountDraftName = '';
  state.cloudConflictNotified = false;
  const acc = net.account;
  let msg;
  if (state.screen === 'game' && game?.player && !game.player.dead) {
    // An active session wins over the cloud copy — push it right away.
    game.player.name = acc.name;
    const ok = writeSave(true);
    if (ok) await net.flushSaveNow();
    msg = `Zalogowano jako ${acc.name} — bieżąca sesja została zsynchronizowana z chmurą.`;
  } else {
    const local = readSave();
    const cloud = data?.save || null;
    if (cloud && (!local || (cloud.savedAt || 0) > (local.savedAt || 0))) {
      adoptCloudSave(cloud);
      msg = `Zalogowano jako ${acc.name}. Wczytano nowszy zapis z chmury.`;
    } else if (local) {
      net.queueSave(local, 0);
      msg = `Zalogowano jako ${acc.name}. Lokalny zapis trafił do chmury.`;
    } else {
      msg = `Zalogowano jako ${acc.name}. ${mode === 'register' ? 'Konto utworzone — czas na przygodę!' : 'Miłej przygody!'}`;
    }
  }
  updateAccountUi();
  refreshLandingMeta();
  closeModal(true);
  toast(msg, 'loot');
  addLog(msg, 'xp');
  if (state.screen === 'game' && game?.player && !game.player.dead) {
    if (net.account) net.startPresence(presencePayload);
    state.lastSaveAt = performance.now();
    updateHUD(performance.now(), true);
  }
  // Refresh public stats in the background so the next modal open is instant.
  net.fetchLeaderboard('level').catch(() => {});
}

async function doLogout() {
  const name = net.account?.name || '';
  await net.logout();
  net.stopPresence();
  state.remotePlayers.clear();
  state.accountMode = 'login';
  state.accountDraftName = '';
  state.unreadChat = 0;
  state.cloudStatus = 'idle';
  updateOnlineBadge();
  updateAccountUi();
  refreshLandingMeta();
  closeModal(true);
  toast(name ? `Wylogowano (${name}). Grasz dalej w trybie gościa.` : 'Wylogowano.', 'info');
}

// ── community: leaderboard, online players & chat ──────────
const RANK_METRICS = [['level', 'Poziom'], ['xp', 'Doświadczenie'], ['quests', 'Zadania'], ['wealth', 'Bogactwo'], ['kills', 'Zabójstwa']];
const CHAT_CHANNEL_META = [
  { id: 'swiat', label: 'Świat', hint: 'Rozmowy wszystkich graczy' },
  { id: 'kraina', label: 'Kraina', hint: 'Pomoc i ekipy w krainach' },
  { id: 'handel', label: 'Handel', hint: 'Ogłoszenia handlowe' },
  { id: 'gildia', label: 'Gildia', hint: 'Rekrutacja i życie gildii' },
];

function channelLabel(id) { return CHAT_CHANNEL_META.find(c => c.id === id)?.label || id; }
function classifiedText(n) { return `${n} ${n === 1 ? 'sklasyfikowany' : 'sklasyfikowanych'}`; }
function clsLabel(id) { return CLASSES[id]?.name || 'Wędrowiec'; }
function clsColor(id) { return CLASSES[id]?.color || '#f0c977'; }
function chatTime(at) {
  try { return new Date(at).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }); }
  catch { return ''; }
}

function openSocial(tab = 'rank') {
  audio.click();
  if (['rank', 'chat'].includes(tab)) state.social.tab = tab;
  state.social.error = '';
  if (state.social.tab === 'chat') state.unreadChat = 0;
  updateOnlineBadge();
  openModal('social', { tab: state.social.tab });
  loadSocialData();
}

async function loadSocialData() {
  state.social.loading = true;
  const tabAtStart = state.social.tab;
  const channelAtStart = state.social.channel;
  const jobs = [];
  if (tabAtStart === 'rank') jobs.push(net.fetchLeaderboard(state.social.metric));
  if (tabAtStart === 'chat') jobs.push(net.fetchChat(channelAtStart));
  if (!net.connected) jobs.push(net.fetchPlayers());
  try {
    await Promise.all(jobs);
    state.social.error = '';
  } catch (err) {
    state.social.error = err?.message || 'Serwer społeczności jest chwilowo niedostępny.';
  } finally {
    state.social.loading = false;
    if (state.modal === 'social') {
      updateSocialErrorUi();
      // Don't remount the chat form after a slow fetch — it would steal focus
      // and erase whatever the player has already typed into the composer.
      if (state.social.tab === tabAtStart) {
        if (state.social.tab === 'chat') {
          if (state.social.channel === channelAtStart) refreshChatList(true);
        } else {
          renderSocialContent();
        }
      }
      updateOnlineBadge();
      updateSocialPresenceUi();
    }
  }
}

function updateSocialErrorUi() {
  const el = $('#socialError');
  if (!el) return;
  el.textContent = state.social.error || '';
  el.hidden = !state.social.error;
}

function socialSubText() {
  const online = net.presence?.online || 0;
  const conn = net.connected ? 'czat na żywo' : net.account ? (net.streamState === 'connecting' ? 'łączenie…' : 'ponowne łączenie…') : 'tryb gościa';
  return `${online} ${online === 1 ? 'gracz' : 'graczy'} online · ${net.account ? `konto: ${esc(net.account.name)}` : 'możesz czytać publiczne dane'} · ${conn}`;
}

function renderSocialModal() {
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.classList.add('wide');
  const acc = net.account;
  head.innerHTML = `<span class="mh-ico">${icon('users')}</span><div><h2>Społeczność Eldorii</h2><div class="mh-sub" id="socialSub">${socialSubText()}</div></div>`;
  const tab = state.social.tab;
  body.innerHTML = `
    <div class="social-tabs">
      <button class="social-tab${tab === 'rank' ? ' active' : ''}" data-social-tab="rank">${icon('trophy')}<span>Ranking</span></button>
      <button class="social-tab${tab === 'chat' ? ' active' : ''}" data-social-tab="chat">${icon('chat')}<span>Czat</span></button>
      <span class="social-live" id="socialLive">${net.connected ? '<i></i>na żywo' : 'offline'}</span>
    </div>
    <div class="social-error" id="socialError" ${state.social.error ? '' : 'hidden'}>${esc(state.social.error || '')}</div>
    <div class="social-content" id="socialContent"></div>`;
  renderSocialContent();
  $$('[data-social-tab]', body).forEach(btn => btn.addEventListener('click', () => {
    const next = btn.dataset.socialTab;
    if (next === state.social.tab) return;
    state.social.tab = next;
    state.social.error = '';
    if (next === 'chat') state.unreadChat = 0;
    renderSocialModal();
    updateOnlineBadge();
    loadSocialData();
  }));
  foot.innerHTML = acc
    ? `<span>${icon('cloud')} ${esc(acc.name)} · ranking i czat na żywo</span><span style="display:flex;gap:7px"><button class="btn ghost sm" data-social-account="1">${icon('shield')}<span>Konto</span></button><button class="btn primary sm" data-social-close="1">Wróć</button></span>`
    : `<span>${icon('users')} Tryb gościa — zaloguj się, aby pisać i trafić do rankingu.</span><span style="display:flex;gap:7px"><button class="btn gold sm" data-social-login="1">Zaloguj się</button><button class="btn ghost sm" data-social-close="1">Zamknij</button></span>`;
  const close = $('[data-social-close]', foot); if (close) close.addEventListener('click', () => closeModal());
  const accBtn = $('[data-social-account]', foot); if (accBtn) accBtn.addEventListener('click', () => openAccount());
  const login = $('[data-social-login]', foot); if (login) login.addEventListener('click', () => { state.accountMode = 'login'; openAccount(); });
}

function renderSocialContent() {
  const el = $('#socialContent');
  if (!el) return;
  if (state.social.tab === 'rank') {
    el.innerHTML = socialRankHtml();
    bindSocialRank(el);
  } else {
    el.innerHTML = socialChatHtml();
    bindSocialChat(el);
    scrollChatToBottom();
  }
}

// ── ranking ─────────────────────────────────────────────────
function rankValueText(m, metric) {
  if (metric === 'xp') return `${fmt(m.xpTotal || 0)} XP`;
  if (metric === 'quests') return `${m.quests || 0} zadań`;
  if (metric === 'wealth') return `${fmt(m.gold || 0)} zł`;
  if (metric === 'kills') return `${fmt(m.kills || 0)} zabójstw`;
  return `poziom ${m.level || 1}`;
}

function socialRankHtml() {
  const lb = net.leaderboard || {};
  const metric = state.social.metric;
  const labels = Object.keys(lb.metrics || {}).length ? lb.metrics : Object.fromEntries(RANK_METRICS);
  const metricChips = RANK_METRICS.filter(([id]) => labels[id]).map(([id, label]) =>
    `<button class="chip-btn${metric === id ? ' active' : ''}" data-metric="${id}">${esc(labels[id] || label)}</button>`).join('');
  const entries = lb.entries || [];
  const own = lb.own;
  const rows = entries.length ? entries.map((m, i) => {
    const rank = m.rank || i + 1;
    const medal = rank === 1 ? ' gold' : rank === 2 ? ' silver' : rank === 3 ? ' bronze' : '';
    const isOwn = net.account && m.id === net.account.id;
    const map = MAPS[m.map]?.name || 'Nieznana kraina';
    return `<div class="rank-row${medal}${isOwn ? ' own' : ''}">
      <span class="rk-pos">${rank === 1 ? '★' : rank}</span>
      <span class="rk-main">
        <span class="rk-name">${esc(m.name)}${m.online ? '<i class="rk-on" title="Online"></i>' : ''}${net.account && m.id === net.account.id ? '<em>Ty</em>' : ''}</span>
        <small><span style="color:${clsColor(m.cls)}">${esc(clsLabel(m.cls))}</span> · poz. ${m.level} · ${esc(map)}</small>
      </span>
      <span class="rk-val">${esc(rankValueText(m, metric))}<small>${m.gearScore ? `sprzęt ${Math.round(m.gearScore)}` : ''}</small></span>
    </div>`;
  }).join('') : `<div class="empty-note">${state.social.loading ? 'Wczytywanie rankingu…' : 'Nikt jeszcze nie zapisał postaci w chmurze. Bądź pierwszy!'}</div>`;
  const ownLine = own
    ? `<div class="rank-own">${icon('crown')}<span>Twoja pozycja w rankingu „${esc(labels[metric] || metric)}”: <b>#${own.rank}</b> z ${lb.total || '—'} · ${esc(rankValueText(own, metric))}</span></div>`
    : net.account
      ? `<div class="rank-own muted">${icon('cloud')}<span>Twoja postać pojawi się w rankingu po zapisie (automatycznie co kilka sekund lub w menu). Konto administratora „Kuba” nie jest klasyfikowane.</span></div>`
      : `<div class="rank-own muted">${icon('lock')}<span>Zaloguj się i zapisz postać, aby znaleźć się w rankingu.</span></div>`;
  const players = (net.presence?.players || []).filter(p => !net.account || p.id !== net.account.id);
  const onlineHtml = players.length ? players.slice(0, 16).map(p =>
    `<span class="online-chip" title="${esc(clsLabel(p.cls))} · poz. ${p.level}">
      <i style="background:${clsColor(p.cls)}"></i>
      <b>${esc(p.name)}</b><small>${p.level} · ${esc(MAPS[p.map]?.name || p.map)}</small>
    </span>`).join('') : `<span class="online-empty">${net.connected || !net.account ? 'Brak innych graczy online w tej chwili.' : 'Lista obecności jest niedostępna.'}</span>`;
  return `
    <div class="social-section-head"><span class="section-label" style="margin:0">Ranking — ${esc(labels[metric] || metric)}</span><span class="rank-total">${classifiedText(lb.total || entries.length)}</span></div>
    <div class="chip-row">${metricChips}</div>
    <div class="rank-list" id="socialRankList">${rows}</div>
    ${ownLine}
    <div class="section-label" style="margin-top:14px">Gracze online (${net.presence?.online || 0})</div>
    <div class="online-list" id="socialOnlineList">${onlineHtml}</div>
    <div class="rank-note">Ranking jest liczony po stronie serwera na podstawie zapisanych postaci — poziom, doświadczenie, ukończone zadania, złoto i zabójstwa. Znak <i class="rk-on"></i> oznacza gracza obecnie w grze.</div>`;
}

function bindSocialRank(root) {
  $$('[data-metric]', root).forEach(btn => btn.addEventListener('click', async () => {
    const metric = btn.dataset.metric;
    if (metric === state.social.metric) return;
    state.social.metric = metric;
    audio.click();
    state.social.loading = true;
    renderSocialContent();
    try {
      await net.fetchLeaderboard(metric);
      state.social.error = '';
    } catch (err) {
      state.social.error = err?.message || 'Nie udało się pobrać rankingu.';
    } finally {
      state.social.loading = false;
      if (state.modal === 'social' && state.social.tab === 'rank') {
        const sub = $('#socialError');
        if (sub) { sub.textContent = state.social.error; sub.hidden = !state.social.error; }
        renderSocialContent();
      }
    }
  }));
}

function updateSocialPresenceUi() {
  const sub = $('#socialSub');
  if (sub) sub.innerHTML = socialSubText();
  const live = $('#socialLive');
  if (live) live.innerHTML = net.connected ? '<i></i>na żywo' : 'offline';
  const list = $('#socialOnlineList');
  if (list) {
    const players = (net.presence?.players || []).filter(p => !net.account || p.id !== net.account.id);
    list.innerHTML = players.length ? players.slice(0, 16).map(p =>
      `<span class="online-chip" title="${esc(clsLabel(p.cls))} · poz. ${p.level}">
        <i style="background:${clsColor(p.cls)}"></i>
        <b>${esc(p.name)}</b><small>${p.level} · ${esc(MAPS[p.map]?.name || p.map)}</small>
      </span>`).join('') : `<span class="online-empty">Brak innych graczy online w tej chwili.</span>`;
  }
  const headLabel = $('.social-section-head .rank-total');
  if (headLabel) {
    const lb = net.leaderboard || {};
    headLabel.textContent = classifiedText(lb.total || (lb.entries || []).length);
  }
}

// ── chat ────────────────────────────────────────────────────
function socialChatHtml() {
  const ch = state.social.channel;
  const meta = CHAT_CHANNEL_META.find(c => c.id === ch) || CHAT_CHANNEL_META[0];
  const tabs = CHAT_CHANNEL_META.map(c => `<button class="chip-btn${c.id === ch ? ' active' : ''}" data-channel="${c.id}">${esc(c.label)}</button>`).join('');
  const composer = net.account
    ? `<form class="chat-form" id="socialChatForm" autocomplete="off">
        <input id="socialChatInput" maxlength="200" placeholder="Napisz na kanale ${esc(meta.label)}…" autocomplete="off" spellcheck="false" />
        <button class="btn primary sm" id="socialSendBtn" type="submit">${icon('send')}<span>Wyślij</span></button>
      </form>
      <div class="chat-hint" id="socialChatHint"><span>Kanał: ${esc(meta.label)} — ${esc(meta.hint)}.</span><span id="chatCount">0/200</span></div>`
    : `<div class="chat-login"><span>${icon('lock')} Zaloguj się, aby pisać na czacie publicznym.</span><button class="btn gold sm" data-social-login="1">Zaloguj się</button></div>`;
  return `
    <div class="chip-row">${tabs}</div>
    <div class="chat-list" id="socialChatList"></div>
    ${composer}`;
}

function chatMessagesHtml() {
  const ch = state.social.channel;
  const msgs = (net.chat || []).filter(m => m.channel === ch).slice(-90);
  if (!msgs.length) {
    return `<div class="chat-empty">${state.social.loading ? 'Wczytywanie wiadomości…' : `Cisza na kanale „${esc(channelLabel(ch))}”. Napisz pierwszą wiadomość!`}</div>`;
  }
  return msgs.map(m => {
    const own = net.account && m.accountId === net.account.id;
    return `<div class="chat-msg${own ? ' own' : ''}">
      <span class="cm-time">${esc(chatTime(m.at))}</span>
      <span class="cm-body">
        <span class="cm-who" style="color:${clsColor(m.cls)}">${esc(m.name)}<small>${esc(clsLabel(m.cls))} · poz. ${m.level}</small></span>
        <span class="cm-text">${esc(m.text)}</span>
      </span>
    </div>`;
  }).join('');
}

function refreshChatList(scroll = false) {
  const list = $('#socialChatList');
  if (!list) return;
  list.innerHTML = chatMessagesHtml();
  if (scroll) scrollChatToBottom(); else scrollChatToBottom();
}

function scrollChatToBottom() {
  const list = $('#socialChatList');
  if (list) list.scrollTop = list.scrollHeight;
}

function bindSocialChat(root) {
  $$('[data-channel]', root).forEach(btn => btn.addEventListener('click', async () => {
    const ch = btn.dataset.channel;
    if (ch === state.social.channel) return;
    state.social.channel = ch;
    state.social.error = '';
    audio.click();
    const input = $('#socialChatInput');
    if (input) state.social.msg = input.value;
    renderSocialContent();
    try { await net.fetchChat(ch); }
    catch (err) { state.social.error = err?.message || 'Nie udało się pobrać czatu.'; }
    if (state.modal === 'social' && state.social.tab === 'chat') {
      const sub = $('#socialError');
      if (sub) { sub.textContent = state.social.error; sub.hidden = !state.social.error; }
      refreshChatList(true);
      const inp = $('#socialChatInput');
      if (inp && state.social.msg) { inp.value = state.social.msg; state.social.msg = ''; updateChatCount(); }
    }
  }));
  const login = $('[data-social-login]', root);
  if (login) login.addEventListener('click', () => { state.accountMode = 'login'; openAccount(); });
  const form = $('#socialChatForm');
  if (!form) return;
  const input = $('#socialChatInput');
  const count = $('#chatCount');
  const hint = $('#socialChatHint');
  const updateCount = () => { if (count && input) count.textContent = `${input.value.length}/200`; };
  updateCount();
  if (input) {
    input.value = state.social.msg || '';
    state.social.msg = '';
    input.addEventListener('input', updateCount);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
    setTimeout(() => { if (state.modal === 'social') input.focus({ preventScroll: true }); }, 50);
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!net.account) { openAccount(); return; }
    const text = (input?.value || '').trim();
    if (!text) { input?.focus(); return; }
    if (text.length > 200) return;
    const btn = $('#socialSendBtn');
    if (btn) btn.disabled = true;
    try {
      await net.sendChat(state.social.channel, text);
      if (input) input.value = '';
      updateCount();
      if (hint) hint.firstElementChild.textContent = `Kanał: ${channelLabel(state.social.channel)} — wysłano.`;
      refreshChatList(true);
    } catch (err) {
      if (hint) hint.firstElementChild.textContent = err?.message || 'Nie udało się wysłać wiadomości.';
      audio.error();
    } finally {
      if (btn) btn.disabled = false;
      input?.focus({ preventScroll: true });
    }
  });
}

function updateChatCount() {
  const input = $('#socialChatInput'), count = $('#chatCount');
  if (input && count) count.textContent = `${input.value.length}/200`;
}

// ── death ───────────────────────────────────────────────────
function renderDeathModal() {
  const panel = $('#modalPanel'), head = $('#modalHead'), body = $('#modalBody'), foot = $('#modalFoot');
  panel.classList.add('narrow');
  head.style.display = 'none';
  const lost = game.deathLost || 0;
  body.innerHTML = `<div class="death-panel">
    <div class="d-skull">${icon('skull')}</div>
    <h2>POLEGŁEŚ</h2>
    <p>Mrok pochłonął twoją postać, ale Kamień Podróży przywróci cię do obozu. Za uzdrowienie zapłacisz częścią złota.</p>
    <div class="d-loss">${icon('coin')} Stracone złoto: ${fmt(lost)}</div>
    <div><button class="btn primary lg" data-respawn="1">Odrodź się w obozie</button></div>
  </div>`;
  foot.innerHTML = '<span>Wskazówka: wracaj do obozu, by uzupełnić zdrowie i manę.</span>';
  const btn = $('[data-respawn]', body);
  if (btn) btn.addEventListener('click', () => {
    game.respawn();
    closeModal(true);
    state.questDirty = true;
    state.targetMob = null;
    writeSave();
  });
}

// ══════════════════════════════════════════════════════════════
// game events
// ══════════════════════════════════════════════════════════════
function onGameEvent(type, data = {}) {
  if (type === 'gameStarted') {
    state.questDirty = true;
  } else if (type === 'banner') {
    showBanner(data.title, data.subtitle);
  } else if (type === 'toast') {
    toast(data.text, data.kind || 'info');
    if (data.kind === 'loot') addLog(data.text, 'loot');
  } else if (type === 'levelup') {
    showLevelUp(data.level, data.unlocked || []);
    addLog(`Poziom ${data.level}! ${data.unlocked?.length ? 'Nowa umiejętność: ' + data.unlocked.map(a => a.name).join(', ') : ''}`, 'xp');
  } else if (type === 'kill') {
    const m = data.mob;
    addLog(`Pokonano ${m.def.name} (+${m.xp} XP)`, 'xp');
    if (m.elite) toast(`${m.def.name} pokonany!`, 'boss');
    state.questDirty = true;
    state.saveDirtyAt = performance.now();
  } else if (type === 'death') {
    openModal('death', {}, { locked: true });
  } else if (type === 'interact') {
    updateInteractPrompt();
  } else if (type === 'questComplete') {
    state.questDirty = true;
    state.saveDirtyAt = present();
    addLog(`Ukończono zadanie: ${data.quest.title}`, 'loot');
  } else if (type === 'questProgress') {
    state.questDirty = true;
  } else if (type === 'map') {
    state.questDirty = true;
    state.targetMob = null;
    if (data.map) {
      $('#zoneName').textContent = data.map.name;
      $('#zoneLvl').textContent = `${data.map.level[0]}–${data.map.level[1]}`;
      $('#miniRegion').textContent = data.map.name;
    }
    updateInteractPrompt();
  } else if (type === 'dirty') {
    state.questDirty = true;
    state.saveDirtyAt = present();
  } else if (type === 'respawned') {
    state.questDirty = true;
  }
}
function present() { return performance.now(); }

function updateInteractPrompt() {
  const el = $('#interactPrompt');
  if (!el || !game) return;
  if (game.nearNpc) {
    const npc = game.nearNpc;
    $('#interactText').textContent = `Porozmawiaj: ${npc.name}`;
    el.hidden = false;
    const key = $('.key', el); if (key) key.textContent = 'E';
  } else if (game.nearObelisk) {
    $('#interactText').textContent = 'Kamień Podróży — podróżuj';
    el.hidden = false;
    const key = $('.key', el); if (key) key.textContent = 'E';
  } else {
    el.hidden = true;
  }
}

// ══════════════════════════════════════════════════════════════
// multiplayer presence & live community events
// ══════════════════════════════════════════════════════════════
function presencePayload() {
  if (!game?.player || !game.mapId) return null;
  const p = game.player;
  return {
    map: game.mapId,
    x: Math.round(p.x * 10) / 10,
    y: Math.round(p.y * 10) / 10,
    dir: p.dir || 1,
    moving: !!p.moving,
    cls: p.cls,
    level: p.level,
    hp: Math.max(0, Math.round(p.hp)),
  };
}

function syncRemotePlayers(dt) {
  if (!game?.mapId) return;
  const me = net.account?.id;
  const seen = new Set();
  for (const p of net.presence?.players || []) {
    if (p.id === me || p.map !== game.mapId) continue;
    seen.add(p.id);
    let rp = state.remotePlayers.get(p.id);
    if (!rp) {
      rp = {
        id: p.id, name: p.name, cls: CLASSES[p.cls] ? p.cls : 'warrior', level: p.level || 1,
        x: p.x, y: p.y, targetX: p.x, targetY: p.y, dir: p.dir || 1, moving: false, hp: p.hp ?? 1,
        phase: ((p.id ? p.id.charCodeAt(0) : 1) % 10) * 0.7,
      };
      state.remotePlayers.set(p.id, rp);
    } else {
      rp.name = p.name;
      rp.cls = CLASSES[p.cls] ? p.cls : 'warrior';
      rp.level = p.level || 1;
      rp.targetX = p.x; rp.targetY = p.y;
      rp.dir = p.dir || 1; rp.hp = p.hp ?? 1;
    }
  }
  for (const id of [...state.remotePlayers.keys()]) {
    if (!seen.has(id)) state.remotePlayers.delete(id);
  }
  const k = 1 - Math.exp(-Math.max(0, dt) * 7);
  for (const rp of state.remotePlayers.values()) {
    const dx = rp.targetX - rp.x, dy = rp.targetY - rp.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 460) { rp.x = rp.targetX; rp.y = rp.targetY; rp.moving = false; }
    else if (dist > 1.5) {
      rp.x += dx * k; rp.y += dy * k;
      rp.moving = dist > 5;
      rp.phase += dt * 9;
    } else {
      rp.moving = false;
    }
    if (rp.moving && Math.abs(dx) > 2) rp.dir = dx >= 0 ? 1 : -1;
  }
}

function wireNet() {
  net.on('auth', () => { updateAccountUi(); });
  net.on('connection', () => {
    updateAccountUi();
    updateOnlineBadge();
    updateSocialPresenceUi();
  });
  net.on('presence', () => {
    updateOnlineBadge();
    updateSocialPresenceUi();
  });
  net.on('leaderboard', () => {
    if (state.modal === 'social' && state.social.tab === 'rank') {
      updateSocialPresenceUi();
      renderSocialContent();
    }
  });
  net.on('chatlog', () => {
    if (state.modal === 'social' && state.social.tab === 'chat') refreshChatList(true);
  });
  net.on('chat', (msg) => {
    if (!msg) return;
    const inChat = state.modal === 'social' && state.social.tab === 'chat' && state.social.channel === msg.channel;
    if (inChat) { refreshChatList(true); return; }
    if (state.screen === 'game' && game?.player) {
      addLog(`[${channelLabel(msg.channel)}] ${msg.name}: ${msg.text}`);
      const own = net.account && msg.accountId === net.account.id;
      if (!own) { state.unreadChat = Math.min(99, state.unreadChat + 1); updateOnlineBadge(); }
    }
  });
  net.on('saved', () => {
    state.cloudSavedAt = Date.now();
    state.cloudStatus = 'saved';
    updateAccountUi();
    const sub = $('#socialSub'); if (sub) sub.innerHTML = socialSubText();
  });
  net.on('saveError', () => {
    state.cloudStatus = 'error';
    updateAccountUi();
  });
  net.on('cloudConflict', (save) => {
    if (!save) return;
    if (state.screen === 'landing' && !game?.active) {
      if (adoptCloudSave(save)) { refreshLandingMeta(); updateAccountUi(); }
      return;
    }
    if (!state.cloudConflictNotified) {
      state.cloudConflictNotified = true;
      toast('W chmurze jest nowszy zapis z innego urządzenia — bieżąca sesja nie nadpisze tamtego zapisu.', 'warn');
    }
  });
}

async function restoreSession() {
  try {
    const data = await net.restore();
    if (data) {
      const local = readSave();
      const cloud = data.save;
      if (cloud && (!local || (cloud.savedAt || 0) > (local.savedAt || 0))) {
        adoptCloudSave(cloud);
        state.cloudStatus = 'saved';
      } else if (local && (!cloud || (local.savedAt || 0) > (cloud.savedAt || 0))) {
        net.queueSave(local, 0);
      }
    }
  } catch { /* offline: guest mode keeps working */ }
  updateAccountUi();
  refreshLandingMeta();
}

// ══════════════════════════════════════════════════════════════
// ambient world chat (MMO flavour — guests only, real chat replaces it)
// ══════════════════════════════════════════════════════════════
function maybeWorldChat(now) {
  if (net.account) return;
  if (now - state.lastChatAt < 17000) return;
  state.lastChatAt = now;
  if (state.modal || state.screen !== 'game' || !game?.player || game.player.dead) return;
  const [channel, who, text] = WORLD_CHAT[state.chatIdx % WORLD_CHAT.length];
  state.chatIdx++;
  addLog(`[${channel}] ${who}: ${text}`);
  // occasionally drop a small gift to a random active player like a busy MMO world
  if (state.chatIdx % 5 === 0) {
    addLog('[Świat] Nadeszła fala energii — twoje zdrowie i mana regenerują się szybciej.', 'xp');
  }
}

// ══════════════════════════════════════════════════════════════
// canvas sizing & main loop
// ══════════════════════════════════════════════════════════════
const IS_COARSE = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

function resizeCanvas(force = false) {
  if (!canvas) return;
  // Re-paint cached portraits only when their CSS box changed (orientation
  // switch, responsive breakpoint); otherwise this is a fast no-op.
  refreshPortraits();
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(320, Math.round(rect.width || window.innerWidth));
  const h = Math.max(240, Math.round(rect.height || window.innerHeight));
  // Phones get a slightly lower internal resolution cap: a full-screen canvas
  // at DPR 3 is 4-5x the pixels and was the main cause of entry/frame stutter.
  // state.quality is lowered automatically when frames run long (see frame()).
  const dprCap = (IS_COARSE ? 1.5 : 2) * state.quality;
  const dpr = Math.max(0.75, Math.min(window.devicePixelRatio || 1, dprCap));
  const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
  // Only reallocate the canvas when the pixel size actually changed. Resetting
  // canvas.width/height clears it, which caused flicker on mobile browsers
  // where the address bar / on-screen keyboard fires a burst of resize events.
  if (!force && canvas.width === pw && canvas.height === ph && state.canvasW === w && state.canvasH === h && state.dpr === dpr) return;
  state.canvasW = w; state.canvasH = h; state.dpr = dpr;
  state.viewW = w; state.viewH = h;
  if (canvas.width !== pw) canvas.width = pw;
  if (canvas.height !== ph) canvas.height = ph;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // configure ability buttons for touch vs keyboard labels
  updateControlHints();
}

function updateControlHints() {
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const name = document.body.dataset.input || (coarse ? 'touch' : 'keyboard');
  const atkHint = $('#btnAttack i');
  if (atkHint) atkHint.textContent = name === 'touch' ? 'Atak' : 'Spacja';
  const qKey = $('#interactPrompt .key');
  if (qKey) qKey.textContent = name === 'touch' ? '•' : 'E';
}

let frameRaf = 0;
function scheduleFrame() {
  if (frameRaf || document.hidden || state.screen !== 'game' || state.modal) return;
  frame.last = performance.now();
  frameRaf = requestAnimationFrame(frame);
}

function frame(now) {
  frameRaf = 0;
  // The loop only runs while the world is actually visible: landing screen and
  // open modals need no canvas repaints and previously burned phone battery /
  // stole GPU time from the UI.
  if (document.hidden || state.screen !== 'game' || state.modal) return;
  const rawMs = now - frame.last;
  const dt = Math.min(Math.max(rawMs / 1000, 0), 0.05);
  frame.last = now;
  // Schedule the next frame first: a single unexpected error during update or
  // render must never stop the loop permanently (which froze the whole game).
  frameRaf = requestAnimationFrame(frame);
  try {
    if (!game) return;
    if (rawMs > 0 && rawMs < 100) {
      state.perfAcc += rawMs;
      state.perfFrames++;
      if (state.perfFrames >= 30) {
        const avg = state.perfAcc / state.perfFrames;
        state.perfAcc = 0; state.perfFrames = 0;
        // Step the internal resolution down (never up, to avoid oscillation)
        // when the device cannot hold ~55 fps. At the 0.56 floor a 390px phone
        // renders at ~328 physical pixels wide — soft but still fluid even on
        // older mobile GPUs in landscape.
        if (avg > 18.8 && state.quality > 0.56) {
          state.quality = Math.max(0.56, state.quality - 0.14);
          resizeCanvas();
        }
      }
    }
    game.update(dt || 0.016);
    if (game.player && game.map) {
      syncRemotePlayers(dt || 0.016);
      ctx.save();
      renderGame(ctx, game, state.canvasW, state.canvasH, [...state.remotePlayers.values()]);
      ctx.restore();
      updateHUD(now);
    }
    maybeWorldChat(now);
    if (now - state.lastSaveAt > 9000 && !game.player?.dead) {
      state.lastSaveAt = now;
      writeSave(true);
    }
  } catch (err) {
    // Keep the game loop alive even if a transient draw error occurs.
    console.error('Eldoria frame error', err);
  }
}
frame.last = performance.now();

// ══════════════════════════════════════════════════════════════
// boot
// ══════════════════════════════════════════════════════════════
function boot() {
  canvas = $('#gameCanvas');
  ctx = canvas.getContext('2d');
  game = new Game(audio, onGameEvent);
  hydrateIcons();
  buildLanding();
  bindKeyboard();
  bindTouchControls();
  wireNet();
  cacheHudEls();
  // Start touch devices a little below the raw 1.5x cap: the adaptive loop
  // can lower it further on weak phones, while this keeps the first frames
  // fluid on mid-range hardware from the start.
  if (IS_COARSE) state.quality = 0.88;
  resizeCanvas();
  void restoreSession();

  // Coalesce resize bursts (keyboard dismissal, mobile address bar) into one
  // rAF-aligned canvas update so the view never flickers.
  let resizeRaf = 0;
  const scheduleResize = () => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => { resizeRaf = 0; resizeCanvas(); });
  };
  window.addEventListener('resize', scheduleResize);
  window.addEventListener('orientationchange', () => setTimeout(() => { resizeCanvas(); scheduleResize(); }, 120));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.screen === 'game') writeSave(true);
    if (!document.hidden && state.screen === 'game') scheduleFrame();
  });
  window.addEventListener('pagehide', () => { if (state.screen === 'game') writeSave(true); });
  window.addEventListener('beforeunload', () => { if (state.screen === 'game') writeSave(true); });
  // prevent double-tap-zoom & pull-to-refresh gestures on the play surface
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('touchmove', (e) => {
    if (state.screen === 'game' && !e.target.closest('.modal-body')) e.preventDefault();
  }, { passive: false });

  refreshLandingMeta();
  // Keep the generative score scheduling notes independently of the render
  // loop: the world loop pauses during modals and on the landing screen.
  setInterval(() => { if (!document.hidden) audio.tick(); }, 250);
  // Debug handle (useful for automated smoke tests and curious players).
  window.__eldoria = { get game() { return game; }, state, audio, net, writeSave, openNpc, openShop, openQuests, openBag, openMap, openAdmin, openMenu, openAccount, openSocial };
  // Warm up the first region while the player looks at the landing screen so
  // pressing Start does not block the main thread on terrain generation.
  const warm = () => { try { getWorld('meadow'); } catch { /* retried on demand */ } };
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(warm, { timeout: 250 });
  else setTimeout(warm, 120);
}

boot();
