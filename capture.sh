#!/usr/bin/env bash
# Capture final-desktop.png and final-mobile.png from the running game.
set -euo pipefail
cd "$(dirname "$0")"

: "${CAPTURE_URL:?Set CAPTURE_URL to the running game URL}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to the screenshot output directory}"

echo "[capture] URL=${CAPTURE_URL} DIR=${CAPTURE_DIR}"
/usr/bin/time -p node scripts/capture.mjs
