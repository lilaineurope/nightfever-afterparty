"""Lighter home AFTERPARTY fill (speed, 12 Dec 2026).

The home hero's AFTERPARTY box has an offset shadow cut out of the halftone jukebox collage
(src/routes/index.tsx). The black box covers almost all of that picture: only a thin strip along
the bottom (0.11em) and the right edge (0.1em) ever shows. The box is about 7.1 times wider than it
is tall, so with background-size: cover only the middle band of the 3:1 picture is ever drawn.

This script (1) crops the picture to the middle 6:1 band (still taller than the box, so the
picture is drawn at exactly the same scale and place), and (2) fills the part the black box always
covers with flat ink, keeping real pixels in the bottom 30% and the right 15% (wide margins, so a
fallback font before Archivo Black loads still shows real dots). The visible strip is unchanged.

Usage: python3 scripts/page-headers/home-fill-light.py <original.webp> <out.webp>
Run it on the full 1800x600 / 720x240 originals (git history before 12 Dec 2026), never on its own output.
"""
import sys
from PIL import Image, ImageDraw

ASPECT = 6.0  # crop aspect; must stay below the box's ~7.1 so cover keeps fitting the width
KEEP_BOTTOM = 0.30
KEEP_RIGHT = 0.15
INK = (30, 30, 30)

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
w, h = im.size
nh = round(w / ASPECT)
top = (h - nh) // 2
im = im.crop((0, top, w, top + nh))
ImageDraw.Draw(im).rectangle((0, 0, w - round(w * KEEP_RIGHT) - 1, nh - round(nh * KEEP_BOTTOM) - 1), fill=INK)
im.save(out, "WEBP", quality=90, method=6)
print(out, im.size)
