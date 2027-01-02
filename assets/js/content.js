/* Rozszerzenie treści: nowe regiony, zakłady, kadry, dekrety, badania, wyprawy, kontrakty, kodeks. */
(function () {
  'use strict';
  const AK = (window.AK = window.AK || {});
  const D = (AK.DATA = AK.DATA || {});

  /* ======================================================================
     NOWE REGIONY, ZAKŁADY I KADRY (6 regionów, 12 zakładów, 6 towarzyszy)
     ====================================================================== */
  D.REGIONS.push(
    { id: 'podkarpacie', name: 'Podkarpacie', capital: 'Rzeszów', color: '#b25d2a', mapX: 78, mapY: 74, sceneX: 88, sceneY: 54,
      desc: 'Dolina lotnicza, rafinerie i wschodnia granica planu. Tu stal zamienia się w skrzydła.', unlock: { building: 'stacja', count: 10, text: '10 Stacji «Orbita Ludowa»' } },
    { id: 'lubelskie', name: 'Lubelskie', capital: 'Lublin', color: '#5d8746', mapX: 86, mapY: 56, sceneX: 74, sceneY: 64,
      desc: 'Zielone wzgórza, chmiel i browar, który nigdy nie zasypia. Plan smakuje tu wyjątkowo dobrze.', unlock: { building: 'rafineria', count: 10, text: '10 Rafinerii «Płomień»' } },
    { id: 'kujawy', name: 'Kujawy', capital: 'Bydgoszcz', color: '#c98a22', mapX: 42, mapY: 32, sceneX: 40, sceneY: 33,
      desc: 'Sól, papier i cukier. Kujawski przemysł ciężki stąpa lekkim krokiem.', unlock: { building: 'chmiel', count: 10, text: '10 Plantacji Chmielu «Złoty Szyszak»' } },
    { id: 'podlasie', name: 'Podlasie', capital: 'Białystok', color: '#2f6f88', mapX: 86, mapY: 28, sceneX: 68, sceneY: 29,
      desc: 'Puszcza, mleko i fabryki domów. Tu plan stawia ściany z rozmachem.', unlock: { building: 'papier', count: 10, text: '10 Fabryk Papieru «Kujawy»' } },
    { id: 'opolskie', name: 'Opolskie', capital: 'Opole', color: '#7a4b2a', mapX: 30, mapY: 64, sceneX: 47, sceneY: 63,
      desc: 'Cement, energia i chemia. Śląskie serce bije tu mocniej niż w planie.', unlock: { building: 'dom', count: 10, text: '10 Fabryk Domów «Supraśl»' } },
    { id: 'galaktyka', name: 'Galaktyka', capital: 'Stacja «Nadzieja»', color: '#3b3a6b', mapX: 92, mapY: 12, sceneX: 84, sceneY: 18,
      desc: 'Ostatnia granica planu. Ziemniak przekracza prędkość światła, a biurokracja — prędkość dźwięku.', unlock: { building: 'energia', count: 10, text: '10 Elektrowni «Opole»' } }
  );

  D.BUILDINGS.push(
    { id: 'dolina', region: 'podkarpacie', name: 'Dolina Lotnicza «Iskra»', short: 'Dolina Lotnicza', baseCost: 8000000000000, growth: 1.18, baseCps: 140000000000, icon: 'rocket',
      desc: 'Samoloty odrzutowe z ziemniaczanym napędem. Awaryjne lądowanie zawsze na polu.' },
    { id: 'rafineria', region: 'podkarpacie', name: 'Rafineria «Płomień»', short: 'Rafineria', baseCost: 60000000000000, growth: 1.18, baseCps: 1000000000000, icon: 'flame',
      desc: 'Ropa, gaz i płomień nad horyzontem. Plan przewiduje, że będzie się palić jasno.' },
    { id: 'browar', region: 'lubelskie', name: 'Browar «Lubelski»', short: 'Browar', baseCost: 400000000000000, growth: 1.18, baseCps: 7000000000000, icon: 'bottle',
      desc: 'Chmiel, słód i pianka wysoka jak plan. Każdy toast to mała manifestacja.' },
    { id: 'chmiel', region: 'lubelskie', name: 'Plantacja Chmielu «Złoty Szyszak»', short: 'Plantacja Chmielu', baseCost: 3000000000000000, growth: 1.18, baseCps: 50000000000000, icon: 'field',
      desc: 'Zielone szyszki pną się po tyczkach szybciej niż wskaźniki produkcji.' },
    { id: 'sol', region: 'kujawy', name: 'Żupy Solne «Kujawy»', short: 'Żupy Solne', baseCost: 20000000000000000, growth: 1.19, baseCps: 350000000000000, icon: 'mine',
      desc: 'Sól spod Bydgoszczy. Podobno posypana sól poprawia smak nawet najnudniejszego zebrania.' },
    { id: 'papier', region: 'kujawy', name: 'Fabryka Papieru «Kujawy»', short: 'Fabryka Papieru', baseCost: 150000000000000000, growth: 1.19, baseCps: 2500000000000000, icon: 'scroll',
      desc: 'Papier do planów, druków i papieru toaletowego. Priorytet: jednak papier toaletowy.' },
    { id: 'mlecz', region: 'podlasie', name: 'Mleczarnia «Puszcza»', short: 'Mleczarnia Puszcza', baseCost: 1000000000000000000, growth: 1.19, baseCps: 18000000000000000, icon: 'milk',
      desc: 'Krowy z Podlasia dają mleko tak czyste, że aż widać w nim plan pięcioletni.' },
    { id: 'dom', region: 'podlasie', name: 'Fabryka Domów «Supraśl»', short: 'Fabryka Domów', baseCost: 7000000000000000000, growth: 1.19, baseCps: 130000000000000000, icon: 'factory',
      desc: 'Prefabrykowane domy z wielkiej płyty. Wystarczy dodać kwiatek na parapecie i gotowe.' },
    { id: 'cement', region: 'opolskie', name: 'Cementownia «Odra»', short: 'Cementownia', baseCost: 50000000000000000000, growth: 1.20, baseCps: 900000000000000000, icon: 'factory',
      desc: 'Cement, który wiąże szybciej niż obietnice. Odra niesie go prosto na plac budowy.' },
    { id: 'energia', region: 'opolskie', name: 'Elektrownia «Opole»', short: 'Elektrownia Opole', baseCost: 350000000000000000000, growth: 1.20, baseCps: 6500000000000000000, icon: 'spark',
      desc: 'Prąd dla całej Polski Ludowej. Żarówki świecą jaśniej, gdy plan jest wykonany.' },
    { id: 'stocznia_kosmiczna', region: 'galaktyka', name: 'Stocznia Kosmiczna «Gwiazda»', short: 'Stocznia Kosmiczna', baseCost: 2500000000000000000000, growth: 1.20, baseCps: 45000000000000000000, icon: 'ship',
      desc: 'Kadłuby gwiezdne nitowane ręcznie przez brygadę z Ormian. Gwarancja: jedna kadencja.' },
    { id: 'portal', region: 'galaktyka', name: 'Portal «Ziemniak-∞»', short: 'Portal Ziemniak-∞', baseCost: 18000000000000000000000, growth: 1.20, baseCps: 320000000000000000000, icon: 'star',
      desc: 'Otwiera wrota do nieskończonej plantacji. Kontrola jakości: wciąż ta sama komisja.' }
  );

  D.COMRADES.push(
    { id: 'wojciech', name: 'Tow. Wojciech', role: 'Lotnik', region: 'podkarpacie', bonus: 1.3,
      quote: 'Skrzydła mam ze stali, a plan lotu z ziemniaka.' },
    { id: 'barbara', name: 'Tow. Barbara', role: 'Browarniczka', region: 'lubelskie', bonus: 1.4,
      quote: 'Pianka musi być jak plan: wysoka i trwała.' },
    { id: 'mariusz', name: 'Tow. Mariusz', role: 'Solnik', region: 'kujawy', bonus: 1.5,
      quote: 'Sól konserwuje wszystko. Nawet wspomnienia o kolejce.' },
    { id: 'urszula', name: 'Tow. Urszula', role: 'Mleczarka', region: 'podlasie', bonus: 1.6,
      quote: 'Krowa zna plan lepiej niż niejeden kierownik.' },
    { id: 'henryk', name: 'Tow. Henryk', role: 'Energetyk', region: 'opolskie', bonus: 1.7,
      quote: 'Włączam światło. Reszta planu jakoś się dopisze.' },
    { id: 'astra', name: 'Tow. Astra', role: 'Kosmonautka', region: 'galaktyka', bonus: 1.8,
      quote: 'Z orbity widać, że ziemniak jest okrągły jak planeta.' }
  );

  /* ======================================================================
     NOWE DEKRETY OGÓLNE I ARTYKUŁY KONSTYTUCJI
     ====================================================================== */
  D.GLOBAL_UPGRADES.push(
    { id: 'elektryfikacja', name: 'Plan elektryfikacji', desc: 'Cała produkcja w państwie rośnie o 15%. Żarówka w każdym zakładzie.', cost: 6, icon: 'spark', effect: 'Produkcja +15%' },
    { id: 'melonaz', name: 'Moda na melonż', desc: 'Siła kliknięcia rośnie dwukrotnie. Elegancki kapelusz dodaje pewności siebie.', cost: 7, icon: 'hammer', effect: 'Kliknięcie ×2' },
    { id: 'brygady_mlodziezowe', name: 'Brygady młodzieżowe', desc: 'Zrywy regionów dają +25% ziemniaków.', cost: 8, icon: 'people', effect: 'Zrywy +25%' },
    { id: 'telewizja', name: 'Telewizja «Ziemniak»', desc: 'Czyn społeczny ładuje się o 20% szybciej.', cost: 9, icon: 'tv', effect: 'Czyn: −20% odnowienia' },
    { id: 'kolej', name: 'Kolej towarowa «Plan»', desc: 'Produkcja rośnie o 25%. Pociągi jeżdżą punktualnie, jak nigdy.', cost: 10, icon: 'truck', effect: 'Produkcja +25%' },
    { id: 'biblioteki', name: 'Sieć bibliotek zakładowych', desc: 'Punkty nauki rosną o 25%. Książki są, gorzej z czytelnikami.', cost: 12, icon: 'book', effect: 'Nauka +25%' },
    { id: 'politechnika', name: 'Politechnika Ludowa', desc: 'Koszty badań spadają o 12%.', cost: 14, icon: 'chart', effect: 'Badania −12% kosztu' },
    { id: 'ambasady', name: 'Ambasady handlowe', desc: 'Wyprawy trwają o 20% krócej.', cost: 16, icon: 'briefcase', effect: 'Wyprawy −20% czasu' },
    { id: 'centrala_zaopatrzenia', name: 'Centrala zaopatrzenia', desc: 'Nagrody z kontraktów planowych rosną o 25%.', cost: 18, icon: 'truck', effect: 'Kontrakty +25%' },
    { id: 'ministerstwo', name: 'Ministerstwo Postępu', desc: 'Produkcja rośnie o 30%.', cost: 20, icon: 'clipboard', effect: 'Produkcja +30%' },
    { id: 'program_kosmiczny', name: 'Program kosmiczny «Ziemniak»', desc: 'Produkcja +35%, a punkty nauki +25%.', cost: 25, icon: 'rocket', effect: 'Produkcja +35% · Nauka +25%' },
    { id: 'plan_wieczny', name: 'Dekret o planie wiecznym', desc: 'Produkcja +50%, a wszystkie zrywy +25%.', cost: 30, icon: 'star', effect: 'Produkcja +50% · Zrywy +25%' }
  );

  D.CONSTITUTION.push(
    { id: 'plan', name: 'Artykuł 5: Plan', desc: '+15% produkcji za każdy poziom.', max: 10, baseCost: 4, costStep: 3, icon: 'scroll' },
    { id: 'nauka', name: 'Artykuł 6: Nauka', desc: '+10% punktów nauki za każdy poziom.', max: 10, baseCost: 3, costStep: 2, icon: 'book' },
    { id: 'dyplomacja', name: 'Artykuł 7: Dyplomacja', desc: '+10% nagród z wypraw i kontraktów za każdy poziom.', max: 10, baseCost: 3, costStep: 2, icon: 'briefcase' },
    { id: 'organizacja', name: 'Artykuł 8: Organizacja', desc: '−5% kosztów badań za każdy poziom.', max: 10, baseCost: 3, costStep: 2, icon: 'chart' },
    { id: 'praca', name: 'Artykuł 9: Praca', desc: '+25% siły kliknięcia za każdy poziom.', max: 10, baseCost: 2, costStep: 2, icon: 'hammer' },
    { id: 'kultura', name: 'Artykuł 10: Kultura', desc: '+5% wartości zrywów za każdy poziom.', max: 10, baseCost: 2, costStep: 2, icon: 'banner' }
  );

  D.PLAN_CHAPTERS[7] = 'Pięciolatka VII · Podkarpacie i Lublin';
  D.PLAN_CHAPTERS[8] = 'Pięciolatka VIII · Kujawy i Podlasie';
  D.PLAN_CHAPTERS[9] = 'Pięciolatka IX · Opole i energia';
  D.PLAN_CHAPTERS[10] = 'Pięciolatka X · Galaktyka planu';

  /* ======================================================================
     NOWE PIĘCIOLATKI (30 zadań, rozdziały 7–10)
     ====================================================================== */
  D.PLANS.push(
    { ch: 7, title: 'Skrzydła znad Wisłoka', icon: 'rocket', story: 'Dolina Lotnicza «Iskra» wypuszcza pierwszy odrzutowiec z ziemniaczanym napędem. Partia prosi, by nie lądował na grządkach.', goal: { type: 'building', id: 'dolina', target: 1, text: 'Zbuduj Dolinę Lotniczą «Iskra»' }, reward: { talons: 5, potatoes: 5000000000000 } },
    { ch: 7, title: 'Rafineryjny blask', icon: 'flame', story: 'Płomień nad Podkarpaciem widać z Warszawy. Satyrycy twierdzą, że to nowy znak na niebie.', goal: { type: 'building', id: 'rafineria', target: 1, text: 'Zbuduj Rafinerię «Płomień»' }, reward: { talons: 6 } },
    { ch: 7, title: 'Pierwszy grant', icon: 'book', story: 'Biuro badań potrzebuje papieru, pieczątek i odrobiny geniuszu. Zbadaj pierwsze technologie w zakładce Sztab.', goal: { type: 'techs', target: 3, text: 'Zbadaj 3 technologie' }, reward: { talons: 5 } },
    { ch: 7, title: 'Delegacja w terenie', icon: 'briefcase', story: 'Wyprawa to najlepszy sposób, by zobaczyć, jak żyje reszta kraju. I przy okazji coś przywieźć.', goal: { type: 'expeditions', target: 1, text: 'Zakończ i odbierz 1 wyprawę' }, reward: { talons: 5 } },
    { ch: 7, title: 'Sztandar Podkarpacia', icon: 'banner', story: 'Wszystkie zakłady Podkarpacia na poziomie 10. Dolina i rafineria pracują jak jedna brygada.', goal: { type: 'banner', id: 'podkarpacie', text: 'Zdobądź Sztandar Podkarpacia' }, reward: { talons: 7 } },
    { ch: 7, title: 'Lubelski browar', icon: 'bottle', story: 'Browar «Lubelski» warzy pierwszą warkę planową. Piana sięga sufitu, a morale — jeszcze wyżej.', goal: { type: 'building', id: 'browar', target: 1, text: 'Zbuduj Browar «Lubelski»' }, reward: { talons: 6 } },
    { ch: 7, title: 'Złoty szyszak', icon: 'field', story: 'Plantacja chmielu «Złoty Szyszak» zaopatruje cały browar. Tyczki sięgają chmur.', goal: { type: 'building', id: 'chmiel', target: 1, text: 'Zbuduj Plantację Chmielu «Złoty Szyszak»' }, reward: { talons: 6 } },
    { ch: 7, title: 'Kontrakt z Lublinem', icon: 'clipboard', story: 'Kontrakty planowe to nowa moda. Podpisz i zrealizuj dwa zlecenia, zanim ktokolwiek zdąży je zmienić.', goal: { type: 'contracts', target: 2, text: 'Zrealizuj 2 kontrakty planowe' }, reward: { talons: 7 } },
    { ch: 8, title: 'Kujawskie żupy', icon: 'mine', story: 'Sól z Kujaw ma trafić na każdy stół. Podobno nawet biurokracja potrzebuje odrobiny przyprawy.', goal: { type: 'building', id: 'sol', target: 1, text: 'Zbuduj Żupy Solne «Kujawy»' }, reward: { talons: 7 } },
    { ch: 8, title: 'Papierowa potęga', icon: 'scroll', story: 'Fabryka Papieru «Kujawy» rusza pełną parą. Planów będzie więcej niż lasów.', goal: { type: 'building', id: 'papier', target: 1, text: 'Zbuduj Fabrykę Papieru «Kujawy»' }, reward: { talons: 8 } },
    { ch: 8, title: 'Podlaski nabiał', icon: 'milk', story: 'Mleczarnia «Puszcza» zbiera śmietankę z całego województwa. Krowy ustawiły się w kolejce po awans.', goal: { type: 'building', id: 'mlecz', target: 1, text: 'Zbuduj Mleczarnię «Puszcza»' }, reward: { talons: 8 } },
    { ch: 8, title: 'Domy z wielkiej płyty', icon: 'factory', story: 'Fabryka Domów «Supraśl» stawia osiedle w trzy dni. Brakuje tylko miejsc parkingowych.', goal: { type: 'building', id: 'dom', target: 1, text: 'Zbuduj Fabrykę Domów «Supraśl»' }, reward: { talons: 8 } },
    { ch: 8, title: 'Sztandar Kujaw', icon: 'banner', story: 'Żupy i papier na poziomie 10. Kujawy duszą się z dumy, ale trzymają fason.', goal: { type: 'banner', id: 'kujawy', text: 'Zdobądź Sztandar Kujaw' }, reward: { talons: 9 } },
    { ch: 8, title: 'Sztandar Podlasia', icon: 'banner', story: 'Mleko i domy na poziomie 10. Podlasie melduje gotowość bojową na każdy przydział.', goal: { type: 'banner', id: 'podlasie', text: 'Zdobądź Sztandar Podlasia' }, reward: { talons: 9 } },
    { ch: 8, title: 'Nauka w czynie', icon: 'book', story: 'Dziesięć technologii wdrożonych. Instytut Naukowy prosi o więcej kawy i mniej kontroli.', goal: { type: 'techs', target: 10, text: 'Zbadaj 10 technologii' }, reward: { talons: 10 } },
    { ch: 8, title: 'Wyprawa za miedzę', icon: 'briefcase', story: 'Pięć zakończonych wypraw to już nie wycieczka, to podbój rynków zbytu.', goal: { type: 'expeditions', target: 5, text: 'Zakończ i odbierz 5 wypraw' }, reward: { talons: 10 } },
    { ch: 9, title: 'Opolski cement', icon: 'factory', story: 'Cementownia «Odra» wiąże kamień w mgnieniu oka. Budowa nowej siedziby komitetu trwa już tydzień.', goal: { type: 'building', id: 'cement', target: 1, text: 'Zbuduj Cementownię «Odra»' }, reward: { talons: 10 } },
    { ch: 9, title: 'Energia dla ludu', icon: 'spark', story: 'Elektrownia «Opole» daje prąd całej Polsce. Komitet obiecuje, że żarówki nie będą migać w czasie przemówień.', goal: { type: 'building', id: 'energia', target: 1, text: 'Zbuduj Elektrownię «Opole»' }, reward: { talons: 11 } },
    { ch: 9, title: 'Sztandar Opolskiego', icon: 'banner', story: 'Cement i energia na poziomie 10. Opolskie świeci przykładem dosłownie i w przenośni.', goal: { type: 'banner', id: 'opolskie', text: 'Zdobądź Sztandar Opolskiego' }, reward: { talons: 12 } },
    { ch: 9, title: 'Ministerstwo w ruchu', icon: 'clipboard', story: 'Ministerstwa dają trwałe premie i porządkują bałagan w papierach. Podnieś poziom trzech ministerstw.', goal: { type: 'ministries', target: 3, text: 'Kup 3 poziomy ministerstw' }, reward: { talons: 12 } },
    { ch: 9, title: 'Kryzys opanowany', icon: 'warning', story: 'Każdy kryzys to szansa, by pokazać, kto naprawdę rządzi planem. Rozwiąż trzy sytuacje kryzysowe.', goal: { type: 'crises', target: 3, text: 'Rozwiąż 3 kryzysy' }, reward: { talons: 12 } },
    { ch: 9, title: 'Kodeks historii', icon: 'book', story: 'Encyklopedia PRL rośnie. Odblokuj dziesięć haseł w Kodeksie epoki.', goal: { type: 'codex', target: 10, text: 'Odblokuj 10 haseł Kodeksu' }, reward: { talons: 12 } },
    { ch: 9, title: 'Kontrakty pięciolatki', icon: 'clipboard', story: 'Dziesięć zrealizowanych kontraktów planowych. Centrala zaopatrzenia klaszcze w rytm maszyn do pisania.', goal: { type: 'contracts', target: 10, text: 'Zrealizuj 10 kontraktów planowych' }, reward: { talons: 13 } },
    { ch: 9, title: 'Bilionowy krok', icon: 'potato', story: 'Bilion ziemniaków zebranych! Liczby przestały mieścić się w tablicach, ale nie w planach.', goal: { type: 'allTime', target: 1000000000000000, text: 'Zbierz łącznie 1 000 000 000 000 000 ziemniaków' }, reward: { talons: 14 } },
    { ch: 10, title: 'Stocznia gwiazd', icon: 'ship', story: 'Stocznia Kosmiczna «Gwiazda» zwoduje pierwszy kadłub gwiezdny. Butelka szampana była oczywiście z oranżady.', goal: { type: 'building', id: 'stocznia_kosmiczna', target: 1, text: 'Zbuduj Stocznię Kosmiczną «Gwiazda»' }, reward: { talons: 14 } },
    { ch: 10, title: 'Portal nieskończoności', icon: 'star', story: 'Portal «Ziemniak-∞» otwiera się na oścież. Za nim nieskończone pole, a przy nim jedna komisja.', goal: { type: 'building', id: 'portal', target: 1, text: 'Zbuduj Portal «Ziemniak-∞»' }, reward: { talons: 15 } },
    { ch: 10, title: 'Sztandar Galaktyki', icon: 'banner', story: 'Stocznia i portal na poziomie 10. Sztandar Galaktyki łopocze w próżni, choć fizycy twierdzą, że to niemożliwe.', goal: { type: 'banner', id: 'galaktyka', text: 'Zdobądź Sztandar Galaktyki' }, reward: { talons: 16 } },
    { ch: 10, title: 'Kolekcjoner epoki', icon: 'tv', story: 'Szesnaście pamiątek PRL-u na półce. Muzeum minionej epoki jest już gotowe na przyjęcie wycieczek.', goal: { type: 'relics', target: 16, text: 'Zdobądź 16 pamiątek PRL-u' }, reward: { talons: 16 } },
    { ch: 10, title: 'Nauka na orbicie', icon: 'satellite', story: 'Dwadzieścia technologii. Instytut Naukowy wysyła wyniki badań w kosmos i czeka na recenzję.', goal: { type: 'techs', target: 20, text: 'Zbadaj 20 technologii' }, reward: { talons: 18 } },
    { ch: 10, title: 'Plan wieczny', icon: 'ticket', story: 'Dwudziesty poziom Karty Pracy i koniec kolejnej pięciolatki. Plan wieczny trwa — jak zawsze.', goal: { type: 'passTier', target: 20, text: 'Osiągnij 20 poziom Karty Pracy' }, reward: { talons: 20 } }
  );

  /* ======================================================================
     NOWE OSIĄGNIĘCIA (27) I PORADY (10)
     ====================================================================== */
  D.ACHIEVEMENTS.push(
    { id: 'allTime2', name: 'Bilion ziemniaków', desc: 'Zbierz łącznie 1 bilion ziemniaków', icon: 'potato', metric: 'allTime', target: 1000000000000, talons: 5 },
    { id: 'allTime3', name: 'Biliarder absolutny', desc: 'Zbierz łącznie 1000 bilionów ziemniaków', icon: 'coin', metric: 'allTime', target: 1000000000000000, talons: 8 },
    { id: 'allTime4', name: 'Trylionowy plan', desc: 'Zbierz łącznie 1 trylion ziemniaków', icon: 'star', metric: 'allTime', target: 1000000000000000000, talons: 12 },
    { id: 'clicks5000', name: 'Palce z tytanu', desc: 'Kliknij ziemniaka 5000 razy', icon: 'hammer', metric: 'clicks', target: 5000, talons: 5 },
    { id: 'bubbles100', name: 'Wielki łapacz zrywów', desc: 'Odbierz 100 zrywów regionów', icon: 'zryw', metric: 'bubbles', target: 100, talons: 6 },
    { id: 'events25', name: 'Stały bywalec komitetu', desc: 'Rozwiąż 25 wydarzeń', icon: 'phone', metric: 'events', target: 25, talons: 6 },
    { id: 'crate50', name: 'Król magazynu', desc: 'Otwórz 50 skrzynek', icon: 'box', metric: 'crates', target: 50, talons: 7 },
    { id: 'relic12', name: 'Półka pełna wspomnień', desc: 'Zdobądź 12 pamiątek PRL-u', icon: 'tv', metric: 'relics', target: 12, talons: 5 },
    { id: 'relic24', name: 'Muzeum epoki', desc: 'Zdobądź wszystkie 24 pamiątki PRL-u', icon: 'star', metric: 'relics', target: 24, talons: 12 },
    { id: 'pass20', name: 'Legenda Karty Pracy', desc: 'Osiągnij 20 poziom Karty Pracy', icon: 'ticket', metric: 'passTier', target: 20, talons: 10 },
    { id: 'terms5', name: 'Weteran kadencji', desc: 'Rozpocznij piątą kadencję', icon: 'mandat', metric: 'terms', target: 5, talons: 7 },
    { id: 'regions12', name: 'Od Bałtyku do Galaktyki', desc: 'Odblokuj wszystkie 12 regionów', icon: 'map', metric: 'regions', target: 12, talons: 10 },
    { id: 'banner12', name: 'Wielka chorągiew', desc: 'Zdobądź 12 sztandarów regionów', icon: 'banner', metric: 'banners', target: 12, talons: 12 },
    { id: 'tech10', name: 'Inżynier planu', desc: 'Zbadaj 10 technologii', icon: 'chart', metric: 'techs', target: 10, talons: 5 },
    { id: 'tech25', name: 'Doktor ziemniakologii', desc: 'Zbadaj 25 technologii', icon: 'book', metric: 'techs', target: 25, talons: 8 },
    { id: 'tech40', name: 'Profesor postępu', desc: 'Zbadaj wszystkie 40 technologii', icon: 'medal', metric: 'techs', target: 40, talons: 15 },
    { id: 'exp5', name: 'Delegat w drodze', desc: 'Zakończ 5 wypraw', icon: 'briefcase', metric: 'expeditions', target: 5, talons: 5 },
    { id: 'exp20', name: 'Podróżnik ludowy', desc: 'Zakończ 20 wypraw', icon: 'rocket', metric: 'expeditions', target: 20, talons: 10 },
    { id: 'contract10', name: 'Wykonawca planu', desc: 'Zrealizuj 10 kontraktów', icon: 'clipboard', metric: 'contracts', target: 10, talons: 6 },
    { id: 'contract30', name: 'Mistrz przetargu', desc: 'Zrealizuj 30 kontraktów', icon: 'briefcase', metric: 'contracts', target: 30, talons: 12 },
    { id: 'crisis5', name: 'Gaszenie pożarów', desc: 'Rozwiąż 5 kryzysów', icon: 'warning', metric: 'crises', target: 5, talons: 6 },
    { id: 'crisis15', name: 'Kryzysowy menedżer', desc: 'Rozwiąż 15 kryzysów', icon: 'flame', metric: 'crises', target: 15, talons: 12 },
    { id: 'codex20', name: 'Kronikarz epoki', desc: 'Odblokuj 20 haseł Kodeksu', icon: 'book', metric: 'codex', target: 20, talons: 6 },
    { id: 'codex40', name: 'Encyklopedysta PRL', desc: 'Odblokuj wszystkie 40 haseł Kodeksu', icon: 'star', metric: 'codex', target: 40, talons: 14 },
    { id: 'ministry6', name: 'Gabinet ministrów', desc: 'Kup 6 poziomów ministerstw', icon: 'clipboard', metric: 'ministries', target: 6, talons: 7 },
    { id: 'ministry12', name: 'Rząd technokratów', desc: 'Kup 12 poziomów ministerstw', icon: 'medal', metric: 'ministries', target: 12, talons: 14 },
    { id: 'science10000', name: 'Kopalnia wiedzy', desc: 'Zdobądź łącznie 10 000 punktów nauki', icon: 'spark', metric: 'science', target: 10000, talons: 10 }
  );

  D.TIPS.push(
    'W zakładce Sztab rozwijasz badania, wyprawy, kontrakty, ministerstwa i Kodeks epoki. To trwałe premie na całą grę.',
    'Punkty nauki płyną z regionów i zakładów. Pierwsze technologie są tanie — odblokuj wyprawy i kontrakty jak najszybciej.',
    'Wyprawy zużywają ziemniaki proporcjonalnie do produkcji, ale nagradzają nauką, talonami i plonem. Wysyłaj je regularnie.',
    'Kontrakty planowe wymagają konkretnych zapasów lub działań. Wybieraj te, które pasują do Twojego stylu gry.',
    'Kryzysy pojawiają się co kilka minut. Rozwiązuj je szybko, bo po wygaśnięciu zostawiają stratę ziemniaków.',
    'Ministerstwa kupujesz za talony i naukę. Każdy poziom daje trwałą premię, która nie znika po nowej kadencji.',
    'Kodeks epoki odblokowuje hasła automatycznie wraz z postępem. Każde hasło daje drobną, ale trwałą premię.',
    'Nowe regiony od Podkarpacia po Galaktykę wymagają dziesiątek zakładów z poprzedniego regionu. Planuj długoterminowo.',
    'Karta Pracy ma 20 poziomów w każdym sezonie. Zadania dnia i plan tygodniowy przyspieszają zdobywanie punktów pracy.',
    'Nowe artykuły konstytucji wzmacniają produkcję, naukę, kliknięcia i zrywy. Mandaty nie przepadają przy nowej kadencji.'
  );

  /* ======================================================================
     NOWE WYDARZENIA Z KOMITETU (24)
     ====================================================================== */
  D.EVENTS.push(
    { id: 'sklep_miesny', title: 'Mięso rzucili do sklepu', icon: 'queue', minRegion: 1, bonusScience: 4,
      text: 'Pod sklepem ustawiła się kolejka dłuższa niż lista obecności na zebraniu. Kierownik prosi o decyzję.',
      options: [
        { label: 'Reglamentuj przydział', hint: '−8% ziemniaków, +2 Talony', apply: G => { G.spendPct(0.08); G.addTalons(2); return 'Przydział sprawiedliwy, choć wszyscy wyszli z niczym. Komitet zadowolony.'; } },
        { label: 'Zamknij sklep na remont', hint: 'Produkcja ×2 na 25 s', apply: G => { G.boost(2, 25); return 'Remont trwał kwadrans, a brygada budowlana dostała przydział. Produkcja ×2 na 25 s.'; } }
      ] },
    { id: 'czyn_szkolny', title: 'Szkoła prosi o plakat', icon: 'banner', minRegion: 0, bonusScience: 3,
      text: 'Uczniowie mają namalować plakat o ziemniaku. Potrzebują wzoru i odrobiny natchnienia.',
      options: [
        { label: 'Podaruj plakat z magazynu', hint: '−5% ziemniaków, +2 Talony', apply: G => { G.spendPct(0.05); G.addTalons(2); return 'Plakat zawisł w każdej klasie. Dzieci rysują już tylko bulwy.'; } },
        { label: 'Zorganizuj konkurs', hint: 'Natychmiast +25 s produkcji', apply: G => { G.gainSeconds(25); return 'Konkurs wygrała klasa, która nalepiła najwięcej ziemniaków na sztalugę. Rodzice dopłacili w plonie.'; } }
      ] },
    { id: 'radio_apel', title: 'Radio «Ziemniak» nadaje apel', icon: 'radio', minRegion: 1, bonusScience: 5,
      text: 'Spiker prosi słuchaczy o zgłaszanie pomysłów na zwiększenie produkcji. Telefony się urywają.',
      options: [
        { label: 'Ogłoś konkurs pomysłów', hint: '−8% ziemniaków, +3 Talony', apply: G => { G.spendPct(0.08); G.addTalons(3); return 'Zgłoszono czterysta pomysłów, w tym jeden wykonalny. Komitet nagrodził wszystkie.'; } },
        { label: 'Puść audycję o przodownikach', hint: 'Produkcja ×2 na 25 s', apply: G => { G.boost(2, 25); return 'Audycja trwała dwie godziny. Słuchacze pracowali żwawiej, by zdążyć przed końcem.'; } }
      ] },
    { id: 'kolejka_cukierki', title: 'Cukierki w kiosku', icon: 'store', minRegion: 1, bonusScience: 5,
      text: 'W kiosku rzucili cukierki «Rio». Kolejka dzieci blokuje wejście do zakładu.',
      options: [
        { label: 'Kup cukierki dla brygady', hint: '−8% ziemniaków, +2 Talony', apply: G => { G.spendPct(0.08); G.addTalons(2); return 'Brygada dostała po dwa cukierki i poczuła się jak na wczasach.'; } },
        { label: 'Rozdziel po równo', hint: 'Natychmiast +18 s produkcji', apply: G => { G.gainSeconds(18); return 'Każdy dostał po jednym cukierku. Radość przełożyła się na plon.'; } }
      ] },
    { id: 'sanepid', title: 'Kontrola sanepidu', icon: 'clipboard', minRegion: 2, bonusScience: 8,
      text: 'Pani inspektor znalazła mysz w magazynie. Mysz twierdzi, że jest etatowym pracownikiem.',
      options: [
        { label: 'Przekonaj inspektorów obiadem', hint: '−10% ziemniaków, +3 Talony', apply: G => { G.spendPct(0.10); G.addTalons(3); return 'Obiad był znakomity. Mysz dostała etat, a kontrola wpisała pochwałę.'; } },
        { label: 'Zrób generalne porządki', hint: 'Produkcja ×2,5 na 25 s', apply: G => { G.boost(2.5, 25); return 'Magazyn lśni, a brygada dostała wiatru w żagle. Produkcja ×2,5 na 25 s.'; } }
      ] },
    { id: 'telefon_goracy', title: 'Gorąca linia komitetu', icon: 'phone', minRegion: 1, bonusScience: 5,
      text: 'Ktoś zgłosił anonimowo, że plan jest zbyt ambitny. Komitet pyta, kto odważył się mieć rację.',
      options: [
        { label: 'Uspokój sytuację', hint: '−8% ziemniaków, +3 Talony', apply: G => { G.spendPct(0.08); G.addTalons(3); return 'Anonimowy zgłaszający dostał oficjalne podziękowanie i zakaz zbliżania się do telefonu.'; } },
        { label: 'Ogłoś dzień otwarty', hint: 'Natychmiast +30 s produkcji', apply: G => { G.gainSeconds(30); return 'Komitet otworzył drzwi dla ludu. Lud przyniósł ziemniaki i nadzieję.'; } }
      ] },
    { id: 'delegacja_zagraniczna', title: 'Delegacja z zaprzyjaźnionego kraju', icon: 'briefcase', minRegion: 2, bonusScience: 10,
      text: 'Goście chcą zwiedzić zakłady i skosztować lokalnych specjałów. W spiżarni zostały ziemniaki i duma.',
      options: [
        { label: 'Uczcij ich bankietem', hint: '−12% ziemniaków, +4 Talony, ×2 na 25 s', apply: G => { G.spendPct(0.12); G.addTalons(4); G.boost(2, 25); return 'Bankiet trwał do rana. Delegacja podpisała list intencyjny na 40 stron.'; } },
        { label: 'Pokaż im linię produkcyjną', hint: 'Natychmiast +35 s produkcji, +1 Talon', apply: G => { G.gainSeconds(35); G.addTalons(1); return 'Goście byli pod wrażeniem. Jeden z nich kupił nawet ziemniaka na pamiątkę.'; } }
      ] },
    { id: 'olimpiada', title: 'Zakładowa olimpiada ziemniaczana', icon: 'medal', minRegion: 2, bonusScience: 8,
      text: 'Brygady rywalizują w rzucie ziemniakiem do skrzynki. Sędzia prosi o interpretację regulaminu.',
      options: [
        { label: 'Ufunduj nagrody', hint: '−8% ziemniaków, +3 Talony', apply: G => { G.spendPct(0.08); G.addTalons(3); return 'Nagrody były skromne, ale honor ogromny. Zwycięzca dostał wieniec z liści.'; } },
        { label: 'Zrób pokaz dla publiczności', hint: 'Produkcja ×2,5 na 25 s', apply: G => { G.boost(2.5, 25); return 'Trybuny pękały w szwach. Publiczność dopingowała, aż taśmy przyspieszyły.'; } }
      ] },
    { id: 'wycieczka', title: 'Wycieczka do Krakowa', icon: 'map', minRegion: 3, bonusScience: 8,
      text: 'Zakład wygrywa wycieczkę do Krakowa. Autokar jest, kierowca jest, tylko paliwo trzeba jakoś załatwić.',
      options: [
        { label: 'Zorganizuj zrzutkę', hint: '−10% ziemniaków, +3 Talony', apply: G => { G.spendPct(0.10); G.addTalons(3); return 'Zrzutka się udała. Wszyscy zobaczyli smoka i wrócili z pamiątkowymi kubkami.'; } },
        { label: 'Wynajmij traktor', hint: 'Natychmiast +28 s produkcji', apply: G => { G.gainSeconds(28); return 'Traktor dowiózł brygadę w trzy godziny. Zadowoleni wrócili z podwójną energią.'; } }
      ] },
    { id: 'kino_objazdowe', title: 'Kino objazdowe', icon: 'tv', minRegion: 2, bonusScience: 7,
      text: 'Do miasteczka przyjechał projektor i dwie rolki filmu o miłości do traktora.',
      options: [
        { label: 'Zafunduj bilety załogom', hint: '−8% ziemniaków, +2 Talony', apply: G => { G.spendPct(0.08); G.addTalons(2); return 'Seans trwał trzy godziny, z czego dwie były kroniką filmową. Wszyscy wyszli wzruszeni.'; } },
        { label: 'Ustaw projektor przy taśmie', hint: 'Produkcja ×2 na 30 s', apply: G => { G.boost(2, 30); return 'Film leciał nad taśmą, a pracownicy podnosili wzrok tylko na najciekawszy moment. Produkcja ×2.'; } }
      ] },
    { id: 'brygada_kobiet', title: 'Brygada kobiet bije rekord', icon: 'people', minRegion: 3, bonusScience: 10,
      text: 'Brygada kobieca pobiła rekord zbiórki. Komitet pyta, jak zamierza to uczcić.',
      options: [
        { label: 'Wydaj bankiet na cześć brygady', hint: '−10% ziemniaków, +4 Talony', apply: G => { G.spendPct(0.10); G.addTalons(4); return 'Bankiet był skromny, ale przemówień było co niemiara. Rekordzistki dostały dyplomy.'; } },
        { label: 'Niech przejmą zmianę', hint: 'Produkcja ×3 na 20 s', apply: G => { G.boost(3, 20); return 'Brygada objęła przodującą taśmę. Tempo wzrosło trzykrotnie!'; } }
      ] },
    { id: 'sprawa_papieru', title: 'Sprawa papieru toaletowego', icon: 'scroll', minRegion: 3, bonusScience: 9,
      text: 'Papieru znów brakuje. Zakładowa komisja proponuje użyć starych planów pięciolatek.',
      options: [
        { label: 'Wprowadź talony na papier', hint: '−8% ziemniaków, +3 Talony', apply: G => { G.spendPct(0.08); G.addTalons(3); return 'Talony na papier weszły do obiegu. Podobno są bardziej miękkie niż plany.'; } },
        { label: 'Ogranicz zużycie w biurach', hint: 'Natychmiast +40 s produkcji', apply: G => { G.gainSeconds(40); return 'Biura przeszły na notatki na marginesach. Mniej papieru, więcej czasu na produkcję.'; } }
      ] },
    { id: 'awaria_pradu', title: 'Awaria zasilania', icon: 'spark', minRegion: 4, bonusScience: 12,
      text: 'W całym województwie zgasło światło. Zakład ma agregat, ale ktoś zgubił kluczyk.',
      options: [
        { label: 'Zwołaj brygadę elektryków', hint: '−12% ziemniaków, Produkcja ×3 na 25 s', apply: G => { G.spendPct(0.12); G.boost(3, 25); return 'Elektrycy znaleźli kluczyk w kieszeni kurtki kierownika. Prąd wrócił z przytupem.'; } },
        { label: 'Pracuj przy świeczkach', hint: '60%: +45 s produkcji, 40%: −8% ziemniaków', apply: G => { if (G.roll(0.6)) { G.gainSeconds(45); return 'Nastrojowa atmosfera zwiększyła wydajność. Ziemniaki sypią się jak na filmie.'; } G.spendPct(0.08); return 'Ktoś potknął się w ciemności i zepsuł taczkę ziemniaków. Strata 8%.'; } }
      ] },
    { id: 'miss_ziemniaka', title: 'Wybory Miss i Mistera Ziemniaka', icon: 'star', minRegion: 2, bonusScience: 8,
      text: 'Komitet organizuje konkurs piękności bulw. Jury nie może się zdecydować, bo wszystkie są okrągłe.',
      options: [
        { label: 'Zorganizuj galę', hint: '−10% ziemniaków, +4 Talony', apply: G => { G.spendPct(0.10); G.addTalons(4); return 'Koronę zdobył ziemniak z dwiema plamkami układającymi się w uśmiech. Gala była hitem.'; } },
        { label: 'Ogłoś remis wszystkich', hint: 'Produkcja ×2,5 na 25 s', apply: G => { G.boost(2.5, 25); return 'Wszystkie bulwy zostały laureatami. Radość w zakładzie nie miała granic.'; } }
      ] },
    { id: 'kryzys_rafineryjny', title: 'Kryzys w rafinerii', icon: 'flame', minRegion: 6, bonusScience: 16,
      text: 'W rafinerii «Płomień» stanął katalizator. Inżynierowie mówią o chemii, komitet o sabotażu.',
      options: [
        { label: 'Sprowadź specjalistów', hint: '−12% ziemniaków, +5 Talonów, ×2 na 30 s', apply: G => { G.spendPct(0.12); G.addTalons(5); G.boost(2, 30); return 'Specjaliści z Warszawy wymienili katalizator i przywieźli talony z premii.'; } },
        { label: 'Zwiększ obroty na obejściu', hint: '70%: +60 s produkcji, 30%: −10% ziemniaków', apply: G => { if (G.roll(0.7)) { G.gainSeconds(60); return 'Obejście zadziałało lepiej niż plan przewidywał. Plon ruszył szerokim strumieniem.'; } G.spendPct(0.10); return 'Obejście się zapchało. Część surowca poszła w dym.'; } }
      ] },
    { id: 'transport_mleka', title: 'Transport mleka utknął', icon: 'truck', minRegion: 7, bonusScience: 16,
      text: 'Cysterna z mlekiem z Podlasia zaklinowała się na wąskiej drodze. Kierowca prosi o wsparcie.',
      options: [
        { label: 'Wyślij ekipę z traktorem', hint: '−10% ziemniaków, +4 Talony', apply: G => { G.spendPct(0.10); G.addTalons(4); return 'Cysterna dotarła cała, a mleko nawet nie zdążyło skwaśnieć. Prezes mleczarni dziękuje.'; } },
        { label: 'Zrób z tego czyn społeczny', hint: 'Produkcja ×2,5 na 30 s', apply: G => { G.boost(2.5, 30); return 'Cała okolica wyszła na drogę z wiadrami. Mleko popłynęło, a entuzjazm udzielił się zakładom.'; } }
      ] },
    { id: 'festyn_odra', title: 'Festyn nad Odrą', icon: 'balloon', minRegion: 8, bonusScience: 18,
      text: 'Opolskie świętuje udaną kampanię cementową. Komitet chce, byś został honorowym gościem.',
      options: [
        { label: 'Ufunduj oranżadę', hint: '−12% ziemniaków, +5 Talonów', apply: G => { G.spendPct(0.12); G.addTalons(5); return 'Oranżada lała się strumieniami. Honorowy gość dostał klucz do miasta i komplet talonów.'; } },
        { label: 'Wygłoś przemówienie', hint: 'Natychmiast +75 s produkcji', apply: G => { G.gainSeconds(75); return 'Przemówienie trwało krócej niż zwykle, więc wszyscy byli zaskoczeni i zmotywowani.'; } }
      ] },
    { id: 'ambasador_chmielu', title: 'Ambasador chmielu', icon: 'bottle', minRegion: 7, bonusScience: 15,
      text: 'Zagraniczny kupiec chce kupić całą plantację chmielu. Płaci w twardej walucie i obiecuje reklamę.',
      options: [
        { label: 'Podpisz kontrakt eksportowy', hint: '−10% ziemniaków, +6 Talonów', apply: G => { G.spendPct(0.10); G.addTalons(6); return 'Chmiel popłynął za granicę, a do kasy wpłynęły talony. Reklama będzie w zagranicznej gazecie.'; } },
        { label: 'Zatrzymaj chmiel dla ludu', hint: 'Produkcja ×3 na 25 s', apply: G => { G.boost(3, 25); return 'Lud dostał swojego chmielu pod dostatkiem. Morale i produkcja poszybowały.'; } }
      ] },
    { id: 'taksowkarze', title: 'Taksówkarze proszą o przydział', icon: 'car', minRegion: 8, bonusScience: 18,
      text: 'Zakładowa flota taksówek domaga się nowych maluchów. Twierdzą, że stare już nie trąbią z godnością.',
      options: [
        { label: 'Przydziel nowe maluchy', hint: '−12% ziemniaków, +5 Talonów', apply: G => { G.spendPct(0.12); G.addTalons(5); return 'Nowe maluchy wyjechały z fabryki. Taksówkarze odzyskali godność i przystało im na twarzy.'; } },
        { label: 'Ogłoś dzień taksówkarza', hint: 'Produkcja ×2,5 na 30 s', apply: G => { G.boost(2.5, 30); return 'Dzień taksówkarza obchodzono hucznie. Wszyscy wożeni za darmo, wszyscy zadowoleni.'; } }
      ] },
    { id: 'portal_awaria', title: 'Portal «Ziemniak-∞» szwankuje', icon: 'star', minRegion: 11, bonusScience: 30,
      text: 'Portal wypluwa ziemniaki w dwóch kierunkach naraz. Fizycy rozkładają ręce, komitet szuka winnych.',
      options: [
        { label: 'Wyślij brygadę techniczną', hint: '−15% ziemniaków, +8 Talonów, ×2 na 35 s', apply: G => { G.spendPct(0.15); G.addTalons(8); G.boost(2, 35); return 'Brygada ustabilizowała portal. Ziemniaki lecą już tylko w jedną stronę — do magazynu.'; } },
        { label: 'Wykorzystaj nadwyżkę', hint: '75%: +120 s produkcji, 25%: −12% ziemniaków', apply: G => { if (G.roll(0.75)) { G.gainSeconds(120); return 'Nadwyżka z portalu zalała magazyny. Plan wykonany z okładem!'; } G.spendPct(0.12); return 'Portal odwrócił biegunowość i wciągnął część zapasów. Strata 12%.'; } }
      ] },
    { id: 'przesylka_orbita', title: 'Przesyłka z orbity', icon: 'satellite', minRegion: 9, bonusScience: 25,
      text: 'Stacja «Nadzieja» przysłała kapsułę z próbkami. W środku są ziemniaki i list z prośbą o więcej ziemniaków.',
      options: [
        { label: 'Wyślij zapas na górę', hint: '−15% ziemniaków, +7 Talonów, ×2 na 30 s', apply: G => { G.spendPct(0.15); G.addTalons(7); G.boost(2, 30); return 'Kapsuła wróciła z podziękowaniami i talonami. Kosmonauci mają teraz zapas na pół roku.'; } },
        { label: 'Zbadaj próbki na Ziemi', hint: 'Natychmiast +90 s produkcji', apply: G => { G.gainSeconds(90); return 'Próbki okazały się zwykłymi ziemniakami, ale badanie zajęło tydzień i przyniosło plon.'; } }
      ] },
    { id: 'sejmik_rolniczy', title: 'Sejmik rolniczy', icon: 'people', minRegion: 8, bonusScience: 18,
      text: 'Delegaci z całego kraju chcą uchwalić nowy program nawożenia. Każdy ma inny pomysł i własną broszurę.',
      options: [
        { label: 'Przyjmij wszystkich delegatów', hint: '−10% ziemniaków, +5 Talonów', apply: G => { G.spendPct(0.10); G.addTalons(5); return 'Obrady trwały trzy dni. Uchwalono, że nawozić trzeba częściej, a naradzać się jeszcze częściej.'; } },
        { label: 'Zamknij obrady wcześnie', hint: 'Produkcja ×2,5 na 30 s', apply: G => { G.boost(2.5, 30); return 'Delegaci wrócili do domów pełni energii. W ich gospodarstwach ruszyły żniwa.'; } }
      ] },
    { id: 'konkurs_plakatu', title: 'Konkurs na najlepszy plakat', icon: 'star', minRegion: 6, bonusScience: 14,
      text: 'Zgłoszono sto plakatów, wszystkie przedstawiają ziemniaka w otoczeniu zboża i słońca.',
      options: [
        { label: 'Nagródź wszystkich', hint: '−8% ziemniaków, +4 Talony', apply: G => { G.spendPct(0.08); G.addTalons(4); return 'Wszyscy laureaci dostali po talonie. Ściany miasta pokryły plakaty, a morale wzrosło.'; } },
        { label: 'Wybierz jeden i wydrukuj', hint: 'Natychmiast +50 s produkcji', apply: G => { G.gainSeconds(50); return 'Wyróżniony plakat zawisł w każdym zakładzie. Pracownicy uśmiechają się do niego i do siebie.'; } }
      ] },
    { id: 'ostatni_telefon', title: 'Ostatni telefon przed planem', icon: 'phone', minRegion: 10, bonusScience: 28,
      text: 'Komitet dzwoni z pytaniem, czy plan na wieczność jest gotowy. Tęczówka operatora lekko drży.',
      options: [
        { label: 'Potwierdź gotowość', hint: 'Produkcja ×3 na 30 s, +2 Talony', apply: G => { G.boost(3, 30); G.addTalons(2); return 'Plan gotowy, lud gotowy, maszyny gotowe. Produkcja ×3 na 30 sekund!'; } },
        { label: 'Poproś o tydzień na dopięcie', hint: 'Natychmiast +100 s produkcji', apply: G => { G.gainSeconds(100); return 'Tydzień zamienił się w jeden dzień, a plan dopięto na ostatni guzik.'; } }
      ] }
  );

  /* ======================================================================
     NOWE PAMIĄTKI PRL-U (16, razem 24)
     ====================================================================== */
  D.RELICS.push(
    { id: 'pianino', name: 'Pianino «Calisia»', icon: 'radio', desc: 'Stoi w każdym domu kultury i nikt nie umie na nim grać.', bonus: { click: 0.15 }, bonusText: '+15% siły kliknięcia' },
    { id: 'syrenka', name: 'Syrena 105', icon: 'car', desc: 'Trzy cylindry, cztery koła, pięćdziesiąt lat wspomnień.', bonus: { prod: 0.05 }, bonusText: '+5% produkcji' },
    { id: 'zloty_medal', name: 'Złoty Medal Pracy', icon: 'medal', desc: 'Przyznawany za gaszenie pożarów i wygaszanie konfliktów.', bonus: { crisis: 0.15 }, bonusText: '+15% nagród z kryzysów' },
    { id: 'ksiazka_telefoniczna', name: 'Książka telefoniczna 1984', icon: 'book', desc: 'Pół numerów nie działa, ale czyta się świetnie.', bonus: { science: 0.08 }, bonusText: '+8% punktów nauki' },
    { id: 'plecak', name: 'Plecak «Delegacja»', icon: 'briefcase', desc: 'Zmieszczą się dwie koszule, słoik ogórków i obietnica premii.', bonus: { expedition: 0.10 }, bonusText: '+10% nagród z wypraw' },
    { id: 'pieczatka', name: 'Pieczątka zakładowa', icon: 'clipboard', desc: 'Bez niej żaden kontrakt nie jest ważny, choć i tak nikt go nie czyta.', bonus: { contract: 0.10 }, bonusText: '+10% nagród z kontraktów' },
    { id: 'kalkulator', name: 'Kalkulator «Elwro»', icon: 'chart', desc: 'Liczy szybciej niż komisja planowania, o ile nie zabraknie prądu.', bonus: { prod: 0.05 }, bonusText: '+5% produkcji' },
    { id: 'aparat', name: 'Aparat «Start»', icon: 'glass', desc: 'Zdjęcia wychodzą mgliste, zupełnie jak plany pięciolatek.', bonus: { click: 0.15 }, bonusText: '+15% siły kliknięcia' },
    { id: 'piosenka', name: 'Taśma «Piosenki dla brygad»', icon: 'radio', desc: 'Puszczana w radiowęźle, dodaje skrzydeł nawet taczkom.', bonus: { boost: 0.25 }, bonusText: '+25% czasu czynu społecznego' },
    { id: 'herbata', name: 'Herbata «Popularna»', icon: 'bottle', desc: 'Zaparzana trzy razy, za każdym razem mocniejsza i bardziej gorzka.', bonus: { zryw: 0.15 }, bonusText: '+15% wartości zrywów' },
    { id: 'szalik', name: 'Szalik kibica «Ziemniak»', icon: 'flag', desc: 'Grzeje w zimie i zagrzewa do pracy w lecie.', bonus: { zryw: 0.10 }, bonusText: '+10% wartości zrywów' },
    { id: 'lornetka', name: 'Lornetka obserwatora', icon: 'map', desc: 'Wypatruje szans tam, gdzie inni widzą tylko kolejkę.', bonus: { expedition: 0.12 }, bonusText: '+12% nagród z wypraw' },
    { id: 'notes', name: 'Notes z narad', icon: 'scroll', desc: 'Zapisano w nim wszystko, co uzgodniono, oraz kawę z drugiego śniadania.', bonus: { contract: 0.12 }, bonusText: '+12% nagród z kontraktów' },
    { id: 'mikroskop', name: 'Mikroskop szkolny', icon: 'spark', desc: 'Przez niego ziemniak wygląda jak planeta, a komitet jak problem.', bonus: { science: 0.12 }, bonusText: '+12% punktów nauki' },
    { id: 'order', name: 'Order Ziemniaka', icon: 'star', desc: 'Najwyższe odznaczenie za wkład w produkcję skrobi.', bonus: { prod: 0.08 }, bonusText: '+8% produkcji' },
    { id: 'zegar', name: 'Zegar ścienny «Mera»', icon: 'clock', desc: 'Spieszy się o pięć minut, żeby nikt nie musiał czekać na plan.', bonus: { boost: 0.25 }, bonusText: '+25% czasu czynu społecznego' }
  );

  /* ======================================================================
     NOWE ZADANIA DNIA (12) I PLAN TYGODNIOWY (10)
     ====================================================================== */
  D.DAILY_TASKS.push(
    { id: 'research1', name: 'Iskra wiedzy', desc: 'Zbadaj 1 technologię', icon: 'book', counter: 'research', target: 1, reward: { xp: 40, potatoesSeconds: 20 } },
    { id: 'research2', name: 'Naukowa gorączka', desc: 'Zbadaj 2 technologie', icon: 'chart', counter: 'research', target: 2, reward: { xp: 60, talons: 1 } },
    { id: 'clicks250', name: 'Rytm przodownika', desc: 'Kliknij ziemniaka 250 razy', icon: 'hammer', counter: 'clicks', target: 250, reward: { xp: 45, potatoesSeconds: 30 } },
    { id: 'clicks500', name: 'Stalowe palce', desc: 'Kliknij ziemniaka 500 razy', icon: 'hammer', counter: 'clicks', target: 500, reward: { xp: 70, talons: 1 } },
    { id: 'buildings25', name: 'Nowe brygady', desc: 'Kup 25 zakładów', icon: 'factory', counter: 'buildings', target: 25, reward: { xp: 45, potatoesSeconds: 30 } },
    { id: 'buildings50', name: 'Front robót', desc: 'Kup 50 zakładów', icon: 'factory', counter: 'buildings', target: 50, reward: { xp: 70, talons: 1 } },
    { id: 'bubbles6', name: 'Zbiórka zrywów', desc: 'Odbierz 6 zrywów regionów', icon: 'zryw', counter: 'bubbles', target: 6, reward: { xp: 45, potatoesSeconds: 25 } },
    { id: 'events2', name: 'Ważne telefony', desc: 'Rozwiąż 2 wydarzenia', icon: 'phone', counter: 'events', target: 2, reward: { xp: 55, talons: 1 } },
    { id: 'boosts2', name: 'Podwójny czyn', desc: 'Użyj Czynu społecznego 2 razy', icon: 'megaphone', counter: 'boosts', target: 2, reward: { xp: 50 } },
    { id: 'crates2', name: 'Skrzynka na dziś', desc: 'Otwórz 2 skrzynki', icon: 'box', counter: 'crates', target: 2, reward: { xp: 55 } },
    { id: 'upgrades3', name: 'Modernizacyjny zawrót głowy', desc: 'Kup 3 ulepszenia zakładów', icon: 'scroll', counter: 'upgrades', target: 3, reward: { xp: 50, potatoesSeconds: 25 } },
    { id: 'codex3', name: 'Kronika dnia', desc: 'Odblokuj 3 hasła Kodeksu', icon: 'book', counter: 'codex', target: 3, reward: { xp: 40 } }
  );

  D.WEEKLY_TASKS.push(
    { id: 'research_w', name: 'Tydzień badań', desc: 'Zbadaj 5 technologii w tym tygodniu', icon: 'book', counter: 'research', target: 5, reward: { xp: 180, talons: 2 } },
    { id: 'clicks_w', name: 'Tydzień przodownika', desc: 'Kliknij ziemniaka 1500 razy w tym tygodniu', icon: 'hammer', counter: 'clicks', target: 1500, reward: { xp: 160, potatoesSeconds: 90 } },
    { id: 'buildings_w', name: 'Plan budowy tygodnia', desc: 'Kup 200 zakładów w tym tygodniu', icon: 'factory', counter: 'buildings', target: 200, reward: { xp: 200, talons: 2 } },
    { id: 'crates_w', name: 'Magazyn w ruchu', desc: 'Otwórz 10 skrzynek w tym tygodniu', icon: 'box', counter: 'crates', target: 10, reward: { xp: 220, talons: 3 } },
    { id: 'bubbles_w', name: 'Tydzień zrywów', desc: 'Odbierz 40 zrywów regionów w tym tygodniu', icon: 'zryw', counter: 'bubbles', target: 40, reward: { xp: 200, talons: 2 } },
    { id: 'codex_w', name: 'Tydzień kronikarza', desc: 'Odblokuj 10 haseł Kodeksu w tym tygodniu', icon: 'book', counter: 'codex', target: 10, reward: { xp: 180, crateId: 'factory' } },
    { id: 'exp_w', name: 'Tydzień delegacji', desc: 'Zakończ 3 wyprawy w tym tygodniu', icon: 'briefcase', counter: 'expeditions', target: 3, reward: { xp: 220, talons: 3 } },
    { id: 'contracts_w', name: 'Tydzień kontraktów', desc: 'Zrealizuj 3 kontrakty w tym tygodniu', icon: 'clipboard', counter: 'contracts', target: 3, reward: { xp: 220, talons: 3 } },
    { id: 'ministries_w', name: 'Tydzień rządów', desc: 'Kup 2 poziomy ministerstw w tym tygodniu', icon: 'clipboard', counter: 'ministries', target: 2, reward: { xp: 240, talons: 3 } },
    { id: 'crises_w', name: 'Tydzień spokoju', desc: 'Rozwiąż 2 kryzysy w tym tygodniu', icon: 'warning', counter: 'crises', target: 2, reward: { xp: 240, talons: 3 } }
  );

  /* ======================================================================
     NOWE SYSTEMY: TECHNOLOGIE (40), WYPRAWY (12), KONTRAKTY (20)
     ====================================================================== */
  const TECH_BRANCHES = {
    rolnictwo: 'Rolnictwo', przemysl: 'Przemysł', logistyka: 'Logistyka', propaganda: 'Propaganda', kosmos: 'Kosmos'
  };
  D.TECH_BRANCHES = TECH_BRANCHES;

  D.TECHNOLOGIES = [
    { id: 'rol_1', branch: 'rolnictwo', tier: 1, name: 'Płodozmian planowy', icon: 'field', cost: 20, desc: 'Ziemniak po życie, żyto po ziemniaku, a plan zawsze na czas.', effects: { prod: 0.10 }, effect: 'Produkcja +10%' },
    { id: 'rol_2', branch: 'rolnictwo', tier: 2, name: 'Nawozy sztuczne «Azot»', icon: 'sugar', cost: 60, desc: 'Chemia wspiera bulwę. Zapach wspiera nostalgię.', effects: { prod: 0.12 }, effect: 'Produkcja +12%' },
    { id: 'rol_3', branch: 'rolnictwo', tier: 3, name: 'Zmechanizowany zbiór', icon: 'zryw', cost: 160, desc: 'Kombajn zbiera szybciej, niż komisja zdąży policzyć.', effects: { zryw: 0.15 }, effect: 'Zrywy +15%' },
    { id: 'rol_4', branch: 'rolnictwo', tier: 4, name: 'Selekcja nasion', icon: 'potato', cost: 420, desc: 'Najlepsze ziemniaki trafiają do instytutu, reszta do sklepu.', effects: { prod: 0.15, click: 0.10 }, effect: 'Produkcja +15% · Kliknięcie +10%' },
    { id: 'rol_5', branch: 'rolnictwo', tier: 5, name: 'Melioracja pól', icon: 'truck', cost: 1100, desc: 'Rowy odwadniające są tak proste, że aż piękne.', effects: { prod: 0.20 }, effect: 'Produkcja +20%' },
    { id: 'rol_6', branch: 'rolnictwo', tier: 6, name: 'Spółdzielnie specjalistyczne', icon: 'people', cost: 2800, desc: 'Każda wiosna ma swojego specjalistę od bulw.', effects: { zryw: 0.20 }, effect: 'Zrywy +20%' },
    { id: 'rol_7', branch: 'rolnictwo', tier: 7, name: 'Agrotechnika ludowa', icon: 'book', cost: 7000, desc: 'Podręcznik napisany przez tych, którzy nigdy nie wyszli z biura.', effects: { prod: 0.25 }, effect: 'Produkcja +25%' },
    { id: 'rol_8', branch: 'rolnictwo', tier: 8, name: 'Ziemniak doskonały', icon: 'star', cost: 18000, desc: 'Bulwa idealna: okrągła, tania i gotowa do planu wiecznego.', effects: { prod: 0.35, zryw: 0.25 }, effect: 'Produkcja +35% · Zrywy +25%' },

    { id: 'prz_1', branch: 'przemysl', tier: 1, name: 'Normalizacja części', icon: 'wrench', cost: 20, desc: 'Jedna śruba do wszystkiego. Oszczędność i porządek.', effects: { prod: 0.10 }, effect: 'Produkcja +10%' },
    { id: 'prz_2', branch: 'przemysl', tier: 2, name: 'Taśma produkcyjna', icon: 'factory', cost: 60, desc: 'Ruchoma taśma to wynalazek, który zmienił kadencję.', effects: { prod: 0.12 }, effect: 'Produkcja +12%' },
    { id: 'prz_3', branch: 'przemysl', tier: 3, name: 'Automatyzacja młotka', icon: 'hammer', cost: 160, desc: 'Młotek uderza sam, ale i tak trzeba go pilnować.', effects: { click: 0.15 }, effect: 'Kliknięcie +15%' },
    { id: 'prz_4', branch: 'przemysl', tier: 4, name: 'Metalurgia ziemniaka', icon: 'steel', cost: 420, desc: 'Stal z domieszką skrobi. Wytrzymałość: jedna pięciolatka.', effects: { prod: 0.18 }, effect: 'Produkcja +18%' },
    { id: 'prz_5', branch: 'przemysl', tier: 5, name: 'Kontrola jakości', icon: 'clipboard', cost: 1100, desc: 'Pieczątka „sprawdzone” przyspiesza kontrakty i uspokaja sumienie.', effects: { contractReward: 0.15 }, effect: 'Kontrakty +15%' },
    { id: 'prz_6', branch: 'przemysl', tier: 6, name: 'Piece ciągłe', icon: 'flame', cost: 2800, desc: 'Płomień nie gaśnie, zmiana nie kończy się nigdy.', effects: { prod: 0.22 }, effect: 'Produkcja +22%' },
    { id: 'prz_7', branch: 'przemysl', tier: 7, name: 'Przemysł ciężki lekkim krokiem', icon: 'mine', cost: 7000, desc: 'Wielkie maszyny, małe koszty. Głównie dzięki księgowości.', effects: { prod: 0.28 }, effect: 'Produkcja +28%' },
    { id: 'prz_8', branch: 'przemysl', tier: 8, name: 'Fabryka przyszłości', icon: 'rocket', cost: 18000, desc: 'Fabryka, która sama się modernizuje, gdy nikt nie patrzy.', effects: { prod: 0.40 }, effect: 'Produkcja +40%' },

    { id: 'log_1', branch: 'logistyka', tier: 1, name: 'Sztab wypraw', icon: 'briefcase', cost: 20, desc: 'Otwiera wyprawy delegacji. Wysyłaj towarzyszy po naukę i talony.', effects: { expeditionSpeed: 0.15 }, effect: 'Wyprawy +15% szybkości · odblokowuje wyprawy' },
    { id: 'log_2', branch: 'logistyka', tier: 2, name: 'Biuro kontraktów', icon: 'clipboard', cost: 60, desc: 'Otwiera kontrakty planowe. Papieru potrzeba dużo, ale efekt murowany.', effects: { contractReward: 0.10 }, effect: 'Kontrakty +10% · odblokowuje kontrakty' },
    { id: 'log_3', branch: 'logistyka', tier: 3, name: 'Kolej ekspresowa', icon: 'truck', cost: 160, desc: 'Wyprawy wracają szybciej, choć rozkład nadal jest tajny.', effects: { expeditionReward: 0.15 }, effect: 'Wyprawy +15% nagród' },
    { id: 'log_4', branch: 'logistyka', tier: 4, name: 'Centrum logistyczne', icon: 'chart', cost: 420, desc: 'Pozwala prowadzić drugą wyprawę jednocześnie.', effects: { expeditionSpeed: 0.20 }, effect: 'Wyprawy +20% szybkości · +1 miejsce' },
    { id: 'log_5', branch: 'logistyka', tier: 5, name: 'Formularz A-38', icon: 'scroll', cost: 1100, desc: 'Właściwy formularz skraca kontrakt o trzy tygodnie.', effects: { contractReward: 0.20 }, effect: 'Kontrakty +20%' },
    { id: 'log_6', branch: 'logistyka', tier: 6, name: 'Magazyny centralne', icon: 'box', cost: 2800, desc: 'Wszystko jest, tylko trzeba znaleźć półkę.', effects: { expeditionReward: 0.20 }, effect: 'Wyprawy +20% nagród' },
    { id: 'log_7', branch: 'logistyka', tier: 7, name: 'Transport kosmiczny', icon: 'satellite', cost: 7000, desc: 'Trzecia wyprawa jednocześnie. Koszty? Plan przewidział.', effects: { expeditionSpeed: 0.25, prod: 0.10 }, effect: 'Wyprawy +25% szybkości · +1 miejsce · Produkcja +10%' },
    { id: 'log_8', branch: 'logistyka', tier: 8, name: 'Plan logistyczny wieczny', icon: 'star', cost: 18000, desc: 'Wyprawy i kontrakty płacą jak nigdy dotąd.', effects: { expeditionReward: 0.30, contractReward: 0.30 }, effect: 'Wyprawy +30% · Kontrakty +30% nagród' },

    { id: 'prop_1', branch: 'propaganda', tier: 1, name: 'Instytut propagandy', icon: 'megaphone', cost: 20, desc: 'Otwiera ministerstwa. Plakat mówi prawdę, nawet gdy nikt jej nie widzi.', effects: { science: 0.10 }, effect: 'Nauka +10% · odblokowuje ministerstwa' },
    { id: 'prop_2', branch: 'propaganda', tier: 2, name: 'Plakat wielkoformatowy', icon: 'banner', cost: 60, desc: 'Wisi nad każdą bramą zakładu i patrzy na każde kliknięcie.', effects: { click: 0.20 }, effect: 'Kliknięcie +20%' },
    { id: 'prop_3', branch: 'propaganda', tier: 3, name: 'Radio zakładowe', icon: 'radio', cost: 160, desc: 'Muzyka, komunikaty i odrobina nauki między jedną a drugą pieśnią.', effects: { science: 0.15 }, effect: 'Nauka +15%' },
    { id: 'prop_4', branch: 'propaganda', tier: 4, name: 'Gazeta «Ziemniak Ludu»', icon: 'book', cost: 420, desc: 'Czytana nawet w kolejce, bo kolejka nie ma nic lepszego do roboty.', effects: { prod: 0.12 }, effect: 'Produkcja +12%' },
    { id: 'prop_5', branch: 'propaganda', tier: 5, name: 'Telewizja edukacyjna', icon: 'tv', cost: 1100, desc: 'Program o uprawie bulw nadawany w porze największej oglądalności.', effects: { science: 0.20 }, effect: 'Nauka +20%' },
    { id: 'prop_6', branch: 'propaganda', tier: 6, name: 'Festiwale pracy', icon: 'balloon', cost: 2800, desc: 'Czyn społeczny trwa dłużej, bo nikt nie chce pierwszy zejść ze sceny.', effects: { boostDuration: 0.20 }, effect: 'Czyn +20% czasu' },
    { id: 'prop_7', branch: 'propaganda', tier: 7, name: 'Kult przodownika', icon: 'medal', cost: 7000, desc: 'Przodownik uśmiecha się z każdej ściany i z każdego formularza.', effects: { science: 0.25, click: 0.20 }, effect: 'Nauka +25% · Kliknięcie +20%' },
    { id: 'prop_8', branch: 'propaganda', tier: 8, name: 'Propaganda doskonała', icon: 'megaphone', cost: 18000, desc: 'Nikt już nie wie, gdzie kończy się plan, a zaczyna prawda.', effects: { prod: 0.25, science: 0.30 }, effect: 'Produkcja +25% · Nauka +30%' },

    { id: 'kos_1', branch: 'kosmos', tier: 1, name: 'Astronomia ziemniaczana', icon: 'star', cost: 20, desc: 'Nocne niebo nad plantacją pełne jest bulw i pytań.', effects: { science: 0.12 }, effect: 'Nauka +12%' },
    { id: 'kos_2', branch: 'kosmos', tier: 2, name: 'Rakieta «Bulwa-2»', icon: 'rocket', cost: 60, desc: 'Dwa stopnie, jeden ziemniak, nieskończone ambicje.', effects: { prod: 0.12 }, effect: 'Produkcja +12%' },
    { id: 'kos_3', branch: 'kosmos', tier: 3, name: 'Kapsuła powrotna', icon: 'satellite', cost: 160, desc: 'Wyprawy wracają szybciej, choć lądują zawsze w tym samym kartoflisku.', effects: { expeditionSpeed: 0.15 }, effect: 'Wyprawy +15% szybkości' },
    { id: 'kos_4', branch: 'kosmos', tier: 4, name: 'Stacja orbitalna', icon: 'station', cost: 420, desc: 'Orbita staje się drugim domem brygady.', effects: { prod: 0.18, zryw: 0.15 }, effect: 'Produkcja +18% · Zrywy +15%' },
    { id: 'kos_5', branch: 'kosmos', tier: 5, name: 'Żywność liofilizowana', icon: 'potato', cost: 1100, desc: 'Ziemniak w proszku, który smakuje jak wspomnienie ziemniaka.', effects: { science: 0.20 }, effect: 'Nauka +20%' },
    { id: 'kos_6', branch: 'kosmos', tier: 6, name: 'Stocznia gwiezdna', icon: 'ship', cost: 2800, desc: 'Pozwala prowadzić kolejną wyprawę jednocześnie.', effects: { prod: 0.22 }, effect: 'Produkcja +22% · +1 miejsce na wyprawę' },
    { id: 'kos_7', branch: 'kosmos', tier: 7, name: 'Sztab kryzysowy orbity', icon: 'warning', cost: 7000, desc: 'Kryzysy są rozwiązywane szybciej i lepiej nagradzane.', effects: { prod: 0.30, crisisReward: 0.20 }, effect: 'Produkcja +30% · Kryzysy +20%' },
    { id: 'kos_8', branch: 'kosmos', tier: 8, name: 'Teoria ziemsko-galektyczna', icon: 'station', cost: 18000, desc: 'Wszystko jest ziemniakiem, tylko niektóre rzeczy jeszcze o tym nie wiedzą.', effects: { prod: 0.50, science: 0.30, click: 0.30 }, effect: 'Produkcja +50% · Nauka +30% · Kliknięcie +30%' }
  ];

  D.EXPEDITIONS = [
    { id: 'targi_poznanskie', name: 'Targi Poznańskie', icon: 'store', minRegion: 0, duration: 60, costSeconds: 45, potatoSeconds: 90, science: 14, talons: 0,
      desc: 'Wyjazd na targi, gdzie wszystko jest „na miejscu” i prawie nic nie działa.' },
    { id: 'wizytacja_pgr', name: 'Wizytacja PGR', icon: 'truck', minRegion: 1, duration: 180, costSeconds: 120, potatoSeconds: 240, science: 28, talons: 0,
      desc: 'Sprawdź, dlaczego sąsiedni PGR zawsze ma lepsze ziemniaki i gorsze drogi.' },
    { id: 'delegacja_slask', name: 'Delegacja na Śląsk', icon: 'mine', minRegion: 2, duration: 300, costSeconds: 200, potatoSeconds: 420, science: 45, talons: 1,
      desc: 'Zjazd pod ziemię i wymiana doświadczeń z brygadą «Barbara».' },
    { id: 'rejs_baltyk', name: 'Rejs po Bałtyku', icon: 'ship', minRegion: 3, duration: 480, costSeconds: 300, potatoSeconds: 700, science: 70, talons: 1,
      desc: 'Statek «Błyskawica» płynie po śledzie i inspiracje.' },
    { id: 'wyprawa_tatry', name: 'Wyprawa w Tatry', icon: 'cheese', minRegion: 4, duration: 720, costSeconds: 450, potatoSeconds: 1100, science: 105, talons: 2,
      desc: 'Oscypki, góralski wiatr i smok, który tym razem nie był głodny.' },
    { id: 'misja_orbita', name: 'Misja «Orbita»', icon: 'satellite', minRegion: 5, duration: 1080, costSeconds: 650, potatoSeconds: 1700, science: 160, talons: 3,
      desc: 'Lot wokół planety z ziemniakiem w ładowni i planem w kieszeni.' },
    { id: 'dolina_lotnicza', name: 'Przelot nad Doliną', icon: 'rocket', minRegion: 6, duration: 1500, costSeconds: 900, potatoSeconds: 2500, science: 240, talons: 4,
      desc: 'Odrzutowiec «Iskra» zabiera delegację na lot szkoleniowy.' },
    { id: 'szlak_chmielowy', name: 'Szlak chmielowy', icon: 'bottle', minRegion: 7, duration: 2100, costSeconds: 1250, potatoSeconds: 3600, science: 360, talons: 5,
      desc: 'Degustacja w browarze «Lubelski» połączona z badaniami terenowymi.' },
    { id: 'kujawskie_zupy', name: 'Kujawskie żupy', icon: 'mine', minRegion: 8, duration: 2700, costSeconds: 1600, potatoSeconds: 4800, science: 520, talons: 7,
      desc: 'Wyprawa po sól i papier. Głównie po papier.' },
    { id: 'puszcza_podlaska', name: 'Ekspedycja w Puszczę', icon: 'field', minRegion: 9, duration: 3600, costSeconds: 2100, potatoSeconds: 6400, science: 760, talons: 9,
      desc: 'Badania przyrodnicze w Puszczy Białowieskiej. Uwaga na żubry i komisje.' },
    { id: 'odra_energia', name: 'Rejs po Odrze', icon: 'spark', minRegion: 10, duration: 4800, costSeconds: 2800, potatoSeconds: 8600, science: 1100, talons: 12,
      desc: 'Elektrownia «Opole» wysyła delegację na objazd energetyczny.' },
    { id: 'galaktyczna_ekspedycja', name: 'Ekspedycja galaktyczna', icon: 'star', minRegion: 11, duration: 7200, costSeconds: 4200, potatoSeconds: 13000, science: 1800, talons: 18,
      desc: 'Za portalem «Ziemniak-∞» czeka pole, które nigdy się nie kończy.' }
  ];

  D.CONTRACTS = [
    { id: 'dostawa_cegiel', name: 'Dostawa cegieł', icon: 'factory', minRegion: 1, metric: 'buildings', target: 15, desc: 'Kup 15 zakładów w ramach kontraktu.', reward: { science: 24, potatoesSeconds: 60 } },
    { id: 'pilny_telefon', name: 'Pilny telefon', icon: 'phone', minRegion: 1, metric: 'events', target: 1, desc: 'Rozwiąż 1 wydarzenie z komitetu.', reward: { science: 22, potatoesSeconds: 45 } },
    { id: 'zryw_poranny', name: 'Zryw poranny', icon: 'zryw', minRegion: 1, metric: 'bubbles', target: 5, desc: 'Odbierz 5 zrywów regionów.', reward: { science: 24, potatoesSeconds: 60 } },
    { id: 'modernizacja_linii', name: 'Modernizacja linii', icon: 'scroll', minRegion: 2, metric: 'upgrades', target: 2, desc: 'Kup 2 ulepszenia zakładów.', reward: { science: 32, potatoesSeconds: 75 } },
    { id: 'skrzynki_zakladowe', name: 'Skrzynki zakładowe', icon: 'box', minRegion: 2, metric: 'crates', target: 2, desc: 'Otwórz 2 skrzynki.', reward: { science: 26, potatoesSeconds: 60 } },
    { id: 'szkolenie_brygady', name: 'Szkolenie brygady', icon: 'book', minRegion: 2, metric: 'research', target: 1, desc: 'Zbadaj 1 technologię.', reward: { science: 30, potatoesSeconds: 60 } },
    { id: 'klikacz_etatowy', name: 'Klikacz etatowy', icon: 'hammer', minRegion: 2, metric: 'clicks', target: 300, desc: 'Kliknij ziemniaka 300 razy.', reward: { science: 36, potatoesSeconds: 75 } },
    { id: 'ekspedycja_kontraktowa', name: 'Ekspedycja kontraktowa', icon: 'briefcase', minRegion: 3, metric: 'expeditions', target: 1, desc: 'Zakończ i odbierz 1 wyprawę.', reward: { science: 38, potatoesSeconds: 90, talons: 1 } },
    { id: 'front_robot', name: 'Front robót', icon: 'truck', minRegion: 3, metric: 'buildings', target: 60, desc: 'Kup 60 zakładów.', reward: { science: 65, potatoesSeconds: 120, talons: 1 } },
    { id: 'telefon_bez_przerwy', name: 'Telefon bez przerwy', icon: 'phone', minRegion: 4, metric: 'events', target: 4, desc: 'Rozwiąż 4 wydarzenia.', reward: { science: 78, potatoesSeconds: 150, talons: 1 } },
    { id: 'lawina_zrywow', name: 'Lawina zrywów', icon: 'zryw', minRegion: 4, metric: 'bubbles', target: 20, desc: 'Odbierz 20 zrywów regionów.', reward: { science: 82, potatoesSeconds: 150, talons: 1 } },
    { id: 'modernizacja_zakladow', name: 'Modernizacja zakładów', icon: 'scroll', minRegion: 5, metric: 'upgrades', target: 4, desc: 'Kup 4 ulepszenia zakładów.', reward: { science: 96, potatoesSeconds: 180, talons: 1 } },
    { id: 'magazyn_pelny', name: 'Magazyn pełny', icon: 'box', minRegion: 5, metric: 'crates', target: 6, desc: 'Otwórz 6 skrzynek.', reward: { science: 88, potatoesSeconds: 180, talons: 1 } },
    { id: 'naukowa_ofensywa', name: 'Naukowa ofensywa', icon: 'chart', minRegion: 6, metric: 'research', target: 3, desc: 'Zbadaj 3 technologie.', reward: { science: 110, potatoesSeconds: 210, talons: 1 } },
    { id: 'klikacz_absolutny', name: 'Klikacz absolutny', icon: 'hammer', minRegion: 6, metric: 'clicks', target: 1200, desc: 'Kliknij ziemniaka 1200 razy.', reward: { science: 150, potatoesSeconds: 260, talons: 2 } },
    { id: 'wielka_wyprawa', name: 'Wielka wyprawa', icon: 'briefcase', minRegion: 7, metric: 'expeditions', target: 2, desc: 'Zakończ i odbierz 2 wyprawy.', reward: { science: 140, potatoesSeconds: 240, talons: 2 } },
    { id: 'budowa_pieciolatki', name: 'Budowa pięciolatki', icon: 'factory', minRegion: 8, metric: 'buildings', target: 250, desc: 'Kup 250 zakładów.', reward: { science: 230, potatoesSeconds: 420, talons: 2 } },
    { id: 'kryzysowy_sztab', name: 'Kryzysowy sztab', icon: 'warning', minRegion: 9, metric: 'events', target: 8, desc: 'Rozwiąż 8 wydarzeń.', reward: { science: 320, potatoesSeconds: 600, talons: 3 } },
    { id: 'klikacz_galaktyczny', name: 'Klikacz galaktyczny', icon: 'hammer', minRegion: 10, metric: 'clicks', target: 2500, desc: 'Kliknij ziemniaka 2500 razy.', reward: { science: 420, potatoesSeconds: 800, talons: 4 } },
    { id: 'plan_galaktyczny', name: 'Plan galaktyczny', icon: 'star', minRegion: 11, metric: 'research', target: 6, desc: 'Zbadaj 6 technologii.', reward: { science: 560, potatoesSeconds: 1200, talons: 5 } }
  ];

  /* ======================================================================
     KRYZYSY (8), KODEKS EPOKI (40), MINISTERSTWA (12)
     ====================================================================== */
  D.CRISES = [
    { id: 'brak_wegla', title: 'Brak węgla w składnicy', icon: 'mine', minRegion: 2, duration: 180,
      text: 'Zimowe zapasy węgla zniknęły szybciej niż obietnice przedwyborcze. Kotłownia pyta, co dalej.',
      options: [
        { label: 'Sprowadź węgiel ze Śląska', hint: '−10% ziemniaków, +3 Talony', effects: { spendPct: 0.10, talons: 3, science: 15 }, result: 'Pociąg z węglem dotarł w nocy. Kotłownia oddycha, komitet śpi spokojnie.' },
        { label: 'Przestaw piece na ziemniaki', hint: 'Produkcja ×2,5 na 30 s', effects: { boostMult: 2.5, boostSeconds: 30, science: 10 }, result: 'Piece na ziemniaki grzeją jaśniej niż węgiel. Produkcja ×2,5 na 30 sekund!' }
      ] },
    { id: 'awaria_kotla', title: 'Awaria kotła centralnego', icon: 'flame', minRegion: 3, duration: 180,
      text: 'Kocioł w zakładzie zaczął syczeć złowrogo. Hydraulik mówi, że to normalne, ale on zawsze tak mówi.',
      options: [
        { label: 'Wezwij pogotowie techniczne', hint: '−12% ziemniaków, +4 Talony', effects: { spendPct: 0.12, talons: 4, science: 20 }, result: 'Ekipa wymieniła zawór i zostawiła fakturę na cztery strony.' },
        { label: 'Zakręć zawór i czekaj', hint: '65%: +40 s produkcji, 35%: −8% ziemniaków', effects: { gambleChance: 0.65, gainSeconds: 40, science: 15, penaltyPct: 0.08 }, result: 'Kocioł wytrzymał próbę. Brygada wróciła do pracy z podwójną energią.' }
      ] },
    { id: 'sabotaz', title: 'Podejrzenie sabotażu', icon: 'warning', minRegion: 4, duration: 200,
      text: 'Ktoś przesypał piasek do zbiornika paliwa. Kierownik podejrzewa konkurencyjny zakład, a może nawet księgowość.',
      options: [
        { label: 'Zwołaj komisję śledczą', hint: '−8% ziemniaków, +5 Talonów', effects: { spendPct: 0.08, talons: 5, science: 25 }, result: 'Komisja znalazła winnego po trzech dniach. Był to oczywiście stażysta.' },
        { label: 'Wzmocnij ochronę', hint: 'Produkcja ×3 na 25 s', effects: { boostMult: 3, boostSeconds: 25, science: 20 }, result: 'Nowy portier z byłej milicji pilnuje zakładu jak oka w głowie.' }
      ] },
    { id: 'powodz', title: 'Wielka woda w piwnicy', icon: 'anchor', minRegion: 5, duration: 210,
      text: 'Rzeka wystąpiła z brzegów i zalała magazyn. Ziemniaki pływają, a komisja liczy straty.',
      options: [
        { label: 'Zorganizuj worki z piaskiem', hint: '−12% ziemniaków, +4 Talony', effects: { spendPct: 0.12, talons: 4, science: 22 }, result: 'Worki postawiono w porę. Magazyn ocalał, a brygada dostała pochwałę.' },
        { label: 'Wypompuj wodę nocą', hint: 'Produkcja ×2,5 na 35 s', effects: { boostMult: 2.5, boostSeconds: 35, science: 22 }, result: 'Pompy pracowały do rana. Zmęczeni ludzie i suche ziemniaki to dobry plan.' }
      ] },
    { id: 'kolejka_papieru', title: 'Kolejka po papier', icon: 'queue', minRegion: 3, duration: 180,
      text: 'Przed sklepem stoi tłum. Ludzie twierdzą, że przyszli po papier, ale nikt nie widział dostawy.',
      options: [
        { label: 'Wydziel papier z zapasów zakładu', hint: '−8% ziemniaków, +3 Talony', effects: { spendPct: 0.08, talons: 3, science: 12 }, result: 'Zakład oddał część zapasów. Kolejka zniknęła w mgnieniu oka.' },
        { label: 'Ogłoś, że papier będzie jutro', hint: 'Natychmiast +30 s produkcji', effects: { gainSeconds: 30, science: 10 }, result: 'Wszyscy wrócili do pracy z nadzieją, że jutro naprawdę będzie papier.' }
      ] },
    { id: 'awaria_rafinerii', title: 'Pożar w rafinerii', icon: 'flame', minRegion: 6, duration: 210,
      text: 'Nad rafinerią «Płomień» strzelają iskry. Straż zakładowa ma jeden wąż i wielkie serce.',
      options: [
        { label: 'Zamknij instalację i wezwij straż', hint: '−12% ziemniaków, +6 Talonów', effects: { spendPct: 0.12, talons: 6, science: 40 }, result: 'Pożar ugaszono, zanim zdążył dotrzeć do gazet. Straty są, ale mniejsze niż w prasie.' },
        { label: 'Wypuść parę przez zawory', hint: '70%: +60 s produkcji, 30%: −10% ziemniaków', effects: { gambleChance: 0.7, gainSeconds: 60, science: 35, penaltyPct: 0.10 }, result: 'Manewr się udał. Płomień wrócił do normy, a rafineria bije rekordy.' }
      ] },
    { id: 'brak_pradu', title: 'Blackout w województwie', icon: 'spark', minRegion: 8, duration: 240,
      text: 'Całe Opolskie pogrążyło się w ciemności. Zakładowy agregat ma paliwo, ale ktoś znowu zgubił kluczyk.',
      options: [
        { label: 'Uruchom agregat siłą woli', hint: '−10% ziemniaków, +7 Talonów, ×2 na 30 s', effects: { spendPct: 0.10, talons: 7, boostMult: 2, boostSeconds: 30, science: 50 }, result: 'Agregat ruszył po dziesięciu minutach. Prąd wrócił, a z nim wilgotne ręce i uśmiechy.' },
        { label: 'Pracuj przy świeczkach', hint: 'Natychmiast +80 s produkcji', effects: { gainSeconds: 80, science: 40 }, result: 'Świeczki dodały zakładowi nastroju. Produkcja przez chwilę była wręcz romantyczna.' }
      ] },
    { id: 'awaria_portalu', title: 'Niestabilność portalu', icon: 'star', minRegion: 11, duration: 240,
      text: 'Portal «Ziemniak-∞» migocze. Ziemniaki pojawiają się i znikają, jakby same nie wiedziały, po której stronie planu są.',
      options: [
        { label: 'Stabilizuj pole ziemniakiem', hint: '−15% ziemniaków, +10 Talonów', effects: { spendPct: 0.15, talons: 10, science: 120 }, result: 'Portal uspokoił się po wrzuceniu do niego wzorcowego ziemniaka z instytutu.' },
        { label: 'Zbierz nadwyżkę zanim zniknie', hint: '75%: +150 s produkcji, 25%: −12% ziemniaków', effects: { gambleChance: 0.75, gainSeconds: 150, science: 90, penaltyPct: 0.12 }, result: 'Nadwyżka trafiła do magazynu, a portal mrugnął z uznaniem.' }
      ] }
  ];

  D.CODEX = [
    { id: 'poczatek_planu', name: 'Pierwszy ziemniak planu', category: 'Historia', icon: 'potato', desc: 'Kadencja rozpoczęta od jednego ziemniaka i wielkich obietnic.', condition: { type: 'region', id: 'mazowsze' }, bonus: { prod: 0.005, bonusText: 'Produkcja +0,5%' } },
    { id: 'pierwsza_spoldzielnia', name: 'Spółdzielnia Rolna', category: 'Historia', icon: 'field', desc: 'Pierwszy zakład nowej epoki. Każdy towarzysz dostał równe dwa kartofle.', condition: { type: 'building', id: 'spoldzielnia', count: 1 }, bonus: { prod: 0.005, bonusText: 'Produkcja +0,5%' } },
    { id: 'pierwszy_zryw', name: 'Złota bańka zrywu', category: 'Historia', icon: 'zryw', desc: 'Podobno pierwsza bańka pojawiła się nad Mazowszem i zniknęła, zanim komisja zdążyła ją opisać.', condition: { type: 'metric', metric: 'bubbles', target: 1 }, bonus: { click: 0.01, bonusText: 'Kliknięcie +1%' } },
    { id: 'pierwsza_pieczatka', name: 'Pieczątka komitetu', category: 'Historia', icon: 'clipboard', desc: 'Bez pieczątki plan nie istnieje. Z pieczątką istnieje podwójnie.', condition: { type: 'metric', metric: 'events', target: 1 }, bonus: { prod: 0.005, bonusText: 'Produkcja +0,5%' } },
    { id: 'pierwszy_telefon', name: 'Telefon z komitetu', category: 'Historia', icon: 'phone', desc: 'Czerwony aparat na biurku dzwoni tylko wtedy, gdy trzeba podjąć decyzję.', condition: { type: 'metric', metric: 'events', target: 3 }, bonus: { science: 0.02, bonusText: 'Nauka +2%' } },
    { id: 'pierwsza_kadencja', name: 'Nowa kadencja', category: 'Historia', icon: 'mandat', desc: 'Kadencja kończy się, ale partia pamięta. Mandaty zostają na zawsze.', condition: { type: 'metric', metric: 'terms', target: 2 }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },
    { id: 'pierwsza_pieciolatka', name: 'Pięciolatka I', category: 'Historia', icon: 'scroll', desc: 'Pierwszy rozdział wielkiego planu. Kolejne pięciolatki pisano już na maszynie.', condition: { type: 'metric', metric: 'plansClaimed', target: 6 }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },
    { id: 'pierwsze_sztandary', name: 'Sztandar regionu', category: 'Historia', icon: 'banner', desc: 'Zdobywany, gdy wszystkie zakłady regionu osiągną poziom 10.', condition: { type: 'metric', metric: 'banners', target: 1 }, bonus: { zryw: 0.03, bonusText: 'Zrywy +3%' } },
    { id: 'pierwszy_sezon', name: 'Pierwszy sezon Karty Pracy', category: 'Historia', icon: 'ticket', desc: 'Karta Pracy towarzyszy każdej kadencji i nigdy nie zapomina o pieczątkach.', condition: { type: 'metric', metric: 'passTier', target: 5 }, bonus: { click: 0.02, bonusText: 'Kliknięcie +2%' } },
    { id: 'pierwsza_kolekcja', name: 'Pierwsza pamiątka PRL-u', category: 'Historia', icon: 'tv', desc: 'Maluch, Neptun albo oranżada w proszku — każda pamiątka ma swoją historię.', condition: { type: 'metric', metric: 'relics', target: 1 }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },

    { id: 'spoldzielnia_wzrost', name: 'Spółdzielnie na fali', category: 'Gospodarka', icon: 'field', desc: 'Dwadzieścia pięć spółdzielni to już nie rolnictwo, to przemysł ziemniaczany.', condition: { type: 'building', id: 'spoldzielnia', count: 25 }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },
    { id: 'cukrownia_cukier', name: 'Słodka piątka', category: 'Gospodarka', icon: 'sugar', desc: 'Cukier z buraków i ziemniaków trafiał do każdej kawiarni i na każdy festyn.', condition: { type: 'building', id: 'cukrownia', count: 10 }, bonus: { prod: 0.008, bonusText: 'Produkcja +0,8%' } },
    { id: 'mleczarnia_mleko', name: 'Mleczna droga', category: 'Gospodarka', icon: 'milk', desc: 'Mleko z Wielkopolski było gęste jak śmietana i słodkie jak obietnice.', condition: { type: 'building', id: 'mleczarnia', count: 10 }, bonus: { prod: 0.008, bonusText: 'Produkcja +0,8%' } },
    { id: 'kopalnia_wegiel', name: 'Czarny skarb Śląska', category: 'Gospodarka', icon: 'mine', desc: 'Węgiel dawał prąd, stal i dumę. Najbardziej dumna była brygada «Barbara».', condition: { type: 'building', id: 'kopalnia', count: 10 }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },
    { id: 'huta_stal', name: 'Stalowy zryw', category: 'Gospodarka', icon: 'steel', desc: 'Huta «Stalowy Zryw» wypluwała stal na traktory, statki i pomniki.', condition: { type: 'building', id: 'huta', count: 10 }, bonus: { click: 0.02, bonusText: 'Kliknięcie +2%' } },
    { id: 'maluch_motor', name: 'Mały wielki samochód', category: 'Gospodarka', icon: 'car', desc: 'Fabryka Malucha dawała narodowi cztery koła i powód do dumy.', condition: { type: 'building', id: 'maluch', count: 10 }, bonus: { prod: 0.012, bonusText: 'Produkcja +1,2%' } },
    { id: 'stocznia_kadlub', name: 'Kadłub «Błyskawicy»', category: 'Gospodarka', icon: 'ship', desc: 'Każdy kadłub ochrzczono oranżadą, bo szampana nie było w planie.', condition: { type: 'building', id: 'stocznia', count: 10 }, bonus: { prod: 0.012, bonusText: 'Produkcja +1,2%' } },
    { id: 'orbita_satelita', name: 'Ziemniak na orbicie', category: 'Gospodarka', icon: 'satellite', desc: 'Satelita «Ziemniak-1» nadawał komunikat: «Plan wykonany».', condition: { type: 'building', id: 'satelita', count: 10 }, bonus: { science: 0.03, bonusText: 'Nauka +3%' } },
    { id: 'podkarpacie_dolina', name: 'Odrzutowiec z Wisłoka', category: 'Gospodarka', icon: 'rocket', desc: 'Dolina Lotnicza «Iskra» budowała samoloty z ziemniaczanym napędem.', condition: { type: 'building', id: 'dolina', count: 10 }, bonus: { prod: 0.015, bonusText: 'Produkcja +1,5%' } },
    { id: 'galaktyka_portal', name: 'Portal nieskończoności', category: 'Gospodarka', icon: 'star', desc: 'Za portalem «Ziemniak-∞» leży pole, którego nie obejmie żaden plan.', condition: { type: 'building', id: 'portal', count: 10 }, bonus: { prod: 0.02, science: 0.03, bonusText: 'Produkcja +2% · Nauka +3%' } },

    { id: 'plakat_ziemniak', name: 'Plakat «Ziemniak Twoim Przyjacielem»', category: 'Kultura', icon: 'banner', desc: 'Wisiał w każdym zakładzie i spoglądał na każde kliknięcie.', condition: { type: 'metric', metric: 'clicks', target: 100 }, bonus: { click: 0.02, bonusText: 'Kliknięcie +2%' } },
    { id: 'gazetka_zakladowa', name: 'Gazetka zakładowa', category: 'Kultura', icon: 'book', desc: 'Donosiła o rekordach, festynach i kolejce po papier toaletowy.', condition: { type: 'metric', metric: 'clicks', target: 500 }, bonus: { click: 0.03, bonusText: 'Kliknięcie +3%' } },
    { id: 'radio_ziemniak', name: 'Radio «Ziemniak»', category: 'Kultura', icon: 'radio', desc: 'Piosenka «Oda do bulwy» leciała w każdym radiowęźle.', condition: { type: 'metric', metric: 'boosts', target: 2 }, bonus: { click: 0.02, bonusText: 'Kliknięcie +2%' } },
    { id: 'festyn_zakladowy', name: 'Festyn zakładowy', category: 'Kultura', icon: 'balloon', desc: 'Była oranżada, przeciąganie liny i talony dla zwycięzców.', condition: { type: 'metric', metric: 'events', target: 5 }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },
    { id: 'kino_objazdowe', name: 'Kino objazdowe', category: 'Kultura', icon: 'tv', desc: 'Projektor przyjeżdżał raz na kwartał i wyświetlał miłość do traktora.', condition: { type: 'metric', metric: 'crates', target: 5 }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },
    { id: 'karta_pracy_kultura', name: 'Karta Pracy na afiszu', category: 'Kultura', icon: 'ticket', desc: 'Karta Pracy stała się symbolem codziennej pracy i wiecznych pieczątek.', condition: { type: 'metric', metric: 'passTier', target: 10 }, bonus: { science: 0.03, bonusText: 'Nauka +3%' } },
    { id: 'muzeum_epoki', name: 'Muzeum minionej epoki', category: 'Kultura', icon: 'tv', desc: 'Osiem pamiątek PRL-u tworzy kolekcję, którą odwiedzają wycieczki szkolne.', condition: { type: 'metric', metric: 'relics', target: 8 }, bonus: { prod: 0.015, bonusText: 'Produkcja +1,5%' } },
    { id: 'kolekcja_pelna', name: 'Kolekcja kompletna', category: 'Kultura', icon: 'star', desc: 'Szesnaście pamiątek na półkach. Każda opowiada inną historię.', condition: { type: 'metric', metric: 'relics', target: 16 }, bonus: { prod: 0.02, bonusText: 'Produkcja +2%' } },
    { id: 'kronika_regionow', name: 'Sześć regionów w planie', category: 'Kultura', icon: 'map', desc: 'Od Bałtyku do Tatr, od Mazowsza do orbity — cała Polska w jednym planie.', condition: { type: 'metric', metric: 'regions', target: 6 }, bonus: { prod: 0.015, bonusText: 'Produkcja +1,5%' } },
    { id: 'kronika_pelna', name: 'Dwanaście regionów', category: 'Kultura', icon: 'banner', desc: 'Nawet Galaktyka ma sztandar i komitet, który czuwa nad jego praniem.', condition: { type: 'metric', metric: 'regions', target: 12 }, bonus: { prod: 0.02, bonusText: 'Produkcja +2%' } },

    { id: 'pierwsze_badanie', name: 'Sztab wypraw', category: 'Nauka', icon: 'briefcase', desc: 'Pierwsza wyprawa delegacji wyruszyła po naukę i talony.', condition: { type: 'tech', id: 'log_1' }, bonus: { science: 0.03, bonusText: 'Nauka +3%' } },
    { id: 'rolnictwo_naukowe', name: 'Płodozmian planowy', category: 'Nauka', icon: 'field', desc: 'Nauka wkroczyła na pola i od razu poczuła zapach nawozu.', condition: { type: 'tech', id: 'rol_1' }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },
    { id: 'przemysl_naukowy', name: 'Normalizacja części', category: 'Nauka', icon: 'wrench', desc: 'Jedna śruba do wszystkiego — marzenie każdego magazyniera.', condition: { type: 'tech', id: 'prz_1' }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },
    { id: 'propaganda_naukowa', name: 'Instytut propagandy', category: 'Nauka', icon: 'megaphone', desc: 'Otworzył drzwi ministerstw i serca obywateli jednym plakatem.', condition: { type: 'tech', id: 'prop_1' }, bonus: { science: 0.03, bonusText: 'Nauka +3%' } },
    { id: 'program_kosmiczny', name: 'Astronomia ziemniaczana', category: 'Nauka', icon: 'star', desc: 'Nocne niebo okazało się pełne ziemniaków i pytań.', condition: { type: 'tech', id: 'kos_1' }, bonus: { science: 0.03, bonusText: 'Nauka +3%' } },
    { id: 'wyprawa_naukowa', name: 'Pierwsza wyprawa', category: 'Nauka', icon: 'briefcase', desc: 'Delegacja wróciła z niej z notesami, nauką i lekkim przeziębieniem.', condition: { type: 'metric', metric: 'expeditions', target: 1 }, bonus: { expedition: 0.03, bonusText: 'Nagrody z wypraw +3%' } },
    { id: 'kontrakt_badawczy', name: 'Pierwszy kontrakt', category: 'Nauka', icon: 'clipboard', desc: 'Podpisany, pieczętowany i wykonany — cud epoki.', condition: { type: 'metric', metric: 'contracts', target: 1 }, bonus: { contract: 0.03, bonusText: 'Nagrody z kontraktów +3%' } },
    { id: 'kryzys_przebadany', name: 'Pierwszy kryzys', category: 'Nauka', icon: 'warning', desc: 'Każdy kryzys to lekcja. Najważniejsze, by nie powtarzać tej samej.', condition: { type: 'metric', metric: 'crises', target: 1 }, bonus: { science: 0.03, bonusText: 'Nauka +3%' } },
    { id: 'ministerstwo_nauki', name: 'Pierwsze ministerstwo', category: 'Nauka', icon: 'clipboard', desc: 'Gabinet z biurkiem, pieczątką i wielkimi planami.', condition: { type: 'metric', metric: 'ministries', target: 1 }, bonus: { prod: 0.01, bonusText: 'Produkcja +1%' } },
    { id: 'technologia_przyszlosci', name: 'Teoria ziemsko-galektyczna', category: 'Nauka', icon: 'station', desc: 'Wszystko jest ziemniakiem. Nawet galaktyka ma swoją skrobię.', condition: { type: 'tech', id: 'kos_8' }, bonus: { prod: 0.025, science: 0.05, bonusText: 'Produkcja +2,5% · Nauka +5%' } }
  ];

  D.MINISTRIES = [
    { id: 'rolnictwo', name: 'Ministerstwo Rolnictwa', icon: 'field', max: 10, baseTalons: 3, baseScience: 60, desc: 'Dba, by każda grządka miała swój plan i swojego kontrolera.', effect: '+8% produkcji za poziom' },
    { id: 'przemysl', name: 'Ministerstwo Przemysłu', icon: 'factory', max: 10, baseTalons: 4, baseScience: 90, desc: 'Ciężki przemysł, lekkie pióro i ciężka pieczątka.', effect: '+10% produkcji za poziom' },
    { id: 'nauka', name: 'Ministerstwo Nauki', icon: 'book', max: 10, baseTalons: 3, baseScience: 80, desc: 'Finansuje badania i pilnuje, by wyniki były zgodne z planem.', effect: '+12% punktów nauki za poziom' },
    { id: 'propaganda', name: 'Ministerstwo Propagandy', icon: 'megaphone', max: 10, baseTalons: 3, baseScience: 70, desc: 'Plakaty, hasła i uśmiechnięte twarze na każdym rogu.', effect: '+12% siły kliknięcia za poziom' },
    { id: 'logistyka', name: 'Ministerstwo Logistyki', icon: 'truck', max: 10, baseTalons: 4, baseScience: 85, desc: 'Wie, gdzie leży każdy ziemniak, nawet ten jeszcze nieurodzony.', effect: '+8% wartości zrywów za poziom' },
    { id: 'planowanie', name: 'Ministerstwo Planowania', icon: 'scroll', max: 10, baseTalons: 4, baseScience: 100, desc: 'Układa pięciolatki w wieżę i modli się, żeby się nie przewróciła.', effect: '+10% nagród z kontraktów za poziom' },
    { id: 'dyplomacja', name: 'Ministerstwo Dyplomacji', icon: 'briefcase', max: 5, baseTalons: 5, baseScience: 130, desc: 'Wysyła delegacje tam, gdzie można coś załatwić albo przynajmniej zwiedzić.', effect: '+10% nagród z wypraw za poziom' },
    { id: 'bezpieczenstwo', name: 'Ministerstwo Bezpieczeństwa', icon: 'warning', max: 5, baseTalons: 5, baseScience: 140, desc: 'Kryzysy gasi szybciej niż komitet zdąży zwołać naradę.', effect: '+15% nagród z kryzysów, −10% strat za poziom' },
    { id: 'kultura', name: 'Ministerstwo Kultury', icon: 'banner', max: 10, baseTalons: 3, baseScience: 110, desc: 'Dba o to, by Kodeks epoki był czytany i odpowiednio oprawiony.', effect: '+10% premii z Kodeksu za poziom' },
    { id: 'edukacja', name: 'Ministerstwo Edukacji', icon: 'chart', max: 10, baseTalons: 3, baseScience: 95, desc: 'Uczy, że ziemniak jest nie tylko pokarmem, ale i ideą.', effect: '+8% nauki i −3% kosztów badań za poziom' },
    { id: 'kosmos', name: 'Ministerstwo Kosmosu', icon: 'rocket', max: 10, baseTalons: 5, baseScience: 160, desc: 'Nadzoruje rakiety, stacje i portale. Głównie nadzoruje.', effect: '+5% szybkości wypraw i +5% produkcji za poziom' },
    { id: 'centrala', name: 'Centrala Zaopatrzenia', icon: 'box', max: 10, baseTalons: 4, baseScience: 120, desc: 'Wszystko jest, tylko trzeba wiedzieć, gdzie i za ile.', effect: '+3% wszystkich nagród za poziom' }
  ];

  AK.DATA = D;
})();
