import { Fragment, type CSSProperties } from "react";
import { clubYears } from "@/lib/club-years";
import cardSky from "@/assets/card-pink.webp";
import cardSkyPhone from "@/assets/card-pink-phone.webp";
import { linkPlace, showsReadMore } from "@/lib/link-label";
import { GuestEpisodeLinks } from "@/components/guest-episode-links";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CardSections, connectionBlocks, SceneTimeline } from "@/components/card-sections";
import { WorkFilm } from "@/components/work-film";
import { OnTour } from "@/components/on-tour";
import { OpenToday } from "@/components/open-today";
import { abs, cardDescription, fitDescription, jsonLd, pageDescription, pageHead, siteTitle, SITE, SITE_NAME } from "@/lib/seo";
import { EntityText } from "../components/entity-text";
import { LpCover, MailCover } from "@/components/media-covers";
import { postKind } from "@/lib/object-print";
import { PUB_SHELVES } from "@/lib/library-item";
import { SiteFooter } from "@/components/site-footer";
import { MemoriamNote, MemoriamSections } from "@/components/memoriam";
import { ClubProfileSections } from "@/components/club-profile";
import { ClubHeadSection, NightHeadSection } from "@/components/club-head";
import { CLUB_HEADS } from "@/data/club-heads";
import { CLUB_FILMS } from "@/data/club-films";
import { CLUB_SLIDESHOWS } from "@/data/club-slideshows";
import { ClubSlideshow } from "@/components/club-slideshow";
import { CLUB_BOX_CREDITS, clubBoxStyle } from "@/data/club-box-bgs";
import { ClubPartsSections } from "@/components/club-parts";
import { NightPageOthers, NightPageSections } from "@/components/night-page";
import { ClubNightPlaylist } from "@/components/club-night";
import { ProfileVideos, withFilmedHere } from "@/components/profile-videos";
import { StageClips } from "@/components/stage-clips";
import { ClubLibrary, EventLibrary } from "@/components/club-library";
import { ClubCrowd } from "@/components/club-crowd";
import { SaidWall } from "@/components/said-wall";
import { PersonProfileSections } from "@/components/person-profile";
import { OrgZine } from "@/components/org-zine";
import { DiarySections } from "@/components/diary";
import { ColumnIndex } from "@/components/column-index";
import { TheirTapes, TheirWork } from "@/components/their-work";
import { LibraryItemSections, Story } from "@/components/library-item";
import { PlaceMapDrawing, PlaceSections } from "@/components/place-page";
import { AroundTheBlock, BringUsHome, RoomsMapSection } from "@/components/map-sections";
import { FashionFacts, FashionMore, FashionPicture } from "@/components/fashion-card";
import { libraryShareCover } from "@/lib/library-share";
import { MentorTree } from "@/components/mentor-tree";
import { TREE_ON_PAGE } from "@/lib/mentor-tree";
import { ConnectorBadge, HallOfFameBadge } from "@/components/badges";
import { guestBySlug } from "@/data/guests";
import { episodePath } from "@/data/episodes";
import { getCardPage } from "@/lib/card-view.functions";
import { ROLE_LINES, SEARCH_DESCRIPTIONS, SEARCH_TITLES } from "@/data/role-lines";
import { sameAsAllowed } from "@/data/not-same-as";
import { ALTERNATE_NAMES } from "@/data/alternate-names";
import { LinkDataProvider } from "@/lib/link-index";
import { MEMORIAM_OFFICIAL } from "@/data/memoriam-official";
import { PERSON_OFFICIAL } from "@/data/person-official";
import { OfficialSiteBox, livingAsk } from "@/components/official-site";
import "@fontsource/covered-by-your-grace/400.css";


// Hall of Fame and Great Connector badges on person pages: off for now (Lisa 4 Dec 2026). Set true to bring them back.
const SHOW_HONOURS = false;

