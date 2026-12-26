#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")"
PROJECT_DIR="$(pwd)"
PORT="${PORT:-3000}"
DIST_DIR="$PROJECT_DIR/dist"
METADATA_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"

run_timed() {
  local label="$1"
  shift
  echo "[start] $label"
  /usr/bin/time -f "[time] $label real=%e user=%U sys=%S" "$@"
}

run_timed "prepare build and metadata directories" mkdir -p "$DIST_DIR" "$METADATA_DIR"
run_timed "install dependencies" npm ci --no-audit --no-fund
run_timed "build static site" bash -c 'rm -rf "$1" && mkdir -p "$1" && cp -R "$2"/. "$1"/' _ "$DIST_DIR" "$PROJECT_DIR/public"

run_timed "write deployment metadata" python3 - "$PROJECT_DIR" "$DIST_DIR" "$METADATA_DIR/deployment-output.json" <<'PY'
import json
import sys
from pathlib import Path

project = Path(sys.argv[1]).resolve()
directory = Path(sys.argv[2]).resolve()
metadata = Path(sys.argv[3])
metadata.parent.mkdir(parents=True, exist_ok=True)
metadata.write_text(json.dumps({"project": str(project), "directory": str(directory)}), encoding="utf-8")
PY

if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "[start] rendered build is missing index.html" >&2
  exit 1
fi

exec /usr/bin/time -f '[time] serve real=%e user=%U sys=%S' node "$PROJECT_DIR/server.js"
