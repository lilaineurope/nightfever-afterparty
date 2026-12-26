import { useRef, useState } from "react";
import { LevelMore, useLevelFit } from "@/components/level-columns";
import { Link } from "@tanstack/react-router";
import { Timestamp } from "@/components/episode-player";
import { EntityLink } from "@/components/entity-link";
import { EntityText } from "@/components/entity-text";
import { CoverFace } from "@/components/cover-face";
import { QuoteName } from "@/components/quote-name";
import { episodePath } from "@/data/episodes";
import { linkToSlug, useLinks } from "@/lib/link-index";
import type { CardView, ClubLibraryView } from "@/lib/card-view";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

type Poster = ClubLibraryView["posters"][number];

/** What a poster was for, when, who made it and who is on it. */
function PosterFacts({ poster, compact = false }: { poster: Poster; compact?: boolean }) {
  return (
    <dl className={compact ? "grid gap-y-0.5 [&_dt]:mt-1.5 [&_dt]:text-[10px] [&_dt]:uppercase [&_dt]:tracking-[0.14em]" : "grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1"}>
      {poster.forWhat && (
        <>
          <dt className="text-[#6b6460]">What</dt>
          <dd className="font-semibold">{poster.forWhat}</dd>
        </>
      )}
      {poster.date && (
        <>
          <dt className="text-[#6b6460]">When</dt>
          <dd className="font-semibold">{poster.date}</dd>
        </>
      )}
      {poster.madeBy.map((m) => (
        <div key={m.name} className="contents">
          <dt className="text-[#6b6460]">{m.role}</dt>
          <dd className="font-semibold">
            <EntityLink name={m.name} className="hover:text-pink" />
          </dd>
        </div>
      ))}
      {poster.onIt.length > 0 && (
        <>
          <dt className="text-[#6b6460]">On it</dt>
          <dd className="font-semibold">
            {poster.onIt.map((n, i) => (
              <span key={n}>
                {i > 0 && ", "}
                <EntityLink name={n} className="hover:text-pink" />
              </span>
            ))}
          </dd>
        </>
      )}
    </dl>
  );
}

/** A poster's short name on the wall: the piece without ", Palladium, <date>". */
const shortName = (p: Poster) =>
  p.piece.split(/, (?=[A-Z][a-z]+(?: [A-Z][a-z]+)*(?:,|$))/)[0]!.replace(/,\s*$/, "");

/** How many posters a wall shows before "Show all". */
const WALL_FIRST = 24;

