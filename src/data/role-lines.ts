// Who someone is, in a few words, for the page title Google shows (Lisa, 27 Nov 2026, "A1"): "Peppo Vanini – co-owner
// of Xenon nightclub" instead of "Peppo Vanini - Person". Average position 13 and no clicks yet: the title decides the click.
// One line per living-person, In memoriam or character page (src/routes/explore.$slug.tsx head). Cards without a line
// keep their old title. Keep each line short and factual - it comes from the page's own story.
export const ROLE_LINES: Record<string, string> = {
  // Pages behind the top Google searches (Search Console, 26 Oct - 24 Nov 2026)
  "peppo-vanini": "co-owner of Xenon nightclub, New York",
  "lahoma-van-zandt": "drag queen, Celebrity Club co-host",
  // Search pages, 4 Dec 2026 (pages Google sent visitors to on 3 Dec).
  "mapplethorpe-look-at-the-pictures": "Fenton & Randy's 2016 film",
  "erich-conrad": "host of Beige at B Bar, New York",
  "clara-the-carefree-chicken": "Ernie Glam's Disco 2000 character",
  "aileen-mehle": "society columnist",
  "house-of-xtravaganza": "the ballroom house of Angie Xtravaganza",
  "laurie-pike": "host of Manhattan Cable",
  "lynn-wagenknecht": "co-owner of the Odeon and Nell's",
  "serge-becker": "designer of MK and Club USA",
  "angie-xtravaganza": "mother of the House of Xtravaganza",
  // Search pages, 12 Dec 2026 (Lisa "change both now"): "haoui montaug" 95 impressions at position 5.7, no click.
  "haoui-montaug": "Danceteria doorman & No Entiendes host",
  "shawn-hausman": "Area co-founder and Standard hotels designer",
  "anita-sarko": "Mudd Club and Danceteria DJ",
  "stephen-sprouse": "fashion designer",
  "howie-pyro": "Mudd Club kid, punk bassist and DJ",
  "tish-gervais": "Brian Belovitch's name in the 70s and 80s",
  // Search Console 24-30 Nov 2026: two clicks on the Library page of Musto's piece.
  "the-death-of-downtown": "Village Voice, 1987",
  // Search pages, 6 Dec 2026 (first Google click, Search Console 28 Nov-4 Dec): the title read "Bad Boy nights at
  // Danceteria - Event" and the description only "Trey's", so nothing said whose night it was (S04E07 Trey Speegle, S01E05).
  "bad-boy-nights-at-danceteria": "Trey Speegle's men-only show",

  // Living-person pages
  "kim-hastreiter": "co-founder of Paper magazine",
  rupaul: "drag superstar from Atlanta",
  madonna: "pop star, Danceteria days",
  "junior-vasquez": "Sound Factory DJ",
  "boy-george": "Culture Club singer and London club kid",
  "liza-minnelli": "Cabaret star and Studio 54 regular",
  "debbie-harry": "Blondie singer",
  "dj-keoki": "Club Kids' superstar DJ",
  "lady-bunny": "drag queen and Wigstock founder",
  "mick-jagger": "Rolling Stones singer",
  "patrick-mcmullan": "party photographer",
  "jose-xtravaganza": "voguer from the House of Xtravaganza",
  "marc-jacobs": "fashion designer",
  "jean-paul-gaultier": "Paris fashion designer",
  marilyn: "London Blitz kid and 80s pop star",
  "david-lachapelle": "photographer",
  "grace-jones": "singer, model and club queen",
  "iggy-pop": "Stooges singer",
  cher: "singer and actor",
  "david-glamamore": "drag queen and designer",
  "naomi-campbell": "supermodel",
  "steve-mass": "founder of the Mudd Club",
  "benjamin-liu": "Andy Warhol's assistant",
  "kenny-scharf": "painter, Club 57 and Mudd Club",
  "michael-holman": "filmmaker, Basquiat's band Gray, Graffiti Rock",
  // Search pages, 17 Dec 2026: his title read "Fab 5 Freddy - Person"; he talks in Netflix's 2026 Basquiat film.
  "fab-5-freddy": "Club 57, Mudd Club hip-hop, Basquiat's friend",
  "meryl-streep": "actor",
  "steve-lewis": "club operator and nightlife writer",
  "gabriel-rotello": "OutWeek founder and musician",
  "mathu-andersen": "make-up artist",
  "thairin-smothers": "Hotel 17 club kid",
  "blaine-trump": "society philanthropist",
  "bianca-jagger": "Studio 54 queen and campaigner",
  "rudy-giuliani": "former mayor of New York",
  "lynn-yaeger": "fashion writer",
  "kim-kardashian": "Paper cover star",
  "john-waters": "Baltimore film-maker",
  "kenny-kenny": "club doorman",
  "stevie-nicks": "Fleetwood Mac singer",
  "ross-bleckner": "painter, Mudd Club landlord",
  "mr-pearl": "corsetier",
  tabboo: "Pyramid star and painter",
  "angie-bowie": "David Bowie's first wife",
  "cyndi-lauper": "singer",
  "imelda-marcos": "former First Lady of the Philippines",
  sting: "Police bassist and singer",
  "paris-hilton": "Heatherette model",
  "jack-nicholson": "film star",
  "oprah-winfrey": "talk-show host",
  beyonce: "singer",
  "cornelia-guest": "debutante of the decade",
  "calvin-klein": "fashion designer",
  "sarah-jessica-parker": "Sex and the City star",
  "jennie-livingston": "director of Paris Is Burning",
  "sherry-vine": "drag star",
  "chloe-sevigny": "actor and downtown girl",
  "bette-midler": "singer, the Divine Miss M",
  "rosie-o-donnell": "comedian and talk-show host",
  "david-letterman": "late-night host",
  "pauley-perrette": "actor, once a club bartender",
  "geraldo-rivera": "talk-show host",
  "jenna-jameson": "Heatherette model",
  "britney-spears": "pop star",
  "diana-ross": "singer",
  "lady-gaga": "pop star",
  "bob-colacello": "Interview editor",
  "steven-meisel": "fashion photographer",
  "billy-idol": "punk singer",
  "idalis-deleo-n": "Palladium bartender and Seduction singer",
  "norma-kamali": "fashion designer",
  "leonardo-dicaprio": "actor, Tunnel days",
  "richard-hell": "punk singer and writer",
  "patti-smith": "poet and singer, CBGB",
  "cindy-adams": "New York Post gossip columnist",
  "nick-cave": "artist of the Soundsuits",
  "kate-moss": "model",
  "tracey-africa": "model on the Clairol box, House of Africa",
  "elizabeth-saltzman": "fashion editor and stylist",
  "donna-karan": "fashion designer, DKNY",
  "philip-sallon": "London club host, the Mud Club",
  "anna-wintour": "editor of Vogue",
  "tony-defries": "David Bowie's manager, MainMan",
  "philip-glass": "composer",
  "ian-schrager": "co-owner of Studio 54 and the Palladium",
  "jim-fouratt": "gay-rights activist, co-founder of Danceteria",
  "ellen-degeneres": "comedian and talk-show host",
  "tony-shafrazi": "art dealer, Keith Haring's gallery",
  "francesco-clemente": "painter",
  "andre-walker": "fashion designer from Brooklyn",
  "john-galliano": "fashion designer",
  "barbra-streisand": "singer and actor",
  "kelly-osbourne": "TV star, walked for Heatherette",
  "steven-tyler": "Aerosmith singer, Liv Tyler's father",
  "gloria-gaynor": "disco singer, I Will Survive",
  "todd-rundgren": "musician and producer",
  sade: "singer",
  "romy-haag": "queen of Berlin nightlife, Chez Romy Haag",
  danilo: "hairstylist",
  "kabuki-starshine": "Club Kid and make-up artist",
  "john-taylor": "bassist of Duran Duran",
  "grandmaster-flash": "hip-hop DJ from the Bronx",
  "laurie-metcalf": "actor, Steppenwolf",
  "lil-nas-x": "rapper",
  "jen-gatien": "film producer, Peter Gatien's daughter",
  "linda-evangelista": "supermodel",
  "brian-butterick": "Pyramid Club's Hattie Hathaway",

  // In memoriam
  "andy-warhol": "Pop artist",
  "malcolm-mclaren": "Sex Pistols manager",
  "keith-haring": "artist",
  // Search pages, 15 Dec 2026 (Search Console 7-13 Dec): "klaus nomi" 19 impressions, no click - "countertenor and
  // performer" said nothing a fan would know him by. His page's own story: Bowie put him on SNL in 1979.
  "klaus-nomi": "New Wave countertenor who sang with Bowie",
  "ivana-trump": "socialite",
  "liz-smith": "gossip columnist",
  "nelson-sullivan": "downtown video diarist",
  "jean-michel-basquiat": "artist, SAMO",
  "diego-cortez": "Mudd Club co-founder, New York/New Wave curator",
  "al-diaz": "SAMO with Basquiat, graffiti writer",
  "jennifer-goode": "Area's prop girl, Basquiat's girlfriend",
  "michael-stewart": "artist, Basquiat's Defacement",
  "rammellzee": "Beat Bop, Gothic Futurism",
  "glenn-o-brien": "TV Party, Interview, Downtown 81",
  "annina-nosei": "SoHo dealer, Basquiat's first solo show",
  "leigh-bowery": "performer and Taboo club host",
  "thierry-mugler": "couturier",
  "brooke-astor": "philanthropist",
  "edie-sedgwick": "Warhol superstar",
  "annie-flanders": "founder of Details magazine",
  // Search pages, 14 Dec 2026: "andre melendez" 20 impressions at position 19.8 (6-12 Dec), no click - "club kid" alone
  // never said which scene. The Limelight is his page's own room and timeline line (1990s).
  "andre-angel-melendez": "Limelight club kid",
  "sylvia-miles": "actor",
  "vivienne-westwood": "punk fashion designer",
  "john-sex": "performer",
  "steve-rubell": "Studio 54 co-owner",
  "jayne-wrightsman": "art collector",
  halston: "fashion designer",
  "international-chrysis": "showgirl",
  "dean-johnson": "singer of Dean and the Weenies",
  "egon-von-furstenberg": "prince and fashion designer",
  "james-revson": "Revlon heir and society writer",
  "azzedine-alai-a": "couturier",
  "lance-loud": "An American Family star",
  "robert-mapplethorpe": "photographer",
  "cynthia-heimel": "writer",
  "diana-vreeland": "fashion editor",
  divine: "drag star and actor",
  "andre-leon-talley": "fashion editor",
  "antonio-lopez": "fashion illustrator",
  "edith-massey": "the Egg Lady of Pink Flamingos",
  "holly-woodlawn": "Warhol superstar",
  "patrick-mccarthy": "editor of WWD and W",
  // Short enough to stay in the title next to "Trojan (Gary Barnes)" (search pages, 2 Dec 2026).
  trojan: "Leigh Bowery's partner in looks",
  "allan-carr": "producer of Grease",
  "iris-love": "archaeologist",
  "steve-strange": "New Romantic singer and club host",
  "candy-darling": "Warhol superstar",
  "david-wojnarowicz": "artist and writer",
  "fabrice-simon": "fashion designer",
  "frankie-knuckles": "godfather of house music",
  "fred-hughes": "Andy Warhol's business manager",
  "john-duka": "New York Times fashion writer",
  "judy-blame": "stylist and jewellery maker",
  "pepper-labeija": "mother of the House of LaBeija",
  "cookie-mueller": "Dreamlander and writer",
  "david-cole": "C+C Music Factory",
  "dorian-corey": "drag performer, Paris Is Burning",
  "herb-ritts": "photographer",
  "jackie-curtis": "Warhol superstar and playwright",
  "larry-levan": "Paradise Garage DJ",
  "marcus-leatherdale": "photographer",
  nico: "singer and Warhol superstar",
  "richard-frank": "actor",
  "way-bandy": "make-up artist",
  "wendy-wild": "singer, Pulsallama",
  "willi-ninja": "godfather of voguing",
  "anya-phillips": "punk stylist and manager",
  "arthur-bell": "Village Voice columnist",
  "david-schneiderman": "Village Voice editor",
  "don-hill": "Cat Club owner",
  "donald-baechler": "painter",
  "whitney-houston": "singer",
  "ethyl-eichelberger": "drag performance artist",
  "flawless-sabrina": "drag pageant pioneer",
  "gary-austin": "founder of the Groundlings",
  "greer-lankton": "doll artist",
  "hector-xtravaganza": "father of the House of Xtravaganza",
  "henry-geldzahler": "curator",
  "lara-parker": "Dark Shadows actor",
  "luciano-anselmino": "art dealer",
  "octavia-st-laurent": "ballroom star",
  "pat-ast": "Halstonette and actor",
  // Search pages, 8 Dec 2026: its title read "Evening Magazine (KING 5) - TV", which says nothing to a searcher.
  "evening-magazine": "Seattle arts and culture TV show",
  "patti-astor": "Fun Gallery founder",
  "terence-sellers": "writer",
  "tina-chow": "model and jewellery designer",
  "william-a-henry-iii": "Time culture critic",
  "hilly-kristal": "founder of CBGB",
  "mark-kamins": "Danceteria DJ",
  "paris-dupree": "founder of the House of Dupree",
  "stephen-saban": "nightlife columnist",
  "jenny-go-getter": "Tunnel party hostess, now novelist Jennifer Banash",
  "colleen-weinstein": "Nightclub designer: the Jefferson, The World, Limelight",
  "julie-jewels": "Original club kid who won Face at a Harlem ball",
  "michael-tronn": "Tunnel kid from the Upper East Side",
  "magenta": "Tunnel kid in the basement",
  "oliver-twisted": "Tunnel kid in the basement",
  "harley-quinn": "Tunnel kid in the basement",
  "fuchsia-dahl": "Tunnel kid in the basement",
  "stephan-lupino": "photographer of Area and The World",
  "balade-de-l-amour": "Susanne Bartsch's Paris Love Ball, 1992",
  "mario-testino": "Fashion photographer, in drag at the Love Ball",
  "love-ball": "Susanne Bartsch's AIDS benefit ball, Roseland 1989",
  voguing: "The dance of the Harlem ballroom houses",
  "no-entiendes": "Haoui Montaug's cabaret night at Danceteria",
  "club-crowd-on-the-oprah-winfrey-show": "with James St. James",
  "petting-zoo-party": "Really Denise and Jenny Go-Getter's party in the Tunnel basement",
  "christopher-street": "The West Village street of Stonewall and the piers",
  "david-ian-xtravaganza": "House of Xtravaganza, Elements of Vogue",
  "venus-xtravaganza": "House of Xtravaganza, Paris Is Burning",
  // Search pages, 7 Dec 2026: Italian visitors on the Palladium pages landed here; the title read "Jennifer Rubell - Person".
  "jennifer-rubell": "food artist, Steve Rubell's niece",
  // Search pages, 10 Dec 2026 (Search Console 2-8 Dec): "house of magnifique" 31 impressions, no click, title read
  // "House of Magnifique - Organisation"; "the fabulous pop tarts" got its first click, title read "... - Music".
  // Search pages, 11 Dec 2026: "michelle visage house of magnifique" is the query next to "house of magnifique" (84
  // impressions 3-9 Dec, page position 6.5), so her name goes in the title too.
  "house-of-magnifique": "Michelle Visage's voguing house",
  "fabulous-pop-tarts": "Fenton Bailey & Randy Barbato's band",
  // Search pages, 11 Dec 2026: "drew elliott" 6 impressions, no click; the title read "Drew Elliott - Person". His Paper
  // title from Wikipedia "Drew Elliott" (chief creative officer; left for MAC Cosmetics in 2019).
  "drew-elliott": "Paper magazine's chief creative officer",
  // Search pages, 12 Dec 2026: the page's first Google click (4-10 Dec); its title read "Pop Tart (Cherry Vanilla) - Book".
  "pop-tart": "book of poems",
};

