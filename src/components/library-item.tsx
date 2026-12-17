import { Fragment, useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Timestamp } from "@/components/episode-player";
import { EntityLink } from "@/components/entity-link";
import { EntityText } from "@/components/entity-text";
import { VideoScreen } from "@/components/video-screen";
import { FanSuggestions } from "@/components/fan-suggestions";
import { episodePath } from "@/data/episodes";

/** A film chapter's time in the one time-code style: always the full 00:12:34 (baseline v3, 4 Dec 2026). */
const fullTime = (t: string) => {
  const p = t.split(":").map((x) => x.padStart(2, "0"));
  while (p.length < 3) p.unshift("00");
  return p.join(":");
};
import { linkToSlug, useLinks } from "@/lib/link-index";
import { showsReadMore } from "@/lib/link-label";
import type { AlsoOn, ShelfMate, StoryView, DroppedBy as DroppedByT, LibraryItemView, Trailer } from "@/lib/library-item";
import { PUB_SHELVES } from "@/lib/library-item";
import { QuoteName } from "@/components/quote-name";
import { CoverFace } from "@/components/cover-face";
import { RemoteEntityBox } from "@/components/remote-entity-box";
import { NamePile } from "@/components/name-pile";
import type { SceneEvent } from "@/data/scene";
import type { CardView } from "@/lib/card-view";
import { TellMe } from "@/components/tell-me";
type Faces = CardView["faces"];

// Library item pages (Lisa, 21 Nov 2026 - "yes to everything"): the extra boxes a book, magazine, newspaper, column, diary,
// film or TV card gets under its header - who dropped it (their polaroids), what the guests said about it, the trailer
// Jukebox, its connections, "Find me, borrow me" (WorldCat, Libris, our own Stockholm check), "Find me, buy me" and the other
// Library items from the same Afterparties. The cover and the facts sit in the header (src/routes/explore.$slug.tsx).
// Outside links: only the find/borrow/buy boxes link out (Lisa asked for them), each says where it goes (↗).

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/** Who dropped it: each Afterparty that names it - the guest's polaroid, what was said and the moment to play. It replaces the
 *  card's plain "In the episodes" list on Library item pages (Lisa, 21 Nov 2026: one lonely polaroid looked too messy). */
// Front page (Lisa, 22 Nov 2026, mockup A): the boxes are dealt into up to three columns that end about level, with a rule
// between them like a newspaper front page - nine show before "Show all".
const DROPPED_SHOWN = 9;
// Lisa, 21 Nov 2026 ("if we have situations like this - merge the box, do it for all library pages"): a guest who dropped it
// and is also quoted gets one box - their quote sits inside their "Who dropped it" box, not on a separate quote wall.
// Guests with a quote come first, so their words are above the fold.
const quotesOf = (v: LibraryItemView, episodeId: string) => v.quotes.filter((q) => q.episodeId === episodeId);
/** Deal the boxes into columns by a rough height (lines of text at a column's width), so the columns end about level. Each
 *  box keeps its place in the list (`at`), so a phone - one column - shows them in the original order. */
function dealColumns(list: DroppedByT[], n: number, quoteLen: (id: string) => number): { d: DroppedByT; at: number }[][] {
  const cols: { d: DroppedByT; at: number }[][] = Array.from({ length: Math.min(n, list.length) }, () => []);
  const tall = cols.map(() => 0);
  const lines = (chars: number, perLine: number) => (chars ? Math.ceil(chars / perLine) : 0);
  list.forEach((d, at) => {
    const est = 110 + (d.guest.length > 16 ? 20 : 0) + lines(quoteLen(d.episodeId), 30) * 22 + d.said.reduce((t, m) => t + lines(m.text.length + 9, 38) * 18, 0);
    const i = tall.indexOf(Math.min(...tall));
    cols[i]!.push({ d, at });
    tall[i]! += Math.max(est, 140) + 22;
  });
  return cols;
}
/** "Also on the site" entries that fill the empty columns of a short "Who dropped it" wall (Lisa, 12 Dec 2026, Pop Tart: "add
 *  this next to 'dropped it'" - Rattazzi's, where Cherry read from it). One per free column; the rest stay in the box below. */
const besideDrops = (v: LibraryItemView): AlsoOn[] =>
  v.dropped.length > 0 && v.dropped.length < 3 ? v.alsoOn.slice(0, 3 - v.dropped.length) : [];
function DroppedBy({ v, name, beside, events = [], faces, story, mates = true, conn = false, who = false, sources }: { v: LibraryItemView; name: string; beside: AlsoOn[]; events?: SceneEvent[]; faces?: Faces | undefined; story?: ReactNode; mates?: boolean; conn?: boolean; who?: boolean; sources?: string[] | undefined }) {
  const [all, setAll] = useState(false);
  const links = useLinks();
  if (v.dropped.length === 0) return null;
  const ordered = [...v.dropped].sort((a, b) => Number(quotesOf(v, b.episodeId).length > 0) - Number(quotesOf(v, a.episodeId).length > 0));
  const shown = all ? ordered : ordered.slice(0, DROPPED_SHOWN);
  // Each "Also mentioned" item sits in the box of the first guest whose AFTERPARTY dropped it too.
  const matesOf = new Map<string, ShelfMate[]>();
  // Lisa, 12 Dec 2026 (Pop Tart: "move Rattazzi's and connections underneath Cherry Vanilla, move 1988 and 1984 to the
  // middle, and also mentioned to the right top column"): with one drop the wall is three lanes - the drop with what sits
  // beside it and the connections, then the story and timeline, then "Also mentioned".
  const lanes = shown.length === 1;
  for (const m of mates && !lanes ? v.shelfMates : []) {
    const d = ordered.find((x) => m.eps.includes(x.short));
    if (d) matesOf.set(d.episodeId, [...(matesOf.get(d.episodeId) ?? []), m]);
  }
  const cols = dealColumns(shown, 3, (id) => quotesOf(v, id).reduce((t, q) => t + q.quote.length + 9, 0) + (matesOf.get(id)?.length ?? 0) * 120);
  // Lisa, 12 Dec 2026 (City Poet, Pop Tart): "who dropped it and on the scene timeline should be merged" - the scene
  // events are cards in this wall: in the free columns first, otherwise under the shortest column (the last ones).
  // A name that already has its drop box here is not boxed again under the event.
  const guests = new Set(v.dropped.map((d) => d.guest));
  // Lisa, 12 Dec 2026 (City Poet: "this feels like double-up. merge and clean up"): the book's own release event ("Brad
  // Gooch: Publishes City Poet") only repeats the name card and the story, so it goes; the story text itself is a card here.
  const esc = name.replace(/\s*\(.*\)$/, "").replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
  const self = new RegExp("\\b" + esc + "\\b", "i");
  events = events.filter((ev) => !self.test(ev.title));
  const eventCard = (ev: SceneEvent, at: number) => {
    const names = [...ev.people.map((p) => links.cardForSlug(p)?.name ?? p), ...ev.figures].filter((n) => !guests.has(n));
    return (
      <li key={`event-${ev.id}`} className="lit-drop lit-drop-also lit-drop-event" style={{ order: at }}>
        <div className="min-w-0">
          <p className="lit-drop-kicker">
            {ev.when}
            {ev.place && <> · <EntityLink name={ev.place.split(",")[0]!}>{ev.place}</EntityLink></>}
          </p>
          <p className="lit-drop-who">{ev.title}</p>
          <p className="lit-drop-said"><EntityText text={ev.text} self={name} /></p>
          {names.length > 0 && <NamePile names={names} faces={faces} boxes uniform />}
        </div>
      </li>
    );
  };
  const free = Math.max(0, 3 - cols.length - beside.length);
  let extra: ReactNode[][] = beside.map((a, i) => [
    <li key={`beside-${a.slug}`} className="lit-drop lit-drop-also" style={{ order: shown.length + i }}>
      <div className="min-w-0">
        <EntityLink name={a.slug} className="lit-drop-who">{a.name}</EntityLink>
        {a.why && <p className="lit-drop-said"><EntityText text={a.why} self={name} /></p>}
        {a.episodeId && (
          <p className="lit-drop-line">
            <Link to={episodePath(a.episodeId as never)} className="lit-story-link">{a.short}</Link>
            {a.time && <> <Timestamp episodeId={a.episodeId} time={a.time} /></>}
          </p>
        )}
      </div>
    </li>,
  ]);
  // Lisa, 12 Dec 2026 (Pop Tart: "move connections underneath Rattazzi's"): a short Connections list joins the wall,
  // under the entry beside the drops - or as the first card of a free column.
  const connCard = conn ? <li key="conn" className="lit-drop lit-drop-also" style={{ order: shown.length + beside.length }}><div className="min-w-0"><Connections v={v} inWall /></div></li> : null;
  if (connCard && extra.length) extra[0]!.push(connCard);
  const cards: ReactNode[] = [
    ...(connCard && !extra.length ? [connCard] : []),
    ...(story ? [<li key="story" className="lit-drop lit-drop-also lit-drop-story" style={{ order: shown.length + beside.length }}><div className="min-w-0">{story}</div></li>] : []),
    ...events.map((ev, i) => eventCard(ev, shown.length + beside.length + 1 + i)),
  ];
  let evCols: ReactNode[][] = Array.from({ length: Math.min(free, cards.length) }, () => []);
  const tail: ReactNode[] = [];
  cards.forEach((card, i) => {
    if (evCols.length) evCols[i % evCols.length]!.push(card);
    else tail.push(card);
  });
  // No free column: the events go under the last (shortest) columns - the beside entries first, else the drop columns.
  let dropTail: ReactNode[][] = cols.map(() => []);
  tail.forEach((card, i) => {
    if (extra.length) extra[extra.length - 1 - (i % extra.length)]!.push(card);
    else dropTail[cols.length - 1 - (i % cols.length)]!.push(card);
  });
  if (lanes) {
    const laneMates = mates ? v.shelfMates : [];
    // Lisa, 12 Dec 2026 (Nightbirds: "move who made me underneath who dropped it"): the credits join the left lane too.
    const whoCard = who ? <li key="who" className="lit-drop lit-drop-also" style={{ order: shown.length + beside.length }}><div className="min-w-0"><WhoMadeMe v={v} name={name} inWall /></div></li> : null;
    dropTail = [[...extra.flat(), ...(connCard && !extra.length ? [connCard] : []), ...(whoCard ? [whoCard] : [])]];
    const middle = cards.filter((c) => c !== connCard);
    evCols = [
      ...(middle.length ? [middle] : []),
      ...(laneMates.length ? [[<li key="mates" className="lit-drop lit-drop-also lit-drop-matescol" style={{ order: 900 }}><div className="min-w-0"><DropMates mates={laneMates} /></div></li>]] : []),
    ];
    extra = [];
  }
  const nCols = cols.length + extra.length + evCols.length;
  return (
    <section aria-labelledby="dropped-by">
      <h2 id="dropped-by" className={h}>Who dropped it</h2>
      <div className={`lit-wall lit-wall-${nCols} mt-5`}>
        {cols.map((col, ci) => (
          <ul key={ci} className="lit-wall-col">
            {col.map(({ d, at }) => (
              <li key={d.episodeId} className="lit-drop" style={{ order: at }}>
                <Link to={episodePath(d.episodeId as never)} className="lit-pol" aria-label={`${d.guest}, ${d.short}`}>
                  {d.polaroid ? <img src={d.polaroid} alt="" width={240} height={240} loading="lazy" decoding="async" /> : <span className="lit-pol-blank">{d.short}</span>}
                </Link>
                <div className="min-w-0">
                  <Link to={episodePath(d.episodeId as never)} className="lit-drop-who">{d.guest}</Link>
                  <p className="lit-drop-line">
                    {d.short}
                    {d.mentions > 1 && <> · {d.mentions} mentions</>}
                  </p>
                  {quotesOf(v, d.episodeId).map((q) => (
                    <blockquote key={q.time} className="lit-drop-quote">
                      {q.quote} <Timestamp episodeId={q.episodeId} time={q.time} />
                    </blockquote>
                  ))}
                  {d.said.map((m, i) => (
                    <p key={i} className="lit-drop-said">
                      {m.time && m.time !== "On camera" && <><Timestamp episodeId={d.episodeId} time={m.time} />{" "}</>}
                      <EntityText text={m.text} self={name} />
                    </p>
                  ))}
                </div>
                <DropMates mates={matesOf.get(d.episodeId) ?? []} />
              </li>
            ))}
            {dropTail[ci]}
            {/* Lisa, 12 Dec 2026 (City Poet: "move the little writing to the left column"): the story's sources sit
                under the drops in the first column. */}
            {ci === 0 && sources && sources.length > 0 && (
              <li className="lit-drop-src" style={{ order: 999 }}><p className="lit-story-sources">Sources: {sources.join(" · ")}</p></li>
            )}
          </ul>
        ))}
        {[...extra, ...evCols].map((col, i) => (
          <ul key={`extra-${i}`} className="lit-wall-col">{col}</ul>
        ))}
      </div>
      {v.dropped.length > DROPPED_SHOWN && (
        <button type="button" className="lit-more" onClick={() => setAll((a) => !a)} aria-expanded={all}>
          {all ? "Show fewer" : `Show all ${v.dropped.length} AFTERPARTIES`}
        </button>
      )}
    </section>
  );
}

