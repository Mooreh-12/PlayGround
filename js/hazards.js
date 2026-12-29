"use strict";

// ---------------------------------------------------------------------------
// Przeszkody i smaczki
// ---------------------------------------------------------------------------

const BIN_STYLES = [
  { light: "#74d69a", base: "#3fb376", dark: "#29855a", cap: "#2b9162", outline: "#163d31", label: "#1f6a49" },
  { light: "#75b8f4", base: "#448ad9", dark: "#2d65a8", cap: "#306fb8", outline: "#16345c", label: "#1f4c82" },
  { light: "#a3aebb", base: "#768593", dark: "#515f6d", cap: "#5d6e7d", outline: "#222d37", label: "#3c4853" },
];

function drawPuddle(o) {
  const x = o.x;
  const y = groundY + 13;
  const hw = o.w / 2;

  // Mokra obwódka i cień
  ellipsePath(x, y + 2, hw + 9, 14);
  ctx.fillStyle = "rgba(22,40,62,0.25)";
  ctx.fill();

  // Zewnętrzny kontur
  ellipsePath(x, y, hw + 2.2, 12.2);
  ctx.fillStyle = "#1b5b96";
  ctx.fill();

  // Woda
  const water = ctx.createLinearGradient(0, y - 12, 0, y + 12);
  water.addColorStop(0, "#a3ecff");
  water.addColorStop(0.42, "#58c1f3");
  water.addColorStop(1, "#2c8bd5");
  ellipsePath(x, y, hw, 10.4);
  ctx.fillStyle = water;
  ctx.fill();

  // Połysk i odbicia
  ctx.save();
  ellipsePath(x, y, hw - 0.5, 10);
  ctx.clip();

  ellipsePath(x - hw * 0.15, y - 4.2, hw * 0.42, 3.8);
  ctx.fillStyle = "rgba(255,255,255,0.38)";
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.72)";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - hw * 0.55, y + 2.5);
  ctx.quadraticCurveTo(x - hw * 0.48, y + 5.2, x - hw * 0.3, y + 5);
  ctx.moveTo(x + hw * 0.2, y - 2);
  ctx.quadraticCurveTo(x + hw * 0.34, y - 3.8, x + hw * 0.48, y - 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ellipsePath(x + hw * 0.12, y + 4.5, 3.4, 1.6);
  ctx.fill();
  ellipsePath(x - hw * 0.68, y - 1.6, 2.2, 1.2);
  ctx.fill();
  ctx.restore();

  // Delikatny kontur wody
  ellipsePath(x, y, hw, 10.4);
  ctx.strokeStyle = "#1b5b96";
  ctx.lineWidth = 2.8;
  ctx.stroke();

  // Fale na zewnątrz
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - hw - 10, y - 1);
  ctx.quadraticCurveTo(x - hw - 7, y - 5, x - hw - 2, y - 4);
  ctx.moveTo(x + hw + 10, y + 2);
  ctx.quadraticCurveTo(x + hw + 7, y + 6, x + hw + 2, y + 5);
  ctx.stroke();

  // Liść na wodzie
  ctx.save();
  ctx.translate(x + hw * 0.3, y - 2.5);
  ctx.rotate(0.34);
  ellipsePath(0, 0, 7, 3.4);
  ctx.fillStyle = "#f2a23d";
  ctx.fill();
  ctx.strokeStyle = "#7f461e";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-5, 0);
  ctx.lineTo(5, 0);
  ctx.stroke();
  ctx.restore();

  // Iskierka
  const tw = 0.65 + Math.sin(visualTime * 4 + o.seed) * 0.35;
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  starPath(x - hw * 0.35, y - 7, 5.5 * tw, 1.6 * tw, 4, visualTime * 0.5);
  ctx.fill();
}

