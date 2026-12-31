/* Korona Cieni — efekty, pociski, przedmioty, telegrafy */
(function () {
  const CG = (window.CG = window.CG || {});
  const art = CG.art;
  const { iso, rgba, roundRect } = art;

  function gridPoly(ctx, pts) {
    ctx.beginPath();
    pts.forEach((p, i) => { const w = iso(p[0], p[1]); i ? ctx.lineTo(w.x, w.y) : ctx.moveTo(w.x, w.y); });
    ctx.closePath();
  }
  function wedgePts(x, y, dirX, dirY, halfArc, range, inner = 0) {
    const a0 = Math.atan2(dirY, dirX), pts = [];
    const n = 12;
    if (inner > 0) { for (let i = 0; i <= n; i++) { const a = a0 - halfArc + i / n * 2 * halfArc; pts.push([x + Math.cos(a) * inner, y + Math.sin(a) * inner]); } for (let i = n; i >= 0; i--) { const a = a0 - halfArc + i / n * 2 * halfArc; pts.push([x + Math.cos(a) * range, y + Math.sin(a) * range]); } }
    else { pts.push([x, y]); for (let i = 0; i <= n; i++) { const a = a0 - halfArc + i / n * 2 * halfArc; pts.push([x + Math.cos(a) * range, y + Math.sin(a) * range]); } }
    return pts;
  }
  art.wedgePts = wedgePts;
  art.rectPts = function (x, y, dirX, dirY, length, width) {
    const nx = -dirY, ny = dirX, hw = width / 2;
    return [[x + nx * hw, y + ny * hw], [x + dirX * length + nx * hw, y + dirY * length + ny * hw], [x + dirX * length - nx * hw, y + dirY * length - ny * hw], [x - nx * hw, y - ny * hw]];
  };
  art.gridPoly = gridPoly;

  /* ── Telegrafy ataków ──────────────────────────────────── */
  art.drawTelegraph = function (ctx, t, time) {
    const k = Math.max(0, Math.min(1, t.t / t.duration)), col = t.color || '#ff5548';
    ctx.save();
    if (t.shape === 'circle') {
      art.groundCircle(ctx, t.x, t.y, t.r);
      ctx.fillStyle = rgba(col, 0.09 + 0.16 * k); ctx.fill();
      ctx.strokeStyle = rgba(col, 0.55 + 0.4 * k); ctx.lineWidth = 2.4 / Math.max(0.2, k); ctx.stroke();
      // inner shrink to convey timing
      art.groundCircle(ctx, t.x, t.y, t.r * (1 - k * 0.82));
      ctx.fillStyle = rgba(col, 0.12 + 0.1 * k); ctx.fill();
      ctx.strokeStyle = rgba('#ffffff', 0.22 + 0.35 * k); ctx.lineWidth = 1; ctx.stroke();
      if (k > 0.86) { art.groundCircle(ctx, t.x, t.y, t.r); ctx.fillStyle = rgba('#ffffff', (k - 0.86) * 2.2); ctx.fill(); }
    } else if (t.shape === 'cone') {
      const pts = wedgePts(t.x, t.y, t.dirX, t.dirY, t.halfArc, t.range, 0.15);
      gridPoly(ctx, pts); ctx.fillStyle = rgba(col, 0.1 + 0.15 * k); ctx.fill(); ctx.strokeStyle = rgba(col, 0.5 + 0.4 * k); ctx.lineWidth = 2; ctx.stroke();
      const a0 = Math.atan2(t.dirY, t.dirX);
      ctx.strokeStyle = rgba('#ffffff', 0.16 + 0.2 * k); ctx.lineWidth = 1;
      for (const s of [-1, 0, 1]) { const a = a0 + s * t.halfArc * 0.9, w = iso(t.x + Math.cos(a) * t.range, t.y + Math.sin(a) * t.range), o = iso(t.x, t.y); ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(w.x, w.y); ctx.stroke(); }
    } else if (t.shape === 'rect') {
      const pts = art.rectPts(t.x, t.y, t.dirX, t.dirY, t.length, t.width);
      gridPoly(ctx, pts); ctx.fillStyle = rgba(col, 0.1 + 0.13 * k); ctx.fill(); ctx.strokeStyle = rgba(col, 0.55 + 0.35 * k); ctx.lineWidth = 2; ctx.stroke();
      // arrows
      ctx.fillStyle = rgba('#ffffff', 0.2 + 0.25 * k);
      for (let i = 1; i <= 3; i++) { const p = iso(t.x + t.dirX * t.length * (i * 0.24 + k * 0.1), t.y + t.dirY * t.length * (i * 0.24 + k * 0.1)); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(1, 0.5); ctx.rotate(Math.atan2((t.dirX + t.dirY) * 0.5, t.dirX - t.dirY)); ctx.beginPath(); ctx.moveTo(-9, -5); ctx.lineTo(5, 0); ctx.lineTo(-9, 5); ctx.closePath(); ctx.fill(); ctx.restore(); }
    }
    ctx.restore();
  };

  /* ── Cięcia i pierścienie ──────────────────────────────── */
  art.drawSlash = function (ctx, s, time) {
    const k = 1 - s.life / s.maxLife, alpha = Math.sin(Math.min(1, (1 - k) * 1.25) * Math.PI * 0.5) * (1 - k * 0.4);
    const ang = Math.atan2(s.dirY, s.dirX), sweep = s.halfArc, spin = (k - 0.5) * 0.55;
    ctx.save();
    // leading edge arc
    const pts = wedgePts(s.x, s.y, s.dirX, s.dirY, sweep, s.range, 0.3 + k * 0.15);
    gridPoly(ctx, pts);
    const c = iso(s.x, s.y), edge = iso(s.x + Math.cos(ang) * s.range, s.y + Math.sin(ang) * s.range);
    const g = ctx.createLinearGradient(c.x, c.y - 20, edge.x, edge.y - 20); g.addColorStop(0, rgba(s.color || '#ffd27a', 0.05)); g.addColorStop(0.55, rgba(s.color || '#ffd27a', 0.35 * alpha)); g.addColorStop(1, rgba('#ffffff', 0.85 * alpha));
    ctx.fillStyle = g; ctx.fill();
    // bright arc line
    ctx.beginPath();
    for (let i = 0; i <= 16; i++) { const a = ang - sweep + i / 16 * 2 * sweep, rr = s.range + Math.sin(i / 16 * Math.PI) * 0.16 - k * 0.15; const w = iso(s.x + Math.cos(a) * rr, s.y + Math.sin(a) * rr); i ? ctx.lineTo(w.x, w.y - 14) : ctx.moveTo(w.x, w.y - 14); }
    ctx.strokeStyle = rgba('#fff8e0', alpha); ctx.lineWidth = 4.5 * (1 - k * 0.6) + 1.5; ctx.lineCap = 'round'; ctx.shadowColor = s.color || '#ffd27a'; ctx.shadowBlur = 16; ctx.stroke();
    // secondary inner slash
    ctx.beginPath();
    for (let i = 0; i <= 12; i++) { const a = ang - sweep * 0.8 + i / 12 * 1.6 * sweep + spin, rr = s.range * 0.72; const w = iso(s.x + Math.cos(a) * rr, s.y + Math.sin(a) * rr); i ? ctx.lineTo(w.x, w.y - 26) : ctx.moveTo(w.x, w.y - 26); }
    ctx.strokeStyle = rgba(s.color || '#ffd27a', alpha * 0.6); ctx.lineWidth = 2.4; ctx.stroke();
    ctx.restore();
  };

  art.drawRing = function (ctx, r, time) {
    const k = 1 - r.life / r.maxLife, rad = r.r0 + (r.r1 - r.r0) * (1 - Math.pow(1 - k, 2.4)), a = (1 - k) * (r.alpha || 0.9);
    ctx.save();
    art.groundCircle(ctx, r.x, r.y, rad);
    ctx.strokeStyle = rgba(r.color, a); ctx.lineWidth = (r.width || 4) * (1 - k * 0.6); ctx.stroke();
    if (r.glow !== false) { ctx.strokeStyle = rgba('#ffffff', a * 0.55); ctx.lineWidth = 1.2; ctx.stroke(); }
    if (r.fill) { art.groundCircle(ctx, r.x, r.y, rad * 0.9); ctx.fillStyle = rgba(r.color, a * 0.16); ctx.fill(); }
    ctx.restore();
  };

  /* ── Pociski ───────────────────────────────────────────── */
  art.drawProjectile = function (ctx, p, fx, time) {
    const w = iso(p.x, p.y), y = w.y - 26;
    const colors = {
      orb: ['#7ee8e0', '#d9fffb'], boneArrow: ['#d8d0ba', '#fff8e6'], spore: ['#9be86a', '#f0ffb0'], fireball: ['#ff7a2a', '#fff0a8'],
      iceShard: ['#7fd6ff', '#f0fcff'], shadowBolt: ['#c067ff', '#f3d9ff'], bossOrb: [p.color || '#ff7a4a', '#ffffff'], arrow: ['#e8d9a8', '#fffbe8']
    }[p.type] || ['#ffaa66', '#ffffff'];
    ctx.save(); ctx.translate(w.x, y);
    art.glow(ctx, 0, 0, (p.radius || 0.18) * 90 + 22, colors[0], 0.5, 'lighter');
    ctx.rotate(p.angle || 0);
    if (p.type === 'boneArrow' || p.type === 'arrow') {
      ctx.strokeStyle = '#2a2520'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(10, 0); ctx.stroke();
      ctx.strokeStyle = colors[0]; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(9, 0); ctx.stroke();
      ctx.fillStyle = colors[1]; ctx.beginPath(); ctx.moveTo(8, -4); ctx.lineTo(18, 0); ctx.lineTo(8, 4); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#c7bfa8'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-17, -4); ctx.lineTo(-17, 4); ctx.moveTo(-13, -3); ctx.lineTo(-13, 3); ctx.stroke();
    } else if (p.type === 'iceShard') {
      const g = ctx.createLinearGradient(-16, 0, 16, 0); g.addColorStop(0, rgba(colors[1], 0.2)); g.addColorStop(0.5, colors[1]); g.addColorStop(1, colors[0]);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(2, -7); ctx.lineTo(18, 0); ctx.lineTo(2, 7); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(14, 0); ctx.stroke();
    } else if (p.type === 'fireball') {
      // tail
      const tg = ctx.createLinearGradient(-36, 0, 8, 0); tg.addColorStop(0, 'rgba(255,100,30,0)'); tg.addColorStop(1, 'rgba(255,220,120,.85)');
      ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.quadraticCurveTo(-16, -10, 8, -8); ctx.quadraticCurveTo(-10, 0, 8, 8); ctx.quadraticCurveTo(-16, 10, -40, 0); ctx.fill();
      const cg = ctx.createRadialGradient(4, -2, 1, 4, 0, 12); cg.addColorStop(0, '#fffbe0'); cg.addColorStop(0.4, '#ffc04a'); cg.addColorStop(1, 'rgba(255,90,30,.2)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(4, 0, 12, 0, Math.PI * 2); ctx.fill();
    } else {
      const r = (p.radius || 0.18) * 44 + 3, g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 1, 0, 0, r);
      g.addColorStop(0, colors[1]); g.addColorStop(0.55, colors[0]); g.addColorStop(1, rgba(colors[0], 0.1));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      if (p.type === 'shadowBolt' || p.type === 'bossOrb' || p.type === 'orb') { ctx.strokeStyle = rgba(colors[1], 0.6); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2); ctx.stroke(); }
      if (p.type === 'spore') { ctx.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 3; i++) { const a = time * 5 + i * 2.1; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6, 1.4, 0, Math.PI * 2); ctx.fill(); } }
    }
    ctx.restore();
    if (fx) fx.lights.push({ x: w.x, y, r: 80, c: colors[0], i: 0.3 });
  };

  /* ── Przedmioty na ziemi ───────────────────────────────── */
  art.drawPickup = function (ctx, p, time, fx) {
    const w = iso(p.x, p.y), bob = Math.sin(time * 3.2 + p.seed * 6) * 3;
    ctx.save(); ctx.translate(w.x, w.y);
    art.shadow(ctx, 0, 2, 11, 5, 0.3);
    if (p.type === 'gold') {
      art.glow(ctx, 0, -16 + bob, 20, '#ffd166', 0.22, 'lighter');
      for (let i = 0; i < 2; i++) { ctx.fillStyle = i ? '#ffe08a' : '#c9973a'; ctx.beginPath(); ctx.ellipse(i * 4 - 2, -15 + bob - i * 4, 7.5, 4.5, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#fff1b8'; ctx.lineWidth = 1; ctx.stroke(); }
    } else if (p.type === 'potion') {
      art.glow(ctx, 0, -18 + bob, 24, '#ff6a7a', 0.26, 'lighter');
      ctx.fillStyle = '#d7e4ea'; ctx.fillRect(-2.5, -31 + bob, 5, 7);
      ctx.fillStyle = '#8c5a36'; ctx.fillRect(-3, -34 + bob, 6, 3);
      const g = ctx.createLinearGradient(-7, 0, 7, 0); g.addColorStop(0, '#a51f3a'); g.addColorStop(0.5, '#ff5c74'); g.addColorStop(1, '#c02a44');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-3, -24 + bob); ctx.quadraticCurveTo(-10, -18 + bob, -8, -8 + bob); ctx.quadraticCurveTo(0, -3 + bob, 8, -8 + bob); ctx.quadraticCurveTo(10, -18 + bob, 3, -24 + bob); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(-3, -15 + bob, 2, 4, 0.2, 0, Math.PI * 2); ctx.fill();
    } else if (p.type === 'heal') {
      art.glow(ctx, 0, -16 + bob, 26, '#8dff9a', 0.34, 'lighter');
      ctx.fillStyle = '#8dff9a'; ctx.beginPath(); ctx.arc(0, -16 + bob, 7, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-1.5, -22 + bob, 3, 12); ctx.fillRect(-6, -17.5 + bob, 12, 3);
    } else {
      const col = p.item ? CG.data.items.rarities[p.item.rarity].color : '#c68cff';
      art.glow(ctx, 0, -18 + bob, 32, col, 0.36 + 0.08 * Math.sin(time * 4), 'lighter');
      ctx.save(); ctx.translate(0, -18 + bob); ctx.rotate(time * 1.2);
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(7, 0); ctx.lineTo(0, 10); ctx.lineTo(-7, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(3, 0); ctx.lineTo(0, 6); ctx.lineTo(-3, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
      for (let i = 0; i < 3; i++) { const a = time * 2 + i * 2.094; ctx.fillStyle = rgba(col, 0.7); ctx.beginPath(); ctx.arc(Math.cos(a) * 14, -18 + bob + Math.sin(a) * 6, 1.5, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
    if (fx && p.type !== 'gold') fx.lights.push({ x: w.x, y: w.y - 16, r: 55, c: p.type === 'item' && p.item ? CG.data.items.rarities[p.item.rarity].color : '#ffd166', i: 0.22 });
  };

  /* ── Cząsteczki i liczby ───────────────────────────────── */
  art.drawParticle = function (ctx, p) {
    const a = Math.max(0, p.life / p.maxLife), s = p.size * (p.shrink === false ? 1 : (0.35 + 0.65 * a)), x = p.wx, y = p.wy - p.z;
    ctx.save();
    if (p.add !== false) ctx.globalCompositeOperation = 'lighter';
    const alpha = a * (p.alpha || 1);
    if (p.shape === 'spark') {
      ctx.strokeStyle = rgba(p.color, alpha); ctx.lineWidth = Math.max(1, s * 0.6); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - p.vx * 0.035, y + p.vy * 0.035 + p.vz * 0.02); ctx.stroke();
    } else if (p.shape === 'smoke') {
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = rgba(p.color, alpha * 0.5); ctx.beginPath(); ctx.arc(x, y, s * 2.2, 0, Math.PI * 2); ctx.fill();
    } else if (p.shape === 'diamond') {
      ctx.fillStyle = rgba(p.color, alpha); ctx.save(); ctx.translate(x, y); ctx.rotate(p.rot || 0); ctx.beginPath(); ctx.moveTo(0, -s * 1.8); ctx.lineTo(s, 0); ctx.lineTo(0, s * 1.8); ctx.lineTo(-s, 0); ctx.closePath(); ctx.fill(); ctx.restore();
    } else if (p.shape === 'leaf') {
      ctx.fillStyle = rgba(p.color, alpha); ctx.save(); ctx.translate(x, y); ctx.rotate((p.rot || 0) + (1 - a) * 4); ctx.beginPath(); ctx.ellipse(0, 0, s * 2.2, s * 0.9, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    } else {
      ctx.fillStyle = rgba(p.color, alpha); ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  art.drawFloater = function (ctx, f) {
    const a = Math.max(0, Math.min(1, f.life / (f.maxLife * 0.55))), k = 1 - f.life / f.maxLife;
    const pop = f.crit ? 1 + Math.max(0, 0.35 - k * 1.6) : 1;
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `${f.crit ? 900 : 800} ${Math.round(f.size * pop)}px Cinzel, Georgia, serif`;
    ctx.lineWidth = f.crit ? 5 : 3.6; ctx.strokeStyle = 'rgba(8,7,12,.85)'; ctx.lineJoin = 'round';
    ctx.strokeText(f.text, f.wx, f.wy - f.z);
    ctx.fillStyle = f.color; ctx.fillText(f.text, f.wx, f.wy - f.z);
    if (f.crit) { ctx.strokeStyle = rgba('#fff2c4', a * 0.8); ctx.lineWidth = 1.5; ctx.strokeText(f.text, f.wx, f.wy - f.z); }
    ctx.restore();
  };

  /* ── Wskaźnik celowania i podświetlenie interakcji ─────── */
  art.drawAim = function (ctx, gx, gy, time) {
    const w = iso(gx, gy);
    ctx.save(); ctx.translate(w.x, w.y); ctx.scale(1, 0.5); ctx.rotate(time * 0.6);
    ctx.strokeStyle = 'rgba(255,214,130,.62)'; ctx.lineWidth = 2.2;
    for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(21, 0); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  };

  art.drawInteractGlow = function (ctx, wx, wy, time) {
    ctx.save(); ctx.translate(wx, wy);
    art.glow(ctx, 0, -8, 42, '#ffe3a0', 0.2 + 0.06 * Math.sin(time * 3), 'lighter');
    ctx.strokeStyle = rgba('#ffe3a0', 0.65 + 0.2 * Math.sin(time * 3)); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 4, 27 + Math.sin(time * 2.5) * 2, 12 + Math.sin(time * 2.5), 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  };
})();
