"use strict";

// ---------------------------------------------------------------------------
// Podstawowe narzędzia
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const mod = (a, b) => ((a % b) + b) % b;
const rand = (rng, a, b) => a + rng() * (b - a);
const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

function mixColor(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const c = a.map((v, i) => Math.round(lerp(v, b[i], t)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

// ---------------------------------------------------------------------------
// Płótno i układ świata (współrzędne logiczne)
// ---------------------------------------------------------------------------

const app = document.getElementById("app");
const canvas = document.getElementById("game");
let ctx = canvas.getContext("2d");

let W = 1000;
let H = 625;
let SCALE = 1;
let DPR = 1;
let groundY = 529;
let bgBase = 521; // linia, na której stoją domy (górna krawędź krawężnika)
let dogX = 182;
let reksOffset = 104;

// Stan przewijania świata i czasu animacji (aktualizowany w game.js)
let travel = 0;
let visualTime = 0;

function resizeCanvas() {
  const rect = app.getBoundingClientRect();
  const cssW = Math.max(280, rect.width);
  const cssH = Math.max(280, rect.height);
  DPR = Math.min(window.devicePixelRatio || 1, 2);

  if (cssW / cssH < 1.15) {
    SCALE = Math.min(cssW / 520, cssH / 600);
  } else {
    SCALE = Math.min(cssW / 1000, cssH / 560);
  }

  W = cssW / SCALE;
  H = cssH / SCALE;

  const roadDepth = clamp(H * 0.14, 88, 128);
  groundY = H - roadDepth;
  bgBase = groundY - 8;

  if (W < 700) {
    dogX = Math.max(145, W * 0.26);
    reksOffset = 96;
  } else {
    dogX = 182;
    reksOffset = 104;
  }

  canvas.width = Math.round(cssW * DPR);
  canvas.height = Math.round(cssH * DPR);
  ctx.setTransform(DPR * SCALE, 0, 0, DPR * SCALE, 0, 0);
  ctx.imageSmoothingEnabled = true;

  if (typeof buildWorldCaches === "function") buildWorldCaches();
}

// ---------------------------------------------------------------------------
// Pomocnicze kształty
// ---------------------------------------------------------------------------

function ellipsePath(x, y, rx, ry, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, TAU);
}

function roundRectPath(x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function starPath(cx, cy, outer, inner, points = 4, rot = 0) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rot + (i * Math.PI) / points - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}
