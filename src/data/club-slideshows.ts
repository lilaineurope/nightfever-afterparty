// "<Club> in pictures": a slideshow of free, licence-checked photos of the club, under the On film box (Lisa, 6 Dec 2026:
// "can we do a club picture slide show? with free and ip okay fotos we find online?" ... "put it underneath movie box").
// Only public domain, CC0, CC BY and CC BY-SA pictures, each slide with its own credit and a link to its source page.
// Studio 54 is the test; the daily club build-out adds the other clubs.
import s54MarqueeNight from "@/assets/club-slides/studio-54-marquee-night.webp";
import s54DoorCrowd from "@/assets/club-slides/studio-54-door-crowd.webp";
import s54Room from "@/assets/club-slides/studio-54-room-mirror-ball.webp";
import s54Chandeliers from "@/assets/club-slides/studio-54-chandeliers.webp";
import s54Liberty from "@/assets/club-slides/studio-54-liberty-head.webp";
import s54GlassDoors from "@/assets/club-slides/studio-54-glass-doors-2010.webp";
import s54Entrance2008 from "@/assets/club-slides/studio-54-entrance-2008.webp";
import s54Building2008 from "@/assets/club-slides/studio-54-building-2008.webp";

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
  "studio-54": [
    {
      src: s54Liberty,
      alt: "A painted Statue of Liberty head with glowing red eyes, made for Studio 54",
      caption: "The Statue of Liberty head with police-light eyes, made for Studio 54, late 1970s",
      credit: "William Armstrong, public domain",
      href: "https://commons.wikimedia.org/wiki/File:Statue_of_liberty_from_studio_54.jpg",
    },
    {
      src: s54MarqueeNight,
      alt: "The lit marquee over the doors of 254 West 54th Street at night",
      caption: "254 West 54th Street at night, 2014",
      credit: "Alan Light, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_Entrance_1.jpg",
    },
    {
      src: s54DoorCrowd,
      alt: "People on the sidewalk under the marquee at night",
      caption: "The crowd at the door, 2014",
      credit: "Alan Light, CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_New_York_Entrance_2.jpg",
    },
    {
      src: s54Room,
      alt: "The room seen from the balcony: the stage, the theatre ceiling and the mirror ball",
      caption: "The room and its mirror ball, from the balcony, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_15.jpg",
    },
    {
      src: s54Chandeliers,
      alt: "Crystal chandeliers under the painted theatre ceiling, lit green",
      caption: "The chandeliers under the old opera-house ceiling, 2026",
      credit: "Epicgenius, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Studio_54_Jul_2026_02.jpg",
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
      src: s54Building2008,
      alt: "The building at 254 West 54th Street, looking up from the street",
      caption: "The old Gallo Opera House building, 2008",
      credit: "Americasroof, CC BY-SA 3.0",
      href: "https://commons.wikimedia.org/wiki/File:54-ny.jpg",
    },
  ],
};
