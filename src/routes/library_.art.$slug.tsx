import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ONE_PAGE_WORKS } from "@/data/one-page-works";
import { SiteFooter } from "@/components/site-footer";
import { Timestamp } from "@/components/episode-player";
import { TrailerJukebox } from "@/components/library-item";
import { episodePath } from "@/data/episodes";
import { getArtPage } from "@/lib/art-page.functions";
import type { ArtPageView, Named } from "@/lib/art-page.server";
import { pageHead, siteTitle, fitDescription, libraryPageLd, pieceTitles, pieceWithClub, forWhatWithClub, ART_TITLES, ART_DESCRIPTIONS } from "@/lib/seo";
import "@fontsource/covered-by-your-grace/400.css";
import { QuoteName } from "@/components/quote-name";
import { TellMe } from "@/components/tell-me";

// One page per piece on the Library's Cover art & posters shelf (Lisa, 24 Nov 2026): the artwork big on the side, then
// what it was made for, who made the art, everyone else credited, what the guests said about it and its video.
// Data: src/lib/art-page.server.ts.

export const Route = createFileRoute("/library_/art/$slug")({
  staticData: { sitemap: false },
  loader: async ({ params }) => {
    // One page per work (Lisa, 13 Dec 2026): its title card lives on the Moving Images page now.
    if (ONE_PAGE_WORKS.has(params.slug))
      throw redirect({ to: "/library/moving-images/$slug", params: { slug: params.slug }, statusCode: 301 });
    const v = await getArtPage({ data: params.slug });
    if (!v) throw notFound();
    // A film poster or TV title card: one page per film or show (Lisa, 17 Dec 2026), see ArtPiece.screen.
    if ("moved" in v) throw redirect({ to: "/library/moving-images/$slug", params: { slug: v.moved }, statusCode: 301 });
    return v;
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    const v = loaderData;
    const path = `/library/art/${v.page}`;
    // A club piece leads with the piece itself, like its page does - two Palladium posters had the same title (clean-up, 28 Nov 2026).
    // A long piece name loses its " · " parts from the end (SEO check, 8 Dec 2026), see pieceTitles.
    // A hand-written title where the cut lost the names people search for (search pages, 12 Dec 2026), see ART_TITLES.
    // A club piece names its club in the title and the description (health check, 14 Dec 2026), see pieceWithClub.
    const clubPiece = v.piece !== v.name && v.kind.startsWith("Club");
    const title = ART_TITLES[v.page]
      ? siteTitle(ART_TITLES[v.page]!)
      : clubPiece
        ? siteTitle(pieceTitles(pieceWithClub(v.piece, v.name)))
        : siteTitle([`${v.name} – ${v.kind.toLowerCase()}`, ...pieceTitles(v.name)]);
    // A hand-written description where the piece's name was all the page could say (search pages, 15 Dec 2026).
    // A club piece's date joins its line when the line has no year, so a club's yearly cards don't share one description
    // (clean-up, 23 Dec 2026: three Danceteria "No Entiendes" cards read the same).
    const what = clubPiece ? forWhatWithClub(v.forWhat, v.name) : v.forWhat;
    const year = v.date?.match(/\b(?:19|20)\d\d\b/)?.[0];
    const dated = year && !what.includes(year) ? `${what.replace(/\.$/, "")}, ${v.date}.` : what;
    const description = ART_DESCRIPTIONS[v.page] ?? fitDescription(dated, [
      " Who made it, everyone credited on it and what the Night Fever guests said about it.",
      " Who made it and what the Night Fever guests said about it.",
      " What the Night Fever guests said about it.",
      "",
    ]);
    // Its own share picture: the piece on the pink halftone (scripts/og-library.py, SEO check 8 Dec 2026).
    const image = v.share ? `/og/library/art/${v.page}.jpg` : "/og/library.jpg";
    const head = pageHead({ path, title, description, image });
    return { ...head, scripts: [libraryPageLd(path, title, description, { "@type": "VisualArtwork", name: v.piece, artform: v.kind })] };
  },
  component: ArtPage,
});

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

function Name({ n }: { n: Named }) {
  return n.href ? (
    <a href={n.href} className="art-name">
      {n.name}
    </a>
  ) : (
    <span className="art-name-plain">{n.name}</span>
  );
}

