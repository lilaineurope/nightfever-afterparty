// A real photo behind every box of a club page (Lisa, 6 Dec 2026: "baseline all club pages - run a search to find pictures
// for background picture on all boxes. do a test with studio 54"). Black and white, under a cream veil so the box stays
// readable. Real photos and the club's own pieces only, free licences, credited in CLUB_BOX_CREDITS.
import areaSaid from "@/assets/club-boxes/area-said.webp";
import areaFilm from "@/assets/club-boxes/area-film.webp";
import areaNights from "@/assets/club-boxes/area-nights.webp";
import areaList from "@/assets/club-boxes/area-list.webp";
import areaStage from "@/assets/club-boxes/area-stage.webp";
import areaSound from "@/assets/club-boxes/area-sound.webp";
import areaLibrary from "@/assets/club-boxes/area-library.webp";
import areaMap from "@/assets/club-boxes/area-map.webp";
import s54Said from "@/assets/club-boxes/studio-54-said.webp";
import s54Film from "@/assets/club-boxes/studio-54-film.webp";
import s54Nights from "@/assets/club-boxes/studio-54-nights.webp";
import s54List from "@/assets/club-boxes/studio-54-list.webp";
import s54Stage from "@/assets/club-boxes/studio-54-stage.webp";
import s54Sound from "@/assets/club-boxes/studio-54-sound.webp";
import s54Library from "@/assets/club-boxes/studio-54-library.webp";
import s54Map from "@/assets/club-boxes/studio-54-map.webp";
import llBoxSaid from "@/assets/club-boxes/limelight-said.webp";
import llBoxFilm from "@/assets/club-boxes/limelight-film.webp";
import llBoxNights from "@/assets/club-boxes/limelight-nights.webp";
import llBoxList from "@/assets/club-boxes/limelight-list.webp";
import llBoxStage from "@/assets/club-boxes/limelight-stage.webp";
import llBoxSound from "@/assets/club-boxes/limelight-sound.webp";
import llBoxLibrary from "@/assets/club-boxes/limelight-library.webp";
import llBoxMap from "@/assets/club-boxes/limelight-map.webp";
import tnBoxSaid from "@/assets/club-boxes/tunnel-said.webp";
import tnBoxFilm from "@/assets/club-boxes/tunnel-film.webp";
import tnBoxNights from "@/assets/club-boxes/tunnel-nights.webp";
import tnBoxList from "@/assets/club-boxes/tunnel-list.webp";
import tnBoxStage from "@/assets/club-boxes/tunnel-stage.webp";
import tnBoxSound from "@/assets/club-boxes/tunnel-sound.webp";
import tnBoxLibrary from "@/assets/club-boxes/tunnel-library.webp";
import tnBoxMap from "@/assets/club-boxes/tunnel-map.webp";
import pyrBoxSaid from "@/assets/club-boxes/pyramid-club-said.webp";
import pyrBoxFilm from "@/assets/club-boxes/pyramid-club-film.webp";
import pyrBoxNights from "@/assets/club-boxes/pyramid-club-nights.webp";
import pyrBoxList from "@/assets/club-boxes/pyramid-club-list.webp";
import pyrBoxStage from "@/assets/club-boxes/pyramid-club-stage.webp";
import pyrBoxSound from "@/assets/club-boxes/pyramid-club-sound.webp";
import pyrBoxLibrary from "@/assets/club-boxes/pyramid-club-library.webp";
import pyrBoxMap from "@/assets/club-boxes/pyramid-club-map.webp";
import cbBoxSaid from "@/assets/club-boxes/cbgb-said.webp";
import cbBoxFilm from "@/assets/club-boxes/cbgb-film.webp";
import cbBoxNights from "@/assets/club-boxes/cbgb-nights.webp";
import cbBoxList from "@/assets/club-boxes/cbgb-list.webp";
import cbBoxStage from "@/assets/club-boxes/cbgb-stage.webp";
import cbBoxSound from "@/assets/club-boxes/cbgb-sound.webp";
import cbBoxLibrary from "@/assets/club-boxes/cbgb-library.webp";
import cbBoxMap from "@/assets/club-boxes/cbgb-map.webp";
import xnBoxSaid from "@/assets/club-boxes/xenon-said.webp";
import xnBoxNights from "@/assets/club-boxes/xenon-nights.webp";
import mkBoxSaid from "@/assets/club-boxes/mk-said.webp";
import mkBoxNights from "@/assets/club-boxes/mk-nights.webp";

/** The boxes of a club page, in the Palladium baseline order. */
export type ClubBox = "said" | "film" | "nights" | "list" | "stage" | "sound" | "library" | "map";

