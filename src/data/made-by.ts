// Who made what (Lisa, 22 Nov 2026: "run a check on all people who are publishers or authors of any media eg podcast movie
// tv film etc that their work is showing up in their pages"). Feeds the "<first>'s work" box on every person page
// (src/lib/works.ts). Books already carry their author in the stocktake (library-facts.ts), magazines their founders and
// team (publication-facts.ts), columns their writer (column-articles.ts) and diaries their keeper (diaries.ts) - this file
// adds everything else: films, TV, podcasts, music, and the books and papers those files don't cover.
//
// Keyed by the work's A–Z name, as the episode indexes spell it. Only people who have a page on the site are listed (a
// test checks every name), and only roles that are well documented (the film's credits, the record's sleeve, the book's
// title page) or that a guest says on the show - no guesses.

/** What they did, as the box shows it: "Wrote it", "Directed it", "Starred in it", "In it", "Hosted it", "Made it",
 *  "In the band", "About them" (a film or book about the person)... */
export type MadeRole = string;

export type Maker = { name: string; role: MadeRole; year?: number | undefined; kind?: "Place" | "TV" | undefined };

const m = (name: string, role: MadeRole, year?: number): Maker => ({ name, role, year });
/** A place they made (a hotel, a restaurant): shown as a Place in their work box, not as a book. */
const place = (name: string, role: MadeRole, year?: number): Maker => ({ name, role, year, kind: "Place" });
/** The same role for several people. */
const all = (role: MadeRole, year: number | undefined, ...names: string[]): Maker[] => names.map((n) => m(n, role, year));
const WOW = (role: MadeRole, year?: number) => all(role, year, "Fenton Bailey", "Randy Barbato");

