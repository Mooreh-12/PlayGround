// ---------------------------------------------------------------------------
// Kroniki Aetherii — stan postaci, ekwipunek, questy i ekonomia (logika czysta)
// ---------------------------------------------------------------------------
import {
  CLASSES, ITEMS, QUESTS, MAX_LEVEL, xpToNext, clamp, classWeapon,
} from '../data.js';

export const SAVE_KEY = 'kroniki-aetherii-save-v1';
export const INV_MAX = 30;
export const ATTR_KEYS = ['str', 'agi', 'vit', 'int'];
export const MAX_FORGE_PLUS = 10;

// ---------------------------------------------------------------------------
// Pomocnicze
// ---------------------------------------------------------------------------
export function itemDef(itemOrId) {
  const id = typeof itemOrId === 'string' ? itemOrId : itemOrId?.id;
  return id ? ITEMS[id] || null : null;
}

export function itemSlot(item) {
  const d = itemDef(item);
  if (!d) return null;
  return d.slot && ['weapon', 'armor', 'trinket'].includes(d.slot) ? d.slot : null;
}

export function itemTypeLabel(item) {
  const d = itemDef(item);
  if (!d) return '';
  if (d.slot === 'weapon') return 'Broń';
  if (d.slot === 'armor') return 'Zbroja';
  if (d.slot === 'trinket') return 'Amulet';
  if (d.type === 'consumable') return 'Mikstura';
  if (d.type === 'fish') return 'Ryba';
  return 'Materiał';
}

export function slotLabel(slot) {
  return slot === 'weapon' ? 'Broń' : slot === 'armor' ? 'Zbroja' : slot === 'trinket' ? 'Amulet' : 'Puste';
}

// ---------------------------------------------------------------------------
// Tworzenie / normalizacja stanu
// ---------------------------------------------------------------------------
export function createNewState(nick, cls) {
  const c = CLASSES[cls] || CLASSES.warrior;
  return {
    version: 2,
    nick,
    cls: c.id,
    level: 1,
    xp: 0,
    gold: 60,
    hp: c.base.hp,
    mp: c.base.mp,
    attrs: { str: 0, agi: 0, vit: 0, int: 0 },
    attrPoints: 0,
    inventory: [
      { id: 'hp_small', qty: 2, plus: 0 },
      { id: 'mp_small', qty: 1, plus: 0 },
    ],
    equipment: {
      weapon: { id: c.starterWeapon, qty: 1, plus: 0 },
      armor: null,
      trinket: null,
    },
    quests: {
      q_wolves: { status: 'active', progress: [0] },
    },
    fishing: { xp: 0, caught: 0, best: null },
    titles: ['nowicjusz'],
    activeTitle: 'nowicjusz',
    pos: { x: 0, z: 23.5, facing: Math.PI },
    settings: { sound: true, volume: 0.24, quality: 'high', labels: true },
    stats: { kills: 0, deaths: 0, fishCaught: 0, questsDone: 0, playTime: 0 },
    savedAt: Date.now(),
  };
}

