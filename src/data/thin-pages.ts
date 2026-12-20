// Thin pages kept out of Google (Lisa, 20 Dec 2026, "Both" on "How do you want to win back Google after the core
// update?", then "yes, whatever gets us better seo"). Google's December 2026 core update pushed the whole site off page
// one (impressions ~300/day to 4-8/day, 14-18 Dec). The likeliest reason is the many short template pages, so these
// stay on the site, in the A–Z and in the Library, but get "noindex, follow" and leave the sitemap.
//
// How the list was made (thread "Win back Google after the core update", 20 Dec 2026): every page in the live sitemap
// (3,036) was read and the words of its own text counted (inside <main>, without menus and footer). These are the
// pages with fewer than 100 different words. Left out on purpose: pages with 5+ Google impressions in the last 3 months
// (none of the thin pages ever had a click), person pages and In memoriam pages (the roll-outs fill those), guests,
// and cards that have a double in the Library (designers, shops, films: the merge thread makes those one page).
//
// A page that gets real content of its own (a story, facts, works, pictures with captions) comes OFF this list in the
// same PR, so Google can index it again. Re-measure about once a month (runbook: project files seo-trim-dec2026/).

const CARDS = `
  1845-masquerade-law a-night-at-studio-54 absolut-vodka ace-hotel-new-york acid-house adam-ant
  adele adidas aerosmith afrika-bambaataa-planet-rock alan-rish alanis-morissette
  alexa alexis-del-lago alexis-dibiasio alice-cooper amazon america
  american-mafia anderson-cooper andy-cohen angela-janklow animal ann-margret
  annie-sprinkle anthony-haden-guest aphrodita armani art-basel-miami-beach asbury-park
  aspen assassination-of-lord-moyne athens-georgia australia avenue-c baaits-two-spirit-powwow
  baby-jane-holzer backstreet bad-brains bailey bainbridge-island banksy
  barry-manilow bartschland basil-twist battery-park bbc beatles
  beauregard-houston-montgomery bebe-s-21st-birthday-with-mick-jagger-and-john-lennon belinda-carlisle bernadette-peters bernard-zette-s-theme-characters beverly
  beverly-johnson big-freedia billy-beyond bjo-rk blond-ambition-world-tour bob-dylan
  bob-gruen bobby-bradley bodacious-ta-ta-s boob bootsy-collins brains
  brandon-voss brenda-vaccaro bret-easton-ellis brian-eno brian-mcnally brian-rabin
  brian-thomson bridgehampton broad brooke brooklyn-academy-of-music brooklyn-federal-court
  bruce-labruce bruce-weber buena-park cairo calvin-klein-inc canada
  candace-bushnell capitol-records cardi-b carlyn carmen-d-alessio carol-burnett
  cassandra-peterson cathedral-of-st-john-the-divine catherine-guinness catholic-church cats-the-jellicle-ball cesar-valentino
  channel-4 charles-busch chicks-on-speed chip-duckett chris-stein cindy-crawford
  cirque-du-soleil clancy claridge-s cleveland clipse club-57-pop-versus-mudd-club-black
  club-a club-heaven club-kid-nightlife-awards club-kids-on-phil-donahue cnn cockettes
  conde-nast cornwall-ontario cortlandt-alley country-club courtney-love covergirl
  crosby-street cross curtis-sharp-jr dallas damned dan-aykroyd
  daniel-auster daniel-lismore danny-tenaglia dany-johnson darren-star david-bowie-on-saturday-night-live
  david-byrne david-depino david-guetta david-ilku david-morales david-shore
  death-of-michael-alig debbie-gibson debbie-mazar delano desi-s-older-brother detroit
  devo diane-von-fu-rstenberg dinah-prince dionne-warwick disappearance-of-angel-melendez disco-truck
  disney dita-von-teese dixon-place dj-andy-anderson dj-dmitry dolph-lundgren
  don-johnson drag-explosion-slideshow drag-trapeze-show-at-gg-s-barnum-room drew-barrymore drug-enforcement-administration edith-o-hara
  el-sombrero electroclash-festival elements-of-vogue elks-lodge elton-john elvis-costello
  empire-diner erik-estrada experimental-theatre-wing fab-5-freddy fashion-week fbi
  fenton-s-on-camera-look fiorucci-store-new-york floyd folies-berge-re fox fran-lebowitz
  france frank-roccio funkmaster-flex gabriel gargoyles gay-and-lesbian-youth-of-new-york
  george-kranz givenchy glitter-rock god-s-love-we-deliver goth graffiti
  greenwich-avenue grunge guns-n-roses gwen-stefani haight-ashbury hamptons
  hapi-phace harvard-university havana-cuba hawaii hbo heart-of-glass-blondie
  heather hells-angels heritage-usa heroin-chic hollywood-bowl honey-dijon
  horatio-street house-music house-of-aviance house-of-dupree house-of-field-ball house-of-field-grand-street-ball
  house-of-labeija house-of-omni house-of-pancakes houston-street howard-johnson-s hudson-street
  hugh-laurie ice-capades illinois iman industrial-music international-best-dressed-list
  ireland it-twins italy jamaica james-s-on-camera-look james-s-pizza-slice-outfit
  jamie-lee-curtis jane-fonda jane-hotel janet janet-street-porter jennifer
  jennifer-rubell jenny-holzer jenny-s-black-patent-gimp-mask jeremy-scott jerry-hall jesse-saunders
  jewel-box-revue jimmy-harry jimmy-james jimmy-page joan-jett joanne
  jodie-foster john-argento john-boy john-cale john-cameron-mitchell john-jellybean-benitez
  john-kelly john-malkovich john-sex-s-unicorn-hairdo-with-the-circus-unicorn john-travolta johnny-rotten julian-schnabel
  juliette-lewis junior-league justin-strauss kansas-city katy-perry keith-haring-s-memorial-at-st-john-the-divine
  keith-haring-s-rolling-stone-interview keith-haring-shoes-in-making-mr-right kembra-pfahler keni-valenti kenny-gets-sober kestutis-nakas
  kevin-aviance-din-da-da kevin-jz-prodigy kiss kitty-meow knott-s-berry-farm kris-jenner
  kylie-minogue la-copia lacma ladies-and-gentlemen ladies-auxiliary-of-the-lower-east-side lady-fag
  lauren-pine le-sept lene-lovich les-ballets-trockadero lexington-avenue lil-kim
  lila little-nell-do-the-swim liv-tyler liverpool logo-tv lollapalooza
  london-punk lotto louvre lower-east-side-girls-club lypsinka mac-cosmetics
  macaulay-culkin macdougal-street madison madonna-burning-up madonna-s-wedding mainman
  making-mr-right-s-80s-fashions man-parrish-hip-hop-be-bop manchester manhattan-public-access-cable marc-berkley marc-shaiman
  margot-robbie mariah-carey marilyn-manson marisa-berenson maritime-hotel martha-plimpton
  martin-scorsese mary-boone maryland maureen-s-90th-birthday-at-claridge-s maurice-brahms mavis
  may-pang mcdonald-s mel-ottenberg michael-and-keoki-s-30th-street-apartment michael-clancy michael-economy
  michael-milken middle-east miss-guy-as-sharon-tate-s-ghost miss-shannon mission-of-burma missy-elliott
  mistress-formika monica-lewinsky monique montreal morgan-mcmichaels morticia-addams
  moschino mtv-video-music-awards museum-at-fit myra-lewis nan-goldin nasa
  nashville nellie-olesons nelly-hot-in-herre netflix new-jersey-nightingales new-orleans
  new-romantic new-york-city-police-department nicki-minaj nicole-kidman night-fever-s01e01-dianne-brill nina-hagen
  no-wave now-explosion numbers nyc-dance-music oasis occupy-wall-street
  ohio olympics ontario onyx orange-county outlaw-parties
  oxford oz paige-powell pamela-anderson pan-am paramount-hotel
  park pasadena pat-cleveland patti-d-arbanville paulina-porizkova peaches
  peanuts perfidia perry-farrell pet-shop-boys peter-staley pharrell-williams
  philippines phoenix pittsburgh planet-fred-from-jupiter playboy-mansion plexiglass-bar-over-topographic-maps
  potassa-de-la-fayette pretenders princess-deondra psychedelic-furs punk pussy-riot-protests
  q-tip quaaludes r-couri-hay raven raven-o raves
  rca-records rebecca-weinberg red-hot-chili-peppers reno republican-party revlon
  rhode-island-school-of-design richard-grant richard-hartley rick-astley rick-wakeman ringling-bros-and-barnum-and-bailey-circus
  ripples rizzoli robert-cliville-s robert-de-niro robert-freeze-riggs robin-byrd
  robin-s-show-me-love rockabilly rockefeller-center rod-stewart rome room-service
  roundhouse rubin-hall rufus-wainwright run-dmc rupaul-born-naked rupaul-can-i-get-an-amen
  rupaul-s-dragcon s-express sa-o-paulo saginaw-michigan sally-randall-look san-diego
  sandra-bernhard santa-fe schiaparelli scott-wittman scotto sean-combs
  sean-penn seattle sebastian seth-green sexual-offences-act-1967 sheila-e
  silver-hill-hospital simon-doonan simon-le-bon siouxsie-sioux slim-menswear-inspired-trousers soho-london
  soho-playhouse solar-eclipse-of-8-april-2024 sophia-lamar south-street-seaport southern-california space
  spain spyros-niarchos st-patrick-s-day-party-with-patrick-mcmullan standard starbooty staten-island
  stephen-burrows steps steve-cohen steven-klein stray-cats strippergram
  sunset-strip susan-martin susan-sarandon suzygate switzerland t-rex
  tama-janowitz tampa-florida tasty-tim taylor-swift tenth-avenue terri-nunn
  texas theatre-of-the-ridiculous tiktok tina-brown tom-cruise tom-daley
  tom-scully tommy-boy-records tony-senecal tony-visconti tracks-dc trade
  trax-records trinity-school ts-madison turtle-conservancy twitter two-tons-o-fun
  u2 united-kingdom universal-mother university-of-pennsylvania upper-west-side v2-records
  valerie-steele vanessa-paradis versace vietnam-war-protests viva voluptuous-horror-of-karen-black
  walt-disney-world warhol-s-montauk-estate warren-beatty west-end west-hollywood white-party
  white-trash wilhelmina-models williamsburg-bridge-outlaw-party winter-music-conference woodstock woody-allen
  world-of-wonder-founded world-war-ii wow-presents-plus xtravaganza-ball yippies yoko-ono
  yonkers yuki zumanity
`;

