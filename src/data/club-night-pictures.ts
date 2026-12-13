// Nights out held at a club wear that club's own picture behind their card on the AFTERPARTY guest pages (Lisa 5 Dec 2026:
// "look for pictures, logos etc to add to background of all visible places"). The picture is the club's header photo ticket
// (src/data/club-heads.ts) with its credit; Boy Bar uses the Piette opening card, because Jillian Jonas's photo is approved
// for the Clubs page only. Read by placePic() in src/lib/afterparty-v2.server.ts after PLACE_PICTURES.

import { CLUB_HEADS } from "@/data/club-heads";
import { CLUB_TICKETS } from "@/data/club-tickets";

/** Club slug -> the A–Z slugs of the parties, theme nights and shows held there. */
const NIGHTS_AT: Record<string, string[]> = {
  danceteria: [
    "filthy-mouth-contest",
    "andy-anderson-s-show-at-danceteria",
    "andy-and-edie-show-at-danceteria",
    "bad-boy-nights-at-danceteria",
    "danceteria-s-after-hours-bust",
    "jesus-christ-superstar-lip-sync-opera-at-danceteria",
    "moby-s-danceteria-epiphany",
  ],
  area: ["area-s-confinement-theme", "area-s-fashion-theme", "area-s-obelisk-theme"],
  palladium: [
    "palladium-opening-night",
    "fabulous-500",
    "gaultier-lookalike-contest-at-the-palladium",
    "liberace-party-at-the-palladium",
  ],
  "boy-bar": ["miss-boy-bar-pageant", "boy-bar-shows"],
  limelight: ["desi-s-20th-birthday-at-the-limelight", "limelight-opening", "vodka-cranberry-at-the-limelight-library"],
  "mudd-club": ["eric-s-grecian-grotto-at-the-mudd-club", "mudd-club", "mudd-club-opening-night"],
  tunnel: ["fashion-show-at-the-tunnel", "game-show-at-the-tunnel", "name-25-original-tunnel-club-kids"],
  "sound-factory": ["grace-jones-s-halloween-concert-at-the-sound-factory"],
  "jackie-60": ["jackie-60-boys-nights", "jackie-60-theme-nights"],
  xenon: ["kennedy-party-at-xenon"],
  "paradise-garage": ["paradise-garage-closing-weekend"],
  "pyramid-club": ["pyramid-float-at-the-pride-parade", "straight-to-hell-night-at-the-pyramid"],
  squeezebox: ["squeezebox-s-hedwig-workshop"],
  world: ["steve-lewis-s-door-rules-at-the-world"],
  "club-57": ["club-57-exhibition-at-moma"],
};

export type ClubNightPicture = { src: string; credit: string };

function clubPicture(club: string): ClubNightPicture | undefined {
  const head = CLUB_HEADS[club];
  if (!head?.polaroid.src) return undefined;
  if (club === "boy-bar") {
    const card = head.pieces[0];
    return card ? { src: card.src, credit: "Georges Piette, Boy Bar opening card, 1984 - Gallery 98" } : undefined;
  }
  return { src: head.polaroid.src, credit: head.credit };
}

const nells = CLUB_TICKETS["nell-s"];

export const CLUB_NIGHT_PICTURES: Record<string, ClubNightPicture> = {
  ...Object.fromEntries(
    Object.entries(NIGHTS_AT).flatMap(([club, nights]) => {
      const pic = clubPicture(club);
      return pic ? nights.map((n) => [n, pic] as const) : [];
    }),
  ),
  ...(nells ? { "all-s-nell-that-ends-nell": { src: nells.src, credit: nells.credit } } : {}),
};
