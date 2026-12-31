/* Korona Cieni — bossowie: rysunki wektorowe */
(function () {
  const CG = (window.CG = window.CG || {});
  const art = CG.art;
  const { rgba, roundRect } = art;

  function limb(ctx, x1, y1, x2, y2, w, c1, c2) {
    ctx.strokeStyle = c1; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    if (c2) { ctx.strokeStyle = c2; ctx.lineWidth = w * 0.38; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  }
  function boneArm(ctx, x1, y1, x2, y2, w, col, dark) {
    ctx.strokeStyle = dark; ctx.lineWidth = w + 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  function gem(ctx, x, y, r, col, time) {
    art.glow(ctx, x, y, r * 4 + Math.sin(time * 3) * 2, col, 0.42, 'lighter');
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * 0.68, 0, Math.PI * 2); ctx.fill();
  }
  function aura(ctx, b, time, r = 64) {
    const c = b.def.aura || b.def.colors.glow, p2 = b.phase > 0 ? 1 : 0;
    art.glow(ctx, 0, -20, 105, c, 0.16 + 0.07 * Math.sin(time * 2.4) + p2 * 0.1, 'lighter');
    ctx.save(); ctx.strokeStyle = rgba(c, 0.38 + p2 * 0.25); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, 2, r, r * 0.48, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = rgba(c, 0.22 + p2 * 0.2); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 2, r * 0.78, r * 0.37, 0, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = time * (0.4 + p2 * 0.35) + i * Math.PI / 3, px = Math.cos(a) * r, py = 2 + Math.sin(a) * r * 0.48;
      ctx.fillStyle = rgba(c, 0.7); ctx.beginPath(); ctx.arc(px, py, 2.2 + p2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  /* ── Strażnik Kości ─────────────────────────────────────── */
  function warden(ctx, b, time) {
    const c = b.def.colors, cast = b.state === 'windup', p2 = b.phase > 0, bob = Math.sin(time * 2.2) * 1.8;
    const glow = p2 ? '#ffd67a' : c.glow;
    aura(ctx, b, time, 66);
    // cape
    const sw = Math.sin(time * 2 + 0.4) * 6;
    const cg = ctx.createLinearGradient(-52, -76, 20, -4); cg.addColorStop(0, art.shade(c.cloak, 1.15)); cg.addColorStop(1, '#0c1220');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(-22, -78 + bob); ctx.quadraticCurveTo(-66 - sw, -48, -58 - sw, -6); ctx.lineTo(-42, -14); ctx.lineTo(-32, -2); ctx.lineTo(-16, -16); ctx.lineTo(-2, -34); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(c.glow, 0.3); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-32, -74 + bob); ctx.quadraticCurveTo(-56 - sw, -44, -52 - sw, -12); ctx.stroke();
    // legs
    limb(ctx, -17, -30 + bob, -20, -4, 14, c.dark); limb(ctx, 13, -30 + bob, 16, -4, 14, c.dark);
    limb(ctx, -17, -27 + bob, -20, -8, 8, c.main); limb(ctx, 13, -27 + bob, 16, -8, 8, c.main);
    ctx.fillStyle = c.mid; art.roundRect(ctx, -30, -9, 22, 11, 4); ctx.fill(); art.roundRect(ctx, 5, -9, 23, 11, 4); ctx.fill();
    ctx.fillStyle = c.main; ctx.fillRect(-29, -10, 20, 3); ctx.fillRect(6, -10, 21, 3);
    // hips & tabard
    ctx.fillStyle = c.dark; roundRect(ctx, -24, -42 + bob, 48, 16, 5); ctx.fill();
    ctx.fillStyle = c.cloak; ctx.beginPath(); ctx.moveTo(-13, -40 + bob); ctx.lineTo(13, -40 + bob); ctx.lineTo(10, -14); ctx.lineTo(0, -22); ctx.lineTo(-10, -14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(c.glow, 0.5); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(4, -30); ctx.lineTo(0, -24); ctx.lineTo(-4, -30); ctx.closePath(); ctx.stroke();
    // ribcage under-armor
    ctx.fillStyle = c.dark; ctx.beginPath(); ctx.moveTo(-27, -80 + bob); ctx.quadraticCurveTo(0, -88 + bob, 27, -80 + bob); ctx.lineTo(20, -42 + bob); ctx.lineTo(-20, -42 + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.mid; ctx.beginPath(); ctx.moveTo(-23, -78 + bob); ctx.quadraticCurveTo(0, -86 + bob, 23, -78 + bob); ctx.lineTo(17, -50 + bob); ctx.lineTo(0, -44 + bob); ctx.lineTo(-17, -50 + bob); ctx.closePath(); ctx.fill();
    // ribs
    ctx.strokeStyle = c.main; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const yy = -73 + i * 7.5 + bob, sp = 18 - i * 2;
      ctx.beginPath(); ctx.moveTo(-sp, yy + 2); ctx.quadraticCurveTo(0, yy - 4, sp, yy + 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, yy - 4); ctx.lineTo(0, yy + 6); ctx.lineWidth = 2.4; ctx.stroke(); ctx.lineWidth = 5;
    }
    // core rune
    gem(ctx, 0, -59 + bob, 6.5, glow, time);
    ctx.strokeStyle = c.mid; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(0, -59 + bob, 13, 16, 0, 0, Math.PI * 2); ctx.stroke();
    // pauldrons
    for (const s of [-1, 1]) {
      ctx.fillStyle = c.dark; ctx.beginPath(); ctx.ellipse(s * 34, -79 + bob, 17, 13, s * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.mid; ctx.beginPath(); ctx.ellipse(s * 33, -81 + bob, 14, 10, s * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.main; ctx.beginPath(); ctx.moveTo(s * 26, -88 + bob); ctx.lineTo(s * 40, -100 + bob); ctx.lineTo(s * 44, -82 + bob); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(s * 36, -90 + bob); ctx.lineTo(s * 52, -94 + bob); ctx.lineTo(s * 44, -78 + bob); ctx.closePath(); ctx.fill();
    }
    // skull head
    ctx.fillStyle = c.main; ctx.beginPath(); ctx.ellipse(0, -99 + bob, 15, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.dark; ctx.beginPath(); ctx.ellipse(0, -93 + bob, 9, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.main; roundRect(ctx, -8, -96 + bob, 16, 12, 4); ctx.fill();
    ctx.fillStyle = '#11131c'; roundRect(ctx, -9, -103 + bob, 7, 7, 2); ctx.fill(); roundRect(ctx, 2, -103 + bob, 7, 7, 2); ctx.fill();
    art.glow(ctx, -5.5, -100 + bob, 14, glow, cast ? 0.85 : 0.55, 'lighter'); art.glow(ctx, 5.5, -100 + bob, 14, glow, cast ? 0.85 : 0.55, 'lighter');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(-5.5, -100 + bob, 2.3, 0, Math.PI * 2); ctx.arc(5.5, -100 + bob, 2.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.dark; ctx.fillRect(-3, -89 + bob, 1.5, 5); ctx.fillRect(1.5, -89 + bob, 1.5, 5);
    // horned helm crown
    ctx.strokeStyle = c.mid; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-11, -108 + bob); ctx.quadraticCurveTo(-24, -118 + bob, -27, -134 + bob); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(11, -108 + bob); ctx.quadraticCurveTo(24, -118 + bob, 27, -134 + bob); ctx.stroke();
    ctx.strokeStyle = c.main; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-11, -109 + bob); ctx.quadraticCurveTo(-23, -118 + bob, -27, -133 + bob); ctx.stroke(); ctx.beginPath(); ctx.moveTo(11, -109 + bob); ctx.quadraticCurveTo(23, -118 + bob, 27, -133 + bob); ctx.stroke();
    ctx.fillStyle = c.mid; ctx.beginPath(); ctx.moveTo(-13, -111 + bob); ctx.lineTo(-10, -121 + bob); ctx.lineTo(-3, -112 + bob); ctx.lineTo(0, -125 + bob); ctx.lineTo(3, -112 + bob); ctx.lineTo(10, -121 + bob); ctx.lineTo(13, -111 + bob); ctx.closePath(); ctx.fill();

    // shield (left)
    ctx.save(); ctx.translate(-48, -55 + bob); ctx.rotate(-0.08);
    ctx.fillStyle = c.dark; ctx.beginPath(); ctx.moveTo(-16, -30); ctx.quadraticCurveTo(0, -38, 16, -30); ctx.lineTo(15, 4); ctx.quadraticCurveTo(8, 24, 0, 30); ctx.quadraticCurveTo(-8, 24, -15, 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.mid; ctx.beginPath(); ctx.moveTo(-12, -25); ctx.quadraticCurveTo(0, -31, 12, -25); ctx.lineTo(11, 2); ctx.quadraticCurveTo(6, 18, 0, 23); ctx.quadraticCurveTo(-6, 18, -11, 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = c.main; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-12, -24); ctx.quadraticCurveTo(0, -31, 12, -24); ctx.stroke();
    ctx.strokeStyle = rgba(glow, 0.85); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 12); ctx.moveTo(-7, -4); ctx.lineTo(7, -4); ctx.stroke();
    ctx.restore();
    // sword arm (right)
    const ang = cast ? -2.15 : 0.35, sw2 = Math.sin(time * 2) * 0.03;
    ctx.save(); ctx.translate(38, -72 + bob); ctx.rotate(ang + sw2);
    boneArm(ctx, 0, 0, 8, 26, 11, c.main, c.dark);
    ctx.fillStyle = c.mid; ctx.beginPath(); ctx.arc(8, 27, 10, 0, Math.PI * 2); ctx.fill();
    // grip
    ctx.fillStyle = c.dark; art.roundRect(ctx, 4, 28, 9, 24, 3); ctx.fill();
    ctx.fillStyle = c.main; ctx.fillRect(-6, 32, 28, 6);
    // blade
    const bl = 88;
    const sg = ctx.createLinearGradient(8, 38, 8, 38 + bl); sg.addColorStop(0, '#e8e4d2'); sg.addColorStop(0.5, '#9aa4b8'); sg.addColorStop(1, '#5d6780');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(2, 38); ctx.lineTo(16, 38); ctx.lineTo(15, 38 + bl - 8); ctx.lineTo(9, 38 + bl + 8); ctx.lineTo(2, 38 + bl - 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(4, 39); ctx.lineTo(7.5, 39); ctx.lineTo(7.5, 38 + bl - 8); ctx.lineTo(4, 38 + bl - 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(glow, cast ? 0.95 : 0.55); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(9, 46); ctx.lineTo(9, 38 + bl - 10); ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(3, 56 + i * 17); ctx.lineTo(14, 62 + i * 17); ctx.stroke(); }
    if (cast) { art.glow(ctx, 9, 60, 55, glow, 0.45, 'lighter'); }
    ctx.restore();
  }

  /* ── Matka Cierni ────────────────────────────────────────── */
  function matriarch(ctx, b, time) {
    const c = b.def.colors, cast = b.state === 'windup', p2 = b.phase > 0, bob = Math.sin(time * 1.8) * 3, glow = p2 ? '#ffd27a' : c.glow;
    aura(ctx, b, time, 70);
    // back petal canopy
    ctx.save(); ctx.translate(0, -66 + bob);
    for (let i = 0; i < 6; i++) {
      ctx.save(); ctx.rotate(-1.25 + i * 0.5 + Math.sin(time * 1.3 + i) * 0.06);
      const pg = ctx.createLinearGradient(0, 0, 0, -72); pg.addColorStop(0, p2 ? '#8a3b52' : c.cloak); pg.addColorStop(0.6, c.mid); pg.addColorStop(1, p2 ? '#ff9db7' : '#7fb86a');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(0, 4); ctx.quadraticCurveTo(-20, -32, 0, -70); ctx.quadraticCurveTo(20, -32, 0, 4); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba('#eaffc9', 0.28); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -58); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    // root skirt
    const rg = ctx.createLinearGradient(0, -42, 0, 4); rg.addColorStop(0, c.mid); rg.addColorStop(1, c.dark);
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(-22, -44 + bob); ctx.quadraticCurveTo(-42, -18, -34, 2); ctx.lineTo(-22, -8); ctx.lineTo(-14, 4); ctx.lineTo(-5, -8); ctx.lineTo(4, 5); ctx.lineTo(13, -8); ctx.lineTo(24, 2); ctx.lineTo(36, -8); ctx.quadraticCurveTo(38, -24, 22, -44 + bob); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = c.dark; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (const [dx, s] of [[-34, -1], [35, 1]]) { ctx.beginPath(); ctx.moveTo(dx, -16 + bob); ctx.quadraticCurveTo(dx + s * 14, -4, dx + s * 22, 3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(dx + s * 6, -10 + bob); ctx.quadraticCurveTo(dx + s * 4, 0, dx + s * 10, 5); ctx.stroke(); }
    // torso
    const tg = ctx.createLinearGradient(-20, -80, 20, -40); tg.addColorStop(0, c.main); tg.addColorStop(1, c.mid);
    ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-21, -77 + bob); ctx.quadraticCurveTo(0, -86 + bob, 21, -77 + bob); ctx.lineTo(16, -44 + bob); ctx.lineTo(-16, -44 + bob); ctx.closePath(); ctx.fill();
    // bark corset lines
    ctx.strokeStyle = c.dark; ctx.lineWidth = 1.4;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 8, -80 + bob); ctx.quadraticCurveTo(s * 2, -62 + bob, s * 10, -46 + bob); ctx.stroke(); ctx.beginPath(); ctx.moveTo(s * 15, -76 + bob); ctx.quadraticCurveTo(s * 9, -62 + bob, s * 15, -48 + bob); ctx.stroke(); }
    // glowing heart
    gem(ctx, 0, -64 + bob, 8, glow, time);
    ctx.strokeStyle = c.dark; ctx.lineWidth = 2.6; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-16, -66 + i * 6 + bob); ctx.lineTo(-8, -64 + i * 6 + bob); ctx.stroke(); ctx.beginPath(); ctx.moveTo(16, -66 + i * 6 + bob); ctx.lineTo(8, -64 + i * 6 + bob); ctx.stroke(); }
    // arms as branches
    const armA = cast ? -1.1 : 0.25 + Math.sin(time * 1.5) * 0.08;
    for (const s of [-1, 1]) {
      ctx.save(); ctx.translate(s * 25, -75 + bob); ctx.rotate(s * armA + (s < 0 ? -0.2 : 0.2));
      ctx.strokeStyle = c.mid; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 8, 26); ctx.lineTo(s * 28, 34); ctx.stroke();
      ctx.strokeStyle = c.dark; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 8, 24); ctx.stroke();
      // claws / twigs
      ctx.strokeStyle = c.main; ctx.lineWidth = 3;
      for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(s * 28, 34); ctx.lineTo(s * 42, 32 + k * 9); ctx.stroke(); }
      // blossom
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; ctx.fillStyle = p2 ? '#ffb3c8' : c.accent; ctx.beginPath(); ctx.ellipse(s * 16 + Math.cos(a) * 5, 12 + Math.sin(a) * 5, 4, 2.4, a, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#ffe59a'; ctx.beginPath(); ctx.arc(s * 16, 12, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // head
    const hy = -93 + bob;
    ctx.fillStyle = c.main; ctx.beginPath(); ctx.ellipse(0, hy, 13, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.dark; ctx.beginPath(); ctx.moveTo(-14, hy - 4); ctx.quadraticCurveTo(-20, hy - 28, -34, hy - 38); ctx.quadraticCurveTo(-18, hy - 34, -8, hy - 14); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(14, hy - 4); ctx.quadraticCurveTo(20, hy - 28, 34, hy - 38); ctx.quadraticCurveTo(18, hy - 34, 8, hy - 14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = c.main; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, hy - 12); ctx.lineTo(-22, hy - 32); ctx.lineTo(-30, hy - 36); ctx.stroke(); ctx.beginPath(); ctx.moveTo(10, hy - 12); ctx.lineTo(22, hy - 32); ctx.lineTo(30, hy - 36); ctx.stroke();
    // blossoms on antlers
    for (const [bx, by] of [[-22, -31], [22, -31], [-29, -36], [29, -36], [0, -15]]) { ctx.fillStyle = p2 ? '#ffc0d2' : '#f5a3bf'; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + time * 0.2; ctx.beginPath(); ctx.ellipse(bx + Math.cos(a) * 4, hy + by + Math.sin(a) * 4, 3.6, 2, a, 0, Math.PI * 2); ctx.fill(); } ctx.fillStyle = '#ffe59a'; ctx.beginPath(); ctx.arc(bx, hy + by, 2, 0, Math.PI * 2); ctx.fill(); }
    // face
    art.glow(ctx, 0, hy - 1, 18, glow, cast ? 0.8 : 0.45, 'lighter');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.ellipse(-5, hy - 2, 2.6, 1.8, 0.15, 0, Math.PI * 2); ctx.ellipse(5, hy - 2, 2.6, 1.8, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = c.dark; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-4, hy + 7); ctx.quadraticCurveTo(0, hy + 9, 4, hy + 7); ctx.stroke();
    // drifting blossom petals
    for (let i = 0; i < 8; i++) {
      const a = time * 0.7 + i * 0.785, rr = 44 + (i % 3) * 9, py = -46 + Math.sin(time * 1.1 + i * 2) * 34;
      ctx.fillStyle = rgba(i % 2 ? '#ffb0c6' : '#e9ff9a', 0.6); ctx.beginPath(); ctx.ellipse(Math.cos(a) * rr, py, 3.5, 2, a, 0, Math.PI * 2); ctx.fill();
    }
  }

  /* ── Vorgath, Mistrz Kuźni ──────────────────────────────── */
  function tyrant(ctx, b, time) {
    const c = b.def.colors, cast = b.state === 'windup', p2 = b.phase > 0, bob = Math.sin(time * 2) * 2, glow = p2 ? '#fff0a0' : c.glow;
    aura(ctx, b, time, 72);
    // heat haze behind
    art.glow(ctx, 0, -42, 86, c.accent, 0.2 + 0.08 * Math.sin(time * 3), 'lighter');
    // legs
    for (const s of [-1, 1]) {
      const lx = s * 24;
      ctx.fillStyle = c.dark; roundRect(ctx, lx - 15, -44 + bob, 30, 42, 9); ctx.fill();
      ctx.fillStyle = c.mid; roundRect(ctx, lx - 12, -40 + bob, 24, 22, 8); ctx.fill();
      ctx.fillStyle = c.main; roundRect(ctx, lx - 17, -9, 34, 14, 5); ctx.fill();
      ctx.strokeStyle = rgba(glow, 0.7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx - 7, -34 + bob); ctx.lineTo(lx - 2, -25 + bob); ctx.lineTo(lx - 8, -18 + bob); ctx.stroke();
      // knee spike
      ctx.fillStyle = c.mid; ctx.beginPath(); ctx.moveTo(lx + s * 8, -28 + bob); ctx.lineTo(lx + s * 22, -34 + bob); ctx.lineTo(lx + s * 10, -18 + bob); ctx.closePath(); ctx.fill();
    }
    // waist
    ctx.fillStyle = c.dark; roundRect(ctx, -38, -56 + bob, 76, 20, 7); ctx.fill();
    ctx.fillStyle = c.cloak; ctx.beginPath(); ctx.moveTo(-20, -54 + bob); ctx.lineTo(20, -54 + bob); ctx.lineTo(14, -12); ctx.lineTo(0, -24); ctx.lineTo(-14, -12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(glow, 0.65); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(-14, -48); ctx.moveTo(10, -14); ctx.lineTo(14, -48); ctx.stroke();
    // massive torso
    const tg = ctx.createLinearGradient(0, -104 + bob, 0, -48 + bob); tg.addColorStop(0, c.main); tg.addColorStop(0.5, c.mid); tg.addColorStop(1, c.dark);
    ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-46, -94 + bob); ctx.quadraticCurveTo(0, -114 + bob, 46, -94 + bob); ctx.lineTo(36, -52 + bob); ctx.lineTo(-36, -52 + bob); ctx.closePath(); ctx.fill();
    // chest plates
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.moveTo(-36, -88 + bob); ctx.lineTo(0, -98 + bob); ctx.lineTo(36, -88 + bob); ctx.lineTo(28, -72 + bob); ctx.lineTo(0, -80 + bob); ctx.lineTo(-28, -72 + bob); ctx.closePath(); ctx.fill();
    // molten cracks
    ctx.strokeStyle = glow; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, -86 + bob); ctx.lineTo(-10, -74 + bob); ctx.lineTo(-18, -64 + bob); ctx.lineTo(-5, -56 + bob); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(22, -86 + bob); ctx.lineTo(10, -76 + bob); ctx.lineTo(20, -66 + bob); ctx.lineTo(8, -58 + bob); ctx.stroke();
    art.glow(ctx, 0, -74 + bob, 34 + (p2 ? 8 : 0), glow, 0.38 + 0.08 * Math.sin(time * 3), 'lighter');
    // furnace core
    ctx.fillStyle = '#2a1315'; ctx.beginPath(); ctx.arc(0, -76 + bob, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = c.main; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -76 + bob, 15, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 3; i++) { const a = time * 1.5 + i * 2.094; ctx.fillStyle = '#2a1315'; ctx.fillRect(Math.cos(a) * 8 - 2, -76 + bob + Math.sin(a) * 8 - 2, 5, 5); }
    gem(ctx, 0, -76 + bob, 7, glow, time);
    // shoulder armor
    for (const s of [-1, 1]) {
      ctx.fillStyle = c.dark; ctx.beginPath(); ctx.ellipse(s * 50, -94 + bob, 26, 19, s * 0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.mid; ctx.beginPath(); ctx.ellipse(s * 48, -97 + bob, 22, 15, s * 0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.main; ctx.beginPath(); ctx.moveTo(s * 36, -106 + bob); ctx.lineTo(s * 44, -128 + bob); ctx.lineTo(s * 54, -108 + bob); ctx.lineTo(s * 68, -122 + bob); ctx.lineTo(s * 66, -98 + bob); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba(glow, 0.85); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(s * 40, -100 + bob); ctx.lineTo(s * 60, -104 + bob); ctx.stroke();
    }
    // head: bull-like helm with horns
    const hy = -120 + bob;
    ctx.fillStyle = c.dark; ctx.beginPath(); ctx.ellipse(0, hy, 18, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.mid; ctx.beginPath(); ctx.ellipse(0, hy - 2, 15, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.main; ctx.beginPath(); ctx.moveTo(-15, hy - 4); ctx.quadraticCurveTo(-38, hy - 16, -42, hy - 42); ctx.quadraticCurveTo(-26, hy - 24, -8, hy - 16); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(15, hy - 4); ctx.quadraticCurveTo(38, hy - 16, 42, hy - 42); ctx.quadraticCurveTo(26, hy - 24, 8, hy - 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1a1014'; roundRect(ctx, -12, hy - 5, 24, 8, 3); ctx.fill();
    art.glow(ctx, 0, hy, 26, glow, cast ? 0.9 : 0.6, 'lighter');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.ellipse(-6, hy - 1, 3.2, 1.8, 0.1, 0, Math.PI * 2); ctx.ellipse(6, hy - 1, 3.2, 1.8, -0.1, 0, Math.PI * 2); ctx.fill();
    // flame beard
    flameBeard(ctx, 0, hy + 15, time, glow);
    // left gauntlet arm
    limb(ctx, -50, -88 + bob, -66, -60 + bob, 22, c.dark); limb(ctx, -66, -60 + bob, -58, -34 + bob, 20, c.mid);
    ctx.fillStyle = c.main; ctx.beginPath(); ctx.arc(-58, -32 + bob, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = c.dark; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-68, -30 + bob); ctx.lineTo(-48, -30 + bob); ctx.stroke();
    // chains on wrist
    ctx.strokeStyle = 'rgba(190,190,200,.55)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-74 + i * 5, -42 + bob + i * 4, 4, 0, Math.PI * 2); ctx.stroke(); }
    // hammer arm
    const ang = cast ? -2.35 : 0.42 + Math.sin(time * 1.6) * 0.04;
    ctx.save(); ctx.translate(48, -86 + bob); ctx.rotate(ang);
    limb(ctx, 0, 0, 14, 28, 21, c.dark); limb(ctx, 14, 28, 22, 50, 18, c.mid);
    // handle
    ctx.strokeStyle = '#4a2e21'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(20, 40); ctx.lineTo(20, 116); ctx.stroke();
    ctx.strokeStyle = '#7c5838'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(18, 44); ctx.lineTo(18, 112); ctx.stroke();
    ctx.fillStyle = '#8f6a43'; for (let i = 0; i < 4; i++) ctx.fillRect(16, 58 + i * 12, 8, 3);
    // hammer head
    const hg = ctx.createLinearGradient(-22, 100, 62, 126); hg.addColorStop(0, c.main); hg.addColorStop(0.5, c.mid); hg.addColorStop(1, c.dark);
    ctx.fillStyle = hg; roundRect(ctx, -26, 104, 92, 32, 7); ctx.fill();
    ctx.fillStyle = c.dark; ctx.fillRect(-26, 104, 10, 32); ctx.fillRect(56, 104, 10, 32);
    ctx.strokeStyle = rgba(glow, 0.8); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-8, 116); ctx.lineTo(46, 116); ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-2 + i * 16, 108); ctx.lineTo(4 + i * 16, 116); ctx.lineTo(-2 + i * 16, 124); ctx.stroke(); }
    ctx.fillStyle = c.main; ctx.beginPath(); ctx.moveTo(20, 100); ctx.lineTo(28, 86); ctx.lineTo(32, 104); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(10, 134); ctx.lineTo(18, 150); ctx.lineTo(22, 132); ctx.closePath(); ctx.fill();
    if (cast) { art.glow(ctx, 20, 116, 64, glow, 0.45, 'lighter'); }
    ctx.restore();
    // floating embers
    for (let i = 0; i < 10; i++) {
      const t2 = (time * 0.55 + i * 0.137) % 1, ex = Math.sin(i * 7.3 + time) * 48 + (i - 5) * 3, ey = -10 - t2 * 120;
      ctx.fillStyle = `rgba(255,${130 + (i % 3) * 40},50,${(1 - t2) * 0.8})`; ctx.beginPath(); ctx.arc(ex, ey, 1.7 + (i % 3), 0, Math.PI * 2); ctx.fill();
    }
  }
  function flameBeard(ctx, x, y, time, col) {
    for (let i = 0; i < 4; i++) {
      const bx = x - 9 + i * 6, h = 13 + Math.sin(time * 8 + i * 1.7) * 5;
      ctx.fillStyle = i % 2 ? '#ffb347' : '#ff7a2a';
      ctx.beginPath(); ctx.moveTo(bx - 4, y); ctx.quadraticCurveTo(bx - 5, y + h * 0.5, bx + Math.sin(time * 6 + i) * 2, y + h); ctx.quadraticCurveTo(bx + 5, y + h * 0.5, bx + 4, y); ctx.closePath(); ctx.fill();
    }
  }

  /* ── Królowa Szronu ─────────────────────────────────────── */
  function queen(ctx, b, time) {
    const c = b.def.colors, cast = b.state === 'windup', p2 = b.phase > 0, bob = Math.sin(time * 1.7) * 4, glow = p2 ? '#ffffff' : c.glow;
    aura(ctx, b, time, 68);
    // icy wind aura
    ctx.save();
    for (let i = 0; i < 12; i++) {
      const a = time * 0.5 + i * 0.524, rr = 60 + Math.sin(time * 1.4 + i) * 10, px = Math.cos(a) * rr, py = -42 + Math.sin(a) * rr * 0.42 - 14;
      ctx.fillStyle = rgba('#d9f7ff', 0.5); ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(4, 0); ctx.moveTo(0, -4); ctx.lineTo(0, 4); ctx.strokeStyle = rgba('#d9f7ff', 0.55); ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore();
    }
    ctx.restore();
    // back ice crystal wings
    for (const s of [-1, 1]) {
      ctx.save(); ctx.translate(s * 14, -86 + bob); ctx.rotate(s * (0.5 + Math.sin(time * 1.2) * 0.06));
      for (let i = 0; i < 4; i++) {
        const len = 52 + i * 9, a = -0.55 + i * 0.34, sg = ctx.createLinearGradient(0, 0, s * Math.cos(a) * len, Math.sin(a) * len);
        sg.addColorStop(0, rgba('#bfeaff', 0.75)); sg.addColorStop(0.6, rgba(c.mid, 0.6)); sg.addColorStop(1, rgba('#d9f7ff', 0.25));
        ctx.fillStyle = sg; ctx.save(); ctx.rotate(s * a); ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(s * len, 0); ctx.lineTo(0, 5); ctx.lineTo(-s * 8, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba('#eafaff', 0.55); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      }
      ctx.restore();
    }
    // long gown
    const gr = ctx.createLinearGradient(0, -56 + bob, 0, 4); gr.addColorStop(0, c.mid); gr.addColorStop(0.5, c.cloak); gr.addColorStop(1, '#11263f');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-18, -58 + bob); ctx.quadraticCurveTo(-36, -26, -32, -2); ctx.lineTo(-22, -9); ctx.lineTo(-14, 3); ctx.lineTo(-5, -8); ctx.lineTo(4, 4); ctx.lineTo(13, -8); ctx.lineTo(24, -4); ctx.lineTo(35, -12); ctx.quadraticCurveTo(36, -30, 18, -58 + bob); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba('#d7f7ff', 0.45); ctx.lineWidth = 1.4;
    for (const dx of [-20, -8, 6, 20]) { ctx.beginPath(); ctx.moveTo(dx * 0.5, -52 + bob); ctx.quadraticCurveTo(dx * 1.25, -24, dx * 1.45, -6); ctx.stroke(); }
    ctx.fillStyle = rgba('#bdeaff', 0.55); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-24 + i * 12, -16 - (i % 2) * 5); ctx.lineTo(-20 + i * 12, -26 - (i % 2) * 6); ctx.lineTo(-16 + i * 12, -16 - (i % 2) * 5); ctx.closePath(); ctx.fill(); }
    // torso
    const tg = ctx.createLinearGradient(0, -88 + bob, 0, -54 + bob); tg.addColorStop(0, '#d7eefb'); tg.addColorStop(1, c.main);
    ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-20, -84 + bob); ctx.quadraticCurveTo(0, -93 + bob, 20, -84 + bob); ctx.lineTo(16, -56 + bob); ctx.lineTo(-16, -56 + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.cloak; ctx.beginPath(); ctx.moveTo(-22, -86 + bob); ctx.lineTo(-14, -70 + bob); ctx.lineTo(0, -60 + bob); ctx.lineTo(14, -70 + bob); ctx.lineTo(22, -86 + bob); ctx.lineTo(12, -80 + bob); ctx.lineTo(0, -90 + bob); ctx.lineTo(-12, -80 + bob); ctx.closePath(); ctx.fill();
    // snowflake brooch
    drawSnow(ctx, 0, -73 + bob, 9 + (cast ? 2 : 0), glow, time);
    // arms
    // left arm resting
    ctx.strokeStyle = tg; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, -82 + bob); ctx.quadraticCurveTo(-38, -70 + bob, -30, -52 + bob); ctx.stroke();
    ctx.fillStyle = '#e7f6ff'; ctx.beginPath(); ctx.ellipse(-30, -50 + bob, 6, 7, 0.2, 0, Math.PI * 2); ctx.fill();
    // staff arm
    const ang = cast ? -0.9 : 0.1 + Math.sin(time * 1.7) * 0.04;
    ctx.save(); ctx.translate(21, -82 + bob); ctx.rotate(ang);
    ctx.strokeStyle = tg; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(15, 22); ctx.stroke();
    ctx.fillStyle = '#e7f6ff'; ctx.beginPath(); ctx.arc(16, 24, 6.5, 0, Math.PI * 2); ctx.fill();
    // staff
    ctx.strokeStyle = '#a9d8f2'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(18, 38); ctx.lineTo(24, -72); ctx.stroke();
    ctx.strokeStyle = '#e8fbff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(17, 34); ctx.lineTo(23, -68); ctx.stroke();
    ctx.strokeStyle = '#bfeaff'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(24, -80, 12, 0.5, 5.6); ctx.stroke();
    // crystal
    art.glow(ctx, 24, -82, cast ? 50 : 28, glow, cast ? 0.85 : 0.55, 'lighter');
    const cg2 = ctx.createLinearGradient(16, -94, 32, -70); cg2.addColorStop(0, '#ffffff'); cg2.addColorStop(0.5, '#8ad9ff'); cg2.addColorStop(1, '#3b7bb0');
    ctx.fillStyle = cg2; ctx.beginPath(); ctx.moveTo(24, -98); ctx.lineTo(33, -82); ctx.lineTo(24, -66); ctx.lineTo(15, -82); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(24, -98); ctx.lineTo(24, -66); ctx.moveTo(15, -82); ctx.lineTo(33, -82); ctx.stroke();
    ctx.restore();
    // head & hair
    const hy = -102 + bob;
    const hg = ctx.createLinearGradient(0, hy - 14, 0, hy + 22); hg.addColorStop(0, '#ffffff'); hg.addColorStop(1, '#a9cfe8');
    ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(-14, hy - 5); ctx.quadraticCurveTo(-28, hy + 10, -34 + Math.sin(time * 1.5) * 3, hy + 36); ctx.quadraticCurveTo(-18, hy + 24, -9, hy + 14); ctx.lineTo(0, hy + 8); ctx.lineTo(9, hy + 14); ctx.quadraticCurveTo(18, hy + 24, 34 + Math.sin(time * 1.5 + 1) * 3, hy + 36); ctx.quadraticCurveTo(28, hy + 10, 14, hy - 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#dcecf8'; ctx.beginPath(); ctx.ellipse(0, hy, 13, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2fbff'; ctx.beginPath(); ctx.ellipse(-3, hy - 5, 13, 8, 0.1, 0, Math.PI * 2); ctx.fill();
    art.glow(ctx, 0, hy, 20, '#a6ecff', cast ? 0.7 : 0.4, 'lighter');
    ctx.fillStyle = '#2d5578'; ctx.beginPath(); ctx.ellipse(-5, hy + 1, 2.4, 1.6, 0.1, 0, Math.PI * 2); ctx.ellipse(5, hy + 1, 2.4, 1.6, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#eafaff'; ctx.beginPath(); ctx.arc(-5, hy + 0.6, 0.9, 0, Math.PI * 2); ctx.arc(5, hy + 0.6, 0.9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c27a8e'; ctx.beginPath(); ctx.ellipse(0, hy + 8, 3.2, 1.6, 0, 0, Math.PI * 2); ctx.fill();
    // crown of icicles
    ctx.fillStyle = '#dff7ff'; ctx.strokeStyle = '#8fd1f2'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-15, hy - 10); ctx.lineTo(-18, hy - 28); ctx.lineTo(-9, hy - 17); ctx.lineTo(-5, hy - 38); ctx.lineTo(0, hy - 20); ctx.lineTo(5, hy - 38); ctx.lineTo(9, hy - 17); ctx.lineTo(18, hy - 28); ctx.lineTo(15, hy - 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    gem(ctx, 0, hy - 16, 2.6, glow, time);
  }
  function drawSnow(ctx, x, y, r, col, time) {
    art.glow(ctx, x, y, r * 2.4, col, 0.5, 'lighter');
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + time * 0.4; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke(); }
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * 0.32, 0, Math.PI * 2); ctx.fill();
  }

  /* ── Malachar, Upiór Korony ─────────────────────────────── */
  function malachar(ctx, b, time) {
    const c = b.def.colors, cast = b.state === 'windup', p2 = b.phase > 0, bob = Math.sin(time * 1.9) * 3.5, glow = p2 ? '#ff4fa3' : c.glow;
    aura(ctx, b, time, 78);
    // void cloak / tendrils
    for (let i = 0; i < 7; i++) {
      const s = i < 4 ? -1 : 1, k = i < 4 ? i : i - 4, tx = s * (28 + k * 11) + Math.sin(time * 1.6 + i) * 9, ty = -78 + k * 12 + Math.sin(time * 1.1 + i * 2) * 8;
      ctx.strokeStyle = i % 2 ? '#1d1230' : '#2a1a45'; ctx.lineWidth = 17 - k * 2.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(s * 16, -72 + bob); ctx.quadraticCurveTo(s * (34 + k * 6), -48 + bob, tx, ty + 36); ctx.quadraticCurveTo(tx + s * 14, ty + 16, tx + s * 10, ty - 6 + Math.sin(time * 2 + i) * 6); ctx.stroke();
    }
    // cloak body
    const cg = ctx.createLinearGradient(0, -96 + bob, 0, 2); cg.addColorStop(0, '#3c2860'); cg.addColorStop(0.55, '#1f1436'); cg.addColorStop(1, '#0c0716');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(-34, -94 + bob); ctx.quadraticCurveTo(0, -108 + bob, 34, -94 + bob); ctx.quadraticCurveTo(44, -40, 20, 2); ctx.lineTo(8, -12); ctx.lineTo(0, 4); ctx.lineTo(-8, -12); ctx.lineTo(-20, 2); ctx.quadraticCurveTo(-44, -40, -34, -94 + bob); ctx.closePath(); ctx.fill();
    // inner violet lining
    ctx.fillStyle = 'rgba(142,74,214,.32)'; ctx.beginPath(); ctx.moveTo(-14, -88 + bob); ctx.quadraticCurveTo(-22, -36, -8, -10); ctx.lineTo(0, -30); ctx.lineTo(8, -10); ctx.quadraticCurveTo(22, -36, 14, -88 + bob); ctx.closePath(); ctx.fill();
    // armored legs showing
    for (const s of [-1, 1]) { ctx.fillStyle = '#1b122c'; roundRect(ctx, s * 10 - 8, -30 + bob, 16, 32, 5); ctx.fill(); ctx.fillStyle = c.mid; roundRect(ctx, s * 12 - 8, -28 + bob, 16, 13, 5); ctx.fill(); ctx.fillStyle = '#0d0817'; roundRect(ctx, s * 13 - 10, -6, 20, 8, 3); ctx.fill(); ctx.fillStyle = rgba(glow, 0.8); ctx.fillRect(s * 11 - 5, -24 + bob, 10, 2); }
    // torso armor
    const tg = ctx.createLinearGradient(0, -98 + bob, 0, -52 + bob); tg.addColorStop(0, c.main); tg.addColorStop(0.6, c.mid); tg.addColorStop(1, '#170e28');
    ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-26, -92 + bob); ctx.quadraticCurveTo(0, -104 + bob, 26, -92 + bob); ctx.lineTo(19, -52 + bob); ctx.lineTo(0, -44 + bob); ctx.lineTo(-19, -52 + bob); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-20, -88 + bob); ctx.lineTo(0, -96 + bob); ctx.lineTo(20, -88 + bob); ctx.stroke();
    // hollow void core
    ctx.fillStyle = '#120a20'; ctx.beginPath(); ctx.ellipse(0, -74 + bob, 11, 16, 0, 0, Math.PI * 2); ctx.fill();
    gem(ctx, 0, -74 + bob, 5.5, glow, time);
    // floating void shards
    for (let i = 0; i < 6; i++) {
      const a = time * 0.8 + i * 1.047, rr = 54 + (i % 2) * 12, px = Math.cos(a) * rr, py = -62 + Math.sin(a) * 20;
      ctx.save(); ctx.translate(px, py); ctx.rotate(a * 2);
      ctx.fillStyle = i % 2 ? rgba(glow, 0.85) : rgba('#8f5cff', 0.85); ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(4, 0); ctx.lineTo(0, 8); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    // pauldrons with spikes
    for (const s of [-1, 1]) {
      ctx.fillStyle = c.mid; ctx.beginPath(); ctx.ellipse(s * 35, -94 + bob, 18, 12, s * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.main; ctx.beginPath(); ctx.moveTo(s * 28, -100 + bob); ctx.lineTo(s * 38, -120 + bob); ctx.lineTo(s * 48, -98 + bob); ctx.lineTo(s * 60, -108 + bob); ctx.lineTo(s * 51, -88 + bob); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(s * 28, -99 + bob); ctx.lineTo(s * 38, -119 + bob); ctx.lineTo(s * 48, -98 + bob); ctx.stroke();
    }
    // head: hollow king
    const hy = -114 + bob;
    ctx.fillStyle = '#cfd1e6'; ctx.beginPath(); ctx.ellipse(0, hy, 13, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d8d9ea'; ctx.beginPath(); ctx.moveTo(-12, hy - 7); ctx.quadraticCurveTo(-10, hy + 14, -4, hy + 22); ctx.lineTo(-1, hy + 10); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(12, hy - 7); ctx.quadraticCurveTo(10, hy + 14, 4, hy + 22); ctx.lineTo(1, hy + 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0e0818'; ctx.beginPath(); ctx.ellipse(0, hy + 1, 9, 10, 0, 0, Math.PI * 2); ctx.fill();
    art.glow(ctx, 0, hy, 26, glow, cast ? 0.95 : 0.65, 'lighter');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.ellipse(-4.5, hy - 1, 3, 2, 0.15, 0, Math.PI * 2); ctx.ellipse(4.5, hy - 1, 3, 2, -0.15, 0, Math.PI * 2); ctx.fill();
    // black crown
    const crownPts = [[-17, hy - 11], [-22, hy - 34], [-11, hy - 21], [-12, hy - 42], [-3, hy - 25], [0, hy - 48], [3, hy - 25], [12, hy - 42], [11, hy - 21], [22, hy - 34], [17, hy - 11]];
    ctx.fillStyle = '#140c24'; ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 1.8; ctx.beginPath(); crownPts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.stroke();
    gem(ctx, 0, hy - 28, 3.4, glow, time); gem(ctx, -14, hy - 19, 2.2, glow, time); gem(ctx, 14, hy - 19, 2.2, glow, time);
    // floating halo ring behind crown
    ctx.save(); ctx.strokeStyle = rgba(glow, 0.42 + (p2 ? 0.25 : 0)); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, hy - 34, 34, 11, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    // arms & twin shadow blades
    const angL = cast ? -1.8 : 0.55 + Math.sin(time * 1.8) * 0.06, angR = cast ? -1.9 : 0.72 + Math.sin(time * 1.8 + 1) * 0.06;
    for (const s of [-1, 1]) {
      ctx.save(); ctx.translate(s * 31, -88 + bob); ctx.rotate(s < 0 ? angL : -angR);
      limb(ctx, 0, 0, s * 12, 24, 10, c.mid); limb(ctx, s * 12, 24, s * 20, 42, 8, c.main);
      // blade
      const d = s * 20;
      ctx.save(); ctx.translate(d, 42); ctx.rotate(s * 0.2);
      const bg = ctx.createLinearGradient(0, 0, 0, 66); bg.addColorStop(0, '#f5ecff'); bg.addColorStop(0.45, glow); bg.addColorStop(1, 'rgba(80,30,120,.1)');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(4, 4); ctx.quadraticCurveTo(8, 40, 0, 68); ctx.quadraticCurveTo(-8, 40, -4, 4); ctx.closePath(); ctx.fill();
      art.glow(ctx, 0, 34, 30, glow, cast ? 0.5 : 0.26, 'lighter');
      ctx.restore(); ctx.restore();
    }
    // crown shadow motes
    for (let i = 0; i < 9; i++) {
      const t2 = (time * 0.35 + i * 0.111) % 1, px = Math.sin(i * 8.7 + time * 0.7) * 58, py = 2 - t2 * 138;
      ctx.fillStyle = rgba(i % 2 ? glow : '#ffd166', (1 - t2) * 0.75); ctx.beginPath(); ctx.arc(px, py, 1.5 + (i % 3) * 0.7, 0, Math.PI * 2); ctx.fill();
    }
  }

  art.drawBoss = function (ctx, b, fx, time) {
    if (!b || b.dead || b.hidden) return;
    const w = art.iso(b.x, b.y);
    ctx.save(); ctx.translate(w.x, w.y);
    // ground shadow
    art.shadow(ctx, 0, 3, 42 * b.def.scale * 0.86, 19 * b.def.scale * 0.86, 0.46);
    ctx.scale((b.lookX >= 0 ? 1 : -1) * b.def.scale, b.def.scale);
    switch (b.def.look) {
      case 'warden': warden(ctx, b, time); break;
      case 'matriarch': matriarch(ctx, b, time); break;
      case 'tyrant': tyrant(ctx, b, time); break;
      case 'queen': queen(ctx, b, time); break;
      case 'malachar': malachar(ctx, b, time); break;
    }
    if (b.hitFlash > 0) art.glow(ctx, 0, -58, 78, '#ffffff', Math.min(0.45, b.hitFlash * 1.3), 'lighter');
    ctx.restore();
    if (fx) fx.lights.push({ x: w.x, y: w.y - 42, r: 190, c: b.def.aura || '#ffaa66', i: 0.28 + 0.08 * Math.sin(time * 2.4) + (b.phase > 0 ? 0.08 : 0) });
  };
})();
