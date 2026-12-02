"""Non-guest outline (Lisa, 2 Dec 2026): guests keep the pink sticker edge; everyone else gets a GREY edge,
In memoriam people a BLACK one - so a polaroid shows at a glance who was a guest of the podcast.

The edge is baked into the person polaroids (scripts/polaroid-box.py sticker()), so this recolours the finished
images in place: it finds the pink ring (the big thin pink band around the figure, not the pink halftone dots,
the pink scrap labels or the pink caption line) and swaps pink for the new colour, keeping the soft edges.

Usage: python3 scripts/person-portraits/outline-colour.py grey|black <image> [<image> ...] [--out DIR]
"""
import argparse, os, sys
import numpy as np, cv2
from PIL import Image

PINK = np.array([236, 64, 150], np.float32)
COLOURS = {"grey": np.array([150, 148, 146], np.float32), "black": np.array([17, 17, 17], np.float32)}


def label_zone(rgb, P, s):
    """The pink scrap label (white letters on pink, bottom left): white pixels with pink close by on all four sides
    are letters; a rotated box around each word, padded like the scrap, is left alone."""
    W = (rgb.min(2) > 200).astype(np.uint8)
    r = max(8, int(round(22 * s)))
    def side(dx, dy):  # 1 where there is pink within r px in one direction
        k = np.zeros((2 * r + 1, 2 * r + 1), np.uint8)
        if dx > 0: k[r, r:] = 1
        if dx < 0: k[r, :r + 1] = 1
        if dy > 0: k[r:, r] = 1
        if dy < 0: k[:r + 1, r] = 1
        return cv2.dilate(P, k)
    T = W & side(1, 0) & side(-1, 0) & side(0, 1) & side(0, -1)
    T = cv2.morphologyEx(T, cv2.MORPH_CLOSE, np.ones((max(3, int(9 * s)), max(5, int(25 * s))), np.uint8))
    zone = np.zeros_like(P)
    n, lab, st, _ = cv2.connectedComponentsWithStats(T, 8)
    for i in range(1, n):
        if st[i, 4] < 30 * s * s or st[i, 3] > 70 * s: continue
        cnts, _ = cv2.findContours((lab == i).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        (cx, cy), (w, h), ang = cv2.minAreaRect(cnts[0])
        if w < h: w, h, ang = h, w, ang + 90
        # the pink scrap sits bottom left on person polaroids; white paper between pink halftone dots is not a word
        if cx > 0.5 * P.shape[1] or cy < 0.5 * P.shape[0]: continue
        box = cv2.boxPoints(((cx, cy), (w + 34 * s, h + 26 * s), ang)).astype(np.int32)
        one = np.zeros_like(P); cv2.fillPoly(one, [box], 1)
        if (P[one > 0].mean() if one.any() else 0) < 0.45: continue
        zone |= one
    return zone


def ring_mask(rgb):
    R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    P = ((R - G > 90) & (B - G > 40)).astype(np.uint8)
    h, w = P.shape
    s = min(h, w) / 1024
    k = max(7, int(round(s * 12)) | 1)  # ring is ~24px wide at 1024; halftone dots are smaller and vanish
    zone = label_zone(rgb, P, s)
    # the ring is FLAT printed pink; a pink colour element in the photo (Astro Earl's hair) has texture
    mean = cv2.blur(rgb, (5, 5)); sq = cv2.blur(rgb * rgb, (5, 5))
    std = np.sqrt(np.clip(sq - mean * mean, 0, None)).mean(2)
    flat = (np.abs(rgb - PINK).max(2) < 40) & (std < 14)
    core = cv2.morphologyEx((flat & P.astype(bool)).astype(np.uint8) & (1 - zone), cv2.MORPH_OPEN,
                            cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    # grow back over the soft edge of the band only (a few px), so pink in the photo next to it stays pink
    e = max(7, int(round(s * 11)) | 1)
    grown = cv2.dilate(core, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (e, e))) & (1 - zone)
    return grown.astype(bool), zone.astype(bool)


def recolour(path, colour, out):
    im = Image.open(path)
    rgb = np.asarray(im.convert("RGB")).astype(np.float32)
    m, _ = ring_mask(rgb)
    a = np.clip((rgb[..., 0] - rgb[..., 1]) / (PINK[0] - PINK[1]), 0, 1) * m
    new = rgb + a[..., None] * (COLOURS[colour] - PINK)
    res = Image.fromarray(new.clip(0, 255).astype(np.uint8))
    kw = {"quality": 88} if out.lower().endswith((".webp", ".jpg")) else {}
    res.save(out, **kw)
    return int(m.sum())


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("colour", choices=COLOURS); ap.add_argument("images", nargs="+"); ap.add_argument("--out", default="")
    o = ap.parse_args()
    for p in o.images:
        dst = os.path.join(o.out, os.path.basename(p)) if o.out else p
        n = recolour(p, o.colour, dst)
        print(os.path.basename(p), n, "" if n else "NO RING FOUND", file=sys.stderr if not n else sys.stdout)


if __name__ == "__main__":
    main()
