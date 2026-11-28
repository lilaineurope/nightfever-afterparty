// The Map page's data, worked out on the server (page weight, 28 Nov 2026). Moved here from src/routes/map.tsx: the pins
// and the Bring us home list need the whole A–Z (src/data/entities.ts, all 63 episode lists), which used to download with
// the page (about 800 KB). The browser now gets only the names, links and the three episode lines each box shows.
import { entities, entityFor, isPlace, totalMentions, type Entity } from "@/data/entities";
import { LOCATIONS } from "@/data/locations";
import { EVENT_PLACES, NO_SINGLE_PLACE } from "@/data/event-places";
import { episodeShort } from "@/data/episodes";

// Relaunch (Lisa, 22 Nov 2026, Option A "place cards + map"): one pin per card, the map drawn in the paper look of the
// place pages - clubs black, places open - with Clubs / Places / World layers and a decade filter from the Timeline.
type Spot = {
  key: string;
  lat: number;
  lng: number;
  area: string;
  places: Entity[];
  club: boolean;
  /** An event pin (Lisa, 22 Nov 2026): the parties, shows and balls held at one club or place, drawn yellow. */
  event?: boolean;
  /** For an event pin: the club or place it happened at. */
  venue?: Entity | undefined;
  /** An event venue with no card of its own (Cannes, Burning Man) - just its name. */
  venueName?: string;
  world: boolean;
  episodes: number;
  mentions: number;
  decades: string[];
  tip?: string;
};

const inNewYork = (lat: number, lng: number) =>
  lat > 40.49 && lat < 40.92 && lng > -74.27 && lng < -73.68;
const decadeOf = (when: string) => {
  const y = when.match(/\b(19|20)\d\d\b/)?.[0];
  if (!y) return null;
  const d = Number(y.slice(0, 3)) * 10;
  return d >= 2000 ? "2000s" : `${d}s`;
};

function buildSpots(): Spot[] {
  const byCoord = new Map<string, Spot>();
  for (const l of LOCATIONS) {
    const e = entityFor(l.name);
    if (!e) continue;
    const key = `${l.lat.toFixed(4)},${l.lng.toFixed(4)}`;
    let s = byCoord.get(key);
    if (!s) {
      s = {
        key,
        lat: l.lat,
        lng: l.lng,
        area: l.area,
        places: [],
        club: false,
        world: !inNewYork(l.lat, l.lng),
        episodes: 0,
        mentions: 0,
        decades: [],
      };
      byCoord.set(key, s);
    }
    if (!s.places.some((p) => p.slug === e.slug)) s.places.push(e);
    if (l.tip) s.tip = l.tip;
  }
  for (const s of byCoord.values()) {
    // The club (or the most talked-about place) names the pin; its nights and neighbours at the same door follow.
    s.places.sort(
      (a, b) =>
        Number(b.category === "Club") - Number(a.category === "Club") ||
        totalMentions(b) - totalMentions(a),
    );
    s.club = s.places.some((p) => p.category === "Club");
    s.episodes = new Set(
      s.places.flatMap((p) => p.refs.map((r) => r.episode).filter(Boolean)),
    ).size;
    s.mentions = s.places.reduce((n, p) => n + totalMentions(p), 0);
    s.decades = [
      ...new Set(
        s.places.flatMap((p) =>
          (p.events ?? []).map((ev) => decadeOf(ev.when)).filter((d): d is string => !!d),
        ),
      ),
    ];
  }
  return [...byCoord.values()].sort((a, b) => b.mentions - a.mentions);
}

const coordKey = (lat: number, lng: number) => `${lat.toFixed(4)},${lng.toFixed(4)}`;

