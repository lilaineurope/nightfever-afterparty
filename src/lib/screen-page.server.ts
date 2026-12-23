// Moving Images pages (Lisa, 24 Nov 2026: "do it like we did it with the artwork list and pages - and instead the poster it
// would be the jukebox video bigger. info box who was involved, find as many cast and team and support information as
// possible"). Worked out on the server (src/lib/screen-page.functions.ts), drawn by
// src/routes/library_.moving-images.$slug.tsx.
// Who was involved comes from the work's own credits as Wikidata keeps them (CC0, src/data/screen-credits.json made by
// scripts/screen-credits.py), the people on the site and what they did (made-by.ts) and "The story" (item-stories) - no
// guesses. Quotes, moments and videos come from our own AFTERPARTY data, as on the Cover art pages.
import { neighbours } from "@/lib/neighbours";
import CREDITS from "@/data/screen-credits.json";
import PROVIDERS from "@/data/screen-providers.json";
import { FULL_WATCH, type FullWatch } from "@/data/screen-full";
import { ON_WOW } from "@/data/on-wow";
import { namedOn } from "@/lib/name-links";
import { artByPage } from "@/data/cover-art";
import { SCREEN_SHELVES, screenBySlug } from "@/data/moving-images";
import { afterpartyOf, entityBySlug, entityFor, linkCard, type Entity } from "@/data/entities";
import { episodeById, episodes, stageName } from "@/data/episodes";
import { episodeShort } from "@/data/entities";
import { ITEM_QUOTES } from "@/data/item-quotes";
import { ITEM_STORIES } from "@/data/item-stories";
import { coverFor } from "@/data/library-covers";
import { MADE_BY } from "@/data/made-by";
import { cardPath } from "@/lib/card-link";
import { NO_PAGE } from "@/data/no-page";
import { polaroidThumb } from "@/lib/polaroids";
import { PERSON_PORTRAITS } from "@/data/person-portraits";
import { smallPic } from "@/lib/small-pic";
import { videosFor } from "@/lib/art-page.server";
import { allTapes, tapeBySlug, type Tape } from "@/lib/tapes.server";
import { entities } from "@/data/entities";
import type { Trailer } from "@/lib/library-item";

type RawPerson = { name: string; as?: string };
type RawWork = {
  qid: string;
  facts: Record<string, string | string[]>;
  team: { role: string; people: RawPerson[] }[];
  support: { role: string; names: string[] }[];
  awards: { name: string; year?: string; for?: string }[];
  nominations: number;
  imdb?: string;
};
const WORKS = CREDITS as unknown as Record<string, RawWork>;