/** All of a club's posters in straight boxes; a click opens the info box under its row (Lisa, 4 Dec 2026). */
export function PosterWall({
  posters,
  name,
  narrow = false,
  more = false,
  phoneFirst,
}: {
  posters: Poster[];
  name: string;
  narrow?: boolean;
  more?: boolean;
  /** On phones show only this many before "Show all" (night and event pages, Lisa 12 Dec 2026). */
  phoneFirst?: number | undefined;
}) {
  const [open, setOpen] = useState<number | null>(null);
  // A long wall (Area has 100) shows its first rows, then "Show all" (7 Dec 2026).
  const [all, setAll] = useState(false);
  const shown = all || posters.length <= WALL_FIRST ? posters : posters.slice(0, WALL_FIRST);
  const cur = open === null ? undefined : posters[open];
  const phoneCut = !all && !!phoneFirst && posters.length > phoneFirst;
  return (
    <div>
      <p className={h}>{more ? "More posters" : "The posters"}</p>
      <p className="mt-2 font-sans text-sm text-[#6b6460]">
        {posters.length} {more ? "more " : ""}{posters.length === 1 ? "flyer, poster or invitation" : "flyers, posters and invitations"} from{" "}
        {/^the /i.test(name) ? name : `the ${name}`} · click one to see it big
      </p>
      <div className={`poster-wall mt-6 grid grid-cols-2 gap-5 [grid-auto-flow:dense] sm:grid-cols-3 ${narrow ? "" : "md:grid-cols-4 lg:grid-cols-6"}`}>
        {shown.map((p, i) => (
          <div key={p.page} className={phoneCut && i >= phoneFirst! && open !== i ? "contents max-sm:[&>*]:hidden" : "contents"}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
              className={`group flex flex-col border-2 border-[#111] bg-white p-2 text-left shadow-[4px_5px_0_#111] transition-transform hover:-translate-y-0.5 ${open === i ? "outline outline-4 outline-pink" : ""}`}
            >
              <span className="flex aspect-[3/4] items-center justify-center bg-[#f6f3ee]">
                <img
                  src={p.src}
                  alt={p.alt ?? p.piece}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain"
                />
              </span>
              <span className="mt-2 block font-sans text-[12px] font-semibold leading-snug text-[#111] group-hover:text-pink">
                {shortName(p)}
              </span>
              {p.date && (
                <span className="mt-0.5 block font-sans text-[11px] text-[#6b6460]">{p.date}</span>
              )}
            </button>
            {open === i && cur && (
              <figure className={`col-span-full grid gap-5 border-2 border-[#111] bg-white p-4 shadow-[5px_6px_0_#111] ${narrow ? "" : "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"}`}>
                <Link to="/library/art/$slug" params={{ slug: cur.page }} className="block">
                  <img
                    src={cur.src}
                    alt={cur.alt ?? cur.piece}
                    width={cur.w}
                    height={cur.h}
                    decoding="async"
                    className="mx-auto block h-auto max-h-[640px] w-auto max-w-full"
                  />
                </Link>
                <figcaption className="relative font-sans text-[14px] text-[#111]">
                  <button
                    type="button"
                    onClick={() => setOpen(null)}
                    aria-label="Close"
                    className="absolute -right-1 -top-1 h-8 w-8 border-2 border-[#111] bg-white font-bold hover:bg-pink hover:text-white"
                  >
                    &times;
                  </button>
                  <p className="pr-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-pink">
                    {shortName(cur)}
                  </p>
                  <div className="mt-3">
                    <PosterFacts poster={cur} />
                  </div>
                  <span className="mt-3 block text-[11px] text-[#6b6460]">{cur.credit}</span>
                  <Link
                    to="/library/art/$slug"
                    params={{ slug: cur.page }}
                    className="mt-3 inline-block text-sm font-bold text-pink hover:text-[#111]"
                  >
                    See it in the Library &rarr;
                  </Link>
                </figcaption>
              </figure>
            )}
          </div>
        ))}
      </div>
      {(shown.length < posters.length || phoneCut) && (
        <div className={`mt-6 text-center ${shown.length < posters.length ? "" : "sm:hidden"}`}>
          <button
            type="button"
            onClick={() => setAll(true)}
            className="rounded-full border-2 border-[#111] bg-white px-5 py-2 font-sans text-sm font-bold text-[#111] shadow-[3px_4px_0_#111] hover:bg-pink hover:text-white"
          >
            Show all {posters.length}
          </button>
        </div>
      )}
    </div>
  );
}

/** One poster taped up big, with what it was for, who made it and who is on it. */
function PosterFigure({ poster, className = "mt-5", compact = false }: { poster: Poster; className?: string; compact?: boolean }) {
  return (
    <figure
      className={`club-poster relative ${className} border-2 border-[#111] bg-white p-3 shadow-[5px_6px_0_#111]`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/4 h-6 w-24 bg-[rgba(240,230,200,.9)] shadow"
      />
      <Link to="/library/art/$slug" params={{ slug: poster.page }} className="block">
        <img
          src={poster.src}
          alt={poster.alt ?? poster.piece}
          width={poster.w}
          height={poster.h}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </Link>
      <figcaption className="mt-3 font-sans text-[13px] text-[#111]">
        <PosterFacts poster={poster} compact={compact} />
        <span className="mt-2 block text-[11px] text-[#6b6460]">{poster.credit}</span>
        <Link
          to="/library/art/$slug"
          params={{ slug: poster.page }}
          className="mt-2 inline-block text-sm font-bold text-pink hover:text-[#111]"
        >
          See it in the Library &rarr;
        </Link>
      </figcaption>
    </figure>
  );
}

type Entry = NonNullable<ClubLibraryView["reads"][number]["entry"]>;

/** A diary's entry about the club. Short, it shows its first lines and opens the rest on a click (Lisa, 4 Dec 2026,
 *  Palladium: "shorten james's box and make it a click and expand for the rest of the text"). */
function DiaryEntry({ entry, episode, short }: { entry: Entry; episode: string; short: boolean }) {
  const [open, setOpen] = useState(false);
  const long = short && entry.lines.length > 1;
  const cut = long && !open;
  const lines = entry.lines;
  return (
    <div className="club-entry col-span-2">
      <div
        className={cut ? "relative max-h-[36rem] overflow-hidden md:max-h-[88rem]" : undefined}
        style={cut ? { maskImage: "linear-gradient(#000 60%, transparent)", WebkitMaskImage: "linear-gradient(#000 60%, transparent)" } : undefined}
      >
      <p className="club-entry-title">{entry.title}</p>
      {lines.map((l, i) => {
        const same = i > 0 && entry.lines[i - 1]!.who === l.who;
        return (
          <p key={i} className={l.read ? "club-entry-read" : undefined}>
            {!same && <QuoteName who={l.who} episodeId={episode} className="club-entry-who" />}
            {l.read ? <mark className="diary-mark">{l.text}</mark> : l.text}
          </p>
        );
      })}
      </div>
      {long && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="mt-3 inline-block font-sans text-sm font-bold text-pink hover:text-[#111]"
        >
          {open ? "Show less \u2191" : "Read the whole entry \u2193"}
        </button>
      )}
    </div>
  );
}

