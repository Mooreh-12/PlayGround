# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/Mooreh-12/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/Mooreh-12/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/Mooreh-12/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/Mooreh-12/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/Mooreh-12/PlayGround).
- 🛠️ [Check build runs](https://github.com/Mooreh-12/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/Mooreh-12/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/Mooreh-12).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->

## Atlas War — interaktywny atlas świata i konfliktów

Polskojęzyczny globus 3D z profilami **200 krajów i terytoriów**, przeglądem **53 trwających konfliktów zbrojnych**, oceną **30 stref ryzyka konfliktu** oraz danymi o migracjach (migawka danych: **29 grudnia 2026 r.**).

### 📱 Pobierz aplikację na Androida (APK)

- **[Atlas-War-1.0.0.apk — pobierz z GitHub Releases](https://github.com/Mooreh-12/PlayGround/releases/download/atlas-war-v1.0.0/Atlas-War-1.0.0.apk)** (podpisany, 1,9 MB, Android 7.0+)
- Wersja online: [aplikacja w przeglądarce](https://live-52604542890-1.omgithub.com/) — przycisk **APK** w górnym pasku prowadzi do tego samego pliku.

Aplikacja Android działa offline — zawiera cały build webowy w zasobach. Obsługuje powiadomienia systemowe (`window.AtlasWarNative.notify`), natywną prośbę o zgodę na powiadomienia oraz lokalizację GPS przez most `window.AtlasWarNative`.

### Co potrafi aplikacja

- **Globus** — obrót (przeciąganie, strzałki, automatyczny obrót), zoom (kółko myszy, gest szczypania, przyciski, `+`/`-`), powrót do wybranego kraju (`0`) oraz centrowanie na lokalizacji użytkownika z jej znacznikiem na globusie.
- **Cztery tryby mapy** — religie dominujące, mapa polityczna, konflikty zbrojne z pulsującymi znacznikami punktów zapalnych oraz strefy ryzyka konfliktu (wysokie, podwyższone, do obserwacji) z diamentowymi znacznikami.
- **Wybór kraju** — kliknięcie na globusie, lista alfabetyczna z filtrowaniem, wyszukiwanie (`/`) lub losowy kraj.
- **Profil kraju** — ludność, powierzchnia, długość życia, stolica, języki, waluta, **migracje i przekazy pieniężne** (saldo migracji, zasób imigrantów, przekazy w USD i % PKB z World Bank Open Data), wykres struktury wyznaniowej, notka kulturowa, **ciekawostki** wyliczane z danych, karty aktywnych konfliktów (strony, data rozpoczęcia, czas trwania, opis, przybliżone ofiary, link do Wikipedii), sekcja ryzyka konfliktu z oceną 0–100, czynnikami i krajami w strefie oraz **ocena profilu** i przycisk **Obserwuj**.
- **Alerty i powiadomienia** — centrum alertów o konfliktach, atakach i strefach ryzyka z filtrami (wszystkie, konflikty, ryzyko, obserwowane, nieprzeczytane), oznaczaniem jako przeczytane i powiadomieniami systemowymi (Web Notifications lub natywne w APK). Obserwowane kraje wyróżniają swoje alerty.
- **Społeczność lokalna** — oceny profili i raportu, lista obserwowanych krajów, przeczytane alerty i ustawienia powiadomień są zapisywane wyłącznie lokalnie na urządzeniu (`localStorage`).
- **Strefy ryzyka** — zakładka „Zagrożenia”, wyszukiwarka, szybkie skróty i karty w profilu kraju; kliknięcie znacznika, wpisu lub wyniku raportu przenosi globus do wybranej strefy.
- **Raport dnia** — dzienny panel statystyk: liczba i intensywność konfliktów, ludność krajów nimi objętych, szacunki ofiar (od początku i w 2026 r., średnie dzienne, wskaźniki na 100 tys.), pełne statystyki krajów objętych konfliktami, rozkład regionalny, dekadowy i wyznaniowy, szacowana liczba wyznawców, **statystyki migracyjne i przekazów pieniężnych**, **ciekawostki globalne**, statystyki stref ryzyka (poziomy, regiony, religie, pełna tabela), konflikt dnia, tabela wszystkich konfliktów oraz ocena raportu. Odświeża się automatycznie codziennie o skonfigurowanej godzinie (domyślnie 06:00 czasu lokalnego) i przy każdym otwarciu; pokazuje odliczanie do kolejnego odświeżenia.
- **Wybór konfliktu** — z listy, ze znacznika na globusie albo wyszukiwarki; profil automatycznie przewija się do właściwej karty.
- **Źródła i metodyka** — okno „O atlasie” z opisem zakresu danych, źródłami, sposobem czytania globusa i ograniczeniami.
- **Wydajność globusa** — szybka baza geometryczna 1:110 m, szczegółowa geometria 1:50 m tylko dla wybranego kraju (rysowana po zatrzymaniu ruchu), łączenie renderowania w klatkach `requestAnimationFrame`, limitowanie obrotu automatycznego do ~30 fps i ograniczenie animacji SVG.
- **Responsywność** — osobne układy dla desktopu, tabletu (szuflada) i telefonu, z obsługą klawiatury.

### Źródła danych

| Zakres | Źródło |
| --- | --- |
| Ludność, długość życia | World Bank Open Data (WDI) + spisy/szacunki urzędowe dla 5 profili |
| Struktura wyznaniowa | CIA World Factbook, uzupełniony spisami krajowymi |
| Nazwy, stolice, powierzchnia, języki, waluty | `world-countries`, Wikidata |
| Granice i geometria | Natural Earth (`world-atlas`) |
| Konflikty, ofiary i kultura | Opracowanie redakcyjne na podstawie doniesień prasowych, raportów ONZ/ACLED i Wikipedii; liczby ofiar to szacunki |
| Strefy ryzyka konfliktu | Ocena redakcyjna 0–100 na podstawie ONZ, ACLED, International Crisis Group i doniesień prasowych; nie jest to oficjalny wskaźnik ani prognoza |
| Migracje i przekazy pieniężne | World Bank Open Data (WDI, UN DESA, IMF Balance of Payments); lokalna migawka `src/data/migration.json` pobierana skryptem `scripts/fetch-migration.mjs` |

### Uruchomienie

```bash
npm install
npm run dev      # serwer deweloperski (domyślnie http://localhost:5173)
npm run build    # produkcyjny build do dist/
npm run preview  # podgląd builda
npm run refresh  # scheduler codziennego odświeżania (06:00)
node scripts/fetch-migration.mjs  # ręczne odświeżenie migawki migracyjnej
npm run apk      # budowa podpisanego APK do public/download/
```

### Budowa APK

`npm run apk` uruchamia `scripts/build-apk.sh`: buduje stronę Vite, pakuje ją do zasobów Androida (`assets/www`), kompiluje `MainActivity` (WebView + most `AtlasWarNative`), podpisuje APK kluczem z `android/keystore/` i zapisuje plik w `public/download/Atlas-War-1.0.0.apk` oraz `dist/download/`. Wymagany jest Android SDK (`ANDROID_HOME`) z platformą `android-36` i build-tools (domyślnie `36.1.0`). Domyślne hasło demonstracyjnego keystore to `atlaswar2026` (można nadpisać zmiennymi `ATLAS_KEYSTORE`, `ATLAS_KEY_ALIAS`, `ATLAS_KEY_PASS`).

### Codzienne odświeżanie danych

Skrypt `scripts/refresh.mjs` waliduje dane źródłowe, przelicza podsumowanie i zapisuje manifest `src/data/snapshot.json` oraz `public/refresh.json`. **Nie pobiera danych na żywo** — dane bazowe pozostają kuratorowanym snapshotem, a odświeżeniu podlega zestawienie i data odświeżenia. Godzinę można ustawić parametrem `--hour` (domyślnie `06:00`, czas lokalny) oraz strefą `--tz`.

```bash
npm run refresh                 # lekki scheduler: codziennie o 06:00
node scripts/refresh.mjs --hour 07:30            # scheduler o wybranej godzinie
node scripts/refresh.mjs --once                  # jedno odświeżenie teraz
node scripts/refresh.mjs --once --build          # odświeżenie + build produkcyjny
node scripts/refresh.mjs --hour 06:30 --tz Europe/Warsaw --cron  # linia crontab
node scripts/refresh.mjs --dry-run               # tylko walidacja i podsumowanie
```

Przykładowa linia crontab jest wypisywana przez `--cron`. Do wczytania danych z innego katalogu służy `--input KATALOG`, a do ustawienia daty migawki `--date RRRR-MM-DD`.

### Struktura projektu

- `index.html` — polski szkielet aplikacji (pasek górny, scena globusa, panel profilu, szuflada, modal).
- `src/main.js` — logika aplikacji: wyszukiwanie, listy, profil, konflikty, strefy ryzyka, modal metodyki.
- `src/report.js` — obliczenia i widok raportu dnia wraz z odświeżaniem o wybranej godzinie.
- `src/globe.js` — renderowanie i interakcja globusa (D3 geo + TopoJSON), znaczniki konfliktów i stref ryzyka.
- `src/risk.js` — poziomy ryzyka, indeksowanie stref i kraju.
- `src/stats.js` — czyste funkcje statystyczne (ofiary, wskaźniki krajowe).
- `src/utils.js` — formatowanie polskich liczb i dat, ikony, flagi.
- `src/styles/` — style responsywne (baza, globus, profil, nakładki).
- `src/data/countries.json` — 200 profili krajów.
- `src/data/conflicts.json` — 53 konflikty zbrojne z szacunkami ofiar.
- `src/data/risk.json` — 30 stref ryzyka konfliktu z oceną i czynnikami.
- `src/data/migration.json` — migawka wskaźników migracyjnych i przekazów z World Bank Open Data (195 krajów).
- `src/alerts.js` — budowanie alertów o konfliktach, atakach i strefach ryzyka.
- `src/community.js` — lokalne oceny, obserwowane kraje, przeczytane alerty i powiadomienia.
- `src/trivia.js` — ciekawostki krajowe i globalne wyliczane z danych.
- `scripts/fetch-migration.mjs` — ręczne pobieranie migawki migracyjnej z World Bank Open Data.
- `scripts/build-apk.sh`, `android/` — budowa podpisanego APK (WebView + natywny most powiadomień i lokalizacji).
- `src/data/snapshot.json` — data migawki, godzina odświeżania i podsumowanie liczbowe.
- `scripts/refresh.mjs` — walidacja, odświeżanie i harmonogram dzienny.
- `public/refresh.json` — manifest odświeżenia dostępny statycznie.

> Dane mają charakter informacyjny i nie służą do podejmowania decyzji humanitarnych ani prawnych. Raport dnia przelicza statystyki na podstawie migawki z 29 grudnia 2026 r. i nie pobiera danych na żywo. Oceny ryzyka są redakcyjne i nie stanowią prognozy.
