#!/usr/bin/env bash
# Build the static production bundle and serve it in the foreground.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
export PORT
META_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/tmp}/omgithub-web}"
DIST_DIR="$PROJECT_DIR/dist"
mkdir -p "$META_DIR"

timed() {
  local label="$1" started ended status
  shift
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

# Install dependencies only when package metadata changed or Vite is absent.
DEPS_STAMP="$PROJECT_DIR/node_modules/.cache/targowisko-deps.sha256"
if [[ -f package-lock.json ]]; then
  DEPS_HASH="$(sha256sum package.json package-lock.json | sha256sum | awk '{print $1}')"
else
  DEPS_HASH="$(sha256sum package.json | sha256sum | awk '{print $1}')"
fi
if [[ ! -d node_modules/vite || ! -f "$DEPS_STAMP" || "$(cat "$DEPS_STAMP" 2>/dev/null || true)" != "$DEPS_HASH" ]]; then
  if [[ -f package-lock.json ]]; then
    timed 'npm ci' npm ci --no-audit --no-fund
  else
    timed 'npm install' npm install --no-audit --no-fund
  fi
  mkdir -p "$(dirname "$DEPS_STAMP")"
  timed 'write dependency stamp' node -e 'require("fs").writeFileSync(process.argv[1], process.argv[2])' "$DEPS_STAMP" "$DEPS_HASH"
else
  echo '[start] dependencies up to date' >&2
fi

# Rebuild if any Vite source, public asset, or build configuration changed.
NEED_BUILD=false
if [[ ! -f "$DIST_DIR/index.html" ]]; then
  NEED_BUILD=true
else
  for input in "$PROJECT_DIR/src" "$PROJECT_DIR/public" "$PROJECT_DIR/index.html" "$PROJECT_DIR/package.json" "$PROJECT_DIR/package-lock.json" "$PROJECT_DIR/vite.config.js" "$PROJECT_DIR/vite.config.ts"; do
    [[ -e "$input" ]] || continue
    if [[ -n "$(find "$input" -newer "$DIST_DIR/index.html" -print -quit 2>/dev/null)" ]]; then
      NEED_BUILD=true
      break
    fi
  done
fi
if [[ "$NEED_BUILD" == true ]]; then
  BUILD_LOG="$PROJECT_DIR/node_modules/.cache/targowisko-vite-build.log"
  mkdir -p "$(dirname "$BUILD_LOG")"
  if timed 'Vite production build' node "$PROJECT_DIR/node_modules/vite/bin/vite.js" build --base ./ >"$BUILD_LOG" 2>&1; then
    cat "$BUILD_LOG"
  else
    BUILD_STATUS=$?
    cat "$BUILD_LOG" >&2
    exit "$BUILD_STATUS"
  fi
else
  echo '[start] dist up to date' >&2
fi

# This metadata is consumed by the worker/controller; source and dist stay in PROJECT_DIR.
DEPLOYMENT_JSON="$META_DIR/deployment-output.json"
timed 'write deployment-output.json' node -e '
  const fs = require("fs");
  const path = require("path");
  const [file, project, directory] = process.argv.slice(1);
  const output = path.resolve(directory);
  if (!output.startsWith(path.resolve(project) + path.sep)) throw new Error("built directory must be inside project");
  fs.writeFileSync(file, JSON.stringify({ project: path.resolve(project), directory: output }) + "\n");
' "$DEPLOYMENT_JSON" "$PROJECT_DIR" "$DIST_DIR"

# Serve only the generated static files; do not launch Vite's watch mode.
timed 'static server (foreground)' node -e '
  const http = require("http");
  const fs = require("fs");
  const path = require("path");
  const root = path.resolve(process.argv[1]);
  const port = Number(process.env.PORT || 3000);
  const mime = {
    ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml",
    ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
    ".woff": "font/woff", ".woff2": "font/woff2", ".wasm": "application/wasm", ".glb": "model/gltf-binary"
  };
  const server = http.createServer((req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      const target = path.resolve(root, "." + decodeURIComponent(url.pathname));
      if (target !== root && !target.startsWith(root + path.sep)) { res.writeHead(404); res.end("Not found"); return; }
      const file = fs.statSync(target).isDirectory() ? path.join(target, "index.html") : target;
      res.setHeader("Content-Type", mime[path.extname(file).toLowerCase()] || "application/octet-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.end(fs.readFileSync(file));
    } catch { res.writeHead(404); res.end("Not found"); }
  });
  server.listen(port, "0.0.0.0", () => console.error(`[serve] http://0.0.0.0:${port} -> ${root}`));
' "$DIST_DIR"
