/* NEONOWY KURIER — garaż: pojazdy, statystyki i wybór maszyny */
(function () {
  'use strict';
  const NK = window.NK;
  if (!NK || !NK.state) return;
  const st = NK.state;
  const KEY = 'neonowy-kurier-vehicle-v1';

  // topSpeed / accel / handling / nitro — mnożniki względem hoverbike'a.
  // width — połowa szerokości kolizyjna w jednostkach pasa (większa = łatwiej zahaczyć).
  const LIST = [
    {
      id: 'bike', name: 'Błysk', model: 'Hoverbike kurierski', type: 'bike', variant: 'bike',
      category: 'HOVERBIKE', accent: '#5be7ff',
      blurb: 'Uniwersalny hoverbike. Nic nie robi najlepiej, ale wszędzie daje radę.',
      topSpeed: 1.00, accel: 1.00, handling: 1.00, nitro: 1.00, drain: 1.00, regen: 1.00,
      width: 0.215, lives: 3, shield: 0, scoreMul: 1.00,
      stats: { speed: 6, handling: 8, nitro: 6 },
      pros: 'Zwinny i wybaczający błędy', cons: 'Bez żadnych bonusów'
    },
    {
      id: 'skuter', name: 'Pchła', model: 'Skuter dostawczy', type: 'bike', variant: 'skuter',
      category: 'SKUTER', accent: '#8dff9c',
      blurb: 'Mały, wąski i ślamazarny. Za to każda dostawa płaci ekstra.',
      topSpeed: 0.84, accel: 0.92, handling: 1.16, nitro: 0.80, drain: 1.15, regen: 1.12,
      width: 0.18, lives: 3, shield: 0, scoreMul: 1.25,
      stats: { speed: 3, handling: 9, nitro: 3 },
      pros: '+25% punktów, wąski jak igła', cons: 'Najniższa prędkość i słabe nitro'
    },
    {
      id: 'taxi', name: 'Kowadło', model: 'Taksówka miejska', type: 'car', variant: 'taxi',
      category: 'TAKSÓWKA', accent: '#ffd24a',
      blurb: 'Stara warszawska taryfa z klinem po taksówkarsku. Ciężka, ale pancerna.',
      topSpeed: 0.94, accel: 0.90, handling: 0.80, nitro: 1.00, drain: 0.80, regen: 1.05,
      width: 0.30, lives: 3, shield: 1, scoreMul: 1.00,
      stats: { speed: 5, handling: 4, nitro: 7 },
      pros: 'Tarcza na start, oszczędne nitro', cons: 'Szeroka i ospała'
    },
    {
      id: 'van', name: 'Barkentyna', model: 'Van kurierski', type: 'car', variant: 'van',
      category: 'VAN', accent: '#ff9b4a',
      blurb: 'Pływa jak barka, mieści pół magazynu. Punkty same wpadają do kasy.',
      topSpeed: 0.90, accel: 0.84, handling: 0.72, nitro: 0.90, drain: 0.95, regen: 1.00,
      width: 0.335, lives: 3, shield: 0, scoreMul: 1.15,
      stats: { speed: 4, handling: 3, nitro: 4 },
      pros: '+15% punktów za wszystko', cons: 'Bardzo szeroki, słabo skręca'
    },
    {
      id: 'sport', name: 'Viper GT', model: 'Sportowy muscle', type: 'car', variant: 'sport',
      category: 'SPORT', accent: '#ff4d8d',
      blurb: 'Warszawski muscle car. Najszybszy na Trasie 77, ale nitro znika w mig.',
      topSpeed: 1.13, accel: 1.12, handling: 0.88, nitro: 1.15, drain: 1.22, regen: 0.95,
      width: 0.295, lives: 3, shield: 0, scoreMul: 1.00,
      stats: { speed: 10, handling: 6, nitro: 9 },
      pros: 'Najwyższa prędkość i moc nitro', cons: 'Nitro pali się błyskawicznie'
    },
    {
      id: 'phantom', name: 'Widmo X', model: 'Prototyp antygrawitacyjny', type: 'car', variant: 'phantom',
      category: 'PROTOTYP', accent: '#b58bff',
      blurb: 'Eksperymentalny pojazd z pracowni na Powiślu. Szybki i zwrotny, lecz kruchy.',
      topSpeed: 1.07, accel: 1.09, handling: 1.08, nitro: 1.06, drain: 1.02, regen: 0.95,
      width: 0.27, lives: 2, shield: 0, scoreMul: 1.00,
      stats: { speed: 9, handling: 9, nitro: 8 },
      pros: 'Najlepsza zwinność i przyspieszenie', cons: 'Tylko 2 ogniwa na start'
    }
  ];

  const byId = {};
  LIST.forEach((v) => { byId[v.id] = v; });
  const DEFAULT_ID = 'bike';
  let selectedId = DEFAULT_ID;

  function get(id) { return byId[id] || byId[DEFAULT_ID]; }
  function selected() { return get(st.vehicleId || selectedId); }

  function load() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved && byId[saved]) selectedId = saved;
    } catch (e) { /* ignore */ }
    st.vehicleId = selectedId;
  }

  function save() {
    try { localStorage.setItem(KEY, selectedId); } catch (e) { /* ignore */ }
  }

  function applyStart(state) {
    const v = get(state.vehicleId || selectedId);
    state.vehicleId = v.id;
    state.playerHw = v.width;
    state.lives = Math.min(3, v.lives || 3);
    state.shield = v.shield ? 1 : 0;
    return v;
  }

  function statRow(label, value, accent) {
    const pct = Math.max(0, Math.min(100, value * 10));
    return `<span class="veh-stat"><small>${label}</small><i><b style="width:${pct}%;background:${accent}"></b></i></span>`;
  }

  function renderGrid() {
    const grid = document.getElementById('vehicleGrid');
    const summary = document.getElementById('vehicleSummary');
    const footer = document.getElementById('startFooter');
    if (!grid) return;
    grid.innerHTML = LIST.map((v) => {
      const on = v.id === selectedId;
      return `<button class="veh-card${on ? ' is-selected' : ''}" type="button" data-vehicle="${v.id}" aria-pressed="${on}" style="--accent:${v.accent}">
        <span class="veh-card__top"><span class="veh-card__cat">${v.category}</span><span class="veh-card__dot" aria-hidden="true"></span></span>
        <span class="veh-card__name">${v.name}</span>
        <span class="veh-card__bars">
          ${statRow('PRĘ', v.stats.speed, v.accent)}
          ${statRow('ZWI', v.stats.handling, v.accent)}
          ${statRow('NIT', v.stats.nitro, v.accent)}
        </span>
      </button>`;
    }).join('');
    const cur = get(selectedId);
    if (summary) {
      summary.innerHTML = `<div class="veh-summary__head"><b>${cur.name}</b><span>${cur.model}</span></div>
        <p class="veh-summary__blurb">${cur.blurb}</p>
        <div class="veh-summary__tags"><span class="veh-tag veh-tag--pro">+ ${cur.pros}</span><span class="veh-tag veh-tag--con">− ${cur.cons}</span></div>`;
    }
    if (footer) footer.textContent = `${cur.name} · ${cur.category} · Trasa 77 · Nocna dostawa`;
  }

  function select(id) {
    if (!byId[id]) return;
    selectedId = id;
    st.vehicleId = id;
    save();
    renderGrid();
    if (NK.online && typeof NK.online.onVehicleChange === 'function') NK.online.onVehicleChange(id);
  }

  function bind() {
    const grid = document.getElementById('vehicleGrid');
    if (!grid || grid.dataset.bound) return;
    grid.dataset.bound = '1';
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-vehicle]');
      if (!card) return;
      select(card.dataset.vehicle);
      if (NK.audio) NK.audio.click();
    });
  }

  function init() {
    load();
    renderGrid();
    bind();
  }

  NK.vehicles = { LIST, get, selected, load, applyStart, select, renderGrid, init };
  NK.vehicle = selected;
})();
