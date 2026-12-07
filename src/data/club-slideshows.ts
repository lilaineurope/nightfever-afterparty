// "<Club> in pictures": a slideshow of free, licence-checked photos of the club, under the On film box (Lisa, 6 Dec 2026:
// "can we do a club picture slide show? with free and ip okay fotos we find online?" ... "put it underneath movie box").
// Only public domain, CC0, CC BY and CC BY-SA pictures, each slide with its own credit and a link to its source page.
// Studio 54 is the test; the daily club build-out adds the other clubs.
import areaHaringWarholTide from "@/assets/club-slides/area-haring-warhol-tide.webp";
import areaHouse from "@/assets/club-slides/area-house.webp";
import areaLion from "@/assets/club-slides/area-lion.webp";
import areaRhino from "@/assets/club-slides/area-rhino.webp";
import areaQueen from "@/assets/club-slides/area-queen.webp";
import areaBedroom from "@/assets/club-slides/area-bedroom.webp";
import areaDinnerTable from "@/assets/club-slides/area-dinner-table.webp";
import areaCaveCrowd from "@/assets/club-slides/area-cave-crowd.webp";
import areaSilverCatsuit from "@/assets/club-slides/area-silver-catsuit.webp";
import areaCheckerboard from "@/assets/club-slides/area-checkerboard.webp";
import areaHorizon from "@/assets/club-slides/area-horizon.webp";
import areaBHubertFront from "@/assets/club-slides/area-hubert-front.webp";
import areaBCorner from "@/assets/club-slides/area-corner.webp";
import areaBCornerBelow from "@/assets/club-slides/area-corner-below.webp";
import areaBCollister from "@/assets/club-slides/area-collister.webp";
import areaBArches from "@/assets/club-slides/area-arches.webp";
import areaBBulldog from "@/assets/club-slides/area-bulldog.webp";
import s54Liberty from "@/assets/club-slides/studio-54-liberty-head.webp";
import s54MoonMan from "@/assets/club-slides/studio-54-moon-man.webp";
import s54MarqueeNight from "@/assets/club-slides/studio-54-marquee-night.webp";
import s54StreetNight from "@/assets/club-slides/studio-54-street-night-2019.webp";
import s54DoorCrowd from "@/assets/club-slides/studio-54-door-crowd.webp";
import s54EntranceCrowd from "@/assets/club-slides/studio-54-entrance-crowd-2014.webp";
import s54GlassDoors from "@/assets/club-slides/studio-54-glass-doors-2010.webp";
import s54Entrance2008 from "@/assets/club-slides/studio-54-entrance-2008.webp";
import s54Facade2026 from "@/assets/club-slides/studio-54-facade-2026.webp";
import s54Room from "@/assets/club-slides/studio-54-room-mirror-ball.webp";
import s54StageWide from "@/assets/club-slides/studio-54-stage-wide.webp";
import s54Proscenium from "@/assets/club-slides/studio-54-proscenium.webp";
import s54DomeBall from "@/assets/club-slides/studio-54-dome-disco-ball.webp";
import s54Chandeliers from "@/assets/club-slides/studio-54-chandeliers.webp";
import s54Mural from "@/assets/club-slides/studio-54-ceiling-mural.webp";
import s54Balcony from "@/assets/club-slides/studio-54-balcony.webp";
import s54FromBack from "@/assets/club-slides/studio-54-room-from-back.webp";
import s54CabaretClub from "@/assets/club-slides/studio-54-cabaret-club-2014.webp";
import s54CabaretLamps from "@/assets/club-slides/studio-54-cabaret-lamps-2014.webp";
import s54CabaretBalcony from "@/assets/club-slides/studio-54-cabaret-balcony-2014.webp";

export type ClubSlide = {
  src: string;
  /** What is on the picture, for screen readers. */
  alt: string;
  /** One line under the picture. */
  caption: string;
  /** Who took it and the licence. */
  credit: string;
  /** The picture's own page (Wikimedia Commons, Gallery 98 ...). */
  href: string;
};

