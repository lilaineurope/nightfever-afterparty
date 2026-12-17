import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SiteFooter } from "@/components/site-footer";

// Every tool and service used to make and run the fan page - keep this list in step with the site
// (a new service on the site gets a line here, and on the privacy page if it touches visitors).

type Tool = { name: string; href: string; what: string };
type Group = { title: string; blurb: string; tools: Tool[] };

const GROUPS: Group[] = [
  {
    title: "Building the site",
    blurb: "Where the pages are made, stored and put online.",
    tools: [
      { name: "Lovable", href: "https://lovable.dev", what: "Builds, hosts and publishes the whole site, and keeps the newsletter sign-ups, guestbook notes and fan suggestions (Who to interview next, Library, Jukebox, Hall of Fame, Clubs) in its built-in database (Lovable Cloud), plus the Library's \"Got a copy?\" stories and the \"Got a suggestion for this page?\" notes from the bottom of every page." },
      { name: "Claude", href: "https://claude.ai", what: "My co-pilot for everything behind the scenes: writes the code, researches every name and place, checks the links, transcribes the episodes, builds the reference sheets and draws the photocopied New York skyline on the Timeline in code." },
      { name: "GitHub", href: "https://github.com", what: "Stores the site's code; every change syncs straight into Lovable." },
      { name: "Archivo Black, IBM Plex Mono and Special Elite", href: "https://fontsource.org", what: "The flyer fonts - headlines (Archivo Black), the typewriter text everywhere (Special Elite), and timestamps and small data (IBM Plex Mono). Open licences (SIL OFL and Apache), served from this site, not from a font service." },
      { name: "Covered By Your Grace", href: "https://fontsource.org/fonts/covered-by-your-grace", what: "The pink pencil handwriting of the guest quotes on the AFTERPARTY page - an invented hand, not the guests' own. Open licence (SIL OFL), served from this site, not from a font service." },
      { name: "VT323", href: "https://github.com/phoikoi/VT323", what: "The pixel font in the Wardrobe's Clueless Style - open licence (SIL OFL), served from this site, not from a font service." },
      { name: "React, TanStack and Tailwind", href: "https://tanstack.com", what: "The open-source building blocks the pages are written in." },
    ],
  },
  {
    title: "Pictures and design",
    blurb: "All artwork is original - no footage or photos from the show.",
    tools: [
      { name: "Gemini", href: "https://gemini.google.com", what: "Makes the collages of objects in the page headers." },
      { name: "Microsoft Copilot", href: "https://copilot.microsoft.com", what: "Makes the illustrated guest portraits." },
      { name: "Figma", href: "https://www.figma.com", what: "Design sketches and layouts." },
    ],
  },
  {
    title: "Listening and watching",
    blurb: "Nothing is hosted here - every play goes straight to the show's own sources.",
    tools: [
      { name: "The Night Fever podcast feed", href: "https://creators.spotify.com", what: "The episode player streams each episode straight from the show's own podcast feed." },
      { name: "Spotify", href: "https://open.spotify.com", what: "Plays the Jukebox (club nights included) and the song and band cards (only after you press play), opens the listen links and hosts the Night Fever Afterparty Jukebox playlist." },
      { name: "YouTube", href: "https://www.youtube.com", what: "Plays the Jukebox's music videos and its video of the day, and the trailers on Library and film pages (only after you press play, through YouTube's privacy-enhanced player), and hosts the AFTERPARTY playlists." },
      { name: "Apple Podcasts", href: "https://podcasts.apple.com", what: "Listen links for every episode." },
      { name: "WOW Presents Plus", href: "https://www.wowpresentsplus.com", what: "Where the watch links take you to see the episodes." },
    ],
  },
  {
    title: "Maps, books and facts",
    blurb: "Where the extra detail on the cards comes from.",
    tools: [
      { name: "Google Maps", href: "https://maps.google.com", what: "Draws the Map page with every club and location the guests name." },
      { name: "Natural Earth, US Census and NYC Open Data", href: "https://www.naturalearthdata.com", what: "The real outlines on the little map tags in the place boxes - every country (Natural Earth), US state (US Census Bureau) and New York borough (NYC Open Data), with the pink pin on the spot. Public-domain and open map data, drawn once and kept on this site." },
      { name: "Wikipedia", href: "https://www.wikipedia.org", what: "Background checks for the cards (names, dates, who is who). Since 21 Nov 2026 the cards no longer link out to it, so visitors stay on the AFTERPARTY." },
      { name: "Open Library", href: "https://openlibrary.org", what: "The book covers in the Library (copied once and kept on this site, so your browser never contacts Open Library)." },
      { name: "WorldCat", href: "https://search.worldcat.org", what: "The world's library catalogue: the \"Find it in a library near you\" button on every Library book's page opens its search for that book (a plain link - thank you, WorldCat)." },
      { name: "Libris", href: "https://libris.kb.se", what: "Sweden's national library catalogue: the \"Search all Swedish libraries\" button on a Library book's page opens its search for that book (a plain link)." },
      { name: "Adlibris, Bokus, Bookshop.org and AbeBooks", href: "https://bookshop.org", what: "The bookshops in a Library book's \"Find me, buy me\" box (plain search links for that book, picked by your country; no affiliate links)." },
      { name: "eBay, Tradera and Etsy", href: "https://www.ebay.com", what: "Back issues in a magazine's or newspaper's \"Find me, buy me\" box, and \"Find this issue\" under the issues the guests talk about (plain search links, picked by your country; no affiliate links)." },
      { name: "Discogs, the Cover Art Archive and Deezer", href: "https://www.discogs.com", what: "The real record sleeves on the LP covers, and on the music pages (The Fabulous Pop Tarts first) the backs of the sleeves, the labels and the press sheets in the picture gallery - copied once and kept on this site, so your browser never contacts them; each picture names its source." },
      { name: "Instagram", href: "https://www.instagram.com", what: "Shows a few hand-picked posts from an account in the \"From @...\" box on some In memoriam pages, or at the end of the looks slide show (Leigh Bowery), through Instagram's own embed - in the box only after you press, in the slide show when you reach a post's slide - so the pictures stay on Instagram with the account credited." },
      { name: "YouTube video stills", href: "https://www.youtube.com", what: "The little stills in a music page's YouTube box are copied once from YouTube and kept on this site, so the box shows them without contacting YouTube; a video itself loads from youtube-nocookie.com only when you press play." },
      { name: "Wikimedia Commons", href: "https://commons.wikimedia.org", what: "The public-domain magazine and newspaper mastheads in the Library, and the free-licence club photos on the club pages (CBGB, Max's Kansas City, Sound Factory), each credited on its page - copied once and kept on this site." },
      { name: "Public archives", href: "https://umsi580.lsait.lsa.umich.edu/s/stand_up_be_counted/item/1306", what: "A few article and issue scans in the Library (such as Venus Envy from the Village Voice, via the University of Michigan's Stand Up and Be Counted archive, and early My Comrade and Sister! covers from The Henry Ford's collections) - copied once, credited on the item's card." },
      { name: "Galleries, booksellers and dealer listings", href: "https://gallery98.org", what: "Most of the other magazine covers, front pages and book covers in the Library (Gallery 98, the FIT Library, the RISD picture collection, Atomic Books, Artbook, Trey Speegle's RePop Shop, HX's and Texas Monthly's own archives, eBay and dealer photos, collectors' posts on Pinterest and more) - captured once at card size and kept on this site, so opening the Library never contacts them; each card names its source. The same goes for the photos of original club tickets on Inside the Clubs and the Jukebox club nights (Danceteria's drink ticket from Gallery 98)." },
    ],
  },
  {
    title: "Transcripts",
    blurb: "Used only to build the references - the transcripts are never published.",
    tools: [
      { name: "sherpa-onnx", href: "https://github.com/k2-fsa/sherpa-onnx", what: "Open-source speech recognition that turns each episode into a timestamped transcript, speaker by speaker." },
      { name: "Microsoft Word", href: "https://www.microsoft.com/microsoft-365/word", what: "Its built-in transcription, for some of the early episodes." },
    ],
  },
  {
    title: "Visitors and search",
    blurb: "Counting visits without tracking you, and helping people find the site.",
    tools: [
      { name: "Web3Forms", href: "https://web3forms.com", what: "Delivers contact-form messages and alerts about new fan suggestions, suggestions for a page and guestbook notes to my inbox." },
      { name: "Forward Email", href: "https://forwardemail.net", what: "Passes on emails sent to hello@nightfever-afterparty.com to my own inbox, without keeping them." },
      { name: "GoatCounter", href: "https://www.goatcounter.com", what: "Counts page visits without cookies or personal data." },
      { name: "Cloudflare Web Analytics", href: "https://www.cloudflare.com/web-analytics/", what: "A second free, cookie-free counter: which pages are read, where visitors come from and how fast pages load - no personal data." },
      { name: "Google Search Console", href: "https://search.google.com/search-console", what: "Tells Google which pages exist so they show up in search." },
      { name: "Bing Webmaster Tools", href: "https://www.bing.com/webmasters", what: "Does the same for Bing (and the search engines that use it, like DuckDuckGo)." },
      { name: "IndexNow", href: "https://www.indexnow.org", what: "Tells Bing and other search engines straight away when a page is new or has changed - just the page addresses, nothing about visitors." },
      { name: "Tipeee", href: "https://en.tipeee.com/afterparty", what: "Takes tips for the fan page - the tip box in the footer is a plain link to my Tipeee page, which handles the payment (cards through Adyen in the Netherlands, or PayPal)." },
    ],
  },
];