export function normalizeState(raw) {
  if (!raw || typeof raw !== 'object' || !raw.nick || !CLASSES[raw.cls]) return null;
  const s = createNewState(String(raw.nick).slice(0, 16), raw.cls);
  s.level = clamp(Math.floor(Number(raw.level) || 1), 1, MAX_LEVEL);
  s.xp = Math.max(0, Number(raw.xp) || 0);
  s.gold = Math.max(0, Math.round(Number(raw.gold) || 0));
  s.attrPoints = Math.max(0, Math.floor(Number(raw.attrPoints) || 0));
  for (const k of ATTR_KEYS) s.attrs[k] = Math.max(0, Math.floor(Number(raw.attrs?.[k]) || 0));

  if (raw.inventory && Array.isArray(raw.inventory)) {
    s.inventory = raw.inventory
      .filter((it) => it && ITEMS[it.id])
      .slice(0, INV_MAX)
      .map((it) => ({ id: it.id, qty: Math.max(1, Math.floor(Number(it.qty) || 1)), plus: Math.max(0, Math.floor(Number(it.plus) || 0)) }));
  }
  if (raw.equipment && typeof raw.equipment === 'object') {
    for (const slot of ['weapon', 'armor', 'trinket']) {
      const it = raw.equipment[slot];
      if (it && ITEMS[it.id]) {
        s.equipment[slot] = { id: it.id, qty: 1, plus: Math.max(0, Math.floor(Number(it.plus) || 0)) };
      } else s.equipment[slot] = null;
    }
  }
  if (!s.equipment.weapon) s.equipment.weapon = { id: CLASSES[s.cls].starterWeapon, qty: 1, plus: 0 };

  if (raw.quests && typeof raw.quests === 'object') {
    s.quests = {};
    for (const [id, st] of Object.entries(raw.quests)) {
      const q = QUESTS[id];
      if (!q || !st) continue;
      const progress = Array.isArray(st.progress)
        ? q.objectives.map((o, i) => clamp(Math.floor(Number(st.progress[i]) || 0), 0, o.count))
        : q.objectives.map(() => 0);
      s.quests[id] = { status: st.status === 'done' ? 'done' : 'active', progress };
    }
    if (!s.quests.q_wolves) s.quests.q_wolves = { status: 'active', progress: [0] };
  }

  if (raw.fishing) {
    s.fishing = {
      xp: Math.max(0, Number(raw.fishing.xp) || 0),
      caught: Math.max(0, Math.floor(Number(raw.fishing.caught) || 0)),
      best: raw.fishing.best || null,
    };
  }
  if (Array.isArray(raw.titles)) s.titles = Array.from(new Set(['nowicjusz', ...raw.titles.filter((t) => typeof t === 'string')]));
  if (typeof raw.activeTitle === 'string' && s.titles.includes(raw.activeTitle)) s.activeTitle = raw.activeTitle;
  if (raw.pos) {
    const x = Number(raw.pos.x), z = Number(raw.pos.z);
    if (Number.isFinite(x) && Number.isFinite(z)) s.pos = { x, z, facing: Number(raw.pos.facing) || 0 };
  }
  if (raw.settings) {
    s.settings = {
      sound: raw.settings.sound !== false,
      volume: clamp(Number(raw.settings.volume ?? 0.24), 0, 1),
      quality: ['low', 'medium', 'high'].includes(raw.settings.quality) ? raw.settings.quality : 'high',
      labels: raw.settings.labels !== false,
    };
  }
  if (raw.stats) {
    s.stats = {
      kills: Math.max(0, Math.floor(Number(raw.stats.kills) || 0)),
      deaths: Math.max(0, Math.floor(Number(raw.stats.deaths) || 0)),
      fishCaught: Math.max(0, Math.floor(Number(raw.stats.fishCaught) || 0)),
      questsDone: Math.max(0, Math.floor(Number(raw.stats.questsDone) || 0)),
      playTime: Math.max(0, Number(raw.stats.playTime) || 0),
    };
  }
  s.savedAt = Number(raw.savedAt) || Date.now();
  const stats = computeStats(s);
  s.hp = clamp(Number.isFinite(Number(raw.hp)) ? Number(raw.hp) : stats.maxHp, 0, stats.maxHp) || stats.maxHp;
  s.mp = clamp(Number.isFinite(Number(raw.mp)) ? Number(raw.mp) : stats.maxMp, 0, stats.maxMp);
  return s;
}

// ---------------------------------------------------------------------------
// Statystyki pochodne
// ---------------------------------------------------------------------------
export function computeStats(s) {
  const c = CLASSES[s.cls] || CLASSES.warrior;
  const L = s.level;
  const at = s.attrs || {};
  let maxHp = c.base.hp + c.per.hp * (L - 1) + (at.vit || 0) * 14;
  let maxMp = c.base.mp + c.per.mp * (L - 1) + (at.int || 0) * 6;
  let atk = c.base.atk + c.per.atk * (L - 1) + (at.str || 0) * 1.6 + (at.agi || 0) * 0.8 + (at.int || 0) * 1.2;
  let def = c.base.def + c.per.def * (L - 1) + (at.vit || 0) * 0.8;
  let crit = c.base.crit + (at.agi || 0) * 0.005;
  for (const slot of ['weapon', 'armor', 'trinket']) {
    const it = s.equipment?.[slot];
    const d = itemDef(it);
    if (!d) continue;
    const st = d.stats || {};
    maxHp += st.hp || 0;
    maxMp += st.mp || 0;
    atk += st.atk || 0;
    def += st.def || 0;
    crit += st.crit || 0;
    if (slot === 'weapon') atk += (it.plus || 0) * 2.2;
  }
  return {
    maxHp: Math.round(maxHp),
    maxMp: Math.round(maxMp),
    atk: Math.round(atk * 10) / 10,
    def: Math.round(def * 10) / 10,
    crit: clamp(crit, 0, 0.75),
    range: c.base.range,
    speed: c.base.speed,
    attackTime: c.base.attackTime,
    regenHp: c.regen.hp,
    regenMp: c.regen.mp,
  };
}

export function clampVitals(s, stats = computeStats(s)) {
  s.hp = clamp(s.hp, 0, stats.maxHp);
  s.mp = clamp(s.mp, 0, stats.maxMp);
}