/** Event pins: every event in src/data/event-places.ts on its venue's pin, one yellow pin per venue. */
function buildEventSpots(): Spot[] {
  const pinOf = new Map(LOCATIONS.map((l) => [entityFor(l.name)?.slug, l]));
  const byVenue = new Map<string, Spot>();
  for (const p of EVENT_PLACES) {
    const e = entityFor(p.event);
    const venue = p.lat === undefined ? entityFor(p.at) : undefined;
    const l =
      p.lat !== undefined && p.lng !== undefined
        ? { lat: p.lat, lng: p.lng, area: p.area ?? p.at }
        : venue && pinOf.get(venue.slug);
    if (!e || !l) continue;
    const key = `ev:${coordKey(l.lat, l.lng)}`;
    let s = byVenue.get(key);
    if (!s) {
      s = {
        key,
        lat: l.lat,
        lng: l.lng,
        area: l.area,
        places: [],
        club: false,
        event: true,
        venue,
        venueName: p.at,
        world: !inNewYork(l.lat, l.lng),
        episodes: 0,
        mentions: 0,
        decades: [],
      };
      byVenue.set(key, s);
    }
    if (!s.places.some((x) => x.slug === e.slug)) s.places.push(e);
    if (p.tip && s.places.length === 1) s.tip = p.tip;
  }
  for (const s of byVenue.values()) {
    s.places.sort((a, b) => totalMentions(b) - totalMentions(a));
    s.episodes = new Set(
      s.places.flatMap((p) => p.refs.map((r) => r.episode).filter(Boolean)),
    ).size;
    s.mentions = s.places.reduce((n, p) => n + totalMentions(p), 0);
    s.decades = [
      ...new Set(
        s.places.flatMap((p) =>
          (p.events ?? []).map((ev) => decadeOf(ev.when)).filter((d): d is string => !!d),
        ),
      ),
    ];
  }
  return [...byVenue.values()].sort((a, b) => b.mentions - a.mentions);
}

/** Places named in the episodes that have no pin yet - Lisa's "Bring us home" list. */
// Lisa, 23 Nov 2026: "Apply this to all categories - if you can't pin them to the map and/or location missing, move to
// bring us home." Clubs, events and places alike: no pin means it's on this list.
const HOME_ORDER = ["Club", "Event", "Location"];
function homelessPlaces(): Entity[] {
  const pinned = new Set(LOCATIONS.map((l) => entityFor(l.name)?.slug).filter(Boolean));
  for (const p of EVENT_PLACES) pinned.add(entityFor(p.event)?.slug);
  for (const n of NO_SINGLE_PLACE) pinned.add(entityFor(n)?.slug);
  return (
    entities
      .filter(
        (e) =>
          (isPlace(e.category) || e.category === "Event") &&
          (e.refs.length > 0 || e.category !== "Location") &&
          !pinned.has(e.slug),
      )
      // Clubs first, then events, then places
      .sort(
        (a, b) =>
          HOME_ORDER.indexOf(a.category) - HOME_ORDER.indexOf(b.category) ||
          a.name.localeCompare(b.name),
      )
  );
}

/** A card as the map shows it: its name, its link and its kind. */
export type MapPlace = { slug: string; name: string; category: string };
/** One "In the episodes" line in a pin's box. */
export type MapLine = { ep: string; context: string; time: string };
export type MapSpot = Omit<Spot, "places" | "venue"> & {
  places: MapPlace[];
  venue?: MapPlace;
};
/** A Bring us home entry, with the episodes that name it. */
export type HomePlace = MapPlace & { eps: string[] };

const slim = (e: Entity): MapPlace => ({ slug: e.slug, name: e.name, category: e.category });

/** A pin's box: the three most-said episode lines across its places, one per episode. */
const linesOf = (places: Entity[]): MapLine[] =>
  places
    .flatMap((p) =>
      p.refs
        .filter((r) => r.episode && r.context)
        .map((r) => ({ ep: r.episode!, context: r.context, mentions: r.mentions, time: r.time })),
    )
    .sort((x, y) => y.mentions - x.mentions)
    .filter((x, i, all) => all.findIndex((y) => y.ep === x.ep) === i)
    .slice(0, 3)
    .map(({ ep, context, time }) => ({ ep, context, time }));

let cached: { spots: MapSpot[]; homeless: HomePlace[] } | undefined;
const linesByKey = new Map<string, MapLine[]>();

/** Every pin (places first, then events) and the Bring us home list, the same on every visit. */
export function mapPage(): { spots: MapSpot[]; homeless: HomePlace[] } {
  if (cached) return cached;
  const spots = [...buildSpots(), ...buildEventSpots()].map(({ places, venue, ...rest }) => {
    linesByKey.set(rest.key, linesOf(places));
    return { ...rest, places: places.map(slim), ...(venue ? { venue: slim(venue) } : {}) };
  });
  const homeless = homelessPlaces().map((e) => ({
    ...slim(e),
    eps: [...new Set(e.refs.map((r) => (r.episode ? episodeShort(r.episode) : "")))].filter(
      Boolean,
    ),
  }));
  cached = { spots, homeless };
  return cached;
}

/** A pin's "In the episodes" lines, fetched when its box opens (they are a third of the map's data). */
export function spotLines(key: string): MapLine[] {
  mapPage();
  return linesByKey.get(key) ?? [];
}