type Read = ClubLibraryView["reads"][number];

/** The books, diaries and papers a guest ties to the club, each with its ▶ moment; `across` lays them out two to a row. */
function ReadList({ reads, name, side, across = false }: { reads: Read[]; name: string; side: boolean; across?: boolean }) {
  const links = useLinks();
  return (
    <ul className={across ? "mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2" : "mt-5 space-y-5"}>
      {reads.map((r) => (
        <li
          key={`${r.slug}-${r.episode}`}
          className={`grid grid-cols-[96px_minmax(0,1fr)] items-start gap-4 ${across ? "" : "border-b border-border pb-5"}`}
        >
          <Link
            {...linkToSlug(links, r.slug)}
            className="club-read-cv lib-hit block"
            aria-label={r.name}
          >
            <CoverFace d={r.design} />
          </Link>
          <span className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-pink">
              {r.kind}
            </span>
            <Link
              {...linkToSlug(links, r.slug)}
              className="nf-name text-[#111] hover:text-pink"
            >
              {r.name}
            </Link>
            <span className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-xs">
              <Link
                to={episodePath(r.episode as never)}
                className="font-semibold text-gold hover:text-pink"
              >
                {r.code} · {r.guest}
              </Link>
              <Timestamp episodeId={r.episode} time={r.time} />
            </span>
            {!r.entry && (
              <span className="mt-1 block text-sm text-muted-foreground">
                <EntityText text={r.context} self={name} episodeId={r.episode} />
              </span>
            )}
          </span>
          {r.entry && (
            // The whole entry, as told on the show (Lisa, 28 Nov 2026: "lots of space next to the poster").
            <DiaryEntry entry={r.entry} episode={r.episode} short={side} />
          )}
        </li>
      ))}
    </ul>
  );
}

/** "The poster + read about it" (Lisa, 27 Nov 2026, option L2): the club's own flyer or ticket from the Library's Cover art &
 *  posters, taped up big with what it was for and who made it, and beside it the books, diaries and papers a guest ties to
 *  the club, each with its ▶ moment. Either half shows on its own when the other is empty. */