export const Route = createFileRoute("/explore/$slug")({
  staticData: { sitemap: true },
  // The server works out the card and sends only what this page shows (page weight, 16 Nov 2026): the whole A–Z never
  // reaches the browser for a card. Redirects (capitals, guests with an AFTERPARTY) and the 404 come from the server too.
  loader: ({ params }) => getCardPage({ data: params.slug }),
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    const d = loaderData;
    const club = d.club;
    const mem = d.mem;
    // In memoriam and club pages are full pages, not cards (SEO check, 16 Nov 2026): the name with its years in the title,
    // their own story as the description, and their own share picture (public/og/explore/<slug>.jpg, scripts/og-cards.py).
    const years = mem ? (mem.born ? `${mem.born}–${mem.died}` : `died ${mem.died}`) : club ? clubYears(club) : "";
    // Who someone is in the title (Lisa, 27 Nov 2026, "A1"): "Peppo Vanini – co-owner of Xenon nightclub, New York".
    const role = ROLE_LINES[d.slug];
    // Kept within what Google shows (siteTitle, SEO check 29 Nov 2026): the fullest wording that fits, then shorter ones.
    // Only a fuller form of the name ("CBGB & OMFUG", "Save the Robots") replaces it: a description aka ("home of Disco
    // 2000", "Tuesdays, later at Mother") or a nickname ("Elmo", "the 82 Club") hid the name people search for (search
    // pages, 4 Dec 2026: Club 82's first Google click, its title read "the 82 Club").
    const clubName = club ? (club.aka && club.aka.toLowerCase().includes(d.name.toLowerCase()) && club.aka !== d.name ? club.aka : d.name) : "";
    // A whole hand-written title where the name leaves no room (search pages, 15 Dec 2026), see SEARCH_TITLES.
    const handTitle = SEARCH_TITLES[d.slug];
    const title = handTitle
      ? siteTitle(handTitle)
      : mem
      ? // When the whole line is too long, the role still beats "in memoriam" (search pages, 29 Nov 2026: people find Dean
        // Johnson through "dean and the weenies", which his title dropped).
        siteTitle([...(role ? [`${d.name} (${years}), ${role} – in memoriam`, `${d.name} (${years}), ${role}`] : []), `${d.name} (${years}) – in memoriam`, `${d.name} (${years})`])
      : club?.heldAt
        ? // A party at a club is an event, not a club (Lisa, 12 Dec 2026): when and where it ran instead of "club".
          siteTitle([`${clubName} (${years}) – ${club.heldAt.text}, New York`, `${clubName} (${years}) – New York party`, `${clubName} (${years})`])
        : club
        ? siteTitle([`${clubName} (${years}) – ${club.city ?? "New York"} club`, `${clubName} (${years})`])
        : role
          ? // A bracketed other name ("Lahoma van Zandt (John Witherspoon)") left no room for the role, so the title fell
            // back to the bare name (search pages, 4 Dec 2026): the name without its bracket keeps the role.
            siteTitle([`${d.name} – ${role}`, `${d.name.replace(/\s*\([^)]*\)\s*$/, "")} – ${role}`, d.name])
          : d.fashionTag
            ? // A designer, label or shop (its Library page joined the card, 20 Dec 2026): "Zandra Rhodes – designer".
              siteTitle([`${d.name} – ${d.fashionTag}`, d.name])
            : siteTitle([`${d.name} - ${d.category}`, d.name]);
    // Clean story line + "Mentioned in N Night Fever episodes" (SEO check, 4 Nov 2026): no research notes, no long code lists.
    const own = SEARCH_DESCRIPTIONS[d.slug];
    const description = own
      ? fitDescription(`${d.name}: ${own}`, [d.episodes.length > 3 ? ` Mentioned in ${d.episodes.length} Night Fever episodes.` : ` Mentioned in Night Fever ${d.episodes.join(", ")}.`, ""])
      : club?.heldAt
        ? pageDescription(`${clubName}, ${club.heldAt.text}, New York (${years})`, d.story, d.episodes)
        : club
        ? // The words people search with (SEO check, 8 Dec 2026: "the tunnel new york club", "cbgb club nyc", "studio 54 new
          // york"): the city, "club" and the years lead the line, then the club's own story.
          pageDescription(`${clubName}, the ${club.city ?? "New York"} club (${years})`, d.story, d.episodes)
        : mem
        ? pageDescription(d.name, mem.story, d.episodes)
        : cardDescription(d.name, d.story, d.episodes);
    const path = `/explore/${d.slug}`;
    // Same rule as scripts/og-cards-data.ts: a share picture wherever the page has its header photo.
    // Library items with a real cover (Lisa, 21 Nov 2026) share their cover picture too.
    const it0 = d.view.item;
    const libraryPic = !!it0?.cover && libraryShareCover(it0.shelf, it0.cover.mast ? "mast" : "book");
    // Living-person pages with a polaroid share their own picture too (Lisa, 27 Nov 2026, "A5").
    // Every other card with a polaroid or a real cover has one too (SEO check, 29 Nov 2026) - only when the file is there.
    const image = d.view.share || (mem && d.portrait) || club?.portrait || libraryPic || (d.view.profile && d.portrait) ? `/og/explore/${d.slug}.jpg` : "/og/explore.jpg";
    const head = pageHead({ path, title, description, image, type: "article", noindex: d.thin });
    const TYPES: Record<string, string> = { Person: "Person", Club: "NightClub", Location: "Place", Book: "Book", Diary: "Book", Film: "Movie", TV: "TVSeries", Organisation: "Organization" };
    // Music and the press get their own kinds too (SEO check, 29 Nov 2026): a song ("'Vogue'", "Vogue (Madonna song)") is a
    // MusicRecording, an album a MusicAlbum, the rest of Music (bands, acts) a MusicGroup. Events stay "Thing": Google
    // counts an Event without a full date and place as a broken item.
    const musicType = /['‘’]|\((?:[^)]*\s)?song\)/.test(d.name) ? "MusicRecording" : /\((?:[^)]*\s)?album\)/.test(d.name) ? "MusicAlbum" : "MusicGroup";
    // A record whose name has no quotes or "(song)" (search pages, 17 Dec 2026: Beat Bop read as a band).
    const type = d.slug === "beat-bop" ? "MusicRecording" : d.rawCategory === "Music" ? musicType : d.rawCategory === "Publication" ? "Periodical" : d.rawCategory === "Podcast" ? "PodcastSeries" : TYPES[d.rawCategory];
    const thing: Record<string, unknown> = { "@type": type ?? "Thing", name: d.name };
    // Only when the link is a page about this very thing - not its club, band, writer or show (search pages, 18 Dec 2026).
    if (/wikipedia\.org|imdb\.com/.test(d.link) && sameAsAllowed(d.slug, d.rawCategory)) thing["sameAs"] = d.link;
    if (club?.heldAt) {
      // A party: no street address or founding date of its own (it is a "Thing", like every other event).
      thing["description"] = club.story;
    } else if (club) {
      thing["description"] = club.story;
      thing["address"] = { "@type": "PostalAddress", streetAddress: club.address, addressLocality: club.city ?? "New York", addressCountry: club.country ?? "US" };
      thing["foundingDate"] = club.opened;
      // A club still open (Jimmy'z, "today") or with no known date has no dissolution date.
      if (/^(c\. )?\d{4}$/.test(club.closed)) thing["dissolutionDate"] = club.closed.replace("c. ", "");
    }
    // Other names Google should know (Lisa, 27 Nov 2026, "A3"): the club's aka plus src/data/alternate-names.ts.
    const alt = [...new Set([...(club?.aka ? [club.aka] : []), ...(mem?.aka ? [mem.aka] : []), ...(ALTERNATE_NAMES[d.slug] ?? [])])].filter((n) => n !== d.name);
    if (alt.length) thing["alternateName"] = alt.length === 1 ? alt[0] : alt;
    if (role && !club) thing["description"] = role.charAt(0).toUpperCase() + role.slice(1);
    // Place pages (Lisa, 22 Nov 2026): the pin as GeoCoordinates.
    const geo = d.view.place?.geo;
    if (geo) thing["geo"] = { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng };
    if (mem) {
      if (mem.born) thing["birthDate"] = mem.born;
      thing["deathDate"] = mem.died;
      thing["description"] = mem.story;
      if (mem.wikidata) thing["sameAs"] = thing["sameAs"] ? [thing["sameAs"] as string, mem.wikidata] : mem.wikidata;
    }
    // Library items (Lisa, 21 Nov 2026): a book with its author, publisher, year, ISBN and cover.
    const it = d.view.item;
    if (it?.facts) {
      if (it.facts.author) thing["author"] = { "@type": "Person", name: it.facts.author };
      if (it.facts.publisher) thing["publisher"] = { "@type": "Organization", name: it.facts.publisher };
      if (it.facts.year) thing["datePublished"] = String(it.facts.year);
      if (it.facts.isbn) thing["isbn"] = it.facts.isbn;
    }
    if (it?.cover && !it.cover.mast) thing["image"] = abs(it.cover.src);
    // Guests: a fuller Person (what they're known for, and the Night Fever episode they're interviewed in) - Lisa, 27 Oct 2026.
    if (d.guest) {
      thing["description"] = d.guest.tagline;
      if (d.guest.line) thing["jobTitle"] = d.guest.line;
      if (d.guest.path) {
        thing["image"] = abs(`/og/${d.guest.id}.jpg`);
        thing["subjectOf"] = { "@type": "PodcastEpisode", name: `Night Fever ${d.guest.code} - the AFTERPARTY`, url: abs(d.guest.path) };
      }
    }
    // The header photo is a CSS background, which the browser finds late (daily check 28 Nov 2026: person headers had a
    // ~3 s LCP). Preload it with the page, the phone crop on phones.
    const pic = d.view.pic;
    // A club with its own header preloads its own real photos instead (Lisa, 4 Dec 2026, src/data/club-heads.ts).
    const ownHead = d.view.club ? CLUB_HEADS[d.view.slug] : d.view.eventHead?.h.polaroid.src ? d.view.eventHead.h : d.view.nightPage && !d.view.eventHead ? CLUB_HEADS[d.view.nightPage.club] : undefined;
    const picLinks: { rel: string; as: string; href: string; media: string; fetchPriority: "high" }[] = ownHead
      ? [
          ...(ownHead.bg
            ? [
                // Same 760 px split as the .ch-bg phone switch in styles.css (12 Dec 2026: was 640, so 640-760 px screens
                // preloaded the desktop photo and then fetched the phone one late).
                { rel: "preload", as: "image", href: ownHead.bg.phone, media: "(max-width: 760px)", fetchPriority: "high" as const },
                { rel: "preload", as: "image", href: ownHead.bg.photo, media: "(min-width: 760.02px)", fetchPriority: "high" as const },
              ]
            : []),
          ...(ownHead.polaroid.src ? [{ rel: "preload", as: "image", href: ownHead.polaroid.src, media: "all", fetchPriority: "high" as const }] : []),
        ]
      : pic
      ? [
          { rel: "preload", as: "image", href: pic.phone ?? pic.photo, media: "(max-width: 639px)", fetchPriority: "high" },
          { rel: "preload", as: "image", href: pic.photo, media: "(min-width: 640px)", fetchPriority: "high" },
        ]
      : [];
    return {
      ...head,
      links: [...head.links, ...picLinks],
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          url: abs(path),
          description,
          ...(image !== "/og/explore.jpg" ? { image: abs(image) } : {}),
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE },
          about: thing,
        }),
      ],
    };
  },
  notFoundComponent: EntityNotFound,
  component: EntityPage,
});

