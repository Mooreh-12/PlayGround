
  /* ============================================================
     Modal potwierdzenia
     ============================================================ */
  function openConfirm({ icon = 'info', title, text, confirmLabel = 'Potwierdź', cancelLabel = 'Anuluj', confirmAction, danger = false }) {
    const html = `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal confirm-modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <div class="confirm-ico">${ic(icon)}</div>
        <h3 id="confirm-title">${esc(title)}</h3>
        <p>${esc(text)}</p>
        <div class="confirm-actions">
          <button class="btn btn-ghost" type="button" data-modal-close>${esc(cancelLabel)}</button>
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" type="button" data-confirm="${esc(confirmAction)}">${esc(confirmLabel)}</button>
        </div>
      </div>
    </div>`;
    const root = $('#modal-root');
    lastFocused = document.activeElement;
    root.innerHTML = html;
    document.body.classList.add('modal-open');
    window.setTimeout(() => {
      const el = root.querySelector('[data-modal-close]');
      if (el && el.isConnected) { try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
    }, 40);
  }
  function handleConfirm(action) {
    if (action === 'reset') {
      modalPausesGame = false;
      closeModal(false);
      resetProgress();
      playSound('click');
      showToast({ title: 'Gotowe', name: 'Postęp zresetowany', desc: 'Zaczynasz naukę od nowa — powodzenia!', icon: 'refresh' });
      showView('progress');
    } else if (action === 'exit-game') {
      modalPausesGame = false;
      closeModal(false);
      playSound('click');
      showView('modes');
    }
  }

  /* ============================================================
     Konfiguracja rundy (setup)
     ============================================================ */
  function resolveElementPool(presetId) {
    if (presetId === 'hard') {
      const hard = ELEMENTS.filter(e => (state.mistakesEl[e.z] || 0) > 0);
      if (hard.length) return { pool: hard, fallback: false };
      return { pool: ELEMENTS.slice(), fallback: true };
    }
    const preset = ELEMENT_PRESETS.find(p => p.id === presetId) || ELEMENT_PRESETS[0];
    if (!preset || typeof preset.filter !== 'function') return { pool: ELEMENTS.slice(), fallback: false };
    return { pool: ELEMENTS.filter(preset.filter), fallback: false };
  }
  function resolveCompoundPool(presetId) {
    if (presetId === 'hard') {
      const hard = COMPOUNDS.filter(c => (state.mistakesCp[c.f] || 0) > 0);
      if (hard.length) return { pool: hard, fallback: false };
      return { pool: COMPOUNDS.slice(), fallback: true };
    }
    if (presetId === 'all' || !COMPOUND_CATS[presetId]) return { pool: COMPOUNDS.slice(), fallback: false };
    return { pool: COMPOUNDS.filter(c => c.c === presetId), fallback: false };
  }
  function presetSummary(topic, presetId) {
    if (topic === 'compound') {
      const p = COMPOUND_PRESETS.find(x => x.id === presetId) || COMPOUND_PRESETS[0];
      if (presetId === 'hard') {
        const n = COMPOUNDS.filter(c => (state.mistakesCp[c.f] || 0) > 0).length;
        return n ? `Trudne dla mnie (${n})` : 'Trudne dla mnie (brak błędów → całość)';
      }
      return p ? p.name : 'Wszystkie wzory';
    }
    const p = ELEMENT_PRESETS.find(x => x.id === presetId) || ELEMENT_PRESETS[0];
    if (presetId === 'hard') {
      const n = ELEMENTS.filter(e => (state.mistakesEl[e.z] || 0) > 0).length;
      return n ? `Trudne dla mnie (${n})` : 'Trudne dla mnie (brak błędów → całość)';
    }
    return p ? p.name : 'Cała tablica';
  }
  function openSetup(modeId) {
    const mode = MODE_BY_ID[modeId];
    if (!mode) return;
    setup = {
      modeId, style: 'learn', presetId: mode.kind === 'pairs' ? 'first20' : 'all',
      pairsCount: 8, scope: 'all'
    };
    renderSetupModal(null, true);
  }
  function setupSummaryHtml() {
    const mode = MODE_BY_ID[setup.modeId];
    if (!mode) return '';
    if (mode.kind === 'arcade') {
      const scopeText = setup.scope === 'element' ? 'tylko pierwiastki' : setup.scope === 'compound' ? 'tylko wzory i skróty' : 'pierwiastki i wzory';
      return `60 sekund · ${scopeText} · bez limitu serca`;
    }
    if (mode.kind === 'pairs') {
      const res = resolveElementPool(setup.presetId);
      const eff = Math.max(1, Math.min(setup.pairsCount, res.pool.length));
      return `Pamięć · <b>${eff} ${plural(eff, 'para', 'pary', 'par')}</b> · ${esc(presetSummary('element', setup.presetId))}` +
        (res.fallback ? ' <span>(brak błędów — cała tablica)</span>' : '');
    }
    const styleText = setup.style === 'learn' ? 'Tryb nauki' : 'Tryb wyzwania (3 serca, limit czasu)';
    const res = mode.topic === 'compound' ? resolveCompoundPool(setup.presetId) : resolveElementPool(setup.presetId);
    return `10 pytań · ${styleText} · ${esc(presetSummary(mode.topic, setup.presetId))}` +
      (res.fallback ? ' <span>(brak błędów — całość)</span>' : '');
  }
  function setupModalHtml() {
    const mode = setup ? MODE_BY_ID[setup.modeId] : null;
    if (!mode) return '';
    let groups = '';
    if (mode.kind !== 'arcade') {
      const isCompound = mode.topic === 'compound';
      const presets = isCompound ? COMPOUND_PRESETS : ELEMENT_PRESETS;
      const chips = presets.map(p => {
        let desc = p.desc || '';
        if (isCompound) {
          if (p.id === 'all') desc = `${COMPOUNDS.length} związków`;
          else if (p.id === 'hard') {
            const n = COMPOUNDS.filter(c => (state.mistakesCp[c.f] || 0) > 0).length;
            desc = n ? `${n} ${plural(n, 'wzór', 'wzory', 'wzorów')} z błędami` : 'Brak błędów — całość';
          } else desc = `${COMPOUNDS.filter(c => c.c === p.id).length} ${plural(COMPOUNDS.filter(c => c.c === p.id).length, 'wzór', 'wzory', 'wzorów')}`;
        } else if (p.id === 'hard') {
          const n = ELEMENTS.filter(e => (state.mistakesEl[e.z] || 0) > 0).length;
          desc = n ? `${n} ${plural(n, 'pierwiastek', 'pierwiastki', 'pierwiastków')} z błędami` : 'Brak błędów — całość';
        }
        return `<button type="button" class="pick-chip${setup.presetId === p.id ? ' active' : ''}" data-setup-preset="${p.id}">` +
          `${esc(p.name)}<small>${esc(desc)}</small></button>`;
      }).join('');
      groups += `<div class="setup-group"><div class="setup-label">Zakres materiału <span>${isCompound ? 'wybierz dział związków' : 'wybierz zakres tablicy'}</span></div>` +
        `<div class="chip-wrap">${chips}</div></div>`;
    }
    if (mode.kind === 'pairs') {
      groups += `<div class="setup-group"><div class="setup-label">Liczba par <span>im więcej par, tym dłuższa rozgrywka</span></div><div class="chip-wrap">` +
        [6, 8, 10, 12].map(n => `<button type="button" class="pick-chip simple${setup.pairsCount === n ? ' active' : ''}" data-setup-pairs="${n}">${n} par</button>`).join('') +
        `</div></div>`;
    } else if (mode.kind === 'arcade') {
      const scopes = [
        { id: 'all', name: 'Wszystko', desc: 'pierwiastki i wzory' },
        { id: 'element', name: 'Pierwiastki', desc: 'symbole, nazwy, liczby atomowe' },
        { id: 'compound', name: 'Wzory i skróty', desc: 'wzory i nazwy związków' }
      ];
      groups += `<div class="setup-group"><div class="setup-label">Zakres pytań <span>co ma pojawiać się w 60 sekund?</span></div><div class="chip-wrap">` +
        scopes.map(s => `<button type="button" class="pick-chip${setup.scope === s.id ? ' active' : ''}" data-setup-scope="${s.id}">${s.name}<small>${s.desc}</small></button>`).join('') +
        `</div></div>`;
    } else {
      groups += `<div class="setup-group"><div class="setup-label">Poziom trudności <span>bez presji albo na poważnie</span></div><div class="diff-grid">
        <button type="button" class="diff-card${setup.style === 'learn' ? ' active' : ''}" data-setup-style="learn">
          <span class="diff-ico">${ic('book')}</span><div><b>Tryb nauki</b><small>Bez limitu czasu, spokojne tempo, pełne wyjaśnienia po każdej odpowiedzi.</small></div>
        </button>
        <button type="button" class="diff-card tough${setup.style === 'challenge' ? ' active' : ''}" data-setup-style="challenge">
          <span class="diff-ico">${ic('bolt')}</span><div><b>Tryb wyzwania</b><small>Limit czasu na pytanie, 3 serca, punkty za szybkość i serię odpowiedzi.</small></div>
        </button>
      </div></div>`;
    }
    return `<div class="modal-backdrop" data-modal-backdrop>
      <div class="modal setup-modal" role="dialog" aria-modal="true" aria-labelledby="setup-title">
        <button class="icon-btn modal-close" type="button" data-modal-close aria-label="Zamknij ustawienia trybu">${ic('close')}</button>
        <div class="setup-head">
          <span class="mode-ico" style="--mc:${mode.color}">${ic(mode.icon)}</span>
          <div><span class="eyebrow plain">${esc(mode.tagline)}</span><h2 id="setup-title">${esc(mode.name)}</h2><p>${esc(mode.desc)}</p></div>
        </div>
        ${groups}
        <div class="setup-foot">
          <div class="setup-summary">${setupSummaryHtml()}</div>
          <button class="btn btn-primary btn-lg" type="button" data-setup-start>${ic('play')} Rozpocznij rundę</button>
        </div>
      </div>
    </div>`;
  }
  function renderSetupModal(focusSelector = null, firstMount = false) {
    const root = $('#modal-root');
    if (!root) return;
    const html = setupModalHtml();
    if (firstMount) {
      lastFocused = document.activeElement;
      root.innerHTML = html;
      document.body.classList.add('modal-open');
      window.setTimeout(() => {
        const el = root.querySelector('[data-setup-start]');
        if (el && el.isConnected) { try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
      }, 50);
    } else {
      root.innerHTML = html;
      if (focusSelector) {
        window.setTimeout(() => {
          const el = root.querySelector(focusSelector);
          if (el && el.isConnected) { try { el.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
        }, 0);
      }
    }
  }
  function startSetup() {
    if (!setup) return;
    const cfg = { style: setup.style, presetId: setup.presetId, pairsCount: setup.pairsCount, scope: setup.scope };
    const modeId = setup.modeId;
    setup = null;
    playSound('click');
    launchMode(modeId, cfg);
  }
  function openResetConfirm() {
    openConfirm({
      icon: 'refresh', title: 'Zresetować cały postęp?',
      text: 'Usuniemy XP, poziomy, opanowane pierwiastki i wzory, osiągnięcia oraz statystyki. Tej operacji nie można cofnąć.',
      confirmLabel: 'Tak, resetuj', cancelLabel: 'Anuluj', confirmAction: 'reset', danger: true
    });
  }
  function openExitConfirm() {
    if (!game || game.finished) return;
    pauseGame();
    openConfirm({
      icon: 'arrow-left', title: 'Przerwać rundę?',
      text: 'XP i poprawne odpowiedzi z tej rundy zostaną zapisane, ale runda nie trafi do statystyk trybu. Możesz wrócić do gry albo ją przerwać.',
      confirmLabel: 'Przerwij rundę', cancelLabel: 'Wróć do gry', confirmAction: 'exit-game', danger: true
    });
    modalPausesGame = true;
  }
