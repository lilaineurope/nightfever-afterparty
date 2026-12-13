// Server side of an AFTERPARTY page (page weight, 28 Nov 2026): the reference list's cross-links and the guest's About
// parts need the whole A–Z (all 63 episode lists, the Timeline, the Hall of Fame), which used to download with every
// episode page (about 850 KB). The page now gets only what it shows (src/lib/guest-about.ts), with every name -> card
// answer its links need. Moved here from src/components/episode-page.tsx and src/components/guest-about.tsx.
import { entityBySlug, entityFor, guestOfEpisode, totalMentions, type Entity } from "@/data/entities";
import { refsOf } from "@/data/episode-refs";
import { episodeById, episodes } from "@/data/episodes";
import { guests } from "@/data/guests";
import { sceneEvents } from "@/data/scene";
import { MENTOR_LINKS, NOT_IN_HALL_OF_FAME } from "@/data/mentors";
import { namedOn, namedOnCount } from "@/lib/name-links";
import { HALL_OF_FAME_SIZE, mentorTreeOf, rankedMentors } from "@/lib/mentor-rank";
import { DROP_HOST, dropRank, dropsOf } from "@/lib/drop-rank";
import { connectorRank } from "@/lib/connector-rank";
import { libraryOf } from "@/lib/works";
import { linkRecorder } from "@/lib/link-recorder.server";
import { faceOf } from "@/lib/name-face.server";
import type { EpisodeRef, EpisodeView, GuestAbout, Ref } from "@/lib/guest-about";

/** Rough year for sorting a guest timeline label ("1980s", "late 1970s", "2025"). */
const yearOf = (label: string) => {
  const m = label.match(/(\d{4})/);
  if (!m) return 9999;
  const y = Number(m[1]);
  return /late/i.test(label) ? y + 7 : /mid/i.test(label) ? y + 5 : /early/i.test(label) ? y + 2 : y;
};

// How often a name comes up across the rest of the show (guests + scene timeline)
function crossLinks(name: string) {
  const n = name.toLowerCase();
  const guest = guests.find((g) => g.name.toLowerCase() === n);
  const events = sceneEvents.filter(
    (e) =>
      e.figures.some((f) => f.toLowerCase() === n) ||
      (guest && e.people.includes(guest.slug)) ||
      e.place.toLowerCase().includes(n),
  );
  return { guest, events };
}

