import { cardTo } from "@/lib/card-link";
import { CLUB_TICKETS, JUKEBOX_PICTURES } from "@/data/club-tickets";
import { Link } from "@tanstack/react-router";
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Timestamp, openEpisodePlayer, pauseEpisode } from "@/components/episode-player";
import { VideoScreen } from "@/components/video-screen";
import { loadApi } from "@/components/jukebox-player";
import { FilmFrame, LpCover } from "@/components/media-covers";
import { musicTag } from "@/data/music-kind";
import { clipSong } from "@/lib/clip-song";
import { ShareButton } from "@/components/share-button";
import { BOOK_SHELVES, SPOTIFY_PLAYLIST_URL, type CollectionItem } from "@/data/collections-light";
import { listenLinks } from "@/lib/listen-links";
import { episodes, episodeById, episodePath, stageName } from "@/data/episodes";
import { episodePortraits, polaroidThumb } from "@/components/episode-block";
import { JUKEBOX_YOUTUBE_URL, SPOTIFY_SONGS, YOUTUBE_VIDEOS, episodeSpotifyUrl } from "@/data/episode-spotify";
import { YEARS } from "@/data/jukebox-years";
import { NO_EMBED, YOUTUBE } from "@/data/jukebox-videos";
import { RemoteEntityBox } from "@/components/remote-entity-box";
import { plainClick } from "@/components/moments-box";
import { seededRandom } from "@/lib/random";
import { toSeconds } from "@/lib/time";
import { CLUB_NIGHTS, KIND_LABEL as CLUB_KIND, playlistUrl, type ClubNight, type ClubSong } from "@/data/club-nights";
import { songKey } from "@/data/club-night-labels";

/** The rest of an Afterparty's YouTube playlist (Lisa, 28 Oct 2026): the people, clubs, nights, films and TV from the
 * episode, each tied to its reference (A–Z card + timestamp). One JSON per episode, loaded only when it is picked. */
export type Clip = {
  id: string;
  name: string;
  cat: string;
  time: string | null;
  title: string;
  channel: string;
  /** The Afterparty it is dropped in (added on load). */
  ep?: string;
  /** For Night Fever videos: the episode the video is. */
  of?: string;
  fashion?: string;
};
const clipFiles = import.meta.glob<{ default: Clip[] }>("../data/episode-videos/*.json");
/** Every Afterparty's videos at once - for the category buttons, which cover all Afterparties (Lisa, 28 Oct 2026). */
const loadAllClips = async (): Promise<Clip[]> => {
  const ids = Object.keys(clipFiles).map((k) => k.replace(/^.*\/(.*)\.json$/, "$1")).sort();
  return (await Promise.all(ids.map((id) => loadClips(id)))).flat();
};
const loadClips = async (ep: string): Promise<Clip[]> => {
  const f = clipFiles[`../data/episode-videos/${ep}.json`];
  return f ? (await f()).default.map((c) => ({ ...c, ep })) : [];
};
/** The categories inside an Afterparty (Lisa, 28 Oct 2026): Music, Clubs, People, Fashion, Films & TV. */
/** People = persons who aren't musicians (Lisa, 28 Oct 2026: the musicians live under Music). DJs, singers, composers and
 * record people are counted as musicians. Add new names here when an Afterparty brings one. */
