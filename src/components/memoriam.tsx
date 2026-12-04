import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Timestamp } from "@/components/episode-player";
import { NamePile } from "@/components/name-pile";
import { ProfileVideos } from "@/components/profile-videos";
import { EntityText } from "@/components/entity-text";
import { polaroidThumb } from "@/lib/polaroids";
import { episodeById, episodePath } from "@/data/episodes";
import type { Memoriam } from "@/data/memoriam";
import { QuoteName } from "@/components/quote-name";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";
const TILT = [-2, 1.5, -1, 2, -1.5, 1];

/** In memoriam (Lisa, 4 Nov 2026, option C): dates, story, "Remembered by the guests" wall, and their story box.
 *  Sits above the usual A–Z card sections. */
export function MemoriamSections({ m, name, faces, side }: { m: Memoriam; name: string; faces?: Record<string, { src: string; framed?: boolean; mast?: "light" | "dark" }>; side?: ReactNode }) {
  const first = m.first ?? name.split(" ")[0];
  return (
    <>
      <div className="pt-4 text-center">
        <p className="font-[family-name:var(--font-flyer)] text-4xl uppercase tracking-wide text-foreground md:text-5xl">
          {m.born} – {m.died}
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-card-foreground/85"><EntityText text={m.story} self={name} /></p>
      </div>

      {m.said.length > 0 && (
        <section>
          <h2 className={`${h} text-center`}>Remembered by the guests</h2>
          <div className={m.said.length === 1 ? "mx-auto mt-10 grid max-w-sm gap-10" : m.said.length === 2 ? "mx-auto mt-10 grid max-w-3xl gap-10 sm:grid-cols-2" : "mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3"}>
            {m.said.map((s, i) => {
              const ep = episodeById(s.episode);
              const code = `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
              const pol = polaroidThumb(s.episode, 240);
              return (
                <figure
                  key={`${s.episode}-${s.time}`}
                  className="relative border-2 border-[#111] bg-[#f6f0ea] p-5 pt-8 text-[#111] shadow-[5px_6px_0_#111]"
                  style={{ transform: `rotate(${TILT[i % TILT.length]}deg)` }}
                >
                  <span aria-hidden="true" className="absolute -top-4 left-1/2 h-7 w-24 -translate-x-1/2 rotate-3 bg-[rgba(240,230,200,.9)] shadow" />
                  {/* The polaroid opens that AFTERPARTY (Lisa, 4 Dec 2026) */}
                  {pol && (
                    <Link to={episodePath(ep.id)} aria-hidden="true" tabIndex={-1} className="absolute -right-4 -top-6 block w-16 rotate-6 border-2 border-[#111] shadow-[3px_3px_0_#111] transition hover:-translate-y-0.5">
                      <img src={pol} alt="" loading="lazy" className="block w-full" />
                    </Link>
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
        </section>
      )}

      <section className="grid gap-8 rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111] md:grid-cols-2">
        <div>
          <h2 className={h}>{first}'s story</h2>
          <ol className="mt-4 space-y-3 border-l border-gold/40 pl-5">
            {m.timeline.map(([y, t], i) => (
              <li key={i} className="text-sm">
                <span className="font-semibold text-foreground">{y}</span> · <span className="text-card-foreground/80"><EntityText text={t} self={name} /></span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          {m.liftedUp.length > 0 && (
            <>
              <h2 className={h}>Who {first} lifted up</h2>
              <NamePile names={m.liftedUp} faces={faces} />
            </>
          )}
          {m.rooms.length > 0 && (
            <>
              <h2 className={`${h} [&:not(:first-child)]:mt-6`}>{first}'s rooms</h2>
              <NamePile names={m.rooms} faces={faces} />
            </>
          )}
          {m.also && m.also.names.length > 0 && (
            <>
              <h2 className={`${h} [&:not(:first-child)]:mt-6`}>{m.also.heading}</h2>
              <NamePile names={m.also.names} faces={faces} />
            </>
          )}
          {/* The page's Connections, next to the story (Lisa, 29 Nov 2026). */}
          {side}
          {m.watch && m.watch.length > 0 && (
            <>
              <h2 className={`${h} mt-6`}>Watch {first}</h2>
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
            </>
          )}
          <h2 className={`${h} mt-6`}>Leave a note</h2>
          <p className="mt-3 text-sm text-card-foreground/80">
            <Link to="/guestbook" className="text-pink underline hover:text-gold">Sign the AFTERPARTY Guestbook</Link> for {first}
            {m.memorial && (
              <>
                , or visit the memorial guestbook at{" "}
                <a href={m.memorial.href} target="_blank" rel="noopener noreferrer" className="text-pink underline hover:text-gold">
                  {m.memorial.label}
                </a>
              </>
            )}
            .
          </p>
          <p className="mt-4 text-xs text-muted-foreground">{m.diedLine}.</p>
        </div>
      </section>
      {m.videos && m.videos.length > 0 && <ProfileVideos videos={m.videos} playlist={m.playlist} first={first!} />}
    </>
  );
}
