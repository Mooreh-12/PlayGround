// Inline SVG icon set (stroke-based, 24×24). Keeps the UI crisp and dependency-free.
const P = {
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M14.6 9.6c-.5-.8-1.5-1.2-2.6-1.2-1.5 0-2.6.8-2.6 2s1 1.7 2.6 2c1.6.3 2.7.8 2.7 2.1 0 1.2-1.2 2-2.7 2-1.2 0-2.2-.5-2.7-1.3"/>',
  backpack: '<path d="M7 9a5 5 0 0 1 10 0v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9Z"/><path d="M9 9V7a3 3 0 0 1 6 0v2M9 14h6v4H9zM9 5c0-1.5 1.3-2.5 3-2.5s3 1 3 2.5"/>',
  magnet: '<path d="M5 4v8a7 7 0 0 0 14 0V4h-4v8a3 3 0 0 1-6 0V4H5Z"/><path d="M5 8h4M15 8h4"/>',
  boot: '<path d="M7 3v9l-2.5 4.5A3 3 0 0 0 7.1 21h9.6a2.6 2.6 0 0 0 2.3-3.8L17 13V3h-4v7h-2V3H7Z"/><path d="M8 17h7"/>',
  tag: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.9 6.9a1.4 1.4 0 0 1-2 0l-8.1-8.5Z"/><circle cx="8" cy="8" r="1.4"/>',
  recycle: '<path d="M7.2 8.2 9.4 4.5a1.6 1.6 0 0 1 2.8 0l2.3 4M16.6 9.8l2.5 4.4a1.6 1.6 0 0 1-1.4 2.4h-4.6M10.8 16.6H5.7a1.6 1.6 0 0 1-1.4-2.4l2.2-3.9"/><path d="m9.3 6.6 2.4 1.6-2.7 1.4M14.7 11.1l.4 2.8-2.8-.9M7.6 14.8 5.2 13l2.6-1.2"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4.5M12 4.5a1.5 1.5 0 1 0 0-.01M9 12v2M15 12v2M9 16.5h6M3 12v3M21 12v3"/>',
  pack: '<path d="M6 8.5 12 4l6 4.5V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V8.5Z"/><path d="M9 4.5V9h6V4.5M6 13h12M10 16h4"/>',
  drone: '<rect x="9" y="9" width="6" height="6" rx="1.5"/><path d="M9 9 5.5 5.5M15 9l3.5-3.5M9 15l-3.5 3.5M15 15l3.5 3.5"/><ellipse cx="4.5" cy="4.5" rx="2.8" ry="1"/><ellipse cx="19.5" cy="4.5" rx="2.8" ry="1"/><ellipse cx="4.5" cy="19.5" rx="2.8" ry="1"/><ellipse cx="19.5" cy="19.5" rx="2.8" ry="1"/>',
  contract: '<path d="M6 3h9l4 4v14H6V3Z"/><path d="M15 3v4h4M9 11h7M9 14.5h7M9 18h4"/>',
  pile: '<path d="M3 19h18M4 19c1.5-4 3.8-6 7-6.5M20 19c-1.5-3.2-3.2-5-6-5.5"/><rect x="8.2" y="6" width="7.6" height="5" rx="1.8"/><path d="M10.7 9.6h2.6M6.5 16.2l2-2.8M17.5 16.2l-2-2.8M10 13.5l-.6-2.7M14 13.5l.6-2.7"/>',
  soundOn: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/>',
  soundOff: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z"/><path d="m16 9 5 6M21 9l-5 6"/>',
  expand: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
  shrink: '<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.2a2.8 2.8 0 1 1 4.3 2.4c-1 .6-1.6 1.1-1.6 2.4"/><circle cx="12" cy="17.3" r=".6" fill="currentColor"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m4.5 12.5 5 5L19.5 6.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  bolt: '<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12l1-8Z"/>',
  stats: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  arrowDown: '<path d="M12 4v15M6 13l6 6 6-6"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 21h8M9 18h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  sparkle: '<path d="m12 3 1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
  trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".7" fill="currentColor"/>',
  wrench: '<path d="M14.5 6.5a4.5 4.5 0 0 0 5.6 5.6L11 21.2a2.2 2.2 0 0 1-3.1-3.1l8.9-8.9a4.5 4.5 0 0 0-2.3-2.7Z"/><path d="m6 18 1 1"/>',
  shop: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5a2.8 2.8 0 0 0 5.3 1.2 2.8 2.8 0 0 0 5.4 0 2.8 2.8 0 0 0 5.3-1.2M5.5 12.5V20h13v-7.5M9.5 20v-5h5v5"/>',
  move: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
  flame: '<path d="M12 21c4 0 7-2.7 7-6.8 0-2.8-1.4-5-3.6-6.4.1 1.8-.8 3-2.1 3.6.3-3.4-1.5-6.9-4.7-8.4.2 3.3-3.6 5.7-3.6 11.2C5 18.3 8 21 12 21Z"/><path d="M12 21c1.8 0 3.2-1.3 3.2-3.1 0-1.5-.9-2.5-2.2-3.3 0 1.3-.8 2-1.9 2.2-.8.2-2 .8-2 2.1 0 1.4 1.2 2.1 2.9 2.1Z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  bird: '<path d="M4 13.5c1.8-3.3 4.8-5 8.2-5 1.2 0 2.2.2 3.2.7L20 7.5l-.7 3.1c.4.8.6 1.6.6 2.5 0 3-2.8 5.4-6.6 5.4-2.9 0-5.4-1.2-7-3.3l-2.3-1.2L4 13.5Z"/><circle cx="15.4" cy="11.3" r=".6" fill="currentColor"/><path d="M8.2 17.2 7 20M11 18.2 10.2 21"/>',
  bottle: '<path d="M10 3h4v3.2c0 .8.3 1.4.8 2l.7.8c.4.5.5 1 .5 1.6V19a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10.6c0-.6.1-1.1.5-1.6l.7-.8c.5-.6.8-1.2.8-2V3Z"/><path d="M8 11h8M8 15.5h8"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
  gamepad: '<path d="M7 8h10a4.5 4.5 0 0 1 4.3 5.8l-1 3.4a2.4 2.4 0 0 1-4.2.8L14.5 16h-5l-1.6 2a2.4 2.4 0 0 1-4.2-.8l-1-3.4A4.5 4.5 0 0 1 7 8Z"/><path d="M8 11.2v2.6M6.7 12.5h2.6M15.3 11.6h.01M17.4 13.6h.01"/>',
  hand: '<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4.2a1.5 1.5 0 0 1 3 0V11M14 11V5.2a1.5 1.5 0 0 1 3 0V13M17 12.5V8a1.5 1.5 0 0 1 3 0v6.5c0 4.4-2.8 7.5-7 7.5-3.4 0-5.2-1.6-6.7-4.5L4 13.2a1.6 1.6 0 0 1 2.7-1.7L8 13"/>',
  battery: '<rect x="3" y="7" width="16" height="10" rx="2.2"/><path d="M21 10.5v3M7 10v4M10.5 10v4M14 10v4"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20M8 7.5h8M8 11h6"/>',
  crown: '<path d="m3 8 4.2 3.5L12 4l4.8 7.5L21 8l-1.8 11H4.8L3 8Z"/><path d="M5 16h14"/>',
  box: '<path d="m4 8 8-4 8 4v9l-8 4-8-4V8Z"/><path d="m4 8 8 4 8-4M12 12v9M8 6l8 4"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z"/><path d="M9 4v14M15 6v14"/>',
};

export function icon(name, cls = '') {
  const body = P[name] || P.info;
  return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

export { P as ICON_PATHS };
