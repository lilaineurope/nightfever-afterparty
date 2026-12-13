// The picture for any name on the site (a polaroid, a club ticket, a Library cover, a work's picture) or, with no picture, what
// kind of placeholder box it gets. Split from card-view.server.ts (Lisa, 13 Dec 2026: "apply all" - the episode header
// timeline, /timeline and /guests draw the same boxes as the A–Z pages), so those pages don't load the whole card view.
import { entityBySlug, entityFor, afterpartyOf, slugify } from "@/data/entities";
import { allCovers, coverFor } from "@/data/library-covers";
import { sleeveFor } from "@/data/song-sleeves";
import { CLUB_TICKETS, MORE_PIECES } from "@/data/club-tickets";
import { EVENT_COVERS } from "@/data/event-covers";
import { CLUB_NIGHT_PICTURES } from "@/data/club-night-pictures";
import { PLACE_PICTURES } from "@/data/place-pictures";
import { PERSON_PORTRAITS } from "@/data/person-portraits";
import { CLUB_PROFILES } from "@/data/club-profiles";
import { DIARY_PAGES } from "@/data/diaries";
import { polaroidThumb } from "@/lib/polaroids";
import { clubPhoto, clubPicture } from "@/lib/club-picture";
import { smallPic } from "@/lib/small-pic";
import type { BlankKind, PileFace } from "@/components/name-pile";
import { PLACE_MAPS } from "@/data/place-maps";

/** The picture on a work in "<first>'s work": the Library cover of a book, else - for a club they opened or ran (Lisa,
 *  27 Nov 2026: "cover for xenon") - the club's period ticket or poster, else its polaroid from the club page. */
export const workCover = (n: string): string | undefined => {
  const c = coverFor(n);
  if (c?.kind === "book") return c.src;
  const sleeve = sleeveFor(n)?.src; // a record: its real sleeve (Lisa, 4 Dec 2026)
  if (sleeve) return sleeve;
  const s = entityFor(n)?.slug ?? slugify(n);
  // Every work box has a picture behind it (living people baseline rule 6, Lisa 5 Dec 2026: "make sure there are background
  // pictures to the boxes"): the club's photo, its drawn header (Mars), the photo of the club it ran inside (Celebrity Club
  // in the Tunnel's basement), an event's own picture (the Love Ball's invitation). Nothing found: typed, and reported.
  const inside = INSIDE[s];
  const event = entityBySlug[s]?.category === "Event";
  return clubPhoto(s) ?? CLUB_PROFILES[s]?.portrait?.photo ??
    (inside ? clubPhoto(inside) ?? CLUB_PROFILES[inside]?.portrait?.photo : undefined) ??
    (event ? PERSON_PORTRAITS[s]?.photo : undefined) ??
    // An event's own invitation or poster from the club's pieces (Gaultier's paper-mask invite to his Palladium look-alike
    // contest, living people baseline run 7 Dec 2026), else the night-out pictures the guest pages use.
    (event && EVENT_PIECE[s] ? MORE_PIECES[EVENT_PIECE[s]![0]]?.find((t) => t.party === EVENT_PIECE[s]![1])?.src : undefined) ??
    (event ? EVENT_COVERS[s]?.src ?? CLUB_NIGHT_PICTURES[s]?.src : undefined) ??
    (PLACE_PICTURES[s] && !PLACE_PICTURES[s]!.logo ? smallPic(PLACE_PICTURES[s]!.src) : undefined); // a restaurant, a hotel
};
/** A club night that ran inside another club wears that club's photo; so does a party held at a club. */
const INSIDE: Record<string, string> = {
  "celebrity-club": "tunnel",
  "disco-2000": "limelight",
  beige: "bowery-bar",
  "gaultier-party-at-re-gine-s": "re-gine-s",
  // Living people baseline, run 9 Dec 2026: Christina Visca and Junior Vasquez's night at the World; Boy George's
  // Breakfast in Bed birthday, held at Area (and the Palladium).
  "christina-and-junior-take-over-the-world": "world",
  "breakfast-in-bed-with-boy-george": "area",
  // Living people baseline, run 10 Dec 2026: Grace Jones's party, one of the Palladium memories in S01E07.
  "grace-jones-party-at-the-palladium": "palladium",
};
/** An event whose own invitation or poster is one of its club's pieces (MORE_PIECES): club slug + the piece's party. */
const EVENT_PIECE: Record<string, [string, string]> = {
  "gaultier-lookalike-contest-at-the-palladium": ["palladium", "Gaultier lookalike contest"],
};
/** The picture for a name in a story box (Lisa, 27 Nov 2026: make the pages "sticky"): the person's polaroid, their
 *  AFTERPARTY polaroid, the club's polaroid or ticket, the diary keeper's polaroid, else a Library cover. Names without
 *  one get a placeholder box for their kind (never a chip, Lisa 13 Dec 2026). */
