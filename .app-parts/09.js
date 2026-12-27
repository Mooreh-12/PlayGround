
  /* ============================================================
     Gra — odpowiedzi, punktacja, informacja zwrotna
     ============================================================ */
  function canInteract() {
    return !!game && !game.finished && !game.paused && currentView === 'game' && !$('#modal-root').firstElementChild;
  }
  function logFirstAttempt(q, correct) {
    game.answeredCount++;
    touchDaily(correct);
    state.total++;
    if (correct) {
      state.correct++;
      if (q.qtype === 'type-sym' && game.modeId === 'type-sym') state.typeCorrect++;
      if (q.qtype === 'find-table' && game.modeId === 'find-table') state.findCorrect++;
      if ((q.qtype === 'formula2name' || q.qtype === 'name2formula') &&
          (game.modeId === 'formula2name' || game.modeId === 'name2formula')) state.formulaCorrect++;
      if (game.modeId === 'challenge') state.challengeCorrect++;
    }
    if (q.topic === 'element') {
      const z = q.target.z;
      if (correct) state.masteryEl[z] = Math.min(3, (state.masteryEl[z] || 0) + 1);
      else {
        state.masteryEl[z] = Math.max(0, (state.masteryEl[z] || 0) - 1);
        state.mistakesEl[z] = (state.mistakesEl[z] || 0) + 1;
      }
    } else {
      const f = q.target.f;
      if (correct) state.masteryCp[f] = Math.min(3, (state.masteryCp[f] || 0) + 1);
      else {
        state.masteryCp[f] = Math.max(0, (state.masteryCp[f] || 0) - 1);
        state.mistakesCp[f] = (state.mistakesCp[f] || 0) + 1;
      }
    }
  }
  function calcReward(q) {
    const base = (q.kind === 'typed' || q.kind === 'table') ? 12 : 10;
    const combo = Math.max(1, game.combo);
    if (game.isArcade) {
      const elapsed = (Date.now() - game.questionStart) / 1000;
      const speed = elapsed <= 2.5 ? 4 : elapsed <= 5 ? 3 : elapsed <= 8 ? 2 : elapsed <= 12 ? 1 : 0;
      const mult = 1 + Math.min(combo - 1, 20) * 0.05;
      return { xp: Math.round((6 + speed) * mult), points: 100 + speed * 10 + Math.min(combo - 1, 20) * 5 };
    }
    if (game.style === 'challenge') {
      const ratio = Math.max(0, Math.min(1, game.timeLeft / (game.mode.time || 15)));
      const speed = Math.round(ratio * 5);
      const mult = 1 + Math.min(combo - 1, 10) * 0.1;
      return { xp: Math.round((base + speed) * mult), points: 100 + Math.round(ratio * 50) + Math.min(combo - 1, 10) * 10 };
    }
    return { xp: base, points: base * 10 };
  }
  function correctOutcome(q, credit = true) {
    if (!credit) {
      playSound('correct');
      return {
        ok: true, credit: false, xp: 0, title: 'Udało się!',
        text: `Poprawna odpowiedź: ${q.correctHtml}. Tym razem bez punktów XP — następnym razem pójdzie od razu! ${q.explainHtml}`
      };
    }
    game.combo++;
    if (game.combo > game.maxCombo) game.maxCombo = game.combo;
    game.correct++;
    if (game.combo > state.bestCombo) state.bestCombo = game.combo;
    logFirstAttempt(q, true);
    const reward = calcReward(q);
    game.score += reward.points;
    game.xpEarned += reward.xp;
    addXp(reward.xp);
    commit();
    playSound('correct');
    const titles = ['Świetnie!', 'Dokładnie tak!', 'Brawo!', 'Mistrzowsko!', 'Dobra odpowiedź!'];
    return {
      ok: true, credit: true, xp: reward.xp,
      title: titles[Math.floor(Math.random() * titles.length)],
      text: q.explainHtml
    };
  }
  function recordWrongAttempt(q) {
    if (game.qState.wrongRecorded) return false;
    game.qState.wrongRecorded = true;
    game.combo = 0;
    game.wrong++;
    logFirstAttempt(q, false);
    if (game.style === 'challenge' && !game.isArcade) game.hearts = Math.max(0, game.hearts - 1);
    game.mistakes.push({ q: q.shortQ, a: q.correctPlain, aHtml: q.correctHtml });
    return true;
  }
  function wrongOutcome(q, opts = {}) {
    recordWrongAttempt(q);
    playSound('wrong');
    return {
      ok: false, xp: 0, title: opts.timeout ? 'Czas minął!' : (opts.title || 'Niestety, to nie to'),
      text: `Poprawna odpowiedź: ${q.correctHtml}. ${q.explainHtml}`
    };
  }
  function handleChoice(index) {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'choice' || game.qState.resolved) return;
    const btns = $$('#answers .answer-btn');
    const chosen = btns[index];
    if (!chosen || chosen.disabled) return;
    game.qState.resolved = true;
    stopQuestionTimer();
    const isCorrect = index === q.correctIndex;
    btns.forEach((btn, i) => {
      btn.disabled = true;
      const mark = btn.querySelector('.answer-mark');
      if (i === q.correctIndex) {
        btn.classList.add('correct');
        if (mark) mark.innerHTML = ic('check');
      } else if (i === index) {
        btn.classList.add('wrong');
        if (mark) mark.innerHTML = ic('close');
      } else {
        btn.classList.add('dimmed');
      }
    });
    const res = isCorrect ? correctOutcome(q, true) : wrongOutcome(q);
    renderHud();
    renderFeedback(res, { arcade: game.isArcade });
    if (game.isArcade) scheduleArcadeNext(res.ok);
  }
  function setTypedMsg(text, cls = '') {
    const msg = $('#typed-msg');
    if (!msg) return;
    msg.className = 'typed-msg' + (cls ? ' ' + cls : '');
    msg.textContent = text;
  }
  function handleTypedSubmit() {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'typed' || game.qState.resolved) return;
    const input = $('#typed-input');
    if (!input) return;
    const value = input.value.trim();
    if (!value) {
      setTypedMsg('Wpisz symbol, zanim sprawdzisz.', 'hint');
      input.focus();
      return;
    }
    game.qState.attempts++;
    const ok = q.acceptLower.includes(value.toLowerCase());
    if (ok) {
      stopQuestionTimer();
      game.qState.resolved = true;
      input.disabled = true;
      input.classList.remove('wrong');
      input.classList.add('correct');
      input.value = q.target.symbol;
      const res = game.qState.wrongRecorded ? correctOutcome(q, false) : correctOutcome(q, true);
      renderHud();
      renderFeedback(res, { arcade: game.isArcade });
      input.blur();
      if (game.isArcade) scheduleArcadeNext(res.ok);
      return;
    }
    if (game.style === 'learn' && !game.isArcade) {
      if (!game.qState.wrongRecorded) {
        recordWrongAttempt(q);
        commit();
        renderHud();
      }
      playSound('wrong');
      input.classList.remove('correct');
      input.classList.add('wrong');
      window.setTimeout(() => { if (input.isConnected) input.classList.remove('wrong'); }, 420);
      setTypedMsg('To nie ten symbol. Spróbuj jeszcze raz — możesz próbować do skutku.', '');
      try { input.select(); } catch (err) { /* ignore */ }
      return;
    }
    stopQuestionTimer();
    game.qState.resolved = true;
    input.disabled = true;
    input.classList.add('wrong');
    const res = wrongOutcome(q);
    renderHud();
    renderFeedback(res, { arcade: game.isArcade });
    input.blur();
    if (game.isArcade) scheduleArcadeNext(res.ok);
  }
  function handleTypedHint() {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'typed' || game.qState.resolved || game.style !== 'learn') return;
    const sym = q.target.symbol;
    const letter = sym.length === 1 ? '1 znak' : '2 znaki';
    setTypedMsg(`Podpowiedź: symbol zaczyna się na literę „${sym[0]}” i ma ${letter}.`, 'hint');
    playSound('click');
    const input = $('#typed-input');
    if (input) { try { input.focus(); } catch (err) { /* ignore */ } }
  }
  function handleFindHint() {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'table' || game.qState.resolved || game.style !== 'learn') return;
    const el = q.target;
    $$('#game-ptable .el-tile[data-z]').forEach(t => {
      const e = BY_Z[Number(t.dataset.z)];
      t.classList.toggle('hint-line', !!e && e.period === el.period);
    });
    const msg = $('#find-msg');
    if (msg) {
      msg.className = 'find-msg';
      msg.style.color = '#fde68a';
      msg.textContent = `Podpowiedź: okres ${el.period}, grupa ${el.groupDisplay}. Podświetlono okres ${el.period}.`;
    }
    playSound('click');
  }
  function revealCorrectTile(targetZ) {
    const tile = $(`#game-ptable .el-tile[data-z="${targetZ}"]`);
    if (tile) {
      tile.classList.add('is-correct');
      if (typeof tile.scrollIntoView === 'function') {
        try { tile.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } catch (err) { /* ignore */ }
      }
    }
  }
  function handleTableTile(z, tile) {
    if (!canInteract()) return;
    const q = game.current;
    if (!q || q.kind !== 'table' || game.qState.resolved) return;
    const targetZ = q.target.z;
    const msg = $('#find-msg');
    if (Number(z) === targetZ) {
      game.qState.resolved = true;
      stopQuestionTimer();
      tile.classList.add('is-correct');
      const res = game.qState.wrongRecorded ? correctOutcome(q, false) : correctOutcome(q, true);
      if (msg) { msg.className = 'find-msg ok'; msg.style.color = ''; msg.textContent = 'Dobrze!'; }
      renderHud();
      renderFeedback(res, { arcade: false });
      return;
    }
    tile.classList.add('is-wrong');
    window.setTimeout(() => { if (tile.isConnected) tile.classList.remove('is-wrong'); }, 450);
    if (game.style === 'learn') {
      if (!game.qState.wrongRecorded) {
        recordWrongAttempt(q);
        commit();
        renderHud();
      }
      playSound('wrong');
      if (msg) {
        msg.className = 'find-msg';
        msg.style.color = '';
        msg.textContent = 'To nie ten pierwiastek — spróbuj jeszcze raz.';
      }
      return;
    }
    game.qState.resolved = true;
    stopQuestionTimer();
    const res = wrongOutcome(q);
    revealCorrectTile(targetZ);
    renderHud();
    renderFeedback(res, { arcade: false });
  }
  function handleTimeout() {
    if (!game || game.finished || !game.current || game.qState.resolved) return;
    const q = game.current;
    game.qState.resolved = true;
    stopQuestionTimer();
    if (q.kind === 'choice') {
      $$('#answers .answer-btn').forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correctIndex) {
          btn.classList.add('correct');
          const mark = btn.querySelector('.answer-mark');
          if (mark) mark.innerHTML = ic('check');
        } else btn.classList.add('dimmed');
      });
    } else if (q.kind === 'typed') {
      const input = $('#typed-input');
      if (input) {
        input.disabled = true;
        input.classList.add('correct');
        input.value = q.target.symbol;
        input.blur();
      }
    } else if (q.kind === 'table') {
      revealCorrectTile(q.target.z);
    }
    const res = wrongOutcome(q, { timeout: true });
    renderHud();
    renderFeedback(res, { arcade: false });
  }
  function handleNext() {
    if (!game || game.finished || game.isArcade || game.mode.kind === 'pairs') return;
    if (game.hearts <= 0) { finishRound('failed'); return; }
    if (game.index + 1 >= game.total) { finishRound('complete'); return; }
    loadStandardQuestion(game.index + 1);
  }