// The search snippet in our own words, where the page's first story line makes a poor one (search pages, 7 Dec 2026).
// Only what the page itself says; "<Name>: " goes in front and the episode codes after it when they still fit.
/** Whole hand-written titles for A–Z pages whose name leaves no room for what people search with (search pages, 15 Dec
 *  2026: "transfigured brian belovich" 15 impressions, no click - the memoir's 56-character full title filled the title and
 *  never named Brian Belovitch). Within 65 characters with " | Night Fever"; used before the ROLE_LINES title. */
export const SEARCH_TITLES: Record<string, string> = {
  // Search pages, 16 Dec 2026: "cbgb" new, 17 impressions, no click (position ~50 the week before). "punk" and the Bowery
  // are what people know it for; "New York club" said neither.
  cbgb: "CBGB (1973–2006) – punk club, 315 Bowery, New York",
  // Jean-Michel Basquiat's page (Lisa, 16 Dec 2026: the Netflix film is out and people will search for the references): the
  // places and the band the film and the guests talk about, instead of "artist, SAMO".
  "jean-michel-basquiat": "Jean-Michel Basquiat: SAMO, Mudd Club, Area & Gray",
  // Search pages, 21 Dec 2026: Bing "exposition new wave 1981 new york" - people search it as an exhibition, a word the
  // title and snippet never used.
  "new-york-new-wave": "New York/New Wave 1981: Basquiat's PS1 exhibition",
  "gray-band": "Gray: Basquiat and Michael Holman's band",
  "beat-bop": "Beat Bop (1983): Rammellzee vs. K-Rob, by Basquiat",
  // Search pages, 17 Dec 2026: Diego Cortez's role line did not fit beside his years, so the title read only "in memoriam";
  // the Mudd Club's said "New York club" and nothing people search it for since the Netflix film.
  "diego-cortez": "Diego Cortez (1946–2021) – Mudd Club, Basquiat, PS1",
  "mudd-club": "Mudd Club (1978–1983): Tribeca club, Basquiat, Gray",
  "trans-figured-my-journey-from-boy-to-woman-to-man": "Trans Figured (2018) – Brian Belovitch's memoir",
};

