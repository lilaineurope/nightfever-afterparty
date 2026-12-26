// Server side of the AFTERPARTY guest page redesign (frozen baseline spec v1, 1 Dec 2026). Everything that can be worked
// out from the site's own data is worked out here (references, people, work, clubs, places, Library, Jukebox, mentors,
// Top of the drop, map, Timestamp); what has to be written from the transcripts (intro, short story, guest quotes,
// Timeline rows) comes from src/data/afterparty-v2-content.ts. Behind the hidden switch in src/lib/afterparty-v2.ts.
import { PERSON_OFFICIAL } from "@/data/person-official";
import { CHARACTERS } from "@/data/characters";
import { GUEST_LOOKS } from "@/data/guest-looks";
import { musicPicture } from "@/data/music-media";
import { NO_PAGE } from "@/data/no-page";
import { dropNotes } from "@/lib/seo";
import { isBroadPlace } from "@/lib/place-kind";
import { smallPic } from "@/lib/small-pic";
import { LOCATIONS } from "@/data/locations";
import { entityFor, guestOfEpisode } from "@/data/entities";
import { refsOf } from "@/data/episode-refs";
import { episodeById, episodeCode, afterpartyNumber, stageName } from "@/data/episodes";
import { afterpartyForSlug } from "@/data/afterparty-of";
import { GUEST_LINES } from "@/data/guest-lines";
import { episodeQuotes } from "@/data/quotes";
import { PERSON_PORTRAITS } from "@/data/person-portraits";
import { CLUB_TICKETS } from "@/data/club-tickets";
import { coverFor } from "@/data/library-covers";
import { LIBRARY_CARDS } from "@/data/still-to-make";
import { sleeveFor } from "@/data/song-sleeves";
import { COME_BACK } from "@/data/interview-next";
import { SPOTIFY_SONGS, YOUTUBE_VIDEOS, episodeSpotifyUrl } from "@/data/episode-spotify";
import { AP2_CONTENT, type Ap2TimeIn } from "@/data/afterparty-v2-content";
import TIMELINE_DRAFT from "@/data/afterparty-v2-timeline.json";
import TIMELINE_DRAFT_S6 from "@/data/afterparty-v2-timeline-s6.json";
import { episodeView } from "@/lib/episode-view.server";
import { guestLibraryData } from "@/lib/guest-library.server";
import { episodeMapOf } from "@/lib/map-view.server";
import { libraryOf, worksOf, type WorkKind } from "@/lib/works";
import { polaroidThumb } from "@/lib/polaroids";
import { formatDate, toSeconds } from "@/lib/time";
import type { Ref } from "@/lib/guest-about";
import type {
  Ap2Line,
  Ap2Person,
  Ap2Quote,
  Ap2Ref,
  Ap2Tile,
  Ap2TimeRow,
  Ap2View,
  Ap2Work,
} from "@/lib/afterparty-v2";
import { PLACE_PICTURES } from "@/data/place-pictures";
import { EVENT_COVERS } from "@/data/event-covers";
import { CLUB_NIGHT_PICTURES } from "@/data/club-night-pictures";

/** Nights out are nights: parties, shows, openings, contests, balls - with a page of their own (Lisa 5 Dec 2026: the
 *  Killing of Angel Melendez "doesn't show up as a night out", "no page, no night out"). Deaths, crimes, trials, wars,
 *  laws, protests, movements and the like stay in the Timestamp tab. */
const NOT_A_NIGHT =
  /\b(killing|murders?|death|died|disappearance|assassination|funeral|memorial|attacks?|accident|crash|war|pandemic|crisis|trial|grand jury|bust|crackdown|strike|riots?|act|law|legislation|section 28|movement|depression|sobriety|scare|protests?|bashing|chase|seminars?|eclipse|invasion|craze|sighting|story|commercial|posters?|strike)\b/i;
const isNightOut = (name: string) => !!slugOf(name) && !NOT_A_NIGHT.test(name);

/** The picture behind a place or night out (Lisa 5 Dec 2026): its own, else an event's drawn cover, else its club's picture. */
const placePic = (slug: string | undefined) => {
  if (!slug) return undefined;
  const p = PLACE_PICTURES[slug];
  if (p) return { src: smallPic(p.src), pos: p.pos, credit: p.credit, logo: p.logo };
  const e = EVENT_COVERS[slug];
  if (e) return { src: e.src, credit: "Drawn for the AFTERPARTY" };
  const c = CLUB_NIGHT_PICTURES[slug];
  return c ? { src: c.src, credit: c.credit } : undefined;
};

