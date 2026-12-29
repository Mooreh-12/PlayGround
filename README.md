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

---

## ChemioMistrz — aplikacja do nauki chemii

Polskojęzyczna gra edukacyjna: cała tablica Mendelejewa (118 pierwiastków), 69 wzorów i związków, tryby nauki, wyzwania na czas, pamięć oraz pojedynek 2 graczy.

### Funkcje

- **Pierwsze uruchomienie** — ekran powitalny z prośbą o podanie nicku (zapisywany w `localStorage`, można go później zmienić w profilu na stronie głównej).
- **Tryb 2 graczy lokalnie** — obaj gracze grają na jednym ekranie.
- **Tryb 2 graczy online** — szybkie dopasowanie: gracz wybiera „Z kimś online” i klika „Szukaj przeciwnika”. Aplikacja automatycznie łączy go z inną osobą, która teraz szuka gry (kolejka na publicznym brokerze MQTT przez WebSocket, bez kodów pokojów). Po dopasowaniu gospodarz ustala liczbę pytań i zakres, a pytania, czas, odpowiedzi i wyniki są synchronizowane na obu urządzeniach.
- **Odkrywcy pierwiastków** — 36 polskich sylwetek naukowców ze zdjęciami (Wikimedia Commons), opisem dokonań, ciekawostkami i powiązaniem z pierwiastkami; wyszukiwanie, filtry epok, „Odkrywca dnia” i Quiz odkrywców.
- **Ciekawostka dnia** — codziennie zmieniająca się ciekawostka chemiczna, możliwość przeglądania całej kolekcji, kopiowania treści i zdobywania XP.
- **Laboratorium atomów, łączenie pierwiastków i tryb idle** — nagrody z quizów (legendarny, elitarny, unikatowy) trafiają do ekwipunku i ładują automatyczną syntezę (idle), która z czasem przygotowuje kolejne próbki z puli nagród. W reaktorze łączysz pierwiastki według przepisów, tworząc i ulepszając modele 18 atomów z polskimi opisami właściwości i zastosowań. Modele atomów mają zoptymalizowaną, lekką oprawę 3D (CSS 3D, bez WebGL) widoczną w laboratorium, karcie atomu, karcie pierwiastka i na stronie głównej.
- **Zapis postępu** — XP, poziom, seria, osiągnięcia, błędy, ekwipunek, atomy, stan syntezy idle i ustawienia w `localStorage`.

### Uruchomienie w przeglądarce

```bash
./start.sh
# lub:
python3 -m http.server 3002 --bind 0.0.0.0
# http://localhost:3002/
```

### Android (WebView)

Projekt Android znajduje się w katalogu `android/`. Aplikacja webowa (`index.html`, `styles.css`, `app.js`, `data.js`, `extras.js`, `assets/`) jest automatycznie kopiowana do zasobów APK podczas budowy, więc nie ma drugiej kopii kodu.

```bash
cd android
# Debug APK:
gradle assembleDebug
# Wydanie podpisane (wymaga android/keystore.properties):
gradle assembleRelease
```

Gotowe pliki trafiają do `android/app/build/outputs/apk/`, a skopiowane wydania do katalogu `dist/`:

- `dist/ChemioMistrz-1.0.0-debug.apk`
- `dist/ChemioMistrz-1.0.0-release.apk`

Wymagania: JDK 17+, Android SDK (platforma 36, build-tools 36). Do podpisania wydania skonfiguruj `android/keystore.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`).
