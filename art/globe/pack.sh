#!/bin/sh
# Run from the repository root after rendering all 192 geographic poses.
set -eu
frames=${1:?Pass the directory containing 0000.png through 0191.png}
out=public/globe
test -s "$frames/0191.png"
mkdir -p "$out/hours"
ffmpeg -v error -y -framerate 20 -i "$frames/%04d.png" -frames:v 192 \
  -vf scale=576:552:flags=lanczos -an -c:v libx264 -pix_fmt yuv420p -profile:v main \
  -crf 23 -preset slow -g 16 -movflags +faststart "$out/rotation.mp4"
cwebp -quiet -resize 600 0 -q 86 "$frames/0000.png" -o "$out/daylight.webp"
# Frame zero shows 15:00 apparent solar time at the marker. Each hour is 8 poses.
hour=0
while [ "$hour" -lt 24 ]; do
  frame=$(( ((hour+9)%24)*8 ))
  cwebp -quiet -resize 420 0 -q 80 "$frames/$(printf '%04d' "$frame").png" \
    -o "$out/hours/$(printf '%02d' "$hour").webp"
  hour=$((hour+1))
done
