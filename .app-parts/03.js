
  /* ============================================================
     Osiągnięcia i metryki
     ============================================================ */
  function countMasteredEl() { return ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) >= 3).length; }
  function countMasteredCp() { return COMPOUNDS.filter(c => (state.masteryCp[c.f] || 0) >= 3).length; }
  function metricValue(metric) {
    switch (metric) {
      case 'correct': return state.correct;
      case 'bestCombo': return state.bestCombo;
      case 'viewed': return state.viewed.length;
      case 'masteredEl': return countMasteredEl();
      case 'masteredCp': return countMasteredCp();
      case 'formulaCorrect': return state.formulaCorrect;
      case 'perfectRounds': return state.perfectRounds;
      case 'flawless': return state.flawless;
      case 'dailyBest': return state.dailyBest;
      case 'typeCorrect': return state.typeCorrect;
      case 'findCorrect': return state.findCorrect;
      case 'pairsCompleted': return state.pairsCompleted;
      case 'challengeCorrect': return state.challengeCorrect;
      case 'level': return levelFromXp(state.xp);
      default: return 0;
    }
  }
  function checkAchievements(showToasts = true) {
    const unlocked = [];
    const beforeLevel = levelFromXp(state.xp);
    let changed = true, guard = 0;
    while (changed && guard < 5) {
      changed = false;
      guard++;
      for (const a of ACHIEVEMENTS) {
        if (state.achievements[a.id]) continue;
        if (metricValue(a.metric) >= a.goal) {
          state.achievements[a.id] = Date.now();
          unlocked.push(a);
          state.xp += ACHIEVEMENT_XP;
          changed = true;
        }
      }
    }
    if (unlocked.length) {
      saveState();
      if (showToasts) {
        const inGame = !!game && !game.finished;
        unlocked.forEach((a, i) => {
          window.setTimeout(() => {
            playSound('ach');
            showToast({
              title: 'Nowe osiągnięcie!', name: a.name,
              desc: `${a.desc} · +${ACHIEVEMENT_XP} XP`, icon: a.icon, type: 'ach',
              duration: inGame ? 2600 : 4200
            });
          }, i * 160);
        });
        const afterLevel = levelFromXp(state.xp);
        if (afterLevel > beforeLevel) {
          window.setTimeout(() => {
            playSound('level');
            showToast({
              title: 'Nowy poziom!', name: `Poziom ${afterLevel} — ${titleForLevel(afterLevel)}`,
              desc: 'Awansowałeś wyżej dzięki osiągnięciom!', icon: 'bolt', type: 'ach'
            });
          }, unlocked.length * 160 + 60);
        }
      }
      updateTopbar();
    }
    return unlocked;
  }
  function commit() {
    saveState();
    const unlocked = checkAchievements(true);
    updateTopbar();
    return unlocked;
  }
  function ensureModeStat(id) {
    if (!state.modeStats[id] || typeof state.modeStats[id] !== 'object') {
      state.modeStats[id] = { played: 0, correct: 0, total: 0, best: 0 };
    }
    return state.modeStats[id];
  }

  /* ============================================================
     Widoki / nawigacja
     ============================================================ */
  function showView(view, opts = {}) {
    if (!VALID_VIEWS.includes(view)) view = 'home';
    if (view === 'game') {
      if (!game) view = 'home';
    }
    if (view !== 'game') {
      clearAllGameTimers();
      game = null;
      modalPausesGame = false;
      closeModal(false);
      document.body.classList.remove('in-game');
    }
    currentView = view;
    $$('.view').forEach(sec => sec.classList.toggle('active', sec.dataset.view === view));
    $$('.nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.nav === view));
    $$('.bottom-nav button').forEach(btn => btn.classList.toggle('active', btn.dataset.nav === view));
    if (view === 'home') renderHome();
    else if (view === 'table') { applyTableVisuals(); }
    else if (view === 'modes') renderModes();
    else if (view === 'formulas') renderFormulas();
    else if (view === 'progress') renderProgress();
    if (!opts.keepHash) {
      try { window.history.replaceState(null, '', '#' + view); } catch (err) { /* ignore */ }
    }
    if (!opts.keepScroll) window.scrollTo(0, 0);
  }

  /* ============================================================
     Tablica Mendelejewa — budowa i kolorowanie
     ============================================================ */
  const tableState = { query: '', color: 'cat', filter: null };

  function colorForElement(el, mode) {
    if (mode === 'state') return STATE_COLORS[el.state] || '#94a3b8';
    if (mode === 'block') return BLOCK_COLORS[el.block] || '#94a3b8';
    if (mode === 'mastery') return MASTERY_COLORS[Math.min(3, state.masteryEl[el.z] || 0)];
    return CATEGORIES[el.cat].color;
  }
  function buildTable(container, opts = {}) {
    const gameMode = !!opts.gameMode;
    const frag = document.createDocumentFragment();
    for (let g = 1; g <= 18; g++) {
      const label = document.createElement('div');
      label.className = 'g-label';
      label.style.gridRow = '1';
      label.style.gridColumn = String(g);
      label.textContent = String(g);
      frag.appendChild(label);
    }
    const cells = [];
    ELEMENTS.forEach(el => {
      let row, col;
      if (el.cat === 'lanthanide') { row = 10; col = el.z - 54; }
      else if (el.cat === 'actinide') { row = 11; col = el.z - 86; }
      else { row = el.period + 1; col = el.group; }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'el-tile';
      btn.style.gridRow = String(row);
      btn.style.gridColumn = String(col);
      btn.style.setProperty('--tc', CATEGORIES[el.cat].color);
      if (gameMode) {
        btn.dataset.z = String(el.z);
        btn.setAttribute('aria-label', `Pierwiastek o liczbie atomowej ${el.z}`);
      } else {
        btn.dataset.el = String(el.z);
        btn.title = `${el.z} · ${el.symbol} · ${el.name}`;
        btn.setAttribute('aria-label', `${el.name}, symbol ${el.symbol}, liczba atomowa ${el.z}`);
      }
      btn.innerHTML = `<span class="num">${el.z}</span><span class="sym">${esc(el.symbol)}</span>` +
        (gameMode ? '' : `<span class="nm">${esc(el.name)}</span>`);
      frag.appendChild(btn);
      cells.push(btn);
    });
    [{ col: 3, row: 7, range: '57–71', name: 'Lantanowce' }, { col: 3, row: 8, range: '89–103', name: 'Aktynowce' }].forEach(p => {
      const d = document.createElement('div');
      d.className = 'el-tile el-placeholder';
      d.style.gridRow = String(p.row);
      d.style.gridColumn = String(p.col);
      d.innerHTML = `<span class="ph-range">${p.range}</span><span class="nm">${p.name}</span>`;
      frag.appendChild(d);
    });
    container.innerHTML = '';
    container.appendChild(frag);
    return cells;
  }
  function matchTableFilter(el, filter) {
    if (!filter) return true;
    if (tableState.color === 'cat') return el.cat === filter;
    if (tableState.color === 'state') return el.state === filter;
    if (tableState.color === 'block') return el.block === filter;
    return true;
  }
  function activeFilterLabel() {
    if (!tableState.filter) return '';
    if (tableState.color === 'cat') return CATEGORIES[tableState.filter] ? CATEGORIES[tableState.filter].name : tableState.filter;
    if (tableState.color === 'state') return STATE_LABELS[tableState.filter] || tableState.filter;
    if (tableState.color === 'block') return 'blok ' + tableState.filter;
    return '';
  }
  function applyTableVisuals() {
    const raw = tableState.query.trim();
    const q = norm(raw);
    const filter = tableState.filter;
    lastTableMatches = [];
    tableTiles.forEach(tile => {
      const el = BY_Z[Number(tile.dataset.el)];
      if (!el) return;
      const match = (!q || norm(el.search).includes(q)) && matchTableFilter(el, filter);
      if (match) lastTableMatches.push(el);
      tile.classList.toggle('is-dim', !match);
      tile.classList.toggle('is-match', match && !!(q || filter));
      tile.classList.toggle('is-mastered', (state.masteryEl[el.z] || 0) >= 3);
      tile.style.setProperty('--tc', colorForElement(el, tableState.color));
    });
    const placeholders = $$('#ptable .el-placeholder');
    placeholders.forEach(p => p.classList.toggle('is-dim', !!(q || filter)));
    const status = $('#table-status');
    if (!status) return;
    if (!raw && !filter) {
      status.hidden = true;
      status.innerHTML = '';
      return;
    }
    status.hidden = false;
    let text;
    const n = lastTableMatches.length;
    if (n === 0) {
      text = 'Brak pierwiastków spełniających podane kryteria.';
    } else if (n <= 6) {
      const list = lastTableMatches.map(el => `<b>${esc(el.name)}</b> (${esc(el.symbol)})`).join(', ');
      text = `Pasuje ${n} ${plural(n, 'pierwiastek', 'pierwiastki', 'pierwiastków')}: ${list}.`;
    } else {
      text = `Pasuje <b>${n}</b> z 118 pierwiastków` +
        (filter ? ` · filtr: <b>${esc(activeFilterLabel())}</b>` : '') +
        (raw ? ` · szukana fraza: „${esc(raw)}”` : '') + '.';
    }
    status.innerHTML = `<span>${text}</span><button class="btn btn-ghost btn-sm" type="button" data-table-clear>${ic('close')} Wyczyść filtry</button>`;
  }
  function buildLegend() {
    const wrap = $('#table-legend');
    if (!wrap) return;
    const mode = tableState.color;
    let items = [];
    if (mode === 'cat') {
      items = Object.keys(CATEGORIES).map(key => ({
        key, label: CATEGORIES[key].name, color: CATEGORIES[key].color,
        count: ELEMENTS.filter(e => e.cat === key).length, clickable: true
      }));
    } else if (mode === 'state') {
      items = Object.keys(STATE_LABELS).map(key => ({
        key, label: STATE_LABELS[key], color: STATE_COLORS[key],
        count: ELEMENTS.filter(e => e.state === key).length, clickable: true
      }));
    } else if (mode === 'block') {
      items = Object.keys(BLOCK_COLORS).map(key => ({
        key, label: 'Blok ' + key, color: BLOCK_COLORS[key],
        count: ELEMENTS.filter(e => e.block === key).length, clickable: true
      }));
    } else {
      items = [
        { label: '0/3 — do nauki', color: MASTERY_COLORS[0], count: ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) === 0).length },
        { label: '1/3 — początek', color: MASTERY_COLORS[1], count: ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) === 1).length },
        { label: '2/3 — blisko', color: MASTERY_COLORS[2], count: ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) === 2).length },
        { label: '3/3 — opanowany', color: MASTERY_COLORS[3], count: ELEMENTS.filter(e => (state.masteryEl[e.z] || 0) >= 3).length }
      ];
    }
    wrap.innerHTML = items.map(it => {
      if (it.clickable) {
        const active = tableState.filter === it.key;
        return `<button type="button" class="legend-chip clickable${active ? ' is-active' : ''}" data-table-filter="${esc(it.key)}" ` +
          `style="--dot:${it.color}" aria-pressed="${active}"><span class="dot"></span>${esc(it.label)} <span class="cnt">${it.count}</span></button>`;
      }
      return `<span class="legend-chip" style="--dot:${it.color}"><span class="dot"></span>${esc(it.label)} <span class="cnt">${it.count}</span></span>`;
    }).join('');
  }
  function setTableColor(color) {
    if (!['cat', 'state', 'block', 'mastery'].includes(color)) return;
    tableState.color = color;
    tableState.filter = null;
    const table = $('#ptable');
    if (table) table.dataset.color = color;
    $$('#table-color-modes button').forEach(b => b.classList.toggle('active', b.dataset.color === color));
    applyTableVisuals();
    buildLegend();
    playSound('click');
  }
  function clearTableFilters() {
    tableState.query = '';
    tableState.filter = null;
    const input = $('#table-search');
    if (input) input.value = '';
    const clearBtn = $('#table-search-clear');
    if (clearBtn) clearBtn.hidden = true;
    applyTableVisuals();
    buildLegend();
  }
  function initTable() {
    const table = $('#ptable');
    if (!table) return;
    tableTiles = buildTable(table);
    applyTableVisuals();
    buildLegend();
  }
