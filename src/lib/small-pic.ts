// The small copy of a big picture (scripts/small-pictures.py; phone speed, Lisa 8 Dec 2026): name piles, club tickets
// and place signs show polaroid cards and place pictures at 60-215 px, so they load a 360/480 px copy, not the
// 800-1152 px original. Unknown pictures come back as they are.
const ORIGINALS = import.meta.glob(
  ["../assets/people/*-polaroid.webp", "../assets/clubs/*-polaroid.webp", "../assets/place-pictures/*.webp"],
  { eager: true, import: "default" },
) as Record<string, string>;
const SMALL = import.meta.glob("../assets/small/*.webp", { eager: true, import: "default" }) as Record<string, string>;

const BY_URL = new Map<string, string>();
for (const [path, url] of Object.entries(ORIGINALS)) {
  const [folder, file] = path.split("/").slice(-2);
  const small = SMALL[`../assets/small/${folder}--${file}`];
  if (small) BY_URL.set(url, small);
}

export function smallPic(src: string): string;
export function smallPic(src: string | undefined): string | undefined;
export function smallPic(src: string | undefined) {
  return src === undefined ? undefined : (BY_URL.get(src) ?? src);
}

/** For tests: how many originals have a small copy. */
export const smallPicCount = () => ({ originals: Object.keys(ORIGINALS).length, small: BY_URL.size });
