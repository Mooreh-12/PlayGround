// All content definitions for WYSPA ŚWIT. Original world, story and names.
// Localized strings are exposed as live getters so the language can be switched
// at runtime without rebuilding any game data.
import { t, tf } from './i18n.js';

export const GAME_TITLE = 'WYSPA ŚWIT';
export const SAVE_KEY = 'wyspa_swit_save_v2';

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
};

export const ITEM_ORDER = [
  'scrap', 'wood', 'cloth', 'electronics', 'herbs', 'mushroom', 'crystal', 'amber', 'relic',
  'apteczka', 'canned', 'grilled_fish', 'fish', 'firecracker',
];

const weapon = (id, def) => ({
  ...def,
  get name() { return t(`content.weapons.${id}.name`); },
  get desc() { return t(`content.weapons.${id}.desc`); },
});

export const WEAPONS = {
  kij: weapon('kij', { dmg: 12, range: 2.05, arc: 1.35, cd: 0.5, tier: 0 }),
  topor: weapon('topor', { dmg: 19, range: 2.2, arc: 1.48, cd: 0.48, tier: 1 }),
  lom: weapon('lom', { dmg: 27, range: 2.3, arc: 1.28, cd: 0.46, tier: 2 }),
  bejsbol: weapon('bejsbol', { dmg: 35, range: 2.5, arc: 1.52, cd: 0.44, tier: 3 }),
  taser: weapon('taser', { dmg: 48, range: 2.45, arc: 1.65, cd: 0.4, tier: 4, stun: 0.55 }),
};

export const WEAPON_ORDER = ['kij', 'topor', 'lom', 'bejsbol', 'taser'];

const recipe = (id, type, need) => ({
  id, type, need,
  get name() { return t(`content.recipes.${id}.name`); },
  get desc() { return t(`content.recipes.${id}.desc`); },
});

export const RECIPES = [
  recipe('topor', 'weapon', { wood: 3, scrap: 4 }),
  recipe('lom', 'weapon', { scrap: 7, wood: 2, cloth: 1 }),
  recipe('bejsbol', 'weapon', { wood: 4, scrap: 6, cloth: 2 }),
  recipe('taser', 'weapon', { scrap: 8, electronics: 4, crystal: 1 }),
  recipe('apteczka', 'item', { cloth: 2, herbs: 2 }),
  recipe('grillowana_ryba', 'item', { fish: 1, wood: 1 }),
  recipe('firecracker', 'item', { scrap: 2, cloth: 1, electronics: 1 }),
];

export const CONSUMABLE_PRIORITY = ['apteczka', 'grilled_fish', 'canned'];

const skill = (id, icon, max) => ({
  id, icon, max,
  get name() { return t(`content.skills.${id}.name`); },
  get desc() { return t(`content.skills.${id}.desc`); },
});

export const SKILLS = [
  skill('sila', 'topor', 4),
  skill('kondycja', 'heart', 4),
  skill('zwinnosc', 'dodge', 4),
  skill('zlomiarz', 'scrap', 4),
];

const enemy = (id, def) => ({
  ...def,
  get name() { return t(`content.enemies.${id}.name`); },
});

export const ENEMIES = {
  shambler: enemy('shambler', {
    hp: 44, speed: 2.25, dmg: 8, range: 1.6, atkCd: 1.45, xp: 16,
    scale: 1.0, color: 0x7e9c67, eye: 0xffc55c, aggro: 11, radius: 0.48,
    loot: { scrap: [0, 1] },
  }),
  runner: enemy('runner', {
    hp: 32, speed: 3.9, dmg: 9, range: 1.5, atkCd: 1.0, xp: 20,
    scale: 0.92, color: 0xc86c4d, eye: 0xffe08a, aggro: 13, radius: 0.42,
    loot: { cloth: [1, 1], scrap: [0, 1] },
  }),
  brute: enemy('brute', {
    hp: 150, speed: 1.7, dmg: 19, range: 2.15, atkCd: 1.85, xp: 55,
    scale: 1.5, color: 0x7b6099, eye: 0xff8d5a, aggro: 10.5, radius: 0.72,
    loot: { scrap: [1, 2], cloth: [0, 1], crystal: [0, 1] },
  }),
  spitter: enemy('spitter', {
    hp: 54, speed: 2.15, dmg: 9, range: 8.5, atkCd: 2.2, xp: 30,
    scale: 0.98, color: 0x4fa89e, eye: 0xd6ff7c, aggro: 12, radius: 0.46, ranged: true,
    loot: { herbs: [1, 2], cloth: [0, 1] },
  }),
  boss: enemy('boss', {
    hp: 950, speed: 2.55, dmg: 22, range: 2.8, atkCd: 1.55, xp: 600,
    scale: 2.25, color: 0x9a4a55, eye: 0xffe089, aggro: 18, radius: 1.05, boss: true,
    loot: { relic: [2, 2], crystal: [2, 2] },
  }),
};

const region = (id, test) => ({
  id, test,
  get name() { return t(`content.regions.${id}.name`); },
  get sub() { return t(`content.regions.${id}.sub`); },
});

export const REGIONS = [
  region('temple', (x, z) => Math.hypot(x - 38, z + 48) < 14.5),
  region('camp', (x, z) => Math.hypot(x, z - 46) < 13),
  region('city', (x, z) => x > 27 && z > -2 && z < 37),
  region('forest', (x, z) => x < -25 && z > 8),
  region('beach', (x, z) => z > 57),
  region('marsh', (x, z) => z < -14 && x < 27),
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
];

const tower = (id, x, z) => ({
  id, x, z,
  get name() { return t(`content.towers.${id}.name`); },
  get region() { return t(`content.towers.${id}.region`); },
});

export const TOWER_DEFS = [
  tower('city', 58.5, 18.5),
  tower('forest', -58, 31),
  tower('bog', -8, -53),
];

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

const quest = (id, steps) => ({
  get title() { return t(`content.quests.${id}.title`); },
  get desc() { return t(`content.quests.${id}.desc`); },
  steps,
});

export const MAIN_QUESTS = {
  q_talk: quest('q_talk', () => [t('content.quests.q_talk.steps.0')]),
  q_gather: quest('q_gather', (s) => [
    { text: t('content.quests.q_gather.steps.0'), done: s.inv.wood >= 3 && s.inv.scrap >= 4 },
    { text: t('content.quests.q_gather.steps.1'), done: s.quests.craftedAxe },
  ]),
  q_towers: quest('q_towers', (s) => TOWER_DEFS.map((tw) => ({
    text: tf('content.quests.q_towers.step', { tower: tw.name, region: tw.region }),
    done: s.towers[tw.id],
  }))),
  q_boss: quest('q_boss', (s) => [
    { text: t('content.quests.q_boss.steps.0'), done: s.quests.bossDefeated },
  ]),
  q_done: quest('q_done', () => [
    { text: t('content.quests.q_done.steps.0'), done: false },
  ]),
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
  return 70 + (level - 1) * 55;
}
