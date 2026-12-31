#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
#  TARGOWISKO '80 — build and serve the static production bundle.
#  Runs in the foreground on $PORT (default 3000).
# ─────────────────────────────────────────────────────────────
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
export PORT

META_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/tmp}/omgithub-web}"
mkdir -p "$META_DIR"

timed() {
  local label="$1"; shift
  local started ended status
  started=$(date +%s%3N)
  set +e
  "$@"
  status=$?
  set -e
  ended=$(date +%s%3N)
  printf '[timing] %s: %d ms (exit %d)\n' "$label" "$((ended - started))" "$status" >&2
  return "$status"
}

echo "[start] project=$PROJECT_DIR port=$PORT" >&2

# 1. Install dependencies only when package files change or node_modules is missing.
DEPS_STAMP="$PROJECT_DIR/node_modules/.cache/targowisko-deps.sha256"
if [[ -f package-lock.json ]]; then
  DEPS_HASH="$(sha256sum package.json package-lock.json | sha256sum | awk '{print $1}')"
else
  DEPS_HASH="$(sha256sum package.json | sha256sum | awk '{print $1}')"
fi
NEED_INSTALL=false
if [[ ! -d node_modules/vite ]]; then
  NEED_INSTALL=true
elif [[ ! -f "$DEPS_STAMP" ]] || [[ "$(cat "$DEPS_STAMP" 2>/dev/null || true)" != "$DEPS_HASH" ]]; then
  NEED_INSTALL=true
fi
if [[ "$NEED_INSTALL" == true ]]; then
  if [[ -f package-lock.json ]]; then
    timed "npm ci" npm ci --no-audit --no-fund
  else
    timed "npm install" npm install --no-audit --no-fund
  fi
  mkdir -p "$(dirname "$DEPS_STAMP")"
  printf '%s' "$DEPS_HASH" > "$DEPS_STAMP"
else
  echo "[start] dependencies up to date" >&2
fi

# 2. Build the static bundle when dist is missing or sources are newer than the build.
DIST_DIR="$PROJECT_DIR/dist"
NEED_BUILD=false
if [[ ! -f "$DIST_DIR/index.html" ]]; then
  NEED_BUILD=true
else
  NEWER="$(find "$PROJECT_DIR/src" "$PROJECT_DIR/index.html" "$PROJECT_DIR/package.json" "$PROJECT_DIR/package-lock.json" \
    -newer "$DIST_DIR/index.html" -print -quit 2>/dev/null || true)"
  if [[ -n "$NEWER" ]]; then
    NEED_BUILD=true
  fi
fi
if [[ "$NEED_BUILD" == true ]]; then
  timed "vite build" node "$PROJECT_DIR/node_modules/vite/bin/vite.js" build --base ./
else
  echo "[start] dist up to date" >&2
fi

# 3. Publish deployment metadata for the controller (worker metadata only).
DEPLOYMENT_JSON="$META_DIR/deployment-output.json"
timed "write deployment-output.json" node -e '
  const fs = require("fs");
  const [file, project, directory] = process.argv.slice(1);
  fs.writeFileSync(file, JSON.stringify({ project, directory }) + "\n");
' "$DEPLOYMENT_JSON" "$PROJECT_DIR" "$DIST_DIR"

# 4. Serve the built static site in the foreground on $PORT.
# The runtime server adds the live-preview SSE endpoint and rebuild watcher.
if [[ -n "${RUNTIME_DIR:-}" && -f "$RUNTIME_DIR/scripts/default-start.mjs" ]]; then
  timed "serve dist (foreground)" node "$RUNTIME_DIR/scripts/default-start.mjs"
else
  timed "serve dist (foreground, fallback)" node -e '
    const http = require("http");
    const fs = require("fs");
    const path = require("path");
    const root = path.resolve(process.argv[1]);
    const port = Number(process.env.PORT || 3000);
    const mime = {
      ".html": "text/html; charset=utf-8", ".js": "application/javascript", ".css": "text/css",
      ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
      ".jpg": "image/jpeg", ".webp": "image/webp", ".woff": "font/woff",
      ".woff2": "font/woff2", ".wasm": "application/wasm", ".glb": "model/gltf-binary",
    };
    http.createServer((req, res) => {
      try {
        const url = new URL(req.url, "http://localhost");
        const target = path.resolve(root, "." + decodeURIComponent(url.pathname));
        if (target !== root && !target.startsWith(root + path.sep)) { res.writeHead(404); res.end(); return; }
        const file = fs.statSync(target).isDirectory() ? path.join(target, "index.html") : target;
        res.setHeader("Content-Type", mime[path.extname(file)] || "application/octet-stream");
        res.setHeader("Cache-Control", "no-cache");
        res.end(fs.readFileSync(file));
      } catch { res.writeHead(404); res.end("Not found"); }
    }).listen(port, "0.0.0.0", () => console.error(`[serve] http://0.0.0.0:${port} -> ${root}`));
  ' "$DIST_DIR"
fi
