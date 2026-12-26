const questions = [
 {q:'Które miasto jest stolicą Polski?',o:['Kraków','Warszawa','Gdańsk','Poznań'],a:1,c:'Warszawa jest stolicą Polski od 1596 roku.',k:'Geografia',img:'poland'},
 {q:'Jak nazywa się najwyższy szczyt Polski?',o:['Śnieżka','Rysy','Giewont','Babia Góra'],a:1,c:'Rysy mierzą 2499 metrów n.p.m.',k:'Tatry',img:'mountains'},
 {q:'Kto napisał „Pan Tadeusz”?',o:['Henryk Sienkiewicz','Adam Mickiewicz','Bolesław Prus','Julian Tuwim'],a:1,c:'Adam Mickiewicz opublikował poemat w 1834 roku.',k:'Literatura',img:'books'},
 {q:'W którym roku Polska odzyskała niepodległość?',o:['1918','1920','1939','1945'],a:0,c:'Niepodległość ogłoszono 11 listopada 1918 roku.',k:'Historia',img:'flag'},
 {q:'Jakie barwy tworzą polską flagę?',o:['biały i zielony','biały i czerwony','biały i niebieski','czerwony i czarny'],a:1,c:'Flaga Polski składa się z bieli i czerwieni.',k:'Symbole',img:'flag'},
 {q:'Która rzeka przepływa przez Warszawę?',o:['Odra','Wisła','Warta','Bug'],a:1,c:'Wisła jest najdłuższą rzeką Polski.',k:'Geografia',img:'river'},
 {q:'Jakie zwierzę przedstawia godło Polski?',o:['Żubr','Orzeł','Lew','Sokół'],a:1,c:'Biały orzeł w koronie jest godłem Polski.',k:'Symbole',img:'coat'},
 {q:'Kto był pierwszym królem Polski koronowanym w Gnieźnie?',o:['Kazimierz Wielki','Bolesław Chrobry','Mieszko I','Władysław Jagiełło'],a:1,c:'Bolesław Chrobry został koronowany w 1025 roku.',k:'Historia',img:'coat'},
 {q:'Które Morze graniczy z północnymi wybrzeżami Polski?',o:['Czarne','Bałtyckie','Adriatyckie','Północne'],a:1,c:'Polska ma dostęp do Morza Bałtyckiego.',k:'Geografia',img:'poland'},
 {q:'Jak nazywa się polski hymn narodowy?',o:['Rota','Mazurek Dąbrowskiego','Hejnał','Warszawianka'],a:1,c:'Pełna nazwa hymnu to „Pieśń Legionów Polskich we Włoszech”.',k:'Kultura',img:'flag'},
 {q:'W którym mieście znajduje się Wawel?',o:['Warszawa','Kraków','Gdańsk','Wrocław'],a:1,c:'Wawel to zamek królewski i katedra w Krakowie.',k:'Miasta',img:'city'},
 {q:'Kto napisał „Quo vadis”?',o:['Adam Mickiewicz','Henryk Sienkiewicz','Janusz Korczak','Zbigniew Herbert'],a:1,c:'Henryk Sienkiewicz napisał powieść „Quo vadis”.',k:'Literatura',img:'books'},
 {q:'Który piernik jest symbolem Torunia?',o:['miodowy','staropolski','świąteczny','piernikowy sernik'],a:0,c:'Toruń słynie z pierników z miasta wypiekanych od wieków.',k:'Tradycje',img:'city'},
 {q:'Jak nazywa się największe polskie jezioro?',o:['Śniardwy','Hańcza','Mamry','Gopło'],a:0,c:'Śniardwy znajduje się na Mazurach.',k:'Geografia',img:'river'},
 {q:'Kto namalował wielkie obrazy historyczne, m.in. „Bitwę pod Grunwaldem”?',o:['Jan Matejko','Jacek Malczewski','Olga Boznańska','Tamara Łempicka'],a:0,c:'Jan Matejko był mistrzem polskiego malarstwa historycznego.',k:'Sztuka',img:'city'},
 {q:'W którym roku wybuchła II wojna światowa?',o:['1914','1939','1945','1956'],a:1,c:'Niemcy napadły na Polskę 1 września 1939 roku.',k:'Historia',img:'coat'},
 {q:'Jakie miasto słynie z koziołków na ratuszu?',o:['Wrocław','Poznań','Gdańsk','Szczecin'],a:1,c:'Poznań słynie z mechanicznej figury dwóch koziołków.',k:'Miasta',img:'city'},
 {q:'Która waluta obowiązuje w Polsce?',o:['Euro','Złoty','Korona','Marka'],a:1,c:'Formalną nazwą polskiej waluty jest złoty.',k:'Polityka',img:'flag'},
 {q:'Jaka jednostką mierzy się powierzchnię?',o:['metr','hektar','litr','wat'],a:1,c:'Hektar to 10 000 metrów kwadratowych.',k:'Wiedza ogólna',img:'poland'},
 {q:'W którym mieście znajduje się Kolumna Zygmunta?',o:['Warszawa','Kraków','Gdańsk','Poznań'],a:0,c:'Kolumna Zygmunta III Wazy stoi na placu Zamkowym w Warszawie.',k:'Warszawa',img:'city'},
 {q:'Co odróżnia bolesławską ceramikę?',o:['kolorowe wzory','szlachetny metal','drewno','jedwab'],a:0,c:'Wzór bolesławieckiej ceramiki jest charakterystyczny i wielobarwny.',k:'Kultura',img:'books'},
 {q:'Jaki instrument gra się na Stradomiu?',o:['organ','trąbka','saksofon','skrzypce'],a:3,c:'Krakowskie skrzypce są często kojarzone z uliczną muzyką.',k:'Muzyka',img:'city'},
 {q:'Kto napisał „Lalkę”?',o:['Bolesław Prus','Adam Mickiewicz','Jan Kochanowski','Czesław Miłosz'],a:0,c:'„Lalka” Bolesława Prusa została wydana w 1890 roku.',k:'Literatura',img:'books'},
 {q:'Jak nazywa się najdłuższa rzeka płynąca przez Polskę?',o:['Odra','Wisła','Warta','Bug'],a:1,c:'Wisła jest najdłuższą rzeką Polski.',k:'Geografia',img:'river'},
 {q:'Kiedy obchodzimy Narodowe Święto Niepodległości?',o:['1 maja','11 listopada','3 maja','31 grudnia'],a:1,c:'Święto przypada 11 listopada.',k:'Historia',img:'flag'},
 {q:'Z jakiego regionu pochodzi oscypek?',o:['Mazowsza','Podhala','Pomorza','Śląska'],a:1,c:'Oscypek to podhalański ser wędzony z owczego mleka.',k:'Tradycje',img:'mountains'},
 {q:'Jaka jest stolica województwa dolnośląskiego?',o:['Lublin','Wrocław','Opole','Zielona Góra'],a:1,c:'Wrocław jest stolicą województwa dolnośląskiego.',k:'Geografia',img:'city'},
 {q:'Jak nazywa się złoty sznurek na wstędze odznaczeń?',o:['biała wstęga','baretka','odznaka','krzyżyk'],a:1,c:'Baretka przedstawia pasami wymiary i barwy orderu lub odznaczenia.',k:'Symbole',img:'coat'},
 {q:'Jakie miasto słynie z Żurawia nad Motławą?',o:['Gdańsk','Poznań','Sopot','Toruń'],a:0,c:'Dźwig portowy Żuraw jest symbolem Gdańska.',k:'Miasta',img:'city'},
 {q:'Z kim walczył Tadeusz Kościuszko?',o:['z Anglikami','z rosyjskimi wojskami','z Hiszpanami','z Francuzami'],a:1,c:'Kościuszko dowodził powstaniem przeciw carskiej Rosji.',k:'Historia',img:'coat'},
 {q:'Jaki szczyt leży na granicy polsko-czeskiej?',o:['Kasprowy Wierch','Śnieżka','Rysy','Giewont'],a:1,c:'Śnieżka znajduje się na granicy Polski i Czech.',k:'Tatry',img:'mountains'},
 {q:'Które miasto jest stolicą województwa małopolskiego?',o:['Lublin','Kraków','Rzeszów','Katowice'],a:1,c:'Kraków jest stolicą województwa małopolskiego.',k:'Miasta',img:'city'},
 {q:'Jak nazywa się największy park narodowy w Polsce?',o:['Białowieski','Tatrzański','Biebrzański','Wielkopolski'],a:2,c:'Biebrzański Park Narodowy obejmuje największe bagna Polski.',k:'Natura',img:'river'},
 {q:'Jaki ptak jest symbolem Wisły i Mazowsza?',o:['bocian','sikorka','wróbel','krogulec'],a:0,c:'Bociany są typowymi ptakami polskiego krajobrazu.',k:'Natura',img:'poland'},
 {q:'Jak nazywa się polski taniec dworski o staropolskim charakterze?',o:['polonez','tango','flamenco','cha-cha'],a:0,c:'Polonez jest polskim tańcem w rytmie trzyczwartym.',k:'Kultura',img:'coat'},
 {q:'W którym muzeum znajduje się Grota solna?',o:['w kopalni soli','w muzeum lotnictwa','w muzeum jagiellońskim','w teatrze'],a:0,c:'Grota solna znajduje się w kopalni soli w Wieliczce.',k:'Tradycje',img:'city'},
 {q:'Jak nazywa się odcinek Wisły w Krakowie?',o:['Nadwiśle','Wisła Krakowska','Most Gdański','Błonia'],a:0,c:'„Nadwiśle” to potoczna nazwa obszaru nad Wisłą.',k:'Kraków',img:'river'},
 {q:'Kto zyskał Nagrodę Nobla za „Pana Tadeusza”?',o:['Nikt','Henryk Sienkiewicz','Mickiewicz','Bolesław Prus'],a:1,c:'Nagrodę Nobla dostał Henryk Sienkiewicz, nie Mickiewicz.',k:'Literatura',img:'books'},
 {q:'W którym roku odbyła się bitwa pod Grunwaldem?',o:['1410','1492','1569','1791'],a:0,c:'Bitwa pod Grunwaldem miała miejsce 15 lipca 1410 roku.',k:'Historia',img:'coat'},
 {q:'Jakim oceanem jest Morze Bałtyckie?',o:['Atlantyckim','Spokojnym','Indyjskim','Arktycznym'],a:0,c:'Morze Bałtyckie jest morzem w obrębie Oceanu Atlantyckiego.',k:'Geografia',img:'river'},
 {q:'Jak nazywa się polski serial historyczny o rycerzu Zawisie?',o:['Ogniem i mieczem','Czterej pancerni','Krzyżacy','Janosik'],a:0,c:'„Ogniem i mieczem” to ekranizacja powieści Henryka Sienkiewicza.',k:'Kultura',img:'books'},
 {q:'Które miasto nazywa się „miastem herbaty i solniczki”?',o:['Gdańsk','Szczecin','Zakopane','Kielce'],a:1,c:'Szczecin jest stolicą Pomorza Zachodniego i ważnym portem.',k:'Miasta',img:'city'},
 {q:'Kto jest patronem Warszawy?',o:['Święty Jerzy','Święty Stanisław','Święty Kazimierz','Święty Wojciech'],a:0,c:'Warszawę symbolizuje legenda o świętym Jerzym i smoku?',k:'Legenda',img:'city'},
 {q:'Jak nazywa się legenda o Lechu, Czechu i Rusie?',o:['Podanie o trzynastu','Legenda o Mikołaju','Legenda o trzech braciach','Bajka o królu'],a:2,c:'Podanie opowiada o trzech braciach założycielach państw słowiańskich.',k:'Historia',img:'coat'},
 {q:'Która mieścina ma najdłuższą plażę nad Bałtykiem?',o:['Łeba','Sandomierz','Olsztyn','Częstochowa'],a:0,c:'Łeba słynie z wydm i szerokiej plaży nad Morzem Bałtyckim.',k:'Morze',img:'river'},
 {q:'Jaka roślina jest symbolem Polski?',o:['koniczyna','mak','róża','wielki słonecznik'],a:1,c:'Mak jest popularnym motywem ludowym i symbolicznym kwiatem Polski.',k:'Natura',img:'poland'},
 {q:'Jak nazywa się wielka gotycka katedra w Krakowie?',o:['Bazylika Mariacka','Wawelska','Świętokrzyska','Mariacka na Główce'],a:1,c:'Katedra Wawelska jest gotycką świątynią koronacyjną królów Polski.',k:'Zabytki',img:'city'},
 {q:'Co jest zapisem nutowego tekstu?',o:['partytura','mapa','plan','diagram'],a:0,c:'Partytura zawiera zapis wszystkich głosów utworu muzycznego.',k:'Muzyka',img:'books'},
 {q:'Kto napisał „Pana Jowialskiego”?',o:['Aleksander Fredro','Juliusz Słowacki','Stanisław Wyspiański','Jan Kochanowski'],a:0,c:'Aleksander Fredro napisał komedię „Pan Jowialski”.',k:'Literatura',img:'books'},
 {q:'Jak nazywa się polski kompozytor „Mazurków”?',o:['Fryderyk Chopin','Ignacy Jan Paderewski','Stanisław Moniuszko','Krystian Zimerman'],a:0,c:'Fryderyk Chopin tworzył mazurki, polonezy i etiudy.',k:'Muzyka',img:'coat'},
 {q:'W którym mieście odbywa się festiwal „Pol’and’Rock”?',o:['Meksyk','Czaplinek','Krynica','Warszawa'],a:1,c:'Pol’and’Rock Festiwal odbywa się w okolicy Koszalina i Czaplinka.',k:'Współczesność',img:'poland'},
 {q:'Jaki jest skrót Międzynarodowego Konkursu Chopinowskiego?',o:['MKC','ICC','WCH','PCM'],a:0,c:'Konkurs Chopinowski to prestiżowe wydarzenie pianistyczne.',k:'Muzyka',img:'books'},
 {q:'Jak nazywa się rezerwat żubrów w Białowieży?',o:['Park Narodowy','Ogród zoologiczny','Białowieski Park Narodowy','Park Lasek'],a:2,c:'Białowieski Park Narodowy chroni puszczę i żubry.',k:'Natura',img:'mountains'},
 {q:'Który sejm uchwalił Konstytucję 3 maja?',o:['Sejm Wielki','Sejm Czterech Stanów','Sejm Małopolski','Sejm Świętokrzyski'],a:0,c:'Konstytucja 3 maja została uchwalona przez Sejm Czteroletni, zwany Wielkim.',k:'Historia',img:'coat'},
 {q:'W którym roku uchwalono Konstytucję 3 maja?',o:['1791','1815','1918','1946'],a:0,c:'Konstytucja 3 maja uchwalona została 3 maja 1791 roku.',k:'Historia',img:'coat'},
 {q:'Jak nazywa się pierwsza polska stolica według legendy?',o:['Gniezno','Poznań','Kraków','Warszawa'],a:0,c:'Gniezno było jednym z najważniejszych ośrodków wczesnego państwa Piastów.',k:'Historia',img:'city'},
 {q:'Jakie miasto ma Błonia i Kopiec Kościuszki?',o:['Warszawa','Kraków','Poznań','Gdańsk'],a:1,c:'Krakowskie Błonia i Kopiec Kościuszki znajdują się w Krakowie.',k:'Miasta',img:'city'},
 {q:'Kto napisał „Wesele”?',o:['Stanisław Wyspiański','Adam Mickiewicz','Cyprian Norwid','Julian Tuwim'],a:0,c:'„Wesele” napisał Stanisław Wyspiański.',k:'Literatura',img:'books'},
 {q:'Jaka góra jest najwyższym punktem Tatr Polskich?',o:['Rysy','Giewont','Świnica','Kasprowy Wierch'],a:0,c:'Rysy mają 2499 metrów n.p.m.',k:'Tatry',img:'mountains'},
 {q:'Jak nazywa się jezioro z kraterem w Europie?',o:['Wigry','Śniardwy','Hańcza','Mamry'],a:2,c:'Jezioro Hańcza to najgłębsze jezioro Polski.',k:'Geografia',img:'river'},
 {q:'Co symbolizuje biały orzeł?',o:['ciszę','wolność i suwerenność','handel','rolnictwo'],a:1,c:'Orzeł jest jednym z najstarszych symboli państwowości polskiej.',k:'Symbole',img:'coat'},
 {q:'Jak nazywa się siedziba polskiego rządu?',o:['Belweder','Pałac Kultury','Kancelaria Prezydenta','Sejm'],a:2,c:'Prezydent rezyduje m.in. w Pałacu Prezydenckim i Belwederze.',k:'Polityka',img:'city'},
 {q:'Jak nazywa się polski parlament?',o:['Sejm i Senat','Rada Miejska','Parlament Europejski','Trybunał'],a:0,c:'Polski parlament jest dwuizbowy i składa się z Sejmu i Senatu.',k:'Polityka',img:'coat'},
 {q:'Ile województw ma Polska?',o:['12','16','20','24'],a:1,c:'Polska jest podzielona na 16 województw.',k:'Geografia',img:'poland'},
 {q:'Które miasto było stolicą Polski przed Warszawą?',o:['Gdańsk','Kraków','Poznań','Wrocław'],a:1,c:'Kraków był stolicą Polski przez wieki przed przeniesieniem stolicy do Warszawy.',k:'Historia',img:'city'},
 {q:'Jak nazywa się system pomiaru temperatury w Polsce?',o:['Fahrenheit','Celsjusz','Kelvin','Reamur'],a:1,c:'W Polsce używa się skali Celsjusza.',k:'Nauka',img:'poland'},
 {q:'Jakiego gatunku jest „Dziady” Mickiewicza?',o:['dramat romantyczny','powieść','esej','opera'],a:0,c:'„Dziady” to dramat romantyczny.',k:'Literatura',img:'books'},
 {q:'Jak nazywa się najwyższe pasmo Sudetów?',o:['Karkonosze','Bieszczady','Tatry','Pieniny'],a:0,c:'W Karkonoszach leży Śnieżka — najwyższy szczyt Sudetów.',k:'Geografia',img:'mountains'},
 {q:'Który sportowiec zdobywał złoto olimpijskie w skokach?',o:['Adam Małysz','Robert Lewandowski','Iga Świątek','Anita Włodarczyk'],a:0,c:'Adam Małysz jest legendą polskich skoków narciarskich.',k:'Sport',img:'mountains'},
 {q:'Która tenisistka zdobyła Roland Garros i US Open?',o:['Iga Świątek','Agnieszka Radwańska','Małgorzata Foremniak','Justyna Kowalczyk'],a:0,c:'Iga Świątek wielokrotnie zwyciężała w turniejach wielkoszlemowych.',k:'Sport',img:'poland'},
 {q:'Jaki sport uprawiała Justyna Kowalczyk?',o:['biegi narciarskie','łyżwiarstwo','skoki','jazda konna'],a:0,c:'Justyna Kowalczyk jest mistrzynią olimpijską w biegach narciarskich.',k:'Sport',img:'mountains'},
 {q:'Jak nazywa się najwyższa ceremonia sportowa?',o:['Liga','Igrzyska olimpijskie','Mistrzostwa świata','Puchar'],a:1,c:'Igrzyska olimpijskie są jednym z najbardziej prestiżowych wydarzeń sportowych.',k:'Sport',img:'poland'},
 {q:'Z którego miasta pochodzi Lech Poznań?',o:['Poznań','Gdańsk','Łódź','Warszawa'],a:0,c:'Lech Poznań reprezentuje miasto Poznań.',k:'Sport',img:'city'},
 {q:'Jak nazywa się klub piłkarski z Warszawy w biało-czerwonych barwach?',o:['Legia Warszawa','Cracovia','Śląsk','Górnik Zabrze'],a:0,c:'Legia Warszawa to jeden z najbardziej utytułowanych klubów Polski.',k:'Sport',img:'flag'},
 {q:'Który kraj sąsiaduje z Polską na zachodzie?',o:['Niemcy','Węgry','Litwa','Francja'],a:0,c:'Polska graniczy od zachodu z Niemcami.',k:'Geografia',img:'poland'},
 {q:'Który kraj sąsiaduje z Polską na wschodzie?',o:['Ukraina','Norwegia','Hiszpania','Holandia'],a:0,c:'Polska graniczy z Ukrainą, a wcześniej z b. Związkiem Radzieckim.',k:'Geografia',img:'poland'},
 {q:'Który kraj sąsiaduje z Polską na północy?',o:['Szwecja','Rosja','Dania','Estonia'],a:1,c:'Na północy Polska graniczy morsko i lądowo z Rosją — obwód kaliningradzki.',k:'Geografia',img:'poland'},
 {q:'Ile metrów ma Śnieżka?',o:['1602','2499','2023','2785'],a:0,c:'Śnieżka mierzy 1603 metry n.p.m.',k:'Geografia',img:'mountains'},
 {q:'Jak nazywa się ulica handlowa w Krakowie?',o:['Floriańska','Nowy Świat','Piotrkowska','Długa'],a:0,c:'Ulica Floriańska prowadzi od Bramy Floriańskiej do Rynku Głównego.',k:'Miasta',img:'city'},
 {q:'Jak nazywa się główna ulica w Łodzi?',o:['Piotrkowska','Floriańska','Długa','Marszałkowska'],a:0,c:'Ulica Piotrkowska jest jedną z najdłuższych ulic handlowych w Europie.',k:'Miasta',img:'city'},
 {q:'Które miasto słynie z Manufaktury i czerwonych murów fabrycznych?',o:['Łódź','Gdynia','Gdańsk','Poznań'],a:0,c:'Łódź ma wielką historię przemysłu włókienniczego.',k:'Miasta',img:'city'},
 {q:'Jaka towarowa gałąź przemysłu rozwijała Łódź?',o:['włókienniczy','lotniczy','bankowy','leśny'],a:0,c:'Łódź była znana z tekstyliów i przemysłu włókienniczego.',k:'Historia',img:'city'},
 {q:'Jak nazywa się port w Gdyni?',o:['Port Morski','Port Gdynia','Stocznia Gdańsk','Terminal Szczecin'],a:1,c:'Gdynia ma jeden z najważniejszych portów handlowych Morza Bałtyckiego.',k:'Morze',img:'river'},
 {q:'Który zamek znajduje się w Malborku?',o:['Krzyżacki','Wawel','Królewski','Baranów'],a:0,c:'Zamek w Malborku był siedzibą zakonu krzyżackiego.',k:'Zabytki',img:'city'},
 {q:'Jaki zamek stoi nad Wisłą w Warszawie?',o:['Zamek Królewski','Wawel','Malbork','Moszna'],a:0,c:'Zamek Królewski stoi przy placu Zamkowym w Warszawie.',k:'Zabytki',img:'city'},
 {q:'Który zamek leży niedaleko Wrocławia i ma pałacowe przeznaczenie?',o:['Moszna','Książ','Baranów','Łańcut'],a:1,c:'Zamek Książ jest wielką rezydencją w Sudetach.',k:'Zabytki',img:'city'},
 {q:'Co upamiętnia pomnik Małego Powstańca w Warszawie?',o:['Powstanie Warszawskie','Bitwę pod Grunwaldem','Konstytucję','Powstanie Wielkopolskie'],a:0,c:'Pomnik upamiętnia dzieci walczące w Powstaniu Warszawskim.',k:'Historia',img:'coat'},
 {q:'Jak nazywa się powstanie z 1944 roku w Warszawie?',o:['Powstanie Warszawskie','Powstanie Wielkopolskie','Powstanie Kościuszkowskie','Powstanie 1831'],a:0,c:'Powstanie Warszawskie wybuchło 1 sierpnia 1944 roku.',k:'Historia',img:'coat'},
 {q:'Który poeta napisał „Lokomotywę”?',o:['Julian Tuwim','Adam Mickiewicz','Henryk Sienkiewicz','Cyprian Norwid'],a:0,c:'„Lokomotywa” należy do popularnych wierszy Juliana Tuwima.',k:'Literatura',img:'books'},
 {q:'Kto napisał „Przeobrażenia” i „Słońce”?',o:['Jan Kochanowski','Czesław Miłosz','Wisława Szymborska','Zbigniew Herbert'],a:2,c:'Wisława Szymborska była poetką i laureatką Nagrody Nobla.',k:'Literatura',img:'books'},
 {q:'W którym roku Wisława Szymborska dostała literacką Nagrodę Nobla?',o:['1996','2001','1990','1980'],a:0,c:'Wisława Szymborska otrzymała Nagrodę Nobla w 1996 roku.',k:'Literatura',img:'books'},
 {q:'Jaka Nagroda Nobla przyniosła rozgłos Olgę Tokarczuk?',o:['Literacka','Fizyczna','Chemiczna','Pokojowa'],a:0,c:'Olga Tokarczuk otrzymała Nagrodę Nobla w dziedzinie literatury.',k:'Literatura',img:'books'},
 {q:'Kiedy Olga Tokarczuk otrzymała Nagrodę Nobla?',o:['2018','2019','2020','2021'],a:0,c:'Nagrodę Nobla za 2018 rok otrzymała w 2019 roku.',k:'Literatura',img:'books'},
 {q:'Jak nazywa się słynna legenda o smoku wawelskim?',o:['Legenda o smoku','Legenda o żabie','Legenda o lechu','Legenda o orle'],a:0,c:'Legenda o smoku wawelskim związana jest z Krakowem i Wawelem.',k:'Legenda',img:'city'},
 {q:'Co według legendy podnosił Popiel w Gnieźnie?',o:['myszy','złote jabłko','orła','latawiec'],a:0,c:'Legenda mówi o myszach jako o symbolicznej karze dla Popiela.',k:'Legenda',img:'coat'},
 {q:'Gdzie odbywa się tradycyjny festiwal pieśni polskiej Opole?',o:['Opole','Kalisz','Toruń','Poznań'],a:0,c:'Festiwal Polskiej Piosenki odbywa się w Opolu.',k:'Muzyka',img:'city'},
 {q:'Jak nazywa się tradycyjny polski zakwas na barszcz biały?',o:['kwas chlebowy','żur','zakwas żytni','miód'],a:2,c:'Barszcz biały w Polsce przygotowuje się na zakwasie żytnim.',k:'Jedzenie',img:'poland'},
 {q:'Z jakiego regionu pochodzi ser podpuszczkowy?',o:['Olsztyn','Zakopane','Gdańsk','Szczecin'],a:1,c:'Oscypek i ser bundz pochodzą z Podhala i Beskidów.',k:'Jedzenie',img:'mountains'},
 {q:'Jaka zupa to biały barszcz z kiełbasą i jajkiem?',o:['żurek','pomidorowa','ogórkowa','kapuśniak'],a:0,c:'Żurek to kwaśny, zakwasowy barszcz chlebowy.',k:'Jedzenie',img:'books'},
 {q:'Co łączy się z obiadem w Wigilię?',o:['12 potraw','1 danie','100 potraw','bez mięsa'],a:0,c:'Tradycja Wigilii mówi o dwunastu potrawach.',k:'Tradycje',img:'poland'},
 {q:'Kiedy Polska przystąpiła do Unii Europejskiej?',o:['1999','2004','2007','2012'],a:1,c:'Polska przystąpiła do Unii Europejskiej 1 maja 2004 roku.',k:'Współczesność',img:'flag'},
 {q:'Jak nazywa się największy port morski Polski?',o:['Gdynia','Gdańsk','Szczecin','Świnoujście'],a:1,c:'Port Gdańsk jest największym portem morskim Polski.',k:'Morze',img:'river'},
 {q:'Jak nazywa się stacja badawcza na Spitsbergenie?',o:['Hornsund','Arctowo','Kraków','Białowieża'],a:0,c:'Polska Stacja Polarna Hornsund działa na Spitsbergenie.',k:'Nauka',img:'mountains'},
 {q:'Jaka jednostka to „znak drogowy”?',o:['tabliczka','znak','flaga','piktogram'],a:1,c:'Znaki drogowe informują kierowców i regulują ruch.',k:'Wiedza ogólna',img:'poland'},
 {q:'Co jest głównym terytorium Polski?',o:['kontynent europejski','Morze Karaibskie','wyspa','pustynia'],a:0,c:'Polska znajduje się w Europie Środkowej.',k:'Geografia',img:'poland'},
 {q:'Jak nazywa się stolica województwa pomorskiego?',o:['Gdańsk','Toruń','Poznań','Zielona Góra'],a:0,c:'Gdańsk jest stolicą województwa pomorskiego.',k:'Geografia',img:'city'},
 {q:'Jak nazywa się stolica województwa kujawsko-pomorskiego?',o:['Toruń i Bydgoszcz','Gdańsk i Olsztyn','Warszawa i Wrocław','Poznań i Łódź'],a:0,c:'Bydgoszcz i Toruń są siedzibami władz województwa kujawsko-pomorskiego.',k:'Geografia',img:'city'},
 {q:'Jak nazywa się najdalej na zachód leżące miasto Polski?',o:['Cedynia','Kostrzyn','Szczecin','Gdańsk'],a:0,c:'Cedynia leży w zachodniej Polsce nad Odrą.',k:'Geografia',img:'river'},
 {q:'Który park narodowy chroni bory?',o:['Bory Tucholskie','Wielkopolski','Tatrzański','Świętokrzyski'],a:0,c:'Park Narodowy Bory Tucholskie obejmuje lasy i jeziora pomorza.',k:'Natura',img:'river'},
 {q:'Jaki ptak widnieje na polskiej półgroszówce?',o:['orzeł','bocian','jastrząb','bielik'],a:0,c:'Orzeł jest głównym motywem polskiej monety i godła.',k:'Symbole',img:'coat'},
 {q:'Jak nazywa się wieża Mariacka w Krakowie?',o:['Wieża Mariacka','Wieża Ratuszowa','Wieża Wawelska','Wieża Zamkowa'],a:0,c:'Wieża Mariacka to część kościoła Mariackiego w Krakowie.',k:'Zabytki',img:'city'},
 {q:'Który kościół słynie z hejnału Mariackiego?',o:['Mariacki w Krakowie','Wawelski','Świętokrzyski','Katowicki'],a:0,c:'Hejnał Mariacki jest odgrywany co godzinę z wieży kościoła Mariackiego.',k:'Tradycje',img:'city'},
 {q:'Jak nazywa się ruch uliczny bez gwałtu?',o:['jazda','kolejka','sygnalizacja','ruch'],a:2,c:'Sygnalizacja świetlna pomaga sterować ruchem.',k:'Drogowe',img:'poland'},
 {q:'Który film dotyczy powstania warszawskiego?',o:['Miasto 44','Seksmisja','Kogel Mogel','Sami swoi'],a:0,c:'„Miasto 44” ukazuje losy młodych mieszkańców Warszawy podczas powstania.',k:'Film',img:'city'},
 {q:'Co przedstawia „Sami swoi”?',o:['rodzinę','piłkę','muzyków','kierowców'],a:0,c:'„Sami swoi” to komedia o rodzinnych konfliktach i Polakach z przeszłością.',k:'Film',img:'books'},
 {q:'Jak nazywa się reżyser filmu „Chłopcy z Placu Broni”?',o:['Andrzej Wajda','Roman Polański','Zbigniew Cybulski','Jerzy Hoffman'],a:0,c:'Andrzej Wajda to jeden z najwybitniejszych polskich reżyserów.',k:'Film',img:'books'},
 {q:'Co nosi Piotr Skarga na portrecie?',o:['ordynacką szatę','frak','mundur','skafander'],a:0,c:'Piotr Skarga był duchownym, pisarzem i kaznodzieją.',k:'Historia',img:'books'},
 {q:'Która epoka nastąpiła po renesansie?',o:['barok','średniowiecze','oświecenie','nowoczesność'],a:0,c:'Barok nastąpił po renesansie i rozkwitł w XVII wieku.',k:'Literatura',img:'books'},
 {q:'Jak nazywa się figura lwa na rynku we Wrocławiu?',o:['Krasnal','Żubr','Bielik','Smok'],a:0,c:'Wrocław słynie z krasnoludków rozmieszczonych po całym mieście.',k:'Miasta',img:'city'},
 {q:'Jakie miasto ma najwięcej krasnali?',o:['Wrocław','Gdynia','Sopot','Zakopane'],a:0,c:'Wrocław słynie z setek figur krasnali.',k:'Miasta',img:'city'},
 {q:'Jaka muzyka łączy się z Karolkiem Szymanowskim?',o:['klasyczna','rap','metal','blues'],a:0,c:'Karol Szymanowski był wybitnym kompozytorem polskiej muzyki klasycznej.',k:'Muzyka',img:'books'},
 {q:'Która trasa biegnie wzdłuż Wielkiego Wschodu?',o:['Via Carpatia','Szlak Piastowski','Droga św. Jakuba','Trasa Krakowska'],a:0,c:'Via Carpatia łączy Polskę z południowymi regionami Europy.',k:'Geografia',img:'river'}
];

