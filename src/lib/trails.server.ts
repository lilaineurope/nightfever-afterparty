// The two unlinked game drafts' data (/games: Lisa's trail; /trail: Follow the Names), worked out on the server (page
// weight, 28 Nov 2026): who drops whom comes from the whole A–Z, which used to download with both pages (about 730 KB).
import { episodes } from "@/data/episodes";
import { entityFor } from "@/data/entities";

export type TrailStep = { id: string; guest: string; date: string; by?: { id: string; guest: string; time: string; context: string } | undefined };
/** A guest's name dropped in another AFTERPARTY: the guest's episode id, the time and what was said. */
export type TrailDrop = { to: string; time: string; context: string };

// Lisa's real trail: the Afterparties in the order she published them, each with the earlier episode that first dropped
// that guest's name. Built from the data, so it grows with every new Afterparty.
export function lisasTrail(): TrailStep[] {
  const ordered = [...episodes].sort((a, b) => a.afterpartyPublished.localeCompare(b.afterpartyPublished));
  return ordered.map((e, i) => {
    const earlier = ordered.slice(0, i);
    const refs = entityFor(e.guest)?.refs ?? [];
    const prior = earlier.map((p) => ({ p, r: refs.find((r) => r.episode === p.id) })).find((x) => x.r);
    return {
      id: e.id,
      guest: e.guest,
      date: e.afterpartyPublished.slice(0, 10),
      by: prior ? { id: prior.p.id, guest: prior.p.guest, time: prior.r!.time, context: prior.r!.context } : undefined,
    };
  });
}

// Every name-drop of an Afterparty guest inside another Afterparty episode.
export function trailDrops(): Record<string, TrailDrop[]> {
  const drops: Record<string, TrailDrop[]> = {};
  for (const e of episodes) drops[e.id] = [];
  for (const g of episodes) {
    const names = [g.guest, ...g.guest.split(" & ")];
    const refs = names.flatMap((n) => entityFor(n)?.refs ?? []);
    const seen = new Set<string>();
    for (const r of refs) {
      if (!r.episode || r.episode === g.id || seen.has(r.episode) || !drops[r.episode]) continue;
      seen.add(r.episode);
      drops[r.episode]!.push({ to: g.id, time: r.time, context: r.context });
    }
  }
  for (const id in drops) drops[id]!.sort((a, b) => a.time.localeCompare(b.time));
  return drops;
}
