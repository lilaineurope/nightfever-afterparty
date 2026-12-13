// Shows from the Library that now stream on WOW Presents Plus (Lisa, 13 Dec 2026: "update it on the velvet ropes and
// Lauren page that you can watch it on wow now"). WOW links are the one kind of outside link the site shows (outside-links
// rule, src/lib/link-label.ts). Keyed by the show's A–Z slug; `episodes` = the AFTERPARTIES whose header says so too.
// Checked on wowpresentsplus.com, 13 Dec 2026 (Behind the Velvet Ropes: series page, episodes btvr-119 … btvr-179).

export type OnWow = { name: string; url: string; episodes: string[] };

export const ON_WOW: Record<string, OnWow> = {
  "behind-the-velvet-ropes": {
    name: "Behind the Velvet Ropes",
    url: "https://www.wowpresentsplus.com/behind-the-velvet-ropes",
    episodes: ["s04e06"],
  },
};

/** The shows an AFTERPARTY header points to on WOW Presents Plus, with their Library page slug. */
export function onWowForEpisode(id: string): (OnWow & { slug: string })[] {
  return Object.entries(ON_WOW)
    .filter(([, w]) => w.episodes.includes(id))
    .map(([slug, w]) => ({ ...w, slug }));
}