const state={screen:'home',mode:'solo',players:['Ty'],current:0,index:0,score:[0],answers:0,seconds:20,timer:null,selected:null,muted:false,room:'',onlineSocket:null,onlineStatus:'',onlineHost:false};

function app(){
 document.getElementById('app').innerHTML=`<main class="app-shell">
  <header class="topbar"><button class="brand" onclick="goHome()"><span class="brand-mark">P</span><span><b>POLSKA</b><small>QUIZ</small></span></button><div class="top-actions"><button class="icon-button" onclick="toggleSound()" aria-label="Dźwięk">${state.muted?'◼':'♪'}</button><button class="profile" onclick="openSetup('solo')">TY</button></div></header>
  ${state.screen==='home'?homeView():state.screen==='setup'?setupView():gameView()}
 </main>`;
}

function homeView(){
 return `<section class="home">
  <div class="hero-copy"><div class="eyebrow"><span></span> TESTUJ SWOJĄ WIEDZĘ</div><h1>POLSKA <em>QUIZ</em></h1><p>Odpowiadaj na pytania, zdobywaj punkty i sprawdź, kto zna Polskę najlepiej.</p>
   <div class="hero-actions"><button class="primary-btn" onclick="openSetup('solo')">GRAJ SOLO <b>→</b></button><button class="secondary-btn" onclick="openSetup('multi')">DWA GRACZE <span>••</span></button><button class="secondary-btn online-launch" onclick="openSetup('online')">GRA ONLINE <span>◎</span></button></div>
  </div>
  <div class="hero-panel"><div class="shield"><div class="shield-inner">ORZEŁ<br><span>POLSKI QUIZ</span></div></div><div class="score-card"><span>Łącznie pytań</span><strong>${questions.length}</strong></div></div>
 </section>
 <section class="info-row"><article><span class="info-icon">◎</span><div><b>Szybkie rundy</b><small>20 sekund na odpowiedź</small></div></article><article><span class="info-icon">＋</span><div><b>28 pytań</b><small>Historia, kultura i geografia</small></div></article><article><span class="info-icon">⚑</span><div><b>Grają razem</b><small>Tryb dla dwóch graczy</small></div></article></section>`;
}

