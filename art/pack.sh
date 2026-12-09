#!/bin/zsh
# Turn rendered frames (art/build) into web assets (art/clay-renders).
#
#  Tim clips → animated WebP with lossy alpha (the soft contact shadow is most
#              of the bytes in lossless alpha). Cuts: lg 360x440, sm 144x176,
#              face 160x160 (avatar crop). still/ = one frame per clip.
#              (Animated AVIF is ~2x smaller, but Chrome composites its
#              transparent area with a faint grey box, so it isn't used.)
#  Home      → loop.mp4 + poster.webp, scroll/NN.webp (scroll-scrubbed)
#  Tree      → tree/NN.webp (61 growth frames)
#  Bits      → bits/sprout.webp (a practice day), bits/burst.webp (clay confetti)
#  ./art/pack.sh [tim|home|tree|bits ...]
set -e
cd "$(dirname "$0")/.."
OUT=art/clay-renders
ONESHOT=(wave cheer oops)
[[ $# -gt 0 ]] && PARTS=("$@") || PARTS=(tim home tree bits)
TMP=$(mktemp -d)
trap 'rm -rf $TMP' EXIT

kb() { echo "$(( $(stat -f %z $1) / 1024 )) KB" }
webp_anim() { # in_dir out.webp filter quality loop  (lossy alpha per frame, assembled by webpmux)
  local d=$TMP/w
  rm -rf $d && mkdir -p $d
  ffmpeg -v error -y -i "$1/%04d.png" -vf "$3" $d/%04d.png
  local args=() f
  for f in $d/*.png; do
    cwebp -quiet -q $4 -alpha_q 35 -m 6 -sns 60 $f -o ${f:r}.webp
    args+=(-frame ${f:r}.webp +42+0+0+1-b)
  done
  webpmux $args -loop $5 -bgcolor 0,0,0,0 -o "$2" >/dev/null
}

typeset -A STILL=(idle 0 listen 20 think 26 talk 8 wave 18 cheer 41 oops 24)
typeset -A CUT=(lg "scale=360:440" sm "scale=144:176:flags=bicubic" face "crop=230:230:65:92,scale=160:160:flags=bicubic")
typeset -A Q=(lg 58 sm 45 face 48)

if (( ${PARTS[(Ie)tim]} )) && [[ -d art/build/tim ]]; then
  for t in lg sm face; do mkdir -p $OUT/tim/$t $OUT/tim/still/$t; done
  for d in art/build/tim/*(/); do
    c=${d:t}
    [[ $(ls $d | wc -l) -lt 10 ]] && continue
    loop=0; (( ${ONESHOT[(Ie)$c]} )) && loop=1
    # feather the edges: the contact shadow runs past the right of the frame
    python3 art/fade.py $d $TMP/fade/$c
    d=$TMP/fade/$c
    f=$(printf "%s/%04d.png" $d ${STILL[$c]:-0})
    for t in lg sm face; do
      webp_anim $d $OUT/tim/$t/$c.webp "${CUT[$t]}" ${Q[$t]} $loop
      ffmpeg -v error -y -i $f -vf "${CUT[$t]}" -c:v libwebp -q:v 80 $OUT/tim/still/$t/$c.webp
    done
    echo "tim $c: lg $(kb $OUT/tim/lg/$c.webp) · sm $(kb $OUT/tim/sm/$c.webp) · face $(kb $OUT/tim/face/$c.webp)"
  done
fi

if (( ${PARTS[(Ie)home]} )); then
  mkdir -p $OUT/home/scroll
  if [[ -d art/build/home/loop ]]; then
    ffmpeg -v error -y -framerate 24 -i art/build/home/loop/%04d.png -c:v libx264 -pix_fmt yuv420p -crf 23 \
      -preset slow -profile:v high -tune animation -movflags +faststart -an $OUT/home/loop.mp4
    ffmpeg -v error -y -i art/build/home/loop/0000.png -c:v libwebp -q:v 78 $OUT/home/poster.webp
    echo "home loop: $(du -h $OUT/home/loop.mp4 | cut -f1)"
  fi
  if [[ -d art/build/home/scroll ]]; then
    for f in art/build/home/scroll/*.png; do n=${f:t:r}; cwebp -quiet -q 70 -m 5 $f -o $OUT/home/scroll/${n[3,4]}.webp; done
    echo "home scroll: $(du -sh $OUT/home/scroll | cut -f1)"
  fi
fi

if (( ${PARTS[(Ie)tree]} )) && [[ -d art/build/tree ]]; then
  mkdir -p $OUT/tree
  for f in art/build/tree/*.png; do n=${f:t:r}; cwebp -quiet -q 72 -alpha_q 60 -m 5 $f -o $OUT/tree/${n[3,4]}.webp; done
  echo "tree: $(du -sh $OUT/tree | cut -f1)"
fi
if (( ${PARTS[(Ie)bits]} )); then
  mkdir -p $OUT/bits
  if [[ -d art/build/sprout ]]; then
    # the key light throws the mound's shadow off the right edge: feather it out
    python3 art/fade.py art/build/sprout $TMP/fade/sprout 44 14 4 14
    webp_anim $TMP/fade/sprout $OUT/bits/sprout.webp "scale=96:96:flags=bicubic" 62 1
    last=$(ls $TMP/fade/sprout/*.png | tail -1)
    ffmpeg -v error -y -i $last -vf "scale=96:96:flags=bicubic" -c:v libwebp -q:v 80 $OUT/bits/sprout-still.webp
    echo "sprout: $(kb $OUT/bits/sprout.webp)"
  fi
  if [[ -d art/build/burst ]]; then
    webp_anim art/build/burst $OUT/bits/burst.webp "scale=360:360" 56 1
    webp_anim art/build/burst $OUT/bits/burst-sm.webp "scale=200:200:flags=bicubic" 56 1
    echo "burst: $(kb $OUT/bits/burst.webp), small $(kb $OUT/bits/burst-sm.webp)"
  fi
fi
echo PACKED