export function ClubLibrary({
  v,
  name,
  slug,
  grid = false,
}: {
  v: ClubLibraryView;
  name: string;
  slug?: string | undefined;
  /** Lay the posters out as on a club page (lead poster + reading, then a poster wall) on a night or event page too
   *  (Lisa, 12 Dec 2026: "reformat library items into a library box so it is not one row down but uses the space more"). */
  grid?: boolean;
}) {
  const [poster, ...more] = v.posters;
  // Every club page (slug given) lays its Library box out like Palladium's (Palladium baseline, Lisa 5 Dec 2026; first
  // built for Palladium 4 Dec 2026): the club's own posters (its ticket and Jukebox picture, else its first poster) taped up
  // big on the left, the reading on the right, every other poster in a "More posters" wall below.
  const wall = (!!slug || grid) && v.posters.length > 0;
  const flagged = wall ? v.posters.filter((p) => p.lead) : [];
  const leads = !wall ? [] : flagged.length ? flagged : v.posters.slice(0, 1);
  const rest = wall ? v.posters.filter((p) => !leads.includes(p)) : [];
  const side = wall && v.reads.length > 0;
  // Club page BASELINE (Lisa, 7 Dec 2026: "merge poster and poster box except when there is an exception like palladium where
  // we have posters next to a diary ... apply to all club pages"; first done for Studio 54 on 6 Dec): with no reading beside
  // them, the club's own poster and all its other posters share ONE wall box, the own poster first. Only a club with a diary
  // or book to read (Palladium) keeps its poster big beside the reading and the "More posters" box below.
  // Night and event pages (grid, Lisa 12 Dec 2026): ONE Library box - the reading two to a row on top, then every poster in
  // the wall, the club's own first. Only a diary entry to read keeps the big poster beside it (as on Palladium).
  const across = grid && !v.reads.some((r) => r.entry);
  const phoneFirst = grid ? 8 : undefined;
  if (wall && (!side || across))
    return (
      <section aria-labelledby="club-library" className="rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111]">
        <h2 id="club-library" className="sr-only">
          {name} in the Library
        </h2>
        {side && (
          <div className="mb-8 border-b-2 border-[#111] pb-6">
            <p className={h}>Read about it</p>
            <ReadList reads={v.reads} name={name} side={false} across />
          </div>
        )}
        <PosterWall posters={[...leads, ...rest]} name={name} narrow={leads.length + rest.length < 4} phoneFirst={phoneFirst} />
      </section>
    );
  return (
    <section
      aria-labelledby="club-library"
      data-level={side ? "" : undefined}
      className={
        side
          ? "grid items-start gap-10 md:grid-cols-[2fr_3fr]"
          : wall
            ? "mx-auto grid w-full max-w-5xl items-start gap-10"
            : poster && v.reads.length > 0
              ? "grid items-start gap-10 md:grid-cols-[5fr_7fr]"
              : "mx-auto w-full max-w-2xl"
      }
    >
      <h2 id="club-library" className="sr-only">
        {name} in the Library
      </h2>
      {wall && leads.length > 0 && (
        <div className={side ? "min-w-0" : "mx-auto w-full max-w-2xl"}>
          <p className={h}>{leads.length > 1 ? "The posters" : "The poster"}</p>
          {/* Stacked, so the diary beside them runs longer (Lisa, 4 Dec 2026: "poster lichtenstein underneath dianne brill"). */}
          <LeadPosters leads={leads} side={side} />
        </div>
      )}
      {poster && !wall && (
        <div>
          <p className={h}>The poster</p>
          <PosterFigure poster={poster} />
          {more.map((m) => (
            <Link
              key={m.page}
              to="/library/art/$slug"
              params={{ slug: m.page }}
              className="group mt-5 flex items-center gap-3 font-sans text-xs text-[#6b6460]"
            >
              <img
                src={m.src}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-14 border border-[#111]"
              />
              <span>
                <b className="text-[#111] group-hover:text-pink">Also in the Library:</b> {m.piece}
                {m.date && !m.piece.includes(m.date.slice(-4)) ? `, ${m.date}` : ""}
              </span>
            </Link>
          ))}
        </div>
      )}
      {v.reads.length > 0 && (
        <div className={side ? "min-w-0" : undefined}>
          <p className={h}>Read about it</p>
          <ReadList reads={v.reads} name={name} side={side} />
        </div>
      )}
      {wall && rest.length > 0 && (
        <section className={`rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111] ${side ? "md:col-span-2" : ""}`}>
          <PosterWall posters={rest} name={name} more narrow={rest.length < 4} phoneFirst={phoneFirst} />
        </section>
      )}
    </section>
  );
}

/** An event page's Library box at the foot (Lisa, 28 Nov 2026: "and a library box"): what was talked about with the event,
 *  then its club venue's poster and reading list, as on a night's page. */
export function EventLibrary({ v, name }: { v: NonNullable<CardView["eventLib"]>; name: string }) {
  return (
    <>
      {v.own && (
        <div>
          <p className={`${h} mb-6 text-center`}>{name} in the Library</p>
          <ClubLibrary v={v.own} name={name} grid />
        </div>
      )}
      {v.venue && (
        <div>
          <p className={`${h} mb-6 text-center`}>{v.venue.name} in the Library</p>
          <ClubLibrary v={v.venue.lib} name={v.venue.name} grid />
        </div>
      )}
    </>
  );
}

/** The club's own big posters beside the reading. Balanced columns (Lisa, 14 Dec 2026; Mudd Club check 16 Dec 2026): when
 *  they run longer than the reading beside them, the ones past its end wait behind "+ N more", which opens them in place. */
function LeadPosters({ leads, side }: { leads: Poster[]; side: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const fit = useLevelFit(ref, leads.length, "figure", { enabled: side && leads.length > 1 });
  const [all, setAll] = useState(false);
  const cut = fit != null && fit < leads.length && !all;
  return (
    <>
      <div ref={ref} className="mt-5 grid items-start gap-8">
        {(cut ? leads.slice(0, fit) : leads).map((p) => (
          <PosterFigure key={p.page} poster={p} className="" compact={side} />
        ))}
      </div>
      {fit != null && fit < leads.length && (
        <LevelMore all={all} hidden={leads.length - fit} onClick={() => setAll((a) => !a)} className="level-more mt-4" />
      )}
    </>
  );
}
