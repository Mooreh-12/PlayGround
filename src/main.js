// ELDORIA ONLINE — application shell, HUD, touch controls and panels.
import {
  CLASSES, GEAR, GEAR_SLOTS, POTIONS, QUEST_ITEMS, RARITY, SAVE_KEY, MAX_LEVEL, xpNeeded,
} from './data-core.js';
import { MAPS, NPCS, MAP_ORDER, MOBS, WORLD_CHAT } from './data-world.js';
import { QUESTS } from './data-quests.js';
import { GameAudio } from './audio.js';
import { Game } from './game.js';
import { getWorld } from './world.js';
import { renderGame } from './render.js';
import { renderPortrait } from './art-heroes.js';
import { icon } from './icons.js';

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
  lastPortraitAt: 0,
  lastMarkerAt: 0,
  lastTrackerAt: 0,
  lastChatAt: 0,
  chatIdx: 0,
  bannerTimer: 0,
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
  $('#heroName').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); audio.init(); startNewGame(); } });
  updateSoundButtons();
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
  drawLandingPortrait(performance.now());
}

function drawLandingPortrait(now) {
  if (!landingPortraitCanvas) return;
  renderPortrait(landingPortraitCanvas, 'hero', state.selectedClass, now / 1000);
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
  const name = ($('#heroName').value || '').trim() || 'Aldon';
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
}

function backToLanding() {
  writeSave();
  closeModal(true);
  if (game) { game.active = false; }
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
  $$('.cbtn.ability', cluster).forEach(btn => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (state.modal || !game) return;
      game.castAbility(Number(btn.dataset.ab));
      flashButton(btn);
    });
  });
  updateHUD(performance.now(), true);
  renderMiniMap();
}

function setText(el, text) { if (el && el.textContent !== text) el.textContent = text; }
function setBar(el, pct) { if (!el) return; const v = `${clamp(pct, 0, 1) * 100}%`; if (el.style.width !== v) el.style.width = v; }

function updateHUD(now, force = false) {
  if (!game || !game.player || state.screen !== 'game') return;
  const p = game.player, cls = CLASSES[p.cls];
  // bars
  setBar($('#pfHp'), p.hp / p.maxHp);
  setText($('#pfHpText'), `${Math.max(0, Math.ceil(p.hp))} / ${p.maxHp}`);
  setBar($('#pfMana'), p.mana / p.maxMana);
  setText($('#pfManaText'), `${Math.max(0, Math.floor(p.mana))} / ${p.maxMana}`);
  const need = xpNeeded(p.level);
  setBar($('#pfXp'), p.level >= MAX_LEVEL ? 1 : p.xp / need);
  setText($('#pfLvl'), String(p.level));
  setText($('#pfGold'), fmt(p.gold));
  setText($('#pfTitle'), p.title || '');
  setText($('#cntHpPot'), String((p.potions.potion_hp || 0) + (p.potions.potion_hp2 || 0)));
  setText($('#cntMpPot'), String((p.potions.potion_mp || 0) + (p.potions.potion_mp2 || 0)));
  const hpBtn = $('#btnPotionHp'), mpBtn = $('#btnPotionMp');
  if (hpBtn) hpBtn.classList.toggle('off', !((p.potions.potion_hp || 0) + (p.potions.potion_hp2 || 0)));
  if (mpBtn) mpBtn.classList.toggle('off', !((p.potions.potion_mp || 0) + (p.potions.potion_mp2 || 0)));

  // target frame
  const tf = $('#targetFrame');
  const t = game.target && !game.target.dead ? game.target : null;
  if (t) {
    tf.hidden = false;
    setText($('#tfName'), t.def.name);
    setText($('#tfLvl'), `Poz. ${t.level}`);
    setBar($('#tfHp'), t.hp / t.maxHp);
    const sub = $('#tfSub');
    const goldTxt = t.def.gold ? `${t.def.gold[0]}–${t.def.gold[1]} zł` : '';
    const subTxt = `${t.elite ? '★ Elita · ' : ''}Nagroda: ${t.xp} XP${goldTxt ? ` · ${goldTxt}` : ''}`;
    setText(sub, subTxt);
    sub.style.color = t.elite ? '#ffcf8e' : 'var(--muted)';
  } else if (!tf.hidden) {
    tf.hidden = true;
  }

  // ability cooldowns
  const abBtns = state.abilityBtns || [];
  abBtns.forEach((btn, i) => {
    const a = cls.abilities[i];
    if (!a) return;
    const cd = p.cooldowns[a.id] || 0;
    const cdEl = btn.querySelector('.cd');
    const locked = p.level < a.lvl;
    const noMana = p.mana < a.mana;
    btn.classList.toggle('ready-glow', !locked && cd <= 0 && !noMana);
    btn.classList.toggle('active', p.buffs.some(b => b.id === 'warcry') && a.id === 'warcry');
    if (cd > 0) { cdEl.hidden = false; cdEl.textContent = cd >= 1 ? Math.ceil(cd) : cd.toFixed(1); }
    else if (!cdEl.hidden) cdEl.hidden = true;
    let lock = btn.querySelector('.lvl-req');
    if (locked && !lock) {
      lock = document.createElement('span'); lock.className = 'lvl-req'; lock.textContent = `Poz. ${a.lvl}`; btn.appendChild(lock);
    } else if (!locked && lock) lock.remove();
  });

  // portrait animation (~8 fps)
  if (pfPortraitCanvas && now - state.lastPortraitAt > 120) {
    state.lastPortraitAt = now;
    renderPortrait(pfPortraitCanvas, 'hero', p.cls, now / 1000);
  }

  // minimap (10 fps)
  if (miniCanvas && now - state.lastMiniAt > 95) { state.lastMiniAt = now; renderMiniMap(); }
  const coords = $('#miniCoords');
  if (coords) setText(coords, `${Math.round(p.x)}, ${Math.round(p.y)}`);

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
    const badge = $('#questBadge');
    const total = readyCount || active.length;
    if (badge) {
      if (total > 0) { badge.hidden = false; badge.textContent = String(total); badge.classList.toggle('ready', readyCount > 0); }
      else badge.hidden = true;
    }
  }
}

