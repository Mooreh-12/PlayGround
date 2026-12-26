/* =========================================================
   MAGNAT KAUCJI — silnik gry (vanilla JS, bez zależności)
   ========================================================= */
(() => {
  'use strict';

  const SAVE_KEY = 'magnat-kaucji-save-v1';
  const GROWTH = 1.15;
  const MAX_BUY = 1000;
  const CRIT_CHANCE = 0.08;
  const CRIT_MULT = 8;
  const BOOST_MULT = 3;
  const BOOST_MS = 30000;
  const GOLDEN_MS = 12000;
  const PRESTIGE_MIN = 1000000;
  const SHARE_BONUS = 0.05;
  const ACH_BONUS = 0.02;
  const OFFLINE_RATE = 0.5;
  const OFFLINE_CAP_SEC = 8 * 3600;
  const CLICK_SYNERGY = 0.03;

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
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>'
  };

  function iconRaw(name) {
    return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;
  }
  function icon(name) { return iconRaw(name); }

  /* ---------- Dane gry ---------- */
  const BUILDINGS = [
    { id: 'okienko', name: 'Okienko w kamienicy', short: 'Okienko', desc: 'Sąsiad odda kaucję, zanim zdąży się wyprowadzić.', icon: 'window', tone: 'gold', baseCost: 15, baseRate: 0.2 },
    { id: 'kiosk', name: 'Kiosk „Kaucja 24h”', short: 'Kiosk', desc: 'Przyjmuje kaucje nawet wtedy, gdy reszta miasta śpi.', icon: 'kiosk', tone: 'clay', baseCost: 100, baseRate: 1.2, req: { id: 'okienko', count: 2 } },
    { id: 'lombard', name: 'Lombard „Pod Złotym Zegarem”', short: 'Lombard', desc: 'Kaucja za zegarek, rower i całą kolekcję porcelany.', icon: 'watch', tone: 'teal', baseCost: 850, baseRate: 10, req: { id: 'kiosk', count: 2 } },
    { id: 'fundusz', name: 'Fundusz „Bezpieczny Najem”', short: 'Fundusz', desc: 'Lokatorzy pilnują mieszkań. Twoje pieniądze pilnują lokatorów.', icon: 'shield', tone: 'blue', baseCost: 5500, baseRate: 70, req: { id: 'lombard', count: 2 } },
    { id: 'kancelaria', name: 'Kancelaria „Kaucja & Spółka”', short: 'Kancelaria', desc: 'Drobny druk, wielkie zyski. Umowy pisane wiecznym piórem.', icon: 'scales', tone: 'wine', baseCost: 42000, baseRate: 520, req: { id: 'fundusz', count: 2 } },
    { id: 'bank', name: 'Bank „Trust”', short: 'Bank', desc: 'Od kaucji za mieszkanie do kaucji za całe osiedle.', icon: 'bank', tone: 'gold', baseCost: 280000, baseRate: 3500, req: { id: 'kancelaria', count: 2 } },
    { id: 'gielda', name: 'Giełda Kaucji', short: 'Giełda', desc: 'Kupujesz przyszłość, sprzedajesz teraźniejszość. Zawsze z premią.', icon: 'chart', tone: 'green', baseCost: 2000000, baseRate: 26000, req: { id: 'bank', count: 2 } },
    { id: 'ministerstwo', name: 'Ministerstwo Płynności', short: 'Ministerstwo', desc: 'Ustawowo zapewniamy, że kaucja zawsze wraca. Do nas.', icon: 'landmark', tone: 'navy', baseCost: 15000000, baseRate: 180000, req: { id: 'gielda', count: 2 } },
    { id: 'orbita', name: 'Skarbiec Orbitalny', short: 'Skarbiec', desc: 'Kaucja na orbitę. Grawitacja nie obejmuje lokat.', icon: 'orbit', tone: 'indigo', baseCost: 120000000, baseRate: 1300000, req: { id: 'ministerstwo', count: 2 } },
    { id: 'multiwersum', name: 'Bank Międzykontynentalny', short: 'Multiwersum', desc: 'Kaucje z każdej znanej cywilizacji. Płatne z góry.', icon: 'infinity', tone: 'obsidian', baseCost: 900000000, baseRate: 9500000, req: { id: 'orbita', count: 2 } }
  ];
  const BUILDING_MAP = Object.fromEntries(BUILDINGS.map(b => [b.id, b]));

  const UPGRADES = [
    // Kliknięcia
    { id: 'pieczatka', name: 'Pieczątka z brązu', desc: 'Kliknięcie daje ×2 więcej. Urzędnik wreszcie ma czym stemplować.', icon: 'stamp', tone: 'gold', tag: 'Kliknięcie', cost: 100, effect: { type: 'click', mult: 2 }, req: { type: 'clicks', count: 15 } },
    { id: 'licznik', name: 'Licznik z żarówką', desc: 'Kliknięcie daje ×2 więcej. Za każdym razem robi się jaśniej.', icon: 'bulb', tone: 'gold', tag: 'Kliknięcie', cost: 600, effect: { type: 'click', mult: 2 }, req: { type: 'clicks', count: 60 } },
    { id: 'teczka', name: 'Teczka z logotypem', desc: 'Kliknięcie daje ×3 więcej. Skóra pachnie ambicją.', icon: 'folder', tone: 'clay', tag: 'Kliknięcie', cost: 4500, effect: { type: 'click', mult: 3 }, req: { type: 'clicks', count: 120 } },
    { id: 'charyzma', name: 'Charyzma prezesa', desc: 'Kliknięcie daje ×4 więcej. Jedno spojrzenie wystarcza za pokwitowanie.', icon: 'crown', tone: 'wine', tag: 'Kliknięcie', cost: 50000, effect: { type: 'click', mult: 4 }, req: { type: 'clicks', count: 250 } },
    { id: 'zlote_pioro', name: 'Złote pióro', desc: 'Kliknięcie daje ×5 więcej. Podpisuje umowy, zanim zdążysz je przeczytać.', icon: 'pen', tone: 'gold', tag: 'Kliknięcie', cost: 600000, effect: { type: 'click', mult: 5 }, req: { type: 'clicks', count: 500 } },
    { id: 'przemowienie', name: 'Przemówienie sylwestrowe', desc: 'Kliknięcie daje ×6 więcej. „Kaucja to nie koszt. To początek.”', icon: 'megaphone', tone: 'clay', tag: 'Kliknięcie', cost: 8000000, effect: { type: 'click', mult: 6 }, req: { type: 'clicks', count: 900 } },
    // Ulepszenia budynków
    { id: 'okno_swiatlo', name: 'Ciepłe światło w okienku', desc: 'Okienka dają ×3 więcej. Sąsiedzi wracają z kolejną kaucją.', icon: 'sun', tone: 'gold', tag: 'Okienko', cost: 400, effect: { type: 'building', target: 'okienko', mult: 3 }, req: { type: 'building', target: 'okienko', count: 5 } },
    { id: 'kiosk_szyld', name: 'Szyld z neonem', desc: 'Kioski dają ×3 więcej. Widać je z drugiej strony rzeki.', icon: 'neon', tone: 'clay', tag: 'Kiosk', cost: 2800, effect: { type: 'building', target: 'kiosk', mult: 3 }, req: { type: 'building', target: 'kiosk', count: 5 } },
    { id: 'lombard_zegar', name: 'Zegar z kukułką', desc: 'Lombardy dają ×3 więcej. Kukułka wybija godzinę wypłaty.', icon: 'clock', tone: 'teal', tag: 'Lombard', cost: 22000, effect: { type: 'building', target: 'lombard', mult: 3 }, req: { type: 'building', target: 'lombard', count: 5 } },
    { id: 'fundusz_misja', name: 'Misja „Bezpieczny Najem”', desc: 'Fundusze dają ×3 więcej. Spokój lokatorów jest teraz premium.', icon: 'shield', tone: 'blue', tag: 'Fundusz', cost: 130000, effect: { type: 'building', target: 'fundusz', mult: 3 }, req: { type: 'building', target: 'fundusz', count: 5 } },
    { id: 'kancelaria_toga', name: 'Toga z jedwabiu', desc: 'Kancelarie dają ×3 więcej. Paragrafy nabierają ogłady.', icon: 'scales', tone: 'wine', tag: 'Kancelaria', cost: 1000000, effect: { type: 'building', target: 'kancelaria', mult: 3 }, req: { type: 'building', target: 'kancelaria', count: 5 } },
    { id: 'bank_sejf', name: 'Sejf z podwójnym dnem', desc: 'Banki dają ×3 więcej. Dno jest oczywiście zabezpieczone.', icon: 'vault', tone: 'gold', tag: 'Bank', cost: 6500000, effect: { type: 'building', target: 'bank', mult: 3 }, req: { type: 'building', target: 'bank', count: 5 } },
    { id: 'gielda_algo', name: 'Algorytm „Złoty Byk”', desc: 'Giełdy dają ×3 więcej. Byk nigdy nie schodzi z parkietu.', icon: 'chart', tone: 'green', tag: 'Giełda', cost: 45000000, effect: { type: 'building', target: 'gielda', mult: 3 }, req: { type: 'building', target: 'gielda', count: 5 } },
    { id: 'ministerstwo_lobby', name: 'Lobby przy Nowym Świecie', desc: 'Ministerstwa dają ×3 więcej. Przepisy piszą się same.', icon: 'landmark', tone: 'navy', tag: 'Ministerstwo', cost: 320000000, effect: { type: 'building', target: 'ministerstwo', mult: 3 }, req: { type: 'building', target: 'ministerstwo', count: 5 } },
    { id: 'orbita_antygrawitacja', name: 'Antygrawitacyjny sejf', desc: 'Skarbce orbitalne dają ×3 więcej. Kaucja nie ma prawa spaść.', icon: 'orbit', tone: 'indigo', tag: 'Skarbiec', cost: 2500000000, effect: { type: 'building', target: 'orbita', mult: 3 }, req: { type: 'building', target: 'orbita', count: 5 } },
    { id: 'multiwersum_portal', name: 'Portal wieloświatowy', desc: 'Banki międzykontynentalne dają ×3 więcej. Kaucja jest wszędzie.', icon: 'infinity', tone: 'obsidian', tag: 'Multiwersum', cost: 18000000000, effect: { type: 'building', target: 'multiwersum', mult: 3 }, req: { type: 'building', target: 'multiwersum', count: 5 } },
    // Globalne
    { id: 'system_kolejkowy', name: 'System kolejkowy', desc: 'Wszystkie wpływy ×1,25. Nikt już nie czeka dwa razy.', icon: 'queue', tone: 'teal', tag: 'Globalne', cost: 6000, effect: { type: 'global', mult: 1.25 }, req: { type: 'totalBuildings', count: 12 } },
    { id: 'program_lojalnosciowy', name: 'Program „Kaucja Plus”', desc: 'Wszystkie wpływy ×1,35. Stałych klientów się nie traci.', icon: 'card', tone: 'clay', tag: 'Globalne', cost: 100000, effect: { type: 'global', mult: 1.35 }, req: { type: 'totalBuildings', count: 25 } },
    { id: 'marketing_szeptany', name: 'Marketing szeptany', desc: 'Wszystkie wpływy ×1,5. Plotka szerzy się szybciej niż kredyt.', icon: 'megaphone', tone: 'wine', tag: 'Globalne', cost: 1200000, effect: { type: 'global', mult: 1.5 }, req: { type: 'totalBuildings', count: 40 } },
    { id: 'optymalizacja', name: 'Optymalizacja podatkowa', desc: 'Wszystkie wpływy ×1,75. Kreatywna księgowość w najlepszym wydaniu.', icon: 'percent', tone: 'green', tag: 'Globalne', cost: 15000000, effect: { type: 'global', mult: 1.75 }, req: { type: 'totalBuildings', count: 60 } },
    { id: 'globalizacja', name: 'Globalna ekspansja', desc: 'Wszystkie wpływy ×2. Kaucja mówi we wszystkich językach.', icon: 'globe', tone: 'blue', tag: 'Globalne', cost: 150000000, effect: { type: 'global', mult: 2 }, req: { type: 'totalBuildings', count: 80 } },
    { id: 'moneta', name: 'Moneta z własną podobizną', desc: 'Wszystkie wpływy ×2,5. Portret idealny: zawsze z uśmiechem.', icon: 'coin', tone: 'gold', tag: 'Globalne', cost: 1500000000, effect: { type: 'global', mult: 2.5 }, req: { type: 'totalBuildings', count: 100 } }
  ];
  const UPGRADE_MAP = Object.fromEntries(UPGRADES.map(u => [u.id, u]));

  const ACHIEVEMENTS = [
    { id: 'pierwsza', name: 'Pierwsza kaucja', desc: 'Przyjmij pierwszą kaucję.', icon: 'hand', kind: 'count', goal: 1, cur: s => s.totalClicks },
    { id: 'klikacz', name: 'Palce ze stali', desc: 'Kliknij 100 razy.', icon: 'pointer', kind: 'count', goal: 100, cur: s => s.totalClicks },
    { id: 'maszyna', name: 'Maszyna do kaucji', desc: 'Kliknij 1 000 razy.', icon: 'spark', kind: 'count', goal: 1000, cur: s => s.totalClicks },
    { id: 'pierwsze_okno', name: 'Okno na świat', desc: 'Kup pierwsze okienko.', icon: 'window', kind: 'count', goal: 1, cur: () => totalBuildings() },
    { id: 'kamienica', name: 'Właściciel kamienicy', desc: 'Posiadaj 25 inwestycji.', icon: 'buildings', kind: 'count', goal: 25, cur: () => totalBuildings() },
    { id: 'deweloper', name: 'Kaucjowy deweloper', desc: 'Posiadaj 100 inwestycji.', icon: 'layers', kind: 'count', goal: 100, cur: () => totalBuildings() },
    { id: 'tysiac', name: 'Pierwszy tysiąc', desc: 'Zarób łącznie 1 000 zł.', icon: 'wallet', kind: 'money', goal: 1000, cur: s => s.totalEarned },
    { id: 'styk', name: 'Gruby portfel', desc: 'Zarób łącznie 100 000 zł.', icon: 'coins', kind: 'money', goal: 100000, cur: s => s.totalEarned },
    { id: 'milion', name: 'Milioner z kaucji', desc: 'Zarób łącznie 1 000 000 zł.', icon: 'diamond', kind: 'money', goal: 1000000, cur: s => s.totalEarned },
    { id: 'miliard', name: 'Miliarder kaucji', desc: 'Zarób łącznie 1 000 000 000 zł.', icon: 'crown', kind: 'money', goal: 1000000000, cur: s => s.totalEarned },
    { id: 'walizka', name: 'Klient z walizką', desc: 'Złap Klienta z walizką.', icon: 'briefcase', kind: 'count', goal: 1, cur: s => s.goldenClicked },
    { id: 'lowca', name: 'Seryjny łapacz', desc: 'Złap 5 Klientów z walizką.', icon: 'target', kind: 'count', goal: 5, cur: s => s.goldenClicked },
    { id: 'kolekcjoner', name: 'Kolekcjoner ulepszeń', desc: 'Kup 5 ulepszeń.', icon: 'folder', kind: 'count', goal: 5, cur: () => upgradesBought() },
    { id: 'architekt', name: 'Architekt imperium', desc: 'Kup 15 ulepszeń.', icon: 'layers', kind: 'count', goal: 15, cur: () => upgradesBought() },
    { id: 'krytyk', name: 'Krytyczna kaucja', desc: 'Traf 10 krytycznych kliknięć.', icon: 'bolt', kind: 'count', goal: 10, cur: s => s.crits },
    { id: 'debiut', name: 'Debiut na giełdzie', desc: 'Przeprowadź pierwsze IPO.', icon: 'chart', kind: 'count', goal: 1, cur: s => s.prestigeCount },
    { id: 'wszechswiat', name: 'Od okienka do orbity', desc: 'Posiadaj każdy typ inwestycji.', icon: 'orbit', kind: 'count', goal: BUILDINGS.length, cur: () => ownedTypes() }
  ];

  const RANKS = [
    { min: 0, name: 'Praktykant', note: 'Pierwsze kroki za okienkiem. Każda kaucja gdzieś się zaczyna.' },
    { min: 1000, name: 'Kasjer', note: 'Twoja pieczątka wreszcie wygląda poważnie.' },
    { min: 10000, name: 'Kolektor kaucji', note: 'Sąsiedzi mówią o Tobie „ten od okienka”. Z szacunkiem.' },
    { min: 100000, name: 'Lokalny magnat', note: 'Cała dzielnica oddaje kaucje tylko do Ciebie.' },
    { min: 1000000, name: 'Baron kaucji', note: 'Masz już dość, by myśleć o giełdzie. I o kolejnym sejfie.' },
    { min: 10000000, name: 'Magnat kaucji', note: 'Miasto to za mało. Czas na następne rynki.' },
    { min: 100000000, name: 'Wiceprezes Wszechkaucji', note: 'Nawet podatki przychodzą do Ciebie po poradę.' },
    { min: 1000000000, name: 'Legenda kaucji', note: 'Twoje imię jest wypisane na każdej umowie najmu.' },
    { min: 100000000000, name: 'Byt Kaucjowy', note: 'Kaucja przestała być pieniądzem. Jest prawem wszechświata.' }
  ];

  const TABS = ['invest', 'upgrades', 'prestige', 'trophies'];

  /* ---------- Formatowanie ---------- */
  const NF0 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });
  const NF1 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 1 });
  const NF2 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 2 });
  const NF2F = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const UNITS = [[1e15, 'bld'], [1e12, 'bln'], [1e9, 'mld'], [1e6, 'mln']];

  function formatCompact(n) {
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
    return Math.floor(8 * Math.sqrt(runEarned / PRESTIGE_MIN));
  }
  function sharesLabel(n) { return `${formatInt(n)} ${plural(n, 'akcja', 'akcje', 'akcji')}`; }

  /* ---------- Stan i obliczenia ---------- */
  let state = null;
  let announcedRank = 0;
  let lastClickSoundAt = 0;
  let clickSoundCombo = 0;
  let lastTickAt = Date.now();
  let lastSavedAt = 0;
  let boostWasActive = false;
  let saveFlashTimer = null;
  let tickHandle = null;

  function freshState(now = Date.now()) {
    return {
      v: 1,
      cash: 0, totalEarned: 0, runEarned: 0,
      totalClicks: 0, crits: 0,
      buildings: {}, upgrades: {}, achievements: {},
      shares: 0, prestigeCount: 0, bestRun: 0,
      playTime: 0, goldenClicked: 0, offlineEarned: 0,
      boostUntil: 0, goldenNextAt: now + 18000, goldenUntil: 0, goldenX: 20, goldenY: 26,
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
    s.prestigeCount = Math.floor(toNumber(data.prestigeCount, 0));
    s.bestRun = toNumber(data.bestRun, 0);
    s.playTime = toNumber(data.playTime, 0);
    s.goldenClicked = Math.floor(toNumber(data.goldenClicked, 0));
    s.offlineEarned = toNumber(data.offlineEarned, 0);
    s.boostUntil = toNumber(data.boostUntil, 0);
    s.goldenNextAt = toNumber(data.goldenNextAt, now + 18000);
    s.goldenUntil = toNumber(data.goldenUntil, 0);
    s.goldenX = Math.min(60, Math.max(0, toNumber(data.goldenX, 20)));
    s.goldenY = Math.min(70, Math.max(0, toNumber(data.goldenY, 26)));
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
    return (1 + state.shares * SHARE_BONUS) * globalUpgradeMult() * (1 + achCount() * ACH_BONUS);
  }
  function boostMult() { return state.boostUntil > Date.now() ? BOOST_MULT : 1; }
  function rawBuildingIncome() {
    let total = 0;
    for (const b of BUILDINGS) {
      const n = state.buildings[b.id] || 0;
      if (n > 0) total += n * b.baseRate * buildingUpgradeMult(b.id);
    }
    return total;
  }
  function incomePerSec(includeBoost = true) {
    return rawBuildingIncome() * globalMult() * (includeBoost ? boostMult() : 1);
  }
  function clickPower(includeBoost = true) {
    const base = 1 * clickUpgradeMult() + CLICK_SYNERGY * rawBuildingIncome();
    return base * globalMult() * (includeBoost ? boostMult() : 1);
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
      cashValue: $id('cashValue'), incomeDisplay: $id('incomeDisplay'),
      boostPill: $id('boostPill'), boostText: $id('boostText'),
      rankBadgeName: $id('rankBadgeName'), rankNextText: $id('rankNextText'),
      rankCurName: $id('rankCurName'), rankProgressText: $id('rankProgressText'), rankProgressBar: $id('rankProgressBar'),
      clickPowerDisplay: $id('clickPowerDisplay'), multiplierDisplay: $id('multiplierDisplay'),
      totalEarnedDisplay: $id('totalEarnedDisplay'), clickerGain: $id('clickerGain'),
      tabs: $$('.tab'), tabPanes: $$('.tab-pane'), tabsWrap: document.querySelector('.tabs'),
      badgeInvest: $id('badge-invest'), badgeUpgrades: $id('badge-upgrades'),
      badgePrestige: $id('badge-prestige'), badgeTrophies: $id('badge-trophies'),
      modeButtons: $$('.buy-mode'),
      buildingList: $id('buildingList'),
      upgradeScroll: $id('upgradeScroll'), upgradeCounter: $id('upgradeCounter'),
      prestigeScroll: $id('prestigeScroll'), btnPrestige: $id('btnPrestige'),
      pShares: $id('pShares'), pBonus: $id('pBonus'), pRounds: $id('pRounds'),
      pGain: $id('pGain'), pDesc: $id('pDesc'), pProgress: $id('pProgress'), pPercent: $id('pPercent'), pNeed: $id('pNeed'),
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
    return `${modalCloseBtn}
      <span class="modal-kicker">Instrukcja obsługi kaucji</span>
      <h2 id="modalTitle">Jak zbudować imperium?</h2>
      <p class="modal-lead">Zaczynasz od jednego okienka i pieczątki. Reszta to już tylko kwestia kliknięć — i cierpliwości.</p>
      <div class="help-steps">
        <div class="help-step"><span class="help-num">1</span><div><strong>Klikaj złotą pieczęć</strong><p>Każde kliknięcie to przyjęta kaucja. Możesz też wcisnąć <kbd>SPACJĘ</kbd>. Co jakiś czas trafia się <b>krytyczna kaucja</b> — aż ×8 więcej!</p></div></div>
        <div class="help-step"><span class="help-num">2</span><div><strong>Kupuj inwestycje</strong><p>Okienka, kioski, lombardy i banki zarabiają same, nawet gdy Cię nie ma (offline: 50% tempa do 8 godzin). Przełącznik <b>×1 / ×10 / MAX</b> przyspiesza zakupy.</p></div></div>
        <div class="help-step"><span class="help-num">3</span><div><strong>Łap Klienta z walizką</strong><p>Co jakiś czas na scenie pojawi się złota walizka. Kliknij ją, aby zgarnąć gotówkę i <b>×3 wpływów na 30 sekund</b>.</p></div></div>
        <div class="help-step"><span class="help-num">4</span><div><strong>Inwestuj, zdobywaj trofea i wyjdź na giełdę</strong><p>Ulepszenia mnożą zyski, trofea dają +2% każde. Po zebraniu 1 mln zł wpływów w rundzie zorganizuj <b>IPO</b> — każda akcja to +5% wpływów na zawsze.</p></div></div>
      </div>
      <div class="help-sound">
        <div><strong>Dźwięki biura</strong><span>Delikatne kliknięcia, dzwonki kasy i fanfary.</span></div>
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
      <div class="modal-icon modal-icon--clay">${icon('layers')}</div>
      <span class="modal-kicker">Nowa księga</span>
      <h2 id="modalTitle">Spalić dotychczasowe księgi?</h2>
      <p class="modal-lead">To usunie <strong>cały postęp</strong>: gotówkę, inwestycje, ulepszenia, akcje i trofea. Tej operacji nie da się cofnąć.</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" type="button" data-modal-action="help" data-autofocus>Wróć do instrukcji</button>
        <button class="btn btn-danger" type="button" data-modal-action="reset-do">Tak, zacznij od nowa</button>
      </div>`;
  }

  function prestigeConfirmHTML() {
    const gain = sharesGain(state.runEarned);
    const newBonus = 1 + (state.shares + gain) * SHARE_BONUS;
    return `${modalCloseBtn}
      <div class="modal-icon modal-icon--ink">${icon('ipo')}</div>
      <span class="modal-kicker">Wejście na giełdę</span>
      <h2 id="modalTitle">Zamknąć rundę i zorganizować IPO?</h2>
      <p class="modal-lead">Twoje imperium przejdzie na własność akcjonariuszy. Ty zostajesz z <strong>${sharesLabel(gain)}</strong> i bezcennym doświadczeniem.</p>
      <div class="modal-receipt">
        <div class="receipt-row"><span>Akcje z tej emisji</span><b class="plus">+${sharesLabel(gain)}</b></div>
        <div class="receipt-row"><span>Premia do wpływów na zawsze</span><b class="plus">+${formatInt(gain * SHARE_BONUS * 100)}%</b></div>
        <div class="receipt-row"><span>Łączna premia z akcji</span><b>×${formatMult(newBonus)}</b></div>
        <div class="receipt-row"><span>Gotówka, inwestycje i ulepszenia</span><b class="minus">reset</b></div>
        <div class="receipt-row"><span>Trofea, ranga i statystyki</span><b>zostają</b></div>
      </div>
      <p class="modal-lead" style="font-size:11.5px; margin-top:10px;">Po emisji zaczynasz od zera gotówki. Kolejna emisja znów wymaga 1 mln zł wpływów w rundzie.</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" type="button" data-modal-action="close">Jeszcze nie</button>
        <button class="btn btn-gold" type="button" data-modal-action="prestige-do" data-autofocus>Tak, zorganizuj IPO</button>
      </div>`;
  }

  function prestigeSuccessHTML(gain) {
    return `${modalCloseBtn}
      <div class="modal-icon">${icon('trophy')}</div>
      <span class="modal-kicker">Emisja zakończona sukcesem</span>
      <h2 id="modalTitle">Witaj na parkiecie!</h2>
      <p class="modal-lead">Twoje imperium właśnie zmieniło właściciela. Na koncie masz <strong>${sharesLabel(gain)}</strong> więcej — każda z nich to +5% do przyszłych wpływów.</p>
      <div class="modal-receipt">
        <div class="receipt-row"><span>Nowe akcje</span><b class="plus">+${sharesLabel(gain)}</b></div>
        <div class="receipt-row"><span>Wszystkie Twoje akcje</span><b>${sharesLabel(state.shares)}</b></div>
        <div class="receipt-row is-total"><span>Premia z akcji</span><b>×${formatMult(1 + state.shares * SHARE_BONUS)}</b></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" type="button" data-modal-action="close" data-autofocus>Buduję dalej!</button>
      </div>`;
  }

  function offlineModalHTML(info) {
    return `${modalCloseBtn}
      <div class="modal-icon modal-icon--ink">${icon('briefcase')}</div>
      <span class="modal-kicker">Raport nocnej zmiany</span>
      <h2 id="modalTitle">Twoje imperium nie spało</h2>
      <p class="modal-lead">Nie było Cię ${formatOfflineDuration(info.seconds)}. Przez ten czas Twoje punkty poboru kaucji pracowały na pół gwizdka — offline zarabiasz <strong>50% tempa</strong> (maksymalnie 8 godzin).</p>
      <div class="modal-receipt">
        <div class="receipt-row"><span>Rozliczony czas</span><b>${formatOfflineDuration(info.billed)}</b></div>
        <div class="receipt-row"><span>Tempo offline</span><b>${formatRate(info.rate * OFFLINE_RATE)}</b></div>
        <div class="receipt-row is-total"><span>Zainkasowano do kasy</span><b>+${formatMoney(info.gain)}</b></div>
      </div>
      <p class="modal-lead" style="font-size:11.5px; margin-top:10px;">${info.capped ? 'Limit 8 godzin został osiągnięty — resztę czasu imperium odpoczywało.' : 'Gotówka jest już w kasie. Miłego budowania!'}</p>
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
    boostWasActive = false;
    lastTickAt = now;
    hideGoldenElement();
    els.modalRoot.innerHTML = '';
    els.floatLayer.innerHTML = '';
    els.starterTip.classList.remove('is-hidden');
    closeModal();
    document.body.classList.remove('modal-open');
    setBuyMode(1, true);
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
    el.className = 'float-num' + (opts.crit ? ' is-crit' : '');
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
    el.textContent = `Krytyczna kaucja! ×${CRIT_MULT}`;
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
        showToast({ tone: 'gold', icon: a.icon, title: `Trofeum: ${a.name}`, text: `${a.desc} +2% do wszystkich wpływów.`, duration: 5000 });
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
    const crit = Math.random() < CRIT_CHANCE;
    const gain = clickPower() * (crit ? CRIT_MULT : 1);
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
    const boost = boostMult();
    const gMult = globalMult() * boost;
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
        <div><strong>Spokojnie, to nie wszystko</strong>Nowe ulepszenia pojawią się, gdy Twoje imperium trochę urośnie. Kupuj inwestycje i klikaj dalej.</div>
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
    const pct = clamp((state.runEarned / PRESTIGE_MIN) * 100, 0, 100);
    setText(els.pShares, formatInt(state.shares));
    setText(els.pBonus, '×' + formatMult(1 + state.shares * SHARE_BONUS));
    setText(els.pRounds, formatInt(state.prestigeCount));
    els.pProgress.style.width = pct.toFixed(1) + '%';
    const pctText = pct >= 100 ? '100%' : (Math.round(pct * 10) / 10).toString().replace('.', ',') + '%';
    setText(els.pPercent, pctText);
    if (gain > 0) {
      setText(els.pGain, `+${sharesLabel(gain)}`);
      setText(els.pDesc, 'Cel osiągnięty! Możesz zamknąć rundę i wypuścić nowe akcje na rynek.');
      setText(els.pNeed, 'Gotowe do emisji');
      els.btnPrestige.disabled = false;
      setText(els.btnPrestige, `Zorganizuj IPO · +${sharesLabel(gain)}`);
    } else {
      setText(els.pGain, '0 akcji');
      setText(els.pDesc, 'Zbierz 1 mln zł wpływów w tej rundzie, aby wejść na giełdę.');
      setText(els.pNeed, `Brakuje ${formatMoney(Math.max(0, PRESTIGE_MIN - state.runEarned))}`);
      els.btnPrestige.disabled = true;
      setText(els.btnPrestige, 'Zablokowane do 1 mln zł');
    }
  }

  function doPrestige() {
    const gain = sharesGain(state.runEarned);
    if (gain <= 0) { closeModal(); return; }
    const now = Date.now();
    const previousBonus = 1 + state.shares * SHARE_BONUS;
    state.shares += gain;
    state.prestigeCount += 1;
    state.bestRun = Math.max(state.bestRun || 0, state.runEarned);
    state.cash = 0;
    state.runEarned = 0;
    state.buildings = {};
    state.upgrades = {};
    state.boostUntil = 0;
    state.goldenUntil = 0;
    state.goldenNextAt = now + 24000;
    boostWasActive = false;
    hideGoldenElement();
    els.starterTip.classList.remove('is-hidden');
    closeModal();
    setBuyMode(1, true);
    switchTab('invest', { silent: true });
    renderAll();
    saveGame(true);
    sfxPrestige();
    burstConfetti(90);
    checkAchievements(false);
    updateHUD();
    refreshBuyUI();
    openModal(prestigeSuccessHTML(gain));
    void previousBonus;
  }

  /* ---------- Klient z walizką ---------- */
  function hideGoldenElement() {
    if (els.goldenClient) els.goldenClient.hidden = true;
  }

  function showGoldenElement() {
    if (!els.goldenClient) return;
    els.goldenClient.style.setProperty('--gx', state.goldenX.toFixed(1) + '%');
    els.goldenClient.style.setProperty('--gy', state.goldenY.toFixed(1) + '%');
    els.goldenClient.hidden = false;
  }

  function spawnGolden(now) {
    state.goldenX = rand(2, 42);
    state.goldenY = rand(12, 56);
    state.goldenUntil = now + GOLDEN_MS;
    showGoldenElement();
    if (els.goldenTimerBar) els.goldenTimerBar.style.transform = 'scaleX(1)';
    showToast({ tone: 'gold', icon: 'briefcase', title: 'Klient z walizką!', text: 'Pojawił się na scenie. Kliknij go, zanim zniknie!', duration: 4500 });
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
      state.goldenNextAt = now + rand(46000, 72000);
      hideGoldenElement();
      return;
    }
    if (now >= state.goldenNextAt) spawnGolden(now);
  }

  function claimGolden() {
    const now = Date.now();
    if (state.goldenUntil <= now) { hideGoldenElement(); return; }
    const bonusCash = Math.max(clickPower(false) * 30, incomePerSec(false) * 20, 25);
    addEarned(bonusCash);
    state.goldenClicked++;
    state.boostUntil = now + BOOST_MS;
    boostWasActive = true;
    state.goldenUntil = 0;
    state.goldenNextAt = now + rand(48000, 76000);
    hideGoldenElement();
    sfxGolden();
    burstConfetti(34);
    showToast({ tone: 'gold', icon: 'briefcase', title: `Klient z walizką! +${formatMoney(bonusCash)}`, text: `Gorąca gotówka: wszystkie wpływy ×${BOOST_MULT} na 30 sekund.`, duration: 5200 });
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
    const boostActive = state.boostUntil > now;
    const inc = incomePerSec();
    const click = clickPower();
    setText(els.cashValue, formatMoneyValue(state.cash));
    setText(els.incomeDisplay, '+' + formatRate(inc));
    setText(els.clickPowerDisplay, formatMoney(click));
    setText(els.multiplierDisplay, '×' + formatMult(globalMult() * (boostActive ? BOOST_MULT : 1)));
    setText(els.totalEarnedDisplay, formatMoney(state.totalEarned));
    setText(els.clickerGain, '+ ' + formatMoney(click));

    if (els.boostPill) {
      if (boostActive) {
        if (els.boostPill.hidden) els.boostPill.hidden = false;
        setText(els.boostText, `×${BOOST_MULT} · ${Math.max(1, Math.ceil((state.boostUntil - now) / 1000))} s`);
      } else if (!els.boostPill.hidden) {
        els.boostPill.hidden = true;
      }
    }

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
      setText(els.rankNextText, 'Szczyt imperium osiągnięty');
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
    if (els.badgeTrophies) els.badgeTrophies.hidden = true;

    setText(els.ledgerNo, String(Math.min(9999, state.prestigeCount + 1)).padStart(4, '0'));
    updatePrestigeHud();
  }

  function renderAll() {
    renderBuildings();
    renderUpgrades();
    renderTrophyGrid();
    updateHUD();
    refreshBuyUI();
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
    else if (tab === 'prestige') updatePrestigeHud();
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
      // Długa przerwa przy otwartej karcie: liczymy jak offline (50%, limit 8 h).
      const billed = Math.min(dt, OFFLINE_CAP_SEC);
      const gain = incomePerSec(false) * billed * OFFLINE_RATE;
      if (gain >= 1) {
        addEarned(gain);
        state.offlineEarned += gain;
        showToast({ icon: 'briefcase', title: 'Imperium pracowało w tle', text: `Zarobione bez Ciebie: ${formatMoney(gain)} (50% tempa).`, duration: 4600 });
      }
      state.playTime += Math.min(dt, 12 * 3600);
    } else if (dt > 0) {
      const income = incomePerSec(true);
      if (income > 0) addEarned(income * dt);
      state.playTime += dt;
    }

    const boostActive = state.boostUntil > now;
    if (boostActive !== boostWasActive) {
      boostWasActive = boostActive;
      if (!boostActive) state.boostUntil = 0;
      renderBuildings();
    }

    updateGolden(now);
    checkAchievements(false);
    checkRankUp();
    updateHUD();
    refreshBuyUI();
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
    let offlineInfo = null;

    if (loaded.returning) {
      const offlineSec = Math.max(0, (now - state.lastSeen) / 1000);
      if (offlineSec >= 60) {
        const rate = incomePerSec(false);
        const billed = Math.min(offlineSec, OFFLINE_CAP_SEC);
        const gain = rate * billed * OFFLINE_RATE;
        if (gain >= 1) {
          addEarned(gain);
          state.offlineEarned += gain;
          state.boostUntil = 0;
          offlineInfo = { seconds: offlineSec, billed, gain, rate, capped: offlineSec > OFFLINE_CAP_SEC };
        }
      }
    }

    if (state.boostUntil <= now) state.boostUntil = 0;
    if (state.goldenUntil > now) {
      // Klient wciąż czeka na scenie (krótka przerwa).
    } else {
      state.goldenUntil = 0;
      if (offlineInfo || state.goldenNextAt < now + 4000) state.goldenNextAt = now + rand(14000, 22000);
    }

    collectEls();
    hydrateIcons();
    updateSoundUI();
    syncModeButtons();
    if (state.totalClicks > 0) els.starterTip.classList.add('is-hidden');
    if (state.goldenUntil > now) showGoldenElement();

    announcedRank = rankIndexFor(state.totalEarned);
    boostWasActive = state.boostUntil > now;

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
