/* ChemioMistrz — dane edukacyjne: 118 pierwiastków, 69 związków, tryby i osiągnięcia */
(function () {
  'use strict';

  const CATEGORIES = {
    alkali:     { name: 'Metale alkaliczne',          color: '#f87171' },
    alkaline:   { name: 'Metale ziem alkalicznych',   color: '#fb923c' },
    transition: { name: 'Metale przejściowe',         color: '#fbbf24' },
    post:       { name: 'Metale po przejściowych',    color: '#38bdf8' },
    metalloid:  { name: 'Metaloidy',                  color: '#2dd4bf' },
    nonmetal:   { name: 'Niemetale',                  color: '#4ade80' },
    halogen:    { name: 'Halogeny',                   color: '#a3e635' },
    noble:      { name: 'Gazy szlachetne',            color: '#a78bfa' },
    lanthanide: { name: 'Lantanowce',                 color: '#f472b6' },
    actinide:   { name: 'Aktynowce',                  color: '#e879f9' }
  };

  /* [Z, symbol, nazwa PL, masa (liczba lub "[izotop]"), kategoria, elektroujemność, rok odkrycia (null = starożytność), ciekawostka] */
  const RAW = [
    [1, 'H', 'Wodór', 1.008, 'nonmetal', 2.20, 1766, 'Najlżejszy pierwiastek — paliwo gwiazd i przyszłość energetyki. Woda to jego największy ziemski magazyn.'],
    [2, 'He', 'Hel', 4.0026, 'noble', null, 1868, 'Nie reaguje z niczym — dlatego napełnia balony i chłodzi magnesy rezonansu magnetycznego (MRI).'],
    [3, 'Li', 'Lit', 6.94, 'alkali', 0.98, 1817, 'Najlżejszy metal. Ogniwa litowo-jonowe zasilają telefony i samochody elektryczne.'],
    [4, 'Be', 'Beryl', 9.0122, 'alkaline', 1.57, 1798, 'Lekki i sztywny, ale toksyczny. Stosowany w stopach oraz jako okienka rentgenowskie.'],
    [5, 'B', 'Bor', 10.81, 'metalloid', 2.04, 1808, 'Metaloid, który wzmacnia szkło borokrzemowe i jest niezbędny roślinom do transportu cukrów.'],
    [6, 'C', 'Węgiel', 12.011, 'nonmetal', 2.55, null, 'Podstawa chemii organicznej. Występuje jako grafit, diament, fulereny i grafen.'],
    [7, 'N', 'Azot', 14.007, 'nonmetal', 3.04, 1772, 'Stanowi około 78% powietrza. Jego związki są niezbędne dla białek i DNA.'],
    [8, 'O', 'Tlen', 15.999, 'nonmetal', 3.44, 1774, 'Niezbędny do oddychania i spalania; stanowi około 21% atmosfery i większość masy wody.'],
    [9, 'F', 'Fluor', 18.998, 'halogen', 3.98, 1886, 'Najbardziej elektroujemny i reaktywny niemetal. W pastach chroni szkliwo zębów.'],
    [10, 'Ne', 'Neon', 20.180, 'noble', null, 1898, 'Daje pomarańczowo-czerwony blask reklam świetlnych; praktycznie nie tworzy związków.'],
    [11, 'Na', 'Sód', 22.990, 'alkali', 0.93, 1807, 'Reaguje gwałtownie z wodą. W organizmie odpowiada za przewodzenie impulsów nerwowych.'],
    [12, 'Mg', 'Magnez', 24.305, 'alkaline', 1.31, 1755, 'Pali się oślepiająco białym płomieniem; chlorofil zawiera go w swoim centrum.'],
    [13, 'Al', 'Glin', 26.982, 'post', 1.61, 1825, 'Najobficiej występujący metal w skorupie ziemskiej; lekki i odporny na korozję.'],
    [14, 'Si', 'Krzem', 28.085, 'metalloid', 1.90, 1824, 'Fundament elektroniki — z jego tlenku powstają chipsy, ogniwa słoneczne i szkło.'],
    [15, 'P', 'Fosfor', 30.974, 'nonmetal', 2.19, 1669, 'Występuje w zapałkach, nawozach i kościach. Biały fosfor świeci w ciemności i jest silnie trujący.'],
    [16, 'S', 'Siarka', 32.06, 'nonmetal', 2.58, null, 'Żółty niemetal znany od starożytności; składnik białek i kwasu siarkowego(VI).'],
    [17, 'Cl', 'Chlor', 35.45, 'halogen', 3.16, 1774, 'Żółtozielony, duszący gaz. W połączeniu z sodem tworzy sól kuchenną.'],
    [18, 'Ar', 'Argon', 39.948, 'noble', null, 1894, 'Najobficiej występujący gaz szlachetny w powietrzu; wypełnia żarówki i chroni spoiny przed utlenianiem.'],
    [19, 'K', 'Potas', 39.098, 'alkali', 0.82, 1807, 'Reaguje z wodą gwałtowniej niż sód; niezbędny dla pracy mięśni i nerwów.'],
    [20, 'Ca', 'Wapń', 40.078, 'alkaline', 1.00, 1808, 'Budulec kości i skał (wapień, marmur). Jego związki są podstawą cementu.'],
    [21, 'Sc', 'Skand', 44.956, 'transition', 1.36, 1879, 'Lekki metal przejściowy; dodawany do stopów aluminium zwiększa ich wytrzymałość.'],
    [22, 'Ti', 'Tytan', 47.867, 'transition', 1.54, 1791, 'Wytrzymały i odporny na korozję — stosowany w implantach, samolotach i jako biały pigment.'],
    [23, 'V', 'Wanad', 50.942, 'transition', 1.63, 1801, 'Nadaje stali stopowej wytrzymałość; jego związki barwią szkło na niebiesko i zielono.'],
    [24, 'Cr', 'Chrom', 51.996, 'transition', 1.66, 1797, 'Pierwiastek, który nadaje stali nierdzewnej odporność na korozję; jego związki mają jaskrawe barwy.'],
    [25, 'Mn', 'Mangan', 54.938, 'transition', 1.55, 1774, 'Niezbędny do produkcji stali; w organizmie jest składnikiem enzymów chroniących przed wolnymi rodnikami.'],
    [26, 'Fe', 'Żelazo', 55.845, 'transition', 1.83, null, 'Główny składnik stali i hemoglobiny, która transportuje tlen w krwi.'],
    [27, 'Co', 'Kobalt', 58.933, 'transition', 1.88, 1735, 'Nadaje szkłu intensywny niebieski kolor; wchodzi w skład witaminy B12.'],
    [28, 'Ni', 'Nikiel', 58.693, 'transition', 1.91, 1751, 'Używany w stalach nierdzewnych i monetach; jest ferromagnetyczny i służy do produkcji baterii NiMH.'],
    [29, 'Cu', 'Miedź', 63.546, 'transition', 1.90, null, 'Doskonały przewodnik prądu; jej związki barwią płomień i patynę na zielono.'],
    [30, 'Zn', 'Cynk', 65.38, 'transition', 1.65, 1746, 'Chroni stal przed korozją (ocynkowanie); niezbędny składnik wielu enzymów.'],
    [31, 'Ga', 'Gal', 69.723, 'post', 1.81, 1875, 'Topi się w dłoni (około 30°C). Wchodzi w skład półprzewodników, np. azotku galu w diodach LED.'],
    [32, 'Ge', 'German', 72.630, 'metalloid', 2.01, 1886, 'Półprzewodnik stosowany w światłowodach i kamerach termowizyjnych; pierwszy tranzystor był germanowy.'],
    [33, 'As', 'Arsen', 74.922, 'metalloid', 2.18, 1250, 'Silnie trujący metaloid; jego związki od wieków służyły jako trutki na szczury.'],
    [34, 'Se', 'Selen', 78.971, 'nonmetal', 2.55, 1817, 'W śladowych ilościach niezbędny organizmowi, w nadmiarze toksyczny. Wykorzystywany w kserokopiarkach.'],
    [35, 'Br', 'Brom', 79.904, 'halogen', 2.96, 1826, 'Jedyny niemetal, który w temperaturze pokojowej jest cieczą. Ma intensywny, drażniący zapach.'],
    [36, 'Kr', 'Krypton', 83.798, 'noble', 3.00, 1898, 'Gaz szlachetny stosowany w wydajnych lampach błyskowych i laserach.'],
    [37, 'Rb', 'Rubid', 85.468, 'alkali', 0.82, 1861, 'Miękki, bardzo reaktywny metal; jego atomy posłużyły do budowy pierwszych zegarów atomowych.'],
    [38, 'Sr', 'Stront', 87.62, 'alkaline', 0.95, 1790, 'Jego sole barwią fajerwerki na karmazynowo-czerwono.'],
    [39, 'Y', 'Itr', 88.906, 'transition', 1.22, 1794, 'Składnik ekranów lamp kineskopowych i nadprzewodników wysokotemperaturowych.'],
    [40, 'Zr', 'Cyrkon', 91.224, 'transition', 1.33, 1789, 'Odporny na korozję i dobrze pochłania neutrony — stosowany w reaktorach jądrowych i implantach.'],
    [41, 'Nb', 'Niob', 92.906, 'transition', 1.60, 1801, 'Składnik nadprzewodzących stopów używanych w magnesach akceleratorów i aparatury MRI.'],
    [42, 'Mo', 'Molibden', 95.95, 'transition', 2.16, 1781, 'Ma bardzo wysoką temperaturę topnienia; niezbędny w enzymach wiążących azot u roślin.'],
    [43, 'Tc', 'Technet', '[98]', 'transition', 1.90, 1937, 'Pierwszy sztucznie wytworzony pierwiastek; izotop Tc-99m jest powszechnie używany w diagnostyce medycznej.'],
    [44, 'Ru', 'Ruten', 101.07, 'transition', 2.20, 1844, 'Utwardza stopy platyny i palladu; katalizator w wielu procesach przemysłowych.'],
    [45, 'Rh', 'Rod', 102.91, 'transition', 2.28, 1803, 'Jeden z najdroższych metali; kluczowy składnik katalizatorów samochodowych.'],
    [46, 'Pd', 'Pallad', 106.42, 'transition', 2.20, 1802, 'Doskonale absorbuje wodór i przyspiesza reakcje chemiczne jako katalizator.'],
    [47, 'Ag', 'Srebro', 107.87, 'transition', 1.93, null, 'Najlepszy przewodnik elektryczny i cieplny ze wszystkich pierwiastków; związki srebra działają bakteriobójczo.'],
    [48, 'Cd', 'Kadm', 112.41, 'transition', 1.69, 1817, 'Toksyczny metal stosowany w akumulatorach Ni-Cd i żółtych pigmentach.'],
    [49, 'In', 'Ind', 114.82, 'post', 1.78, 1863, 'Miękki metal, którego tlenek tworzy przezroczyste, przewodzące warstwy na ekranach dotykowych.'],
    [50, 'Sn', 'Cyna', 118.71, 'post', 1.96, null, 'Składnik brązu i lutowia; chroni stal, pokrywając puszki cienką warstwą.'],
    [51, 'Sb', 'Antymon', 121.76, 'metalloid', 2.05, null, 'Metaloid znany od starożytności; jego związki zmniejszają palność tworzyw sztucznych.'],
    [52, 'Te', 'Tellur', 127.60, 'metalloid', 2.10, 1782, 'Rzadki metaloid; poprawia obrabialność stopów i jest stosowany w ogniwach słonecznych CdTe.'],
    [53, 'I', 'Jod', 126.90, 'halogen', 2.66, 1811, 'Fioletowe kryształy i fioletowa para. Niezbędny do produkcji hormonów tarczycy.'],
    [54, 'Xe', 'Ksenon', 131.29, 'noble', 2.60, 1898, 'Używany w wydajnych lampach samochodowych i silnikach jonowych statków kosmicznych.'],
    [55, 'Cs', 'Cez', 132.91, 'alkali', 0.79, 1860, 'Bardzo reaktywny metal z grupy 1; cez definiuje jednostkę czasu — sekundę w zegarach atomowych.'],
    [56, 'Ba', 'Bar', 137.33, 'alkaline', 0.89, 1774, 'Jego sole barwią płomień na zielono; siarczan baru jest praktycznie nietoksyczny i służy jako kontrast w RTG.'],
    [57, 'La', 'Lantan', 138.91, 'lanthanide', null, 1839, 'Srebrzysty metal z grupy lantanowców; składnik stopów do akumulatorów NiMH.'],
    [58, 'Ce', 'Cer', 140.12, 'lanthanide', null, 1803, 'Najobficiej występujący lantanowiec; tlenek ceru poleruje szkło, a stop z żelazem krzesze iskry.'],
    [59, 'Pr', 'Prazeodym', 140.91, 'lanthanide', null, 1885, 'Nadaje szkłu i emaliom żółtozieloną barwę; składnik magnesów trwałych.'],
    [60, 'Nd', 'Neodym', 144.24, 'lanthanide', null, 1885, 'Neodymowe magnesy trwałe są jednymi z najsilniejszych znanych magnesów.'],
    [61, 'Pm', 'Promet', '[145]', 'lanthanide', null, 1945, 'Jedyny lantanowiec bez stabilnych izotopów; słabo świeci w ciemności i był używany w farbach luminescencyjnych.'],
    [62, 'Sm', 'Samar', 150.36, 'lanthanide', null, 1879, 'Składnik magnesów samarowo-kobaltowych odpornych na wysokie temperatury.'],
    [63, 'Eu', 'Europ', 151.96, 'lanthanide', null, 1901, 'Jego związki odpowiadają za czerwień i błękit w ekranach oraz zabezpieczenia banknotów świecące w UV.'],
    [64, 'Gd', 'Gadolin', 157.25, 'lanthanide', null, 1880, 'Silnie magnetyczny; jego związki są używane jako kontrast w badaniu MRI.'],
    [65, 'Tb', 'Terb', 158.93, 'lanthanide', null, 1843, 'Zielona luminescencja jego związków znalazła zastosowanie w lampach i ekranach.'],
    [66, 'Dy', 'Dysproz', 162.50, 'lanthanide', null, 1886, 'Dodawany do magnesów neodymowych, aby działały w wysokich temperaturach.'],
    [67, 'Ho', 'Holm', 164.93, 'lanthanide', null, 1878, 'Ma jedne z najsilniejszych właściwości magnetycznych wśród pierwiastków; używany w laserach medycznych.'],
    [68, 'Er', 'Erb', 167.26, 'lanthanide', null, 1843, 'Wzmacnia sygnały w światłowodach; różowy kolor szkła często pochodzi od erbu.'],
    [69, 'Tm', 'Tul', 168.93, 'lanthanide', null, 1879, 'Najrzadszy lantanowiec w skorupie ziemskiej; stosowany w przenośnych źródłach promieniowania.'],
    [70, 'Yb', 'Iterb', 173.05, 'lanthanide', null, 1878, 'Składnik optycznych zegarów atomowych i nowoczesnych ogniw słonecznych.'],
    [71, 'Lu', 'Lutet', 174.97, 'lanthanide', null, 1907, 'Najcięższy i najtwardszy lantanowiec; detektory z lutetem pomagają w obrazowaniu medycznym PET.'],
    [72, 'Hf', 'Hafn', 178.49, 'transition', 1.30, 1923, 'Dobrze pochłania neutrony, więc buduje pręty sterownicze reaktorów; tlenek hafnu to świetny izolator.'],
    [73, 'Ta', 'Tantal', 180.95, 'transition', 1.50, 1802, 'Odporny na kwasy i korozję; z tantalu produkuje się kondensatory w elektronice.'],
    [74, 'W', 'Wolfram', 183.84, 'transition', 2.36, 1783, 'Ma najwyższą temperaturę topnienia wśród metali (3422°C); żarnik żarówki to właśnie wolfram.'],
    [75, 'Re', 'Ren', 186.21, 'transition', 1.90, 1925, 'Jeden z najrzadszych pierwiastków w skorupie ziemskiej; wytrzymuje ekstremalne temperatury w silnikach odrzutowych.'],
    [76, 'Os', 'Osm', 190.23, 'transition', 2.20, 1803, 'Najgęstszy pierwiastek — kostka wielkości piłki tenisowej ważyłaby ponad 3 tony. Jest kruchy i bardzo twardy.'],
    [77, 'Ir', 'Iryd', 192.22, 'transition', 2.20, 1803, 'Najbardziej odporny na korozję metal; warstwa irydu w skałach pomogła odkryć zagładę dinozaurów.'],
    [78, 'Pt', 'Platyna', 195.08, 'transition', 2.28, 1735, 'Cenny, mało reaktywny metal; katalizator w wielu reakcjach i składnik biżuterii.'],
    [79, 'Au', 'Złoto', 196.97, 'transition', 2.54, null, 'Nie utlenia się w powietrzu, dlatego od tysięcy lat służy jako ozdoba i środek płatniczy.'],
    [80, 'Hg', 'Rtęć', 200.59, 'transition', 2.00, null, 'Jedyny metal, który w temperaturze pokojowej jest cieczą. Jej pary są silnie toksyczne.'],
    [81, 'Tl', 'Tal', 204.38, 'post', 1.62, 1861, 'Silnie trujący, miękki metal; dawniej dodawany do trutek na gryzonie.'],
    [82, 'Pb', 'Ołów', 207.2, 'post', 2.33, null, 'Ciężki i miękki metal, który dobrze pochłania promieniowanie — stosowany w osłonach radiologicznych.'],
    [83, 'Bi', 'Bizmut', 208.98, 'post', 2.02, 1753, 'Nietoksyczny metal ciężki; jego kryształy mają tęczowy, schodkowy wygląd.'],
    [84, 'Po', 'Polon', '[209]', 'metalloid', 2.00, 1898, 'Odkryty przez Marię Skłodowską-Curie i nazwany na cześć Polski; silnie promieniotwórczy.'],
    [85, 'At', 'Astat', '[210]', 'halogen', 2.20, 1940, 'Najrzadszy naturalnie występujący pierwiastek; w całej skorupie ziemskiej jest go mniej niż grama.'],
    [86, 'Rn', 'Radon', '[222]', 'noble', 2.20, 1900, 'Promieniotwórczy gaz szlachetny gromadzący się w piwnicach i kopalniach; jego stężenie warto kontrolować.'],
    [87, 'Fr', 'Frans', '[223]', 'alkali', 0.70, 1939, 'Bardzo nietrwały i reaktywny metal alkaliczny; praktycznie nie występuje w przyrodzie.'],
    [88, 'Ra', 'Rad', '[226]', 'alkaline', 0.90, 1898, 'Odkryty przez Marię i Piotra Curie; przez lata świecił w farbach luminescencyjnych, zanim odkryto jego szkodliwość.'],
    [89, 'Ac', 'Aktyn', '[227]', 'actinide', null, 1899, 'Silnie promieniotwórczy metal; świeci w ciemności niebieskim blaskiem.'],
    [90, 'Th', 'Tor', 232.04, 'actinide', null, 1828, 'Powszechniejszy od uranu; potencjalne paliwo reaktorów nowej generacji.'],
    [91, 'Pa', 'Protaktyn', 231.04, 'actinide', null, 1913, 'Rzadki, promieniotwórczy aktynowiec; jeden z najrzadszych naturalnych pierwiastków.'],
    [92, 'U', 'Uran', 238.03, 'actinide', null, 1789, 'Najcięższy naturalnie występujący pierwiastek; paliwo elektrowni jądrowych i materiał do badań.'],
    [93, 'Np', 'Neptun', '[237]', 'actinide', null, 1940, 'Pierwszy syntetyczny aktynowiec, otrzymany po uranie — stąd nazwa po planecie Neptun.'],
    [94, 'Pu', 'Pluton', '[244]', 'actinide', null, 1940, 'Sztucznie otrzymany pierwiastek; zasila sondy kosmiczne (generatory RTG) i broń jądrową.'],
    [95, 'Am', 'Ameryk', '[243]', 'actinide', null, 1944, 'Sztuczny aktynowiec; izotop Am-241 znajduje się w czujkach dymu.'],
    [96, 'Cm', 'Kiur', '[247]', 'actinide', null, 1944, 'Nazwany na cześć Marii i Piotra Curie; silne źródło promieniowania alfa w badaniach kosmicznych.'],
    [97, 'Bk', 'Berkel', '[247]', 'actinide', null, 1949, 'Sztuczny aktynowiec nazwany na cześć Berkeley w Kalifornii.'],
    [98, 'Cf', 'Kaliforn', '[251]', 'actinide', null, 1950, 'Jeden z najdroższych materiałów świata; używany jako wydajne źródło neutronów.'],
    [99, 'Es', 'Einstein', '[252]', 'actinide', null, 1952, 'Nazwany na cześć Alberta Einsteina; po raz pierwszy zidentyfikowany w produktach wybuchu termojądrowego.'],
    [100, 'Fm', 'Ferm', '[257]', 'actinide', null, 1952, 'Nazwany na cześć Enrico Fermiego; otrzymywany w ilościach atomowych w reaktorach.'],
    [101, 'Md', 'Mendelew', '[258]', 'actinide', null, 1955, 'Nazwany na cześć Dymitra Mendelejewa, twórcy układu okresowego.'],
    [102, 'No', 'Nobel', '[259]', 'actinide', null, 1966, 'Nazwany na cześć Alfreda Nobla; jego odkrycie potwierdzono niemal równocześnie w Szwecji i ZSRR.'],
    [103, 'Lr', 'Lorens', '[266]', 'actinide', null, 1961, 'Nazwany na cześć Ernesta Lawrence’a, wynalazcy cyklotronu.'],
    [104, 'Rf', 'Rutherford', '[267]', 'transition', null, 1964, 'Sztuczny pierwiastek nazwany na cześć Ernesta Rutherforda, pioniera fizyki jądrowej.'],
    [105, 'Db', 'Dubn', '[268]', 'transition', null, 1967, 'Nazwany od rosyjskiego miasta Dubna, gdzie znajduje się instytut badań jądrowych.'],
    [106, 'Sg', 'Seaborg', '[269]', 'transition', null, 1974, 'Nazwany na cześć Glenna Seaborga jeszcze za jego życia — wyjątek w historii nazewnictwa.'],
    [107, 'Bh', 'Bohr', '[270]', 'transition', null, 1981, 'Nazwany na cześć Nielsa Bohra, twórcy modelu atomu.'],
    [108, 'Hs', 'Has', '[269]', 'transition', null, 1984, 'Nazwany od łacińskiej nazwy Hesji (Hassia), skąd pochodzi instytut GSI w Darmstadt.'],
    [109, 'Mt', 'Meitner', '[278]', 'transition', null, 1982, 'Nazwany na cześć Lise Meitner, współodkrywczyni rozszczepienia jądrowego.'],
    [110, 'Ds', 'Darmsztadt', '[281]', 'transition', null, 1994, 'Sztuczny pierwiastek nazwany od miasta Darmstadt w Niemczech.'],
    [111, 'Rg', 'Roentgen', '[282]', 'transition', null, 1994, 'Nazwany na cześć Wilhelma Röntgena, odkrywcy promieniowania X.'],
    [112, 'Cn', 'Kopernik', '[285]', 'transition', null, 1996, 'Nazwany na cześć Mikołaja Kopernika; wcześniej nosił tymczasową nazwę ununbium.'],
    [113, 'Nh', 'Nihon', '[286]', 'post', null, 2004, 'Nazwany od japońskiej nazwy Japonii (Nihon); odkryty w instytucie RIKEN.'],
    [114, 'Fl', 'Flerow', '[289]', 'post', null, 1998, 'Nazwany na cześć rosyjskiego fizyka Gieorgija Flerowa.'],
    [115, 'Mc', 'Moskow', '[290]', 'post', null, 2003, 'Nazwany na cześć obwodu moskiewskiego, gdzie leży Dubna.'],
    [116, 'Lv', 'Liwermor', '[293]', 'post', null, 2000, 'Nazwany na cześć Laboratorium Livermore w Kalifornii.'],
    [117, 'Ts', 'Tenez', '[294]', 'halogen', null, 2010, 'Nazwany na cześć amerykańskiego stanu Tennessee.'],
    [118, 'Og', 'Oganeson', '[294]', 'noble', null, 2002, 'Nazwany na cześć Jurija Oganiesjana, który przewidział istnienie wielu superciężkich pierwiastków.']
  ];

  const GASES = new Set([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86]);
  const LIQUIDS = new Set([35, 80]);

  const NOBLE_CORES = [
    [86, 'Rn', 86], [54, 'Xe', 54], [36, 'Kr', 36], [18, 'Ar', 18], [10, 'Ne', 10], [2, 'He', 2]
  ];
  const ORBITALS = [
    ['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6],
    ['5s', 2], ['4d', 10], ['5p', 6], ['6s', 2], ['4f', 14], ['5d', 10], ['6p', 6],
    ['7s', 2], ['5f', 14], ['6d', 10], ['7p', 6]
  ];
  const ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
  const FULL = { '1s': 2, '2s': 2, '2p': 6, '3s': 2, '3p': 6, '4s': 2, '3d': 10, '4p': 6, '5s': 2, '4d': 10, '5p': 6, '6s': 2, '4f': 14, '5d': 10, '6p': 6, '7s': 2, '5f': 14, '6d': 10, '7p': 6 };
  /* Wyjątki od reguły Madelunga (stan podstawowy atomu) */
  const CONFIG_EXCEPTIONS = {
    24: { '4s': 1, '3d': 5 },
    29: { '4s': 1, '3d': 10 },
    41: { '5s': 1, '4d': 4 },
    42: { '5s': 1, '4d': 5 },
    44: { '5s': 1, '4d': 7 },
    45: { '5s': 1, '4d': 8 },
    46: { '5s': 0, '4d': 10 },
    47: { '5s': 1, '4d': 10 },
    57: { '6s': 2, '5d': 1, '4f': 0 },
    58: { '6s': 2, '5d': 1, '4f': 1 },
    64: { '6s': 2, '5d': 1, '4f': 7 },
    78: { '6s': 1, '5d': 9, '4f': 14 },
    79: { '6s': 1, '5d': 10, '4f': 14 },
    89: { '7s': 2, '6d': 1, '5f': 0 },
    90: { '7s': 2, '6d': 2, '5f': 0 },
    91: { '7s': 2, '6d': 1, '5f': 2 },
    92: { '7s': 2, '6d': 1, '5f': 3 },
    93: { '7s': 2, '6d': 1, '5f': 4 },
    96: { '7s': 2, '6d': 1, '5f': 7 },
    103: { '7s': 2, '7p': 1, '5f': 14, '6d': 0 }
  };

  function fillOrbitals(z) {
    const occ = {};
    let left = z;
    for (const name of ORDER) {
      if (left <= 0) break;
      const take = Math.min(FULL[name], left);
      occ[name] = take;
      left -= take;
    }
    const ex = CONFIG_EXCEPTIONS[z];
    if (ex) for (const k of Object.keys(ex)) occ[k] = ex[k];
    return occ;
  }

  /* Zwraca konfigurację skróconą z rdzeniem gazu szlachetnego + listę par [orbital, liczba] */
  function electronConfig(z) {
    const occ = fillOrbitals(z);
    let core = null;
    for (const [cz, sym, ce] of NOBLE_CORES) {
      if (cz < z) { core = [cz, sym, ce]; break; }
    }
    const parts = [];
    let coreElectrons = 0;
    const coreOcc = core ? fillOrbitals(core[0]) : {};
    if (core) coreElectrons = core[2];
    for (const name of ORDER) {
      let n = occ[name] || 0;
      if (core) n -= (coreOcc[name] || 0); // gazy szlachetne nie mają wyjątków konfiguracyjnych
      if (n > 0) parts.push([name, n]);
    }
    return { core: core ? core[1] : null, parts, total: coreElectrons + parts.reduce((a, p) => a + p[1], 0) };
  }

  function configText(z) {
    const c = electronConfig(z);
    const head = c.core ? '[' + c.core + '] ' : '';
    return head + c.parts.map(p => p[0] + (p[1] > 1 ? '<sup>' + p[1] + '</sup>' : '')).join(' ');
  }

  function configPlain(z) {
    return configText(z).replace(/<[^>]+>/g, '');
  }

  function groupOf(z) {
    if (z === 1) return 1;
    if (z === 2) return 18;
    if (z <= 10) return z <= 4 ? z - 2 : z + 8;
    if (z <= 18) return z <= 12 ? z - 10 : z;
    if (z <= 36) return z - 18;
    if (z <= 54) return z - 36;
    if (z <= 56) return z - 54;
    if (z <= 71) return null; // lantanowce (blok f)
    if (z <= 86) return z - 68;
    if (z <= 88) return z - 86;
    if (z <= 103) return null; // aktynowce (blok f)
    return z - 100;
  }

  function periodOf(z) {
    if (z <= 2) return 1;
    if (z <= 10) return 2;
    if (z <= 18) return 3;
    if (z <= 36) return 4;
    if (z <= 54) return 5;
    if (z <= 86) return 6;
    return 7;
  }

  function blockOf(z, cat) {
    if (cat === 'lanthanide' || cat === 'actinide') return 'f';
    if (z === 2) return 's';
    const g = groupOf(z);
    if (g <= 2) return 's';
    if (g >= 13) return 'p';
    return 'd';
  }

  function stateOf(z) {
    if (GASES.has(z)) return 'gaz';
    if (LIQUIDS.has(z)) return 'ciecz';
    return 'ciało stałe';
  }

  const ELEMENTS = RAW.map(r => {
    const [z, symbol, name, mass, cat, en, year, fact] = r;
    const el = {
      z, symbol, name, mass, cat, en, year, fact,
      group: groupOf(z),
      period: periodOf(z),
      block: blockOf(z, cat),
      state: stateOf(z),
      config: electronConfig(z),
      configHtml: configText(z),
      search: (z + ' ' + symbol + ' ' + name).toLowerCase()
    };
    if (el.group === null) el.groupDisplay = cat === 'lanthanide' ? '3 (lantanowce)' : '3 (aktynowce)';
    else el.groupDisplay = String(el.group);
    return el;
  });
  const BY_Z = {};
  ELEMENTS.forEach(e => { BY_Z[e.z] = e; });

  /* Związki: f = wzór, n = nazwa, a = inna nazwa, c = kategoria, d = opis */
  const COMPOUND_CATS = {
    kwasy:        { name: 'Kwasy',           color: '#fb7185' },
    tlenki:       { name: 'Tlenki',          color: '#38bdf8' },
    wodorotlenki: { name: 'Wodorotlenki',    color: '#a78bfa' },
    sole:         { name: 'Sole',            color: '#fbbf24' },
    organiczne:   { name: 'Organiczne',      color: '#4ade80' },
    inne:         { name: 'Gazy i inne',     color: '#2dd4bf' }
  };

  const RAW_COMPOUNDS = [
    // Kwasy
    ['HCl', 'kwas chlorowodorowy', 'kwas solny', 'kwasy', 'Mocny kwas beztlenowy; jego wodny roztwór to kwas solny, składnik soku żołądkowego.'],
    ['H2SO4', 'kwas siarkowy(VI)', 'oleum / witriol', 'kwasy', 'Gęsta, oleista ciecz; stosowana w akumulatorach ołowiowych i przemyśle chemicznym.'],
    ['HNO3', 'kwas azotowy(V)', '', 'kwasy', 'Silny kwas i utleniacz; używany do produkcji nawozów azotowych i materiałów wybuchowych.'],
    ['H3PO4', 'kwas fosforowy(V)', '', 'kwasy', 'Średnio mocny kwas; nadaje napojom typu cola charakterystyczny smak, składnik nawozów fosforowych.'],
    ['H2CO3', 'kwas węglowy', '', 'kwasy', 'Nietrwały kwas powstający, gdy dwutlenek węgla rozpuszcza się w wodzie.'],
    ['CH3COOH', 'kwas octowy', 'kwas etanowy', 'kwasy', 'Nadaje octowi charakterystyczny zapach i kwaśny smak; słaby kwas organiczny.'],
    ['H2S', 'kwas siarkowodorowy', 'siarkowodór', 'kwasy', 'Bezbarwny gaz o zapachu zgniłych jaj; silnie trujący, jego sole to siarczki.'],
    ['HF', 'kwas fluorowodorowy', '', 'kwasy', 'Trawi szkło — dlatego przechowuje się go w plastikowych naczyniach.'],
    ['HBr', 'kwas bromowodorowy', '', 'kwasy', 'Mocny kwas beztlenowy; jego sole to bromki.'],
    ['HClO', 'kwas chlorowy(I)', 'kwas podchlorawy', 'kwasy', 'Nietrwały kwas; jego sole — podchloryny — są środkami bielącymi i dezynfekującymi.'],
    ['H2SO3', 'kwas siarkowy(IV)', 'kwas siarkawy', 'kwasy', 'Nietrwały kwas; jego sole to siarczany(IV), dawniej nazywane siarczyniami.'],
    ['HNO2', 'kwas azotowy(III)', 'kwas azotawy', 'kwasy', 'Słaby, nietrwały kwas; jego sole to azotyny.'],
    // Tlenki
    ['H2O', 'woda', 'tlenek wodoru', 'tlenki', 'Wszechobecny rozpuszczalnik i związek życia; zawdzięcza niezwykłe właściwości wiązaniom wodorowym.'],
    ['CO2', 'dwutlenek węgla', 'tlenek węgla(IV)', 'tlenki', 'Gaz cieplarniany, produkt oddychania i spalania; rośliny wykorzystują go w fotosyntezie.'],
    ['CO', 'tlenek węgla(II)', 'czad', 'tlenki', 'Bezbarwny, bezwonny i silnie trujący gaz; wiąże się z hemoglobiną mocniej niż tlen.'],
    ['SO2', 'dwutlenek siarki', 'tlenek siarki(IV)', 'tlenki', 'Ostry, drażniący gaz powstający przy spalaniu siarki; składnik kwaśnych deszczy.'],
    ['SO3', 'tlenek siarki(VI)', '', 'tlenki', 'Bezbarwny gaz; z wodą tworzy kwas siarkowy(VI).'],
    ['NO', 'tlenek azotu(II)', 'tlenek azotowy', 'tlenki', 'Wolny rodnik powstający w wysokich temperaturach, np. w silnikach spalinowych.'],
    ['NO2', 'tlenek azotu(IV)', 'dwutlenek azotu', 'tlenki', 'Brunatny, trujący gaz; składnik smogu i kwaśnych deszczy.'],
    ['N2O', 'tlenek azotu(I)', 'podtlenek azotu', 'tlenki', '„Gaz rozweselający” używany w medycynie jako środek znieczulający.'],
    ['CaO', 'tlenek wapnia', 'wapno palone', 'tlenki', 'Otrzymywany przez prażenie wapienia; reaguje z wodą, wydzielając dużo ciepła.'],
    ['MgO', 'tlenek magnezu', '', 'tlenki', 'Biały proszek; składnik leków zobojętniających kwas żołądkowy.'],
    ['Al2O3', 'tlenek glinu', 'korund', 'tlenki', 'Korund i rubin to odmiany tlenku glinu; cienka warstwa chroni aluminium przed korozją.'],
    ['Fe2O3', 'tlenek żelaza(III)', 'hematyt', 'tlenki', 'Główny składnik rdzy i czerwonego pigmentu; ruda żelaza.'],
    ['CuO', 'tlenek miedzi(II)', '', 'tlenki', 'Czarny proszek; powstaje podczas ogrzewania miedzi w powietrzu.'],
    ['ZnO', 'tlenek cynku', '', 'tlenki', 'Biały pigment i filtr UV; składnik maści leczniczych.'],
    ['SiO2', 'tlenek krzemu(IV)', 'krzemionka', 'tlenki', 'Główny składnik piasku, kwarcu i szkła.'],
    ['P4O10', 'tlenek fosforu(V)', 'bezwodnik fosforowy(V)', 'tlenki', 'Silnie higroskopijny biały proszek; z wodą daje kwas fosforowy(V).'],
    // Wodorotlenki
    ['NaOH', 'wodorotlenek sodu', 'soda żrąca', 'wodorotlenki', 'Silna zasada; składnik środków do udrażniania rur i produkcji mydła.'],
    ['KOH', 'wodorotlenek potasu', 'potas żrący', 'wodorotlenki', 'Silna zasada; używana w bateriach alkalicznych i do produkcji mydła ciekłego.'],
    ['Ca(OH)2', 'wodorotlenek wapnia', 'wapno gaszone', 'wodorotlenki', 'Powstaje w reakcji wapna palonego z wodą; używany do bielenia i zaprawy murarskiej.'],
    ['Mg(OH)2', 'wodorotlenek magnezu', '', 'wodorotlenki', 'Trudno rozpuszczalna zasada; składnik leków na nadkwaśność żołądka.'],
    ['Al(OH)3', 'wodorotlenek glinu', '', 'wodorotlenki', 'Amfoteryczny wodorotlenek; reaguje zarówno z kwasami, jak i z zasadami.'],
    ['Fe(OH)3', 'wodorotlenek żelaza(III)', '', 'wodorotlenki', 'Brunatny osad powstający, gdy do soli żelaza(III) dodamy zasady.'],
    // Sole
    ['NaCl', 'chlorek sodu', 'sól kuchenna', 'sole', 'Biała krystaliczna sól; niezbędny składnik diety oraz surowiec do produkcji chloru i sodu.'],
    ['KCl', 'chlorek potasu', '', 'sole', 'Stosowany jako nawóz potasowy i sól dietetyczna.'],
    ['CaCO3', 'węglan wapnia', 'wapień / kreda', 'sole', 'Główny składnik wapienia, marmuru i kredy; budulec muszli i skał.'],
    ['NaHCO3', 'wodorowęglan sodu', 'soda oczyszczona', 'sole', 'Składnik proszku do pieczenia; reaguje z kwasami, wydzielając dwutlenek węgla.'],
    ['Na2CO3', 'węglan sodu', 'soda kalcynowana', 'sole', 'Używany do produkcji szkła i detergentów.'],
    ['CaSO4', 'siarczan(VI) wapnia', 'gips', 'sole', 'Gips to uwodniona odmiana siarczanu(VI) wapnia; używany w budownictwie i medycynie.'],
    ['CuSO4', 'siarczan(VI) miedzi(II)', 'kamień miedziowy', 'sole', 'Niebieskie kryształy hydratu; stosowany w kąpielach galwanicznych i jako środek grzybobójczy.'],
    ['BaSO4', 'siarczan(VI) baru', '', 'sole', 'Nierozpuszczalny biały osad; używany jako kontrast w badaniach przewodu pokarmowego.'],
    ['AgNO3', 'azotan(V) srebra', 'lapis', 'sole', 'Roztwór wywołuje ciemnienie skóry i służy do wykrywania chlorków.'],
    ['KNO3', 'azotan(V) potasu', 'saletra potasowa', 'sole', 'Składnik prochu czarnego i nawozów; konserwant wędlin.'],
    ['NaNO3', 'azotan(V) sodu', 'saletra chilijska', 'sole', 'Naturalny nawóz azotowy wydobywany w Chile.'],
    ['NH4Cl', 'chlorek amonu', 'salmiak', 'sole', 'Biała sól; elektrolit w ogniwach i topnik do lutowania.'],
    ['KMnO4', 'manganian(VII) potasu', '', 'sole', 'Intensywnie fioletowe kryształy; silny utleniacz i środek dezynfekujący.'],
    ['Na2S', 'siarczek sodu', '', 'sole', 'Bezbarwna sól; z kwasami wydziela trujący siarkowodór.'],
    ['MgCl2', 'chlorek magnezu', '', 'sole', 'Składnik soli morskiej; stosowany do produkcji magnezu.'],
    ['CaCl2', 'chlorek wapnia', '', 'sole', 'Silnie higroskopijny; używany jako środek osuszający i do posypywania oblodzonych dróg.'],
    ['FeS', 'siarczek żelaza(II)', '', 'sole', 'Czarna sól; z kwasami wydziela siarkowodór.'],
    ['ZnSO4', 'siarczan(VI) cynku', '', 'sole', 'Składnik kąpieli galwanicznych i preparatów cynkowych.'],
    ['K2CO3', 'węglan potasu', 'potaż', 'sole', 'Dawniej otrzymywany z popiołu drzewnego; używany do produkcji szkła i mydła.'],
    // Organiczne
    ['CH4', 'metan', '', 'organiczne', 'Najprostszy węglowodór i alkan; główny składnik gazu ziemnego i biogazu.'],
    ['C2H6', 'etan', '', 'organiczne', 'Drugi alkan w szeregu homologicznym; składnik gazu ziemnego.'],
    ['C3H8', 'propan', '', 'organiczne', 'Gaz skroplony używany jako paliwo do grillów i kuchenek.'],
    ['C4H10', 'butan', '', 'organiczne', 'Składnik gazu do zapalniczek; łatwo się skrapla.'],
    ['C2H4', 'eten', 'etylen', 'organiczne', 'Roślinny hormon dojrzewania owoców; surowiec do produkcji polietylenu.'],
    ['C2H2', 'etyn', 'acetylen', 'organiczne', 'Paliwo palników acetylenowo-tlenowych, w których płomień osiąga bardzo wysoką temperaturę.'],
    ['C6H6', 'benzen', '', 'organiczne', 'Aromatyczny węglowodór o charakterystycznym zapachu; rakotwórczy.'],
    ['C2H5OH', 'etanol', 'alkohol etylowy', 'organiczne', 'Składnik napojów alkoholowych; środek dezynfekujący i biopaliwo.'],
    ['CH3OH', 'metanol', 'alkohol metylowy', 'organiczne', 'Silnie trujący alkohol; stosowany jako paliwo i rozpuszczalnik.'],
    ['C6H12O6', 'glukoza', '', 'organiczne', 'Podstawowy cukier prosty; główne źródło energii dla komórek.'],
    ['C12H22O11', 'sacharoza', 'cukier buraczany', 'organiczne', 'Cukier stołowy zbudowany z glukozy i fruktozy.'],
    ['C8H18', 'oktan', '', 'organiczne', 'Węglowodór będący punktem odniesienia dla liczby oktanowej benzyny.'],
    // Gazy i inne
    ['O3', 'ozon', '', 'inne', 'Odmiana tlenu złożona z trzech atomów; w stratosferze chroni Ziemię przed promieniowaniem UV.'],
    ['H2O2', 'nadtlenek wodoru', 'woda utleniona', 'inne', 'Środek dezynfekujący; łatwo rozkłada się na wodę i tlen.'],
    ['NH3', 'amoniak', '', 'inne', 'Ostry, drażniący gaz; surowiec do produkcji nawozów azotowych.'],
    ['PH3', 'fosforowodór', 'fosfina', 'inne', 'Silnie trujący gaz o zapachu zgnilca; samozapalny w powietrzu.']
  ];

  const COMPOUNDS = RAW_COMPOUNDS.map(r => ({
    f: r[0], n: r[1], alt: r[2], c: r[3], d: r[4],
    search: (r[0] + ' ' + r[1] + ' ' + r[2]).toLowerCase()
  }));
  const COMPOUND_BY_F = {};
  COMPOUNDS.forEach(c => { COMPOUND_BY_F[c.f] = c; });

  const MODES = [
    { id: 'sym2name', name: 'Symbol → Nazwa', tagline: 'Symbole', desc: 'Widzisz symbol pierwiastka i wybierasz jego polską nazwę.', topic: 'element', icon: 'tag', color: '#2dd4bf', time: 15, count: true, kind: 'choice' },
    { id: 'name2sym', name: 'Nazwa → Symbol', tagline: 'Symbole', desc: 'Widzisz nazwę pierwiastka i wskazujesz jego symbol chemiczny.', topic: 'element', icon: 'swap', color: '#38bdf8', time: 15, count: true, kind: 'choice' },
    { id: 'atomic', name: 'Liczba atomowa', tagline: 'Tablica', desc: 'Dopasowujesz liczbę atomową (Z) do właściwego pierwiastka.', topic: 'element', icon: 'hash', color: '#a78bfa', time: 15, count: true, kind: 'choice' },
    { id: 'type-sym', name: 'Wpisz symbol', tagline: 'Pisanie', desc: 'Wpisz z klawiatury symbol pierwiastka. Trudniejsze, ale uczy najskuteczniej!', topic: 'element', icon: 'keyboard', color: '#fbbf24', time: 20, count: true, kind: 'typed' },
    { id: 'find-table', name: 'Znajdź na tablicy', tagline: 'Tablica', desc: 'Kliknij właściwy pierwiastek na prawdziwej tablicy Mendelejewa.', topic: 'element', icon: 'grid', color: '#4ade80', time: 25, count: true, kind: 'table' },
    { id: 'formula2name', name: 'Wzór → Nazwa', tagline: 'Skróty i wzory', desc: 'Rozpoznajesz związek chemiczny po jego wzorze sumarycznym.', topic: 'compound', icon: 'flask', color: '#fb7185', time: 15, count: true, kind: 'choice' },
    { id: 'name2formula', name: 'Nazwa → Wzór', tagline: 'Skróty i wzory', desc: 'Wybierasz poprawny wzór chemiczny dla podanej nazwy związku.', topic: 'compound', icon: 'book', color: '#f472b6', time: 15, count: true, kind: 'choice' },
    { id: 'pairs', name: 'Dopasuj pary', tagline: 'Pamięć', desc: 'Odkrywaj karty i łącz w pary symbole pierwiastków z ich nazwami.', topic: 'element', icon: 'layers', color: '#60a5fa', time: 0, count: false, kind: 'pairs' },
    { id: 'challenge', name: 'Wyzwanie 60 sekund', tagline: 'Na czas', desc: 'Mieszanka pytań o pierwiastki i wzory. Odpowiadaj szybko i buduj serię!', topic: 'mixed', icon: 'bolt', color: '#f97316', time: 0, count: false, kind: 'arcade' },
    { id: 'duel', name: 'Pojedynek 2 graczy', tagline: '2 graczy · na czas', desc: 'Zagrajcie we dwoje na jednym ekranie lub na osobnych urządzeniach. Odpowiadajcie na te same pytania na czas, zdobywajcie punkty za szybkość i poprawność. Wygrywa lepszy wynik.', topic: 'mixed', icon: 'users', color: '#f43f5e', time: 10, count: false, kind: 'duel' }
  ];
  const MODE_BY_ID = {};
  MODES.forEach(m => { MODE_BY_ID[m.id] = m; });

  const ELEMENT_PRESETS = [
    { id: 'all', name: 'Cała tablica', desc: '118 pierwiastków', filter: () => true },
    { id: 'first20', name: 'Pierwiastki 1–20', desc: 'Podstawy układu okresowego', filter: e => e.z <= 20 },
    { id: 'metals', name: 'Metale', desc: 'Alkaliczne, ziem alkalicznych, przejściowe, po przejściowych', filter: e => ['alkali', 'alkaline', 'transition', 'post'].includes(e.cat) },
    { id: 'nonmetals', name: 'Niemetale i gazy', desc: 'Niemetale, halogeny, metaloidy, gazy szlachetne', filter: e => ['nonmetal', 'halogen', 'metalloid', 'noble'].includes(e.cat) },
    { id: 'transition', name: 'Metale przejściowe', desc: 'Grupy 3–12', filter: e => e.cat === 'transition' },
    { id: 'fblock', name: 'Lantanowce i aktynowce', desc: 'Dwa dolne rzędy tablicy', filter: e => e.cat === 'lanthanide' || e.cat === 'actinide' },
    { id: 'noble', name: 'Gazy szlachetne', desc: 'Grupa 18', filter: e => e.cat === 'noble' },
    { id: 'hard', name: 'Trudne dla mnie', desc: 'Pierwiastki, przy których popełniasz błędy', filter: null }
  ];

  const COMPOUND_PRESETS = [
    { id: 'all', name: 'Wszystkie wzory', desc: '69 związków' },
    { id: 'kwasy', name: 'Kwasy', desc: '' },
    { id: 'tlenki', name: 'Tlenki', desc: '' },
    { id: 'wodorotlenki', name: 'Wodorotlenki', desc: '' },
    { id: 'sole', name: 'Sole', desc: '' },
    { id: 'organiczne', name: 'Organiczne', desc: '' },
    { id: 'inne', name: 'Gazy i inne', desc: '' },
    { id: 'hard', name: 'Trudne dla mnie', desc: 'Wzory, przy których popełniasz błędy' }
  ];

  /* Osiągnięcia: metric odwołuje się do funkcji w app.js */
  const ACHIEVEMENTS = [
    { id: 'first-step', name: 'Pierwszy krok', desc: 'Odpowiedz poprawnie na pierwsze pytanie.', icon: 'spark', metric: 'correct', goal: 1 },
    { id: 'warmup', name: 'Rozgrzewka', desc: 'Zdobądź 10 poprawnych odpowiedzi.', icon: 'check', metric: 'correct', goal: 10 },
    { id: 'fifty', name: 'Pół setki', desc: 'Zdobądź 50 poprawnych odpowiedzi.', icon: 'check', metric: 'correct', goal: 50 },
    { id: 'hundred', name: 'Setka', desc: 'Zdobądź 100 poprawnych odpowiedzi.', icon: 'medal', metric: 'correct', goal: 100 },
    { id: 'combo5', name: 'Seria 5', desc: 'Udziel 5 poprawnych odpowiedzi z rzędu.', icon: 'flame', metric: 'bestCombo', goal: 5 },
    { id: 'combo10', name: 'Seria 10', desc: 'Udziel 10 poprawnych odpowiedzi z rzędu.', icon: 'flame', metric: 'bestCombo', goal: 10 },
    { id: 'combo15', name: 'Seria 15', desc: 'Udziel 15 poprawnych odpowiedzi z rzędu.', icon: 'bolt', metric: 'bestCombo', goal: 15 },
    { id: 'explorer', name: 'Odkrywca', desc: 'Obejrzyj karty 15 pierwiastków.', icon: 'search', metric: 'viewed', goal: 15 },
    { id: 'cartographer', name: 'Kartograf', desc: 'Obejrzyj karty wszystkich 118 pierwiastków.', icon: 'grid', metric: 'viewed', goal: 118 },
    { id: 'collector', name: 'Kolekcjoner', desc: 'Opanuj 10 pierwiastków (3 poprawne odpowiedzi).', icon: 'star', metric: 'masteredEl', goal: 10 },
    { id: 'halfTable', name: 'Połowa tablicy', desc: 'Opanuj 59 pierwiastków.', icon: 'trophy', metric: 'masteredEl', goal: 59 },
    { id: 'tableMaster', name: 'Mistrz tablicy', desc: 'Opanuj wszystkie 118 pierwiastków.', icon: 'atom', metric: 'masteredEl', goal: 118 },
    { id: 'formulaFan', name: 'Znawca wzorów', desc: 'Zdobądź 15 poprawnych odpowiedzi w trybach wzorów.', icon: 'flask', metric: 'formulaCorrect', goal: 15 },
    { id: 'alchemist', name: 'Alchemik', desc: 'Opanuj 20 wzorów chemicznych.', icon: 'flask', metric: 'masteredCp', goal: 20 },
    { id: 'formulaMaster', name: 'Mistrz wzorów', desc: 'Opanuj 30 wzorów chemicznych.', icon: 'book', metric: 'masteredCp', goal: 30 },
    { id: 'perfect', name: 'Perfekcjonista', desc: 'Ukończ rundę (min. 10 pytań) ze 100% skuteczności.', icon: 'target', metric: 'perfectRounds', goal: 1 },
    { id: 'flawless', name: 'Niezniszczalny', desc: 'Ukończ wyzwanie z 3 sercami (min. 10 pytań).', icon: 'heart', metric: 'flawless', goal: 1 },
    { id: 'daily', name: 'Dzienna dawka', desc: 'Odpowiedz na 20 pytań jednego dnia.', icon: 'clock', metric: 'dailyBest', goal: 20 },
    { id: 'typist', name: 'Klawiatura mistrza', desc: '10 poprawnych odpowiedzi w trybie „Wpisz symbol”.', icon: 'keyboard', metric: 'typeCorrect', goal: 10 },
    { id: 'hunter', name: 'Łowca pierwiastków', desc: '10 poprawnych odpowiedzi w trybie „Znajdź na tablicy”.', icon: 'target', metric: 'findCorrect', goal: 10 },
    { id: 'pairs', name: 'Kronikarz par', desc: 'Ukończ grę „Dopasuj pary”.', icon: 'layers', metric: 'pairsCompleted', goal: 1 },
    { id: 'speed', name: 'Szybkostrzelny', desc: '20 poprawnych odpowiedzi w „Wyzwaniu 60 sekund”.', icon: 'bolt', metric: 'challengeCorrect', goal: 20 },
    { id: 'level5', name: 'Chemik z pasją', desc: 'Osiągnij 5. poziom.', icon: 'medal', metric: 'level', goal: 5 },
    { id: 'historian', name: 'Historyk chemii', desc: 'Poznaj sylwetki 10 odkrywców pierwiastków.', icon: 'users', metric: 'discoverersViewed', goal: 10 },
    { id: 'biographer', name: 'Biograf pierwiastków', desc: 'Poznaj wszystkich odkrywców z działu „Odkrywcy”.', icon: 'book', metric: 'discoverersViewed', goal: 36 },
    { id: 'factHunter', name: 'Łowca ciekawostek', desc: 'Poznaj 10 różnych ciekawostek chemicznych.', icon: 'lightbulb', metric: 'factsSeen', goal: 10 },
    { id: 'discoveryDetective', name: 'Detektyw odkryć', desc: 'Odpowiedz poprawnie na 10 pytań quizu odkrywców.', icon: 'search', metric: 'discoveryQuizCorrect', goal: 10 },
    { id: 'atomBuilder', name: 'Młody fizyk', desc: 'Zbuduj pierwszy atom ze zdobytego pierwiastka.', icon: 'atom', metric: 'atomsBuilt', goal: 1 },
    { id: 'atomCollector', name: 'Kolekcjoner atomów', desc: 'Zbuduj wszystkie 18 modeli atomów.', icon: 'layers', metric: 'atomsBuilt', goal: 18 }
  ];

  const LEVEL_TITLES = [
    'Nowicjusz', 'Adept', 'Laborant', 'Analityk', 'Chemik',
    'Badacz', 'Ekspert', 'Magister', 'Profesor', 'Laureat',
    'Wizjoner', 'Mistrz', 'Legenda Chemii'
  ];
  /* Poziom L wymaga łącznie 60*(L-1)*L XP */
  function levelFromXp(xp) {
    let level = 1;
    while (60 * level * (level + 1) <= xp) level++;
    return level;
  }
  function xpForLevel(level) { return 60 * (level - 1) * level; }

  window.CHEM_DATA = {
    CATEGORIES, ELEMENTS, BY_Z, COMPOUND_CATS, COMPOUNDS, COMPOUND_BY_F,
    MODES, MODE_BY_ID, ELEMENT_PRESETS, COMPOUND_PRESETS, ACHIEVEMENTS,
    LEVEL_TITLES, levelFromXp, xpForLevel,
    electronConfig, configText, configPlain,
    formulaHtml(formula) {
      return String(formula).replace(/(\d+)/g, '<sub>$1</sub>');
    },
    formatMass(mass) {
      return typeof mass === 'number' ? mass.toLocaleString('pl-PL', { maximumFractionDigits: 3 }) : mass;
    }
  };
})();
