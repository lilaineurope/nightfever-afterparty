"""Shop polaroids for the Library's Shops & boutiques shelf (Lisa, 28 Nov 2026: "turn all the shop fronts picture into
a simple polaroid for all 23 shops and now onwards").

A realistic black-and-white shopfront made with Gemini on a white backdrop is cropped to the shop block (square on its
shorter side) and framed as a plain instant print with the shop's name, its street and the year.

Usage: python3 scripts/shop-polaroid.py <shopfront.jpg> "<Shop name>" "c. 1985" "<where>" <out.webp> [--fit]
  --fit: a thing on its own (a garment on a dress form, a watch): the whole square picture, uncropped.
"""
import os, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageOps

src, name, year, where, out = sys.argv[1:6]
im = Image.open(src).convert("L"); a = np.asarray(im)
m = (a < 232).astype(np.uint8)
rows = np.nonzero(m.mean(1) > 0.25)[0]; cols = np.nonzero(m.mean(0) > 0.25)[0]  # the solid shop block, not stray bits
x0, x1, y0, y1 = cols.min(), cols.max(), rows.min(), rows.max()
w, h = x1 - x0, y1 - y0
box = ((x0 + x1 - h) // 2, y0, (x0 + x1 + h) // 2, y1) if w >= h else (x0, y0, x1, y0 + w)  # tall shops keep their sign
if "--fit" in sys.argv:  # the picture as it is, squared on its own backdrop
    side = min(im.size); l, t = (im.width - side) // 2, (im.height - side) // 2
    sq = ImageOps.autocontrast(im.crop((l, t, l + side, t + side)), cutoff=0.5).resize((1024, 1024), Image.LANCZOS).convert("RGB")
else:
    sq = ImageOps.autocontrast(im.crop(box), cutoff=0.5).resize((1024, 1024), Image.LANCZOS).convert("RGB")
with tempfile.TemporaryDirectory() as t:
    sq.save(os.path.join(t, "sq.jpg"), quality=92)
    subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "polaroid-frame.py"),
                    os.path.join(t, "sq.jpg"), name, year, os.path.join(t, "f.jpg"), where], check=True, capture_output=True)
    f = Image.open(os.path.join(t, "f.jpg")).convert("RGB")
    f.resize((f.width * 3 // 4, f.height * 3 // 4), Image.LANCZOS).save(out, quality=78, method=6)
