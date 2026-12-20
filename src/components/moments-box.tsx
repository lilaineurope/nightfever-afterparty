import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Timestamp } from "@/components/episode-player";
import { EntityText } from "@/components/entity-text";
import { linkPlace, showsReadMore } from "@/lib/link-label";
import { episodeById, episodePath } from "@/data/episodes";
import type { Entity } from "@/data/entities";
import { linkToSlug, useLinks } from "@/lib/link-index";

// The "tap it and a box opens underneath" panel (Lisa, 29 Oct 2026): first made for the Library covers, now shared by the
// Library, Everything A–Z and the Jukebox strips - the name, how often it's dropped, every moment it comes up (episode,
// playable timestamp, the line) and the links to its A–Z card and the outside page.

export type Moment = { episodeId: string; code: string; guest: string; time: string; context: string };

/** Every timestamped moment a name comes up in the Afterparties, in episode order of the index. */
export function momentsOf(e: Entity): Moment[] {
  return e.refs
    .filter((r) => r.episode)
    .map((r) => {
      const ep = episodeById(r.episode as string);
      return { episodeId: ep.id, code: `S${ep.season}E${ep.episode}${ep.part ?? ""}`, guest: ep.guest, time: r.time, context: r.context };
    });
}

const afterparties = (n: number) => `${n} ${n === 1 ? "AFTERPARTY" : "AFTERPARTIES"}`;

export function MomentsBox({
  name,
  slug,
  mentions,
  moments,
  link,
  note,
  extra,
  summary,
  cardLabel,
  page,
  onClose,
}: {
  name: string;
  slug: string;
  mentions: number;
  moments: Moment[];
  link?: string | undefined;
  /** Small extra words for the line under the name (e.g. a cover credit, "Night Fever guest"). */
  note?: ReactNode | undefined;
  /** Extra links at the bottom (e.g. "Find a copy on Open Library"). */
  extra?: ReactNode | undefined;
  /** Replaces the mentions line, for a book no guest names (Lisa, 6 Nov 2026). */
  summary?: ReactNode | undefined;
  /** Words for the link to their page (Hall of Fame, Lisa 21 Nov 2026: "connect to the actual people or guest page"). */
  cardLabel?: string | undefined;
  /** Its one page when that isn't its A–Z card (a film's or show's Moving Images page, 20 Dec 2026): the name and the
   *  "Its own page →" link go straight there. */
  page?: string | undefined;
  onClose: () => void;
}) {
  const links = useLinks();
  const card = page ? ({ to: page as "/" } as const) : linkToSlug(links, slug);
  const eps = new Set(moments.map((m) => m.episodeId)).size;
  return (
    <div className="moments-box border-2 border-gold bg-card p-5 text-left shadow-[6px_6px_0_var(--color-gold)] sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-2xl font-bold uppercase text-cream">
          <Link {...card} className="nf-name hover:text-pink">{name}</Link>
        </h3>
        <button type="button" onClick={onClose} className="text-xs uppercase tracking-widest text-muted-foreground hover:text-pink">Close ✕</button>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {summary ?? (
          <>
            {mentions > 0 ? `${mentions} mention${mentions === 1 ? "" : "s"}` : "implied"} · {afterparties(eps)}
            {note && <> · {note}</>}
          </>
        )}
      </p>
      {moments.length > 0 && (
        <ul className="mt-4 space-y-2">
          {moments.map((m) => (
            <li key={m.episodeId + m.time + m.context.slice(0, 12)} className="text-sm text-muted-foreground">
              <Link to={episodePath(m.episodeId as never)} className="font-medium text-gold hover:text-pink">{m.code} · {m.guest}</Link>
              {m.time && m.time !== "On camera" && <>{" · "}<Timestamp episodeId={m.episodeId} time={m.time} className="text-xs" /></>}
              {m.context && <>{" - "}<EntityText text={m.context} episodeId={m.episodeId} /></>}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
        {cardLabel ? (
          <Link {...card} className="rounded-full bg-pink px-4 py-2 text-sm font-semibold text-pink-foreground hover:bg-cream">{cardLabel}</Link>
        ) : (
          <Link {...card} className="text-gold hover:text-pink">{summary ? "Their A–Z page →" : card.to === "/explore/$slug" ? "Its A–Z card →" : String(card.to).startsWith("/library/") ? "Its own page →" : "Their AFTERPARTY →"}</Link>
        )}
        {showsReadMore(link) && <a href={link} target="_blank" rel="noreferrer" className="text-gold hover:text-pink">Read more {linkPlace(link)} ↗</a>}
        {extra}
      </div>
    </div>
  );
}

/** A plain click opens the box; cmd/ctrl/shift/middle clicks still follow the link to the card. */
export const plainClick = (e: { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; button: number }) =>
  !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
