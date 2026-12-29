/* Pikselowe Krainy — game data */
(function () {
  const ITEMS = {};
  const ORDER = [];
  const I = Icons;

  const MAX_LEVEL = 300;
  const xpForLevel = lvl => Math.round(24 * Math.pow(lvl, 1.6));

  function item(id, def) {
    ITEMS[id] = Object.assign({ id }, def);
    ORDER.push(id);
    if (def.icon) I.register(id, def.icon, def.colors || ['#888888']);
  }
  const raw = (id, name, icon, c, sell, desc) => item(id, { name, icon, colors: c, cat: 'raw', sell, desc });
  const rare = (id, name, icon, c, sell, desc) => item(id, { name, icon, colors: c, cat: 'rare', sell, desc });
  const food = (id, name, icon, c, sell, heal, desc) => item(id, { name, icon, colors: c, cat: 'food', sell, heal, desc });
  const potion = (id, name, icon, c, sell, buff, desc) => item(id, { name, icon, colors: c, cat: 'potion', sell, buff, desc });
  const loot = (id, name, icon, c, sell, desc) => item(id, { name, icon, colors: c, cat: 'loot', sell, desc });
  const gearSell = g => Math.max(4, Math.round((g.atk || 0) * 2 + (g.def || 0) * 3 + (g.hp || 0) * 0.25 + (g.crit || 0) * 800));
  const gear = (id, name, icon, c, rarity, g, desc) => item(id, { name, icon, colors: c, cat: 'gear', rarity, gear: g, sell: gearSell(g), desc });

  /* ---------- Raw resources: wood ---------- */
  raw('logs', 'Polano', 'log', ['#8a5a32', '#6a4123', '#d9a066', '#f0c58a'], 2, 'Podstawowy budulec i paliwo.');
  raw('oak_log', 'Dębowe polano', 'log', ['#7a5434', '#573a22', '#c99a6a', '#e3bd8a'], 5, 'Twarde drewno do lepszych narzędzi.');
  raw('yew_log', 'Cisowe polano', 'log', ['#8b463a', '#5f2d2a', '#e0a17e', '#f4c9a4'], 12, 'Sprężyste drewno cenione przez rzemieślników.');
  raw('elder_log', 'Starsze polano', 'log', ['#5d3f7d', '#3e2a59', '#b08cd9', '#e0c9ff'], 27, 'Nasycone magią drewno drzew-przodków.');
  raw('ash_log', 'Jesionowe polano', 'log', ['#a88a58', '#735c36', '#d9c08a', '#f2e0b0'], 50, 'Lekkie i sprężyste — idealne na długie drzewce.');
  raw('ironwood_log', 'Polano żelazodrzewa', 'log', ['#5d5b52', '#35342e', '#9a9682', '#c9c4a8'], 95, 'Ciężkie jak ołów, twardsze niż niejeden miecz.');
  raw('frost_log', 'Mrozowe polano', 'log', ['#6f9ec2', '#3f648a', '#b9ddf2', '#e6f8ff'], 170, 'Mróz skuwa jego słój w błękitny wzór.');
  raw('ember_log', 'Żarowe polano', 'log', ['#c26a3c', '#7d3a22', '#ffb06b', '#ffe0b0'], 300, 'Tli się ciepłem nawet w strugach deszczu.');
  raw('star_log', 'Gwiezdne polano', 'log', ['#6a68c9', '#3d3a8f', '#b7b5ff', '#f1f0ff'], 520, 'W jego korze drgają drobne gwiazdy.');
  raw('void_log', 'Pustkowe polano', 'log', ['#3a2f52', '#1e1730', '#7a68a8', '#bcaee0'], 900, 'Chłonie światło i dźwięk wokół siebie.');
  raw('world_log', 'Polano Drzewa Świata', 'log', ['#b98a3c', '#6d4a1e', '#ffe08a', '#fff8d6'], 1800, 'Gałąź pradawnego Drzewa Świata.');

  /* ---------- Raw resources: ore & gems ---------- */
  raw('copper_ore', 'Bryłka miedzi', 'ore', ['#c46a3f', '#7d3e27', '#f29c5e', '#ffd08a'], 3, 'Miła dla oka, miękka dla młota.');
  raw('iron_ore', 'Ruda żelaza', 'ore', ['#7f8a99', '#4e5867', '#b8c4d4', '#e8eef6'], 6, 'Serce każdej porządnej kuźni.');
  raw('silver_ore', 'Ruda srebra', 'ore', ['#a8b7c8', '#6d7f93', '#edf4fa', '#ffffff'], 11, 'Błyszczy w blasku pochodni.');
  raw('mithril_ore', 'Ruda mithrilu', 'ore', ['#5a96ab', '#336377', '#8fe6e2', '#d4ffff'], 23, 'Lekka i niezwykle wytrzymała.');
  raw('coal', 'Węgiel', 'ore', ['#3c3849', '#252230', '#5d5870', '#8d87a0'], 2, 'Rozpala piec do białości.');
  raw('obsidian_ore', 'Ruda obsydianu', 'ore', ['#4f3e6e', '#2c2044', '#8f7bc0', '#d6c8ff'], 45, 'Szklista i ostra jak nóż.');
  raw('adamant_ore', 'Ruda adamantu', 'ore', ['#3f8f86', '#245752', '#7fd6c8', '#d4fff8'], 85, 'Mocniejsza niż stal, zielona jak głębia.');
  raw('frost_crystal', 'Mroźna ruda', 'ore', ['#6fb7e0', '#3d6f9c', '#c2ebff', '#ffffff'], 150, 'Kryształy lodu skute wiecznym mrozem.');
  raw('ember_ore', 'Ruda żaru', 'ore', ['#d9532f', '#8a2b1e', '#ffa35a', '#ffe2a8'], 260, 'Parzy w dłonie nawet przez rękawice.');
  raw('starmetal_ore', 'Ruda gwiezdnego metalu', 'ore', ['#7772d6', '#403b94', '#bdb9ff', '#ffffff'], 460, 'Spadła z nieba w ogniu gwiazd.');
  raw('void_ore', 'Ruda pustki', 'ore', ['#4a3a70', '#251a44', '#8c74c9', '#d9c8ff'], 800, 'Mglista i zimna jak noc bez księżyca.');
  raw('celestial_ore', 'Niebiańska ruda', 'ore', ['#e0b04a', '#946a22', '#ffe18a', '#fffbe0'], 1450, 'Promienieje złotym blaskiem.');
  rare('crystal', 'Kryształ', 'gem', ['#5ad0cc', '#2b9498', '#aefcf3', '#ffffff'], 18, 'Tętni chłodną energią.');
  rare('moonstone', 'Kamień księżycowy', 'gem', ['#a48bf2', '#6a54bf', '#d9c8ff', '#ffffff'], 14, 'Połyskuje fioletem nawet w dzień.');
  rare('sapphire', 'Szafir', 'gem', ['#4f8fe8', '#2b55a8', '#a9ccff', '#ffffff'], 60, 'Głęboki błękit zamknięty w kamieniu.');
  rare('ruby', 'Rubin', 'gem', ['#e84f5a', '#962636', '#ffa2a8', '#ffe0e2'], 140, 'Płonie czerwienią w każdym świetle.');
  rare('star_gem', 'Gwiezdny klejnot', 'gem', ['#8f8cf2', '#4a47b0', '#d6d4ff', '#ffffff'], 420, 'W środku migocze miniaturowa konstelacja.');
  rare('void_shard', 'Odłamek pustki', 'gem', ['#6a55a0', '#33265c', '#b9a3f2', '#ffffff'], 950, 'Wsysa blask świec wokół.');

  /* ---------- Raw resources: fish ---------- */
  raw('raw_shrimp', 'Krewetka', 'shrimp', ['#f39a7d', '#bf5f4c', '#ffd5bd', '#ffffff'], 2, 'Słodka, choć jeszcze surowa.');
  raw('raw_trout', 'Pstrąg', 'fish', ['#79ab6e', '#3f6b4b', '#b9dc8d', '#f7d18a'], 5, 'Zielonkawy i pełen wigoru.');
  raw('raw_salmon', 'Łosoś', 'fish', ['#f0866c', '#b4504c', '#ffc29c', '#ffffff'], 9, 'Różowy przysmak z głębin.');
  raw('raw_eel', 'Węgorz bagienny', 'fish', ['#5d6c7f', '#35404f', '#9cb2c2', '#f2e27c'], 18, 'Śliski, długi i zaskakująco smaczny.');
  raw('raw_pike', 'Szczupak', 'fish', ['#7b9c5a', '#476330', '#c2df8f', '#f4e7a0'], 32, 'Drapieżnik o ostrych zębach.');
  raw('raw_sturgeon', 'Jesiotr', 'fish', ['#8a7f6a', '#514837', '#d3c7a8', '#fff2cc'], 60, 'Dostojna ryba o cennym ikrze.');
  raw('raw_glowfish', 'Świecąca ryba', 'fish', ['#58c9c2', '#2a7a86', '#a8fff2', '#ffffff'], 110, 'Jej łuski świecą w ciemności.');
  raw('raw_icefish', 'Lodowa ryba', 'fish', ['#8fc9ef', '#4a7ca8', '#d6f4ff', '#ffffff'], 190, 'Pływa w wodach skutej lodem.');
  raw('raw_lavafin', 'Żaropłetw', 'fish', ['#f27a3c', '#9a3a22', '#ffbe70', '#fff0b8'], 330, 'Płetwy parzą niczym rozżarzony węgiel.');
  raw('raw_starfin', 'Gwiezdnopłetw', 'fish', ['#8a7fe8', '#4a3fa8', '#cfc8ff', '#ffffff'], 560, 'Nocą znaczy wodę smugą światła.');
  raw('raw_voidfish', 'Ryba pustki', 'fish', ['#5a4a82', '#2a1f48', '#a48cd9', '#e6d9ff'], 920, 'Ledwie widoczna w mrocznych głębinach.');
  rare('pearl', 'Perła', 'gem', ['#f4ecdf', '#b9aec9', '#ffffff', '#ffe2f2'], 35, 'Rzadka zdobycz z dna jeziora.');
  rare('abyssal_pearl', 'Perła otchłani', 'gem', ['#9fb4e8', '#4a5c9c', '#e6f0ff', '#b9a3f2'], 420, 'Lśni zimnym blaskiem z dna otchłani.');

  /* ---------- Raw resources: farming ---------- */
  raw('wheat', 'Pszenica', 'grain', ['#d9a441', '#a06e2c', '#f5d77a', '#fff1b8'], 4, 'Ziarno na chleb i paszę.');
  raw('wheat_seed', 'Nasiona pszenicy', 'seed', ['#d9a441', '#9a6a2b', '#f2d27a'], 2, 'Do zasiania na polu.');
  raw('herb', 'Zioło', 'herb', ['#5caf63', '#327448', '#a3e08a', '#f2d76b'], 5, 'Pachnie miętą i przygodą.');
  raw('herb_seed', 'Nasiona ziół', 'seed', ['#6dbb6f', '#3a7b4d', '#b7e79c'], 3, 'Do zasiania na polu.');
  raw('tomato', 'Pomidor', 'fruit', ['#e0574d', '#9f353a', '#ff8a6b', '#6fbf5c'], 7, 'Do gulaszu i na chleb.');
  raw('tomato_seed', 'Nasiona pomidorów', 'seed', ['#e26a59', '#9f353a', '#ffb09a'], 4, 'Do zasiania na polu.');
  raw('moonflower', 'Księżycowy kwiat', 'flower', ['#6d64c9', '#403a8a', '#b7a5ff', '#f1ecff'], 16, 'Otwiera płatki tylko po zmierzchu.');
  raw('moonflower_seed', 'Nasiona księżycowych kwiatów', 'seed', ['#8a7de0', '#4a4196', '#c7baff'], 8, 'Do zasiania na polu.');
  raw('sunfruit', 'Słoneczny owoc', 'fruit', ['#f6b53c', '#c47522', '#ffe27a', '#67b45a'], 28, 'Ciepły jak letnie południe.');
  raw('sunfruit_seed', 'Nasiona słonecznych owoców', 'seed', ['#f6b53c', '#b36b22', '#ffe08a'], 12, 'Do zasiania na polu.');
  raw('frostberry', 'Mroźna jagoda', 'fruit', ['#7fc9ef', '#3f7aa8', '#d6f4ff', '#5caf63'], 55, 'Chłodzi język i koi pragnienie.');
  raw('frostberry_seed', 'Nasiona mroźnych jagód', 'seed', ['#7fc9ef', '#2f5f8a', '#c2eaff'], 22, 'Do zasiania na polu.');
  raw('emberpepper', 'Żarowa papryka', 'fruit', ['#f2553a', '#9a2b22', '#ff9a6b', '#4f8a3f'], 110, 'Ostrość, od której płoną uszy.');
  raw('emberpepper_seed', 'Nasiona żarowej papryki', 'seed', ['#f2553a', '#8a2a20', '#ffb09a'], 45, 'Do zasiania na polu.');
  raw('starfruit', 'Gwiezdny owoc', 'fruit', ['#9a8ff2', '#5447b0', '#d9d2ff', '#6fbf8a'], 240, 'Kształtem przypomina rozświetloną gwiazdę.');
  raw('starfruit_seed', 'Nasiona gwiezdnych owoców', 'seed', ['#9a8ff2', '#41358f', '#cfc8ff'], 100, 'Do zasiania na polu.');
  raw('voidbloom', 'Pustkowy kwiat', 'flower', ['#5a3d8a', '#2e1f52', '#a184e0', '#f0e6ff'], 520, 'Kwitnie tylko w całkowitej ciszy.');
  raw('voidbloom_seed', 'Nasiona pustkowych kwiatów', 'seed', ['#6a4aa0', '#2e1f52', '#b79cff'], 220, 'Do zasiania na polu.');
  raw('celestial_lotus', 'Niebiański lotos', 'flower', ['#f2c45a', '#a87a2a', '#fff0b0', '#ffffff'], 1200, 'Płatki unoszą się lekko nad kwiatem.');
  raw('celestial_lotus_seed', 'Nasiona niebiańskiego lotosu', 'seed', ['#f2c45a', '#8a6420', '#ffe9a8'], 520, 'Do zasiania na polu.');
  raw('worldfruit', 'Owoc Drzewa Świata', 'fruit', ['#e8b24a', '#8a5a1e', '#fff0a8', '#6fcf7a'], 2800, 'Zrodzony z pierwszego pędu świata.');
  raw('worldfruit_seed', 'Nasiona owocu świata', 'seed', ['#e8b24a', '#7a4e18', '#ffe9a0'], 1200, 'Do zasiania na polu.');

  /* ---------- Raw resources: animal products ---------- */
  raw('egg', 'Jajko', 'egg', ['#f2e8d8', '#c9b8a0', '#fffaf0'], 4, 'Od kur z twojego kurnika.');
  raw('feather', 'Pióro', 'feather', ['#f0e8dc', '#b8adc2', '#ffffff'], 3, 'Lekkie jak westchnienie.');
  raw('honey', 'Miód', 'honey', ['#f2b632', '#b97618', '#ffe485', '#f2b632'], 9, 'Złoty i lepki.');
  raw('wool', 'Wełna', 'wool', ['#f1ece2', '#c1b7c7', '#ffffff'], 8, 'Miękka chmurka z owczego grzbietu.');
  raw('milk', 'Mleko', 'milk', ['#f7f2e8', '#c8bfd0', '#ffffff'], 12, 'Świeże, prosto z wiadra.');
  raw('truffle', 'Trufla', 'mushroom', ['#8a6a4a', '#4e3624', '#c9a67a', '#f0d8b0'], 60, 'Pachnąca skarbnica podziemi.');
  raw('goose_down', 'Gęsi puch', 'feather', ['#ffffff', '#d6d0e0', '#f8f6ff'], 130, 'Najmiększy puch w całym królestwie.');
  raw('frost_wool', 'Mroźna wełna', 'wool', ['#c2e6f7', '#7aa8c9', '#effbff'], 350, 'Chłodna w dotyku, mimo że grzeje.');
  raw('phoenix_feather', 'Pióro feniksa', 'feather', ['#ffd27a', '#d95a2a', '#fff3c4'], 1300, 'Tli się wiecznym ogniem.');
  raw('drake_crystal', 'Kryształowy łup', 'scale', ['#8fe6e2', '#3a7a9c', '#d4ffff', '#b48cff'], 4200, 'Krystaliczna łuska młodego smoka.');

  /* ---------- Bars ---------- */
  raw('copper_bar', 'Sztaba miedzi', 'bar', ['#c46a3f', '#8b452a', '#f4a868', '#ffe0a8'], 9, 'Gotowa do wykucia.');
  raw('iron_bar', 'Sztaba żelaza', 'bar', ['#8b95a5', '#586273', '#cfd8e4', '#ffffff'], 18, 'Mocna podstawa oręża.');
  raw('silver_bar', 'Sztaba srebra', 'bar', ['#bfcbd9', '#8493a6', '#f4f9ff', '#ffffff'], 34, 'Lśniąca i droga.');
  raw('mithril_bar', 'Sztaba mithrilu', 'bar', ['#62a3b5', '#3a6e82', '#a6f2ee', '#ffffff'], 65, 'Najszlachetniejszy z dawnych metali.');
  raw('obsidian_bar', 'Sztaba obsydianu', 'bar', ['#5d4a82', '#33264e', '#a08cd9', '#e0d2ff'], 150, 'Ciemna i ostra jak szkło.');
  raw('adamant_bar', 'Sztaba adamantu', 'bar', ['#4fa89c', '#2a665e', '#96e8da', '#e0fff8'], 280, 'Zielonkawy metal o niezwykłej twardości.');
  raw('frost_bar', 'Mroźna sztaba', 'bar', ['#8fd0f2', '#4f8fc2', '#d6f4ff', '#ffffff'], 500, 'Szron osiada na niej przez cały rok.');
  raw('ember_bar', 'Żarowa sztaba', 'bar', ['#f27a3c', '#a03a22', '#ffc27a', '#fff0c0'], 850, 'Nie stygnie nawet w lodowej wodzie.');
  raw('starmetal_bar', 'Gwiezdna sztaba', 'bar', ['#8f8ae8', '#4f48b0', '#d0ccff', '#ffffff'], 1500, 'W jej wnętrzu migoczą iskry gwiazd.');
  raw('void_bar', 'Sztaba pustki', 'bar', ['#5a488a', '#2c1f52', '#a48cd9', '#e6d9ff'], 2600, 'Pochłania blask niczym noc.');
  raw('celestial_bar', 'Niebiańska sztaba', 'bar', ['#f2c45a', '#a87a2a', '#ffe9a0', '#fffbe0'], 4600, 'Świeci własnym, łagodnym światłem.');
  raw('world_bar', 'Sztaba Drzewa Świata', 'bar', ['#ffd27a', '#b0762a', '#fff3c4', '#ffffff'], 8500, 'Zrośnięta z żywiołem samego świata.');

  /* ---------- Food ---------- */
  food('grilled_shrimp', 'Grillowane krewetki', 'skewer', ['#f29a7e', '#b95a48', '#f29a7e', '#ffd7b8'], 6, 18, 'Chrupiące, z nutą dymu. Leczy 18 HP.');
  food('bread', 'Chleb wiejski', 'bread', ['#e0a95a', '#a56a32', '#f7d38a'], 8, 28, 'Pachnący bochenek. Leczy 28 HP.');
  food('baked_trout', 'Pieczony pstrąg', 'fish', ['#d69a55', '#91562f', '#f5cd8b', '#7cbf63'], 11, 38, 'Ziołowy, rumiany. Leczy 38 HP.');
  food('fish_soup', 'Zupa rybna', 'bowl', ['#e8b263', '#c98a44', '#f7e3b0', '#e8b263'], 14, 48, 'Rozgrzewa od środka. Leczy 48 HP.');
  food('honey_cake', 'Miodowe ciasto', 'cake', ['#f2b632', '#c98a44', '#fff7e2', '#f2b632'], 18, 55, 'Słodka nagroda. Leczy 55 HP.');
  food('smoked_salmon', 'Wędzony łosoś', 'fish', ['#e08a5a', '#99532f', '#ffc28f', '#f2c46b'], 20, 62, 'Dymny przysmak. Leczy 62 HP.');
  food('tomato_stew', 'Gulasz pomidorowy', 'bowl', ['#e2574d', '#a85a36', '#f6c45a', '#e2574d'], 23, 72, 'Treściwy i aromatyczny. Leczy 72 HP.');
  food('eel_skewer', 'Szaszłyk z węgorza', 'skewer', ['#8396ab', '#44505f', '#8396ab', '#f2c46b'], 34, 95, 'Sycący jak dwa obiady. Leczy 95 HP.');
  food('heroes_feast', 'Uczta bohaterów', 'bowl', ['#f2a03c', '#a85a36', '#f6e3a8', '#f2a03c'], 65, 160, 'Legendarne danie. Leczy 160 HP.');
  food('berry_pie', 'Placek z mroźnych jagód', 'cake', ['#7fc9ef', '#4a7090', '#e8f8ff', '#d9c08a'], 110, 210, 'Chłodny jak poranek w górach. Leczy 210 HP.');
  food('grilled_pike', 'Grillowany szczupak', 'fish', ['#a8bf78', '#5a6e3c', '#e6f0b0', '#f2c46b'], 130, 260, 'Chrupiąca skóra, delikatne mięso. Leczy 260 HP.');
  food('peppered_sturgeon', 'Jesiotr z papryką', 'fish', ['#e07a4a', '#8a4a32', '#ffc28f', '#f2553a'], 220, 360, 'Ognisty i dostojny. Leczy 360 HP.');
  food('glowfish_curry', 'Curry ze świecącej ryby', 'bowl', ['#f2c45a', '#8a6a2a', '#a8fff2', '#f2553a'], 380, 540, 'Lekko świeci w misce. Leczy 540 HP.');
  food('frostberry_sorbet', 'Sorbet z mroźnych jagód', 'bowl', ['#8fd6f2', '#4a7a9c', '#effbff', '#ffffff'], 650, 760, 'Mrozi zęby i leczy rany. Leczy 760 HP.');
  food('icefish_plate', 'Lodowa ryba na gorąco', 'skewer', ['#8fc9ef', '#4a7ca8', '#d6f4ff', '#f2c46b'], 1100, 1000, 'Kontrast, który krzepi. Leczy 1000 HP.');
  food('starlight_delight', 'Gwiezdny przysmak', 'cake', ['#9a8ff2', '#5447b0', '#e6e0ff', '#ffd27a'], 1900, 1400, 'Migocze na talerzu. Leczy 1400 HP.');
  food('lavafin_steak', 'Stek z żaropłetwa', 'skewer', ['#f27a3c', '#8a2b1e', '#ffc27a', '#ffe9a0'], 3200, 1750, 'Piecze się sam od środka. Leczy 1750 HP.');
  food('starfin_delight', 'Uczta z gwiezdnopłetwa', 'bowl', ['#8a7fe8', '#4a3fa8', '#e6e0ff', '#ffd27a'], 5200, 2150, 'Rozświetla wnętrze i ciało. Leczy 2150 HP.');
  food('void_banquet', 'Bankiet z ryby pustki', 'bowl', ['#5a4a82', '#2a1f48', '#b9a3f2', '#f2c45a'], 9000, 2600, 'Ciemna potrawa o jasnej mocy. Leczy 2600 HP.');
  food('celestial_feast', 'Niebiańska uczta', 'bowl', ['#f2c45a', '#a87a2a', '#fff3c4', '#ffffff'], 15000, 3200, 'Danie bogów. Leczy 3200 HP.');

  /* ---------- Potions (buffs) ---------- */
  potion('herbal_tea', 'Napar ziołowy', 'vial', ['#6fc278', '#3f6e4c', '#6fc278', '#a3e08a'], 10, { xp: 0.2, dur: 180, label: '+20% doświadczenia' }, '+20% doświadczenia przez 3 minuty.');
  potion('swift_tonic', 'Eliksir pośpiechu', 'vial', ['#5bbcd6', '#2e5f73', '#5bbcd6', '#9be6f5'], 22, { speed: 0.25, dur: 240, label: '+25% szybkości działań' }, '+25% szybkości wszystkich działań przez 4 minuty.');
  potion('ember_brew', 'Wywar mocy', 'vial', ['#ef7b4a', '#7d3528', '#ef7b4a', '#ffc078'], 28, { attack: 0.25, dur: 180, label: '+25% obrażeń' }, '+25% obrażeń w walce przez 3 minuty.');
  potion('moon_elixir', 'Eliksir księżyca', 'vial', ['#a98bf0', '#4c3b8a', '#a98bf0', '#e0d2ff'], 55, { xp: 0.5, dur: 240, label: '+50% doświadczenia' }, '+50% doświadczenia przez 4 minuty.');
  potion('sunsip', 'Słoneczny łyk', 'potion', ['#f6c445', '#8a5b1e', '#f6c445', '#fff2b0'], 85, { speed: 0.35, luck: 0.12, dur: 300, label: '+35% szybkości, +12% szczęścia' }, '+35% szybkości działań i +12% szczęścia przez 5 minut.');
  potion('frost_tonic', 'Mroźny tonik', 'vial', ['#8fd0f2', '#3f6f9c', '#c2ebff', '#ffffff'], 160, { speed: 0.4, luck: 0.15, dur: 360, label: '+40% szybkości, +15% szczęścia' }, '+40% szybkości działań i +15% szczęścia przez 6 minut.');
  potion('battle_brew', 'Wywar bitwy', 'vial', ['#ef5a4a', '#7d2b28', '#ff9a7a', '#ffc078'], 160, { attack: 0.4, dur: 240, label: '+40% obrażeń' }, '+40% obrażeń w walce przez 4 minuty.');
  potion('scholar_elixir', 'Eliksir uczonego', 'vial', ['#a98bf0', '#4c3b8a', '#d9c8ff', '#ffffff'], 260, { xp: 1.0, dur: 300, label: '+100% doświadczenia' }, '+100% doświadczenia przez 5 minut.');
  potion('titan_brew', 'Wywar tytana', 'vial', ['#f2863c', '#8a3a22', '#ffc27a', '#fff0b8'], 420, { attack: 0.6, speed: 0.25, dur: 300, label: '+60% obrażeń, +25% szybkości' }, '+60% obrażeń i +25% szybkości działań przez 5 minut.');
  potion('starfire_tonic', 'Tonik gwiezdnego ognia', 'vial', ['#c2a0ff', '#5a3fa8', '#e6d9ff', '#ffd27a'], 750, { attack: 0.7, luck: 0.2, dur: 360, label: '+70% obrażeń, +20% szczęścia' }, '+70% obrażeń i +20% szczęścia przez 6 minut.');
  potion('void_elixir', 'Eliksir pustki', 'vial', ['#7a62b8', '#33265c', '#b9a3f2', '#e0d2ff'], 1500, { xp: 1.2, speed: 0.3, dur: 420, label: '+120% doświadczenia, +30% szybkości' }, '+120% doświadczenia i +30% szybkości przez 7 minut.');
  potion('celestial_draught', 'Napój niebios', 'potion', ['#f2c45a', '#946a22', '#fff0b0', '#ffffff'], 3200, { attack: 0.9, speed: 0.4, luck: 0.4, dur: 420, label: '+90% obrażeń, +40% szybkości, +40% szczęścia' }, '+90% obrażeń, +40% szybkości i +40% szczęścia przez 7 minut.');
  potion('world_elixir', 'Eliksir świata', 'potion', ['#7ee08b', '#2f7a4c', '#d4ffd9', '#ffd27a'], 7000, { xp: 1.5, attack: 0.8, speed: 0.5, dur: 480, label: '+150% XP, +80% obrażeń, +50% szybkości' }, '+150% doświadczenia, +80% obrażeń i +50% szybkości przez 8 minut.');
  /* ---------- Sklep premium (kryształy) ---------- */
  potion('premium_xp_1h', 'Eliksir doświadczenia II', 'vial', ['#ffe08a', '#a87a2a', '#ffffff', '#ffd27a'], 0, { xp: 1.0, dur: 3600, label: 'Podwójne XP (×2) · 1 godz.' }, '+100% doświadczenia (×2) przez 1 godzinę. Przedmiot premium.');
  potion('premium_xp_4h', 'Eliksir doświadczenia IV', 'vial', ['#fff0b0', '#b0762a', '#ffffff', '#ffd27a'], 0, { xp: 1.0, dur: 14400, label: 'Podwójne XP (×2) · 4 godz.' }, '+100% doświadczenia (×2) przez 4 godziny. Przedmiot premium.');
  potion('premium_loot_2h', 'Talizman łupu', 'amulet', ['#b9f59a', '#3f8a4a', '#ffffff', '#ffe08a'], 0, { loot: 1.0, dur: 7200, label: 'Podwójny łup (×2) · 2 godz.' }, '+100% szansy na łupy (×2) przez 2 godziny. Przedmiot premium.');
  potion('premium_gold_2h', 'Talizman bogactwa', 'ring', ['#ffe08a', '#a87a2a', '#ffffff', '#ffd27a'], 0, { gold: 1.0, dur: 7200, label: 'Podwójne złoto (×2) · 2 godz.' }, '+100% zdobywanego złota (×2) przez 2 godziny. Przedmiot premium.');
  potion('premium_speed_2h', 'Klepsydra pośpiechu', 'clock', ['#9be6f5', '#2e6f8a', '#ffffff', '#c2f4ff'], 0, { speed: 0.5, dur: 7200, label: '+50% szybkości · 2 godz.' }, '+50% szybkości wszystkich działań przez 2 godziny. Przedmiot premium.');
  item('premium_chest', { name: 'Skrzynia Tytanów', icon: 'relic', colors: ['#ffe08a', '#a85a1e', '#fff8d6', '#ff8a5a'], cat: 'loot', sell: 0, desc: 'Skrzynia premium. Otwórz, aby otrzymać rzadkie materiały z Cytadeli Tytanów.' });
  item('premium_title_patron', { name: 'Tytuł: Mecenas Krain', icon: 'trophy', colors: ['#ffe08a', '#b0762a', '#ffffff', '#ffd27a'], cat: 'loot', sell: 0, title: 'Mecenas Krain', desc: 'Użyj, aby ustawić tytuł bohatera na „Mecenas Krain”.' });

  /* ---------- Equipment ---------- */
  gear('rusty_sword', 'Zardzewiały miecz', 'sword', ['#c7c0b8', '#7d6f62', '#c7c0b8', '#b56b3f'], 'common', { slot: 'weapon', atk: 2 }, 'Pamięta lepsze czasy. +2 ataku.');
  gear('cloth_tunic', 'Płócienna tunika', 'armor', ['#c9b38f', '#8a745c', '#c9b38f'], 'common', { slot: 'armor', def: 1, hp: 8 }, 'Lepsza niż nic. +1 obrony, +8 HP.');
  gear('wood_club', 'Drewniana maczuga', 'sword', ['#c9935a', '#6b4226', '#c9935a'], 'common', { slot: 'weapon', atk: 4 }, 'Nieelegancka, ale skuteczna. +4 ataku.');
  gear('copper_sword', 'Miedziany miecz', 'sword', ['#f0a060', '#8b452a', '#f0a060', '#ffe0a8'], 'uncommon', { slot: 'weapon', atk: 8 }, 'Pierwszy prawdziwy oręż. +8 ataku.');
  gear('copper_armor', 'Miedziana zbroja', 'armor', ['#d9804e', '#8f4a2c', '#f0a060'], 'uncommon', { slot: 'armor', def: 4, hp: 16 }, 'Ciężka, lecz daje radę. +4 obrony, +16 HP.');
  gear('iron_sword', 'Żelazny miecz', 'sword', ['#d7e0ea', '#586273', '#d7e0ea', '#f2c46b'], 'uncommon', { slot: 'weapon', atk: 14 }, 'Solidne żelazo. +14 ataku.');
  gear('iron_armor', 'Żelazna zbroja', 'armor', ['#aab5c2', '#5d6878', '#cfd8e4'], 'uncommon', { slot: 'armor', def: 8, hp: 36 }, 'Kowalska robota. +8 obrony, +36 HP.');
  gear('silver_ring', 'Srebrny pierścień', 'ring', ['#e4eef8', '#8b9cae', '#e4eef8', '#5fd6d2'], 'rare', { slot: 'trinket', atk: 3, crit: 0.06 }, 'Chłodzi dłoń. +3 ataku, +6% szansy na kryt.');
  gear('silver_sword', 'Srebrny miecz', 'sword', ['#f4fbff', '#8493a6', '#f4fbff', '#ffe0a8'], 'rare', { slot: 'weapon', atk: 21, crit: 0.04 }, 'Błyszczy w mroku. +21 ataku, +4% szansy na kryt.');
  gear('silver_armor', 'Srebrna zbroja', 'armor', ['#dbe7f2', '#8b9cae', '#f4f9ff'], 'rare', { slot: 'armor', def: 13, hp: 62 }, 'Lekka i jasna. +13 obrony, +62 HP.');
  gear('runic_amulet', 'Runowy amulet', 'amulet', ['#a98bf0', '#5c4b8a', '#a98bf0', '#f6b94a'], 'epic', { slot: 'trinket', atk: 6, hp: 30, crit: 0.05 }, 'Szepcze runami. +6 ataku, +30 HP, +5% szansy na kryt.');
  gear('mithril_sword', 'Mithrilowy miecz', 'sword', ['#a6fff7', '#3a6e82', '#a6fff7', '#ffe0a8'], 'epic', { slot: 'weapon', atk: 32, crit: 0.07 }, 'Ledwie wyczuwalny w dłoni. +32 ataku, +7% szansy na kryt.');
  gear('mithril_armor', 'Mithrilowa zbroja', 'armor', ['#8fe0e0', '#3a6e82', '#c9ffff'], 'epic', { slot: 'armor', def: 20, hp: 105 }, 'Szczyt dawnego kowalstwa. +20 obrony, +105 HP.');
  gear('obsidian_sword', 'Obsydianowy miecz', 'sword', ['#a08cd9', '#3a2c58', '#d6c8ff', '#ffd27a'], 'epic', { slot: 'weapon', atk: 70, crit: 0.08 }, 'Krawędź ostra jak szkło. +70 ataku, +8% szansy na kryt.');
  gear('obsidian_armor', 'Obsydianowa zbroja', 'armor', ['#7a66a8', '#33264e', '#bca8e8'], 'epic', { slot: 'armor', def: 32, hp: 200 }, 'Ciemna płyta, jasny blask. +32 obrony, +200 HP.');
  gear('obsidian_ring', 'Obsydianowy pierścień', 'ring', ['#9a86d0', '#3a2c58', '#d6c8ff', '#ff8a6b'], 'epic', { slot: 'trinket', atk: 14, hp: 60, crit: 0.07 }, 'Chłodzi krew i zaostrza zmysły. +14 ataku, +60 HP, +7% kryta.');
  gear('adamant_sword', 'Adamantowy miecz', 'sword', ['#96e8da', '#2a665e', '#e0fff8', '#ffd27a'], 'epic', { slot: 'weapon', atk: 125, crit: 0.09 }, 'Zielony błysk tnie powietrze. +125 ataku, +9% szansy na kryt.');
  gear('adamant_armor', 'Adamantowa zbroja', 'armor', ['#6fc9bb', '#2a665e', '#b9fff2'], 'epic', { slot: 'armor', def: 60, hp: 430 }, 'Twarda jak smocza łuska. +60 obrony, +430 HP.');
  gear('frost_sword', 'Mroźne ostrze', 'sword', ['#d6f4ff', '#4f8fc2', '#ffffff', '#9be6f5'], 'epic', { slot: 'weapon', atk: 205, crit: 0.10 }, 'Zamraża rany w locie. +205 ataku, +10% szansy na kryt.');
  gear('frost_armor', 'Mroźna zbroja', 'armor', ['#a8dcf5', '#4f7fa8', '#e6f8ff'], 'epic', { slot: 'armor', def: 105, hp: 760 }, 'Lód splata się w pancerną skorupę. +105 obrony, +760 HP.');
  gear('frost_pendant', 'Mroźny wisior', 'amulet', ['#bfe9ff', '#3f6f9c', '#ffffff', '#7fd0f2'], 'epic', { slot: 'trinket', atk: 65, hp: 320, crit: 0.08 }, 'Oddech zimy wzmacnia ciosy. +65 ataku, +320 HP, +8% kryta.');
  gear('ember_sword', 'Żarowy miecz', 'sword', ['#ffc27a', '#a03a22', '#ffe9b0', '#f2553a'], 'legendary', { slot: 'weapon', atk: 330, crit: 0.11 }, 'Płonie bez paliwa. +330 ataku, +11% szansy na kryt.');
  gear('ember_armor', 'Żarowa zbroja', 'armor', ['#ff9a5a', '#8a2b1e', '#ffd9a8'], 'legendary', { slot: 'armor', def: 170, hp: 1300 }, 'Kuźnia noszona na piersi. +170 obrony, +1300 HP.');
  gear('ember_heart', 'Żarowe serce', 'amulet', ['#ff8a5a', '#7d2b1e', '#ffd27a', '#f2c45a'], 'legendary', { slot: 'trinket', atk: 120, hp: 600, crit: 0.09 }, 'Bije w rytm twoich ciosów. +120 ataku, +600 HP, +9% kryta.');
  gear('starmetal_sword', 'Gwiezdny miecz', 'sword', ['#d0ccff', '#4f48b0', '#ffffff', '#ffd27a'], 'legendary', { slot: 'weapon', atk: 500, crit: 0.12 }, 'Ciągnie za sobą smugę światła. +500 ataku, +12% szansy na kryt.');
  gear('starmetal_armor', 'Gwiezdna zbroja', 'armor', ['#a9a4f2', '#4a44a0', '#e6e3ff'], 'legendary', { slot: 'armor', def: 255, hp: 2100 }, 'Skuta z okruchów gwiazd. +255 obrony, +2100 HP.');
  gear('starmetal_amulet', 'Gwiezdny amulet', 'amulet', ['#b9b4ff', '#4f48b0', '#ffffff', '#ffe27a'], 'legendary', { slot: 'trinket', atk: 210, hp: 1100, crit: 0.10 }, 'Szepcze imiona odległych słońc. +210 ataku, +1100 HP, +10% kryta.');
  gear('void_blade', 'Ostrze pustki', 'sword', ['#b9a3f2', '#2c1f52', '#e6d9ff', '#8a6ad6'], 'legendary', { slot: 'weapon', atk: 740, crit: 0.13 }, 'Tnie ciszę i przestrzeń. +740 ataku, +13% szansy na kryt.');
  gear('void_armor', 'Zbroja pustki', 'armor', ['#7a62b8', '#2c1f52', '#bcaee0'], 'legendary', { slot: 'armor', def: 370, hp: 3300 }, 'Pochłania ciosy w mrok. +370 obrony, +3300 HP.');
  gear('void_ring', 'Pierścień pustki', 'ring', ['#9a86d0', '#2c1f52', '#d6c8ff', '#ff8a6b'], 'legendary', { slot: 'trinket', atk: 340, hp: 1900, crit: 0.11 }, 'Pulsuje ciemnym rytmem. +340 ataku, +1900 HP, +11% kryta.');
  gear('celestial_sword', 'Niebiański miecz', 'sword', ['#fff0b0', '#a87a2a', '#ffffff', '#ffd27a'], 'legendary', { slot: 'weapon', atk: 1040, crit: 0.14 }, 'Światło sączy się z każdej krawędzi. +1040 ataku, +14% szansy na kryt.');
  gear('celestial_armor', 'Niebiańska zbroja', 'armor', ['#ffe08a', '#a87a2a', '#fffbe0'], 'legendary', { slot: 'armor', def: 520, hp: 5000 }, 'Błyszczy jak tarcza słońca. +520 obrony, +5000 HP.');
  gear('celestial_amulet', 'Niebiański amulet', 'amulet', ['#ffe9a8', '#a87a2a', '#ffffff', '#ffd27a'], 'legendary', { slot: 'trinket', atk: 520, hp: 3200, crit: 0.12 }, 'Nosi cząstkę boskiego światła. +520 ataku, +3200 HP, +12% kryta.');
  gear('world_sword', 'Miecz Światów', 'sword', ['#fff3c4', '#b0762a', '#ffffff', '#ffd27a'], 'legendary', { slot: 'weapon', atk: 1400, crit: 0.15 }, 'Broń, o której marzą bogowie. +1400 ataku, +15% szansy na kryt.');
  gear('world_armor', 'Zbroja Strażnika Światów', 'armor', ['#ffe08a', '#8a5a1e', '#fff8d6'], 'legendary', { slot: 'armor', def: 680, hp: 7200 }, 'Niezniszczalna jak sam świat. +680 obrony, +7200 HP.');
  gear('titan_slayer', 'Zabójca Tytanów', 'sword', ['#ffd27a', '#8a2b1e', '#ffffff', '#ff8a5a'], 'legendary', { slot: 'weapon', atk: 1900, crit: 0.16 }, 'Legendarne ostrze wykute z serc Tytanów. +1900 ataku, +16% szansy na kryt.');
  gear('titan_plate', 'Płyta Tytana', 'armor', ['#d9b48a', '#5a2f1e', '#fff0d0'], 'legendary', { slot: 'armor', def: 820, hp: 9000 }, 'Nie do przebicia. +820 obrony, +9000 HP.');
  gear('titan_amulet', 'Amulet Tytana', 'amulet', ['#ffe08a', '#7a3a1e', '#ffffff', '#b48cff'], 'legendary', { slot: 'trinket', atk: 950, hp: 5200, crit: 0.14 }, 'Bije mocą pokonanych olbrzymów. +950 ataku, +5200 HP, +14% kryta.');
  gear('eternal_edge', 'Wieczne Ostrze', 'sword', ['#fff8e0', '#b0762a', '#ffffff', '#ffd27a'], 'legendary', { slot: 'weapon', atk: 2500, crit: 0.18 }, 'Ostrze, które przetrwa koniec świata. +2500 ataku, +18% szansy na kryt.');
  gear('eternal_aegis', 'Tarcza Wieczności', 'armor', ['#fff3c4', '#8a5a1e', '#ffffff', '#ffe08a'], 'legendary', { slot: 'armor', def: 1050, hp: 12000 }, 'Tarcza z samej wieczności. +1050 obrony, +12000 HP.');
  gear('eternal_ring', 'Pierścień Wieczności', 'ring', ['#fff3c4', '#a85a1e', '#ffffff', '#ff8a5a'], 'legendary', { slot: 'trinket', atk: 1150, hp: 7000, crit: 0.16 }, 'Czas zatrzymuje się w jego wnętrzu. +1150 ataku, +7000 HP, +16% kryta.');
  gear('world_sigil', 'Sigil Strażnika', 'amulet', ['#fff0a8', '#8a5a1e', '#ffffff', '#7ee08b'], 'legendary', { slot: 'trinket', atk: 720, hp: 4200, crit: 0.13 }, 'Pieczęć ostatniego strażnika. +720 ataku, +4200 HP, +13% kryta.');

  /* ---------- Monster loot ---------- */
  loot('slime_gel', 'Szlam', 'gel', ['#6ecb6a', '#2f7a4d', '#b9f59a'], 3, 'Lepki i lekko musujący.');
  loot('boar_tusk', 'Kieł dzika', 'claw', ['#f2e8d0', '#b9a784', '#f2e8d0'], 5, 'Ostry jak brzytwa.');
  loot('goblin_ear', 'Ucho goblina', 'claw', ['#8fce7a', '#3f7a4a', '#8fce7a'], 6, 'Dowód odwagi.');
  loot('rat_tail', 'Ogon szczura', 'claw', ['#d5a99e', '#8a676d', '#d5a99e'], 7, 'Fuj. Ale płacą.');
  loot('iron_scrap', 'Złom żelaza', 'ore', ['#8b95a5', '#586273', '#cfd8e4', '#ffffff'], 9, 'Można przetopić.');
  loot('golem_core', 'Rdzeń golema', 'core', ['#ffd27a', '#9d4e2c', '#ffd27a', '#f2a03c'], 32, 'Wciąż ciepły.');
  loot('swamp_moss', 'Bagienny mech', 'herb', ['#6fcf9a', '#1f5c4d', '#b7f0c0', '#e0ffd8'], 10, 'Świeci słabo w ciemności.');
  loot('spectral_essence', 'Widmowa esencja', 'gel', ['#d5c9ff', '#4c3b9a', '#d5c9ff'], 15, 'Zimna jak lód.');
  loot('witch_charm', 'Amulet wiedźmy', 'amulet', ['#f2b84b', '#4c3b8a', '#f2b84b', '#ff7a6b'], 30, 'Lepiej nie zaglądać do środka.');
  loot('bone', 'Kość', 'bone', ['#ece4d2', '#aaa08d', '#ece4d2'], 11, 'Sucha i krucha.');
  loot('shadow_cloth', 'Cień tkaniny', 'cloth', ['#3d3168', '#3d3168', '#6d5da6'], 17, 'Materiał, który zdaje się znikać.');
  loot('ancient_coin', 'Starożytna moneta', 'gem', ['#d9b45a', '#8a642a', '#ffe6a0', '#fff5cc'], 25, 'Z dawno zapomnianego królestwa.');
  loot('ancient_relic', 'Relikwia Eldoru', 'relic', ['#d9b45a', '#8a642a', '#ffe6a0', '#6fd0c8'], 45, 'Fragment dawnej potęgi.');
  loot('ember_shard', 'Iskra popiołu', 'gem', ['#ff9a5a', '#b9482a', '#ffd08a', '#fff3c4'], 25, 'Tli się wiecznym żarem.');
  loot('dragon_scale', 'Łuska smoka', 'scale', ['#ffd27a', '#9c3d32', '#ff9a5a', '#ffd27a'], 40, 'Twardsza niż stal.');
  loot('dragon_heart', 'Serce smoka', 'core', ['#ff9a6b', '#7e2229', '#ff9a6b', '#d63d3d'], 90, 'Bijące mimo wszystko.');
  loot('frost_pelt', 'Mroźne futro', 'pelt', ['#bfe6f7', '#5f8aad', '#effbff'], 180, 'Ciepłe mimo lodowatego wyglądu.');
  loot('ice_core', 'Lodowy rdzeń', 'core', ['#c2ebff', '#3f6f9c', '#ffffff', '#8fd0f2'], 260, 'Zimno bije od niego falami.');
  loot('frozen_tear', 'Zamarznięta łza', 'gem', ['#d6f4ff', '#4f7fa8', '#ffffff', '#b9a3f2'], 700, 'Kropla żalu zaklęta w lodzie.');
  loot('magma_ember', 'Magmowy węgiel', 'ore', ['#ff8a3c', '#7a2f1f', '#ffd27a', '#fff0b8'], 420, 'Wciąż płonie po wyjęciu z lawy.');
  loot('inferno_cinder', 'Popiół piekielny', 'gem', ['#ff6a3c', '#5a1f18', '#ffb06b', '#ffe9a0'], 640, 'Żarzy się nawet w popiele.');
  loot('infernal_core', 'Piekielny rdzeń', 'core', ['#ffb45a', '#7a1f1f', '#fff0b0', '#ff5a3c'], 1600, 'Kotłuje się w nim lawa.');
  loot('shadow_silk', 'Cienisty jedwab', 'cloth', ['#3a2f5a', '#1e1730', '#6a55a0'], 1000, 'Przędziony z cienia i szeptów.');
  loot('abyss_plate', 'Płyta otchłani', 'scale', ['#6a55a0', '#2a1f48', '#b9a3f2', '#e6d9ff'], 1600, 'Twarda i zimna jak próżnia.');
  loot('void_heart', 'Serce pustki', 'core', ['#9a7ae0', '#2a1f48', '#e6d9ff', '#b48cff'], 4200, 'Wsysa światło wokół.');
  loot('star_dust', 'Gwiezdny pył', 'gel', ['#d6d4ff', '#4a47b0', '#ffffff'], 2800, 'Iskrzy na wietrze.');
  loot('seraph_feather', 'Pióro serafina', 'feather', ['#fff3c4', '#c9a14a', '#ffffff'], 4200, 'Ciepłe jak promień słońca.');
  loot('celestial_essence', 'Esencja niebios', 'core', ['#fff0a8', '#a87a2a', '#ffffff', '#ffd27a'], 10000, 'Czyste światło zamknięte w kropli.');
  loot('titan_bone', 'Kość tytana', 'bone', ['#f2ead8', '#b09a7a', '#ffffff'], 7500, 'Ogromna i wciąż twarda.');
  loot('reaper_sigil', 'Pieczęć żniwiarza', 'relic', ['#ff8a9a', '#3a2448', '#ffffff', '#b48cff'], 18000, 'Znaczy koniec każdej drogi.');
  loot('chaos_essence', 'Esencja chaosu', 'core', ['#ff7a9a', '#4a1530', '#ffd27a', '#8a6ad6'], 28000, 'Zmienia kształt, gdy nie patrzysz.');
  loot('eternal_crown', 'Korona wieczności', 'relic', ['#fff3c4', '#b0762a', '#ffffff', '#ffd27a'], 60000, 'Kto ją nosi, ten trwa poza czasem.');
  /* ---------- Cytadela Tytanów: łupy, klucze i materiały legend ---------- */
  loot('titan_heart', 'Serce Tytana', 'core', ['#ff9a6b', '#6a1f2e', '#ffd27a', '#b48cff'], 12000, 'Wciąż bije potęgą pierwszych olbrzymów. Materiał legendarnych kuźni.');
  loot('astral_essence', 'Astralna esencja', 'gel', ['#c2b6ff', '#3f3690', '#ffffff', '#ffd27a'], 9500, 'Skroplone światło gwiazd. Niezbędna do pieczęci Tytana.');
  loot('ancient_sigil', 'Prastara pieczęć', 'relic', ['#ffe09a', '#7a5a2a', '#ffffff', '#8f8cf2'], 11000, 'Pieczęć starsza niż samo królestwo.');
  loot('boss_core', 'Rdzeń bossa', 'core', ['#ff8a9a', '#4a1530', '#ffd27a', '#ffffff'], 8000, 'Skondensowana moc potężnych istot. Serce każdej legendy.');
  loot('hydra_venom', 'Jad hydry', 'flask', ['#8fe08a', '#2f6a3a', '#d4ffb0', '#ffffff'], 7000, 'Trucizna tak ostra, że trawi stal.');
  loot('legendary_shard', 'Odłamek legendy', 'gem', ['#fff0a8', '#b0762a', '#ffffff', '#ff9a5a'], 20000, 'Fragment pradawnej broni. Legendarni kowale cenią go ponad złoto.');
  item('titan_alloy', { name: 'Stop Tytanów', icon: 'bar', colors: ['#ffe08a', '#8a3a1e', '#fff8d6', '#ff8a5a'], cat: 'rare', sell: 15000, desc: 'Legendarny stop z rdzenia bossa i sztaby Drzewa Świata. Materiał do wytwarzania broni legendarnych.' });
  loot('quest_boss_key', 'Klucz Cytadeli', 'relic', ['#ffd27a', '#7a3a1e', '#fff3c4', '#ff8a5a'], 3000, 'Otwiera komnaty bossów w Cytadeli Tytanów. Wymagany do wytworzenia Pieczęci Tytana.');
  loot('quest_titan_seal', 'Pieczęć Tytana', 'relic', ['#ffe08a', '#8a4a1e', '#ffffff', '#b48cff'], 0, 'Wytwór rzemiosła: pieczęć z jadu hydry i prastarych znaków. Wymagana do Relikwii Wieczności.');
  loot('quest_eternal_relic', 'Relikwia Wieczności', 'relic', ['#fff3c4', '#a85a1e', '#ffffff', '#ffd27a'], 0, 'Ostateczny wytwór kuźni. Klucz do broni Wiecznego Strażnika.');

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

  /* ---------- Gathering nodes (do poziomu 300) ---------- */
  const NODES = {
    wood: [
      { id: 'pine', name: 'Sosna', lvl: 1, dur: 2.2, xp: 10, yield: { logs: [1, 1] }, rare: null, desc: 'Smukła sosna o żywicznej korze.' },
      { id: 'oak', name: 'Dąb', lvl: 8, dur: 3.2, xp: 32, yield: { oak_log: [1, 1] }, rare: { id: 'logs', chance: 0.25, n: 1 }, desc: 'Potężny dąb — twardsze drewno, więcej XP.' },
      { id: 'yew', name: 'Cis', lvl: 20, dur: 4.0, xp: 90, yield: { yew_log: [1, 1] }, rare: null, desc: 'Gęste, czerwonawe drewno.' },
      { id: 'elder', name: 'Drzewo Przodków', lvl: 35, dur: 4.8, xp: 240, yield: { elder_log: [1, 1] }, rare: { id: 'yew_log', chance: 0.2, n: 1 }, desc: 'Stare drzewo drzemiące wśród mchu.' },
      { id: 'ash', name: 'Jesion', lvl: 55, dur: 5.4, xp: 620, yield: { ash_log: [1, 1] }, rare: { id: 'elder_log', chance: 0.2, n: 1 }, desc: 'Sprężyste drzewo na długie drzewce.' },
      { id: 'ironwood', name: 'Żelazodrzew', lvl: 80, dur: 6.0, xp: 1500, yield: { ironwood_log: [1, 1] }, rare: { id: 'ash_log', chance: 0.2, n: 1 }, desc: 'Ciężkie, twarde jak żelazo drzewo.' },
      { id: 'frost', name: 'Mrozodrzew', lvl: 110, dur: 6.6, xp: 3400, yield: { frost_log: [1, 1] }, rare: { id: 'crystal', chance: 0.15, n: 1 }, desc: 'Lodowa korona i kryształowe odrosty.' },
      { id: 'ember', name: 'Żarodrzew', lvl: 145, dur: 7.2, xp: 7200, yield: { ember_log: [1, 1] }, rare: { id: 'ruby', chance: 0.08, n: 1 }, desc: 'Tli się wewnątrz mimo chłodu poranka.' },
      { id: 'star', name: 'Gwiezdny Dąb', lvl: 185, dur: 7.8, xp: 14000, yield: { star_log: [1, 1] }, rare: { id: 'star_gem', chance: 0.06, n: 1 }, desc: 'Jego liście świecą nocą jak konstelacje.' },
      { id: 'void', name: 'Pustkowiec', lvl: 225, dur: 8.4, xp: 26000, yield: { void_log: [1, 1] }, rare: { id: 'void_shard', chance: 0.05, n: 1 }, desc: 'Wciąga światło w gęstwinę czarnych gałęzi.' },
      { id: 'world', name: 'Drzewo Świata', lvl: 265, dur: 9.0, xp: 46000, yield: { world_log: [1, 1] }, rare: { id: 'star_gem', chance: 0.1, n: 1 }, desc: 'Pradawny filar łączący wszystkie krainy.' }
    ],
    mining: [
      { id: 'copper', name: 'Złoże miedzi', lvl: 1, dur: 2.5, xp: 11, yield: { copper_ore: [1, 1] }, rare: null, desc: 'Miękka ruda na pierwsze ostrza.' },
      { id: 'iron', name: 'Złoże żelaza', lvl: 8, dur: 3.4, xp: 34, yield: { iron_ore: [1, 1] }, rare: { id: 'coal', chance: 0.3, n: 1 }, desc: 'Czasem wypada przy okazji bryłka węgla.' },
      { id: 'silver', name: 'Złoże srebra', lvl: 20, dur: 4.2, xp: 94, yield: { silver_ore: [1, 1] }, rare: { id: 'moonstone', chance: 0.1, n: 1 }, desc: 'Lśniące żyły i szansa na kamień księżycowy.' },
      { id: 'mithril', name: 'Złoże mithrilu', lvl: 35, dur: 5.0, xp: 250, yield: { mithril_ore: [1, 1] }, rare: { id: 'crystal', chance: 0.12, n: 1 }, desc: 'Błękitna ruda z kryształowymi odrostami.' },
      { id: 'obsidian', name: 'Złoże obsydianu', lvl: 55, dur: 5.6, xp: 640, yield: { obsidian_ore: [1, 1] }, rare: { id: 'sapphire', chance: 0.08, n: 1 }, desc: 'Szkliste żyły w czarnej skale.' },
      { id: 'adamant', name: 'Złoże adamantu', lvl: 80, dur: 6.2, xp: 1550, yield: { adamant_ore: [1, 1] }, rare: { id: 'sapphire', chance: 0.12, n: 1 }, desc: 'Zielona ruda o stalowym blasku.' },
      { id: 'frostmine', name: 'Mroźna żyła', lvl: 110, dur: 6.8, xp: 3500, yield: { frost_crystal: [1, 1] }, rare: { id: 'sapphire', chance: 0.1, n: 1 }, desc: 'Kryształy lodu skute wiecznym mrozem.' },
      { id: 'embermine', name: 'Żarowa żyła', lvl: 145, dur: 7.4, xp: 7400, yield: { ember_ore: [1, 1] }, rare: { id: 'ruby', chance: 0.1, n: 1 }, desc: 'Ruda parzy nawet przez grube rękawice.' },
      { id: 'starmine', name: 'Gwiezdna żyła', lvl: 185, dur: 8.0, xp: 14400, yield: { starmetal_ore: [1, 1] }, rare: { id: 'star_gem', chance: 0.06, n: 1 }, desc: 'Okruchy meteorytu wtopione w skałę.' },
      { id: 'voidmine', name: 'Żyła pustki', lvl: 225, dur: 8.6, xp: 26800, yield: { void_ore: [1, 1] }, rare: { id: 'void_shard', chance: 0.05, n: 1 }, desc: 'Mglista ruda pochłaniająca blask lampy.' },
      { id: 'celestial', name: 'Niebiańska żyła', lvl: 265, dur: 9.2, xp: 47500, yield: { celestial_ore: [1, 1] }, rare: { id: 'star_gem', chance: 0.08, n: 1 }, desc: 'Złote żyły tętniące boską energią.' }
    ],
    fishing: [
      { id: 'shrimp', name: 'Krewetki', lvl: 1, dur: 2.6, xp: 10, yield: { raw_shrimp: [1, 1] }, rare: null, desc: 'Drobne, ale liczy się każdy połów.' },
      { id: 'trout', name: 'Pstrągi', lvl: 8, dur: 3.4, xp: 32, yield: { raw_trout: [1, 1] }, rare: null, desc: 'Zwinne ryby w czystej wodzie.' },
      { id: 'salmon', name: 'Łososie', lvl: 20, dur: 4.2, xp: 92, yield: { raw_salmon: [1, 1] }, rare: null, desc: 'Wędrują pod prąd, wprost w twoją sieć.' },
      { id: 'eel', name: 'Węgorze bagienne', lvl: 35, dur: 5.0, xp: 245, yield: { raw_eel: [1, 1] }, rare: { id: 'pearl', chance: 0.06, n: 1 }, desc: 'Mroczne głębiny skrywają też perły.' },
      { id: 'pike', name: 'Szczupaki', lvl: 55, dur: 5.6, xp: 630, yield: { raw_pike: [1, 1] }, rare: null, desc: 'Czają się w trzcinach i atakują bez ostrzeżenia.' },
      { id: 'sturgeon', name: 'Jesiotry', lvl: 80, dur: 6.2, xp: 1520, yield: { raw_sturgeon: [1, 1] }, rare: { id: 'pearl', chance: 0.15, n: 1 }, desc: 'Dostojne ryby o cennych łuskach.' },
      { id: 'glowfish', name: 'Świecące ryby', lvl: 110, dur: 6.8, xp: 3450, yield: { raw_glowfish: [1, 1] }, rare: { id: 'abyssal_pearl', chance: 0.05, n: 1 }, desc: 'Nocą zostawiają w wodzie smugę światła.' },
      { id: 'icefish', name: 'Lodowe ryby', lvl: 145, dur: 7.4, xp: 7300, yield: { raw_icefish: [1, 1] }, rare: { id: 'abyssal_pearl', chance: 0.07, n: 1 }, desc: 'Pływają pod lodem skutej zatoki.' },
      { id: 'lavafin', name: 'Żaropłetwy', lvl: 185, dur: 8.0, xp: 14200, yield: { raw_lavafin: [1, 1] }, rare: { id: 'ruby', chance: 0.08, n: 1 }, desc: 'Płetwy parzą niczym rozżarzony węgiel.' },
      { id: 'starfin', name: 'Gwiezdnopłetwy', lvl: 225, dur: 8.6, xp: 26500, yield: { raw_starfin: [1, 1] }, rare: { id: 'star_gem', chance: 0.05, n: 1 }, desc: 'Pojawiają się tylko w bezgwiezdne noce.' },
      { id: 'voidfish', name: 'Ryby pustki', lvl: 265, dur: 9.2, xp: 47000, yield: { raw_voidfish: [1, 1] }, rare: { id: 'void_shard', chance: 0.05, n: 1 }, desc: 'Ledwie widoczne w mrocznych głębinach.' }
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
    { id: 'heroes_feast', lvl: 33, dur: 5.2, xp: 130, out: { heroes_feast: 1 }, in: { raw_eel: 2, sunfruit: 1, tomato: 1, honey: 1 }, desc: 'Uczta, o której śpiewają bardowie.' },
    { id: 'berry_pie', lvl: 42, dur: 4.0, xp: 640, out: { berry_pie: 1 }, in: { frostberry: 2, wheat: 2, egg: 1 }, desc: 'Chłodny placek z mroźnych jagód.' },
    { id: 'grilled_pike', lvl: 48, dur: 4.2, xp: 800, out: { grilled_pike: 1 }, in: { raw_pike: 1, herb: 2, tomato: 1 }, desc: 'Chrupiący szczupak z ziołami.' },
    { id: 'peppered_sturgeon', lvl: 68, dur: 4.6, xp: 1450, out: { peppered_sturgeon: 1 }, in: { raw_sturgeon: 1, emberpepper: 1, herb: 1 }, desc: 'Jesiotr w ognistej papryce.' },
    { id: 'glowfish_curry', lvl: 92, dur: 5.0, xp: 2300, out: { glowfish_curry: 1 }, in: { raw_glowfish: 1, emberpepper: 2, moonflower: 1 }, desc: 'Świecące curry rozgrzewające dłonie.' },
    { id: 'frostberry_sorbet', lvl: 118, dur: 5.4, xp: 3400, out: { frostberry_sorbet: 1 }, in: { frostberry: 3, honey: 2, milk: 1 }, desc: 'Mroźny deser krzepiący na duchu.' },
    { id: 'icefish_plate', lvl: 150, dur: 5.8, xp: 4900, out: { icefish_plate: 1 }, in: { raw_icefish: 1, frostberry: 2, herb: 2 }, desc: 'Lodowa ryba podana na gorąco.' },
    { id: 'starlight_delight', lvl: 185, dur: 6.2, xp: 6900, out: { starlight_delight: 1 }, in: { raw_lavafin: 1, starfruit: 1, honey: 2 }, desc: 'Migoczące danie z żaropłetwa.' },
    { id: 'lavafin_steak', lvl: 215, dur: 6.6, xp: 8800, out: { lavafin_steak: 1 }, in: { raw_lavafin: 1, emberpepper: 2, milk: 1 }, desc: 'Stek, który piecze się sam od środka.' },
    { id: 'starfin_delight', lvl: 245, dur: 7.0, xp: 10700, out: { starfin_delight: 1 }, in: { raw_starfin: 1, starfruit: 2, voidbloom: 1 }, desc: 'Uczta z gwiezdnopłetwa.' },
    { id: 'void_banquet', lvl: 275, dur: 7.4, xp: 12900, out: { void_banquet: 1 }, in: { raw_voidfish: 1, voidbloom: 2, celestial_lotus: 1 }, desc: 'Ciemny bankiet o jasnej mocy.' },
    { id: 'celestial_feast', lvl: 295, dur: 7.8, xp: 14500, out: { celestial_feast: 1 }, in: { raw_voidfish: 2, celestial_lotus: 2, worldfruit: 1, honey: 2 }, desc: 'Uczta godna bogów.' }
  ];

  /* ---------- Smithing ---------- */
  const sm = (id, lvl, dur, xp, inC, desc, isGear) => ({ id, lvl, dur, xp, out: { [id]: 1 }, in: inC, desc, gear: isGear ? id : undefined });
  const SMITHING = [
    sm('copper_bar', 1, 2.2, 11, { copper_ore: 2, logs: 1 }, 'Wytop miedzi w piecu.'),
    sm('wood_club', 1, 2.4, 13, { logs: 3 }, 'Prosty oręż z twardego drewna.', true),
    sm('copper_sword', 3, 2.8, 26, { copper_bar: 2, logs: 1 }, 'Miecz z miedzianej sztaby.', true),
    sm('copper_armor', 4, 3.0, 32, { copper_bar: 3, logs: 1 }, 'Miedziane napleczniki.', true),
    sm('iron_bar', 8, 3.0, 26, { iron_ore: 2, coal: 1 }, 'Wytop żelaza.'),
    sm('iron_sword', 10, 3.4, 58, { iron_bar: 3, oak_log: 1 }, 'Żelazne ostrze.', true),
    sm('iron_armor', 12, 3.6, 72, { iron_bar: 4, oak_log: 1 }, 'Pełna żelazna zbroja.', true),
    sm('silver_bar', 18, 3.6, 48, { silver_ore: 2, coal: 1 }, 'Wytop srebra.'),
    sm('silver_ring', 19, 3.4, 92, { silver_bar: 2, crystal: 1 }, 'Pierścień z kryształowym oczkiem.', true),
    sm('silver_sword', 21, 3.8, 108, { silver_bar: 3, yew_log: 1 }, 'Srebrne ostrze.', true),
    sm('silver_armor', 23, 4.0, 122, { silver_bar: 4, yew_log: 1 }, 'Srebrna zbroja.', true),
    sm('runic_amulet', 27, 4.0, 155, { silver_bar: 2, crystal: 2, moonflower: 2 }, 'Amulet z runicznym rdzeniem.', true),
    sm('mithril_bar', 32, 4.2, 95, { mithril_ore: 2, coal: 1, crystal: 1 }, 'Wytop mithrilu.'),
    sm('mithril_sword', 34, 4.6, 210, { mithril_bar: 3, elder_log: 1 }, 'Mithrilowe ostrze.', true),
    sm('mithril_armor', 36, 4.8, 235, { mithril_bar: 4, elder_log: 1 }, 'Mithrilowa zbroja.', true),
    sm('obsidian_bar', 52, 4.6, 700, { obsidian_ore: 2, coal: 1 }, 'Wytop obsydianu w żarze pieca.'),
    sm('obsidian_sword', 56, 4.8, 820, { obsidian_bar: 3, ash_log: 1 }, 'Szkliste ostrze z obsydianu.', true),
    sm('obsidian_armor', 58, 5.0, 880, { obsidian_bar: 4, ash_log: 1 }, 'Ciemna płyta obsydianowa.', true),
    sm('obsidian_ring', 60, 4.8, 920, { obsidian_bar: 2, sapphire: 1 }, 'Pierścień z szafirowym oczkiem.', true),
    sm('adamant_bar', 78, 4.8, 1450, { adamant_ore: 2, coal: 1 }, 'Wytop adamantu.'),
    sm('adamant_sword', 82, 5.0, 1650, { adamant_bar: 3, ironwood_log: 1 }, 'Zielono lśniące ostrze.', true),
    sm('adamant_armor', 85, 5.2, 1750, { adamant_bar: 4, ironwood_log: 1 }, 'Zbroja z adamantu.', true),
    sm('frost_bar', 108, 5.0, 2350, { frost_crystal: 2, coal: 1 }, 'Wytop mroźnej sztaby.'),
    sm('frost_sword', 112, 5.2, 2550, { frost_bar: 3, frost_log: 1 }, 'Ostrze skute lodem.', true),
    sm('frost_armor', 115, 5.4, 2700, { frost_bar: 4, frost_log: 1 }, 'Mroźna zbroja.', true),
    sm('frost_pendant', 118, 5.2, 2820, { frost_bar: 2, sapphire: 2 }, 'Wisior z mroźnym blaskiem.', true),
    sm('ember_bar', 142, 5.4, 3500, { ember_ore: 2, coal: 1 }, 'Wytop żarowej sztaby.'),
    sm('ember_sword', 146, 5.6, 3850, { ember_bar: 3, ember_log: 1, ruby: 1 }, 'Miecz z żywego ognia.', true),
    sm('ember_armor', 149, 5.8, 4150, { ember_bar: 4, ember_log: 1 }, 'Żarowa zbroja.', true),
    sm('ember_heart', 152, 5.6, 4300, { ember_bar: 2, ruby: 2, dragon_heart: 1 }, 'Bijące serce z żaru.', true),
    sm('starmetal_bar', 180, 5.8, 5200, { starmetal_ore: 2, coal: 1 }, 'Wytop gwiezdnego metalu.'),
    sm('starmetal_sword', 185, 6.0, 5600, { starmetal_bar: 3, star_log: 1, star_gem: 1 }, 'Miecz z gwiazd zrodzony.', true),
    sm('starmetal_armor', 188, 6.2, 5800, { starmetal_bar: 4, star_log: 1 }, 'Gwiezdna zbroja.', true),
    sm('starmetal_amulet', 191, 6.0, 6000, { starmetal_bar: 2, star_gem: 2, star_dust: 2 }, 'Amulet z gwiezdnym pyłem.', true),
    sm('void_bar', 218, 6.2, 7200, { void_ore: 2, coal: 1 }, 'Wytop sztaby pustki.'),
    sm('void_blade', 225, 6.4, 7800, { void_bar: 3, void_log: 1, void_shard: 1 }, 'Ostrze tnące ciszę.', true),
    sm('void_armor', 228, 6.6, 8100, { void_bar: 4, void_log: 1 }, 'Zbroja spowita mrokiem.', true),
    sm('void_ring', 232, 6.4, 8400, { void_bar: 2, void_shard: 2, abyss_plate: 1 }, 'Pierścień z otchłani.', true),
    sm('celestial_bar', 258, 6.6, 9500, { celestial_ore: 2, coal: 1 }, 'Wytop niebiańskiej sztaby.'),
    sm('celestial_sword', 265, 6.8, 10100, { celestial_bar: 3, star_log: 1, star_gem: 2 }, 'Miecz pełen boskiego światła.', true),
    sm('celestial_armor', 268, 7.0, 10400, { celestial_bar: 4, star_log: 1 }, 'Zbroja z niebiańskiego metalu.', true),
    sm('celestial_amulet', 271, 6.8, 10600, { celestial_bar: 2, star_gem: 2, seraph_feather: 1 }, 'Amulet z piórem serafina.', true),
    sm('world_bar', 288, 7.0, 11500, { celestial_ore: 3, world_log: 1, star_gem: 1 }, 'Wytop sztaby Drzewa Świata.'),
    sm('world_sword', 292, 7.2, 12000, { world_bar: 3, world_log: 2, star_gem: 2 }, 'Miecz, o którym marzą bogowie.', true),
    sm('world_armor', 295, 7.4, 12300, { world_bar: 4, world_log: 1, titan_bone: 1 }, 'Zbroja ostatniego strażnika.', true),
    sm('world_sigil', 298, 7.2, 12600, { world_bar: 2, celestial_essence: 1, star_gem: 3 }, 'Pieczęć zamykająca krąg świata.', true),
    /* --- Kuźnia Tytanów: przedmioty do zadań i legendy z Cytadeli --- */
    sm('titan_alloy', 290, 7.0, 13500, { world_bar: 2, boss_core: 2, star_gem: 2 }, 'Stop Tytanów: rdzeń bossa i sztaba Drzewa Świata.'),
    sm('quest_titan_seal', 294, 7.4, 14500, { quest_boss_key: 2, ancient_sigil: 1, hydra_venom: 1, titan_alloy: 1 }, 'Wytwór do zadania: Pieczęć Tytana z kluczy Cytadeli, jadu hydry i prastarych znaków.'),
    sm('titan_slayer', 296, 8.0, 16000, { titan_alloy: 3, titan_heart: 2, star_gem: 3 }, 'Legendarny Zabójca Tytanów.', true),
    sm('titan_plate', 297, 8.0, 16000, { titan_alloy: 4, titan_bone: 3, boss_core: 3 }, 'Legendarna Płyta Tytana.', true),
    sm('titan_amulet', 298, 8.0, 16500, { astral_essence: 3, ancient_sigil: 2, star_gem: 4 }, 'Legendarny Amulet Tytana.', true),
    sm('quest_eternal_relic', 300, 8.2, 18000, { quest_titan_seal: 1, titan_heart: 1, astral_essence: 2, celestial_essence: 1 }, 'Wytwór do zadania: Relikwia Wieczności z Pieczęci Tytana i esencji niebios.'),
    sm('eternal_edge', 300, 8.5, 20000, { quest_eternal_relic: 1, titan_alloy: 4, astral_essence: 4 }, 'Legendarne Wieczne Ostrze.', true),
    sm('eternal_aegis', 300, 8.5, 20000, { quest_eternal_relic: 1, titan_alloy: 5, titan_heart: 3 }, 'Legendarna Tarcza Wieczności.', true),
    sm('eternal_ring', 300, 8.5, 20000, { quest_eternal_relic: 1, ancient_sigil: 3, celestial_essence: 2 }, 'Legendarny Pierścień Wieczności.', true)
  ];

  /* ---------- Brewing ---------- */
  const BREWING = [
    { id: 'herbal_tea', lvl: 1, dur: 2.4, xp: 13, out: { herbal_tea: 1 }, in: { herb: 2 }, desc: 'Napar dodający +20% XP na 3 min.' },
    { id: 'swift_tonic', lvl: 5, dur: 2.8, xp: 26, out: { swift_tonic: 1 }, in: { herb: 2, wheat: 1, honey: 1 }, desc: 'Eliksir +25% szybkości na 4 min.' },
    { id: 'ember_brew', lvl: 9, dur: 3.2, xp: 38, out: { ember_brew: 1 }, in: { tomato: 2, herb: 1, coal: 1 }, desc: 'Wywar +25% obrażeń na 3 min.' },
    { id: 'moon_elixir', lvl: 17, dur: 3.8, xp: 72, out: { moon_elixir: 1 }, in: { moonflower: 2, moonstone: 1, crystal: 1 }, desc: 'Eliksir +50% XP na 4 min.' },
    { id: 'sunsip', lvl: 26, dur: 4.4, xp: 115, out: { sunsip: 1 }, in: { sunfruit: 2, moonflower: 1, honey: 1 }, desc: 'Słoneczny łyk: +35% szybkości i +12% szczęścia.' },
    { id: 'frost_tonic', lvl: 48, dur: 4.4, xp: 760, out: { frost_tonic: 1 }, in: { frostberry: 2, herb: 2, crystal: 1 }, desc: 'Tonik: +40% szybkości i +15% szczęścia na 6 min.' },
    { id: 'battle_brew', lvl: 70, dur: 4.8, xp: 1450, out: { battle_brew: 1 }, in: { emberpepper: 1, tomato: 2, coal: 1 }, desc: 'Wywar: +40% obrażeń na 4 min.' },
    { id: 'scholar_elixir', lvl: 95, dur: 5.2, xp: 2350, out: { scholar_elixir: 1 }, in: { moonflower: 2, frostberry: 2, sapphire: 1 }, desc: 'Eliksir: +100% doświadczenia na 5 min.' },
    { id: 'titan_brew', lvl: 130, dur: 5.6, xp: 3800, out: { titan_brew: 1 }, in: { emberpepper: 2, moonflower: 2, crystal: 2 }, desc: 'Wywar: +60% obrażeń i +25% szybkości na 5 min.' },
    { id: 'starfire_tonic', lvl: 165, dur: 6.0, xp: 5400, out: { starfire_tonic: 1 }, in: { starfruit: 1, moonflower: 3, ruby: 1 }, desc: 'Tonik: +70% obrażeń i +20% szczęścia na 6 min.' },
    { id: 'void_elixir', lvl: 200, dur: 6.4, xp: 7500, out: { void_elixir: 1 }, in: { voidbloom: 1, frostberry: 3, abyssal_pearl: 1 }, desc: 'Eliksir: +120% XP i +30% szybkości na 7 min.' },
    { id: 'celestial_draught', lvl: 240, dur: 6.8, xp: 10100, out: { celestial_draught: 1 }, in: { celestial_lotus: 1, voidbloom: 2, star_dust: 2 }, desc: 'Napój: +90% obrażeń, +40% szybkości i +40% szczęścia.' },
    { id: 'world_elixir', lvl: 280, dur: 7.2, xp: 12900, out: { world_elixir: 1 }, in: { worldfruit: 1, celestial_lotus: 2, phoenix_feather: 1 }, desc: 'Eliksir: +150% XP, +80% obrażeń i +50% szybkości na 8 min.' }
  ];

  const RECIPES = { cooking: COOKING, smithing: SMITHING, brewing: BREWING };

  /* ---------- Farming ---------- */
  const SEEDS = [
    { id: 'wheat_seed', name: 'Pszenica', crop: 'wheat', lvl: 1, grow: 25, xp: 14, yield: { wheat: [2, 2] }, seedChance: 0.5, desc: 'Szybka pasza i ziarno na chleb.', price: 6 },
    { id: 'herb_seed', name: 'Zioła', crop: 'herb', lvl: 4, grow: 38, xp: 28, yield: { herb: [2, 2] }, seedChance: 0.48, desc: 'Do mikstur i przypraw.', price: 12 },
    { id: 'tomato_seed', name: 'Pomidory', crop: 'tomato', lvl: 9, grow: 52, xp: 60, yield: { tomato: [2, 2] }, seedChance: 0.46, desc: 'Do gulaszu i nie tylko.', price: 22 },
    { id: 'moonflower_seed', name: 'Księżycowy kwiat', crop: 'moonflower', lvl: 18, grow: 78, xp: 160, yield: { moonflower: [1, 2] }, seedChance: 0.46, desc: 'Kluczowy składnik eliksirów.', price: 50 },
    { id: 'sunfruit_seed', name: 'Słoneczny owoc', crop: 'sunfruit', lvl: 28, grow: 110, xp: 340, yield: { sunfruit: [1, 1] }, seedChance: 0.5, desc: 'Rzadki owoc do uczty i słonecznego łyku.', price: 110 },
    { id: 'frostberry_seed', name: 'Mroźna jagoda', crop: 'frostberry', lvl: 48, grow: 150, xp: 900, yield: { frostberry: [2, 3] }, seedChance: 0.46, desc: 'Owoc z chłodnych górskich zboczy.', price: 260 },
    { id: 'emberpepper_seed', name: 'Żarowa papryka', crop: 'emberpepper', lvl: 78, grow: 190, xp: 2100, yield: { emberpepper: [1, 2] }, seedChance: 0.44, desc: 'Rośnie w popiele wulkanicznym.', price: 600 },
    { id: 'starfruit_seed', name: 'Gwiezdny owoc', crop: 'starfruit', lvl: 112, grow: 240, xp: 4800, yield: { starfruit: [1, 2] }, seedChance: 0.42, desc: 'Dojrzewa tylko pod czystym niebem.', price: 1500 },
    { id: 'voidbloom_seed', name: 'Pustkowy kwiat', crop: 'voidbloom', lvl: 155, grow: 300, xp: 10500, yield: { voidbloom: [1, 2] }, seedChance: 0.4, desc: 'Kwitnie w całkowitej ciszy.', price: 3600 },
    { id: 'celestial_lotus_seed', name: 'Niebiański lotos', crop: 'celestial_lotus', lvl: 205, grow: 360, xp: 22000, yield: { celestial_lotus: [1, 1] }, seedChance: 0.42, desc: 'Płatki unoszą się nad ziemią.', price: 9000 },
    { id: 'worldfruit_seed', name: 'Owoc Drzewa Świata', crop: 'worldfruit', lvl: 260, grow: 430, xp: 45000, yield: { worldfruit: [1, 1] }, seedChance: 0.4, desc: 'Najrzadszy owoc w całych krainach.', price: 20000 }
  ];
  const SEED_BY_ID = Object.fromEntries(SEEDS.map(s => [s.id, s]));
  const PLOT_UNLOCK = [0, 4, 12, 25, 45, 75];

  /* ---------- Breeding ---------- */
  const BREED = [
    { id: 'chicken', name: 'Kury', lvl: 1, cycle: 16, feed: { wheat: 1 }, yield: { egg: [2, 2] }, bonus: { id: 'feather', chance: 0.5, n: 1 }, xp: 10, baseCost: 30, max: 8, sprite: 'chicken', desc: 'Dają jajka, a czasem pióro.' },
    { id: 'bees', name: 'Pszczoły', lvl: 4, cycle: 22, feed: { herb: 1 }, yield: { honey: [1, 1] }, bonus: null, xp: 20, baseCost: 140, max: 8, sprite: 'bees', desc: 'Pracowite pszczoły produkują miód.' },
    { id: 'sheep', name: 'Owce', lvl: 9, cycle: 28, feed: { wheat: 2 }, yield: { wool: [2, 2] }, bonus: null, xp: 34, baseCost: 420, max: 8, sprite: 'sheep', desc: 'Wełna na sprzedaż i rękodzieło.' },
    { id: 'cow', name: 'Krowy', lvl: 15, cycle: 36, feed: { wheat: 3 }, yield: { milk: [2, 2] }, bonus: null, xp: 58, baseCost: 1100, max: 8, sprite: 'cow', desc: 'Świeże mleko w każdym cyklu.' },
    { id: 'pig', name: 'Świnie', lvl: 28, cycle: 40, feed: { wheat: 4, tomato: 1 }, yield: { truffle: [1, 2] }, bonus: null, xp: 150, baseCost: 6000, max: 6, sprite: 'pig', desc: 'Wyszukują trufle w leśnej ściółce.' },
    { id: 'goose', name: 'Gęsi', lvl: 48, cycle: 48, feed: { wheat: 5, herb: 2 }, yield: { goose_down: [1, 2] }, bonus: { id: 'feather', chance: 0.6, n: 1 }, xp: 420, baseCost: 30000, max: 6, sprite: 'goose', desc: 'Miękki puch i gęganie o świcie.' },
    { id: 'frost_yak', name: 'Mroźne juki', lvl: 85, cycle: 58, feed: { wheat: 8, frostberry: 2 }, yield: { frost_wool: [1, 2] }, bonus: null, xp: 1500, baseCost: 150000, max: 5, sprite: 'yak', desc: 'Górscy olbrzymi dają lodową wełnę.' },
    { id: 'phoenix', name: 'Feniksy', lvl: 140, cycle: 70, feed: { emberpepper: 2, sunfruit: 2 }, yield: { phoenix_feather: [1, 1] }, bonus: { id: 'ember_shard', chance: 0.35, n: 1 }, xp: 5200, baseCost: 800000, max: 5, sprite: 'phoenix', desc: 'Odradzają się w ogniu, zostawiając płonące pióra.' },
    { id: 'crystal_drake', name: 'Kryształowe smoki', lvl: 200, cycle: 85, feed: { starfruit: 2, moonflower: 4 }, yield: { drake_crystal: [1, 1] }, bonus: { id: 'star_dust', chance: 0.25, n: 1 }, xp: 18000, baseCost: 4000000, max: 5, sprite: 'drake', desc: 'Młode smoki, których łuski krystalizują w klejnoty.' }
  ];
  const BREED_BY_ID = Object.fromEntries(BREED.map(b => [b.id, b]));

  /* ---------- Combat zones & enemies (poziom 1–300) ---------- */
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
      { id: 'bog', name: 'Bagienny Topielec', lvl: 18, req: 18, hp: 520, atk: 24, def: 8, interval: 2.0, xp: 300, gold: [80, 116], sprite: 'slime', tint: 'bog', scale: 2, loot: [{ id: 'swamp_moss', chance: 0.6, n: [1, 2] }, { id: 'spectral_essence', chance: 0.3, n: [1, 1] }, { id: 'card_bog', chance: 0.03, n: [1, 1] }] },
      { id: 'zombie', name: 'Bagiennik', lvl: 22, req: 21, hp: 760, atk: 28, def: 12, interval: 2.1, xp: 430, gold: [110, 160], sprite: 'zombie', scale: 2, loot: [{ id: 'swamp_moss', chance: 0.6, n: [1, 2] }, { id: 'shadow_cloth', chance: 0.25, n: [1, 1] }, { id: 'bone', chance: 0.2, n: [1, 1] }, { id: 'card_zombie', chance: 0.03, n: [1, 1] }] },
      { id: 'witch', name: 'Wiedźma z Trzęsawisk', lvl: 27, req: 25, hp: 1200, atk: 34, def: 16, interval: 1.9, xp: 760, gold: [220, 300], sprite: 'witch', scale: 2, boss: true, loot: [{ id: 'witch_charm', chance: 0.55, n: [1, 1] }, { id: 'spectral_essence', chance: 0.7, n: [1, 2] }, { id: 'moonstone', chance: 0.25, n: [1, 1] }, { id: 'card_witch', chance: 0.07, n: [1, 1] }] }
    ]},
    { id: 'ruins', name: 'Ruiny Eldoru', req: 32, icon: 'shield', scene: 'combat_ruins', desc: 'Ostatnie bastiony upadłego królestwa. Tu czai się popiół i ogień.', enemies: [
      { id: 'skeleton', name: 'Szkielet Strażnik', lvl: 32, req: 32, hp: 1700, atk: 44, def: 22, interval: 1.8, xp: 1100, gold: [300, 400], sprite: 'skeleton', scale: 2, loot: [{ id: 'bone', chance: 0.7, n: [1, 2] }, { id: 'ancient_coin', chance: 0.35, n: [1, 2] }, { id: 'card_skeleton', chance: 0.03, n: [1, 1] }] },
      { id: 'knight', name: 'Upiorny Rycerz', lvl: 37, req: 36, hp: 2500, atk: 52, def: 30, interval: 2.0, xp: 1700, gold: [430, 580], sprite: 'knight', scale: 2, loot: [{ id: 'shadow_cloth', chance: 0.6, n: [1, 2] }, { id: 'ancient_coin', chance: 0.45, n: [1, 2] }, { id: 'card_knight', chance: 0.035, n: [1, 1] }] },
      { id: 'dragon', name: 'Smok Popiołów', lvl: 43, req: 40, hp: 3800, atk: 64, def: 38, interval: 2.2, xp: 3100, gold: [850, 1200], sprite: 'dragon', scale: 3, boss: true, loot: [{ id: 'dragon_scale', chance: 0.8, n: [1, 2] }, { id: 'dragon_heart', chance: 0.5, n: [1, 1] }, { id: 'ancient_relic', chance: 0.55, n: [1, 1] }, { id: 'card_dragon', chance: 0.08, n: [1, 1] }] }
    ]},
    { id: 'frost_ridge', name: 'Mroźna Grań', req: 48, icon: 'shield', scene: 'combat_frost', desc: 'Wichry szlifują tu lód w ostrza, a ślady łap nikną pod śniegiem.', enemies: [
      { id: 'ice_wolf', name: 'Mroźny Wilk', lvl: 48, req: 48, hp: 720, atk: 95, def: 28, interval: 1.7, xp: 2200, gold: [260, 380], sprite: 'boar', tint: 'frost', scale: 2, loot: [{ id: 'frost_pelt', chance: 0.55, n: [1, 2] }, { id: 'bone', chance: 0.2, n: [1, 1] }, { id: 'card_ice_wolf', chance: 0.03, n: [1, 1] }] },
      { id: 'frost_golem', name: 'Szronowy Golem', lvl: 54, req: 52, hp: 1100, atk: 115, def: 38, interval: 2.3, xp: 3200, gold: [420, 600], sprite: 'golem', tint: 'frost', scale: 2, loot: [{ id: 'ice_core', chance: 0.35, n: [1, 1] }, { id: 'golem_core', chance: 0.5, n: [1, 1] }, { id: 'crystal', chance: 0.2, n: [1, 1] }, { id: 'card_frost_golem', chance: 0.03, n: [1, 1] }] },
      { id: 'ice_wyrm', name: 'Lodowy Żmij', lvl: 60, req: 56, hp: 1900, atk: 140, def: 48, interval: 2.0, xp: 5200, gold: [950, 1400], sprite: 'dragon', tint: 'frost', scale: 2, boss: true, loot: [{ id: 'frozen_tear', chance: 0.35, n: [1, 1] }, { id: 'ice_core', chance: 0.8, n: [1, 2] }, { id: 'frost_pelt', chance: 0.7, n: [1, 2] }, { id: 'card_ice_wyrm', chance: 0.07, n: [1, 1] }] }
    ]},
    { id: 'ashen_ridge', name: 'Spopielone Urwiska', req: 66, icon: 'bolt', scene: 'combat_ruins', desc: 'Żar popiołu przeżera kamień, a z wąwozów bucha suchy wiatr.', enemies: [
      { id: 'ash_stalker', name: 'Popielny Tropiciel', lvl: 66, req: 66, hp: 1500, atk: 165, def: 55, interval: 1.8, xp: 3800, gold: [700, 1000], sprite: 'boar', tint: 'ember', scale: 2, loot: [{ id: 'ember_shard', chance: 0.45, n: [1, 2] }, { id: 'boar_tusk', chance: 0.5, n: [1, 2] }, { id: 'bone', chance: 0.2, n: [1, 1] }, { id: 'card_ash_stalker', chance: 0.03, n: [1, 1] }] },
      { id: 'magma_golem', name: 'Magmowy Golem', lvl: 73, req: 70, hp: 2200, atk: 185, def: 68, interval: 2.4, xp: 5200, gold: [1100, 1600], sprite: 'golem', tint: 'ember', scale: 2, loot: [{ id: 'magma_ember', chance: 0.35, n: [1, 1] }, { id: 'inferno_cinder', chance: 0.18, n: [1, 1] }, { id: 'golem_core', chance: 0.5, n: [1, 1] }, { id: 'card_magma_golem', chance: 0.03, n: [1, 1] }] },
      { id: 'ash_drake', name: 'Popielny Smok', lvl: 80, req: 75, hp: 3800, atk: 220, def: 85, interval: 2.2, xp: 9000, gold: [2600, 3800], sprite: 'dragon', tint: 'ember', scale: 2, boss: true, loot: [{ id: 'dragon_scale', chance: 0.8, n: [1, 2] }, { id: 'inferno_cinder', chance: 0.5, n: [1, 1] }, { id: 'magma_ember', chance: 0.7, n: [1, 2] }, { id: 'card_ash_drake', chance: 0.07, n: [1, 1] }] }
    ]},
    { id: 'frost_cathedral', name: 'Mroźna Katedra', req: 88, icon: 'flask', scene: 'combat_frost', desc: 'Lodowe sklepienia rozbrzmiewają echem zamarzniętych modlitw.', enemies: [
      { id: 'frost_wraith', name: 'Mroźna Zjawa', lvl: 88, req: 88, hp: 2300, atk: 255, def: 100, interval: 1.7, xp: 6500, gold: [1800, 2600], sprite: 'witch', tint: 'frost', scale: 2, loot: [{ id: 'spectral_essence', chance: 0.6, n: [1, 2] }, { id: 'ice_core', chance: 0.4, n: [1, 1] }, { id: 'shadow_cloth', chance: 0.3, n: [1, 1] }, { id: 'card_frost_wraith', chance: 0.03, n: [1, 1] }] },
      { id: 'rime_knight', name: 'Rycerz Szronu', lvl: 96, req: 93, hp: 3100, atk: 300, def: 125, interval: 2.0, xp: 9000, gold: [2800, 3900], sprite: 'knight', tint: 'frost', scale: 2, loot: [{ id: 'shadow_cloth', chance: 0.5, n: [1, 2] }, { id: 'frozen_tear', chance: 0.25, n: [1, 1] }, { id: 'ice_core', chance: 0.4, n: [1, 1] }, { id: 'card_rime_knight', chance: 0.03, n: [1, 1] }] },
      { id: 'frost_queen', name: 'Królowa Lodu', lvl: 105, req: 99, hp: 5200, atk: 350, def: 150, interval: 1.9, xp: 15000, gold: [6500, 9000], sprite: 'witch', tint: 'frost', scale: 2, boss: true, loot: [{ id: 'frozen_tear', chance: 0.55, n: [1, 2] }, { id: 'ice_core', chance: 0.9, n: [1, 2] }, { id: 'sapphire', chance: 0.3, n: [1, 1] }, { id: 'card_frost_queen', chance: 0.08, n: [1, 1] }] }
    ]},
    { id: 'frozen_waste', name: 'Lodowe Pustkowia', req: 112, icon: 'shield', scene: 'combat_frost', desc: 'Bezkresna biel pod bezlitosnym niebem. Tylko najsilniejsi tu przetrwają.', enemies: [
      { id: 'ice_golem', name: 'Lodowy Kolos', lvl: 112, req: 112, hp: 3500, atk: 390, def: 175, interval: 2.3, xp: 10500, gold: [3600, 5000], sprite: 'golem', tint: 'frost', scale: 2, loot: [{ id: 'ice_core', chance: 0.6, n: [1, 2] }, { id: 'frost_crystal', chance: 0.35, n: [1, 1] }, { id: 'frozen_tear', chance: 0.15, n: [1, 1] }, { id: 'card_ice_golem', chance: 0.03, n: [1, 1] }] },
      { id: 'snow_dragon', name: 'Szronowy Smok', lvl: 122, req: 118, hp: 4600, atk: 440, def: 200, interval: 2.2, xp: 14000, gold: [5200, 7200], sprite: 'dragon', tint: 'frost', scale: 2, loot: [{ id: 'frost_pelt', chance: 0.7, n: [1, 2] }, { id: 'frozen_tear', chance: 0.35, n: [1, 1] }, { id: 'ice_core', chance: 0.6, n: [1, 2] }, { id: 'card_snow_dragon', chance: 0.035, n: [1, 1] }] },
      { id: 'frost_titan', name: 'Tytan Lodu', lvl: 132, req: 126, hp: 8000, atk: 540, def: 240, interval: 2.3, xp: 23000, gold: [11000, 15000], sprite: 'golem', tint: 'frost', scale: 2.4, boss: true, loot: [{ id: 'frozen_tear', chance: 0.8, n: [1, 2] }, { id: 'ice_core', chance: 0.8, n: [1, 2] }, { id: 'frost_crystal', chance: 0.6, n: [1, 2] }, { id: 'card_frost_titan', chance: 0.08, n: [1, 1] }] }
    ]},
    { id: 'ember_keep', name: 'Żarowa Twierdza', req: 140, icon: 'bolt', scene: 'combat_ember', desc: 'Twierdza wykuta w lawie. Każdy oddech parzy płuca, a mury płoną od środka.', enemies: [
      { id: 'ember_imp', name: 'Żarowy Chochlik', lvl: 140, req: 140, hp: 4800, atk: 570, def: 260, interval: 1.6, xp: 16000, gold: [7000, 9500], sprite: 'goblin', tint: 'ember', scale: 2, loot: [{ id: 'ember_shard', chance: 0.6, n: [1, 2] }, { id: 'magma_ember', chance: 0.35, n: [1, 1] }, { id: 'coal', chance: 0.3, n: [1, 2] }, { id: 'card_ember_imp', chance: 0.03, n: [1, 1] }] },
      { id: 'lava_knight', name: 'Rycerz Lawy', lvl: 152, req: 146, hp: 6500, atk: 650, def: 300, interval: 2.0, xp: 22000, gold: [11000, 15000], sprite: 'knight', tint: 'ember', scale: 2, loot: [{ id: 'magma_ember', chance: 0.5, n: [1, 2] }, { id: 'inferno_cinder', chance: 0.3, n: [1, 1] }, { id: 'shadow_cloth', chance: 0.2, n: [1, 1] }, { id: 'card_lava_knight', chance: 0.03, n: [1, 1] }] },
      { id: 'ember_titan', name: 'Władca Żaru', lvl: 165, req: 158, hp: 10500, atk: 780, def: 350, interval: 2.2, xp: 34000, gold: [24000, 33000], sprite: 'dragon', tint: 'ember', scale: 2, boss: true, loot: [{ id: 'infernal_core', chance: 0.45, n: [1, 1] }, { id: 'inferno_cinder', chance: 0.8, n: [1, 2] }, { id: 'magma_ember', chance: 0.7, n: [1, 2] }, { id: 'dragon_heart', chance: 0.5, n: [1, 1] }, { id: 'card_ember_titan', chance: 0.08, n: [1, 1] }] }
    ]},
    { id: 'star_rift', name: 'Gwiezdne Wyłomy', req: 170, icon: 'spark', scene: 'combat_star', desc: 'Fragmenty nieba spadają tu na ziemię, a powietrze drży od gwiezdnego pyłu.', enemies: [
      { id: 'star_stalker', name: 'Gwiezdny Skrytobójca', lvl: 170, req: 170, hp: 7000, atk: 800, def: 400, interval: 1.5, xp: 22000, gold: [18000, 25000], sprite: 'rat', tint: 'star', scale: 2, loot: [{ id: 'star_dust', chance: 0.35, n: [1, 1] }, { id: 'shadow_silk', chance: 0.4, n: [1, 1] }, { id: 'moonstone', chance: 0.3, n: [1, 2] }, { id: 'card_star_stalker', chance: 0.03, n: [1, 1] }] },
      { id: 'starmetal_golem', name: 'Gwiezdny Kolos', lvl: 182, req: 176, hp: 9000, atk: 900, def: 460, interval: 2.4, xp: 30000, gold: [26000, 36000], sprite: 'golem', tint: 'star', scale: 2, loot: [{ id: 'star_dust', chance: 0.5, n: [1, 1] }, { id: 'starmetal_ore', chance: 0.4, n: [1, 2] }, { id: 'star_gem', chance: 0.15, n: [1, 1] }, { id: 'card_starmetal_golem', chance: 0.03, n: [1, 1] }] },
      { id: 'star_serpent', name: 'Smok Gwiazd', lvl: 195, req: 188, hp: 15500, atk: 1080, def: 510, interval: 2.2, xp: 48000, gold: [55000, 75000], sprite: 'dragon', tint: 'star', scale: 2, boss: true, loot: [{ id: 'star_dust', chance: 0.8, n: [1, 2] }, { id: 'star_gem', chance: 0.5, n: [1, 2] }, { id: 'starmetal_ore', chance: 0.8, n: [2, 3] }, { id: 'card_star_serpent', chance: 0.08, n: [1, 1] }] }
    ]},
    { id: 'void_deeps', name: 'Pustkowe Głębiny', req: 200, icon: 'flask', scene: 'combat_void', desc: 'Światło gasnie na progu tej krainy. W mroku pełzną istoty, których nie powinno widzieć żadne oko.', enemies: [
      { id: 'void_crawler', name: 'Pustkowy Pełzacz', lvl: 200, req: 200, hp: 9000, atk: 900, def: 560, interval: 1.5, xp: 30000, gold: [30000, 42000], sprite: 'rat', tint: 'void', scale: 2.1, loot: [{ id: 'shadow_silk', chance: 0.5, n: [1, 2] }, { id: 'abyss_plate', chance: 0.2, n: [1, 1] }, { id: 'void_shard', chance: 0.1, n: [1, 1] }, { id: 'card_void_crawler', chance: 0.03, n: [1, 1] }] },
      { id: 'abyss_witch', name: 'Wiedźma Otchłani', lvl: 212, req: 206, hp: 12000, atk: 1040, def: 620, interval: 1.8, xp: 40000, gold: [42000, 58000], sprite: 'witch', tint: 'void', scale: 2, loot: [{ id: 'abyss_plate', chance: 0.4, n: [1, 1] }, { id: 'shadow_silk', chance: 0.6, n: [1, 2] }, { id: 'void_shard', chance: 0.18, n: [1, 1] }, { id: 'spectral_essence', chance: 0.5, n: [1, 2] }, { id: 'card_abyss_witch', chance: 0.03, n: [1, 1] }] },
      { id: 'void_titan', name: 'Strażnik Pustki', lvl: 225, req: 216, hp: 21000, atk: 1200, def: 700, interval: 2.3, xp: 60000, gold: [85000, 115000], sprite: 'golem', tint: 'void', scale: 2.5, boss: true, loot: [{ id: 'void_heart', chance: 0.35, n: [1, 1] }, { id: 'abyss_plate', chance: 0.7, n: [1, 2] }, { id: 'void_shard', chance: 0.4, n: [1, 2] }, { id: 'card_void_titan', chance: 0.08, n: [1, 1] }] }
    ]},
    { id: 'lost_sanctuary', name: 'Zapomniane Sanktuarium', req: 230, icon: 'scroll', scene: 'combat_void', desc: 'Zapomniana świątynia zawieszona między cieniem a gwiazdami. Strzegą jej wieczni wartownicy.', enemies: [
      { id: 'lost_sentinel', name: 'Zagubiony Strażnik', lvl: 230, req: 230, hp: 11500, atk: 1050, def: 700, interval: 1.9, xp: 36000, gold: [50000, 68000], sprite: 'knight', tint: 'shadow', scale: 2, loot: [{ id: 'shadow_silk', chance: 0.6, n: [1, 2] }, { id: 'abyss_plate', chance: 0.3, n: [1, 1] }, { id: 'ancient_relic', chance: 0.4, n: [1, 1] }, { id: 'card_lost_sentinel', chance: 0.03, n: [1, 1] }] },
      { id: 'night_wyrm', name: 'Nocny Żmij', lvl: 242, req: 236, hp: 14500, atk: 1200, def: 760, interval: 2.1, xp: 48000, gold: [65000, 90000], sprite: 'dragon', tint: 'void', scale: 2, loot: [{ id: 'abyss_plate', chance: 0.5, n: [1, 2] }, { id: 'void_heart', chance: 0.2, n: [1, 1] }, { id: 'star_dust', chance: 0.3, n: [1, 1] }, { id: 'card_night_wyrm', chance: 0.035, n: [1, 1] }] },
      { id: 'eclipse_lord', name: 'Władca Zaćmienia', lvl: 255, req: 248, hp: 27000, atk: 1350, def: 860, interval: 2.1, xp: 78000, gold: [120000, 160000], sprite: 'knight', tint: 'void', scale: 2.4, boss: true, loot: [{ id: 'void_heart', chance: 0.6, n: [1, 2] }, { id: 'abyss_plate', chance: 0.8, n: [1, 2] }, { id: 'star_dust', chance: 0.7, n: [1, 2] }, { id: 'card_eclipse_lord', chance: 0.08, n: [1, 1] }] }
    ]},
    { id: 'divine_gate', name: 'Boskie Podwoje', req: 260, icon: 'spark', scene: 'combat_celestial', desc: 'Złote schody wznoszą się ponad chmury, a każdy krok rozświetla mrok.', enemies: [
      { id: 'seraph_scout', name: 'Zwiastun Światła', lvl: 260, req: 260, hp: 14000, atk: 1500, def: 1000, interval: 1.8, xp: 50000, gold: [90000, 120000], sprite: 'knight', tint: 'celestial', scale: 2, loot: [{ id: 'seraph_feather', chance: 0.28, n: [1, 1] }, { id: 'star_dust', chance: 0.5, n: [1, 2] }, { id: 'phoenix_feather', chance: 0.2, n: [1, 1] }, { id: 'card_seraph_scout', chance: 0.03, n: [1, 1] }] },
      { id: 'solar_golem', name: 'Słoneczny Kolos', lvl: 270, req: 266, hp: 18000, atk: 1650, def: 1100, interval: 2.3, xp: 62000, gold: [110000, 150000], sprite: 'golem', tint: 'celestial', scale: 2.2, loot: [{ id: 'seraph_feather', chance: 0.45, n: [1, 1] }, { id: 'celestial_essence', chance: 0.15, n: [1, 1] }, { id: 'star_gem', chance: 0.35, n: [1, 1] }, { id: 'card_solar_golem', chance: 0.03, n: [1, 1] }] },
      { id: 'archon', name: 'Arcybłogosławiony', lvl: 280, req: 273, hp: 34000, atk: 1800, def: 1250, interval: 2.2, xp: 95000, gold: [200000, 280000], sprite: 'dragon', tint: 'celestial', scale: 2, boss: true, loot: [{ id: 'celestial_essence', chance: 0.5, n: [1, 2] }, { id: 'seraph_feather', chance: 0.8, n: [1, 2] }, { id: 'star_gem', chance: 0.6, n: [1, 2] }, { id: 'card_archon', chance: 0.08, n: [1, 1] }] }
    ]},
    { id: 'world_heart', name: 'Serce Drzewa Świata', req: 285, icon: 'trophy', scene: 'combat_world', desc: 'Korzenie splatają się wokół pierwszego pędu świata. Tu kończy się każda wędrówka.', enemies: [
      { id: 'world_guardian', name: 'Strażnik Korzeni', lvl: 285, req: 285, hp: 17000, atk: 1650, def: 1300, interval: 2.2, xp: 52000, gold: [130000, 180000], sprite: 'golem', tint: 'verdant', scale: 2.2, loot: [{ id: 'titan_bone', chance: 0.22, n: [1, 1] }, { id: 'star_dust', chance: 0.5, n: [1, 2] }, { id: 'star_gem', chance: 0.3, n: [1, 1] }, { id: 'card_world_guardian', chance: 0.03, n: [1, 1] }] },
      { id: 'chaos_herald', name: 'Zwiastun Chaosu', lvl: 292, req: 290, hp: 23000, atk: 1850, def: 1450, interval: 1.9, xp: 62000, gold: [180000, 240000], sprite: 'witch', tint: 'shadow', scale: 2, loot: [{ id: 'chaos_essence', chance: 0.22, n: [1, 1] }, { id: 'void_heart', chance: 0.4, n: [1, 1] }, { id: 'reaper_sigil', chance: 0.12, n: [1, 1] }, { id: 'card_chaos_herald', chance: 0.035, n: [1, 1] }] },
      { id: 'eternal_guardian', name: 'Wieczny Strażnik', lvl: 300, req: 295, hp: 45000, atk: 2000, def: 1650, interval: 2.1, xp: 105000, gold: [450000, 650000], sprite: 'dragon', tint: 'celestial', scale: 2, boss: true, loot: [{ id: 'eternal_crown', chance: 0.08, n: [1, 1] }, { id: 'chaos_essence', chance: 0.5, n: [1, 2] }, { id: 'titan_bone', chance: 0.6, n: [1, 2] }, { id: 'celestial_essence', chance: 0.5, n: [1, 2] }, { id: 'card_eternal_guardian', chance: 0.08, n: [1, 1] }] }
    ]},
    { id: 'titan_citadel', name: 'Cytadela Tytanów', req: 290, icon: 'trophy', scene: 'combat_world', desc: 'Strefa bossów: komnaty tytanów pełne materiałów do zadań i legendarnych kuźni. Każdy boss zostawia klucz Cytadeli, rdzenie i odłamki legendy.', bossZone: true, enemies: [
      { id: 'citadel_hydra', name: 'Hydra Cytadeli', lvl: 295, req: 290, hp: 32000, atk: 1900, def: 1550, interval: 2.2, xp: 90000, gold: [320000, 480000], sprite: 'dragon', tint: 'verdant', scale: 2.3, boss: true, loot: [{ id: 'hydra_venom', chance: 0.85, n: [1, 2] }, { id: 'quest_boss_key', chance: 0.8, n: [1, 2] }, { id: 'boss_core', chance: 0.55, n: [1, 2] }, { id: 'astral_essence', chance: 0.35, n: [1, 1] }, { id: 'card_citadel_hydra', chance: 0.08, n: [1, 1] }] },
      { id: 'primordial_colossus', name: 'Kolos Pierwotny', lvl: 298, req: 294, hp: 42000, atk: 2050, def: 1700, interval: 2.4, xp: 110000, gold: [420000, 620000], sprite: 'golem', tint: 'star', scale: 2.5, boss: true, loot: [{ id: 'titan_heart', chance: 0.6, n: [1, 1] }, { id: 'titan_bone', chance: 0.75, n: [1, 2] }, { id: 'quest_boss_key', chance: 0.8, n: [1, 2] }, { id: 'ancient_sigil', chance: 0.4, n: [1, 1] }, { id: 'legendary_shard', chance: 0.25, n: [1, 1] }, { id: 'card_primordial_colossus', chance: 0.08, n: [1, 1] }] },
      { id: 'eternal_titan', name: 'Wieczny Tytan', lvl: 300, req: 298, hp: 60000, atk: 2200, def: 1850, interval: 2.1, xp: 150000, gold: [650000, 900000], sprite: 'knight', tint: 'void', scale: 2.6, boss: true, loot: [{ id: 'titan_heart', chance: 0.85, n: [1, 2] }, { id: 'astral_essence', chance: 0.7, n: [1, 2] }, { id: 'legendary_shard', chance: 0.5, n: [1, 1] }, { id: 'ancient_sigil', chance: 0.55, n: [1, 1] }, { id: 'quest_boss_key', chance: 0.9, n: [1, 2] }, { id: 'world_bar', chance: 0.3, n: [1, 1] }, { id: 'card_eternal_titan', chance: 0.1, n: [1, 1] }] }
    ]},
  ];
  const ENEMY_BY_ID = {};
  const ZONE_BY_ENEMY = {};
  const CARD_COLORS = {
    slime: ['#6ecb6a', '#2f7a4d', '#b9f59a'], boar: ['#a87450', '#6a452c', '#e0b68a'], goblin: ['#8fce7a', '#3f7a4a', '#c9f0a8'],
    rat: ['#9b8d99', '#5c5263', '#d5cbd8'], golem: ['#a9825e', '#6b4c38', '#f2c46b'], golem_king: ['#f2c46b', '#9c5a2a', '#fff0b0'],
    bog: ['#7c5ad6', '#3a2b78', '#c0a6ff'], zombie: ['#6a9a83', '#355a4c', '#a9d6b8'], witch: ['#9b6ad6', '#4a2f7a', '#e0b6ff'],
    skeleton: ['#e8e0d0', '#938875', '#ffffff'], knight: ['#7d6fa8', '#3f3668', '#c9bfff'], dragon: ['#ff8a5a', '#9c3d32', '#ffd27a']
  };
  const CARD_TINTS = {
    frost: ['#8fd0f2', '#3f6f9c', '#e6f8ff'], ember: ['#ff9a5a', '#9a3a22', '#ffe0b0'], shadow: ['#8f80b8', '#3a2f5a', '#e0d2ff'],
    star: ['#b9b4ff', '#4a44a0', '#f1f0ff'], void: ['#9a7ae0', '#2a1f48', '#e6d9ff'], celestial: ['#ffe08a', '#a87a2a', '#fffbe0'],
    verdant: ['#8fe08a', '#2f6a45', '#ecffdc']
  };
  ZONES.forEach((z, zi) => z.enemies.forEach(e => {
    e.zone = zi;
    ENEMY_BY_ID[e.id] = e;
    ZONE_BY_ENEMY[e.id] = zi;
    const col = CARD_TINTS[e.tint] || CARD_COLORS[e.id] || CARD_COLORS[e.id.split('_')[0]] || ['#a98bf0', '#5c4bab', '#e0d2ff'];
    item('card_' + e.id, {
      name: 'Karta: ' + e.name, icon: 'card', colors: [col[2], col[1], col[0], col[2]], cat: 'card',
      sell: e.boss ? Math.max(60, Math.round(e.lvl * 4)) : Math.max(30, Math.round(e.lvl * 2)),
      rarity: 'epic', desc: 'Kolekcjonerska karta potwora. Rzadki łup z ' + e.name + '.'
    });
  }));

  /* ---------- Quests (łańcuch do poziomu 300) ---------- */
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
    { id: 'q15', title: 'Legenda Krain', desc: 'Twoje imię niesie się po całym królestwie. Osiągnij poziom 20 walki i stań się legendą.', goal: { type: 'skill', key: 'combat', target: 20, label: 'Poziom walki' }, reward: { gold: 300, sparks: 5, items: { moon_elixir: 2 }, xp: { combat: 400 }, title: 'Legenda Krain' } },
    { id: 'q16', title: 'Ruda z głębin', desc: 'Nowe złoża czekają głębiej. Wydobądź zapas żelaza na porządne wyposażenie.', goal: { type: 'obtained', key: 'iron_ore', target: 20, label: 'Ruda żelaza' }, reward: { gold: 220, sparks: 3, items: { swift_tonic: 2 }, xp: { mining: 220 } } },
    { id: 'q17', title: 'Stalowy rynsztunek', desc: 'Wykuj żelazny miecz i pokaż, że kuźnia nie jest ci obca.', goal: { type: 'crafted', key: 'iron_sword', target: 1, label: 'Żelazny miecz' }, reward: { gold: 260, sparks: 3, items: { iron_bar: 4 }, xp: { smithing: 260, combat: 150 } } },
    { id: 'q18', title: 'Ziołowa apteka', desc: 'Uwarz dwa eliksiry księżyca — przydadzą się w dalszej drodze.', goal: { type: 'crafted', key: 'moon_elixir', target: 2, label: 'Eliksir księżyca' }, reward: { gold: 300, sparks: 3, items: { moonflower_seed: 3 }, xp: { brewing: 300 } } },
    { id: 'q19', title: 'Stado rośnie', desc: 'Zagroda tętni życiem. Odbierz łącznie 40 płodów od zwierząt.', goal: { type: 'breedCollected', target: 40, label: 'Odebrane płody' }, reward: { gold: 340, sparks: 3, items: { wheat: 20 }, xp: { breeding: 260 } } },
    { id: 'q20', title: 'Górnik z prawdziwego zdarzenia', desc: 'Osiągnij poziom 20 górnictwa, aby dostać się do żył mithrilu.', goal: { type: 'skill', key: 'mining', target: 20, label: 'Poziom górnictwa' }, reward: { gold: 400, sparks: 4, items: { mithril_ore: 4 }, xp: { mining: 400 } } },
    { id: 'q21', title: 'Polowanie na bagnach', desc: 'Bagna Westchnień pełne są stworzeń. Pokonaj łącznie 40 potworów.', goal: { type: 'kills', target: 40, label: 'Pokonane potwory' }, reward: { gold: 420, sparks: 4, items: { eel_skewer: 3 }, xp: { combat: 420 } } },
    { id: 'q22', title: 'Zdobywca Bagien', desc: 'Twoja odwaga sięga trzcin. Osiągnij poziom 25 walki.', goal: { type: 'skill', key: 'combat', target: 25, label: 'Poziom walki' }, reward: { gold: 500, sparks: 4, items: { moon_elixir: 2 }, xp: { combat: 600 }, title: 'Pogromca Bagien' } },
    { id: 'q23', title: 'Rzemieślnik z krwi i kości', desc: 'Mithrilowa zbroja to dzieło prawdziwego mistrza. Wykuj jedną.', goal: { type: 'crafted', key: 'mithril_armor', target: 1, label: 'Mithrilowa zbroja' }, reward: { gold: 560, sparks: 4, items: { silver_bar: 5 }, xp: { smithing: 600 } } },
    { id: 'q24', title: 'Rolnik z wyboru', desc: 'Zbierz łącznie 40 plonów z pól uprawnych.', goal: { type: 'harvests', target: 40, label: 'Zebrane plony' }, reward: { gold: 600, sparks: 4, items: { sunfruit_seed: 3 }, xp: { farming: 600 } } },
    { id: 'q25', title: 'Kowal z prawdziwego zdarzenia', desc: 'Osiągnij poziom 35 kowalstwa i sięgnij po mithril.', goal: { type: 'skill', key: 'smithing', target: 35, label: 'Poziom kowalstwa' }, reward: { gold: 700, sparks: 5, items: { mithril_ore: 5 }, xp: { smithing: 900 } } },
    { id: 'q26', title: 'Kuchnia na poziomie', desc: 'Przyrządź trzy uczty bohaterów. Piec i patelnia nie znają litości.', goal: { type: 'crafted', key: 'heroes_feast', target: 3, label: 'Uczta bohaterów' }, reward: { gold: 780, sparks: 5, items: { sunsip: 2 }, xp: { cooking: 800 } } },
    { id: 'q27', title: 'Prawdziwy smakosz', desc: 'Osiągnij poziom 45 gotowania i udowodnij, że twoja kuchnia to legenda.', goal: { type: 'skill', key: 'cooking', target: 45, label: 'Poziom gotowania' }, reward: { gold: 860, sparks: 5, items: { heroes_feast: 3 }, xp: { cooking: 900 } } },
    { id: 'q28', title: 'Wędrowiec szlaków', desc: 'Rozwijaj wszystkie umiejętności. Osiągnij łączny poziom 250.', goal: { type: 'totalLevel', target: 250, label: 'Suma poziomów umiejętności' }, reward: { gold: 950, sparks: 5, items: { moon_elixir: 2 }, xp: { wood: 500, mining: 500 } } },
    { id: 'q29', title: 'Kuźnia obsydianu', desc: 'Wykuj obsydianowy miecz. Ciemne szkło tnie powietrze niczym ciszę.', goal: { type: 'crafted', key: 'obsidian_sword', target: 1, label: 'Obsydianowy miecz' }, reward: { gold: 1100, sparks: 6, items: { obsidian_bar: 2 }, xp: { smithing: 1100 } } },
    { id: 'q30', title: 'Władca ognia i cienia', desc: 'Osiągnij poziom 45 walki i poskromnij ruiny Eldoru.', goal: { type: 'skill', key: 'combat', target: 45, label: 'Poziom walki' }, reward: { gold: 1300, sparks: 6, items: { frost_tonic: 2 }, xp: { combat: 1500 }, title: 'Władca Cieni' } },
    { id: 'q31', title: 'Głębsze pokłady', desc: 'Obsydian czeka w najciemniejszych sztolniach. Osiągnij poziom 55 górnictwa.', goal: { type: 'skill', key: 'mining', target: 55, label: 'Poziom górnictwa' }, reward: { gold: 1600, sparks: 6, items: { frost_tonic: 1 }, xp: { mining: 1600 } } },
    { id: 'q32', title: 'Czarna stal', desc: 'Wytop pięć sztab obsydianu. Ciemne szkło wymaga gorącego pieca i stalowych nerwów.', goal: { type: 'crafted', key: 'obsidian_bar', target: 5, label: 'Sztaba obsydianu' }, reward: { gold: 1800, sparks: 6, items: { coal: 10 }, xp: { smithing: 1500 } } },
    { id: 'q33', title: 'Cień w kuźni', desc: 'Wykuj obsydianową zbroję i spraw, by mrok stał się twoją tarczą.', goal: { type: 'crafted', key: 'obsidian_armor', target: 1, label: 'Obsydianowa zbroja' }, reward: { gold: 2200, sparks: 6, items: { sapphire: 2 }, xp: { smithing: 1700, combat: 300 } } },
    { id: 'q34', title: 'Mistrz obsydianu', desc: 'Osiągnij poziom 60 kowalstwa. Twoje imię zaczyna budzić respekt w kuźniach.', goal: { type: 'skill', key: 'smithing', target: 60, label: 'Poziom kowalstwa' }, reward: { gold: 2600, sparks: 7, items: { adamant_ore: 5 }, xp: { smithing: 2000 }, title: 'Mistrz Obsydianu' } },
    { id: 'q35', title: 'Popielne łowy', desc: 'Spopielone Urwiska nie znają litości. Pokonaj łącznie 100 potworów.', goal: { type: 'kills', target: 100, label: 'Pokonane potwory' }, reward: { gold: 2800, sparks: 7, items: { ember_brew: 2 }, xp: { combat: 2200 } } },
    { id: 'q36', title: 'Zielone żyły', desc: 'Adamant czeka głębiej niż żelazo. Osiągnij poziom 80 górnictwa.', goal: { type: 'skill', key: 'mining', target: 80, label: 'Poziom górnictwa' }, reward: { gold: 3200, sparks: 7, items: { adamant_bar: 3 }, xp: { mining: 2800 } } },
    { id: 'q37', title: 'Adamantowy hart', desc: 'Wykuj adamantowy miecz. Twardy jak smok i zielony jak głębia.', goal: { type: 'crafted', key: 'adamant_sword', target: 1, label: 'Adamantowy miecz' }, reward: { gold: 3800, sparks: 8, items: { frost_tonic: 2 }, xp: { smithing: 3400, combat: 800 } } },
    { id: 'q38', title: 'Kowal bez granic', desc: 'Osiągnij poziom 85 kowalstwa, aby zmierzyć się z mrozem i ogniem.', goal: { type: 'skill', key: 'smithing', target: 85, label: 'Poziom kowalstwa' }, reward: { gold: 4200, sparks: 8, items: { coal: 15 }, xp: { smithing: 4200 } } },
    { id: 'q39', title: 'Królowa lodu', desc: 'Mroźna Katedra skrywa lodową władczynię. Osiągnij poziom 100 walki.', goal: { type: 'skill', key: 'combat', target: 100, label: 'Poziom walki' }, reward: { gold: 5200, sparks: 8, items: { scholar_elixir: 2 }, xp: { combat: 5200 }, title: 'Pogromca Zimy' } },
    { id: 'q40', title: 'Mroźna kuźnia', desc: 'Wytop pięć mroźnych sztab. Szron na nich nigdy nie topnieje.', goal: { type: 'crafted', key: 'frost_bar', target: 5, label: 'Mroźna sztaba' }, reward: { gold: 6000, sparks: 9, items: { ruby: 2 }, xp: { smithing: 6000 } } },
    { id: 'q41', title: 'Mroźne ostrze', desc: 'Wykuj mroźny miecz i spraw, by każdy cios zamrażał oddech wroga.', goal: { type: 'crafted', key: 'frost_sword', target: 1, label: 'Mroźne ostrze' }, reward: { gold: 6800, sparks: 9, items: { frost_tonic: 2 }, xp: { smithing: 7000, combat: 1500 } } },
    { id: 'q42', title: 'Lodowe pustkowia', desc: 'Osiągnij poziom 115 walki i udowodnij, że mróz nie jest ci straszny.', goal: { type: 'skill', key: 'combat', target: 115, label: 'Poziom walki' }, reward: { gold: 7800, sparks: 9, items: { scholar_elixir: 2 }, xp: { combat: 8000 }, title: 'Władca Lodu' } },
    { id: 'q43', title: 'Mroźne złoża', desc: 'Mroźna żyła skrywa kryształy skute wiecznym lodem. Osiągnij poziom 110 górnictwa.', goal: { type: 'skill', key: 'mining', target: 110, label: 'Poziom górnictwa' }, reward: { gold: 8600, sparks: 9, items: { frost_crystal: 5 }, xp: { mining: 8800 } } },
    { id: 'q44', title: 'Chłodny deser', desc: 'Przyrządź trzy porcje sorbetu z mroźnych jagód. Nawet w walce warto mieć coś słodkiego.', goal: { type: 'crafted', key: 'frostberry_sorbet', target: 3, label: 'Sorbet z mroźnych jagód' }, reward: { gold: 9400, sparks: 9, items: { scholar_elixir: 2 }, xp: { cooking: 9600 } } },
    { id: 'q45', title: 'Tytan Lodu', desc: 'Tytan Lodu strzeże Lodowych Pustkowi. Osiągnij poziom 135 walki.', goal: { type: 'skill', key: 'combat', target: 135, label: 'Poziom walki' }, reward: { gold: 11000, sparks: 10, items: { titan_brew: 2 }, xp: { combat: 11500 } } },
    { id: 'q46', title: 'Zimna stal', desc: 'Wykuj mroźną zbroję. Lód splata się w pancerną skorupę.', goal: { type: 'crafted', key: 'frost_armor', target: 1, label: 'Mroźna zbroja' }, reward: { gold: 12500, sparks: 10, items: { frost_bar: 3 }, xp: { smithing: 12000, combat: 2500 } } },
    { id: 'q47', title: 'Górski ogród', desc: 'Mroźne jagody rosną tylko na chłodnych zboczach. Osiągnij poziom 110 rolnictwa.', goal: { type: 'skill', key: 'farming', target: 110, label: 'Poziom rolnictwa' }, reward: { gold: 13500, sparks: 10, items: { frostberry_seed: 5 }, xp: { farming: 13000 } } },
    { id: 'q48', title: 'Żar w piecu', desc: 'Wytop pięć żarowych sztab. Nie stygną nawet w lodowej wodzie.', goal: { type: 'crafted', key: 'ember_bar', target: 5, label: 'Żarowa sztaba' }, reward: { gold: 15000, sparks: 10, items: { ruby: 3 }, xp: { smithing: 15000 } } },
    { id: 'q49', title: 'Kuźnia noszona na piersi', desc: 'Wykuj żarową zbroję i niech ogień stanie się twoją drugą skórą.', goal: { type: 'crafted', key: 'ember_armor', target: 1, label: 'Żarowa zbroja' }, reward: { gold: 17000, sparks: 11, items: { titan_brew: 2 }, xp: { smithing: 17500, combat: 3000 } } },
    { id: 'q50', title: 'Kowal żywiołów', desc: 'Osiągnij poziom 150 kowalstwa. Ogień i lód słuchają teraz twojego młota.', goal: { type: 'skill', key: 'smithing', target: 150, label: 'Poziom kowalstwa' }, reward: { gold: 19000, sparks: 11, items: { ember_bar: 3 }, xp: { smithing: 19500 }, title: 'Kowal Żywiołów' } },
    { id: 'q51', title: 'Miecz z żywego ognia', desc: 'Wykuj żarowy miecz. Każde cięcie zostawia smugę płomieni.', goal: { type: 'crafted', key: 'ember_sword', target: 1, label: 'Żarowy miecz' }, reward: { gold: 22000, sparks: 11, items: { ruby: 4 }, xp: { smithing: 23000, combat: 4000 } } },
    { id: 'q52', title: 'Władca Żaru', desc: 'Władca Żaru czeka w Żarowej Twierdzy. Osiągnij poziom 168 walki.', goal: { type: 'skill', key: 'combat', target: 168, label: 'Poziom walki' }, reward: { gold: 28000, sparks: 12, items: { starfire_tonic: 2 }, xp: { combat: 30000 }, title: 'Pogromca Żaru' } },
    { id: 'q53', title: 'Gwiazdy w skale', desc: 'Gwiezdna żyła pojawia się tylko najwytrwalszym. Osiągnij poziom 150 górnictwa.', goal: { type: 'skill', key: 'mining', target: 150, label: 'Poziom górnictwa' }, reward: { gold: 34000, sparks: 12, items: { starmetal_ore: 5 }, xp: { mining: 36000 } } },
    { id: 'q54', title: 'Gwiezdny kowal', desc: 'Wytop pięć gwiezdnych sztab. W ich wnętrzu migoczą iskry gwiazd.', goal: { type: 'crafted', key: 'starmetal_bar', target: 5, label: 'Gwiezdna sztaba' }, reward: { gold: 40000, sparks: 12, items: { star_gem: 3 }, xp: { smithing: 42000 } } },
    { id: 'q55', title: 'Miecz z gwiazd', desc: 'Wykuj gwiezdny miecz. Ciągnie za sobą smugę światła.', goal: { type: 'crafted', key: 'starmetal_sword', target: 1, label: 'Gwiezdny miecz' }, reward: { gold: 48000, sparks: 12, items: { starfire_tonic: 2 }, xp: { smithing: 50000, combat: 6000 } } },
    { id: 'q56', title: 'Gwiezdny rynsztunek', desc: 'Wykuj gwiezdną zbroję. Skuta z okruchów gwiazd nie zna strachu.', goal: { type: 'crafted', key: 'starmetal_armor', target: 1, label: 'Gwiezdna zbroja' }, reward: { gold: 56000, sparks: 13, items: { starmetal_bar: 3 }, xp: { smithing: 58000, combat: 7000 } } },
    { id: 'q57', title: 'Kowal gwiazd', desc: 'Osiągnij poziom 195 kowalstwa i sięgnij po moc, która stworzyła niebo.', goal: { type: 'skill', key: 'smithing', target: 195, label: 'Poziom kowalstwa' }, reward: { gold: 64000, sparks: 13, items: { star_gem: 4 }, xp: { smithing: 66000 }, title: 'Kowal Gwiazd' } },
    { id: 'q58', title: 'Gwiezdny łowca', desc: 'Gwiezdne Wyłomy pełne są cieni. Osiągnij poziom 190 walki.', goal: { type: 'skill', key: 'combat', target: 190, label: 'Poziom walki' }, reward: { gold: 72000, sparks: 13, items: { void_elixir: 1 }, xp: { combat: 74000 } } },
    { id: 'q59', title: 'Wokół szyi gwiazda', desc: 'Wykuj gwiezdny amulet. Szepcze imiona odległych słońc.', goal: { type: 'crafted', key: 'starmetal_amulet', target: 1, label: 'Gwiezdny amulet' }, reward: { gold: 80000, sparks: 13, items: { starfire_tonic: 2 }, xp: { smithing: 82000, combat: 9000 } } },
    { id: 'q60', title: 'Pustkowe Głębiny', desc: 'Osiągnij poziom 200 walki i przekrocz próg Pustkowych Głębin.', goal: { type: 'skill', key: 'combat', target: 200, label: 'Poziom walki' }, reward: { gold: 90000, sparks: 14, items: { void_elixir: 2 }, xp: { combat: 92000 }, title: 'Wędrowiec Pustki' } },
    { id: 'q61', title: 'Sztaby pustki', desc: 'Wytop pięć sztab pustki. Pochłaniają blask niczym noc.', goal: { type: 'crafted', key: 'void_bar', target: 5, label: 'Sztaba pustki' }, reward: { gold: 100000, sparks: 14, items: { void_shard: 3 }, xp: { smithing: 100000 } } },
    { id: 'q62', title: 'Ostrze pustki', desc: 'Wykuj ostrze pustki. Tnie ciszę i przestrzeń.', goal: { type: 'crafted', key: 'void_blade', target: 1, label: 'Ostrze pustki' }, reward: { gold: 115000, sparks: 14, items: { void_elixir: 2 }, xp: { smithing: 115000, combat: 12000 } } },
    { id: 'q63', title: 'Zbroja mroku', desc: 'Wykuj zbroję pustki i pozwól mrokowi pochłaniać ciosy.', goal: { type: 'crafted', key: 'void_armor', target: 1, label: 'Zbroja pustki' }, reward: { gold: 130000, sparks: 15, items: { abyss_plate: 4 }, xp: { smithing: 130000, combat: 14000 } } },
    { id: 'q64', title: 'Tytan Pustki', desc: 'Strażnik Pustki nie cofa się przed nikim. Osiągnij poziom 230 walki.', goal: { type: 'skill', key: 'combat', target: 230, label: 'Poziom walki' }, reward: { gold: 150000, sparks: 15, items: { celestial_draught: 1 }, xp: { combat: 150000 }, title: 'Pogromca Pustki' } },
    { id: 'q65', title: 'Pieczęć otchłani', desc: 'Wykuj pierścień pustki. Pulsuje ciemnym rytmem.', goal: { type: 'crafted', key: 'void_ring', target: 1, label: 'Pierścień pustki' }, reward: { gold: 170000, sparks: 15, items: { void_bar: 3 }, xp: { smithing: 170000, combat: 16000 } } },
    { id: 'q66', title: 'Głębokie żyły', desc: 'Pustkowa ruda czeka w najciemniejszych sztolniach. Osiągnij poziom 225 górnictwa.', goal: { type: 'skill', key: 'mining', target: 225, label: 'Poziom górnictwa' }, reward: { gold: 190000, sparks: 15, items: { void_ore: 6 }, xp: { mining: 190000 } } },
    { id: 'q67', title: 'Nocny Żmij', desc: 'Zapomniane Sanktuarium strzeże nocnych stworzeń. Osiągnij poziom 245 walki.', goal: { type: 'skill', key: 'combat', target: 245, label: 'Poziom walki' }, reward: { gold: 220000, sparks: 15, items: { celestial_draught: 1 }, xp: { combat: 220000 } } },
    { id: 'q68', title: 'Boski napój', desc: 'Uwarz trzy napoje niebios. Ich blask dodaje sił nawet w najciemniejszą noc.', goal: { type: 'crafted', key: 'celestial_draught', target: 3, label: 'Napój niebios' }, reward: { gold: 250000, sparks: 16, items: { celestial_lotus_seed: 3 }, xp: { brewing: 250000 } } },
    { id: 'q69', title: 'Władca Zaćmienia', desc: 'Władca Zaćmienia zamyka drogę do światła. Osiągnij poziom 258 walki.', goal: { type: 'skill', key: 'combat', target: 258, label: 'Poziom walki' }, reward: { gold: 290000, sparks: 16, items: { celestial_draught: 2 }, xp: { combat: 290000 }, title: 'Pogromca Zaćmienia' } },
    { id: 'q70', title: 'Niebiańska sztaba', desc: 'Wytop pięć niebiańskich sztab. Świecą własnym, łagodnym światłem.', goal: { type: 'crafted', key: 'celestial_bar', target: 5, label: 'Niebiańska sztaba' }, reward: { gold: 340000, sparks: 16, items: { celestial_ore: 6 }, xp: { smithing: 340000 } } },
    { id: 'q71', title: 'Boskie Podwoje', desc: 'Złote schody wznoszą się ponad chmury. Osiągnij poziom 273 walki.', goal: { type: 'skill', key: 'combat', target: 273, label: 'Poziom walki' }, reward: { gold: 400000, sparks: 17, items: { celestial_draught: 2 }, xp: { combat: 400000 } } },
    { id: 'q72', title: 'Światło w dłoni', desc: 'Wykuj niebiański miecz. Światło sączy się z każdej krawędzi.', goal: { type: 'crafted', key: 'celestial_sword', target: 1, label: 'Niebiański miecz' }, reward: { gold: 470000, sparks: 17, items: { star_gem: 5 }, xp: { smithing: 470000, combat: 40000 } } },
    { id: 'q73', title: 'Niebiańska zbroja', desc: 'Wykuj niebiańską zbroję. Błyszczy jak tarcza słońca.', goal: { type: 'crafted', key: 'celestial_armor', target: 1, label: 'Niebiańska zbroja' }, reward: { gold: 550000, sparks: 17, items: { celestial_bar: 3 }, xp: { smithing: 550000, combat: 50000 } } },
    { id: 'q74', title: 'Arcymistrz kuźni', desc: 'Osiągnij poziom 270 kowalstwa. Twoje dzieła dorównują boskim.', goal: { type: 'skill', key: 'smithing', target: 270, label: 'Poziom kowalstwa' }, reward: { gold: 640000, sparks: 18, items: { celestial_essence: 2 }, xp: { smithing: 640000 }, title: 'Arcymistrz Kuźni' } },
    { id: 'q75', title: 'Serce Drzewa Świata', desc: 'Korzenie splatają się wokół pierwszego pędu. Osiągnij poziom 290 walki.', goal: { type: 'skill', key: 'combat', target: 290, label: 'Poziom walki' }, reward: { gold: 760000, sparks: 18, items: { world_elixir: 2 }, xp: { combat: 760000 }, title: 'Strażnik Korzeni' } },
    { id: 'q76', title: 'Sztaby Drzewa Świata', desc: 'Wytop pięć sztab Drzewa Świata. Zrośnięte z żywiołem samego świata.', goal: { type: 'crafted', key: 'world_bar', target: 5, label: 'Sztaba Drzewa Świata' }, reward: { gold: 900000, sparks: 18, items: { world_log: 6 }, xp: { smithing: 900000 } } },
    { id: 'q77', title: 'Miecz Światów', desc: 'Wykuj miecz, o którym marzą bogowie. To broń ostatniego strażnika.', goal: { type: 'crafted', key: 'world_sword', target: 1, label: 'Miecz Światów' }, reward: { gold: 1100000, sparks: 19, items: { world_bar: 3 }, xp: { smithing: 1100000, combat: 100000 } } },
    { id: 'q78', title: 'Wieczny Strażnik', desc: 'Osiągnij poziom 300 walki i pokonaj Wiecznego Strażnika. Twoja legenda trwa poza czasem.', goal: { type: 'killEnemy', key: 'eternal_guardian', target: 1, label: 'Pokonany Wieczny Strażnik' }, reward: { gold: 2000000, sparks: 25, items: { eternal_crown: 1 }, xp: { combat: 500000 }, title: 'Wieczny Strażnik' } },
    { id: 'q79', title: 'Brama Cytadeli', desc: 'Cytadela Tytanów otwiera swoje podwoje. Pokonaj Hydrę Cytadeli i zdobądź pierwsze klucze do komnat bossów.', goal: { type: 'killEnemy', key: 'citadel_hydra', target: 1, label: 'Pokonana Hydra Cytadeli' }, reward: { gold: 2500000, sparks: 26, items: { titan_alloy: 2, premium_xp_1h: 1 }, xp: { combat: 600000 }, title: 'Pogromca Hydry' } },
    { id: 'q80', title: 'Jad i pieczęcie', desc: 'Wykuj Pieczęć Tytana z jadu hydry, kluczy Cytadeli i prastarych znaków. To pierwszy krok do broni wieczności.', goal: { type: 'crafted', key: 'quest_titan_seal', target: 1, label: 'Pieczęć Tytana' }, reward: { gold: 3000000, sparks: 27, items: { astral_essence: 3, boss_core: 3 }, xp: { smithing: 1200000 } } },
    { id: 'q81', title: 'Kolos Pierwotny', desc: 'Kolos Pierwotny strzeże serc Tytanów. Pokonaj go, aby zdobyć materiał na legendarny oręż.', goal: { type: 'killEnemy', key: 'primordial_colossus', target: 1, label: 'Pokonany Kolos Pierwotny' }, reward: { gold: 3500000, sparks: 28, items: { titan_heart: 2, legendary_shard: 1 }, xp: { combat: 900000 }, title: 'Pogromca Kolosów' } },
    { id: 'q82', title: 'Kuźnia Tytanów', desc: 'Wykuj Zabójcę Tytanów. Legendarne ostrze powstaje wyłącznie ze stopu Tytanów i ich serc.', goal: { type: 'crafted', key: 'titan_slayer', target: 1, label: 'Zabójca Tytanów' }, reward: { gold: 4000000, sparks: 28, items: { celestial_essence: 4, astral_essence: 4 }, xp: { smithing: 1600000, combat: 200000 } } },
    { id: 'q83', title: 'Wieczny Tytan', desc: 'Najpotężniejsza istota Cytadeli czeka na śmiałka. Pokonaj Wiecznego Tytana.', goal: { type: 'killEnemy', key: 'eternal_titan', target: 1, label: 'Pokonany Wieczny Tytan' }, reward: { gold: 5000000, sparks: 30, items: { legendary_shard: 2, titan_heart: 2 }, xp: { combat: 1500000 }, title: 'Pogromca Tytanów' } },
    { id: 'q84', title: 'Relikwia Wieczności', desc: 'Połącz Pieczęć Tytana z esencjami, by wykować Relikwię Wieczności — klucz do najwyższej legendy.', goal: { type: 'crafted', key: 'quest_eternal_relic', target: 1, label: 'Relikwia Wieczności' }, reward: { gold: 6000000, sparks: 32, items: { astral_essence: 5, celestial_essence: 5 }, xp: { smithing: 2500000 } } },
    { id: 'q85', title: 'Wieczne Ostrze', desc: 'Wykuj Wieczne Ostrze z Relikwii Wieczności. Legenda głosi, że przetrwa koniec świata.', goal: { type: 'crafted', key: 'eternal_edge', target: 1, label: 'Wieczne Ostrze' }, reward: { gold: 8000000, sparks: 35, items: { eternal_aegis: 1 }, xp: { smithing: 3000000, combat: 500000 }, title: 'Wieczny Kowal' } },
  ];

  /* ---------- Blessings (10 poziomów) ---------- */
  const BLESSINGS = [
    { id: 'wisdom', name: 'Błogosławieństwo mądrości', icon: 'spark', max: 10, costs: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12], desc: '+10% doświadczenia ze wszystkich źródeł za każdy poziom.', fx: l => `+${l * 10}% doświadczenia` },
    { id: 'haste', name: 'Błogosławieństwo zręczności', icon: 'clock', max: 10, costs: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12], desc: '+7% szybkości zbierania, wytwarzania i hodowli za każdy poziom.', fx: l => `+${l * 7}% szybkości` },
    { id: 'fortune', name: 'Błogosławieństwo fortuny', icon: 'clover', max: 10, costs: [2, 3, 5, 6, 8, 9, 10, 11, 12, 14], desc: '+12% zdobywanego złota i +4% szczęścia za każdy poziom.', fx: l => `+${l * 12}% złota, +${l * 4}% szczęścia` }
  ];

  /* ---------- Osiągnięcia (kronika wyprawy) ---------- */
  const ACHIEVEMENTS = [
    { id: 'a_first_harvest', name: 'Pierwszy plon', icon: 'sprout', desc: 'Zbierz pierwszy plon z pola uprawnego.', goal: { type: 'harvests', target: 1, label: 'Zebrane plony' }, reward: { gold: 30, sparks: 1 } },
    { id: 'a_wood_25', name: 'Zbieracz surowców', icon: 'axe', desc: 'Zbierz łącznie 25 surowców.', goal: { type: 'obtainedTotal', target: 25, label: 'Zebrane surowce' }, reward: { gold: 50, sparks: 1, items: { wheat_seed: 2 } } },
    { id: 'a_copper_15', name: 'Miedziany zagon', icon: 'pick', desc: 'Wydobądź 15 bryłek miedzi.', goal: { type: 'obtained', key: 'copper_ore', target: 15, label: 'Bryłka miedzi' }, reward: { gold: 80, sparks: 1, items: { coal: 4 } } },
    { id: 'a_fish_15', name: 'Cierpliwy wędkarz', icon: 'fish', desc: 'Złów 15 krewetek.', goal: { type: 'obtained', key: 'raw_shrimp', target: 15, label: 'Krewetka' }, reward: { gold: 80, sparks: 1, items: { herb_seed: 2 } } },
    { id: 'a_cook_5', name: 'Kuchnia polowa', icon: 'pot', desc: 'Upiecz 5 porcji grillowanych krewetek.', goal: { type: 'crafted', key: 'grilled_shrimp', target: 5, label: 'Grillowane krewetki' }, reward: { gold: 90, sparks: 2 } },
    { id: 'a_smith_10', name: 'Ręka kowala', icon: 'anvil', desc: 'Wytop 10 sztab miedzi.', goal: { type: 'crafted', key: 'copper_bar', target: 10, label: 'Sztaba miedzi' }, reward: { gold: 120, sparks: 2, items: { iron_ore: 3 } } },
    { id: 'a_brew_3', name: 'Aptekarz w drodze', icon: 'flask', desc: 'Uwarz 3 eliksiry pośpiechu.', goal: { type: 'crafted', key: 'swift_tonic', target: 3, label: 'Eliksir pośpiechu' }, reward: { gold: 140, sparks: 2, items: { moon_elixir: 1 } } },
    { id: 'a_farm_50', name: 'Złote łany', icon: 'sprout', desc: 'Zbierz łącznie 50 plonów.', goal: { type: 'harvests', target: 50, label: 'Zebrane plony' }, reward: { gold: 260, sparks: 2, items: { moonflower_seed: 2 } } },
    { id: 'a_breed_50', name: 'Gospodarz zagrody', icon: 'paw', desc: 'Odbierz łącznie 50 płodów od zwierząt.', goal: { type: 'breedCollected', target: 50, label: 'Odebrane płody' }, reward: { gold: 280, sparks: 2, items: { wheat: 15 } } },
    { id: 'a_kills_50', name: 'Pogromca stworzeń', icon: 'swords', desc: 'Pokonaj łącznie 50 potworów.', goal: { type: 'kills', target: 50, label: 'Pokonane potwory' }, reward: { gold: 300, sparks: 2 } },
    { id: 'a_golem_king', name: 'Korona Kopalni', icon: 'trophy', desc: 'Pokonaj Króla Kopalni.', goal: { type: 'killEnemy', key: 'golem_king', target: 1, label: 'Król Kopalni' }, reward: { gold: 500, sparks: 4, items: { iron_bar: 2 } } },
    { id: 'a_combat_50', name: 'Wojownik Krain', icon: 'swords', desc: 'Osiągnij poziom 50 walki.', goal: { type: 'skill', key: 'combat', target: 50, label: 'Poziom walki' }, reward: { gold: 600, sparks: 3, items: { swift_tonic: 2 } } },
    { id: 'a_smith_50', name: 'Mistrz młota', icon: 'anvil', desc: 'Osiągnij poziom 50 kowalstwa.', goal: { type: 'skill', key: 'smithing', target: 50, label: 'Poziom kowalstwa' }, reward: { gold: 600, sparks: 3, items: { obsidian_bar: 1 } } },
    { id: 'a_total_400', name: 'Wszechstronny', icon: 'book', desc: 'Osiągnij łączny poziom umiejętności 400.', goal: { type: 'totalLevel', target: 400, label: 'Suma poziomów' }, reward: { gold: 700, sparks: 3, items: { moon_elixir: 1 } } },
    { id: 'a_collect_80', name: 'Kolekcjoner', icon: 'book', desc: 'Odkryj 80 różnych przedmiotów.', goal: { type: 'collection', target: 80, label: 'Odkryte przedmioty' }, reward: { gold: 800, sparks: 4, items: { moonflower_seed: 4 } } },
    { id: 'a_gold_100k', name: 'Skarbnik', icon: 'coin', desc: 'Zarób łącznie 100 000 złota.', goal: { type: 'goldTotal', target: 100000, label: 'Zarobione złoto' }, reward: { gold: 500, sparks: 4, items: { scholar_elixir: 1 } } },
    { id: 'a_play_1h', name: 'Godzina w Krainach', icon: 'clock', desc: 'Spędź w grze łącznie 1 godzinę.', goal: { type: 'playSec', target: 3600, label: 'Czas gry' }, reward: { gold: 400, sparks: 2, items: { moon_elixir: 1 } } },
    { id: 'a_kills_500', name: 'Postrach krain', icon: 'swords', desc: 'Pokonaj łącznie 500 potworów.', goal: { type: 'kills', target: 500, label: 'Pokonane potwory' }, reward: { gold: 1800, sparks: 5, items: { frost_tonic: 1 } } },
    { id: 'a_mining_150', name: 'Głęboki szyb', icon: 'pick', desc: 'Osiągnij poziom 150 górnictwa.', goal: { type: 'skill', key: 'mining', target: 150, label: 'Poziom górnictwa' }, reward: { gold: 2500, sparks: 6, items: { starmetal_ore: 3 } } },
    { id: 'a_cooking_150', name: 'Uczta królów', icon: 'pot', desc: 'Osiągnij poziom 150 gotowania.', goal: { type: 'skill', key: 'cooking', target: 150, label: 'Poziom gotowania' }, reward: { gold: 2500, sparks: 6, items: { starfire_tonic: 1 } } },
    { id: 'a_farming_150', name: 'Ogród obfitości', icon: 'sprout', desc: 'Osiągnij poziom 150 rolnictwa.', goal: { type: 'skill', key: 'farming', target: 150, label: 'Poziom rolnictwa' }, reward: { gold: 2500, sparks: 6, items: { starfruit_seed: 3 } } },
    { id: 'a_breeding_150', name: 'Wielka zagroda', icon: 'paw', desc: 'Osiągnij poziom 150 hodowli.', goal: { type: 'skill', key: 'breeding', target: 150, label: 'Poziom hodowli' }, reward: { gold: 2500, sparks: 6, items: { frostberry_seed: 3 } } },
    { id: 'a_brewing_150', name: 'Alchemik', icon: 'flask', desc: 'Osiągnij poziom 150 warzenia.', goal: { type: 'skill', key: 'brewing', target: 150, label: 'Poziom warzenia' }, reward: { gold: 2500, sparks: 6, items: { void_elixir: 1 } } },
    { id: 'a_wood_150', name: 'Pan Puszczy', icon: 'axe', desc: 'Osiągnij poziom 150 zbieractwa drewna.', goal: { type: 'skill', key: 'wood', target: 150, label: 'Poziom zbieractwa' }, reward: { gold: 2500, sparks: 6, items: { moon_elixir: 2 } } },
    { id: 'a_fishing_150', name: 'Władca jezior', icon: 'fish', desc: 'Osiągnij poziom 150 wędkarstwa.', goal: { type: 'skill', key: 'fishing', target: 150, label: 'Poziom wędkarstwa' }, reward: { gold: 2500, sparks: 6, items: { scholar_elixir: 2 } } },
    { id: 'a_smith_200', name: 'Arcymistrz stali', icon: 'anvil', desc: 'Osiągnij poziom 200 kowalstwa.', goal: { type: 'skill', key: 'smithing', target: 200, label: 'Poziom kowalstwa' }, reward: { gold: 6000, sparks: 8, items: { void_bar: 2 } } },
    { id: 'a_combat_200', name: 'Pogromca Pustki', icon: 'swords', desc: 'Osiągnij poziom 200 walki.', goal: { type: 'skill', key: 'combat', target: 200, label: 'Poziom walki' }, reward: { gold: 6000, sparks: 8, items: { void_elixir: 1 } } },
    { id: 'a_total_1200', name: 'Legenda Krain', icon: 'trophy', desc: 'Osiągnij łączny poziom umiejętności 1200.', goal: { type: 'totalLevel', target: 1200, label: 'Suma poziomów' }, reward: { gold: 8000, sparks: 9, items: { celestial_draught: 1 } } },
    { id: 'a_collect_160', name: 'Skarbiec wiedzy', icon: 'book', desc: 'Odkryj 160 różnych przedmiotów.', goal: { type: 'collection', target: 160, label: 'Odkryte przedmioty' }, reward: { gold: 8000, sparks: 9, items: { moon_elixir: 3 } } },
    { id: 'a_kills_2000', name: 'Nieugięty', icon: 'swords', desc: 'Pokonaj łącznie 2000 potworów.', goal: { type: 'kills', target: 2000, label: 'Pokonane potwory' }, reward: { gold: 12000, sparks: 10, items: { celestial_draught: 1 } } },
    { id: 'a_hydra', name: 'Pogromca Hydry', icon: 'trophy', desc: 'Pokonaj Hydrę Cytadeli.', goal: { type: 'killEnemy', key: 'citadel_hydra', target: 1, label: 'Hydra Cytadeli' }, reward: { gold: 25000, sparks: 12, items: { legendary_shard: 1 } } },
    { id: 'a_eternal_guardian', name: 'Pogromca Wiecznego Strażnika', icon: 'trophy', desc: 'Pokonaj Wiecznego Strażnika.', goal: { type: 'killEnemy', key: 'eternal_guardian', target: 1, label: 'Wieczny Strażnik' }, reward: { gold: 40000, sparks: 14, items: { celestial_essence: 2 } } },
    { id: 'a_eternal_titan', name: 'Pogromca Tytana', icon: 'trophy', desc: 'Pokonaj Wiecznego Tytana.', goal: { type: 'killEnemy', key: 'eternal_titan', target: 1, label: 'Wieczny Tytan' }, reward: { gold: 60000, sparks: 16, items: { titan_heart: 2 } } },
    { id: 'a_all_skills_300', name: 'Mistrz wszystkich rzemiosł', icon: 'crown', desc: 'Osiągnij poziom 300 we wszystkich ośmiu umiejętnościach.', goal: { type: 'totalLevel', target: MAX_LEVEL * 9, label: 'Suma poziomów' }, reward: { gold: 250000, sparks: 50, items: { eternal_aegis: 1 } } }
  ];

  /* ---------- Navigation ---------- */
  const NAV = [
    { id: 'gather', name: 'Zbieractwo', short: 'Zbieranie', icon: 'axe', sub: 'Drewno · Górnictwo · Połów', desc: 'Surowce rosną tu same. Wybierz zajęcie i pozwól, by wyprawa toczyła się dalej.' },
    { id: 'craft', name: 'Rzemiosło', short: 'Rzemiosło', icon: 'anvil', sub: 'Gotowanie · Kowalstwo · Warzenie', desc: 'Przetwarzaj surowce w potrawy, oręż i mikstury. Działaj nawet wtedy, gdy nie patrzysz.' },
    { id: 'farm', name: 'Gospodarstwo', short: 'Zagroda', icon: 'sprout', sub: 'Pola · Hodowla zwierząt', desc: 'Zasiej, nakarm i zbierz. Pola oraz zwierzęta pracują w czasie rzeczywistym.' },
    { id: 'combat', name: 'Walka', short: 'Walka', icon: 'swords', sub: 'Potwory · Ekwipunek', desc: 'Automatyczne starcia, łupy i wyposażenie. Pamiętaj o jedzeniu i miksturach.' },
    { id: 'journey', name: 'Wyprawa', short: 'Wyprawa', icon: 'scroll', sub: 'Zadania · Kolekcja · Sklep', desc: 'Cele, dziennik odkryć i targ, na którym wymienisz łupy na złoto.' },
    { id: 'online', name: 'Świat online', short: 'Online', icon: 'globe', sub: 'Gildie · Czat · Arena · Poczta · Rynek · Tytani · Ranking', desc: 'Świat graczy: gildie, czat, arena PvP, poczta, rynek, wspólni tytani i rankingi. Zagraj z ludźmi z całego świata.' }
  ];
  const TABS = {
    gather: [ { id: 'wood', name: 'Drewno', icon: 'axe' }, { id: 'mining', name: 'Górnictwo', icon: 'pick' }, { id: 'fishing', name: 'Wędkarstwo', icon: 'fish' } ],
    craft: [ { id: 'cooking', name: 'Gotowanie', icon: 'pot' }, { id: 'smithing', name: 'Kowalstwo', icon: 'anvil' }, { id: 'brewing', name: 'Warzenie', icon: 'flask' } ],
    farm: [ { id: 'farming', name: 'Pola uprawne', icon: 'sprout' }, { id: 'breeding', name: 'Hodowla', icon: 'paw' } ],
    combat: [ { id: 'hunt', name: 'Polowanie', icon: 'swords' }, { id: 'gear', name: 'Ekwipunek', icon: 'shield' } ],
    journey: [ { id: 'quests', name: 'Zadania', icon: 'scroll' }, { id: 'achievements', name: 'Osiągnięcia', icon: 'trophy' }, { id: 'collection', name: 'Kolekcja', icon: 'book' }, { id: 'shop', name: 'Sklep', icon: 'cart' } ],
    online: [ { id: 'guilds', name: 'Gildie', icon: 'users' }, { id: 'chat', name: 'Czat', icon: 'chat' }, { id: 'arena', name: 'Arena', icon: 'swords' }, { id: 'mail', name: 'Poczta', icon: 'scroll' }, { id: 'market', name: 'Rynek', icon: 'cart' }, { id: 'titans', name: 'Tytani', icon: 'trophy' }, { id: 'ranking', name: 'Ranking', icon: 'trophy' } ]
  };

  const CAT_NAMES = { raw: 'Surowce', rare: 'Rzadkie okazy', food: 'Potrawy', potion: 'Mikstury', gear: 'Ekwipunek', loot: 'Łupy z potworów', card: 'Karty potworów' };
  const RARITY_NAMES = { common: 'Zwykły', uncommon: 'Unikatowy', rare: 'Elitarny', epic: 'Elitarny', legendary: 'Legendarny' };

  window.DATA = { MAX_LEVEL, xpForLevel, ITEMS, ORDER, SKILLS, SKILL_ORDER, NODES, RECIPES, COOKING, SMITHING, BREWING, SEEDS, SEED_BY_ID, PLOT_UNLOCK, BREED, BREED_BY_ID, ZONES, ENEMY_BY_ID, ZONE_BY_ENEMY, QUESTS, BLESSINGS, ACHIEVEMENTS, NAV, TABS, CAT_NAMES, RARITY_NAMES };
})();
