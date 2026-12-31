/* Impresownia Quiz – sterowanie, obecność online, zaproszenia i pojedynki */
(function () {
  const C = window.AppCore;
  const Net = window.MQTTNet;
  const { S, $, $$, levelInfo, accuracy, recordIfNeeded, playSound, vibrate, confettiBurst, toast, renderModal, closeModal, openStats, openProfile, openConfirm, renderApp, renderTopbar, renderInvites, updateGameUI } = C;
  const { esc, fmt } = U;

  S.myId = (function () {
    try {
      let id = sessionStorage.getItem('impresownia_cid');
      if (!id) { id = 'u' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); sessionStorage.setItem('impresownia_cid', id); }
      return id;
    } catch (e) { return 'u' + Math.random().toString(36).slice(2, 12); }
  })();

  let lastPeerSig = '';
  let lastPresenceAt = 0;
  let pruneTimer = null;

  function cleanNick(n) { return U.cleanNick(n) || 'Gracz'; }
  function cleanAvatar(a) { return AVATARS.includes(a) || (typeof a === 'string' && a.length <= 24000 && /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(a)) ? a : U.pick(AVATARS); }
  function myPublic() { return { id: S.myId, nick: S.profile.nick, avatar: S.profile.avatar }; }
  function makePlayer(idx, p) {
    return { id: p.id || S.myId, nick: p.nick, avatar: p.avatar, color: PLAYER_COLORS[idx] || '#ff4f8b', soft: PLAYER_SOFT[idx] || '#ffd6e4' };
  }
  function presenceStatus() {
    if (S.duel && S.duel.active) return 'busy';
    return 'available';
  }
  function publishPresence() {
    if (!S.profile || Net.status !== 'online') return;
    Net.publish('presence', {
      id: S.myId, nick: S.profile.nick, avatar: S.profile.avatar,
      level: levelInfo(S.stats.xp).level, status: presenceStatus(), ts: Date.now()
    });
    lastPresenceAt = Date.now();
  }
  function peerSig() {
    return Object.values(S.peers).map(p => p.id + ':' + p.nick + ':' + p.avatar + ':' + p.status + ':' + p.level).sort().join('|') + '|' + (S.outgoing ? S.outgoing.targetId : '') + '|' + Object.keys(S.peers).length;
  }
  function renderHomeIfNeeded(force) {
    if (S.screen !== 'home') { lastPeerSig = ''; return; }
    const sig = peerSig();
    if (force || sig !== lastPeerSig) { lastPeerSig = sig; renderApp(); }
  }

  /* ================= obecność ================= */
  function onPresence(msg) {
    if (!msg || !msg.id || msg.id === S.myId) return;
    if (msg.bye) {
      if (S.peers[msg.id]) { delete S.peers[msg.id]; renderHomeIfNeeded(false); }
      return;
    }
    const prev = S.peers[msg.id];
    const peer = {
      id: msg.id,
      nick: cleanNick(msg.nick),
      avatar: cleanAvatar(msg.avatar),
      level: Number(msg.level) || 1,
      status: msg.status === 'busy' ? 'busy' : 'available',
      lastSeen: Date.now()
    };
    S.peers[msg.id] = peer;
    if (S.duel && S.duel.active && S.duel.opponent && S.duel.opponent.id === msg.id) S.duel.opponentSeenAt = Date.now();
    if (!prev || prev.nick !== peer.nick || prev.avatar !== peer.avatar || prev.status !== peer.status || prev.level !== peer.level) renderHomeIfNeeded(false);
  }
  function prunePeers() {
    const now = Date.now();
    let changed = false;
    Object.keys(S.peers).forEach(id => {
      if (!S.peers[id]) return;
      if (now - S.peers[id].lastSeen > 26000) { delete S.peers[id]; changed = true; }
    });
    // wygasłe zaproszenia przychodzące
    const before = S.invites.length;
    S.invites = S.invites.filter(inv => now - inv.ts <= 28000);
    if (S.invites.length !== before) renderInvites();
    // wygasłe zaproszenie wychodzące
    if (S.outgoing && now - S.outgoing.ts > 32000) {
      const o = S.outgoing;
      S.outgoing = null;
      Net.publish('invite', { cancel: true, inviteId: o.inviteId, from: myPublic() }, o.targetId);
      renderInvites(); renderHomeIfNeeded(true);
      toast('Zaproszenie wygasło — brak odpowiedzi.');
    }
    // utrata przeciwnika w aktywnym pojedynku
    if (S.duel && S.duel.active && S.duel.opponentSeenAt && now - S.duel.opponentSeenAt > 45000) {
      endDuelLocal('Połączenie z przeciwnikiem zostało utracone.');
      return;
    }
    if (changed) renderHomeIfNeeded(false);
    // status połączenia na stronie głównej
    if (S.screen === 'home' && !S.modal) {
      const pill = document.querySelector('.net-pill');
      if (pill) {
        const cls = S.netStatus === 'online' ? 'is-on' : S.netStatus === 'connecting' ? 'is-wait' : 'is-off';
        if (!pill.classList.contains(cls)) { pill.className = 'net-pill ' + cls; }
      }
    }
  }
  function handleNetStatus(status, err) {
    S.netStatus = status; S.netError = err || '';
    if (status === 'online') {
      publishPresence();
      if (S.duel && S.duel.active) {
        S.duel.opponentSeenAt = Date.now();
        if (S.duel.role === 'host') broadcastState();
        else sendDuelAction({ t: 'join' });
      }
    } else if (status === 'offline') {
      S.peers = {};
    }
    if (!S.profile || S.screen === 'onboarding') return;
    renderTopbar();
    if (S.screen === 'home') renderApp();
    else { renderInvites(); if (S.screen === 'duel-wait') renderApp(); }
  }

  /* ================= zaproszenia ================= */
  function sendInvite(targetId) {
    if (S.outgoing || S.screen !== 'home') return;
    const peer = S.peers[targetId];
    if (!peer) { toast('Ten gracz nie jest już online.'); return; }
    if (peer.status === 'busy') { toast(peer.nick + ' gra teraz pojedynek.'); return; }
    if (Net.status !== 'online') { toast('Brak połączenia — spróbuj ponownie za chwilę.'); return; }
    const inviteId = 'g' + Math.random().toString(36).slice(2, 10);
    S.outgoing = { inviteId, targetId, targetNick: peer.nick, ts: Date.now() };
    Net.publish('invite', { inviteId, from: myPublic(), ts: Date.now() }, targetId);
    playSound('pop');
    renderInvites(); renderHomeIfNeeded(true);
  }
  function cancelOutgoing(quiet) {
    const o = S.outgoing;
    if (!o) return;
    S.outgoing = null;
    Net.publish('invite', { cancel: true, inviteId: o.inviteId, from: myPublic() }, o.targetId);
    renderInvites(); renderHomeIfNeeded(true);
    if (!quiet) { toast('Zaproszenie anulowane.'); playSound('ui'); }
  }
  function onInviteMsg(msg) {
    if (!msg || !msg.from || !msg.from.id || msg.from.id === S.myId || !msg.inviteId) return;
    if (msg.cancel) {
      const before = S.invites.length;
      S.invites = S.invites.filter(inv => inv.inviteId !== msg.inviteId);
      if (S.invites.length !== before) renderInvites();
      return;
    }
    if (!S.profile) return;
    if (S.duel && S.duel.active) {
      Net.publish('invite-reply', { inviteId: msg.inviteId, accept: false, from: myPublic(), reason: 'busy' }, msg.from.id);
      return;
    }
    if (S.invites.some(inv => inv.inviteId === msg.inviteId)) return;
    const from = { id: msg.from.id, nick: cleanNick(msg.from.nick), avatar: cleanAvatar(msg.from.avatar) };
    S.invites.push({ inviteId: msg.inviteId, from, ts: Date.now() });
    playSound('invite'); vibrate([45, 35, 45]);
    toast(`${from.nick} zaprasza Cię do quizowego pojedynku!`);
    renderInvites();
  }
  function onReplyMsg(msg) {
    if (!msg || !msg.from || !msg.inviteId) return;
    if (!S.outgoing || S.outgoing.inviteId !== msg.inviteId) return;
    if (msg.from.id !== S.outgoing.targetId) return;
    const o = S.outgoing;
    S.outgoing = null;
    if (msg.accept) {
      renderInvites(); renderHomeIfNeeded(true);
      startHostDuel(cleanNick(msg.from.nick), cleanAvatar(msg.from.avatar), msg.from.id, msg.inviteId);
    } else {
      renderInvites(); renderHomeIfNeeded(true);
      toast(`${cleanNick(msg.from.nick)} odrzuca zaproszenie${msg.reason === 'busy' ? ' (jest w pojedynku)' : ''}.`);
      playSound('wrong');
    }
  }
  function acceptInvite() {
    if (!S.invites.length) return;
    const inv = S.invites.shift();
    // odrzuć pozostałe oczekujące zaproszenia
    S.invites.forEach(other => Net.publish('invite-reply', { inviteId: other.inviteId, accept: false, from: myPublic(), reason: 'busy' }, other.from.id));
    S.invites = [];
    renderInvites();
    cancelOutgoing(true);
    // zakończ ewentualną grę solo
    clearGameTimers();
    S.gs = null; S.lastRecord = null; S.qPending = false; S.qView = null;
    const inviteId = inv.inviteId;
    const stateTopic = Net.prefix + 'game/' + inviteId + '/state';
    const actionTopic = Net.prefix + 'game/' + inviteId + '/action';
    S.duel = {
      id: inviteId, role: 'guest', active: true,
      hostId: inv.from.id,
      opponent: { id: inv.from.id, nick: inv.from.nick, avatar: inv.from.avatar },
      opponentSeenAt: Date.now(),
      stateTopic, actionTopic
    };
    S.mode = 'duel'; S.role = 'guest'; S.playerIndex = 1;
    Net.subscribe(stateTopic, guestStateHandler);
    S.screen = 'duel-wait';
    closeModal(); renderApp();
    playSound('pop');
    publishPresence();
    setTimeout(() => {
      if (!S.duel || S.duel.id !== inviteId || S.duel.role !== 'guest') return;
      Net.publish('invite-reply', { inviteId, accept: true, from: myPublic() }, inv.from.id);
    }, 140);
    setTimeout(() => {
      if (!S.duel || S.duel.id !== inviteId || S.duel.role !== 'guest') return;
      if (S.screen === 'duel-wait') sendDuelAction({ t: 'join' });
    }, 1300);
    setTimeout(() => {
      if (!S.duel || S.duel.id !== inviteId || S.duel.role !== 'guest') return;
      if (S.screen === 'duel-wait') endDuelLocal('Nie udało się połączyć z gospodarzem. Spróbuj ponownie.', true);
    }, 14000);
  }
  function declineInvite() {
    if (!S.invites.length) return;
    const inv = S.invites.shift();
    Net.publish('invite-reply', { inviteId: inv.inviteId, accept: false, from: myPublic() }, inv.from.id);
    playSound('ui');
    renderInvites();
    if (S.invites.length) toast('Odrzucono zaproszenie.');
  }
  function cancelGuestWait() {
    if (S.duel && S.duel.role === 'guest') sendDuelAction({ t: 'leave' });
    endDuelLocal('Anulowano łączenie.', true, true);
  }

  /* ================= mecz: wspólne ================= */
  function clearGameTimers() {
    clearTimeout(S.gameTimeout); clearTimeout(S.nextTimeout);
    S.gameTimeout = null; S.nextTimeout = null;
  }
  function stopDuelSubscriptions() {
    if (!S.duel) return;
    Net.unsubscribe(S.duel.stateTopic, guestStateHandler);
    Net.unsubscribe(S.duel.actionTopic, hostActionHandler);
  }
  function endDuelLocal(message, showToast, silent) {
    clearGameTimers();
    stopDuelSubscriptions();
    S.duel = null;
    S.gs = null; S.qPending = false; S.qView = null; S.screen = 'home';
    closeModal(); renderApp();
    publishPresence();
    if (showToast !== false && message) toast(message);
    if (silent) playSound('ui');
  }
  function abandonDuel() {
    if (!S.duel) return;
    if (S.duel.role === 'host') {
      const closed = Object.assign({}, S.gs || {}, { phase: 'closed', closedReason: 'Gospodarz zakończył pojedynek.' });
      Net.publishTopic(S.duel.stateTopic, { state: closed, hostId: S.myId, ts: Date.now() });
    } else {
      sendDuelAction({ t: 'leave' });
    }
    endDuelLocal('Opuszczasz pojedynek.', true);
  }
  function handleLeaveGame() {
    if (S.screen === 'duel-wait') { cancelGuestWait(); return; }
    if (S.screen === 'results') {
      if (S.duel) abandonDuel();
      else { clearGameTimers(); S.gs = null; S.screen = 'home'; renderApp(); playSound('ui'); publishPresence(); }
      return;
    }
    if (S.screen === 'game') {
      if (S.duel) {
        openConfirm('🚪', 'Opuścić pojedynek?', 'Przeciwnik dostanie informację, że wyszedłeś, a wynik nie zostanie zapisany.', 'Tak, wychodzę', 'Zostaję', abandonDuel);
      } else {
        openConfirm('🏳️', 'Przerwać grę?', 'Wynik tej gry nie zostanie zapisany w statystykach.', 'Tak, przerwij', 'Gram dalej', () => {
          clearGameTimers(); S.gs = null; S.qPending = false; S.qView = null; S.screen = 'home'; closeModal(); renderApp(); playSound('ui');
        });
      }
    }
  }

  /* ================= solo ================= */
  function startSolo() {
    if (S.duel) return;
    cancelOutgoing(true);
    clearGameTimers();
    S.mode = 'solo'; S.role = 'host'; S.playerIndex = 0;
    S.lastRecord = null; S.qPending = false; S.qView = null;
    S.gs = QuizGame.createMatch({ mode: 'solo', host: makePlayer(0, myPublic()), totalRounds: 8 });
    S.screen = 'game';
    closeModal(); renderApp();
    playSound('pop');
    publishPresence();
  }
  function startRematchHost() {
    if (!S.duel || S.duel.role !== 'host') return;
    clearGameTimers();
    S.lastRecord = null; S.qPending = false; S.qView = null;
    S.gs = QuizGame.createMatch({
      mode: 'duel',
      host: makePlayer(0, myPublic()),
      guest: makePlayer(1, S.duel.opponent),
      totalRounds: 8,
      firstChooser: Math.random() < 0.5 ? 0 : 1
    });
    S.screen = 'game';
    broadcastState();
    renderApp(); playSound('pop');
  }

  /* ================= host: start pojedynku ================= */
  function startHostDuel(guestNick, guestAvatar, guestId, acceptedId) {
    clearGameTimers();
    cancelOutgoing(true);
    stopDuelSubscriptions();
    const gameId = acceptedId || ('g' + Math.random().toString(36).slice(2, 10));
    S.outgoing = null;
    const gameTopicBase = Net.prefix + 'game/' + gameId;
    S.duel = {
      id: gameId, role: 'host', active: true,
      hostId: S.myId,
      guestId,
      opponent: { id: guestId, nick: guestNick, avatar: guestAvatar },
      opponentSeenAt: Date.now(),
      stateTopic: gameTopicBase + '/state',
      actionTopic: gameTopicBase + '/action'
    };
    Net.subscribe(S.duel.actionTopic, hostActionHandler);
    S.mode = 'duel'; S.role = 'host'; S.playerIndex = 0;
    S.lastRecord = null; S.qPending = false; S.qView = null;
    S.gs = QuizGame.createMatch({
      mode: 'duel',
      gameId,
      host: makePlayer(0, myPublic()),
      guest: makePlayer(1, S.duel.opponent),
      totalRounds: 8,
      firstChooser: Math.random() < 0.5 ? 0 : 1
    });
    S.screen = 'game';
    closeModal(); renderInvites(); renderApp();
    broadcastState();
    // przypomnij stan gościowi, gdyby pierwsza wiadomość zginęła
    setTimeout(() => {
      if (S.duel && S.duel.id === gameId && S.duel.active) {
        broadcastState();
        publishPresence();
      }
    }, 600);
    setTimeout(() => {
      if (S.duel && S.duel.id === gameId && S.duel.active) broadcastState();
    }, 1600);
    playSound('pop'); vibrate([30, 30, 30]);
  }

  /* ================= host: akcje gry ================= */
  function broadcastState() {
    if (!S.duel || S.duel.role !== 'host' || !S.gs) return;
    Net.publishTopic(S.duel.stateTopic, { state: S.gs, hostId: S.myId, ts: Date.now() });
  }
  function emitHost() {
    broadcastState();
    renderApp();
  }
  function scheduleQuestionTimeout() {
    clearTimeout(S.gameTimeout);
    const gs = S.gs, nonce = gs.qNonce;
    S.gameTimeout = setTimeout(() => {
      if (S.gs !== gs || gs.phase !== 'question' || gs.qNonce !== nonce) return;
      QuizGame.timeout(gs);
      playSound('wrong'); vibrate([25, 40, 25]);
      emitHost();
    }, (gs.qDuration || 18) * 1000);
  }
  function revealNowHost() {
    clearTimeout(S.gameTimeout); S.gameTimeout = null;
    const gs = S.gs;
    if (!gs || gs.phase !== 'question') return;
    QuizGame.reveal(gs);
    emitHost();
  }
  function nextQuestionHost() {
    clearTimeout(S.gameTimeout); clearTimeout(S.nextTimeout);
    S.gameTimeout = null; S.nextTimeout = null;
    const gs = S.gs;
    if (!gs || gs.phase !== 'reveal') return;
    const ended = QuizGame.nextRound(gs);
    if (ended) finishMatchHost();
    else { playSound('pop'); emitHost(); }
  }
  function finishMatchHost() {
    clearGameTimers();
    S.qPending = false; S.qView = null;
    const gs = S.gs;
    S.screen = 'results';
    const rec = recordIfNeeded(gs, 0, S.duel ? S.duel.opponent : null);
    broadcastState();
    renderApp();
    publishPresence();
    const wonLike = gs.mode === 'solo' || (rec && (rec.won || rec.draw));
    if (wonLike) { playSound('win'); setTimeout(() => confettiBurst(2800), 110); }
    else playSound('lose');
    vibrate([40, 40, 70]);
  }
  function handleHostGameAction(act, pi, remote) {
    const gs = S.gs;
    if (!gs) return;
    const type = act.type || act.t;
    if (type === 'choose') {
      if (gs.phase !== 'choose' || pi !== gs.chooser) return;
      if (QuizGame.chooseCategory(gs, act.cat, pi)) {
        S.qPending = false; S.qView = null;
        playSound('pop');
        emitHost();
        scheduleQuestionTimeout();
      }
      return;
    }
    if (type === 'answer') {
      if (gs.phase !== 'question' || gs.answers[pi]) return;
      let elapsed = 0;
      if (remote) elapsed = Number(act.elapsed) || 0;
      else elapsed = S.qView ? (performance.now() - S.qView.shownAt) / 1000 : 0;
      const rec = QuizGame.answer(gs, pi, Number(act.idx), elapsed);
      if (!rec) return;
      S.qPending = false;
      if (pi === S.playerIndex) {
        playSound(rec.correct ? 'correct' : 'wrong');
        vibrate(rec.correct ? 35 : [25, 40, 25]);
      }
      if (QuizGame.allAnswered(gs)) revealNowHost();
      else emitHost();
      return;
    }
    if (type === 'lifeline') {
      if (QuizGame.useLifeline(gs, pi, act.kind)) {
        S.qPending = false;
        playSound('pop');
        emitHost();
      }
      return;
    }
    if (type === 'next') {
      if (gs.phase === 'reveal') nextQuestionHost();
      return;
    }
  }
  function hostActionHandler(msg) {
    if (!S.duel || S.duel.role !== 'host' || !S.duel.active) return;
    if (!msg || msg.from !== S.duel.guestId) return;
    S.duel.opponentSeenAt = Date.now();
    const t = msg.t || msg.type;
    if (t === 'join') { broadcastState(); publishPresence(); return; }
    if (t === 'leave') {
      const name = S.duel.opponent.nick;
      clearGameTimers();
      stopDuelSubscriptions();
      S.duel = null; S.gs = null; S.qPending = false; S.qView = null;
      closeModal(); S.screen = 'home'; renderApp(); publishPresence();
      toast(`${name} opuścił(a) pojedynek.`);
      return;
    }
    if (t === 'rematch') {
      if (S.screen === 'results' && S.gs && S.gs.phase === 'finished') startRematchHost();
      return;
    }
    handleHostGameAction(msg, 1, true);
  }
  function guestStateHandler(msg) {
    if (!S.duel || S.duel.role !== 'guest' || !S.duel.active) return;
    if (!msg || !msg.state || msg.hostId !== S.duel.hostId) return;
    const st = msg.state;
    if (st.phase === 'closed') {
      endDuelLocal(st.closedReason || 'Pojedynek zakończony.', true);
      return;
    }
    S.duel.opponentSeenAt = Date.now();
    const prev = S.gs;
    const wasResults = S.screen === 'results';
    S.gs = st; S.mode = 'duel'; S.role = 'guest'; S.playerIndex = 1; S.qPending = false;
    if (st.phase === 'finished') {
      if (S.screen !== 'results' || !S.lastRecord || S.lastRecord.gameId !== st.gameId) {
        S.screen = 'results'; S.qView = null;
        const rec = recordIfNeeded(st, 1, S.duel.opponent);
        renderApp();
        if (rec && (rec.won || rec.draw)) { playSound('win'); setTimeout(() => confettiBurst(2800), 110); }
        else playSound('lose');
        vibrate([40, 40, 70]);
      } else {
        renderApp();
      }
      return;
    }
    if (S.screen === 'duel-wait' || wasResults) {
      S.screen = 'game';
      if (wasResults) S.lastRecord = null;
      S.qView = null;
    }
    renderApp();
    if (st.phase === 'reveal' && (!prev || prev.phase !== 'reveal' || prev.qNonce !== st.qNonce)) {
      const my = st.answers && st.answers[1];
      if (my) {
        playSound(my.correct ? 'correct' : 'wrong');
        vibrate(my.correct ? 35 : [25, 40, 25]);
      }
    } else if (st.phase === 'question' && (!prev || prev.qNonce !== st.qNonce)) {
      playSound('pop');
    }
  }
  function sendDuelAction(msg) {
    if (!S.duel || !S.duel.active) return;
    if (S.duel.role === 'guest') {
      Net.publishTopic(S.duel.actionTopic, Object.assign({ from: S.myId }, msg));
    }
  }
  function sendGuestAct(act) {
    if (!S.duel || S.duel.role !== 'guest' || !S.duel.active) return;
    const gs = S.gs;
    if (!gs) return;
    if (act.type === 'choose') {
      if (gs.phase !== 'choose' || gs.chooser !== 1) return;
      sendDuelAction({ t: 'choose', cat: act.cat });
      return;
    }
    if (act.type === 'lifeline') {
      sendDuelAction({ t: 'lifeline', kind: act.kind });
      return;
    }
    if (act.type === 'next') {
      if (gs.phase === 'reveal') sendDuelAction({ t: 'next' });
      return;
    }
    if (act.type === 'answer') {
      if (gs.phase !== 'question' || S.qPending || (gs.answers && gs.answers[1])) return;
      const elapsed = S.qView ? (performance.now() - S.qView.shownAt) / 1000 : 0;
      S.qPending = true;
      sendDuelAction({ t: 'answer', idx: act.idx, elapsed });
      renderApp();
    }
  }
  function doLocalAct(act) {
    if (!S.gs) return;
    const gs = S.gs;
    if (act.type === 'answer' && (S.qPending || (gs.answers && gs.answers[S.playerIndex]))) return;
    if (act.type === 'answer') S.qPending = true;
    handleHostGameAction(act, S.playerIndex, false);
  }

  /* ================= formularze / profil ================= */
  function submitGate() {
    const inp = document.querySelector('[data-gate-nick]');
    const nick = U.cleanNick(inp ? inp.value : S.gateNick || '');
    if (nick.length < 2) {
      S.gateError = 'Wpisz nick składający się z co najmniej 2 znaków.';
      S.gateNick = inp ? inp.value : S.gateNick;
      renderApp(); playSound('wrong');
      const again = document.querySelector('[data-gate-nick]'); if (again) again.focus();
      return;
    }
    S.gateError = '';
    S.profile = { nick, avatar: cleanAvatar(S.gateAvatar), createdAt: Date.now() };
    C.saveProfile();
    S.screen = 'home';
    renderApp();
    playSound('win');
    startNet();
  }
  function saveProfileEdit() {
    const inp = document.querySelector('[data-profile-nick]');
    const nick = U.cleanNick(inp ? inp.value : S.modalNick || '');
    if (nick.length < 2) {
      S.modalError = 'Nick musi mieć co najmniej 2 znaki.';
      S.modalNick = inp ? inp.value : S.modalNick;
      renderModal(); playSound('wrong');
      return;
    }
    S.profile.nick = nick;
    S.profile.avatar = cleanAvatar(S.modalAvatar || S.profile.avatar);
    C.saveProfile();
    S.modalError = '';
    closeModal();
    renderApp();
    publishPresence();
    toast('Profil zaktualizowany!');
    playSound('pop');
  }
  function readAvatarFile(file, isProfile) {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { toast('Wybierz obraz PNG, JPG lub WebP.'); return; }
    if (file.size > 12 * 1024 * 1024) { toast('Zdjęcie jest za duże (maksymalnie 12 MB).'); return; }
    const reader = new FileReader();
    reader.onerror = () => toast('Nie udało się odczytać zdjęcia.');
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => toast('Nie udało się otworzyć tego zdjęcia.');
      image.onload = () => {
        const side = 160, scale = Math.min(1, side / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) { toast('Przeglądarka nie może przetworzyć zdjęcia.'); return; }
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        const avatar = canvas.toDataURL('image/jpeg', 0.78);
        if (avatar.length > 24000) { toast('Nie udało się zmniejszyć zdjęcia. Wybierz inne.'); return; }
        if (isProfile) {
          const nick = document.querySelector('[data-profile-nick]');
          S.modalNick = nick ? nick.value : S.profile.nick;
          S.modalAvatar = avatar;
          renderModal();
        } else {
          const nick = document.querySelector('[data-gate-nick]');
          S.gateNick = nick ? nick.value : S.gateNick;
          S.gateAvatar = avatar;
          renderApp();
        }
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* ================= sieć: start ================= */
  let netStarted = false;
  function startNet() {
    if (netStarted) { if (Net.status === 'online') publishPresence(); return; }
    netStarted = true;
    Net.onStatus(handleNetStatus);
    Net.subscribe('presence', onPresence);
    Net.subscribe('invite/' + S.myId, onInviteMsg);
    Net.subscribe('invite-reply/' + S.myId, onReplyMsg);
    Net.connect();
    clearInterval(pruneTimer);
    pruneTimer = setInterval(() => {
      if (S.profile) {
        prunePeers();
        if (Net.status === 'online' && Date.now() - lastPresenceAt > 3500) publishPresence();
      }
    }, 1500);
  }

  /* ================= zdarzenia ================= */
  document.addEventListener('click', e => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.matches('[data-backdrop]')) {
      if (S.modal && S.modal.type !== 'confirm') closeModal();
      return;
    }
    let el;
    if ((el = target.closest('[data-gate-avatar]'))) {
      const inp = document.querySelector('[data-gate-nick]');
      if (inp) S.gateNick = inp.value;
      S.gateAvatar = el.dataset.gateAvatar;
      renderApp(); playSound('pop');
      const again = document.querySelector('[data-gate-nick]'); if (again) again.focus();
      return;
    }
    if ((el = target.closest('[data-gate-avatar-reset]'))) { S.gateAvatar = U.pick(AVATARS); renderApp(); return; }
    if ((el = target.closest('[data-gate-submit]'))) { submitGate(); return; }
    if ((el = target.closest('[data-close-modal]'))) { closeModal(); playSound('ui'); return; }
    if ((el = target.closest('[data-confirm-yes]'))) {
      const fn = S.modal && S.modal.confirm && S.modal.confirm.onYes;
      closeModal();
      if (fn) fn();
      return;
    }
    if ((el = target.closest('[data-go-home]'))) {
      if (S.modal) { if (S.modal.type !== 'confirm') closeModal(); return; }
      if (S.screen === 'home') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (['game', 'results', 'duel-wait'].includes(S.screen)) handleLeaveGame();
      return;
    }
    if ((el = target.closest('[data-toggle-sound]'))) {
      S.muted = !S.muted; C.saveMuted(); renderTopbar(); if (!S.muted) playSound('ui'); return;
    }
    if ((el = target.closest('[data-open-stats]'))) { openStats(); playSound('ui'); return; }
    if ((el = target.closest('[data-open-profile]'))) {
      S.modalAvatar = S.profile.avatar; S.modalNick = S.profile.nick; openProfile(); playSound('ui'); return;
    }
    if ((el = target.closest('[data-profile-avatar]'))) {
      const inp = document.querySelector('[data-profile-nick]');
      if (inp) S.modalNick = inp.value;
      S.modalAvatar = el.dataset.profileAvatar;
      renderModal(); playSound('pop'); return;
    }
    if ((el = target.closest('[data-profile-avatar-reset]'))) { S.modalAvatar = U.pick(AVATARS); renderModal(); return; }
    if ((el = target.closest('[data-profile-save]'))) { saveProfileEdit(); return; }
    if ((el = target.closest('[data-reset-stats]'))) {
      openConfirm('🗑️', 'Zresetować statystyki?', 'Usuniesz wyniki, osiągnięcia, ranking i historię gier. Tej operacji nie można cofnąć.', 'Resetuj', 'Anuluj', () => {
        const fresh = { games: 0, solo: 0, duel: 0, wins: 0, losses: 0, draws: 0, totalScore: 0, bestScore: 0, correct: 0, answered: 0, bestStreak: 0, xp: 0, rating: 1000, categories: {}, history: [], achievements: {}, dayStreak: 0, lastDay: '', perfectGames: 0 };
        Object.keys(S.stats).forEach(k => delete S.stats[k]);
        Object.assign(S.stats, fresh);
        S.recorded = {}; S.lastRecord = null;
        C.saveStats();
        openStats(); renderTopbar();
        publishPresence();
        toast('Statystyki zresetowane.');
      });
      return;
    }
    if ((el = target.closest('[data-solo-start]'))) { startSolo(); return; }
    if ((el = target.closest('[data-focus-online]'))) {
      const p = document.getElementById('online-panel'); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if ((el = target.closest('[data-invite-peer]'))) {
      const id = el.dataset.invitePeer;
      if (S.outgoing && S.outgoing.targetId === id) cancelOutgoing(false);
      else sendInvite(id);
      return;
    }
    if ((el = target.closest('[data-cancel-invite]'))) { cancelOutgoing(false); return; }
    if ((el = target.closest('[data-accept-invite]'))) { acceptInvite(); return; }
    if ((el = target.closest('[data-decline-invite]'))) { declineInvite(); return; }
    if ((el = target.closest('[data-cancel-wait]'))) { cancelGuestWait(); return; }
    if ((el = target.closest('[data-net-retry]'))) { S.netStatus = 'connecting'; S.netError = ''; Net.retry(); renderTopbar(); if (S.screen === 'home') renderApp(); return; }
    if ((el = target.closest('[data-refresh-presence]'))) { publishPresence(); toast('Lista graczy odświeżona.'); playSound('ui'); return; }
    if ((el = target.closest('[data-rematch]'))) {
      if (!S.duel) { startSolo(); return; }
      if (S.duel.role === 'host') startRematchHost();
      else { sendDuelAction({ t: 'rematch' }); toast('Wysłano prośbę o rewanż…'); }
      return;
    }
    if ((el = target.closest('[data-leave-game]'))) { handleLeaveGame(); return; }
    if ((el = target.closest('[data-game-act]'))) {
      if (el.disabled) return;
      let act; try { act = JSON.parse(el.dataset.gameAct); } catch (err) { return; }
      if (S.duel && S.duel.role === 'guest') sendGuestAct(act);
      else doLocalAct(act);
      return;
    }
  });
  document.addEventListener('change', e => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement) || !target.files || !target.files[0]) return;
    if (target.matches('[data-gate-avatar-file]')) readAvatarFile(target.files[0], false);
    if (target.matches('[data-profile-avatar-file]')) readAvatarFile(target.files[0], true);
    target.value = '';
  });

  document.addEventListener('input', e => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.matches('[data-gate-nick]')) { S.gateNick = t.value; if (S.gateError) { S.gateError = ''; const err = document.querySelector('.onboard-card .modal-error'); if (err) err.remove(); } return; }
    if (t.matches('[data-profile-nick]')) { S.modalNick = t.value; return; }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const t = e.target;
      if (t instanceof Element && t.matches('[data-gate-nick]')) { e.preventDefault(); submitGate(); return; }
      if (t instanceof Element && t.matches('[data-profile-nick]')) { e.preventDefault(); saveProfileEdit(); return; }
    }
    if (e.key === 'Escape' && S.modal) {
      if (S.modal.type !== 'confirm') closeModal();
    }
  });

  window.addEventListener('pagehide', () => {
    try {
      if (S.profile && Net.status === 'online') Net.publish('presence', { id: S.myId, bye: true });
      if (S.duel && S.duel.active) {
        if (S.duel.role === 'host') {
          const closed = Object.assign({}, S.gs || {}, { phase: 'closed', closedReason: 'Gospodarz zakończył pojedynek.' });
          Net.publishTopic(S.duel.stateTopic, { state: closed, hostId: S.myId, ts: Date.now() });
        } else {
          sendDuelAction({ t: 'leave' });
        }
      }
    } catch (e) {}
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && S.profile && Net.status === 'online') publishPresence();
  });

  /* ================= pętla UI i start ================= */
  function uiLoop() {
    try { updateGameUI(); } catch (e) {}
    requestAnimationFrame(uiLoop);
  }
  function boot() {
    renderApp();
    if (S.profile) startNet();
    requestAnimationFrame(uiLoop);
    if (S.screen === 'onboarding') {
      setTimeout(() => { const inp = document.querySelector('[data-gate-nick]'); if (inp) inp.focus(); }, 120);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  Object.assign(window, {
    __Control: {
      startSolo, startRematchHost, abandonDuel, handleLeaveGame, acceptInvite, declineInvite, sendInvite,
      endDuelLocal, hostActionHandler, guestStateHandler, broadcastState, publishPresence, startNet
    }
  });
})();
