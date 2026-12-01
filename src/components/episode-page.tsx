import { Timestamp, useEpisodePlayer } from "@/components/episode-player";
import { linkPlace, showsReadMore } from "@/lib/link-label";
import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { EntityLink } from "@/components/entity-link";
import { EntityText } from "@/components/entity-text";
import { GuestAboutBox, headerColumns } from "@/components/guest-about";
import { cardTo } from "@/lib/card-link";
import { episodeById, stageName } from "@/data/episodes";
import { MoodSpectrum } from "@/components/mood-spectrum";
import { SiteFooter } from "@/components/site-footer";
import { isOtherShowGuest } from "@/lib/show-guests";
import { ShareButton } from "@/components/share-button";
import { formatDate, toSeconds } from "@/lib/time";
import { polaroidThumb } from "@/lib/polaroids";
import { MentorTree } from "@/components/mentor-tree";
import { TREE_ON_PAGE } from "@/lib/mentor-tree";
import { ConnectorBadge, HallOfFameBadge } from "@/components/badges";
import { RoomsMapSection } from "@/components/map-sections";
import { getEpisodeMap } from "@/lib/episode-map.functions";
import type { RoomsMap } from "@/lib/map-view";
import { LinkDataProvider } from "@/lib/link-index";
import { isPlace } from "@/data/categories";
import type { EpisodeView, Ref } from "@/lib/guest-about";
import { useRedesign } from "@/components/afterparty-v2-switch";

export type { Ref };

type Sort = "mentions" | "all" | "time";

// Filter chip: only the other Night Fever guests this episode mentions
const NIGHT_FEVER = "Night Fever";

/** One Afterparty page (Lisa's episode index): header, mood boards and the full reference list. Every episode route renders this
 *  with its own data - add a new episode by copying one of the small route files, never by copying this page. */
/** The reference list's Map view, next to the category buttons. */
const MAP_VIEW = "Map";

type EpisodePageProps = Parameters<typeof EpisodePageLive>[0];

/** The redesign (frozen baseline spec v1, 1 Dec 2026) shows instead only behind the hidden switch (?redesign). */
export function EpisodePage(props: EpisodePageProps) {
  const redesign = useRedesign(props.id);
  return redesign ?? <EpisodePageLive {...props} />;
}

