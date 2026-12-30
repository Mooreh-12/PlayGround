// All content definitions for WYSPA ŚWIT. Original world, story and names.
// Localized strings are exposed as live getters so the language can be switched
// at runtime without rebuilding any game data.
import { t, tf } from './i18n.js';

export const GAME_TITLE = 'WYSPA ŚWIT';
export const SAVE_KEY = 'wyspa_swit_save_v2';
export const MAX_LEVEL = 60;
export const MAX_SKILL_RANK = 10;

const item = (id, def) => ({
  ...def,
  get name() { return t(`content.items.${id}.name`); },
  get desc() { return t(`content.items.${id}.desc`); },
});

export const ITEMS = {
  scrap: item('scrap', { cat: 'material', color: '#a9bcc7' }),
  wood: item('wood', { cat: 'material', color: '#c58b52' }),
  cloth: item('cloth', { cat: 'material', color: '#e8d8bb' }),
  electronics: item('electronics', { cat: 'material', color: '#62d8e8' }),
  herbs: item('herbs', { cat: 'material', color: '#8ed36b' }),
  mushroom: item('mushroom', { cat: 'material', color: '#e7a56d' }),
  canned: item('canned', { cat: 'food', color: '#f2b24b', heal: 25, hunger: 35 }),
  fish: item('fish', { cat: 'material', color: '#83c7de' }),
  crystal: item('crystal', { cat: 'material', color: '#7aecdf' }),
  amber: item('amber', { cat: 'quest', color: '#ffb23e' }),
  relic: item('relic', { cat: 'material', color: '#e3c78a' }),
  apteczka: item('apteczka', { cat: 'food', color: '#ff7a6e', heal: 60, hunger: 0 }),
  grilled_fish: item('grilled_fish', { cat: 'food', color: '#ffc36b', heal: 40, hunger: 55 }),
  firecracker: item('firecracker', { cat: 'throwable', color: '#ff8d4a' }),
  alloy: item('alloy', { cat: 'material', color: '#b8c6d6' }),
  core: item('core', { cat: 'material', color: '#ff9b5c' }),
  energy: item('energy', { cat: 'food', color: '#7fe7dc', heal: 18, hunger: 22, stamina: 55 }),
  stew: item('stew', { cat: 'food', color: '#e79a4f', heal: 65, hunger: 75 }),
  ration: item('ration', { cat: 'food', color: '#d5b26f', heal: 35, hunger: 60 }),
  salve: item('salve', { cat: 'food', color: '#8fd98f', heal: 35, hunger: 0 }),
  stim: item('stim', { cat: 'food', color: '#ff5e8a', heal: 110, hunger: 0 }),
};

export const ITEM_ORDER = [
  'scrap', 'wood', 'cloth', 'electronics', 'herbs', 'mushroom', 'crystal', 'amber', 'relic',
  'alloy', 'core', 'apteczka', 'stim', 'stew', 'grilled_fish', 'ration', 'canned', 'energy',
  'salve', 'fish', 'firecracker',
];

const weapon = (id, def) => ({
  ...def,
  get name() { return t(`content.weapons.${id}.name`); },
  get desc() { return t(`content.weapons.${id}.desc`); },
});

// Twelve weapon tiers from a simple stick to the Echo Scepter. Later tiers add
// stun, critical chance and lifesteal, giving a long but readable progression.
export const WEAPONS = {
  kij: weapon('kij', { dmg: 12, range: 2.05, arc: 1.35, cd: 0.5, tier: 0 }),
  topor: weapon('topor', { dmg: 19, range: 2.2, arc: 1.48, cd: 0.48, tier: 1 }),
  lom: weapon('lom', { dmg: 27, range: 2.3, arc: 1.28, cd: 0.46, tier: 2 }),
  bejsbol: weapon('bejsbol', { dmg: 35, range: 2.5, arc: 1.52, cd: 0.44, tier: 3 }),
  taser: weapon('taser', { dmg: 48, range: 2.45, arc: 1.65, cd: 0.4, tier: 4, stun: 0.55 }),
  maczeta: weapon('maczeta', { dmg: 62, range: 2.5, arc: 1.46, cd: 0.38, tier: 5, crit: 0.12 }),
  mlot: weapon('mlot', { dmg: 80, range: 2.62, arc: 1.58, cd: 0.55, tier: 6, stun: 0.42, crit: 0.1 }),
  kosa: weapon('kosa', { dmg: 98, range: 2.78, arc: 1.72, cd: 0.34, tier: 7, crit: 0.2 }),
  palnik: weapon('palnik', { dmg: 122, range: 2.72, arc: 1.42, cd: 0.42, tier: 8, stun: 0.22, crit: 0.16 }),
  halabarda: weapon('halabarda', { dmg: 148, range: 3.15, arc: 1.4, cd: 0.5, tier: 9, crit: 0.18 }),
  miecz_switu: weapon('miecz_switu', { dmg: 180, range: 2.92, arc: 1.66, cd: 0.38, tier: 10, stun: 0.3, crit: 0.22, lifesteal: 0.035 }),
  berlo_echa: weapon('berlo_echa', { dmg: 222, range: 3.1, arc: 1.9, cd: 0.42, tier: 11, stun: 0.68, crit: 0.26, lifesteal: 0.06 }),
};

