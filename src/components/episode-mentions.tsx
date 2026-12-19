import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { Ref } from "@/data/entities";
import { Timestamp } from "@/components/episode-player";
import { EntityText } from "@/components/entity-text";
import { episodeById, episodePath } from "@/data/episodes";
import { polaroidThumb } from "@/lib/polaroids";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";
const SHOW = 8;

/** One episode line: where it was said, the time code and what was said. */
export type MentionRow = { episode: string; time: string; context?: string | undefined; fashion?: string | undefined; rank?: number | undefined };

const order = (id: string) => {
  const ep = episodeById(id);
  return ep.season * 100 + ep.episode;
};
const codeOf = (id: string) => {
  const ep = episodeById(id);
  return `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
};

/** An A–Z card's episode rows as mention rows (rows with no episode belong to S6E1, as in the old list). */
export const refRows = (refs: Ref[]): MentionRow[] =>
  refs.map((r) => ({ episode: r.episode ?? "s06e01", time: r.time, context: r.context, fashion: r.fashion, rank: r.rank }));

/** "In the episodes" everywhere (Lisa, 19 Dec 2026, Jean-Michel Basquiat: option A, then "all pages apply"): a two-column
 *  list in episode order - the guest's polaroid, their name to the AFTERPARTY, the episode code and ▶ time, then what was
 *  said (and the fashion note) - first 8, then "N more episodes". In memoriam pages show it right under the quotes; the
 *  quote walls of living people, clubs and events use it for "Also on the show". */
export function EpisodeMentions({ rows, self, heading = "In the episodes", center = false }: { rows: MentionRow[]; self: string; heading?: string | null; center?: boolean }) {
  const [all, setAll] = useState(false);
  if (rows.length === 0) return null;
  const sorted = [...rows].sort((a, b) => order(a.episode) - order(b.episode) || (a.rank ?? 0) - (b.rank ?? 0));
  const shown = all ? sorted : sorted.slice(0, SHOW);
  return (
    <section className="ep-mentions rounded-2xl border-2 border-[#111] bg-card p-6 text-left shadow-[6px_7px_0_#111]">
      {heading && <h2 className={`${h} ${center ? "text-center" : ""}`}>{heading}</h2>}
      <ul className={`grid gap-x-10 gap-y-5 md:grid-cols-2 ${heading ? "mt-5" : ""}`}>
        {shown.map((r, i) => {
          const ep = episodeById(r.episode);
          const pol = polaroidThumb(ep.id, 240);
          return (
            <li key={`${r.episode}-${r.time}-${r.rank ?? i}`} className="flex gap-4 border-b border-[#111]/20 pb-5">
              {pol && <img src={pol} alt="" loading="lazy" className="h-16 w-14 flex-none border-2 border-[#111] object-cover shadow-[3px_3px_0_#111]" />}
              <div className="min-w-0">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <Link to={episodePath(ep.id)} className="font-semibold text-pink hover:text-[#111]">
                    {ep.guest}
                  </Link>
                  <span className="text-xs text-[#555]">{codeOf(ep.id)}</span>
                  {r.time && r.time !== "On camera" ? <Timestamp episodeId={ep.id} time={r.time} className="text-xs" /> : r.time ? <span className="text-xs text-[#555]">{r.time}</span> : null}
                </p>
                {r.context && (
                  <p className="mt-1 text-[15px] leading-snug text-[#111]">
                    <EntityText text={r.context} self={self} episodeId={ep.id} />
                  </p>
                )}
                {r.fashion && (
                  <p className="mt-1 text-[13px] text-[#555]">
                    <span className="mr-2 text-[11px] uppercase tracking-wide text-pink">Fashion</span>
                    <EntityText text={r.fashion} self={self} />
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {sorted.length > SHOW && (
        <p className="mt-5 text-center">
          <button type="button" className="map-btn" aria-expanded={all} onClick={() => setAll(!all)}>
            {all ? "Fewer \u2191" : sorted.length - SHOW === 1 ? "1 more episode \u2193" : `${sorted.length - SHOW} more episodes \u2193`}
          </button>
        </p>
      )}
    </section>
  );
}