export const MADE_BY: Record<string, Maker[]> = {
  // ---------- Clubs they opened, ran or made their name in (Lisa 22 Nov 2026: fill in the DJs and club makers) ----------
  "Sound Factory": [m("Junior Vasquez", "Opened it, resident DJ", 1989), m("Christina Visca", "Opened it", 1989)],
  "Paradise Garage": [m("Larry Levan", "Resident DJ", 1977)],
  // Top Google search pages (Lisa, 27 Nov 2026)
  "Xenon": [m("Peppo Vanini", "Opened it", 1978), m("Howard Stein", "Opened it", 1978)],
  // Jim Fouratt's work box (Lisa, 28 Nov 2026: "libary"): Wikipedia "Jim Fouratt" and Rudolf Piper on S01E07.
  "Danceteria": [m("Jim Fouratt", "Opened it, with Rudolf Piper", 1980)],
  "Hurrah": [m("Jim Fouratt", "Made it the first rock disco")],
  "Peppermint Lounge": [m("Jim Fouratt", "Ran the new one, with Rudolf Piper", 1980), m("Benjamin Liu (Ming Vauze)", "On stage in drag as Ming Vauze")],
  "Pravda": [m("Jim Fouratt", "Worked there, hired by Rudolf Piper", 1979)], // open one night, 8 Nov 1979 (SoHo Memory)
  "Area": [m("Eric Goode", "Opened it", 1983), m("Shawn Hausman", "Opened it", 1983), m("Stephan Lupino", "Photographed the nights")],
  "Standard Hotels": [place("Shawn Hausman", "Designed them")],
  "Celebrity Club": [m("Larry Tee", "Hosted it"), m("Lahoma van Zandt (John Witherspoon)", "Hosted it")],
  // Lahoma hostessed the Mars bingo night (Nelson Sullivan's tape "A Night at Mars in 1989", Lahoma's last bingo game).
  "Mars": [m("Lahoma van Zandt (John Witherspoon)", "Hosted the bingo", 1989)],
  // Living people baseline, rule 5 (Lisa, 5 Dec 2026: "a video says 'at the pyramid club' hence add pyramid club box"): the
  // places a person's videos show them performing at go in their work box, with the video on the ▶.
  "Pyramid Club": [m("Lahoma van Zandt (John Witherspoon)", "Sang there", 1985)],
  "Stringfellows": [m("Lahoma van Zandt (John Witherspoon)", "Sang backup there")],
  "Tunnel": [m("Lahoma van Zandt (John Witherspoon)", "On stage at Flloyd's 70s Show", 1988)],
  "Love Ball": [m("Lahoma van Zandt (John Witherspoon)", "Modelled Body Map"), m("Laurie Pike", "MC for the cameras", 1989), m("Jean Paul Gaultier", "A judge", 1989)],
  // Living people baseline, run 1 (Lisa 5 Dec 2026: "apply baseline to all people pages ... top 10 first"): the work their
  // pages already tell (the story, the timeline and the guests' quotes), as tiles in their work box.
  "Beige": [m("Erich Conrad", "Hosted it, Tuesdays at B Bar", 1994)],
  "Club USA": [m("Erich Conrad", "Did the door of the Mugler room"), m("Jean Paul Gaultier", "Designed a room", 1992)],
  "Le Bain": [m("Erich Conrad", "Hosted Zig Zag, Thursdays")],
  "Odeon": [place("Lynn Wagenknecht", "Opened it, with Keith McNally", 1980)],
  "Cafe Luxembourg": [place("Lynn Wagenknecht", "Opened it, with Keith McNally", 1983)],
  "Nell's": [m("Lynn Wagenknecht", "Opened it, with Nell Campbell and Keith McNally", 1986)],
  "Mudd Club": [m("Steve Mass", "Opened it, with Diego Cortez and Anya Phillips", 1978), m("Shawn Hausman", "Made the basement room, with Eric Goode")],
  "Disco 2000": [m("DJ Keoki", "DJ"), m("Clara the Carefree Chicken", "Go-go danced in the cage")],
  // Places a person performs at in their videos (living people baseline rule 5, run 7 Dec 2026): Keoki's Limelight tape (July
  // 1994) and the Limelight DJs' talk; Glamamore on stage at The Stud, San Francisco (2016).
  "Limelight": [m("DJ Keoki", "DJ")],
  "The Stud": [m("David Glamamore", "On stage there", 2016)],
  // Living people baseline, run 7 Dec 2026 (daily patch): the work these pages already tell, sourced from the episode rows
  // (Eric Goode S03E06, Walt S01E06, Moby S01E09, Connie S02E05, Luis S02E01, Peter Gatien S01E04 ...) and Wikipedia.
  "Bowlmor Lanes": [m("Steve Mass", "Opened a club there, with Eric Goode"), m("Eric Goode", "Opened a club there, with Steve Mass")],
  "Groove Thing (The Building)": [m("DJ Keoki", "His night")],
  "ENIT Festival": [m("DJ Keoki", "DJed on the bill", 1995)],
  "Boy Bar shows": [m("David Glamamore", "On stage, and sewed the looks in the basement")],
  "Blond Ambition World Tour": [
    m("Jean Paul Gaultier", "Designed the costumes", 1990),
    m("José Xtravaganza", "Danced on it", 1990),
    m("Luis Camacho", "Danced on it", 1990),
  ],
  "Gaultier lookalike contest at the Palladium": [m("Jean Paul Gaultier", "His lookalike contest")],
  "Gaultier show in Paris": [m("Jean Paul Gaultier", "His show")],
  "Gaultier party at Régine's": [m("Jean Paul Gaultier", "His party")],
  "Jean Paul Gaultier amfAR show (Los Angeles)": [m("Jean Paul Gaultier", "His show, for amfAR")],
  // Living people baseline, run 8 Dec 2026 (daily patch): the work these pages already tell, sourced from the episode rows
  // (Trey Speegle S04E07, William Norwich S06E08, Brian Belovitch S02E10, Susanne Bartsch S02E03) and the Warhol Museum
  // (Benjamin Liu, Warhol's studio assistant), God's Love We Deliver's own interview with Blaine Trump (volunteer from 1986),
  // Wikipedia (Mario Testino: Vogue from 1983, Diana for Vanity Fair 1997; Barbra Streisand's Bon Soir album).
  "The Factory": [m("Benjamin Liu (Ming Vauze)", "Andy Warhol's assistant", 1982)],
  "God's Love We Deliver": [place("Blaine Trump", "Delivered meals, then raised money for it", 1986)],
  "Lacroix benefit for Memorial Sloan Kettering": [m("Blaine Trump", "Organised it")],
  "Bon Soir": [m("Barbra Streisand", "Sang there", 1960)],
  "Vogue magazine": [m("Mario Testino", "Photographer", 1983)],
  "Vanity Fair": [m("Mario Testino", "Photographed Princess Diana for it", 1997)],
  // Rule 5 (a place in a video where the person performs): Rosie speaks first at Michael Musto's roast (Boy Culture's tape, 2017).
  "Michael Musto roast": [m("Rosie O'Donnell", "First speaker", 2017)],
  "The World, Captured by Stephan Lupino": [m("Stephan Lupino", "Photographed it", 1988)],
  "Taboo": [m("Leigh Bowery", "Ran it", 1985)],
  "The Cars – 'Hello Again' video": [m("John Sex", "In it", 1984)],

  // ---------- Pieces, columns and papers not in publication-facts.ts ----------
  "'On the Death of Whitney Houston: Why I Won't Shut Up About My Drug Addiction' (xoJane)": [m("Cat Marnell", "Wrote it", 2012)],
  "'The Death of Downtown' (Michael Musto)": [m("Michael Musto", "Wrote it")],
  "'The Night of the Iguana' (Stephen Saban)": [m("Stephen Saban", "Wrote it", 1981)],
  "A Touch of Crass": [m("William Norwich", "Wrote it")],
  "The Social Circus (Sunday column)": [m("William Norwich", "Wrote it")],
  "Uptown, Downtown (Daily News column)": [m("William Norwich", "Wrote it"), m("Dinah Prince", "Wrote it")],
  "Architectural Digest": [m("William Norwich", "Editor")],
  "Elle Decor": [m("William Norwich", "Editor")],
  "House & Garden": [m("William Norwich", "Editor")],
  "Nations (Chi Chi Valenti, Details)": [m("Chi Chi Valenti", "Wrote it", 1988)],
  "Venus Envy (Donald Suggs, Village Voice)": [m("Donald Suggs", "Wrote it")],
  "New York magazine – 'Club Kids'": [m("Amy Virshup", "Wrote it")],
  "Out magazine – 'The Glass Closet'": [m("Michael Musto", "Wrote it", 2007)],
  "Columbia Spectator": [m("Michael Musto", "Theatre critic")],
  "Graffiti magazine (Canada)": [m("Fenton Bailey", "Wrote 'Super Drag'", 1986)],
  // The hosts' company and the channel that first aired Drag Race go in their work box, not in "Works & more" (Lisa, 12 Dec
  // 2026, Randy: "works & more merge with randy's work").
  "World of Wonder (WOW)": [{ ...m("Fenton Bailey", "Co-founded it", 1991), kind: "TV" }, { ...m("Randy Barbato", "Co-founded it", 1991), kind: "TV" },
    // James: not a founder or officer (CA corp 1746254 + UK 02808234 list only Fenton and Randy) - he hosts and writes for it (Lisa, 13 Dec 2026).
    { ...m("James St. James", "Hosts and writes for it"), kind: "TV" }],
  "Logo TV": [{ ...m("Fenton Bailey", "Made RuPaul's Drag Race for it", 2009), kind: "TV" }, { ...m("Randy Barbato", "Made RuPaul's Drag Race for it", 2009), kind: "TV" }],
  "The Seattle Times": [m("Really Denise", "Wrote the Sunday magazine cover story")],
  "xoJane": [m("Jane Pratt", "Founded it", 2011), m("Cat Marnell", "Beauty and party columnist")],
  "Vice": [m("Cat Marnell", "Columnist")],
  "Lucky magazine": [m("Kim France", "Founding editor", 2000), m("Cat Marnell", "Beauty assistant")],
  "Nylon": [m("Cat Marnell", "Started in beauty there")],
  "Teen Vogue": [m("Cat Marnell", "Beauty department")],
  "Sister!": [m("Linda Simpson", "Made it")],
  "TV Guide": [m("Anthea Disney", "Editor-in-chief")],
  "St. Louis Post-Dispatch": [m("Jerry Berger", "Columnist")],
  "New York Herald Tribune": [m("Eugenia Sheppard", "Fashion columnist")],

  // ---------- Books not in the stocktake ----------
  "How to Murder Your Life": [m("Cat Marnell", "Wrote it", 2017)],
  "Self-Tanner for the Soul": [m("Cat Marnell", "Wrote it")],
  "Marilyn: A Biography": [m("Marilyn Monroe", "About them")],
  "The Rainbow Comes and Goes": [m("Lady Diana Cooper", "Wrote it", 1958)],
  "Edie: An American Biography": [m("Edie Sedgwick", "About them")],
  "Little Gloria... Happy at Last": [m("Gloria Vanderbilt", "About them")],
  // Books to be written (still-to-make.ts): theirs, not out yet.
  "After Hours: The Rise and Fall of the Mega Discotheque (Rudolf Piper)": [m("Rudolf Piper", "Wrote it")],
  "Queen of the Mudd (Tina L'Hotsky)": [m("Tina L'Hotsky", "Writing it")],
  "Nick Egan's Duck Rock book (Rizzoli)": [m("Nick Egan", "Making it")],
  "Meet Me at the Mailbox (Denise Stoughton)": [m("Really Denise", "Writing it")],
  "Super Freak (unpublished)": [m("James St. James", "Wrote it")],
  "Connie's biography (by David Glamamore)": [m("David Glamamore", "Writing it"), m("Connie Fleming", "About them")],
  "Raja's book (in the works)": [m("Raja", "Writing it")],

  // S04E11 Elyssa Maxx Goodman: her own book and the histories she and James name on the show
  "Glitter and Concrete": [m("Elyssa Maxx Goodman", "Wrote it", 2023)],
  "Just One of the Boys": [m("Gillian M. Rodger", "Wrote it", 2018)],
  "The Changing Room": [m("Laurence Senelick", "Wrote it", 2000)],
  "Camp: The Story of the Attitude That Conquered the World": [m("Paul Baker", "Wrote it", 2023)],
  "The Big Sea": [m("Langston Hughes", "Wrote it", 1940)],

  // S05E02 Jodie Harsh: her memoir, talked about on the show
  "You Had to Be There (Jodie Harsh)": [m("Jodie Harsh", "Wrote it", 2025)],
  // ---------- Films ----------
  "The Misandrists": [m("Bruce LaBruce", "Directed it", 2017), m("Desi Santiago", "Production designer", 2017)],
  "Casino Diabolique": [m("Desi Santiago", "Made it")],
  "Black Lords (Miami)": [m("Desi Santiago", "Made it")],
  "Minty": [m("Leigh Bowery", "In the band", 1993), m("Matthew Glamorre", "In the band", 1993)],
  "8½": [m("Federico Fellini", "Directed it", 1963)],
  "La Dolce Vita": [m("Federico Fellini", "Directed it", 1960), m("Anita Ekberg", "Starred in it"), m("Nico", "In it")],
  "Juliet of the Spirits": [m("Federico Fellini", "Directed it", 1965), m("Giulietta Masina", "Starred in it")],
  "Ginger and Fred": [m("Federico Fellini", "Directed it", 1986), m("Giulietta Masina", "Starred in it")],
  "All About Eve (1950)": [m("Bette Davis", "Starred in it", 1950)],
  "American Fabulous": [m("Reno Dakota", "Directed it", 1992), m("Jeffrey Strouth", "Starred in it")],
  "Bad (Andy Warhol's)": [m("Andy Warhol", "Produced it", 1977), m("Susan Blond", "In it")],
  "Barbie (Tina L'Hotsky film)": [m("Tina L'Hotsky", "Made it")],
  "Batman (1989 film)": [m("Jack Nicholson", "Starred in it", 1989)],
  "Big Top Pee-wee": [m("Paul Reubens", "Starred in it", 1988), m("Joey Arias", "In it")],
  "Cabaret (1972)": [m("Liza Minnelli", "Starred in it", 1972)],
  "Calvin Klein documentary": [m("Nora Burns", "In it"), m("Calvin Klein", "About them")],
  "Carrie": [m("Sissy Spacek", "Starred in it", 1976)],
  "Ciao! Manhattan": [m("Edie Sedgwick", "Starred in it", 1972)],
  "Cookie": [m("Susan Seidelman", "Directed it", 1989)],
  "Creative Vandal": [m("Nick Egan", "About them")],
  "Cruising": [m("Al Pacino", "Starred in it", 1980)],
  "Dead Calm": [m("Nicole Kidman", "Starred in it", 1989), m("Billy Zane", "Starred in it", 1989)],
  "Desperately Seeking Susan": [
    m("Susan Seidelman", "Directed it", 1985), m("Madonna", "Starred in it", 1985), m("Rosanna Arquette", "Starred in it", 1985),
    m("Ann Magnuson", "In it", 1985), m("Richard Hell", "In it", 1985), m("John Lurie", "In it", 1985), m("Laurie Metcalf", "In it", 1985),
  ],
  "Dog Day Afternoon": [m("Sidney Lumet", "Directed it", 1975), m("Al Pacino", "Starred in it", 1975), m("Liz Eden", "About them")],
  "Downtown 81": [m("Jean-Michel Basquiat", "Starred in it", 2000), m("Debbie Harry", "In it", 2000), m("Fab 5 Freddy", "In it", 2000), m("John Lurie", "In it", 2000), m("Haoui Montaug", "In it", 2000)],
  "Driving Miss Daisy (1989)": [m("Morgan Freeman", "Starred in it", 1989)],
  "Elvira, Mistress of the Dark": [m("Cassandra Peterson", "Starred in it", 1988), m("Joey Arias", "In it", 1988)],
  "Explant": [m("Michelle Visage", "Made it")],
  "Flawless (1999 film)": [m("Kevin Aviance", "In it", 1999), m("Robert De Niro", "Starred in it", 1999)],
  "Forrest Gump": [m("Tom Hanks", "Starred in it", 1994)],
  "Glitter": [m("Mariah Carey", "Starred in it", 2001)],
  "Gone with the Wind": [m("Vivien Leigh", "Starred in it", 1939)],
  "Goodfellas": [m("Martin Scorsese", "Directed it", 1990), m("Robert De Niro", "Starred in it", 1990)],
  "Grease 2": [m("Michelle Pfeiffer", "Starred in it", 1982)],
  "Great Expectations (1998)": [m("Nell Campbell", "In it", 1998), m("Anne Bancroft", "In it", 1998), m("Gwyneth Paltrow", "Starred in it", 1998), m("Francesco Clemente", "Made the paintings", 1998)],
  "Happy Clothes: A Film About Patricia Field": [m("Patricia Field", "About them")],
  "Heaven's Gate": [m("Fenton Bailey", "An extra in it", 1980)],
  "I'm Gonna Make You Love Me": [m("Brian Belovitch", "About them")],
  "Joey Arias documentary": [m("Joey Arias", "About them")],
  "Jonathan Demme's Philadelphia": [m("Antonio Banderas", "In it", 1993)],
  "Jubilee": [m("Derek Jarman", "Directed it", 1978), m("Jordan (Pamela Rooke)", "Starred in it", 1978), m("Nell Campbell", "In it", 1978), m("Adam Ant", "In it", 1978)],
  "Kids (1995 film)": [m("Chloë Sevigny", "Starred in it", 1995), m("Leo Fitzpatrick", "Starred in it", 1995)],
  "Kindergarten Cop": [m("Arnold Schwarzenegger", "Starred in it", 1990)],
  "Klute": [m("Alan J. Pakula", "Directed it", 1971), m("Jane Fonda", "Starred in it", 1971)],
  "Limelight documentary": [m("Jen Gatien", "Made it", 2011), m("Peter Gatien", "About them")],
  "Mad Max Beyond Thunderdome": [m("Tina Turner", "Starred in it", 1985)],
  "Made for TV": [m("Tom Rubnitz", "Made it", 1984), m("Ann Magnuson", "Starred in it", 1984)],
  "Making Mr. Right": [m("Susan Seidelman", "Directed it", 1987), m("Ann Magnuson", "Starred in it", 1987), m("John Malkovich", "Starred in it", 1987), m("Laurie Metcalf", "In it", 1987)],
  "Mapplethorpe: Look at the Pictures": [...WOW("Made it", 2016), m("Robert Mapplethorpe", "About them")],
  "Marie Antoinette": [m("Sofia Coppola", "Directed it", 2006), m("Milena Canonero", "Costumes", 2006)],
  "Mean Streets": [m("Martin Scorsese", "Directed it", 1973), m("Robert De Niro", "Starred in it", 1973)],
  "Mermaids": [m("Cher", "Starred in it", 1990)],
  "Miami Rhapsody": [m("Patricia Field", "Costumes", 1995), m("Sarah Jessica Parker", "Starred in it", 1995)],
  "Midnight Cowboy": [m("Pat Ast", "In it", 1969), m("Viva", "In it", 1969), m("Ingrid Superstar", "An extra in the Factory party scene", 1969)],
  "Midnight Express": [m("Alan Parker", "Directed it", 1978)],
  "Missing": [m("Costa-Gavras", "Directed it", 1982), m("Jack Lemmon", "Starred in it", 1982), m("Sissy Spacek", "Starred in it", 1982)],
  "Moby Doc": [m("Moby", "Made it", 2021)],
  "Mondo New York": [m("John Sex", "Sang 'Hustle with My Muscle' in it", 1988), m("Joey Arias", "In it", 1988), m("Wendy Wild", "In it", 1988), m("Karen Finley", "In it", 1988), m("Lydia Lunch", "In it", 1988), m("Dean Johnson", "Sang 'F*ck You' in it", 1988)],
  "Niagara": [m("Marilyn Monroe", "Starred in it", 1953)],
  "Once Upon a Time in America": [m("Sergio Leone", "Directed it", 1984), m("Robert De Niro", "Starred in it", 1984)],
  "Orlando (1992 film)": [m("Tilda Swinton", "Starred in it", 1992), m("Quentin Crisp", "In it", 1992)],
  "Orphans of the Storm": [m("D. W. Griffith", "Directed it", 1921)],
  "Panic Room": [m("Jodie Foster", "Starred in it", 2002)],
  "Paris Is Burning": [
    m("Jennie Livingston", "Directed it", 1990),
    ...all("In it", 1990, "Pepper LaBeija", "Dorian Corey", "Angie Xtravaganza", "Venus Xtravaganza", "Willi Ninja", "Octavia St. Laurent", "Paris Dupree", "Avis Pendavis"),
  ],
  "Party Monster (2003)": [
    ...WOW("Directed it", 2003), m("James St. James", "Wrote the book it's based on", 2003),
    ...all("Starred in it", 2003, "Macaulay Culkin", "Seth Green", "Chloë Sevigny"), m("Marilyn Manson", "In it", 2003), m("Michael Alig", "About them"),
    m("Kenneth Hash aka Lil' Kenny", "Made costumes for it", 2003), // S06E10: 72 pieces from the 99-cent store, he says
  ],
  "Party Monster": [...WOW("Directed it", 2003), m("James St. James", "Wrote the book it's based on", 2003), m("Michael Alig", "About them")],
  "Party Monster: The Shockumentary": [...WOW("Made it", 1998), m("Thairin Smothers", "Worked on it", 1998), m("Michael Alig", "About them")],
  "Pickle Surprise": [m("Tom Rubnitz", "Made it", 1989)],
  "Strawberry Shortcut": [m("Tom Rubnitz", "Made it", 1989)],
  "Picnic (1955)": [m("William Holden", "Starred in it", 1955), m("Kim Novak", "Starred in it", 1955)],
  "Pink Floyd – The Wall": [m("Alan Parker", "Directed it", 1982), m("Nell Campbell", "In it", 1982)],
  "Places in the Heart": [m("John Malkovich", "In it", 1984)],
  "Ran": [m("Akira Kurosawa", "Directed it", 1985)],
  "Rent-a-Cop (1987)": [m("Liza Minnelli", "Starred in it", 1987)],
  "Road House": [m("Patrick Swayze", "Starred in it", 1989), m("Sam Elliott", "Starred in it", 1989)],
  "Rocky": [m("Burgess Meredith", "In it", 1976)],
  "Saturday Night Fever": [m("John Travolta", "Starred in it", 1977), m("Eric Goode", "Location scout", 1977)],
  "Savage Grace": [m("Julianne Moore", "Starred in it", 2007)],
  "Scorpio Rising": [m("Kenneth Anger", "Made it", 1963)],
  "Sex and the City: The Movie": [m("Sarah Jessica Parker", "Starred in it", 2008), m("Kim Cattrall", "Starred in it", 2008), m("Patricia Field", "Costumes", 2008)],
  "Shampoo": [m("Warren Beatty", "Starred in it", 1975)],
  "Shampoo Horns (1998)": [m("James St. James", "Starred in it", 1998), m("Michael Alig", "In it", 1998)],
  "She-Devil": [m("Susan Seidelman", "Directed it", 1989), m("Meryl Streep", "Starred in it", 1989), m("Roseanne Barr", "Starred in it", 1989)],
  "Shoot the Moon": [m("Alan Parker", "Directed it", 1982), m("Diane Keaton", "Starred in it", 1982)],
  "Smithereens": [m("Susan Seidelman", "Directed it", 1982), m("Richard Hell", "In it", 1982)],
  "Sophie's Choice (1982)": [m("Meryl Streep", "Starred in it", 1982)],
  "Star Wars": [m("Carrie Fisher", "Starred in it", 1977)],
  "Strange Journey: The Story of Rocky Horror": [m("Linus O'Brien", "Directed it"), ...WOW("Produced it"), m("Richard O'Brien", "About them")],
  "Strike a Pose": [...all("In it", 2016, "Luis Camacho", "José Xtravaganza", "Salim \"Slam\" Gauwloos", "Carlton Wilborn", "Kevin Stea")],
  "Sunset Boulevard (1950)": [m("William Holden", "Starred in it", 1950)],
  "Susanne Bartsch: On Top": [m("Susanne Bartsch", "About them", 2017)],
  "Sweet Charity": [m("Shirley MacLaine", "Starred in it", 1969)],
  "Thank God It's Friday": [m("Paul Jabara", "In it, and wrote songs for it", 1978), m("Donna Summer", "In it", 1978)],
  "The Baby (1973 film)": [m("Ruth Roman", "Starred in it", 1973), m("Anjanette Comer", "Starred in it", 1973)],
  "The Basketball Diaries": [m("Leonardo DiCaprio", "Starred in it", 1995), m("Mark Wahlberg", "In it", 1995)],
  "The Best Little Whorehouse in Texas": [m("Dolly Parton", "Starred in it", 1982)],
  "The Birdcage": [m("Luis Camacho", "In it", 1996)],
  "The Bodyguard": [m("Whitney Houston", "Starred in it", 1992)],
  "The Brutalist": [m("Adrien Brody", "Starred in it", 2024)],
  "The Children's Hour": [m("Audrey Hepburn", "Starred in it", 1961), m("Shirley MacLaine", "Starred in it", 1961)],
  "The Color Purple": [m("Oprah Winfrey", "In it", 1985)],
  "The Dark Crystal": [m("Jim Henson", "Directed it", 1982), m("Frank Oz", "Directed it", 1982)],
  "The Devil Wears Prada": [m("David Frankel", "Directed it", 2006), m("Meryl Streep", "Starred in it", 2006), m("Patricia Field", "Costumes", 2006)],
  "The Eyes of Tammy Faye – 2021 film": [...WOW("Made the documentary it's based on", 2021), m("Tammy Faye Bakker", "About them")],
  "The Girl Can't Help It": [m("Jayne Mansfield", "Starred in it", 1956)],
  "The Goonies": [m("Martha Plimpton", "In it", 1985)],
  "The Heartbreak Kid": [m("Elaine May", "Directed it", 1972)],
  "The Hunger": [m("Tony Scott", "Directed it", 1983), m("Catherine Deneuve", "Starred in it", 1983), m("David Bowie", "Starred in it", 1983), m("Ann Magnuson", "In it", 1983)],
  "The Killing Fields": [m("Nell Campbell", "In it", 1984)],
  "The Mirror Crack'd (1980)": [m("Elizabeth Taylor", "Starred in it", 1980), m("Kim Novak", "Starred in it", 1980)],
  "The Naked Civil Servant": [m("Quentin Crisp", "About them", 1975)],
  "The Nomi Song": [m("Andrew Horn", "Directed it", 2004), m("Klaus Nomi", "About them"), m("Ann Magnuson", "In it", 2004), m("Joey Arias", "In it", 2004)],
  "The Out of Towners": [m("Jack Lemmon", "Starred in it", 1970)],
  "The Pianist": [m("Adrien Brody", "Starred in it", 2002)],
  "The Queen (1968 film)": [m("Flawless Sabrina", "Ran the pageant in it", 1968), m("International Chrysis", "In it", 1968), m("Pepper LaBeija", "In it", 1968)],
  "The Rocky Horror Picture Show": [
    m("Richard O'Brien", "Wrote it", 1975), m("Jim Sharman", "Directed it", 1975), m("Nell Campbell", "Starred in it", 1975),
    m("Tim Curry", "Starred in it", 1975), m("Sue Blane", "Costumes", 1975),
  ],
  "The Silence of the Lambs": [m("Anthony Hopkins", "Starred in it", 1991), m("Jodie Foster", "Starred in it", 1991)],
  "The Sterile Cuckoo": [m("Liza Minnelli", "Starred in it", 1969), m("Dustin Pittman", "Production assistant", 1969)],
  "The Wiz (1978)": [m("Sidney Lumet", "Directed it", 1978), m("Diana Ross", "Starred in it", 1978), m("Michael Jackson", "Starred in it", 1978)],
  "The Wizard of Oz": [m("Judy Garland", "Starred in it", 1939)],
  "Titanic": [m("Leonardo DiCaprio", "Starred in it", 1997)],
  "To Wong Foo, Thanks for Everything! Julie Newmar": [...all("In it", 1995, "Joey Arias", "RuPaul", "Lady Bunny", "Coco Peru")],
  "Trash": [m("Paul Morrissey", "Directed it", 1970), m("Andy Warhol", "Produced it", 1970), m("Holly Woodlawn", "Starred in it", 1970), m("Joe Dallesandro", "Starred in it", 1970)],
  "Truth or Dare": [m("Madonna", "Starred in it", 1991), ...all("In it", 1991, "Luis Camacho", "José Xtravaganza", "Salim \"Slam\" Gauwloos", "Carlton Wilborn", "Kevin Stea")],
  "Valley of the Dolls (film)": [m("Barbara Parkins", "Starred in it", 1967), m("Sharon Tate", "Starred in it", 1967)],
  "Vertigo (1958)": [m("Kim Novak", "Starred in it", 1958)],
  "Vortex": [m("Beth B & Scott B", "Directed it", 1982), m("Lydia Lunch", "Starred in it", 1982), m("James Russo", "Starred in it", 1982)],
  "Washington Crosses the Delaware (Pittman film)": [m("Dustin Pittman", "Made it"), m("Taylor Mead", "In it")],
  "What's Love Got to Do with It": [m("Tina Turner", "About them", 1993)],
  "Wigstock: The Movie": [m("Barry Shils", "Directed it", 1995), ...all("In it", 1995, "Lady Bunny", "RuPaul", "Lypsinka", "Joey Arias", "Leigh Bowery")],
  "Women in Revolt": [m("Paul Morrissey", "Directed it", 1971), m("Andy Warhol", "Produced it", 1971), ...all("Starred in it", 1971, "Holly Woodlawn", "Candy Darling", "Jackie Curtis")],
  "Zelig": [m("Woody Allen", "Directed it", 1983)],

  // ---------- TV and videos ----------
  "All My Children": [m("Susan Lucci", "Starred in it")],
  "An American Family": [m("Lance Loud", "In it", 1973), m("Pat Loud", "In it", 1973)],
  "Andy Warhol's Fifteen Minutes": [m("Andy Warhol", "Made it", 1985), m("Vincent Fremont", "Produced it", 1985), m("Dianne Brill", "In it", 1985)],
  "Andy Warhol's TV": [m("Andy Warhol", "Made it"), m("Vincent Fremont", "Produced it"), m("Eric Goode", "In it")],
  "Anything But Love": [m("Ann Magnuson", "Starred in it", 1989), m("Jamie Lee Curtis", "Starred in it", 1989), m("Richard Lewis", "Starred in it", 1989), m("Richard Frank", "In it", 1989)],
  "Batman TV series": [m("Yvonne Craig", "In it", 1967)],
  "Behind the Velvet Ropes": [m("Lauren Ezersky", "Hosted it")],
  "Beverly Hills, 90210": [m("Darren Star", "Created it", 1990)],
  "Melrose Place": [m("Darren Star", "Created it", 1992)],
  "Candied Camera": [m("Nora Burns", "Made it")],
  "Charlie's Angels": [m("Farrah Fawcett", "Starred in it", 1976)],
  "Dark Shadows": [m("Lara Parker", "Played Angelique", 1967)],
  "Donny & Marie": [m("Marie Osmond", "Hosted it", 1976)],
  "Dynasty": [m("Joan Collins", "Starred in it", 1981), m("Linda Evans", "Starred in it", 1981)],
  "Emily in Paris": [m("Darren Star", "Created it", 2020), m("Patricia Field", "Costumes", 2020)],
  "Evening Magazine (KING 5)": [m("Really Denise", "On it")],
  "Fashion File": [m("Tim Blanks", "Hosted it")],
  "Frasier": [m("Lisa Edelstein", "In it")],
  "Just Shoot Me!": [m("Lisa Edelstein", "In it")],
  "Seinfeld": [m("Lisa Edelstein", "In it")],
  "Wings": [m("Lisa Edelstein", "In it")],
  "The Kominsky Method": [m("Lisa Edelstein", "Starred in it", 2018)],
  "Lisa's World (MTV)": [m("Lisa Edelstein", "Made it")],
  "Gay USA": [m("Ann Northrop", "Hosts it")],
  "Geraldo": [m("Geraldo Rivera", "Hosted it")],
  "Gilligan's Island": [m("Natalie Schafer", "Starred in it", 1964)],
  "Larry King Live": [m("Larry King", "Hosted it")],
  "Late Night with David Letterman": [m("David Letterman", "Hosted it", 1982), m("Dianne Brill", "On it")],
  "Law & Order": [m("Chris Noth", "Starred in it", 1990)],
  "Lifestyles of the Rich and Famous": [m("Robin Leach", "Hosted it", 1984), m("Al Masini", "Created it", 1984)],
  "Star Search": [m("Al Masini", "Created it", 1983)],
  "Little House on the Prairie": [m("Melissa Gilbert", "Starred in it", 1974)],
  "Love (TV series)": [m("Lesley Arfin", "Created it", 2016)],
  "Madonna – 'Secret' music video": [m("Madonna", "Made it", 1994), m("Kevin Aviance", "In it", 1994)],
  "Man Parrish Stories": [m("Man Parrish", "Made it")],
  "Manhattan Cable": [...WOW("Made it", 1991), m("Laurie Pike", "Hosted it", 1991)],
  "NCIS": [m("Pauley Perrette", "Starred in it", 2003)],
  "Peeew!": [m("Ernie Glam", "Made it"), m("Michael Alig", "Made it")],
  "Pose": [m("Michaela Jaé (MJ) Rodriguez", "Starred in it", 2018), m("Dominique Jackson", "Starred in it", 2018), m("Angelica Ross", "Starred in it", 2018)],
  "Puppetry of the Penis": [...WOW("Made it")],
  "Real Sex": [...WOW("Made an episode"), m("Susanne Bartsch", "In it"), m("RuPaul", "In it")],
  "Queen of the Universe": [m("Michelle Visage", "Judge", 2021)],
  "Roseanne": [m("Roseanne Barr", "Starred in it", 1988), m("Laurie Metcalf", "Starred in it", 1988)],
  "RuPaul's Drag Race": [
    m("RuPaul", "Created and hosts it", 2009), ...WOW("Producers", 2009), m("Michelle Visage", "Judge"), m("Mathu Andersen", "Creative producer"),
    m("Zaldy", "Costumes for RuPaul"), m("Raja", "Won season 3", 2011), m("Sharon Needles", "Won season 4", 2012),
  ],
  // S06E04 Raja (Raja's Wikipedia page, checked 27 Nov 2026, and the episode)
  "Fashion Photo RuView": [m("Raja", "Hosts it", 2014)],
  "America's Next Top Model": [m("Tyra Banks", "Created and hosts it", 2003), m("Mathu Andersen", "Make-up"), m("Raja", "Make-up artist", 2005)],
  "The Simpsons": [m("Raja", "In the episode 'Werking Mom'", 2018)],
  "RuPaul's Drag Race All Stars": [m("RuPaul", "Hosts it", 2012), ...WOW("Producers", 2012), m("Michelle Visage", "Judge"), m("Alaska Thunderfuck", "Won All Stars 2", 2016), m("Raja", "On All Stars 7", 2022)],
  "RuPaul's Drag Race UK": [m("RuPaul", "Hosts it", 2019), ...WOW("Producers", 2019), m("Michelle Visage", "Judge"), m("Bimini Bon Boulash", "On season 2", 2021), m("Tayce", "On season 2", 2021)],
  "RuPaul's Drag Race Down Under": [m("RuPaul", "Hosts it", 2021), ...WOW("Producers", 2021), m("Michelle Visage", "Judge")],
  "Sex and the City": [
    m("Darren Star", "Created it", 1998), m("Candace Bushnell", "Wrote the column it's based on", 1998), m("Sarah Jessica Parker", "Starred in it", 1998),
    m("Kim Cattrall", "Starred in it", 1998), m("Chris Noth", "In it", 1998), m("Patricia Field", "Costumes", 1998),
  ],
  "The American Music Show": [m("RuPaul", "In it")],
  "The Avengers (TV series)": [m("John Bates", "Costumes", 1965), m("Diana Rigg", "Starred in it", 1965)],
  "The Beverly Hillbillies": [m("Donna Douglas", "Starred in it", 1962)],
  "The Brill of It All": [m("Dianne Brill", "Made it")],
  "The Ed Sullivan Show": [m("Ed Sullivan", "Hosted it")],
  "The Eyes of Tammy Faye (implied)": [...WOW("Made it", 2000), m("Tammy Faye Bakker", "About them")],
  "The Goop Lab": [m("Gwyneth Paltrow", "Hosted it", 2020), m("Jean Godfrey-June", "In it", 2020)],
  "The Grind (MTV)": [m("Michelle Visage", "Danced on it")],
  "The Joan Rivers Show": [m("Joan Rivers", "Hosted it"), m("Richie Rich", "On it")],
  "The Muppet Show": [m("Jim Henson", "Made it", 1976), m("Frank Oz", "In it", 1976)],
  "The Nikki Haskell Show": [m("Nikki Haskell", "Hosted it"), m("Cornelia Guest", "Interned on it")],
  "The Oprah Winfrey Show": [m("Oprah Winfrey", "Hosted it")],
  "The Partridge Family": [m("Shirley Jones", "Starred in it", 1970)],
  "The Phil Donahue Show": [m("Phil Donahue", "Hosted it"), m("Richie Rich", "On it")],
  "The Real Housewives of New York City": [m("Sonja Morgan", "In it"), m("Jessel Taank", "In it")],
  "The RuPaul Show": [m("RuPaul", "Hosted it", 1996), m("Michelle Visage", "Co-hosted it", 1996), ...WOW("Produced it", 1996)],
  "The Sopranos": [m("Robert Iler", "In it", 1999)],
  "The Wendy Williams Show": [m("Wendy Williams", "Hosted it")],
  "Tiger King": [m("Eric Goode", "Made it", 2020)],
  "Transformations (James St. James)": [m("James St. James", "Hosted it"), m("Domonique Echeverria", "On it")],
  "Twin Peaks": [m("David Lynch", "Created it", 1990), m("Angelo Badalamenti", "Music", 1990), m("Michael J. Anderson", "In it", 1990)],
  "Ugly Betty": [m("Patricia Field", "Costumes", 2006)],
  "Vogue music video": [m("Madonna", "Made it", 1990), m("Luis Camacho", "In it", 1990), m("José Xtravaganza", "In it", 1990)],
  "War and Peace (BBC)": [m("Anthony Hopkins", "In it", 1972)],
  "Watch What Happens Live with Andy Cohen": [m("Andy Cohen", "Hosts it"), m("Mickey Boardman", "Guest bartender")],

  // ---------- Podcasts ----------
  "Rule Breakers": [m("Michelle Visage", "Hosts it")],
  "The Mickey and Lynn show": [m("Mickey Boardman", "Hosts it"), m("Lynn Yaeger", "Hosts it")],
  "What's the Tee? (RuPaul's podcast)": [m("RuPaul", "Hosts it"), m("Michelle Visage", "Hosts it")],

  // ---------- Music: bands, records and shows (songs named "Artist – 'Song'" are matched to the artist by works.ts) ----------
  "Blondie": [m("Debbie Harry", "In the band", 1974), m("Chris Stein", "In the band", 1974), m("Tish & Snooky", "Backing singers in the first line-up", 1974)],
  "Blondie – Parallel Lines": [m("Debbie Harry", "Sang it", 1978), m("Chris Stein", "Played on it", 1978)],
  "'Heart of Glass' – Blondie": [m("Debbie Harry", "Sang it", 1979), m("Chris Stein", "Wrote it", 1979)],
  "Electric Chairs": [m("Jayne County", "In the band")],
  "Wayne County & the Backstreet Boys": [m("Jayne County", "In the band")],
  "Queen Elizabeth (band)": [m("Jayne County", "In the band")],
  "Pulsallama": [m("Ann Magnuson", "In the band")],
  "Bongwater": [m("Ann Magnuson", "In the band")],
  "Ghost Cat": [m("Ann Magnuson", "Sang it"), m("Charlie McCoy", "Played on it")],
  "Vulcan Death Grip": [m("Ann Magnuson", "In the band"), m("Rudi Protrudi", "In the band")],
  "The Fuzztones": [m("Rudi Protrudi", "In the band")],
  "Mumps (band)": [m("Lance Loud", "In the band"), m("Kristian Hoffman", "In the band")],
  "Evergreen (Steve Lewis's band)": [m("Steve Lewis", "Started the band", 1989), m("Moby", "In the band", 1989), m("DJ Keoki", "In the band", 1989)],
  "Toilet Boys": [m("Miss Guy", "In the band")],
  "The Blessed": [m("Howie Pyro", "In the band", 1979)],
  "The Weenies": [m("Dean Johnson", "Fronted it, wrote the songs")],
  "The Must": [m("Michael Musto", "In the band", 1980)],
  "The Sic F*cks": [m("Tish & Snooky", "In the band")],
  "Boob (band)": [m("Waltpaper", "In the band", 1996), m("Desi Santiago", "In the band", 1996), m("Kenneth Hash aka Lil' Kenny", "In the band", 1996), m("John Boy", "In the band"), m("Thairin Smothers", "Managed it")],
  "The Fabulous Pop Tarts": [...WOW("In the band")],
  "Strange Party": [m("Joey Arias", "In the band")],
  "The B-Sides": [m("Bebe Buell", "In the band")],
  "The Gargoyles": [m("Bebe Buell", "In the band")],
  "Dose": [m("Larry Tee", "In the band")],
  // Lahoma's work box (Lisa, 5 Dec 2026, living people baseline: "check if there is more work of that person to add"):
  // Now Explosion's original line-up and La Palace de Beauté's backup singers, per Nelson Sullivan's tapes on YouTube.
  "Now Explosion": [m("Larry Tee", "In the band"), m("Lahoma van Zandt (John Witherspoon)", "In the band")],
  "La Palace de Beauté": [m("Lahoma van Zandt (John Witherspoon)", "Sang backup")],
  "The Tea Set": [m("Nick Egan", "In the band")],
  "Back in Time for Tea": [m("Nick Egan", "In the band")],
  "Man 2 Man": [m("Man Parrish", "In the band")],
  "Man 2 Man – 'Male Stripper'": [m("Man Parrish", "Produced it")],
  "Alisha – 'Baby Talk'": [m("Man Parrish", "Played on it")],
  "Two Sisters": [m("Man Parrish", "Worked on it")],
  "Two Tons o' Fun": [m("Martha Wash", "In the duo", 1980), m("Izora Armstead", "In the duo", 1980)],
  "The Weather Girls": [m("Martha Wash", "In the duo"), m("Izora Armstead", "In the duo")],
  "The Weather Girls – 'It's Raining Men'": [m("Martha Wash", "Sang it", 1982), m("Izora Armstead", "Sang it", 1982), m("Paul Jabara", "Wrote it", 1982)],
  "The First Ladies of Disco": [m("Martha Wash", "Sings in it"), m("Norma Jean Wright", "Sings in it"), m("Linda Clifford", "Sings in it")],
  "Black Box": [m("Martha Wash", "Sang on their records")],
  "Black Box – 'Everybody Everybody'": [m("Martha Wash", "Sang it", 1990)],
  "C+C Music Factory": [m("David Cole", "Started it", 1989), m("Robert Clivillés", "Started it", 1989), m("Freedom Williams", "Rapped on it"), m("Martha Wash", "Sang on it")],
  "C+C Music Factory – 'Gonna Make You Sweat (Everybody Dance Now)'": [m("David Cole", "Made it", 1990), m("Robert Clivillés", "Made it", 1990), m("Martha Wash", "Sang it", 1990), m("Freedom Williams", "Rapped on it", 1990)],
  "Sylvester – 'You Make Me Feel (Mighty Real)'": [m("Martha Wash", "Backing vocals", 1978), m("Izora Armstead", "Backing vocals", 1978)],
  "Seduction": [m("Michelle Visage", "In the group")],
  "Seduction – '(You're My One and Only) True Love'": [m("Michelle Visage", "In the group"), m("Martha Wash", "Ghost vocals")],
  "Seduction – 'Heartbeat'": [m("Michelle Visage", "Sang it")],
  "Seduction – 'Two to Make It Right'": [m("Michelle Visage", "Sang it", 1989)],
  "Starbooty (RuPaul)": [m("RuPaul", "Made it"), m("Tish & Snooky", "Sang the hook")],
  "RuPaul and the U-Hauls": [m("RuPaul", "In the band")],
  "Champagne (Amanda Lepore)": [m("Amanda Lepore", "Sang it")],
  "My Hair Looks Fierce": [m("Amanda Lepore", "Sang it")],
  "'Disco Chicken' (DJ Keoki)": [m("DJ Keoki", "Made it")],
  "Go (Moby song)": [m("Moby", "Made it", 1991)],
  "Like a Virgin": [m("Madonna", "Sang it", 1984)],
  "Material Girl": [m("Madonna", "Sang it", 1985)],
  "Vogue (Madonna song)": [m("Madonna", "Sang it", 1990), m("Luis Camacho", "In the video", 1990), m("José Xtravaganza", "In the video", 1990)],
  "Bedtime Stories": [m("Madonna", "Made it", 1994)],
  "Elements of Vogue": [m("Johnny Dynell", "Made it", 1989), m("David Ian Xtravaganza", "Featured on it", 1989), m("José Xtravaganza", "Danced on it", 1989), m("Luis Camacho", "Danced on it", 1989)],
  "José & Luis – 'Queen's English'": [m("José Xtravaganza", "Made it"), m("Luis Camacho", "Made it")],
  "Deep in Vogue": [m("Malcolm McLaren", "Made it", 1989), m("Chi Chi Valenti", "Credited for her words", 1989)],
  "Fans (Malcolm McLaren)": [m("Malcolm McLaren", "Made it", 1984)],
  "Duck Rock": [m("Malcolm McLaren", "Made it", 1983), m("Nick Egan", "Designed the cover", 1983)],
  "Buffalo Gals": [m("Malcolm McLaren", "Made it", 1982)],
  "Bow Wow Wow": [m("Malcolm McLaren", "Started the band", 1980), m("Annabella Lwin", "Sang in it", 1980)],
  "I Want Candy": [m("Annabella Lwin", "Sang it", 1982)],
  "See Jungle! See Jungle! Go Join Your Gang Yeah, City All Over! Go Ape Crazy!": [m("Annabella Lwin", "Sang on it", 1981), m("Nick Egan", "Designed the cover", 1981), m("Andy Earl", "Shot the cover", 1981)],
  "Your Cassette Pet": [m("Malcolm McLaren", "Made it", 1980), m("Annabella Lwin", "Sang on it", 1980)],
  "Sex Pistols": [m("Malcolm McLaren", "Managed them"), m("Johnny Rotten", "In the band"), m("Sid Vicious", "In the band")],
  "Sex Pistols – 'Anarchy in the UK'": [m("Johnny Rotten", "Sang it", 1976)],
  "Fade to Grey": [m("Steve Strange", "Sang it", 1980)],
  "Blah-Blah-Blah": [m("Iggy Pop", "Made it", 1986), m("Nick Egan", "Designed the cover", 1986)],
  "Real Wild Child": [m("Iggy Pop", "Sang it", 1986), m("Nick Egan", "Directed the video", 1986)],
  "Kick": [m("Nick Egan", "Designed the cover", 1987)],
  "White Man in Hammersmith Palais": [m("Nick Egan", "Designed the cover", 1978)], // his first single cover (S05E04)
  "Need You Tonight": [m("Michael Hutchence", "Sang it", 1987)],
  "Searching for the Young Soul Rebels": [m("Nick Egan", "Designed the cover", 1980)],
  "Sugar Kane": [m("Nick Egan", "Directed the video", 1993), m("Kim Gordon", "In the band", 1993), m("Chloë Sevigny", "In the video", 1993)],
  "Ordinary World": [m("Nick Egan", "Directed the video", 1993), m("Simon Le Bon", "Sang it", 1993), m("Nick Rhodes", "In the band", 1993), m("John Taylor", "In the band", 1993)],
  "White Lines (Duran Duran)": [m("Nick Egan", "Directed the video", 1995), m("Simon Le Bon", "Sang it", 1995)],
  "The Wedding Album": [m("Nick Egan", "Designed the cover", 1993), m("Simon Le Bon", "In the band", 1993), m("Nick Rhodes", "In the band", 1993), m("John Taylor", "In the band", 1993)],
  "You Oughta Know": [m("Nick Egan", "Directed the video", 1995), m("Alanis Morissette", "Sang it", 1995)],
  "Divine Thing (probably)": [m("Nick Egan", "Directed the video", 1992)],
  "Duran Duran": [m("Simon Le Bon", "In the band"), m("Nick Rhodes", "In the band"), m("John Taylor", "In the band")],
  "Deee-Lite": [m("Lady Miss Kier", "In the band"), m("Towa Tei", "In the band")],
  "Lunachicks": [m("Theo Kogan", "In the band")],
  "Fischerspooner": [m("Casey Spooner", "In the band")],
  "The Voluptuous Horror of Karen Black": [m("Kembra Pfahler", "In the band")],
  "Young and Useless": [m("Adam Horovitz", "In the band")],
  "Beastie Boys": [m("Adam Horovitz", "In the band")],
  "New York Dolls": [m("David Johansen", "In the band"), m("Johnny Thunders", "In the band")],
  "Johnny Thunders and the Heartbreakers": [m("Johnny Thunders", "In the band")],
  "Richard Hell and the Voidoids": [m("Richard Hell", "In the band")],
  "Ramones": [m("Joey Ramone", "In the band"), m("Dee Dee Ramone", "In the band")],
  "The Velvet Underground": [m("Lou Reed", "In the band"), m("John Cale", "In the band"), m("Nico", "Sang with them"), m("Andy Warhol", "Managed them")],
  "The Velvet Underground – 'Heroin'": [m("Lou Reed", "Wrote it", 1967)],
  "The Velvet Underground – 'Sweet Jane'": [m("Lou Reed", "Wrote it", 1970)],
  "Suicide": [m("Alan Vega", "In the band")],
  "James Chance and the Contortions": [m("James Chance", "In the band"), m("Anya Phillips", "Managed them", 1978)],
  "DNA": [m("Arto Lindsay", "In the band")],
  "The B-52's": [m("Kate Pierson", "In the band")],
  "The B-52's – 'Love Shack'": [m("Kate Pierson", "Sang it", 1989)],
  "The B-52's – 'Planet Claire'": [m("Kate Pierson", "Sang it", 1979)],
  "The B-52's – 'Rock Lobster'": [m("Kate Pierson", "Sang it", 1978)],
  "Talking Heads": [m("David Byrne", "In the band")],
  "Culture Club": [m("Boy George", "Sang in it")],
  "Culture Club – 'Do You Really Want to Hurt Me'": [m("Boy George", "Sang it", 1982)],
  "Culture Club – Kissing to Be Clever": [m("Boy George", "Sang on it", 1982)],
  "Eurythmics – 'Who's That Girl?'": [m("Annie Lennox", "Sang it", 1983), m("Marilyn", "In the video", 1983)],
  "Siouxsie and the Banshees": [m("Siouxsie Sioux", "Sang in it")],
  "Iggy Pop – 'Nightclubbing'": [m("David Bowie", "Wrote it with him", 1977)],
  "Ziggy Stardust and the Spiders from Mars": [m("David Bowie", "Made it", 1972), m("Mick Ronson", "In the band", 1972)],
  "Roxy Music": [m("Bryan Ferry", "In the band"), m("Brian Eno", "In the band")],
  "Frankie Goes to Hollywood": [m("Holly Johnson", "Sang in it"), m("Trevor Horn", "Produced them")],
  "Frankie Goes to Hollywood – 'Two Tribes'": [m("Holly Johnson", "Sang it", 1984), m("Trevor Horn", "Produced it", 1984)],
  "The Buggles": [m("Trevor Horn", "In the band")],
  "Video Killed the Radio Star": [m("Trevor Horn", "Sang it", 1979)],
  "Warm Leatherette": [m("Grace Jones", "Made it", 1980)],
  "The Runaways – 'Cherry Bomb'": [m("Joan Jett", "Played on it", 1976)],
  "The Go-Go's": [m("Belinda Carlisle", "In the band"), m("Kathy Valentine", "In the band")],
  "Sonny & Cher – 'I Got You Babe'": [m("Cher", "Sang it", 1965)],
  "Village People": [m("Randy Jones", "In the band")],
  "Village People – 'Macho Man'": [m("Randy Jones", "Sang on it", 1978)],
  "Village People – 'Y.M.C.A.'": [m("Randy Jones", "Sang on it", 1978)],
  "Village People – 'San Francisco (You've Got Me)'": [m("Randy Jones", "Sang on it", 1977)],
  "The Rolling Stones": [m("Mick Jagger", "In the band"), m("Keith Richards", "In the band")],
  "Madonna – 'Everybody'": [m("Mark Kamins", "Produced it", 1982)],
  "Madonna – 'Holiday'": [m("John 'Jellybean' Benitez", "Produced it", 1983)],
  "Led Zeppelin": [m("Jimmy Page", "In the band")],
  "Presence (Led Zeppelin)": [m("Jimmy Page", "Made it", 1976)],
  "Silent Night (Stevie Nicks)": [m("Stevie Nicks", "Sang it")],
  "Theme from Valley of the Dolls": [m("Dionne Warwick", "Sang it", 1967)],
  "Too Funky": [m("George Michael", "Made it", 1992)],
  "Hairspray": [m("Marc Shaiman", "Wrote the songs", 2002), m("Scott Wittman", "Wrote the songs", 2002)],
  "Hedwig and the Angry Inch": [m("John Cameron Mitchell", "Made it", 1998), m("Stephen Trask", "Wrote the songs", 1998)],
  "Jesus Christ Superstar": [m("Andrew Lloyd Webber", "Wrote the music", 1970), m("Sally Randall", "Put on a downtown version"), m("Dean Johnson", "Played Herod")],
  "Flora the Red Menace": [m("Liza Minnelli", "Starred in it", 1965)],
  // Marlene Dietrich's In memoriam page (Lisa, 13 Dec 2026). Wikipedia "Morocco (1930 film)".
  "Morocco (1930 film)": [m("Marlene Dietrich", "Starred in it as Amy Jolly", 1930)],
  "Victor/Victoria (Broadway)": [m("Raquel Welch", "Took over the lead", 1997)],
  "The Rocky Horror Show": [m("Richard O'Brien", "Wrote it", 1973), m("Jim Sharman", "Directed it", 1973), m("Nell Campbell", "In it", 1973), m("Tim Curry", "In it", 1973), m("Brian Thomson", "Designed it", 1973), m("Sue Blane", "Costumes", 1973)],
  "'Science Fiction/Double Feature' (Rocky Horror)": [m("Richard O'Brien", "Wrote it", 1973)],
  "'Eddie's Teddy' (Rocky Horror)": [m("Richard O'Brien", "Wrote it", 1973)],
  "Guys and Dolls": [m("Brian Thomson", "Designed this production")],
  "Positive Me": [m("Lisa Edelstein", "Wrote it")],
};

// The papers people on the site wrote for, from their own page's story (person-profiles.ts, memoriam.ts) - added to the
// lists above in one go so each paper's line stays short.
const WROTE_FOR: [string, string, MadeRole, number?][] = [
  ["Anita Sarko", "Paper", "Writer"], ["Anita Sarko", "Interview magazine", "Writer"], ["Anita Sarko", "Playboy", "Writer"],
  ["Haoui Montaug", "Details", "Writer"], ["Haoui Montaug", "Paper", "Writer"],
  ["Cookie Mueller", "East Village Eye", "Wrote Ask Dr. Mueller"], ["Cookie Mueller", "Details", "Art reviews"],
  ["Lance Loud", "Interview magazine", "Writer"], ["Lance Loud", "Details", "Writer"],
  ["Marcus Leatherdale", "Details", "Photographer", 1982],
  ["Anya Phillips", "Punk Magazine", "Photographer"],
  ["Aileen Mehle (Suzy)", "Women's Wear Daily", "Society columnist", 1985], ["Aileen Mehle (Suzy)", "W magazine", "Society columnist", 1985],
  ["André Leon Talley", "W magazine", "Writer", 1975], ["André Leon Talley", "Women's Wear Daily", "Ran the Paris bureau", 1975],
  ["Antonio Lopez", "Women's Wear Daily", "Illustrator", 1962],
  ["Cynthia Heimel", "SoHo Weekly News", "Features editor"], ["Cynthia Heimel", "New York magazine", "Writer", 1980],
  ["Cynthia Heimel", "New York Daily News", "Writer"], ["Cynthia Heimel", "Village Voice", "Writer"], ["Cynthia Heimel", "Playboy", "Columnist", 1983],
  ["John Duka", "The New York Times", "Fashion reporter", 1980],
  ["Liz Smith", "New York Daily News", "Columnist", 1976], ["Liz Smith", "Newsday", "Columnist", 1991], ["Liz Smith", "New York Post", "Columnist"],
  ["Arthur Bell", "Village Voice", "Columnist"],
  ["David Schneiderman", "Village Voice", "Editor"],
  ["Kim Hastreiter", "SoHo Weekly News", "Style editor"],
];
for (const [who, paper, role, year] of WROTE_FOR) (MADE_BY[paper] ??= []).push(m(who, role, year));