const MUSICIANS = new Set<string>(["Wendy Wild", "Myra Schiller", "Mickey French", "Phoebe Legere", "Fred Schneider", "Sally (Boy Bar bartender)", "Jessye Norman", "Juan Dubose", "Jodie Harsh", "Honey Dijon", "DJ Fat Tony", "Amy Winehouse", "Kenneth Hash aka Lil' Kenny", "Screamin' Rachael Cain", "Gloria Estefan", "Natalie Merchant", "Missy Elliott", "Adam Lambert", "Robert Smith (musician)", "John Boy", "Matthew Glamorre", "Brian Eno", "Desi's older brother", "Gladys Bentley", "Lillyn Brown", "Ray Bourbon", "George Gershwin", "Al Jolson", "Josephine Baker", "Tony Visconti", "Daphne Guinness", "Malcolm Doherty", "Gail Ann Dorsey", "Farinelli", "Ludwig van Beethoven", "Johann Sebastian Bach", "Thelma Houston", "Sharon Needles", "A.M. Taylor", "Siouxsie Sioux", "Pete Burns", "Holly Johnson", "Patti Smith", "Jim Morrison", "Grace Slick", "Jimi Hendrix", "Brian Jones", "Minnie Pearl", "Stephen Bray", "Paul Jabara", "Izora Armstead", "Harvey Fuqua", "Zelma Davis", "Freedom Williams", "Evelyn 'Champagne' King", "Linda Clifford", "Norma Jean Wright", "Todd Rundgren", "Levon Helm", "Billy Preston", "Jimmy Page", "Keith Richards", "John Lennon", "Amanda Lear", "Bruce Springsteen", "Steven Tyler", "Mick Ronson", "Rod Stewart", "Eric Clapton", "Bob Dylan", "Chuck Berry", "Jerry Lee Lewis", "Elvis Presley", "Dolly Parton", "Rick Rubin", "George Kranz", "DJ Gomi", "Moi Renee", "Big Freedia", "Kevin JZ Prodigy", "Ace Frehley", "Adam Ant", "Afrojack", "Alice Cooper", "Andrew Lloyd Webber", "Anita Sarko", "Annabella Lwin", "Annie Lennox", "Arthur Baker", "Barbra Streisand", "Barry Manilow", "Bebe Buell", "Belinda Carlisle", "Bette Midler", "Beyoncé", "Billie Holiday", "Billy Idol", "Björk", "Bobby Orlando", "Boy George", "Britney Spears", "Bryan Ferry", "Cat Stevens", "Cher", "Cherry Vanilla", "Chris Stein", "Clive Davis", "Courtney Love", "Cyndi Lauper", "Dale Bozzio", "Dany Johnson", "Danny Tenaglia", "David Azarch", "David Bowie", "David Byrne", "David Cole", "David DePino", "David Morales", "Dean Johnson", "Debbie Gibson", "Debbie Harry", "Dee Dee Ramone", "Diana Ross", "Dickie Landry", "Divine", "DJ Andy Anderson", "DJ Keoki", "Donna Summer", "Doris Day", "Eartha Kitt", "Elton John", "Frankie Knuckles", "Freddie Mercury", "George Michael", "Giorgio Moroder", "Gloria Gaynor", "Grace Jones", "Grandmaster Flash", "Gwen Stefani", "Howie Pyro", "Iggy Pop", "Ike Turner", "James Brown", "Janis Joplin", "Jayne County", "Jennifer Holliday", "Joan Jett", "Joey Ramone", "Judy Garland", "John 'Jellybean' Benitez", "John Cale", "John Doe", "John Sex", "John Taylor", "Johnny McGovern", "Johnny Rotten", "Johnny Thunders", "Juliette Lewis", "Junior Vasquez", "Justin Strauss", "Kate Pierson", "Katy Perry", "Kembra Pfahler", "Kevin Aviance", "Kim Gordon", "Klaus Nomi", "Kylie Minogue", "Lady Bunny", "Lady Gaga", "Lady Miss Kier", "Larry Tee", "Liberace", "Lil Nas X", "Lil' Kim", "Liza Minnelli", "Lou Reed", "Luther Vandross", "Lydia Lunch", "Madonna", "Man Parrish", "Marc Shaiman", "Marianne Faithfull", "Marilyn", "Marilyn Manson", "Martha Wash", "Marty Blackman", "MC Skat Kat", "Meat Loaf", "Michael Feinstein", "Michael Hutchence", "Michael Jackson", "Michael Stipe", "Mick Jagger", "Miss Guy", "Mitzi Gaynor", "Moby", "Nicki Minaj", "Nico", "Nina Hagen", "Patrick Cowley", "Peaches", "Peter Allen", "Pharrell Williams", "Philip Glass", "Poly Styrene", "Princess Superstar", "Quincy Jones", "Rachel Auburn", "Richard Butler", "Richard Hartley", "Richard Hell", "Richard O'Brien", "Rick Astley", "Romy Haag", "Rudi Protrudi", "RuPaul", "Sade", "Scott Wittman", "Sean Pierce", "Seymour Stein", "Sid Vicious", "Steve Aoki", "Steve Stevens", "Steve Strange", "Stevie Nicks", "Sting", "Sylvester", "Teena Marie", "Terri Nunn", "Tim Armstrong", "Tina Turner", "Tish & Snooky", "Tomata du Plenty", "Tony Basil", "Tony DeFries", "Trevor Horn", "Yoko Ono", "Stewart Copeland", "Rick Wakeman", "Vangelis", "Rufus Wainwright", "John Hammond Jr.", "Nina Simone", "Miles Davis", "Tony Bennett", "Dean Martin", "Carmen Miranda", "Jimmy Durante", "Henry Padovani", "Dana Gillespie", "Cousin Brucie", "Martin and Lewis", "Afrika Bambaataa", "Joey Llanos", "Robbie Leslie", "Hex Hector", "Mark Kamins", "DJ Red Alert", "DJ Clark Kent", "DJ Dmitry", "Larry Levan", "Perry Farrell", "Phil Collins", "DJ Soulslinger", "Traci Lords", "Al Kooper", "Blossom Dearie", "David Johansen", "Taylor Swift", "Whitney Houston", "Stretch Armstrong (DJ)"]);
const normName = (n: string) => n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s*\(.*?\)/g, "").replace(/^the /, "").trim();
const MUSIC_VIDEO = /official (music )?video|\(official|music video|live (at|from|in)\b| - topic$|vevo$/i;
const FASHION_NOTE = /designer|couture|\blabel\b|stylist|make-?up artist|\bmodel\b|supermodel|runway|milliner|fashion (editor|house|journalist|photographer|icon|writer|critic|historian|show)/i;
const FASHION_TITLE = /fashion|runway|couture|catwalk|collection|designer|stylist|hairstylist|cfda|videofashion|heatherette/i;

// The Jukebox as a jukebox (Lisa, 28 Oct 2026): a cabinet with a screen on top, title strips with a big play button below.
// ♫ plays a song through Spotify's player, ▶ plays its video through YouTube's privacy-enhanced player - both load only
// when a visitor presses a button. The screen's "video of the day" is the same for everyone all day (Stockholm time) and
// walks through a shuffled order of every video, like the quote of the day.

type Kind = "video" | "sound";
type Moment = CollectionItem["moments"][number];
/** EVERYTHING ("all"), AFTERPARTIES ("episodes"), Clubs, or one category across every Afterparty ("cat"). */
type Filter = "all" | "episodes" | "cat" | "club";

/** A club night's song as a jukebox item (for the Spotify player). */
const clubItem = (c: ClubNight, s: ClubSong, i: number): CollectionItem => ({
  slug: `club:${c.slug}:${i}`,
  name: `${s.artist} – '${s.title}'`,
  shelf: "songs",
  link: "",
  mentions: 0,
  moments: [],
  spotify: s.spotify ? `spotify:track:${s.spotify}` : undefined,
});
const songClip = (s: ClubSong): Clip => ({ id: s.video!, name: s.title, cat: "Music", time: null, title: s.artist, channel: "" });

const KIND_LABEL: Record<string, string> = { songs: "Record", artists: "Artist", sounds: "Sound & scene", stage: "Musical" };

export const videoId = (it: CollectionItem) => YOUTUBE[it.name];
const embeddable = (it: CollectionItem) => !!videoId(it) && !NO_EMBED.has(videoId(it)!);

/** "RuPaul – 'Supermodel (You Better Work)'" -> title + artist line. */
export function stripLabel(it: CollectionItem): { title: string; sub: string } {
  const unq = (x: string) => x.replace(/ video$/, "").replace(/^['‘"“](.+)['’"”]$/, "$1");
  const q = it.name.match(/^(.+?) – (.+)$/);
  if (q) return /^['‘]/.test(q[1]!) ? { title: unq(q[1]!), sub: q[2]! } : { title: unq(q[2]!), sub: q[1]! };
  const p = it.name.match(/^(.+?) \((.+?)(?: song)?\)$/);
  if (p && !/^(band|probably)$/i.test(p[2]!)) return { title: unq(p[1]!), sub: p[2]! };
  return { title: unq(p ? p[1]! : it.name), sub: KIND_LABEL[it.shelf] ?? "" };
}

const released = (m: Moment) => Date.parse(episodeById(m.episodeId).released) || 0;
/** The first time it came up on the show: earliest episode, earliest minute. */
export const firstMoment = (it: CollectionItem): Moment | undefined =>
  [...it.moments].filter((m) => m.time && m.time !== "On camera").sort((a, b) => released(a) - released(b) || toSeconds(a.time) - toSeconds(b.time))[0] ?? it.moments[0];



/** Video of the day: same for everyone all day (Stockholm), no repeats until every video has had its day. */
export function videoOfTheDay(pool: CollectionItem[], date = new Date()): CollectionItem {
  const day = date.toLocaleDateString("sv-SE", { timeZone: "Europe/Stockholm" });
  const days = Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000);
  const order = pool.map((_, i) => i);
  const rand = seededRandom(Math.floor(days / pool.length) * 7919 + pool.length + 54);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return pool[order[days % pool.length]!]!;
}


function newestMusicEpisode(items: CollectionItem[]): string {
  const ids = new Set(items.flatMap((i) => i.moments.map((m) => m.episodeId)));
  return [...episodes].filter((e) => ids.has(e.id)).sort((a, b) => b.afterpartyPublished.localeCompare(a.afterpartyPublished))[0]?.id ?? "";
}

type EpCat = "all" | "music" | "clubs" | "people" | "fashion" | "pubs" | "films" | "events";
// Lisa, 28 Oct 2026: Music, Clubs, Films & TV, People, Fashion, Events, Publications - each ranked by popularity.
const EP_CATS: { id: EpCat; label: string }[] = [
  { id: "all", label: "EVERYTHING" },
  { id: "music", label: "Music" },
  { id: "clubs", label: "Clubs" },
  { id: "films", label: "Films & TV" },
  { id: "people", label: "People" },
  { id: "fashion", label: "Fashion" },
  { id: "events", label: "Events" },
  { id: "pubs", label: "Publications" },
];
const SECTION_ORDER: EpCat[] = ["music", "clubs", "films", "people", "fashion", "events", "pubs"];
type Entry =
  | { key: string; kind: "song"; it: CollectionItem; views: number }
  | { key: string; kind: "clip"; c: Clip; views: number }
  | { key: string; kind: "pub"; it: CollectionItem; m: Moment; c?: Clip | undefined; views: number };
/** YouTube views, fetched once (src/data/video-views.json) and loaded with the Afterparty lists. */
const loadViews = async (): Promise<Record<string, number>> => (await import("../data/video-views.json")).default as Record<string, number>;
const fmtViews = (n: number) => (n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : `${n}`).replace(".0", "");
function clipCats(c: Clip, musicNames: Set<string>): EpCat[] {
  if (c.cat === "Night Fever") return [];
  const musician = c.cat === "Person" && (MUSICIANS.has(c.name) || musicNames.has(normName(c.name)) || MUSIC_VIDEO.test(c.title) || MUSIC_VIDEO.test(c.channel));
  const out: EpCat[] = [];
  if (c.cat === "Music" || musician) out.push("music");
  if (c.cat === "Club") out.push("clubs");
  if (c.cat === "Person" && !musician) out.push("people");
  if (c.cat !== "Club" && !musician && (c.cat === "Mood" || (!!c.fashion && FASHION_NOTE.test(c.fashion)) || FASHION_TITLE.test(c.title))) out.push("fashion");
  if (c.cat === "Film" || c.cat === "TV") out.push("films");
  if (c.cat === "Event") out.push("events");
  return out;
}

export function JukeboxMachine({
  items,
  books,
  stats,
  clipSlugs,
  covers = {},
  initialEpisode,
  onPickEpisode,
  initialFilter,
  initialClub,
  initialSong,
  onPickClub,
}: {
  items: CollectionItem[];
  /** The Library's publications, for each AFTERPARTY's Publications section. */
  books: CollectionItem[];
  /** Box totals per AFTERPARTY. */
  stats: Record<string, { references: number; mentions: number }>;
  /** Card slug of every name in the YouTube playlists (null: no card). The lists come from the server with the page
   *  (src/lib/jukebox-page.server.ts, page weight 28 Nov 2026), so the Jukebox no longer downloads the whole A–Z. */
  clipSlugs: Record<string, string | null>;
  /** Real sleeves, posters and title cards by name (src/lib/jukebox-page.server.ts). */
  covers?: Record<string, string> | undefined;
  /** From a shared link (/jukebox?afterparty=s05e04): open on that Afterparty and cue its first song. */
  initialEpisode?: string | undefined;
  onPickEpisode?: (id: string) => void;
  /** /jukebox?show=clubs opens on the Clubs button. */
  initialFilter?: "clubs" | undefined;
  /** /jukebox?club=paradise-garage: "A night at <club> sounded like this" (Lisa, 30 Oct 2026). */
  initialClub?: string | undefined;
  /** /jukebox?club=palladium&song=margin-walker: a song box on a club page, a night page or Random night out (Lisa,
   *  6 Dec 2026) - that song waits on the screen with its ▶ and is marked in the club night's list. */
  initialSong?: string | undefined;
  onPickClub?: (slug: string | undefined) => void;
}) {
  const pool = useMemo(() => items.filter(embeddable), [items]);
  const today = useMemo(() => videoOfTheDay(pool), [pool]);

  // Lisa, 28 Oct 2026: for now just two buttons - Afterparties (the default) and Clubs; more come back one by one.
  const [filter, setFilterRaw] = useState<Filter>(initialClub ? "club" : initialFilter === "clubs" ? "cat" : "episodes");
  // A club night (Lisa, 30 Oct 2026): the club's documented songs as jukebox strips, each with why it is here and its sources.
  const [clubSlug, setClubSlug] = useState<string>(() => initialClub || CLUB_NIGHTS[0]!.slug);
  const club = filter === "club" ? CLUB_NIGHTS.find((c) => c.slug === clubSlug) : undefined;
  // The song a song box picked: cued on the screen until something plays, and marked in the list.
  const [picked, setPicked] = useState<number | null>(() => {
    if (!initialClub || !initialSong) return null;
    const i = CLUB_NIGHTS.find((c) => c.slug === initialClub)?.songs.findIndex((s) => songKey(s.title) === initialSong) ?? -1;
    return i >= 0 ? i : null;
  });
  const setFilter = (f: Filter) => {
    setFilterRaw(f);
    onPickClub?.(f === "club" ? clubSlug : undefined);
  };
  const pickClub = (slug: string) => {
    if (slug !== clubSlug) setPicked(null);
    setClubSlug(slug);
    setFilterRaw("club");
    onPickClub?.(slug);
  };
  // Opens on the newest Afterparty with music (nothing plays until a button is pressed).
  const [episodeId, setEpisodeId] = useState<string>(() => initialEpisode || newestMusicEpisode(items));
  const [mode, setMode] = useState<Kind>("video");
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [now, setNow] = useState<{ item: CollectionItem; kind: Kind } | null>(null);
  /** A video from the rest of the Afterparty playlist on the screen (instead of a song). */
  const [clip, setClip] = useState<Clip | null>(null);
  const [clips, setClips] = useState<{ ep: string; list: Clip[] }>({ ep: "", list: [] });
  /** What plays next after a clip: the list it was started from. */
  const queueRef = useRef<Clip[]>([]);
  /** A category button (Music, Films & TV, ...) - that category across every Afterparty. */
  const [topCat, setTopCat] = useState<EpCat>(initialFilter === "clubs" ? "clubs" : "music");
  const [allClips, setAllClips] = useState<Clip[]>([]);
  const [views, setViews] = useState<Record<string, number>>({});
  const viewsRef = useRef(views);
  viewsRef.current = views;
  useEffect(() => {
    let live = true;
    void loadViews().then((v) => live && setViews(v));
    void loadAllClips().then((c) => live && setAllClips(c));
    return () => {
      live = false;
    };
  }, []);
  const epQueueRef = useRef<Entry[]>([]);
  const screenRef = useRef<HTMLDivElement>(null);
  const polsRef = useRef<HTMLDivElement>(null);
  /** Videos that wouldn't play for this visitor (e.g. blocked in their country) - skipped from then on. */
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const failedRef = useRef(failed);
  failedRef.current = failed;

  const musicEpisodes = useMemo(() => {
    // Every Afterparty with songs OR its own video picks (Makos and Norwich name no songs but have videos) - Lisa, 29 Oct 2026:
    // the AFTERPARTIES count must match the Afterparty page.
    const ids = new Set(items.flatMap((i) => i.moments.map((m) => m.episodeId)));
    return episodes.filter((e) => ids.has(e.id) || `../data/episode-videos/${e.id}.json` in clipFiles).sort((a, b) => a.season - b.season || a.episode - b.episode);
  }, [items]);

  const epMoment = (it: CollectionItem, ep: string) =>
    it.moments.filter((m) => m.episodeId === ep).sort((a, b) => toSeconds(a.time) - toSeconds(b.time))[0];

  const clubItems = useMemo(() => {
    const c = CLUB_NIGHTS.find((x) => x.slug === clubSlug);
    return c ? c.songs.map((s, i) => clubItem(c, s, i)) : [];
  }, [clubSlug]);
  const list = useMemo(() => {
    if (filter === "club") return clubItems;
    const l = items;
    if (filter === "episodes") {
      if (!episodeId) return [];
      // An episode's songs in the order they come up in the interview.
      return items.filter((i) => i.moments.some((m) => m.episodeId === episodeId)).sort((a, b) => toSeconds(epMoment(a, episodeId)?.time ?? "") - toSeconds(epMoment(b, episodeId)?.time ?? ""));
    }
    return l;
  }, [items, filter, episodeId, clubItems]);
  // Show the chosen polaroid in the row (it scrolls sideways) without moving the page.
  useEffect(() => {
    const row = polsRef.current;
    const on = row?.querySelector<HTMLElement>(".jbx-pol.on");
    if (row && on) row.scrollLeft = on.offsetLeft - row.offsetLeft - 16;
  }, [filter, episodeId]);

  const listRef = useRef(list);
  listRef.current = list;

  useEffect(() => {
    if (filter !== "episodes" || !episodeId) return;
    // The show itself sits ready in the player bar (paused), so visitors can listen while they go through the playlist.
    openEpisodePlayer(episodeId);
    let live = true;
    void loadClips(episodeId).then((list) => live && setClips({ ep: episodeId, list }));
    return () => {
      live = false;
    };
  }, [filter, episodeId]);
  const rest = useMemo(() => (clips.ep === episodeId && filter === "episodes" ? clips.list : []), [clips, episodeId, filter]);
  const playClip = (c: Clip, queue: Clip[]) => {
    queueRef.current = queue;
    setNow(null);
    setClip(c);
    toScreen();
  };
  /** The club night's videos, made once so the jukebox can move on down the list: its songs, then the footage filmed inside. */
  const clubClips = useMemo(() => {
    const c = CLUB_NIGHTS.find((x) => x.slug === clubSlug);
    if (!c) return { songs: [] as (Clip | null)[], footage: [] as Clip[] };
    return {
      songs: c.songs.map((s) => (s.video ? songClip(s) : null)),
      footage: (c.footage ?? []).map((f) => ({ id: f.id, name: f.title, cat: "Club", time: null, title: c.club, channel: "" }) as Clip),
    };
  }, [clubSlug]);
  const clubQueue = useMemo(() => [...clubClips.songs.filter((x): x is Clip => !!x), ...clubClips.footage], [clubClips]);
  const playClubSong = (i: number) => {
    const c = CLUB_NIGHTS.find((x) => x.slug === clubSlug);
    const s = c?.songs[i];
    if (!s) return;
    const v = clubClips.songs[i];
    if (v && (mode === "video" || !s.spotify) && !failedRef.current.has(`clip:${v.id}`)) playClip(v, clubQueue);
    else if (s.spotify) play(clubItems[i]!, "sound");
  };
  const musicNames = useMemo(() => {
    const s = new Set<string>();
    for (const it of items) {
      s.add(normName(it.name));
      const l = stripLabel(it);
      s.add(normName(l.title));
      if (l.sub) s.add(normName(l.sub));
    }
    return s;
  }, [items]);
  const restCats = useMemo(() => new Map(rest.map((c) => [c, clipCats(c, musicNames)])), [rest, musicNames]);
  /** Publications (Lisa, 28 Oct 2026): the episode's books, magazines, newspapers and columns - from the Library - with a video when the playlist has one. */
  const pubs = useMemo(() => {
    if (filter !== "episodes" || !episodeId) return [];
    const at = (it: CollectionItem) => it.moments.find((m) => m.episodeId === episodeId);
    return books
      .filter((it) => at(it))
      .map((it) => {
        // Its own video, or a video about it ("The Rise and Fall of Details Magazine").
        const n = normName(it.name);
        const clip = rest.find((c) => normName(c.name) === n) ?? (n.length >= 6 ? rest.find((c) => normName(c.title).includes(n)) : undefined);
        return { it, m: at(it)!, clip };
      })
      .sort((a, b) => toSeconds(a.m.time) - toSeconds(b.m.time));
  }, [filter, episodeId, rest, books]);
  /** A list in sections - music, clubs, films & TV, people, fashion, events, publications - each ranked by YouTube views. */
  const mkSections = (songs: CollectionItem[], cl: Clip[], pb: { it: CollectionItem; m: Moment; clip?: Clip | undefined }[], cats: (c: Clip) => EpCat[]) => {
    const v = (id?: string) => (id ? (views[id] ?? 0) : -1);
    const pubClips = new Set(pb.flatMap((p) => (p.clip ? [p.clip.id] : [])));
    const by: Record<EpCat, Entry[]> = { all: [], music: [], clubs: [], films: [], fashion: [], pubs: [], events: [], people: [] };
    for (const it of songs) by.music.push({ key: `song:${it.slug}`, kind: "song", it, views: v(videoId(it)) });
    for (const c of cl) {
      if (pubClips.has(c.id)) continue;
      // A designer or model is a person too - the Fashion section takes them first (Lisa wants People before Fashion on screen).
      const sec = (["music", "clubs", "films", "fashion", "events", "people"] as EpCat[]).find((k) => cats(c).includes(k));
      if (sec) by[sec].push({ key: `clip:${c.id}`, kind: "clip", c, views: v(c.id) });
    }
    for (const p of pb) by.pubs.push({ key: `pub:${p.it.slug}`, kind: "pub", it: p.it, m: p.m, c: p.clip, views: p.clip ? v(p.clip.id) : -1 });
    return SECTION_ORDER.map((id) => ({ id, label: EP_CATS.find((k) => k.id === id)!.label, entries: [...by[id]].sort((a, b) => b.views - a.views) })).filter((x) => x.entries.length);
  };
  /** One Afterparty in sections. */
  const sections = useMemo(() => {
    if (filter !== "episodes" || !episodeId) return [];
    return mkSections(list, rest, pubs, (c) => restCats.get(c) ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, episodeId, list, rest, restCats, pubs, views]);
  /** Every Afterparty together, for EVERYTHING and the category buttons (Lisa, 28 Oct 2026) - each video once. */
  const allSections = useMemo(() => {
    const songVids = new Set(items.flatMap((it) => (videoId(it) ? [videoId(it)!] : [])));
    const seen = new Set<string>();
    const cl = allClips.filter((c) => {
      if (c.cat === "Night Fever" || songVids.has(c.id) || seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });
    const catOf = new Map(cl.map((c) => [c, clipCats(c, musicNames)]));
    const order = new Map(episodes.map((e, i) => [e.id, i]));
    const pb = books
      .map((it) => {
        const m = [...it.moments].sort((a, b) => (order.get(a.episodeId) ?? 99) - (order.get(b.episodeId) ?? 99) || toSeconds(a.time) - toSeconds(b.time))[0];
        const n = normName(it.name);
        const clip = cl.find((c) => normName(c.name) === n) ?? (n.length >= 6 ? cl.find((c) => normName(c.title).includes(n)) : undefined);
        return m ? { it, m, clip } : null;
      })
      .filter((x): x is { it: CollectionItem; m: Moment; clip: Clip | undefined } => !!x);
    return mkSections(items, cl, pb, (c) => catOf.get(c) ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, allClips, musicNames, views]);
  const catTotal = (k: EpCat) => allSections.find((x) => x.id === k)?.entries.length ?? 0;
  const sectioned = filter === "episodes" || filter === "all" || filter === "cat";
  const shownSections =
    filter === "episodes" ? sections : filter === "all" ? allSections : filter === "cat" ? allSections.filter((x) => x.id === topCat) : [];
  epQueueRef.current = shownSections.flatMap((x) => x.entries);
  /** The Afterparty a strip comes from: the picked one, or where it was first dropped. */
  const epFor = (e: Entry) => {
    const id = filter === "episodes" && episodeId ? episodeId : e.kind === "song" ? firstMoment(e.it)?.episodeId : e.kind === "pub" ? e.m.episodeId : e.c.ep;
    return episodes.find((x) => x.id === id);
  };
  /** Like a jukebox: after a song or a video, the next one down the list that plays. */
  const advance = (fromKey: string) => {
    const q = epQueueRef.current;
    const i = q.findIndex((e) => e.key === fromKey || (e.kind === "pub" && !!e.c && fromKey === `clip:${e.c.id}`));
    for (const e of q.slice(i + 1)) {
      if (e.kind === "song") {
        const k = bestKind(e.it);
        if (k) {
          setClip(null);
          setNow({ item: e.it, kind: k });
          return;
        }
      } else if (e.c && !failedRef.current.has(`clip:${e.c.id}`)) {
        setNow(null);
        setClip(e.c);
        return;
      }
    }
    setClip(null);
  };
  /** After a clip: the next one in the list (the whole episodes and trailers are skipped when moving on). */
  const nextClip = (from?: Clip) => {
    if (sectioned && from) return advance(`clip:${from.id}`);
    const l = queueRef.current;
    const at = from ? l.indexOf(from) : -1;
    const n = l.find((x, k) => k > at && x.cat !== "Night Fever" && !failedRef.current.has(`clip:${x.id}`));
    if (n) setClip(n);
    else setClip(null);
  };
  const failClip = (c: Clip) => {
    const f = new Set(failedRef.current).add(`clip:${c.id}`);
    failedRef.current = f;
    setFailed(f);
    nextClip(c);
  };

  const toScreen = () => {
    const top = screenRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight * 0.6) screenRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  // Arriving from a song box: the screen with that song's ▶ is in view.
  useEffect(() => {
    if (picked !== null) requestAnimationFrame(toScreen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const play = (item: CollectionItem, kind: Kind) => {
    setClip(null);
    setNow({ item, kind });
    toScreen();
  };
  const canPlay = (it: CollectionItem, kind: Kind) => (kind === "video" ? embeddable(it) && !failedRef.current.has(it.slug) : !!it.spotify);
  /** The big play button: the video, or the song from Spotify when there's no video (or when "Sound only" is on). */
  const bestKind = (it: CollectionItem): Kind | null =>
    mode === "sound" && it.spotify ? "sound" : canPlay(it, "video") ? "video" : it.spotify ? "sound" : null;
  /** Like a real jukebox: when a song ends, the next selection in the current list plays. */
  const next = (from: CollectionItem, kind: Kind) => {
    if (sectioned) return advance(`song:${from.slug}`);
    const l = listRef.current;
    const at = l.indexOf(from);
    const n = l.find((x, k) => k > at && canPlay(x, kind));
    if (n) setNow({ item: n, kind });
  };
  const fail = (it: CollectionItem) => {
    const f = new Set(failedRef.current).add(it.slug);
    failedRef.current = f;
    setFailed(f);
    if (sectioned) return advance(`song:${it.slug}`);
    // Move on to the next selection that plays (its video, or its song from Spotify).
    const l = listRef.current.includes(it) ? listRef.current : pool;
    const at = l.indexOf(it);
    const n = [...l.slice(at + 1), ...l.slice(0, at)].find((x) => canPlay(x, "video") || !!x.spotify);
    setNow(n ? { item: n, kind: canPlay(n, "video") ? "video" : "sound" } : null);
  };
  const shuffle = () => {
    const l = list.filter((x) => canPlay(x, mode));
    if (l.length) play(l[Math.floor(Math.random() * l.length)]!, mode);
  };
  const switchMode = (k: Kind) => {
    setMode(k);
    if (now && now.kind !== k && canPlay(now.item, k)) setNow({ item: now.item, kind: k });
  };
  /** Episodes: tap a polaroid - the jukebox plays the first song of that Afterparty and lists its songs. */
  const pickEpisode = (id: string) => {
    setEpisodeId(id);
    onPickEpisode?.(id);
    const vw = viewsRef.current;
    const songs = items
      .filter((i) => i.moments.some((m) => m.episodeId === id))
      .sort((a, b) => (vw[videoId(b) ?? ""] ?? -1) - (vw[videoId(a) ?? ""] ?? -1) || toSeconds(epMoment(a, id)?.time ?? "") - toSeconds(epMoment(b, id)?.time ?? ""));
    listRef.current = songs;
    const first = songs.find((x) => canPlay(x, "video")) ?? songs.find((x) => x.spotify);
    if (first) play(first, canPlay(first, "video") ? "video" : "sound");
  };

  // A shared Afterparty link cues that Afterparty's first song on the screen instead of today's video.
  const cued = useMemo(() => {
    if (!initialEpisode) return undefined;
    const songs = items.filter((i) => i.moments.some((m) => m.episodeId === initialEpisode)).sort((a, b) => toSeconds(epMoment(a, initialEpisode)?.time ?? "") - toSeconds(epMoment(b, initialEpisode)?.time ?? ""));
    return songs.find((x) => embeddable(x)) ?? songs.find((x) => x.spotify);
  }, [initialEpisode, items]);
  const idleItem = cued ?? today;
  const shownItem = now?.item ?? idleItem;
  const label = stripLabel(shownItem);
  const at = (it: CollectionItem) => (filter === "episodes" && episodeId ? epMoment(it, episodeId) : undefined) ?? firstMoment(it);
  const shownAt = at(shownItem);
  const ep = filter === "episodes" && episodeId ? episodes.find((e) => e.id === episodeId) : undefined;

  const chip = (on: boolean) => `jbx-chip${on ? " on" : ""}`;

  /** One strip on an Afterparty list: a song, a video, or a publication. */
  // Tap a name on a strip and its moments open in a box right under the row, like the Library covers (Lisa, 29 Oct 2026);
  // cmd/ctrl-click still opens the A–Z card.
  const nameLink = (slug: string, key: string, label: ReactNode) => (
    <Link
      {...cardTo(slug)}
      className="jbx-name"
      aria-expanded={openKey === key}
      onClick={(ev) => {
        if (!plainClick(ev)) return;
        ev.preventDefault();
        setOpenKey((k) => (k === key ? null : key));
      }}
    >
      {label}
    </Link>
  );
  const slugOf = (e: Entry) => (e.kind === "song" || e.kind === "pub" ? e.it.slug : clipSlugs[e.c.name]);
  const entryStrip = (e: Entry, ep: { id: string; season: number; episode: number; part?: string }) => {
    const slug = slugOf(e);
    return (
      <Fragment key={e.key}>
        {entryStripRow(e, ep)}
        {openKey === e.key && slug && (
          <li className="jbx-detail">
            <RemoteEntityBox slug={slug} onClose={() => setOpenKey(null)} />
          </li>
        )}
      </Fragment>
    );
  };
  /** Music as LP sleeves, films and TV as 35mm frames (Lisa, 4 Dec 2026): the whole cover opens the item's page, the pink
   *  ▶ on it plays it here, and the timestamp plays the moment on the show. Publications keep their strips. */
  const entryCover = (e: Entry, ep: { id: string; season: number; episode: number; part?: string }, look: "lp" | "35", n = 0) => {
    if (e.kind === "pub") return entryStrip(e, ep);
    const code = `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
    const seen = e.views > 0 ? ` · ${fmtViews(e.views)} views` : "";
    let title: string, sub: string, src: string | undefined, slug: string | null | undefined, time: string | undefined;
    let hot: boolean, onPlay: (() => void) | undefined, year: number | undefined, tag: string;
    if (e.kind === "song") {
      const it = e.it;
      const l = stripLabel(it);
      const kind = bestKind(it);
      title = l.title;
      sub = l.sub;
      src = covers[it.name];
      slug = it.slug;
      time = epMoment(it, ep.id)?.time;
      hot = !clip && now?.item.slug === it.slug;
      onPlay = kind ? () => play(it, kind) : undefined;
      year = YEARS[it.name];
      tag = musicTag(it.name);
    } else {
      const c = e.c;
      // A musician's video: the song on the sleeve ("Divine - I'm So Beautiful" -> I'm So Beautiful, by Divine).
      const song = c.cat === "Person" || c.cat === "Music" ? clipSong(c.title) : undefined;
      title = song ? song.title : c.name;
      sub = song ? song.artist : c.title;
      src = covers[`clip:${c.id}`] ?? covers[c.name];
      slug = clipSlugs[c.name];
      time = c.time ?? undefined;
      hot = clip?.id === c.id;
      onPlay = failed.has(`clip:${c.id}`) ? undefined : () => playClip(c, []);
      tag = c.cat === "TV" ? "TV" : c.cat === "Film" ? "Film" : c.cat === "Person" ? "Musician" : "Music";
    }
    const media =
      look === "lp" ? (
        <LpCover name={title} artist={sub} year={year && year >= 1900 ? year : undefined} src={src} tag={tag} tint={n} />
      ) : (
        <FilmFrame name={title} src={src} tag={tag} />
      );
    return (
      <Fragment key={e.key}>
        <li className={`jbx-cov ${look === "lp" ? "lp" : "f35"}${hot ? " hot" : ""}`}>
          <div className="jbx-cov-art">
            {slug ? (
              <Link {...cardTo(slug)} className="block">
                {media}
              </Link>
            ) : (
              media
            )}
            {onPlay && (
              <button type="button" className="jbx-cov-play" onClick={onPlay} aria-label={`Play ${title}`} title="Play it on the jukebox">
                <span aria-hidden="true">{hot ? "♫" : "▶"}</span>
              </button>
            )}
          </div>
          <small className="jbx-cov-when">
            {time ? (
              <>
                in {code} <Timestamp episodeId={ep.id} time={time} className="jbx-ts" />
              </>
            ) : (
              <>in {code}</>
            )}
            {seen}
          </small>
        </li>
      </Fragment>
    );
  };
  const entryStripRow = (e: Entry, ep: { id: string; season: number; episode: number; part?: string }) => {
    const code = `S${ep.season}E${ep.episode}${ep.part ?? ""}`;
    const seen = e.views > 0 ? ` · ${fmtViews(e.views)} views` : "";
    if (e.kind === "song") {
      const it = e.it;
      const l = stripLabel(it);
      const m = epMoment(it, ep.id);
      const hot = !clip && now?.item.slug === it.slug;
      const kind = bestKind(it);
      return (
        <li key={e.key} className={`jbx-strip${hot ? " hot" : ""}`}>
          {kind ? (
            <button type="button" className="jbx-big" onClick={() => play(it, kind)} aria-label={kind === "video" ? `Play the video of ${l.title}` : `Play ${l.title} from Spotify`} title={kind === "video" ? "Play the video" : "Play the song (no video)"}>
              <span aria-hidden="true">{hot ? "♫" : "▶"}</span>
              {kind === "sound" && <small>audio</small>}
            </button>
          ) : (
            <a className="jbx-big off" href={listenLinks(it.name).youtube} target="_blank" rel="noopener noreferrer" aria-label={`Find ${l.title} on YouTube`} title="Find it on YouTube">
              <span aria-hidden="true">↗</span>
              <small>YouTube</small>
            </a>
          )}
          <div className="jbx-tt">
            {nameLink(it.slug, e.key, l.title)}
            <i>
              {l.sub}
              {YEARS[it.name] ? ` · ${YEARS[it.name]! < 1900 ? "19th century" : YEARS[it.name]}` : ""}
            </i>
            {m && (
              <small>
                in {code} <Timestamp episodeId={ep.id} time={m.time} />
                {seen}
              </small>
            )}
          </div>
        </li>
      );
    }
    if (e.kind === "pub") {
      const it = e.it;
      const c = e.c;
      const shelf = BOOK_SHELVES.find((x) => x.key === it.shelf)?.label.replace(/s$/, "").replace("Columns & article", "Column or article").replace("Diarie", "Diary") ?? "Publication";
      const hot = !!c && clip?.id === c.id;
      return (
        <li key={e.key} className={`jbx-strip${hot ? " hot" : ""}`}>
          {c && !failed.has(`clip:${c.id}`) ? (
            <button type="button" className="jbx-big" onClick={() => playClip(c, [])} aria-label={`Play the video: ${it.name}`} title="Play the video">
              <span aria-hidden="true">{hot ? "♫" : "▶"}</span>
            </button>
          ) : (
            <Link {...cardTo(it.slug)} className="jbx-big off" aria-label={`Read about ${it.name}`} title="No video - read about it on its card">
              <span aria-hidden="true">→</span>
              <small>Read</small>
            </Link>
          )}
          <div className="jbx-tt">
            {nameLink(it.slug, e.key, it.name)}
            <i>
              {shelf}
              {e.m.context ? ` · ${e.m.context}` : ""}
            </i>
            <small>
              in {code} <Timestamp episodeId={ep.id} time={e.m.time} />
              {seen}
            </small>
          </div>
        </li>
      );
    }
    const c = e.c;
    const hot = clip?.id === c.id;
    return (
      <li key={e.key} className={`jbx-strip${hot ? " hot" : ""}`}>
        {failed.has(`clip:${c.id}`) ? (
          <a className="jbx-big off" href={`https://www.youtube.com/watch?v=${c.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${c.name} on YouTube`} title="Won't play here - watch it on YouTube">
            <span aria-hidden="true">↗</span>
            <small>YouTube</small>
          </a>
        ) : (
          <button type="button" className="jbx-big" onClick={() => playClip(c, [])} aria-label={`Play the video: ${c.name}`} title="Play the video">
            <span aria-hidden="true">{hot ? "♫" : "▶"}</span>
          </button>
        )}
        <div className="jbx-tt">
          {clipSlugs[c.name] ? nameLink(clipSlugs[c.name]!, e.key, c.name) : <span className="jbx-name">{c.name}</span>}
          <i>
            {c.cat === "Person" && restCats.get(c)?.includes("music") ? "Musician" : c.cat === "Mood" ? "Look" : c.cat} · {c.title}
          </i>
          <small>
            {c.time ? (
              <>
                in {code} <Timestamp episodeId={ep.id} time={c.time} />
              </>
            ) : (
              <>in {code}</>
            )}
            {seen}
          </small>
        </div>
      </li>
    );
  };

  return (
    <div className="jbx">
      <div className="jbx-dome">
        <div className="jbx-tubes">
          <div className="jbx-inner">
            <p className="jbx-kicker">THE NIGHT FEVER</p>
            <h1 className="jbx-title">
              JUKE<span>BOX</span>
            </h1>
            <div ref={screenRef} className={`jbx-screen${now || clip ? " playing" : ""}`}>
              {clip ? (
                <VideoScreen key={`clip:${clip.id}`} vid={clip.id} title={clip.name} onEnd={() => nextClip(clip)} onFail={() => failClip(clip)} />
              ) : now?.kind === "video" ? (
                <VideoScreen key={now.item.slug} vid={videoId(now.item)!} title={stripLabel(now.item).title} onEnd={() => next(now.item, "video")} onFail={() => fail(now.item)} />
              ) : now?.kind === "sound" ? (
                <SoundScreen item={now.item} onEnd={(it) => next(it, "sound")} />
              ) : club ? (
                (() => {
                  // The song a song box picked waits here with its ▶ (Lisa, 6 Dec 2026); otherwise the night's first song.
                  const at = picked ?? 0;
                  const cs = club.songs[at];
                  const np = picked !== null ? <>YOU PICKED · A NIGHT AT {club.club.toUpperCase()}</> : <>A NIGHT AT {club.club.toUpperCase()} SOUNDED LIKE THIS</>;
                  const playable = !!cs && (!!cs.spotify || (!!clubClips.songs[at] && !failed.has(`clip:${clubClips.songs[at]!.id}`)));
                  return playable || !cs ? (
                    <button type="button" className="jbx-idle" onClick={() => playClubSong(at)} aria-label={cs ? `Play ${cs.title} by ${cs.artist}` : `Play a night at ${club.club}`}>
                      <span className="jbx-np">{np}</span>
                      <span className="jbx-play" aria-hidden="true">▶</span>
                      <span className="jbx-st">{cs?.title}</span>
                      <span className="jbx-sa">{cs?.artist}</span>
                    </button>
                  ) : (
                    // No video and no Spotify for this one: it opens on YouTube, like its strip.
                    <a className="jbx-idle" href={cs.youtube ? `https://www.youtube.com/watch?v=${cs.youtube}` : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${cs.artist} ${cs.title}`)}`} target="_blank" rel="noopener noreferrer" aria-label={`Find ${cs.title} on YouTube`}>
                      <span className="jbx-np">{np}</span>
                      <span className="jbx-play" aria-hidden="true">↗</span>
                      <span className="jbx-st">{cs.title}</span>
                      <span className="jbx-sa">{cs.artist} · on YouTube</span>
                    </a>
                  );
                })()
              ) : (
                <button type="button" className="jbx-idle" onClick={() => play(idleItem, (mode === "sound" || !embeddable(idleItem)) && idleItem.spotify ? "sound" : "video")} aria-label={`Play ${label.title}`}>
                  <span className="jbx-np">{cued && ep ? `${stageName(ep.guest)}’s AFTERPARTY PLAYLIST` : <>TODAY&rsquo;S VIDEO · A NEW ONE EVERY DAY</>}</span>
                  <span className="jbx-play" aria-hidden="true">▶</span>
                  <span className="jbx-st">{label.title}</span>
                  <span className="jbx-sa">{label.sub}</span>
                </button>
              )}
            </div>
            <div className="jbx-nowline">
              {clip ? (
                <>
                  <p className="jbx-np">
                    NOW PLAYING · VIDEO · <b>{clip.name}</b> - {clip.title}
                  </p>
                  {clip.time && clip.ep && (
                    <p className="jbx-drop">
                      dropped in {stageName(episodeById(clip.ep).guest)}&rsquo;s episode, S{episodeById(clip.ep).season}E{episodeById(clip.ep).episode}{episodeById(clip.ep).part}{" "}
                      <Timestamp episodeId={clip.ep} time={clip.time} />
                    </p>
                  )}
                </>
              ) : now && (
                <p className="jbx-np">
                  NOW PLAYING · {now.kind === "video" ? "VIDEO" : "SOUND ONLY"} · <b>{label.title}</b> - {label.sub}
                </p>
              )}
              {!clip && shownAt && !(club && !now) && (
                <p className="jbx-drop">
                  dropped {shownItem.mentions || 1}× on Night Fever · {ep && shownAt.episodeId === ep.id ? "in" : "first by"} {shownAt.guest}, {shownAt.code}{" "}
                  <Timestamp episodeId={shownAt.episodeId} time={shownAt.time} />
                </p>
              )}
            </div>
            <div className="jbx-mode" role="group" aria-label="How the jukebox plays">
              <button type="button" className={mode === "sound" ? "on" : ""} aria-pressed={mode === "sound"} onClick={() => switchMode("sound")}>
                ♫ Sound only
              </button>
              <button type="button" className={mode === "video" ? "on" : ""} aria-pressed={mode === "video"} onClick={() => switchMode("video")}>
                ▶ With the video
              </button>
              <button type="button" onClick={shuffle}>
                ⤨ Shuffle
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="jbx-grill" aria-hidden="true" />

      <div className="jbx-panel">
        <div className="jbx-chips">
          <button type="button" className={chip(filter === "all")} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>EVERYTHING <small>{allSections.reduce((n, x) => n + x.entries.length, 0) || items.length}</small></button>
          <button type="button" className={chip(filter === "episodes")} aria-pressed={filter === "episodes"} onClick={() => setFilter("episodes")}>AFTERPARTIES <small>{musicEpisodes.length}</small></button>
          <button type="button" className={chip(filter === "club")} aria-pressed={filter === "club"} onClick={() => setFilter("club")}>CLUB NIGHTS <small>{CLUB_NIGHTS.length}</small></button>
          {/* The categories cover every Afterparty (Lisa, 28 Oct 2026); Clubs = the club videos only (29 Oct - the club playlists moved to Inside the Clubs). */}
          {EP_CATS.filter((k) => k.id !== "all").map((k) => (
            <button key={k.id} type="button" className={chip(filter === "cat" && topCat === k.id)} aria-pressed={filter === "cat" && topCat === k.id} onClick={() => { setFilter("cat"); setTopCat(k.id); }}>
              {k.label} <small>{catTotal(k.id) || "…"}</small>
            </button>
          ))}
        </div>

        {filter === "episodes" && (
          <div ref={polsRef} className="jbx-pols" role="group" aria-label="Pick an Afterparty">
            {musicEpisodes.map((e) => (
              <button key={e.id} type="button" className={`jbx-pol${episodeId === e.id ? " on" : ""}`} aria-pressed={episodeId === e.id} onClick={() => pickEpisode(e.id)} title={`Play the songs from ${e.guest}'s Afterparty`}>
                {episodePortraits[e.id] && <img src={polaroidThumb(e.id, 240)} alt="" loading="lazy" />}
                <span>S{e.season}E{e.episode}{e.part}</span>
                <b>{stageName(e.guest)}</b>
              </button>
            ))}
          </div>
        )}

        {filter === "club" && (
          <div className="jbx-clubpick" role="group" aria-label="Pick a club night">
            {CLUB_NIGHTS.map((c, i) => (
              <button key={c.slug} type="button" className={`jbx-clubtag jbx-ct${i % 3}${clubSlug === c.slug ? " on" : ""}`} aria-pressed={clubSlug === c.slug} onClick={() => pickClub(c.slug)} title={`A night at ${c.club}`}>
                <span className="jbx-ct-main">
                  <b>{c.club}</b>
                  <small>▶ {c.songs.length} songs</small>
                </span>
                <span className="jbx-ct-stub" aria-hidden="true">No. {String(i + 1).padStart(3, "0")}</span>
              </button>
            ))}
          </div>
        )}
        {club && <ClubNightPanel night={club} />}
        {club && (
          <>
            <section className="jbx-sec">
              <h3 className="jbx-rest-h">The songs <small>{club.songs.length} · in the order they came out</small></h3>
              <ol className="jbx-rack jbx-rest jbx-clubsongs">
                {club.songs.map((s, i) => {
                  const v = clubClips.songs[i];
                  const hot = (!!v && clip?.id === v.id) || (!clip && now?.item.slug === clubItems[i]?.slug);
                  const canVideo = !!v && !failed.has(`clip:${v.id}`);
                  const byKey = Object.fromEntries(club.sources.map((x) => [x.key, x]));
                  return (
                    <li key={`${s.title}-${i}`} id={`song-${songKey(s.title)}`} className={`jbx-strip jbx-lpstrip${hot ? " hot" : picked === i ? " picked" : ""}`}>
                      {canVideo || s.spotify ? (
                        // The song's sleeve is the play button (Lisa, 4 Dec 2026: music as LP covers); no sleeve: a
                        // plain company sleeve with the record showing through the hole.
                        <button type="button" className="jbx-lpbtn" onClick={() => playClubSong(i)} aria-label={`Play ${s.title}`} title={canVideo && mode === "video" ? "Play the video" : "Play the song"}>
                          {covers[`${s.artist} – '${s.title}'`] ? <img src={covers[`${s.artist} – '${s.title}'`]} alt="" loading="lazy" decoding="async" /> : <span className="jbx-lpco" aria-hidden="true" />}
                          <span className="jbx-lpplay" aria-hidden="true">{hot ? "♫" : "▶"}</span>
                        </button>
                      ) : (
                        <a className="jbx-big off" href={s.youtube ? `https://www.youtube.com/watch?v=${s.youtube}` : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${s.artist} ${s.title}`)}`} target="_blank" rel="noopener noreferrer" aria-label={`Find ${s.title} on YouTube`}>
                          <span aria-hidden="true">↗</span>
                          <small>YouTube</small>
                        </a>
                      )}
                      <div className="jbx-tt">
                        <span className="jbx-name jbx-clubtitle">{s.title}</span>
                        {picked === i && !hot && (
                          <button type="button" className="jbx-pickedtag" onClick={toScreen}>
                            You picked it · on the screen ↑
                          </button>
                        )}
                        <i>
                          {s.artist} · {s.year} · <span className={`jbx-kind k-${s.kind}`}>{CLUB_KIND[s.kind]}</span>
                        </i>
                        <small className="jbx-why">
                          {s.why ? `${s.why} · ` : ""}source{s.sources.length > 1 ? "s" : ""}{" "}
                          {s.sources.map((k) => (
                            <a key={k} href={byKey[k]?.href} target="_blank" rel="noopener noreferrer" title={byKey[k]?.label} className="jbx-srckey">
                              {k}
                            </a>
                          ))}
                          {s.guest && (
                            <>
                              {" · "}
                              <Link {...cardTo(s.guest.slug)}>Night Fever guest: {s.guest.label} →</Link>
                            </>
                          )}
                        </small>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
            {clubClips.footage.length > 0 && (
              <section className="jbx-sec">
                <h3 className="jbx-rest-h">On film <small>{clubClips.footage.length} · inside the club, and songs named after it</small></h3>
                <ol className="jbx-rack jbx-rest">
                  {clubClips.footage.map((f) => {
                    const hot = clip?.id === f.id;
                    return (
                      <li key={f.id} className={`jbx-strip${hot ? " hot" : ""}`}>
                        {failed.has(`clip:${f.id}`) ? (
                          <a className="jbx-big off" href={`https://www.youtube.com/watch?v=${f.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${f.name} on YouTube`}>
                            <span aria-hidden="true">↗</span>
                            <small>YouTube</small>
                          </a>
                        ) : (
                          <button type="button" className="jbx-big" onClick={() => playClip(f, clubQueue)} aria-label={`Play the video: ${f.name}`} title="Play the video">
                            <span aria-hidden="true">{hot ? "♫" : "▶"}</span>
                          </button>
                        )}
                        <div className="jbx-tt">
                          <span className="jbx-name jbx-clubtitle">{f.name}</span>
                          <i>{club.club} on film</i>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}
            <section className="jbx-sec jbx-srcs">
              <h3 className="jbx-rest-h">Sources <small>{club.sources.length}</small></h3>
              <ul>
                {club.sources.map((x) => (
                  <li key={x.key}>
                    <b>{x.key}</b>{" "}
                    <a href={x.href} target="_blank" rel="noopener noreferrer">{x.label} ↗</a>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {ep && (
          <div className="jbx-ep">
            {episodePortraits[ep.id] && (
              <Link to={episodePath(ep.id)} className="jbx-ep-pol" aria-label={`${ep.guest}'s Afterparty`}>
                <img src={polaroidThumb(ep.id, 240)} alt="" />
                <span>S{ep.season}E{ep.episode}{ep.part}</span>
              </Link>
            )}
            <div>
              <p className="jbx-np dark">THE AFTERPARTY PLAYLIST</p>
              <h2 className="jbx-ep-name">{stageName(ep.guest)}</h2>
              <p className="jbx-ep-note">
                Everything from the episode you can play here - music first, then the clubs, films &amp; TV, people, fashion, events and publications, the most watched on top. Take it with you:
              </p>
              <div className="jbx-ep-links jbx-ep-top">
                <Link to={episodePath(ep.id)}>
                  The Afterparty
                  <span className="jbx-count" title={`${stats[ep.id]?.references ?? 0} references and ${stats[ep.id]?.mentions ?? 0} mentions`}>{(stats[ep.id]?.references ?? 0) + (stats[ep.id]?.mentions ?? 0)}</span> →
                </Link>
                <ShareButton className="jbx-share" path={`/jukebox?afterparty=${ep.id}`} title={`${stageName(ep.guest)}'s AFTERPARTY playlist – Night Fever Jukebox`} />
              </div>
              <div className="jbx-ep-links jbx-ep-lists">
                {episodeSpotifyUrl(ep.id) && (
                  <a href={episodeSpotifyUrl(ep.id)} target="_blank" rel="noopener noreferrer">♫ Spotify playlist{SPOTIFY_SONGS[ep.id] ? <span className="jbx-count" title={`${SPOTIFY_SONGS[ep.id]} songs`}>{SPOTIFY_SONGS[ep.id]}</span> : null} ↗</a>
                )}
                {ep.youtubePlaylistUrl && (
                  <a href={ep.youtubePlaylistUrl} target="_blank" rel="noopener noreferrer">▶ YouTube playlist{YOUTUBE_VIDEOS[ep.id] ? <span className="jbx-count" title={`${YOUTUBE_VIDEOS[ep.id]} videos`}>{YOUTUBE_VIDEOS[ep.id]}</span> : null} ↗</a>
                )}
              </div>
            </div>
          </div>
        )}

        {filter === "episodes" && !episodeId ? (
          <p className="jbx-hint">Pick a polaroid: the jukebox plays that Afterparty&rsquo;s songs and shows its playlists.</p>
        ) : (
          <>
            {sectioned && (filter !== "episodes" || ep) && shownSections.length === 0 && filter !== "episodes" && <p className="jbx-hint">Loading every Afterparty&rsquo;s videos…</p>}
            {sectioned && (filter !== "episodes" || ep) &&
              shownSections.map((sec) => (
                <section key={sec.id} className="jbx-sec">
                  <h3 className="jbx-rest-h">
                    {sec.label} <small>{sec.entries.length}</small>
                  </h3>
                  {sec.id === "music" || sec.id === "films" ? (
                    <ol className={`jbx-covers ${sec.id === "music" ? "lp" : "f35"}`}>
                      {sec.entries.map((e, n) => {
                        const x = epFor(e);
                        return x ? entryCover(e, x, sec.id === "music" ? "lp" : "35", n) : null;
                      })}
                    </ol>
                  ) : (
                    <ol className="jbx-rack jbx-rest">{sec.entries.map((e) => { const x = epFor(e); return x ? entryStrip(e, x) : null; })}</ol>
                  )}
                </section>
              ))}
          </>
        )}
      </div>
      <p className="jbx-foot">
        {club ? (
          <>▶ plays the video on the jukebox screen - or the song from Spotify when there&rsquo;s no video · the pink letters open the source that puts the song in the club.</>
        ) : (
          <>▶ plays the video on the jukebox screen - or the song from Spotify when there&rsquo;s no video · the timestamp plays the moment it&rsquo;s dropped on the show.</>
        )}
        <br />
        Take it with you: the Jukebox on{" "}
        <a href={SPOTIFY_PLAYLIST_URL} target="_blank" rel="noopener noreferrer">
          Spotify ↗
        </a>{" "}
        and on{" "}
        <a href={JUKEBOX_YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
          YouTube ↗
        </a>
      </p>
    </div>
  );
}


type Controller = {
  loadUri: (uri: string) => void;
  play: () => void;
  pause?: () => void;
  addListener: (ev: string, cb: (e: { data: { isPaused: boolean; position: number; duration: number } }) => void) => void;
};

function SoundScreen({ item, onEnd }: { item: CollectionItem; onEnd: (it: CollectionItem) => void }) {
  const holder = useRef<HTMLDivElement>(null);
  const ctrl = useRef<Controller | null>(null);
  const cur = useRef(item);
  const ending = useRef(false);
  const endRef = useRef(onEnd);
  endRef.current = onEnd;
  const l = stripLabel(item);

  useEffect(() => {
    cur.current = item;
    ending.current = false;
    if (!item.spotify) return;
    pauseEpisode();
    if (ctrl.current) {
      ctrl.current.loadUri(item.spotify);
      ctrl.current.play();
      return;
    }
    let alive = true;
    void loadApi().then((api) => {
      if (!alive || !holder.current) return;
      const el = document.createElement("div");
      holder.current.replaceChildren(el);
      api.createController(el, { uri: item.spotify, width: "100%", height: 152 }, (c) => {
        ctrl.current = c as unknown as Controller;
        c.addListener("ready", () => c.play());
        c.addListener("playback_update", (e) => {
          const { position, duration, isPaused } = e.data;
          if (!ending.current && duration > 0 && position >= duration - 800 && !isPaused) {
            ending.current = true;
            setTimeout(() => endRef.current(cur.current), 900);
          }
        });
      });
    });
    return () => {
      alive = false;
    };
  }, [item]);
  useEffect(() => {
    const hush = () => ctrl.current?.pause?.();
    window.addEventListener("nf-episode-play", hush);
    return () => {
      window.removeEventListener("nf-episode-play", hush);
      ctrl.current = null;
    };
  }, []);

  return (
    <div className="jbx-sound">
      <span className="jbx-np">SOUND ONLY · FROM SPOTIFY</span>
      <span className="jbx-st">{l.title}</span>
      <span className="jbx-sa">{l.sub}</span>
      <div ref={holder} className="jbx-spotify" />
      <span className="jbx-small">Not logged in to Spotify? You&rsquo;ll hear 30-second previews - log in for full songs.</span>
    </div>
  );
}

/** The dark panel at the top of a club night (like an Afterparty's): what the playlist is, where the songs come from, and its playlists. */
function ClubNightPanel({ night }: { night: ClubNight }) {
  const ticket = JUKEBOX_PICTURES[night.slug] ?? CLUB_TICKETS[night.slug];
  return (
    <div className="jbx-ep jbx-clubhead">
      {ticket ? (
        // The real ticket instead of the typed admit-one box (Lisa, 30 Oct 2026), with its source named under it.
        <figure className="jbx-ep-photo">
          <img src={ticket.src} alt={ticket.alt} width={ticket.w ?? 800} height={ticket.h ?? 310} loading="lazy" />
          <figcaption>
            {ticket.href ? <a href={ticket.href} target="_blank" rel="noopener noreferrer">{ticket.credit} ↗</a> : ticket.credit}
          </figcaption>
        </figure>
      ) : (
        <div className="jbx-ep-ticket" aria-hidden="true">
          <b>{night.club}</b>
        </div>
      )}
      <div>
        <p className="jbx-np dark">A NIGHT AT</p>
        <h2 className="jbx-ep-name">{night.club}</h2>
        <p className="jbx-np dark">SOUNDED LIKE THIS</p>
        <p className="jbx-ep-note">{night.note}</p>
        <div className="jbx-ep-links jbx-ep-top">
          {/* "Read more" (Lisa, 14 Nov 2026) for every club night, instead of "<Club> on A–Z" */}
          <Link {...cardTo(night.slug)} aria-label={`Read more about ${night.club}`}>
            Read more →
          </Link>
          <ShareButton className="jbx-share" path={`/jukebox?club=${night.slug}`} title={`A night at ${night.club} sounded like this – Night Fever Jukebox`} />
        </div>
        <div className="jbx-ep-links jbx-ep-lists">
          {night.playlistId && (
            <a href={playlistUrl(night.playlistId)} target="_blank" rel="noopener noreferrer">
              ♫ Spotify playlist<span className="jbx-count" title={`${night.songs.length} songs`}>{night.songs.length}</span> ↗
            </a>
          )}
          {night.youtubePlaylist && (
            <a href={night.youtubePlaylist} target="_blank" rel="noopener noreferrer">
              ▶ YouTube playlist ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
