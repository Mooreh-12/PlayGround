// Inline SVG icon set — everything is vector, no external assets.
const wrap = (body, vb = '0 0 24 24') =>
  `<svg viewBox="${vb}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

const stroke = (body, vb) =>
  wrap(`<g stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</g>`, vb);

export const ICONS = {
  // ── interface (stroke, currentColor) ───────────────────────────
  scroll: stroke('<path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6"/><path d="M6 6a2 2 0 0 0-2 2v.5h3M6 18a2 2 0 0 1-2-2v-.5h3"/><path d="M10 9h5M10 12.5h5M10 16h3"/>'),
  bag: stroke('<path d="M5.2 8.5h13.6l1.1 11.2a1 1 0 0 1-1 1.3H5.1a1 1 0 0 1-1-1.3L5.2 8.5z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/><path d="M9 13h6"/>'),
  map: stroke('<path d="M3.5 6.2 9 4.2l6 2 5.5-2v13.6l-5.5 2-6-2-5.5 2V6.2z"/><path d="M9 4.2v13.6M15 6.2v13.6"/>'),
  gear: stroke('<circle cx="12" cy="12" r="3.1"/><path d="M12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5.3 5.3l2.2 2.2M16.5 16.5l2.2 2.2M18.7 5.3l-2.2 2.2M7.5 16.5l-2.2 2.2"/>'),
  sound: stroke('<path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4v-5z"/><path d="M15.5 8.8a4.6 4.6 0 0 1 0 6.4M18.2 6a8.5 8.5 0 0 1 0 12"/>'),
  mute: stroke('<path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4v-5z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>'),
  close: stroke('<path d="M6 6l12 12M18 6 6 18"/>'),
  check: stroke('<path d="M4.5 12.5l5 5L19.5 6.5"/>'),
  lock: stroke('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5M12 14.5v2.5"/>'),
  clock: stroke('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  users: stroke('<circle cx="9" cy="8.5" r="3.2"/><path d="M2.8 19.5c.5-3.4 2.9-5.4 6.2-5.4s5.7 2 6.2 5.4"/><path d="M15.5 5.6a3 3 0 0 1 0 5.8M17 14.3c2.4.5 3.8 2.3 4.2 5.2"/>'),
  pin: stroke('<path d="M12 21s6.5-5.3 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.7 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/>'),
  shield: stroke('<path d="M12 3 4.5 6v5.4c0 4.5 3 8 7.5 9.6 4.5-1.6 7.5-5.1 7.5-9.6V6L12 3z"/><path d="M12 7.5v9M9 10.2h6"/>'),
  swordLine: stroke('<path d="M14.5 3.8 20.2 3l-.8 5.7L9.2 19l-4.2-4.2L15.2 4.6"/><path d="M4.6 15.3l4.1 4.1M3 21l3-3"/>'),
  arrowUp: stroke('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  arrowRight: stroke('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  play: wrap('<path d="M7 4.8v14.4a.8.8 0 0 0 1.2.7l11.4-7.2a.8.8 0 0 0 0-1.4L8.2 4.1A.8.8 0 0 0 7 4.8z" fill="currentColor"/>'),
  plus: stroke('<path d="M12 5v14M5 12h14"/>'),
  rotate: stroke('<rect x="7.5" y="2.5" width="9" height="19" rx="2"/><path d="M3.5 9a9 9 0 0 1 2-3.4M20.5 15a9 9 0 0 1-2 3.4M2.5 12.5 4 15l2.5-1.5M21.5 11.5 20 9l-2.5 1.5"/>'),
  admin: stroke('<path d="M12 3 4.5 6v5.4c0 4.5 3 8 7.5 9.6 4.5-1.6 7.5-5.1 7.5-9.6V6L12 3z"/><path d="M8.8 12.1 11 14.3l4.4-4.7"/>'),
  external: stroke('<path d="M13 4h7v7M20 4l-9 9M9 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-4"/>'),
  soundWave: stroke('<path d="M4 12h2M8 8v8M12 4v16M16 7v10M20 10v4"/>'),
  swap: stroke('<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>'),
  chat: stroke('<path d="M4 5.5h16v11H9l-5 4v-15z"/><path d="M8 9.5h8M8 12.5h5"/>'),
  trophy: stroke('<path d="M7 4.5h10v5.2a5 5 0 0 1-10 0V4.5z"/><path d="M7 6.5H4.2a2.8 2.8 0 0 0 2.8 2.8M17 6.5h2.8a2.8 2.8 0 0 1-2.8 2.8"/><path d="M12 14.7V19M8 20h8"/>'),
  logout: stroke('<path d="M10 4.5H5.5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1H10"/><path d="M14.5 8 19 12l-4.5 4M19 12H9.5"/>'),
  cloud: stroke('<path d="M7.5 18.5h9.8a3.7 3.7 0 0 0 .5-7.4A5.7 5.7 0 0 0 6.6 9.4a4.6 4.6 0 0 0 .9 9.1z"/><path d="M12 12v4.5M9.8 14.3 12 12l2.2 2.3"/>'),
  send: stroke('<path d="M3.5 11.5 20.5 4l-7 16.5-2.8-5.7-7.2-3.3z"/><path d="M10.7 14.8 20.5 4"/>'),

  // ── filled illustrative icons ───────────────────────────────────
  coin: wrap('<circle cx="12" cy="12" r="9" fill="#f2c14e"/><circle cx="12" cy="12" r="7.1" fill="#ffd873" stroke="#9c6a1f" stroke-width="1"/><path d="M12 7.2l1.4 2.8 3.1.5-2.2 2.2.5 3.1L12 14.3l-2.8 1.5.5-3.1-2.2-2.2 3.1-.5L12 7.2z" fill="#9c6a1f"/>'),
  star: wrap('<path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8L12 2.6z" fill="currentColor"/>'),
  crown: wrap('<path d="M3 7.5l4.5 4L12 4l4.5 7.5 4.5-4L19 19H5L3 7.5z" fill="#ffd166" stroke="#9a671c" stroke-width="1.2" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.3" fill="#e2453b"/><circle cx="6.5" cy="14.5" r="1" fill="#4fc3f7"/><circle cx="17.5" cy="14.5" r="1" fill="#4fc3f7"/>'),
  heart: wrap('<path d="M12 20.5S3.5 15.4 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6c0 6.2-8.5 11.3-8.5 11.3z" fill="#ff5d6c"/>'),
  mana: wrap('<path d="M12 2.8S5.2 10 5.2 14.6a6.8 6.8 0 0 0 13.6 0C18.8 10 12 2.8 12 2.8z" fill="#5bb8ff"/><path d="M8.7 14.8a3.6 3.6 0 0 0 2.8 3.4" stroke="#d9f1ff" stroke-width="1.4" fill="none" stroke-linecap="round"/>'),
  xp: wrap('<path d="M12 2.5l2.2 5.7 6.1.5-4.6 4 1.4 6-5.1-3.3-5.1 3.3 1.4-6-4.6-4 6.1-.5L12 2.5z" fill="#f3c969"/>'),
  skull: wrap('<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.7 1.4 4.6 3.2 5.8V20a1 1 0 0 0 1 1h6.6a1 1 0 0 0 1-1v-3.7c1.8-1.2 3.2-3.1 3.2-5.8A7.5 7.5 0 0 0 12 3z" fill="#d9dfe8"/><circle cx="8.8" cy="11.2" r="2" fill="#1b202a"/><circle cx="15.2" cy="11.2" r="2" fill="#1b202a"/><path d="M12 13.5l-1 2h2l-1-2z" fill="#1b202a"/><path d="M9.5 20v-2M12 20v-2.4M14.5 20v-2" stroke="#1b202a" stroke-width="1.3"/>'),
  shop: wrap('<path d="M4 9.5 5.6 4h12.8L20 9.5" fill="#f6d38b"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" fill="#c98d42" stroke="#6d4620" stroke-width="1"/><path d="M5.5 12v7.5h13V12" fill="#3a2a22" stroke="#f6d38b" stroke-width="1.2"/><path d="M9 19.5V15h6v4.5" fill="#f6d38b" opacity=".7"/>'),
  anvil: wrap('<path d="M3 9h11c2.5 0 4 1.2 5.5 4H13l-1.5 3H8L6.5 13H3V9z" fill="#8b95a5"/><path d="M7.5 16h8l1.5 3.5H6L7.5 16z" fill="#5d6675"/><path d="M3 9h11c1.6 0 2.8.5 3.8 2" stroke="#dbe3ee" stroke-width="1.1" fill="none"/>'),
  portal: wrap('<ellipse cx="12" cy="12" rx="7" ry="9" fill="#153c44" stroke="#7ff1e0" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="4" ry="5.6" fill="#3fd7c4"/><ellipse cx="12" cy="12" rx="1.8" ry="2.8" fill="#e9fffb"/><path d="M12 1.5v2M12 20.5v2M2 12h2M20 12h2" stroke="#aef8ee" stroke-width="1.5" stroke-linecap="round"/>'),

  // class marks
  warrior: wrap('<path d="M5 5.5C8.6 4 12 4.6 12 4.6s3.4-.6 7 1c0 0 1.2 7-2.2 11.3L12 21l-4.8-4.1C3.8 12.6 5 5.5 5 5.5z" fill="#aeb9c8" stroke="#f3d189" stroke-width="1.3"/><path d="M12 5v15M7 9.5h10M8 15h8" stroke="#f3d189" stroke-width="1.2"/><path d="M9.5 3.8 12 1.8l2.5 2" stroke="#f3d189" stroke-width="1.6" stroke-linecap="round" fill="none"/>'),
  ranger: wrap('<path d="M6 3.5c5.2 3 8.4 6.6 9 15" stroke="#d7b273" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M6 3.5c1.2 8 4 14.4 9 15" stroke="#b6ffd0" stroke-width="1.1" fill="none"/><path d="M15 12.6 20.5 11M15.8 8.2l4.2-3.2" stroke="#e8f5ee" stroke-width="1.5" stroke-linecap="round"/><circle cx="16" cy="12.2" r="1.2" fill="#58c58a"/>'),
  mage: wrap('<path d="M12 2.2 14.5 7l1.2 14h-7.4L9.5 7 12 2.2z" fill="#7c5fe6" stroke="#f3d189" stroke-width="1.2"/><circle cx="12" cy="5.6" r="2.6" fill="#cbbcff" stroke="#f3d189" stroke-width="1.2"/><path d="M10.4 11.5h3.2M10 15h4" stroke="#f3d189" stroke-width="1.1" stroke-linecap="round"/>'),

  // abilities
  whirl: wrap('<circle cx="12" cy="12" r="8.2" stroke="#ffd48a" stroke-width="1.2" stroke-dasharray="3 3" opacity=".7"/><path d="M18.7 7.2A8.3 8.3 0 0 0 5.2 6.8" stroke="#ffe2ae" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M5.9 5.1 4.6 7.8l2.9.6" fill="#ffe2ae"/><path d="M5.3 16.8a8.3 8.3 0 0 0 13.5.4" stroke="#ffb36b" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M18.1 18.9l1.3-2.7-2.9-.6" fill="#ffb36b"/><path d="M12 7.2l4.2 4.8-4.2 4.8-4.2-4.8L12 7.2z" fill="#fff" opacity=".92"/><path d="M12 9.5v5" stroke="#e25c45" stroke-width="2" stroke-linecap="round"/>'),
  charge: wrap('<path d="M3 8.5 8 12l-5 3.5v-7z" fill="#ffb36b"/><path d="M9 8.5 14 12l-5 3.5v-7z" fill="#ffd48a"/><path d="M15.5 12h6M18.5 8.2 22.3 12l-3.8 3.8" stroke="#fff0d6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M3 12h12" stroke="#e25c45" stroke-width="1.2" opacity=".6"/>'),
  warcry: wrap('<path d="M3 13.5c3.6.4 6.2-1.3 8.8-4.7L18 4l2.6 2.3-4.5 6.6c-.7 4.8-3.7 7.3-8.2 7.3l-1.5-3.1c2.3-.4 3.8-1.4 4.8-3-2.4.6-4.8.4-8.2-.6z" fill="#ffcf7a" stroke="#8e4d21" stroke-width="1.1" stroke-linejoin="round"/><path d="M17.2 2.8c1.9-1 4.2-.2 4.8 1.7M18.8 9.5h2.4" stroke="#ffe7bd" stroke-width="1.6" stroke-linecap="round" fill="none"/>'),
  volley: wrap('<path d="M4 18.5 19.5 5M4 12.5 15 4.5M4 6.2 10.5 3.6" stroke="#d7ffe6" stroke-width="1.8" stroke-linecap="round"/><path d="M15.2 4.8 20 4.8l-.6 4.8M11.2 4.3l4.1-.3-.5 4.3M6.7 3.6l4-.5-.6 4.2" stroke="#7de2a4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="5.2" cy="19" r="2" fill="#58c58a"/>'),
  poison: wrap('<path d="M12 2.6S5.6 9.6 5.6 14.4a6.4 6.4 0 0 0 12.8 0C18.4 9.6 12 2.6 12 2.6z" fill="#59d66f" stroke="#d6ffdd" stroke-width="1.1"/><circle cx="9.7" cy="14.7" r="1.6" fill="#134d28" opacity=".7"/><circle cx="13.9" cy="12.5" r="1.15" fill="#134d28" opacity=".7"/><circle cx="13.3" cy="16.8" r="0.9" fill="#e5ffe8"/><path d="M9.3 9.8c-.5 1.2-.8 2.3-.8 3.3" stroke="#e5ffe8" stroke-width="1.3" stroke-linecap="round" fill="none"/>'),
  rain: wrap('<path d="M4 2.8 7 7M9.5 2.4 12 6.4M15 2.8l2.4 4M20 3.2l2 3.6" stroke="#c7ffda" stroke-width="1.7" stroke-linecap="round" opacity=".55"/><path d="M4.5 8.5 9.5 19M9.2 7.2l5 11.8M14 7.2l4.8 11.2M18.8 7.6l2.2 5.2" stroke="#d9ffe8" stroke-width="2" stroke-linecap="round"/><path d="M7.8 17.2 9.5 20l2.1-2.1M12.7 16.2l2.1 2.8 1.7-2.8M17.2 15.1l1.8 2.5 1.4-2.9" stroke="#8dffb5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),
  fireball: wrap('<path d="M12.6 1.8c.6 3.1 4.9 4.9 5.3 9.6.3 3.2-1.1 5.9-3.1 7.4.5-2.2-.3-4.3-2.2-5.6.2 2.6-.7 4.6-2.6 5.8-1.3-.8-2.5-2.1-2.9-3.8-.6-2.3.2-4.7 2.1-6.7-.1 1.8.2 3 .8 3.8.2-4 2.2-6.9 2.6-10.5z" fill="#ff7b3d"/><path d="M12.1 11.2c1.4 1.4 2.3 2.8 2.1 4.6-.1 1.4-1 2.7-2.2 3.3-1.2-.6-2-1.8-2.1-3.2-.2-1.9.9-3.4 2.2-4.7z" fill="#ffe07a"/>'),
  icelance: wrap('<path d="M3 21 18.5 5.5" stroke="#dff8ff" stroke-width="2.2" stroke-linecap="round"/><path d="M15.5 3.6 21 3l-.6 5.5-2.8 2.8-4.9-4.9 2.8-2.8z" fill="#7bdcff" stroke="#e8fbff" stroke-width="1"/><path d="M4.5 11.5 8 14M8.5 7.5l2.5 2.5M15 18l2.5-2.5" stroke="#a9efff" stroke-width="1.6" stroke-linecap="round"/><path d="M6 6.5 8.2 8.7M6 8.7 8.2 6.5M17.8 14.4l2.4 2.4M17.8 16.8l2.4-2.4" stroke="#d8f8ff" stroke-width="1.2" stroke-linecap="round"/>'),
  nova: wrap('<circle cx="12" cy="12" r="3.2" fill="#fff" stroke="#ffe28a" stroke-width="1.2"/><path d="M12 1.8 13.8 8l5.2-3.4-3 5.3 6.2 2-6.2 2 3 5.3-5.2-3.4L12 22.2 10.2 16 5 19.4l3-5.3-6.2-2 6.2-2-3-5.3L10.2 8 12 1.8z" fill="#a98bff" opacity=".9"/><circle cx="12" cy="12" r="2.1" fill="#fff5d6"/>'),
  potionHp: wrap('<path d="M9.5 2.8h5M10.5 3v5.2L5.8 16a4.7 4.7 0 0 0 4.1 6h4.2a4.7 4.7 0 0 0 4.1-6l-4.7-7.8V3" fill="#3a1a20" stroke="#f1dcc2" stroke-width="1.4"/><path d="M7.2 15.4h9.6l1 2.4a3 3 0 0 1-2.7 3.2H8.9a3 3 0 0 1-2.7-3.2l1-2.4z" fill="#ff5364"/><path d="M8.4 17.5h3" stroke="#ffc3ca" stroke-width="1.4" stroke-linecap="round"/>'),
  potionMp: wrap('<path d="M9.5 2.8h5M10.5 3v5.2L5.8 16a4.7 4.7 0 0 0 4.1 6h4.2a4.7 4.7 0 0 0 4.1-6l-4.7-7.8V3" fill="#122038" stroke="#d9ecf2" stroke-width="1.4"/><path d="M7.2 15.4h9.6l1 2.4a3 3 0 0 1-2.7 3.2H8.9a3 3 0 0 1-2.7-3.2l1-2.4z" fill="#42a9ff"/><path d="M8.4 17.5h3" stroke="#bde6ff" stroke-width="1.4" stroke-linecap="round"/>'),
  sword: wrap('<path d="M14.2 3.2 20.6 2l1.2 6.4-9.5 9.5-4.2-4.2 9.5-9.5z" fill="#cdd7e4" stroke="#f3d189" stroke-width="1.1"/><path d="M6.8 14.9l4.3 4.3M4.8 16.4l4.8 4.8M3.2 21.6l3.5-3.5" stroke="#f3d189" stroke-width="2" stroke-linecap="round"/><path d="M15.5 5.2 18.6 8.3" stroke="#8e9cb0" stroke-width="1.2"/>'),
  bow: wrap('<path d="M6.2 2.8c6 3.4 9.6 7.7 10 18.4" stroke="#d8b073" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M6.2 2.8c1.2 9 4.8 16.2 10 18.4" stroke="#f0e3c9" stroke-width="1.2" fill="none"/><path d="M6.4 12h13M15.8 8.6 19.6 12l-3.8 3.4" stroke="#f5f0e1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M17 8.2 20.4 12 17 15.8" stroke="#8df0b0" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),
  staff: wrap('<path d="M5 21 15.2 8.2" stroke="#b6784a" stroke-width="2.6" stroke-linecap="round"/><circle cx="16.8" cy="6.2" r="4.4" fill="#7c5fe6" stroke="#f3d189" stroke-width="1.5"/><circle cx="16.8" cy="6.2" r="1.8" fill="#e6dcff"/><path d="M11.5 11.4l3.2-2.2M8.3 15.2l2.7-1.7" stroke="#f3d189" stroke-width="1.4" stroke-linecap="round"/>'),
  armor: wrap('<path d="M7.2 3 4 5.2l1.3 6.2 2.1-.5-.2 10.1h9.6l-.2-10.1 2.1.5L20 5.2 16.8 3c-1 1.8-2.6 2.8-4.8 2.8S8.2 4.8 7.2 3z" fill="#8d9bb0" stroke="#f3d189" stroke-width="1.2" stroke-linejoin="round"/><path d="M12 6v14.5M8.6 12.8h6.8M8.5 16.5h7" stroke="#f3d189" stroke-width="1.1" stroke-linecap="round"/>'),
  amulet: wrap('<path d="M5 3c1.8 4.7 4.2 6.8 7 6.8S17.2 7.7 19 3" stroke="#f3d189" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M12 7.5 16.5 13 12 20 7.5 13 12 7.5z" fill="#58c9d8" stroke="#f3d189" stroke-width="1.4"/><path d="M12 10.5 14.2 13 12 16.5 9.8 13 12 10.5z" fill="#d8fbff" opacity=".8"/>'),
  ring: wrap('<circle cx="12" cy="14.5" r="6.4" fill="none" stroke="#f3d189" stroke-width="2.6"/><circle cx="12" cy="14.5" r="6.4" fill="none" stroke="#8a5a1f" stroke-width="0.8"/><path d="M9.2 7.8 12 5.2l2.8 2.6-2.8 3.1-2.8-3.1z" fill="#62b9ff" stroke="#e9fbff" stroke-width="1.1"/><path d="M8.4 9.2h7.2" stroke="#f3d189" stroke-width="1.5" stroke-linecap="round"/>'),
  boots: wrap('<path d="M7 4.2h5.2v8.2c1.1 1.7 3 2.6 5.4 3.1 1.1.2 1.9.9 1.9 2v2.1H6.6c-1.8 0-2.7-1.2-2.4-2.9.4-2.2 2.8-3 2.8-5.2V4.2z" fill="#6f5740" stroke="#f3d189" stroke-width="1.3" stroke-linejoin="round"/><path d="M4.6 18h14.6" stroke="#f3d189" stroke-width="1.4" stroke-linecap="round"/><path d="M8.2 8.2h2.6M8.2 11.2h2.6" stroke="#f3d189" stroke-width="1.1" stroke-linecap="round"/>'),
  necklace: wrap('<path d="M5.2 3.4c1.4 4.6 3.9 7.2 6.8 7.2s5.4-2.6 6.8-7.2" stroke="#f3d189" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="12" cy="13" r="2.2" fill="#f3d189"/><path d="M12 15.2 16.6 18 12 21.6 7.4 18 12 15.2z" fill="#b06cff" stroke="#f3d189" stroke-width="1.2"/><path d="M12 17.2 14 18.4 12 19.8 10 18.4 12 17.2z" fill="#f3e2ff" opacity=".8"/>'),
  tusk: wrap('<path d="M5 4c1 8 4.5 13.6 11.8 15.6-2.2-4.7-1.8-8.6 1.7-12.3C12 8.9 8.6 7.4 5 4z" fill="#f1e3c4" stroke="#b99a6a" stroke-width="1.3" stroke-linejoin="round"/><path d="M8 8.5c1.7 4 4.2 6.8 7.4 8.4" stroke="#cbb287" stroke-width="1.2" fill="none"/>'),
  gland: wrap('<path d="M8.5 6.2c2.6-3 7.4-2.8 9 .5 1.4 3-.4 6.4-3.4 8.4l-1.5 6.1-4.1-.9 1.3-5.4c-1-2.9-2.4-5.6-1.3-8.7z" fill="#7be07b" stroke="#d9ffd9" stroke-width="1.2"/><circle cx="12.2" cy="8.4" r="1.7" fill="#245c2e" opacity=".65"/><circle cx="15.5" cy="5.4" r="1.1" fill="#d9ffd9"/>'),
  mushroom: wrap('<path d="M9.5 12h5l.8 8.5a1.5 1.5 0 0 1-1.5 1.5h-3.6a1.5 1.5 0 0 1-1.5-1.5L9.5 12z" fill="#f2e4c9" stroke="#a3855e" stroke-width="1.2"/><path d="M2.8 12.2C3.6 6.2 7.4 2.8 12 2.8s8.4 3.4 9.2 9.4H2.8z" fill="#e84c4c" stroke="#ffd6b0" stroke-width="1.2"/><circle cx="8.3" cy="7.8" r="1.6" fill="#ffe7cf"/><circle cx="14.4" cy="6.4" r="1.2" fill="#ffe7cf"/><circle cx="16.2" cy="10" r="1.3" fill="#ffe7cf"/>'),
  ember: wrap('<path d="M12 2.4c.8 3.6 5 5.5 5.2 10.6.2 4-2.1 7.4-5.2 8.6-3.1-1.2-5.4-4.6-5.2-8.6C7 8 11.2 6 12 2.4z" fill="#ff8a3d" stroke="#ffe19a" stroke-width="1.2"/><path d="M12 10.2c1.4 1.3 2.4 2.7 2.3 4.5-.1 1.7-1 3-2.3 3.7-1.3-.7-2.2-2-2.3-3.7-.1-1.8.9-3.2 2.3-4.5z" fill="#ffe887"/>'),
  shard: wrap('<path d="M12 2 18 8.5 15 20 9.5 21 5.5 10 12 2z" fill="#9fe6ff" stroke="#e9fbff" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 2v19M5.5 10l6.5 3 6-4.5M9.5 21l2.5-8" stroke="#4eaad6" stroke-width="1.1" fill="none" opacity=".8"/>'),
};

export function icon(name, cls = '') {
  return `<span class="ico ${cls}">${ICONS[name] || ''}</span>`;
}
