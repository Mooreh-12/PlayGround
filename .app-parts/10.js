
  /* ============================================================
     Tryb arcade — Wyzwanie 60 sekund
     ============================================================ */
  function startArcadeRound(g) {
    g.style = 'challenge';
    g.total = 0;
    g.index = 0;
    g.timeLeft = ARCADE_TIME;
    g.deadline = Date.now() + ARCADE_TIME * 1000;
    updateGameHeader();
    nextArcadeQuestion();
    startArcadeInterval();
  }
  function nextArcadeQuestion() {
    if (!game || game.finished) return;
    if (game.timeLeft <= 0) { finishRound('time'); return; }
    const scope = game.scope;
    let types;
    if (scope === 'element') types = ['sym2name', 'name2sym', 'atomic', 'type-sym'];
    else if (scope === 'compound') types = ['formula2name', 'name2formula'];
    else types = ['sym2name', 'name2sym', 'atomic', 'formula2name', 'name2formula', 'formula2name', 'name2formula', 'type-sym'];
    let q = null;
    for (let tries = 0; tries < 40 && !q; tries++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const isCompound = type === 'formula2name' || type === 'name2formula';
      const pool = isCompound ? COMPOUNDS : ELEMENTS;
      const item = pool[Math.floor(Math.random() * pool.length)];
      const key = type + ':' + (isCompound ? item.f : item.z);
      if (game.recent.includes(key)) continue;
      q = isCompound ? buildCompoundQuestion(type, item, COMPOUNDS) : buildElementQuestion(type, item, ELEMENTS);
      game.recent.push(key);
      if (game.recent.length > 12) game.recent.shift();
    }
    if (!q) {
      const item = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
      q = buildElementQuestion('sym2name', item, ELEMENTS);
    }
    game.index++;
    game.total = game.index;
    game.current = q;
    game.qState = { firstTry: true, resolved: false, wrongRecorded: false, attempts: 0 };
    game.questionStart = Date.now();
    renderQuestion();
    focusTypedSoon();
    renderHud();
  }
  function scheduleArcadeNext(ok) {
    if (!game) return;
    if (game.arcadeNextId) clearTimeout(game.arcadeNextId);
    game.arcadeNextId = window.setTimeout(() => {
      if (!game || game.finished) return;
      if (game.paused) { scheduleArcadeNext(ok); return; }
      game.arcadeNextId = null;
      nextArcadeQuestion();
    }, ok ? 620 : 1180);
  }

  /* ============================================================
     Tryb pamięci — Dopasuj pary
     ============================================================ */
  function startPairsRound(g) {
    g.style = 'learn';
    const res = resolveElementPool(g.presetId);
    g.presetFallback = res.fallback;
    g.pairsTotal = Math.max(1, Math.min(g.pairsCount, res.pool.length));
    const chosen = shuffle(res.pool).slice(0, g.pairsTotal);
    const cards = [];
    chosen.forEach((el, i) => {
      cards.push({ pairId: i, type: 'sym', el });
      cards.push({ pairId: i, type: 'name', el });
    });
    g.cards = shuffle(cards).map((card, idx) => Object.assign({}, card, { idx, flipped: false, matched: false, badFlash: false }));
    g.pairsFound = 0;
    g.moves = 0;
    g.first = null;
    g.second = null;
    g.locked = false;
    g.correct = 0;
    g.wrong = 0;
    g.answeredCount = 0;
    updateGameHeader();
    renderPairs();
    startPairsInterval();
    if (res.fallback) {
      showToast({
        title: 'Informacja', name: 'Brak błędów w tym zakresie',
        desc: 'Do gry w pary wylosowaliśmy całą tablicę pierwiastków.', icon: 'info', duration: 3200
      });
    }
  }
  function pairCardHtml(card) {
    const classes = ['pair-card'];
    const open = card.flipped || card.matched;
    if (open) classes.push('flipped');
    if (card.type === 'name') classes.push('type-name');
    if (card.matched) classes.push('matched');
    if (card.badFlash) classes.push('wrong-flash');
    let inner;
    if (open) {
      if (card.type === 'sym') {
        inner = `<span class="pc-tag">Symbol</span><span class="pc-sym">${esc(card.el.symbol)}</span><span class="pc-num">${card.el.z}</span>`;
      } else {
        inner = `<span class="pc-tag">Nazwa</span><span class="pc-name">${esc(card.el.name)}</span>`;
      }
    } else {
      inner = `<span class="pair-back">${ic('atom')}<span>Odkryj</span></span>`;
    }
    const aria = card.matched ? 'Dopasowana karta' : open ? 'Odkryta karta' : 'Zakryta karta';
    return `<button class="${classes.join(' ')}" type="button" data-pair="${card.idx}" style="--tc:${CATEGORIES[card.el.cat].color}" aria-label="${aria}">${inner}</button>`;
  }
  function updatePairCard(idx) {
    const grid = $('#pairs-grid');
    if (!grid || !game) return;
    const card = game.cards[idx];
    const old = grid.querySelector(`[data-pair="${idx}"]`);
    if (old && card) old.outerHTML = pairCardHtml(card);
  }
  function renderPairs() {
    if (!game) return;
    const body = $('#game-body');
    if (!body) return;
    const presetName = presetSummary('element', game.presetId);
    body.innerHTML = `<div class="pairs-top glass">
        <div><h3>Znajdź wszystkie pary</h3><p>Połącz symbol pierwiastka z jego nazwą. Kliknij dwie karty, aby sprawdzić, czy tworzą parę.</p></div>
        <span class="cat-chip" style="--tc:${game.mode.color}">${game.pairsTotal} ${plural(game.pairsTotal, 'para', 'pary', 'par')} · ${esc(game.presetFallback ? 'Cała tablica' : presetName)}</span>
      </div>
      <div class="pairs-grid" id="pairs-grid">${game.cards.map(pairCardHtml).join('')}</div>`;
    renderHud();
  }
  function recordPairMatch(el) {
    game.correct = game.pairsFound;
    touchDaily(true);
    state.total++;
    state.correct++;
    game.xpEarned += 8;
    addXp(8);
    commit();
  }
  function handlePairClick(idx) {
    if (!canInteract() || game.mode.kind !== 'pairs') return;
    const card = game.cards[idx];
    if (!card || card.matched || card.flipped || game.locked) return;
    card.flipped = true;
    playSound('flip');
    updatePairCard(idx);
    if (game.first === null) {
      game.first = idx;
      return;
    }
    if (game.second === null) {
      const first = game.cards[game.first];
      game.second = idx;
      game.moves++;
      if (first.pairId === card.pairId) {
        first.matched = true;
        card.matched = true;
        game.pairsFound++;
        game.score += 100;
        recordPairMatch(card.el);
        playSound('correct');
        updatePairCard(first.idx);
        updatePairCard(card.idx);
        game.first = null;
        game.second = null;
        renderHud();
        if (game.pairsFound >= game.pairsTotal) {
          later(() => { if (game && !game.finished) finishRound('complete'); }, 560);
        }
      } else {
        game.locked = true;
        first.badFlash = true;
        card.badFlash = true;
        game.score = Math.max(0, game.score - 10);
        playSound('wrong');
        updatePairCard(first.idx);
        updatePairCard(card.idx);
        renderHud();
        later(() => {
          if (!game || game.finished) return;
          first.flipped = false;
          card.flipped = false;
          first.badFlash = false;
          card.badFlash = false;
          game.first = null;
          game.second = null;
          game.locked = false;
          updatePairCard(first.idx);
          updatePairCard(card.idx);
        }, 880);
      }
    }
  }
