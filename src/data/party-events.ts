// Parties and theme nights held at a club are EVENTS, not clubs (Lisa, 12 Dec 2026: "it shouldn't be labelled as club when
// it is a theme at a club ... it should be an event ... check with all other club pages"). Their A–Z rows say Event; this
// list keeps what they had as Club pages - "On the list" (the guests who went) and their own map pin - so nothing drops off.
// A party that moved between venues (Bartschland, Drama) is here too. Rooms inside a club (Michael Todd Room, The Library)
// stay Club. A new party row: category Event, and add its name here if it has a pin or a club-style page.
export const PARTY_EVENTS: readonly string[] = [
  "Disco 2000", "Jackie 60", "Squeezebox", "Junior Vasquez nights", "Bartschland",
  "Beige", "Birdcage Sunday party", "Blitz Club", "Boombox", "Bump (Club USA)", "Celebrity Club",
  "Christina and Junior Take Over the World", "Circus (London club night)", "Click + Drag", "Club Cherry", "Club Makeup",
  "Club Fuck!", "Come Together", "Does Your Mother Know (Coconut Teaser)", "Drama", "G-A-Y", "Groove Thing (The Building)",
  "Keep On Dancing", "Kindergarten (Washington, D.C. party)", "Kinky Gerlinky", "Love Machine (Union Square)", "Nag Nag Nag",
  "NASA raves (Shelter)", "Panty Girdle (Quick)", "Rock and Roll Church", "Room Service", "Savage", "Sin-a-matic",
  "Sunset Discotheque", "Super Electric Party Machine (London)", "Taboo", "Tea at Toy", "The IT Club", "The Space",
  "Trade at Turnmills", "Trippin' on the Moon", "Tunnel Sunday hip-hop night",
];

/** Where each party was held, for its event header (EVENT BASELINE, Lisa 12 Dec 2026: "Squeezebox look for all 42"): the
 *  line after "★ Event ·", and the club it ran at when that club has a page here (its back link, and its photo on the ticket
 *  when the party has no picture of its own). Disco 2000, Jackie 60 and Squeezebox keep theirs in club-profiles.ts (heldAt).
 *  Facts from the episode rows; the venue only where the show or a well-known source names it. */
export const EVENT_HELD_AT: Record<string, { text: string; slug?: string; name?: string }> = {
  "junior-vasquez-nights": { text: "Junior Vasquez's nights at the Sound Factory", slug: "sound-factory", name: "Sound Factory" },
  bartschland: { text: "Susanne Bartsch's parties, all over New York" },
  beige: { text: "Tuesdays at B Bar", slug: "bowery-bar", name: "B Bar" },
  "birdcage-sunday-party": { text: "Sundays at the Standard High Line, now at Jean's", slug: "jean-s", name: "Jean's" },
  "blitz-club": { text: "Steve Strange's night at the Blitz, Covent Garden, London" },
  boombox: { text: "Sundays at the Hoxton Bar & Kitchen, East London" },
  bump: { text: "Sundays at Club USA", slug: "club-usa", name: "Club USA" },
  "celebrity-club": { text: "Larry Tee's party in the Tunnel basement, 1987", slug: "tunnel", name: "The Tunnel" },
  "christina-and-junior-take-over-the-world": { text: "At the World, c. 1990-91", slug: "world", name: "The World" },
  "circus-london-club-night": { text: "Fridays at Too 2 Much, London", slug: "too-2-much", name: "Too 2 Much" },
  "click-drag": { text: "Saturdays at Mother", slug: "mother", name: "Mother" },
  "club-cherry": { text: "A club night in Los Angeles" },
  "club-makeup": { text: "A club night in Los Angeles" },
  "club-fuck": { text: "In the Peanuts building, Los Angeles", slug: "peanuts", name: "Peanuts" },
  "come-together": { text: "Christina Visca and John Ceglia's party, New York" },
  "does-your-mother-know": { text: "After-hours at the Coconut Teaser, Los Angeles" },
  drama: { text: "Moving venues, first at The Cross, London", slug: "cross", name: "The Cross" },
  "g-a-y": { text: "Saturdays at the Astoria, London" },
  "groove-thing": { text: "DJ Keoki's night at the Building", slug: "building", name: "The Building" },
  "keep-on-dancing": { text: "Christina Visca's Paradise Garage party, New York" },
  kindergarten: { text: "A party in Washington, D.C." },
  "kinky-gerlinky": { text: "A dress-up club night in London" },
  "love-machine": { text: "Larry Tee's night at the Underground, Union Square", slug: "underground", name: "The Underground" },
  "nag-nag-nag": { text: "Wednesdays at The Ghetto, London", slug: "ghetto", name: "The Ghetto" },
  "nasa-raves": { text: "Raves at Shelter, New York" },
  "panty-girdle": { text: "At Quick, 157 Hudson Street", slug: "quick", name: "Quick" },
  "rock-and-roll-church": { text: "At the Limelight", slug: "limelight", name: "Limelight" },
  "room-service": { text: "Jodie Harsh's party, London, from 2010" },
  savage: { text: "Tuesdays under the Hotel Chelsea" },
  "sin-a-matic": { text: "A fetish night in the Peanuts building, Los Angeles", slug: "peanuts", name: "Peanuts" },
  "sunset-discotheque": { text: "Sundays at Stage 48", slug: "stage-48", name: "Stage 48" },
  "super-electric-party-machine": { text: "Larry Tee's party, London" },
  taboo: { text: "Leigh Bowery's club at Maximus, Leicester Square, London" },
  "tea-at-toy": { text: "Sundays at the Gansevoort Hotel, Meatpacking District" },
  "it-club": { text: "At the World", slug: "world", name: "The World" },
  space: { text: "A small Chelsea venue, after the Paradise Garage closed" },
  "trade-at-turnmills": { text: "After-hours at Turnmills, London" },
  "trippin-on-the-moon": { text: "Christina Visca's party for the music of the Saint" },
  "tunnel-sunday-hip-hop-night": { text: "Sundays at the Tunnel", slug: "tunnel", name: "The Tunnel" },
};