/** A book no guest has dropped yet (src/data/written-by.ts, Lisa 22 Nov 2026): instead of "Who dropped it", where its writer
 *  comes up on the show - each line like every other "In the episodes" list: "S6E3 · Guest" opens the AFTERPARTY (black to
 *  pink), the yellow time plays the episode from that moment, what was said underneath. */
const WRITER_SHOWN = 9;
function WriterOnShow({ v }: { v: LibraryItemView }) {
  const [all, setAll] = useState(false);
  const w = v.writer;
  if (!w) return null;
  const shown = all ? w.moments : w.moments.slice(0, WRITER_SHOWN);
  const who = w.episodeId ? (
    <Link to={episodePath(w.episodeId as never)} className="lit-drop-who">{w.name}</Link>
  ) : w.slug ? (
    <Link to="/explore/$slug" params={{ slug: w.slug }} className="lit-drop-who">{w.name}</Link>
  ) : (
    <span className="lit-drop-who">{w.name}</span>
  );
  return (
    <section aria-labelledby="writer-on-show">
      <h2 id="writer-on-show" className={h}>Not dropped on the show yet</h2>
      <div className="lit-writer mt-5">
        {w.polaroid && <img src={w.polaroid} alt="" width={240} height={240} loading="lazy" decoding="async" className="lit-writer-pol" />}
        <div className="min-w-0">
          <p className="lit-drop-line">{w.role === "Photographs" ? "Photographed by" : w.role === "Edited it" ? "Edited by" : "Written by"}</p>
          {who}
          {w.about && (
            // A book about someone on the site (Lisa, 14 Dec 2026, books about Leigh Bowery): the moments are theirs.
            <>
              <p className="lit-drop-line">about</p>
              {w.about.episodeId ? (
                <Link to={episodePath(w.about.episodeId as never)} className="lit-drop-who">{w.about.name}</Link>
              ) : (
                <Link to="/explore/$slug" params={{ slug: w.about.slug }} className="lit-drop-who">{w.about.name}</Link>
              )}
            </>
          )}
          <p className="lit-drop-line">
            {w.about && w.moments.length > 0
              ? <>who comes up in {new Set(w.moments.map((m) => m.episodeId)).size} Afterpart{new Set(w.moments.map((m) => m.episodeId)).size === 1 ? "y" : "ies"}:</>
              : w.moments.length > 0
              ? <>comes up in {new Set(w.moments.map((m) => m.episodeId)).size} Afterpart{new Set(w.moments.map((m) => m.episodeId)).size === 1 ? "y" : "ies"}:</>
              : <>No guest has talked about this book or its writer yet.</>}
          </p>
        </div>
      </div>
      {shown.length > 0 && (
        <ul className="lit-writer-lines mt-4">
          {shown.map((m) => (
            <li key={m.episodeId + m.time}>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <Link to={episodePath(m.episodeId as never)} className="font-semibold text-[#111] transition-colors hover:text-pink focus-visible:text-pink">
                  {m.short} · {m.guest}
                </Link>
                {m.time && m.time !== "On camera" && <Timestamp episodeId={m.episodeId} time={m.time} className="text-xs" />}
              </div>
              {m.context && <p className="mt-0.5"><EntityText text={m.context} episodeId={m.episodeId} /></p>}
            </li>
          ))}
        </ul>
      )}
      {w.moments.length > WRITER_SHOWN && (
        <button type="button" className="lit-more" onClick={() => setAll((a) => !a)} aria-expanded={all}>
          {all ? "Show fewer" : `Show all ${w.moments.length} moments`}
        </button>
      )}
    </section>
  );
}

