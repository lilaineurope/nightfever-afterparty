// The AFTERPARTY list's data, worked out on the server (page weight, 28 Nov 2026): every polaroid's box totals and top
// names are counted from all 63 episode lists, which used to download with the page (about 700 KB). The page now gets the
// totals, the most-mentioned order and the link of every top name.
import { episodes } from "@/data/episodes";
import { episodeStats, type EpisodeStats } from "@/data/episode-stats";
import { linkRecorder } from "@/lib/link-recorder.server";
import type { LinkData } from "@/lib/link-index";
import type { PileFace } from "@/components/name-pile";
import { facesOf } from "@/lib/name-face.server";

/** S06E01 James St. James, the host in the guest chair: always first on the AFTERPARTY page (Lisa, 28 Nov 2026). */
const PINNED_ON_TOP = "s06e01";

/** faces: each top name's box picture (Lisa, 14 Dec 2026: the top names are standard boxes, no round chips). */
export type EpisodesPage = {
  ranked: string[];
  stats: Record<string, EpisodeStats>;
  links: LinkData;
  faces: Record<string, PileFace>;
};

let cached: EpisodesPage | undefined;

export function episodesPage(): EpisodesPage {
  if (cached) return cached;
  // Most mentioned first (Lisa, 28 Nov 2026): ranked by the mentions on each polaroid (every timestamped mention in
  // that AFTERPARTY, episodeStats), with the host's own episode, S06E01 James St. James, always pinned on top.
  const ranked = [...episodes]
    .sort(
      (a, b) =>
        Number(b.id === PINNED_ON_TOP) - Number(a.id === PINNED_ON_TOP) ||
        episodeStats(b.id).mentions - episodeStats(a.id).mentions ||
        a.season - b.season ||
        a.episode - b.episode,
    )
    .map((e) => e.id);
  const L = linkRecorder();
  const stats: Record<string, EpisodeStats> = {};
  for (const e of episodes) {
    stats[e.id] = episodeStats(e.id);
    for (const t of stats[e.id]!.top) L.name(t.name);
  }
  const faces = facesOf([
    ...new Set(Object.values(stats).flatMap((x) => x.top.map((t) => t.name))),
  ]);
  cached = { ranked, stats, links: L.data, faces };
  return cached;
}
