#!/bin/zsh
# Render the home diorama (loop + scroll) and the Pokok Ilmu growth sequence.
cd "$(dirname "$0")/.."
B=/Applications/Blender.app/Contents/MacOS/Blender
(( $# )) || set -- homeloop homescroll tree
for job in "$@"; do
  echo "== $job"
  case $job in
    homeloop)   $B -b --factory-startup -P art/home.py -- --mode loop --samples ${SAMPLES:-36} --out art/build/home/loop ;;
    homescroll) $B -b --factory-startup -P art/home.py -- --mode scroll --samples ${SAMPLES:-36} --out art/build/home/scroll ;;
    tree)       $B -b --factory-startup -P art/tree.py -- --samples 32 --out art/build/tree ;;
  esac 2>&1 | grep -E "FRAME .*0/|Error|Traceback"
done
echo DONE
