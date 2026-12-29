"use strict";

// ---------------------------------------------------------------------------
// Bliska dekoracja ulicy: latarnie, płotki, hydrant, krzewy
// ---------------------------------------------------------------------------

function drawLamp(x, base) {
  const outline = "#1b2f3b";
  const metal = "#2d4a5c";

  ellipsePath(x, base + 1, 19, 5);
  ctx.fillStyle = "rgba(18,28,40,0.22)";
  ctx.fill();

  // Podstawa
  roundRectPath(x - 11, base - 16, 22, 16, 4);
  ctx.fillStyle = "#35576b";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Słup
  roundRectPath(x - 3.6, base - 160, 7.2, 146, 3.6);
  ctx.fillStyle = metal;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.fillRect(x - 1.6, base - 150, 2, 112);

  // Ozdobne pierścienie
  ctx.fillStyle = "#e8b85a";
  for (const ry of [base - 24, base - 128]) {
    roundRectPath(x - 5.5, ry, 11, 5.5, 2.5);
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  // Wygięte ramię
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, base - 158);
  ctx.bezierCurveTo(x, base - 181, x + 22, base - 186, x + 33, base - 166);
  ctx.strokeStyle = outline;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.strokeStyle = metal;
  ctx.lineWidth = 4;
  ctx.stroke();

  // Poświata
  const glow = ctx.createRadialGradient(x + 32, base - 143, 4, x + 32, base - 143, 46);
  glow.addColorStop(0, "rgba(255,226,122,0.5)");
  glow.addColorStop(1, "rgba(255,226,122,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x + 32, base - 143, 46, 0, TAU);
  ctx.fill();

  // Uchwyt latarni
  ctx.strokeStyle = outline;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 33, base - 166);
  ctx.lineTo(x + 33, base - 158);
  ctx.stroke();

  // Daszek
  roundRectPath(x + 21, base - 162, 24, 7, 3);
  ctx.fillStyle = metal;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Świecąca szyba
  ctx.beginPath();
  ctx.moveTo(x + 24, base - 155);
  ctx.lineTo(x + 42, base - 155);
  ctx.lineTo(x + 46, base - 131);
  ctx.lineTo(x + 20, base - 131);
  ctx.closePath();
  const glass = ctx.createLinearGradient(0, base - 155, 0, base - 131);
  glass.addColorStop(0, "#fff3ae");
  glass.addColorStop(1, "#ffd45c");
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.strokeStyle = "rgba(120,85,30,0.4)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 33, base - 155);
  ctx.lineTo(x + 33, base - 131);
  ctx.moveTo(x + 22.5, base - 143);
  ctx.lineTo(x + 43.5, base - 143);
  ctx.stroke();

  // Dolna ramka i szpic
  roundRectPath(x + 17, base - 132, 32, 6, 3);
  ctx.fillStyle = metal;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ellipsePath(x + 33, base - 123, 4, 4);
  ctx.fillStyle = "#e8b85a";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 1.8;
  ctx.stroke();
}

function drawFence(x, base, width) {
  const outline = "#7a6049";
  const n = Math.floor((width - 10) / 21);
  const gap = (width - 14) / Math.max(1, n - 1);

  // Poziome listwy
  ctx.fillStyle = "#dcc3a0";
  for (const ry of [base - 15, base - 31]) {
    roundRectPath(x, ry, width, 5.5, 2);
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  // Sztachety
  for (let i = 0; i < n; i++) {
    const px = x + 7 + i * gap;
    const h = 42 + (i % 2) * 4;
    roundRectPath(px - 6, base - h, 12, h, 5);
    ctx.fillStyle = i % 2 === 0 ? "#f8ead2" : "#f1e0c4";
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.strokeStyle = "rgba(140,105,72,0.25)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px - 1.5, base - h + 9);
    ctx.lineTo(px - 1.5, base - 8);
    ctx.stroke();
  }

  // Słupki
  for (const px of [x, x + width]) {
    roundRectPath(px - 6.5, base - 49, 13, 49, 3.5);
    ctx.fillStyle = "#eedcc0";
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    roundRectPath(px - 8, base - 53, 16, 6, 3);
    ctx.fillStyle = "#e2c9a4";
    ctx.fill();
    ctx.stroke();
  }
}

function drawHydrant(x, base) {
  const outline = "#591f24";
  ellipsePath(x, base + 1, 16, 4.5);
  ctx.fillStyle = "rgba(18,28,40,0.22)";
  ctx.fill();

  // Boczne wylewy
  ctx.fillStyle = "#d84246";
  roundRectPath(x - 15, base - 27, 8, 10, 3);
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2;
  ctx.stroke();
  roundRectPath(x + 7, base - 27, 8, 10, 3);
  ctx.fill();
  ctx.stroke();

  // Korpus
  roundRectPath(x - 8.5, base - 39, 17, 35, 5);
  ctx.fillStyle = "#e64c50";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fillRect(x - 5, base - 35, 2.6, 24);

  // Kopuła
  ellipsePath(x, base - 39, 10.5, 9);
  ctx.fillStyle = "#f05a5e";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Zawór
  roundRectPath(x - 5, base - 54, 10, 8, 2.5);
  ctx.fillStyle = "#f4b23f";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#f4b23f";
  roundRectPath(x - 10, base - 52, 20, 4, 2);
  ctx.fill();
  ctx.stroke();

  // Plakietka
  ellipsePath(x, base - 21, 4.6, 4.6);
  ctx.fillStyle = "#ffd45c";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Podstawa
  roundRectPath(x - 11, base - 6, 22, 6, 2.5);
  ctx.fillStyle = "#cf3f43";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawNearDecor() {
  if (nearCache) {
    drawCachedTile(nearCache, NEAR_TILE, 0.56, groundY - 1);
    return;
  }
  const off = mod(travel * 0.56, NEAR_TILE);
  const base = groundY - 1;
  ctx.save();
  for (const item of NEAR_ITEMS) {
    for (let x = mod(item.x - off, NEAR_TILE) - NEAR_TILE; x < W + 90; x += NEAR_TILE) {
      if (x < -90) continue;
      if (item.type === "lamp") {
        drawLamp(x, base);
      } else if (item.type === "fence") {
        drawFence(x, base, item.w);
      } else if (item.type === "hydrant") {
        drawHydrant(x, base);
      } else if (item.type === "bush") {
        drawBushShape(item.data, x, base);
      }
    }
  }
  ctx.restore();
}