export const SEARCH_DESCRIPTIONS: Record<string, string> = {
  // Search pages, 19 Dec 2026: /explore/dean-johnson keeps getting clicks (Search Console 11-17 Dec) but its line was his
  // story's opening ("Six foot six, bald and unafraid. He came to study film...") cut mid-list. From his page's timeline.
  "dean-johnson": "six-foot-six singer of Dean and the Weenies at the Pyramid and Danceteria, who started Rock 'n' Roll Fag Bar at the World and HomoCorps at CBGB.",
  // 204 impressions in a week, no click yet (Search Console 29 Nov-5 Dec): say when, where and with whom.
  // Search pages, 9 Dec 2026 (270 impressions, 1 click, 1-7 Dec): his marriage to Victoria Tennant too, the other thing
  // people know his name from (Wikipedia "Victoria Tennant", citing Contemporary Theatre, Film and Television, 2008).
  // Search pages, 22 Dec 2026 (49 impressions, no click, 14-20 Dec): the answer first - who he was and that he died in 2012.
  "peppo-vanini": "Swiss restaurateur who opened Xenon with Howard Stein in June 1978 in Henry Miller's Theatre; married to Victoria Tennant, 1969–1976; died 2012.",
  // Her line was cut mid-sentence with "…".
  "jennifer-rubell": "Steve Rubell's niece and Lincoln Palsgrove IV's high-school best friend - with her he went straight in at the Palladium in 1985.",
  // Search pages, 8 Dec 2026 (no click yet in a week): Pat Ast's line ran to 176 characters and Google cut it.
  "pat-ast": "Halston's larger-than-life saleswoman and Halstonette, who popped out of a cake at his 1972 show and played the landlady in Warhol's Heat.",
  // Haoui Montaug, 22 impressions: the clubs plus the cabaret people search him for.
  // 12 Dec 2026 (95 impressions, no click): the Beastie Boys too, as his page's own intro says.
  "haoui-montaug": "the doorman of Hurrah, the Mudd Club, Danceteria and Studio 54 whose No Entiendes cabaret gave Madonna and the Beastie Boys early stages.",
  // Greer Lankton, 26 impressions: the dolls plus the Area invitation photo with Warhol.
  "greer-lankton": "East Village artist of life-size, hand-sewn dolls, who dressed Einstein's windows and posed for Area's invitation with Warhol and Mapplethorpe.",
  // Search pages, 8 Dec 2026 (second list, 30 Nov-6 Dec): Stephan Lupino's first click - say what he shot.
  "stephan-lupino": "Croatian photographer of 1980s New York nights, who set up a studio in Area's bathroom and made a 1988 book of The World.",
  // "transfigured brian belovich", 16 impressions: the memoir's card says whose it is and what it tells.
  "trans-figured-my-journey-from-boy-to-woman-to-man": "Brian Belovitch's 2018 memoir of life as Natalia and Tish Gervais.",
  // Search pages, 9 Dec 2026: "klaus nomi" new (12 impressions); his own story line was cut after "sang Saint-Saëns."
  "klaus-nomi": "German countertenor who stopped the show at New Wave Vaudeville in 1978 and sang behind David Bowie on SNL in 1979.",
  // /explore/tunnel, 68 impressions without a click (1-7 Dec): the line was cut at "named for its main room". Where it
  // was, the train tracks and the two eras people search it for (club page story, src/data/club-profiles.ts).
  tunnel: "New York club (1986–2001) on Twelfth Avenue, train tracks in its floor; the Club Kids began in its basement, Peter Gatien ran it from 1992.",
  // Search pages, 10 Dec 2026 (Search Console 2-8 Dec). "house of magnifique" 31 impressions, no click: the line was
  // "One of the houses at the Love Ball." Now from its new story (src/data/person-profiles.ts, from the episodes).
  "house-of-magnifique": "voguing house of New York's late-80s ball scene - Michelle Visage's house, Cesar Valentino its father, at the first Love Ball in 1989.",
  // "the fabulous pop tarts", first click: the line read "Fenton and Randy's band. covered on the WOW page." (a research note).
  "fabulous-pop-tarts": "Fenton Bailey and Randy Barbato's band at the Pyramid and Danceteria; no label would sign them, so they started one: World of Wonder.",
  // /explore/cbgb, 60 impressions without a click (2-8 Dec): the line opened on country, bluegrass and blues. What people
  // search it for first - punk, the Bowery, the bands - from the club page's own timeline and its "Told us about it" list.
  // Search pages, 18 Dec 2026: "cbgb-omfug" new (10 impressions, no click, Search Console 10-16 Dec) - the full name on the
  // awning was only in the page's schema, not in what Google shows.
  // Search pages, 25 Dec 2026: "what does cbgb stand for" (new, Search Console 17-23 Dec) - the answer in the snippet.
  // Search pages, 26 Dec 2026: "54 studio new york" (2 weeks running) and "what year did studio 54 close" - the answer in
  // the snippet, from the club page's own timeline.
  "studio-54": "Rubell and Schrager's disco at 254 West 54th Street, opened 26 April 1977, closed 1980; reopened 1981 to 1986. Now a Broadway theatre.",
  cbgb: "the Ramones and Blondie's punk club, 315 Bowery (1973–2006); CBGB & OMFUG = Country, BlueGrass, Blues and Other Music For Uplifting Gourmandizers.",
  // Search pages, 11 Dec 2026: the line was "Started as a Paper intern - Mickey calls him the grandson to Kim's mum." (S4E2
  // 00:44:53). Who he became, from his own page's timeline (Break the Internet, Paper, Nov 2014) and Wikipedia (MAC, 2019).
  "drew-elliott": "Paper intern turned chief creative officer, behind Kim Kardashian's 2014 Break the Internet cover; later MAC's global creative director.",
  // Search pages, 12 Dec 2026: first click (4-10 Dec). The line was "Cherry's book of poems, read at her first reading." Where
  // and why, from S3E5's Rattazzi's row (01:00:34: its private room, on her birthday, so nobody could boo).
  "pop-tart": "her book of poems, read at her first poetry reading - in Rattazzi's private room, on her birthday, so nobody could boo.",
  // Search pages, 14 Dec 2026 (Search Console 6-12 Dec): Steve Mass's first Google click. The line was cut after "who let
  // teenagers' ideas happen" and never said when or where. From his own page's story and timeline (White Street 1978,
  // Chi Chi Valenti on the door S6E3 00:20:33, Johnny Dynell with no records in the booth S6E3 00:05:56, Berlin 2001).
  // 16 Dec 2026 (Basquiat on Netflix): Jean-Michel Basquiat on the dance floor too (Richard Boch, S2E11 00:24:16).
  "steve-mass": "founder of the Mudd Club, opened in 1978 on White Street: Chi Chi Valenti on the door, Johnny Dynell DJing, Jean-Michel Basquiat dancing.",
  // Netflix's Jean-Michel Basquiat came out 11 Dec 2026 (Lisa, 16 Dec 2026: "let's make sure we lift these afterparty pages
  // up"): Basquiat's own page, his friends in the film and the man who ran his club.
  "jean-michel-basquiat": "SAMO, the Mudd Club, Gray and Area, as the Night Fever guests who knew him tell it, and who's who in the 2026 Netflix film.",
  // Search pages, 17 Dec 2026: the page puts "<Name>: " in front, so these six lines read "Al Diaz: Al Diaz made...",
  // "Glenn O'Brien: Glenn O'Brien: ..." in Google. Same facts, without the name twice.
  "al-diaz": "made SAMO with Jean-Michel Basquiat in 1978, played on Beat Bop and talks in Netflix's 2026 Basquiat film. His story, timeline and friends.",
  "jennifer-goode": "Eric Goode's sister, Area's prop girl and Jean-Michel Basquiat's girlfriend from 1984 to 1987, who talks in Netflix's 2026 Basquiat film.",
  "michael-stewart": "the young artist who died after his 1983 arrest at a New York subway station - the death Jean-Michel Basquiat painted in Defacement.",
  "rammellzee": "graffiti writer, painter and rapper of Gothic Futurism, whose 1983 Beat Bop with K-Rob was produced by Jean-Michel Basquiat.",
  "glenn-o-brien": "TV Party, Andy Warhol's Interview and Downtown 81, the film he wrote for Jean-Michel Basquiat - later Madonna's Sex and GQ's Style Guy.",
  "gray-band": "the noise band Jean-Michel Basquiat started with Michael Holman in 1979, named after Gray's Anatomy: the Mudd Club, CBGB, Max's, Hurrah.",
  "beat-bop": "Rammellzee vs. K-Rob (1983), produced by Jean-Michel Basquiat on his own label in a sleeve he drew - one of the most valuable rap records.",
  "new-york-new-wave": "Diego Cortez's 1981 exhibition at P.S. 1, now MoMA PS1: over 100 downtown artists, and Jean-Michel Basquiat's first big showing as SAMO.",
  "diego-cortez": "Mudd Club co-founder and curator of New York/New Wave at MoMA PS1 in 1981, the show that put Jean-Michel Basquiat's paintings on the map.",
  "annina-nosei": "The SoHo dealer who gave Jean-Michel Basquiat her basement as a studio and his first American solo show, at 100 Prince Street in 1982.",
  "kenny-scharf": "Club 57 and Mudd Club painter, Keith Haring's classmate and Jean-Michel Basquiat's friend - he talks in Netflix's 2026 Basquiat film.",
  "michael-holman": "Basquiat's friend and bandmate in Gray, who threw the 1979 Canal Zone party and made Graffiti Rock, the first hip-hop TV show.",
  // Search pages, 17 Dec 2026 (Netflix's Jean-Michel Basquiat, out 11 Dec): the Mudd Club line never named him; Fab 5
  // Freddy had only "Came out of Club 57." From the club page (77 White Street S2E11, Gray's story) and his episode rows
  // (Club 57 S1E10, the hip-hop nights S2E11 01:04:08, Beyond Words S5E5 00:36:21), Basquiat's friend from his film pages.
  "mudd-club": "New York club (1978–1983) at 77 White Street, opened by Steve Mass with Diego Cortez and Anya Phillips: Basquiat danced there, Gray played.",
  "fab-5-freddy": "graffiti artist and hip-hop pioneer from Club 57, who curated Beyond Words at the Mudd Club in 1981 - Jean-Michel Basquiat's friend.",
  // "andre melendez" 20 impressions, position 19.8, no click: the line opened on his childhood and never named the scene
  // or the film people know his story from. All from his In memoriam page (story, timeline: Limelight, wings, Party Monster).
  // Search pages, 16 Dec 2026: the line was cut at "named, Rudolf says." Who opened it, where, and who played (its own
  // timeline: 30 West 21st Street 1982, Madonna 1982, Ruth Polsky's bookings 1983-84). Bing: "rudolf pieper danceteria".
  danceteria: "New York club (1980–1986) opened by Rudolf Piper and Jim Fouratt, four floors on West 21st Street: Madonna, New Order, the Smiths and Sade.",
  "andre-angel-melendez": "Colombian-born Limelight club kid known for his white feathered wings, killed in 1996 at 24 - the story behind Party Monster (2003).",
};
