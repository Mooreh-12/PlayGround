// ---------------------------------------------------------------------------
// Kroniki Aetherii — modale: postać, ekwipunek, zadania, mapa, sklep, kuźnia,
// dialog NPC, panel administratora, menu i ekran śmierci
// ---------------------------------------------------------------------------
import {
  CLASSES, SKILLS, ITEMS, QUESTS, QUEST_ORDER, TITLES, ATTRS, RARITY_LABEL, RARITY_COLOR,
  TIME_PRESETS, WEATHER_PRESETS, KEYBINDS, ZONES, NPCS, MAX_LEVEL,
  getShopStock, shopSellPrice, itemAtkBonus, classWeapon, fmt,
} from '../data.js';
import {
  ATTR_KEYS, computeStats, itemDef, itemSlot, itemTypeLabel, slotLabel, countItem, addItem,
  removeItem, canEquip, equipInventoryIndex, unequipSlot, questStatus, questLockReason, questReady,
  objectiveProgress, acceptQuest, completeQuest, forgeCost, forgeAttempt, bestTitleName,
} from './state.js';
import { drawMapScene } from './mapview.js';
import { heightAt } from './terrain.js';
import { $, $$, esc, icon, refresh, itemIconHtml, toast, announce } from './dom.js';

const TITLES_ICON = TITLES;