export type Person = {
  name: string;
  href?: string | undefined;
  /** Their AFTERPARTY polaroid, when they are a guest or host, else their own polaroid from their A–Z page (Lisa, 17 Dec
   *  2026, Basquiat (1996): "add polaroids of people to the who was involved box"). */
  polaroid?: string | undefined;
  /** The polaroid is a whole polaroid card (person-portraits): drawn showing only its photo. */
  framed?: boolean | undefined;
  /** The part they played. */
  as?: string | undefined;
  /** The part is a real person with a page on the site (David Bowie as Andy Warhol): their page (Lisa, 17 Dec 2026,
   *  Basquiat (1996): "check people mentioned in the movie"). Exact names only, never a guess. */
  asHref?: string | undefined;
  /** That real person's polaroid, drawn small beside the part. */
  asFace?: { polaroid: string; framed?: boolean | undefined } | undefined;
  /** On the site (has an A–Z card). */
  ours?: boolean | undefined;
  /** Their own AFTERPARTY (episode id), when they are a guest. */
  episode?: string | undefined;
  /** How it came up in their own AFTERPARTY: shown under their name in Who was involved, not in a section of its own
   *  (Lisa, 12 Dec 2026, The Grind: "merge this with who was involved"). */
  said?: Said[] | undefined;
};
/** One moment a work came up on the show. */
export type Said = { episodeId: string; short: string; time: string; context: string };
export type ScreenPageView = {
  slug: string;
  name: string;
  href: string;
  /** "Film", "Documentary", "TV show", "Music video". */
  kind: string;
  shelf: string;
  group: string;
  /** Where the group lives when it is not a Library shelf (a maker's tapes sit on their A–Z page). */
  groupHref?: string | undefined;
  /** "Directed by Susan Seidelman · 1982". */
  line: string;
  intro?: string | undefined;
  poster: { src: string; credit: string } | null;
  videos: Trailer[];
  facts: { label: string; value: string }[];
  team: { role: string; people: Person[] }[];
  cast: Person[];
  /** How many of the cast have a page on the site (they come first). */
  leads: number;
  support: { role: string; people: Person[] }[];
  awards: { name: string; year?: string | undefined; for?: string | undefined }[];
  nominations: number;
  quotes: { episodeId: string; short: string; who: string; time: string; quote: string; polaroid?: string | undefined }[];
  moments: { episodeId: string; short: string; guest: string; time: string; context: string; polaroid?: string | undefined }[];
  more: { slug: string; name: string; src?: string | undefined }[];
  sources: string[];
  /** The whole film, episode or video, when its owner put it up or it is public domain (src/data/screen-full.ts). */
  full: FullWatch | null;
  /** Streams on WOW Presents Plus now (src/data/on-wow.ts, Lisa 13 Dec 2026). */
  wow: string | null;
  /** One page per work (Lisa 13 Dec 2026 for Behind the Velvet Ropes, every film and show 20 Dec 2026: "one item ...
   *  should only have one page"): the lines on the show that name it, from the A–Z card, and its title card or poster from
   *  the Cover art page. */
  alsoNamed: { name: string; href: string; episodeId: string; short: string; time: string; context: string }[];
  titleCard: { src: string; credit: string } | null;
  /** Its moments on the scene timeline, which its A–Z card showed (20 Dec 2026). */
  scene: { id: string; when: string; place: string; title: string; text: string; people: { name: string; href: string }[] }[];
  /** Where to watch it, country by country (TMDB, data from JustWatch: src/data/screen-providers.json). */
  watch: Watch | null;
};
export type WatchRow = { link: string; stream?: string[]; free?: string[]; ads?: string[]; rent?: string[]; buy?: string[] };
export type Watch = { tmdb: string; countries: Record<string, WatchRow> };

const KIND: Record<string, string> = {
  movies: "Film",
  documentaries: "Documentary",
  "tv-shows": "TV show",
  "music-videos": "Music video",
};

function asEntity(as: string | undefined): Entity | undefined {
  // Full names only: a one-word part ("Gabriel" in Emily in Paris, "Magenta") is someone else with the same first name.
  const e = as && /\s/.test(as.trim()) ? entityFor(as) : undefined;
  return e && e.category === "Person" ? e : undefined;
}
function faceOfPerson(e: Entity | undefined): Person["asFace"] {
  if (!e) return undefined;
  const ep = afterpartyOf(e);
  const thumb = ep ? polaroidThumb(ep, 240) : undefined;
  if (thumb) return { polaroid: thumb };
  const own = smallPic(PERSON_PORTRAITS[e.slug]?.polaroid);
  return own ? { polaroid: own, framed: true } : undefined;
}
const asPage = (as: string | undefined) => {
  const e = asEntity(as);
  return e ? cardPath(e.slug) : undefined;
};

function person(name: string, as?: string): Person {
  const e = entityFor(name);
  const ep = afterpartyOf(e);
  const own = !ep && e ? smallPic(PERSON_PORTRAITS[e.slug]?.polaroid) : undefined;
  return {
    name: e?.name ?? name,
    // A name with no page of its own (NO_PAGE, Adolf Hitler on Zelig) keeps its polaroid but no link (clean-up, 23 Dec 2026).
    href: e && !NO_PAGE.has(e.slug) ? cardPath(e.slug) : undefined,
    polaroid: ep ? polaroidThumb(ep, 240) : own,
    framed: own ? true : undefined,
    asHref: asPage(as),
    asFace: faceOfPerson(asEntity(as)),
    as: as || undefined,
    ours: !!e,
    episode: ep ?? undefined,
  };
}

/** Moments whose guest is on the work's credits join that person's line in Who was involved (Lisa, 12 Dec 2026: "merge
 *  this with who was involved" - nothing shown twice); the rest stay as "How it came up on the show", inside the same box.
 *  Returns the moments left over. */
