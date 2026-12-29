/* Pixel icon system: tiny crisp SVG sprites rendered as data URIs. */
(function () {
  const cache = new Map();

  const T = {
    log:     ["..kkkk..", ".kaaaak.", "kaacccak", "kacbbcak", "kacbbcak", "kaacccak", ".kaaaak.", "..kkkk.."],
    ore:     ["........", "..kkkk..", ".kabbk..", "kabdcbk.", "kabccbbk", ".kabbbk.", "..kkkk..", "........"],
    bar:     ["........", "..kkkk..", ".kcccck.", "kcccccak", "kabbbbbk", "kbbbbbak", ".kkkkkk.", "........"],
    fish:    [".........", "..kkkk...", ".kcccckk.", "kcwcccbck", "kccccbbck", ".kbbbbkk.", "..kkkk...", "........."],
    shrimp:  ["........", "..kkkk..", ".kcccck.", "kcwccck.", "kccbbbk.", ".kbbbk..", "..kkk...", "........"],
    grain:   ["...k....", "..kck...", "..kck.k.", ".kckkkck", ".kckccck", "..kccck.", "..kcck..", "...kk..."],
    seed:    ["........", "...kk...", "..kcck..", ".kcbbck.", ".kcbcck.", "kccbcck.", ".kkkkk..", "........"],
    herb:    ["........", "...kk...", "..kcck..", ".kcckck.", ".kckcck.", "..kcck..", "...kk...", "........"],
    flower:  ["...kk...", "..kddk..", ".kddddk.", "..kddk..", "...kk...", "..kck...", ".kck....", "kck....."],
    fruit:   ["........", "...kk...", "..kcck..", ".kcwcck.", "kccccbbk", "kcccbbbk", ".kbbbbk.", "..kkkk.."],
    egg:     ["........", "...kkk..", "..kccck.", ".kcwcck.", ".kcccck.", "kccccbbk", "kbbbbbbk", ".kkkkkk."],
    feather: [".....kk.", "....kcck", "...kccbk", "..kccbk.", ".kccbk..", ".kcbbk..", "kckbk...", ".kk....."],
    honey:   ["...kk...", "..kkkk..", "..kddk..", ".kkkkkk.", ".kddddk.", ".kdwddk.", "..kddk..", "...kk..."],
    wool:    ["........", "..kkkk..", ".kcccck.", "kcwccck.", "kcccccck", ".kcccck.", "..kkkk..", "........"],
    milk:    ["..kkkk..", "..kbbk..", "..kbbk..", ".kkcckk.", ".kcwcck.", ".kcccck.", ".kbbbbk.", "..kkkk.."],
    bowl:    ["........", "........", "kkkkkkkk", "kddddddk", "kdbccbdk", ".kbbbbk.", "..kkkk..", "........"],
    skewer:  ["....k...", "..kck...", "..kck...", ".kcddk..", ".kcddk..", "..kck...", "..kbk...", "..kk...."],
    bread:   ["........", "..kkkk..", ".kcccck.", "kcdccdck", "kcccccck", "kbbbbbbk", ".kkkkkk.", "........"],
    cake:    ["...kk...", "..kddk..", ".kkkkkk.", ".kwwwwk.", ".kbbbbk.", ".kwwwwk.", ".kkkkkk.", "........"],
    potion:  ["...kk...", "..kbbk..", "..kbbk..", ".kkcckk.", ".kcwcck.", ".kcccck.", ".kbbbbk.", "..kkkk.."],
    vial:    ["..kkkk..", "..kbbk..", "..kbbk..", "..kbbk..", ".kkcckk.", ".kcccck.", ".kbbbbk.", "..kkkk.."],
    sword:   ["......kk", ".....kcck", "....kcck.", "...kcck..", "kk.kck...", ".kbbk....", "..kbbk...", "...kk...."],
    armor:   ["........", "kkkkkkkk", "kcckkcck", "kcckkcck", "kbbbbbbk", ".kbbbbk.", ".kbbbbk.", "..kkkk.."],
    ring:    ["..kkkk..", ".kcccck.", "kc.kk.ck", "kckddkck", "kckddkck", "kc.kk.ck", ".kcccck.", "..kkkk.."],
    amulet:  ["...kk...", "..kbbk..", ".kkbbkk.", "kckddkck", "kckddkck", ".kkddkk.", "..kddk..", "...kk..."],
    gel:     ["........", "...kk...", "..kcck..", ".kcwcck.", "kcccccck", "kcbcccck", ".kbbbbk.", "..kkkk.."],
    claw:    ["...kk...", "..kcck..", "..kcck..", "..kbbk..", ".kbbbk..", ".kbbk...", "kbbk....", ".kk....."],
    pelt:    ["........", "kk....kk", "kckkkkck", "kcccccck", "kcbccbck", ".kbbbbk.", "..kkkk..", "........"],
    bone:    ["........", ".kk..kk.", "kcckkcck", ".kcccck.", ".kcccck.", "kcckkcck", ".kk..kk.", "........"],
    core:    ["..kkkk..", ".kcccck.", "kcwddcck", "kcddddbk", "kcddddbk", "kcbddcbk", ".kbbbbk.", "..kkkk.."],
    scale:   ["........", "..kkkk..", ".kcdcck.", "kcwcdcck", "kccdccbk", ".kbbcbbk", "..kbbk..", "...kk..."],
    relic:   ["..kkkk..", ".kcccck.", "kcwccdck", "kccddcck", "kcwccdck", "kccddcck", ".kbbbbk.", "..kkkk.."],
    card:    ["kkkkkkkk", "kcccccck", "kcwbbdck", "kcbddbck", "kcbdbbck", "kcbbbbck", "kkkkkkkk", "........"],
    gem:     ["..kkkk..", ".kcdcck.", "kcwcdcck", "kccdccck", ".kcccck.", "..kcck..", "...kk...", "........"],
    mushroom:["..kkkk..", ".kcddck.", "kcdwwdck", ".kkbbkk.", "..kbbk..", "..kbbk..", "..kbbk..", "..kkkk.."],
    cloth:   ["........", "kkk..kkk", "kcckkcck", "kcccccck", ".kbbbbk.", ".kbbbbk.", "..kkkk..", "........"]
  };

  function hexToRgb(hex) {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(x => x + x).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function mix(hex, target, amount) {
    const [r, g, b] = hexToRgb(hex);
    const t = target === 'light' ? [255, 255, 255] : [16, 10, 28];
    const out = [r, g, b].map((v, i) => Math.round(v + (t[i] - v) * amount));
    return '#' + out.map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
  }

  function svgFromRows(rows, palette) {
    const w = Math.max(...rows.map(r => r.length)), h = rows.length;
    let rects = '';
    rows.forEach((row, y) => {
      let x = 0;
      while (x < row.length) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') { x++; continue; }
        let x2 = x + 1;
        while (x2 < row.length && row[x2] === ch) x2++;
        const col = palette[ch] || palette.k || '#888';
        rects += `<rect x="${x}" y="${y}" width="${x2 - x}" height="1" fill="${col}"/>`;
        x = x2;
      }
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${rects}</svg>`;
  }

  function store(id, rows, palette) {
    const uri = 'data:image/svg+xml,' + encodeURIComponent(svgFromRows(rows, palette)).replace(/'/g, '%27');
    cache.set(id, uri);
  }

  function register(id, tpl, colors) {
    const rows = typeof tpl === 'string' ? T[tpl] : tpl;
    if (!rows) {
      if (typeof tpl === 'string' && cache.has(tpl)) { cache.set(id, cache.get(tpl)); return; }
      console.warn('Brak ikony:', id, tpl);
      store(id, T.core, { k: '#1a1328', a: '#8a8aa0', b: '#555566', c: '#c0c0d0', d: '#c0c0d0', w: '#ffffff' });
      return;
    }
    let a, b, c, d;
    if (Array.isArray(colors)) { [a, b, c, d] = colors; }
    else { a = colors.a; b = colors.b; c = colors.c; d = colors.d; }
    a = a || '#8a8aa0'; b = b || mix(a, 'dark', 0.32); c = c || mix(a, 'light', 0.34); d = d || c;
    store(id, rows, { k: '#1a1328', a, b, c, d, w: '#ffffff' });
  }

  function registerUI(id, rows) {
    store(id, rows, {
      k: '#1a1328', a: '#f6b94a', b: '#b97828', c: '#ffe09a', d: '#f6b94a',
      g: '#f6b94a', w: '#ffffff', s: '#7ddcff', r: '#ff8d9b', m: '#7ee08b', p: '#b9a0ff', n: '#b98552', t: '#6d4f34'
    });
  }

  // --- UI icons (10x10) ---
  registerUI('seed', T.seed);
  registerUI('logo', ["....kkkk....", "...kggggk...", "..kggggggk..", ".kggkkkkggk.", "kggkggggkggk", "kggkgwwgkggk", ".kgkggggkgk.", "..kggggggk..", "...kggggk...", "....kbbk....", "....kbbk....", "...kkbbkk..."]);
  registerUI('axe', ["....kkkk..", "...kaaaak.", "..kaaaaak.", "..kaaaak..", "..kkkak...", "....knk...", "...knk....", "..knk.....", ".knk......", "kkk......."]);
  registerUI('pick', ["..kkkkkk..", ".kaaaaaak.", "kaaakkaaak", "kkk.kk.kkk", "....kk....", "...knk....", "...knk....", "...knk....", "...knk....", "...kkk...."]);
  registerUI('fish', ["..........", "...kkkk...", "..kcccck.k", ".kcwcccakk", ".kcccccbbk", "..kbbbbkk.", "...kkkk...", ".........."]);
  registerUI('sprout', ["....kk....", "...kmk....", ".kkkmkkk..", "kmmmkmmmk.", "kmmmmmmmk.", ".kkkmkkk..", "...kmk....", "...kmk....", "..kkkkk...", ".........."]);
  registerUI('pot', ["..kkkkkk..", ".kaaaaaak.", "kkkkkkkkkk", "..kbbbbk..", ".kbccccbk.", ".kbcddcbk.", ".kbbbbbbk.", "..kbbbbk..", "...kkkk...", ".........."]);
  registerUI('anvil', ["kkkkkkkkkk", "kbbbbbbbbk", "kkkkbbkkkk", "...kbbk...", "...kbbk...", "..kkbbkk..", ".kaaaaaak.", ".kkkkkkkk.", "..........", ".........."]);
  registerUI('flask', ["...kkkk...", "....kk....", "...kcck...", "...kcck...", "..kkbbkk..", ".kbbbbbbk.", ".kbddddbk.", ".kbbbbbbk.", "..kkkkkk..", ".........."]);
  registerUI('paw', [".kk....kk.", "kbbk..kbbk", "kbbk..kbbk", ".kk.kk.kk.", "..kbbbbk..", ".kbbbbbbk.", ".kbbbbbbk.", "..kbbbbk..", "...kkkk...", ".........."]);
  registerUI('swords', ["kk......kk", "kbk....kck", ".kbk..kck.", "..kbkkck..", "...kkkk...", "...kkkk...", "..kckkbk..", ".kck..kbk.", "kck....kbk", "kk......kk"]);
  registerUI('scroll', [".kkkkkkkk.", "kcccccccck", "kckkkkkkck", "kcccccccck", "kckkkkkkck", "kcccccccck", "kckkkkkkck", "kcccccccck", ".kkkkkkkk.", ".........."]);
  registerUI('book', [".kkkkkkkk.", "kcccccccck", "kckkkkkkck", "kcccccccck", "kckkkkkkck", "kcccccccck", "kckkkkkkck", "kcccccccck", "kbbbbbbbbk", ".kkkkkkkk."]);
  registerUI('cart', ["kk........", "kbkkkkkkk.", ".kbbbbbbk.", ".kbdbdbdk.", ".kbbbbbbk.", "..kbbbbk..", "..kk..kk..", ".kbbk.kbbk", ".kkkk.kkkk", ".........."]);
  registerUI('bag', ["....kk....", "...k..k...", "..kkkkkk..", ".kcccccck.", "kcbccccbck", "kcbcddcbck", "kcbccccbck", "kcbccccbck", ".kbbbbbbk.", "..kkkkkk.."]);
  registerUI('journal', [".kkkkkkkk.", "kcccccccck", "kckkkkkkck", "kccbbbbcck", "kckkkkkkck", "kccbbbbcck", "kckkkkkkck", "kcccccccck", ".kkkkkkkk.", ".........."]);
  registerUI('menu', ["..........", "..kkkkkk..", "..........", "..kkkkkk..", "..........", "..kkkkkk..", "..........", "..........", "..........", ".........."]);
  registerUI('close', ["kk......kk", "kkk....kkk", ".kkk..kkk.", "..kkkkkk..", "...kkkk...", "...kkkk...", "..kkkkkk..", ".kkk..kkk.", "kkk....kkk", "kk......kk"]);
  registerUI('coin', ["..kkkkkk..", ".kggggggk.", "kggddddggk", "kgdggggdgk", "kgdgddgdgk", "kgdgddgdgk", "kgdggggdgk", "kggddddggk", ".kggggggk.", "..kkkkkk.."]);
  registerUI('spark', ["....kk....", "...kddk...", "..kdccdk..", ".kdcwwcdk.", "kdcwwwwcdk", "kdcwwwwcdk", ".kdcwwcdk.", "..kdccdk..", "...kddk...", "....kk...."]);
  registerUI('gear', ["...kkkk...", ".k.kbbk.k.", "kkkkbbkkkk", ".kbbbbbbk.", ".kbbkkbbk.", ".kbbkkbbk.", ".kbbbbbbk.", "kkkkbbkkkk", ".k.kbbk.k.", "...kkkk..."]);
  registerUI('sound', ["....kk....", "...kbk.kk.", "..kbbk.kck", "kkkbbk.kck", "kbbbbk.kck", "kbbbbk.kck", "kkkbbk.kck", "..kbbk.kck", "...kbk.kk.", "....kk...."]);
  registerUI('clock', ["..kkkkkk..", ".kcccccck.", "kccckcccck", "kccckcccck", "kccckcccck", "kccckkkcck", "kcccccccck", "kcccccccck", ".kbbbbbbk.", "..kkkkkk.."]);
  registerUI('lock', ["...kkkk...", "..kbbbbk..", "..kb..bk..", ".kkkkkkkk.", ".kcccccck.", ".kcckkcck.", ".kcckkcck.", ".kcccccck.", ".kkkkkkkk.", ".........."]);
  registerUI('check', [".........k", "........kk", ".......kck", "k.....kck.", "kk...kck..", "kck.kck...", ".kckkk....", "..kck.....", "...k......", ".........."]);
  registerUI('heart', ["..kk..kk..", ".kcckkcck.", "kcwccccck.", "kcccccccbk", "kcccccccbk", ".kcccccbk.", "..kcccbk..", "...kcbk...", "....kk....", ".........."]);
  registerUI('shield', [".kkkkkkkk.", "kcccccccck", "kccddddcck", "kccddddcck", "kcccccccck", ".kcccccck.", "..kcccck..", "...kcck...", "....kk....", ".........."]);
  registerUI('bolt', [".....kkk..", "....kcck..", "...kcck...", "..kcckkkk.", ".kcccccck.", ".kkkkcck..", "....kck...", "...kck....", "..kck.....", "..kk......"]);
  registerUI('clover', ["..kkkk....", ".kcccck.kk", ".kcccckkck", "..kccckcck", "kk.kcccck.", "kcckcccck.", "kccccckck.", ".kcccckk..", "..kkkk....", ".........."]);
  registerUI('info', ["..kkkkkk..", ".kcccccck.", "kccckkccck", "kcccccccck", "kcckkcccck", "kccckcccck", "kccckcccck", "kccckcccck", ".kcccccck.", "..kkkkkk.."]);
  registerUI('trash', ["..kkkkkk..", ".k......k.", "kkkkkkkkkk", ".kbbbbbbk.", ".kbckkcbk.", ".kbcbbcbk.", ".kbcbbcbk.", ".kbcbbcbk.", ".kbbbbbbk.", "..kkkkkk.."]);
  registerUI('trophy', ["kkkkkkkkkk", "kggggggggk", "kkggggggkk", ".kkggggkk.", "..kggggk..", "...kggk...", "....kk....", "...kggk...", "..kggggk..", "..kkkkkk.."]);
  registerUI('pawprint', [".kk....kk.", "kbbk..kbbk", "kbbk..kbbk", ".kk.kk.kk.", "..kbbbbk..", ".kbbbbbbk.", ".kbbbbbbk.", "..kbbbbk..", "...kkkk...", ".........."]);
  registerUI('globe', ["...kkkk...", ".kkcccckk.", ".kcckkcck.", "kcckcckcck", "kcckcckcck", "kcckcckcck", "kcckcckcck", ".kcckkcck.", ".kkcccckk.", "...kkkk..."]);
  registerUI('users', ["..kk..kk..", ".kcckkcck.", ".kcckkcck.", "..kk..kk..", ".kkkkkkkk.", "kcccccccck", "kcckkkkcck", "kcck..kcck", "kbbk..kbbk", ".kk....kk."]);
  registerUI('chat', ["kkkkkkkkkk", "kcccccccck", "kckkkkkkck", "kcccccccck", "kckkkkkkck", "kcccccccck", ".kkkkkkkk.", "..kcck....", "..kck.....", "..kk......"]);
  registerUI('crown', ["..........", "k..k..k..k", "kk.k..k.kk", "kcckcckcck", "kcccccccck", "kcdcccdcck", "kcccccccck", "kkkkkkkkkk", "kbbbbbbbbk", "kkkkkkkkkk"]);
  registerUI('expand', ["kk......kk", "kck....kck", "kcc....cck", "kc......ck", "..........", "..........", "kc......ck", "kcc....cck", "kck....kck", "kk......kk"]);

  window.Icons = {
    register,
    html(id, cls) {
      const uri = cache.get(id);
      if (!uri) return '';
      return `<span class="pico ${cls || ''}" style="background-image:url(&quot;${uri}&quot;)" role="img" aria-hidden="true"></span>`;
    },
    has(id) { return cache.has(id); },
    url(id) { return cache.get(id) || ''; },
    apply(root) {
      (root || document).querySelectorAll('[data-icon]').forEach(el => {
        const uri = cache.get(el.getAttribute('data-icon'));
        if (uri) el.style.backgroundImage = `url("${uri}")`;
      });
    }
  };
})();