export type Face = PileFace;
/** What a name without a picture is, so its placeholder box looks like its kind (name-pile.tsx, Lisa 9 Dec 2026). */
const blankKind = (category: string | undefined): BlankKind =>
  category === "Person" ? "person" : category === "Club" ? "club" : category === "Location" ? "place" : category === "Event" ? "event" : "work";
export const faceOf = (n: string): Face | undefined => {
  const e = entityFor(n);
  const s = e?.slug ?? slugify(n);
  const ep = afterpartyOf(e);
  const diary = DIARY_PAGES[s];
  // Person and club polaroids are whole polaroid cards (photo at 40-680 px of a 720 x 892 card): the pile shows the photo part.
  const framed = smallPic(PERSON_PORTRAITS[s]?.polaroid ?? CLUB_PROFILES[s]?.portrait?.polaroid);
  if (framed && PERSON_PORTRAITS[s]) return { src: framed, framed: true };
  // A club is a photo ticket, never a polaroid (Lisa, 4 Dec 2026, "3").
  const club = clubPicture(s);
  if (club) return { ...club, src: smallPic(club.src) };
  const flat =
    (ep ? polaroidThumb(ep, 240) : undefined) ??
    (framed ? undefined : CLUB_TICKETS[s]?.src) ??
    (diary?.keeperEpisode ? polaroidThumb(diary.keeperEpisode, 240) : undefined);
  if (flat) return { src: flat };
  if (framed) return { src: framed, framed: true };
  // A magazine's masthead is a wide logo: shown whole on paper (Lisa, 28 Nov 2026: Details "needs ... its own logo
  // displayed on the box"), not cropped to a square. A cover with a slugified name ("Nations (Chi Chi Valenti, Details)" is the
  // Nations card) is found by its slug.
  const cover = coverFor(n) ?? coverBySlug(s);
  if (cover) return cover.kind === "mast" ? { src: cover.src, mast: cover.light ? "dark" : "light" } : { src: cover.src };
  // The same picture its work tile wears (living people baseline rule 6): a club's photo, the club a night ran inside, an
  // event's own picture, a restaurant's photo. A club stays a ticket.
  // A place (Lisa, 13 Dec 2026, "B Real map of the spot"): its photo with the small map in the corner, else the map tag itself -
  // the real outline of its country, state or New York borough with the pink pin on the spot (scripts/place-maps/make.mjs).
  const map = e?.category === "Location" && s in PLACE_MAPS ? `/place-maps/${s}.svg` : undefined;
  if (e?.category !== "Person") {
    const w = workCover(n);
    if (w) return e?.category === "Club" ? { src: w, ticket: true } : map ? { src: w, inset: map } : { src: w };
  }
  if (map) return { src: map, map: PLACE_MAPS[s] ?? "" };
  // No picture: an empty face that says what it is, for the placeholder box (src "" = no picture).
  return { src: "", kind: blankKind(e?.category) };
};
let slugCovers: Map<string, ReturnType<typeof coverFor>> | undefined;
const coverBySlug = (s: string) => {
  slugCovers ??= new Map(allCovers().map(([name, c]) => [slugify(name), c]));
  return slugCovers.get(s);
};
export const facesOf = (names: string[]): Record<string, Face> =>
  Object.fromEntries(names.flatMap((n) => {
    const f = faceOf(n);
    return f ? [[n, f]] : [];
  }));

