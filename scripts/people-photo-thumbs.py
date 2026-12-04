"""Small WebP copies of the square person photos (src/assets/people/*-photo.webp, 1024px) for the redesign's polaroid
rows (Lisa, 4 Dec 2026: name + line written inside the polaroid frame, so the rows show the photo, not the printed
polaroid). 240px, like the guests' small polaroids (scripts/polaroid-thumbs.py). Run after adding or changing a person photo:

    python3 scripts/people-photo-thumbs.py

It writes src/assets/people-thumbs/<name>-240.webp (skips ones that are already newer than their photo).
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "assets" / "people"
OUT = ROOT / "src" / "assets" / "people-thumbs"
OUT.mkdir(exist_ok=True)
total = 0
for photo in sorted(SRC.glob("*-photo.webp")):
    dest = OUT / f"{photo.stem}-240.webp"
    if not dest.exists() or dest.stat().st_mtime < photo.stat().st_mtime:
        with Image.open(photo) as im:
            im = im.convert("RGB")
            s = min(im.size)
            l, t = (im.size[0] - s) // 2, (im.size[1] - s) // 2
            im.crop((l, t, l + s, t + s)).resize((240, 240), Image.LANCZOS).save(dest, "WEBP", quality=80, method=6)
    total += dest.stat().st_size
print(f"{len(list(OUT.glob('*.webp')))} thumbs, {total // 1024} KB")