function openSetup(mode){clearInterval(state.timer);state.mode=mode;state.screen='setup';app()}
function setupView(){
  if(state.mode==='online'){
   if(state.room)return `<section class="setup"><button class="back" onclick="goHome()">← WRÓĆ</button><div class="setup-card online-card"><span class="eyebrow"><span></span>POKÓJ ONLINE</span><h1>Kod pokoju</h1><div class="room-code">${state.room}</div><p class="online-status">${state.onlineStatus}</p><div class="room-players">${state.players.map((p,i)=>`<div><span>${i===0?'HOST':'2. GRACZ'}</span><b>${p}</b></div>`).join('')}</div>${state.onlineHost?`<button id="onlineStart" class="primary-btn wide" onclick="onlineStart()" disabled>ZACZNIJ QUIZ <b>→</b></button>`:''}</div></section>`;
   return `<section class="setup"><button class="back" onclick="goHome()">← WRÓĆ</button><div class="setup-card online-card"><span class="eyebrow"><span></span>GRA NA DWÓCH TELEFONACH</span><h1>Wprowadź się do pokoju</h1><label>Twój nick<input id="onlineName" value="Ty" maxlength="16"></label><div class="difficulty"><span>Poziom</span><div><button class="diff active" data-level="20" onclick="setDiff(this,20)">Standardowy</button><button class="diff" data-level="12" onclick="setDiff(this,12)">Szybki</button></div></div><button class="primary-btn wide" onclick="onlineCreate()">UTWÓRZ POKÓJ <b>→</b></button><div class="join-divider"><span>lub dołącz</span></div><label>Kod pokoju<input id="roomCode" inputmode="numeric" maxlength="6" placeholder="6 cyfr"></label><button class="secondary-btn wide" onclick="onlineJoin()">DOŁĄCZ <span>→</span></button><p id="onlineError" class="online-error"></p></div></section>`;
  }
  return `<section class="setup"><button class="back" onclick="goHome()">← WRÓĆ</button><div class="setup-card"><span class="eyebrow"><span></span>${state.mode==='solo'?'TRYB SOLO':'TRYB JEDNA URZĄDZENIE'}</span><h1>${state.mode==='solo'?'Wpisz swoje dane':'Podaj imiona graczy'}</h1>
   <label>Twój nick<input id="name1" value="Ty" maxlength="16"></label>
   ${state.mode==='multi'?`<label>Drugi gracz<input id="name2" value="Gracz 2" maxlength="16"></label>`:''}
   <div class="difficulty"><span>Poziom</span><div><button class="diff active" data-level="20" onclick="setDiff(this,20)">Standardowy</button><button class="diff" data-level="12" onclick="setDiff(this,12)">Szybki</button></div></div>
   <button class="primary-btn wide" onclick="startGame()">ZACZNIJ QUIZ <b>→</b></button>
  </div></section>`;
}

