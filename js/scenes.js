/* Pikselowe Krainy — scene orchestration, animated combat layer and sprite thumbnails. */
(function () {
  const PX = window.PX, BD = window.BD, DATA = window.DATA;
  if (!PX || !BD) { console.error('Brak modułów graficznych (pixel/backdrops).'); return; }

  const W = 512, H = 176;
  const clamp01 = v => Math.max(0, Math.min(1, v));

  function entityMeta(e) {
    const size = PX.spriteSize(e.sprite);
    let scale = (e.scale || 2) * 1.3;
    if (e.sprite === 'dragon') scale = 3.0;
    if (e.sprite === 'golem' && e.king) scale *= 1.15;
    if (e.sprite === 'slime') scale *= 1.1;
    scale = Math.min(scale, 112 / size.h);
    return { size, scale, override: e.tint || (e.king ? 'king' : undefined) };
  }

  function drawBar(g, x, y, w, h, frac, main, hi) {
    g.fillStyle = 'rgba(12,9,22,.88)'; g.fillRect(x - 1, y - 1, w + 2, h + 2);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(12,9,22,.94)'; g.fillRect(x + 1, y + 1, w - 2, h - 2);
    const iw = Math.max(0, Math.round((w - 2) * clamp01(frac)));
    if (iw > 0) {
      g.fillStyle = main; g.fillRect(x + 1, y + 1, iw, h - 2);
      g.fillStyle = hi; g.fillRect(x + 1, y + 1, iw, Math.max(2, Math.floor(h / 3)));
    }
  }

  function label(g, text, x, y, color, size, align) {
    g.save();
    g.font = '700 ' + (size || 11) + 'px "Pixelify Sans", "Manrope", system-ui, sans-serif';
    g.textAlign = align || 'center';
    g.textBaseline = 'alphabetic';
    g.lineJoin = 'round';
    g.lineWidth = 3.5; g.strokeStyle = 'rgba(11,8,21,.88)';
    g.strokeText(text, x, y);
    g.fillStyle = color || '#fff4df';
    g.fillText(text, x, y);
    g.restore();
  }

  /* ---------- combat scene dynamic layer ---------- */
  function combatFrame(g, now, env) {
    const b = env && env.battle;
    if (!b) return;
    const nowMs = performance.now();
    const baseY = 158;

    // soft moonlight / fireflies glow near arena floor for cohesion
    PX.glow(g, 256, 148, 190, '#ffcf8a', 0.06);

    // ----- enemy (right) -----
    if (b.enemy) {
      const e = b.enemy;
      const meta = entityMeta(e);
      const sz = meta.size;
      const topY = baseY - sz.h * meta.scale - 13;
      if (b.active) {
        let lunge = 0;
        if (b.enemyAtkAt) {
          const k = (nowMs - b.enemyAtkAt) / 290;
          if (k >= 0 && k < 1) lunge = Math.sin(Math.PI * k);
        }
        const ex = 362 - lunge * 28;
        PX.ell(g, 362, baseY + 3, Math.max(20, sz.w * meta.scale * 0.42), Math.max(5, sz.h * meta.scale * 0.11), 'rgba(0,0,0,.36)');
        let spawn = 1;
        if (b.spawnAt) spawn = clamp01((nowMs - b.spawnAt) / 260);
        const flash = b.enemyFlashAt ? Math.max(0, 1 - (nowMs - b.enemyFlashAt) / 170) : 0;
        const sc = meta.scale * (0.72 + 0.28 * spawn);
        const bob = Math.sin(now * 2.1 + 1.2) * 1.3;
        g.save();
        g.globalAlpha = 0.2 + 0.8 * spawn;
        PX.drawSprite(g, e.sprite, ex - lunge * 6, baseY + bob, { facing: -1, scale: sc, override: meta.override, flash });
        g.restore();
        drawBar(g, 362 - 46, topY, 92, 8, b.enemyHpFrac, '#e2556b', '#ffa1ad');
        label(g, (e.boss ? '★ ' : '') + e.name + ' · Lv.' + e.lvl, 362, topY - 5, e.boss ? '#ffd27a' : '#f7efe2', 11);
      } else {
        label(g, b.idleText || 'Szukam przeciwnika…', 362, 122, '#d9c9f2', 11);
      }
    }

    // ----- hero (left) -----
    let hx = 146;
    let atkH = 0;
    if (b.heroAtkAt) {
      const k = (nowMs - b.heroAtkAt) / 280;
      if (k >= 0 && k < 1) atkH = Math.sin(Math.PI * k);
    }
    hx += atkH * 32;
    PX.ell(g, 146, baseY + 3, 28, 7, 'rgba(0,0,0,.36)');
    const hFlash = b.heroFlashAt ? Math.max(0, 1 - (nowMs - b.heroFlashAt) / 190) : 0;
    PX.drawHero(g, hx, baseY, { facing: 1, tool: 'sword', t: now, bob: Math.sin(now * 2.2) * 0.9, flash: hFlash });
    if (atkH > 0.04) {
      g.save(); g.globalAlpha = atkH * 0.95;
      PX.line(g, hx + 24, 118, hx + 52, 110 + atkH * 8, '#ffffff', 3);
      PX.line(g, hx + 26, 128, hx + 58, 124, '#ffe3a0', 2.2);
      PX.line(g, hx + 31, 136, hx + 54, 140, '#ffd27a', 1.5);
      g.restore();
    }
    drawBar(g, 146 - 42, 88, 84, 8, b.heroHpFrac, '#4fb56a', '#a7ecad');
    label(g, 'Bohater', 146, 83, '#eaf6e6', 11);

    // ----- kill burst -----
    if (b.killedAt) {
      const k = (nowMs - b.killedAt) / 420;
      if (k >= 0 && k < 1) {
        g.save(); g.globalAlpha = 1 - k;
        const cx = 362, cy = 120, r0 = 8 + k * 34, r1 = 14 + k * 46;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + 0.3;
          PX.line(g, cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, i % 2 ? '#ffe3a0' : '#fff7dd', 2.5);
        }
        g.restore();
      }
    }

    // ----- floating damage / heal texts -----
    const texts = b.texts || [];
    for (let i = 0; i < texts.length; i++) {
      const t = texts[i];
      const age = nowMs - t.at;
      if (age < 0 || age > 1050) continue;
      const k = age / 1050;
      g.save();
      g.globalAlpha = Math.max(0, 1 - k * k);
      label(g, t.text, t.x, t.y - k * 36, t.color || '#ffffff', t.big ? 19 : 15);
      g.restore();
    }
  }

  ['combat_forest', 'combat_cave', 'combat_swamp', 'combat_ruins'].forEach(key => { BD.dynamic[key] = combatFrame; });

  /* ---------- public API ---------- */
  function spriteThumb(canvas, enemy) {
    if (!canvas || !enemy) return;
    const g = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    g.clearRect(0, 0, w, h);
    g.imageSmoothingEnabled = false;
    const meta = entityMeta(enemy);
    const sc = Math.min((w - 10) / meta.size.w, (h - 12) / meta.size.h);
    const cx = w / 2, baseY = h - 6;
    PX.ell(g, cx, baseY - 1, Math.min(w * 0.3, meta.size.w * sc * 0.46), Math.max(3, h * 0.055), 'rgba(0,0,0,.3)');
    PX.drawSprite(g, enemy.sprite, cx, baseY, { facing: 1, scale: sc, override: meta.override });
  }

  function mount(canvas, getEnv) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const cache = {};
    function getStatic(key) {
      if (!cache[key]) {
        const c = document.createElement('canvas'); c.width = W; c.height = H;
        const cg = c.getContext('2d'); cg.imageSmoothingEnabled = false;
        try { if (BD.static[key]) BD.static[key](cg); } catch (err) { console.error('scene static', key, err); }
        cache[key] = c;
      }
      return cache[key];
    }
    function frame() {
      let env = null;
      try { env = getEnv ? getEnv() : { scene: 'camp' }; } catch (err) { console.error(err); env = { scene: 'camp' }; }
      const key = BD.static[env.scene] ? env.scene : 'camp';
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(getStatic(key), 0, 0);
      const now = performance.now() / 1000;
      const dyn = BD.dynamic[key];
      if (dyn) {
        try { dyn(ctx, now, env); } catch (err) { console.error('scene dynamic', key, err); BD.dynamic[key] = null; }
      }
      const amb = BD.ambient[key];
      if (amb) {
        try { amb(ctx, now, env); } catch (err) { console.error('scene ambient', key, err); BD.ambient[key] = null; }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  window.Scenes = { mount, spriteThumb, entityMeta };
})();