// ---------------------------------------------------------------------------
// Ekwipunek
// ---------------------------------------------------------------------------
export function countItem(s, id) {
  let n = 0;
  for (const it of s.inventory) if (it.id === id) n += it.qty || 1;
  return n;
}

export function addItem(s, id, qty = 1, plus = 0) {
  const d = itemDef(id);
  if (!d || qty <= 0) return 0;
  if (d.stack) {
    const ex = s.inventory.find((it) => it.id === id);
    if (ex) {
      ex.qty = (ex.qty || 1) + qty;
      return qty;
    }
    if (s.inventory.length >= INV_MAX) return 0;
    s.inventory.push({ id, qty, plus: 0 });
    return qty;
  }
  let added = 0;
  for (let i = 0; i < qty; i++) {
    if (s.inventory.length >= INV_MAX) break;
    s.inventory.push({ id, qty: 1, plus: plus || 0 });
    added++;
  }
  return added;
}

export function removeItem(s, id, qty = 1) {
  let need = qty;
  for (let i = s.inventory.length - 1; i >= 0 && need > 0; i--) {
    const it = s.inventory[i];
    if (it.id !== id) continue;
    const have = it.qty || 1;
    const take = Math.min(have, need);
    if (take >= have) s.inventory.splice(i, 1);
    else it.qty = have - take;
    need -= take;
  }
  return qty - need;
}

export function canEquip(s, item) {
  const d = itemDef(item);
  if (!d || !itemSlot(item)) return { ok: false, reason: 'Tego przedmiotu nie można założyć.' };
  if ((d.lvl || 1) > s.level) return { ok: false, reason: `Wymaga poziomu ${d.lvl}.` };
  if (d.slot === 'weapon' && d.cls && d.cls !== s.cls) return { ok: false, reason: `Broń tylko dla klasy: ${CLASSES[d.cls]?.name || d.cls}.` };
  return { ok: true };
}

export function equipInventoryIndex(s, index) {
  const item = s.inventory[index];
  if (!item) return { ok: false, reason: 'Brak przedmiotu.' };
  const chk = canEquip(s, item);
  if (!chk.ok) return chk;
  const slot = itemSlot(item);
  const old = s.equipment[slot];
  s.inventory.splice(index, 1);
  s.equipment[slot] = { id: item.id, qty: 1, plus: item.plus || 0 };
  if (old) {
    if (s.inventory.length >= INV_MAX) {
      // cofnij zamianę, jeśli brakuje miejsca
      s.equipment[slot] = old;
      s.inventory.splice(index, 0, item);
      return { ok: false, reason: 'Plecak jest pełny.' };
    }
    s.inventory.push({ id: old.id, qty: 1, plus: old.plus || 0 });
  }
  return { ok: true, slot, newItem: s.equipment[slot], oldItem: old || null };
}

export function unequipSlot(s, slot) {
  const old = s.equipment[slot];
  if (!old) return { ok: false, reason: 'Slot jest pusty.' };
  if (s.inventory.length >= INV_MAX) return { ok: false, reason: 'Plecak jest pełny.' };
  s.equipment[slot] = null;
  s.inventory.push({ id: old.id, qty: 1, plus: old.plus || 0 });
  return { ok: true, item: old };
}

// ---------------------------------------------------------------------------
// Questy
// ---------------------------------------------------------------------------
export function questStatus(s, id) {
  const st = s.quests[id];
  if (st) {
    if (st.status === 'done') return 'done';
    return questReady(s, id) ? 'ready' : 'active';
  }
  const q = QUESTS[id];
  if (q && s.level >= q.level && (q.requires || []).every((r) => s.quests[r]?.status === 'done')) return 'available';
  return 'locked';
}

export function questLockReason(s, id) {
  const q = QUESTS[id];
  if (!q) return '';
  if (s.level < q.level) return `Wymaga poziomu ${q.level}`;
  const req = (q.requires || []).find((r) => s.quests[r]?.status !== 'done');
  if (req) return `Najpierw ukończ: ${QUESTS[req]?.title || req}`;
  return '';
}

export function objectiveProgress(s, q, obj, i) {
  const st = s.quests[q.id];
  if (!st) return 0;
  const raw = st.progress[i] || 0;
  if (obj.type === 'collect') return Math.min(obj.count, Math.max(raw, countItem(s, obj.item)));
  return Math.min(obj.count, raw);
}

export function questReady(s, id) {
  const q = QUESTS[id];
  const st = s.quests[id];
  if (!q || !st || st.status !== 'active') return false;
  return q.objectives.every((o, i) => objectiveProgress(s, q, o, i) >= o.count);
}

