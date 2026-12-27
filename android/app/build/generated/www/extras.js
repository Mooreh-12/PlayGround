/* ChemioMistrz — odkrywcy pierwiastków, ciekawostki dnia i quiz historyczny */
(function () {
  'use strict';

  /* ============================================================
     Odkrywcy — profile naukowców (zdjęcia: Wikimedia Commons)
     ============================================================ */
  const CHEMISTS = [
    {
      id: 'mendeleev', name: 'Dmitrij Mendelejew', years: '1834–1907', country: 'Rosja', flag: '🇷🇺',
      era: '19th', field: 'Układ okresowy', photo: 'assets/portraits/mendeleev.jpg',
      photoCaption: 'Dmitrij Mendelejew, ok. 1897 r.',
      bio: 'Rosyjski chemik, który w 1869 r. uporządkował znane pierwiastki według mas atomowych i właściwości. Zostawił w tablicy luki dla jeszcze nieodkrytych pierwiastków i odważnie przewidział ich właściwości.',
      achievement: 'Ułożył układ okresowy; przewidział m.in. gal, skand i german (nazwane przez niego eka-aluminium, eka-bor i eka-krzem).',
      fact: 'Swój układ przedstawił na... kartach do gry w preferansa — lubił układać pierwiastki w pasjansa i zapisywał je na kartkach.',
      quote: 'Nie ma nic prostszego niż wierzyć w naukę — trzeba tylko ją kochać.'
    },
    {
      id: 'curie', name: 'Maria Skłodowska-Curie', years: '1867–1934', country: 'Polska / Francja', flag: '🇵🇱',
      era: '20th', field: 'Radioaktywność', photo: 'assets/portraits/curie.jpg',
      photoCaption: 'Maria Skłodowska-Curie, lata 20. XX w.',
      bio: 'Polska uczona, pionierka badań nad promieniotwórczością. Wraz z mężem Piotrem odkryła polon i rad, a za badania nad promieniotwórczością otrzymała dwie Nagrody Nobla — z fizyki i z chemii.',
      achievement: 'Odkryła polon (1898) i rad (1898); pierwsza kobieta z Nagrodą Nobla, pierwsza osoba z dwiema Nagrodami Nobla w różnych dziedzinach i pierwsza kobieta-profesor Sorbony.',
      fact: 'Polon nazwała na cześć Polski, która wówczas nie istniała na mapie. Jej zeszyty laboratoryjne do dziś są radioaktywne i przechowywane w ołowianych pudełkach.',
      quote: 'W życiu niczego nie należy się bać, trzeba tylko zrozumieć. Teraz jest czas na zrozumienie więcej, aby bać się mniej.'
    },
    {
      id: 'pierre', name: 'Piotr Curie', years: '1859–1906', country: 'Francja', flag: '🇫🇷',
      era: '19th', field: 'Fizyka i magnetyzm', photo: 'assets/portraits/pierre.jpg',
      photoCaption: 'Piotr Curie, ok. 1906 r.',
      bio: 'Francuski fizyk, odkrywca piezoelektryczności i jeden z pierwszych badaczy promieniotwórczości. Wspólnie z Marią Skłodowską-Curie odkrył polon i rad.',
      achievement: 'Współodkrycie polonu i radu; prace nad magnetyzmem i temperaturą Curie; Nagroda Nobla z fizyki (1903).',
      fact: 'Zginął w 1906 r. w wypadku na paryskiej ulicy, gdy potknął się pod koła powozu konnego.'
    },
    {
      id: 'cavendish', name: 'Henry Cavendish', years: '1731–1810', country: 'Anglia', flag: '🇬🇧',
      era: '18th', field: 'Gazy', photo: 'assets/portraits/cavendish.png',
      photoCaption: 'Henry Cavendish',
      bio: 'Brytyjski arystokrata i eksperymentator, niezwykle precyzyjny w pomiarach. Badał gazy i jako pierwszy opisał „powietrze palne” — wodór.',
      achievement: 'Odkrył wodór (1766); wykazał, że woda powstaje z wodoru i tlenu; zmierzył masę Ziemi w słynnym eksperymencie z wagą skrętną.',
      fact: 'Był tak nieśmiały, że kazał swoim służącym pisać do niego kartki i nie odzywał się do nich osobiście.'
    },
    {
      id: 'priestley', name: 'Joseph Priestley', years: '1733–1804', country: 'Anglia / USA', flag: '🇬🇧',
      era: '18th', field: 'Gazy', photo: 'assets/portraits/priestley.jpg',
      photoCaption: 'Joseph Priestley',
      bio: 'Angielski duchowny, filozof i chemik-amator. Prowadził systematyczne badania gazów i niezależnie od Scheelego otrzymał tlen.',
      achievement: 'Odkrył tlen (1774) i inne gazy (m.in. tlenek azotu, amoniak); wynalazł wodę gazowaną.',
      fact: 'Tlen nazwał „powietrzem odtlenionym” (dephlogisticated air). Nazwę „oxygen” wprowadził później Antoine Lavoisier.'
    },
    {
      id: 'scheele', name: 'Carl Wilhelm Scheele', years: '1742–1786', country: 'Szwecja', flag: '🇸🇪',
      era: '18th', field: 'Chemia eksperymentalna', photo: 'assets/portraits/scheele.png',
      photoCaption: 'Carl Wilhelm Scheele',
      bio: 'Szwedzki aptekarz i genialny chemik eksperymentator. Pracował w skromnym laboratorium aptecznym, a mimo to odkrył lub współodkrył kilka pierwiastków i wielu związków.',
      achievement: 'Odkrył tlen (1771/1772, niezależnie od Priestleya), chlor (1774), molibden (1781), wolfram (współodkrycie) i wiele kwasów organicznych.',
      fact: 'Miał pecha: wiele jego odkryć opublikowano dopiero po tym, jak ogłosili je inni. Do dziś nazywa się go „pechowym odkrywcą”.'
    },
    {
      id: 'davy', name: 'Humphry Davy', years: '1778–1829', country: 'Anglia', flag: '🇬🇧',
      era: '19th', field: 'Elektrochemia', photo: 'assets/portraits/davy.jpg',
      photoCaption: 'Humphry Davy, portret Thomasa Phillipsa',
      bio: 'Brytyjski chemik, który wykorzystał nowo wynaleziony stos Volty do rozkładu elektrycznego związków. Uważał, że chemia i elektryczność to dwie strony tej samej siły.',
      achievement: 'Wydzielił sód, potas (1807), wapń, stront, bar (1808) i magnez; odkrył właściwości rozweselającego gazu — podtlenku azotu.',
      fact: 'Był znakomitym wykładowcą — na jego prelekcje w Royal Institution przychodziły tłumy, a młody Michael Faraday wszędzie mu towarzyszył.'
    },
    {
      id: 'berzelius', name: 'Jöns Jacob Berzelius', years: '1779–1848', country: 'Szwecja', flag: '🇸🇪',
      era: '19th', field: 'Chemia analityczna', photo: 'assets/portraits/berzelius.jpg',
      photoCaption: 'Jöns Jacob Berzelius',
      bio: 'Szwedzki chemik, który uporządkował chemiczną notację i wyznaczył masy atomowe wielu pierwiastków z niezwykłą dokładnością.',
      achievement: 'Odkrył krzem (1824), selen (1817) i tor (1828); współodkrył cer; wprowadził symbole pierwiastków literowe i pojęcie katalizy.',
      fact: 'To on wymyślił zapis, którego używamy do dziś: H, O, Fe zamiast dawnych rysunkowych znaków alchemicznych.'
    },
    {
      id: 'ramsay', name: 'William Ramsay', years: '1852–1916', country: 'Szkocja', flag: '🇬🇧',
      era: '20th', field: 'Gazy szlachetne', photo: 'assets/portraits/ramsay.jpg',
      photoCaption: 'William Ramsay',
      bio: 'Szkocki chemik, który odkrył prawie całą grupę gazów szlachetnych i wyjaśnił ich miejsce w układzie okresowym.',
      achievement: 'Odkrył argon (z Lordem Rayleigh, 1894), neon, krypton, ksenon (1898) i hel na Ziemi (1895); Nagroda Nobla z chemii (1904).',
      fact: 'Neon, krypton i ksenon odkrył w ciągu zaledwie kilku tygodni, badając pozostałości po skroplonym powietrzu.'
    },
    {
      id: 'moissan', name: 'Henri Moissan', years: '1852–1907', country: 'Francja', flag: '🇫🇷',
      era: '20th', field: 'Chemia fluoru', photo: 'assets/portraits/moissan.jpg',
      photoCaption: 'Henri Moissan',
      bio: 'Francuski chemik i farmaceuta, który jako pierwszy otrzymał czysty fluor i zbadał jego reakcje. Skonstruował piec łukowy pozwalający osiągać bardzo wysokie temperatury.',
      achievement: 'Otrzymał fluor (1886); Nagroda Nobla z chemii (1906) za badania nad fluorem i piec łukowy.',
      fact: 'Fluor jest tak reaktywny, że Moissan musiał pracować w specjalnie zbudowanym aparacie z platyny i szkła, a i tak wiele razy był bliski zatrucia.'
    },
    {
      id: 'seaborg', name: 'Glenn T. Seaborg', years: '1912–1999', country: 'USA', flag: '🇺🇸',
      era: '20th', field: 'Pierwiastki transuranowe', photo: 'assets/portraits/seaborg.jpg',
      photoCaption: 'Glenn T. Seaborg, 1964 r.',
      bio: 'Amerykański chemik jądrowy, kierownik zespołu z Berkeley, który odkrył lub współodkrył dziesięć pierwiastków transuranowych. Przewodniczył Amerykańskiej Komisji Energii Atomowej.',
      achievement: 'Współodkrył pluton (1940) oraz ameryk, kiur, berkel, kaliforn, einstein, ferm, mendelew i nobel; opracował koncepcję aktynowców; Nagroda Nobla z chemii (1951).',
      fact: 'Pierwiastek 106 — seaborg — nazwano jego imieniem jeszcze za życia, co w historii chemii zdarzyło się niezwykle rzadko.'
    },
    {
      id: 'oganessian', name: 'Jurij Oganesjan', years: 'ur. 1933', country: 'Rosja / Armenia', flag: '🇦🇲',
      era: '20th', field: 'Pierwiastki superciężkie', photo: 'assets/portraits/oganessian.jpg',
      photoCaption: 'Jurij Oganesjan',
      bio: 'Rosyjski fizyk jądrowy, wieloletni lider zespołu w Instytucie Badań Jądrowych w Dubnej. Zajmuje się syntezą najcięższych znanych jąder atomowych.',
      achievement: 'Współautor odkryć pierwiastków superciężkich, m.in. flerowu, moskowu, liwermoru i tenesu; jego imię nosi pierwiastek 118 — oganeson.',
      fact: 'Oganeson to najcięższy znany pierwiastek. Oganesjan jest jednym z zaledwie kilku naukowców, których imieniem nazwano pierwiastek za życia.'
    },
    {
      id: 'hahn', name: 'Otto Hahn', years: '1879–1968', country: 'Niemcy', flag: '🇩🇪',
      era: '20th', field: 'Chemia jądrowa', photo: 'assets/portraits/hahn.jpg',
      photoCaption: 'Otto Hahn',
      bio: 'Niemiecki chemik i radiochemik, odkrywca wielu zjawisk jądrowych. W 1938 r. wraz z Fritzem Strassmannem odkrył rozszczepienie jądra atomowego.',
      achievement: 'Współodkrył protaktyn (z Lise Meitner), odkrył rozszczepienie jądra atomowego; Nagroda Nobla z chemii (1944).',
      fact: 'Zapytany, co czuł po odkryciu rozszczepienia, powiedział, że gdyby mógł, wolałby, aby było to odkrycie czysto chemiczne — zdawał sobie sprawę z zagrożeń.'
    },
    {
      id: 'meitner', name: 'Lise Meitner', years: '1878–1968', country: 'Austria / Szwecja', flag: '🇦🇹',
      era: '20th', field: 'Fizyka jądrowa', photo: 'assets/portraits/meitner.jpg',
      photoCaption: 'Lise Meitner',
      bio: 'Austriacko-szwedzka fizyczka, jedna z pierwszych kobiet-profesorów fizyki w Europie. Współodkryła protaktyn, a jej teoretyczne wyjaśnienie rozszczepienia jądra było przełomem.',
      achievement: 'Współodkrycie protaktynu (1917); fizyczne wyjaśnienie rozszczepienia jądra atomowego (1939); pierwiastek 109 — meitnerium.',
      fact: 'Za odkrycie rozszczepienia Nobla otrzymał Otto Hahn, a Meitner — mimo że jako pierwsza podała jego teorię — została pominięta. Dziś jej wkład jest powszechnie uznawany.'
    },
    {
      id: 'rutherford', name: 'Ernest Rutherford', years: '1871–1937', country: 'Nowa Zelandia / Anglia', flag: '🇳🇿',
      era: '20th', field: 'Fizyka jądrowa', photo: 'assets/portraits/rutherford.jpg',
      photoCaption: 'Ernest Rutherford',
      bio: 'Urodzony w Nowej Zelandii fizyk, nazywany ojcem fizyki jądrowej. Wykazał istnienie jądra atomowego, a później przeprowadził pierwszą sztuczną reakcję jądrową.',
      achievement: 'Odkrył jądro atomowe i proton; wyjaśnił promieniotwórczość alfa i beta; Nagroda Nobla z chemii (1908); pierwiastek 104 — rutherford.',
      fact: 'Mówił, że „cała nauka dzieli się na fizykę i filatelistykę”, a swoim uczniom powtarzał, że jeśli nie potrafią wyjaśnić wyniku zwykłej osobie, to tak naprawdę go nie rozumieją.'
    },
    {
      id: 'klaproth', name: 'Martin Heinrich Klaproth', years: '1743–1817', country: 'Niemcy', flag: '🇩🇪',
      era: '18th', field: 'Chemia analityczna', photo: 'assets/portraits/klaproth.jpg',
      photoCaption: 'Martin Heinrich Klaproth',
      bio: 'Niemiecki chemik i aptekarz, jeden z najstaranniejszych analityków swoich czasów. Odkrył i scharakteryzował kilka nowych pierwiastków.',
      achievement: 'Odkrył uran (1789) i cyrkon (1789); współodkrył cer (1803); badał skład minerałów i wprowadził precyzyjne metody analizy.',
      fact: 'Prowadził bardzo skromne życie — większość pieniędzy wydawał na odczynniki i książki, a swoim studentom powtarzał, że w chemii liczy się cierpliwość.'
    },
    {
      id: 'bunsen', name: 'Robert Bunsen', years: '1811–1899', country: 'Niemcy', flag: '🇩🇪',
      era: '19th', field: 'Spektroskopia', photo: 'assets/portraits/bunsen.jpg',
      photoCaption: 'Robert Bunsen',
      bio: 'Niemiecki chemik, który udoskonalił palnik laboratoryjny i wraz z Gustavem Kirchhoffem stworzył analizę spektralną — technikę pozwalającą rozpoznawać pierwiastki po barwie światła.',
      achievement: 'Współodkrył cez (1860) i rubid (1861) dzięki analizie widmowej; odkrył antidotum na arsen (tlenek żelaza uwodniony).',
      fact: 'Słynny palnik Bunsen, z którym jest kojarzony, powstał we współpracy z mechanikiem Peterem Desagą, a Bunsen pomagał go dopracować.'
    },
    {
      id: 'kirchhoff', name: 'Gustav Kirchhoff', years: '1824–1887', country: 'Niemcy', flag: '🇩🇪',
      era: '19th', field: 'Spektroskopia', photo: 'assets/portraits/kirchhoff.jpg',
      photoCaption: 'Gustav Kirchhoff',
      bio: 'Niemiecki fizyk, autor słynnych praw obwodów elektrycznych i jeden z twórców analizy widmowej. Razem z Bunsenem odkrył nowe pierwiastki w widmach płomieni.',
      achievement: 'Współodkrył cez (1860) i rubid (1861); sformułował prawa promieniowania cieplnego i prawa Kirchhoffa dla obwodów.',
      fact: 'Cez swoją nazwę zawdzięcza łacińskiemu słowu „caesius” — niebieski, bo w widmie ma charakterystyczne dwie niebieskie linie.'
    },
    {
      id: 'welsbach', name: 'Carl Auer von Welsbach', years: '1858–1929', country: 'Austria', flag: '🇦🇹',
      era: '20th', field: 'Pierwiastki ziem rzadkich', photo: 'assets/portraits/welsbach.jpg',
      photoCaption: 'Carl Auer von Welsbach',
      bio: 'Austriacki chemik i wynalazca, który rozdzielił trudne do oddzielenia pierwiastki ziem rzadkich i wykorzystał je w praktycznych wynalazkach.',
      achievement: 'Odkrył prazeodym i neodym (1885), współodkrył lutet (1907); wynalazł siatkę żarową do lamp gazowych i kamień do zapalniczek (stop żelaza z cerem).',
      fact: 'To dzięki niemu zapalniczki krzeszą iskry — opracował stop miszmetaliczny, w którym cer i żelazo tworzą doskonały „krzemień”.'
    },
    {
      id: 'lecoq', name: 'Paul-Émile Lecoq de Boisbaudran', years: '1838–1912', country: 'Francja', flag: '🇫🇷',
      era: '19th', field: 'Spektroskopia', photo: 'assets/portraits/lecoq.jpg',
      photoCaption: 'Paul-Émile Lecoq de Boisbaudran',
      bio: 'Francuski chemik, który badał widma pierwiastków i odkrył kilka rzadkich metali. Jako pierwszy potwierdził doświadczalnie przewidywania Mendelejewa, odkrywając gal.',
      achievement: 'Odkrył gal (1875), samar (1879) i dysproz (1886); współodkrył holm (1878).',
      fact: 'Historia mówi, że nazwę „gal” (łac. Gallia — Francja) wybrał też dlatego, że po łacinie „gallus” oznacza koguta, a jego nazwisko „Lecoq” znaczy właśnie kogut.'
    },
    {
      id: 'brand', name: 'Hennig Brand', years: 'ok. 1630–1710', country: 'Niemcy', flag: '🇩🇪',
      era: 'pre1800', field: 'Alchemia', photo: '',
      photoCaption: 'Hennig Brand — postać owiana legendą',
      bio: 'Niemiecki alchemik i kupiec, który poszukując kamienia filozoficznego, jako pierwszy otrzymał nowy pierwiastek — fosfor.',
      achievement: 'Odkrył fosfor (1669) — pierwszy pierwiastek, którego odkrywcę znamy z imienia i nazwiska.',
      fact: 'Swoje odkrycie uzyskał, odparowując duże ilości moczu. Fosfor świecił w ciemności, co alchemicy uznali za dowód magicznej mocy — Brand trzymał metodę w tajemnicy i sprzedawał fosfor za wysoką cenę.'
    },
    {
      id: 'marggraf', name: 'Andreas Sigismund Marggraf', years: '1709–1782', country: 'Prusy', flag: '🇩🇪',
      era: '18th', field: 'Chemia analityczna', photo: 'assets/portraits/marggraf.jpg',
      photoCaption: 'Andreas Sigismund Marggraf',
      bio: 'Niemiecki chemik, dyrektor laboratorium Akademii Nauk w Berlinie. Zajmował się analizą chemiczną i technologią, m.in. otrzymywaniem cukru z buraków.',
      achievement: 'Odkrył cynk (1746) przez destylację kalaminy z węglem; opracował metodę otrzymywania cukru z buraków cukrowych.',
      fact: 'Udowodnił, że cukier z buraków jest identyczny z cukrem trzcinowym — to zapoczątkowało przemysł cukrowniczy w Europie.'
    },
    {
      id: 'arfwedson', name: 'Johan August Arfwedson', years: '1792–1841', country: 'Szwecja', flag: '🇸🇪',
      era: '19th', field: 'Chemia minerałów', photo: 'assets/portraits/arfwedson.jpg',
      photoCaption: 'Johan August Arfwedson',
      bio: 'Szwedzki chemik i mineralog, uczeń Berzeliusa. Analizując minerał petalit, odkrył w nim nowy pierwiastek — lit.',
      achievement: 'Odkrył lit (1817) w minerale petalit; badał skład wielu minerałów i związków.',
      fact: 'Arfwedson wyizolował tlenek litu, ale czysty metaliczny lit otrzymano dopiero w 1821 r. — dokonał tego William Thomas Brande.'
    },
    {
      id: 'vauquelin', name: 'Louis-Nicolas Vauquelin', years: '1763–1829', country: 'Francja', flag: '🇫🇷',
      era: 'pre1800', field: 'Chemia analityczna', photo: 'assets/portraits/vauquelin.jpg',
      photoCaption: 'Louis-Nicolas Vauquelin',
      bio: 'Francuski chemik i farmaceuta, współpracownik Lavoisiera. Był cenionym analitykiem, który odkrył dwa nowe pierwiastki w minerałach.',
      achievement: 'Odkrył chrom (1797) w krokoicie i beryl (1798) w minerale beryl; badał skład owoców, trucizn i leków.',
      fact: 'W 1809 r. odkrył asparaginę — jeden z pierwszych aminokwasów wyizolowanych z roślin, i to właśnie w szparagach.'
    },
    {
      id: 'orsted', name: 'Hans Christian Ørsted', years: '1777–1851', country: 'Dania', flag: '🇩🇰',
      era: '19th', field: 'Elektryczność i magnetyzm', photo: 'assets/portraits/orsted.jpg',
      photoCaption: 'Hans Christian Ørsted',
      bio: 'Duński fizyk i chemik, który odkrył, że prąd elektryczny wytwarza pole magnetyczne. Równolegle prowadził badania chemiczne nad glinem.',
      achievement: 'Odkrył glin (1825); odkrył elektromagnetyzm (doświadczenie Ørsteda, 1820); założył Duńskie Towarzystwo Naukowe.',
      fact: 'Na wykładzie w 1820 r. zauważył, że igła kompasu odchyla się w pobliżu przewodu z prądem — to jedno z najsłynniejszych przypadkowych odkryć w fizyce.'
    },
    {
      id: 'mosander', name: 'Carl Gustaf Mosander', years: '1797–1858', country: 'Szwecja', flag: '🇸🇪',
      era: '19th', field: 'Pierwiastki ziem rzadkich', photo: 'assets/portraits/mosander.jpg',
      photoCaption: 'Carl Gustaf Mosander',
      bio: 'Szwedzki chemik i lekarz, następca Berzeliusa. Jako jeden z pierwszych rozdzielił ziemie rzadkie, które wydawały się jednym pierwiastkiem.',
      achievement: 'Odkrył lantan (1839), terby (1843) i erb (1843) — otwierając drogę do poznania całej grupy lantanowców.',
      fact: 'Mosander nie był pewien, czy jego „nowe ziemie” to rzeczywiście nowe pierwiastki — dopiero późniejsze badania potwierdziły jego przeczucia.'
    },
    {
      id: 'stromeyer', name: 'Friedrich Stromeyer', years: '1776–1835', country: 'Niemcy', flag: '🇩🇪',
      era: '19th', field: 'Chemia farmaceutyczna', photo: 'assets/portraits/stromeyer.jpg',
      photoCaption: 'Friedrich Stromeyer',
      bio: 'Niemiecki chemik, farmaceuta i profesor w Getyndze. Badał zanieczyszczenia w stosowanych w aptekach związkach cynku.',
      achievement: 'Odkrył kadm (1817) jako zanieczyszczenie w węglanie cynku; wprowadził nowoczesne standardy kontroli jakości leków.',
      fact: 'Kadm nazwał od łacińskiego „cadmia”, dawnej nazwy rud cynku — a jego odkrycie pomogło uniknąć zatruć preparatami zawierającymi domieszkę kadmu.'
    },
    {
      id: 'courtois', name: 'Bernard Courtois', years: '1777–1838', country: 'Francja', flag: '🇫🇷',
      era: '19th', field: 'Chemia praktyczna', photo: 'assets/portraits/courtois.jpg',
      photoCaption: 'Bernard Courtois',
      bio: 'Francuski producent saletry i chemik. W czasie wojen napoleońskich potrzebował saletry do prochu i wykorzystywał do tego popiół z wodorostów.',
      achievement: 'Odkrył jod (1811) w popiele morskim; przygotował materiał do praktycznego zastosowania jodu w medycynie.',
      fact: 'Jod odkrył przypadkiem — podczas oczyszczania popiołu z wodorostów zobaczył fioletowe pary, które osadzały się w postaci lśniących kryształków.'
    },
    {
      id: 'drutherford', name: 'Daniel Rutherford', years: '1749–1819', country: 'Szkocja', flag: '🇬🇧',
      era: '18th', field: 'Gazy', photo: 'assets/portraits/drutherford.jpg',
      photoCaption: 'Daniel Rutherford',
      bio: 'Szkocki lekarz i chemik, student Josepha Blacka. Badał powietrze po usunięciu z niego tlenu i opisał pozostający gaz.',
      achievement: 'Odkrył azot (1772), który nazwał „powietrzem szkodliwym” (noxious air); badał właściwości gazów i roślin.',
      fact: 'Nazwę „azot” (od greckiego „bez życia”) zaproponował później Antoine Lavoisier — dzisiaj używamy też nazwy „nitrogen” i symbolu N.'
    },
    {
      id: 'cronstedt', name: 'Axel Fredrik Cronstedt', years: '1722–1765', country: 'Szwecja', flag: '🇸🇪',
      era: '18th', field: 'Mineralogia', photo: 'assets/portraits/cronstedt.jpg',
      photoCaption: 'Axel Fredrik Cronstedt',
      bio: 'Szwedzki mineralog i chemik, uczeń Walleriusa. Badał rudę kupfernickel, którą górnicy uważali za fałszywą rudę miedzi.',
      achievement: 'Odkrył nikiel (1751); opisał pierwszą grupę minerałów zwanych zeolitami.',
      fact: 'Nazwa „nikiel” pochodzi od szwedzkiego „kopparnickel” („fałszywa miedź”) — górnicy przeklinali rudę, która nie dawała miedzi.'
    },
    {
      id: 'gaylussac', name: 'Joseph Louis Gay-Lussac', years: '1778–1850', country: 'Francja', flag: '🇫🇷',
      era: '19th', field: 'Prawa gazowe', photo: 'assets/portraits/gaylussac.jpg',
      photoCaption: 'Joseph Louis Gay-Lussac',
      bio: 'Francuski chemik i fizyk, znany z badań nad gazami i prawa objętości. Współodkrył bor i badał skład atmosfery.',
      achievement: 'Współodkrył bor (1808, z Thénardem); sformułował prawo objętościowe gazów; skonstruował alkoholomierz do pomiaru mocy wina.',
      fact: 'W 1804 r. wzniósł się balonem na wysokość ponad 7000 metrów, aby zbadać skład powietrza i temperaturę na dużej wysokości.'
    },
    {
      id: 'wollaston', name: 'William Hyde Wollaston', years: '1766–1828', country: 'Anglia', flag: '🇬🇧',
      era: '19th', field: 'Metalurgia i optyka', photo: 'assets/portraits/wollaston.jpg',
      photoCaption: 'William Hyde Wollaston',
      bio: 'Angielski chemik i fizyk, który opracował metodę przerobu rudy platyny i odkrył w niej dwa nowe metale. Udoskonalał też przyrządy optyczne.',
      achievement: 'Odkrył pallad (1802) i rod (1803); odkrył linie ciemne w widmie słonecznym (linie Fraunhofera) i skonstruował refraktometr.',
      fact: 'Pallad sprzedawał początkowo anonimowo, co wywołało podejrzenia o oszustwo — dopiero później ujawnił swoją metodę i nazwisko.'
    },
    {
      id: 'tennant', name: 'Smithson Tennant', years: '1761–1815', country: 'Anglia', flag: '🇬🇧',
      era: '19th', field: 'Chemia platyny', photo: 'assets/portraits/tennant.jpg',
      photoCaption: 'Niebieska tablica pamiątkowa Smithsona Tennanta',
      bio: 'Angielski chemik, który badał czarne osady pozostałe po rozpuszczaniu platyny w wodzie królewskiej. Wykazał też, że diament i grafit to czysty węgiel.',
      achievement: 'Odkrył osm (1803) i iryd (1803); udowodnił tożsamość chemiczną diamentu i węgla.',
      fact: 'Osm swoją nazwę zawdzięcza zapachowi — greckie „osme” oznacza woń. Jego tlenek ma nieprzyjemny, drażniący zapach.'
    },
    {
      id: 'mcmillan', name: 'Edwin McMillan', years: '1907–1991', country: 'USA', flag: '🇺🇸',
      era: '20th', field: 'Chemia jądrowa', photo: 'assets/portraits/mcmillan.jpg',
      photoCaption: 'Edwin McMillan',
      bio: 'Amerykański fizyk i chemik z Berkeley, który jako pierwszy otrzymał pierwiastek cięższy od uranu. Później zajmował się akceleratorami i badaniami jądrowymi.',
      achievement: 'Odkrył neptun (1940, z Philipem Abelsonem) — pierwszy pierwiastek transuranowy; współodkrył pluton (z Seaborgiem i zespołem); Nagroda Nobla z chemii (1951).',
      fact: 'Nazwę „neptun” zaproponował, idąc za układem planet: uran odpowiada Uranowi, a kolejny pierwiastek — Neptunowi.'
    },
    {
      id: 'segre', name: 'Emilio Segrè', years: '1905–1989', country: 'Włochy / USA', flag: '🇮🇹',
      era: '20th', field: 'Fizyka jądrowa', photo: 'assets/portraits/segre.jpg',
      photoCaption: 'Emilio Segrè',
      bio: 'Włoski fizyk jądrowy, uczeń Enrico Fermiego i emigrant do USA. Odkrywał sztuczne pierwiastki i badał cząstki elementarne.',
      achievement: 'Współodkrył technet (1937, z Carlo Perrierem) i astat (1940, z Corsonem i MacKenzie’em); Nagroda Nobla z fizyki (1959) za odkrycie antyprotonu.',
      fact: 'Technet był pierwszym pierwiastkiem otrzymanym sztucznie, a jego nazwa pochodzi od greckiego „technetos” — sztuczny.'
    },
    {
      id: 'lavoisier', name: 'Antoine Lavoisier', years: '1743–1794', country: 'Francja', flag: '🇫🇷',
      era: '18th', field: 'Nowoczesna chemia', photo: 'assets/portraits/lavoisier.jpg',
      photoCaption: 'Antoine Lavoisier, portret Jacques’a-Louisa Davida',
      bio: 'Francuski chemik, często nazywany ojcem nowoczesnej chemii. Obalili teorię flogistonu, wykazał rolę tlenu w spalaniu i sformułował prawo zachowania masy.',
      achievement: 'Wprowadził nowoczesną nomenklaturę chemiczną i nazwał tlen; zbadał skład wody i powietrza; usystematyzował wiedzę o pierwiastkach.',
      fact: 'Zginął na gilotynie w 1794 r. w czasie Wielkiej Rewolucji Francuskiej. Matematyk Lagrange powiedział po jego śmierci: „Zabicie go zajęło chwilę, a odtworzenie takiej głowy może zająć sto lat”.'
    }
  ];

  /* ============================================================
     Przypisanie odkrywców do 118 pierwiastków
     Wartość: id profilu z CHEMISTS albo obiekt { name, org?, note? }
     Dla lat starożytnych (el.year === null) odkrywca nie jest znany.
     ============================================================ */
  const DISCOVERY = {
    1: 'cavendish',
    2: { name: 'Pierre Janssen i Norman Lockyer', note: 'Niezależnie zaobserwowali linię helu w widmie Słońca w 1868 r.; na Ziemi hel odkrył William Ramsay w 1895 r.' },
    3: 'arfwedson',
    4: 'vauquelin',
    5: { name: 'Joseph Louis Gay-Lussac i Louis Jacques Thénard', profile: 'gaylussac', note: 'Otrzymali bor w 1808 r.; niezależnie pierwiastek uzyskał Humphry Davy.' },
    6: null,
    7: 'drutherford',
    8: 'priestley',
    9: 'moissan',
    10: { name: 'William Ramsay i Morris Travers', profile: 'ramsay', note: 'Odkryli neon w 1898 r. w pozostałości po skroplonym powietrzu.' },
    11: 'davy',
    12: { name: 'Joseph Black', note: 'W 1755 r. rozpoznał magnezję jako odrębną substancję; metaliczny magnez wyodrębnił Humphry Davy w 1808 r.' },
    13: 'orsted',
    14: 'berzelius',
    15: 'brand',
    16: null,
    17: 'scheele',
    18: { name: 'Lord Rayleigh i William Ramsay', profile: 'ramsay', note: 'Odkryli argon w 1894 r., zauważając różnicę gęstości azotu z powietrza i ze związków.' },
    19: 'davy',
    20: 'davy',
    21: { name: 'Lars Fredrik Nilson', note: 'Odkrył skand w 1879 r.; pierwiastek wypełnił lukę przewidzianą przez Mendelejewa jako eka-bor.' },
    22: { name: 'William Gregor', note: 'W 1791 r. odkrył tlenek nowego metalu w piasku ilmenitowym; nazwę „tytan” nadał Martin Heinrich Klaproth.' },
    23: { name: 'Andrés Manuel del Río', note: 'Odkrył wanad w 1801 r.; nazwę i ponowne odkrycie zawdzięczamy Nilsowi Sefströmowi (1830).' },
    24: 'vauquelin',
    25: { name: 'Johan Gottlieb Gahn', note: 'W 1774 r. wyodrębnił mangan z piroluzytu.' },
    26: null,
    27: { name: 'Georg Brandt', note: 'Odkrył kobalt około 1735 r., badając niebieskie szkło i rudy miedzi.' },
    28: 'cronstedt',
    29: null,
    30: 'marggraf',
    31: 'lecoq',
    32: { name: 'Clemens Winkler', note: 'Odkrył german w 1886 r.; pierwiastek potwierdził przewidywania Mendelejewa (eka-krzem).' },
    33: { name: 'Albert Wielki (Albertus Magnus)', note: 'Około 1250 r. opisał otrzymanie arsenu — często uznawany za pierwszego odkrywcę pierwiastka.' },
    34: 'berzelius',
    35: { name: 'Antoine Jérôme Balard', note: 'Odkrył brom w 1826 r. w solankach morskich.' },
    36: { name: 'William Ramsay i Morris Travers', profile: 'ramsay', note: 'Odkryli krypton w 1898 r.' },
    37: 'bunsen',
    38: { name: 'Adair Crawford', note: 'W 1790 r. zbadał strontyt; metaliczny stront wyodrębnił Humphry Davy w 1808 r.' },
    39: { name: 'Johan Gadolin', note: 'W 1794 r. odkrył tlenek nowego pierwiastka w minerale z Ytterby.' },
    40: 'klaproth',
    41: { name: 'Charles Hatchett', note: 'Odkrył niob (początkowo nazwany kolumbem) w 1801 r.' },
    42: 'scheele',
    43: { name: 'Carlo Perrier i Emilio Segrè', profile: 'segre', note: 'Otrzymali technet w 1937 r. w cyklotronie w Palermo.' },
    44: { name: 'Karl Ernst Claus', note: 'Odkrył ruten w 1844 r. w rudzie platyny z Uralu.' },
    45: 'wollaston',
    46: 'wollaston',
    47: null,
    48: 'stromeyer',
    49: { name: 'Ferdinand Reich i Hieronymus Theodor Richter', note: 'Odkryli ind w 1863 r. dzięki analizie widmowej.' },
    50: null,
    51: null,
    52: { name: 'Franz-Joseph Müller von Reichenstein', note: 'Odkrył tellur w 1782 r. w rudzie złota z Transylwanii.' },
    53: 'courtois',
    54: { name: 'William Ramsay i Morris Travers', profile: 'ramsay', note: 'Odkryli ksenon w 1898 r.' },
    55: 'bunsen',
    56: 'scheele',
    57: 'mosander',
    58: { name: 'Martin Heinrich Klaproth, Jöns Jacob Berzelius i Wilhelm Hisinger', profile: 'klaproth', note: 'Niezależnie odkryli cer w 1803 r.' },
    59: 'welsbach',
    60: 'welsbach',
    61: { name: 'Jacob A. Marinsky, Lawrence E. Glendenin i Charles D. Coryell', note: 'Zidentyfikowali promet w 1945 r. wśród produktów rozszczepienia uranu.' },
    62: 'lecoq',
    63: { name: 'Eugène-Anatole Demarçay', note: 'Odkrył europ w 1901 r. po wieloletnim oczyszczaniu próbek samaru.' },
    64: { name: 'Jean Charles Galissard de Marignac', note: 'Odkrył gadolin w 1880 r. w ziemi samarowej.' },
    65: 'mosander',
    66: 'lecoq',
    67: { name: 'Marc Delafontaine, Jacques-Louis Soret i Per Teodor Cleve', note: 'Odkryli holm niezależnie w latach 1878–1879.' },
    68: 'mosander',
    69: { name: 'Per Teodor Cleve', note: 'Odkrył tul w 1879 r. w ziemi erbowej.' },
    70: { name: 'Jean Charles Galissard de Marignac', note: 'Odkrył iterb w 1878 r.' },
    71: { name: 'Georges Urbain i Carl Auer von Welsbach', profile: 'welsbach', note: 'Niezależnie wyodrębnili lutet w 1907 r.' },
    72: { name: 'Dirk Coster i George de Hevesy', note: 'Odkryli hafn w 1923 r. w cyrkonie, dzięki analizie rentgenowskiej.' },
    73: { name: 'Anders Gustaf Ekeberg', note: 'Odkrył tantal w 1802 r. w rudach z Ytterby.' },
    74: { name: 'Juan José Elhuyar i Fausto Elhuyar', note: 'Wyodrębnili wolfram w 1783 r. z wolframitu.' },
    75: { name: 'Walter Noddack, Ida Tacke i Otto Berg', note: 'Odkryli ren w 1925 r. w rudach molibdenu i platyny.' },
    76: 'tennant',
    77: 'tennant',
    78: { name: 'Antonio de Ulloa', note: 'Opisał platynę w 1735 r.; czysty metal otrzymał Charles Wood w 1741 r.' },
    79: null,
    80: null,
    81: { name: 'William Crookes', note: 'Odkrył tal w 1861 r. dzięki analizie widmowej.' },
    82: null,
    83: { name: 'Claude François Geoffroy', note: 'W 1753 r. wykazał, że bizmut jest odrębnym metalem, a nie odmianą ołowiu.' },
    84: { name: 'Maria Skłodowska-Curie i Piotr Curie', profile: 'curie', note: 'Odkryli polon w 1898 r., badając promieniotwórczą rudę blendę smolistą.' },
    85: { name: 'Dale Corson, Kenneth MacKenzie i Emilio Segrè', profile: 'segre', note: 'Otrzymali astat w 1940 r. w cyklotronie w Berkeley.' },
    86: { name: 'Friedrich Ernst Dorn', note: 'W 1900 r. zaobserwował promieniotwórczy gaz powstający z rozpadu radu.' },
    87: { name: 'Marguerite Perey', note: 'Odkryła frans w 1939 r. w Instytucie Radowym w Paryżu.' },
    88: { name: 'Maria Skłodowska-Curie i Piotr Curie', profile: 'curie', note: 'Odkryli rad w 1898 r.; wyodrębnienie czystego radu zajęło Marii cztery lata ciężkiej pracy.' },
    89: { name: 'André-Louis Debierne', note: 'Odkrył aktyn w 1899 r. w laboratorium Marii i Piotra Curie.' },
    90: 'berzelius',
    91: { name: 'Otto Hahn i Lise Meitner', profile: 'hahn', note: 'Odkryli protaktyn w 1917 r.; wcześniejszą identyfikację przypisuje się też Fajansowi i Göhringowi (1913).' },
    92: 'klaproth',
    93: 'mcmillan',
    94: { name: 'Glenn T. Seaborg, Edwin McMillan, Joseph Kennedy i Arthur Wahl', profile: 'seaborg', note: 'Odkryli pluton w 1940 r. w Berkeley.' },
    95: { name: 'Glenn T. Seaborg i zespół z Berkeley', profile: 'seaborg', note: 'Odkryli ameryk w 1944 r.' },
    96: { name: 'Glenn T. Seaborg i zespół z Berkeley', profile: 'seaborg', note: 'Odkryli kiur w 1944 r.' },
    97: { name: 'Glenn T. Seaborg i zespół z Berkeley', profile: 'seaborg', note: 'Odkryli berkel w 1949 r.' },
    98: { name: 'Glenn T. Seaborg i zespół z Berkeley', profile: 'seaborg', note: 'Odkryli kaliforn w 1950 r.' },
    99: { name: 'Glenn T. Seaborg i zespół z Berkeley', profile: 'seaborg', note: 'Odkryli einstein w 1952 r. w produktach wybuchu termojądrowego.' },
    100: { name: 'Glenn T. Seaborg i zespół z Berkeley', profile: 'seaborg', note: 'Odkryli ferm w 1952 r.' },
    101: { name: 'Glenn T. Seaborg i zespół z Berkeley', profile: 'seaborg', note: 'Odkryli mendelew w 1955 r.' },
    102: { name: 'Zespół z Dubnej (JINR)', org: true, note: 'Otrzymany w 1966 r. w Zjednoczonym Instytucie Badań Jądrowych; wcześniejsze doniesienia z Berkeley i instytutu Nobla były kwestionowane.' },
    103: { name: 'Zespoły z Berkeley i GSI Darmstadt', org: true, note: 'Pierwsze doniesienia z Berkeley (1961 i 1971) oraz potwierdzenie w GSI Darmstadt.' },
    104: { name: 'Zespoły z Dubnej i Berkeley', org: true, note: 'Niezależnie otrzymany w Dubnej (1964) i Berkeley (1969).' },
    105: { name: 'Zespoły z Dubnej i Berkeley', org: true, note: 'Otrzymany w Dubnej (1967) i Berkeley (1970).' },
    106: { name: 'Zespół z Berkeley Lab', org: true, note: 'Otrzymany w 1974 r.; nazwany na cześć Glena T. Seaborga.' },
    107: { name: 'Zespół z GSI Darmstadt', org: true, note: 'Otrzymany w 1981 r.; nazwany na cześć Nielsa Bohra.' },
    108: { name: 'Zespół z GSI Darmstadt', org: true, note: 'Otrzymany w 1984 r.; nazwany na cześć Hesji (łac. Hassia).' },
    109: { name: 'Zespół z GSI Darmstadt', org: true, note: 'Otrzymany w 1982 r.; nazwany na cześć Lise Meitner.' },
    110: { name: 'Zespół z GSI Darmstadt', org: true, note: 'Otrzymany w 1994 r.; nazwany na cześć Darmstadt.' },
    111: { name: 'Zespół z GSI Darmstadt', org: true, note: 'Otrzymany w 1994 r.; nazwany na cześć Wilhelma Röntgena.' },
    112: { name: 'Zespół z GSI Darmstadt', org: true, note: 'Otrzymany w 1996 r.; nazwany na cześć Mikołaja Kopernika.' },
    113: { name: 'Zespół z RIKEN', org: true, note: 'Otrzymany w 2004 r. w Japonii; nazwany Nihon — Japonia.' },
    114: { name: 'Zespół z Dubnej (JINR)', org: true, note: 'Otrzymany w Dubnej; nazwany na cześć Georgija Flerowa.' },
    115: { name: 'Zespół z Dubnej (JINR)', org: true, note: 'Otrzymany w Dubnej; nazwany na cześć obwodu moskiewskiego.' },
    116: { name: 'Zespół z Dubnej i LLNL', org: true, note: 'Otrzymany w Dubnej we współpracy z Lawrence Livermore National Laboratory.' },
    117: { name: 'Zespół z Dubnej i ORNL', org: true, note: 'Otrzymany w Dubnej we współpracy z Oak Ridge National Laboratory; nazwany od stanu Tennessee.' },
    118: { name: 'Zespół z Dubnej i LLNL', org: true, note: 'Otrzymany w Dubnej we współpracy z Lawrence Livermore National Laboratory; nazwany na cześć Jurija Oganesjana.' }
  };

  /* ============================================================
     Ciekawostka dnia
     ============================================================ */
  const FACTS = [
    { cat: 'Codzienna chemia', icon: 'flask', title: 'Dlaczego lód pływa?', text: 'Woda zamarzając zwiększa objętość — wiązania wodorowe układają cząsteczki w otwartą, krystaliczną strukturę z pustymi przestrzeniami. Dlatego lód ma mniejszą gęstość od ciekłej wody i pływa po jej powierzchni, chroniąc życie w jeziorach przed zamarznięciem od dołu.' },
    { cat: 'Pierwiastki', icon: 'search', title: 'Dwie twarze węgla', text: 'Diament i grafit to prawie w całości czysty węgiel. Różnią się tylko sposobem połączenia atomów: w diamencie tworzą sztywną sieć przestrzenną, a w graficie płaskie warstwy, które łatwo się przesuwają. Dlatego diament jest najtwardszy, a grafit miękki i przewodzi prąd.' },
    { cat: 'Historia', icon: 'book', title: 'Hel odkryto najpierw na Słońcu', text: 'W 1868 r. Pierre Janssen i Norman Lockyer zauważyli w widmie Słońca żółtą linię, której nie dawał żaden znany pierwiastek. Nowy pierwiastek nazwali hel (gr. helios — Słońce). Na Ziemi znaleziono go dopiero w 1895 r.' },
    { cat: 'Codzienna chemia', icon: 'spark', title: 'Niebezpieczni przodkowie soli', text: 'Sód to miękki metal reagujący gwałtownie z wodą, a chlor — duszący żółtozielony gaz. Po połączeniu tworzą białą, krystaliczną sól kuchenną (NaCl), bez której trudno wyobrazić sobie kuchnię.' },
    { cat: 'Pierwiastki', icon: 'lightbulb', title: 'Metal, który topi się w dłoni', text: 'Gal topi się w temperaturze około 30°C — wystarczy ciepło ludzkiej dłoni, aby zamienić go w srebrzystą kroplę. Jest też składnikiem nowoczesnych diod LED i tranzystorów.' },
    { cat: 'Wszechświat', icon: 'star', title: 'Wodór rządzi kosmosem', text: 'Około 74% zwykłej masy Wszechświata to wodór, a kolejne 24% — hel. Wszystkie pozostałe pierwiastki, z których zbudowane są planety i organizmy, stanowią zaledwie około 2%.' },
    { cat: 'Ciało człowieka', icon: 'heart', title: 'Jesteśmy głównie tlenem', text: 'W dorosłym organizmie tlen stanowi około 65% masy, węgiel około 18%, a wodór około 10%. Większość tlenu i wodoru wiąże się w wodzie, która wypełnia nasze komórki.' },
    { cat: 'Biologia', icon: 'flask', title: 'Dlaczego krew jest czerwona?', text: 'Barwę krwi zawdzięczamy żelazu w hemoglobinie, które wiąże tlen. Skorupiaki i ślimaki mają jednak hemocyjaninę z jonami miedzi — dlatego ich krew jest niebieska lub zielonkawa.' },
    { cat: 'Ziemia', icon: 'grid', title: 'Skorupa z krzemu i tlenu', text: 'Prawie trzy czwarte masy skorupy ziemskiej to tlen i krzem, głównie w postaci dwutlenku krzemu i krzemianów. Tlen jest w skorupie najbardziej rozpowszechnionym pierwiastkiem (ok. 46%), a krzem drugim (ok. 28%).' },
    { cat: 'Atmosfera', icon: 'wifi', title: 'Przepis na powietrze', text: 'Powietrze to w przybliżeniu 78% azotu, 21% tlenu, 0,93% argonu i tylko około 0,04% dwutlenku węgla. Gdyby było inaczej, życie na Ziemi wyglądałoby zupełnie inaczej.' },
    { cat: 'Pierwiastki', icon: 'bolt', title: 'Najbardziej chciwy elektronów', text: 'Fluor ma najwyższą elektroujemność spośród wszystkich pierwiastków — najsilniej przyciąga elektrony. Jest tak reaktywny, że reaguje niemal ze wszystkim, dlatego występuje wyłącznie w związkach. W małych ilościach wzmacnia szkliwo zębów.' },
    { cat: 'Technologia', icon: 'target', title: 'Najlżejszy metal', text: 'Lit jest najlżejszym metalem — ma gęstość mniejszą niż woda i reaguje z nią, tworząc zasadowy roztwór. Jego ogniwa zasilają telefony, laptopy i samochody elektryczne.' },
    { cat: 'Gwiazdy', icon: 'spark', title: 'Słońce łączy wodór', text: 'W wnętrzu Słońca jądra wodoru łączą się w jądra helu, uwalniając ogromne ilości energii. Każdej sekundy Słońce zamienia około 600 mln ton wodoru w hel.' },
    { cat: 'Biografia', icon: 'trophy', title: 'Dwie Nagrody Nobla Marii Skłodowskiej-Curie', text: 'Maria Skłodowska-Curie otrzymała Nagrodę Nobla z fizyki (1903) i z chemii (1911). Była pierwszą kobietą nagrodzoną Noblem, pierwszą osobą z dwiema Nagrodami w różnych dziedzinach i pierwszą kobietą-profesorem Sorbony.' },
    { cat: 'Historia', icon: 'flame', title: 'Polon — chemiczna Polska', text: 'Polon odkryty w 1898 r. przez Marię Skłodowską-Curie i Piotra Curie nazwano na cześć Polski, która wtedy nie istniała na mapie Europy. Nazwa pochodzi od łacińskiego „Polonia”.' },
    { cat: 'Historia', icon: 'lightbulb', title: 'Rad na... zegarkach', text: 'Na początku XX wieku rad dodawano do farb fluorescencyjnych, którymi malowano cyfry zegarków i wskaźniki przyrządów. Osoby wykonujące tę pracę — „radowe dziewczyny” — ciężko zachorowały, co przyczyniło się do rozwoju ochrony pracy.' },
    { cat: 'Historia', icon: 'book', title: 'Luki w tablicy Mendelejewa', text: 'Mendelejew zostawił w swoim układzie puste miejsca na nieodkryte pierwiastki i przewidział ich właściwości. Później luki wypełniły się: gal w 1875 r., skand w 1879 r., a german w 1886 r. — zgodnie z jego przewidywaniami.' },
    { cat: 'Biografia', icon: 'heart', title: 'Lise Meitner i rozszczepienie jądra', text: 'Lise Meitner wyjaśniła fizyczne podstawy rozszczepienia jądra atomowego, ale Nagrodę Nobla za to odkrycie otrzymał Otto Hahn. Dziś jej rolę docenia cały świat, a pierwiastek 109 nosi nazwę meitnerium.' },
    { cat: 'Historia', icon: 'star', title: 'Pierwiastki nazwane za życia', text: 'Tylko nieliczne pierwiastki nazwano imionami żyjących naukowców. Wśród nich są seaborg (nazwany na cześć Glena Seaborga w 1997 r.) i oganeson (na cześć Jurija Oganesjana w 2016 r.).' },
    { cat: 'Pierwiastki', icon: 'atom', title: 'Wszystko powyżej uranu jest sztuczne', text: 'Pierwiastki o liczbie atomowej większej niż 92 (uran) nie występują w przyrodzie w znaczących ilościach. Powstają w reaktorach jądrowych i akceleratorach — niektóre tylko przez ułamki sekundy.' },
    { cat: 'Pierwiastki', icon: 'target', title: 'Technet — pierwszy sztuczny', text: 'Technet (Z = 43) był pierwszym pierwiastkiem otrzymanym sztucznie (1937). Nie ma stabilnych izotopów, a jego nazwa pochodzi od greckiego „technetos”, czyli sztuczny.' },
    { cat: 'Pierwiastki', icon: 'clock', title: 'Promet bez stabilnej postaci', text: 'Promet to jedyny lantanowiec, który nie ma stabilnego izotopu. W przyrodzie występuje tylko w śladowych ilościach jako produkt rozpadu uranu, dlatego otrzymuje się go sztucznie.' },
    { cat: 'Codzienna chemia', icon: 'spark', title: 'Złoto w cienkiej folii', text: 'Złoto jest tak plastyczne, że z jednego grama można wykuć folię pokrywającą nawet około metra kwadratowego. Dzięki temu złocenia są tak cienkie, że przepuszczają światło — mają grubość zaledwie kilkuset atomów.' },
    { cat: 'Pierwiastki', icon: 'flask', title: 'Jedyny płynny metal', text: 'Rtęć to jedyny metal, który w typowej temperaturze pokojowej jest cieczą. Cez, gal i frans topią się wprawdzie w pobliżu 30°C, ale czysta rtęć pozostaje ciekła już od −39°C. Jest przy tym silnie toksyczna.' },
    { cat: 'Codzienna chemia', icon: 'atom', title: 'Kształt cząsteczki wody', text: 'Cząsteczka wody jest wygięta — kąt między wiązaniami H–O–H wynosi około 104,5° zamiast 180°. Ta asymetria nadaje jej biegunowość, dzięki której woda jest tak dobrym rozpuszczalnikiem.' },
    { cat: 'Codzienna chemia', icon: 'bolt', title: 'Suchy lód nie topi się', text: 'Dwutlenek węgla w postaci stałej pod normalnym ciśnieniem nie topi się — przechodzi bezpośrednio z fazy stałej w gaz. To zjawisko nazywamy sublimacją, a „suchy lód” nie zostawia po sobie mokrej plamy.' },
    { cat: 'Fajerwerki', icon: 'flame', title: 'Chemia kolorów na niebie', text: 'Barwy fajerwerków pochodzą od jonów metali: sód daje żółć, stront czerwień, bar zieleń, miedź błękit, a potas fiolet. Magnez i glin dodają jasnych, srebrzystych iskier.' },
    { cat: 'Zorza', icon: 'spark', title: 'Zorza polarna to chemia atmosfery', text: 'Zorza powstaje, gdy cząstki wiatru słonecznego zderzają się z atomami w górnej atmosferze. Tlen świeci na zielono i czerwono, a azot — na niebiesko i fioletowo.' },
    { cat: 'Historia', icon: 'clock', title: 'Węgiel-14 mierzy czas', text: 'Radioaktywny izotop węgla-14 powstaje w atmosferze i trafia do organizmów żywych. Po śmierci jego ilość maleje w stałym tempie, co pozwala datować znaleziska archeologiczne nawet do około 50 tysięcy lat wstecz.' },
    { cat: 'Codzienna chemia', icon: 'flask', title: 'Woda królewska rozpuszcza złoto', text: 'Mieszanina stężonego kwasu solnego i azotowego w stosunku 3:1 nazywa się wodą królewską. Rozpuszcza złoto, choć żaden z jej składników osobno tego nie potrafi — tworzy się wtedy jon tetrachloroauranowy.' },
    { cat: 'Historia', icon: 'star', title: 'Uranowe szkło', text: 'Zanim odkryto promieniotwórczość, związki uranu dodawano do szkła, aby uzyskać żółtozieloną barwę. Takie szkło uranowe świeci zielonkawo w świetle ultrafioletowym.' },
    { cat: 'Technologia', icon: 'target', title: 'Tytan lekki jak aluminium, mocny jak stal', text: 'Tytan ma wytrzymałość zbliżoną do stali, a jest od niej o około 45% lżejszy. Jest też odporny na korozję i doskonale tolerowany przez organizm, dlatego stosuje się go w implantach i samolotach.' },
    { cat: 'Codzienna chemia', icon: 'flask', title: 'Skala pH jest logarytmiczna', text: 'Każdy stopień na skali pH oznacza dziesięciokrotną zmianę stężenia jonów wodorowych. Dlatego sok z cytryny (pH ok. 2) jest sto razy bardziej kwaśny niż ocet (pH ok. 4), choć różnica to tylko dwie jednostki.' }
  ];

  /* ============================================================
     Laboratorium atomów — przepisy na modele atomów
     ============================================================ */
  const ATOMS = [
    { z: 1, tagline: 'Najlżejszy pierwiastek we Wszechświecie', desc: 'Wodór to bezbarwny, palny gaz i najlżejszy ze wszystkich pierwiastków. W przemyśle służy do produkcji amoniaku i paliw, a w ogniwach paliwowych łączy się z tlenem, wytwarzając energię i czystą wodę.', mix: [8], mixNote: 'składnik wody (H₂O)' },
    { z: 2, tagline: 'Gaz szlachetny, który chłodzi i unosi', desc: 'Hel jest bardzo lekki i chemicznie bierny — nie tworzy trwałych związków. Wypełnia balony i sterowce, a w postaci ciekłej chłodzi magnesy aparatów MRI oraz sprzęt badawczy.', mix: [1], mixNote: 'reakcje gwiazdowe wodoru' },
    { z: 6, tagline: 'Szkielet chemii organicznej', desc: 'Węgiel tworzy łańcuchy i pierścienie, z których zbudowane są wszystkie organizmy. Występuje jako miękki grafit, najtwardszy diament, a także przewodzący prąd grafen.', mix: [1], mixNote: 'związki organiczne' },
    { z: 7, tagline: 'Główny składnik powietrza', desc: 'Azot to bezbarwny gaz, który stanowi około 78% atmosfery. W roślinach i organizmach wchodzi w skład białek oraz DNA, a przemysłowo wykorzystuje się go do produkcji nawozów i ciekłego chłodziwa.', mix: [1], mixNote: 'amoniak (NH₃)' },
    { z: 8, tagline: 'Niezbędny do oddychania i spalania', desc: 'Tlen jest silnym utleniaczem i drugim najobficiej występującym pierwiastkiem w atmosferze. Podtrzymuje oddychanie oraz spalanie, a w postaci ozonu chroni Ziemię przed promieniowaniem UV.', mix: [1], mixNote: 'składnik wody (H₂O)' },
    { z: 10, tagline: 'Jasny gaz szlachetny', desc: 'Neon jest bezbarwnym, niereaktywnym gazem szlachetnym. W rurach wyładowczych świeci pomarańczowo-czerwonym światłem i dlatego przez dekady tworzył charakterystyczne reklamy.', mix: [2], mixNote: 'gazy szlachetne' },
    { z: 11, tagline: 'Miękki metal, który reaguje z wodą', desc: 'Sód to miękki, srebrzysty metal z grupy metali alkalicznych. Gwałtownie reaguje z wodą, a w organizmie odpowiada za przewodzenie impulsów nerwowych; z chlorem tworzy sól kuchenną.', mix: [17], mixNote: 'sól kuchenna (NaCl)' },
    { z: 12, tagline: 'Lekki metal w chlorofilu', desc: 'Magnez to lekki, srebrzysty metal, który pali się oślepiająco białym płomieniem. Jest centrum cząsteczki chlorofilu i składnikiem lekkich stopów oraz leków zobojętniających kwas żołądkowy.', mix: [8], mixNote: 'tlenek magnezu (MgO)' },
    { z: 13, tagline: 'Lekki metal odporny na korozję', desc: 'Glin jest najobficiej występującym metalem w skorupie ziemskiej. Pokrywa się cienką warstwą tlenku, która chroni go przed korozją, dlatego jest stosowany w samolotach, puszkach i foliach.', mix: [8], mixNote: 'tlenek glinu (Al₂O₃)' },
    { z: 14, tagline: 'Serce elektroniki i szkła', desc: 'Krzem to półprzewodnik, z którego buduje się układy scalone i ogniwa słoneczne. W przyrodzie występuje głównie jako dwutlenek krzemu — piasek, kwarc i szkło.', mix: [8], mixNote: 'krzemionka (SiO₂)' },
    { z: 15, tagline: 'Pierwiastek kości, DNA i nawozów', desc: 'Fosfor występuje w kilku odmianach — biały jest silnie trujący i świeci w ciemności, a czerwony jest stabilniejszy. W organizmach buduje kości i DNA, a w rolnictwie jest kluczowym składnikiem nawozów.', mix: [8], mixNote: 'tlenki fosforu' },
    { z: 16, tagline: 'Żółty niemetal znany od starożytności', desc: 'Siarka to żółta, krucha substancja stała o charakterystycznym zapachu. Wchodzi w skład białek i kwasu siarkowego, a jej związki wykorzystuje się do produkcji kwasów, leków i gumy.', mix: [8], mixNote: 'dwutlenek siarki (SO₂)' },
    { z: 17, tagline: 'Duszący gaz, który dezynfekuje wodę', desc: 'Chlor to żółtozielony, silnie reaktywny gaz o ostrym zapachu. W małych ilościach dezynfekuje wodę i baseny, a z sodem tworzy białą sól kuchenną.', mix: [11], mixNote: 'sól kuchenna (NaCl)' },
    { z: 19, tagline: 'Reaktywny metal w każdej komórce', desc: 'Potas to miękki, bardzo reaktywny metal alkaliczny. W organizmie zapewnia pracę mięśni i nerwów, a jego związki są ważnymi nawozami i składnikami prochu oraz szkła.', mix: [17], mixNote: 'chlorek potasu (KCl)' },
    { z: 20, tagline: 'Budulec kości i skał', desc: 'Wapń to srebrzysty metal ziem alkalicznych. W organizmie buduje kości i zęby, a w przyrodzie tworzy wapień, marmur i gips, wykorzystywane w budownictwie.', mix: [6, 8], mixNote: 'wapień (CaCO₃)' },
    { z: 26, tagline: 'Metal ery przemysłu i krwi', desc: 'Żelazo jest jednym z najważniejszych metali technicznych — po dodaniu węgla tworzy stal. W organizmie wchodzi w skład hemoglobiny, która transportuje tlen we krwi.', mix: [6], mixNote: 'stal (stop z węglem)' },
    { z: 29, tagline: 'Doskonały przewodnik prądu', desc: 'Miedź to czerwonawo-brązowy metal o znakomitej przewodności cieplnej i elektrycznej. Służy do produkcji kabli, instalacji i stopów, a jej związki nadają patynie zielony kolor.', mix: [8], mixNote: 'tlenek miedzi i patyna' },
    { z: 79, tagline: 'Szlachetny metal o pięknym blasku', desc: 'Złoto jest miękkim, bardzo plastycznym i chemicznie szlachetnym metalem. Nie utlenia się w powietrzu, dlatego od tysięcy lat wytwarza się z niego biżuterię, monety i powłoki w elektronice.', mix: [29], mixNote: 'stop złota z miedzią' }
  ];

  window.CHEM_EXTRAS = { CHEMISTS, DISCOVERY, FACTS, ATOMS };
})();
