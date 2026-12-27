
  /* ============================================================
     Koniec rundy i wyniki
     ============================================================ */
  function finishRound(reason) {
    if (!game || game.finished) return;
    game.finished = true;
    game.finishReason = reason;
    clearAllGameTimers();
    const mode = game.mode;
    const elapsed = Math.max(0.1, (Date.now() - game.startedAt) / 1000);
    const ms = ensureModeStat(mode.id);
    let accuracy = 0, bad = false, title = '', subtitle = '', stats = [];
    if (mode.kind === 'pairs') {
      if (reason === 'complete') {
        const bonus = Math.max(0, Math.round(300 - Math.max(0, game.moves - game.pairsTotal) * 10 - elapsed * 2));
        game.score += bonus;
        game.bonusPoints = bonus;
        game.xpEarned += 20;
        addXp(20);
        state.pairsCompleted++;
      }
      game.correct = game.pairsFound;
      ms.played++;
      ms.correct += game.pairsFound;
      ms.total += game.pairsTotal;
      ms.best = Math.max(ms.best, game.score);
      accuracy = Math.min(100, Math.round(game.pairsFound / Math.max(1, game.moves) * 100));
      bad = false;
      title = reason === 'complete' ? 'Wszystkie pary dopasowane!' : 'Runda przerwana';
      subtitle = `Ukończono ${game.pairsFound} z ${game.pairsTotal} ${plural(game.pairsTotal, 'pary', 'par', 'par')} w ${game.moves} ${plural(game.moves, 'ruchu', 'ruchach', 'ruchach')}.`;
      if (game.bonusPoints > 0) subtitle += ` Bonus za tempo: +${game.bonusPoints} pkt.`;
      stats = [
        { v: game.score, l: 'punkty' }, { v: `${game.pairsFound}/${game.pairsTotal}`, l: 'pary' },
        { v: game.moves, l: plural(game.moves, 'ruch', 'ruchy', 'ruchów') }, { v: formatDuration(elapsed), l: 'czas' }
      ];
    } else if (game.isArcade) {
      accuracy = game.answeredCount > 0 ? Math.round(game.correct / game.answeredCount * 100) : 0;
      ms.played++;
      ms.correct += game.correct;
      ms.total += game.answeredCount;
      ms.best = Math.max(ms.best, game.score);
      bad = game.correct < 3;
      if (game.correct >= 20) title = 'Nie do zatrzymania!';
      else if (game.correct >= 12) title = 'Świetne tempo!';
      else if (game.correct >= 6) title = 'Dobra robota!';
      else title = bad ? 'Rozgrzewka przed kolejną rundą' : 'Dobry początek!';
      subtitle = `W 60 sekund zdobyłeś ${game.correct} ${plural(game.correct, 'poprawną odpowiedź', 'poprawne odpowiedzi', 'poprawnych odpowiedzi')}.`;
      stats = [
        { v: game.score, l: 'punkty' }, { v: game.correct, l: 'poprawne' },
        { v: `${accuracy}%`, l: 'skuteczność' }, { v: `x${game.maxCombo}`, l: 'najdłuższa seria' }
      ];
    } else {
      accuracy = game.answeredCount > 0 ? Math.round(game.correct / game.answeredCount * 100) : 0;
      ms.played++;
      ms.correct += game.correct;
      ms.total += game.answeredCount;
      ms.best = Math.max(ms.best, game.score);
      if (reason === 'complete') {
        if (game.wrong === 0 && game.answeredCount >= ROUND_LENGTH) {
          game.score += 300;
          game.xpEarned += 50;
          addXp(50);
          state.perfectRounds++;
        }
        if (game.style === 'challenge' && game.hearts === 3 && game.answeredCount >= ROUND_LENGTH) {
          game.xpEarned += 30;
          addXp(30);
          state.flawless++;
        }
      }
      bad = reason === 'failed' || accuracy < 50;
      if (reason === 'failed') {
        title = 'Skończyły się serca';
        subtitle = 'Nie poddawaj się — zobacz, co warto powtórzyć, i spróbuj jeszcze raz.';
      } else if (game.wrong === 0) {
        title = 'Perfekcyjna runda!';
        subtitle = 'Wszystkie odpowiedzi poprawne. Tak trzymaj!';
      } else if (accuracy >= 90) {
        title = 'Świetna robota!';
        subtitle = 'Prawie perfekcyjnie — jeszcze jedna runda i będzie mistrzostwo.';
      } else if (accuracy >= 70) {
        title = 'Dobra runda!';
        subtitle = 'Masz solidne podstawy. Powtórz błędne odpowiedzi i graj dalej.';
      } else if (accuracy >= 50) {
        title = 'Niezły wynik!';
        subtitle = 'Warto zajrzeć do karty powtórki i sprawdzić się ponownie.';
      } else {
        title = 'Trenuj dalej!';
        subtitle = 'Każda próba się liczy — zobacz poprawne odpowiedzi i zagraj jeszcze raz.';
      }
      stats = [
        { v: game.score, l: 'punkty' }, { v: `${accuracy}%`, l: 'skuteczność' },
        { v: `${game.correct}/${Math.max(game.answeredCount, game.correct)}`, l: 'poprawne' }, { v: `x${game.maxCombo}`, l: 'najdłuższa seria' }
      ];
    }
    game.resultData = { accuracy, bad, title, subtitle, stats, xpGained: game.xpEarned, elapsed };
    saveState();
    const unlocked = checkAchievements(true);
    saveState();
    updateTopbar();
    playSound(bad ? 'click' : 'win');
    renderResults(unlocked);
  }
  function confettiHtml() {
    const colors = ['#5eead4', '#38bdf8', '#a78bfa', '#fbbf24', '#fb7185', '#4ade80'];
    let html = '<div class="confetti" aria-hidden="true">';
    for (let i = 0; i < 26; i++) {
      const left = Math.round(Math.random() * 1000) / 10;
      const delay = Math.round(Math.random() * 900) / 1000;
      const dur = 1.9 + Math.round(Math.random() * 900) / 1000;
      const color = colors[i % colors.length];
      html += `<i style="left:${left}%;background:${color};animation-delay:${delay}s;animation-duration:${dur}s"></i>`;
    }
    return html + '</div>';
  }
  function renderResults(unlocked) {
    if (!game) return;
    const r = game.resultData;
    if (!r) return;
    const info = xpInfo();
    const exitBtn = $('#game-exit');
    if (exitBtn) exitBtn.hidden = true;
    const tag = $('#game-tagline');
    if (tag) tag.textContent = 'Wyniki rundy';
    const hud = $('#game-hud');
    if (hud) hud.innerHTML = `<span class="hud-chip hud-learn">${ic('trophy')} Wyniki</span>`;
    const fill = $('#game-progress-fill');
    if (fill) { fill.style.width = '100%'; fill.classList.toggle('danger', !!r.bad); }
    const mode = game.mode;
    const styleLabel = mode.kind === 'pairs' ? 'Pamięć' : mode.kind === 'arcade' ? '60 sekund' : (game.style === 'challenge' ? 'Tryb wyzwania' : 'Tryb nauki');
    const showConfetti = !r.bad && (mode.kind === 'pairs' || mode.kind === 'arcade' ? game.correct >= 4 : r.accuracy >= 70);
    const mistakesHtml = game.mistakes.length
      ? `<section class="results-panel glass"><h3>${ic('refresh')} Do powtórki</h3>${game.mistakes.map(m =>
          `<div class="mistake-row"><span class="mq">${esc(m.q)}</span><span>→</span><span class="ma">${m.aHtml}</span></div>`).join('')}</section>`
      : '';
    const achHtml = unlocked.length
      ? `<section class="results-panel glass"><h3>${ic('trophy')} Nowe osiągnięcia</h3>${unlocked.map(a =>
          `<div class="new-ach-row"><span class="ach-ico">${ic(a.icon)}</span><div><b>${esc(a.name)}</b><small>${esc(a.desc)}</small></div></div>`).join('')}</section>`
      : '';
    $('#game-body').innerHTML = `<div class="results">
      <div class="results-hero glass${r.bad ? ' bad' : ''}">
        ${showConfetti ? confettiHtml() : ''}
        <div class="results-badge">${ic(r.bad ? 'refresh' : 'trophy')}</div>
        <span class="eyebrow plain">${esc(mode.name)} · ${esc(styleLabel)}</span>
        <h2>${esc(r.title)}</h2>
        <p class="results-sub">${esc(r.subtitle)}</p>
        <div class="results-stats">${r.stats.map(s => `<div><b>${esc(s.v)}</b><span>${esc(s.l)}</span></div>`).join('')}</div>
        <div class="results-level">
          <div class="xp-meta"><span>Poziom ${info.level} · ${esc(info.title)}</span><span>+${r.xpGained} XP w tej rundzie</span></div>
          <div class="xp-bar"><span style="width:${info.pct}%"></span></div>
        </div>
      </div>
      ${mistakesHtml}
      ${achHtml}
      <div class="results-actions">
        <button class="btn btn-primary btn-lg" type="button" data-result="again">${ic('refresh')} Zagraj ponownie</button>
        <button class="btn btn-ghost btn-lg" type="button" data-result="modes">${ic('grid')} Inne tryby</button>
        <button class="btn btn-ghost btn-lg" type="button" data-result="home">${ic('home')} Centrum</button>
      </div>
    </div>`;
    window.scrollTo(0, 0);
  }
  function sc(value) { return String(value == null ? '' : value); }
  function handleResultAction(action) {
    if (!game) return;
    playSound('click');
    if (action === 'again') {
      const cfg = { style: game.style, presetId: game.presetId, pairsCount: game.pairsCount, scope: game.scope };
      const modeId = game.modeId;
      launchMode(modeId, cfg);
    } else if (action === 'modes') {
      showView('modes');
    } else if (action === 'home') {
      showView('home');
    }
  }
