# Quizora — kompilacja APK na Androida

Aplikacja Android to natywny wrapper WebView (`android/`) ładujący
webową aplikację Quizora z zasobów APK (`assets/www/`). Pliki webowe
(`index.html`, `app.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`)
są kopiowane do APK automatycznie przez zadanie Gradle `syncWebAssets`.

## Wymagania

- JDK 17 (np. `/usr/lib/jvm/temurin-17-jdk-amd64`)
- Android SDK z platformą android-34 i build-tools 34.0.0
  (ścieżka w `android/local.properties`: `sdk.dir=...`)

## Kompilacja

```bash
cd android
export JAVA_HOME=/usr/lib/jvm/temurin-17-jdk-amd64
./gradlew assembleDebug assembleRelease
```

Wyniki:

- `android/app/build/outputs/apk/debug/app-debug.apk` — wersja debug (podpis debug),
- `android/app/build/outputs/apk/release/app-release.apk` — wersja release (podpis własnym kluczem).

Gotowe pakiety w katalogu głównym repo: `Quizora.apk` (release)
i `Quizora-debug.apk` (debug).

## Podpisywanie release

Klucz znajduje się w `android/quizora-release.keystore` (alias `quizora`,
hasła domyślne `quizora123` — tylko do kompilacji demonstracyjnej; plik
jest w `.gitignore`, nie należy go publikować). Własny klucz wygenerujesz:

```bash
keytool -genkeypair -v -keystore android/quizora-release.keystore \
  -alias quizora -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass quizora123 -keypass quizora123 \
  -dname "CN=Quizora, OU=App, O=Quizora, L=Warszawa, ST=Mazowieckie, C=PL"
```

Hasła można nadpisać zmiennymi środowiskowymi `QUIZORA_STORE_PASS`
i `QUIZORA_KEY_PASS`.

## Instalacja

```bash
adb install Quizora.apk
```

albo skopiuj plik APK na telefon i otwórz go w menedżerze plików.

## Uwagi

- APK działa w trybie lokalnym/offline (konta, czat i postęp na urządzeniu).
- Synchronizacja z backendem JS (`server.mjs`, endpointy `/api/...`)
  działa w wersji webowej serwowanej przez `node server.mjs` — w APK
  wywołania API niepowodzące się są bezpiecznie ignorowane (catch).
- Paket aplikacji: `pl.quizora.app`, wersja 1.0 (versionCode 1),
  minSdk 24, targetSdk 34.
