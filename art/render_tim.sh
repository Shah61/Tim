#!/bin/zsh
# Render every Tim clip to art/build/tim/<clip>/0000.png ...
cd "$(dirname "$0")/.."
B=/Applications/Blender.app/Contents/MacOS/Blender
for c in ${@:-idle listen think talk wave cheer oops}; do
  echo "== $c"
  $B -b --factory-startup -P art/tim.py -- --clip $c --samples ${SAMPLES:-40} --out art/build/tim/$c 2>&1 | grep -E "FRAME .*0/|Error|Traceback"
done
echo DONE