/** What the guests said about it: their own words, each with their polaroid and the moment (src/data/item-quotes.ts). */
function GuestQuotes({ v }: { v: LibraryItemView }) {
  // Quotes from a guest who dropped it already sit in their "Who dropped it" box.
  const dropped = new Set(v.dropped.map((d) => d.episodeId));
  const quotes = v.quotes.filter((q) => !dropped.has(q.episodeId));
  if (quotes.length === 0) return null;
  return (
    <section aria-labelledby="guest-quotes">
      <h2 id="guest-quotes" className={h}>What the guests said about it</h2>
      <ul className="lit-quotes mt-5">
        {quotes.map((q) => (
          <li key={q.episodeId + q.time} className="lit-quote">
            <blockquote>{q.quote}</blockquote>
            <p className="lit-quote-who">
              {q.polaroid && <img src={q.polaroid} alt="" width={240} height={240} loading="lazy" decoding="async" />}
              <span>
                <QuoteName who={q.who} episodeId={q.episodeId} className="font-semibold" />
                <br />
                {q.short} · <Timestamp episodeId={q.episodeId} time={q.time} />
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Who made me" (Lisa, 21 Nov 2026): the publishing team behind a book - author and publisher from the stocktake, and the
 *  other roles (editor, photographer, foreword, designer, distributor...) only where src/data/book-credits.ts confirms them.
 *  For a magazine or newspaper it is the masthead: who founded it, and the guests and people on the site who worked there,
 *  in their own words on the show (src/data/publication-facts.ts). */
function hasWhoMadeMe(v: LibraryItemView): boolean {
  // Book baseline rule 1 (Lisa, 12 Dec 2026): writer, publisher, year and ISBN sit on the name card only, so a book's box
  // shows only when there are more names (editor, photographer, foreword...).
  if (v.shelf === "books") return v.credits.length > 0;
  return (v.press?.team.length ?? 0) > 0;
}
function WhoMadeMe({ v, name, inWall = false }: { v: LibraryItemView; name: string; inWall?: boolean }) {
  const links = useLinks();
  if (!hasWhoMadeMe(v)) return null;
  const chip = (n: { name: string; slug?: string | undefined }) =>
    n.slug ? <Link key={n.name} {...linkToSlug(links, n.slug)} className="diary-chip">{n.name} →</Link> : <span key={n.name}>{n.name}</span>;
  const rows: { role: string; body: React.ReactNode; key: string }[] = [];
  const p = v.press;
  if (v.shelf === "books") {
    for (const c of v.credits) rows.push({ key: c.role + c.name, role: c.role, body: chip(c) });
  } else if (p) {
    // Who founded it and when sit on the name card in the header (src/routes/explore.$slug.tsx) - here only the people.
    for (const t of p.team)
      rows.push({
        key: t.role + t.name,
        role: t.role,
        body: (
          <>
            {chip(t)}
            {(t.note || t.short) && (
              <span className="lit-credit-note">
                {t.note}
                {t.note && t.short ? " · " : ""}
                {t.short && t.episodeId && <>{t.short}{t.time && <> <Timestamp episodeId={t.episodeId} time={t.time} /></>}</>}
              </span>
            )}
          </>
        ),
      });
  }
  return (
    <section className={inWall ? "lit-wall-conn lit-made-by" : "lit-box lit-made-by"} aria-labelledby="who-made-me">
      {inWall ? <p id="who-made-me" className="lit-drop-kicker">Who made me</p> : <h2 id="who-made-me" className={h}>Who made me</h2>}
      <dl className="lit-credits mt-4">
        {rows.map((r) => (
          <div key={r.key}>
            <dt>{r.role}</dt>
            <dd>{r.body}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-muted-foreground">
        {v.shelf === "books"
          ? <>Only the names we could confirm from the book and its library records. Know who else worked on it - the editor, the photographer, the designer? <TellMe about="Who else worked on it" />.</>
          : <>In the guests&rsquo; own words on the show. Worked there yourself? <TellMe about="Who worked on it" />.</>}
      </p>
    </section>
  );
}

/** The issues they talk about (Lisa, 21 Nov 2026): every real issue or cover a guest names on the show, as a typed cover with
 *  its cover line, the guest who told it and a search for that exact issue. */
function IssueShelf({ v, name }: { v: LibraryItemView; name: string }) {
  const issues = v.press?.issues ?? [];
  if (issues.length === 0) return null;
  const mast = name.replace(/\s*\(.*\)$/, "").replace(/\s+magazine$/i, "");
  return (
    <section aria-labelledby="issues">
      <h2 id="issues" className={h}>The issues they talk about</h2>
      <ul className="lit-issues mt-5">
        {issues.map((i) => (
          <li key={i.what} className="lit-issue">
            {i.page ? (
              // Its own issue page (Lisa, 22 Nov 2026): the real cover there, the typed card links to it.
              <Link to="/issues/$slug" params={{ slug: i.page }} className={`lit-issue-cover lit-typed-${v.shelf} lit-issue-link`} aria-label={`${mast}, ${i.date ?? ""}: ${i.what} - its own page`}>
                <span className="lit-issue-mast">{mast}</span>
                {i.date && <span className="lit-issue-date">{i.date}</span>}
                <span className="lit-issue-line">{i.what}</span>
                <span className="lit-issue-open">The whole story &rarr;</span>
              </Link>
            ) : (
              <div className={`lit-issue-cover lit-typed-${v.shelf}`}>
                <span className="lit-issue-mast">{mast}</span>
                {i.date && <span className="lit-issue-date">{i.date}</span>}
                <span className="lit-issue-line">{i.what}</span>
              </div>
            )}
            <p className="lit-issue-who">
              {i.polaroid && <img src={i.polaroid} alt="" width={240} height={240} loading="lazy" decoding="async" />}
              <span>
                <Link to={episodePath(i.episodeId as never)} className="font-semibold text-gold hover:text-pink">{i.guest}</Link>
                <br />
                {i.short} <Timestamp episodeId={i.episodeId} time={i.time} />
              </span>
            </p>
            {v.press?.buy && <a {...out} className="lit-issue-find" href={`https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(i.search)}`}>Find this issue on eBay ↗</a>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The trailer Jukebox: a jukebox cabinet that plays the trailers from our AFTERPARTY YouTube playlists - screen on the left,
 *  the track list on the right, the full width of the page (Front page, 22 Nov 2026). Only shows when there is a trailer;
 *  nothing loads from YouTube until a visitor presses play. */
export function TrailerJukebox({ trailers, name }: { trailers: Trailer[]; name: string }) {
  const [now, setNow] = useState<Trailer | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const list = trailers.filter((t) => !failed.includes(t.id));
  if (list.length === 0) return null;
  const pick = list[0]!;
  const writerBox = list.every((t) => t.kind === "writer");
  const guestBox = writerBox || list.every((t) => t.kind === "guest");
  // No trailer, but the show's own clip (Lisa, 22 Nov 2026: Candied Camera): "Watch the clip".
  const clipBox = !guestBox && list.every((t) => t.kind === "clip" || t.kind === "guest");
  // A film about the book or magazine plays first (Lisa, 22 Nov 2026: Edie: Girl on Fire on the Edie page): "On film".
  const filmBox = pick.kind === "about";
  const showing = now ?? pick;
  const next = (from: Trailer) => {
    const i = list.findIndex((t) => t.id === from.id);
    setNow(list[i + 1] ?? null);
  };
  return (
    <section aria-labelledby="trailer-jukebox">
      <h2 id="trailer-jukebox" className={h}>{filmBox ? "On film" : writerBox ? "From the writer's Jukebox" : guestBox ? "From the guest's Jukebox" : clipBox ? "Watch the clip" : "Watch the trailer"}</h2>
      <div className="lit-jbx mt-6">
        <div className="lit-jbx-l">
        <p className="lit-jbx-kicker">The Night Fever</p>
        <p className="lit-jbx-title">{filmBox ? <>On fil<b>m</b></> : guestBox ? <>Juke<b>box</b></> : clipBox ? <>Cl<b>ip</b></> : <>Trail<b>er</b></>}</p>
        <div className="lit-jbx-screen">
          {now ? (
            <VideoScreen vid={now.id} title={now.title} onEnd={() => next(now)} onFail={() => { setFailed((f) => [...f, now.id]); next(now); }} />
          ) : (
            <button type="button" className="lit-jbx-press" onClick={() => setNow(pick)} aria-label={`Play ${pick.kind === "guest" || pick.kind === "writer" || pick.kind === "about" ? "the video" : pick.kind === "clip" ? "the clip" : "the trailer"}: ${pick.title}`}>
              <span className="lit-jbx-k">{pick.kind === "writer" ? "The writer" : pick.kind === "guest" ? `${pick.short} · who dropped it` : pick.kind === "about" ? "Watch first" : pick.kind === "clip" ? "The clip" : pick.label === name ? "The trailer" : "From page to screen"}</span>
              <span className="lit-jbx-play" aria-hidden>▶</span>
              <span className="lit-jbx-nm">{pick.kind === "about" ? pick.title : pick.label}</span>
              <span className="lit-jbx-sm">{pick.line ?? `From our ${pick.short} AFTERPARTY playlist`}</span>
            </button>
          )}
        </div>
        </div>
        <div className="lit-jbx-r">
        {list.length > 1 && (
          <ol className="lit-jbx-sel">
            {list.map((t) => (
              <li key={t.id}>
                <button type="button" aria-pressed={showing.id === t.id && !!now} onClick={() => setNow(t)}>
                  <i aria-hidden>{showing.id === t.id && !!now ? "♫" : "▶"}</i>
                  <span>{t.kind === "guest" || t.kind === "writer" ? `${t.label}: ${t.title}` : t.title}</span>
                </button>
              </li>
            ))}
          </ol>
        )}
        {list.length === 1 && (
          // One video: the right side says what is on and opens that Afterparty's whole Jukebox.
          <div className="lit-jbx-info">
            <p className="lit-jbx-k">{pick.kind === "guest" ? "From the guest's Jukebox" : pick.kind === "clip" ? "The clip" : pick.kind === "about" ? "On film" : "The trailer"}</p>
            <p className="lit-jbx-info-nm">{pick.title}</p>
            <p className="lit-jbx-sm">{pick.line ?? `From our ${pick.short} AFTERPARTY playlist`}</p>
            {!pick.link && <Link to="/jukebox" search={{ afterparty: pick.episodeId }} className="lit-jbx-open">Turn on the {pick.short} AFTERPARTY Jukebox &rarr;</Link>}
          </div>
        )}
        {/* The film on WOW (src/data/films-about.ts): the one outside link the box may show (showsReadMore). */}
        {[...new Map(list.filter((t) => t.link && showsReadMore(t.link.url)).map((t) => [t.link!.url, t.link!])).values()].map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="lit-jbx-open lit-jbx-wow">{l.text} &rarr;</a>
        ))}
        <p className="lit-jbx-fine">Plays from YouTube, loaded only when you press ▶ - same as the Jukebox.</p>
        </div>
        <div className="lit-jbx-grille" aria-hidden />
      </div>
    </section>
  );
}

function Connections({ v, inWall = false }: { v: LibraryItemView; inWall?: boolean }) {
  const links = useLinks();
  if (v.connections.length === 0) return null;
  const title = v.connections.some((c) => c.label === "On screen" || c.label === "The book") ? "From page to screen" : "Connections";
  return (
    <section className={inWall ? "lit-wall-conn" : "lit-box"} aria-labelledby="connections">
      {inWall ? <p id="connections" className="lit-drop-kicker">{title}</p> : <h2 id="connections" className={h}>{title}</h2>}
      <ul className="mt-4 space-y-3">
        {v.connections.map((c, i) => (
          <li key={c.slug} className="flex items-center gap-3">
            {c.cover ? <img src={c.cover} alt="" className="lit-conn-cover" loading="lazy" decoding="async" /> : null}
            <span className="text-sm">
              {/* The label once for a run of the same kind (Lisa, 12 Dec 2026: "Also by Brad Gooch" once, not seven times). */}
              {v.connections[i - 1]?.label !== c.label && <span className="mr-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</span>}
              <Link {...linkToSlug(links, c.slug)} className="diary-chip">{c.name} →</Link>
              {c.note && <span className="mt-1 block text-xs text-muted-foreground">{c.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---- Where the visitor is (Lisa, 21 Nov 2026: "can we just do a near me and then get the location from the browser?" - for
// both find boxes). Before anyone presses anything: a quiet guess from the browser's own clock and language. "Near me" asks
// the browser for its location; the position is only used right here, in the visitor's browser, to work out the country
// (rough outlines below) - it is never sent anywhere or stored. Only the country is remembered (localStorage "nf-place";
// Privacy Policy). ----
type Place = "se" | "uk" | "us" | "world";
const PLACE_LABEL: Record<Place, string> = { se: "Sweden", uk: "the UK", us: "the USA", world: "worldwide" };
function guessPlace(): Place {
  try {
    const saved = window.localStorage.getItem("nf-place");
    if (saved && saved in PLACE_LABEL) return saved as Place;
  } catch {
    /* storage blocked: guess again */
  }
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (tz === "Europe/Stockholm") return "se";
  if (tz === "Europe/London") return "uk";
  if (tz.startsWith("America/") && /-US$/i.test(navigator.language)) return "us";
  return "world";
}
// Rough country outlines as [lat, lon] corners - good enough to pick a shop list, never shown or sent.
const OUTLINES: [Place, [number, number][]][] = [
  ["se", [[55.3, 12.9], [56.2, 12.4], [57.7, 11.7], [59.1, 11.1], [61.0, 12.3], [63.9, 12.0], [65.6, 14.5], [68.4, 17.8], [69.1, 20.6], [68.5, 22.4], [65.9, 24.2], [63.5, 20.0], [62.0, 17.6], [60.6, 17.6], [59.9, 19.2], [57.9, 19.3], [56.1, 16.6], [55.3, 14.4]]],
  ["uk", [[49.9, -5.8], [50.6, 1.4], [51.4, 1.8], [53.0, 1.8], [55.8, -1.6], [58.7, -2.8], [60.9, -0.8], [58.7, -7.6], [55.3, -8.2], [54.0, -8.2], [54.2, -5.4], [51.6, -5.3]]],
  ["us", [[48.9, -124.8], [42.0, -124.4], [32.5, -117.1], [31.3, -111.0], [31.8, -106.5], [29.6, -104.4], [25.9, -97.1], [29.1, -89.2], [30.2, -85.0], [24.5, -81.8], [25.2, -80.1], [26.9, -79.9], [35.2, -75.5], [41.2, -69.9], [44.8, -66.9], [47.4, -68.2], [45.0, -71.5], [45.0, -74.7], [43.6, -79.2], [42.3, -83.1], [46.5, -84.4], [48.0, -89.6], [49.0, -95.2], [49.0, -123.0]]],
  ["us", [[71.4, -156.8], [69.6, -141.0], [60.0, -141.0], [54.6, -130.0], [51.2, -179.0], [65.6, -168.1]]],
  ["us", [[22.3, -160.3], [22.3, -154.6], [18.8, -154.6], [18.8, -160.3]]],
];
function inside(lat: number, lon: number, poly: [number, number][]): boolean {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ai, oi] = poly[i]!;
    const [aj, oj] = poly[j]!;
    if (oi > lon !== oj > lon && lat < ((aj - ai) * (lon - oi)) / (oj - oi) + ai) hit = !hit;
  }
  return hit;
}
const placeAt = (lat: number, lon: number): Place => OUTLINES.find(([, poly]) => inside(lat, lon, poly))?.[0] ?? "world";

type Here = { place: Place; state: "guess" | "asking" | "found" | "no" };
function usePlace(): [Here, () => void] {
  const [here, setHere] = useState<Here>({ place: "world", state: "guess" });
  useEffect(() => setHere({ place: guessPlace(), state: "guess" }), []);
  const nearMe = () => {
    if (!("geolocation" in navigator)) return setHere((h) => ({ ...h, state: "no" }));
    setHere((h) => ({ ...h, state: "asking" }));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const place = placeAt(pos.coords.latitude, pos.coords.longitude);
        setHere({ place, state: "found" });
        try {
          window.localStorage.setItem("nf-place", place);
        } catch {
          /* not remembered */
        }
      },
      () => setHere((h) => ({ ...h, state: "no" })),
      { enableHighAccuracy: false, maximumAge: 86_400_000, timeout: 15_000 },
    );
  };
  return [here, nearMe];
}
/** The "Near me" button both find boxes share. */
function NearMe({ here, onAsk }: { here: Here; onAsk: () => void }) {
  return (
    <div className="lit-near">
      <button type="button" onClick={onAsk} className="lit-near-btn" disabled={here.state === "asking"}>
        <span aria-hidden>📍</span> {here.state === "asking" ? "Finding you…" : "Near me"}
      </button>
      <span className="lit-near-now" aria-live="polite">
        {here.state === "found"
          ? here.place === "world" ? <>Found you - showing worldwide</> : <>Found you in {PLACE_LABEL[here.place]}</>
          : <>{here.state === "no" ? "No location - showing " : "Showing "}{here.place === "world" ? "worldwide" : `for ${PLACE_LABEL[here.place]}`}</>}
      </span>
    </div>
  );
}
const out = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Find me, borrow me (Lisa, 21 Nov 2026): WorldCat's libraries near you, every Swedish library through Libris, and our own Stockholm check. */
function FindBorrow({ v, here, onAsk }: { v: LibraryItemView; here: Here; onAsk: () => void }) {
  const f = v.find;
  if (!f) return null;
  const q = f.isbn ?? f.query;
  const s = v.facts?.stockholm;
  const place = here.place;
  return (
    <section className="lit-box" aria-labelledby="find-borrow">
      <h2 id="find-borrow" className={h}>Find me, borrow me</h2>
      <NearMe here={here} onAsk={onAsk} />
      <a {...out} className="lit-btn lit-btn-pink" href={`https://search.worldcat.org/search?q=${encodeURIComponent(f.isbn ? `bn:${f.isbn}` : f.query)}`}>Find it in a library near you ↗</a>
      {place === "se" && <a {...out} className="lit-btn" href={`https://libris.kb.se/find?_q=${encodeURIComponent(q)}`}>Search all Swedish libraries (Libris) ↗</a>}
      {place === "se" && s && (
        <>
          <h3 className="lit-sub">Checked in Stockholm</h3>
          <dl className="lit-libs">
            <dt>Kulturhuset (Kulturbiblioteket)</dt><dd className={s.kulturhuset ? "lit-yes" : undefined}>{s.kulturhuset ? "on the shelf" : "not yet"}</dd>
            <dt>Dieselverkstaden</dt><dd className={s.dieselverkstaden ? "lit-yes" : undefined}>{s.dieselverkstaden ? "on the shelf" : "not yet"}</dd>
            <dt>Rest of Stockholm county</dt><dd className={s.other ? "lit-yes" : undefined}>{s.other ?? "none found"}</dd>
          </dl>
          <p className="lit-note">
            {s.asked && <>The AFTERPARTY has asked a Stockholm library to buy it. </>}
            {v.facts?.checked && <>Checked {new Date(v.facts.checked).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}.</>}
          </p>
        </>
      )}
      <p className="lit-thanks">♥ Thank you to WorldCat, the world&rsquo;s library catalogue, for finding the libraries near you.</p>
    </section>
  );
}

/** Find me, buy me: bookshops for where you are (Bookshop.org supports local bookshops in the US and UK), and secondhand
 *  copies. For a magazine or newspaper: back issues - eBay (the local eBay), Tradera in Sweden, AbeBooks and Etsy. */
function BuyMe({ v, here, onAsk }: { v: LibraryItemView; here: Here; onAsk: () => void }) {
  const f = v.find;
  const back = v.press?.buy;
  if (!f && !back) return null;
  const place = here.place;
  const shops: { name: string; note: string; href: string }[] = [];
  if (f) {
    const q = encodeURIComponent(f.isbn ?? f.query);
    if (f.inPrint !== false) {
      if (place === "se") {
        shops.push({ name: "Adlibris", note: "new", href: `https://www.adlibris.com/se/sok?q=${q}` });
        shops.push({ name: "Bokus", note: "new", href: `https://www.bokus.com/cgi-bin/product_search.cgi?search_word=${q}` });
      } else if (place === "uk") shops.push({ name: "Bookshop.org", note: "new, supports local bookshops", href: `https://uk.bookshop.org/search?keywords=${q}` });
      else shops.push({ name: "Bookshop.org", note: place === "us" ? "new, supports local bookshops" : "new, ships from the US and UK", href: `https://bookshop.org/search?keywords=${q}` });
    }
    shops.push({ name: "AbeBooks", note: f.inPrint === false ? "out of print - secondhand copies" : "secondhand and first editions", href: f.isbn ? `https://www.abebooks.com/servlet/SearchResults?isbn=${f.isbn}` : `https://www.abebooks.com/servlet/SearchResults?kw=${q}` });
  } else if (back) {
    const q = encodeURIComponent(back.query);
    if (place === "se") shops.push({ name: "Tradera", note: "secondhand in Sweden", href: `https://www.tradera.com/search?q=${q}` });
    shops.push({ name: place === "uk" ? "eBay UK" : "eBay", note: "back issues", href: `https://www.ebay.${place === "uk" ? "co.uk" : "com"}/sch/i.html?_nkw=${q}` });
    shops.push({ name: "AbeBooks", note: "back issues from booksellers", href: `https://www.abebooks.com/servlet/SearchResults?kw=${q}` });
    shops.push({ name: "Etsy", note: "vintage issues", href: `https://www.etsy.com/search?q=${q}` });
  }
  return (
    <section className="lit-box lit-buy" aria-labelledby="buy-me">
      <h2 id="buy-me" className={h}>Find me, buy me</h2>
      <NearMe here={here} onAsk={onAsk} />
      {shops.map((s) => (
        <a key={s.name} {...out} className="lit-btn" href={s.href}>
          {s.name} <small>· {s.note}</small> ↗
        </a>
      ))}
      {v.facts?.status && v.facts.status !== "In print" && v.facts.status !== "Out of print" && <p className="lit-note">{v.facts.status}.</p>}
      <p className="lit-note">Your location stays in your browser - it only picks the shops. No affiliate links - the AFTERPARTY earns nothing from these.</p>
    </section>
  );
}

/** "Also mentioned" (Lisa, 12 Dec 2026): other Library items dropped in the same AFTERPARTY, inside that guest's Who dropped
 *  it box ("move and merge this with who dropped it box so it makes it a readable and cohesive"). The cover opens the
 *  item's page, its "N× dropped" line opens every moment right under the covers (click and expand). */
function DropMates({ mates, heading = false }: { mates: ShelfMate[]; heading?: boolean }) {
  const links = useLinks();
  const [open, setOpen] = useState<string | null>(null);
  if (mates.length === 0) return null;
  const foot = (m: ShelfMate) =>
    "by" in m.design.foot ? `by ${m.design.foot.by}` : `${m.design.foot.mentions}× dropped in ${m.design.foot.afterparties} ${m.design.foot.afterparties === 1 ? "AFTERPARTY" : "AFTERPARTIES"}`;
  return (
    <div className={heading ? "lit-copy-mates" : "lit-drop-mates"}>
      {heading ? <h2 className={h}>Also mentioned</h2> : <p className="lit-drop-kicker">Also mentioned</p>}
      <ul>
        {mates.map((m) => (
          <li key={m.slug} className="lit-dm">
            <Link {...linkToSlug(links, m.slug)} className="lit-dm-cv" aria-hidden tabIndex={-1}>
              <span className="lit-dm-zoom"><CoverFace d={m.design} /></span>
            </Link>
            <div className="min-w-0">
              <Link {...linkToSlug(links, m.slug)} className="lit-dm-nm">{m.name}</Link>
              <button type="button" className="lit-dm-drop" aria-expanded={open === m.slug} onClick={() => setOpen((o) => (o === m.slug ? null : m.slug))}>
                {foot(m)} {open === m.slug ? "▴" : "▾"}
              </button>
            </div>
            {open === m.slug && (
              <div className="lit-dm-open">
                <RemoteEntityBox slug={m.slug} onClose={() => setOpen(null)} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The story's own text - intro, facts table, cover / who is in it. On a page with drops it is a card inside Who dropped it
 *  (Lisa, 12 Dec 2026, City Poet: "merge and clean up"); otherwise it heads "The story". */
function StoryBody({ st, self, className = "lit-story mt-5" }: { st: StoryView; self: string; className?: string }) {
  const links = useLinks();
  const name = (n: { name: string; slug?: string | undefined }) =>
    n.slug ? <Link {...linkToSlug(links, n.slug)} className="lit-story-link">{n.name}</Link> : <span>{n.name}</span>;
  const anyFace = st.inIt.some((p) => p.face);
  return (
    <div className={className}>
      <p className="lit-story-intro">{st.intro}</p>
      {st.facts.length > 0 && <dl className="lit-story-facts">
        {st.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>}
      {(st.cover || st.inIt.length > 0) && (
        <div className="lit-story-side">
          {st.cover && (
            <figure className={`lit-story-cover${st.cover.square ? " is-square" : ""}`}>
              <img src={st.cover.src} alt={`Cover of ${self}`} loading="lazy" decoding="async" />
              <figcaption>{st.cover.credit}</figcaption>
            </figure>
          )}
          {st.inIt.length > 0 && (
            <div className="lit-story-in">
              <p className="lit-story-k">{st.inItLabel}</p>
              <ul>
                {st.inIt.map((p) => (
                  <li key={p.name} className={anyFace ? "has-face" : undefined}>
                    {anyFace && !p.face && <span className="lit-in-face is-empty" aria-hidden="true" />}
                    {p.face && (
                      <span className={`lit-in-face${p.framed ? " is-framed" : ""}`} aria-hidden="true">
                        <span><img src={p.face} alt="" loading="lazy" decoding="async" /></span>
                      </span>
                    )}
                    <span>
                      {name(p)}
                      {p.note && <span className="lit-story-note"> · {p.note}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function Story({ st, name: self, inWall = false }: { st: StoryView | null; name: string; inWall?: boolean }) {
  const links = useLinks();
  const [at, setAt] = useState<number | null>(null);
  const [pick, setPick] = useState(0);
  if (!st) return null;
  const film = st.film;
  // The film first, then its more clips (Lisa, 17 Dec 2026, Gray: "add a videobox").
  const clips = film ? [{ id: film.id, title: film.title, channel: film.channel }, ...(st.clips ?? []).filter((c) => c.id !== film.id)] : [];
  const clip = clips[pick] ?? clips[0]!;
  // Lisa, 12 Dec 2026 (City Poet: "put it next to each other"): without a film in between, the story and "Since it came
  // out" stand side by side in one row instead of one under the other.
  const pair = !inWall && !film && st.since.length > 0;
  const storyBox = (
    <section className={pair ? "lit-box lit-story-box" : undefined} aria-labelledby="the-story">
      <h2 id="the-story" className={h}>The story</h2>
      <StoryBody st={st} self={self} />
    </section>
  );
  const sinceBox = st.since.length > 0 ? (
    <section className="lit-box" aria-labelledby="since">
      <h2 id="since" className={h}>Since it came out</h2>
      <ol className="lit-story-since mt-4">
        {st.since.map((n) => (
          <li key={`${n.source}-${n.time ?? n.what}`}>
            <span className="lit-story-when">{n.when}</span>
            <p><EntityText text={n.what} self={self} /></p>
            <span className="lit-story-src">
              {n.episode ? <Link to={episodePath(n.episode as never)} className="lit-story-link">{n.source}</Link> : n.source}
              {n.episode && n.time && <> <Timestamp episodeId={n.episode} time={n.time} /></>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  ) : null;
  const below = (pair ? 0 : st.since.length > 0 ? 1 : 0) + (st.reviews.length > 0 ? 1 : 0);
  return (
    <>
      {inWall ? null : pair ? <div className="lit-row lit-row-2 lit-story-pair">{storyBox}{sinceBox}</div> : storyBox}
      {film && st.chapters.length > 0 && (
        <section aria-labelledby="inside-the-film">
          <h2 id="inside-the-film" className={h}>Inside the film</h2>
          <div className="lit-jbx lit-story-film mt-6">
            <div className="lit-jbx-l">
              <p className="lit-jbx-kicker">The Night Fever</p>
              <p className="lit-jbx-title">On fil<b>m</b></p>
              <div className="lit-jbx-screen">
                {at !== null ? (
                  <VideoScreen key={at} vid={film.id} title={film.title} start={at} onEnd={() => setAt(null)} onFail={() => setAt(null)} />
                ) : (
                  <button type="button" className="lit-jbx-press" onClick={() => setAt(0)} aria-label={`Play the film: ${film.title}`}>
                    <span className="lit-jbx-k">The whole film</span>
                    <span className="lit-jbx-play" aria-hidden>▶</span>
                    <span className="lit-jbx-nm">{film.title}</span>
                    <span className="lit-jbx-sm">Or pick a chapter</span>
                  </button>
                )}
              </div>
            </div>
            <div className="lit-jbx-r">
              <ol className="lit-story-ch">
                {st.chapters.map((c) => (
                  <li key={c.at} aria-current={at === c.secs || undefined}>
                    <button type="button" className="lit-story-at ts" onClick={() => setAt(c.secs)} aria-label={`Play from ${c.at}: ${c.title}`}>
                      <span className="ts-play" aria-hidden>▶</span> {fullTime(c.at)}
                    </button>
                    {c.cover ? <img src={c.cover} alt="" className="lit-story-cv" loading="lazy" decoding="async" /> : <span className="lit-story-cv lit-story-cv-none" aria-hidden />}
                    {c.slug ? <Link {...linkToSlug(links, c.slug)} className="lit-story-ch-nm">{c.title}</Link> : <span className="lit-story-ch-nm">{c.title}</span>}
                  </li>
                ))}
              </ol>
              <p className="lit-jbx-fine">Plays from {film.channel} on YouTube, loaded only when you press ▶ - same as the Jukebox.</p>
            </div>
            <div className="lit-jbx-grille" aria-hidden />
          </div>
        </section>
      )}
      {film && st.chapters.length === 0 && (
        <section aria-labelledby="watch-the-clip">
          <h2 id="watch-the-clip" className={h}>{clips.length > 1 ? "Watch the clips" : "Watch the clip"}</h2>
          <div className="lit-jbx lit-story-film mt-6">
            <div className="lit-jbx-l">
              <p className="lit-jbx-kicker">The Night Fever</p>
              <p className="lit-jbx-title">Cl<b>ip{clips.length > 1 ? "s" : ""}</b></p>
              <div className="lit-jbx-screen">
                {at !== null ? (
                  <VideoScreen key={`${clip.id}-${at}`} vid={clip.id} title={clip.title} start={at} onEnd={() => setAt(null)} onFail={() => setAt(null)} />
                ) : (
                  <button type="button" className="lit-jbx-press" onClick={() => setAt(0)} aria-label={`Play the clip: ${clip.title}`}>
                    <span className="lit-jbx-k">{clips.length > 1 ? `Clip ${pick + 1} of ${clips.length}` : "The clip"}</span>
                    <span className="lit-jbx-play" aria-hidden>▶</span>
                    <span className="lit-jbx-nm">{clip.title}</span>
                  </button>
                )}
              </div>
            </div>
            <div className="lit-jbx-r">
              {film.note && <p className="lit-story-clip-note"><EntityText text={film.note} self={self} /></p>}
              {clips.length > 1 && (
                <ol className="lit-story-clips">
                  {clips.map((c, k) => (
                    <li key={c.id} aria-current={k === pick || undefined}>
                      <button type="button" onClick={() => { setPick(k); setAt(0); }} aria-label={`Play: ${c.title}`}>
                        <span className="ts-play" aria-hidden>▶</span> {c.title}
                        <span className="lit-story-clip-ch"> · {c.channel}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              )}
              <p className="lit-jbx-fine">{clips.length > 1 ? "Plays" : `Plays from ${clip.channel}`} on YouTube, loaded only when you press ▶ - same as the Jukebox.</p>
            </div>
            <div className="lit-jbx-grille" aria-hidden />
          </div>
        </section>
      )}
      {below > 0 && (
        <div className={`lit-row lit-row-${below}`}>
          {!pair && sinceBox}
          {st.reviews.length > 0 && (
            <section className="lit-box" aria-labelledby="press-said">
              <h2 id="press-said" className={h}>What the press said</h2>
              <ul className="lit-story-viewers mt-4">
                {st.reviews.map((r) => {
                  const mast = r.mast ? <img src={r.mast} alt={r.publication} className="lit-story-mast" loading="lazy" decoding="async" /> : <b>{r.publication}</b>;
                  return (
                    <li key={r.publication + r.date}>
                      {r.slug ? <Link {...linkToSlug(links, r.slug)} className="lit-story-link">{mast}</Link> : mast}
                      <blockquote>{r.quote}</blockquote>
                      <span className="lit-story-src">{[r.by, r.publication, r.date].filter(Boolean).join(", ")}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      )}
      {!inWall && <p className="lit-story-sources">Sources: {st.sources.join(" · ")}</p>}
    </>
  );
}

/** "Wished for on air - and made since" (Publish this): shown under the header of a book a guest asked for. */
function MadeSince({ v, name }: { v: LibraryItemView; name: string }) {
  const m = v.madeSince;
  if (!m) return null;
  return (
    <section className="lit-made" aria-label="Made since">
      <span className="az-st az-s2 az-pink">Made since!</span>
      <p className="mt-2 text-sm">
        Wished for on the show in <Link to={episodePath(m.episodeId as never)} className="font-semibold text-gold hover:text-pink">{m.short}</Link>
        {m.time && <> (<Timestamp episodeId={m.episodeId} time={m.time} />)</>}: <EntityText text={m.why} self={name} />
        {m.year && <> It came out in {m.year}.</>}{" "}
        <Link to="/library" hash="still-to-make" className="font-semibold text-gold hover:text-pink">Publish this →</Link>
      </p>
    </section>
  );
}

/** "Also on the site" (Lisa, 23 Nov 2026, on Creative Vandal: the three chip boxes "don't make sense"). One list in place of
 *  "Also named on these cards", "Pops up in the guests' stories" and "In the same rooms": each card says why it is here and
 *  where on the show, like every episode mention. Nothing that is already higher on the page; no box when nothing is left. */
function AlsoOnSite({ v, name }: { v: LibraryItemView; name: string }) {
  const [all, setAll] = useState(false);
  if (v.alsoOn.length === 0) return null;
  // Like the quote walls: 9 first, the rest one press away.
  const list = all ? v.alsoOn : v.alsoOn.slice(0, 9);
  return (
    <section className="lit-box" aria-labelledby="also-on">
      <h2 id="also-on" className={h}>Also on the site</h2>
      <ul className="lit-also mt-4">
        {list.map((a) => (
          <li key={`${a.slug}-${a.episodeId ?? ""}`}>
            <EntityLink name={a.slug} className="lit-also-name">{a.name}</EntityLink>
            {a.why && <p><EntityText text={a.why} self={name} /></p>}
            {a.episodeId && (
              <span className="lit-story-src">
                <Link to={episodePath(a.episodeId as never)} className="lit-story-link">{a.short}</Link>
                {a.time && <> <Timestamp episodeId={a.episodeId} time={a.time} /></>}
              </span>
            )}
          </li>
        ))}
      </ul>
      {v.alsoOn.length > 9 && (
        <button type="button" className="lit-also-more" onClick={() => setAll(!all)}>
          {all ? "Show fewer" : `Show all ${v.alsoOn.length}`}
        </button>
      )}
    </section>
  );
}

/** The page under the header - the Front page (Lisa, 22 Nov 2026: "not organized enough and white space" - she picked mockup
 *  A, "apply it to all pages"). Full-width bands, so a short box never leaves a hole next to a tall one: who dropped it in
 *  level columns (no dateline bar on top - Lisa, 12 Dec 2026: "drop this from all pages"), the wide Jukebox, the small
 *  boxes side by side in one row (all the same height), the shelves
 *  and "Got a copy?". With fewer than three small boxes "Got a copy?" joins their row; one or two issues sit next to the shelf. */
/** `events` = the card's "On the scene timeline": with drops they are cards inside Who dropped it (Lisa, 12 Dec 2026, City
 *  Poet: "should be merged"); `timeline` (SceneTimeline, card-sections.tsx) sits under the writer's moments for a book no
 *  guest has dropped yet. */
type SectionsProps = { v: LibraryItemView; name: string; timeline?: ReactNode; events?: SceneEvent[]; faces?: Faces | undefined };
export function LibraryItemSections(props: SectionsProps) {
  return PUB_SHELVES.has(props.v.shelf) ? <PubSections {...props} /> : <ItemSections {...props} />;
}

/** "Ran in" (publication pages, Lisa 14 Dec 2026, option C): the paper or magazine a column or article ran in, as its cover
 *  with its name - one box, not a small tag under Connections. */
function RanIn({ ran }: { ran: LibraryItemView["connections"] }) {
  const links = useLinks();
  if (ran.length === 0) return null;
  return (
    <section className="lit-rail-box lit-ranin" aria-labelledby="ran-in">
      <h2 id="ran-in" className={h}>Ran in</h2>
      <ul className="mt-3 space-y-3">
        {ran.map((c) => (
          <li key={c.slug}>
            <Link {...linkToSlug(links, c.slug)} className="lit-ranin-link">
              {c.cover ? <img src={c.cover} alt="" className="lit-ranin-cv" loading="lazy" decoding="async" /> : null}
              <span className="lit-ranin-nm">{c.name}</span>
            </Link>
            {c.note && <span className="mt-1 block text-xs text-muted-foreground">{c.note}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The story of an article on a publication page (option C, 14 Dec 2026): the intro is the lede at the top of the main
 *  column; the facts, who it is about and the sources sit in the rail beside it, stacked label over text. */
function PubLede({ st, name }: { st: StoryView; name: string }) {
  return (
    <section className="lit-pub-story" aria-label="The story">
      <p className="lit-pub-lede">{st.intro}</p>
      {st.since.length > 0 && (
        <ol className="lit-story-since mt-5" aria-label="Since it came out">
          {st.since.map((n) => (
            <li key={`${n.source}-${n.time ?? n.what}`}>
              <span className="lit-story-when">{n.when}</span>
              <p><EntityText text={n.what} self={name} /></p>
              <span className="lit-story-src">
                {n.episode ? <Link to={episodePath(n.episode as never)} className="lit-story-link">{n.source}</Link> : n.source}
                {n.episode && n.time && <> <Timestamp episodeId={n.episode} time={n.time} /></>}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
function PubFacts({ st }: { st: StoryView }) {
  const links = useLinks();
  const nm = (n: { name: string; slug?: string | undefined }) =>
    n.slug ? <Link {...linkToSlug(links, n.slug)} className="lit-story-link">{n.name}</Link> : <span>{n.name}</span>;
  return (
    <section className="lit-rail-box" aria-labelledby="the-story">
      <h2 id="the-story" className={h}>The story</h2>
      {st.facts.length > 0 && (
        <dl className="lit-pub-facts">
          {st.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {st.inIt.length > 0 && (
        <p className="lit-pub-about">
          <b>{st.inItLabel}</b>
          {st.inIt.map((p, i) => (
            <Fragment key={p.name}>
              {i > 0 && " · "}
              {nm(p)}
              {p.note && <span className="lit-story-note"> ({p.note})</span>}
            </Fragment>
          ))}
        </p>
      )}
      {st.sources.length > 0 && <p className="lit-pub-src">Sources: {st.sources.join(" · ")}</p>}
    </section>
  );
}

/** Who dropped it on a publication page (option C): one guest per row, the polaroid on the left and their words the width
 *  of the main column; nine show before "Show all". The scene timeline cards follow the drops. */
function PubDrops({ v, name, events, faces }: { v: LibraryItemView; name: string; events: SceneEvent[]; faces?: Faces | undefined }) {
  const [all, setAll] = useState(false);
  const links = useLinks();
  if (v.dropped.length === 0) return null;
  const ordered = [...v.dropped].sort((a, b) => Number(quotesOf(v, b.episodeId).length > 0) - Number(quotesOf(v, a.episodeId).length > 0));
  const shown = all ? ordered : ordered.slice(0, DROPPED_SHOWN);
  const guests = new Set(v.dropped.map((d) => d.guest));
  // The item's own release event only repeats the drop (Bring on the Night: "'Bring On the Night' (New York Post, 1990)").
  const esc = name.replace(/\s*\(.*\)$/, "").replace(/^['‘"“]+|['’"”]+$/g, "").replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
  const self = new RegExp("\\b" + esc + "\\b", "i");
  const evs = events.filter((ev) => !self.test(ev.title));
  return (
    <section aria-labelledby="dropped-by">
      <h2 id="dropped-by" className={h}>Who dropped it</h2>
      <ul className="lit-pub-drops mt-5">
        {shown.map((d) => (
          <li key={d.episodeId} className="lit-drop">
            <Link to={episodePath(d.episodeId as never)} className="lit-pol" aria-label={`${d.guest}, ${d.short}`}>
              {d.polaroid ? <img src={d.polaroid} alt="" width={240} height={240} loading="lazy" decoding="async" /> : <span className="lit-pol-blank">{d.short}</span>}
            </Link>
            <div className="min-w-0">
              <Link to={episodePath(d.episodeId as never)} className="lit-drop-who">{d.guest}</Link>
              <p className="lit-drop-line">
                {d.short}
                {d.mentions > 1 && <> · {d.mentions} mentions</>}
              </p>
              {quotesOf(v, d.episodeId).map((q) => (
                <blockquote key={q.time} className="lit-drop-quote">
                  {q.quote} <Timestamp episodeId={q.episodeId} time={q.time} />
                </blockquote>
              ))}
              {d.said.map((m, i) => (
                <p key={i} className="lit-drop-said">
                  {m.time && m.time !== "On camera" && <><Timestamp episodeId={d.episodeId} time={m.time} />{" "}</>}
                  <EntityText text={m.text} self={name} />
                </p>
              ))}
            </div>
          </li>
        ))}
        {evs.map((ev) => {
          const names = [...ev.people.map((p) => links.cardForSlug(p)?.name ?? p), ...ev.figures].filter((n) => !guests.has(n));
          return (
            <li key={`event-${ev.id}`} className="lit-drop lit-drop-event lit-pub-event">
              <p className="lit-drop-kicker">
                {ev.when}
                {ev.place && <> · <EntityLink name={ev.place.split(",")[0]!}>{ev.place}</EntityLink></>}
              </p>
              <div className="min-w-0">
                <p className="lit-drop-who">{ev.title}</p>
                <p className="lit-drop-said"><EntityText text={ev.text} self={name} /></p>
                {names.length > 0 && <NamePile names={names} faces={faces} boxes uniform />}
              </div>
            </li>
          );
        })}
      </ul>
      {v.dropped.length > DROPPED_SHOWN && (
        <button type="button" className="lit-more" onClick={() => setAll((a) => !a)} aria-expanded={all}>
          {all ? "Show fewer" : `Show all ${v.dropped.length} AFTERPARTIES`}
        </button>
      )}
    </section>
  );
}

/** PUBLICATION PAGES (Lisa, 14 Dec 2026, The Death of Downtown: "publications pages need to be better formatted"; of three
 *  options she said "a or c - check on all pages what makes more sense": C, one column with a fact rail, fits all 118 -
 *  79 have one drop and no story, a few have 10-17 drops, two have a story). Every magazine, newspaper, column and
 *  article page: a wide main column (the story's lede, Who dropped it one guest per row, the issues, the guests' quotes,
 *  the Jukebox) and a rail beside it (the story's facts, Ran in, Who made me, the shops, Also mentioned, Connections, Got
 *  a copy?). The issues, "Also on the site" and the Jukebox go to the shorter side (the Jukebox full width under both
 *  when the main column is the longer one), so the rail and the main column end about level. Nothing twice: "Ran in"
 *  is not repeated under Connections, and the story keeps no moment a drop box already tells. Phones: main column, then the rail. */
function PubSections({ v, name, timeline, events = [], faces }: SectionsProps) {
  const [here, nearMe] = usePlace();
  const ran = v.connections.filter((c) => c.label === "Ran in");
  v = { ...v, connections: v.connections.filter((c) => c.label !== "Ran in") };
  const story = v.story;
  // Rough heights (px at desktop width) so the main column and the rail end about level (BALANCED COLUMNS, Lisa 14 Dec
  // 2026): the issues, "Also on the site" and the Jukebox go to whichever side is shorter - the Jukebox runs full width
  // under both when the main column is already the longer one.
  const lines = (chars: number, per: number) => Math.ceil(chars / per) * 22;
  let main = (story ? lines(story.intro.length, 70) + 60 : 0) + (v.dropped.length ? 60 : 0) +
    v.dropped.slice(0, DROPPED_SHOWN).reduce((t, d) => t + Math.max(130, 70 + quotesOf(v, d.episodeId).reduce((n, q) => n + lines(q.quote.length + 12, 80), 0) + d.said.reduce((n, m) => n + lines(m.text.length + 10, 95) * 0.8, 0)), 0) +
    events.length * 120;
  let rail = 330 + (story ? story.facts.reduce((t, f) => t + 40 + lines(f.value.length, 40), 80) : 0) + (ran.length ? 140 : 0) +
    (hasWhoMadeMe(v) ? 120 + (v.press?.team.length ?? 0) * 75 : 0) + (v.press?.buy ? 260 : 0) + (v.shelfMates.length ? 70 + v.shelfMates.length * 52 : 0) + (v.connections.length ? 70 + v.connections.length * 50 : 0);
  const issuesH = (v.press?.issues.length ?? 0) > 0 ? 420 : 0;
  const issuesInRail = issuesH > 0 && rail < main;
  if (issuesInRail) rail += issuesH; else main += issuesH;
  const alsoH = v.alsoOn.length ? 70 + Math.min(v.alsoOn.length, 9) * 90 : 0;
  const alsoInRail = alsoH > 0 && rail < main;
  if (alsoInRail) rail += alsoH; else main += alsoH;
  const jukeboxUnder = main + 200 > rail;
  const filmOrReviews = !!story && (!!story.film || story.reviews.length > 0);
  const jukebox = v.trailers.length > 0 ? <TrailerJukebox trailers={v.trailers} name={name} /> : null;
  const also = v.alsoOn.length > 0 ? <AlsoOnSite v={v} name={name} /> : null;
  return (
    <div className="lit-front lit-pub">
      <div className="lit-pub-cols">
        <div className="lit-pub-main">
          {story && <PubLede st={story} name={name} />}
          <PubDrops v={v} name={name} events={events} faces={faces} />
          {filmOrReviews && story && <Story st={{ ...story, since: [] }} name={name} inWall />}
          <WriterOnShow v={v} />
          {v.dropped.length === 0 && timeline}
          <GuestQuotes v={v} />
          {!issuesInRail && <IssueShelf v={v} name={name} />}
          {!jukeboxUnder && jukebox}
          {!alsoInRail && also}
        </div>
        <aside className="lit-pub-rail" aria-label={`About ${name}`}>
          {story && (story.facts.length > 0 || story.inIt.length > 0) && <PubFacts st={story} />}
          {ran.length > 0 && <RanIn ran={ran} />}
          {issuesInRail && <IssueShelf v={v} name={name} />}
          {hasWhoMadeMe(v) && <WhoMadeMe v={v} name={name} />}
          {v.press?.buy && <BuyMe v={v} here={here} onAsk={nearMe} />}
          {v.shelfMates.length > 0 && <div className="lit-rail-box"><DropMates mates={v.shelfMates} heading /></div>}
          {v.connections.length > 0 && <Connections v={v} />}
          {alsoInRail && also}
          <div className="lit-rail-box"><FanSuggestions box="copies" about={name} variant="inset" className="lit-copy" /></div>
        </aside>
      </div>
      {jukeboxUnder && jukebox}
    </div>
  );
}

function ItemSections({ v, name, timeline, events = [], faces }: SectionsProps) {
  const [here, nearMe] = usePlace();
  // The story text joins Who dropped it when someone dropped it (Lisa, 12 Dec 2026: "merge and clean up").
  const inWall = v.dropped.length > 0 && !!v.story?.intro;
  // Lisa, 12 Dec 2026 (City Poet: "move jukebox to the bottom"): a Jukebox that only plays the guests' or the writer's
  // own videos - no clip of the item itself - goes to the bottom of the page.
  const jukeboxLast = v.trailers.every((t) => t.kind === "guest" || t.kind === "writer");
  // What sits next to "Who dropped it" is not repeated in "Also on the site" further down.
  const beside = besideDrops(v);
  v = beside.length ? { ...v, alsoOn: v.alsoOn.slice(beside.length) } : v;
  // Lisa, 12 Dec 2026 (City Poet: "stack those"): a book's two shop boxes stack in one column. "Also mentioned" lives in
  // the Who dropped it boxes now (DropMates).
  const book = v.shelf === "books";
  const shops = v.find || v.press?.buy;
  // A short Connections list (up to 3) goes into the Who dropped it wall when the wall has a column beside the drops.
  const dropCols = Math.min(3, DROPPED_SHOWN, v.dropped.length);
  const connInWall = v.dropped.length > 0 && v.connections.length > 0 && v.connections.length <= 3 && (beside.length > 0 || dropCols < 3);
  // The two shop boxes stack only when the row would otherwise have more than three columns (Lisa, 12 Dec 2026: City
  // Poet "stack those", Pop Tart "move borrow me next to buy me").
  const whoInWall = v.dropped.length === 1 && hasWhoMadeMe(v);
  const whoInRow = hasWhoMadeMe(v) && !whoInWall;
  // Lisa, 12 Dec 2026 (Freak Show, Edie): with two or more drops, "Also mentioned" is the column next to the shops (the
  // shops stacked on the left), and Connections and "Also on the site" share one column.
  const multi = v.dropped.length > 1 && v.shelfMates.length > 0;
  const others = Number(whoInRow) + Number(!connInWall && v.connections.length > 0) + Number(v.alsoOn.length > 0);
  const stack = book && !!v.find && (others > 0 || multi);
  // Lisa, 12 Dec 2026 (Freak Show: "move also mentioned to middle, right next to find me buy me. move connections with
  // also on the site"): with two or more drops and a full row, "Also mentioned" is the column next to the shops, and
  // Connections and "Also on the site" share the last column.
  const matesInRow = multi;
  const connAlso = matesInRow && !connInWall && v.connections.length > 0 && v.alsoOn.length > 0;
  const boxes = [
    whoInRow ? <WhoMadeMe key="who" v={v} name={name} /> : null,
    stack ? (
      <div key="shops" className="lit-box lit-shops">
        <BuyMe v={v} here={here} onAsk={nearMe} />
        <FindBorrow v={v} here={here} onAsk={nearMe} />
      </div>
    ) : null,
    !stack && shops ? <BuyMe key="buy" v={v} here={here} onAsk={nearMe} /> : null,
    !stack && v.find ? <FindBorrow key="borrow" v={v} here={here} onAsk={nearMe} /> : null,
    matesInRow ? <div key="mates" className="lit-box lit-mates-box"><DropMates mates={v.shelfMates} heading /></div> : null,
    ...(connAlso
      ? [<div key="conn-also" className="lit-box lit-shops"><Connections v={v} /><AlsoOnSite v={v} name={name} /></div>]
      : [
          v.connections.length > 0 && !connInWall ? <Connections key="conn" v={v} /> : null,
          v.alsoOn.length > 0 ? <AlsoOnSite key="also" v={v} name={name} /> : null,
        ]),
  ].filter(Boolean);
  const copy = v.shelf !== "film" && v.shelf !== "tv" ? <FanSuggestions box="copies" about={name} variant="inset" className="lit-copy" /> : null;
  const copyInRow = !!copy && boxes.length < 3;
  // Lisa, 25 Nov 2026 (Jailbait vs Golden Age): at most four boxes side by side - a fifth ("Also on the site") gets its
  // own full-width band under the row, so the row never falls back to one stacked column.
  // Lisa, 12 Dec 2026 (City Poet: "move also mentioned underneath got a copy"): when "Got a copy?" stands in the row,
  // "Also mentioned" is the list under it in that column; otherwise it stays in the Who dropped it boxes.
  const matesUnderCopy = false;
  const all = copyInRow ? [...boxes, <div key="copy" className="lit-box lit-copy-box">{copy}{matesUnderCopy && <DropMates mates={v.shelfMates} heading />}</div>] : boxes;
  const row = all.slice(0, 4);
  const extra = all.slice(4);
  return (
    <div className="lit-front">
      <MadeSince v={v} name={name} />
      <DroppedBy
        v={v}
        name={name}
        beside={beside}
        events={events}
        faces={faces}
        mates={!matesUnderCopy && !matesInRow}
        conn={connInWall}
        who={whoInWall}
        sources={inWall ? v.story?.sources : undefined}
        story={inWall && v.story ? <><p className="lit-drop-kicker">The story</p><StoryBody st={v.story} self={name} className="lit-story lit-story-card" /></> : undefined}
      />
      <Story st={v.story} name={name} inWall={inWall} />
      <WriterOnShow v={v} />
      {v.dropped.length === 0 && timeline}
      <GuestQuotes v={v} />
      <IssueShelf v={v} name={name} />
      {v.trailers.length > 0 && !jukeboxLast && <TrailerJukebox trailers={v.trailers} name={name} />}
      {row.length > 0 && <div className={`lit-row lit-row-${row.length}`}>{row}</div>}
      {extra.length > 0 && <div className={`lit-row lit-row-${extra.length} lit-row-extra`}>{extra}</div>}
      {copy && !copyInRow && <div className="lit-copy-band">{copy}</div>}
      {v.trailers.length > 0 && jukeboxLast && <TrailerJukebox trailers={v.trailers} name={name} />}
    </div>
  );
}
