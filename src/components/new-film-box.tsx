import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { VideoScreen } from "@/components/video-screen";
import { EntityText } from "@/components/entity-text";
import { NamePile } from "@/components/name-pile";
import type { Memoriam } from "@/data/memoriam";

/** A new film about the person, in its own black box (Lisa, 16 Dec 2026, Jean-Michel Basquiat: "there is a new basquiat
 *  documentary, I expect lots of people watching it on Netflix and then search for references. Let's make sure we lift these
 *  afterparty pages up"): what the film is, its facts, who talks in it (their own pages, as boxes) and the trailer, which
 *  loads from YouTube only when a visitor presses play. The title links the film's own Library page. */
export function NewFilmBox({ film, self, faces }: { film: NonNullable<Memoriam["film"]>; self: string; faces?: Record<string, { src: string; framed?: boolean; mast?: "light" | "dark" }> | undefined }) {
  const [on, setOn] = useState(false);
  const [gone, setGone] = useState(false);
  return (
    <section aria-label={film.title} className="new-film rounded-2xl border-2 border-[#111] bg-[#111] p-5 text-[#f5f1ea] shadow-[6px_7px_0_#e6007e] md:p-8">
      <p className="text-center font-[family-name:var(--font-mono-body)] text-xs uppercase tracking-[0.2em] text-pink">{film.kicker}</p>
      <h2 className="mt-2 text-center font-[family-name:var(--font-flyer)] text-2xl uppercase tracking-wide md:text-3xl">
        {film.slug ? (
          <Link to="/library/moving-images/$slug" params={{ slug: film.slug }} className="hover:text-pink">{film.title}</Link>
        ) : (
          film.title
        )}
      </h2>
      <div className="mt-6 grid items-start gap-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div>
          {!gone && (
            <div className="nf-35-strip">
              <div className="lit-jbx-screen">
                {on ? (
                  <VideoScreen vid={film.trailer.id} title={film.trailer.title} onEnd={() => setOn(false)} onFail={() => setGone(true)} />
                ) : (
                  <button type="button" className="lit-jbx-press" onClick={() => setOn(true)} aria-label={`Play: ${film.trailer.title}`}>
                    <span className="lit-jbx-k">Watch the trailer</span>
                    <span className="lit-jbx-play" aria-hidden>▶</span>
                    <span className="lit-jbx-nm">{film.title}</span>
                  </button>
                )}
              </div>
              <span className="nf-35-edge" aria-hidden="true"><span>▸ 26A</span><span>NIGHT FEVER 400</span><span>▸ 27</span></span>
            </div>
          )}
          <p className="new-film-text mt-5 text-sm leading-relaxed text-[#d9d3cb]"><EntityText text={film.text} self={self} /></p>
        </div>
        <div>
          <dl className="new-film-facts space-y-3 text-sm">
            {film.facts.map(([k, v]) => (
              <div key={k}>
                <dt className="font-[family-name:var(--font-mono-body)] text-[11px] uppercase tracking-[0.18em] text-pink">{k}</dt>
                <dd className="text-[#f5f1ea]"><EntityText text={v} self={self} /></dd>
              </div>
            ))}
          </dl>
          {film.cast.length > 0 && (
            <div className="new-film-cast mt-6">
              <p className="font-[family-name:var(--font-mono-body)] text-[11px] uppercase tracking-[0.18em] text-pink">From the AFTERPARTY, in the film</p>
              <div className="new-film-pile">
                <NamePile names={film.cast} faces={faces} boxes uniform />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
