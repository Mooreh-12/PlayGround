/* Korona Cieni — opowieść, dialogi, echa, zakończenia */
(function () {
  const CG = (window.CG = window.CG || {});
  CG.data = CG.data || {};

  const speakers = {
    hero: { name: 'Aiden', role: 'Niosący Iskrę', color: '#f0d9a8', portrait: 'hero' },
    lumen: { name: 'Lumen', role: 'Iskra Przebudzenia', color: '#7ee8e0', portrait: 'lumen' },
    aldric: { name: 'Mistrz Aldric', role: 'Ostatni z Zakonu Popiołu', color: '#e0b86b', portrait: 'aldric' },
    mira: { name: 'Mira', role: 'Kupczyni z Popielnej', color: '#e6a36f', portrait: 'mira' },
    roland: { name: 'Strażnik Kości', role: 'Sir Roland, Wieczny Warder', color: '#9be8dd', portrait: 'roland' },
    sylwena: { name: 'Matka Cierni', role: 'Sylwena, Serce Kniei', color: '#bde87a', portrait: 'sylwena' },
    vorgath: { name: 'Vorgath', role: 'Mistrz Kuźni Popiołu', color: '#ffab52', portrait: 'vorgath' },
    isolde: { name: 'Królowa Szronu', role: 'Isolde, Strażniczka Północy', color: '#a9e2ff', portrait: 'isolde' },
    malachar: { name: 'Malachar', role: 'Upiór Korony Cieni', color: '#e08cff', portrait: 'malachar' },
    kronika: { name: 'Kronika Aetherii', role: 'Głos minionych dni', color: '#d8c290', portrait: 'kronika' }
  };

  const prologue = [
    {
      kicker: 'Kronika Aetherii • Tom I',
      title: 'Aetheria nie umiera po cichu.',
      text: 'Królestwo Aetherii żyło z jednej iskry — płomienia wykutego na początku świata, który rozświetlał pola, miasta i ludzkie serca. Gdy jednak przyszła długa noc, ludzie zapragnęli światła, którego nie da się zgasić. I zapomnieli zapytać, jaką cenę przyjdzie za nie zapłacić.'
    },
    {
      kicker: 'Kronika Aetherii • Tom I',
      title: 'Korona narodziła się z lęku.',
      text: 'Regent Malachar kazał wykować koronę z okruchu Czarnej Gwiazdy. Miała chronić królestwo przed zarazą i cieniem. Chroniła — ale każdy, kto ją włożył, oddawał jej po kawałku własną duszę. W noc koronacji zegary stanęły. Aetheria zasnęła w ciemności, a jej nowy władca przestał być człowiekiem.'
    },
    {
      kicker: 'Kronika Aetherii • Tom I',
      title: 'Pięć pieczęci zamknęło drogę.',
      text: 'Zakon Popiołu rozbił Koronę na pięć pieczęci i ukrył je w najdalszych zakątkach królestwa, pod strażą tych, którzy nie mogli umrzeć. Lecz pieczęcie słabną. Cienie budzą się w kryptach, kuźniach i na tronach. Została jedna iskra — i jeden człowiek, który może ją unieść.'
    },
    {
      kicker: 'Kronika Aetherii • Tom I',
      title: 'Obudź się, Niosący Iskrę.',
      text: 'Nazywasz się Aiden. Wychowałeś się w Popielnej Przystani, ostatniej wiosce na skraju mapy. Dziś w nocy na twoim progu stanął Mistrz Aldric z rozżarzonym odłamkiem w dłoni. „Nie mam już czasu — powiedział. — A ty masz go więcej, niż myślisz”.'
    }
  ];

  /* ── Dialogi w hubie ──────────────────────────────────────── */
  const hub = {
    aldricFirst: [
      { speaker: 'aldric', text: 'Aidenie. Wiem, że to wszystko wygląda jak bajka dla dzieci o spalonych wioskach. Nie jest. Spójrz w niebo — od trzech dni nie ma gwiazd. To nie chmury. To Korona.' },
      { speaker: 'hero', text: 'Mówi pan o koronie Malachara? Tej z legendy? Ludzie w Przystani mówią, że to tylko stara historia.' },
      { speaker: 'aldric', text: 'Ludzie mówią też, że Popielna Przystań jest bezpieczna. A jednak dzisiaj w nocy coś zastukało do twoich drzwi. Legendy są jak ogień, chłopcze. Dopóki ktoś ich nie dotknie, wydają się zimne.' },
      { speaker: 'lumen', text: 'On mówi prawdę. Ja jestem Iskrą, Aidenie. Malutkim płomykiem z pierwszego świtu. I czuję, że Korona znów jest głodna.' },
      { speaker: 'aldric', text: 'Pięć pieczęci. Krypta, Knieja, Kuźnie, Cytadela i Katedra. Każda strzeżona przez istotę, którą Korona złamała albo która sama się poświęciła. Zbierz je, a otworzysz drogę do Malachara.' },
      { speaker: 'aldric', text: 'Nie mogę pójść z tobą. Moje kości pamiętają zbyt wiele nocy. Ale Lumen cię poprowadzi. A ja... ja będę czekał tutaj. I może w końcu odważę się powiedzieć ci całą prawdę.' },
      { speaker: 'hero', text: 'Całą prawdę? Mistrzu...' },
      { speaker: 'aldric', text: 'Idź. Portal na północ od placu prowadzi do Zapomnianej Krypty. I Aidenie — nie ufaj głosowi, który usłyszysz pod koroną. Nawet jeśli będzie mówił twoim głosem.' }
    ],
    aldricLater: {
      1: [{ speaker: 'aldric', text: 'Krypta odzywa się w moich snach. Sir Roland był kiedyś najlepszym z nas. Jeśli wciąż tam jest — a jest — to znaczy, że przysięga okazała się silniejsza niż śmierć. Uwolnij go.' }],
      2: [{ speaker: 'aldric', text: 'Knieja rośnie szybciej, niż powinna. To nie jest już las, Aidenie. To rana, która próbuje się zasklepić. Sylwena zawsze chciała leczyć cały świat naraz. Nikt jej nie powiedział, że świat czasem nie chce być leczony.' }],
      3: [{ speaker: 'aldric', text: 'Kuźnie Popiołu... Tam wykuto Koronę. Vorgath był największym rzemieślnikiem swego wieku. Wolałby umrzeć, niż oddać swój młot w służbę Malachara. Dlatego Malachar nie pozwolił mu umrzeć.' }],
      4: [{ speaker: 'aldric', text: 'Cytadela Szronu. Królowa Isolde zamknęła bramy przed cieniami i zamroziła całe miasto, żeby nikt nie przeszedł. Nikt — także ona sama. Zimno potrafi być wielką miłością i wielkim więzieniem zarazem.' }],
      5: [{ speaker: 'aldric', text: 'Katedra Cieni. To tam wszystko się zaczęło i tam musi się skończyć. Aidenie... jeśli zobaczysz Malachara, nie szukaj w nim potwora. Szukaj człowieka, którego Korona zjadła od środka. I pamiętaj: im więcej ech przeszłości zbierzesz, tym mocniej zabrzmi twoja iskra.' }],
      6: [{ speaker: 'aldric', text: 'Wróciłeś. Świat jeszcze oddycha. Usiądź, Aidenie. Przez chwilę nie musimy być bohaterami.' }]
    },
    mira: [
      { speaker: 'mira', text: 'O, Niosący Iskrę! Wyglądasz jak ktoś, kto zaraz zginie w ciemnej dziurze. Mam na to idealne lekarstwo: mikstury, porządny miecz i rachunek, którego nie będziesz pamiętał.' },
      { speaker: 'lumen', text: 'Ona zawsze tak mówi. Raz próbowała sprzedać mnie jako „lampkę nocną”.' },
      { speaker: 'mira', text: 'Bo byłbyś idealną lampką nocną, maleńka. No, Aidenie. Interes?' }
    ],
    miraLore: [
      { speaker: 'mira', text: 'Plotki? W Popielnej Przystani plotki są walutą mocniejszą niż złoto. Mówią, że Aldric nie starzeje się od czasów, gdy ja byłam jeszcze młoda. A to było dawno.' },
      { speaker: 'mira', text: 'I mówią, że Korona nie wybrała Malachara. Że to on ją wybrał — bo bał się, że bez niej królestwo go odrzuci. Strach to najstarszy głód świata, kotku. Pamiętaj o tym, gdy będziesz głodny władzy.' }
    ],
    miraBye: [{ speaker: 'mira', text: 'Wracaj żywy. Zmarli źle płacą.' }],
    aldricLore: [
      { speaker: 'hero', text: 'Mistrzu, kim byłeś, zanim zostałeś... tym?' },
      { speaker: 'aldric', text: 'Byłem jednym z siedmiu. Zakon Popiołu miał pilnować, by ogień nigdy nie stał się panem. A ja... ja podpisałem akt, który pozwolił Malacharowi wykować Koronę. Mówiłem sobie, że to dla dobra królestwa. Każdy tyran mówi to samo.' },
      { speaker: 'aldric', text: 'Dlatego nie idę z tobą. Nie dlatego, że jestem słaby. Dlatego, że zasłużyłem na to, by patrzeć, jak naprawiasz to, co zepsułem.' }
    ]
  };

  /* ── Wejścia do stref ─────────────────────────────────────── */
  const zoneEnter = {
    crypt: [
      { speaker: 'lumen', text: 'Zimno. Nie takie, które mrozi wodę. Takie, które zjada wspomnienia. Słyszysz? To kamienie powtarzają czyjeś imię.' },
      { speaker: 'hero', text: 'Roland. Ktoś napisał to na ścianie... i ktoś inny próbował zamazać.' },
      { speaker: 'lumen', text: 'Nie wszyscy tu śpią, Aidenie. Niektórzy tylko czekają, aż ktoś zapyta, czy mogą już odejść.' }
    ],
    grove: [
      { speaker: 'lumen', text: 'Zatopiona Knieja. Dawniej była świątynią pierwszego świtu. Teraz korzenie piją wodę z pamięci.' },
      { speaker: 'hero', text: 'W powietrzu czuć coś słodkiego. Jakby las dojrzewał... i gnił jednocześnie.' },
      { speaker: 'lumen', text: 'Sylwena próbowała wszystkim dać nowe życie. Nawet umarłym. Zwłaszcza umarłym. Bądź dla niej łagodny, jeśli możesz.' }
    ],
    forge: [
      { speaker: 'hero', text: 'Popiół pada jak śnieg. Tylko że jest ciepły.' },
      { speaker: 'lumen', text: 'To serce Kuźni. Tu Narodziła się Korona. I tu ktoś wciąż bije młotem, choć dawno skończył wszystkie zamówienia.' },
      { speaker: 'lumen', text: 'Vorgath nie chce walczyć. On chce przegrać z kimś, kto jest dość silny, by zabrać mu młot. Nie daj mu łatwej śmierci.' }
    ],
    citadel: [
      { speaker: 'lumen', text: 'Cytadela Szronu. Słyszysz ten śpiew? To nie wiatr. To kołysanka, którą Isolde śpiewa zamrożonemu miastu.' },
      { speaker: 'hero', text: 'Na dziedzińcu stoją ludzie... Zamrożeni w połowie kroku. Jakby czas się tu zatrzymał.' },
      { speaker: 'lumen', text: 'Bo zatrzymał się. Królowa oddała całe swoje ciepło, żeby nikt nie przeszedł za tę bramę. Nawet ona sama.' }
    ],
    cathedral: [
      { speaker: 'lumen', text: 'Katedra Cieni. Tu Korona została włożona na głowę Malachara. Czuć to, prawda? Jakby powietrze miało zęby.' },
      { speaker: 'hero', text: 'Lumen... jeśli Korona mnie zapyta, czego pragnę...' },
      { speaker: 'lumen', text: 'Nie odpowiadaj. Pamiętaj tylko, po co tu przyszedłeś. A ja będę obok. Zawsze.' }
    ]
  };

  /* ── Bossowie: kwestie ────────────────────────────────────── */
  const bossLines = {
    crypt: {
      intro: [
        { speaker: 'roland', text: 'Kto... śmie... budzić... straż...' },
        { speaker: 'hero', text: 'Sir Rolandzie. Przybywam po Pieczęć Probierza. Zakon Popiołu mnie przysyła.' },
        { speaker: 'roland', text: 'Zakon... popiół... Zdradzili... króla... Zdradzili... mnie... Pieczęć... zostaje... w krypcie...' },
        { speaker: 'lumen', text: 'On już nie walczy z tobą, Aidenie. On walczy z tym, co każe mu zostać. Uwolnij go.' }
      ],
      phase: [{ speaker: 'lumen', text: 'Jego przysięga płonie na nowo! Uważaj na kości na ziemi!' }],
      defeat: [
        { speaker: 'roland', text: 'Przysięga... spełniona...? Ach... Aetherio... jak długo... spałem...' },
        { speaker: 'hero', text: 'Sir Rolandzie, wytrzymaj. Pieczęć — gdzie jest pieczęć?' },
        { speaker: 'roland', text: 'Przy sercu... które już nie bije... Weź ją, Niosący Iskrę. I powiedz... powiedz Isolde... że jej mąż... wciąż żyje... pod koroną...' },
        { speaker: 'lumen', text: 'Pieczęć Probierza jest nasza. A Roland... w końcu może odejść. Spójrz — jego imię na ścianie właśnie blednie.' }
      ]
    },
    grove: {
      intro: [
        { speaker: 'sylwena', text: 'Maleńki płomyk... przyszedł do mego ogrodu... żeby znów coś spalić?' },
        { speaker: 'hero', text: 'Nie przyszliśmy palić. Potrzebuję Pieczęci Wzrostu. Knieja umiera, Sylweno.' },
        { speaker: 'sylwena', text: 'Umiera? Nie... Ja ją leczę. Każdy korzeń... każde ciernie... każde martwe ciało... wkrótce zakwitnie. Tylko korona... korona ciągle szepcze... że jeszcze za mało...' },
        { speaker: 'lumen', text: 'Ona wchłonęła zbyt wiele cierpienia lasu. Musimy przerwać ten cykl, zanim pochłonie ją całkiem.' }
      ],
      phase: [{ speaker: 'sylwena', text: 'Ciernie... moje dzieci... brońcie matki!' }],
      defeat: [
        { speaker: 'sylwena', text: 'Ach... boli... Tak długo... nie czułam bólu... Myślałam, że to już minęło...' },
        { speaker: 'hero', text: 'To minęło, Sylweno. Możesz przestać się opierać.' },
        { speaker: 'sylwena', text: 'Zabierz... nasienie. Pieczęć Wzrostu... Zakwitnie tylko w dłoni, która nie chce niczego posiąść... Idź... moje korzenie już nie płaczą...' },
        { speaker: 'lumen', text: 'Czuję, jak Knieja oddycha. To nie jest już jęk. To westchnienie ulgi.' }
      ]
    },
    forge: {
      intro: [
        { speaker: 'vorgath', text: 'Kolejny z mieczem? Kolejny, który myśli, że pieczęć to nagroda? Ha! Podejdź, płomyku. Sprawdzę, czy hartowano cię w ogniu, czy w wodzie.' },
        { speaker: 'hero', text: 'Vorgathu, to koniec. Malachar wykorzystał cię. Pieczęć Ognia należy do ludu Aetherii.' },
        { speaker: 'vorgath', text: 'Wykorzystał? Chłopcze, ja sam wziąłem młot i sam uderzyłem. Nikt nie trzymał mi ręki. A potem... potem już nie mogłem przestać. Młot bije, piec grzeje, a ja... ja tylko chcę, żeby ktoś w końcu zamknął tę kuźnię.' },
        { speaker: 'vorgath', text: 'No! Pokaż, że potrafisz zgasić mój ogień!' }
      ],
      phase: [{ speaker: 'vorgath', text: 'Dobrze! Gorąco! Jeszcze! Nie zatrzymuj się!' }],
      defeat: [
        { speaker: 'vorgath', text: 'Ha... ha... Dobry cios. Prawdziwy. Wiesz, co jest najgorsze w nieśmiertelności? Że wszystko smakuje jak popiół... nawet zwycięstwo.' },
        { speaker: 'hero', text: 'Kuźnia gaśnie. Możesz odejść.' },
        { speaker: 'vorgath', text: 'Pieczęć Ognia... trzymaj. I posłuchaj mej ostatniej rady, kowalska prawda: Korona to lustro. Włożysz w nią strach — odda ci potwora. Włożysz... prawdę... może odda ci... człowieka. Może.' },
        { speaker: 'lumen', text: 'Ogień w tej sali dawno nie był tak ciepły. Dziękuję, mistrzu Vorgathu.' }
      ]
    },
    citadel: {
      intro: [
        { speaker: 'isolde', text: 'Stań. Ani kroku dalej. Ta cytadela jest grobem, a ja jestem jego klucznikiem.' },
        { speaker: 'hero', text: 'Królowo Isolde. Wiem, dlaczego zamroziłaś twierdzę. Ale muszę przejść. Muszę dostać się do Katedry.' },
        { speaker: 'isolde', text: 'Do niego? Do Malachara? On już nie istnieje. Zostało tylko... coś, co nosi jego twarz i mówi jego głosem. Zamroziłam tę twierdzę, by nie wyszedł z Katedry. I siebie zamroziłam, bym nie musiała patrzeć, jak umiera.' },
        { speaker: 'lumen', text: 'Ona nie jest zła, Aidenie. Ona jest w żałobie. Ale żałoba, która trwa wiecznie, też staje się klatką.' }
      ],
      phase: [{ speaker: 'isolde', text: 'Więc dobrze... Jeśli tak bardzo chcesz odejść... zabierz mnie ze sobą!' }],
      defeat: [
        { speaker: 'isolde', text: 'Ciepło...? To ty... przyniosłeś ciepło do mego domu... Już zapomniałam, że ono istnieje.' },
        { speaker: 'hero', text: 'Królowo... Sir Roland prosił, by przekazać, że Malachar wciąż żyje pod koroną.' },
        { speaker: 'isolde', text: 'Wiem... Wiedziałam od początku. Dlatego nie mogłam pozwolić, by ktokolwiek go zabił. Ale ty... ty możesz zrobić coś więcej. Uwolnij go. A jeśli nie zdołasz... dokończ to. Pieczęć Ciszy jest twoja.' },
        { speaker: 'lumen', text: 'Lody puszczają. Po raz pierwszy od stu lat Cytadela znowu płacze — ale to są łzy, które niosą życie.' }
      ]
    },
    cathedral: {
      intro: [
        { speaker: 'malachar', text: 'Aiden z Popielnej Przystani. Niosący Iskrę. Jakie to... znajome. Wiesz, że każdy, kto staje przede mną, myśli, że jest wybrany?' },
        { speaker: 'hero', text: 'Nie jestem wybrany. Przyszedłem, żeby zakończyć twoje panowanie, Malacharze.' },
        { speaker: 'malachar', text: 'Moje panowanie? Chłopcze, ja jestem tylko głosem, którym Korona mówi do świata. A świat... świat zawsze wolał słuchać. Zapytaj Aldrica. Zapytaj swojego małego przyjaciela, czym naprawdę jest Iskra.' },
        { speaker: 'lumen', text: 'Nie słuchaj go, Aidenie! On gra na twoim strachu!' },
        { speaker: 'malachar', text: 'Oczywiście, że gram. Strach to jedyny instrument, na którym ludzie grają chętnie i bez fałszu. No dobrze. Pokaż mi, czy twoja iskra jest dość jasna, by oświetlić moje królestwo.' }
      ],
      phase: [{ speaker: 'malachar', text: 'Dość! Jeśli nie mogę cię złamać... to Korona znajdzie sobie innego właściciela. Zawsze znajduje.' }],
      defeat: [
        { speaker: 'malachar', text: 'Ach... więc to tak wygląda... koniec...? Ciemność... cofa się... Aidenie... czy ty wiesz, że ja... ja tylko chciałem... żeby przestali się bać...' },
        { speaker: 'lumen', text: 'Korona osuwa się z jego głowy. Została po niej tylko... cisza i pył. Aidenie — teraz musisz zdecydować, co z nią zrobisz.' }
      ]
    }
  };

  /* ── Echa przeszłości ─────────────────────────────────────── */
  const echoes = {
    hub: [
      { title: 'Popielna Przystań', text: 'Wioskę założyli ci, którzy przetrwali Noc Koronacji. Spalili za sobą mosty i nazwali nowy dom Popielną Przystanią — na pamiątkę popiołu, z którego powstali. Od tamtej pory nikt nie odważył się stąd wyjść.' },
      { title: 'Ostatni Zakon', text: 'Zakon Popiołu liczył siedmiu mistrzów. Sześciu zginęło, strzegąc pieczęci albo je tworząc. Siódmy — Aldric — żyje, bo sam siebie skazał na czuwanie. Jego pokuta nie ma końca, dopóki Korona istnieje.' }
    ],
    crypt: [
      { title: 'Przysięga Rolanda', text: '„Ja, Roland z rodu Vale, pierwszy miecz Aetherii, przysięgam strzec Pieczęci Probierza aż do dnia, w którym godny człowiek odbierze ją z mojej dłoni. Śmierć nie zwalnia z przysięgi”. Ktoś dopisał pod spodem: „Śmierć nie zwalnia. Tylko miłość potrafi”.' },
      { title: 'Zakon Popiołu', text: 'Siedmiu mistrzów zebrało się w kuźniach Vorgatha, by rozbić Koronę na pięć części. Każdą opieczętowali własną krwią i najdroższym wspomnieniem. Aldric oddał wspomnienie swojego imienia — dlatego nikt już nie pamięta, kim był, zanim został „Mistrzem Aldrikiem”.' },
      { title: 'Noc Koronacji', text: '„Dzwony biły trzynaście razy. Potem zegary stanęły. Królowa Isolde klęczała u stóp tronu, a Malachar patrzył na nią oczami, w których nie było już nikogo. Powiedział: «Teraz nikt nas nie skrzywdzi». To były ostatnie słowa, jakie wypowiedział jako człowiek”.' }
    ],
    grove: [
      { title: 'Sylwena z Zielonej Wyspy', text: 'Była najłagodniejszą z druidek. Gdy ujrzała, co Korona zrobiła z lasami, próbowała je wskrzesić. Wlewała w korzenie własne życie, aż zabrakło jej ciała — została sercem lasu. Korona szepnęła wtedy: „Jeszcze trochę. Jeszcze jeden korzeń”. I tak od stu lat.' },
      { title: 'Zatopione Sanktuarium', text: 'Knieja była niegdyś pierwszym sanktuarium Świtu. Gdy Malachar włożył Koronę, źródło w sanktuarium wezbrało łzami Iskry i zatopiło dolinę. Kapłani mówili, że to pierwszy znak, iż Iskra wciąż żyje — gdzieś, w ukryciu.' },
      { title: 'Dar Kniei', text: '„Nie każdy korzeń jest więzieniem. Nie każda rana chce być uleczona. Czasem trzeba pozwolić rzeczom odejść, by mogły znów rosnąć”. Wyryte na korze, tuż nad wodą. Pismo należy do Sylweny — sprzed Korony.' }
    ],
    forge: [
      { title: 'Łańcuchy Vorgatha', text: 'Vorgath zgodził się wykować Koronę, bo Malachar obiecał mu, że pewnego dnia ktoś ją zniszczy. Gdy zrozumiał, że to kłamstwo, rzucił się w ogień pieca. Korona trzymała go przy życiu. Od tamtej pory bije młotem, czekając na godnego przeciwnika.' },
      { title: 'Kowadło Świtu', text: 'Na tym kowadle narodziła się pierwsza Iskra — zanim powstały królestwa. Korona jest jej odbiciem w ciemnym szkle: ma tę samą moc, ale odwróconą. Dlatego Iskra może zniszczyć Koronę, ale tylko wtedy, gdy nie będzie chciała zająć jej miejsca.' },
      { title: 'Ostatni Rozkaz', text: '„Vorgathu, wysłuchaj mnie. Jeśli kiedykolwiek zobaczysz, że Malachar idzie ku przepaści, zatrzymaj go. Nawet jeśli miałbyś zginąć. Nawet jeśli ja miałabym cię o to błagać”. List bez podpisu. Pieczęć na wosku przedstawia płatek śniegu.' }
    ],
    citadel: [
      { title: 'Isolde na Murze', text: 'Gdy cienie zaczęły przekraczać północne przełęcze, Isolde stanęła na murze Cytadeli i rozpostarła ramiona. „Jeśli nie mogę ocalić jego — powiedziała — ocalę wszystkich przed nim”. Zimno rozlało się po kamieniach jak morze. Nikt nie przeszedł.' },
      { title: 'Sen pod Lodem', text: 'W zamrożonych salach wciąż stoją dworzanie, strażnicy i służba. Każdy zastygł w pół kroku, z ręką na sercu albo na mieczu. Isolde nie zamroziła ich z okrucieństwa. Zrobiła to, by nie musieli patrzeć, jak ich królowa zostaje sama.' },
      { title: 'List do Malachara', text: '„Mój królu. Nie wiem, czy słyszysz mnie spod korony. Jeśli tak — wiedz, że cię nie przeklinam. Żałuję tylko, że nie zdążyłam cię powstrzymać, zanim włożyłeś ten przeklęty krąg na głowę. Wracaj. Nawet jako cień. Nawet jako wróg. Będę czekać”. List nigdy nie został wysłany.' }
    ],
    cathedral: [
      { title: 'Pieśń Katedry', text: 'Katedrę zbudowano na miejscu, gdzie upadła Czarna Gwiazda. Jej odłamek wciąż tkwi pod ołtarzem — to z niego Malachar kazał wykować Koronę. Ściany Katedry nie są kamieniem. Są zastygłym echem krzyku gwiazdy, która spadała przez tysiące lat.' },
      { title: 'Głos Korony', text: 'Korona nie jest świadoma w ludzki sposób. Nie potrafi kłamać — potrafi tylko powtarzać to, czego najbardziej pragniesz, i podsuwać najkrótszą drogę, by to zdobyć. Malachar pragnął bezpieczeństwa. Isolde — powrotu męża. Aldric — odkupienia. Każde z nich mogło być początkiem nowej Nocy.' },
      { title: 'Ostatnia Iskra', text: 'Każde echo, które zebrałeś, jest wspomnieniem, którego Korona nie zdołała połknąć. Jest ich dość, by rozświetlić samą Koronę od środka — ale tylko wtedy, gdy nosisz ich co najmniej dwanaście. Wtedy Korona nie będzie już musiała zostać zniszczona. Będzie mogła zostać... przebaczzona? Odkupiona.' }
    ]
  };

  /* ── Wiedza świata (Kronika) ──────────────────────────────── */
  const lore = {
    aetheria: { cat: 'Świat', title: 'Aetheria', text: 'Królestwo zbudowane wokół Pierwszej Iskry. Przez tysiąc lat kwitło pod rządami królów z rodu Aurelów. Od Nocy Koronacji żyje w wiecznym mroku — ludzie nazywają go „Długą Nocą”.' },
    korona: { cat: 'Świat', title: 'Korona Cieni', text: 'Wykuta z odłamka Czarnej Gwiazdy na rozkaz regenta Malachara. Daje nieśmiertelność i władzę, lecz każdemu właścicielowi odbiera po trochu duszę. Nie jest świadoma po ludzku — jest lustrem najskrytszych pragnień.' },
    iskra: { cat: 'Świat', title: 'Pierwsza Iskra', text: 'Płomień, z którego narodził się świt. Jej najmniejszy odłamek wystarczy, by rzucić wyzwanie Koronie — ale tylko w rękach kogoś, kto potrafi jej nie użyć dla siebie.' },
    lumen: { cat: 'Towarzysze', title: 'Lumen', text: 'Iskra Przebudzenia, która towarzyszy Aidenowi. Uparta, ciekawska, czasem zaskakująco mądra. Pamięta rzeczy, których nie powinna pamiętać — jakby kiedyś była częścią czegoś znacznie większego.' },
    zakon: { cat: 'Świat', title: 'Zakon Popiołu', text: 'Siedmiu mistrzów, którzy po Nocy Koronacji rozbili Koronę na pięć pieczęci. Ich dzieło przetrwało tylko dzięki pokucie Aldrica i poświęceniu strażników pieczęci.' },
    malachar: { cat: 'Postacie', title: 'Malachar', text: 'Młodszy brat króla Aurela II i regent Aetherii. Utalentowany, uwielbiany, wiecznie żyjący w cieniu brata. Korona obiecała mu, że już nigdy nie będzie musiał się bać. Ceną było wszystko inne.' },
    roland: { cat: 'Strażnicy', title: 'Sir Roland, Strażnik Kości', text: 'Pierwszy miecz Aetherii. Zginął, broniąc Krypty przed cieniami, lecz jego przysięga nie pozwoliła mu odejść. Czeka w Zapomnianej Krypcie na kogoś godnego Pieczęci Probierza.' },
    sylwena: { cat: 'Strażnicy', title: 'Sylwena, Matka Cierni', text: 'Druidka, która chciała uleczyć cały las i oddała mu siebie. Korona wykorzystała jej miłość, czyniąc z niej więzienie dla Pieczęci Wzrostu. Jej ciernie chronią czegoś, czego już dawno nikt nie potrzebuje.' },
    vorgath: { cat: 'Strażnicy', title: 'Vorgath, Mistrz Kuźni', text: 'Największy kowal w dziejach Aetherii. Wykował Koronę, a potem przeklął własne dzieło. Nie może umrzeć, dopóki nie znajdzie się ktoś dość silny, by zgasić jego piec.' },
    isolde: { cat: 'Strażnicy', title: 'Isolde, Królowa Szronu', text: 'Żona Malachara. Zamroziła Cytadelę Szronu, by powstrzymać cienie przed marszem na południe. Oddała swoje ciepło, by móc czekać na powrót męża — nawet jeśli miałby wrócić tylko po to, by ją zniszczyć.' },
    katedra: { cat: 'Miejsca', title: 'Katedra Cieni', text: 'Świątynia wzniesiona nad miejscem upadku Czarnej Gwiazdy. Tu wykuto Koronę i tu Malachar przyjął ją na skronie. Mówi się, że kto wejdzie do sanktuarium, usłyszy własny najgorszy lęk.' }
  };

  /* ── Zakończenia ──────────────────────────────────────────── */
  const endings = {
    destroy: {
      title: 'Zniszczenie', kicker: 'Zakończenie I • Świt po nocy',
      text: 'Aiden unosi miecz i uderza z całej siły. Korona pęka z dźwiękiem tysiąca dzwonów. Czerń rozlewa się po posadzce, a potem — po raz pierwszy od stu lat — przez witraże Katedry wpada światło. Malachar rozpada się w popiół, ale jego twarz na jedną chwilę znowu wygląda jak twarz człowieka. Isolde budzi się w Cytadeli, Roland odchodzi w spokoju, a Sylwena sadzi pierwsze nasiono nowego lasu. Lumen zostaje przy Aidenie — mniejsza niż wcześniej, cichsza, ale wciąż ciepła. „Jest jeszcze tyle świtu przed nami” — mówi. I po raz pierwszy od dawna ma rację.',
      quote: '„Nie każdą ciemność trzeba zrozumieć. Czasem wystarczy zapalić światło”.'
    },
    crown: {
      title: 'Korona', kicker: 'Zakończenie II • Nowy ciężar',
      text: 'Aiden podnosi Koronę. Nie zakłada jej — zaciska palce wokół zimnego metalu i czuje, jak szepcze mu do ucha obietnicami. „Będziesz sprawiedliwy. Będziesz silny. Nikt już nigdy nie zazna strachu”. Aiden wchodzi na opuszczony tron i wbija miecz w posadzkę, pieczętując Koronę własną iskrą. Cienie cofają się, ale on zostaje w Katedrze. Lumen wraca do Popielnej Przystani sam. Mówi, że pewnego dnia ktoś znowu przyjdzie po Pieczęć. I że wtedy trzeba będzie mu powiedzieć prawdę o tym, co dzieje się z tymi, którzy zostają na tronie.',
      quote: '„Nie oddałem Koronie duszy. Oddałem jej tylko resztę życia. To nie to samo... prawda?”'
    },
    aurora: {
      title: 'Nowa Aurora', kicker: 'Zakończenie III • Głos wszystkich ech',
      text: 'Aiden nie niszczy Korony. Nie zakłada jej. Zamiast tego przyzywa wszystkie echa, które zebrał — Rolanda, Sylwenę, Vorgatha, Isolde, Aldrica, tysiące zapomnianych imion — i pozwala im mówić przez siebie. Korona, która potrafi tylko powtarzać pragnienia, nagle słyszy coś, czego nigdy nie słyszała: przebaczenie. Pęka nie na kawałki, lecz na światło. Nad Aetherią rozpościera się Aurora — pierwsza od stu lat. Malachar odzyskuje siebie na tyle, by uśmiechnąć się do Isolde. Lumen staje się... chłopcem? Dziewczynką? Światłem w kształcie dziecka, które po raz pierwszy może zostać. „No dobrze” — mówi, przecierając oczy. „To co teraz zrobimy z całym tym świtem?”',
      quote: '„Korona nie musiała zostać zniszczona. Wystarczyło dać jej dość powodów, by przestała się bać”.'
    }
  };

  CG.data.speakers = speakers;
  CG.data.prologue = prologue;
  CG.data.hubLines = hub;
  CG.data.zoneEnter = zoneEnter;
  CG.data.bossLines = bossLines;
  CG.data.echoes = echoes;
  CG.data.lore = lore;
  CG.data.endings = endings;
})();
