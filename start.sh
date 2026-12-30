#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [ ! -d node_modules ]; then
  npm ci --no-audit --no-fund
fi
npm run build
mkdir -p dist
if [ -n "${OPENCODE_WEB_DIR:-}" ]; then
  node -e "require('node:fs').writeFileSync(process.env.OPENCODE_WEB_DIR + '/deployment-output.json', JSON.stringify({ project: process.cwd(), directory: process.cwd() + '/dist' }))"
fi
exec node server/index.mjs
