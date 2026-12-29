#!/usr/bin/env bash
# Buduje podpisany plik APK aplikacji Atlas War na podstawie najnowszego builda Vite.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-/usr/local/lib/android/sdk}}"
PLATFORM_NAME="${ANDROID_PLATFORM:-android-36}"
if [ ! -d "$SDK/platforms/$PLATFORM_NAME" ]; then
  PLATFORM_NAME="$(ls "$SDK/platforms" | grep -E '^android-[0-9]+$' | sort -V | tail -1)"
fi
ANDROID_JAR="$SDK/platforms/$PLATFORM_NAME/android.jar"

BT_VERSION="${BUILD_TOOLS_VERSION:-}"
if [ -z "$BT_VERSION" ] || [ ! -d "$SDK/build-tools/$BT_VERSION" ]; then
  if [ -d "$SDK/build-tools/36.1.0" ]; then
    BT_VERSION="36.1.0"
  else
    BT_VERSION="$(ls "$SDK/build-tools" | sort -V | tail -1)"
  fi
fi
BT="$SDK/build-tools/$BT_VERSION"

APP_NAME="Atlas-War"
APP_VERSION="1.0.0"
APP_VERSION_CODE="1"
OUT_DIR="public/download"
OUT_APK="$OUT_DIR/$APP_NAME-$APP_VERSION.apk"
KEYSTORE="${ATLAS_KEYSTORE:-android/keystore/atlas-war-release.jks}"
KEY_ALIAS="${ATLAS_KEY_ALIAS:-atlaswar}"
KEY_PASS="${ATLAS_KEY_PASS:-atlaswar2026}"
BUILD_DIR="android/build"

for tool in "$BT/aapt2" "$BT/d8" "$BT/zipalign" "$BT/apksigner" "$ANDROID_JAR"; do
  if [ ! -e "$tool" ]; then
    echo "Brak wymaganego narzędzia Android SDK: $tool" >&2
    exit 1
  fi
done

echo "== 1/7 Build aplikacji webowej (Vite) =="
npx vite build --base ./ --outDir dist --bypass-lock >/tmp/atlas-war-vite.log 2>&1 || {
  cat /tmp/atlas-war-vite.log >&2
  exit 1
}

echo "== 2/7 Przygotowanie zasobów i manifestu =="
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/assets" "$BUILD_DIR/classes" "$BUILD_DIR/dex" "$BUILD_DIR/gen" "$OUT_DIR"
cp -R dist "$BUILD_DIR/assets/www"
# APK nie powinien zawierać samego siebie ani katalogu pobrań.
rm -rf "$BUILD_DIR/assets/www/download"

echo "== 3/7 Kompilacja zasobów Androida =="
"$BT/aapt2" compile --dir android/res -o "$BUILD_DIR/res.zip"
"$BT/aapt2" link \
  -o "$BUILD_DIR/app-unaligned.apk" \
  -I "$ANDROID_JAR" \
  --manifest android/AndroidManifest.xml \
  -A "$BUILD_DIR/assets" \
  --java "$BUILD_DIR/gen" \
  "$BUILD_DIR/res.zip" \
  --min-sdk-version 24 \
  --target-sdk-version 34 \
  --version-code "$APP_VERSION_CODE" \
  --version-name "$APP_VERSION" \
  --auto-add-overlay

echo "== 4/7 Kompilacja Javy =="
find android/src "$BUILD_DIR/gen" -name '*.java' | sort > "$BUILD_DIR/sources.txt"
javac -encoding UTF-8 -source 1.8 -target 1.8 -Xlint:-options \
  -classpath "$ANDROID_JAR" \
  -d "$BUILD_DIR/classes" \
  @"$BUILD_DIR/sources.txt"

echo "== 5/7 Generowanie pliku classes.dex =="
find "$BUILD_DIR/classes" -name '*.class' | sort > "$BUILD_DIR/class-files.txt"
"$BT/d8" --release --lib "$ANDROID_JAR" --min-api 24 \
  --output "$BUILD_DIR/dex" \
  $(cat "$BUILD_DIR/class-files.txt")
(cd "$BUILD_DIR/dex" && zip -q -j "../app-unaligned.apk" classes.dex)

"$BT/zipalign" -f -p 4 "$BUILD_DIR/app-unaligned.apk" "$BUILD_DIR/app-aligned.apk"

echo "== 6/7 Podpisywanie APK =="
if [ ! -f "$KEYSTORE" ]; then
  mkdir -p "$(dirname "$KEYSTORE")"
  keytool -genkeypair -noprompt \
    -keystore "$KEYSTORE" -storetype PKCS12 \
    -storepass "$KEY_PASS" -keypass "$KEY_PASS" \
    -alias "$KEY_ALIAS" -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Atlas War, OU=Mobile, O=Atlas War, L=Warsaw, C=PL"
fi

"$BT/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-key-alias "$KEY_ALIAS" \
  --ks-pass "pass:$KEY_PASS" \
  --key-pass "pass:$KEY_PASS" \
  --v4-signing-enabled false \
  --out "$OUT_APK" \
  "$BUILD_DIR/app-aligned.apk"
rm -f "$OUT_DIR"/*.idsig

"$BT/apksigner" verify --verbose --print-certs "$OUT_APK" >/tmp/atlas-war-apksigner.log
cat /tmp/atlas-war-apksigner.log

echo "== 7/7 Publikacja w dist =="
mkdir -p dist/download
cp "$OUT_APK" "dist/download/$APP_NAME-$APP_VERSION.apk"
if [ -f "$BT/aapt" ]; then
  "$BT/aapt" dump badging "$OUT_APK" | grep -E "^(package|application-label|launchable-activity|sdkVersion|targetSdkVersion|uses-permission)" || true
fi

echo "Gotowe: $OUT_APK ($(du -h "$OUT_APK" | cut -f1))"
