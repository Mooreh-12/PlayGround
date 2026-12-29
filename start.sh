#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
PROJECT_DIR="$(pwd)"
export PORT="${PORT:-3000}"
export HOST="${HOST:-0.0.0.0}"

WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
BUILD_DIR="$PROJECT_DIR/dist"

/usr/bin/time -p mkdir -p "$WEB_DIR"

# Install dependencies and run a build when the project defines them.
BUILT=false
if [[ -f package.json ]]; then
  if [[ -f package-lock.json ]]; then
    /usr/bin/time -p npm ci --no-audit --no-fund
  else
    /usr/bin/time -p npm install --no-audit --no-fund
  fi
  if /usr/bin/time -p node -e "const p = require('./package.json'); process.exit(p.scripts && p.scripts.build ? 0 : 1)"; then
    /usr/bin/time -p npm run build
    BUILT=true
  fi
fi

# This project is a static site served by Node, so assemble a clean static build.
if [[ "$BUILT" == false ]]; then
  /usr/bin/time -p rm -rf "$BUILD_DIR"
  /usr/bin/time -p mkdir -p "$BUILD_DIR"
  /usr/bin/time -p cp -a -- index.html styles.css js assets "$BUILD_DIR"/
  if [[ -f PikseloweKrainy-v1.1.apk ]]; then
    /usr/bin/time -p cp -a -- PikseloweKrainy-v1.1.apk "$BUILD_DIR"/
  fi
fi
/usr/bin/time -p test -f "$BUILD_DIR/index.html"

# Declare the built static directory for deployment and capture.
/usr/bin/time -p node -e '
const fs = require("fs");
const path = require("path");
const root = process.cwd();
const outDir = path.join(root, "dist");
const webDir = process.env.OPENCODE_WEB_DIR || "/home/runner/work/_temp/omgithub-web";
fs.mkdirSync(webDir, { recursive: true });
fs.writeFileSync(path.join(webDir, "deployment-output.json"), JSON.stringify({ project: root, directory: outDir }, null, 2) + "\n");
'

printf '[timing] starting node server/server.js on %s:%s\n' "$HOST" "$PORT" >&2
exec node server/server.js
