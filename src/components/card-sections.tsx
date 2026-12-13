import { ProfileVideos, withFilmedHere } from "@/components/profile-videos";
import { Link } from "@tanstack/react-router";
import { ClubNightPlaylist } from "@/components/club-night";
import { MusicPlayer } from "@/components/music-player";
import { Timestamp } from "@/components/episode-player";
import { episodeById, episodePath } from "@/data/episodes";
import { guestBySlug, type Guest } from "@/data/guests";
import { useLinks } from "@/lib/link-index";
import type { CardView } from "@/lib/card-view";
import { EntityText } from "@/components/entity-text";
import { EntityLink } from "@/components/entity-link";
import { NamePile, SlugPile, type BlankKind } from "@/components/name-pile";
import type { ReactNode } from "react";

// The A–Z card's sections, drawn from the CardView the server sends with the page (src/lib/card-view.server.ts) - the card
// page never loads the whole A–Z (page weight, 16 Nov 2026). The episode header's About box lives in guest-about.tsx.

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";
const chip = "rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground transition hover:border-pink hover:bg-pink hover:text-pink-foreground";

/** The guest's own box: their timeline, what they are doing now, scenes and connections. */
function GuestBox({ g }: { g: Guest | undefined }) {
  const links = useLinks();
  if (!g) return null;
  return (
    <section className="grid gap-8 rounded-2xl border border-border bg-card p-6 md:grid-cols-2">
      <div>
        <h2 className={h}>Timeline</h2>
        <ol className="mt-4 space-y-4 border-l border-gold/25 pl-5">
          {g.timeline.map((t) => (
            <li key={t.year}>
              <p className="text-sm font-semibold text-gold">{t.year}</p>
              <p className="mt-1 text-sm text-card-foreground/80"><EntityText text={t.text} /></p>
            </li>
          ))}
        </ol>
      </div>
      <div className="space-y-6">
        {g.now && (
        <div>
          <h2 className={h}>What they are doing now</h2>
          <p className="mt-3 text-sm text-card-foreground/80"><EntityText text={g.now} /></p>
        </div>
        )}
        {g.scenes.length > 0 && (
        <div>
          <h2 className={h}>Scenes &amp; rooms</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {g.scenes.map((s) => <EntityLink key={s} name={s} className={chip} />)}
          </div>
        </div>
        )}
        {g.linkedTo.length > 0 && (
        <div>
          <h2 className={h}>Connected to</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {g.linkedTo.map((s) => <EntityLink key={s} name={s} className={chip}>{links.cardForSlug(s)?.name ?? s}</EntityLink>)}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}

/** "Connections (aka the gang)": its own box at the foot of the card, or (inside) the right half of a person's or In
 *  memoriam story box, next to the story (Lisa, 29 Nov 2026: "move connections next to grandmaster box", "move connection
 *  next to story" on Linda Evangelista). */
export function ConnectionsBox({ v, inside = false }: { v: Pick<CardView, "connections" | "faces">; inside?: boolean }) {
  if (v.connections.length === 0) return null;
  const groups = (
    <div className={`mt-2 grid gap-x-10 gap-y-6 ${v.connections.length > 1 && !inside ? "md:grid-cols-2" : ""}`}>
      {v.connections.map((g) => (
        <div key={g.heading}>
          <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{g.heading}</h3>
          <SlugPile items={g.items} faces={v.faces} boxes={g.heading === "People"} />
        </div>
      ))}
    </div>
  );
  if (inside) return <div className="[&:not(:first-child)]:mt-6"><h2 className={h}>Connections (aka the gang)</h2>{groups}</div>;
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className={h}>Connections (aka the gang)</h2>
      {groups}
    </section>
  );
}

/** The Connections groups as separate blocks for a living person's story box, so the box can move whole groups to the
 *  shorter column (living people baseline, Lisa 9 Dec 2026: "make sure the two columns are balanced, if one is longer than
 *  the other, then move a section to the other side"). The first block carries the "Connections (aka the gang)" heading. */
export function connectionBlocks(v: Pick<CardView, "connections" | "faces">): ReactNode[] {
  return v.connections.map((g, i) => (
    <div key={g.heading}>
      {i === 0 && <h2 className={`${h} mb-2`}>Connections (aka the gang)</h2>}
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{g.heading}</h3>
      <SlugPile items={g.items} faces={v.faces} boxes uniform kind={PILE_KIND[g.heading] ?? "work"} />
    </div>
  ));
}
/** "On the scene timeline": the Timeline moments that name this card. A Library page shows it right under Who dropped it
 *  (Lisa, 12 Dec 2026, Pop Tart: "this should be underneath who dropped it"), with every name as a standard box. */
export function SceneTimeline({ v }: { v: Pick<CardView, "events" | "faces" | "item"> }) {
  const links = useLinks();
  if (v.events.length === 0) return null;
  return (
    <section>
      <h2 className={h}>On the scene timeline</h2>
      <ol className="mt-4 space-y-5 border-l border-gold/25 pl-5">
        {v.events.map((ev) => (
          <li key={ev.id}>
            <p className="text-xs uppercase tracking-wider text-pink">
              {ev.when} · <EntityLink name={ev.place.split(",")[0]!} className="hover:text-gold">{ev.place}</EntityLink>
            </p>
            <h3 className="mt-1 font-semibold text-gold">{ev.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground"><EntityText text={ev.text} /></p>
            {v.item ? (
              // Book baseline rule 7 (Lisa, 12 Dec 2026): on Library pages every name is a standard box by kind, no round chips.
              <NamePile names={[...ev.people.map((p) => links.cardForSlug(p)?.name ?? p), ...ev.figures]} faces={v.faces} boxes uniform />
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {ev.people.map((p) => <EntityLink key={p} name={p} className={chip}>{links.cardForSlug(p)?.name ?? p}</EntityLink>)}
                {ev.figures.map((f) => <EntityLink key={f} name={f} className={chip} />)}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

const PILE_KIND: Record<string, BlankKind> = { People: "person", "Clubs & places": "place", "Nights & events": "event", "Works & more": "work" };

/** "In the episodes": every episode the card's name comes up in - "S6E3 · Guest" link, yellow ▶ time code, what was said.
 *  An In memoriam page can show it right under "Remembered by the guests" (Lisa, 13 Dec 2026, Marlene Dietrich: "put in the
 *  episodes underneath remembered by the guests"); CardSections shows it everywhere else. */
export function EpisodeRefs({ v, refs = v.refs }: { v: CardView; refs?: CardView["refs"] }) {
  return (
    <section>
      {/* No per-episode count line under the heading (Lisa, 30 Oct 2026): each box below already says its mentions. */}
      <h2 className={h}>In the episodes</h2>
      <ul className="mt-4 space-y-3">
        {refs.map((r) => {
          const ep = episodeById(r.episode ?? "s06e01");
          return (
            <li key={`${r.episode}-${r.rank}`} className="rounded-xl border border-border bg-card p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Link to={episodePath(ep.id)} className="font-semibold text-gold hover:text-pink">
                  S{ep.season}E{ep.episode}{ep.part} · {ep.guest}
                </Link>
                <span className="text-xs text-muted-foreground">
                  {r.time === "On camera" ? "On camera" : <Timestamp episodeId={ep.id} time={r.time} />}
                  {" · "}{r.mentions === 0 ? "—" : `${r.mentions} mention${r.mentions === 1 ? "" : "s"} in this episode`}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground"><EntityText text={r.context} self={v.name} episodeId={ep.id} /></p>
              {r.fashion && (
                <p className="mt-2 text-sm text-muted-foreground"><span className="mr-2 text-xs font-medium uppercase text-gold">Fashion</span><EntityText text={r.fashion} self={v.name} /></p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Everything an A–Z card shows under its header (/explore/<slug>). A guest with an AFTERPARTY gets GuestAboutBox on the
 *  episode page instead. */
export function CardSections({ v, skipRefs = false, skipEvents = false, skipConnections = false }: { v: CardView; skipRefs?: boolean; skipEvents?: boolean; skipConnections?: boolean }) {
  // Club and event pages drop the old A–Z lists (Lisa, 27 Nov 2026 "feels outdated"; 28 Nov: events follow the club standard).
  const lean = !!v.club || !!v.wall;
  const links = useLinks();
  // A club page shows its theme nights and parties in their own boxes above (club-parts.tsx), not again here.
  const refs = v.parts ? v.refs.filter((r) => !v.parts!.names.includes(r.name)) : v.refs;
  const onFilm = withFilmedHere(v.night?.footage ?? [], v.filmedHere);


  return (
    <>
      <MusicPlayer item={v.music} />
      {/* A club page shows its night and On film right under the quotes (club-profile.tsx, Lisa 27 Nov 2026). */}
      {/* "On film" on club pages too (Lisa, 27 Nov 2026: "Las bains page has the video box missing"): the films shot inside the
          club from its Jukebox night, in the same jukebox cabinet as a person's videos. */}
      {/* + the videos filmed here that person pages tag (living people baseline rule 5, Lisa 5 Dec 2026). */}
      {!v.club && onFilm.length > 0 && <ProfileVideos videos={onFilm} playlist={v.night?.youtubePlaylist} first={v.night?.club ?? v.name} />}
      {v.night && !v.club && <ClubNightPlaylist night={v.night} />}
      <GuestBox g={v.guest ? guestBySlug[v.guest] : undefined} />

      {/* A diary page shows every moment in full above (src/components/diary.tsx), so the short list would only repeat it -
          and a Library item page shows each moment in its "Who dropped it" box (Lisa, 21 Nov 2026: too messy twice). */}
      {refs.length > 0 && !v.diary && !skipRefs && <EpisodeRefs v={v} refs={refs} />}

      {/* A club page drops the old A–Z lists below (Lisa, 27 Nov 2026: "feels outdated"): its story box, quotes and "Who else
          was there" say the same with a face and a reason. */}
      {v.events.length > 0 && !skipEvents && !lean && <SceneTimeline v={v} />}

      {/* One Connections box (Lisa, 28 Nov 2026: "it feels like we are doubling up here and mixing up databases - how can we
          combine that also with our page standard"): what used to be "Also named on these cards", "On these AFTERPARTY pages",
          "Pops up in the guests' stories" and "In the same rooms", each name once, by kind. A Library item page keeps its own
          "Also on the site" box (library-item.tsx). A person or In memoriam page shows it in its story box, next to the story,
          instead (skipConnections, Lisa 29 Nov 2026: Grandmaster Flash, Linda Evangelista). */}
      {!lean && !skipConnections && <ConnectionsBox v={v} />}
    </>
  );
}
