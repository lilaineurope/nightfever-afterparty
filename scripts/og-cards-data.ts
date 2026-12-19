// Prints the In memoriam, club and Library item pages that get their own share picture (name, years, header photo, polaroid) as JSON
// for scripts/og-cards.py. Run: npx vite-node scripts/og-cards-data.ts > /tmp/og-cards.json
import { entities, entityBySlug } from "../src/data/entities";
import { MEMORIAM } from "../src/data/memoriam";
import { CLUB_PROFILES } from "../src/data/club-profiles";
import { PERSON_PROFILES } from "../src/data/person-profiles";
import { ROLE_LINES } from "../src/data/role-lines";
import { PERSON_PORTRAITS } from "../src/data/person-portraits";
import { bookClub } from "../src/data/collections";
import { coverFor } from "../src/data/library-covers";
import { BOOK_FACTS } from "../src/data/library-facts";
import { libraryShareCover } from "../src/lib/library-share";

const rows = [
  ...Object.entries(MEMORIAM).map(([slug, m]) => ({ slug, kind: "memoriam", years: m.born ? `${m.born}–${m.died}` : `Died ${m.died}`, pic: PERSON_PORTRAITS[slug] })),
  ...Object.entries(CLUB_PROFILES).map(([slug, c]) => ({ slug, kind: "club", years: `${c.opened}–${c.closed}`, pic: c.portrait })),
  // Living-person pages with a polaroid (Lisa, 27 Nov 2026, "A5"): the kicker is who they are (src/data/role-lines.ts).
  ...Object.keys(PERSON_PROFILES).map((slug) => ({ slug, kind: "person", years: (ROLE_LINES[slug] ?? "Night Fever AFTERPARTY").toUpperCase(), pic: PERSON_PORTRAITS[slug] })),
]
  .filter((r) => r.pic && entityBySlug[r.slug])
  .map((r) => ({ slug: r.slug, name: entityBySlug[r.slug].name, kind: r.kind, years: r.years, photo: r.pic!.photo, polaroid: r.pic!.polaroid, focus: r.pic!.focus }));
// Library items with a real cover (Lisa, 21 Nov 2026): the cover taped on the pink halftone, the name and the shelf on the left.
const KIND: Record<string, string> = { books: "BOOK", magazines: "MAGAZINE", newspapers: "NEWSPAPER", columns: "COLUMN" };
const library = bookClub
  .filter((b) => libraryShareCover(b.shelf, coverFor(b.name)?.kind) && entityBySlug[b.slug])
  .map((b) => ({ slug: b.slug, name: entityBySlug[b.slug].name, kind: "library", years: [KIND[b.shelf], BOOK_FACTS[b.slug]?.year].filter(Boolean).join(" · "), photo: "/src/assets/card-pink.webp", polaroid: coverFor(b.name)!.src, focus: "0%" }));
// Every other A–Z card with a polaroid or a real cover (SEO check, 29 Nov 2026: 1,194 cards all shared the one A–Z picture):
// a person's polaroid on their header photo, a record sleeve, film poster or book cover on the pink halftone.
const done = new Set([...rows, ...library].map((r) => r.slug));
const SHELF: Record<string, string> = { Music: "MUSIC", Film: "FILM", TV: "TV", Book: "BOOK", Publication: "PUBLICATION", Diary: "DIARY", Podcast: "PODCAST", Event: "EVENT" };
const more = entities
  .filter((e) => !done.has(e.slug) && !e.guest)
  .flatMap((e) => {
    const pic = PERSON_PORTRAITS[e.slug];
    if (pic?.polaroid && pic.photo) return [{ slug: e.slug, name: e.name, kind: "person", years: (ROLE_LINES[e.slug] ?? "Night Fever A–Z").toUpperCase(), photo: pic.photo, polaroid: pic.polaroid, focus: pic.focus }];
    const c = coverFor(e.name);
    if (c?.kind === "book" && SHELF[e.category]) return [{ slug: e.slug, name: e.name, kind: "library", years: SHELF[e.category]!, photo: "/src/assets/card-pink.webp", polaroid: c.src, focus: "0%" }];
    return [];
  });
console.log(JSON.stringify([...rows, ...library, ...more], null, 1));