function sayItOnTheirLine<M extends Said>(moments: M[], rows: Person[][]): M[] {
  const left: M[] = [];
  for (const m of moments) {
    const p = rows.flat().find((x) => x.episode === m.episodeId);
    if (p) (p.said ??= []).push({ episodeId: m.episodeId, short: m.short, time: m.time, context: m.context });
    else left.push(m);
  }
  return left;
}

// A made-by role ("Directed it", "In it", "Hosted it") -> the row it belongs on.
function rowOf(role: string): string {
  if (/direct/i.test(role)) return "Directed by";
  if (/wrote|writ|script/i.test(role)) return "Written by";
  if (/executive/i.test(role)) return "Executive producer";
  if (/produc/i.test(role)) return "Produced by";
  if (/host|present/i.test(role)) return "Presenter";
  if (/creat|made it|devised/i.test(role)) return "Created by";
  if (/narrat/i.test(role)) return "Narrator";
  if (/music|score|song/i.test(role)) return "Music by";
  if (/costume|styl|wardrobe/i.test(role)) return "Costume design";
  if (/star|in it|appear|cast|played|judge|contestant|guest/i.test(role)) return "Cast";
  if (/about/i.test(role)) return "About";
  return role;
}

// "The story" labels -> rows.
const STORY_ROWS: Record<string, string> = {
  "Created by": "Created by",
  "Made by": "Created by",
  By: "Created by",
  "Directed by": "Directed by",
  "Directed and edited by": "Directed by",
  "Written by": "Written by",
  "Produced by": "Produced by",
  "Hosted by": "Presenter",
  Music: "Music by",
  Cinematography: "Cinematography",
  "Developed by": "Created by",
};
const ROW_ORDER = [
  "Created by",
  "Directed by",
  "Written by",
  "Based on",
  "After a work by",
  "Presenter",
  "Narrator",
  "About",
  "Produced by",
  "Executive producer",
  "Music by",
  "Soundtrack",
  "Cinematography",
  "Edited by",
  "Production design",
  "Costume design",
  "Make-up",
  "Choreography",
  "Voice",
];
const SUPPORT_ROWS: Record<string, string> = {
  "Production company": "Production company",
  "Distributed by": "Distributed by",
  "Original network": "Network",
  "Filmed at": "Filmed at",
  "Set in": "Set in",
};

const splitNames = (v: string) =>
  v
    .split(/\s*(?:,| and | & )\s*/)
    .map((n) => n.trim())
    .filter(Boolean);

const asList = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : []);

