/* Impresownia – dane gier i pomocnicze funkcje */
(function () {
  const U = {
    esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    },
    attr(obj) {
      return U.esc(JSON.stringify(obj));
    },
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
    fmt(n) { return new Intl.NumberFormat('pl-PL').format(n); },
    escText(s) { return U.esc(s).replace(/\n/g, '<br>'); }
  };
  window.U = U;
  window.IMP = {};

  window.PLAYER_COLORS = ['#ff4f8b', '#2fe3c3', '#ffd84d'];
  window.PLAYER_SOFT = ['#ffd6e4', '#c9fbf3', '#fff2bf'];
  window.AVATARS = ['🦊', '🐸', '🐙', '🦄', '🐼', '🦁', '🐨', '🐯', '🦖', '🐵', '🐧', '🦉', '🍕', '👽', '🤖', '😎'];

  window.GAMES = [
    { id: 'quiz', title: 'Quiz Imprezowy', emoji: '🧠', category: 'quizy', catLabel: 'Quiz', tagline: 'Wiedza, refleks i lekka złośliwość pytań.', desc: 'Kto uważał na lekcjach, a kto zgaduje z miną znawcy? Pytania z całego świata, polskie smaczki i imprezowe fakty.', minPlayers: 2, maxPlayers: 3, meta: '8–9 pytań', time: 'ok. 8 min', color: '#9b7bff', rules: ['Pytania zadawane są po kolei – jedno pytanie = jeden gracz.', 'Masz 18 sekund. Im szybciej odpowiesz, tym więcej punktów (100 + bonus za czas).', 'Za poprawną odpowiedź dostajesz punkty, za błędną – zero. Nie ma pytań ujemnych.'] },
    { id: 'race', title: 'Wyścig po złote koło', emoji: '🏎️', category: 'zrecznosc', catLabel: 'Zręczność', tagline: 'Palec w górę, gaz do dechy i jedziemy!', desc: 'Najbardziej spocony wyścig na świecie. Każdy ma swój pas, każdy ma swój przycisk GAZ. Kto pierwszy minie metę?', minPlayers: 2, maxPlayers: 3, meta: '1 wyścig · 100 m', time: 'ok. 2 min', color: '#ff7a3d', rules: ['Po odliczaniu 3-2-1 każdy gracz wciska swój przycisk GAZ jak najszybciej.', 'Każde wciśnięcie dodaje pędu, ale auto szybko zwalnia – liczy się rytm!', 'Pierwszy na mecie zdobywa 100 pkt, drugi 60, trzeci 30.'] },
    { id: 'truth', title: 'Prawda czy Śmiałość', emoji: '😈', category: 'towarzyskie', catLabel: 'Towarzyska', tagline: 'Kłamiesz jak z nut albo robisz rzecz odważną.', desc: 'Klasyk każdej imprezy w wersji, która nie pozwala się wykręcić. Wybierasz: szczera spowiedź czy akcja na żywo?', minPlayers: 2, maxPlayers: 3, meta: '3–4 karty na gracza', time: 'ok. 10 min', color: '#ff4f8b', rules: ['W swojej turze wybierasz: PRAWDA albo ŚMIAŁOŚĆ.', 'Prawda = szczera odpowiedź na pytanie. Śmiałość = wykonanie zadania tutaj i teraz.', 'Za podjęte wyzwanie zdobywasz 10 pkt. Poddanie się = 0 pkt (i lekki wstyd).'] },
    { id: 'never', title: 'Nigdy przenigdy', emoji: '🙈', category: 'towarzyskie', catLabel: 'Towarzyska', tagline: 'Przyznajcie się… wszyscy wiedzą, że to ty.', desc: 'Osiem zdań zaczynających się od „Nigdy przenigdy…”. Głosujecie, kto najbardziej pasuje do historii. Bez litości.', minPlayers: 2, maxPlayers: 3, meta: '8 rund', time: 'ok. 8 min', color: '#7c6cff', rules: ['Przeczytajcie zdanie i zagłosujcie, kto najbardziej do niego pasuje. Można głosować na siebie.', 'Osoba z największą liczbą głosów dostaje 10 pkt reputacji (przy remisie remisujący po 5 pkt).', 'Każdy, kto trafił głosem w zwycięzcę rundy, dostaje dodatkowe 3 pkt „nosa”.'] },
    { id: 'penalty', title: 'Karny na gwizdek', emoji: '⚽', category: 'zrecznosc', catLabel: 'Zręczność', tagline: 'Jeden ruch palca. Cała nadzieja w oku i nerwach.', desc: 'Stoisz przed bramką, a celownik pędzi od słupka do słupka. Zatrzymaj go w okienku i wpisz się do historii.', minPlayers: 2, maxPlayers: 3, meta: '4 strzały na gracza', time: 'ok. 5 min', color: '#37e6a9', rules: ['Celownik lata po bramce coraz szybciej. Kliknij STRZAŁ, gdy znajdzie się w zielonej strefie.', 'Środek okienka = 15 pkt. Zielona strefa = 10 pkt. Słupek lub obok = 0 pkt.', 'Każdy oddaje po 4 strzały. Kolejność jest naprzemienna.'] },
    { id: 'spy', title: 'Szpieg wśród imprezowiczów', emoji: '🕵️', category: 'towarzyskie', catLabel: 'Towarzyska', tagline: 'Wszyscy znają hasło. On jeden blefuje.', desc: 'Tajne hasło, jeden intruz i trzy rundy przesłuchań. Zadawajcie sprytne pytania, obserwujcie miny i wskażcie szpiega.', minPlayers: 3, maxPlayers: 3, meta: '3 rundy · tylko 3 graczy', time: 'ok. 10 min', color: '#ffd84d', rules: ['Każdy dostaje hasło – poza szpiegiem, który zna tylko kategorię.', 'Po kolei mówicie jedno zdanie lub słowo kojarzące się z hasłem. Szpieg musi blefować.', 'Głosujecie, kto jest szpiegiem. Złapany szpieg może jeszcze odgadnąć hasło z 4 opcji.'] },
    { id: 'potato', title: 'Gorący Ziemniak', emoji: '💣', category: 'zrecznosc', catLabel: 'Zręczność', tagline: 'Mów, podawaj dalej i modl się, żeby nie wybuchło.', desc: 'Losowe hasło, tykająca bomba i kategoria, w której trzeba szybko wymyślać słowa. Podaj ziemniaka, zanim będzie BUM.', minPlayers: 2, maxPlayers: 3, meta: '5 rund', time: 'ok. 4 min', color: '#ff5b45', rules: ['W rundzie widzicie kategorię. Gracz trzymający ziemniaka mówi jedno pasujące słowo i podaje go dalej.', 'Czas wybuchu jest ukryty i za każdym razem inny. Nie da się go przewidzieć!', 'Kto trzyma ziemniaka w momencie wybuchu, nie dostaje punktów. Pozostali gracze po 10 pkt.'] },
    { id: 'emoji', title: 'Film w emoji', emoji: '🎬', category: 'quizy', catLabel: 'Quiz', tagline: 'Trzy obrazki, zero podpowiedzi, jeden znany film.', desc: '🦁👑? 🚢🧊? Rozszyfruj kultowe filmy i seriale zapisane wyłącznie w emoji. Łatwe? Poczekaj do trzeciej planszy.', minPlayers: 2, maxPlayers: 3, meta: '8–9 łamigłówek', time: 'ok. 6 min', color: '#ffc93c', rules: ['Na ekranie pojawiają się emoji, a pod nimi cztery tytuły. Wybierz ten, który pasuje.', 'Masz 20 sekund. Za poprawne odpowiedzi dostajesz 100 pkt + bonus za szybkość.', 'Pytania idą na zmianę, więc każdy ma swoją szansę na zostanie kinowym alfą.'] },
    { id: 'percent', title: 'Ile to procent?', emoji: '📊', category: 'quizy', catLabel: 'Quiz', tagline: 'Strzelaj procentem. Blisko prawdy to za mało.', desc: 'Ile procent oceanów? A ile procent imprezowiczów zasypia przed północą? Suwak w dłoń i sprawdzamy, kto ma najlepsze wyczucie.', minPlayers: 2, maxPlayers: 3, meta: '8 pytań', time: 'ok. 7 min', color: '#4bb8ff', rules: ['Ustaw suwakiem swoją prognozę od 0 do 100% i zatwierdź.', 'Najbliżej prawdy = 10 pkt. Drugi wynik = 5 pkt. Trafienie w granicach ±2 pkt = dodatkowe 5 pkt.', 'W rundzie liczy się każdy gracz – nawet jeśli nie trafiłeś, nadal możesz zdobyć punkty za drugie miejsce.'] },
    { id: 'most', title: 'Kto najbardziej?', emoji: '👑', category: 'towarzyskie', catLabel: 'Towarzyska', tagline: 'Prawda boli, ale punkty leczą.', desc: 'Kto z was zdominowałby karaoke? Kto najprędzej wydałby milion? Głosujecie na siebie nawzajem, a potem patrzycie, kto się rumieni.', minPlayers: 2, maxPlayers: 3, meta: '8 rund', time: 'ok. 6 min', color: '#ff8a3d', rules: ['Przeczytajcie pytanie „Kto najbardziej…?” i każdy wybiera jedną osobę (można na siebie).', 'Osoba z największą liczbą głosów dostaje 10 pkt (przy remisie remisujący po 5 pkt).', 'Każdy, kto głosował na zwycięzcę rundy, dostaje +3 pkt.'] },
    { id: 'wheel', title: 'Koło Wyzwań', emoji: '🎡', category: 'kreatywne', catLabel: 'Kreatywna', tagline: 'Zakręć. Nie negocjuj. Wykonaj.', desc: 'Koło losuje jedno z 36 zadań – od łamania języka po mały stand-up. Kręćcie po kolei i zbierajcie punkty za odwagę.', minPlayers: 2, maxPlayers: 3, meta: '2 obroty na gracza', time: 'ok. 8 min', color: '#b28bff', rules: ['W swojej turze kręcisz kołem. Koło wylosuje wyzwanie z puli 36 zadań.', 'Wyzwania mają różną wartość: 5, 10 lub 15 pkt. Decydujesz, czy je wykonujesz.', 'Wykonane wyzwanie = punkty na Twoje konto. Odpuszczone = 0 pkt, ale nikt nie ocenia (głośno).'] },
    { id: 'charades', title: 'Czółko', emoji: '🤳', category: 'kreatywne', catLabel: 'Kreatywna', tagline: 'Telefon na czoło, 60 sekund i zero podpowiedzi.', desc: 'Kolejno każdy zakłada telefon na czoło (albo odwraca wzrok), a pozostali opisują hasła. Im więcej zgadniętych, tym lepiej.', minPlayers: 2, maxPlayers: 3, meta: '1 tura na gracza · 60 s', time: 'ok. 6 min', color: '#2fe3c3', rules: ['Zgadujący nie widzi haseł. Pozostali gracze opisują hasło – bez używania słów z karty!', 'Za każde zgadnięte hasło zgadujący dostaje 10 pkt. „Pass” nic nie kosztuje, ale traci się czas.', 'W osobnym trybie na telefonach: zgadujący trzyma telefon na czole, a pozostali widzą hasła i klikają ZGADŁ / PASS.'] }
  ];

  /* ------------------------------ QUIZ ------------------------------ */
  IMP.quiz = [
    { cat: 'Polska', q: 'Które miasto jest stolicą Polski?', a: ['Warszawa', 'Kraków', 'Poznań', 'Gdańsk'], c: 0, why: 'Warszawa jest stolicą od 1596 roku, choć Kraków do dziś bywa nazywany duchową stolicą kraju.' },
    { cat: 'Polska', q: 'Jak nazywa się najdłuższa rzeka w Polsce?', a: ['Wisła', 'Odra', 'Warta', 'Bug'], c: 0, why: 'Wisła ma 1047 km długości i wpada do Morza Bałtyckiego.' },
    { cat: 'Polska', q: 'Kto napisał „Pana Tadeusza”?', a: ['Adam Mickiewicz', 'Juliusz Słowacki', 'Henryk Sienkiewicz', 'Bolesław Prus'], c: 0, why: 'Epopeja narodowa powstała w latach 1832–1834 i została wydana w Paryżu.' },
    { cat: 'Polska', q: 'Co symbolizuje biało-czerwona flaga Polski?', a: ['Biel – pokój, czerwień – krew bohaterów', 'Biel – śnieg, czerwień – ogień', 'Biel – morze, czerwień – zachód słońca', 'Biel – papier, czerwień – pieczęć'], c: 0, why: 'Biel oznacza czystość i pokój, a czerwień – krew przelaną za ojczyznę.' },
    { cat: 'Polska', q: 'Jakie zwierzę jest symbolem Tatr i widnieje w herbie Zakopanego?', a: ['Kozica', 'Niedźwiedź', 'Orzeł', 'Żubr'], c: 0, why: 'Kozica to symbol Tatr, a jej sylwetka zdobi herb Zakopanego.' },
    { cat: 'Polska', q: 'Który polski taniec ludowy charakteryzuje się energicznym rytmem i jest tańczony m.in. na Podhalu?', a: ['Krakowiak', 'Polonez', 'Mazur', 'Kujawiak'], c: 0, why: 'Krakowiak to żywy taniec w metrum 2/4, popularny szczególnie w regionie krakowskim.' },
    { cat: 'Polska', q: 'Co produkuje się w Żywcu?', a: ['Piwo', 'Wino', 'Wódkę', 'Cydr'], c: 0, why: 'Żywiecki browar działa od 1856 roku i jest jednym z najstarszych w Polsce.' },
    { cat: 'Polska', q: 'Jak nazywa się najwyższy szczyt Polski?', a: ['Rysy', 'Giewont', 'Śnieżka', 'Babia Góra'], c: 0, why: 'Rysy mają 2499 m n.p.m. i leżą na granicy polsko-słowackiej.' },
    { cat: 'Świat', q: 'Który kraj ma najdłuższą linię brzegową na świecie?', a: ['Kanada', 'Rosja', 'Indonezja', 'Australia'], c: 0, why: 'Kanada ma ponad 200 tys. km linii brzegowej – więcej niż jakiekolwiek inne państwo.' },
    { cat: 'Świat', q: 'Jak nazywa się największa pustynia gorąca świata?', a: ['Sahara', 'Gobi', 'Kalahari', 'Atacama'], c: 0, why: 'Sahara ma ok. 9 mln km² i leży w Afryce Północnej.' },
    { cat: 'Świat', q: 'W którym mieście znajduje się Koloseum?', a: ['Rzym', 'Ateny', 'Mediolan', 'Neapol'], c: 0, why: 'Koloseum to amfiteatr Flawiuszów w Rzymie, ukończony w 80 roku n.e.' },
    { cat: 'Świat', q: 'Jaka waluta obowiązuje w Japonii?', a: ['Jen', 'Won', 'Juan', 'Rupia'], c: 0, why: 'Japoński jen (JPY) jest trzecią najczęściej handlowaną walutą świata.' },
    { cat: 'Świat', q: 'Kto namalował „Mona Lisę”?', a: ['Leonardo da Vinci', 'Michał Anioł', 'Rafael', 'Vincent van Gogh'], c: 0, why: 'Obraz powstawał ok. 1503–1519 i wisi w Luwrze w Paryżu.' },
    { cat: 'Świat', q: 'Które państwo jest najludniejsze na świecie?', a: ['Indie', 'Chiny', 'USA', 'Indonezja'], c: 0, why: 'Od 2023 roku Indie wyprzedziły Chiny pod względem liczby mieszkańców.' },
    { cat: 'Świat', q: 'Z jakiego kraju pochodzi potrawa paella?', a: ['Hiszpania', 'Włochy', 'Portugalia', 'Meksyk'], c: 0, why: 'Paella to danie z Walencji, przygotowywane na szerokiej patelni.' },
    { cat: 'Świat', q: 'Jak nazywa się cieśnina oddzielająca Europę od Afryki?', a: ['Cieśnina Gibraltarska', 'Cieśnina Bosfor', 'Cieśnina Mesyńska', 'Cieśnina Beringa'], c: 0, why: 'Ma zaledwie ok. 14 km szerokości w najwęższym miejscu.' },
    { cat: 'Popkultura', q: 'Kto wyreżyserował film „Titanic”?', a: ['James Cameron', 'Steven Spielberg', 'Ridley Scott', 'Christopher Nolan'], c: 0, why: 'James Cameron odpowiada także za „Avatara” i „Terminatora 2”.' },
    { cat: 'Popkultura', q: 'Jak nazywa się szkoła magii, do której uczęszcza Harry Potter?', a: ['Hogwart', 'Beauxbatons', 'Durmstrang', 'Ilvermorny'], c: 0, why: 'Hogwart został założony ponad tysiąc lat temu przez czterech założycieli.' },
    { cat: 'Popkultura', q: 'Który zespół nagrał „Bohemian Rhapsody”?', a: ['Queen', 'The Beatles', 'Led Zeppelin', 'Pink Floyd'], c: 0, why: 'Utwór ukazał się w 1975 roku na albumie „A Night at the Opera”.' },
    { cat: 'Popkultura', q: 'Jak nazywa się główny bohater serii gier „Wiedźmin”?', a: ['Geralt z Rivii', 'Ciri', 'Jaskier', 'Vesemir'], c: 0, why: 'Geralt jest wiedźminem ze Szkoły Wilka, zwanym Białym Wilkiem.' },
    { cat: 'Popkultura', q: 'Która platforma jest domem dla serialu „Stranger Things”?', a: ['Netflix', 'HBO Max', 'Disney+', 'Prime Video'], c: 0, why: 'Serial zadebiutował na Netfliksie w 2016 roku.' },
    { cat: 'Popkultura', q: 'Jak nazywa się najsłynniejszy gang z „Gwiezdnych wojen”, do którego należał Luke Skywalker?', a: ['Rebelia', 'Imperium', 'Zakon Jedi', 'Huttowie'], c: 0, why: 'Luke dołączył do Rebelii, walczącej z Galaktycznym Imperium.' },
    { cat: 'Popkultura', q: 'Który aktor wcielił się w Jacka Sparrowa?', a: ['Johnny Depp', 'Orlando Bloom', 'Brad Pitt', 'Antonio Banderas'], c: 0, why: 'Johnny Depp zagrał pirata w pięciu częściach „Piratów z Karaibów”.' },
    { cat: 'Popkultura', q: 'Jaka jest pełna nazwa zespołu, w którym śpiewa Billie Joe Armstrong?', a: ['Green Day', 'Green Peace', 'The Offspring', 'Blink-182'], c: 0, why: 'Green Day to amerykańska grupa punkrockowa założona w 1987 roku.' },
    { cat: 'Impreza', q: 'Co tradycyjnie robi się z tortem w dniu urodzin?', a: ['Zdmuchuje się świeczki i składa życzenie', 'Wrzuca się go do basenu', 'Chowa się go do szafy', 'Wysyła się go pocztą'], c: 0, why: 'Zdobycie życzenia przy jednym dmuchnięciu to podobno gwarancja, że się spełni.' },
    { cat: 'Impreza', q: 'Ile osób potrzebnych jest do klasycznego meczu siatkówki na plaży?', a: ['4 (po 2 w drużynie)', '2 (po 1 w drużynie)', '6 (po 3 w drużynie)', '8 (po 4 w drużynie)'], c: 0, why: 'W beach volleyu gra się parami, choć na podwórku każdy gra, jak chce.' },
    { cat: 'Impreza', q: 'Jak nazywa się gra, w której jedna osoba pokazuje hasło bez używania słów?', a: ['Kalambury', 'Chińczyk', 'Domino', 'Bingo'], c: 0, why: 'Kalambury to klasyk imprez – można pokazywać, rysować lub opisywać.' },
    { cat: 'Impreza', q: 'Co oznacza angielskie słowo „potluck” na imprezie?', a: ['Wspólna uczta, na którą każdy przynosi jedzenie', 'Losowanie prezentów', 'Wspólne sprzątanie po imprezie', 'Gra w karty'], c: 0, why: 'Potluck to zwyczaj, w którym goście dzielą się przyniesionymi daniami.' },
    { cat: 'Impreza', q: 'Który napój jest głównym składnikiem klasycznej margarity?', a: ['Tequila', 'Wódka', 'Rum', 'Gin'], c: 0, why: 'Margarita to tequila, sok z limonki i likier pomarańczowy. W wersji bezalkoholowej – limonada z cytryną.' },
    { cat: 'Impreza', q: 'Jak nazywa się osoba odpowiadająca za muzykę na imprezie?', a: ['DJ', 'Konferansjer', 'Sommelier', 'Choreograf'], c: 0, why: 'DJ (disc jockey) dobiera i miksuje utwory, pilnując energii parkietu.' },
    { cat: 'Impreza', q: 'Co należy zrobić, gdy ktoś na imprezie prosi o „jeszcze jedną piosenkę”?', a: ['Puścić ją i udawać, że to ostatnia', 'Wyłączyć muzykę', 'Zgasić światło', 'Wyjść z imprezy'], c: 0, why: 'To prawo fizyki imprezowej: „ostatnia piosenka” nigdy nie jest ostatnia.' },
    { cat: 'Impreza', q: 'Jak nazywa się popularna gra towarzyska z kolorowymi kartami i wybieraniem najzabawniejszej odpowiedzi?', a: ['Cards Against Humanity', 'Monopol', 'Jenga', 'Scrabble'], c: 0, why: 'Gra polega na dobieraniu szokujących odpowiedzi do zdań z luką – u nas w wersji łagodniejszej.' },
    { cat: 'Nauka i natura', q: 'Ile planet ma Układ Słoneczny?', a: ['8', '9', '7', '10'], c: 0, why: 'Pluton został przeklasyfikowany na planetę karłowatą w 2006 roku.' },
    { cat: 'Nauka i natura', q: 'Który gaz jest najobficiej występującym w atmosferze Ziemi?', a: ['Azot', 'Tlen', 'Dwutlenek węgla', 'Argon'], c: 0, why: 'Azot stanowi ok. 78% powietrza, tlen tylko ok. 21%.' },
    { cat: 'Nauka i natura', q: 'Jak nazywa się największe zwierzę na Ziemi?', a: ['Płetwal błękitny', 'Kaszalot', 'Słoń afrykański', 'Rekin wielorybi'], c: 0, why: 'Płetwal błękitny może mieć ponad 30 m długości i ważyć nawet 180 ton.' },
    { cat: 'Nauka i natura', q: 'Ile nóg ma pająk?', a: ['8', '6', '10', '4'], c: 0, why: 'Pająki mają osiem odnóży, a owady – sześć.' },
    { cat: 'Nauka i natura', q: 'Co jest głównym źródłem energii dla roślin podczas fotosyntezy?', a: ['Światło słoneczne', 'Ciepło ziemi', 'Dźwięk', 'Prąd elektryczny'], c: 0, why: 'Rośliny pochłaniają światło, wodę i dwutlenek węgla, produkując glukozę i tlen.' },
    { cat: 'Nauka i natura', q: 'Jak nazywa się najtwardsza naturalna substancja na Ziemi?', a: ['Diament', 'Kwarcy', 'Granit', 'Stal'], c: 0, why: 'Diament to odmiana węgla o niezwykle regularnej strukturze krystalicznej.' },
    { cat: 'Nauka i natura', q: 'Która planeta Układu Słonecznego jest najbliżej Słońca?', a: ['Merkury', 'Wenus', 'Ziemia', 'Mars'], c: 0, why: 'Merkury obiega Słońce w 88 dni i ma ekstremalne różnice temperatur.' },
    { cat: 'Nauka i natura', q: 'Co mierzy jednostka zwana hercem?', a: ['Częstotliwość', 'Głośność', 'Długość', 'Masę'], c: 0, why: '1 herc to jedno zdarzenie (drgnięcie) na sekundę.' },
    { cat: 'Sport', q: 'Ile punktów zdobywa się za rzut za trzy w koszykówce?', a: ['3', '2', '1', '4'], c: 0, why: 'Rzut zza linii 6,75 m (w NBA 7,24 m) liczy się za trzy punkty.' },
    { cat: 'Sport', q: 'Jak często odbywają się letnie igrzyska olimpijskie?', a: ['Co 4 lata', 'Co 2 lata', 'Co 5 lat', 'Co rok'], c: 0, why: 'Cykl olimpijski trwa cztery lata, a zimowe igrzyska odbywają się dwa lata po letnich.' },
    { cat: 'Sport', q: 'W jakim sporcie używa się terminu „spalony”?', a: ['Piłka nożna', 'Tenis', 'Siatkówka', 'Koszykówka'], c: 0, why: 'Spalony to sytuacja, w której zawodnik atakujący jest bliżej bramki niż przedostatni obrońca w chwili podania.' },
    { cat: 'Sport', q: 'Kto zdobył najwięcej tytułów mistrza świata Formuły 1 wspólnie z Michaelem Schumacherem?', a: ['Lewis Hamilton', 'Sebastian Vettel', 'Ayrton Senna', 'Max Verstappen'], c: 0, why: 'Hamilton i Schumacher mają po siedem tytułów mistrzowskich.' },
    { cat: 'Sport', q: 'Jak nazywa się najważniejszy turniej tenisowy rozgrywany na trawie?', a: ['Wimbledon', 'Roland Garros', 'US Open', 'Australian Open'], c: 0, why: 'Wimbledon odbywa się w Londynie od 1877 roku i wymaga tradycyjnego białego stroju.' },
    { cat: 'Sport', q: 'Ilu zawodników liczy drużyna piłki ręcznej na boisku?', a: ['7', '5', '6', '11'], c: 0, why: 'W piłce ręcznej gra po 7 zawodników z każdej strony, w tym bramkarz.' },
    { cat: 'Sport', q: 'Jak nazywa się polski skoczek narciarski, który zdobył cztery złote medale olimpijskie?', a: ['Kamil Stoch', 'Adam Małysz', 'Piotr Żyła', 'Dawid Kubacki'], c: 0, why: 'Kamil Stoch triumfował w Soczi (2014) i Pjongczangu (2018) na obu skoczniach.' },
    { cat: 'Sport', q: 'Co oznacza skrót „PKO BP” w nazwie ekstraligi żużlowej?', a: ['To nazwa sponsora tytularnego', 'Polski Klub Olimpijski', 'Puchar Krajowy Open', 'Piłkarski Klub Oberligi'], c: 0, why: 'PKO Bank Polski jest sponsorem tytularnym najwyższej klasy rozgrywkowej w Polsce.' }
  ];
  // poprawka literówki w jednym z dystraktorów
  IMP.quiz.forEach(q => { q.a = q.a.map(x => x === 'Kwarcy' ? 'Kwarc' : x); });

  /* ------------------------------ PRAWDA / ŚMIAŁOŚĆ ------------------------------ */
  IMP.truth = [
    { t: 'Jaka jest najgłupsza rzecz, jaką zrobiłeś/aś, żeby zrobić na kimś wrażenie?', tag: 'Wstyd' },
    { t: 'Którą osobę z tego pokoju najchętniej zabrałbyś/zabrałabyś na bezludną wyspę i dlaczego?', tag: 'Relacje' },
    { t: 'Jaka jest Twoja najbardziej żenująca fobia?', tag: 'Wstyd' },
    { t: 'Jaki był Twój najgorszy pomysł na prezent?', tag: 'Chaos' },
    { t: 'Kogo ostatnio „stalkowałeś/aś” w internecie i co ciekawego znalazłeś/aś?', tag: 'Relacje' },
    { t: 'Jaka jest najdziwniejsza rzecz, którą jadłeś/aś w środku nocy?', tag: 'Jedzenie' },
    { t: 'Jaki jest Twój największy sekret, który nie jest zbyt groźny, ale wstydliwy?', tag: 'Wstyd' },
    { t: 'Którą piosenkę znasz na pamięć, choć się do tego nie przyznajesz?', tag: 'Muzyka' },
    { t: 'Jaka jest Twoja najgorsza wymówka, żeby nie iść na imprezę?', tag: 'Chaos' },
    { t: 'Kto z obecnych najprawdopodobniej zdradziłby Cię w teleturnieju?', tag: 'Relacje' },
    { t: 'Jaki jest Twój najbardziej irracjonalny lęk?', tag: 'Wstyd' },
    { t: 'Jakie było Twoje najbardziej spektakularne kłamstwo z dzieciństwa?', tag: 'Dzieciństwo' },
    { t: 'Który serial oglądasz, choć wstydzisz się do tego przyznać?', tag: 'Popkultura' },
    { t: 'Jaki jest najdziwniejszy nawyk, jaki masz, gdy nikt nie patrzy?', tag: 'Chaos' },
    { t: 'Komu z tego pokoju powierzyłbyś/powierzyłabyś swój największy sekret?', tag: 'Relacje' },
    { t: 'Jaka rzecz, którą zrobiłeś/aś, brzmi jak historia z koszmaru, ale skończyła się śmiechem?', tag: 'Historie' },
    { t: 'Jaki był Twój najgorszy wybór modowy w historii?', tag: 'Wstyd' },
    { t: 'Którą emocję najtrudniej Ci ukryć i jak ona wygląda na Twojej twarzy?', tag: 'Relacje' },
    { t: 'Jaka jest najdziwniejsza wiadomość, jaką wysłałeś/aś nie tej osobie, co trzeba?', tag: 'Chaos' },
    { t: 'Za co najczęściej dostajesz „ochrzan” od bliskich?', tag: 'Relacje' },
    { t: 'Jakie jest Twoje najbardziej bezużyteczne osiągnięcie?', tag: 'Historie' },
    { t: 'Który film potrafisz oglądać w nieskończoność i dlaczego?', tag: 'Popkultura' },
    { t: 'Gdybyś miał/a zostać bohaterem jednego dnia, co byś zrobił/a?', tag: 'Marzenia' },
    { t: 'Jaka jest Twoja najgorsza cecha, której nie zamierzasz zmieniać?', tag: 'Wstyd' },
    { t: 'Kto z obecnych zna Cię najlepiej i co o Tobie wie?', tag: 'Relacje' },
    { t: 'Jaki był Twój największy „fail” na randce?', tag: 'Historie' },
    { t: 'Co najczęściej robisz, gdy nie możesz zasnąć?', tag: 'Chaos' },
    { t: 'Jaka jest Twoja najbardziej kontrowersyjna opinia o jedzeniu?', tag: 'Jedzenie' },
    { t: 'Czego ostatnio się wstydziłeś/aś tak bardzo, że aż Cię to bawi?', tag: 'Wstyd' },
    { t: 'Gdyby Twoje życie było filmem, jaki miałoby tytuł?', tag: 'Marzenia' },
    { t: 'Który z obecnych najczęściej pisze do Ciebie pierwszy i o czym?', tag: 'Relacje' },
    { t: 'Jaka jest najgłupsza rzecz, którą kupiłeś/aś pod wpływem impulsu?', tag: 'Chaos' },
    { t: 'Co robisz, gdy ktoś mówi Ci komplement? Szczerze.', tag: 'Relacje' },
    { t: 'Który meme opisuje Cię najlepiej w tym tygodniu?', tag: 'Popkultura' },
    { t: 'Jaka jest Twoja największa słabość do słodyczy?', tag: 'Jedzenie' },
    { t: 'Opowiedz historię, w której byłeś/aś pewny/a, że wszystko idzie świetnie, a potem… nie szło.', tag: 'Historie' }
  ];
  IMP.dare = [
    { t: 'Przez następną rundę mów o sobie w trzeciej osobie.', tag: 'Mowa' },
    { t: 'Zaśpiewaj refren dowolnej piosenki jak naj bardziej dramatycznie.', tag: 'Występ' },
    { t: 'Zrób 10 przysiadów i po każdym policz po angielsku.', tag: 'Ruch' },
    { t: 'Przez 30 sekund naśladuj wybraną osobę z pokoju. Reszta zgaduje kogo.', tag: 'Aktorstwo' },
    { t: 'Zadzwoń do bliskiej osoby i powiedz tylko: „Wiem, co zrobiłeś/aś”. Potem się rozłącz.', tag: 'Telefon' },
    { t: 'Zrób minę, która przestraszyłaby każdego, kto wejdzie do pokoju. Trzymaj ją 10 sekund.', tag: 'Twarz' },
    { t: 'Wymyśl i wyrecytuj krótką reklamę dowolnego przedmiotu w pokoju.', tag: 'Kreatywność' },
    { t: 'Zatańcz przez 20 sekund bez muzyki, udając, że słyszysz największy hit.', tag: 'Taniec' },
    { t: 'Pozwól osobie po swojej prawej ułożyć Ci fryzurę na następną rundę.', tag: 'Wygląd' },
    { t: 'Powiedz „nie mogę się doczekać” o czymś, co szczerze uważasz za nudne. Z argumentacją.', tag: 'Mowa' },
    { t: 'Zamknij oczy i opisz dotykiem trzy przedmioty podane Ci przez innych.', tag: 'Zmysły' },
    { t: 'Zrób 15 pajacyków, jednocześnie opowiadając, co jadłeś/aś na śniadanie.', tag: 'Ruch' },
    { t: 'Przez 20 sekund mów tylko pytaniami. Każde zdanie musi być pytaniem.', tag: 'Mowa' },
    { t: 'Zaśpiewaj „Sto lat” w stylu operowym.', tag: 'Występ' },
    { t: 'Wymyśl nowe imię dla siebie na dzisiejszy wieczór i przedstaw się nim wszystkim.', tag: 'Chaos' },
    { t: 'Pokaż swój najstarszy nieskasowany mem/zdjęcie w galerii i wyjaśnij kontekst.', tag: 'Telefon' },
    { t: 'Przez następną rundę każde zdanie zaczynaj od „Słuchajcie, ludzie…”.', tag: 'Mowa' },
    { t: 'Zrób 5 pompek (lub 10 pompek w klęku) i nie skomentuj tego skargą.', tag: 'Ruch' },
    { t: 'Odegraj scenkę: jesteś przewodnikiem po tym pokoju i oprowadzasz wycieczkę.', tag: 'Aktorstwo' },
    { t: 'Wybierz osobę z pokoju i skomplementuj ją tak, żeby się zaczerwieniła.', tag: 'Relacje' },
    { t: 'Trzymaj na głowie (lub dłoni) kubek lub poduszkę przez następne 2 rundy.', tag: 'Chaos' },
    { t: 'Wymyśl na poczekaniu rymowankę o osobie po swojej lewej.', tag: 'Kreatywność' },
    { t: 'Przez 15 sekund udawaj, że jesteś kotem, który próbuje zwrócić na siebie uwagę.', tag: 'Aktorstwo' },
    { t: 'Zaproponuj toast, który brzmi jak mowa na Oscarach. Mów minimum 20 sekund.', tag: 'Mowa' },
    { t: 'Pokaż swój najlepszy ruch taneczny i naucz go osobę po prawej.', tag: 'Taniec' },
    { t: 'Weź poduszkę lub koc i zrób z niego na sobie „strój superbohatera”.', tag: 'Wygląd' },
    { t: 'Przeczytaj na głos ostatnią wiadomość, jaką wysłałeś/aś (bez imion i wulgaryzmów).', tag: 'Telefon' },
    { t: 'Zrób „falę” na stojąco i zachęć do niej wszystkich. Potem udawaj, że to był Twój pomysł.', tag: 'Ruch' },
    { t: 'Przez 20 sekund opowiadaj o wyimaginowanej podróży na Księżyc, jakbyś tam był/a.', tag: 'Kreatywność' },
    { t: 'Powiedz alfabet od tyłu. Jeśli się pomylisz, zacznij od nowa (max 3 podejścia).', tag: 'Mowa' },
    { t: 'Zagraj na niewidzialnym instrumencie swój ulubiony utwór. Reszta zgaduje instrument.', tag: 'Aktorstwo' },
    { t: 'Zrób zdjęcie miny, którą robisz, gdy budzi Cię alarm, i pokaż je wszystkim.', tag: 'Twarz' },
    { t: 'Wybierz osobę i przez 20 sekund chwal ją tak, jakbyś wręczał/a jej nagrodę życiową.', tag: 'Relacje' },
    { t: 'Zatańcz z miotłą, krzesłem albo butelką wody jak z partnerem na balu.', tag: 'Taniec' },
    { t: 'Powiedz trzy prawdziwe rzeczy o sobie, ale jedną z nich zamień w żart. Reszta zgaduje którą.', tag: 'Chaos' },
    { t: 'Zrób „ludzką rzeźbę” z dwóch osób z pokoju i nadaj jej tytuł.', tag: 'Kreatywność' }
  ];

  /* ------------------------------ NIGDY PRZENIGDY ------------------------------ */
  IMP.never = [
    'Nigdy przenigdy nie wysłałem/am wiadomości pod wpływem emocji, a potem jej nie usunąłem/am.',
    'Nigdy przenigdy nie udawałem/am, że nie widzę wiadomości, choć patrzyłem/am na ekran.',
    'Nigdy przenigdy nie zasnąłem/am na imprezie i nie obudziłem/am się w dziwnym miejscu.',
    'Nigdy przenigdy nie śpiewałem/am pod prysznicem tak głośno, że ktoś zapukał.',
    'Nigdy przenigdy nie zjadłem/am czegoś z podłogi, kierując się zasadą „5 sekund”.',
    'Nigdy przenigdy nie skłamałem/am w aplikacji randkowej na temat swojego wzrostu.',
    'Nigdy przenigdy nie płakałem/am nad filmem, który wszyscy uważają za głupi.',
    'Nigdy przenigdy nie zapomniałem/am czyjegoś imienia zaraz po przedstawieniu się.',
    'Nigdy przenigdy nie wziąłem/am czegoś, co nie było moje, i nie oddałem/am tego po cichu.',
    'Nigdy przenigdy nie udawałem/am, że znam piosenkę, żeby nie wypaść źle przy innych.',
    'Nigdy przenigdy nie przeglądałem/am czyjegoś profilu sprzed pięciu lat o trzeciej w nocy.',
    'Nigdy przenigdy nie tańczyłem/am tak, że przypadkiem uderzyłem/am kogoś.',
    'Nigdy przenigdy nie powiedziałem/am „już wychodzę”, a zostałem/am jeszcze dwie godziny.',
    'Nigdy przenigdy nie zjadłem/am całej pizzy sam/a i nie powiedziałem/am, że „to była mała”.',
    'Nigdy przenigdy nie zapomniałem/am, gdzie zaparkowałem/am samochód lub rower.',
    'Nigdy przenigdy nie mówiłem/am „nie mam ulubionej piosenki”, a potem nie puściłem/am tej samej dwadzieścia razy.',
    'Nigdy przenigdy nie przebrałem/am się za kogoś innego na imprezie tematycznej i nie przesadziłem/am.',
    'Nigdy przenigdy nie kłóciłem/am się z kimś o ostatni kawałek ciasta.',
    'Nigdy przenigdy nie wysłałem/am wiadomości nie tej osobie, co trzeba.',
    'Nigdy przenigdy nie śmiałem/am się z żartu, którego nie zrozumiałem/am.',
    'Nigdy przenigdy nie śpiewałem/am w samochodzie na czerwonym świetle, myśląc, że nikt nie patrzy.',
    'Nigdy przenigdy nie udawałem/am, że nie słyszę, jak ktoś woła mnie do sprzątania.',
    'Nigdy przenigdy nie zrobiłem/am czegoś głupiego dla zakładu.',
    'Nigdy przenigdy nie spałem/am w skarpetkach, które nie były moje.',
    'Nigdy przenigdy nie przyznałem/am się do błędu dopiero wtedy, gdy nie było innego wyjścia.',
    'Nigdy przenigdy nie kupiłem/am czegoś tylko dlatego, że było w promocji.',
    'Nigdy przenigdy nie mówiłem/am „nie jestem głodny/a”, a potem nie zjadłem/am połowy czyjegoś talerza.',
    'Nigdy przenigdy nie zatańczyłem/am na weselu tak, że bolały mnie mięśnie przez trzy dni.',
    'Nigdy przenigdy nie zapomniałem/am o czyichś urodzinach, choć przypominał/a mi o nich telefon.',
    'Nigdy przenigdy nie wyguglałem/am odpowiedzi na zagadkę, którą właśnie rozwiązywaliśmy.',
    'Nigdy przenigdy nie próbowałem/am zrobić zdjęcia z filtrem, które wyszło tak źle, że aż zabawnie.',
    'Nigdy przenigdy nie powiedziałem/am „to ostatni kawałek”, a potem nie wziąłem/am jeszcze trzech.'
  ];

  /* ------------------------------ KTO NAJBARDZIEJ ------------------------------ */
  IMP.most = [
    'Kto najbardziej potrafi zasnąć w kinie przed napisami końcowymi?',
    'Kto najczęściej gubi telefon, choć trzyma go w ręce?',
    'Kto najbardziej zdominowałby karaoke i nie oddał mikrofonu?',
    'Kto najszybciej wydałby milion złotych w jeden dzień?',
    'Kto najbardziej boi się duchów, ale zawsze ogląda horrory?',
    'Kto najczęściej spóźnia się na imprezę, choć mieszka najbliżej?',
    'Kto najprędzej zaprzyjaźniłby się z nieznajomym w pociągu?',
    'Kto najbardziej wierzy w horoskopy, choć twierdzi, że nie?',
    'Kto najchętniej zostałby sławny przez przypadek?',
    'Kto najczęściej mówi „już kończę” i kończy dwie godziny później?',
    'Kto najbardziej panikuje, gdy zgubi się w obcym mieście?',
    'Kto najszybciej wyczuje, że ktoś kłamie?',
    'Kto najczęściej zostaje bohaterem najbardziej absurdalnej historii?',
    'Kto najchętniej zamówiłby deser zamiast obiadu?',
    'Kto najbardziej potrafi przekonać innych do swojego (złego) pomysłu?',
    'Kto najprawdopodobniej wygrałby teleturniej „Milionerzy”?',
    'Kto najczęściej wysyła wiadomości o trzeciej nad ranem?',
    'Kto najbardziej dba o to, żeby wszyscy byli w dobrych humorach?',
    'Kto najchętniej zniknąłby na tydzień bez internetu?',
    'Kto najczęściej śmieje się z własnych żartów przed ich dokończeniem?',
    'Kto najbardziej potrafi przetrwać bez kawy?',
    'Kto najszybciej znalazłby najtańszy bilet na drugi koniec świata?',
    'Kto najczęściej udaje, że nie zna tekstu piosenki, a śpiewa najgłośniej?',
    'Kto najbardziej boi się rozmów telefonicznych?',
    'Kto najprędzej porzuciłby dietę dla jednego kawałka pizzy?',
    'Kto najczęściej zostaje na parkiecie, gdy wszyscy już siadają?'
  ];

  /* ------------------------------ EMOCJI – FILM W EMOJI ------------------------------ */
  IMP.emoji = [
    { emoji: '🦁👑', answer: 'Król Lew', hint: 'Disney, 1994', options: ['Król Lew', 'Kot w butach', 'Madagaskar', 'Zootopia'] },
    { emoji: '🚢🧊💔', answer: 'Titanic', hint: 'Katastrofa, 1997', options: ['Titanic', 'Posejdon', 'Życie Pi', 'Perfect Storm'] },
    { emoji: '🧙‍♂️💍🌋', answer: 'Władca Pierścieni', hint: 'Trylogia fantasy', options: ['Władca Pierścieni', 'Hobbit', 'Harry Potter', 'Narnia'] },
    { emoji: '🦖🏞️🧬', answer: 'Park Jurajski', hint: 'Dinozaury, 1993', options: ['Park Jurajski', 'Godzilla', 'King Kong', 'Jumanji'] },
    { emoji: '🕷️🧑‍🦱🕸️', answer: 'Spider-Man', hint: 'Człowiek-pająk', options: ['Spider-Man', 'Batman', 'Ant-Man', 'Venom'] },
    { emoji: '🧸🤠🚀', answer: 'Toy Story', hint: 'Zabawki ożywają', options: ['Toy Story', 'Auta', 'Iniemamocni', 'Potwory i spółka'] },
    { emoji: '👻🧑‍🔬🔫', answer: 'Pogromcy duchów', hint: 'Kto cię wywoła?', options: ['Pogromcy duchów', 'Ghost Rider', 'Wróżba', 'Nawiedzony dom'] },
    { emoji: '🐠🔍🌊', answer: 'Gdzie jest Nemo?', hint: 'Ryba szuka syna', options: ['Gdzie jest Nemo?', 'Ariel', 'Epoka lodowcowa', 'Rybki z Ferajny'] },
    { emoji: '🦸‍♂️🦸‍♀️👨‍👩‍👧‍👦', answer: 'Iniemamocni', hint: 'Rodzina superheroes', options: ['Iniemamocni', 'Fantastyczna Czwórka', 'X-Men', 'Megamocni'] },
    { emoji: '🧑‍🚀🌌⏰', answer: 'Interstellar', hint: 'Czas i czarne dziury', options: ['Interstellar', 'Grawitacja', 'Marsjanin', 'Ad Astra'] },
    { emoji: '🚗⚡🏁', answer: 'Szybcy i wściekli', hint: 'Rodzina i wyścigi, 2001', options: ['Szybcy i wściekli', 'Auta', 'Ford v Ferrari', 'Need for Speed'] },
    { emoji: '🟢👽👨‍🔬', answer: 'Shrek', hint: 'Zielony ogr', options: ['Shrek', 'Zielona mila', 'Hulk', 'Kung Fu Panda'] },
    { emoji: '🧛‍♂️🩸🌙', answer: 'Zmierzch', hint: 'Wampiry i miłość', options: ['Zmierzch', 'Dracula', 'Pamiętniki wampirów', 'Underworld'] },
    { emoji: '🐼🥋🐒', answer: 'Kung Fu Panda', hint: 'Smoczy wojownik', options: ['Kung Fu Panda', 'Mulan', 'Karate Kid', 'Kung Fu'] },
    { emoji: '🏴‍☠️⚓🗺️', answer: 'Piraci z Karaibów', hint: 'Kapitan Jack', options: ['Piraci z Karaibów', 'Wyspa skarbów', 'Hook', 'Sinbad'] },
    { emoji: '🦍🏙️👩‍🦰', answer: 'King Kong', hint: 'Wielka małpa i Empire State Building', options: ['King Kong', 'Godzilla', 'Tarzan', 'Mighty Joe Young'] },
    { emoji: '👽📞🏠', answer: 'E.T.', hint: 'Telefon do domu', options: ['E.T.', 'Obcy', 'Marsjanin', 'Super 8'] },
    { emoji: '🎩🐇🃏', answer: 'Alicja w Krainie Czarów', hint: 'Królik i kapelusznik', options: ['Alicja w Krainie Czarów', 'Czarnoksiężnik z Krainy Oz', 'Piotruś Pan', 'Koralina'] },
    { emoji: '❄️👑⛄', answer: 'Kraina lodu', hint: 'Elsa i Olaf', options: ['Kraina lodu', 'Panna z jednego kraju', 'Narnia', 'Epoka lodowcowa'] },
    { emoji: '🤖🌱🚀', answer: 'WALL·E', hint: 'Mały robot sprząta Ziemię', options: ['WALL·E', 'Big Hero 6', 'Ralph Demolka', 'Robots'] },
    { emoji: '🚗🏁🐄', answer: 'Auta', hint: 'Animacja Pixara, 2006', options: ['Auta', 'Turbo', 'Ralph Demolka', 'Iniemamocni'] },
    { emoji: '🧑‍🍳🐀🇫🇷', answer: 'Ratatuj', hint: 'Szczur w kuchni', options: ['Ratatuj', 'Kucharz', 'Uczta', 'Duszeni'] },
    { emoji: '👑🎤🎸', answer: 'Bohemian Rhapsody', hint: 'Film o zespole Queen', options: ['Bohemian Rhapsody', 'Rocketman', 'Elvis', 'Yesterday'] },
    { emoji: '🕶️💊💻', answer: 'Matrix', hint: 'Czerwona czy niebieska pigułka?', options: ['Matrix', 'Incepcja', 'John Wick', 'Terminator'] },
    { emoji: '🏨🎄👦👦', answer: 'Kevin sam w domu', hint: 'Święta i pułapki', options: ['Kevin sam w domu', 'Grinch', 'Ekspres polarny', 'Święta Last Minute'] },
    { emoji: '🦈🩱🌊', answer: 'Szczęki', hint: 'Spielberg, 1975', options: ['Szczęki', 'Ocean strachu', '47 metrów', 'Meg'] },
    { emoji: '🧑‍🎤🎶🎬', answer: 'La La Land', hint: 'Muzyczny, 2016', options: ['La La Land', 'Mamma Mia!', 'Greatest Showman', 'Chicago'] },
    { emoji: '👑💇‍♀️🎃', answer: 'Kopciuszek', hint: 'Baśń o balu i pantofelku', options: ['Kopciuszek', 'Królewna Śnieżka', 'Roszpunka', 'Piękna i Bestia'] },
    { emoji: '🥋🐝🗡️', answer: 'Kill Bill', hint: 'Panna Młoda i miecz', options: ['Kill Bill', 'John Wick', 'Atomic Blonde', 'Lucy'] },
    { emoji: '🦇🦇🦇🧥', answer: 'Batman', hint: 'Mroczny rycerz', options: ['Batman', 'Drakula', 'Ptasiek', 'Nightwing'] }
  ];

  /* ------------------------------ ILE TO PROCENT ------------------------------ */
  IMP.percent = [
    { q: 'Ile procent powierzchni Ziemi zajmują oceany?', answer: 71, source: 'Fakt', note: 'Oceany przykrywają ok. 71% powierzchni naszej planety.' },
    { q: 'Jaki procent atmosfery Ziemi stanowi azot?', answer: 78, source: 'Fakt', note: 'Azot to ok. 78% powietrza, tlen ok. 21%, a resztę stanowią m.in. argon i CO₂.' },
    { q: 'Ile procent masy dorosłego człowieka to woda?', answer: 60, source: 'Fakt', note: 'U dorosłych ok. 60%, u niemowląt nawet ok. 75%.' },
    { q: 'Jaki procent energii zużywanej przez organizm pochłania mózg?', answer: 20, source: 'Fakt', note: 'Mózg to ok. 2% masy ciała, ale zużywa około 20% energii.' },
    { q: 'Ile procent ludzi na świecie to osoby leworęczne?', answer: 10, source: 'Fakt', note: 'Szacuje się, że ok. 10% populacji to leworęczni.' },
    { q: 'Jaki procent powierzchni Polski pokrywają lasy?', answer: 30, source: 'Fakt', note: 'Lasy zajmują ok. 30% powierzchni kraju – nieco ponad 9 mln hektarów.' },
    { q: 'Ile procent powierzchni Księżyca jest widoczne z Ziemi?', answer: 59, source: 'Fakt', note: 'Dzięki libracji widzimy z Ziemi ok. 59% powierzchni Księżyca.' },
    { q: 'Jaki procent ludzkiego ciała stanowi szkielet pod względem masy?', answer: 15, source: 'Fakt', note: 'Kości to ok. 15% masy dorosłego człowieka.' },
    { q: 'Ile procent Polaków deklaruje, że regularnie śpiewa pod prysznicem?', answer: 64, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni: zapytaliśmy znajomych i wyszło 64%. Nauka nie ma wątpliwości – badanie jest wątpliwe.' },
    { q: 'Jaki procent imprezowiczów sprawdza telefon w ciągu pierwszych 5 minut imprezy?', answer: 83, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. Pozostałe 17% szuka ładowarki.' },
    { q: 'Ile procent ludzi śmieje się z własnego żartu, zanim go skończy?', answer: 42, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. Odpowiedź brzmi: wszyscy, których znamy.' },
    { q: 'Jaki procent pizzy z ananasem zostaje zjedzony na imprezie?', answer: 57, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. Reszta czeka na „prawdziwą” pizzę.' },
    { q: 'Ile procent gości przynosi na imprezę chipsy, gdy proszono o sałatkę?', answer: 73, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. Przynajmniej coś przekąsiliśmy.' },
    { q: 'Jaki procent ludzi tańczy inaczej, gdy nikt nie patrzy?', answer: 91, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. Pozostałe 9% tańczy tak samo źle.' },
    { q: 'Ile procent uczestników karaoke wybiera utwór, którego nie zna do końca?', answer: 68, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. Refren i tak jakoś leci.' },
    { q: 'Jaki procent znajomych odpowie „już wychodzę”, będąc jeszcze w kuchni?', answer: 88, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. Kuchnia to najlepsze miejsce na imprezie.' },
    { q: 'Ile procent psów rozumie słowo „spacer” lepiej niż własne imię?', answer: 79, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni (próba badawcza: trzy psy i kot, który nie współpracował).' },
    { q: 'Jaki procent ludzi choć raz zasnął podczas oglądania serialu, który sam wybrał?', answer: 74, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. „Ostatni odcinek” to zwykle ten sprzed tygodnia.' },
    { q: 'Ile procent czasu na imprezie zajmuje szukanie muzyki, która „wszystkim pasuje”?', answer: 35, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. A pozostałe 65% to dyskusja o tym, co puścić.' },
    { q: 'Jaki procent ludzi sprawdza, czy drzwi są zamknięte, mimo że sam je zamykał?', answer: 62, source: 'Sondaż Impresowni', note: 'Sondaż Impresowni. Lepiej sprawdzić dwa razy niż raz za mało.' }
  ];

  /* ------------------------------ SZPIEG ------------------------------ */
  IMP.spy = [
    { word: 'Pizza', category: 'Jedzenie', decoys: ['Zapiekanka', 'Pierogi', 'Kebab'] },
    { word: 'Wesele', category: 'Imprezy', decoys: ['Urodziny', 'Wigilia', 'Studniówka'] },
    { word: 'Plaża', category: 'Miejsca', decoys: ['Basen', 'Jezioro', 'Sahara'] },
    { word: 'Kawa', category: 'Napoje', decoys: ['Herbata', 'Kakao', 'Cola'] },
    { word: 'Herkules', category: 'Film', decoys: ['Achilles', 'Superman', 'Tarzan'] },
    { word: 'Karaoke', category: 'Imprezy', decoys: ['Koncert', 'Teatr', 'Disco'] },
    { word: 'Pies', category: 'Zwierzęta', decoys: ['Kot', 'Wilk', 'Lis'] },
    { word: 'Parasol', category: 'Przedmioty', decoys: ['Namiot', 'Daszek', 'Płaszcz'] },
    { word: 'Fryzjer', category: 'Zawody', decoys: ['Barber', 'Kosmetyczka', 'Fotograf'] },
    { word: 'Kino', category: 'Miejsca', decoys: ['Teatr', 'Opera', 'Dom'] },
    { word: 'Truskawka', category: 'Owoce', decoys: ['Malina', 'Poziomka', 'Wiśnia'] },
    { word: 'Rower', category: 'Pojazdy', decoys: ['Hulajnoga', 'Motocykl', 'Deskorolka'] },
    { word: 'Lato', category: 'Pory roku', decoys: ['Wiosna', 'Zima', 'Jesień'] },
    { word: 'Kucharz', category: 'Zawody', decoys: ['Kelner', 'Piekarz', 'Barman'] },
    { word: 'Telefon', category: 'Przedmioty', decoys: ['Laptop', 'Pilot', 'Tablet'] },
    { word: 'Góra', category: 'Krajobraz', decoys: ['Wzgórze', 'Wulkan', 'Lodowiec'] },
    { word: 'Tort', category: 'Słodycze', decoys: ['Ciasto', 'Babeczka', 'Lody'] },
    { word: 'Kot', category: 'Zwierzęta', decoys: ['Pies', 'Ryś', 'Tygrys'] },
    { word: 'Plac zabaw', category: 'Miejsca', decoys: ['Park', 'Boisko', 'Wesołe miasteczko'] },
    { word: 'Gitara', category: 'Instrumenty', decoys: ['Ukulele', 'Skrzypce', 'Banjo'] },
    { word: 'Listonosz', category: 'Zawody', decoys: ['Kurier', 'Doręczyciel', 'Sprzedawca'] },
    { word: 'Śnieg', category: 'Pogoda', decoys: ['Deszcz', 'Grad', 'Szron'] },
    { word: 'Herbata', category: 'Napoje', decoys: ['Kawa', 'Napój', 'Rosół'] },
    { word: 'Samolot', category: 'Pojazdy', decoys: ['Rakieta', 'Helikopter', 'Szybowiec'] }
  ];

  /* ------------------------------ GORĄCY ZIEMNIAK ------------------------------ */
  IMP.potato = [
    'Potrawy na śniadanie', 'Zwierzęta w zoo', 'Polskie miasta', 'Filmy Disneya', 'Zawody', 'Owoce', 'Przedmioty w kuchni',
    'Zespoły muzyczne', 'Sporty', 'Postacie z bajek', 'Części ciała', 'Miejsca w szkole', 'Marki samochodów', 'Gry planszowe',
    'Kraje w Europie', 'Ubrania', 'Kosmetyki', 'Serializer i filmy akcji', 'Potrawy z grilla', 'Napisy na koszulkach',
    'Rzeczy w plecaku', 'Instrumenty muzyczne', 'Zwierzęta morskie', 'Tytuły piosenek', 'Jedzenie na mieście', 'Zawody sportowe',
    'Miejsca w mieście', 'Rzeczy w samolocie', 'Rośliny doniczkowe', 'Postacie z gier', 'Polscy piłkarze', 'Rodzaje pogody',
    'Słodycze', 'Maszyny budowlane', 'Przybory szkolne', 'Postacie z Marvela', 'Czynności poranne', 'Napoje', 'Zwierzęta domowe', 'Miejsca na wakacje'
  ];
  IMP.potato = IMP.potato.map(x => x === 'Serializer i filmy akcji' ? 'Seriale i filmy akcji' : x);

  /* ------------------------------ KOŁO WYZWAŃ ------------------------------ */
  IMP.wheel = [
    { text: 'Powiedz alfabet od M do Z w 10 sekund.', tier: 1 },
    { text: 'Zrób 8 przysiadów, wymawiając imiona wszystkich obecnych.', tier: 1 },
    { text: 'Załóż na głowę dowolną rzecz z pokoju i noś ją do końca swojej tury.', tier: 1 },
    { text: 'Wymień 5 rzeczy, które zabrałbyś na bezludną wyspę – bez powtarzania.', tier: 1 },
    { text: 'Powiedz „Król Karol kupił królowej Karolinie korale koloru koralowego” trzy razy.', tier: 2 },
    { text: 'Zrób 15 sekund masażu ramion osobie po swojej prawej (za jej zgodą).', tier: 1 },
    { text: 'Zaimprowizuj 15-sekundową reklamę swojego buta.', tier: 2 },
    { text: 'Powiedz komplement każdej osobie w pokoju – każdy inny i szczery.', tier: 1 },
    { text: 'Zatańcz „taniec robota” przez 10 sekund, nikt nie może się śmiać (powodzenia).', tier: 2 },
    { text: 'Wymyśl nowy okrzyk bojowy dla tej imprezy i naucz go wszystkich.', tier: 1 },
    { text: 'Zrób 3 pompki lub 8 pompek w klęku – bez jęczenia.', tier: 2 },
    { text: 'Przez najbliższą rundę mów do wszystkich „Wasza Wysokość”.', tier: 1 },
    { text: 'Naśladuj 3 różne zwierzęta tak, żeby reszta zgadła.', tier: 1 },
    { text: 'Zaśpiewaj refren ulubionej piosenki głosem, jakbyś był/a bardzo zaspany/a.', tier: 2 },
    { text: 'Zbuduj z poduszek i koców „fortecę” i ogłoś się jej królem/królową.', tier: 1 },
    { text: 'Powiedz 5 słów, które się rymują, w 10 sekund.', tier: 1 },
    { text: 'Odegraj scenkę: właśnie wygrałeś/aś milion, ale zapomniałeś/aś, na co.', tier: 2 },
    { text: 'Zrób „falę meksykańską” na siedząco z udziałem wszystkich.', tier: 1 },
    { text: 'Trzymaj przez 20 sekund książkę (lub poduszkę) na głowie, stojąc na jednej nodze.', tier: 2 },
    { text: 'Wymień 6 stolic państw w 15 sekund.', tier: 1 },
    { text: 'Powiedz najdłuższe zdanie, jakie potrafisz, o… ziemniaku. Masz 15 sekund.', tier: 1 },
    { text: 'Zamknij oczy i zgadnij, ile palców pokazuje osoba po Twojej lewej.', tier: 1 },
    { text: 'Zrób 20 pajacyków i po każdym krzyknij „Impreza!”.', tier: 2 },
    { text: 'Odtwórz 20 sekund swojego ulubionego filmu bez słów. Reszta zgaduje.', tier: 2 },
    { text: 'Wygłoś 20-sekundowy toast na cześć osoby po swojej prawej.', tier: 2 },
    { text: 'Zaproponuj wszystkim nową zasadę na najbliższe 2 rundy (zabawną i bezpieczną).', tier: 2 },
    { text: 'Zrób serię 5 „fal” rękami i wydawaj przy tym dźwięk jak surfer.', tier: 1 },
    { text: 'Przez 10 sekund udawaj, że jesteś narratorem przyrodniczym, opisując osobę po lewej.', tier: 2 },
    { text: 'Wejdź na krzesło (stabilne!) i wygłoś 10-sekundową przemowę motywacyjną.', tier: 3 },
    { text: 'Zadzwoń do znajomego i zaśpiewaj mu „Sto lat” – jeśli odbierze. Jeśli nie, próbujesz raz.', tier: 3 },
    { text: 'Pozwól osobie po prawej wybrać Ci piosenkę i zaśpiewaj pierwszą zwrotkę z pamięci.', tier: 3 },
    { text: 'Zrób 10 sekund „chodzenia jak krab” po pokoju.', tier: 2 },
    { text: 'Opowiedz w 20 sekund historię, w której wszystkie zdania zaczynają się na tę samą literę.', tier: 3 },
    { text: 'Zaimprowizuj 20-sekundowy wykład o tym, dlaczego ananasy nie mają nic wspólnego z pizzą.', tier: 2 },
    { text: 'Pokaż swoją najlepszą „twarz zombie” i utrzymaj ją, aż ktoś się zaśmieje.', tier: 2 },
    { text: 'Wymyśl i zaśpiewaj 10-sekundową piosenkę o osobie, która jako pierwsza się zaśmieje.', tier: 3 }
  ].map((c, i) => ({ ...c, points: c.tier === 1 ? 5 : c.tier === 2 ? 10 : 15, tierLabel: c.tier === 1 ? 'Rozgrzewka' : c.tier === 2 ? 'Średni kaliber' : 'Odważny ruch' }));

  /* ------------------------------ CZÓŁKO ------------------------------ */
  IMP.charades = [
    ['Parapet', 'Rzeczy'], ['Winda', 'Rzeczy'], ['Odkurzacz', 'Rzeczy'], ['Poduszka', 'Rzeczy'], ['Lusterko', 'Rzeczy'], ['Parasol', 'Rzeczy'],
    ['Szczoteczka', 'Rzeczy'], ['Lodówka', 'Rzeczy'], ['Kalendarz', 'Rzeczy'], ['Gitara', 'Rzeczy'], ['Walizka', 'Rzeczy'], ['Świeczka', 'Rzeczy'],
    ['Strażak', 'Zawody'], ['Fryzjer', 'Zawody'], ['Kucharz', 'Zawody'], ['Nauczyciel', 'Zawody'], ['Pilot', 'Zawody'], ['Rolnik', 'Zawody'],
    ['Detektyw', 'Zawody'], ['Tancerz', 'Zawody'], ['Piosenkarz', 'Zawody'], ['Kelner', 'Zawody'], ['Listonosz', 'Zawody'], ['Górnik', 'Zawody'],
    ['Titanic', 'Filmy'], ['Shrek', 'Filmy'], ['Król Lew', 'Filmy'], ['Harry Potter', 'Filmy'], ['Gwiezdne wojny', 'Filmy'], ['Kevin sam w domu', 'Filmy'],
    ['Piraci z Karaibów', 'Filmy'], ['Kraina lodu', 'Filmy'], ['Toy Story', 'Filmy'], ['Matrix', 'Filmy'], ['Rocky', 'Filmy'], ['Znachor', 'Filmy'],
    ['Pierogi', 'Jedzenie'], ['Bigos', 'Jedzenie'], ['Lody', 'Jedzenie'], ['Popcorn', 'Jedzenie'], ['Kebab', 'Jedzenie'], ['Arbuz', 'Jedzenie'],
    ['Oscypek', 'Jedzenie'], ['Rosół', 'Jedzenie'], ['Pączek', 'Jedzenie'], ['Pizza', 'Jedzenie'], ['Ogórek kiszony', 'Jedzenie'], ['Frytki', 'Jedzenie'],
    ['Słoń', 'Zwierzęta'], ['Pingwin', 'Zwierzęta'], ['Wiewiórka', 'Zwierzęta'], ['Wielbłąd', 'Zwierzęta'], ['Delfin', 'Zwierzęta'], ['Sowa', 'Zwierzęta'],
    ['Jeż', 'Zwierzęta'], ['Kangur', 'Zwierzęta'], ['Żółw', 'Zwierzęta'], ['Nietoperz', 'Zwierzęta'], ['Paw', 'Zwierzęta'], ['Hipopotam', 'Zwierzęta'],
    ['Robert Lewandowski', 'Znane osoby'], ['Maria Skłodowska-Curie', 'Znane osoby'], ['Michał Żebrowski', 'Znane osoby'], ['Fryderyk Chopin', 'Znane osoby'], ['Mikołaj Kopernik', 'Znane osoby'], ['Cristiano Ronaldo', 'Znane osoby'],
    ['Taylor Swift', 'Znane osoby'], ['Marek Kondrat', 'Znane osoby'], ['Kubuś Puchatek', 'Znane osoby'], ['Agnieszka Osiecka', 'Znane osoby'], ['Wisława Szymborska', 'Znane osoby'], ['Jan Paweł II', 'Znane osoby'],
    ['Kichanie', 'Czynności'], ['Ziewanie', 'Czynności'], ['Pływanie', 'Czynności'], ['Mycie zębów', 'Czynności'], ['Rysowanie', 'Czynności'], ['Gotowanie', 'Czynności'],
    ['Skakanie na skakance', 'Czynności'], ['Jazda na rowerze', 'Czynności'], ['Śpiewanie', 'Czynności'], ['Malowanie paznokci', 'Czynności'], ['Robienie zdjęć', 'Czynności'], ['Spanie', 'Czynności'],
    ['Wesołe miasteczko', 'Miejsca'], ['Stacja benzynowa', 'Miejsca'], ['Plaża', 'Miejsca'], ['Kino', 'Miejsca'], ['ZOO', 'Miejsca'], ['Lotnisko', 'Miejsca'],
    ['Szkoła', 'Miejsca'], ['Kościół', 'Miejsca'], ['Muzeum', 'Miejsca'], ['Basen', 'Miejsca'], ['Góry', 'Miejsca'], ['Rynek', 'Miejsca'],
    ['Rower', 'Sport'], ['Piłka nożna', 'Sport'], ['Koszykówka', 'Sport'], ['Narty', 'Sport'], ['Pływanie', 'Sport'], ['Boks', 'Sport'],
    ['Tenis', 'Sport'], ['Siatkówka', 'Sport'], ['Łyżwiarstwo', 'Sport'], ['Wspinaczka', 'Sport'], ['Kolarstwo', 'Sport'], ['Szachy', 'Sport'],
    ['Deszcz', 'Natura'], ['Tęcza', 'Natura'], ['Wulkan', 'Natura'], ['Wodospad', 'Natura'], ['Burza', 'Natura'], ['Księżyc', 'Natura'],
    ['Zaćmienie słońca', 'Natura'], ['Tornado', 'Natura'], ['Śnieżynka', 'Natura'], ['Zorza polarna', 'Natura'], ['Trzęsienie ziemi', 'Natura'], ['Mgła', 'Natura']
  ].map(([word, category]) => ({ word, category }));
})();
