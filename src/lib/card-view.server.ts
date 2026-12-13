// Server side of the A–Z card page (page weight, 16 Nov 2026): loads the whole A–Z, works out what one card shows and
// every name -> card answer its links need, and sends just that (CardView, src/lib/card-view.ts). Only the server and
// the server function in card-view.functions.ts load this file.
import { NO_PAGE } from "@/data/no-page";
import { musicPicture, videoThumb } from "@/data/music-media";
import { clubPhoto, clubPicture } from "@/lib/club-picture";
import { smallPic } from "@/lib/small-pic";
import { EVENT_HELD_AT, PARTY_EVENTS } from "@/data/party-events";
import type { ClubHead } from "@/data/club-heads";
import { PLACE_PICTURES } from "@/data/place-pictures";
import { DIED } from "@/data/died";
import { LOOKS_SHOWN } from "@/data/collections-light";
import { SHARE_PICTURES } from "@/data/share-pictures";
import { notFound, redirect } from "@tanstack/react-router";
import { screenBySlug } from "@/data/moving-images";
import { ONE_PAGE_WORKS } from "@/data/one-page-works";
import { afterpartyOf, entityBySlug, entityFor, SAME_AS, slugify, episodeShort, isThinCard, relatedTo, type Entity } from "@/data/entities";
import { namedOn } from "@/lib/name-links";
import { clubsMentioned, jukebox } from "@/data/collections";
import { clubNightFor } from "@/data/club-nights";
import { MEMORIAM, type Memoriam } from "@/data/memoriam";
import { CLUB_HEADS } from "@/data/club-heads";
import { CLUB_PROFILES } from "@/data/club-profiles";
import { ALSO_AT, CLUB_PARTS, NIGHT_PARTS, nightKind, type NightPart } from "@/data/club-parts";
import { NIGHT_MEDIA, NIGHT_QUOTES } from "@/data/night-media";
import { PERSON_PORTRAITS } from "@/data/person-portraits";
import { PERSON_PROFILES, type PersonProfile } from "@/data/person-profiles";
import { DIARY_PAGES } from "@/data/diaries";
import { COLUMN_PAGES } from "@/data/column-articles";
import { polaroidThumb } from "@/lib/polaroids";
import { episodeById, episodeIdOf, episodePath, episodes } from "@/data/episodes";
import { GUEST_LINES } from "@/data/guest-lines";
import { cleanStory } from "@/lib/seo";
import { linkRecorder } from "@/lib/link-recorder.server";
import type { CardView, ClubCrowdView, ClubLibraryView, ClubPartsView, NightPageView, SaidBox } from "@/lib/card-view";
import { mentorTreeOf } from "@/lib/mentor-rank";
import { connectorRank } from "@/lib/connector-rank";
import { libraryItemView, storyView } from "@/lib/library-item.server";
import { placeView } from "@/lib/place-view.server";
import { mapSectionOf, roomsMapOf } from "@/lib/map-view.server";
import { worksOf } from "@/lib/works";
import { filmedAt } from "@/lib/filmed-at";
import { tapesOf } from "@/lib/tapes.server";
import { allCovers, coverFor } from "@/data/library-covers";
import { sleeveFor, songSleeve } from "@/data/song-sleeves";
import { storyPagesFor } from "@/lib/story-links.server";
import { ITEM_STORIES } from "@/data/item-stories";
import { CLUB_TICKETS, JUKEBOX_PICTURES, MORE_PIECES, NIGHT_PHOTOS } from "@/data/club-tickets";
import { EVENT_COVERS } from "@/data/event-covers";
import { CLUB_NIGHT_PICTURES } from "@/data/club-night-pictures";
import { CLUB_PIECES, coverArt, clubPieceFacts } from "@/data/cover-art";
import { CLUB_READING } from "@/data/club-reading";
import { bookClub } from "@/data/collections";
import { coverDesign, KIND as COVER_KIND, type CoverDesign } from "@/lib/cover-design";
import type { BlankKind } from "@/components/name-pile";

/** The picture on a work in "<first>'s work": the Library cover of a book, else - for a club they opened or ran (Lisa,
 *  27 Nov 2026: "cover for xenon") - the club's period ticket or poster, else its polaroid from the club page. */
