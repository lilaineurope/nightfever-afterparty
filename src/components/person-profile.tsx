import { useState, type ReactNode } from "react";
import { LevelList } from "@/components/level-columns";
import { pileChunks, SplitColumns } from "@/components/split-columns";
import { Link } from "@tanstack/react-router";
import { Timestamp } from "@/components/episode-player";
import { NamePile } from "@/components/name-pile";
import { EntityText } from "@/components/entity-text";
import { polaroidThumb } from "@/lib/polaroids";
import { episodeById, episodePath } from "@/data/episodes";
import type { MusicRecord, PersonProfile } from "@/data/person-profiles";
import type { SaidBox } from "@/lib/card-view";
import type { SceneEvent } from "@/data/scene";
import { QuoteName } from "@/components/quote-name";
import { ProfileVideos, WORK_PLAY } from "@/components/profile-videos";
import { LpCover } from "@/components/media-covers";
import { YouTubeBox } from "@/components/youtube-box";
import { PictureGallery } from "@/components/picture-gallery";
import { OnTheShowList } from "@/components/said-wall";
import { withTellMe } from "@/components/tell-me";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";
/** At most nine boxes on the wall (Lisa's quote-wall rule); a More button opens the rest. */
const SHOW = 9;

/** The quote wall's columns, worked out here instead of CSS columns: Safari cut the boxes off at the top
 *  when they sat in CSS columns (Lisa, 21 Nov 2026). Quotes stay in reading order, top to bottom, column by
 *  column, split where the columns come out most even (a box counts as its text plus about 220 letters).
 *  Below lg the column wrappers are display: contents, so phones and tablets get one column in order. */
function columnsOf<T extends { quote?: string | undefined; context?: string | undefined }>(said: T[], n: number): { s: T; i: number }[][] {
  const items = said.map((s, i) => ({ s, i }));
  if (n <= 1 || said.length <= n) return n <= 1 ? [items] : items.map((x) => [x]);
  const w = said.map((s) => (s.quote ?? s.context ?? "").length + 220);
  let best: number[] = [];
  let bestMax = Infinity;
  const walk = (start: number, left: number, cuts: number[]) => {
    if (left === 1) {
      const all = [...cuts, said.length];
      let prev = 0, max = 0;
      for (const end of all) { max = Math.max(max, w.slice(prev, end).reduce((a, b) => a + b, 0)); prev = end; }
      if (max < bestMax) { bestMax = max; best = all; }
      return;
    }
    for (let end = start + 1; end <= said.length - (left - 1); end++) walk(end, left - 1, [...cuts, end]);
  };
  walk(0, n, []);
  let prev = 0;
  return best.map((end) => { const col = items.slice(prev, end); prev = end; return col; });
}

/** Person pages (Lisa, 20 Nov 2026, Kim Hastreiter first): story, "What the guests say" wall, and their story box -
 *  the In memoriam layout for people who are still with us. Sits above the usual A–Z card sections. */
