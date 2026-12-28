// ELDORIA ONLINE — quest chains for all four regions.
// Objective types: kill {mob,count}, collect {item,count}, visit {map}.
export const QUESTS = {
  // ── Złotobrzeg ────────────────────────────────────────────────
  z_rats: {
    id: 'z_rats', giver: 'roland', map: 'meadow', title: 'Szczurzy problem', level: 1,
    story: 'Pola żyta opanowały szczury — wielkie jak koty i bezczelne jak poborcy podatkowi. Przetrzeb stadko, zanim zjedzą cały plon.',
    objectives: [{ type: 'kill', mob: 'rat', count: 6 }],
    rewards: { xp: 80, gold: 35, items: [{ id: 'potion_hp', count: 2 }] },
  },
  z_goblins: {
    id: 'z_goblins', giver: 'marceline', map: 'meadow', title: 'Cień na polach', level: 2,
    story: 'Gobliny rozbiły obóz na wschód od wioski. Póki siedzą w swoich szałasach, nikt nie wyjdzie za bramę. Przekonaj ich, że Złotobrzeg to zły adres.',
    objectives: [{ type: 'kill', mob: 'goblin', count: 5 }],
    rewards: { xp: 140, gold: 60, items: [{ id: 'potion_hp', count: 2 }] },
  },
  z_boars: {
    id: 'z_boars', giver: 'marceline', map: 'meadow', title: 'Kły dzików', level: 4,
    story: 'Wściekłe dziki wpadają na pola od południowego wschodu. Ich kły podobno znoszą pech — Roland twierdzi, że to bzdura, ale i tak zapłaci za dwa.',
    prerequisites: ['z_goblins'],
    objectives: [{ type: 'kill', mob: 'boar', count: 4 }, { type: 'collect', item: 'boar_tusk', count: 2 }],
    rewards: { xp: 210, gold: 85, gear: 'trinket_hunter' },
  },
  z_road: {
    id: 'z_road', giver: 'marceline', map: 'meadow', title: 'Tropem Szeptlasu', level: 4,
    story: 'W Szeptlesie mieszka Druidka Irena. Jeśli ktokolwiek wie, co porusza stworzeniami w naszych lasach, to właśnie ona. Udaj się do niej przez Kamień Podróży.',
    prerequisites: ['z_boars'],
    objectives: [{ type: 'visit', map: 'forest' }],
    rewards: { xp: 160, gold: 60, items: [{ id: 'potion_hp', count: 2 }] },
  },

  // ── Szeptlas ──────────────────────────────────────────────────
  f_wolves: {
    id: 'f_wolves', giver: 'irena', map: 'forest', title: 'Głód w mroku', level: 5,
    story: 'Leśne wilki podchodzą coraz bliżej polany. Nie są złe — są głodne i coś je wypiera z głębi lasu. Zanim znajdziemy źródło, musimy je powstrzymać.',
    objectives: [{ type: 'kill', mob: 'wolf', count: 5 }],
    rewards: { xp: 240, gold: 70, items: [{ id: 'potion_hp', count: 2 }] },
  },
  f_spiders: {
    id: 'f_spiders', giver: 'irena', map: 'forest', title: 'Jadowite serce', level: 7,
    story: 'Jadowe pajęczyce utkały gniazdo w północno-wschodniej części lasu. Ich jad zatruwa ziemię. Przynieś mi kilka gruczołów — użyję ich do odtrutki.',
    prerequisites: ['f_wolves'],
    objectives: [{ type: 'kill', mob: 'spider', count: 4 }, { type: 'collect', item: 'venom_gland', count: 2 }],
    rewards: { xp: 320, gold: 95, gear: 'trinket_leaf' },
  },
  f_shrooms: {
    id: 'f_shrooms', giver: 'irena', map: 'forest', title: 'Grzybobranie pod księżycem', level: 7,
    story: 'Grzyboludy na południowo-wschodniej polanie żywią się światłem księżyca. Ich kapelusze to potężny składnik eliksirów. Trzy wystarczą, by zrekompensować szkody.',
    prerequisites: ['f_wolves'],
    objectives: [{ type: 'kill', mob: 'mushroom', count: 4 }, { type: 'collect', item: 'glow_cap', count: 3 }],
    rewards: { xp: 300, gold: 85, items: [{ id: 'potion_mp', count: 2 }] },
  },
  f_road: {
    id: 'f_road', giver: 'irena', map: 'forest', title: 'Ku popiołom', level: 8,
    story: 'Zepsucie idzie z południa. Za Szeptlasem leżą Popielne Wzgórza, a tamtejszy kowal Brasmus wie więcej, niż mówi. Idź do niego — Kamień Podróży wskaże drogę.',
    prerequisites: ['f_spiders', 'f_shrooms'],
    objectives: [{ type: 'visit', map: 'ash' }],
    rewards: { xp: 280, gold: 90, items: [{ id: 'potion_hp2', count: 1 }] },
  },

  // ── Popielne Wzgórza ──────────────────────────────────────────
  a_skeletons: {
    id: 'a_skeletons', giver: 'brasmus', map: 'ash', title: 'Kości na wietrze', level: 9,
    story: 'Popielne szkielety nie chcą leżeć spokojnie. Wystarczy iskra z kuźni, żeby wstały i sięgnęły po stare miecze. Rozbij kilka, zanim zrobią sobie nowe.',
    objectives: [{ type: 'kill', mob: 'skeleton', count: 6 }],
    rewards: { xp: 420, gold: 110, items: [{ id: 'potion_hp2', count: 2 }] },
  },
  a_cinder: {
    id: 'a_cinder', giver: 'brasmus', map: 'ash', title: 'Żar w popiele', level: 11,
    story: 'Ogniste chowańce noszą w sobie żar, który nie gaśnie. Trzy takie rdzenie rozpalą moją piec do białości. Tylko uważaj — one parzą na odległość.',
    prerequisites: ['a_skeletons'],
    objectives: [{ type: 'kill', mob: 'cinderHound', count: 4 }, { type: 'collect', item: 'ember_core', count: 2 }],
    rewards: { xp: 500, gold: 130, items: [{ id: 'potion_hp2', count: 2 }] },
  },
  a_golem: {
    id: 'a_golem', giver: 'brasmus', map: 'ash', title: 'Serce z bazaltu', level: 13,
    story: 'Bazaltowe golemy strzegą południowo-wschodniego pola. W ich piersiach bije serce z czystego kamienia. Dwa wystarczą, bym wykuł ci coś wyjątkowego.',
    prerequisites: ['a_cinder'],
    objectives: [{ type: 'kill', mob: 'golem', count: 3 }, { type: 'collect', item: 'basalt_heart', count: 2 }],
    rewards: { xp: 600, gold: 160, gear: 'trinket_ember' },
  },
  a_boss: {
    id: 'a_boss', giver: 'brasmus', map: 'ash', title: 'Kolos z Popiołu', level: 15,
    story: 'W kraterze na wschodzie stoi Ognisty Kolos — żywa kuźnia, która zrodziła wszystkie pomniejsze golemy. Dopóki on płonie, Wzgórza nigdy nie zaznają spokoju.',
    prerequisites: ['a_golem'],
    objectives: [{ type: 'kill', mob: 'cinderColossus', count: 1 }],
    rewards: { xp: 780, gold: 220, items: [{ id: 'potion_hp2', count: 2 }, { id: 'potion_mp2', count: 1 }] },
  },
  a_road: {
    id: 'a_road', giver: 'brasmus', map: 'ash', title: 'Lodowy szlak', level: 14,
    story: 'Kolos padł, ale to nie koniec. Z północy wieje mróz, który gasi nawet mój piec. Na Lodowej Grani Kapitan Halvard zbiera ostatnich śmiałków. Czas na ciebie.',
    prerequisites: ['a_boss'],
    objectives: [{ type: 'visit', map: 'frost' }],
    rewards: { xp: 540, gold: 140, items: [{ id: 'potion_hp2', count: 2 }] },
  },

  // ── Lodowa Grań ───────────────────────────────────────────────
  i_wolves: {
    id: 'i_wolves', giver: 'halvard', map: 'frost', title: 'Cisza pośród śniegu', level: 14,
    story: 'Lodowe wilki krążą wokół obozu. Są szybkie, wygłodzone i nie boją się ognia. Przetrzeb watahę na zachodniej grani, zanim zaatakują nasz obóz.',
    objectives: [{ type: 'kill', mob: 'frostwolf', count: 6 }],
    rewards: { xp: 700, gold: 160, items: [{ id: 'potion_hp2', count: 2 }] },
  },
  i_giants: {
    id: 'i_giants', giver: 'halvard', map: 'frost', title: 'Kryształowe serce', level: 16,
    story: 'Kryształowe olbrzymy zbudowano z lodu, który nigdy nie topnieje. Trzy odłamki z ich ciał pozwolą nam wzmocnić bramę obozu przed szturmem na cytadelę.',
    prerequisites: ['i_wolves'],
    objectives: [{ type: 'kill', mob: 'icegiant', count: 4 }, { type: 'collect', item: 'ice_shard', count: 3 }],
    rewards: { xp: 900, gold: 190, items: [{ id: 'potion_hp2', count: 2 }] },
  },
  i_wraiths: {
    id: 'i_wraiths', giver: 'halvard', map: 'frost', title: 'Tchnienie zimy', level: 17,
    story: 'Widma zimy nie mają ciała, tylko żal. Pojawiają się w Alei Widm na północy. Rozprosz je, zanim ich chłód dotrze do obozu.',
    prerequisites: ['i_wolves'],
    objectives: [{ type: 'kill', mob: 'wraith', count: 3 }],
    rewards: { xp: 850, gold: 180, items: [{ id: 'potion_mp2', count: 2 }] },
  },
  i_boss: {
    id: 'i_boss', giver: 'halvard', map: 'frost', title: 'Królowa Szronu', level: 20,
    story: 'Nadszedł czas. Królowa Szronu czeka na tronie w południowo-wschodniej cytadeli. Cała Grań liczy na ciebie. Idź i zakończ tę zimę.',
    prerequisites: ['i_giants', 'i_wraiths'],
    objectives: [{ type: 'kill', mob: 'frostqueen', count: 1 }],
    rewards: { xp: 1600, gold: 500, gear: 'trinket_crown', title: 'Pogromca Szronu', items: [{ id: 'potion_hp2', count: 3 }] },
  },
};

export const QUEST_ORDER = Object.keys(QUESTS);
