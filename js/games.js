/* Impresownia Quiz – silnik pojedynków quizowych */
(function () {
  const { clamp, shuffle, pick } = U;
  const CATS = window.QUIZ_CATEGORIES || [];
  const CAT_BY_ID = {};
  CATS.forEach(c => { CAT_BY_ID[c.id] = c; });
  const ALL = (window.IMP && IMP.quiz) || [];
  const BY_CAT = {};
  ALL.forEach((q, idx) => { (BY_CAT[q.cat] = BY_CAT[q.cat] || []).push(idx); });

  function uid() { return Math.random().toString(36).slice(2, 10); }
  function questionCount(catId) { return (BY_CAT[catId] || []).length; }
  function totalQuestions() { return ALL.length; }
  function catMeta(id) { return CAT_BY_ID[id] || { id, name: id, emoji: '❓', color: '#9b7bff', desc: '' }; }

  function offerCategories(state, count) {
    const n = count || 6;
    const all = CATS.map(c => c.id).filter(id => questionCount(id) > 0);
    const used = state.usedCats || [];
    const keepFree = Math.max(0, all.length - n);
    const banned = used.slice(-Math.min(4, keepFree));
    let pool = all.filter(id => !banned.includes(id));
    let picked = shuffle(pool).slice(0, n);
    if (picked.length < n) {
      picked = picked.concat(shuffle(all.filter(id => !picked.includes(id))).slice(0, n - picked.length));
    }
    return picked;
  }

  function createMatch(opts) {
    const mode = opts.mode === 'duel' ? 'duel' : 'solo';
    const players = mode === 'solo' ? [opts.host] : [opts.host, opts.guest];
    const n = players.length;
    const state = {
      gameId: opts.gameId || uid(),
      matchNonce: uid(),
      mode,
      totalRounds: opts.totalRounds || 8,
      players,
      round: 0,
      chooser: mode === 'solo' ? 0 : (opts.firstChooser === 1 ? 1 : 0),
      phase: 'choose',
      offered: [],
      usedCats: [],
      question: null,
      qNonce: 0,
      qDuration: 18,
      answers: new Array(n).fill(null),
      revealed: false,
      scores: new Array(n).fill(0),
      streaks: new Array(n).fill(0),
      bestStreak: new Array(n).fill(0),
      lifelines: players.map(() => ({ fifty: false, double: false })),
      doubleActive: new Array(n).fill(false),
      removed: players.map(() => []),
      usedQuestions: {},
      history: [],
      startedAt: Date.now(),
      finishedAt: null,
      winners: [],
      closedReason: null
    };
    state.offered = offerCategories(state);
    return state;
  }

  function buildQuestion(state, catId) {
    const pool = BY_CAT[catId] || [];
    let used = state.usedQuestions[catId] || [];
    let avail = pool.filter(i => !used.includes(i));
    if (!avail.length) { used = []; avail = pool.slice(); }
    const qid = pick(avail);
    state.usedQuestions[catId] = used.concat(qid);
    const raw = ALL[qid];
    const meta = catMeta(catId);
    const order = shuffle(raw.a.map((text, i) => ({ text, correct: i === raw.c })));
    return {
      id: qid,
      catId,
      catName: meta.name,
      catEmoji: meta.emoji,
      catColor: meta.color,
      q: raw.q,
      options: order.map(o => o.text),
      correctIdx: order.findIndex(o => o.correct),
      why: raw.why || '',
      num: state.round + 1
    };
  }

  function chooseCategory(state, catId, pi) {
    if (!state || state.phase !== 'choose') return false;
    if (pi != null && pi !== state.chooser) return false;
    if (!state.offered.includes(catId)) return false;
    const n = state.players.length;
    state.usedCats.push(catId);
    state.question = buildQuestion(state, catId);
    state.qNonce++;
    state.phase = 'question';
    state.answers = new Array(n).fill(null);
    state.revealed = false;
    state.removed = state.players.map(() => []);
    state.doubleActive = new Array(n).fill(false);
    state.qDuration = state.mode === 'solo' ? 18 : 18;
    return true;
  }

  function allAnswered(state) {
    return state.answers.every(a => a !== null);
  }

  function answer(state, pi, idx, elapsedSec) {
    if (!state || state.phase !== 'question') return null;
    if (pi == null || pi < 0 || pi >= state.players.length) return null;
    if (state.answers[pi]) return null;
    if (idx == null || idx < 0 || idx > state.question.options.length - 1) return null;
    if ((state.removed[pi] || []).includes(idx)) return null;
    const duration = state.qDuration || 18;
    const elapsed = clamp(Number(elapsedSec) || 0, 0, duration);
    const correct = idx === state.question.correctIdx;
    let rec;
    if (correct) {
      const speed = Math.round(50 * Math.max(0, 1 - elapsed / duration));
      const prevStreak = state.streaks[pi] || 0;
      const combo = prevStreak >= 1 ? Math.min(50, prevStreak * 10) : 0;
      let gain = 100 + speed + combo;
      if (state.doubleActive[pi]) gain *= 2;
      gain = Math.round(gain);
      state.scores[pi] = (state.scores[pi] || 0) + gain;
      state.streaks[pi] = prevStreak + 1;
      state.bestStreak[pi] = Math.max(state.bestStreak[pi] || 0, state.streaks[pi]);
      rec = { idx, correct: true, gain, elapsed: Math.round(elapsed * 10) / 10, speed, combo, doubled: !!state.doubleActive[pi], timedOut: false };
    } else {
      state.streaks[pi] = 0;
      rec = { idx, correct: false, gain: 0, elapsed: Math.round(elapsed * 10) / 10, speed: 0, combo: 0, doubled: false, timedOut: false };
    }
    state.answers[pi] = rec;
    return rec;
  }

  function reveal(state) {
    if (!state || state.phase !== 'question') return false;
    const n = state.players.length;
    for (let i = 0; i < n; i++) {
      if (!state.answers[i]) {
        state.streaks[i] = 0;
        state.answers[i] = { idx: null, correct: false, gain: 0, elapsed: state.qDuration, speed: 0, combo: 0, doubled: false, timedOut: true };
      }
    }
    state.phase = 'reveal';
    state.revealed = true;
    state.history.push({
      round: state.round,
      catId: state.question.catId,
      catName: state.question.catName,
      catEmoji: state.question.catEmoji,
      correct: state.answers.map(a => !!a.correct),
      gains: state.answers.map(a => a.gain || 0),
      timedOut: state.answers.map(a => !!a.timedOut)
    });
    return true;
  }

  function timeout(state) { return reveal(state); }

  function useLifeline(state, pi, kind) {
    if (!state || state.phase !== 'question') return false;
    if (pi == null || pi < 0 || pi >= state.players.length) return false;
    if (state.answers[pi]) return false;
    const ll = state.lifelines[pi];
    if (!ll || ll[kind]) return false;
    if (kind === 'fifty') {
      ll.fifty = true;
      const wrong = [];
      state.question.options.forEach((_, i) => { if (i !== state.question.correctIdx && !(state.removed[pi] || []).includes(i)) wrong.push(i); });
      state.removed[pi] = shuffle(wrong).slice(0, 2);
      return true;
    }
    if (kind === 'double') {
      ll.double = true;
      state.doubleActive[pi] = true;
      return true;
    }
    return false;
  }

  function finish(state) {
    state.phase = 'finished';
    state.finishedAt = Date.now();
    const max = Math.max(...state.scores);
    state.winners = state.scores.map((s, i) => s === max ? i : -1).filter(i => i >= 0);
    return state;
  }

  function nextRound(state) {
    if (!state || state.phase !== 'reveal') return false;
    if (state.round + 1 >= state.totalRounds) { finish(state); return true; }
    state.round++;
    state.chooser = (state.chooser + 1) % state.players.length;
    state.phase = 'choose';
    state.question = null;
    state.revealed = false;
    state.answers = new Array(state.players.length).fill(null);
    state.removed = state.players.map(() => []);
    state.doubleActive = new Array(state.players.length).fill(false);
    state.offered = offerCategories(state);
    return false;
  }

  function recordSummary(state, pi) {
    let correct = 0, answered = 0;
    const cats = {};
    (state.history || []).forEach(h => {
      const ok = !!(h.correct && h.correct[pi]);
      if (h.correct && h.correct.length > pi) answered++;
      if (ok) correct++;
      const c = cats[h.catId] || (cats[h.catId] = { correct: 0, total: 0 });
      c.total++; if (ok) c.correct++;
    });
    return {
      correct, answered,
      total: (state.history || []).length,
      score: (state.scores && state.scores[pi]) || 0,
      bestStreak: (state.bestStreak && state.bestStreak[pi]) || 0,
      cats,
      accuracy: answered ? Math.round((correct / answered) * 100) : 0
    };
  }

  window.QuizGame = {
    CATS, catMeta, questionCount, totalQuestions,
    offerCategories, createMatch, chooseCategory, answer, allAnswered, reveal, timeout,
    useLifeline, nextRound, finish, recordSummary
  };
})();
