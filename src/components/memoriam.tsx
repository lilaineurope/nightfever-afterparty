import { EpisodeMentions, refRows } from "@/components/episode-mentions";
import type { Ref } from "@/data/entities";
import { useState, type ReactNode } from "react";
import { LevelList } from "@/components/level-columns";
import { pileChunks, SplitColumns } from "@/components/split-columns";
import { Link } from "@tanstack/react-router";
import { Timestamp } from "@/components/episode-player";
import { NamePile } from "@/components/name-pile";
import { ProfileVideos } from "@/components/profile-videos";
import { PictureGallery } from "@/components/picture-gallery";
import { DressBox, LookFilm } from "@/components/dress-box";
import { EntityText } from "@/components/entity-text";
import { LINK_CLASS } from "@/components/show-text";
import { polaroidThumb } from "@/lib/polaroids";
import { episodeById, episodePath } from "@/data/episodes";
import type { Memoriam } from "@/data/memoriam";
import type { SceneEvent } from "@/data/scene";
import { storyWithScene } from "@/components/person-profile";
import type { OfficialSite } from "@/data/memoriam-official";
import { OfficialSiteBox } from "@/components/official-site";
import { InstagramBox } from "@/components/instagram-box";
import { LooksBox } from "@/components/looks-box";
import { NewFilmBox } from "@/components/new-film-box";

import { QuoteName } from "@/components/quote-name";

/** "haring.com" from "https://www.haring.com/". */

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/** In memoriam (Lisa, 4 Nov 2026, option C): dates, story, "Remembered by the guests" wall, and their story box.
 *  Sits above the usual A–Z card sections. */
