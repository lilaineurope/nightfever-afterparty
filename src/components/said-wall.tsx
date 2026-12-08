import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Timestamp } from "@/components/episode-player";
import { QuoteName } from "@/components/quote-name";
import { EntityText } from "@/components/entity-text";
import { polaroidThumb } from "@/lib/polaroids";
import { episodeById, episodePath } from "@/data/episodes";
import type { SaidBox } from "@/lib/card-view";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";
/** At most nine boxes on the wall (Lisa's quote-wall rule); the rest open one by one. */
const SHOW = 9;

/** "What the guests say" on club, event and night pages (Lisa, 28 Nov 2026: "show all quotes"): every quote is a taped
 *  box with the guest's polaroid. ONLY REAL QUOTES go on the wall (Lisa, 8 Dec 2026, "agreed": our own one-line notes
 *  looked like quotes): every other mention is a line in "Also on the show" under it (OnTheShowList), so no episode is lost.
 *  It replaces the old "In the episodes" list on these pages. */
export function SaidWall({ items: all0, name, id }: { items: SaidBox[]; name: string; id: string }) {
  const [all, setAll] = useState(false);
  const items = all0.filter((q) => q.quote);
  const notes = all0.filter((q) => !q.quote);
  if (items.length === 0 && notes.length === 0) return null;
  if (items.length === 0)
    return (
      <section aria-labelledby={id}>
        <h2 id={id} className={`${h} text-center`}>
          On the show
        </h2>
        <OnTheShowList items={notes} name={name} bare />
      </section>
    );
  const grid =
    items.length === 1
      ? "mx-auto max-w-xl"
      : items.length === 2
        ? "mx-auto max-w-4xl md:grid-cols-2"
        : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className={`${h} text-center`}>
        What the guests say
      </h2>
      <div className={`mt-10 grid gap-x-8 gap-y-12 ${grid}`}>
        {items.slice(0, all ? items.length : SHOW).map((q, i) => (
          <SaidFigure key={`${q.episode}-${q.time}-${i}`} q={q} i={i} name={name} />
        ))}
      </div>
      {items.length > SHOW && (
        // More than 9 (Lisa, 28 Nov 2026, Xenon as the blueprint): a More button under the wall opens the rest as boxes.
        <p className="mt-12 text-center">
          <button
            type="button"
            className="map-btn"
            aria-expanded={all}
            onClick={() => setAll(!all)}
          >
            {all ? "Fewer quotes \u2191" : `${items.length - SHOW} more quotes \u2193`}
          </button>
        </p>
      )}
      <OnTheShowList items={notes} name={name} />
    </section>
  );
}

/** "Also on the show" (Lisa, 8 Dec 2026): the episodes that mention a page without a quote we can show, one line each -
 *  the episode in pink (to that AFTERPARTY), what was said, and the yellow ▶ time code - in place of a quote box. */
export function OnTheShowList({ items, name, bare = false }: { items: SaidBox[]; name: string; bare?: boolean }) {
  if (items.length === 0) return null;
  return (
    <div className={bare ? "mx-auto mt-8 max-w-5xl" : "mx-auto mt-14 max-w-5xl"}>
      {!bare && <h3 className={`${h} text-center`}>Also on the show</h3>}
      <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
        {items.map((q, i) => {
          const ep = episodeById(q.episode);
          return (
            <li key={`${q.episode}-${q.time}-${i}`} className="border-l-2 border-pink pl-3 text-sm leading-relaxed text-[#111]">
              <Link to={episodePath(ep.id)} className="font-semibold text-pink hover:underline">
                {q.code} · {ep.guest}
              </Link>
              {q.mentions && q.mentions > 1 ? <span className="text-[#6b6460]"> · {q.mentions} mentions</span> : null}
              {q.time && q.time !== "On camera" && (
                <>
                  {" "}
                  <Timestamp episodeId={q.episode} time={q.time} />
                </>
              )}
              {q.context && (
                <span className="mt-1 block">
                  <EntityText text={q.context} self={name} episodeId={q.episode} />
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** One taped box on the wall: a quote, or a mention with what was said. */
function SaidFigure({ q, i, name }: { q: SaidBox; i: number; name: string }) {
  const ep = episodeById(q.episode);
  const pol = polaroidThumb(q.episode, 240);
  return (
    <figure
      className="relative border-2 border-[#111] bg-[#f6f0ea] p-5 pt-8 text-[#111] shadow-[5px_6px_0_#111]"
    >
      <span
        aria-hidden="true"
        className="absolute -top-4 left-1/2 h-7 w-24 -translate-x-1/2 bg-[rgba(240,230,200,.9)] shadow"
      />
      {pol && (
        <img
          src={pol}
          alt=""
          loading="lazy"
          className="absolute -right-4 -top-6 w-16 border-2 border-[#111] shadow-[3px_3px_0_#111]"
        />
      )}
      <blockquote className="font-[family-name:var(--font-type)] text-[15px] leading-relaxed">
        {/* Pictures never sit on text (Lisa, 5 Nov 2026): the first lines wrap around the guest polaroid */}
        {pol && <span aria-hidden="true" className="float-right -mr-2 ml-2 h-11 w-14" />}
        {q.quote ? (
          <>
            {q.label && (
              <span className="mb-2 block font-[family-name:var(--font-mono-body)] text-[11px] uppercase leading-snug tracking-wide text-[#6b6460]">
                {q.label}
              </span>
            )}
            &ldquo;{q.quote}&rdquo;
          </>
        ) : (
          <>
            <span className="mb-2 block font-[family-name:var(--font-mono-body)] text-[11px] uppercase leading-snug tracking-wide text-[#6b6460]">
              On the show
              {q.mentions && q.mentions > 1 ? ` · ${q.mentions} mentions` : ""}
            </span>
            <EntityText text={q.context ?? ""} self={name} episodeId={q.episode} />
          </>
        )}
      </blockquote>
      <figcaption className="mt-4 flex items-end justify-between gap-2 text-xs">
        <span className="font-semibold">
          <QuoteName who={q.who} episodeId={q.episode} />
          <br />
          <Link to={episodePath(ep.id)} className="font-normal text-[#555] hover:text-pink">
            {q.who === ep.guest ? q.code : `${q.code} · ${ep.guest}`}
          </Link>
        </span>
        {q.time && q.time !== "On camera" && <Timestamp episodeId={q.episode} time={q.time} />}
      </figcaption>
    </figure>
  );
}
