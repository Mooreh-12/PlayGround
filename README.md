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

## Pikselowe Krainy — wersja 1.1

### Co nowego
- **Stabilna synchronizacja panelu online** — odświeżanie świata i gildii nie czyści już formularza zakładania gildii, wpisów czatu ani pól w panelu administratora. Formularze są chronione, dopóki gracz w nie pisze; odświeżanie po jawnym działaniu następuje od razu.
- **Nowe funkcje gry** — zakładka **Wyprawa → Osiągnięcia** z 34 osiągnięciami (nagrody: złoto, iskry, przedmioty) oraz **Codzienny rytuał** z 7-dniową serią nagród. Postęp zapisuje się w istniejącym zapisie i synchronizuje z kontem online; maksymalny poziom umiejętności pozostaje 300.
- **Konfiguracja płatności w panelu administratora** — nowa zakładka **Płatności**:
  - włączanie/wyłączanie płatności, tryb **symulowany (demo)** lub **zewnętrzna bramka**,
  - wybór waluty (PLN/EUR/USD/GBP), dostawcy, Merchant ID i adresu bramki z placeholderami `{order}`, `{pack}`, `{price}`, `{currency}`, `{user}`, `{userId}`,
  - dowolne ceny i ilości kryształów w pakietach, ceny przedmiotów premium, wybór metod płatności (karta, BLIK, przelew, PayPal),
  - informacje dla graczy PL/EN, lista zamówień z potwierdzaniem wpłaty i anulowaniem, historia zakupów ze zwrotami (zwrot odlicza kryształy),
  - statystyki przychodu, opłaconych zakupów, oczekujących zamówień i zwrotów.
  - W trybie demo kryształy dodają się od razu (zakup nadal jest symulowany). W trybie zewnętrznej bramki powstaje zamówienie „oczekuje na płatność”, a kryształy są dopisywane po potwierdzeniu wpłaty przez administratora. Brak rzeczywistego pobierania pieniędzy — integracja wymaga podłączenia prawdziwego dostawcy płatności.
- **Dodatkowe funkcje administracyjne** — nadawanie/odbieranie uprawnień administratora, czyszczenie logów, pełny podgląd płatności i zwrotów.

### Aplikacja Android (APK)
Gotowy plik: `PikseloweKrainy-v1.1.apk` (w katalogu głównym oraz `dist/`). Jest też kopiowany do `dist/PikseloweKrainy-latest.apk`.

- Aplikacja opakowuje całą grę w WebView i działa także **offline** — postęp zapisuje się lokalnie w aplikacji.
- Adres serwera online jest **wbudowany w APK podczas budowania** i ukryty przed graczem — w interfejsie nie ma pola ani przycisku do jego zmiany. Aby zbudować APK z wybranym serwerem, użyj: `API_BASE=https://twoj-serwer.pl bash android/build-apk.sh`.
- APK ma **wbudowany zapasowy serwer lokalny** (`js/localapi.js`, dane w pamięci urządzenia): gdy wbudowany serwer online jest chwilowo niedostępny lub wygasł, gra automatycznie przełącza się na tryb lokalny. Konta, zapisy, sklep premium, gildie, czat, arena, poczta, rynek i panel administratora działają bez komunikatu o błędzie połączenia. Ta sama mechanika działa w wersji web hostowanej bez backendu API.
- APK jest podpisany kluczem deweloperskim (v2/v3), `minSdk 24` (Android 7.0+), `targetSdk 35`, uprawnienia do internetu i stanu sieci. Ikona i motyw są wbudowane.

#### Ponowne zbudowanie APK
Wymagane: Android SDK (build-tools 35.0.0, platform `android-35`), JDK (`javac`, `keytool`), `zip`.
```bash
bash android/build-apk.sh
```
Domyślnie tworzy `dist/PikseloweKrainy-v1.1.apk` i weryfikuje podpis przez `apksigner verify`. Plik źródłowy aktywności: `android/src/pl/pikselowekrainy/gra/MainActivity.java`; adres serwera jest wbudowywany w `js/runtime-config.js` (placeholder `__PK_DEFAULT_API_BASE__`).

### Uruchomienie serwera / wersji web
```bash
bash start.sh
```
Serwer API i statyczny hosting gry działają na tym samym porcie (domyślnie 3002). Konto **Kuba** automatycznie otrzymuje uprawnienia administratora.
