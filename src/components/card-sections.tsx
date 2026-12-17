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
import { pileChunks } from "@/components/split-columns";

// The A–Z card's sections, drawn from the CardView the server sends with the page (src/lib/card-view.server.ts) - the card
// page never loads the whole A–Z (page weight, 16 Nov 2026). The episode header's About box lives in guest-about.tsx.

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/** The guest's own box: their timeline, what they are doing now, scenes and connections. */
function GuestBox({ g, faces }: { g: Guest | undefined; faces: CardView["faces"] }) {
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
          <NamePile names={g.scenes} faces={faces} boxes uniform kind="place" />
        </div>
        )}
        {g.linkedTo.length > 0 && (
        <div>
          <h2 className={h}>Connected to</h2>
          <NamePile names={g.linkedTo.map((s) => links.cardForSlug(s)?.name ?? s)} faces={faces} boxes uniform />
        </div>
        )}
      </div>
    </section>
  );
}

/** "Connections" (no "(aka the gang)" since Lisa, 13 Dec 2026: "drop (aka the gang) just keep connections"): its own box at the foot of the card, or (inside) the right half of a person's or In
 *  memoriam story box, next to the story (Lisa, 29 Nov 2026: "move connections next to grandmaster box", "move connection
 *  next to story" on Linda Evangelista). */
