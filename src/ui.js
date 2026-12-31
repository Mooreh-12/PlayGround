/* Korona Cieni — interfejs: HUD, dialogi, panele, sklep, zakończenia */
(function () {
  const CG = (window.CG = window.CG || {});
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmtTime = (sec) => { sec = Math.floor(sec || 0); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return (h ? h + ' godz. ' : '') + (h || m ? m + ' min ' : '') + s + ' s'; };
  const GLYPH = { sword: '⚔', shield: '⛨', amulet: '✦', weapon: '⚔', armor: '⛨' };
  const ZONE_NAMES = { hub: 'Popielna Przystań', crypt: 'Zapomniana Krypta', grove: 'Zatopiona Knieja', forge: 'Kuźnie Popiołu', citadel: 'Cytadela Szronu', cathedral: 'Katedra Cieni' };
  const SEALS = [
    ['crypt', 'Pieczęć Probierza', 'Strażnik Kości'], ['grove', 'Pieczęć Wzrostu', 'Matka Cierni'],
    ['forge', 'Pieczęć Ognia', 'Vorgath'], ['citadel', 'Pieczęć Ciszy', 'Królowa Szronu'], ['cathedral', 'Korona Cieni', 'Malachar']
  ];

  class UI {
    constructor(game) {
      this.game = game; this.promptText = ''; this.dlg = null; this.panelTab = null;
      this.el = {};
      ['app', 'hud', 'title-screen', 'btn-continue', 'continue-info', 'btn-new', 'btn-how', 'how-to', 'prologue-screen', 'prologue-kicker', 'prologue-dots', 'prologue-title', 'prologue-text', 'prologue-skip', 'prologue-next', 'prologue-voice', 'prologue-voice-label', 'prologue-listen', 'prologue-voice-status', 'dialogue-layer', 'dialogue-portrait', 'dialogue-sigil', 'dialogue-name', 'dialogue-role', 'dialogue-hint', 'dialogue-text', 'dialogue-choices', 'panel-layer', 'panel-kicker', 'panel-heading', 'panel-tabs', 'panel-body', 'panel-close', 'death-screen', 'death-respawn', 'ending-screen', 'ending-kicker', 'ending-title', 'ending-text', 'ending-quote', 'ending-stats', 'ending-title-btn', 'ending-new-btn', 'fade', 'interact-prompt', 'interact-text', 'toasts', 'zone-banner', 'zb-chapter', 'zb-name', 'zb-tagline', 'boss-bar', 'boss-epithet', 'boss-name', 'boss-phase', 'boss-fill', 'boss-chip', 'hud-chapter', 'hud-zone-name', 'hud-objective-text', 'hud-echo-count', 'hud-level', 'hud-gold', 'hud-hp-fill', 'hud-hp-text', 'hud-mp-fill', 'hud-mp-text', 'hud-xp-fill', 'hud-xp-text', 'hud-potion-count', 'danger-vignette', 'skill-bar', 'hud-instance', 'hud-instance-text', 'town-screen', 'town-canvas', 'town-hotspots', 'town-quick', 'town-objective', 'town-objective-text', 'town-sub', 'town-level', 'town-gold', 'town-echo', 'town-hp'].forEach(id => this.el[id] = $(id));
      this.voice = { speaking: false, current: null, seq: 0 };
      this.bind();
    }
    setText(el, text) { if (el && el.textContent !== String(text)) el.textContent = text; }
    bind() {
      const g = this.game;
      $('btn-continue').addEventListener('click', () => { g.audio.ensure(); if (g.hasSave()) { g.audio.sfx('click'); g.continueGame(); } else { g.audio.sfx('error'); } });
      $('btn-new').addEventListener('click', () => { g.audio.ensure(); g.audio.sfx('click'); this.closeAllOverlays(); g.beginNewGame(); });
      $('btn-how').addEventListener('click', () => { g.audio.ensure(); g.audio.sfx('click'); $('how-to').classList.toggle('hidden'); });
      $('prologue-next').addEventListener('click', () => { g.audio.sfx('click'); this.advancePrologue(); });
      $('prologue-skip').addEventListener('click', () => { g.audio.sfx('click'); this.endPrologue(); });
      $('prologue-voice').addEventListener('click', () => { g.audio.ensure(); g.audio.sfx('click'); this.toggleVoice(); });
      $('prologue-listen').addEventListener('click', () => { g.audio.ensure(); g.audio.sfx('click'); this.speakPrologue(true); });
      // klikalne miasteczko
      this.el['town-screen'].addEventListener('click', (e) => {
        const spot = e.target.closest('[data-town]');
        if (spot) { g.audio.ensure(); g.audio.sfx('click'); g.townAction(spot.dataset.town); return; }
        const nav = e.target.closest('[data-town-nav]');
        if (nav) { g.audio.ensure(); g.audio.sfx('click'); g.openPanel(nav.dataset.townNav); }
      });
      window.addEventListener('resize', () => { if (!this.el['town-screen'].classList.contains('hidden')) this.renderTown(); });
      if (this.voiceSupported()) {
        const refreshVoice = () => { if (!this.el['prologue-screen'].classList.contains('hidden')) this.updateVoiceUI(); };
        if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', refreshVoice);
        this.refreshVoiceUI = refreshVoice;
      }
      $('panel-close').addEventListener('click', () => this.closePanel());
      $('panel-layer').addEventListener('click', (e) => { if (e.target === $('panel-layer')) this.closePanel(); });
      $('panel-tabs').addEventListener('click', (e) => {
        const b = e.target.closest('.panel-tab'); if (!b) return;
        g.audio.sfx('click'); this.renderPanel(b.dataset.tab);
      });
      $('dialogue-layer').addEventListener('click', (e) => { if (e.target.closest('.dialogue-choice')) return; this.advanceDialogue(); });
      $('death-respawn').addEventListener('click', () => { g.audio.sfx('click'); g.respawn(); });
      $('ending-title-btn').addEventListener('click', () => { g.audio.sfx('click'); g.toTitle(); });
      $('ending-new-btn').addEventListener('click', () => { g.audio.sfx('click'); this.closeAllOverlays(); g.beginNewGame(); });
      document.querySelectorAll('.hud-btn').forEach(btn => btn.addEventListener('click', (e) => {
        e.preventDefault(); g.audio.ensure();
        if (g.scene === 'world' && g.mode === null) { g.audio.sfx('click'); g.openPanel(btn.dataset.open); }
      }));
      // akcje paneli
      $('panel-body').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-act]'); if (!btn) return;
        e.preventDefault(); this.panelAction(btn.dataset.act, btn.dataset);
      });
      // klawiatura UI
      window.addEventListener('keydown', (e) => {
        if (e.repeat) return;
        if (!this.el['prologue-screen'].classList.contains('hidden')) {
          if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); e.stopImmediatePropagation(); this.advancePrologue(); }
          else if (e.code === 'Escape') { e.stopImmediatePropagation(); this.endPrologue(); }
          return;
        }
        if (!this.el['dialogue-layer'].classList.contains('hidden')) {
          if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); e.stopImmediatePropagation(); this.advanceDialogue(); }
          return;
        }
        if (!this.el['panel-layer'].classList.contains('hidden')) {
          if (e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); this.closePanel(); return; }
          if (this.panelTab !== 'shop') {
            const map = { KeyI: 'inventory', KeyC: 'hero', KeyL: 'journal', KeyM: 'map', KeyT: 'dungeons' };
            if (map[e.code]) { e.preventDefault(); e.stopImmediatePropagation(); this.game.audio.sfx('click'); this.renderPanel(map[e.code]); }
          }
          return;
        }
        if (!this.el['town-screen'].classList.contains('hidden')) {
          const map = { KeyI: 'inventory', KeyC: 'hero', KeyL: 'journal', KeyM: 'map', KeyT: 'dungeons' };
          if (map[e.code]) { e.preventDefault(); e.stopImmediatePropagation(); this.game.audio.ensure(); this.game.audio.sfx('click'); this.game.openPanel(map[e.code]); return; }
          if (e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); this.game.audio.ensure(); this.game.audio.sfx('click'); this.game.openPanel('settings'); return; }
          return;
        }
        if (this.el['death-screen'].classList.contains('hidden')) return;
        if (e.code === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); g.respawn(); }
      });
    }

    /* ══════════ EKRAN TYTUŁOWY ══════════ */
    showTitle() {
      this.closeAllOverlays();
      this.hideTown();
      this.el['title-screen'].classList.remove('hidden'); this.el['hud'].classList.add('hidden');
      this.el['app'].dataset.scene = 'title';
      const info = this.game.saveInfo(); const btn = this.el['btn-continue'];
      if (info) {
        btn.disabled = false; btn.classList.remove('disabled');
        const z = CG.data.zones[info.zoneId];
        const end = info.ending && CG.data.endings[info.ending];
        this.el['continue-info'].textContent = end ? `Ukończono: ${end.title} • Poziom ${info.level}` : `${z ? z.name : 'Aetheria'} • ${z ? z.chapterNo : ''} • Poziom ${info.level}`;
      } else {
        btn.disabled = true; btn.classList.add('disabled');
        this.el['continue-info'].textContent = 'Brak zapisu w tej przeglądarce';
      }
    }
    hideTitle() { this.el['title-screen'].classList.add('hidden'); }
    showHUD() { this.hideTown(); this.el['hud'].classList.remove('hidden'); this.el['app'].dataset.scene = 'world'; }
    hideHUD() { this.el['hud'].classList.add('hidden'); }

    /* ══════════ DUBBING PROLOGU ══════════ */
    voiceSupported() { return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; }
    pickPolishVoice() {
      if (!this.voiceSupported()) return null;
      const list = window.speechSynthesis.getVoices() || [];
      return list.find(v => /^pl[-_]PL/i.test(v.lang)) || list.find(v => /^pl/i.test(v.lang)) || list.find(v => /polish|polski/i.test(v.name)) || null;
    }
    updateVoiceUI() {
      const btn = this.el['prologue-voice'], label = this.el['prologue-voice-label'], status = this.el['prologue-voice-status'], replay = this.el['prologue-listen'];
      const supported = this.voiceSupported(), g = this.game;
      const enabled = supported && (!g.state || g.state.settings.voice !== false);
      const plVoice = supported ? this.pickPolishVoice() : null;
      const screen = this.el['prologue-screen'];
      if (btn) { btn.disabled = !supported; btn.classList.toggle('on', enabled); btn.setAttribute('aria-pressed', enabled ? 'true' : 'false'); }
      if (label) label.textContent = !supported ? 'Brak syntezatora mowy' : (enabled ? 'Dubbing: wł.' : 'Dubbing: wył.');
      if (replay) { replay.disabled = !supported || !enabled; replay.style.display = supported ? '' : 'none'; }
      if (screen) screen.classList.toggle('is-speaking', !!(supported && enabled && this.voice.speaking));
      if (status) {
        if (!supported) status.textContent = 'Ta przeglądarka nie obsługuje syntezy mowy — prolog pozostaje do przeczytania.';
        else if (!enabled) status.textContent = 'Dubbing wyciszony. Włącz, aby usłyszeć prolog.';
        else if (this.voice.speaking) status.textContent = plVoice ? `Lektor czyta prolog... (${plVoice.name})` : 'Lektor czyta prolog głosem systemowym (pl-PL)...';
        else if (plVoice) status.textContent = `Polski lektor: ${plVoice.name}. Przeczyta ten rozdział na głos.`;
        else status.textContent = 'Brak osobnego polskiego głosu w systemie — lektor użyje głosu domyślnego z wymową pl-PL.';
      }
    }
    splitSpeech(text) {
      const clean = String(text || '').replace(/\s+/g, ' ').trim();
      if (!clean) return [];
      const parts = clean.match(/[^.!?…]+[.!?…]+["»”)]?\s*|[^.!?…]+$/g) || [clean];
      const chunks = []; let cur = '';
      for (const part of parts) {
        if (cur && (cur + part).length > 185) { chunks.push(cur.trim()); cur = ''; }
        cur += part;
      }
      if (cur.trim()) chunks.push(cur.trim());
      return chunks;
    }
    cancelSpeech() {
      this.voice.seq = (this.voice.seq || 0) + 1;
      this.voice.speaking = false; this.voice.current = null; this.voice.utterance = null;
      if (this.voiceSupported()) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      this.updateVoiceUI();
    }
    speakPrologue(force = false) {
      const g = this.game;
      if (!this.voiceSupported() || !g.state) { this.updateVoiceUI(); return; }
      if (g.state.settings.voice === false && !force) { this.cancelSpeech(); return; }
      const p = CG.data.prologue[this.prologueIdx]; if (!p) return;
      const chunks = this.splitSpeech(`${p.title}. ${p.text}`);
      if (!chunks.length) return;
      try { window.speechSynthesis.cancel(); } catch (e) {}
      const seq = (this.voice.seq || 0) + 1;
      this.voice.seq = seq; this.voice.current = seq; this.voice.speaking = true;
      const plVoice = this.pickPolishVoice();
      const speakChunk = (i) => {
        if (this.voice.seq !== seq) return;
        if (i >= chunks.length) { this.voice.speaking = false; this.voice.current = null; this.voice.utterance = null; this.updateVoiceUI(); return; }
        const u = new SpeechSynthesisUtterance(chunks[i]);
        if (plVoice) u.voice = plVoice;
        u.lang = 'pl-PL'; u.rate = 0.94; u.pitch = 1.0; u.volume = 1;
        this.voice.utterance = u;
        u.onend = () => { if (this.voice.seq === seq) { this.voice.utterance = null; setTimeout(() => speakChunk(i + 1), 55); } };
        u.onerror = () => { if (this.voice.seq === seq) { this.voice.speaking = false; this.voice.current = null; this.voice.utterance = null; this.updateVoiceUI(); } };
        try { window.speechSynthesis.speak(u); } catch (err) { this.voice.speaking = false; this.voice.current = null; this.voice.utterance = null; this.updateVoiceUI(); }
      };
      setTimeout(() => speakChunk(0), 60);
      this.updateVoiceUI();
    }
    toggleVoice() {
      const g = this.game; if (!g.state) return;
      const s = g.state.settings; s.voice = s.voice === false;
      g.saveSettings(); g.saveGame();
      const inPrologue = !this.el['prologue-screen'].classList.contains('hidden');
      if (s.voice && inPrologue) this.speakPrologue(); else this.cancelSpeech();
      this.updateVoiceUI();
    }

    /* ══════════ KLIKALNE MIASTECZKO ══════════ */
    isTownVisible() { return !this.el['town-screen'].classList.contains('hidden'); }
    showTown() {
      this.el['town-screen'].classList.remove('hidden');
      this.el['hud'].classList.add('hidden');
      this.el['interact-prompt'].classList.add('hidden');
      if (this.el['zone-banner']) this.el['zone-banner'].classList.add('hidden');
      if (this._bannerTimer) { clearTimeout(this._bannerTimer); this._bannerTimer = null; }
      this.el['app'].dataset.scene = 'town';
      this.renderTown();
      requestAnimationFrame(() => { if (this.isTownVisible()) this.renderTown(); });
    }
    hideTown() {
      if (this.el['town-screen']) this.el['town-screen'].classList.add('hidden');
      if (this.el['app'].dataset.scene === 'town') this.el['app'].dataset.scene = 'world';
    }
    refreshTown() { if (this.isTownVisible() && this.game.state) this.renderTown(); }
    townObjectiveText() {
      const g = this.game, prog = g.state.progress, flags = prog.flags;
      if (prog.ending) return `Ukończono: ${CG.data.endings[prog.ending].title}`;
      if (!flags.aldric_met) return 'Porozmawiaj z Mistrzem Aldrikiem w karczmie po lewej stronie.';
      const next = g.nextDungeon ? g.nextDungeon() : null;
      if (next) { const zd = CG.data.zones[next]; return `Brama Wypraw otwarta: ${zd.name}. ${zd.objective}`; }
      if (prog.bosses.cathedral && !prog.ending) return 'Korona czeka w Katedrze Cieni.';
      return 'Wszystkie pieczęcie zebrane.';
    }
    townActionDefs() {
      const g = this.game, p = g.state.player, prog = g.state.progress, flags = prog.flags;
      const hubEchoes = prog.echoes.hub || [];
      const next = g.nextDungeon ? g.nextDungeon() : null;
      const hasUpgrade = p.inventory.some(it => {
        const cur = p.equipment && p.equipment[it.slot];
        return !cur || (it.power || 0) > (cur.power || 0) + 0.5;
      });
      const list = [
        { id: 'aldric', icon: '⚜', label: 'Karczma Pod Zgasłą Iskrą', sub: 'Mistrz Aldric • rozmowa i wskazówki', alert: !flags.aldric_met ? '!' : (!prog.lore.zakon ? '?' : '') },
        { id: 'mira', icon: '⚖', label: 'Stragan Miry', sub: 'Mikstury, broń i pancerze', alert: !flags.mira_met ? '!' : '' },
        { id: 'forge', icon: '⚒', label: 'Kuźnia i Ekwipunek', sub: hasUpgrade ? 'Masz lepszy sprzęt do założenia' : 'Załóż broń, zbroję i amulet', alert: hasUpgrade ? '!' : '' },
        { id: 'portal', icon: '◈', label: 'Brama Wypraw', sub: next ? `Nowa wyprawa: ${CG.data.zones[next].name}` : (prog.bosses.cathedral && !prog.ending ? 'Korona czeka w Katedrze' : 'Wybierz loch do splądrowania'), alert: (flags.aldric_met && next) ? '!' : '', primary: true },
        { id: 'chapel', icon: '✧', label: 'Kaplica Iskry', sub: 'Odpocznij, ulecz się i zapisz', alert: '' }
      ];
      if (!prog.chests.hub_smith) list.push({ id: 'chest', icon: '▣', label: 'Skrzynia przy kuźni', sub: 'Otwórz skrzynię z zapasami', alert: '✦' });
      if (!hubEchoes[0]) list.push({ id: 'echo0', icon: '✦', label: 'Echo przy studni', sub: 'Wsłuchaj się w echo przeszłości', alert: '' });
      if (!hubEchoes[1]) list.push({ id: 'echo1', icon: '✦', label: 'Echo przy kaplicy', sub: 'Wsłuchaj się w echo przeszłości', alert: '' });
      return list;
    }
    renderTown() {
      const g = this.game; if (!g.state) return;
      const p = g.state.player, prog = g.state.progress;
      this.setText(this.el['town-level'], `Poziom ${p.level}`);
      this.setText(this.el['town-gold'], String(p.gold));
      this.setText(this.el['town-echo'], `${g.echoCount()}/${g.totalEchoes()}`);
      this.setText(this.el['town-hp'], `${Math.ceil(p.hp)} / ${p.maxHp}`);
      this.setText(this.el['town-objective-text'], this.townObjectiveText());
      this.setText(this.el['town-sub'], CG.data.zones.hub.tagline);
      const defs = this.townActionDefs();
      const tc = this.el['town-canvas'];
      const rect = tc ? tc.getBoundingClientRect() : { width: 1280, height: 720 };
      const w = rect.width > 2 ? rect.width : 1280, h = rect.height > 2 ? rect.height : 720;
      let spots = '', quick = '';
      for (const d of defs) {
        const pt = (CG.art.TOWN_POINTS && CG.art.TOWN_POINTS[d.id]) || [640, 400];
        const pos = CG.art.townProject ? CG.art.townProject(w, h, pt[0], pt[1]) : { x: pt[0] / 1280 * 100, y: pt[1] / 720 * 100 };
        const alert = d.alert ? `<i class="town-alert">${esc(d.alert)}</i>` : '';
        spots += `<button type="button" class="town-spot spot-${d.id} ${d.primary ? 'primary' : ''}" data-town="${d.id}" style="left:${pos.x.toFixed(2)}%;top:${pos.y.toFixed(2)}%" aria-label="${esc(d.label)} — ${esc(d.sub)}">
          <span class="town-pin"><span class="town-pin-glyph">${d.icon}</span></span>
          <span class="town-plate"><strong>${esc(d.label)}</strong><small>${esc(d.sub)}</small></span>${alert}</button>`;
        quick += `<button type="button" class="town-quick-btn ${d.primary ? 'primary' : ''}" data-town="${d.id}"><span class="tq-icon">${d.icon}</span><span class="tq-text"><strong>${esc(d.label)}</strong><small>${esc(d.sub)}</small></span>${alert}</button>`;
      }
      this.el['town-hotspots'].innerHTML = spots;
      this.el['town-quick'].innerHTML = quick;
    }

    showPrologue(onDone) {
      this.prologueDone = onDone; this.prologueIdx = 0;
      this.el['prologue-screen'].classList.remove('hidden');
      this.renderPrologue();
    }
    renderPrologue() {
      const p = CG.data.prologue[this.prologueIdx]; if (!p) return;
      this.el['prologue-kicker'].textContent = p.kicker;
      this.el['prologue-title'].textContent = p.title;
      this.el['prologue-text'].textContent = p.text;
      this.el['prologue-dots'].innerHTML = CG.data.prologue.map((_, i) => `<i class="${i <= this.prologueIdx ? 'on' : ''}"></i>`).join('');
      this.el['prologue-next'].innerHTML = (this.prologueIdx >= CG.data.prologue.length - 1 ? 'Rozpocznij wyprawę' : 'Dalej') + ' <span class="arrow">→</span>';
      this.cancelSpeech();
      if (this.voiceSupported() && this.game.state && this.game.state.settings.voice !== false) this.speakPrologue();
      this.updateVoiceUI();
    }
    advancePrologue() {
      if (this.el['prologue-screen'].classList.contains('hidden')) return;
      this.cancelSpeech();
      this.prologueIdx++;
      if (this.prologueIdx >= CG.data.prologue.length) this.endPrologue(); else this.renderPrologue();
    }
    endPrologue() {
      if (this.el['prologue-screen'].classList.contains('hidden')) return;
      this.cancelSpeech();
      this.el['prologue-screen'].classList.add('hidden');
      const cb = this.prologueDone; this.prologueDone = null; if (cb) cb();
    }

    /* ══════════ DIALOGI ══════════ */
    showDialogueLine() {
      const d = this.dlg; if (!d) return;
      const line = d.lines[d.index]; const sp = CG.data.speakers[line.speaker] || { name: line.speaker || 'Nieznajomy', role: '', color: '#e8c17a' };
      const port = this.el['dialogue-portrait'];
      port.style.setProperty('--sc', sp.color); port.style.setProperty('--sp', sp.color);
      this.el['dialogue-sigil'].textContent = (sp.name || '?').trim().charAt(0).toUpperCase();
      this.el['dialogue-name'].textContent = sp.name;
      this.el['dialogue-name'].style.setProperty('--sc', sp.color);
      this.el['dialogue-role'].textContent = sp.role || '';
      const txt = this.el['dialogue-text']; txt.innerHTML = '';
      if (line.title) { const t = document.createElement('span'); t.className = 'dlg-title'; t.textContent = line.title; txt.appendChild(t); }
      const copy = document.createElement('span'); copy.className = 'dlg-copy'; txt.appendChild(copy);
      this.el['dialogue-choices'].innerHTML = '';
      this.el['dialogue-hint'].textContent = line.choices && line.choices.length ? 'Wybierz odpowiedź' : 'Kliknij lub Enter ▸';
      const full = line.text || '';
      let i = 0; d.typing = true; copy.textContent = '';
      clearInterval(d.timer);
      const finish = () => { clearInterval(d.timer); d.typing = false; copy.textContent = full; this.renderChoices(); this.el['dialogue-hint'].textContent = line.choices && line.choices.length ? 'Wybierz odpowiedź' : 'Kliknij lub Enter ▸'; };
      d.finishTyping = finish;
      if (full.length > 180) { finish(); return; }
      d.timer = setInterval(() => {
        i += 2;
        if (i >= full.length) finish(); else copy.textContent = full.slice(0, i);
      }, 14);
      this.renderChoices();
    }
    renderChoices() {
      const d = this.dlg; if (!d) return;
      const line = d.lines[d.index]; const wrap = this.el['dialogue-choices']; wrap.innerHTML = '';
      if (!line.choices || !line.choices.length) return;
      for (const ch of line.choices) {
        const b = document.createElement('button'); b.className = 'dialogue-choice';
        if (ch.disabled) b.disabled = true;
        b.innerHTML = `<span class="dlg-choice-label">${esc(ch.label)}</span>${ch.hint ? `<span class="dlg-choice-hint">${esc(ch.hint)}</span>` : ''}`;
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          if (b.disabled) return;
          this.game.audio.sfx('click');
          this.closeDialogue(ch.action);
        });
        wrap.appendChild(b);
      }
    }
    openDialogue(lines, opts = {}) {
      this.dlg = { lines: lines && lines.length ? lines : [], index: 0, onEnd: opts.onEnd, onAction: opts.onAction, timer: null, typing: false };
      this.el['dialogue-layer'].classList.remove('hidden');
      this.el['panel-layer'].classList.add('hidden');
      this.game.audio.sfx('dialogue');
      this.showDialogueLine();
    }
    advanceDialogue() {
      const d = this.dlg; if (!d) return;
      if (d.typing) { if (d.finishTyping) d.finishTyping(); return; }
      const line = d.lines[d.index];
      if (line && line.choices && line.choices.length) return;
      if (d.index < d.lines.length - 1) { d.index++; this.game.audio.sfx('dialogue'); this.showDialogueLine(); }
      else this.closeDialogue();
    }
    closeDialogue(action) {
      const d = this.dlg; if (!d) return;
      clearInterval(d.timer); this.dlg = null;
      this.el['dialogue-layer'].classList.add('hidden');
      this.el['dialogue-choices'].innerHTML = ''; this.el['dialogue-text'].innerHTML = '';
      if (action !== undefined) { if (d.onAction) d.onAction(action); }
      else if (d.onEnd) d.onEnd();
    }
    closeAllOverlays() {
      this.cancelSpeech();
      if (this.dlg) { clearInterval(this.dlg.timer); this.dlg = null; }
      this.prologueDone = null; this.prologueIdx = 0;
      ['prologue-screen', 'dialogue-layer', 'panel-layer', 'death-screen', 'ending-screen', 'zone-banner', 'interact-prompt', 'boss-bar'].forEach(id => { const el = $(id); if (el) el.classList.add('hidden'); });
      this.promptText = null;
      if (this._bannerTimer) clearTimeout(this._bannerTimer);
      if (this._endTimer) clearTimeout(this._endTimer);
    }

    /* ══════════ HUD ══════════ */
    objectiveText() {
      const g = this.game; if (!g.state) return '';
      const p = g.state.progress, zid = g.state.zoneId, z = CG.data.zones[zid]; if (!z) return '';
      if (p.ending) return `Ukończono: ${CG.data.endings[p.ending].title}`;
      if (zid === 'hub') {
        if (!p.flags.aldric_met) return 'Porozmawiaj z Mistrzem Aldrikiem w karczmie';
        const next = g.nextDungeon ? g.nextDungeon() : null;
        if (next) { const zd = CG.data.zones[next]; return `Brama Wypraw otwarta: ${zd.name}. ${zd.objective}`; }
        if (p.bosses.cathedral && !p.ending) return 'Korona czeka w Katedrze Cieni';
        return 'Wszystkie pieczęcie zebrane';
      }
      if ((z.boss || z.bossSpawn) && !p.bosses[zid]) return z.objective;
      if (zid === 'cathedral' && p.bosses.cathedral && !p.ending) return 'Podejmij decyzję przy Koronie Cieni';
      return 'Wróć portalem do Popielnej Przystani';
    }
    showZoneBanner(chapter, name, tagline) {
      if (this.el['town-screen'] && !this.el['town-screen'].classList.contains('hidden')) return;
      const b = this.el['zone-banner']; if (!b) return;
      this.setText(this.el['zb-chapter'], chapter || ''); this.setText(this.el['zb-name'], name || ''); this.setText(this.el['zb-tagline'], tagline || '');
      b.classList.remove('hidden'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
      if (this._bannerTimer) clearTimeout(this._bannerTimer);
      this._bannerTimer = setTimeout(() => b.classList.add('hidden'), 4300);
    }
    showToast(text, type) {
      const wrap = this.el['toasts']; if (!wrap) return;
      while (wrap.children.length >= 4) wrap.removeChild(wrap.firstChild);
      const t = document.createElement('div'); t.className = 'toast ' + (type || ''); t.textContent = text; wrap.appendChild(t);
      setTimeout(() => { t.classList.add('out'); setTimeout(() => { if (t.parentNode) t.parentNode.removeChild(t); }, 380); }, 3200);
    }
    setInteractPrompt(text) {
      if (text === this.promptText) return;
      this.promptText = text; const el = this.el['interact-prompt']; if (!el) return;
      if (text) { this.setText(this.el['interact-text'], text); el.classList.remove('hidden'); } else el.classList.add('hidden');
    }
    showBossBar(b) {
      const bar = this.el['boss-bar']; if (!bar || !b) return;
      this.setText(this.el['boss-epithet'], b.def.epithet || ''); this.setText(this.el['boss-name'], b.def.name || '');
      this.el['boss-chip'].style.left = Math.round((b.def.phaseAt || 0.5) * 100) + '%';
      bar.classList.remove('hidden'); this.updateBossBar(b);
    }
    hideBossBar() { this.el['boss-bar'].classList.add('hidden'); }
    updateBossBar(b) {
      if (!b) return;
      const ratio = Math.max(0, Math.min(1, b.hp / b.maxHp));
      this.el['boss-fill'].style.width = (ratio * 100).toFixed(1) + '%';
      this.el['boss-bar'].classList.toggle('phase2', b.phase > 0);
      this.setText(this.el['boss-phase'], b.phase > 0 ? 'Faza II' : 'Faza I');
    }
    refreshHUD() {
      const g = this.game; if (!g.state || !g.zone || g.scene !== 'world') return;
      const p = g.state.player, z = g.zone, prog = g.state.progress;
      this.setText(this.el['hud-chapter'], z.data.chapterNo); this.setText(this.el['hud-zone-name'], z.data.name);
      this.setText(this.el['hud-objective-text'], this.objectiveText());
      this.setText(this.el['hud-level'], `Poziom ${p.level}`);
      this.el['hud-gold'].innerHTML = `<i>◈</i> ${p.gold}`;
      const hpR = Math.max(0, Math.min(1, p.hp / p.maxHp)), mpR = Math.max(0, Math.min(1, p.mp / p.maxMana));
      this.el['hud-hp-fill'].style.width = (hpR * 100).toFixed(1) + '%';
      this.el['hud-mp-fill'].style.width = (mpR * 100).toFixed(1) + '%';
      const need = g.xpToNext(p.level);
      this.el['hud-xp-fill'].style.width = Math.min(100, p.xp / need * 100).toFixed(1) + '%';
      this.setText(this.el['hud-hp-text'], `${Math.ceil(p.hp)} / ${p.maxHp}`);
      this.setText(this.el['hud-mp-text'], `${Math.floor(p.mp)} / ${p.maxMana}`);
      this.setText(this.el['hud-xp-text'], `${p.xp} / ${need} PD`);
      this.setText(this.el['hud-echo-count'], `${g.echoCount()}/${g.totalEchoes()}`);
      if (z.id !== 'hub' && g.instance) {
        const inst = g.instance;
        const extra = [`${inst.enemiesTotal} wrogów`, `${inst.chestsTotal} skrzyń`];
        if (inst.cleared) extra.push('ukończona');
        this.setText(this.el['hud-instance-text'], `Instancja ${inst.code} • ${extra.join(' • ')}`);
        this.el['hud-instance'].classList.remove('hidden');
      } else this.el['hud-instance'].classList.add('hidden');
      this.setText(this.el['hud-potion-count'], p.potions);
      const pbtn = document.querySelector('.skill-btn[data-action="potion"]'); if (pbtn) pbtn.classList.toggle('empty', p.potions <= 0);
      document.querySelectorAll('.skill-btn[data-skill]').forEach(btn => {
        const i = parseInt(btn.dataset.skill, 10), sk = CG.data.skills[i]; if (!sk) return;
        const unlocked = p.level >= sk.unlock, cd = p.cd[i] || 0;
        btn.classList.toggle('locked', !unlocked);
        btn.classList.toggle('cooling', cd > 0.02);
        btn.classList.toggle('no-mana', unlocked && p.mp < sk.mana);
        const cdEl = btn.querySelector('.skill-cd'); if (cdEl) cdEl.textContent = cd > 0.02 ? cd.toFixed(1) : '';
        const lockEl = btn.querySelector('.skill-lock'); if (lockEl) lockEl.textContent = sk.unlock;
      });
      const b = g.boss;
      if (b && b.active && !b.dead && !b.hidden) { this.el['boss-bar'].classList.remove('hidden'); this.updateBossBar(b); } else if (!b || b.dead || !b.active) this.el['boss-bar'].classList.add('hidden');
      const danger = hpR < 0.35 ? (0.35 - hpR) / 0.35 * 0.85 : 0;
      this.el['danger-vignette'].style.opacity = danger.toFixed(2);
    }
    showDeath() { this.el['death-screen'].classList.remove('hidden'); this.setInteractPrompt(null); }
    hideDeath() { this.el['death-screen'].classList.add('hidden'); }
    showEnding(kind) {
      const e = CG.data.endings[kind], g = this.game; if (!e) return;
      this.setText(this.el['ending-kicker'], e.kicker); this.setText(this.el['ending-title'], e.title);
      this.setText(this.el['ending-text'], e.text); this.setText(this.el['ending-quote'], e.quote);
      const p = g.state.player, st = g.state.stats, prog = g.state.progress;
      const bosses = Object.keys(prog.bosses).filter(k => prog.bosses[k]).length;
      const stats = [['Poziom', p.level], ['Pieczęcie', `${bosses}/5`], ['Echa', `${g.echoCount()}/${g.totalEchoes()}`], ['Złoto', p.gold], ['Pokonani', st.kills], ['Czas', fmtTime(st.playTime)]];
      this.el['ending-stats'].innerHTML = stats.map(([k, v]) => `<div class="estat">${esc(k)}<b>${esc(v)}</b></div>`).join('');
      this.el['ending-screen'].classList.remove('hidden');
      this.el['ending-screen'].scrollTop = 0;
      this.setInteractPrompt(null); this.hideBossBar();
    }
    fadeThrough(swap) {
      const f = this.el['fade']; if (!f) { swap(); return; }
      f.classList.add('active');
      setTimeout(() => {
        try { swap(); } catch (err) { console.error(err); }
        setTimeout(() => f.classList.remove('active'), 90);
      }, 290);
    }
    /* ══════════ PANELE ══════════ */
    openPanel(tab) {
      const layer = this.el['panel-layer']; if (!layer) return;
      this.panelTab = tab;
      const shop = tab === 'shop';
      const heads = { shop: ['KUPCZYNIA', 'Sklep Miry'], dungeons: ['BRAMA WYPRAW', 'Wyprawy i instancje'], inventory: ['EKWIPUNEK', 'Ekwipunek'], hero: ['BOHATER', 'Bohater'], journal: ['KRONIKA', 'Kronika Aetherii'], map: ['MAPA', 'Mapa krainy'], settings: ['OPCJE', 'Opcje gry'] };
      const h = heads[tab] || heads.inventory;
      this.setText(this.el['panel-kicker'], h[0]); this.setText(this.el['panel-heading'], h[1]);
      this.el['panel-tabs'].style.display = shop ? 'none' : '';
      this.el['panel-tabs'].querySelectorAll('.panel-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      layer.classList.remove('hidden');
      this.renderPanel(tab);
      const body = this.el['panel-body']; if (body) body.scrollTop = 0;
    }
    closePanel() {
      const layer = this.el['panel-layer']; if (!layer || layer.classList.contains('hidden')) return;
      layer.classList.add('hidden'); this.dlg = null;
      const g = this.game, back = g.panelReturnMode;
      g.panelReturnMode = null;
      if (back === 'town' && g.state && g.state.zoneId === 'hub' && g.scene === 'world') {
        g.mode = 'town'; this.showTown();
      } else if (g.mode === 'panel') g.mode = null;
      g.audio.sfx('close'); g.saveGame(); g.ui.refreshHUD();
    }
    renderPanel(tab) {
      this.panelTab = tab;
      this.el['panel-tabs'].querySelectorAll('.panel-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      const heads = { shop: ['KUPCZYNIA', 'Sklep Miry'], dungeons: ['BRAMA WYPRAW', 'Wyprawy i instancje'], inventory: ['EKWIPUNEK', 'Ekwipunek'], hero: ['BOHATER', 'Bohater'], journal: ['KRONIKA', 'Kronika Aetherii'], map: ['MAPA', 'Mapa krainy'], settings: ['OPCJE', 'Opcje gry'] };
      const h = heads[tab] || heads.inventory; this.setText(this.el['panel-kicker'], h[0]); this.setText(this.el['panel-heading'], h[1]);
      this.el['panel-tabs'].style.display = tab === 'shop' ? 'none' : '';
      if (tab === 'dungeons') this.renderDungeons();
      else if (tab === 'inventory') this.renderInventory();
      else if (tab === 'hero') this.renderHero();
      else if (tab === 'journal') this.renderJournal();
      else if (tab === 'map') this.renderMap();
      else if (tab === 'settings') this.renderSettings();
      else if (tab === 'shop') this.renderShop();
      this.el['panel-body'].scrollTop = 0;
    }
    renderDungeons() {
      const g = this.game, prog = g.state.progress, p = g.state.player;
      const order = ['crypt', 'grove', 'forge', 'citadel', 'cathedral'];
      const emblems = ['I', 'II', 'III', 'IV', 'V'];
      const cards = order.map((zid, i) => {
        const zd = CG.data.zones[zid], bd = CG.data.bosses[zid] || {};
        const unlocked = g.dungeonUnlocked(zid), cleared = !!prog.bosses[zid];
        const current = g.state.zoneId === zid;
        const prev = i > 0 ? CG.data.bosses[order[i - 1]] : null;
        const seal = SEALS.find(s => s[0] === zid);
        const status = cleared ? 'Pieczęć zdobyta — możesz powtórzyć wyprawę po łupy.'
          : unlocked ? 'Brama otwarta. Wyprawa rozpocznie się w nowej instancji.'
          : (i === 0 && !prog.flags.aldric_met) ? 'Zablokowane — najpierw porozmawiaj z Mistrzem Aldrikiem w karczmie.'
          : `Zablokowane — pokonaj najpierw: ${prev ? prev.name : 'poprzedniego strażnika'}.`;
        const badge = cleared ? '<span class="dungeon-badge done">Ukończona</span>'
          : unlocked ? '<span class="dungeon-badge open">Otwarta</span>'
          : '<span class="dungeon-badge">Zablokowana</span>';
        const action = cleared ? 'Powtórz wyprawę' : 'Rozpocznij wyprawę';
        const meta = [
          `<span>Poziom lochu: <b>${zd.tier}</b></span>`,
          `<span>Boss: <b class="boss-name">${esc(bd.name || 'Nieznany')}</b></span>`,
          `<span>${esc(bd.epithet || '')}</span>`
        ].join('');
        const reward = seal ? `<div class="dungeon-reward"><i>✦</i> ${cleared ? 'Zdobyte: ' : 'Nagroda: '}${esc(seal[1])}</div>` : '';
        return `<article class="dungeon-card ${cleared ? 'cleared' : ''} ${unlocked ? '' : 'locked'} ${current ? 'current' : ''}">
          <div class="dungeon-head">
            <div class="dungeon-emblem">${cleared ? '✓' : emblems[i]}</div>
            <div class="dungeon-titles">
              <div class="dungeon-chapter">${esc(zd.chapterNo)}</div>
              <div class="dungeon-name">${esc(zd.name)}</div>
              <div class="dungeon-tag">${esc(zd.tagline)}</div>
            </div>
          </div>
          ${badge}
          <p class="dungeon-desc">${esc(zd.objective)}</p>
          <div class="dungeon-meta">${meta}</div>
          ${reward}
          <div class="dungeon-foot">
            <span class="dungeon-status">${esc(status)}</span>
            <button type="button" class="btn btn-primary btn-small dungeon-go" data-act="enter-dungeon" data-zone="${zid}" ${unlocked ? '' : 'disabled'}>${action}</button>
          </div>
        </article>`;
      }).join('');
      const clearedCount = order.filter(zid => prog.bosses[zid]).length;
      const intro = `<div class="dungeon-intro"><div>Każdy loch to <b>osobna instancja</b>: po wejściu wrogowie, skrzynie i boss odradzają się na nowo, a łupy zależą od twojego poziomu. Po pokonaniu strażnika otworzy się portal powrotny do miasteczka.</div><span>Pieczęci: ${clearedCount}/5 • Poziom ${p.level}</span></div>`;
      const next = g.nextDungeon ? g.nextDungeon() : null;
      const hint = next ? `<p class="panel-note">Następny cel: <b>${esc(CG.data.zones[next].name)}</b>. ${esc(CG.data.zones[next].objective)}.</p>` : `<p class="panel-note">Wszystkie pieczęcie zebrane. Możesz powtarzać wyprawy po łupy i echa albo wrócić do Katedry Cieni i podjąć ostateczną decyzję.</p>`;
      this.el['panel-body'].innerHTML = `${intro}<div class="dungeon-grid">${cards}</div>${hint}`;
    }
    panelAction(act, ds) {
      const g = this.game, p = g.state.player;
      if (act === 'equip') {
        const idx = p.inventory.findIndex(it => it.uid === ds.uid); if (idx < 0) return;
        const item = p.inventory.splice(idx, 1)[0], old = p.equipment[item.slot];
        p.equipment[item.slot] = item; if (old) p.inventory.push(old);
        g.recalcStats(); g.audio.sfx('pickup'); this.showToast(`Założono: ${item.name}.`, item.rarity);
        g.saveGame(); g.ui.refreshHUD(); this.renderPanel(this.panelTab);
      } else if (act === 'sell') {
        const idx = p.inventory.findIndex(it => it.uid === ds.uid); if (idx < 0) return;
        const item = p.inventory.splice(idx, 1)[0], val = Math.max(1, Math.floor(item.value * 0.6));
        g.gainGold(val); g.audio.sfx('gold'); this.showToast(`Sprzedano ${item.name} za ${val} ◈.`, 'gold');
        g.saveGame(); g.ui.refreshHUD(); this.renderPanel(this.panelTab);
      } else if (act === 'buy') {
        const shop = g.state.progress.shop; if (!shop) return;
        const idx = parseInt(ds.idx, 10), item = shop.gear[idx]; if (!item) return;
        if (p.gold < item.price) { g.audio.sfx('error'); this.showToast('Brakuje złota.', 'red'); return; }
        if (p.inventory.length >= 40) { g.audio.sfx('error'); this.showToast('Ekwipunek jest pełny.', 'red'); return; }
        p.gold -= item.price; p.inventory.push(item); shop.gear.splice(idx, 1);
        g.audio.sfx('gold'); this.showToast(`Kupiono: ${item.name}.`, item.rarity);
        g.saveGame(); g.ui.refreshHUD(); this.renderShop();
      } else if (act === 'buy-potion') {
        const shop = g.state.progress.shop; if (!shop) return;
        if (p.gold < shop.potionPrice) { g.audio.sfx('error'); this.showToast('Brakuje złota.', 'red'); return; }
        p.gold -= shop.potionPrice; p.potions++;
        g.audio.sfx('potion'); this.showToast('Kupiono miksturę leczniczą.', 'teal');
        g.saveGame(); g.ui.refreshHUD(); this.renderShop();
      } else if (act === 'setting') {
        const key = ds.key, s = g.state.settings; s[key] = !s[key];
        if (key === 'sound') g.audio.setEnabled(s.sound);
        if (key === 'voice') { if (s.voice) this.cancelSpeech(); }
        g.saveSettings(); g.saveGame(); g.audio.sfx('click'); this.renderSettings(); g.ui.refreshHUD();
      } else if (act === 'enter-dungeon') {
        const zid = ds.zone, order = ['crypt', 'grove', 'forge', 'citadel', 'cathedral'], i = order.indexOf(zid);
        if (!CG.data.zones[zid] || zid === 'hub') return;
        if (!g.dungeonUnlocked(zid)) {
          g.audio.sfx('error');
          const msg = i <= 0 ? 'Najpierw porozmawiaj z Mistrzem Aldrikiem w karczmie.' : `Najpierw pokonaj strażnika: ${CG.data.bosses[order[i - 1]].name}.`;
          this.showToast(msg, 'red');
          return;
        }
        if (g.transitioning || g.mode !== 'panel') return;
        this.el['panel-layer'].classList.add('hidden');
        g.panelReturnMode = null; g.mode = null;
        g.audio.sfx('click');
        g.enterDungeon(zid);
      } else if (act === 'save') {
        g.saveGame(); g.audio.sfx('open'); this.showToast('Kronika zapisana.', 'gold'); this.renderSettings();
      } else if (act === 'title') {
        g.toTitle();
      }
    }
    itemIcon(item) { return (CG.data.items.slotInfo[item.slot] && GLYPH[CG.data.items.slotInfo[item.slot].icon]) || GLYPH[item.slot] || '✦'; }
    itemCard(item, withEquip) {
      const rar = CG.data.items.rarities[item.rarity] || CG.data.items.rarities.common;
      const slot = CG.data.items.slotInfo[item.slot] || { label: item.slot };
      const sell = Math.max(1, Math.floor(item.value * 0.6));
      return `<div class="item-card" style="--rc:${rar.color}">
        <div class="item-icon">${this.itemIcon(item)}</div>
        <div class="item-info"><div class="item-name">${esc(item.name)}<span class="item-power">Moc ${esc(item.power)}</span></div>
        <div class="item-meta">${rar.label} • ${slot.label}<br>${esc(CG.data.items.describeItem(item))}</div></div>
        <div class="item-actions">${withEquip ? `<button class="mini-btn" data-act="equip" data-uid="${esc(item.uid)}">Załóż</button>` : ''}<button class="mini-btn sell" data-act="sell" data-uid="${esc(item.uid)}">Sprzedaj +${sell}</button></div>
      </div>`;
    }
    renderInventory() {
      const g = this.game, p = g.state.player, eq = p.equipment || {};
      const slotLabels = { weapon: 'Broń', armor: 'Zbroja', amulet: 'Amulet' };
      const eqHtml = ['weapon', 'armor', 'amulet'].map(slot => {
        const it = eq[slot];
        if (!it) return `<div class="eq-slot empty"><div class="eq-icon">${GLYPH[slot]}</div><div class="eq-info"><div class="eq-label">${slotLabels[slot]}</div><div class="eq-name">Pusty slot</div><div class="eq-stats">Brak przedmiotu</div></div></div>`;
        const rar = CG.data.items.rarities[it.rarity] || CG.data.items.rarities.common;
        return `<div class="eq-slot" style="--rar:${rar.color}"><div class="eq-icon">${this.itemIcon(it)}</div><div class="eq-info"><div class="eq-label">${slotLabels[slot]}</div><div class="eq-name" style="--rar-text:${rar.color}">${esc(it.name)}</div><div class="eq-stats">${esc(CG.data.items.describeItem(it))}</div><div class="eq-power">Moc ${esc(it.power)} • ${rar.label}</div></div></div>`;
      }).join('');
      const inv = p.inventory.slice().sort((a, b) => (b.power || 0) - (a.power || 0));
      const itemsHtml = inv.length ? inv.map(it => this.itemCard(it, true)).join('') : `<div class="empty-note">Ekwipunek jest pusty. Pokonuj wrogów i otwieraj skrzynie, by zdobyć łupy.</div>`;
      this.el['panel-body'].innerHTML = `<div class="panel-grid">
        <div class="equip-column"><h3 class="section-title">Założone przedmioty</h3>${eqHtml}
          <div class="stat-block"><div class="stat-lines">
            <div class="stat-line"><span>Życie</span><b class="v-hp">${Math.ceil(p.hp)} / ${p.maxHp}</b></div>
            <div class="stat-line"><span>Moc</span><b class="v-mp">${Math.floor(p.mp)} / ${p.maxMana}</b></div>
            <div class="stat-line"><span>Atak</span><b>${p.attack}</b></div>
            <div class="stat-line"><span>Obrona</span><b>${p.defense}</b></div>
            <div class="stat-line"><span>Kryt.</span><b class="v-crit">${Math.round((p.crit || 0) * 100)}%</b></div>
            <div class="stat-line"><span>Złoto</span><b class="v-gold">${p.gold} ◈</b></div>
          </div></div>
        </div>
        <div class="inv-column"><h3 class="section-title">Ekwipunek <small>${p.inventory.length}/40 • Mikstury: ${p.potions}</small></h3>
          <div class="item-list">${itemsHtml}</div></div>
      </div>`;
    }
    renderHero() {
      const g = this.game, p = g.state.player, st = g.state.stats, prog = g.state.progress;
      const skills = CG.data.skills.map(sk => {
        const locked = p.level < sk.unlock;
        const icon = { flame: '✹', nova: '✺', judge: '☄' }[sk.icon] || '✦';
        return `<div class="skill-card ${locked ? 'locked' : ''}"><div class="sk-icon">${icon}</div><div>
          <div class="sk-head"><span class="sk-name">${esc(sk.name)}</span><span class="sk-key">${esc(sk.key)}</span>
          <span class="sk-meta">${locked ? 'Poziom ' + sk.unlock : Math.round(sk.mana) + ' many • ' + sk.cd + ' s'}</span></div>
          <div class="sk-desc">${esc(sk.desc)}</div></div></div>`;
      }).join('');
      const seals = SEALS.map(([zid, relic, guardian]) => {
        const done = !!prog.bosses[zid];
        return `<div class="seal ${done ? 'done' : ''}"><div class="seal-mark">${done ? '✓' : '✧'}</div><div><strong>${done ? esc(relic) : 'Zapieczętowane'}</strong><span>${done ? 'Strażnik: ' + esc(guardian) : esc(CG.data.zones[zid].name)}</span></div></div>`;
      }).join('');
      this.el['panel-body'].innerHTML = `<div class="hero-grid">
        <div>
          <div class="big-level"><div class="lvl-badge"><small>Poziom</small><b>${p.level}</b></div><div class="lvl-text"><strong>Niosący Iskrę</strong><span>${p.xp} / ${g.xpToNext(p.level)} PD do następnego poziomu</span></div></div>
          <div class="stat-grid">
            <div class="stat-box"><span>Życie</span><b>${Math.ceil(p.hp)} / ${p.maxHp}</b></div>
            <div class="stat-box"><span>Mana</span><b>${Math.floor(p.mp)} / ${p.maxMana}</b></div>
            <div class="stat-box"><span>Atak</span><b>${p.attack}</b></div>
            <div class="stat-box"><span>Obrona</span><b>${p.defense}</b></div>
            <div class="stat-box"><span>Cios krytyczny</span><b>${Math.round((p.crit || 0) * 100)}%</b></div>
            <div class="stat-box"><span>Złoto</span><b>${p.gold} ◈</b></div>
            <div class="stat-box"><span>Pokonani wrogowie</span><b>${st.kills}</b></div>
            <div class="stat-box"><span>Bossowie</span><b>${st.bossKills} / 5</b></div>
            <div class="stat-box"><span>Czas gry</span><b>${fmtTime(st.playTime)}</b></div>
            <div class="stat-box"><span>Echa</span><b>${g.echoCount()} / ${g.totalEchoes()}</b></div>
          </div>
          <h3 class="section-title" style="margin-top:18px">Pieczęcie Korony</h3>
          <div class="seal-list">${seals}</div>
        </div>
        <div>
          <h3 class="section-title">Umiejętności Iskry</h3>
          ${skills}
          <div class="stat-block" style="margin-top:14px"><div class="stat-lines">
            <div class="stat-line"><span>Uwolnione dusze</span><b>${st.kills}</b></div>
            <div class="stat-line"><span>Upadki</span><b>${st.deaths}</b></div>
            <div class="stat-line"><span>Zebrane złoto</span><b class="v-gold">${st.goldEarned} ◈</b></div>
            <div class="stat-line"><span>Ukończone wyprawy</span><b>${prog.completed ? 1 : 0}</b></div>
          </div></div>
          <p class="panel-note">Każdy poziom zwiększa życie, manę, atak i obronę. Nowe umiejętności odblokowują się na poziomach 2 i 4.</p>
        </div>
      </div>`;
    }
    renderJournal() {
      const g = this.game, prog = g.state.progress;
      const z = CG.data.zones[g.state.zoneId];
      const questTitle = prog.ending ? 'Kronika zamknięta' : (prog.chapter === 0 ? 'Przebudzenie' : (z ? z.chapterNo + ' • ' + z.name : 'Wyprawa'));
      const seals = SEALS.map(([zid, relic]) => {
        const done = !!prog.bosses[zid];
        return `<div class="seal ${done ? 'done' : ''}"><div class="seal-mark">${done ? '✓' : '✧'}</div><div><strong>${esc(CG.data.zones[zid].name)}</strong><span>${done ? esc(relic) : 'Pieczęć nieodzyskana'}</span></div></div>`;
      }).join('');
      let echoHtml = '';
      for (const zid of CG.data.zoneOrder) {
        const list = CG.data.echoes[zid] || [];
        echoHtml += `<div class="echo-zone-head">${esc(CG.data.zones[zid].name)} <small>${(prog.echoes[zid] || []).filter(Boolean).length}/${list.length}</small></div>`;
        list.forEach((e, i) => {
          const got = !!(prog.echoes[zid] && prog.echoes[zid][i]);
          echoHtml += `<div class="echo-card ${got ? 'got' : ''}"><div class="echo-mark">${got ? '✦' : '◇'}</div><div><div class="echo-zone">${esc(CG.data.zones[zid].chapterNo)}</div><div class="echo-title">${got ? esc(e.title) : 'Nieodkryte echo'}</div><div class="echo-text">${got ? esc(e.text) : 'To wspomnienie wciąż czeka gdzieś w tej krainie. Wsłuchaj się w nie podczas wędrówki.'}</div></div></div>`;
        });
      }
      const loreHtml = Object.entries(CG.data.lore).map(([key, l]) => {
        const known = !!prog.lore[key];
        return `<div class="lore-card ${known ? '' : 'unknown'}"><div class="lore-cat">${esc(l.cat)}</div><div class="lore-title">${known ? esc(l.title) : '??? — nieodkryta wiedza'}</div><div class="lore-text">${known ? esc(l.text) : 'Ta historia pozostaje w cieniu. Rozmawiaj z ludźmi i przemierzaj krainy, by ją odsłonić.'}</div></div>`;
      }).join('');
      this.el['panel-body'].innerHTML = `<div class="journal-grid">
        <div class="journal-top">
          <div class="quest-card"><div class="q-label">Bieżące zadanie</div><div class="q-title">${esc(questTitle)}</div><p class="q-text">${esc(this.objectiveText() || 'Wyprawa trwa.')}</p></div>
          <div><h3 class="section-title">Pieczęcie</h3><div class="seal-list">${seals}</div></div>
        </div>
        <div><h3 class="section-title">Echa przeszłości <small>${g.echoCount()}/${g.totalEchoes()} zebranych • Aurora wymaga 12</small></h3><div class="echo-columns">${echoHtml}</div></div>
        <div><h3 class="section-title">Wiedza o Aetherii <small>${Object.values(prog.lore).filter(Boolean).length}/${Object.keys(CG.data.lore).length}</small></h3><div class="lore-grid">${loreHtml}</div></div>
      </div>`;
    }
    renderMap() {
      const g = this.game, z = g.zone, prog = g.state.progress;
      const legend = [
        ['#ffd166', 'Twoja pozycja'], ['#ff6b6b', 'Boss / wróg'], ['#7ee8e0', 'Portal'], ['#c68cff', 'Echo przeszłości'], ['#ffb15c', 'Skrzynia'], ['#9df06e', 'Kapliczka'], ['#8fb8ff', 'Mieszkaniec']
      ].map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join('');
      const route = CG.data.zoneOrder.map(zid => {
        const zz = CG.data.zones[zid], done = !!prog.bosses[zid] || (zid === 'hub' && prog.flags.visited_hub);
        const current = g.state.zoneId === zid;
        const status = current ? 'Tutaj' : done ? (zid === 'hub' ? 'Przystań' : 'Pieczęć') : 'Nieodkryte';
        return `<div class="route-step ${current ? 'current' : done ? 'done' : ''}"><i>${done ? '✓' : '◇'}</i><span>${esc(zz.name)}</span><small>${status}</small></div>`;
      }).join('');
      this.el['panel-body'].innerHTML = `<div class="map-layout">
        <div class="map-wrap"><canvas id="map-canvas" width="720" height="540"></canvas></div>
        <div class="map-side">
          <h3 class="section-title">Legenda</h3><div class="map-legend">${legend}</div>
          <h3 class="section-title">Szlak pieczęci</h3><div class="route-list">${route}</div>
          <p class="panel-note">Mapa przedstawia obecną krainę. Pokonaj jej strażnika, by otworzyć portal dalej.</p>
        </div>
      </div>`;
      this.drawMap();
    }
    drawMap() {
      const g = this.game, z = g.zone, canvas = $('map-canvas'); if (!canvas || !z) return;
      const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
      const T = CG.art.theme(z), cols = z.cols, rows = z.rows;
      const cell = Math.max(3, Math.floor(Math.min((W - 36) / cols, (H - 36) / rows)));
      const ox = Math.floor((W - cols * cell) / 2), oy = Math.floor((H - rows * cell) / 2);
      ctx.fillStyle = '#070a12'; ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        if (!z.floor[y][x]) continue;
        const h = CG.art.hash(x, y, 17);
        ctx.fillStyle = h > 0.5 ? T.floorB : T.floorA;
        ctx.fillRect(ox + x * cell, oy + y * cell, cell, cell);
        if (cell >= 6) { ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1; ctx.strokeRect(ox + x * cell + .5, oy + y * cell + .5, cell - 1, cell - 1); }
      }
      // ściany / przeszkody
      ctx.fillStyle = 'rgba(0,0,0,.55)';
      for (const p of z.props) if (p.blocking) ctx.fillRect(ox + p.x * cell, oy + p.y * cell, cell, cell);
      const dot = (x, y, color, r, ring) => {
        const cx = ox + (x + .5) * cell, cy = oy + (y + .5) * cell;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
        if (ring) { ctx.strokeStyle = ring; ctx.lineWidth = 2; ctx.stroke(); }
      };
      if (z.portalActive && z.data.portal) dot(z.data.portal.x, z.data.portal.y, '#7ee8e0', Math.max(4, cell * .45), '#ffffff');
      if (z.data.shrine) dot(z.data.shrine.x, z.data.shrine.y, '#9df06e', Math.max(3.5, cell * .38));
      for (const c of z.chests) if (!c.opened) dot(c.x, c.y, '#ffb15c', Math.max(3, cell * .32));
      for (const e of z.echoes) if (!e.done) dot(e.x, e.y, '#c68cff', Math.max(3, cell * .3));
      for (const n of z.npcs) dot(n.x, n.y, '#8fb8ff', Math.max(3.5, cell * .38), '#ffffff');
      for (const e of z.enemies) if (!e.dead) dot(e.x, e.y, e.elite ? '#ffb15c' : '#ff6b6b', Math.max(2.5, cell * .28));
      if (z.spawnedBoss && !z.spawnedBoss.dead) dot(z.spawnedBoss.x, z.spawnedBoss.y, '#ff4d6d', Math.max(5, cell * .55), '#ffd166');
      const pl = g.state.player;
      dot(pl.x, pl.y, '#ffd166', Math.max(4, cell * .5), '#fff6d8');
      const px = ox + (pl.x + .5) * cell, py = oy + (pl.y + .5) * cell;
      ctx.strokeStyle = 'rgba(255,209,102,.55)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(px, py, Math.max(7, cell * .85), 0, Math.PI * 2); ctx.stroke();
      // podpis
      ctx.fillStyle = 'rgba(255,241,216,.86)'; ctx.font = '700 16px Cinzel, Georgia, serif'; ctx.textAlign = 'left';
      ctx.fillText(z.data.name, 16, 26);
      ctx.fillStyle = 'rgba(232,193,122,.75)'; ctx.font = '11px Lato, sans-serif'; ctx.fillText(z.data.chapterNo + ' • ' + z.data.tagline, 16, 43);
    }
    renderSettings() {
      const g = this.game, s = g.state.settings;
      const sw = (key, label, desc) => `<div class="setting-row"><div><div class="set-label">${label}</div><div class="set-desc">${desc}</div></div><button class="switch ${s[key] ? 'on' : ''}" data-act="setting" data-key="${key}" aria-label="${label}"></button></div>`;
      this.el['panel-body'].innerHTML = `<div class="settings-grid">
        <div>
          <h3 class="section-title">Dźwięk i obraz</h3>
          ${sw('sound', 'Dźwięk', 'Muzyka i efekty dźwiękowe generowane na żywo.')}
          ${sw('shake', 'Wstrząsy ekranu', 'Drgania kamery przy ciosach i eksplozjach.')}
          ${sw('voice', 'Dubbing prologu', 'Polski lektor czyta rozdziały prologu (synteza mowy przeglądarki).')}
          <p class="panel-note">Gra zapisuje się automatycznie po podróży, otwarciu skrzyni, znalezieniu echa i pokonaniu bossa. Możesz też zapisać ręcznie.</p>
          <div class="panel-actions"><button class="btn btn-primary" data-act="save">Zapisz grę</button><button class="btn btn-ghost" data-act="title">Powrót do tytułu</button></div>
        </div>
        <div>
          <h3 class="section-title">Sterowanie</h3>
          <div class="controls-grid">
            <div><kbd>Miasto</kbd> — kliknij budynki, postacie i Bramę Wypraw</div>
            <div><kbd>Lochy</kbd> — instancje: odświeżani wrogowie, skrzynie i boss</div>
            <div><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / strzałki — ruch w lochu</div>
            <div><kbd>LPM</kbd> — atak w stronę kursora</div>
            <div><kbd>Spacja</kbd> / <kbd>Shift</kbd> — unik</div>
            <div><kbd>Q</kbd> <kbd>E</kbd> <kbd>R</kbd> — umiejętności Iskry</div>
            <div><kbd>1</kbd> — mikstura lecznicza</div>
            <div><kbd>F</kbd> — skrzynia, echo, kapliczka, portal powrotny</div>
            <div><kbd>I</kbd> <kbd>C</kbd> <kbd>L</kbd> <kbd>M</kbd> <kbd>T</kbd> — panele i wyprawy</div>
            <div><kbd>Esc</kbd> — opcje / zamknij panel</div>
          </div>
          <div class="stat-block" style="margin-top:14px"><div class="stat-lines">
            <div class="stat-line"><span>Postęp</span><b>${Object.values(g.state.progress.bosses).filter(Boolean).length}/5 pieczęci</b></div>
            <div class="stat-line"><span>Echa</span><b>${g.echoCount()}/${g.totalEchoes()}</b></div>
            <div class="stat-line"><span>Poziom</span><b>${g.state.player.level}</b></div>
            <div class="stat-line"><span>Czas gry</span><b>${fmtTime(g.state.stats.playTime)}</b></div>
          </div></div>
        </div>
      </div>`;
    }
    renderShop() {
      const g = this.game, p = g.state.player; let shop = g.state.progress.shop;
      if (!shop) { shop = g.state.progress.shop = CG.data.items.makeShop(Math.max(1, g.state.progress.chapter || 1), Math.random); }
      const gears = shop.gear.map((it, idx) => {
        const rar = CG.data.items.rarities[it.rarity] || CG.data.items.rarities.common;
        const slot = CG.data.items.slotInfo[it.slot] || { label: it.slot };
        const can = p.gold >= it.price && p.inventory.length < 40;
        return `<div class="shop-card" style="--rc:${rar.color}"><div class="item-head"><div class="item-icon">${this.itemIcon(it)}</div><div><div class="item-name">${esc(it.name)}</div><div class="item-label">${rar.label} • ${slot.label} • Moc ${esc(it.power)}</div></div></div>
          <div class="item-stats">${esc(CG.data.items.describeItem(it))}</div>
          <div class="item-foot"><span class="price"><i>◈</i>${it.price}</span><button class="mini-btn buy" data-act="buy" data-idx="${idx}" ${can ? '' : 'disabled'}>Kup</button></div></div>`;
      }).join('');
      const canPotion = p.gold >= shop.potionPrice;
      const invCards = p.inventory.length ? p.inventory.slice().sort((a, b) => (b.power || 0) - (a.power || 0)).map(it => this.itemCard(it, false)).join('') : `<div class="empty-note">Nie masz nic na sprzedaż.</div>`;
      this.el['panel-body'].innerHTML = `
        <p class="shop-tip">„Wracaj żywy. Zmarli źle płacą.” — Mira, kupczyni z Popielnej Przystani</p>
        <div class="shop-head-row"><span class="subtle">Masz ${p.inventory.length}/40 miejsc w ekwipunku.</span><span class="gold-pill"><i>◈</i> ${p.gold}</span></div>
        <h3 class="section-title">Mikstury</h3>
        <div class="shop-grid">
          <div class="shop-card" style="--rc:#e06a72"><div class="item-head"><div class="item-icon">♥</div><div><div class="item-name">Mikstura lecznicza</div><div class="item-label">Użycie • leczy 45% życia</div></div></div>
            <div class="item-stats">Przywraca 45% maksymalnego życia. Użyj klawiszem 1 lub przyciskiem na pasku umiejętności. Posiadasz: ${p.potions}.</div>
            <div class="item-foot"><span class="price"><i>◈</i>${shop.potionPrice}</span><button class="mini-btn buy" data-act="buy-potion" ${canPotion ? '' : 'disabled'}>Kup</button></div></div>
        </div>
        <h3 class="section-title" style="margin-top:20px">Ekwipunek Miry</h3>
        <div class="shop-grid">${gears || `<div class="empty-note">Mira rozłożyła już cały towar.</div>`}</div>
        <h3 class="section-title" style="margin-top:22px">Sprzedaż z ekwipunku <small>Mira płaci 60% wartości</small></h3>
        <div class="item-list">${invCards}</div>`;
    }
  }
  CG.UI = UI;
})();