export const CLUB_SLIDESHOWS: Record<string, ClubSlide[]> = {
  // Area (7 Dec 2026): no free photo from inside the club exists, so the nights are cut from Gallery 98's AREA Retrospective
  // card (its own photos of past themes), then the building at 157 Hudson Street as it is now.
  area: [
    {
      src: areaHaringWarholTide,
      alt: "Keith Haring and Andy Warhol in front of a giant Tide box at Area",
      caption: "Keith Haring and Andy Warhol in front of a giant Tide box, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaHouse,
      alt: "A clapboard house front built inside Area for the Suburbia theme",
      caption: "The house front built for Suburbia, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaLion,
      alt: "Painted performers with a stuffed lion at Area",
      caption: "Painted performers with a stuffed lion, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaRhino,
      alt: "A rhinoceros hung in slings over the floor at Area",
      caption: "A rhinoceros hung in slings over the floor, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaQueen,
      alt: "A living Queen Elizabeth I on a throne at Area",
      caption: "A living Queen Elizabeth I, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaBedroom,
      alt: "A live person asleep in a bedroom set at Area",
      caption: "A live sleeper in a bedroom set, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaDinnerTable,
      alt: "A set dinner table with a waiter in a dining-room set at Area",
      caption: "A dining-room set with its waiter, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaCaveCrowd,
      alt: "The crowd in a cave-like set at Area",
      caption: "The crowd in a cave set, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaSilverCatsuit,
      alt: "A performer in a silver catsuit at Area",
      caption: "A performer in a silver catsuit, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaCheckerboard,
      alt: "A man photographed on a checkerboard set at Area",
      caption: "A shoot on a checkerboard set, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaHorizon,
      alt: "A painted horizon with a small car, one of Area's themes",
      caption: "A painted horizon built for one of the themes, Area, 1983-85",
      credit: "From the AREA Retrospective card, 30 Jan 1985 - Gallery 98",
      href: "https://gallery98.org/2018/area-retrospective-3-fold-card-1985/",
    },
    {
      src: areaBHubertFront,
      alt: "157 Hudson Street from Hubert Street",
      caption: "157 Hudson Street, the old American Express stable, from Hubert Street, 2022",
      credit: "Kidfly182, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Tribeca_Manhattan_July_2022_123.jpg",
    },
    {
      src: areaBCorner,
      alt: "The corner of Hudson and Hubert Streets",
      caption: "The corner of Hudson and Hubert, 2022",
      credit: "Kidfly182, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Tribeca_Manhattan_April_2022_189.jpg",
    },
    {
      src: areaBCornerBelow,
      alt: "157 Hudson Street with the taller Tribeca warehouses behind",
      caption: "The stable among the Tribeca warehouses, 2022",
      credit: "Kidfly182, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Tribeca_Manhattan_July_2022_131.jpg",
    },
    {
      src: areaBCollister,
      alt: "The long brick side of the building on cobbled Collister Street",
      caption: "The Collister Street side, 2022",
      credit: "Kidfly182, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Tribeca_Manhattan_July_2022_128.jpg",
    },
    {
      src: areaBArches,
      alt: "The arched windows of 157 Hudson Street from below",
      caption: "The arched windows, 2022",
      credit: "Kidfly182, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Tribeca_Manhattan_July_2022_130.jpg",
    },
    {
      src: areaBBulldog,
      alt: "The American Express bulldog medallion on the parapet of 157 Hudson Street",
      caption: "The American Express bulldog still on the parapet, 2008",
      credit: "H.L.I.T., CC BY 2.0",
      href: "https://www.flickr.com/photos/29311691@N05/3119907924/",
    },
  ],
  // The club years first (only two free pictures exist: William Armstrong's props), then the door, then the room.
  "studio-54": [
    {
      src: s54Liberty,
      alt: "A painted Statue of Liberty head with glowing red eyes, made for Studio 54",
      caption: "The Statue of Liberty head with police-light eyes, made for Studio 54, late 1970s",
      credit: "William Armstrong, public domain",
      href: "https://commons.wikimedia.org/wiki/File:Statue_of_liberty_from_studio_54.jpg",
    },
    {
      src: s54MoonMan,
      alt: "The man in the moon, a painted face with a spoon of sparkles at his nose",
      caption: "The Moon Man that swung over the dance floor, club years",
      credit: "William Armstrong, public domain",
      href: "https://commons.wikimedia.org/wiki/File:MoonMan.jpg",
    },
    {
      src: s54MarqueeNight,
      alt: "The lit marquee over the doors of 254 West 54th Street at night",
      caption: "254 West 54th Street at night, 2014",
      credit: "Alan Light, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_Entrance_1.jpg",
    },
    {
      src: s54StreetNight,
      alt: "West 54th Street at night with the Studio 54 marquee and its flags",
      caption: "The block at night, 2019",
      credit: "Eden, Janine and Jim, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_City.jpg",
    },
    {
      src: s54DoorCrowd,
      alt: "People on the sidewalk under the marquee at night",
      caption: "The crowd at the door, 2014",
      credit: "Alan Light, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_Entrance_2.jpg",
    },
    {
      src: s54EntranceCrowd,
      alt: "A crowd going in under the lit canopy",
      caption: "Going in, 2014",
      credit: "Alan Light, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_Entrance_3.jpg",
    },
    {
      src: s54GlassDoors,
      alt: "The Studio 54 logo etched into the glass front doors",
      caption: "The 54 in the glass of the front doors, 2010",
      credit: "Marian Baston, CC BY-SA 3.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio54_inside_2010.jpg",
    },
    {
      src: s54Entrance2008,
      alt: "The entrance and marquee of 254 West 54th Street by day",
      caption: "The entrance by day, 2008",
      credit: "David Goehring, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_City_Entrance.jpg",
    },
    {
      src: s54Facade2026,
      alt: "The whole front of 254 West 54th Street by day",
      caption: "254 West 54th Street, 2026",
      credit: "Oleg Yunakov, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_theater_at_254_West_54th_Street_with_The_Rocky_Horror_Show.jpg",
    },
    {
      src: s54Room,
      alt: "The room seen from the balcony: the stage, the theatre ceiling and the mirror ball",
      caption: "The room and its mirror ball, from the balcony, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_15.jpg",
    },
    {
      src: s54StageWide,
      alt: "The stage and the old opera-house auditorium, lit green",
      caption: "The old opera-house stage, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_01.jpg",
    },
    {
      src: s54Proscenium,
      alt: "The gilded proscenium and side boxes around the curtain",
      caption: "The gilded proscenium, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_05.jpg",
    },
    {
      src: s54DomeBall,
      alt: "The painted ceiling dome with a disco ball hanging from the lighting truss",
      caption: "A disco ball under the dome again, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_06.jpg",
    },
    {
      src: s54Chandeliers,
      alt: "Crystal chandeliers under the painted theatre ceiling, lit green",
      caption: "The chandeliers under the old ceiling, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_02.jpg",
    },
    {
      src: s54Mural,
      alt: "The painted ceiling over the audience and the balcony",
      caption: "The ceiling mural over the room, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_25.jpg",
    },
    {
      src: s54Balcony,
      alt: "The balcony full of people under the dome",
      caption: "The balcony, full, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_34.jpg",
    },
    {
      src: s54FromBack,
      alt: "The room seen from the back, under the balcony",
      caption: "The room from the back, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_22.jpg",
    },
    {
      src: s54CabaretClub,
      alt: "The auditorium set with little club tables and red lamps",
      caption: "The room set up as a nightclub again, for Cabaret, 2014",
      credit: "Alan Light, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_Cabaret_1.jpg",
    },
    {
      src: s54CabaretLamps,
      alt: "Club tables with red lamps in the dark",
      caption: "Table lamps on the old dance floor, 2014",
      credit: "Alan Light, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_Cabaret_3.jpg",
    },
    {
      src: s54CabaretBalcony,
      alt: "The balcony and the stage lit red and pink",
      caption: "The balcony and stage lit red, 2014",
      credit: "Alan Light, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_Cabaret_6.jpg",
    },
  ],
};
