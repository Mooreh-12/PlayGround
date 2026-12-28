# PlayGround

# PlayGround — Eldoria Online

Mobilne MMORPG przeglądarkowe: cztery krainy, trzy klasy, questy, ekwipunek z rzadkościami, walka, podróże oraz tryb wieloosobowy z kontami, rankingiem, czatem i obecnością graczy.

## Uruchomienie

```bash
npm start   # serwer gry + backend na http://localhost:3000 (PORT nadpisuje port)
npm test    # testy integracyjne API (node --test)
```

Serwer nie wymaga zewnętrznych zależności (Node.js 20+). Dane kont, zapisów chmurowych i czatu trafiają do pliku `.eldoria-data/db.json` (katalog można zmienić przez `ELDORIA_DATA_DIR`). Na czas prac nad kodem można użyć trybu gościa — zapis działa wtedy tylko w `localStorage`.

## Tryb wieloosobowy

- **Konta i sesje** — rejestracja/logowanie, hasła hashowane przez `scrypt`, sesje Bearer ważne 30 dni, wylogowanie unieważnia sesję.
- **Zapis w chmurze** — `/api/save` waliduje format v2, przycina wartości i odrzuca starsze zapisy z innych urządzeń.
- **Ranking** — `/api/leaderboard` liczy pozycje po stronie serwera z zapisanych postaci (poziom, XP, zadania, złoto, zabójstwa); konto `Kuba` jest wyłączone z klasyfikacji i widzi panel administratora.
- **Czat i obecność** — cztery kanały czatu, wiadomości z historią, pozycje i klasy graczy online; strumień SSE `/api/events` używa jednorazowych biletów `/api/stream-ticket`.
- **Tryb gościa** — można czytać publiczny ranking i czat, ale zapis do chmury, pisanie i obecność wymagają zalogowania.

> Uwaga wdrożeniowa: domyślny plik `.eldoria-data/db.json` oraz pamięć procesu (sesje, obecność, limity) nie są trwałym ani współdzielonym magazynem produkcyjnym. Przy wielu instancjach lub restarcie hosta podmień warstwę danych na bazę/Redis i trzymaj sesje oraz SSE poza pojedynczym procesem.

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