const workCover = (n: string): string | undefined => {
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
/** A club night's songs with their real sleeves, for the LP covers on the club page (Lisa, 4 Dec 2026). */
const withSleeves = <N extends { songs: { artist: string; title: string }[] }>(n: N | undefined) =>
  n && { ...n, songs: n.songs.map((s) => ({ ...s, cover: songCover(s.artist, s.title) })) };
const songCover = (artist: string, title: string): string | undefined => {
  const t = title.replace(/\s*\((12"|7"|single|album version)\)\s*$/i, "");
  const c = coverFor(`${artist} – '${t}'`) ?? coverFor(`'${t}' – ${artist}`);
  return c?.kind === "book" ? c.src : songSleeve(artist, t)?.src;
};
/** A magazine or paper with only a masthead in the Library shows its logo on the typed cover. */
const workLogo = (n: string): string | undefined => {
  const c = coverFor(n);
  return c?.kind === "mast" ? c.src : undefined;
};

/** The picture for a name in a story box (Lisa, 27 Nov 2026: make the pages "sticky"): the person's polaroid, their
 *  AFTERPARTY polaroid, the club's polaroid or ticket, the diary keeper's polaroid, else a Library cover. Names without
 *  one get a placeholder box for their kind (never a chip, Lisa 13 Dec 2026). */
type Face = { src: string; framed?: boolean; ticket?: boolean; mast?: "light" | "dark"; kind?: BlankKind };
/** What a name without a picture is, so its placeholder box looks like its kind (name-pile.tsx, Lisa 9 Dec 2026). */
const blankKind = (category: string | undefined): BlankKind =>
  category === "Person" ? "person" : category === "Club" ? "club" : category === "Location" ? "place" : category === "Event" ? "event" : "work";
const faceOf = (n: string): Face | undefined => {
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
  if (e?.category !== "Person") {
    const w = workCover(n);
    if (w) return e?.category === "Club" ? { src: w, ticket: true } : { src: w };
  }
  // No picture: an empty face that says what it is, for the placeholder box (src "" = no picture).
  return { src: "", kind: blankKind(e?.category) };
};
let slugCovers: Map<string, ReturnType<typeof coverFor>> | undefined;
const coverBySlug = (s: string) => {
  slugCovers ??= new Map(allCovers().map(([name, c]) => [slugify(name), c]));
  return slugCovers.get(s);
};
const facesOf = (names: string[]): Record<string, Face> =>
  Object.fromEntries(names.flatMap((n) => {
    const f = faceOf(n);
    return f ? [[n, f]] : [];
  }));

type Conn = { slug: string; name: string; short?: string | undefined };
const GROUP: Record<string, string> = { Person: "People", Club: "Clubs & places", Location: "Clubs & places", Event: "Nights & events" };
const GROUP_ORDER = ["People", "Clubs & places", "Nights & events", "Works & more"];
/** The card's connections from every source (named on the same episode cards, story pages that name it, guests' stories,
 *  the same rooms), each name once with its episode codes, grouped People / Clubs & places / Nights & events / Works & more. */
/** A work the page's own "<first>'s work" box already shows (workSlugs) is left out too, so "Works & more" never repeats it
 *  (Lisa, 29 Nov 2026, Lynn Yaeger: "works and more and lynn's work needs to be merged"). */
function connectionsOf(e: Entity, lists: Conn[][], shown: string[], workSlugs: string[] = []): CardView["connections"] {
  const skip = new Set([e.slug, ...shown.map((n) => entityFor(n)?.slug ?? slugify(n)), ...workSlugs]);
  const by = new Map<string, { slug: string; name: string; codes: string[] }>();
  for (const list of lists)
    for (const x of list) {
      if (skip.has(x.slug)) continue;
      const c = by.get(x.slug) ?? { slug: x.slug, name: x.name, codes: [] };
      if (x.short && !c.codes.includes(x.short)) c.codes.push(x.short);
      by.set(x.slug, c);
    }
  const groups = new Map<string, { slug: string; name: string; sub?: string }[]>();
  for (const c of by.values()) {
    const g = GROUP[entityBySlug[c.slug]?.category ?? ""] ?? "Works & more";
    const list = groups.get(g) ?? [];
    list.push({ slug: c.slug, name: c.name, ...(c.codes.length ? { sub: c.codes.slice(0, 3).join(" · ") } : {}) });
    groups.set(g, list);
  }
  return GROUP_ORDER.filter((g) => groups.has(g)).map((g) => ({ heading: g, items: groups.get(g)! }));
}

/** "Who else was there" on a club page (Lisa, 27 Nov 2026, W1): every guest who talks about the club with their biggest
 *  moment (most mentions first), the regulars - people whose own page (living or In memoriam) lists the club as one of their
 *  rooms, minus those already on its stage - and who made or is named on its posters (CLUB_PIECES). */
function clubCrowdOf(e: Entity, stage: string[]): ClubCrowdView {
  const best = new Map<string, { time: string; context: string; mentions: number; total: number }>();
  for (const r of e.refs) {
    if (!r.episode) continue;
    const b = best.get(r.episode);
    const total = (b?.total ?? 0) + r.mentions;
    if (!b || r.mentions > b.mentions) best.set(r.episode, { time: r.time, context: r.context, mentions: r.mentions, total });
    else b.total = total;
  }
  const told = [...best]
    .sort((a, b) => b[1].total - a[1].total)
    .map(([id, b]) => {
      const ep = episodes.find((x) => x.id === id)!;
      return { episode: id, code: episodeShort(id), guest: ep.guest, time: b.time, context: b.context, mentions: b.total, pol: polaroidThumb(id, 240) };
    });
  const onStage = new Set(stage.map((n) => entityFor(n)?.slug ?? slugify(n)));
  const regulars = [...Object.entries(PERSON_PROFILES), ...Object.entries(MEMORIAM)]
    .filter(([s, p]) => !onStage.has(s) && p.rooms.some((r) => entityFor(r)?.slug === e.slug))
    .map(([s]) => entityBySlug[s]?.name)
    .filter((n): n is string => !!n);
  const posters: { name: string; role: string }[] = [];
  for (const which of ["ticket", "jukebox"]) {
    const f = CLUB_PIECES[`${e.slug}:${which}`];
    if (!f) continue;
    for (const m of f.madeBy) posters.push({ name: m.name, role: m.role });
    for (const n of f.onIt) if (n !== e.name) posters.push({ name: n, role: "On the poster" });
  }
  const seen = new Set<string>();
  return { told, regulars: [...new Set(regulars)], posters: posters.filter((p) => !seen.has(p.name) && seen.add(p.name)) };
}

/** "The poster + read about it" on a club page (Lisa, 27 Nov 2026, L2). */
function clubLibraryOf(e: Entity): ClubLibraryView | null {
  const posters = coverArt
    .filter((it) => it.shelf === "club-pieces" && it.slug === e.slug && it.art)
    .map((it) => {
      const f = clubPieceFacts(it);
      const a = it.art!;
      const lead = a.src === CLUB_TICKETS[e.slug]?.src || a.src === JUKEBOX_PICTURES[e.slug]?.src;
      return { page: a.page, src: a.src, alt: a.alt, piece: a.piece, credit: a.credit, w: a.w, h: a.h, forWhat: f?.forWhat, date: f?.date, madeBy: f?.madeBy ?? [], onIt: (f?.onIt ?? []).filter((n) => n !== e.name), lead };
    });
  const reads = (CLUB_READING[e.slug] ?? []).flatMap((r, i) => {
    const it = bookClub.find((b) => b.name === r.name);
    const m = it?.moments.find((x) => x.episodeId === r.episode && x.time === r.time);
    if (!it || !m) return [];
    // A diary shows its whole entry: the moment of that episode that names the club, else the moment itself.
    const said = DIARY_PAGES[it.slug]?.moments.filter((d) => d.episode === m.episodeId);
    const names = [e.name, ...(e.name.startsWith("Paradise ") ? ["the Garage"] : [])].map((n) => n.toLowerCase());
    const d = said?.find((d) => d.lines.some((l) => names.some((n) => l.text.toLowerCase().includes(n)))) ?? said?.find((d) => d.time === m.time);
    const entry = d ? { time: d.time, title: d.title, lines: d.lines } : undefined;
    return [{ slug: it.slug, name: it.name, kind: COVER_KIND[it.shelf] ?? it.shelf, design: coverDesign(it, i), episode: m.episodeId, code: m.code, guest: m.guest, time: entry?.time ?? m.time, context: m.context, entry }];
  });
  return posters.length || reads.length ? { posters, reads } : null;
}

/** A club's theme nights and parties (src/data/club-parts.ts) with their episode rows, biggest first inside a tile. */
/** A night's cover (Lisa, 28 Nov 2026: nights and parties boxes in the Library's cover style): the club's own picture on
 *  the first one, typed pink and black covers after it, with how often it was dropped. */
function nightCover(slug: string, title: string, kind: string, club: string, i: number): CoverDesign {
  const refs = entityBySlug[slug]?.refs ?? [];
  const foot = { mentions: refs.reduce((n, r) => n + r.mentions, 0), afterparties: new Set(refs.map((r) => r.episode)).size };
  // A night with its own real poster shows it (Lisa, 4 Dec 2026, Palladium: "add posters to the party boxes").
  // Else a real photo of the night (NIGHT_PHOTOS), else - for the first box only - the club's real photo (never its polaroid).
  const poster = MORE_PIECES[club]?.find((t) => t.party === title)?.src ?? NIGHT_PHOTOS[`${club}:${title}`]?.src;
  const pic = poster ?? (i === 0 ? clubPhoto(club) : undefined);
  return pic
    ? { name: title, foot, look: "art", src: pic, alt: title, tag: kind, lines: [entityBySlug[club]?.name ?? ""] }
    : { name: title, foot, look: "type", colour: i % 2 ? "lib-pink" : "lib-ink", kind };
}

function clubPartsView(e: Entity): ClubPartsView | null {
  const p = CLUB_PARTS[e.slug];
  if (!p) return null;
  const rowsOf = (from: Entity | undefined, names: string[]) =>
    (from?.refs ?? []).filter((r) => names.includes(r.name)).sort((a, b) => b.mentions - a.mentions);
  // Each night has its own page since 27 Nov 2026: its rows live on that card, the tile links there.
  const groups = p.groups
    .map((g) => ({
      heading: g.heading,
      intro: rowsOf(e, g.intro ?? []),
      parts: g.parts
        .map((x) => {
          const slug = slugify(x.names[0]!);
          return { title: x.title, slug, refs: rowsOf(entityBySlug[slug], x.names) };
        })
        // Nights whose own page sits with another club but happened here too (ALSO_AT) join the parties.
        .concat(
          /parties/i.test(g.heading)
            ? (ALSO_AT[e.slug] ?? []).flatMap((first) => {
                const n = NIGHT_PARTS.find((x) => x.names[0] === first);
                const slug = slugify(first);
                return n ? [{ title: n.title, slug, refs: rowsOf(entityBySlug[slug], n.names) }] : [];
              })
            : [],
        )
        .filter((x) => x.refs.length > 0)
        .map((x, i) => ({ ...x, design: nightCover(x.slug, x.title, nightKind(g.heading, x.title), e.slug, i) })),
    }))
    .filter((g) => g.parts.length > 0 || g.intro.length > 0);
  const names = p.groups.flatMap((g) => [...(g.intro ?? []), ...g.parts.flatMap((x) => x.names)]);
  // "Looks at <club>" chips are off while looks are in development (Lisa, 29 Nov 2026: "remove looks at boy bar at all pages,
  // we still need to work on that") - the same LOOKS_SHOWN switch as the Library looks.
  return { groups, looks: LOOKS_SHOWN ? (p.looks ?? []) : [], names };
}

const toSec = (t: string) => t.split(":").map(Number).reduce((a, b) => a * 60 + (b || 0), 0);

/** An event's Library box (Lisa, 28 Nov 2026, "and a library box"): the Library items talked about in the same breath as
 *  the event - within two minutes of one of its mentions, and only when one names the other - then its venue's poster and
 *  reading list when the venue is a club with a page. */
function eventLibraryOf(e: Entity, venue: string | null | undefined): CardView["eventLib"] {
  const word = (text: string, n: string) => new RegExp(`(^|[^a-z])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`).test(text.toLowerCase());
  const short = (n: string) => n.replace(/\s*\(.*\)$/, "").replace(/^the /i, "").toLowerCase();
  const reads = bookClub.flatMap((it, i) => {
    const m = it.moments.find((m) =>
      e.refs.some((r) => r.episode === m.episodeId && r.time && r.time !== "On camera" && Math.abs(toSec(r.time) - toSec(m.time)) <= 120 && (word(r.context, short(it.name)) || word(m.context, short(e.name)))),
    );
    return m ? [{ slug: it.slug, name: it.name, kind: COVER_KIND[it.shelf] ?? it.shelf, design: coverDesign(it, i), episode: m.episodeId, code: m.code, guest: m.guest, time: m.time, context: m.context }] : [];
  });
  const v = venue && CLUB_PROFILES[venue] ? entityBySlug[venue] : undefined;
  const lib = v ? clubLibraryOf(v) : null;
  const own = reads.length ? { posters: [], reads } : null;
  return own || lib ? { own, venue: v && lib ? { slug: v.slug, name: v.name, lib } : null } : null;
}

const NIGHT_BY_SLUG = new Map<string, NightPart>(NIGHT_PARTS.map((n) => [slugify(n.names[0]!), n]));

/** A night's own page: the club's quotes said within a minute and a half of the night's own rows, the songs and films
 *  hand-matched in src/data/night-media.ts, and the club's other nights. */
function nightPageOf(e: Entity): NightPageView | null {
  const n = NIGHT_BY_SLUG.get(e.slug);
  const c = n ? CLUB_PROFILES[n.club] : undefined;
  const clubE = n ? entityBySlug[n.club] : undefined;
  if (!n || !c || !clubE) return null;
  const near = (a: { episode?: string | undefined; time?: string | undefined }, b: { episode?: string | undefined; time?: string | undefined }) =>
    a.episode === b.episode && !!a.time && !!b.time && a.time !== "On camera" && b.time !== "On camera" && Math.abs(toSec(a.time) - toSec(b.time)) <= 90;
  // The guests' own words: hand-picked transcript quotes first, then the club wall's quotes said around the night's rows.
  // A night with its own page story (PERSON_PROFILES, Lisa 28 Nov 2026, petting zoo party) puts those quotes on this wall too.
  const hand = [...(PERSON_PROFILES[e.slug]?.said ?? []), ...(NIGHT_QUOTES[e.slug] ?? [])];
  const wall = c.said.filter((q) => e.refs.some((r) => near(r, q)) && !hand.some((h) => near(h, q)));
  const quotes = [...hand, ...wall].map((q) => ({ episode: q.episode, code: episodeShort(q.episode), who: q.who, time: q.time, quote: q.quote }));
  // Every other moment of the night gets its box too, with what was said.
  const rest = e.refs
    .filter((r) => r.episode && !quotes.some((q) => near(r, q)))
    .map((r) => ({ episode: r.episode!, code: episodeShort(r.episode!), who: episodeById(r.episode!).guest, time: r.time ?? "", context: r.context, mentions: r.mentions }));
  const said = [...quotes, ...rest];
  const cn = clubNightFor(n.club);
  const m = NIGHT_MEDIA[e.slug] ?? {};
  const songs = (m.songs ?? []).flatMap((t) => {
    const s = cn?.songs.find((x) => x.title === t);
    return s ? [{ title: s.title, artist: s.artist, year: s.year, why: s.why ?? "" }] : [];
  });
  const films = (m.films ?? []).flatMap((id) => (cn?.footage ?? []).filter((f) => f.id === id));
  const others = NIGHT_PARTS.filter((x) => x.club === n.club && x !== n)
    .map((x) => ({ slug: slugify(x.names[0]!), title: x.title, kind: nightKind(x.heading, x.title) }))
    .filter((x) => entityBySlug[x.slug])
    .map((x, i) => ({ ...x, design: nightCover(x.slug, x.title, x.kind, n.club, i) }));
  return {
    club: n.club,
    clubName: clubE.name,
    address: c.address,
    years: `${c.opened}–${c.closed}`,
    kind: nightKind(n.heading, n.title),
    title: n.title,
    said,
    lib: PERSON_PROFILES[e.slug]?.venueLibrary === false ? null : clubLibraryOf(clubE),
    songs,
    films,
    playlist: cn?.youtubePlaylist,
    others,
  };
}

/** What the card page shows (mirrors src/components/card-sections.tsx, memoriam.tsx and club-profile.tsx). */
function cardView(e: Entity): CardView {
  const g = e.guest;
  const club = g ? null : (CLUB_PROFILES[e.slug] ?? null);
  const mem = g ? null : (MEMORIAM[e.slug] ?? null);
  const nightPage = g ? null : nightPageOf(e);
  // A night's page wears its club's header picture (Lisa, 27 Nov 2026).
  const pic = g ? null : (PERSON_PORTRAITS[e.slug] ?? club?.portrait ?? (nightPage ? CLUB_PROFILES[nightPage.club]?.portrait : null) ?? null);
  const profile = g || club || mem ? null : (PERSON_PROFILES[e.slug] ?? null);
  const L = linkRecorder();
  const diaryPage = g ? undefined : DIARY_PAGES[e.slug];
  const diary = diaryPage
    ? { ...diaryPage, polaroid: diaryPage.keeperEpisode ? polaroidThumb(diaryPage.keeperEpisode, 512) : PERSON_PORTRAITS[slugify(diaryPage.keeper)]?.polaroid }
    : null;
  if (diary) L.name(diary.keeper);
  // Column pages: every piece under the column, each linking to where it can be read (Lisa, 21 Nov 2026).
  const column = g ? null : (COLUMN_PAGES[e.slug] ?? null);
  if (column) {
    L.name(column.writer.replace(/\s*\(.*\)$/, ""));
    for (const a of column.articles) L.text(a.title, e.name);
    L.text(column.about, e.name);
  }

  // Stories and timelines link the names in them (A6, Lisa 27 Nov 2026): record those links for the page.
  // Story boxes link every name that has a page, everyday words too (Lisa, 12 Dec 2026: "make the bold words in story on all
  // pages clickable to their pages"; linkStoryNames) - the club header's story lines (club-heads.ts intro) included.
  for (const t of [club?.story, mem?.story, profile?.story, diaryPage?.story, ...(club?.timeline ?? []).map((x) => x[1]), ...(mem?.timeline ?? []).map((x) => x[1]), ...(profile?.timeline ?? []).map((x) => x[1]), ...(club ? (CLUB_HEADS[e.slug]?.intro ?? []) : [])])
    if (t) L.text(t, e.name, true);
  // Music pages: the records' lines and the name-card facts link their names too (Lisa, 11 Dec 2026, Pop Tarts).
  for (const t of [...(profile?.records ?? []).map((r) => r.line), ...(profile?.facts ?? []).map((f) => f[1]), ...(profile?.pictures ?? []).map((x) => x.caption)]) if (t) L.text(t, e.name);
  for (const n of [...(club?.also?.names ?? []), ...(mem?.also?.names ?? []), ...(profile?.also?.names ?? [])]) L.name(n);
  // The designer look on an In memoriam page (Lisa, 13 Dec 2026, Marlene Dietrich's dress): its story and captions link names.
  for (const t of [mem?.look?.text, ...(mem?.look?.facts ?? []).map((f) => f[1]), ...(mem?.look?.pictures ?? []).map((x) => x.caption)]) if (t) L.text(t, e.name);
  // The lookbook (Lisa, 13 Dec 2026, Leigh Bowery): each look's story, maker and where it was worn link their names.
  for (const l of mem?.looks ?? []) for (const t of [l.text, l.made, l.where]) if (t) L.text(t, e.name);
  // Scene timeline moments folded into the story (m.sceneInStory, Lisa 13 Dec 2026, Leigh Bowery) link like story lines.
  if (mem?.sceneInStory) for (const ev of e.events) for (const t of [ev.title, ev.text]) L.text(t, e.name, true);
  mem?.liftedUp.forEach(L.name);
  mem?.rooms.forEach(L.name);
  club?.stage.forEach(L.name);
  club?.rooms.forEach(L.name);
  const parts = g ? null : clubPartsView(e);
  if (parts) for (const gr of parts.groups) for (const x of gr.parts) L.card(x.slug);
  if (nightPage) {
    L.card(nightPage.club);
    nightPage.others.forEach((x) => L.card(x.slug));
    nightPage.said.forEach((q) => {
      L.name(q.who);
      if (q.context) L.text(q.context, e.name);
    });
    if (nightPage.lib) {
      for (const r of nightPage.lib.reads) L.card(r.slug);
      for (const p of nightPage.lib.posters) [...p.madeBy.map((m) => m.name), ...p.onIt].forEach(L.name);
    }
  }
  // A club page without a club profile (Celebrity Club, Taboo) gets "On the list" too, so its people are on it (Lisa,
  // 5 Dec 2026: such pages showed no people at all; fixed with the Palladium club baseline).
  // Parties at a club (PARTY_EVENTS, Event since Lisa's 12 Dec 2026 rule) keep "On the list" like the club pages they were.
  const partyAtClub = e.category === "Event" && partyEventSlugs().has(e.slug);
  const crowd = club ? clubCrowdOf(e, club.stage) : !g && (partyAtClub || (!nightPage && e.category === "Club")) ? clubCrowdOf(e, []) : null;
  // Club header rank (Lisa, 4 Dec 2026, club headers round 2): "#3 most talked about of 304", from the same counts as the Clubs page.
  // A party at a club (heldAt) is not ranked among the clubs; its header still counts its own mentions and AFTERPARTIES.
  const clubRank = club?.heldAt
    ? { rank: 0, of: 0, mentions: e.refs.reduce((n, r) => n + r.mentions, 0), episodes: new Set(e.refs.map((r) => r.episode)).size }
    : club
      ? clubRankOf(e.slug)
      : null;
  if (crowd) {
    crowd.regulars.forEach(L.name);
    crowd.posters.forEach((p) => L.name(p.name));
  }
  const clubLib = club ? clubLibraryOf(e) : null;
  if (clubLib) {
    for (const r of clubLib.reads) L.card(r.slug);
    for (const p of clubLib.posters) [...p.madeBy.map((m) => m.name), ...p.onIt].forEach(L.name);
  }
  parts?.looks.forEach(L.name);
  profile?.liftedUp.forEach(L.name);
  profile?.rooms.forEach(L.name);
  if (g) {
    g.scenes.forEach(L.name);
    for (const s of g.linkedTo) {
      L.name(s);
      L.card(s);
    }
  }
  for (const r of e.refs) {
    L.text(r.context, e.name);
    if (r.fashion) L.text(r.fashion, e.name);
  }
  for (const ev of e.events) {
    L.name(ev.place.split(",")[0]!);
    for (const p of ev.people) {
      L.name(p);
      L.card(p);
    }
    ev.figures.forEach(L.name);
  }
  const named = namedOn(e).map((x) => {
    L.card(x.entity.slug);
    return { slug: x.entity.slug, name: x.entity.name, episode: x.ref.episode, short: x.ref.episode ? episodeShort(x.ref.episode) : undefined };
  });
  const inGuestStories = e.inGuestStories.map((x) => {
    L.name(x.slug);
    return { slug: x.slug, name: x.name };
  });
  // Two-way story links (A6): the club, In memoriam, person and diary pages whose story names this card.
  const onPages = storyPagesFor(e.slug).map((x) => {
    L.card(x.slug);
    return x;
  });
  const related = relatedTo(e).map((x) => {
    L.card(x.slug);
    return { slug: x.slug, name: x.name };
  });
  // Library item pages (Lisa, 21 Nov 2026): cover, facts, who dropped it, connections, trailers, find/borrow/buy.
  const item = g ? null : libraryItemView(e);
  // One "Connections" box instead of four lists that repeated each other (Lisa, 28 Nov 2026: "it feels like we are doubling
  // up here and mixing up databases"): every name once, grouped by kind, and none that the page's own story box already shows.
  // "<first>'s work" (Lisa, 22 Nov 2026): every person card lists what they made, linking to each work's own page.
  const works = e.category === "Person" ? worksOf(e.slug, workCover) : [];
  for (const w of works) if (!w.cover && w.slug) w.logo = workLogo(w.coverName ?? w.name);
  // A work the "<first>'s work" box shows is not repeated in "<first>'s rooms" either (Lisa, 29 Nov 2026, "yes, merge": Lynn
  // Yaeger had the Village Voice in both). The short map still pins every room.
  const workSlugs = new Set(works.flatMap((w) => (w.slug ? [w.slug] : [])));
  const roomsShown = <T extends { rooms: string[] }>(p: T | null): T | null =>
    p && workSlugs.size ? { ...p, rooms: p.rooms.filter((n) => !workSlugs.has(entityFor(n)?.slug ?? slugify(n))) } : p;
  const allConnections = item || club ? [] : connectionsOf(e, [named, onPages, inGuestStories, related], [
    ...(profile ? [...profile.liftedUp, ...profile.rooms, ...(profile.also?.names ?? [])] : []),
    ...(mem ? [...mem.liftedUp, ...mem.rooms, ...(mem.also?.names ?? [])] : []),
  ], [...workSlugs]);
  // ROOMS & NIGHTS (Lisa, 13 Dec 2026, baseline: "we should merge rooms and nights and events on all pages"): on living and
  // In memoriam pages "<first>'s rooms" and the Connections groups "Clubs & places" and "Nights & events" are ONE box,
  // "<first>'s rooms & nights" - clubs (tickets) first, then places (map tags), then nights and events (flyers), the
  // hand-picked rooms first within each kind. Connections keeps People and Works & more.
  const MERGED = new Set(["Clubs & places", "Nights & events"]);
  const mergeRooms = !!(profile || mem);
  const connections = mergeRooms ? allConnections.filter((g) => !MERGED.has(g.heading)) : allConnections;
  const KIND_ORDER: Record<string, number> = { Club: 0, Location: 1, Event: 2 };
  const roomsAndNights = <T extends { rooms: string[] }>(p: T | null): T | null => {
    if (!p || !mergeRooms) return p;
    const extra = allConnections.filter((g) => MERGED.has(g.heading)).flatMap((g) => g.items.map((x) => entityBySlug[x.slug]?.name ?? x.name));
    const names = [...new Set([...p.rooms, ...extra])];
    const rank = (n: string) => KIND_ORDER[entityFor(n)?.category ?? ""] ?? 3;
    const rooms = names.map((n, i) => [n, i] as const).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([n]) => n);
    rooms.forEach(L.name);
    return { ...p, rooms };
  };
  if (item) {
    if (item.facts?.author) L.text(item.facts.author, e.name);
    if (item.madeSince) L.text(item.madeSince.why, e.name);
    for (const c of item.connections) L.card(c.slug);
    for (const m of item.shelfMates) L.card(m.slug);
    for (const c of item.credits) if (c.slug) L.card(c.slug);
    for (const x of [...(item.press?.by ?? []), ...(item.press?.team ?? [])]) if (x.slug) L.card(x.slug);
  }
  // Place pages (Lisa, 22 Nov 2026): every Location card gets the drawn map header and the guests who talk about it.
  const place = e.category === "Location" && !g && !club && !mem && !profile && !item && !diary && !column ? placeView(e) : null;
  if (place) {
    for (const n of place.near) L.card(n.slug);
    for (const p of place.map?.pins ?? []) L.card(p.slug);
  }
  // The map on club and event pages ("Around the block", Lisa 27 Nov 2026) and on living-people pages (their rooms).
  const section = g || mem ? null : mapSectionOf(e);
  const mapBand = section && "band" in section ? section.band : null;
  const mapHome = section && "home" in section ? section.home : null;
  if (mapBand) {
    if (mapBand.pin.slug) L.card(mapBand.pin.slug);
    for (const n of mapBand.near) L.card(n.slug);
    for (const p of mapBand.map.pins) L.card(p.slug);
    for (const x of [...mapBand.here, ...mapBand.nextDoor]) L.card(x.slug);
  }
  // In memoriam pages get the same short map of their rooms (search pages, 29 Nov 2026: "one short map box on every page" -
  // Angel, Dean, Haoui, Greer, Howie and Stephen Sprouse had their rooms as names only).
  const rooms = profile ? roomsMapOf(profile, e.name) : mem ? roomsMapOf(mem, e.name) : null;
  if (rooms) for (const x of [...rooms.stops, ...rooms.home, ...rooms.away]) L.card(x.slug);
  for (const w of works) if (w.slug) L.card(w.slug);
  const tapes = e.category === "Person" ? tapesOf(e.name) : [];
  const j = jukebox.find((x) => x.slug === e.slug);
  const tree = mentorTreeOf(e.slug);
  if (tree) {
    L.name(tree.name);
    for (const k of tree.kids) {
      L.name(k.name.replace(/ \(as heard\)$/, ""));
      for (const g of k.grand) L.name(g.name.replace(/ \(as heard\)$/, ""));
    }
  }

  // "What the guests say" on club and event pages (Lisa, 28 Nov 2026: "show all quotes ... same applies to events pages"):
  // a club's own quotes, then a box for every other episode that talks about it; an event gets a box per mention.
  // Research notes ("No Wikipedia page of his own; links to WOW") are for the reference list, never a line on the page
  // (hosts' pages, 12 Dec 2026: Fenton's "Also on the show" repeated it under a dozen episodes).
  const mentionBox = (r: Entity["refs"][number]): SaidBox => ({ episode: r.episode!, code: episodeShort(r.episode!), who: episodeById(r.episode!).guest, time: r.time ?? "", context: r.context ? cleanStory(r.context) || undefined : r.context, mentions: r.mentions });
  const wall: SaidBox[] | null =
    g || nightPage || item || diary || column ? null
    : club
      ? [
          ...club.said.map((q) => ({ episode: q.episode, code: episodeShort(q.episode), who: q.who, time: q.time, quote: q.quote, label: q.context })),
          ...e.refs.filter((r) => r.episode && !(parts?.names ?? []).includes(r.name) && !club.said.some((q) => q.episode === r.episode)).map(mentionBox),
        ]
      : e.category === "Event" || e.category === "Club"
        ? [
            // One wall on top (Lisa, 28 Nov 2026, petting zoo party: "what the guest say and quote to merge together on
            // top"): the page's own hand-picked quotes first, then a box for every mention they don't already cover.
            ...(profile?.said ?? []).map((q) => ({ episode: q.episode, code: episodeShort(q.episode), who: q.who, time: q.time, quote: q.quote, label: q.context })),
            ...e.refs.filter((r) => r.episode && !(profile?.said ?? []).some((q) => q.episode === r.episode)).map(mentionBox),
          ]
      : null;
  for (const q of wall ?? []) if (q.context) L.text(q.context, e.name);
  // Person pages (Lisa, 28 Nov 2026, Calvin Klein: "show all mentions as quote boxes"): every episode that talks about them
  // gets a box on the quote wall - its quote, or what was said, labelled "On the show" - in place of "In the episodes".
  const saidMore: SaidBox[] | null = profile && !wall?.length
    ? e.refs
        .filter((r, i, all) => r.episode && !profile.said.some((q) => q.episode === r.episode) && all.findIndex((x) => x.episode === r.episode) === i)
        .map(mentionBox)
        // The hosts are in every episode (Lisa, 12 Dec 2026, hosts' pages): every episode keeps its box ("where are the
        // quotes?"); a line that only says they co-host reads "Co-host of this episode", the rest loses its "Co-host;" start.
        .map((b) => (!HOSTS.has(e.slug) ? b : { ...b, context: hostOnly(b.context ?? "") ? "Co-host of this episode." : hostLine(b.context!) }))
    : null;
  for (const q of saidMore ?? []) if (q.context) L.text(q.context, e.name);
  const eventLib = e.category === "Event" && !nightPage && !g ? eventLibraryOf(e, mapBand?.pin.slug) : null;
  for (const lib of [eventLib?.own, eventLib?.venue?.lib]) {
    if (!lib) continue;
    for (const r of lib.reads) L.card(r.slug);
    for (const p of lib.posters) [...p.madeBy.map((m) => m.name), ...p.onIt].forEach(L.name);
  }
  if (eventLib?.venue) L.card(eventLib.venue.slug);

  const eventHead = partyAtClub && !CLUB_HEADS[e.slug] ? eventHeadOf(e, wall) : null;

  return {
    eventHead,
    wall: wall && wall.length ? wall : null,
    saidMore,
    eventLib,
    slug: e.slug,
    name: e.name,
    category: e.category,
    link: e.link,
    guest: g ? g.slug : null,
    refs: e.refs,
    events: e.events,
    connections,
    music: j ? { name: j.name, shelf: j.shelf, spotify: j.spotify } : null,
    night: withSleeves(clubNightFor(e.slug)) ?? null,
    // A person page with videos of its own (an event like the Love Ball) adds them to its own video box instead.
    filmedHere: e.category === "Person" || profile?.videos?.length ? [] : filmedAt(e.slug),
    mem: withLookPictures(roomsAndNights(roomsShown(mem))),
    died: !mem && e.category === "Person" && !g && DIED.has(e.slug),
    club,
    parts,
    nightPage,
    crowd,
    clubRank,
    clubLib,
    pic,
    profile: withRecordSleeves(
      roomsAndNights(roomsShown(
        profile?.videos?.length && e.category !== "Person"
          ? { ...profile, videos: [...profile.videos, ...filmedAt(e.slug).filter((v) => !profile.videos!.some((x) => x.id === v.id))] }
          : profile,
      )),
      e.name,
    ),
    diary,
    column,
    tree,
    item,
    // Songs, bands, albums and clubs a guest made are not on the Library shelves, but get "The story" too (Lisa, 23 Nov 2026).
    story: item ? null : storyView(e, true),
    place,
    mapBand,
    mapHome,
    rooms,
    works,
    tapes,
    faces: facesOf([
      ...(profile ? [...profile.liftedUp, ...profile.rooms, ...(profile.also?.names ?? [])] : []),
      ...(mem ? [...mem.liftedUp, ...mem.rooms, ...(mem.also?.names ?? [])] : []),
      ...(club ? [...club.stage, ...club.rooms, ...(club.also?.names ?? [])] : []),
      ...(crowd ? [...crowd.regulars, ...crowd.posters.map((p) => p.name)] : []),
      // The A–Z lists under the card show picture boxes too (Lisa, 28 Nov 2026).
      ...named.map((x) => x.name),
      ...inGuestStories.map((x) => x.name),
      ...onPages.map((x) => x.name),
      ...related.map((x) => x.name),
      // Book baseline rule 7 (Lisa, 12 Dec 2026): a Library page's "On the scene timeline" names are boxes, not round chips.
      ...(item ? e.events.flatMap((ev) => [...ev.people.map((p) => entityBySlug[p]?.name ?? p), ...ev.figures]) : []),
    ]),
    connector: connectorRank(e.slug),
    share: SHARE_PICTURES.has(e.slug),
    links: L.data,
  };
}