let timeLimit=20;
function setDiff(btn,sec){document.querySelectorAll('.diff').forEach(x=>x.classList.remove('active'));btn.classList.add('active');timeLimit=sec}

function onlineSocketOpen(onOpen){
  if(state.onlineSocket && state.onlineSocket.readyState===WebSocket.OPEN){onOpen();return}
  const protocol=location.protocol==='https:'?'wss':'ws';
  const socket=new WebSocket(`${protocol}://${location.host}`);
  state.onlineSocket=socket;
  socket.onopen=onOpen;
  socket.onmessage=e=>handleOnlineMessage(JSON.parse(e.data));
  socket.onerror=()=>{const el=document.getElementById('onlineError');if(el)el.textContent='Nie udało się połączyć z serwerem.'};
}

function onlineCreate(){
  const name=document.getElementById('onlineName')?.value.trim()||'Ty';
  state.onlineHost=true;state.players=[name];
  onlineSocketOpen(()=>state.onlineSocket.send(JSON.stringify({type:'create',name,level:timeLimit})));
}

function onlineJoin(){
  const name=document.getElementById('onlineName')?.value.trim()||'Ty';
  const code=document.getElementById('roomCode')?.value.trim();
  if(!/^\d{6}$/.test(code||'')){const el=document.getElementById('onlineError');if(el)el.textContent='Wpisz dokładnie sześciocyfrowy kod.';return}
  state.onlineHost=false;state.players=[name];
  onlineSocketOpen(()=>state.onlineSocket.send(JSON.stringify({type:'join',name,code})));
}