function renderQuestTracker() {
  const wrap = $('#questTracker');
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
  if (cvs) renderPortrait(cvs, 'npc', npc.look, game.time);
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
      ${game.isAdmin() ? `<button class="menu-tile admin" data-m="admin">${icon('admin')}<span>Panel administratora<small>Kuba — złoto, poziomy, przedmioty, teleport</small></span></button>` : ''}
    </div>`;
  foot.innerHTML = `<span>Postęp zapisuje się automatycznie.</span><span style="display:flex;gap:7px"><button class="btn danger sm" data-m="title">Wróć do ekranu tytułowego</button><button class="btn primary sm" data-m="resume">Wróć do gry</button></span>`;
  $$('[data-m]', panel).forEach(btn => btn.addEventListener('click', () => {
    const m = btn.dataset.m;
    if (m === 'quests') openQuests();
    else if (m === 'bag') openBag();
    else if (m === 'travel') openMap();
    else if (m === 'sound') toggleSound();
    else if (m === 'save') { const ok = writeSave(true); toast(ok ? 'Postęp zapisany.' : 'Nie udało się zapisać.', ok ? 'loot' : 'warn'); state.lastSaveAt = performance.now() + 99999; }
    else if (m === 'help') openHelp('game');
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
      <div><span class="kbd">Zapis</span> Gra zapisuje się automatycznie w przeglądarce</div>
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
// ambient world chat (MMO flavour)
// ══════════════════════════════════════════════════════════════
function maybeWorldChat(now) {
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
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(320, Math.round(rect.width || window.innerWidth));
  const h = Math.max(240, Math.round(rect.height || window.innerHeight));
  // Phones get a slightly lower internal resolution cap: a full-screen canvas
  // at DPR 3 is 4-5x the pixels and was the main cause of entry/frame stutter.
  const dprCap = IS_COARSE ? 1.5 : 2;
  const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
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

function frame(now) {
  // Schedule the next frame first: a single unexpected error during update or
  // render must never stop the loop permanently (which froze the whole game).
  requestAnimationFrame(frame);
  const dt = Math.min(Math.max((now - frame.last) / 1000, 0), 0.05);
  frame.last = now;
  if (document.hidden) return;
  try {
    if (state.screen === 'game' && game) {
      // While a modal is open the world is paused; skip redrawing the canvas and
      // updating the HUD behind it, so the UI stays responsive on low-end phones.
      if (!state.modal) {
        game.update(dt || 0.016);
        if (game.player && game.map) {
          ctx.save();
          renderGame(ctx, game, state.canvasW, state.canvasH);
          ctx.restore();
          updateHUD(now);
        }
      }
      audio.tick();
      maybeWorldChat(now);
      if (now - state.lastSaveAt > 9000 && !game.player?.dead) {
        state.lastSaveAt = now;
        if (!state.modal) writeSave(true);
      }
    } else if (state.screen === 'landing' && landingPortraitCanvas && now - state.lastPortraitAt > 70) {
      state.lastPortraitAt = now;
      drawLandingPortrait(now);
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
  resizeCanvas();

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
    if (!document.hidden && state.screen === 'game') frame.last = performance.now();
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
  // Debug handle (useful for automated smoke tests and curious players).
  window.__eldoria = { get game() { return game; }, state, audio, openNpc, openShop, openQuests, openBag, openMap, openAdmin, openMenu };
  requestAnimationFrame(frame);
  // Warm up the first region while the player looks at the landing screen so
  // pressing Start does not block the main thread on terrain generation.
  const warm = () => { try { getWorld('meadow'); } catch { /* retried on demand */ } };
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(warm, { timeout: 1200 });
  else setTimeout(warm, 300);
}

boot();
