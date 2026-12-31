/* Korona Cieni — bohater, NPC, Lumen, przeciwnicy */
(function () {
  const CG = (window.CG = window.CG || {});
  const art = CG.art;
  const { iso, rgba, roundRect } = art;

  /* ── Bohater ────────────────────────────────────────────── */
  art.drawPlayer = function (ctx, p, fx, time) {
    const w = iso(p.x, p.y);
    const bob = p.moving ? Math.sin(p.walkPhase) * 1.7 : Math.sin(time * 2.2) * 0.9;
    const step = p.moving ? Math.sin(p.walkPhase) * 5.5 : 0;
    const lookX = p.lookX >= -0.05 ? 1 : -1, back = p.lookY < -0.55 && Math.abs(p.lookX) < 0.6;
    ctx.save(); ctx.translate(w.x, w.y - (p.dodgeT > 0 ? 3 : 0));
    art.shadow(ctx, 0, 2, p.dodgeT > 0 ? 14 : 19, p.dodgeT > 0 ? 6 : 8, 0.42);
    // dash glow
    if (p.dodgeT > 0) { art.glow(ctx, 0, -28, 46, '#7ee8e0', 0.35, 'lighter'); }
    ctx.save(); ctx.scale(lookX, 1);
    ctx.globalAlpha = p.invuln > 0 && p.dodgeT <= 0 ? 0.65 + 0.25 * Math.sin(time * 40) : 1;

    // cloak (behind)
    const sway = Math.sin(time * 2.4 + p.walkPhase * 0.4) * 4 + (p.moving ? -5 : 0);
    const cg = ctx.createLinearGradient(-30, -60, 12, -6); cg.addColorStop(0, '#24375c'); cg.addColorStop(0.6, '#16233f'); cg.addColorStop(1, '#0e172b');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(-9, -58); ctx.quadraticCurveTo(-34 - sway, -48, -37 - sway, -16 + Math.sin(time * 2 + 1) * 2); ctx.quadraticCurveTo(-26, -18, -22, -8); ctx.lineTo(-2, -24); ctx.lineTo(6, -52); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,160,220,.22)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-12, -54); ctx.quadraticCurveTo(-30 - sway, -42, -33 - sway, -18); ctx.stroke();

    // legs
    const legY = -4 + bob * 0.3;
    ctx.fillStyle = '#1b2436'; roundRect(ctx, -10, -28 + bob * 0.3, 9, 26 - step * 0.1 + (p.moving ? step * 0.15 : 0), 4); ctx.fill();
    ctx.fillStyle = '#222d43'; roundRect(ctx, 2, -28 + bob * 0.3, 9, 26 + step * 0.1 - (p.moving ? step * 0.15 : 0), 4); ctx.fill();
    // boots
    ctx.fillStyle = '#5a3b2a'; roundRect(ctx, -12, legY - 6 + step, 13, 9, 3); ctx.fill(); roundRect(ctx, 1, legY - 6 - step, 13, 9, 3); ctx.fill();
    ctx.fillStyle = '#d5ad62'; ctx.fillRect(-11, legY - 5 + step, 11, 1.6); ctx.fillRect(2, legY - 5 - step, 11, 1.6);

    // torso
    const ty = -58 + bob;
    const tg = ctx.createLinearGradient(-14, ty, 14, ty + 32); tg.addColorStop(0, '#354b70'); tg.addColorStop(0.55, '#243553'); tg.addColorStop(1, '#16233c');
    ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-13, ty + 4); ctx.quadraticCurveTo(-17, ty + 16, -11, ty + 31); ctx.lineTo(11, ty + 31); ctx.quadraticCurveTo(17, ty + 16, 13, ty + 4); ctx.quadraticCurveTo(0, ty - 4, -13, ty + 4); ctx.closePath(); ctx.fill();
    // chest plate
    ctx.fillStyle = '#48638e'; ctx.beginPath(); ctx.moveTo(-9, ty + 6); ctx.lineTo(0, ty + 2); ctx.lineTo(9, ty + 6); ctx.lineTo(7, ty + 19); ctx.lineTo(0, ty + 24); ctx.lineTo(-7, ty + 19); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#d5ad62'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-8, ty + 7); ctx.lineTo(0, ty + 3.5); ctx.lineTo(8, ty + 7); ctx.lineTo(6, ty + 18); ctx.lineTo(0, ty + 22); ctx.lineTo(-6, ty + 18); ctx.closePath(); ctx.stroke();
    // glowing core
    const pulse = 0.7 + 0.3 * Math.sin(time * 4);
    ctx.fillStyle = rgba('#8df3e8', pulse); ctx.beginPath(); ctx.moveTo(0, ty + 8); ctx.lineTo(4, ty + 13); ctx.lineTo(0, ty + 18); ctx.lineTo(-4, ty + 13); ctx.closePath(); ctx.fill();
    art.glow(ctx, 0, ty + 13, 18, '#7ee8e0', 0.28 * pulse, 'lighter');
    // belt
    ctx.strokeStyle = '#8b6a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-11, ty + 29); ctx.lineTo(11, ty + 29); ctx.stroke();
    ctx.fillStyle = '#e6c27a'; ctx.beginPath(); ctx.arc(0, ty + 29, 3, 0, Math.PI * 2); ctx.fill();
    // shoulder pauldrons
    for (const s of [-1, 1]) {
      ctx.fillStyle = s < 0 ? '#3e597f' : '#4a6794'; ctx.beginPath(); ctx.ellipse(s * 15, ty + 5, 9, 7.5, s * 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#d5ad62'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(s * 15, ty + 5, 8, 6.5, s * 0.35, Math.PI * 0.15, Math.PI * 0.9); ctx.stroke();
    }

    // head
    const hy = ty - 15;
    if (back) {
      ctx.fillStyle = '#1f1a22'; ctx.beginPath(); ctx.arc(0, hy, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2c2530'; ctx.beginPath(); ctx.ellipse(0, hy + 3, 11, 9, 0, 0.1, Math.PI - 0.1); ctx.fill();
      ctx.strokeStyle = '#d5ad62'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, hy - 2, 11.6, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    } else {
      ctx.fillStyle = '#d9a982'; ctx.beginPath(); ctx.ellipse(2, hy, 10.5, 11.5, 0, 0, Math.PI * 2); ctx.fill();
      // hair
      ctx.fillStyle = '#241c24'; ctx.beginPath(); ctx.arc(1, hy - 3, 12, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(14, hy - 2, 11, hy + 4); ctx.quadraticCurveTo(7, hy - 5, -6, hy - 4); ctx.quadraticCurveTo(-12, hy + 1, -10, hy + 6); ctx.closePath(); ctx.fill();
      // face
      ctx.fillStyle = '#1e1a26'; ctx.beginPath(); ctx.ellipse(6.5, hy + 0.5, 1.8, 1.3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7ee8e0'; ctx.beginPath(); ctx.arc(6.8, hy + 0.5, 0.7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(90,50,40,.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(5, hy + 6); ctx.lineTo(9, hy + 6.5); ctx.stroke();
      // circlet
      ctx.strokeStyle = '#e6c27a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, hy - 4); ctx.quadraticCurveTo(1, hy - 8, 11, hy - 4); ctx.stroke();
      ctx.fillStyle = '#8df3e8'; ctx.beginPath(); ctx.arc(2, hy - 7, 1.8, 0, Math.PI * 2); ctx.fill();
    }

    // sword arm (animated with attacks)
    let armAng = 0.95 + Math.sin(time * 2) * 0.03, swordExt = 1;
    if (p.attackT > 0) {
      const prog = 1 - p.attackT / p.attackDur;
      const e = 1 - Math.pow(1 - Math.min(1, prog * 1.6), 2);
      armAng = -1.9 + e * 2.9 + (p.combo === 2 ? 0.35 : 0);
      swordExt = 1 + Math.sin(e * Math.PI) * 0.08;
    }
    ctx.save(); ctx.translate(14, ty + 7); ctx.rotate(armAng);
    // arm
    ctx.strokeStyle = '#2d4263'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(15, 2); ctx.stroke();
    ctx.fillStyle = '#d5ad62'; ctx.beginPath(); ctx.arc(15, 2, 4.2, 0, Math.PI * 2); ctx.fill();
    // sword
    ctx.translate(15, 2); ctx.rotate(-0.25);
    ctx.fillStyle = '#d5ad62'; ctx.fillRect(-8, -2.5, 6, 5); ctx.fillStyle = '#8b6a3a'; roundRect(ctx, -15, -2.5, 9, 5, 2); ctx.fill();
    const sg = ctx.createLinearGradient(0, -4, 0, 4); sg.addColorStop(0, '#fff6d8'); sg.addColorStop(0.5, '#ffd07a'); sg.addColorStop(1, '#d69a47');
    art.glow(ctx, 30, 0, 38, '#ffb85c', 0.24, 'lighter');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(0, -3.4); ctx.lineTo(46 * swordExt, -2.2); ctx.lineTo(55 * swordExt, 0); ctx.lineTo(46 * swordExt, 2.2); ctx.lineTo(0, 3.4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(2, -1); ctx.lineTo(47 * swordExt, 0); ctx.stroke();
    ctx.restore();

    // off-hand bracer
    ctx.fillStyle = '#31496e'; ctx.beginPath(); ctx.ellipse(-13, ty + 18, 5, 9, 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d5ad62'; ctx.fillRect(-18, ty + 20, 9, 2.5);
    ctx.restore();
    if (p.hurtFlash > 0) { art.glow(ctx, 0, -34, 40, '#ff5a5a', Math.min(0.5, p.hurtFlash * 1.2), 'lighter'); }
    ctx.restore();
  };

  art.drawLumen = function (ctx, wx, wy, time, fx) {
    const bob = Math.sin(time * 2.3) * 5;
    ctx.save(); ctx.translate(wx, wy - 66 + bob);
    art.glow(ctx, 0, 0, 34, '#7ee8e0', 0.5, 'lighter');
    art.glow(ctx, 0, 0, 14, '#eafffb', 0.7, 'lighter');
    ctx.fillStyle = '#eafffb'; ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();
    // wings / flame
    const wg = ctx.createLinearGradient(0, -18, 0, 6); wg.addColorStop(0, 'rgba(126,232,224,.9)'); wg.addColorStop(1, 'rgba(126,232,224,0)');
    ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(0, 4); ctx.quadraticCurveTo(-13, -4, -3, -19); ctx.quadraticCurveTo(2, -10, 0, 4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.quadraticCurveTo(13, -4, 4, -21); ctx.quadraticCurveTo(-2, -10, 0, 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(-1.6, -1, 1.1, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(1.8, -1, 1.1, 0, Math.PI * 2); ctx.fill();
    if (fx) fx.lights.push({ x: wx, y: wy - 64, r: 115, c: '#7ee8e0', i: 0.24 + 0.05 * Math.sin(time * 3) });
    ctx.restore();
  };

  /* ── NPC ────────────────────────────────────────────────── */
  art.drawNPC = function (ctx, npc, time, fx, marker) {
    const w = iso(npc.x, npc.y);
    ctx.save(); ctx.translate(w.x, w.y);
    art.shadow(ctx, 0, 2, 18, 8, 0.4);
    const bob = Math.sin(time * 1.7 + npc.x) * 1.2;
    if (npc.id === 'aldric') {
      // robe
      const g = ctx.createLinearGradient(-18, -70, 16, 0); g.addColorStop(0, '#5e4b72'); g.addColorStop(0.5, '#392c4a'); g.addColorStop(1, '#1e1830');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-10, -54 + bob); ctx.quadraticCurveTo(-22, -24, -19, -1); ctx.lineTo(17, -1); ctx.quadraticCurveTo(20, -26, 10, -54 + bob); ctx.closePath(); ctx.fill();
      // stole
      ctx.fillStyle = '#a88a4e'; ctx.beginPath(); ctx.moveTo(-4, -54 + bob); ctx.lineTo(2, -54 + bob); ctx.lineTo(5, -6); ctx.lineTo(-1, -6); ctx.closePath(); ctx.fill();
      // embroidery
      ctx.strokeStyle = 'rgba(230,194,122,.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-14, -22); ctx.lineTo(-7, -14); ctx.lineTo(-12, -8); ctx.moveTo(13, -30); ctx.lineTo(7, -22); ctx.stroke();
      // cloak mantle
      ctx.fillStyle = '#493b5c'; ctx.beginPath(); ctx.moveTo(-15, -56 + bob); ctx.quadraticCurveTo(0, -66 + bob, 15, -56 + bob); ctx.lineTo(11, -44 + bob); ctx.lineTo(-11, -44 + bob); ctx.closePath(); ctx.fill();
      // hood & face
      ctx.fillStyle = '#322843'; ctx.beginPath(); ctx.arc(0, -66 + bob, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c9a383'; ctx.beginPath(); ctx.ellipse(0, -64 + bob, 8, 9.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#352c3d'; ctx.beginPath(); ctx.arc(0, -67 + bob, 12.5, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(13, -66 + bob, 10, -60 + bob); ctx.quadraticCurveTo(0, -70 + bob, -10, -60 + bob); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ece3d2'; ctx.beginPath(); ctx.moveTo(-7, -58 + bob); ctx.quadraticCurveTo(0, -44 + bob, 7, -58 + bob); ctx.quadraticCurveTo(0, -55 + bob, -7, -58 + bob); ctx.fill();
      ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(-3.4, -65 + bob, 1.1, 0, Math.PI * 2); ctx.arc(3.4, -65 + bob, 1.1, 0, Math.PI * 2); ctx.fill();
      // staff
      ctx.strokeStyle = '#6b5234'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(20, 2); ctx.lineTo(23, -70 + bob); ctx.stroke();
      ctx.strokeStyle = '#8d7046'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(23, -76 + bob, 7, 0.5, 4.8); ctx.stroke();
      art.glow(ctx, 23, -77 + bob, 22, '#ffd27a', 0.35 + 0.08 * Math.sin(time * 2.5), 'lighter');
      ctx.fillStyle = '#ffe6a6'; ctx.beginPath(); ctx.arc(23, -77 + bob, 3.5, 0, Math.PI * 2); ctx.fill();
      if (fx) fx.lights.push({ x: w.x + 23, y: w.y - 76, r: 90, c: '#ffcf87', i: 0.24 });
    } else {
      // Mira — merchant
      ctx.fillStyle = '#3a2f4b'; ctx.beginPath(); ctx.moveTo(-11, -50 + bob); ctx.quadraticCurveTo(-19, -20, -15, -2); ctx.lineTo(15, -2); ctx.quadraticCurveTo(18, -22, 11, -50 + bob); ctx.closePath(); ctx.fill();
      // apron
      ctx.fillStyle = '#d8c6a4'; ctx.beginPath(); ctx.moveTo(-9, -42 + bob); ctx.lineTo(9, -42 + bob); ctx.lineTo(12, -6); ctx.lineTo(-12, -6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a98b5e'; ctx.fillRect(-9, -27 + bob, 19, 3);
      // bag
      ctx.fillStyle = '#6d4b2f'; art.roundRect(ctx, -24, -34 + bob, 16, 16, 5); ctx.fill(); ctx.strokeStyle = '#c9a159'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-24, -26 + bob); ctx.lineTo(-8, -26 + bob); ctx.stroke();
      // scarf
      ctx.fillStyle = '#3f8b7d'; ctx.beginPath(); ctx.ellipse(0, -50 + bob, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
      // head
      ctx.fillStyle = '#e0ae84'; ctx.beginPath(); ctx.ellipse(0, -62 + bob, 10.5, 11.5, 0, 0, Math.PI * 2); ctx.fill();
      // hair
      ctx.fillStyle = '#8b3d2b'; ctx.beginPath(); ctx.arc(0, -65 + bob, 12, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(14, -60 + bob, 12, -52 + bob); ctx.quadraticCurveTo(8, -62 + bob, 0, -60 + bob); ctx.quadraticCurveTo(-9, -63 + bob, -12, -50 + bob); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8b3d2b'; ctx.beginPath(); ctx.arc(-12, -58 + bob, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2a1c1c'; ctx.beginPath(); ctx.arc(-3.6, -62 + bob, 1.3, 0, Math.PI * 2); ctx.arc(3.8, -62 + bob, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b4553f'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-3, -56 + bob); ctx.quadraticCurveTo(0, -54 + bob, 3.5, -56.5 + bob); ctx.stroke();
      ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(8, -54 + bob, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    // quest marker
    if (marker) {
      const my = -104 + Math.sin(time * 2.4) * 4;
      art.glow(ctx, 0, my, 20, marker === '!' ? '#ffd45c' : '#7ee8e0', 0.35, 'lighter');
      ctx.save(); ctx.translate(0, my); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = marker === '!' ? '#ffd45c' : '#7ee8e0'; ctx.fillRect(-7, -7, 14, 14); ctx.strokeStyle = 'rgba(20,16,10,.85)'; ctx.lineWidth = 2; ctx.strokeRect(-7, -7, 14, 14); ctx.restore();
      ctx.fillStyle = '#1a140c'; ctx.font = '900 15px Cinzel, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(marker, 0, my + 1);
    }
    // name plate
    ctx.font = '600 12px Cinzel, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const label = npc.id === 'aldric' ? 'Mistrz Aldric' : 'Mira';
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.strokeText(label, 0, 22); ctx.fillStyle = '#f2e3c2'; ctx.fillText(label, 0, 22);
    ctx.restore();
  };

  /* ── Przeciwnicy ────────────────────────────────────────── */
  const enemyColors = (e) => e.def.colors || { body: '#888', dark: '#222', cloth: '#444', glow: '#fff' };

  function knight(ctx, e, time, c, sc) {
    const bob = Math.sin(time * 6 + e.seed * 9) * 1.2, wind = e.state === 'windup' ? 1 : 0;
    const walk = e.moving ? Math.sin(time * 10 + e.seed * 4) * 4 : 0;
    const heroSkel = e.type === 'skeleton' || e.type === 'boneArcher';
    // legs
    ctx.fillStyle = heroSkel ? c.dark : c.cloth; roundRect(ctx, -8, -24 + bob, 7, 23 + walk * 0.2, 3); ctx.fill(); roundRect(ctx, 2, -24 + bob, 7, 23 - walk * 0.2, 3); ctx.fill();
    ctx.fillStyle = c.dark; roundRect(ctx, -10, -4 + walk * 0.5, 10, 6, 2); ctx.fill(); roundRect(ctx, 1, -4 - walk * 0.5, 10, 6, 2); ctx.fill();
    // torso
    ctx.fillStyle = c.cloth; ctx.beginPath(); ctx.moveTo(-11, -48 + bob); ctx.lineTo(11, -48 + bob); ctx.lineTo(9, -22 + bob); ctx.lineTo(-9, -22 + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.body; ctx.beginPath(); ctx.moveTo(-9, -46 + bob); ctx.lineTo(0, -50 + bob); ctx.lineTo(9, -46 + bob); ctx.lineTo(6, -28 + bob); ctx.lineTo(0, -24 + bob); ctx.lineTo(-6, -28 + bob); ctx.closePath(); ctx.fill();
    // skeleton ribs
    if (heroSkel) {
      ctx.strokeStyle = c.dark; ctx.lineWidth = 1.1;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-6, -42 + bob + i * 5); ctx.lineTo(6, -42 + bob + i * 5); ctx.stroke(); }
    } else {
      ctx.fillStyle = c.dark; ctx.fillRect(-9, -38 + bob, 18, 4); ctx.fillStyle = c.glow; ctx.beginPath(); ctx.arc(0, -36 + bob, 3, 0, Math.PI * 2); ctx.fill();
    }
    // pauldrons
    ctx.fillStyle = c.body; ctx.beginPath(); ctx.ellipse(-12, -45 + bob, 7, 6, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(12, -45 + bob, 7, 6, 0.3, 0, Math.PI * 2); ctx.fill();
    // head
    const hy = -59 + bob;
    if (heroSkel) {
      ctx.fillStyle = c.body; ctx.beginPath(); ctx.arc(0, hy, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-5, hy + 2, 10, 6);
      ctx.fillStyle = '#15131a'; ctx.beginPath(); ctx.ellipse(-3, hy - 1, 2.2, 2.8, 0.2, 0, Math.PI * 2); ctx.ellipse(3, hy - 1, 2.2, 2.8, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.glow; ctx.beginPath(); ctx.arc(-3, hy - 1, 1, 0, Math.PI * 2); ctx.arc(3, hy - 1, 1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.dark; ctx.fillRect(-2, hy + 4, 1, 3); ctx.fillRect(1, hy + 4, 1, 3);
    } else {
      ctx.fillStyle = c.body; ctx.beginPath(); ctx.arc(0, hy, 8.5, Math.PI, Math.PI * 2); ctx.lineTo(8, hy + 8); ctx.lineTo(-8, hy + 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#111018'; ctx.fillRect(-7, hy - 1, 14, 4); ctx.fillStyle = c.glow; ctx.beginPath(); ctx.ellipse(-3.2, hy + 1, 1.8, 1.2, 0, 0, Math.PI * 2); ctx.ellipse(3.2, hy + 1, 1.8, 1.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = c.glow; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, hy - 8); ctx.lineTo(0, hy - 14); ctx.stroke();
    }
    // weapon
    if (e.def.weapon === 'bow') {
      ctx.save(); ctx.translate(14, -36 + bob); ctx.rotate(wind ? -0.25 : 0);
      ctx.strokeStyle = '#8d6d42'; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(0, 0, 14, -1.25, 1.25); ctx.stroke();
      ctx.strokeStyle = 'rgba(230,225,205,.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(4.6, -13.3); ctx.lineTo(wind ? -8 : 4.6, 0); ctx.lineTo(4.6, 13.3); ctx.stroke();
      if (wind) { ctx.strokeStyle = c.glow; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(18, 0); ctx.stroke(); }
      ctx.restore();
    } else {
      ctx.save(); ctx.translate(13, -40 + bob); ctx.rotate(wind ? -2.0 : -0.45);
      ctx.strokeStyle = c.dark; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(8, 8); ctx.stroke();
      if (e.def.weapon === 'claws') {
        ctx.strokeStyle = c.glow; ctx.lineWidth = 2.2;
        for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(7 + i * 3, 7); ctx.lineTo(20 + i * 4, 15 + i * 2); ctx.stroke(); }
      } else {
        ctx.fillStyle = '#8a8e99'; ctx.fillRect(9, 10, 3, 28); ctx.beginPath(); ctx.moveTo(9, 38); ctx.lineTo(12, 38); ctx.lineTo(10.5, 45); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#c9a159'; ctx.fillRect(5, 8, 11, 3);
        if (wind) { ctx.strokeStyle = c.glow; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(10.5, 12); ctx.lineTo(10.5, 42); ctx.stroke(); }
      }
      ctx.restore();
    }
    if (wind) { art.glow(ctx, 0, -38, 42, '#ff6a4a', 0.35, 'lighter'); }
  }

  function mage(ctx, e, time, c, sc) {
    const bob = Math.sin(time * 2.6 + e.seed * 8) * 3, wind = e.state === 'windup';
    // shadowy base
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 1, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
    // robe
    const g = ctx.createLinearGradient(0, -56, 0, -4); g.addColorStop(0, c.cloth); g.addColorStop(1, c.dark);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-12, -50 + bob); ctx.quadraticCurveTo(-24, -30 + bob, -18, -4 + bob); ctx.lineTo(-9, -10 + bob); ctx.lineTo(-3, -3 + bob); ctx.lineTo(3, -11 + bob); ctx.lineTo(9, -4 + bob); ctx.lineTo(18, -6 + bob); ctx.quadraticCurveTo(22, -32 + bob, 12, -50 + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.cloth; ctx.beginPath(); ctx.moveTo(-15, -36 + bob); ctx.quadraticCurveTo(-28, -46 + bob, -24, -22 + bob); ctx.quadraticCurveTo(-17, -26 + bob, -12, -28 + bob); ctx.closePath(); ctx.fill();
    // hood
    ctx.fillStyle = c.cloth; ctx.beginPath(); ctx.arc(0, -60 + bob, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.dark; ctx.beginPath(); ctx.ellipse(1, -59 + bob, 8.5, 10, 0, 0, Math.PI * 2); ctx.fill();
    // eyes
    const eg = wind ? 1 : 0.7;
    art.glow(ctx, 1, -60 + bob, wind ? 26 : 14, c.glow, 0.5 * eg, 'lighter');
    ctx.fillStyle = c.glow; ctx.beginPath(); ctx.ellipse(-2.5, -60 + bob, 2.2, 1.5, 0, 0, Math.PI * 2); ctx.ellipse(4.5, -60 + bob, 2.2, 1.5, 0, 0, Math.PI * 2); ctx.fill();
    // orb in chest / belt
    ctx.strokeStyle = rgba(c.glow, 0.6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, -36 + bob, 4, 0, Math.PI * 2); ctx.stroke();
    // staff
    ctx.strokeStyle = '#3d3141'; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(20, -4 + bob); ctx.lineTo(23, -58 + bob); ctx.stroke();
    ctx.strokeStyle = c.body; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(23, -63 + bob, 6, 0.3, 5.4); ctx.stroke();
    art.glow(ctx, 23, -64 + bob, wind ? 36 : 17, c.glow, wind ? 0.75 : 0.5, 'lighter');
    ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(23, -64 + bob, wind ? 5 : 3.5, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    if (wind) art.glow(ctx, 0, -42, 44, '#ff6a4a', 0.22, 'lighter');
  }

  function beast(ctx, e, time, c, sc) {
    const walk = e.moving ? Math.sin(time * 12 + e.seed * 4) : Math.sin(time * 2.5 + e.seed) * 1.2, wind = e.state === 'windup';
    const crouch = wind ? 3 : 0;
    // tail
    ctx.strokeStyle = c.dark; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-17, -22 + crouch); ctx.quadraticCurveTo(-32, -34 + Math.sin(time * 3 + e.seed) * 5, -36, -20 + crouch); ctx.stroke();
    // legs
    ctx.strokeStyle = c.dark; ctx.lineWidth = 5;
    for (const [lx, ph] of [[-12, 0], [-6, 1], [9, 1], [15, 0]]) { const sw = Math.sin(time * 12 + ph * Math.PI + e.seed * 4) * (e.moving ? 4 : 0.5); ctx.beginPath(); ctx.moveTo(lx, -17 + crouch); ctx.lineTo(lx + sw, -2); ctx.stroke(); }
    // body
    const g = ctx.createLinearGradient(0, -36, 0, -10); g.addColorStop(0, c.body); g.addColorStop(1, c.dark);
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(-2, -25 + crouch, 21, 12, -0.08, 0, Math.PI * 2); ctx.fill();
    // spikes / fur
    ctx.fillStyle = c.dark; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-15 + i * 8, -34 + crouch); ctx.lineTo(-11 + i * 8, -43 + crouch + (i % 2) * 3); ctx.lineTo(-6 + i * 8, -34 + crouch); ctx.closePath(); ctx.fill(); }
    // head
    ctx.save(); ctx.translate(18 + (wind ? 3 : 0), -32 + crouch); ctx.rotate(wind ? -0.25 : 0.05);
    ctx.fillStyle = c.body; ctx.beginPath(); ctx.ellipse(7, 0, 13, 9.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(2, -7); ctx.lineTo(5, -19); ctx.lineTo(11, -8); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(11, -7); ctx.lineTo(16, -17); ctx.lineTo(18, -6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.dark; ctx.beginPath(); ctx.ellipse(18, 2, 4, 3.2, 0, 0, Math.PI * 2); ctx.fill();
    art.glow(ctx, 10, -2, 12, c.glow, wind ? 0.6 : 0.35, 'lighter');
    ctx.fillStyle = c.glow; ctx.beginPath(); ctx.ellipse(10, -3, 2.4, 1.6, 0.25, 0, Math.PI * 2); ctx.fill();
    if (wind) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(15 + i * 2, 4); ctx.lineTo(20 + i * 2, 8); ctx.stroke(); } }
    ctx.restore();
    if (wind) art.glow(ctx, 0, -26, 46, '#ff6a4a', 0.3, 'lighter');
  }

  function brute(ctx, e, time, c, sc) {
    const bob = Math.sin(time * 2 + e.seed * 5) * 2, wind = e.state === 'windup', walk = e.moving ? Math.sin(time * 5 + e.seed) * 3 : 0;
    // legs
    ctx.fillStyle = c.dark; roundRect(ctx, -17, -24 + bob, 14, 24 + walk * 0.4, 5); ctx.fill(); roundRect(ctx, 3, -24 + bob, 14, 24 - walk * 0.4, 5); ctx.fill();
    // torso
    const g = ctx.createLinearGradient(-24, -62, 24, -18); g.addColorStop(0, c.body); g.addColorStop(1, c.dark);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-24, -56 + bob); ctx.quadraticCurveTo(0, -68 + bob, 24, -56 + bob); ctx.lineTo(19, -22 + bob); ctx.lineTo(-19, -22 + bob); ctx.closePath(); ctx.fill();
    // cracks / core
    ctx.strokeStyle = c.glow; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-8, -52 + bob); ctx.lineTo(-2, -43 + bob); ctx.lineTo(-8, -35 + bob); ctx.lineTo(0, -27 + bob); ctx.moveTo(8, -48 + bob); ctx.lineTo(3, -40 + bob); ctx.lineTo(10, -31 + bob); ctx.stroke();
    art.glow(ctx, 0, -40 + bob, 28, c.glow, 0.24 + 0.08 * Math.sin(time * 3), 'lighter');
    // arms
    for (const s of [-1, 1]) {
      const raise = wind ? -1.2 : 0.15 + Math.sin(time * 2 + s) * 0.06;
      ctx.save(); ctx.translate(s * 24, -52 + bob); ctx.rotate(s * raise);
      ctx.fillStyle = s < 0 ? c.dark : c.body; roundRect(ctx, -9, 0, 18, 36, 8); ctx.fill();
      ctx.fillStyle = c.dark; ctx.beginPath(); ctx.arc(0, 35, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.cloth; ctx.fillRect(-8, 8, 16, 5);
      ctx.restore();
    }
    // head
    ctx.fillStyle = c.body; roundRect(ctx, -10, -76 + bob, 20, 17, 6); ctx.fill();
    ctx.fillStyle = c.cloth; ctx.beginPath(); ctx.moveTo(-11, -73 + bob); ctx.lineTo(0, -82 + bob); ctx.lineTo(11, -73 + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.glow; ctx.beginPath(); ctx.ellipse(-4, -66 + bob, 2.6, 1.7, 0, 0, Math.PI * 2); ctx.ellipse(4, -66 + bob, 2.6, 1.7, 0, 0, Math.PI * 2); ctx.fill();
    if (wind) art.glow(ctx, 0, -46, 60, '#ff6a4a', 0.3, 'lighter');
  }

  function plant(ctx, e, time, c, sc) {
    const bob = Math.sin(time * 2.8 + e.seed * 7) * 2.5, wind = e.state === 'windup', sway = Math.sin(time * 3 + e.seed) * 0.12;
    // tendrils
    ctx.strokeStyle = c.dark; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(i * 6, -14 + bob);
      ctx.quadraticCurveTo(i * 10 + Math.sin(time * 5 + i + e.seed) * 6, -5, i * 14, 0); ctx.stroke();
    }
    // leaves / fronds
    ctx.save(); ctx.rotate(sway);
    for (const s of [-1, 1]) {
      ctx.fillStyle = c.dark; ctx.beginPath(); ctx.moveTo(0, -34 + bob); ctx.quadraticCurveTo(s * 24, -58 + bob, s * 38, -36 + bob); ctx.quadraticCurveTo(s * 20, -36 + bob, 0, -24 + bob); ctx.closePath(); ctx.fill();
      ctx.fillStyle = c.cloth; ctx.beginPath(); ctx.moveTo(4, -34 + bob); ctx.quadraticCurveTo(s * 24, -49 + bob, s * 32, -35 + bob); ctx.quadraticCurveTo(s * 17, -34 + bob, 4, -26 + bob); ctx.closePath(); ctx.fill();
    }
    // bulb body
    const g = ctx.createRadialGradient(-5, -39 + bob, 2, 0, -32 + bob, 22); g.addColorStop(0, c.body); g.addColorStop(1, c.dark);
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -32 + bob, 17, 19, 0, 0, Math.PI * 2); ctx.fill();
    // thorns
    ctx.fillStyle = c.glow; for (let i = 0; i < 5; i++) { const a = -2.5 + i * 0.62; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 15, -32 + bob + Math.sin(a) * 17); ctx.lineTo(Math.cos(a) * 23, -32 + bob + Math.sin(a) * 25); ctx.lineTo(Math.cos(a + 0.2) * 14, -32 + bob + Math.sin(a + 0.2) * 16); ctx.closePath(); ctx.fill(); }
    // maw / eyes
    art.glow(ctx, 0, -33 + bob, wind ? 34 : 22, c.glow, wind ? 0.65 : 0.4, 'lighter');
    ctx.fillStyle = '#0f1a14'; ctx.beginPath(); ctx.ellipse(0, -29 + bob, 10, wind ? 8 : 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.glow; ctx.beginPath(); ctx.arc(-6, -37 + bob, 2.2, 0, Math.PI * 2); ctx.arc(6, -37 + bob, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4ffcf'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-8 + i * 5, -33 + bob); ctx.lineTo(-5.5 + i * 5, -27 + bob); ctx.lineTo(-3 + i * 5, -33 + bob); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    if (wind) art.glow(ctx, 0, -32, 48, '#ff6a4a', 0.28, 'lighter');
  }

  art.drawEnemy = function (ctx, e, fx, time) {
    if (e.dead) return;
    const w = iso(e.x, e.y);
    const c = enemyColors(e);
    const elite = e.elite ? 1.18 : 1;
    const sc = (e.def.scale || 1) * elite;
    ctx.save(); ctx.translate(w.x, w.y);
    art.shadow(ctx, 0, 2, 19 * sc, 8 * sc, 0.4);
    if (e.elite) { art.glow(ctx, 0, -34 * sc, 46 * sc, '#ffcf6a', 0.2 + 0.06 * Math.sin(time * 3), 'lighter'); }
    ctx.scale((e.lookX >= 0 ? 1 : -1) * sc, sc);
    const look = e.def.look;
    if (look === 'knight') knight(ctx, e, time, c, sc);
    else if (look === 'mage') mage(ctx, e, time, c, sc);
    else if (look === 'beast') beast(ctx, e, time, c, sc);
    else if (look === 'brute') brute(ctx, e, time, c, sc);
    else plant(ctx, e, time, c, sc);
    ctx.restore();
    // elite crown + stun stars
    if (e.elite) {
      ctx.save(); ctx.translate(w.x, w.y - 78 * sc);
      ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-9, -8); ctx.lineTo(-4, -4); ctx.lineTo(0, -10); ctx.lineTo(4, -4); ctx.lineTo(9, -8); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    if (e.stun > 0) {
      for (let i = 0; i < 3; i++) { const a = time * 4 + i * 2.094; ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.arc(w.x + Math.cos(a) * 15, w.y - 62 * sc + Math.sin(a) * 4, 2.2, 0, Math.PI * 2); ctx.fill(); }
    }
    if (e.burn > 0) {
      for (let i = 0; i < 2; i++) { const s = (time * 2 + i * 0.5 + e.seed) % 1; ctx.fillStyle = `rgba(255,${120 + i * 50},40,${1 - s})`; ctx.beginPath(); ctx.arc(w.x + Math.sin(e.seed * 9 + i * 3) * 10, w.y - 18 - s * 36 * sc, 3 * (1 - s * 0.5), 0, Math.PI * 2); ctx.fill(); }
    }
    if (fx && e.state === 'windup' && e.windup > 0) fx.lights.push({ x: w.x, y: w.y - 28 * sc, r: 60, c: '#ff6a4a', i: 0.12 });
  };

  art.drawEnemyBar = function (ctx, e) {
    if (e.boss || e.dead) return;
    const w = iso(e.x, e.y), sc = (e.def.scale || 1) * (e.elite ? 1.18 : 1);
    const bw = e.elite ? 54 : 38, bh = 5, bx = w.x - bw / 2, by = w.y - 82 * sc - (e.elite ? 8 : 0);
    ctx.fillStyle = 'rgba(8,8,14,.8)'; art.roundRect(ctx, bx - 1.5, by - 1.5, bw + 3, bh + 3, 2.5); ctx.fill();
    const ratio = Math.max(0, e.hp / e.maxHp);
    const g = ctx.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, e.elite ? '#ffcf5c' : '#e2524a'); g.addColorStop(1, e.elite ? '#ff9a3c' : '#ff8a5c');
    ctx.fillStyle = g; art.roundRect(ctx, bx, by, Math.max(1, bw * ratio), bh, 2); ctx.fill();
    if (e.elite) { ctx.fillStyle = '#ffe6a8'; ctx.font = '700 10px Cinzel, serif'; ctx.textAlign = 'center'; ctx.fillText('WYBORZEC', w.x, by - 5); }
  };
})();
