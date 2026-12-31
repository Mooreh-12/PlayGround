/* Korona Cieni — klikalne miasteczko: malowana scena Popielnej Przystani */
(function () {
  const CG = (window.CG = window.CG || {});
  const art = (CG.art = CG.art || {});
  const VW = 1280, VH = 720, TAU = Math.PI * 2;
  const RGBA = (hex, a) => art.rgba(hex, a);

  // Punkty zaczepienia budynków w układzie sceny 1280×720 (te same co w art.drawTown).
  art.TOWN_POINTS = {
    aldric: [236, 360], forge: [514, 305], portal: [669, 340], chapel: [904, 312],
    mira: [1114, 440], chest: [612, 552], echo0: [430, 560], echo1: [980, 570]
  };
  art.townProject = function (w, h, x, y) {
    const s = Math.min(w / VW, h / VH);
    const ox = (w - VW * s) / 2, oy = (h - VH * s) / 2;
    return { x: (ox + x * s) / w * 100, y: (oy + y * s) / h * 100 };
  };

  function rounded(g, x, y, w, h, r) { art.roundRect(g, x, y, w, h, r); }
  function glow(g, x, y, r, c, a, dest) { art.glow(g, x, y, r, c, a, dest || 'lighter'); }

  function drawRidge(g, base, amp, color, seed, offset = 0) {
    g.beginPath(); g.moveTo(0, VH);
    for (let x = 0; x <= VW; x += 20) {
      const n = Math.sin((x + offset) * 0.0062 + seed) * amp + Math.sin((x + offset) * 0.017 + seed * 2.3) * amp * 0.42 + Math.sin((x + offset) * 0.043 + seed * 3.1) * amp * 0.14;
      g.lineTo(x, base - n);
    }
    g.lineTo(VW, VH); g.closePath(); g.fillStyle = color; g.fill();
  }

  function windowGlow(g, x, y, w, h, o = {}) {
    const col = o.color || '#ffc36a', arch = o.arch;
    g.save();
    g.beginPath();
    if (arch) { g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, y + h); g.closePath(); }
    else { rounded(g, x, y, w, h, o.r == null ? 2 : o.r); }
    const gr = g.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, o.top || '#fff1bf'); gr.addColorStop(0.5, col); gr.addColorStop(1, o.bottom || '#b85a2e');
    g.fillStyle = gr; g.fill();
    g.strokeStyle = 'rgba(36,22,22,.8)'; g.lineWidth = 2; g.stroke();
    g.beginPath();
    if (arch) { g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.moveTo(x, y + h * 0.56); g.lineTo(x + w, y + h * 0.56); }
    else { g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.moveTo(x, y + h / 2); g.lineTo(x + w, y + h / 2); }
    g.strokeStyle = 'rgba(38,22,18,.80)'; g.lineWidth = o.frame || 2; g.stroke();
    g.restore();
  }

  function lampPost(g, x, y, h, color = '#ffd27a') {
    g.save();
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x, y + 3, 15, 5, 0, 0, TAU); g.fill();
    const gr = g.createLinearGradient(x - 3, 0, x + 3, 0);
    gr.addColorStop(0, '#2a2632'); gr.addColorStop(0.5, '#5a5262'); gr.addColorStop(1, '#1d1b26');
    g.fillStyle = gr; g.fillRect(x - 2.5, y - h, 5, h);
    g.fillRect(x - 8, y - 5, 16, 6);
    g.strokeStyle = '#3a3542'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + 10, y - h - 12, x + 18, y - h - 4); g.stroke();
    g.fillStyle = '#2b2734'; g.beginPath(); g.moveTo(x + 10, y - h - 10); g.lineTo(x + 26, y - h - 10); g.lineTo(x + 23, y - h + 8); g.lineTo(x + 13, y - h + 8); g.closePath(); g.fill();
    g.fillStyle = color; g.beginPath(); g.moveTo(x + 12, y - h - 7); g.lineTo(x + 24, y - h - 7); g.lineTo(x + 22, y - h + 5); g.lineTo(x + 14, y - h + 5); g.closePath(); g.fill();
    g.fillStyle = '#2b2734'; g.beginPath(); g.moveTo(x + 8, y - h - 10); g.lineTo(x + 18, y - h - 18); g.lineTo(x + 28, y - h - 10); g.closePath(); g.fill();
    g.restore();
  }

  function tree(g, x, y, s, col = '#0b1520', leaf = '#13261f') {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.ellipse(0, 4, 42, 11, 0, 0, TAU); g.fill();
    g.strokeStyle = col; g.lineCap = 'round';
    g.lineWidth = 13; g.beginPath(); g.moveTo(0, 0); g.lineTo(-3, -70); g.stroke();
    g.lineWidth = 6; g.beginPath(); g.moveTo(-2, -48); g.lineTo(-28, -84); g.moveTo(-2, -58); g.lineTo(22, -96); g.moveTo(-3, -68); g.lineTo(-12, -118); g.stroke();
    const blobs = [[-30, -96, 34], [10, -118, 40], [32, -88, 30], [-8, -140, 28], [-42, -74, 22], [22, -70, 25]];
    g.fillStyle = leaf;
    for (const [bx, by, br] of blobs) { g.beginPath(); g.arc(bx, by, br, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(120,180,150,.12)';
    for (const [bx, by, br] of blobs) { g.beginPath(); g.arc(bx - br * 0.28, by - br * 0.3, br * 0.55, 0, TAU); g.fill(); }
    g.restore();
  }

  function paintTavern(g) {
    // cień
    g.fillStyle = 'rgba(0,0,0,.42)'; g.beginPath(); g.ellipse(235, 492, 178, 34, 0, 0, TAU); g.fill();
    // komin
    let gr = g.createLinearGradient(138, 0, 180, 0); gr.addColorStop(0, '#3a3442'); gr.addColorStop(0.5, '#5d5260'); gr.addColorStop(1, '#2a2632');
    g.fillStyle = gr; g.fillRect(140, 180, 38, 88);
    g.fillStyle = '#241f2b'; g.fillRect(135, 176, 48, 10);
    g.strokeStyle = 'rgba(20,16,24,.5)'; g.lineWidth = 1.5;
    for (let y = 196; y < 264; y += 14) { g.beginPath(); g.moveTo(140, y); g.lineTo(178, y); g.stroke(); }
    // ściana
    gr = g.createLinearGradient(96, 330, 370, 480); gr.addColorStop(0, '#5d4442'); gr.addColorStop(0.42, '#7b5748'); gr.addColorStop(1, '#3e2c34');
    g.fillStyle = gr; g.fillRect(102, 330, 268, 140);
    // kamienne podmurówki
    g.fillStyle = '#2b2937'; g.fillRect(92, 462, 286, 28);
    g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 2;
    for (let i = 0; i < 9; i++) { const x = 100 + i * 32 + (i % 2) * 8; g.beginPath(); g.moveTo(x, 464); g.lineTo(x, 488); g.stroke(); }
    // belki szachulcowe
    g.strokeStyle = '#241a20'; g.lineWidth = 10; g.lineCap = 'square';
    g.strokeRect(107, 334, 258, 132);
    for (const x of [164, 232, 300]) { g.beginPath(); g.moveTo(x, 336); g.lineTo(x, 464); g.stroke(); }
    g.lineWidth = 7;
    g.beginPath(); g.moveTo(112, 342); g.lineTo(158, 400); g.moveTo(356, 342); g.lineTo(308, 400); g.moveTo(168, 400); g.lineTo(228, 464); g.moveTo(298, 400); g.lineTo(238, 464); g.stroke();
    // okna
    windowGlow(g, 132, 364, 46, 58, { arch: true });
    windowGlow(g, 252, 360, 42, 42, { arch: false, r: 3 });
    windowGlow(g, 320, 364, 30, 46, { arch: true, color: '#ffb25a' });
    // drzwi
    gr = g.createLinearGradient(196, 384, 246, 464); gr.addColorStop(0, '#4c2f24'); gr.addColorStop(1, '#24140f');
    g.fillStyle = gr; g.beginPath(); g.moveTo(196, 464); g.lineTo(196, 410); g.quadraticCurveTo(221, 374, 246, 410); g.lineTo(246, 464); g.closePath(); g.fill();
    g.strokeStyle = '#1a0f0c'; g.lineWidth = 4; g.stroke();
    g.strokeStyle = 'rgba(255,200,120,.25)'; g.lineWidth = 1.5; for (const x of [208, 221, 234]) { g.beginPath(); g.moveTo(x, 402); g.lineTo(x, 462); g.stroke(); }
    g.fillStyle = '#ffd27a'; g.beginPath(); g.arc(238, 438, 3, 0, TAU); g.fill();
    // latarnia przy drzwiach
    g.strokeStyle = '#1b1721'; g.lineWidth = 3; g.beginPath(); g.moveTo(182, 408); g.lineTo(182, 392); g.lineTo(194, 392); g.stroke();
    g.fillStyle = '#ffd27a'; rounded(g, 185, 390, 12, 16, 3); g.fill();
    // dach
    gr = g.createLinearGradient(70, 230, 390, 350); gr.addColorStop(0, '#2e3c62'); gr.addColorStop(0.45, '#202b4b'); gr.addColorStop(1, '#131a31');
    g.fillStyle = gr; g.beginPath(); g.moveTo(66, 342); g.lineTo(228, 200); g.lineTo(398, 342); g.lineTo(380, 350); g.lineTo(228, 228); g.lineTo(86, 350); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(160,190,255,.28)'; g.lineWidth = 3; g.beginPath(); g.moveTo(228, 200); g.lineTo(398, 342); g.stroke();
    g.strokeStyle = 'rgba(8,12,26,.35)'; g.lineWidth = 2;
    for (let i = 1; i < 7; i++) { const t = i / 7; g.beginPath(); g.moveTo(86 + (228 - 86) * t, 350 - 150 * t); g.lineTo(228 + (380 - 228) * t, 228 + 114 * t); g.stroke(); }
    // facjatka
    g.fillStyle = '#48353a'; g.beginPath(); g.moveTo(264, 324); g.lineTo(264, 286); g.lineTo(300, 258); g.lineTo(338, 286); g.lineTo(338, 324); g.closePath(); g.fill();
    g.fillStyle = '#1a2340'; g.beginPath(); g.moveTo(252, 290); g.lineTo(300, 246); g.lineTo(350, 290); g.closePath(); g.fill();
    windowGlow(g, 287, 288, 24, 28, { arch: true, color: '#ffc46e' });
    // szyld
    g.strokeStyle = '#241a20'; g.lineWidth = 4; g.beginPath(); g.moveTo(356, 352); g.lineTo(384, 352); g.stroke();
    g.beginPath(); g.moveTo(374, 352); g.lineTo(374, 366); g.stroke();
    g.fillStyle = '#2c1e22'; rounded(g, 358, 366, 34, 26, 4); g.fill();
    g.strokeStyle = '#e3bc75'; g.lineWidth = 2.5; rounded(g, 358, 366, 34, 26, 4); g.stroke();
    g.fillStyle = '#e3bc75'; rounded(g, 368, 375, 14, 12, 2); g.fill(); g.fillRect(381, 377, 5, 8);
    // beczka i skrzynka
    g.fillStyle = '#3a2a22'; rounded(g, 74, 452, 34, 42, 5); g.fill();
    g.strokeStyle = '#1d1411'; g.lineWidth = 3; g.beginPath(); g.moveTo(74, 464); g.lineTo(108, 464); g.moveTo(74, 482); g.lineTo(108, 482); g.stroke();
    g.fillStyle = '#3d2d26'; g.fillRect(402, 458, 36, 32); g.strokeStyle = '#1d1411'; g.lineWidth = 2; g.strokeRect(402, 458, 36, 32);
  }

  function paintForge(g) {
    g.fillStyle = 'rgba(0,0,0,.40)'; g.beginPath(); g.ellipse(512, 424, 112, 24, 0, 0, TAU); g.fill();
    // komin
    let gr = g.createLinearGradient(466, 0, 520, 0); gr.addColorStop(0, '#4d4350'); gr.addColorStop(0.45, '#6c5b63'); gr.addColorStop(1, '#2d2734');
    g.fillStyle = gr; g.beginPath(); g.moveTo(472, 188); g.lineTo(512, 188); g.lineTo(524, 304); g.lineTo(462, 304); g.closePath(); g.fill();
    g.fillStyle = '#241f2c'; g.fillRect(466, 180, 52, 12);
    g.strokeStyle = 'rgba(20,15,22,.45)'; g.lineWidth = 1.5;
    for (let y = 204; y < 292; y += 16) { g.beginPath(); g.moveTo(466 + (y - 204) * 0.03, y); g.lineTo(518 - (y - 204) * 0.02, y); g.stroke(); }
    // budynek
    gr = g.createLinearGradient(440, 296, 608, 418); gr.addColorStop(0, '#54464f'); gr.addColorStop(0.5, '#463b46'); gr.addColorStop(1, '#2a2431');
    g.fillStyle = gr; g.fillRect(450, 300, 122, 116);
    g.fillStyle = '#332c3a'; g.fillRect(572, 322, 40, 94);
    // dach
    g.fillStyle = '#1c2135'; g.beginPath(); g.moveTo(438, 304); g.lineTo(478, 262); g.lineTo(562, 262); g.lineTo(592, 304); g.closePath(); g.fill();
    g.fillStyle = 'rgba(140,160,210,.14)'; g.beginPath(); g.moveTo(438, 304); g.lineTo(478, 262); g.lineTo(506, 262); g.lineTo(466, 304); g.closePath(); g.fill();
    // cegły
    g.strokeStyle = 'rgba(15,12,20,.32)'; g.lineWidth = 1;
    for (let y = 316; y < 412; y += 16) { g.beginPath(); g.moveTo(450, y); g.lineTo(572, y); g.stroke(); }
    for (let i = 0; i < 6; i++) { const x = 466 + i * 18; g.beginPath(); g.moveTo(x, 300); g.lineTo(x, 416); g.stroke(); }
    // piec
    gr = g.createRadialGradient(512, 382, 4, 512, 382, 42); gr.addColorStop(0, '#fff7cc'); gr.addColorStop(0.28, '#ffd166'); gr.addColorStop(0.6, '#ff7a2a'); gr.addColorStop(1, '#7a2318');
    g.fillStyle = '#1c1418'; g.beginPath(); g.moveTo(486, 414); g.lineTo(486, 368); g.quadraticCurveTo(512, 334, 538, 368); g.lineTo(538, 414); g.closePath(); g.fill();
    g.fillStyle = gr; g.beginPath(); g.moveTo(493, 410); g.lineTo(493, 371); g.quadraticCurveTo(512, 344, 531, 371); g.lineTo(531, 410); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(30,16,14,.65)'; g.lineWidth = 2.5; for (const x of [503, 512, 521]) { g.beginPath(); g.moveTo(x, 350); g.lineTo(x, 410); g.stroke(); }
    // okno
    windowGlow(g, 582, 342, 22, 26, { arch: true, color: '#ff9f4d' });
    // przybudówka z narzędziami
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(610, 392, 6, 28);
  }

  function portalInnerPath(g) {
    g.beginPath(); g.moveTo(632, 472); g.lineTo(632, 332); g.quadraticCurveTo(632, 278, 669, 278); g.quadraticCurveTo(706, 278, 706, 332); g.lineTo(706, 472); g.closePath();
  }

  function paintPortal(g) {
    // cień i stopnie
    g.fillStyle = 'rgba(0,0,0,.42)'; g.beginPath(); g.ellipse(669, 494, 96, 22, 0, 0, TAU); g.fill();
    g.fillStyle = '#272a40'; g.beginPath(); g.ellipse(669, 486, 86, 19, 0, 0, TAU); g.fill();
    g.fillStyle = '#30334e'; g.beginPath(); g.ellipse(669, 480, 72, 15, 0, 0, TAU); g.fill();
    // zewnętrzny łuk
    let gr = g.createLinearGradient(596, 230, 744, 470); gr.addColorStop(0, '#6a6a8c'); gr.addColorStop(0.4, '#474a68'); gr.addColorStop(0.75, '#343650'); gr.addColorStop(1, '#232538');
    g.fillStyle = gr; g.beginPath(); g.moveTo(600, 476); g.lineTo(600, 324); g.quadraticCurveTo(600, 232, 669, 232); g.quadraticCurveTo(738, 232, 738, 324); g.lineTo(738, 476); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(8,10,20,.72)'; g.lineWidth = 3; g.stroke();
    // kamienne bloki
    g.strokeStyle = 'rgba(12,14,28,.38)'; g.lineWidth = 1.5;
    for (const y of [340, 376, 412, 448]) { g.beginPath(); g.moveTo(600, y); g.lineTo(632, y); g.moveTo(706, y); g.lineTo(738, y); g.stroke(); }
    for (const y of [298, 268]) { g.beginPath(); g.moveTo(612, y); g.lineTo(650 - (298 - y) * 0.4, y); g.moveTo(726, y); g.lineTo(688 + (298 - y) * 0.4, y); g.stroke(); }
    // wewnętrzny otwór
    portalInnerPath(g); g.fillStyle = '#080b19'; g.fill();
    g.strokeStyle = 'rgba(126,232,224,.35)'; g.lineWidth = 3; g.stroke();
    // kolumny i bazy
    g.fillStyle = '#2a2c44'; g.fillRect(594, 462, 44, 16); g.fillRect(700, 462, 44, 16);
    g.fillStyle = '#4a4d6e'; g.fillRect(600, 456, 32, 8); g.fillRect(706, 456, 32, 8);
    g.fillStyle = '#25273d'; g.fillRect(598, 318, 38, 10); g.fillRect(702, 318, 38, 10);
    // zwornik
    g.fillStyle = '#555879'; g.beginPath(); g.moveTo(656, 236); g.lineTo(682, 236); g.lineTo(678, 264); g.lineTo(660, 264); g.closePath(); g.fill();
    g.strokeStyle = '#8ef4ec'; g.lineWidth = 2; g.beginPath(); g.arc(669, 250, 7, 0, TAU); g.stroke();
    // pnącza
    g.strokeStyle = 'rgba(98,150,100,.75)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(600, 458); g.quadraticCurveTo(616, 410, 603, 360); g.quadraticCurveTo(590, 320, 612, 292); g.stroke();
    g.fillStyle = 'rgba(110,170,112,.7)';
    for (const [lx, ly] of [[608, 430], [600, 390], [607, 340], [598, 306], [730, 410], [738, 372]]) { g.beginPath(); g.ellipse(lx, ly, 7, 4, 0.5, 0, TAU); g.fill(); }
    // latarnie na kolumnach
    g.fillStyle = '#20223a'; g.fillRect(590, 300, 8, 24); g.fillRect(740, 300, 8, 24);
    g.fillStyle = '#8ef4ec'; g.beginPath(); g.arc(594, 296, 5, 0, TAU); g.fill(); g.beginPath(); g.arc(744, 296, 5, 0, TAU); g.fill();
  }

  function paintChapel(g) {
    g.fillStyle = 'rgba(0,0,0,.42)'; g.beginPath(); g.ellipse(908, 464, 122, 26, 0, 0, TAU); g.fill();
    // nawa
    let gr = g.createLinearGradient(852, 338, 1010, 460); gr.addColorStop(0, '#5b5d7d'); gr.addColorStop(0.45, '#454866'); gr.addColorStop(1, '#272a42');
    g.fillStyle = gr; g.fillRect(852, 340, 150, 120);
    g.strokeStyle = 'rgba(14,16,30,.4)'; g.lineWidth = 1.2;
    for (let y = 356; y < 458; y += 18) { g.beginPath(); g.moveTo(852, y); g.lineTo(1002, y); g.stroke(); }
    // przypory
    g.fillStyle = '#363954'; g.fillRect(842, 356, 16, 104); g.fillRect(998, 356, 16, 104);
    // dach
    gr = g.createLinearGradient(838, 248, 1016, 348); gr.addColorStop(0, '#34406a'); gr.addColorStop(0.5, '#212b4d'); gr.addColorStop(1, '#131a34');
    g.fillStyle = gr; g.beginPath(); g.moveTo(830, 348); g.lineTo(910, 242); g.lineTo(1020, 348); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(170,200,255,.26)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(910, 242); g.lineTo(1020, 348); g.stroke();
    // wieża
    gr = g.createLinearGradient(822, 0, 874, 0); gr.addColorStop(0, '#5b5f82'); gr.addColorStop(0.5, '#484b6b'); gr.addColorStop(1, '#2b2e49');
    g.fillStyle = gr; g.fillRect(824, 250, 48, 212);
    g.strokeStyle = 'rgba(14,16,30,.4)'; for (let y = 274; y < 454; y += 20) { g.beginPath(); g.moveTo(824, y); g.lineTo(872, y); g.stroke(); }
    // iglica
    gr = g.createLinearGradient(820, 140, 876, 256); gr.addColorStop(0, '#3e4c7d'); gr.addColorStop(0.55, '#242f55'); gr.addColorStop(1, '#141b36');
    g.fillStyle = gr; g.beginPath(); g.moveTo(816, 256); g.lineTo(848, 142); g.lineTo(880, 256); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(180,210,255,.25)'; g.beginPath(); g.moveTo(848, 142); g.lineTo(880, 256); g.stroke();
    // świetlik i dzwon
    g.fillStyle = '#11162a'; g.beginPath(); g.moveTo(836, 338); g.lineTo(836, 300); g.quadraticCurveTo(848, 280, 860, 300); g.lineTo(860, 338); g.closePath(); g.fill();
    windowGlow(g, 838, 300, 20, 36, { arch: true, color: '#9fe8ff', top: '#d8fbff', bottom: '#4c8fb8' });
    // gwiazda na iglicy
    g.fillStyle = '#ffe08a'; g.save(); g.translate(848, 132); g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU - Math.PI / 2, r = i % 2 ? 3 : 9; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.restore();
    // rozeta
    g.save(); g.translate(920, 380);
    g.fillStyle = '#181b30'; g.beginPath(); g.arc(0, 0, 31, 0, TAU); g.fill();
    const cols = ['#8fe9e2', '#ffd166', '#d58cff', '#ff8a6a', '#9fe8ff', '#ffe08a'];
    for (let i = 0; i < 12; i++) { const a0 = i / 12 * TAU, a1 = (i + 0.82) / 12 * TAU; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 25, a0, a1); g.closePath(); g.fillStyle = cols[i % cols.length]; g.globalAlpha = 0.92; g.fill(); }
    g.globalAlpha = 1; g.strokeStyle = '#1a1d33'; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, 27, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, 8, 0, TAU); g.stroke();
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 8, Math.sin(a) * 8); g.lineTo(Math.cos(a) * 26, Math.sin(a) * 26); g.stroke(); }
    g.restore();
    // drzwi
    gr = g.createLinearGradient(946, 400, 984, 460); gr.addColorStop(0, '#4a2f35'); gr.addColorStop(1, '#1d141d');
    g.fillStyle = gr; g.beginPath(); g.moveTo(946, 460); g.lineTo(946, 420); g.quadraticCurveTo(965, 394, 984, 420); g.lineTo(984, 460); g.closePath(); g.fill();
    g.strokeStyle = '#15111b'; g.lineWidth = 3; g.stroke();
    g.strokeStyle = 'rgba(255,215,140,.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(965, 398); g.lineTo(965, 460); g.stroke();
    // stopnie
    g.fillStyle = '#30334e'; g.fillRect(934, 458, 62, 8); g.fillStyle = '#3c405e'; g.fillRect(926, 464, 78, 8);
    // latarnia
    lampPost(g, 1018, 460, 68, '#ffe3a3');
  }

  function paintMira(g) {
    g.fillStyle = 'rgba(0,0,0,.42)'; g.beginPath(); g.ellipse(1112, 562, 128, 26, 0, 0, TAU); g.fill();
    // stojak
    g.fillStyle = '#32252a'; g.fillRect(1016, 360, 8, 178); g.fillRect(1204, 360, 8, 178);
    // markiza
    for (let i = 0; i < 9; i++) {
      const x0 = 1000 + i * 27.5, x1 = x0 + 27.5;
      g.fillStyle = i % 2 ? '#c9a371' : '#8e3947';
      g.beginPath(); g.moveTo(x0, 344); g.lineTo(x1, 344); g.lineTo(x1 + 8, 418); g.lineTo(x0 + 8, 418); g.closePath(); g.fill();
      g.beginPath(); g.arc((x0 + x1) / 2 + 8, 418, 13.75, 0, Math.PI); g.fill();
    }
    g.fillStyle = '#3a2a30'; g.fillRect(994, 336, 254, 10);
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 2; g.beginPath(); g.moveTo(1000, 346); g.lineTo(1238, 346); g.stroke();
    // proporczyk
    g.strokeStyle = '#3a2a30'; g.lineWidth = 3; g.beginPath(); g.moveTo(1122, 336); g.lineTo(1122, 306); g.stroke();
    g.fillStyle = '#7ee8e0'; g.beginPath(); g.moveTo(1122, 306); g.lineTo(1152, 316); g.lineTo(1122, 328); g.closePath(); g.fill();
    // lada
    let gr = g.createLinearGradient(1006, 474, 1218, 540); gr.addColorStop(0, '#5e4031'); gr.addColorStop(0.5, '#4a3027'); gr.addColorStop(1, '#2a1b1b');
    g.fillStyle = gr; g.fillRect(1006, 478, 214, 60);
    g.strokeStyle = 'rgba(18,10,12,.55)'; g.lineWidth = 2; for (let x = 1030; x < 1218; x += 30) { g.beginPath(); g.moveTo(x, 480); g.lineTo(x, 538); g.stroke(); }
    g.fillStyle = '#6e4d3a'; g.fillRect(996, 468, 234, 12);
    // butelki i mikstury
    const potions = [[1036, 452, '#7ee8e0', '#2d7d82'], [1062, 444, '#d58cff', '#6b3e8a'], [1086, 456, '#ffd166', '#93633a'], [1158, 450, '#ff8a6a', '#8a3c3c'], [1184, 456, '#9fe8ff', '#3c6f8a']];
    for (const [px, py, c1, c2] of potions) {
      gr = g.createLinearGradient(px - 8, 0, px + 8, 0); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
      g.fillStyle = gr; rounded(g, px - 8, py, 16, 24, 5); g.fill();
      g.fillStyle = 'rgba(255,255,255,.65)'; g.fillRect(px - 3, py - 6, 6, 8);
      g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(px - 3, py + 7, 2.5, 5, 0, 0, TAU); g.fill();
    }
    // skrzynia i worek
    g.fillStyle = '#4a3127'; g.fillRect(1098, 446, 44, 28); g.fillStyle = '#2b1b17'; g.fillRect(1120, 446, 2, 28);
    g.fillStyle = '#c2a26f'; g.beginPath(); g.ellipse(1212, 458, 16, 20, 0, 0, TAU); g.fill(); g.fillStyle = '#8d6d48'; g.fillRect(1204, 436, 16, 6);
    // wiszące latarnie
    for (const lx of [1032, 1196]) {
      g.strokeStyle = '#2a2026'; g.lineWidth = 2; g.beginPath(); g.moveTo(lx, 418); g.lineTo(lx, 436); g.stroke();
      g.fillStyle = '#ffd27a'; rounded(g, lx - 7, 436, 14, 18, 4); g.fill();
      g.strokeStyle = '#2a2026'; g.lineWidth = 2; rounded(g, lx - 7, 436, 14, 18, 4); g.stroke();
    }
    // skrzynki przed straganem
    g.fillStyle = '#3e2b25'; g.fillRect(982, 522, 36, 34); g.strokeStyle = '#1d1314'; g.lineWidth = 2; g.strokeRect(982, 522, 36, 34);
    g.fillStyle = '#4a332a'; g.fillRect(1218, 530, 34, 28); g.strokeRect(1218, 530, 34, 28);
  }

  function paintWell(g) {
    g.save();
    g.fillStyle = 'rgba(0,0,0,.36)'; g.beginPath(); g.ellipse(430, 602, 52, 14, 0, 0, TAU); g.fill();
    // kamienny krąg
    let gr = g.createLinearGradient(388, 560, 472, 600); gr.addColorStop(0, '#6c6b84'); gr.addColorStop(0.5, '#4a4b66'); gr.addColorStop(1, '#2b2d44');
    g.fillStyle = gr; g.beginPath(); g.ellipse(430, 578, 42, 14, 0, 0, TAU); g.fill();
    g.fillStyle = '#393b56'; g.fillRect(388, 578, 84, 20);
    g.beginPath(); g.ellipse(430, 598, 42, 14, 0, 0, TAU); g.fill();
    g.fillStyle = '#171b2c'; g.beginPath(); g.ellipse(430, 578, 31, 9, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(90,200,200,.42)'; g.beginPath(); g.ellipse(430, 580, 26, 7, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(20,22,36,.5)'; g.lineWidth = 1.5; for (const x of [404, 416, 444, 456]) { g.beginPath(); g.moveTo(x, 582); g.lineTo(x, 596); g.stroke(); }
    // daszek
    g.fillStyle = '#2f2428'; g.fillRect(398, 522, 6, 58); g.fillRect(456, 522, 6, 58);
    g.fillStyle = '#3a2c33'; g.beginPath(); g.moveTo(388, 528); g.lineTo(430, 500); g.lineTo(472, 528); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(160,190,255,.22)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(430, 500); g.lineTo(472, 528); g.stroke();
    g.strokeStyle = '#6a5a48'; g.lineWidth = 2; g.beginPath(); g.moveTo(430, 520); g.lineTo(430, 566); g.stroke();
    g.fillStyle = '#4a3528'; rounded(g, 423, 560, 14, 12, 2); g.fill();
    g.restore();
  }

  function paintChest(g, x, y) {
    g.save(); g.translate(x, y);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 16, 26, 7, 0, 0, TAU); g.fill();
    const gr = g.createLinearGradient(0, -8, 0, 16); gr.addColorStop(0, '#7b4c2e'); gr.addColorStop(1, '#3b2219');
    g.fillStyle = gr; rounded(g, -20, -6, 40, 22, 3); g.fill();
    g.fillStyle = '#5a3523'; g.beginPath(); g.moveTo(-20, -6); g.quadraticCurveTo(0, -24, 20, -6); g.closePath(); g.fill();
    g.strokeStyle = '#e3bc75'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.stroke();
    g.fillStyle = '#ffd166'; rounded(g, -4, -3, 8, 9, 2); g.fill();
    g.strokeStyle = '#c69a55'; g.lineWidth = 2; rounded(g, -20, -6, 40, 22, 3); g.stroke();
    g.restore();
  }

  function paintHero(g, x, y, s = 1) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = 'rgba(0,0,0,.42)'; g.beginPath(); g.ellipse(0, 4, 30, 8, 0, 0, TAU); g.fill();
    // peleryna
    let gr = g.createLinearGradient(-26, -66, 18, 0); gr.addColorStop(0, '#1f3a5e'); gr.addColorStop(1, '#0e1728');
    g.fillStyle = gr; g.beginPath(); g.moveTo(-12, -66); g.quadraticCurveTo(-44, -38, -34, 2); g.lineTo(10, 2); g.lineTo(16, -58); g.closePath(); g.fill();
    // nogi
    g.fillStyle = '#141b2a'; rounded(g, -12, -36, 10, 36, 4); g.fill(); rounded(g, 3, -36, 10, 36, 4); g.fill();
    g.fillStyle = '#2c3a57'; g.fillRect(-14, -5, 14, 7); g.fillRect(2, -5, 14, 7);
    // tors
    gr = g.createLinearGradient(-20, -76, 20, -32); gr.addColorStop(0, '#4d6f9e'); gr.addColorStop(0.55, '#2d466e'); gr.addColorStop(1, '#172642');
    g.fillStyle = gr; rounded(g, -18, -72, 36, 42, 12); g.fill();
    g.fillStyle = '#e3bc75'; g.fillRect(-3, -66, 6, 30); g.beginPath(); g.arc(0, -58, 5, 0, TAU); g.fill();
    // ramiona
    g.fillStyle = '#314b76'; rounded(g, -25, -68, 11, 32, 5); g.fill(); rounded(g, 14, -68, 11, 32, 5); g.fill();
    // głowa
    g.fillStyle = '#e7c3a0'; g.beginPath(); g.arc(0, -84, 13, 0, TAU); g.fill();
    g.fillStyle = '#3d2a22'; g.beginPath(); g.arc(0, -88, 13.5, Math.PI, TAU); g.fill();
    g.fillStyle = '#2a1d18'; g.beginPath(); g.arc(0, -89, 13.5, Math.PI * 1.05, Math.PI * 1.95); g.fill();
    // miecz na plecach
    g.strokeStyle = '#c9d7ea'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(18, -66); g.lineTo(36, -100); g.stroke();
    g.strokeStyle = '#e3bc75'; g.lineWidth = 4; g.beginPath(); g.moveTo(13, -72); g.lineTo(24, -62); g.stroke();
    // pas
    g.fillStyle = '#3a2a22'; g.fillRect(-18, -38, 36, 6);
    g.restore();
  }

  function paintForeground(g) {
    // trawa i cienie na krawędziach
    g.fillStyle = '#0c1218'; g.beginPath(); g.moveTo(0, 720); g.lineTo(0, 612); g.quadraticCurveTo(86, 600, 156, 648); g.quadraticCurveTo(230, 676, 298, 720); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(1280, 720); g.lineTo(1280, 606); g.quadraticCurveTo(1200, 602, 1146, 648); g.quadraticCurveTo(1080, 676, 1010, 720); g.closePath(); g.fill();
    // płot
    g.strokeStyle = '#1b1922'; g.lineWidth = 5; g.lineCap = 'round';
    for (const x of [18, 56, 94, 132]) { g.beginPath(); g.moveTo(x, 638); g.lineTo(x, 692); g.stroke(); }
    g.beginPath(); g.moveTo(10, 654); g.lineTo(142, 662); g.moveTo(10, 676); g.lineTo(142, 684); g.stroke();
    // kamyki
    for (const [x, y, r] of [[226, 690, 9], [252, 702, 6], [1138, 696, 8], [1106, 708, 6], [542, 700, 5]]) { g.fillStyle = '#252738'; g.beginPath(); g.ellipse(x, y, r, r * 0.45, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(150,170,210,.14)'; g.beginPath(); g.ellipse(x - r * 0.2, y - r * 0.25, r * 0.55, r * 0.22, 0, 0, TAU); g.fill(); }
  }

  function paintStatic(g) {
    // ── niebo ──────────────────────────────────────────────
    let gr = g.createLinearGradient(0, 0, 0, 540);
    gr.addColorStop(0, '#030611'); gr.addColorStop(0.28, '#081227'); gr.addColorStop(0.52, '#162040'); gr.addColorStop(0.72, '#3b2b4e'); gr.addColorStop(0.88, '#7a4653'); gr.addColorStop(1, '#b46a58');
    g.fillStyle = gr; g.fillRect(0, 0, VW, VH);
    // ciepła łuna nad horyzontem
    const hg = g.createRadialGradient(640, 430, 20, 640, 430, 620);
    hg.addColorStop(0, 'rgba(255,160,110,.22)'); hg.addColorStop(0.45, 'rgba(200,100,120,.08)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = hg; g.fillRect(0, 120, VW, 480);
    // gwiazdy
    for (let i = 0; i < 190; i++) {
      const sx = art.hash(i, 31, 5) * VW, sy = Math.pow(art.hash(i, 37, 9), 1.4) * 360, r = 0.5 + art.hash(i, 41, 3) * 1.5;
      g.fillStyle = `rgba(225,230,255,${0.22 + art.hash(i, 43, 7) * 0.55})`;
      g.beginPath(); g.arc(sx, sy, r, 0, TAU); g.fill();
    }
    // księżyc
    glow(g, 1036, 112, 155, '#ffcf87', 0.22, 'screen');
    const mg = g.createRadialGradient(1022, 96, 5, 1036, 112, 58); mg.addColorStop(0, '#fff8e0'); mg.addColorStop(0.5, '#ffd898'); mg.addColorStop(1, '#d5905a');
    g.fillStyle = mg; g.beginPath(); g.arc(1036, 112, 50, 0, TAU); g.fill();
    g.fillStyle = 'rgba(140,90,60,.18)'; g.beginPath(); g.arc(1050, 100, 11, 0, TAU); g.fill(); g.beginPath(); g.arc(1020, 126, 7, 0, TAU); g.fill(); g.beginPath(); g.arc(1054, 132, 5, 0, TAU); g.fill();
    g.fillStyle = 'rgba(20,18,44,.72)'; g.beginPath(); g.arc(1052, 98, 45, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,225,170,.10)'; g.beginPath(); g.arc(1036, 112, 50, 0, TAU); g.fill();
    // obłoki
    for (let i = 0; i < 6; i++) {
      const cx = 120 + i * 205, cy = 150 + (i % 3) * 54, cw = 190 + (i % 2) * 80;
      const cg = g.createRadialGradient(cx, cy, 10, cx, cy, cw); cg.addColorStop(0, 'rgba(110,120,180,.15)'); cg.addColorStop(1, 'rgba(110,120,180,0)');
      g.fillStyle = cg; g.beginPath(); g.ellipse(cx, cy, cw, 34, 0, 0, TAU); g.fill();
    }

    // ── góry i odległy zamek ───────────────────────────────
    drawRidge(g, 410, 82, '#1b2040', 1.3, 0);
    // śnieżne szczyty
    g.strokeStyle = 'rgba(190,210,255,.22)'; g.lineWidth = 2.5;
    for (const [sx, sy] of [[150, 330], [360, 344], [760, 334], [1090, 352]]) { g.beginPath(); g.moveTo(sx - 22, sy + 16); g.lineTo(sx, sy); g.lineTo(sx + 24, sy + 18); g.stroke(); }
    drawRidge(g, 435, 55, '#131a31', 2.7, 150);
    // zamek na lewym wzgórzu
    g.save(); g.translate(128, 372); g.fillStyle = '#0d1224';
    g.fillRect(-66, -44, 132, 50);
    for (const [tx, tw, th, roof] of [[-74, 26, 66, 26], [-36, 34, 96, 40], [4, 28, 74, 28], [44, 24, 58, 24], [72, 20, 42, 18]]) {
      g.fillRect(tx - tw / 2, -th, tw, th);
      g.beginPath(); g.moveTo(tx - tw / 2 - 5, -th); g.lineTo(tx, -th - roof); g.lineTo(tx + tw / 2 + 5, -th); g.closePath(); g.fill();
    }
    g.fillStyle = 'rgba(255,190,110,.65)';
    for (const [wx, wy] of [[-74, -44], [-36, -66], [-36, -30], [4, -50], [44, -36], [72, -24]]) g.fillRect(wx - 2, wy, 4, 6);
    g.restore();
    // las
    g.fillStyle = '#0b1220';
    for (let x = -10; x < VW + 20; x += 22) {
      const h = 26 + art.hash(x, 3, 13) * 42, w = 14 + art.hash(x, 5, 17) * 14, by = 458;
      g.beginPath(); g.moveTo(x - w, by); g.lineTo(x, by - h); g.lineTo(x + w, by); g.closePath(); g.fill();
    }
    // dalekie dachy
    g.fillStyle = '#0c1120';
    for (let i = 0; i < 14; i++) {
      const x = i * 98 + (i % 2) * 24, w = 52 + (i % 3) * 18, h = 22 + (i % 4) * 10, by = 462;
      g.fillRect(x, by - h, w, h); g.beginPath(); g.moveTo(x - 8, by - h); g.lineTo(x + w / 2, by - h - 20); g.lineTo(x + w + 8, by - h); g.closePath(); g.fill();
      if (i % 3 === 0) { g.fillStyle = 'rgba(255,200,120,.55)'; g.fillRect(x + w * 0.4, by - h + 8, 5, 7); g.fillStyle = '#0c1120'; }
    }

    // ── ziemia i plac ──────────────────────────────────────
    gr = g.createLinearGradient(0, 448, 0, VH); gr.addColorStop(0, '#141a2a'); gr.addColorStop(0.4, '#1e1d2e'); gr.addColorStop(1, '#0b0e18');
    g.fillStyle = gr; g.fillRect(0, 448, VW, VH - 448);
    g.fillStyle = '#11182a'; g.fillRect(0, 448, VW, 14);
    // bruk placu
    g.save();
    g.beginPath(); g.ellipse(640, 606, 700, 222, 0, 0, TAU); g.clip();
    const pg = g.createRadialGradient(640, 566, 40, 640, 600, 690);
    pg.addColorStop(0, '#4b3f52'); pg.addColorStop(0.35, '#363147'); pg.addColorStop(0.72, '#222338'); pg.addColorStop(1, '#12152a');
    g.fillStyle = pg; g.fillRect(0, 380, VW, 360);
    // kamienie
    for (let row = 0; row < 15; row++) {
      const y = 480 + row * 17, w = 44 + row * 4.2, off = (row % 2) * w * 0.5;
      for (let x = -w; x < VW + w; x += w) {
        const h = art.hash(Math.round(x + off), row, 21);
        g.fillStyle = h > 0.5 ? `rgba(190,180,220,${0.025 + h * 0.04})` : `rgba(0,0,0,${0.06 + h * 0.08})`;
        g.beginPath(); g.ellipse(x + off + w / 2, y, w * 0.46, 7.2, 0, 0, TAU); g.fill();
      }
    }
    // ścieżka do portalu
    const pathG = g.createLinearGradient(0, 470, 0, 720); pathG.addColorStop(0, 'rgba(140,130,190,.20)'); pathG.addColorStop(1, 'rgba(90,70,120,.04)');
    g.fillStyle = pathG; g.beginPath(); g.moveTo(636, 478); g.lineTo(702, 478); g.lineTo(782, 720); g.lineTo(548, 720); g.closePath(); g.fill();
    g.restore();
    // krawędź placu
    g.strokeStyle = 'rgba(170,160,220,.14)'; g.lineWidth = 2; g.beginPath(); g.ellipse(640, 606, 700, 222, 0, 0, TAU); g.stroke();

    // ── budynki ────────────────────────────────────────────
    paintForge(g);
    paintPortal(g);
    paintTavern(g);
    paintChapel(g);
    paintMira(g);

    // ── detale placu ───────────────────────────────────────
    paintWell(g);
    paintChest(g, 612, 574);
    lampPost(g, 560, 600, 92);
    lampPost(g, 782, 566, 96);
    lampPost(g, 352, 594, 84);
    lampPost(g, 966, 624, 86);
    // mały nagrobek i kwiaty przy kaplicy
    g.fillStyle = '#3c3d57'; g.beginPath(); g.moveTo(922, 548); g.lineTo(922, 528); g.quadraticCurveTo(932, 518, 942, 528); g.lineTo(942, 548); g.closePath(); g.fill();
    g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(932, 550, 18, 5, 0, 0, TAU); g.fill();
    for (const [fx, fy, fc] of [[956, 548, '#ff8fb3'], [964, 552, '#ffd166'], [948, 554, '#c58cff']]) { g.fillStyle = fc; g.beginPath(); g.arc(fx, fy, 3.5, 0, TAU); g.fill(); g.strokeStyle = 'rgba(90,140,100,.7)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(fx, fy + 2); g.lineTo(fx, fy + 12); g.stroke(); }

    // ── bohater i Lumen ────────────────────────────────────
    paintHero(g, 682, 648, 1.0);
    glow(g, 646, 606, 42, '#7ee8e0', 0.4, 'lighter');
    g.fillStyle = '#d8fbff'; g.beginPath(); g.arc(646, 606, 7, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(644, 604, 2.6, 0, TAU); g.fill();

    // drzewa i zieleń na planach
    tree(g, 52, 548, 1.28, '#0a111b', '#10251f');
    tree(g, 1220, 566, 1.12, '#0a111b', '#10231f');
    // winorośl na murku
    g.strokeStyle = 'rgba(80,130,90,.6)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 548); g.quadraticCurveTo(80, 540, 150, 588); g.stroke();

    paintForeground(g);

    // delikatna winieta
    const vg = g.createRadialGradient(VW / 2, VH * 0.48, VH * 0.26, VW / 2, VH * 0.52, VW * 0.66);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(0.66, 'rgba(4,6,14,.26)'); vg.addColorStop(1, 'rgba(2,3,8,.78)');
    g.fillStyle = vg; g.fillRect(0, 0, VW, VH);
  }

  function paintDynamic(g, t) {
    // zorza polarna
    g.save(); g.globalCompositeOperation = 'screen';
    for (let k = 0; k < 3; k++) {
      const y0 = 78 + k * 44, amp = 26 + k * 12, ph = t * (0.18 + k * 0.05) + k * 2.1;
      const lg = g.createLinearGradient(0, 0, VW, 0);
      lg.addColorStop(0, 'rgba(90,220,200,0)'); lg.addColorStop(0.25, k === 1 ? 'rgba(150,120,255,.16)' : 'rgba(90,230,200,.15)');
      lg.addColorStop(0.55, k === 1 ? 'rgba(255,120,200,.10)' : 'rgba(130,210,255,.13)'); lg.addColorStop(0.82, 'rgba(120,240,210,.09)'); lg.addColorStop(1, 'rgba(90,220,200,0)');
      g.strokeStyle = lg; g.lineWidth = 34 - k * 6; g.lineCap = 'round';
      g.beginPath();
      for (let x = 40; x <= VW - 40; x += 46) {
        const y = y0 + Math.sin(x * 0.0042 + ph) * amp + Math.sin(x * 0.011 + ph * 1.7 + k) * amp * 0.35;
        x === 40 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.stroke();
    }
    g.restore();

    // migające gwiazdy
    for (let i = 0; i < 42; i++) {
      const sx = art.hash(i, 31, 5) * VW, sy = Math.pow(art.hash(i, 37, 9), 1.4) * 280, tw = 0.25 + 0.7 * Math.abs(Math.sin(t * (0.6 + art.hash(i, 5, 2) * 1.5) + i * 1.7));
      g.fillStyle = `rgba(235,240,255,${tw * 0.8})`; g.beginPath(); g.arc(sx, sy, 1.1 + art.hash(i, 9, 4) * 1.2, 0, TAU); g.fill();
    }

    // portal: wir
    g.save(); portalInnerPath(g); g.clip();
    const pgr = g.createRadialGradient(669, 384, 4, 669, 384, 110);
    pgr.addColorStop(0, 'rgba(230,255,255,.95)'); pgr.addColorStop(0.22, 'rgba(126,232,224,.9)'); pgr.addColorStop(0.55, 'rgba(92,88,200,.78)'); pgr.addColorStop(1, 'rgba(22,12,50,.96)');
    g.fillStyle = pgr; g.fillRect(620, 270, 100, 210);
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      const a = t * (0.7 + i * 0.08) + i * 1.31, rx = 18 + i * 5.5, ry = 58 - i * 3.5;
      g.strokeStyle = i % 2 ? 'rgba(190,255,250,.34)' : 'rgba(210,160,255,.30)'; g.lineWidth = 3.2;
      g.beginPath(); g.ellipse(669 + Math.cos(a) * 6, 386 + Math.sin(a * 0.7) * 8, rx, ry, Math.sin(a * 0.5) * 0.35, a, a + 2.5); g.stroke();
    }
    for (let i = 0; i < 14; i++) {
      const pr = (t * 0.35 + i / 14) % 1, ang = i * 2.4 + t * 1.3, rad = 10 + pr * 44;
      g.fillStyle = `rgba(230,255,252,${(1 - pr) * 0.8})`; g.beginPath(); g.arc(669 + Math.cos(ang) * rad * 0.5, 430 - pr * 120 + Math.sin(ang) * rad * 0.28, 1.8, 0, TAU); g.fill();
    }
    g.restore();
    // łuna portalu
    const pulse = 0.32 + 0.08 * Math.sin(t * 2.1);
    glow(g, 669, 390, 185, '#7ee8e0', pulse * 0.55, 'screen');
    glow(g, 594, 296, 26, '#8ef4ec', 0.42 + 0.18 * Math.sin(t * 3.2), 'lighter');
    glow(g, 744, 296, 26, '#8ef4ec', 0.42 + 0.18 * Math.sin(t * 3.2 + 1), 'lighter');
    // runy na łuku
    g.save(); g.strokeStyle = `rgba(150,250,240,${0.34 + 0.25 * Math.sin(t * 2.4)})`; g.lineWidth = 2;
    for (const [rx, ry] of [[614, 352], [612, 398], [616, 432], [724, 352], [726, 398], [722, 432]]) { g.beginPath(); g.arc(rx, ry, 4.5, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(rx - 4, ry); g.lineTo(rx + 4, ry); g.stroke(); }
    g.restore();

    // okna: drgające światło
    const fl = (x, sp = 6.5) => 0.82 + 0.18 * Math.sin(t * sp + x);
    glow(g, 156, 394, 82, '#ffb65c', 0.16 * fl(1), 'screen');
    glow(g, 274, 384, 58, '#ffb65c', 0.13 * fl(2), 'screen');
    glow(g, 394, 364, 50, '#ffad55', 0.13 * fl(3), 'screen');
    glow(g, 512, 390, 110, '#ff8a2a', 0.22 * fl(4, 8), 'screen');
    glow(g, 512, 390, 46, '#ffd166', 0.25 * fl(5, 9), 'lighter');
    glow(g, 592, 355, 38, '#ff9f4d', 0.16 * fl(6), 'screen');
    glow(g, 920, 380, 86, '#a8ecff', 0.14 * fl(7, 4), 'screen');
    glow(g, 848, 318, 46, '#9fe8ff', 0.20 * fl(8, 5), 'screen');
    glow(g, 848, 130, 30, '#ffe08a', 0.32 + 0.12 * Math.sin(t * 2.6), 'screen');
    glow(g, 1100, 500, 150, '#ffb65c', 0.18 * fl(9), 'screen');
    glow(g, 1032, 446, 40, '#ffd27a', 0.28 * fl(10), 'lighter');
    glow(g, 1196, 446, 40, '#ffd27a', 0.28 * fl(11), 'lighter');
    glow(g, 200, 400, 30, '#ffd27a', 0.25, 'lighter');
    // latarnie
    for (const [lx, ly, sp] of [[578, 472, 5.5], [800, 470, 6.2], [370, 510, 5.8], [984, 538, 6.6]]) {
      const a = 0.27 + 0.09 * Math.sin(t * sp + lx * 0.03);
      glow(g, lx, ly, 62, '#ffd27a', a, 'screen'); glow(g, lx, ly, 18, '#fff0c0', a * 1.2, 'lighter');
      g.fillStyle = `rgba(255,225,160,${0.65 + 0.25 * Math.sin(t * sp + lx)})`; g.beginPath(); g.arc(lx, ly, 4, 0, TAU); g.fill();
    }
    // plamy światła na bruku
    g.save(); g.globalCompositeOperation = 'screen';
    for (const [lx, ly, rw, rh, a] of [[156, 512, 95, 26, 0.11], [512, 474, 86, 22, 0.15], [920, 492, 80, 22, 0.10], [1112, 560, 105, 28, 0.11], [669, 510, 88, 22, 0.15]]) {
      const lg = g.createRadialGradient(lx, ly, 2, lx, ly, rw);
      lg.addColorStop(0, `rgba(255,190,110,${a})`); lg.addColorStop(1, 'rgba(255,190,110,0)');
      g.fillStyle = lg; g.beginPath(); g.ellipse(lx, ly, rw, rh, 0, 0, TAU); g.fill();
    }
    g.restore();

    // dym z kominów
    for (const [sx, sy, n] of [[159, 176, 7], [492, 178, 8]]) {
      for (let i = 0; i < n; i++) {
        const p = ((t * 0.16 + i / n) % 1), r = 8 + p * 24, x = sx + Math.sin(p * 5 + i) * (10 + p * 24) + p * 28, y = sy - p * 104;
        g.fillStyle = `rgba(160,155,185,${(1 - p) * 0.24})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
      }
    }
    // iskry z kuźni
    for (let i = 0; i < 22; i++) {
      const p = (t * (0.35 + (i % 5) * 0.05) + i * 0.173) % 1, x = 512 + Math.sin(i * 7.1 + t * 0.8) * (8 + p * 36), y = 394 - p * 120;
      g.fillStyle = `rgba(255,${140 + (i % 4) * 24},60,${(1 - p) * 0.9})`; g.beginPath(); g.arc(x, y, 1.2 + (i % 3) * 0.7, 0, TAU); g.fill();
    }
    // świetliki
    for (let i = 0; i < 28; i++) {
      const bx = 220 + art.hash(i, 9, 41) * 900, by = 470 + art.hash(i, 13, 43) * 150;
      const x = bx + Math.sin(t * (0.25 + art.hash(i, 2, 7) * 0.3) + i) * 22, y = by + Math.cos(t * (0.2 + art.hash(i, 3, 7) * 0.3) + i * 1.7) * 13;
      const a = Math.max(0, Math.sin(t * (0.8 + art.hash(i, 4, 7) * 1.1) + i * 2.3));
      if (a < 0.06) continue;
      glow(g, x, y, 10, i % 3 ? '#ffd27a' : '#8ff4e6', a * 0.42, 'lighter');
      g.fillStyle = `rgba(255,245,200,${a * 0.85})`; g.beginPath(); g.arc(x, y, 1.5, 0, TAU); g.fill();
    }
    // Lumen
    const lx = 646 + Math.sin(t * 1.3) * 5, ly = 606 + Math.sin(t * 1.9) * 4;
    glow(g, lx, ly, 36 + Math.sin(t * 3) * 5, '#7ee8e0', 0.36, 'screen');
    g.fillStyle = '#e8ffff'; g.beginPath(); g.arc(lx, ly, 6.2, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(lx - 2, ly - 2, 2.2, 0, TAU); g.fill();
    // delikatna mgła przy ziemi
    for (let i = 0; i < 4; i++) {
      const off = (t * (9 + i * 4) + i * 360) % (VW + 540) - 270;
      const fg = g.createRadialGradient(off, 560 + i * 24, 10, off, 560 + i * 24, 340);
      fg.addColorStop(0, `rgba(160,160,205,${0.055 - i * 0.008})`); fg.addColorStop(1, 'rgba(160,160,205,0)');
      g.fillStyle = fg; g.beginPath(); g.ellipse(off, 560 + i * 24, 360, 54, 0, 0, TAU); g.fill();
    }
  }

  let cache = null, cacheKey = '';

  art.drawTown = function (canvas, time) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 4 || rect.height < 4) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.max(2, Math.round(rect.width * dpr)), ch = Math.max(2, Math.round(rect.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; cache = null; }
    const scale = Math.min(cw / VW, ch / VH);
    const ox = (cw - VW * scale) / 2, oy = (ch - VH * scale) / 2;
    const key = cw + 'x' + ch;
    if (!cache || cacheKey !== key) {
      cache = document.createElement('canvas'); cache.width = cw; cache.height = ch;
      const g = cache.getContext('2d'); g.fillStyle = '#050810'; g.fillRect(0, 0, cw, ch); g.setTransform(scale, 0, 0, scale, ox, oy);
      paintStatic(g);
      cacheKey = key;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(cache, 0, 0);
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
    paintDynamic(ctx, time || 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  };
})();