export const WEAPON_ORDER = [
  'kij', 'topor', 'lom', 'bejsbol', 'taser', 'maczeta', 'mlot', 'kosa', 'palnik',
  'halabarda', 'miecz_switu', 'berlo_echa',
];

const armor = (id, def) => ({
  ...def,
  get name() { return t(`content.armors.${id}.name`); },
  get desc() { return t(`content.armors.${id}.desc`); },
});

// Armor gives percentage damage reduction (capped at 70%). There are eleven
// craftable tiers plus the starting clothes.
export const ARMORS = {
  none: armor('none', { def: 0, tier: 0 }),
  skorzana: armor('skorzana', { def: 8, tier: 1 }),
  pikowana: armor('pikowana', { def: 16, tier: 2 }),
  keson: armor('keson', { def: 26, tier: 3 }),
  pancerna: armor('pancerna', { def: 38, tier: 4 }),
  plaszcz_lowcy: armor('plaszcz_lowcy', { def: 50, tier: 5 }),
  zbroja_pustynna: armor('zbroja_pustynna', { def: 64, tier: 6 }),
  zbroja_gladiatora: armor('zbroja_gladiatora', { def: 80, tier: 7 }),
  egzoszkielet: armor('egzoszkielet', { def: 98, tier: 8 }),
  zbroja_sztormowa: armor('zbroja_sztormowa', { def: 118, tier: 9 }),
  zbroja_echa: armor('zbroja_echa', { def: 142, tier: 10 }),
  zbroja_switu: armor('zbroja_switu', { def: 170, tier: 11 }),
};
export const ARMOR_ORDER = Object.keys(ARMORS);

const recipe = (id, type, need, reqLevel = 1) => ({
  id, type, need, reqLevel,
  get name() { return t(`content.recipes.${id}.name`); },
  get desc() { return t(`content.recipes.${id}.desc`); },
});

export const RECIPES = [
  // Weapons
  recipe('topor', 'weapon', { wood: 3, scrap: 4 }, 1),
  recipe('lom', 'weapon', { scrap: 7, wood: 2, cloth: 1 }, 3),
  recipe('bejsbol', 'weapon', { wood: 4, scrap: 6, cloth: 2 }, 6),
  recipe('taser', 'weapon', { scrap: 8, electronics: 4, crystal: 1 }, 10),
  recipe('maczeta', 'weapon', { scrap: 10, wood: 3, cloth: 3, alloy: 1 }, 14),
  recipe('mlot', 'weapon', { scrap: 12, wood: 5, alloy: 3 }, 19),
  recipe('kosa', 'weapon', { scrap: 14, electronics: 6, alloy: 4 }, 24),
  recipe('palnik', 'weapon', { scrap: 16, electronics: 10, alloy: 4, core: 1 }, 29),
  recipe('halabarda', 'weapon', { alloy: 6, wood: 6, crystal: 3, core: 1 }, 35),
  recipe('miecz_switu', 'weapon', { alloy: 8, core: 3, crystal: 5, relic: 1 }, 43),
  recipe('berlo_echa', 'weapon', { alloy: 12, core: 5, crystal: 6, relic: 2 }, 52),
  // Armor
  recipe('skorzana', 'armor', { cloth: 4, wood: 2, scrap: 2 }, 2),
  recipe('pikowana', 'armor', { cloth: 6, scrap: 5, alloy: 1 }, 7),
  recipe('keson', 'armor', { scrap: 8, cloth: 4, alloy: 2 }, 12),
  recipe('pancerna', 'armor', { scrap: 12, alloy: 4, cloth: 4 }, 18),
  recipe('plaszcz_lowcy', 'armor', { cloth: 8, herbs: 4, alloy: 5, crystal: 1 }, 24),
  recipe('zbroja_pustynna', 'armor', { alloy: 6, cloth: 8, scrap: 12, core: 1 }, 30),
  recipe('zbroja_gladiatora', 'armor', { alloy: 9, scrap: 16, crystal: 3, core: 1 }, 36),
  recipe('egzoszkielet', 'armor', { alloy: 12, electronics: 8, core: 2 }, 42),
  recipe('zbroja_sztormowa', 'armor', { alloy: 16, electronics: 10, core: 3, crystal: 4 }, 48),
  recipe('zbroja_echa', 'armor', { alloy: 20, core: 5, crystal: 6, relic: 1 }, 54),
  recipe('zbroja_switu', 'armor', { alloy: 26, core: 7, crystal: 8, relic: 3 }, 59),
  // Consumables and refined materials
  recipe('apteczka', 'item', { cloth: 2, herbs: 2 }, 1),
  recipe('grillowana_ryba', 'item', { fish: 1, wood: 1 }, 1),
  recipe('firecracker', 'item', { scrap: 2, cloth: 1, electronics: 1 }, 1),
  recipe('alloy', 'item', { scrap: 4, electronics: 1 }, 1),
  recipe('core', 'item', { crystal: 2, electronics: 2, alloy: 1 }, 5),
  recipe('ration', 'item', { canned: 1, mushroom: 1 }, 1),
  recipe('energy', 'item', { herbs: 1, mushroom: 1 }, 1),
  recipe('salve', 'item', { herbs: 2, cloth: 1 }, 2),
  recipe('stew', 'item', { mushroom: 2, herbs: 2, canned: 1 }, 4),
  recipe('stim', 'item', { apteczka: 1, herbs: 2, energy: 1 }, 8),
];

