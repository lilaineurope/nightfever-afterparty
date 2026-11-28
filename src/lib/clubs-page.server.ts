// Inside the Clubs' clubs, worked out on the server (page weight, 28 Nov 2026): every club the guests mention and the
// street-by-street blocks come from the whole A–Z, which used to download with the page (about 800 KB). Moved here from
// src/components/clubs-shelf.tsx.
import { clubsMentioned } from "@/data/collections";
import { entityFor } from "@/data/entities";
import { LOCATIONS } from "@/data/locations";

export type Club = (typeof clubsMentioned)[number];
export type ClubBlock = { city: string; area: string; clubs: Club[]; weight: number };
// Small neighbourhoods folded into their neighbours so each block has a few clubs.
const NYC: Record<string, string> = {
  "East Village": "East Village", "Alphabet City": "East Village",
  Flatiron: "Flatiron", "Union Square": "Union Square",
  Meatpacking: "Meatpacking", "Meatpacking District": "Meatpacking",
  Chelsea: "Chelsea", "Hudson Yards": "Hell's Kitchen", "Hell's Kitchen": "Hell's Kitchen",
  "Times Square": "Times Square", Midtown: "Midtown", "Midtown East": "Midtown", "Sutton Place": "Midtown",
  Tribeca: "Tribeca & Hudson Square", "Hudson Square": "Tribeca & Hudson Square",
  SoHo: "SoHo", Bowery: "Bowery & NoHo", NoHo: "Bowery & NoHo",
  "West Village": "The Village", "Greenwich Village": "The Village",
  "Upper East Side": "Uptown", "Upper West Side": "Uptown", "Bay Ridge": "Brooklyn", Brooklyn: "Brooklyn",
};
const LA = new Set(["Sunset Strip", "Beverly Hills", "West Hollywood", "Hollywood", "Los Angeles"]);
// By card, not by spelling, so "Roxy" finds the pin called "The Roxy" - the same match the map uses.
const areaOf = new Map(LOCATIONS.map((l) => [entityFor(l.name)?.slug, l.area]));
const HOME = "Bring us home";

type Block = ClubBlock;
const clubBlocks = (): Block[] => {
  const m = new Map<string, Block>();
  for (const c of clubsMentioned) {
    const raw = areaOf.get(c.slug);
    const [city, area] = !raw
      ? [HOME, "Where was it?"]
      : NYC[raw]
        ? ["New York", NYC[raw]!]
        : LA.has(raw)
          ? ["Los Angeles", "Los Angeles"]
          : raw === "London" || raw === "Paris"
            ? [raw, raw]
            : ["Elsewhere", "Elsewhere"];
    const k = `${city}|${area}`;
    if (!m.has(k)) m.set(k, { city, area, clubs: [], weight: 0 });
    const b = m.get(k)!;
    b.clubs.push(c);
    b.weight += c.mentions;
  }
  const order = ["New York", "London", "Paris", "Los Angeles", "Elsewhere", HOME];
  return [...m.values()].sort((a, b) => order.indexOf(a.city) - order.indexOf(b.city) || b.weight - a.weight);
};


let cached: { clubs: Club[]; blocks: ClubBlock[] } | undefined;

export function clubsPage(): { clubs: Club[]; blocks: ClubBlock[] } {
  cached ??= { clubs: clubsMentioned, blocks: clubBlocks() };
  return cached;
}
