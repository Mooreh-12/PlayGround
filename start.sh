#!/usr/bin/env bash
# Serve the Eldoria game and its multiplayer backend (static files + API + SSE).
set -euo pipefail
cd "$(dirname "$0")"
if [[ -n "${OPENCODE_WEB_DIR:-}" ]]; then
  mkdir -p "$OPENCODE_WEB_DIR"
  node --input-type=commonjs -e '
    const fs = require("fs");
    const p = process.cwd();
    fs.writeFileSync(process.env.OPENCODE_WEB_DIR + "/deployment-output.json", JSON.stringify({ project: p, directory: p }));
  '
fi
exec node server.mjs
