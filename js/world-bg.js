"use strict";

// ---------------------------------------------------------------------------
// Tła i dekoracje miasta (generowane raz, rysowane z parallaksą)
// ---------------------------------------------------------------------------

const CLOUD_TILE = 1300;
const FAR_TILE = 1800;
const MID_TILE = 1600;
const NEAR_TILE = 1500;
const ROAD_TILE = 460;

const CLOUDS = [
  { x: 70, yf: 0.1, s: 1.0, drift: 1.0 },
  { x: 330, yf: 0.44, s: 0.72, drift: 0.8 },
  { x: 590, yf: 0.2, s: 0.92, drift: 1.1 },
  { x: 840, yf: 0.62, s: 0.64, drift: 0.75 },
  { x: 1080, yf: 0.32, s: 1.08, drift: 1.0 },
  { x: 1225, yf: 0.06, s: 0.68, drift: 0.9 },
];

const BIRDS = [
  { x: 60, yf: 0.16, s: 1.0, off: 0.0 },
  { x: 150, yf: 0.27, s: 0.78, off: 1.4 },
  { x: 225, yf: 0.12, s: 0.66, off: 2.5 },
];

const FAR_BUILDINGS = [];
const MID_HOUSES = [];
const MID_TREES = [];
const MID_BUSHES = [];
const NEAR_ITEMS = [];
const ROAD_SPECKLES = [];

const HOUSE_OUTLINE = "#4b3b3b";

const HOUSE_PALETTE = [
  { facade: "#f7c66b", roof: "#c9574a", trim: "#fff3da", door: "#2f7f8a" },
  { facade: "#f29a7c", roof: "#8d4a3f", trim: "#fff0dc", door: "#425f8a" },
  { facade: "#8fd2c3", roof: "#b74b4b", trim: "#fffbef", door: "#9a4e35" },
  { facade: "#f8e2b8", roof: "#7c5a91", trim: "#fffdf6", door: "#377f63" },
  { facade: "#c6b2e8", roof: "#a94b4b", trim: "#fff4e4", door: "#b06a2e" },
  { facade: "#f3a6b4", roof: "#5e6f8c", trim: "#fff9ea", door: "#356f7d" },
  { facade: "#a6d6ee", roof: "#c25a45", trim: "#fffdf7", door: "#8a4b3a" },
  { facade: "#f4cf6a", roof: "#6e5a8c", trim: "#fff5df", door: "#3e7468" },
];

function makeTree(x, size, rng, fruit) {
  const clusters = [
    { dx: -19, dy: 6, r: 21 },
    { dx: 18, dy: 5, r: 20 },
    { dx: 0, dy: -14, r: 24 },
    { dx: -8, dy: 10, r: 20 },
    { dx: 10, dy: 12, r: 18 },
    { dx: 0, dy: 1, r: 22 },
  ];
  const fruits = [];
  if (fruit) {
    for (let i = 0; i < 6; i++) {
      fruits.push({ dx: rand(rng, -25, 25), dy: rand(rng, -22, 16), r: rand(rng, 3, 4.3) });
    }
  }
  return { x, size, trunkH: rand(rng, 46, 62) * size, clusters, fruits, tone: rng() < 0.5 ? 0 : 1 };
}

function makeBush(x, size, rng, flowers) {
  const clusters = [
    { dx: -17, dy: 1, r: 13 },
    { dx: 0, dy: -6, r: 17 },
    { dx: 16, dy: 1, r: 13 },
    { dx: 7, dy: 4, r: 12 },
    { dx: -6, dy: 4, r: 12 },
  ];
  const blooms = [];
  const n = flowers ? 3 + Math.floor(rng() * 3) : 0;
  const colors = ["#ff6b8a", "#ffe066", "#fffaf0", "#d4b8ff", "#ff9f5a"];
  for (let i = 0; i < n; i++) {
    blooms.push({ dx: rand(rng, -24, 24), dy: rand(rng, -22, 2), color: colors[Math.floor(rng() * colors.length)] });
  }
  return { x, size, clusters, blooms, tone: rng() < 0.5 ? 0 : 1 };
}