export function MemoriamSections({ m, name, faces, side, polaroid, official, work, scene = [], refs = [] }: { refs?: Ref[]; m: Memoriam; name: string; faces?: Record<string, { src: string; framed?: boolean; mast?: "light" | "dark" }>; side?: ReactNode | ReactNode[]; polaroid?: string | undefined; official?: OfficialSite | undefined; work?: ReactNode; scene?: SceneEvent[] }) {
  const first = m.first ?? name.split(" ")[0];
  // A quote marked `more` waits behind the button so the wall stays even (as on the living pages, Lisa 13 Dec 2026, RuPaul;
  // In memoriam since Jean-Michel Basquiat, 16 Dec 2026).
  const [all, setAll] = useState(false);
  const said = all ? m.said : m.said.filter((s) => !s.more);
  const hidden = m.said.length - m.said.filter((s) => !s.more).length;
  return (
    <>
      <div className="pt-4 text-center">
        <p className="font-[family-name:var(--font-flyer)] text-4xl uppercase tracking-wide text-foreground md:text-5xl">
          {m.born ? <>{m.born} – {m.died}</> : <>Died {m.died}</>}
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-card-foreground/85"><EntityText text={m.story} self={name} story /></p>
      </div>

      {/* A new film about them, right under the story (Lisa, 16 Dec 2026, Jean-Michel Basquiat on Netflix). */}
      {m.film && <NewFilmBox film={m.film} self={name} faces={faces} />}

      {m.said.length > 0 && (
        <section>
          <h2 className={`${h} text-center`}>Remembered by the guests</h2>
          <div className={said.length === 1 ? "mx-auto mt-10 grid max-w-sm gap-10" : said.length === 2 ? "mx-auto mt-10 grid max-w-3xl gap-10 sm:grid-cols-2" : "mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3"}>
            {said.map((s) => {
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
                    {s.context && <span className="mb-2 block font-[family-name:var(--font-mono-body)] text-[11px] uppercase leading-snug tracking-wide text-[#6b6460]">{s.context}</span>}
                    &ldquo;{s.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 flex items-end justify-between gap-2 text-xs">
                    <span className="font-semibold">
                      <QuoteName who={s.who} episodeId={s.episode} />
                      <br />
                      <Link to={episodePath(ep.id)} className="font-normal text-[#555] hover:text-pink">
                        {s.who === ep.guest ? code : `${code} · ${ep.guest}`}
                      </Link>
                    </span>
                    <Timestamp episodeId={s.episode} time={s.time} />
                  </figcaption>
                </figure>
              );
            })}
          </div>
          {hidden > 0 && (
            <p className="mt-12 text-center">
              <button type="button" className="map-btn" aria-expanded={all} onClick={() => setAll(!all)}>
                {all ? "Fewer quotes \u2191" : hidden === 1 ? "1 more quote \u2193" : `${hidden} more quotes \u2193`}
              </button>
            </p>
          )}
        </section>
      )}
      {/* The episodes right under the quotes (Lisa, 19 Dec 2026, Jean-Michel Basquiat: "logically, in the episodes should be
          underneath the quotes"), as a two-column list with each guest's polaroid. */}
      {refs.length > 0 && <EpisodeMentions rows={refRows(refs)} self={name} />}

      <section className="grid gap-8 rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111] md:grid-cols-2">
        {/* Level columns (Lisa, 12 Dec 2026, Haoui Montaug; 13 Dec 2026, Keith Haring): the story stays top left and every other
            section goes to whichever side keeps the two columns most even (SplitColumns). */}
        <SplitColumns
          blocks={[
            <div key="story">
              <h2 className={h}>{first}'s story</h2>
              <LevelList as="ol" className="mt-4 space-y-3 border-l border-gold/40 pl-5" moreClass="level-more mt-2">
                {storyWithScene(m.timeline, ownMoments(scene)).map((row, i) => row.ev ? (
                  // "On the scene timeline" merged into the story on every people page (Lisa, 13 Dec 2026, Leigh Bowery: "we need to
                  // merge On the scene timeline and story for people pages, like leigh bowery apply for all"): each moment at its year.
                  <li key={`ev-${row.ev.id}`} className="text-sm">
                    <span className="font-semibold text-foreground">{row.ev.when}</span> ·{" "}
                    <span className="font-semibold text-card-foreground"><EntityText text={row.ev.title} self={name} story /></span>
                    <span className="block text-card-foreground/70"><EntityText text={row.ev.text} self={name} story /></span>
                  </li>
                ) : (
                  <li key={i} className="text-sm">
                    <span className="font-semibold text-foreground">{row.t![0]}</span> · <span className="text-card-foreground/80"><EntityText text={row.t![1]} self={name} story /></span>
                    {/* SEO fix 1 (Lisa, 21 Dec 2026): where the fact comes from, plain text, never a link - as on person pages. */}
                    {row.t![3] && <span className="block text-xs text-muted-foreground">Source: {row.t![3]}</span>}
                  </li>
                ))}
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
            m.also && m.also.names.length > 0 && (
              <div key="also">
                <h2 className={h}>{m.also.heading}</h2>
                <NamePile names={m.also.names} faces={faces} boxes uniform />
              </div>
            ),
            // The page's Connections, next to the story (Lisa, 29 Nov 2026), one block per group so each can move on its own.
            // Every name is a box, places a map tag with the pink pin, never a round chip (Lisa, 12 Dec 2026: "bowery should be a
            // box like the world").
            ...(Array.isArray(side) ? side : side ? [<div key="side">{side}</div>] : []),
            m.watch && m.watch.length > 0 && (
              <div key="watch">
                <h2 className={h}>Watch {first}</h2>
                {/* Plain links to YouTube (Lisa, 6 Nov 2026) - nothing loads from YouTube on this page */}
                <ul className="mt-3 space-y-2">
                  {m.watch.map((v) => (
                    <li key={v.youtube} className="text-sm">
                      <a href={`https://www.youtube.com/watch?v=${v.youtube}`} target="_blank" rel="noopener noreferrer" className="text-pink underline hover:text-gold">
                        ▶ {v.title}
                      </a>
                      {v.note && <span className="text-card-foreground/70"> · {v.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ),
          ].filter(Boolean) as ReactNode[]}
        />
      </section>
      {/* "<first>'s work" next to "<first> on film", right under the story box (Lisa, 13 Dec 2026, Marlene Dietrich: "move
          marlene work below marlene storyline combine it with marlene on film box"): the living people's WorkFilm pair, no line under the heading (Lisa: "take the subtitle away under marlen's work"). */}
      {work}
      {!m.noteAtBottom && <MemoriamNote m={m} name={name} polaroid={polaroid} official={official} />}
      {/* "<first> in pictures" (Lisa, 17 Dec 2026, Basquiat: "can we do a picture gallery of basquiat"): free photos, each
          credited; a press opens it big. */}
      {m.pictures && m.pictures.some((p) => p.src) && <PictureGallery pictures={m.pictures} first={first!} self={name} />}
      {m.paintings && m.paintings.length > 0 && <PaintingLabels paintings={m.paintings} first={first!} self={name} />}
      {/* "<first>'s looks" (Lisa, 13 Dec 2026, Leigh Bowery: "collect all looks"): the lookbook, right under Leave a note. */}
      {m.looks && m.looks.length > 0 && <LooksBox looks={m.looks} first={first!} self={name} instagram={m.instagram} />}
      {/* "From @<account>" (Lisa, 14 Dec 2026, Leigh Bowery): Instagram posts, loaded only when a visitor presses. */}
      {/* With a lookbook, the Instagram posts play in its slide show instead (Lisa, 14 Dec 2026, Leigh Bowery). */}
      {m.instagram && !(m.looks && m.looks.length > 0) && <InstagramBox account={m.instagram.account} posts={m.instagram.posts} by={m.instagram.by} />}
      {/* A designer look made for them, real photos only (Lisa, 13 Dec 2026, Marlene Dietrich's ElektroCouture dress): its story,
          a few facts, then the prints - press one to see it big. Sits right above "On film", where its making-of film plays. */}
      {m.look && m.look.pictures.some((p) => p.src) && (m.look.shows && m.look.shows.length > 0 ? (
        <DressBox heading={m.look.heading} pictures={m.look.pictures} shows={m.look.shows} layout={m.look.layout}>
          <p className="mx-auto mt-4 max-w-3xl text-center text-card-foreground/85"><OutLinkText text={m.look.text} self={name} links={m.look.links} /></p>
          {m.look.facts && m.look.facts.length > 0 && (
            <dl className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
              {m.look.facts.map(([k, v]) => (
                <div key={k} className="text-center">
                  <dt className="font-[family-name:var(--font-mono-body)] text-[11px] uppercase tracking-wide text-[#6b6460]">{k}</dt>
                  <dd className="text-foreground"><OutLinkText text={v} self={name} links={m.look!.links} /></dd>
                </div>
              ))}
            </dl>
          )}
        </DressBox>
      ) : (
        <PictureGallery pictures={m.look.pictures} first={first!} self={name} heading={m.look.heading}>
          <p className="mx-auto mt-4 max-w-3xl text-center text-card-foreground/85"><OutLinkText text={m.look.text} self={name} links={m.look.links} /></p>
          {m.look.facts && m.look.facts.length > 0 && (
            <dl className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
              {m.look.facts.map(([k, v]) => (
                <div key={k} className="text-center">
                  <dt className="font-[family-name:var(--font-mono-body)] text-[11px] uppercase tracking-wide text-[#6b6460]">{k}</dt>
                  <dd className="text-foreground"><OutLinkText text={v} self={name} links={m.look!.links} /></dd>
                </div>
              ))}
            </dl>
          )}
        </PictureGallery>
      ))}
      {m.look?.film && <LookFilm film={m.look.film} />}
      {!work && m.videos && m.videos.length > 0 && <ProfileVideos videos={m.videos} playlist={m.playlist} first={first!} />}
    </>
  );
}

/** Text where the given words link out (a new tab), the first mention of each link only, and every other name links as usual
 *  (EntityText). For a designer look's exhibitions (Lisa, 13 Dec 2026, Marlene Dietrich's dress). */
/** "<first>'s paintings" (Lisa, 17 Dec 2026, Basquiat: "a gallery of his work"): the paintings are under copyright, so each is
 *  a typed museum wall label - title, year, where it hangs, one line - and, where the museum has a page for it, a link to
 *  the museum's own picture. */
function PaintingLabels({ paintings, first, self }: { paintings: NonNullable<Memoriam["paintings"]>; first: string; self: string }) {
  return (
    <section aria-labelledby="paintings">
      <h2 id="paintings" className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-pink">{first}&apos;s paintings</h2>
      <ul className="mem-labels mt-8">
        {paintings.map((x) => (
          <li key={x.title + x.year} className="mem-label">
            <p className="mem-label-t"><i>{x.title}</i>, {x.year}</p>
            <p className="mem-label-w"><EntityText text={x.where} self={self} /></p>
            <p className="mem-label-x"><EntityText text={x.text} self={self} /></p>
            {x.link && (
              <a href={x.link[1]} target="_blank" rel="noopener noreferrer" className="mem-label-a">
                See it at {x.link[0]} ↗
              </a>
            )}
          </li>
        ))}
      </ul>
      <p className="mem-label-fine">The paintings belong to his estate, so they are not shown here: the museums show them on their own pages.</p>
    </section>
  );
}

function OutLinkText({ text, self, links }: { text: string; self: string; links?: [string, string][] | undefined }) {
  if (!links || links.length === 0) return <EntityText text={text} self={self} />;
  const esc = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${links.map(([w]) => esc(w)).join("|")})`, "g"));
  const used = new Set<string>();
  return (
    <>
      {parts.map((part, i) => {
        const href = links.find(([w]) => w === part)?.[1];
        if (!href || used.has(href)) return part ? <EntityText key={i} text={part} self={self} /> : null;
        used.add(href);
        return (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            {part}
          </a>
        );
      })}
    </>
  );
}

/** The scene moments that belong in this person's story: a guest's own life lines that only match because the guest's bio names
 *  this person (Keith Haring: four "Brad Gooch: ..." lines, each with Brad's bio as the text) are left out - a text that repeats
 *  on two or more moments is a bio, not a moment. */
function ownMoments(scene: SceneEvent[]): SceneEvent[] {
  const n = new Map<string, number>();
  for (const ev of scene) n.set(ev.text, (n.get(ev.text) ?? 0) + 1);
  return scene.filter((ev) => (n.get(ev.text) ?? 0) < 2);
}

/** "Leave a note for <first>" with the official site box beside it: under the story box, or at the foot of the page above the
 *  map when the page asks (m.noteAtBottom, rendered from explore.$slug.tsx). */
export function MemoriamNote({ m, name, polaroid, official }: { m: Memoriam; name: string; polaroid?: string | undefined; official?: OfficialSite | undefined }) {
  const first = m.first ?? name.split(" ")[0];
  return (
    <>
    {/* "Leave a note" is a box of its own under the story box on every In memoriam page (Lisa, 13 Dec 2026: "we should make
        leave a note as a seperate box for all in memorian pages"), version A "Guestbook page" with the official site box beside it
        (Lisa, 13 Dec 2026: "version a", "apply to all in memorian and thereafter"). The official site is an outside link on purpose
        (MEMORIAM_OFFICIAL, like the memorial link); without one the box asks visitors to tell us about one. */}
    <section aria-label={`Leave a note for ${first}`} className="grid gap-7 md:grid-cols-[2fr_1fr]">
      <div className="flex flex-wrap items-start gap-6 border-2 border-[#111] bg-[#fbf8f1] p-6 shadow-[6px_7px_0_#111]">
        {polaroid && <img src={polaroid} alt="" width={720} height={893} loading="lazy" className="block h-auto w-[150px] flex-none max-sm:w-[120px]" />}
        <div className="min-w-[220px] flex-1">
          <h2 className="font-[family-name:var(--font-flyer)] text-[28px] uppercase leading-[1.02] text-card-foreground max-sm:text-[24px]">
            Leave a note
            <br />
            <span className="text-pink">for {first}</span>
          </h2>
          <div className="relative mt-4 border border-[#d6d6d6] bg-white py-2 pl-12 pr-4" aria-hidden="true">
            <span className="absolute inset-y-0 left-[34px] border-l-2 border-[#f3a3c8]" />
            <p className="mt-1.5 font-type text-base text-[#777]">Dear {first},</p>
            <div className="h-8 border-b border-[#9ab3d6]" />
            <div className="h-8 border-b border-[#9ab3d6]" />
            <div className="h-8 border-b border-[#9ab3d6]" />
          </div>
          <p className="mt-5">
            <Link
              to="/guestbook"
              className="inline-block rounded-full border-2 border-pink bg-pink px-5 py-2.5 font-type text-[15px] text-white no-underline shadow-[3px_3px_0_#111] hover:bg-white hover:text-[#111]"
            >
              Write in the AFTERPARTY Guestbook →
            </Link>
          </p>
          <p className="mt-4 font-type text-xs text-[#777]">{m.diedLine}.</p>
        </div>
      </div>
      <OfficialSiteBox site={official} first={first ?? name} ask="A foundation, an estate, a fan archive or a memorial page? Tell us and we'll put it here." />
    </section>
    </>
  );
}
