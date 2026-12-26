#!/usr/bin/env bash
# Repeatable startup for KAUCA RUSH: install, build, declare dist output, serve.
set -euo pipefail
cd "$(dirname "$0")"

PROJECT_ROOT="$(pwd -P)"
DIST="$PROJECT_ROOT/dist"
PORT="${PORT:-${APP_PORT:-3000}}"
export PORT

echo "[start] KAUCA RUSH — ${PROJECT_ROOT} (port ${PORT})"

echo "[start] 1/4 installing dependencies"
/usr/bin/time -p npm ci --no-audit --no-fund

echo "[start] 2/4 building static bundle"
/usr/bin/time -p npm run build

echo "[start] 3/4 validating build output"
/usr/bin/time -p test -f "$DIST/index.html"

if [[ -n "${OPENCODE_WEB_DIR:-}" ]]; then
  /usr/bin/time -p node -e '
    const fs = require("node:fs");
    const path = require("node:path");
    const [project, directory, out] = process.argv.slice(1);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const payload = { project, directory };
    fs.writeFileSync(out, JSON.stringify(payload));
    console.log("[start] deployment-output:", JSON.stringify(payload));
  ' "$PROJECT_ROOT" "$DIST" "$OPENCODE_WEB_DIR/deployment-output.json"
fi

echo "[start] 4/4 serving ${DIST} on http://0.0.0.0:${PORT}"
exec /usr/bin/time -p node "$PROJECT_ROOT/scripts/serve.mjs" "$DIST" "$PORT"
