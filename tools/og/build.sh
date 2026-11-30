#!/bin/sh
# Rebuild the share cards (1200×630 JPEG, well under WhatsApp's ~300 KB preview limit) from card.html:
# docs/og-image.jpg (the shelf) and docs/og/<id>.jpg (each book).
#   sh tools/og/build.sh            all of them      sh tools/og/build.sh bitcoin rust    just these books
# Needs Google Chrome and python3.
set -e
cd "$(dirname "$0")/../.."
python3 -m http.server 8939 >/dev/null 2>&1 & P=$!; trap 'kill $P' EXIT; sleep 1
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
shot() { "$C" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 \
  --virtual-time-budget=10000 --screenshot="$PWD/$1.png" "http://localhost:8939/tools/og/card.html$2" 2>/dev/null
  sips -s format jpeg -s formatOptions 82 "$1.png" --out "$1.jpg" >/dev/null && rm "$1.png"; }
mkdir -p docs/og
if [ $# -eq 0 ]; then shot docs/og-image ""; echo "→ docs/og-image.jpg"; set -- $(node -e "console.log(require('./docs/books/manifest.json').books.map(b=>b.id).join(' '))"); fi
for id in "$@"; do shot "docs/og/$id" "?book=$id"; done
echo "→ docs/og/ ($# books)"
