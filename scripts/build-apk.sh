#!/usr/bin/env bash
# Buduje podpisany plik APK z gotowego katalogu dist/ (offline WebView).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-/usr/local/lib/android/sdk}}"
BT_VERSION="${BUILD_TOOLS_VERSION:-35.0.1}"
BT="$SDK/build-tools/$BT_VERSION"
PLATFORM_JAR="$SDK/platforms/android-35/android.jar"
if [ ! -x "$BT/aapt2" ] || [ ! -f "$PLATFORM_JAR" ]; then
  echo "Brak Android SDK / build-tools w $SDK" >&2
  exit 1
fi
if [ ! -f dist/index.html ]; then
  echo "Brak dist/index.html — najpierw uruchom: npm run build" >&2
  exit 1
fi

BUILD="$ROOT/build/apk"
rm -rf "$BUILD"
mkdir -p "$BUILD/assets/www" "$BUILD/gen" "$BUILD/classes" "$BUILD/dex"
cp -R dist/. "$BUILD/assets/www/"
find "$BUILD/assets/www" -maxdepth 1 \( -name '*.apk' -o -name 'pobierz.html' \) -delete

KEYSTORE="$ROOT/android/aetheria-release.keystore"
KS_PASS="${AETHERIA_KEYSTORE_PASS:-aetheria2026}"
KEY_ALIAS="${AETHERIA_KEY_ALIAS:-aetheria}"
if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -noprompt \
    -keystore "$KEYSTORE" -storepass "$KS_PASS" -keypass "$KS_PASS" \
    -alias "$KEY_ALIAS" -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Kroniki Aetherii, OU=Games, O=Aetheria, L=Warszawa, C=PL"
fi

echo "[1/6] aapt2 compile"
"$BT/aapt2" compile --dir android/res -o "$BUILD/res.zip"

echo "[2/6] aapt2 link"
"$BT/aapt2" link \
  -o "$BUILD/resources.apk" \
  -I "$PLATFORM_JAR" \
  --manifest android/AndroidManifest.xml \
  --java "$BUILD/gen" \
  --min-sdk-version 26 \
  --target-sdk-version 35 \
  --version-code 3 \
  --version-name 1.3.0 \
  --auto-add-overlay \
  -A "$BUILD/assets" \
  "$BUILD/res.zip"

echo "[3/6] javac"
find "$BUILD/gen" android/src -name '*.java' > "$BUILD/sources.txt"
javac --release 8 -Xlint:-options -cp "$PLATFORM_JAR" -d "$BUILD/classes" @"$BUILD/sources.txt"

echo "[4/6] d8"
find "$BUILD/classes" -name '*.class' > "$BUILD/classes.txt"
"$BT/d8" --release --lib "$PLATFORM_JAR" --min-api 26 --output "$BUILD/dex" @"$BUILD/classes.txt"

echo "[5/6] pakowanie i zipalign"
cp "$BUILD/resources.apk" "$BUILD/unsigned.apk"
zip -q -j "$BUILD/unsigned.apk" "$BUILD/dex/classes.dex"
"$BT/zipalign" -f -p 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"

echo "[6/6] podpisywanie"
"$BT/apksigner" sign \
  --ks "$KEYSTORE" --ks-key-alias "$KEY_ALIAS" \
  --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" \
  --v4-signing-enabled false \
  --out "$ROOT/Kroniki-Aetherii.apk" "$BUILD/aligned.apk"
"$BT/apksigner" verify --verbose --print-certs "$ROOT/Kroniki-Aetherii.apk"

mkdir -p "$ROOT/public" "$ROOT/dist"
cp "$ROOT/Kroniki-Aetherii.apk" "$ROOT/public/Kroniki-Aetherii.apk"
cp "$ROOT/Kroniki-Aetherii.apk" "$ROOT/dist/Kroniki-Aetherii.apk"
SHA="$(sha256sum "$ROOT/Kroniki-Aetherii.apk" | awk '{print $1}')"
for page in "$ROOT/public/pobierz.html" "$ROOT/dist/pobierz.html"; do
  if [ -f "$page" ]; then
    sed -i -E "s#<code>([0-9a-fA-F]{64}|SHA256_PLACEHOLDER)</code>#<code>${SHA}</code>#g" "$page"
  fi
done
echo "SHA-256: $SHA"
echo "Gotowe: $ROOT/Kroniki-Aetherii.apk"
ls -lh "$ROOT/Kroniki-Aetherii.apk"
