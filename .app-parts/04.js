
  /* ============================================================
     Karta pierwiastka (modal)
     ============================================================ */
  function masteryDotsHtml(level) {
    return `<span class="mastery-dots" aria-hidden="true"><i class="${level >= 1 ? 'on' : ''}"></i><i class="${level >= 2 ? 'on' : ''}"></i><i class="${level >= 3 ? 'on' : ''}"></i></span>`;
  }
  function openElementModal(z) {
    const el = BY_Z[Number(z)];
    if (!el) return;
    if (!state.viewed.includes(el.z)) {
      state.viewed.push(el.z);
      commit();
    }
    const cat = CATEGORIES[el.cat];
    const streak = state.masteryEl[el.z] || 0;
    const prop = (label, value) => `<div class="prop"><span>${esc(label)}</span><b>${value}</b></div>`;
    const yearText = el.year === null ? 'Znany od starożytności' : `Odkryty w ${el.year} r.`;
    const html = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal el-modal" role="dialog" aria-modal="true" aria-labelledby="el-modal-title" data-el-z="${el.z}">
        <button class="icon-btn modal-close" type="button" data-modal-close aria-label="Zamknij kartę pierwiastka">${ic('close')}</button>
        <div class="el-modal-top">
          <div class="el-hero" style="--tc:${cat.color}">
            <span class="el-hero-num">${el.z}</span>
            <span class="el-hero-sym">${esc(el.symbol)}</span>
            <span class="el-hero-name">${esc(el.name)}</span>
            <span class="el-hero-mass">masa ${esc(formatMass(el.mass))} u</span>
          </div>
          <div class="el-info">
            <div class="el-cat-row">
              <span class="cat-chip" style="--tc:${cat.color}">${esc(cat.name)}</span>
              <span class="mastery-pill">${masteryDotsHtml(streak)} ${streak >= 3 ? 'Opanowany' : 'Postęp ' + streak + '/3'}</span>
              <span class="mastery-pill">${ic('clock')} ${esc(yearText)}</span>
            </div>
            <h2 id="el-modal-title">${esc(el.name)} <span>(${esc(el.symbol)})</span></h2>
            <p class="el-sub">Pierwiastek nr ${el.z} · okres ${el.period} · grupa ${esc(el.groupDisplay)} · blok ${esc(el.block)}</p>
            <div class="props-grid">
              ${prop('Liczba atomowa', el.z)}
              ${prop('Masa atomowa', esc(formatMass(el.mass)) + ' u')}
              ${prop('Kategoria', esc(cat.name))}
              ${prop('Grupa', esc(el.groupDisplay))}
              ${prop('Okres', el.period)}
              ${prop('Blok energetyczny', esc(el.block))}
              ${prop('Stan skupienia', esc(el.state))}
              ${prop('Elektroujemność', el.en === null ? '—' : esc(String(el.en).replace('.', ',')))}
            </div>
            <div class="config-box"><span>Konfiguracja elektronowa</span><code>${el.configHtml}</code></div>
            <div class="fact-box">${ic('lightbulb')}<p>${esc(el.fact)}</p></div>
          </div>
        </div>
        <div class="el-modal-foot">
          <span class="foot-hint">Naciśnij Esc, aby zamknąć</span>
          <div class="formula-actions">
            <button class="btn btn-ghost btn-sm" type="button" data-modal-mode="type-sym">${ic('keyboard')} Zagraj: Wpisz symbol</button>
            <button class="btn btn-primary btn-sm" type="button" data-modal-close>${ic('check')} Rozumiem</button>
          </div>
        </div>
      </div>
    </div>`;
    mountModal(html);
  }

  /* ============================================================
     Centrum
     ============================================================ */
  function elementOfDay() {
    const now = new Date();
    const dayIndex = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return BY_Z[(dayIndex % 118) + 1];
  }
  function modeCardHtml(m) {
    const ms = ensureModeStat(m.id);
    const best = ms.played > 0
      ? `<span class="mode-best">${ic('star')} Rekord: ${ms.best} pkt</span>`
      : `<span class="mode-best muted">${ic('spark')} Nowy tryb — zagraj pierwszy raz</span>`;
    return `<button class="mode-card glass" type="button" data-mode="${m.id}" style="--mc:${m.color}">
      <div class="mode-top"><span class="mode-ico">${ic(m.icon)}</span><span class="mode-tag">${esc(m.tagline)}</span></div>
      <h3>${esc(m.name)}</h3>
      <p>${esc(m.desc)}</p>
      <div class="mode-foot">${best}<span class="mode-play">${m.kind === 'arcade' ? 'Start' : 'Wybierz'} ${ic('arrow-right')}</span></div>
    </button>`;
  }
  function renderHome() {
    const info = xpInfo();
    const daily = state.daily;
    const dailyPct = Math.min(100, Math.round(daily.answered / DAILY_GOAL * 100));
    const done = daily.answered >= DAILY_GOAL;
    const profile = $('#home-profile');
    if (profile) {
      profile.innerHTML = `
        <div class="profile-head">
          <div class="level-ring"><b>${info.level}</b><small>poziom</small></div>
          <div><div class="profile-title">${esc(info.title)}</div><div class="profile-sub">${state.xp} XP · ${state.correct} poprawnych odpowiedzi</div></div>
        </div>
        <div class="xp-bar"><span style="width:${info.pct}%"></span></div>
        <div class="xp-meta"><span><b>${info.into}</b> / ${info.next - info.cur} XP do poziomu ${info.level + 1}</span><span>Razem: <b>${state.xp} XP</b></span></div>
        <div class="profile-grid">
          <div class="pstat"><span class="pstat-ico" style="--pc:#2dd4bf">${ic('check')}</span><div><b>${state.correct}</b><small>poprawne odpowiedzi</small></div></div>
          <div class="pstat"><span class="pstat-ico" style="--pc:#a78bfa">${ic('grid')}</span><div><b>${countMasteredEl()}/118</b><small>opanowane pierwiastki</small></div></div>
          <div class="pstat"><span class="pstat-ico" style="--pc:#fb7185">${ic('flask')}</span><div><b>${countMasteredCp()}/${COMPOUNDS.length}</b><small>opanowane wzory</small></div></div>
          <div class="pstat"><span class="pstat-ico" style="--pc:#fbbf24">${ic('flame')}</span><div><b>${state.bestCombo}</b><small>najlepsza seria</small></div></div>
        </div>
        <div class="daily-goal${done ? ' done' : ''}">
          <div class="daily-goal-top"><span>${done ? '✓ Cel dzienny osiągnięty!' : 'Cel dzienny: odpowiedz na 20 pytań'}</span><span>${Math.min(daily.answered, DAILY_GOAL)} / ${DAILY_GOAL}</span></div>
          <div class="xp-bar"><span style="width:${dailyPct}%"></span></div>
        </div>`;
    }
    const el = elementOfDay();
    const eod = $('#element-of-day');
    if (eod && el) {
      const cat = CATEGORIES[el.cat];
      eod.innerHTML = `<div class="eod-card glass">
        <button class="eod-tile" type="button" data-el="${el.z}" style="--tc:${cat.color}" aria-label="Otwórz kartę pierwiastka ${esc(el.name)}">
          <span class="num">${el.z}</span><span class="sym">${esc(el.symbol)}</span><span class="nm">${esc(el.name)}</span>
        </button>
        <div class="eod-info">
          <span class="cat-chip" style="--tc:${cat.color}">${esc(cat.name)}</span>
          <h3>${esc(el.name)} <span>${esc(el.symbol)}</span></h3>
          <p>${esc(el.fact)}</p>
          <div class="eod-meta">
            <span>Liczba atomowa: <b>${el.z}</b></span>
            <span>Masa: <b>${esc(formatMass(el.mass))} u</b></span>
            <span>Okres: <b>${el.period}</b>, grupa: <b>${esc(el.groupDisplay)}</b></span>
            <span>Konfiguracja: <b>${el.configHtml}</b></span>
          </div>
        </div>
        <div class="eod-actions">
          <button class="btn btn-primary" type="button" data-el="${el.z}">${ic('search')} Karta pierwiastka</button>
          <button class="btn btn-ghost" type="button" data-mode="type-sym">${ic('keyboard')} Zagraj: Wpisz symbol</button>
        </div>
      </div>`;
    }
    const homeModes = $('#home-modes');
    if (homeModes) {
      const popular = ['sym2name', 'name2sym', 'find-table', 'formula2name', 'pairs', 'challenge'];
      homeModes.innerHTML = popular.map(id => modeCardHtml(MODE_BY_ID[id])).join('');
    }
  }
  function renderModes() {
    const grid = $('#modes-grid');
    if (grid) grid.innerHTML = MODES.map(modeCardHtml).join('');
  }