// Living people baseline, run 16 Dec 2026 (daily patch): the work these pages tell, as tiles in their work box. Sources:
// Into The Gloss, Oct 2015 (Danilo: did the B-52's big 1980s hair while at John Dellaria's salon in SoHo, after a band
// member came in); Grazia and Paper (Kabuki: walked Mugler's Fall 1995 couture show; Sex and the City's make-up through
// Patricia Field, about two years; Party Monster, Macaulay Culkin's look); Wikipedia (John Taylor: Duran Duran recorded
// the Bond theme A View to a Kill, 1985; Laurie Metcalf: a charter member of the Steppenwolf Theatre Company, the 1984
// Obie for Balm in Gilead; Jim Fouratt: co-founded the Yippies in 1967 with Abbie Hoffman, Jerry Rubin and Paul Krassner,
// worked at Studio 54; Lil Nas X: three gold Versace looks at the 2021 Met Gala, the gold armour among them) and the
// episodes (Michael Schmidt made the tearaway gold armour with Versace, S02E06; Jim Fouratt and Rudolf Piper at the
// reopened Studio 54, S01E07).
const RUN_16DEC: [string, string, MadeRole, number?][] = [
  ["Danilo", "The B-52's", "Did their big 1980s hair"],
  ["Kabuki Starshine", "House of Mugler", "Walked its Fall 1995 couture show", 1995],
  ["Kabuki Starshine", "Sex and the City", "Did the make-up, brought in by Patricia Field"],
  ["Kabuki Starshine", "Party Monster (2003)", "Did the make-up, Macaulay Culkin's look too", 2003],
  ["John Taylor", "A View to a Kill", "Played bass on Duran Duran's theme song", 1985],
  ["Laurie Metcalf", "Steppenwolf Theatre Company", "One of its first actors"],
  ["Laurie Metcalf", "Balm in Gilead", "In it: the Obie Award for Best Actress", 1984],
  ["Jim Fouratt", "Yippies", "Started them, with Abbie Hoffman, Jerry Rubin and Paul Krassner", 1967],
  ["Jim Fouratt", "Studio 54", "Worked at the reopened club, with Rudolf Piper", 1981],
  ["Lil Nas X", "Met Gala", "Three gold Versace looks, with Michael Schmidt's tearaway armour", 2021],
];
for (const [who, work, role, year] of RUN_16DEC) (MADE_BY[work] ??= []).push(m(who, role, year));

// Living people baseline, run 17 Dec 2026 (daily patch): the work these pages tell, as tiles in their work box. Sources:
// Wikipedia (Linda Evangelista: George Michael's Freedom! '90 video, 1990; the record for most Vogue Italia covers; Vogue's
// 100th anniversary cover, 1992. Tony Shafrazi: his first New York gallery in 1979, in his apartment; Warhol and Basquiat's
// "Warhol, TKO in 16 rounds" show, 1985. Andre Walker: his own show at the Palladium, 1986; And Re Walker, a women's line
// for Comme des Garçons' Dover Street Market. John Galliano: Givenchy 1995, Dior 1996-2011, Maison Margiela 2014-2024.
// Steven Tyler: Aerosmith from 1970. Todd Rundgren: produced the New York Dolls' first album, 1973), artnet "The Lost
// Masterpieces of New York's Palladium Nightclub" (Clemente's art there with Haring, Basquiat and Scharf) and the episodes
// (Brad Gooch on Keith Haring's first show at Tony Shafrazi, S05E05; Richie Rich on Kelly Osbourne at Heatherette, S04E08).
const RUN_17DEC: [string, string, MadeRole, number?][] = [
  ["Linda Evangelista", "George Michael – 'Freedom! '90'", "In the video, with Naomi, Christy, Cindy and Tatjana", 1990],
  ["Linda Evangelista", "Vogue Italia", "On more of its covers than any other model"],
  ["Linda Evangelista", "Vogue magazine", "On the cover of its 100th anniversary issue", 1992],
  ["Tony Shafrazi", "Keith Haring's first show at Tony Shafrazi", "Gave Keith Haring his first one-man show", 1982],
  ["Tony Shafrazi", "Warhol–Basquiat show at Tony Shafrazi", "Put it on: Warhol, TKO in 16 rounds", 1985],
  ["Francesco Clemente", "Palladium", "His art hung there, with Basquiat, Haring and Kenny Scharf", 1985],
  ["Andre Walker", "Palladium", "Put on his own fashion show there", 1986],
  ["Andre Walker", "Comme des Garçons", "And Re Walker, a women's line for its Dover Street Market"],
  ["John Galliano", "Givenchy", "Head designer", 1995],
  ["John Galliano", "Dior", "Head designer, to 2011", 1996],
  ["John Galliano", "Maison Margiela", "Creative director, to 2024", 2014],
  ["Kelly Osbourne", "Heatherette", "Walked in its show, with Naomi Campbell"],
  ["Steven Tyler", "Aerosmith", "Its singer, from the start", 1970],
  ["Todd Rundgren", "New York Dolls", "Produced their first album, in eight days", 1973],
];
for (const [who, work, role, year] of RUN_17DEC) (MADE_BY[work] ??= []).push(m(who, role, year));
// Tony Shafrazi's own gallery is a place he made (living people baseline, run 17 Dec 2026; Wikipedia: Tony Shafrazi).
(MADE_BY["Tony Shafrazi Gallery"] ??= []).push(place("Tony Shafrazi", "Opened it, first in his own apartment", 1979));

// Living people baseline, run 18 Dec 2026 (the last row of the daily patch): Serge Becker's clubs and rooms that have a page.
// Sources: Wikipedia "Serge Becker" (Area's art director 1983-1987; with Eric Goode MK 1988, Club USA and the Tunnel for Peter
// Gatien 1992, B Bar & Grill 1994, the master plan of the Mercer Hotel; Joe's Pub at the Public Theater 1998), Chandelier
// Creative, 10 Oct 2017 (he asked Area for a DJ job and was made art director) and BroadwayWorld's Joe's Pub tour, 2012
// ("original designer and Joe's Pub, LLC partner Serge Becker", who led its renovation).
const RUN_18DEC: [string, string, MadeRole, number?][] = [
  ["Serge Becker", "Area", "Art director to 1987: he asked for a DJ job and got the installations", 1983],
  ["Serge Becker", "MK", "Opened it with Eric Goode, in an old bank on Fifth Avenue", 1988],
  ["Serge Becker", "Club USA", "Designed it with Eric Goode, for Peter Gatien", 1992],
  ["Serge Becker", "Tunnel", "Designed it with Eric Goode, for Peter Gatien", 1992],
];
for (const [who, work, role, year] of RUN_18DEC) (MADE_BY[work] ??= []).push(m(who, role, year));
(MADE_BY["Bowery Bar"] ??= []).push(place("Serge Becker", "Opened it with Eric Goode, as B Bar & Grill", 1994));
(MADE_BY["The Mercer Hotel"] ??= []).push(place("Serge Becker", "Master-planned it, with Eric Goode"));
(MADE_BY["Joe's Pub"] ??= []).push(place("Serge Becker", "Designed it and became a partner in it; led its 2012 redo", 1998));

// Living people baseline, catch-up batch A (Lisa, 19 Dec 2026: "do them now and remember to do the roll out for new people by
// default"): pages made after the 5 Dec queue. Sources: Wikipedia (Tim Burton: Batman, 1989; David Fincher: the videos of
// George Michael's Freedom! '90 and Madonna's Vogue, 1990; Rusty Egan: DJ at the Blitz with Steve Strange 1979-1981, Visage;
// "Fade to Grey (Visage song)", 14 Nov 1980, produced by Midge Ure and Visage; Joey Dee and the Starliters: house band of the
// Peppermint Lounge from 1960), Dazed, 12 Aug 2019 (Scarlett Cannon started the Cha-Cha Club in 1981 with Judy Blame and Michael
// Hardy, who worked at Heaven) and Wikipedia "Fun Gallery" (Lee Quiñones among the graffiti artists it showed).
const RUN_19DEC_A: [string, string, MadeRole, number?][] = [
  ["Tim Burton", "Batman", "Directed it", 1989],
  ["David Fincher", "George Michael – 'Freedom! '90'", "Directed the video", 1990],
  ["David Fincher", "Vogue", "Directed the video, in black and white", 1990],
  ["Rusty Egan", "Blitz Club", "Ran it with Steve Strange, and played the records", 1979],
  ["Rusty Egan", "Fade to Grey", "In Visage, the band that made it", 1980],
  ["Scarlett Cannon", "Heaven", "Started the Cha-Cha Club in its back bar, with Judy Blame and Michael Hardy", 1981],
  ["Joey Dee", "Peppermint Lounge", "House band with the Starliters, booked for one weekend and kept on for over a year", 1960],
  ["Lee Quiñones", "Fun Gallery", "Showed his paintings there, with Fab 5 Freddy, Futura 2000 and Lady Pink"],
];
for (const [who, work, role, year] of RUN_19DEC_A) (MADE_BY[work] ??= []).push(m(who, role, year));

// Living people baseline, catch-up batch B (19 Dec 2026). Sources: the stories on these pages (Koshin Satoh's show at the
// Tunnel, 17 Feb 1987; Annina Nosei and Larry Gagosian's Basquiat show in Los Angeles, 1982; Al Diaz in Boom for Real 2017 and
// the 2026 Netflix film; Jennifer Goode, Interview magazine 13 Feb 2017: prop girl at Area 1983-1987, manages the B Bar;
// John Jesurun: Chang in a Void Moon at the Pyramid from 1982, new episodes at La MaMa 2021), Wikipedia "Nightclubbing
// (Grace Jones album)" (produced by Chris Blackwell and Alex Sadkin at Compass Point, 1981), "Carine Roitfeld" (the Gucci
// campaigns with Tom Ford and Mario Testino) and "D Generation" (Jesse Malin, lead vocals).
const RUN_19DEC_B: [string, string, MadeRole, number?][] = [
  ["Koshin Satoh", "Fashion show at the Tunnel", "His show: Andy Warhol and Miles Davis walked his runway, Benjamin Liu ran it", 1987],
  ["Annina Nosei", "Jean-Michel Basquiat at Gagosian, Los Angeles", "Put it on with Larry Gagosian", 1982],
  ["Al Diaz", "Boom for Real: The Late Teenage Years of Jean-Michel Basquiat", "In it, on SAMO and the young Basquiat", 2017],
  ["Al Diaz", "Jean-Michel Basquiat (2026 film)", "Talks in it", 2026],
  ["Jennifer Goode", "Area", "Prop girl in its art department, buying the props for a new theme every six weeks", 1983],
  ["Jennifer Goode", "Jean-Michel Basquiat (2026 film)", "Talks in it, about their years together", 2026],
  ["Chris Blackwell", "Grace Jones – Nightclubbing", "Produced it with Alex Sadkin, at his Compass Point Studios", 1981],
  ["Carine Roitfeld", "Gucci", "Styled its campaigns with Tom Ford and Mario Testino"],
  ["Jesse Malin", "D Generation", "Started it with Howie Pyro, and sang", 1991],
  ["Jesse Malin", "D Generation – 'No Way Out'", "Sang it", 1993],
  ["Jesse Malin", "D Generation – 'Wasted Years'", "Sang it", 1993],
  ["Jesse Malin", "D Generation – D Generation", "Sang on it", 1994],
  ["Jesse Malin", "D Generation – No Lunch", "Sang on it", 1996],
  ["Jesse Malin", "D Generation – Through the Darkness", "Sang on it", 1999],
  ["John Jesurun", "Pyramid Club", "Started Chang in a Void Moon there, a new episode of his serial play every week", 1982],
  ["John Jesurun", "La MaMa", "New episodes of Chang in a Void Moon", 2021],
];
for (const [who, work, role, year] of RUN_19DEC_B) (MADE_BY[work] ??= []).push(m(who, role, year));

// Living people baseline, catch-up batch C (19 Dec 2026). Sources: the stories on these pages (Jonathan Newhouse: publisher of
// Details, Condé Nast International from 1989, the Balade de l'Amour catalogue 1992; Kelly Klein: assistant designer at Calvin
// Klein from 1981; Lola Rocknrolla: The Big Johnson; Philippe Starck: Les Bains Douches 1978, the Royalton 1988; Ron Delsener:
// the Rheingold and Schaefer summer concerts at Wollman Rink from 1966; Sarah Burton: Givenchy 2024; Luc Besson: our Fifth
// Element page; Sophie Fiennes: our Bloodlight and Bami page) and Wikipedia "Bad (1977 film)" (written by Pat Hackett and
// George Abagnalo), "Rumours (album)" (Lindsey Buckingham's guitar, songs and singing).
const RUN_19DEC_C: [string, string, MadeRole, number?][] = [
  ["Jonathan Newhouse", "Details", "Its publisher, in the late 1980s"],
  ["Jonathan Newhouse", "Condé Nast", "Ran Condé Nast International from 1989; chairman of Condé Nast from 2019", 1989],
  ["Jonathan Newhouse", "Balade de l'Amour", "Published its catalogue", 1992],
  ["Kelly Klein", "Calvin Klein Inc.", "Assistant designer from 1981", 1981],
  ["Lindsey Buckingham", "Fleetwood Mac – Rumours", "Guitar and singing; wrote Go Your Own Way, Never Going Back Again and Second Hand News", 1977],
  ["Lola Rocknrolla", "The Big Johnson", "Made it, her documentary about Dean Johnson", 2025],
  ["Luc Besson", "The Fifth Element", "Directed it and wrote it with Robert Mark Kamen", 1997],
  ["Pat Hackett", "Bad (Andy Warhol's)", "Wrote the script with George Abagnalo", 1977],
  ["Philippe Starck", "Les Bains Douches", "Designed it, in black and white tiles: his first big interior", 1978],
  ["Philippe Starck", "Royalton Hotel", "Designed it for Ian Schrager", 1988],
  ["Ron Delsener", "Wollman Rink", "Put on the summer concerts there, first the Rheingold festival, then the Schaefer", 1966],
  ["Sarah Burton", "Givenchy", "Creative director", 2024],
  ["Sophie Fiennes", "Grace Jones: Bloodlight and Bami", "Directed it", 2017],
];
for (const [who, work, role, year] of RUN_19DEC_C) (MADE_BY[work] ??= []).push(m(who, role, year));


// Story-name pages batch 7, 19 Dec 2026 (full roll-out at creation, Lisa 19 Dec 2026): their work in pieces that have a page.
// Sources: Wikipedia (Tom Verlaine; Willi Smith; Wilson Cruz), RBMA 2019 + DJ History 2024 (Tony Smith: Xenon 1979-1982, the
// Limelight, the Palladium with Jellybean), our Leigh Bowery page (Minty 1993, the birth at Kinky Gerlinky 1990), our
// Limelight page (Willi Smith's show, 29 Aug 1984), Wikipedia "Mr Chow" (London 1968).
const RUN_STORY_19DEC: [string, string, MadeRole, number?][] = [
  ["Tom Verlaine", "Television", "Sang, played guitar and wrote the songs; started it with Richard Hell", 1973],
  ["Tony Smith", "Xenon", "Resident DJ to 1982, hired the day after his audition mix", 1979],
  ["Tony Smith", "Limelight", "DJ there after Xenon"],
  ["Tony Smith", "Palladium", "Played there with Jellybean Benitez, his last club"],
  ["Willi Smith", "Limelight", "Showed his Fashionable Fast-Food Uniforms there", 1984],
  ["Wilson Cruz", "Party Monster", "Played Angel Melendez", 2003],
  ["Nicola Bateman", "Minty", "In the band with Leigh Bowery, Richard Torry and Matthew Glamorre", 1993],
  ["Nicola Bateman", "Kinky Gerlinky", "Born on stage out of Leigh Bowery's costume", 1990],
];
for (const [who, work, role, year] of RUN_STORY_19DEC) (MADE_BY[work] ??= []).push(m(who, role, year));
(MADE_BY["Mr Chow"] ??= []).push(place("Michael Chow", "Opened it in Knightsbridge; then Beverly Hills and New York", 1968));
// In memoriam roll-out catch-up, run 1 (Lisa 19 Dec 2026): work of In memoriam batch 1 on cards that already exist.
// Wikipedia (Leee Black Childers: stage manager and photographer of Warhol's Pork at the Roundhouse, London; MainMan, Bowie's
// Ziggy Stardust tour photographer; tour manager for Johnny Thunders. Bert Savoy: The Greenwich Village Follies of 1920, with
// Jay Brennan).
(MADE_BY["MainMan"] ??= []).push(m("Leee Black Childers", "Worked there; Bowie's photographer on the Ziggy Stardust tour"));
(MADE_BY["Pork"] ??= []).push(m("Leee Black Childers", "Stage manager and photographer, at the Roundhouse in London"));
(MADE_BY["Johnny Thunders and the Heartbreakers"] ??= []).push(m("Leee Black Childers", "Tour manager"));
(MADE_BY["Greenwich Village Follies"] ??= []).push(m("Bert Savoy", "On stage with Jay Brennan", 1920));

// In memoriam roll-out catch-up, run 2 (Lisa 19 Dec 2026): work of In memoriam batch 2 on cards that already exist.
// Wikipedia (Isabella Blow: fashion director of Tatler; Burroughs: The Movie, Howard Brookner, 1983; Paul Jabara wrote Last Dance, Oscar 1979, and No More Tears (Enough Is
// Enough); John Lennon, the Beatles) and history-is-made-at-night.blogspot.com, "Arthur Weinstein" (25 Aug 2008: Hurrah
// 1976, the Jefferson 1980, the Continental 1981-83, later the World).
(MADE_BY["Tatler"] ??= []).push(m("Isabella Blow", "Fashion director"));
(MADE_BY["Isabella Blow: Fashion Galore!"] ??= []).push(m("Isabella Blow", "About her: her wardrobe and hats, shown at Somerset House", 2013));
(MADE_BY["Burroughs: The Movie"] ??= []).push(m("William S. Burroughs", "About him: Howard Brookner's film", 1983));
(MADE_BY["Donna Summer – 'Last Dance'"] ??= []).push(m("Paul Jabara", "Wrote it; it won him the Oscar", 1978));
(MADE_BY["Donna Summer & Barbra Streisand – 'No More Tears (Enough Is Enough)'"] ??= []).push(m("Paul Jabara", "Wrote it, with Bruce Roberts", 1979));
(MADE_BY["Hurrah"] ??= []).push(place("Arthur Weinstein", "Opened it", 1976));
(MADE_BY["The Jefferson"] ??= []).push(place("Arthur Weinstein", "Ran it, an after-hours club", 1980));
(MADE_BY["The Continental"] ??= []).push(place("Arthur Weinstein", "Ran it, an after-hours club", 1981));
(MADE_BY["The World"] ??= []).push(place("Arthur Weinstein", "Ran it"));
(MADE_BY["The Beatles"] ??= []).push(m("John Lennon", "Founded it; wrote and sang with Paul McCartney", 1960));

// In memoriam roll-out catch-up, run 3 (Lisa 19 Dec 2026): work of In memoriam batch 3 on cards that already exist.
// Wikipedia (Marilyn Monroe: Sugar Kane in Some Like It Hot, 1959; Michael Hutchence: INXS's singer from 1977, Kick 1987).
(MADE_BY["Some Like It Hot"] ??= []).push(m("Marilyn Monroe", "Played Sugar Kane", 1959));
(MADE_BY["INXS"] ??= []).push(m("Michael Hutchence", "Lead singer; wrote most of the songs with Andrew Farriss", 1977));
(MADE_BY["Kick"] ??= []).push(m("Michael Hutchence", "Sang it; INXS's sixth album", 1987));

// In memoriam roll-out catch-up, run 4: work of Joan Rivers, Diana Mitford and Gala Dalí on cards that already exist.
// Wikipedia (Joan Rivers: Fashion Police on E!, 2010-2014; Diana Mitford: The Duchess of Windsor, 1980; Gala Dalí: Dalí
// bought her the castle of Púbol in 1968, and she is buried there).
(MADE_BY["Fashion Police"] ??= []).push(m("Joan Rivers", "Hosted it on E!, to 2014", 2010));
(MADE_BY["The Duchess of Windsor (Diana Mosley)"] ??= []).push(m("Diana Mitford", "Wrote it, about her friend Wallis Simpson", 1980));
(MADE_BY["Púbol"] ??= []).push(place("Gala Dalí", "Her castle: Dalí bought it for her, and she is buried there", 1968));

// In memoriam roll-out catch-up, run 6: work of Billie Holiday and Janis Joplin on cards that already exist. Wikipedia
// (Lady Sings the Blues, 1972, from her autobiography; Monterey Pop, 1968, with Big Brother's Ball and Chain).
(MADE_BY["Lady Sings the Blues"] ??= []).push(m("Billie Holiday", "About her, from her autobiography", 1972));
(MADE_BY["Monterey Pop"] ??= []).push(m("Janis Joplin", "Sang Ball and Chain in it, with Big Brother", 1968));

// In memoriam roll-out catch-up, run 7: work of Lou Maletta and Carrie Donovan on cards that already exist. Wikipedia (Gay
// Cable Network: Gay USA began in 1985 as Pride and Progress; Carrie Donovan: The New York Times Magazine from 1955, Vogue
// under Diana Vreeland, then back to the Times Magazine in 1977; no Harper's Bazaar tile: its card has no picture).
(MADE_BY["Gay USA"] ??= []).push(m("Lou Maletta", "Started on his Gay Cable Network, as Pride and Progress", 1985));
(MADE_BY["The New York Times Magazine"] ??= []).push(m("Carrie Donovan", "Style editor, from 1955 and again from 1977", 1955));
(MADE_BY["Vogue magazine"] ??= []).push(m("Carrie Donovan", "An editor under Diana Vreeland"));

// In memoriam roll-out catch-up, run 8: Martin Burgoyne drew the sleeve of Madonna's Burning Up (Wikipedia, Martin Burgoyne).
(MADE_BY["Madonna – 'Burning Up'"] ??= []).push(m("Martin Burgoyne", "Drew the cover", 1983));

// In memoriam roll-out catch-up, run 5: work of Brigid Berlin and Gabriel Trupin on cards that already exist. Wikipedia
// (Brigid Berlin: Pork, 1971, from her taped phone calls with Warhol; Gabriel Trupin: Blond Ambition dancer, in Truth or Dare,
// 1991; Strike a Pose, 2016, about the tour's dancers).
(MADE_BY["Pork"] ??= []).push(m("Brigid Berlin", "Her phone calls with Andy became the play", 1971));
(MADE_BY["Blond Ambition World Tour"] ??= []).push(m("Gabriel Trupin", "Danced on the tour", 1990));
(MADE_BY["Truth or Dare"] ??= []).push(m("Gabriel Trupin", "Danced in it, on Madonna's tour", 1991));
(MADE_BY["Strike a Pose"] ??= []).push(m("Gabriel Trupin", "About the tour's dancers, made after his death", 2016));

// Living people baseline, run 15 Dec 2026 (daily patch): the work these pages tell, as tiles in their work box. Sources:
// Wikipedia (Kate Moss: Corinne Day's "The 3rd Summer of Love" for The Face, 1990, at 16; Calvin Klein from 1992, first with
// Mark Wahlberg; 30 British Vogue covers. Tracey Norman (Tracey Africa): Irving Penn for Vogue Italia, 1975; the Clairol Born
// Beautiful box; the House of Africa from 1990, later its mother; Clairol's Nice 'n Easy campaign, 2016. Anna Wintour:
// Harper's & Queen 1970, Harper's Bazaar 1975, New York magazine 1981, Vogue's editor-in-chief from 1988, Condé Nast's artistic
// director 2013 and chief content officer 2020; the Met Gala. Tony Defries: MainMan 1972, Bowie, Mott the Hoople; MainMan paid
// for Hunky Dory before RCA signed Bowie. Philip Glass: Einstein on the Beach with Robert Wilson, 1976. Philip Sallon: Planets,
// 1981, his first club, Boy George DJing; he narrates Taboo, 2002. Ian Schrager: Studio 54, Morgans 1984, Royalton 1988,
// Paramount 1990, Delano 1995); Fashionista 2018 (Elizabeth Saltzman: PR at Giorgio Armani, Polly Mellen's assistant at Vogue,
// Vanity Fair's fashion director); and the episodes (Zaldy on Kate's early i-D shoot S04E04; Zaldy and Mathu's House of Donna
// Karan at the Love Ball S04E04; Elizabeth organised the Oprah show S06E07; Philip Glass at the Mudd Club; Eric Goode on the
// Palladium S03E06).
const RUN_15DEC: [string, string, MadeRole, number?][] = [
  ["Kate Moss", "The Face", "Shot by Corinne Day at 16, 'The 3rd Summer of Love'", 1990],
  ["Kate Moss", "Calvin Klein Inc.", "The face of its campaigns, first with Mark Wahlberg", 1992],
  ["Kate Moss", "Vogue magazine", "On 30 British Vogue covers"],
  ["Kate Moss", "i-D", "An early shoot, with Zaldy"],
  ["Tracey Africa", "Vogue Italia", "Photographed by Irving Penn", 1975],
  ["Tracey Africa", "Clairol", "On the Born Beautiful box; the face of Nice 'n Easy in 2016"],
  ["Tracey Africa", "House of Africa", "Joined it in 1990, later its mother", 1990],
  ["Elizabeth Saltzman", "Vanity Fair", "Fashion director"],
  ["Elizabeth Saltzman", "Vogue magazine", "Polly Mellen's assistant, then an editor"],
  ["Elizabeth Saltzman", "Armani", "Did its PR"],
  ["Elizabeth Saltzman", "The club crowd on The Oprah Winfrey Show", "Organised it"],
  ["Donna Karan", "Love Ball", "The House of Donna Karan, walked by Zaldy and Mathu", 1989],
  ["Anna Wintour", "Harper's & Queen", "Editorial assistant, her first job", 1970],
  ["Anna Wintour", "Harper's Bazaar", "Junior fashion editor", 1975],
  ["Anna Wintour", "New York magazine", "Fashion editor", 1981],
  ["Anna Wintour", "Vogue magazine", "Editor-in-chief since 1988", 1988],
  ["Anna Wintour", "Condé Nast", "Artistic director from 2013, chief content officer from 2020", 2013],
  ["Anna Wintour", "Met Gala", "Chairs it, since 1995", 1995],
  ["Tony DeFries", "Mainman", "Started it", 1972],
  ["Tony DeFries", "David Bowie – Hunky Dory", "Paid for it through MainMan, before RCA", 1971],
  ["Tony DeFries", "Ziggy Stardust and the Spiders from Mars", "Bowie's manager", 1972],
  ["Tony DeFries", "Mott the Hoople", "Managed them", 1971],
  ["Philip Glass", "Einstein on the Beach", "Wrote the music, with Robert Wilson", 1976],
  ["Philip Sallon", "Planets", "Ran it, his first club, Boy George on the decks", 1981],
  ["Philip Sallon", "Taboo the Musical", "In the story: the narrator is him", 2002],
  ["Ian Schrager", "Studio 54", "Opened it, with Steve Rubell", 1977],
  ["Ian Schrager", "Palladium", "Opened it, with Steve Rubell", 1985],
];
for (const [who, work, role, year] of RUN_15DEC) (MADE_BY[work] ??= []).push(m(who, role, year));
(MADE_BY["Mudd Club"] ??= []).push(place("Philip Glass", "Played there, then came back as a regular", 1980));
(MADE_BY["Royalton Hotel"] ??= []).push(place("Ian Schrager", "Opened it, with Steve Rubell", 1988));
(MADE_BY["Paramount Hotel"] ??= []).push(place("Ian Schrager", "Opened it, with Steve Rubell", 1990));
(MADE_BY["The Delano"] ??= []).push(place("Ian Schrager", "Opened it", 1995));

