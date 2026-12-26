#!/bin/sh
# Renders og/og.html, with the presentation example in it, to public/og.png
# (1200×630) with headless Chrome.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PAGE=og/.og-filled.html
trap 'rm -f "$PAGE"' EXIT
node -e '
  const { readFileSync, writeFileSync } = require("node:fs")
  const json = JSON.stringify(JSON.parse(readFileSync("src/examples/presentation.takesix.json", "utf8")))
  const html = readFileSync("og/og.html", "utf8")
  writeFileSync(process.argv[1], html.replace("/* diagram */", () => json.replace(/</g, "\\u003c")))
' "$PAGE"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=4000 \
  --screenshot="$PWD/public/og.png" "file://$PWD/$PAGE" 2>/dev/null
echo "wrote public/og.png"
