#!/bin/sh
# Blender renders of the silicon book → docs/art/silicon/<name>.webp (1400 wide) and <name>-700.webp, alpha kept
set -e
cd "$(dirname "$0")"
mkdir -p ../../docs/art/silicon
for f in out/silicon-*.png; do n=$(basename "$f" .png | sed 's/^silicon-//')
  # trim the empty margin the transparent film leaves, so the picture sits close to the text
  magick "$f" -trim +repage -bordercolor none -border 24 "out/_$n.png"
  cwebp -quiet -q 80 -alpha_q 90 -resize 1400 0 "out/_$n.png" -o "../../docs/art/silicon/$n.webp"
  cwebp -quiet -q 76 -alpha_q 90 -resize 700 0 "out/_$n.png" -o "../../docs/art/silicon/$n-700.webp"
  rm "out/_$n.png"
  echo "→ docs/art/silicon/$n{,-700}.webp  $(du -h "../../docs/art/silicon/$n.webp" | cut -f1)"
done
