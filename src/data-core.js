// ELDORIA ONLINE — core rules, classes, items.
export const SAVE_KEY = 'eldoria_save_v1';
export const MAX_LEVEL = 20;

export const xpNeeded = (level) => 55 + (level - 1) * 45 + 4 * Math.pow(level - 1, 2);

// Exactly four rarities. Rarity controls stat variance, random affix count
// and the extra legendary bonus applied to the whole stat line.
export const RARITY = {
  common: { label: 'Zwykły', color: '#c9d2dc', variance: 0.12, extraStats: 0 },
  rare: { label: 'Rzadki', color: '#62a8ff', variance: 0.16, extraStats: 1 },
  epic: { label: 'Epicki', color: '#c58bff', variance: 0.2, extraStats: 1 },
  legendary: { label: 'Legendarny', color: '#ffb84d', variance: 0.24, extraStats: 2 },
};
export const RARITY_ORDER = ['common', 'rare', 'epic', 'legendary'];
export const GEAR_SLOTS = ['weapon', 'armor', 'trinket', 'ring', 'boots', 'necklace'];
export const LEGENDARY_BONUS = 0.15;

export const CLASSES = {
  warrior: {
    id: 'warrior',
    name: 'Wojownik',
    role: 'Strażnik pierwszej linii',
    tagline: 'Stal nie pyta. Stal odpowiada.',
    desc: 'Bliski zasięg, żelazna wytrzymałość i potężne cięcia. Wybaczaj błędy — twoja tarcza zrobi to za ciebie.',
    color: '#e25c45',
    glow: '#ffb27a',
    base: { hp: 125, mana: 45, atk: 14, def: 8, crit: 0.08 },
    per: { hp: 27, mana: 5, atk: 3.1, def: 2.2, crit: 0.003 },
    range: 84,
    attackCd: 0.62,
    basicName: 'Potężne cięcie',
    projectile: null,
    projSpeed: 0,
    moveSpeed: 192,
    abilities: [
      { id: 'whirl', name: 'Wir Ostrzy', desc: 'Obraca stal dookoła siebie, raniąc wszystkich wrogów w promieniu 112.', icon: 'whirl', lvl: 1, mana: 10, cd: 5, mult: 1.55, kind: 'aoe_self', radius: 112 },
      { id: 'charge', name: 'Bojowa Szarża', desc: 'Szaleńczy zryw w stronę celu. Rani przeciwników na drodze i ogłusza ich na 1,2 s.', icon: 'charge', lvl: 2, mana: 14, cd: 8, mult: 1.85, kind: 'dash', dist: 185 },
      { id: 'warcry', name: 'Krzyk Wojny', desc: 'Wzmacnia obrażenia o 35% na 8 s i natychmiast leczy 20% zdrowia.', icon: 'warcry', lvl: 4, mana: 20, cd: 16, mult: 1, kind: 'warcry' },
    ],
  },
  ranger: {
    id: 'ranger',
    name: 'Łucznik',
    role: 'Cień na dystans',
    tagline: 'Jeden oddech. Jeden strzał.',
    desc: 'Zabija z dystansu, tańczy między wrogami i nie daje im się zbliżyć. Świetna mobilność i wysokie obrażenia krytyczne.',
    color: '#58c58a',
    glow: '#b6ffd0',
    base: { hp: 98, mana: 65, atk: 15, def: 4.5, crit: 0.17 },
    per: { hp: 20, mana: 7, atk: 3.3, def: 1.2, crit: 0.002 },
    range: 300,
    attackCd: 0.55,
    basicName: 'Precyzyjny strzał',
    projectile: 'arrow',
    projSpeed: 760,
    moveSpeed: 198,
    abilities: [
      { id: 'volley', name: 'Salwa Strzał', desc: 'Wypuszcza wachlarz trzech strzał. Każda rani cel za 125% obrażeń.', icon: 'volley', lvl: 1, mana: 10, cd: 5, mult: 1.25, kind: 'multi', count: 3 },
      { id: 'poison', name: 'Trująca Strzała', desc: 'Zatruty grot rani natychmiast i zatruwa cel na 5 s.', icon: 'poison', lvl: 2, mana: 14, cd: 7, mult: 1.15, kind: 'poison' },
      { id: 'rain', name: 'Deszcz Strzał', desc: 'Przyzywa nawałnicę strzał na obszar wokół celu (2,2× obrażeń).', icon: 'rain', lvl: 4, mana: 22, cd: 15, mult: 2.2, kind: 'aoe_target', radius: 122 },
    ],
  },
  mage: {
    id: 'mage',
    name: 'Mag',
    role: 'Żywioł z dystansu',
    tagline: 'Rzeczywistość jest tylko sugestią.',
    desc: 'Miażdżące zaklęcia obszarowe i kontrola pola walki. Krucha, ale gdy dobierze dystans — nie zostawia niczego w jednym kawałku.',
    color: '#8b6cf0',
    glow: '#c5b4ff',
    base: { hp: 86, mana: 105, atk: 18, def: 3, crit: 0.12 },
    per: { hp: 15.5, mana: 11.5, atk: 4.0, def: 1.0, crit: 0.002 },
    range: 285,
    attackCd: 0.68,
    basicName: 'Pocisk Ognia',
    projectile: 'fire',
    projSpeed: 580,
    moveSpeed: 188,
    abilities: [
      { id: 'fireball', name: 'Kula Ognia', desc: 'Wybuchowa kula razi cel i wszystkich wrogów w promieniu 70.', icon: 'fireball', lvl: 1, mana: 10, cd: 4, mult: 1.7, kind: 'proj_aoe', radius: 70 },
      { id: 'icelance', name: 'Lodowa Włócznia', desc: 'Przeszywa cel lodem: 150% obrażeń i spowolnienie o 45% na 3 s.', icon: 'icelance', lvl: 2, mana: 14, cd: 7, mult: 1.5, kind: 'ice' },
      { id: 'nova', name: 'Gwiezdny Wybuch', desc: 'Przywołuje eksplozję gwiazdy w miejscu celu (2,5× obrażeń, promień 135).', icon: 'nova', lvl: 4, mana: 25, cd: 16, mult: 2.5, kind: 'aoe_target', radius: 135 },
    ],
  },
};