export const CONSUMABLE_PRIORITY = ['stim', 'apteczka', 'stew', 'grilled_fish', 'salve', 'ration', 'canned', 'energy'];

const skill = (id, icon, max) => ({
  id, icon, max,
  get name() { return t(`content.skills.${id}.name`); },
  get desc() { return t(`content.skills.${id}.desc`); },
});

export const SKILLS = [
  skill('sila', 'topor', MAX_SKILL_RANK),
  skill('kondycja', 'heart', MAX_SKILL_RANK),
  skill('zwinnosc', 'dodge', MAX_SKILL_RANK),
  skill('zlomiarz', 'scrap', MAX_SKILL_RANK),
  skill('pancerz', 'shield', MAX_SKILL_RANK),
  skill('lowca', 'attack', MAX_SKILL_RANK),
];

const enemy = (id, def) => ({
  ...def,
  get name() { return t(`content.enemies.${id}.name`); },
});

export const ENEMIES = {
  shambler: enemy('shambler', {
    hp: 44, speed: 2.25, dmg: 8, range: 1.6, atkCd: 1.45, xp: 16,
    scale: 1.0, color: 0x7e9c67, eye: 0xffc55c, aggro: 11, radius: 0.48,
    loot: { scrap: [0, 1], cloth: [0, 1] },
  }),
  runner: enemy('runner', {
    hp: 32, speed: 3.9, dmg: 9, range: 1.5, atkCd: 1.0, xp: 20,
    scale: 0.92, color: 0xc86c4d, eye: 0xffe08a, aggro: 13, radius: 0.42,
    loot: { cloth: [1, 1], scrap: [0, 1] },
  }),
  brute: enemy('brute', {
    hp: 150, speed: 1.7, dmg: 19, range: 2.15, atkCd: 1.85, xp: 55,
    scale: 1.5, color: 0x7b6099, eye: 0xff8d5a, aggro: 10.5, radius: 0.72,
    loot: { scrap: [1, 2], cloth: [0, 1], crystal: [0, 1], alloy: [0, 1] },
  }),
  spitter: enemy('spitter', {
    hp: 54, speed: 2.15, dmg: 9, range: 8.5, atkCd: 2.2, xp: 30,
    scale: 0.98, color: 0x4fa89e, eye: 0xd6ff7c, aggro: 12, radius: 0.46, ranged: true,
    loot: { herbs: [1, 2], cloth: [0, 1], electronics: [0, 1] },
  }),
  hound: enemy('hound', {
    hp: 96, speed: 4.7, dmg: 16, range: 1.65, atkCd: 0.95, xp: 58, minLevel: 8,
    scale: 0.9, color: 0x9a5d45, eye: 0xfff09a, aggro: 15, radius: 0.44,
    loot: { cloth: [1, 2], scrap: [0, 2], alloy: [0, 1] },
  }),
  brute_elite: enemy('brute_elite', {
    hp: 520, speed: 2.0, dmg: 34, range: 2.35, atkCd: 1.65, xp: 190, minLevel: 14,
    scale: 1.62, color: 0x634b7f, eye: 0xff7048, aggro: 12, radius: 0.78, elite: true,
    loot: { scrap: [2, 3], alloy: [1, 2], crystal: [1, 2], core: [0, 1] },
  }),
  spitter_elite: enemy('spitter_elite', {
    hp: 270, speed: 2.45, dmg: 23, range: 9.5, atkCd: 1.85, xp: 145, minLevel: 16,
    scale: 1.12, color: 0x3f8e86, eye: 0xd6ff7c, aggro: 14, radius: 0.5, ranged: true, elite: true,
    loot: { herbs: [1, 3], electronics: [1, 2], crystal: [1, 1], core: [0, 1] },
  }),
  warden: enemy('warden', {
    hp: 950, speed: 2.15, dmg: 44, range: 2.7, atkCd: 1.5, xp: 430, minLevel: 20,
    scale: 1.85, color: 0x6e4a6e, eye: 0xffd36b, aggro: 13, radius: 0.92, boss: true, elite: true, bossKind: 'warden',
    loot: { alloy: [2, 4], core: [1, 2], relic: [1, 1], crystal: [2, 3] },
  }),
  boss: enemy('boss', {
    hp: 950, speed: 2.55, dmg: 22, range: 2.8, atkCd: 1.55, xp: 600,
    scale: 2.25, color: 0x9a4a55, eye: 0xffe089, aggro: 18, radius: 1.05, boss: true, bossKind: 'steward',
    loot: { relic: [2, 2], crystal: [2, 2], core: [1, 1] },
  }),
  boss_bunker: enemy('boss_bunker', {
    hp: 2600, speed: 2.35, dmg: 52, range: 2.9, atkCd: 1.35, xp: 1150, minLevel: 24,
    scale: 2.05, color: 0x7c5a3a, eye: 0xffb04a, aggro: 20, radius: 1.0, boss: true, elite: true, bossKind: 'bunker',
    loot: { core: [3, 4], alloy: [5, 7], relic: [1, 2], crystal: [3, 4] },
  }),
  boss_final: enemy('boss_final', {
    hp: 6200, speed: 2.6, dmg: 68, range: 3.0, atkCd: 1.3, xp: 3200, minLevel: 40,
    scale: 2.55, color: 0xb04450, eye: 0xfff2b0, aggro: 24, radius: 1.15, boss: true, elite: true, bossKind: 'final',
    loot: { relic: [4, 5], core: [4, 6], alloy: [6, 9], crystal: [5, 7] },
  }),
};

