
  /* ============================================================
     Wzory i skróty
     ============================================================ */
  const formulaState = { query: '', cat: 'all' };
  function renderFormulas() {
    const q = norm(formulaState.query.trim());
    const cat = formulaState.cat;
    const list = COMPOUNDS.filter(c => {
      const okCat = cat === 'all' || c.c === cat;
      const okQ = !q || norm(c.search).includes(q);
      return okCat && okQ;
    });
    const mastered = countMasteredCp();
    const progress = $('#formula-progress');
    if (progress) {
      const pct = Math.round(mastered / COMPOUNDS.length * 100);
      progress.innerHTML = `<span class="fp-text"><b>${mastered}</b> z ${COMPOUNDS.length} wzorów opanowanych</span>` +
        `<div class="xp-bar"><span style="width:${pct}%"></span></div>` +
        `<span class="fp-text">${pct}% bazy</span>`;
    }
    const chips = $('#formula-cats');
    if (chips) {
      const all = [{ id: 'all', name: 'Wszystkie', count: COMPOUNDS.length }].concat(
        Object.keys(COMPOUND_CATS).map(id => ({
          id, name: COMPOUND_CATS[id].name, count: COMPOUNDS.filter(c => c.c === id).length
        }))
      );
      chips.innerHTML = all.map(c =>
        `<button type="button" class="filter-chip${formulaState.cat === c.id ? ' active' : ''}" data-formula-cat="${c.id}" aria-pressed="${formulaState.cat === c.id}">` +
        `${esc(c.name)} <span class="cnt">${c.count}</span></button>`
      ).join('');
    }
    const grid = $('#formula-grid');
    if (grid) {
      grid.innerHTML = list.map(c => {
        const cc = COMPOUND_CATS[c.c].color;
        const streak = state.masteryCp[c.f] || 0;
        const foot = streak >= 3
          ? `<span class="fc-mastered">✓ Opanowany</span><span>3/3</span>`
          : `<span>${masteryDotsHtml(streak)}</span><span>Postęp ${streak}/3</span>`;
        return `<article class="formula-card glass" style="--cc:${cc}">
          <div class="fc-head"><span class="fc-formula">${formulaHtml(c.f)}</span><span class="fc-cat">${esc(COMPOUND_CATS[c.c].name)}</span></div>
          <div class="fc-name">${esc(c.n)}</div>
          ${c.alt ? `<div class="fc-alt">inaczej: ${esc(c.alt)}</div>` : ''}
          <p class="fc-desc">${esc(c.d)}</p>
          <div class="fc-foot">${foot}</div>
        </article>`;
      }).join('');
    }
    const empty = $('#formula-empty');
    if (empty) empty.hidden = list.length > 0;
    const clear = $('#formula-search-clear');
    if (clear) clear.hidden = !formulaState.query;
  }

  /* ============================================================
     Postęp i osiągnięcia
     ============================================================ */
  function renderProgress() {
    const wrap = $('#progress-content');
    if (!wrap) return;
    const info = xpInfo();
    const accuracy = state.total > 0 ? Math.round(state.correct / state.total * 100) : 0;
    const unlockedCount = ACHIEVEMENTS.filter(a => !!state.achievements[a.id]).length;
    const streak = currentStreak();
    const catRows = Object.keys(CATEGORIES).map(key => {
      const cat = CATEGORIES[key];
      const els = ELEMENTS.filter(e => e.cat === key);
      const done = els.filter(e => (state.masteryEl[e.z] || 0) >= 3).length;
      const pct = els.length ? Math.round(done / els.length * 100) : 0;
      return `<div class="cat-row" style="--dot:${cat.color}">
        <span class="cr-name"><i></i>${esc(cat.name)}</span>
        <span class="xp-bar"><span style="width:${pct}%"></span></span>
        <span class="cr-val">${done}/${els.length}</span>
      </div>`;
    }).join('');
    const modeRows = MODES.map(m => {
      const ms = ensureModeStat(m.id);
      const acc = ms.total > 0 ? Math.round(ms.correct / ms.total * 100) : 0;
      const val = ms.played > 0 ? `<b>${ms.best}</b> pkt · ${acc}%` : '—';
      return `<div class="mode-stat-row">
        <span class="ms-ico" style="--mc:${m.color}">${ic(m.icon)}</span>
        <div class="ms-name">${esc(m.name)}<small>${ms.played > 0 ? `Rozegrane rundy: ${ms.played}` : 'Jeszcze nie grane'}</small></div>
        <div class="ms-val">${val}</div>
      </div>`;
    }).join('');
    const achCards = ACHIEVEMENTS.map(a => {
      const unlocked = !!state.achievements[a.id];
      const val = Math.min(a.goal, metricValue(a.metric));
      const pct = Math.min(100, Math.round(val / a.goal * 100));
      return `<div class="ach-card${unlocked ? ' unlocked' : ''}">
        <span class="ach-ico">${ic(a.icon)}</span>
        <div class="ach-body">
          <strong>${esc(a.name)}</strong>
          <p>${esc(a.desc)}</p>
          <div class="ach-prog"><span style="width:${unlocked ? 100 : pct}%"></span></div>
          <span class="ach-meta">${unlocked ? '✓ Odblokowane' : `Postęp: ${val} / ${a.goal}`}</span>
        </div>
      </div>`;
    }).join('');
    wrap.innerHTML = `
      <div class="progress-hero glass">
        <div class="level-ring"><b>${info.level}</b><small>poziom</small></div>
        <div class="ph-main">
          <span class="eyebrow plain">${esc(info.title)}</span>
          <h3>${state.xp} XP · ${esc(info.title)}</h3>
          <div class="xp-bar"><span style="width:${info.pct}%"></span></div>
          <div class="xp-meta"><span><b>${info.into}</b> / ${info.next - info.cur} XP do poziomu ${info.level + 1}</span><span>Razem: <b>${state.xp} XP</b></span></div>
        </div>
        <div class="ph-streak">${ic('flame')}<div><b>${streak} ${plural(streak, 'dzień', 'dni', 'dni')}</b><small>seria nauki z rzędu</small></div></div>
      </div>
      <div class="stats-grid">
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#2dd4bf">${ic('check')}</span><div><small>Poprawne odpowiedzi</small><b>${state.correct}</b><em>skuteczność ${accuracy}%</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#a78bfa">${ic('grid')}</span><div><small>Opanowane pierwiastki</small><b>${countMasteredEl()} / 118</b><em>3 poprawne z rzędu</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#fb7185">${ic('flask')}</span><div><small>Opanowane wzory</small><b>${countMasteredCp()} / ${COMPOUNDS.length}</b><em>kwasy, tlenki, sole…</em></div></div>
        <div class="stat-card glass"><span class="stat-ico" style="--pc:#fbbf24">${ic('flame')}</span><div><small>Najlepsza seria</small><b>x${state.bestCombo}</b><em>poprawnych z rzędu</em></div></div>
      </div>
      <div class="progress-cols">
        <section class="panel glass"><h3>Opanowanie kategorii <span>${countMasteredEl()} / 118</span></h3>${catRows}</section>
        <section class="panel glass"><h3>Tryby gry <span>rekordy i skuteczność</span></h3>${modeRows}</section>
      </div>
      <section class="panel glass">
        <h3>Osiągnięcia <span>${unlockedCount} / ${ACHIEVEMENTS.length} odblokowanych</span></h3>
        <div class="ach-grid">${achCards}</div>
      </section>`;
  }
  function resetProgress() {
    state = freshState();
    ensureDaily(false);
    saveState();
    updateTopbar();
    updateSoundButton();
    renderHome();
    renderModes();
    renderFormulas();
    renderProgress();
    applyTableVisuals();
    buildLegend();
  }