export const POTIONS = {
  potion_hp: { id: 'potion_hp', name: 'Mikstura zdrowia', kind: 'hp', pct: 0.45, price: 22, rarity: 'common', desc: 'Przywraca 45% maksymalnego zdrowia.', icon: 'potionHp' },
  potion_hp2: { id: 'potion_hp2', name: 'Wielka mikstura zdrowia', kind: 'hp', pct: 0.7, price: 55, rarity: 'rare', desc: 'Przywraca 70% maksymalnego zdrowia.', icon: 'potionHp' },
  potion_mp: { id: 'potion_mp', name: 'Mikstura many', kind: 'mp', pct: 0.5, price: 26, rarity: 'common', desc: 'Przywraca 50% maksymalnej many.', icon: 'potionMp' },
  potion_mp2: { id: 'potion_mp2', name: 'Wielka mikstura many', kind: 'mp', pct: 0.75, price: 55, rarity: 'rare', desc: 'Przywraca 75% maksymalnej many.', icon: 'potionMp' },
};

const WEAPON_TIERS = [
  { tier: 1, req: 1, price: 55, rarity: 'common', names: { warrior: 'Stalowy Miecz', ranger: 'Dębowy Łuk', mage: 'Uczniowski Kostur' }, stats: { warrior: { atk: 5 }, ranger: { atk: 5 }, mage: { atk: 5 } }, flavor: 'Solidny oręż na pierwsze kroki w dziczy.' },
  { tier: 2, req: 5, price: 150, rarity: 'rare', names: { warrior: 'Miecz Strażnika', ranger: 'Łuk Myśliwego', mage: 'Kostur Szeptlasu' }, stats: { warrior: { atk: 12, def: 2 }, ranger: { atk: 12, crit: 0.02 }, mage: { atk: 12, mana: 18 } }, flavor: 'Wykuty z żywicy i księżycowego światła.' },
  { tier: 3, req: 10, price: 320, rarity: 'epic', names: { warrior: 'Ostrze Popiołów', ranger: 'Łuk z Czarnego Cis', mage: 'Berło Żaru' }, stats: { warrior: { atk: 24, crit: 0.03 }, ranger: { atk: 24, crit: 0.04 }, mage: { atk: 24, mana: 32, crit: 0.03 } }, flavor: 'Wciąż ciepłe od lawy Popielnych Wzgórz.' },
  { tier: 4, req: 15, price: 620, rarity: 'legendary', names: { warrior: 'Klinga Północy', ranger: 'Szpon Mrozu', mage: 'Lodowe Berło' }, stats: { warrior: { atk: 39, crit: 0.05 }, ranger: { atk: 39, crit: 0.06 }, mage: { atk: 39, mana: 50, crit: 0.05 } }, flavor: 'Mróz śpiewa w metalu, gdy tnie powietrze.' },
];

