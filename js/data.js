/* Pikselowe Krainy — game data */
(function () {
  const ITEMS = {};
  const ORDER = [];
  const I = Icons;

  function item(id, def) {
    ITEMS[id] = Object.assign({ id }, def);
    ORDER.push(id);
    if (def.icon) I.register(id, def.icon, def.colors || ['#888888']);
  }

  /* ---------- Raw resources ---------- */
  item('logs', { name: 'Polano', icon: 'log', colors: ['#8a5a32', '#6a4123', '#d9a066', '#f0c58a'], cat: 'raw', sell: 2, desc: 'Podstawowy budulec i paliwo.' });
  item('oak_log', { name: 'Dębowe polano', icon: 'log', colors: ['#7a5434', '#573a22', '#c99a6a', '#e3bd8a'], cat: 'raw', sell: 5, desc: 'Twarde drewno do lepszych narzędzi.' });
  item('yew_log', { name: 'Cisowe polano', icon: 'log', colors: ['#8b463a', '#5f2d2a', '#e0a17e', '#f4c9a4'], cat: 'raw', sell: 12, desc: 'Sprężyste drewno cenione przez rzemieślników.' });
  item('elder_log', { name: 'Starsze polano', icon: 'log', colors: ['#5d3f7d', '#3e2a59', '#b08cd9', '#e0c9ff'], cat: 'raw', sell: 27, desc: 'Nasycone magią drewno drzew-przodków.' });
  item('copper_ore', { name: 'Bryłka miedzi', icon: 'ore', colors: ['#c46a3f', '#7d3e27', '#f29c5e', '#ffd08a'], cat: 'raw', sell: 3, desc: 'Miła dla oka, miękka dla młota.' });
  item('iron_ore', { name: 'Ruda żelaza', icon: 'ore', colors: ['#7f8a99', '#4e5867', '#b8c4d4', '#e8eef6'], cat: 'raw', sell: 6, desc: 'Serce każdej porządnej kuźni.' });
  item('silver_ore', { name: 'Ruda srebra', icon: 'ore', colors: ['#a8b7c8', '#6d7f93', '#edf4fa', '#ffffff'], cat: 'raw', sell: 11, desc: 'Błyszczy w blasku pochodni.' });
  item('mithril_ore', { name: 'Ruda mithrilu', icon: 'ore', colors: ['#5a96ab', '#336377', '#8fe6e2', '#d4ffff'], cat: 'raw', sell: 23, desc: 'Lekka i niezwykle wytrzymała.' });
  item('coal', { name: 'Węgiel', icon: 'ore', colors: ['#3c3849', '#252230', '#5d5870', '#8d87a0'], cat: 'raw', sell: 2, desc: 'Rozpala piec do białości.' });
  item('crystal', { name: 'Kryształ', icon: 'gem', colors: ['#5ad0cc', '#2b9498', '#aefcf3', '#ffffff'], cat: 'rare', sell: 18, desc: 'Tętni chłodną energią.' });
  item('moonstone', { name: 'Kamień księżycowy', icon: 'gem', colors: ['#a48bf2', '#6a54bf', '#d9c8ff', '#ffffff'], cat: 'rare', sell: 14, desc: 'Połyskuje fioletem nawet w dzień.' });
  item('raw_shrimp', { name: 'Krewetka', icon: 'shrimp', colors: ['#f39a7d', '#bf5f4c', '#ffd5bd', '#ffffff'], cat: 'raw', sell: 2, desc: 'Słodka, choć jeszcze surowa.' });
  item('raw_trout', { name: 'Pstrąg', icon: 'fish', colors: ['#79ab6e', '#3f6b4b', '#b9dc8d', '#f7d18a'], cat: 'raw', sell: 5, desc: 'Zielonkawy i pełen wigoru.' });
  item('raw_salmon', { name: 'Łosoś', icon: 'fish', colors: ['#f0866c', '#b4504c', '#ffc29c', '#ffffff'], cat: 'raw', sell: 9, desc: 'Różowy przysmak z głębin.' });
  item('raw_eel', { name: 'Węgorz bagienny', icon: 'fish', colors: ['#5d6c7f', '#35404f', '#9cb2c2', '#f2e27c'], cat: 'raw', sell: 18, desc: 'Śliski, długi i zaskakująco smaczny.' });
  item('pearl', { name: 'Perła', icon: 'gem', colors: ['#f4ecdf', '#b9aec9', '#ffffff', '#ffe2f2'], cat: 'rare', sell: 35, desc: 'Rzadka zdobycz z dna jeziora.' });
  item('wheat', { name: 'Pszenica', icon: 'grain', colors: ['#d9a441', '#a06e2c', '#f5d77a', '#fff1b8'], cat: 'raw', sell: 4, desc: 'Ziarno na chleb i paszę.' });
  item('wheat_seed', { name: 'Nasiona pszenicy', icon: 'seed', colors: ['#d9a441', '#9a6a2b', '#f2d27a'], cat: 'raw', sell: 2, desc: 'Do zasiania na polu.' });
  item('herb', { name: 'Zioło', icon: 'herb', colors: ['#5caf63', '#327448', '#a3e08a', '#f2d76b'], cat: 'raw', sell: 5, desc: 'Pachnie miętą i przygodą.' });
  item('herb_seed', { name: 'Nasiona ziół', icon: 'seed', colors: ['#6dbb6f', '#3a7b4d', '#b7e79c'], cat: 'raw', sell: 3, desc: 'Do zasiania na polu.' });
  item('tomato', { name: 'Pomidor', icon: 'fruit', colors: ['#e0574d', '#9f353a', '#ff8a6b', '#6fbf5c'], cat: 'raw', sell: 7, desc: 'Do gulaszu i na chleb.' });
  item('tomato_seed', { name: 'Nasiona pomidorów', icon: 'seed', colors: ['#e26a59', '#9f353a', '#ffb09a'], cat: 'raw', sell: 4, desc: 'Do zasiania na polu.' });
  item('moonflower', { name: 'Księżycowy kwiat', icon: 'flower', colors: ['#6d64c9', '#403a8a', '#b7a5ff', '#f1ecff'], cat: 'raw', sell: 16, desc: 'Otwiera płatki tylko po zmierzchu.' });
  item('moonflower_seed', { name: 'Nasiona księżycowych kwiatów', icon: 'seed', colors: ['#8a7de0', '#4a4196', '#c7baff'], cat: 'raw', sell: 8, desc: 'Do zasiania na polu.' });
  item('sunfruit', { name: 'Słoneczny owoc', icon: 'fruit', colors: ['#f6b53c', '#c47522', '#ffe27a', '#67b45a'], cat: 'raw', sell: 28, desc: 'Ciepły jak letnie południe.' });
  item('sunfruit_seed', { name: 'Nasiona słonecznych owoców', icon: 'seed', colors: ['#f6b53c', '#b36b22', '#ffe08a'], cat: 'raw', sell: 12, desc: 'Do zasiania na polu.' });
  item('egg', { name: 'Jajko', icon: 'egg', colors: ['#f2e8d8', '#c9b8a0', '#fffaf0'], cat: 'raw', sell: 4, desc: 'Od kur z twojego kurnika.' });
  item('feather', { name: 'Pióro', icon: 'feather', colors: ['#f0e8dc', '#b8adc2', '#ffffff'], cat: 'raw', sell: 3, desc: 'Lekkie jak westchnienie.' });
  item('honey', { name: 'Miód', icon: 'honey', colors: ['#f2b632', '#b97618', '#ffe485', '#f2b632'], cat: 'raw', sell: 9, desc: 'Złoty i lepki.' });
  item('wool', { name: 'Wełna', icon: 'wool', colors: ['#f1ece2', '#c1b7c7', '#ffffff'], cat: 'raw', sell: 8, desc: 'Miękka chmurka z owczego grzbietu.' });
  item('milk', { name: 'Mleko', icon: 'milk', colors: ['#f7f2e8', '#c8bfd0', '#ffffff'], cat: 'raw', sell: 12, desc: 'Świeże, prosto z wiadra.' });
  item('copper_bar', { name: 'Sztaba miedzi', icon: 'bar', colors: ['#c46a3f', '#8b452a', '#f4a868', '#ffe0a8'], cat: 'raw', sell: 9, desc: 'Gotowa do wykucia.' });
  item('iron_bar', { name: 'Sztaba żelaza', icon: 'bar', colors: ['#8b95a5', '#586273', '#cfd8e4', '#ffffff'], cat: 'raw', sell: 18, desc: 'Mocna podstawa oręża.' });
  item('silver_bar', { name: 'Sztaba srebra', icon: 'bar', colors: ['#bfcbd9', '#8493a6', '#f4f9ff', '#ffffff'], cat: 'raw', sell: 34, desc: 'Lśniąca i droga.' });
  item('mithril_bar', { name: 'Sztaba mithrilu', icon: 'bar', colors: ['#62a3b5', '#3a6e82', '#a6f2ee', '#ffffff'], cat: 'raw', sell: 65, desc: 'Najszlachetniejszy z metali.' });

  /* ---------- Food ---------- */
  item('grilled_shrimp', { name: 'Grillowane krewetki', icon: 'skewer', colors: ['#f29a7e', '#b95a48', '#f29a7e', '#ffd7b8'], cat: 'food', sell: 6, heal: 18, desc: 'Chrupiące, z nutą dymu. Leczy 18 HP.' });
  item('bread', { name: 'Chleb wiejski', icon: 'bread', colors: ['#e0a95a', '#a56a32', '#f7d38a'], cat: 'food', sell: 8, heal: 28, desc: 'Pachnący bochenek. Leczy 28 HP.' });
  item('baked_trout', { name: 'Pieczony pstrąg', icon: 'fish', colors: ['#d69a55', '#91562f', '#f5cd8b', '#7cbf63'], cat: 'food', sell: 11, heal: 38, desc: 'Ziołowy, rumiany. Leczy 38 HP.' });
  item('fish_soup', { name: 'Zupa rybna', icon: 'bowl', colors: ['#e8b263', '#c98a44', '#f7e3b0', '#e8b263'], cat: 'food', sell: 14, heal: 48, desc: 'Rozgrzewa od środka. Leczy 48 HP.' });
  item('honey_cake', { name: 'Miodowe ciasto', icon: 'cake', colors: ['#f2b632', '#c98a44', '#fff7e2', '#f2b632'], cat: 'food', sell: 18, heal: 55, desc: 'Słodka nagroda. Leczy 55 HP.' });
  item('tomato_stew', { name: 'Gulasz pomidorowy', icon: 'bowl', colors: ['#e2574d', '#a85a36', '#f6c45a', '#e2574d'], cat: 'food', sell: 23, heal: 72, desc: 'Treściwy i aromatyczny. Leczy 72 HP.' });
  item('smoked_salmon', { name: 'Wędzony łosoś', icon: 'fish', colors: ['#e08a5a', '#99532f', '#ffc28f', '#f2c46b'], cat: 'food', sell: 20, heal: 62, desc: 'Dymny przysmak. Leczy 62 HP.' });
  item('eel_skewer', { name: 'Szaszłyk z węgorza', icon: 'skewer', colors: ['#8396ab', '#44505f', '#8396ab', '#f2c46b'], cat: 'food', sell: 34, heal: 95, desc: 'Sycący jak dwa obiady. Leczy 95 HP.' });
  item('heroes_feast', { name: 'Uczta bohaterów', icon: 'bowl', colors: ['#f2a03c', '#a85a36', '#f6e3a8', '#f2a03c'], cat: 'food', sell: 65, heal: 160, desc: 'Legendarne danie. Leczy 160 HP.' });

  /* ---------- Potions (buffs) ---------- */
  item('herbal_tea', { name: 'Napar ziołowy', icon: 'vial', colors: ['#6fc278', '#3f6e4c', '#6fc278', '#a3e08a'], cat: 'potion', sell: 10, buff: { xp: 0.2, dur: 180, label: '+20% doświadczenia' }, desc: '+20% doświadczenia przez 3 minuty.' });
  item('swift_tonic', { name: 'Eliksir pośpiechu', icon: 'vial', colors: ['#5bbcd6', '#2e5f73', '#5bbcd6', '#9be6f5'], cat: 'potion', sell: 22, buff: { speed: 0.25, dur: 240, label: '+25% szybkości działań' }, desc: '+25% szybkości wszystkich działań przez 4 minuty.' });
  item('ember_brew', { name: 'Wywar mocy', icon: 'vial', colors: ['#ef7b4a', '#7d3528', '#ef7b4a', '#ffc078'], cat: 'potion', sell: 28, buff: { attack: 0.25, dur: 180, label: '+25% obrażeń' }, desc: '+25% obrażeń w walce przez 3 minuty.' });
  item('moon_elixir', { name: 'Eliksir księżyca', icon: 'vial', colors: ['#a98bf0', '#4c3b8a', '#a98bf0', '#e0d2ff'], cat: 'potion', sell: 55, buff: { xp: 0.5, dur: 240, label: '+50% doświadczenia' }, desc: '+50% doświadczenia przez 4 minuty.' });
  item('sunsip', { name: 'Słoneczny łyk', icon: 'potion', colors: ['#f6c445', '#8a5b1e', '#f6c445', '#fff2b0'], cat: 'potion', sell: 85, buff: { speed: 0.35, luck: 0.12, dur: 300, label: '+35% szybkości, +12% szczęścia' }, desc: '+35% szybkości działań i +12% szczęścia przez 5 minut.' });

  /* ---------- Equipment ---------- */
  item('rusty_sword', { name: 'Zardzewiały miecz', icon: 'sword', colors: ['#c7c0b8', '#7d6f62', '#c7c0b8', '#b56b3f'], cat: 'gear', rarity: 'common', gear: { slot: 'weapon', atk: 2 }, desc: 'Pamięta lepsze czasy. +2 ataku.' });
  item('cloth_tunic', { name: 'Płócienna tunika', icon: 'armor', colors: ['#c9b38f', '#8a745c', '#c9b38f'], cat: 'gear', rarity: 'common', gear: { slot: 'armor', def: 1, hp: 8 }, desc: 'Lepsza niż nic. +1 obrony, +8 HP.' });
  item('wood_club', { name: 'Drewniana maczuga', icon: 'sword', colors: ['#c9935a', '#6b4226', '#c9935a'], cat: 'gear', rarity: 'common', gear: { slot: 'weapon', atk: 4 }, desc: 'Nieelegancka, ale skuteczna. +4 ataku.' });
  item('copper_sword', { name: 'Miedziany miecz', icon: 'sword', colors: ['#f0a060', '#8b452a', '#f0a060', '#ffe0a8'], cat: 'gear', rarity: 'uncommon', gear: { slot: 'weapon', atk: 8 }, desc: 'Pierwszy prawdziwy oręż. +8 ataku.' });
  item('copper_armor', { name: 'Miedziana zbroja', icon: 'armor', colors: ['#d9804e', '#8f4a2c', '#f0a060'], cat: 'gear', rarity: 'uncommon', gear: { slot: 'armor', def: 4, hp: 16 }, desc: 'Ciężka, lecz daje radę. +4 obrony, +16 HP.' });
  item('iron_sword', { name: 'Żelazny miecz', icon: 'sword', colors: ['#d7e0ea', '#586273', '#d7e0ea', '#f2c46b'], cat: 'gear', rarity: 'uncommon', gear: { slot: 'weapon', atk: 14 }, desc: 'Solidne żelazo. +14 ataku.' });
  item('iron_armor', { name: 'Żelazna zbroja', icon: 'armor', colors: ['#aab5c2', '#5d6878', '#cfd8e4'], cat: 'gear', rarity: 'uncommon', gear: { slot: 'armor', def: 8, hp: 36 }, desc: 'Kowalska robota. +8 obrony, +36 HP.' });
  item('silver_ring', { name: 'Srebrny pierścień', icon: 'ring', colors: ['#e4eef8', '#8b9cae', '#e4eef8', '#5fd6d2'], cat: 'gear', rarity: 'rare', gear: { slot: 'trinket', atk: 3, crit: 0.06 }, desc: 'Chłodzi dłoń. +3 ataku, +6% szansy na kryt.' });
  item('silver_sword', { name: 'Srebrny miecz', icon: 'sword', colors: ['#f4fbff', '#8493a6', '#f4fbff', '#ffe0a8'], cat: 'gear', rarity: 'rare', gear: { slot: 'weapon', atk: 21, crit: 0.04 }, desc: 'Błyszczy w mroku. +21 ataku, +4% szansy na kryt.' });
  item('silver_armor', { name: 'Srebrna zbroja', icon: 'armor', colors: ['#dbe7f2', '#8b9cae', '#f4f9ff'], cat: 'gear', rarity: 'rare', gear: { slot: 'armor', def: 13, hp: 62 }, desc: 'Lekka i jasna. +13 obrony, +62 HP.' });
  item('runic_amulet', { name: 'Runowy amulet', icon: 'amulet', colors: ['#a98bf0', '#5c4b8a', '#a98bf0', '#f6b94a'], cat: 'gear', rarity: 'epic', gear: { slot: 'trinket', atk: 6, hp: 30, crit: 0.05 }, desc: 'Szepcze runami. +6 ataku, +30 HP, +5% szansy na kryt.' });
  item('mithril_sword', { name: 'Mithrilowy miecz', icon: 'sword', colors: ['#a6fff7', '#3a6e82', '#a6fff7', '#ffe0a8'], cat: 'gear', rarity: 'epic', gear: { slot: 'weapon', atk: 32, crit: 0.07 }, desc: 'Ledwie wyczuwalny w dłoni. +32 ataku, +7% szansy na kryt.' });
  item('mithril_armor', { name: 'Mithrilowa zbroja', icon: 'armor', colors: ['#8fe0e0', '#3a6e82', '#c9ffff'], cat: 'gear', rarity: 'epic', gear: { slot: 'armor', def: 20, hp: 105 }, desc: 'Szczyt kowalskiego rzemiosła. +20 obrony, +105 HP.' });

  /* ---------- Monster loot ---------- */
  item('slime_gel', { name: 'Szlam', icon: 'gel', colors: ['#6ecb6a', '#2f7a4d', '#b9f59a'], cat: 'loot', sell: 3, desc: 'Lepki i lekko musujący.' });
  item('boar_tusk', { name: 'Kieł dzika', icon: 'claw', colors: ['#f2e8d0', '#b9a784', '#f2e8d0'], cat: 'loot', sell: 5, desc: 'Ostry jak brzytwa.' });
  item('goblin_ear', { name: 'Ucho goblina', icon: 'claw', colors: ['#8fce7a', '#3f7a4a', '#8fce7a'], cat: 'loot', sell: 6, desc: 'Dowód odwagi.' });
  item('rat_tail', { name: 'Ogon szczura', icon: 'claw', colors: ['#d5a99e', '#8a676d', '#d5a99e'], cat: 'loot', sell: 7, desc: 'Fuj. Ale płacą.' });
  item('iron_scrap', { name: 'Złom żelaza', icon: 'ore', colors: ['#8b95a5', '#586273', '#cfd8e4', '#ffffff'], cat: 'loot', sell: 9, desc: 'Można przetopić.' });
  item('golem_core', { name: 'Rdzeń golema', icon: 'core', colors: ['#ffd27a', '#9d4e2c', '#ffd27a', '#f2a03c'], cat: 'loot', sell: 32, desc: 'Wciąż ciepły.' });
  item('swamp_moss', { name: 'Bagienny mech', icon: 'herb', colors: ['#6fcf9a', '#1f5c4d', '#b7f0c0', '#e0ffd8'], cat: 'loot', sell: 10, desc: 'Świeci słabo w ciemności.' });
  item('spectral_essence', { name: 'Widmowa esencja', icon: 'gel', colors: ['#d5c9ff', '#4c3b9a', '#d5c9ff'], cat: 'loot', sell: 15, desc: 'Zimna jak lód.' });
  item('witch_charm', { name: 'Amulet wiedźmy', icon: 'amulet', colors: ['#f2b84b', '#4c3b8a', '#f2b84b', '#ff7a6b'], cat: 'loot', sell: 30, desc: 'Lepiej nie zaglądać do środka.' });
  item('bone', { name: 'Kość', icon: 'bone', colors: ['#ece4d2', '#aaa08d', '#ece4d2'], cat: 'loot', sell: 11, desc: 'Sucha i krucha.' });
  item('shadow_cloth', { name: 'Cień tkaniny', icon: 'cloth', colors: ['#3d3168', '#3d3168', '#6d5da6'], cat: 'loot', sell: 17, desc: 'Materiał, który zdaje się znikać.' });
  item('ancient_coin', { name: 'Starożytna moneta', icon: 'gem', colors: ['#d9b45a', '#8a642a', '#ffe6a0', '#fff5cc'], cat: 'loot', sell: 25, desc: 'Z dawno zapomnianego królestwa.' });
  item('ancient_relic', { name: 'Relikwia Eldoru', icon: 'relic', colors: ['#d9b45a', '#8a642a', '#ffe6a0', '#6fd0c8'], cat: 'loot', sell: 45, desc: 'Fragment dawnej potęgi.' });
  item('ember_shard', { name: 'Iskra popiołu', icon: 'gem', colors: ['#ff9a5a', '#b9482a', '#ffd08a', '#fff3c4'], cat: 'loot', sell: 25, desc: 'Tli się wiecznym żarem.' });
  item('dragon_scale', { name: 'Łuska smoka', icon: 'scale', colors: ['#ffd27a', '#9c3d32', '#ff9a5a', '#ffd27a'], cat: 'loot', sell: 40, desc: 'Twardsza niż stal.' });
  item('dragon_heart', { name: 'Serce smoka', icon: 'core', colors: ['#ff9a6b', '#7e2229', '#ff9a6b', '#d63d3d'], cat: 'loot', sell: 90, desc: 'Bijące mimo wszystko.' });

  /* ---------- Skills ---------- */
  const SKILLS = {
    wood:     { name: 'Drewno', icon: 'axe', color: '#e0a458', desc: 'Ścinaj drzewa i zbieraj budulec.' },
    mining:   { name: 'Górnictwo', icon: 'pick', color: '#8fb7d6', desc: 'Wydobywaj rudę, węgiel i kryształy.' },
    fishing:  { name: 'Wędkarstwo', icon: 'fish', color: '#63c7ef', desc: 'Zarzuć wędkę i wyłów ryby.' },
    farming:  { name: 'Rolnictwo', icon: 'sprout', color: '#7ed37e', desc: 'Siej, pielęgnuj i zbieraj plony.' },
    cooking:  { name: 'Gotowanie', icon: 'pot', color: '#f29a5e', desc: 'Przyrządzaj potrawy, które leczą w walce.' },
    smithing: { name: 'Kowalstwo', icon: 'anvil', color: '#b7c3d3', desc: 'Wytapiaj sztaby i kuj broń oraz zbroje.' },
    brewing:  { name: 'Warzenie', icon: 'flask', color: '#b49af2', desc: 'Warz mikstury dające czasowe wzmocnienia.' },
    breeding: { name: 'Hodowla', icon: 'paw', color: '#f0c06a', desc: 'Karm zwierzęta i odbieraj ich płody.' },
    combat:   { name: 'Walka', icon: 'swords', color: '#f27a8a', desc: 'Pokonuj potwory, zdobywaj łupy i doświadczenie.' }
  };
  const SKILL_ORDER = ['wood', 'mining', 'fishing', 'farming', 'cooking', 'smithing', 'brewing', 'breeding', 'combat'];

  /* ---------- Gathering nodes ---------- */
  const NODES = {
    wood: [
      { id: 'pine', name: 'Sosna', lvl: 1, dur: 2.2, xp: 8, yield: { logs: [1, 1] }, rare: null, desc: 'Smukła sosna o żywicznej korze.' },
      { id: 'oak', name: 'Dąb', lvl: 8, dur: 3.2, xp: 19, yield: { oak_log: [1, 1] }, rare: { id: 'logs', chance: 0.25, n: 1 }, desc: 'Potężny dąb — twardsze drewno, więcej XP.' },
      { id: 'yew', name: 'Cis', lvl: 20, dur: 4.2, xp: 38, yield: { yew_log: [1, 1] }, rare: null, desc: 'Gęste, czerwonawe drewno.' },
      { id: 'elder', name: 'Drzewo Przodków', lvl: 34, dur: 5.4, xp: 72, yield: { elder_log: [1, 1] }, rare: { id: 'yew_log', chance: 0.2, n: 1 }, desc: 'Stare drzewo drzemiące wśród mchu.' }
    ],
    mining: [
      { id: 'copper', name: 'Złoże miedzi', lvl: 1, dur: 2.5, xp: 9, yield: { copper_ore: [1, 1] }, rare: null, desc: 'Miękka ruda na pierwsze ostrza.' },
      { id: 'iron', name: 'Złoże żelaza', lvl: 8, dur: 3.4, xp: 21, yield: { iron_ore: [1, 1] }, rare: { id: 'coal', chance: 0.3, n: 1 }, desc: 'Czasem wypada przy okazji bryłka węgla.' },
      { id: 'silver', name: 'Złoże srebra', lvl: 18, dur: 4.2, xp: 41, yield: { silver_ore: [1, 1] }, rare: { id: 'moonstone', chance: 0.1, n: 1 }, desc: 'Lśniące żyły i szansa na kamień księżycowy.' },
      { id: 'mithril', name: 'Złoże mithrilu', lvl: 32, dur: 5.2, xp: 78, yield: { mithril_ore: [1, 1] }, rare: { id: 'crystal', chance: 0.12, n: 1 }, desc: 'Błękitna ruda z kryształowymi odrostami.' }
    ],
    fishing: [
      { id: 'shrimp', name: 'Krewetki', lvl: 1, dur: 2.6, xp: 8, yield: { raw_shrimp: [1, 1] }, rare: null, desc: 'Drobne, ale liczy się każdy połów.' },
      { id: 'trout', name: 'Pstrągi', lvl: 7, dur: 3.4, xp: 19, yield: { raw_trout: [1, 1] }, rare: null, desc: 'Zwinne ryby w czystej wodzie.' },
      { id: 'salmon', name: 'Łososie', lvl: 16, dur: 4.2, xp: 37, yield: { raw_salmon: [1, 1] }, rare: null, desc: 'Wędrują pod prąd, wprost w twoją sieć.' },
      { id: 'eel', name: 'Węgorze bagienne', lvl: 28, dur: 5.0, xp: 66, yield: { raw_eel: [1, 1] }, rare: { id: 'pearl', chance: 0.05, n: 1 }, desc: 'Mroczne głębiny skrywają też perły.' }
    ]
  };

  /* ---------- Cooking ---------- */
  const COOKING = [
    { id: 'grilled_shrimp', lvl: 1, dur: 2.0, xp: 10, out: { grilled_shrimp: 1 }, in: { raw_shrimp: 2 }, desc: 'Chrupiące krewetki z rusztu.' },
    { id: 'bread', lvl: 2, dur: 2.4, xp: 15, out: { bread: 1 }, in: { wheat: 2, egg: 1 }, desc: 'Pachnący bochenek z pieca.' },
    { id: 'baked_trout', lvl: 5, dur: 2.8, xp: 21, out: { baked_trout: 1 }, in: { raw_trout: 1, herb: 1 }, desc: 'Pstrąg z ziołami.' },
    { id: 'fish_soup', lvl: 8, dur: 3.0, xp: 28, out: { fish_soup: 1 }, in: { raw_trout: 1, herb: 1, wheat: 1 }, desc: 'Rozgrzewająca zupa.' },
    { id: 'honey_cake', lvl: 11, dur: 3.2, xp: 36, out: { honey_cake: 1 }, in: { wheat: 2, egg: 1, honey: 1 }, desc: 'Słodkie ciasto z miodem.' },
    { id: 'smoked_salmon', lvl: 14, dur: 3.4, xp: 42, out: { smoked_salmon: 1 }, in: { raw_salmon: 1, logs: 1 }, desc: 'Wędzony nad drewnem.' },
    { id: 'tomato_stew', lvl: 17, dur: 3.6, xp: 52, out: { tomato_stew: 1 }, in: { tomato: 2, raw_salmon: 1, herb: 1 }, desc: 'Gęsty gulasz.' },
    { id: 'eel_skewer', lvl: 25, dur: 4.2, xp: 78, out: { eel_skewer: 1 }, in: { raw_eel: 1, tomato: 1, logs: 1 }, desc: 'Szaszłyk dla wytrwałych.' },
    { id: 'heroes_feast', lvl: 33, dur: 5.2, xp: 130, out: { heroes_feast: 1 }, in: { raw_eel: 2, sunfruit: 1, tomato: 1, honey: 1 }, desc: 'Uczta, o której śpiewają bardowie.' }
  ];

  /* ---------- Smithing ---------- */
  const SMITHING = [
    { id: 'copper_bar', lvl: 1, dur: 2.2, xp: 11, out: { copper_bar: 1 }, in: { copper_ore: 2, logs: 1 }, desc: 'Wytop miedzi w piecu.' },
    { id: 'wood_club', lvl: 1, dur: 2.4, xp: 13, out: { wood_club: 1 }, in: { logs: 3 }, gear: 'wood_club', desc: 'Prosty oręż z twardego drewna.' },
    { id: 'copper_sword', lvl: 3, dur: 2.8, xp: 26, out: { copper_sword: 1 }, in: { copper_bar: 2, logs: 1 }, gear: 'copper_sword', desc: 'Miecz z miedzianej sztaby.' },
    { id: 'copper_armor', lvl: 4, dur: 3.0, xp: 32, out: { copper_armor: 1 }, in: { copper_bar: 3, logs: 1 }, gear: 'copper_armor', desc: 'Miedziane napleczniki.' },
    { id: 'iron_bar', lvl: 8, dur: 3.0, xp: 26, out: { iron_bar: 1 }, in: { iron_ore: 2, coal: 1 }, desc: 'Wytop żelaza.' },
    { id: 'iron_sword', lvl: 10, dur: 3.4, xp: 58, out: { iron_sword: 1 }, in: { iron_bar: 3, oak_log: 1 }, gear: 'iron_sword', desc: 'Żelazne ostrze.' },
    { id: 'iron_armor', lvl: 12, dur: 3.6, xp: 72, out: { iron_armor: 1 }, in: { iron_bar: 4, oak_log: 1 }, gear: 'iron_armor', desc: 'Pełna żelazna zbroja.' },
    { id: 'silver_bar', lvl: 18, dur: 3.6, xp: 48, out: { silver_bar: 1 }, in: { silver_ore: 2, coal: 1 }, desc: 'Wytop srebra.' },
    { id: 'silver_ring', lvl: 19, dur: 3.4, xp: 92, out: { silver_ring: 1 }, in: { silver_bar: 2, crystal: 1 }, gear: 'silver_ring', desc: 'Pierścień z kryształowym oczkiem.' },
    { id: 'silver_sword', lvl: 21, dur: 3.8, xp: 108, out: { silver_sword: 1 }, in: { silver_bar: 3, yew_log: 1 }, gear: 'silver_sword', desc: 'Srebrne ostrze.' },
    { id: 'silver_armor', lvl: 23, dur: 4.0, xp: 122, out: { silver_armor: 1 }, in: { silver_bar: 4, yew_log: 1 }, gear: 'silver_armor', desc: 'Srebrna zbroja.' },
    { id: 'runic_amulet', lvl: 27, dur: 4.0, xp: 155, out: { runic_amulet: 1 }, in: { silver_bar: 2, crystal: 2, moonflower: 2 }, gear: 'runic_amulet', desc: 'Amulet z runicznym rdzeniem.' },
    { id: 'mithril_bar', lvl: 32, dur: 4.2, xp: 95, out: { mithril_bar: 1 }, in: { mithril_ore: 2, coal: 1, crystal: 1 }, desc: 'Wytop mithrilu.' },
    { id: 'mithril_sword', lvl: 34, dur: 4.6, xp: 210, out: { mithril_sword: 1 }, in: { mithril_bar: 3, elder_log: 1 }, gear: 'mithril_sword', desc: 'Mithrilowe ostrze.' },
    { id: 'mithril_armor', lvl: 36, dur: 4.8, xp: 235, out: { mithril_armor: 1 }, in: { mithril_bar: 4, elder_log: 1 }, gear: 'mithril_armor', desc: 'Mithrilowa zbroja.' }
  ];

  /* ---------- Brewing ---------- */
  const BREWING = [
    { id: 'herbal_tea', lvl: 1, dur: 2.4, xp: 13, out: { herbal_tea: 1 }, in: { herb: 2 }, desc: 'Napar dodający +20% XP na 3 min.' },
    { id: 'swift_tonic', lvl: 5, dur: 2.8, xp: 26, out: { swift_tonic: 1 }, in: { herb: 2, wheat: 1, honey: 1 }, desc: 'Eliksir +25% szybkości na 4 min.' },
    { id: 'ember_brew', lvl: 9, dur: 3.2, xp: 38, out: { ember_brew: 1 }, in: { tomato: 2, herb: 1, coal: 1 }, desc: 'Wywar +25% obrażeń na 3 min.' },
    { id: 'moon_elixir', lvl: 17, dur: 3.8, xp: 72, out: { moon_elixir: 1 }, in: { moonflower: 2, moonstone: 1, crystal: 1 }, desc: 'Eliksir +50% XP na 4 min.' },
    { id: 'sunsip', lvl: 26, dur: 4.4, xp: 115, out: { sunsip: 1 }, in: { sunfruit: 2, moonflower: 1, honey: 1 }, desc: 'Słoneczny łyk: +35% szybkości i +12% szczęścia.' }
  ];

  const RECIPES = { cooking: COOKING, smithing: SMITHING, brewing: BREWING };

  /* ---------- Farming ---------- */
  const SEEDS = [
    { id: 'wheat_seed', name: 'Pszenica', crop: 'wheat', lvl: 1, grow: 25, xp: 14, yield: { wheat: [2, 2] }, seedChance: 0.55, desc: 'Szybka pasza i ziarno na chleb.', price: 4 },
    { id: 'herb_seed', name: 'Zioła', crop: 'herb', lvl: 4, grow: 38, xp: 25, yield: { herb: [2, 2] }, seedChance: 0.5, desc: 'Do mikstur i przypraw.', price: 9 },
    { id: 'tomato_seed', name: 'Pomidory', crop: 'tomato', lvl: 9, grow: 52, xp: 42, yield: { tomato: [2, 2] }, seedChance: 0.48, desc: 'Do gulaszu i nie tylko.', price: 16 },
    { id: 'moonflower_seed', name: 'Księżycowy kwiat', crop: 'moonflower', lvl: 18, grow: 78, xp: 80, yield: { moonflower: [1, 2] }, seedChance: 0.5, desc: 'Kluczowy składnik eliksirów.', price: 35 },
    { id: 'sunfruit_seed', name: 'Słoneczny owoc', crop: 'sunfruit', lvl: 28, grow: 110, xp: 140, yield: { sunfruit: [1, 1] }, seedChance: 0.55, desc: 'Rzadki owoc do uczty i słonecznego łyku.', price: 70 }
  ];
  const SEED_BY_ID = Object.fromEntries(SEEDS.map(s => [s.id, s]));
  const PLOT_UNLOCK = [0, 0, 0, 0, 6, 14];

  /* ---------- Breeding ---------- */
  const BREED = [
    { id: 'chicken', name: 'Kury', lvl: 1, cycle: 16, feed: { wheat: 1 }, yield: { egg: [2, 2] }, bonus: { id: 'feather', chance: 0.5, n: 1 }, xp: 10, baseCost: 30, max: 8, sprite: 'chicken', desc: 'Dają jajka, a czasem pióro.' },
    { id: 'bees', name: 'Pszczoły', lvl: 4, cycle: 22, feed: { herb: 1 }, yield: { honey: [1, 1] }, bonus: null, xp: 20, baseCost: 140, max: 8, sprite: 'bees', desc: 'Pracowite pszczoły produkują miód.' },
    { id: 'sheep', name: 'Owce', lvl: 9, cycle: 28, feed: { wheat: 2 }, yield: { wool: [2, 2] }, bonus: null, xp: 34, baseCost: 420, max: 8, sprite: 'sheep', desc: 'Wełna na sprzedaż i rękodzieło.' },
    { id: 'cow', name: 'Krowy', lvl: 15, cycle: 36, feed: { wheat: 3 }, yield: { milk: [2, 2] }, bonus: null, xp: 58, baseCost: 1100, max: 8, sprite: 'cow', desc: 'Świeże mleko w każdym cyklu.' }
  ];
  const BREED_BY_ID = Object.fromEntries(BREED.map(b => [b.id, b]));

  /* ---------- Combat zones & enemies ---------- */
  const ZONES = [
    { id: 'forest', name: 'Skraj Lasu', req: 1, icon: 'axe', scene: 'combat_forest', desc: 'Wilgotny las na skraju królestwa. Dobre miejsce na pierwsze boje.', enemies: [
      { id: 'slime', name: 'Szlamik', lvl: 1, req: 1, hp: 22, atk: 4, def: 0, interval: 1.9, xp: 12, gold: [3, 6], sprite: 'slime', scale: 2, loot: [{ id: 'slime_gel', chance: 0.65, n: [1, 2] }, { id: 'card_slime', chance: 0.03, n: [1, 1] }] },
      { id: 'boar', name: 'Dziki Dzik', lvl: 3, req: 3, hp: 52, atk: 6, def: 1, interval: 2.0, xp: 24, gold: [7, 12], sprite: 'boar', scale: 2, loot: [{ id: 'boar_tusk', chance: 0.55, n: [1, 2] }, { id: 'logs', chance: 0.15, n: [1, 1] }, { id: 'card_boar', chance: 0.03, n: [1, 1] }] },
      { id: 'goblin', name: 'Goblin Zwiadowca', lvl: 6, req: 5, hp: 96, atk: 8, def: 2, interval: 1.8, xp: 44, gold: [12, 19], sprite: 'goblin', scale: 2, loot: [{ id: 'goblin_ear', chance: 0.55, n: [1, 2] }, { id: 'iron_scrap', chance: 0.15, n: [1, 1] }, { id: 'card_goblin', chance: 0.035, n: [1, 1] }] }
    ]},
    { id: 'cave', name: 'Kopalnia Cieni', req: 8, icon: 'pick', scene: 'combat_cave', desc: 'Opuszczone wyrobiska, w których echo niesie każdy krok.', enemies: [
      { id: 'rat', name: 'Jaskiniowy Szczur', lvl: 8, req: 8, hp: 138, atk: 9, def: 2, interval: 1.5, xp: 62, gold: [15, 24], sprite: 'rat', scale: 2, loot: [{ id: 'rat_tail', chance: 0.55, n: [1, 2] }, { id: 'iron_scrap', chance: 0.25, n: [1, 1] }, { id: 'card_rat', chance: 0.03, n: [1, 1] }] },
      { id: 'golem', name: 'Gliniany Golem', lvl: 12, req: 10, hp: 245, atk: 13, def: 5, interval: 2.4, xp: 112, gold: [28, 42], sprite: 'golem', scale: 2, loot: [{ id: 'iron_scrap', chance: 0.5, n: [1, 2] }, { id: 'golem_core', chance: 0.45, n: [1, 1] }, { id: 'card_golem', chance: 0.03, n: [1, 1] }] },
      { id: 'golem_king', name: 'Król Kopalni', lvl: 16, req: 13, hp: 470, atk: 17, def: 8, interval: 2.3, xp: 240, gold: [65, 96], sprite: 'golem', king: true, scale: 2, boss: true, loot: [{ id: 'golem_core', chance: 1, n: [2, 2] }, { id: 'ember_shard', chance: 0.2, n: [1, 1] }, { id: 'iron_bar', chance: 0.35, n: [1, 1] }, { id: 'card_golem_king', chance: 0.06, n: [1, 1] }] }
    ]},
    { id: 'swamp', name: 'Bagna Westchnień', req: 18, icon: 'flask', scene: 'combat_swamp', desc: 'Mgła tańczy nad wodą, a z trzcin dobiegają szepty.', enemies: [
      { id: 'bog', name: 'Bagienny Topielec', lvl: 18, req: 18, hp: 520, atk: 24, def: 8, interval: 2.0, xp: 300, gold: [80, 116], sprite: 'slime', tint: 'bog', hue: '#7c5ad6', scale: 2, loot: [{ id: 'swamp_moss', chance: 0.6, n: [1, 2] }, { id: 'spectral_essence', chance: 0.3, n: [1, 1] }, { id: 'card_bog', chance: 0.03, n: [1, 1] }] },
      { id: 'zombie', name: 'Bagiennik', lvl: 22, req: 21, hp: 760, atk: 28, def: 12, interval: 2.1, xp: 430, gold: [110, 160], sprite: 'zombie', scale: 2, loot: [{ id: 'swamp_moss', chance: 0.6, n: [1, 2] }, { id: 'shadow_cloth', chance: 0.25, n: [1, 1] }, { id: 'bone', chance: 0.2, n: [1, 1] }, { id: 'card_zombie', chance: 0.03, n: [1, 1] }] },
      { id: 'witch', name: 'Wiedźma z Trzęsawisk', lvl: 27, req: 25, hp: 1200, atk: 34, def: 16, interval: 1.9, xp: 760, gold: [220, 300], sprite: 'witch', scale: 2, boss: true, loot: [{ id: 'witch_charm', chance: 0.55, n: [1, 1] }, { id: 'spectral_essence', chance: 0.7, n: [1, 2] }, { id: 'moonstone', chance: 0.25, n: [1, 1] }, { id: 'card_witch', chance: 0.07, n: [1, 1] }] }
    ]},
    { id: 'ruins', name: 'Ruiny Eldoru', req: 32, icon: 'shield', scene: 'combat_ruins', desc: 'Ostatnie bastiony upadłego królestwa. Tu czai się popiół i ogień.', enemies: [
      { id: 'skeleton', name: 'Szkielet Strażnik', lvl: 32, req: 32, hp: 1700, atk: 44, def: 22, interval: 1.8, xp: 1100, gold: [300, 400], sprite: 'skeleton', scale: 2, loot: [{ id: 'bone', chance: 0.7, n: [1, 2] }, { id: 'ancient_coin', chance: 0.35, n: [1, 2] }, { id: 'card_skeleton', chance: 0.03, n: [1, 1] }] },
      { id: 'knight', name: 'Upiorny Rycerz', lvl: 37, req: 36, hp: 2500, atk: 52, def: 30, interval: 2.0, xp: 1700, gold: [430, 580], sprite: 'knight', scale: 2, loot: [{ id: 'shadow_cloth', chance: 0.6, n: [1, 2] }, { id: 'ancient_coin', chance: 0.45, n: [1, 2] }, { id: 'card_knight', chance: 0.035, n: [1, 1] }] },
      { id: 'dragon', name: 'Smok Popiołów', lvl: 43, req: 40, hp: 3800, atk: 64, def: 38, interval: 2.2, xp: 3100, gold: [850, 1200], sprite: 'dragon', scale: 3, boss: true, loot: [{ id: 'dragon_scale', chance: 0.8, n: [1, 2] }, { id: 'dragon_heart', chance: 0.5, n: [1, 1] }, { id: 'ancient_relic', chance: 0.55, n: [1, 1] }, { id: 'card_dragon', chance: 0.08, n: [1, 1] }] }
    ]}
  ];
  const ENEMY_BY_ID = {};
  const ZONE_BY_ENEMY = {};
  const CARD_COLORS = { slime: ['#6ecb6a', '#2f7a4d', '#b9f59a'], boar: ['#a87450', '#6a452c', '#e0b68a'], goblin: ['#8fce7a', '#3f7a4a', '#c9f0a8'], rat: ['#9b8d99', '#5c5263', '#d5cbd8'], golem: ['#a9825e', '#6b4c38', '#f2c46b'], golem_king: ['#f2c46b', '#9c5a2a', '#fff0b0'], bog: ['#7c5ad6', '#3a2b78', '#c0a6ff'], zombie: ['#6a9a83', '#355a4c', '#a9d6b8'], witch: ['#9b6ad6', '#4a2f7a', '#e0b6ff'], skeleton: ['#e8e0d0', '#938875', '#ffffff'], knight: ['#7d6fa8', '#3f3668', '#c9bfff'], dragon: ['#ff8a5a', '#9c3d32', '#ffd27a'] };
  ZONES.forEach((z, zi) => z.enemies.forEach((e, ei) => {
    e.zone = zi;
    ENEMY_BY_ID[e.id] = e;
    ZONE_BY_ENEMY[e.id] = zi;
    const col = CARD_COLORS[e.id.split('_')[0]] || ['#a98bf0', '#5c4bab', '#e0d2ff'];
    item('card_' + e.id, { name: 'Karta: ' + e.name, icon: 'card', colors: [col[2], col[1], col[0], col[2]], cat: 'card', sell: e.boss ? 60 : 30, rarity: 'epic', desc: 'Kolekcjonerska karta potwora. Rzadki łup z ' + e.name + '.' });
  }));

  /* ---------- Quests ---------- */
  const QUESTS = [
    { id: 'q1', title: 'Pierwsze cięcie', desc: 'Każda legenda zaczyna się od jednego pociągnięcia siekiery. Zbierz drewno na rozpałkę dla obozu.', goal: { type: 'obtained', key: 'logs', target: 3, label: 'Polana' }, reward: { gold: 15, sparks: 1, xp: { wood: 30 } } },
    { id: 'q2', title: 'Dym znad ogniska', desc: 'Krewetki z rusztu to podstawa przetrwania. Upiecz dwie porcje na kolację.', goal: { type: 'crafted', key: 'grilled_shrimp', target: 2, label: 'Grillowane krewetki' }, reward: { gold: 22, sparks: 1, xp: { cooking: 45, fishing: 20 } } },
    { id: 'q3', title: 'Miedziany ślad', desc: 'Kowale potrzebują miedzi. Zakręć się w kopalni i wydobądź kilka bryłek.', goal: { type: 'obtained', key: 'copper_ore', target: 5, label: 'Bryłka miedzi' }, reward: { gold: 25, sparks: 1, xp: { mining: 45 } } },
    { id: 'q4', title: 'Zielony kciuk', desc: 'Zasiej nasiona na polu i zbierz pierwsze plony. Cierpliwość to też umiejętność.', goal: { type: 'harvests', target: 4, label: 'Zebrane plony' }, reward: { gold: 28, sparks: 1, items: { wheat_seed: 3 }, xp: { farming: 60 } } },
    { id: 'q5', title: 'Pierwsza krew', desc: 'Skraj Lasu roi się od stworzeń. Pokonaj kilka z nich i sprawdź swój oręż.', goal: { type: 'kills', target: 4, label: 'Pokonane potwory' }, reward: { gold: 30, sparks: 1, items: { grilled_shrimp: 2 }, xp: { combat: 70 } } },
    { id: 'q6', title: 'Kuźnia w ogniu', desc: 'Wytop pierwszą miedź w kuźni. Piec czeka na drewno i rudę.', goal: { type: 'crafted', key: 'copper_bar', target: 2, label: 'Sztaba miedzi' }, reward: { gold: 35, sparks: 1, items: { coal: 2 }, xp: { smithing: 60 } } },
    { id: 'q7', title: 'Miedziany wojownik', desc: 'Wykuj porządny miedziany miecz. Stary złom nie wystarczy na wszystko.', goal: { type: 'crafted', key: 'copper_sword', target: 1, label: 'Miedziany miecz' }, reward: { gold: 40, sparks: 1, xp: { combat: 90 } } },
    { id: 'q8', title: 'Pszczeli interes', desc: 'Zwierzęta w zagrodzie pracują, gdy ty odpoczywasz. Odbierz płody z hodowli.', goal: { type: 'breedCollected', target: 6, label: 'Odebrane płody' }, reward: { gold: 45, sparks: 1, items: { herb_seed: 2 }, xp: { breeding: 80 } } },
    { id: 'q9', title: 'Górnicza wprawa', desc: 'Osiągnij poziom 8 górnictwa, aby odblokować złoża żelaza i stawy pełne nowych możliwości.', goal: { type: 'skill', key: 'mining', target: 8, label: 'Poziom górnictwa' }, reward: { gold: 60, sparks: 2, items: { iron_ore: 4 }, xp: { mining: 120 } } },
    { id: 'q10', title: 'Rybacka uczta', desc: 'Pieczony pstrąg z ziołami to specjał, który stawia na nogi. Przyrządź trzy sztuki.', goal: { type: 'crafted', key: 'baked_trout', target: 3, label: 'Pieczony pstrąg' }, reward: { gold: 70, sparks: 2, items: { swift_tonic: 1 }, xp: { cooking: 90 } } },
    { id: 'q11', title: 'Cień kopalni', desc: 'Kopalnia Cieni otwiera wrota przed odważnymi. Pokonaj 15 potworów w dowolnych krainach.', goal: { type: 'kills', target: 15, label: 'Pokonane potwory' }, reward: { gold: 85, sparks: 2, items: { swift_tonic: 1 }, xp: { combat: 160 } } },
    { id: 'q12', title: 'Wszechstronny wędrowiec', desc: 'Prawdziwy bohater nie boi się żadnej pracy. Rozwiń łącznie poziomy wszystkich umiejętności.', goal: { type: 'totalLevel', target: 50, label: 'Suma poziomów umiejętności' }, reward: { gold: 110, sparks: 3, items: { moon_elixir: 1 } } },
    { id: 'q13', title: 'Kolekcjoner osobliwości', desc: 'Twoja kolekcja rośnie z każdym łupem. Odkryj 30 różnych przedmiotów.', goal: { type: 'collection', target: 30, label: 'Odkryte przedmioty' }, reward: { gold: 130, sparks: 3, items: { moonflower_seed: 2 }, xp: { farming: 120 } } },
    { id: 'q14', title: 'Mistrz rzemiosła', desc: 'Dobry kowal potrafi wszystko. Osiągnij poziom 12 kowalstwa.', goal: { type: 'skill', key: 'smithing', target: 12, label: 'Poziom kowalstwa' }, reward: { gold: 160, sparks: 3, items: { mithril_ore: 3 }, xp: { smithing: 250 } } },
    { id: 'q15', title: 'Legenda Krain', desc: 'Twoje imię niesie się po całym królestwie. Osiągnij poziom 20 walki i stań się legendą.', goal: { type: 'skill', key: 'combat', target: 20, label: 'Poziom walki' }, reward: { gold: 300, sparks: 5, items: { moon_elixir: 2 }, xp: { combat: 400 }, title: 'Legenda Krain' } }
  ];

  /* ---------- Blessings ---------- */
  const BLESSINGS = [
    { id: 'wisdom', name: 'Błogosławieństwo mądrości', icon: 'spark', max: 5, costs: [3, 4, 5, 6, 7], desc: '+10% doświadczenia ze wszystkich źródeł za każdy poziom.', fx: l => `+${l * 10}% doświadczenia` },
    { id: 'haste', name: 'Błogosławieństwo zręczności', icon: 'clock', max: 5, costs: [3, 4, 5, 6, 7], desc: '+7% szybkości zbierania, wytwarzania i hodowli za każdy poziom.', fx: l => `+${l * 7}% szybkości` },
    { id: 'fortune', name: 'Błogosławieństwo fortuny', icon: 'clover', max: 5, costs: [2, 3, 5, 6, 8], desc: '+12% zdobywanego złota i +4% szczęścia za każdy poziom.', fx: l => `+${l * 12}% złota, +${l * 4}% szczęścia` }
  ];

  /* ---------- Navigation ---------- */
  const NAV = [
    { id: 'gather', name: 'Zbieractwo', short: 'Zbieranie', icon: 'axe', sub: 'Drewno · Górnictwo · Połów', desc: 'Surowce rosną tu same. Wybierz zajęcie i pozwól, by wyprawa toczyła się dalej.' },
    { id: 'craft', name: 'Rzemiosło', short: 'Rzemiosło', icon: 'anvil', sub: 'Gotowanie · Kowalstwo · Warzenie', desc: 'Przetwarzaj surowce w potrawy, oręż i mikstury. Działaj nawet wtedy, gdy nie patrzysz.' },
    { id: 'farm', name: 'Gospodarstwo', short: 'Zagroda', icon: 'sprout', sub: 'Pola · Hodowla zwierząt', desc: 'Zasiej, nakarm i zbierz. Pola oraz zwierzęta pracują w czasie rzeczywistym.' },
    { id: 'combat', name: 'Walka', short: 'Walka', icon: 'swords', sub: 'Potwory · Ekwipunek', desc: 'Automatyczne starcia, łupy i wyposażenie. Pamiętaj o jedzeniu i miksturach.' },
    { id: 'journey', name: 'Wyprawa', short: 'Wyprawa', icon: 'scroll', sub: 'Zadania · Kolekcja · Sklep', desc: 'Cele, dziennik odkryć i targ, na którym wymienisz łupy na złoto.' }
  ];
  const TABS = {
    gather: [ { id: 'wood', name: 'Drewno', icon: 'axe' }, { id: 'mining', name: 'Górnictwo', icon: 'pick' }, { id: 'fishing', name: 'Wędkarstwo', icon: 'fish' } ],
    craft: [ { id: 'cooking', name: 'Gotowanie', icon: 'pot' }, { id: 'smithing', name: 'Kowalstwo', icon: 'anvil' }, { id: 'brewing', name: 'Warzenie', icon: 'flask' } ],
    farm: [ { id: 'farming', name: 'Pola uprawne', icon: 'sprout' }, { id: 'breeding', name: 'Hodowla', icon: 'paw' } ],
    combat: [ { id: 'hunt', name: 'Polowanie', icon: 'swords' }, { id: 'gear', name: 'Ekwipunek', icon: 'shield' } ],
    journey: [ { id: 'quests', name: 'Zadania', icon: 'scroll' }, { id: 'collection', name: 'Kolekcja', icon: 'book' }, { id: 'shop', name: 'Sklep', icon: 'cart' } ]
  };

  const CAT_NAMES = { raw: 'Surowce', rare: 'Rzadkie okazy', food: 'Potrawy', potion: 'Mikstury', gear: 'Ekwipunek', loot: 'Łupy z potworów', card: 'Karty potworów' };
  const RARITY_NAMES = { common: 'Zwykły', uncommon: 'Niezwykły', rare: 'Rzadki', epic: 'Epicki' };

  window.DATA = { ITEMS, ORDER, SKILLS, SKILL_ORDER, NODES, RECIPES, COOKING, SMITHING, BREWING, SEEDS, SEED_BY_ID, PLOT_UNLOCK, BREED, BREED_BY_ID, ZONES, ENEMY_BY_ID, ZONE_BY_ENEMY, QUESTS, BLESSINGS, NAV, TABS, CAT_NAMES, RARITY_NAMES };
})();