function drawBinWheel(x, y) {
  ellipsePath(x, y, 9.5, 9.5);
  ctx.fillStyle = "#2b3037";
  ctx.fill();
  ctx.strokeStyle = "#15191e";
  ctx.lineWidth = 3;
  ctx.stroke();
  ellipsePath(x, y, 3.8, 3.8);
  ctx.fillStyle = "#9aa5b1";
  ctx.fill();
  ctx.strokeStyle = "#15191e";
  ctx.lineWidth = 1.6;
  ctx.stroke();
}

function drawBin(o) {
  const s = BIN_STYLES[o.style % BIN_STYLES.length];
  const bottom = groundY + 4;

  // Cień na asfalcie
  ellipsePath(o.x, bottom - 1, 35, 8);
  ctx.fillStyle = "rgba(14,22,32,0.28)";
  ctx.fill();

  ctx.save();
  ctx.translate(o.x, bottom);
  const wobble = o.wobble > 0 ? Math.sin(o.wobble * 24) * 0.14 * o.wobble : Math.sin(visualTime * 3.4 + o.seed) * 0.008;
  ctx.rotate(wobble);

  // Koła
  drawBinWheel(-16.5, -7.5);
  drawBinWheel(16.5, -7.5);

  // Korpus (zwęża się ku dołowi)
  const body = ctx.createLinearGradient(-28, 0, 28, 0);
  body.addColorStop(0, s.light);
  body.addColorStop(0.45, s.base);
  body.addColorStop(1, s.dark);
  ctx.beginPath();
  ctx.moveTo(-27, -67);
  ctx.lineTo(27, -67);
  ctx.quadraticCurveTo(30, -65, 28.5, -60);
  ctx.lineTo(23.5, -12);
  ctx.quadraticCurveTo(23, -8, 19, -8);
  ctx.lineTo(-19, -8);
  ctx.quadraticCurveTo(-23, -8, -23.5, -12);
  ctx.lineTo(-28.5, -60);
  ctx.quadraticCurveTo(-30, -65, -27, -67);
  ctx.closePath();
  ctx.fillStyle = body;
  ctx.fill();
  ctx.strokeStyle = s.outline;
  ctx.lineWidth = 3.2;
  ctx.lineJoin = "round";
  ctx.stroke();

  // Przetłoczenia
  ctx.strokeStyle = "rgba(10,28,28,0.2)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (const rx of [-12, 0, 12]) {
    ctx.moveTo(rx, -60);
    ctx.quadraticCurveTo(rx * 0.92, -36, rx * 0.82, -14);
  }
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(-22, -58);
  ctx.lineTo(-18.5, -17);
  ctx.stroke();

  // Naklejka z łapką
  ellipsePath(1, -38, 11.5, 11.5);
  ctx.fillStyle = "#fff8e8";
  ctx.fill();
  ctx.strokeStyle = s.outline;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = s.label;
  ellipsePath(1, -35.2, 4, 3.3);
  ctx.fill();
  const toes = [
    [-4, -40.2],
    [-1.2, -42.2],
    [3.2, -42.2],
    [6, -40.2],
  ];
  for (const [tx, ty] of toes) {
    ellipsePath(1 + tx, ty, 1.55, 1.9);
    ctx.fill();
  }

  // Work z odpadami wystający spod wieka
  ellipsePath(15, -74, 12, 10);
  ctx.fillStyle = "#f4f1e8";
  ctx.fill();
  ctx.strokeStyle = "#3a444e";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#f4f1e8";
  ctx.beginPath();
  ctx.moveTo(9, -82);
  ctx.lineTo(7, -91);
  ctx.lineTo(14, -85);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(18, -84);
  ctx.lineTo(22, -92);
  ctx.lineTo(24, -83);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ellipsePath(11, -78, 4, 2.5, -0.4);
  ctx.fill();

  // Rant
  roundRectPath(-30, -73, 60, 10, 4);
  ctx.fillStyle = s.base;
  ctx.fill();
  ctx.strokeStyle = s.outline;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.26)";
  ctx.fillRect(-24, -70.5, 30, 2.2);

  // Wieko (uchylone, zaczepione z prawej)
  ctx.save();
  ctx.translate(28, -74);
  ctx.rotate(-0.09 + (o.wobble > 0 ? Math.sin(o.wobble * 18) * 0.05 * o.wobble : 0));
  roundRectPath(-61, -9, 61, 13, 5);
  ctx.fillStyle = s.light;
  ctx.fill();
  ctx.strokeStyle = s.outline;
  ctx.lineWidth = 3.2;
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.fillRect(-54, -6.5, 38, 2.6);
  roundRectPath(-43, -16, 24, 7, 3.2);
  ctx.fillStyle = s.cap;
  ctx.fill();
  ctx.strokeStyle = s.outline;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function fillBonePart(expand, fill) {
  ctx.fillStyle = fill;
  const halfW = 16 + expand * 0.7;
  const halfH = 7 + expand;
  roundRectPath(-halfW, -halfH, halfW * 2, halfH * 2, halfH);
  ctx.fill();
  const cx = 13;
  const cy = 5.8;
  const r = 6.8 + expand;
  const ox = 13 + expand * 0.3;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      ellipsePath(sx * ox, sy * cy, r, r);
      ctx.fill();
    }
  }
}