const ARMOR_TIERS = [
  { tier: 1, req: 1, price: 45, rarity: 'common', name: 'Skórzana Zbroja', stats: { def: 3, hp: 22 }, flavor: 'Miękka skóra, twarde życia.' },
  { tier: 2, req: 5, price: 155, rarity: 'rare', name: 'Kaftan Wędrowca', stats: { def: 8, hp: 48, mana: 10 }, flavor: 'Uszyty przez leśne tkaczki z Szeptlasu.' },
  { tier: 3, req: 10, price: 330, rarity: 'epic', name: 'Zbroja Hartowana', stats: { def: 15, hp: 95, mana: 15 }, flavor: 'Bazalt i stal, zahartowane w lawie.' },
  { tier: 4, req: 15, price: 640, rarity: 'legendary', name: 'Płaszcz Zimowej Straży', stats: { def: 24, hp: 160, mana: 28 }, flavor: 'Futro, skóra i szron, którego nie topi nawet ogień.' },
];

const RING_TIERS = [
  { tier: 1, req: 1, price: 52, rarity: 'common', name: 'Miedziany Pierścień', stats: { crit: 0.01, atk: 1 }, icon: 'ring', flavor: 'Tani, ale zawsze coś błyszczy na palcu.' },
  { tier: 2, req: 5, price: 148, rarity: 'rare', name: 'Pierścień Leśnego Kręgu', stats: { crit: 0.02, atk: 4, mana: 8 }, icon: 'ring', flavor: 'Wykuty z gałęzi, które pamiętają pierwszy śnieg.' },
  { tier: 3, req: 10, price: 312, rarity: 'epic', name: 'Obrączka Żaru', stats: { crit: 0.03, atk: 7, def: 2 }, icon: 'ring', flavor: 'Wewnętrzna strona wciąż parzy.' },
  { tier: 4, req: 15, price: 610, rarity: 'legendary', name: 'Pieczęć Północy', stats: { crit: 0.045, atk: 10, def: 4, hp: 40 }, icon: 'ring', flavor: 'Kto ją nosi, słyszy śpiew lodu.' },
];

const BOOTS_TIERS = [
  { tier: 1, req: 1, price: 48, rarity: 'common', name: 'Skórzane Buty', stats: { def: 1, hp: 12 }, icon: 'boots', flavor: 'Miękkie podeszwy, długie drogi.' },
  { tier: 2, req: 5, price: 145, rarity: 'rare', name: 'Buty Wędrowca', stats: { def: 4, hp: 28, mana: 8 }, icon: 'boots', flavor: 'Uszyte tak, by nie budzić leśnych ścieżek.' },
  { tier: 3, req: 10, price: 305, rarity: 'epic', name: 'Trzewiki z Bazaltu', stats: { def: 8, hp: 55, atk: 2 }, icon: 'boots', flavor: 'Każdy krok zostawia iskry na popiele.' },
  { tier: 4, req: 15, price: 600, rarity: 'legendary', name: 'Trzewiki Zimowej Straży', stats: { def: 13, hp: 90, mana: 20, crit: 0.02 }, icon: 'boots', flavor: 'Mróz nie śmie ich dosięgnąć.' },
];

