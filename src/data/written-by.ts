// Books by people on the site that no guest has dropped on the show yet (Lisa, 22 Nov 2026: "we need to make proper pages
// for all linked or named publications by guests"). Each one used to be a plain, unlinked line in "<name>'s work"; now it
// is a Book card with its own Library page (/explore/<slug>): cover, author, year and publisher, the moments in the
// episodes where its writer comes up, and the writer's videos from our playlists. When a guest does drop one on the show,
// its episode row joins this card by itself (same A–Z name).
//
// Facts: first edition (publisher and year), checked against Open Library on 22 Nov 2026 (facts.json in NightFever/Libary/
// Publication pages covers (22 Nov 2026)). The ISBN is one Open Library edition, for the find and borrow boxes.
// Covers go in src/assets/library + src/data/library-covers.ts like every other Library cover (Open Library first).
// Loads nothing, so entities.ts can read it.

export type WrittenBy = {
  /** The A–Z name of the card (and of its Library cover). */
  name: string;
  /** The full title, as on the cover. */
  title: string;
  /** Who wrote it - their A–Z name, exactly. */
  by: string;
  /** Co-writer, editor, photographer... after the name: "with Jeff Copeland". */
  with?: string;
  role: "Wrote it" | "Photographs" | "Edited it";
  /** A book ABOUT someone on the site, by a writer with no page of their own (Lisa, 14 Dec 2026, Leigh Bowery: "we should
   *  also add books about leigh bowery"): the A–Z name of who it is about. Their page lists it ("About him") and the book's
   *  page shows where they come up on the show and plays their videos. */
  about?: string;
  year: number;
  publisher: string | null;
  isbn?: string;
  /** In print today, where known. */
  inPrint?: boolean;
};