const region = (id, test) => ({
  id, test,
  get name() { return t(`content.regions.${id}.name`); },
  get sub() { return t(`content.regions.${id}.sub`); },
});

export const REGIONS = [
  region('bunker', (x, z) => Math.hypot(x - 76, z + 86) < 21),
  region('suburbs', (x, z) => x > 70 && z > -34 && z < 46),
  region('quarry', (x, z) => x > 48 && z >= 46),
  region('highlands', (x, z) => x < -68 && z < 22),
  region('ashlands', (x, z) => z < -72 && x >= -68 && x < 62),
  region('wreckbay', (x, z) => x < -55 && z > 55),
  region('temple', (x, z) => Math.hypot(x - 38, z + 48) < 14.5),
  region('camp', (x, z) => Math.hypot(x, z - 46) < 13),
  region('city', (x, z) => x > 27 && x <= 70 && z > -2 && z < 37),
  region('forest', (x, z) => x < -25 && x >= -70 && z > 8 && z <= 68),
  region('beach', (x, z) => z > 57 && x >= -55 && x < 62),
  region('marsh', (x, z) => z < -14 && x < 27 && x >= -70),
  region('meadow', () => true),
];

export function regionAt(x, z) {
  return REGIONS.find((r) => r.test(x, z));
}

const campfire = (id, x, z, active) => ({
  id, x, z, active,
  get name() { return t(`content.campfires.${id}.name`); },
});

export const CAMPFIRES = [
  campfire('camp', 0, 45.2, true),
  campfire('forest', -42, 38, false),
  campfire('bog', -18, -36, false),
  campfire('city', 55, 9.5, false),
  campfire('suburbs', 96, 14, false),
  campfire('highlands', -104, -30, false),
  campfire('quarry', 94, 69, false),
  campfire('ashlands', 26, -90, false),
  campfire('wreckbay', -84, 76, false),
  campfire('bunker', 76, -82, false),
];