const NECKLACE_TIERS = [
  { tier: 1, req: 1, price: 50, rarity: 'common', name: 'Koralowy Naszyjnik', stats: { mana: 8, hp: 10 }, icon: 'necklace', flavor: 'Przyniesiony znad brzegu przez fale.' },
  { tier: 2, req: 5, price: 150, rarity: 'rare', name: 'Naszyjnik Szeptlasu', stats: { mana: 18, hp: 28, crit: 0.015 }, icon: 'necklace', flavor: 'Szepcze cicho, gdy las czuwa.' },
  { tier: 3, req: 10, price: 315, rarity: 'epic', name: 'Łańcuch Popiołów', stats: { mana: 30, atk: 5, crit: 0.025 }, icon: 'necklace', flavor: 'Ogniwa chłodne mimo żaru wokół.' },
  { tier: 4, req: 15, price: 615, rarity: 'legendary', name: 'Wisior Królowej Szronu', stats: { mana: 45, hp: 65, atk: 8, crit: 0.04 }, icon: 'necklace', flavor: 'Kryształ oddycha zimą na twojej piersi.' },
];

export const GEAR = {
  trinket_hunter: { id: 'trinket_hunter', name: 'Amulet Łowcy', slot: 'trinket', rarity: 'rare', req: 1, price: 0, stats: { atk: 4, crit: 0.03 }, icon: 'amulet', flavor: 'Pamiątka po starym łowcy. Wciąż pachnie żywicą.' },
  trinket_leaf: { id: 'trinket_leaf', name: 'Liść Szeptlasu', slot: 'trinket', rarity: 'rare', req: 1, price: 0, stats: { hp: 45, mana: 15, atk: 3 }, icon: 'amulet', flavor: 'Nigdy nie więdnie. Szepcze, gdy zbliża się niebezpieczeństwo.' },
  trinket_ember: { id: 'trinket_ember', name: 'Serce Popiołów', slot: 'trinket', rarity: 'epic', req: 1, price: 0, stats: { atk: 9, def: 4, crit: 0.03 }, icon: 'amulet', flavor: 'Bije wolno, jak odległy wulkan.' },
  trinket_crown: { id: 'trinket_crown', name: 'Korona Północy', slot: 'trinket', rarity: 'legendary', req: 1, price: 0, stats: { atk: 16, def: 8, hp: 90, mana: 30, crit: 0.06 }, icon: 'amulet', flavor: 'Zdobyta na Królowej Szronu. Zimna nawet w słońcu.' },
};

for (const t of WEAPON_TIERS) {
  for (const cls of Object.keys(CLASSES)) {
    const id = `weapon_${cls}_${t.tier}`;
    GEAR[id] = {
      id, name: t.names[cls], slot: 'weapon', cls, tier: t.tier, req: t.req, price: t.price, rarity: t.rarity,
      stats: { ...t.stats[cls] }, icon: cls === 'warrior' ? 'sword' : cls === 'ranger' ? 'bow' : 'staff', flavor: t.flavor,
    };
  }
}
for (const t of ARMOR_TIERS) {
  const id = `armor_${t.tier}`;
  GEAR[id] = { id, name: t.name, slot: 'armor', tier: t.tier, req: t.req, price: t.price, rarity: t.rarity, stats: { ...t.stats }, icon: 'armor', flavor: t.flavor };
}
for (const [slot, list] of [['ring', RING_TIERS], ['boots', BOOTS_TIERS], ['necklace', NECKLACE_TIERS]]) {
  for (const t of list) {
    const id = `${slot}_${t.tier}`;
    GEAR[id] = { id, name: t.name, slot, tier: t.tier, req: t.req, price: t.price, rarity: t.rarity, stats: { ...t.stats }, icon: t.icon, flavor: t.flavor };
  }
}