function drawTreat(t, timeSec) {
  const bobY = Math.abs(Math.sin(timeSec * 2.6 + t.phase)) * 2.2;
  const cy = groundY - t.height - 3 - bobY;

  // Cień
  ellipsePath(t.x, groundY + 5, 17 - bobY * 1.4, 4.2);
  ctx.fillStyle = "rgba(14,22,32,0.22)";
  ctx.fill();

  ctx.save();
  ctx.translate(t.x, cy);
  ctx.rotate(t.rot + Math.sin(timeSec * 2.1 + t.phase) * 0.07);

  // Kontur i ciastko
  fillBonePart(2.7, "#6a3b19");
  fillBonePart(0, "#f6b543");

  // Wypukłości i lukier
  ctx.fillStyle = "rgba(255,230,150,0.78)";
  roundRectPath(-9, -4.6, 18, 3.2, 1.6);
  ctx.fill();
  ctx.fillStyle = "#ffe08c";
  ellipsePath(-14, -7, 3, 2.2, -0.4);
  ctx.fill();
  ellipsePath(14, -7, 3, 2.2, 0.4);
  ctx.fill();
  ctx.fillStyle = "#b8742a";
  for (const [dx, dy] of [[-13, 7.5], [0, 0], [13, 7.5]]) {
    ellipsePath(dx, dy, 1.25, 1.25);
    ctx.fill();
  }
  ctx.restore();

  // Iskierka
  const tw = 0.7 + Math.sin(timeSec * 5 + t.phase * 2) * 0.3;
  ctx.fillStyle = "rgba(255,247,200,0.95)";
  starPath(t.x + 17, cy - 15, 6.5 * tw, 1.8 * tw, 4, timeSec * 0.8 + t.phase);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  starPath(t.x - 19, cy - 10, 3.8 * tw, 1.1 * tw, 4, -timeSec * 0.6 + t.phase);
  ctx.fill();
}

// ---------------------------------------------------------------------------
// Pobudzenie po przyspieszeniu
// ---------------------------------------------------------------------------

function drawSpeedLines(strength) {
  if (strength <= 0.01) return;
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 14; i++) {
    const lane = (i * 0.371 + 0.07) % 1;
    const y = 26 + lane * (groundY - 70);
    const len = 70 + (i % 4) * 34;
    const speed = 1700 + (i % 5) * 260;
    const x = W + 80 - mod(visualTime * speed + i * 197, W + len + 180);
    const alpha = strength * (0.16 + (i % 3) * 0.055);
    ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
    ctx.lineWidth = 3 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }
  ctx.restore();
}
