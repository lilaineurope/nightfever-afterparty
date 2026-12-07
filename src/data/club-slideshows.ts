// "<Club> in pictures": a slideshow of free, licence-checked photos of the club, under the On film box (Lisa, 6 Dec 2026:
// "can we do a club picture slide show? with free and ip okay fotos we find online?" ... "put it underneath movie box").
// Only public domain, CC0, CC BY and CC BY-SA pictures, each slide with its own credit and a link to its source page.
// Studio 54 was the test, Palladium second (7 Dec 2026); the daily club build-out adds the other clubs.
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
import palClash from "@/assets/club-slides/palladium-clash-simonon-1979.webp";
import palHaring from "@/assets/club-slides/palladium-haring-backdrop-1985.webp";
import palClemente from "@/assets/club-slides/palladium-clemente-fresco-1985.webp";
import pal1987 from "@/assets/club-slides/palladium-14th-street-1987.webp";
import palClementeRoom from "@/assets/club-slides/palladium-clemente-room-1985.webp";
import palClementeCeiling from "@/assets/club-slides/palladium-clemente-ceiling-1985.webp";
import palHall2008 from "@/assets/club-slides/palladium-hall-2008.webp";
import palHall2015 from "@/assets/club-slides/palladium-hall-2015.webp";
import palHall2018 from "@/assets/club-slides/palladium-hall-2018.webp";
import palDorm2022 from "@/assets/club-slides/palladium-dorm-2022.webp";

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
  // Palladium (Lisa, 7 Dec 2026: "why is there not a picture box at the palladium page"). Every free picture that exists:
  // Bernard Gotfryd's 1985 photos inside the club (Library of Congress, 31 in all, only Haring and Clemente's room), the block in 1987, the concert-hall years before it, then the
  // NYU dorm that replaced it after the 1997 demolition. No free photo of the club's rooms full of people exists.
  palladium: [
    {
      src: palHaring,
      alt: "Keith Haring kneeling on the huge backdrop he is painting for the Palladium, a bucket of paint beside him",
      caption: "Keith Haring painting the backdrop, May 1985, the month the club opened",
      credit: "Bernard Gotfryd, Library of Congress, public domain",
      href: "https://commons.wikimedia.org/wiki/File:Haringpalladium.jpg",
    },
    {
      src: palClemente,
      alt: "Francesco Clemente standing in front of the fresco he painted at the Palladium",
      caption: "Francesco Clemente with his fresco, May 1985",
      credit: "Bernard Gotfryd, Library of Congress, public domain",
      href: "https://commons.wikimedia.org/wiki/File:Francesco_Clemente,_artist_fresco_at_Palladium_night_club,_New_York_City.jpg",
    },
    {
      src: palClementeRoom,
      alt: "A room inside the Palladium with a painted yellow vaulted ceiling over an arched wall painted by Francesco Clemente",
      caption: "Inside the club: Francesco Clemente's painted room, May 1985",
      credit: "Bernard Gotfryd, Library of Congress, public domain",
      href: "https://www.loc.gov/pictures/collection/gtfy/item/2020730353/",
    },
    {
      src: palClementeCeiling,
      alt: "Looking up at the painted ceiling: yellow vault with scissors, a ribbon, birds and small red figures",
      caption: "Looking up at Clemente's ceiling, May 1985",
      credit: "Bernard Gotfryd, Library of Congress, public domain",
      href: "https://www.loc.gov/pictures/collection/gtfy/item/2020730354/",
    },
    {
      src: pal1987,
      alt: "East 14th Street in 1987 with shops, cars and a giant painted billboard, the Palladium on the block",
      caption: "The Palladium block on 14th Street near Third Avenue, 1987",
      credit: "Louise Egan, public domain",
      href: "https://commons.wikimedia.org/wiki/File:The_Palladium_at_14th_Street_and_Third_Avenue,_New_York_City_in_1987.jpg",
    },
    {
      src: palClash,
      alt: "Paul Simonon of the Clash playing bass on the Palladium stage",
      caption: "Before the club: Paul Simonon of the Clash on the Palladium stage, 20 September 1979, when it was a concert hall",
      credit: "Sands7, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Paul_Simonon_The_Clash_September_20_1979_Palladium_NYC.jpg",
    },
    {
      src: palHall2008,
      alt: "Two NYU dorms on 14th Street, Palladium Hall on the left",
      caption: "Where it stood: NYU's Palladium Hall (left), built after the club was torn down in 1997, seen in 2008",
      credit: "Eden, Janine and Jim, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Palladium_Hall_and_University_Hall.jpg",
    },
    {
      src: palHall2015,
      alt: "The NYU Palladium building from the street",
      caption: "The block today: NYU Palladium, 2015",
      credit: "Bekamancer, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Nyu_palladium.JPG",
    },
    {
      src: palHall2018,
      alt: "Palladium Hall on 14th Street between Third Avenue and Irving Place",
      caption: "Palladium Hall on 14th Street, 2018",
      credit: "Tdorante10, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:14th_St_3rd_Av_td_(2018-03-22)_21_-_NYU_Palladium_Hall.jpg",
    },
    {
      src: palDorm2022,
      alt: "The Palladium dorm seen from the street",
      caption: "The name lives on: Palladium dorm, 2022",
      credit: "Eden, Janine and Jim, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Palladium_Dorm_(52201283012).jpg",
    },
  ],
};