export const SHELTERS = [
  { id: 'suburbs', x: 96, z: 11, region: 'suburbs', campfireId: 'suburbs', nameKey: 'suburbs' },
  { id: 'highlands', x: -104, z: -27, region: 'highlands', campfireId: 'highlands', nameKey: 'highlands' },
  { id: 'quarry', x: 94, z: 66, region: 'quarry', campfireId: 'quarry', nameKey: 'quarry' },
  { id: 'ashlands', x: 26, z: -87, region: 'ashlands', campfireId: 'ashlands', nameKey: 'ashlands' },
  { id: 'wreckbay', x: -84, z: 73, region: 'wreckbay', campfireId: 'wreckbay', nameKey: 'wreckbay' },
  { id: 'bunker', x: 76, z: -86, region: 'bunker', campfireId: 'bunker', nameKey: 'bunker' },
];

// The underground city instance. Physically it is a walled, sunken district in
// the north-east of the enlarged island; the hatch teleports the player inside.
export const BUNKER = {
  x: 76, z: -86, r: 19,
  hatch: { x: 98, z: 4 },
  spawn: { x: 76, z: -75, facing: Math.PI },
  exit: { x: 76, z: -72 },
  return: { x: 98, z: 7, facing: 0 },
};

export const TOWER_DEFS = (() => {
  const tower = (id, x, z) => ({
    id, x, z,
    get name() { return t(`content.towers.${id}.name`); },
    get region() { return t(`content.towers.${id}.region`); },
  });
  return [tower('city', 58.5, 18.5), tower('forest', -58, 31), tower('bog', -8, -53)];
})();

export const TOWER_COST = { scrap: 4, electronics: 2 };

export const AMBER_SPOTS = [
  { x: -14, z: 64, get region() { return t('content.regions.beach.name'); } },
  { x: -34, z: 52, get region() { return t('content.regions.forest.name'); } },
  { x: -26, z: -24, get region() { return t('content.regions.marsh.name'); } },
];

const note = (id, x, z) => ({
  id, x, z,
  get title() { return t(`content.notes.${id}.title`); },
  get place() { return t(`content.notes.${id}.place`); },
  get text() { return t(`content.notes.${id}.text`); },
});

export const NOTES = [
  note('note_1', 17.5, 67.5),
  note('note_2', -6.2, 8.2),
  note('note_3', 38.2, 9.0),
  note('note_4', -51.4, 41.8),
  note('note_5', -15.4, -35.2),
  note('note_6', 23.5, -37.0),
  note('note_7', 91.5, 15.5),
  note('note_8', -100.5, -22.5),
  note('note_9', 89.5, 61.0),
  note('note_10', 34.0, -82.0),
  note('note_11', -78.0, 69.0),
  note('note_12', 70.0, -79.0),
];

const dialogue = (id) => ({
  get lines() { return t(`content.dialogues.${id}`); },
});

export const DIALOGUES = {
  get barnaba_intro() { return t('content.dialogues.barnaba_intro'); },
  get barnaba_amber_offer() { return t('content.dialogues.barnaba_amber_offer'); },
  get barnaba_amber_wait() { return t('content.dialogues.barnaba_amber_wait'); },
  get barnaba_amber_done() { return t('content.dialogues.barnaba_amber_done'); },
  get barnaba_after() { return t('content.dialogues.barnaba_after'); },
};

export function getTips() {
  const tips = t('content.tips');
  return Array.isArray(tips) ? tips : [];
}

// =====================================================================
//  NPCs & SIDE QUESTS (100 generated, ten per NPC)
// =====================================================================
export const NPC_DEFS = [
  { id: 'barnaba', x: 5.7, z: 43.6, rot: -1.05, style: 'barnaba', region: 'camp' },
  { id: 'klara', x: 10.6, z: 44.4, rot: -1.5, style: 'klara', region: 'camp' },
  { id: 'mira', x: 91.2, z: 10.4, rot: -2.2, style: 'mira', region: 'suburbs' },
  { id: 'wanda', x: -105.2, z: -26.4, rot: 1.1, style: 'wanda', region: 'highlands' },
  { id: 'tobiasz', x: 92.2, z: 65.2, rot: -0.7, style: 'tobiasz', region: 'quarry' },
  { id: 'luna', x: 24.4, z: -86.2, rot: 2.2, style: 'luna', region: 'ashlands' },
  { id: 'jozef', x: -85.2, z: 72.2, rot: 0.6, style: 'jozef', region: 'wreckbay' },
  { id: 'grot', x: 69.5, z: -88.5, rot: 2.4, style: 'grot', region: 'bunker' },
  { id: 'vela', x: 80.5, z: -91.5, rot: 3.6, style: 'vela', region: 'bunker' },
  { id: 'oktor', x: 81.5, z: -81.5, rot: 3.8, style: 'oktor', region: 'bunker' },
];

const npcName = (id) => t(`expansion.npcs.${id}.name`);

