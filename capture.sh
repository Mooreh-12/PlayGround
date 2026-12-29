#!/usr/bin/env bash
set -euo pipefail

: "${CAPTURE_URL:?Set CAPTURE_URL to the page to capture.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to an output directory outside the source tree.}"

RUNTIME_DIR="${RUNTIME_DIR:-/home/runner/work/_temp/omgithub-runtime}"
CAPTURE_SCRIPT="$RUNTIME_DIR/scripts/default-capture.mjs"
CAPTURE_DIR="$(realpath -m -- "$CAPTURE_DIR")"
export CAPTURE_URL CAPTURE_DIR
export CAPTURE_STRICT="${CAPTURE_STRICT:-1}"

/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
if ! /usr/bin/time -p test -f "$CAPTURE_SCRIPT"; then
  echo "Capture runtime script not found: $CAPTURE_SCRIPT" >&2
  exit 1
fi

set +e
/usr/bin/time -p node "$CAPTURE_SCRIPT"
status=$?
set -e

if [[ "$status" -eq 75 ]]; then
  exit 75
fi
if [[ "$status" -ne 0 ]]; then
  exit 1
fi

for name in final-desktop.png final-mobile.png; do
  if [[ ! -s "$CAPTURE_DIR/$name" ]]; then
    echo "Capture did not produce $CAPTURE_DIR/$name" >&2
    exit 1
  fi
done