export const CLUB_BOX_BGS: Record<string, Partial<Record<ClubBox, string>>> = {
  // Xenon (daily build-out 25 Dec 2026): only two free pictures of the building - its front today and the 1918 theatre room
  // that became the dance floor - so only two boxes get one.
  // MK (daily build-out 26 Dec 2026): two free pictures from inside 204 Fifth Avenue, both from 2018.
  mk: {
    said: mkBoxSaid,
    nights: mkBoxNights,
  },
  xenon: {
    said: xnBoxSaid,
    nights: xnBoxNights,
  },
  cbgb: {
    said: cbBoxSaid,
    film: cbBoxFilm,
    nights: cbBoxNights,
    list: cbBoxList,
    stage: cbBoxStage,
    sound: cbBoxSound,
    library: cbBoxLibrary,
    map: cbBoxMap,
  },
  area: {
    said: areaSaid,
    film: areaFilm,
    nights: areaNights,
    list: areaList,
    stage: areaStage,
    sound: areaSound,
    library: areaLibrary,
    map: areaMap,
  },
  "studio-54": {
    said: s54Said,
    film: s54Film,
    nights: s54Nights,
    list: s54List,
    stage: s54Stage,
    sound: s54Sound,
    library: s54Library,
    map: s54Map,
  },
  limelight: {
    said: llBoxSaid,
    film: llBoxFilm,
    nights: llBoxNights,
    list: llBoxList,
    stage: llBoxStage,
    sound: llBoxSound,
    library: llBoxLibrary,
    map: llBoxMap,
  },
  tunnel: {
    said: tnBoxSaid,
    film: tnBoxFilm,
    nights: tnBoxNights,
    list: tnBoxList,
    stage: tnBoxStage,
    sound: tnBoxSound,
    library: tnBoxLibrary,
    map: tnBoxMap,
  },
  "pyramid-club": {
    said: pyrBoxSaid,
    film: pyrBoxFilm,
    nights: pyrBoxNights,
    list: pyrBoxList,
    stage: pyrBoxStage,
    sound: pyrBoxSound,
    library: pyrBoxLibrary,
    map: pyrBoxMap,
  },
};

/** Who took each background photo, shown in small type under the boxes. */
export const CLUB_BOX_CREDITS: Record<string, string> = {
  mk:
    "Box pictures: the arched window over Madison Square Park, Ru-Shin Shieh, 2018, and the empty room behind it, Onecath, 2018 - inside 204 Fifth Avenue (both CC BY-SA 4.0, via Wikimedia Commons).",
  xenon:
    "Box pictures: the front of the old Henry Miller's Theatre, 124 West 43rd Street, Epicgenius, 2021 (CC BY-SA 4.0); the theatre's auditorium, the room that became Xenon's dance floor, Architectural Record, August 1918 (public domain) - via Wikimedia Commons.",
  cbgb:
    "Box pictures: the long room and bar and the sticker wall, thenails, c. 2005 (CC BY 2.0); the crowd at Against Me!, Matt Kleinschmidt, 2005 (CC BY 2.0); Mike Marubio of Libertyville on drums, edenpictures, 1985 (CC BY 2.0); the door at night, Chad Davis, 2005 (CC BY-SA 2.0) - via Flickr; the empty stage, Tabea Huth, 2005 (CC BY-SA 3.0); the band names on the shutter the day after closing, Romanontheprowl, 2006 (CC BY-SA 3.0); Drunk Tank on stage, BennoBlimpie, 1992 (CC BY-SA 4.0) - via Wikimedia Commons.",
  area:
    "Box pictures: 157 Hudson Street, the old American Express stable, Kidfly182, 2022 (CC BY-SA 4.0, Wikimedia Commons); the bulldog medallion, H.L.I.T., 2008 (CC BY 2.0, Flickr); the crowd and Keith Haring with Andy Warhol, from the AREA Retrospective card, 1985 - Gallery 98.",
  limelight:
    "Box pictures: inside the old church in its Limelight Marketplace days - the stained glass, the nave, the chandeliers under the rose window and the window tracery, Shinya Suzuki, 2010 (CC BY 2.0); the chandeliers under the roof, Matthew Hurst, 2011 (CC BY-SA 2.0) - via Flickr; the church and tower from Sixth Avenue, AquaLungBX, 2008 (CC BY-SA 2.0, Flickr); the 1903 Sanborn insurance map of the block (public domain, Wikimedia Commons).",
  "studio-54":
    "Box pictures: the door at night, Alan Light (CC BY 2.0); the chandeliers and the room today, Epicgenius (CC BY-SA 4.0); the 54 in the front doors, Marian Baston (CC BY-SA 3.0); the entrance, David Goehring (CC BY 2.0); the Statue of Liberty head made for Studio 54, William Armstrong (public domain); NIGHT magazine No. 1, Gallery 98; the building, Americasroof (CC BY-SA 3.0) - all via Wikimedia Commons.",
  tunnel:
    "Box pictures: the arch and painted sign of the Terminal Stores, Beyond My Ken, 2011 (CC BY-SA 4.0); its painted sign, Kidfly182, 2024 (CC BY 4.0); the old railroad tunnel through the building, Jim.henderson, 2020 (CC BY-SA 4.0); the corner on Eleventh Avenue, Ajay Suresh, 2026 (CC BY 4.0); the building in 1893, King's Handbook of New York City (public domain) - via Wikimedia Commons; inside the closed club - the main room, the dance floor and the stairs to the basement, Lian Chang, 2007 (CC BY 2.0, Flickr).",
  "pyramid-club":
    "Box pictures: the Wild Hyenas backstage with Wendy Wild, Miss April NYC, 1986 (CC BY 2.0); the doorway, the dance floor, the DJ booth and the red bar, GothEric, 2004 (CC BY-SA 2.0); the green room, kenji ross, 2008 (CC BY 2.0); the painted sign over the door, Eden, Janine and Jim, 2009 (CC BY 2.0) - via Flickr; a band on the stage, jebb, 2007 (CC BY-SA 2.0, Wikimedia Commons).",
};

/** The CSS variables a club page sets so each box shows its picture (see .club-bgs in styles.css). */
export function clubBoxStyle(slug: string): Record<string, string> | undefined {
  const bgs = CLUB_BOX_BGS[slug];
  if (!bgs) return undefined;
  return Object.fromEntries(Object.entries(bgs).map(([k, src]) => [`--bg-${k}`, `url("${src}")`]));
}