function EpisodePageLive({
  id,
  view,
  title,
  subtitle,
  released,
  blurb,
}: {
  id: string;
  /** The reference list and the guest's About parts with their cross-links, worked out on the server
   *  (src/lib/episode-view.server.ts, page weight 28 Nov 2026), so the page doesn't download the whole A–Z. */
  view: EpisodeView;
  /** The guest's name as the page heading. */
  title: string;
  /** One line under the name (what the guest is known for). */
  subtitle?: string;
  /** "Released 7 Oct 2026 · 1:01:07 as a podcast" */
  released?: string;
  /** What happens in the episode, after the reference count. */
  blurb?: string;
}) {
  useEpisodePlayer(id);
  const thisEpisode = episodeById(id);
  // The guest's polaroid photo fills the header box, text on paper cards on top (Lisa, 2 Nov 2026, option B).
  const photo = polaroidThumb(id, 1024);
  // One page per guest (Lisa, 1 Nov 2026): the guest's A–Z card lives on this page too.
  const refs = view.refs;
  const about = view.about ?? undefined;
  const { tree, connector } = view;
  // "Visit <guest>'s Library" (Lisa, 22 Nov 2026, option B): what they made and what was dropped on this AFTERPARTY, on
  // their own Library page (src/routes/library_.$slug.tsx), from a button next to the Jukebox.
  const hasLibrary = view.hasLibrary;
  // Mentor score and Top of the drop go under whichever column is shorter, so neither side ends in a blank (Lisa, 2 Nov 2026).
  const columns = useMemo(
    () =>
      about ? headerColumns(about, id, blurb ?? thisEpisode.blurb ?? "") : { left: [], right: [] },
    [about, id, blurb, thisEpisode.blurb],
  );
  const [sort, setSort] = useState<Sort>("mentions");
  const [cat, setCat] = useState("All");
  // The reference list's Map view (Lisa, 27 Nov 2026, "M2 plus M3 button"): every club and place the guest names, as
  // numbered stops in the order they come up. Drawn on the server and fetched the first time the view opens. The header
  // button "Follow <guest>'s nights out" opens it, and so does a link to #nights-out.
  const hasPlaces = refs.some((r) => isPlace(r.category) && r.time && r.time !== "On camera");
  const [nightsOut, setNightsOut] = useState<RoomsMap | null | undefined>(undefined);
  useEffect(() => {
    if (cat !== MAP_VIEW || nightsOut !== undefined) return;
    getEpisodeMap({ data: id })
      .then((m) => setNightsOut(m))
      .catch(() => setNightsOut(null));
  }, [cat, id, nightsOut]);
  useEffect(() => {
    if (hasPlaces && window.location.hash === "#nights-out") setCat(MAP_VIEW);
  }, [hasPlaces]);
  const openNightsOut = () => {
    setCat(MAP_VIEW);
    document.getElementById("nights-out")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const enriched = refs;

  const cats = ["All", ...Array.from(new Set(refs.map((r) => r.category)))];
  const list = enriched
    .filter((r) =>
      cat === "Fashion"
        ? r.fashion !== undefined
        : cat === NIGHT_FEVER
          ? isOtherShowGuest(r.name, thisEpisode.guest)
          : cat === "All" || r.category === cat,
    )
    .sort((a, b) => {
      if (a.time === "On camera" || b.time === "On camera") {
        if (a.time === b.time) return a.rank - b.rank;
        return a.time === "On camera" ? 1 : -1;
      }
      if (sort === "time") return toSeconds(a.time) - toSeconds(b.time);
      if (sort === "all") return b.everywhere - a.everywhere || b.mentions - a.mentions;
      return b.mentions - a.mentions || toSeconds(a.time) - toSeconds(b.time);
    });
  const moods = refs.filter((r) => r.category === "Mood");

  const btn = (on: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm transition ${
      on
        ? "border-gold bg-gold text-gold-foreground"
        : "border-border text-muted-foreground hover:border-pink hover:bg-pink hover:text-pink-foreground"
    }`;

  return (
    <LinkDataProvider value={view.links}>
      <main className="episode-page min-h-screen bg-background text-foreground">
        <section className="relative px-6 pb-12 pt-14">
          <div
            className={`relative z-10 mx-auto overflow-hidden border-2 border-gold bg-card px-6 py-8 text-center shadow-[6px_8px_0_var(--color-gold)] sm:px-10 ${about ? "max-w-6xl md:grid md:grid-cols-[3fr_2fr] md:gap-10" : "max-w-4xl"} ${photo ? "ep-photo-head" : ""}`}
            style={photo ? ({ "--ep-photo": `url(${photo})` } as CSSProperties) : undefined}
          >
            <div className="ep-head-text relative">
              <Link
                to="/episodes"
                className="text-xs font-medium uppercase tracking-[0.2em] text-gold hover:text-pink"
              >
                &larr; More Afterparties
              </Link>
              <p className="mt-6 text-sm uppercase tracking-[0.2em] text-pink">
                Season {thisEpisode.season} · Episode {thisEpisode.episode}
                {thisEpisode.part}
              </p>
              {/* A very long single word (e.g. "XTRAVAGANZA") gets ep-long-word, so it shrinks to fit the card on phones (styles.css). */}
              <h1
                className={`mt-2 text-5xl font-bold tracking-tight text-cream text-glow sm:text-6xl ${Math.max(...title.split(/\s+/).map((w) => w.length)) >= 10 ? "ep-long-word" : ""}`}
              >
                {title}
              </h1>
              {subtitle && <p className="mt-4 text-gold">{subtitle}</p>}
              <p className="mt-2 text-sm text-muted-foreground">
                {released ??
                  `Released ${formatDate(thisEpisode.released)} · ${thisEpisode.runtime}`}
                {/* Next to the release line: the day this AFTERPARTY went up on the site (Lisa, 2 Nov 2026). */}
                {" · "}AFTERPARTY launched {formatDate(thisEpisode.afterpartyLive)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {refs.length} references · {refs.reduce((total, r) => total + r.mentions, 0)}{" "}
                mentions
              </p>
              {/* Badges (Lisa, 21 Nov 2026): gold for the Hall of Fame top 10, pink for places 11-100 of the top 100 (great connectors, src/lib/connector-rank.ts) - one badge per person. */}
              {(tree || connector) && (
                <p className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold uppercase tracking-wider text-cream">
                  {tree && (
                    <span className="inline-flex items-center gap-2">
                      <HallOfFameBadge rank={tree.rank} small />
                      {TREE_ON_PAGE.has(about!.slug) ? (
                        <a href="#mentor-tree" className="hover:text-pink">
                          Hall of Fame
                        </a>
                      ) : (
                        <Link to="/hall-of-fame" className="hover:text-pink">
                          Hall of Fame
                        </Link>
                      )}
                    </span>
                  )}
                  {connector && !tree && (
                    <span className="inline-flex items-center gap-2">
                      <ConnectorBadge rank={connector} small />
                      <Link to="/hall-of-fame" hash="top-100" className="hover:text-pink">
                        Great connector
                      </Link>
                    </span>
                  )}
                </p>
              )}
              <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
                {blurb ?? thisEpisode.blurb}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/jukebox"
                  search={{ afterparty: id }}
                  className="inline-block rounded-full bg-pink text-pink-foreground border-2 border-pink transition hover:bg-card hover:border-cream hover:text-cream px-6 py-3 font-semibold"
                >
                  Turn on the AFTERPARTY JUKEBOX
                </Link>
                {hasLibrary && (
                  <Link
                    to="/library/$slug"
                    params={{ slug: about!.slug }}
                    className="inline-block rounded-full border-2 border-cream bg-card text-cream transition hover:bg-pink hover:border-pink hover:text-pink-foreground px-6 py-3 font-semibold"
                  >
                    Visit {stageName(thisEpisode.guest)}'s Library
                  </Link>
                )}
                {hasPlaces && (
                  <a
                    href="#nights-out"
                    onClick={(ev) => {
                      ev.preventDefault();
                      openNightsOut();
                    }}
                    className="inline-block rounded-full border-2 border-cream bg-card text-cream transition hover:bg-pink hover:border-pink hover:text-pink-foreground px-6 py-3 font-semibold"
                  >
                    Follow {stageName(thisEpisode.guest)}'s nights out
                  </a>
                )}
                <ShareButton
                  path={`/episodes/${id}`}
                  title={`${stageName(thisEpisode.guest)}'s AFTERPARTY – Night Fever`}
                  className="inline-block rounded-full border-2 border-cream bg-card text-cream transition hover:bg-pink hover:border-pink hover:text-pink-foreground px-6 py-3 font-semibold"
                />
              </div>
              {/* Mentor score and Top of the drop: here or under the Timeline, whichever column is shorter (headerColumns). */}
              {about && columns.left.length > 0 && (
                <div className="mt-8 border-t-2 border-gold pt-6 empty:hidden">
                  <GuestAboutBox a={about} parts={columns.left} />
                </div>
              )}
            </div>
            {/* One page per guest (Lisa, 1 Nov 2026, option B): the guest's A–Z card is a side column inside the AFTERPARTY header box (below the buttons on phones). */}
            {about && (
              <div
                id="about-guest"
                className="ep-head-side relative mt-8 border-t-2 border-gold pt-6 md:mt-0 md:border-l-2 md:border-t-0 md:pl-8 md:pt-0"
              >
                <GuestAboutBox a={about} parts={columns.right} />
              </div>
            )}
          </div>
        </section>

        {/* Hall of Fame family tree (Lisa, 21 Nov 2026): only the top 10 mentors get one, under their AFTERPARTY header;
          for now only the pages in TREE_ON_PAGE show it. */}
        {tree && TREE_ON_PAGE.has(about!.slug) && (
          <section className="px-6 pb-14">
            <div className="mx-auto max-w-6xl">
              <MentorTree t={tree} badge={<HallOfFameBadge rank={tree.rank} />} foldable />
            </div>
          </section>
        )}

        <section aria-labelledby="episode-mood" className="px-6 pb-12">
          <div className="mx-auto max-w-5xl">
            <h2 id="episode-mood" className="text-3xl font-bold text-cream">
              Mood of the episode
            </h2>
          </div>
          <MoodSpectrum
            episodeId={id}
            nested
            moods={moods.filter((m) => m.time === "On camera")}
            id="presenter-looks"
            title="On screen"
          />
          <MoodSpectrum
            episodeId={id}
            nested
            moods={moods.filter((m) => m.time !== "On camera")}
            id="story-looks"
            title="In the stories"
          />
        </section>

        <section id="nights-out" className="scroll-mt-24 px-6 pb-24">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div className="flex flex-wrap gap-2">
                <span className="self-center text-sm text-muted-foreground">Sort by:</span>
                <Button
                  variant="outline"
                  aria-pressed={sort === "mentions"}
                  className={btn(sort === "mentions")}
                  onClick={() => setSort("mentions")}
                >
                  Most mentioned here
                </Button>
                <Button
                  variant="outline"
                  aria-pressed={sort === "all"}
                  className={btn(sort === "all")}
                  onClick={() => setSort("all")}
                >
                  Most mentioned across all
                </Button>
                <Button
                  variant="outline"
                  aria-pressed={sort === "time"}
                  className={btn(sort === "time")}
                  onClick={() => setSort("time")}
                >
                  Timestamp
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  ...cats,
                  "Fashion",
                  ...(refs.some((r) => isOtherShowGuest(r.name, thisEpisode.guest))
                    ? [NIGHT_FEVER]
                    : []),
                  ...(hasPlaces ? [MAP_VIEW] : []),
                ].map((c) => (
                  <Button
                    variant="outline"
                    aria-pressed={cat === c}
                    key={c}
                    className={btn(cat === c)}
                    onClick={() => setCat(c)}
                  >
                    {c === "All" ? (
                      <>
                        <span className="uppercase">Everything</span>
                        <span className="ml-1.5 opacity-70">{refs.length}</span>
                      </>
                    ) : (
                      c
                    )}
                  </Button>
                ))}
              </div>
            </div>

            {cat === MAP_VIEW ? (
              <div className="mt-8">
                {nightsOut === undefined ? (
                  <p className="text-center text-sm text-muted-foreground">
                    Drawing the map&hellip;
                  </p>
                ) : nightsOut ? (
                  <RoomsMapSection
                    r={nightsOut}
                    first={stageName(thisEpisode.guest)}
                    id="nights-out-map"
                    episode={id}
                    title={`Follow ${stageName(thisEpisode.guest)}'s nights out`}
                    intro={`Every club and place ${stageName(thisEpisode.guest)} talks about, numbered in the order they come up in the episode. Tap a ▶ time code to hear that moment.`}
                  />
                ) : (
                  <p className="text-center text-sm text-muted-foreground">
                    No New York clubs or places to put on the map in this episode.
                  </p>
                )}
              </div>
            ) : (
              <ul aria-label="Episode references" className="mt-6 divide-y divide-border">
                {list.map((r, i) => (
                  <li key={r.name + i} className="grid gap-3 py-5 sm:grid-cols-[90px_1fr_auto]">
                    {r.time === "On camera" ? (
                      <span className="text-sm text-gold">On camera</span>
                    ) : (
                      <Timestamp episodeId={id} time={r.time} className="text-sm" />
                    )}
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        {r.link ? (
                          <EntityLink
                            name={r.name}
                            className="text-lg font-semibold text-cream underline decoration-border underline-offset-4 hover:text-pink"
                          />
                        ) : (
                          <span className="text-lg font-semibold text-cream">{r.name}</span>
                        )}
                        {showsReadMore(r.link) && (
                          <a
                            href={r.link}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Read about ${r.name} ${linkPlace(r.link)}`}
                            title={`Read more ${linkPlace(r.link)}`}
                            className="text-xs text-muted-foreground hover:text-gold"
                          >
                            ↗
                          </a>
                        )}
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground">
                          {r.category}
                        </span>
                        {r.status !== "Confirmed" && (
                          <span className="rounded-full border border-gold/40 px-2.5 py-0.5 text-xs text-gold">
                            {r.status}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        <EntityText text={r.context} self={r.name} />
                      </p>
                      {r.fashion && (
                        <p className="mt-2 text-sm text-muted-foreground">
                          <span className="mr-2 text-xs font-medium uppercase text-gold">
                            Fashion
                          </span>
                          <EntityText text={r.fashion} self={r.name} />
                        </p>
                      )}
                      {r.heard && r.heard !== r.name && r.heard !== "—" && (
                        <p className="mt-1 text-xs italic text-muted-foreground/70">
                          Heard as &ldquo;{r.heard}&rdquo;
                        </p>
                      )}
                      {(r.guestSlug || r.events.length > 0) && (
                        <div className="mt-2 flex flex-wrap gap-2 text-xs">
                          {r.guestSlug && (
                            <Link
                              {...cardTo(r.guestSlug)}
                              className="rounded-full border border-pink/50 px-2.5 py-0.5 text-pink hover:bg-pink hover:text-pink-foreground"
                            >
                              A Night Fever guest &rarr;
                            </Link>
                          )}
                          {r.events.map((e) => (
                            <Link
                              key={e.id}
                              to="/timeline"
                              hash={`ev-${e.id}`}
                              className="rounded-full border border-border px-2.5 py-0.5 text-muted-foreground hover:text-gold"
                            >
                              {e.year}: {e.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-right text-sm text-muted-foreground sm:w-28">
                      <span className="text-2xl font-bold text-cream">
                        {r.mentions === 0 ? "—" : r.mentions}
                      </span>
                      <div className="text-xs">in this episode</div>
                      {r.everywhere > 0 && r.everywhere !== r.mentions && (
                        <div className="mt-1 text-xs text-gold">{r.everywhere} across all</div>
                      )}
                      {r.everywhere > 0 && r.everywhere === r.mentions && (
                        <div className="mt-1 text-xs text-muted-foreground/70">
                          {r.namedOn > 0
                            ? `only counted here · named on ${r.namedOn} more card${r.namedOn > 1 ? "s" : ""}`
                            : "this episode only"}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-8 text-xs text-muted-foreground">
              The big number counts mentions in this episode. The gold number counts the same name
              across all episodes on the site. Timestamps mark the first mention. Spot something
              wrong? Tell me!{" "}
              <Link to="/network" className="text-gold hover:text-pink">
                Dive into the Network &rarr;
              </Link>
            </p>
          </div>
        </section>
        <SiteFooter />
      </main>
    </LinkDataProvider>
  );
}
