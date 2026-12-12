"""Small WebP copies of the square person photos (src/assets/people/*-photo.webp, 1024px) for the redesign's polaroid
rows (Lisa, 4 Dec 2026: name + line written inside the polaroid frame, so the rows show the photo, not the printed
polaroid). 240px, like the guests' small polaroids (scripts/polaroid-thumbs.py). Run after adding or changing a person photo:

    python3 scripts/people-photo-thumbs.py

It writes src/assets/people-thumbs/<name>-240.webp. A copy is redone when its photo's content changed (checked against
scripts/people-photo-thumbs.sources.json, a hash of each photo), not only by file date: in a fresh clone every file has
the same date, so a date check alone kept old copies after a person's picture was replaced (Cher, 12 Dec 2026).
"""
import hashlib
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "assets" / "people"
OUT = ROOT / "src" / "assets" / "people-thumbs"
OUT.mkdir(exist_ok=True)
MANIFEST = ROOT / "scripts" / "people-photo-thumbs.sources.json"
seen = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
total = 0
for photo in sorted(SRC.glob("*-photo.webp")):
    dest = OUT / f"{photo.stem}-240.webp"
    h = hashlib.sha1(photo.read_bytes()).hexdigest()[:16]
    if not dest.exists() or seen.get(dest.name, h) != h:
        with Image.open(photo) as im:
            im = im.convert("RGB")
            s = min(im.size)
            l, t = (im.size[0] - s) // 2, (im.size[1] - s) // 2
            im.crop((l, t, l + s, t + s)).resize((240, 240), Image.LANCZOS).save(dest, "WEBP", quality=80, method=6)
    seen[dest.name] = h
    total += dest.stat().st_size
MANIFEST.write_text(json.dumps(dict(sorted(seen.items())), indent=0) + "\n")
print(f"{len(list(OUT.glob('*.webp')))} thumbs, {total // 1024} KB")