export const Route = createFileRoute("/under-the-hood")({
  staticData: { sitemap: true },
  component: UnderTheHood,
  head: () =>
    pageHead({
      path: "/under-the-hood",
      title: "Under the hood | Night Fever AFTERPARTY",
      description: "Every tool and service behind my Night Fever fan page - Lovable, Claude, Gemini, Copilot, Spotify, YouTube, Google Maps, GoatCounter, Tipeee and more.",
      image: "/og/home.jpg",
    }),
});

function UnderTheHood() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="disco-grid px-6 pb-12 pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <Link to="/" className="text-xs font-medium uppercase tracking-[0.2em] text-gold transition hover:text-pink">
            &larr; Night Fever fan page
          </Link>
          <h1 className="mt-6 text-balance text-5xl font-bold leading-[1] tracking-tight text-cream text-glow sm:text-6xl">
            Under the <span className="text-pink text-glow-pink">hood</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Every tool and service I use to make and run this fan page - from the code and the collages to the
            jukebox and the visitor counter.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-6 pb-16">
        {/* How the rankings are worked out (Lisa, 21 Nov 2026). */}
        <section aria-labelledby="g-how" className="border-2 border-gold bg-card p-6">
          <h2 id="g-how" className="text-2xl font-bold tracking-tight text-cream">How the rankings are worked out</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The Hall of Fame on the home page scores the people who lifted the scene - who gave others a start, stood by them and
            opened doors - from the moments the guests tell on the show.
          </p>
          <Link to="/hall-of-fame-rules" className="mt-4 inline-block text-lg font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition hover:text-pink">
            How the Hall of Fame works →
          </Link>
        </section>
        {GROUPS.map((g) => (
          <section key={g.title} aria-labelledby={`g-${g.title}`}>
            <h2 id={`g-${g.title}`} className="text-2xl font-bold tracking-tight text-cream">{g.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{g.blurb}</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {g.tools.map((t) => (
                <li key={t.name} className="rounded-2xl border border-border bg-card p-5">
                  <a href={t.href} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition hover:text-pink">
                    {t.name} ↗
                  </a>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.what}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="text-sm text-muted-foreground">
          What each service sees about you is on the <Link to="/privacy" className="text-gold underline decoration-gold/50 underline-offset-2 hover:text-pink">privacy page</Link>.
        </p>
      </div>
      <SiteFooter />
    </main>
  );
}
