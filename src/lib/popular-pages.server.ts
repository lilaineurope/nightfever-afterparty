// "Most popular today" on the home page (Lisa, 29 Nov 2026: "on home page - daily pick 3 episode most popular today - 3 boxes",
// "so we refresh the most popular same time as the daily pick, at midnight - that means most popular counts the last 24hrs and
// check which top 3 where most popular"). Three boxes, picked at midnight Stockholm time and the same all day: the pages real
// visitors opened most in the 24 hours before, from GoatCounter - it skips Lisa's ?me browsers and her home connection. Menu
// pages (/, /jukebox, /map...) don't count: every page about one person, club, AFTERPARTY or Library item does. On a quiet
// day the empty boxes are filled with the week's most visited pages, then with the snapshot in src/data/popular-pages.ts, so
// the row is never empty. Only home-view.server.ts loads this file.
import { smallPic } from "@/lib/small-pic";
import { clubYears } from "@/lib/club-years";
import { afterpartyOf, entityBySlug, totalMentions } from "@/data/entities";
import { episodeById, episodePath, episodes } from "@/data/episodes";
import { guestLine } from "@/data/guest-lines";
import { ROLE_LINES } from "@/data/role-lines";
import { CLUB_PROFILES } from "@/data/club-profiles";
import { PERSON_PORTRAITS } from "@/data/person-portraits";
import { issueBySlug } from "@/data/issues";
import { POPULAR_SNAPSHOT } from "@/data/popular-pages";
import { polaroidThumb } from "@/lib/polaroids";
import { cardPath } from "@/lib/card-link";
import { NOT_ON_A_NIGHT_OUT, pictureOf } from "@/lib/random-pick.server";
import type { PopularPick } from "@/lib/popular-pages";
import { epCode, ticketPrint } from "@/lib/object-print";

const BOXES = 3;
/** How long a GoatCounter answer about a day still being counted is kept before it is asked again. */
const FRESH_MS = 10 * 60_000;
const GOATCOUNTER_HITS = "https://lilaineurope.goatcounter.com/api/v0/stats/hits";

const mentionsLine = (n: number) =>
  n ? `Mentioned ${n === 1 ? "once" : `${n} times`} on Night Fever` : "";

const isPersonPolaroid = (src: string) =>
  Object.values(PERSON_PORTRAITS).some((p) => p.polaroid === src);

/** A page on one of the Library's shelves (Lisa, 29 Nov 2026: "we also include any other pages like clubs or library
 *  items"): a cover art piece, a film or show, a designer or a shop. The page builders load only when such a page is in
 *  the count. Looks stay out while the outfits are off the site (LOOKS_SHOWN). */
async function libraryPick(
  shelf: string,
  slug: string,
  visits: number,
  when: PopularPick["when"],
): Promise<PopularPick | undefined> {
  const base = {
    key: `library/${shelf}/${slug}`,
    kind: "library" as const,
    href: `/library/${shelf}/${slug}`,
    visits,
    when,
  };
  if (shelf === "art") {
    const v = (await import("@/lib/art-page.server")).artPageData(slug);
    return v
      ? {
          ...base,
          // The LP or 35mm cover says what it is (Song, Film...), not "Record sleeve" (Lisa, 5 Dec 2026).
          tag: `Library · ${v.kind === "Record sleeve" ? (await import("@/lib/cover-design")).musicKind(v.name, v.credit, v.piece) : v.kind === "Film poster" ? "Film" : v.kind === "TV title card" ? "TV" : v.kind}`,
          name: v.name,
          pic: { src: v.src },
          line: v.forWhat,
          media: v.kind === "Record sleeve" ? ("lp" as const) : v.kind === "Film poster" || v.kind === "TV title card" ? ("35" as const) : undefined,
        }
      : undefined;
  }
  if (shelf === "moving-images") {
    const v = (await import("@/lib/screen-page.server")).screenPageData(slug);
    return v?.poster
      ? {
          ...base,
          tag: `Library · ${v.kind}`,
          name: v.name,
          pic: { src: v.poster.src },
          line: v.line,
          media: "35" as const,
        }
      : undefined;
  }
  if (shelf === "designer" || shelf === "shop") {
    const m = await import("@/lib/fashion-page.server");
    const v = shelf === "designer" ? m.designerPageData(slug) : m.shopPageData(slug);
    const src = v?.photo?.src ?? v?.polaroid;
    if (!v || !src) return undefined;
    return {
      ...base,
      tag: `Library · ${v.tag}`,
      name: v.name,
      pic: { src, framed: isPersonPolaroid(src), phone: smallPic(src) },
      line: v.note,
    };
  }
  return undefined;
}

/** One visited page as a box, or nothing when it isn't a page about one thing (menus, search). A page without a picture
 *  still gets its box, with its name on it instead. */
