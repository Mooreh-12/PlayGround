/* Korona Cieni — świat, strefy, przeciwnicy, bossowie */
(function () {
  const CG = (window.CG = window.CG || {});
  CG.data = CG.data || {};

  const zones = {
    hub: {
      id: 'hub', name: 'Popielna Przystań', chapterNo: 'Prolog', chapterLabel: 'Ostatnie światło',
      tagline: 'Ostatnie światło przed nocą', theme: 'village', tier: 0, cols: 40, rows: 40,
      objective: 'Wejdź przez portal do Zapomnianej Krypty',
      rooms: [
        { id: 'square', x: 10, y: 24, w: 14, h: 10, kind: 'square' },
        { id: 'smith', x: 5, y: 15, w: 8, h: 7, kind: 'smith' },
        { id: 'chapel', x: 25, y: 17, w: 8, h: 8, kind: 'chapel' },
        { id: 'gate', x: 15, y: 7, w: 9, h: 8, kind: 'gate' }
      ],
      corridors: [[9, 21, 9, 24, 3], [22, 24, 28, 24, 3], [19, 14, 19, 24, 3]],
      spawn: [16, 30], shrine: { x: 29, y: 20 },
      portal: { x: 19, y: 9.4, target: 'crypt', label: 'Zapomniana Krypta' },
      npcs: [
        { id: 'aldric', x: 13, y: 27 }, { id: 'mira', x: 7, y: 18 }
      ],
      chests: [
        { key: 'hub_smith', x: 12, y: 18, gold: 25, potions: 1, item: null }
      ],
      echoes: [{ x: 12, y: 32 }, { x: 31, y: 22 }],
      enemies: [],
      props: [
        ['well', 20, 28], ['brazier', 11, 25], ['brazier', 22, 25], ['brazier', 11, 32], ['brazier', 22, 32],
        ['lamp', 14, 24], ['lamp', 18, 33], ['lamp', 21, 30], ['tree', 10, 33], ['tree', 23, 24], ['bush', 10, 24], ['bush', 23, 33],
        ['barrel', 5, 15], ['barrel', 6, 15], ['crate', 12, 15], ['crate', 12, 16], ['anvil', 10, 17], ['brazier', 6, 21],
        ['pillar', 26, 18], ['pillar', 31, 18], ['brazier', 31, 23], ['statue', 25, 23],
        ['banner', 15, 7], ['banner', 23, 7], ['brazier', 16, 13], ['brazier', 22, 13]
      ]
    },

    crypt: {
      id: 'crypt', name: 'Zapomniana Krypta', chapterNo: 'Rozdział I', chapterLabel: 'Krypta',
      tagline: 'Gdzie przysięgi nie umierają', theme: 'crypt', tier: 1, cols: 40, rows: 40,
      objective: 'Znajdź Strażnika Kości i odzyskaj Pieczęć Probierza',
      rooms: [
        { id: 'entry', x: 4, y: 28, w: 9, h: 6, kind: 'entry' },
        { id: 'hall1', x: 16, y: 23, w: 11, h: 10, kind: 'hall' },
        { id: 'tomb', x: 29, y: 27, w: 7, h: 6, kind: 'tomb' },
        { id: 'shrine', x: 5, y: 16, w: 7, h: 7, kind: 'shrine' },
        { id: 'hall2', x: 16, y: 11, w: 10, h: 9, kind: 'hall' },
        { id: 'boss', x: 27, y: 4, w: 12, h: 10, kind: 'boss' }
      ],
      corridors: [[11, 30, 18, 28, 3], [24, 29, 31, 29, 3], [18, 24, 9, 21, 3], [21, 25, 21, 17, 3], [23, 13, 23, 9, 3], [23, 9, 29, 9, 3]],
      gate: [[26, 8], [26, 9], [26, 10]], gateAxis: 'v',
      spawn: [7, 31], shrine: { x: 8, y: 18 },
      bossSpawn: [33, 8], portal: { x: 36, y: 5, target: 'grove', label: 'Zatopiona Knieja' },
      npcs: [], chests: [
        { key: 'crypt_tomb', x: 33, y: 31, gold: 60, potions: 1, item: { slot: 'armor', tier: 1, rarity: 'rare' } },
        { key: 'crypt_shrine', x: 11, y: 17, gold: 35, potions: 1, item: null }
      ],
      echoes: [{ x: 35, y: 32 }, { x: 6, y: 22 }, { x: 38, y: 13 }],
      enemies: [
        ['skeleton', 18, 26], ['boneArcher', 24, 26], ['skeleton', 22, 30], ['ghoul', 25, 29],
        ['wraith', 7, 21], ['skeleton', 10, 17],
        ['cryptGolem', 32, 29, true],
        ['skeleton', 18, 13], ['wraith', 24, 17], ['boneArcher', 17, 18], ['ghoul', 24, 12], ['skeleton', 19, 17]
      ],
      props: [
        ['brazier', 5, 29], ['brazier', 5, 33], ['bones', 11, 33], ['sarcophagus', 4, 28],
        ['pillar', 25, 24], ['pillar', 25, 31], ['sarcophagus', 16, 32], ['bones', 20, 26], ['brazier', 23, 23],
        ['brazier', 30, 27], ['sarcophagus', 34, 28], ['sarcophagus', 29, 32],
        ['brazier', 5, 16], ['brazier', 11, 16], ['pillar', 11, 22], ['bones', 7, 16],
        ['pillar', 16, 12], ['pillar', 25, 12], ['pillar', 25, 19], ['sarcophagus', 17, 13], ['bones', 18, 19],
        ['pillar', 28, 5], ['pillar', 28, 13], ['brazier', 37, 12], ['brazier', 37, 4]
      ]
    },

    grove: {
      id: 'grove', name: 'Zatopiona Knieja', chapterNo: 'Rozdział II', chapterLabel: 'Knieja',
      tagline: 'Korzenie pamiętają każdą zbrodnię', theme: 'grove', tier: 2, cols: 42, rows: 42,
      objective: 'Przebij się przez knieję i pokonaj Matkę Cierni',
      rooms: [
        { id: 'entry', x: 4, y: 29, w: 8, h: 7, kind: 'entry' },
        { id: 'glade1', x: 15, y: 25, w: 10, h: 9, kind: 'glade' },
        { id: 'shrine', x: 7, y: 17, w: 8, h: 7, kind: 'shrine' },
        { id: 'archive', x: 27, y: 23, w: 8, h: 8, kind: 'archive' },
        { id: 'glade2', x: 16, y: 12, w: 11, h: 9, kind: 'glade' },
        { id: 'boss', x: 28, y: 5, w: 12, h: 11, kind: 'boss' }
      ],
      corridors: [[10, 32, 18, 29, 3], [17, 26, 11, 21, 3], [23, 29, 30, 28, 3], [20, 26, 21, 18, 3], [29, 24, 25, 19, 3], [22, 18, 22, 10, 3], [22, 10, 33, 10, 3]],
      gate: [[27, 9], [27, 10], [27, 11]], gateAxis: 'v',
      spawn: [6, 32], shrine: { x: 11, y: 19 },
      bossSpawn: [34, 10], portal: { x: 37, y: 7, target: 'forge', label: 'Kuźnie Popiołu' },
      npcs: [], chests: [
        { key: 'grove_archive', x: 33, y: 24, gold: 75, potions: 1, item: { slot: 'weapon', tier: 2, rarity: 'rare' } },
        { key: 'grove_glade', x: 8, y: 22, gold: 40, potions: 1, item: null }
      ],
      echoes: [{ x: 33, y: 29 }, { x: 13, y: 17 }, { x: 38, y: 14 }],
      enemies: [
        ['thornling', 18, 28], ['sporeling', 23, 27], ['mossWolf', 22, 31], ['thornling', 17, 31],
        ['sporeling', 13, 19], ['thornling', 8, 21],
        ['sporeling', 29, 25], ['mossWolf', 32, 30], ['treant', 31, 26],
        ['thornling', 18, 14], ['sporeling', 24, 15], ['mossWolf', 19, 18], ['thornling', 24, 19], ['sporeling', 17, 12]
      ],
      props: [
        ['tree', 5, 29], ['tree', 10, 35], ['bush', 11, 29], ['mushroom', 6, 35], ['brazier', 8, 34],
        ['tree', 15, 25], ['bush', 24, 33], ['mushroom', 16, 33], ['runeStone', 24, 25], ['brazier', 18, 26], ['tree', 15, 33],
        ['mushroom', 7, 17], ['bush', 14, 23], ['brazier', 13, 21],
        ['runeStone', 27, 23], ['runeStone', 34, 23], ['mushroom', 34, 30], ['bush', 27, 30],
        ['runeStone', 16, 12], ['bush', 17, 20], ['tree', 26, 20], ['mushroom', 18, 16],
        ['tree', 29, 6], ['tree', 39, 6], ['tree', 39, 15], ['runeStone', 29, 14], ['brazier', 36, 12]
      ]
    },

    forge: {
      id: 'forge', name: 'Kuźnie Popiołu', chapterNo: 'Rozdział III', chapterLabel: 'Kuźnie',
      tagline: 'Ogień, który nie daje ciepła', theme: 'forge', tier: 3, cols: 40, rows: 40,
      objective: 'Zejdź do wielkiej hali i zgładź Vorgatha',
      rooms: [
        { id: 'entry', x: 4, y: 30, w: 8, h: 6, kind: 'entry' },
        { id: 'hall1', x: 15, y: 25, w: 10, h: 9, kind: 'hall' },
        { id: 'vault', x: 27, y: 27, w: 7, h: 6, kind: 'vault' },
        { id: 'shrine', x: 6, y: 17, w: 7, h: 7, kind: 'shrine' },
        { id: 'hall2', x: 16, y: 12, w: 11, h: 9, kind: 'hall' },
        { id: 'boss', x: 26, y: 3, w: 12, h: 11, kind: 'boss' }
      ],
      corridors: [[10, 33, 17, 30, 3], [22, 29, 30, 29, 3], [16, 26, 10, 21, 3], [20, 26, 21, 18, 3], [23, 15, 23, 8, 3], [23, 8, 31, 8, 3]],
      gate: [[25, 7], [25, 8], [25, 9]], gateAxis: 'v',
      spawn: [6, 33], shrine: { x: 9, y: 19 },
      bossSpawn: [31, 8], portal: { x: 35, y: 5, target: 'citadel', label: 'Cytadela Szronu' },
      npcs: [], chests: [
        { key: 'forge_vault', x: 31, y: 28, gold: 90, potions: 1, item: { slot: 'amulet', tier: 3, rarity: 'rare' } },
        { key: 'forge_shrine', x: 11, y: 22, gold: 50, potions: 1, item: null }
      ],
      echoes: [{ x: 33, y: 31 }, { x: 11, y: 17 }, { x: 36, y: 13 }],
      enemies: [
        ['imp', 16, 27], ['ashHound', 22, 27], ['fireCultist', 23, 31], ['imp', 17, 32],
        ['fireCultist', 12, 18], ['imp', 8, 22],
        ['magmaGolem', 30, 30, true],
        ['ashHound', 18, 13], ['fireCultist', 24, 14], ['magmaGolem', 19, 18], ['imp', 25, 19], ['ashHound', 17, 17], ['fireCultist', 24, 19]
      ],
      props: [
        ['brazier', 4, 30], ['brazier', 11, 35], ['anvil', 5, 35], ['crate', 4, 31],
        ['anvil', 15, 25], ['anvil', 24, 25], ['brazier', 19, 26], ['barrel', 24, 33], ['crate', 15, 33], ['brazier', 24, 30],
        ['crate', 27, 32], ['crate', 28, 32], ['anvil', 33, 32], ['brazier', 27, 27],
        ['brazier', 6, 17], ['anvil', 12, 17], ['barrel', 12, 23],
        ['anvil', 16, 12], ['anvil', 26, 12], ['brazier', 21, 16], ['barrel', 16, 20], ['crate', 26, 20], ['brazier', 26, 19],
        ['brazier', 27, 4], ['brazier', 36, 4], ['brazier', 27, 12], ['brazier', 36, 12], ['pillar', 27, 8], ['pillar', 36, 8]
      ]
    },

    citadel: {
      id: 'citadel', name: 'Cytadela Szronu', chapterNo: 'Rozdział IV', chapterLabel: 'Cytadela',
      tagline: 'Zima, która trwa od tysiąca lat', theme: 'citadel', tier: 4, cols: 42, rows: 42,
      objective: 'Przejdź przez lodowe sale i skłoń Królową Szronu do spoczynku',
      rooms: [
        { id: 'entry', x: 4, y: 29, w: 8, h: 7, kind: 'entry' },
        { id: 'hall1', x: 15, y: 25, w: 10, h: 9, kind: 'hall' },
        { id: 'treasure', x: 28, y: 27, w: 8, h: 6, kind: 'vault' },
        { id: 'shrine', x: 7, y: 17, w: 7, h: 7, kind: 'shrine' },
        { id: 'hall2', x: 16, y: 12, w: 11, h: 9, kind: 'hall' },
        { id: 'boss', x: 28, y: 5, w: 12, h: 11, kind: 'boss' }
      ],
      corridors: [[10, 32, 18, 29, 3], [22, 29, 32, 29, 3], [16, 26, 10, 21, 3], [20, 26, 21, 18, 3], [23, 15, 23, 10, 3], [23, 10, 35, 10, 3]],
      gate: [[27, 9], [27, 10], [27, 11]], gateAxis: 'v',
      spawn: [6, 32], shrine: { x: 10, y: 19 },
      bossSpawn: [34, 10], portal: { x: 37, y: 7, target: 'cathedral', label: 'Katedra Cieni' },
      npcs: [], chests: [
        { key: 'citadel_vault', x: 33, y: 28, gold: 110, potions: 1, item: { slot: 'armor', tier: 4, rarity: 'epic' } },
        { key: 'citadel_shrine', x: 8, y: 22, gold: 60, potions: 1, item: null }
      ],
      echoes: [{ x: 34, y: 31 }, { x: 12, y: 17 }, { x: 38, y: 14 }],
      enemies: [
        ['snowStalker', 17, 27], ['frostKnight', 22, 27], ['frostWraith', 23, 31], ['snowStalker', 18, 32],
        ['frostWraith', 12, 18], ['snowStalker', 7, 21],
        ['iceGolem', 31, 30, true],
        ['frostKnight', 18, 13], ['frostWraith', 24, 14], ['iceGolem', 19, 18], ['snowStalker', 25, 19], ['frostKnight', 17, 17], ['frostWraith', 24, 19], ['frostKnight', 21, 15]
      ],
      props: [
        ['iceSpike', 4, 29], ['iceSpike', 11, 35], ['crystal', 5, 35], ['brazier', 8, 34],
        ['pillar', 15, 25], ['pillar', 24, 25], ['iceSpike', 15, 33], ['iceSpike', 24, 33], ['brazier', 19, 26], ['crystal', 20, 33],
        ['pillar', 28, 32], ['pillar', 35, 32], ['brazier', 28, 27], ['iceSpike', 35, 27],
        ['iceSpike', 7, 17], ['brazier', 13, 23], ['crystal', 13, 17],
        ['pillar', 16, 12], ['pillar', 26, 12], ['brazier', 21, 16], ['iceSpike', 16, 20], ['iceSpike', 26, 20],
        ['pillar', 29, 6], ['pillar', 38, 6], ['crystal', 29, 14], ['crystal', 38, 15], ['brazier', 36, 13]
      ]
    },

    cathedral: {
      id: 'cathedral', name: 'Katedra Cieni', chapterNo: 'Rozdział V', chapterLabel: 'Katedra',
      tagline: 'Tu korona czeka na swego właściciela', theme: 'cathedral', tier: 5, cols: 42, rows: 42,
      objective: 'Dotrzyj do sanktuarium i zakończ panowanie Malachara',
      rooms: [
        { id: 'entry', x: 4, y: 29, w: 9, h: 7, kind: 'entry' },
        { id: 'nave1', x: 16, y: 24, w: 11, h: 10, kind: 'nave' },
        { id: 'reliquary', x: 29, y: 27, w: 7, h: 6, kind: 'tomb' },
        { id: 'shrine', x: 7, y: 16, w: 8, h: 7, kind: 'shrine' },
        { id: 'nave2', x: 17, y: 11, w: 10, h: 10, kind: 'nave' },
        { id: 'boss', x: 27, y: 3, w: 13, h: 12, kind: 'boss' }
      ],
      corridors: [[11, 32, 18, 29, 3], [24, 29, 32, 29, 3], [17, 26, 11, 20, 3], [21, 26, 21, 18, 3], [23, 15, 23, 8, 3], [23, 8, 32, 8, 3]],
      gate: [[26, 7], [26, 8], [26, 9]], gateAxis: 'v',
      spawn: [6, 32], shrine: { x: 10, y: 18 },
      bossSpawn: [33, 8], portal: null,
      npcs: [], chests: [
        { key: 'cathedral_reliquary', x: 33, y: 31, gold: 140, potions: 2, item: { slot: 'weapon', tier: 5, rarity: 'epic' } },
        { key: 'cathedral_shrine', x: 13, y: 17, gold: 80, potions: 1, item: null }
      ],
      echoes: [{ x: 35, y: 29 }, { x: 8, y: 21 }, { x: 39, y: 13 }],
      enemies: [
        ['shadowHound', 18, 27], ['shadowKnight', 23, 26], ['voidAdept', 23, 31], ['shadowHound', 19, 32],
        ['voidAdept', 13, 18], ['shadowKnight', 8, 21],
        ['abyssBrute', 31, 30, true],
        ['shadowKnight', 19, 12], ['voidAdept', 25, 14], ['abyssBrute', 20, 18], ['shadowHound', 25, 19], ['shadowKnight', 18, 17], ['voidAdept', 25, 17], ['shadowHound', 23, 13]
      ],
      props: [
        ['banner', 5, 29], ['banner', 12, 29], ['brazier', 5, 35], ['brazier', 12, 35], ['statue', 8, 33],
        ['pillar', 16, 24], ['pillar', 26, 24], ['pillar', 16, 33], ['pillar', 26, 33], ['brazier', 21, 25], ['brazier', 21, 32],
        ['sarcophagus', 29, 32], ['sarcophagus', 35, 27], ['brazier', 29, 27], ['bones', 31, 32],
        ['brazier', 7, 16], ['statue', 14, 16], ['pillar', 14, 22], ['bones', 8, 16],
        ['pillar', 17, 11], ['pillar', 26, 11], ['pillar', 17, 20], ['pillar', 26, 20], ['brazier', 21, 12], ['brazier', 21, 19], ['statue', 21, 16],
        ['pillar', 28, 4], ['pillar', 38, 4], ['pillar', 28, 13], ['pillar', 38, 13], ['banner', 30, 3], ['banner', 36, 3], ['brazier', 33, 4]
      ]
    }
  };

  /* ── Przeciwnicy ───────────────────────────────────────────── */
  const enemies = {
    skeleton: { name: 'Szkielet Strażnik', look: 'knight', weapon: 'sword', hp: 40, dmg: 9, speed: 1.85, range: 1.2, windup: 0.55, cd: 1.15, xp: 22, gold: 7, radius: 0.32, aggro: 7.5, scale: 1, colors: { body: '#d7d2c2', dark: '#5d5a54', cloth: '#3d4b63', glow: '#7ee8e0' } },
    boneArcher: { name: 'Kościsty Łucznik', look: 'knight', weapon: 'bow', ranged: true, hp: 28, dmg: 10, speed: 1.6, range: 6.6, keep: 4.6, windup: 0.72, cd: 1.9, xp: 24, gold: 8, radius: 0.3, aggro: 8.5, scale: 0.95, proj: 'boneArrow', projSpeed: 6.2, colors: { body: '#cfc8b5', dark: '#55514c', cloth: '#4a3f58', glow: '#9ff2c8' } },
    ghoul: { name: 'Głodny Ghul', look: 'beast', hp: 34, dmg: 10, speed: 2.55, range: 1.05, windup: 0.4, cd: 0.95, xp: 20, gold: 6, radius: 0.3, aggro: 8, scale: 0.9, colors: { body: '#6c7a66', dark: '#27352d', cloth: '#40352e', glow: '#d8ff7a' } },
    wraith: { name: 'Zjawа Krypty', look: 'mage', ranged: true, hp: 32, dmg: 11, speed: 1.45, range: 6.8, keep: 4.8, windup: 0.8, cd: 2.1, xp: 26, gold: 9, radius: 0.3, aggro: 9, scale: 1.05, proj: 'orb', projSpeed: 5.2, colors: { body: '#6a70a8', dark: '#262a4a', cloth: '#3d3a72', glow: '#b8fbff' } },
    cryptGolem: { name: 'Kolos z Krypt', look: 'brute', hp: 130, dmg: 16, speed: 1.15, range: 1.45, windup: 0.85, cd: 1.6, xp: 65, gold: 22, radius: 0.48, aggro: 7, scale: 1.25, colors: { body: '#59616d', dark: '#262c36', cloth: '#3a4457', glow: '#77f0d8' } },

    thornling: { name: 'Cierniak', look: 'plant', hp: 46, dmg: 11, speed: 1.95, range: 1.15, windup: 0.5, cd: 1.1, xp: 30, gold: 9, radius: 0.33, aggro: 7.5, scale: 1, colors: { body: '#4f7b4f', dark: '#1e3528', cloth: '#35573e', glow: '#d6ff7e' } },
    sporeling: { name: 'Zarodnik', look: 'mage', ranged: true, hp: 36, dmg: 12, speed: 1.55, range: 6.8, keep: 4.8, windup: 0.8, cd: 2, xp: 32, gold: 10, radius: 0.3, aggro: 9, scale: 1, proj: 'spore', projSpeed: 5.4, colors: { body: '#88b86a', dark: '#263d2a', cloth: '#486b3c', glow: '#e9ff8c' } },
    mossWolf: { name: 'Mchowy Wilk', look: 'beast', hp: 42, dmg: 12, speed: 2.75, range: 1.1, windup: 0.4, cd: 0.9, xp: 30, gold: 9, radius: 0.34, aggro: 9, scale: 1, colors: { body: '#4b6f5a', dark: '#1b2f2a', cloth: '#2f4a3d', glow: '#b6ffd1' } },
    treant: { name: 'Strażnik Kniei', look: 'brute', hp: 150, dmg: 18, speed: 1.2, range: 1.5, windup: 0.9, cd: 1.6, xp: 75, gold: 24, radius: 0.48, aggro: 7.5, scale: 1.25, colors: { body: '#5b4a35', dark: '#211d17', cloth: '#37533a', glow: '#c9ff86' } },

    imp: { name: 'Piekielny Skrzat', look: 'knight', weapon: 'claws', hp: 50, dmg: 13, speed: 2.5, range: 1.05, windup: 0.42, cd: 0.95, xp: 38, gold: 12, radius: 0.3, aggro: 8.5, scale: 0.9, colors: { body: '#b65036', dark: '#401a1b', cloth: '#6c261d', glow: '#ffd25e' } },
    ashHound: { name: 'Popielny Ogar', look: 'beast', hp: 54, dmg: 14, speed: 2.7, range: 1.1, windup: 0.42, cd: 0.95, xp: 38, gold: 11, radius: 0.34, aggro: 9, scale: 1.02, colors: { body: '#5a3b36', dark: '#231416', cloth: '#3d2120', glow: '#ffb347' } },
    fireCultist: { name: 'Kapłan Popiołu', look: 'mage', ranged: true, hp: 46, dmg: 15, speed: 1.55, range: 7, keep: 5, windup: 0.8, cd: 2, xp: 40, gold: 13, radius: 0.3, aggro: 9.5, scale: 1.02, proj: 'fireball', projSpeed: 5.6, colors: { body: '#ad4c35', dark: '#34191d', cloth: '#632821', glow: '#ffd166' } },
    magmaGolem: { name: 'Lawowy Kolos', look: 'brute', hp: 190, dmg: 22, speed: 1.2, range: 1.5, windup: 0.9, cd: 1.65, xp: 90, gold: 30, radius: 0.5, aggro: 8, scale: 1.32, colors: { body: '#4b3a3b', dark: '#1d1417', cloth: '#5c2722', glow: '#ff9d3c' } },

    frostKnight: { name: 'Rycerz Szronu', look: 'knight', weapon: 'sword', hp: 72, dmg: 18, speed: 1.95, range: 1.25, windup: 0.55, cd: 1.1, xp: 48, gold: 15, radius: 0.34, aggro: 8, scale: 1.04, colors: { body: '#8faecb', dark: '#25384e', cloth: '#315a7a', glow: '#b8f4ff' } },
    frostWraith: { name: 'Lodowa Zjawa', look: 'mage', ranged: true, hp: 54, dmg: 17, speed: 1.6, range: 7, keep: 5, windup: 0.82, cd: 2.05, xp: 50, gold: 15, radius: 0.3, aggro: 9.5, scale: 1.05, proj: 'iceShard', projSpeed: 6, colors: { body: '#7bb6dc', dark: '#1d334d', cloth: '#315d84', glow: '#d9fbff' } },
    snowStalker: { name: 'Śnieżny Drapieżca', look: 'beast', hp: 62, dmg: 18, speed: 2.8, range: 1.1, windup: 0.42, cd: 0.9, xp: 48, gold: 14, radius: 0.35, aggro: 9, scale: 1.04, colors: { body: '#a9c4d9', dark: '#2b4058', cloth: '#3a5874', glow: '#bff5ff' } },
    iceGolem: { name: 'Kolos z Lodu', look: 'brute', hp: 230, dmg: 25, speed: 1.2, range: 1.5, windup: 0.9, cd: 1.65, xp: 105, gold: 34, radius: 0.52, aggro: 8, scale: 1.35, colors: { body: '#6d98bd', dark: '#1c324b', cloth: '#2a4d6e', glow: '#c8f7ff' } },

    shadowKnight: { name: 'Rycerz Otchłani', look: 'knight', weapon: 'sword', hp: 85, dmg: 22, speed: 2.05, range: 1.25, windup: 0.52, cd: 1.05, xp: 58, gold: 18, radius: 0.34, aggro: 8.5, scale: 1.06, colors: { body: '#5e527c', dark: '#191324', cloth: '#3c2c5c', glow: '#d38cff' } },
    voidAdept: { name: 'Adept Pustki', look: 'mage', ranged: true, hp: 62, dmg: 21, speed: 1.65, range: 7.2, keep: 5.2, windup: 0.82, cd: 2.0, xp: 60, gold: 18, radius: 0.3, aggro: 10, scale: 1.06, proj: 'shadowBolt', projSpeed: 6, colors: { body: '#6e4c9c', dark: '#170f26', cloth: '#3f2861', glow: '#e39bff' } },
    shadowHound: { name: 'Cień Zagłady', look: 'beast', hp: 74, dmg: 22, speed: 2.9, range: 1.1, windup: 0.4, cd: 0.88, xp: 58, gold: 17, radius: 0.35, aggro: 9.5, scale: 1.06, colors: { body: '#3c2d57', dark: '#120c1d', cloth: '#2a1e42', glow: '#ff6bd0' } },
    abyssBrute: { name: 'Bestia Cieni', look: 'brute', hp: 270, dmg: 30, speed: 1.25, range: 1.5, windup: 0.88, cd: 1.6, xp: 120, gold: 40, radius: 0.54, aggro: 8.5, scale: 1.38, colors: { body: '#463863', dark: '#150e22', cloth: '#2e2049', glow: '#ff6bd0' } }
  };

  /* ── Bossowie ──────────────────────────────────────────────── */
  const bosses = {
    crypt: {
      id: 'crypt', name: 'Strażnik Kości', epithet: 'Sir Roland, Wieczny Warder', look: 'warden',
      hp: 620, dmg: 20, speed: 1.65, radius: 0.62, scale: 1.55, xp: 160, gold: 85,
      colors: { main: '#c9c5b4', dark: '#202638', mid: '#46546f', glow: '#7af2dc', cloak: '#273452' },
      patterns: ['slam', 'sweep', 'summon', 'slam', 'ring'], patterns2: ['slam', 'ring', 'sweep', 'summon', 'ring', 'slam'],
      summon: ['skeleton', 'ghoul'], phaseAt: 0.52, speed2: 1.22, cooldown: 1.55, cooldown2: 1.05,
      drop: { slot: 'weapon', tier: 1, rarity: 'epic', name: 'Rozłupywacz Wardera' },
      relic: 'Pieczęć Probierza', music: 1,
      aura: '#52d8c8'
    },
    grove: {
      id: 'grove', name: 'Matka Cierni', epithet: 'Sylwena, Serce Zatopionej Kniei', look: 'matriarch',
      hp: 980, dmg: 24, speed: 1.5, radius: 0.66, scale: 1.6, xp: 260, gold: 120,
      colors: { main: '#6f9a5d', dark: '#1c2e24', mid: '#3b6248', glow: '#c9ff7a', cloak: '#2f5139', accent: '#f08aac' },
      patterns: ['fan', 'rain', 'summon', 'ring', 'fan'], patterns2: ['rain', 'ring', 'fan', 'summon', 'rain', 'ring'],
      summon: ['thornling', 'sporeling'], phaseAt: 0.52, speed2: 1.2, cooldown: 1.55, cooldown2: 1.02,
      drop: { slot: 'amulet', tier: 2, rarity: 'epic', name: 'Serce Kniei' },
      relic: 'Pieczęć Wzrostu', music: 2, aura: '#9df06e'
    },
    forge: {
      id: 'forge', name: 'Vorgath', epithet: 'Mistrz Kuźni Popiołu', look: 'tyrant',
      hp: 1400, dmg: 29, speed: 1.7, radius: 0.7, scale: 1.72, xp: 380, gold: 170,
      colors: { main: '#6b4038', dark: '#1d1214', mid: '#4a2a26', glow: '#ffae3c', cloak: '#391d1e', accent: '#ff6b2c' },
      patterns: ['dash', 'slam', 'rain', 'fan', 'summon', 'dash'], patterns2: ['rain', 'dash', 'slam', 'fan', 'ring', 'dash', 'rain'],
      summon: ['imp', 'ashHound'], phaseAt: 0.5, speed2: 1.25, cooldown: 1.5, cooldown2: 0.95,
      drop: { slot: 'weapon', tier: 3, rarity: 'epic', name: 'Młot Popiołów' },
      relic: 'Pieczęć Ognia', music: 3, aura: '#ff8a3c'
    },
    citadel: {
      id: 'citadel', name: 'Królowa Szronu', epithet: 'Isolde, Wieczna Strażniczka Północy', look: 'queen',
      hp: 1900, dmg: 33, speed: 1.75, radius: 0.64, scale: 1.68, xp: 520, gold: 230,
      colors: { main: '#a9d4ee', dark: '#172c47', mid: '#4a7ba3', glow: '#d6f9ff', cloak: '#284f76', accent: '#7ad8ff' },
      patterns: ['ring', 'rain', 'teleport', 'fan', 'summon', 'ring'], patterns2: ['rain', 'ring', 'teleport', 'fan', 'rain', 'teleport', 'fan'],
      summon: ['frostKnight', 'snowStalker'], phaseAt: 0.5, speed2: 1.25, cooldown: 1.5, cooldown2: 0.9,
      drop: { slot: 'amulet', tier: 4, rarity: 'epic', name: 'Łza Królowej' },
      relic: 'Pieczęć Ciszy', music: 4, aura: '#8ddcff'
    },
    cathedral: {
      id: 'cathedral', name: 'Malachar', epithet: 'Upiór Korony Cieni', look: 'malachar',
      hp: 2700, dmg: 39, speed: 1.95, radius: 0.7, scale: 1.85, xp: 800, gold: 400,
      colors: { main: '#6b4a93', dark: '#0f0919', mid: '#38244f', glow: '#ff6bcb', cloak: '#1c1230', accent: '#ffd166' },
      patterns: ['fan', 'teleport', 'ring', 'dash', 'summon', 'rain'], patterns2: ['rain', 'ring', 'teleport', 'fan', 'dash', 'summon', 'ring', 'rain'],
      summon: ['shadowKnight', 'voidAdept'], phaseAt: 0.5, speed2: 1.28, cooldown: 1.45, cooldown2: 0.85,
      drop: null, relic: null, music: 5, aura: '#d66bff'
    }
  };

  CG.data.zones = zones;
  CG.data.zoneOrder = ['hub', 'crypt', 'grove', 'forge', 'citadel', 'cathedral'];
  CG.data.enemies = enemies;
  CG.data.bosses = bosses;

  /* ── Skille ────────────────────────────────────────────────── */
  CG.data.skills = [
    { id: 'flameSlash', key: 'Q', name: 'Ogniste Cięcie', desc: 'Szeroki łuk płomienia rani wszystkich wrogów przed tobą i podpala ich na 3 s.', mana: 15, cd: 3.2, unlock: 1, icon: 'flame' },
    { id: 'sparkNova', key: 'E', name: 'Krąg Iskry', desc: 'Fala światła odrzuca i ogłusza wrogów wokół ciebie na 1,2 s.', mana: 24, cd: 6, unlock: 2, icon: 'nova' },
    { id: 'ashJudge', key: 'R', name: 'Sąd Popiołów', desc: 'Przyzywa pięć tnących promieni na wrogów w pobliżu. Każde trafienie leczy 6% życia.', mana: 42, cd: 14, unlock: 4, icon: 'judge' }
  ];

  CG.data.difficultyByTier = [1, 1, 1.15, 1.28, 1.42, 1.55];
})();