function handleOnlineMessage(msg){
  if(msg.type==='error'){const el=document.getElementById('onlineError');if(el)el.textContent=msg.message;return}
  if(msg.state){
    const s=msg.state;state.room=s.code;state.players=s.players.map(p=>p.name);state.score=s.scores||[0,0];state.current=s.current||0;state.index=s.index||0;state.seconds=s.seconds||timeLimit;state.selected=s.selected;
    if(s.phase==='playing'||s.phase==='finished'){
      state.mode='online';
    }
  }
  if(msg.type==='roomCreated'||msg.type==='roomUpdated'){
    state.onlineStatus=state.players.length===2?'Obaj gracze są gotowi.':'Czeka na drugiego gracza…';
    app();
    const btn=document.getElementById('onlineStart');if(btn)btn.disabled=state.players.length!==2;
  }
  if(msg.type==='gameStarted'||msg.type==='question'||msg.type==='tick'||msg.type==='answer'||msg.type==='finished'){
    state.screen='game';state.mode='online';app();
    if(msg.type==='gameStarted'||msg.type==='question'||msg.type==='tick'||msg.type==='answer')showOnlineQuestion(msg);
    if(msg.type==='finished')showOnlineFinish();
  }
  if(msg.type==='peerDisconnected'){
    state.onlineStatus=msg.message||'Drugi gracz się rozłączył.';app();
  }
}

