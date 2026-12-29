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
- **Laboratorium atomów, łączenie pierwiastków i tryb idle** — nagrody z quizów (legendarny, elitarny, unikatowy) trafiają do ekwipunku i ładują automatyczną syntezę (idle), która z czasem przygotowuje kolejne próbki z puli nagród (1 ładunek na 30 s, maks. 8 godzin offline i 12 oczekujących próbek). W reaktorze łączysz pierwiastki według przepisów, tworząc i ulepszając modele 18 atomów z polskimi opisami właściwości i zastosowań.
- **Modele cząsteczek „kule i pałeczki”** — wszystkie 69 wzorów i związków oraz karty pierwiastków mają kompaktowe, lekkie modele 3D (CSS 3D, bez WebGL) budowane z parsera formuł: kolorowe kule atomów połączone pałeczkami wiązań. Modele można **obracać przeciągnięciem** (na dotyk i mysz), a w dużych kartach także strzałkami klawiatury; animacje i aktualizacje obrotu są zoptymalizowane (delegacja zdarzeń + `requestAnimationFrame`).
- **Powiadomienia i darmowa skrzynka** — trwały system powiadomień o nagrodach, osiągnięciach, poziomach i automatycznej syntezie. Przy pierwszym uruchomieniu pojawia się powiadomienie powitalne, a w darmowej skrzynce (górny pasek i profil) czeka prezent powitalny: 2 unikatowe próbki — wodór (H) i tlen (O) — do połączenia w model wody. Na Androidzie dostępne są również systemowe powiadomienia z prośbą o uprawnienie `POST_NOTIFICATIONS`.
- **Zapis postępu** — XP, poziom, seria, osiągnięcia, błędy, ekwipunek, atomy, stan syntezy idle, powiadomienia, odebrany prezent i ustawienia w `localStorage`.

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

### Pobieranie APK (1.0.0)

- [ChemioMistrz-1.0.0-release.apk](https://raw.githubusercontent.com/Mooreh-12/PlayGround/apk-download/dist/ChemioMistrz-1.0.0-release.apk) — wydanie podpisane (4881440 B)
- [ChemioMistrz-1.0.0-debug.apk](https://raw.githubusercontent.com/Mooreh-12/PlayGround/apk-download/dist/ChemioMistrz-1.0.0-debug.apk) — wersja debug (5342994 B)

Sumy SHA-256:

```text
45a89b84b886d6e41e1c0b122eb55614e7124df867069b55b6f240b691e69bc6  ChemioMistrz-1.0.0-release.apk
7b3d38631ec6dcaa86b3ebbd699eeaf9040c88fe59ca55e305171b2a96675632  ChemioMistrz-1.0.0-debug.apk
```

Wymagania: JDK 17+, Android SDK (platforma 36, build-tools 36). Do podpisania wydania własnym kluczem skonfiguruj `android/keystore.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`); bez tego pliku `assembleRelease` tworzy APK bez podpisu. Opublikowane wydania w `dist/` są podpisane kluczem debug, więc jeśli masz zainstalowaną wcześniejszą wersję podpisaną innym kluczem, odinstaluj ją przed instalacją nowego APK.