export async function pickOf(
  path: string,
  visits: number,
  when: PopularPick["when"],
): Promise<PopularPick | undefined> {
  const shelf = path.match(/^\/library\/(art|moving-images|designer|shop)\/([a-z0-9-]+)\/?$/);
  if (shelf) return libraryPick(shelf[1]!, shelf[2]!, visits, when);
  const issue = path.match(/^\/issues\/([a-z0-9-]+)\/?$/)?.[1];
  if (issue) {
    const v = issueBySlug(issue);
    return v
      ? {
          key: `issues/${v.slug}`,
          kind: "library",
          tag: `Library · ${v.mast} ${v.number}`,
          name: v.title,
          href: `/issues/${v.slug}`,
          pic: { src: v.cover },
          line: v.date,
          visits,
          when,
        }
      : undefined;
  }
  // A guest's own Library page (/library/<slug>, "Visit <name>'s Library").
  const guestLibrary = path.match(/^\/library\/([a-z0-9-]+)\/?$/)?.[1];
  if (guestLibrary) {
    const g = entityBySlug[guestLibrary];
    const ep = afterpartyOf(g);
    const src = ep ? polaroidThumb(ep, 512) : undefined;
    const pic = src ? { src } : g ? pictureOf(g) : undefined;
    if (!g || g.category !== "Person" || NOT_ON_A_NIGHT_OUT.has(g.slug)) return undefined;
    const name = ep ? episodeById(ep).guest.replace(/ aka .*/, "") : g.name;
    return {
      key: `library/${g.slug}`,
      kind: "library",
      tag: "Library",
      name: `${name}'s Library`,
      href: `/library/${g.slug}`,
      pic,
      line: "Their own Library: what they made and every book, film and picture they talked about",
      visits,
      when,
    };
  }
  const epId = path.match(/^\/episodes\/(s\d{2}e\d{2}[a-z]?)\/?$/)?.[1];
  const slug = path.match(/^\/explore\/([a-z0-9-]+)\/?$/)?.[1];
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
  const pic = pictureOf(e); // none: the box shows the name instead
  const club = CLUB_PROFILES[e.slug];
  const where = club ? [club.address, club.city].filter(Boolean).join(", ") : "";
  return {
    key: e.slug,
    kind: club ? "club" : "card",
    tag: club ? "Club" : e.category,
    name: e.name,
    href: cardPath(e.slug),
    pic,
    media: club
      ? undefined
      : e.category === "Music"
        ? ("lp" as const)
        : e.category === "Film" || e.category === "TV"
          ? ("35" as const)
          : e.category === "Book" || e.category === "Publication"
            ? ("post" as const)
            : undefined,
    ...(club ? { ticket: ticketPrint(club) } : {}),
    ...(e.category === "Book" || e.category === "Publication"
      ? {
          post: {
            kind: e.category === "Book" ? ("Book" as const) : ("Magazine" as const),
            ...(firstHeard(e) ?? {}),
          },
        }
      : {}),
    line:
      ROLE_LINES[e.slug] ??
      (club
        ? [where, clubYears(club)].filter(Boolean).join(" · ")
        : mentionsLine(totalMentions(e))),
    visits,
    when,
  };
}

/** Where a book or magazine is first talked about, for its mailing label: "S1 E2" and its ▶ time. */
function firstHeard(e: { refs: { episode?: string | undefined; time: string }[] }) {
  const r = e.refs.find((x) => x.episode);
  return r?.episode ? { code: epCode(r.episode), time: r.time } : undefined;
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

/** Visits per page from `from` to `to` (moments in time), read from GoatCounter. A finished day never changes, so its answer
 *  is kept until the cache is cleared (just after midnight it is asked again for 15 minutes, while the last visits of the
 *  night are still being counted). Without GOATCOUNTER_API_KEY in Lovable's secrets, or when GoatCounter is slow or down,
 *  the last answer (or nothing - the next home page visit asks again). */
async function visitsBetween(from: number, to: number): Promise<[string, number][]> {
  const key = process.env["GOATCOUNTER_API_KEY"];
  if (!key) return [];
  const id = `${from}-${to}`;
  const kept = cache.get(id);
  if (kept && (kept.at - to > 15 * 60_000 || Date.now() - kept.at < FRESH_MS)) return kept.pages;
  const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  try {
    const res = await fetch(
      `${GOATCOUNTER_HITS}?start=${iso(from)}&end=${iso(to - 1000)}&limit=100`,
      {
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        signal: AbortSignal.timeout(1500), // never hold the home page up for long
      },
    );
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

/** Today's three, picked at midnight like the Daily pick (Stockholm time) and the same all day: the pages visitors opened
 *  most in the 24 hours before midnight (ties go to the busier page of the week), then the week before it, then the
 *  snapshot. */
export async function popularToday(now = new Date()): Promise<PopularPick[]> {
  const midnight = stockholmMidnight(now);
  const [day, week] = await Promise.all([
    visitsBetween(midnight - DAY_MS, midnight),
    visitsBetween(midnight - 7 * DAY_MS, midnight),
  ]);
  const seen = new Set<string>();
  const picks: PopularPick[] = [];
  // A tie in the last 24 hours (on a quiet day often 1 visit each) goes to the page that was busier over the whole week
  // (Lisa, 29 Nov 2026: "gives preference to what also was popular for the last 7 days").
  const weekly = new Map(week);
  const add = async (pages: [string, number][], when: PopularPick["when"]) => {
    const busiest = [...pages].sort(
      (a, b) =>
        b[1] - a[1] ||
        (weekly.get(b[0]) ?? 0) - (weekly.get(a[0]) ?? 0) ||
        a[0].localeCompare(b[0]),
    );
    for (const [path, visits] of busiest) {
      if (picks.length >= BOXES) return;
      const p = await pickOf(path, visits, when);
      if (p && !seen.has(p.key)) {
        seen.add(p.key);
        picks.push(p);
      }
    }
  };
  await add(day, "yesterday");
  await add(week, "week");
  await add(POPULAR_SNAPSHOT.pages, "month");
  return picks;
}