export const SHOP_STOCK = {
  1: ['potion_hp', 'potion_mp', 'weapon_1', 'armor_1', 'ring_1', 'boots_1', 'necklace_1'],
  2: ['potion_hp', 'potion_hp2', 'potion_mp', 'weapon_2', 'armor_2', 'ring_2', 'boots_2', 'necklace_2'],
  3: ['potion_hp2', 'potion_mp', 'potion_mp2', 'weapon_3', 'armor_3', 'ring_3', 'boots_3', 'necklace_3'],
  4: ['potion_hp2', 'potion_mp2', 'weapon_4', 'armor_4', 'ring_4', 'boots_4', 'necklace_4'],
};

// Resolve a stock token for a hero class: "weapon_2" -> GEAR.weapon_warrior_2, etc.
export function resolveShopItem(token, cls) {
  if (POTIONS[token]) return POTIONS[token];
  if (GEAR[token]) return GEAR[token];
  if (token.startsWith('weapon_')) {
    const tier = token.split('_')[1];
    return GEAR[`weapon_${cls}_${tier}`];
  }
  return null;
}

export const QUEST_ITEMS = {
  boar_tusk: { id: 'boar_tusk', name: 'Kieł dzika', icon: 'tusk' },
  venom_gland: { id: 'venom_gland', name: 'Jadowy gruczoł', icon: 'gland' },
  glow_cap: { id: 'glow_cap', name: 'Świecący kapelusz', icon: 'mushroom' },
  ember_core: { id: 'ember_core', name: 'Żarzący rdzeń', icon: 'ember' },
  basalt_heart: { id: 'basalt_heart', name: 'Bazaltowe serce', icon: 'ember' },
  ice_shard: { id: 'ice_shard', name: 'Odłamek lodu', icon: 'shard' },
};

// ── randomized gear instances ──────────────────────────────────
function roundStat(k, v) {
  if (k === 'crit') return Math.max(0.001, Math.round(v * 1000) / 1000);
  if (k === 'hp' || k === 'mana') return Math.max(1, Math.round(v));
  return Math.max(0.1, Math.round(v * 10) / 10);
}

function rollAffix(k, req) {
  const p = Math.max(1, req);
  switch (k) {
    case 'atk': return 1 + Math.floor(p * 0.6);
    case 'def': return 1 + Math.floor(p * 0.4);
    case 'hp': return 6 + Math.floor(p * 5);
    case 'mana': return 4 + Math.floor(p * 4);
    case 'crit': return Math.min(0.035, Math.round((0.004 + p * 0.0018) * 1000) / 1000);
    default: return 1;
  }
}

// Roll a fresh stat line every time a piece of gear is created.
// Rarity changes the variance, number of random affixes and (for legendary
// items only) applies an additional flat bonus to the entire stat line.
export function rollGearStats(tmpl, rng = Math.random) {
  const rarity = RARITY[tmpl.rarity] || RARITY.common;
  const req = Math.max(1, tmpl.req || 1);
  const out = {};
  for (const [k, v] of Object.entries(tmpl.stats || {})) {
    const jitter = 1 - rarity.variance + rng() * rarity.variance * 2;
    out[k] = roundStat(k, v * jitter);
  }
  const pool = ['atk', 'def', 'hp', 'mana', 'crit'];
  for (let i = 0; i < (rarity.extraStats || 0); i++) {
    const k = pool[Math.floor(rng() * pool.length)];
    out[k] = roundStat(k, (out[k] || 0) + rollAffix(k, req));
  }
  if (tmpl.rarity === 'legendary') {
    for (const k of Object.keys(out)) out[k] = roundStat(k, out[k] * (1 + LEGENDARY_BONUS));
  }
  return out;
}

let gearInstanceSeq = 0;
function makeGearUid(baseId, rng) {
  gearInstanceSeq++;
  return `${baseId}-${Date.now().toString(36)}-${gearInstanceSeq.toString(36)}-${Math.floor(rng() * 46656).toString(36)}`;
}

