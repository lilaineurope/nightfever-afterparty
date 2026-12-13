import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { FilmFrame, LpCover } from "@/components/media-covers";
import type { PersonWork, WorkKind } from "@/lib/works";
import { WORK_PLAY } from "@/components/profile-videos";

// "<first>'s work" (Lisa, 22 Nov 2026: Gabriel Rotello's page should show OutWeek; every person's own books, papers, films,
// TV, podcasts and music on their page). The Library newsstand look: real covers where we have them, typed covers for the
// rest, each linking to the item's own page. Works no guest has dropped yet sit at the end on pale paper with a dashed
// edge and no link, whatever their kind.
// The list comes from src/lib/works.ts (card-view.server.ts for A–Z pages, episode-page.tsx for guests).

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

export const LABEL: Record<WorkKind, string> = {
  Book: "Book", Diary: "Diary", Magazine: "Magazine", Paper: "Newspaper", Column: "Column", Film: "Film", TV: "TV", Podcast: "Podcast", Music: "Music", Club: "Club", Event: "Event", Place: "Place", Play: "Stage", Photo: "Photography", Art: "Painting",
};
export const GROUP: Record<WorkKind, string> = {
  Book: "Books", Diary: "Books", Magazine: "Magazines & papers", Paper: "Magazines & papers", Column: "Columns & articles",
  Film: "Films", TV: "TV & videos", Podcast: "Podcasts", Music: "Music", Club: "Clubs", Event: "Nights & events", Place: "Places", Play: "On stage", Photo: "Photography", Art: "Paintings",
};
const COLOUR: Record<WorkKind, string> = {
  Book: "lib-ink", Diary: "lib-diary", Magazine: "lib-pink", Paper: "lib-news", Column: "lib-col", Film: "lib-ink", TV: "lib-pink", Podcast: "lib-col", Music: "lib-news", Club: "lib-diary", Event: "lib-pink", Place: "lib-col", Play: "lib-pink", Photo: "lib-ink", Art: "lib-ink",
};

export function Cover({ w }: { w: PersonWork }) {
  const foot = (
    <span className="lib-foot">
      {w.roles.join(" · ")}
      {w.year && <> · {w.year}</>}
    </span>
  );
  // Music is an LP sleeve, films and TV a 35mm frame (Lisa, 4 Dec 2026), the same as on the AFTERPARTY pages.
  if (w.kind === "Music") return <LpCover name={w.name} year={w.year} src={w.cover} tag={w.roles[0] ?? "Music"} />;
  if (w.kind === "Film" || w.kind === "TV")
    return <FilmFrame name={w.name} year={w.year} src={w.cover} tag={w.kind} />;
  // Record sleeves are square (Lisa, 23 Nov 2026, Nick Egan's Library, layout B): the whole sleeve on top, the name strip under it.
  if (w.cover)
    return (
      <span className="lib-cv lib-book">
        <img src={w.cover} alt={`Cover of ${w.name}`} loading="lazy" decoding="async" />
        <span className="lib-strip">
          <span className="lib-nm">{w.name}</span>
          {foot}
        </span>
      </span>
    );
  return (
    <span className={`lib-cv lib-type ${w.offShow ? "lib-news" : COLOUR[w.kind]}`}>
      {/* Just the kind: no "not on the show yet" (Lisa, 14 Dec 2026, Leigh Bowery: "event boxes not on the show yet?" - "yes", all pages). */}
      <span className="lib-kind">{LABEL[w.kind]}</span>
      {w.logo ? (
        <>
          <img className="lib-logo" src={w.logo} alt={`${w.name} masthead`} loading="lazy" decoding="async" />
          <span className="lib-lines">{w.name}</span>
        </>
      ) : (
        <span className={`lib-mast${w.name.length > 44 ? " lib-mast-xl" : w.name.length > 24 ? " lib-mast-l" : ""}`}>{w.name}</span>
      )}
      {foot}
    </span>
  );
}

/** The little pink ▶ on a work tile (Lisa, 5 Dec 2026, living people baseline): plays the work's video in the
 *  "<first> on film" box next to the work box - the same button as the stage polaroids' ▶ on the club pages. */
function PlayWork({ name, vid }: { name: string; vid: string | undefined }) {
  if (!vid) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(WORK_PLAY, { detail: vid }))}
      aria-label={`Play the video of ${name}`}
      title={`Play the video of ${name}`}
      className="absolute -right-2 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#111] bg-pink text-[11px] text-white shadow-[2px_2px_0_#111] transition-transform hover:scale-110"
    >
      <span aria-hidden>▶</span>
    </button>
  );
}

/** An off-show work: no page of its own, so its cover links to where the work lives when we know (OTHER_WORKS url). */
function OffCover({ w }: { w: PersonWork }) {
  if (!w.url) return <Cover w={w} />;
  return (
    <a href={w.url} target="_blank" rel="noopener noreferrer" className="lib-hit" aria-label={`${w.name} (opens on another site)`}>
      <Cover w={w} />
    </a>
  );
}

/** A work's video by its name, its cover name or its name without the year ("Party Monster (2003)" = "Party Monster"). */
function playOf(play: Record<string, string> | undefined, w: PersonWork): string | undefined {
  if (!play) return undefined;
  return play[w.name] ?? (w.coverName ? play[w.coverName] : undefined) ?? play[w.name.replace(/\s*\((?:19|20)\d\d\)$/, "")];
}

