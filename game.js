/* =========================================================
   MAGNAT KAUCJI — silnik gry (vanilla JS, bez zależności)
   ========================================================= */
(() => {
  'use strict';

  const SAVE_KEY = 'magnat-kaucji-save-v1';
  const GROWTH = 1.18;
  const MAX_BUY = 1000;
  const CRIT_CHANCE = 0.08;
  const CRIT_MULT = 8;
  const BOOST_MULT = 3;
  const BOOST_MS = 30000;
  const GOLDEN_MS = 12000;
  const PRESTIGE_MIN = 1000000;
  const SHARE_BONUS = 0.04;
  const ACH_BONUS = 0.01;
  const OFFLINE_RATE = 0.35;
  const OFFLINE_CAP_SEC = 8 * 3600;
  const CLICK_SYNERGY = 0.015;
  const BASE_VALUE_MULT = 2;
  const COMBO_WINDOW_MS = 1600;
  const COMBO_STEP = 0.02;
  const COMBO_CAP = 50;
  const DAILY_MS = 20 * 3600 * 1000;
  const SEAL_BASE_BONUS = 2;

  /* ---------- Ikony (inline SVG, stroke = currentColor) ---------- */
  const ICONS = {
    window: '<path d="M5 21V8a7 7 0 0 1 14 0v13"/><path d="M3 21h18M12 3v18M5 11h14M5 16h14"/>',
    kiosk: '<path d="M4 10h16l-1.5-5h-13L4 10Z"/><path d="M5 10v10h14V10M9 20v-6h6v6"/><path d="M8 5v5M12 5v5M16 5v5"/>',
    watch: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2M10 2h4M12 2v4"/><path d="m18.5 7.5 1.7-1.7"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    scales: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7ZM19 7l-3 7a3.5 3.5 0 0 0 6 0l-3-7Z"/><circle cx="12" cy="4" r="1.3"/>',
    bank: '<path d="m3 9 9-5 9 5M4 10h16M6 10v7M10 10v7M14 10v7M18 10v7M3 20h18M5 17h14"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="m7 15 3.5-4 3 2.5L18 8"/><path d="M15 8h3v3"/>',
    landmark: '<path d="M12 3v5M8 8h8M4 21V10l8-4 8 4v11M4 21h16M8 14h2M14 14h2M8 17.5h2M14 17.5h2"/>',
    orbit: '<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-25 12 12)"/><circle cx="19.5" cy="6.5" r="1.2"/>',
    infinity: '<path d="M12 12c-2-2.7-3.4-4-5.4-4a4 4 0 0 0 0 8c2 0 3.4-1.3 5.4-4Zm0 0c2 2.7 3.4 4 5.4 4a4 4 0 0 0 0-8c-2 0-3.4 1.3-5.4 4Z"/>',
    invest: '<path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/>',
    upgrade: '<path d="m12 3 2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8L12 3Z"/>',
    ipo: '<path d="M3 17 9 11l4 4 8-9"/><path d="M14 6h7v7"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM12 13v4M8 21h8M9 17h6M8 6H5v2a3 3 0 0 0 3 3M16 6h3v2a3 3 0 0 1-3 3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    volume: '<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="m16.5 9.5 5 5m0-5-5 5"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-1 .7-1.7 1.2-1.7 2.5M12 17h.01"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18M10.5 12.5v2h3v-2"/>',
    stamp: '<path d="M9 3h6v3l-1 4h-4l-1-4V3ZM6 10h12v4H6zM4 17h16v4H4z"/>',
    bulb: '<path d="M9 18h6M10 21h4M8.5 15.5a6 6 0 1 1 7 0c-.8.7-1.5 1.3-1.5 2.5h-4c0-1.2-.7-1.8-1.5-2.5Z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path d="M3 10h18"/>',
    crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8ZM5 19h14"/>',
    pen: '<path d="m4 20 1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1ZM14.5 6.5l3 3"/>',
    megaphone: '<path d="M4 10v4l12 5V5L4 10ZM16 8.5h2a3.5 3.5 0 0 1 0 7h-2M7 14.5V19a1.5 1.5 0 0 0 3 0v-3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
    neon: '<path d="M4 6h16v9H4zM8 15v5M16 15v5M7 19h10M8 10h8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    vault: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v2M12 14v2M8 12h2M14 12h2M18 8v8"/>',
    queue: '<path d="M4 7h16M4 12h11M4 17h7"/><circle cx="18" cy="15.5" r="3.2"/><path d="M18 14v1.8l1.1.8"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
    percent: '<path d="m6 18 12-12"/><circle cx="7.5" cy="7.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.6-.8-1.6-1.2-2.8-1.2-1.7 0-3 1-3 2.3 0 1.4 1.2 1.9 3 2.2 1.8.3 3 .8 3 2.2 0 1.3-1.3 2.3-3 2.3-1.3 0-2.3-.4-2.9-1.3M12 6v12"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-.5V6a1.5 1.5 0 0 1 3 0v7.5c0 3.6-2.4 6.5-6 6.5-2.8 0-4.5-1.5-6-4l-1.5-2.8a1.6 1.6 0 0 1 2.7-1.7L8 13Z"/>',
    pointer: '<path d="m5 3 14 8.5-6 1.5-3 6L5 3Z"/>',
    spark: '<path d="m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2Z"/>',
    buildings: '<path d="M3 21V8h8v13M11 21V3h10v18M2 21h20M6 11h2M6 15h2M15 7h2M15 11h2M15 15h2"/>',
    wallet: '<path d="M4 7a2 2 0 0 1 2-2h11v4M4 7v10a2 2 0 0 0 2 2h14V9H6a2 2 0 0 1-2-2ZM16 14h.01"/>',
    coins: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    diamond: '<path d="m6 4-4 6 10 11L22 10l-4-6H6ZM2 10h20M9 4l3 17M15 4l-3 17"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 10-13h-7l1-7h-1Z"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    flame: '<path d="M12 3c.7 3.3 5 5 5 9a5 5 0 0 1-10 0c0-2 .9-3.3 2-4.5.2 1.4 1 2 1.8 2.6C11.2 8 11 5 12 3Z"/><path d="M9.5 14.5c.5 1.5 1.6 2.4 3 2.4"/>',
    scroll: '<path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1Z"/><path d="M5 6h2v14M9 9h6M9 13h6M9 17h4"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1.2"/><path d="M5 13v7h14v-7M12 8v12M12 8c-1-3-5-3-5-1s3 1 5 1Zm0 0c1-3 5-3 5-1s-3 1-5 1Z"/>',
    bottle: '<path d="M10 2h4v3l1.5 2.5V10c1 .8 1.5 1.8 1.5 3v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-7c0-1.2.5-2.2 1.5-3V7.5L10 5V2Z"/><path d="M10 5h4M7 13h10M7 16h10"/>',
    recycle: '<path d="m9.5 4 2.5-2 2.5 2M12 2v7M7 7.5 4.5 10 7 12.5M4.5 10H11M16.5 10h2.5l-1.5 4.5M19 10l-3 4M8 16l2 4 3-1M10 20H6l1.5 3"/>',
    cap: '<path d="M5 9.5 7 7h10l2 2.5V16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9.5Z"/><path d="M5 10h14M8 7v3M12 7v3M16 7v3M9 14h6"/>',
    bag: '<path d="M5 8h14l1 12H4L5 8Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2M8 12h8"/>'
  };

  function iconRaw(name) {
    return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;
  }
  function icon(name) { return iconRaw(name); }

  /* ---------- Dane gry ---------- */
  const BUILDINGS = [
    { id: 'okienko', name: 'Pojemnik na butelki', short: 'Pojemnik', desc: 'Sąsiad wrzuca butelki, a kaucja wraca do Ciebie.', icon: 'recycle', tone: 'gold', baseCost: 20, baseRate: 0.2 },
    { id: 'kiosk', name: 'Butelkomat osiedlowy', short: 'Butelkomat', desc: 'Przyjmuje butelki przez całą dobę i nigdy nie narzeka na kolejki.', icon: 'bottle', tone: 'clay', baseCost: 150, baseRate: 1.2, req: { id: 'okienko', count: 2 } },
    { id: 'lombard', name: 'Skup butelek szklanych', short: 'Skup szkła', desc: 'Słoiki, butelki po winie i całe skrzynki wracają do obiegu.', icon: 'cap', tone: 'teal', baseCost: 1400, baseRate: 10, req: { id: 'kiosk', count: 2 } },
    { id: 'fundusz', name: 'Sortownia „Czysty Obieg”', short: 'Sortownia', desc: 'Butelki trafiają na taśmę, a Ty liczysz kaucję za każdą sztukę.', icon: 'layers', tone: 'blue', baseCost: 9500, baseRate: 70, req: { id: 'lombard', count: 2 } },
    { id: 'kancelaria', name: 'Ekipa zbieraczy z osiedla', short: 'Ekipa', desc: 'Chodzą od klatki do klatki z wielkimi workami. Nikt nie wraca z pustymi rękami.', icon: 'hand', tone: 'wine', baseCost: 75000, baseRate: 520, req: { id: 'fundusz', count: 2 } },
    { id: 'bank', name: 'Centrum zwrotów „Szklana Góra”', short: 'Centrum', desc: 'Tiry z butelkami zjeżdżają tu z całego województwa.', icon: 'buildings', tone: 'gold', baseCost: 520000, baseRate: 3500, req: { id: 'kancelaria', count: 2 } },
    { id: 'gielda', name: 'Giełda opakowań', short: 'Giełda', desc: 'Kupujesz butelki, sprzedajesz puszki. Zawsze z kaucją w cenie.', icon: 'chart', tone: 'green', baseCost: 3800000, baseRate: 26000, req: { id: 'bank', count: 2 } },
    { id: 'ministerstwo', name: 'Ministerstwo Recyklingu', short: 'Ministerstwo', desc: 'Ustawowo każda butelka musi wrócić do obiegu. Najlepiej przez Ciebie.', icon: 'landmark', tone: 'navy', baseCost: 30000000, baseRate: 180000, req: { id: 'gielda', count: 2 } },
    { id: 'orbita', name: 'Orbitalna sortownia butelek', short: 'Orbitalna', desc: 'Butelki z całej planety lądują w Twoim kosmicznym zsypie.', icon: 'orbit', tone: 'indigo', baseCost: 250000000, baseRate: 1300000, req: { id: 'ministerstwo', count: 2 } },
    { id: 'multiwersum', name: 'Kaucjomat multiwersalny', short: 'Multiwers', desc: 'Zwroty z każdej znanej rzeczywistości. Kaucja płatna od razu.', icon: 'infinity', tone: 'obsidian', baseCost: 2000000000, baseRate: 9500000, req: { id: 'orbita', count: 2 } }
  ];
  const BUILDING_MAP = Object.fromEntries(BUILDINGS.map(b => [b.id, b]));

  const UPGRADES = [
    // Kliknięcia / ręczny zbiór
    { id: 'pieczatka', name: 'Ręczna zgniatarka', desc: 'Kliknięcie daje ×2 więcej. Jedno dociśnięcie i butelka zajmuje pół miejsca.', icon: 'bolt', tone: 'gold', tag: 'Zwrot', cost: 150, effect: { type: 'click', mult: 2 }, req: { type: 'clicks', count: 15 } },
    { id: 'licznik', name: 'Licznik butelek', desc: 'Kliknięcie daje ×2 więcej. Za każdym razem licznik tyka coraz głośniej.', icon: 'bulb', tone: 'gold', tag: 'Zwrot', cost: 900, effect: { type: 'click', mult: 2 }, req: { type: 'clicks', count: 60 } },
    { id: 'teczka', name: 'Worek na butelki', desc: 'Kliknięcie daje ×3 więcej. Wytrzyma całą zbiórkę z piwnicy.', icon: 'bag', tone: 'clay', tag: 'Zwrot', cost: 6800, effect: { type: 'click', mult: 3 }, req: { type: 'clicks', count: 120 } },
    { id: 'charyzma', name: 'Charyzma zbieracza', desc: 'Kliknięcie daje ×4 więcej. Sąsiad podaje butelkę, zanim zapytasz.', icon: 'crown', tone: 'wine', tag: 'Zwrot', cost: 75000, effect: { type: 'click', mult: 4 }, req: { type: 'clicks', count: 250 } },
    { id: 'zlote_pioro', name: 'Rękawice zgrzewane', desc: 'Kliknięcie daje ×5 więcej. Butelka wchodzi do zsypu jak złoto.', icon: 'hand', tone: 'gold', tag: 'Zwrot', cost: 900000, effect: { type: 'click', mult: 5 }, req: { type: 'clicks', count: 500 } },
    { id: 'przemowienie', name: 'Przemówienie o recyklingu', desc: 'Kliknięcie daje ×6 więcej. „Butelka to nie śmieć. To kaucja w drodze.”', icon: 'megaphone', tone: 'clay', tag: 'Zwrot', cost: 12000000, effect: { type: 'click', mult: 6 }, req: { type: 'clicks', count: 900 } },
    { id: 'podajnik', name: 'Podajnik butelek', desc: 'Kliknięcie daje ×8 więcej. Butelki wjeżdżają do zsypu same, a Ty tylko dobijasz licznik.', icon: 'bottle', tone: 'gold', tag: 'Zwrot', cost: 680000000, effect: { type: 'click', mult: 8 }, req: { type: 'clicks', count: 1400 } },
    // Ulepszenia punktów zwrotu
    { id: 'okno_swiatlo', name: 'Zielone pokrywki', desc: 'Pojemniki dają ×3 więcej. Sąsiedzi wrzucają butelki z góry.', icon: 'recycle', tone: 'gold', tag: 'Pojemnik', cost: 600, effect: { type: 'building', target: 'okienko', mult: 3 }, req: { type: 'building', target: 'okienko', count: 5 } },
    { id: 'kiosk_szyld', name: 'Podświetlany szyld 24h', desc: 'Butelkomaty dają ×3 więcej. Widać je z drugiej strony osiedla.', icon: 'neon', tone: 'clay', tag: 'Butelkomat', cost: 4200, effect: { type: 'building', target: 'kiosk', mult: 3 }, req: { type: 'building', target: 'kiosk', count: 5 } },
    { id: 'kiosk_franczyza', name: 'Franczyza butelkomatów', desc: 'Butelkomaty dają kolejne ×3 więcej. Każdy automat ma Twoje logo i własną kolejkę.', icon: 'kiosk', tone: 'clay', tag: 'Butelkomat', cost: 27000000, effect: { type: 'building', target: 'kiosk', mult: 3 }, req: { type: 'building', target: 'kiosk', count: 25 } },
    { id: 'lombard_zegar', name: 'Kolorowe skrzynki na szkło', desc: 'Skupy szkła dają ×3 więcej. Pękają w szwach od butelek po winie.', icon: 'layers', tone: 'teal', tag: 'Skup szkła', cost: 33000, effect: { type: 'building', target: 'lombard', mult: 3 }, req: { type: 'building', target: 'lombard', count: 5 } },
    { id: 'fundusz_misja', name: 'Taśma sortująca 3D', desc: 'Sortownie dają ×3 więcej. Butelki same znajdują swoją przegródkę.', icon: 'layers', tone: 'blue', tag: 'Sortownia', cost: 195000, effect: { type: 'building', target: 'fundusz', mult: 3 }, req: { type: 'building', target: 'fundusz', count: 5 } },
    { id: 'kancelaria_toga', name: 'Ekipa w odblaskowych kamizelkach', desc: 'Ekipy dają ×3 więcej. Widać je z drugiej strony osiedla.', icon: 'hand', tone: 'wine', tag: 'Ekipa', cost: 1500000, effect: { type: 'building', target: 'kancelaria', mult: 3 }, req: { type: 'building', target: 'kancelaria', count: 5 } },
    { id: 'bank_sejf', name: 'Ciężarówka z kontenerem', desc: 'Centra dają ×3 więcej. Jedzie po butelki z całego regionu.', icon: 'buildings', tone: 'gold', tag: 'Centrum', cost: 9800000, effect: { type: 'building', target: 'bank', mult: 3 }, req: { type: 'building', target: 'bank', count: 5 } },
    { id: 'gielda_algo', name: 'Algorytm „Zielony But”', desc: 'Giełdy dają ×3 więcej. Butelki drożeją, zanim zdążą się rozłożyć.', icon: 'chart', tone: 'green', tag: 'Giełda', cost: 68000000, effect: { type: 'building', target: 'gielda', mult: 3 }, req: { type: 'building', target: 'gielda', count: 5 } },
    { id: 'ministerstwo_lobby', name: 'Lobby recyklingowe', desc: 'Ministerstwa dają ×3 więcej. Przepisy o kaucji piszą się same.', icon: 'landmark', tone: 'navy', tag: 'Ministerstwo', cost: 480000000, effect: { type: 'building', target: 'ministerstwo', mult: 3 }, req: { type: 'building', target: 'ministerstwo', count: 5 } },
    { id: 'orbita_antygrawitacja', name: 'Kosmiczny zsyp', desc: 'Orbitalne sortownie dają ×3 więcej. Butelki nie mają prawa spaść.', icon: 'orbit', tone: 'indigo', tag: 'Orbitalna', cost: 3800000000, effect: { type: 'building', target: 'orbita', mult: 3 }, req: { type: 'building', target: 'orbita', count: 5 } },
    { id: 'multiwersum_portal', name: 'Portal zwrotny', desc: 'Kaucjomaty multiwersalne dają ×3 więcej. Butelka jest wszędzie.', icon: 'infinity', tone: 'obsidian', tag: 'Multiwers', cost: 27000000000, effect: { type: 'building', target: 'multiwersum', mult: 3 }, req: { type: 'building', target: 'multiwersum', count: 5 } },
    // Globalne
    { id: 'system_kolejkowy', name: 'System kolejkowy', desc: 'Wszystkie wpływy ×1,25. Nikt nie czeka z butelką dwa razy.', icon: 'queue', tone: 'teal', tag: 'Globalne', cost: 9000, effect: { type: 'global', mult: 1.25 }, req: { type: 'totalBuildings', count: 12 } },
    { id: 'program_lojalnosciowy', name: 'Program „Butelka wraca”', desc: 'Wszystkie wpływy ×1,35. Stali klienci wracają z kolejną siatką.', icon: 'card', tone: 'clay', tag: 'Globalne', cost: 150000, effect: { type: 'global', mult: 1.35 }, req: { type: 'totalBuildings', count: 25 } },
    { id: 'marketing_szeptany', name: 'Marketing wśród sąsiadów', desc: 'Wszystkie wpływy ×1,5. Plotka o kaucji rozchodzi się szybciej niż zapach zsypu.', icon: 'megaphone', tone: 'wine', tag: 'Globalne', cost: 1800000, effect: { type: 'global', mult: 1.5 }, req: { type: 'totalBuildings', count: 40 } },
    { id: 'optymalizacja', name: 'Optymalizacja zbiórki', desc: 'Wszystkie wpływy ×1,75. Kreatywna logistyka w najlepszym wydaniu.', icon: 'percent', tone: 'green', tag: 'Globalne', cost: 23000000, effect: { type: 'global', mult: 1.75 }, req: { type: 'totalBuildings', count: 60 } },
    { id: 'globalizacja', name: 'Globalna sieć zwrotów', desc: 'Wszystkie wpływy ×2. Kaucja mówi we wszystkich językach.', icon: 'globe', tone: 'blue', tag: 'Globalne', cost: 230000000, effect: { type: 'global', mult: 2 }, req: { type: 'totalBuildings', count: 80 } },
    { id: 'moneta', name: 'Moneta z własną butelką', desc: 'Wszystkie wpływy ×2,5. Portret idealny: zawsze z kaucją.', icon: 'coin', tone: 'gold', tag: 'Globalne', cost: 2300000000, effect: { type: 'global', mult: 2.5 }, req: { type: 'totalBuildings', count: 100 } },
    { id: 'eksport', name: 'Eksport zwrotów', desc: 'Wszystkie wpływy ×3. Twoje butelki wracają nawet zza granicy.', icon: 'globe', tone: 'blue', tag: 'Globalne', cost: 18000000000, effect: { type: 'global', mult: 3 }, req: { type: 'totalBuildings', count: 130 } }
  ];
  const UPGRADE_MAP = Object.fromEntries(UPGRADES.map(u => [u.id, u]));

  const ACHIEVEMENTS = [
    { id: 'pierwsza', name: 'Pierwsza butelka', desc: 'Przyjmij pierwszy zwrot opakowania.', icon: 'hand', kind: 'count', goal: 1, cur: s => s.totalClicks },
    { id: 'klikacz', name: 'Palce od butelek', desc: 'Przyjmij 100 zwrotów.', icon: 'pointer', kind: 'count', goal: 100, cur: s => s.totalClicks },
    { id: 'maszyna', name: 'Maszyna do zwrotów', desc: 'Przyjmij 1 000 zwrotów.', icon: 'spark', kind: 'count', goal: 1000, cur: s => s.totalClicks },
    { id: 'pierwsze_okno', name: 'Pierwszy pojemnik', desc: 'Postaw pierwszy pojemnik na butelki.', icon: 'recycle', kind: 'count', goal: 1, cur: () => totalBuildings() },
    { id: 'kamienica', name: 'Właściciel osiedla', desc: 'Posiadaj 25 pojemników i punktów zwrotu.', icon: 'buildings', kind: 'count', goal: 25, cur: () => totalBuildings() },
    { id: 'deweloper', name: 'Deweloper zielonych wysp', desc: 'Posiadaj 100 pojemników i punktów zwrotu.', icon: 'layers', kind: 'count', goal: 100, cur: () => totalBuildings() },
    { id: 'tysiac', name: 'Pierwsza tysiącka', desc: 'Przyjmij zwroty warte łącznie 1 000 zł.', icon: 'wallet', kind: 'money', goal: 1000, cur: s => s.totalEarned },
    { id: 'styk', name: 'Pełna kasa', desc: 'Przyjmij zwroty warte łącznie 100 000 zł.', icon: 'coins', kind: 'money', goal: 100000, cur: s => s.totalEarned },
    { id: 'milion', name: 'Milion z butelek', desc: 'Przyjmij zwroty warte łącznie 1 000 000 zł.', icon: 'diamond', kind: 'money', goal: 1000000, cur: s => s.totalEarned },
    { id: 'miliard', name: 'Miliarder recyklingu', desc: 'Przyjmij zwroty warte łącznie 1 000 000 000 zł.', icon: 'crown', kind: 'money', goal: 1000000000, cur: s => s.totalEarned },
    { id: 'walizka', name: 'Klient z siatką butelek', desc: 'Złap Klienta z siatką butelek.', icon: 'bag', kind: 'count', goal: 1, cur: s => s.goldenClicked },
    { id: 'lowca', name: 'Seryjny zbieracz', desc: 'Złap 5 Klientów z siatką butelek.', icon: 'target', kind: 'count', goal: 5, cur: s => s.goldenClicked },
    { id: 'kolekcjoner', name: 'Kolekcjoner ulepszeń', desc: 'Kup 5 ulepszeń.', icon: 'folder', kind: 'count', goal: 5, cur: () => upgradesBought() },
    { id: 'architekt', name: 'Architekt sieci zwrotów', desc: 'Kup 15 ulepszeń.', icon: 'layers', kind: 'count', goal: 15, cur: () => upgradesBought() },
    { id: 'krytyk', name: 'Krytyczny zwrot', desc: 'Traf 10 krytycznych zwrotów.', icon: 'bolt', kind: 'count', goal: 10, cur: s => s.crits },
    { id: 'debiut', name: 'Debiut na giełdzie', desc: 'Przeprowadź pierwsze IPO.', icon: 'chart', kind: 'count', goal: 1, cur: s => s.prestigeCount },
    { id: 'wszechswiat', name: 'Od pojemnika do multiwersum', desc: 'Posiadaj każdy typ punktu zwrotu.', icon: 'orbit', kind: 'count', goal: BUILDINGS.length, cur: () => ownedTypes() },
    { id: 'seria25', name: 'Rozpędzony zsyp', desc: 'Zbij serię 25 zwrotów z rzędu.', icon: 'flame', kind: 'count', goal: 25, cur: s => s.bestCombo || 0 },
    { id: 'seria50', name: 'Nie do zatrzymania', desc: 'Zbij serię 50 zwrotów z rzędu.', icon: 'flame', kind: 'count', goal: 50, cur: s => s.bestCombo || 0 },
    { id: 'szturm10', name: 'Mistrz szturmu', desc: 'Użyj Szturmu butelek 10 razy.', icon: 'bolt', kind: 'count', goal: 10, cur: s => (s.abilityUses && s.abilityUses.surge) || 0 },
    { id: 'tlum10', name: 'Kolejka po kaucję', desc: 'Użyj Tłumu klientów 10 razy.', icon: 'megaphone', kind: 'count', goal: 10, cur: s => (s.abilityUses && s.abilityUses.crowd) || 0 },
    { id: 'zaliczka10', name: 'Król zaliczek', desc: 'Użyj Zaliczki 10 razy.', icon: 'coins', kind: 'count', goal: 10, cur: s => (s.abilityUses && s.abilityUses.advance) || 0 },
    { id: 'trzy_ipo', name: 'Trzy debiuty', desc: 'Przeprowadź 3 IPO.', icon: 'chart', kind: 'count', goal: 3, cur: s => s.prestigeCount },
    { id: 'rada', name: 'Członek Rady', desc: 'Kup 5 przywilejów Rady Nadzorczej.', icon: 'award', kind: 'count', goal: 5, cur: s => s.perksBought || 0 },
    { id: 'bilion', name: 'Bilion butelek', desc: 'Przyjmij zwroty warte łącznie 1 000 000 000 000 zł.', icon: 'vault', kind: 'money', goal: 1e12, cur: s => s.totalEarned }
  ];

  const RANKS = [
    { min: 0, name: 'Zbieracz butelek', note: 'Pierwszy zwrot za rogiem. Każda butelka się liczy.' },
    { min: 250, name: 'Zbieracz kapsli', note: 'Kieszenie już dzwonią, a to dopiero początek.' },
    { min: 1000, name: 'Punkt skupu', note: 'Sąsiedzi przynoszą butelki, puszki i słoiki.' },
    { min: 5000, name: 'Osiedlowy zbieracz', note: 'Twoje worki znają każdą klatkę w okolicy.' },
    { min: 10000, name: 'Kaucjomat', note: 'Twoje butelkomaty zaczynają nucić znajomą melodię.' },
    { min: 25000, name: 'Fachowiec od szkła', note: 'Wiesz, która butelka wróci do obiegu pierwsza.' },
    { min: 100000, name: 'Król butelek', note: 'Cała dzielnica zwraca opakowania tylko do Ciebie.' },
    { min: 250000, name: 'Władca butelkomatów', note: 'Twoje automaty stoją przy każdym sklepie.' },
    { min: 1000000, name: 'Baron recyklingu', note: 'Masz już dość, by myśleć o giełdzie i własnej sortowni.' },
    { min: 5000000, name: 'Hrabia kaucji', note: 'Sortownie pracują na trzy zmiany, a Ty liczysz zyski.' },
    { min: 10000000, name: 'Magnat kaucyjny', note: 'Twoje zielone pojemniki stoją w każdym mieście.' },
    { min: 50000000, name: 'Potentat zwrotów', note: 'Całe województwa żyją z Twojego obiegu butelek.' },
    { min: 100000000, name: 'Cesarz butelek', note: 'Nawet puszki wracają do Ciebie na piechotę.' },
    { min: 500000000, name: 'Władca obiegu', note: 'Twoje centra zwrotów wyznaczają rytm całego kraju.' },
    { min: 1000000000, name: 'Legenda kaucyjna', note: 'Twoje logo jest nadrukowane na każdej etykiecie.' },
    { min: 5000000000, name: 'Mit kaucji', note: 'Dzieci bawią się w butelkomaty z Twoim nazwiskiem.' },
    { min: 25000000000, name: 'Kaucjowy kolos', note: 'Twoja sieć jest większa niż niejedno państwo.' },
    { min: 100000000000, name: 'Byt kaucyjny', note: 'Kaucja przestała być pieniądzem. Jest prawem obiegu.' },
    { min: 500000000000, name: 'Architekt obiegu', note: 'Projektujesz systemy zwrotów dla całych planet.' },
    { min: 2500000000000, name: 'Kosmiczny magnat', note: 'Orbitalne sortownie na twoje zawołanie.' },
    { min: 10000000000000, name: 'Pan multiwersum', note: 'Kaucjomaty multiwersalne działają w każdej rzeczywistości.' },
    { min: 50000000000000, name: 'Odwieczny obieg', note: 'Butelka wraca, zanim zdążysz o nią pomyśleć.' },
    { min: 100000000000000, name: 'Absolut kaucji', note: 'Czas i przestrzeń zginają się pod ciężarem zsypu.' },
    { min: 1000000000000000, name: 'Osobliwość kaucji', note: 'Wszystko, co istnieje, wraca do Ciebie w butelce.' }
  ];

  const TABS = ['invest', 'upgrades', 'prestige', 'contracts', 'trophies'];

  /* ---------- Zdolności, warianty klienta, Rada Nadzorcza, zlecenia ---------- */
  const ABILITIES = [
    {
      id: 'surge', name: 'Szturm butelek', shortName: 'Szturm', icon: 'bolt', desc: 'Kliknięcia ×7 na 12 s.',
      cooldown: 110, duration: 12,
      unlock: () => state.totalClicks >= 15,
      lockText: () => `Kliknij 15 razy (${formatInt(Math.min(15, state.totalClicks))}/15)`,
      readyText: () => 'Gotowe · ×7 / 12 s',
      toastTitle: 'Szturm butelek!', toastText: 'Kliknięcia ×7 przez 12 s. Butelki lecą taśmą!'
    },
    {
      id: 'crowd', name: 'Tłum klientów', shortName: 'Tłum', icon: 'megaphone', desc: 'Wpływy ×5 na 15 s.',
      cooldown: 170, duration: 15,
      unlock: () => (state.buildingsBought || 0) >= 10 || totalBuildings() >= 10,
      lockText: () => `Kup 10 inwestycji (${formatInt(Math.min(10, Math.max(state.buildingsBought || 0, totalBuildings())))}/10)`,
      readyText: () => 'Gotowe · ×5 / 15 s',
      toastTitle: 'Tłum klientów!', toastText: 'Wpływy ×5 przez 15 s. Kolejka do zwrotów się nie kończy!'
    },
    {
      id: 'advance', name: 'Zaliczka', shortName: 'Zaliczka', icon: 'coins', desc: 'Natychmiastowa gotówka z zaliczki na zbiórkę.',
      cooldown: 140, duration: 0,
      unlock: () => true,
      lockText: () => '',
      readyText: () => `Gotowe · +${formatMoney(abilityAdvanceAmount())}`,
      toastTitle: 'Zaliczka wpłynęła!', toastText: ''
    }
  ];
  const ABILITY_MAP = Object.fromEntries(ABILITIES.map(a => [a.id, a]));

  const GOLDEN_TYPES = {
    walizka: {
      name: 'Klient z siatką butelek!', sub: 'Złap, zanim zniknie', short: 'Klient z siatką', icon: 'bag',
      pillIcon: 'bolt', pillClass: '', pillLabel: '×3', targetKey: 'boostUntil',
      cashMult: 1, durationSec: () => 30 + goldenBonusSec(),
      toastText: sec => `Szybki zwrot: wszystkie wpływy ×3 na ${sec} s.`
    },
    szturm: {
      name: 'Klient z kontenerem!', sub: 'Kliknięcia ×8 · złap go!', short: 'Klient z kontenerem', icon: 'layers',
      pillIcon: 'layers', pillClass: 'is-szturm', pillLabel: 'Klik ×8', targetKey: 'clickBurstUntil',
      cashMult: 1, durationSec: () => 20 + goldenBonusSec(),
      toastText: sec => `Butelki prosto z kontenera: kliknięcia ×8 na ${sec} s.`
    },
    hurt: {
      name: 'Klient hurtowy!', sub: 'Wpływy ×6 · złap go!', short: 'Klient hurtowy', icon: 'buildings',
      pillIcon: 'buildings', pillClass: 'is-hurt', pillLabel: 'Wpływy ×6', targetKey: 'incomeBurstUntil',
      cashMult: 1.6, durationSec: () => 20 + goldenBonusSec(),
      toastText: sec => `Cała hurtownia zwraca opakowania: wpływy ×6 na ${sec} s.`
    }
  };
  const GOLDEN_POOL = [['walizka', 55], ['szturm', 25], ['hurt', 20]];

  const PERKS = [
    { id: 'goracy_start', name: 'Kaucja startowa', desc: 'Każdą rundę zaczynasz z gotówką na pierwsze zwroty.', icon: 'wallet', tone: 'gold', max: 5, costs: [2, 3, 5, 8, 12] },
    { id: 'otwarcie_okien', name: 'Pierwsze pojemniki', desc: 'Na start rundy dostajesz gotowe pojemniki na butelki.', icon: 'recycle', tone: 'green', max: 3, costs: [3, 6, 10] },
    { id: 'zlote_rece', name: 'Wprawne ręce', desc: 'Każdy poziom trwale podwaja siłę kliknięcia.', icon: 'hand', tone: 'clay', max: 3, costs: [3, 6, 10] },
    { id: 'nocna_zmiana', name: 'Nocna zmiana', desc: 'Butelkomaty pracują dłużej i wydajniej, gdy Cię nie ma.', icon: 'clock', tone: 'indigo', max: 3, costs: [3, 6, 10] },
    { id: 'zlote_kontakty', name: 'Złote kontakty', desc: 'Klienci z opakowaniami pojawiają się częściej, a ich premie trwają dłużej.', icon: 'briefcase', tone: 'wine', max: 3, costs: [2, 5, 9] },
    { id: 'automat', name: 'Automat zwrotny', desc: 'Butelkomat przyjmuje za Ciebie jedno opakowanie na sekundę.', icon: 'bottle', tone: 'teal', max: 1, costs: [12] },
    { id: 'dywidenda', name: 'Dywidenda z sieci', desc: 'Wszystkie wpływy rosną o 10% za każdy poziom.', icon: 'chart', tone: 'blue', max: 5, costs: [3, 5, 8, 12, 18] }
  ];
  const PERK_MAP = Object.fromEntries(PERKS.map(p => [p.id, p]));
  const TOTAL_PERK_LEVELS = PERKS.reduce((sum, p) => sum + p.max, 0);

  const CONTRACT_SLOTS = 6;
  const CONTRACT_INITIAL = ['klik', 'budowa', 'kasa', 'zlap', 'moc', 'ulepszenia'];
  const CONTRACT_TEMPLATES = {
    klik: { name: 'Seria zwrotów', icon: 'hand', tone: 'gold', mult: 0.8, counter: s => s.totalClicks, goal: tier => Math.round(40 * Math.pow(1.55, tier)), desc: goal => `Przyjmij ${formatInt(goal)} opakowań w punktach zwrotu.` },
    budowa: { name: 'Rozbudowa sieci', icon: 'recycle', tone: 'teal', mult: 1.2, counter: s => s.buildingsBought || 0, goal: tier => Math.round(10 * Math.pow(1.28, tier)), desc: goal => `Kup ${formatInt(goal)} pojemników lub punktów zwrotu.` },
    kasa: { name: 'Utarg z kaucji', icon: 'coins', tone: 'gold', mult: 1.0, counter: s => s.totalEarned, goal: tier => Math.max(1000, Math.round((incomePerSec(false) * 100 + 400) * Math.pow(1.25, tier))), desc: goal => `Przyjmij ${formatMoney(goal)} kaucji.` },
    zlap: { name: 'Łowca siatek', icon: 'bag', tone: 'clay', mult: 2.0, counter: s => s.goldenClicked, goal: tier => 2 + tier, desc: goal => `Złap ${formatInt(goal)} ${plural(goal, 'Klienta z siatką', 'Klientów z siatką', 'Klientów z siatką')}.` },
    moc: { name: 'Pokaz możliwości', icon: 'bolt', tone: 'indigo', mult: 1.4, counter: s => s.abilitiesUsed || 0, goal: tier => 4 + 2 * tier, desc: goal => `Użyj dowolnej zdolności ${formatInt(goal)} razy.` },
    krytyk: { name: 'Krytyczne zwroty', icon: 'target', tone: 'wine', mult: 1.3, counter: s => s.crits, goal: tier => Math.max(3, Math.round(4 * Math.pow(1.15, tier))), desc: goal => `Traf ${formatInt(goal)} krytycznych zwrotów.` },
    ulepszenia: { name: 'Modernizacja', icon: 'upgrade', tone: 'blue', mult: 1.6, counter: s => s.upgradesBoughtTotal || 0, goal: tier => 1 + tier, desc: goal => `Kup ${formatInt(goal)} ${plural(goal, 'ulepszenie', 'ulepszenia', 'ulepszeń')}.` },
    prestiz: { name: 'Debiut giełdowy', icon: 'ipo', tone: 'green', mult: 1.5, seals: tier => 1 + tier, goal: tier => 1 + tier, maxTier: 10, counter: s => s.prestigeCount, desc: goal => `Przeprowadź ${formatInt(goal)} ${plural(goal, 'IPO', 'IPO', 'IPO')}.`, pool: s => s.prestigeCount >= 1 },
    seria: { name: 'Seria bez wytchnienia', icon: 'flame', tone: 'clay', mult: 1.8, counter: s => s.bestCombo || 0, goal: tier => 8 + 4 * tier, maxTier: 8, desc: goal => `Zbij nową serię ${formatInt(goal)} zwrotów z rzędu.` },
    pojemniki: { name: 'Osiedle pojemników', icon: 'recycle', tone: 'green', mult: 1.1, absolute: true, maxTier: 18, counter: s => totalBuildings(), goal: tier => Math.round(12 * Math.pow(1.35, tier)), desc: goal => `Posiadaj ${formatInt(goal)} pojemników i punktów zwrotu.` },
    butelkomaty: { name: 'Butelkomat na każdym rogu', icon: 'kiosk', tone: 'clay', mult: 1.5, absolute: true, maxTier: 18, counter: s => (s.buildings && s.buildings.kiosk) || 0, goal: tier => 4 + 2 * tier, desc: goal => `Posiadaj ${formatInt(goal)} ${plural(goal, 'butelkomat', 'butelkomaty', 'butelkomatów')}.` },
    skup_szkla: { name: 'Skrzynki pełne szkła', icon: 'cap', tone: 'teal', mult: 1.7, absolute: true, maxTier: 15, counter: s => (s.buildings && s.buildings.lombard) || 0, goal: tier => 3 + tier, desc: goal => `Posiadaj ${formatInt(goal)} ${plural(goal, 'skup szkła', 'skupy szkła', 'skupów szkła')}.` },
    sortownie: { name: 'Taśmy sortujące', icon: 'layers', tone: 'blue', mult: 1.9, absolute: true, maxTier: 15, counter: s => (s.buildings && s.buildings.fundusz) || 0, goal: tier => 2 + tier, desc: goal => `Posiadaj ${formatInt(goal)} ${plural(goal, 'sortownię', 'sortownie', 'sortowni')}.` },
    ekipy: { name: 'Ekipy w terenie', icon: 'hand', tone: 'wine', mult: 2.0, absolute: true, maxTier: 12, counter: s => (s.buildings && s.buildings.kancelaria) || 0, goal: tier => 2 + tier, desc: goal => `Posiadaj ${formatInt(goal)} ${plural(goal, 'ekipę', 'ekipy', 'ekip')} zbieraczy.` },
    centra: { name: 'Centra zwrotów', icon: 'buildings', tone: 'gold', mult: 2.2, seals: tier => (tier >= 2 ? 1 : 0), absolute: true, maxTier: 10, counter: s => (s.buildings && s.buildings.bank) || 0, goal: tier => 1 + tier, desc: goal => `Posiadaj ${formatInt(goal)} ${plural(goal, 'centrum zwrotów', 'centra zwrotów', 'centrów zwrotów')}.` },
    gieldy: { name: 'Parkiet opakowań', icon: 'chart', tone: 'green', mult: 2.5, absolute: true, maxTier: 7, counter: s => (s.buildings && s.buildings.gielda) || 0, goal: tier => 1 + tier, desc: goal => `Posiadaj ${formatInt(goal)} ${plural(goal, 'giełdę opakowań', 'giełdy opakowań', 'giełd opakowań')}.` },
    ministerstwa: { name: 'Ustawa kaucyjna', icon: 'landmark', tone: 'navy', mult: 2.8, seals: tier => (tier >= 1 ? 1 : 0), absolute: true, maxTier: 5, counter: s => (s.buildings && s.buildings.ministerstwo) || 0, goal: tier => 1 + tier, desc: goal => `Posiadaj ${formatInt(goal)} ${plural(goal, 'ministerstwo', 'ministerstwa', 'ministerstw')} recyklingu.` },
    orbity: { name: 'Zsyp z orbity', icon: 'orbit', tone: 'indigo', mult: 3.2, absolute: true, maxTier: 4, counter: s => (s.buildings && s.buildings.orbita) || 0, goal: tier => 1 + tier, desc: goal => `Posiadaj ${formatInt(goal)} orbitalnych ${plural(goal, 'sortownię', 'sortownie', 'sortowni')}.` },
    multiwersa: { name: 'Zwroty z multiwersum', icon: 'infinity', tone: 'obsidian', mult: 4.0, seals: tier => 1, absolute: true, maxTier: 3, counter: s => (s.buildings && s.buildings.multiwersum) || 0, goal: tier => 1 + tier, desc: goal => `Posiadaj ${formatInt(goal)} ${plural(goal, 'kaucjomat multiwersalny', 'kaucjomaty multiwersalne', 'kaucjomatów multiwersalnych')}.` },
    roznorodnosc: { name: 'Kolekcja punktów zwrotu', icon: 'layers', tone: 'teal', mult: 1.8, absolute: true, maxTier: 7, counter: s => ownedTypes(), goal: tier => Math.min(BUILDINGS.length, 3 + tier), desc: goal => `Posiadaj ${formatInt(goal)} ${plural(goal, 'rodzaj', 'rodzaje', 'rodzajów')} punktów zwrotu.` },
    trofea: { name: 'Gabinet pełen trofeów', icon: 'trophy', tone: 'gold', mult: 1.6, seals: tier => (tier >= 3 ? 1 : 0), absolute: true, maxTier: 11, counter: s => achCount(), goal: tier => Math.min(ACHIEVEMENTS.length, 3 + 2 * tier), desc: goal => `Zdobądź ${formatInt(goal)} ${plural(goal, 'trofeum', 'trofea', 'trofeów')}.` },
    przywileje: { name: 'Posiedzenie Rady', icon: 'award', tone: 'wine', mult: 2.0, absolute: true, maxTier: 20, counter: s => s.perksBought || 0, goal: tier => Math.min(TOTAL_PERK_LEVELS, 1 + tier), desc: goal => `Kup ${formatInt(goal)} ${plural(goal, 'poziom przywileju', 'poziomy przywilejów', 'poziomów przywilejów')}.`, pool: s => (s.perksBought || 0) > 0 || s.prestigeCount > 0 },
    czas: { name: 'Czas przy zsypie', icon: 'clock', tone: 'indigo', mult: 1.0, maxTier: 20, counter: s => s.playTime || 0, goal: tier => Math.round(120 * Math.pow(1.75, tier)), desc: goal => `Spędź przy grze ${formatDuration(goal)}.` },
    automat: { name: 'Automat nie śpi', icon: 'bottle', tone: 'teal', mult: 1.5, maxTier: 20, counter: s => s.autoClicks || 0, goal: tier => 20 + 15 * tier, desc: goal => `Przyjmij ${formatInt(goal)} butelek automatycznie.`, pool: s => perkLevel('automat') > 0 },
    nocna: { name: 'Nocny utarg', icon: 'clock', tone: 'blue', mult: 1.6, maxTier: 20, counter: s => s.offlineEarned || 0, goal: tier => Math.max(1000, Math.round((incomePerSec(false) * 300 + 500) * Math.pow(1.5, tier))), desc: goal => `Zarób ${formatMoney(goal)} na nocnej zmianie.`, pool: s => (s.offlineEarned || 0) > 0 },
    zlecenia: { name: 'Biuro zleceń', icon: 'scroll', tone: 'gold', mult: 1.4, maxTier: 25, counter: s => s.contractsDone || 0, goal: tier => 3 + 2 * tier, desc: goal => `Ukończ ${formatInt(goal)} ${plural(goal, 'zlecenie', 'zlecenia', 'zleceń')} z rynku.` }
  };
  const CONTRACT_MAP = CONTRACT_TEMPLATES;

  /* ---------- Zadania nieskończone (∞) ---------- */
  const INFINITY_MAX_TIER = 999;
  const INFINITY_TASKS = [
    { id: 'inf_click', name: 'Seria bez końca', icon: 'hand', tone: 'gold', mult: 0.8, fmt: 'int', counter: s => s.totalClicks, goal: tier => Math.round(50 * Math.pow(1.5, tier)), desc: goal => `Przyjmij ${formatInt(goal)} opakowań w punktach zwrotu.` },
    { id: 'inf_earn', name: 'Kaucja bez końca', icon: 'coins', tone: 'green', mult: 1.0, fmt: 'money', counter: s => s.totalEarned, goal: tier => Math.max(1000, Math.round((incomePerSec(false) * 40 + 400) * Math.pow(1.3, tier))), desc: goal => `Przyjmij ${formatMoney(goal)} kaucji.` },
    { id: 'inf_build', name: 'Rozbudowa bez końca', icon: 'recycle', tone: 'teal', mult: 1.2, fmt: 'int', counter: s => s.buildingsBought || 0, goal: tier => Math.round(8 * Math.pow(1.35, tier)), desc: goal => `Kup ${formatInt(goal)} pojemników lub punktów zwrotu.` }
  ];
  const INFINITY_MAP = Object.fromEntries(INFINITY_TASKS.map(t => [t.id, t]));

  /* ---------- Zadania: cele rozwoju i wyzwania ---------- */
  const GOAL_CATS = [
    { id: 'start', label: 'Start' },
    { id: 'klik', label: 'Kliknięcia' },
    { id: 'klienci', label: 'Klienci i zdolności' },
    { id: 'budowa', label: 'Budowa i ulepszenia' },
    { id: 'kasa', label: 'Kasa i wpływy' },
    { id: 'prestiz', label: 'Prestiż' },
    { id: 'zlecenia', label: 'Zlecenia i trofea' },
    { id: 'inne', label: 'Automat i czas' }
  ];
  const GOALS = [
    // Start
    { id: 'g_first_click', cat: 'start', name: 'Pierwszy zwrot', desc: 'Przyjmij pierwsze opakowanie.', icon: 'hand', tone: 'gold', goal: 1, cur: s => s.totalClicks, reward: 0.6 },
    { id: 'g_click_10', cat: 'start', name: 'Rozkręcanie', desc: 'Przyjmij 10 opakowań.', icon: 'pointer', tone: 'clay', goal: 10, cur: s => s.totalClicks, reward: 0.7 },
    { id: 'g_first_building', cat: 'start', name: 'Pierwszy pojemnik', desc: 'Postaw 1 pojemnik na butelki.', icon: 'recycle', tone: 'green', goal: 1, cur: () => totalBuildings(), reward: 0.9 },
    { id: 'g_first_upgrade', cat: 'start', name: 'Pierwsza modernizacja', desc: 'Kup 1 ulepszenie.', icon: 'upgrade', tone: 'blue', goal: 1, cur: s => s.upgradesBoughtTotal || 0, reward: 1.1 },
    { id: 'g_first_golden', cat: 'start', name: 'Klient na start', desc: 'Złap pierwszego Klienta z opakowaniami.', icon: 'bag', tone: 'clay', goal: 1, cur: s => s.goldenClicked, reward: 1.2 },
    { id: 'g_first_ability', cat: 'start', name: 'Pierwsza zdolność', desc: 'Użyj dowolnej zdolności 1 raz.', icon: 'bolt', tone: 'indigo', goal: 1, cur: s => s.abilitiesUsed || 0, reward: 1.0 },
    // Kliknięcia
    { id: 'g_click_100', cat: 'klik', name: 'Setka zwrotów', desc: 'Przyjmij 100 opakowań.', icon: 'pointer', tone: 'gold', goal: 100, cur: s => s.totalClicks, reward: 1.1 },
    { id: 'g_click_1000', cat: 'klik', name: 'Tysiąc butelek', desc: 'Przyjmij 1 000 opakowań.', icon: 'spark', tone: 'gold', goal: 1000, cur: s => s.totalClicks, reward: 1.8 },
    { id: 'g_click_10000', cat: 'klik', name: 'Maszyna do zsypu', desc: 'Przyjmij 10 000 opakowań.', icon: 'bolt', tone: 'clay', goal: 10000, cur: s => s.totalClicks, reward: 3.0 },
    { id: 'g_combo_10', cat: 'klik', name: 'Rozpęd', desc: 'Zbij serię 10 zwrotów z rzędu.', icon: 'flame', tone: 'gold', goal: 10, cur: s => s.bestCombo || 0, reward: 0.9 },
    { id: 'g_combo_25', cat: 'klik', name: 'Nie do zatrzymania', desc: 'Zbij serię 25 zwrotów z rzędu.', icon: 'flame', tone: 'clay', goal: 25, cur: s => s.bestCombo || 0, reward: 1.4 },
    { id: 'g_combo_50', cat: 'klik', name: 'Petarda kaucyjna', desc: 'Zbij serię 50 zwrotów z rzędu.', icon: 'flame', tone: 'wine', goal: 50, cur: s => s.bestCombo || 0, reward: 2.2 },
    // Klienci i zdolności
    { id: 'g_ability_5', cat: 'klienci', name: 'Rozpędzony szturm', desc: 'Użyj dowolnej zdolności 5 razy.', icon: 'bolt', tone: 'indigo', goal: 5, cur: s => s.abilitiesUsed || 0, reward: 1.2 },
    { id: 'g_ability_25', cat: 'klienci', name: 'Zespół w akcji', desc: 'Użyj dowolnej zdolności 25 razy.', icon: 'megaphone', tone: 'clay', goal: 25, cur: s => s.abilitiesUsed || 0, reward: 2.0 },
    { id: 'g_ability_100', cat: 'klienci', name: 'Mistrz zmianowy', desc: 'Użyj dowolnej zdolności 100 razy.', icon: 'bolt', tone: 'wine', goal: 100, cur: s => s.abilitiesUsed || 0, reward: 3.5 },
    { id: 'g_advance_5', cat: 'klienci', name: 'Zaliczka na zbiórkę', desc: 'Użyj Zaliczki 5 razy.', icon: 'coins', tone: 'gold', goal: 5, cur: s => (s.abilityUses && s.abilityUses.advance) || 0, reward: 1.2 },
    { id: 'g_crowd_5', cat: 'klienci', name: 'Tłum pod bramą', desc: 'Użyj Tłumu klientów 5 razy.', icon: 'megaphone', tone: 'teal', goal: 5, cur: s => (s.abilityUses && s.abilityUses.crowd) || 0, reward: 1.3 },
    { id: 'g_golden_10', cat: 'klienci', name: 'Łowca siatek', desc: 'Złap 10 Klientów z opakowaniami.', icon: 'bag', tone: 'clay', goal: 10, cur: s => s.goldenClicked, reward: 1.4 },
    { id: 'g_golden_50', cat: 'klienci', name: 'Król klientów', desc: 'Złap 50 Klientów z opakowaniami.', icon: 'bag', tone: 'wine', goal: 50, cur: s => s.goldenClicked, reward: 2.3 },
    { id: 'g_crit_50', cat: 'klienci', name: 'Krytyczna seria', desc: 'Traf 50 krytycznych zwrotów.', icon: 'target', tone: 'wine', goal: 50, cur: s => s.crits, reward: 1.5 },
    { id: 'g_crit_500', cat: 'klienci', name: 'Oko do butelek', desc: 'Traf 500 krytycznych zwrotów.', icon: 'target', tone: 'gold', goal: 500, cur: s => s.crits, reward: 2.8 },
    // Budowa i ulepszenia
    { id: 'g_build_10', cat: 'budowa', name: 'Podwórko pojemników', desc: 'Kup 10 inwestycji.', icon: 'recycle', tone: 'green', goal: 10, cur: s => s.buildingsBought || 0, reward: 1.1 },
    { id: 'g_build_50', cat: 'budowa', name: 'Zielona dzielnica', desc: 'Kup 50 inwestycji.', icon: 'buildings', tone: 'teal', goal: 50, cur: s => s.buildingsBought || 0, reward: 1.8 },
    { id: 'g_build_200', cat: 'budowa', name: 'Sieć zwrotów', desc: 'Kup 200 inwestycji.', icon: 'buildings', tone: 'gold', goal: 200, cur: s => s.buildingsBought || 0, reward: 2.8 },
    { id: 'g_owned_25', cat: 'budowa', name: '25 punktów zwrotu', desc: 'Posiadaj 25 pojemników i punktów zwrotu.', icon: 'layers', tone: 'green', goal: 25, cur: () => totalBuildings(), reward: 1.2 },
    { id: 'g_owned_100', cat: 'budowa', name: 'Setka punktów', desc: 'Posiadaj 100 pojemników i punktów zwrotu.', icon: 'layers', tone: 'teal', goal: 100, cur: () => totalBuildings(), reward: 2.2 },
    { id: 'g_owned_500', cat: 'budowa', name: 'Miasto pojemników', desc: 'Posiadaj 500 pojemników i punktów zwrotu.', icon: 'layers', tone: 'gold', goal: 500, cur: () => totalBuildings(), reward: 3.8 },
    { id: 'g_types_6', cat: 'budowa', name: 'Sześć rodzajów', desc: 'Posiadaj 6 różnych typów inwestycji.', icon: 'buildings', tone: 'blue', goal: 6, cur: () => ownedTypes(), reward: 1.9 },
    { id: 'g_up_5', cat: 'budowa', name: 'Kolekcjoner ulepszeń', desc: 'Kup 5 ulepszeń.', icon: 'folder', tone: 'blue', goal: 5, cur: s => s.upgradesBoughtTotal || 0, reward: 1.2 },
    { id: 'g_up_15', cat: 'budowa', name: 'Architekt sieci', desc: 'Kup 15 ulepszeń.', icon: 'upgrade', tone: 'indigo', goal: 15, cur: s => s.upgradesBoughtTotal || 0, reward: 2.0 },
    { id: 'g_up_all', cat: 'budowa', name: 'Komplet modernizacji', desc: 'Kup wszystkie 25 ulepszeń.', icon: 'award', tone: 'gold', goal: UPGRADES.length, cur: s => s.upgradesBoughtTotal || 0, reward: 4.0, seals: 1 },
    { id: 'g_up_50', cat: 'budowa', name: 'Modernizacja bez końca', desc: 'Kup łącznie 50 ulepszeń (liczą się wszystkie rundy).', icon: 'upgrade', tone: 'clay', goal: 50, cur: s => s.upgradesBoughtTotal || 0, reward: 2.5 },
    // Kasa i wpływy
    { id: 'g_earn_1000', cat: 'kasa', name: 'Pierwsza tysiącka', desc: 'Przyjmij zwroty warte łącznie 1 000 zł.', icon: 'wallet', tone: 'gold', goal: 1000, cur: s => s.totalEarned, reward: 0.8, fmt: 'money' },
    { id: 'g_earn_100k', cat: 'kasa', name: 'Gruby utarg', desc: 'Przyjmij zwroty warte łącznie 100 000 zł.', icon: 'coins', tone: 'gold', goal: 100000, cur: s => s.totalEarned, reward: 1.6, fmt: 'money' },
    { id: 'g_earn_1m', cat: 'kasa', name: 'Milion z butelek', desc: 'Przyjmij zwroty warte łącznie 1 000 000 zł.', icon: 'diamond', tone: 'green', goal: 1000000, cur: s => s.totalEarned, reward: 2.0, seals: 1, fmt: 'money' },
    { id: 'g_earn_1b', cat: 'kasa', name: 'Miliard kaucji', desc: 'Przyjmij zwroty warte łącznie 1 000 000 000 zł.', icon: 'crown', tone: 'gold', goal: 1000000000, cur: s => s.totalEarned, reward: 2.8, seals: 2, fmt: 'money' },
    { id: 'g_income_1k', cat: 'kasa', name: 'Stabilny dochód', desc: 'Osiągnij 1 000 zł/s wpływów.', icon: 'chart', tone: 'teal', goal: 1000, cur: () => incomePerSec(false), reward: 2.0, fmt: 'rate' },
    { id: 'g_income_1m', cat: 'kasa', name: 'Potęga wpływów', desc: 'Osiągnij 1 000 000 zł/s wpływów.', icon: 'chart', tone: 'gold', goal: 1000000, cur: () => incomePerSec(false), reward: 3.5, seals: 1, fmt: 'rate' },
    { id: 'g_offline_10k', cat: 'kasa', name: 'Nocna zmiana', desc: 'Zarób łącznie 10 000 zł, gdy Cię nie ma.', icon: 'clock', tone: 'indigo', goal: 10000, cur: s => s.offlineEarned || 0, reward: 1.5, fmt: 'money' },
    // Prestiż
    { id: 'g_ipo_1', cat: 'prestiz', name: 'Debiut giełdowy', desc: 'Przeprowadź pierwsze IPO.', icon: 'ipo', tone: 'green', goal: 1, cur: s => s.prestigeCount, reward: 1.8, seals: 1 },
    { id: 'g_ipo_3', cat: 'prestiz', name: 'Trzy emisje', desc: 'Przeprowadź 3 IPO.', icon: 'chart', tone: 'green', goal: 3, cur: s => s.prestigeCount, reward: 2.4, seals: 1 },
    { id: 'g_ipo_10', cat: 'prestiz', name: 'Giełdowy weteran', desc: 'Przeprowadź 10 IPO.', icon: 'crown', tone: 'gold', goal: 10, cur: s => s.prestigeCount, reward: 3.5, seals: 2 },
    { id: 'g_seals_10', cat: 'prestiz', name: 'Skarbiec kapsli', desc: 'Zdobądź łącznie 10 Złotych Kapsli.', icon: 'cap', tone: 'gold', goal: 10, cur: s => (s.seals || 0) + (s.sealsSpent || 0), reward: 2.2, seals: 1 },
    { id: 'g_perks_10', cat: 'prestiz', name: 'Rada w komplecie', desc: 'Kup 10 poziomów przywilejów Rady Nadzorczej.', icon: 'award', tone: 'wine', goal: 10, cur: s => s.perksBought || 0, reward: 2.5, seals: 1 },
    { id: 'g_perks_all', cat: 'prestiz', name: 'Wszechmocna Rada', desc: 'Kup wszystkie 23 poziomy przywilejów.', icon: 'award', tone: 'gold', goal: TOTAL_PERK_LEVELS, cur: s => s.perksBought || 0, reward: 4.0, seals: 2 },
    // Zlecenia i trofea
    { id: 'g_contracts_5', cat: 'zlecenia', name: 'Zleceniobiorca', desc: 'Ukończ 5 zleceń z rynku.', icon: 'scroll', tone: 'gold', goal: 5, cur: s => s.contractsDone || 0, reward: 1.3 },
    { id: 'g_contracts_25', cat: 'zlecenia', name: 'Biuro zleceń', desc: 'Ukończ 25 zleceń z rynku.', icon: 'scroll', tone: 'clay', goal: 25, cur: s => s.contractsDone || 0, reward: 2.2 },
    { id: 'g_daily_5', cat: 'zlecenia', name: 'Codzienny rytuał', desc: 'Odbierz 5 wyzwań dnia.', icon: 'gift', tone: 'green', goal: 5, cur: s => s.dailyQuestsDone || 0, reward: 1.5 },
    { id: 'g_weekly_3', cat: 'zlecenia', name: 'Tygodniowy zapaleniec', desc: 'Ukończ 3 wyzwania tygodnia.', icon: 'gift', tone: 'teal', goal: 3, cur: s => s.weeklyQuestsDone || 0, reward: 2.0, seals: 1 },
    { id: 'g_trophies_10', cat: 'zlecenia', name: 'Gabinet pełen trofeów', desc: 'Zdobądź 10 trofeów.', icon: 'trophy', tone: 'gold', goal: 10, cur: () => achCount(), reward: 1.6 },
    { id: 'g_trophies_all', cat: 'zlecenia', name: 'Legenda trofeów', desc: 'Zdobądź wszystkie 25 trofeów.', icon: 'trophy', tone: 'gold', goal: ACHIEVEMENTS.length, cur: () => achCount(), reward: 4.0, seals: 2 },
    // Automat i czas
    { id: 'g_auto_100', cat: 'inne', name: 'Automat w akcji', desc: 'Przyjmij 100 butelek automatycznie (przywilej Automat zwrotny).', icon: 'bottle', tone: 'teal', goal: 100, cur: s => s.autoClicks || 0, reward: 1.6 },
    { id: 'g_play_1h', cat: 'inne', name: 'Godzina przy zsypie', desc: 'Graj łącznie przez 1 godzinę.', icon: 'clock', tone: 'indigo', goal: 3600, cur: s => s.playTime || 0, reward: 1.4, fmt: 'time' }
  ];
  const GOAL_MAP = Object.fromEntries(GOALS.map(g => [g.id, g]));

  const WEEK_MS = 7 * 24 * 3600 * 1000;
  const DAILY_QUEST_COUNT = 3;
  const WEEKLY_QUEST_COUNT = 3;
  const QUEST_TEMPLATES = {
    q_click: { name: 'Ręce w ruchu', icon: 'pointer', tone: 'gold', mult: 0.7, counter: s => s.totalClicks, goal: (w, c) => Math.round((w ? 350 : 45) * (1 + Math.min(c - 1, 15) * 0.1)), desc: g => `Wykonaj ${formatInt(g)} kliknięć.` },
    q_build: { name: 'Nowe pojemniki', icon: 'recycle', tone: 'green', mult: 1.1, counter: s => s.buildingsBought || 0, goal: (w, c) => Math.round((w ? 14 : 3) * (1 + Math.min(c - 1, 15) * 0.08)), desc: g => `Kup ${formatInt(g)} ${plural(g, 'inwestycję', 'inwestycje', 'inwestycji')}.` },
    q_earn: { name: 'Dzisiejszy utarg', icon: 'coins', tone: 'gold', mult: 0.9, fmt: 'money', counter: s => s.totalEarned, goal: (w, c, now) => Math.round(Math.max(w ? 15000 : 450, incomePerSec(false) * (w ? 900 : 120) + (w ? 5000 : 200)) * (1 + Math.min(c - 1, 15) * 0.08)), desc: g => `Przyjmij ${formatMoney(g)} kaucji.` },
    q_upgrade: { name: 'Modernizacja na już', icon: 'upgrade', tone: 'blue', mult: 1.3, counter: s => s.upgradesBoughtTotal || 0, goal: (w, c) => w ? 2 : 1, desc: g => `Kup ${formatInt(g)} ${plural(g, 'ulepszenie', 'ulepszenia', 'ulepszeń')}.` },
    q_golden: { name: 'Na klienta czeka się z siatką', icon: 'bag', tone: 'clay', mult: 1.6, counter: s => s.goldenClicked, goal: (w) => w ? 4 : 1, desc: g => `Złap ${formatInt(g)} ${plural(g, 'Klienta z opakowaniami', 'Klientów z opakowaniami', 'Klientów z opakowaniami')}.` },
    q_ability: { name: 'Zdolności w akcji', icon: 'bolt', tone: 'indigo', mult: 1.2, counter: s => s.abilitiesUsed || 0, goal: (w, c) => Math.round((w ? 8 : 2) * (1 + Math.min(c - 1, 15) * 0.08)), desc: g => `Użyj dowolnej zdolności ${formatInt(g)} razy.` },
    q_crit: { name: 'Krytyczne trafienia', icon: 'target', tone: 'wine', mult: 1.1, counter: s => s.crits, goal: (w, c) => Math.round((w ? 25 : 5) * (1 + Math.min(c - 1, 15) * 0.08)), desc: g => `Traf ${formatInt(g)} krytycznych zwrotów.` },
    q_combo: { name: 'Seria zwrotów', icon: 'flame', tone: 'clay', mult: 1.2, absolute: true, counter: s => s.bestCombo || 0, goal: (w) => w ? 30 : 12, desc: g => `Zbij serię ${formatInt(g)} zwrotów z rzędu.` },
    q_contract: { name: 'Zleceniowa gorączka', icon: 'scroll', tone: 'gold', mult: 1.4, counter: s => s.contractsDone || 0, goal: (w, c) => w ? 4 : 1, desc: g => `Ukończ ${formatInt(g)} ${plural(g, 'zlecenie', 'zlecenia', 'zleceń')} z rynku.` },
    q_play: { name: 'Dyżur przy zsypie', icon: 'clock', tone: 'blue', mult: 0.8, fmt: 'time', counter: s => s.playTime || 0, goal: (w, c) => w ? 900 : 180, desc: g => `Graj łącznie przez ${formatDuration(g)}.` },
    q_auto: { name: 'Automat przyjmuje', icon: 'bottle', tone: 'teal', mult: 1.3, counter: s => s.autoClicks || 0, goal: (w, c) => w ? 180 : 25, desc: g => `Przyjmij ${formatInt(g)} butelek automatycznie.`, pool: s => perkLevel('automat') > 0 },
    q_perks: { name: 'Uchwała Rady', icon: 'award', tone: 'wine', mult: 1.8, absolute: true, counter: s => s.perksBought || 0, goal: () => 1, desc: g => `Kup ${formatInt(g)} poziom przywileju Rady Nadzorczej.`, pool: (s, kind) => kind === 'weekly' && s.prestigeCount >= 1 }
  };
  const QUEST_MAP = QUEST_TEMPLATES;

  /* ---------- Formatowanie ---------- */
  const NF0 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });
  const NF1 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 1 });
  const NF2 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 2 });
  const NF2F = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const UNITS = [[1e15, 'bld'], [1e12, 'bln'], [1e9, 'mld'], [1e6, 'mln']];

  function formatCompact(n) {
    if (n >= 1e18) return new Intl.NumberFormat('pl-PL', { notation: 'scientific', maximumFractionDigits: 2 }).format(n);
    for (const [v, s] of UNITS) {
      if (n >= v) {
        const x = n / v;
        const dec = x >= 100 ? 0 : x >= 10 ? 1 : 2;
        return new Intl.NumberFormat('pl-PL', { maximumFractionDigits: dec }).format(x) + '\u00a0' + s;
      }
    }
    return NF0.format(n);
  }
  function formatInt(n) {
    const v = Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
    return v >= 1e6 ? formatCompact(v) : NF0.format(v);
  }
  function formatMoneyValue(n) {
    if (!Number.isFinite(n) || n <= 0) return '0';
    if (n >= 1e6) return formatCompact(n);
    if (n >= 1000) return NF0.format(n);
    return NF2.format(n);
  }
  function formatMoney(n) { return formatMoneyValue(n) + '\u00a0zł'; }
  function formatRate(rate) {
    if (!Number.isFinite(rate) || rate <= 0) return '0\u00a0zł/s';
    let v;
    if (rate >= 1e6) v = formatCompact(rate);
    else if (rate >= 1000) v = NF0.format(rate);
    else if (rate >= 100) v = NF2.format(rate);
    else v = NF2.format(rate);
    return v + '\u00a0zł/s';
  }
  function formatMult(m) {
    if (m >= 1e6) return formatCompact(m);
    if (m >= 1000) return NF0.format(m);
    if (m >= 100) return NF1.format(m);
    return NF2F.format(m);
  }
  function formatTimes(m) {
    if (m >= 1e6) return '×' + formatCompact(m);
    if (Number.isInteger(m)) return '×' + NF0.format(m);
    return '×' + NF2.format(m);
  }
  function plural(n, one, few, many) {
    const a = Math.abs(n) % 100;
    const b = a % 10;
    if (a === 1) return one;
    if (b >= 2 && b <= 4 && (a < 12 || a > 14)) return few;
    return many;
  }
  function formatDuration(sec) {
    sec = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
    if (sec < 60) return `${sec} s`;
    const m = Math.floor(sec / 60);
    if (m < 60) { const s = sec % 60; return s ? `${m} min ${s} s` : `${m} min`; }
    const h = Math.floor(m / 60);
    if (h < 24) { const rm = m % 60; return rm ? `${h} godz. ${rm} min` : `${h} godz.`; }
    const d = Math.floor(h / 24);
    const rh = h % 24;
    return `${d} ${plural(d, 'dzień', 'dni', 'dni')}${rh ? ` ${rh} godz.` : ''}`;
  }
  function formatOfflineDuration(sec) {
    sec = Math.max(0, Math.floor(sec));
    if (sec < 60) return `${sec} ${plural(sec, 'sekundę', 'sekundy', 'sekund')}`;
    const m = Math.floor(sec / 60);
    if (m < 60) return `${m} ${plural(m, 'minutę', 'minuty', 'minut')}`;
    const h = Math.floor(m / 60);
    const rm = m % 60;
    return `${h} ${plural(h, 'godzinę', 'godziny', 'godzin')}${rm ? ` ${rm} ${plural(rm, 'minutę', 'minuty', 'minut')}` : ''}`;
  }
  function sharesGain(runEarned) {
    if (runEarned < PRESTIGE_MIN) return 0;
    return Math.floor(5 * Math.sqrt(runEarned / PRESTIGE_MIN));
  }
  function sharesLabel(n) { return `${formatInt(n)} ${plural(n, 'akcja', 'akcje', 'akcji')}`; }
  function sealsGain(runEarned) {
    if (runEarned < PRESTIGE_MIN) return 0;
    return Math.floor(SEAL_BASE_BONUS * Math.sqrt(runEarned / PRESTIGE_MIN));
  }
  function sealsLabel(n) { return `${formatInt(n)} ${plural(n, 'kapsel', 'kapsle', 'kapsli')}`; }

  /* ---------- Stan i obliczenia ---------- */
  let state = null;
  let announcedRank = 0;
  let lastClickSoundAt = 0;
  let clickSoundCombo = 0;
  let lastTickAt = Date.now();
  let lastSavedAt = 0;
  let boostWasActive = '';
  let saveFlashTimer = null;
  let tickHandle = null;
  let combo = 0;
  let comboLastAt = 0;
  let autoTimer = 0;

  function freshState(now = Date.now()) {
    return {
      v: 1,
      cash: 0, totalEarned: 0, runEarned: 0,
      totalClicks: 0, crits: 0,
      buildings: {}, upgrades: {}, achievements: {},
      shares: 0, seals: 0, sealsSpent: 0, prestigeCount: 0, bestRun: 0,
      perks: {}, perksBought: 0,
      abilityReadyAt: { surge: 0, crowd: 0, advance: 0 },
      abilityUses: { surge: 0, crowd: 0, advance: 0 }, abilitiesUsed: 0,
      bestCombo: 0, autoClicks: 0,
      buildingsBought: 0, upgradesBoughtTotal: 0,
      contracts: [], contractTiers: {}, contractsDone: 0, dailyClaimedAt: 0,
      infinityTasks: [], infinityDone: 0,
      goalsClaimed: {}, goalsDone: 0,
      dailyBoard: null, weeklyBoard: null, dailyQuestsDone: 0, weeklyQuestsDone: 0,
      playTime: 0, goldenClicked: 0, offlineEarned: 0,
      boostUntil: 0, clickBurstUntil: 0, incomeBurstUntil: 0, surgeUntil: 0, crowdUntil: 0,
      goldenNextAt: now + 30000, goldenUntil: 0, goldenType: 'walizka', goldenX: 20, goldenY: 26,
      sound: true, buyMode: 1, tab: 'invest',
      startedAt: now, lastSeen: now, lastSaved: now
    };
  }

  function toNumber(v, fallback = 0, min = 0) {
    const n = Number(v);
    return Number.isFinite(n) && n >= min ? n : fallback;
  }

  function sanitizeLoaded(data, now) {
    const s = freshState(now);
    if (!data || typeof data !== 'object') return s;
    s.cash = toNumber(data.cash, 0);
    s.totalEarned = toNumber(data.totalEarned, 0);
    s.runEarned = toNumber(data.runEarned, 0);
    s.totalClicks = Math.floor(toNumber(data.totalClicks, 0));
    s.crits = Math.floor(toNumber(data.crits, 0));
    s.totalEarned = Math.max(s.totalEarned, s.runEarned);
    s.shares = Math.floor(toNumber(data.shares, 0));
    s.seals = Math.floor(toNumber(data.seals, 0));
    s.sealsSpent = Math.floor(toNumber(data.sealsSpent, 0));
    s.prestigeCount = Math.floor(toNumber(data.prestigeCount, 0));
    s.bestRun = toNumber(data.bestRun, 0);
    s.playTime = toNumber(data.playTime, 0);
    s.goldenClicked = Math.floor(toNumber(data.goldenClicked, 0));
    s.offlineEarned = toNumber(data.offlineEarned, 0);
    s.boostUntil = toNumber(data.boostUntil, 0);
    s.clickBurstUntil = toNumber(data.clickBurstUntil, 0);
    s.incomeBurstUntil = toNumber(data.incomeBurstUntil, 0);
    s.surgeUntil = toNumber(data.surgeUntil, 0);
    s.crowdUntil = toNumber(data.crowdUntil, 0);
    s.goldenNextAt = toNumber(data.goldenNextAt, now + 30000);
    s.goldenUntil = toNumber(data.goldenUntil, 0);
    s.goldenType = GOLDEN_TYPES[data.goldenType] ? data.goldenType : 'walizka';
    s.goldenX = Math.min(60, Math.max(0, toNumber(data.goldenX, 20)));
    s.goldenY = Math.min(70, Math.max(0, toNumber(data.goldenY, 26)));
    s.bestCombo = Math.floor(toNumber(data.bestCombo, 0));
    s.autoClicks = Math.floor(toNumber(data.autoClicks, 0));
    s.contractsDone = Math.floor(toNumber(data.contractsDone, 0));
    s.infinityDone = Math.floor(toNumber(data.infinityDone, 0));
    s.dailyClaimedAt = Math.min(now, Math.floor(toNumber(data.dailyClaimedAt, 0)));
    s.goalsDone = Math.floor(toNumber(data.goalsDone, 0));
    s.dailyQuestsDone = Math.floor(toNumber(data.dailyQuestsDone, 0));
    s.weeklyQuestsDone = Math.floor(toNumber(data.weeklyQuestsDone, 0));
    s.sound = data.sound !== false;
    s.buyMode = [1, 10, 'max'].includes(data.buyMode) ? data.buyMode : 1;
    s.tab = TABS.includes(data.tab) ? data.tab : 'invest';
    s.startedAt = toNumber(data.startedAt, now);
    s.lastSeen = Math.min(now, toNumber(data.lastSeen, now));
    s.lastSaved = toNumber(data.lastSaved, now);

    s.buildings = {};
    if (data.buildings && typeof data.buildings === 'object') {
      for (const b of BUILDINGS) {
        const n = Math.floor(toNumber(data.buildings[b.id], 0));
        if (n > 0) s.buildings[b.id] = Math.min(n, 1e9);
      }
    }
    s.upgrades = {};
    if (data.upgrades && typeof data.upgrades === 'object') {
      for (const u of UPGRADES) if (data.upgrades[u.id]) s.upgrades[u.id] = true;
    }
    s.achievements = {};
    if (data.achievements && typeof data.achievements === 'object') {
      for (const a of ACHIEVEMENTS) if (data.achievements[a.id]) s.achievements[a.id] = true;
    }

    if (data.buildingsBought == null) {
      s.buildingsBought = Object.values(s.buildings).reduce((sum, n) => sum + n, 0);
    } else {
      s.buildingsBought = Math.floor(toNumber(data.buildingsBought, 0));
    }
    if (data.upgradesBoughtTotal == null) {
      s.upgradesBoughtTotal = Object.keys(s.upgrades).length;
    } else {
      s.upgradesBoughtTotal = Math.floor(toNumber(data.upgradesBoughtTotal, 0));
    }

    s.perks = {};
    if (data.perks && typeof data.perks === 'object') {
      for (const p of PERKS) {
        const n = Math.min(p.max, Math.floor(toNumber(data.perks[p.id], 0)));
        if (n > 0) s.perks[p.id] = n;
      }
    }
    if (data.perksBought == null) {
      s.perksBought = Object.values(s.perks).reduce((sum, n) => sum + n, 0);
    } else {
      s.perksBought = Math.floor(toNumber(data.perksBought, 0));
    }

    s.abilityReadyAt = {};
    s.abilityUses = {};
    let usedSum = 0;
    for (const a of ABILITIES) {
      const ready = toNumber(data.abilityReadyAt && data.abilityReadyAt[a.id], 0);
      s.abilityReadyAt[a.id] = Math.min(ready, now + a.cooldown * 1000);
      const uses = Math.floor(toNumber(data.abilityUses && data.abilityUses[a.id], 0));
      s.abilityUses[a.id] = uses;
      usedSum += uses;
    }
    s.abilitiesUsed = data.abilitiesUsed == null ? usedSum : Math.floor(toNumber(data.abilitiesUsed, 0));

    s.contractTiers = {};
    if (data.contractTiers && typeof data.contractTiers === 'object') {
      for (const id of Object.keys(CONTRACT_TEMPLATES)) {
        const n = Math.floor(toNumber(data.contractTiers[id], 0));
        if (n > 0) s.contractTiers[id] = Math.min(n, 999);
      }
    }
    s.contracts = [];
    if (Array.isArray(data.contracts)) {
      for (const c of data.contracts) {
        if (s.contracts.length >= CONTRACT_SLOTS) break;
        if (!c || typeof c !== 'object') continue;
        const tpl = CONTRACT_TEMPLATES[c.tpl];
        if (!tpl) continue;
        const tier = Math.floor(toNumber(c.tier, 0));
        if (tier < 0 || tier > 999) continue;
        const base = toNumber(c.base, 0);
        const goal = Math.max(1, toNumber(c.goal, 1));
        s.contracts.push({ tpl: c.tpl, tier, base: tpl.absolute ? 0 : base, goal });
        s.contractTiers[c.tpl] = Math.max(s.contractTiers[c.tpl] || 0, tier);
      }
    }
    s.infinityTasks = [];
    if (Array.isArray(data.infinityTasks)) {
      const seenInf = new Set();
      for (const c of data.infinityTasks) {
        if (!c || typeof c !== 'object') continue;
        const tpl = INFINITY_MAP[c.id];
        if (!tpl || seenInf.has(c.id)) continue;
        const tier = clamp(Math.floor(toNumber(c.tier, 0)), 0, INFINITY_MAX_TIER);
        const base = tpl.absolute ? 0 : Math.max(0, toNumber(c.base, 0));
        const rawGoal = Math.floor(toNumber(c.goal, 0));
        const goal = rawGoal > 0 ? rawGoal : infinityGoalFor(c.id, tier);
        s.infinityTasks.push({ id: c.id, tier, base, goal });
        seenInf.add(c.id);
      }
    }
    s.goalsClaimed = {};
    if (data.goalsClaimed && typeof data.goalsClaimed === 'object') {
      for (const g of GOALS) if (data.goalsClaimed[g.id]) s.goalsClaimed[g.id] = true;
    }
    if (data.goalsDone == null) s.goalsDone = Object.keys(s.goalsClaimed).length;
    s.dailyBoard = sanitizeQuestBoard(data.dailyBoard, 'daily', now);
    s.weeklyBoard = sanitizeQuestBoard(data.weeklyBoard, 'weekly', now);
    return s;
  }

  function loadState() {
    const now = Date.now();
    let raw = null;
    try { raw = localStorage.getItem(SAVE_KEY); } catch (err) { raw = null; }
    if (!raw) return { state: freshState(now), returning: false };
    try {
      const data = JSON.parse(raw);
      return { state: sanitizeLoaded(data, now), returning: true };
    } catch (err) {
      return { state: freshState(now), returning: false };
    }
  }

  function saveGame(indicate = false) {
    if (!state) return;
    const now = Date.now();
    state.lastSeen = now;
    state.lastSaved = now;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (err) { /* pamięć może być zablokowana */ }
    lastSavedAt = now;
    if (indicate) flashSaveState();
  }

  function flashSaveState() {
    if (!els.saveState) return;
    els.saveState.classList.add('is-saving');
    clearTimeout(saveFlashTimer);
    saveFlashTimer = setTimeout(() => els.saveState.classList.remove('is-saving'), 420);
  }

  function owned(id) { return state.buildings[id] || 0; }
  function totalBuildings() {
    let n = 0;
    for (const b of BUILDINGS) n += state.buildings[b.id] || 0;
    return n;
  }
  function ownedTypes() {
    let n = 0;
    for (const b of BUILDINGS) if ((state.buildings[b.id] || 0) > 0) n++;
    return n;
  }
  function upgradesBought() {
    let n = 0;
    for (const u of UPGRADES) if (state.upgrades[u.id]) n++;
    return n;
  }
  function achCount() {
    let n = 0;
    for (const a of ACHIEVEMENTS) if (state.achievements[a.id]) n++;
    return n;
  }

  const START_CASH_LEVELS = [0, 500, 5000, 50000, 500000, 5000000];
  const START_OKIENKA_LEVELS = [0, 1, 3, 6];
  const OFFLINE_RATE_LEVELS = [0.35, 0.45, 0.55, 0.65];
  const OFFLINE_CAP_HOURS = [8, 10, 12, 16];

  function perkLevel(id) {
    const p = PERK_MAP[id];
    if (!p) return 0;
    return Math.max(0, Math.min(p.max, Math.floor(toNumber(state.perks[id], 0))));
  }
  function startCashFor(level) { return START_CASH_LEVELS[Math.max(0, Math.min(5, level))]; }
  function startCash() { return startCashFor(perkLevel('goracy_start')); }
  function startOkienka() { return START_OKIENKA_LEVELS[Math.max(0, Math.min(3, perkLevel('otwarcie_okien')))]; }
  function offlineRate() { return OFFLINE_RATE_LEVELS[Math.max(0, Math.min(3, perkLevel('nocna_zmiana')))]; }
  function offlineCapSec() { return OFFLINE_CAP_HOURS[Math.max(0, Math.min(3, perkLevel('nocna_zmiana')))] * 3600; }
  function goldenBonusSec() { return 4 * perkLevel('zlote_kontakty'); }
  function goldenCdMult() { return Math.pow(0.9, perkLevel('zlote_kontakty')); }
  function perkValueText(p, lvl) {
    switch (p.id) {
      case 'goracy_start': return lvl > 0 ? `Start z ${formatMoney(startCashFor(lvl))}` : 'Start bez gotówki';
      case 'otwarcie_okien': return lvl > 0 ? `Start z ${lvl} ${plural(lvl, 'pojemnikiem', 'pojemnikami', 'pojemnikami')}` : 'Start bez pojemników';
      case 'zlote_rece': return `Kliknięcia ×${formatInt(Math.pow(2, lvl))}`;
      case 'nocna_zmiana': return `Offline ${Math.round(OFFLINE_RATE_LEVELS[Math.min(3, lvl)] * 100)}% · limit ${OFFLINE_CAP_HOURS[Math.min(3, lvl)]} h`;
      case 'zlote_kontakty': return lvl > 0 ? `Czas premii +${4 * lvl} s · klienci ${Math.round(Math.pow(0.9, lvl) * 100)}% częściej` : 'Premie i częstotliwość bez zmian';
      case 'automat': return lvl > 0 ? 'Butelkomat przyjmuje 1 szt./s' : 'Ręczne przyjmowanie zwrotów';
      case 'dywidenda': return lvl > 0 ? `Wpływy ×${formatMult(Math.pow(1.1, lvl))}` : 'Wpływy ×1,00';
      default: return '';
    }
  }
  function perkLevelsBought() {
    let n = 0;
    for (const p of PERKS) n += perkLevel(p.id);
    return n;
  }
  function buildingUpgradeMult(id) {
    let m = 1;
    for (const u of UPGRADES) {
      if (u.effect.type === 'building' && u.effect.target === id && state.upgrades[u.id]) m *= u.effect.mult;
    }
    return m;
  }
  function clickUpgradeMult() {
    let m = 1;
    for (const u of UPGRADES) {
      if (u.effect.type === 'click' && state.upgrades[u.id]) m *= u.effect.mult;
    }
    return m;
  }
  function globalUpgradeMult() {
    let m = 1;
    for (const u of UPGRADES) {
      if (u.effect.type === 'global' && state.upgrades[u.id]) m *= u.effect.mult;
    }
    return m;
  }
  function globalMult() {
    return (1 + state.shares * SHARE_BONUS) * globalUpgradeMult() * (1 + achCount() * ACH_BONUS) * Math.pow(1.1, perkLevel('dywidenda'));
  }
  function boostMult() { return state.boostUntil > Date.now() ? BOOST_MULT : 1; }
  function clickBurstMult() { return state.clickBurstUntil > Date.now() ? 8 : 1; }
  function incomeBurstMult() { return state.incomeBurstUntil > Date.now() ? 6 : 1; }
  function surgeMult() { return state.surgeUntil > Date.now() ? 7 : 1; }
  function crowdMult() { return state.crowdUntil > Date.now() ? 5 : 1; }
  function incomeBoostMult() { return boostMult() * crowdMult() * incomeBurstMult(); }
  function clickBoostMult() { return boostMult() * surgeMult() * clickBurstMult(); }
  function rawBuildingIncome() {
    let total = 0;
    for (const b of BUILDINGS) {
      const n = state.buildings[b.id] || 0;
      if (n > 0) total += n * b.baseRate * BASE_VALUE_MULT * buildingUpgradeMult(b.id);
    }
    return total;
  }
  function incomePerSec(includeBoost = true) {
    return rawBuildingIncome() * globalMult() * (includeBoost ? incomeBoostMult() : 1);
  }
  function clickPower(includeBoost = true) {
    const base = BASE_VALUE_MULT * clickUpgradeMult() + CLICK_SYNERGY * rawBuildingIncome();
    return base * Math.pow(2, perkLevel('zlote_rece')) * globalMult() * (includeBoost ? clickBoostMult() : 1);
  }
  function comboMult() { return 1 + Math.min(combo, COMBO_CAP) * COMBO_STEP; }
  function activeIncomeSig(now = Date.now()) {
    return `${state.boostUntil > now ? 1 : 0}${state.crowdUntil > now ? 1 : 0}${state.incomeBurstUntil > now ? 1 : 0}`;
  }
  function pruneExpiredBuffs(now = Date.now()) {
    if (state.boostUntil && state.boostUntil <= now) state.boostUntil = 0;
    if (state.clickBurstUntil && state.clickBurstUntil <= now) state.clickBurstUntil = 0;
    if (state.incomeBurstUntil && state.incomeBurstUntil <= now) state.incomeBurstUntil = 0;
    if (state.surgeUntil && state.surgeUntil <= now) state.surgeUntil = 0;
    if (state.crowdUntil && state.crowdUntil <= now) state.crowdUntil = 0;
    if (combo > 0 && now - comboLastAt > COMBO_WINDOW_MS) combo = 0;
  }
  function abilityAdvanceAmount() {
    return Math.max(incomePerSec(false) * 45, clickPower(false) * 30, 100);
  }
  function epsFor(n) { return Math.max(1e-7, Math.abs(n) * 1e-12); }
  function canAfford(cost) { return state.cash + epsFor(state.cash) >= cost; }
  function costForN(b, n, ownedCount = owned(b.id)) {
    const first = b.baseCost * Math.pow(GROWTH, ownedCount);
    return first * (Math.pow(GROWTH, n) - 1) / (GROWTH - 1);
  }
  function maxAffordable(b) {
    const o = owned(b.id);
    const first = b.baseCost * Math.pow(GROWTH, o);
    if (!canAfford(first)) return 0;
    const ratio = 1 + state.cash * (GROWTH - 1) / first;
    let n = Math.floor(Math.log(ratio) / Math.log(GROWTH));
    n = Math.min(n, MAX_BUY);
    while (n > 0 && costForN(b, n, o) > state.cash + epsFor(state.cash)) n--;
    while (n < MAX_BUY && costForN(b, n + 1, o) <= state.cash + epsFor(state.cash)) n++;
    return Math.max(0, n);
  }
  function buildingUnlocked(b) {
    return !b.req || owned(b.req.id) >= b.req.count || owned(b.id) > 0;
  }
  function upgradeReqMet(u) {
    const r = u.req;
    if (r.type === 'clicks') return state.totalClicks >= r.count;
    if (r.type === 'building') return owned(r.target) >= r.count;
    if (r.type === 'totalBuildings') return totalBuildings() >= r.count;
    return false;
  }
  function reqInfo(u) {
    const r = u.req;
    if (r.type === 'clicks') {
      return { text: `Kliknij ${formatInt(r.count)} razy`, cur: Math.min(state.totalClicks, r.count), goal: r.count, progressText: `${formatInt(Math.min(state.totalClicks, r.count))} / ${formatInt(r.count)}` };
    }
    if (r.type === 'building') {
      const b = BUILDING_MAP[r.target];
      return { text: `Posiadaj ${r.count} × ${b.short}`, cur: Math.min(owned(r.target), r.count), goal: r.count, progressText: `${formatInt(Math.min(owned(r.target), r.count))} / ${r.count}` };
    }
    return { text: `Posiadaj ${r.count} inwestycji łącznie`, cur: Math.min(totalBuildings(), r.count), goal: r.count, progressText: `${formatInt(Math.min(totalBuildings(), r.count))} / ${r.count}` };
  }
  function rankIndexFor(total) {
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) if (total >= RANKS[i].min) idx = i;
    return idx;
  }

  /* ---------- Audio (syntezowane, bez plików) ---------- */
  let audioCtx = null;
  let masterGain = null;

  function ensureAudio() {
    if (!state || !state.sound) return null;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.5;
        masterGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch (err) { return null; }
  }

  function tone(freq, opts = {}) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const { end = 0, dur = 0.12, type = 'sine', gain = 0.05, delay = 0 } = opts;
    try {
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(30, freq), t0);
      if (end) osc.frequency.exponentialRampToValueAtTime(Math.max(30, end), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + Math.min(0.014, dur * 0.3));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (err) { /* audio nie może wywrócić gry */ }
  }

  function sfxClick(crit = false) {
    const now = performance.now();
    if (now - lastClickSoundAt > 850) clickSoundCombo = 0; else clickSoundCombo = Math.min(clickSoundCombo + 1, 9);
    lastClickSoundAt = now;
    if (crit) {
      [784, 988, 1175, 1568].forEach((f, i) => tone(f, { dur: 0.22, type: 'triangle', gain: 0.055, delay: i * 0.055 }));
      tone(392, { dur: 0.3, type: 'sine', gain: 0.05 });
      return;
    }
    const base = 520 + clickSoundCombo * 32;
    tone(base, { end: base * 1.4, dur: 0.075, type: 'triangle', gain: 0.035 });
    tone(base * 2.55, { dur: 0.09, type: 'sine', gain: 0.02, delay: 0.02 });
  }
  function sfxDeny() { tone(170, { end: 110, dur: 0.13, type: 'square', gain: 0.022 }); }
  function sfxBuy(n = 1) {
    const lift = Math.min(4, Math.floor(Math.log10(Math.max(1, n))));
    [523, 659, 784].forEach((f, i) => tone(f * Math.pow(1.06, lift), { dur: 0.16, type: 'triangle', gain: 0.042, delay: i * 0.055 }));
    tone(1568, { dur: 0.2, type: 'sine', gain: 0.02, delay: 0.11 });
  }
  function sfxUpgrade() {
    [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, { dur: 0.2, type: 'triangle', gain: 0.045, delay: i * 0.06 }));
  }
  function sfxTab() { tone(720, { end: 900, dur: 0.06, type: 'sine', gain: 0.022 }); }
  function sfxGolden() {
    [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, { dur: 0.24, type: 'triangle', gain: 0.055, delay: i * 0.065 }));
    tone(130, { end: 523, dur: 0.35, type: 'sine', gain: 0.05 });
  }
  function sfxGoldenAppear() {
    [1319, 1568, 2093].forEach((f, i) => tone(f, { dur: 0.3, type: 'sine', gain: 0.035, delay: i * 0.09 }));
  }
  function sfxAch() {
    [784, 988, 1175].forEach((f, i) => tone(f, { dur: 0.22, type: 'triangle', gain: 0.045, delay: i * 0.07 }));
  }
  function sfxRank() {
    [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, { dur: 0.28, type: 'triangle', gain: 0.055, delay: i * 0.085 }));
  }
  function sfxPrestige() {
    [262, 330, 392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, { dur: 0.55, type: i % 2 ? 'sine' : 'triangle', gain: 0.052, delay: i * 0.075 }));
    tone(130, { end: 262, dur: 0.7, type: 'sine', gain: 0.05 });
  }
  function sfxAbility(kind) {
    if (kind === 'surge') {
      [392, 523, 784, 1047, 1319].forEach((f, i) => tone(f, { dur: 0.16, type: 'sawtooth', gain: 0.03, delay: i * 0.04 }));
    } else if (kind === 'crowd') {
      [330, 440, 554, 659, 880].forEach((f, i) => tone(f, { dur: 0.22, type: 'triangle', gain: 0.045, delay: i * 0.055 }));
    } else {
      [784, 988, 1319, 1568].forEach((f, i) => tone(f, { dur: 0.2, type: 'sine', gain: 0.045, delay: i * 0.05 }));
    }
  }
  function sfxPerk() {
    [523, 659, 784, 988, 1319].forEach((f, i) => tone(f, { dur: 0.22, type: 'triangle', gain: 0.048, delay: i * 0.055 }));
  }
  function sfxContract() {
    [659, 784, 1047, 1319].forEach((f, i) => tone(f, { dur: 0.2, type: 'triangle', gain: 0.048, delay: i * 0.06 }));
    tone(392, { dur: 0.24, type: 'sine', gain: 0.04 });
  }
  function sfxDaily() {
    [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(f, { dur: 0.26, type: 'triangle', gain: 0.048, delay: i * 0.06 }));
  }

  /* ---------- DOM i pomocnicze UI ---------- */
  const $id = id => document.getElementById(id);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  let els = {};
  let modalLastFocus = null;

  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
  function rand(min, max) { return min + Math.random() * (max - min); }

  function collectEls() {
    els = {
      app: $id('app'), topbar: document.querySelector('.topbar'),
      btnSound: $id('btnSound'), btnHelp: $id('btnHelp'),
      heroPanel: $id('heroPanel'), stage: $id('stage'), starterTip: $id('starterTip'),
      clicker: $id('clicker'), clickWrap: $id('clickWrap'), floatLayer: $id('floatLayer'),
      goldenClient: $id('goldenClient'), goldenTimerBar: $id('goldenTimerBar'),
      goldenIcon: $id('goldenIcon'), goldenTitle: $id('goldenTitle'), goldenSub: $id('goldenSub'),
      cashValue: $id('cashValue'), incomeDisplay: $id('incomeDisplay'),
      boostPill: $id('boostPill'), boostPillIcon: $id('boostPillIcon'), boostText: $id('boostText'),
      surgePill: $id('surgePill'), surgeText: $id('surgeText'), crowdPill: $id('crowdPill'), crowdText: $id('crowdText'),
      comboPill: $id('comboPill'), comboText: $id('comboText'), comboSub: $id('comboSub'), comboBar: $id('comboBar'),
      autoChip: $id('autoChip'),
      powerBar: $id('powerBar'), powerButtons: $$('.power'),
      rankBadgeName: $id('rankBadgeName'), rankNextText: $id('rankNextText'),
      rankCurName: $id('rankCurName'), rankProgressText: $id('rankProgressText'), rankProgressBar: $id('rankProgressBar'),
      clickPowerDisplay: $id('clickPowerDisplay'), multiplierDisplay: $id('multiplierDisplay'),
      totalEarnedDisplay: $id('totalEarnedDisplay'), clickerGain: $id('clickerGain'),
      tabs: $$('.tab'), tabPanes: $$('.tab-pane'), tabsWrap: document.querySelector('.tabs'),
      badgeInvest: $id('badge-invest'), badgeUpgrades: $id('badge-upgrades'),
      badgePrestige: $id('badge-prestige'), badgeContracts: $id('badge-contracts'), badgeTrophies: $id('badge-trophies'),
      modeButtons: $$('.buy-mode'),
      buildingList: $id('buildingList'),
      upgradeScroll: $id('upgradeScroll'), upgradeCounter: $id('upgradeCounter'),
      prestigeScroll: $id('prestigeScroll'), btnPrestige: $id('btnPrestige'),
      pShares: $id('pShares'), pBonus: $id('pBonus'), pRounds: $id('pRounds'),
      pGain: $id('pGain'), pDesc: $id('pDesc'), pProgress: $id('pProgress'), pPercent: $id('pPercent'), pNeed: $id('pNeed'),
      sealBalance: $id('sealBalance'), perkCounter: $id('perkCounter'), perkList: $id('perkList'),
      contractsScroll: $id('contractsScroll'), contractsCounter: $id('contractsCounter'), contractsNote: $id('contractsNote'),
      contractList: $id('contractList'), dailyCard: $id('dailyCard'), dailyTitle: $id('dailyTitle'), dailySub: $id('dailySub'), dailyBar: $id('dailyBar'), btnDaily: $id('btnDaily'),
      dailyQuestList: $id('dailyQuestList'), weeklyQuestList: $id('weeklyQuestList'),
      dailyQuestsNote: $id('dailyQuestsNote'), weeklyQuestsNote: $id('weeklyQuestsNote'),
      goalFilters: $id('goalFilters'), goalList: $id('goalList'), goalCounter: $id('goalCounter'),
      infinityList: $id('infinityList'), infinityNote: $id('infinityNote'), btnClaimAll: $id('btnClaimAll'),
      trophiesScroll: $id('trophiesScroll'), trophyBonusChip: $id('trophyBonusChip'),
      trophyRankName: $id('trophyRankName'), trophyRankNote: $id('trophyRankNote'), trophyCount: $id('trophyCount'),
      trophyGrid: $id('trophyGrid'), trophyUnlockedNote: $id('trophyUnlockedNote'),
      statClicks: $id('statClicks'), statBuildings: $id('statBuildings'), statUpgrades: $id('statUpgrades'),
      statGolden: $id('statGolden'), statCrits: $id('statCrits'), statTime: $id('statTime'),
      saveState: $id('saveState'), ledgerNo: $id('ledgerNo'),
      toastStack: $id('toastStack'), modalRoot: $id('modalRoot'), confettiLayer: $id('confettiLayer')
    };
  }

  function hydrateIcons() {
    $$('[data-icon]').forEach(el => {
      if (!el.firstElementChild) el.innerHTML = iconRaw(el.dataset.icon);
    });
  }

  function updateSoundUI() {
    if (!els.btnSound) return;
    els.btnSound.innerHTML = iconRaw(state.sound ? 'volume' : 'mute');
    els.btnSound.classList.toggle('is-muted', !state.sound);
    els.btnSound.setAttribute('aria-label', state.sound ? 'Wyłącz dźwięk' : 'Włącz dźwięk');
    els.btnSound.title = state.sound ? 'Dźwięk: włączony' : 'Dźwięk: wyłączony';
    const sw = els.modalRoot.querySelector('[data-modal-action="toggle-sound"]');
    if (sw) sw.setAttribute('aria-checked', state.sound ? 'true' : 'false');
  }

  /* ---------- Toasty, konfetti, modale ---------- */
  function showToast(opts = {}) {
    const { tone = '', icon: iconName = 'spark', title = '', text = '', duration = 4300 } = opts;
    const stack = els.toastStack;
    if (!stack) return;
    while (stack.children.length >= 4) stack.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'toast' + (tone ? ` toast--${tone}` : '');
    el.setAttribute('role', 'status');
    el.innerHTML = `<div class="toast-icon">${icon(iconName)}</div><div class="toast-copy"><strong>${title}</strong>${text ? `<span>${text}</span>` : ''}</div>`;
    stack.appendChild(el);
    setTimeout(() => {
      if (!el.isConnected) return;
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 300);
    }, duration);
  }

  function burstConfetti(count = 36) {
    const layer = els.confettiLayer;
    if (!layer || reduceMotion.matches) return;
    const colors = ['#e8b84b', '#f5d88f', '#d85a3a', '#2c9c75', '#f6eedc', '#b07a1e', '#7773c8'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('i');
      piece.className = 'confetti-piece';
      const w = rand(5, 10);
      piece.style.setProperty('--c', colors[Math.floor(Math.random() * colors.length)]);
      piece.style.setProperty('--w', w.toFixed(1) + 'px');
      piece.style.setProperty('--h', rand(8, 16).toFixed(1) + 'px');
      piece.style.setProperty('--r', Math.random() < 0.25 ? '50%' : '2px');
      piece.style.setProperty('--tx', rand(-46, 46).toFixed(1) + 'vw');
      piece.style.setProperty('--ty', rand(14, 62).toFixed(1) + 'vh');
      piece.style.setProperty('--rot', Math.round(rand(300, 1000)) + 'deg');
      piece.style.setProperty('--d', rand(1.4, 2.5).toFixed(2) + 's');
      piece.style.setProperty('--delay', rand(0, 0.14).toFixed(2) + 's');
      piece.style.setProperty('--y', rand(34, 54).toFixed(1) + 'vh');
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 3100);
    }
  }

  function modalOpen() { return !els.modalRoot.hidden; }

  function openModal(html) {
    if (!modalOpen()) modalLastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    els.modalRoot.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle">${html}</div>`;
    els.modalRoot.hidden = false;
    document.body.classList.add('modal-open');
    const card = els.modalRoot.querySelector('.modal-card');
    const target = els.modalRoot.querySelector('[data-autofocus]') || els.modalRoot.querySelector('.modal-close') || card;
    if (target && target.focus) {
      if (!target.hasAttribute('tabindex') && target === card) target.setAttribute('tabindex', '-1');
      setTimeout(() => { try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); } }, 30);
    }
  }

  function closeModal() {
    if (!modalOpen()) return;
    els.modalRoot.hidden = true;
    els.modalRoot.innerHTML = '';
    document.body.classList.remove('modal-open');
    const focusBack = modalLastFocus;
    modalLastFocus = null;
    if (focusBack && focusBack.isConnected) {
      try { focusBack.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    }
  }

  const modalCloseBtn = `<button class="modal-close" type="button" data-modal-action="close" aria-label="Zamknij okno">${icon('close')}</button>`;

  function helpModalHTML() {
    const offlinePct = Math.round(offlineRate() * 100);
    const capHours = offlineCapSec() / 3600;
    return `${modalCloseBtn}
      <span class="modal-kicker">Instrukcja obsługi zwrotów</span>
      <h2 id="modalTitle">Jak zbudować sieć zwrotów?</h2>
      <p class="modal-lead">Zaczynasz od jednego pojemnika na butelki. Reszta to już tylko zbiórka, sortowanie i liczenie kaucji.</p>
      <div class="help-steps">
        <div class="help-step"><span class="help-num">1</span><div><strong>Klikaj i przyjmuj butelki</strong><p>Każde kliknięcie to przyjęty zwrot opakowania. Możesz też wcisnąć <kbd>SPACJĘ</kbd>. Co jakiś czas trafia się <b>krytyczny zwrot</b> — aż ×8 więcej! Klikaj rytmicznie, aby utrzymać <b>serię zwrotów</b> (do ×2 przy 50 z rzędu).</p></div></div>
        <div class="help-step"><span class="help-num">2</span><div><strong>Stawiaj pojemniki i butelkomaty</strong><p>Pojemniki, butelkomaty, sortownie i centra zwrotów zarabiają same — także offline: <b>${offlinePct}% tempa</b>, maksymalnie <b>${capHours} godzin</b>. Przełącznik <b>×1 / ×10 / MAX</b> przyspiesza zakupy, a trofea dają +1% wpływów.</p></div></div>
        <div class="help-step"><span class="help-num">3</span><div><strong>Włączaj zdolności pod sceną</strong><p><b>Szturm butelek</b> daje ×7 do kliknięć na 12 s. <b>Tłum klientów</b> (po 10 inwestycjach) daje ×5 do wpływów na 15 s. <b>Zaliczka</b> od razu dosypuje gotówkę. Każda zdolność ma czas odnowienia.</p></div></div>
        <div class="help-step"><span class="help-num">4</span><div><strong>Łap klientów z opakowaniami</strong><p>Na scenie pojawiają się różni klienci: <b>z siatką butelek</b> (×3 do wszystkiego na 30 s), <b>z kontenerem</b> (kliknięcia ×8 na 20 s) i <b>hurtowy</b> (wpływy ×6 na 20 s i większa gotówka).</p></div></div>
        <div class="help-step"><span class="help-num">5</span><div><strong>Prestiż, Złote Kapsle i Rada Nadzorcza</strong><p>Po zebraniu 1 mln zł kaucji w rundzie zorganizuj <b>IPO</b>: akcje dają +4% wpływów na zawsze, a <b>Złote Kapsle</b> wydasz w Radzie Nadzorczej na trwałe przywileje — start z gotówką i pojemnikami, mocniejsze kliknięcia, lepszy offline, częstszych klientów, automat zwrotny i dywidendę.</p></div></div>
        <div class="help-step"><span class="help-num">6</span><div><strong>Odbieraj zadania i codzienną premię</strong><p>W zakładce <b>Zadania</b> masz 6 zleceń rynkowych (po odbiorze wracają w trudniejszej wersji), 3 <b>zadania nieskończone ∞</b> (poziomy rosną bez końca, co 5 poziomów dają Złoty Kapsel), 3 <b>wyzwania dnia</b> (reset co 20 godz.), 3 <b>wyzwania tygodnia</b> (z kapslem), 53 <b>cele rozwoju</b> do odebrania raz i <b>dzienną zbiórkę</b>. Przycisk <b>Odbierz wszystko</b> odbiera wszystkie gotowe nagrody naraz.</p></div></div>
      </div>
      <div class="help-sound">
        <div><strong>Dźwięki zbiórki</strong><span>Delikatne kliknięcia, dzwonki butelkomatu i fanfary.</span></div>
        <button type="button" class="switch" role="switch" aria-checked="${state.sound ? 'true' : 'false'}" aria-label="Dźwięki" data-modal-action="toggle-sound"></button>
      </div>
      <div class="help-foot">
        <small>Postęp zapisuje się automatycznie w tej przeglądarce. Możesz wrócić w każdej chwili.</small>
        <button type="button" class="btn-reset-link" data-modal-action="reset-ask">Rozpocznij od nowa</button>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" type="button" data-modal-action="close" data-autofocus>Do dzieła!</button>
      </div>`;
  }

  function resetModalHTML() {
    return `${modalCloseBtn}
      <div class="modal-icon modal-icon--clay">${icon('recycle')}</div>
      <span class="modal-kicker">Nowa księga zwrotów</span>
      <h2 id="modalTitle">Wysypać cały pojemnik?</h2>
      <p class="modal-lead">To usunie <strong>cały postęp</strong>: gotówkę, pojemniki, ulepszenia, akcje, Złote Kapsle, przywileje i trofea. Tej operacji nie da się cofnąć.</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" type="button" data-modal-action="help" data-autofocus>Wróć do instrukcji</button>
        <button class="btn btn-danger" type="button" data-modal-action="reset-do">Tak, zacznij od nowa</button>
      </div>`;
  }

  function prestigeConfirmHTML() {
    const gain = sharesGain(state.runEarned);
    const sealGain = sealsGain(state.runEarned);
    const newBonus = 1 + (state.shares + gain) * SHARE_BONUS;
    const start = startCash();
    const oki = startOkienka();
    const startBits = [];
    if (start > 0) startBits.push(formatMoney(start));
    if (oki > 0) startBits.push(`${formatInt(oki)} × Pojemnik`);
    const startRow = startBits.length
      ? `<div class="receipt-row"><span>Start następnej rundy</span><b class="plus">${startBits.join(' + ')}</b></div>`
      : '';
    const startNote = start > 0 || oki > 0
      ? `Po emisji zaczynasz z ${start > 0 ? formatMoney(start) : 'zerem gotówki'}${oki > 0 ? ` i ${oki} ${plural(oki, 'pojemnikiem', 'pojemnikami', 'pojemnikami')}` : ''}.`
      : 'Po emisji zaczynasz od zera gotówki.';
    return `${modalCloseBtn}
      <div class="modal-icon modal-icon--ink">${icon('ipo')}</div>
      <span class="modal-kicker">Wejście na giełdę</span>
      <h2 id="modalTitle">Zamknąć rundę i zorganizować IPO?</h2>
      <p class="modal-lead">Twoja sieć zwrotów przejdzie na własność akcjonariuszy. Ty zostajesz z <strong>${sharesLabel(gain)}</strong>, <strong>${sealsLabel(sealGain)}</strong> i bezcennym doświadczeniem.</p>
      <div class="modal-receipt">
        <div class="receipt-row"><span>Akcje z tej emisji</span><b class="plus">+${sharesLabel(gain)}</b></div>
        <div class="receipt-row"><span>Złote kapsle z emisji</span><b class="plus">+${sealsLabel(sealGain)}</b></div>
        <div class="receipt-row"><span>Premia do wpływów na zawsze</span><b class="plus">+${formatInt(gain * SHARE_BONUS * 100)}%</b></div>
        <div class="receipt-row"><span>Łączna premia z akcji</span><b>×${formatMult(newBonus)}</b></div>
        ${startRow}
        <div class="receipt-row"><span>Gotówka, pojemniki i ulepszenia</span><b class="minus">reset</b></div>
        <div class="receipt-row"><span>Akcje, kapsle, przywileje i trofea</span><b>zostają</b></div>
      </div>
      <p class="modal-lead" style="font-size:11.5px; margin-top:10px;">${startNote} Kolejna emisja znów wymaga 1 mln zł kaucji w rundzie. Kapsle wydasz w Radzie Nadzorczej na stałe przywileje.</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" type="button" data-modal-action="close">Jeszcze nie</button>
        <button class="btn btn-gold" type="button" data-modal-action="prestige-do" data-autofocus>Tak, zorganizuj IPO</button>
      </div>`;
  }

  function prestigeSuccessHTML(gain, sealGain) {
    const start = startCash();
    const oki = startOkienka();
    const startBits = [];
    if (start > 0) startBits.push(formatMoney(start));
    if (oki > 0) startBits.push(`${formatInt(oki)} × Pojemnik`);
    return `${modalCloseBtn}
      <div class="modal-icon">${icon('trophy')}</div>
      <span class="modal-kicker">Emisja zakończona sukcesem</span>
      <h2 id="modalTitle">Witaj na parkiecie!</h2>
      <p class="modal-lead">Twoja sieć zwrotów właśnie zmieniła właściciela. Na koncie masz <strong>${sharesLabel(gain)}</strong> więcej oraz <strong>${sealsLabel(sealGain)}</strong> do wydania w Radzie Nadzorczej.</p>
      <div class="modal-receipt">
        <div class="receipt-row"><span>Nowe akcje</span><b class="plus">+${sharesLabel(gain)}</b></div>
        <div class="receipt-row"><span>Nowe złote kapsle</span><b class="plus">+${sealsLabel(sealGain)}</b></div>
        <div class="receipt-row"><span>Wszystkie Twoje akcje</span><b>${sharesLabel(state.shares)}</b></div>
        ${startBits.length ? `<div class="receipt-row"><span>Start kolejnej rundy</span><b class="plus">${startBits.join(' + ')}</b></div>` : ''}
        <div class="receipt-row is-total"><span>Premia z akcji</span><b>×${formatMult(1 + state.shares * SHARE_BONUS)}</b></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" type="button" data-modal-action="close" data-autofocus>Zbieram dalej!</button>
      </div>`;
  }

  function offlineModalHTML(info) {
    const pct = Math.round(offlineRate() * 100);
    const capHours = offlineCapSec() / 3600;
    return `${modalCloseBtn}
      <div class="modal-icon modal-icon--ink">${icon('recycle')}</div>
      <span class="modal-kicker">Raport nocnej zmiany</span>
      <h2 id="modalTitle">Twoje butelkomaty nie spały</h2>
      <p class="modal-lead">Nie było Cię ${formatOfflineDuration(info.seconds)}. Przez ten czas Twoje punkty zwrotu pracowały na pół gwizdka — offline zarabiasz <strong>${pct}% tempa</strong> (maksymalnie ${capHours} godzin).</p>
      <div class="modal-receipt">
        <div class="receipt-row"><span>Rozliczony czas</span><b>${formatOfflineDuration(info.billed)}</b></div>
        <div class="receipt-row"><span>Tempo offline</span><b>${formatRate(info.rate * offlineRate())}</b></div>
        <div class="receipt-row is-total"><span>Zainkasowano do kasy</span><b>+${formatMoney(info.gain)}</b></div>
      </div>
      <p class="modal-lead" style="font-size:11.5px; margin-top:10px;">${info.capped ? `Limit ${capHours} godzin został osiągnięty — resztę czasu butelkomaty odpoczywały.` : 'Kaucja jest już w kasie. Miłego zbierania!'}</p>
      <div class="modal-actions">
        <button class="btn btn-primary" type="button" data-modal-action="close" data-autofocus>Świetnie!</button>
      </div>`;
  }

  function openHelp() { openModal(helpModalHTML()); }
  function openResetConfirm() { openModal(resetModalHTML()); }
  function openPrestigeConfirm() {
    if (sharesGain(state.runEarned) <= 0) { sfxDeny(); return; }
    openModal(prestigeConfirmHTML());
  }

  function toggleSound() {
    state.sound = !state.sound;
    if (audioCtx) {
      try { if (state.sound) audioCtx.resume().catch(() => {}); else audioCtx.suspend().catch(() => {}); } catch (err) { /* ignore */ }
    }
    updateSoundUI();
    if (state.sound) sfxClick();
    saveGame();
  }

  function resetGame() {
    closeModal();
    const keepSound = state.sound;
    const now = Date.now();
    state = freshState(now);
    state.sound = keepSound;
    announcedRank = 0;
    boostWasActive = '';
    combo = 0;
    comboLastAt = 0;
    autoTimer = 0;
    lastTickAt = now;
    hideGoldenElement();
    els.modalRoot.innerHTML = '';
    els.floatLayer.innerHTML = '';
    els.starterTip.classList.remove('is-hidden');
    closeModal();
    document.body.classList.remove('modal-open');
    setBuyMode(1, true);
    goalFilter = 'all';
    switchTab('invest', { silent: true });
    renderAll();
    saveGame(true);
    showToast({ tone: 'gold', icon: 'spark', title: 'Nowa księga otwarta', text: 'Od zera do magnata. Powodzenia!' });
  }

  /* ---------- Efekty wizualne ---------- */
  function spawnFloat(x, y, text, opts = {}) {
    const layer = els.floatLayer;
    if (!layer) return;
    if (layer.childElementCount > 46) {
      for (let i = 0; i < 6 && layer.firstElementChild; i++) layer.firstElementChild.remove();
    }
    const el = document.createElement('span');
    el.className = 'float-num' + (opts.crit ? ' is-crit' : '') + (opts.auto ? ' is-auto' : '');
    el.textContent = text;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--dx', (opts.dx || 0).toFixed(1) + 'px');
    layer.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 1700);
  }

  function spawnCritLabel(x, y) {
    const layer = els.floatLayer;
    if (!layer) return;
    const el = document.createElement('span');
    el.className = 'float-crit-label';
    el.textContent = `Krytyczny zwrot! ×${CRIT_MULT}`;
    el.style.left = x + 'px';
    el.style.top = Math.max(24, y - 38) + 'px';
    layer.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 1600);
  }

  function spawnCoin(x, y, layer) {
    const el = document.createElement('span');
    el.className = 'coin-fly';
    el.textContent = 'zł';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--dx', rand(-95, 95).toFixed(0) + 'px');
    el.style.setProperty('--dy', rand(-135, -55).toFixed(0) + 'px');
    el.style.setProperty('--rot', rand(90, 320).toFixed(0) + 'deg');
    layer.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 1300);
  }

  function spawnRing(x, y, scale = 1) {
    const layer = els.floatLayer;
    if (!layer) return;
    const ring = document.createElement('span');
    ring.className = 'ring-pulse';
    const size = Math.max(120, els.clickWrap.clientWidth * 0.46) * scale;
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    ring.style.width = size + 'px';
    ring.style.height = size + 'px';
    layer.appendChild(ring);
    ring.addEventListener('animationend', () => ring.remove(), { once: true });
    setTimeout(() => ring.remove(), 800);
  }

  function addEarned(amount) {
    if (!Number.isFinite(amount) || amount <= 0) return;
    state.cash += amount;
    state.totalEarned += amount;
    state.runEarned += amount;
  }

  /* ---------- Trofea i rangi ---------- */
  function checkAchievements(silent = false) {
    const unlocked = [];
    for (const a of ACHIEVEMENTS) {
      if (state.achievements[a.id]) continue;
      const val = a.cur(state);
      if (Number.isFinite(val) && val >= a.goal) {
        state.achievements[a.id] = true;
        unlocked.push(a);
      }
    }
    if (!unlocked.length) return 0;
    renderTrophyGrid();
    renderBuildings();
    if (!silent) {
      for (const a of unlocked) {
        showToast({ tone: 'gold', icon: a.icon, title: `Trofeum: ${a.name}`, text: `${a.desc} +${Math.round(ACH_BONUS * 100)}% do wszystkich wpływów.`, duration: 5000 });
      }
      sfxAch();
    }
    updateHUD();
    refreshBuyUI();
    return unlocked.length;
  }

  function checkRankUp() {
    const idx = rankIndexFor(state.totalEarned);
    if (idx <= announcedRank) return;
    announcedRank = idx;
    const r = RANKS[idx];
    showToast({ tone: 'gold', icon: 'award', title: `Awans: ${r.name}!`, text: r.note, duration: 5600 });
    sfxRank();
    burstConfetti(38);
  }

  /* ---------- Kliknięcie pieczęci ---------- */
  function handleClick(e) {
    ensureAudio();
    const now = Date.now();
    if (now - comboLastAt > COMBO_WINDOW_MS) combo = 0;
    combo = Math.min(999, combo + 1);
    comboLastAt = now;
    if (combo > state.bestCombo) state.bestCombo = combo;
    const crit = Math.random() < CRIT_CHANCE;
    const gain = clickPower() * comboMult() * (crit ? CRIT_MULT : 1);
    addEarned(gain);
    state.totalClicks++;
    if (crit) state.crits++;

    const layer = els.floatLayer;
    const layerRect = layer.getBoundingClientRect();
    const wrapRect = els.clickWrap.getBoundingClientRect();
    let cx = layerRect.width / 2;
    let cy = layerRect.height / 2;
    if (e && (e.clientX || e.clientY)) {
      cx = clamp(e.clientX - layerRect.left, layerRect.width * 0.18, layerRect.width * 0.82);
      cy = clamp(e.clientY - layerRect.top, layerRect.height * 0.16, layerRect.height * 0.84);
    } else {
      cx += rand(-22, 22);
      cy += rand(-14, 14);
    }
    // Pozycja względem warstwy — korekta, gdy warstwa jest większa niż pieczęć.
    const jitterX = rand(-16, 16);
    const floatX = clamp(cx + jitterX, layerRect.width * 0.15, layerRect.width * 0.85);
    const floatY = cy;
    spawnFloat(floatX, floatY, `+${formatMoney(gain)}`, { crit, dx: rand(-22, 22) });
    spawnRing(floatX, floatY, crit ? 1.25 : 1);

    if (crit) {
      spawnCritLabel(floatX, floatY);
      els.heroPanel.classList.remove('is-crit');
      void els.heroPanel.offsetWidth;
      els.heroPanel.classList.add('is-crit');
      for (let i = 0; i < 6; i++) spawnCoin(floatX + rand(-14, 14), floatY + rand(-8, 8), layer);
      sfxClick(true);
    } else {
      spawnCoin(floatX, floatY, layer);
      if (Math.random() < 0.35) spawnCoin(floatX + rand(-20, 20), floatY + rand(-8, 8), layer);
      sfxClick(false);
    }
    if ((state.totalClicks & 7) === 0) {
      els.clickerGain.style.transform = 'scale(1.06)';
      setTimeout(() => { if (els.clickerGain) els.clickerGain.style.transform = ''; }, 90);
    }

    if (els.starterTip && !els.starterTip.classList.contains('is-hidden')) {
      els.starterTip.classList.add('is-hidden');
    }
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
  }

  /* ---------- Zakupy inwestycji ---------- */
  function setBuyMode(mode, silent = false) {
    state.buyMode = mode === 10 ? 10 : mode === 'max' ? 'max' : 1;
    if (els.modeButtons) {
      els.modeButtons.forEach(btn => {
        const active = (btn.dataset.mode === 'max' && state.buyMode === 'max') || Number(btn.dataset.mode) === state.buyMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    if (!silent) {
      if (state.buyMode === 'max') {
        // tryb MAX nie wymaga przeliczenia listy — przyciski odświeżą się poniżej
      }
      refreshBuyUI();
      updateHUD();
      sfxTab();
      saveGame();
    }
  }

  function buyBuilding(id) {
    const b = BUILDING_MAP[id];
    if (!b || !buildingUnlocked(b)) return;
    const mode = state.buyMode;
    let count;
    if (mode === 'max') {
      count = maxAffordable(b);
      if (count <= 0) { sfxDeny(); return; }
    } else {
      count = Number(mode) || 1;
    }
    const ownedBefore = owned(id);
    const cost = costForN(b, count, ownedBefore);
    if (!canAfford(cost)) { sfxDeny(); return; }
    const hadFocus = document.activeElement instanceof Element && document.activeElement.matches('#buildingList [data-buy]');

    state.cash = Math.max(0, state.cash - cost);
    state.buildings[id] = ownedBefore + count;
    state.buildingsBought = (state.buildingsBought || 0) + count;

    // Dźwięk zależny od wielkości zakupu
    sfxBuy(count);
    checkAchievements(false);
    renderBuildings(id);
    refreshBuyUI();
    updateHUD();
    checkRankUp();
    saveGame(true);

    if (hadFocus) {
      const candidates = $$('#buildingList .buy-btn:not(:disabled), #buildingList .buy-btn');
      const same = els.buildingList.querySelector(`[data-buy="${id}"]`);
      const next = (same && !same.disabled) ? same : (els.buildingList.querySelector('.buy-btn:not(:disabled)') || same || candidates[0]);
      if (next) { try { next.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
    }
  }

  function visibleBuildingEntries() {
    return BUILDINGS.map(b => ({ b, locked: !buildingUnlocked(b) }));
  }

  function renderBuildings(justBoughtId = null) {
    if (!els.buildingList) return;
    const scroller = els.buildingList;
    const keepScroll = scroller.scrollTop;
    const gMult = globalMult() * incomeBoostMult();
    const entries = visibleBuildingEntries();
    const html = entries.map(({ b, locked }) => {
      const o = owned(b.id);
      const bm = buildingUpgradeMult(b.id);
      if (locked) {
        const reqB = BUILDING_MAP[b.req.id];
        const have = owned(b.req.id);
        return `<article class="building-row is-locked" data-id="${b.id}">
          <div class="b-icon tone-${b.tone}">${icon(b.icon)}</div>
          <div class="b-info">
            <div class="b-title"><h3>${esc(b.name)}</h3></div>
            <p class="b-desc">${esc(b.desc)}</p>
            <div class="b-meta"><span class="lock-req">Wymaga: <b>${b.req.count} × ${esc(reqB.short)}</b> (masz ${formatInt(have)})</span></div>
          </div>
          <div class="lock-box">${icon('lock')}<span>Zablokowane</span></div>
        </article>`;
      }
      const unitRate = b.baseRate * bm * gMult;
      const totalRate = unitRate * o;
      const upgradeBadge = bm > 1 ? `<span class="b-boost" title="Premia z ulepszeń tej inwestycji">${formatTimes(bm)}</span>` : '';
      const ownedBadge = o > 0 ? `<span class="owned-badge" title="Posiadane: ${formatInt(o)}">${formatInt(o)}</span>` : '';
      const totalMeta = o > 0 ? `<span class="b-total">łącznie <b>${formatRate(totalRate)}</b></span>` : '';
      return `<article class="building-row${o === 0 ? ' is-new' : ''}" data-id="${b.id}">
        <div class="b-icon tone-${b.tone}">${icon(b.icon)}${ownedBadge}</div>
        <div class="b-info">
          <div class="b-title"><h3>${esc(b.name)}</h3>${upgradeBadge}</div>
          <p class="b-desc">${esc(b.desc)}</p>
          <div class="b-meta"><span><b>+${formatRate(unitRate)}</b> za szt.</span>${totalMeta}</div>
        </div>
        <button class="buy-btn buy-building" type="button" data-buy="${b.id}" aria-label="Kup ${esc(b.name)}">
          <span class="buy-label"><span class="js-qty">Kup ×1</span></span>
          <strong class="buy-cost js-cost">${formatMoney(costForN(b, 1, o))}</strong>
        </button>
      </article>`;
    }).join('');
    scroller.innerHTML = html;
    scroller.scrollTop = keepScroll;
    if (justBoughtId) {
      const boughtRow = scroller.querySelector(`.building-row[data-id="${justBoughtId}"]`);
      if (boughtRow) boughtRow.classList.add('just-bought');
    }
  }

  function refreshBuyUI() {
    if (!els.buildingList) return;
    // Inwestycje
    $$('[data-buy]', els.buildingList).forEach(btn => {
      const id = btn.dataset.buy;
      const b = BUILDING_MAP[id];
      if (!b) return;
      const o = owned(id);
      let count;
      let cost;
      let disabled;
      if (state.buyMode === 'max') {
        const maxN = maxAffordable(b);
        count = Math.max(1, maxN);
        cost = costForN(b, count, o);
        disabled = maxN <= 0;
      } else {
        count = Number(state.buyMode) || 1;
        cost = costForN(b, count, o);
        disabled = !canAfford(cost);
      }
      const label = count === 1 ? 'Kup ×1' : `Kup ×${formatInt(count)}`;
      const costText = formatMoney(cost);
      const qtyEl = btn.querySelector('.js-qty');
      const costEl = btn.querySelector('.js-cost');
      setText(qtyEl, label);
      setText(costEl, costText);
      if (btn.disabled !== disabled) btn.disabled = disabled;
      btn.setAttribute('aria-label', `${label}: ${b.name} za ${costText}`);
      const row = btn.closest('.building-row');
      if (row) row.classList.toggle('can-buy', !disabled);
    });
    // Ulepszenia (tylko dostępne karty z przyciskiem)
    $$('[data-upgrade]', els.upgradeScroll || document).forEach(btn => {
      const u = UPGRADE_MAP[btn.dataset.upgrade];
      if (!u) return;
      const disabled = !canAfford(u.cost);
      if (btn.disabled !== disabled) btn.disabled = disabled;
      const card = btn.closest('.upgrade-card');
      if (card) card.classList.toggle('can-buy', !disabled);
    });
    refreshPerkUI();
  }

  /* ---------- Ulepszenia ---------- */
  function renderUpgrades() {
    const scroll = els.upgradeScroll;
    if (!scroll) return;
    const keepScroll = scroll.scrollTop;
    const allOwned = UPGRADES.filter(u => state.upgrades[u.id]);
    const available = UPGRADES.filter(u => !state.upgrades[u.id] && upgradeReqMet(u)).sort((a, b) => a.cost - b.cost);
    const locked = UPGRADES.filter(u => !state.upgrades[u.id] && !upgradeReqMet(u)).sort((a, b) => a.cost - b.cost);
    const nextLocked = locked[0] || null;
    setText(els.upgradeCounter, `${allOwned.length} / ${UPGRADES.length}`);

    const cardHTML = u => `<article class="upgrade-card" data-upgrade-card="${u.id}">
      <div class="u-head">
        <div class="u-icon tone-${u.tone}">${icon(u.icon)}</div>
        <div class="u-heading">
          <span class="u-tag">${esc(u.tag)}</span>
          <span class="u-name">${esc(u.name)}</span>
        </div>
      </div>
      <p class="u-desc">${esc(u.desc)}</p>
      <button class="buy-btn u-buy" type="button" data-upgrade="${u.id}" aria-label="Kup ulepszenie ${esc(u.name)} za ${formatMoney(u.cost)}">
        <span class="buy-label">Kup</span>
        <strong class="buy-cost">${formatMoney(u.cost)}</strong>
      </button>
    </article>`;

    let html = '';
    if (available.length) {
      html += `<div class="upgrade-grid">${available.map(cardHTML).join('')}</div>`;
    } else {
      html += `<div class="empty-state">
        <div class="b-icon tone-gold">${icon('bulb')}</div>
        <div><strong>Spokojnie, to nie wszystko</strong>Nowe ulepszenia pojawią się, gdy Twoja sieć zwrotów trochę urośnie. Kupuj punkty zwrotu i klikaj dalej.</div>
      </div>`;
    }
    if (nextLocked) {
      const info = reqInfo(nextLocked);
      const pct = clamp((info.cur / info.goal) * 100, 0, 100);
      html += `<div class="sec-head">Następne ulepszenie</div>
        <div class="upgrade-grid">
          <article class="upgrade-card is-locked" data-upgrade-card="${nextLocked.id}">
            <div class="u-head">
              <div class="u-icon tone-${nextLocked.tone}">${icon(nextLocked.icon)}</div>
              <div class="u-heading">
                <span class="u-tag">${esc(nextLocked.tag)}</span>
                <span class="u-name">${esc(nextLocked.name)}</span>
              </div>
            </div>
            <p class="u-desc">${esc(nextLocked.desc)}</p>
            <div class="u-req">${icon('lock')} ${esc(info.text)} <b>${esc(info.progressText)}</b></div>
            <div class="progress" style="height:5px; margin-top:2px;"><span style="width:${pct.toFixed(1)}%"></span></div>
          </article>
        </div>`;
    }
    if (allOwned.length) {
      html += `<div class="sec-head">Kupione ulepszenia · ${allOwned.length}</div>
        <div class="owned-list">${allOwned.map(u => `<span class="owned-chip" title="${esc(u.name)}"><i>${icon('check')}</i>${esc(u.name)}</span>`).join('')}</div>`;
    }
    scroll.innerHTML = html;
    scroll.scrollTop = keepScroll;
  }

  function buyUpgrade(id) {
    const u = UPGRADE_MAP[id];
    if (!u || state.upgrades[id] || !upgradeReqMet(u)) return;
    if (!canAfford(u.cost)) { sfxDeny(); return; }
    const hadFocus = document.activeElement instanceof Element && document.activeElement.matches('#upgradeScroll [data-upgrade]');
    state.cash = Math.max(0, state.cash - u.cost);
    state.upgrades[id] = true;
    state.upgradesBoughtTotal = (state.upgradesBoughtTotal || 0) + 1;
    sfxUpgrade();
    checkAchievements(false);
    renderUpgrades();
    renderBuildings();
    refreshBuyUI();
    updateHUD();
    saveGame(true);
    showToast({ tone: '', icon: u.icon, title: `Ulepszenie: ${u.name}`, text: `${u.tag} · działa od teraz do końca rundy.`, duration: 3600 });
    if (hadFocus) {
      const nextBtn = els.upgradeScroll.querySelector('.buy-btn:not(:disabled)') || els.upgradeScroll.querySelector('.buy-btn');
      const fallback = $id('tabBtn-upgrades');
      const target = nextBtn || fallback;
      if (target) { try { target.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
    }
  }

  /* ---------- Prestiż ---------- */
  function updatePrestigeHud() {
    if (!els.pShares) return;
    const gain = sharesGain(state.runEarned);
    const sealGain = sealsGain(state.runEarned);
    const pct = clamp((state.runEarned / PRESTIGE_MIN) * 100, 0, 100);
    setText(els.pShares, formatInt(state.shares));
    setText(els.pBonus, '×' + formatMult(1 + state.shares * SHARE_BONUS));
    setText(els.pRounds, formatInt(state.prestigeCount));
    els.pProgress.style.width = pct.toFixed(1) + '%';
    const pctText = pct >= 100 ? '100%' : (Math.round(pct * 10) / 10).toString().replace('.', ',') + '%';
    setText(els.pPercent, pctText);
    if (gain > 0) {
      setText(els.pGain, `+${sharesLabel(gain)}`);
      setText(els.pDesc, `Cel osiągnięty! Otrzymasz też ${sealsLabel(sealGain)} dla Rady Nadzorczej.`);
      setText(els.pNeed, 'Gotowe do emisji');
      els.btnPrestige.disabled = false;
      setText(els.btnPrestige, `Zorganizuj IPO · +${sharesLabel(gain)}`);
    } else {
      setText(els.pGain, '0 akcji');
      setText(els.pDesc, 'Zbierz 1 mln zł kaucji w tej rundzie, aby wejść na giełdę.');
      setText(els.pNeed, `Brakuje ${formatMoney(Math.max(0, PRESTIGE_MIN - state.runEarned))}`);
      els.btnPrestige.disabled = true;
      setText(els.btnPrestige, 'Zablokowane do 1 mln zł');
    }
  }

  function doPrestige() {
    const gain = sharesGain(state.runEarned);
    const sealGain = sealsGain(state.runEarned);
    if (gain <= 0) { closeModal(); return; }
    const now = Date.now();
    state.shares += gain;
    state.seals += sealGain;
    state.prestigeCount += 1;
    state.bestRun = Math.max(state.bestRun || 0, state.runEarned);
    state.cash = startCash();
    state.runEarned = 0;
    state.buildings = {};
    const oki = startOkienka();
    if (oki > 0) state.buildings.okienko = oki;
    state.upgrades = {};
    state.boostUntil = 0;
    state.clickBurstUntil = 0;
    state.incomeBurstUntil = 0;
    state.surgeUntil = 0;
    state.crowdUntil = 0;
    state.goldenUntil = 0;
    state.goldenNextAt = now + 36000;
    combo = 0;
    comboLastAt = 0;
    autoTimer = 0;
    boostWasActive = '';
    hideGoldenElement();
    els.starterTip.classList.remove('is-hidden');
    closeModal();
    setBuyMode(1, true);
    goalFilter = 'all';
    switchTab('invest', { silent: true });
    renderAll();
    saveGame(true);
    sfxPrestige();
    burstConfetti(90);
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    openModal(prestigeSuccessHTML(gain, sealGain));
  }

  /* ---------- Klienci z opakowaniami (warianty złotego klienta) ---------- */
  function goldenCooldownMs() { return rand(60000, 90000) * goldenCdMult(); }

  function pickGoldenType() {
    const total = GOLDEN_POOL.reduce((sum, item) => sum + item[1], 0);
    let roll = Math.random() * total;
    for (const [type, weight] of GOLDEN_POOL) {
      roll -= weight;
      if (roll < 0) return type;
    }
    return 'walizka';
  }

  function hideGoldenElement() {
    if (els.goldenClient) els.goldenClient.hidden = true;
  }

  function setGoldenVisual() {
    if (!els.goldenClient) return;
    const type = GOLDEN_TYPES[state.goldenType] ? state.goldenType : 'walizka';
    const def = GOLDEN_TYPES[type];
    els.goldenClient.classList.remove('type-walizka', 'type-szturm', 'type-hurt');
    els.goldenClient.classList.add('type-' + type);
    if (els.goldenIcon) els.goldenIcon.innerHTML = iconRaw(def.icon);
    setText(els.goldenTitle, def.name);
    setText(els.goldenSub, def.sub);
    els.goldenClient.setAttribute('aria-label', `Złap: ${def.name}`);
  }

  function showGoldenElement() {
    if (!els.goldenClient) return;
    setGoldenVisual();
    els.goldenClient.style.setProperty('--gx', state.goldenX.toFixed(1) + '%');
    els.goldenClient.style.setProperty('--gy', state.goldenY.toFixed(1) + '%');
    els.goldenClient.hidden = false;
  }

  function spawnGolden(now) {
    state.goldenX = rand(2, 42);
    state.goldenY = rand(12, 56);
    state.goldenType = pickGoldenType();
    state.goldenUntil = now + GOLDEN_MS;
    showGoldenElement();
    if (els.goldenTimerBar) els.goldenTimerBar.style.transform = 'scaleX(1)';
    const def = GOLDEN_TYPES[state.goldenType];
    showToast({ tone: 'gold', icon: def.icon, title: def.name, text: 'Pojawił się na scenie. Kliknij go, zanim zniknie!', duration: 4500 });
    if (state.sound) sfxGoldenAppear();
  }

  function updateGolden(now) {
    if (!els.goldenClient) return;
    if (state.goldenUntil > now) {
      if (els.goldenClient.hidden) showGoldenElement();
      const left = Math.max(0, state.goldenUntil - now);
      if (els.goldenTimerBar) els.goldenTimerBar.style.transform = `scaleX(${(left / GOLDEN_MS).toFixed(4)})`;
      return;
    }
    if (state.goldenUntil !== 0) {
      state.goldenUntil = 0;
      state.goldenNextAt = now + goldenCooldownMs();
      hideGoldenElement();
      return;
    }
    if (now >= state.goldenNextAt) spawnGolden(now);
  }

  function claimGolden() {
    const now = Date.now();
    if (state.goldenUntil <= now) { hideGoldenElement(); return; }
    const type = GOLDEN_TYPES[state.goldenType] ? state.goldenType : 'walizka';
    const def = GOLDEN_TYPES[type];
    const bonusCash = Math.max(clickPower(false) * 15, incomePerSec(false) * 10, 15) * def.cashMult;
    addEarned(bonusCash);
    state.goldenClicked++;
    const sec = def.durationSec();
    state[def.targetKey] = now + sec * 1000;
    state.goldenUntil = 0;
    state.goldenNextAt = now + goldenCooldownMs();
    hideGoldenElement();
    sfxGolden();
    burstConfetti(type === 'hurt' ? 28 : 34);
    showToast({ tone: 'gold', icon: def.icon, title: `${def.name} +${formatMoney(bonusCash)}`, text: def.toastText(sec), duration: 5200 });
    checkAchievements(false);
    renderBuildings();
    refreshBuyUI();
    updateHUD();
    checkRankUp();
    saveGame(true);
  }

  /* ---------- Trofea: siatka i podsumowanie ---------- */
  function updateTrophySummary() {
    if (!els.trophyBonusChip) return;
    const unlocked = achCount();
    const total = ACHIEVEMENTS.length;
    const bonus = Math.round(unlocked * ACH_BONUS * 100);
    setText(els.trophyBonusChip, `+${formatInt(bonus)}%`);
    setText(els.trophyCount, `${unlocked} / ${total}`);
    setText(els.trophyUnlockedNote, `${unlocked} z ${total} zdobytych`);
    const r = RANKS[rankIndexFor(state.totalEarned)];
    setText(els.trophyRankName, r.name);
    setText(els.trophyRankNote, r.note);
  }

  function renderTrophyGrid() {
    if (!els.trophyGrid) return;
    const scroll = els.trophiesScroll;
    const keep = scroll ? scroll.scrollTop : 0;
    els.trophyGrid.innerHTML = ACHIEVEMENTS.map(a => {
      const unlocked = !!state.achievements[a.id];
      const rawCur = Number(a.cur(state));
      const cur = Math.max(0, Math.min(a.goal, Number.isFinite(rawCur) ? rawCur : 0));
      const pct = clamp((cur / a.goal) * 100, 0, 100);
      let progressText;
      if (unlocked) progressText = 'Zdobyte';
      else if (a.kind === 'money') progressText = `${formatMoneyValue(cur)} / ${formatMoneyValue(a.goal)} zł`;
      else progressText = `${formatInt(cur)} / ${formatInt(a.goal)}`;
      return `<article class="trophy ${unlocked ? 'is-unlocked' : 'is-locked'}" data-ach="${a.id}" title="${esc(a.name)}">
        ${unlocked ? `<span class="trophy-check">${icon('check')}</span>` : ''}
        <div class="trophy-icon">${icon(a.icon)}</div>
        <div class="trophy-copy">
          <strong>${esc(a.name)}</strong>
          <span>${esc(a.desc)}</span>
          <div class="trophy-progress">
            <div class="progress"><span style="width:${pct.toFixed(1)}%"></span></div>
            <em>${progressText}</em>
          </div>
        </div>
      </article>`;
    }).join('');
    if (scroll) scroll.scrollTop = keep;
    updateTrophySummary();
  }

  /* ---------- Rada Nadzorcza: Złote Kapsle i przywileje ---------- */
  function refreshPerkUI() {
    if (!els.perkList) return;
    $$('[data-perk]', els.perkList).forEach(btn => {
      const p = PERK_MAP[btn.dataset.perk];
      if (!p) return;
      const lvl = perkLevel(p.id);
      const maxed = lvl >= p.max;
      const cost = maxed ? 0 : p.costs[lvl];
      const disabled = maxed || state.seals < cost;
      if (btn.disabled !== disabled) btn.disabled = disabled;
      btn.classList.toggle('is-maxed', maxed);
      const card = btn.closest('.perk-card');
      if (card) card.classList.toggle('can-buy', !disabled);
    });
  }

  function renderPerks() {
    if (!els.perkList) return;
    const scroll = els.prestigeScroll;
    const keep = scroll ? scroll.scrollTop : 0;
    els.perkList.innerHTML = PERKS.map(p => {
      const lvl = perkLevel(p.id);
      const maxed = lvl >= p.max;
      const cost = maxed ? 0 : p.costs[lvl];
      return `<article class="perk-card${maxed ? ' is-maxed' : ''}" data-perk-card="${p.id}">
        <div class="perk-icon tone-${p.tone}">${icon(p.icon)}</div>
        <div class="perk-info">
          <div class="perk-head"><strong>${esc(p.name)}</strong><span class="perk-level">${lvl}/${p.max}</span></div>
          <p class="perk-desc">${esc(p.desc)}</p>
          <div class="perk-effect"><span>Teraz: ${esc(perkValueText(p, lvl))}</span>${maxed ? '<em>Maksymalny poziom</em>' : `<em>Po zakupie: ${esc(perkValueText(p, lvl + 1))}</em>`}</div>
        </div>
        <button class="perk-btn${maxed ? ' is-maxed' : ''}" type="button" data-perk="${p.id}" aria-label="${maxed ? `${esc(p.name)} — poziom maksymalny` : `Kup ${esc(p.name)} za ${cost} ${plural(cost, 'kapsel', 'kapsle', 'kapsli')}`}"${maxed ? ' disabled' : ''}>
          <span>${maxed ? 'Max' : 'Kup'}</span>${maxed ? '' : `<strong>${formatInt(cost)}${icon('cap')}</strong>`}
        </button>
      </article>`;
    }).join('');
    if (scroll) scroll.scrollTop = keep;
    refreshPerkUI();
  }

  function updateSealHud() {
    setText(els.sealBalance, formatInt(state.seals));
    setText(els.perkCounter, `${perkLevelsBought()} / ${TOTAL_PERK_LEVELS}`);
    refreshPerkUI();
  }

  function buyPerk(id) {
    const p = PERK_MAP[id];
    if (!p) return;
    const lvl = perkLevel(id);
    if (lvl >= p.max) { sfxDeny(); return; }
    const cost = p.costs[lvl];
    if (state.seals < cost) { sfxDeny(); return; }
    const hadFocus = document.activeElement instanceof Element && document.activeElement.matches('#perkList [data-perk]');
    state.seals -= cost;
    state.sealsSpent = (state.sealsSpent || 0) + cost;
    state.perks[id] = lvl + 1;
    state.perksBought = (state.perksBought || 0) + 1;
    autoTimer = 0;
    sfxPerk();
    showToast({ tone: 'gold', icon: p.icon, title: `Rada Nadzorcza: ${p.name}`, text: `Poziom ${lvl + 1}/${p.max} · ${perkValueText(p, lvl + 1)}.`, duration: 4400 });
    renderPerks();
    renderBuildings();
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    refreshTasksUI();
    saveGame(true);
    if (hadFocus) {
      const nextBtn = els.perkList.querySelector(`[data-perk="${id}"]:not(:disabled)`) || els.perkList.querySelector('[data-perk]:not(:disabled)');
      if (nextBtn) { try { nextBtn.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
    }
  }

  /* ---------- Aktywne zdolności ---------- */
  function updateAbilityBar(now = Date.now()) {
    if (!els.powerButtons || !els.powerButtons.length) return;
    els.powerButtons.forEach(btn => {
      const def = ABILITY_MAP[btn.dataset.ability];
      if (!def) return;
      const unlocked = !!def.unlock();
      const readyAt = state.abilityReadyAt[def.id] || 0;
      const remaining = Math.max(0, readyAt - now);
      let activeLeft = 0;
      if (def.id === 'surge') activeLeft = Math.max(0, state.surgeUntil - now);
      else if (def.id === 'crowd') activeLeft = Math.max(0, state.crowdUntil - now);
      let status;
      let barPct;
      let mode;
      if (!unlocked) {
        status = def.lockText();
        barPct = 0;
        mode = 'locked';
      } else if (activeLeft > 0) {
        status = `Aktywne · ${Math.ceil(activeLeft / 1000)} s`;
        barPct = clamp(activeLeft / (def.duration * 1000), 0, 1) * 100;
        mode = 'active';
      } else if (remaining > 0) {
        status = `Odnowienie · ${Math.ceil(remaining / 1000)} s`;
        barPct = clamp(1 - remaining / (def.cooldown * 1000), 0, 1) * 100;
        mode = 'cooling';
      } else {
        status = def.readyText();
        barPct = 100;
        mode = 'ready';
      }
      btn.classList.toggle('is-locked', mode === 'locked');
      btn.classList.toggle('is-cooling', mode === 'cooling');
      btn.classList.toggle('is-ready', mode === 'ready');
      btn.classList.toggle('is-active', mode === 'active');
      const disabled = mode === 'locked' || mode === 'cooling';
      if (btn.disabled !== disabled) btn.disabled = disabled;
      setText(btn.querySelector('.js-ability-status'), status);
      const bar = btn.querySelector('.js-ability-bar');
      if (bar) bar.style.width = barPct.toFixed(1) + '%';
      btn.setAttribute('aria-label', `${def.name}: ${status}`);
      btn.title = `${def.desc} Odnowienie: ${def.cooldown} s.`;
    });
  }

  function useAbility(id) {
    const def = ABILITY_MAP[id];
    if (!def) return;
    const now = Date.now();
    if (!def.unlock() || (state.abilityReadyAt[id] || 0) > now) { sfxDeny(); return; }
    if (id === 'surge') {
      state.surgeUntil = now + def.duration * 1000;
      showToast({ tone: 'gold', icon: 'bolt', title: def.toastTitle, text: def.toastText, duration: 3800 });
    } else if (id === 'crowd') {
      state.crowdUntil = now + def.duration * 1000;
      showToast({ tone: 'gold', icon: 'megaphone', title: def.toastTitle, text: def.toastText, duration: 3800 });
    } else {
      const amount = abilityAdvanceAmount();
      addEarned(amount);
      burstConfetti(20);
      showToast({ tone: 'gold', icon: 'coins', title: def.toastTitle, text: `+${formatMoney(amount)} od razu w kasie. Kolejna zaliczka za ${def.cooldown} s.`, duration: 4200 });
    }
    state.abilityReadyAt[id] = now + def.cooldown * 1000;
    state.abilityUses[id] = (state.abilityUses[id] || 0) + 1;
    state.abilitiesUsed = (state.abilitiesUsed || 0) + 1;
    sfxAbility(id);
    renderBuildings();
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    refreshTasksUI();
    saveGame(true);
  }

  /* ---------- Seria zwrotów i autoklik ---------- */
  function updateComboUI(now = Date.now()) {
    if (!els.comboPill) return;
    const active = combo > 0 && now - comboLastAt <= COMBO_WINDOW_MS;
    if (!active) {
      if (!els.comboPill.hidden) els.comboPill.hidden = true;
      return;
    }
    if (els.comboPill.hidden) els.comboPill.hidden = false;
    setText(els.comboText, `Seria ×${formatMult(comboMult())}`);
    setText(els.comboSub, `${formatInt(combo)} ${plural(combo, 'zwrot', 'zwroty', 'zwrotów')} z rzędu`);
    if (els.comboBar) els.comboBar.style.width = (clamp(1 - (now - comboLastAt) / COMBO_WINDOW_MS, 0, 1) * 100).toFixed(1) + '%';
    els.comboPill.classList.toggle('is-hot', combo >= 25);
  }

  function performAutoClick() {
    if (!state || perkLevel('automat') <= 0) return;
    const gain = clickPower(true);
    if (!(gain > 0)) return;
    addEarned(gain);
    state.totalClicks++;
    state.autoClicks = (state.autoClicks || 0) + 1;
    if (els.floatLayer && !document.hidden) {
      const r = els.floatLayer.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        spawnFloat(clamp(r.width * 0.72 + rand(-10, 10), r.width * 0.2, r.width * 0.82), clamp(r.height * 0.72 + rand(-8, 8), r.height * 0.2, r.height * 0.82), `+${formatMoney(gain)}`, { dx: rand(-8, 8), auto: true });
      }
    }
  }

  /* ---------- Zlecenia z rynku ---------- */
  function contractCounter(tplId, s = state) {
    const tpl = CONTRACT_TEMPLATES[tplId];
    return tpl ? tpl.counter(s) : 0;
  }
  function contractGoalFor(tplId, tier, s = state) {
    const tpl = CONTRACT_TEMPLATES[tplId];
    if (!tpl) return 1;
    return Math.max(1, Math.round(tpl.goal(tier, s)));
  }
  function contractProgress(slot, s = state) {
    const tpl = CONTRACT_TEMPLATES[slot.tpl];
    const raw = Math.max(0, contractCounter(slot.tpl, s));
    const cur = tpl && tpl.absolute ? raw : Math.max(0, raw - slot.base);
    const goal = Math.max(1, slot.goal);
    return { cur, goal, ready: cur >= goal };
  }
  function contractReward(slot) {
    const tpl = CONTRACT_TEMPLATES[slot.tpl];
    if (!tpl) return 0;
    const base = Math.max(incomePerSec(false) * 60, clickPower(false) * 45, 150);
    return base * (tpl.mult || 1) * (1 + 0.35 * slot.tier);
  }
  function contractSealReward(slot) {
    const tpl = CONTRACT_TEMPLATES[slot.tpl];
    return tpl && tpl.seals ? tpl.seals(slot.tier) : 0;
  }
  function makeContract(tplId) {
    const tpl = CONTRACT_TEMPLATES[tplId];
    const tier = Math.max(0, Math.floor(state.contractTiers[tplId] || 0));
    return { tpl: tplId, tier, base: tpl && tpl.absolute ? 0 : contractCounter(tplId), goal: contractGoalFor(tplId, tier) };
  }
  function contractTemplateEligible(id) {
    const tpl = CONTRACT_TEMPLATES[id];
    if (!tpl) return false;
    if (tpl.pool && !tpl.pool(state)) return false;
    const tier = Math.max(0, Math.floor(state.contractTiers[id] || 0));
    return tpl.maxTier == null || tier <= tpl.maxTier;
  }
  function pickContractTemplate(exclude = []) {
    let pool = Object.keys(CONTRACT_TEMPLATES).filter(id => !exclude.includes(id) && contractTemplateEligible(id));
    if (!pool.length) pool = Object.keys(CONTRACT_TEMPLATES).filter(id => contractTemplateEligible(id));
    if (!pool.length) pool = Object.keys(CONTRACT_TEMPLATES).filter(id => CONTRACT_TEMPLATES[id].maxTier == null);
    if (!pool.length) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function ensureContracts() {
    if (!Array.isArray(state.contracts)) state.contracts = [];
    state.contracts = state.contracts.filter(c => c && CONTRACT_TEMPLATES[c.tpl]).slice(0, CONTRACT_SLOTS);
    if (!state.contracts.length) {
      for (const id of CONTRACT_INITIAL) state.contracts.push(makeContract(id));
    }
    let guard = 0;
    while (state.contracts.length < CONTRACT_SLOTS && guard < 30) {
      guard++;
      const used = state.contracts.map(c => c.tpl);
      const tpl = pickContractTemplate(used);
      if (!tpl) break;
      state.contracts.push(makeContract(tpl));
    }
  }
  function readyContractCount() {
    if (!Array.isArray(state.contracts)) return 0;
    let n = 0;
    for (const slot of state.contracts) if (contractProgress(slot).ready) n++;
    return n;
  }
  function contractTierLabel(tier) { return `Poziom ${tier + 1}`; }

  function renderContracts() {
    if (!els.contractList) return;
    ensureContracts();
    const scroll = els.contractsScroll;
    const keep = scroll ? scroll.scrollTop : 0;
    els.contractList.innerHTML = state.contracts.map((slot, index) => {
      const tpl = CONTRACT_TEMPLATES[slot.tpl];
      if (!tpl) return '';
      const prog = contractProgress(slot);
      const reward = contractReward(slot);
      const sealReward = contractSealReward(slot);
      const pct = clamp((prog.cur / prog.goal) * 100, 0, 100);
      return `<article class="contract-card task-card${prog.ready ? ' is-ready' : ''}" data-contract-index="${index}">
        <div class="contract-icon tone-${tpl.tone}">${icon(tpl.icon)}</div>
        <div class="contract-info">
          <div class="contract-top"><h3>${esc(tpl.name)}</h3><span class="contract-tier">${contractTierLabel(slot.tier)}</span></div>
          <p class="contract-desc">${esc(tpl.desc(slot.goal))}</p>
          <div class="contract-progress">
            <div class="progress"><span class="js-contract-bar" style="width:${pct.toFixed(1)}%"></span></div>
            <em class="js-contract-count">${formatInt(Math.min(prog.cur, prog.goal))} / ${formatInt(prog.goal)}</em>
          </div>
          <div class="contract-reward">
            <span>${icon('coins')} +<b class="js-contract-reward">${esc(formatMoney(reward))}</b></span>
            ${sealReward ? `<span class="is-seal">${icon('cap')} +${formatInt(sealReward)} ${plural(sealReward, 'kapsel', 'kapsle', 'kapsli')}</span>` : ''}
          </div>
        </div>
        <button class="contract-btn" type="button" data-claim-contract="${index}" aria-label="Odbierz zlecenie: ${esc(tpl.name)}" disabled>W toku</button>
      </article>`;
    }).join('');
    if (scroll) scroll.scrollTop = keep;
    refreshContractsUI();
  }

  function refreshContractsUI() {
    if (!els.contractList) return;
    let readyCount = 0;
    $$('.contract-card', els.contractList).forEach(card => {
      const idx = Number(card.dataset.contractIndex);
      const slot = state.contracts[idx];
      if (!slot) return;
      const tpl = CONTRACT_TEMPLATES[slot.tpl];
      if (!tpl) return;
      const prog = contractProgress(slot);
      if (prog.ready) readyCount++;
      const pct = clamp((prog.cur / prog.goal) * 100, 0, 100);
      card.classList.toggle('is-ready', prog.ready);
      const bar = card.querySelector('.js-contract-bar');
      if (bar) bar.style.width = pct.toFixed(1) + '%';
      setText(card.querySelector('.js-contract-count'), `${formatInt(Math.min(prog.cur, prog.goal))} / ${formatInt(prog.goal)}`);
      setText(card.querySelector('.js-contract-reward'), formatMoney(contractReward(slot)));
      const btn = card.querySelector('[data-claim-contract]');
      if (btn) {
        if (btn.disabled === prog.ready) btn.disabled = !prog.ready;
        setText(btn, prog.ready ? 'Odbierz' : 'W toku');
        btn.setAttribute('aria-label', `${prog.ready ? 'Odbierz' : 'W toku'} zlecenie: ${tpl.name}`);
      }
    });
    const count = state.contracts.length || CONTRACT_SLOTS;
    if (els.contractsNote) setText(els.contractsNote, readyCount ? `${readyCount} ${plural(readyCount, 'zlecenie gotowe', 'zlecenia gotowe', 'zleceń gotowych')} do odbioru` : `${count} aktywnych zleceń`);
  }

  function claimContract(index) {
    const slot = state.contracts[index];
    if (!slot) return;
    const tpl = CONTRACT_TEMPLATES[slot.tpl];
    if (!tpl) return;
    const prog = contractProgress(slot);
    if (!prog.ready) { sfxDeny(); return; }
    const reward = contractReward(slot);
    const sealReward = contractSealReward(slot);
    addEarned(reward);
    if (sealReward > 0) state.seals += sealReward;
    state.contractsDone = (state.contractsDone || 0) + 1;
    state.contractTiers[slot.tpl] = Math.max(state.contractTiers[slot.tpl] || 0, slot.tier) + 1;
    const currentTpls = state.contracts.map(c => c.tpl);
    let nextTpl = pickContractTemplate(currentTpls);
    if (!nextTpl) nextTpl = pickContractTemplate(currentTpls.filter(id => id !== slot.tpl));
    if (!nextTpl) nextTpl = 'klik';
    state.contracts[index] = makeContract(nextTpl);
    sfxContract();
    burstConfetti(24);
    showToast({ tone: 'gold', icon: tpl.icon, title: `Zlecenie ukończone: ${tpl.name}`, text: `+${formatMoney(reward)}${sealReward ? ` i +${sealsLabel(sealReward)}` : ''}. Na jego miejscu jest już nowe zlecenie!`, duration: 4600 });
    renderContracts();
    renderGoals();
    refreshTasksUI();
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    saveGame(true);
  }

  /* ---------- Zadania nieskończone (∞): logika i UI ---------- */
  function infinityGoalFor(tplId, tier) {
    const tpl = INFINITY_MAP[tplId];
    if (!tpl) return 1;
    return Math.max(1, Math.round(tpl.goal(Math.max(0, tier))));
  }
  function infinityProgress(slot, s = state) {
    const tpl = INFINITY_MAP[slot.id];
    const raw = tpl ? Math.max(0, tpl.counter(s)) : 0;
    const cur = tpl && tpl.absolute ? raw : Math.max(0, raw - slot.base);
    const goal = Math.max(1, slot.goal);
    return { cur, goal, ready: cur >= goal, pct: clamp((cur / goal) * 100, 0, 100) };
  }
  function infinityReward(slot) {
    const tpl = INFINITY_MAP[slot.id];
    if (!tpl) return 0;
    const base = Math.max(150, incomePerSec(false) * 30, clickPower(false) * 25);
    return base * (tpl.mult || 1) * (1 + 0.4 * slot.tier);
  }
  function infinitySealReward(slot) {
    const level = slot.tier + 1;
    if (level % 5 !== 0) return 0;
    return 1 + Math.floor(level / 25);
  }
  function makeInfinityTask(tplId) {
    const tpl = INFINITY_MAP[tplId];
    return {
      id: tplId,
      tier: 0,
      base: tpl && tpl.absolute ? 0 : (tpl ? tpl.counter(state) : 0),
      goal: infinityGoalFor(tplId, 0)
    };
  }
  function ensureInfinityTasks() {
    if (!Array.isArray(state.infinityTasks)) state.infinityTasks = [];
    const byId = {};
    for (const slot of state.infinityTasks) {
      if (!slot || !INFINITY_MAP[slot.id] || byId[slot.id]) continue;
      const tpl = INFINITY_MAP[slot.id];
      const tier = clamp(Math.floor(toNumber(slot.tier, 0)), 0, INFINITY_MAX_TIER);
      const base = tpl.absolute ? 0 : Math.max(0, toNumber(slot.base, 0));
      const rawGoal = Math.floor(toNumber(slot.goal, 0));
      const goal = rawGoal > 0 ? rawGoal : infinityGoalFor(slot.id, tier);
      byId[slot.id] = { id: slot.id, tier, base, goal };
    }
    state.infinityTasks = INFINITY_TASKS.map(tpl => byId[tpl.id] || makeInfinityTask(tpl.id));
  }
  function readyInfinityCount() {
    ensureInfinityTasks();
    let n = 0;
    for (const slot of state.infinityTasks) if (infinityProgress(slot).ready) n++;
    return n;
  }
  function renderInfinityTasks() {
    if (!els.infinityList) return;
    ensureInfinityTasks();
    const scroll = els.contractsScroll;
    const keep = scroll ? scroll.scrollTop : 0;
    els.infinityList.innerHTML = state.infinityTasks.map((slot, index) => {
      const tpl = INFINITY_MAP[slot.id];
      if (!tpl) return '';
      const prog = infinityProgress(slot);
      return taskCardHTML({
        attrs: `data-infinity-task="${slot.id}" data-infinity-index="${index}"`,
        js: `js-inf-${slot.id}`,
        iconName: tpl.icon, tone: tpl.tone, name: tpl.name,
        badge: `∞ · Poziom ${slot.tier + 1}`,
        desc: tpl.desc(slot.goal),
        curText: taskValueText(tpl.fmt || 'int', Math.min(prog.cur, prog.goal)),
        goalText: taskValueText(tpl.fmt || 'int', prog.goal),
        pct: prog.pct, reward: infinityReward(slot),
        rewardSeals: infinitySealReward(slot),
        ready: prog.ready, claimed: false, claimWord: 'Odbierz',
        claimAttr: `data-claim-infinity="${index}"`
      });
    }).join('');
    if (scroll) scroll.scrollTop = keep;
    refreshInfinityUI();
  }
  function refreshInfinityUI() {
    if (!els.infinityList) return;
    ensureInfinityTasks();
    let readyCount = 0;
    $$('[data-infinity-task]', els.infinityList).forEach(card => {
      const index = Number(card.dataset.infinityIndex);
      const slot = state.infinityTasks[index];
      if (!slot) return;
      const tpl = INFINITY_MAP[slot.id];
      if (!tpl) return;
      const prog = infinityProgress(slot);
      if (prog.ready) readyCount++;
      card.classList.toggle('is-ready', prog.ready);
      const bar = card.querySelector(`.js-inf-${slot.id}-bar`);
      if (bar) bar.style.width = prog.pct.toFixed(1) + '%';
      const fmt = tpl.fmt || 'int';
      setText(card.querySelector(`.js-inf-${slot.id}-count`), `${taskValueText(fmt, Math.min(prog.cur, prog.goal))} / ${taskValueText(fmt, prog.goal)}`);
      setText(card.querySelector(`.js-inf-${slot.id}-reward`), formatMoney(infinityReward(slot)));
      const btn = card.querySelector('[data-claim-infinity]');
      if (btn) {
        if (btn.disabled === prog.ready) btn.disabled = !prog.ready;
        setText(btn, prog.ready ? 'Odbierz' : 'W toku');
        btn.setAttribute('aria-label', `${prog.ready ? 'Odbierz' : 'W toku'} zadanie nieskończone: ${tpl.name}`);
      }
    });
    if (els.infinityNote) {
      setText(els.infinityNote, readyCount
        ? `${readyCount} ${plural(readyCount, 'gotowe', 'gotowe', 'gotowych')} · ∞ bez końca`
        : '∞ bez końca · co 5 poziomów kapsel');
    }
  }
  function claimInfinityTask(index) {
    ensureInfinityTasks();
    const slot = state.infinityTasks[index];
    if (!slot) return;
    const tpl = INFINITY_MAP[slot.id];
    if (!tpl) return;
    const prog = infinityProgress(slot);
    if (!prog.ready) { sfxDeny(); return; }
    const reward = infinityReward(slot);
    const sealReward = infinitySealReward(slot);
    addEarned(reward);
    if (sealReward > 0) state.seals += sealReward;
    state.infinityDone = (state.infinityDone || 0) + 1;
    slot.tier = Math.min(INFINITY_MAX_TIER, slot.tier + 1);
    slot.base = tpl.absolute ? 0 : tpl.counter(state);
    slot.goal = infinityGoalFor(slot.id, slot.tier);
    sfxContract();
    burstConfetti(20);
    showToast({ tone: 'gold', icon: tpl.icon, title: `Zadanie ∞ ukończone: ${tpl.name}`, text: `+${formatMoney(reward)}${sealReward ? ` i +${sealsLabel(sealReward)}` : ''}. Poziom ${slot.tier + 1} już czeka!`, duration: 4600 });
    renderInfinityTasks();
    refreshTasksUI();
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    saveGame(true);
  }

  /* ---------- Odbierz wszystko ---------- */
  function claimAllReady() {
    const now = Date.now();
    ensureContracts();
    ensureQuests(now);
    ensureInfinityTasks();

    const readyContracts = [];
    state.contracts.forEach((slot, index) => {
      if (!slot) return;
      const tpl = CONTRACT_TEMPLATES[slot.tpl];
      if (!tpl || !contractProgress(slot).ready) return;
      readyContracts.push({ index, slot, tpl, reward: contractReward(slot), seals: contractSealReward(slot) });
    });

    const readyQuests = [];
    for (const kind of ['daily', 'weekly']) {
      const weekly = kind === 'weekly';
      const board = weekly ? state.weeklyBoard : state.dailyBoard;
      if (!board) continue;
      board.items.forEach(item => {
        if (!item || item.claimed) return;
        if (!questProgress(item).ready) return;
        const tpl = QUEST_MAP[item.id];
        if (!tpl) return;
        readyQuests.push({ kind, weekly, item, tpl, reward: questReward(item, weekly), seals: questSealReward(item, weekly) });
      });
    }

    const readyGoals = [];
    for (const g of GOALS) {
      if (state.goalsClaimed[g.id]) continue;
      if (!goalProgress(g).ready) continue;
      readyGoals.push({ g, reward: goalReward(g), seals: g.seals || 0 });
    }

    const readyInf = [];
    state.infinityTasks.forEach((slot, index) => {
      if (!slot) return;
      const tpl = INFINITY_MAP[slot.id];
      if (!tpl || !infinityProgress(slot).ready) return;
      readyInf.push({ index, slot, tpl, reward: infinityReward(slot), seals: infinitySealReward(slot) });
    });

    const giftReady = dailyReady(now);
    const giftReward = dailyRewardAmount();
    let count = 0, cash = 0, seals = 0;
    const parts = { contract: 0, daily: 0, weekly: 0, goal: 0, infinity: 0, gift: 0 };

    for (const rq of readyQuests) {
      rq.item.claimed = true;
      if (rq.weekly) state.weeklyQuestsDone = (state.weeklyQuestsDone || 0) + 1;
      else state.dailyQuestsDone = (state.dailyQuestsDone || 0) + 1;
      cash += rq.reward; seals += rq.seals; count++;
      parts[rq.kind]++;
    }
    for (const rg of readyGoals) {
      state.goalsClaimed[rg.g.id] = true;
      state.goalsDone = (state.goalsDone || 0) + 1;
      cash += rg.reward; seals += rg.seals; count++;
      parts.goal++;
    }
    if (giftReady) {
      state.dailyClaimedAt = now;
      cash += giftReward;
      count++;
      parts.gift++;
    }
    for (const rc of readyContracts) {
      state.contractsDone = (state.contractsDone || 0) + 1;
      state.contractTiers[rc.slot.tpl] = Math.max(state.contractTiers[rc.slot.tpl] || 0, rc.slot.tier) + 1;
      cash += rc.reward; seals += rc.seals; count++;
      parts.contract++;
    }
    for (const ri of readyInf) {
      state.infinityDone = (state.infinityDone || 0) + 1;
      ri.nextTier = Math.min(INFINITY_MAX_TIER, ri.slot.tier + 1);
      cash += ri.reward; seals += ri.seals; count++;
      parts.infinity++;
    }
    if (!count) { sfxDeny(); return; }

    addEarned(cash);
    if (seals > 0) state.seals += seals;

    if (readyContracts.length) {
      const claimedIdx = new Set(readyContracts.map(rc => rc.index));
      const used = state.contracts.filter((c, idx) => !claimedIdx.has(idx) && c).map(c => c.tpl);
      for (const rc of readyContracts) {
        let nextTpl = pickContractTemplate(used);
        if (!nextTpl) nextTpl = pickContractTemplate(used.concat([rc.slot.tpl]));
        if (!nextTpl) nextTpl = 'klik';
        used.push(nextTpl);
        state.contracts[rc.index] = makeContract(nextTpl);
      }
    }
    for (const ri of readyInf) {
      const slot = ri.slot;
      slot.tier = ri.nextTier;
      slot.base = ri.tpl.absolute ? 0 : ri.tpl.counter(state);
      slot.goal = infinityGoalFor(ri.tpl.id, slot.tier);
    }

    renderTaskBoard();
    refreshDailyUI(now);
    burstConfetti(Math.min(70, 18 + count * 4));
    if (parts.gift && count === 1) sfxDaily(); else sfxContract();

    const bits = [];
    if (parts.gift) bits.push('premia dzienna');
    if (parts.contract) bits.push(`${parts.contract} ${plural(parts.contract, 'zlecenie', 'zlecenia', 'zleceń')}`);
    if (parts.daily) bits.push(`${parts.daily} ${plural(parts.daily, 'wyzwanie dnia', 'wyzwania dnia', 'wyzwań dnia')}`);
    if (parts.weekly) bits.push(`${parts.weekly} ${plural(parts.weekly, 'wyzwanie tygodnia', 'wyzwania tygodnia', 'wyzwań tygodnia')}`);
    if (parts.infinity) bits.push(`${parts.infinity} ${plural(parts.infinity, 'zadanie ∞', 'zadania ∞', 'zadań ∞')}`);
    if (parts.goal) bits.push(`${parts.goal} ${plural(parts.goal, 'cel', 'cele', 'celów')}`);
    showToast({
      tone: 'gold', icon: 'check',
      title: `Odebrano wszystko: ${count} ${plural(count, 'zadanie', 'zadania', 'zadań')}`,
      text: `+${formatMoney(cash)}${seals ? ` i +${sealsLabel(seals)}` : ''}${bits.length ? ` · ${bits.join(', ')}` : ''}.`,
      duration: 5200
    });

    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    saveGame(true);
  }

  /* ---------- Wyzwania dnia i tygodnia ---------- */
  function taskValueText(fmt, v) {
    if (fmt === 'money') return formatMoney(v);
    if (fmt === 'time') return formatDuration(v);
    if (fmt === 'rate') return formatRate(v);
    return formatInt(v);
  }

  function sanitizeQuestBoard(raw, kind, now) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.items)) return null;
    const count = kind === 'weekly' ? WEEKLY_QUEST_COUNT : DAILY_QUEST_COUNT;
    if (raw.items.length !== count) return null;
    const items = [];
    const seen = new Set();
    for (const it of raw.items) {
      if (!it || typeof it !== 'object') return null;
      const tpl = QUEST_MAP[it.id];
      if (!tpl || seen.has(it.id)) return null;
      const goal = Math.max(1, Math.floor(toNumber(it.goal, 1)));
      const base = tpl.absolute ? 0 : Math.max(0, toNumber(it.base, 0));
      items.push({ id: it.id, base, goal, claimed: it.claimed === true });
      seen.add(it.id);
    }
    const startAt = Math.min(now, Math.floor(toNumber(raw.startAt, now)));
    const cycle = Math.max(1, Math.floor(toNumber(raw.cycle, 1)));
    return { startAt, cycle, items };
  }

  function questGoalFor(tpl, weekly, cycle, now = Date.now()) {
    return Math.max(1, Math.round(tpl.goal(weekly, cycle, now)));
  }
  function makeQuestItem(tplId, weekly, cycle, now) {
    const tpl = QUEST_MAP[tplId];
    const base = tpl.absolute ? 0 : Math.max(0, tpl.counter(state));
    return { id: tplId, base, goal: questGoalFor(tpl, weekly, cycle, now), claimed: false };
  }
  function ensureQuestBoard(kind, now = Date.now()) {
    const key = kind === 'week' || kind === 'weekly' ? 'weeklyBoard' : 'dailyBoard';
    const weekly = key === 'weeklyBoard';
    const span = weekly ? WEEK_MS : DAILY_MS;
    const count = weekly ? WEEKLY_QUEST_COUNT : DAILY_QUEST_COUNT;
    let board = state[key];
    const valid = board && Array.isArray(board.items) && board.items.length === count && board.items.every(it => it && QUEST_MAP[it.id]) && now - board.startAt < span;
    if (valid) return board;
    const cycle = board && Number.isFinite(board.cycle) ? Math.floor(board.cycle) + 1 : 1;
    const items = [];
    const used = new Set();
    let guard = 0;
    while (items.length < count && guard < 60) {
      guard++;
      const pool = Object.keys(QUEST_TEMPLATES).filter(id => {
        if (used.has(id)) return false;
        const tpl = QUEST_TEMPLATES[id];
        return !tpl.pool || tpl.pool(state, weekly ? 'weekly' : 'daily');
      });
      if (!pool.length) break;
      const id = pool[Math.floor(Math.random() * pool.length)];
      used.add(id);
      items.push(makeQuestItem(id, weekly, cycle, now));
    }
    board = { startAt: now, cycle, items };
    state[key] = board;
    return board;
  }
  function ensureQuests(now = Date.now()) {
    ensureQuestBoard('daily', now);
    ensureQuestBoard('weekly', now);
  }
  function questProgress(item) {
    const tpl = QUEST_MAP[item.id];
    if (!tpl) return { cur: 0, goal: 1, ready: false, claimed: true, pct: 0 };
    const raw = Math.max(0, tpl.counter(state));
    const cur = tpl.absolute ? raw : Math.max(0, raw - item.base);
    const goal = Math.max(1, item.goal);
    return { cur, goal, ready: cur >= goal, claimed: !!item.claimed, pct: clamp((cur / goal) * 100, 0, 100) };
  }
  function questReward(item, weekly) {
    const tpl = QUEST_MAP[item.id];
    const base = Math.max(incomePerSec(false) * (weekly ? 450 : 120), clickPower(false) * (weekly ? 210 : 60), 150);
    return base * (tpl ? (tpl.mult || 1) : 1) * (weekly ? 4 : 1);
  }
  function questSealReward(item, weekly) { return weekly ? 1 : 0; }
  function readyQuestCount(kind = 'daily', now = Date.now()) {
    const key = kind === 'weekly' ? 'weeklyBoard' : 'dailyBoard';
    const board = state[key];
    if (!board || !Array.isArray(board.items)) return 0;
    let n = 0;
    for (const item of board.items) {
      const prog = questProgress(item);
      if (prog.ready && !prog.claimed) n++;
    }
    return n;
  }
  function questResetText(kind, now = Date.now()) {
    const key = kind === 'weekly' ? 'weeklyBoard' : 'dailyBoard';
    const span = kind === 'weekly' ? WEEK_MS : DAILY_MS;
    const board = state[key];
    if (!board) return '';
    return `Reset za ${formatDuration(Math.max(0, Math.ceil((board.startAt + span - now) / 1000)))}`;
  }

  function taskCardHTML(opts) {
    const { attrs, js, iconName, tone, name, badge, desc, curText, goalText, pct, reward, rewardSeals, ready, claimed, claimWord } = opts;
    return `<article class="contract-card task-card${claimed ? ' is-claimed' : ready ? ' is-ready' : ''}" ${attrs}>
      <div class="contract-icon tone-${tone}">${icon(iconName)}</div>
      <div class="contract-info">
        <div class="contract-top"><h3>${esc(name)}</h3><span class="contract-tier">${esc(badge)}</span></div>
        <p class="contract-desc">${esc(desc)}</p>
        <div class="contract-progress">
          <div class="progress"><span class="${js}-bar" style="width:${pct.toFixed(1)}%"></span></div>
          <em class="${js}-count">${esc(curText)} / ${esc(goalText)}</em>
        </div>
        <div class="contract-reward">
          <span>${icon('coins')} +<b class="${js}-reward">${esc(formatMoney(reward))}</b></span>
          ${rewardSeals ? `<span class="is-seal">${icon('cap')} +${formatInt(rewardSeals)} ${plural(rewardSeals, 'kapsel', 'kapsle', 'kapsli')}</span>` : ''}
        </div>
      </div>
      <button class="contract-btn" type="button" ${opts.claimAttr} ${claimed || !ready ? 'disabled' : ''}>${claimed ? 'Odebrane' : ready ? claimWord : 'W toku'}</button>
    </article>`;
  }

  function renderQuests() {
    if (!els.dailyQuestList || !els.weeklyQuestList) return;
    ensureQuests();
    const scroll = els.contractsScroll;
    const keep = scroll ? scroll.scrollTop : 0;
    const renderSet = (kind, board) => board.items.map((item, index) => {
      const tpl = QUEST_MAP[item.id];
      if (!tpl) return '';
      const prog = questProgress(item);
      const fmt = tpl.fmt || 'int';
      return taskCardHTML({
        attrs: `data-quest="${kind}:${index}"`,
        js: `js-quest-${kind}-${index}`,
        iconName: tpl.icon, tone: tpl.tone, name: tpl.name,
        badge: kind === 'weekly' ? 'Tydzień' : 'Dzień',
        desc: tpl.desc(item.goal),
        curText: taskValueText(fmt, Math.min(prog.cur, prog.goal)),
        goalText: taskValueText(fmt, prog.goal),
        pct: prog.pct, reward: questReward(item, kind === 'weekly'),
        rewardSeals: questSealReward(item, kind === 'weekly'),
        ready: prog.ready, claimed: prog.claimed, claimWord: 'Odbierz',
        claimAttr: `data-claim-quest="${kind}:${index}"`
      });
    }).join('');
    els.dailyQuestList.innerHTML = renderSet('daily', state.dailyBoard);
    els.weeklyQuestList.innerHTML = renderSet('weekly', state.weeklyBoard);
    if (scroll) scroll.scrollTop = keep;
    refreshQuestsUI();
  }

  function refreshQuestsUI(now = Date.now()) {
    if (!els.dailyQuestList || !els.weeklyQuestList) return;
    const sig = b => b ? `${b.startAt}:${b.cycle}` : '';
    const before = sig(state.dailyBoard) + '|' + sig(state.weeklyBoard);
    ensureQuests(now);
    const after = sig(state.dailyBoard) + '|' + sig(state.weeklyBoard);
    if (before !== after) { renderQuests(); return; }
    for (const kind of ['daily', 'weekly']) {
      const board = kind === 'weekly' ? state.weeklyBoard : state.dailyBoard;
      const list = kind === 'weekly' ? els.weeklyQuestList : els.dailyQuestList;
      if (!board || !list) continue;
      const fmtOf = id => (QUEST_MAP[id] && QUEST_MAP[id].fmt) || 'int';
      $$('.task-card[data-quest^="' + kind + ':"]', list).forEach(card => {
        const index = Number(String(card.dataset.quest).split(':')[1]);
        const item = board.items[index];
        if (!item) return;
        const tpl = QUEST_MAP[item.id];
        if (!tpl) return;
        const prog = questProgress(item);
        card.classList.toggle('is-ready', prog.ready && !prog.claimed);
        card.classList.toggle('is-claimed', prog.claimed);
        const fmt = fmtOf(item.id);
        const bar = card.querySelector(`.js-quest-${kind}-${index}-bar`);
        if (bar) bar.style.width = prog.pct.toFixed(1) + '%';
        setText(card.querySelector(`.js-quest-${kind}-${index}-count`), `${taskValueText(fmt, Math.min(prog.cur, prog.goal))} / ${taskValueText(fmt, prog.goal)}`);
        setText(card.querySelector(`.js-quest-${kind}-${index}-reward`), formatMoney(questReward(item, kind === 'weekly')));
        const btn = card.querySelector('[data-claim-quest]');
        if (btn) {
          const disabled = !prog.ready || prog.claimed;
          if (btn.disabled !== disabled) btn.disabled = disabled;
          setText(btn, prog.claimed ? 'Odebrane' : prog.ready ? 'Odbierz' : 'W toku');
          btn.setAttribute('aria-label', `${prog.claimed ? 'Odebrane' : prog.ready ? 'Odbierz' : 'W toku'} wyzwanie: ${tpl.name}`);
        }
      });
      const note = kind === 'weekly' ? els.weeklyQuestsNote : els.dailyQuestsNote;
      if (note) {
        const done = board.items.filter(it => it.claimed).length;
        setText(note, `${done}/${board.items.length} odebrane · ${questResetText(kind, now)}`);
      }
    }
  }

  function claimQuest(kind, index) {
    const now = Date.now();
    ensureQuests(now);
    const weekly = kind === 'weekly';
    const board = weekly ? state.weeklyBoard : state.dailyBoard;
    const item = board && board.items[index];
    if (!item || item.claimed) { sfxDeny(); return; }
    const prog = questProgress(item);
    if (!prog.ready) { sfxDeny(); return; }
    const tpl = QUEST_MAP[item.id];
    const reward = questReward(item, weekly);
    const sealReward = questSealReward(item, weekly);
    item.claimed = true;
    addEarned(reward);
    if (sealReward > 0) state.seals += sealReward;
    if (weekly) state.weeklyQuestsDone = (state.weeklyQuestsDone || 0) + 1;
    else state.dailyQuestsDone = (state.dailyQuestsDone || 0) + 1;
    sfxContract();
    if (weekly) burstConfetti(28);
    showToast({ tone: 'gold', icon: tpl.icon, title: `${weekly ? 'Wyzwanie tygodnia' : 'Wyzwanie dnia'} ukończone: ${tpl.name}`, text: `+${formatMoney(reward)}${sealReward ? ` i +${sealsLabel(sealReward)}` : ''}. Tak trzymaj!`, duration: 4400 });
    renderQuests();
    renderGoals();
    refreshTasksUI(now);
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    saveGame(true);
  }

  /* ---------- Cele rozwoju ---------- */
  let goalFilter = 'all';

  function goalProgress(g) {
    const raw = Number(g.cur(state));
    const cur = Number.isFinite(raw) ? Math.max(0, raw) : 0;
    const goal = Math.max(1, g.goal);
    return { cur, goal, ready: cur >= goal, claimed: !!state.goalsClaimed[g.id], pct: clamp((cur / goal) * 100, 0, 100) };
  }
  function goalReward(g) {
    const base = Math.max(100, incomePerSec(false) * 20, clickPower(false) * 15);
    return base * (g.reward || 1);
  }
  function readyGoalCount() {
    let n = 0;
    for (const g of GOALS) {
      if (state.goalsClaimed[g.id]) continue;
      if (goalProgress(g).ready) n++;
    }
    return n;
  }
  function claimedGoalCount() {
    let n = 0;
    for (const g of GOALS) if (state.goalsClaimed[g.id]) n++;
    return n;
  }
  function readyTaskCount(now = Date.now()) {
    return readyContractCount() + readyInfinityCount() + readyGoalCount() + readyQuestCount('daily', now) + readyQuestCount('weekly', now) + (dailyReady(now) ? 1 : 0);
  }
  function renderGoalFilters() {
    if (!els.goalFilters) return;
    const chips = [{ id: 'all', label: 'Wszystkie' }, { id: 'ready', label: 'Gotowe' }].concat(GOAL_CATS);
    els.goalFilters.innerHTML = chips.map(c => `<button class="goal-chip${goalFilter === c.id ? ' is-active' : ''}" type="button" data-goal-filter="${c.id}" aria-pressed="${goalFilter === c.id ? 'true' : 'false'}">${esc(c.label)}</button>`).join('');
  }
  function renderGoals() {
    if (!els.goalList) return;
    renderGoalFilters();
    const scroll = els.contractsScroll;
    const keep = scroll ? scroll.scrollTop : 0;
    const items = GOALS.filter(g => {
      if (goalFilter === 'all') return true;
      if (goalFilter === 'ready') { const p = goalProgress(g); return p.ready && !p.claimed; }
      return g.cat === goalFilter;
    });
    if (!items.length) {
      els.goalList.innerHTML = goalFilter === 'ready'
        ? '<p class="task-empty">Brak celów gotowych do odbioru. Graj dalej — zaraz coś wpadnie!</p>'
        : '<p class="task-empty">Brak celów w tej kategorii.</p>';
    } else {
      els.goalList.innerHTML = items.map(g => {
        const p = goalProgress(g);
        return taskCardHTML({
          attrs: `data-goal-card="${g.id}" data-cat="${g.cat}"`,
          js: `js-goal-${g.id}`,
          iconName: g.icon, tone: g.tone, name: g.name,
          badge: (GOAL_CATS.find(c => c.id === g.cat) || { label: 'Cel' }).label,
          desc: g.desc,
          curText: taskValueText(g.fmt || 'int', Math.min(p.cur, p.goal)),
          goalText: taskValueText(g.fmt || 'int', p.goal),
          pct: p.pct, reward: goalReward(g), rewardSeals: g.seals || 0,
          ready: p.ready, claimed: p.claimed, claimWord: 'Odbierz',
          claimAttr: `data-claim-goal="${g.id}"`
        });
      }).join('');
    }
    if (scroll) scroll.scrollTop = keep;
    refreshGoalsUI();
  }
  function refreshGoalsUI() {
    if (!els.goalList) return;
    $$('[data-goal-card]', els.goalList).forEach(card => {
      const g = GOAL_MAP[card.dataset.goalCard];
      if (!g) return;
      const p = goalProgress(g);
      card.classList.toggle('is-ready', p.ready && !p.claimed);
      card.classList.toggle('is-claimed', p.claimed);
      const bar = card.querySelector(`.js-goal-${g.id}-bar`);
      if (bar) bar.style.width = p.pct.toFixed(1) + '%';
      setText(card.querySelector(`.js-goal-${g.id}-count`), `${taskValueText(g.fmt || 'int', Math.min(p.cur, p.goal))} / ${taskValueText(g.fmt || 'int', p.goal)}`);
      setText(card.querySelector(`.js-goal-${g.id}-reward`), formatMoney(goalReward(g)));
      const btn = card.querySelector('[data-claim-goal]');
      if (btn) {
        const disabled = !p.ready || p.claimed;
        if (btn.disabled !== disabled) btn.disabled = disabled;
        setText(btn, p.claimed ? 'Odebrane' : p.ready ? 'Odbierz' : 'W toku');
        btn.setAttribute('aria-label', `${p.claimed ? 'Odebrane' : p.ready ? 'Odbierz' : 'W toku'} cel: ${g.name}`);
      }
    });
    setText(els.goalCounter, `${claimedGoalCount()} / ${GOALS.length} odebranych`);
  }
  function claimGoal(id) {
    const g = GOAL_MAP[id];
    if (!g || state.goalsClaimed[id]) { sfxDeny(); return; }
    const p = goalProgress(g);
    if (!p.ready) { sfxDeny(); return; }
    const reward = goalReward(g);
    const seals = g.seals || 0;
    state.goalsClaimed[id] = true;
    addEarned(reward);
    if (seals > 0) state.seals += seals;
    state.goalsDone = (state.goalsDone || 0) + 1;
    sfxContract();
    burstConfetti(22);
    showToast({ tone: 'gold', icon: g.icon, title: `Cel osiągnięty: ${g.name}`, text: `+${formatMoney(reward)}${seals ? ` i +${sealsLabel(seals)}` : ''}. Kolejny cel już czeka!`, duration: 4600 });
    renderGoals();
    refreshTasksUI();
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    saveGame(true);
  }
  function setGoalFilter(filter) {
    const valid = filter === 'all' || filter === 'ready' || GOAL_CATS.some(c => c.id === filter);
    goalFilter = valid ? filter : 'all';
    renderGoals();
  }
  function refreshTasksSummary(now = Date.now()) {
    const ready = readyTaskCount(now);
    if (els.contractsCounter) setText(els.contractsCounter, ready > 0 ? `${ready} ${plural(ready, 'zadanie gotowe', 'zadania gotowe', 'zadań gotowych')}` : 'Brak gotowych');
    if (els.btnClaimAll) {
      const disabled = ready === 0;
      if (els.btnClaimAll.disabled !== disabled) els.btnClaimAll.disabled = disabled;
      els.btnClaimAll.classList.toggle('has-ready', ready > 0);
      els.btnClaimAll.setAttribute('aria-label', ready > 0 ? `Odbierz wszystkie gotowe nagrody (${ready})` : 'Brak gotowych nagród do odebrania');
    }
  }
  function refreshTasksUI(now = Date.now()) {
    ensureInfinityTasks();
    ensureQuests(now);
    refreshContractsUI();
    refreshQuestsUI(now);
    refreshInfinityUI();
    refreshGoalsUI();
    refreshTasksSummary(now);
  }
  function renderTaskBoard() {
    ensureContracts();
    ensureInfinityTasks();
    ensureQuests();
    renderContracts();
    renderQuests();
    renderInfinityTasks();
    renderGoals();
    refreshTasksUI();
  }

  /* ---------- Codzienna zbiórka ---------- */
  function dailyRewardAmount() {
    return Math.max(100, incomePerSec(false) * 150, clickPower(false) * 50);
  }
  function dailyReady(now = Date.now()) {
    return !state.dailyClaimedAt || now - state.dailyClaimedAt >= DAILY_MS;
  }
  function dailyShortWait(sec) {
    if (sec >= 3600) return `Za ${Math.ceil(sec / 3600)} godz.`;
    return `Za ${Math.max(1, Math.ceil(sec / 60))} min`;
  }
  function refreshDailyUI(now = Date.now()) {
    if (!els.dailyCard) return;
    const ready = dailyReady(now);
    const reward = dailyRewardAmount();
    els.dailyCard.classList.toggle('is-ready', ready);
    if (ready) {
      setText(els.dailyTitle, 'Dzienna zbiórka gotowa');
      setText(els.dailySub, `Odbierz +${formatMoney(reward)} kaucji. Kolejna premia za 20 godzin.`);
      if (els.btnDaily) {
        if (els.btnDaily.disabled) els.btnDaily.disabled = false;
        setText(els.btnDaily, 'Odbierz');
        els.btnDaily.setAttribute('aria-label', `Odbierz dzienną zbiórkę: +${formatMoney(reward)}`);
      }
      if (els.dailyBar) els.dailyBar.style.width = '100%';
    } else {
      const elapsed = clamp(now - state.dailyClaimedAt, 0, DAILY_MS);
      const rem = Math.max(0, DAILY_MS - elapsed);
      const sec = Math.ceil(rem / 1000);
      setText(els.dailyTitle, 'Dzienna zbiórka');
      setText(els.dailySub, `Następna premia za ${formatDuration(sec)}`);
      if (els.btnDaily) {
        if (!els.btnDaily.disabled) els.btnDaily.disabled = true;
        setText(els.btnDaily, dailyShortWait(sec));
        els.btnDaily.setAttribute('aria-label', `Dzienna zbiórka dostępna za ${formatDuration(sec)}`);
      }
      if (els.dailyBar) els.dailyBar.style.width = ((elapsed / DAILY_MS) * 100).toFixed(1) + '%';
    }
  }
  function claimDaily() {
    const now = Date.now();
    if (!dailyReady(now)) { sfxDeny(); return; }
    const reward = dailyRewardAmount();
    addEarned(reward);
    state.dailyClaimedAt = now;
    sfxDaily();
    burstConfetti(42);
    showToast({ tone: 'gold', icon: 'gift', title: 'Dzienna zbiórka odebrana!', text: `+${formatMoney(reward)} wpłynęło do kasy. Wróć za 20 godzin.`, duration: 4600 });
    refreshDailyUI(now);
    refreshTasksUI(now);
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    saveGame(true);
  }

  /* ---------- Pasek HUD ---------- */
  function setBadge(el, value) {
    if (!el) return;
    const show = value !== 0 && value !== '' && value != null;
    if (!show) {
      if (!el.hidden) el.hidden = true;
      el.dataset.v = '';
      return;
    }
    const txt = String(value);
    if (el.hidden || el.dataset.v !== txt) {
      el.hidden = false;
      el.textContent = txt;
      el.dataset.v = txt;
      if (!el.classList.contains('tab-badge--gold') && !reduceMotion.matches) {
        el.classList.remove('is-bump');
        void el.offsetWidth;
        el.classList.add('is-bump');
      }
    }
  }

  function countAffordableBuildingKinds() {
    let n = 0;
    for (const b of BUILDINGS) {
      if (!buildingUnlocked(b)) continue;
      const count = state.buyMode === 'max' ? maxAffordable(b) : (Number(state.buyMode) || 1);
      if (count > 0 && canAfford(costForN(b, count, owned(b.id)))) n++;
    }
    return n;
  }

  function countAffordableUpgrades() {
    let n = 0;
    for (const u of UPGRADES) {
      if (!state.upgrades[u.id] && upgradeReqMet(u) && canAfford(u.cost)) n++;
    }
    return n;
  }

  function updateHUD() {
    const now = Date.now();
    const boostSig = activeIncomeSig(now);
    const inc = incomePerSec();
    const click = clickPower();
    setText(els.cashValue, formatMoneyValue(state.cash));
    setText(els.incomeDisplay, '+' + formatRate(inc));
    setText(els.clickPowerDisplay, formatMoney(click));
    setText(els.multiplierDisplay, '×' + formatMult(globalMult() * incomeBoostMult()));
    setText(els.totalEarnedDisplay, formatMoney(state.totalEarned));
    setText(els.clickerGain, '+ ' + formatMoney(click));

    // Pasek aktywnych premii (klienci, zdolności)
    if (els.boostPill) {
      let shown = null;
      for (const type of ['hurt', 'szturm', 'walizka']) {
        const def = GOLDEN_TYPES[type];
        const until = state[def.targetKey] || 0;
        if (until > now) { shown = { def, until }; break; }
      }
      if (shown) {
        if (els.boostPill.hidden) els.boostPill.hidden = false;
        els.boostPill.classList.remove('is-szturm', 'is-hurt');
        if (shown.def.pillClass) els.boostPill.classList.add(shown.def.pillClass);
        if (els.boostPillIcon) els.boostPillIcon.innerHTML = iconRaw(shown.def.pillIcon);
        setText(els.boostText, `${shown.def.pillLabel} · ${Math.max(1, Math.ceil((shown.until - now) / 1000))} s`);
      } else if (!els.boostPill.hidden) {
        els.boostPill.hidden = true;
      }
    }
    if (els.surgePill) {
      if (state.surgeUntil > now) {
        if (els.surgePill.hidden) els.surgePill.hidden = false;
        setText(els.surgeText, `Klik ×7 · ${Math.max(1, Math.ceil((state.surgeUntil - now) / 1000))} s`);
      } else if (!els.surgePill.hidden) els.surgePill.hidden = true;
    }
    if (els.crowdPill) {
      if (state.crowdUntil > now) {
        if (els.crowdPill.hidden) els.crowdPill.hidden = false;
        setText(els.crowdText, `Wpływy ×5 · ${Math.max(1, Math.ceil((state.crowdUntil - now) / 1000))} s`);
      } else if (!els.crowdPill.hidden) els.crowdPill.hidden = true;
    }
    updateComboUI(now);
    if (els.autoChip) els.autoChip.hidden = perkLevel('automat') <= 0;
    updateAbilityBar(now);
    updateSealHud();

    // Ranga i pasek postępu
    const idx = rankIndexFor(state.totalEarned);
    const cur = RANKS[idx];
    const next = RANKS[idx + 1];
    setText(els.rankBadgeName, cur.name);
    setText(els.rankCurName, cur.name);
    let pct = 1;
    if (next) {
      pct = clamp((state.totalEarned - cur.min) / (next.min - cur.min), 0, 1);
      setText(els.rankNextText, `Następna ranga: ${next.name}`);
      setText(els.rankProgressText, `${formatMoney(state.totalEarned)} / ${formatMoney(next.min)}`);
    } else {
      setText(els.rankNextText, 'Szczyt sieci zwrotów osiągnięty');
      setText(els.rankProgressText, 'Ranga maksymalna');
    }
    els.rankProgressBar.style.width = (pct * 100).toFixed(1) + '%';

    // Trofea: podsumowanie i statystyki
    updateTrophySummary();
    setText(els.statClicks, formatInt(state.totalClicks));
    setText(els.statBuildings, formatInt(totalBuildings()));
    setText(els.statUpgrades, `${upgradesBought()} / ${UPGRADES.length}`);
    setText(els.statGolden, formatInt(state.goldenClicked));
    setText(els.statCrits, formatInt(state.crits));
    setText(els.statTime, formatDuration(state.playTime));

    // Plakietki zakładek
    const nInvest = countAffordableBuildingKinds();
    const nUpgrades = countAffordableUpgrades();
    setBadge(els.badgeInvest, nInvest > 9 ? '9+' : nInvest);
    setBadge(els.badgeUpgrades, nUpgrades > 9 ? '9+' : nUpgrades);
    setBadge(els.badgePrestige, sharesGain(state.runEarned) > 0 ? '!' : 0);
    setBadge(els.badgeContracts, readyTaskCount(now) > 0 ? '!' : 0);
    if (els.badgeTrophies) els.badgeTrophies.hidden = true;

    setText(els.ledgerNo, String(Math.min(9999, state.prestigeCount + 1)).padStart(4, '0'));
    updatePrestigeHud();
  }

  function renderAll() {
    ensureContracts();
    ensureQuests();
    renderBuildings();
    renderUpgrades();
    renderPerks();
    renderTaskBoard();
    renderTrophyGrid();
    updateHUD();
    refreshBuyUI();
    refreshPerkUI();
    refreshDailyUI();
    updateSoundUI();
  }

  /* ---------- Zakładki ---------- */
  function switchTab(tab, opts = {}) {
    if (!TABS.includes(tab)) tab = 'invest';
    state.tab = tab;
    els.tabs.forEach(btn => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.tabIndex = active ? 0 : -1;
    });
    els.tabPanes.forEach(pane => { pane.hidden = pane.id !== 'tab-' + tab; });
    if (tab === 'invest') renderBuildings();
    else if (tab === 'upgrades') renderUpgrades();
    else if (tab === 'prestige') { updatePrestigeHud(); renderPerks(); updateSealHud(); }
    else if (tab === 'contracts') { ensureQuests(); renderTaskBoard(); refreshDailyUI(); }
    else if (tab === 'trophies') { renderTrophyGrid(); updateTrophySummary(); }
    updateHUD();
    refreshBuyUI();
    if (!opts.silent) sfxTab();
  }

  /* ---------- Pętla gry ---------- */
  function tick() {
    if (!state) return;
    const now = Date.now();
    let dt = (now - lastTickAt) / 1000;
    if (!Number.isFinite(dt) || dt < 0) dt = 0;
    lastTickAt = now;

    if (dt > 20) {
      // Długa przerwa przy otwartej karcie: liczymy jak offline.
      const billed = Math.min(dt, offlineCapSec());
      const rate = offlineRate();
      const gain = incomePerSec(false) * billed * rate;
      if (gain >= 1) {
        addEarned(gain);
        state.offlineEarned += gain;
        showToast({ icon: 'recycle', title: 'Butelkomaty pracowały w tle', text: `Przyjęto zwroty za ${formatMoney(gain)} (${Math.round(rate * 100)}% tempa).`, duration: 4600 });
      }
      state.playTime += Math.min(dt, 12 * 3600);
    } else if (dt > 0) {
      const income = incomePerSec(true);
      if (income > 0) addEarned(income * dt);
      state.playTime += dt;
    }

    pruneExpiredBuffs(now);
    const sig = activeIncomeSig(now);
    if (sig !== boostWasActive) {
      boostWasActive = sig;
      renderBuildings();
    }

    if (perkLevel('automat') > 0 && dt > 0 && dt <= 20) {
      autoTimer += dt;
      let guard = 0;
      while (autoTimer >= 1 && guard < 30) {
        autoTimer -= 1;
        guard++;
        performAutoClick();
      }
      if (autoTimer > 30) autoTimer = 0;
    } else if (dt > 20) {
      autoTimer = 0;
    }

    updateGolden(now);
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
    refreshTasksUI(now);
    refreshDailyUI(now);
    if (now - lastSavedAt >= 5000) saveGame(false);
  }

  /* ---------- Zdarzenia ---------- */
  function syncModeButtons() {
    els.modeButtons.forEach(btn => {
      const active = (btn.dataset.mode === 'max' && state.buyMode === 'max') || Number(btn.dataset.mode) === state.buyMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function trapModalFocus(e) {
    const card = els.modalRoot.querySelector('.modal-card');
    if (!card) return;
    const focusables = $$('button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])', card)
      .filter(el => el.getClientRects().length > 0);
    if (!focusables.length) { e.preventDefault(); return; }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || !card.contains(active)) { e.preventDefault(); last.focus(); }
    } else if (active === last || !card.contains(active)) {
      e.preventDefault(); first.focus();
    }
  }

  function bindEvents() {
    els.btnSound.addEventListener('click', toggleSound);
    els.btnHelp.addEventListener('click', () => { ensureAudio(); openHelp(); });

    els.clicker.addEventListener('click', handleClick);
    els.goldenClient.addEventListener('click', claimGolden);

    els.tabsWrap.addEventListener('click', e => {
      const btn = e.target.closest('.tab');
      if (!btn) return;
      ensureAudio();
      const tab = btn.dataset.tab;
      switchTab(tab, { silent: true });
      sfxTab();
      saveGame();
    });
    els.tabsWrap.addEventListener('keydown', e => {
      const cur = e.target.closest('.tab');
      if (!cur) return;
      const idx = els.tabs.indexOf(cur);
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % els.tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + els.tabs.length) % els.tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = els.tabs.length - 1;
      if (nextIdx === null) return;
      e.preventDefault();
      const nextBtn = els.tabs[nextIdx];
      nextBtn.focus();
      ensureAudio();
      switchTab(nextBtn.dataset.tab, { silent: true });
      sfxTab();
      saveGame();
    });

    els.buildingList.addEventListener('click', e => {
      const btn = e.target.closest('[data-buy]');
      if (!btn) return;
      ensureAudio();
      buyBuilding(btn.dataset.buy);
    });
    els.upgradeScroll.addEventListener('click', e => {
      const btn = e.target.closest('[data-upgrade]');
      if (!btn) return;
      ensureAudio();
      buyUpgrade(btn.dataset.upgrade);
    });
    els.modeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        ensureAudio();
        setBuyMode(btn.dataset.mode === 'max' ? 'max' : Number(btn.dataset.mode));
        saveGame();
      });
    });
    els.btnPrestige.addEventListener('click', () => { ensureAudio(); openPrestigeConfirm(); });

    els.powerBar.addEventListener('click', e => {
      const btn = e.target.closest('[data-ability]');
      if (!btn) return;
      ensureAudio();
      useAbility(btn.dataset.ability);
    });
    els.perkList.addEventListener('click', e => {
      const btn = e.target.closest('[data-perk]');
      if (!btn) return;
      ensureAudio();
      buyPerk(btn.dataset.perk);
    });
    els.contractList.addEventListener('click', e => {
      const btn = e.target.closest('[data-claim-contract]');
      if (!btn) return;
      ensureAudio();
      claimContract(Number(btn.dataset.claimContract));
    });
    els.dailyQuestList.addEventListener('click', e => {
      const btn = e.target.closest('[data-claim-quest]');
      if (!btn) return;
      ensureAudio();
      const [kind, idx] = String(btn.dataset.claimQuest).split(':');
      claimQuest(kind, Number(idx));
    });
    els.weeklyQuestList.addEventListener('click', e => {
      const btn = e.target.closest('[data-claim-quest]');
      if (!btn) return;
      ensureAudio();
      const [kind, idx] = String(btn.dataset.claimQuest).split(':');
      claimQuest(kind, Number(idx));
    });
    els.goalFilters.addEventListener('click', e => {
      const btn = e.target.closest('[data-goal-filter]');
      if (!btn) return;
      ensureAudio();
      setGoalFilter(btn.dataset.goalFilter);
      saveGame();
    });
    els.goalList.addEventListener('click', e => {
      const btn = e.target.closest('[data-claim-goal]');
      if (!btn) return;
      ensureAudio();
      claimGoal(btn.dataset.claimGoal);
    });
    els.infinityList.addEventListener('click', e => {
      const btn = e.target.closest('[data-claim-infinity]');
      if (!btn) return;
      ensureAudio();
      claimInfinityTask(Number(btn.dataset.claimInfinity));
    });
    els.btnClaimAll.addEventListener('click', () => {
      ensureAudio();
      claimAllReady();
    });
    els.btnDaily.addEventListener('click', () => {
      ensureAudio();
      claimDaily();
    });

    els.modalRoot.addEventListener('click', e => {
      const actionEl = e.target.closest('[data-modal-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.modalAction;
      if (action === 'close') closeModal();
      else if (action === 'help') { openModal(helpModalHTML()); }
      else if (action === 'reset-ask') { openModal(resetModalHTML()); }
      else if (action === 'reset-do') { resetGame(); }
      else if (action === 'prestige-do') { doPrestige(); }
      else if (action === 'toggle-sound') { ensureAudio(); toggleSound(); }
    });
    els.modalRoot.addEventListener('mousedown', e => {
      if (e.target === els.modalRoot) closeModal();
    });

    document.addEventListener('keydown', e => {
      if (modalOpen()) {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
        if (e.key === 'Tab') { trapModalFocus(e); return; }
        return;
      }
      if (e.code === 'Space' || e.key === ' ') {
        const t = e.target;
        const tag = t && t.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        if (e.repeat) return;
        els.clicker.classList.add('is-pressed');
        handleClick(null);
      }
    });
    document.addEventListener('keyup', e => {
      if (e.code === 'Space' || e.key === ' ') els.clicker.classList.remove('is-pressed');
    });
    window.addEventListener('blur', () => els.clicker.classList.remove('is-pressed'));

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') saveGame(false);
    });
    window.addEventListener('pagehide', () => saveGame(false));
    window.addEventListener('beforeunload', () => saveGame(false));
  }

  /* ---------- Start ---------- */
  function init() {
    const now = Date.now();
    const loaded = loadState();
    state = loaded.state;
    ensureContracts();
    pruneExpiredBuffs(now);
    combo = 0;
    comboLastAt = 0;
    autoTimer = 0;
    let offlineInfo = null;

    if (loaded.returning) {
      const offlineSec = Math.max(0, (now - state.lastSeen) / 1000);
      if (offlineSec >= 60) {
        const rate = incomePerSec(false);
        const billed = Math.min(offlineSec, offlineCapSec());
        const gain = rate * billed * offlineRate();
        if (gain >= 1) {
          addEarned(gain);
          state.offlineEarned += gain;
          offlineInfo = { seconds: offlineSec, billed, gain, rate, capped: offlineSec > offlineCapSec() };
        }
      }
    }

    if (state.boostUntil <= now) state.boostUntil = 0;
    if (state.goldenUntil > now) {
      // Klient wciąż czeka na scenie (krótka przerwa).
    } else {
      state.goldenUntil = 0;
      if (offlineInfo || state.goldenNextAt < now + 4000) state.goldenNextAt = now + rand(24000, 36000);
    }

    collectEls();
    hydrateIcons();
    updateSoundUI();
    syncModeButtons();
    if (state.totalClicks > 0) els.starterTip.classList.add('is-hidden');
    if (state.goldenUntil > now) showGoldenElement();

    announcedRank = rankIndexFor(state.totalEarned);
    boostWasActive = activeIncomeSig(now);

    bindEvents();
    checkAchievements(true);
    renderAll();
    switchTab(state.tab, { silent: true });

    if (offlineInfo) {
      saveGame(false);
      openModal(offlineModalHTML(offlineInfo));
    }

    lastTickAt = Date.now();
    lastSavedAt = Date.now();
    if (loaded.returning && !offlineInfo) {
      // odśwież lastSeen dopiero przy najbliższym zapisie
    }
    tickHandle = setInterval(tick, 100);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
