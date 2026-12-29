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

## Meridian — interaktywny atlas świata

Polskojęzyczny globus 3D z profilami **200 krajów i terytoriów** oraz przeglądem **53 trwających konfliktów zbrojnych** (migawka danych: **29 grudnia 2026 r.**).

### Co potrafi aplikacja

- **Globus** — obrót (przeciąganie, strzałki, automatyczny obrót), zoom (kółko myszy, gest szczypania, przyciski, `+`/`-`), powrót do wybranego kraju (`0`).
- **Trzy tryby mapy** — religie dominujące, mapa polityczna oraz konflikty zbrojne z pulsującymi znacznikami punktów zapalnych.
- **Wybór kraju** — kliknięcie na globusie, lista alfabetyczna z filtrowaniem, wyszukiwanie (`/`) lub losowy kraj.
- **Profil kraju** — ludność, powierzchnia, długość życia, stolica, języki, waluta, wykres struktury wyznaniowej, notka kulturowa oraz karty aktywnych konfliktów (strony, data rozpoczęcia, czas trwania, opis, link do Wikipedii).
- **Wybór konfliktu** — z listy, ze znacznika na globusie albo wyszukiwarki; profil automatycznie przewija się do właściwej karty.
- **Źródła i metodyka** — okno „O atlasie” z opisem zakresu danych, źródłami, sposobem czytania globusa i ograniczeniami.
- **Responsywność** — osobne układy dla desktopu, tabletu (szuflada) i telefonu, z obsługą klawiatury.

### Źródła danych

| Zakres | Źródło |
| --- | --- |
| Ludność, długość życia | World Bank Open Data (WDI) + spisy/szacunki urzędowe dla 5 profili |
| Struktura wyznaniowa | CIA World Factbook, uzupełniony spisami krajowymi |
| Nazwy, stolice, powierzchnia, języki, waluty | `world-countries`, Wikidata |
| Granice i geometria | Natural Earth (`world-atlas`) |
| Konflikty i kultura | Opracowanie redakcyjne na podstawie doniesień prasowych, raportów i Wikipedii |

### Uruchomienie

```bash
npm install
npm run dev      # serwer deweloperski (domyślnie http://localhost:5173)
npm run build    # produkcyjny build do dist/
npm run preview  # podgląd builda
```

### Struktura projektu

- `index.html` — polski szkielet aplikacji (pasek górny, scena globusa, panel profilu, szuflada, modal).
- `src/main.js` — logika aplikacji: wyszukiwanie, listy, profil, konflikty, modal metodyki.
- `src/globe.js` — renderowanie i interakcja globusa (D3 geo + TopoJSON), znaczniki konfliktów.
- `src/utils.js` — formatowanie polskich liczb i dat, ikony, flagi.
- `src/styles/` — style responsywne (baza, globus, profil, nakładki).
- `src/data/countries.json` — 200 profili krajów.
- `src/data/conflicts.json` — 53 konflikty zbrojne.

> Dane mają charakter informacyjny i nie służą do podejmowania decyzji humanitarnych ani prawnych.
