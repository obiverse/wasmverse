#!/bin/sh
# Blender renders → the site's pictures: docs/art/<name>-1920.webp and -960.webp
set -e
cd "$(dirname "$0")"
for f in out/*.png; do n=$(basename "$f" .png)
  cwebp -quiet -q 72 -resize 1920 0 "$f" -o "../../docs/art/$n-1920.webp"
  cwebp -quiet -q 70 -resize 960 0 "$f" -o "../../docs/art/$n-960.webp"
  echo "→ docs/art/$n-{1920,960}.webp"
done
