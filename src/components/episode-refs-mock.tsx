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
const sorted = (refs: Ref[]) => [...refs].sort((a, b) => order(a) - order(b));
const codeOf = (id: string) => {
  const ep = episodeById(id);
  return `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
};

/** A: a two-column episode list, guest polaroid at the left, in episode order, first 8 then "more". */
export function RefsA({ refs, self }: { refs: Ref[]; self: string }) {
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

/** B: small notes like the quote wall, four to a row: guest polaroid, who, what, time. */
export function RefsB({ refs, self }: { refs: Ref[]; self: string }) {
  const [all, setAll] = useState(false);
  const rows = sorted(refs);
  const shown = all ? rows : rows.slice(0, 8);
  return (
    <section>
      <h2 className={`${h} text-center`}>In the episodes</h2>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((r) => {
          const ep = episodeById(r.episode ?? "s06e01");
          const pol = polaroidThumb(ep.id, 240);
          return (
            <li key={`${r.episode}-${r.rank}`} className="flex flex-col border-2 border-[#111] bg-[#f6f0ea] p-4 text-[#111] shadow-[4px_5px_0_#111]">
              <div className="flex items-center gap-3">
                {pol && <img src={pol} alt="" loading="lazy" className="h-14 w-12 flex-none border-2 border-[#111] object-cover" />}
                <div className="min-w-0 text-sm leading-tight">
                  <Link to={episodePath(ep.id)} className="font-semibold text-pink hover:text-[#111]">{ep.guest}</Link>
                  <span className="block text-xs text-[#555]">{codeOf(ep.id)}</span>
                </div>
              </div>
              <p className="mt-3 flex-1 font-[family-name:var(--font-type)] text-[14px] leading-snug"><EntityText text={r.context} self={self} episodeId={ep.id} />{r.fashion && <span className="mt-1 block text-[13px] text-[#555]"><span className="mr-2 text-[11px] uppercase tracking-wide text-pink">Fashion</span><EntityText text={r.fashion} self={self} /></span>}</p>
              <p className="mt-3 text-right"><Timestamp episodeId={ep.id} time={r.time} className="text-xs" /></p>
            </li>
          );
        })}
      </ul>
      {rows.length > 8 && (
        <p className="mt-8 text-center">
          <button type="button" className="map-btn" onClick={() => setAll(!all)}>{all ? "Fewer \u2191" : `${rows.length - 8} more episodes \u2193`}</button>
        </p>
      )}
    </section>
  );
}

/** C: grouped by season, one readable column: season tab, then a row per episode (who · what · time). */
export function RefsC({ refs, self }: { refs: Ref[]; self: string }) {
  const rows = sorted(refs);
  const seasons = [...new Set(rows.map((r) => episodeById(r.episode ?? "s06e01").season))];
  return (
    <section className="rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111]">
      <h2 className={h}>In the episodes</h2>
      <div className="mx-auto mt-5 max-w-3xl space-y-6">
        {seasons.map((s) => (
          <div key={s}>
            <p className="inline-block bg-[#111] px-3 py-1 font-[family-name:var(--font-flyer)] text-xs uppercase tracking-widest text-white">Season {s}</p>
            <ul className="mt-2 divide-y divide-[#111]/15 border-t-2 border-[#111]">
              {rows.filter((r) => episodeById(r.episode ?? "s06e01").season === s).map((r) => {
                const ep = episodeById(r.episode ?? "s06e01");
                const pol = polaroidThumb(ep.id, 240);
                return (
                  <li key={`${r.episode}-${r.rank}`} className="grid grid-cols-[40px_1fr_auto] items-start gap-4 py-3">
                    {pol ? <img src={pol} alt="" loading="lazy" className="h-11 w-10 border border-[#111] object-cover" /> : <span />}
                    <p className="text-[15px] leading-snug text-[#111]">
                      <Link to={episodePath(ep.id)} className="font-semibold text-pink hover:text-[#111]">{ep.guest}</Link>
                      <span className="text-xs text-[#555]"> · E{ep.episode}{ep.part ?? ""}</span>
                      <span className="block"><EntityText text={r.context} self={self} episodeId={ep.id} /></span>{r.fashion && <span className="mt-1 block text-[13px] text-[#555]"><span className="mr-2 text-[11px] uppercase tracking-wide text-pink">Fashion</span><EntityText text={r.fashion} self={self} /></span>}
                    </p>
                    <Timestamp episodeId={ep.id} time={r.time} className="pt-0.5 text-xs" />
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
