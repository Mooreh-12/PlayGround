/* Impresownia – silnik gier (część 1: helpery, quiz, film w emoji) */
(function () {
  const { esc, attr, shuffle, fmt } = U;
  window.Games = {};

  /* ---------- wspólne klocki UI ---------- */
  function avatar(p, cls) {
    return `<span class="avatar ${cls || ''}" style="--pc:${p.color};--ps:${p.soft}">${esc(p.avatar)}</span>`;
  }
  function scoreRow(party, scores, opts = {}) {
    return `<div class="score-row ${opts.cls || ''}">` + party.players.map((p, i) => `
      <div class="score-chip ${opts.active === i ? 'is-active' : ''}" style="--pc:${p.color}">
        <span class="score-av">${esc(p.avatar)}</span>
        <span class="score-name">${esc(p.name)}</span>
        <span class="score-pts">${fmt(scores[i] || 0)}<small> pkt</small></span>
      </div>`).join('') + `</div>`;
  }
  function timerHTML(secs) {
    return `<div class="timer-wrap"><div class="timer-top"><span class="timer-label">Czas</span><span class="timer-num"><b class="js-timer-num">${Math.ceil(secs)}</b> s</span></div><div class="timer-track"><div class="timer-fill js-timer-fill" data-total="${secs}"></div></div></div>`;
  }
  function updateTimer(root, elapsed) {
    const fill = root.querySelector('.js-timer-fill');
    if (!fill) return;
    const total = parseFloat(fill.dataset.total) || 1;
    const left = Math.max(0, total - elapsed / 1000);
    const pct = Math.max(0, Math.min(100, (left / total) * 100));
    fill.style.width = pct + '%';
    fill.classList.toggle('is-low', left <= Math.min(5, total * 0.25));
    const num = root.querySelector('.js-timer-num');
    if (num) num.textContent = Math.ceil(left);
  }
  function dots(total, current, cls = '') {
    let h = `<div class="dots ${cls}">`;
    for (let i = 0; i < total; i++) h += `<span class="dot ${i < current ? 'is-done' : i === current ? 'is-now' : ''}"></span>`;
    return h + '</div>';
  }
  function handoffHTML(party, pi, kicker, title, sub, btnLabel, extra = '') {
    const p = party.players[pi];
    return `<div class="stage-card handoff-card" style="--pc:${p.color};--ps:${p.soft}">
      <div class="handoff-kicker">${kicker}</div>
      <div class="handoff-avatar">${avatar(p, 'avatar-xl')}<span class="handoff-arrows">📲</span></div>
      <h2 class="stage-title">${title.replace('{name}', esc(p.name))}</h2>
      <p class="stage-sub">${sub}</p>
      ${extra}
      <button class="btn btn-primary btn-xl" data-act="${attr({ type: 'handoff' })}" data-pi="${pi}">${btnLabel}</button>
    </div>`;
  }
  function waitingCard(party, pi, main, sub, extra = '') {
    const p = party.players[pi];
    return `<div class="stage-card waiting-card" style="--pc:${p.color};--ps:${p.soft}">
      <div class="pulse-ring">${avatar(p, 'avatar-xl')}</div>
      <div class="waiting-main">${main.replace('{name}', esc(p.name))}</div>
      <div class="waiting-sub">${sub || ''}</div>
      ${extra}
    </div>`;
  }
  function progressDots(party, scores, total, current) {
    return dots(total, current);
  }
  window.__G = { avatar, scoreRow, timerHTML, updateTimer, dots, handoffHTML, waitingCard, progressDots };

  /* ============================================================
     TURN QUIZ – wspólny silnik dla Quizu i Filmu w emoji
     ============================================================ */
  function createTurnQuiz(cfg) {
    const id = cfg.id;
    return {
      id,
      init(ctx) {
        const n = ctx.party.players.length;
        const per = n === 2 ? 4 : 3;
        const total = per * n;
        const pool = cfg.buildPool(total);
        const order = [];
        for (let r = 0; r < per; r++) for (let i = 0; i < n; i++) order.push(i);
        const gs = {
          seq: 0, total, order, turn: 0, phase: 'handoff', q: null, options: [], correctIdx: 0,
          timeLeft: cfg.seconds, qStartedAt: 0, last: null, scores: new Array(n).fill(0), pool, _seconds: cfg.seconds, _revealMs: cfg.revealMs
        };
        gs.turn = order[0];
        return gs;
      },
      begin(ctx) {
        const gs = ctx.gs;
        if (ctx.party.mode === 'single') { gs.phase = 'handoff'; ctx.emit(); }
        else { prepareQuestion(gs, 0); startQuestion(ctx); }
      },
      action(ctx, a, pi) {
        const gs = ctx.gs;
        if (a.type === 'handoff') {
          if (gs.phase !== 'handoff' || pi !== gs.turn) return;
          prepareQuestion(gs, gs.seq); startQuestion(ctx); return;
        }
        if (a.type === 'answer') {
          if (gs.phase !== 'question' || pi !== gs.turn) return;
          ctx.clearTimer('question');
          const elapsed = (Date.now() - gs.qStartedAt) / 1000;
          const left = Math.max(0, gs.timeLeft - elapsed);
          const correct = a.idx === gs.correctIdx;
          const gain = correct ? cfg.points + Math.round(left * cfg.bonus) : 0;
          gs.scores[pi] += gain;
          gs.last = { pi, chosen: a.idx, correct, gain, timedOut: false };
          gs.phase = 'reveal';
          ctx.sound(correct ? 'correct' : 'wrong'); ctx.vibrate(correct ? 40 : [30, 40, 30]);
          ctx.emit();
          ctx.setTimer('next', cfg.revealMs, () => nextQuestion(ctx));
          return;
        }
        if (a.type === 'next' && pi === 0) {
          if (gs.phase !== 'reveal') return;
          ctx.clearTimer('next'); nextQuestion(ctx);
        }
      },
      key(gs) { return `${id}-${gs.seq}-${gs.phase}`; },
      renderHost(ctx) {
        const gs = ctx.gs, party = ctx.party;
        if (gs.phase === 'handoff') {
          return handoffHTML(party, gs.turn, `${cfg.kicker} · Pytanie ${gs.seq + 1} z ${gs.total}`, 'Telefon ląduje u: <em>{name}</em>', cfg.handoffSub, 'Jestem gotowy(a)!');
        }
        if (gs.phase === 'question' && party.mode === 'room' && gs.turn !== 0) {
          return waitingCard(party, gs.turn, 'Teraz odpowiada {name}', `${cfg.kicker} · Pytanie ${gs.seq + 1} z ${gs.total}`, `<div class="waiting-note">Pytanie jest na telefonie gracza. Ekran gospodarza pokaże odpowiedź po zakończeniu tury.</div>`);
        }
        return cfg.renderQuestion(gs, party, { remote: false });
      },
      renderRemote(gs, me, party) {
        if ((gs.phase === 'question' || gs.phase === 'reveal') && gs.turn === me) {
          return cfg.renderQuestion(gs, party, { remote: true });
        }
        if (gs.phase === 'reveal' && gs.last) {
          const l = gs.last, p = party.players[l.pi];
          return waitingCard(party, l.pi, l.correct ? '{name} wie! <span class="pts-pop">+' + l.gain + ' pkt</span>' : (l.timedOut ? '{name} nie zdążył(a)!' : '{name} się pomylił(a)!'), `${cfg.kicker} · Pytanie ${gs.seq + 1} z ${gs.total}`, `<div class="waiting-note">Za chwilę kolejne pytanie. Możesz podejrzeć odpowiedź na ekranie gospodarza.</div>`);
        }
        return `<div class="stage-card waiting-card">
          <div class="pulse-ring"><span class="big-emoji">${cfg.waitEmoji}</span></div>
          <div class="waiting-main">Czekamy na <em>${esc(party.players[gs.turn].name)}</em></div>
          <div class="waiting-sub">${cfg.kicker} · Pytanie ${gs.seq + 1} z ${gs.total}</div>
          <div class="waiting-note">Twoja kolej będzie za chwilę. Trzymamy kciuki!</div>
        </div>`;
      },
      update(ctxOrSnap, root, elapsed) { updateTimer(root, elapsed); }
    };
  }

  function prepareQuestion(gs, idx) {
    const item = gs.pool[idx];
    gs.q = item;
    gs.options = item.options;
    gs.correctIdx = item.correctIdx;
  }
  function startQuestion(ctx) {
    const gs = ctx.gs;
    gs.phase = 'question';
    gs.timeLeft = gs._seconds;
    gs.qStartedAt = Date.now();
    gs.last = null;
    ctx.emit();
    ctx.setTimer('question', gs.timeLeft * 1000, () => {
      if (ctx.gs.phase !== 'question') return;
      ctx.gs.last = { pi: ctx.gs.turn, chosen: null, correct: false, gain: 0, timedOut: true };
      ctx.gs.phase = 'reveal';
      ctx.sound('wrong');
      ctx.emit();
      ctx.setTimer('next', gs._revealMs, () => nextQuestion(ctx));
    });
  }
  function nextQuestion(ctx) {
    const gs = ctx.gs;
    gs.seq++;
    if (gs.seq >= gs.total) { ctx.finish(); return; }
    gs.turn = gs.order[gs.seq];
    gs.last = null;
    if (ctx.party.mode === 'single') { gs.phase = 'handoff'; ctx.emit(); }
    else { prepareQuestion(gs, gs.seq); startQuestion(ctx); }
  }

  function revealBlock(gs, party, remote) {
    const l = gs.last; if (!l) return '';
    const p = party.players[l.pi];
    let head;
    if (l.correct) head = `<div class="reveal-title is-good">✅ Dobra odpowiedź! <span class="pts-pop">+${l.gain} pkt</span></div>`;
    else if (l.timedOut) head = `<div class="reveal-title is-bad">⏰ Czas minął! ${esc(p.name)} nie zdążył(a).</div>`;
    else head = `<div class="reveal-title is-bad">❌ Nie tym razem, ${esc(p.name)}.</div>`;
    return `<div class="reveal-box">${head}<div class="reveal-why">${esc(gs.q.why || gs.q.hint || '')}</div>
      <div class="reveal-foot">${remote || l.pi !== 0 ? '' : ''}<span class="next-hint">Kolejne pytanie za chwilę…</span><span class="auto-bar"><i></i></span></div></div>`;
  }

  /* ---------- QUIZ ---------- */
  function makeQuizItem(raw) {
    const order = shuffle(raw.a.map((text, i) => ({ text, correct: i === raw.c })));
    return {
      cat: raw.cat, q: raw.q, why: raw.why,
      options: order.map(o => o.text), correctIdx: order.findIndex(o => o.correct)
    };
  }
  function answerButtons(gs, opts = {}) {
    const letters = ['A', 'B', 'C', 'D'];
    const reveal = gs.phase === 'reveal';
    const chosen = gs.last && gs.last.pi === gs.turn ? gs.last.chosen : null;
    return `<div class="answers ${opts.cls || ''}">` + gs.options.map((opt, i) => {
      let cls = '';
      if (reveal) {
        if (i === gs.correctIdx) cls = 'is-correct';
        else if (i === chosen) cls = 'is-wrong';
        else cls = 'is-dim';
      }
      const disabled = reveal ? 'disabled' : '';
      return `<button class="answer-btn ${cls}" ${disabled} data-act="${attr({ type: 'answer', idx: i })}" data-pi="${gs.turn}"><span class="answer-letter">${letters[i]}</span><span class="answer-text">${esc(opt)}</span>${reveal && i === gs.correctIdx ? '<span class="answer-mark">✓</span>' : ''}${reveal && i === chosen && i !== gs.correctIdx ? '<span class="answer-mark">✕</span>' : ''}</button>`;
    }).join('') + '</div>';
  }
  function quizQuestionHTML(gs, party, opts) {
    const q = gs.q;
    const reveal = gs.phase === 'reveal';
    const active = party.players[gs.turn];
    return `<div class="stage-card tq-card theme-quiz ${reveal ? 'is-reveal' : ''}">
      <div class="tq-head">
        <div class="tq-badges"><span class="pill pill-cat">${esc(q.cat)}</span><span class="pill pill-dark">Pytanie ${gs.seq + 1} z ${gs.total}</span></div>
        <div class="tq-whose" style="--pc:${active.color}"><span class="mini-av">${esc(active.avatar)}</span><span>${esc(active.name)}</span></div>
      </div>
      ${reveal ? '' : timerHTML(gs.timeLeft)}
      <h2 class="tq-question">${esc(q.q)}</h2>
      ${answerButtons(gs)}
      ${reveal ? revealBlock(gs, party, opts.remote) : ''}
    </div>`;
  }
  Games.quiz = createTurnQuiz({
    id: 'quiz', kicker: 'Quiz Imprezowy', waitEmoji: '🧠', seconds: 18, points: 100, bonus: 5, revealMs: 3400, handoffSub: 'Tylko jedna osoba odpowiada. Reszta nie podpowiada! (No dobrze, może troszeczkę.)',
    buildPool(total) {
      // wymieszaj kategorie, by każdy zestaw był różnorodny
      const byCat = {};
      IMP.quiz.forEach(q => { (byCat[q.cat] = byCat[q.cat] || []).push(q); });
      const cats = shuffle(Object.keys(byCat));
      const picked = [];
      let ci = 0;
      while (picked.length < total) {
        const cat = cats[ci % cats.length];
        if (byCat[cat].length) picked.push(byCat[cat].splice(Math.floor(Math.random() * byCat[cat].length), 1)[0]);
        ci++;
      }
      return shuffle(picked).map(makeQuizItem);
    },
    renderQuestion: quizQuestionHTML
  });

  /* ---------- FILM W EMOJI ---------- */
  function makeEmojiItem(raw) {
    const order = shuffle(raw.options.map(text => ({ text, correct: text === raw.answer })));
    return {
      cat: 'Film w emoji', emoji: raw.emoji, hint: raw.hint, q: 'Jaki film lub serial kryje się w tych emoji?',
      why: `To „${raw.answer}” (${raw.hint}).`,
      options: order.map(o => o.text), correctIdx: order.findIndex(o => o.correct)
    };
  }
  function emojiQuestionHTML(gs, party, opts) {
    const q = gs.q;
    const reveal = gs.phase === 'reveal';
    const active = party.players[gs.turn];
    return `<div class="stage-card tq-card theme-emoji ${reveal ? 'is-reveal' : ''}">
      <div class="tq-head">
        <div class="tq-badges"><span class="pill pill-cat">🎬 Film w emoji</span><span class="pill pill-dark">${gs.seq + 1} / ${gs.total}</span></div>
        <div class="tq-whose" style="--pc:${active.color}"><span class="mini-av">${esc(active.avatar)}</span><span>${esc(active.name)}</span></div>
      </div>
      ${reveal ? '' : timerHTML(gs.timeLeft)}
      <div class="emoji-board"><div class="emoji-puzzle">${esc(q.emoji)}</div><div class="emoji-hint">Podpowiedź: ${esc(q.hint)}</div></div>
      ${answerButtons(gs, { cls: 'answers-emoji' })}
      ${reveal ? revealBlock(gs, party, opts.remote) : ''}
    </div>`;
  }
  Games.emoji = createTurnQuiz({
    id: 'emoji', kicker: 'Film w emoji', waitEmoji: '🎬', seconds: 20, points: 100, bonus: 4, revealMs: 3400, handoffSub: 'Zgadnij tytuł filmu zapisany w emoji. Podpowiedź widnieje pod obrazkiem.',
    buildPool(total) { return shuffle(IMP.emoji).slice(0, total).map(makeEmojiItem); },
    renderQuestion: emojiQuestionHTML
  });

  /* ============================================================
     WYŚCIG PO ZŁOTE KOŁO
     ============================================================ */
  const racePlaces = ['🥇', '🥈', '🥉'];
  function raceLaneHTML(party, gs, i, opts = {}) {
    const p = party.players[i];
    return `<div class="race-lane ${opts.focus ? 'is-focus' : ''}" style="--pc:${p.color};--ps:${p.soft}">
      <div class="lane-info">
        <span class="lane-av">${esc(p.avatar)}</span>
        <span class="lane-name">${esc(p.name)}</span>
        <span class="lane-pct" data-pct="${i}">${Math.round(gs.pos[i] || 0)}%</span>
      </div>
      <div class="road">
        <div class="road-line"></div>
        <div class="road-finish"><span>🏁</span></div>
        <div class="road-mark" style="left:25%">25</div><div class="road-mark" style="left:50%">50</div><div class="road-mark" style="left:75%">75</div>
        <div class="car" data-car="${i}" style="--pc:${p.color}"><span class="car-flame">🔥</span><span class="car-body">🏎️</span><span class="car-driver">${esc(p.avatar)}</span></div>
      </div>
    </div>`;
  }
  function raceFinishHTML(party, gs) {
    return `<div class="race-podium">` + gs.ranking.map((pi, place) => {
      const p = party.players[pi];
      return `<div class="race-podium-item place-${place + 1}" style="--pc:${p.color};--ps:${p.soft}"><span class="rp-medal">${racePlaces[place]}</span><span class="rp-av">${esc(p.avatar)}</span><span class="rp-name">${esc(p.name)}</span><span class="rp-pts">+${gs.scores[pi]} pkt</span></div>`;
    }).join('') + `</div>`;
  }
  function raceHostHTML(ctx) {
    const gs = ctx.gs, party = ctx.party, n = party.players.length;
    if (gs.phase === 'countdown') {
      return `<div class="stage-card race-card theme-race">
        <div class="race-title-row"><span class="pill pill-dark">🏎️ Wyścig po złote koło</span><span class="pill pill-light">100 metrów do chwały</span></div>
        <div class="race-arena is-countdown">${party.players.map((p, i) => raceLaneHTML(party, gs, i)).join('')}</div>
        <div class="countdown-overlay"><div class="countdown-label">Przygotujcie palce…</div><div class="countdown-num" key="${gs.count}">${gs.count}</div><div class="countdown-sub">${party.mode === 'single' ? 'Każdy trzyma palec nad swoim przyciskiem GAZ' : 'Każdy na swoim telefonie! Przycisk GAZ pojawi się za chwilę'}</div></div>
      </div>`;
    }
    const finished = gs.phase === 'finish';
    const room = party.mode === 'room';
    const gasFor = i => {
      const p = party.players[i];
      const canPress = gs.phase === 'race' && !gs.finishOrder.includes(i);
      return `<button class="gas-btn ${room ? 'gas-btn-big' : ''}" style="--pc:${p.color};--ps:${p.soft}" data-press="${attr({ type: 'gas' })}" data-pi="${i}" ${canPress ? '' : 'disabled'}><span class="gas-av">${esc(p.avatar)}</span><span class="gas-name">${esc(p.name)}</span><span class="gas-label">GAZ!</span></button>`;
    };
    const controls = room ? gasFor(0) : party.players.map((_, i) => gasFor(i)).join('');
    return `<div class="stage-card race-card theme-race ${finished ? 'is-finished' : ''}">
      <div class="race-title-row"><span class="pill pill-dark">🏎️ Wyścig po złote koło</span><span class="pill pill-light">${finished ? 'META!' : 'Wciskajcie GAZ jak najszybciej!'}</span></div>
      <div class="race-arena">${party.players.map((p, i) => raceLaneHTML(party, gs, i)).join('')}</div>
      ${finished ? raceFinishHTML(party, gs) : `<div class="gas-row ${room ? 'gas-row-room' : 'gas-row-' + n}">${controls}</div>`}
    </div>`;
  }
  function raceRemoteHTML(gs, me, party) {
    const p = party.players[me];
    const place = gs.ranking ? gs.ranking.indexOf(me) : -1;
    const myControls = gs.phase === 'finish' ? '' : `<button class="gas-btn gas-btn-big" style="--pc:${p.color};--ps:${p.soft}" data-press="${attr({ type: 'gas' })}" ${gs.phase === 'race' && !gs.finishOrder.includes(me) ? '' : 'disabled'}><span class="gas-label">GAZ!</span><span class="gas-hint">${gs.phase === 'race' ? 'Wciskaj jak najszybciej!' : 'Czekaj na start…'}</span></button>`;
    return `<div class="stage-card race-card race-remote theme-race ${gs.phase === 'finish' ? 'is-finished' : ''}" style="--pc:${p.color};--ps:${p.soft}">
      <div class="race-title-row"><span class="pill pill-dark">🏎️ Twój pas</span><span class="pill pill-light">${gs.phase === 'countdown' ? 'Przygotuj się!' : gs.phase === 'race' ? 'Do mety!' : 'Meta!'}</span></div>
      <div class="race-arena is-remote">
        ${raceLaneHTML(party, gs, me, { focus: true })}
        <div class="race-minis">${party.players.map((q, i) => i === me ? '' : `<div class="race-mini" style="--pc:${q.color}"><span>${esc(q.avatar)}</span><div class="mini-bar"><i data-bar="${i}"></i></div><b data-pct="${i}">${Math.round(gs.pos[i] || 0)}%</b></div>`).join('')}</div>
      </div>
      ${gs.phase === 'countdown' ? `<div class="countdown-overlay"><div class="countdown-label">Gotowi?</div><div class="countdown-num" key="${gs.count}">${gs.count}</div><div class="countdown-sub">Twój przycisk GAZ odblokuje się po starcie</div></div>` : ''}
      ${gs.phase === 'finish' ? `<div class="race-finish-note">${place === 0 ? '🏆 Wygrałeś/aś wyścig!' : place === 1 ? '🥈 Drugie miejsce – kawał dobrej jazdy!' : '🥉 Trzecie miejsce – następnym razem będzie lepiej!'}<span>+${gs.scores[me]} pkt</span></div>` : myControls}
    </div>`;
  }
  function raceUpdate(root, gs) {
    const n = gs.pos.length;
    for (let i = 0; i < n; i++) {
      const p = Math.max(0, Math.min(100, gs.pos[i] || 0));
      root.querySelectorAll(`[data-car="${i}"]`).forEach(el => {
        el.style.left = (4 + p * 0.87) + '%';
        el.classList.toggle('is-fast', (gs.vel && gs.vel[i] > 6.5) || gs.finishOrder.includes(i));
      });
      root.querySelectorAll(`[data-bar="${i}"]`).forEach(el => { el.style.width = p + '%'; });
      root.querySelectorAll(`[data-pct="${i}"]`).forEach(el => { el.textContent = Math.round(p) + '%'; });
    }
  }
  function finishRace(ctx) {
    const gs = ctx.gs;
    if (gs.phase !== 'race') return;
    ctx.stopLoop('race'); ctx.clearTimer('limit');
    const n = ctx.party.players.length;
    const rest = [];
    for (let i = 0; i < n; i++) if (!gs.finishOrder.includes(i)) rest.push(i);
    rest.sort((a, b) => (gs.pos[b] || 0) - (gs.pos[a] || 0));
    gs.ranking = [...gs.finishOrder, ...rest];
    gs.ranking.forEach((pi, place) => { gs.scores[pi] = [100, 60, 30][place] || 0; });
    gs.phase = 'finish';
    ctx.sound('win'); ctx.vibrate([60, 40, 80]);
    ctx.emit();
    ctx.setTimer('finish', 3200, () => ctx.finish());
  }
  Games.race = {
    id: 'race',
    init(ctx) {
      const n = ctx.party.players.length;
      return { phase: 'countdown', count: 3, pos: new Array(n).fill(0), vel: new Array(n).fill(0), taps: new Array(n).fill(0), finishOrder: [], scores: new Array(n).fill(0), ranking: null };
    },
    begin(ctx) {
      const tick = c => {
        const gs = ctx.gs;
        if (c > 0) { gs.count = c; gs.phase = 'countdown'; ctx.emit(); ctx.sound('beep'); ctx.setTimer('cd', 800, () => tick(c - 1)); return; }
        gs.phase = 'race'; gs.count = 0; ctx.emit(); ctx.sound('go');
        let last = performance.now(), lastSync = 0;
        ctx.setTimer('limit', 30000, () => finishRace(ctx));
        ctx.startLoop('race', () => {
          const now = performance.now();
          const dt = Math.min(0.05, (now - last) / 1000); last = now;
          const g = ctx.gs;
          if (g.phase !== 'race') return;
          for (let i = 0; i < g.pos.length; i++) {
            if (g.finishOrder.includes(i)) continue;
            g.pos[i] = Math.min(100, g.pos[i] + g.vel[i] * dt);
            g.vel[i] *= Math.exp(-5.0 * dt);
            if (g.pos[i] >= 100 && !g.finishOrder.includes(i)) g.finishOrder.push(i);
          }
          if (g.finishOrder.length >= g.pos.length) { finishRace(ctx); return; }
          raceUpdate(document.getElementById('game-stage') || document.body, g);
          if (now - lastSync > 45) { lastSync = now; ctx.sync(); }
        });
      };
      tick(3);
    },
    action(ctx, a, pi) {
      const gs = ctx.gs;
      if (a.type !== 'gas' || gs.phase !== 'race') return;
      if (pi < 0 || pi >= gs.pos.length || gs.finishOrder.includes(pi)) return;
      gs.taps[pi]++; gs.vel[pi] = (gs.vel[pi] || 0) + 8.2;
      if (gs.taps[pi] % 6 === 0) ctx.sound('tick');
    },
    key(gs) { return gs.phase === 'countdown' ? `race-cd-${gs.count}` : (gs.finishOrder && gs.finishOrder.length ? `race-${gs.phase}-${gs.finishOrder.length}` : `race-${gs.phase}`); },
    renderHost: raceHostHTML,
    renderRemote: raceRemoteHTML,
    update(ctxOrSnap, root, elapsed, info) { raceUpdate(root, info.gs); }
  };

  /* ============================================================
     KARNY NA GWIZDEK
     ============================================================ */
  const penLabels = {
    okno: { label: 'W OKNO!', emoji: '🎯', cls: 'is-perfect', sub: 'Plas! Bramkarz nawet nie drgnął.' },
    gol: { label: 'GOOOL!', emoji: '⚽', cls: 'is-goal', sub: 'Piłka w siatce, trybuny szaleją!' },
    slupek: { label: 'W SŁUPEK!', emoji: '😱', cls: 'is-miss', sub: 'Brzdęk… i piłka wraca na boisko.' },
    obok: { label: 'OBOK BRAMKI!', emoji: '🙈', cls: 'is-miss', sub: 'Kibice zakrywają oczy.' },
    czas: { label: 'ZA PÓŹNO!', emoji: '⏰', cls: 'is-miss', sub: 'Piłka poczekała, sędzia zagwizdał.' }
  };
  function penaltyGoalHTML(gs, withMarker) {
    return `<div class="goal-scene">
      <div class="goal-crowd"></div>
      <div class="goal-frame">
        <div class="goal-net"></div>
        <div class="goal-zone goal-zone-green"></div>
        <div class="goal-zone goal-zone-gold"></div>
        ${withMarker ? '<div class="pen-marker js-pen-marker"></div>' : ''}
        <div class="goal-keeper">🧤</div>
      </div>
      <div class="pen-pitch"><div class="pen-ball">⚽</div></div>
      <div class="goal-legend"><span><i class="lg lg-gold"></i> okienko +15</span><span><i class="lg lg-green"></i> gol +10</span></div>
    </div>`;
  }
  function penaltyShootHTML(gs, party, shooter) {
    const p = party.players[shooter];
    return `<div class="stage-card pen-card theme-pen" style="--pc:${p.color};--ps:${p.soft}">
      <div class="pen-head"><span class="pill pill-dark">⚽ Karny na gwizdek</span><span class="pill pill-light">Strzał ${gs.seq + 1} z ${gs.total}</span></div>
      <div class="pen-shooter"><span class="mini-av">${esc(p.avatar)}</span><span><b>${esc(p.name)}</b> podchodzi do piłki</span><span class="pen-shotno">${Math.floor(gs.seq / party.players.length) + 1}/${gs.perPlayer} strzałów</span></div>
      ${penaltyGoalHTML(gs, true)}
      <button class="shoot-btn" data-press="${attr({ type: 'shoot' })}" data-pi="${shooter}"><span>STRZAŁ!</span><small>Kliknij, gdy celownik będzie w zielonej strefie</small></button>
    </div>`;
  }
  function penaltyResultHTML(gs, party) {
    const l = gs.last, info = penLabels[l.outcome], p = party.players[l.pi];
    return `<div class="stage-card pen-card theme-pen pen-result ${info.cls}" style="--pc:${p.color};--ps:${p.soft}">
      <div class="pen-head"><span class="pill pill-dark">⚽ Karny na gwizdek</span><span class="pill pill-light">Strzał ${gs.shotSeq} z ${gs.total}</span></div>
      <div class="pen-result-emoji">${info.emoji}</div>
      <div class="pen-result-label">${info.label}</div>
      <div class="pen-result-sub">${esc(p.name)} · ${info.sub}</div>
      <div class="pen-result-pts ${l.gain ? 'is-plus' : ''}">${l.gain ? '+' + l.gain + ' pkt' : '0 pkt'}</div>
      <div class="pen-result-stats">${party.players.map((q, i) => `<span class="pen-stat" style="--pc:${q.color}"><b>${esc(q.avatar)} ${esc(q.name)}</b> ${fmt(gs.scores[i])} pkt <small>· ${gs.goals[i]} goli</small></span>`).join('')}</div>
    </div>`;
  }
  Games.penalty = {
    id: 'penalty',
    init(ctx) {
      const n = ctx.party.players.length, per = 4, order = [];
      for (let r = 0; r < per; r++) for (let i = 0; i < n; i++) order.push(i);
      return { phase: 'shoot', order, perPlayer: per, total: order.length, seq: 0, shooter: order[0], shotSeq: 0, period: 1.1, scores: new Array(n).fill(0), goals: new Array(n).fill(0), perfect: new Array(n).fill(0), last: null };
    },
    begin(ctx) { setupPenaltyShot(ctx); },
    action(ctx, a, pi) {
      const gs = ctx.gs;
      if (a.type === 'shoot' && gs.phase === 'shoot' && pi === gs.shooter) {
        ctx.clearTimer('shot');
        resolvePenalty(ctx, pi, U.clamp(Number(a.pos), 0, 1));
      }
    },
    key(gs) { return `pen-${gs.phase}-${gs.shotSeq}`; },
    renderHost(ctx) {
      const gs = ctx.gs, party = ctx.party;
      if (gs.phase === 'result') return penaltyResultHTML(gs, party);
      if (party.mode === 'room' && gs.shooter !== 0) {
        return waitingCard(party, gs.shooter, 'Do piłki podchodzi {name}', `Strzał ${gs.seq + 1} z ${gs.total} · Twój telefon pokaże celownik`, `<div class="waiting-note">Na ekranie gospodarza zobaczysz tylko wynik strzału.</div>`);
      }
      return penaltyShootHTML(gs, party, gs.shooter);
    },
    renderRemote(gs, me, party) {
      if (gs.phase === 'result') return penaltyResultHTML(gs, party);
      if (gs.shooter === me) return penaltyShootHTML(gs, party, me);
      return waitingCard(party, gs.shooter, 'Teraz strzela {name}', `Strzał ${gs.seq + 1} z ${gs.total}`, `<div class="waiting-note">Przygotuj palec – Twoja kolej będzie następna.</div>`);
    },
    update(ctxOrSnap, root, elapsed, info) {
      const gs = info.gs;
      if (gs.phase !== 'shoot') return;
      const marker = root.querySelector('.js-pen-marker');
      if (!marker) return;
      const pos = ((elapsed / 1000) / gs.period) % 1;
      marker.style.left = (pos * 100) + '%';
      window.__penPos = pos;
    }
  };
  function setupPenaltyShot(ctx) {
    const gs = ctx.gs;
    gs.phase = 'shoot'; gs.shooter = gs.order[gs.seq]; gs.shotSeq++;
    gs.period = Math.max(0.68, 1.12 - gs.shotSeq * 0.035);
    gs.last = null; window.__penPos = 0;
    ctx.emit();
    ctx.setTimer('shot', 9000, () => {
      if (ctx.gs.phase === 'shoot') resolvePenalty(ctx, ctx.gs.shooter, null);
    });
  }
  function resolvePenalty(ctx, pi, pos) {
    const gs = ctx.gs;
    let outcome, gain = 0;
    if (pos == null) outcome = 'czas';
    else {
      const d = Math.abs(pos - 0.5);
      if (d <= 0.035) { outcome = 'okno'; gain = 15; gs.perfect[pi]++; gs.goals[pi]++; }
      else if (d <= 0.16) { outcome = 'gol'; gain = 10; gs.goals[pi]++; }
      else if (d <= 0.25) outcome = 'slupek';
      else outcome = 'obok';
    }
    gs.scores[pi] += gain;
    gs.last = { pi, outcome, gain, pos };
    gs.phase = 'result';
    ctx.sound(outcome === 'okno' || outcome === 'gol' ? 'goal' : 'wrong'); ctx.vibrate(outcome === 'gol' || outcome === 'okno' ? [40, 30, 60] : 50);
    ctx.emit();
    ctx.setTimer('next', 2300, () => {
      gs.seq++;
      if (gs.seq >= gs.total) ctx.finish(); else setupPenaltyShot(ctx);
    });
  }

  /* ============================================================
     GORĄCY ZIEMNIAK
     ============================================================ */
  function potatoActiveHTML(gs, party, holder) {
    const p = party.players[holder];
    const next = party.players[(holder + 1) % party.players.length];
    return `<div class="stage-card potato-card theme-potato is-active" style="--pc:${p.color};--ps:${p.soft}">
      <div class="potato-top"><span class="pill pill-dark">💣 Gorący Ziemniak</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
      <div class="potato-category"><span>KATEGORIA</span><b>${esc(gs.category)}</b></div>
      <div class="potato-bomb-wrap"><div class="bomb-emoji">💣</div><div class="bomb-spark">✨</div><div class="bomb-fuse"></div></div>
      <div class="potato-holder"><span class="mini-av">${esc(p.avatar)}</span><span>Ziemniak jest u <b>${esc(p.name)}</b>!</span></div>
      <p class="potato-rule">Powiedz jedno słowo pasujące do kategorii i podaj ziemniaka dalej, zanim będzie BUM.</p>
      <button class="btn btn-primary btn-xl pass-btn" data-press="${attr({ type: 'pass' })}" data-pi="${holder}"><span>PODAJĘ DALEJ</span><span class="pass-next">${esc(next.avatar)} ${esc(next.name)} ➜</span></button>
    </div>`;
  }
  function potatoWaitHTML(gs, party, holder) {
    const p = party.players[holder];
    return `<div class="stage-card potato-card theme-potato" style="--pc:${p.color};--ps:${p.soft}">
      <div class="potato-top"><span class="pill pill-dark">💣 Gorący Ziemniak</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
      <div class="potato-category"><span>KATEGORIA</span><b>${esc(gs.category)}</b></div>
      <div class="potato-bomb-wrap is-waiting"><div class="bomb-emoji">💣</div><div class="bomb-spark">✨</div><div class="bomb-fuse"></div></div>
      <div class="potato-holder"><span class="mini-av">${esc(p.avatar)}</span><span>Ziemniak jest u <b>${esc(p.name)}</b> – czekaj na swoją kolej!</span></div>
      <div class="waiting-note">${gs.round === gs.totalRounds - 1 ? 'Ostatnia runda! Kto zgarnie punkty?' : 'Myśl szybko – następne słowo może należeć do Ciebie.'}</div>
    </div>`;
  }
  function potatoBoomHTML(gs, party) {
    const loser = party.players[gs.last.holder];
    return `<div class="stage-card potato-card theme-potato is-boom" style="--pc:${loser.color};--ps:${loser.soft}">
      <div class="boom-burst"><span>💥</span></div>
      <div class="boom-title">BUM!</div>
      <div class="boom-sub">Ziemniak wybuchł u <b>${esc(loser.name)}</b> ${esc(loser.avatar)}</div>
      <div class="boom-points">${party.players.map((q, i) => `<div class="boom-chip ${i === gs.last.holder ? 'is-loser' : 'is-winner'}" style="--pc:${q.color}"><span>${esc(q.avatar)}</span><div><b>${esc(q.name)}</b><small>${i === gs.last.holder ? 'bez punktów w tej rundzie' : '+10 pkt dla Ciebie!'}</small></div></div>`).join('')}</div>
    </div>`;
  }
  Games.potato = {
    id: 'potato',
    init(ctx) {
      const n = ctx.party.players.length;
      return { round: 0, totalRounds: 5, cats: shuffle(IMP.potato).slice(0, 5), category: '', holder: 0, phase: 'play', scores: new Array(n).fill(0), last: null };
    },
    begin(ctx) { beginPotatoRound(ctx); },
    action(ctx, a, pi) {
      const gs = ctx.gs, n = ctx.party.players.length;
      if (a.type === 'pass' && gs.phase === 'play' && pi === gs.holder) {
        gs.holder = (gs.holder + 1) % n;
        ctx.sound('pop'); ctx.vibrate(15);
        ctx.emit();
      }
    },
    key(gs) { return `potato-${gs.round}-${gs.phase}-${gs.holder}`; },
    renderHost(ctx) {
      const gs = ctx.gs, party = ctx.party;
      if (gs.phase === 'boom') return potatoBoomHTML(gs, party);
      if (party.mode === 'room' && gs.holder !== 0) return potatoWaitHTML(gs, party, gs.holder, 0);
      return potatoActiveHTML(gs, party, gs.holder);
    },
    renderRemote(gs, me, party) {
      if (gs.phase === 'boom') return potatoBoomHTML(gs, party);
      if (gs.holder === me) return potatoActiveHTML(gs, party, me);
      return potatoWaitHTML(gs, party, gs.holder, me);
    }
  };
  function beginPotatoRound(ctx) {
    const gs = ctx.gs, n = ctx.party.players.length;
    gs.category = gs.cats[gs.round];
    gs.holder = Math.floor(Math.random() * n);
    gs.phase = 'play'; gs.last = null;
    ctx.emit(); ctx.sound('beep');
    const fuse = Math.max(6500, 16000 - gs.round * 1100 + Math.random() * 6000);
    ctx.setTimer('boom', fuse, () => {
      if (ctx.gs.phase !== 'play') return;
      const g = ctx.gs;
      g.phase = 'boom'; g.last = { holder: g.holder };
      g.scores.forEach((_, i) => { if (i !== g.holder) g.scores[i] += 10; });
      ctx.sound('boom'); ctx.vibrate([120, 60, 160]);
      ctx.emit();
      ctx.setTimer('nextRound', 3200, () => {
        gs.round++;
        if (gs.round >= gs.totalRounds) ctx.finish(); else beginPotatoRound(ctx);
      });
    });
  }

  /* ============================================================
     PRAWDA CZY ŚMIAŁOŚĆ
     ============================================================ */
  function truthChooseHTML(gs, party, active) {
    const p = party.players[active];
    return `<div class="stage-card truth-card theme-truth" style="--pc:${p.color};--ps:${p.soft}">
      <div class="truth-head"><span class="pill pill-dark">😈 Prawda czy Śmiałość</span><span class="pill pill-light">Tura ${gs.seq + 1} z ${gs.total}</span></div>
      <div class="truth-who"><span class="mini-av">${esc(p.avatar)}</span><b>${esc(p.name)}</b>, wybierasz!</div>
      <p class="truth-lead">Jedna decyzja. Zero wymówek. Co wybierasz?</p>
      <div class="truth-choices">
        <button class="truth-choice truth-t" data-act="${attr({ type: 'choose', kind: 'truth' })}" data-pi="${active}"><span class="tc-emoji">🤫</span><span class="tc-title">PRAWDA</span><span class="tc-desc">Szczera odpowiedź na trudne pytanie. +10 pkt</span></button>
        <button class="truth-choice truth-d" data-act="${attr({ type: 'choose', kind: 'dare' })}" data-pi="${active}"><span class="tc-emoji">🔥</span><span class="tc-title">ŚMIAŁOŚĆ</span><span class="tc-desc">Zadanie do wykonania tu i teraz. +10 pkt</span></button>
      </div>
    </div>`;
  }
  function truthCardHTML(gs, party, active, canAct) {
    const p = party.players[active], c = gs.card;
    const isTruth = c.kind === 'truth';
    return `<div class="stage-card truth-card truth-reveal ${isTruth ? 'is-truth' : 'is-dare'}" style="--pc:${p.color};--ps:${p.soft}">
      <div class="truth-head"><span class="pill ${isTruth ? 'pill-cyan' : 'pill-pink'}">${isTruth ? '🤫 PRAWDA' : '🔥 ŚMIAŁOŚĆ'}</span><span class="pill pill-light">${esc(c.tag)}</span></div>
      <div class="truth-who"><span class="mini-av">${esc(p.avatar)}</span><b>${esc(p.name)}</b>${canAct ? ', twoja karta!' : ' mierzy się z kartą…'}</div>
      <div class="truth-card-face">
        <div class="truth-card-stamp">${isTruth ? 'PRAWDA' : 'ŚMIAŁOŚĆ'}</div>
        <div class="truth-card-text">${esc(c.text)}</div>
      </div>
      ${canAct ? `<div class="truth-actions"><button class="btn btn-primary btn-lg" data-act="${attr({ type: 'done', ok: true })}" data-pi="${active}">Zrobione! <span>+10 pkt</span></button><button class="btn btn-ghost btn-lg" data-act="${attr({ type: 'done', ok: false })}" data-pi="${active}">Poddaję się</button></div>` : `<div class="truth-wait-strip"><span class="dots-anim"><i></i><i></i><i></i></span> Czekamy na występ ${esc(p.name)}</div>`}
    </div>`;
  }
  function truthResultHTML(gs, party) {
    const l = gs.last, p = party.players[l.pi];
    return `<div class="stage-card truth-card truth-result ${l.ok ? 'is-ok' : 'is-no'} ${l.kind === 'truth' ? 'is-truth' : 'is-dare'}" style="--pc:${p.color};--ps:${p.soft}">
      <div class="truth-result-emoji">${l.ok ? '🏆' : '🫣'}</div>
      <div class="truth-result-title">${l.ok ? (l.kind === 'truth' ? 'Szczerość popłaca!' : 'Odważnie!') : 'Poddano bez walki'}</div>
      <div class="truth-result-sub"><b>${esc(p.name)}</b> ${l.ok ? 'zalicza kartę i zgarnia punkty.' : 'odpuszcza kartę – tym razem bez punktów.'}</div>
      <div class="truth-result-pts ${l.ok ? 'is-plus' : ''}">${l.ok ? '+10 pkt' : '0 pkt'}</div>
      <div class="next-hint">Następna osoba za chwilę…</div><span class="auto-bar"><i></i></span>
    </div>`;
  }
  Games.truth = {
    id: 'truth',
    init(ctx) {
      const n = ctx.party.players.length, per = n === 3 ? 3 : 4, order = [];
      for (let r = 0; r < per; r++) for (let i = 0; i < n; i++) order.push(i);
      return { order, total: order.length, seq: 0, turn: 0, phase: ctx.party.mode === 'single' ? 'handoff' : 'choose', card: null, last: null, usedT: [], usedD: [], scores: new Array(n).fill(0) };
    },
    begin(ctx) { ctx.emit(); },
    action(ctx, a, pi) {
      const gs = ctx.gs;
      if (a.type === 'handoff') {
        if (gs.phase === 'handoff' && pi === gs.turn) { gs.phase = 'choose'; ctx.emit(); }
        return;
      }
      if (a.type === 'choose') {
        if (gs.phase !== 'choose' || pi !== gs.turn) return;
        const kind = a.kind === 'truth' ? 'truth' : 'dare';
        const pool = IMP[kind], used = kind === 'truth' ? gs.usedT : gs.usedD;
        let avail = pool.map((_, i) => i).filter(i => !used.includes(i));
        if (!avail.length) { used.length = 0; avail = pool.map((_, i) => i); }
        const idx = U.pick(avail); used.push(idx);
        const picked = pool[idx];
        gs.card = { kind, text: picked.t, tag: picked.tag };
        gs.phase = 'card';
        ctx.sound('pop'); ctx.emit();
        return;
      }
      if (a.type === 'done') {
        if (gs.phase !== 'card' || pi !== gs.turn) return;
        const ok = !!a.ok, gain = ok ? 10 : 0;
        gs.scores[pi] += gain;
        gs.last = { pi, ok, gain, kind: gs.card.kind, text: gs.card.text };
        gs.phase = 'result';
        ctx.sound(ok ? 'correct' : 'wrong'); ctx.vibrate(ok ? 40 : 25);
        ctx.emit();
        ctx.setTimer('next', 2800, () => nextTruth(ctx));
        return;
      }
      if (a.type === 'next' && pi === 0 && gs.phase === 'result') { ctx.clearTimer('next'); nextTruth(ctx); }
    },
    key(gs) { return `truth-${gs.seq}-${gs.phase}`; },
    renderHost(ctx) {
      const gs = ctx.gs, party = ctx.party;
      if (gs.phase === 'handoff') return handoffHTML(party, gs.turn, `Prawda czy Śmiałość · Tura ${gs.seq + 1} z ${gs.total}`, 'Kto przejmuje telefon? <em>{name}</em>', 'Wybierzesz za chwilę: szczera prawda czy odważna śmiałość?', 'Podaję telefon!');
      if (gs.phase === 'choose') {
        if (party.mode === 'room' && gs.turn !== 0) return waitingCard(party, gs.turn, '{name} wybiera: prawda czy śmiałość?', `Tura ${gs.seq + 1} z ${gs.total}`, `<div class="waiting-note">Wybór pojawi się na telefonie gracza. Ty już wiesz, co byś wybrał(a)…</div>`);
        return truthChooseHTML(gs, party, gs.turn);
      }
      if (gs.phase === 'card') return truthCardHTML(gs, party, gs.turn, !(party.mode === 'room' && gs.turn !== 0));
      return truthResultHTML(gs, party);
    },
    renderRemote(gs, me, party) {
      if (gs.phase === 'result') return truthResultHTML(gs, party);
      if (me !== gs.turn) {
        const extra = gs.phase === 'card' ? `<div class="waiting-note">Karta jest już w grze. Podejrzyj jej treść na ekranie gospodarza albo poczekaj na występ ${esc(party.players[gs.turn].name)}.</div>` : '';
        return waitingCard(party, gs.turn, gs.phase === 'choose' ? '{name} wybiera prawdę lub śmiałość…' : '{name} właśnie wykonuje wyzwanie!', `Tura ${gs.seq + 1} z ${gs.total}`, extra);
      }
      if (gs.phase === 'choose') return truthChooseHTML(gs, party, me);
      return truthCardHTML(gs, party, me, true);
    }
  };
  function nextTruth(ctx) {
    const gs = ctx.gs;
    gs.seq++;
    if (gs.seq >= gs.total) { ctx.finish(); return; }
    gs.turn = gs.order[gs.seq]; gs.card = null; gs.last = null;
    gs.phase = ctx.party.mode === 'single' ? 'handoff' : 'choose';
    ctx.emit();
  }

  /* ============================================================
     GŁOSOWANIA: NIGDY PRZENIGDY + KTO NAJBARDZIEJ
     ============================================================ */
  function votePanelHTML(gs, party, pi, opts = {}) {
    const my = gs.votes[pi];
    return `<div class="vote-panel ${my != null ? 'is-voted' : ''}" style="--pc:${party.players[pi].color};--ps:${party.players[pi].soft}">
      <div class="vote-panel-head"><span class="mini-av">${esc(party.players[pi].avatar)}</span><span><b>${esc(party.players[pi].name)}</b>${my == null ? ' głosuje na…' : ' zagłosował(a) na:'}</span>${my == null ? '' : `<span class="vote-picked">${esc(party.players[my].avatar)} ${esc(party.players[my].name)}</span>`}</div>
      <div class="vote-btns">${party.players.map((q, i) => `<button class="vote-btn ${my === i ? 'is-picked' : ''}" ${my != null ? 'disabled' : ''} style="--qc:${q.color}" data-act="${attr({ type: 'vote', target: i })}" ${opts.remote ? '' : `data-pi="${pi}"`}><span class="vb-av">${esc(q.avatar)}</span><span class="vb-name">${esc(q.name)}</span></button>`).join('')}</div>
    </div>`;
  }
  function gamePromptHTML(kind, text) {
    if (kind === 'never') return `<div class="prompt-quote"><span class="pq-mark">„</span><span class="pq-kicker">Nigdy przenigdy…</span><span class="pq-text">${esc(text.replace(/^Nigdy przenigdy /, ''))}</span></div>`;
    return `<div class="prompt-quote prompt-most"><span class="pq-mark">👑</span><span class="pq-kicker">Pytanie rundy</span><span class="pq-text">${esc(text)}</span></div>`;
  }
  function voteViewHTML(gs, party, kind, opts = {}) {
    const n = party.players.length;
    const allVoted = gs.votes.every(v => v != null);
    let panels = '';
    if (opts.remote) {
      const me = opts.me;
      if (gs.votes[me] == null) panels = `<div class="vote-single">${votePanelHTML(gs, party, me, { remote: true })}</div>`;
      else panels = `<div class="vote-waiting"><div class="vw-check">✓</div><div><b>Twój głos jest zapisany.</b><span>${gs.votes.filter(v => v != null).length} z ${n} głosów oddanych. Czekamy na resztę…</span></div></div>`;
    } else if (party.mode === 'room') {
      if (gs.votes[0] == null) panels = `<div class="vote-single">${votePanelHTML(gs, party, 0, { remote: true })}</div>`;
      else panels = `<div class="vote-waiting"><div class="vw-check">✓</div><div><b>Twój głos jest zapisany.</b><span>${gs.votes.filter(v => v != null).length} z ${n} głosów oddanych. Czekamy na resztę…</span><div class="vote-status-dots">${party.players.map((p, i) => `<span class="vs-p ${gs.votes[i] != null ? 'is-done' : ''}">${esc(p.avatar)} ${esc(p.name)}</span>`).join('')}</div></div></div>`;
    } else {
      panels = `<div class="vote-grid vote-grid-${n}">${party.players.map((p, i) => votePanelHTML(gs, party, i)).join('')}</div>`;
    }
    return `<div class="stage-card vote-card theme-${kind}">
      <div class="vote-head"><span class="pill pill-dark">${kind === 'never' ? '🙈 Nigdy przenigdy' : '👑 Kto najbardziej?'}</span><span class="pill pill-light">Runda ${gs.qi + 1} z ${gs.rounds.length}</span></div>
      ${timerHTML(gs.timeLeft)}
      ${gamePromptHTML(kind, gs.rounds[gs.qi])}
      ${panels}
      ${!opts.remote && allVoted ? '' : `<div class="vote-tip">${kind === 'never' ? 'Głosujcie bez litości. Można wskazać siebie – to czasem najlepsza strategia.' : 'Można głosować na siebie. Odwaga popłaca, ale i tak wszyscy wiedzą swoje.'}</div>`}
    </div>`;
  }
  function revealViewHTML(gs, party, kind, opts = {}) {
    const l = gs.last, n = party.players.length;
    const topNames = l.tops.map(i => `<b>${esc(party.players[i].name)}</b>`).join(' i ');
    return `<div class="stage-card vote-card vote-reveal theme-${kind}">
      <div class="vote-head"><span class="pill pill-dark">${kind === 'never' ? '🙈 Nigdy przenigdy' : '👑 Kto najbardziej?'}</span><span class="pill pill-light">Wynik rundy ${gs.qi + 1} z ${gs.rounds.length}</span></div>
      ${gamePromptHTML(kind, gs.rounds[gs.qi])}
      <div class="reveal-winners"><span class="rw-crown">${l.tops.length > 1 ? '🤝' : '👑'}</span><div><div class="rw-title">${kind === 'never' ? 'Najbardziej pasuje:' : 'Król lub królowa rundy:'} ${topNames}</div><div class="rw-sub">${l.tops.length > 1 ? 'Remis! Punkty reputacji dzielą się po równo.' : 'Jednoznaczny werdykt towarzystwa.'}</div></div></div>
      <div class="reveal-votes">${party.players.map((p, i) => {
        const voters = party.players.filter((_, vi) => gs.votes[vi] === i);
        const isTop = l.tops.includes(i);
        return `<div class="rv-row ${isTop ? 'is-top' : ''}" style="--pc:${p.color}">
          <span class="rv-av">${esc(p.avatar)}</span><span class="rv-name">${esc(p.name)}</span>
          <div class="rv-bar"><i style="width:${n ? (l.counts[i] / n) * 100 : 0}%"></i></div>
          <span class="rv-count">${l.counts[i]} ${l.counts[i] === 1 ? 'głos' : 'głosy'}</span>
          <span class="rv-gain ${l.gains[i] ? 'is-plus' : ''}">+${l.gains[i]} pkt</span>
        </div>`;
      }).join('')}</div>
      <div class="rv-voters">${party.players.map((p, i) => `<span class="rv-voter">${esc(p.avatar)} ${esc(p.name)} → ${esc(party.players[gs.votes[i]].name)}</span>`).join('')}</div>
      ${opts.remote ? `<div class="next-hint">${gs.qi + 1 >= gs.rounds.length ? 'Za chwilę zobaczymy wyniki końcowe…' : 'Następna runda za chwilę…'}</div>` : `<button class="btn btn-primary btn-md" data-act="${attr({ type: 'next' })}">${gs.qi + 1 >= gs.rounds.length ? 'Pokaż wyniki' : 'Następna runda'} →</button>`}
      <span class="auto-bar"><i></i></span>
    </div>`;
  }
  function createVoteGame(cfg) {
    return {
      id: cfg.id,
      init(ctx) {
        const n = ctx.party.players.length;
        return { rounds: shuffle(IMP[cfg.store]).slice(0, 8), qi: 0, phase: 'vote', votes: new Array(n).fill(null), scores: new Array(n).fill(0), last: null, timeLeft: 24 };
      },
      begin(ctx) {
        ctx.emit();
        ctx.setTimer('vote', ctx.gs.timeLeft * 1000, () => {
          if (ctx.gs.phase !== 'vote') return;
          ctx.gs.votes = ctx.gs.votes.map(v => v == null ? Math.floor(Math.random() * ctx.party.players.length) : v);
          revealVote(ctx);
        });
      },
      action(ctx, a, pi) {
        const gs = ctx.gs, n = ctx.party.players.length;
        if (a.type === 'vote') {
          if (gs.phase !== 'vote' || gs.votes[pi] != null) return;
          const t = Number(a.target);
          if (!(t >= 0 && t < n)) return;
          gs.votes[pi] = t; ctx.sound('pop'); ctx.vibrate(15);
          if (gs.votes.every(v => v != null)) { ctx.clearTimer('vote'); revealVote(ctx); }
          else ctx.emit();
          return;
        }
        if (a.type === 'next' && pi === 0 && gs.phase === 'reveal') { ctx.clearTimer('next'); nextVote(ctx); }
      },
      key(gs, party, me) {
        if (party.mode === 'room' && me > 0) return `${cfg.id}-${gs.qi}-${gs.phase}-g${gs.votes[me] != null ? 1 : 0}`;
        return `${cfg.id}-${gs.qi}-${gs.phase}-${gs.votes.map(v => v != null ? 1 : 0).join('')}`;
      },
      renderHost(ctx) {
        const gs = ctx.gs, party = ctx.party;
        if (gs.phase === 'reveal') return revealViewHTML(gs, party, cfg.id, { remote: false });
        return voteViewHTML(gs, party, cfg.id, { remote: false });
      },
      renderRemote(gs, me, party) {
        if (gs.phase === 'reveal') return revealViewHTML(gs, party, cfg.id, { remote: true });
        return voteViewHTML(gs, party, cfg.id, { remote: true, me });
      },
      update(ctxOrSnap, root, elapsed) { updateTimer(root, elapsed); }
    };
  }
  function revealVote(ctx) {
    const gs = ctx.gs, n = ctx.party.players.length;
    const counts = new Array(n).fill(0);
    gs.votes.forEach(t => { counts[t]++; });
    const max = Math.max(...counts);
    const tops = counts.map((c, i) => c === max ? i : -1).filter(i => i >= 0);
    const gains = new Array(n).fill(0);
    if (tops.length === 1) gains[tops[0]] += 10; else tops.forEach(i => { gains[i] += 5; });
    gs.votes.forEach(t => { if (tops.includes(t)) gains[gs.votes.indexOf(t)] += 0; });
    gs.votes.forEach((t, voter) => { if (tops.includes(t)) gains[voter] += 3; });
    gains.forEach((g, i) => { gs.scores[i] += g; });
    gs.last = { counts, tops, gains, nose: gs.votes.map((t, v) => tops.includes(t) ? v : -1).filter(v => v >= 0) };
    gs.phase = 'reveal';
    ctx.sound('correct'); ctx.vibrate(30);
    ctx.emit();
    ctx.setTimer('next', 5400, () => nextVote(ctx));
  }
  function nextVote(ctx) {
    const gs = ctx.gs;
    gs.qi++;
    if (gs.qi >= gs.rounds.length) { ctx.finish(); return; }
    gs.votes = new Array(ctx.party.players.length).fill(null);
    gs.last = null; gs.phase = 'vote'; gs.timeLeft = 24;
    ctx.emit();
    ctx.setTimer('vote', gs.timeLeft * 1000, () => {
      if (ctx.gs.phase !== 'vote') return;
      ctx.gs.votes = ctx.gs.votes.map(v => v == null ? Math.floor(Math.random() * ctx.party.players.length) : v);
      revealVote(ctx);
    });
  }
  Games.never = createVoteGame({ id: 'never', store: 'never' });
  Games.most = createVoteGame({ id: 'most', store: 'most' });

  /* ============================================================
     KOŁO WYZWAŃ
     ============================================================ */
  const WHEEL_COLORS = ['#ff4f8b', '#ffd84d', '#7c6cff', '#2fe3c3', '#ff7a3d', '#4bb8ff', '#b28bff', '#b8ff5a'];
  const WHEEL_ICONS = ['🎤', '💃', '🗣️', '🤸', '🎭', '🎶', '😎', '🔥'];
  function wheelHTML(gs) {
    const spinning = gs.phase === 'spinning';
    const stops = WHEEL_COLORS.map((c, i) => `${c} ${i * 45}deg ${(i + 1) * 45}deg`).join(',');
    const labels = WHEEL_ICONS.map((ic, i) => `<span class="wheel-label" style="transform: translate(-50%,-50%) rotate(${i * 45 + 22.5}deg) translateY(-104px) rotate(${-(i * 45 + 22.5)}deg)">${ic}</span>`).join('');
    const style = spinning ? `animation:wheelSpin 3s cubic-bezier(.12,.72,.08,1) forwards;--from:${gs.prevRot}deg;--to:${gs.wheelRot}deg` : `transform:rotate(${gs.wheelRot || 0}deg)`;
    return `<div class="wheel-wrap ${spinning ? 'is-spinning' : ''}">
      <div class="wheel-pointer">▼</div>
      <div class="wheel-shadow"></div>
      <div class="wheel" style="${style};background:conic-gradient(${stops})">${labels}<div class="wheel-rings"></div></div>
      <div class="wheel-hub"><span>${spinning ? '🎡' : 'KRĘĆ'}</span></div>
    </div>`;
  }
  function wheelChallengeHTML(gs, party, pi, canAct) {
    const p = party.players[pi], c = gs.challenge;
    return `<div class="wheel-challenge tier-${c.tier}">
      <div class="wc-head"><span class="pill pill-dark">🎯 Wyzwanie dla: ${esc(p.avatar)} ${esc(p.name)}</span><span class="wc-points">+${c.points} pkt</span></div>
      <div class="wc-tier">${esc(c.tierLabel)}</div>
      <div class="wc-text">${esc(c.text)}</div>
      ${canAct ? `<div class="wc-actions"><button class="btn btn-primary btn-lg" data-act="${attr({ type: 'done', ok: true })}" data-pi="${pi}">Wykonane! <span>+${c.points} pkt</span></button><button class="btn btn-ghost btn-lg" data-act="${attr({ type: 'done', ok: false })}" data-pi="${pi}">Odpuszczam</button></div>` : `<div class="truth-wait-strip"><span class="dots-anim"><i></i><i></i><i></i></span> Czekamy na popis ${esc(p.name)}</div>`}
    </div>`;
  }
  function wheelResultHTML(gs, party) {
    const l = gs.last, p = party.players[l.pi];
    return `<div class="stage-card wheel-card theme-wheel wheel-result ${l.ok ? 'is-ok' : 'is-no'}" style="--pc:${p.color};--ps:${p.soft}">
      <div class="truth-result-emoji">${l.ok ? '🌟' : '😌'}</div>
      <div class="truth-result-title">${l.ok ? 'Koło było łaskawe!' : 'Odpuszczone – bez wstydu'}</div>
      <div class="truth-result-sub"><b>${esc(p.name)}</b> ${l.ok ? 'wykonał(a) wyzwanie i zgarnia punkty.' : 'postanowił(a) zachować energię na następny obrót.'}</div>
      <div class="truth-result-pts ${l.ok ? 'is-plus' : ''}">${l.ok ? '+' + l.gain + ' pkt' : '0 pkt'}</div>
      <div class="next-hint">Następny obrót za chwilę…</div><span class="auto-bar"><i></i></span>
    </div>`;
  }
  function wheelHostPanel(ctx) {
    const gs = ctx.gs, party = ctx.party, local = party.mode === 'single';
    const canAct = local || gs.turn === 0;
    if (gs.phase === 'ready') {
      if (canAct) return `<div class="wheel-side-panel"><div class="wsp-whose" style="--pc:${party.players[gs.turn].color}"><span class="mini-av">${esc(party.players[gs.turn].avatar)}</span><span><b>${esc(party.players[gs.turn].name)}</b>, Twoja kolej!</span></div><p class="wsp-lead">Zakręć kołem i sprawdź, jakie wyzwanie przygotował dla Ciebie los.</p><button class="btn btn-primary btn-xl" data-act="${attr({ type: 'spin' })}" data-pi="${gs.turn}">🎡 KRĘĆ KOŁEM!</button><div class="wsp-note">Wyzwania: 5, 10 lub 15 pkt. Nie ma bezpiecznych odpowiedzi.</div></div>`;
      return waitingCard(party, gs.turn, '{name} zaraz zakręci kołem', 'Koło Wyzwań', `<div class="waiting-note">Na telefonie gracza pojawi się przycisk „KRĘĆ KOŁEM”.</div>`);
    }
    if (gs.phase === 'spinning') return `<div class="wheel-side-panel"><div class="wsp-whose"><span class="big-emoji">🎡</span><span>Koło się kręci…</span></div><p class="wsp-lead">Los właśnie wybiera wyzwanie dla <b>${esc(party.players[gs.turn].name)}</b>. Trzymamy kciuki (albo współczujemy).</p><div class="dots-anim big"><i></i><i></i><i></i></div></div>`;
    if (gs.phase === 'challenge') return wheelChallengeHTML(gs, party, gs.turn, canAct);
    return '';
  }
  function wheelHostHTML(ctx) {
    const gs = ctx.gs, party = ctx.party;
    if (gs.phase === 'result') return wheelResultHTML(gs, party);
    return `<div class="stage-card wheel-card theme-wheel">
      <div class="vote-head"><span class="pill pill-dark">🎡 Koło Wyzwań</span><span class="pill pill-light">Obrót ${gs.seq + 1} z ${gs.total}</span></div>
      <div class="wheel-layout wheel-layout-host"><div class="wheel-stage">${wheelHTML(gs)}</div><div class="wheel-side">${wheelHostPanel(ctx)}</div></div>
    </div>`;
  }
  function wheelRemoteHTML(gs, me, party) {
    if (gs.phase === 'result') return wheelResultHTML(gs, party);
    const p = party.players[gs.turn];
    const spinner = `<div class="wheel-stage">${wheelHTML(gs)}</div>`;
    let side = '';
    if (gs.phase === 'ready') {
      side = me === gs.turn
        ? `<div class="wheel-side-panel"><div class="wsp-whose" style="--pc:${p.color}"><span class="mini-av">${esc(p.avatar)}</span><span><b>${esc(p.name)}</b>, czas na Ciebie!</span></div><p class="wsp-lead">Dotknij przycisku i zobacz, co wylosuje koło.</p><button class="btn btn-primary btn-xl" data-act="${attr({ type: 'spin' })}" data-pi="${gs.turn}">🎡 KRĘĆ KOŁEM!</button><div class="wsp-note">Koło samo zdecyduje, czy dziś jesteś bohaterem, czy ofiarą.</div></div>`
        : `<div class="wheel-side-panel"><div class="wsp-whose" style="--pc:${p.color}"><span class="mini-av">${esc(p.avatar)}</span><span>Koło kręci <b>${esc(p.name)}</b></span></div><p class="wsp-lead">Poczekaj na swoją kolej. Możesz w tym czasie wymyślać wymówki.</p><div class="dots-anim big"><i></i><i></i><i></i></div></div>`;
      return `<div class="stage-card wheel-card theme-wheel"><div class="vote-head"><span class="pill pill-dark">🎡 Koło Wyzwań</span><span class="pill pill-light">Obrót ${gs.seq + 1} z ${gs.total}</span></div><div class="wheel-layout wheel-layout-remote">${spinner}${side}</div></div>`;
    }
    if (gs.phase === 'spinning') {
      return `<div class="stage-card wheel-card theme-wheel"><div class="vote-head"><span class="pill pill-dark">🎡 Koło Wyzwań</span><span class="pill pill-light">Obrót ${gs.seq + 1} z ${gs.total}</span></div><div class="wheel-layout wheel-layout-remote">${spinner}<div class="wheel-side-panel"><div class="wsp-whose"><span class="big-emoji">🎡</span><span>Koło się kręci…</span></div><p class="wsp-lead">Los wybiera wyzwanie dla <b>${esc(p.name)}</b>.</p><div class="dots-anim big"><i></i><i></i><i></i></div></div></div></div>`;
    }
    if (me === gs.turn) {
      return `<div class="stage-card wheel-card theme-wheel"><div class="vote-head"><span class="pill pill-dark">🎡 Koło Wyzwań</span><span class="pill pill-light">Twój obrót!</span></div>${wheelChallengeHTML(gs, party, me, true)}</div>`;
    }
    return waitingCard(party, gs.turn, '{name} mierzy się z wyzwaniem', `Obrót ${gs.seq + 1} z ${gs.total}`, `<div class="waiting-note">Treść wyzwania zobaczysz na ekranie gospodarza. Za chwilę dowiemy się, czy było warto.</div>`);
  }
  Games.wheel = {
    id: 'wheel',
    init(ctx) {
      const n = ctx.party.players.length, order = [];
      for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) order.push(i);
      return { order, total: order.length, seq: 0, turn: order[0], phase: 'ready', wheelRot: 0, prevRot: 0, seg: 0, scores: new Array(n).fill(0), pool: shuffle(IMP.wheel).slice(0, order.length), challenge: null, last: null };
    },
    begin(ctx) { ctx.emit(); },
    action(ctx, a, pi) {
      const gs = ctx.gs;
      if (a.type === 'spin' && gs.phase === 'ready' && pi === gs.turn) {
        const c = gs.pool[gs.seq];
        gs.challenge = c;
        gs.seg = gs.seq % 8;
        gs.prevRot = gs.wheelRot || 0;
        const center = gs.seg * 45 + 22.5;
        const desired = (360 - center + 360) % 360;
        const delta = (desired - (gs.prevRot % 360) + 360) % 360;
        gs.wheelRot = gs.prevRot + 360 * 5 + delta;
        gs.phase = 'spinning';
        ctx.sound('spin'); ctx.emit();
        ctx.setTimer('wheel', 3050, () => {
          if (ctx.gs.phase !== 'spinning') return;
          ctx.gs.phase = 'challenge'; ctx.sound('pop'); ctx.vibrate(25); ctx.emit();
        });
        return;
      }
      if (a.type === 'done' && gs.phase === 'challenge' && pi === gs.turn) {
        const ok = !!a.ok, gain = ok ? gs.challenge.points : 0;
        gs.scores[pi] += gain;
        gs.last = { pi, ok, gain, text: gs.challenge.text };
        gs.phase = 'result';
        ctx.sound(ok ? 'correct' : 'pop'); ctx.vibrate(ok ? 45 : 15);
        ctx.emit();
        ctx.setTimer('next', 2400, () => nextWheel(ctx));
        return;
      }
      if (a.type === 'next' && pi === 0 && gs.phase === 'result') { ctx.clearTimer('next'); nextWheel(ctx); }
    },
    key(gs) { return `wheel-${gs.seq}-${gs.phase}`; },
    renderHost: wheelHostHTML,
    renderRemote: wheelRemoteHTML
  };
  function nextWheel(ctx) {
    const gs = ctx.gs;
    gs.seq++;
    if (gs.seq >= gs.total) { ctx.finish(); return; }
    gs.turn = gs.order[gs.seq]; gs.phase = 'ready'; gs.challenge = null; gs.last = null;
    ctx.emit();
  }

  /* ============================================================
     ILE TO PROCENT?
     ============================================================ */
  function pctPanelHTML(pi, party, value, label) {
    const p = party.players[pi];
    return `<div class="pct-panel" style="--pc:${p.color};--ps:${p.soft}">
      <div class="pct-who"><span class="mini-av">${esc(p.avatar)}</span><span>${label || `<b>${esc(p.name)}</b> typuje`}</span></div>
      <div class="pct-dial"><div class="pct-big"><span data-pct-display>${value}</span><small>%</small></div>
        <input class="pct-range" type="range" min="0" max="100" step="1" value="${value}" data-pct-range aria-label="Twoja prognoza procentowa">
        <div class="pct-scale"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
      </div>
      <button class="btn btn-primary btn-lg pct-confirm" data-pct-confirm="${pi}">Zatwierdzam prognozę ✓</button>
    </div>`;
  }
  function pctWaitingSelfHTML(pi, party, guess) {
    const p = party.players[pi];
    return `<div class="pct-waiting" style="--pc:${p.color};--ps:${p.soft}"><div class="pct-locked"><span class="mini-av">${esc(p.avatar)}</span><div><small>Twoja prognoza</small><b>${guess}%</b></div><span class="vw-check">✓</span></div><div class="waiting-note">Czekamy na pozostałych graczy…</div></div>`;
  }
  function pctStatusRow(gs, party) {
    return `<div class="pct-status">${party.players.map((p, i) => `<span class="pct-status-chip ${gs.guesses[i] != null ? 'is-done' : ''}" style="--pc:${p.color}"><span>${esc(p.avatar)}</span>${esc(p.name)}<i>${gs.guesses[i] != null ? '✓' : '…'}</i></span>`).join('')}</div>`;
  }
  function pctRevealHTML(gs, party, remote, opts = {}) {
    const l = gs.last, q = gs.rounds[gs.qi];
    return `<div class="stage-card pct-card pct-reveal theme-pct">
      <div class="pct-head"><span class="pill pill-dark">📊 Ile to procent?</span><span class="pill pill-light">Runda ${gs.qi + 1} z ${gs.rounds.length}</span></div>
      <div class="pct-question">${esc(q.q)}</div>
      <div class="pct-answer"><div class="pct-answer-num">${q.answer}<small>%</small></div><div class="pct-answer-meta"><span class="pill ${q.source === 'Fakt' ? 'pill-cyan' : 'pill-pink'}">${esc(q.source)}</span><p>${esc(q.note)}</p></div></div>
      <div class="pct-results">${party.players.map((p, i) => {
        const g = gs.guesses[i], err = l.errors[i];
        return `<div class="pct-res ${l.gains[i] ? 'is-scoring' : ''}" style="--pc:${p.color};--ps:${p.soft}">
          <span class="pct-res-av">${esc(p.avatar)}</span><div class="pct-res-main"><b>${esc(p.name)}</b><span>prognoza: <strong>${g}%</strong> · błąd ${err} pkt proc.</span></div>
          <span class="pct-res-gain ${l.gains[i] ? 'is-plus' : ''}">${l.gains[i] ? '+' + l.gains[i] + ' pkt' : '0 pkt'}</span>
        </div>`;
      }).join('')}</div>
      <div class="pct-legend">Najbliżej: +10 pkt · Drugi wynik: +5 pkt · Błąd ≤ 2 pkt: +5 pkt</div>
      ${remote ? `<div class="next-hint">${gs.qi + 1 >= gs.rounds.length ? 'Za chwilę wyniki końcowe…' : 'Następne pytanie za chwilę…'}</div>` : `<button class="btn btn-primary btn-md" data-act="${attr({ type: 'next' })}">${gs.qi + 1 >= gs.rounds.length ? 'Pokaż wyniki' : 'Następne pytanie'} →</button>`}
      <span class="auto-bar"><i></i></span>
    </div>`;
  }
  Games.percent = {
    id: 'percent',
    init(ctx) {
      const n = ctx.party.players.length;
      return { rounds: shuffle(IMP.percent).slice(0, 8), qi: 0, phase: ctx.party.mode === 'single' ? 'handoff' : 'guess', currentPi: 0, guesses: new Array(n).fill(null), scores: new Array(n).fill(0), last: null, timeLeft: ctx.party.mode === 'single' ? 15 : 22 };
    },
    begin(ctx) {
      ctx.emit();
      if (ctx.party.mode === 'room') armPctTimer(ctx);
    },
    action(ctx, a, pi) {
      const gs = ctx.gs, n = ctx.party.players.length, single = ctx.party.mode === 'single';
      if (a.type === 'handoff') {
        if (!single || gs.phase !== 'handoff' || pi !== gs.currentPi) return;
        gs.phase = 'guess'; gs.timeLeft = 15; gs.last = null;
        ctx.emit(); armPctTimer(ctx);
        return;
      }
      if (a.type === 'guess') {
        if (gs.phase !== 'guess') return;
        if (single && pi !== gs.currentPi) return;
        if (!single && gs.guesses[pi] != null) return;
        const val = U.clamp(Math.round(Number(a.value) || 0), 0, 100);
        gs.guesses[pi] = val;
        if (single) {
          ctx.clearTimer('pct');
          if (gs.currentPi + 1 < n) { gs.currentPi++; gs.phase = 'handoff'; gs.last = null; ctx.emit(); }
          else revealPercent(ctx);
        } else {
          if (gs.guesses.every(v => v != null)) { ctx.clearTimer('pct'); revealPercent(ctx); }
          else { ctx.sound('pop'); ctx.vibrate(15); ctx.emit(); }
        }
        return;
      }
      if (a.type === 'next' && pi === 0 && gs.phase === 'reveal') { ctx.clearTimer('next'); nextPercent(ctx); }
    },
    key(gs, party, me) {
      const filled = gs.guesses.filter(v => v != null).length;
      if (party.mode === 'single') return `pct-${gs.qi}-${gs.phase}-${gs.currentPi}-${filled}`;
      if (me === 0) return `pct-${gs.qi}-${gs.phase}-h-${filled}`;
      return `pct-${gs.qi}-${gs.phase}-g${me}-${gs.guesses[me] != null ? 1 : 0}`;
    },
    redact(gs, me, party) {
      const c = { ...gs };
      if (c.phase !== 'reveal') {
        delete c.answer; delete c.note; delete c.source;
        c.rounds = gs.rounds.map((r, i) => i === gs.qi ? { q: r.q } : { q: r.q });
      }
      if (c.phase === 'guess') c.guesses = c.guesses.map((v, i) => i === me ? v : (v != null ? -1 : null));
      if (party.mode === 'single') c.guesses = gs.guesses;
      return c;
    },
    renderHost(ctx) {
      const gs = ctx.gs, party = ctx.party, q = gs.rounds[gs.qi], single = party.mode === 'single';
      if (gs.phase === 'reveal') return pctRevealHTML(gs, party, false);
      if (gs.phase === 'handoff') return handoffHTML(party, gs.currentPi, `Ile to procent? · Pytanie ${gs.qi + 1} z ${gs.rounds.length}`, 'Swoją prognozę ustawia: <em>{name}</em>', 'Ustaw suwak i zatwierdź. Nikt nie zobaczy Twojej odpowiedzi, dopóki wszyscy nie skończą.', 'Podaję telefon!');
      if (single) {
        return `<div class="stage-card pct-card theme-pct">
          <div class="pct-head"><span class="pill pill-dark">📊 Ile to procent?</span><span class="pill pill-light">Pytanie ${gs.qi + 1} z ${gs.rounds.length}</span></div>
          ${timerHTML(gs.timeLeft)}
          <div class="pct-question">${esc(q.q)}</div>
          <div class="pct-hint">Najpierw strzelaj, potem sprawdzamy. Możesz być pewny/a albo blisko.</div>
          ${pctPanelHTML(gs.currentPi, party, ctx.getDraft ? ctx.getDraft('pct', 50) : 50)}
        </div>`;
      }
      const mine = gs.guesses[0];
      const allDone = gs.guesses.filter(v => v != null).length;
      return `<div class="stage-card pct-card theme-pct">
        <div class="pct-head"><span class="pill pill-dark">📊 Ile to procent?</span><span class="pill pill-light">Pytanie ${gs.qi + 1} z ${gs.rounds.length}</span></div>
        ${mine == null ? timerHTML(gs.timeLeft) : ''}
        <div class="pct-question">${esc(q.q)}</div>
        ${mine == null ? `<div class="pct-hint">Ustaw prognozę i zatwierdź. Im bliżej prawdy, tym lepiej.</div>${pctPanelHTML(0, party, ctx.getDraft ? ctx.getDraft('pct', 50) : 50, '<b>Twoja prognoza</b>')}${pctStatusRow(gs, party)}` : `${pctWaitingSelfHTML(0, party, mine)}${pctStatusRow(gs, party)}<div class="waiting-note center">Oddanych głosów: ${allDone} z ${party.players.length}</div>`}
      </div>`;
    },
    renderRemote(gs, me, party) {
      if (gs.phase === 'reveal') return pctRevealHTML(gs, party, true);
      const q = gs.rounds[gs.qi], mine = gs.guesses[me];
      return `<div class="stage-card pct-card theme-pct">
        <div class="pct-head"><span class="pill pill-dark">📊 Ile to procent?</span><span class="pill pill-light">Pytanie ${gs.qi + 1} z ${gs.rounds.length}</span></div>
        ${mine == null ? timerHTML(gs.timeLeft) : ''}
        <div class="pct-question">${esc(q.q)}</div>
        ${mine == null ? `<div class="pct-hint">Najbliżej prawdy = 10 pkt. Drugi wynik = 5 pkt. Błąd ≤ 2 pkt = dodatkowe 5 pkt.</div>${pctPanelHTML(me, party, 50, '<b>Twoja prognoza</b>')}` : pctWaitingSelfHTML(me, party, mine)}
      </div>`;
    },
    update(ctxOrSnap, root, elapsed) { updateTimer(root, elapsed); }
  };
  function armPctTimer(ctx) {
    ctx.clearTimer('pct');
    ctx.setTimer('pct', ctx.gs.timeLeft * 1000, () => {
      const gs = ctx.gs;
      if (gs.phase !== 'guess') return;
      gs.guesses = gs.guesses.map(v => v == null ? 50 : v);
      revealPercent(ctx);
    });
  }
  function revealPercent(ctx) {
    const gs = ctx.gs, n = ctx.party.players.length, ans = gs.rounds[gs.qi].answer;
    ctx.clearTimer('pct');
    const errors = gs.guesses.map(g => Math.abs(g - ans));
    const uniq = [...new Set(errors)].sort((a, b) => a - b);
    const best = uniq[0], second = uniq[1];
    const gains = errors.map(e => (e === best ? 10 : 0) + (second != null && e === second ? 5 : 0) + (e <= 2 ? 5 : 0));
    gains.forEach((g, i) => { gs.scores[i] += g; });
    gs.last = { errors, gains };
    gs.phase = 'reveal';
    ctx.sound('correct'); ctx.vibrate(30);
    ctx.emit();
    ctx.setTimer('next', 6500, () => nextPercent(ctx));
  }
  function nextPercent(ctx) {
    const gs = ctx.gs, n = ctx.party.players.length, single = ctx.party.mode === 'single';
    ctx.clearTimer('next');
    gs.qi++;
    if (gs.qi >= gs.rounds.length) { ctx.finish(); return; }
    gs.guesses = new Array(n).fill(null); gs.last = null; gs.currentPi = 0;
    gs.phase = single ? 'handoff' : 'guess'; gs.timeLeft = single ? 15 : 22;
    ctx.emit();
    if (!single) armPctTimer(ctx);
  }

  /* ============================================================
     SZPIEG WŚRÓD IMPREZOWICZÓW
     ============================================================ */
  function spyRoleInner(gs, pi, party, redacted) {
    const spy = redacted ? gs.myRole === 'spy' : gs.spyIndex === pi;
    const word = gs.word;
    if (spy) return `<div class="role-card is-spy"><div class="role-top"><span class="role-tag">TOP SECRET</span><span class="role-emoji">🕵️</span></div><div class="role-kicker">Twoja rola</div><div class="role-title">JESTEŚ SZPIEGIEM</div><div class="role-cat">Kategoria: <b>${esc(gs.category)}</b></div><p class="role-note">Nie znasz hasła. Wymyśl wiarygodny trop, obserwuj innych i nie daj się zdemaskować.</p></div>`;
    return `<div class="role-card is-civil"><div class="role-top"><span class="role-tag">TAJNE HASŁO</span><span class="role-emoji">🤫</span></div><div class="role-kicker">Twoje hasło</div><div class="role-title">${esc(word)}</div><div class="role-cat">Kategoria: <b>${esc(gs.category)}</b></div><p class="role-note">Szpieg zna tylko kategorię. Mów tak, by swoi Cię zrozumieli, a intruz nie miał pewności.</p></div>`;
  }
  function spyEnvelope(id, inner, footHTML) {
    return `<div class="spy-envelope" id="${id}">
      <div class="spy-envelope-cover"><div class="sec-emoji">🤫</div><div class="sec-title">Karta jest zakryta</div><p>Upewnij się, że nikt nie zagląda Ci przez ramię.</p><button class="btn btn-primary btn-lg" data-toggle-card="${id}">Pokaż moją kartę 👀</button></div>
      <div class="spy-envelope-content">${inner}${footHTML || ''}</div>
    </div>`;
  }
  function spyVotePanel(gs, party, pi, opts = {}) {
    const mine = gs.votes[pi];
    return `<div class="spy-vote-panel" style="--pc:${party.players[pi].color};--ps:${party.players[pi].soft}">
      <div class="svp-head"><span class="mini-av">${esc(party.players[pi].avatar)}</span><span><b>${esc(party.players[pi].name)}</b>, kto jest szpiegiem?</span></div>
      <div class="svp-btns">${party.players.map((q, i) => `<button class="svp-btn" style="--qc:${q.color}" data-act="${attr({ type: 'vote', target: i })}" ${opts.remote ? '' : `data-pi="${pi}"`}><span class="svp-av">${esc(q.avatar)}</span><span class="svp-name">${esc(q.name)}</span><span class="svp-pick">wskazuję</span></button>`).join('')}</div>
      <div class="svp-note">Głosujesz raz. Nie można cofnąć wyboru.</div>
    </div>`;
  }
  function spyOrderList(party) {
    return `<div class="spy-order">${party.players.map((p, i) => `<span class="spy-order-p" style="--pc:${p.color}"><i>${i + 1}</i>${esc(p.avatar)} ${esc(p.name)}</span>`).join('<span class="spy-order-arrow">→</span>')}<span class="spy-order-arrow">↺</span></div>`;
  }
  function spyResultHTML(gs, party, remote, opts = {}) {
    const l = gs.last, spy = party.players[gs.spyIndex];
    const titles = {
      escaped: { emoji: '🕶️', title: 'Szpieg wywinął się z opresji!', sub: 'Nikt nie wskazał go jednoznacznie. Szpieg zgarnia 20 pkt.' },
      guessed: { emoji: '🎯', title: 'Szpieg wpadł, ale odgadł hasło!', sub: 'Mimo zdemaskowania szpieg odgadł hasło i zdobywa 15 pkt.' },
      wrongGuess: { emoji: '🚨', title: 'Szpieg zdemaskowany!', sub: l.timedOut ? 'Nie zdążył odgadnąć hasła. Pozostali gracze zgarniają po 15 pkt.' : (l.chosen ? `Strzelał w „${esc(l.chosen)}” – pudło! Pozostali zgarniają po 15 pkt.` : 'Nie odgadł hasła. Pozostali zgarniają po 15 pkt.') }
    };
    const t = titles[l.type];
    return `<div class="stage-card spy-card spy-result theme-spy">
      <div class="spy-head"><span class="pill pill-dark">🕵️ Szpieg</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
      <div class="spy-result-hero" style="--pc:${spy.color};--ps:${spy.soft}">
        <div class="srh-emoji">${t.emoji}</div>
        <div class="srh-kicker">Szpiegiem był(a)</div>
        <div class="srh-name"><span class="avatar avatar-lg">${esc(spy.avatar)}</span>${esc(spy.name)}</div>
        <div class="srh-word">Hasło rundy: <b>${esc(gs.word)}</b> <small>· ${esc(gs.category)}</small></div>
      </div>
      <div class="spy-result-title">${t.title}</div>
      <div class="spy-result-sub">${t.sub}</div>
      <div class="spy-result-votes">${party.players.map((p, i) => `<span class="srv-chip ${i === gs.spyIndex ? 'is-spy' : ''}" style="--pc:${p.color}">${esc(p.avatar)} ${esc(p.name)}: <b>${l.counts[i]} ${l.counts[i] === 1 ? 'głos' : 'głosy'}</b>${i === gs.spyIndex ? ' 🕵️' : ''}</span>`).join('')}</div>
      <div class="spy-result-points">${party.players.map((p, i) => `<span class="srp ${l.gains[i] ? 'is-plus' : ''}" style="--pc:${p.color}">${esc(p.avatar)} ${esc(p.name)} <b>+${l.gains[i]} pkt</b></span>`).join('')}</div>
      ${remote ? `<div class="next-hint">${gs.round + 1 >= gs.totalRounds ? 'Za chwilę końcowe wyniki…' : 'Następna runda za chwilę…'}</div>` : `<button class="btn btn-primary btn-md" data-act="${attr({ type: 'next' })}">${gs.round + 1 >= gs.totalRounds ? 'Pokaż wyniki' : 'Następna runda'} →</button>`}
      <span class="auto-bar"><i></i></span>
    </div>`;
  }
  function spyGuessOptionsHTML(gs, party, spyPi, remote) {
    const p = party.players[spyPi];
    return `<div class="stage-card spy-card spy-guess-card theme-spy" style="--pc:${p.color};--ps:${p.soft}">
      <div class="spy-head"><span class="pill pill-dark">🕵️ Szpieg złapany!</span><span class="pill pill-light">Ostatnia szansa</span></div>
      <div class="spy-guess-lead"><span class="big-emoji">🎯</span><div><b>${remote ? 'Masz ostatnią szansę!' : `${esc(p.name)}, masz ostatnią szansę!`}</b><p>Wskaż hasło, które znali pozostali gracze. Trafisz – zdobywasz 15 pkt. Pudło – oni zgarniają po 15 pkt.</p></div></div>
      ${timerHTML(gs.timeLeft)}
      <div class="spy-guess-options">${gs.guessOptions.map((opt, i) => `<button class="spy-guess-btn" data-act="${attr({ type: 'guess', idx: i })}" data-pi="${spyPi}"><span>${String.fromCharCode(65 + i)}</span>${esc(opt)}</button>`).join('')}</div>
    </div>`;
  }
  Games.spy = {
    id: 'spy',
    requires3: true,
    init(ctx) {
      const n = ctx.party.players.length;
      return { round: 0, totalRounds: 3, packs: shuffle(IMP.spy).slice(0, 3), spyOrder: shuffle([0, 1, 2].slice(0, n)), phase: 'deal', scores: new Array(n).fill(0), ready: new Array(n).fill(false), dealIdx: 0, votes: new Array(n).fill(null), voteIdx: 0, guessReady: false, guessOptions: [], last: null, word: '', category: '', decoys: [], spyIndex: 0, timeLeft: 90 };
    },
    begin(ctx) { beginSpyRound(ctx, 0); },
    redact(gs, me) {
      if (gs.phase === 'result') return gs;
      const { packs, spyOrder, decoys, spyIndex, word, guessOptions, ...rest } = gs;
      const out = { ...rest, myRole: spyIndex === me ? 'spy' : 'civil' };
      if (spyIndex !== me) out.word = word;
      if (spyIndex === me && gs.phase === 'guess') out.guessOptions = guessOptions;
      return out;
    },
    action(ctx, a, pi) {
      const gs = ctx.gs, party = ctx.party, n = party.players.length, single = party.mode === 'single';
      if (a.type === 'dealNext' && single && gs.phase === 'deal') {
        if (pi !== 0) return;
        if (gs.dealIdx + 1 < n) { gs.dealIdx++; ctx.emit(); }
        else spyStartDiscuss(ctx);
        return;
      }
      if (a.type === 'ready' && !single && gs.phase === 'deal') {
        gs.ready[pi] = true;
        if (gs.ready.every(Boolean)) spyStartDiscuss(ctx); else { ctx.sound('pop'); ctx.emit(); }
        return;
      }
      if (a.type === 'toVote' && pi === 0 && gs.phase === 'discuss') { spyStartVote(ctx); return; }
      if (a.type === 'vote' && gs.phase === 'vote') {
        const t = Number(a.target);
        if (!(t >= 0 && t < n)) return;
        if (single) {
          if (pi !== gs.voteIdx) return;
          gs.votes[gs.voteIdx] = t; gs.voteIdx++;
        } else {
          if (gs.votes[pi] != null) return;
          gs.votes[pi] = t;
        }
        if (gs.votes.every(v => v != null)) spyResolveVotes(ctx);
        else { ctx.sound('pop'); ctx.vibrate(15); ctx.emit(); }
        return;
      }
      if (a.type === 'spyReady' && single && gs.phase === 'guess' && pi === 0) {
        gs.guessReady = true; ctx.emit(); return;
      }
      if (a.type === 'guess' && gs.phase === 'guess') {
        if (pi !== gs.spyIndex) return;
        spyResolveGuess(ctx, Number(a.idx));
        return;
      }
      if (a.type === 'next' && pi === 0 && gs.phase === 'result') { ctx.clearTimer('next'); nextSpyRound(ctx); }
    },
    key(gs, party, me) {
      let k = `spy-${gs.round}-${gs.phase}`;
      if (party.mode === 'single') {
        if (gs.phase === 'deal') k += `-d${gs.dealIdx}`;
        if (gs.phase === 'vote') k += `-v${gs.voteIdx}`;
        if (gs.phase === 'guess') k += `-g${gs.guessReady ? 1 : 0}`;
      } else if (me === 0) {
        if (gs.phase === 'deal') k += `-r${gs.ready.filter(Boolean).length}`;
        if (gs.phase === 'vote') k += `-v${gs.votes.filter(v => v != null).length}`;
      } else {
        if (gs.phase === 'deal') k += `-r${gs.ready.filter(Boolean).length}`;
        if (gs.phase === 'vote') k += `-v${gs.votes[me] != null ? 1 : 0}`;
      }
      return k;
    },
    renderHost(ctx) {
      const gs = ctx.gs, party = ctx.party, n = party.players.length, single = party.mode === 'single';
      if (gs.phase === 'deal') {
        if (single) {
          const p = party.players[gs.dealIdx];
          return `<div class="stage-card spy-card theme-spy" style="--pc:${p.color};--ps:${p.soft}">
            <div class="spy-head"><span class="pill pill-dark">🕵️ Szpieg wśród imprezowiczów</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
            <div class="spy-deal-who"><span class="mini-av">${esc(p.avatar)}</span><span>Telefon u <b>${esc(p.name)}</b> <small>(karta ${gs.dealIdx + 1} z ${n})</small></span></div>
            ${spyEnvelope('spy-role-local', spyRoleInner(gs, gs.dealIdx, party, false), `<button class="btn btn-primary btn-xl" data-act="${attr({ type: 'dealNext' })}">${gs.dealIdx + 1 < n ? 'Ukryj i podaj dalej ➜' : 'Ukryj i zaczynamy dyskusję ➜'}</button>`)}
            <div class="spy-deal-note">Nie pokazuj karty innym! Każdy zapamiętuje tylko swoją rolę.</div>
          </div>`;
        }
        if (!gs.ready[0]) {
          return `<div class="stage-card spy-card theme-spy" style="--pc:${party.players[0].color};--ps:${party.players[0].soft}">
            <div class="spy-head"><span class="pill pill-dark">🕵️ Szpieg wśród imprezowiczów</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
            <div class="spy-deal-who"><span class="mini-av">${esc(party.players[0].avatar)}</span><span>Twoja karta, <b>${esc(party.players[0].name)}</b></span></div>
            ${spyEnvelope('spy-role-host', spyRoleInner(gs, 0, party, false), `<button class="btn btn-primary btn-xl" data-act="${attr({ type: 'ready' })}" data-pi="0">Zapamiętane! Jestem gotowy(a) ✓</button>`)}
            <div class="spy-deal-note">Pozostali gracze odkrywają swoje karty na swoich telefonach.</div>
          </div>`;
        }
        return `<div class="stage-card spy-card theme-spy"><div class="spy-head"><span class="pill pill-dark">🕵️ Szpieg wśród imprezowiczów</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
          <div class="spy-ready-wait"><div class="pulse-ring"><span class="big-emoji">🤫</span></div><div class="waiting-main">Twoja karta jest zapamiętana</div><div class="waiting-sub">Czekamy, aż wszyscy gracze odsłonią swoje role…</div>
          <div class="spy-ready-list">${party.players.map((p, i) => `<span class="spy-ready-chip ${gs.ready[i] ? 'is-done' : ''}" style="--pc:${p.color}">${esc(p.avatar)} ${esc(p.name)} ${gs.ready[i] ? '✓' : '…'}</span>`).join('')}</div></div></div>`;
      }
      if (gs.phase === 'discuss') {
        return `<div class="stage-card spy-card spy-discuss theme-spy">
          <div class="spy-head"><span class="pill pill-dark">🕵️ Dyskusja</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
          ${timerHTML(gs.timeLeft)}
          <div class="spy-cat-banner">Kategoria: <b>${esc(gs.category)}</b></div>
          <div class="spy-discuss-lead"><span class="big-emoji">🗣️</span><div><b>Po kolei mówcie jedno słowo lub krótkie zdanie</b><p>Kojarzy się z hasłem, ale nie zdradza go za bardzo. Szpieg podsłuchuje, blefuje i szuka luk.</p></div></div>
          ${spyOrderList(party)}
          <div class="spy-discuss-tips"><span>💡 Pytajcie o szczegóły</span><span>💡 Patrzcie na wahania</span><span>💡 Szpieg może blefować bez końca</span></div>
          <button class="btn btn-primary btn-lg" data-act="${attr({ type: 'toVote' })}">Przechodzimy do głosowania →</button>
        </div>`;
      }
      if (gs.phase === 'vote') {
        if (single) {
          const p = party.players[gs.voteIdx];
          return `<div class="stage-card spy-card spy-vote theme-spy" style="--pc:${p.color};--ps:${p.soft}">
            <div class="spy-head"><span class="pill pill-dark">🕵️ Tajne głosowanie</span><span class="pill pill-light">Głos ${gs.voteIdx + 1} z ${n}</span></div>
            ${timerHTML(gs.timeLeft)}
            <div class="spy-deal-who"><span class="mini-av">${esc(p.avatar)}</span><span>Telefon u <b>${esc(p.name)}</b> – kto jest szpiegiem?</span></div>
            ${spyVotePanel(gs, party, gs.voteIdx)}
          </div>`;
        }
        if (gs.votes[0] == null) {
          return `<div class="stage-card spy-card spy-vote theme-spy"><div class="spy-head"><span class="pill pill-dark">🕵️ Tajne głosowanie</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>${timerHTML(gs.timeLeft)}<div class="spy-vote-lead">Kto według Ciebie jest szpiegiem?</div>${spyVotePanel(gs, party, 0, { remote: true })}</div>`;
        }
        return `<div class="stage-card spy-card spy-vote theme-spy"><div class="spy-head"><span class="pill pill-dark">🕵️ Tajne głosowanie</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>${timerHTML(gs.timeLeft)}<div class="spy-ready-wait"><div class="pulse-ring"><span class="big-emoji">🗳️</span></div><div class="waiting-main">Twój głos jest zapisany</div><div class="waiting-sub">Czekamy na pozostałych graczy…</div><div class="spy-ready-list">${party.players.map((p, i) => `<span class="spy-ready-chip ${gs.votes[i] != null ? 'is-done' : ''}" style="--pc:${p.color}">${esc(p.avatar)} ${esc(p.name)} ${gs.votes[i] != null ? '✓' : '…'}</span>`).join('')}</div></div></div>`;
      }
      if (gs.phase === 'guess') {
        if (single) {
          if (!gs.guessReady) {
            return `<div class="stage-card spy-card spy-handoff theme-spy"><div class="spy-head"><span class="pill pill-dark">🕵️ Szpieg złapany!</span><span class="pill pill-light">Tajna narada</span></div>
              <div class="spy-handoff-emoji">🤫</div><div class="stage-title">Podaj telefon szpiegowi</div><p class="stage-sub">Szpieg ma ostatnią szansę, żeby odgadnąć hasło. Reszta niech na chwilę odwróci wzrok!</p>
              <button class="btn btn-primary btn-xl" data-act="${attr({ type: 'spyReady' })}">Jestem szpiegiem – pokaż opcje 🕵️</button></div>`;
          }
          return spyGuessOptionsHTML(gs, party, gs.spyIndex, false);
        }
        if (gs.spyIndex === 0) return spyGuessOptionsHTML(gs, party, 0, false);
        return waitingCard(party, gs.spyIndex, 'Szpieg zgaduje hasło…', 'Ostatnia szansa przed rozdaniem punktów', `<div class="waiting-note">Opcje widzi tylko telefon szpiega. Wynik poznamy za chwilę.</div>`);
      }
      return spyResultHTML(gs, party, false);
    },
    renderRemote(gs, me, party) {
      const n = party.players.length, p = party.players[me];
      if (gs.phase === 'deal') {
        if (gs.ready[me]) {
          return `<div class="stage-card spy-card theme-spy"><div class="spy-head"><span class="pill pill-dark">🕵️ Szpieg</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
            <div class="spy-ready-wait"><div class="pulse-ring"><span class="big-emoji">🤫</span></div><div class="waiting-main">Twoja rola jest zapamiętana</div><div class="waiting-sub">Czekamy na pozostałych graczy…</div><div class="spy-ready-list">${party.players.map((q, i) => `<span class="spy-ready-chip ${gs.ready[i] ? 'is-done' : ''}" style="--pc:${q.color}">${esc(q.avatar)} ${esc(q.name)} ${gs.ready[i] ? '✓' : '…'}</span>`).join('')}</div></div></div>`;
        }
        return `<div class="stage-card spy-card theme-spy" style="--pc:${p.color};--ps:${p.soft}">
          <div class="spy-head"><span class="pill pill-dark">🕵️ Szpieg wśród imprezowiczów</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
          <div class="spy-deal-who"><span class="mini-av">${esc(p.avatar)}</span><span>Twoja karta, <b>${esc(p.name)}</b></span></div>
          ${spyEnvelope('spy-role-guest', spyRoleInner(gs, me, party, true), `<button class="btn btn-primary btn-xl" data-act="${attr({ type: 'ready' })}">Zapamiętane! Jestem gotowy(a) ✓</button>`)}
          <div class="spy-deal-note">Nikt nie widzi Twojej karty. Nawet gospodarz.</div>
        </div>`;
      }
      if (gs.phase === 'discuss') {
        return `<div class="stage-card spy-card spy-discuss theme-spy">
          <div class="spy-head"><span class="pill pill-dark">🕵️ Dyskusja</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>
          ${timerHTML(gs.timeLeft)}
          <div class="spy-cat-banner">Kategoria: <b>${esc(gs.category)}</b></div>
          <div class="spy-discuss-lead"><span class="big-emoji">🗣️</span><div><b>Po kolei mówcie jedno słowo lub krótkie zdanie</b><p>Kojarzy się z hasłem, ale nie zdradza go za bardzo. Kiedy skończycie, gospodarz przełączy grę do głosowania.</p></div></div>
          ${spyOrderList(party)}
          <div class="spy-discuss-tips"><span>💡 Pytajcie o szczegóły</span><span>💡 Patrzcie na wahania</span><span>💡 Szpieg może blefować bez końca</span></div>
        </div>`;
      }
      if (gs.phase === 'vote') {
        if (gs.votes[me] != null) {
          return `<div class="stage-card spy-card spy-vote theme-spy"><div class="spy-head"><span class="pill pill-dark">🕵️ Tajne głosowanie</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>${timerHTML(gs.timeLeft)}<div class="spy-ready-wait"><div class="pulse-ring"><span class="big-emoji">🗳️</span></div><div class="waiting-main">Twój głos jest zapisany</div><div class="waiting-sub">Czekamy na pozostałych graczy…</div></div></div>`;
        }
        return `<div class="stage-card spy-card spy-vote theme-spy"><div class="spy-head"><span class="pill pill-dark">🕵️ Tajne głosowanie</span><span class="pill pill-light">Runda ${gs.round + 1} z ${gs.totalRounds}</span></div>${timerHTML(gs.timeLeft)}<div class="spy-vote-lead">Kto według Ciebie jest szpiegiem?</div>${spyVotePanel(gs, party, me, { remote: true })}</div>`;
      }
      if (gs.phase === 'guess') {
        if (gs.myRole === 'spy') return spyGuessOptionsHTML(gs, party, me, true);
        return waitingCard(party, me, 'Szpieg zgaduje hasło…', 'Ostatnia szansa przed rozdaniem punktów', `<div class="waiting-note">Czy odgadnie, co mieli pozostali? Wynik poznamy za chwilę.</div>`);
      }
      return spyResultHTML(gs, party, true);
    },
    update(ctxOrSnap, root, elapsed) { updateTimer(root, elapsed); }
  };
  function beginSpyRound(ctx, round) {
    const gs = ctx.gs, n = ctx.party.players.length;
    const pack = gs.packs[round];
    gs.round = round; gs.word = pack.word; gs.category = pack.category; gs.decoys = pack.decoys;
    gs.spyIndex = gs.spyOrder[round % gs.spyOrder.length];
    gs.phase = 'deal'; gs.ready = new Array(n).fill(false); gs.dealIdx = 0;
    gs.votes = new Array(n).fill(null); gs.voteIdx = 0; gs.guessReady = false; gs.guessOptions = []; gs.last = null;
    ctx.emit();
  }
  function spyStartDiscuss(ctx) {
    const gs = ctx.gs;
    ctx.clearTimer('discuss');
    gs.phase = 'discuss'; gs.timeLeft = 90;
    ctx.sound('pop'); ctx.emit();
    ctx.setTimer('discuss', 90000, () => spyStartVote(ctx));
  }
  function spyStartVote(ctx) {
    const gs = ctx.gs, n = ctx.party.players.length;
    ctx.clearTimer('discuss'); ctx.clearTimer('vote');
    gs.phase = 'vote'; gs.votes = new Array(n).fill(null); gs.voteIdx = 0; gs.timeLeft = 25;
    ctx.emit();
    ctx.setTimer('vote', 25000, () => {
      const g = ctx.gs;
      if (g.phase !== 'vote') return;
      g.votes = g.votes.map(v => v == null ? Math.floor(Math.random() * n) : v);
      spyResolveVotes(ctx);
    });
  }
  function spyResolveVotes(ctx) {
    const gs = ctx.gs, n = ctx.party.players.length;
    ctx.clearTimer('vote');
    const counts = new Array(n).fill(0);
    gs.votes.forEach(t => { counts[t]++; });
    const spyVotes = counts[gs.spyIndex];
    let maxOther = 0;
    counts.forEach((c, i) => { if (i !== gs.spyIndex) maxOther = Math.max(maxOther, c); });
    const caught = spyVotes > maxOther;
    if (caught) {
      spyStartGuess(ctx, counts);
    } else {
      const gains = new Array(n).fill(0); gains[gs.spyIndex] = 20;
      gains.forEach((g, i) => { gs.scores[i] += g; });
      gs.last = { type: 'escaped', counts, gains };
      gs.phase = 'result'; ctx.sound('wrong'); ctx.emit();
      ctx.setTimer('next', 6200, () => nextSpyRound(ctx));
    }
  }
  function spyStartGuess(ctx, counts) {
    const gs = ctx.gs;
    gs.phase = 'guess'; gs.guessReady = false;
    gs.guessOptions = shuffle([gs.word, ...gs.decoys]);
    gs.timeLeft = 15;
    ctx.sound('pop'); ctx.emit();
    ctx.setTimer('guess', 15000, () => { if (ctx.gs.phase === 'guess') spyResolveGuess(ctx, null); });
  }
  function spyResolveGuess(ctx, idx) {
    const gs = ctx.gs, n = ctx.party.players.length, spy = gs.spyIndex;
    ctx.clearTimer('guess');
    const chosen = idx == null || Number.isNaN(idx) ? null : gs.guessOptions[idx];
    const correct = chosen != null && chosen === gs.word;
    const counts = new Array(n).fill(0); gs.votes.forEach(t => counts[t]++);
    const gains = new Array(n).fill(0);
    if (correct) gains[spy] = 15; else for (let i = 0; i < n; i++) if (i !== spy) gains[i] = 15;
    gains.forEach((g, i) => { gs.scores[i] += g; });
    gs.last = { type: correct ? 'guessed' : 'wrongGuess', chosen, correct, timedOut: idx == null, counts, gains };
    gs.phase = 'result';
    ctx.sound(correct ? 'goal' : 'correct'); ctx.vibrate(40);
    ctx.emit();
    ctx.setTimer('next', 6200, () => nextSpyRound(ctx));
  }
  function nextSpyRound(ctx) {
    const gs = ctx.gs;
    ctx.clearTimer('next');
    if (gs.round + 1 >= gs.totalRounds) { ctx.finish(); return; }
    beginSpyRound(ctx, gs.round + 1);
  }

  /* ============================================================
     CZÓŁKO
     ============================================================ */
  function charWordHTML(word, prevWord) {
    return `<div class="char-word-card" key="${U.esc(word.word)}"><span class="cwc-cat">${esc(word.category)}</span><div class="cwc-word">${esc(word.word)}</div>${prevWord ? '' : ''}</div>`;
  }
  function charBoardHTML(gs, party, opts = {}) {
    const p = party.players[gs.turn], w = gs.currentWord;
    const others = party.players.filter((_, i) => i !== gs.turn).map(q => `${q.avatar} ${q.name}`).join(' · ');
    return `<div class="stage-card char-card theme-char" style="--pc:${p.color};--ps:${p.soft}">
      <div class="char-head"><span class="pill pill-dark">🤳 Czółko</span><span class="pill pill-light">Tura ${gs.seq + 1} z ${gs.total}</span></div>
      ${timerHTML(gs.timeLeft)}
      <div class="char-guesser"><span class="mini-av">${esc(p.avatar)}</span><span><b>${esc(p.name)}</b> zgaduje, opisują: <b>${esc(others)}</b></span></div>
      ${charWordHTML(w)}
      <div class="char-actions">
        <button class="char-btn char-pass" data-act="${attr({ type: 'pass' })}"><span>PAS</span><small>tracisz hasło, nie punkty</small></button>
        <button class="char-btn char-good" data-act="${attr({ type: 'correct' })}"><span>ZGADŁ! <b>+10</b></span><small>następne hasło</small></button>
      </div>
      <div class="char-counter"><span>✅ Zgadnięte: <b>${gs.guessed}</b></span><span>⏭️ Pominięte: <b>${gs.passed}</b></span></div>
      ${opts.note ? `<div class="char-note">${opts.note}</div>` : ''}
    </div>`;
  }
  function charForeheadHTML(gs, party, me, opts = {}) {
    const p = party.players[me];
    return `<div class="stage-card char-card char-forehead theme-char" style="--pc:${p.color};--ps:${p.soft}">
      <div class="char-head"><span class="pill pill-dark">🤳 Czółko</span><span class="pill pill-light">${opts.ready ? 'Za chwilę start' : 'Twoja tura!'}</span></div>
      ${timerHTML(gs.timeLeft)}
      <div class="forehead-visual"><span class="forehead-phone">📱</span><span class="forehead-av">${esc(p.avatar)}</span><span class="forehead-band">CZOŁO</span></div>
      <div class="forehead-title">${opts.ready ? 'Przygotuj czoło!' : 'Zgadujesz! Nie podglądaj!'}</div>
      <p class="forehead-sub">${opts.ready ? 'Pozostali gracze zaraz zobaczą pierwsze hasło. Opisują je słowami – Ty zgadujesz na głos.' : 'Pozostali widzą hasła i klikają ZGADŁ / PASS. Ty nie widzisz ekranu – zgaduj na głos!'}</p>
      ${opts.ready ? `<button class="btn btn-primary btn-xl" data-act="${attr({ type: 'start' })}">START! ⏱️ 60 s</button>` : `<div class="forehead-pulse"><span class="dots-anim big"><i></i><i></i><i></i></span> Hasła lecą na ekrany pozostałych…</div>`}
    </div>`;
  }
  function charSummaryHTML(gs, party, remote, opts = {}) {
    const l = gs.last, p = party.players[l.pi];
    const lastTurn = gs.seq + 1 >= gs.total;
    return `<div class="stage-card char-card char-summary theme-char" style="--pc:${p.color};--ps:${p.soft}">
      <div class="truth-result-emoji">${l.guessed >= 4 ? '🤯' : l.guessed >= 2 ? '🎉' : '😅'}</div>
      <div class="truth-result-title">Koniec tury: ${esc(p.name)}</div>
      <div class="char-summary-stats"><div><b>${l.guessed}</b><span>zgadnięte hasła</span></div><div><b>${l.passed}</b><span>pominięte</span></div><div class="is-plus"><b>+${l.gain}</b><span>punktów</span></div></div>
      <div class="truth-result-sub">${l.guessed === 0 ? 'Bywa! Następny gracz dostanie łatwiejsze? Nie, pula jest losowa.' : l.guessed >= 4 ? 'Czytanie w myślach poziom: mistrzowski.' : 'Niezły wynik! Kolejna tura może go przebić.'}</div>
      ${remote ? `<div class="next-hint">${lastTurn ? 'Za chwilę wyniki końcowe…' : 'Następny gracz za chwilę…'}</div>` : `<button class="btn btn-primary btn-md" data-act="${attr({ type: 'next' })}">${lastTurn ? 'Pokaż wyniki' : 'Następna tura'} →</button>`}
      <span class="auto-bar"><i></i></span>
    </div>`;
  }
  Games.charades = {
    id: 'charades',
    init(ctx) {
      const n = ctx.party.players.length;
      return { order: Array.from({ length: n }, (_, i) => i), total: n, seq: 0, turn: 0, phase: ctx.party.mode === 'single' ? 'handoff' : 'ready', scores: new Array(n).fill(0), words: shuffle(IMP.charades), wordPtr: 0, currentWord: null, guessed: 0, passed: 0, timeLeft: 60, turnStartAt: 0, last: null };
    },
    begin(ctx) { ctx.emit(); },
    action(ctx, a, pi) {
      const gs = ctx.gs, party = ctx.party, single = party.mode === 'single';
      if (a.type === 'handoff' && single && gs.phase === 'handoff' && pi === gs.turn) { charStartPlay(ctx); return; }
      if (a.type === 'start' && gs.phase === 'ready' && pi === gs.turn) { charStartPlay(ctx); return; }
      if (a.type === 'correct' || a.type === 'pass') {
        if (gs.phase !== 'play') return;
        const allowed = single || pi === 0 || pi !== gs.turn;
        if (!allowed) return;
        const remain = Math.max(0.1, 60 - (Date.now() - gs.turnStartAt) / 1000);
        if (a.type === 'correct') {
          gs.scores[gs.turn] += 10; gs.guessed++; gs.wordPtr++;
          ctx.sound('correct'); ctx.vibrate(25);
        } else {
          gs.passed++; gs.wordPtr++;
          ctx.sound('pop');
        }
        if (gs.wordPtr >= gs.words.length) { charEndTurn(ctx); return; }
        gs.currentWord = gs.words[gs.wordPtr]; gs.timeLeft = Math.round(remain * 10) / 10;
        ctx.emit();
        return;
      }
      if (a.type === 'next' && pi === 0 && gs.phase === 'summary') { ctx.clearTimer('next'); nextChar(ctx); }
    },
    key(gs) { return `char-${gs.seq}-${gs.phase}${gs.phase === 'play' ? '-' + gs.wordPtr : ''}`; },
    renderHost(ctx) {
      const gs = ctx.gs, party = ctx.party, single = party.mode === 'single';
      if (gs.phase === 'handoff') return handoffHTML(party, gs.turn, `Czółko · Tura ${gs.seq + 1} z ${gs.total}`, 'Czółko zakłada: <em>{name}</em>', 'Telefon idzie w górę (albo w dłoń opisujących). Zgadujący nie patrzy na ekran!', 'Jestem gotowy(a)!');
      if (gs.phase === 'ready') {
        if (gs.turn === 0) return charForeheadHTML(gs, party, 0, { ready: true });
        return waitingCard(party, gs.turn, '{name} szykuje się do Czółka', `Tura ${gs.seq + 1} z ${gs.total}`, `<div class="waiting-note">Trzymaj telefon na czole albo odwróć wzrok. Pozostali gracze zaraz zobaczą pierwsze hasło.</div>`);
      }
      if (gs.phase === 'play') {
        if (!single && gs.turn === 0) return charForeheadHTML(gs, party, 0, { ready: false });
        return charBoardHTML(gs, party, { note: single ? '☝️ Zgadujący nie patrzy na ekran. Ktoś z pozostałych niech klika ZGADŁ / PAS.' : `Sterujecie na ekranie gospodarza, a ${esc(party.players[gs.turn].name)} zgaduje na głos.` });
      }
      return charSummaryHTML(gs, party, false);
    },
    renderRemote(gs, me, party) {
      if (gs.phase === 'ready') {
        if (me === gs.turn) return charForeheadHTML(gs, party, me, { ready: true });
        return waitingCard(party, gs.turn, '{name} zaraz zaczyna Czółko', `Tura ${gs.seq + 1} z ${gs.total}`, `<div class="waiting-note">Przygotuj się do opisywania haseł – bez używania słów z karty!</div>`);
      }
      if (gs.phase === 'play') {
        if (me === gs.turn) return charForeheadHTML(gs, party, me, { ready: false });
        return charBoardHTML(gs, party, { note: `Opisujecie hasło dla ${esc(party.players[gs.turn].name)}. Klikajcie, gdy zgadnie!` });
      }
      return charSummaryHTML(gs, party, true);
    },
    update(ctxOrSnap, root, elapsed) { updateTimer(root, elapsed); }
  };
  function charStartPlay(ctx) {
    const gs = ctx.gs;
    gs.phase = 'play'; gs.currentWord = gs.words[gs.wordPtr];
    gs.guessed = 0; gs.passed = 0; gs.timeLeft = 60; gs.turnStartAt = Date.now(); gs.last = null;
    ctx.sound('beep'); ctx.emit();
    ctx.clearTimer('char');
    ctx.setTimer('char', 60000, () => charEndTurn(ctx));
  }
  function charEndTurn(ctx) {
    const gs = ctx.gs;
    ctx.clearTimer('char');
    gs.phase = 'summary';
    gs.last = { pi: gs.turn, guessed: gs.guessed, passed: gs.passed, gain: gs.guessed * 10 };
    ctx.sound('buzzer'); ctx.vibrate([50, 40, 50]);
    ctx.emit();
    ctx.setTimer('next', 3800, () => nextChar(ctx));
  }
  function nextChar(ctx) {
    const gs = ctx.gs;
    gs.seq++;
    if (gs.seq >= gs.total) { ctx.finish(); return; }
    gs.turn = gs.order[gs.seq]; gs.phase = ctx.party.mode === 'single' ? 'handoff' : 'ready';
    gs.currentWord = null; gs.guessed = 0; gs.passed = 0; gs.last = null; gs.timeLeft = 60;
    ctx.emit();
  }
})();
