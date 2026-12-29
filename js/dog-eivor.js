"use strict";

// ---------------------------------------------------------------------------
// Eivor – duży czarno-biały pies z czerwonym pluszakiem w pysku
// ---------------------------------------------------------------------------

function drawPlushToy() {
  const red = "#e8424e";
  const redDark = "#bd2d3c";
  const redOutline = "#6a1d2a";
  const pink = "#ffd0c4";

  function part(x, y, rx, ry, rot, fill, outline = true, lw = 2.6) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ellipsePath(0, 0, rx, ry);
    ctx.fillStyle = fill;
    ctx.fill();
    if (outline) {
      ctx.strokeStyle = redOutline;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Dalekie łapki
  part(-3, 31, 4.8, 7.6, 0.55, redDark);
  part(3, 48, 5.8, 8.2, 0.18, redDark);
  part(17, 48, 5.8, 8.2, -0.16, red);

  // Brzuszek
  part(10, 36, 13, 12, 0, red);
  part(10.5, 38.5, 7, 6.8, 0, "#ff9a9e", false);
  ellipsePath(7.5, 35, 3, 2);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fill();

  // Bliższa łapka
  part(23, 32, 4.8, 7.6, -0.55, red);
  part(23, 35.5, 2.1, 2.6, -0.55, "#ffb3b6", false);
  part(3.5, 52.5, 2.3, 1.8, 0.2, "#ffb3b6", false);
  part(17, 52.5, 2.3, 1.8, -0.2, "#ffb3b6", false);

  // Uszy
  part(1, 8, 5.4, 5.4, 0, red);
  part(20.5, 8, 5.4, 5.4, 0, red);
  part(1.2, 8.2, 2.6, 2.6, 0, "#ffbdc0", false);
  part(20.3, 8.2, 2.6, 2.6, 0, "#ffbdc0", false);

  // Głowa
  part(11, 17, 13, 12.5, 0, red);
  ellipsePath(5.5, 11.2, 4.3, 2.6, -0.5);
  ctx.fillStyle = "rgba(255,255,255,0.28)";
  ctx.fill();

  // Pyszczek
  part(11.7, 20.8, 6.4, 5.3, 0, pink, true, 1.9);

  // Oczka i nosek
  ctx.fillStyle = "#4a1721";
  ellipsePath(5.8, 15, 1.55, 1.75);
  ctx.fill();
  ellipsePath(16.3, 15, 1.55, 1.75);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ellipsePath(6.3, 14.4, 0.55, 0.55);
  ctx.fill();
  ellipsePath(16.8, 14.4, 0.55, 0.55);
  ctx.fill();

  ellipsePath(11.7, 19.2, 2, 1.5);
  ctx.fillStyle = "#551722";
  ctx.fill();

  ctx.strokeStyle = "#8a2634";
  ctx.lineWidth = 1.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(9, 21.6);
  ctx.quadraticCurveTo(11.7, 23.6, 14.4, 21.6);
  ctx.stroke();
}

function drawEivor(o) {
  const outline = "#2b2328";
  const white = "#fffdf8";
  const whiteDim = "#d8d0c4";
  const whiteDim2 = "#cbc2b6";
  const black = "#2a262d";
  const farBlack = "#3d3741";
  const farWhite = "#d4cbc0";
  const farWhite2 = "#c7beb2";
  const phase = o.phase;
  const air = !!o.air;
  const fin = clamp(o.speedN ?? 1, 0, 1.6);
  const timeSec = o.timeSec ?? 0;
  const bob = air ? 0 : -Math.abs(Math.sin(phase)) * 4.2 * (0.6 + fin * 0.32);
  const tilt = air ? clamp(-o.vy * 0.000105, -0.12, 0.12) : Math.sin(phase * 2) * 0.014;

  ctx.save();
  ctx.translate(o.x, o.baseY - o.jumpY);
  if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  if (tilt) {
    ctx.translate(0, -56);
    ctx.rotate(tilt);
    ctx.translate(0, 56);
  }

  // --- Pozycja łap ---
  function legPose(which, hipX, hipY, back) {
    if (air) {
      const rising = o.vy > 140;
      const targets = {
        farBack: rising ? { x: hipX - 22, y: -18 } : { x: hipX - 12, y: -5 },
        nearBack: rising ? { x: hipX - 29, y: -26 } : { x: hipX - 5, y: -4 },
        farFront: rising ? { x: hipX + 22, y: -17 } : { x: hipX + 8, y: -6 },
        nearFront: rising ? { x: hipX + 31, y: -28 } : { x: hipX + 17, y: -4 },
      };
      const paw = targets[which];
      return [
        { x: hipX, y: hipY },
        { x: (hipX + paw.x) / 2 + (back ? -5 : 4), y: (hipY + paw.y) / 2 + (back ? 4 : 1) },
        { x: paw.x, y: paw.y },
      ];
    }
    const offs = { farBack: 0.72, nearBack: 0, farFront: Math.PI + 0.42, nearFront: Math.PI };
    const a = phase + offs[which];
    const swing = Math.sin(a);
    const lift = Math.max(0, Math.cos(a));
    const reach = 24 + 4 * fin;
    const liftAmt = 17 + 5 * fin;
    const paw = { x: hipX + swing * reach + (back ? -3 : 6), y: -4 - lift * liftAmt };
    return [
      { x: hipX, y: hipY },
      { x: (hipX + paw.x) / 2 + (back ? -3 : 3) - lift * 2.5, y: (hipY + paw.y) / 2 + (back ? 5 : 2) - lift * 2 },
      paw,
    ];
  }

  const legCfg = {
    farBack: { widths: [15.5, 11], colors: [farBlack, farWhite], paw: farWhite, ps: 1.0 },
    nearBack: { widths: [17, 11.8], colors: [black, white], paw: white, ps: 1.05 },
    farFront: { widths: [14, 10.4], colors: [farWhite2, farWhite], paw: farWhite, ps: 0.96 },
    nearFront: { widths: [15, 11.2], colors: [white, white], paw: white, ps: 1.0 },
  };

  function drawLeg(which, hipX, hipY, back) {
    const cfg = legCfg[which];
    const pts = legPose(which, hipX, hipY, back);
    drawAnimalLimb(pts, cfg.widths, cfg.colors, outline, 3.1);
    const slope = clamp((pts[2].x - pts[1].x) * 0.02, -0.38, 0.38);
    drawAnimalPaw(pts[2].x, pts[2].y, cfg.paw, outline, cfg.ps, slope);
  }

  // --- Ogon ---
  const tailSwing = Math.sin(phase * 1.1 + 0.3);
  const tailBase = { x: -40, y: -61 + bob };
  const tailTip = {
    x: -80 + tailSwing * 7 + (air ? 5 : 0),
    y: -86 + bob + Math.sin(phase * 2 + 0.5) * 5 - (air ? 5 : 0),
  };
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = outline;
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(tailBase.x, tailBase.y);
  ctx.quadraticCurveTo(-60, -71 + bob, tailTip.x, tailTip.y);
  ctx.stroke();
  ctx.strokeStyle = black;
  ctx.lineWidth = 15.5;
  ctx.beginPath();
  ctx.moveTo(tailBase.x, tailBase.y);
  ctx.quadraticCurveTo(-60, -71 + bob, tailTip.x, tailTip.y);
  ctx.stroke();
  ellipsePath(tailTip.x, tailTip.y, 10.2, 10.2);
  ctx.fillStyle = outline;
  ctx.fill();
  ellipsePath(tailTip.x, tailTip.y, 7.4, 7.4);
  ctx.fillStyle = white;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-52, -66 + bob);
  ctx.quadraticCurveTo(-61, -72 + bob, -71 + tailSwing * 5, -80 + bob);
  ctx.stroke();

  // --- Dalekie łapy ---
  drawLeg("farBack", -25, -41 + bob, true);
  drawLeg("farFront", 23, -41 + bob, false);

  // --- Bliższe łapy tylne (przed tułowiem, żeby były widoczne) ---
  // (najpierw tułów, potem przednie i tylne bliższe)

  // --- Szyja (przed tułowiem, żeby biała pierś łączyła się z korpusem) ---
  const headBob = Math.sin(phase * 2 + 0.6) * 2.2 + (air ? -1.5 : 0);
  const hx = 47;
  const hy = -94 + bob + headBob;
  const neckPts = [
    { x: 31, y: -63 + bob },
    { x: 39, y: -80 + bob + headBob * 0.5 },
    { x: hx, y: hy },
  ];
  drawAnimalLimb(neckPts, [24, 21], [white, white], outline, 3.1);

  // --- Tułów ---
  function traceBody() {
    ctx.beginPath();
    ctx.moveTo(-43, -59 + bob);
    ctx.bezierCurveTo(-34, -75 + bob, -6, -78 + bob, 22, -74 + bob);
    ctx.bezierCurveTo(38, -71 + bob, 49, -59 + bob, 46, -45 + bob);
    ctx.bezierCurveTo(43, -31 + bob, 25, -26 + bob, 4, -28 + bob);
    ctx.bezierCurveTo(-18, -29 + bob, -37, -36 + bob, -44, -46 + bob);
    ctx.bezierCurveTo(-48, -51 + bob, -47, -56 + bob, -43, -59 + bob);
    ctx.closePath();
  }

  traceBody();
  ctx.fillStyle = white;
  ctx.fill();

  ctx.save();
  traceBody();
  ctx.clip();

  // Łatka na grzbiecie
  ctx.fillStyle = black;
  ctx.beginPath();
  ctx.moveTo(-56, -86 + bob);
  ctx.bezierCurveTo(-36, -78 + bob, -14, -73 + bob, 10, -74 + bob);
  ctx.bezierCurveTo(28, -75 + bob, 40, -68 + bob, 50, -59 + bob);
  ctx.bezierCurveTo(43, -50 + bob, 26, -52 + bob, 13, -47 + bob);
  ctx.bezierCurveTo(-2, -41 + bob, -22, -43 + bob, -36, -48 + bob);
  ctx.bezierCurveTo(-46, -50 + bob, -53, -58 + bob, -56, -86 + bob);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.13)";
  ctx.lineWidth = 3.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-34, -66 + bob);
  ctx.bezierCurveTo(-18, -68 + bob, -4, -67 + bob, 8, -64 + bob);
  ctx.stroke();

  const belly = ctx.createLinearGradient(0, -47 + bob, 0, -25 + bob);
  belly.addColorStop(0, "rgba(100,92,108,0)");
  belly.addColorStop(1, "rgba(100,92,108,0.2)");
  ctx.fillStyle = belly;
  ctx.fillRect(-58, -48 + bob, 118, 26);
  ctx.restore();

  traceBody();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 3.2;
  ctx.stroke();

  // Kępka futra na piersi
  ctx.beginPath();
  ctx.moveTo(20, -31 + bob);
  ctx.quadraticCurveTo(25, -22 + bob, 30, -29 + bob);
  ctx.quadraticCurveTo(34, -21 + bob, 39, -33 + bob);
  ctx.closePath();
  ctx.fillStyle = white;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.stroke();

  // --- Bliższe łapy ---
  drawLeg("nearBack", -28, -42 + bob, true);
  drawLeg("nearFront", 26, -41 + bob, false);

  // --- Głowa ---
  ctx.save();
  ctx.translate(hx, hy);

  const floppy = air ? -0.3 - clamp(o.vy * 0.0002, -0.14, 0.16) : Math.sin(phase * 2 + 0.4) * 0.2 - 0.14;

  function drawEar(far) {
    ctx.save();
    ctx.translate(far ? 5 : -9, far ? -17 : -18);
    ctx.rotate(floppy + (far ? 0.28 : 0));
    ctx.beginPath();
    ctx.moveTo(4, -4);
    ctx.bezierCurveTo(-2, -14, -24, -10, -27, 8);
    ctx.bezierCurveTo(-24, 17, -7, 13, 2, 4);
    ctx.closePath();
    ctx.fillStyle = far ? "#221f25" : black;
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.8;
    ctx.stroke();
    if (!far) {
      ctx.strokeStyle = "rgba(255,255,255,0.11)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-10, -5);
      ctx.quadraticCurveTo(-17, -2, -18, 6);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawEar(true);

  ellipsePath(0, 0, 26.5, 24.5, -0.06);
  ctx.fillStyle = black;
  ctx.fill();

  // Biała maska
  ctx.save();
  ellipsePath(0, 0, 26.5, 24.5, -0.06);
  ctx.clip();
  ctx.fillStyle = white;
  ctx.beginPath();
  ctx.moveTo(-5, -29);
  ctx.bezierCurveTo(-2, -20, 1, -10, 3, -1);
  ctx.bezierCurveTo(7, 7, 5, 18, 8, 29);
  ctx.lineTo(31, 29);
  ctx.lineTo(31, 8);
  ctx.bezierCurveTo(24, -3, 11, -16, -5, -29);
  ctx.closePath();
  ctx.fill();

  // Delikatny cień pod pyszczkiem
  const cheek = ctx.createLinearGradient(0, 8, 0, 26);
  cheek.addColorStop(0, "rgba(120,105,105,0)");
  cheek.addColorStop(1, "rgba(120,105,105,0.16)");
  ctx.fillStyle = cheek;
  ctx.fillRect(0, 8, 30, 20);
  ctx.restore();

  ellipsePath(0, 0, 26.5, 24.5, -0.06);
  ctx.strokeStyle = outline;
  ctx.lineWidth = 3.1;
  ctx.stroke();

  drawEar(false);

  // Pyszczek
  ellipsePath(16, 7.5, 16, 11.5, 0.03);
  ctx.fillStyle = white;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.8;
  ctx.stroke();

  // Wąsiki
  ctx.fillStyle = "rgba(55,44,50,0.45)";
  ellipsePath(17.5, 5, 1.1, 1.1);
  ctx.fill();
  ellipsePath(21.5, 8.2, 1.1, 1.1);
  ctx.fill();

  // Oko
  const blink = mod(timeSec + 0.4, 4.6) < 0.12;
  if (blink) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(4.5, -7);
    ctx.quadraticCurveTo(9.5, -4, 14.5, -7);
    ctx.stroke();
  } else {
    ellipsePath(9.3, -8, 5.9, 6.3);
    ctx.fillStyle = white;
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.3;
    ctx.stroke();
    ellipsePath(11.2, -7.8, 3.4, 3.8);
    ctx.fillStyle = "#1f1a20";
    ctx.fill();
    ellipsePath(12.4, -9.2, 1.45, 1.45);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  }

  // Nosek
  ellipsePath(29.5, 2.2, 6.2, 4.8, -0.1);
  ctx.fillStyle = "#241e24";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 1.9;
  ctx.stroke();
  ellipsePath(27.7, 0.9, 1.6, 0.9, -0.3);
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.fill();

  // Czerwony pluszak w pysku
  const plushRot =
    -0.08 +
    Math.sin(phase * 1.5 + 0.3) * 0.13 +
    (air ? clamp(o.vy * 0.00022, -0.22, 0.15) : 0);
  ctx.save();
  ctx.translate(22.5, 11.5);
  ctx.rotate(plushRot);
  drawPlushToy();
  ctx.restore();

  // Zacisk pyska na pluszaku
  ctx.strokeStyle = outline;
  ctx.lineWidth = 3.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(19.5, 12.4);
  ctx.quadraticCurveTo(24, 16.8, 29.8, 13.2);
  ctx.stroke();

  ctx.restore(); // głowa
  ctx.restore(); // pies
}