const HOSTS = new Set(["James St. James", "Fenton Bailey", "Randy Barbato"]);
const CUTOUTS = import.meta.glob("../assets/jukebox-cutouts/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const VIDEOS = import.meta.glob("../data/episode-videos/*.json", { import: "default" }) as Record<
  string,
  () => Promise<unknown>
>;

const PRONOUNS = {
  her: { they: "she", their: "her", them: "her" },
  his: { they: "he", their: "his", them: "him" },
  their: { they: "they", their: "their", them: "them" },
} as const;

/** A book that is not out yet ("(unpublished)", "(in the works)"): it shows only in "To be published". */
const UNMADE = /\((unpublished|in the works)\)$/i;

/** The work stamp's type (Lisa 30 Nov: Night Fever and The WOW Report are PODCAST). */
const TYPE: Record<WorkKind, string> = {
  Book: "BOOK",
  Diary: "DIARY",
  Magazine: "MAGAZINE",
  Paper: "PAPER",
  Column: "COLUMN",
  Film: "FILM",
  TV: "SHOW",
  Podcast: "PODCAST",
  Music: "MUSIC",
  Club: "CLUB",
  Event: "EVENT",
  Place: "PLACE",
  Play: "PLAY",
  Photo: "PHOTOGRAPHY",
  Art: "PAINTING",
  Fashion: "FASHION",
};
const PODCASTS = /^(night fever|the wow report)$/i;

/** Timestamp tab category chips (spec section 5). */
const CHIP: Record<string, string> = {
  Person: "People",
  Club: "Clubs",
  Location: "Places",
  Book: "Books & magazines",
  Publication: "Books & magazines",
  Film: "Film & TV",
  TV: "Film & TV",
  Music: "Music",
  Event: "Events",
  Organisation: "Organisations",
  Mood: "Fashion",
};

/** Never a polaroid on these pages (standing rules: no polaroid for Freeze Riggs; Trump and Giuliani stay out of the Hall of Fame too).
 *  Angel Melendez shows his polaroid again (Lisa, 12 Dec 2026: "show Angel polaroid on pages"). */
const NO_GANG = new Set([
  "Robert 'Freeze' Riggs",
  "Donald Trump",
  "Rudy Giuliani",
]);

/** Colour names in an on-camera Mood row that are the room, not what the guest wears (spec: only what they WEAR). */
const NOT_WORN =
  /\b(wall|walls|wallpaper|room|shelf|shelves|shelving|book|books|bookshelf|spines?|panel|panelling|curtains?|mic|microphone|sofa|poster|chair|lamp|window|cabinet|orchids?|wood|steel|screen-print|print black|skin|hair|daybed|studio|gear)\b/i;

const short = (s: string, n = 120) => {
  const t = dropNotes(s).replace(/\s+/g, " ").trim();
  if (t.length <= n) return t;
  const cut = t.slice(0, n);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};
/** "00:14:05" -> "14:05", "01:02:49" -> "1:02:49" (the mock-ups' time codes). */
const LOC_AREA = new Map(LOCATIONS.map((l) => [l.name, l.area]));
const placeArea = (n: string) => LOC_AREA.get(n);

export const shortTime = (t: string) => (t.startsWith("00:") ? t.slice(3) : t.replace(/^0/, ""));

const slugOf = (name: string) => entityFor(name)?.slug;
/** A person's polaroid: their AFTERPARTY polaroid, else their person-page polaroid. */
function faceOf(slug: string | undefined): string | undefined {
  if (!slug) return undefined;
  const ep = afterpartyForSlug(slug);
  if (ep) return polaroidThumb(ep, 240);
  return smallPic(PERSON_PORTRAITS[slug]?.polaroid);
}
// 240px copies of the person photos (scripts/people-photo-thumbs.py) for the polaroid rows - the 1024px photos stay the masters.
const PEOPLE_PHOTOS = import.meta.glob("../assets/people/*-photo.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const PEOPLE_THUMBS = import.meta.glob("../assets/people-thumbs/*-240.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
/** The square photo only (no printed frame), for the polaroid rows that write the name + line in their own frame. */
function picOf(slug: string | undefined): string | undefined {
  if (!slug) return undefined;
  const ep = afterpartyForSlug(slug);
  if (ep) return polaroidThumb(ep, 240);
  const photo = PERSON_PORTRAITS[slug]?.photo;
  if (!photo) return undefined;
  const key = Object.keys(PEOPLE_PHOTOS).find((k) => PEOPLE_PHOTOS[k] === photo);
  const name = key
    ?.split("/")
    .pop()
    ?.replace(/\.webp$/, "");
  return (name && PEOPLE_THUMBS[`../assets/people-thumbs/${name}-240.webp`]) || photo;
}

const yearOf = (s: string): number | undefined => {
  const m = s.match(/\b(1[89]\d\d|20[0-3]\d)s?\b/);
  if (!m) return undefined;
  const y = Number(m[1]);
  return /late/i.test(s) ? y + 7 : /mid/i.test(s) ? y + 5 : /early/i.test(s) ? y + 2 : y;
};
const eraOf = (y: number) =>
  y < 1970
    ? "Before 1970"
    : y >= 2000
      ? y >= 2010
        ? "Since 2010"
        : "2000s"
      : `${Math.floor(y / 10) * 10}s`;

const cache = new Map<string, Ap2View>();

export async function afterpartyV2(id: string): Promise<Ap2View | null> {
  const hit = cache.get(id);
  if (hit) return hit;
  const content = AP2_CONTENT[id];
  const view = episodeView(id);
  const guest = guestOfEpisode(id);
  if (!content || !view || !guest) return null;
  const ep = episodeById(id);
  const name = stageName(ep.guest).replace(/["“”]/g, "");
  const first = content.first ?? name.split(/\s+/)[0]!;
  const about = view.about;
  const raw = refsOf(id) as Ref[];
  const timed = raw.filter((r) => r.time && r.time !== "On camera");
  const isGuest = (n: string) =>
    slugOf(n) === guest.slug || n === ep.guest || !!content.me?.includes(n);

  // Header
  const number = afterpartyNumber(id);
  const badge =
    guest.slug === "james-st-james"
      ? "THE HOST TAKES THE GUEST CHAIR"
      : view.tree
        ? `HALL OF FAME TOP 10 · #${view.tree.rank}`
        : view.connector
          ? "GREAT CONNECTOR · HALL OF FAME TOP 100"
          : undefined;
  // Baseline v3 (Lisa 4 Dec 2026): the guest's ranking goes into the pink label on top.
  const rank =
    about?.dropRanking && !about.isHost
      ? `#${about.dropRanking.rank} of ${about.dropRanking.of}`
      : undefined;
  const drop =
    about && about.dropMentions > 0
      ? about.isHost
        ? `Top of the drop · ${about.dropMentions} mentions · in ${about.byEpisode.length} AFTERPARTIES · the host, not ranked`
        : `Top of the drop · ${about.dropMentions} mentions · in ${about.byEpisode.length} AFTERPARTIES${about.dropRanking ? ` · #${about.dropRanking.rank} of ${about.dropRanking.of} guests` : ""}`
      : undefined;
  const q = episodeQuotes[id];
  const look = raw.find(
    (r) =>
      r.category === "Mood" &&
      r.time === "On camera" &&
      /on-camera look/i.test(r.name) &&
      (!/^(James|Fenton|Randy)'s/.test(r.name) ||
        (guest.slug === "james-st-james" && /^James's/.test(r.name))),
  );
  const colours = (look?.colours ?? [])
    .map((c) => {
      const m = c.match(/^(.*)\s+(#[0-9A-Fa-f]{6})$/);
      return m ? { name: m[1]!, hex: m[2]! } : undefined;
    })
    .filter((c): c is { name: string; hex: string } => !!c)
    .filter((c) => (content.wear ? content.wear.includes(c.name) : !NOT_WORN.test(c.name)));

  // What the Night Fever guests say: written from the transcripts (content), polaroid + links filled in here.
  const HOST_FULL: Record<string, string> = { Fenton: "Fenton Bailey", Randy: "Randy Barbato", James: "James St. James" };
  const hostFace = (who: string) => {
    const n = HOST_FULL[who.trim()] ?? who.trim();
    return smallPic(PERSON_PORTRAITS[slugOf(n) ?? ""]?.polaroid) ?? (n === "James St. James" ? polaroidThumb("s06e01", 240) : undefined);
  };
  const quoteOf = (x: (typeof content.guestQuotes)[number], host = false): Ap2Quote => {
    // The speaker is that episode's guest: their own page when the name alone doesn't find it ("Jenny Talia", "Kenneth Hash").
    // Hosts link to their own page too (baseline v3, 4 Dec 2026: every name and every polaroid opens its page).
    const slug = host
      ? slugOf(x.who)
      : (slugOf(x.who) ?? (x.episode ? guestOfEpisode(x.episode)?.slug : undefined));
    const own = host ? undefined : afterpartyForSlug(slug ?? "");
    return {
      who: x.who,
      slug,
      // "Fenton Bailey or Randy Barbato" (merged transcript label): both hosts' polaroids, never initials (Lisa 6 Dec 2026).
      face: host
        ? (hostFace(x.who.split(/\s+or\s+/)[0] ?? x.who) ?? hostFace(x.who))
        : own
          ? polaroidThumb(own, 240)
          : faceOf(slug),
      face2: host && / or /.test(x.who) ? hostFace(x.who.split(/\s+or\s+/)[1] ?? "") : undefined,
      episode: x.episode ?? id,
      code: episodeCode(x.episode ?? id).replace(" ", " "),
      time: x.time,
      quote: x.quote,
      on: x.on,
      host,
    };
  };
  // Baseline (Lisa 4 Dec 2026): at most 9 quotes, from as many different people as possible - one each first, then a
  // second each, and a third or more only when that is what it takes to fill 9.
  const QUOTES_MAX = 9;
  const pickQuotes = <Q extends { who: string }>(qs: Q[], max: number): Q[] => {
    const out: Q[] = [];
    for (let round = 1; out.length < max && out.length < qs.length; round++) {
      const seen = new Map<string, number>();
      for (const q of qs) {
        const n = (seen.get(q.who) ?? 0) + 1;
        seen.set(q.who, n);
        if (n === round && out.length < max) out.push(q);
      }
      if (round > qs.length) break;
    }
    // keep the hand-made order
    return qs.filter((q) => out.includes(q));
  };
  const guestQuotes = pickQuotes(
    content.guestQuotes,
    Math.min(QUOTES_MAX, content.quotesMax ?? QUOTES_MAX),
  ).map((x) => quoteOf(x));
  // Host lines only fill up to 6, and never more than 2 from the same person (Lisa 4 Dec 2026, Ernie Glam:
  // "it's 3 times James"): better a shorter box than the same voice three times.
  const hostSeen = new Map<string, number>();
  const hostQuotes =
    guestQuotes.length < 6
      ? (content.hostQuotes ?? [])
          .filter((x) => {
            const n = (hostSeen.get(x.who) ?? 0) + 1;
            hostSeen.set(x.who, n);
            return n <= 2;
          })
          .slice(0, 6 - guestQuotes.length)
          // A host line may come from another episode (Fenton on Man Parrish in S3 E3); it then keeps its own code.
          .map((x) => quoteOf({ ...x, episode: x.episode ?? id }, true))
      : [];
  const dropRows = (about?.byEpisode ?? [])
    .map((b) => {
      const e = episodeById(b.id);
      return {
        episode: b.id,
        code: episodeCode(b.id),
        guest: stageName(e.guest),
        slug: b.host,
        face: NO_GANG.has(stageName(e.guest)) ? undefined : faceOf(b.host),
        mentions: b.mentions,
        count: b.count,
        // What they said, for the click-and-expand under their polaroid (Lisa, 4 Dec 2026).
        // Every moment, never cut (click and expand lists them all, baseline 5 Dec 2026).
        said: b.moments.map((m) => ({ time: m.time, text: dropNotes(m.context) })),
      };
    })
    .sort((a, b) => b.mentions - a.mentions || b.count - a.count);

  // Under the wing of / Took under their wing, with the Mentor score
  const lineOf = (who: string, line: string, time: string): Ap2Line => {
    const n = who.replace(/ \(as heard\)$/, "");
    return { name: n, slug: slugOf(n), line, time };
  };
  const m = about?.mentor;
  const under = (m?.mentors ?? []).map((l) => lineOf(l.mentor, l.line, l.time));
  const took = (m?.mentees ?? []).map((l) => lineOf(l.mentee, l.line, l.time));
  const mentorScore =
    m && m.rank > 0
      ? { score: m.score, helped: m.people, voices: m.voices, rank: m.rank, of: m.of }
      : undefined;

  // The people the guest talks about (most mentioned first); the hosts are left out.
  const people = timed
    .filter((r) => r.category === "Person" && !isGuest(r.name) && !HOSTS.has(r.name))
    .sort((a, b) => b.mentions - a.mentions || toSeconds(a.time) - toSeconds(b.time));
  const asPerson = (r: Ref): Ap2Person => {
    const slug = r.link ? slugOf(r.name) : slugOf(r.name);
    return {
      name: r.name,
      slug: slug && NO_PAGE.has(slug) ? undefined : slug,
      face: NO_GANG.has(r.name) ? undefined : faceOf(slug),
      mentions: r.mentions,
      line: short(r.context, 110),
      time: r.time,
      said: dropNotes(r.context),
      guestEp: slug ? afterpartyForSlug(slug) : undefined,
    };
  };
  // Baseline (Lisa 2 Dec): "The people <First> talks about" and "people <First> names" are ONE box, nobody twice:
  // the polaroid rows, then cards for the next 10, then the rest as names.
  // Lisa 4 Dec 2026: "cross check all the polaroids we created with the episode pages" - EVERY person who has a
  // polaroid shows it here (most mentioned first, 6 to a row), so nobody with a polaroid ends up as initials or a name.
  const withFace = people.map(asPerson).filter((p) => p.face);
  const gang = withFace.map((p) => ({ ...p, pic: picOf(p.slug) ?? p.face }));
  const gangNames = new Set(gang.map((p) => p.name));
  const rest = people.filter((r) => !gangNames.has(r.name));
  const top = rest.slice(0, 10).map(asPerson);
  const andPeople = rest.slice(10, 30).map((r) => ({ name: r.name, slug: slugOf(r.name) }));
  // Baseline (Lisa 4 Dec 2026): everyone as a polaroid box, most mentioned first (2 rows, then "more").
  const peopleAll = people
    .map(asPerson)
    .map((p) => ({ ...p, pic: p.face ? (picOf(p.slug) ?? p.face) : undefined }));

  // <First>'s work: one row of stamps, the real Library cover behind each.
  const refOf = (n: string, slug?: string) =>
    timed.find((r) => r.name === n || (slug && slugOf(r.name) === slug));
  const refTime = (n: string, slug?: string) => refOf(n, slug)?.time;
  const work: Ap2Work[] = worksOf(guest.slug, (n) => coverFor(n)?.src ?? sleeveFor(n)?.src)
    .filter((w) => !w.offShow || content.work?.includes(w.name))
    .filter((w) => !content.workOut?.includes(w.name))
    // Books still being written live only in "To be published" (baseline, Lisa 30 Nov; Nick's Duck Rock book was in both, 6 Dec 2026).
    // coverName keeps the "(unpublished)" that works.ts drops from the shown name (James's Super Freak was in both, 12 Dec 2026).
    .filter((w) => !UNMADE.test(w.coverName ?? w.name) && !w.roles.some((r) => /^(making|writing) it$/i.test(r)))
    // No cap: full rows show, the rest opens with "more" (baseline, Lisa 4 Dec 2026).
    .map((w) => ({
      name: w.name.replace(/\s*\((column|film|TV series|book|album)\)$/i, ""),
      slug: w.slug,
      type: PODCASTS.test(w.name) ? "PODCAST" : TYPE[w.kind],
      year: w.year,
      cover: w.cover,
      time: refTime(w.name, w.slug),
      said:
        (refOf(w.name, w.slug)?.context && dropNotes(refOf(w.name, w.slug)!.context)) ||
        (w.url ? `${w.roles.join(" · ")}${w.year ? `, ${w.year}` : ""}` : undefined),
      url: w.url,
    }));
  const workNames = new Set(worksOf(guest.slug).map((w) => w.name));

  // Clubs (tickets) and Places and nights out
  const clubRefs = timed
    .filter((r) => r.category === "Club")
    .sort((a, b) => b.mentions - a.mentions || toSeconds(a.time) - toSeconds(b.time));
  // EVERY club of the episode is a ticket (baseline, Lisa 6 Dec 2026: "always show all clubs, when list has to adjust
  // to list on the other side, just apply a 'more' button with a click and expand principle"). clubsFit tickets line up
  // with Places and nights out (Lisa 4 Dec 2026: 10, or a page's own count + 4); the rest open in place with "more".
  const clubsFit = (content.clubsShown ?? 6) + 4;
  const clubs = clubRefs.map((r) => {
    const slug = slugOf(r.name);
    const t = slug ? CLUB_TICKETS[slug] : undefined;
    return {
      name: r.name,
      slug,
      line:
        content.clubLines?.[r.name] ??
        (r.mentions > 1 ? `${r.mentions} mentions` : short(r.context, 40)),
      bg: t?.src,
      pos: t?.pos,
      time: r.time,
    };
  });
  // Places and nights out (baseline v3, Lisa 4 Dec 2026, option B): real spots ranked by mentions as street signs;
  // cities, countries, states and neighbourhoods are not ranked but listed on one "Also in <their> episode" line.
  const placeRefs = timed
    .filter((r) => r.category === "Location")
    .sort((a, b) => b.mentions - a.mentions || toSeconds(a.time) - toSeconds(b.time));
  const spotRefs = placeRefs.filter((r) => !isBroadPlace(r.name));
  // Every spot is sent; 6 show and the rest open in place with "more" (baseline, Lisa 6 Dec 2026).
  const places = spotRefs.map((r) => ({
    name: r.name,
    slug: slugOf(r.name),
    line: short(r.context, 70),
    time: r.time,
    mentions: r.mentions,
    area: placeArea(r.name),
    pic: placePic(slugOf(r.name)),
  }));
  const placesAlso = placeRefs
    .filter((r) => isBroadPlace(r.name))
    .map((r) => ({ name: r.name, slug: slugOf(r.name) }));
  const events = timed
    .filter((r) => r.category === "Event" && isNightOut(r.name))
    .sort((a, b) => b.mentions - a.mentions || toSeconds(a.time) - toSeconds(b.time))
    // Every night out is sent; 4 show and the rest open in place with "more" (baseline, Lisa 6 Dec 2026).
    .map((r) => ({
      name: r.name,
      slug: slugOf(r.name),
      line: short(r.context, 70),
      time: r.time,
      mentions: r.mentions,
      pic: placePic(slugOf(r.name)),
    }));

  // <First>'s Library: "<first> inside" (theirs, minus the work stamps), then the References in episode order.
  const gl = guestLibraryData(guest.slug);
  const hrefOf = (l: { to: string; slug: string }) => l.to.replace("$slug", l.slug);
  const timeOfTile = (n: string) => refTime(n, slugOf(n));
  const seen = new Set<string>();
  const inside: Ap2Tile[] = [];
  const library: Ap2Tile[] = [];
  for (const c of gl?.categories ?? []) {
    for (const t of c.own) {
      if (seen.has(t.key) || workNames.has(t.name)) continue;
      seen.add(t.key);
      seen.add(`name:${t.name}`);
      inside.push({
        key: t.key,
        name: t.name,
        to: hrefOf(t.link),
        slug: t.link.slug,
        design: t.design,
        why: t.why,
      });
    }
  }
  for (const c of gl?.categories ?? []) {
    for (const t of c.dropped) {
      if (seen.has(t.key) || seen.has(`name:${t.name}`) || workNames.has(t.name)) continue;
      seen.add(t.key);
      seen.add(`name:${t.name}`);
      library.push({
        key: t.key,
        name: t.name,
        to: hrefOf(t.link),
        slug: t.link.slug,
        design: t.design,
        time: timeOfTile(t.name),
      });
    }
  }
  library.sort((a, b) => (a.time ? toSeconds(a.time) : 1e9) - (b.time ? toSeconds(b.time) : 1e9));
  // A club already has its ticket under Clubs, so its "From the club" piece is not shown again in the Library
  // (baseline, Lisa 5 Dec 2026, 00:10: "the clubs are already mentioned in clubs, they don't need to show up in libraries again").
  const clubKeys = new Set(
    clubRefs.flatMap((r) => [slugOf(r.name), r.name.toLowerCase().replace(/^the\s+/, "")]),
  );
  const isClubPiece = (t: Ap2Tile) =>
    t.design.look === "art" &&
    t.design.tag === "From the club" &&
    (clubKeys.has(t.slug) || clubKeys.has(t.name.toLowerCase().replace(/^the\s+/, "")));
  for (let i = library.length - 1; i >= 0; i--) if (isClubPiece(library[i]!)) library.splice(i, 1);

  // The AFTERPARTY Jukebox: track 1 = the episode, then the clips in episode order.
  const load = VIDEOS[`../data/episode-videos/${id}.json`];
  const vids = ((load ? await load() : []) ?? []) as {
    id: string;
    name: string;
    cat: string;
    time: string;
    title: string;
    of?: string;
  }[];
  const clips = vids
    .filter((v) => v.cat !== "Night Fever")
    .sort((a, b) => toSeconds(a.time) - toSeconds(b.time))
    .map((v) => ({ time: v.time, name: v.name, title: short(v.title, 48) }));
  const episodeVideo = vids.find((v) => v.cat === "Night Fever" && v.of === id)?.id;

  // Who to interview next / To be published (only when the episode suggests some)
  const lib = libraryOf(guest.slug);
  const back = new Set(COME_BACK.map((t) => t.name));
  const tips = lib.tips.map((t) => ({
    name: t.name,
    slug: slugOf(t.name),
    tag: back.has(t.name) ? "COME BACK" : "NEW FACE",
    part: back.has(t.name) && isGuest(t.name) ? "PART TWO" : undefined,
    why: t.why,
    time: t.time,
  }));
  const ideas = lib.ideas.map((i) => ({
    kind: i.kind === "Film" ? "FILM" : "BOOK",
    title: i.title,
    status:
      i.made === "in the works"
        ? "IN THE WORKS"
        : i.made === "made"
          ? "MADE"
          : i.made === "partly"
            ? "PARTLY MADE"
            : i.made === "lost"
              ? "LOST"
              : "NOT YET",
    text: i.why,
    time: i.time ?? "",
    note: i.status,
    // Made and on the Library shelf (Lisa 12 Dec 2026, Man Parrish: "link to his actual book"): the card shows the real
    // book - its title, its real cover with the mailing label - and links to its Library page.
    ...(i.made === "made" && i.library && LIBRARY_CARDS[i.library]
      ? {
          slug: LIBRARY_CARDS[i.library],
          madeAs: (i.madeAs ?? i.library).replace(/\s*\([^)]*\)$/, ""),
          cover: coverFor(i.library)?.src,
        }
      : {}),
  }));

  // Timeline: rows written from the transcripts (content) + what our own data knows (the A–Z card and the Timeline page).
  const rows: Ap2TimeRow[] = [];
  const faceForEp = (e: string) => polaroidThumb(e, 240);
  // Drafted rows (reference lines with a year, who says it from the transcript speaker; other guests' dated moments),
  // the rows written by hand, and the short story's dated moments.
  const drafted =
    (TIMELINE_DRAFT as Record<string, Ap2TimeIn[]>)[id] ??
    (TIMELINE_DRAFT_S6 as Record<string, Ap2TimeIn[]>)[id] ??
    [];
  const fromStory: Ap2TimeIn[] = content.story
    .filter((m) => yearOf(m.when))
    // A dated fact from an outside source is not the guest's own word: it gets the "With a date we know" chip.
    .map((m) => ({
      when: m.when,
      who: m.source ? ("d" as const) : ("g" as const),
      time: m.time ?? "",
      text: m.text,
      source: m.source,
    }));
  for (const r of [...fromStory, ...(content.timeline ?? []), ...drafted]) {
    const y = r.sort ?? yearOf(r.when) ?? 9999;
    rows.push({
      era: eraOf(y),
      sort: y,
      when: r.when,
      who: r.who,
      speaker: r.speaker,
      face: r.who === "o" && r.episode ? faceForEp(r.episode) : undefined,
      episode: r.episode ?? id,
      code: r.episode && r.episode !== id ? episodeCode(r.episode) : undefined,
      time: r.time,
      text: r.text,
      quote: r.quote,
      source: r.source,
    });
  }
  // A year that already has a fact with an outside source (SEO fix 1) doesn't repeat our own line for it.
  const sourcedYears = new Set(
    content.story.filter((m) => m.source).map((m) => yearOf(m.when) ?? 0),
  );
  for (const r of about?.rows ?? []) {
    const y = yearOf(r.when);
    if (!y || sourcedYears.has(y)) continue;
    rows.push({
      era: eraOf(y),
      sort: y + 0.5,
      when: r.when,
      who: "d",
      text: r.title ? `${r.title}: ${r.text}` : r.text,
      source: r.event ? "our Timeline" : `our ${first} page`,
    });
  }
  rows.sort(
    (a, b) =>
      a.sort - b.sort || (a.time ? toSeconds(a.time) : 0) - (b.time ? toSeconds(b.time) : 0),
  );

  // Timestamp tab: every reference, with its category chip.
  const refs: Ap2Ref[] = view.refs
    .filter((r) => r.time && r.time !== "On camera")
    .map((r) => ({
      time: r.time,
      category: r.category,
      chip:
        r.guestSlug && !isGuest(r.name) ? "Night Fever guests" : (CHIP[r.category] ?? r.category),
      name: r.name,
      slug: r.link ? slugOf(r.name) : undefined,
      context: r.context,
      heard: r.heard && r.heard !== r.name && r.heard !== "—" ? r.heard : undefined,
      mentions: r.mentions,
      everywhere: r.everywhere,
    }));

  const out: Ap2View = {
    id,
    first,
    name,
    pronoun: PRONOUNS[content.pronoun],
    code: `S${ep.season} · E${ep.episode}${ep.part ?? ""}`,
    number,
    line: GUEST_LINES[id] ?? "",
    polaroid: polaroidThumb(id, 512),
    references: raw.length,
    mentions: raw.reduce((n, r) => n + r.mentions, 0),
    badge,
    rank,
    released: formatDate(ep.released),
    runtime: ep.runtime,
    since: formatDate(ep.afterpartyLive),
    drop,
    intro: content.intro,
    quote: q ? { quote: q.quote, time: q.time, on: content.quoteOn, who: q.who } : undefined,
    colours,
    guestQuotes,
    hostQuotes,
    dropRows,
    andNames: [],
    // A story line that starts with a name links it (baseline, Lisa 5 Dec 2026: every name a link).
    story: content.story.map((st) => ({ ...st, slug: slugOf(st.when) })),
    under,
    took,
    mentorScore,
    gang,
    peopleAll,
    top,
    peopleTotal: people.length,
    andPeople,
    work,
    clubs,
    clubsFit,
    places,
    placesFit: 6,
    eventsFit: 4,
    placesAlso,
    events,
    inside,
    library,
    // "<first>'s looks" for a guest who is also a designer (Lisa, 25 Dec 2026): real photos only; a look whose picture
    // file is missing keeps its typed card.
    looks: (GUEST_LOOKS[guest.slug]?.looks ?? []).map((l) => {
      if (!l.picture) return l;
      const src = musicPicture(l.picture.file);
      if (!src) {
        const { picture: _gone, ...rest } = l;
        return rest;
      }
      return { ...l, picture: { ...l.picture, src } };
    }),
    hasLibraryPage: !!gl,
    slug: guest.slug,
    official: PERSON_OFFICIAL[guest.slug] ?? null,
    characters: CHARACTERS.filter((c) => entityFor(c.by)?.slug === guest.slug).flatMap((c) => {
      const ch = entityFor(c.name);
      return ch && ch.slug !== guest.slug ? [{ name: ch.name, slug: ch.slug, line: c.note }] : [];
    }),
    cutout: CUTOUTS[`../assets/jukebox-cutouts/${guest.slug}.webp`],
    clips,
    episodeVideo,
    watchUrl: ep.watchUrl,
    youtube: YOUTUBE_VIDEOS[id]
      ? { url: ep.youtubePlaylistUrl, count: YOUTUBE_VIDEOS[id]! }
      : undefined,
    spotify:
      SPOTIFY_SONGS[id] && episodeSpotifyUrl(id)
        ? { url: episodeSpotifyUrl(id)!, count: SPOTIFY_SONGS[id]! }
        : undefined,
    tips,
    ideas,
    map: episodeMapOf(id),
    timeline: rows,
    refs,
  };
  cache.set(id, out);
  return out;
}