function onlineStart(){
  const selected=[...questions].sort(()=>Math.random()-0.5).slice(0,20);
  state.shuffled=selected;
  state.onlineSocket.send(JSON.stringify({type:'start',level:timeLimit,indices:selected.map(q=>questions.indexOf(q)),answers:selected.map(q=>q.a)}));
}

function showOnlineQuestion(msg){
  clearInterval(state.timer);
  const q=state.shuffled[state.index];
  if(!q){const indices=[...questions].sort(()=>Math.random()-0.5).slice(0,20);state.shuffled=indices;return showOnlineQuestion(msg)}
  document.getElementById('gameStage').innerHTML=`<div class="game-top"><div><span>PYTANIE ${state.index+1} Z ${state.shuffled.length}</span><div class="progress"><i style="width:${(state.index/state.shuffled.length)*100}%"></i></div></div><div class="timer ${state.seconds<=5?'urgent':''}"><span>${state.seconds}</span><small>SEC</small></div></div><div class="players">${state.players.map((p,i)=>`<div class="player ${i===state.current?'active':''}"><b>${p}</b><strong>${state.score[i]}</strong><small>pkt</small></div>`).join('')}</div><div class="question-card"><span class="category">${q.k}</span>${q.img?`<div class="question-image"><img src="images/${q.img}.svg" alt="Ilustracja: ${q.k}" onerror="this.closest('.question-image').remove()"></div>`:''}<h2>${q.q}</h2><div class="answers">${q.o.map((o,i)=>`<button class="answer" onclick="pickOnlineAnswer(${i})"><span>${String.fromCharCode(65+i)}</span>${o}</button>`).join('')}</div></div>`;
  if(state.selected!==null)renderOnlineAnswer(q,msg?.i);
}

