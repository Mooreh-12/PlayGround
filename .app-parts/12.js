
  /* ============================================================
     Zdarzenia i inicjalizacja
     ============================================================ */
  function dismissModal() {
    setup = null;
    closeModal();
  }
  function modalIsOpen() {
    const root = $('#modal-root');
    return !!(root && root.firstElementChild);
  }
  function trapModalFocus(e) {
    const root = $('#modal-root');
    if (!root) return;
    const modal = root.firstElementChild;
    if (!modal) return;
    const focusables = $$('button:not([disabled]):not([hidden]), input:not([disabled]):not([type="hidden"]), [href], [tabindex]:not([tabindex="-1"])', modal)
      .filter(el => el.offsetParent !== null || el === document.activeElement);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      e.preventDefault();
      try { last.focus(); } catch (err) { /* ignore */ }
    } else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
      e.preventDefault();
      try { first.focus(); } catch (err) { /* ignore */ }
    }
  }

  function onDocumentClick(e) {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    /* Zamykanie modali */
    const backdrop = target.closest('[data-modal-backdrop]');
    if (backdrop && target === backdrop) {
      dismissModal();
      return;
    }
    const closeBtn = target.closest('[data-modal-close]');
    if (closeBtn) {
      e.preventDefault();
      playSound('click');
      dismissModal();
      return;
    }
    const modalMode = target.closest('[data-modal-mode]');
    if (modalMode) {
      const modeId = modalMode.dataset.modalMode;
      playSound('click');
      setup = null;
      closeModal(false);
      openSetup(modeId);
      return;
    }

    /* Potwierdzenia */
    const confirmBtn = target.closest('[data-confirm]');
    if (confirmBtn) {
      handleConfirm(confirmBtn.dataset.confirm);
      return;
    }

    /* Kreator rundy */
    if (setup) {
      const presetBtn = target.closest('[data-setup-preset]');
      if (presetBtn) {
        setup.presetId = presetBtn.dataset.setupPreset;
        playSound('click');
        renderSetupModal(`[data-setup-preset="${setup.presetId}"]`);
        return;
      }
      const pairsBtn = target.closest('[data-setup-pairs]');
      if (pairsBtn) {
        setup.pairsCount = Number(pairsBtn.dataset.setupPairs) || 8;
        playSound('click');
        renderSetupModal(`[data-setup-pairs="${setup.pairsCount}"]`);
        return;
      }
      const scopeBtn = target.closest('[data-setup-scope]');
      if (scopeBtn) {
        setup.scope = scopeBtn.dataset.setupScope;
        playSound('click');
        renderSetupModal(`[data-setup-scope="${setup.scope}"]`);
        return;
      }
      const styleBtn = target.closest('[data-setup-style]');
      if (styleBtn) {
        setup.style = styleBtn.dataset.setupStyle === 'challenge' ? 'challenge' : 'learn';
        playSound('click');
        renderSetupModal(`[data-setup-style="${setup.style}"]`);
        return;
      }
      const startBtn = target.closest('[data-setup-start]');
      if (startBtn) {
        startSetup();
        return;
      }
      if (target.closest('.setup-modal')) return;
    }

    /* Wyniki rundy */
    const resultBtn = target.closest('[data-result]');
    if (resultBtn) {
      handleResultAction(resultBtn.dataset.result);
      return;
    }

    /* Odpowiedzi i gra */
    const answerBtn = target.closest('[data-answer]');
    if (answerBtn) {
      handleChoice(Number(answerBtn.dataset.answer));
      return;
    }
    const nextBtn = target.closest('[data-next]');
    if (nextBtn) {
      playSound('click');
      handleNext();
      return;
    }
    const pairBtn = target.closest('[data-pair]');
    if (pairBtn) {
      handlePairClick(Number(pairBtn.dataset.pair));
      return;
    }
    const gameTile = target.closest('#game-ptable .el-tile[data-z]');
    if (gameTile) {
      handleTableTile(Number(gameTile.dataset.z), gameTile);
      return;
    }
    if (target.closest('#typed-submit')) {
      handleTypedSubmit();
      return;
    }
    if (target.closest('#typed-hint')) {
      handleTypedHint();
      return;
    }
    if (target.closest('#find-hint')) {
      handleFindHint();
      return;
    }
    if (target.closest('#game-exit')) {
      openExitConfirm();
      return;
    }

    /* Nawigacja */
    const navBtn = target.closest('[data-nav]');
    if (navBtn) {
      const view = navBtn.dataset.nav;
      if (currentView !== view) playSound('click');
      showView(view);
      return;
    }

    /* Tryby */
    const modeBtn = target.closest('[data-mode]');
    if (modeBtn) {
      openSetup(modeBtn.dataset.mode);
      return;
    }

    /* Karta pierwiastka */
    const elBtn = target.closest('[data-el]');
    if (elBtn) {
      playSound('click');
      openElementModal(Number(elBtn.dataset.el));
      return;
    }

    /* Tablica */
    const colorBtn = target.closest('#table-color-modes [data-color]');
    if (colorBtn) {
      setTableColor(colorBtn.dataset.color);
      return;
    }
    const filterBtn = target.closest('[data-table-filter]');
    if (filterBtn) {
      const key = filterBtn.dataset.tableFilter;
      tableState.filter = tableState.filter === key ? null : key;
      applyTableVisuals();
      buildLegend();
      playSound('click');
      return;
    }
    if (target.closest('[data-table-clear]')) {
      clearTableFilters();
      playSound('click');
      return;
    }

    /* Wzory */
    const formulaCat = target.closest('[data-formula-cat]');
    if (formulaCat) {
      formulaState.cat = formulaCat.dataset.formulaCat;
      renderFormulas();
      playSound('click');
      return;
    }

    /* Przyciski narzędzi */
    if (target.closest('#sound-btn')) {
      toggleSound();
      return;
    }
    if (target.closest('#hero-quick')) {
      playSound('click');
      launchMode('sym2name', { style: 'learn', presetId: 'all' });
      return;
    }
    if (target.closest('#hero-challenge')) {
      playSound('click');
      launchMode('challenge', { scope: 'all' });
      return;
    }
    if (target.closest('#formula-train')) {
      openSetup('formula2name');
      return;
    }
    if (target.closest('#progress-reset')) {
      openResetConfirm();
      return;
    }
    if (target.closest('#table-search-clear')) {
      clearTableFilters();
      playSound('click');
      return;
    }
    if (target.closest('#formula-search-clear')) {
      formulaState.query = '';
      const input = $('#formula-search');
      if (input) { input.value = ''; try { input.focus(); } catch (err) { /* ignore */ } }
      renderFormulas();
      playSound('click');
      return;
    }
  }

  function onDocumentInput(e) {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.id === 'table-search') {
      tableState.query = target.value;
      const clearBtn = $('#table-search-clear');
      if (clearBtn) clearBtn.hidden = !tableState.query;
      applyTableVisuals();
    } else if (target.id === 'formula-search') {
      formulaState.query = target.value;
      const clearBtn = $('#formula-search-clear');
      if (clearBtn) clearBtn.hidden = !formulaState.query;
      renderFormulas();
    } else if (target.id === 'typed-input') {
      target.classList.remove('wrong');
    }
  }

  function onDocumentKeydown(e) {
    if (e.defaultPrevented) return;
    const root = $('#modal-root');
    const modal = root ? root.firstElementChild : null;

    if (e.key === 'Escape') {
      if (modal) {
        e.preventDefault();
        playSound('click');
        dismissModal();
        return;
      }
      if (currentView === 'game' && game && !game.finished) {
        e.preventDefault();
        openExitConfirm();
      }
      return;
    }
    if (modal) {
      if (e.key === 'Tab') { trapModalFocus(e); return; }
      const elModal = modal.querySelector('.el-modal');
      if (elModal && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        const cur = Number(elModal.dataset.elZ);
        if (cur) {
          e.preventDefault();
          const nz = e.key === 'ArrowLeft' ? (cur === 1 ? 118 : cur - 1) : (cur === 118 ? 1 : cur + 1);
          playSound('click');
          const focusBack = lastFocused;
          openElementModal(nz);
          lastFocused = focusBack;
        }
      }
      return;
    }
    if (currentView !== 'game' || !game || game.finished) return;
    if (game.mode.kind === 'pairs') return;

    const q = game.current;
    const qState = game.qState;
    if (!q || !qState) return;

    if (game.isArcade) {
      if (qState.resolved) return;
      const tag = (e.target && e.target.tagName ? e.target.tagName : '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea';
      if (q.kind === 'choice' && /^[1-4]$/.test(e.key) && !typing) {
        e.preventDefault();
        handleChoice(Number(e.key) - 1);
      } else if (q.kind === 'typed') {
        if (e.key === 'Enter') { e.preventDefault(); handleTypedSubmit(); }
      }
      return;
    }

    if (qState.resolved) {
      if (e.key === 'Enter') {
        e.preventDefault();
        playSound('click');
        handleNext();
      }
      return;
    }
    const tag = (e.target && e.target.tagName ? e.target.tagName : '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea';
    if (q.kind === 'typed') {
      if (e.key === 'Enter' && typing) { e.preventDefault(); handleTypedSubmit(); }
      return;
    }
    if (typing) return;
    if (q.kind === 'choice' && /^[1-4]$/.test(e.key)) {
      e.preventDefault();
      handleChoice(Number(e.key) - 1);
    }
  }

  function onHashChange() {
    if (currentView === 'game') return;
    const view = window.location.hash.replace(/^#/, '');
    if (VALID_VIEWS.includes(view) && view !== 'game' && view !== currentView) {
      showView(view, { keepHash: true, keepScroll: true });
    }
  }

  function init() {
    injectSprite();
    ensureDaily(false);
    saveState();
    initTable();
    updateSoundButton();
    updateTopbar();
    renderHome();
    renderModes();
    renderFormulas();
    renderProgress();

    document.addEventListener('click', onDocumentClick);
    document.addEventListener('input', onDocumentInput);
    document.addEventListener('keydown', onDocumentKeydown);
    window.addEventListener('hashchange', onHashChange);

    const initial = window.location.hash.replace(/^#/, '');
    if (VALID_VIEWS.includes(initial) && initial !== 'game') {
      showView(initial, { keepHash: true, keepScroll: true });
    } else {
      showView('home', { keepHash: true, keepScroll: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