export const NPCS = NPC_DEFS.map((def) => ({
  ...def,
  get name() { return npcName(def.id); },
  get role() { return t(`expansion.npcs.${def.id}.role`); },
}));

const propLabel = (id) => {
  const key = `expansion.props.${id}`;
  const v = t(key);
  return v === key ? t(`content.props.${id}`) : v;
};

const SIDE_TYPES = ['cull', 'salvage', 'gather', 'scout', 'craft', 'fish', 'elite', 'relics', 'cores', 'cull'];
const CULL_TARGETS = ['shambler', 'runner', 'spitter', 'brute', 'hound', 'brute_elite', 'spitter_elite', 'hound', 'brute_elite', 'warden'];
const SALVAGE_TARGETS = ['crate', 'barrel', 'car', 'generator', 'terminal', 'locker', 'totem', 'crystal', 'vending', 'supply'];
const GATHER_TARGETS = ['scrap', 'wood', 'cloth', 'herbs', 'electronics', 'crystal', 'alloy', 'core', 'relic', 'mushroom'];
const SCOUT_TARGETS = ['suburbs', 'highlands', 'quarry', 'ashlands', 'wreckbay', 'bunker', 'forest', 'marsh', 'beach', 'city'];

const sideTargetName = (type, target) => {
  if (type === 'cull') return ENEMIES[target].name;
  if (type === 'salvage') return propLabel(target);
  if (type === 'gather' || type === 'relics' || type === 'cores') return ITEMS[target].name;
  if (type === 'scout') return t(`content.regions.${target}.name`);
  if (type === 'craft' || type === 'fish' || type === 'elite') return t(`expansion.side.targets.${type}`);
  return '';
};

const sideMetric = (type, target) => (s) => {
  if (type === 'cull') return s.stats.killsByType?.[target] || 0;
  if (type === 'salvage') return s.stats.brokenByKind?.[target] || 0;
  if (type === 'craft') return s.stats.crafted || 0;
  if (type === 'fish') return s.stats.fishCaught || 0;
  if (type === 'elite') return s.stats.elitesKilled || 0;
  if (type === 'scout') return s.visited?.[target] ? 1 : 0;
  return 0;
};

const sideCount = (type, target, tier) => {
  switch (type) {
    case 'cull': return 5 + tier * 2;
    case 'salvage': return 6 + tier * 2;
    case 'gather': {
      const rare = ['crystal', 'alloy', 'core', 'relic'].includes(target);
      return rare ? 2 + Math.floor(tier / 3) : 5 + Math.floor(tier * 0.8);
    }
    case 'scout': return 1;
    case 'craft': return 3 + Math.floor(tier * 0.7);
    case 'fish': return 2 + Math.floor(tier * 0.8);
    case 'elite': return 1 + Math.floor(tier / 2);
    case 'relics': return 1 + Math.floor(tier / 3);
    case 'cores': return 1 + Math.floor((tier + 1) / 3);
    default: return 5;
  }
};

function makeSideQuest(npc, npcIndex, tier) {
  const id = `sq_${npc.id}_${tier + 1}`;
  const type = SIDE_TYPES[(tier + npcIndex) % SIDE_TYPES.length];
  let target = '';
  if (type === 'cull') target = CULL_TARGETS[(tier + npcIndex * 3) % CULL_TARGETS.length];
  else if (type === 'salvage') target = SALVAGE_TARGETS[(tier + npcIndex * 2) % SALVAGE_TARGETS.length];
  else if (type === 'gather') target = GATHER_TARGETS[(tier + npcIndex) % GATHER_TARGETS.length];
  else if (type === 'relics') target = 'relic';
  else if (type === 'cores') target = 'core';
  else if (type === 'scout') target = SCOUT_TARGETS[(tier + npcIndex) % SCOUT_TARGETS.length];
  const count = sideCount(type, target, tier);
  const reqLevel = Math.min(59, 1 + npcIndex * 2 + tier * 5);
  const deliver = type === 'gather' || type === 'relics' || type === 'cores';
  const reward = {
    xp: Math.round(34 + reqLevel * 17 + tier * 20),
    items: {},
    skillPoints: tier === 9 ? 1 : 0,
  };
  if (tier >= 2) reward.items.alloy = 1 + Math.floor(tier / 2);
  if (tier >= 4 && tier % 2 === 0) reward.items.core = 1 + Math.floor(tier / 5);
  if (tier === 9) { reward.items.core = (reward.items.core || 0) + 2; reward.items.stim = 2; }
  const metric = deliver ? null : sideMetric(type, target);
  return {
    id, npcId: npc.id, tier, type, target, count, reqLevel, deliver, reward, metric,
    get npcName() { return npcName(npc.id); },
    get targetName() { return sideTargetName(type, target); },
    get title() {
      return tf(`expansion.side.types.${type}.title`, {
        npc: this.npcName, target: this.targetName, n: count, tier: tier + 1,
      });
    },
    get desc() {
      return tf(`expansion.side.types.${type}.desc`, {
        npc: this.npcName, target: this.targetName, n: count, tier: tier + 1,
      });
    },
    steps(s) {
      const p = sideQuestProgress(this, s);
      return [{
        text: tf('expansion.side.objective', { target: this.targetName || npcName(npc.id), n: count, have: p }),
        done: p >= count,
      }];
    },
  };
}