function pickOnlineAnswer(i){
  if(state.selected!==null)return;
  state.onlineSocket.send(JSON.stringify({type:'answer',i}));
}

function renderOnlineAnswer(q,i){
  const buttons=document.querySelectorAll('.answer');buttons.forEach((b,n)=>{b.disabled=true;if(n===q.a)b.classList.add('correct');if(n===i&&i!==q.a)b.classList.add('wrong')});
  document.querySelector('.players').innerHTML=state.players.map((p,n)=>`<div class="player ${n===state.current?'active':''}"><b>${p}</b><strong>${state.score[n]}</strong><small>pkt</small></div>`).join('');
  const isCorrect=i===q.a;
  document.querySelector('.question-card').insertAdjacentHTML('beforeend',`<div class="feedback ${isCorrect?'good':'bad'}"><b>${i===-1?'CZAS MINĄŁ':isCorrect?'BRAWO!':'NIE tym razem'}</b><span>${q.c}</span><button onclick="nextOnlineQuestion()">DALEJ →</button></div>`);
}

function nextOnlineQuestion(){state.onlineSocket.send(JSON.stringify({type:'next'}))}

function showOnlineFinish(){
  clearInterval(state.timer);const max=Math.max(...state.score);const winners=state.players.map((p,i)=>state.score[i]===max?p:null).filter(Boolean);
  document.getElementById('gameStage').innerHTML=`<div class="finish"><div class="finish-crown">♛</div><span class="eyebrow"><span></span>QUIZ UKOŃCZONY</span><h1>${winners.length>1?'REMIS!':`${winners[0]} WYGRYWA!`}</h1><p>To była zacięta rozgrywka online.</p><div class="final-scores">${state.players.map((p,i)=>`<div><span>${p}</span><strong>${state.score[i]}</strong><small>PUNKTÓW</small></div>`).join('')}</div><div class="finish-actions"><button class="secondary-btn" onclick="goHome()">MENU</button></div></div>`;
}