/** Music pages (Lisa, 11 Dec 2026, Pop Tarts): each record gets its real sleeve when song-sleeves.json has one, keyed
 *  "<band> – '<title>'" like the Jukebox ("The Fabulous Pop Tarts – 'Age of the Thing'"). */
function withRecordSleeves(p: PersonProfile | null, band: string): PersonProfile | null {
  if (!p?.records?.length) return p;
  return {
    ...p,
    records: p.records.map((r) => {
      const s = songSleeve(band, r.title);
      return s ? { ...r, sleeve: { src: s.src, credit: s.credit } } : r;
    }),
    // The YouTube box's stills and the picture gallery (Lisa, 12 Dec 2026), hosted here (src/data/music-media.ts).
    ...(p.videos && { videos: p.videos.map((v) => ({ ...v, thumb: videoThumb(v.id) })) }),
    ...(p.pictures && {
      pictures: p.pictures.flatMap((x) => {
        const src = musicPicture(x.file);
        return src ? [{ ...x, src }] : [];
      }),
    }),
  };
}

/** The pictures of an In memoriam page's designer look (Lisa, 13 Dec 2026, Marlene Dietrich), hosted like the music pages'
 *  gallery (src/data/music-media.ts); a picture whose file is missing is left out. */
function withLookPictures<T extends Memoriam>(m: T | null): T | null {
  if (!m?.look) return m;
  return {
    ...m,
    look: {
      ...m.look,
      pictures: m.look.pictures.flatMap((x) => {
        const src = musicPicture(x.file);
        return src ? [{ ...x, src }] : [];
      }),
    },
  };
}