function generateScene() {
  // --- Chmury i ptaki są zdefiniowane statycznie ---

  // --- Odległe bloki ---
  {
    const rng = mulberry32(4411);
    const colors = ["#9acbe5", "#a9d7ed", "#8dbfdb", "#b4dfef"];
    let x = 0;
    let i = 0;
    while (x < FAR_TILE - 64) {
      const w = rand(rng, 66, 128);
      const h = rand(rng, 132, 244);
      FAR_BUILDINGS.push({
        x,
        w,
        h,
        color: colors[i % colors.length],
        cols: Math.max(2, Math.round(w / 28)),
        rows: Math.max(3, Math.round(h / 36)),
        roof: Math.floor(rng() * 3),
        antenna: rng() < 0.3,
        water: rng() < 0.2,
        seed: i,
      });
      x += w + rand(rng, 12, 38);
      i++;
    }
  }

  // --- Kamienice, domki, bloki, drzewa i krzewy ---
  {
    const rng = mulberry32(9127);
    const TYPES = ["kamienica", "dom", "blok", "kamienica", "dom", "kamienica", "blok", "dom"];
    const widths = TYPES.map((t) => (t === "dom" ? rand(rng, 118, 130) : t === "blok" ? rand(rng, 130, 142) : rand(rng, 126, 142)));
    const gap = (MID_TILE - 20 - widths.reduce((a, b) => a + b, 0)) / TYPES.length;
    let cursor = 10;

    for (let i = 0; i < TYPES.length; i++) {
      const type = TYPES[i];
      const w = widths[i];
      const pal = HOUSE_PALETTE[i % HOUSE_PALETTE.length];
      let bodyH;
      let roofH;
      let floors;
      let cols;
      if (type === "dom") {
        bodyH = rand(rng, 100, 118);
        roofH = rand(rng, 46, 56);
        floors = 2;
        cols = 2;
      } else if (type === "blok") {
        bodyH = rand(rng, 188, 210);
        roofH = 26;
        floors = 3;
        cols = 3;
      } else {
        bodyH = rand(rng, 150, 172);
        roofH = rand(rng, 48, 58);
        floors = 2;
        cols = 3;
      }
      const house = {
        x: cursor,
        w,
        type,
        bodyH,
        roofH,
        floors,
        cols,
        seed: i * 17 + 5,
        facade: pal.facade,
        roof: pal.roof,
        trim: pal.trim,
        doorColor: pal.door,
        doorCol: rng() < 0.5 ? 0 : cols - 1,
        awning: type === "kamienica" && rng() < 0.68,
        dormer: type === "kamienica" && rng() < 0.58,
        chimneySide: rng() < 0.5 ? -1 : 1,
      };
      MID_HOUSES.push(house);

      const gc = cursor + w + gap / 2;
      if (rng() < 0.88) {
        MID_TREES.push(makeTree(gc, rand(rng, 0.86, 1.1), rng, rng() < 0.3));
        if (rng() < 0.55) {
          MID_BUSHES.push(makeBush(gc + (rng() < 0.5 ? -25 : 25), rand(rng, 0.62, 0.86), rng, rng() < 0.4));
        }
      } else {
        MID_BUSHES.push(makeBush(gc, rand(rng, 0.95, 1.18), rng, true));
        MID_BUSHES.push(makeBush(gc - 22, rand(rng, 0.62, 0.78), rng, rng() < 0.5));
        MID_BUSHES.push(makeBush(gc + 22, rand(rng, 0.64, 0.8), rng, rng() < 0.5));
      }
      if (rng() < 0.42) {
        MID_BUSHES.push(makeBush(cursor + (rng() < 0.5 ? 15 : w - 15), rand(rng, 0.52, 0.68), rng, rng() < 0.45));
      }
      cursor += w + gap;
    }
  }

  // --- Bliska dekoracja: latarnie, płotki, krzewy, hydrant ---
  NEAR_ITEMS.push(
    { type: "lamp", x: 150 },
    { type: "fence", x: 340, w: 186 },
    { type: "bush", x: 640, data: makeBush(640, 0.95, mulberry32(31), true) },
    { type: "hydrant", x: 790 },
    { type: "lamp", x: 1060 },
    { type: "fence", x: 1210, w: 168 },
    { type: "bush", x: 1448, data: makeBush(1448, 0.8, mulberry32(57), true) }
  );

  // --- Drobinki na asfalcie ---
  {
    const rng = mulberry32(771);
    for (let i = 0; i < 46; i++) {
      ROAD_SPECKLES.push({
        x: rand(rng, 0, ROAD_TILE),
        yf: rand(rng, 0.18, 0.92),
        rx: rand(rng, 1.4, 4.2),
        ry: rand(rng, 0.8, 2.1),
        light: rng() < 0.55,
      });
    }
  }
}

// ---------------------------------------------------------------------------
// Niebo, słońce, chmury, ptaki
// ---------------------------------------------------------------------------