export function createModals(game) {
  const layer = $('#modal-layer');
  let current = null;
  let currentOpts = null;
  let invSel = null;
  let forgeSel = null;
  let questSel = null;
  let shopTab = 'buy';
  let adminTab = 'world';
  let adminItem = 'hp_small';
  const adminState = { broadcast: '', gold: 100, xp: 200, level: 1, itemQty: 1, attrPoints: 3, tpZone: 'village' };
  let shopSelected = null;

  // =========================================================================
  // Szkielet modala
  // =========================================================================
  function shell({ winClass = '', iconName = 'scroll-text', title, sub = '', extra = '', body, locked = false }) {
    return `
      <div class="modal-backdrop" data-backdrop>
        <div class="modal-window ornate ${winClass}" role="document" tabindex="-1">
          ${locked ? '' : `<button class="modal-close" data-close aria-label="Zamknij">${icon('x')}</button>`}
          <header class="modal-head">
            <div class="mh-icon">${icon(iconName)}</div>
            <div class="mh-text"><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>
            ${extra ? `<div class="mh-extra">${extra}</div>` : ''}
          </header>
          <div class="modal-body">${body}</div>
        </div>
      </div>`;
  }

  function render(name, opts = {}) {
    current = name;
    currentOpts = opts;
    const fn = renderers[name];
    if (!fn) return;
    const html = fn(opts);
    if (!html) return;
    layer.innerHTML = html;
    layer.classList.remove('hidden');
    game.modalOpen = true;
    refresh(layer);
    bindCommon(opts);
    if (opts.after) opts.after(layer);
  }

  function bindCommon(opts) {
    layer.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => close()));
    const backdrop = layer.querySelector('[data-backdrop]');
    if (backdrop && !opts.locked) {
      backdrop.addEventListener('mousedown', (ev) => {
        if (ev.target === backdrop) close();
      });
    }
    const win = layer.querySelector('.modal-window');
    if (win) win.focus({ preventScroll: true });
  }

  function close(force = false) {
    if (!current) return;
    if (currentOpts?.locked && !force) return;
    current = null;
    currentOpts = null;
    layer.classList.add('hidden');
    layer.innerHTML = '';
    game.modalOpen = false;
    game.sound?.close?.();
    if (game.fishing?.active) game.fishing.cancel?.();
  }

  function refreshOpen() {
    if (!current) return;
    const opts = currentOpts || {};
    render(current, opts);
  }

  function isOpen(name) {
    return current === name;
  }

  // =========================================================================
  // Wspólne elementy przedmiotów
  // =========================================================================
  function rarityColor(def) {
    return RARITY_COLOR[def.rarity] || '#d8d4cb';
  }

  function itemName(item) {
    const d = itemDef(item);
    if (!d) return 'Nieznany przedmiot';
    return `${d.name}${item.plus ? ` +${item.plus}` : ''}`;
  }

  function itemStatsHtml(item) {
    const d = itemDef(item);
    if (!d) return '';
    const chips = [];
    const st = d.stats || {};
    if (st.atk) chips.push(`<span class="id-stat">Atak +${st.atk}</span>`);
    if (st.def) chips.push(`<span class="id-stat">Obrona +${st.def}</span>`);
    if (st.hp) chips.push(`<span class="id-stat">Zdrowie +${st.hp}</span>`);
    if (st.mp) chips.push(`<span class="id-stat blue">Mana +${st.mp}</span>`);
    if (st.crit) chips.push(`<span class="id-stat gold">Kryt +${Math.round(st.crit * 100)}%</span>`);
    if (d.slot === 'weapon' && item.plus) chips.push(`<span class="id-stat gold">Ulepszenie +${item.plus}: atak +${(item.plus * 2.2).toFixed(1)}</span>`);
    if (d.heal) chips.push(`<span class="id-stat">Leczy ${d.heal} HP</span>`);
    if (d.healPct) chips.push(`<span class="id-stat">Leczy ${Math.round(d.healPct * 100)}% HP</span>`);
    if (d.mana) chips.push(`<span class="id-stat blue">Mana +${d.mana}</span>`);
    if (d.manaPct) chips.push(`<span class="id-stat blue">Mana +${Math.round(d.manaPct * 100)}%</span>`);
    if (d.xp) chips.push(`<span class="id-stat gold">Doświadczenie wędkarskie +${d.xp}</span>`);
    return chips.join('');
  }

  function itemMeta(item) {
    const d = itemDef(item);
    if (!d) return '';
    const parts = [RARITY_LABEL[d.rarity] || d.rarity, itemTypeLabel(item)];
    if (d.lvl && d.lvl > 1) parts.push(`Wymaga poz. ${d.lvl}`);
    if (d.cls) parts.push(`Klasa: ${CLASSES[d.cls]?.name || d.cls}`);
    if (d.slot === 'weapon') parts.push(item.plus ? `Ulepszenie +${item.plus}` : 'Bez ulepszeń');
    return parts.join(' · ');
  }

  // =========================================================================
  // POSTAĆ
  // =========================================================================
  function renderCharacter() {
    const s = game.state;
    if (!s) return '';
    const c = CLASSES[s.cls];
    const stats = computeStats(s);
    const skills = SKILLS[s.cls] || [];
    const xpNeed = game.xpNeed || 1;
    const title = TITLES_ICON[s.activeTitle] || TITLES.nowicjusz;
    const attrRows = ATTR_KEYS.map((k) => {
      const a = ATTRS[k];
      return `<div class="attr-row">
        <span class="attr-ic" style="--ac:${a.color}">${icon(a.icon)}</span>
        <div class="attr-info"><strong>${a.name}</strong><span>${a.desc}</span></div>
        <span class="attr-val">${s.attrs[k] || 0}</span>
        <button class="attr-btn" data-attr="${k}" ${s.attrPoints <= 0 ? 'disabled' : ''} aria-label="Dodaj ${a.name}">${icon('plus')}</button>
      </div>`;
    }).join('');
    const skillRows = skills.map((sk) => {
      const locked = s.level < sk.unlock;
      return `<div class="skill-row ${locked ? 'locked' : ''}">
        <span class="skill-ic" style="--sc:${sk.color}">${icon(sk.icon)}</span>
        <div class="skill-body">
          <strong>${esc(sk.name)} ${locked ? `<em>Poziom ${sk.unlock}</em>` : (sk.unlock > 1 ? `<em>Poz. ${sk.unlock}</em>` : '')}</strong>
          <p>${esc(sk.desc || sk.short || '')}</p>
          <div class="skill-meta"><span>${sk.mp || 0} many</span><span>${sk.cd || 0} s</span><span>${esc(sk.short || '')}</span></div>
        </div>
      </div>`;
    }).join('');
    const equipmentList = ['weapon', 'armor', 'trinket'].map((slot) => {
      const it = s.equipment[slot];
      if (!it) return '';
      const d = itemDef(it);
      return `<div class="sum-item">${icon(d?.icon || 'package')}<span>${esc(slotLabel(slot))}: <b>${esc(itemName(it))}</b></span></div>`;
    }).join('');

    const body = `
      <div class="char-banner" style="--cls:${c.color}">
        <div class="char-big-emblem">${icon(c.icon)}</div>
        <div class="char-banner-main">
          <h3>${esc(s.nick)} <small>${esc(title)}</small></h3>
          <p>${esc(c.name)} · ${esc(c.role)} · Poziom ${s.level}${s.level >= MAX_LEVEL ? ' (maks.)' : ''}</p>
          <div class="bar xp thin" style="max-width:420px"><i style="width:${Math.min(100, (s.xp / xpNeed) * 100).toFixed(1)}%"></i><span>${fmt(s.xp)} / ${fmt(xpNeed)} PD</span></div>
        </div>
      </div>
      <div class="stat-grid">
        <div class="stat-card"><span class="st-ic">${icon('heart')}</span><div class="st-body"><span>Zdrowie</span><strong>${fmt(s.hp)} / ${fmt(stats.maxHp)}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${icon('sparkles')}</span><div class="st-body"><span>Mana</span><strong>${fmt(s.mp)} / ${fmt(stats.maxMp)}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${icon('swords')}</span><div class="st-body"><span>Atak</span><strong>${stats.atk}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${icon('shield')}</span><div class="st-body"><span>Obrona</span><strong>${stats.def}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${icon('target')}</span><div class="st-body"><span>Krytyk</span><strong>${(stats.crit * 100).toFixed(1)}%</strong></div></div>
        <div class="stat-card"><span class="st-ic">${icon('coins')}</span><div class="st-body"><span>Złoto</span><strong>${fmt(s.gold)}</strong></div></div>
        <div class="stat-card"><span class="st-ic">${icon('crosshair')}</span><div class="st-body"><span>Zasięg</span><strong>${stats.range.toFixed(1)} m</strong></div></div>
        <div class="stat-card"><span class="st-ic">${icon('activity')}</span><div class="st-body"><span>Prędkość</span><strong>${stats.speed.toFixed(1)}</strong></div></div>
      </div>
      <div class="divider"></div>
      <div class="char-cols">
        <div>
          <div class="section-title">Atrybuty</div>
          <div class="attr-head"><span class="note-line">Rozdaj punkty zdobywane z poziomów.</span><span class="attr-points ${s.attrPoints <= 0 ? 'none' : ''}">${s.attrPoints} pkt</span></div>
          ${attrRows}
          <div class="divider"></div>
          <div class="section-title">Ekwipunek bohatera</div>
          ${equipmentList || '<p class="note-line">Brak założonych przedmiotów.</p>'}
          <p class="note-line" style="margin-top:8px">Tytuł: <b style="color:var(--gold-bright)">${esc(bestTitleName(s, TITLES_ICON))}</b><br>Wędkarstwo: poziom ${game.fishLevel} (${fmt(s.fishing?.caught || 0)} złowionych ryb)</p>
        </div>
        <div>
          <div class="section-title">Umiejętności klasy</div>
          ${skillRows}
        </div>
      </div>`;

    return shell({
      winClass: 'win-character', iconName: 'user-round', title: 'Postać',
      sub: `${c.name} · poziom ${s.level}`,
      extra: `<span class="chip">${icon('coins')} ${fmt(s.gold)}</span>`,
      body,
    });
  }

  function bindCharacter() {
    layer.querySelectorAll('[data-attr]').forEach((btn) => btn.addEventListener('click', () => {
      const s = game.state;
      if (!s || s.attrPoints <= 0) return;
      const k = btn.dataset.attr;
      if (!ATTR_KEYS.includes(k)) return;
      s.attrPoints -= 1;
      s.attrs[k] = (s.attrs[k] || 0) + 1;
      game.onStatsChanged?.();
      refreshOpen();
    }));
  }

  // =========================================================================
  // EKWIPUNEK
  // =========================================================================
  function renderInventory() {
    const s = game.state;
    if (!s) return '';
    if (!invSel) {
      invSel = s.inventory.length ? { type: 'inv', index: 0 } : (s.equipment.weapon ? { type: 'slot', slot: 'weapon' } : null);
    }
    const slots = ['weapon', 'armor', 'trinket'].map((slot) => {
      const it = s.equipment[slot];
      const d = itemDef(it);
      const selected = invSel?.type === 'slot' && invSel.slot === slot;
      if (!it) {
        return `<button class="equip-slot empty ${selected ? 'selected' : ''}" data-slot="${slot}">
          <span class="eq-empty-ic">${icon(slot === 'weapon' ? 'sword' : slot === 'armor' ? 'shirt' : 'gem')}</span>
          <span class="eq-body"><span class="eq-slot">${slotLabel(slot)}</span><span class="eq-name">Puste miejsce</span></span>
        </button>`;
      }
      return `<button class="equip-slot ${selected ? 'selected' : ''}" data-slot="${slot}">
        ${itemIconHtml(it, 'sm')}
        <span class="eq-body"><span class="eq-slot">${slotLabel(slot)}</span><span class="eq-name" style="color:${rarityColor(d)}">${esc(itemName(it))}</span></span>
      </button>`;
    }).join('');

    let cells = '';
    for (let i = 0; i < 30; i++) {
      const it = s.inventory[i];
      if (!it) {
        cells += `<div class="inv-cell empty"></div>`;
        continue;
      }
      const d = itemDef(it) || {};
      const sel = invSel?.type === 'inv' && invSel.index === i;
      cells += `<button class="inv-cell rarity-${d.rarity || 'common'} ${sel ? 'selected' : ''}" data-inv="${i}" title="${esc(itemName(it))}">
        ${itemIconHtml(it)}
        ${it.plus ? `<span class="ic-plus">+${it.plus}</span>` : ''}
        ${(it.qty || 1) > 1 ? `<span class="ic-qty">${fmt(it.qty)}</span>` : ''}
      </button>`;
    }

    // szczegóły
    let detailHtml = `<p class="empty-note">Wybierz przedmiot, aby zobaczyć szczegóły.</p>`;
    let selectedItem = null;
    let selectedFrom = null;
    if (invSel?.type === 'inv') {
      selectedItem = s.inventory[invSel.index];
      selectedFrom = 'inv';
      if (!selectedItem) invSel = null;
    } else if (invSel?.type === 'slot') {
      selectedItem = s.equipment[invSel.slot];
      selectedFrom = 'slot';
      if (!selectedItem) invSel = null;
    }
    if (selectedItem) {
      const d = itemDef(selectedItem);
      if (d) {
        const actions = [];
        if (selectedFrom === 'inv') {
          if (itemSlot(selectedItem)) {
            const chk = canEquip(s, selectedItem);
            actions.push(`<button class="btn gold small" data-action="equip" ${chk.ok ? '' : 'disabled'}>${icon('shirt')} Załóż</button>`);
            if (!chk.ok) actions.push(`<span class="id-hint">${esc(chk.reason)}</span>`);
          } else if (d.type === 'consumable') {
            actions.push(`<button class="btn green small" data-action="use">${icon('flask-conical')} Użyj</button>`);
          }
          actions.push(`<button class="btn ghost small" data-action="drop-one">${icon('trash-2')} Wyrzuć 1</button>`);
        } else if (selectedFrom === 'slot') {
          actions.push(`<button class="btn ghost small" data-action="unequip">${icon('arrow-down')} Zdejmij</button>`);
        }
        let compare = '';
        if (selectedFrom === 'inv' && d.slot) {
          const cur = s.equipment[d.slot];
          if (cur && cur.id !== selectedItem.id) {
            const cd = itemDef(cur);
            compare = `<div class="id-comparing">Obecnie założone: ${esc(itemName(cur))}${cd?.stats?.atk ? ` (atak +${cd.stats.atk})` : ''}</div>`;
          }
        }
        detailHtml = `<div class="item-detail">
          <div class="id-head">
            ${itemIconHtml(selectedItem, 'lg')}
            <div class="id-title">
              <h3 style="color:${rarityColor(d)}">${esc(itemName(selectedItem))}</h3>
              <div class="id-meta">${esc(itemMeta(selectedItem))}</div>
            </div>
          </div>
          <div class="id-desc">${esc(d.desc || '')}</div>
          <div class="id-stats">${itemStatsHtml(selectedItem)}${d.sell ? `<span class="id-stat gold">Wartość sprzedaży: ${fmt(shopSellPrice(selectedItem))} zł</span>` : ''}</div>
          <div class="id-actions">${actions.join('')}</div>
          ${compare}
          ${selectedFrom === 'inv' && itemSlot(selectedItem) ? '<div class="id-hint">Kliknij dwukrotnie przedmiot, aby szybko założyć lub użyć.</div>' : ''}
        </div>`;
      }
    }

    const body = `
      <div class="inv-layout">
        <div>
          <div class="section-title">Założone</div>
          ${slots}
          <div class="inv-gold-row"><span>${icon('coins')} Sakiewka</span><strong style="color:#ffe08a">${fmt(s.gold)} zł</strong></div>
        </div>
        <div class="inv-main">
          <div class="section-title">Plecak <span style="color:var(--muted);font-family:var(--font-body);font-size:10.5px;letter-spacing:0">${s.inventory.length}/30</span></div>
          <div class="inv-grid">${cells}</div>
          ${detailHtml}
        </div>
      </div>`;
    return shell({
      winClass: 'win-inventory', iconName: 'backpack', title: 'Ekwipunek', sub: 'Przedmioty, uzbrojenie i zapasy',
      extra: `<span class="chip">${icon('coins')} ${fmt(s.gold)}</span>`,
      body,
    });
  }

  function bindInventory() {
    layer.querySelectorAll('[data-inv]').forEach((el) => {
      el.addEventListener('click', () => {
        invSel = { type: 'inv', index: Number(el.dataset.inv) };
        refreshOpen();
      });
      el.addEventListener('dblclick', () => {
        const s = game.state;
        const it = s?.inventory[Number(el.dataset.inv)];
        if (!it) return;
        if (itemSlot(it)) tryEquip(Number(el.dataset.inv));
        else if (itemDef(it)?.type === 'consumable') tryUse(Number(el.dataset.inv));
      });
    });
    layer.querySelectorAll('[data-slot]').forEach((el) => {
      el.addEventListener('click', () => {
        invSel = { type: 'slot', slot: el.dataset.slot };
        refreshOpen();
      });
    });
    layer.querySelector('[data-action="equip"]')?.addEventListener('click', () => {
      if (invSel?.type === 'inv') tryEquip(invSel.index);
    });
    layer.querySelector('[data-action="use"]')?.addEventListener('click', () => {
      if (invSel?.type === 'inv') tryUse(invSel.index);
    });
    layer.querySelector('[data-action="unequip"]')?.addEventListener('click', () => {
      if (invSel?.type !== 'slot') return;
      const res = unequipSlot(game.state, invSel.slot);
      if (!res.ok) { toast({ title: 'Nie można zdjąć', sub: res.reason, type: 'error', icon: 'circle-alert' }); return; }
      game.onEquipmentChanged?.();
      invSel = { type: 'inv', index: game.state.inventory.length - 1 };
      refreshOpen();
    });
    layer.querySelector('[data-action="drop-one"]')?.addEventListener('click', () => {
      if (invSel?.type !== 'inv') return;
      const s = game.state;
      const it = s.inventory[invSel.index];
      if (!it) return;
      if ((it.qty || 1) > 1) it.qty -= 1;
      else s.inventory.splice(invSel.index, 1);
      invSel = s.inventory.length ? { type: 'inv', index: Math.min(invSel.index, s.inventory.length - 1) } : null;
      game.onEquipmentChanged?.();
      refreshOpen();
    });
  }

  function tryEquip(index) {
    const s = game.state;
    const res = equipInventoryIndex(s, index);
    if (!res.ok) {
      toast({ title: 'Nie możesz założyć', sub: res.reason, type: 'error', icon: 'circle-alert' });
      game.sound?.error?.();
      return;
    }
    const d = itemDef(res.newItem);
    toast({ title: 'Założono przedmiot', sub: d?.name || '', type: 'success', icon: 'shirt' });
    game.sound?.loot?.();
    invSel = { type: 'slot', slot: res.slot };
    game.onEquipmentChanged?.();
    refreshOpen();
  }

  function tryUse(index) {
    const s = game.state;
    const it = s.inventory[index];
    if (!it) return;
    const ok = game.useItem?.(it.id, index);
    if (ok) {
      if (invSel?.type === 'inv' && !s.inventory[invSel.index]) {
        invSel = s.inventory.length ? { type: 'inv', index: Math.min(invSel.index, s.inventory.length - 1) } : null;
      }
      refreshOpen();
    }
  }

  // =========================================================================
  // ZADANIA
  // =========================================================================
  function rewardsHtml(q) {
    const r = q.rewards || {};
    const out = [];
    if (r.xp) out.push(`<span class="reward-chip xp">${icon('sparkles')} ${fmt(r.xp)} PD</span>`);
    if (r.gold) out.push(`<span class="reward-chip gold">${icon('coins')} ${fmt(r.gold)} zł</span>`);
    for (const it of r.items || []) {
      const id = it.classWeapon ? classWeapon(it.id, game.state.cls) : it.id;
      const d = ITEMS[id];
      out.push(`<span class="reward-chip">${itemIconHtml(id, 'sm')} ${esc(d?.name || id)}${it.qty > 1 ? ` ×${it.qty}` : ''}</span>`);
    }
    if (r.title) out.push(`<span class="reward-chip title">${icon('crown')} ${esc(TITLES[r.title] || r.title)}</span>`);
    return out.join('');
  }

  function renderQuests() {
    const s = game.state;
    if (!s) return '';
    if (!questSel || !QUESTS[questSel]) {
      questSel = QUEST_ORDER.find((id) => s.quests[id]?.status === 'active' || questStatus(s, id) === 'available' || questStatus(s, id) === 'ready') || QUEST_ORDER[0];
    }
    const groups = { active: [], available: [], locked: [], done: [] };
    for (const id of QUEST_ORDER) {
      const st = questStatus(s, id);
      if (st === 'ready') groups.active.push(id);
      else if (st === 'active') groups.active.push(id);
      else if (st === 'available') groups.available.push(id);
      else if (st === 'done') groups.done.push(id);
      else groups.locked.push(id);
    }
    const labels = { active: 'W toku', available: 'Dostępne', locked: 'Zablokowane', done: 'Ukończone' };
    const listHtml = ['active', 'available', 'locked', 'done'].map((g) => {
      if (!groups[g].length) return '';
      const items = groups[g].map((id) => {
        const q = QUESTS[id];
        const st = questStatus(s, id);
        const ready = questReady(s, id);
        const badge = st === 'ready' || ready ? '<span class="qi-badge ready">Gotowe</span>'
          : st === 'active' ? '<span class="qi-badge active">W toku</span>'
          : st === 'available' ? '<span class="qi-badge avail">Nowe</span>'
          : st === 'done' ? '<span class="qi-badge done">Ukończone</span>'
          : '<span class="qi-badge locked">Zablokowane</span>';
        return `<button class="quest-item ${questSel === id ? 'active' : ''} ${st === 'done' ? 'done' : ''}" data-quest="${id}">
          <div class="qi-title">${badge}<span>${esc(q.title)}</span></div>
          <div class="qi-meta"><span>${q.category === 'main' ? 'Zadanie główne' : 'Zadanie poboczne'}</span><span>·</span><span>Poz. ${q.level}</span></div>
        </button>`;
      }).join('');
      return `<div class="quest-group-title">${labels[g]}</div>${items}`;
    }).join('');

    const q = QUESTS[questSel];
    const st = questStatus(s, questSel);
    let detailBody = '';
    if (q) {
      const objRows = q.objectives.map((o, i) => {
        const cur = objectiveProgress(s, q, o, i);
        const done = cur >= o.count;
        return `<div class="quest-obj-row ${done ? 'done' : ''}"><span class="qo-check">${icon(done ? 'check' : 'circle-dot')}</span><span>${esc(o.label)}</span><b>${cur} / ${o.count}</b></div>`;
      }).join('');
      const story = st === 'active' || st === 'ready' ? (questReady(s, questSel) ? q.storyDone : q.storyProgress) : st === 'done' ? q.storyDone : q.storyStart;
      const giver = NPCS.find((n) => n.id === q.giver);
      detailBody = `
        <div class="quest-detail">
          <h3>${esc(q.title)}</h3>
          <div class="qd-sub"><span class="chip ${q.category === 'main' ? '' : 'blue'}">${q.category === 'main' ? 'Główny' : 'Poboczny'}</span><span>Poz. ${q.level}</span><span>·</span><span>Zleceniodawca: ${esc(giver?.name || q.giver)}</span></div>
          <div class="quest-story">${esc(st === 'locked' ? q.summary : story)}</div>
          <div class="section-title">Cele</div>
          ${objRows}
          <div class="section-title" style="margin-top:12px">Nagrody</div>
          <div class="reward-row">${rewardsHtml(q)}</div>
          ${st === 'locked' ? `<div class="qd-hint">${icon('lock')} ${esc(questLockReason(s, questSel))}</div>` : ''}
          ${st === 'active' && !questReady(s, questSel) ? `<div class="qd-hint">${icon('info')} ${esc(q.hint || '')}</div>` : ''}
          ${questReady(s, questSel) ? `<div class="qd-hint">${icon('check')} Wszystkie cele ukończone — wróć do ${esc(giver?.name || 'zleceniodawcy')} i oddaj zadanie.</div>` : ''}
          ${st === 'done' ? `<div class="qd-hint">${icon('circle-check')} Zadanie zostało ukończone.</div>` : ''}
        </div>`;
    }
    const body = `<div class="quests-layout">
      <div class="quest-side">${listHtml}</div>
      <div>${detailBody || '<p class="empty-note">Brak wybranego zadania.</p>'}</div>
    </div>`;
    return shell({
      winClass: 'win-quests', iconName: 'scroll-text', title: 'Kronika zadań', sub: 'Twoja opowieść w Aetherii',
      extra: `<span class="chip">${icon('check')} ${s.stats?.questsDone || 0} ukończonych</span>`,
      body,
    });
  }

  function bindQuests() {
    layer.querySelectorAll('[data-quest]').forEach((el) => el.addEventListener('click', () => {
      questSel = el.dataset.quest;
      refreshOpen();
    }));
  }

  // =========================================================================
  // MAPA ŚWIATA
  // =========================================================================
  function renderMap() {
    const s = game.state;
    if (!s) return '';
    const zones = ZONES.map((z) => `<div class="zone-card" style="--zc:${z.color}"><strong><i></i>${esc(z.name)}</strong><span>${esc(z.sub)} — ${esc(z.desc)}</span><em>${esc(z.rec)}</em></div>`).join('');
    const body = `<div class="map-layout">
      <div>
        <div class="map-canvas-wrap"><canvas id="big-map-canvas"></canvas></div>
        <div class="map-legend">
          <div class="legend-row"><span class="legend-dot" style="color:#ffd36e;background:#ffd36e"></span> Twoja postać</div>
          <div class="legend-row"><span class="legend-dot" style="color:#ff6f5e;background:#ff6f5e"></span> Przeciwnicy i bossy</div>
          <div class="legend-row"><span class="legend-dot" style="color:#a9f08e;background:#a9f08e"></span> Zioła księżycowe</div>
          <div class="legend-row"><span class="legend-dot" style="color:#8ad8ff;background:#8ad8ff"></span> Łowiska</div>
          <div class="legend-row"><span class="legend-dot" style="color:#74c7ff;background:#74c7ff"></span> Gracze online</div>
          <div class="legend-row"><span class="legend-dot" style="color:#e8c170;background:#e8c170"></span> NPC i osady</div>
        </div>
      </div>
      <div class="map-side">
        <div class="section-title">Strefy świata</div>
        ${zones}
      </div>
    </div>`;
    return shell({
      winClass: 'win-map', iconName: 'map', title: 'Mapa świata', sub: 'Aetheria — otwarty świat bez wczytywania ekranów',
      extra: `<span class="chip">${icon('compass')} Pozycja: ${Math.round(game.player?.x || 0)}, ${Math.round(game.player?.z || 0)}</span>`,
      body,
      after: () => {
        const canvas = $('#big-map-canvas');
        if (!canvas || !game.mapCanvas) return;
        canvas.width = 1000;
        canvas.height = Math.round(1000 * (200 / 244));
        const ctx = canvas.getContext('2d');
        const view = { mode: 'big', w: canvas.width, h: canvas.height };
        const data = game.ui.getMapData();
        data.zones = ZONES;
        try { drawMapScene(ctx, game.mapCanvas, view, data); } catch (err) { console.warn('map draw', err); }
      },
    });
  }

  // =========================================================================
  // SKLEP
  // =========================================================================
  function renderShop() {
    const s = game.state;
    if (!s) return '';
    const tabs = `<div class="shop-tabs">
      <button class="shop-tab ${shopTab === 'buy' ? 'active' : ''}" data-shop-tab="buy">${icon('store')} Kup</button>
      <button class="shop-tab ${shopTab === 'sell' ? 'active' : ''}" data-shop-tab="sell">${icon('coins')} Sprzedaj</button>
    </div>`;
    let content = '';
    if (shopTab === 'buy') {
      const stock = getShopStock(s.cls, s.level);
      content = `<div class="shop-grid">${stock.map((entry) => {
        const d = ITEMS[entry.id];
        if (!d) return '';
        const locked = entry.minLevel && s.level < entry.minLevel;
        const can = s.gold >= entry.price && !locked;
        const stats = itemStatsHtml({ id: entry.id, plus: 0 });
        return `<div class="shop-row ${can ? '' : 'cant'}">
          ${itemIconHtml(entry.id, 'sm')}
          <div class="sr-body">
            <div class="sr-name" style="color:${rarityColor(d)}">${esc(d.name)}</div>
            <div class="sr-meta">${esc(RARITY_LABEL[d.rarity] || '')}${locked ? ` <span class="sr-req">${icon('lock')} Poz. ${entry.minLevel}</span>` : ''}</div>
            ${d.type === 'consumable' || d.type === 'fish' ? `<div class="sr-meta">${esc(d.desc || '')}</div>` : (stats ? `<div class="sr-meta">${stats}</div>` : '')}
          </div>
          <div class="sr-side">
            <span class="price-tag">${icon('coins')} ${fmt(entry.price)}</span>
            <button class="btn ${can ? 'gold' : 'ghost'} small" data-buy="${entry.id}" data-price="${entry.price}" ${can ? '' : 'disabled'}>Kup</button>
          </div>
        </div>`;
      }).join('')}</div>
      <div class="shop-note">${icon('info')} Kupiec Borak skupuje też zdobyte przedmioty w zakładce „Sprzedaj”.</div>`;
    } else {
      const rows = [];
      s.inventory.forEach((it, index) => {
        const d = ITEMS[it.id];
        if (!d) return;
        const price = shopSellPrice(it);
        rows.push(`<div class="shop-row">
          ${itemIconHtml(it, 'sm')}
          <div class="sr-body">
            <div class="sr-name" style="color:${rarityColor(d)}">${esc(itemName(it))}</div>
            <div class="sr-meta">${esc(RARITY_LABEL[d.rarity] || '')} · ${esc(itemTypeLabel(it))} · szt. ${fmt(it.qty || 1)}</div>
          </div>
          <div class="sr-side">
            <span class="price-tag">${icon('coins')} ${fmt(price)}</span>
            <button class="btn ghost small" data-sell="${index}">Sprzedaj 1</button>
          </div>
        </div>`);
      });
      content = rows.length ? `<div class="shop-grid">${rows.join('')}</div>` : '<p class="empty-note">Plecak jest pusty — nie ma czego sprzedać.</p>';
    }
    const body = `${tabs}${content}`;
    return shell({
      winClass: 'win-shop', iconName: 'store', title: 'Kupiec Borak', sub: 'Handel, mikstury i ekwipunek',
      extra: `<span class="chip">${icon('coins')} ${fmt(s.gold)} zł</span>`,
      body,
    });
  }

  function bindShop() {
    layer.querySelectorAll('[data-shop-tab]').forEach((el) => el.addEventListener('click', () => {
      shopTab = el.dataset.shopTab;
      refreshOpen();
    }));
    layer.querySelectorAll('[data-buy]').forEach((el) => el.addEventListener('click', () => {
      game.buyItem?.(el.dataset.buy, Number(el.dataset.price));
      refreshOpen();
    }));
    layer.querySelectorAll('[data-sell]').forEach((el) => el.addEventListener('click', () => {
      game.sellItem?.(Number(el.dataset.sell));
      refreshOpen();
    }));
  }

  // =========================================================================
  // KUŹNIA
  // =========================================================================
  function forgeItems() {
    const s = game.state;
    const list = [];
    if (s.equipment.weapon) list.push({ key: 'eq', item: s.equipment.weapon, equipped: true });
    s.inventory.forEach((it, i) => {
      const d = itemDef(it);
      if (d?.slot === 'weapon') list.push({ key: `i${i}`, item: it, equipped: false, index: i });
    });
    return list;
  }

  function renderForge() {
    const s = game.state;
    if (!s) return '';
    const weapons = forgeItems();
    if (!forgeSel || !weapons.find((w) => w.key === forgeSel)) forgeSel = weapons[0]?.key || null;
    const sel = weapons.find((w) => w.key === forgeSel);
    const listHtml = weapons.map(({ key, item, equipped }) => {
      const d = itemDef(item);
      return `<button class="forge-item ${key === forgeSel ? 'active' : ''}" data-forge-item="${key}">
        ${itemIconHtml(item, 'sm')}
        <div class="fi-body">
          <div class="fi-name" style="color:${rarityColor(d)}">${esc(itemName(item))}</div>
          <div class="fi-sub">${equipped ? 'Założona broń' : 'W plecaku'} · ${esc(CLASSES[d.cls]?.name || '')}</div>
        </div>
      </button>`;
    }).join('');
    let detail = '<p class="empty-note">Nie masz żadnej broni do ulepszenia.</p>';
    if (sel) {
      const it = sel.item;
      const d = itemDef(it);
      const plus = it.plus || 0;
      const cost = forgeCost(plus);
      const maxed = plus >= 10;
      const shards = countItem(s, 'metin_shard');
      const canGold = s.gold >= cost.gold;
      const canShards = shards >= cost.shards;
      const canForge = !maxed && canGold && canShards;
      detail = `
        <h3>${esc(d.name)}${plus ? ` <span style="color:var(--gold-bright)">+${plus}</span>` : ''}</h3>
        <div class="forge-plus-row">
          <div class="forge-plus-box"><span>Obecnie</span><strong>+${plus}</strong><small>Atak +${((d.stats?.atk || 0) + itemAtkBonus(it)).toFixed(1)}</small></div>
          <span class="forge-arrow">${icon('chevrons-right')}</span>
          <div class="forge-plus-box"><span>Po ulepszeniu</span><strong>+${Math.min(10, plus + 1)}</strong><small>Atak +${((d.stats?.atk || 0) + itemAtkBonus({ plus: Math.min(10, plus + 1) })).toFixed(1)}</small></div>
        </div>
        <div class="forge-meter">
          <div class="forge-meter-row"><span>Szanse powodzenia</span><b>${Math.round(cost.chance * 100)}%</b></div>
          <div class="forge-meter-bar"><i style="width:${Math.round(cost.chance * 100)}%"></i></div>
        </div>
        <div class="forge-costs">
          <span class="forge-cost ${canGold ? '' : 'lack'}">${icon('coins')} ${fmt(cost.gold)} zł</span>
          <span class="forge-cost ${canShards ? '' : 'lack'}">${icon('gem')} ${cost.shards} × odłamek Metinu (masz ${shards})</span>
        </div>
        ${maxed ? `<p class="forge-flavor">Broń osiągnęła maksymalną moc (+10). Kowal nie jest w stanie uczynić jej potężniejszą.</p>` : `<button class="btn gold" data-forge ${canForge ? '' : 'disabled'}>${icon('hammer')} Wykuj ulepszenie</button>`}
        <div class="forge-mini-stats">
          <div><span>Atak</span><strong>+${((d.stats?.atk || 0) + itemAtkBonus(it)).toFixed(1)}</strong></div>
          <div><span>Poz. ulepszeń</span><strong>${plus} / 10</strong></div>
          <div><span>Klasa</span><strong>${esc(CLASSES[d.cls]?.name || '—')}</strong></div>
        </div>
        <p class="forge-flavor">„Stal pamięta każdy cios. Dobry kowal sprawia, że pamięta tylko te najmocniejsze.”</p>`;
    }
    const body = `<div class="forge-layout">
      <div><div class="section-title">Broń w posiadaniu</div>${listHtml || '<p class="empty-note">Brak broni.</p>'}</div>
      <div class="forge-detail">${detail}</div>
    </div>`;
    return shell({
      winClass: 'win-forge', iconName: 'anvil', title: 'Kuźnia Grunwalda', sub: 'Ulepszanie broni odłamkami Metinu',
      extra: `<span class="chip">${icon('coins')} ${fmt(s.gold)} zł</span><span class="chip purple">${icon('gem')} ${countItem(s, 'metin_shard')} odłamków</span>`,
      body,
    });
  }

  function bindForge() {
    layer.querySelectorAll('[data-forge-item]').forEach((el) => el.addEventListener('click', () => {
      forgeSel = el.dataset.forgeItem;
      refreshOpen();
    }));
    layer.querySelector('[data-forge]')?.addEventListener('click', () => {
      const sel = forgeItems().find((w) => w.key === forgeSel);
      if (!sel) return;
      const res = forgeAttempt(game.state, sel.item);
      if (!res.ok) {
        toast({ title: 'Kucie nieudane', sub: res.reason, type: 'error', icon: 'circle-alert' });
        game.sound?.error?.();
        return;
      }
      if (res.success) {
        toast({ title: `Ulepszono broń do +${res.plus}`, sub: `${itemDef(sel.item)?.name || ''} lśni nową mocą!`, type: 'success', icon: 'hammer' });
        game.sound?.levelUp?.();
        game.onForgeSuccess?.();
      } else {
        toast({ title: 'Kucie nie powiodło się', sub: 'Odłamki i złoto przepadły. Spróbuj ponownie.', type: 'error', icon: 'triangle-alert' });
        game.sound?.error?.();
      }
      game.onEquipmentChanged?.();
      refreshOpen();
    });
  }

  // =========================================================================
  // DIALOG NPC
  // =========================================================================
  function renderDialogue(opts) {
    const s = game.state;
    const npc = NPCS.find((n) => n.id === opts.npcId);
    if (!s || !npc) return '';
    const questsHtml = (npc.quests || []).map((qid) => {
      const q = QUESTS[qid];
      if (!q) return '';
      const st = questStatus(s, qid);
      if (st === 'locked' || st === 'done') return '';
      const ready = questReady(s, qid);
      const objs = q.objectives.map((o, i) => {
        const cur = objectiveProgress(s, q, o, i);
        const done = cur >= o.count;
        return `<div class="dq-obj ${done ? 'done' : ''}"><span>${icon(done ? 'check' : 'circle-dot')}</span><span>${esc(o.label)}</span><b>${cur}/${o.count}</b></div>`;
      }).join('');
      if (st === 'available') {
        return `<div class="dlg-quest avail">
          <div class="dq-head"><span class="qi-badge avail">Nowe zadanie</span><strong>${esc(q.title)}</strong><span class="dq-level">Poz. ${q.level}</span></div>
          <div class="dq-story">${esc(q.storyStart)}</div>
          <div class="dq-objs">${objs}</div>
          <div class="dq-rewards"><span>Nagrody</span>${rewardsHtml(q)}</div>
          <div class="dq-actions"><button class="btn gold small" data-dlg-accept="${qid}">${icon('scroll-text')} Przyjmij zadanie</button></div>
        </div>`;
      }
      if (st === 'active' || st === 'ready') {
        return `<div class="dlg-quest ${ready ? 'ready' : 'active'}">
          <div class="dq-head"><span class="qi-badge ${ready ? 'ready' : 'active'}">${ready ? 'Gotowe' : 'W toku'}</span><strong>${esc(q.title)}</strong><span class="dq-level">Poz. ${q.level}</span></div>
          <div class="dq-story">${esc(ready ? q.storyDone : q.storyProgress)}</div>
          <div class="dq-objs">${objs}</div>
          <div class="dq-rewards"><span>Nagrody</span>${rewardsHtml(q)}</div>
          <div class="dq-actions">
            ${ready ? `<button class="btn green small" data-dlg-complete="${qid}">${icon('circle-check')} Oddaj zadanie</button>` : `<span class="dq-reason">${icon('info')} ${esc(q.hint || '')}</span>`}
          </div>
        </div>`;
      }
      return '';
    }).join('');
    const services = [];
    if (npc.shop) services.push(`<button class="btn gold small" data-dlg-service="shop">${icon('store')} Otwórz sklep</button>`);
    if (npc.smith) services.push(`<button class="btn gold small" data-dlg-service="forge">${icon('anvil')} Kuźnia — ulepszanie broni</button>`);
    if (npc.fishing) services.push(`<button class="btn ghost small" data-dlg-service="fish">${icon('fishing-rod')} Jak łowić ryby?</button>`);
    const body = `
      <div class="dlg-top">
        <div class="dlg-portrait" style="--npc:${npc.color}">${icon(npc.model === 'merchant' ? 'store' : npc.model === 'smith' ? 'anvil' : npc.model === 'fisher' ? 'fish' : npc.model === 'elder' ? 'book-open' : 'scroll')}</div>
        <div><div class="dlg-name">${esc(npc.name)}</div><div class="dlg-title">${esc(npc.title)}</div></div>
      </div>
      <div class="dlg-greeting" style="--npc:${npc.color}">${esc(npc.greeting)}</div>
      ${services.length ? `<div class="dlg-services">${services.join('')}</div>` : ''}
      <div class="section-title">Zadania</div>
      ${questsHtml || '<p class="note-line">Na razie nie mam dla ciebie nowych zleceń. Wróć, gdy będziesz silniejszy.</p>'}
      <div class="dlg-foot"><button class="btn ghost small" data-close>${icon('x')} Zakończ rozmowę</button></div>`;
    return shell({
      winClass: 'win-dialogue', iconName: 'message-square', title: 'Rozmowa', sub: npc.title, body,
    });
  }

  function bindDialogue() {
    layer.querySelectorAll('[data-dlg-accept]').forEach((el) => el.addEventListener('click', () => {
      const id = el.dataset.dlgAccept;
      if (acceptQuest(game.state, id)) {
        game.sound?.quest?.();
        toast({ title: 'Przyjęto zadanie', sub: QUESTS[id]?.title || '', type: 'success', icon: 'scroll-text' });
        game.onQuestChanged?.();
        refreshOpen();
      }
    }));
    layer.querySelectorAll('[data-dlg-complete]').forEach((el) => el.addEventListener('click', () => {
      const id = el.dataset.dlgComplete;
      const res = game.completeQuest?.(id);
      if (res) refreshOpen();
    }));
    layer.querySelectorAll('[data-dlg-service]').forEach((el) => el.addEventListener('click', () => {
      const svc = el.dataset.dlgService;
      if (svc === 'shop') render('shop', {});
      else if (svc === 'forge') render('forge', {});
      else if (svc === 'fish') {
        toast({ title: 'Łowienie ryb', sub: 'Podejdź do błyszczącego łowiska na jeziorze lub pomoście i naciśnij F.', type: 'info', icon: 'fish', duration: 5200 });
      }
    }));
  }

  // =========================================================================
  // PANEL ADMINISTRATORA (tylko Kuba)
  // =========================================================================
  function adminLogEntries() {
    return game.adminLogEntries || [];
  }

  function renderAdmin(opts) {
    const s = game.state;
    if (!s || s.nick !== 'Kuba') {
      toast({ title: 'Brak uprawnień', sub: 'Panel administratora jest dostępny tylko dla nicku Kuba.', type: 'error', icon: 'lock' });
      return '';
    }
    const ws = game.worldSettings;
    const tabs = [
      ['world', 'Świat', 'compass'],
      ['player', 'Postać', 'user-cog'],
      ['players', 'Gracze', 'users'],
      ['logs', 'Dziennik', 'scroll'],
    ].map(([id, label, ic]) => `<button class="admin-tab ${adminTab === id ? 'active' : ''}" data-admin-tab="${id}">${icon(ic)} ${label}</button>`).join('');

    let content = '';
    if (adminTab === 'world') {
      const timeBtns = Object.entries(TIME_PRESETS).map(([k, v]) => `<button class="preset-btn ${ws.time === k ? 'active' : ''}" data-weather-time="${k}">${icon(v.icon)} ${esc(v.label)}</button>`).join('');
      const weatherBtns = Object.entries(WEATHER_PRESETS).map(([k, v]) => `<button class="preset-btn ${ws.weather === k ? 'active' : ''}" data-world-weather="${k}">${icon(v.icon)} ${esc(v.label)}</button>`).join('');
      const slider = (key, label, min, max, step) => `<div class="admin-row">
        <label>${label}</label>
        <input type="range" min="${min}" max="${max}" step="${step}" value="${ws[key]}" data-world-slider="${key}">
        <span class="val" data-world-val="${key}">×${Number(ws[key]).toFixed(step < 1 ? 1 : 0)}</span>
      </div>`;
      content = `<div class="admin-grid">
        <div class="admin-card">
          <h3>${icon('gauge')} Mnożniki świata</h3>
          ${slider('xpMult', 'Doświadczenie (PD)', 0.5, 10, 0.5)}
          ${slider('goldMult', 'Złoto', 0.5, 10, 0.5)}
          ${slider('dropMult', 'Szansa na łup', 0.5, 10, 0.5)}
          <p class="note-line" style="margin-top:6px">Mnożniki działają natychmiast dla wszystkich zdobyczy i nagród.</p>
        </div>
        <div class="admin-card">
          <h3>${icon('sun')} Czas i pogoda</h3>
          <div class="admin-presets" style="margin-bottom:10px">${timeBtns}</div>
          <div class="admin-presets">${weatherBtns}</div>
          <div class="admin-row" style="margin-top:12px">
            <label>Tryb konserwacji (blokuje walkę i interakcje)</label>
            <button class="toggle-btn ${ws.maintenance ? 'danger-on' : ''}" data-admin-toggle="maintenance"><span class="tg-dot"></span>${ws.maintenance ? 'WŁĄCZONY' : 'WYŁĄCZONY'}</button>
          </div>
          <div class="admin-row">
            <label>Blokada czatu globalnego</label>
            <button class="toggle-btn ${ws.chatLocked ? 'danger-on' : ''}" data-admin-toggle="chatLocked"><span class="tg-dot"></span>${ws.chatLocked ? 'ZABLOKOWANY' : 'OTWARTY'}</button>
          </div>
        </div>
        <div class="admin-card full">
          <h3>${icon('megaphone')} Ogłoszenie serwerowe</h3>
          <div class="admin-form-row">
            <input class="admin-input" style="flex:1;min-width:180px" id="admin-broadcast" maxlength="140" placeholder="Treść ogłoszenia widocznego dla wszystkich…" value="${esc(adminState.broadcast)}">
            <button class="btn gold small" data-admin-action="broadcast">${icon('send')} Wyślij</button>
          </div>
          <p class="note-line" style="margin-top:7px">Ogłoszenie pojawi się na czacie globalnym i na środku ekranu.</p>
        </div>
      </div>`;
    } else if (adminTab === 'player') {
      const itemOptions = Object.entries(ITEMS).map(([id, d]) => `<option value="${id}" ${adminItem === id ? 'selected' : ''}>${esc(d.name)}</option>`).join('');
      const zoneOptions = ZONES.map((z) => `<option value="${z.id}" ${adminState.tpZone === z.id ? 'selected' : ''}>${esc(z.name)}</option>`).join('');
      content = `<div class="admin-grid">
        <div class="admin-card">
          <h3>${icon('coins')} Złoto</h3>
          <div class="admin-form-row">
            <input class="admin-input narrow" type="number" id="admin-gold" min="1" value="${adminState.gold}">
            <button class="btn small" data-admin-action="give-gold">Dodaj złoto</button>
            <button class="btn small ghost" data-admin-action="set-gold">Ustaw złoto</button>
          </div>
          <p class="note-line" style="margin-top:7px">Obecnie: <b>${fmt(s.gold)} zł</b></p>
        </div>
        <div class="admin-card">
          <h3>${icon('sparkles')} Poziom i doświadczenie</h3>
          <div class="admin-form-row" style="margin-bottom:7px">
            <input class="admin-input narrow" type="number" id="admin-xp" min="1" value="${adminState.xp}">
            <button class="btn small" data-admin-action="give-xp">Dodaj PD</button>
          </div>
          <div class="admin-form-row">
            <input class="admin-input narrow" type="number" id="admin-level" min="1" max="${MAX_LEVEL}" value="${adminState.level}">
            <button class="btn small" data-admin-action="set-level">Ustaw poziom</button>
          </div>
          <p class="note-line" style="margin-top:7px">Obecnie: <b>poziom ${s.level}</b> · ${fmt(s.xp)} / ${fmt(game.xpNeed)} PD</p>
        </div>
        <div class="admin-card">
          <h3>${icon('package')} Przedmioty</h3>
          <div class="admin-form-row">
            <select class="admin-select" id="admin-item" style="flex:1;min-width:140px">${itemOptions}</select>
            <input class="admin-input narrow" type="number" id="admin-item-qty" min="1" max="99" value="${adminState.itemQty}">
          </div>
          <div class="admin-btn-row" style="margin-top:8px">
            <button class="btn small" data-admin-action="give-item">${icon('gift')} Dodaj do plecaka</button>
          </div>
        </div>
        <div class="admin-card">
          <h3>${icon('heart-pulse')} Leczenie i punkty</h3>
          <div class="admin-btn-row">
            <button class="btn small green" data-admin-action="heal">${icon('heart')} Pełne zdrowie i mana</button>
            <input class="admin-input narrow" type="number" id="admin-attr" min="1" max="50" value="${adminState.attrPoints}">
            <button class="btn small" data-admin-action="give-attr">Dodaj pkt atrybutów</button>
          </div>
        </div>
        <div class="admin-card full">
          <h3>${icon('map-pin')} Teleportacja</h3>
          <div class="admin-form-row">
            <select class="admin-select" id="admin-zone">${zoneOptions}</select>
            <button class="btn small" data-admin-action="teleport">${icon('compass')} Teleportuj do strefy</button>
            <button class="btn small ghost" data-admin-action="teleport-dock">${icon('anchor')} Teleportuj na pomost</button>
          </div>
        </div>
      </div>`;
    } else if (adminTab === 'players') {
      const rows = [];
      const selfOnline = true;
      rows.push(`<tr>
        <td class="nick">${esc(s.nick)} <span class="chip blue" style="margin-left:4px">Ty</span></td>
        <td>${esc(CLASSES[s.cls]?.name || s.cls)}</td>
        <td>${s.level}</td>
        <td>${esc(game.uiZoneName || '—')}</td>
        <td><span style="color:#8fe07f">online</span></td>
        <td>—</td>
      </tr>`);
      for (const b of game.entities?.bots || []) {
        const def = b.def;
        rows.push(`<tr class="${b.online ? '' : 'offline'}">
          <td class="nick">${esc(def.nick)}</td>
          <td>${esc(CLASSES[def.cls]?.name || def.cls)}</td>
          <td>${def.level}</td>
          <td>${esc(game.zoneNameFor ? game.zoneNameFor(b.x, b.z) : def.zone)}</td>
          <td>${b.online ? '<span style="color:#8fe07f">online</span>' : '<span style="color:#8c8992">offline</span>'}</td>
          <td>
            <button class="btn ${b.online ? 'danger' : 'green'}" data-admin-bot="${def.id}" data-bot-action="toggle">${b.online ? 'Wyrzuć' : 'Przywróć'}</button>
            <button class="btn ghost" data-admin-bot="${def.id}" data-bot-action="summon" ${b.online ? '' : 'disabled'}>Teleport do mnie</button>
          </td>
        </tr>`);
      }
      content = `<div class="admin-card full" style="padding:0;overflow:hidden">
        <div class="table-scroll">
          <table class="admin-players">
            <thead><tr><th>Gracz</th><th>Klasa</th><th>Poziom</th><th>Strefa</th><th>Status</th><th>Akcje</th></tr></thead>
            <tbody>${rows.join('')}</tbody>
          </table>
        </div>
      </div>
      <p class="note-line" style="margin-top:9px">Gracze to symulowani mieszkańcy świata Aetherii. Zmiany działają natychmiast w świecie 3D.</p>`;
    } else {
      const entries = adminLogEntries();
      content = `<div class="admin-card full">
        <h3>${icon('scroll')} Dziennik działań administratora</h3>
        <div class="admin-log">${entries.length ? entries.map((e) => `<div class="log-entry"><time>${esc(e.time)}</time><div>${e.text}</div></div>`).join('') : '<p class="empty-note">Dziennik jest pusty. Wykonaj dowolną akcję administracyjną.</p>'}</div>
      </div>`;
    }

    const body = `
      <div class="admin-banner">${icon('shield-check')} Zalogowano jako <b>${esc(s.nick)}</b> — uprawnienia administratora aktywne. Wszystkie zmiany zapisują się automatycznie.
        <span class="chip blue">${icon('server')} ${13 + 1} online</span>
      </div>
      <div class="shop-tabs">${tabs}</div>
      <div class="admin-section">${content}</div>`;

    return shell({
      winClass: 'win-admin', iconName: 'shield-check', title: 'Panel administratora', sub: 'Kroniki Aetherii · narzędzia zarządzania światem',
      extra: `<span class="chip blue">${icon('shield-check')} Kuba</span>`,
      body,
    });
  }

  function bindAdmin() {
    layer.querySelectorAll('[data-admin-tab]').forEach((el) => el.addEventListener('click', () => {
      adminTab = el.dataset.adminTab;
      refreshOpen();
    }));
    layer.querySelectorAll('[data-weather-time]').forEach((el) => el.addEventListener('click', () => {
      game.setWorldTime?.(el.dataset.weatherTime);
      adminTab = 'world';
      refreshOpen();
    }));
    layer.querySelectorAll('[data-world-weather]').forEach((el) => el.addEventListener('click', () => {
      game.setWorldWeather?.(el.dataset.worldWeather);
      adminTab = 'world';
      refreshOpen();
    }));
    layer.querySelectorAll('[data-world-slider]').forEach((el) => {
      el.addEventListener('input', () => {
        const k = el.dataset.worldSlider;
        const v = Number(el.value);
        const out = layer.querySelector(`[data-world-val="${k}"]`);
        if (out) out.textContent = `×${v.toFixed(el.step && Number(el.step) < 1 ? 1 : 0)}`;
        game.updateWorldSettings?.({ [k]: v });
      });
    });
    layer.querySelectorAll('[data-admin-toggle]').forEach((el) => el.addEventListener('click', () => {
      const k = el.dataset.adminToggle;
      game.updateWorldSettings?.({ [k]: !game.worldSettings[k] });
      refreshOpen();
    }));
    layer.querySelectorAll('[data-admin-action]').forEach((el) => el.addEventListener('click', () => {
      const action = el.dataset.adminAction;
      const s = game.state;
      const val = (id) => Math.max(0, Math.floor(Number(layer.querySelector(id)?.value) || 0));
      if (action === 'broadcast') {
        const text = (layer.querySelector('#admin-broadcast')?.value || '').trim();
        if (!text) return;
        adminState.broadcast = '';
        game.adminBroadcast?.(text);
        refreshOpen();
      } else if (action === 'give-gold') {
        const n = val('#admin-gold'); adminState.gold = n;
        s.gold += n; game.adminLog?.(`Dodano <b>${n} zł</b> graczowi ${esc(s.nick)}.`);
        game.onStatsChanged?.(); game.sound?.coin?.(); refreshOpen();
      } else if (action === 'set-gold') {
        const n = val('#admin-gold'); adminState.gold = n;
        const old = s.gold; s.gold = n;
        game.adminLog?.(`Ustawiono złoto gracza ${esc(s.nick)}: ${n} zł (było ${old}).`);
        game.onStatsChanged?.(); refreshOpen();
      } else if (action === 'give-xp') {
        const n = val('#admin-xp'); adminState.xp = n;
        game.adminGrantXp?.(n);
        game.adminLog?.(`Dodano <b>${n} PD</b> graczowi ${esc(s.nick)}.`);
        refreshOpen();
      } else if (action === 'set-level') {
        const n = Math.max(1, Math.min(MAX_LEVEL, val('#admin-level'))); adminState.level = n;
        s.level = n;
        const stats = game.onStatsChanged?.() || computeStats(s);
        s.hp = stats.maxHp; s.mp = stats.maxMp;
        game.adminLog?.(`Ustawiono poziom gracza ${esc(s.nick)} na <b>${n}</b>.`);
        refreshOpen();
      } else if (action === 'give-item') {
        const id = layer.querySelector('#admin-item')?.value || adminItem;
        const qty = Math.max(1, Math.min(99, val('#admin-item-qty') || 1));
        adminItem = id; adminState.itemQty = qty;
        const added = addItem(s, id, qty);
        if (added <= 0) { toast({ title: 'Plecak pełny', type: 'error', icon: 'backpack' }); return; }
        game.adminLog?.(`Dodano przedmiot <b>${esc(ITEMS[id]?.name || id)} ×${added}</b>.`);
        game.onEquipmentChanged?.(); game.sound?.loot?.(); refreshOpen();
      } else if (action === 'heal') {
        const stats = game.onStatsChanged?.() || computeStats(s);
        s.hp = stats.maxHp; s.mp = stats.maxMp;
        game.adminLog?.('Uleczono postać do pełna.');
        game.sound?.heal?.(); refreshOpen();
      } else if (action === 'give-attr') {
        const n = Math.max(1, Math.min(50, val('#admin-attr') || 1)); adminState.attrPoints = n;
        s.attrPoints += n;
        game.adminLog?.(`Dodano <b>${n} pkt atrybutów</b>.`);
        game.onStatsChanged?.(); refreshOpen();
      } else if (action === 'teleport') {
        const zoneId = layer.querySelector('#admin-zone')?.value || 'village'; adminState.tpZone = zoneId;
        const z = ZONES.find((zz) => zz.id === zoneId);
        if (z) {
          game.teleportPlayer?.(z.x, z.z + Math.min(8, z.r * 0.35));
          game.adminLog?.(`Teleportowano do strefy <b>${esc(z.name)}</b>.`);
        }
        refreshOpen();
      } else if (action === 'teleport-dock') {
        game.teleportPlayer?.(28.2, 20);
        game.adminLog?.('Teleportowano na pomost w Jeziorze Mgieł.');
        refreshOpen();
      }
    }));
    layer.querySelectorAll('[data-admin-bot]').forEach((el) => el.addEventListener('click', () => {
      const id = el.dataset.adminBot;
      const act = el.dataset.botAction;
      const bot = game.entities?.bots.find((b) => b.def.id === id);
      if (!bot) return;
      if (act === 'toggle') {
        bot.online = !bot.online;
        game.adminLog?.(`${bot.online ? 'Przywrócono' : 'Wyrzucono'} gracza <b>${esc(bot.def.nick)}</b> do/ze świata.`);
        game.sound?.ui?.();
      } else if (act === 'summon') {
        bot.x = game.player.x + 1.5; bot.z = game.player.z + 1.5;
        bot.pauseT = 2;
        bot.y = 0;
        game.adminLog?.(`Przywołano gracza <b>${esc(bot.def.nick)}</b> do twojej pozycji.`);
        game.sound?.ui?.();
      }
      refreshOpen();
    }));
  }

  // =========================================================================
  // MENU
  // =========================================================================
  function renderMenu() {
    const s = game.state;
    if (!s) return '';
    const set = s.settings || {};
    const binds = KEYBINDS.map(([k, d]) => `<div class="keybind-row"><span class="keycap">${esc(k)}</span><span>${esc(d)}</span></div>`).join('');
    const body = `<div class="menu-layout">
      <div class="menu-section">
        <h3>${icon('settings')} Ustawienia</h3>
        <div class="setting-row">
          <label for="set-sound">Dźwięk</label>
          <button class="toggle-btn ${set.sound ? 'on' : ''}" id="set-sound"><span class="tg-dot"></span>${set.sound ? 'WŁ.' : 'WYŁ.'}</button>
        </div>
        <div class="setting-row">
          <label for="set-volume">Głośność</label>
          <input type="range" id="set-volume" min="0" max="100" step="5" value="${Math.round((set.volume ?? 0.24) * 100)}">
          <span class="val" id="set-volume-val">${Math.round((set.volume ?? 0.24) * 100)}%</span>
        </div>
        <div class="setting-row">
          <label for="set-labels">Etykiety świata</label>
          <button class="toggle-btn ${set.labels ? 'on' : ''}" id="set-labels"><span class="tg-dot"></span>${set.labels ? 'WŁ.' : 'WYŁ.'}</button>
        </div>
        <div class="setting-row">
          <label for="set-quality">Jakość grafiki</label>
          <select class="quality-select" id="set-quality">
            <option value="high" ${set.quality !== 'low' ? 'selected' : ''}>Wysoka</option>
            <option value="low" ${set.quality === 'low' ? 'selected' : ''}>Niska (oszczędna)</option>
          </select>
        </div>
        <p class="menu-save-note">Zmiana jakości grafiki zostanie zastosowana po ponownym wczytaniu świata. Ustawienia zapisują się automatycznie.</p>
        <div class="divider"></div>
        <h3>${icon('keyboard')} Sterowanie</h3>
        <div style="max-height:230px;overflow-y:auto">${binds}</div>
      </div>
      <div class="menu-section">
        <h3>${icon('user-round')} Bohater</h3>
        <div class="card-box" style="margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <span class="char-big-emblem" style="--cls:${CLASSES[s.cls]?.color};width:44px;height:44px;font-size:22px">${icon(CLASSES[s.cls]?.icon || 'user-round')}</span>
            <div><strong style="font-family:var(--font-display);font-size:16px;color:#fff3df">${esc(s.nick)}</strong><div class="note-line">${esc(CLASSES[s.cls]?.name || '')} · poziom ${s.level}</div></div>
          </div>
          <p class="note-line">Czas gry: ${Math.floor((s.stats?.playTime || 0) / 60)} min · Zabójstwa: ${s.stats?.kills || 0} · Ryby: ${s.stats?.fishCaught || 0} · Questy: ${s.stats?.questsDone || 0}</p>
        </div>
        <div class="menu-actions">
          <button class="btn ghost small" data-menu-action="resume">${icon('play')} Wróć do gry</button>
          <button class="btn ghost small" data-menu-action="save">${icon('download')} Zapisz grę</button>
          ${s.nick === 'Kuba' ? `<button class="btn small" data-menu-action="admin">${icon('shield-check')} Panel administratora (F8)</button>` : ''}
          <button class="btn ghost small" data-menu-action="logout">${icon('log-out')} Wyloguj do menu</button>
          <button class="btn danger small" data-menu-action="reset">${icon('trash-2')} Usuń zapis</button>
        </div>
        <div class="divider"></div>
        <p class="menu-save-note">${icon('info')} Gra zapisuje postęp na tym urządzeniu. Świat online i zadania są symulowane lokalnie — możesz wrócić do przygody w każdej chwili.</p>
        <p class="menu-save-note">Wersja 1.0 · Kroniki Aetherii · Three.js + Web Audio</p>
      </div>
    </div>`;
    return shell({
      winClass: 'win-menu', iconName: 'menu', title: 'Menu gry', sub: 'Ustawienia, sterowanie i zarządzanie postacią', body,
    });
  }

  function bindMenu() {
    const s = game.state;
    if (!s) return;
    layer.querySelector('#set-sound')?.addEventListener('click', () => {
      s.settings.sound = !s.settings.sound;
      game.applyAudioSettings?.();
      refreshOpen();
    });
    layer.querySelector('#set-volume')?.addEventListener('input', (ev) => {
      const v = Number(ev.target.value);
      s.settings.volume = v / 100;
      const out = layer.querySelector('#set-volume-val');
      if (out) out.textContent = `${v}%`;
      game.applyAudioSettings?.();
    });
    layer.querySelector('#set-labels')?.addEventListener('click', () => {
      s.settings.labels = !s.settings.labels;
      game.onStatsChanged?.();
      refreshOpen();
    });
    layer.querySelector('#set-quality')?.addEventListener('change', (ev) => {
      s.settings.quality = ev.target.value === 'low' ? 'low' : 'high';
      game.save?.();
      toast({ title: 'Zapisano jakość grafiki', sub: 'Zmiana zadziała po odświeżeniu strony.', type: 'info', icon: 'info' });
    });
    layer.querySelectorAll('[data-menu-action]').forEach((el) => el.addEventListener('click', () => {
      const act = el.dataset.menuAction;
      if (act === 'resume') close();
      else if (act === 'save') { game.save?.(true); toast({ title: 'Gra zapisana', type: 'success', icon: 'download' }); }
      else if (act === 'admin') { if (s.nick === 'Kuba') render('admin', {}); }
      else if (act === 'logout') { close(true); game.logout?.(); }
      else if (act === 'reset') {
        const ok = window.confirm('Usunąć zapis i rozpocząć od nowa? Tej operacji nie można cofnąć.');
        if (!ok) return;
        game.deleteSave?.();
        close(true);
        game.logout?.();
      }
    }));
  }

  const renderers = {
    character: renderCharacter,
    inventory: renderInventory,
    quests: renderQuests,
    map: renderMap,
    shop: renderShop,
    forge: renderForge,
    dialogue: renderDialogue,
    admin: renderAdmin,
    menu: renderMenu,
    death: () => '',
  };
  const binders = {
    character: bindCharacter,
    inventory: bindInventory,
    quests: bindQuests,
    shop: bindShop,
    forge: bindForge,
    dialogue: bindDialogue,
    admin: bindAdmin,
    menu: bindMenu,
  };

  // owiń render, aby po każdym otwarciu podpiąć binder
  const originalRender = render;
  render = function wrappedRender(name, opts = {}) {
    originalRender(name, opts);
    if (current === name && binders[name]) binders[name]();
  };

  return {
    open(name, opts = {}) {
      if (name === 'admin' && game.state?.nick !== 'Kuba') {
        toast({ title: 'Brak uprawnień', sub: 'Panel administratora jest dostępny tylko dla nicku Kuba.', type: 'error', icon: 'lock' });
        game.sound?.error?.();
        return false;
      }
      game.sound?.open?.();
      if (name === 'admin') adminTab = 'world';
      if (name === 'shop') shopTab = 'buy';
      if (name === 'inventory') invSel = null;
      if (name === 'quests') questSel = null;
      render(name, opts);
      return true;
    },
    close,
    refresh: refreshOpen,
    isOpen,
    get current() { return current; },
    showDeath(info) {
      const s = game.state;
      const body = `
        <div class="death-skull">${icon('skull')}</div>
        <div class="death-title">${esc(info?.title || 'POLEGŁEŚ')}</div>
        <div class="death-sub">${info?.sub || 'Ciemność pochłonęła twoją postać, lecz Aetheria nie skończyła jeszcze z tobą rozmowy. Odrodź się w Wilczej Polanie i wróć silniejszy.'}</div>
        <button class="btn gold" data-death-respawn>${icon('heart-pulse')} Odrodź się w Wilczej Polanie</button>
        <button class="btn ghost" data-death-logout>${icon('log-out')} Wyloguj do menu</button>
        <div class="death-tip">Wskazówka: zabierz mikstury i nie walcz zbyt wieloma wrogami naraz.</div>`;
      layer.innerHTML = shell({ winClass: 'win-death', iconName: 'skull', title: 'Śmierć', sub: 'Twoja opowieść jeszcze się nie kończy', body, locked: true });
      layer.classList.remove('hidden');
      current = 'death';
      currentOpts = { locked: true };
      game.modalOpen = true;
      refresh(layer);
      layer.querySelector('[data-death-respawn]')?.addEventListener('click', () => {
        close(true);
        game.respawnPlayer?.();
      });
      layer.querySelector('[data-death-logout]')?.addEventListener('click', () => {
        close(true);
        game.logout?.();
      });
    },
  };
}