// Living people baseline, run 14 Dec 2026 (daily patch): the work these pages tell, as tiles in their work box. Sources:
// Wikipedia (Lady Gaga: The Monster Ball Tour 2009-11; Bob Colacello: Interview's editor from 1971 to 1983, writing for Vanity
// Fair from 1984, special correspondent since 1993; Steven Meisel: Madonna's Sex 1992, Italian Vogue's covers and main
// stories for almost three decades from the late 1980s; Idalis DeLeón: Seduction with April Harris and Michelle Visage,
// MTV VJ June 1994 to March 1997; Norma Kamali: one of the designers of The Wiz, 1978; Richard Hell: Television with Tom
// Verlaine, the Heartbreakers with Johnny Thunders and Jerry Nolan, May 1975; Television built CBGB's first stage; Patti
// Smith's CBGB shows with Television from March 1975 and the club's last show, 15 October 2006; Cindy Adams: her New York
// Post column since 1979); and the episodes (Michael Schmidt on Gaga's Rolling Stone cover S02E06; Zaldy on the Monster Ball
// costumes S04E04; Zaldy's first modelling job, for Interview S04E04; Jenny Talia on Meisel's Calvin Klein campaign S02E07;
// James on Idalis at the Palladium S02E01; Jayne County on Patti in Femme Fatale S02E02).
const RUN_14DEC: [string, string, MadeRole, number?][] = [
  ["Lady Gaga", "The Monster Ball Tour", "Toured it, costumes by Zaldy", 2009],
  ["Lady Gaga", "Rolling Stone", "On its cover in Michael Schmidt's bubbles", 2009],
  ["Bob Colacello", "Interview magazine", "Editor, 1971 to 1983", 1971],
  ["Bob Colacello", "Vanity Fair", "Writer, special correspondent since 1993", 1984],
  ["Steven Meisel", "Sex (Madonna book)", "Photographed it", 1992],
  ["Steven Meisel", "Vogue Italia", "Shot its covers for almost three decades", 1988],
  ["Steven Meisel", "Interview magazine", "Photographer, Zaldy's first modelling job"],
  ["Steven Meisel", "Calvin Klein Inc.", "Shot its campaigns, Jenny Talia in one"],
  ["Idalis DeLeón", "Seduction", "Sang in it, with Michelle Visage and April Harris", 1989],
  ["Idalis DeLeón", "MTV", "VJ, 1994 to 1997", 1994],
  ["Norma Kamali", "The Wiz (1978)", "Made costumes for it, one of over a dozen designers", 1978],
  ["Richard Hell", "Television", "In the band with Tom Verlaine", 1973],
  ["Richard Hell", "Johnny Thunders and the Heartbreakers", "Started it with Johnny Thunders and Jerry Nolan", 1975],
  ["Patti Smith", "Femme Fatale (Jackie Curtis play)", "On stage in it, with Jayne County", 1970],
  ["Cindy Adams", "New York Post", "Gossip columnist", 1979],
];
for (const [who, work, role, year] of RUN_14DEC) (MADE_BY[work] ??= []).push(m(who, role, year));
(MADE_BY["Palladium"] ??= []).push(place("Idalis DeLeón", "Bartender there"));
(MADE_BY["CBGB"] ??= []).push(place("Richard Hell", "Played there with Television, who built its first stage", 1974));
(MADE_BY["CBGB"] ??= []).push(place("Patti Smith", "Played there from 1975, and its last night, 15 October 2006", 1975));

// Living people baseline, run 13 Dec 2026 (daily patch): the work these pages tell, as tiles in their work box. Sources:
// Wikipedia (Jennie Livingston: consulting producer of Pose, seasons 1-2, and director of its episode "Blow"; Sherry Vine:
// weekly shows at Bar d'O; Bette Midler sang at the Continental Baths from summer 1970, Barry Manilow on piano; Diana Ross
// Live in Central Park: the Great Lawn concerts of 21 and 22 July 1983; Britney Spears: Femme Fatale Tour, June to December
// 2011); and the episodes (Joey Arias on Sherry at Bar d'O S01E10 and Boy Bar; James and Lisa Edelstein on Pauley at the
// Palladium S04E07/S01E03, Richie Rich on Pauley at Club USA S04E08; Richie on Jenna in Heatherette's show S04E08; Zaldy on the
// Femme Fatale costumes S04E04).
const RUN_13DEC: [string, string, MadeRole, number?][] = [
  ["Jennie Livingston", "Pose", "Consulting producer, directed the episode 'Blow'", 2018],
  ["Sherry Vine", "Bar d'O", "On stage there, with Joey Arias and Raven O"],
  ["Sherry Vine", "Boy Bar", "On stage there"],
  ["Pauley Perrette", "Palladium", "Waitress there"],
  ["Pauley Perrette", "Club USA", "Bartender there"],
  ["Jenna Jameson", "Heatherette", "Walked in its show"],
  ["Britney Spears", "Femme Fatale Tour", "Toured it, costumes by Zaldy", 2011],
];
for (const [who, work, role, year] of RUN_13DEC) (MADE_BY[work] ??= []).push(m(who, role, year));
(MADE_BY["Continental Baths"] ??= []).push(place("Bette Midler", "Sang there, Barry Manilow on piano", 1970));
(MADE_BY["Central Park"] ??= []).push(place("Diana Ross", "Sang there in the rain, 21 and 22 July 1983", 1983));
// Bianca Del Rio's page (Lisa, 13 Dec 2026: "we need to do a very good bianca del rio page give special attention to it").
// Facts: Wikipedia "Bianca Del Rio" (season 6 winner, crowned 19 May 2014); NPR, 4 Oct 2018 ("Sherry Vine, Jackie Beat, Lady
// Bunny and Bianca Del Rio open up the show" at the revived Wigstock); BroadwayWorld, 9 May 2017 (Bianca on the bill of
// "Fork on the Left, Knife in the Back: Broadway Roasts Michael Musto", Actors Temple, 22 May 2017, for Callen-Lorde).
const BIANCA: [string, string, MadeRole, number?][] = [
  ["Bianca Del Rio", "RuPaul's Drag Race", "Won season 6", 2014],
  ["Bianca Del Rio", "Wigstock", "Opened the 2018 show with Lady Bunny, Sherry Vine and Jackie Beat", 2018],
  ["Bianca Del Rio", "Michael Musto roast", "On the bill", 2017],
  ["Bianca Del Rio", "She's Living for This", "Sherry Vine's guest", 2012],
];
for (const [who, work, role, year] of BIANCA) (MADE_BY[work] ??= []).push(m(who, role, year));

// Living people baseline, run 12 Dec 2026 (daily patch): the work these pages tell, as tiles in their work box. Sources:
// Wikipedia (Angie Bowie: sewed costumes for David and the band, the Ziggy Stardust ones too, in her own account; Cyndi
// Lauper on Wikipedia's list of Club 57 performers; the Manila Film Center, spearheaded by Imelda Marcos from January 1981,
// finished in 1982 for the first Manila International Film Festival; Sting: bass and lead vocals in the Police from 1977;
// Calvin Klein founded his company in 1968; Sarah Jessica Parker as Rusty in Footloose, 1984); and the episodes (Richie
// Rich on Paris Hilton in Heatherette's shows S04E08; Sally Randall and James on the club kids' Oprah show S06E07; Kevin
// Aviance on Renaissance S03E03; Zaldy on Beyoncé's Vanity Fair music issue cover S04E04).
const RUN_12DEC: [string, string, MadeRole, number?][] = [
  ["Angie Bowie", "Ziggy Stardust and the Spiders from Mars", "Sewed the costumes, she says", 1972],
  ["Cyndi Lauper", "Club 57", "On stage there"],
  ["Sting", "The Police", "Bass and lead vocals", 1977],
  ["Paris Hilton", "Heatherette", "Walked in its shows"],
  ["Oprah Winfrey", "The club crowd on The Oprah Winfrey Show", "Had them on her show", 1985],
  ["Beyoncé", "Renaissance (Beyoncé album)", "Made it", 2022],
  ["Beyoncé", "Vanity Fair", "On its music issue cover, in Zaldy's gold lamé"],
  ["Calvin Klein", "Calvin Klein Inc.", "Founded it", 1968],
  ["Sarah Jessica Parker", "Footloose", "In it, as Rusty", 1984],
];
for (const [who, work, role, year] of RUN_12DEC) (MADE_BY[work] ??= []).push(m(who, role, year));
// Leigh Bowery's special page (Lisa, 13 Dec 2026): works with a card of their own (Dazed 2018: The Joan Rivers Show, 1993).
(MADE_BY["Taboo the Musical"] ??= []).push(m("Leigh Bowery", "About him", 2002));
(MADE_BY["The Joan Rivers Show"] ??= []).push(m("Leigh Bowery", "On it with the New York club kids", 1993));
(MADE_BY["Manila Film Center"] ??= []).push(place("Imelda Marcos", "Had it built for the 1982 film festival", 1982));

// Living people baseline, run 11 Dec 2026 (daily patch): the work these pages tell, as tiles in their work box. Sources:
// Wikipedia (Mathu Andersen: make-up and hair on The RuPaul Show 1996-98, creative producer of Drag Race All Stars from 2012,
// make-up designer of This Is It 2009; Rudy Giuliani hosted Saturday Night Live, 22 Nov 1997; Ross Bleckner: the Mudd Club
// in his building at 77 White Street; Mr. Pearl: a human bustle on Leigh Bowery's Love Ball costume, 1989; Stephen Tashjian:
// Wigstock: The Movie 1995, the Pyramid Club and Wigstock stages); the Television Academy (Thairin Smothers: senior producer
// of Drag Race 2018-21, co-executive producer from 2022); and the episodes (Zaldy on Mathu and RuPaul's look S04E04, the
// Mathu and Zaldy presentation at Club USA S01E06, Kim at Heatherette S04E08, Trey Speegle's Straight to Hell night
// S04E07, Kenny Kenny's doors S02E03/S02E07/S05E07b, Stevie's video for Jackie 60 S06E03, James on Mr. Pearl's Wigstock
// butterfly S04E04, Linda Simpson and Tabboo!'s Pride float S02E09).
// Justine (Lisa, 12 Dec 2026: "make it a proper page"): Joey Arias's first drag persona. Wigstock: Nelson Sullivan's tape
// "Joey Arias stars in 'Justine & The Pussycats' at Lady Bunny's Wigstock" (5ninthavenueproject) and Joey on S01E10 00:43:37
// ("I was doing Wigstock as Justine"); To Wong Foo: Wikipedia's cast list, "Joey Arias as Justine" (1995).
(MADE_BY["Wigstock"] ??= []).push(m("Justine", "Sang there with The Pussycats"));
(MADE_BY["To Wong Foo, Thanks for Everything! Julie Newmar"] ??= []).push(m("Justine", "Joey plays a queen called Justine", 1995));

const RUN_11DEC: [string, string, MadeRole, number?][] = [
  ["Mathu Andersen", "RuPaul – 'Supermodel (You Better Work)'", "Made RuPaul's look, with Zaldy", 1992],
  ["Mathu Andersen", "The RuPaul Show", "Make-up and hair", 1996],
  ["Mathu Andersen", "RuPaul's Drag Race All Stars", "Creative producer", 2012],
  ["Mathu Andersen", "Club USA", "Presentations there, with Zaldy"],
  ["Mathu Andersen", "This Is It tour", "Make-up designer for the This Is It film", 2009],
  ["Thairin Smothers", "RuPaul's Drag Race", "Senior producer, then co-executive producer", 2018],
  ["Rudy Giuliani", "Saturday Night Live", "Hosted it", 1997],
  ["Kim Kardashian", "Break the Internet (Paper, 2014)", "The cover star", 2014],
  ["Kim Kardashian", "Heatherette", "Walked in its show"],
  ["John Waters", "Straight to Hell night at the Pyramid", "One of its first speakers"],
  ["John Waters", "Hairspray", "Made the 1988 film it is based on"],
  ["Kenny Kenny", "Savage", "On the door, for Susanne Bartsch"],
  ["Kenny Kenny", "The Building", "On the door"],
  ["Kenny Kenny", "Red Zone", "On the door, with Lincoln Palsgrove"],
  ["Kenny Kenny", "Quick", "On the door"],
  ["Stevie Nicks", "Night of a Thousand Stevies", "Made a video for it"],
  ["Ross Bleckner", "Mudd Club", "Owned the building; signed the lease"],
  ["Mr. Pearl", "Love Ball", "A human bustle on Leigh Bowery's look", 1989],
  ["Mr. Pearl", "Wigstock", "Made the butterfly"],
  ["Tabboo!", "Pyramid Club", "On stage there"],
  ["Tabboo!", "Pyramid float at the Pride parade", "Made it, with Linda Simpson", 1986],
  ["Tabboo!", "Wigstock", "On stage there"],
  ["Tabboo!", "Wigstock: The Movie", "In it", 1995],
  // Rule 5: places their videos show them working (YouTube descriptions, 11 Dec 2026): Nelson Sullivan's tapes of Kenny Kenny
  // on Susanne Bartsch's door at the Copacabana and of Tabboo!'s puppet show in the Limelight chapel; Alice O'Malley's tape
  // of Kenny Kenny's party at Happy Valley, 2006.
  ["Kenny Kenny", "Copacabana", "On the door, for Susanne Bartsch"],
  ["Kenny Kenny", "Happy Valley (New York)", "His party there", 2006],
  ["Tabboo!", "Limelight", "Put on a puppet show in the chapel"],
];
for (const [who, work, role, year] of RUN_11DEC) (MADE_BY[work] ??= []).push(m(who, role, year));

// Living people baseline, run 9 Dec 2026 (daily patch; Lisa 5 Dec 2026: "apply baseline to all people pages"): the work
// these pages tell, as tiles in their work box. Sources: Colleen Weinstein's own account in PIN-UP 27 (the rooms she
// designed for Arthur Weinstein's clubs); Wikipedia (Madonna's "Everybody": first sung live at Haoui Montaug's No Entiendes
// at Danceteria, 18 Dec 1982, video shot at the Paradise Garage; Patrick McMullan: New York magazine's "Party Lines" column,
// Vanity Fair contributing editor, Interview; Boy George's Taboo; Blondie's Rapture; Lady Bunny's Wigstock); Resident
// Advisor and Wikipedia (Junior Vasquez: the Tunnel 1995-96, Arena at the Palladium 1996-97, Twilo 1997-2001); and the
// episodes (Liza on stage at Love Machine S03E08, Bunny's game show at the Tunnel S02E07, Marc Jacobs at the Love Ball and
// in Candied Camera S06E05, his grunge show S05E04).
const RUN_9DEC: [string, string, MadeRole, number?][] = [
  ["Colleen Weinstein", "The Jefferson", "Designed it, with Arthur Weinstein", 1980],
  ["Colleen Weinstein", "The Continental", "Designed it"],
  ["Colleen Weinstein", "The World", "Designed the Crystal Room"],
  ["Colleen Weinstein", "Palladium", "Designed the Michael Todd Room", 1985],
  ["Colleen Weinstein", "Milk Bar", "Designed it"],
  ["Colleen Weinstein", "Limelight", "Designed the new entrance"],
  ["RuPaul", "Pyramid Club", "On stage there"],
  ["RuPaul", "Wigstock", "On stage there"],
  ["RuPaul", "Police Lady", "In it, as Gypsy Sanchez"],
  ["Madonna", "Danceteria", "First sang Everybody live there", 1982],
  ["Madonna", "No Entiendes", "First sang Everybody live there", 1982],
  ["Madonna", "Paradise Garage", "Shot the Everybody video there", 1982],
  ["Junior Vasquez", "Christina and Junior Take Over the World", "His night, with Christina Visca"],
  ["Junior Vasquez", "Tunnel", "Resident DJ", 1995],
  ["Junior Vasquez", "Palladium", "Resident DJ (Arena at the Palladium)", 1996],
  ["Junior Vasquez", "Twilo", "Resident DJ, until the city closed it in 2001", 1997],
  ["Boy George", "Taboo the Musical", "Wrote the songs; played Leigh Bowery on Broadway", 2002],
  ["Boy George", "Breakfast in Bed with Boy George", "His birthday party"],
  ["Liza Minnelli", "Love Machine (Union Square)", "On stage there"],
  ["Debbie Harry", "Max's Kansas City", "Waitress there; on stage with Blondie"],
  ["Debbie Harry", "CBGB", "On stage there with Blondie", 1974],
  ["Debbie Harry", "Rapture", "Sang it", 1981],
  ["Lady Bunny", "Wigstock", "Started it and hosted it", 1984],
  ["Lady Bunny", "Pyramid Club", "On stage there"],
  ["Lady Bunny", "Tunnel", "Hosted a game show in the back"],
  // Rule 5: the places her Nelson Sullivan tapes show her on stage (descriptions on the 5ninthavenueproject channel).
  ["Lady Bunny", "The World", "On stage there, in International Chrysis's show", 1988],
  ["Lady Bunny", "Danceteria", "On stage there with The Pop Tarts", 1985],
  ["Patrick McMullan", "New York magazine", "Wrote the Party Lines column"],
  ["Patrick McMullan", "Vanity Fair", "Contributing editor"],
  ["Patrick McMullan", "Interview magazine", "Photographer"],
  ["Marc Jacobs", "Marc Jacobs' grunge show for Perry Ellis", "Designed it", 1992],
  ["Marc Jacobs", "CFDA Designer of the Year (Marc Jacobs)", "Won it, for the grunge collection", 1992],
  ["Marc Jacobs", "Love Ball", "A judge", 1989],
  ["Marc Jacobs", "Candied Camera", "In it"],
];
for (const [who, work, role, year] of RUN_9DEC) (MADE_BY[work] ??= []).push(m(who, role, year));

// Living people baseline, run 10 Dec 2026 (daily patch): the work these pages tell, as tiles in their work box. Sources:
// Wikipedia (Kenny Scharf: Customized Appliances at Club 57 1981, the Cosmic Cavern at the Tunnel 1996; Rize; Grace Jones);
// artnet "The Lost Masterpieces of New York's Palladium Nightclub" (the Kenny Scharf room, c. 1985); Dangerous Minds (Keith
// Haring painted Grace Jones for her show at the Paradise Garage); Steve Lewis's own bio on VinePair (clubs he operated:
// Limelight, Tunnel, the World, Club USA, Palladium, Red Zone); TV Guide credits (Gabriel Rotello produced The Strange
// History of Don't Ask, Don't Tell); and the episodes (LaChapelle's Love Ball house S04E04, his shoots with Daphne S04E01,
// Kenny's Love Ball trophy S02E03 and Club USA art S06E02, Grace's Halloween concert S06E02, Gabriel's
// Downtown Dukes and Divas S02E10, Steve Lewis at the Underground S02E01 and on the World door S06E06).
const RUN_10DEC: [string, string, MadeRole, number?][] = [
  ["David LaChapelle", "Interview magazine", "Photographer - his first job, from Andy Warhol"],
  ["David LaChapelle", "Love Ball", "Dressed a house for the competition"],
  ["David LaChapelle", "J.Lo video shoot with LaChapelle", "Directed it"],
  ["David LaChapelle", "Tatler couture backstage shoot with LaChapelle", "Shot it"],
  ["Grace Jones", "Paradise Garage", "On stage there, body-painted by Keith Haring"],
  ["Grace Jones", "Grace Jones's Halloween concert at the Sound Factory", "Sang it, two hours", 1989],
  ["Grace Jones", "Grace Jones party at the Palladium", "Her party"],
  // Rule 5: the places her, his and their videos show them working (YouTube descriptions, 10 Dec 2026).
  ["Grace Jones", "Palladium", "On stage there, New Year's Eve", 1991],
  ["Iggy Pop", "Max's Kansas City", "On stage there with the Stooges"],
  ["Iggy Pop", "The Ritz", "On stage there", 1986],
  ["David LaChapelle", "Studio 54", "Worked there when he was starting out"],
  ["Cher", "The RuPaul Show", "A guest on it"],
  ["Kenny Scharf", "Club 57", "Showed Customized Appliances there", 1981],
  ["Kenny Scharf", "Palladium", "Made the Kenny Scharf room", 1985],
  ["Kenny Scharf", "Love Ball", "Made one of the trophies", 1989],
  ["Kenny Scharf", "Club USA", "Made art for it"],
  ["Kenny Scharf", "Tunnel", "Made the Cosmic Cavern", 1996],
  ["Kenny Scharf", "Club 57 exhibition at MoMA", "His work in it", 2017],
  ["Steve Lewis", "Underground", "Ran it"],
  ["Steve Lewis", "The World", "Ran it; set the door rules"],
  ["Steve Lewis", "Steve Lewis's door rules at the World", "Made them"],
  ["Steve Lewis", "Palladium", "Ran it"],
  ["Steve Lewis", "Limelight", "Ran it"],
  ["Steve Lewis", "Tunnel", "Ran it"],
  ["Steve Lewis", "Club USA", "Ran it"],
  ["Steve Lewis", "Red Zone", "Ran it"],
  ["Gabriel Rotello", "Downtown Dukes and Divas", "Produced it", 1985],
];
for (const [who, work, role, year] of RUN_10DEC) (MADE_BY[work] ??= []).push(m(who, role, year));

// In memoriam story-name pages, roll-out catch-up 19 Dec 2026 (Lisa 19 Dec 2026: "do them now", the roll-out for every new
// page): their work in pieces that already have a page. Sources: Wikipedia (Olivier Coquelin; Amos Poe; Bob Fosse; C. Z.
// Guest; Charles Wrightsman; Helmut Newton; Jean Stein; Jonathan Larson; Monte Proser; Copacabana (nightclub)), and our own
// pages (Michael Todd Room at the Palladium; the World).
const RUN_MEMORIAM_19DEC: [string, string, MadeRole, number?][] = [
  ["Amos Poe", "CBGB", "Filmed its bands for The Blank Generation", 1976],
  ["Bob Fosse", "Sweet Charity", "Directed and choreographed it, his first film", 1969],
  ["Bob Fosse", "Cabaret", "Directed it: the Oscar for Best Director", 1972],
  ["C. Z. Guest", "New York Post", "Wrote its gardening column", 1976],
  ["Helmut Newton", "Vogue magazine", "Photographer, for British then French Vogue", 1957],
  ["Jean Stein", "Edie: An American Biography", "Wrote it, with George Plimpton", 1982],
  ["Jonathan Larson", "Area", "Worked on Superbia in its projection booth", 1985],
  ["Michael Todd", "Michael Todd Room", "The room is named after him: his seal was found in a desk drawer", 1985],
];
for (const [who, work, role, year] of RUN_MEMORIAM_19DEC) (MADE_BY[work] ??= []).push(m(who, role, year));
(MADE_BY["Le Club"] ??= []).push(place("Olivier Coquelin", "Opened it on New Year's Eve, New York's first discotheque", 1960));
(MADE_BY["Copacabana"] ??= []).push(place("Monte Proser", "Opened it by Central Park", 1940));
(MADE_BY["The World"] ??= []).push(place("Steven Venizelos", "Co-owned it"));
(MADE_BY["Metropolitan Museum of Art"] ??= []).push(place("Charles Wrightsman", "Gave it the Wrightsman Rooms, with Jayne Wrightsman"));

// Story-name pages batch 8, 20 Dec 2026 (full roll-out at creation, Lisa 19 Dec 2026): their work in pieces that have a page.
// Sources: Wikipedia (Desi Arnaz; Thomas W. Lamb; Bruno Bischofberger), our Area page (the five founders), NYC Tourism + NPR
// (King Pleasure, 2022, curated by the sisters) and our Basquiat 2026 film page (made with the family).
const RUN_STORY_20DEC: [string, string, MadeRole, number?][] = [
  ["Desi Arnaz", "I Love Lucy", "Played Ricky Ricardo; made it with Lucille Ball through Desilu", 1951],
  ["Bruno Bischofberger", "Basquiat (1996 film)", "Dennis Hopper plays him", 1996],
  ["Zwi Wasserstein", "Area", "Opened it with the Goodes, Shawn Hausman and Darius Azari", 1983],
  ["Lisane Basquiat", "Jean-Michel Basquiat: King Pleasure", "Curated it with Jeanine Heriveaux", 2022],
  ["Jeanine Heriveaux", "Jean-Michel Basquiat: King Pleasure", "Curated it with Lisane Basquiat", 2022],
  ["Lisane Basquiat", "Jean-Michel Basquiat (2026 film)", "Made with her and Jeanine: the family archive", 2026],
  ["Jeanine Heriveaux", "Jean-Michel Basquiat (2026 film)", "Made with her and Lisane: the family archive", 2026],
];
for (const [who, work, role, year] of RUN_STORY_20DEC) (MADE_BY[work] ??= []).push(m(who, role, year));
// Story-name pages batch 9, 21 Dec 2026 (Wikipedia "Tamra Davis", "Jeffrey Wright"; our Radiant Child page).
(MADE_BY["Jean-Michel Basquiat: The Radiant Child"] ??= []).push(m("Tamra Davis", "Directed and produced it, from her 1986 tape", 2010));
(MADE_BY["Basquiat (1996 film)"] ??= []).push(m("Jeffrey Wright", "Played Jean-Michel Basquiat, his first lead", 1996));
(MADE_BY["Palladium"] ??= []).push(place("Thomas Lamb", "Built it as the Academy of Music, a movie palace", 1927));
(MADE_BY["Madison Square Garden"] ??= []).push(place("Thomas Lamb", "Designed the third Garden", 1925));

/** Works by people on the site that no guest drops on the show, so they have no Library or A–Z card yet. Shown in the
 *  same box without a link, in the newsstand look (no "not on the show yet" label since 14 Dec 2026). Only works the person's own page already names. */
export type OtherWork = {
  title: string;
  kind: "Book" | "Film" | "TV" | "Music" | "Magazine" | "Column" | "Event" | "Play" | "Club" | "Photo" | "Art" | "Place" | "Fashion";
  role: MadeRole;
  year?: number | undefined;
  /** Gets an A–Z card and page of its own in this category, though no guest has dropped it yet (Lisa, 27 Nov 2026, Dean
   *  Johnson: "each item needs a page"). Its cover and story go in work-covers.json and item-stories.ts like any work. */
  card?: "Music" | "Film" | "TV" | "Event";
  /** Where the work itself lives (the article, the newsletter, the talk): a click on its stamp opens it there instead of
   *  a page of our own (Lisa, 13 Dec 2026, Elyssa Maxx Goodman: "find links to her work so we don't create extra pages"). */
  url?: string;
};

