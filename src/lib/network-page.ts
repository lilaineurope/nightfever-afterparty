// What /network shows (worked out on the server in src/lib/network-page.server.ts, page weight 28 Nov 2026). Types only.

/** One name as the Network counts it: the episodes it was heard in and how often. */
export type NetName = { slug: string; name: string; episodeIds: string[]; mentions: number };

/** A Spotlight dot: a name with every timestamp-index category it turns up in (plus "Fashion"). */
export type NetNode = NetName & { categories: string[] };

export type NetworkPage = {
  nodes: NetNode[];
  connectors: NetName[];
  places: NetName[];
  fashion: (NetName & { note?: string | undefined })[];
};