/** Everything the guest's About parts show (the episode header's Timeline, Mentor score and Top of the drop). */
function guestAbout(e: Entity, episode: string): GuestAbout {
  const g = e.guest!;
  const bySlug = (names: string[]) => names.map((n) => entityFor(n)?.slug ?? n);
  const toChips = (slugs: string[]) =>
    [...new Set(slugs)]
      .filter((s) => s && s !== e.slug)
      .map((s) => ({ slug: s, label: entityBySlug[s]?.name ?? s, card: !!entityBySlug[s], face: faceOf(entityBySlug[s]?.name ?? s) }));

  // The guest's own timeline lines are already scene events ("guest-<slug>-n"); show them once, then the other moments.
  const rows = [
    ...g.timeline.map((t, i) => ({
      key: `t${i}`,
      event: e.events.some((ev) => ev.id === `guest-${g.slug}-${i}`) ? `guest-${g.slug}-${i}` : undefined,
      sort: yearOf(t.year),
      when: t.year,
      title: undefined as string | undefined,
      text: t.text,
      place: undefined as string | undefined,
      chips: [] as string[],
    })),
    ...e.events
      .filter((ev) => !ev.id.startsWith(`guest-${g.slug}-`))
      .map((ev) => ({ key: ev.id, event: ev.id, sort: ev.year, when: ev.when, title: ev.title, text: ev.text, place: ev.place, chips: [...ev.people, ...bySlug(ev.figures)] })),
  ].sort((a, b) => a.sort - b.sort);

  const order = (id?: string) => episodes.findIndex((x) => x.id === id);
  const elsewhere = [
    ...e.refs.filter((r) => r.episode && r.episode !== episode).map((r) => ({ r, via: undefined as Entity | undefined })),
    ...namedOn(e)
      .filter((x) => x.ref.episode && x.ref.episode !== episode)
      .map((x) => ({ r: x.ref, via: x.entity })),
  ].sort((a, b) => order(a.r.episode) - order(b.r.episode) || (a.via ? 1 : 0) - (b.via ? 1 : 0));
  const byEpisode = [...new Set(elsewhere.map((x) => x.r.episode!))].map((id) => {
    const ep = episodeById(id);
    const code = `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
    const rs = elsewhere.filter((x) => x.r.episode === id);
    return {
      id,
      host: guestOfEpisode(id)?.slug,
      mentions: rs.filter((x) => !x.via).reduce((n, x) => n + x.r.mentions, 0),
      count: rs.length,
      moments: rs.map(({ r, via }) => ({ episodeId: ep.id, code, guest: ep.guest, time: r.time, context: via ? `${via.name}: ${r.context}` : r.context })),
    };
  });
  const isMe = (n: string) => entityFor(n.replace(/ \(as heard\)$/, ""))?.slug === e.slug;
  const asMentor = rankedMentors.findIndex((m) => isMe(m.name));
  const m = asMentor >= 0 ? rankedMentors[asMentor] : undefined;
  const mentees = m ? m.links : [];
  const mentors = MENTOR_LINKS.filter((l) => isMe(l.mentee) && !NOT_IN_HALL_OF_FAME.has(l.mentor));
  const mentor =
    mentees.length || mentors.length
      ? {
          rank: asMentor + 1,
          mentees,
          mentors,
          score: m?.score ?? 0,
          people: m?.people.length ?? 0,
          voices: m?.voices.length ?? 0,
          of: rankedMentors.length,
          hallOfFame: asMentor >= 0 && asMentor + 1 <= HALL_OF_FAME_SIZE,
        }
      : undefined;

  return {
    slug: e.slug,
    name: e.name,
    rows: rows.map(({ sort: _sort, chips, ...r }) => ({ ...r, chips: toChips(chips) })),
    byEpisode,
    dropMentions: dropsOf(e, episode).drops,
    dropRanking: dropRank(e.slug),
    isHost: e.slug === DROP_HOST,
    mentor,
  };
}

const cache = new Map<string, EpisodeView>();

/** Everything one AFTERPARTY page shows from the A–Z; null for an unknown episode. */
export function episodeView(id: string): EpisodeView | null {
  const hit = cache.get(id);
  if (hit) return hit;
  if (!episodes.some((e) => e.id === id)) return null;
  const raw = refsOf(id) as Ref[];
  const L = linkRecorder();

  const refs: EpisodeRef[] = raw.map((r) => {
    const card = entityFor(r.name);
    const { guest, events } = crossLinks(r.name);
    // The row's own links: its name, and the names in what was said and in its fashion line.
    if (r.link) L.name(r.name);
    L.text(r.context, r.name);
    if (r.fashion) L.text(r.fashion, r.name);
    return {
      ...r,
      guestSlug: guest?.slug,
      events: events.slice(0, 3).map((e) => ({ id: e.id, year: e.year, title: e.title })),
      everywhere: card ? totalMentions(card) : r.mentions,
      namedOn: namedOnCount(r.name),
    };
  });

  // One page per guest (Lisa, 1 Nov 2026): the guest's A–Z card lives on this page too.
  const guestCard = guestOfEpisode(id);
  const e = guestCard?.guest ? guestCard : undefined;
  const about = e ? guestAbout(e, id) : null;
  if (about) {
    L.card(about.slug);
    for (const r of about.rows) if (r.title) L.text(r.text, about.name);
    for (const b of about.byEpisode) if (b.host) L.card(b.host);
    for (const l of [...(about.mentor?.mentees ?? []), ...(about.mentor?.mentors ?? [])]) {
      for (const who of [l.mentee, l.mentor]) {
        const name = who.replace(/ \(as heard\)$/, "");
        L.name(name);
        L.text(l.line, name);
      }
    }
  }
  // The family tree's names link too (its grandchildren aren't in the guest's own mentor lines).
  const tree = e ? mentorTreeOf(e.slug) : null;
  if (tree) {
    L.name(tree.name);
    for (const k of tree.kids) {
      L.name(k.name.replace(/ \(as heard\)$/, ""));
      for (const g of k.grand) L.name(g.name.replace(/ \(as heard\)$/, ""));
    }
  }
  const view: EpisodeView = {
    references: raw.length,
    refs,
    about,
    tree,
    connector: e ? connectorRank(e.slug) : null,
    hasLibrary: e ? (({ works, picks, ideas, tips }) => works.length + picks.length + ideas.length + tips.length > 0)(libraryOf(e.slug)) : false,
    links: L.data,
  };
  cache.set(id, view);
  return view;
}