function People({ people }: { people: Named[] }) {
  return (
    <>
      {people.map((p, i) => (
        <span key={p.name}>
          {i > 0 && (i === people.length - 1 ? " and " : ", ")}
          <Name n={p} />
        </span>
      ))}
    </>
  );
}

function ArtPage() {
  const v = Route.useLoaderData() as ArtPageView;
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
        <nav className="art-crumbs" aria-label="Where you are">
          <Link to="/library" className="art-name">
            Library
          </Link>{" "}
          ·{" "}
          <Link to="/library" search={{ cat: "art" }} className="art-name">
            Cover art &amp; posters
          </Link>{" "}
          · <span>{v.group}</span>
        </nav>

        <div className="art-page">
          {/* The artwork itself, big, on the side (Lisa, 24 Nov 2026) - whole, never cropped, with its credit. */}
          <figure className="art-big">
            <div className="art-frame">
              <img src={v.src} alt={v.alt} width={v.w} height={v.h} decoding="async" />
            </div>
            <figcaption>{v.credit}</figcaption>
          </figure>

          <div className="art-text">
            <p className="art-tag">
              {v.kind}
              {v.date ? ` · ${v.date}` : ""}
            </p>
            <h1
              className={`art-title${(v.kind.startsWith("Club") ? v.piece : v.name).length > 28 ? " art-title-long" : ""}`}
            >
              {v.piece !== v.name && v.kind.startsWith("Club") && v.piece.split(", ").includes(v.name) ? (
                // The piece already names its club ("…, card, Limelight, 1991"): the club links right there instead of
                // a second "at Limelight" after it (search pages, 13 Dec 2026: 276 of 374 club pieces said it twice).
                v.piece.split(", ").map((part, i) => (
                  <span key={i}>
                    {i > 0 && ", "}
                    {part === v.name ? (
                      <a href={v.href} className="art-name">
                        {part}
                      </a>
                    ) : (
                      part
                    )}
                  </span>
                ))
              ) : v.piece !== v.name && v.kind.startsWith("Club") ? (
                <>
                  {v.piece}{" "}
                  <span className="art-title-sub">
                    at{" "}
                    <a href={v.href} className="art-name">
                      {v.name}
                    </a>
                  </span>
                </>
              ) : (
                <a href={v.href} className="art-name">
                  {v.name}
                </a>
              )}
            </h1>
            <p className="art-for">{v.forWhat}</p>
            {v.club && v.club.pieces > 1 && (
              // Where the piece sits in its club's run (17 Dec 2026): the club in one line and the count.
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Piece {v.club.at} of {v.club.pieces} from{" "}
                <a href={v.href} className="art-name">
                  {v.name}
                </a>{" "}
                in the Library{v.club.line ? ` - ${v.club.line}` : ""}.
                {v.club.year && (
                  <>
                    {" "}
                    {v.club.year.year} at {v.name}: {v.club.year.lines.join("; ")}.
                  </>
                )}
              </p>
            )}
            {v.intro && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.intro}</p>
            )}

            <section className="art-box mt-8" aria-labelledby="art-made">
              <h2 id="art-made" className={h}>
                Who made the art
              </h2>
              {v.art.length ? (
                <dl className="art-credits mt-4">
                  {v.art.map((r) => (
                    <div key={r.role}>
                      <dt>{r.role}</dt>
                      <dd>
                        {r.people.map(
                          (p) =>
                            p.polaroid && (
                              <img
                                key={p.name}
                                src={p.polaroid}
                                alt=""
                                className="art-face"
                                width={240}
                                height={240}
                                loading="lazy"
                              />
                            ),
                        )}
                        <People people={r.people} />
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">
                  The {v.kind.toLowerCase()} doesn&rsquo;t name its designer, and neither does
                  anything we can check. Know who made it? <TellMe about="Who made the art" />.
                </p>
              )}
            </section>

            {(v.credited.length > 0 || v.onIt.length > 0) && (
              <section className="art-box mt-6" aria-labelledby="art-credited">
                <h2 id="art-credited" className={h}>
                  {v.onIt.length ? "Who's on it" : "Everyone credited"}
                </h2>
                {v.onIt.length > 0 && (
                  <p className="art-on-it mt-4">
                    <People people={v.onIt} />
                  </p>
                )}
                {v.credited.length > 0 && (
                  <dl className="art-credits mt-4">
                    {v.credited.map((r) => (
                      <div key={r.role}>
                        <dt>{r.role}</dt>
                        <dd>
                          <People people={r.people} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                <p className="mt-4 text-xs text-muted-foreground">
                  From the{" "}
                  {v.kind.startsWith("Club")
                    ? "piece itself and its archive listing"
                    : "work's own credits"}{" "}
                  - names with a page on the site link to it.
                </p>
              </section>
            )}
          </div>
        </div>

        {v.quotes.length > 0 && (
          <section className="mt-14" aria-labelledby="art-said">
            <h2 id="art-said" className={h}>
              What the guests said{v.kind.startsWith("Club") ? ` about ${v.name}` : ""}
            </h2>
            <ul className="lit-quotes mt-5">
              {v.quotes.map((q) => (
                <li key={q.episodeId + q.time} className="lit-quote">
                  <blockquote>{q.quote}</blockquote>
                  <p className="lit-quote-who">
                    {q.polaroid && (
                      <img
                        src={q.polaroid}
                        alt=""
                        width={240}
                        height={240}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    <span>
                      <QuoteName who={q.who} episodeId={q.episodeId} className="art-name font-semibold" />
                      <br />
                      {q.short} · <Timestamp episodeId={q.episodeId} time={q.time} />
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* A club piece: the people on it, and how each came up on the show (17 Dec 2026) - what this piece has that the
            club's other pieces don't. */}
        {v.people.length > 0 && (
          <section className="mt-12" aria-labelledby="art-people">
            <h2 id="art-people" className={h}>
              Who&rsquo;s on it, on the show
            </h2>
            <ul className="art-moments mt-4">
              {v.people.map((p) => (
                <li key={p.name}>
                  {p.polaroid && (
                    <img src={p.polaroid} alt="" width={240} height={240} loading="lazy" decoding="async" className="art-face" />
                  )}
                  <div>
                    <Name n={p} />
                    {p.lines.map((m) => (
                      <p key={m.episodeId + m.time} className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
                        <Link to={episodePath(m.episodeId as never)} className="art-name">
                          {m.short} · {m.guest}
                        </Link>{" "}
                        <Timestamp episodeId={m.episodeId} time={m.time} /> {m.context}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Guests who name it without a quote yet: how it came up, with the moment to play (episode mention lines rule). */}
        {v.moments.length > 0 && (
          <section className="mt-12" aria-labelledby="art-came-up">
            <h2 id="art-came-up" className={h}>
              How it came up on the show
            </h2>
            <ul className="art-moments mt-4">
              {v.moments.map((m) => (
                <li key={m.episodeId + m.time}>
                  {m.polaroid && (
                    <img
                      src={m.polaroid}
                      alt=""
                      width={240}
                      height={240}
                      loading="lazy"
                      decoding="async"
                      className="art-face"
                    />
                  )}
                  <div>
                    <Link to={episodePath(m.episodeId as never)} className="art-name font-semibold">
                      {m.short} · {m.guest}
                    </Link>{" "}
                    <Timestamp episodeId={m.episodeId} time={m.time} />
                    <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
                      {m.context}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {v.videos.length > 0 && (
          <div className="mt-12">
            <TrailerJukebox trailers={v.videos} name={v.name} />
          </div>
        )}

        {v.more.length > 0 && (
          <section className="mt-14" aria-labelledby="art-more">
            <h2 id="art-more" className={h}>
              {v.club && v.club.pieces > 4 ? `More from ${v.name}` : `More ${v.kind.toLowerCase()}s`}
            </h2>
            <ul className="art-more mt-5">
              {v.more.map((m) => (
                <li key={m.page}>
                  <Link to="/library/art/$slug" params={{ slug: m.page }} className="art-more-hit">
                    <span className="art-more-pic">
                      <img
                        src={m.src}
                        alt={`${m.piece} - ${m.name}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="art-name">{m.caption ?? m.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <SiteFooter />
    </main>
  );
}
