#!/bin/sh
# Rebuild the share card: docs/og-image.png (1200×630). Needs Google Chrome and python3.
set -e
cd "$(dirname "$0")/../.."
python3 -m http.server 8939 >/dev/null 2>&1 & P=$!; trap 'kill $P' EXIT; sleep 1
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=10000 \
  --screenshot="$PWD/docs/og-image.png" "http://localhost:8939/tools/og/card.html" 2>/dev/null
echo "→ docs/og-image.png"
