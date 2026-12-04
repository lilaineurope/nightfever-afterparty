// Real record sleeves for the LP covers (Lisa, 4 Dec 2026: "for the music and songs make sure you have the cover pictures").
// Fetched once on the Mac (REDESIGN/LP covers and 35mm (4 Dec 2026)/Sleeves/: fetch_sleeves.py = Cover Art Archive, then
// fetch_sleeves_deezer.py = Deezer's free search, as MusicBrainz kept refusing), checked by eye on contact sheets (47 wrong
// matches, karaoke and various-artist compilations dropped), and hosted here (src/assets/sleeves, 400 px webp) - visitors
// never contact either service. Each entry's credit names its source.
// Keyed by the Jukebox name ("Chic – 'Le Freak'", or a band's own name for the album it is best known for). A cover in
// library-covers.ts / work-covers.json always wins; these are used only where music shows as an LP sleeve.
import SLEEVES from "./song-sleeves.json";

const files = import.meta.glob("../assets/sleeves/*.webp", { eager: true, import: "default" }) as Record<string, string>;

export type Sleeve = { file: string; credit: string; release: string; year?: string | undefined };

const norm = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[‘’'"“”]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const byKey = new Map<string, Sleeve & { src: string }>();
for (const [key, s] of Object.entries(SLEEVES as Record<string, Sleeve>)) {
  const src = files[`../assets/sleeves/${s.file}`];
  if (src) byKey.set(norm(key), { ...s, src });
}

/** The sleeve for a Jukebox name ("Chic – 'Le Freak'", "'Le Freak' – Chic" or a band). */
export const sleeveFor = (name: string) => byKey.get(norm(name));

/** The sleeve for a song by an artist, however the name is written. */
export const songSleeve = (artist: string, title: string) =>
  byKey.get(norm(`${artist} – '${title}'`)) ?? byKey.get(norm(`'${title}' – ${artist}`));