export function TheirWork({ works, first, id = "their-work", play, groupsFirst, groupOf, foot }: { works: PersonWork[]; first: string; id?: string; play?: Record<string, string> | undefined; groupsFirst?: string[] | undefined; groupOf?: Record<string, string> | undefined; noNote?: boolean | undefined; foot?: ReactNode }) {
  if (!works.length) return null;
  // Works with a ▶ come first in the listing (Lisa, 13 Dec 2026: "work items with a play button the preference in listing").
  const hasPlay = (w: PersonWork) => (playOf(play, w) ? 0 : 1);
  const onShow = works.filter((w) => !w.offShow).sort((a, b) => hasPlay(a) - hasPlay(b));
  const off = works.filter((w) => w.offShow).sort((a, b) => hasPlay(a) - hasPlay(b));
  const groups: [string, PersonWork[]][] = [];
  for (const w of onShow) {
    const g = groupOf?.[w.name] ?? GROUP[w.kind];
    const have = groups.find(([k]) => k === g);
    if (have) have[1].push(w);
    else groups.push([g, [w]]);
  }
  // A page can pull some groups to the top (person-profiles workFirst, Lisa 12 Dec 2026: Fenton's Music above Magazines).
  if (groupsFirst?.length) {
    const rank = (g: string) => { const n = groupsFirst.indexOf(g); return n < 0 ? groupsFirst.length : n; };
    groups.sort((a, b) => rank(a[0]) - rank(b[0]));
  }
  // Then the groups that hold a ▶ before the ones without (stable, so workFirst still leads).
  if (play) {
    const any = (list: PersonWork[]) => (list.some((w) => playOf(play, w)) ? 0 : 1);
    const pinned = (g: string) => (groupsFirst?.includes(g) ? 0 : 1);
    groups.sort((a, b) => pinned(a[0]) - pinned(b[0]) || (pinned(a[0]) ? any(a[1]) - any(b[1]) : 0));
  }
  const many = onShow.length > 6 && groups.length > 1;
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="their-work">
      <h2 id={`${id}-h`} className={`${h} text-center`}>{first}'s work</h2>
      {/* No subtitle under the heading on any page (Lisa, 13 Dec 2026, baseline: "take the subtitle of 'xxx work' away
          from all pages"). `noNote` is kept only so older callers still compile. */}
      {/* No group label ("Films", "Books"...) under the heading either (Lisa, 13 Dec 2026, "is the subtitle under work still
          showing on pages?"): the groups keep their order in one grid, and each tile already says its kind. */}
      {[["", many ? groups.flatMap(([, list]) => list) : onShow] as [string, PersonWork[]]].filter(([, list]) => list.length).map(([g, list], i, all) => (
        <div key={g || "all"}>
          <ul className="lib-grid their-work-grid">
            {list.map((w) => (
              <li key={w.slug ?? w.name} className="lib-item" data-play={playOf(play, w) ? "1" : undefined}>
                <Link to="/explore/$slug" params={{ slug: w.slug! }} className="lib-hit">
                  <Cover w={w} />
                </Link>
                <PlayWork name={w.name} vid={playOf(play, w)} />
              </li>
            ))}
            {/* Works no guest has dropped yet: same row when the list is short, dashed, no link. */}
            {!many && i === all.length - 1 && off.map((w) => (
              <li key={w.name} className="lib-item their-work-off" data-play={playOf(play, w) ? "1" : undefined}>
                <OffCover w={w} />
                <PlayWork name={w.name} vid={playOf(play, w)} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      {!many && onShow.length === 0 && off.length > 0 && (
        <ul className="lib-grid their-work-grid">
          {off.map((w) => (
            <li key={w.name} className="lib-item their-work-off" data-play={playOf(play, w) ? "1" : undefined}>
              <OffCover w={w} />
              <PlayWork name={w.name} vid={playOf(play, w)} />
            </li>
          ))}
        </ul>
      )}
      {many && off.length > 0 && (
        <>
          {/* Lisa, 13 Dec 2026 (Marlene Dietrich): "turn 'Not dropped on the show yet' into 'more about [name]'" - every page. */}
          <h3 className="their-work-group">More about {first}</h3>
          <ul className="lib-grid their-work-grid">
            {off.map((w) => (
              <li key={w.name} className="lib-item their-work-off" data-play={playOf(play, w) ? "1" : undefined}>
                <OffCover w={w} />
                <PlayWork name={w.name} vid={playOf(play, w)} />
              </li>
            ))}
          </ul>
        </>
      )}
      {foot}
    </section>
  );
}

/** A maker's own tapes (Lisa, 27 Nov 2026: "make a moving image page for each video work of nelson"): typed tiles - no stills
 *  from the tapes - each opening the tape's Moving Images page. They stay off the Library shelves. */
export function TheirTapes({ tapes, first }: { tapes: { slug: string; title: string; year?: string | undefined; whole: boolean }[]; first: string }) {
  if (!tapes.length) return null;
  return (
    <section id="tapes" aria-labelledby="tapes-h" className="their-work">
      <h2 id="tapes-h" className={`${h} text-center`}>{first}'s tapes</h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted-foreground">
        {tapes.length} of {first}'s videos are in the AFTERPARTY playlists - tap one for its page, who is on it and where it came up on the show.
      </p>
      <ul className="lib-grid their-work-grid">
        {tapes.map((t) => (
          <li key={t.slug} className="lib-item">
            <Link to="/library/moving-images/$slug" params={{ slug: t.slug }} className="lib-hit">
              <span className={`lib-cv lib-type ${t.whole ? "lib-ink" : "lib-pink"}`}>
                <span className="lib-kind">{t.whole ? "Video diary" : "Clip"}</span>
                <span className={`lib-mast${t.title.length > 44 ? " lib-mast-xl" : t.title.length > 24 ? " lib-mast-l" : ""}`}>{t.title}</span>
                <span className="lib-foot">{t.whole ? "▶ The whole tape" : "▶ A clip"}{t.year && <> · {t.year}</>}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
