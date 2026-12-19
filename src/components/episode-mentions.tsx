import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { Ref } from "@/data/entities";
import { Timestamp } from "@/components/episode-player";
import { EntityText } from "@/components/entity-text";
import { episodeById, episodePath } from "@/data/episodes";
import { polaroidThumb } from "@/lib/polaroids";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";
const order = (r: Ref) => {
  const ep = episodeById(r.episode ?? "s06e01");
  return ep.season * 100 + ep.episode;
};
const sorted = (refs: Ref[]) => [...refs].sort((a, b) => order(a) - order(b) || a.rank - b.rank);
const codeOf = (id: string) => {
  const ep = episodeById(id);
  return `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
};

/** "In the episodes" on In memoriam pages (Lisa, 19 Dec 2026, option A): a two-column list in episode order - the guest's
 *  polaroid, their name to the AFTERPARTY, the episode code and ▶ time, then what was said - first 8, then "more". */
export function EpisodeMentions({ refs, self }: { refs: Ref[]; self: string }) {
  const [all, setAll] = useState(false);
  const rows = sorted(refs);
  const shown = all ? rows : rows.slice(0, 8);
  return (
    <section className="rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111]">
      <h2 className={h}>In the episodes</h2>
      <ul className="mt-5 grid gap-x-10 gap-y-5 md:grid-cols-2">
        {shown.map((r) => {
          const ep = episodeById(r.episode ?? "s06e01");
          const pol = polaroidThumb(ep.id, 240);
          return (
            <li key={`${r.episode}-${r.rank}`} className="flex gap-4 border-b border-[#111]/20 pb-5">
              {pol && <img src={pol} alt="" loading="lazy" className="h-16 w-14 flex-none border-2 border-[#111] object-cover shadow-[3px_3px_0_#111]" />}
              <div className="min-w-0">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <Link to={episodePath(ep.id)} className="font-semibold text-pink hover:text-[#111]">
                    {ep.guest}
                  </Link>
                  <span className="text-xs text-[#555]">{codeOf(ep.id)}</span>
                  <Timestamp episodeId={ep.id} time={r.time} className="text-xs" />
                </p>
                <p className="mt-1 text-[15px] leading-snug text-[#111]"><EntityText text={r.context} self={self} episodeId={ep.id} />{r.fashion && <span className="mt-1 block text-[13px] text-[#555]"><span className="mr-2 text-[11px] uppercase tracking-wide text-pink">Fashion</span><EntityText text={r.fashion} self={self} /></span>}</p>
              </div>
            </li>
          );
        })}
      </ul>
      {rows.length > 8 && (
        <p className="mt-5 text-center">
          <button type="button" className="map-btn" onClick={() => setAll(!all)}>{all ? "Fewer \u2191" : `${rows.length - 8} more episodes \u2193`}</button>
        </p>
      )}
    </section>
  );
}
