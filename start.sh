#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ -n "${OPENCODE_WEB_DIR:-}" ]]; then
  node -e 'const fs=require("fs");fs.writeFileSync(process.env.OPENCODE_WEB_DIR+"/deployment-output.json",JSON.stringify({project:process.cwd(),directory:process.cwd()}))'
fi
exec node server.mjs