export function PersonProfileSections({ m, name, faces, more = [], saidOnTop = false, part = "all", read, side, site, storyInHead = false, filmByWork = false, events = [], crowd = [] }: { m: PersonProfile; name: string; faces?: Record<string, { src: string; framed?: boolean; mast?: "light" | "dark" }>; more?: SaidBox[]; saidOnTop?: boolean; part?: "all" | "story" | "media"; read?: ReactNode; side?: ReactNode | ReactNode[]; site?: ReactNode; storyInHead?: boolean; filmByWork?: boolean; events?: SceneEvent[]; crowd?: { slug: string; name: string }[] }) {
  const first = m.first ?? name.split(" ")[0];
  // Every episode that talks about them is a box (Lisa, 28 Nov 2026): their quotes first, then each other mention with
  // what was said, labelled "On the show" like the club and event walls.
  // An event or night page shows its quotes on the one wall at the top instead (saidOnTop, Lisa 28 Nov 2026, petting zoo party).
  // Only real quotes go on the wall (Lisa, 8 Dec 2026): the other mentions are lines in "Also on the show" under it.
  const said: { episode: string; who: string; time: string; quote?: string | undefined; context?: string | undefined; mentions?: number | undefined; onShow?: boolean; more?: boolean | undefined }[] = saidOnTop ? [] : [...m.said];
  const notes = saidOnTop ? [] : more.filter((b) => !b.quote);
  const [all, setAll] = useState(false);
  // A quote marked `more` waits behind the button so the wall stays even (Lisa, 13 Dec 2026, RuPaul).
  const first9 = said.filter((s) => !s.more).slice(0, SHOW);
  const shown = all ? said : first9;
  const hidden = said.length - first9.length;
  // The story box's sections (story first), the official site box and the Connections blocks after it.
  const storyBlocks = [
            <div key="story">
              <h2 className={h}>{first}'s story</h2>
              <LevelList as="ol" className="mt-4 space-y-3 border-l border-gold/40 pl-5" moreClass="level-more mt-2">
                {storyWithScene(m.timeline, events).map((row, i) => row.ev ? (
                  // "On the scene timeline" merged into the story (Lisa, 13 Dec 2026, Fenton: "can't we merge on the scene
                  // timeline with story?"): each scene moment sits at its year, title + one line, no name chips.
                  <li key={`ev-${row.ev.id}`} className="text-sm">
                    <span className="font-semibold text-foreground">{row.ev.when}</span> ·{" "}
                    <span className="font-semibold text-card-foreground"><EntityText text={row.ev.title} self={name} story /></span>
                    <span className="block text-card-foreground/70"><EntityText text={row.ev.text} self={name} story /></span>
                  </li>
                ) : (() => { const [y, t, url, src] = row.t!; return (
                  <li key={i} className="text-sm">
                    <span className="font-semibold text-foreground">{y}</span> ·{" "}
                    {url ? (
                      <a href={url} target="_blank" rel="noopener noreferrer" className="text-card-foreground/80 transition-colors hover:text-pink">
                        {t} ↗
                      </a>
                    ) : (
                      <span className="text-card-foreground/80">{withTellMe(t, (x) => <EntityText text={x} self={name} story />, `A photo of ${first}`)}</span>
                    )}
                    {/* SEO fix 1 (Lisa, 21 Dec 2026): where the fact comes from, plain text, never a link. */}
                    {src && <span className="block text-xs text-muted-foreground">Source: {src}</span>}
                  </li>
                ); })())}
              </LevelList>
            </div>,
            m.liftedUp.length > 0 && (
              <div key="lifted">
                <h2 className={h}>Who {first} lifted up</h2>
                <NamePile names={m.liftedUp} faces={faces} boxes uniform />
              </div>
            ),
            // "<first>'s rooms & nights" (Lisa, 13 Dec 2026): one box for rooms, clubs, places and nights, in pieces of 12 so
            // part of a long pile can move to the other column.
            ...pileChunks("rooms", m.rooms, 12, <h2 className={h}>{first}'s rooms &amp; nights</h2>, (part, top) => (
              <>
                {top && <h2 className={h}>{first}'s rooms &amp; nights</h2>}
                <NamePile names={part} faces={faces} boxes uniform kind="place" />
              </>
            )),
            // One people box (Lisa, 13 Dec 2026, living person pages: "isn't crowd and people and connections the same"):
            // Connections' People join "<first>'s crowd". A themed group ("The Tunnel kids", "On the runway") keeps its own
            // box, and the other people become "<first>'s crowd" next to it.
            ...(() => {
              const others = crowd.map((p) => p.name);
              const generic = !!m.also && /^(?:.+'s crowd|The crowd)$/i.test(m.also.heading);
              const themed = m.also && !generic && m.also.names.length > 0 ? [
                <div key="also">
                  <h2 className={h}>{m.also.heading}</h2>
                  <NamePile names={m.also.names} faces={faces} boxes uniform />
                </div>,
              ] : [];
              const heading = generic ? m.also!.heading : `${first}'s crowd`;
              const names = [...new Set([...(generic ? m.also!.names : []), ...others.filter((n) => !m.also?.names.includes(n))])];
              const box = names.length ? pileChunks("crowd", names, 12, <h2 className={h}>{heading}</h2>, (part, top) => (
                <>
                  {top && <h2 className={h}>{heading}</h2>}
                  <NamePile names={part} faces={faces} boxes uniform />
                </>
              )) : [];
              return [...themed, ...box];
            })(),
            // The page's Connections, next to the story (Lisa, 29 Nov 2026: Grandmaster Flash, Linda Evangelista), one block per group.
  ].filter(Boolean) as ReactNode[];
  const sideBlocks: ReactNode[] = Array.isArray(side) ? side : side ? [<div key="side">{side}</div>] : [];
  return (
    <>
      {/* Living people: the story is on the name card in the header (storyInHead, Lisa 5 Dec 2026). */}
      {!saidOnTop && !storyInHead && (
        <div className="pt-4 text-center">
          <p className="mx-auto max-w-2xl text-card-foreground/85"><EntityText text={m.story} self={name} story /></p>
        </div>
      )}

      {said.length > 0 && (
        <section>
          <h2 className={`${h} text-center`}>What the guests say</h2>
          <div className={said.length === 1 ? "mx-auto mt-10 grid max-w-sm gap-10" : said.length === 2 ? "mx-auto mt-10 grid max-w-3xl gap-10 sm:grid-cols-2" : "mx-auto mt-10 flex max-w-xl flex-col gap-12 lg:max-w-none lg:flex-row lg:items-start lg:gap-10"}>
            {columnsOf(shown, said.length > 2 ? 3 : 1).map((col, c) => (
            <div key={c} className={said.length > 2 ? "contents lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-12" : "contents"}>
            {col.map(({ s, i }) => {
              const ep = episodeById(s.episode);
              const code = `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
              const pol = polaroidThumb(s.episode, 240);
              return (
                <figure
                  key={`${s.episode}-${s.time}`}
                  className="relative border-2 border-[#111] bg-[#f6f0ea] p-5 pt-8 text-[#111] shadow-[5px_6px_0_#111]"
                >
                  <span aria-hidden="true" className="absolute -top-4 left-1/2 h-7 w-24 -translate-x-1/2 bg-[rgba(240,230,200,.9)] shadow" />
                  {pol && (
                    <img src={pol} alt="" loading="lazy" className="absolute -right-4 -top-6 w-16 border-2 border-[#111] shadow-[3px_3px_0_#111]" />
                  )}
                  <blockquote className="font-[family-name:var(--font-type)] text-[15px] leading-relaxed">
                    {/* Lisa, 5 Nov 2026: pictures must never sit on text - the first lines wrap around the guest polaroid */}
                    {pol && <span aria-hidden="true" className="float-right -mr-2 ml-2 h-11 w-14" />}
                    {s.onShow ? (
                      <>
                        <span className="mb-2 block font-[family-name:var(--font-mono-body)] text-[11px] uppercase leading-snug tracking-wide text-[#6b6460]">
                          On the show{s.mentions && s.mentions > 1 ? ` · ${s.mentions} mentions` : ""}
                        </span>
                        <EntityText text={s.context ?? ""} self={name} episodeId={s.episode} />
                      </>
                    ) : (
                      <>
                        {s.context && <span className="mb-2 block font-[family-name:var(--font-mono-body)] text-[11px] uppercase leading-snug tracking-wide text-[#6b6460]">{s.context}</span>}
                        &ldquo;{s.quote}&rdquo;
                      </>
                    )}
                  </blockquote>
                  <figcaption className="mt-4 flex items-end justify-between gap-2 text-xs">
                    <span className="font-semibold">
                      <QuoteName who={s.who} episodeId={s.episode} />
                      <br />
                      <Link to={episodePath(ep.id)} className="font-normal text-[#555] hover:text-pink">
                        {s.who === ep.guest ? code : `${code} · ${ep.guest}`}
                      </Link>
                    </span>
                    {s.time && s.time !== "On camera" && <Timestamp episodeId={s.episode} time={s.time} />}
                  </figcaption>
                </figure>
              );
            })}
            </div>
            ))}
          </div>
          {hidden > 0 && (
            // More than 9 (Xenon as the blueprint, Lisa 28 Nov 2026): a More button under the wall opens the rest as boxes.
            <p className="mt-12 text-center">
              <button type="button" className="map-btn" aria-expanded={all} onClick={() => setAll(!all)}>
                {all ? "Fewer quotes \u2191" : hidden === 1 ? "1 more quote \u2193" : `${hidden} more quotes \u2193`}
              </button>
            </p>
          )}
          <OnTheShowList items={notes} name={name} />
        </section>
      )}
      {said.length === 0 && notes.length > 0 && (
        <section>
          <h2 className={`${h} text-center`}>On the show</h2>
          <OnTheShowList items={notes} name={name} bare />
        </section>
      )}

      {/* An event page splits it (Lisa, 28 Nov 2026, petting zoo party: "the story above the map box"): part "story" is the
          story box and its films, part "media" the Jukebox under the map. */}
      {part !== "media" && (
      <section className="grid gap-8 rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111] md:grid-cols-2">
        {/* LIVING PEOPLE BASELINE (Lisa, 5 Dec 2026, Lahoma's crowd): a person without a polaroid is never a grey chip - it gets the
            usual placeholder box (initials in the white frame, `boxes`), and the missing polaroid is reported to the coordinator.
            Lisa, 9 Dec 2026 (RuPaul): every round chip is a standard box, and the two columns stay level - whole sections move
            to the shorter side (SplitColumns). */}
        <SplitColumns
          pinRight={site ? storyBlocks.length : undefined}
          blocks={[...storyBlocks, ...(site ? [<div key="site">{site}</div>] : []), ...sideBlocks]}
        />
        {/* "Read about it" inside the story box (Lisa, 28 Nov 2026, Love Ball: "move 'read about' into the 'love ball story'
            box"): the books and papers a guest ties to it, across the box under the story. */}
        {read && <div className="border-t border-[#111]/20 pt-6 md:col-span-2">{read}</div>}
      </section>
      )}

      {/* Music pages (Lisa, 11 Dec 2026, Pop Tarts): the band's own records as LP sleeves, between the story and On film. */}
      {part !== "media" && m.records && m.records.length > 0 && <RecordsBox records={m.records} first={first!} band={name} />}

      {/* On film right under the story box, above the map (Lisa, 28 Nov 2026: "love ball on film above map"). */}
      {/* Living people: "<first> on film" sits next to the work box instead (filmByWork, Lisa 5 Dec 2026). */}
      {/* Music pages (Lisa, 12 Dec 2026: "add a YouTube box and a picture gallery to the music page"): the YouTube box takes
          On film's place (the band's own videos and the club footage, stills hosted here), then "<first> in pictures". */}
      {part !== "media" && !filmByWork && m.videos && m.videos.length > 0 && (m.records?.length ? <YouTubeBox videos={m.videos} playlist={m.playlist} first={first!} /> : <ProfileVideos videos={m.videos} playlist={m.playlist} first={first!} />)}
      {part !== "media" && m.pictures && m.pictures.length > 0 ? <PictureGallery pictures={m.pictures} first={first!} self={name} /> : null}
      {part !== "story" && m.jukebox && <ProfileJukebox episode={m.jukebox} first={first!} />}
    </>
  );
}

/** "<first>'s records" (music pages, Lisa 11 Dec 2026): each record an LP sleeve (styleguide: music = LP), the real sleeve
 *  when we have it, else the stamp on plain paper; year, label and catalogue number under it, then one line and the source
 *  of the facts. A record with a video gets the pink ▶ - it plays in the "<first> on film" box under it. Nothing tilted. */
function RecordsBox({ records, first, band }: { records: MusicRecord[]; first: string; band: string }) {
  return (
    <section aria-labelledby="records">
      <h2 id="records" className={`${h} text-center`}>{first}'s records</h2>
      <div className={`mx-auto mt-8 grid gap-10 ${records.length >= 3 ? "max-w-4xl sm:grid-cols-3" : records.length === 2 ? "max-w-2xl sm:grid-cols-2" : "max-w-xs"}`}>
        {records.map((r, i) => (
          <figure key={r.title} className="mx-auto w-full max-w-[240px]">
            <div className="relative">
              <LpCover name={r.title} artist={band} year={r.year} src={r.sleeve?.src} tag={r.kind} tint={i} />
              {r.video && (
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent<string>(WORK_PLAY, { detail: r.video! }))}
                  aria-label={`Play the video of ${r.title}`}
                  title={`Play the video of ${r.title}`}
                  className="absolute -right-2 -top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111] bg-pink text-xs text-white shadow-[2px_2px_0_#111] transition-transform hover:scale-110"
                >
                  <span aria-hidden>▶</span>
                </button>
              )}
            </div>
            <figcaption className="mt-4 text-sm">
              <span className="block font-semibold text-foreground">{[r.year, r.label, r.cat].filter(Boolean).join(" · ")}</span>
              {r.line && <span className="mt-1 block text-card-foreground/80"><EntityText text={r.line} self={band} /></span>}
              <span className="mt-2 block font-[family-name:var(--font-mono-body)] text-[10px] uppercase tracking-wide text-muted-foreground">
                {r.sleeve ? `${r.sleeve.credit} · ` : ""}Release facts: {r.source}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/** The page's Jukebox (PersonProfile.jukebox): the songs from the AFTERPARTY the story comes from. */
function ProfileJukebox({ episode, first }: { episode: string; first: string }) {
  const ep = episodeById(episode);
  return (
    <section aria-labelledby="profile-jukebox" className="border-2 border-gold bg-card p-6 text-center shadow-[6px_6px_0_var(--color-pink)] sm:p-8">
      <h2 id="profile-jukebox" className={h}>Jukebox</h2>
      <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
        No film of {first} has turned up yet. Its story comes from{" "}
        <Link to={episodePath(ep.id)} className="font-semibold text-cream hover:text-pink">{ep.guest}'s AFTERPARTY</Link>, so play the songs from that episode.
      </p>
      <Link to="/jukebox" search={{ afterparty: ep.id }}
        className="mt-5 inline-block rounded-full border-2 border-pink bg-pink px-6 py-3 font-semibold text-pink-foreground transition hover:border-cream hover:bg-card hover:text-cream">
        Turn on {ep.guest}'s AFTERPARTY JUKEBOX
      </Link>
    </section>
  );
}

/** The story timeline with the page's scene moments (SceneTimeline) slotted in at their year (Lisa, 13 Dec 2026). A story
 *  line's year is its first 4-digit year ("Mid 80s" = 1985); a line without one ("School days", "Oxford") keeps the year
 *  before it, "Now" sorts last. A scene moment the story already tells (same year, same first three title words) is left out. */
export function storyWithScene(timeline: PersonProfile["timeline"], events: SceneEvent[]): { t?: PersonProfile["timeline"][number]; ev?: SceneEvent }[] {
  if (!events.length) return timeline.map((t) => ({ t }));
  const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
  let prev = -Infinity;
  const keyed = timeline.map((t) => {
    const y = t[0];
    // "1980s" is a decade (key 1985, early 1982, late 1988), not the year 1980; a plain year is itself ("1977", "26 April 1977").
    const decade4 = y.match(/(?<!\d)(1[89]\d|20\d)0s\b/);
    const four = decade4 ? null : y.match(/(?<!\d)(1[89]\d\d|20\d\d)(?!\d)/);
    const decade = y.match(/\b(?:early|mid|late)?\s*'?(\d)0s\b/i);
    let k = decade4 ? +decade4[1]! * 10 + (/early/i.test(y) ? 2 : /late/i.test(y) ? 8 : 5) : four ? +four[1]! : decade ? (+decade[1]! >= 3 ? 1900 : 2000) + +decade[1]! * 10 + (/early/i.test(y) ? 2 : /late/i.test(y) ? 8 : 5) : /^now$/i.test(y.trim()) ? Infinity : prev;
    if (k < prev && !four && !decade4) k = prev;
    prev = k;
    return { t, k };
  });
  const told = (ev: SceneEvent) => {
    const head = words(ev.title).slice(0, 3).join(" ");
    return keyed.some(({ t, k }) => k === ev.year && words(t[1]).join(" ").includes(head));
  };
  const out: { t?: PersonProfile["timeline"][number]; ev?: SceneEvent }[] = [];
  const evs = events.filter((ev) => !told(ev)).sort((a, b) => a.year - b.year);
  let j = 0;
  for (const { t, k } of keyed) {
    while (j < evs.length && evs[j]!.year < k) out.push({ ev: evs[j++]! });
    out.push({ t });
  }
  while (j < evs.length) out.push({ ev: evs[j++]! });
  return out;
}
