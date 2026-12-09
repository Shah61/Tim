"""
Feather a sprite's alpha toward the frame edges, so a soft shadow that runs
past the render's frame fades out instead of ending in a hard line.

python3 art/fade.py in_dir out_dir [right_px left_px top_px bottom_px]
"""
import os
import sys
from PIL import Image, ImageChops

src, dst = sys.argv[1], sys.argv[2]
r, l, t, b = (int(x) for x in (sys.argv[3:7] or (90, 24, 10, 14)))
os.makedirs(dst, exist_ok=True)
mask = None
for name in sorted(os.listdir(src)):
    if not name.endswith('.png'):
        continue
    im = Image.open(os.path.join(src, name)).convert('RGBA')
    if mask is None:
        w, h = im.size
        ramp = lambda d, n: 255 if d >= n else int(255 * (d / n) ** 1.6)
        col = Image.new('L', (w, 1))
        col.putdata([min(ramp(x, l), ramp(w - 1 - x, r)) for x in range(w)])
        row = Image.new('L', (1, h))
        row.putdata([min(ramp(y, t), ramp(h - 1 - y, b)) for y in range(h)])
        mask = ImageChops.multiply(col.resize((w, h)), row.resize((w, h)))
    im.putalpha(ImageChops.multiply(im.getchannel('A'), mask))
    im.save(os.path.join(dst, name))
