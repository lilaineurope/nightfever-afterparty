// "Most popular today" on the home page (Lisa, 29 Nov 2026: "on home page - daily pick 3 episode most popular today - 3 boxes",
// "i would like to have a live for real that day most popular"). Three boxes: the pages real visitors opened most TODAY
// (Stockholm day), live from GoatCounter - it skips Lisa's ?me browsers and her home connection. Menu pages (/, /jukebox,
// /map...) don't count: only a page about one person, club, AFTERPARTY or Library item gets a box. On a quiet day the empty
// boxes are filled with this week's most visited pages, then with the snapshot in src/data/popular-pages.ts, so the row is
// never empty. Only home-view.server.ts loads this file.
import { afterpartyOf, entityBySlug, totalMentions } from "@/data/entities";
import { episodeById, episodePath, episodes } from "@/data/episodes";
import { guestLine } from "@/data/guest-lines";
import { ROLE_LINES } from "@/data/role-lines";
import { CLUB_PROFILES } from "@/data/club-profiles";
import { POPULAR_SNAPSHOT } from "@/data/popular-pages";
import { polaroidThumb } from "@/lib/polaroids";
import { cardPath } from "@/lib/card-link";
import { NOT_ON_A_NIGHT_OUT, pictureOf } from "@/lib/random-pick.server";
import type { PopularPick } from "@/lib/popular-pages";

const BOXES = 3;
/** How long a GoatCounter answer is kept on the server before it is asked again. */
const FRESH_MS = 10 * 60_000;
const GOATCOUNTER_HITS = "https://lilaineurope.goatcounter.com/api/v0/stats/hits";

const mentionsLine = (n: number) =>
  n ? `Mentioned ${n === 1 ? "once" : `${n} times`} on Night Fever` : "";

/** One visited page as a box, or nothing when it isn't a page about one thing (menus, search) or has no picture. */
function pickOf(path: string, visits: number, when: PopularPick["when"]): PopularPick | undefined {
  const epId = path.match(/^\/episodes\/(s\d{2}e\d{2}[a-z]?)\/?$/)?.[1];
  const slug = path.match(/^\/(?:explore|library)\/([a-z0-9-]+)\/?$/)?.[1];
  const e = slug ? entityBySlug[slug] : undefined;
  // An AFTERPARTY, also when it was visited at the guest's old A–Z address.
  const id = epId && episodes.some((x) => x.id === epId) ? epId : afterpartyOf(e);
  if (id) {
    const ep = episodeById(id);
    const src = polaroidThumb(ep.id, 512);
    if (!src) return undefined;
    return {
      key: ep.id,
      kind: "guest",
      tag: `S${ep.season} · E${ep.episode}${ep.part ?? ""}`,
      name: ep.guest.replace(/ aka .*/, ""),
      href: episodePath(ep.id),
      pic: { src },
      line: guestLine(ep.id) ?? "",
      visits,
      when,
    };
  }
  if (!e || NOT_ON_A_NIGHT_OUT.has(e.slug)) return undefined;
  const pic = pictureOf(e);
  if (!pic) return undefined;
  const club = CLUB_PROFILES[e.slug];
  const where = club ? [club.address, club.city].filter(Boolean).join(", ") : "";
  return {
    key: e.slug,
    kind: club ? "club" : "card",
    tag: club ? "Club" : e.category,
    name: e.name,
    href: cardPath(e.slug),
    pic,
    line:
      ROLE_LINES[e.slug] ??
      (club
        ? [where, `${club.opened}–${club.closed}`].filter(Boolean).join(" · ")
        : mentionsLine(totalMentions(e))),
    visits,
    when,
  };
}

const DAY_MS = 86_400_000;

/** Midnight in Stockholm, as a moment in time (winter UTC+1, summer UTC+2). */
function stockholmMidnight(now: Date): number {
  const day = now.toLocaleDateString("sv-SE", { timeZone: "Europe/Stockholm" }); // YYYY-MM-DD
  const guess = Date.parse(`${day}T00:00:00Z`);
  const there = Date.parse(
    `${new Date(guess).toLocaleString("sv-SE", { timeZone: "Europe/Stockholm" }).replace(" ", "T")}Z`,
  );
  return guess - (there - guess);
}

const cache = new Map<string, { at: number; pages: [string, number][] }>();

/** Visits per page since `from` (a moment in time) until now, read from GoatCounter and kept for 10 minutes. Without
 *  GOATCOUNTER_API_KEY in Lovable's secrets, or when GoatCounter is slow or down, the last answer (or nothing). */
async function visitsSince(from: number): Promise<[string, number][]> {
  const key = process.env["GOATCOUNTER_API_KEY"];
  if (!key) return [];
  const id = String(from);
  const kept = cache.get(id);
  if (kept && Date.now() - kept.at < FRESH_MS) return kept.pages;
  const start = new Date(from).toISOString().replace(/\.\d{3}Z$/, "Z");
  const end = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  try {
    const res = await fetch(`${GOATCOUNTER_HITS}?start=${start}&end=${end}&limit=100`, {
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(1500), // never hold the home page up for long
    });
    if (res.ok) {
      const json = (await res.json()) as { hits?: { path?: string; count?: number }[] };
      const pages = (json.hits ?? []).flatMap((h) =>
        typeof h.path === "string" && typeof h.count === "number" && h.count > 0
          ? [[h.path, h.count] as [string, number]]
          : [],
      );
      if (cache.size > 20) cache.clear(); // old days
      cache.set(id, { at: Date.now(), pages });
      return pages;
    }
  } catch {
    /* GoatCounter slow or down: the last answer */
  }
  return kept?.pages ?? [];
}

/** Today's three (Stockholm day): today's most visited pages first, then this week's, then the snapshot. */
export async function popularToday(now = new Date()): Promise<PopularPick[]> {
  const midnight = stockholmMidnight(now);
  const [day, week] = await Promise.all([
    visitsSince(midnight),
    visitsSince(midnight - 6 * DAY_MS),
  ]);
  const seen = new Set<string>();
  const picks: PopularPick[] = [];
  const add = (pages: [string, number][], when: PopularPick["when"]) => {
    const busiest = [...pages].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    for (const [path, visits] of busiest) {
      if (picks.length >= BOXES) return;
      const p = pickOf(path, visits, when);
      if (p && !seen.has(p.key)) {
        seen.add(p.key);
        picks.push(p);
      }
    }
  };
  add(day, "today");
  add(week, "week");
  add(POPULAR_SNAPSHOT.pages, "month");
  return picks;
}
