
  /* ============================================================
     Gra — stan i budowa pytań
     ============================================================ */
  let game = null;

  function uniqueDistractors(target, pool, all, keyFn, n = 3, nearFn = null) {
    const used = new Set([keyFn(target)]);
    const out = [];
    const tryAdd = list => {
      for (const item of shuffle(list)) {
        if (out.length >= n) break;
        if (item === target) continue;
        const k = keyFn(item);
        if (used.has(k)) continue;
        used.add(k);
        out.push(item);
      }
    };
    if (nearFn) tryAdd(pool.filter(nearFn));
    tryAdd(pool);
    if (out.length < n) tryAdd(all);
    return out;
  }
  function finalizeChoice(correctItem, distractors, renderOption, keyFor, base) {
    const opts = [correctItem].concat(distractors).map(item => ({ item, html: renderOption(item), key: keyFor(item) }));
    const shuffled = shuffle(opts);
    return Object.assign({}, base, {
      kind: 'choice',
      options: shuffled.map(o => ({ html: o.html })),
      correctIndex: shuffled.findIndex(o => o.key === keyFor(correctItem) && o.item === correctItem)
    });
  }
  function elementFactHtml(el) {
    const cat = CATEGORIES[el.cat];
    return `To <b>${esc(el.name)} (${esc(el.symbol)})</b> — ${esc(cat.name.toLowerCase())}, liczba atomowa ${el.z}. ${esc(el.fact)}`;
  }
  function compoundFactHtml(c) {
    const cat = COMPOUND_CATS[c.c];
    return `<b>${formulaHtml(c.f)}</b> to ${esc(c.n)}` + (c.alt ? ` (inaczej: ${esc(c.alt)})` : '') +
      ` — ${esc(cat.name.toLowerCase())}. ${esc(c.d)}`;
  }
  function buildElementQuestion(qtype, el, pool) {
    const cat = CATEGORIES[el.cat];
    const base = { qtype, topic: 'element', target: el, explainHtml: elementFactHtml(el) };
    if (qtype === 'sym2name') {
      const distractors = uniqueDistractors(el, pool, ELEMENTS, e => e.name, 3);
      return finalizeChoice(el, distractors, e => esc(e.name), e => e.name, Object.assign({}, base, {
        kicker: 'Symbol → Nazwa', kickerIcon: 'tag',
        promptHtml: `<div class="q-tile" style="--tc:${cat.color}"><span class="q-tile-num">${el.z}</span><span class="q-tile-sym">${esc(el.symbol)}</span></div>`,
        promptText: 'Jaki pierwiastek kryje się pod tym symbolem?', bylineHtml: '',
        correctHtml: `<b>${esc(el.name)}</b> (${esc(el.symbol)})`, correctPlain: `${el.name} (${el.symbol})`,
        shortQ: `${el.symbol} → ?`, mono: false
      }));
    }
    if (qtype === 'name2sym') {
      const distractors = uniqueDistractors(el, pool, ELEMENTS, e => e.symbol, 3);
      return finalizeChoice(el, distractors, e => esc(e.symbol), e => e.symbol, Object.assign({}, base, {
        kicker: 'Nazwa → Symbol', kickerIcon: 'swap',
        promptHtml: `<div class="q-name">${esc(el.name)}</div>`,
        promptText: 'Wybierz symbol chemiczny tego pierwiastka.', bylineHtml: '',
        correctHtml: `<b>${esc(el.symbol)}</b> — ${esc(el.name)}`, correctPlain: `${el.symbol} (${el.name})`,
        shortQ: `${el.name} → ?`, mono: true
      }));
    }
    if (qtype === 'atomic') {
      const distractors = uniqueDistractors(el, pool, ELEMENTS, e => e.name, 3, e => e.z !== el.z && Math.abs(e.z - el.z) <= 12);
      return finalizeChoice(el, distractors, e => `<span class="opt-sym">${esc(e.symbol)}</span>${esc(e.name)}`, e => e.name, Object.assign({}, base, {
        kicker: 'Liczba atomowa', kickerIcon: 'hash',
        promptHtml: `<div class="q-atomic"><span>Z =</span><b>${el.z}</b></div>`,
        promptText: 'Który pierwiastek ma tę liczbę atomową?', bylineHtml: '',
        correctHtml: `<b>${esc(el.name)}</b> (${esc(el.symbol)})`, correctPlain: `${el.name} (${el.symbol})`,
        shortQ: `Z = ${el.z}`, mono: false
      }));
    }
    if (qtype === 'type-sym') {
      return Object.assign({}, base, {
        kind: 'typed', acceptLower: [el.symbol.toLowerCase()],
        kicker: 'Wpisz symbol', kickerIcon: 'keyboard',
        promptHtml: `<div class="q-name">${esc(el.name)}</div>`,
        promptText: 'Wpisz symbol chemiczny tego pierwiastka.',
        bylineHtml: `<span>Liczba atomowa: <b>${el.z}</b></span><span>Kategoria: <b>${esc(cat.name)}</b></span>`,
        correctHtml: `<b>${esc(el.symbol)}</b> — ${esc(el.name)}`, correctPlain: `${el.symbol} (${el.name})`,
        shortQ: `Symbol dla: ${el.name}`
      });
    }
    if (qtype === 'find-table') {
      return Object.assign({}, base, {
        kind: 'table', kicker: 'Znajdź na tablicy', kickerIcon: 'target',
        correctHtml: `<b>${esc(el.name)}</b> (${esc(el.symbol)})`, correctPlain: `${el.name} (${el.symbol})`,
        shortQ: `Na tablicy: ${el.name}`
      });
    }
    return null;
  }
  function buildCompoundQuestion(qtype, c, pool) {
    const cat = COMPOUND_CATS[c.c];
    const base = { qtype, topic: 'compound', target: c, explainHtml: compoundFactHtml(c) };
    if (qtype === 'formula2name') {
      const distractors = uniqueDistractors(c, pool, COMPOUNDS, x => x.n, 3);
      return finalizeChoice(c, distractors, x => esc(x.n), x => x.n, Object.assign({}, base, {
        kicker: 'Wzór → Nazwa', kickerIcon: 'flask',
        promptHtml: `<div class="q-formula">${formulaHtml(c.f)}</div>`,
        promptText: 'Jaki związek chemiczny kryje się pod tym wzorem?',
        bylineHtml: `<span>Kategoria: <b>${esc(cat.name)}</b></span>`,
        correctHtml: `<b>${esc(c.n)}</b> (${formulaHtml(c.f)})`, correctPlain: `${c.n} (${c.f})`,
        shortQ: `${c.f} → ?`, mono: false
      }));
    }
    if (qtype === 'name2formula') {
      const distractors = uniqueDistractors(c, pool, COMPOUNDS, x => x.f, 3);
      return finalizeChoice(c, distractors, x => formulaHtml(x.f), x => x.f, Object.assign({}, base, {
        kicker: 'Nazwa → Wzór', kickerIcon: 'book',
        promptHtml: `<div class="q-name">${esc(c.n)}</div>`,
        promptText: 'Wybierz poprawny wzór sumaryczny tego związku.',
        bylineHtml: `<span>Kategoria: <b>${esc(cat.name)}</b></span>`,
        correctHtml: `<b>${formulaHtml(c.f)}</b> — ${esc(c.n)}`, correctPlain: `${c.f} (${c.n})`,
        shortQ: `${c.n} → ?`, mono: true
      }));
    }
    return null;
  }
  function buildStandardQuestions(mode, presetId) {
    if (mode.topic === 'compound') {
      const res = resolveCompoundPool(presetId);
      const items = pickN(res.pool, ROUND_LENGTH);
      return { questions: items.map(item => buildCompoundQuestion(mode.id, item, res.pool)), fallback: res.fallback };
    }
    const res = resolveElementPool(presetId);
    const items = pickN(res.pool, ROUND_LENGTH);
    const qtype = mode.id;
    return { questions: items.map(item => buildElementQuestion(qtype, item, res.pool)), fallback: res.fallback };
  }