export function createGearInstance(baseId, opts = {}) {
  const t = GEAR[baseId];
  if (!t) return null;
  const rng = opts.rng || Math.random;
  const stats = opts.fixed ? { ...t.stats } : rollGearStats(t, rng);
  return {
    uid: opts.uid || makeGearUid(baseId, rng),
    baseId: t.id, id: t.id,
    name: t.name, slot: t.slot, cls: t.cls || null, tier: t.tier || 0,
    req: t.req || 1, price: t.price || 0, rarity: t.rarity,
    icon: t.icon, flavor: t.flavor || '', stats,
    legendaryBonus: t.rarity === 'legendary' ? LEGENDARY_BONUS : 0,
  };
}

export function normalizeGearInstance(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const t = GEAR[raw.baseId || raw.id];
  if (!t) return null;
  const stats = {};
  for (const [k, v] of Object.entries(raw.stats || t.stats)) {
    if (typeof v === 'number' && Number.isFinite(v)) stats[k] = v;
  }
  if (!Object.keys(stats).length) Object.assign(stats, t.stats);
  return {
    uid: (typeof raw.uid === 'string' && raw.uid) ? raw.uid : `legacy-${t.id}`,
    baseId: t.id, id: t.id,
    name: t.name, slot: t.slot, cls: t.cls || null, tier: t.tier || 0,
    req: t.req || 1, price: t.price || 0, rarity: t.rarity,
    icon: t.icon, flavor: typeof raw.flavor === 'string' ? raw.flavor : (t.flavor || ''),
    stats, legendaryBonus: t.rarity === 'legendary' ? LEGENDARY_BONUS : 0,
  };
}

export function randomGearBaseId(level = 1, cls = 'warrior', rng = Math.random) {
  const all = Object.values(GEAR).filter(t => t.price > 0 && (!t.cls || t.cls === cls));
  const minReq = Math.max(1, level - 3), maxReq = Math.max(1, level);
  let pool = all.filter(t => t.req >= minReq && t.req <= maxReq);
  if (!pool.length) {
    const eligible = all.filter(t => t.req <= maxReq);
    const topReq = Math.max(...eligible.map(t => t.req));
    pool = eligible.filter(t => t.req === topReq);
  }
  if (!pool.length) pool = all;
  return pool[Math.floor(rng() * pool.length)]?.id || null;
}

export function gearPower(g) {
  const s = g?.stats || {};
  return (s.atk || 0) * 2.2 + (s.def || 0) * 1.5 + (s.hp || 0) * 0.18 + (s.mana || 0) * 0.08 + (s.crit || 0) * 110;
}

export function computeStats(player) {
  const c = CLASSES[player.cls];
  const lv = player.level - 1;
  const stats = {
    hp: c.base.hp + c.per.hp * lv,
    mana: c.base.mana + c.per.mana * lv,
    atk: c.base.atk + c.per.atk * lv,
    def: c.base.def + c.per.def * lv,
    crit: c.base.crit + c.per.crit * lv,
  };
  for (const slot of GEAR_SLOTS) {
    const eq = player.gear?.[slot];
    let g = null;
    if (eq && typeof eq === 'object') g = eq;
    else if (typeof eq === 'string' && GEAR[eq]) g = GEAR[eq];
    if (!g) continue;
    for (const [k, v] of Object.entries(g.stats || {})) stats[k] = (stats[k] || 0) + v;
  }
  stats.hp = Math.round(stats.hp);
  stats.mana = Math.round(stats.mana);
  stats.atk = Math.round(stats.atk * 10) / 10;
  stats.def = Math.round(stats.def * 10) / 10;
  stats.crit = Math.min(0.6, stats.crit);
  return stats;
}

export function newPlayer(name, cls) {
  const p = {
    name: (name || 'Aldon').trim().slice(0, 14) || 'Aldon',
    cls, level: 1, xp: 0, gold: 120,
    hp: 100, mana: 30,
    gear: Object.fromEntries(GEAR_SLOTS.map(slot => [slot, null])),
    owned: [], potions: { potion_hp: 3, potion_mp: 2, potion_hp2: 0, potion_mp2: 0 },
    questItems: {},
    quests: {},
    visited: { meadow: true },
    title: '',
    kills: 0, deaths: 0, playTime: 0,
  };
  const s = computeStats(p);
  p.hp = s.hp; p.mana = s.mana;
  return p;
}
