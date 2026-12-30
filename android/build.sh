#!/usr/bin/env bash
# Builds a self-contained offline APK directly with Android SDK build-tools (no Gradle needed).
set -euo pipefail
cd "$(dirname "$0")"
ANDROID_DIR="$(pwd)"
ROOT="$(cd .. && pwd)"

SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-/usr/local/lib/android/sdk}}"
BT="${ANDROID_BUILD_TOOLS:-}"
if [[ -z "$BT" ]]; then
  BT="$(find "$SDK/build-tools" -mindepth 1 -maxdepth 1 -type d | sort -V | tail -1)"
fi
PLATFORM_JAR="${ANDROID_PLATFORM_JAR:-}"
if [[ -z "$PLATFORM_JAR" ]]; then
  for v in 35 36 34; do
    if [[ -f "$SDK/platforms/android-$v/android.jar" ]]; then
      PLATFORM_JAR="$SDK/platforms/android-$v/android.jar"
      break
    fi
  done
fi
if [[ -z "$PLATFORM_JAR" || ! -f "$PLATFORM_JAR" ]]; then
  PLATFORM_JAR="$(find "$SDK/platforms" -maxdepth 2 -name android.jar | sort -V | tail -1)"
fi
[[ -f "$PLATFORM_JAR" ]] || { echo "android.jar not found (set ANDROID_PLATFORM_JAR)" >&2; exit 1; }
[[ -x "$BT/aapt2" && -x "$BT/d8" && -x "$BT/apksigner" && -x "$BT/zipalign" ]] || {
  echo "Android build-tools not found in $BT" >&2; exit 1;
}

VERSION_NAME="${VERSION_NAME:-1.0.1}"
VERSION_CODE="${VERSION_CODE:-2}"
OUT_DIR="$ROOT/dist"
OUT_APK="$OUT_DIR/Puszkomat-100M-${VERSION_NAME}.apk"
BUILD="$ANDROID_DIR/build"
KEYSTORE="$ANDROID_DIR/puszkomat.keystore"
KEY_ALIAS="puszkomat"
KEY_PASS="puszkomat"

echo "[1/7] Staging web assets"
rm -rf "$BUILD"
mkdir -p "$BUILD/assets/www" "$BUILD/gen" "$BUILD/classes" "$BUILD/dex" "$OUT_DIR"
cp "$ROOT/index.html" "$ROOT/styles.css" "$ROOT/manifest.json" "$BUILD/assets/www/"
cp -r "$ROOT/src" "$ROOT/vendor" "$ROOT/assets" "$BUILD/assets/www/"

echo "[2/7] Compiling resources"
"$BT/aapt2" compile --dir "$ANDROID_DIR/res" -o "$BUILD/res.zip"

echo "[3/7] Linking resources + assets"
"$BT/aapt2" link \
  -o "$BUILD/base.apk" \
  -I "$PLATFORM_JAR" \
  --manifest "$ANDROID_DIR/AndroidManifest.xml" \
  -R "$BUILD/res.zip" \
  -A "$BUILD/assets" \
  --java "$BUILD/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 35 \
  --version-code "$VERSION_CODE" \
  --version-name "$VERSION_NAME" \
  --auto-add-overlay

echo "[4/7] Compiling Java"
find "$ANDROID_DIR/java" "$BUILD/gen" -name '*.java' > "$BUILD/sources.txt"
javac --release 11 -encoding UTF-8 -classpath "$PLATFORM_JAR" -d "$BUILD/classes" @"$BUILD/sources.txt"

echo "[5/7] DEX + package"
find "$BUILD/classes" -name '*.class' > "$BUILD/classes.txt"
"$BT/d8" --release --lib "$PLATFORM_JAR" --min-api 24 --output "$BUILD/dex" @"$BUILD/classes.txt"
(cd "$BUILD/dex" && zip -q -j "$BUILD/base.apk" classes.dex)
"$BT/zipalign" -f 4 "$BUILD/base.apk" "$BUILD/aligned.apk"

echo "[6/7] Signing"
if [[ ! -f "$KEYSTORE" ]]; then
  keytool -genkeypair -keystore "$KEYSTORE" -alias "$KEY_ALIAS" \
    -storepass "$KEY_PASS" -keypass "$KEY_PASS" \
    -dname "CN=Puszkomat, OU=Game, O=PlayGround, L=Warszawa, C=PL" \
    -keyalg RSA -keysize 2048 -validity 10000 >/dev/null 2>&1
fi
"$BT/apksigner" sign \
  --ks "$KEYSTORE" --ks-key-alias "$KEY_ALIAS" \
  --ks-pass "pass:$KEY_PASS" --key-pass "pass:$KEY_PASS" \
  --out "$OUT_APK" "$BUILD/aligned.apk"
"$BT/apksigner" verify --verbose "$OUT_APK" >/dev/null

echo "[7/7] Done"
ls -lh "$OUT_APK"
