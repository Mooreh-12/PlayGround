
  /* ============================================================
     Gra — uruchamianie i render pytania
     ============================================================ */
  function launchMode(modeId, config = {}) {
    const mode = MODE_BY_ID[modeId];
    if (!mode) return;
    modalPausesGame = false;
    closeModal(false);
    if (game) clearAllGameTimers();
    const conf = {
      style: config.style === 'challenge' ? 'challenge' : 'learn',
      presetId: config.presetId || 'all',
      pairsCount: Number(config.pairsCount) || 8,
      scope: ['all', 'element', 'compound'].includes(config.scope) ? config.scope : 'all'
    };
    const g = {
      modeId, mode, style: conf.style, presetId: conf.presetId, pairsCount: conf.pairsCount, scope: conf.scope,
      isArcade: mode.kind === 'arcade', startedAt: Date.now(), xpEarned: 0, score: 0, combo: 0, maxCombo: 0,
      hearts: 3, correct: 0, wrong: 0, answeredCount: 0, mistakes: [], index: 0, total: ROUND_LENGTH,
      questions: [], current: null, qState: null, finished: false, paused: false, pausedAt: 0,
      timerId: null, globalTimerId: null, pendingTimers: new Set(), arcadeNextId: null, timeLeft: 0,
      recent: [], cards: [], pairsTotal: 0, pairsFound: 0, moves: 0, locked: false, first: null, second: null,
      deadline: 0, questionStart: 0, presetFallback: false, resultData: null
    };
    game = g;
    document.body.classList.add('in-game');
    const exitBtn = $('#game-exit');
    if (exitBtn) exitBtn.hidden = false;
    $('#game-body').innerHTML = '';
    $('#game-hud').innerHTML = '';
    const fill = $('#game-progress-fill');
    if (fill) { fill.style.width = '0%'; fill.classList.remove('danger'); }
    showView('game', { keepHash: true });
    if (mode.kind === 'arcade') {
      startArcadeRound(g);
    } else if (mode.kind === 'pairs') {
      startPairsRound(g);
    } else {
      const built = buildStandardQuestions(mode, conf.presetId);
      g.questions = built.questions;
      g.total = g.questions.length;
      g.presetFallback = built.fallback;
      updateGameHeader();
      if (built.fallback) {
        showToast({
          title: 'Informacja', name: 'Brak błędów w tym zakresie',
          desc: 'Wylosowaliśmy pytania z całego działu, żebyś mógł dalej trenować.', icon: 'info', duration: 3200
        });
      }
      loadStandardQuestion(0);
    }
  }
  function loadStandardQuestion(index) {
    if (!game || game.finished) return;
    game.index = index;
    game.current = game.questions[index];
    game.qState = { firstTry: true, resolved: false, wrongRecorded: false, attempts: 0 };
    game.questionStart = Date.now();
    game.timeLeft = game.mode.time || 15;
    renderQuestion();
    renderHud();
    if (game.style === 'challenge') startQuestionTimer();
    focusTypedSoon();
  }
  function typedZoneHtml() {
    const learn = game.style === 'learn' && !game.isArcade;
    return `<div class="typed-zone">
      <div class="typed-input-wrap">
        <input class="typed-input" id="typed-input" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="6" placeholder="?" aria-label="Wpisz symbol pierwiastka">
      </div>
      <div class="typed-count">Wielkość liter nie ma znaczenia. Zatwierdź klawiszem <b>Enter</b>.</div>
      <div class="typed-actions">
        <button class="btn btn-primary" id="typed-submit" type="button">${ic('check')} Sprawdź</button>
        ${learn ? `<button class="btn btn-ghost" id="typed-hint" type="button">${ic('lightbulb')} Podpowiedź</button>` : ''}
      </div>
      <div class="typed-msg" id="typed-msg" role="status" aria-live="polite"></div>
    </div>`;
  }
  function findCardHtml(q) {
    const learn = game.style === 'learn' && !game.isArcade;
    return `<div class="find-card glass">
      <div class="find-main">
        <div class="q-kicker">${ic('target')} Znajdź na tablicy</div>
        <div class="q-find"><span>Kliknij pierwiastek:</span><b>${esc(q.target.name)}</b></div>
        <div class="q-text">Wskaż go na układzie okresowym.${learn ? ' Możesz poprosić o podpowiedź.' : ''}</div>
      </div>
      <div class="find-tools">
        ${learn ? `<button class="btn btn-ghost btn-sm" id="find-hint" data-game-hint type="button">${ic('lightbulb')} Podpowiedź</button>` : ''}
        <span class="find-msg" id="find-msg" role="status" aria-live="polite"></span>
      </div>
    </div>`;
  }
  function renderQuestion() {
    if (!game || !game.current) return;
    const q = game.current;
    const body = $('#game-body');
    if (!body) return;
    if (q.kind === 'table') {
      body.innerHTML = `<div class="q-layout">
        ${findCardHtml(q)}
        <div class="game-table-wrap glass">
          <div class="ptable-scroll" tabindex="0" aria-label="Tablica Mendelejewa — znajdź pierwiastek">
            <div class="ptable game-ptable" id="game-ptable"></div>
          </div>
        </div>
        <div class="feedback-slot" id="feedback-slot"></div>
      </div>`;
      buildTable($('#game-ptable'), { gameMode: true });
      return;
    }
    const card = `<div class="question-card glass">
      <div class="q-kicker">${ic(q.kickerIcon || 'spark')} ${esc(q.kicker || 'Pytanie')}</div>
      <div class="q-prompt">${q.promptHtml}</div>
      <div class="q-text">${esc(q.promptText || '')}</div>
      ${q.bylineHtml ? `<div class="q-byline">${q.bylineHtml}</div>` : ''}
    </div>`;
    let answers = '';
    if (q.kind === 'choice') {
      answers = `<div class="answers-grid" id="answers" role="group" aria-label="Odpowiedzi">` +
        q.options.map((opt, i) => `<button class="answer-btn${q.mono ? ' mono' : ''}" type="button" data-answer="${i}">
          <span class="answer-key">${i + 1}</span><span class="answer-body">${opt.html}</span><span class="answer-mark">${ic('check')}</span>
        </button>`).join('') + `</div>`;
    } else if (q.kind === 'typed') {
      answers = typedZoneHtml();
    }
    body.innerHTML = `<div class="q-layout">${card}${answers}<div class="feedback-slot" id="feedback-slot"></div></div>`;
  }
  function renderFeedback(res, opts = {}) {
    const slot = $('#feedback-slot');
    if (!slot) return;
    const arcade = !!opts.arcade;
    const dead = game.hearts <= 0;
    const last = game.index + 1 >= game.total;
    const nextLabel = (dead || last) ? 'Zobacz wyniki' : 'Dalej';
    const btnClass = res.ok ? 'btn-primary' : 'btn-ghost';
    slot.innerHTML = `<div class="feedback ${res.ok ? 'ok' : 'bad'}" role="status" aria-live="polite">
      <span class="fb-icon">${ic(res.ok ? 'check' : 'close')}</span>
      <div class="fb-main">
        <div class="fb-title">${esc(res.title)}${res.xp ? ` <span class="fb-xp">+${res.xp} XP</span>` : ''}</div>
        <div class="fb-text">${res.text}</div>
      </div>
      ${arcade ? '' : `<button class="btn ${btnClass} fb-next" type="button" data-next>${nextLabel} ${ic('arrow-right')}</button>`}
    </div>`;
    if (!arcade) {
      window.setTimeout(() => {
        const el = slot.querySelector('.feedback');
        if (el && el.isConnected && typeof el.scrollIntoView === 'function') {
          try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (err) { /* ignore */ }
        }
      }, 40);
    }
  }