const LIBRARY = `
  art/b-52-s-bouncing-off-the-satellites art/cotton-club-advertisement-cotton-club-revue-of-1934-cc-by-sa-4-0 art/d-generation-wasted-years
  art/dean-and-the-weenies-chicken art/fleetwood-mac-tango-in-the-night art/junior-vasquez-get-your-hands-off-my-man
  art/junior-vasquez-if-madonna-calls art/junior-vasquez-x art/kinky-boots
  art/minty-useless-man art/paresis-hall-drawing-inside-columbia-hall-the-evening-world-9-june-1894 art/rupaul-and-michelle-visage-hard-candy-christmas
  art/this-is-it-tour moving-images/a-view-to-a-kill moving-images/aka-mr-chow
  moving-images/amarcord moving-images/american-fabulous moving-images/andy-warhol-s-tv
  moving-images/beetlejuice moving-images/behind-the-candelabra moving-images/bianca-s-rolodex-of-hate
  moving-images/boob-documentary moving-images/brill-of-it-all moving-images/burroughs-the-movie
  moving-images/calvin-klein-documentary moving-images/cbs-evening-news moving-images/club-mtv
  moving-images/deep-in-vogue-the-documentary moving-images/dennis-the-menace moving-images/der-blaue-engel
  moving-images/destry-rides-again moving-images/devil-wears-prada-2 moving-images/dinah
  moving-images/don-kirshner-s-rock-concert moving-images/drag-me-to-dinner moving-images/edward-scissorhands
  moving-images/ellen-degeneres-show moving-images/expedition moving-images/explant
  moving-images/fashion-police moving-images/fifth-element moving-images/foreigner
  moving-images/freaks-glam-gods-and-rock-stars moving-images/funny-girl moving-images/grace-jones-bloodlight-and-bami
  moving-images/helmut-newton-the-bad-and-the-beautiful moving-images/hollywood-squares moving-images/honeymooners
  moving-images/i-m-gonna-make-you-love-me moving-images/in-bed-with-joan moving-images/iron-lady
  moving-images/jeopardy moving-images/jerry-springer-show moving-images/joey-arias-documentary
  moving-images/kenny-scharf-when-worlds-collide moving-images/koch moving-images/kramer-vs-kramer
  moving-images/la-strada moving-images/lady-bird moving-images/late-show-with-david-letterman
  moving-images/le-on-the-professional moving-images/liberace-show moving-images/lisa-s-world
  moving-images/made-for-tv moving-images/mademoiselle-c moving-images/madtv
  moving-images/manhattan-lifestyles moving-images/merv-griffin-show moving-images/michael-alig-musical
  moving-images/midnight-special moving-images/million-dollar-movie moving-images/moonstruck
  moving-images/new-york-homicide moving-images/nights-of-cabiria moving-images/nikita-1990-film
  moving-images/osbournes moving-images/pervert-s-guide-to-cinema moving-images/pickle-surprise
  moving-images/pit-stop moving-images/puppetry-of-the-penis moving-images/richard-bey-show
  moving-images/rize moving-images/rosie-o-donnell-show moving-images/ross-bleckner-remember-me
  moving-images/school-daze moving-images/shampoo-horns moving-images/sincerely-yours
  moving-images/smokey-and-the-bandit moving-images/spellbound moving-images/strange-history-of-don-t-ask-don-t-tell
  moving-images/strawberry-shortcut moving-images/subway-1985-film moving-images/sunset-strip-documentary
  moving-images/tucked moving-images/un-chien-andalou moving-images/unzipped
  moving-images/videodrome moving-images/view moving-images/vortex
  moving-images/washington-crosses-the-delaware moving-images/witness-for-the-prosecution moving-images/young-gifted-and-broke
`;

const words = (s: string) => s.split(/\s+/).filter(Boolean);

/** Full paths ("/explore/adele", "/library/moving-images/jeopardy") of the pages kept out of Google. */
export const THIN_PAGES: ReadonlySet<string> = new Set([
  ...words(CARDS).map((slug) => `/explore/${slug}`),
  ...words(LIBRARY).map((p) => `/library/${p}`),
]);
