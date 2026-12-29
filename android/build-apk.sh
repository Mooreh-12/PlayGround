#!/usr/bin/env bash
# Builds Pikselowe Krainy as a standalone Android APK (WebView wrapper around the offline-capable web game).
# Requirements: Android SDK build-tools + platform android.jar, JDK (javac/keytool), zip/unzip.
# Optional env:
#   ANDROID_HOME or ANDROID_SDK_ROOT  (default /usr/local/lib/android/sdk)
#   BUILD_TOOLS_VERSION               (default 35.0.0)
#   PLATFORM_VERSION                  (default android-35)
#   API_BASE                          default online server URL baked into the APK (empty = offline, configurable in app)
#   OUT_APK                           output path (default ../dist/PikseloweKrainy-v1.1.apk)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ANDROID_DIR="$ROOT/android"
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-/usr/local/lib/android/sdk}}"
BT_VER="${BUILD_TOOLS_VERSION:-35.0.0}"
PLATFORM="${PLATFORM_VERSION:-android-35}"
BT="$SDK/build-tools/$BT_VER"
ANDROID_JAR="$SDK/platforms/$PLATFORM/android.jar"
API_BASE="${API_BASE:-}"
OUT_APK="${OUT_APK:-$ROOT/dist/PikseloweKrainy-v1.1.apk}"

for f in "$BT/aapt2" "$BT/d8" "$BT/zipalign" "$BT/apksigner" "$ANDROID_JAR"; do
  if [ ! -e "$f" ]; then echo "Missing Android SDK file: $f" >&2; exit 1; fi
done
for tool in javac keytool zip unzip; do
  command -v "$tool" >/dev/null 2>&1 || { echo "Missing required tool: $tool" >&2; exit 1; }
done

BUILD="$ANDROID_DIR/build"
rm -rf "$BUILD"
mkdir -p "$BUILD/assets/www/js" "$BUILD/assets/www/assets" "$BUILD/res-compiled" "$BUILD/classes" "$BUILD/dex" "$BUILD/gen" "$(dirname "$OUT_APK")"

# 1) Copy web game into assets/www
cp "$ROOT/index.html" "$ROOT/styles.css" "$BUILD/assets/www/"
cp "$ROOT"/js/*.js "$BUILD/assets/www/js/"
cp -R "$ROOT/assets/." "$BUILD/assets/www/assets/"

# 2) Bake optional default API base into the APK runtime config
if [ -n "$API_BASE" ]; then
  safe="${API_BASE%/}"
  safe="${safe//\\/\\\\}"
  safe="${safe//&/\\&}"
  sed -i "s|__PK_DEFAULT_API_BASE__|$safe|g" "$BUILD/assets/www/js/runtime-config.js"
fi

# 3) Compile resources and link base APK with assets + manifest
"$BT/aapt2" compile --dir "$ANDROID_DIR/res" -o "$BUILD/res-compiled/resources.zip"
"$BT/aapt2" link \
  -o "$BUILD/base.apk" \
  -I "$ANDROID_JAR" \
  --manifest "$ANDROID_DIR/AndroidManifest.xml" \
  "$BUILD/res-compiled/resources.zip" \
  -A "$BUILD/assets" \
  --java "$BUILD/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 35 \
  --version-code 2 \
  --version-name 1.1

# 4) Compile Java activity and convert to DEX
javac --release 8 -Xlint:-options -encoding UTF-8 \
  -classpath "$ANDROID_JAR" \
  -d "$BUILD/classes" \
  $(find "$ANDROID_DIR/src" "$BUILD/gen" -name '*.java')
"$BT/d8" --lib "$ANDROID_JAR" --min-api 24 --output "$BUILD/dex" \
  $(find "$BUILD/classes" -name '*.class')

# 5) Add classes.dex, align and sign
( cd "$BUILD/dex" && zip -q "$BUILD/base.apk" classes.dex )
"$BT/zipalign" -f -p 4 "$BUILD/base.apk" "$BUILD/aligned.apk"

KEYSTORE="$ANDROID_DIR/keystore/pikselowe-krainy.keystore"
if [ ! -f "$KEYSTORE" ]; then
  mkdir -p "$(dirname "$KEYSTORE")"
  keytool -genkeypair -v -keystore "$KEYSTORE" -storepass android -keypass android \
    -alias pikselowe -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Pikselowe Krainy, OU=Game, O=Pikselowe Krainy, L=Warszawa, C=PL" >/dev/null 2>&1
fi
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-pass pass:android --key-pass pass:android \
  --ks-key-alias pikselowe --out "$OUT_APK" "$BUILD/aligned.apk"
"$BT/apksigner" verify --verbose "$OUT_APK" > "$BUILD/verify.txt"
cp "$OUT_APK" "$ROOT/dist/PikseloweKrainy-latest.apk" 2>/dev/null || true
echo "Built $OUT_APK ($(du -h "$OUT_APK" | cut -f1))"
cat "$BUILD/verify.txt"
