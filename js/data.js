/* Impresownia Quiz – dane, kategorie i pomocnicze funkcje */
(function () {
  const U = {
    esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    },
    attr(obj) { return U.esc(JSON.stringify(obj)); },
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    sample(arr, n) { return U.shuffle(arr).slice(0, n); },
    pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
    clamp(v, a, b) { return Math.max(a, Math.min(b, v)); },
    fmt(n) { return new Intl.NumberFormat('pl-PL').format(Number(n) || 0); },
    cleanNick(s) { return String(s == null ? '' : s).replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16); }
  };
  window.U = U;

  window.AVATARS = ['🦊', '🐸', '🐙', '🦄', '🐼', '🦁', '🐨', '🐯', '🦖', '🐵', '🐧', '🦉', '🍕', '👽', '🤖', '😎'];

  window.PLAYER_COLORS = ['#ff4f8b', '#2fe3c3'];
  window.PLAYER_SOFT = ['#ffd6e4', '#c9fbf3'];

  window.QUIZ_CATEGORIES = [
    { id: 'polska', name: 'Polska', emoji: '🇵🇱', color: '#ff4f8b', desc: 'Historia, miasta i polskie smaczki' },
    { id: 'historia', name: 'Historia', emoji: '🏛️', color: '#ffb347', desc: 'Władcy, daty i wielkie wydarzenia' },
    { id: 'geografia', name: 'Geografia', emoji: '🗺️', color: '#2fe3c3', desc: 'Rzeki, góry, oceany i państwa' },
    { id: 'swiat', name: 'Świat', emoji: '🌍', color: '#4bb8ff', desc: 'Stolice, kultura i rekordy globu' },
    { id: 'nauka', name: 'Nauka', emoji: '🔬', color: '#9b7bff', desc: 'Fizyka, chemia i biologiczne fakty' },
    { id: 'przyroda', name: 'Przyroda', emoji: '🌿', color: '#b8ff5a', desc: 'Zwierzęta, rośliny i natura' },
    { id: 'kosmos', name: 'Kosmos', emoji: '🚀', color: '#7c6cff', desc: 'Planety, gwiazdy i podboje space' },
    { id: 'sport', name: 'Sport', emoji: '⚽', color: '#37e6a9', desc: 'Piłka, olimpiady i rekordy' },
    { id: 'muzyka', name: 'Muzyka', emoji: '🎵', color: '#ff6fb5', desc: 'Zespoły, hity i instrumenty' },
    { id: 'film', name: 'Film i serial', emoji: '🎬', color: '#ffc93c', desc: 'Kultowe filmy, seriale i cytaty' },
    { id: 'popkultura', name: 'Popkultura', emoji: '🎮', color: '#ff8a3d', desc: 'Gry, internet i superheroes' },
    { id: 'literatura', name: 'Książki', emoji: '📚', color: '#d6a77a', desc: 'Lektury, autorzy i bohaterowie' },
    { id: 'sztuka', name: 'Sztuka', emoji: '🎨', color: '#e879f9', desc: 'Obrazy, architektura i style' },
    { id: 'technologia', name: 'Technologia', emoji: '💻', color: '#38bdf8', desc: 'Komputery, internet i wynalazki' },
    { id: 'jedzenie', name: 'Jedzenie', emoji: '🍕', color: '#fb7185', desc: 'Kuchnie świata i smaki' },
    { id: 'impreza', name: 'Impreza i gry', emoji: '🎉', color: '#facc15', desc: 'Zabawy, gry i dobry humor' }
  ];

  window.IMP = { quiz: [] };
  window.IMP.addQuestions = function (arr) {
    arr.forEach(item => {
      const q = {
        cat: item[0],
        q: item[1],
        a: item[2],
        c: typeof item[3] === 'number' ? item[3] : 0,
        why: item[4] || ''
      };
      window.IMP.quiz.push(q);
    });
  };
})();