export const WRITTEN_BY: WrittenBy[] = [
  // Books about Leigh Bowery (Lisa, 14 Dec 2026: "we shold also add books about leigh bowery"). Facts from the publishers'
  // and booksellers' own listings, checked 14 Dec 2026: Artbook | D.A.P. (Violette 1998), Google Books (Greer 2002), Texas
  // A&M library catalogue (Take a Bowery 2003; Hannover 2008), Kehrer Verlag, Live Art Development Agency (Urquhart's
  // Leigh-zine for the Vienna show, 2012), Abrams (Tate 2025), Smith Street Books via Rizzoli (Dress Up 2025), University of
  // Chicago Press (Vranou 2025), Thames & Hudson (Sue Tilley's book, first out 1997 with Hodder & Stoughton; the ISBN is the
  // 2025 Thames & Hudson edition, the one in print). Fergus Greer's bigger "Leigh Bowery: Complete Looks" (Thames & Hudson)
  // is announced for May 2027: add it once it is out.
  { name: "Leigh Bowery – Robert Violette", title: "Leigh Bowery", by: "Robert Violette", with: "(ed.), with Hilton Als and Boy George", role: "Edited it", about: "Leigh Bowery", year: 1998, publisher: "Violette Editions", isbn: "9781900828048", inPrint: false },
  { name: "Leigh Bowery: The Life and Times of an Icon (Sue Tilley)", title: "Leigh Bowery: The Life and Times of an Icon", by: "Sue Tilley", role: "Wrote it", about: "Leigh Bowery", year: 1997, publisher: "Hodder & Stoughton", isbn: "9780500298558", inPrint: true },
  { name: "Leigh Bowery Looks (Fergus Greer)", title: "Leigh Bowery Looks: Photographs 1988-1994", by: "Fergus Greer", role: "Photographs", about: "Leigh Bowery", year: 2002, publisher: "Violette Editions", isbn: "9781900828192" },
  { name: "Take a Bowery – MCA Sydney", title: "Take a Bowery: The Art and (Larger Than) Life of Leigh Bowery", by: "Vivienne Webb", with: "(ed.), Museum of Contemporary Art, Sydney", role: "Edited it", about: "Leigh Bowery", year: 2003, publisher: "Museum of Contemporary Art", isbn: "9781875632909" },
  { name: "Leigh Bowery: Beautified Provocation", title: "Leigh Bowery: Beautified Provocation", by: "Ute Stuffer", with: "and René Zechlin (eds), Kunstverein Hannover", role: "Edited it", about: "Leigh Bowery", year: 2008, publisher: "Kehrer Verlag", isbn: "9783868280333" },
  { name: "Leigh! – Donald Urquhart", title: "Leigh!", by: "Donald Urquhart", role: "Wrote it", about: "Leigh Bowery", year: 2012, publisher: null },
  { name: "Leigh Bowery – Tate Modern", title: "Leigh Bowery", by: "Fiontán Moran", with: "(ed.), Tate Modern", role: "Edited it", about: "Leigh Bowery", year: 2025, publisher: "Tate Publishing", isbn: "9781849769587", inPrint: true },
  { name: "Dress Up Leigh Bowery", title: "Dress Up Leigh Bowery: A Paper Doll Book", by: "Nicola Rainbird", with: "(Nicola Bowery), illustrated by Daniel Clarke", role: "Wrote it", about: "Leigh Bowery", year: 2025, publisher: "Smith Street Books", isbn: "9781923239234", inPrint: true },
  { name: "Leigh Bowery: Performative Costuming and Live Art", title: "Leigh Bowery: Performative Costuming and Live Art", by: "Sofia Vranou", role: "Wrote it", about: "Leigh Bowery", year: 2025, publisher: "Intellect", isbn: "9781835951132", inPrint: true },
  // Living people baseline, run 16 Dec 2026 (rule 6: a work their page names gets a page). First editions, Wikipedia and the
  // publishers: John Taylor's memoir (2012), Grandmaster Flash's memoir with David Ritz (2008), Romy Haag's autobiography
  // (1999) and Lil Nas X's picture book (2021).
  { name: "In the Pleasure Groove", title: "In the Pleasure Groove: Love, Death and Duran Duran", by: "John Taylor", role: "Wrote it", year: 2012, publisher: "Dutton" },
  { name: "The Adventures of Grandmaster Flash (book)", title: "The Adventures of Grandmaster Flash: My Life, My Beats", by: "Grandmaster Flash", with: "with David Ritz", role: "Wrote it", year: 2008, publisher: "Broadway Books" },
  { name: "Eine Frau und mehr", title: "Eine Frau und mehr", by: "Romy Haag", role: "Wrote it", year: 1999, publisher: "Quadriga" },
  { name: "C Is for Country", title: "C Is for Country", by: "Lil Nas X", role: "Wrote it", year: 2021, publisher: "Random House Books for Young Readers" },
  // Living people baseline, run 15 Dec 2026 (rule 6: a work their page names gets a page). First editions, Wikipedia and the
  // publishers: Kate Moss's own book of pictures of her, made with Fabien Baron and Jess Hallett (Rizzoli, 2012), Donna Karan's memoir (2015) and Philip Glass's memoir (2015).
  { name: "Kate: The Kate Moss Book", title: "Kate: The Kate Moss Book", by: "Kate Moss", with: "with Fabien Baron and Jess Hallett", role: "Edited it", year: 2012, publisher: "Rizzoli" },
  { name: "My Journey (Donna Karan)", title: "My Journey", by: "Donna Karan", role: "Wrote it", year: 2015, publisher: "Ballantine Books" },
  { name: "Words Without Music", title: "Words Without Music: A Memoir", by: "Philip Glass", role: "Wrote it", year: 2015, publisher: "Liveright" },
  // Living people baseline, run 14 Dec 2026 (rule 6: a work their page names gets a page). First editions, Wikipedia and Open
  // Library: Patti Smith's memoir of her years with Robert Mapplethorpe (National Book Award 2010), Richard Hell's
  // autobiography, Billy Idol's autobiography, Norma Kamali's memoir, Bob Colacello's book of his photographs 1976-82 and his
  // Reagan biography, Cindy Adams's Lee Strasberg biography and the book about her dog Jazzy.
  { name: "Just Kids", title: "Just Kids", by: "Patti Smith", role: "Wrote it", year: 2010, publisher: "Ecco", inPrint: true, isbn: "9780066211312" },
  { name: "I Dreamed I Was a Very Clean Tramp", title: "I Dreamed I Was a Very Clean Tramp: An Autobiography", by: "Richard Hell", role: "Wrote it", year: 2013, publisher: "Ecco" },
  { name: "Dancing with Myself (Billy Idol)", title: "Dancing with Myself", by: "Billy Idol", role: "Wrote it", year: 2014, publisher: "Touchstone" },
  { name: "I Am Invincible (Norma Kamali)", title: "I Am Invincible", by: "Norma Kamali", role: "Wrote it", year: 2021, publisher: "Abrams Image" },
  { name: "Bob Colacello's Out", title: "Bob Colacello's Out", by: "Bob Colacello", role: "Photographs", year: 2007, publisher: "Steidl" },
  { name: "Ronnie and Nancy", title: "Ronnie and Nancy: Their Path to the White House, 1911 to 1980", by: "Bob Colacello", role: "Wrote it", year: 2004, publisher: "Warner Books" },
  { name: "Lee Strasberg: The Imperfect Genius of the Actors Studio", title: "Lee Strasberg: The Imperfect Genius of the Actors Studio", by: "Cindy Adams", role: "Wrote it", year: 1980, publisher: "Doubleday" },
  { name: "The Gift of Jazzy", title: "The Gift of Jazzy", by: "Cindy Adams", role: "Wrote it", year: 2003, publisher: "St. Martin's Press" },
  // Ross Bleckner's two books (Lisa, 13 Dec 2026: "can you find more work from ross"), both Edgewise Press, facts from the
  // publisher's own pages: his writings 1972-2007 (with the 1979 Artforum essay "Transcendent Anti-Fetishism") and a collage
  // of his New York Times clippings.
  { name: "Examined Life (Ross Bleckner)", title: "Examined Life: Writings 1972-2007", by: "Ross Bleckner", with: "edited by Richard Milazzo", role: "Wrote it", year: 2009, publisher: "Edgewise Press", isbn: "9781893207165" },
  { name: "My Life in The New York Times", title: "My Life in The New York Times", by: "Ross Bleckner", role: "Wrote it", year: 2011, publisher: "Edgewise Press", isbn: "9781893207271", inPrint: false },
  // Jenny Go-Getter, the Tunnel party hostess, writes as Jennifer Banash (Lisa, 28 Nov 2026). First editions, Open Library.
  { name: "Hollywoodland (Jennifer Banash)", title: "Hollywoodland: An American Fairy Tale", by: "Jenny Go-Getter (Jennifer Banash)", role: "Wrote it", year: 2006, publisher: "Impetus Press", isbn: "9780977669301" },
  { name: "The Elite (Jennifer Banash)", title: "The Elite", by: "Jenny Go-Getter (Jennifer Banash)", role: "Wrote it", year: 2008, publisher: "Berkley JAM", isbn: "9780425221570" },
  { name: "In Too Deep (Jennifer Banash)", title: "In Too Deep", by: "Jenny Go-Getter (Jennifer Banash)", role: "Wrote it", year: 2009, publisher: "Berkley JAM", isbn: "9780425223536" },
  { name: "Simply Irresistible (Jennifer Banash)", title: "Simply Irresistible", by: "Jenny Go-Getter (Jennifer Banash)", role: "Wrote it", year: 2009, publisher: "Berkley JAM", isbn: "9780425227831" },
  { name: "White Lines – Jennifer Banash", title: "White Lines", by: "Jenny Go-Getter (Jennifer Banash)", role: "Wrote it", year: 2013, publisher: "G. P. Putnam's Sons", isbn: "9780399257889" },
  { name: "Silent Alarm (Jennifer Banash)", title: "Silent Alarm", by: "Jenny Go-Getter (Jennifer Banash)", role: "Wrote it", year: 2015, publisher: "G. P. Putnam's Sons", isbn: "9780399257896" },
  { name: "The Rise and Fall of Ava Arcana", title: "The Rise and Fall of Ava Arcana", by: "Jenny Go-Getter (Jennifer Banash)", role: "Wrote it", year: 2023, publisher: "Lake Union Publishing", isbn: "9781662505416" },
  { name: "The Essential Elizabeth Stone", title: "The Essential Elizabeth Stone", by: "Jenny Go-Getter (Jennifer Banash)", role: "Wrote it", year: 2024, publisher: "Lake Union Publishing", isbn: "9781662505430" },
  { name: "The Power Look (Egon von Furstenberg)", title: "The Power Look", by: "Egon von Furstenberg", with: "with Camille Duhé", role: "Wrote it", year: 1978, publisher: "Fawcett", isbn: "9780449901243", inPrint: false },
  { name: "Sex Tips for Girls", title: "Sex Tips for Girls", by: "Cynthia Heimel", role: "Wrote it", year: 1983, publisher: "Simon & Schuster", isbn: "9780099324904" },
  { name: "Sexual Ecology", title: "Sexual Ecology: AIDS and the Destiny of Gay Men", by: "Gabriel Rotello", role: "Wrote it", year: 1997, publisher: "Dutton", isbn: "9780452277199" },
  { name: "Face It", title: "Face It", by: "Debbie Harry", with: "with Sylvie Simmons", role: "Wrote it", year: 2019, publisher: "Dey Street Books", inPrint: true, isbn: "9780008229436" },
  { name: "A Low Life in High Heels", title: "A Low Life in High Heels: The Holly Woodlawn Story", by: "Holly Woodlawn", with: "with Jeff Copeland", role: "Wrote it", year: 1991, publisher: "St. Martin's Press", isbn: "9780060975128" },
  { name: "Angelique's Descent", title: "Angélique's Descent", by: "Lara Parker", role: "Wrote it", year: 1998, publisher: "HarperEntertainment" },
  { name: "Blitzed!", title: "Blitzed! The Autobiography of Steve Strange", by: "Steve Strange", role: "Wrote it", year: 2002, publisher: "Orion", isbn: "9780752847207" },
  { name: "Walking Through Clear Water in a Pool Painted Black", title: "Walking Through Clear Water in a Pool Painted Black", by: "Cookie Mueller", role: "Wrote it", year: 1990, publisher: "Semiotext(e)", inPrint: true, isbn: "9780936756615" },
  { name: "New York 1983 (Marcus Leatherdale)", title: "New York 1983", by: "Marcus Leatherdale", with: "with Kathy Acker", role: "Photographs", year: 1983, publisher: null },
  { name: "Natural Blonde", title: "Natural Blonde: A Memoir", by: "Liz Smith", role: "Wrote it", year: 2000, publisher: "Hyperion", isbn: "9780375416330" },
  { name: "Dancing the Gay Lib Blues", title: "Dancing the Gay Lib Blues: A Year in the Homosexual Liberation Movement", by: "Arthur Bell", role: "Wrote it", year: 1971, publisher: "Simon & Schuster", isbn: "9780671210427" },
  { name: "Kings Don't Mean a Thing", title: "Kings Don't Mean a Thing: The John Knight Murder Case", by: "Arthur Bell", role: "Wrote it", year: 1978, publisher: "William Morrow", isbn: "9780425042120" },
  { name: "Footprints (Brooke Astor)", title: "Footprints", by: "Brooke Astor", role: "Wrote it", year: 1980, publisher: "Doubleday" },
  { name: "Close to the Knives", title: "Close to the Knives: A Memoir of Disintegration", by: "David Wojnarowicz", role: "Wrote it", year: 1991, publisher: "Vintage", inPrint: true, isbn: "9780679732273" },
  { name: "D.V. (Diana Vreeland)", title: "D.V.", by: "Diana Vreeland", role: "Wrote it", year: 1984, publisher: "Knopf", inPrint: true, isbn: "9780062024404" },
  { name: "The Correct Sadist", title: "The Correct Sadist: The Memoirs of Angel Stern", by: "Terence Sellers", role: "Wrote it", year: 1983, publisher: "V.I.T.R.I.O.L. Publications (Grove Press, 1985)", isbn: "9780394620169" },
  { name: "Jailbait and Other Stories", title: "Jailbait and Other Stories", by: "Brad Gooch", role: "Wrote it", year: 1984, publisher: "SeaHorse Press", isbn: "9780933322172" },
  { name: "Scary Kisses", title: "Scary Kisses", by: "Brad Gooch", role: "Wrote it", year: 1988, publisher: "G. P. Putnam's Sons", isbn: "9780330307512" },
  { name: "City Poet", title: "City Poet: The Life and Times of Frank O'Hara", by: "Brad Gooch", role: "Wrote it", year: 1993, publisher: "Knopf", isbn: "9780394571188" },
  { name: "The Golden Age of Promiscuity", title: "The Golden Age of Promiscuity", by: "Brad Gooch", role: "Wrote it", year: 1996, publisher: "Knopf" },
  // Kim Hastreiter's visual memoir (living people baseline run 1, 6 Dec 2026): Artbook | D.A.P. listing, pub date 1 Apr 2025.
  { name: "STUFF (Kim Hastreiter)", title: "STUFF: A New York Life of Cultural Chaos", by: "Kim Hastreiter", role: "Wrote it", year: 2025, publisher: "Damiani", inPrint: true, isbn: "9788862088312" },
  { name: "Smash Cut", title: "Smash Cut: A Memoir of Howard & Art & the '70s & the '80s", by: "Brad Gooch", role: "Wrote it", year: 2015, publisher: "Harper", inPrint: true, isbn: "9780062354969" },
  { name: "Flannery", title: "Flannery: A Life of Flannery O'Connor", by: "Brad Gooch", role: "Wrote it", year: 2009, publisher: "Little, Brown and Company", inPrint: true, isbn: "9780316000666" },
  { name: "Rumi's Secret", title: "Rumi's Secret: The Life of the Sufi Poet of Love", by: "Brad Gooch", role: "Wrote it", year: 2017, publisher: "Harper", inPrint: true, isbn: "9780061999147" },
  { name: "Radiant (Brad Gooch)", title: "Radiant: The Life and Line of Keith Haring", by: "Brad Gooch", role: "Wrote it", year: 2024, publisher: "Harper", inPrint: true, isbn: "9780062698285" },
];