/** "Season 1, Episode 6" -> the episode id, code, guest line and AFTERPARTY page (when there is one) for the Person markup. */
function guestFacts(episode: string, tagline: string) {
  const id = episodeIdOf(episode);
  const ep = id ? episodes.find((x) => x.id === id) : undefined;
  return { id, code: id.toUpperCase(), tagline, line: GUEST_LINES[id] ?? null, path: ep ? episodePath(ep.id) : null };
}

/** The card page's loader data: the head's facts plus the CardView. Throws the redirects and the 404 the page had before. */
/** The two co-hosts with a person page, and a test for an "Also on the show" line that says nothing but the host role. */
const HOSTS = new Set(["fenton-bailey", "randy-barbato"]);
const HOST_WORDS = [
  /\b(co-)?host\b/gi, /\bco-?founder of world of wonder\b/gi, /\bworld of wonder co-?founder\b/gi, /\bnamed in the intro\b/gi,
  /\bintroduced at the top of the show\b/gi, /\bnot seen on camera\b/gi, /\b(away|off)\b[^.;]*/gi, /\bon (a )?['"]?(special |secret )?assignment['"]?[^.;]*/gi,
];
/** On a host's own page every line started "Co-host; ..." - the role goes, what they said stays ("Asks how she stayed sober"). */
const hostLine = (t: string): string => {
  const x = t
    .replace(/^(co-)?host( and (world of wonder )?co-?founder( of world of wonder)?|; co-?founder of world of wonder)?(, named in the intro)?\s*[;,.:–-]\s*/i, "")
    .replace(/^the two co-hosts' voices were not separated in the transcript: one of them says/i, "One of the hosts says");
  // "..., which made Party Monster" and "- 'the feisty Fenton Bailey'" need the role to make sense: keep those whole.
  return x && !/^(which|['"])/i.test(x) ? x.charAt(0).toUpperCase() + x.slice(1) : t;
};
const hostOnly = (t: string): boolean => !HOST_WORDS.reduce((x, re) => x.replace(re, ""), t).replace(/\band\b|[\s.,;:'"-]/gi, "");

export function cardPageData(slug: string) {
  const e = NO_PAGE.has(slug) ? undefined : entityBySlug[slug];
  if (!e) {
    // /explore/CBGB or /explore/Studio-54 (typed or shared with capitals) finds the card instead of a 404.
    const lower = slug.toLowerCase();
    if (lower !== slug && entityBySlug[lower]) throw redirect({ to: "/explore/$slug", params: { slug: lower }, statusCode: 301 });
    // A merged card ("Paper magazine" is now "Paper") keeps its old address working.
    const merged = SAME_AS[lower];
    if (merged && entityBySlug[merged]) throw redirect({ to: "/explore/$slug", params: { slug: merged }, statusCode: 301 });
    throw notFound();
  }
  // One page per guest (Lisa, 1 Nov 2026): a guest with an AFTERPARTY lives on the episode page; old links forward there.
  const ep = afterpartyOf(e);
  if (ep) throw redirect({ to: episodePath(ep), statusCode: 301 });
  // A one-episode film or TV card (noindex) forwards to its Library page, which has the same moments plus cast, team and
  // clip (search pages, 8 Dec 2026: "sweet charity" found the noindex card, and the card never linked the Library page).
  if (screenBySlug[e.slug] && isThinCard(e)) throw redirect({ to: "/library/moving-images/$slug", params: { slug: e.slug }, statusCode: 301 });
  // One page per work (Lisa, 13 Dec 2026, Behind the Velvet Ropes): the card's lines live on the Moving Images page now.
  if (screenBySlug[e.slug] && ONE_PAGE_WORKS.has(e.slug)) throw redirect({ to: "/library/moving-images/$slug", params: { slug: e.slug }, statusCode: 301 });
  // The first story line that still says something once research notes are left out ("Likewise" alone doesn't).
  const lines = [...e.refs.map((r) => r.context), ...e.events.map((ev) => ev.text)].filter((t): t is string => !!t);
  // A club page leads with its own story (Lisa, 13 Nov 2026) - CBGB's first line was a guest saying she skipped it.
  const club = CLUB_PROFILES[e.slug];
  const mem = MEMORIAM[e.slug];
  const profile = club || mem ? undefined : PERSON_PROFILES[e.slug];
  // A Library item can carry a hand-written search line (search pages, 2 Dec 2026: The Death of Downtown's was the bare row
  // note "Musto's piece after Warhol's death.").
  const story = club?.story ?? profile?.story ?? DIARY_PAGES[e.slug]?.story ?? ITEM_STORIES[e.slug]?.search ?? lines.find((t) => cleanStory(t)) ?? lines[0] ?? "";
  return {
    slug: e.slug,
    name: e.name,
    category: e.guest ? "Night Fever guest" : e.category,
    rawCategory: e.guest ? "Person" : e.category,
    episodes: [...new Set(e.refs.map((r) => r.episode).filter(Boolean))].map((id) => episodeShort(id as string)),
    story,
    link: e.link ?? "",
    thin: isThinCard(e),
    guest: e.guest ? guestFacts(e.guest.episode, e.guest.tagline) : null,
    // In memoriam and club pages (not guests) get their own head (SEO check, 16 Nov 2026): the facts it needs travel here.
    club: !e.guest && club ? { story: club.story, address: club.address, opened: club.opened, closed: club.closed, portrait: !!club.portrait, aka: club.aka ?? null, city: club.city ?? null, country: club.country ?? null, heldAt: club.heldAt ?? null } : null,
    mem: !e.guest && mem ? { born: mem.born, died: mem.died, aka: mem.aka ?? null, story: mem.story, wikidata: mem.wikidata ?? null } : null,
    portrait: !!PERSON_PORTRAITS[e.slug],
    view: cardView(e),
  };
}

let clubOrder: Map<string, { rank: number; mentions: number; episodes: number }> | undefined;
function clubRankOf(slug: string): { rank: number; of: number; mentions: number; episodes: number } | null {
  clubOrder ??= new Map(
    [...clubsMentioned]
      .sort((a, b) => b.mentions - a.mentions)
      .map((c, i) => [c.slug, { rank: i + 1, mentions: c.mentions, episodes: c.episodes }]),
  );
  const r = clubOrder.get(slug);
  return r ? { ...r, of: clubOrder.size } : null;
}

let partySlugs: Set<string> | undefined;
function partyEventSlugs(): Set<string> {
  return (partySlugs ??= new Set(PARTY_EVENTS.map((n) => entityFor(n)?.slug ?? slugify(n))));
}

/** EVENT BASELINE (Lisa, 12 Dec 2026: "Squeezebox look for all 42"): a party held at a club wears the event header - the
 *  Squeezebox header in the AFTERPARTY pink, "★ Event · <where it was held>", a link back to the club. Its ticket is its own
 *  picture (CLUB_TICKETS), else a typed pink flyer (styleguide: events = real flyer or typed pink flyer). One guest quote when the page has one. Disco 2000, Jackie 60, Squeezebox: own CLUB_HEADS. */
const OWN_TICKET_LINE: Record<string, string> = { savage: "The Hotel Chelsea sign", "blitz-club": "4 Great Queen Street" };
function eventHeadOf(e: Entity, wall: SaidBox[] | null): NonNullable<CardView["eventHead"]> {
  const held = EVENT_HELD_AT[e.slug] ?? CLUB_PROFILES[e.slug]?.heldAt ?? { text: "A party" };
  // Never a picture another club page already shows (Lisa, 12 Dec 2026, Disco 2000: "don't use pictures which are already on
  // limelight"): not the host club's photo, and not a ticket the party shares with its club (Panty Girdle = Quick's).
  const own = CLUB_TICKETS[e.slug];
  const shared = !!own && !!held.slug && (CLUB_TICKETS[held.slug]?.src === own.src || CLUB_HEADS[held.slug]?.polaroid.src === own.src);
  const ticket = own && !shared
    ? { src: own.src, alt: own.alt, w: own.w ?? 760, h: own.h ?? 646, line: OWN_TICKET_LINE[e.slug] ?? held.text, credit: `Picture: ${own.credit}.` }
    : { src: "", alt: "", w: 760, h: 646, line: held.text, credit: "" };
  const q = (wall ?? []).find((b) => b.quote);
  const h: ClubHead = {
    look: "event",
    polaroid: { src: ticket.src, alt: ticket.alt, w: ticket.w, h: ticket.h, line: ticket.line },
    pieces: [],
    intro: [],
    ...(q ? { quote: { who: q.who, episode: q.episode, code: q.code.replace(/^S(\d+)E(\d+)\w*$/, "S$1 E$2"), time: q.time, quote: q.quote!, on: q.label ? q.label.charAt(0).toLowerCase() + q.label.slice(1) : "on the show" } } : {}),
    crowdHeading: "Who went",
    credit: ticket.credit,
  };
  const eps = new Set(e.refs.map((r) => r.episode).filter(Boolean)).size;
  return { h, heldAt: held, rank: { rank: 0, of: 0, mentions: e.refs.reduce((n, r) => n + r.mentions, 0), episodes: eps } };
}
