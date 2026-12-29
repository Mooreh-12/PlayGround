/* Scene backdrops — part C: late-game battlefields (mróz, żar, gwiazdy, pustka, niebiosa, drzewo świata). */
(function () {
  const PX = window.PX;
  const BD = window.BD;
  const px = PX.px;

  function starfield(g, seed, n, maxY, palette) {
    const r = PX.rng(seed);
    for (let i = 0; i < n; i++) {
      const x = r() * 512, y = r() * maxY, s = r();
      px(g, x, y, s > 0.86 ? 2 : 1, s > 0.86 ? 2 : 1, palette[Math.floor(r() * palette.length)]);
    }
  }
  function snow(g, now, n, tint) {
    for (let i = 0; i < n; i++) {
      const sp = 0.18 + (i % 5) * 0.035;
      const y = ((now * (16 + (i % 7) * 5) + i * 29) % 190) - 12;
      const x = ((i * 67 + Math.sin(now * 0.7 + i) * 22) % 540 + 540) % 540 - 14;
      px(g, x, y, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1, tint);
    }
  }

  /* ================= MROŹNA GRAŃ / KATEDRA / PUSTKOWIA ================= */
  BD.static.combat_frost = g => {
    PX.bands(g, ['#111a3a', '#182654', '#223a72', '#31568f', '#4b7fb5', '#7fb6d6', '#b9e2ef'], 0, 106);
    starfield(g, 101, 70, 72, ['#ffffff', '#cfe9ff', '#9fd0ff']);
    // zorza
    PX.glow(g, 140, 38, 120, '#7fe6d0', 0.22);
    PX.glow(g, 310, 30, 110, '#9fb8ff', 0.2);
    for (let i = 0; i < 7; i++) {
      const y = 20 + i * 8, x = 70 + i * 52;
      px(g, x, y, 90, 2, i % 2 ? 'rgba(127,230,208,.16)' : 'rgba(159,184,255,.14)');
      px(g, x + 18, y + 2, 54, 2, 'rgba(255,255,255,.08)');
    }
    PX.glow(g, 418, 42, 58, '#dff4ff', 0.45); PX.disc(g, 418, 42, 18, '#eaf8ff'); PX.disc(g, 422, 40, 15, '#ffffff');
    // góry
    PX.poly(g, [[0, 106], [0, 78], [52, 50], [104, 82], [164, 40], [226, 86], [292, 56], [352, 88], [420, 50], [474, 80], [512, 62], [512, 106]], '#4a6b9a');
    PX.poly(g, [[52, 50], [74, 68], [58, 74], [42, 64]], '#dff4ff');
    PX.poly(g, [[164, 40], [190, 66], [170, 72], [150, 58]], '#eaf8ff');
    PX.poly(g, [[420, 50], [444, 70], [424, 76], [404, 64]], '#eaf8ff');
    PX.poly(g, [[0, 106], [0, 92], [70, 82], [140, 96], [220, 86], [300, 98], [380, 84], [460, 96], [512, 90], [512, 106]], '#6f96c2');
    // śnieżna ziemia
    px(g, 0, 106, 512, 12, '#d4ebf7'); px(g, 0, 118, 512, 22, '#b9d9ed'); px(g, 0, 140, 512, 36, '#9cc4df');
    PX.ell(g, 262, 154, 214, 22, '#c7e4f4'); PX.ell(g, 262, 155, 176, 15, '#dcf1fb');
    for (let i = 0; i < 24; i++) { const r = PX.rng(i + 41); px(g, r() * 512, 118 + r() * 50, 8 + r() * 26, 1, r() > .5 ? '#eaf8ff' : '#86b4d2'); }
    // lodowe iglice po bokach
    for (let i = 0; i < 7; i++) {
      const x = 14 + i * 16, h = 26 + (i % 4) * 15;
      PX.poly(g, [[x, 148], [x + 7, 148 - h], [x + 15, 148]], '#8fc6e2');
      PX.poly(g, [[x + 4, 148], [x + 7, 148 - h], [x + 10, 148]], '#d6f2ff');
    }
    for (let i = 0; i < 6; i++) {
      const x = 424 + i * 15, h = 30 + ((i + 2) % 4) * 14;
      PX.poly(g, [[x, 150], [x + 7, 150 - h], [x + 15, 150]], '#7fb6d6');
      PX.poly(g, [[x + 4, 150], [x + 7, 150 - h], [x + 10, 150]], '#c7e9fb');
    }
    PX.drawSpruce(g, 488, 152, 92, '#2f5f80', '#5c96b8', '#1c3e5c', '#3a4a5e', '#263444');
    PX.drawSpruce(g, 32, 150, 74, '#2f5f80', '#5c96b8', '#1c3e5c', '#3a4a5e', '#263444');
  };
  BD.ambient.combat_frost = (g, now) => {
    snow(g, now, 34, 'rgba(240,250,255,.85)');
    PX.glow(g, 70, 150, 80, '#8fe0ff', 0.08 + Math.sin(now * 1.2) * 0.02);
  };

  /* ================= ŻAROWA TWIERDZA / SPOPIELONE URWISKA ================= */
  BD.static.combat_ember = g => {
    PX.bands(g, ['#200f1f', '#341522', '#501b24', '#752a25', '#a83f28', '#d9642e', '#f2a04a'], 0, 108);
    PX.glow(g, 256, 106, 240, '#ff7a2e', 0.24);
    // dym
    for (let i = 0; i < 8; i++) PX.drawCloud(g, 20 + i * 62, 12 + (i % 3) * 12, 0.9 + (i % 2) * 0.2, '#3a2230', '#281622');
    // wulkan
    PX.poly(g, [[104, 108], [196, 44], [224, 56], [252, 50], [300, 108]], '#2f1a24');
    PX.poly(g, [[196, 44], [212, 52], [204, 58], [190, 50]], '#ffb45a');
    px(g, 202, 50, 6, 44, '#ff8a3c'); px(g, 208, 68, 4, 26, '#ffd27a'); px(g, 194, 62, 3, 34, '#f26a2e');
    PX.glow(g, 204, 48, 46, '#ffb45a', 0.5);
    PX.poly(g, [[0, 108], [0, 82], [56, 68], [110, 86], [160, 72], [230, 92], [300, 78], [370, 94], [440, 70], [512, 86], [512, 108]], '#3a1c26');
    // twierdza na horyzoncie
    px(g, 330, 58, 96, 48, '#2a1822'); px(g, 322, 52, 14, 54, '#341c26'); px(g, 420, 48, 14, 58, '#341c26');
    for (let i = 0; i < 6; i++) px(g, 326 + i * 17, 44, 9, 10, '#2a1822');
    px(g, 366, 78, 18, 28, '#150d14'); px(g, 370, 86, 10, 12, '#ff8a3c');
    px(g, 342, 68, 6, 10, '#ffb45a'); px(g, 398, 68, 6, 10, '#ffb45a'); px(g, 420, 68, 6, 10, '#ffd27a');
    // ziemia z pęknięciami lawy
    px(g, 0, 108, 512, 12, '#2c1a20'); px(g, 0, 120, 512, 22, '#22141b'); px(g, 0, 142, 512, 34, '#170e15');
    PX.ell(g, 262, 154, 214, 22, '#321c22'); PX.ell(g, 262, 155, 176, 15, '#3d2228');
    const r = PX.rng(66);
    for (let i = 0; i < 14; i++) {
      const x = 20 + r() * 470, y = 118 + r() * 46, w = 18 + r() * 42;
      px(g, x, y, w, 2, '#7a2a22'); px(g, x + 4, y, w - 10, 1, '#ff8a3c');
      if (r() > 0.5) px(g, x + w * 0.4, y - 4, 2, 6, '#ffb45a');
    }
    // bazaltowe słupy
    for (let i = 0; i < 5; i++) { const x = 12 + i * 22, h = 30 + (i % 3) * 14; PX.drawStone(g, x, 150 - h, 18, h + 10, '#2f2028', '#51323a', '#180e14'); }
    for (let i = 0; i < 4; i++) { const x = 442 + i * 18, h = 34 + ((i + 1) % 3) * 15; PX.drawStone(g, x, 150 - h, 16, h + 10, '#2f2028', '#51323a', '#180e14'); }
  };
  BD.ambient.combat_ember = (g, now) => {
    for (let i = 0; i < 24; i++) {
      const ph = (now * (0.08 + (i % 5) * 0.03) + i * 0.117) % 1;
      const x = ((i * 73 + Math.sin(now * 1.3 + i) * 16) % 520 + 520) % 520 - 4;
      px(g, x, 160 - ph * 150, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1, `rgba(255,${130 + (i % 4) * 24},60,${(1 - ph) * 0.85})`);
    }
    PX.glow(g, 400, 146, 130, '#ff7a2e', 0.1 + Math.sin(now * 2.1) * 0.02);
  };

  /* ================= GWIEZDNE WYŁOMY ================= */
  BD.static.combat_star = g => {
    PX.bands(g, ['#090a22', '#101239', '#191b52', '#25246b', '#3a3187', '#55409b', '#7a54a8'], 0, 108);
    starfield(g, 313, 150, 96, ['#ffffff', '#d6d4ff', '#9f9cff', '#ffe9a8', '#8fe6ff']);
    PX.glow(g, 120, 34, 100, '#7a6ae6', 0.25); PX.glow(g, 390, 46, 120, '#e08ad6', 0.2);
    // mgławica
    for (let i = 0; i < 5; i++) { px(g, 70 + i * 12, 26 + i * 4, 130 - i * 12, 5, 'rgba(150,130,255,.08)'); px(g, 300 + i * 8, 38 - i * 3, 110 - i * 10, 4, 'rgba(240,150,220,.07)'); }
    // gigantyczna planeta
    PX.glow(g, 424, 34, 54, '#b9b4ff', 0.4); PX.disc(g, 424, 34, 20, '#b9b4ff'); PX.disc(g, 418, 30, 17, '#dcd9ff');
    PX.line(g, 392, 40, 456, 28, '#8f8ae8', 2); PX.line(g, 396, 46, 452, 35, '#6a64c9', 1.5);
    // górskie wyspy
    PX.poly(g, [[360, 96], [392, 66], [430, 74], [470, 98]], '#3d3a7a');
    PX.poly(g, [[392, 66], [412, 80], [398, 86], [380, 78]], '#9a96e0');
    PX.poly(g, [[52, 96], [84, 72], [118, 78], [142, 98]], '#343270');
    PX.poly(g, [[84, 72], [100, 82], [88, 88], [72, 82]], '#8784cc');
    // kryształowa ziemia
    px(g, 0, 104, 512, 14, '#3a3678'); px(g, 0, 118, 512, 22, '#2d2a65'); px(g, 0, 140, 512, 36, '#211f50');
    PX.ell(g, 262, 154, 214, 22, '#3b377c'); PX.ell(g, 262, 155, 176, 15, '#494392');
    const r = PX.rng(77);
    for (let i = 0; i < 34; i++) { const x = r() * 512, y = 112 + r() * 58; px(g, x, y, 2 + r() * 2, 1 + r() * 1, r() > .55 ? '#b9b4ff' : '#7a72d6'); }
    // gwiezdne monolitry
    for (let i = 0; i < 4; i++) {
      const x = 24 + i * 20, h = 34 + (i % 3) * 12;
      PX.poly(g, [[x, 150], [x + 5, 150 - h], [x + 12, 150 - h + 6], [x + 15, 150]], '#5a54a8');
      PX.poly(g, [[x + 4, 150], [x + 5, 150 - h], [x + 8, 150 - h + 3], [x + 8, 150]], '#c9c4ff');
      px(g, x + 6, 150 - h + 10, 2, 6, '#fff3c4');
    }
    for (let i = 0; i < 4; i++) {
      const x = 450 + i * 14, h = 30 + ((i + 1) % 3) * 14;
      PX.poly(g, [[x, 150], [x + 4, 150 - h], [x + 10, 150 - h + 4], [x + 13, 150]], '#5a54a8');
      PX.poly(g, [[x + 3, 150], [x + 4, 150 - h], [x + 6, 150 - h + 3], [x + 7, 150]], '#c9c4ff');
    }
  };
  BD.ambient.combat_star = (g, now) => {
    for (let i = 0; i < 16; i++) {
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(now * (0.8 + (i % 5) * 0.24) + i * 1.7));
      const x = (i * 89 + 23) % 500, y = 12 + (i * 37) % 74;
      px(g, x, y, 2, 2, `rgba(255,255,255,${tw})`);
      if (i % 4 === 0) { px(g, x - 2, y, 6, 1, `rgba(214,212,255,${tw * 0.7})`); px(g, x, y - 2, 1, 6, `rgba(214,212,255,${tw * 0.7})`); }
    }
    // spadająca gwiazda
    const ph = (now * 0.14) % 1, sx = 90 + ph * 360, sy = 12 + ph * 58;
    if (ph < 0.75) { PX.line(g, sx, sy, sx - 24, sy - 8, 'rgba(255,255,255,.75)', 2); PX.line(g, sx, sy, sx - 12, sy - 4, 'rgba(214,212,255,.4)', 1); }
    for (let i = 0; i < 8; i++) { const x = (i * 67 + Math.sin(now * 0.5 + i) * 12) % 512, y = 120 + (i * 13) % 44; px(g, x, y, 1, 1, `rgba(185,180,255,${0.3 + 0.3 * Math.sin(now * 2 + i)})`); }
  };

  /* ================= PUSTKOWE GŁĘBINY / ZAPOMNIANE SANKTUARIUM ================= */
  BD.static.combat_void = g => {
    PX.bands(g, ['#07050f', '#0d091c', '#160f2e', '#201642', '#2d1f58', '#3b2870', '#4a3388'], 0, 108);
    starfield(g, 505, 45, 80, ['#b9a3f2', '#7a62b8', '#e6d9ff', '#ffffff']);
    // zaćmienie
    PX.glow(g, 256, 46, 96, '#8a6ad6', 0.3);
    PX.disc(g, 256, 46, 32, '#1a1230'); PX.disc(g, 256, 46, 29, '#0d091c');
    for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; px(g, 256 + Math.cos(a) * 32, 46 + Math.sin(a) * 32, 2, 2, i % 2 ? '#b9a3f2' : '#e6d9ff'); }
    // iglice
    PX.poly(g, [[0, 108], [0, 70], [34, 86], [58, 54], [86, 92], [118, 74], [150, 108]], '#1a1232');
    PX.poly(g, [[58, 54], [66, 72], [58, 78], [48, 68]], '#6a55a0');
    PX.poly(g, [[330, 108], [372, 68], [398, 88], [430, 48], [470, 82], [512, 62], [512, 108]], '#1a1232');
    PX.poly(g, [[430, 48], [440, 68], [430, 76], [418, 64]], '#6a55a0');
    PX.poly(g, [[0, 108], [0, 94], [70, 86], [150, 100], [240, 90], [330, 102], [420, 88], [512, 96], [512, 108]], '#24183f');
    // popękana ziemia
    px(g, 0, 108, 512, 12, '#24183c'); px(g, 0, 120, 512, 22, '#1a112e'); px(g, 0, 142, 512, 34, '#110b20');
    PX.ell(g, 262, 154, 214, 22, '#2b1d48'); PX.ell(g, 262, 155, 176, 15, '#35245a');
    const r = PX.rng(88);
    for (let i = 0; i < 16; i++) {
      const x = 24 + r() * 460, y = 116 + r() * 50, len = 12 + r() * 34;
      PX.line(g, x, y, x + len, y + (r() - 0.5) * 10, 'rgba(154,122,224,.45)', 2);
      px(g, x + len * 0.5, y - 2, 2, 2, '#c2a8ff');
    }
    // dryfujące odłamki
    for (let i = 0; i < 8; i++) {
      const x = 30 + i * 64, y = 44 + (i % 4) * 14;
      PX.poly(g, [[x, y], [x + 10, y - 5], [x + 18, y + 2], [x + 8, y + 8]], i % 2 ? '#3a2a68' : '#4a3584');
      px(g, x + 8, y - 1, 3, 2, '#b9a3f2');
    }
  };
  BD.ambient.combat_void = (g, now) => {
    for (let i = 0; i < 20; i++) {
      const ph = (now * (0.05 + (i % 4) * 0.02) + i * 0.131) % 1;
      const x = ((i * 83 + Math.sin(now * 0.8 + i * 1.3) * 14) % 530 + 530) % 530 - 8;
      px(g, x, 170 - ph * 166, i % 5 === 0 ? 3 : 2, i % 5 === 0 ? 3 : 2, `rgba(154,122,224,${(1 - ph) * 0.55})`);
    }
    PX.glow(g, 256, 150, 150, '#7a54c9', 0.08 + Math.sin(now * 1.4) * 0.02);
    for (let i = 0; i < 3; i++) { const x = 90 + i * 150 + Math.sin(now * 0.3 + i * 2) * 30; px(g, x, 142 + (i % 2) * 8, 120, 5, 'rgba(90,65,150,.14)'); }
  };

  /* ================= BOSKIE PODWOJE ================= */
  BD.static.combat_celestial = g => {
    PX.bands(g, ['#3a2d6e', '#5f3f8f', '#9a5896', '#d77a8a', '#f2a57a', '#ffd08a', '#fff0c0'], 0, 108);
    starfield(g, 909, 28, 40, ['#ffffff', '#fff3c4', '#ffe08a']);
    // słońce i promienie
    PX.glow(g, 256, 58, 160, '#fff0b0', 0.42);
    PX.disc(g, 256, 58, 30, '#fff3c4'); PX.disc(g, 256, 58, 23, '#ffffff');
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2 + 0.2;
      PX.line(g, 256 + Math.cos(a) * 36, 58 + Math.sin(a) * 36, 256 + Math.cos(a) * 96, 58 + Math.sin(a) * 70, 'rgba(255,240,176,.16)', 3);
    }
    // chmury
    for (let i = 0; i < 6; i++) PX.drawCloud(g, 20 + i * 86, 86 + (i % 3) * 8, 1.0 + (i % 2) * 0.25, '#ffe9d6', '#f2b8a8');
    PX.drawCloud(g, 60, 60, 1.1, '#fff6e8', '#f7cdb8'); PX.drawCloud(g, 370, 56, 1.2, '#fff6e8', '#f7cdb8');
    // marmurowe kolumny
    const col = (x, y, w, h) => {
      px(g, x, y, w, h, '#fff3dc'); px(g, x, y, w, 4, '#ffffff'); px(g, x + w - 4, y, 4, h, '#e6d2b4');
      px(g, x - 4, y - 6, w + 8, 7, '#fff8e8'); px(g, x - 4, y + h - 6, w + 8, 7, '#f2dfc2');
      for (let k = 1; k < 4; k++) px(g, x + k * (w / 4), y + 3, 1, h - 6, k % 2 ? '#f2e0c4' : '#ffffff');
    };
    col(16, 62, 22, 82); col(66, 72, 20, 72); col(424, 72, 20, 72); col(474, 62, 22, 82);
    // łuki
    PX.poly(g, [[8, 62], [48, 38], [88, 62], [74, 62], [48, 48], [22, 62]], '#fff3dc');
    PX.poly(g, [[422, 62], [462, 38], [504, 62], [490, 62], [462, 48], [436, 62]], '#fff3dc');
    // morze chmur zamiast ziemi
    px(g, 0, 108, 512, 20, '#f7dcc2'); px(g, 0, 128, 512, 48, '#f2c8a8');
    for (let i = 0; i < 14; i++) PX.ell(g, i * 42, 138 + (i % 3) * 10, 44, 15, i % 2 ? '#fff0dc' : '#ffe3c8');
    PX.ell(g, 262, 154, 210, 22, '#fff3e0'); PX.ell(g, 262, 155, 174, 14, '#fffaf0');
    // złote schody
    for (let i = 0; i < 5; i++) { px(g, 226 - i * 8, 146 - i * 7, 60 + i * 16, 6, '#ffd27a'); px(g, 226 - i * 8, 146 - i * 7, 60 + i * 16, 2, '#fff0b0'); px(g, 226 - i * 8, 151 - i * 7, 60 + i * 16, 1, '#c9943a'); }
  };
  BD.ambient.combat_celestial = (g, now) => {
    for (let i = 0; i < 14; i++) {
      const ph = (now * (0.06 + (i % 4) * 0.02) + i * 0.139) % 1;
      const x = ((i * 71 + Math.sin(now * 0.6 + i * 1.4) * 18) % 530 + 530) % 530 - 8;
      px(g, x, 166 - ph * 150, i % 3 === 0 ? 3 : 2, i % 3 === 0 ? 3 : 2, `rgba(255,240,176,${(1 - ph) * 0.8})`);
    }
    // pierzaste iskry
    for (let i = 0; i < 5; i++) {
      const x = 100 + i * 78 + Math.sin(now * 0.4 + i) * 14, y = 92 + Math.sin(now * 0.8 + i * 2) * 14;
      px(g, x, y, 5, 2, 'rgba(255,255,255,.35)'); px(g, x + 2, y - 2, 2, 2, 'rgba(255,255,255,.5)');
    }
    PX.glow(g, 256, 150, 130, '#ffe9a8', 0.08 + Math.sin(now * 1.5) * 0.02);
  };

  /* ================= SERCE DRZEWA ŚWIATA ================= */
  BD.static.combat_world = g => {
    PX.bands(g, ['#132a33', '#1c4246', '#2a6457', '#4a8c62', '#7fb56a', '#b9d67a', '#e6ee9a'], 0, 108);
    starfield(g, 1212, 44, 54, ['#fff8d6', '#e6ffb0', '#c4f2a8']);
    PX.glow(g, 256, 60, 180, '#fff3a8', 0.3);
    PX.glow(g, 110, 96, 130, '#8fe08a', 0.2); PX.glow(g, 406, 92, 140, '#ffd27a', 0.2);
    // korona Drzewa Świata
    px(g, 244, 38, 24, 90, '#6b4a2a'); px(g, 248, 38, 8, 90, '#9a7042'); px(g, 258, 42, 6, 86, '#4a321c');
    const blobs = [[256, 30, 48, 28, '#3f7a52'], [212, 40, 34, 24, '#4f9460'], [300, 40, 34, 24, '#4f9460'], [180, 58, 26, 20, '#62aa68'], [332, 58, 26, 20, '#62aa68'], [232, 54, 28, 20, '#7fc274'], [282, 54, 28, 20, '#7fc274'], [256, 22, 32, 18, '#a8e08a']];
    blobs.forEach(b => { PX.ell(g, b[0], b[1], b[2], b[3], b[4]); });
    blobs.slice(0, 7).forEach((b, i) => { PX.ell(g, b[0] - b[2] * 0.25, b[1] - b[3] * 0.3, b[2] * 0.42, b[3] * 0.4, i % 2 ? '#c9f29a' : '#8fce7a'); });
    for (let i = 0; i < 12; i++) { const r = PX.rng(i + 200); px(g, 168 + r() * 176, 8 + r() * 56, 3, 3, i % 3 ? '#fff3a8' : '#ffe08a'); }
    // gałęzie
    PX.line(g, 250, 64, 196, 48, '#6b4a2a', 7); PX.line(g, 266, 64, 318, 46, '#6b4a2a', 7);
    PX.line(g, 232, 72, 172, 62, '#4a321c', 5); PX.line(g, 282, 72, 342, 60, '#4a321c', 5);
    // odległe wzgórza i las
    PX.poly(g, [[0, 108], [0, 86], [60, 72], [130, 90], [210, 78], [300, 94], [380, 74], [460, 88], [512, 80], [512, 108]], '#2f5d4e');
    for (let i = 0; i < 11; i++) { const x = i * 50 + (i % 2) * 16; PX.drawSpruce(g, x, 112, 34 + (i % 3) * 10, '#2f6a52', '#4f9168', '#1f4a3c', '#4a3a2c', '#33261c'); }
    // korzenie
    for (let i = 0; i < 5; i++) {
      PX.poly(g, [[256, 100], [226 - i * 34, 132 + (i % 2) * 6], [244 - i * 34, 134 + (i % 2) * 6], [264, 108]], '#5a3f28');
      PX.poly(g, [[256, 100], [286 + i * 34, 132 + (i % 2) * 6], [268 + i * 34, 134 + (i % 2) * 6], [248, 108]], '#4a321c');
    }
    // ziemia
    px(g, 0, 108, 512, 12, '#355e48'); px(g, 0, 120, 512, 22, '#2a4c3c'); px(g, 0, 142, 512, 34, '#1f3a30');
    PX.ell(g, 262, 154, 214, 22, '#3c6c4f'); PX.ell(g, 262, 155, 176, 15, '#4c8460');
    const r = PX.rng(144);
    for (let i = 0; i < 40; i++) { const x = r() * 512, y = 114 + r() * 56; px(g, x, y, 1, 3 + r() * 3, r() > .6 ? '#6fae6a' : '#2f5a45'); if (i % 6 === 0) px(g, x - 1, y - 2, 3, 2, i % 12 === 0 ? '#ffe08a' : '#f2a0b0'); }
    // świecące grzyby i kwiaty
    for (let i = 0; i < 6; i++) { const x = 26 + i * 14, y = 148 - (i % 2) * 5; px(g, x, y, 2, 5, '#e6d8c4'); px(g, x - 3, y - 2, 8, 3, '#8fe0c2'); PX.glow(g, x, y - 2, 16, '#8fe0c2', 0.2); }
    for (let i = 0; i < 6; i++) { const x = 450 + i * 11, y = 146 - (i % 3) * 4; px(g, x, y, 2, 5, '#e6d8c4'); px(g, x - 2, y - 2, 7, 3, '#ffd27a'); PX.glow(g, x, y - 2, 14, '#ffd27a', 0.18); }
  };
  BD.ambient.combat_world = (g, now) => {
    // opadające liście
    for (let i = 0; i < 22; i++) {
      const ph = (now * (0.05 + (i % 5) * 0.015) + i * 0.173) % 1;
      const x = ((i * 59 + Math.sin(now * 0.9 + i * 1.3) * 26) % 540 + 540) % 540 - 14;
      const c = i % 4 === 0 ? '#ffe08a' : i % 4 === 1 ? '#b9e68a' : i % 4 === 2 ? '#7fd08a' : '#fff3b0';
      px(g, x, 170 - ph * 160, i % 3 === 0 ? 4 : 3, 2, c);
    }
    PX.glow(g, 256, 152, 140, '#ffe08a', 0.07 + Math.sin(now * 1.1) * 0.02);
    // smugi światła
    for (let i = 0; i < 4; i++) {
      const x = 190 + i * 42 + Math.sin(now * 0.25 + i) * 8;
      PX.line(g, x, 30, x - 28, 168, `rgba(255,243,168,${0.05 + 0.02 * Math.sin(now + i)})`, 10);
    }
  };
})();