function startGame(){
 const n1=document.getElementById('name1')?.value.trim()||'Ty';
 const n2=document.getElementById('name2')?.value.trim()||'Gracz 2';
 state.players=state.mode==='multi'?[n1,n2]:[n1]; state.shuffled=[...questions].sort(()=>Math.random()-0.5).slice(0,Math.min(20,questions.length));state.score=state.players.map(()=>0);state.current=0;state.index=0;state.answers=0;state.seconds=timeLimit;state.selected=null;state.screen='game';
 app();showQuestion();
}

function gameView(){return `<section class="game-area"><div id="gameStage"></div></section>`}

function showQuestion(){
 clearInterval(state.timer);if(state.index>=state.shuffled.length)return finish();
 const q=state.shuffled[state.index];state.seconds=timeLimit;state.selected=null;
 document.getElementById('gameStage').innerHTML=`<div class="game-top"><div><span>PYTANIE ${state.index+1} Z ${state.shuffled.length}</span><div class="progress"><i style="width:${((state.index)/state.shuffled.length)*100}%"></i></div></div><div class="timer ${state.seconds<=5?'urgent':''}"><span>${state.seconds}</span><small>SEC</small></div></div>
 <div class="players">${state.players.map((p,i)=>`<div class="player ${i===state.current?'active':''}"><b>${p}</b><strong>${state.score[i]}</strong><small>pkt</small></div>`).join('')}</div>
 <div class="question-card"><span class="category">${q.k}</span>${q.img?`<div class="question-image"><img src="images/${q.img}.svg" alt="Ilustracja: ${q.k}" onerror="this.closest('.question-image').remove()"></div>`:''}<h2>${q.q}</h2><div class="answers">${q.o.map((o,i)=>`<button class="answer" onclick="pickAnswer(${i})"><span>${String.fromCharCode(65+i)}</span>${o}</button>`).join('')}</div></div>`;
 state.timer=setInterval(()=>{state.seconds--;const el=document.querySelector('.timer');if(el){el.innerHTML=`<span>${Math.max(0,state.seconds)}</span><small>SEC</small>`;el.classList.toggle('urgent',state.seconds<=5)}if(state.seconds<=0){pickAnswer(-1)}},1000);
}

function pickAnswer(i){if(state.selected!==null)return;state.selected=i;clearInterval(state.timer);
 const q=state.shuffled[state.index];const buttons=document.querySelectorAll('.answer');buttons.forEach((b,n)=>{b.disabled=true;if(n===q.a)b.classList.add('correct');if(n===i&&i!==q.a)b.classList.add('wrong')});
 const isCorrect=i===q.a;if(isCorrect){const points=100+state.seconds*5;state.score[state.current]+=points}
 document.querySelector('.players').innerHTML=state.players.map((p,n)=>`<div class="player ${n===state.current?'active':''}"><b>${p}</b><strong>${state.score[n]}</strong><small>pkt</small></div>`).join('');
 document.querySelector('.question-card').insertAdjacentHTML('beforeend',`<div class="feedback ${isCorrect?'good':'bad'}"><b>${isCorrect?'BRAWO!':'NIE Tym razem'}</b><span>${q.c}</span><button onclick="nextQuestion()">DALEJ →</button></div>`);
}

function nextQuestion(){state.answers++;state.index++;if(state.mode==='multi')state.current=(state.current+1)%state.players.length;showQuestion()}

function finish(){clearInterval(state.timer);const max=Math.max(...state.score);const winners=state.players.map((p,i)=>state.score[i]===max?p:null).filter(Boolean);document.getElementById('gameStage').innerHTML=`<div class="finish"><div class="finish-crown">♛</div><span class="eyebrow"><span></span>QUIZ UKOŃCZONY</span><h1>${winners.length>1?`REMIS!`:`${winners[0]} WYGRYWA!`}</h1><p>${state.mode==='multi'?'To była zacięta rozgrywka.':'Sprawdziłeś swoją wiedzę o Polsce.'}</p><div class="final-scores">${state.players.map((p,i)=>`<div><span>${p}</span><strong>${state.score[i]}</strong><small>PUNKTÓW</small></div>`).join('')}</div><div class="finish-actions"><button class="primary-btn" onclick="startGame()">GRAJ PONOWNIE <b>↻</b></button><button class="secondary-btn" onclick="goHome()">MENU</button></div></div>`}

function goHome(){clearInterval(state.timer);state.screen='home';app()}
function toggleSound(){state.muted=!state.muted;app()}
app();