export const OTHER_WORKS: Record<string, OtherWork[]> = {
  // In memoriam roll-out catch-up, run 8 (26 Dec 2026; SEO pace: a work page only with a real story): the work of Gladys
  // Bentley, Martin Burgoyne, Tennessee Williams and Bettie Page. Facts: Wikipedia (Gladys Bentley, its discography; Martin
  // Burgoyne, its credits; Tennessee Williams; Bettie Page), read 26 Dec 2026. Jeffrey Strouth's American Fabulous is in
  // MADE_BY. Designed covers where there is no free picture. Titles carry the artist where a bare title is too common.
  "Gladys Bentley": [
    { title: "Worried Blues", kind: "Music", role: "Her first Okeh record, with J. C. Johnson on piano", year: 1928 },
    { title: "How Long, How Long Blues", kind: "Music", role: "Recorded it for Okeh", year: 1928 },
    { title: "Wild Geese Blues", kind: "Music", role: "Recorded it with Eddie Lang on guitar", year: 1928 },
    { title: "Washboards Get Together", kind: "Music", role: "Scat-sang it with the Washboard Serenaders, for Victor", year: 1930 },
    { title: "You Bet Your Life", kind: "TV", role: "Sang Them There Eyes for Groucho Marx", year: 1958 },
    { title: "Twilight for Gladys Bentley", kind: "Music", role: "About her: Shirlette Ammons's album", year: 2016 },
  ],
  "Martin Burgoyne": [
    { title: "It's Alright – NV", kind: "Music", role: "Art concept for the Sire single", year: 1983 },
    { title: "Wotupski!?! – Jellybean", kind: "Music", role: "Designed the record", year: 1984 },
    { title: "The Mexican – Jellybean", kind: "Music", role: "Designed the single", year: 1984 },
    { title: "Hand to Mouth – General Public", kind: "Music", role: "Drew the cover", year: 1986 },
    { title: "Live to Tell – Madonna", kind: "Music", role: "Madonna dedicated it to him at Madison Square Garden in 1987", year: 1986 },
    { title: "In This Life – Madonna", kind: "Music", role: "About him, on her album Erotica", year: 1992 },
  ],
  "Tennessee Williams": [
    { title: "The Glass Menagerie", kind: "Play", role: "Wrote it: his first hit, on Broadway in 1945", year: 1944 },
    { title: "A Streetcar Named Desire", kind: "Play", role: "Wrote it: his first Pulitzer Prize", year: 1947 },
    { title: "The Rose Tattoo", kind: "Play", role: "Wrote it: a Tony for best play", year: 1951 },
    { title: "Cat on a Hot Tin Roof – the play", kind: "Play", role: "Wrote it: his second Pulitzer Prize", year: 1955 },
    { title: "Sweet Bird of Youth", kind: "Play", role: "Wrote it", year: 1959 },
    { title: "The Night of the Iguana", kind: "Play", role: "Wrote it", year: 1961 },
    { title: "Small Craft Warnings", kind: "Play", role: "Wrote it; Candy Darling was in the cast", year: 1972 },
    { title: "Memoirs – Tennessee Williams", kind: "Book", role: "His memoir", year: 1975 },
  ],
  "Bettie Page": [
    { title: "The Jackie Gleason Show", kind: "TV", role: "On it, after acting classes at the Herbert Berghof Studio" },
    { title: "Time Is a Thief", kind: "Play", role: "Acted in it, Off-Broadway" },
    { title: "The Rocketeer", kind: "Book", role: "Dave Stevens drew the hero's girlfriend after her", year: 1982 },
    { title: "Bettie Page: The Life of a Pin-Up Legend", kind: "Book", role: "About her, by Karen Essex and James L. Swanson", year: 1996 },
    { title: "The Notorious Bettie Page", kind: "Film", role: "About her, with Gretchen Mol", year: 2005 },
    { title: "Bettie Page Reveals All", kind: "Film", role: "Mark Mori's documentary, in her own voice", year: 2012 },
  ],
  // Sharon Needles's page (Lisa, 25 Dec 2026: "Full Sharon oage"): her three albums. Facts: Wikipedia "Sharon Needles" and
  // "PG-13 (album)", read 25 Dec 2026. Hail Satan! is her song card (works.ts matches it); Drag Race is in MADE_BY.
  "Sharon Needles": [
    { title: "PG-13", kind: "Music", role: "Her first album, with Hail Satan! featuring Jayne County", year: 2013 },
    { title: "Taxidermy", kind: "Music", role: "Her second album, out on Halloween, with Dracula", year: 2015 },
    { title: "Battle Axe", kind: "Music", role: "Her third album", year: 2017 },
  ],
  // In memoriam roll-out catch-up, run 7 (25 Dec 2026; SEO pace: a work page only with a real story): the work of Lou
  // Maletta, Carrie Donovan, Eartha Kitt, Elizabeth Taylor and Eugenia Sheppard. Facts: Wikipedia (Lou Maletta; Gay Cable
  // Network; Carrie Donovan; Eartha Kitt; Elizabeth Taylor; Eugenia Sheppard). Designed covers where there is no free picture.
  "Lou Maletta": [
    { title: "Gay Cable Network", kind: "TV", role: "Founded it, on Manhattan Cable", year: 1982, card: "TV" },
    { title: "GCN at the party conventions", kind: "TV", role: "Filmed the Democratic and Republican conventions, 1984 to 2000", year: 1984 },
    { title: "Out in the 90's", kind: "TV", role: "On his network: a GLAAD Media Award", year: 1990 },
  ],
  "Carrie Donovan": [
    { title: "Old Navy commercials", kind: "TV", role: "The face of them in her big black glasses: \"Fabulous!\"" },
  ],
  "Eartha Kitt": [
    { title: "New Faces of 1952", kind: "Play", role: "On Broadway, then in the 1954 film", year: 1952 },
    { title: "C'est si bon", kind: "Music", role: "Recorded it", year: 1953 },
    { title: "Santa Baby", kind: "Music", role: "Recorded it", year: 1953 },
    { title: "Thursday's Child", kind: "Book", role: "Her autobiography; Bowie named a song after it", year: 1956 },
    { title: "Batman – the TV series", kind: "TV", role: "Played Catwoman in its third season", year: 1967 },
    { title: "Timbuktu!", kind: "Play", role: "On Broadway: a Tony nomination", year: 1978 },
    { title: "Where Is My Man", kind: "Music", role: "Her disco single: her first gold record", year: 1983, card: "Music" },
    { title: "The Emperor's New Groove", kind: "Film", role: "The voice of Yzma", year: 2000 },
  ],
  "Elizabeth Taylor": [
    { title: "National Velvet", kind: "Film", role: "Starred in it, at twelve", year: 1944 },
    { title: "Cat on a Hot Tin Roof", kind: "Film", role: "Played Maggie, from Tennessee Williams's play", year: 1958 },
    { title: "Cleopatra", kind: "Film", role: "Played Cleopatra, with Richard Burton", year: 1963 },
    { title: "Who's Afraid of Virginia Woolf?", kind: "Film", role: "Her second Oscar, with Richard Burton", year: 1966 },
    { title: "amfAR", kind: "Event", role: "Co-founded the American Foundation for AIDS Research", year: 1985 },
    { title: "White Diamonds", kind: "Fashion", role: "Her perfume, with Elizabeth Arden", year: 1991 },
    { title: "The Elizabeth Taylor AIDS Foundation", kind: "Event", role: "Founded it", year: 1991 },
  ],
  "Eugenia Sheppard": [
    { title: "Inside Fashion", kind: "Column", role: "Her syndicated column, in some 80 papers" },
    { title: "Crystal Clear", kind: "Book", role: "A fashion-world novel, written with Earl Blackwell", year: 1978 },
    { title: "Skyrocket", kind: "Book", role: "Their second novel, with Earl Blackwell", year: 1980 },
    { title: "The Eugenia Sheppard Award", kind: "Event", role: "The CFDA's journalism award, named for her", year: 1987 },
  ],
  // In memoriam roll-out catch-up, run 6 (24 Dec 2026; SEO pace: a work page only with a real story): the work of Anthony
  // Perkins, Billie Holiday, Jackie Kennedy Onassis, Janis Joplin and Karl Lagerfeld. Facts: Wikipedia (Anthony Perkins;
  // Billie Holiday; A Tour of the White House with Mrs. John F. Kennedy; Jacqueline Kennedy Onassis: Viking, Doubleday,
  // Moonwalk; Janis Joplin; Pearl (Janis Joplin album); Karl Lagerfeld: Fendi, H&M, Lagerfeld Confidential,
  // The Little Black Jacket, A Line of Beauty). Designed covers where there is no free picture of the real one.
  "Anthony Perkins": [
    { title: "Friendly Persuasion", kind: "Film", role: "His first big film role: an Oscar nomination", year: 1956 },
    { title: "Look Homeward, Angel", kind: "Play", role: "On Broadway: a Tony nomination", year: 1957 },
    { title: "Psycho", kind: "Film", role: "Played Norman Bates for Alfred Hitchcock", year: 1960 },
    { title: "Goodbye Again", kind: "Film", role: "Best Actor at Cannes, with Ingrid Bergman", year: 1961 },
    { title: "The Trial", kind: "Film", role: "Played Josef K. for Orson Welles", year: 1962 },
    { title: "Psycho III", kind: "Film", role: "Directed it, and played Norman again", year: 1986 },
  ],
  "Billie Holiday": [
    { title: "Strange Fruit", kind: "Music", role: "Recorded it for Commodore", year: 1939 },
    { title: "God Bless the Child", kind: "Music", role: "Wrote it with Arthur Herzog Jr.", year: 1941 },
    { title: "Lady Sings the Blues – the autobiography", kind: "Book", role: "Her autobiography, written with William Dufty", year: 1956 },
    { title: "The Sound of Jazz", kind: "TV", role: "Sang Fine and Mellow with Lester Young, on CBS", year: 1957 },
  ],
  "Jacqueline Kennedy Onassis": [
    { title: "A Tour of the White House with Mrs. John F. Kennedy", kind: "TV", role: "Showed the restored White House on television: an Emmy Trustees Award", year: 1962, card: "TV" },
    { title: "Moonwalk", kind: "Book", role: "Edited it at Doubleday: Michael Jackson's memoir", year: 1988 },
    { title: "Jackie (2016)", kind: "Film", role: "About her, with Natalie Portman, by Pablo Larraín", year: 2016 },
  ],
  "Janis Joplin": [
    { title: "Cheap Thrills", kind: "Music", role: "Sang it with Big Brother and the Holding Company", year: 1968 },
    { title: "I Got Dem Ol' Kozmic Blues Again Mama!", kind: "Music", role: "Her first solo album", year: 1969 },
    { title: "Pearl – Janis Joplin", kind: "Music", role: "Her last album: number one for nine weeks", year: 1971, card: "Music" },
    { title: "Janis: Little Girl Blue", kind: "Film", role: "About her, by Amy Berg", year: 2015 },
  ],
  "Karl Lagerfeld": [
    { title: "Fendi", kind: "Fashion", role: "Designed for Fendi from 1965 until his death", year: 1965 },
    { title: "Karl Lagerfeld for H&M", kind: "Fashion", role: "The first designer collection H&M ever made", year: 2004 },
    { title: "Lagerfeld Confidential", kind: "Film", role: "About him, by Rodolphe Marconi", year: 2007 },
    { title: "The Little Black Jacket", kind: "Book", role: "Photographed it: 113 portraits in Chanel's jacket", year: 2012 },
    { title: "Karl Lagerfeld: A Line of Beauty", kind: "Event", role: "About him: the Met's Costume Institute show", year: 2023 },
  ],
  // Ingrid Superstar's page (Lisa, 23 Dec 2026, decision card: "Build it and add her films"): her Warhol films and her
  // own writing. Facts: Wikipedia "Ingrid Superstar", "Bike Boy", "I, a Man", "Four Stars (1967 film)" and "San Diego Surf (film)",
  // read 23 Dec 2026. Designed covers: no free picture of the real posters. Chelsea Girls shares Brigid Berlin's tile.
  "Ingrid Superstar": [
    { title: "Hedy", kind: "Film", role: "A shopgirl in Warhol's film, poisoned by Mario Montez", year: 1966 },
    { title: "Movie Party at the Factory: A Trip & Half", kind: "Book", role: "Her unpublished account of a film night at the Factory, 26 March", year: 1966 },
    { title: "Chelsea Girls", kind: "Film", role: "In six of the twelve reels of Warhol's film", year: 1966 },
    { title: "Exploding Plastic Inevitable", kind: "Event", role: "On stage with the Velvet Underground and Nico", year: 1966 },
    { title: "Since", kind: "Film", role: "Played Lady Bird Johnson, with Ondine as the President", year: 1966 },
    { title: "Four Stars (****)", kind: "Film", role: "Her reel with Ondine, in Warhol's 25-hour film", year: 1967 },
    { title: "I, a Man", kind: "Film", role: "In Warhol's film, with Tom Baker", year: 1967 },
    { title: "Bike Boy", kind: "Film", role: "One of the older women, with Viva", year: 1967 },
    { title: "San Diego Surf", kind: "Film", role: "Played the daughter of Taylor Mead and Viva; first shown in 2012", year: 1968 },
  ],
  // In memoriam roll-out catch-up, run 5 (23 Dec 2026; SEO pace: a work page only with a real story): the work of Tina Turner,
  // Brigid Berlin, Ethel Merman and Jayne Mansfield. Facts: Wikipedia (Tina Turner, Private Dancer, River Deep – Mountain High,
  // Tina (2021 film), Tina: The Tina Turner Musical; Brigid Berlin; Ethel Merman, The Ethel Merman Disco Album, Call Me Madam;
  // Jayne Mansfield, Will Success Spoil Rock Hunter?, The Wayward Bus). Designed covers: no free picture of the real ones.
  "Tina Turner": [
    { title: "River Deep – Mountain High", kind: "Music", role: "Sang it with Ike, produced by Phil Spector", year: 1966 },
    { title: "Private Dancer", kind: "Music", role: "Her comeback album, on Capitol", year: 1984, card: "Music" },
    { title: "I, Tina", kind: "Book", role: "Her autobiography, written with Kurt Loder", year: 1986 },
    { title: "Tina: The Tina Turner Musical", kind: "Play", role: "About her; opened in London's West End", year: 2018 },
    { title: "TINA – the HBO documentary", kind: "Film", role: "About her, by Dan Lindsay and T. J. Martin", year: 2021 },
  ],
  "Brigid Berlin": [
    { title: "Chelsea Girls", kind: "Film", role: "In Andy Warhol's film, as the Duchess", year: 1966 },
    { title: "Pie in the Sky: The Brigid Berlin Story", kind: "Film", role: "About her, by Vincent Fremont and Shelly Dunn Fremont", year: 2000 },
    { title: "Brigid Berlin: Polaroids", kind: "Book", role: "Her Polaroids of the Factory years, collected", year: 2015 },
  ],
  "Ethel Merman": [
    { title: "Anything Goes", kind: "Play", role: "Played Reno Sweeney on Broadway", year: 1934 },
    { title: "Annie Get Your Gun", kind: "Play", role: "Played Annie Oakley on Broadway", year: 1946 },
    { title: "Call Me Madam", kind: "Play", role: "Played Sally Adams: a Tony Award, and the 1953 film", year: 1950 },
    { title: "Gypsy: A Musical Fable", kind: "Play", role: "Created Rose on Broadway", year: 1959 },
    { title: "The Ethel Merman Disco Album", kind: "Music", role: "Her disco album, at 71", year: 1979, card: "Music" },
  ],
  "Jayne Mansfield": [
    { title: "Will Success Spoil Rock Hunter?", kind: "Film", role: "Played Rita Marlowe, first on Broadway", year: 1957 },
    { title: "The Wayward Bus", kind: "Film", role: "Golden Globe, New Star of the Year", year: 1957 },
    { title: "Shakespeare, Tchaikovsky & Me", kind: "Music", role: "Read love poems over Tchaikovsky", year: 1964 },
  ],
  // In memoriam roll-out catch-up, run 4 (Lisa 19 Dec 2026; SEO pace 20 Dec: a work page only with a real story): the work of
  // Joan Rivers, Quentin Crisp, Diana Mitford, Gala Dalí and Fred Rothbell-Mista. Facts: Wikipedia (Joan Rivers, Rabbit Test
  // (film), Quentin Crisp, Englishman in New York, Diana Mitford, Gala Dalí) and EV Grieve (5 Mar 2013: the Apocalypse Lounge
  // on East 3rd Street, 2004-2007). Paintings of Gala are still under copyright, so designed covers.
  "Joan Rivers": [
    { title: "Rabbit Test", kind: "Film", role: "Wrote and directed it; Billy Crystal's first film", year: 1978, card: "Film" },
    { title: "What Becomes a Semi-Legend Most?", kind: "Music", role: "Her comedy album: a Grammy nomination", year: 1983 },
    { title: "Enter Talking", kind: "Book", role: "Wrote it, her memoir", year: 1986 },
    { title: "The Late Show Starring Joan Rivers", kind: "TV", role: "Hosted it on Fox", year: 1986 },
    { title: "Joan Rivers: A Piece of Work", kind: "Film", role: "About her; opened at Sundance", year: 2010 },
    { title: "Diary of a Mad Diva", kind: "Book", role: "Wrote it; the audiobook won a Grammy after her death", year: 2014 },
  ],
  "Quentin Crisp": [
    { title: "An Evening with Quentin Crisp", kind: "Play", role: "The one-man show, from London to New York", year: 1978 },
    { title: "How to Become a Virgin", kind: "Book", role: "Wrote it, about the fame The Naked Civil Servant brought", year: 1981 },
    { title: "Sting – 'Englishman in New York'", kind: "Music", role: "Sting wrote it about Quentin, who is in the video", year: 1987, card: "Music" },
    { title: "Resident Alien", kind: "Film", role: "Quentin's New York, with Quentin as Quentin", year: 1990 },
    { title: "Alternative Christmas Message", kind: "TV", role: "Gave Channel 4's first one", year: 1993 },
    { title: "Resident Alien: The New York Diaries", kind: "Book", role: "Wrote it: the diaries of 1990–94", year: 1996 },
  ],
  "Diana Mitford": [
    { title: "A Life of Contrasts", kind: "Book", role: "Wrote it, her autobiography", year: 1977 },
    { title: "Loved Ones", kind: "Book", role: "Wrote it: pen portraits of family and friends, Evelyn Waugh among them", year: 1985 },
    { title: "Evening Standard book reviews", kind: "Column", role: "Its lead book reviewer, in her eighties" },
    { title: "The Pursuit of Laughter", kind: "Book", role: "Her letters, articles and reviews, collected", year: 2008 },
  ],
  "Gala Dalí": [
    { title: "Gala Éluard", kind: "Art", role: "Max Ernst painted her", year: 1924 },
    { title: "Portrait of Galarina", kind: "Art", role: "Dalí painted her", year: 1945 },
    { title: "The Madonna of Port Lligat", kind: "Art", role: "Dalí painted her as the Madonna", year: 1949 },
    { title: "Galatea of the Spheres", kind: "Art", role: "Dalí painted her face as spheres", year: 1952 },
  ],
  "Fred Rothbell-Mista": [
    { title: "Rocco Primavera and the New Jersey Nightingales", kind: "Music", role: "Sang as Rocco Primavera, with Tish & Snooky" },
    { title: "Apocalypse Lounge", kind: "Place", role: "Opened it, on East 3rd Street", year: 2004 },
  ],
  // Story-name pages batch 9, 21 Dec 2026: work their pages name that has no page yet. Facts: Wikipedia (Tamra Davis; Jeffrey
  // Wright). Tiles only, no new work pages (SEO pace, Lisa 20 Dec 2026: a work page needs real text of its own). Designed covers.
  "Tamra Davis": [
    { title: "Sonic Youth – Kool Thing", kind: "Music", role: "Directed the video", year: 1990 },
    { title: "Guncrazy", kind: "Film", role: "Her first feature, with Drew Barrymore", year: 1992 },
    { title: "Billy Madison", kind: "Film", role: "Directed it, with Adam Sandler", year: 1995 },
    { title: "Make Me Something Good to Eat", kind: "Book", role: "Her vegetarian cookbook", year: 2009 },
  ],
  "Jeffrey Wright": [
    { title: "Angels in America", kind: "Play", role: "Played Belize on Broadway: a Tony", year: 1993 },
    { title: "Westworld", kind: "TV", role: "Played Bernard Lowe", year: 2016 },
    { title: "American Fiction", kind: "Film", role: "Played Monk Ellison: an Oscar nomination", year: 2023 },
  ],
  // In memoriam roll-out catch-up, run 3 (Lisa 19 Dec 2026; SEO pace 20 Dec: a work page only with a real story):
  // sourced works of In memoriam batch 3. Wikipedia (each work's own article and the person's).
  "Roy Cohn": [
    { title: "Army–McCarthy hearings", kind: "TV", role: "Chief counsel to Senator Joseph McCarthy; the hearings ran live on television", year: 1954 },
    { title: "Angels in America", kind: "Play", role: "About him: Tony Kushner made him a character in his play", year: 1991 },
    { title: "Where's My Roy Cohn?", kind: "Film", role: "About him: Matt Tyrnauer's documentary", year: 2019 },
    { title: "Bully. Coward. Victim. The Story of Roy Cohn", kind: "Film", role: "About him: Ivy Meeropol's documentary for HBO", year: 2019 },
  ],
  "Marilyn Monroe": [
    { title: "Gentlemen Prefer Blondes", kind: "Film", role: "Played Lorelei Lee and sang Diamonds Are a Girl's Best Friend", year: 1953, card: "Film" },
    { title: "The Seven Year Itch", kind: "Film", role: "Played The Girl, over the subway grate", year: 1955 },
    { title: "The Misfits", kind: "Film", role: "Played Roslyn, written for her by Arthur Miller", year: 1961 },
    { title: "Happy Birthday, Mr. President", kind: "Event", role: "Sang it to John F. Kennedy at Madison Square Garden", year: 1962 },
  ],
  "Lou Reed": [
    { title: "Transformer", kind: "Music", role: "Wrote and sang it; produced by David Bowie and Mick Ronson", year: 1972, card: "Music" },
    { title: "New York – Lou Reed", kind: "Music", role: "Wrote and sang it", year: 1989 },
    { title: "Songs for Drella", kind: "Music", role: "Made it with John Cale, for Andy Warhol", year: 1990 },
  ],
  "Michael Hutchence": [
    { title: "Dogs in Space", kind: "Film", role: "Played Sam, the lead, in Richard Lowenstein's film", year: 1986, card: "Film" },
    { title: "Max Q", kind: "Music", role: "Made it with Ollie Olsen", year: 1989 },
  ],
  "Ray Bourbon": [
    { title: "Hip Zip Hooray", kind: "Film", role: "In it", year: 1933 },
    { title: "Boys Will Be Girls", kind: "Play", role: "Starred in it, at Tait's Café in San Francisco", year: 1933 },
    { title: "Catherine Was Great", kind: "Play", role: "In Mae West's Broadway show", year: 1944 },
    { title: "Hilarity from Hollywood", kind: "Music", role: "Made it, a record of their act" },
  ],
  // Story-name pages batch 8, 20 Dec 2026 (full roll-out at creation, Lisa 19 Dec 2026): work their pages name that has no
  // page yet. Facts: Wikipedia (Desi Arnaz; Too Many Girls (film); Ileana Sonnabend; Bruno Bischofberger; Vito Acconci; Dennis
  // Oppenheim; Shirin Neshat; Women Without Men (film); Land of Dreams (2021 film)). Designed covers: no free picture of the real ones.
  "Desi Arnaz": [
    { title: "Too Many Girls", kind: "Film", role: "Played Manuelito; met Lucille Ball making it", year: 1940, card: "Film" },
    { title: "Desi Arnaz – Babalu", kind: "Music", role: "His song, with his orchestra" },
    { title: "A Book", kind: "Book", role: "His memoir", year: 1976 },
  ],
  "Ileana Sonnabend": [
    { title: "Ileana Sonnabend: An Italian Portrait", kind: "Event", role: "Her collection, at the Peggy Guggenheim Collection in Venice", year: 2011, card: "Event" },
    { title: "Ileana Sonnabend: Ambassador for the New", kind: "Event", role: "About her, at MoMA", year: 2013 },
  ],
  "Bruno Bischofberger": [
    { title: "Warhol and Basquiat: the collaborations", kind: "Art", role: "Set them up: the two painting together, some with Francesco Clemente", year: 1984 },
  ],
  "Vito Acconci": [
    { title: "0 to 9", kind: "Magazine", role: "Edited it with Bernadette Mayer", year: 1967 },
    { title: "Following Piece", kind: "Art", role: "Followed strangers through New York", year: 1969 },
    { title: "Murinsel", kind: "Art", role: "A steel island in the Mur at Graz, with Acconci Studio", year: 2003 },
  ],
  "Dennis Oppenheim": [
    { title: "Reading Position for Second Degree Burn", kind: "Art", role: "A day in the sun with a book on his chest", year: 1970 },
    { title: "Device to Root Out Evil", kind: "Art", role: "A church stood on its steeple, at the Venice Biennale", year: 1997 },
  ],
  "Shirin Neshat": [
    { title: "Women of Allah", kind: "Photo", role: "Her photographs", year: 1993 },
    { title: "Turbulent", kind: "Art", role: "Her two-screen video; an award at the Venice Biennale", year: 1998 },
    { title: "Women Without Men", kind: "Film", role: "Directed it: the Silver Lion in Venice", year: 2009, card: "Film" },
    { title: "Land of Dreams", kind: "Film", role: "Directed it with Shoja Azari", year: 2021, card: "Film" },
  ],
  // In memoriam roll-out catch-up, run 2 (Lisa 19 Dec 2026): sourced works of In memoriam batch 2. Wikipedia (each work's
  // own article and the person's); Tina L'Hotsky: Wikipedia + IMDb (The Loveless, 1981, as Sportster Debbie).
  "Isabella Blow": [
    { title: "Alexander McQueen's graduate collection", kind: "Fashion", role: "Bought all of it, for £5,000 paid off weekly, and launched him", year: 1992 },
  ],
  "William S. Burroughs": [
    { title: "Naked Lunch", kind: "Book", role: "Wrote it", year: 1959 },
    { title: "Queer", kind: "Book", role: "Wrote it in the 1950s; out in 1985", year: 1985 },
    { title: "The Black Rider", kind: "Music", role: "Wrote the words of the stage musical; Tom Waits the songs, Robert Wilson the staging", year: 1990, card: "Music" },
  ],
  "Man Ray": [
    { title: "Le Retour à la raison", kind: "Film", role: "Made it, his first film", year: 1923, card: "Film" },
    { title: "Le Violon d'Ingres", kind: "Photo", role: "Took it: Kiki de Montparnasse's back as a violin", year: 1924 },
    { title: "Emak-Bakia", kind: "Film", role: "Made it", year: 1926, card: "Film" },
    { title: "Noire et blanche", kind: "Photo", role: "Took it, with Kiki", year: 1926 },
    // Lisa, 20 Dec 2026: "can we add photos or any kind of work to his page". His photographs and objects with a free
    // picture on Wikimedia Commons (public domain), facts from Wikipedia (Man Ray; Cadeau; Rrose Sélavy; Barbette).
    { title: "Rrose Sélavy", kind: "Photo", role: "Took it: Marcel Duchamp as his female alter ego", year: 1921 },
    { title: "Cadeau (Gift)", kind: "Art", role: "Made it: a flatiron with a row of tacks glued to its sole", year: 1921 },
    { title: "Champs délicieux", kind: "Photo", role: "Made it: an album of rayographs, photographs made without a camera", year: 1922 },
    { title: "Gertrude Stein and Alice B. Toklas", kind: "Photo", role: "Took it, at 27 rue de Fleurus in Paris", year: 1922 },
    { title: "James Joyce", kind: "Photo", role: "Took his portrait in Paris", year: 1922 },
    { title: "Barbette", kind: "Photo", role: "Took it: the Texas-born trapeze artist who performed in drag in Paris", year: 1925 },
    { title: "Erik Satie", kind: "Photo", role: "Took his portrait" },
  ],
  "Taylor Mead": [
    { title: "The Flower Thief", kind: "Film", role: "Starred in Ron Rice's film", year: 1960, card: "Film" },
    { title: "Tarzan and Jane Regained... Sort Of", kind: "Film", role: "Played Tarzan, for Andy Warhol", year: 1964, card: "Film" },
    { title: "Lonesome Cowboys", kind: "Film", role: "In Andy Warhol's film", year: 1968, card: "Film" },
    { title: "Coffee and Cigarettes", kind: "Film", role: "In Jim Jarmusch's last story, Champagne, with Bill Rice", year: 2003, card: "Film" },
  ],
  "Tina L'Hotsky": [
    { title: "The Loveless", kind: "Film", role: "Played Sportster Debbie, in Kathryn Bigelow's first feature", year: 1981, card: "Film" },
  ],
  "Julian Eltinge": [
    { title: "The Fascinating Widow", kind: "Play", role: "Starred in it on Broadway", year: 1911 },
    { title: "Eltinge Theatre", kind: "Place", role: "Named for him, on 42nd Street", year: 1912 },
    { title: "The Countess Charming", kind: "Film", role: "Starred in it, his first feature", year: 1917, card: "Film" },
    { title: "Madame Behave", kind: "Film", role: "Starred in it", year: 1925, card: "Film" },
  ],
  "John Lennon": [
    { title: "Plastic Ono Band – 'Give Peace a Chance'", kind: "Music", role: "Wrote and sang it, at the Montreal bed-in", year: 1969, card: "Music" },
    { title: "John Lennon – 'Imagine'", kind: "Music", role: "Wrote and sang it", year: 1971, card: "Music" },
    { title: "John Lennon – '(Just Like) Starting Over'", kind: "Music", role: "Wrote and sang it, on Double Fantasy", year: 1980, card: "Music" },
  ],
  // In memoriam story-name pages, roll-out catch-up 19 Dec 2026 (Lisa 19 Dec 2026: the roll-out for every new page): work
  // their pages name that has no page yet. Facts: Wikipedia (Olivier Coquelin; The Blank Generation (1976 film); The Foreigner
  // (1978 film); Anne Klein; Battle of Versailles fashion show; Arthur Rimbaud; All That Jazz (film); Pippin (musical); C. Z.
  // Guest; Henry Geldzahler and Christopher Scott; Helmut Newton; The Honeymooners; The Hustler (film); Smokey and the Bandit;
  // Jean Stein; More Songs About Buildings and Food; Jimmy DeSana; Jonathan Larson; Kathy Acker; Max Ernst; Michael Todd;
  // Around the World in 80 Days (1956 film); Norton Simon). Designed covers where no free picture of the real one was found.
  "Olivier Coquelin": [
    { title: "Cheetah", kind: "Club", role: "Opened it: three floors on Broadway, with Borden Stevenson", year: 1966 },
    { title: "Hippopotamus", kind: "Club", role: "Opened it on East 54th Street", year: 1970 },
  ],
  "Amos Poe": [
    { title: "The Blank Generation", kind: "Film", role: "Made it with Ivan Kral", year: 1976, card: "Film" },
    { title: "The Foreigner (1978 film)", kind: "Film", role: "Wrote and directed it", year: 1978, card: "Film" },
    { title: "Subway Riders", kind: "Film", role: "Wrote and directed it", year: 1981 },
  ],
  "Anne Klein": [
    { title: "Anne Klein & Company", kind: "Fashion", role: "Founded it with Gunther Oppenheim", year: 1968 },
    { title: "Battle of Versailles", kind: "Event", role: "One of the five American designers in the show", year: 1973, card: "Event" },
  ],
  "Arthur Rimbaud": [
    { title: "A Season in Hell", kind: "Book", role: "Wrote it; printed in Brussels", year: 1873 },
    { title: "Illuminations", kind: "Book", role: "Wrote them before he stopped writing; out in 1886", year: 1886 },
  ],
  "Bob Fosse": [
    { title: "Pippin", kind: "Play", role: "Directed and choreographed it: two Tonys", year: 1972 },
    { title: "All That Jazz", kind: "Film", role: "Directed and co-wrote it", year: 1979, card: "Film" },
  ],
  "C. Z. Guest": [
    { title: "First Garden", kind: "Book", role: "Wrote it; drawings by Cecil Beaton", year: 1976 },
    { title: "C. Z. Guest: American Style Icon", kind: "Book", role: "About her, by Susanna Salk", year: 2013 },
  ],
  "Christopher Scott": [
    { title: "Henry Geldzahler and Christopher Scott", kind: "Art", role: "Stands in it, by David Hockney", year: 1969 },
  ],
  "Helmut Newton": [
    { title: "White Women", kind: "Book", role: "His first book of photographs", year: 1976 },
    { title: "Helmut Newton: The Bad and the Beautiful", kind: "Film", role: "About him, by Gero von Boehm", year: 2020, card: "Film" },
  ],
  "Jackie Gleason": [
    { title: "The Honeymooners", kind: "TV", role: "Created it and played Ralph Kramden", year: 1955, card: "TV" },
    { title: "The Hustler (1961 film)", kind: "Film", role: "Played Minnesota Fats", year: 1961, card: "Film" },
    { title: "Smokey and the Bandit", kind: "Film", role: "Played Sheriff Buford T. Justice", year: 1977, card: "Film" },
  ],
  "Jean Stein": [
    { title: "American Journey", kind: "Book", role: "Wrote it, with George Plimpton", year: 1970 },
    { title: "Grand Street", kind: "Magazine", role: "Edited it", year: 1990 },
    { title: "West of Eden", kind: "Book", role: "Wrote it", year: 2016 },
  ],
  "Jimmy De Sana": [
    { title: "Talking Heads – More Songs About Buildings and Food", kind: "Music", role: "Shot the cover", year: 1978, card: "Music" },
    { title: "Submission", kind: "Book", role: "His book, introduced by William S. Burroughs", year: 1979 },
  ],
  "Jonathan Larson": [
    { title: "Superbia", kind: "Play", role: "Wrote it; a rock concert at the Village Gate", year: 1989 },
    { title: "tick, tick... BOOM!", kind: "Play", role: "Wrote and performed it", year: 1991 },
    { title: "Rent", kind: "Play", role: "Wrote it: the Pulitzer Prize for Drama", year: 1996 },
  ],
  "Kathy Acker": [
    { title: "Blood and Guts in High School", kind: "Book", role: "Wrote it", year: 1984 },
    { title: "Empire of the Senseless", kind: "Book", role: "Wrote it", year: 1988 },
  ],
  "Max Ernst": [
    { title: "Two Children Are Threatened by a Nightingale", kind: "Art", role: "Painted it; now at MoMA", year: 1924 },
  ],
  "Michael Todd": [
    { title: "The Hot Mikado", kind: "Play", role: "Produced it on Broadway", year: 1939 },
    { title: "Around the World in 80 Days (1956 film)", kind: "Film", role: "Produced it: the Oscar for Best Picture", year: 1956, card: "Film" },
  ],
  "Norton Simon": [
    { title: "Norton Simon Museum", kind: "Place", role: "His collection; the museum took his name", year: 1974 },
  ],
  // In memoriam roll-out catch-up, run 1 (Lisa, 19 Dec 2026: "do the roll out for new people by default. real people and in
  // memoriam"): the work of In memoriam batch 1 that had no tile yet. Facts from Wikipedia (David Bowie, Space Oddity
  // (song), "Heroes" (David Bowie song), Ashes to Ashes (David Bowie song), Michael Jackson, Rock with You, Billie Jean,
  // Thriller (song), Sylvester (singer), Dance (Disco Heat), Do Ya Wanna Funk, Salvador Dalí, Un Chien Andalou, Spellbound
  // (1945 film), The Persistence of Memory, Dalí Theatre-Museum, Federico Fellini, La Strada, Nights of Cabiria, Amarcord,
  // Liberace, Sincerely Yours (film), Behind the Candelabra, Truman Capote, Black and White Ball, Leee Black Childers,
  // Malcolm Forbes) and MoMA's collection page for The Persistence of Memory.
  "David Bowie": [
    { title: "David Bowie – 'Space Oddity'", kind: "Music", role: "Wrote it and sang it", year: 1969, card: "Music" },
    { title: "David Bowie – 'Heroes'", kind: "Music", role: "Wrote it with Brian Eno, sang it", year: 1977, card: "Music" },
    { title: "David Bowie – 'Ashes to Ashes'", kind: "Music", role: "Wrote it and sang it", year: 1980, card: "Music" },
  ],
  "Michael Jackson": [
    { title: "Michael Jackson – 'Rock with You'", kind: "Music", role: "Sang it", year: 1979, card: "Music" },
    { title: "Michael Jackson – 'Billie Jean'", kind: "Music", role: "Wrote it and sang it", year: 1983, card: "Music" },
    { title: "Michael Jackson – 'Thriller'", kind: "Music", role: "Sang it", year: 1983, card: "Music" },
  ],
  // Donna Summer (19 Dec 2026, her In memoriam page): facts from Wikipedia (Love to Love You Baby, I Feel Love, Last Dance,
  // Hot Stuff, No More Tears (Enough Is Enough), She Works Hard for the Money).
  "Donna Summer": [
    { title: "Donna Summer – 'Love to Love You Baby'", kind: "Music", role: "Wrote it with Giorgio Moroder and Pete Bellotte, sang it", year: 1975, card: "Music" },
    { title: "Donna Summer – 'I Feel Love'", kind: "Music", role: "Wrote it with Giorgio Moroder and Pete Bellotte, sang it", year: 1977, card: "Music" },
    { title: "Donna Summer – 'Last Dance'", kind: "Music", role: "Sang it, Paul Jabara wrote it", year: 1978, card: "Music" },
    { title: "Donna Summer – 'Hot Stuff'", kind: "Music", role: "Sang it", year: 1979, card: "Music" },
    { title: "Donna Summer & Barbra Streisand – 'No More Tears (Enough Is Enough)'", kind: "Music", role: "Sang it with Barbra Streisand", year: 1979, card: "Music" },
    { title: "Donna Summer – 'She Works Hard for the Money'", kind: "Music", role: "Wrote it with Michael Omartian, sang it", year: 1983, card: "Music" },
  ],
  Sylvester: [
    { title: "Sylvester – 'Dance (Disco Heat)'", kind: "Music", role: "Sang it", year: 1978, card: "Music" },
    { title: "Patrick Cowley – 'Do Ya Wanna Funk'", kind: "Music", role: "Sang it", year: 1982, card: "Music" },
  ],
  "Salvador Dalí": [
    { title: "Un Chien Andalou", kind: "Film", role: "Made it with Luis Buñuel", year: 1929, card: "Film" },
    { title: "The Persistence of Memory", kind: "Art", role: "Painted it", year: 1931, url: "https://www.moma.org/collection/works/79018" },
    { title: "Spellbound", kind: "Film", role: "Designed the dream sequence, for Alfred Hitchcock", year: 1945, card: "Film" },
    { title: "Dalí Theatre-Museum", kind: "Place", role: "Made it, in his home town Figueres", year: 1974, url: "https://www.salvador-dali.org/en/museums/dali-theatre-museum-in-figueres/" },
  ],
  "Federico Fellini": [
    { title: "La Strada", kind: "Film", role: "Directed it", year: 1954, card: "Film" },
    { title: "Nights of Cabiria", kind: "Film", role: "Directed it", year: 1957, card: "Film" },
    { title: "Amarcord", kind: "Film", role: "Directed it", year: 1973, card: "Film" },
  ],
  Liberace: [
    { title: "The Liberace Show", kind: "TV", role: "His own show", year: 1952, card: "TV" },
    { title: "Sincerely Yours", kind: "Film", role: "Starred in it", year: 1955, card: "Film" },
    { title: "Behind the Candelabra", kind: "Film", role: "About him: Michael Douglas plays him", year: 2013, card: "Film" },
  ],
  "Truman Capote": [
    { title: "Other Voices, Other Rooms", kind: "Book", role: "Wrote it, his first novel", year: 1948 },
    { title: "Breakfast at Tiffany's", kind: "Book", role: "Wrote it", year: 1958 },
    { title: "In Cold Blood", kind: "Book", role: "Wrote it", year: 1966 },
    { title: "Black and White Ball", kind: "Event", role: "Threw it, at the Plaza", year: 1966, card: "Event" },
  ],
  "Leee Black Childers": [
    { title: "Drag Queens, Rent Boys, Pick Pockets, Junkies, Rockstars and Punks", kind: "Book", role: "His photographs", year: 2012 },
  ],
  "Malcolm Forbes": [
    { title: "Forbes", kind: "Magazine", role: "Ran it from 1957, sole control from 1964", year: 1957 },
    { title: "Malcolm Forbes's 70th birthday party", kind: "Event", role: "Threw it, in Tangier", year: 1989, card: "Event" },
  ],
  // Marlene Dietrich's In memoriam page (Lisa, 13 Dec 2026: "special attention on marlene dietrich"): the films and songs her
  // story names, from Wikipedia (Marlene Dietrich, The Blue Angel, Destry Rides Again, Witness for the Prosecution (1957 film),
  // Just a Gigolo (1978 film), Falling in Love Again, Lili Marleen, Marlene (1984 film)). The Blue Angel keeps its German title:
  // "Blue Angel" is already the club card (S02E10). Marlene (1984) gets its card as "Marlene (1984 film)" (Lisa 13 Dec 2026, 👍 on "give it its own film page").
  "Marlene Dietrich": [
    { title: "Der blaue Engel", kind: "Film", role: "Starred in it as Lola Lola", year: 1930, card: "Film" },
    { title: "Marlene Dietrich – 'Falling in Love Again'", kind: "Music", role: "Sang it", year: 1930, card: "Music" },
    { title: "Destry Rides Again", kind: "Film", role: "Starred in it as Frenchy", year: 1939, card: "Film" },
    { title: "Marlene Dietrich – 'Lili Marleen'", kind: "Music", role: "Sang it", year: 1944, card: "Music" },
    { title: "Witness for the Prosecution", kind: "Film", role: "Starred in it as Christine Vole", year: 1957, card: "Film" },
    { title: "Just a Gigolo", kind: "Film", role: "Her last film", year: 1978, card: "Film" },
    { title: "Marlene (1984 film)", kind: "Film", role: "About her: her voice, never her face", year: 1984, card: "Film" },
  ],
  // Ross Bleckner's work (Lisa, 13 Dec 2026: "can you find more work from ross"): his paintings in museum collections, each
  // linking to the museum's own page for it (no page of our own - Lisa, 13 Dec 2026, Elyssa: "find links to her work so we
  // don't create extra pages"), his shows and the film about him. Facts: the museums' collection pages (MoMA 278.1994, Whitney
  // 89.28, SFMOMA 87.93, Jewish Museum 2000-15, National Gallery of Art, The Broad, the Parrish via Google Arts & Culture);
  // Wikipedia (8,122+ As of January 1986); SFMOMA (New Work, 13 April - 12 June 1988, his first solo museum show); Lehmann
  // Maupin and UNODC (Welcome to Gulu, May 2009); Petzel and Capitain Petzel (Mashber 2024, It Used To Be 2025, Octopus 2026);
  // Checkerboard Films (Remember Me, Barbara Wolf, 2000, 54 min). No picture of a painting is free to use (he is a living
  // painter, the museums don't release them), so every painting wears an AFTERPARTY designed cover.
  "Ross Bleckner": [
    { title: "Ross Bleckner at the Guggenheim", kind: "Event", role: "His retrospective, at 45", year: 1995, card: "Event" },
    { title: "Ross Bleckner: Remember Me", kind: "Film", role: "About him", year: 2000, card: "Film" },
    { title: "Bed Flower", kind: "Art", role: "Oil on canvas, The Broad", year: 1985, url: "https://www.thebroad.org/art/ross-bleckner" },
    { title: "8,122+ As of January 1986", kind: "Art", role: "Painted it, for the AIDS dead", year: 1986 },
    { title: "Knights not Nights", kind: "Art", role: "SFMOMA", year: 1987, url: "https://www.sfmoma.org/artwork/87.93/" },
    { title: "Unknown Quantities of Light (Part IV)", kind: "Art", role: "The Broad", year: 1988, url: "https://www.thebroad.org/art/ross-bleckner" },
    { title: "New Work: Ross Bleckner, at SFMOMA", kind: "Event", role: "His first solo museum show", year: 1988, url: "https://www.sfmoma.org/exhibition/new-work-ross-bleckner/" },
    { title: "Count No Count", kind: "Art", role: "Whitney Museum", year: 1989, url: "https://whitney.org/collection/works/7259" },
    // SFMOMA wall label (photo on Wikimedia Commons, GualdimG, CC BY-SA 4.0): "count" = T-cell count; Fisher Collection.
    { title: "Second Count No Count", kind: "Art", role: "SFMOMA, Fisher Collection", year: 1990 },
    { title: "Architecture of the Sky", kind: "Art", role: "Parrish Art Museum", year: 1990, url: "https://artsandculture.google.com/asset/architecture-of-the-sky/awG95uCSATuyHQ" },
    { title: "Double Portrait (Gay Flag)", kind: "Art", role: "The Jewish Museum", year: 1993, url: "https://collections.thejewishmuseum.org/collection/27476-double-portrait-gay-flag" },
    { title: "Blue Dome", kind: "Art", role: "National Gallery of Art", year: 1993, url: "https://www.nga.gov/artworks/171826-blue-dome" },
    { title: "Memorial II", kind: "Art", role: "Museum of Modern Art", year: 1994, url: "https://www.moma.org/collection/works/79377" },
    { title: "Birds Falling", kind: "Art", role: "National Gallery of Art", year: 1995, url: "https://www.nga.gov/artworks/108360-birds-falling" },
    { title: "Welcome to Gulu", kind: "Event", role: "Put it on, for the UN", year: 2009, url: "https://lehmannmaupin.com/exhibitions/welcome-to-gulu/press-release" },
    // Galerie W&K - Wienerroither & Kohlbacher, Palais Schönborn-Batthyány, Vienna, 29 Nov 2018 - 22 Feb 2019 (Commons photo).
    { title: "Ross Bleckner at W&K, Vienna", kind: "Event", role: "His show", year: 2018 },
    { title: "Mashber, at Petzel", kind: "Event", role: "His show", year: 2024, url: "https://www.petzel.com/exhibitions/ross-bleckner3" },
    { title: "It Used To Be, at Capitain Petzel", kind: "Event", role: "His show, Berlin", year: 2025, url: "https://www.capitainpetzel.de/exhibitions/131-ross-bleckner-it-used-to-be/" },
    { title: "Octopus, at Petzel", kind: "Event", role: "His show", year: 2026, url: "https://www.petzel.com/exhibitions/ross-bleckner4" },
  ],
  // Elyssa Maxx Goodman's work beyond Glitter and Concrete (Lisa, 13 Dec 2026, before the outreach email: "does elyssas
  // work show all her work?"): her reading series, newsletter, photography and drag history writing, from her own site
  // elyssamaxxgoodman.com (Writing > Drag, Photography, Reading Series) and missmanhattan.substack.com. Food, travel and
  // personal essays left out. Shown on her page through afterparty-v2-content.ts s04e11 `work`. Every link goes to her
  // own website (Lisa, 13 Dec 2026: "set links to her page"); the newsletter is the Substack her site links to.
  "Elyssa Maxx Goodman": [
    { title: "Miss Manhattan Non-Fiction Reading Series", kind: "Event", role: "Founded and hosts it", year: 2014, url: "https://www.elyssamaxxgoodman.com/miss-manhattan-nonfiction-reading-series" },
    { title: "Miss Manhattan newsletter", kind: "Column", role: "Writes it", url: "https://missmanhattan.substack.com/" },
    { title: "Her photography: drag, dance, fashion, music", kind: "Photo", role: "Took the pictures", url: "https://www.elyssamaxxgoodman.com/photography" },
    { title: "Drag Herstory", kind: "Column", role: "Wrote the series (them.)", url: "https://www.elyssamaxxgoodman.com/writing/drag" },
    { title: "Overlooked No More: Go-won-go Mohawk", kind: "Column", role: "Wrote it (The New York Times)", year: 2024, url: "https://www.elyssamaxxgoodman.com/writing/drag" },
    { title: "Huge archive of drag culture takes on new urgency", kind: "Column", role: "Wrote it (CNN)", year: 2025, url: "https://www.elyssamaxxgoodman.com/writing/drag" },
    { title: "This Designer Created Iconic Costumes for 'Bride of Frankenstein'", kind: "Column", role: "Wrote it (Smithsonian)", url: "https://www.elyssamaxxgoodman.com/writing/fashion-art" },
    { title: "Drag King History of the Village and NYC", kind: "Event", role: "Spoke at it (GVSHP)", year: 2021, url: "https://www.elyssamaxxgoodman.com/writing/drag" },
  ],
  // Living people baseline, run 8 Dec 2026 (daily patch): work their pages now name, sourced from Wikipedia (Rosie
  // O'Donnell: her talk show, The View, Taboo on Broadway; Barbra Streisand: Funny Girl, Live at the Bon Soir, her memoir).
  "Rosie O'Donnell": [
    { title: "The Rosie O'Donnell Show", kind: "TV", role: "Hosted it", year: 1996, card: "TV" },
    { title: "The View", kind: "TV", role: "Moderator", year: 2006, card: "TV" },
    { title: "Taboo the Musical", kind: "Play", role: "Brought it to Broadway", year: 2003, card: "Event" },
  ],
  "Barbra Streisand": [
    { title: "Funny Girl", kind: "Film", role: "Starred in it", year: 1968, card: "Film" },
    { title: "Barbra Streisand – Live at the Bon Soir", kind: "Music", role: "Sang it (recorded 1962)", year: 2022, card: "Music" },
    { title: "My Name Is Barbra", kind: "Book", role: "Wrote it", year: 2023 },
  ],
  // Living people baseline, run 7 Dec 2026 (daily patch): work their pages now name, sourced from Wikipedia (Keoki's
  // discography, Gaultier's film costumes, Cornelia Guest's books, the Mudd Club in Berlin).
  "DJ Keoki": [
    { title: "DJ Keoki – All Mixed Up", kind: "Music", role: "Mixed it", year: 1995, card: "Music" },
    { title: "DJ Keoki – Ego Trip", kind: "Music", role: "Made it", year: 1997, card: "Music" },
    { title: "DJ Keoki – Jealousy", kind: "Music", role: "Made it", year: 2001, card: "Music" },
  ],
  "Jean Paul Gaultier": [{ title: "The Fifth Element", kind: "Film", role: "Designed the costumes", year: 1997, card: "Film" }],
  "Cornelia Guest": [
    { title: "The Debutante's Guide to Life", kind: "Book", role: "Wrote it", year: 1986 },
    { title: "Cornelia Guest's Simple Pleasures", kind: "Book", role: "Wrote it", year: 2012 },
  ],
  "Steve Mass": [{ title: "Mudd Club Berlin", kind: "Club", role: "Opened it", year: 2001 }],
  // Wayne Hollowell's camp cop film: Lahoma in the title role, RuPaul as Gypsy Sanchez (Lisa, 5 Dec 2026, living people baseline).
  // Its own page (rule 6, Lisa 5 Dec 2026: "if page doesn't exist for the item, create one and use the item's baseline"):
  // a film card with its designed poster (work-covers.json) and story + the whole film (item-stories.ts "police-lady").
  "Lahoma van Zandt (John Witherspoon)": [{ title: "Police Lady", kind: "Film", role: "Starred in it", card: "Film" }],
  "Cynthia Heimel": [
    { title: "A Girl's Guide to Chaos", kind: "Play", role: "Wrote it", year: 1986 },
  ],
  "Klaus Nomi": [
    { title: "Klaus Nomi", kind: "Music", role: "Made it", year: 1981 },
    { title: "Simple Man", kind: "Music", role: "Made it", year: 1982 },
  ],
  // Sade's work box (Lisa, 28 Nov 2026: "add libary"): the band's albums her page names. Each got its own page in the living
  // people baseline, run 16 Dec 2026 (rule 6), plus Absolute Beginners (Wikipedia: Sade (singer), the four albums, Absolute
  // Beginners (film)).
  "Sade": [
    { title: "Sade – Diamond Life", kind: "Music", role: "Sang it", year: 1984, card: "Music" },
    { title: "Sade – Promise", kind: "Music", role: "Sang it", year: 1985, card: "Music" },
    { title: "Sade – Love Deluxe", kind: "Music", role: "Sang it", year: 1992, card: "Music" },
    { title: "Sade – Soldier of Love", kind: "Music", role: "Sang it", year: 2010, card: "Music" },
    { title: "Absolute Beginners", kind: "Film", role: "Played Athene Duncannon and sang on the soundtrack", year: 1986, card: "Film" },
  ],
  "Nico": [
    { title: "Chelsea Girl", kind: "Music", role: "Made it", year: 1967 },
    { title: "The Marble Index", kind: "Music", role: "Made it", year: 1968 },
  ],
  "Whitney Houston": [{ title: "Whitney Houston", kind: "Music", role: "Made it", year: 1985 }],
  "Dorian Corey": [{ title: "Call Me MISSter", kind: "Music", role: "On it", year: 1972 }],
  "Jackie Curtis": [{ title: "Glamour, Glory and Gold", kind: "Play", role: "Wrote it", year: 1967 }],
  "Candy Darling": [{ title: "Glamour, Glory and Gold", kind: "Play", role: "Starred in it", year: 1967 }],
  "Ethyl Eichelberger": [{ title: "Leer", kind: "Play", role: "Wrote it", year: 1984 }],
  // Rize gets its page (living people baseline run 10 Dec 2026, rule 6): Wikipedia "Rize (film)".
  "David LaChapelle": [{ title: "Rize", kind: "Film", role: "Directed it", year: 2005, card: "Film" }],
  "Herb Ritts": [
    { title: "Madonna, 'Cherish' video", kind: "Music", role: "Directed it", year: 1989 },
    { title: "Chris Isaak, 'Wicked Game' video", kind: "Music", role: "Directed it", year: 1991 },
  ],
  "Divine": [{ title: "Pink Flamingos", kind: "Film", role: "Starred in it", year: 1972 }],
  "Edith Massey": [
    { title: "Pink Flamingos", kind: "Film", role: "In it", year: 1972 },
    { title: "Polyester", kind: "Film", role: "In it", year: 1981 },
  ],
  "Allan Carr": [{ title: "Grease", kind: "Film", role: "Produced it", year: 1978 }],
  "Pat Ast": [
    { title: "Heat", kind: "Film", role: "In it", year: 1972 },
    { title: "Reform School Girls", kind: "Film", role: "In it", year: 1986 },
  ],
  "Patti Astor": [
    { title: "Unmade Beds", kind: "Film", role: "In it", year: 1976 },
    { title: "Wild Style", kind: "Film", role: "In it", year: 1982 },
  ],
  "Sylvia Miles": [{ title: "Wall Street", kind: "Film", role: "In it", year: 1987 }],
  "Henry Geldzahler": [{ title: "Henry Geldzahler (Warhol film)", kind: "Film", role: "Starred in it", year: 1964 }],
  "Greer Lankton": [{ title: "I'll Be Your Mirror", kind: "Film", role: "In it", year: 1995 }],
  "Octavia St. Laurent": [{ title: "How Do I Look", kind: "Film", role: "Starred in it", year: 2006 }],
  "William A. Henry III": [{ title: "Steam Heat", kind: "Film", role: "Made it", year: 1990 }],
  // Lisa, 28 Nov 2026 (top Google search pages): Howie's records get pages of their own. Facts and sleeves: Discogs.
  "Howie Pyro": [
    { title: "The Blessed – 'Deep Frenzy'", kind: "Music", role: "Played bass", year: 1979, card: "Music" },
    { title: "D Generation", kind: "Music", role: "Started it, played bass", year: 1991, card: "Music" },
    { title: "D Generation – 'No Way Out'", kind: "Music", role: "Played bass", year: 1993, card: "Music" },
    { title: "D Generation – 'Wasted Years'", kind: "Music", role: "Played bass", year: 1993, card: "Music" },
    { title: "D Generation – D Generation", kind: "Music", role: "Played bass, co-wrote songs", year: 1994, card: "Music" },
    { title: "D Generation – No Lunch", kind: "Music", role: "Played bass", year: 1996, card: "Music" },
    { title: "D Generation – Through the Darkness", kind: "Music", role: "Played bass, came up with the cover", year: 1999, card: "Music" },
    { title: "Danzig – Live on the Black Hand Side", kind: "Music", role: "Played bass", year: 2001, card: "Music" },
    { title: "Danzig – 777: I Luciferi", kind: "Music", role: "Played bass", year: 2002, card: "Music" },
  ],
  // Lisa, 27 Nov 2026: "dean's work needs cover designs and each item needs a page". Facts: the records' own sleeves and
  // labels (Discogs), the Velvet Mafia's own site and press list, the film credits (TMDB, IMDb), the NYU Fales Library's
  // Dean Johnson Papers and the flyers his sister Beth keeps (researched 27 Nov 2026).
  // Lisa, 28 Nov 2026: "add a libarry ... box to his page". The documentary gets its own page (Moving Images).
  "Alexander McQueen": [
    { title: "McQueen (2018 film)", kind: "Film", role: "About him", year: 2018, card: "Film" },
    { title: "Alexander McQueen: Savage Beauty", kind: "Book", role: "About him (the Met's exhibition book)", year: 2011 },
    { title: "Cutting Up Rough (BBC, The Works)", kind: "TV", role: "About him", year: 1997 },
  ],
  "Dean Johnson": [
    { title: "Dean and the Weenies – 'Chicken'", kind: "Music", role: "Wrote it, sang it", year: 1987, card: "Music" },
    { title: "Dean and the Weenies – 'F*ck You'", kind: "Music", role: "Wrote it, sang it", year: 1988, card: "Music" },
    { title: "Dean and the Weenies – 'Conventions'", kind: "Music", role: "Sang it", year: 1988, card: "Music" },
    { title: "The Velvet Mafia", kind: "Music", role: "Fronted it", year: 1997, card: "Music" },
    { title: "The Velvet Mafia – We Know Where You Live", kind: "Music", role: "Sang it", year: 1998, card: "Music" },
    { title: "The Velvet Mafia – Cheap But Not Free", kind: "Music", role: "Wrote it, sang it", year: 2004, card: "Music" },
    { title: "Freaks, Glam Gods and Rock Stars", kind: "Film", role: "In it", year: 2001, card: "Film" },
    { title: "The Big Johnson", kind: "Film", role: "About him", year: 2025, card: "Film" },
    { title: "Rock 'n' Roll Fag Bar", kind: "Club", role: "Ran it", year: 1987, card: "Event" },
    { title: "HomoCorps", kind: "Club", role: "Ran it", card: "Event" },
  ],
  // Lisa 22 Nov 2026: fill in the people whose pages had no work yet. Facts: their Wikipedia pages (checked 22 Nov) and
  // the site's own guest and memoriam notes.
  "Jodie Harsh": [{ title: "Jodie Harsh – 'My House'", kind: "Music", role: "Made it", year: 2020 }],
  "Screamin' Rachael Cain": [
    { title: "Screamin' Rachael – 'My Main Man'", kind: "Music", role: "Sang it" },
    { title: "Screamin' Rachael – 'Fun with Bad Boys'", kind: "Music", role: "Sang it", year: 1987 },
    { title: "Z-Factor & Jesse Saunders – 'Fantasy'", kind: "Music", role: "Sang it", year: 1984 }, // S05E09
    { title: "Screamin' Rachael – 'Give Me My Freedom (Murder in Clubland)'", kind: "Music", role: "Sang it" }, // S05E09
    { title: "Screamin' Rachael – 'The Real Thing'", kind: "Music", role: "Sang it" }, // S05E09: video shot at the World
    { title: "Trax Records", kind: "Music", role: "Runs it" },
  ],
  // Living people baseline, run 17 Dec 2026 (rule 6: a work their page names, without a page yet, gets one on its kind's
  // baseline). Facts: Wikipedia (Too Funky; The Super Models; The Puppy Episode; The Ellen DeGeneres Show; Finding Nemo;
  // Francesco Clemente: Hanuman Books with Raymond Foye, 1986-1993; Andre Walker (designer): WilliWear 1989; John Galliano:
  // Les Incroyables, 1984; The Osbournes; Fashion Police; Papa Don't Preach (Kelly Osbourne's 2002 cover); Changes (Black
  // Sabbath song: the 2003 duet); Dream On (Aerosmith song); Walk This Way (Run-DMC, 1986); I Don't Want to Miss a Thing;
  // Never Can Say Goodbye (Gloria Gaynor, 1974); Testimony (Gloria Gaynor album); Something/Anything?; Bat Out of Hell;
  // Skylarking).
  "Linda Evangelista": [
    { title: "George Michael – 'Too Funky'", kind: "Music", role: "On the catwalk in the video, made with Thierry Mugler", year: 1992, card: "Music" },
    { title: "The Super Models", kind: "TV", role: "Tells her story in it, and one of its executive producers", year: 2023, card: "TV" },
  ],
  "Ellen DeGeneres": [
    { title: "The Puppy Episode", kind: "TV", role: "Came out on screen as Ellen Morgan: the first openly gay lead on American network TV", year: 1997, card: "TV" },
    { title: "Finding Nemo", kind: "Film", role: "The voice of Dory, and again in Finding Dory", year: 2003, card: "Film" },
    { title: "The Ellen DeGeneres Show", kind: "TV", role: "Hosted it, 19 seasons, to 2022", year: 2003, card: "TV" },
  ],
  "Francesco Clemente": [
    { title: "Hanuman Books", kind: "Book", role: "Started it with Raymond Foye: 50 small books, printed and sewn by hand in India", year: 1986 },
  ],
  "Andre Walker": [
    { title: "WilliWear", kind: "Fashion", role: "Designed its women's collection", year: 1989 },
  ],
  "John Galliano": [
    { title: "Les Incroyables", kind: "Fashion", role: "His graduate collection at Central Saint Martins, bought whole by Browns", year: 1984 },
  ],
  "Kelly Osbourne": [
    { title: "The Osbournes", kind: "TV", role: "Herself, at home with Ozzy, Sharon and Jack on MTV", year: 2002, card: "TV" },
    { title: "Kelly Osbourne – 'Papa Don't Preach'", kind: "Music", role: "Sang it, her first single", year: 2002, card: "Music" },
    { title: "Ozzy & Kelly Osbourne – 'Changes'", kind: "Music", role: "Sang it with her father: UK number one", year: 2003, card: "Music" },
    { title: "Fashion Police", kind: "TV", role: "On the panel with Joan Rivers, to 2015", year: 2010, card: "TV" },
  ],
  "Steven Tyler": [
    { title: "Aerosmith – 'Dream On'", kind: "Music", role: "Wrote it, sang it and played the keyboards", year: 1973, card: "Music" },
    { title: "Run-DMC – 'Walk This Way'", kind: "Music", role: "Wrote it with Joe Perry; sang it with Run-DMC and broke through the wall in the video", year: 1986, card: "Music" },
    { title: "Aerosmith – 'I Don't Want to Miss a Thing'", kind: "Music", role: "Sang it, for Armageddon, with his daughter Liv in the film", year: 1998, card: "Music" },
  ],
  "Gloria Gaynor": [
    { title: "Gloria Gaynor – 'Never Can Say Goodbye'", kind: "Music", role: "Sang it: number one on the first Billboard disco chart", year: 1974, card: "Music" },
    { title: "Gloria Gaynor – Testimony", kind: "Music", role: "Made it: a Grammy for Best Roots Gospel Album", year: 2019, card: "Music" },
  ],
  "Todd Rundgren": [
    { title: "Todd Rundgren – Something/Anything?", kind: "Music", role: "Made it, playing every instrument on three of its four sides", year: 1972, card: "Music" },
    { title: "Meat Loaf – Bat Out of Hell", kind: "Music", role: "Produced it and played the guitar", year: 1977, card: "Music" },
    { title: "XTC – Skylarking", kind: "Music", role: "Produced it, at his Utopia Sound Studio in Woodstock", year: 1986, card: "Music" },
  ],
  // Living people baseline, run 18 Dec 2026 (the last row; rule 6). Facts: Wikipedia "Serge Becker" (BC in Los Angeles 1989
  // with André Balazs and Bret Witke; Time Café and Fez 1990; List magazine 2000; Volume 2004 with Derek Sanders, Thomas
  // Sandbichler and Jeff Gompertz; La Esquina 2005; The Box 2007 with Simon Hammerstein and Richard Kimmel; Café Select 2008
  // with Oliver Stumm and Dominique Clausen; Miss Lily's 2011, then 7A, Dubai and Negril; Bodega Negra London 2012 with Will
  // Ricker and Eddie Spencer-Churchill, New York 2014, Doha 2019; creative and artistic director of the Museum of Sex 2016-2020;
  // LMNO with Stephen Starr 2021), Chandelier Creative, 10 Oct 2017 (List: lists only, with Lisa Ano and Derek Sanders),
  // Wikipedia "Broken (Nine Inch Nails EP)" + the band's own upload (Pinion and Help Me I Am in Hell "directed by Eric Goode
  // and Serge Becker") and IMVDb (Terrorvision's Oblivion, 1994, directed by Serge Becker and Eric Goode).
  // Story-name pages batch 7, 19 Dec 2026 (full roll-out at creation, Lisa 19 Dec 2026): work their pages name that has no
  // page yet. Facts: Wikipedia (Tom Verlaine; Putti's Pudding; Willi Smith; Ed Koch; Lucille Ball; Wilson Cruz; Michael Chow
  // (restaurateur)). Designed covers: no free picture of the real ones.
  "Tom Verlaine": [
    { title: "Television – Marquee Moon", kind: "Music", role: "Wrote and sang it: the band's first album", year: 1977, card: "Music" },
  ],
  "Vittorio Scarpati": [
    { title: "Putti's Pudding", kind: "Book", role: "His drawings from the hospital bed; Cookie Mueller's words", year: 1989 },
  ],
  "Willi Smith": [
    { title: "WilliWear", kind: "Fashion", role: "Started it with Laurie Mallet and designed it", year: 1976 },
    { title: "Expedition (WilliWear film)", kind: "Film", role: "Made it with Max Vadukul, in Senegal", year: 1985, card: "Film" },
    { title: "School Daze", kind: "Film", role: "Designed the homecoming court's costumes", year: 1988, card: "Film" },
    { title: "Willi Smith: Street Couture", kind: "Event", role: "His first retrospective, at the Cooper Hewitt", year: 2020, card: "Event" },
  ],
  "Ed Koch": [
    { title: "Koch (2012 film)", kind: "Film", role: "About him: it opened the day he died", year: 2012, card: "Film" },
  ],
  "Lucille Ball": [
    { title: "I Love Lucy", kind: "TV", role: "Starred in it as Lucy Ricardo, with Desi Arnaz", year: 1951, card: "TV" },
  ],
  "Wilson Cruz": [
    { title: "My So-Called Life", kind: "TV", role: "Played Rickie Vasquez", year: 1994, card: "TV" },
    { title: "Star Trek: Discovery", kind: "TV", role: "Played Dr. Hugh Culber", year: 2017, card: "TV" },
  ],
  "Michael Chow": [
    { title: "AKA Mr. Chow", kind: "Film", role: "About him", year: 2023, card: "Film" },
  ],
  "Serge Becker": [
    { title: "BC (Los Angeles)", kind: "Club", role: "Designed it with Eric Goode, André Balazs and Bret Witke", year: 1989 },
    { title: "Time Café and Fez", kind: "Place", role: "Designed them with Eric Goode", year: 1990 },
    { title: "Nine Inch Nails – 'Pinion'", kind: "Music", role: "Directed the video with Eric Goode", year: 1992, card: "Music" },
    { title: "Nine Inch Nails – 'Help Me I Am in Hell'", kind: "Music", role: "Directed the video with Eric Goode", year: 1992, card: "Music" },
    { title: "Terrorvision – 'Oblivion'", kind: "Music", role: "Directed the video with Eric Goode", year: 1994, card: "Music" },
    { title: "List (magazine)", kind: "Magazine", role: "Started it with Lisa Ano and Derek Sanders: a magazine of nothing but lists", year: 2000 },
    { title: "Volume (Williamsburg)", kind: "Club", role: "Opened it with Derek Sanders and the artists Thomas Sandbichler and Jeff Gompertz", year: 2004 },
    { title: "La Esquina", kind: "Place", role: "Opened it", year: 2005 },
    { title: "The Box (New York)", kind: "Place", role: "Opened it with Simon Hammerstein and Richard Kimmel: a theatre of variety acts", year: 2007 },
    { title: "Café Select", kind: "Place", role: "Opened it with Oliver Stumm and Dominique Clausen", year: 2008 },
    { title: "Miss Lily's", kind: "Place", role: "Opened it; then 7A in the East Village, Dubai and Negril", year: 2011 },
    { title: "Bodega Negra", kind: "Place", role: "Opened it in London with Will Ricker and Eddie Spencer-Churchill, then New York and Doha", year: 2012 },
    { title: "Museum of Sex", kind: "Place", role: "Creative and artistic director to 2020: two buildings, eight galleries", year: 2016 },
    { title: "LMNO", kind: "Place", role: "Opened it in Philadelphia with Stephen Starr", year: 2021 },
  ],
  // Living people baseline, catch-up batch A (Lisa, 19 Dec 2026). Facts: Wikipedia (Buffalo Stance, 28 Nov 1988, written by
  // Neneh Cherry, Cameron McVey, Jamie Morgan and Phil Ramacon; Raw Like Sushi, 5 Jun 1989; 7 Seconds, 7 Jun 1994, written by
  // Youssou N'Dour and Neneh Cherry with Cameron McVey and Jonathan Sharp; Tell Me Something Good, 1974, by Stevie Wonder;
  // I'm Every Woman, 26 Sep 1978; Ain't Nobody, 4 Nov 1983; I Feel for You, 1984, Prince's song; Beetlejuice 1988; Edward
  // Scissorhands 1990; Dark Shadows 2012; Express Yourself, 9 May 1989, video by David Fincher; Seven 1995; Fight Club 1999;
  // Larry Gagosian: first gallery on La Brea Avenue, West Hollywood, 1978, Basquiat show with Annina Nosei in Los Angeles 1982;
  // Shalom Harlow: No. 13 finale, Sep 1998, Unzipped 1995, In & Out 1997 as Sonya; Rusty Egan: Rich Kids drummer 1977-1978,
  // Camden Palace 1982 with Steve Strange and Kevin Millins; Lee Quiñones: Wild Style 1983 as Zoro, Howard the Duck handball
  // court mural, spring 1978; Joey Dee: Peppermint Twist 1961, number one in early 1962; Hey, Let's Twist!, 1961, Paramount),
  // Dazed, 12 Aug 2019 (Scarlett Woman, The Gallery Liverpool, 2019).
  "Neneh Cherry": [
    { title: "Neneh Cherry – 'Buffalo Stance'", kind: "Music", role: "Sang it and wrote it, with Cameron McVey, Jamie Morgan and Phil Ramacon", year: 1988, card: "Music" },
    { title: "Neneh Cherry – Raw Like Sushi", kind: "Music", role: "Her first album", year: 1989, card: "Music" },
    { title: "Youssou N'Dour – '7 Seconds'", kind: "Music", role: "Wrote it with Youssou N'Dour and sang it with him, in English, French and Wolof", year: 1994, card: "Music" },
  ],
  "Chaka Khan": [
    { title: "Rufus and Chaka Khan – 'Tell Me Something Good'", kind: "Music", role: "Sang it with Rufus; Stevie Wonder wrote it", year: 1974, card: "Music" },
    { title: "Chaka Khan – 'I'm Every Woman'", kind: "Music", role: "Sang it: her first single on her own", year: 1978, card: "Music" },
    { title: "Rufus and Chaka Khan – 'Ain't Nobody'", kind: "Music", role: "Sang it with Rufus", year: 1983, card: "Music" },
    { title: "Chaka Khan – 'I Feel for You'", kind: "Music", role: "Sang Prince's song, with Melle Mel rapping and Stevie Wonder on harmonica", year: 1984, card: "Music" },
  ],
  "Tim Burton": [
    { title: "Beetlejuice", kind: "Film", role: "Directed it", year: 1988, card: "Film" },
    { title: "Edward Scissorhands", kind: "Film", role: "Directed it and wrote the story, with Johnny Depp", year: 1990, card: "Film" },
    { title: "Dark Shadows (2012 film)", kind: "Film", role: "Directed it, with cameos for the old TV cast", year: 2012, card: "Film" },
  ],
  "David Fincher": [
    { title: "Madonna – 'Express Yourself'", kind: "Music", role: "Directed the video", year: 1989, card: "Music" },
    { title: "Se7en", kind: "Film", role: "Directed it", year: 1995, card: "Film" },
    { title: "Fight Club", kind: "Film", role: "Directed it", year: 1999, card: "Film" },
  ],
  "Larry Gagosian": [
    { title: "Gagosian", kind: "Place", role: "Opened his first gallery on La Brea Avenue in West Hollywood; then New York, London and the world", year: 1978 },
    { title: "Jean-Michel Basquiat at Gagosian, Los Angeles", kind: "Event", role: "Put it on with Annina Nosei; Basquiat painted in the studio under his Venice house", year: 1982, card: "Event" },
  ],
  "Shalom Harlow": [
    { title: "Alexander McQueen – No. 13", kind: "Event", role: "The finale: two robot arms spray-painted her white dress", year: 1998, card: "Event" },
    { title: "Unzipped", kind: "Film", role: "Herself, on Isaac Mizrahi's runway", year: 1995, card: "Film" },
    { title: "In & Out", kind: "Film", role: "Played Sonya", year: 1997, card: "Film" },
  ],
  "Rusty Egan": [
    { title: "Rich Kids – Ghosts of Princes in Towers", kind: "Music", role: "On drums, with Glen Matlock and Midge Ure", year: 1978, card: "Music" },
    { title: "Camden Palace", kind: "Club", role: "Opened it with Steve Strange and Kevin Millins", year: 1982 },
  ],
  "Scarlett Cannon": [
    { title: "Scarlett Woman", kind: "Event", role: "Her own exhibition, at The Gallery Liverpool", year: 2019, card: "Event" },
  ],
  "Lee Quiñones": [
    { title: "Wild Style", kind: "Film", role: "Starred as Zoro", year: 1983, card: "Film" },
    { title: "Howard the Duck (mural)", kind: "Art", role: "The first whole handball-court mural, outside Corlears Junior High School 56", year: 1978 },
  ],
  "Joey Dee": [
    { title: "Joey Dee and the Starliters – 'Peppermint Twist'", kind: "Music", role: "Wrote it with Henry Glover and sang it: number one in America", year: 1961, card: "Music" },
    { title: "Hey, Let's Twist!", kind: "Film", role: "Starred in it with the Starliters, the story of the Peppermint Lounge", year: 1961, card: "Film" },
  ],
  // Catch-up batch B (19 Dec 2026). Sources: Wikipedia ("Annina Nosei": her gallery at 100 Prince Street 1980, Public Address
  // 1981, Basquiat's first American solo show March 1982; "Al Diaz (artist)": City of Kings at Howl! Happening 2023; "Victoria
  // Tennant", "The Winds of War (miniseries)" (ABC, Dan Curtis, 1983), "All of Me (1984 film)" (Carl Reiner, Universal, 21
  // Sep 1984), "L.A. Story" (Mick Jackson, written by Steve Martin, Tri-Star, 8 Feb 1991); "Carine Roitfeld": Vogue Paris
  // 2001-2011, CR Fashion Book 2012; "Chris Blackwell": Island 1959, Compass Point 1977, The Islander 2022; "Catch a Fire"
  // (13 Apr 1973, produced by Bob Marley and Chris Blackwell); "My Boy Lollipop" (Millie Small 1964, produced by Blackwell, UK
  // and US number 2, over 7 million sold); "David Gwinnutt"; "The Fine Art of Self Destruction" (Artemis, produced by Ryan
  // Adams, UK 24 Dec 2002, US 28 Jan 2003); "John Jesurun": Deep Sleep 1986), Cohen Media Group (Mademoiselle C, Fabien
  // Constant, 2013), the National Portrait Gallery (Trojan; Leigh Bowery, 1983; Before We Were Men, 2017) and ABC News (Silver
  // Manhattan, 2026).
  "Annina Nosei": [
    { title: "Annina Nosei Gallery", kind: "Place", role: "Opened it in SoHo, with a big basement where Basquiat painted", year: 1980 },
    { title: "Public Address", kind: "Event", role: "Her group show: Basquiat with Keith Haring, Barbara Kruger and Jenny Holzer", year: 1981, card: "Event" },
    { title: "Jean-Michel Basquiat at Annina Nosei", kind: "Event", role: "Basquiat's first solo show in America", year: 1982, card: "Event" },
  ],
  "Victoria Tennant": [
    { title: "The Winds of War", kind: "TV", role: "Played Pamela Tudsbury", year: 1983, card: "TV" },
    { title: "All of Me (1984 film)", kind: "Film", role: "Played Terry Hoskins, with Steve Martin and Lily Tomlin", year: 1984, card: "Film" },
    { title: "L.A. Story", kind: "Film", role: "Played Sara, with Steve Martin", year: 1991, card: "Film" },
    { title: "Irina Baronova and the Ballets Russes de Monte Carlo", kind: "Book", role: "Wrote it, her mother's life", year: 2014 },
  ],
  "Carine Roitfeld": [
    { title: "Vogue Paris", kind: "Magazine", role: "Editor-in-chief for ten years", year: 2001 },
    { title: "CR Fashion Book", kind: "Magazine", role: "Started it, and edits it", year: 2012 },
    { title: "Mademoiselle C", kind: "Film", role: "The film about her, by Fabien Constant", year: 2013, card: "Film" },
  ],
  "Chris Blackwell": [
    { title: "Island Records", kind: "Music", role: "Started it in Jamaica", year: 1959 },
    { title: "Millie Small – 'My Boy Lollipop'", kind: "Music", role: "Found the song and produced it", year: 1964, card: "Music" },
    { title: "Bob Marley and the Wailers – Catch a Fire", kind: "Music", role: "Produced it with Bob Marley: the Wailers' first album on Island", year: 1973, card: "Music" },
    { title: "Compass Point Studios", kind: "Place", role: "Built it in Nassau, the Bahamas", year: 1977 },
    { title: "The Islander", kind: "Book", role: "Wrote it, his memoir, with Paul Morley", year: 2022 },
  ],
  "David Gwinnutt": [
    { title: "Trojan; Leigh Bowery", kind: "Photo", role: "Photographed them at their Whitechapel flat; now in the National Portrait Gallery", year: 1983 },
    { title: "The Visitor", kind: "Event", role: "His 1980s and 90s portraits, at the Fine Art Society", year: 2000 },
    { title: "Before We Were Men", kind: "Event", role: "His first solo display at the National Portrait Gallery", year: 2017 },
    { title: "The White Camera Diaries", kind: "Book", role: "His book", year: 2017 },
  ],
  "Jesse Malin": [
    { title: "Jesse Malin – The Fine Art of Self Destruction", kind: "Music", role: "His first solo album, produced by Ryan Adams", year: 2002, card: "Music" },
    { title: "Silver Manhattan", kind: "Play", role: "The off-Broadway musical about his life, with his songs", year: 2026 },
  ],
  "John Jesurun": [
    { title: "Chang in a Void Moon", kind: "Play", role: "Wrote, directed and designed it: a live serial, a new episode every week", year: 1982, card: "Event" },
    { title: "Deep Sleep", kind: "Play", role: "Wrote and directed it", year: 1986 },
  ],
  // Catch-up batch C (19 Dec 2026). Sources: Wikipedia ("Buckingham Nicks", Polydor, 5 Sep 1973, produced by Keith Olsen;
  // "Go Your Own Way", 20 Dec 1976, written and sung by Lindsey Buckingham; "Tango in the Night", 13 Apr 1987; "Subway (film)",
  // 10 Apr 1985; "La Femme Nikita (film)", 21 Feb 1990; "Léon: The Professional", 14 Sep 1994; "The Philosophy of Andy Warhol",
  // 1975, ghostwritten by Pat Hackett and Bob Colacello; "Philippe Starck"; "Juicy Salif", 1990; "The Concert in Central
  // Park", 19 Sep 1981, out 16 Feb 1982; "The Pervert's Guide to Cinema", 2006; "Over Your Cities Grass Will Grow", Cannes
  // 2010; "Sarah Burton": creative director of Alexander McQueen 2010-2023, the wedding dress 2011), Rizzoli (Kelly Klein's
  // Pools 1992, Horse, Pools: Reflections 2012, Photographs by Kelly Klein 2015), Film Fatales (Lola Rocknrolla: Dragzilla
  // 2002, Homo the Musical), LACMA Unframed 7 Feb 2019 (Paul Monroe: Einstein's on East 7th Street, the Greer Lankton
  // Archives Museum 2007) and Abramorama (Ron Delsener Presents, the documentary).
  "Kelly Klein": [
    { title: "Pools", kind: "Book", role: "Made it: swimming pools around the world", year: 1992 },
    { title: "Horse", kind: "Book", role: "Made it: horses by great photographers" },
    { title: "Pools: Reflections", kind: "Book", role: "Made it, twenty years after Pools", year: 2012 },
    { title: "Photographs by Kelly Klein", kind: "Book", role: "Her own pictures, from 35 years", year: 2015 },
  ],
  "Lindsey Buckingham": [
    { title: "Buckingham Nicks", kind: "Music", role: "The album he made with Stevie Nicks before Fleetwood Mac", year: 1973, card: "Music" },
    { title: "Fleetwood Mac – 'Go Your Own Way'", kind: "Music", role: "Wrote it and sang it: the band's first US top ten", year: 1976, card: "Music" },
    { title: "Fleetwood Mac – Tango in the Night", kind: "Music", role: "Guitar, singing and production; he left after it", year: 1987, card: "Music" },
  ],
  "Lola Rocknrolla": [
    { title: "Dragzilla", kind: "Film", role: "Her first film", year: 2002 },
    { title: "Homo the Musical", kind: "Play", role: "Her musical, off-Broadway" },
  ],
  "Luc Besson": [
    { title: "Subway (1985 film)", kind: "Film", role: "Directed it, with Isabelle Adjani and Christopher Lambert", year: 1985, card: "Film" },
    { title: "Nikita (1990 film)", kind: "Film", role: "Wrote and directed it, with Anne Parillaud", year: 1990, card: "Film" },
    { title: "Léon: The Professional", kind: "Film", role: "Wrote and directed it, with Jean Reno, Gary Oldman and Natalie Portman", year: 1994, card: "Film" },
  ],
  "Pat Hackett": [
    { title: "The Philosophy of Andy Warhol", kind: "Book", role: "Wrote it for Warhol with Bob Colacello, from their talks with him", year: 1975 },
  ],
  "Paul Monroe": [
    { title: "Einstein's", kind: "Place", role: "Ran it, the boutique of men's dresses with Greer's dolls in the windows", year: 1982 },
    { title: "Greer Lankton Archives Museum", kind: "Place", role: "Started it, to keep Greer's work together", year: 2007 },
  ],
  "Philippe Starck": [
    { title: "Juicy Salif", kind: "Art", role: "Designed it for Alessi: the lemon squeezer in MoMA and the Met", year: 1990 },
  ],
  "Ron Delsener": [
    { title: "Simon & Garfunkel – The Concert in Central Park", kind: "Music", role: "Put on the concert, for half a million people on the Great Lawn", year: 1981, card: "Music" },
    { title: "Ron Delsener Presents", kind: "Film", role: "The documentary about him" },
  ],
  "Sarah Burton": [
    { title: "Alexander McQueen (label)", kind: "Fashion", role: "Creative director after Lee died, to 2023", year: 2010 },
    // Added 19 Dec 2026 with its real photo (designer looks only with a real one): the balcony of Buckingham Palace.
    { title: "Catherine Middleton's wedding dress", kind: "Fashion", role: "Designed it, for her wedding to Prince William at Westminster Abbey, 29 April", year: 2011 },
  ],
  "Sophie Fiennes": [
    { title: "The Pervert's Guide to Cinema", kind: "Film", role: "Directed it, with Slavoj Žižek", year: 2006, card: "Film" },
    { title: "Over Your Cities Grass Will Grow", kind: "Film", role: "Directed it, in Anselm Kiefer's studio at Barjac", year: 2010, card: "Film" },
  ],
  // Living people baseline, run 16 Dec 2026 (rule 6: a work their page names, without a page yet, gets one on its kind's
  // baseline). Facts: Wikipedia (Romy Haag: Chez Romy Haag in Schöneberg, 1974, sold 1983; Grandmaster Flash: Disco Fever in
  // the Bronx from 1978, The Adventures of Grandmaster Flash on the Wheels of Steel 1981, The Message 1982; John Taylor: The
  // Power Station 1985, Rio 1982; Laurie Metcalf: Toy Story 1995, Lady Bird 2017 (Oscar nomination), A Doll's House, Part 2
  // 2017 (Tony); Jim Fouratt: one of the organisers of the Central Park Be-In, Easter 1967; Lil Nas X: Old Town Road 2018,
  // Montero 2021; Jen Gatien: Chelsea on the Rocks 2008, Jack & Diane 2012, Men of War 2024; the Tony Awards: Laurie Metcalf's
  // 2026 Tony for Death of a Salesman), IMVDb (Danilo's hair credits: Gwen Stefani's
  // What You Waiting For? and Rich Girl, 2004), Grazia (Kabuki: Katy Perry's E.T. look, 2011) and the episodes (Jayne
  // County on Sheila with Romy Haag, S02E02).
  "Romy Haag": [
    { title: "Chez Romy Haag", kind: "Club", role: "Opened it in Schöneberg, ran it to 1983", year: 1974 },
    { title: "Sheila", kind: "Play", role: "Played the Hollywood starlet next door, with Jayne County" },
  ],
  "Danilo": [
    { title: "Gwen Stefani – 'What You Waiting For?'", kind: "Music", role: "Did the hair in the video", year: 2004, card: "Music" },
    { title: "Gwen Stefani – 'Rich Girl'", kind: "Music", role: "Did the hair in the video", year: 2004, card: "Music" },
  ],
  "Kabuki Starshine": [
    { title: "Katy Perry – 'E.T.'", kind: "Music", role: "Did Katy Perry's make-up in the video", year: 2011, card: "Music" },
  ],
  "John Taylor": [
    { title: "Duran Duran – Rio", kind: "Music", role: "Played bass", year: 1982, card: "Music" },
    { title: "The Power Station", kind: "Music", role: "Played bass, with Robert Palmer, Andy Taylor and Tony Thompson", year: 1985, card: "Music" },
  ],
  "Grandmaster Flash": [
    { title: "Disco Fever", kind: "Club", role: "Played there regularly", year: 1978 },
    { title: "The Adventures of Grandmaster Flash on the Wheels of Steel", kind: "Music", role: "Mixed it live on the turntables", year: 1981, card: "Music" },
    { title: "Grandmaster Flash and the Furious Five – 'The Message'", kind: "Music", role: "Out under his name, with the Furious Five", year: 1982, card: "Music" },
  ],
  "Laurie Metcalf": [
    { title: "Toy Story", kind: "Film", role: "The voice of Andy's mum, in all four films", year: 1995, card: "Film" },
    { title: "Lady Bird", kind: "Film", role: "Played Marion McPherson: an Oscar nomination", year: 2017, card: "Film" },
    { title: "A Doll's House, Part 2", kind: "Play", role: "Played Nora on Broadway: the Tony for Best Actress", year: 2017 },
    { title: "Death of a Salesman", kind: "Play", role: "On Broadway: her third Tony", year: 2026 },
  ],
  "Jim Fouratt": [
    { title: "Central Park Be-In", kind: "Event", role: "One of its organisers", year: 1967, card: "Event" },
  ],
  "Lil Nas X": [
    { title: "Lil Nas X – 'Old Town Road'", kind: "Music", role: "Made it: 19 weeks at number one in America", year: 2018, card: "Music" },
    { title: "Lil Nas X – Montero", kind: "Music", role: "Made it, his first album", year: 2021, card: "Music" },
  ],
  "Jen Gatien": [
    { title: "Chelsea on the Rocks", kind: "Film", role: "Produced it, her first documentary", year: 2008, card: "Film" },
    { title: "Jack & Diane", kind: "Film", role: "Produced it", year: 2012, card: "Film" },    { title: "Men of War", kind: "Film", role: "Directed it, with Billy Corben", year: 2024, card: "Film" },
  ],
  // Living people baseline, run 15 Dec 2026 (rule 6: a work their page names, without a page yet, gets one on its kind's
  // baseline). Facts: Wikipedia (Nick Cave (artist): Soundsuits from 1992, over 500; HEARD•NY with Ailey dancers in Grand
  // Central's Vanderbilt Hall, 2013, Creative Time and MTA Arts for Transit; Forothermore, MCA Chicago 2022 then the Guggenheim
  // 18 Nov 2022 to 10 Apr 2023; MTA Arts & Design: the Times Sq-42 St mosaics, 2022. Kate Moss: Topshop, 1 May 2007; Primal Scream's
  // Some Velvet Morning. Donna Karan: her own label 1984, first collection 1985; DKNY 1988; Urban Zen 2007. Anna Wintour: The
  // September Issue, R.J. Cutler, 2009. Philip Glass: Koyaanisqatsi and Glassworks, 1982. Philip Sallon: the Mud Club, January
  // 1983 to 1996, opened with Malcolm McLaren. Ian Schrager: Morgans 1984, Public Hotel New York 7 June 2017).
  "Nick Cave (artist)": [
    { title: "Soundsuits", kind: "Art", role: "Made them, more than 500 since 1992", year: 1992 },
    { title: "HEARD•NY", kind: "Event", role: "Made it, with Ailey dancers, in Grand Central", year: 2013, card: "Event" },
    { title: "Nick Cave: Forothermore", kind: "Event", role: "His first retrospective, at the Guggenheim", year: 2022, card: "Event" },
    { title: "Each One, Every One, Equal All", kind: "Art", role: "His Soundsuit mosaics in the Times Square subway, for the MTA", year: 2022 },
  ],
  "Kate Moss": [
    { title: "Primal Scream – 'Some Velvet Morning'", kind: "Music", role: "Sang it, with Bobby Gillespie", year: 2003, card: "Music" },
    { title: "Kate Moss for Topshop", kind: "Fashion", role: "Designed it", year: 2007 },
  ],
  "Donna Karan": [
    { title: "Donna Karan New York", kind: "Fashion", role: "Started it: Seven Easy Pieces", year: 1985 },
    { title: "DKNY", kind: "Fashion", role: "Started it", year: 1988 },
    { title: "Urban Zen", kind: "Fashion", role: "Started it", year: 2007 },
  ],
  "Anna Wintour": [{ title: "The September Issue", kind: "Film", role: "The film follows her and Vogue", year: 2009, card: "Film" }],
  "Philip Glass": [
    { title: "Koyaanisqatsi", kind: "Film", role: "Wrote the music", year: 1982, card: "Film" },
    { title: "Philip Glass – Glassworks", kind: "Music", role: "Made it", year: 1982, card: "Music" },
  ],
  "Philip Sallon": [{ title: "Mud Club (London)", kind: "Club", role: "Started it, with Malcolm McLaren; ran it to 1996", year: 1983 }],
  "Ian Schrager": [
    { title: "Morgans Hotel", kind: "Place", role: "Opened it, with Steve Rubell, his first hotel", year: 1984 },
    { title: "Public Hotel New York", kind: "Place", role: "Opened it", year: 2017 },
  ],
  // Living people baseline, run 14 Dec 2026 (rule 6: a work their page names, without a page yet, gets one on its kind's
  // baseline). Facts: Wikipedia (The Fame; A Star Is Born (2018 film); Billy Idol's White Wedding (song) and Rebel Yell
  // (album); Living Single; The Revenant (2015 film); Blank Generation (album); Horses (album); Because the Night).
  "Lady Gaga": [
    { title: "Lady Gaga – The Fame", kind: "Music", role: "Made it, her first album", year: 2008, card: "Music" },
    { title: "A Star Is Born", kind: "Film", role: "Starred in it, as Ally (Oscar for 'Shallow')", year: 2018, card: "Film" },
  ],
  "Billy Idol": [
    { title: "Billy Idol – 'White Wedding'", kind: "Music", role: "Wrote it and sang it", year: 1982, card: "Music" },
    { title: "Billy Idol – Rebel Yell", kind: "Music", role: "Made it, his second album", year: 1983, card: "Music" },
  ],
  "Idalis DeLeón": [{ title: "Living Single", kind: "TV", role: "In it, as Roni DeSantos (season 5)", year: 1997, card: "TV" }],
  "Leonardo DiCaprio": [{ title: "The Revenant", kind: "Film", role: "Starred in it, as Hugh Glass (Oscar)", year: 2015, card: "Film" }],
  "Richard Hell": [
    { title: "Richard Hell and the Voidoids – Blank Generation", kind: "Music", role: "Made it, sang and played bass", year: 1977, card: "Music" },
  ],
  "Patti Smith": [
    { title: "Patti Smith – Horses", kind: "Music", role: "Made it, her first album", year: 1975, card: "Music" },
    { title: "Patti Smith – 'Because the Night'", kind: "Music", role: "Sang it, written with Bruce Springsteen", year: 1978, card: "Music" },
  ],
  // Living people baseline, run 13 Dec 2026 (rule 6: a work their page names, without a page yet, gets one on its kind's
  // baseline). Facts: Wikipedia (Sherry Vine: She's Living for This, Here TV, creator and host; Boys Don't Cry; Big Love;
  // The Divine Miss M; The Rose; Wind Beneath My Wings, from Beaches; Late Show with David Letterman; Willowbrook: The Last
  // Great Disgrace, Peabody 1972; ...Baby One More Time; Toxic; The Woman in Me; Diana, by Nile Rodgers and Bernard Edwards;
  // Lady Sings the Blues).
  "Sherry Vine": [{ title: "She's Living for This", kind: "TV", role: "Made it and hosted it", year: 2012, card: "TV" }],
  // Bianca Del Rio's page (Lisa, 13 Dec 2026, "give special attention to it"): her own work, each with a page of its own
  // (rule 6). Facts: Wikipedia "Bianca Del Rio" (Hurricane Bianca 2016 and From Russia with Hate 2018; the Logo special 2016;
  // her book 2018, Dey Street / Virgin Books; It's Jester Joke 2019, "the first drag queen to headline Wembley Arena";
  // Everybody's Talking About Jamie, Apollo Theatre 2019, as Hugo/Loco Chanelle; Drag Me to Dinner 2023, Hulu, judge; The Pit
  // Stop, WOW Presents, host 2023; Tartuffe 2025, New York Theatre Workshop, Madame Pernelle); Metro Weekly, 3 Aug 2012 (Lady
  // Bunny: "Hot Mess" at XL, "every Wednesday", "a really hilarious emcee, Bianca del Rio"); The Advocate, 9 Sep 2014 (In Bed
  // with Joan, "one of the last episodes that Joan Rivers shot for her web series").
  "Bianca Del Rio": [
    { title: "Hot Mess at XL", kind: "Event", role: "The MC, in Lady Bunny's weekly show", year: 2012, card: "Event" },
    { title: "In Bed with Joan", kind: "TV", role: "Joan Rivers's guest, one of her last episodes", year: 2014, card: "TV" },
    { title: "Bianca's Rolodex of Hate", kind: "TV", role: "Her stand-up special, on Logo", year: 2016, card: "TV" },
    { title: "Hurricane Bianca", kind: "Film", role: "Starred in it, as Richard and Bianca", year: 2016, card: "Film" },
    { title: "Hurricane Bianca: From Russia with Hate", kind: "Film", role: "Starred in it", year: 2018, card: "Film" },
    { title: "Blame It on Bianca Del Rio", kind: "Book", role: "Wrote it", year: 2018 },
    { title: "It's Jester Joke", kind: "Play", role: "Her tour, the first drag queen to headline Wembley Arena", year: 2019, card: "Event" },
    { title: "Everybody's Talking About Jamie", kind: "Play", role: "Loco Chanelle, in the West End", year: 2019, card: "Event" },
    { title: "Drag Me to Dinner", kind: "TV", role: "Judge", year: 2023, card: "TV" },
    { title: "The Pit Stop", kind: "TV", role: "Hosted it, the Drag Race recap show", year: 2023, card: "TV" },
    { title: "Tartuffe", kind: "Play", role: "Madame Pernelle, off-Broadway", year: 2025, card: "Event" },
  ],
  "Chloë Sevigny": [
    { title: "Boys Don't Cry", kind: "Film", role: "In it, as Lana Tisdel (Oscar nomination)", year: 1999, card: "Film" },
    { title: "Big Love", kind: "TV", role: "In it, as Nicolette Grant (Golden Globe)", year: 2006, card: "TV" },
  ],
  "Bette Midler": [
    { title: "Bette Midler – The Divine Miss M", kind: "Music", role: "Made it, her first album", year: 1972, card: "Music" },
    { title: "The Rose", kind: "Film", role: "Starred in it (Oscar nomination)", year: 1979, card: "Film" },
    { title: "Bette Midler – 'Wind Beneath My Wings'", kind: "Music", role: "Sang it", year: 1988, card: "Music" },
  ],
  "David Letterman": [{ title: "Late Show with David Letterman", kind: "TV", role: "Hosted it", year: 1993, card: "TV" }],
  "Geraldo Rivera": [
    { title: "Willowbrook: The Last Great Disgrace", kind: "TV", role: "Made it (Peabody Award)", year: 1972, card: "TV" },
  ],
  "Britney Spears": [
    { title: "Britney Spears – '...Baby One More Time'", kind: "Music", role: "Sang it, her first single", year: 1998, card: "Music" },
    { title: "Britney Spears – 'Toxic'", kind: "Music", role: "Sang it (Grammy)", year: 2004, card: "Music" },
    { title: "The Woman in Me", kind: "Book", role: "Wrote it, her memoir", year: 2023 },
  ],
  "Diana Ross": [
    { title: "Lady Sings the Blues", kind: "Film", role: "Starred in it, as Billie Holiday (Oscar nomination)", year: 1972, card: "Film" },
    { title: "Diana Ross – Diana", kind: "Music", role: "Made it, with Nile Rodgers and Bernard Edwards", year: 1980, card: "Music" },
  ],
  // Living people baseline, run 12 Dec 2026 (rule 6: a work their page names, without a page yet, gets one on its kind's
  // baseline). Facts: Wikipedia (Angie Bowie's books; She's So Unusual; Kinky Boots (musical); Synchronicity; The Dream of
  // the Blue Turtles; The Simple Life; Easy Rider; One Flew Over the Cuckoo's Nest; Terms of Endearment; Dangerously in
  // Love; And Just Like That...).
  "Angie Bowie": [
    { title: "Free Spirit", kind: "Book", role: "Wrote it", year: 1981 },
    { title: "Backstage Passes", kind: "Book", role: "Wrote it, her life with David Bowie", year: 1993 },
  ],
  "Cyndi Lauper": [
    { title: "Cyndi Lauper – She's So Unusual", kind: "Music", role: "Made it, her first solo album", year: 1983, card: "Music" },
    { title: "Kinky Boots", kind: "Play", role: "Wrote the music and lyrics", year: 2013, card: "Event" },
  ],
  Sting: [
    { title: "The Police – Synchronicity", kind: "Music", role: "Sang, played bass, wrote 'Every Breath You Take'", year: 1983, card: "Music" },
    { title: "Sting – The Dream of the Blue Turtles", kind: "Music", role: "Made it, his first solo album", year: 1985, card: "Music" },
  ],
  "Paris Hilton": [{ title: "The Simple Life", kind: "TV", role: "Starred in it, with Nicole Richie", year: 2003, card: "TV" }],
  "Jack Nicholson": [
    { title: "Easy Rider", kind: "Film", role: "In it, as George Hanson", year: 1969, card: "Film" },
    { title: "One Flew Over the Cuckoo's Nest", kind: "Film", role: "Starred in it, as McMurphy", year: 1975, card: "Film" },
    { title: "Terms of Endearment", kind: "Film", role: "In it, as Garrett Breedlove", year: 1983, card: "Film" },
  ],
  "Beyoncé": [{ title: "Beyoncé – Dangerously in Love", kind: "Music", role: "Made it, her first solo album", year: 2003, card: "Music" }],
  "Sarah Jessica Parker": [
    { title: "And Just Like That", kind: "TV", role: "Starred in it and produced it", year: 2021, card: "TV" },
  ],
  // Living people baseline, run 11 Dec 2026 (rule 6: a work their page names, without a page yet, gets one on its kind's
  // baseline). Facts: Wikipedia (Pink Flamingos; Polyester; Rumours; Bella Donna; World Clique: hand lettering by Tabboo!,
  // art direction and design by Nick Egan; Keeping Up with the Kardashians).
  "John Waters": [
    { title: "Pink Flamingos", kind: "Film", role: "Wrote and directed it", year: 1972, card: "Film" },
    { title: "Polyester", kind: "Film", role: "Wrote and directed it", year: 1981, card: "Film" },
  ],
  "Stevie Nicks": [
    { title: "Fleetwood Mac – Rumours", kind: "Music", role: "Sang on it, wrote 'Dreams'", year: 1977, card: "Music" },
    { title: "Stevie Nicks – Bella Donna", kind: "Music", role: "Made it, her first solo album", year: 1981, card: "Music" },
  ],
  "Tabboo!": [{ title: "Deee-Lite – World Clique", kind: "Music", role: "Hand lettering on the cover", year: 1990, card: "Music" }],
  "Kim Kardashian": [{ title: "Keeping Up with the Kardashians", kind: "TV", role: "Starred in it", year: 2007, card: "TV" }],
  // Living people baseline, run 9 Dec 2026 (rule 6: "if page doesn't exist for the item, create one"): his three singles get
  // record pages (card "Music", sleeve + story); Wikipedia "Junior Vasquez" and "If Madonna Calls".
  "Junior Vasquez": [
    { title: "Junior Vasquez – 'Get Your Hands Off My Man'", kind: "Music", role: "Produced it", year: 1994, card: "Music" },
    { title: "Junior Vasquez – 'X'", kind: "Music", role: "Produced it", year: 1994, card: "Music" },
    { title: "Junior Vasquez – 'If Madonna Calls'", kind: "Music", role: "Produced it", year: 1996, card: "Music" },
  ],
  // Living people baseline, run 10 Dec 2026 (rule 6: "if page doesn't exist for the item, create one and use the item's
  // baseline"): work their pages name, each with a page of its own. Facts: Wikipedia (Calling Your Name; Nightclubbing and
  // Slave to the Rhythm, the Grace Jones albums; A View to a Kill; Grace Jones: Bloodlight and Bami; The Idiot; Believe;
  // Moonstruck; Freedom! '90; Bouncing Off the Satellites; Kenny Scharf (When Worlds Collide); Kramer vs. Kramer; The Iron
  // Lady) and TV Guide's credits for The Strange History of Don't Ask, Don't Tell.
  "Marilyn": [{ title: "Marilyn – 'Calling Your Name'", kind: "Music", role: "Sang it, co-wrote it", year: 1983, card: "Music" }],
  "Grace Jones": [
    { title: "Grace Jones – Nightclubbing", kind: "Music", role: "Made it", year: 1981, card: "Music" },
    { title: "A View to a Kill", kind: "Film", role: "In it, as May Day", year: 1985, card: "Film" },
    { title: "Grace Jones – Slave to the Rhythm", kind: "Music", role: "Made it", year: 1985, card: "Music" },
    { title: "Grace Jones: Bloodlight and Bami", kind: "Film", role: "About her", year: 2017, card: "Film" },
  ],
  "Iggy Pop": [{ title: "Iggy Pop – The Idiot", kind: "Music", role: "Made it, with David Bowie", year: 1977, card: "Music" }],
  "Cher": [
    { title: "Moonstruck", kind: "Film", role: "Starred in it (Oscar, best actress)", year: 1987, card: "Film" },
    { title: "Cher – 'Believe'", kind: "Music", role: "Sang it", year: 1998, card: "Music" },
  ],
  "Naomi Campbell": [{ title: "George Michael – 'Freedom! '90'", kind: "Music", role: "In the video", year: 1990, card: "Music" }],
  "Kenny Scharf": [
    { title: "The B-52's – Bouncing Off the Satellites", kind: "Music", role: "Painted the cover", year: 1986, card: "Music" },
    { title: "Kenny Scharf: When Worlds Collide", kind: "Film", role: "About him", year: 2020, card: "Film" },
  ],
  "Meryl Streep": [
    { title: "Kramer vs. Kramer", kind: "Film", role: "In it (Oscar, supporting actress)", year: 1979, card: "Film" },
    { title: "The Iron Lady", kind: "Film", role: "Starred in it (Oscar, best actress)", year: 2011, card: "Film" },
  ],
  "Gabriel Rotello": [{ title: "The Strange History of Don't Ask, Don't Tell", kind: "Film", role: "Produced it", year: 2011, card: "Film" }],
  // Living people baseline, run 9 Dec 2026: work their timelines name, with pages of their own (Wikipedia: Karma Chameleon,
  // Culture Club's 1983 number one; Videodrome, David Cronenberg's 1983 film with Debbie Harry as Nicki Brand).
  "Boy George": [{ title: "Culture Club – 'Karma Chameleon'", kind: "Music", role: "Sang it, co-wrote it", year: 1983, card: "Music" }],
  "Debbie Harry": [{ title: "Videodrome", kind: "Film", role: "Starred in it", year: 1983, card: "Film" }],
  "Frankie Knuckles": [
    { title: "The Warehouse, Chicago", kind: "Club", role: "Resident DJ", year: 1977 },
    { title: "Frankie Knuckles – 'Your Love'", kind: "Music", role: "Made it", year: 1987 },
    { title: "Frankie Knuckles – 'Baby Wants to Ride'", kind: "Music", role: "Made it", year: 1987 },
    { title: "Frankie Knuckles – 'The Whistle Song'", kind: "Music", role: "Made it", year: 1991 },
  ],
  "Larry Levan": [{ title: "Peech Boys – 'Don't Make Me Wait'", kind: "Music", role: "Produced it, in the band", year: 1982 }],
  // Leigh Bowery's special page (Lisa, 13 Dec 2026: "collect all looks, projects, parties everything you can find"). Facts:
  // Barbican, Michael Clark gallery guide (2020: New Puritans 1984, Because We Must 1987, I Am Curious, Orange 1988 at the
  // Holland Festival, Mmm... 1992); Wikipedia (Bessie for No Fire Escape in Hell after BAM 1987; Minty singles; Charles Atlas's
  // Teach 1992; Look At Me, RMIT Gallery 1999; Take a Bowery, MCA Sydney 2003-04; Sue Tilley's book 1997; Leigh Bowery Looks,
  // Thames & Hudson 2005); Tate Modern exhibition guide (d'Offay, October 1988; Generations of Love 1990; Freud 1991); 10
  // Magazine (Cruiser's Creek 1985, Pistol in My Pocket 1986 filmed at Taboo); the Met (Naked Man, Back View, 1991-92, 1993.71);
  // Tate (Leigh Bowery, 1991, T06834); Kunsthalle Wien (XTRAVAGANZA, 19 Oct 2012 - 3 Feb 2013); UAL (Fitzrovia Chapel, Feb 2022).
  // Freud's paintings wear AFTERPARTY designed covers: no picture of them is free to use.
  // Added 14 Dec 2026 (Lisa: "can you find anything else around leigh"): Burlington Contemporary's Tate review (Because We
  // Must 1989, Read Only Memory 1989, Swindells's Limelight photo 1987, Nude with Leg Up 1992); Wikipedia (A Smashing Night
  // Out 1994, Freedom Cafe Nov 1994, Wigstock: The Movie 1995, Bowery Theatre 2017, Sunshine Boy 2018); Kehrer (Hannover,
  // 30 Aug - 26 Oct 2008); Michael Hoppen Gallery (2019, 2025); Fashion and Textile Museum (Outlaws, 4 Oct 2024 - 9 Mar 2025);
  // Charleston (talk 14 Sep 2024). His books are Library books now: src/data/written-by.ts (about: "Leigh Bowery").
  "Leigh Bowery": [
    { title: "New Puritans (Michael Clark)", kind: "Play", role: "Made the costumes", year: 1984 },
    { title: "The Fall – 'Cruiser's Creek'", kind: "Music", role: "In the video", year: 1985 },
    { title: "Hail the New Puritan (Charles Atlas)", kind: "Film", role: "In it", year: 1986 },
    { title: "Lana Pellay – 'Pistol in My Pocket'", kind: "Music", role: "In the video, filmed at Taboo", year: 1986 },
    { title: "No Fire Escape in Hell (Michael Clark)", kind: "Play", role: "Made the costumes: a Bessie Award", year: 1986 },
    { title: "Because We Must (Michael Clark)", kind: "Play", role: "Made the costumes and sang on stage", year: 1987 },
    { title: "I Am Curious, Orange (Michael Clark)", kind: "Play", role: "Made the costumes", year: 1988 },
    { title: "Leigh Bowery at the Anthony d'Offay Gallery", kind: "Event", role: "Five days behind a two-way mirror", year: 1988 },
    { title: "Limelight: Leigh Bowery (Dave Swindells)", kind: "Photo", role: "Photographed at the Limelight, London", year: 1987 },
    { title: "Leigh Bowery (Seated)", kind: "Art", role: "Sat for Lucian Freud", year: 1990 },
    { title: "Jesus Loves You – 'Generations of Love'", kind: "Music", role: "In the video", year: 1990 },
    { title: "Leigh Bowery (Lucian Freud)", kind: "Art", role: "Sat for Lucian Freud; Tate", year: 1991, url: "https://www.tate.org.uk/art/artworks/freud-leigh-bowery-t06834" },
    { title: "Naked Man, Back View", kind: "Art", role: "Sat for Lucian Freud; the Met", year: 1992, url: "https://www.metmuseum.org/art/collection/search/486316" },
    { title: "Read Only Memory (John Maybury)", kind: "Film", role: "In it", year: 1989 },
    { title: "Because We Must (Charles Atlas)", kind: "Film", role: "In it, on Michael Clark's stage", year: 1989 },
    { title: "Mmm... (Michael Clark)", kind: "Play", role: "Made the T-shirt dresses", year: 1992 },
    { title: "Teach (Charles Atlas)", kind: "Film", role: "In it", year: 1992 },
    { title: "Nude with Leg Up (Leigh Bowery)", kind: "Art", role: "Sat for Lucian Freud", year: 1992 },
    { title: "And the Bridegroom", kind: "Art", role: "Sat for Lucian Freud, with Nicola", year: 1993 },
    { title: "Minty – 'Useless Man'", kind: "Music", role: "Sang it", year: 1994 },
    { title: "A Smashing Night Out (Matthew Glamorre)", kind: "Film", role: "In it", year: 1994 },
    { title: "Minty at the Freedom Cafe", kind: "Event", role: "His last show: Westminster Council closed it after one night", year: 1994 },
    { title: "Leigh under the Skylight", kind: "Art", role: "Sat for Lucian Freud", year: 1994 },
    { title: "Wigstock: The Movie", kind: "Film", role: "In it", year: 1995, card: "Film" },
    { title: "Minty – Open Wide", kind: "Music", role: "In the band", year: 1997 },
    { title: "Look At Me, at RMIT Gallery", kind: "Event", role: "His show in Melbourne", year: 1999 },
    { title: "The Legend of Leigh Bowery (Charles Atlas)", kind: "Film", role: "About him", year: 2002 },
    { title: "Take a Bowery, at MCA Sydney", kind: "Event", role: "His show in Sydney", year: 2003 },
    { title: "Leigh Bowery, at Kunstverein Hannover", kind: "Event", role: "His show in Hannover, with Nicola", year: 2008 },
    { title: "XTRAVAGANZA: Staging Leigh Bowery, at Kunsthalle Wien", kind: "Event", role: "His show in Vienna", year: 2012, url: "https://kunsthallewien.at/en/exhibition/xtravaganza" },
    { title: "Bowery Theatre, St Albans", kind: "Place", role: "Named after him, in Melbourne's west, where he grew up", year: 2017 },
    { title: "Sunshine Boy (Andy Howitt)", kind: "Play", role: "About him, at the Edinburgh Fringe", year: 2018 },
    { title: "Fergus Greer: Leigh Bowery – Looks, at Michael Hoppen Gallery", kind: "Event", role: "Greer's photographs of his looks", year: 2019, url: "https://www.michaelhoppengallery.com/exhibitions/187/overview/" },
    { title: "Leigh Bowery: Tell Them I've Gone to Papua New Guinea", kind: "Event", role: "His costumes, at Fitzrovia Chapel", year: 2022, url: "https://www.arts.ac.uk/colleges/london-college-of-fashion/stories/leigh-bowery-tell-them-ive-gone-to-papua-new-guinea" },
    { title: "Outlaws: Fashion Renegades of 80s London, at the Fashion and Textile Museum", kind: "Event", role: "Taboo and his circle", year: 2024, url: "https://fashiontextilemuseum.org/exhibitionsdisplays/outlaws" },
    { title: "Life & Looks: Leigh Bowery and Taboo, at Charleston", kind: "Event", role: "Talk with Sue Tilley, Daniel Lismore and NJ Stevenson", year: 2024, url: "https://www.charleston.org.uk/event/life-looks-leigh-bowery-and-taboo/" },
    { title: "Leigh Bowery!, at Tate Modern", kind: "Event", role: "His retrospective, made with Nicola", year: 2025, url: "https://www.tate.org.uk/whats-on/tate-modern/leigh-bowery" },
    { title: "Fergus Greer: The Leigh Bowery Sessions, at Michael Hoppen Gallery", kind: "Event", role: "Greer's portraits of him, beside the Tate show", year: 2025, url: "https://www.michaelhoppengallery.com/exhibitions/244-fergus-greer-the-leigh-bowery-sessions-10-portland-road/" },
  ],
  // Jean-Michel Basquiat's special page (Lisa, 16 Dec 2026: "make a really good page for basquiat", and the Netflix film).
  // Facts: Wikipedia (Jean-Michel Basquiat, Gray (band), Beat Bop, Basquiat (film), Jean-Michel Basquiat: The Radiant Child,
  // Boom for Real); Netflix Tudum and Tribeca on the 2026 film. Paintings are typed cards only (the estate holds the rights).
  "Jean-Michel Basquiat": [
    { title: "SAMO", kind: "Art", role: "Sprayed the lines with Al Diaz", year: 1978 },
    { title: "Gray (band)", kind: "Music", role: "Started the band with Michael Holman", year: 1979, card: "Music" },
    { title: "TV Party", kind: "TV", role: "On Glenn O'Brien's show", year: 1979, card: "TV" },
    { title: "Rapture", kind: "Music", role: "The DJ in Blondie's video", year: 1981, card: "Music" },
    { title: "Irony of Negro Policeman", kind: "Art", role: "Painted it", year: 1981 },
    { title: "Untitled (Skull, 1982)", kind: "Art", role: "Painted it: $110.5 million in 2017", year: 1982 },
    { title: "Hollywood Africans", kind: "Art", role: "Painted it; the Whitney", year: 1983 },
    { title: "Beat Bop", kind: "Music", role: "Produced it for Rammellzee and K-Rob and drew the sleeve", year: 1983, card: "Music" },
    { title: "Defacement (The Death of Michael Stewart)", kind: "Art", role: "Painted it", year: 1983 },
    { title: "Warhol–Basquiat show at Tony Shafrazi", kind: "Event", role: "The show he painted with Andy Warhol", year: 1985, card: "Event" },
    { title: "Riding with Death", kind: "Art", role: "Painted it", year: 1988 },
    { title: "Basquiat (1996 film)", kind: "Film", role: "About him: Julian Schnabel's film, Jeffrey Wright plays him", year: 1996, card: "Film" },
    { title: "Jean-Michel Basquiat: The Radiant Child", kind: "Film", role: "About him: Tamra Davis's film", year: 2010, card: "Film" },
    { title: "Boom for Real: The Late Teenage Years of Jean-Michel Basquiat", kind: "Film", role: "About him: Sara Driver's film", year: 2017, card: "Film" },
    { title: "Jean-Michel Basquiat: King Pleasure", kind: "Event", role: "His sisters' show of his work", year: 2022, card: "Event" },
    { title: "Jean-Michel Basquiat (2026 film)", kind: "Film", role: "About him: made with his sisters, on Netflix", year: 2026, card: "Film" },
  ],
  // People the Netflix Basquiat film (2026) shows, new pages 16 Dec 2026 (Basquiat thread). Wikipedia "Al Diaz (artist)",
  // "Rammellzee", "Beat Bop", "Glenn O'Brien", "TV Party", "Downtown 81" (read 16 Dec 2026).
  "Al Diaz": [
    { title: "SAMO", kind: "Art", role: "Sprayed the lines with Jean-Michel Basquiat", year: 1978 },
    { title: "Beat Bop", kind: "Music", role: "Percussion on Basquiat's record", year: 1983, card: "Music" },
    // Catch-up batch B (19 Dec 2026): Wikipedia "Al Diaz (artist)", Howl! Happening's own video of the show's panel.
    { title: "City of Kings", kind: "Event", role: "His show at Howl! Happening, with a panel of first-generation New York writers", year: 2023 },
  ],
  Rammellzee: [
    { title: "Beat Bop", kind: "Music", role: "Raps it, against K-Rob; Basquiat produced it", year: 1983, card: "Music" },
    { title: "Racing for Thunder", kind: "Event", role: "His retrospective at Red Bull Arts New York", year: 2018 },
  ],
  "Glenn O'Brien": [
    { title: "TV Party", kind: "TV", role: "Made and hosted it, with Chris Stein", year: 1978, card: "TV" },
    { title: "Downtown 81", kind: "Film", role: "Wrote it, as New York Beat, and produced it", year: 1981, card: "Film" },
    { title: "Sex (Madonna book)", kind: "Book", role: "Edited it", year: 1992 },
  ],
  // Diego Cortez (Lisa, 16 Dec 2026, Basquiat thread): New York/New Wave gets its own page - its name also kept "New York"
  // and "New Wave" (the music card) from linking apart in our stories. Wikipedia "New York/New Wave", "Diego Cortez".
  "Diego Cortez": [
    { title: "Private Elvis", kind: "Book", role: "His book of Elvis photographs he found in Germany", year: 1978 },
    { title: "No New York", kind: "Music", role: "New York adviser on Brian Eno's record", year: 1978 },
    { title: "New York/New Wave", kind: "Event", role: "Curated it at P.S. 1: more than 100 artists, Basquiat among them", year: 1981, card: "Event" },
    { title: "The Pressure to Paint", kind: "Event", role: "Curated it at the Marlborough Gallery", year: 1982 },
    { title: "Traumdeutung", kind: "Music", role: "His own album", year: 2014 },
  ],
  "John Sex": [
    { title: "John Sex – 'Hustle with My Muscle'", kind: "Music", role: "Sang it" },
    { title: "John Sex – 'Rock Your Body'", kind: "Music", role: "Sang it" },
  ],
  "Nelson Sullivan": [
    { title: "Nelson Sullivan's video diaries", kind: "Film", role: "Shot them", year: 1983 },
    { title: "Nelson Sullivan's World of Wonder", kind: "Film", role: "Made from his tapes", year: 1994 },
  ],
};
