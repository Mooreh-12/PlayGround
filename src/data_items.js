/* Korona Cieni — przedmioty, łupy, sklep */
(function () {
  const CG = (window.CG = window.CG || {});
  CG.data = CG.data || {};

  const rarities = {
    common: { label: 'Zwykły', mult: 1.0, color: '#c8c2b2', glow: 'rgba(200,194,178,.35)' },
    rare: { label: 'Rzadki', mult: 1.38, color: '#6fb7ff', glow: 'rgba(111,183,255,.45)' },
    epic: { label: 'Epicki', mult: 1.82, color: '#c68cff', glow: 'rgba(198,140,255,.5)' },
    legendary: { label: 'Legendarny', mult: 2.45, color: '#ffc45c', glow: 'rgba(255,196,92,.55)' }
  };

  const slotInfo = {
    weapon: { label: 'Broń', icon: 'sword' },
    armor: { label: 'Zbroja', icon: 'shield' },
    amulet: { label: 'Amulet', icon: 'amulet' }
  };

  const bases = {
    weapon: {
      1: ['Krótki Miecz', 'Topór Drwala', 'Sztylet Złodzieja', 'Pałka Strażnika'],
      2: ['Kostur Leśny', 'Klinga Wędrowca', 'Nadziak Kniei', 'Ostrze z Kory'],
      3: ['Młot Kuźni', 'Halabarda Popiołu', 'Klinga Żaru', 'Topór Hutnika'],
      4: ['Szabla Szronu', 'Lodowa Igła', 'Miecz Północy', 'Czekan Zimy'],
      5: ['Ostrze Świtu', 'Kosa Cieni', 'Klinga Katedry', 'Berło Zmierzchu']
    },
    armor: {
      1: ['Skórzana Kurtka', 'Kolczuga Straży', 'Płaszcz Podróżnika', 'Kirys z Łusek'],
      2: ['Zbroja z Kory', 'Kaftan Zielarza', 'Płaszcz Mchu', 'Napierśnik Dębu'],
      3: ['Kirys Hutnika', 'Zbroja Żaru', 'Pancerz z Popiołu', 'Kolczuga Kuźni'],
      4: ['Płaszcz Szronu', 'Kirys Północy', 'Zbroja Lodu', 'Pancerz Zimy'],
      5: ['Zbroja Nocy', 'Płaszcz Cienia', 'Kirys Katedry', 'Zbroja Świtu']
    },
    amulet: {
      1: ['Kamyk Pamięci', 'Kościany Wisiorek', 'Talizman Iskry', 'Medalion Straży'],
      2: ['Naszyjnik z Korzeni', 'Amulet Kniei', 'Kroplowy Talizman', 'Zieleń w Bursztynie'],
      3: ['Węgielny Medalion', 'Serce Żaru', 'Łańcuch Hutnika', 'Opieczętowany Węgiel'],
      4: ['Kryształowy Wisiorek', 'Łza Północy', 'Amulet Szronu', 'Medalion Zimy'],
      5: ['Oko Pustki', 'Koronny Talizman', 'Serce Cienia', 'Gwiezdny Wisiorek']
    }
  };

  const prefixes = {
    common: ['', 'Prosty ', 'Stary ', 'Podróżny '],
    rare: ['Hartowany ', 'Srebrzysty ', 'Zaprzysiężony ', 'Księżycowy ', 'Wędrowca: '],
    epic: ['Pradawny ', 'Płomienny ', 'Zagubiony ', 'Królewski ', 'Pieczęcią Cięty '],
    legendary: ['Aetheryjski ', 'Nieśmiertelny ', 'Koronny ', 'Z Pierwszego Świtu ']
  };

  let itemSeq = 1;
  function rnd(rng) { return typeof rng === 'function' ? rng() : Math.random(); }
  function pick(arr, rng) { return arr[Math.floor(rnd(rng) * arr.length) % arr.length]; }

  function rollRarity(tier, rng, bonus = 0) {
    const r = rnd(rng) * 100 - bonus;
    if (r < 2.5 + tier * 1.1) return 'legendary';
    if (r < 10 + tier * 3.0) return 'epic';
    if (r < 40 + tier * 2.5) return 'rare';
    return 'common';
  }

  function makeItem(slot, tier, rarity, rng, nameOverride) {
    const rar = rarities[rarity] ? rarity : 'common';
    const info = rarities[rar];
    tier = Math.max(1, Math.min(5, tier || 1));
    const m = info.mult;
    const v = 0.9 + rnd(rng) * 0.22;
    let stats = {};
    if (slot === 'weapon') {
      stats.dmg = Math.max(2, Math.round((4.5 + tier * 3.1) * m * v));
      if (rar !== 'common') stats.crit = Math.round((0.02 + tier * 0.006) * m * 100) / 100;
    } else if (slot === 'armor') {
      stats.hp = Math.max(8, Math.round((16 + tier * 15) * m * v));
      stats.def = Math.max(1, Math.round((2 + tier * 2.2) * m * 0.62 * v));
    } else {
      stats.hp = Math.max(4, Math.round((8 + tier * 6) * m * 0.45));
      stats.mana = Math.max(6, Math.round((10 + tier * 9) * m * v));
      stats.crit = Math.round((0.025 + tier * 0.008) * m * 100) / 100;
    }
    let name = nameOverride;
    if (!name) {
      const base = pick(bases[slot][tier], rng);
      const prefix = pick(prefixes[rar], rng);
      name = (rar === 'common' && prefix === 'Podróżny ' && rnd(rng) < 0.5 ? '' : prefix) + base;
    }
    const power = stats.dmg ? stats.dmg * 2.1 : stats.hp * 0.22 + (stats.def || 0) * 1.7 + (stats.mana || 0) * 0.16 + (stats.crit || 0) * 28;
    return {
      uid: 'it' + (itemSeq++) + '_' + Math.floor(Math.random() * 99999),
      slot, tier, rarity: rar, name, stats,
      value: Math.round((22 + tier * 24) * m * (slot === 'amulet' ? 1.08 : slot === 'weapon' ? 1.0 : 0.92)),
      power: Math.round(power * 10) / 10
    };
  }

  function describeItem(item) {
    const s = item.stats || {};
    const parts = [];
    if (s.dmg) parts.push(`+${s.dmg} obrażeń`);
    if (s.hp) parts.push(`+${s.hp} życia`);
    if (s.def) parts.push(`+${s.def} obrony`);
    if (s.mana) parts.push(`+${s.mana} many`);
    if (s.crit) parts.push(`+${Math.round(s.crit * 100)}% szansy na cios krytyczny`);
    return parts.join(' • ');
  }

  function makeShop(tier, rng) {
    const t = Math.max(1, Math.min(5, tier || 1));
    const gear = [];
    const slots = ['weapon', 'armor', 'amulet'];
    for (const slot of slots) {
      let rar = rnd(rng) < 0.35 ? 'epic' : 'rare';
      if (t >= 4 && rnd(rng) < 0.25) rar = 'legendary';
      const it = makeItem(slot, t, rar, rng);
      it.price = Math.round(it.value * 2.35);
      gear.push(it);
    }
    return {
      potionPrice: 26 + t * 3,
      gear
    };
  }

  CG.data.items = { rarities, slotInfo, makeItem, describeItem, rollRarity, makeShop, bases };
})();
