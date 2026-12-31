// ─────────────────────────────────────────────────────────────
//  TARGOWISKO '80 — ikony (emoji zamiast zewnętrznych assetów)
// ─────────────────────────────────────────────────────────────

export const ITEM_ICONS = {
  shirt: '👔',
  sweater: '🧶',
  hat: '🧢',
  tracksuit: '🏃',
  jacket: '🧥',
  suit: '🤵',
  jeans: '👖',
  hawaiian: '🌺',
  sneaker: '👟',
  bomber: '✈️',
  trench: '🕵️',
}

export const UPGRADE_ICONS = {
  sign: '🪧',
  stand: '🧾',
  storage: '📦',
  pewex: '💵',
  calc: '🧮',
  screen: '🪟',
}

const AVATARS = ['🧑', '👩', '👨', '👵', '👴', '👩‍🦰', '👨‍🦰', '🧓', '👩‍🦳', '🧑‍🦱', '👨‍🦱', '👩‍🦱']

export function itemIcon(item) {
  return ITEM_ICONS[item?.icon] || '👕'
}

export function upgradeIcon(upgrade) {
  return UPGRADE_ICONS[upgrade?.icon] || '🔧'
}

export function customerAvatar(cust) {
  const idx = Math.abs(Number(cust?.id) || 0) % AVATARS.length
  return AVATARS[idx]
}

export function formatZl(n) {
  const v = Math.round(Number(n) || 0)
  return `${String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0zł`
}

export function formatNum(n) {
  return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
}