function drawCloud(x, y, s, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = `rgba(255,255,255,${alpha})`;
  ctx.beginPath();
  ctx.ellipse(0, 0, 62, 21, 0, 0, TAU);
  ctx.ellipse(-31, -15, 27, 22, 0, 0, TAU);
  ctx.ellipse(-3, -28, 33, 28, 0, 0, TAU);
  ctx.ellipse(31, -13, 27, 22, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = `rgba(168,221,248,${alpha * 0.48})`;
  ctx.beginPath();
  ctx.ellipse(5, 11, 47, 9, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawSky(timeSec) {
  // Jednolite wypełnienie pod kamerą (przy wstrząsie)
  ctx.fillStyle = "#bfeaff";
  ctx.fillRect(-30, -30, W + 60, H + 60);

  if (skyCache) {
    ctx.drawImage(skyCache, 0, 0, W, groundY);
  } else {
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, "#45aeee");
    sky.addColorStop(0.5, "#7fd3ff");
    sky.addColorStop(0.82, "#c2efff");
    sky.addColorStop(1, "#ffebcd");
    ctx.fillStyle = sky;
    ctx.fillRect(-30, -30, W + 60, groundY + 32);
  }

  // Słońce
  const sx = W - clamp(W * 0.15, 92, 150);
  const sy = 86;
  const glow = ctx.createRadialGradient(sx, sy, 24, sx, sy, 168);
  glow.addColorStop(0, "rgba(255,236,138,0.58)");
  glow.addColorStop(0.5, "rgba(255,236,138,0.2)");
  glow.addColorStop(1, "rgba(255,236,138,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(sx, sy, 168, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(timeSec * 0.028);
  ctx.fillStyle = "rgba(255,230,102,0.58)";
  for (let i = 0; i < 12; i++) {
    ctx.rotate(TAU / 12);
    roundRectPath(-4.5, -82, 9, 18, 4.5);
    ctx.fill();
  }
  ctx.restore();

  ctx.beginPath();
  ctx.arc(sx, sy, 41, 0, TAU);
  ctx.fillStyle = "#ffe066";
  ctx.fill();
  ctx.strokeStyle = "#f3b338";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(sx - 11, sy - 12, 23, 0, TAU);
  ctx.fillStyle = "rgba(255,247,186,0.55)";
  ctx.fill();

  // Chmury
  const cloudScale = W < 650 ? 0.86 : 1;
  const skySpan = Math.max(140, groundY - 360);
  for (const c of CLOUDS) {
    const shift = mod(c.x - travel * 0.035 - timeSec * 3.6 * c.drift, CLOUD_TILE);
    const cy = 46 + c.yf * skySpan;
    for (let x = shift - CLOUD_TILE; x < W + 150; x += CLOUD_TILE) {
      drawCloud(x, cy, c.s * cloudScale, 0.93);
    }
  }

  // Ptaki
  for (const b of BIRDS) {
    const span = W + 260;
    const bx = mod(b.x + timeSec * 11 + travel * 0.045, span) - 130;
    const by = 118 + b.yf * skySpan + Math.sin(timeSec * 1.4 + b.off) * 5;
    const flap = Math.sin(timeSec * 7 + b.off) * 3.5;
    ctx.strokeStyle = "rgba(35,84,112,0.5)";
    ctx.lineWidth = 2.4 * b.s;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(bx - 10 * b.s, by - 2 * b.s + flap);
    ctx.quadraticCurveTo(bx - 5 * b.s, by - 6 * b.s, bx, by);
    ctx.quadraticCurveTo(bx + 5 * b.s, by - 6 * b.s, bx + 10 * b.s, by - 2 * b.s + flap);
    ctx.stroke();
  }
}

// ---------------------------------------------------------------------------
// Odległe bloki
// ---------------------------------------------------------------------------

function drawFarBuilding(b, x, base) {
  const top = base - b.h;
  ctx.fillStyle = b.color;
  ctx.fillRect(x, top, b.w, b.h);

  // Lekki cieniowany prawy bok
  ctx.fillStyle = "rgba(70,120,155,0.1)";
  ctx.fillRect(x + b.w * 0.72, top, b.w * 0.28, b.h);

  if (b.roof === 0) {
    ctx.fillStyle = mixColor(b.color, "#5b88a8", 0.15);
    ctx.fillRect(x - 2, top - 6, b.w + 4, 7);
  } else if (b.roof === 1) {
    ctx.beginPath();
    ctx.moveTo(x - 4, top + 2);
    ctx.lineTo(x + b.w / 2, top - 18);
    ctx.lineTo(x + b.w + 4, top + 2);
    ctx.closePath();
    ctx.fillStyle = mixColor(b.color, "#5b88a8", 0.2);
    ctx.fill();
  } else {
    ctx.fillStyle = mixColor(b.color, "#5b88a8", 0.13);
    ctx.fillRect(x + 12, top - 14, b.w - 24, 15);
  }

  // Okna
  const gapX = (b.w - b.cols * 6) / (b.cols + 1);
  for (let r = 0; r < b.rows; r++) {
    for (let c = 0; c < b.cols; c++) {
      const wx = x + gapX + c * (6 + gapX);
      const wy = top + 14 + r * 23;
      if (wy + 10 > base - 8) continue;
      const lit = (r * 5 + c * 3 + b.seed) % 7 === 0;
      ctx.fillStyle = lit ? "rgba(255,244,196,0.55)" : "rgba(255,255,255,0.27)";
      ctx.fillRect(wx, wy, 6, 10);
    }
  }

  // Detale na dachu
  if (b.water) {
    const wx = x + b.w * 0.2;
    const wy = top - 34;
    ctx.fillStyle = "rgba(92,132,160,0.65)";
    ctx.fillRect(wx, wy, 18, 13);
    ctx.beginPath();
    ctx.moveTo(wx - 3, wy);
    ctx.lineTo(wx + 9, wy - 8);
    ctx.lineTo(wx + 21, wy);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(wx + 2, wy + 13, 3, 14);
    ctx.fillRect(wx + 13, wy + 13, 3, 14);
  }
  if (b.antenna) {
    const ax = x + b.w * 0.7;
    const ay = top - (b.roof === 1 ? 10 : 4);
    ctx.strokeStyle = "rgba(70,110,140,0.6)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax, ay - 28);
    ctx.moveTo(ax - 7, ay - 22);
    ctx.lineTo(ax + 7, ay - 22);
    ctx.moveTo(ax - 5, ay - 15);
    ctx.lineTo(ax + 5, ay - 15);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(66,114,148,0.22)";
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x, top, b.w, b.h);
}

function drawFarCity() {
  if (farCache) {
    drawCachedTile(farCache, FAR_TILE, 0.17, bgBase + 2);
    return;
  }
  const off = mod(travel * 0.17, FAR_TILE);
  ctx.save();
  for (const b of FAR_BUILDINGS) {
    for (let x = mod(b.x - off, FAR_TILE) - FAR_TILE; x < W + 20; x += FAR_TILE) {
      if (x + b.w < -20) continue;
      drawFarBuilding(b, x, bgBase + 2);
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Kamienice, domy, bloki
// ---------------------------------------------------------------------------

function drawFlowerBox(cx, bottomY, seed) {
  const colors = ["#ff6b8a", "#ffe066", "#fffaf0", "#ff9f5a", "#d4b8ff"];
  ctx.fillStyle = "#4aa35e";
  for (let i = -1; i <= 2; i++) {
    ellipsePath(cx - 9 + i * 6, bottomY - 1, 4.4, 3.2);
    ctx.fill();
  }
  for (let i = 0; i < 3; i++) {
    ellipsePath(cx - 9 + i * 9, bottomY - 5 - (i % 2), 3.5, 3.5);
    ctx.fillStyle = colors[(seed + i) % colors.length];
    ctx.fill();
    ctx.strokeStyle = "rgba(90,50,55,0.55)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  roundRectPath(cx - 12, bottomY, 24, 6, 2);
  ctx.fillStyle = "#a65f3f";
  ctx.fill();
  ctx.strokeStyle = "#52301f";
  ctx.lineWidth = 1.6;
  ctx.stroke();
}

function drawMidWindow(cx, cy, ww, wh) {
  roundRectPath(cx - ww / 2, cy - wh / 2, ww, wh, 2.6);
  ctx.fillStyle = "#fffaf0";
  ctx.fill();
  ctx.strokeStyle = HOUSE_OUTLINE;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  const ix = cx - ww / 2 + 2.8;
  const iy = cy - wh / 2 + 2.8;
  const iw = ww - 5.6;
  const ih = wh - 5.6;
  const glass = ctx.createLinearGradient(0, iy, 0, iy + ih);
  glass.addColorStop(0, "#a9e1f8");
  glass.addColorStop(1, "#69bfe9");
  ctx.fillStyle = glass;
  ctx.fillRect(ix, iy, iw, ih);

  ctx.fillStyle = "rgba(255,255,255,0.36)";
  ctx.beginPath();
  ctx.moveTo(ix, iy + ih * 0.56);
  ctx.lineTo(ix + iw * 0.68, iy);
  ctx.lineTo(ix + iw, iy);
  ctx.lineTo(ix, iy + ih);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#fffaf0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, iy);
  ctx.lineTo(cx, iy + ih);
  ctx.moveTo(ix, iy + ih * 0.52);
  ctx.lineTo(ix + iw, iy + ih * 0.52);
  ctx.stroke();

  roundRectPath(cx - ww / 2, cy - wh / 2, ww, wh, 2.6);
  ctx.strokeStyle = HOUSE_OUTLINE;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Sill
  ctx.fillStyle = "#fffaf0";
  ctx.fillRect(cx - ww / 2 - 2.5, cy + wh / 2, ww + 5, 3.2);
  ctx.strokeStyle = HOUSE_OUTLINE;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(cx - ww / 2 - 2.5, cy + wh / 2, ww + 5, 3.2);
}

function drawBalcony(cx, cy, wh) {
  const floorY = cy + wh / 2;
  const slabY = floorY + 2.5;
  const railTop = floorY - 5;
  ctx.fillStyle = "#f3e4c9";
  roundRectPath(cx - 18, slabY, 36, 5, 2);
  ctx.fill();
  ctx.strokeStyle = HOUSE_OUTLINE;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.strokeStyle = "rgba(68,54,54,0.72)";
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(cx - 16, railTop);
  ctx.lineTo(cx + 16, railTop);
  for (let i = -2; i <= 2; i++) {
    ctx.moveTo(cx + i * 6.6, railTop);
    ctx.lineTo(cx + i * 6.6, slabY + 1);
  }
  ctx.stroke();
}

function drawAwning(cx, topY, width, c1, c2) {
  const n = 5;
  const sw = width / n;
  const x = cx - width / 2;
  for (let i = 0; i < n; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * sw, topY);
    ctx.lineTo(x + (i + 1) * sw, topY);
    ctx.lineTo(x + (i + 1) * sw + 1.5, topY + 10);
    ctx.quadraticCurveTo(x + (i + 0.5) * sw, topY + 17, x + i * sw - 1.5, topY + 10);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? c1 : c2;
    ctx.fill();
    ctx.strokeStyle = HOUSE_OUTLINE;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(255,255,255,0.28)";
  ctx.fillRect(x + 1, topY + 2, width - 2, 3);
}

function archPath(cx, bottom, w, h) {
  const x = cx - w / 2;
  const y = bottom - h;
  const r = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, bottom);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, cx, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, bottom);
  ctx.closePath();
}

function drawHouse(h, x, base) {
  const top = base - h.bodyH;
  const trim = h.trim;
  const dark = (a) => `rgba(54,38,46,${a})`;

  // --- Komin (przed dachem) ---
  if (h.type !== "blok") {
    const cw = 14;
    const cx = x + h.w * (h.chimneySide > 0 ? 0.68 : 0.3);
    const cTop = top - h.roofH * 0.78 - 11;
    const cBottom = top - h.roofH * 0.22;
    ctx.fillStyle = "#c46f56";
    ctx.fillRect(cx, cTop, cw, cBottom - cTop);
    ctx.fillStyle = "rgba(90,45,40,0.18)";
    ctx.fillRect(cx + cw - 4, cTop, 4, cBottom - cTop);
    ctx.strokeStyle = HOUSE_OUTLINE;
    ctx.lineWidth = 2;
    ctx.strokeRect(cx, cTop, cw, cBottom - cTop);
    roundRectPath(cx - 2.5, cTop - 5, cw + 5, 6, 2);
    ctx.fillStyle = "#d9866a";
    ctx.fill();
    ctx.stroke();
  }

  // --- Dach ---
  if (h.type !== "blok") {
    const peakX = x + h.w * (0.48 + ((h.seed % 3) - 1) * 0.025);
    const peakY = top - h.roofH;
    ctx.beginPath();
    ctx.moveTo(x - 10, top + 3);
    ctx.lineTo(peakX, peakY);
    ctx.lineTo(x + h.w + 10, top + 3);
    ctx.closePath();
    ctx.fillStyle = h.roof;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "rgba(38,22,48,0.14)";
    ctx.beginPath();
    ctx.moveTo(peakX, peakY);
    ctx.lineTo(x + h.w + 14, top + 4);
    ctx.lineTo(x + h.w * 0.56, top + 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = HOUSE_OUTLINE;
    ctx.lineWidth = 2.8;
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 3, top - 1);
    ctx.lineTo(peakX - 3, peakY + 5);
    ctx.stroke();

    if (h.dormer) {
      const dx = x + h.w * 0.5;
      const db = top - h.roofH * 0.26;
      ctx.fillStyle = trim;
      ctx.fillRect(dx - 12, db - 14, 24, 16);
      ctx.strokeStyle = HOUSE_OUTLINE;
      ctx.lineWidth = 2;
      ctx.strokeRect(dx - 12, db - 14, 24, 16);
      ctx.beginPath();
      ctx.moveTo(dx - 16, db - 13);
      ctx.lineTo(dx, db - 28);
      ctx.lineTo(dx + 16, db - 13);
      ctx.closePath();
      ctx.fillStyle = mixColor(h.roof, "#3a2338", 0.12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#8fd5f5";
      ctx.fillRect(dx - 5, db - 11, 10, 10);
      ctx.strokeStyle = HOUSE_OUTLINE;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(dx - 5, db - 11, 10, 10);
    } else {
      const ox = x + h.w * 0.5;
      const oy = top - h.roofH * 0.4;
      ellipsePath(ox, oy, 7.5, 7.5);
      ctx.fillStyle = trim;
      ctx.fill();
      ctx.strokeStyle = HOUSE_OUTLINE;
      ctx.lineWidth = 2;
      ctx.stroke();
      ellipsePath(ox, oy, 4.4, 4.4);
      ctx.fillStyle = "#8fd5f5";
      ctx.fill();
    }
  } else if (h.type === "blok") {
    // Niski dach czterospadowy
    const roofTop = top - h.roofH;
    ctx.beginPath();
    ctx.moveTo(x + 5, top + 3);
    ctx.lineTo(x + 26, roofTop);
    ctx.lineTo(x + h.w - 26, roofTop);
    ctx.lineTo(x + h.w - 5, top + 3);
    ctx.closePath();
    ctx.fillStyle = h.roof;
    ctx.fill();
    ctx.fillStyle = "rgba(40,25,50,0.12)";
    ctx.save();
    ctx.clip();
    ctx.fillRect(x + h.w * 0.62, roofTop, h.w * 0.4, h.roofH);
    ctx.restore();
    ctx.strokeStyle = HOUSE_OUTLINE;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    // Antena
    const ax = x + h.w * 0.7;
    ctx.strokeStyle = "#45566a";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(ax, roofTop);
    ctx.lineTo(ax, roofTop - 27);
    ctx.moveTo(ax - 8, roofTop - 21);
    ctx.lineTo(ax + 8, roofTop - 21);
    ctx.moveTo(ax - 5, roofTop - 13);
    ctx.lineTo(ax + 5, roofTop - 13);
    ctx.stroke();
  }

  // --- Ściana ---
  const wall = ctx.createLinearGradient(0, top, 0, base);
  wall.addColorStop(0, mixColor(h.facade, "#ffffff", 0.12));
  wall.addColorStop(0.55, h.facade);
  wall.addColorStop(1, mixColor(h.facade, "#553b3b", 0.1));
  ctx.fillStyle = wall;
  ctx.fillRect(x, top, h.w, h.bodyH);
  ctx.fillStyle = "rgba(60,40,60,0.06)";
  ctx.fillRect(x + h.w - 13, top, 13, h.bodyH);
  ctx.fillStyle = "rgba(60,40,45,0.1)";
  ctx.fillRect(x, base - 9, h.w, 9);
  ctx.strokeStyle = "rgba(66,46,48,0.28)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, base - 9);
  ctx.lineTo(x + h.w, base - 9);
  ctx.stroke();
  ctx.strokeStyle = HOUSE_OUTLINE;
  ctx.lineWidth = 2.8;
  ctx.strokeRect(x, top, h.w, h.bodyH);

  if (h.type === "blok") {
    // Gzyms
    roundRectPath(x - 6, top - 4, h.w + 12, 12, 3);
    ctx.fillStyle = trim;
    ctx.fill();
    ctx.strokeStyle = HOUSE_OUTLINE;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = "rgba(60,44,44,0.16)";
    ctx.fillRect(x - 6, top + 5, h.w + 12, 3);
    // Pasek między piętrami
    ctx.fillStyle = "rgba(255,250,236,0.42)";
    ctx.fillRect(x + 2, base - 57, h.w - 4, 3);
  } else {
    ctx.fillStyle = "rgba(255,250,236,0.36)";
    ctx.fillRect(x + 2, base - 55, h.w - 4, 2.5);
  }

  // --- Okna i drzwi ---
  const marginX = h.type === "dom" ? 27 : 26;
  const centers = [];
  if (h.cols > 1) {
    const step = (h.w - marginX * 2) / (h.cols - 1);
    for (let c = 0; c < h.cols; c++) centers.push(x + marginX + c * step);
  } else {
    centers.push(x + h.w / 2);
  }

  const rows = h.floors - 1;
  const upperTop = top + 12;
  const upperBottom = base - 57;
  const rowH = (upperBottom - upperTop) / rows;
  const ww = 21;
  const wh = h.type === "dom" ? 25 : 27;

  for (let row = 0; row < rows; row++) {
    const cy = upperTop + rowH * (row + 0.5);
    for (let c = 0; c < h.cols; c++) {
      drawMidWindow(centers[c], cy, ww, wh);
      if (h.type === "blok") {
        drawBalcony(centers[c], cy, wh);
      } else if ((h.seed + row * 3 + c * 2) % 3 !== 0) {
        drawFlowerBox(centers[c], cy + wh / 2 + 3, h.seed + row + c);
      }
    }
  }

  // Parter
  const doorCx = centers[h.doorCol];
  for (let c = 0; c < h.cols; c++) {
    if (c === h.doorCol) continue;
    const cx = centers[c];
    const cy = base - 30;
    drawMidWindow(cx, cy, 22, 29);
    if (h.awning && c === (h.doorCol === 0 ? 1 : h.cols - 2)) {
      drawAwning(cx, cy - 14.5 - 12, 35, "#e6534e", "#fff7e6");
    } else if ((h.seed + c) % 3 !== 2) {
      drawFlowerBox(cx, cy + 14.5 + 3, h.seed + c + 4);
    }
  }

  // Drzwi z ozdobnym łukiem
  const doorW = 24;
  const doorH = 40;
  archPath(doorCx, base - 1, doorW + 6, doorH + 6);
  ctx.fillStyle = trim;
  ctx.fill();
  ctx.strokeStyle = HOUSE_OUTLINE;
  ctx.lineWidth = 2;
  ctx.stroke();

  archPath(doorCx, base - 1, doorW, doorH);
  ctx.fillStyle = h.doorColor;
  ctx.fill();
  ctx.strokeStyle = HOUSE_OUTLINE;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  archPath(doorCx, base - 16, doorW - 10, doorH - 22);
  ctx.fillStyle = "#8fd5f5";
  ctx.fill();
  ctx.strokeStyle = HOUSE_OUTLINE;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.3)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(doorCx - 6, base - 22);
  ctx.lineTo(doorCx - 6, base - 30);
  ctx.stroke();

  ellipsePath(doorCx + 6.5, base - 14, 2.5, 2.5);
  ctx.fillStyle = "#ffd45c";
  ctx.fill();
  ctx.strokeStyle = HOUSE_OUTLINE;
  ctx.lineWidth = 1.3;
  ctx.stroke();
}

// ---------------------------------------------------------------------------
// Drzewa i krzewy
// ---------------------------------------------------------------------------

function drawTree(t, x, base) {
  const s = t.size;
  const cy = base - t.trunkH - 22 * s;
  const outline = t.tone === 0 ? "#235c47" : "#285a3f";
  const leaf = t.tone === 0 ? "#43aa62" : "#4fb56a";

  // Pień
  ctx.beginPath();
  ctx.moveTo(x - 8 * s, base);
  ctx.quadraticCurveTo(x - 5 * s, base - t.trunkH * 0.5, x - 4.5 * s, base - t.trunkH - 8 * s);
  ctx.lineTo(x + 4.5 * s, base - t.trunkH - 8 * s);
  ctx.quadraticCurveTo(x + 5 * s, base - t.trunkH * 0.5, x + 8 * s, base);
  ctx.closePath();
  ctx.fillStyle = "#8b5a3c";
  ctx.fill();
  ctx.strokeStyle = "#4d3125";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,220,170,0.25)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x - 2 * s, base - 6);
  ctx.lineTo(x - 2.5 * s, base - t.trunkH + 4);
  ctx.stroke();

  // Gałąź
  ctx.strokeStyle = "#4d3125";
  ctx.lineWidth = 5.5 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 1 * s, base - t.trunkH + 6);
  ctx.lineTo(x - 13 * s, base - t.trunkH - 12 * s);
  ctx.stroke();

  // Korona: najpierw kontur całej grupy, potem wypełnienia
  for (const c of t.clusters) {
    ellipsePath(x + c.dx * s, cy + c.dy * s, c.r * s + 3.4, c.r * s + 3.4);
    ctx.fillStyle = outline;
    ctx.fill();
  }
  for (const c of t.clusters) {
    ellipsePath(x + c.dx * s, cy + c.dy * s, c.r * s, c.r * s);
    ctx.fillStyle = leaf;
    ctx.fill();
  }
  for (const c of t.clusters) {
    ellipsePath(x + c.dx * s - 3.5 * s, cy + c.dy * s - 4 * s, c.r * s * 0.66, c.r * s * 0.6);
    ctx.fillStyle = mixColor(leaf, "#c8f28a", 0.28);
    ctx.fill();
  }
  for (const c of t.clusters.slice(0, 4)) {
    ellipsePath(x + c.dx * s - 7 * s, cy + c.dy * s - 8 * s, c.r * s * 0.28, c.r * s * 0.24);
    ctx.fillStyle = "rgba(204,244,148,0.5)";
    ctx.fill();
  }

  // Owoce
  for (const f of t.fruits) {
    ellipsePath(x + f.dx * s, cy + f.dy * s, f.r, f.r);
    ctx.fillStyle = "#ef5b4f";
    ctx.fill();
    ctx.strokeStyle = "rgba(105,32,34,0.75)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
}

function drawBushShape(b, x, base) {
  const s = b.size;
  const outline = b.tone === 0 ? "#286045" : "#2c5c3f";
  const leaf = b.tone === 0 ? "#4aad64" : "#58b86e";
  const cy = base - 12 * s;
  for (const c of b.clusters) {
    ellipsePath(x + c.dx * s, cy + c.dy * s, c.r * s + 3, c.r * s + 3);
    ctx.fillStyle = outline;
    ctx.fill();
  }
  for (const c of b.clusters) {
    ellipsePath(x + c.dx * s, cy + c.dy * s, c.r * s, c.r * s);
    ctx.fillStyle = leaf;
    ctx.fill();
  }
  for (const c of b.clusters.slice(0, 3)) {
    ellipsePath(x + c.dx * s - 3 * s, cy + c.dy * s - 4 * s, c.r * s * 0.55, c.r * s * 0.45);
    ctx.fillStyle = "rgba(170,232,126,0.38)";
    ctx.fill();
  }
  for (const bl of b.blooms) {
    const bx = x + bl.dx * s;
    const by = cy + bl.dy * s;
    ellipsePath(bx, by, 3.6 * s, 3.6 * s);
    ctx.fillStyle = bl.color;
    ctx.fill();
    ctx.strokeStyle = "rgba(90,60,45,0.5)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ellipsePath(bx, by, 1.3 * s, 1.3 * s);
    ctx.fillStyle = "#ffd45c";
    ctx.fill();
  }
}

function drawMidCity() {
  if (midCache) {
    drawCachedTile(midCache, MID_TILE, 0.4, bgBase);
    return;
  }
  const off = mod(travel * 0.4, MID_TILE);
  ctx.save();
  for (const h of MID_HOUSES) {
    for (let x = mod(h.x - off, MID_TILE) - MID_TILE; x < W + 30; x += MID_TILE) {
      if (x + h.w < -30) continue;
      drawHouse(h, x, bgBase);
    }
  }
  for (const t of MID_TREES) {
    for (let x = mod(t.x - off, MID_TILE) - MID_TILE; x < W + 60; x += MID_TILE) {
      if (x < -60) continue;
      drawTree(t, x, bgBase);
    }
  }
  for (const b of MID_BUSHES) {
    for (let x = mod(b.x - off, MID_TILE) - MID_TILE; x < W + 50; x += MID_TILE) {
      if (x < -50) continue;
      drawBushShape(b, x, bgBase);
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Ulica, krawężnik, asfalt
// ---------------------------------------------------------------------------

function paintStreetBase() {
  // Krawężnik
  ctx.fillStyle = "#f3e3c5";
  ctx.fillRect(0, bgBase, W, 8);
  ctx.fillStyle = "#fff7e5";
  ctx.fillRect(0, bgBase, W, 2);
  ctx.fillStyle = "#c8b28d";
  ctx.fillRect(0, groundY - 2, W, 2);

  // Asfalt
  const road = ctx.createLinearGradient(0, groundY, 0, H);
  road.addColorStop(0, "#768294");
  road.addColorStop(1, "#4a5567");
  ctx.fillStyle = road;
  ctx.fillRect(0, groundY, W, H - groundY);
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.fillRect(0, groundY, W, 2);

  const shadow = ctx.createLinearGradient(0, groundY, 0, groundY + 13);
  shadow.addColorStop(0, "rgba(18,25,38,0.26)");
  shadow.addColorStop(1, "rgba(18,25,38,0)");
  ctx.fillStyle = shadow;
  ctx.fillRect(0, groundY, W, 13);
}

function drawStreet() {
  if (streetCache) {
    ctx.drawImage(streetCache, 0, bgBase, W, H - bgBase);
  } else {
    paintStreetBase();
  }

  const jointGap = 72;
  const jo = mod(travel, jointGap);
  ctx.strokeStyle = "rgba(116,94,66,0.32)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let x = -jo; x < W + jointGap; x += jointGap) {
    ctx.moveTo(x, bgBase + 2);
    ctx.lineTo(x - 2, groundY - 2);
  }
  ctx.stroke();

  const depth = H - groundY;

  // Drobinki asfaltu
  for (const sp of ROAD_SPECKLES) {
    const shift = mod(sp.x - travel, ROAD_TILE);
    for (let x = shift - ROAD_TILE; x < W + 10; x += ROAD_TILE) {
      if (x + sp.rx < -5 || x - sp.rx > W + 5) continue;
      ellipsePath(x, groundY + 12 + sp.yf * (depth - 18), sp.rx, sp.ry);
      ctx.fillStyle = sp.light ? "rgba(255,255,255,0.085)" : "rgba(15,22,34,0.11)";
      ctx.fill();
    }
  }

  // Linia przerywana
  const laneGap = 118;
  const lo = mod(travel, laneGap);
  const laneY = groundY + Math.max(54, depth * 0.68);
  ctx.fillStyle = "rgba(255,232,178,0.72)";
  for (let x = -lo; x < W + laneGap; x += laneGap) {
    roundRectPath(x, laneY, 52, 7, 3.5);
    ctx.fill();
  }
}