export function sideQuestProgress(q, s) {
  if (!q || !s) return 0;
  const st = s.side?.[q.id];
  if (!st) return 0;
  const raw = q.deliver ? (s.inv[q.target] || 0) : (q.metric ? q.metric(s) - (st.base || 0) : 0);
  return Math.max(0, Math.min(q.count, Math.floor(raw)));
}

export const SIDE_QUESTS = [];
for (let ni = 0; ni < NPCS.length; ni++) {
  for (let tier = 0; tier < 10; tier++) SIDE_QUESTS.push(makeSideQuest(NPCS[ni], ni, tier));
}
export const SIDE_QUEST_MAP = Object.fromEntries(SIDE_QUESTS.map((q) => [q.id, q]));
export function sideQuestsFor(npcId) {
  return SIDE_QUESTS.filter((q) => q.npcId === npcId);
}

const MAIN_LABEL = (id) => ({
  get title() { return t(`expansion.mainQuests.${id}.title`); },
  get desc() { return t(`expansion.mainQuests.${id}.desc`); },
});
const mainObjective = (id) => t(`expansion.mainQuests.${id}.objective`);

const quest = (id, steps, auto = false, done = null) => ({
  ...MAIN_LABEL(id), id, auto, done, steps,
});

// 30 main quests: the original four-step prologue plus a 26-chapter post-victory
// campaign that opens the enlarged island and the Bunker-City.
export const MAIN_QUEST_ORDER = [
  'q_talk', 'q_gather', 'q_towers', 'q_boss', 'q_done',
  'q_suburbs', 'q_highlands', 'q_quarry', 'q_ashlands', 'q_wreckbay',
  'q_shelters', 'q_engineer', 'q_generators', 'q_cores', 'q_hatch',
  'q_bunker_lead', 'q_bunker_purge', 'q_bunker_systems', 'q_bunker_warden', 'q_bunker_reactor',
  'q_forge', 'q_relics', 'q_notes', 'q_hunt_ash', 'q_elites',
  'q_armor', 'q_wardens', 'q_cores_big', 'q_final_boss', 'q_epilogue',
];

const one = (id, done) => [{ text: mainObjective(id), done: !!done }];

