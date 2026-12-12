"""Small WebP copies of the big pictures that pages mostly show small (phone speed, Lisa 8 Dec 2026: "1."):

- people/*-polaroid.webp and clubs/*-polaroid.webp (whole polaroid cards, 1152 px) -> 360 px wide, for the name piles
  and club tickets, which show them at 60-100 px;
- place-pictures/*.webp (800 px) -> 480 px wide, for the place signs on the AFTERPARTY pages (150-215 px).

The originals stay the masters (person page header, share pictures). src/lib/small-pic.ts maps an original's URL to its
small copy. Run after adding or changing one of those pictures:

    python3 scripts/small-pictures.py

It writes src/assets/small/<folder>--<name>.webp. A copy is redone when its original's content changed (checked against
scripts/small-pictures.sources.json, a hash of each original), not only by file date: in a fresh clone every file has
the same date, so a date check alone kept old copies after a picture was replaced (Cher, 12 Dec 2026).
"""
import hashlib
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "src" / "assets"
OUT = ASSETS / "small"
OUT.mkdir(exist_ok=True)
JOBS = [("people", "*-polaroid.webp", 360, 74), ("clubs", "*-polaroid.webp", 360, 74), ("place-pictures", "*.webp", 480, 74)]
MANIFEST = ROOT / "scripts" / "small-pictures.sources.json"
seen = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
made = total = n = 0
for folder, pattern, width, q in JOBS:
    for src in sorted((ASSETS / folder).glob(pattern)):
        dest = OUT / f"{folder}--{src.name}"
        h = hashlib.sha1(src.read_bytes()).hexdigest()[:16]
        if not dest.exists() or seen.get(dest.name, h) != h:
            with Image.open(src) as im:
                im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
                if im.size[0] > width:
                    im = im.resize((width, round(width * im.size[1] / im.size[0])), Image.LANCZOS)
                im.save(dest, "WEBP", quality=q, method=6)
            made += 1
        seen[dest.name] = h
        total += dest.stat().st_size
        n += 1
MANIFEST.write_text(json.dumps(dict(sorted(seen.items())), indent=0) + "\n")
print(f"{n} small pictures ({made} new), {total // 1024} KB")
