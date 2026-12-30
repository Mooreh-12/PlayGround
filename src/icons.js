// Inline, hand-drawn icon set. Keeps the build fully offline and crisp on every phone.
const S = (body, extra = '') =>
  `<svg class="ico ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const ICONS = {
  scrap: S('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>'),
  wood: S('<path d="M5 8.2 15.1 4l4 3.2v8.6L8.9 20 5 16.8V8.2Z"/><ellipse cx="9.2" cy="12.2" rx="2.3" ry="3.5" transform="rotate(-8 9.2 12.2)"/><path d="M19.1 7.2 9.2 11.4"/>'),
  cloth: S('<path d="M4 8.5c2.7 1.7 5.3 1.7 8 0s5.3-1.7 8 0v9c-2.7-1.7-5.3-1.7-8 0s-5.3 1.7-8 0v-9Z"/><path d="M8 11.8c1.3.5 2.6.5 4 .1M12.5 15c1.3.4 2.6.4 4 0"/>'),
  electronics: S('<path d="M13.5 2.5 5 13.5h6l-1 8 8.5-11.5h-6l1-7.5Z"/>'),
  herbs: S('<path d="M12 21V9"/><path d="M12 13c-4.2 0-7-2.4-7.5-6.5 4.5-.2 7.2 2 7.5 6.5ZM12 9.5c.3-4 2.8-6.3 7-6.5-.1 4.1-2.7 6.5-7 6.5Z"/><path d="M9 21h6"/>'),
  mushroom: S('<path d="M4 13c.4-4.4 3.5-7 8-7s7.6 2.6 8 7c-2.5 1.3-5.2 1.9-8 1.9S6.5 14.3 4 13Z"/><path d="M9.2 15v4.2c0 1.3 1 2 2.8 2s2.8-.7 2.8-2V15"/><path d="M9 10.5h.01M13.5 8.5h.01M15.5 11.5h.01"/>'),
  canned: S('<path d="M6.5 7.5h11v11.2c0 1.3-2.5 2.3-5.5 2.3s-5.5-1-5.5-2.3V7.5Z"/><ellipse cx="12" cy="7.5" rx="5.5" ry="2.2"/><path d="M6.5 11.5c1.4.8 3.3 1.2 5.5 1.2s4.1-.4 5.5-1.2"/>'),
  fish: S('<path d="M3.5 12c2.8-4.5 8.8-5.2 12.7-1.4L20.5 7v10l-4.3-3.6C12.3 17.2 6.3 16.5 3.5 12Z"/><circle cx="8.2" cy="11.2" r=".7" fill="currentColor" stroke="none"/><path d="M12.5 9.6c.8 1.4.8 3.4 0 4.8"/>'),
  crystal: S('<path d="m12 2.5 6 5.2-2.2 11.3L12 21.5l-3.8-2.5L6 7.7l6-5.2Z"/><path d="M6 7.7 12 10l6-2.3M12 10v11.3M12 10 8.2 19M12 10l3.8 9"/>'),
  amber: S('<path d="m12 2.8 7 5.5-2.7 10L12 21.2l-4.3-2.9-2.7-10 7-5.5Z"/><path d="m12 6 3.2 3-1.4 5.6L12 16.6l-1.8-2L8.8 9 12 6Z"/>'),
  relic: S('<path d="M7 3.5h10l2 5-3 3v6l-4 3-4-3v-6l-3-3 2-5Z"/><path d="M8.5 8.5h.01M15.5 8.5h.01M9.5 13.5c1.6 1.2 3.4 1.2 5 0M12 4v3"/>'),
  apteczka: S('<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8.5 7V5.5c0-.8.7-1.5 1.5-1.5h4c.8 0 1.5.7 1.5 1.5V7M12 11v5M9.5 13.5h5"/>'),
  grilled_fish: S('<path d="M2.5 14.5 17 6.5"/><path d="M14.5 8.6c2.3-1.5 4.7-1.4 7 .4-2.3 1.8-4.7 1.9-7 .4M15.2 7.2l-1.6 4.6"/><path d="M4.5 17c1.5 1.8 4 1.8 5.5 0M9.5 18.5c1 1.2 2.7 1.2 3.8 0"/>'),
  firecracker: S('<path d="m8 21-2-7 8-11 5 4-8 11-3 3Z"/><path d="m11 6 5 4M6.5 15.5l4.5 2"/><path d="M17.5 5.5c.2-1.4 1.2-2.3 2.7-2.5M19.8 3.5l1.2 1.4"/>'),
  kij: S('<path d="m4 20 12.5-13.5"/><path d="m14.5 4.5 5 4.5-2 2.2-5-4.5 2-2.2Z"/><path d="m5 15 4 4"/>'),
  topor: S('<path d="m4 20 11-11"/><path d="M12.5 10.5c.8-3.2 3-4.8 6.5-4.5l1 3.4c-.4 3.5-2.5 5.3-6.2 5.3l-1.3-4.2Z"/><path d="M16 15.5 18.5 18"/>'),
  lom: S('<path d="M4 20 15.5 8.5"/><path d="M13 5.5c2-2 4.6-2 6.5-.5l-2 3.3c2 .3 3.2 1.7 3.5 4l-3 .5c-.5-2-1.8-3-4.2-3.1"/>'),
  bejsbol: S('<path d="m4 20 11.5-12"/><path d="m13 5.5 5.5 5-2.1 2.2-5.5-5L13 5.5Z"/><path d="m12.5 7.5-2 0M14.5 9.5l0-2M16 11l-2 0M11 9.5l0-2"/>'),
  taser: S('<path d="M5 19 16 8"/><path d="M14 4.5 20 6l-2.5 5.5-5-1.5 1.5-5.5Z"/><path d="m18.5 10.5 2-2M19.5 12.5l2.5.2M17 12l.8 2.3"/>'),
  maczeta: S('<path d="M4 20 16 8"/><path d="M13 5.5c3-2.5 6-1.5 7.5.8l-4.2 5.4c-2.2-.4-4-1.7-5-3.8l1.7-2.4Z"/><path d="M6 16.5 9 18"/>'),
  mlot: S('<path d="M4 20 15.5 8.5"/><path d="M11 5.5 18.5 4l1.5 4.5-4 2.2-3.5 3.3-2.5-2.5 1-6Z"/>'),
  kosa: S('<path d="M5 20 14 9"/><path d="M13.5 9C16 4.5 20 4 22 5.5c-3.5.3-5.5 2.3-6.5 5.7"/><path d="m7 17 6 1.5"/>'),
  palnik: S('<path d="M5 20 15 9"/><path d="M13 5.5h5v5l-5 2-2.5-4L13 5.5Z"/><path d="M20 4c1.2 1.8 1 3.4-.6 4.5M8 14c1 .1 1.8.8 2.2 1.8"/>'),
  halabarda: S('<path d="M4 20 17 5"/><path d="M14 4.5 20 5l-1 5-4.5.5"/><path d="m12.5 9.5 4 2.5-3.5 1.5-2-2"/>'),
  miecz_switu: S('<path d="m4 20 13.5-14"/><path d="m15 3 6 2-1 5.5-5.5 1.5-2.5-4L15 3Z"/><path d="m8 14 4.5 4.5M6 18l2.5-2.5"/>'),
  berlo_echa: S('<path d="M5 20 15 10"/><circle cx="16.5" cy="7.5" r="3.5"/><path d="M13 11c-1.5 1-2.5 2-3 3.5M20.5 4.5c1.5 1 2.2 2.5 2.3 4.2M14 3c1.4.3 2.6 1 3.6 2"/>'),
  // items added by the island expansion
  alloy: S('<path d="m6 5 12 2-1 11-11 2L4 9l2-4Z"/><path d="m6 5 2 5 10-3M8 10l3 8M8 10l9 8"/>'),
  core: S('<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="3"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>'),
  energy: S('<path d="M8 4h8v16l-4-2.5L8 20V4Z"/><path d="M12 7.5 10 12h4l-2 4"/>'),
  stew: S('<path d="M4 11h16l-1.5 7c-.5 1.5-2 2-3 2h-7c-1 0-2.5-.5-3-2L4 11Z"/><path d="M3 11h18M8 8c0-2 1.5-2 1.5-4M12 8c0-2 1.8-2 1.8-4M16 8c0-2 1.2-2 1.2-4"/>'),
  ration: S('<rect x="5" y="6" width="14" height="13" rx="2"/><path d="M5 10h14M9 3.5v2.5M15 3.5v2.5M9 14h6"/>'),
  salve: S('<path d="M8 4h8v4c2 1.5 3 3.5 3 6.5 0 4-3 6.5-7 6.5s-7-2.5-7-6.5C5 11.5 6 9.5 8 8V4Z"/><path d="M12 11v5M9.5 13.5h5"/>'),
  stim: S('<path d="M6 18 17 7"/><path d="m15 4.5 4.5 4.5-2.5 2.5-4.5-4.5L15 4.5Z"/><path d="M5 20l3-2M9 12l-3 1M13 16l-1 3"/>'),
  // armor silhouettes
  none: S('<path d="M8 4 4 7l2 5 2-1v9h8v-9l2 1 2-5-4-3-2 2h-4L8 4Z"/>'),
  skorzana: S('<path d="M8 4 4 7l2 5 2-1v9h8v-9l2 1 2-5-4-3-2 2h-4L8 4Z"/><path d="M9 10v10M15 10v10"/>'),
  pikowana: S('<path d="M8 4 4 7l2 5 2-1v9h8v-9l2 1 2-5-4-3-2 2h-4L8 4Z"/><path d="M6 10h12M12 10v10M8 15h8"/>'),
  keson: S('<path d="M8 4 4 7l2 5 2-1v9h8v-9l2 1 2-5-4-3-2 2h-4L8 4Z"/><rect x="9" y="11" width="6" height="5" rx="1"/>'),
  pancerna: S('<path d="M8 3 3 6l2 6 2-1v10h10v-10l2 1 2-6-5-3-3 2-3-2Z"/><path d="M8 12h8M8 16h8"/>'),
  plaszcz_lowcy: S('<path d="M9 4 3 8l3 4 2-1v9h8v-9l2 1 3-4-6-4-3 3-3-3Z"/><path d="M12 7v13"/>'),
  zbroja_pustynna: S('<path d="M8 4 4 7l2 5 2-1v9h8v-9l2 1 2-5-4-3-2 2h-4L8 4Z"/><path d="M5 13c3 1.5 11 1.5 14 0M9 17l3 2 3-2"/>'),
  zbroja_gladiatora: S('<path d="M8 4 3 7l2 5 3-1v9h8v-9l3 1 2-5-5-3-3 2-3-2Z"/><path d="m9 9 3 3-3 3M15 9l-3 3 3 3"/>'),
  egzoszkielet: S('<path d="M9 3h6l4 5-1 4v9H6v-9l-1-4 4-5Z"/><path d="M6 12h12M9 16h6M12 8v12"/><circle cx="12" cy="8" r="1.5"/>'),
  zbroja_sztormowa: S('<path d="M8 4 4 7l2 5 2-1v9h8v-9l2 1 2-5-4-3-2 2h-4L8 4Z"/><path d="m13 6-4 6h4l-2 5 5-7h-4l1-4Z"/>'),
  zbroja_echa: S('<path d="M8 4 4 7l2 5 2-1v9h8v-9l2 1 2-5-4-3-2 2h-4L8 4Z"/><circle cx="12" cy="13" r="3"/><path d="M12 8v2M7 12l2 1M17 12l-2 1"/>'),
  zbroja_switu: S('<path d="M8 3 3 6l2 6 2-1v10h10V11l2 1 2-6-5-3-3 2-3-2Z"/><circle cx="12" cy="12" r="3.5"/><path d="M12 6v2M6 12h2M16 12h2M12 17v2"/>'),
  // controls / UI
  attack: S('<path d="M4 17c4.5 2.5 10.5 2 15-1.5"/><path d="M8 13c2-4 5.5-7.5 10-9.5"/><path d="m14.5 4 4 1.2-1.2 4"/><path d="m15 16 3.5 4M18.5 16 15 20"/>'),
  dodge: S('<path d="M5 9h9a4 4 0 0 1 0 8H8"/><path d="m8 6-3 3 3 3M11 14l-3 3 3 3"/>'),
  interact: S('<path d="M8.5 11.5V6.8c0-1 .8-1.8 1.8-1.8s1.7.8 1.7 1.8v4.1"/><path d="M12 10.2V5.4c0-1 .7-1.7 1.7-1.7s1.8.7 1.8 1.7v5.1"/><path d="M15.5 10.5V7c0-1 .8-1.7 1.8-1.7s1.7.7 1.7 1.7v6.2c0 4.4-2.7 7.5-7 7.5-3.2 0-5-1.5-6.7-4.3l-2.6-4.5c-.6-1 .1-2.2 1.3-2.2.6 0 1.2.3 1.5.9l.9 1.5"/>'),
  heal: S('<path d="M12 20.5S4 15.7 4 9.8C4 6.9 6.2 5 8.7 5c1.4 0 2.6.6 3.3 1.8C12.7 5.6 14 5 15.3 5 17.8 5 20 6.9 20 9.8c0 5.9-8 10.7-8 10.7Z"/><path d="M12 9.5v5M9.5 12h5"/>'),
  bomb: S('<circle cx="11" cy="14" r="6.5"/><path d="M15.8 9.2 18 7M17 4.5v-.01M20.5 8.5v-.01M16 6.5c.8-1.8 2.2-2.5 4-2"/><circle cx="9" cy="12" r="1.4" opacity=".55"/>'),
  bag: S('<path d="M5 8.5h14l1.5 11c-2.6 1.3-5.4 1.9-8.5 1.9s-5.9-.6-8.5-1.9l1.5-11Z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2"/><path d="M9 13.5h6"/>'),
  map: S('<path d="m3 6.5 6-2.5 6 2.5 6-2.5v13.5L15 20l-6-2.5L3 20V6.5Z"/><path d="M9 4v13.5M15 6.5V20"/><path d="M6 11.5c1.5-1.8 3.2-1.8 4.5 0"/>'),
  menu: S('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: S('<path d="m6 6 12 12M18 6 6 18"/>'),
  soundOn: S('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"/><path d="M15.5 9c1.3 1.7 1.3 4.3 0 6M18.3 6.5c2.6 3.1 2.6 7.9 0 11"/>'),
  soundOff: S('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>'),
  quest: S('<path d="M6 3.5h9l3.5 3.5v13.5H6V3.5Z"/><path d="M15 3.5V7h3.5M9 11h6M9 14.5h6M9 8h2.5"/>'),
  arrow: S('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  star: S('<path d="m12 3 2.7 5.7 6.2.8-4.6 4.3 1.2 6.2L12 17l-5.5 3 1.2-6.2L3.1 9.5l6.2-.8L12 3Z"/>'),
  heart: S('<path d="M12 20.5S4 15.7 4 9.8C4 6.9 6.2 5 8.7 5c1.4 0 2.6.6 3.3 1.8C12.7 5.6 14 5 15.3 5 17.8 5 20 6.9 20 9.8c0 5.9-8 10.7-8 10.7Z"/>'),
  check: S('<path d="m4.5 12.5 5 5 10-11"/>'),
  lock: S('<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5"/>'),
  note: S('<path d="M6 3.5h9l3.5 3.5v13.5H6V3.5Z"/><path d="M15 3.5V7h3.5M9 11h6M9 14.5h4"/>'),
  camp: S('<path d="M12 4c2.2 2.8 4.4 5 4.4 8.2A4.4 4.4 0 0 1 12 16.6a4.4 4.4 0 0 1-4.4-4.4C7.6 9 9.8 6.8 12 4Z"/><path d="M12 16.5V21M7 21h10M12 12.5c-.8-1.2-.4-2.6.6-3.5"/>'),
  shield: S('<path d="M12 3 4.5 6v6c0 4.5 3.2 7.5 7.5 9 4.3-1.5 7.5-4.5 7.5-9V6L12 3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
  fullscreen: S('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  fullscreenExit: S('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),
  rotate: S('<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M3 9a9 9 0 0 1 15-5M21 15a9 9 0 0 1-15 5"/><path d="M18 4v4h-4M6 20v-4h4"/>'),
};

export function icon(name, cls = '') {
  return ICONS[name] || ICONS.scrap;
}

export function itemIcon(weaponOrItem) {
  return ICONS[weaponOrItem] || ICONS.scrap;
}
