// ---------------------------------------------------------------------------
// Kroniki Aetherii — drobne pomocniki DOM (ikony, toasty, ogłoszenia)
// ---------------------------------------------------------------------------
import { ITEMS, RARITY_COLOR } from '../data.js';
import { refreshIcons } from '../icons.js';

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function icon(name, cls = '') {
  return `<i data-lucide="${esc(name)}"${cls ? ` class="${esc(cls)}"` : ''}></i>`;
}

export function refresh(root = document) {
  try { refreshIcons(root); } catch (err) { console.warn('refreshIcons', err); }
}

export function itemDefById(id) {
  return ITEMS[id] || null;
}

export function itemIconHtml(itemOrId, sizeCls = '') {
  const id = typeof itemOrId === 'string' ? itemOrId : itemOrId?.id;
  const def = ITEMS[id];
  if (!def) return '';
  const color = def.color || RARITY_COLOR[def.rarity] || '#e6c375';
  return `<span class="item-icon ${sizeCls}" style="--ic:${color}">${icon(def.icon || 'package')}</span>`;
}

// ---------------------------------------------------------------------------
// Toasty
// ---------------------------------------------------------------------------
export function toast({ title, sub = '', type = '', icon: ic = 'sparkles', duration = 3400 }) {
  const layer = $('#toast-layer');
  if (!layer) return;
  while (layer.children.length >= 5) layer.firstElementChild?.remove();
  const el = document.createElement('div');
  el.className = `toast ${type}`.trim();
  el.innerHTML = `
    <div class="toast-icon">${icon(ic)}</div>
    <div><strong>${esc(title)}</strong>${sub ? `<span class="toast-sub">${esc(sub)}</span>` : ''}</div>`;
  layer.appendChild(el);
  refresh(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }, duration);
}

// ---------------------------------------------------------------------------
// Duże ogłoszenie na środku ekranu
// ---------------------------------------------------------------------------
let announceTimer = null;
export function announce({ title, sub = '', variant = '', duration = 3200 }) {
  const el = $('#announce-banner');
  if (!el) return;
  const t = $('#announce-title');
  const s = $('#announce-sub');
  if (t) t.textContent = title || '';
  if (s) s.textContent = sub || '';
  el.className = `announce-banner ${variant} show`.replace(/\s+/g, ' ').trim();
  if (announceTimer) clearTimeout(announceTimer);
  announceTimer = setTimeout(() => { el.classList.remove('show'); }, duration);
}
