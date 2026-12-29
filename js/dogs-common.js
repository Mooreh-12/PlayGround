"use strict";

// ---------------------------------------------------------------------------
// Wspólne części czworonogów: łapy i kończyny
// ---------------------------------------------------------------------------

function drawAnimalLimb(points, widths, colors, outline, outlineW = 3) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Kontur całej kończyny
  ctx.strokeStyle = outline;
  for (let i = 0; i < points.length - 1; i++) {
    ctx.lineWidth = widths[i] + outlineW * 2;
    ctx.beginPath();
    ctx.moveTo(points[i].x, points[i].y);
    ctx.lineTo(points[i + 1].x, points[i + 1].y);
    ctx.stroke();
  }

  // Kolorowe segmenty
  for (let i = 0; i < points.length - 1; i++) {
    ctx.strokeStyle = colors[i];
    ctx.lineWidth = widths[i];
    ctx.beginPath();
    ctx.moveTo(points[i].x, points[i].y);
    ctx.lineTo(points[i + 1].x, points[i + 1].y);
    ctx.stroke();
  }

  // Gładkie zgięcia
  for (let i = 1; i < points.length - 1; i++) {
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.arc(points[i].x, points[i].y, widths[i] / 2, 0, TAU);
    ctx.fill();
  }

  ctx.restore();
}

function drawAnimalPaw(x, y, fill, outline, scale = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  ellipsePath(0, 0, 10.2 * scale, 6.4 * scale);
  ctx.fillStyle = outline;
  ctx.fill();

  ellipsePath(0, -0.4 * scale, 8.5 * scale, 4.8 * scale);
  ctx.fillStyle = fill;
  ctx.fill();

  ctx.strokeStyle = "rgba(45,35,40,0.32)";
  ctx.lineWidth = 1.5 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(2.8 * scale, -3.2 * scale);
  ctx.quadraticCurveTo(4.2 * scale, 0, 2.8 * scale, 3.2 * scale);
  ctx.stroke();

  // Mały pazurek
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 1.2 * scale;
  ctx.beginPath();
  ctx.moveTo(7.3 * scale, 0.6 * scale);
  ctx.lineTo(8.9 * scale, 0.9 * scale);
  ctx.stroke();

  ctx.restore();
}