export const MAIN_QUESTS = {
  q_talk: quest('q_talk', () => [{ text: t('content.quests.q_talk.steps.0'), done: false }]),
  q_gather: quest('q_gather', (s) => [
    { text: t('content.quests.q_gather.steps.0'), done: s.inv.wood >= 3 && s.inv.scrap >= 4 },
    { text: t('content.quests.q_gather.steps.1'), done: s.quests.craftedAxe },
  ], true, (s) => s.quests.craftedAxe),
  q_towers: quest('q_towers', (s) => TOWER_DEFS.map((tw) => ({
    text: tf('content.quests.q_towers.step', { tower: tw.name, region: tw.region }),
    done: s.towers[tw.id],
  })), true, (s) => TOWER_DEFS.every((tw) => s.towers[tw.id])),
  q_boss: quest('q_boss', (s) => one('q_boss', s.quests.bossDefeated)),
  q_done: quest('q_done', (s) => one('q_done', false)),

  q_suburbs: quest('q_suburbs', (s) => one('q_suburbs', !!s.visited.suburbs), true, (s) => !!s.visited.suburbs),
  q_highlands: quest('q_highlands', (s) => one('q_highlands', !!s.visited.highlands), true, (s) => !!s.visited.highlands),
  q_quarry: quest('q_quarry', (s) => one('q_quarry', !!s.visited.quarry), true, (s) => !!s.visited.quarry),
  q_ashlands: quest('q_ashlands', (s) => one('q_ashlands', !!s.visited.ashlands), true, (s) => !!s.visited.ashlands),
  q_wreckbay: quest('q_wreckbay', (s) => one('q_wreckbay', !!s.visited.wreckbay), true, (s) => !!s.visited.wreckbay),

  q_shelters: quest('q_shelters', (s) => {
    const ids = ['suburbs', 'highlands', 'quarry', 'ashlands', 'wreckbay'];
    const lit = ids.filter((id) => s.campfires[id]).length;
    return [{ text: tf('expansion.mainQuests.q_shelters.objective', { have: lit, n: ids.length }), done: lit >= ids.length }];
  }, true, (s) => ['suburbs', 'highlands', 'quarry', 'ashlands', 'wreckbay'].every((id) => s.campfires[id])),

  q_engineer: quest('q_engineer', (s) => one('q_engineer', !!s.metNpc.mira)),
  q_generators: quest('q_generators', (s) => one('q_generators', (s.stats.brokenByKind.generator || 0) >= 5), true, (s) => (s.stats.brokenByKind.generator || 0) >= 5),
  q_cores: quest('q_cores', (s) => one('q_cores', (s.stats.coresFound || 0) >= 3), true, (s) => (s.stats.coresFound || 0) >= 3),
  q_hatch: quest('q_hatch', (s) => one('q_hatch', !!s.visited.bunker), true, (s) => !!s.visited.bunker),
  q_bunker_lead: quest('q_bunker_lead', (s) => one('q_bunker_lead', !!s.metNpc.vela)),
  q_bunker_purge: quest('q_bunker_purge', (s) => one('q_bunker_purge', (s.stats.bunkerKills || 0) >= 10), true, (s) => (s.stats.bunkerKills || 0) >= 10),
  q_bunker_systems: quest('q_bunker_systems', (s) => one('q_bunker_systems', (s.stats.brokenByKind.terminal || 0) >= 3), true, (s) => (s.stats.brokenByKind.terminal || 0) >= 3),
  q_bunker_warden: quest('q_bunker_warden', (s) => one('q_bunker_warden', (s.stats.wardensKilled || 0) >= 1), true, (s) => (s.stats.wardensKilled || 0) >= 1),
  q_bunker_reactor: quest('q_bunker_reactor', (s) => one('q_bunker_reactor', !!s.quests.reactorTalked)),
  q_forge: quest('q_forge', (s) => one('q_forge', WEAPON_ORDER.some((id) => s.weapons[id] && WEAPONS[id].tier >= 8)), true, (s) => WEAPON_ORDER.some((id) => s.weapons[id] && WEAPONS[id].tier >= 8)),
  q_relics: quest('q_relics', (s) => one('q_relics', (s.stats.relicsFound || 0) >= 5), true, (s) => (s.stats.relicsFound || 0) >= 5),
  q_notes: quest('q_notes', (s) => one('q_notes', NOTES.every((n) => s.notes[n.id])), true, (s) => NOTES.every((n) => s.notes[n.id])),
  q_hunt_ash: quest('q_hunt_ash', (s) => one('q_hunt_ash', (s.stats.ashKills || 0) >= 20), true, (s) => (s.stats.ashKills || 0) >= 20),
  q_elites: quest('q_elites', (s) => one('q_elites', (s.stats.elitesKilled || 0) >= 5), true, (s) => (s.stats.elitesKilled || 0) >= 5),
  q_armor: quest('q_armor', (s) => one('q_armor', (ARMORS[s.armor]?.tier || 0) >= 6), true, (s) => (ARMORS[s.armor]?.tier || 0) >= 6),
  q_wardens: quest('q_wardens', (s) => one('q_wardens', (s.stats.wardensKilled || 0) >= 3), true, (s) => (s.stats.wardensKilled || 0) >= 3),
  q_cores_big: quest('q_cores_big', (s) => one('q_cores_big', (s.stats.coresFound || 0) >= 8), true, (s) => (s.stats.coresFound || 0) >= 8),
  q_final_boss: quest('q_final_boss', (s) => one('q_final_boss', (s.stats.finalBoss || 0) >= 1), true, (s) => (s.stats.finalBoss || 0) >= 1),
  q_epilogue: quest('q_epilogue', (s) => one('q_epilogue', !!s.quests.epilogueTalked)),
};

export const SIDE_QUEST = {
  s_amber: {
    get title() { return t('content.sideQuest.s_amber.title'); },
    get desc() { return t('content.sideQuest.s_amber.desc'); },
    steps: (s) => [
      { text: t('content.sideQuest.s_amber.steps.0'), done: s.quests.amberFound >= 3 },
      { text: tf('content.sideQuest.s_amber.steps.1', { n: s.inv.amber }), done: s.quests.amberDone },
    ],
  },
};

export function xpNeeded(level) {
  if (level >= MAX_LEVEL) return Infinity;
  return Math.round(70 + (level - 1) * 48 + Math.pow(level - 1, 1.72) * 7);
}
