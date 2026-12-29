/* Pikselowe Krainy — i18n (PL / EN). DOM translator keeps the legacy UI in sync without touching game logic. */
(function () {
  'use strict';
  const KEY = 'pk_lang';
  let current = 'pl';
  try { current = localStorage.getItem(KEY) === 'en' ? 'en' : 'pl'; } catch (err) { current = 'pl'; }

  const DICT = {
    /* navigation & tabs */
    'Zbieractwo': 'Gathering', 'Zbieranie': 'Gathering', 'Rzemiosło': 'Crafting', 'Gospodarstwo': 'Homestead',
    'Walka': 'Combat', 'Wyprawa': 'Journey', 'Świat online': 'Online World', 'Online': 'Online',
    'Drewno': 'Woodcutting', 'Górnictwo': 'Mining', 'Wędkarstwo': 'Fishing', 'Gotowanie': 'Cooking',
    'Kowalstwo': 'Smithing', 'Warzenie': 'Brewing', 'Pola uprawne': 'Farmland', 'Hodowla': 'Breeding',
    'Polowanie': 'Hunting', 'Ekwipunek': 'Equipment', 'Zadania': 'Quests', 'Kolekcja': 'Collection',
    'Sklep': 'Shop', 'Gildie': 'Guilds', 'Czat': 'Chat', 'Arena': 'Arena', 'Poczta': 'Mail', 'Rynek': 'Market', 'Tytani': 'Titans', 'Ranking': 'Leaderboard',
    'Panel administratora': 'Admin Panel', 'Przegląd': 'Overview', 'Użytkownicy': 'Users', 'Eventy': 'Events',
    'Ustawienia': 'Settings', 'Moderacja': 'Moderation', 'Logi': 'Logs',
    'Drewno · Górnictwo · Połów': 'Wood · Mining · Fishing', 'Gotowanie · Kowalstwo · Warzenie': 'Cooking · Smithing · Brewing',
    'Pola · Hodowla zwierząt': 'Fields · Animal breeding', 'Potwory · Ekwipunek': 'Monsters · Equipment',
    'Zadania · Kolekcja · Sklep': 'Quests · Collection · Shop', 'Gildie · Czat · Arena · Poczta · Rynek · Tytani · Ranking': 'Guilds · Chat · Arena · Mail · Market · Titans · Leaderboard',
    'Gildie · Czat · Tytani · Ranking': 'Guilds · Chat · Titans · Leaderboard',
    'Surowce rosną tu same. Wybierz zajęcie i pozwól, by wyprawa toczyła się dalej.': 'Resources grow on their own. Pick a job and let the journey continue.',
    'Przetwarzaj surowce w potrawy, oręż i mikstury. Działaj nawet wtedy, gdy nie patrzysz.': 'Turn resources into food, weapons and potions — even while you are away.',
    'Zasiej, nakarm i zbierz. Pola oraz zwierzęta pracują w czasie rzeczywistym.': 'Sow, feed and harvest. Fields and animals work in real time.',
    'Automatyczne starcia, łupy i wyposażenie. Pamiętaj o jedzeniu i miksturach.': 'Automatic battles, loot and gear. Remember about food and potions.',
    'Cele, dziennik odkryć i targ, na którym wymienisz łupy na złoto.': 'Goals, discovery log and a market where you trade loot for gold.',
    'Świat graczy: gildie, czat, arena PvP, poczta, rynek, wspólni tytani i rankingi. Zagraj z ludźmi z całego świata.': 'Player world: guilds, chat, PvP arena, mail, market, shared titans and rankings. Play with people from all over the world.',
    'Świat graczy: gildie, czat, wspólni tytani i rankingi. Zagraj z ludźmi z całego świata.': 'Player world: guilds, chat, shared titans and rankings. Play with people from all over the world.',

    /* static shell */
    'Idlowe RPG': 'Idle RPG', 'Idlowe RPG · Online': 'Idle RPG · Online', 'Nawigacja główna': 'Main navigation', 'Wyprawa': 'Journey',
    'Gra działa też bez Ciebie.': 'The game runs without you too.', 'Postęp offline naliczy się do 8 godzin.': 'Offline progress is counted for up to 8 hours.',
    'Profil i ustawienia': 'Profile & settings', 'Poziom łączny': 'Total level', 'Plecak': 'Backpack', 'Menu': 'Menu',
    'Dziennik wyprawy': 'Adventure journal', 'Autozapis co 5 s · Postęp offline do 8 h': 'Autosave every 5 s · Offline progress up to 8 h',
    'Mikstury': 'Potions', 'Bieżące zajęcie': 'Current task', 'Zmień': 'Change', 'Wybierz': 'Choose', 'Przerwij': 'Stop',
    'Działa w tle': 'Runs in background', 'Warz więcej': 'Brew more', 'Wypij': 'Drink', 'Wszystko': 'All',
    'Pełny plecak': 'Full backpack', 'rodzaj': 'type', 'rodzaje': 'types', 'rodzajów': 'types',
    'Zapisywanie…': 'Saving…', 'Zapisano': 'Saved', 'Zapisano grę.': 'Game saved.',
    'Włącz dźwięk': 'Enable sound', 'Wyłącz dźwięk': 'Disable sound', 'Przełącz dźwięk': 'Toggle sound', 'Pomoc': 'Help',

    /* common actions / states */
    'Zamknij': 'Close', 'Anuluj': 'Cancel', 'Gotowe': 'Done', 'Rozumiem': 'Got it', 'Do dzieła!': 'Let\'s go!',
    'Zapisz teraz': 'Save now', 'Nowa gra': 'New game', 'Tak, usuń zapis': 'Yes, delete save',
    'W toku': 'In progress', 'Zablokowane': 'Locked', 'Zbieraj': 'Gather', 'Wytwórz': 'Craft', 'Zasiej': 'Sow',
    'Zbierz': 'Harvest', 'Rośnie': 'Growing', 'Poluj': 'Hunt', 'Polowanie trwa': 'Hunting', 'Załóż': 'Equip',
    'Założone': 'Equipped', 'Zdejmij': 'Unequip', 'Odbierz': 'Collect', 'Nakarm': 'Feed', 'Zjedz': 'Eat',
    'Wszystkie': 'All', '1 szt.': '1 pc', 'Ulepsz': 'Upgrade', 'Maksymalny poziom': 'Max level', 'Kup': 'Buy',
    'W trakcie': 'In progress', 'Odbierz nagrodę': 'Claim reward', 'Cel osiągnięty — odbierz nagrodę!': 'Goal reached — claim your reward!',
    'Postęp liczony jest automatycznie.': 'Progress is tracked automatically.', 'Ukończone zadania': 'Completed quests',
    'Wyprawa ukończona': 'Journey completed', 'Wszystkie zadania wykonane!': 'All quests completed!',
    'Twoja legenda obrosła w pieśni. Wciąż możesz rozwijać rzemiosło, hodowlę i walkę — kolejne wyzwania czekają w krainach.': 'Your legend lives on. You can still master crafting, breeding and combat — more challenges await in the lands.',
    'Kontynuuj': 'Continue', 'Zapisz': 'Save', 'Wyślij': 'Send', 'Dołącz': 'Join', 'Załóż gildię': 'Create guild', 'Opuść': 'Leave',
    'Wyloguj się': 'Log out', 'Język': 'Language', 'Polski': 'Polski', 'Angielski': 'English',
    'Zaloguj się': 'Log in', 'Załóż konto': 'Create account', 'Graj offline': 'Play offline', 'Hasło': 'Password', 'Nick': 'Nickname',
    'Powtórz hasło': 'Repeat password', 'Nazwa konta (nick)': 'Account name (nickname)',
    'Witaj ponownie!': 'Welcome back!', 'Dołącz do świata graczy': 'Join the world of players',

    /* gather/craft/farm */
    'Gotowe do pracy': 'Ready to work', 'Można wytworzyć': 'Ready to craft', 'Brak składników': 'Missing ingredients',
    'Wymaga poziomu': 'Requires level', 'Wymaga Lv.': 'Requires Lv.', 'Wybrana kraina': 'Selected land', 'Od Lv.': 'From Lv.',
    'Kraina odblokowana': 'Land unlocked', 'Wymaga poziomu walki': 'Requires combat level',
    'Zasiej wybrane': 'Sow selected', 'Zbierz gotowe': 'Harvest ready', 'Puste': 'Empty', 'Puste pole': 'Empty field',
    'Dojrzałe': 'Ripe', 'Gotowe do zbioru!': 'Ready to harvest!', 'Rośnie': 'Growing', 'Zasiej': 'Sow',
    'Wybrano:': 'Selected:', 'masz': 'you have', 'nasion': 'seeds', 'Plon:': 'Yield:', 'Pole': 'Field',
    'Odblokujesz na poziomie rolnictwa': 'Unlocks at farming level', 'Zbierz gotowe': 'Harvest ready',
    'Puste pole': 'Empty field', 'Kup pierwsze zwierzęta, aby rozpocząć hodowlę.': 'Buy your first animals to start breeding.',
    'Gotowe do odbioru!': 'Ready to collect!', 'W produkcji': 'Producing', 'Auto': 'Auto', 'Stado:': 'Herd:',
    'Nakarm stado, by rozpocząć cykl': 'Feed the herd to start a cycle', 'Brak paszy na cykl': 'Not enough feed for a cycle',
    'Zbieraj płody z zagrody i sprzedawaj je na targu. Auto-odbiór zużywa paszę z plecaka.': 'Collect produce from the pasture and sell it at the market. Auto-collect uses feed from your backpack.',
    'Mnożnik szybkości:': 'Speed multiplier:',

    /* combat */
    'Atak': 'Attack', 'Obrona': 'Defense', 'Życie': 'Health', 'Kryt': 'Crit', 'Broń': 'Weapon', 'Zbroja': 'Armor', 'Amulet': 'Amulet',
    'Puste': 'Empty', 'Brak założonego przedmiotu': 'No item equipped', 'Założony ekwipunek': 'Equipped gear',
    'Obrona i atak rosną z poziomem walki': 'Defense and attack grow with combat level', 'Ekwipunek w plecaku': 'Backpack equipment',
    'Nie masz jeszcze ekwipunku w plecaku. Wykuj broń i zbroję w Kuźni.': 'You have no gear in your backpack yet. Forge weapons and armor in the Smithy.',
    'przedmiot': 'item', 'przedmioty': 'items', 'przedmiotów': 'items', 'założone': 'equipped',
    'Dobra robota!': 'Well done!', 'Pokonano bossa:': 'Boss defeated:', 'Rzadki łup:': 'Rare loot:', 'Nowy poziom:': 'New level:',
    'Awans:': 'Level up:', 'Bohater powstaje do walki!': 'The hero rises to fight!', 'Bohater odzyskał siły i wraca do walki.': 'The hero has recovered and returns to battle.',

    /* quests / collection / shop */
    'Zadanie': 'Quest', 'z': 'of', 'ukończone': 'completed', 'Ukończono zadanie:': 'Quest completed:',
    'Wszystko': 'All', 'Rzadkie': 'Rare', 'Potrawy': 'Food', 'Mikstury': 'Potions', 'Łupy': 'Loot', 'Karty': 'Cards',
    'odkryto': 'discovered', 'odkrytych': 'discovered', 'kolekcji': 'collection', 'Nieodkryty przedmiot': 'Undiscovered item',
    'Nasiona': 'Seeds', 'Błogosławieństwa': 'Blessings', 'Sprzedaż': 'Selling', 'Sklep premium': 'Premium shop',
    'Nasiona kupujesz za złoto. Wybierz gatunek w Gospodarstwie i zasiej pola.': 'Buy seeds with gold. Pick a species in the Homestead and sow your fields.',
    'Iskry zdobywasz za zadania. Błogosławieństwa działają na stałe i obejmują całą wyprawę.': 'Earn sparks from quests. Blessings are permanent and affect your whole journey.',
    'Sprzedawaj surowce, potrawy i łupy. Założony ekwipunek możesz sprzedać — zostanie wtedy zdjęty.': 'Sell resources, food and loot. Equipped gear can be sold — it will be unequipped first.',
    'Plecak jest pusty — nie ma czego sprzedać.': 'Your backpack is empty — nothing to sell.',
    'Posiadasz:': 'Owned:', 'Wymaga rolnictwa Lv.': 'Requires farming Lv.',
    'Masz': 'You have', 'zł': 'gold', 'iskier': 'sparks', 'szt.': 'pcs', 'sztuk': 'pcs',
    'Aktualny efekt:': 'Current effect:', 'Poziom': 'Level',
    'Masz 0 zł': 'You have 0 gold',

    /* modals */
    'Menu wyprawy': 'Adventure menu', 'Pomoc i zasady': 'Help & rules', 'Witaj z powrotem!': 'Welcome back!',
    'Rozpocząć nową wyprawę?': 'Start a new adventure?', 'Przedmiot': 'Item',
    'Podróżnik': 'Traveler', 'Imię bohatera': 'Hero name', 'Widoczne w profilu i dzienniku wyprawy.': 'Shown in your profile and adventure journal.',
    'Język gry': 'Language', 'Język interfejsu: polski lub angielski.': 'Interface language: Polish or English.',
    'Konto online': 'Online account', 'Zaloguj się, aby synchronizować zapis, korzystać z gildii, czatu i Tytanów.': 'Log in to sync your save and use guilds, chat and Titans.',
    'Dźwięk i wygoda': 'Sound & comfort', 'Dźwięki': 'Sounds', 'Krótkie sygnały przy zbieraniu, wytwarzaniu i awansach.': 'Short cues when gathering, crafting and leveling up.',
    'Auto-jedzenie': 'Auto-eat', 'W walce automatycznie zjada potrawę, gdy HP spadnie poniżej 45%.': 'Automatically eats food in combat when HP drops below 45%.',
    'Efekty unoszące': 'Floating effects', 'Latające liczby i napisy nad sceną oraz walką.': 'Floating numbers and labels over the scene and battle.',
    'Postęp wyprawy': 'Journey progress', 'Poziom walki': 'Combat level', 'Czas gry': 'Play time', 'Pokonane potwory': 'Monsters defeated',
    'Ukończone zadania': 'Quests completed', 'Wyprawa rozpoczęta': 'Journey started',
    'Pikselowe Krainy to idlowe RPG, w którym każda czynność buduje kolejny stopień rozwoju bohatera. Oto najważniejsze zasady:': 'Pikselowe Krainy is an idle RPG where every activity builds your hero. Here are the key rules:',
    'Idlowa wyprawa': 'Idle adventure',
    'Wybierz zajęcie, a będzie się ono wykonywać nawet wtedy, gdy przejdziesz do innej zakładki. Gra zapisuje się automatycznie co 5 sekund.': 'Pick a job and it keeps running even when you switch tabs. The game autosaves every 5 seconds.',
    'Postęp offline': 'Offline progress',
    'Po zamknięciu karty grę zapamięta przeglądarka. Po powrocie naliczymy do 8 godzin postępu bieżącego zajęcia oraz cykli hodowli.': 'Your browser remembers the game after you close the tab. On return we count up to 8 hours of your current task and breeding cycles.',
    'Zbieractwo i rzemiosło': 'Gathering & crafting',
    'Zbieraj drewno, rudę i ryby, a potem przetwarzaj je w Kuchni, Kuźni i Warzelni. Poziomy umiejętności odblokowują lepsze węzły i przepisy.': 'Gather wood, ore and fish, then process them in the Kitchen, Smithy and Brewery. Skill levels unlock better nodes and recipes.',
    'Pola i zagroda': 'Fields & pasture',
    'Siej nasiona i zbieraj plony. Hoduj kury, pszczoły, owce i krowy — karm je paszą, odbieraj płody i sprzedawaj nadwyżki.': 'Sow seeds and harvest crops. Breed chickens, bees, sheep and cows — feed them, collect produce and sell the surplus.',
    'Polowanie toczy się automatycznie. Bohater atakuje i broni się sam; ty decydujesz o celu, potrawach i auto-jedzeniu. Mikstury dają czasowe wzmocnienia.': 'Hunting runs automatically. The hero attacks and defends on their own; you choose the target, food and auto-eat. Potions grant temporary boosts.',
    'Zadania, kolekcja, targ': 'Quests, collection, market',
    'Kolejne zadania prowadzą przez wszystkie zajęcia i dają złoto, iskry, przedmioty oraz tytuły. Iskrami kupisz stałe błogosławieństwa.': 'Quest chains guide you through every activity and reward gold, sparks, items and titles. Sparks buy permanent blessings.',
    'Plecak i ekwipunek': 'Backpack & equipment',
    'Kliknij przedmiot w plecaku, by zobaczyć szczegóły, użyć go, założyć lub sprzedać. Założony oręż i zbroja zwiększają atak, obronę, życie i szansę na kryt.': 'Click an item in your backpack to inspect, use, equip or sell it. Equipped weapons and armor increase attack, defense, health and crit chance.',
    'Skróty': 'Shortcuts',
    'B — plecak, Esc — zamknij okno lub dziennik. Na telefonie dolna nawigacja prowadzi między działami, a przycisk menu otwiera skróty.': 'B — backpack, Esc — close window or journal. On phones the bottom navigation switches sections and the menu button opens shortcuts.',
    'Uwaga!': 'Warning!', 'Tej operacji nie można cofnąć.': 'This cannot be undone.',
    'Rozpoczęcie nowej wyprawy bezpowrotnie usunie cały zapis: poziomy, przedmioty, pola, zwierzęta, zadania i kolekcję.': 'Starting a new adventure permanently deletes your entire save: levels, items, fields, animals, quests and collection.',
    'Czas nieobecności': 'Time away', 'Wykonane działania': 'Actions completed', 'Pokonani wrogowie': 'Enemies defeated',
    'Zdobyte złoto': 'Gold earned', 'Zdobyte doświadczenie': 'Experience earned', 'Cykle hodowli': 'Breeding cycles',
    'Zdobyte przedmioty': 'Items gained', 'Nowe poziomy': 'New levels', 'Na polu czeka': 'Waiting in the fields:',
    'gotowy plon': 'ripe crop', 'gotowe plony': 'ripe crops', 'gotowych plonów': 'ripe crops',
    'Mikstury działają tylko w walce.': 'Potions work in combat only.',

    /* item names (new content + key gear) */
    'Serce Tytana': 'Titan Heart', 'Astralna esencja': 'Astral Essence', 'Prastara pieczęć': 'Ancient Sigil', 'Rdzeń bossa': 'Boss Core',
    'Jad hydry': 'Hydra Venom', 'Odłamek legendy': 'Legend Shard', 'Klucz Cytadeli': 'Citadel Key', 'Pieczęć Tytana': 'Titan Seal',
    'Relikwia Wieczności': 'Relic of Eternity', 'Stop Tytanów': 'Titan Alloy', 'Zabójca Tytanów': 'Titan Slayer', 'Płyta Tytana': 'Titan Plate',
    'Amulet Tytana': 'Titan Amulet', 'Wieczne Ostrze': 'Eternal Edge', 'Tarcza Wieczności': 'Eternal Aegis', 'Pierścień Wieczności': 'Eternal Ring',
    'Korona wieczności': 'Eternal Crown', 'Miecz Światów': 'Sword of Worlds', 'Zbroja Strażnika Światów': 'World Guardian Armor', 'Sigil Strażnika': 'Guardian Sigil',
    'Eliksir doświadczenia II': 'Double XP Elixir II', 'Eliksir doświadczenia IV': 'Double XP Elixir IV', 'Talizman łupu': 'Loot Talisman',
    'Talizman bogactwa': 'Wealth Talisman', 'Klepsydra pośpiechu': 'Haste Hourglass', 'Skrzynia Tytanów': 'Titan Chest', 'Tytuł: Mecenas Krain': 'Title: Patron of the Lands',
    'Mecenas Krain': 'Patron of the Lands', 'Karta': 'Card', 'Zardzewiały miecz': 'Rusty Sword', 'Płócienna tunika': 'Linen Tunic',
    'Drewniana maczuga': 'Wooden Club', 'Miedziany miecz': 'Copper Sword', 'Żelazny miecz': 'Iron Sword', 'Żelazna zbroja': 'Iron Armor',
    'Niebiański miecz': 'Celestial Sword', 'Niebiańska zbroja': 'Celestial Armor', 'Niebiański amulet': 'Celestial Amulet',
    'Mithrilowy miecz': 'Mithril Sword', 'Obsydianowy miecz': 'Obsidian Sword', 'Mroźne ostrze': 'Frost Blade', 'Żarowy miecz': 'Ember Sword',
    'Gwiezdny miecz': 'Star Sword', 'Ostrze pustki': 'Void Blade', 'Chleb': 'Bread', 'Polano': 'Log', 'Bryłka miedzi': 'Copper Ore',
    'Krewetka': 'Shrimp', 'Krewetki z rusztu': 'Grilled Shrimp', 'Nasiona pszenicy': 'Wheat Seeds', 'Szlam': 'Slime Gel', 'Kieł dzika': 'Boar Tusk',

    /* mobs/bosses (new) */
    'Hydra Cytadeli': 'Citadel Hydra', 'Kolos Pierwotny': 'Primordial Colossus', 'Wieczny Tytan': 'Eternal Titan',
    'Cytadela Tytanów': 'Titan Citadel', 'Wieczny Strażnik': 'Eternal Guardian', 'Strażnik Korzeni': 'Root Guardian',

    /* online / auth / premium / guilds / titans / admin */
    'Pikselowe Krainy': 'Pikselowe Krainy', 'Pikselowy świat graczy': 'Pixel world of players',
    'Graj online z graczami z całego świata': 'Play online with players from all over the world',
    'Gildie, wspólny czat, rankingi i wielkie polowania na Tytanów.': 'Guilds, shared chat, leaderboards and huge Titan hunts.',
    'Zaloguj się na swoje konto, aby kontynuować wyprawę.': 'Log in to your account to continue your adventure.',
    'Załóż darmowe konto i dołącz do świata.': 'Create a free account and join the world.',
    'Nazwa konta (nick)': 'Account name (nickname)', 'Hasło': 'Password', 'Powtórz hasło': 'Repeat password',
    'Zaloguj się': 'Log in', 'Załóż konto': 'Create account', 'Tworzę konto…': 'Creating account…', 'Logowanie…': 'Logging in…',
    'Graj offline': 'Play offline', 'Tryb offline: postęp zapisuje się tylko w tej przeglądarce.': 'Offline mode: progress is saved in this browser only.',
    'Nieprawidłowy nick lub hasło.': 'Invalid nickname or password.',
    'Nick musi mieć 3–18 znaków.': 'Nickname must be 3–18 characters long.',
    'Hasło musi mieć co najmniej 4 znaki.': 'Password must be at least 4 characters long.',
    'Hasła nie są takie same.': 'Passwords do not match.',
    'Ten nick jest już zajęty.': 'This nickname is already taken.',
    'Konto zablokowane': 'Account blocked', 'Serwer jest chwilowo niedostępny.': 'Server is temporarily unavailable.',
    'Połączenie z serwerem nie powiodło się.': 'Could not connect to the server.',
    'Trwa przerwa techniczna.': 'Maintenance in progress.',
    'Rejestracja jest chwilowo zamknięta.': 'Registration is temporarily closed.',
    'Konto zostało zablokowane przez administratora.': 'Account has been blocked by an administrator.',
    'Twoje konto zostało zablokowane.': 'Your account has been blocked.',
    'Twoje konto zostało zablokowane przez administratora.': 'Your account has been blocked by an administrator.',
    'Kryształy': 'Crystals', 'Kup kryształy': 'Buy crystals', 'Sklep premium': 'Premium shop',
    'Kup kryształy za prawdziwe pieniądze': 'Buy crystals with real money',
    'Pakiet': 'Pack', 'Cena': 'Price', 'Metoda płatności': 'Payment method', 'Karta': 'Card', 'Przelew': 'Transfer',
    'Płatność jest symulowana w wersji demonstracyjnej.': 'Payment is simulated in this demo version.',
    'Kup': 'Buy', 'Kupuję…': 'Buying…', 'Kupiono kryształy': 'Crystals purchased',
    'Przedmioty premium': 'Premium items', 'Przedmioty premium działają od razu po zakupie. Bonusy czasowe łączą się z innymi efektami.': 'Premium items are delivered immediately. Timed boosts stack with other effects.',
    'Brak wystarczającej liczby kryształów.': 'Not enough crystals.',
    'Sklep premium wymaga konta online. Zaloguj się, aby kupować kryształy i przedmioty premium.': 'The premium shop requires an online account. Log in to buy crystals and premium items.',
    'Zaloguj się': 'Log in',
    'Gildie': 'Guilds', 'Moja gildia': 'My guild', 'Brak gildii': 'No guild', 'Utwórz gildię': 'Create guild', 'Nazwa gildii': 'Guild name',
    'Tag (2–5 znaków)': 'Tag (2–5 chars)', 'Opis': 'Description', 'Członkowie': 'Members', 'Lider': 'Leader',
    'Dołącz': 'Join', 'Opuść gildię': 'Leave guild', 'Wyrzuć': 'Kick', 'Zapisz opis': 'Save description',
    'Nie należysz do żadnej gildii. Dołącz do istniejącej lub załóż własną.': 'You are not in any guild. Join an existing one or create your own.',
    'Gildia': 'Guild', 'Świat': 'World', 'Czat świata': 'World chat', 'Czat gildii': 'Guild chat',
    'Napisz wiadomość…': 'Type a message…', 'Wyślij': 'Send', 'Czat jest chwilowo wyłączony.': 'Chat is temporarily disabled.',
    'Brak wiadomości. Bądź pierwszy!': 'No messages yet. Be the first!',
    'Tytani': 'Titans', 'Tytani świata': 'World Titans', 'Atakuj': 'Attack', 'Atak automatyczny': 'Auto attack',
    'Pokonany': 'Defeated', 'Ożyje za': 'Respawns in', 'Udział': 'Participants', 'Moje obrażenia': 'My damage',
    'Brak obrażeń': 'No damage yet', 'Nagroda': 'Reward', 'Otrzymano nagrodę': 'Reward received',
    'Tytani to potężni bossowie świata, których pokonuje się w grupie. Obrażenia i nagrody dzielone są proporcjonalnie do udziału.': 'Titans are mighty world bosses defeated together. Damage and rewards are shared according to contribution.',
    'Wymagany poziom walki: 100.': 'Required combat level: 100.', 'Tytan pokonany!': 'Titan defeated!',
    'Ranking': 'Leaderboard', 'Poziom': 'Level', 'Złoto': 'Gold', 'Zadania': 'Quests', 'Obrażenia w Tytanach': 'Titan damage',
    'Gracz': 'Player', 'Gildia': 'Guild', 'Poziom łączny': 'Total level',
    'Gracze online': 'Players online', 'Gildii': 'Guilds', 'Graczy': 'Players',
    'Panel administratora': 'Admin Panel', 'Zarządzaj grą, użytkownikami i eventami.': 'Manage the game, users and events.',
    'Przegląd': 'Overview', 'Użytkownicy': 'Users', 'Eventy': 'Events', 'Ustawienia': 'Settings', 'Moderacja': 'Moderation',
    'Serwer działa poprawnie': 'Server is running', 'Użytkownicy łącznie': 'Total users', 'Online teraz': 'Online now',
    'Zablokowani': 'Blocked', 'Gildie': 'Guilds', 'Wiadomości': 'Messages', 'Aktywne eventy': 'Active events',
    'Blokady IP': 'IP bans', 'Tytani żywi': 'Titans alive', 'Zakupy premium': 'Premium purchases', 'Przychód': 'Revenue',
    'Kryształy w obiegu': 'Crystals in circulation', 'Ostatnie zdarzenia': 'Recent events', 'Szukaj użytkownika…': 'Search user…',
    'Zablokuj': 'Block', 'Odblokuj': 'Unblock', 'Wyrzuć z gry': 'Kick from game', 'Wycisz': 'Mute', 'Odcisz': 'Unmute',
    'Dodaj kryształy': 'Add crystals', 'Dodaj złoto': 'Add gold', 'Dodaj przedmiot': 'Add item', 'Reset zapisu': 'Reset save',
    'Usuń konto': 'Delete account', 'Zmień hasło': 'Change password', 'Blokuj IP': 'Ban IP', 'Odblokuj IP': 'Unban IP',
    'Powód': 'Reason', 'Czas (min)': 'Time (min)', 'Ilość': 'Amount', 'Przedmiot (ID)': 'Item (ID)', 'Nowe hasło': 'New password',
    'Zapisz ustawienia': 'Save settings', 'Przerwa techniczna': 'Maintenance mode', 'Wiadomość przerwy': 'Maintenance message',
    'Rejestracja otwarta': 'Registration open', 'Czat włączony': 'Chat enabled', 'Maks. długość czatu': 'Max chat length',
    'Globalny mnożnik XP': 'Global XP multiplier', 'Globalny mnożnik łupów': 'Global loot multiplier',
    'Globalny mnożnik złota': 'Global gold multiplier', 'Globalny mnożnik szybkości': 'Global speed multiplier',
    'Mnożnik eventów Tytanów': 'Titan event multiplier', 'Ogłoszenie': 'Announcement', 'Czas ogłoszenia (min)': 'Announcement time (min)',
    'Zapisz ogłoszenie': 'Save announcement', 'Nowy event': 'New event', 'Nazwa eventu': 'Event name', 'Typ': 'Type',
    'Mnożnik XP': 'XP multiplier', 'Mnożnik łupów': 'Loot multiplier', 'Mnożnik złota': 'Gold multiplier',
    'Mnożnik szybkości': 'Speed multiplier', 'Mnożnik farmy': 'Farm multiplier', 'Czas trwania (godz.)': 'Duration (hours)',
    'Włącz': 'Enable', 'Wyłącz': 'Disable', 'Usuń': 'Delete', 'Dodaj event': 'Add event', 'Czas': 'Time',
    'Aktor': 'Actor', 'Akcja': 'Action', 'Szczegóły': 'Details', 'Wiadomości czatu': 'Chat messages', 'Usuń wiadomość': 'Delete message',
    'Wyczyść czat świata': 'Clear world chat', 'Wyczyść czat gildii': 'Clear guild chat', 'Gildie w grze': 'Guilds in game',
    'Usuń gildię': 'Delete guild', 'Tytani — sterowanie': 'Titans — control', 'Resetuj Tytana': 'Reset Titan', 'HP %': 'HP %',
    'Zapisano zmiany.': 'Changes saved.', 'Brak danych.': 'No data.', 'Ładowanie…': 'Loading…',
    'Konto': 'Account', 'Zalogowany jako': 'Logged in as', 'Online': 'Online', 'Offline': 'Offline',
    'Zarządzaj kontem i grami': 'Manage account and games', 'Ustawienia konta': 'Account settings',
    'Wyloguj się z konta': 'Log out of account', 'Tryb offline — konto nieaktywne': 'Offline mode — account inactive',
    'Postęp online': 'Online progress', 'Zsynchronizowano': 'Synced', 'Synchronizacja…': 'Syncing…', 'Błąd synchronizacji': 'Sync error',
    'Eventy aktywne': 'Active events', 'Ogłoszenie': 'Announcement', 'Brak aktywnych eventów': 'No active events',
    'Premiowe bonusy': 'Premium bonuses', 'Czas': 'Time', 'Kupiono': 'Purchased', 'Otwórz': 'Open',
    'Otwieranie…': 'Opening…', 'Otworzono skrzynię': 'Chest opened', 'Skrzynia jest pusta.': 'Chest is empty.',
    'Tytuł ustawiony:': 'Title set:', 'Użyto:': 'Used:', 'Konto online wymagane do otwarcia skrzyni — otwarto lokalnie.': 'Online account required to open the chest — opened locally.',
    'Gracz': 'Player', 'Gildia': 'Guild', 'Rola': 'Role', 'Ostatnio widziany': 'Last seen', 'IP': 'IP',
    'Kryształy': 'Crystals', 'Poziom walki': 'Combat level', 'Zadania': 'Quests', 'Zapis': 'Save', 'Akcje': 'Actions',
    'administrator': 'administrator', 'gracz': 'player',
    'Wędrowiec': 'Wanderer', 'Poszukiwacz przygód': 'Adventurer', 'Obozowisko': 'Camp', 'Kolekcja zdobyczy': 'Trophy Collection',
    'Brak aktywnego zajęcia.': 'No active task.', 'Wybierz cel w panelu, a wyprawa ruszy sama.': 'Pick a goal in the panel and the adventure will run on its own.',
    'Witaj w Pikselowych Krainach! Wybierz zajęcie i pozwól, by wyprawa potoczyła się sama.': 'Welcome to Pikselowe Krainy! Pick a job and let the adventure run on its own.',
    'Autozapis co 5 s': 'Autosave every 5 s', 'Postęp offline do 8 h': 'Offline progress up to 8 h',
    'Ten przedmiot jest aktualnie założony.': 'This item is currently equipped.',
    'Możesz użyć potrawy teraz — działa tylko w walce.': 'You can use food now — it only works in combat.',
    'Potrawy działają tylko podczas polowania.': 'Food only works while hunting.',
    'Zdejmij przedmiot, aby go sprzedać': 'Unequip the item to sell it', 'Sprzedaj 1 sztukę': 'Sell 1 piece',
    'Szczegóły przedmiotu': 'Item details', 'Brak aktywnego zajęcia': 'No active task',
    'Brak nasion. Kup je w Sklepie.': 'No seeds. Buy them in the Shop.', 'Brak wolnych pól do zasiania.': 'No free fields to sow.',
    'Żaden plon nie jest jeszcze gotowy.': 'No crop is ready yet.', 'Ten plon nie jest jeszcze gotowy.': 'This crop is not ready yet.',
    'Ten przedmiot nie został jeszcze odkryty.': 'This item has not been discovered yet.',
    'To zadanie nie jest jeszcze ukończone.': 'This quest is not completed yet.',
    'Nowa wyprawa rozpoczęta! Powodzenia, wędrowcze.': 'A new adventure begins! Good luck, wanderer.',
    'Imię nie może być puste.': 'The name cannot be empty.', 'Dźwięk włączony.': 'Sound on.', 'Dźwięk wyłączony.': 'Sound off.',
    'Zwykły': 'Common', 'Unikatowy': 'Uncommon', 'Elitarny': 'Elite', 'Legendarny': 'Legendary',
    'Spokojna puszcza': 'Quiet Forest', 'Ciemna kopalnia': 'Dark Mine', 'Złoty brzeg jeziora': 'Golden Lakeshore',
    'Ciepła kuchnia': 'Warm Kitchen', 'Płomień kuźni': 'Forge Flame', 'Dymiący kocioł': 'Steaming Cauldron',
    'Kuźnia': 'Forge', 'Targ': 'Market', 'Targ wędrowny': 'Wandering Market', 'Zagroda': 'Pasture',
    'Brak mikstur. Uwarz je w Warzelni, by zyskać przewagę.': 'No potions. Brew some in the Brewery to gain the upper hand.',
    'Nie znaleziono przedmiotu.': 'Item not found.'
  };

  const DATA_DICT = (typeof window !== 'undefined' && window.I18N_DATA_EN) || {};
  const trName = n => DICT[n] || DATA_DICT[n] || n;

  let nameRe = null;
  function replaceNames(str) {
    if (!nameRe) {
      const keys = Object.keys(DATA_DICT)
        .filter(k => k.length >= 3 && /[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/.test(k) && !/[.·×\n]/.test(k))
        .sort((a, b) => b.length - a.length);
      if (!keys.length) { nameRe = /$^/; }
      else {
        const escRe = k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const alpha = 'A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż';
        nameRe = new RegExp(`(^|[^${alpha}])(${keys.map(escRe).join('|')})(?![${alpha}])`, 'g');
      }
    }
    return str.replace(nameRe, (m, pre, key) => pre + (DATA_DICT[key] || DICT[key] || key));
  }

  const PATTERNS = [
    [/^Poziom (\d+)$/, 'Level $1'],
    [/^Poziom (\d+) \/ (\d+)$/, 'Level $1 \/ $2'],
    [/^Poziom łączny(?: (\d+))?$/, (m, n) => (n ? `Total level ${n}` : 'Total level')],
    [/^Lv\. (\d+)$/, 'Lv. $1'],
    [/^Wymaga poziomu (\d+)$/, 'Requires level $1'],
    [/^Wymaga poziomu walki (\d+)$/, 'Requires combat level $1'],
    [/^Wymaga Lv\. (\d+)$/, 'Requires Lv. $1'],
    [/^Od Lv\. (\d+)$/, 'From Lv. $1'],
    [/^Wymaga rolnictwa Lv\. (\d+)$/, 'Requires farming Lv. $1'],
    [/^Wymaga poziomu rolnictwa (\d+)$/, 'Requires farming level $1'],
    [/^Wymaga poziomu hodowli (\d+)$/, 'Requires breeding level $1'],
    [/^Wymaga poziomu (\d+) walki$/, 'Requires combat level $1'],
    [/^Zadanie (\d+) z (\d+)( · ukończone)?$/, (m, a, b, c) => `Quest ${a} of ${b}${c ? ' · completed' : ''}`],
    [/^Pole (\d+)$/, 'Field $1'],
    [/^Zbieractwo · (.+)$/, (m, x) => `Gathering · ${trName(x)}`],
    [/^Rzemiosło · (.+)$/, (m, x) => `Crafting · ${trName(x)}`],
    [/^Gospodarstwo · (.+)$/, (m, x) => `Homestead · ${trName(x)}`],
    [/^Walka · (.+)$/, (m, x) => `Combat · ${trName(x)}`],
    [/^Wyprawa · (.+)$/, (m, x) => `Journey · ${trName(x)}`],
    [/^Świat online · (.+)$/, (m, x) => `Online World · ${trName(x)}`],
    [/^Mnożnik szybkości: ×(.+)$/, 'Speed multiplier: ×$1'],
    [/^\+1 szt\. za ([\d\s.,]+) zł$/, '+1 pc for $1 gold'],
    [/^([\d\s.,]+) zł\/szt\. · posiadasz ([\d\s.,]+)$/, '$1 gold\/pc · owned $2'],
    [/^(\d+)× · ([\d\s.,]+) zł$/, '$1× · $2 gold'],
    [/^Posiadasz: ([\d\s.,]+) · Wymaga rolnictwa Lv\. (\d+)$/, 'Owned: $1 · Requires Farming Lv. $2'],
    [/^Posiadasz: ([\d\s.,]+) · Rolnictwo Lv\. (\d+) ✓$/, 'Owned: $1 · Farming Lv. $2 ✓'],
    [/^(.+?) Rośnie (.+?)\. Plon: (.+?)\.$/, (m, desc, t, y) => `${trName(desc)} Grows in ${t}. Yield: ${y}.`],
    [/^(Wszystko|Rzadkie|Potrawy|Mikstury|Surowce|Ekwipunek|Łupy|Karty) (\d+)$/, (m, c, n) => `${trName(c)} ${n}`],
    [/^Pozostało (.+)$/, 'Remaining $1'],
    [/^Jeszcze (.+)$/, 'Still $1'],
    [/^Rośnie (.+)$/, 'Grows in $1'],
    [/^Cykl kończy się za (.+)$/, 'Cycle ends in $1'],
    [/^Masz (.+) zł$/, 'You have $1 gold'],
    [/^Masz (.+) iskier$/, 'You have $1 sparks'],
    [/^Posiadasz: (.+)$/, 'Owned: $1'],
    [/^Sprzedaj 1 \((.+) zł\)$/, 'Sell 1 ($1 gold)'],
    [/^\+(\d+) zł$/, '+$1 gold'],
    [/^(\d+) zł\/szt\.$/, '$1 gold\/pc'],
    [/^(\d+) iskier$/, '$1 sparks'],
    [/^(\d+) XP$/, '$1 XP'],
    [/^(\d+) – (\d+)$/, '$1 – $2'],
    [/^(\d+) godz\. (\d+) min$/, '$1 h $2 min'],
    [/^(\d+) min (\d+) s$/, '$1 min $2 s'],
    [/^(\d+) godz\.$/, '$1 h'],
    [/^Tytuł: (.+)$/, (m, name) => `Title: ${trName(name)}`],
    [/^Karta: (.+)$/, (m, name) => `Card: ${trName(name)}`],
    [/^Karta (.+)$/, 'Card $1'],
    [/^(\d+) \/ (\d+) odkrytych$/, '$1 \/ $2 discovered'],
    [/^(\d+)% kolekcji$/, '$1% collection'],
    [/^(\d+) \/ (\d+)$/, '$1 \/ $2'],
    [/^Twój wynik: (.+)$/, 'Your score: $1'],
    [/^(\d+) graczy online$/, '$1 players online'],
    [/^Pełny plecak · (\d+) (rodzaj[\wąćęłńóśźż]*), ([\d\s.,]+) szt\.$/, (m, n, r, q) => `Full backpack · ${n} types, ${q} pcs`],
    [/^Masz (\d+) (rodzaj[\wąćęłńóśźż]*) przedmiotów \(([\d\s.,]+) sztuk łącznie\)\. Kliknij przedmiot, aby go użyć, założyć lub sprzedać\.$/,
      (m, n, r, q) => `You have ${n} items (${q} pcs total). Click an item to use, equip or sell it.`],
    [/^([\d\s.,]+) szt\. · ([\d\s.,]+) zł$/, '$1 pcs · $2 gold'],
    [/^Masz: ([\d\s.,]+)$/, 'You have: $1'],
    [/^([\d\s.,]+) zł$/, '$1 gold'],
    [/^Kupiono przedmiot premium: (.+)$/, (m, n) => `Premium item purchased: ${trName(n)}`],
    [/^Kupiono: (.+)$/, (m, x) => `Bought: ${x}`],
    [/^Nowy poziom: (.+) \((\d+)\)!$/, (m, sk, lv) => `New level: ${trName(sk)} (${lv})!`],
    [/^Awans: (.+) osiąga poziom (\d+)\.$/, (m, sk, lv) => `Level up: ${trName(sk)} reaches level ${lv}.`],
    [/^Wymagany poziom (\d+) umiejętności (.+)\.$/, (m, lv, sk) => `Requires ${trName(sk)} level ${lv}.`],
    [/^Wymagany poziom walki (\d+)\.$/, 'Requires combat level $1.'],
    [/^Wymagany poziom (\d+)\.$/, 'Requires level $1.'],
    [/^(.+) wymaga poziomu walki (\d+)\.$/, (m, n, lv) => `${trName(n)} requires combat level ${lv}.`],
    [/^(.+) wymaga poziomu rolnictwa (\d+)\.$/, (m, n, lv) => `${trName(n)} requires farming level ${lv}.`],
    [/^(.+) wymaga poziomu hodowli (\d+)\.$/, (m, n, lv) => `${trName(n)} requires breeding level ${lv}.`],
    [/^Rzadki okaz: (.+)!$/, (m, n) => `Rare find: ${n}!`],
    [/^Rzadki łup: (.+)!$/, (m, n) => `Rare loot: ${n}!`],
    [/^Pokonano bossa: (.+)!$/, (m, n) => `Boss defeated: ${n}!`],
    [/^Ukończono zadanie: (.+)!$/, (m, q) => `Quest completed: ${q}!`],
    [/^Odebrano nagrodę za zadanie „(.+)”\.$/, (m, q) => `Claimed the reward for quest "${q}".`],
    [/^Brak składników: (.+)\.( Wytwarzanie przerwane\.)?$/, (m, x, y) => `Missing ingredients: ${x}.${y ? ' Crafting interrupted.' : ''}`],
    [/^Brak paszy: (.+)\.$/, 'Missing feed: $1.'],
    [/^Brak nasion: (.+)\.( Kup je w Sklepie\.)?$/, (m, n, y) => `No seeds: ${n}.${y ? ' Buy them in the Shop.' : ''}`],
    [/^Brak złota\. Potrzebujesz ([\d\s.,]+) zł\.$/, 'Not enough gold. You need $1 gold.'],
    [/^Brak iskier\. Potrzebujesz (\d+), masz (\d+)\.$/, 'Not enough sparks. You need $1, you have $2.'],
    [/^Sprzedano: (\d+)× (.+) \(\+([\d\s.,]+) zł\)\.$/, (m, n, it, g) => `Sold: ${n}× ${it} (+${g} gold).`],
    [/^Sprzedano: (\d+)× (.+) za ([\d\s.,]+) zł\.$/, (m, n, it, g) => `Sold: ${n}× ${it} for ${g} gold.`],
    [/^Kupiono: (\d+)× (.+)\.$/, (m, n, it) => `Bought: ${n}× ${it}.`],
    [/^Kupiono w targu: (\d+)× (.+) za ([\d\s.,]+) zł\.$/, (m, n, it, g) => `Bought at the market: ${n}× ${it} for ${g} gold.`],
    [/^Założono: (.+)\.$/, (m, it) => `Equipped: ${it}.`],
    [/^Zdjęto: (.+)\.$/, (m, it) => `Unequipped: ${it}.`],
    [/^Wypito: (.+) \((.+)\)\.$/, (m, it, b) => `Drank: ${it} (${b}).`],
    [/^Zjedzono: (.+) \(\+(\d+) HP\)\.$/, (m, it, hp) => `Ate: ${it} (+${hp} HP).`],
    [/^Auto-jedzenie: (.+) \(\+(\d+) HP\)\.$/, (m, it, hp) => `Auto-eat: ${it} (+${hp} HP).`],
    [/^Zapisano imię: (.+)\.$/, 'Name saved: $1.'],
    [/^Bohater przyjmuje imię: (.+)\.$/, 'The hero takes the name: $1.'],
    [/^Powrót po (.+?): (.+?)\.$/, (m, time, sum) => `Return after ${time}: ${sum}.`],
    [/^Po nieobecności \((.+?)\): (.+?)\.$/, (m, time, sum) => `After being away (${time}): ${sum}.`]
  ];

  function translateCore(str) {
    if (current !== 'en' || !str) return str;
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(str);
    if (!m) return str;
    const lead = m[1], core = m[2], tail = m[3];
    if (!core || !/[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/.test(core)) return str;
    let out = DICT[core];
    if (!out && Object.prototype.hasOwnProperty.call(DATA_DICT, core)) out = DATA_DICT[core];
    if (!out) {
      for (const [re, rep] of PATTERNS) {
        if (re.test(core)) { out = core.replace(re, rep); break; }
      }
    }
    if (out) {
      out = replaceNames(out);
      return lead + out + tail;
    }
    // Unit-level fallbacks for mixed phrases.
    let s = core
      .replace(/^Zapisz (.*)$/i, 'Save $1')
      .replace(/^Kupiono: (.*)$/, 'Bought: $1')
      .replace(/^Kupiono przedmiot premium: (.*)$/, 'Premium item purchased: $1')
      .replace(/^Sprzedano: (.*)$/, 'Sold: $1')
      .replace(/^Zebrano: (.*)$/, 'Gathered: $1')
      .replace(/^Wytworzono: (.*)$/, 'Crafted: $1')
      .replace(/^Założono: (.*)$/, 'Equipped: $1')
      .replace(/^Zdjęto: (.*)$/, 'Unequipped: $1')
      .replace(/^Wypito: (.*)$/, 'Drank: $1')
      .replace(/^Zjedzono: (.*)$/, 'Ate: $1')
      .replace(/^Auto-jedzenie: (.*)$/, 'Auto-eat: $1')
      .replace(/^Rozpoczęto: (.*)$/, 'Started: $1')
      .replace(/^Rozpoczęto wytwarzanie: (.*)$/, 'Started crafting: $1')
      .replace(/^Rozpoczęto polowanie: (.*)$/, 'Hunting started: $1')
      .replace(/^Zasiano: (.*)$/, 'Sown: $1')
      .replace(/^Nakarmiono: (.*)$/, 'Fed: $1')
      .replace(/^Odebrano: (.*)$/, 'Collected: $1')
      .replace(/^Zebrano plony \((\d+)\): (.*)$/, 'Harvested crops ($1): $2')
      .replace(/^Zebrano z pola (\d+): (.*)$/, 'Harvested from field $1: $2')
      .replace(/^Zebrano plony z (\d+) pól: (.*)$/, 'Harvested from $1 fields: $2')
      .replace(/^Pokonano (.*)$/, 'Defeated $1')
      .replace(/^Pokonany przez (.*)\. Powstajesz za chwilę…$/, 'Defeated by $1. Rising again shortly…')
      .replace(/^Pokonany przez (.*)!$/, 'Defeated by $1!')
      .replace(/^Przerwano (.*)$/, 'Stopped $1')
      .replace(/\+(\d+) ataku/g, '+$1 attack')
      .replace(/\+(\d+) obrony/g, '+$1 defense')
      .replace(/\+(\d+) życia/g, '+$1 health')
      .replace(/(\d+)% kryta/g, '$1% crit')
      .replace(/ · założone/g, ' · equipped')
      .replace(/(\d[\d\s.,]*)\s*zł\b/g, '$1 gold')
      .replace(/(\d[\d\s.,]*)\s*szt\./g, (mm, n) => n.trim() + ' pcs')
      .replace(/(\d[\d\s.,]*)\s*iskier\b/g, (mm, n) => n.trim() + ' sparks');
    s = replaceNames(s);
    if (s !== core) out = s;
    return out ? lead + out + tail : str;
  }

  function t(key, vars) {
    let out = current === 'en' ? translateCore(key) : key;
    if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return out;
  }

  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, CANVAS: 1, SVG: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };
  const ATTRS = ['title', 'placeholder', 'aria-label'];
  function skipEl(el) {
    if (!el || el.nodeType !== 1) return false;
    if (SKIP_TAGS[el.tagName]) return true;
    if (el.hasAttribute && (el.hasAttribute('data-no-i18n') || el.getAttribute('data-i18n') === 'off')) return true;
    return false;
  }
  function skipNode(node) {
    let el = node.nodeType === 1 ? node : node.parentNode;
    while (el) { if (skipEl(el)) return true; el = el.parentNode; }
    return false;
  }
  function translateNode(node) {
    if (current !== 'en' || !node) return;
    if (node.nodeType === 3) {
      if (skipNode(node)) return;
      const v = node.nodeValue, nv = translateCore(v);
      if (nv !== v) {
        node._pkOrigText = v;
        node.nodeValue = nv;
      }
      return;
    }
    if (node.nodeType !== 1) return;
    if (skipEl(node)) return;
    if (node.matches && node.matches('input,select,textarea')) { /* attributes only */ }
    else if (node.nodeType === 1 && node.id !== 'app' && node.closest && node.closest('[data-no-i18n]')) return;
    ATTRS.forEach(a => {
      if (!node.hasAttribute || !node.hasAttribute(a)) return;
      const v = node.getAttribute(a), nv = translateCore(v);
      if (nv !== v) {
        if (!node._pkOrigAttrs) node._pkOrigAttrs = {};
        node._pkOrigAttrs[a] = v;
        node.setAttribute(a, nv);
      }
    });
    if (node.tagName === 'INPUT' && node.type === 'submit' && node.value) {
      const nv = translateCore(node.value); if (nv !== node.value) {
        node._pkOrigValue = node.value;
        node.value = nv;
      }
    }
    if (node.tagName === 'OPTION' && node.textContent) return;
    if (node.childNodes && node.childNodes.length) {
      for (let i = 0; i < node.childNodes.length; i++) translateNode(node.childNodes[i]);
    }
  }
  function restoreTree(root) {
    if (!root) return;
    const start = root.nodeType === 3 ? root : root;
    const walker = document.createTreeWalker(start, NodeFilter.SHOW_TEXT, null);
    let n = start.nodeType === 3 ? start : walker.nextNode();
    while (n) {
      if (n._pkOrigText != null) n.nodeValue = n._pkOrigText;
      n = walker.nextNode();
    }
    const roots = root.nodeType === 1 ? [root] : [];
    if (root.nodeType === 1 && root.querySelectorAll) {
      const els = root.querySelectorAll('*');
      for (let i = 0; i < els.length; i++) roots.push(els[i]);
    }
    for (const el of roots) {
      const oa = el._pkOrigAttrs;
      if (oa) for (const a of Object.keys(oa)) el.setAttribute(a, oa[a]);
      if (el._pkOrigValue != null && el.tagName === 'INPUT') el.value = el._pkOrigValue;
    }
  }
  function translateTree(root) {
    if (current !== 'en' || !root) return;
    if (root.nodeType === 3) { translateNode(root); return; }
    translateNode(root);
  }

  let pending = null;
  function schedule() {
    if (current !== 'en' || pending) return;
    pending = setTimeout(() => { pending = null; translateTree(document.body); }, 30);
  }
  function startObserver() {
    if (typeof MutationObserver === 'undefined' || !document.body) return;
    const obs = new MutationObserver((muts) => {
      if (current !== 'en') return;
      for (const m of muts) {
        if (m.type === 'childList') {
          for (const n of m.addedNodes) translateTree(n);
        } else if (m.type === 'characterData') {
          translateTree(m.target);
        } else if (m.type === 'attributes') {
          if (ATTRS.includes(m.attributeName)) translateNode(m.target);
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    if (current === 'en') translateTree(document.body);
  }

  const listeners = [];
  function setLang(lang) {
    current = lang === 'en' ? 'en' : 'pl';
    try { localStorage.setItem(KEY, current); } catch (err) { /* ignore */ }
    document.documentElement.lang = current;
    if (current === 'en') translateTree(document.body);
    else restoreTree(document.body);
    listeners.forEach(fn => { try { fn(current); } catch (err) { /* ignore */ } });
  }

  document.documentElement.lang = current;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startObserver);
  else startObserver();

  window.I18N = {
    get lang() { return current; },
    get isEn() { return current === 'en'; },
    set: setLang,
    t, tr: translateCore, translateTree,
    onChange(fn) { listeners.push(fn); }
  };
})();
