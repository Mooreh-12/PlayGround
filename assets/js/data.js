/* Dane gry: regiony, zakłady, kadry, dekrety, pięciolatki, wydarzenia, osiągnięcia. */
(function () {
  'use strict';
  const AK = (window.AK = window.AK || {});

  const REGIONS = [
    { id: 'mazowsze', name: 'Mazowsze', capital: 'Warszawa', color: '#a51d24', mapX: 61, mapY: 42, sceneX: 31, sceneY: 51,
      desc: 'Serce planu i stolica ziemniaka. Tu zaczyna się każda kadencja.', unlock: null },
    { id: 'wielkopolska', name: 'Wielkopolska', capital: 'Poznań', color: '#c98a22', mapX: 32, mapY: 48, sceneX: 48, sceneY: 47,
      desc: 'Mleko, rogale i plan wykonany na 105%.', unlock: { building: 'spoldzielnia', count: 10, text: '10 Spółdzielni Rolnych' } },
    { id: 'slask', name: 'Śląsk', capital: 'Katowice', color: '#46524c', mapX: 43, mapY: 69, sceneX: 62, sceneY: 38,
      desc: 'Węgiel, stal i mały fiat dla każdego towarzysza.', unlock: { building: 'rogalik', count: 10, text: '10 Wytwórni Rogali' } },
    { id: 'pomorze', name: 'Pomorze', capital: 'Gdańsk', color: '#2f6f88', mapX: 37, mapY: 18, sceneX: 13, sceneY: 48,
      desc: 'Stocznia, śledzie i wiatr od Bałtyku.', unlock: { building: 'maluch', count: 5, text: '5 Fabryk Malucha' } },
    { id: 'malopolska', name: 'Małopolska', capital: 'Kraków', color: '#7a4b2a', mapX: 62, mapY: 77, sceneX: 83, sceneY: 42,
      desc: 'Szklane cudeńka, góralski ser i smoczy optymizm.', unlock: { building: 'sledzik', count: 10, text: '10 Portów Rybackich' } },
    { id: 'orbita', name: 'Orbita', capital: 'Kosmodrom „Bieszczady”', color: '#3b3a6b', mapX: 86, mapY: 10, sceneX: 85, sceneY: 23,
      desc: 'Ostatni etap planu: ziemniak na orbicie!', unlock: { building: 'oscypki', count: 10, text: '10 Wytwórni Oscypków' } }
  ];

  const BUILDINGS = [
    { id: 'spoldzielnia', region: 'mazowsze', name: 'Spółdzielnia Rolna', short: 'Spółdzielnia', baseCost: 15, growth: 1.13, baseCps: 1, icon: 'field',
      desc: 'Ziemniaki prosto z pola. Każdy towarzysz dostaje równe dwa kartofle.' },
    { id: 'cukrownia', region: 'mazowsze', name: 'Cukrownia «Słodka Piątka»', short: 'Cukrownia', baseCost: 140, growth: 1.14, baseCps: 8, icon: 'sugar',
      desc: 'Kryształy szczęścia z buraków i ziemniaków. Plan przewiduje słodkość.' },
    { id: 'mleczarnia', region: 'wielkopolska', name: 'Mleczarnia «Krowia Radość»', short: 'Mleczarnia', baseCost: 1400, growth: 1.14, baseCps: 55, icon: 'milk',
      desc: 'Mleko, masło i śmietana prosto od szczęśliwych krów z państwowej obory.' },
    { id: 'rogalik', region: 'wielkopolska', name: 'Wytwórnia Rogali «Rogalik»', short: 'Wytwórnia Rogali', baseCost: 12000, growth: 1.14, baseCps: 400, icon: 'croissant',
      desc: 'Rogale marcińskie w wersji planowej: zawsze świeże, zawsze na czas.' },
    { id: 'kopalnia', region: 'slask', name: 'Kopalnia Węgla «Barbara»', short: 'Kopalnia', baseCost: 110000, growth: 1.15, baseCps: 3000, icon: 'mine',
      desc: 'Czarny skarb Śląska. Brygada schodzi na dół, a sława idzie w górę.' },
    { id: 'huta', region: 'slask', name: 'Huta «Stalowy Zryw»', short: 'Huta', baseCost: 800000, growth: 1.15, baseCps: 21000, icon: 'steel',
      desc: 'Stal hartowana w ogniu pięciolatek. Z niej zrobimy traktory i pomniki.' },
    { id: 'maluch', region: 'slask', name: 'Fabryka Malucha', short: 'Fabryka Malucha', baseCost: 6000000, growth: 1.15, baseCps: 150000, icon: 'car',
      desc: 'Mały samochód dla wielkiego narodu. Kolor: tylko biały lub czerwony.' },
    { id: 'stocznia', region: 'pomorze', name: 'Stocznia «Błyskawica»', short: 'Stocznia', baseCost: 45000000, growth: 1.16, baseCps: 1100000, icon: 'ship',
      desc: 'Statki, dźwigi i duma Pomorza. Każdy kadłub ochrzczony oranżadą.' },
    { id: 'sledzik', region: 'pomorze', name: 'Port Rybacki «Śledzik»', short: 'Port Rybacki', baseCost: 350000000, growth: 1.16, baseCps: 7800000, icon: 'fish',
      desc: 'Śledzie płyną prosto do sklepów. Czasem nawet z papierem do pakowania.' },
    { id: 'krakus', region: 'malopolska', name: 'Huta Szkła «Krakus»', short: 'Huta Szkła', baseCost: 2700000000, growth: 1.16, baseCps: 55000000, icon: 'glass',
      desc: 'Szklane pamiątki, kufle i bombki. Uwaga: kruche jak obietnice przedwyborcze.' },
    { id: 'oscypki', region: 'malopolska', name: 'Wytwórnia Oscypków «Kolejka»', short: 'Wytwórnia Oscypków', baseCost: 20000000000, growth: 1.17, baseCps: 400000000, icon: 'cheese',
      desc: 'Góralski przysmak z certyfikatem planu. Zapach niesie się aż pod Tatry.' },
    { id: 'satelita', region: 'orbita', name: 'Satelita «Ziemniak-1»', short: 'Satelita', baseCost: 160000000000, growth: 1.17, baseCps: 2900000000, icon: 'satellite',
      desc: 'Pierwszy polski ziemniak na orbicie. Nadaje wiadomość: «Plan wykonany».' },
    { id: 'stacja', region: 'orbita', name: 'Stacja «Orbita Ludowa»', short: 'Stacja Orbitalna', baseCost: 1300000000000, growth: 1.17, baseCps: 21000000000, icon: 'station',
      desc: 'Międzynarodowa stacja badawcza. Główny przedmiot badań: idealny ziemniak.' }
  ];

  const COMRADES = [
    { id: 'zdzislaw', name: 'Tow. Zdzisław', role: 'Brygadzista', region: 'mazowsze', bonus: 0.6,
      quote: 'Ziemniak nie wybacza. Trzeba go kochać i podlewać.' },
    { id: 'halina', name: 'Tow. Halina', role: 'Mleczarka', region: 'wielkopolska', bonus: 0.7,
      quote: 'Rogal bez mleka to jak plan bez pieczątki.' },
    { id: 'erwin', name: 'Tow. Erwin', role: 'Górnik', region: 'slask', bonus: 0.8,
      quote: 'Na dole ciemno, ale za to stal błyszczy.' },
    { id: 'kazimierz', name: 'Tow. Kazimierz', role: 'Stoczniowiec', region: 'pomorze', bonus: 0.9,
      quote: 'Statek musi mieć kadłub, a załoga — śledzie.' },
    { id: 'irena', name: 'Tow. Irena', role: 'Krakowianka', region: 'malopolska', bonus: 1.0,
      quote: 'Smok wawelski też kiedyś jadł oscypki.' },
    { id: 'lajka', name: 'Tow. Łajka', role: 'Kosmonautka', region: 'orbita', bonus: 1.2,
      quote: 'Szczekam na orbicie. Plan wykonany.' }
  ];

  const GLOBAL_UPGRADES = [
    { id: 'plakat', name: 'Plakat «Ziemniak Twoim Przyjacielem»', desc: 'Siła kliknięcia rośnie dwukrotnie. Każdy klik to podwójna motywacja.', cost: 2, icon: 'potato', effect: 'Kliknięcie ×2' },
    { id: 'glosniki', name: 'Głośniki uliczne', desc: 'Czyn społeczny trwa 45 s zamiast 30 s i ładuje się o 25% szybciej.', cost: 3, icon: 'megaphone', effect: 'Czyn: 45 s' },
    { id: 'planowanie', name: 'Centralne planowanie', desc: 'Cała produkcja w państwie rośnie o 25%. Nikt nie wie jak, ale działa.', cost: 4, icon: 'chart', effect: 'Produkcja +25%' },
    { id: 'szlaki', name: 'Szlaki dostawcze', desc: 'Zrywy regionów dają +50% ziemniaków i pojawiają się o 25% szybciej.', cost: 5, icon: 'truck', effect: 'Zrywy +50%' }
  ];

  const CONSTITUTION = [
    { id: 'ziemniak', name: 'Artykuł 1: Ziemniak', desc: '+20% produkcji za każdy poziom.', max: 10, baseCost: 1, costStep: 1, icon: 'potato' },
    { id: 'mlot', name: 'Artykuł 2: Młot', desc: '+50% siły kliknięcia za każdy poziom.', max: 10, baseCost: 1, costStep: 1, icon: 'hammer' },
    { id: 'brygada', name: 'Artykuł 3: Brygada', desc: 'Nowa kadencja zaczyna się z 3 Spółdzielniami Rolnymi za każdy poziom.', max: 5, baseCost: 2, costStep: 2, icon: 'people' },
    { id: 'samozbior', name: 'Artykuł 4: Samozbiór', desc: 'Zrywy zbierają się same po 6 s: 50% / 75% / 100% wartości.', max: 3, baseCost: 3, costStep: 2, icon: 'basket' }
  ];

  const PLAN_CHAPTERS = {
    1: 'Pięciolatka I · Rozruch',
    2: 'Pięciolatka II · Industrializacja',
    3: 'Pięciolatka III · Stal i węgiel',
    4: 'Pięciolatka IV · Bałtyk i gwiazdy',
    5: 'Pięciolatka V · Od Bałtyku do Tatr'
  };

  const PLANS = [
    { ch: 1, title: 'Pierwszy ziemniak', icon: 'potato', story: 'Towarzyszu! Partia powierza Ci ziemniaka, pole i wielką odpowiedzialność. Zaczynamy od podstaw.', goal: { type: 'clicks', target: 15, text: 'Kliknij ziemniaka 15 razy' }, reward: { talons: 1, potatoes: 15 } },
    { ch: 1, title: 'Spółdzielnia na start', icon: 'field', story: 'Czas pokazać, że potrafisz gospodarować. Jedna spółdzielnia to jeszcze nie plan, ale już dobry początek.', goal: { type: 'building', id: 'spoldzielnia', target: 1, text: 'Zbuduj Spółdzielnię Rolną' }, reward: { talons: 1, potatoes: 40 } },
    { ch: 1, title: 'Mała nadwyżka', icon: 'field', story: 'Pięć spółdzielni? Partia kiwa głową z uznaniem. Sąsiedzi zza miedzy już pytają, skąd masz takie ziemniaki.', goal: { type: 'building', id: 'spoldzielnia', target: 5, text: 'Zbuduj 5 Spółdzielni Rolnych' }, reward: { talons: 1, potatoes: 120 } },
    { ch: 1, title: 'Kadry decydują', icon: 'people', story: 'Sam nie udźwigniesz całego planu. Towarzysz Zdzisław zna się na ziemniakach lepiej niż na żartach.', goal: { type: 'assigned', target: 1, text: 'Przydziel tow. Zdzisława do zakładu (zakładka Kadry)' }, reward: { talons: 1 } },
    { ch: 1, title: 'Słodki plan', icon: 'sugar', story: 'Ziemniak ziemniakiem, ale naród domaga się czegoś słodkiego. Cukrownia «Słodka Piątka» rusza z produkcją!', goal: { type: 'building', id: 'cukrownia', target: 1, text: 'Zbuduj Cukrownię «Słodka Piątka»' }, reward: { talons: 1, potatoes: 250 } },
    { ch: 1, title: 'Pierwszy zryw', icon: 'zryw', story: 'Złota bańka nad regionem to znak, że plan się kręci. Kliknij ją, zanim zniknie!', goal: { type: 'bubbles', target: 1, text: 'Odbierz zryw regionu (złota bańka na scenie)' }, reward: { talons: 2 } },
    { ch: 2, title: 'Plan na pięć', icon: 'scroll', story: 'Mądry plan to zmodernizowany plan. Kup pierwsze ulepszenie zakładu w zakładce Dekrety.', goal: { type: 'upgrades', target: 1, text: 'Kup pierwszą modernizację zakładu' }, reward: { talons: 1 } },
    { ch: 2, title: 'Wielki skok', icon: 'field', story: 'Dziesięć spółdzielni otwiera drogę na zachód. Wielkopolska czeka na rewolucję rolną.', goal: { type: 'building', id: 'spoldzielnia', target: 10, text: 'Zbuduj 10 Spółdzielni Rolnych' }, reward: { talons: 2 } },
    { ch: 2, title: 'Mleczna droga', icon: 'milk', story: 'Wielkopolska słynie z mleka i porządku. Postaw Mleczarnię «Krowia Radość», a krowy dostaną plan na rok.', goal: { type: 'building', id: 'mleczarnia', target: 1, text: 'Zbuduj Mleczarnię «Krowia Radość»' }, reward: { talons: 2 } },
    { ch: 2, title: 'Rogalikowe szaleństwo', icon: 'croissant', story: 'Dziesięć wytwórni rogali to poważna sprawa. Rogalik musi być świeży, tłusty i zgodny z planem.', goal: { type: 'building', id: 'rogalik', target: 10, text: 'Zbuduj 10 Wytwórni Rogali «Rogalik»' }, reward: { talons: 3 } },
    { ch: 2, title: 'Zebranie zakładowe', icon: 'phone', story: 'Telefon z komitetu dzwoni. Wysłuchaj, zdecyduj i weź odpowiedzialność za skutki.', goal: { type: 'events', target: 1, text: 'Rozwiąż jedno wydarzenie (telefon z komitetu)' }, reward: { talons: 2 } },
    { ch: 2, title: 'Czyn społeczny', icon: 'hammer', story: 'Jeden wspólny wysiłek wart jest stu plakatów. Użyj Czynu społecznego, gdy tylko będzie gotowy.', goal: { type: 'boosts', target: 1, text: 'Użyj Czynu społecznego' }, reward: { talons: 2, potatoes: 1000 } },
    { ch: 3, title: 'Śląsk rusza', icon: 'mine', story: 'Czas zjechać pod ziemię. Kopalnia «Barbara» da węgiel, a węgiel da wszystko inne.', goal: { type: 'building', id: 'kopalnia', target: 1, text: 'Zbuduj Kopalnię Węgla «Barbara»' }, reward: { talons: 2 } },
    { ch: 3, title: 'Stalowy kręgosłup', icon: 'steel', story: 'Huta «Stalowy Zryw» wypluje stal na traktory, statki i pomniki. Partia jest zachwycona.', goal: { type: 'building', id: 'huta', target: 1, text: 'Zbuduj Hutę «Stalowy Zryw»' }, reward: { talons: 2 } },
    { ch: 3, title: 'Sto tysięcy ziemniaków', icon: 'potato', story: 'Okrągła liczba cieszy oko. Sto tysięcy ziemniaków to już nie epizod, to gospodarka.', goal: { type: 'allTime', target: 100000, text: 'Zbierz łącznie 100 000 ziemniaków' }, reward: { talons: 2 } },
    { ch: 3, title: 'Modernizujemy!', icon: 'scroll', story: 'Pięć modernizacji to dowód, że postęp nie zatrzymał się na szczęśliwej piątce.', goal: { type: 'upgrades', target: 5, text: 'Kup 5 modernizacji zakładów' }, reward: { talons: 3 } },
    { ch: 3, title: 'Mały wielki samochód', icon: 'car', story: 'Fabryka Malucha w Tychach może uszyć samochód dla każdego obywatela. Kolor do wyboru: biały.', goal: { type: 'building', id: 'maluch', target: 1, text: 'Zbuduj Fabrykę Malucha' }, reward: { talons: 3 } },
    { ch: 3, title: 'Sztandar Mazowsza', icon: 'banner', story: 'Wszystkie zakłady Mazowsza na poziomie 10? To godne sztandaru. I premii dla regionu.', goal: { type: 'banner', id: 'mazowsze', text: 'Zdobądź Sztandar Mazowsza (wszystkie zakłady regionu na poziomie 10)' }, reward: { talons: 3 } },
    { ch: 3, title: 'Bałtyk czeka', icon: 'ship', story: 'Czas dotknąć morza. Stocznia «Błyskawica» zbuduje kadłub, a duma Pomorza poniesie go po falach.', goal: { type: 'building', id: 'stocznia', target: 1, text: 'Zbuduj Stocznię «Błyskawica»' }, reward: { talons: 3 } },
    { ch: 4, title: 'Pięć milionów', icon: 'potato', story: 'Pięć milionów ziemniaków. Gdyby ustawić je w rzędzie, kolejka do sklepu miałaby sens.', goal: { type: 'allTime', target: 5000000, text: 'Zbierz łącznie 5 000 000 ziemniaków' }, reward: { talons: 3 } },
    { ch: 4, title: 'Śledzik w porcie', icon: 'fish', story: 'Port Rybacki «Śledzik» dostarczy śledzie prosto z Bałtyku. Zapach potęgi sięga Krakowa.', goal: { type: 'building', id: 'sledzik', target: 1, text: 'Zbuduj Port Rybacki «Śledzik»' }, reward: { talons: 3 } },
    { ch: 4, title: 'Kadry na medal', icon: 'people', story: 'Cztery przydzielone osoby to już nie kadry, to ekipa. Pamiętaj: każdy z nich ma swoją specjalność.', goal: { type: 'assigned', target: 4, text: 'Przydziel 4 towarzyszy do zakładów' }, reward: { talons: 4 } },
    { ch: 4, title: 'Miliardowy plan', icon: 'potato', story: 'Miliard ziemniaków! Nawet plan liczy się w miliardach, choć w gazetach napiszą, że to dopiero początek.', goal: { type: 'allTime', target: 1000000000, text: 'Zbierz łącznie 1 000 000 000 ziemniaków' }, reward: { talons: 5 } },
    { ch: 4, title: 'Nowa kadencja', icon: 'mandat', story: 'Czas na świeży oddech. Nowa kadencja wyzeruje większość dorobku, ale mandaty i poprawki do konstytucji zostaną z Tobą na zawsze.', goal: { type: 'terms', target: 2, text: 'Rozpocznij nową kadencję (karta „Nowa kadencja”)' }, reward: { talons: 5 } },
    { ch: 4, title: 'Krakowski szkieł', icon: 'glass', story: 'Huta Szkła «Krakus» wyprodukuje kufle, bombki i szklane smoki. Uwaga, kruche!', goal: { type: 'building', id: 'krakus', target: 1, text: 'Zbuduj Hutę Szkła «Krakus»' }, reward: { talons: 4 } },
    { ch: 4, title: 'Góralski przysmak', icon: 'cheese', story: 'Wytwórnia Oscypków «Kolejka» pachnie na całą Małopolskę. Podobno smok wawelski też stanął w kolejce.', goal: { type: 'building', id: 'oscypki', target: 1, text: 'Zbuduj Wytwórnię Oscypków «Kolejka»' }, reward: { talons: 4 } },
    { ch: 5, title: 'Sztandar Śląska', icon: 'banner', story: 'Węgiel, stal i mały fiat na poziomie 10. Śląsk podnosi sztandar wysoko — oczywiście zgodnie z planem.', goal: { type: 'banner', id: 'slask', text: 'Zdobądź Sztandar Śląska (wszystkie zakłady regionu na poziomie 10)' }, reward: { talons: 5 } },
    { ch: 5, title: 'Ku gwiazdom', icon: 'rocket', story: 'Dziesięć wytwórni oscypków otwiera ostatni region: Orbitę. Polska Ludowa sięga gwiazd!', goal: { type: 'region', id: 'orbita', text: 'Odblokuj region Orbita' }, reward: { talons: 6 } },
    { ch: 5, title: 'Ziemniak-1', icon: 'satellite', story: 'Satelita «Ziemniak-1» nadaje z orbity. Pierwsze zdanie: «Ziemniaki rosną. Plan wykonany».', goal: { type: 'building', id: 'satelita', target: 1, text: 'Zbuduj Satelitę «Ziemniak-1»' }, reward: { talons: 6 } },
    { ch: 5, title: 'Orbita Ludowa', icon: 'station', story: 'Międzynarodowa Stacja «Orbita Ludowa» gotowa. Główny projekt badawczy: idealny ziemniak.', goal: { type: 'building', id: 'stacja', target: 1, text: 'Zbuduj Stację «Orbita Ludowa»' }, reward: { talons: 8 } },
    { ch: 5, title: 'Ostatni zryw', icon: 'zryw', story: 'Czterdzieści zrywów regionów to piękny wynik. Ktoś tu naprawdę nie boi się złotych baniek.', goal: { type: 'bubbles', target: 40, text: 'Odbierz łącznie 40 zrywów regionów' }, reward: { talons: 8 } },
    { ch: 5, title: 'Plan wieczny', icon: 'star', story: 'Plan wieczny nie ma końca, tylko kolejne pięciolatki. Zbierz 100 miliardów ziemniaków i patrz w przyszłość.', goal: { type: 'allTime', target: 100000000000, text: 'Zbierz łącznie 100 000 000 000 ziemniaków' }, reward: { talons: 10 } }
  ];

  const ACHIEVEMENTS = [
    { id: 'first100', name: 'Pierwsza setka', desc: 'Zbierz łącznie 100 ziemniaków', icon: 'potato', metric: 'allTime', target: 100, talons: 1 },
    { id: 'million', name: 'Milioner planowy', desc: 'Zbierz łącznie 1 000 000 ziemniaków', icon: 'coin', metric: 'allTime', target: 1000000, talons: 2 },
    { id: 'billion', name: 'Miliarder ludowy', desc: 'Zbierz łącznie 1 000 000 000 ziemniaków', icon: 'coin', metric: 'allTime', target: 1000000000, talons: 3 },
    { id: 'clicks100', name: 'Klikacz zakładowy', desc: 'Kliknij ziemniaka 100 razy', icon: 'hammer', metric: 'clicks', target: 100, talons: 1 },
    { id: 'clicks1000', name: 'Palce ze stali', desc: 'Kliknij ziemniaka 1000 razy', icon: 'hammer', metric: 'clicks', target: 1000, talons: 2 },
    { id: 'bubbles10', name: 'Łapacz zrywów', desc: 'Odbierz 10 zrywów regionów', icon: 'zryw', metric: 'bubbles', target: 10, talons: 2 },
    { id: 'bubbles50', name: 'Mistrz baniek', desc: 'Odbierz 50 zrywów regionów', icon: 'zryw', metric: 'bubbles', target: 50, talons: 3 },
    { id: 'assigned6', name: 'Kolektyw kompletny', desc: 'Przydziel wszystkich sześciu towarzyszy', icon: 'people', metric: 'assigned', target: 6, talons: 2 },
    { id: 'plans10', name: 'Pięciolatka na piątkę', desc: 'Wykonaj 10 zadań planu', icon: 'scroll', metric: 'plansClaimed', target: 10, talons: 2 },
    { id: 'events5', name: 'Człowiek od telefonu', desc: 'Rozwiąż 5 wydarzeń', icon: 'phone', metric: 'events', target: 5, talons: 2 },
    { id: 'regions6', name: 'Cała Polska w planie', desc: 'Odblokuj wszystkie sześć regionów', icon: 'map', metric: 'regions', target: 6, talons: 3 },
    { id: 'terms2', name: 'Nowa kadencja', desc: 'Rozpocznij drugą kadencję', icon: 'mandat', metric: 'terms', target: 2, talons: 3 }
  ];

  const TIPS = [
    'Klikaj rytmicznie, by podkręcić Zryw do ×2. Każdy ziemniak się liczy!',
    'Złote bańki nad regionami dają plon równy 15 sekundom produkcji regionu. Nie pozwól im zniknąć!',
    'Towarzysz przydzielony do zakładu daje mu premię do produkcji i sam odbiera zrywy w całym regionie.',
    'Kupuj modernizacje zakładów — zwracają się szybciej, niż rośnie kolejka po papier toaletowy.',
    'Sztandar regionu zdobywasz, gdy wszystkie jego zakłady osiągną poziom 10. Daje +10% produkcji i talony.',
    'Czyn społeczny daje natychmiastowy plon i potraja produkcję na 30 sekund. Używaj go przed większymi zakupami.',
    'Talony wydawaj na dekrety ogólne i brygady specjalne. Nie przepadają przy nowej kadencji.',
    'Nowa kadencja resetuje zakłady, ale zostawia talony, dekrety, osiągnięcia i postęp pięciolatek.',
    'Każdy mandat daje trwałe +10% produkcji, nawet jeśli wydasz go na poprawkę do konstytucji.',
    'Wydarzenia z komitetu mają zawsze dwie drogi. Wybierz tę, która bardziej pasuje do Twojego planu.',
    'Zakłady w regionie odblokowują się po zbudowaniu trzech poprzednich. Rozwijaj całą gałąź!',
    'Auto-przydział w zakładce Kadry ustawi wolnych towarzyszy w najlepszych dostępnych zakładach.'
  ];

  const EVENTS = [
    { id: 'kolejka', title: 'Kolejka po papier toaletowy', icon: 'queue', minRegion: 0,
      text: 'Podobno w mieście rzucili. Kolejka ma już dwieście metrów i własny komitet kolejkowy.',
      options: [
        { label: 'Wprowadź reglamentację', hint: '−10% ziemniaków, +2 Talony', apply: G => { G.spendPct(0.10); G.addTalons(2); return 'Reglamentacja wprowadzona. Kolejka wróciła do normy, czyli stoi dalej.'; } },
        { label: 'Załóż kolejkę zakładową', hint: 'Produkcja ×2 na 25 s', apply: G => { G.boost(2, 25); return 'Kolejka zakładowa ruszyła. Produkcja ×2 na 25 sekund!'; } }
      ] },
    { id: 'delegacja', title: 'Delegacja z zagranicy', icon: 'briefcase', minRegion: 0,
      text: 'Goście chcą zobaczyć polski cud gospodarczy. W magazynie cudów jest głównie ziemniak.',
      options: [
        { label: 'Poczęstuj delegację', hint: '−15% ziemniaków, +2 Talony, ×2 na 20 s', apply: G => { G.spendPct(0.15); G.addTalons(2); G.boost(2, 20); return 'Delegacja najadła się ziemniaków i obiecała napisać o nas w swojej gazecie.'; } },
        { label: 'Pokaż im slajdy', hint: 'Natychmiast +20 s produkcji, +1 Talon', apply: G => { G.gainSeconds(20); G.addTalons(1); return 'Slajdy zrobiły wrażenie. Goście uwierzyli, że ziemniaki rosną szybciej niż w rzeczywistości.'; } }
      ] },
    { id: 'awaria', title: 'Awaria w zakładzie', icon: 'wrench', minRegion: 1,
      text: 'Taśma stanęła. Brygadzista twierdzi, że to sabotaż, ale raczej skończył się smar.',
      options: [
        { label: 'Wezwij brygadę remontową', hint: '−15% ziemniaków, produkcja ×2,5 na 30 s', apply: G => { G.spendPct(0.15); G.boost(2.5, 30); return 'Brygada remontowa stanęła na wysokości zadania. Produkcja ×2,5 na 30 sekund!'; } },
        { label: 'Uderz w taśmę młotkiem', hint: '60%: ×3 na 30 s, 40%: −8% ziemniaków', apply: G => { if (G.roll(0.6)) { G.boost(3, 30); return 'Młotek zadziałał! Taśma ruszyła i bije rekordy: ×3 na 30 sekund.'; } G.spendPct(0.08); return 'Młotek nie pomógł, a taśma obraziła się na dobre. Strata 8% ziemniaków.'; } }
      ] },
    { id: 'festyn', title: 'Festyn zakładowy', icon: 'balloon', minRegion: 1,
      text: 'Komitet organizuje festyn. Oranżada jest, ziemniaki są, tylko planu brak.',
      options: [
        { label: 'Postaw oranżadę dla wszystkich', hint: '−10% ziemniaków, +3 Talony', apply: G => { G.spendPct(0.10); G.addTalons(3); return 'Oranżada była ciepła, ale szczęście genuine. Komitet wystawił trzy talony.'; } },
        { label: 'Przeciąganie liny', hint: 'Natychmiast +30 s produkcji, +1 Talon', apply: G => { G.gainSeconds(30); G.addTalons(1); return 'Drużyna produkcji wygrała przeciąganie liny z drużyną planowania. Wszyscy dostali ziemniaki.'; } }
      ] },
    { id: 'pgr', title: 'Sąsiedni PGR prosi o pomoc', icon: 'gift', minRegion: 1,
      text: 'Sąsiady mają dołek w planie. Chcą pożyczyć ziemniaki. Oddadzą… kiedyś.',
      options: [
        { label: 'Pożycz 12% zbioru', hint: '−12% ziemniaków, +2 Talony, ×2 na 30 s', apply: G => { G.spendPct(0.12); G.addTalons(2); G.boost(2, 30); return 'Sąsiedzi wdzięczni. W ramach rewanżu pożyczyli Ci swoją najlepszą taśmę: ×2 na 30 sekund.'; } },
        { label: 'Wyślij plakat motywacyjny', hint: 'Natychmiast +10 s produkcji, +1 Talon', apply: G => { G.gainSeconds(10); G.addTalons(1); return 'Plakat „Ziemniak Chicken” dodaje otuchy. Sąsiedzi przysłali w podzięce skrzynkę ziemniaków.'; } }
      ] },
    { id: 'inspekcja', title: 'Niespodziewana inspekcja', icon: 'clipboard', minRegion: 2,
      text: 'Inspektor pyta, gdzie podział się węgiel. Węgiel jest, ale w planie na przyszły rok.',
      options: [
        { label: 'Pokaż inspektorowi próbkę', hint: '−10% ziemniaków, +2 Talony', apply: G => { G.spendPct(0.10); G.addTalons(2); return 'Inspektor dostał próbkę, oficjalne podziękowanie i czystą kartę. Talony wpłynęły.'; } },
        { label: 'Zaproś go na obiad', hint: '×2 na 20 s, +1 Talon', apply: G => { G.boost(2, 20); G.addTalons(1); return 'Obiad w barze mlecznym trwał trzy godziny. Inspekcja w tym czasie zdążyła polubić plan.'; } }
      ] },
    { id: 'przodownik', title: 'List od przodownika pracy', icon: 'medal', minRegion: 2,
      text: 'Przodownik Bolesław bije rekordy. Chce, byś pobił jego rekord w zbieraniu ziemniaków.',
      options: [
        { label: 'Podejmij wyzwanie', hint: 'Natychmiast +45 s produkcji, +1 Talon', apply: G => { G.gainSeconds(45); G.addTalons(1); return 'Rekord pobity! Przodownik Bolesław gratuluje i prosi, byś nie robił tego zbyt często.'; } },
        { label: 'Przyznaj mu order', hint: '−8% ziemniaków, +2 Talony', apply: G => { G.spendPct(0.08); G.addTalons(2); return 'Order Złotego Ziemniaka kosztował trochę ziemniaków, ale przodownik jest zachwycony.'; } }
      ] },
    { id: 'statek', title: 'Statek pełen śledzi', icon: 'fish', minRegion: 3,
      text: 'Do portu wpłynął statek ze śledziami i jedną skrzynką mandarynek. Celnicy pytają, co wpisać do planu.',
      options: [
        { label: 'Wpisz śledzie do planu', hint: 'Produkcja ×2 na 35 s, +1 Talon', apply: G => { G.boost(2, 35); G.addTalons(1); return 'Śledzie wpisane do planu, mandarynki poufnie zjedzone. Produkcja ×2 na 35 sekund!'; } },
        { label: 'Zrób aferę o mandarynki', hint: '−10% ziemniaków, +3 Talony', apply: G => { G.spendPct(0.10); G.addTalons(3); return 'Afera o mandarynki trafiła na pierwsze strony gazet. Komitet dziękuje za temat zastępczy.'; } }
      ] },
    { id: 'smok', title: 'Smok wawelski żąda oscypków', icon: 'dragon', minRegion: 4,
      text: 'Podobno smok nie jest groźny, tylko głodny. Zresztą jak cały komitet planowania.',
      options: [
        { label: 'Nakarm smoka', hint: '−12% ziemniaków, +3 Talony, ×2 na 30 s', apply: G => { G.spendPct(0.12); G.addTalons(3); G.boost(2, 30); return 'Smok najedzony i zadowolony. W podzięce dmucha w nasze piece: ×2 na 30 sekund.'; } },
        { label: 'Ogłoś smoka symbolem planu', hint: 'Natychmiast +60 s produkcji, +2 Talony', apply: G => { G.gainSeconds(60); G.addTalons(2); return 'Smok został maskotką planu. Turystów przybyło, a z nimi ziemniaków.'; } }
      ] },
    { id: 'orbita', title: 'Sygnał z orbity', icon: 'satellite', minRegion: 5,
      text: 'Satelita «Ziemniak-1» nadaje: «Ziemniaki rosną. Powtarzam: ziemniaki rosną».',
      options: [
        { label: 'Odpowiedz: «Plan wykonany»', hint: 'Produkcja ×3 na 30 s, +2 Talony', apply: G => { G.boost(3, 30); G.addTalons(2); return 'Orbita odpowiedziała salutem. Cała stacja pracuje na pełnych obrotach: ×3 na 30 sekund!'; } },
        { label: 'Wyślij im kolejną skrzynkę', hint: '−15% ziemniaków, +5 Talonów, natychmiast +90 s produkcji', apply: G => { G.spendPct(0.15); G.addTalons(5); G.gainSeconds(90); return 'Skrzynka dotarła w rekordowym czasie. Kosmonauci odwdzięczyli się nadwyżką plonu i talonami.'; } }
      ] },
    { id: 'radio', title: 'Radio «Ziemniak» prosi o piosenkę', icon: 'radio', minRegion: 0,
      text: 'Zespół folklorystyczny «Burak» potrzebuje tekstu na jutro. Rymuje się tylko «plan» i «dzban».',
      options: [
        { label: 'Napisz hymn pochwalny', hint: 'Natychmiast +15 s produkcji, +2 Talony', apply: G => { G.gainSeconds(15); G.addTalons(2); return 'Hymn „Oda do bulwy” leci w każdym radiowęźle. Słuchacze pracują żwawiej.'; } },
        { label: 'Puść przemówienie', hint: 'Produkcja ×2 na 20 s, +1 Talon', apply: G => { G.boost(2, 20); G.addTalons(1); return 'Przemówienie trwało dłużej niż plan, ale zmotywowało wszystkich: ×2 na 20 sekund.'; } }
      ] },
    { id: 'zima', title: 'Zima stulecia (znowu)', icon: 'snowflake', minRegion: 2,
      text: 'Zaspy odcięły drogę do zakładu. Kierowca ciągnika twierdzi, że da radę. Kierowca zawsze tak twierdzi.',
      options: [
        { label: 'Wyślij traktor na przełaj', hint: '60%: natychmiast +45 s produkcji, 40%: −8% ziemniaków', apply: G => { if (G.roll(0.6)) { G.gainSeconds(45); return 'Traktor przebił zaspy! Dostawa dotarła, a ziemniaki sypią się szerokim strumieniem.'; } G.spendPct(0.08); return 'Traktor utknął po osie. Część ziemniaków zamarzła, zanim ktoś wykopał ciągnik.'; } },
        { label: 'Zorganizuj czyn zimowy', hint: 'Produkcja ×2 na 25 s, +1 Talon', apply: G => { G.boost(2, 25); G.addTalons(1); return 'Cała wioska odśnieżyła drogę w czynie społecznym. Produkcja ×2 na 25 sekund!'; } }
      ] }
  ];

  const BUY_AMOUNTS = [1, 10, 'max'];

  AK.DATA = { REGIONS, BUILDINGS, COMRADES, GLOBAL_UPGRADES, CONSTITUTION, PLAN_CHAPTERS, PLANS, ACHIEVEMENTS, TIPS, EVENTS, BUY_AMOUNTS };
})();