export function ConnectionsBox({ v, inside = false }: { v: Pick<CardView, "connections" | "faces">; inside?: boolean }) {
  if (v.connections.length === 0) return null;
  // One kind left and it isn't People (Lisa, 14 Dec 2026, Valerie Steele: "drop connection and just make it club and places
  // in the same color and font as connections"): that kind's name is the box heading, pink like "Connections", no subtitle.
  // "Works & more" never names the box either (Lisa, 14 Dec 2026: "remove works and & more line"): works alone stay "Connections".
  const only = v.connections.length === 1 && v.connections[0]!.heading !== "People" && v.connections[0]!.heading !== "Works & more" ? v.connections[0]!.heading : undefined;
  // Two or more groups in their own box (Lisa, 15 Dec 2026, Roy Cohn, baseline: "night & events must be like a headline
  // formated like connections and then on the same line"): every column opens with its own pink headline, all on one line -
  // "Connections" over the people (or the first group without a label), the kind's name over every other group. A group
  // without a label ("Works & more") keeps an empty headline line beside a labelled one, so the boxes start level too.
  if (!inside && v.connections.length > 1) {
    const label = (heading: string, gi: number) => {
      const ri = relIndex(v.connections, gi);
      return isLead(heading) ? heading : noGroupLabel(heading, ri) ? (ri === 0 ? "Connections" : undefined) : heading;
    };
    return (
      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {v.connections.map((g, gi) => {
            const title = label(g.heading, gi);
            const partner = v.connections[gi ^ 1];
            const spacer = !title && !!partner && !!label(partner.heading, gi ^ 1);
            return (
              <div key={g.heading}>
                {title ? <h2 className={h}>{title}</h2> : spacer && <h2 className={`${h} invisible hidden md:block`} aria-hidden>&nbsp;</h2>}
                <div className="mt-2">
                  <SlugPile items={g.items} faces={v.faces} boxes uniform kind={PILE_KIND[g.heading] ?? "work"} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }
  const lead = v.connections.filter((g) => isLead(g.heading));
  const rest = v.connections.filter((g) => !isLead(g.heading));
  if (inside && lead.length) {
    return (
      <>
        {lead.map((g) => (
          <div key={g.heading} className="[&:not(:first-child)]:mt-6">
            <h2 className={h}>{g.heading}</h2>
            <div className="mt-2"><SlugPile items={g.items} faces={v.faces} boxes uniform kind="person" /></div>
          </div>
        ))}
        {rest.length > 0 && <ConnectionsBox v={{ ...v, connections: rest }} inside />}
      </>
    );
  }
  const groups = (
    <div className={`mt-2 grid gap-x-10 gap-y-6 ${v.connections.length > 1 && !inside ? "md:grid-cols-2" : ""}`}>
      {v.connections.map((g, gi) => (
        <div key={g.heading}>
          {/* "Connections" only, no subtitle (Lisa, 13 Dec 2026, baseline for all pages: "connections only - no subtitle"):
              the first group's "People" label is left out, and "Works & more" never shows (noGroupLabel). */}
          {!noGroupLabel(g.heading, gi) && !only && (
            <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{g.heading}</h3>
          )}
          {/* Every name a standard box by kind, never a grey round chip (Lisa, 13 Dec 2026, Jean Godfrey-June: "we need to turn
              the grey round items into items"): place = map tag with pink pin, work = typed cover, night out = pink flyer. */}
          <SlugPile items={g.items} faces={v.faces} boxes uniform kind={PILE_KIND[g.heading] ?? "work"} />
        </div>
      ))}
    </div>
  );
  const title = only ?? "Connections";
  if (inside) return <div className="[&:not(:first-child)]:mt-6"><h2 className={h}>{title}</h2>{groups}</div>;
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className={h}>{title}</h2>
      {groups}
    </section>
  );
}

/** The Connections groups as separate blocks for a living person's story box, so the box can move whole groups to the
 *  shorter column (living people baseline, Lisa 9 Dec 2026: "make sure the two columns are balanced, if one is longer than
 *  the other, then move a section to the other side"). The first block carries the "Connections" heading. */
export function connectionBlocks(v: Pick<CardView, "connections" | "faces">): ReactNode[] {
  // Long groups come in pieces of 12 (pileChunks) so the box can move part of a pile to the other column (Lisa, 13 Dec 2026).
  return v.connections.flatMap((g, gi) => {
    // A group without a label repeats no label either when a piece of its pile opens the other column (an empty head keeps it
    // one pile for the column balance).
    const ri = relIndex(v.connections, gi);
    if (ri < 0)
      return pileChunks(g.heading, g.items, 12, <></>, (part, first) => (
        <>
          {first && <h2 className={`${h} mb-2`}>{g.heading}</h2>}
          <SlugPile items={part} faces={v.faces} boxes uniform kind="person" />
        </>
      ));
    const sub = noGroupLabel(g.heading, ri) ? <></> : <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{g.heading}</h3>;
    return pileChunks(g.heading, g.items, 12, sub, (part, first) => (
      <>
        {first && ri === 0 && <h2 className={`${h} mb-2`}>Connections</h2>}
        {/* "Connections" only, no "People" subtitle under it (Lisa, 13 Dec 2026, baseline for all pages: "connections only - no
            subtitle") and no "Works & more" line (Lisa, 14 Dec 2026); the other groups keep their labels. */}
        {first && !noGroupLabel(g.heading, ri) && sub}
        <SlugPile items={part} faces={v.faces} boxes uniform kind={PILE_KIND[g.heading] ?? "work"} />
      </>
    ));
  });
}
/** "On the scene timeline": the Timeline moments that name this card. A Library page shows it right under Who dropped it
 *  (Lisa, 12 Dec 2026, Pop Tart: "this should be underneath who dropped it"), with every name as a standard box. */
export function SceneTimeline({ v }: { v: Pick<CardView, "events" | "faces" | "item" | "name"> }) {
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
            {/* Every name a standard box by kind, no round chips (book baseline rule 7, 12 Dec 2026; all pages, Lisa 13 Dec 2026). */}
            <NamePile names={[...ev.people.map((p) => links.cardForSlug(p)?.name ?? p), ...ev.figures].filter((n) => n !== v.name)} faces={v.faces} boxes uniform />
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Connections without the people the "On the scene timeline" above already shows as polaroids (Lisa, 13 Dec 2026, Valerie
 *  Steele: "this doesn't make sense - we can drop connections here"): each person shows once. A group left empty goes, and
 *  the box goes when nothing is left; Clubs & places, Nights & events and Linked to keep their boxes (the timeline names
 *  places only in its date line). */
export function withoutScenePeople<T extends Pick<CardView, "connections" | "events" | "name">>(v: T, links: ReturnType<typeof useLinks>): T {
  const onScene = new Set<string>();
  for (const ev of v.events) {
    for (const p of ev.people) onScene.add(p);
    for (const f of ev.figures) onScene.add(links.cardForName(f)?.slug ?? f);
  }
  if (onScene.size === 0) return v;
  const connections = v.connections
    .map((g) => (g.heading === "People" ? { ...g, items: g.items.filter((x) => !onScene.has(x.slug)) } : g))
    .filter((g) => g.items.length > 0);
  return { ...v, connections };
}

/** Group labels that never show under "Connections", on every page and hereafter: the first group's "People" (Lisa, 13 Dec
 *  2026: "connections only - no subtitle") and "Works & more" wherever it sits (Lisa, 14 Dec 2026: "baseline for all pages
 *  remove works and & more line"). The works show as typed covers, so they read as works without a label. */
function noGroupLabel(heading: string, gi: number): boolean {
  return heading === "Works & more" || (gi === 0 && heading === "People");
}
/** "Played by" and "Characters" (Lisa, 16 Dec 2026: "Characters need to be connected to their people pages") lead the
 *  Connections as headlines of their own, pink like "Connections"; the groups after them count from 0 as if they came first. */
const LEAD = new Set(["Played by", "Characters"]);
const isLead = (heading: string) => LEAD.has(heading);
/** The group's place among the non-lead groups (lead groups give -1). */
function relIndex(groups: { heading: string }[], gi: number): number {
  if (isLead(groups[gi]!.heading)) return -1;
  return gi - groups.slice(0, gi).filter((g) => isLead(g.heading)).length;
}

const PILE_KIND: Record<string, BlankKind> = { People: "person", "Played by": "person", Characters: "person", "Clubs & places": "place", "Nights & events": "event", "Works & more": "work" };

/** Everything an A–Z card shows under its header (/explore/<slug>). A guest with an AFTERPARTY gets GuestAboutBox on the
 *  episode page instead. */
export function CardSections({ v, skipRefs = false, skipEvents = false, skipConnections = false }: { v: CardView; skipRefs?: boolean; skipEvents?: boolean; skipConnections?: boolean }) {
  // Club and event pages drop the old A–Z lists (Lisa, 27 Nov 2026 "feels outdated"; 28 Nov: events follow the club standard).
  const lean = !!v.club || !!v.wall;
  const links = useLinks();
  // A club page shows its theme nights and parties in their own boxes above (club-parts.tsx), not again here.
  const refs = v.parts ? v.refs.filter((r) => !v.parts!.names.includes(r.name)) : v.refs;
  const onFilm = withFilmedHere(v.night?.footage ?? [], v.filmedHere);
  const showScene = v.events.length > 0 && !skipEvents && !lean;


  return (
    <>
      <MusicPlayer item={v.music} />
      {/* A club page shows its night and On film right under the quotes (club-profile.tsx, Lisa 27 Nov 2026). */}
      {/* "On film" on club pages too (Lisa, 27 Nov 2026: "Las bains page has the video box missing"): the films shot inside the
          club from its Jukebox night, in the same jukebox cabinet as a person's videos. */}
      {/* + the videos filmed here that person pages tag (living people baseline rule 5, Lisa 5 Dec 2026). */}
      {!v.club && onFilm.length > 0 && <ProfileVideos videos={onFilm} playlist={v.night?.youtubePlaylist} first={v.night?.club ?? v.name} />}
      {v.night && !v.club && <ClubNightPlaylist night={v.night} />}
      <GuestBox g={v.guest ? guestBySlug[v.guest] : undefined} faces={v.faces} />

      {/* A diary page shows every moment in full above (src/components/diary.tsx), so the short list would only repeat it -
          and a Library item page shows each moment in its "Who dropped it" box (Lisa, 21 Nov 2026: too messy twice). */}
      {refs.length > 0 && !v.diary && !skipRefs && (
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
      )}

      {/* A club page drops the old A–Z lists below (Lisa, 27 Nov 2026: "feels outdated"): its story box, quotes and "Who else
          was there" say the same with a face and a reason. */}
      {showScene && <SceneTimeline v={v} />}

      {/* One Connections box (Lisa, 28 Nov 2026: "it feels like we are doubling up here and mixing up databases - how can we
          combine that also with our page standard"): what used to be "Also named on these cards", "On these AFTERPARTY pages",
          "Pops up in the guests' stories" and "In the same rooms", each name once, by kind. A Library item page keeps its own
          "Also on the site" box (library-item.tsx). A person or In memoriam page shows it in its story box, next to the story,
          instead (skipConnections, Lisa 29 Nov 2026: Grandmaster Flash, Linda Evangelista). */}
      {!lean && !skipConnections && <ConnectionsBox v={showScene ? withoutScenePeople(v, links) : v} />}
    </>
  );
}
