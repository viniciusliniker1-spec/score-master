#!/usr/bin/env bash
# Gera jogo.js e sw.js a partir de src/. Precisa de Node 20+ e npm install
set -e
cd "$(dirname "$0")/.."
npx esbuild src/principal.js --bundle --format=esm --minify --target=es2021 --outfile=jogo.js --log-level=warning --legal-comments=none
node tools/sw.mjs
