// Cards whose `link` is a Wikipedia page ABOUT something else (search pages, 18 Dec 2026). The link stays - it feeds the
// A–Z name links - but the card's schema must not call that page "sameAs": Google reads sameAs as "this page is about
// the same thing", so Peppo Vanini's page (Google clicks 10-16 Dec) told Google it was the Xenon nightclub, Howard
// Stein's too, City Poet said it was Brad Gooch, The Simpsons said it was Homer Simpson.
// Found by listing every card whose link title shares no word with its name, then checked by hand: a different name for
// the same thing (Johnny Rotten / John Lydon, Ad-Rock, Worlds End / SEX, Two Tons o' Fun / The Weather Girls, FBI) keeps it.
// Moods (looks, scenes, a room's style) never have a page of their own on Wikipedia, so they never get sameAs at all.

export const NOT_SAME_AS = new Set<string>([
  // People linked to their club, band, show, company or someone else
  "berrigan-brothers", // Catonsville Nine
  "dj-dmitry", // Deee-Lite
  "don-christensen", // the Raybeats
  "earl-crittenden", // Behind the Velvet Ropes
  "elli-dayan", // the Tunnel
  "endora", // list of Bewitched characters
  "ganga-stone", // God's Love We Deliver
  "gene-dinino", // the Roxy
  "howard-stein", // Xenon
  "john-blair", // the Roxy
  "jonathan-brett", // Susan Seidelman
  "kitty-boots", // Jackie 60
  "peppo-vanini", // Xenon
  "peter-kwaloff", // Club 57
  "robert-williams", // the Warehouse
  "sean-cassette", // Danceteria
  "sean-dickson", // the Soup Dragons
  "smutty-smith", // Levi and the Rockats
  "stanley-bard", // Hotel Chelsea
  "tish-and-snooky", // Manic Panic
  "traver-rains", // Heatherette
  "willona-woods", // Good Times
  // Books, columns and articles linked to their writer or paper
  "bring-on-the-night", // New York Post
  "city-poet", // Brad Gooch
  "desperately-seeking-something", // Susan Seidelman
  "diary-of-a-mad-queen", // OutWeek
  "duchess-of-windsor", // Diana Mosley
  "edie-an-american-biography", // Jean Stein
  "flannery", // Brad Gooch
  "golden-age-of-promiscuity", // Brad Gooch
  "holy-terror", // Bob Colacello
  "jailbait-and-other-stories", // Brad Gooch
  "my-face-for-the-world-to-see", // Liz Renay
  "project-x", // Club Kids
  "radiant", // Brad Gooch
  "rumi-s-secret", // Brad Gooch
  "scary-kisses", // Brad Gooch
  "smash-cut", // Brad Gooch
  "the-death-of-downtown", // Michael Musto
  "you-had-to-be-there", // Jodie Harsh
  // Songs and bands linked to an album, a singer or a musical
  "champagne", // Amanda Lepore
  "divine-thing", // Hotwired (album)
  "electric-chairs", // Jayne County
  "elements-of-vogue", // Johnny Dynell
  "fred-astaire-the-half-of-it-dearie-blues", // Lady, Be Good
  "movin-on-up", // Ja'Net DuBois
  "my-hair-looks-fierce", // Amanda Lepore
  "rupaul-can-i-get-an-amen", // Born Naked
  "rupaul-looking-good-feeling-gorgeous", // Red Hot (album)
  "silent-night", // A Very Special Christmas
  "starbooty", // RuPaul
  "this-mortal-coil-holocaust", // It'll End in Tears
  "voluptuous-horror-of-karen-black", // Kembra Pfahler
  "vulcan-death-grip", // Ann Magnuson
  // Nights, events and parties linked to their club, host or cause
  "1845-masquerade-law", // Anti-Rent War
  "black-party", // the Saint
  "club-57-exhibition-at-moma", // Club 57
  "interludes-after-midnight", // Channel J
  "night-of-a-thousand-stevies", // Chi Chi Valenti
  "outlaw-parties", // Club Kids
  "rave-mom", // Ann Magnuson
  "room-service", // Jodie Harsh
  "seize-control-of-the-fda", // ACT UP
  "subway-chalk-drawings", // Keith Haring
  "suzygate", // Aileen Mehle
  "theodora-she-bitch-of-byzantium", // Charles Busch
  "three-piece-rule", // history of cross-dressing
  "vocal-credit-legislation", // Martha Wash
  // Clubs, rooms and places linked to the building, the club before or after, or the school
  "boom-boom-room", // the Standard, High Line
  "chaguaramas", // the Roxy (Covent Garden)
  "experimental-theatre-wing", // Tisch School of the Arts
  "gg-s-barnum-room", // Peppermint Lounge
  "jefferson-street", // the Warehouse
  "knickerbocker-hotel", // Peppermint Lounge
  "mother", // Jackie 60
  "saint-peter-s-church", // Citigroup Center
  // Organisations and shows linked to a related one
  "edgar-cayce-foundation", // Association for Research and Enlightenment
  "grand-united-order-of-odd-fellows", // Hamilton Lodge Ball
  "house-of-pancakes", // Club Kids
  "new-york-state-liquor-authority", // alcohol laws of New York
  "polo-jeans", // Ralph Lauren Corporation
  "simpsons", // Homer Simpson
  "sketchbook", // Marc Jacobs
]);

/** Whether a card may call its Wikipedia/IMDb link "sameAs" in its schema. */
export const sameAsAllowed = (slug: string, category: string): boolean => category !== "Mood" && !NOT_SAME_AS.has(slug);
