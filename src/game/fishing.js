// ---------------------------------------------------------------------------
// Kroniki Aetherii — mini-gra rybołówstwa (zarzut, branie, holowanie ryby)
// ---------------------------------------------------------------------------
import {
  ITEMS, RARITY_COLOR, RARITY_LABEL, clamp, fmt, rollFish, fishingLevel, xpToNext,
} from '../data.js';
import { addItem, grantXp, progressQuests } from './state.js';
import { $, toast } from './dom.js';

export function createFishing(game) {
  const ui = {
    root: $('#fishing-ui'),
    title: $('#fishing-title'),
    spot: $('#fishing-spot'),
    state: $('#fishing-state'),
    timerFill: $('#fishing-timer-fill'),
    tensionWrap: $('#fishing-tension-wrap'),
    zone: $('#fishing-zone'),
    tensionFill: $('#fishing-tension-fill'),
    progressFill: $('#fishing-progress-fill'),
    progressText: $('#fishing-progress-text'),
    hint: $('#fishing-hint'),
    btn: $('#fishing-btn'),
    btnLabel: $('#fishing-btn-label'),
    cancel: $('#fishing-cancel'),
  };

  const f = {
    active: false,
    spot: null,
    phase: 'ready', // ready | waiting | bite | reel
    waitT: 0,
    waitMax: 1,
    biteT: 0,
    biteMax: 1.9,
    tension: 0,
    progress: 0,
    holding: false,
    zoneW: 24,
    zoneX: 50,
    reelTime: 0,
    reelPhase: 0,
    reelSpeed: 1,
    reelDur: 8,
    elapsed: 0,
  };

  function setStateText(text, bite = false) {
    if (!ui.state) return;
    ui.state.textContent = text;
    ui.state.classList.toggle('bite', bite);
  }

  function setButton(label) {
    if (ui.btnLabel) ui.btnLabel.textContent = label;
  }

  function bindEvents() {
    ui.cancel?.addEventListener('click', () => cancel());
    if (ui.btn) {
      ui.btn.addEventListener('pointerdown', (ev) => {
        if (!f.active) return;
        ev.preventDefault();
        if (f.phase === 'reel') {
          f.holding = true;
          ui.btn.classList.add('holding');
        } else {
          interact();
        }
      });
      const up = () => {
        f.holding = false;
        ui.btn?.classList.remove('holding');
      };
      ui.btn.addEventListener('pointerup', up);
      ui.btn.addEventListener('pointercancel', up);
      ui.btn.addEventListener('pointerleave', up);
      ui.btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        if (f.active && f.phase !== 'reel') interact();
      });
    }
  }
  bindEvents();

  function start(spot) {
    if (!game.state || !spot) return;
    if (game.worldSettings.maintenance) {
      toast({ title: 'Trwa konserwacja', sub: 'Łowienie jest chwilowo niedostępne.', type: 'info', icon: 'wrench' });
      return;
    }
    f.active = true;
    f.spot = spot;
    f.phase = 'ready';
    f.holding = false;
    f.tension = 0;
    f.progress = 0;
    f.elapsed = 0;
    if (ui.root) ui.root.classList.remove('hidden');
    if (ui.title) ui.title.textContent = 'Łowienie ryb';
    if (ui.spot) ui.spot.textContent = spot.def?.name || spot.name || 'Jezioro Mgieł';
    if (ui.tensionWrap) ui.tensionWrap.classList.remove('active', 'danger');
    if (ui.progressFill) ui.progressFill.style.width = '0%';
    if (ui.tensionFill) ui.tensionFill.style.width = '0%';
    if (ui.timerFill) ui.timerFill.style.width = '100%';
    if (ui.progressText) ui.progressText.textContent = 'Złów rybę: 0%';
    if (ui.hint) ui.hint.innerHTML = 'Naciśnij <kbd>F</kbd> lub przycisk, aby zarzucić wędkę.';
    setStateText('Zarzuć wędkę, aby rozpocząć.');
    setButton('Zarzuć');
    // obróć postać w stronę łowiska i przytrzymaj pozę wędkarza
    const p = game.player;
    if (p && f.spot) {
      p.facing = Math.atan2(f.spot.x - p.x, f.spot.z - p.z);
      p.model.root.rotation.y = p.facing;
    }
    game.sound?.ui?.();
  }

  function cast() {
    f.phase = 'waiting';
    f.waitT = 1.3 + Math.random() * 2.1;
    f.waitMax = f.waitT;
    f.holding = false;
    f.tension = 0;
    f.progress = 0;
    setStateText('Czekaj aż ryba skusi się na przynętę…');
    setButton('Zaciągnij');
    if (ui.tensionWrap) ui.tensionWrap.classList.remove('active', 'danger');
    if (ui.hint) ui.hint.innerHTML = 'Uważaj na szarpnięcie — gdy pojawi się „Bierze!”, naciśnij <kbd>F</kbd>.';
    if (ui.progressText) ui.progressText.textContent = 'Ryba się zbliża…';
    if (game.player?.model) game.player.model.playAction('fish', 120);
    game.sound?.splash?.();
    if (f.spot) game.fx.ring({ x: f.spot.x, y: -0.25, z: f.spot.z }, '#a6e0ff', 2.1, 0.7);
  }

  function startBite() {
    f.phase = 'bite';
    f.biteT = f.biteMax;
    setStateText('Bierze! Zaciągnij teraz!', true);
    setButton('Zaciągnij!');
    if (ui.hint) ui.hint.innerHTML = 'Naciśnij <kbd>F</kbd> lub przycisk, zanim ryba ucieknie!';
    game.sound?.bite?.();
    if (f.spot) game.fx.burst({ x: f.spot.x, y: 0.1, z: f.spot.z }, '#a6e0ff', 10, 3.6);
  }

  function startReel() {
    f.phase = 'reel';
    f.tension = 24 + Math.random() * 12;
    f.progress = 6;
    f.holding = false;
    f.reelTime = 0;
    f.reelPhase = Math.random() * Math.PI * 2;
    const fishLvl = fishingLevel(game.state.fishing?.xp || 0).level;
    f.zoneW = Math.max(13, 26 - fishLvl * 1.6);
    f.reelSpeed = 1.15 + fishLvl * 0.12;
    f.reelDur = 13 - Math.min(5, fishLvl * 0.55);
    if (ui.tensionWrap) ui.tensionWrap.classList.add('active');
    if (ui.hint) ui.hint.innerHTML = 'Przytrzymaj <kbd>F</kbd> lub przycisk, aby ciągnąć. Trzymaj naciąg w zielonej strefie!';
    setStateText('Holuj rybę! Utrzymaj naciąg w zielonej strefie.', false);
    setButton('Trzymaj i ciągnij');
    if (ui.progressText) ui.progressText.textContent = 'Złów rybę: 6%';
    game.sound?.splash?.();
  }

  function interact() {
    if (!f.active) return;
    if (f.phase === 'ready') {
      cast();
    } else if (f.phase === 'waiting') {
      // zbyt wczesne szarpnięcie płoszy rybę
      fail('Ryba spłoszona! Zbyt wczesne zaciągnięcie.');
    } else if (f.phase === 'bite') {
      startReel();
    }
  }

  function fail(msg) {
    if (!f.active) return;
    f.phase = 'ready';
    f.holding = false;
    f.tension = 0;
    f.progress = 0;
    if (ui.tensionWrap) ui.tensionWrap.classList.remove('active', 'danger');
    if (ui.progressFill) ui.progressFill.style.width = '0%';
    if (ui.tensionFill) ui.tensionFill.style.width = '0%';
    if (ui.timerFill) ui.timerFill.style.width = '100%';
    if (ui.progressText) ui.progressText.textContent = 'Złów rybę: 0%';
    setStateText(msg || 'Ryba uciekła. Spróbuj ponownie.');
    setButton('Zarzuć ponownie');
    if (ui.hint) ui.hint.innerHTML = 'Naciśnij <kbd>F</kbd> lub przycisk, aby ponownie zarzucić wędkę.';
    if (game.player?.model) game.player.model.action = null;
    game.sound?.error?.();
    toast({ title: 'Nie udało się złowić ryby', sub: msg, type: 'warning', icon: 'fish', duration: 2600 });
  }

  function catchFish() {
    const s = game.state;
    if (!s) return;
    const lvl = fishingLevel(s.fishing?.xp || 0).level;
    const roll = rollFish(lvl);
    const def = ITEMS[roll.id];
    const weight = Math.round((def.minW + Math.random() * (def.maxW - def.minW)) * 10) / 10;
    const added = addItem(s, roll.id, 1);
    if (added <= 0) {
      toast({ title: 'Plecak pełny!', sub: 'Ryba zerwała się z haczyka — zwolnij miejsce w plecaku.', type: 'error', icon: 'backpack' });
      fail('Brak miejsca w plecaku.');
      return;
    }
    const fishXp = def.xp || 10;
    s.fishing.xp = (s.fishing.xp || 0) + fishXp;
    s.fishing.caught = (s.fishing.caught || 0) + 1;
    s.stats.fishCaught = (s.stats.fishCaught || 0) + 1;
    if (!s.fishing.best || (def.sell || 0) > (ITEMS[s.fishing.best.id]?.sell || 0)) {
      s.fishing.best = { id: roll.id, weight, at: Date.now() };
    } else if (s.fishing.best.id === roll.id && weight > (s.fishing.best.weight || 0)) {
      s.fishing.best.weight = weight;
    }
    const xpMult = game.worldSettings?.xpMult ?? 1;
    const charXp = Math.max(1, Math.round(fishXp * 0.6 * xpMult));
    const grant = grantXp(s, charXp);
    const p1 = progressQuests(s, 'fish_any', null, 1);
    const p2 = progressQuests(s, 'fish_rare', null, 1);
    const ready = Array.from(new Set([...(p1.ready || []), ...(p2.ready || [])]));

    const newLvl = fishingLevel(s.fishing.xp).level;
    const prevLvl = lvl;
    const color = RARITY_COLOR[def.rarity] || '#fff';

    game.fx.burst({ x: f.spot.x, y: 0.2, z: f.spot.z }, def.color || '#8ad8ff', 16, 4.5);
    game.fx.ring({ x: f.spot.x, y: -0.2, z: f.spot.z }, def.color || '#8ad8ff', 3.2, 0.7);
    game.sound?.catchFish?.();

    toast({
      title: `Złowiono: ${def.name}`,
      sub: `${weight.toFixed(1)} kg · ${RARITY_LABEL[def.rarity] || ''} · +${fishXp} pkt wędkarstwa · +${charXp} PD`,
      type: def.rarity === 'rare' || def.rarity === 'epic' ? 'epic' : def.rarity === 'junk' ? 'warning' : 'success',
      icon: def.icon || 'fish',
      duration: def.rarity === 'rare' || def.rarity === 'epic' ? 5200 : 3200,
      accent: color,
    });

    if (newLvl > prevLvl) {
      toast({ title: `Poziom wędkarstwa ${newLvl}!`, sub: 'Rzadsze ryby częściej biorą na Twoją przynętę.', type: 'epic', icon: 'fishing-rod', duration: 4200 });
      game.sound?.levelUp?.();
    }
    if (grant.levels > 0) game.onLevelUp?.(grant.levels);
    if (ready.length) game.onQuestReady?.(ready);
    if (f.spot) game.fx.floatXYZ(f.spot.x, 1.6, f.spot.z, `${def.name}!`, 'xp');

    // zakończ mini-grę i wróć do stanu gotowości
    f.phase = 'ready';
    f.holding = false;
    f.tension = 0;
    f.progress = 0;
    if (ui.tensionWrap) ui.tensionWrap.classList.remove('active', 'danger');
    if (ui.progressFill) ui.progressFill.style.width = '0%';
    if (ui.tensionFill) ui.tensionFill.style.width = '0%';
    if (ui.timerFill) ui.timerFill.style.width = '100%';
    if (ui.progressText) ui.progressText.textContent = 'Złów rybę: 0%';
    if (game.player?.model) game.player.model.action = null;
    setStateText('Ryba na haczyku! Możesz zarzucić wędkę ponownie.');
    setButton('Zarzuć ponownie');
    if (ui.hint) ui.hint.innerHTML = 'Naciśnij <kbd>F</kbd> lub przycisk, aby zarzucić wędkę.';
    game.onStatsChanged?.();
    game.save?.();
  }

  function update(dt) {
    if (!f.active) return;
    f.elapsed += dt;
    if (f.phase === 'waiting') {
      f.waitT -= dt;
      const pct = clamp(f.waitT / f.waitMax, 0, 1);
      if (ui.timerFill) ui.timerFill.style.width = `${(pct * 100).toFixed(1)}%`;
      if (f.waitT <= 0) startBite();
    } else if (f.phase === 'bite') {
      f.biteT -= dt;
      const pct = clamp(f.biteT / f.biteMax, 0, 1);
      if (ui.timerFill) ui.timerFill.style.width = `${(pct * 100).toFixed(1)}%`;
      if (f.biteT <= 0) fail('Ryba uciekła z przynętą! Spróbuj ponownie.');
    } else if (f.phase === 'reel') {
      f.reelTime += dt;
      if (f.reelTime > f.reelDur) {
        fail('Ryba wyczerpała Twoją cierpliwość i uciekła.');
        return;
      }
      // ruch strefy naciągu
      const range = 50 - f.zoneW / 2 - 4;
      f.zoneX = 50 + Math.sin(f.reelTime * f.reelSpeed + f.reelPhase) * range + Math.sin(f.reelTime * f.reelSpeed * 2.3) * 6;
      f.zoneX = clamp(f.zoneX, f.zoneW / 2 + 2, 100 - f.zoneW / 2 - 2);
      const pulling = f.holding;
      f.tension += (pulling ? 64 : -42) * dt;
      f.tension = clamp(f.tension, 0, 100);
      const inZone = Math.abs(f.tension - f.zoneX) <= f.zoneW / 2 + 1.5;
      if (inZone) f.progress += (21 + Math.min(6, f.elapsed * 0.05)) * dt;
      else f.progress -= (f.tension > 88 ? 16 : 9) * dt;
      f.progress = clamp(f.progress, 0, 100);
      if (ui.tensionFill) ui.tensionFill.style.width = `${f.tension.toFixed(1)}%`;
      if (ui.zone) {
        ui.zone.style.left = `${(f.zoneX - f.zoneW / 2).toFixed(1)}%`;
        ui.zone.style.width = `${f.zoneW.toFixed(1)}%`;
      }
      if (ui.tensionWrap) ui.tensionWrap.classList.toggle('danger', f.tension > 86);
      if (ui.progressFill) ui.progressFill.style.width = `${f.progress.toFixed(1)}%`;
      if (ui.progressText) ui.progressText.textContent = `Złów rybę: ${Math.round(f.progress)}%`;
      if (ui.timerFill) ui.timerFill.style.width = `${clamp(1 - f.reelTime / f.reelDur, 0, 1) * 100}%`;
      if (f.tension >= 99.5) {
        fail('Żyłka pękła! Nie ciągnij zbyt mocno.');
        return;
      }
      if (f.progress >= 100) catchFish();
    }
  }

  function cancel() {
    if (!f.active) return;
    f.active = false;
    f.holding = false;
    f.phase = 'ready';
    if (ui.root) ui.root.classList.add('hidden');
    if (ui.tensionWrap) ui.tensionWrap.classList.remove('active', 'danger');
    if (game.player?.model) {
      if (game.player.model.action?.type === 'fish') game.player.model.action = null;
    }
    game.sound?.close?.();
  }

  function onKeyDown(ev) {
    if (!f.active) return;
    if (ev.code === 'KeyF') {
      if (ev.repeat) return;
      if (f.phase === 'reel') {
        f.holding = true;
        ui.btn?.classList.add('holding');
      } else {
        interact();
      }
      ev.preventDefault();
    } else if (ev.code === 'Space') {
      if (f.phase === 'reel') {
        f.holding = true;
        ui.btn?.classList.add('holding');
      }
      ev.preventDefault();
    } else if (ev.code === 'Escape') {
      cancel();
      ev.preventDefault();
    }
  }

  function onKeyUp(ev) {
    if (!f.active) return;
    if (ev.code === 'KeyF' || ev.code === 'Space') {
      f.holding = false;
      ui.btn?.classList.remove('holding');
    }
  }

  return {
    start, cancel, update, interact, onKeyDown, onKeyUp,
    get active() { return f.active; },
    get phase() { return f.phase; },
    get spot() { return f.spot; },
  };
}