function EntityNotFound() {
  return (
    <main className="min-h-screen bg-background px-6 py-24 text-center">
      <h1 className="text-3xl font-bold text-cream">Oops - no card for that name yet!</h1>
      <Link to="/explore" className="mt-6 inline-block text-gold hover:text-pink">Browse everything A&ndash;Z &rarr;</Link>
    </main>
  );
}

const KIND: Record<string, string> = {
  Person: "az-ink", Organisation: "az-ink", Podcast: "az-ink", Club: "az-pink", Event: "az-pink", Music: "az-yellow", Film: "az-yellow", TV: "az-yellow", Diary: "az-diary",
};

function EntityPage() {
  const { view: e } = Route.useLoaderData();
  const g = e.guest ? guestBySlug[e.guest] : undefined;
  // Club pages (Lisa, 13 Nov 2026) use the same header: the club photo fills it, its polaroid is taped on the right.
  const club = e.club ?? undefined;
  const pic = e.pic ?? undefined;
  // In memoriam (Lisa, 4 Nov 2026, option C): black IN MEMORIAM band (on the name card since 5 Nov), "aka" and dates on the name card, guest quotes wall below.
  const mem = e.mem ?? undefined;
  // Person pages (Lisa, 20 Nov 2026): story, guest quotes and timeline for living people the guests talk about.
  const profile = e.profile ?? undefined;
  // Diary pages (Lisa, 21 Nov 2026): every moment the diary comes up on the show, the readings highlighted.
  const diary = e.diary ?? undefined;
  // Column pages (Lisa, 21 Nov 2026): every piece that ran under the column.
  const column = e.column ?? undefined;
  // Library items (Lisa, 21 Nov 2026): the real cover taped into the header, the book's facts on the name card.
  const item = e.item ?? undefined;
  const cover = !pic ? item?.cover ?? undefined : undefined;
  const facts = item?.facts ?? undefined;
  // BOOK BASELINE (Lisa, 12 Dec 2026, rules 3+4): a book's header shows the styleguide book - the real cover with the typed
  // AFTERPARTY mailing label and the pink bookmark - and a book without a cover gets the typed photocopy cover in the same spot.
  const bookHead = !pic && item?.shelf === "books" ? item : undefined;
  // PUBLICATION PAGES (Lisa, 14 Dec 2026, The Death of Downtown: "publications pages need to be better formatted", option
  // B): magazines, newspapers, columns and articles wear the styleguide object too - the real cover, or a typed front page
  // under the paper's masthead, with the AFTERPARTY mailing label and the pink bookmark.
  const pubHead = !pic && item && PUB_SHELVES.has(item.shelf) ? item : undefined;
  const twoLineM = /^(.+?)\s*\(([^()]+)\)$/.exec(e.name);
  // Only when the brackets hold the writer (the book's author or its keeper/writer), never a kind, a paper or a place -
  // except on a publication page, where the brackets always say who wrote it or where it ran.
  const twoLine = twoLineM && (pubHead || [facts?.author, item?.writer?.name].some((w) => !!w && w.includes(twoLineM[2]!))) ? twoLineM : null;
  const firstDrop = (bookHead ?? pubHead)?.dropped[0];
  const pubKind = pubHead ? (pubHead.shelf === "columns" ? (/^['‘"“]/.test(e.name) ? "Article" : "Column") : postKind(pubHead.shelf)) : undefined;
  // Place pages (Lisa, 22 Nov 2026, mockup C): the drawn map fills the header, the name card sits on it.
  const place = e.place ?? undefined;
  const placeMap = place?.map ?? undefined;
  // A club's night or party on its own page (Lisa, 27 Nov 2026): the club's header picture, the club on the name card.
  const nightPage = e.nightPage ?? undefined;
  // An event, party or night with its own story (Lisa, 28 Nov 2026, petting zoo party): story, then one "What the guests
  // say" wall holding its quotes, then the story box - all above the map.
  const profileOnTop = profile && !club && (!!e.wall || !!nightPage) ? profile : undefined;
  // LIVING PEOPLE BASELINE (Lisa, 5 Dec 2026, Lahoma van Zandt: "put the description text underneath the name on the top
  // left"): on a living person's page the story sits on the name card under the name, not as a paragraph under the header.
  // MUSIC PAGES (Lisa, 11 Dec 2026, The Fabulous Pop Tarts: "we need to build poptarts properly first"): a band with its
  // records on file gets its LP sleeve taped into the header (styleguide: music = LP), its facts and story on the name card.
  const lpHead = !pic && !cover && e.category === "Music" && profile?.records?.length ? (profile.records.find((r) => r.head) ?? profile.records[0]) : undefined;
  // ORGANISATION PAGES (Lisa, 13 Dec 2026, option D2): a house with its family on file is a zine front page with its
  // family tree, in place of the A–Z header and the story box.
  const zine = profile?.house && e.house && !profileOnTop && !club ? { m: profile as typeof profile & { house: NonNullable<typeof profile.house> }, v: e.house } : undefined;
  const storyInHead = profile && !profileOnTop && !mem && !club && (e.category === "Person" || !!lpHead) ? profile.story : undefined;
  // LIVING PEOPLE BASELINE, rule 4 (Lisa, 5 Dec 2026, Lahoma: "add a youtube video box next to it [the work box] ... and add
  // that little pink play button to the work box item"): "<first> on film" stands beside the work box, the tiles' ▶ play in it.
  // A club with no Jukebox night can still have its own videos (src/data/club-films.ts, La Palace de Beauté 13 Dec 2026).
  const ownFilms = CLUB_FILMS[e.slug];
  // A tape the club's own group box already plays (Lahoma's bingo night at Mars, 26 Dec 2026) is not shown twice under On film.
  const inGroup = new Set((ownFilms?.group?.clips ?? []).map((c) => c.id));
  const clubFilms = withFilmedHere([...(e.night?.footage ?? []), ...(ownFilms?.footage ?? [])], (e.filmedHere ?? []).filter((v) => !inGroup.has(v.id)));
  // In memoriam pages: their work next to On film, right under the story box (Lisa, 13 Dec 2026, Marlene Dietrich first,
  // then "combine 'xxx work' of people with a video box next to it, like we did with marlene. apply to all").
  const memWorkFilm = !!mem?.videos?.length && e.works.length > 0;
  const filmByWork = !!storyInHead && !!profile?.videos?.length && e.works.length > 0;
  const clubHead = club ? CLUB_HEADS[e.slug] : undefined;
  const boxBgs = club ? (clubBoxStyle(e.slug) as CSSProperties | undefined) : undefined;
  // A night at a club with its own header wears that club's look (Lisa, 4 Dec 2026).
  // EVENT BASELINE (Lisa, 12 Dec 2026, "Squeezebox look for all 42"): a party held at a club wears the event header, in
  // place of its club's night header or the A–Z card header.
  const eventHead = !clubHead ? e.eventHead : null;
  const nightHead = nightPage && !eventHead ? CLUB_HEADS[nightPage.club] : undefined;
  // A designer, label or shop (Lisa, 20 Dec 2026, one page per name): the shop's photo or the label's picture fills the
  // header's picture spot when the card has none; under a place's drawn map it sits in the facts box instead.
  const fashion = e.fashion ?? undefined;
  const fashionPic = !pic && !cover && !lpHead && !bookHead && !pubHead && !placeMap ? fashion?.picture : undefined;
  const clubReads = { fit: (e.clubLib?.reads ?? []).filter((r) => !r.entry), stay: (e.clubLib?.reads ?? []).filter((r) => !!r.entry) };

  return (
    <LinkDataProvider value={e.links}>
    <main className="min-h-screen bg-background text-foreground">
      {/* A–Z card header (Lisa, 30 Oct 2026, "tiles 4"): the disco-ball mirror tiles of the people polaroids as big pink/black dots, behind flyer strips. */}
      {/* People with a polaroid (Lisa, 2 Nov 2026, "combo 3"): their photo fills the header, the name sits on a taped card and the
          polaroid is taped on the right with its credit. */}
      {/* Clubs with a header of their own (Lisa, 4 Dec 2026, club headers round 2): real photos, the club's own look. */}
      {clubHead && club && (
        <ClubHeadSection
          h={clubHead}
          slug={e.slug}
          name={e.name}
          years={clubYears(club, " – ")}
          address={club.address}
          area={e.mapBand?.pin?.area}
          rank={e.clubRank}
          crowd={e.crowd}
          songs={e.night?.songs?.length}
          heldAt={club.heldAt}
        />
      )}
      {eventHead && (
        <ClubHeadSection
          h={eventHead.h}
          slug={e.slug}
          name={e.name}
          years=""
          address=""
          rank={eventHead.rank}
          crowd={e.crowd}
          songs={e.night?.songs?.length}
          heldAt={eventHead.heldAt}
        />
      )}
      {nightHead && nightPage && (
        <NightHeadSection
          h={nightHead}
          club={nightPage.club}
          clubName={nightPage.clubName}
          name={e.name}
          kind={nightPage.kind}
          address={nightPage.address}
          years={nightPage.years}
        />
      )}
      {!clubHead && !nightHead && !eventHead && !zine && <section
        className={`${pic ? "card-head card-head-photo px-4" : cover || lpHead || bookHead || pubHead || fashionPic ? "card-head card-head-cover px-4" : placeMap ? "card-head card-head-place px-4" : "card-head px-4"}`}
        style={
          placeMap ? undefined : (pic
            ? ({ "--photo": `url(${pic.photo})`, "--photo-phone": `url(${pic.phone ?? pic.photo})`, "--focus": pic.focus } as CSSProperties)
            : ({ "--sky": `url(${cardSky})`, "--sky-phone": `url(${cardSkyPhone})` } as CSSProperties))
        }
      >
        {placeMap && <PlaceMapDrawing m={placeMap} name={e.name} />}
        {pic && (
          <figure className="card-polaroid">
            <img src={pic.polaroid} alt={club ? `${e.name}, ${club.address}` : `${e.name} polaroid`} width={720} height={893} />
            <figcaption>{pic.credit}</figcaption>
          </figure>
        )}
        {bookHead && (
          <figure className="card-cover card-cover-book">
            <MailCover
              name={facts?.title ?? e.name}
              src={cover?.src}
              label={{ kind: "Book", sub: [facts?.author, facts?.year].filter(Boolean).join(" · ") || undefined, code: firstDrop?.short, time: firstDrop?.time }}
            />
            {cover && <figcaption>{cover.credit}</figcaption>}
          </figure>
        )}
        {pubHead && pubKind && (
          <figure className="card-cover card-cover-book card-cover-pub">
            <MailCover
              name={twoLine ? twoLine[1]! : e.name}
              src={cover && !cover.mast ? cover.src : undefined}
              mast={cover?.mast ? { src: cover.src, light: cover.light } : undefined}
              label={{ kind: pubKind, sub: twoLine ? twoLine[2] : pubHead.press?.founded ? `Since ${pubHead.press.founded}` : undefined, code: firstDrop?.short, time: firstDrop?.time }}
            />
            {cover && <figcaption>{cover.credit}</figcaption>}
          </figure>
        )}
        {cover && !bookHead && !pubHead && (
          <figure className={`card-cover${cover.mast ? (cover.light ? " card-cover-mast card-cover-mast-light" : " card-cover-mast") : ""}`}>
            <img src={cover.src} alt={cover.mast ? `${e.name} masthead` : `Cover of ${e.name}`} />
            <figcaption>{cover.credit}</figcaption>
          </figure>
        )}
        {fashionPic && <FashionPicture p={fashionPic} />}
        {lpHead && (
          <figure className="card-cover card-cover-lp">
            <LpCover name={lpHead.title} artist={e.name} year={lpHead.year} src={lpHead.sleeve?.src} tag={lpHead.kind} />
            <figcaption>{lpHead.sleeve ? lpHead.sleeve.credit : [lpHead.label, lpHead.cat, lpHead.year].filter(Boolean).join(" · ")}</figcaption>
          </figure>
        )}
        {/* A book with facts but no picture yet keeps its facts on the paper name card, so they stay readable over the dots. */}
        {/* A living person page without a polaroid yet keeps its story on the paper name card too (13 Dec 2026, Joey Dee:
            the story over the dots could not be read). */}
        <div className={pic || cover || bookHead || pubHead || placeMap || facts || lpHead || storyInHead || fashionPic ? "card-namecard" : "mx-auto max-w-4xl"}>
          {nightPage ? (
            <Link to="/explore/$slug" params={{ slug: nightPage.club }} className="card-back">&larr; {nightPage.clubName}</Link>
          ) : (
            <Link to="/explore" className="card-back">&larr; Everything A–Z</Link>
          )}
          <p className="mt-5">
            {/* IN MEMORIAM band sits on the name card, next to the category (Lisa, 5 Nov 2026): in the header corner it slid under
                the top menu and covered the stickers in the photo. Pictures never cover text, text never covers pictures' text. */}
            {/* Lisa, 13 Dec 2026 ("they all don't say in memoriam although they are dead"): people in died.ts wear the sticker
                too while their In memoriam page waits in the daily queue (memoriam-profiles/daily-2). */}
            {(mem || e.died) && <span className="az-st az-s2 memoriam-band">In memoriam</span>}
            <span className={`az-st az-s2 ${KIND[e.category] ?? "az-paper"}`}>{g ? `Night Fever guest · ${g.episode}` : nightPage ? nightPage.kind : e.category}</span>
          </p>
          <h1 className="card-title">
            {/* Lisa, 12 Dec 2026 (Pop Tart): a Library item named "Title (Who)" reads on two lines - the title, then the
                name, without the brackets. */}
            {item && twoLine ? (
              <>
                <span className="timeline-strip timeline-strip-ink">{twoLine[1]}</span>
                <br />
                <span className="timeline-strip timeline-strip-ink">{twoLine[2]}</span>
              </>
            ) : (
              // Living people baseline (h1 never carries brackets): a person's card name keeps its "(artist)" or "(John
              // Witherspoon)" tag to stay apart from a namesake, but the heading shows the name alone (run 15 Dec 2026, Nick Cave).
              <span className="timeline-strip timeline-strip-ink">{e.category === "Person" ? e.name.replace(/\s*\([^)]*\)\s*$/, "") : e.name}</span>
            )}
          </h1>
          {storyInHead && <p className="card-story"><EntityText text={storyInHead} self={e.name} story /></p>}
          {/* Badges (Lisa, 21 Nov 2026): gold for the Hall of Fame top 10, pink for places 11-100 of the top 100 (great connectors, src/lib/connector-rank.ts) - one badge per person. */}
          {/* Off on every page for now (Lisa 4 Dec 2026, 23:52: "drop the hall of fame and great connector for now for all pages"). */}
          {SHOW_HONOURS && (e.tree || e.connector) && (
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-wider text-cream">
              {e.tree && <span className="inline-flex items-center gap-2"><HallOfFameBadge rank={e.tree.rank} small />{TREE_ON_PAGE.has(e.slug) ? <a href="#mentor-tree" className="hover:text-pink">Hall of Fame</a> : <Link to="/hall-of-fame" className="hover:text-pink">Hall of Fame</Link>}</span>}
              {e.connector && !e.tree && <span className="inline-flex items-center gap-2"><ConnectorBadge rank={e.connector} small /><Link to="/hall-of-fame" hash="top-100" className="hover:text-pink">Great connector</Link></span>}
            </p>
          )}
          {/* No polaroid yet: aka + dates sit on a small taped paper card so they stay readable over the dots (5 Nov 2026). */}
          {mem && (
            <div className={pic ? undefined : "memoriam-meta"}>
              {mem.aka && <p className="memoriam-aka">aka {mem.aka}</p>}
              <p className="mt-2 text-sm text-muted-foreground">{mem.born ? `${mem.born} – ` : ""}{mem.died}{mem.convictedLine && <> · {mem.convictedLine}</>} · {mem.diedLine.replace(/^Died/, "died")}</p>
            </div>
          )}
          {nightPage && (
            <div className={pic ? undefined : "memoriam-meta"}>
              <p className="memoriam-aka">At {nightPage.clubName}</p>
              <p className="mt-2 text-sm text-muted-foreground">{nightPage.address} · the club {nightPage.years}</p>
            </div>
          )}
          {club && (
            <div className={pic ? undefined : "memoriam-meta"}>
              {club.aka && <p className="memoriam-aka">{club.aka}</p>}
              <p className="mt-2 text-sm text-muted-foreground">{club.address} · {clubYears(club, " – ")}</p>
            </div>
          )}
          {place && (
            <p className={placeMap ? "mt-3 text-sm text-muted-foreground" : "memoriam-meta mt-3 text-sm text-muted-foreground"}>
              {[place.tip, place.area].filter(Boolean).join(" · ")}
              <span className="mt-2 block text-xs font-semibold uppercase tracking-wider text-pink">
                {place.who.length} episode{place.who.length === 1 ? "" : "s"} · {place.mentions} mention{place.mentions === 1 ? "" : "s"}
                {placeMap ? <> · <Link to="/map" search={{ at: e.slug }} className="hover:text-gold">Open the big map &rarr;</Link></> : <> · <Link to="/contact" search={{ about: "Bring us home" }} className="hover:text-gold">No pin yet - bring it home &rarr;</Link></>}
              </span>
            </p>
          )}
          {lpHead && profile?.facts && (
            <dl className="card-facts">
              {profile.facts.map(([k, v]) => (
                <Fragment key={k}>
                  <dt>{k}</dt>
                  <dd><EntityText text={v} self={e.name} /></dd>
                </Fragment>
              ))}
            </dl>
          )}
          {facts && (
            <dl className="card-facts">
              {facts.author && (
                <>
                  <dt>Written by</dt>
                  <dd className="card-facts-by">
                    {facts.authorGuest?.polaroid && <img src={facts.authorGuest.polaroid} alt="" width={240} height={240} />}
                    <span>
                      <EntityText text={facts.author} self={e.name} />
                      {facts.authorGuest && <> · <Link to={episodePath(facts.authorGuest.episodeId as never)} className="font-semibold text-gold hover:text-pink">their AFTERPARTY ({facts.authorGuest.short}) →</Link></>}
                    </span>
                  </dd>
                </>
              )}
              {(facts.year || facts.publisher) && (
                <>
                  <dt>First out</dt>
                  <dd>{[facts.year, facts.publisher].filter(Boolean).join(" · ")}</dd>
                </>
              )}
              {facts.status && (
                <>
                  <dt>Now</dt>
                  <dd>{facts.status}</dd>
                </>
              )}
              {bookHead && facts.isbn && (
                <>
                  <dt>ISBN</dt>
                  <dd className="font-mono text-xs">{facts.isbn}</dd>
                </>
              )}
            </dl>
          )}
          {bookHead?.summary && <p className="card-story"><EntityText text={bookHead.summary} self={e.name} /></p>}
          {/* A newspaper's or magazine's facts on the name card, like a book's (Front page, Lisa 22 Nov 2026). */}
          {/* A column or article has no masthead facts: just how often it comes up, like the magazines (option B, 14 Dec 2026). */}
          {pubHead && !facts && !pubHead.press && pubHead.dropped.length > 0 && (
            <dl className="card-facts">
              <dt>On the show</dt>
              <dd>{(() => { const m = pubHead.dropped.reduce((n, d) => n + d.mentions, 0); return `${m} mention${m === 1 ? "" : "s"} in ${pubHead.dropped.length} AFTERPART${pubHead.dropped.length === 1 ? "Y" : "IES"}`; })()}</dd>
            </dl>
          )}
          {item && !facts && item.press && (
            <dl className="card-facts">
              {item.press.founded && (
                <>
                  <dt>Founded</dt>
                  <dd>{[item.press.founded, item.press.by.map((b) => b.name).join(" and ")].filter(Boolean).join(" · ")}</dd>
                </>
              )}
              {item.press.ran && (<><dt>Ran</dt><dd>{item.press.ran}</dd></>)}
              {item.press.publisher && (<><dt>Published by</dt><dd>{item.press.publisher}</dd></>)}
              <dt>On the show</dt>
              <dd>{(() => { const m = item.dropped.reduce((n, d) => n + d.mentions, 0); return `${m} mention${m === 1 ? "" : "s"} in ${item.dropped.length} AFTERPART${item.dropped.length === 1 ? "Y" : "IES"}`; })()}</dd>
            </dl>
          )}
          {g && <p className="timeline-tag card-tag"><EntityText text={g.tagline} /></p>}
          {g && <GuestEpisodeLinks guest={g} className="mt-6" />}
          {mem?.readMore && showsReadMore(mem.readMore.href) ? (
            <p className="mt-4">
              <a href={mem.readMore.href} target="_blank" rel="noopener noreferrer" className="card-more">
                Read more {mem.readMore.label} &rarr;
              </a>
            </p>
          ) : showsReadMore(e.link) && !(g && e.link.includes("wowpresentsplus")) && (
            <p className="mt-4">
              <a href={e.link} target="_blank" rel="noopener noreferrer" className="card-more">
                Read more {linkPlace(e.link)} &rarr;
              </a>
            </p>
          )}
        </div>
      </section>}

      {/* A real photo behind every box of a club page (Lisa, 6 Dec 2026, Studio 54 first: src/data/club-box-bgs.ts). */}
      <div
        className={`mx-auto ${item ? "max-w-6xl space-y-14 pt-12" : mem || club || nightPage || profile || place || e.mapBand ? "max-w-5xl space-y-14" : diary ? "max-w-4xl space-y-14" : "max-w-4xl space-y-12"} px-6 pb-20 ${boxBgs ? "club-bgs" : ""}`}
        style={boxBgs}
      >
        {/* A designer, label or shop: what it is, where and when - the box its Library page opened with (20 Dec 2026). */}
        {fashion && <FashionFacts f={fashion} pic={!!placeMap && !pic} />}
        {mem && (
          <MemoriamSections
            m={mem}
            name={e.name}
            faces={e.faces}
            side={connectionBlocks(e)}
            polaroid={pic?.polaroid}
            scene={e.events}
            refs={mem.noEpisodeList ? [] : e.refs}
            official={MEMORIAM_OFFICIAL[e.slug] ?? (mem.memorial ? { name: mem.memorial.label, href: mem.memorial.href, about: "Their memorial site.", kind: "memorial" } : undefined)}
            work={memWorkFilm ? <WorkFilm works={e.works} first={mem.first ?? e.name.split(" ")[0]!} play={mem.workVideos} noNote videos={mem.videos!} playlist={mem.playlist} /> : undefined}
          />
        )}
        {club && (
          <ClubProfileSections
            c={club}
            storyInHead={!!clubHead}
            name={e.name}
            slug={e.slug}
            night={!!e.night}
            wall={e.wall}
            // Palladium baseline (Lisa, 5 Dec 2026): On film under the quotes; the club night's "sounded like this" sits beside
            // the club's stage - inside the stage clips box where there are clips, as its own box where there are none.
            // + the videos person pages tag as filmed at the club (living people baseline rule 5, Lisa 5 Dec 2026).
            // "<Club> in pictures" right under the On film box (Lisa, 6 Dec 2026, src/data/club-slideshows.ts).
            sound={
              clubFilms.length > 0 || CLUB_SLIDESHOWS[e.slug] ? (
                <>
                  {clubFilms.length > 0 && <ProfileVideos videos={clubFilms} playlist={e.night?.youtubePlaylist} first={e.night?.club ?? e.name} />}
                  {CLUB_SLIDESHOWS[e.slug] && <ClubSlideshow slides={CLUB_SLIDESHOWS[e.slug]!} name={e.night?.club ?? e.name} />}
                </>
              ) : null
            }
            parts={e.parts ? <ClubPartsSections p={e.parts} name={e.name} /> : null}
            crowd={e.crowd}
            // "Read about it" moves into the story box when it fits (Lisa, 28 Nov 2026, all pages): the short reads go there,
            // a diary's whole entry stays beside the posters in the Library box.
            read={clubReads.fit.length ? <ClubLibrary v={{ posters: [], reads: clubReads.fit }} name={e.name} /> : null}
            library={e.clubLib && (e.clubLib.posters.length || clubReads.stay.length) ? <ClubLibrary v={{ posters: e.clubLib.posters, reads: clubReads.stay }} name={e.name} slug={e.slug} /> : null}
            stageSide={
              e.night?.stageClips?.length ? <StageClips night={e.night} /> : e.night ? <ClubNightPlaylist night={e.night} side={club.stage.length > 0} /> : ownFilms?.group ? (
                <StageClips night={{ club: e.name, stageClips: ownFilms.group.clips }} heading={ownFilms.group.heading} note={ownFilms.group.note} sub={`${ownFilms.group.clips.length} ${ownFilms.group.sub ?? "clips of the group"}`} />
              ) : null
            }
            stagePlay={Object.fromEntries((e.night?.stageClips ?? ownFilms?.group?.clips ?? []).flatMap((v) => (v.who ?? []).map((n) => [n, v.id] as const)).reverse())}
            faces={e.faces}
          />
        )}
        {club?.openNow && <OpenToday o={club.openNow} name={e.name} />}
        {/* An event with its own story (Lisa, 28 Nov 2026, petting zoo party: "move to the top"): the story opens the page,
            right above the wall. */}
        {profileOnTop && (
          <div className="pt-4 text-center">
            <p className="mx-auto max-w-2xl text-card-foreground/85"><EntityText text={profileOnTop.story} self={e.name} story /></p>
          </div>
        )}
        {nightPage && <NightPageSections v={nightPage} name={e.name} />}
        {/* An event (or a club with no page of its own) shows its guests' words first, like a night (Lisa, 28 Nov 2026). */}
        {e.wall && !club && <SaidWall items={e.wall} name={e.name} id="card-said" />}
        {/* A club without a club profile (Celebrity Club, Taboo) lists its people on "On the list" under the wall, like every
            club page (Lisa, 5 Dec 2026, with the Palladium club baseline): who told us about it and its regulars. */}
        {!club && e.wall && e.crowd && (e.category === "Club" || e.category === "Event") && (e.crowd.told.length > 0 || e.crowd.regulars.length > 0) && (
          <ClubCrowd c={{ ...e.crowd, posters: [] }} name={e.name} address={e.mapBand?.pin?.area ?? ""} faces={e.faces} />
        )}
        {/* ... and its story box right under the wall, above the map ("the petting zoo party's story above the map box"). */}
        {profileOnTop && (
          <PersonProfileSections
            m={profileOnTop}
            name={e.name}
            faces={e.faces}
            saidOnTop
            part="story"
            read={e.eventLib?.own?.reads.length ? <ClubLibrary v={{ posters: [], reads: e.eventLib.own.reads }} name={e.name} /> : undefined}
          />
        )}
        {zine ? (
          <OrgZine m={zine.m} v={zine.v} name={e.name} faces={e.faces} more={e.saidMore ?? []} events={e.events} crowd={e.connections.find((g) => g.heading === "People")?.items ?? []} side={connectionBlocks({ ...e, connections: e.connections.filter((g) => g.heading !== "People") })} />
        ) : profile && (profileOnTop ? (
          <PersonProfileSections m={profile} name={e.name} faces={e.faces} saidOnTop part="media" />
        ) : (
          // The official site box at the top of the story box's right column on living person pages (Lisa, 13 Dec 2026, option B).
          <PersonProfileSections m={profile} name={e.name} faces={e.faces} more={e.saidMore ?? []} storyInHead={!!storyInHead} filmByWork={filmByWork} side={connectionBlocks({ ...e, connections: e.connections.filter((g) => g.heading !== "People") })} crowd={e.connections.find((g) => g.heading === "People")?.items ?? []} events={e.events}
            site={e.category === "Person" ? <OfficialSiteBox site={PERSON_OFFICIAL[e.slug]} first={profile.first ?? e.name.split(" ")[0]!} ask={livingAsk(profile.first ?? e.name.split(" ")[0]!)} /> : undefined} />
        ))}
        {/* "<first>'s work" (Lisa, 22 Nov 2026): their books, papers, films, TV, podcasts and music, under their story. */}
        {memWorkFilm ? null : filmByWork ? (
          <WorkFilm works={e.works} first={profile!.first ?? e.name.split(" ")[0]!} play={profile!.workVideos} groupsFirst={profile!.workFirst} groupOf={profile!.workGroup} noNote={profile!.workNoNote} videos={profile!.videos!} playlist={profile!.playlist} />
        ) : (
          <TheirWork works={e.works} first={mem || profile ? ((mem ?? profile)!.first ?? e.name.split(" ")[0]!) : e.name.replace(/\s*\(.*\)$/, "")} play={mem?.workVideos} />
        )}
        {/* "<first> on tour" (Lisa, 13 Dec 2026, Bianca Del Rio): coming shows, tickets and their own site. */}
        {profile?.tour && <OnTour t={profile.tour} first={profile.first ?? e.name.split(" ")[0]!} />}
        {/* A maker's own tapes (Lisa, 27 Nov 2026, Nelson Sullivan): each one's Moving Images page, not on the Library shelves. */}
        <TheirTapes tapes={e.tapes ?? []} first={mem || profile ? ((mem ?? profile)!.first ?? e.name.split(" ")[0]!) : e.name.split(" ")[0]!} />
        {diary && <DiarySections d={diary} name={e.name} />}
        {column && <ColumnIndex c={column} name={e.name} />}
        {item && <LibraryItemSections v={item} name={e.name} timeline={<SceneTimeline v={e} />} events={e.events} faces={e.faces} />}
        {place && <PlaceSections p={place} name={e.name} events={e.events} />}
        {/* Hall of Fame family tree (Lisa, 21 Nov 2026): top 10 mentors, for now only TREE_ON_PAGE. */}
        {e.tree && TREE_ON_PAGE.has(e.slug) && <MentorTree t={e.tree} badge={<HallOfFameBadge rank={e.tree.rank} />} foldable />}
        {/* "The story" of a song, album, band or club a guest made (Lisa, 23 Nov 2026); Library items show it in their front page. */}
        {e.story && (
          <div className="lit-front">
            <Story st={e.story} name={e.name} />
          </div>
        )}
        <CardSections v={e} skipRefs={!!mem || !!item || !!place || !!nightPage || !!e.wall || (!!profile && e.refs.every((r) => r.episode))} skipEvents={!!mem || !!place || !!item || (!!profile && !profileOnTop)} skipConnections={!!mem || (!!profile && !profileOnTop)} />
        {nightPage && <NightPageOthers v={nightPage} />}
        {fashion && <FashionMore f={fashion} />}
        {/* With its own story box, an event's reading list sits in that box; the foot keeps the venue's Library box. */}
        {e.eventLib && <EventLibrary v={profileOnTop ? { ...e.eventLib, own: e.eventLib.own?.posters.length ? { ...e.eventLib.own, reads: [] } : null } : e.eventLib} name={e.name} />}
        {mem?.noteAtBottom && (
          <MemoriamNote
            m={mem}
            name={e.name}
            polaroid={pic?.polaroid}
            official={MEMORIAM_OFFICIAL[e.slug] ?? (mem.memorial ? { name: mem.memorial.label, href: mem.memorial.href, about: "Their memorial site.", kind: "memorial" } : undefined)}
          />
        )}
        {/* The map goes to the bottom of every page (Lisa, 29 Nov 2026, "new rule ... last item above random picks"): the one
            short map box is the page's last box, right above Random night out and the suggestion box in SiteFooter.
            "Around the block" for clubs, events and places, the yellow tape block where there is no pin, a person's rooms.
            One map per page (Lisa, 28 Nov 2026): "<name>'s New York" only where the page has no short map already. */}
        {e.mapBand && <AroundTheBlock b={e.mapBand} slug={e.slug} />}
        {/* A shop's spot on the map when the card had none (its Library page's "Where it was", 20 Dec 2026). */}
        {!e.mapBand && fashion?.band && <AroundTheBlock b={fashion.band} slug={e.slug} />}
        {boxBgs && CLUB_BOX_CREDITS[e.slug] && <p className="club-bgs-credit">{CLUB_BOX_CREDITS[e.slug]}</p>}
        {e.mapHome && <BringUsHome m={e.mapHome} />}
        {profile && e.rooms && !e.mapBand && !e.mapHome && <RoomsMapSection r={e.rooms} first={profile.first ?? e.name.split(" ")[0]!} />}
        {mem && !profile && e.rooms && !e.mapBand && !e.mapHome && <RoomsMapSection r={e.rooms} first={mem.first ?? e.name.split(" ")[0]!} />}
      </div>
          <SiteFooter />
</main>
    </LinkDataProvider>
  );
}
