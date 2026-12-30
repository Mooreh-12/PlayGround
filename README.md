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

## 🎮 WYSPA ŚWIT — gra przetrwania

Oryginalna gra 3D z izometrycznym rzutem ortograficznym: rozbieraj wyspę, wytwarzaj broń, łącz trzy wieże i pokonaj Namiestnika Świtu. Gra działa w przeglądarce oraz jako aplikacja Android offline.

### 📥 Pobierz APK na Androida

**[Pobierz najnowszy APK (WyspaSwit.apk)](https://github.com/Mooreh-12/PlayGround/releases/latest)**

1. Otwórz link na telefonie z Androidem i pobierz plik `WyspaSwit.apk`.
2. Zezwól na instalację z nieznanych źródeł (ustawienia telefonu / przeglądarki).
3. Zainstaluj i uruchom grę — działa bez internetu.

### 🌍 Języki

Interfejs, dialogi, questy, pamiętniki, przedmioty, wrogowie i komunikaty są dostępne w językach:

- 🇵🇱 Polski (domyślny)
- 🇬🇧 English
- 🇫🇷 Français
- 🇷🇺 Русский

Język można zmienić na ekranie tytułu lub w menu gry (`Więcej → Język`). Wybór jest zapisywany lokalnie, podobnie jak zapis gry (`wyspa_swit_save_v2`).

### 🛠️ Budowanie

```bash
npm install
npm run build          # wersja web w dist/
npm run android:sync   # skopiowanie dist/ do assetów Android WebView
npm run android:apk    # pełny build APK (wymaga Android SDK i JDK 17)
```

Gotowy plik: `android/app/build/outputs/apk/release/app-release.apk`.