export function acceptQuest(s, id) {
  if (questStatus(s, id) !== 'available') return false;
  const q = QUESTS[id];
  s.quests[id] = {
    status: 'active',
    progress: q.objectives.map((o) => (o.type === 'collect' ? Math.min(o.count, countItem(s, o.item)) : 0)),
  };
  return true;
}

// kind: 'kill' | 'collect' | 'fish_any' | 'fish_rare' | 'upgrade'
export function progressQuests(s, kind, target = null, amount = 1) {
  const changed = [];
  const ready = [];
  for (const [id, st] of Object.entries(s.quests)) {
    if (st.status !== 'active') continue;
    const q = QUESTS[id];
    if (!q) continue;
    const wasReady = questReady(s, id);
    let touched = false;
    q.objectives.forEach((o, i) => {
      let match = false;
      if (kind === 'kill') match = o.type === 'kill' && o.target === target;
      else if (kind === 'collect') match = o.type === 'collect' && o.item === target;
      else if (kind === 'fish_any') match = o.type === 'fish_any';
      else if (kind === 'fish_rare') match = o.type === 'fish_rare';
      else if (kind === 'upgrade') match = o.type === 'upgrade';
      if (!match) return;
      const prev = st.progress[i] || 0;
      if (prev >= o.count) return;
      st.progress[i] = Math.min(o.count, prev + amount);
      touched = true;
    });
    if (touched) {
      changed.push(id);
      if (!wasReady && questReady(s, id)) ready.push(id);
    }
  }
  return { changed, ready };
}

export function grantXp(s, amount) {
  const gained = Math.max(0, Math.round(amount));
  s.xp += gained;
  let levels = 0;
  while (s.level < MAX_LEVEL) {
    const need = xpToNext(s.level);
    if (s.xp >= need) {
      s.xp -= need;
      s.level += 1;
      s.attrPoints += 3;
      levels += 1;
    } else break;
  }
  if (s.level >= MAX_LEVEL) s.xp = Math.min(s.xp, xpToNext(MAX_LEVEL));
  return { gained, levels };
}

export function completeQuest(s, id) {
  if (!questReady(s, id)) return null;
  const q = QUESTS[id];
  s.quests[id].status = 'done';
  // zużycie przedmiotów kolekcjonerskich (jeśli gracz je posiada)
  for (const o of q.objectives) {
    if (o.type === 'collect') {
      const have = countItem(s, o.item);
      if (have > 0) removeItem(s, o.item, Math.min(o.count, have));
    }
  }
  const r = q.rewards || {};
  const items = [];
  for (const rw of r.items || []) {
    const itemId = rw.classWeapon ? classWeapon(rw.id, s.cls) : rw.id;
    const qty = rw.qty || 1;
    const added = addItem(s, itemId, qty);
    items.push({ id: itemId, qty: added, requested: qty });
  }
  const gainedGold = Math.max(0, Math.round(r.gold || 0));
  s.gold += gainedGold;
  const grant = grantXp(s, r.xp || 0);
  let title = null;
  if (r.title) {
    title = r.title;
    if (!s.titles.includes(title)) s.titles.push(title);
    s.activeTitle = title;
  }
  s.stats.questsDone = (s.stats.questsDone || 0) + 1;
  return {
    id, title: q.title, xp: r.xp || 0, gold: gainedGold, items,
    titleUnlocked: title, levels: grant.levels,
  };
}

// ---------------------------------------------------------------------------
// Kuźnia
// ---------------------------------------------------------------------------
export function forgeCost(plus) {
  const p = Math.max(0, Math.floor(plus || 0));
  return {
    gold: 40 + p * 55 + Math.floor(p * p * 14),
    shards: 1 + Math.floor(p / 3),
    chance: Math.max(0.35, 0.95 - p * 0.06),
  };
}

export function forgeAttempt(s, item) {
  const d = itemDef(item);
  if (!d || d.slot !== 'weapon') return { ok: false, reason: 'Można ulepszać tylko broń.' };
  const plus = item.plus || 0;
  if (plus >= MAX_FORGE_PLUS) return { ok: false, reason: 'Broń osiągnęła maksymalny poziom ulepszenia.' };
  const cost = forgeCost(plus);
  if (s.gold < cost.gold) return { ok: false, reason: 'Za mało złota.', cost };
  if (countItem(s, 'metin_shard') < cost.shards) return { ok: false, reason: 'Za mało odłamków Metinu.', cost };
  s.gold -= cost.gold;
  removeItem(s, 'metin_shard', cost.shards);
  const success = Math.random() < cost.chance;
  if (success) item.plus = plus + 1;
  return { ok: true, success, cost, plus: item.plus || 0 };
}

export function bestTitleName(s, TITLES) {
  return TITLES[s.activeTitle] || TITLES.nowicjusz || 'Wędrowiec';
}
