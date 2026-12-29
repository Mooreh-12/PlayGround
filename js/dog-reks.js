"use strict";

// ---------------------------------------------------------------------------
// Reks – mały czarno-podpalany pies, który biegnie za Eivorem
// ---------------------------------------------------------------------------

function drawReks(o) {
  const outline = "#211b20";
  const black = "#2a252d";
  const farBlack = "#1b181e";
  const tan = "#cf8847";
  const tanLight = "#e6a65f";
  const tanDark = "#9c6338";
  const phase = o.phase;
  const air = !!o.air;
  const fin = clamp(o.speedN ?? 1, 0, 1.6);
  const bob = air ? 0 : -Math.abs(Math.sin(phase)) * 3.2 * (0.6 + fin * 0.35);
  const tilt = air ? clamp(-o.vy * 0.00014, -0.14, 0.14) : Math.sin(phase * 2) * 0.02;

  ctx.save();
  ctx.translate(o.x, o.baseY - o.jumpY);
  if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  ctx.scale(0.95, 0.95);
  if (tilt) {
    ctx.translate(0, -32);
    ctx.rotate(tilt);
    ctx.translate(0, 32);
  }

  function legPose(which, hipX, hipY, back) {
    if (air) {
      const rising = o.vy > 110;
      const targets = {
        farBack: rising ? { x: hipX - 12, y: -13 } : { x: hipX - 7, y: -4 },
        nearBack: rising ? { x: hipX - 17, y: -20 } : { x: hipX - 3, y: -3 },
        farFront: rising ? { x: hipX + 13, y: -12 } : { x: hipX + 6, y: -4 },
        nearFront: rising ? { x: hipX + 18, y: -20 } : { x: hipX + 11, y: -3 },
      };
      const paw = targets[which];
      return [
        { x: hipX, y: hipY },
        { x: (hipX + paw.x) / 2 + (back ? -4 : 3), y: (hipY + paw.y) / 2 + (back ? 3 : 1) },
        { x: paw.x, y: paw.y },
      ];
    }
    const offs = { farBack: 0.85, nearBack: 0, farFront: Math.PI + 0.5, nearFront: Math.PI };
    const a = phase + offs[which];
    const swing = Math.sin(a);
    const lift = Math.max(0, Math.cos(a));
    const reach = 15 + 2.2 * fin;
    const liftAmt = 12 + 3.2 * fin;
    const paw = { x: hipX + swing * reach + (back ? -2 : 4), y: -3.2 - lift * liftAmt };
    return [
      { x: hipX, y: hipY },
      { x: (hipX + paw.x) / 2 + (back ? -2.5 : 2), y: (hipY + paw.y) / 2 + (back ? 3.5 : 1.5) - lift * 1.5 },
      paw,
    ];
  }

  const legCfg = {
    farBack: { widths: [8.2, 5.8], colors: [farBlack, "#946239"], paw: "#946239", ps: 0.64 },
    nearBack: { widths: [9, 6.2], colors: [black, tan], paw: tan, ps: 0.68 },
    farFront: { widths: [7.4, 5.6], colors: [farBlack, "#946239"], paw: "#946239", ps: 0.62 },
    nearFront: { widths: [8.2, 6], colors: [black, tan], paw: tan, ps: 0.66 },
  };

  function drawLeg(which, hipX, hipY, back) {
    const cfg = legCfg[which];
    const pts = legPose(which, hipX, hipY, back);
    drawAnimalLimb(pts, cfg.widths, cfg.colors, outline, 2.8);
    const slope = clamp((pts[2].x - pts[1].x) * 0.035, -0.42, 0.42);
    drawAnimalPaw(pts[2].x, pts[2].y, cfg.paw, outline, cfg.ps, slope);
  }

  // --- Ogon ---
  const tailBase = { x: -20, y: -35 + bob };
  const tailTip = {
    x: -35 + Math.sin(phase * 1.7) * 5.5 - (air ? 3 : 0),
    y: -57 + bob + Math.sin(phase * 2.4 + 0.4) * 4.5 - (air ? 4 : 0),
  };
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = outline;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(tailBase.x, tailBase.y);
  ctx.quadraticCurveTo(-31, -43 + bob, tailTip.x, tailTip.y);
  ctx.stroke();
  ctx.strokeStyle = black;
  ctx.lineWidth = 6.2;
  ctx.beginPath();
  ctx.moveTo(tailBase.x, tailBase.y);
  ctx.quadraticCurveTo(-31, -43 + bob, tailTip.x, tailTip.y);
  ctx.stroke();
  ellipsePath(tailTip.x, tailTip.y, 5.6, 5.6);
  ctx.fillStyle = outline;
  ctx.fill();
  ellipsePath(tailTip.x, tailTip.y, 3.8, 3.8);
  ctx.fillStyle = tan;
  ctx.fill();

  // --- Dalekie łapy ---
  drawLeg("farBack", -11.5, -28 + bob, true);
  drawLeg("farFront", 12, -28 + bob, false);

  // --- Tułów ---
  ellipsePath(0, -34 + bob, 23, 14.5, -0.04);
  ctx.fillStyle = black;
  ctx.fill();
  ctx.save();
  ellipsePath(0, -34 + bob, 23, 14.5, -0.04);
  ctx.clip();
  ellipsePath(15.5, -31 + bob, 9.5, 9, 0.1);
  ctx.fillStyle = tan;
  ctx.fill();
  ellipsePath(12.5, -30 + bob, 5, 5.5, 0.1);
  ctx.fillStyle = tanLight;
  ctx.fill();
  ctx.restore();

  ellipsePath(0, -34 + bob, 23, 14.5, -0.04);
  ctx.strokeStyle = outline;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.13)";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-14, -43.5 + bob);
  ctx.quadraticCurveTo(-4, -46 + bob, 6, -44.5 + bob);
  ctx.stroke();

  // --- Bliższe łapy ---
  drawLeg("nearBack", -13, -28 + bob, true);
  drawLeg("nearFront", 13, -28 + bob, false);

  // --- Głowa ---
  const hb = Math.sin(phase * 2 + 0.9) * 1.8 + (air ? -1 : 0);
  ctx.save();
  ctx.translate(25, -48 + bob + hb);

  // Dalekie ucho
  ctx.save();
  ctx.translate(-1, -9);
  ctx.rotate(-0.06 + Math.sin(phase * 2) * 0.06);
  ctx.beginPath();
  ctx.moveTo(-4, 2);
  ctx.lineTo(-7, -17);
  ctx.lineTo(7, -2);
  ctx.closePath();
  ctx.fillStyle = farBlack;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.4;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();

  // Głowa
  ellipsePath(0, 0, 14, 13.2);
  ctx.fillStyle = black;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.9;
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -8);
  ctx.quadraticCurveTo(-2, -11.5, 3, -11);
  ctx.stroke();

  // Bliższe ucho
  ctx.beginPath();
  ctx.moveTo(2, -8);
  ctx.lineTo(5.5, -27.5);
  ctx.lineTo(15.5, -9.5);
  ctx.closePath();
  ctx.fillStyle = black;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.6;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(5.7, -10.8);
  ctx.lineTo(7, -21.5);
  ctx.lineTo(12, -11);
  ctx.closePath();
  ctx.fillStyle = "#bd7a41";
  ctx.fill();

  // Język (pod pyszczkiem)
  const wag = 0.2 + Math.sin(phase * 2.7 + 0.5) * 0.3 + (air ? (o.vy > 0 ? 0.25 : -0.25) : 0);
  ctx.save();
  ctx.translate(13, 12.5);
  ctx.rotate(wag);
  ellipsePath(0, 0, 4.2, 9.2);
  ctx.fillStyle = "#ff6f8f";
  ctx.fill();
  ctx.strokeStyle = "#99324d";
  ctx.lineWidth = 1.7;
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.42)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-1.2, 2.5);
  ctx.lineTo(-1.2, 7);
  ctx.stroke();
  ctx.restore();

  // Pyszczek
  ellipsePath(12, 6.2, 10.5, 7.8, -0.08);
  ctx.fillStyle = tan;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ellipsePath(11.5, 3.9, 7.2, 3.6, -0.08);
  ctx.fillStyle = tanLight;
  ctx.fill();

  // Pasek czoła między uszami a pyszczkiem
  ellipsePath(2.5, -9.8, 3.6, 2.2, -0.3);
  ctx.fillStyle = tan;
  ctx.fill();

  // Nosek
  ellipsePath(21.2, 2.5, 4.3, 3.5, -0.05);
  ctx.fillStyle = "#251f25";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ellipsePath(19.9, 1.4, 1.1, 0.65, -0.2);
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.fill();

  // Pyszczek – linia
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(13.5, 9.4);
  ctx.quadraticCurveTo(17, 11.4, 20, 9.2);
  ctx.stroke();

  // Oko
  ellipsePath(5, -4.4, 4.2, 4.7);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.1;
  ctx.stroke();
  ellipsePath(6.6, -4.4, 2.25, 2.75);
  ctx.fillStyle = "#1f1a20";
  ctx.fill();
  ellipsePath(7.35, -5.35, 0.95, 0.95);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.restore(); // głowa
  ctx.restore(); // pies
}