// ---- "More <shelf>" (Lisa, 13 Dec 2026, after The Goop Lab showed The Grind's MTV card only because the two sit next to
// each other A–Z): works tied to this one come first - the same AFTERPARTY (3 a shared episode), the same people (2 for
// someone with a page on the site, 1 for anyone else on the credits), the same network (1); the A–Z neighbours (the SEO ring
// of 29 Nov 2026, src/lib/neighbours.ts) fill the places left, so every work is still linked from the pages next to it.
type Ties = { eps: Set<string>; people: Set<string>; ours: Set<string>; nets: Set<string> };
let TIES: Map<string, Ties> | null = null;
function tiesOf(slug: string): Ties {
  TIES ??= new Map();
  const have = TIES.get(slug);
  if (have) return have;
  const it = screenBySlug[slug]!;
  const raw = WORKS[it.name];
  const story = ITEM_STORIES[slug];
  const names = [
    ...(raw?.team ?? []).filter((r) => !/^(Based on|Soundtrack)$/.test(r.role)).flatMap((r) => r.people.map((p) => p.name)),
    ...(MADE_BY[it.name] ?? []).map((m) => m.name),
    ...(story?.inIt ?? []).map((p) => p.name),
  ];
  const people = new Set<string>();
  const ours = new Set<string>();
  for (const n of names) {
    const e = entityFor(n);
    const key = e?.name ?? n;
    people.add(key);
    if (e) ours.add(key);
  }
  const storyNet = (story?.facts ?? []).find((f) => f.label === "Network")?.value;
  const nets = new Set([
    ...(raw?.support ?? []).filter((r) => r.role === "Original network").flatMap((r) => r.names),
    ...(storyNet ? splitNames(storyNet) : []),
  ]);
  const t = { eps: new Set(it.moments.map((m) => m.episodeId)), people, ours, nets };
  TIES.set(slug, t);
  return t;
}
function tieScore(a: Ties, b: Ties): number {
  let n = 0;
  for (const e of a.eps) if (b.eps.has(e)) n += 3;
  for (const p of a.people) if (b.people.has(p)) n += a.ours.has(p) ? 2 : 1;
  for (const w of a.nets) if (b.nets.has(w)) n += 1;
  return n;
}
/** With this many tied works the strip shows only them, no A–Z filler. */
const ONLY_TIED = 4;
function relatedFirst(it: (typeof screenBySlug)[string], n: number) {
  const shelf = Object.values(screenBySlug).filter((x) => x.shelf === it.shelf);
  const me = tiesOf(it.slug);
  const tied = shelf
    .filter((x) => x.slug !== it.slug)
    .map((x) => ({ x, score: tieScore(me, tiesOf(x.slug)) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.x.name.localeCompare(b.x.name))
    .slice(0, n)
    .map((r) => r.x);
  // The closest A–Z neighbours on either side fill the rest, in shelf order.
  const taken = new Set(tied.map((x) => x.slug));
  const at = shelf.findIndex((x) => x.slug === it.slug);
  const away = (i: number) => Math.min(Math.abs(i - at), shelf.length - Math.abs(i - at));
  const ring = shelf
    .map((x, i) => ({ x, i }))
    .filter((r) => r.x.slug !== it.slug && !taken.has(r.x.slug))
    .sort((a, b) => away(a.i) - away(b.i) || a.i - b.i)
    .slice(0, tied.length >= ONLY_TIED ? 0 : n - tied.length)
    .sort((a, b) => a.i - b.i)
    .map((r) => r.x);
  return [...tied, ...ring];
}

export function screenPageData(slug: string): ScreenPageView | null {
  const it = screenBySlug[slug];
  if (!it) {
    const t = tapeBySlug(slug);
    return t ? tapePage(t) : null;
  }
  const e = entityFor(it.name);
  const raw = WORKS[it.name];
  const story = ITEM_STORIES[slug];
  const storyFacts: Record<string, string> = Object.fromEntries((story?.facts ?? []).map((f) => [f.label, f.value]));

  // ---- The team, role by role: the work's own credits first, then the people on the site, then "The story".
  const team: { role: string; people: Person[] }[] = [];
  const cast: Person[] = [];
  const inTeam = (row: string, name: string) =>
    row === "Cast" ? cast.some((p) => p.name === name) : !!team.find((r) => r.role === row)?.people.some((p) => p.name === name);
  const add = (row: string, name: string, as?: string) => {
    const p = person(name, as);
    if (inTeam(row, p.name)) {
      if (as && row === "Cast") {
        const have = cast.find((x) => x.name === p.name)!;
        have.as ??= as;
        have.asHref ??= asPage(as);
        have.asFace ??= faceOfPerson(asEntity(as));
      }
      return;
    }
    if (row === "Cast") cast.push(p);
    else {
      const r = team.find((x) => x.role === row);
      if (r) r.people.push(p);
      else team.push({ role: row, people: [p] });
    }
  };
  for (const r of raw?.team ?? []) for (const p of r.people) add(r.role, p.name, p.as);
  for (const label of Object.keys(STORY_ROWS))
    if (storyFacts[label]) for (const n of splitNames(storyFacts[label]!)) add(STORY_ROWS[label]!, n);
  for (const p of story?.inIt ?? []) add("Cast", p.name);
  for (const m of MADE_BY[it.name] ?? []) {
    const row = rowOf(m.role);
    // Someone on the site already on a row keeps it; their own words for what they did go on a new row only if new.
    const anywhere = cast.some((p) => p.name === m.name) || team.some((r) => r.people.some((p) => p.name === m.name));
    if (anywhere && row !== "About") continue;
    add(row, m.name);
  }
  // The guests and the people with a page on the site first, then everyone else as the credits list them (by surname).
  const rank = (p: Person) => (p.polaroid ? 0 : p.ours ? 1 : 2);
  cast.sort((a, b) => rank(a) - rank(b));
  const leads = cast.filter((p) => p.ours).length;
  team.sort((a, b) => {
    const ia = ROW_ORDER.indexOf(a.role);
    const ib = ROW_ORDER.indexOf(b.role);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

  // ---- Support: the companies, the network, where it was filmed and where it is set.
  const support = (raw?.support ?? []).map((s) => ({ role: SUPPORT_ROWS[s.role] ?? s.role, people: s.names.map((n) => person(n)) }));
  if (storyFacts["Network"] && !support.some((s) => s.role === "Network"))
    support.unshift({ role: "Network", people: splitNames(storyFacts["Network"]!).map((n) => person(n)) });

  // ---- Facts.
  const f = raw?.facts ?? {};
  const facts: { label: string; value: string }[] = [];
  const push = (label: string, value: string | undefined) => {
    if (value) facts.push({ label, value });
  };
  const out = asList(f["Out"])[0] ?? storyFacts["Out"];
  const first = asList(f["First aired"])[0];
  const last = asList(f["Last aired"])[0];
  const aired = first ? (last && last !== first ? `${first}–${last}` : first) : storyFacts["On the air"];
  if (it.shelf === "tv-shows") push("On the air", aired ?? out);
  else push("Out", out ?? aired);
  push("Running time", asList(f["Running time"])[0] ?? storyFacts["Length"]);
  push("Seasons", asList(f["Seasons"])[0]);
  push("Episodes", asList(f["Episodes"])[0]);
  push("Country", asList(f["Country"]).join(", "));
  push("Language", asList(f["Language"]).join(", "));
  push("Genre", asList(f["Genre"]).slice(0, 3).join(", "));
  push("Part of", asList(f["Part of"]).join(", "));
  push("Follows", asList(f["Follows"]).join(", "));
  push("Followed by", asList(f["Followed by"]).join(", "));

  // ---- The line under the title.
  const kind = KIND[it.shelf] ?? "Film";
  const lead = team.find((r) => r.role === "Directed by") ?? team.find((r) => r.role === "Created by") ?? team.find((r) => r.role === "Presenter");
  const leadWord = lead?.role === "Presenter" ? "Hosted by" : lead?.role;
  const when = it.shelf === "tv-shows" ? (aired ?? out) : (out ?? aired);
  const line = [lead ? `${leadWord} ${lead.people.slice(0, 2).map((p) => p.name).join(" and ")}` : kind, when]
    .filter(Boolean)
    .join(" · ");

  // ---- What the guests said, and how it came up for the guests without a quote (episode mention lines rule).
  const quotes = (ITEM_QUOTES[slug] ?? []).slice(0, 9).map((q) => ({
    episodeId: q.episode,
    short: episodeShort(q.episode),
    who: q.who,
    time: q.time,
    quote: q.quote,
    // A host's quote shows the host's own polaroid (their own AFTERPARTY's), not the episode guest's.
    polaroid: polaroidThumb(stageName(episodeById(q.episode).guest) === q.who ? q.episode : (episodes.find((x) => stageName(x.guest) === q.who)?.id ?? q.episode), 240),
  }));
  const quoted = new Set(quotes.map((q) => q.episodeId));
  // A one-page work keeps its guest's own line too (Lisa, 13 Dec 2026): it was the story on its A–Z card. Since 20 Dec 2026
  // every film and show with a card is one page (the card forwards here), so every line stays.
  const allMoments = it.moments
    .filter((m) => (!!e || !quoted.has(m.episodeId)) && m.context)
    .map((m) => ({
      episodeId: m.episodeId,
      short: m.code,
      guest: stageName(episodeById(m.episodeId).guest),
      time: m.time,
      context: m.context,
      polaroid: polaroidThumb(m.episodeId, 240),
    }));
  const moments = sayItOnTheirLine(allMoments, [...team.map((r) => r.people), cast, ...support.map((r) => r.people)]);

  const cover = coverFor(it.name);
  const poster = cover && cover.kind === "book" && !/^Photo:|^Logo/i.test(cover.credit) ? { src: cover.src, credit: cover.credit } : null;
  const more = relatedFirst(it, 10).map((x) => {
      const c = coverFor(x.name);
      return { slug: x.slug, name: x.name, src: c?.kind === "book" ? c.src : undefined };
    });

  const sources = [
    ...(raw ? ["Wikidata (its credits, CC0)"] : []),
    ...(story ? ["The work's own credits"] : []),
    ...(MADE_BY[it.name] ? ["Who made what on the site"] : []),
    "AFTERPARTY references",
  ];

  return {
    slug,
    name: it.name,
    // No link when the card is a one-episode card: it forwards back here (search pages, 8 Dec 2026); nor for a one-page
    // work (13 Dec 2026).
    // ... and since 20 Dec 2026 no film or show links its card: every card forwards here (one page per work).
    href: "",
    kind,
    shelf: it.shelf,
    group: SCREEN_SHELVES.find((s) => s.key === it.shelf)?.label ?? "Moving Images",
    line,
    intro: story?.intro,
    poster,
    videos: videosFor(slug, it.name, it.moments[0]?.episodeId),
    facts,
    team,
    cast,
    leads,
    support,
    awards: (raw?.awards ?? []).slice(0, 12),
    nominations: raw?.nominations ?? 0,
    quotes,
    moments,
    more,
    sources,
    full: FULL_WATCH[slug] ?? null,
    wow: ON_WOW[slug]?.url ?? null,
    ...onePage(slug, e, [...team.flatMap((r) => r.people), ...cast, ...support.flatMap((r) => r.people)]),
    watch: (PROVIDERS as Record<string, Watch>)[it.name] ?? null,
  };
}

// ---- A maker's own tape (src/lib/tapes.server.ts): one of Nelson Sullivan's videos.
const ON_TAPE = new Set(["Person", "Host"]);
const WHERE = new Set(["Club", "Location", "Place"]);
const EVENT = new Set(["Event"]);
let PEOPLE: { name: string; re: RegExp }[] | undefined;
/** The people and places the site has a card for whose name is in a tape's title ("Taking Lady Bunny to The Pyramid Club"). */
function namedIn(title: string, cats: Set<string>): string[] {
  PEOPLE ??= entities
    .filter((e) => (ON_TAPE.has(e.category) || WHERE.has(e.category) || EVENT.has(e.category)) && e.name.length > 5 && /\s/.test(e.name))
    .map((e) => ({ name: e.name, re: new RegExp(`\\b${e.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/^The /, "(?:The )?")}\\b`, "i") }));
  return PEOPLE.filter((p) => cats.has(entityFor(p.name)?.category ?? "") && p.re.test(title)).map((p) => p.name);
}

function tapePage(t: Tape): ScreenPageView {
  const maker = entityFor(t.maker);
  const makerHref = maker ? `${cardPath(maker.slug)}#tapes` : "/library";
  const cast: Person[] = [];
  const addCast = (n: string) => {
    const p = person(n);
    if (p.name !== t.maker && !cast.some((x) => x.name === p.name)) cast.push(p);
  };
  const where: Person[] = [];
  const events: Person[] = [];
  const addTo = (list: Person[], n: string) => {
    const p = person(n);
    if (!list.some((x) => x.name === p.name)) list.push(p);
  };
  for (const pl of t.places) {
    const cat = entityFor(pl.name)?.category ?? pl.cat;
    if (ON_TAPE.has(cat)) addCast(pl.name);
    else if (WHERE.has(cat)) addTo(where, pl.name);
    else if (cat === "Event") addTo(events, pl.name);
  }
  for (const n of namedIn(t.title, ON_TAPE)) addCast(n);
  for (const n of namedIn(t.title, WHERE)) addTo(where, n);
  for (const n of namedIn(t.title, EVENT)) addTo(events, n);
  const rank = (p: Person) => (p.polaroid ? 0 : p.ours ? 1 : 2);
  cast.sort((a, b) => rank(a) - rank(b));

  const team = [{ role: "Filmed by", people: [person(t.maker)] }];
  const support = [
    ...(where.length ? [{ role: "Filmed at", people: where }] : []),
    ...(events.length ? [{ role: "Event", people: events }] : []),
    { role: t.whole ? "Online at" : "Licensed by", people: [{ name: t.channel.split(",")[0]! }] },
  ];
  const facts = [
    ...(t.year ? [{ label: "Filmed", value: t.year }] : []),
    { label: "Shot on", value: "Nelson's own video camera" },
    { label: "On YouTube", value: t.whole ? "The whole tape, from his archive" : "A clip, for licensing" },
  ].filter((f) => t.maker === "Nelson Sullivan" || f.label !== "Shot on");

  // How it came up: every AFTERPARTY that has it in its playlist, at the moment its card comes up, in the guest's words.
  const allMoments = t.places
    .map((pl) => {
      const e = entityFor(pl.name);
      const ref = e?.refs.find((r) => r.episode === pl.episodeId && (!pl.time || r.time === pl.time)) ?? e?.refs.find((r) => r.episode === pl.episodeId);
      return ref?.context
        ? {
            episodeId: pl.episodeId,
            short: episodeShort(pl.episodeId),
            guest: stageName(episodeById(pl.episodeId).guest),
            time: ref.time || pl.time,
            context: ref.context,
            polaroid: polaroidThumb(pl.episodeId, 240),
          }
        : null;
    })
    .filter((m): m is NonNullable<typeof m> => !!m)
    .slice(0, 12);
  const moments = sayItOnTheirLine(allMoments, [...team.map((r) => r.people), cast, ...support.map((r) => r.people)]);
  const first = t.places[0]?.episodeId ?? "";
  const first2 = t.maker.split(" ")[0]!;

  return {
    slug: t.slug,
    name: t.title,
    href: makerHref,
    kind: t.whole ? "Video diary" : "Video clip",
    shelf: "tapes",
    group: `${t.maker}'s tapes`,
    groupHref: makerHref,
    line: [`Filmed by ${t.maker}`, t.year].filter(Boolean).join(" · "),
    intro:
      t.maker === "Nelson Sullivan"
        ? `${t.whole ? "One of the tapes" : "A clip from the tapes"} ${first2} shot as he went out in downtown New York, from 1983 until he died on 4 July 1989 - the camera in his hand, talking to it as he went. The guests don't drop the ${t.whole ? "tape" : "clip"} itself on the show; it is in the AFTERPARTY playlists for what is on it.`
        : undefined,
    poster: null,
    videos: [{ id: t.id, title: t.title, label: t.title, episodeId: first, short: first ? episodeShort(first) : "", kind: "clip" }],
    facts,
    team,
    cast,
    leads: cast.filter((p) => p.ours).length,
    support,
    awards: [],
    nominations: 0,
    quotes: [],
    moments,
    more: neighbours(
      allTapes().filter((x) => x.maker === t.maker),
      (x) => x.slug === t.slug,
      12,
    ).map((x) => ({ slug: x.slug, name: x.title })),
    sources: [t.whole ? "The tape itself, as his archive put it online" : "The clip as Kinolibrary lists it", "AFTERPARTY references and playlists"],
    full: t.whole ? { kind: "youtube", id: t.id, title: t.title, channel: t.channel, what: "The whole tape" } : null,
    watch: null,
    wow: null,
    alsoNamed: [],
    titleCard: null,
    scene: [],
  };
}

/** What a work takes over from its A–Z card and Cover art page - one page per work (Lisa, 13 Dec 2026 for Behind the Velvet
 *  Ropes; every film and show with a card, 20 Dec 2026): every other card whose line on the show names it - minus the people
 *  Who was involved already lists - its title card, top right, and its moments on the scene timeline. */
function onePage(
  slug: string,
  e: Entity | undefined,
  shown: { name: string }[],
): Pick<ScreenPageView, "alsoNamed" | "titleCard" | "scene"> {
  if (!e) return { alsoNamed: [], titleCard: null, scene: [] };
  const names = new Set(shown.map((p) => p.name));
  const alsoNamed = namedOn(e)
    .filter((x) => !names.has(x.entity.name) && x.ref.episode && x.ref.context)
    .sort((a, b) => a.ref.episode!.localeCompare(b.ref.episode!) || a.ref.time.localeCompare(b.ref.time))
    .map((x) => ({
      name: x.entity.name,
      href: linkCard(x.entity)!.to,
      episodeId: x.ref.episode!,
      short: episodeShort(x.ref.episode!),
      time: x.ref.time,
      context: x.ref.context,
    }));
  const art = artByPage[slug]?.art;
  const scene = e.events.map((ev) => ({
    id: ev.id,
    when: ev.when,
    place: ev.place,
    title: ev.title,
    text: ev.text,
    people: ev.people.flatMap((p) => {
      const x = entityBySlug[p];
      return x && x.slug !== e.slug ? [{ name: x.name, href: linkCard(x)!.to }] : [];
    }),
  }));
  return { alsoNamed, titleCard: art ? { src: art.src, credit: art.credit } : null, scene };
}
