import type { ReactNode } from "react";
import { LevelList } from "@/components/level-columns";
import { clubYears } from "@/lib/club-years";
import { Link } from "@tanstack/react-router";
import { NamePile } from "@/components/name-pile";
import { EntityText } from "@/components/entity-text";
import type { ClubProfile } from "@/data/club-profiles";
import { SaidWall } from "@/components/said-wall";
import { ClubCrowd } from "@/components/club-crowd";
import type { ClubCrowdView, SaidBox } from "@/lib/card-view";

/** "Lulu Belle's" + 's reads badly: a name that already ends in 's (Lulu Belle's, Régine's) takes no second one. */
const possessive = (n: string) => (/['’]s$/i.test(n) ? n : `${n}'s`);

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/** Club pages (Lisa, 13 Nov 2026): dates, story, "What the guests say", the club's story, its stage and the rooms around it.
 *  Built like the In memoriam sections and sits above the usual A–Z card sections. */
export function ClubProfileSections({ c, name, slug, night, storyInHead, wall, sound, parts, crowd, library, read, stageSide, stagePlay, faces }: { c: ClubProfile; name: string; slug: string; night: boolean; storyInHead?: boolean; wall?: SaidBox[] | null; sound?: ReactNode; parts?: ReactNode; crowd?: ClubCrowdView | null; library?: ReactNode; read?: ReactNode; stageSide?: ReactNode; stagePlay?: Record<string, string>; faces?: Record<string, { src: string; framed?: boolean; mast?: "light" | "dark" }> }) {
  const roomsInner =
    c.rooms.length > 0 || (c.also && c.also.names.length > 0) ? (
      <>
        {c.rooms.length > 0 && (
          <>
            <h2 className={h}>The rooms around it</h2>
            <NamePile names={c.rooms} faces={faces} />
          </>
        )}
        {c.also && c.also.names.length > 0 && (
          <>
            <h2 className={`${h} ${c.rooms.length > 0 ? "mt-6" : ""}`}>{c.also.heading}</h2>
            <NamePile names={c.also.names} faces={faces} />
          </>
        )}
      </>
    ) : null;
  // PALLADIUM IS THE CLUB BASELINE (Lisa, 5 Dec 2026: "palladium is the new baseline for all club pages for boxes arranged.
  // keep individual pictures and style and background ... apply to all club pages"). Every club page now runs in Palladium's
  // order: header > What the guests say > On film > nights and parties > On the list (story, Read about it and the rooms
  // around it on the left) > On <club>'s stage beside the stage clips or "sounded like this" box > the Library box (the
  // club's own posters left, the reading right, More posters below) > map. The rooms around it always sit in the story box
  // (first done for Palladium, 4 Dec 2026: "integrate the rooms around it in the box above to the left").
  const story = (
    <>
      <h3 className={`${h} mt-7`}>{possessive(name)} story</h3>
      {/* Balanced columns (baseline, Lisa 14 Dec 2026): beside On the list, a longer story keeps at least 3 lines and
          folds the rest behind "+ N more". */}
      <LevelList as="ol" className="mt-4 space-y-3 border-l-2 border-pink/50 pl-5" moreClass="level-more mt-2" minRows={3}>
        {c.timeline.map(([y, t, src], i) => (
          <li key={i} className="text-sm">
            <span className="font-semibold">{y}</span> · <span className="text-[#333]"><EntityText text={t} self={name} story /></span>
            {/* SEO fix 1 (Lisa, 21 Dec 2026): where the fact comes from, plain text, never a link. */}
            {src && <span className="block text-xs text-[#555]">Source: {src}</span>}
          </li>
        ))}
      </LevelList>
      <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-sans text-sm font-semibold">
        {c.timelineEvent && (
          <Link to="/timeline" hash={`ev-${c.timelineEvent}`} className="text-[#111] hover:text-pink">On the Timeline &rarr;</Link>
        )}
        <Link to="/map" search={{ at: slug }} className="text-[#111] hover:text-pink">On the map &rarr;</Link>
      </p>
      {/* "Read about it" inside the story box when it fits (Lisa, 28 Nov 2026: "always move 'read about it' into story
          about box if it fits ... apply to all pages"). */}
      {read && <div className="mt-8 border-t border-[#111]/20 pt-6">{read}</div>}
      {roomsInner && <div className="mt-8 border-t border-[#111]/20 pt-6">{roomsInner}</div>}
    </>
  );
  return (
    <>
      {/* A club with its own header (src/components/club-head.tsx) has its years and story up there already. */}
      {!storyInHead && (
      <div className="pt-4 text-center">
        <p className="font-[family-name:var(--font-flyer)] text-4xl uppercase tracking-wide text-foreground md:text-5xl">
          {clubYears(c, " – ")}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{c.address}</p>
        <p className="mx-auto mt-3 max-w-2xl text-card-foreground/85"><EntityText text={c.story} self={name} story /></p>
      </div>
      )}

      {/* Every quote and every other episode that talks about the club (Lisa, 28 Nov 2026: "show all quotes"). */}
      {wall && <SaidWall items={wall} name={name} id="club-said" />}

      {/* One club page standard (Lisa, 27 Nov 2026): the sound of the club right under the quotes - "sounded like this",
          On film, and a documentary about the club (CBGB's Listen box) - then its theme nights and parties. */}
      {sound}

      {c.listen?.approved && (
        <section className="mx-auto max-w-3xl border-2 border-[#111] bg-pink p-6 text-pink-foreground shadow-[6px_7px_0_#111]">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">Listen</h2>
          <p className="mt-3 font-[family-name:var(--font-flyer)] text-2xl uppercase leading-tight md:text-3xl">{c.listen.title}</p>
          <p className="mt-1 text-sm">an audio documentary by {c.listen.by}</p>
          <p className="mt-3 text-sm opacity-90">{c.listen.note}</p>
          <p className="mt-4">
            <a href={c.listen.href} target="_blank" rel="noopener noreferrer" className="inline-block border-2 border-[#111] bg-[#f6f0ea] px-4 py-2 text-sm font-semibold text-[#111] hover:bg-[#111] hover:text-[#f6f0ea]">
              Listen on YouTube &rarr;
            </a>
            {/* The documentary also plays in the club's Jukebox ("On film") and opens its YouTube playlist (Lisa, 13 Nov 2026) */}
            {night && (
              <Link to="/jukebox" search={{ club: slug }} className="ml-3 mt-2 inline-block border-2 border-[#111] bg-[#111] px-4 py-2 text-sm font-semibold text-[#f6f0ea] hover:bg-[#f6f0ea] hover:text-[#111]">
                Play it in the AFTERPARTY JUKEBOX &rarr;
              </Link>
            )}
          </p>
        </section>
      )}

      {/* The club's theme nights and parties (Lisa, 22 Nov 2026, src/data/club-parts.ts), full width as on Palladium. */}
      {parts}

      {/* One clipboard (Lisa, 28 Nov 2026): the club's story beside On the list. */}
      {crowd ? (
        // Who is on the posters shows on the posters themselves in the Library box (Palladium baseline, 5 Dec 2026).
        <ClubCrowd c={{ ...crowd, posters: [] }} name={name} address={c.address} faces={faces ?? {}} story={story} />
      ) : (
        <section className="club-list mx-auto w-full max-w-3xl">{story}</section>
      )}

      {/* On the club's stage, with the stage clips or "sounded like this" box beside it (Palladium baseline, Lisa 5 Dec 2026).
          Every name on the stage gets a box, with or without a polaroid (Lisa, 4 Dec 2026, Palladium). */}
      {(c.stage.length > 0 || stageSide) && (
        <div
          data-level={c.stage.length > 0 && stageSide ? "" : undefined}
          className={`mx-auto grid w-full max-w-5xl items-start gap-8 ${c.stage.length > 0 && stageSide ? "md:grid-cols-2" : ""}`}
        >
          {c.stage.length > 0 && (
            <section data-box="stage" className="rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111]">
              <h2 className={h}>On {possessive(name)} stage</h2>
              <NamePile names={c.stage} faces={faces} boxes play={stagePlay} level={!!stageSide} />
            </section>
          )}
          {stageSide}
        </div>
      )}

      {/* "Who else was there" and "The poster + read about it", under the story box (Lisa, 27 Nov 2026, W1 + L2). */}
      {library}
    </>
  );
}
