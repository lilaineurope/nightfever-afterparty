// What the AFTERPARTY guest page redesign needs written by hand, per guest (frozen baseline spec v1, 1 Dec 2026): the
// intro, the short story, the guest quotes from other episodes (each checked word for word against the transcripts),
// the host lines that fill the quote box when fewer than 6 other guests talk about them, and the Timeline rows.
// Everything else on the page is worked out from the site's own data (src/lib/afterparty-v2.server.ts).
// Server only: never import this from a page or a component.
import { AP2_CONTENT_S5 } from "@/data/afterparty-v2-content-s5";
import { AP2_CONTENT_S6 } from "@/data/afterparty-v2-content-s6";

export type Ap2QuoteIn = { who: string; episode?: string; time: string; quote: string; on: string };

export type Ap2TimeIn = {
  when: string;
  /** Sort year when `when` has none ("Now" -> 2021). */
  sort?: number;
  /** g = the guest, h = a host, o = another Night Fever guest, d = a date from an outside source. */
  who: "g" | "h" | "o" | "d";
  speaker?: string;
  episode?: string;
  time: string;
  text: string;
  quote?: string;
  /** Where a date comes from ("our Library"), shown after the line. */
  source?: string | undefined;
};

export type Ap2Content = {
  pronoun: "her" | "his" | "their";
  /** The name used in headings when it isn't the first word of the guest's name. */
  first?: string;
  /** One cohesive paragraph, sentence by sentence (the page shows as many as fit next to the polaroid). */
  intro: string[];
  /** "on <what>" under the header quote (the AFTERPARTY box quote, src/data/quotes.ts). */
  quoteOn: string;
  /** Other names the guest goes by in the references (a character they played), left out of their people. */
  me?: string[];
  /** Colour names from the on-camera Mood row to keep, when the automatic room filter isn't enough. */
  wear?: string[];
  guestQuotes: Ap2QuoteIn[];
  hostQuotes?: Ap2QuoteIn[];
  /** `source`: where a dated fact comes from (an outside source, named in plain text - SEO fix 1, Lisa 21 Dec 2026);
   *  `time` may be left out for a fact the episode doesn't talk about. */
  story: { when: string; text: string; time?: string; source?: string }[];
  /** Ticket lines under a club's name ("SHE DANCED ON THE BAR"). */
  clubLines?: Record<string, string>;
  /** Guest-only: this many club tickets + 4 show before "more" (default 6 + 4 = 10); the rest open in place. */
  clubsShown?: number;
  /** Guest-only: more than 6 guest quotes, to fill a gap in the quote stack. */
  quotesMax?: number;
  /** Works to show although no guest has dropped them yet / works to leave out of the stamps. */
  work?: string[];
  workOut?: string[];
  timeline?: Ap2TimeIn[];
};

export const AP2_CONTENT: Record<string, Ap2Content> = {
  s01e01: {
    pronoun: "her",
    intro: [
      "Dianne Brill grew up in Tampa, worked a London make-up counter dreaming of Studio 54, and landed in New York selling vintage to Trash and Vaudeville and Patricia Field.",
      "The Mudd Club and Rudolf Piper got her in, and by the mid-80s she was the downtown queen of the night.",
      "Christopher Makos photographed her, Andy Warhol put her in the pilot of Fifteen Minutes and the New York Post put her on its cover.",
      "She became Thierry Mugler's muse and wrote Boobs, Boys and High Heels.",
      "In the AFTERPARTY she tells James, Fenton and Randy that the real trick was always to be yourself and connect.",
    ],
    quoteOn: "on making real connections",
    wear: ["royal blue", "silver", "necklace gold", "red lips"],
    clubsShown: 8,
    guestQuotes: [
      {
        who: "Moby",
        episode: "s01e09",
        time: "00:51:57",
        quote:
          "I saw Dianne Brill at a nightclub from across the room and I honestly felt like it was like the Spinal Tap moment where I didn't think I was even allowed to look at her.",
        on: "seeing her across a club",
      },
      {
        who: "Nora Burns",
        episode: "s06e05",
        time: "00:02:50",
        quote: "I would never say Queen of Nightlife. I give that to Dianne Brill.",
        on: "who gets the crown",
      },
      {
        who: "Amanda Lepore",
        episode: "s05e03",
        time: "00:30:40",
        quote:
          "I used to always see Dianne Brill, and I love Dianne Brill. She was like in drag, but a woman, like kind of like half real woman and half cartoon",
        on: "seeing her in Details",
      },
      {
        who: "Richard Boch",
        episode: "s02e11",
        time: "00:48:40",
        quote: "A Dianne Brill type, yes. She was a Dianne Brill type.",
        on: "Tina L'Hotsky, queen of the Mudd Club",
      },
      {
        who: "Michelangelo Signorile",
        episode: "s02e08",
        time: "00:18:09",
        quote: "And maybe Dianne Brill will eventually say hello.",
        on: "breaking into the scene",
      },
      {
        who: "Christina Visca",
        episode: "s06e02",
        time: "00:42:11",
        quote: "Absolutely. I saw Dianne at an art opening probably a couple months ago.",
        on: "running into her today",
      },
      {
        who: "Michael Musto",
        time: "00:53:01",
        quote:
          "But one thing I loved about the 80s and the celebrity on scene, Rudolf, who was Danceteria, Majordomo, and Dianne Brill were the couple. They were like the ruling couple. And they were straight out of a comic book.",
        on: "the ruling couple of the 80s",
        episode: "s01e02",
      },
      {
        who: "Cat Marnell",
        time: "00:10:40",
        quote:
          "The thing where you have Dianne Brill every time she walks in the room, the gimmick is that you go Dianne Brill.",
        on: "walking into a room",
        episode: "s03e09",
      },
      {
        who: "James St. James",
        time: "00:05:37",
        quote:
          "Hello with Dianne Brill and I made the connection that she was a downtown superstar. She was an it girl and Andy Warhol was still having it girls.",
        on: "a downtown it girl",
        episode: "s06e01",
      },
    ],
    story: [
      { when: "1958", text: "Born in Tampa; her mother Noni grew up in Havana", time: "00:21:04" },
      {
        when: "London",
        text: "Works an Estée Lauder counter, dreaming of Studio 54 and Halston",
        time: "00:09:50",
      },
      {
        when: "New York",
        text: "Sells vintage to Trash and Vaudeville and Patricia Field",
        time: "00:12:57",
      },
      {
        when: "Early 80s",
        text: "The Mudd Club is her way in, and she meets Rudolf Piper",
        time: "00:15:23",
      },
      {
        when: "1984",
        text: "Christopher Makos photographs her; her Danceteria birthday wows Fenton",
        time: "00:04:52",
      },
      {
        when: "1985",
        text: "In the pilot of Andy Warhol's Fifteen Minutes and the Cars video",
        time: "00:37:07",
      },
      {
        when: "Palladium",
        text: "The New Millionaires Club show: New York Post cover and Letterman the same night",
        time: "00:39:18",
      },
      {
        when: "Paris",
        text: "Thierry Mugler's muse, nine years after Rudolf seated her next to him",
        time: "00:27:56",
      },
      { when: "1992", text: "Writes Boobs, Boys and High Heels", time: "00:01:00" },
      { when: "Now", text: "Hosts her YouTube show The Brill of It All", time: "00:01:17" },
    ],
  },
  s01e02: {
    pronoun: "his",
    intro: [
      'Michael Musto grew up in Bensonhurst, wrote theatre reviews for the Columbia Spectator and started out at the SoHo Weekly News as "the Brooklyn Kid".',
      "His first big assignment was Steve Rubell at Studio 54, and Sylvia Miles taught him how the social game was played.",
      "From 1984 his Village Voice column La Dolce Musto chronicled Area, the Tunnel, Limelight and the Club Kids.",
      "When AIDS hit he joined ACT UP and his column turned political, and in 2007 he wrote Out's cover story The Glass Closet.",
      "James calls him his gay mother, the mentor who took him in when he arrived in New York.",
    ],
    quoteOn: "on his drink waiting at the Limelight library",
    wear: ["lavender white", "tortoiseshell"],
    guestQuotes: [
      {
        who: "Michelangelo Signorile",
        episode: "s02e08",
        time: "00:41:03",
        quote:
          "I started to kind of see that some people, you know, like Musto clearly was seeing what was going on, others were sort of going in a different direction.",
        on: "the AIDS years",
      },
      {
        who: "Larry Tee",
        episode: "s03e08",
        time: "00:18:35",
        quote:
          "Nelson was Michael Musto's running partner. And Michael Musto also gave Nelson access that he wouldn't normally have had to, you know, Keith Haring's private parties, Andy Warhol's book signing, Stephen Sprouse's backstage.",
        on: "opening doors for Nelson Sullivan",
      },
      {
        who: "Johnny Dynell",
        episode: "s06e03",
        time: "00:46:45",
        quote:
          "Musto was like so intrigued by them. And I'm just like, I don't know, I don't see it, Michael.",
        on: "the Club Kids",
      },
      {
        who: "Walt Paper",
        episode: "s01e06",
        time: "00:00:01",
        quote:
          "I know in interviews, Michael Musto has mentioned this, that our sort of wave was a little scarier.",
        on: "the second wave of Club Kids",
      },
      {
        who: "Nell Campbell",
        episode: "s05e01",
        time: "00:35:54",
        quote:
          "I remember one night, Michael Musto being in there and I think we sent him a bottle of Cristal, but he doesn't drink.",
        on: "a night at Nell's",
      },
      {
        who: "Nora Burns",
        episode: "s06e05",
        time: "00:46:14",
        quote: "Michael Musto was on it like five times.",
        on: "her public access show",
      },
      {
        who: "Christina Visca",
        episode: "s06e02",
        time: "00:14:40",
        quote: "You could always find Saban there and Musto.",
        on: "the VIP room at the 80s Limelight",
      },
      {
        who: "Really Denise",
        time: "00:47:16",
        quote:
          "I remember there's a picture of like Michael Musto and myself. I'm like wearing a bustier with flash bulbs on it.",
        on: "a picture together",
        episode: "s05e07b",
      },
      {
        who: "James St. James",
        time: "00:18:45",
        quote:
          "Musto was very much a champion of you guys and he put it in my head that you guys were people to watch.",
        on: "championing the Club Kids",
        episode: "s06e01",
      },
    ],
    story: [
      { when: "1955", text: "Born in Brooklyn; grows up in Bensonhurst", time: "00:05:46" },
      { when: "Columbia", text: "Theatre critic at the Columbia Spectator", time: "00:05:46" },
      {
        when: "Late 70s",
        text: 'First assignments at the SoHo Weekly News as "the Brooklyn Kid"',
        time: "00:06:08",
      },
      {
        when: "Studio 54",
        text: "First big assignment: Steve Rubell, who always pulls him in at the door after that",
        time: "00:06:46",
      },
      {
        when: "1980",
        text: "His band The Must debuts at Hurrah the night John Lennon is shot",
        time: "00:09:46",
      },
      { when: "1982", text: "Starts at Details with Annie Flanders", time: "00:14:01" },
      { when: "1984", text: "La Dolce Musto starts in the Village Voice", time: "00:20:39" },
      { when: "1987", text: "Joins ACT UP; AIDS turns his column political", time: "00:21:04" },
      {
        when: "1987",
        text: "After Warhol dies he writes The Death of Downtown, predicting a comeback",
        time: "00:30:06",
      },
      { when: "2007", text: "Out's cover story The Glass Closet", time: "00:26:10" },
    ],
  },
  s01e03: {
    pronoun: "her",
    first: "Lisa",
    intro: [
      "Lisa Edelstein met James in the elevator of their NYU dorm, and within months they were working the room at Area as a team.",
      "She bartended at Palladium while studying, and Patrick McMullan's camera made her Lisa E.",
      "Maureen Dowd's New York Times Magazine story made her the it girl of the moment, a label she decided would not end in tragedy.",
      "As AIDS took her friends she trained at GMHC and wrote the musical Positive Me for La MaMa.",
      "After an MTV show she moved to Los Angeles at 24 and built the acting career that led to House.",
    ],
    quoteOn: "on fame without work",
    wear: ["black top", "Peter Pan collar white", "brown lip"],
    guestQuotes: [
      {
        who: "Michael Musto",
        episode: "s01e02",
        time: "00:49:13",
        quote:
          "there were Celebutantes like James and Lisa, who were famous for being fabulous at parties, and then they ended up doing amazing things as well.",
        on: "the celebutantes before the Club Kids",
      },
      {
        who: "Michael Schmidt",
        episode: "s02e06",
        time: "00:01:34",
        quote:
          "Yes. And only because Lisa will never let me forget it. And it was a night at the Gaiety.",
        on: "meeting Lisa and James",
      },
      {
        who: "James St. James",
        time: "00:14:56",
        quote: "I met Lisa the first day of school.",
        on: "meeting her at school",
        episode: "s06e01",
      },
      {
        who: "Lincoln Palsgrove IV",
        time: "01:03:38",
        quote:
          "Lisa E and me going like, oh my God, I have to meet James St. James when I would be reading my details magazine because you were just ubiquitous and you remained so through many iterations, which I just think is so fascinating as a testament to your personality.",
        on: "reading about James with Lisa E",
        episode: "s06e06",
      },
      {
        who: "James St. James",
        time: "00:15:11",
        quote:
          "saw her walk in and it was just like slow motion, like the hair, the wind was in her hair and she gave the smile and she just dazzled me and I just looked at her and was like, who is this girl?",
        on: "the first time he saw her",
        episode: "s06e01",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:09:59",
        quote:
          "I would just go around saying where's Lisa and you'd go around saying where's James and that way everyone would know our names.",
        on: "working the room at Area",
      },
      {
        who: "James St. James",
        time: "00:50:31",
        quote:
          "there was a glamour about you and a watchability about you and you had an it factor",
        on: "the it girl years",
      },
      {
        who: "James St. James",
        time: "01:01:23",
        quote:
          "the thing that saved you was you always had a clear vision of what you wanted and you were always ambitious enough that you were not going to let anything stop you.",
        on: "getting out",
      },
      {
        who: "Randy Barbato",
        time: "01:04:22",
        quote:
          "I think it's also just discipline to sort of build the kind of career you've had. Like that is hard work.",
        on: "her career",
      },
    ],
    story: [
      { when: "Age 14", text: "Goes to the discotheque Magique with her sister", time: "00:18:24" },
      { when: "NYU", text: "Meets James in the Rubin Hall dorm on Fifth Avenue", time: "00:05:39" },
      {
        when: "Kamikaze",
        text: "Their first club together; Bruce Willis tends bar",
        time: "00:13:22",
      },
      {
        when: "Area",
        text: "James goes clockwise, Lisa counterclockwise, and everyone learns their names",
        time: "00:10:24",
      },
      {
        when: "Palladium",
        text: "Steve Rubell hires her to bartend while she studies",
        time: "00:22:13",
      },
      {
        when: "Lisa E.",
        text: "Patrick McMullan photographs her and she gives him the name",
        time: "00:30:30",
      },
      {
        when: "1987",
        text: "Andy Warhol's memorial at St. Patrick's, and the party after",
        time: "00:40:18",
      },
      {
        when: "It girl",
        text: "Maureen Dowd's New York Times Magazine story changes her life",
        time: "00:41:31",
      },
      {
        when: "AIDS",
        text: "Trains at GMHC and writes the musical Positive Me for La MaMa",
        time: "00:55:26",
      },
      {
        when: "MTV",
        text: "Lisa's World gives downtown performance artists a national stage; then Los Angeles at 24",
        time: "01:02:18",
      },
    ],
  },
  s01e04: {
    pronoun: "his",
    intro: [
      "Peter Gatien grew up in the mill town of Cornwall, Ontario, where he bought a hotel for its liquor licence and booked a young Rush as his first act.",
      "He ran clubs in Florida and Atlanta before opening the Limelight in a deconsecrated church on Sixth Avenue.",
      "The Tunnel, Palladium and Club USA followed, and the Tunnel's Sunday hip-hop night ran for years.",
      "His idea was always a cross-section of people: art dealers, Wall Street, downtown and the Club Kids, entertaining each other.",
      "After the Giuliani years and a federal trial that ended in acquittal he was deported to Canada, and in 2020 he published his memoir Club King.",
    ],
    quoteOn: "on mixing a crowd",
    guestQuotes: [
      {
        who: "Moby",
        time: "00:07:02",
        quote: "He took me to Peter Gatien's office. And I was terrified.",
        on: "meeting him as a new Limelight DJ",
        episode: "s01e09",
      },
      {
        who: "Eric Goode",
        time: "00:36:59",
        quote:
          "I did go through a period where I helped my nemesis, Peter Gatien, design a whole bunch of clubs.",
        on: "designing his clubs",
        episode: "s03e06",
      },
      {
        who: "Richie Rich",
        time: "00:38:03",
        quote:
          "Peter Gatien loved me 'cause he was always like well first of all he would tell me like you're somebody going somewhere, which was so nice of him",
        on: "what Peter told him",
        episode: "s04e08",
      },
      {
        who: "Rudolf Piper",
        time: "00:44:34",
        quote: "Peter, on the other hand, never went to any other club.",
        on: "staying in his own clubs",
        episode: "s01e07",
      },
      {
        who: "Christina Visca",
        time: "00:16:24",
        quote:
          "He was just a little teddy bear. He was just he was giggling and laughing and he was such a wonderful warm personality that I don't remember when he was running clubs it felt it felt like I got to know a different side of Peter.",
        on: "the warm side of Peter",
        episode: "s06e02",
      },
      {
        who: "Christina Visca",
        time: "00:45:37",
        quote: "You want characters in a way in your nightclub and Peter was genius for that.",
        on: "casting characters",
        episode: "s06e02",
      },
      {
        who: "Susanne Bartsch",
        episode: "s02e03",
        time: "00:37:52",
        quote: "I still talk to Peter. He was a really good friend to me.",
        on: "still friends",
      },
      {
        who: "Eric Goode",
        episode: "s03e06",
        time: "00:37:24",
        quote: "And I liked Peter, even though I always felt that we had set it better.",
        on: "the rival club owner",
      },
      {
        who: "Christina Visca",
        episode: "s06e02",
        time: "00:17:56",
        quote: "I remember Peter and his wife sent lovely flowers.",
        on: "the year her dad died",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:52:38",
        quote:
          "one of your lasting legacies is the hip hop nights and the things that you did at Palladium",
        on: "his legacy",
      },
      {
        who: "James St. James",
        time: "00:53:09",
        quote:
          "you had Jay-Z was the promoter there. You had Lil Kim 50 Cent, you had all the Wu-Tang clan, everybody performed at Tunnel.",
        on: "the Tunnel on Sundays",
      },
    ],
    story: [
      {
        when: "1952",
        text: "Born in Cornwall, Ontario, a small mill town",
        time: "00:07:01",
      },
      {
        when: "Cornwall",
        text: "Buys a hotel for its liquor licence; his first booking is a young Rush",
        time: "00:08:44",
      },
      {
        when: "Florida",
        text: "Buys Rum Bottoms from a New York Times ad and books the Village People the week Macho Man breaks",
        time: "00:10:48",
      },
      {
        when: "Atlanta",
        text: "His Limelight has sharks under a glass dance floor, and Andy Warhol hosts the opening",
        time: "00:22:21",
      },
      {
        when: "New York",
        text: "Opens the Limelight in a deconsecrated church on Sixth Avenue and 20th Street",
        time: "00:22:00",
      },
      {
        when: "Limelight",
        text: "Whitney Houston sings at the Jacksons’ tour party",
        time: "00:27:06",
      },
      {
        when: "The Tunnel",
        text: "Makes the abandoned Tunnel three or four times bigger; its Sunday hip-hop night runs for years",
        time: "00:31:22",
      },
      {
        when: "Club USA",
        text: "Opens in a Times Square theatre, with rooms by Thierry Mugler and Jean Paul Gaultier",
        time: "00:36:26",
      },
      {
        when: "Late 1990s",
        text: "Acquitted at his federal trial, then deported to Canada",
        time: "00:42:45",
      },
      {
        when: "2020",
        text: "His memoir Club King comes out the week the pandemic stops his tour",
        time: "00:03:46",
      },
    ],
  },
  s01e05: {
    pronoun: "his",
    me: ["Clara the Carefree Chicken"],
    intro: [
      "Ernie Glam grew up in Sacramento, studied French and Spanish literature at the University of Pennsylvania and arrived in New York alone in 1982-83.",
      "He went to the clubs by himself, made his first friends among the voguing queens at Palladium and became an original Tunnel kid in 1987.",
      "From 1990 he lived and worked with Michael Alig, and every Wednesday at Disco 2000 he was Clara the Carefree Chicken.",
      "He has written the club years down in 69 Hangovers, Dressing the Monster and The Darkest Tunnel.",
      "In the AFTERPARTY he talks about the playful early Club Kids, the darker 90s and staying a friend through all of it.",
    ],
    quoteOn: "on finding his voice",
    guestQuotes: [
      {
        who: "Walt Paper",
        time: "00:34:55",
        quote:
          "I think a lot of that rippled down from people like Ernie Glam and Michael Alig, where they embraced the branding aspect of the group.",
        on: "the Club Kids as a brand",
        episode: "s01e06",
      },
      {
        who: "Christopher Comp",
        time: "00:32:54",
        quote:
          "And as much as, you know, Ernie, you know, tried to love him and support him through that, you know, you just can't stop someone when they're, when they're bent on destruction.",
        on: "standing by Michael",
        episode: "s05e07a",
      },
      {
        who: "Christopher Comp",
        time: "00:33:52",
        quote:
          "as someone who knew him as intimately as almost anyone could know him except for maybe Kiyoki, you and Ernie. He was never the same",
        on: "who knew Michael best",
        episode: "s05e07a",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:12:01",
        quote:
          "that was the first time that I ever really thought, oh, I you know, Ernie is someone that's that's rising up in the scene.",
        on: "first noticing Ernie",
      },
      {
        who: "James St. James",
        time: "00:52:54",
        quote: "I can talk to you for hours. I think you bring so much wisdom to it.",
        on: "Ernie’s view of the scene",
      },
      {
        who: "Fenton Bailey",
        time: "00:56:14",
        quote:
          "we have to do another Night Fever with Ernie, because there's so much more to explore and your perspective is so sober and insightful",
        on: "wanting a part two",
      },
      {
        who: "James St. James",
        time: "00:56:54",
        quote: "Yes, I love you, Ernie.",
        on: "saying goodbye",
      },
    ],
    story: [
      {
        when: "Sacramento",
        text: "Born and raised in Sacramento",
        time: "00:02:04",
      },
      {
        when: "1980",
        text: "Four years at the University of Pennsylvania, sneaking out to Philadelphia clubs to work on the Ernie Glam look",
        time: "00:02:07",
      },
      {
        when: "1982",
        text: "Arrives in New York alone and goes to the clubs by himself",
        time: "00:00:43",
      },
      {
        when: "Palladium",
        text: "His first club friends are the voguing queens",
        time: "00:07:39",
      },
      {
        when: "1987",
        text: "An original Tunnel kid, walking over after his FIT class in an LED smiley-face hat",
        time: "00:05:51",
      },
      {
        when: "1989",
        text: "In Berlin with Michael Alig the week the Wall falls",
        time: "00:10:36",
      },
      {
        when: "1990",
        text: "Moves into the 30th Street apartment with Michael and Keoki",
        time: "00:12:28",
      },
      {
        when: "Disco 2000",
        text: "Every Wednesday at the Limelight he is Clara the Carefree Chicken",
        time: "00:28:26",
      },
      {
        when: "Books",
        text: "69 Hangovers, Dressing the Monster and The Darkest Tunnel",
        time: "00:01:22",
      },
      {
        when: "Now",
        text: "Peeew!, his YouTube talk show",
        time: "00:01:52",
      },
    ],
  },
  s01e06: {
    pronoun: "his",
    intro: [
      "Waltpaper, Walt Cassidy, was born in California, moved with his family from Japan and Hawaii to a Missouri ranch and spent his punk teens in Norfolk, Virginia.",
      "He studied African studies and painting at Kent State before arriving in New York in July 1991, where his first sight was Wigstock in Union Square.",
      "Linda Simpson gave him his first job at The Building, and at the Limelight he go-go danced in the cage and became one of the second wave of Club Kids.",
      "In 1992 he and Kevin Aviance were crowned king and queen of the Style Summit.",
      "Today he is an artist and jewelry designer, and his book New York Club Kids tells the story of his wave.",
    ],
    first: "Walt",
    quoteOn: "on punk and the Club Kids",
    guestQuotes: [
      {
        who: "Moby",
        time: "00:05:33",
        quote:
          "Walt Paper was there and Jenny Talia and I walked in and I was like wow everybody here is so much cooler than me",
        on: "a Club Kid dinner in 91 or 92",
        episode: "s01e09",
      },
      {
        who: "Jenny Talia",
        time: "00:09:40",
        quote:
          "I think about Walt, the unbelievable looks that he created. And again, he's such a brilliant artist and how he could paint his face.",
        on: "his looks",
        episode: "s02e07",
      },
      {
        who: "Richie Rich",
        time: "00:24:27",
        quote:
          "Walt Paper, I love him because now like he's an amazing jewelry designer, but also he evolved into that.",
        on: "Walt today",
        episode: "s04e08",
      },
      {
        who: "Kenneth Hash",
        time: "00:04:26",
        quote:
          "Jenny and Astro and Walt, they were more out of this world. They were more futuristic. They were more creatures.",
        on: "the second wave",
        episode: "s06e10",
      },
      {
        who: "Desi Santiago",
        time: "00:47:02",
        quote: "little Kenny and Walt would do their shouting to what we called singing.",
        on: "their band Boob",
        episode: "s06e09",
      },
      {
        who: "Mickey Boardman",
        time: "01:01:39",
        quote:
          "James and Michael and Walt and Desi. I mean, those, you know, those are icons of, you know, of nightlife",
        on: "nightlife icons",
        episode: "s04e02",
      },
      {
        who: "Christopher Comp",
        time: "00:31:52",
        quote:
          "Look at Desi Monster, you know amazing amazing things, you know, look at Walt Cassidy incredible artist, you know, look at look at Jenny Talia, you know in her contributions to Society, you know, those are amazing amazing things",
        on: "what the Club Kids became",
        episode: "s05e07a",
      },
      {
        who: "Kenneth Hash",
        time: "00:25:24",
        quote:
          "My favorite club aesthetically was when me and Walt hosted in the bathroom at Tunnel.",
        on: "hosting the Tunnel bathroom",
        episode: "s06e10",
      },
      {
        who: "Jenny Talia",
        episode: "s02e07",
        time: "00:09:19",
        quote:
          "And then when I met Carlin and I met Desi and Walt, and they kind of took us under their wing, were like our mothers, our fathers, our brothers, our sisters, and helped us.",
        on: "taking her under their wing",
      },
    ],
    story: [
      {
        when: "California",
        text: "Born in California; the family moves on from Japan and Hawaii to a Missouri ranch",
        time: "00:04:33",
      },
      {
        when: "Age 7",
        text: "Sees KISS on the Dynasty tour",
        time: "00:05:31",
      },
      {
        when: "Norfolk",
        text: "Punk teens in Norfolk, Virginia",
        time: "00:10:37",
      },
      {
        when: "Kent State",
        text: "Studies African studies and painting, and is a political activist",
        time: "00:13:50",
      },
      {
        when: "1991",
        text: "Arrives in New York in July; his first sight is Wigstock in Union Square",
        time: "00:15:25",
      },
      {
        when: "The Building",
        text: "Linda Simpson gives him his first job, at Keoki’s Groove Thing",
        time: "00:18:32",
      },
      {
        when: "Limelight",
        text: "Go-go dances in the cage and meets the voguers; joins the House of Lamour",
        time: "00:28:41",
      },
      {
        when: "Palladium",
        text: "The only Club Kid on Jojo Americo’s Fabulous 500 birthday list",
        time: "00:43:22",
      },
      {
        when: "1992",
        text: "Crowned king of the Style Summit, with Kevin Aviance as queen",
        time: "00:44:14",
      },
      {
        when: "Now",
        text: "His book New York Club Kids",
        time: "00:01:53",
      },
    ],
  },
  s01e07: {
    pronoun: "his",
    intro: [
      "Rudolf Piper (also written Pieper) opened his first club, Park, in a World War II bunker in Berlin, six floors underground and open 24 hours.",
      "In New York he opened Danceteria, first as an illegal after-hours club on 37th Street and then on 21st Street, where Madonna, Sade and Keith Haring passed through.",
      "He went on to run the Tunnel, where the Club Kids started in the basement, then Palladium, Mars and Quick.",
      "He and Dianne Brill were downtown's ruling couple, and he founded what became the New York Nightlife Association.",
      "Today he lives in São Paulo, designing clubs and bringing New York club brands to Brazil.",
    ],
    quoteOn: "on what makes people cool",
    guestQuotes: [
      {
        who: "Dianne Brill",
        time: "00:27:22",
        quote: "I would say Rudolf, boy, he was pivotal in everything.",
        on: "her career",
        episode: "s01e01",
      },
      {
        who: "Nell Campbell",
        time: "00:42:12",
        quote:
          "Rudolf was very good. You know, there are some people that money runs toward and he's one of them.",
        on: "Rudolf in business",
        episode: "s05e01",
      },
      {
        who: "Eric Goode",
        time: "00:37:59",
        quote:
          "I always wanted to know what Rudolf was doing, what Jim Fouratt was doing, what Steve Rubell was doing.",
        on: "watching the other clubs",
        episode: "s03e06",
      },
      {
        who: "Lincoln Palsgrove IV",
        time: "00:46:12",
        quote:
          "Rudolf said one time, you know, you can always judge a person by their shoes, especially the guys.",
        on: "his advice",
        episode: "s06e06",
      },
      {
        who: "Dianne Brill",
        time: "00:15:56",
        quote:
          "Oh my God, poor Rudolf. Poor Rudolf, he worked so hard to open up that club and it was one of the few clubs that had his own money in it.",
        on: "his own money in the club",
        episode: "s01e01",
      },
      {
        who: "Moby",
        time: "00:28:28",
        quote: "that was Rudolf's place basically the club on Hubert Street",
        on: "Rudolf's place",
        episode: "s01e09",
      },
      {
        who: "Trey Speegle",
        time: "00:22:56",
        quote:
          "So I talked to Rudolf about that, and he gave me once a month, which is much easier to do than every week.",
        on: "a monthly night",
        episode: "s04e07",
      },
      {
        who: "Really Denise",
        time: "00:42:11",
        quote:
          "He literally grabbed me by the hand like traipsed me right into Rudolf's office and he said, Rudolf, she's much too fabulous to be working upstairs.",
        on: "being sent to Rudolf's office",
        episode: "s05e07b",
      },
      {
        who: "Larry Tee",
        episode: "s03e08",
        time: "00:17:41",
        quote: "And Michael had a party at the Tunnel and the connection with Rudolf.",
        on: "getting a night at the Tunnel",
      },
    ],
    story: [
      {
        when: "1970",
        text: "Opens Park in a Berlin bunker, six floors underground and open 24 hours",
        time: "00:13:14",
      },
      {
        when: "SoHo",
        text: "Pravda, a one-night Bauhaus-style club sponsored by Fiorucci, makes his name",
        time: "00:17:30",
      },
      {
        when: "1980",
        text: "Danceteria opens as an illegal after-hours club on 37th Street, until it is busted",
        time: "00:17:16",
      },
      {
        when: "Danceteria",
        text: "Keith Haring is a busboy who paints a whole floor black and white",
        time: "00:20:17",
      },
      {
        when: "Danceteria",
        text: "Madonna plays and Seymour Stein signs her",
        time: "00:22:38",
      },
      {
        when: "The Tunnel",
        text: "Opens just as Nell’s takes the cool crowd; the Club Kids start in the basement",
        time: "00:10:22",
      },
      {
        when: "Palladium",
        text: "His favourite club of all time; the Liberace party with white grand pianos",
        time: "01:04:57",
      },
      {
        when: "1991",
        text: "Runs Tatou in Beverly Hills until 1994, then Aspen",
        time: "00:05:46",
      },
      {
        when: "Miami Beach",
        text: "Billboard Live opens the day before September 11",
        time: "00:51:06",
      },
      {
        when: "Now",
        text: "São Paulo, designing clubs and bringing New York brands to Brazil",
        time: "00:02:16",
      },
    ],
  },
  s01e08: {
    pronoun: "his",
    wear: ["polo black"],
    first: "Luis",
    intro: [
      "Luis Camacho was born on the Lower East Side and met his best friend José at LaGuardia High School, where after-school poses on the Lincoln Center steps turned into dance.",
      "He walked his first ball to get into the House of Xtravaganza, and the Sound Factory became the Xtravaganzas' home.",
      "When Madonna saw them, Luis and José became the voguers in the Vogue video and dancers on the Blond Ambition tour filmed for Truth or Dare.",
      "Years later the documentary Strike a Pose followed the dancers after the tour.",
      "His last ball in New York was his own induction into the Ballroom Hall of Fame.",
    ],
    quoteOn: "on what Vogue started",
    guestQuotes: [
      {
        who: "Michelle Visage",
        time: "00:33:16",
        quote: "she saw José and Luis and they became her dancers for the Blond Ambition Tour",
        on: "how Madonna found them",
        episode: "s02e01",
      },
      {
        who: "Johnny Dynell",
        time: "00:41:40",
        quote:
          "José and Luis were there, and José was in the booth with me. And he's like, Daddy, do you believe this?",
        on: "the Pose closing party",
        episode: "s06e03",
      },
    ],
    hostQuotes: [
      {
        who: "Fenton Bailey",
        time: "00:02:22",
        quote: "it is hard to imagine a more iconic moment in pop culture than that Vogue video",
        on: "the Vogue video",
      },
      {
        who: "Fenton Bailey",
        time: "00:36:37",
        quote:
          "Yes, it's clubs and it's fabulousness and it's vogue and it's posing, but actually, underneath it all is a really centered, profound wisdom.",
        on: "what is underneath",
      },
      {
        who: "Fenton Bailey",
        time: "00:50:19",
        quote:
          "But you were just adorable. I think Randy and I were both overwhelmed with excitement because we just adored you.",
        on: "meeting Luis and José",
      },
      {
        who: "James St. James",
        time: "00:52:03",
        quote:
          "I really look back on that whole period as really sort of a magical time in in clubs and just in pop culture.",
        on: "the uptown and downtown years",
      },
    ],
    story: [
      {
        when: "Manhattan",
        text: "Born on the Lower East Side; meets José at LaGuardia High School",
        time: "00:03:54",
      },
      {
        when: "After school",
        text: "Red light, green light, vogue on the Lincoln Center steps",
        time: "00:05:30",
      },
      {
        when: "The balls",
        text: "Briefly in the House of LaMay, then walks his way into the Xtravaganzas",
        time: "00:07:39",
      },
      {
        when: "Sound Factory",
        text: "The Xtravaganzas’ home; then on to the Choice at noon",
        time: "00:09:39",
      },
      {
        when: "Tracks",
        text: "Meets Madonna, not knowing her hits",
        time: "00:30:15",
      },
      {
        when: "1990",
        text: "Vogue, the video, with José",
        time: "00:00:43",
      },
      {
        when: "1990",
        text: "The Blond Ambition tour, filmed for Truth or Dare",
        time: "00:46:39",
      },
      {
        when: "MTV",
        text: "Voguing at the Video Music Awards; the Rock the Vote ad with Madonna",
        time: "00:35:01",
      },
      {
        when: "2016",
        text: "Strike a Pose follows the dancers after the tour",
        time: "00:32:34",
      },
      {
        when: "Hall of Fame",
        text: "Inducted into the Ballroom Hall of Fame, his last ball",
        time: "00:44:39",
      },
    ],
  },
  s01e09: {
    pronoun: "his",
    intro: [
      "Moby had his epiphany at Danceteria in 1983, walking upstairs from a punk show into the hip-hop room and the gay dance floor.",
      "He lived in an abandoned factory in Connecticut with no running water and took the train into New York to DJ.",
      "Rudolf Piper's Mars gave him his first big gig, and he played the Limelight for $100 a night.",
      "Go took him out of the clubs and onto Top of the Pops, and later came Play, two memoirs and the film Moby Doc.",
      "In the AFTERPARTY he looks back on the club kids, the record-store scrum and why the past can feel more real than the present.",
    ],
    quoteOn: "on the past and the present",
    wear: ["T-shirt black", "glasses black"],
    guestQuotes: [
      {
        who: "Lincoln Palsgrove IV",
        time: "00:56:49",
        quote:
          "that's the rise of Moby and everything like that. When you're going out strictly for the DJs as opposed to the Dianne Brill's and Michael Musto's and Anita Sarko's.",
        on: "DJs becoming the stars",
        episode: "s06e06",
      },
      {
        who: "Desi Santiago",
        episode: "s06e09",
        time: "00:42:28",
        quote: "But you had to like Moby performed and like, I think Perry Farrell.",
        on: "Woodstock 99",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:21",
        quote: "You were the vegan Christian, straight edge, bald DJ is how people described you.",
        on: "how people saw him",
      },
      {
        who: "James St. James",
        time: "00:03:19",
        quote:
          "I remember very specifically when the basement at Mars really started taking off and people were, you know, talking about Moby, Moby, Moby all the time.",
        on: "the basement at Mars",
      },
      {
        who: "James St. James",
        time: "00:05:51",
        quote: "I remember you walking in and everybody being a little bit in awe of you.",
        on: "the club kids",
      },
      {
        who: "James St. James",
        time: "00:39:21",
        quote: "Porcelain is such a fantastic book. I think everybody needs to read it.",
        on: "his memoir",
      },
      {
        who: "James St. James",
        time: "00:53:17",
        quote: "To me, Porcelain, this song, is as close to time travel as I am ever going to get",
        on: "the song Porcelain",
      },
    ],
    story: [
      {
        when: "1983",
        text: "At Danceteria after Mission of Burma and Bad Brains he walks upstairs into the hip-hop room and the gay dance room",
        time: "00:49:46",
      },
      {
        when: "Connecticut",
        text: "Lives in a huge abandoned factory with no running water",
        time: "00:09:02",
      },
      {
        when: "Mars",
        text: "Drops off a demo tape and gets his first big gig; Willi Ninja turns up on his dance floor",
        time: "00:17:29",
      },
      {
        when: "1989",
        text: "Voguing houses compete on the first floor at Mars",
        time: "00:22:53",
      },
      {
        when: "Limelight",
        text: "DJs for $100 a night and meets Peter Gatien",
        time: "00:07:04",
      },
      {
        when: "Fridays",
        text: "The record-store scrum at Vinyl Mania; meets Frankie Knuckles at Dance Tracks",
        time: "00:23:19",
      },
      {
        when: "1991",
        text: "Go breaks out with its Twin Peaks remix; Top of the Pops between Michael Jackson and Phil Collins",
        time: "00:28:44",
      },
      {
        when: "NASA",
        text: "The rave nights in the old Area space",
        time: "00:36:36",
      },
      {
        when: "2016",
        text: "Porcelain, his first memoir, written in a Los Angeles pool house",
        time: "00:46:37",
      },
      {
        when: "2021",
        text: "Moby Doc, the film of his life",
        time: "01:00:01",
      },
    ],
  },
  s01e10: {
    pronoun: "his",
    intro: [
      "Joey Arias grew up in Los Angeles, was signed to Capitol Records with his teenage band and was one of the original Groundlings.",
      "In 1976 he drove across the country to New York, met Klaus Nomi in his first week and became the star stylist at Fiorucci, where Andy Warhol and Truman Capote walked in.",
      "He was the Mudd Club's first door person, and with Klaus he sang backing for David Bowie on Saturday Night Live.",
      "He played Andy to Ann Magnuson's Edie at Danceteria, sang Billie Holiday for the first time at the Limelight in 1986 and spent six years in Cirque du Soleil's Zumanity.",
      "In the AFTERPARTY he says he was engineered to perform, and he is not stopping.",
    ],
    quoteOn: "on a life on stage",
    guestQuotes: [
      {
        who: "Man Parrish",
        time: "00:47:42",
        quote:
          "Joey was working at Fiorucci and he had green hair and red hair at that time, which a lot of people didn't have.",
        on: "Joey at Fiorucci",
        episode: "s03e04",
      },
      {
        who: "William Norwich",
        time: "00:48:39",
        quote:
          "I knew Joey because Joey was one of my first bosses in New York when he was the manager of Fiorucci",
        on: "his first boss",
        episode: "s06e08",
      },
      {
        who: "Rudolf Piper",
        time: "01:01:57",
        quote:
          "I remember, for instance, Ann Magnuson, you know, she is she was unbelievable, she did great. Shows with Joey Arias.",
        on: "the Danceteria shows",
        episode: "s01e07",
      },
      {
        who: "Chi Chi Valenti",
        time: "00:55:57",
        quote:
          "I had happened to be out at my first Stevie Nicks concert and I ran into Dean Johnson, Joey Arias",
        on: "the first Stevie Nicks night",
        episode: "s06e03",
      },
      {
        who: "Lincoln Palsgrove IV",
        time: "00:09:57",
        quote:
          "Actually happened to meet Joey Arias, who was another kind of character in my past because my school was two blocks away from Fiorucci.",
        on: "meeting him at Fiorucci",
        episode: "s06e06",
      },
      {
        who: "Nora Burns",
        time: "00:46:14",
        quote: "Joey Arias was on it a bunch of times.",
        on: "her public access show",
        episode: "s06e05",
      },
      {
        who: "Nora Burns",
        time: "00:56:52",
        quote:
          "I brought my friends down to perform like Joey and Varla and Coco Prue and, you know, Dina Martina, so, and they would always stay with us.",
        on: "bringing friends to perform",
        episode: "s06e05",
      },
      {
        who: "Sally Randall",
        episode: "s06e07",
        time: "00:28:46",
        quote: "Yeah, and uh Joey Arias was the executioner.",
        on: "her Jesus Christ Superstar lip-sync opera",
      },
    ],
    story: [
      {
        when: "1970",
        text: "His teenage band is signed to Capitol Records",
        time: "00:04:51",
      },
      {
        when: "Los Angeles",
        text: "One of the original sixteen Groundlings",
        time: "00:06:44",
      },
      {
        when: "1976",
        text: "Drives across the country with Kim Hastreiter: “New York City, I’m yours”",
        time: "00:01:25",
      },
      {
        when: "Fiorucci",
        text: "The star stylist; Andy Warhol and Truman Capote walk in",
        time: "00:08:03",
      },
      {
        when: "First week",
        text: "Meets Klaus Nomi over coffee and cake, Callas and Elvis",
        time: "00:16:37",
      },
      {
        when: "Mudd Club",
        text: "Its first door person; David Bowie writes his number in eyeliner",
        time: "00:21:31",
      },
      {
        when: "1979",
        text: "Sings backing for Bowie with Klaus on Saturday Night Live",
        time: "00:20:59",
      },
      {
        when: "Danceteria",
        text: "The Andy and Edie show with Ann Magnuson",
        time: "00:00:01",
      },
      {
        when: "Halloween",
        text: "Justine is born at Andy Warhol’s drag Halloween party",
        time: "00:44:47",
      },
      {
        when: "1986",
        text: "Sings Billie Holiday for the first time, at the Limelight",
        time: "00:43:23",
      },
      {
        when: "Las Vegas",
        text: "Six years in Cirque du Soleil’s Zumanity",
        time: "00:02:14",
      },
    ],
  },
  // Pilot (step 2): Nick Egan, from the r10p mock-up data (Redesign/r10-workdir/gen/ne_data.py)
  // Season 2 (first run, 2 Dec 2026)
  s02e01: {
    pronoun: "her",
    intro: [
      "Michelle Visage grew up in the New Jersey teen clubs with big hair, biker shorts and a royal-blue cat eye.",
      "At 17 she came to New York for drama school, and her mother got her a fake ID.",
      "A stranger at the Underground took her downstairs to the voguers, and the House of Magnifique and the Christopher Street piers became her real education.",
      "She sang in Seduction, co-hosted The RuPaul Show and became a judge on RuPaul's Drag Race.",
      "In the AFTERPARTY she tells James how a CARA jacket gave her the name Visage.",
    ],
    quoteOn: "on finding her people",
    wear: ["glasses glitter silver", "hoops gold", "tank black", "top orange"],
    guestQuotes: [
      {
        who: "Lincoln Palsgrove IV",
        episode: "s06e06",
        time: "00:31:30",
        quote:
          "that was one of those nights I introduced Michelle and RuPaul on the dance floor of Red Zone. And I remember Ru was like, who is that?",
        on: "introducing her to RuPaul",
      },
      {
        who: "Lincoln Palsgrove IV",
        time: "00:54:51",
        quote: "It's probably the same way he sized up Michelle and said, who is that?",
        on: "being spotted",
        episode: "s06e06",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:36",
        quote:
          "Our guest today is a legend, of course. She is a reality TV star. She is a pop star. She is a voguing legend, a radio personality, a podcast personality.",
        on: "the welcome",
      },
      {
        who: "James St. James",
        time: "00:08:40",
        quote:
          "there's a funny story about how your mother was pushing you to be into the club scene, which is the exact opposite of my mother.",
        on: "her mother and the fake ID",
      },
      {
        who: "James St. James",
        time: "00:22:16",
        quote:
          "the look is just so beautiful. I love some of your pictures on your Instagram where it's like this is all of 1987 in one picture.",
        on: "her 1987 pictures",
      },
      {
        who: "James St. James",
        time: "00:45:52",
        quote: "Well, that is the Michelle Visage we know and love.",
        on: "Seduction at number two",
      },
      {
        who: "James St. James",
        time: "01:00:44",
        quote:
          "And this has been the most amazing experience. I can't wait for you to come back again and tell us more about your crazy life.",
        on: "the goodbye",
      },
    ],
    story: [
      {
        when: "New Jersey",
        text: "Big hair, biker shorts and a royal-blue cat eye in the teen clubs",
        time: "00:03:33",
      },
      {
        when: "17",
        text: "Moves to New York for drama school at the Ansonia",
        time: "00:06:49",
      },
      {
        when: "Fake ID",
        text: "Her mother gets her one; the first stop is the Palladium",
        time: "00:10:07",
      },
      {
        when: "The Underground",
        text: "A stranger takes her downstairs to a room of voguers",
        time: "00:10:30",
      },
      {
        when: "The piers",
        text: "Cesar Valentino pulls her into her first ball with the House of Magnifique, and she wins",
        time: "00:11:56",
      },
      {
        when: "Visage",
        text: "A CARA jacket with mirrored letters gives her the name",
        time: "00:20:29",
      },
      {
        when: "Love Ball",
        text: "Vogues with the Magnifiques in knee pads and a blonde ponytail",
        time: "00:31:00",
      },
      {
        when: "Seduction",
        text: "Her girl group's Two to Make It Right goes to number two",
        time: "00:35:52",
      },
      {
        when: "1996",
        text: "Co-hosts The RuPaul Show on VH1, 100 episodes",
        time: "00:30:56",
      },
      {
        when: "Now",
        text: "A judge on RuPaul's Drag Race",
        time: "00:50:25",
      },
    ],
  },
  s02e02: {
    pronoun: "her",
    intro: [
      "Jayne County came to New York by Greyhound in 1967 with no clothes and no coat, and the crash pads of the Village saved her.",
      "She marched on Christopher Street on the Stonewall night, made her stage debut in Jackie Curtis's Femme Fatale and played in Andy Warhol's Pork in New York and London.",
      "She was the rock DJ at Max's Kansas City, then took the Electric Chairs through the London punk scene with the Police as her opening act.",
      "Bowie came to Pork with a notepad, she swears, and KISS hired her for their loft party.",
      "In the AFTERPARTY she tells James and Fenton about Berlin, the condom dress and the garbage outfits fans took home.",
    ],
    quoteOn: "on her garbage outfits",
    wear: ["paisley red", "paisley olive"],
    guestQuotes: [
      {
        who: "Bebe Buell",
        episode: "s04e03",
        time: "00:29:59",
        quote:
          "And of course, Jayne County was the pioneer of all of that. And I mean, people don't realize if there had not been Jayne County, there probably wouldn't be KISS either.",
        on: "rock and theatre coming together",
      },
      {
        who: "Brian Belovitch",
        episode: "s02e10",
        time: "00:53:02",
        quote:
          "singing in my real voice, which not many trans women other than Jayne County or Holly would do back in the day.",
        on: "singing in her own voice",
      },
      {
        who: "Tish & Snooky",
        episode: "s05e10",
        time: "00:35:17",
        quote:
          "Jayne County brought us all there and somebody's van and turned us on to the 82 club",
        on: "Club 82",
      },
      {
        who: "Dustin Pittman",
        episode: "s04e05",
        time: "00:37:23",
        quote:
          "Tony Zanetta played Andy Warhol and you know, Cherry Vanilla and you know, Jayne County and everybody was in it.",
        on: "rehearsing Pork",
      },
      {
        who: "Cherry Vanilla",
        time: "00:29:59",
        quote:
          "And the first play I did was The Birth of a Nation by Wayne County back then, now Jayne County.",
        on: "Cherry's first play",
        episode: "s03e05",
      },
      {
        who: "Dustin Pittman",
        time: "00:04:32",
        quote:
          "You know, Jayne County, Wayne County, you know, everybody. You just didn't get into that back room.",
        on: "the back room",
        episode: "s04e05",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:57:25",
        quote: "I mean, like Fenton was saying, you had this incredible cultural impact.",
        on: "what she set off",
      },
      {
        who: "James St. James",
        time: "00:56:07",
        quote:
          "I remember you were a little disappointed because the New York Dolls beat you. That famous album cover where they're all in wigs and makeup and everything like that.",
        on: "the New York Dolls",
      },
    ],
    story: [
      {
        when: "Atlanta",
        text: "Goes 'wrecking' with the screaming queens on the escalators at Rich's",
        time: "00:06:43",
      },
      {
        when: "1967",
        text: "Arrives by Greyhound with no coat and moves in with Leee Black Childers",
        time: "00:16:07",
      },
      {
        when: "1969",
        text: "Marches on Christopher Street on the Stonewall night with Jim Fouratt",
        time: "00:44:50",
      },
      {
        when: "Femme Fatale",
        text: "Her first lines on a New York stage, in Jackie Curtis's play",
        time: "00:22:37",
      },
      {
        when: "1971",
        text: "Plays a Viva-like character in Warhol's Pork, at La MaMa and in London",
        time: "00:24:53",
      },
      {
        when: "Max's",
        text: "The rock DJ at Max's Kansas City",
        time: "00:31:29",
      },
      {
        when: "MainMan",
        text: "Bowie's management keeps her on a retainer; Wayne at the Trucks",
        time: "00:33:23",
      },
      {
        when: "London",
        text: "Plays the Roxy with the Electric Chairs; the Police open for her",
        time: "00:43:29",
      },
      {
        when: "Berlin",
        text: "Sings Boys in a condom dress, in a play with Romy Haag",
        time: "01:01:47",
      },
      {
        when: "Now",
        text: "Paints Bastet and records I Don't Fit In Anywhere",
        time: "01:05:13",
      },
    ],
  },
  s02e03: {
    pronoun: "her",
    intro: [
      "Susanne Bartsch left Switzerland at 16 for swinging London, the Blitz and Taboo, and came to New York for Valentine's Day in 1981.",
      "She brought London's young designers to the Roxy, opened a store on Thompson Street and moved into the Chelsea, where she still lives.",
      "Her nights at Savage, Bentley's and the Copacabana brought drag, house music and the club kids together.",
      "When AIDS took half her address book she started the Love Ball, and the Museum at FIT later showed 128 of her looks.",
      "At the end of the episode Fenton says she has kept going, going, going like the Energizer Bunny.",
    ],
    quoteOn: "on life at the Chelsea",
    wear: ["sequin black", "pearl brows", "turquoise pendant", "sheer black mesh", "nude lip"],
    guestQuotes: [
      {
        who: "Richie Rich",
        episode: "s04e08",
        time: "00:41:25",
        quote:
          "she's like royalty, queen of the nightlife. And so turns out I met her and I fell in love",
        on: "meeting her at the Chelsea",
      },
      {
        who: "Zaldy",
        episode: "s04e04",
        time: "00:27:32",
        quote: "Well, Susanne, you know, when Susanne sees something, you know, she sees it.",
        on: "spotting talent",
      },
      {
        who: "Domonique Echeverria",
        episode: "s03e07",
        time: "00:26:22",
        quote: "Lady Fag helped a lot, Susanne Bartsch helped a lot. They are mothers of the scene",
        on: "raising money for a friend",
      },
      {
        who: "Michelle Visage",
        episode: "s02e01",
        time: "00:32:21",
        quote: "But I would see Leigh Bowery all the time at Susanne's parties.",
        on: "Leigh Bowery at her parties",
      },
      {
        who: "Patricia Field",
        episode: "s03e01",
        time: "00:36:49",
        quote:
          "'Cause I said to Susanne, Susanne, get a table. Oh, my kids are coming, but we don't need a table.",
        on: "the House of Field ball",
      },
      {
        who: "Joey Arias",
        time: "00:52:38",
        quote:
          "Susanne would pop in, and it wasn't part of that, but it was just part of this gang, this wild group of people.",
        on: "part of the gang",
        episode: "s01e10",
      },
      {
        who: "Linda Simpson",
        time: "00:55:56",
        quote:
          "and then what happened is that club scene embraced it, especially Susanne Bartsch and other promoters, and so it became a huge hit to use drag queens at the clubs, and this corresponded with the club kid scene really expanding.",
        on: "drag queens in the clubs",
        episode: "s02e09",
      },
      {
        who: "Christopher Comp",
        time: "00:10:42",
        quote:
          "like a party that Susanne Bartsch throws, you know, that is really feeling like, oh, shit, I can just like, let it hang out and be myself.",
        on: "her parties",
        episode: "s05e07a",
      },
      {
        who: "Chi Chi Valenti",
        time: "00:36:54",
        quote: "Like Susanne got the idea for The Love Ball from reading that, etc.",
        on: "the idea for the Love Ball",
        episode: "s06e03",
      },
    ],
    hostQuotes: [
      {
        who: "Fenton Bailey",
        time: "01:00:22",
        quote:
          "Susanne, you're a legend. so many people burn out or leave or just, self-destruct and you have just kept going, going, going like the Energizer bunny.",
        on: "how she keeps going",
      },
    ],
    story: [
      {
        when: "Switzerland",
        text: "Swaps her mother's dainty shoes for hiking boots; leaves at 16",
        time: "00:06:40",
      },
      {
        when: "London",
        text: "Swinging London, the Speakeasy and later the Blitz",
        time: "00:07:09",
      },
      {
        when: "Paris",
        text: "Le Sept, a mini Studio 54",
        time: "00:08:19",
      },
      {
        when: "1981",
        text: "Comes to New York for Valentine's Day, stays, and moves into the Chelsea",
        time: "00:01:40",
      },
      {
        when: "Thompson Street",
        text: "Opens her baby-blue store and shows New London in New York at the Roxy",
        time: "00:10:06",
      },
      {
        when: "Savage",
        text: "Her Tuesday night; Michael Musto is first at the door",
        time: "00:24:07",
      },
      {
        when: "Copacabana",
        text: "Her glamorous monthly party in the old mafia club",
        time: "00:34:36",
      },
      {
        when: "1989",
        text: "The first Love Ball at Roseland, for AIDS",
        time: "00:40:58",
      },
      {
        when: "2015",
        text: "Fashion Underground at the Museum at FIT: 128 looks",
        time: "00:55:52",
      },
      {
        when: "Now",
        text: "On Top at the Standard, and a new look in the Chelsea hallway every day",
        time: "00:57:36",
      },
    ],
  },
  s02e04: {
    pronoun: "her",
    intro: [
      "Nikki Haskell was born in Chicago, grew up in Beverly Hills and won a Hollywood twist contest judged by Bob Hope and Joan Collins.",
      "In New York she was one of the first women brokers on Wall Street, and she says she invented the disco nap.",
      "She went to Studio 54 almost every night and was the only one allowed in with cameras.",
      "The Nikki Haskell Show took her from Le Club and the Underground to Manila, Rio and Cannes.",
      "In the AFTERPARTY James calls her a pioneer who never got the credit she deserves.",
    ],
    quoteOn: "on the dance floor",
    wear: ["top white", "lipstick red"],
    guestQuotes: [
      {
        who: "Michael Schmidt",
        time: "00:13:11",
        quote:
          "You know, I never really understood prior to being with Nikki that art was a way of life.",
        on: "art as a way of life",
        episode: "s02e06",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:29",
        quote:
          "Now, today we have with us a nightlife legend. She has been around since the 60s, 70s, 80s, 90s, 2000s, and she's still with us today.",
        on: "the welcome",
      },
      {
        who: "James St. James",
        time: "00:08:34",
        quote: "you were the only person ever allowed in Studio 54 with cameras, am I right?",
        on: "filming at Studio 54",
      },
      {
        who: "James St. James",
        time: "00:52:33",
        quote: "It's pre-fame, you're talking to people before they knew how to be famous.",
        on: "her interviews",
      },
      {
        who: "James St. James",
        time: "00:53:35",
        quote:
          "And that's why I don't think you get the credit you deserve because I think you were a complete natural.",
        on: "The Nikki Haskell Show",
      },
      {
        who: "James St. James",
        time: "01:06:28",
        quote:
          "You are a lightning rod. You are at ground zero for so much of pop culture in the 60s, 70s, 80s, 90s.",
        on: "her life",
      },
      {
        who: "James St. James",
        time: "01:06:46",
        quote: "I really think you're a pioneer.",
        on: "the goodbye",
      },
    ],
    story: [
      {
        when: "Chicago",
        text: "Born there; grows up in Beverly Hills from 13",
        time: "00:01:28",
      },
      {
        when: "Hollywood",
        text: "Wins a twist contest judged by Bob Hope and Joan Collins",
        time: "00:02:16",
      },
      {
        when: "Rodeo Drive",
        text: "The Daisy, Jack Hanson's all-black private disco",
        time: "00:02:40",
      },
      {
        when: "1965",
        text: "Moves to New York; Le Club in jackets, ties and cocktail dresses",
        time: "00:05:13",
      },
      {
        when: "Wall Street",
        text: "One of the first women brokers, at Drexel Burnham",
        time: "00:06:29",
      },
      {
        when: "1977",
        text: "Studio 54 almost every night; she shoots her first show there",
        time: "00:00:29",
      },
      {
        when: "Her show",
        text: "Shot on location at parties, never scripted, with Egon von Furstenberg",
        time: "00:08:53",
      },
      {
        when: "Manila",
        text: "Lands an Imelda Marcos interview at the film festival",
        time: "00:25:43",
      },
      {
        when: "Xenon",
        text: "Her orphans' Christmas party with Ricky Schroder every year",
        time: "00:48:10",
      },
      {
        when: "Now",
        text: "Her paintings become the Ports of Call NFTs",
        time: "00:56:16",
      },
    ],
  },
  s02e05: {
    pronoun: "her",
    intro: [
      "Connie Fleming was born in Jamaica and grew up in Brooklyn, where the city was right within reach and so far away.",
      "At 17 she found her tribe at Boy Bar, first as a fawn and then on its stage, with International Chrysis as her mentor.",
      "Steven Meisel spotted her at the Patricia Field ball, and she walked for Thierry Mugler in the red cowgirl look first meant for Naomi Campbell, fitted at Mr. Pearl's.",
      "She became New York's toughest door, from the Limelight to Be Yourself and Le Bain.",
      "In the AFTERPARTY she and James go back through his diaries of their nights at Area, the Limelight and Robots.",
    ],
    quoteOn: "on the city at night",
    wear: ["top orange", "nails silver"],
    guestQuotes: [
      {
        who: "Nick Egan",
        episode: "s05e04",
        time: "01:01:51",
        quote:
          "And Sean is very proud to say that was the first ever video that had a trans person in it because we had look, Connie Girl was the black hole.",
        on: "the black hole in the video",
      },
      {
        who: "Zaldy",
        episode: "s04e04",
        time: "00:41:45",
        quote:
          "Like before, it was like very, like, it was like me, Connie Girl, Billy. There's very few drag or trans.",
        on: "modelling back then",
      },
      {
        who: "Miss Guy",
        episode: "s03e10",
        time: "00:18:09",
        quote:
          "And then we went to Boy Bar. And saw Connie, Glamamore and Shannon do a show and I was just blown away",
        on: "his first night at Boy Bar",
      },
      {
        who: "Richie Rich",
        episode: "s04e08",
        time: "00:18:19",
        quote:
          "It turned out to be George Michael's Too Funky video with all the supermodels and Connie Girl and Tyra and everybody.",
        on: "Too Funky",
      },
      {
        who: "Lincoln Palsgrove IV",
        episode: "s06e06",
        time: "00:03:42",
        quote: "Oh my God, yes, I have Connie right there.",
        on: "the greatest door people",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:16:45",
        quote:
          "Well you know, you are everybody's Miss Boy Bar. In our heart, you are always Miss Boy Bar.",
        on: "Miss Boy Bar",
      },
      {
        who: "James St. James",
        time: "00:29:33",
        quote: "So you knew what you were doing when you hit the runway.",
        on: "the runway",
      },
    ],
    story: [
      {
        when: "Brooklyn",
        text: "The D train over the Williamsburg Bridge, the city lit up",
        time: "00:03:21",
      },
      {
        when: "17",
        text: "Her first club, the Funhouse, with Jellybean spinning",
        time: "00:04:16",
      },
      {
        when: "Antique Boutique",
        text: "Meets David Glamamore over a Mr. Blackwell dress",
        time: "00:07:33",
      },
      {
        when: "Boy Bar",
        text: "Matthew's Thursday shows: painting backdrops, then on the stage",
        time: "00:12:34",
      },
      {
        when: "Mentor",
        text: "International Chrysis: her rehearsal is a complete lesson",
        time: "00:19:35",
      },
      {
        when: "House of Field",
        text: "Steven Meisel spots her at the Patricia Field ball",
        time: "00:28:19",
      },
      {
        when: "Mugler",
        text: "Stomps the runway in Mugler's red bugle-bead cowgirl look, fitted at Mr. Pearl's",
        time: "00:30:04",
      },
      {
        when: "1990",
        text: "Her first door, with Eric Conrad",
        time: "00:30:35",
      },
      {
        when: "2001",
        text: "On Danny Tenaglia's door at Be Yourself on 9/11",
        time: "00:55:22",
      },
      {
        when: "Now",
        text: "Works with Lady Fag at Le Bain",
        time: "00:57:47",
      },
    ],
  },
  s02e06: {
    pronoun: "his",
    me: ["Heidi Hole"],
    intro: [
      "Michael Schmidt grew up in Kansas City, where his friend Nick Cave showed him that art is a way of life.",
      "He came to New York in 1983 with about $40, and Annie Flanders walked him into Area on his first night.",
      "At Erickson Beamon he found chain mail, and a dress in a SoHo window brought Cher to his door, then Tina Turner.",
      "In 1993 he started Squeezebox at Don Hill's, where Hedwig and the Angry Inch was tried out.",
      "In the AFTERPARTY he tells James about Debbie Harry's razor blades, Dita's 3D-printed gown and Lil Nas X's armour.",
    ],
    quoteOn: "on creating a moment",
    wear: ["cap black", "chain silver", "tee black"],
    guestQuotes: [
      {
        who: "Eric Goode",
        episode: "s03e06",
        time: "00:15:58",
        quote:
          "That's when Michael Schmidt was just a child and he was just starting out. He helped in fashion.",
        on: "Area's Fashion theme",
      },
      {
        who: "Miss Guy",
        episode: "s03e10",
        time: "00:37:29",
        quote:
          "And me and Michael Schmidt and Lauren and Martine were all roommates at that time. And so we started Squeezebox.",
        on: "starting Squeezebox",
      },
      {
        who: "Miss Guy",
        episode: "s03e10",
        time: "00:04:59",
        quote: "We become pretty friendly through Michael Schmidt.",
        on: "getting to know Debbie Harry",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:10:29",
        quote: "the makeup on point, I mean, everything about you screamed, I belong in Area.",
        on: "his first nights at Area",
      },
      {
        who: "James St. James",
        time: "00:34:57",
        quote: "It's incredible how much you went out, but how much you actually got accomplished.",
        on: "his nights out",
      },
      {
        who: "James St. James",
        time: "00:56:42",
        quote: "So you were responsible for John Cameron Mitchell.",
        on: "Hedwig at Squeezebox",
      },
    ],
    story: [
      {
        when: "Kansas City",
        text: "Grows up with Nick Cave, who shows him art is a way of life",
        time: "00:11:28",
      },
      {
        when: "1983",
        text: "Comes to New York for Diana Ross in Central Park; Madonna at the Ritz for $2",
        time: "00:06:02",
      },
      {
        when: "Area",
        text: "Annie Flanders walks him in on his first night",
        time: "00:08:27",
      },
      {
        when: "Erickson Beamon",
        text: "Finds chain mail at the jewellery company",
        time: "00:15:59",
      },
      {
        when: "Diane B",
        text: "Cher sees his chain-mail dress in the window",
        time: "00:19:14",
      },
      {
        when: "Los Angeles",
        text: "A Bon Jovi line, and he dresses the rockers",
        time: "00:27:08",
      },
      {
        when: "Palladium",
        text: "Builds a room with Nightclubbing spelled out in Braille on the floor",
        time: "00:46:09",
      },
      {
        when: "1993",
        text: "Starts Squeezebox at Don Hill's; Hedwig is tried out there",
        time: "00:50:33",
      },
      {
        when: "2012",
        text: "Dita Von Teese's 3D-printed gown",
        time: "00:58:59",
      },
      {
        when: "Now",
        text: "Lil Nas X's golden tearaway armour, with Versace",
        time: "01:06:13",
      },
    ],
  },
  s02e07: {
    pronoun: "her",
    first: "Jenny",
    intro: [
      "Jenny Talia grew up in Manhattan, snuck out to Mars and got past the door at The Building after a makeover at Patricia Field's.",
      "In its glass-cube VIP room she found the club kids, and later she won Michael Alig's Queen of Manhattan contest.",
      "She was bald at 16, on The Phil Donahue Show in a borrowed mask, then walked for Gaultier and modelled for Calvin Klein.",
      "Jeremy Scott called her his first muse, and today she runs the Lower East Side Girls Club.",
      "In the AFTERPARTY James apologises for how he wrote about her in his book.",
    ],
    quoteOn: "on the club kids",
    wear: ["satin silver-grey", "headband black", "tattoo ink"],
    guestQuotes: [
      {
        who: "Moby",
        episode: "s01e09",
        time: "00:05:33",
        quote:
          "Waltpaper was there and Jenny Talia and I walked in and I was like wow everybody here is so much cooler than me",
        on: "a club kid dinner",
      },
      {
        who: "Kenneth Hash",
        episode: "s06e10",
        time: "00:04:43",
        quote: "And so, and then Jenny was bald with piercings and like really futuristic.",
        on: "her look",
      },
      {
        who: "Kenneth Hash",
        episode: "s06e10",
        time: "00:22:35",
        quote:
          "Jenny made it and we were twins and we went to our first Wigstock together in wig skirts",
        on: "the Wigstock wig skirts",
      },
      {
        who: "Richie Rich",
        episode: "s04e08",
        time: "00:25:41",
        quote: "Oh God, I miss Jenny Talia.",
        on: "his old crew",
      },
      {
        who: "Richie Rich",
        episode: "s04e08",
        time: "00:26:17",
        quote: "And Jenny's in the Lower East Side Girls Club right now, still with her mom.",
        on: "the Girls Club",
      },
      {
        who: "Kenneth Hash",
        episode: "s06e10",
        time: "00:21:20",
        quote:
          "Like I just got a text from Jenny this morning and and I was like, hey, just giving my undying love to her as we do all the time.",
        on: "still in touch",
      },
      {
        who: "Christina Visca",
        episode: "s06e02",
        time: "00:50:12",
        quote: "I see Jenny a lot. Jenny lives right here in Stuy Town.",
        on: "neighbours in Stuy Town",
      },
      {
        who: "Christopher Comp",
        episode: "s05e07a",
        time: "00:31:52",
        quote:
          "look at Jenny Talia, you know in her contributions to Society, you know, those are amazing amazing things",
        on: "what the Club Kids did next",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:01:00",
        quote:
          "You are a club kid icon. You are a model, a muse, former it girl, former queen of Manhattan.",
        on: "the welcome",
      },
    ],
    story: [
      {
        when: "Manhattan",
        text: "Born there to Mama Lou, a Lower East Side party girl",
        time: "00:07:03",
      },
      {
        when: "Mars",
        text: "Her first club, sneaking out with high-school friends",
        time: "00:04:47",
      },
      {
        when: "The Building",
        text: "Redone at Pat Field's, she gets past the door and finds her tribe",
        time: "00:05:12",
      },
      {
        when: "16",
        text: "On The Phil Donahue Show in a borrowed gimp mask",
        time: "00:10:12",
      },
      {
        when: "The Tunnel",
        text: "Nina Hagen signs her bald head at a New Year show",
        time: "00:16:51",
      },
      {
        when: "Paris",
        text: "Her first runway, for Jean Paul Gaultier",
        time: "00:20:25",
      },
      {
        when: "Calvin Klein",
        text: "A full page in Vogue next to Kate Moss",
        time: "00:21:18",
      },
      {
        when: "Queen of Manhattan",
        text: "Wins in James's borrowed wig and pink prom dress",
        time: "00:26:41",
      },
      {
        when: "Jeremy Scott",
        text: "His first muse, from his Pratt days",
        time: "00:28:45",
      },
      {
        when: "Now",
        text: "Co-executive director of the Lower East Side Girls Club",
        time: "00:41:58",
      },
    ],
  },
  s02e08: {
    pronoun: "his",
    intro: [
      "Michelangelo Signorile grew up on Staten Island, studied journalism at Syracuse and found his first job in the phone book.",
      "He wrote items for Suzy, Liz Smith and Page Six, then got his own gossip column and a seat at every party.",
      "In 1988 ACT UP changed his life: he joined the media committee and was arrested at his first protest.",
      "He helped start OutWeek, whose Malcolm Forbes story made headlines, and wrote Queer in America.",
      "In the AFTERPARTY he and James relive the Gaultier lookalike contest and the night James kept him out of the World.",
    ],
    quoteOn: "on ACT UP and the scene",
    wear: ["sweater navy", "frames black"],
    guestQuotes: [
      {
        who: "Michael Musto",
        episode: "s01e02",
        time: "00:22:03",
        quote:
          "And Michelangelo and I were both approached at Limelight by this hot guy named Adam who told us about ACT UP.",
        on: "finding ACT UP",
      },
      {
        who: "Michael Musto",
        episode: "s01e02",
        time: "00:23:02",
        quote:
          "You know, this was just me and Michelangelo basically calling out homophobia when nobody else was doing it.",
        on: "calling out homophobia",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:57:56",
        quote:
          "I think we all owe you a debt of gratitude for what you've done for the gay society.",
        on: "what he did",
      },
      {
        who: "James St. James",
        time: "00:20:05",
        quote:
          "And it was a thundering ovation and Gaultier fell on the floor. He was laughing so hard. And you were flown off to Paris and walked in the show.",
        on: "the Gaultier lookalike contest",
      },
      {
        who: "James St. James",
        time: "00:22:43",
        quote: "Do you remember when I didn't let you into the World on opening night?",
        on: "The World's opening night",
      },
      {
        who: "James St. James",
        time: "00:25:03",
        quote:
          "By the end of the night, we were best friends again, and we were running around to Save the Robots. That used to happen a lot.",
        on: "making up",
      },
    ],
    story: [
      {
        when: "Staten Island",
        text: "Grows up there and goes to Catholic school",
        time: "00:02:22",
      },
      {
        when: "Syracuse",
        text: "Studies journalism and finds the gay bars",
        time: "00:06:06",
      },
      {
        when: "Press agent",
        text: "Writes items for Suzy, Liz Smith and Page Six",
        time: "00:09:27",
      },
      {
        when: "Nightlife",
        text: "His own gossip column in Nightlife magazine",
        time: "00:16:53",
      },
      {
        when: "Palladium",
        text: "Wins Gaultier's lookalike contest in fake Prince Charles ears",
        time: "00:19:19",
      },
      {
        when: "1988",
        text: "Joins ACT UP and is arrested at his first protest",
        time: "00:35:56",
      },
      {
        when: "1989",
        text: "Helps start OutWeek",
        time: "00:41:35",
      },
      {
        when: "1990",
        text: "OutWeek's Malcolm Forbes story",
        time: "00:46:01",
      },
      {
        when: "1993",
        text: "Queer in America",
        time: "00:00:25",
      },
      {
        when: "Now",
        text: "Hosts his radio show on Sirius XM",
        time: "00:00:25",
      },
    ],
  },
  s02e09: {
    pronoun: "her",
    intro: [
      "Linda Simpson grew up in Minnesota reading the Village Voice and Interview, and used college to get to New York.",
      "At the Pyramid she found a punkish new drag, and Tabboo! gave her the name Linda.",
      "Her zine My Comrade ran from 1987 to 1994, and her Wednesday party Channel 69 had RuPaul on the bill.",
      "She played the made-up it-girl Anna Banana at Red Zone and performed at Wigstock for years.",
      "Her snapshots from 1987 to 1995 became The Drag Explosion, and in the AFTERPARTY she tells James why drag exploded and then went quiet.",
    ],
    quoteOn: "on the Red Zone night",
    wear: ["sequin pink", "lace raspberry", "earring gold"],
    guestQuotes: [
      {
        who: "Waltpaper",
        episode: "s01e06",
        time: "00:26:59",
        quote: "And I had been hired and sort of discovered by Linda Simpson.",
        on: "being discovered",
      },
      {
        who: "Waltpaper",
        episode: "s01e06",
        time: "00:18:32",
        quote:
          "it took me a while after I met Linda Simpson and saw Ru perform at Pyramid. I was like, oh, it's not Diahann Carroll.",
        on: "RuPaul at the Pyramid",
      },
      {
        who: "Larry Tee",
        episode: "s03e08",
        time: "00:06:41",
        quote:
          "They are recycling that whole era so thoroughly with these new books, like Waltpaper's books, and there's a Michael Economy book, and there's a Linda Simpson book",
        on: "the new books",
      },
      {
        who: "Nora Burns",
        episode: "s06e05",
        time: "00:55:15",
        quote: "We're going to the Pyramid and we're watching Linda Simpson walk a ball.",
        on: "an 80s sketch written by AI",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:01:22",
        quote: "Welcome to the show, legendary legend, the iconic Linda Simpson.",
        on: "the welcome",
      },
      {
        who: "Fenton Bailey",
        time: "01:02:32",
        quote: "So I think that that's what's so special and amazing about what you have done.",
        on: "her photos",
      },
    ],
    story: [
      {
        when: "Minnesota",
        text: "Grows up in St. Paul reading the Village Voice and Interview",
        time: "00:03:22",
      },
      {
        when: "NYU",
        text: "Uses college to get to New York",
        time: "00:04:36",
      },
      {
        when: "1986",
        text: "Pitches a Pyramid float for Pride; Tabboo! suggests the name Linda",
        time: "00:18:13",
      },
      {
        when: "1987",
        text: "Starts My Comrade, her zine",
        time: "00:00:40",
      },
      {
        when: "Red Zone",
        text: "Plays Anna Banana, an it-girl who didn't exist",
        time: "00:27:54",
      },
      {
        when: "1990",
        text: "Starts Channel 69 at the Pyramid with Dany Johnson",
        time: "00:23:46",
      },
      {
        when: "Wigstock",
        text: "Performs for years, and bombs one year",
        time: "00:31:24",
      },
      {
        when: "New York magazine",
        text: "On the fold-out drag cover with Lypsinka",
        time: "00:58:00",
      },
      {
        when: "2015",
        text: "The Drag Explosion slideshow",
        time: "00:01:06",
      },
      {
        when: "Now",
        text: "The Drag Explosion book, with Domain",
        time: "00:45:17",
      },
    ],
  },
  s02e10: {
    pronoun: "his",
    me: ["Tish Gervais"],
    intro: [
      "Brian Belovitch did his first drag with the RISD kids in Providence and came to New York in 1974 to transition.",
      "As Natalia and then Tish Gervais he lived the 70s and 80s at the Gilded Grape, the 220 and Hurrah, where Antonio Lopez spotted Tish dancing.",
      "Tish got into Studio 54 on opening night, lived as an army wife in Germany and walked the pink carpet at Fellini's Ginger and Fred premiere.",
      "Brian later went back to living as Brian and wrote it all down in Trans Figured.",
      "In the AFTERPARTY he looks back on Tish with James, Fenton and Randy.",
    ],
    quoteOn: "on the gender binary",
    wear: ["glasses coral", "polo black"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:03:47",
        quote: "Honey, you have never been more glamorous in your life that night.",
        on: "the Fellini premiere",
      },
      {
        who: "James St. James",
        time: "00:36:41",
        quote: "When you're one of Antonio's girls, he sends you to Studio 54 for opening night.",
        on: "Antonio Lopez",
      },
      {
        who: "James St. James",
        time: "01:06:49",
        quote: "All eyes turn to Tish. Hard to compete with Tish in a room.",
        on: "Tish",
      },
      {
        who: "Fenton Bailey",
        time: "01:08:08",
        quote: "There was something of an angel about you. you were always so lovely and so nice",
        on: "Tish in the 80s",
      },
      {
        who: "Randy Barbato",
        time: "01:07:07",
        quote: "Have you made peace with Tish and do you look back on her with love, right?",
        on: "making peace",
      },
    ],
    story: [
      {
        when: "Rhode Island",
        text: "First drag with the RISD kids in Providence",
        time: "00:14:17",
      },
      {
        when: "1974",
        text: "Comes to New York to transition",
        time: "00:02:09",
      },
      {
        when: "Gilded Grape",
        text: "The club for trans women and drag queens on Eighth Avenue",
        time: "00:15:05",
      },
      {
        when: "Hurrah",
        text: "Antonio Lopez spots Tish dancing and draws her",
        time: "00:34:05",
      },
      {
        when: "1977",
        text: "Tish wins Miss 220 and wears the crown for a year",
        time: "00:28:43",
      },
      {
        when: "Studio 54",
        text: "In on opening night through the back door",
        time: "00:36:44",
      },
      {
        when: "Germany",
        text: "An army wife on a base",
        time: "00:41:29",
      },
      {
        when: "1986",
        text: "The pink carpet at Fellini's Ginger and Fred premiere",
        time: "00:01:45",
      },
      {
        when: "Dukes and Divas",
        text: "Sings in her real voice in Gabriel Rotello's shows",
        time: "00:52:16",
      },
      {
        when: "Now",
        text: "Writes Trans Figured and counsels trans and gay kids in Queens",
        time: "01:00:00",
      },
    ],
  },
  s02e11: {
    pronoun: "his",
    intro: [
      "Richard Boch grew up on Long Island, came in for the bands at CBGB and moved to New York in 1976 for a graduate school he never went to.",
      "From early 1979 to the end of 1980 he was the doorman at the Mudd Club on White Street.",
      "He saw Basquiat on the dance floor, X on the stage and William Burroughs at a reading, then worked at the Peppermint Lounge and Mickey Ruskin's One University Place.",
      "His 2017 book The Mudd Club took five years and nearly 200 interviews.",
      "In the AFTERPARTY he tells James and Fenton who got in and why.",
    ],
    quoteOn: "on the Mudd Club",
    wear: ["charcoal shirt", "frame black"],
    guestQuotes: [
      {
        who: "Chi Chi Valenti",
        episode: "s06e03",
        time: "00:22:07",
        quote:
          "And Richard and I famously, we were shot at, we had a dead frozen bird thrown at us.",
        on: "working the Mudd Club door",
      },
      {
        who: "Johnny Dynell",
        episode: "s06e03",
        time: "00:28:13",
        quote:
          "there were hundreds and hundreds of people in the street going Richard, Richard, trying to get away. You know, like trying to get in.",
        on: "the crowd outside",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:53",
        quote:
          "he was the doorman at the legendary punk rock post-punk new wave, no wave, art space, performance space, and nightclub, the Mudd Club, on 77 White Street in Tribeca in New York.",
        on: "the welcome",
      },
      {
        who: "James St. James",
        time: "00:01:19",
        quote:
          "And this, your book right here, The Mudd Club, is an exhaustive and fascinating look at the other legend of the time.",
        on: "his book",
      },
      {
        who: "James St. James",
        time: "00:03:00",
        quote: "your memory for clothes and specific conversations is just spot on.",
        on: "his memory",
      },
      {
        who: "Fenton Bailey",
        time: "01:04:44",
        quote: "I hope we can have you back because I sense we just scratched the surface.",
        on: "the goodbye",
      },
    ],
    story: [
      {
        when: "Long Island",
        text: "Comes in to CBGB for Television, Talking Heads, the Ramones and Patti Smith",
        time: "00:07:31",
      },
      {
        when: "1976",
        text: "Moves to Bleecker and Sullivan for graduate school and never goes to class",
        time: "00:06:49",
      },
      {
        when: "The Ballroom",
        text: "Tends bar; Ethel Merman walks in",
        time: "00:08:38",
      },
      {
        when: "1979",
        text: "Becomes the Mudd Club's doorman",
        time: "00:00:53",
      },
      {
        when: "Mudd Club",
        text: "Basquiat, still SAMO, on the dance floor",
        time: "00:23:52",
      },
      {
        when: "1980",
        text: "X play the Mudd Club, one of the greatest bands he ever heard",
        time: "00:29:42",
      },
      {
        when: "Peppermint Lounge",
        text: "Works the door for Rudolf Piper and Jim Fouratt",
        time: "00:27:58",
      },
      {
        when: "1981",
        text: "Drops in on the Clash at Bond's every night of their run",
        time: "00:58:16",
      },
      {
        when: "One University Place",
        text: "Manages Mickey Ruskin's dining room",
        time: "00:52:59",
      },
      {
        when: "2017",
        text: "Publishes The Mudd Club",
        time: "00:01:19",
      },
    ],
  },
  s03e01: {
    pronoun: "her",
    intro: [
      "Patricia Field was born in Manhattan, grew up in Queens and spent her teens in Greenwich Village jazz clubs like the Village Vanguard and the Five Spot.",
      "In 1966 she opened her first store, the Pants Pub on NYU's campus, and her 8th Street boutique became a downtown nightlife hub.",
      "A client introduced her to voguing in the early 70s, and her 1988 House of Field ball on Grand Street brought fashion and ballroom together.",
      "She built Carrie Bradshaw's look with Sarah Jessica Parker for Sex and the City and dressed Meryl Streep as Miranda Priestly.",
      "In the AFTERPARTY she tells James and Randy about Studio 54, Rebecca Weinberg and why the world needs more personal style.",
    ],
    quoteOn: "on her store's characters",
    wear: [
      "black",
      "plum-tinted lenses",
      "silver puffer",
      "ARTFASHION pink",
      "jungle-print green",
      "painted-bag red",
    ],
    guestQuotes: [
      {
        who: "Amanda Lepore",
        episode: "s05e03",
        time: "00:41:10",
        quote:
          "When I worked at Patricia Field, a lot of girls would come in and they would have like these incredible bodies.",
        on: "working at her store",
      },
      {
        who: "Jenny Talia",
        episode: "s02e07",
        time: "00:19:38",
        quote:
          "Well, when I was 16, I worked at Pat Field's and I met Pat's dear friend, Michelle.",
        on: "her job at 16",
      },
      {
        who: "Dianne Brill",
        episode: "s01e01",
        time: "00:13:00",
        quote:
          "It was Trash and Vaudeville, Pat Field's, and all these people were advertising in Interview, and I'd seen them.",
        on: "selling her vintage",
      },
      {
        who: "Larry Tee",
        time: "00:24:18",
        quote: "She was the stylist with Pat for Sex in the City.",
        on: "styling Sex and the City",
        episode: "s03e08",
      },
      {
        who: "Miss Guy",
        time: "00:35:25",
        quote: "I mean, I love Pat. She was so great to me.",
        on: "Pat's kindness",
        episode: "s03e10",
      },
      {
        who: "Christina Visca",
        time: "00:40:10",
        quote:
          "And I did great parties there, like Pat Field's birthday, and great DJs played, and you could eat sushi.",
        on: "her birthday party",
        episode: "s06e02",
      },
      {
        who: "Kenneth Hash",
        time: "00:17:00",
        quote:
          "One day, Farrah Fawcett came into Pat's store and I had bootleg T-shirts like little tiny T-shirts from Charlie's Angels, and she told me that I own the rights to that and I'm not getting paid.",
        on: "a bootleg T-shirt",
        episode: "s06e10",
      },
      {
        who: "Connie Fleming",
        episode: "s02e05",
        time: "00:28:40",
        quote: "Um the Patricia Field ball.",
        on: "where she was discovered",
      },
      {
        who: "Zaldy",
        episode: "s04e04",
        time: "00:23:03",
        quote: "Named Perfidia, who worked at Pat Field's doing a wig and makeup bar.",
        on: "the wig and make-up bar",
      },
    ],
    story: [
      {
        when: "Manhattan",
        text: "Born there; the family moves out to Whitestone, Queens",
        time: "00:05:16",
      },
      {
        when: "Greenwich Village",
        text: "Shops by day, hears jazz at the Village Vanguard by night",
        time: "00:05:58",
      },
      {
        when: "Harlem",
        text: "Billie Holiday on the radio, and her first vogue ball",
        time: "00:06:35",
      },
      {
        when: "1966",
        text: "Opens the Pants Pub on Washington Place, on NYU's campus",
        time: "00:07:22",
      },
      {
        when: "Studio 54",
        text: "Her go-to club; one night she takes a homeless man in",
        time: "00:14:46",
      },
      { when: "Early 70s", text: "A Thai client introduces her to voguing", time: "00:21:24" },
      {
        when: "Love Machine",
        text: "Meets Rebecca Weinberg, her partner of ten years",
        time: "00:25:27",
      },
      {
        when: "1988",
        text: "The House of Field ball on Grand Street, Myra Lewis on the mic",
        time: "00:35:37",
      },
      {
        when: "Sex and the City",
        text: "Builds Carrie Bradshaw's look with Sarah Jessica Parker",
        time: "00:39:57",
      },
      {
        when: "Now",
        text: "Her ArtFashion gallery shows her favourite designers",
        time: "00:02:18",
      },
    ],
  },
  s03e02: {
    pronoun: "her",
    intro: [
      "Martha Wash was born in San Francisco and auditioned for Sylvester in 1976 without knowing it was his audition.",
      "With Izora Armstead, her partner from a gospel group, she sang behind him, then became Two Tons o' Fun and the Weather Girls.",
      "She told Paul Jabara nobody would buy It's Raining Men, but he begged, and it became the 1982 anthem.",
      "When Black Box and C+C Music Factory put her voice in their hits with someone else in the videos, she sued and won.",
      "In the AFTERPARTY she tells James, Fenton and Randy about Studio 54's moving bridge and her number one Carry On.",
    ],
    quoteOn: "on It's Raining Men",
    wear: ["glasses burgundy", "print black", "print white", "earring silver"],
    guestQuotes: [
      {
        who: "Michelle Visage",
        episode: "s02e01",
        time: "00:44:32",
        quote:
          "So You're My One and Only, which was Seduction's first song, had already been recorded in ghost vocals by Martha Wash.",
        on: "Seduction's first song",
      },
      {
        who: "Michelle Visage",
        episode: "s02e01",
        time: "00:45:11",
        quote:
          "I love Martha. I still love her. We still talk to this day and absolutely love her.",
        on: "still friends",
      },
    ],
    hostQuotes: [
      {
        who: "Randy Barbato",
        time: "00:02:07",
        quote: "to this day I send them Carry On",
        on: "Carry On",
      },
      {
        who: "James St. James",
        time: "00:03:21",
        quote:
          "I think Weather Girls were at Backstreet in Fort Lauderdale when I was probably 16 years old and just, you talk about the soundtrack of your life",
        on: "the Weather Girls",
      },
      {
        who: "Randy Barbato",
        time: "00:36:51",
        quote: "do you understand, like on a daily basis, that you are like an icon, an LGBT icon?",
        on: "being an icon",
      },
      {
        who: "Fenton Bailey",
        time: "00:47:58",
        quote:
          "It's just a delight to hear your stories and, you know, it's really to say thank you for all you've done.",
        on: "the goodbye",
      },
    ],
    story: [
      {
        when: "San Francisco",
        text: "Born there; sings in a gospel group with Izora Armstead",
        time: "00:06:29",
      },
      { when: "1976", text: "Auditions for Sylvester without knowing it's his", time: "00:04:02" },
      {
        when: "Studio 54",
        text: "Scared of the bridge that rolls out over the crowd",
        time: "00:09:43",
      },
      { when: "1980", text: "Two Tons o' Fun, at Harvey Fuqua's suggestion", time: "00:14:16" },
      {
        when: "1982",
        text: "It's Raining Men; Barbra Streisand and Cher had passed",
        time: "00:16:23",
      },
      {
        when: "Black Box",
        text: "Sees her voice in a video, a model lip-syncing it",
        time: "00:21:04",
      },
      {
        when: "C+C Music Factory",
        text: "Gonna Make You Sweat; she sues and wins",
        time: "00:23:06",
      },
      { when: "Carry On", text: "Her number one, from her first solo album", time: "00:20:47" },
      { when: "1997", text: "It's Raining Men again, with RuPaul", time: "00:02:50" },
      { when: "Now", text: "On tour with the First Ladies of Disco", time: "00:44:06" },
    ],
  },
  s03e03: {
    pronoun: "his",
    intro: [
      "Kevin Aviance grew up in Richmond, Virginia, and won his first drag contest in fifth grade in his sister's dress, singing I Will Survive.",
      "In Washington, D.C. he did hair, partied at Tracks and joined the House of Aviance when Juan Aviance saw him on a Sunday runway.",
      "After two years in South Beach he came to New York and became the queen of the Sound Factory.",
      "Cunty and Din Da Da made him a dance star, Madonna cast him in Secret, and Beyoncé sampled him on Renaissance.",
      "In the AFTERPARTY he tells James, Fenton and Randy how he came back after the 2006 attack and rode the Pride parade days later.",
    ],
    quoteOn: "on his first night at the Sound Factory",
    wear: ["top red", "strap red", "eyeshadow silver", "lip plum", "hoop gold"],
    guestQuotes: [
      {
        who: "Waltpaper",
        episode: "s01e06",
        time: "00:44:14",
        quote:
          "They had the king and queen of the style summit, and me and Kevin Aviance were. One king and queen.",
        on: "the 1992 Style Summit",
      },
      {
        who: "Kenneth Hash",
        episode: "s06e10",
        time: "00:03:51",
        quote:
          "I think we did the king and queen of style summit the first one there and it was Waltpaper and Kevin Aviance",
        on: "the first Style Summit",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:16:20",
        quote: "you were the queen of Sound Factory for a while there.",
        on: "the Sound Factory",
      },
      {
        who: "James St. James",
        time: "00:28:35",
        quote: "I think your version is probably the more iconic of the two now.",
        on: "Din Da Da",
      },
      {
        who: "James St. James",
        time: "00:34:06",
        quote: "you can't keep a good queen down",
        on: "after the attack",
      },
      {
        who: "James St. James",
        time: "00:48:35",
        quote: "and you're still fabulous, and you are still out there.",
        on: "today",
      },
    ],
    story: [
      {
        when: "5th grade",
        text: "Wins a school talent contest in his sister's dress",
        time: "00:51:11",
      },
      { when: "Washington, D.C.", text: "Does hair and parties at Tracks", time: "00:01:36" },
      {
        when: "House of Aviance",
        text: "Juan Aviance spots him on a Sunday runway",
        time: "00:06:58",
      },
      {
        when: "South Beach",
        text: "Takes the Amtrak down; Darvel Freeman looks after him",
        time: "00:12:22",
      },
      {
        when: "Sound Factory",
        text: "Junior Vasquez comes out of the booth with flowers",
        time: "00:17:19",
      },
      {
        when: "1996",
        text: "Cunty, recorded on the spot over chicken and grape soda",
        time: "00:00:39",
      },
      { when: "1997", text: "Din Da Da goes to number one", time: "00:00:44" },
      { when: "Secret", text: "Madonna's video, shot in Harlem", time: "00:19:23" },
      {
        when: "2006",
        text: "Attacked on First Avenue; days later, on the Pride parade",
        time: "00:28:58",
      },
      { when: "2022", text: "Beyoncé samples Cunty on Renaissance", time: "00:01:02" },
    ],
  },
  s03e04: {
    pronoun: "his",
    intro: [
      "Man Parrish grew up in New York, left home at 14 and saw Bette Midler perform at the Continental Baths as a teenager.",
      "Andy Warhol renamed him Man at the Factory, and after a night at Studio 54 he ended up on the long couch in Halston's townhouse.",
      "In 1982 he cut Hip Hop, Be Bop (Don't Stop) together with a razor blade from reels of outtakes, and it became an electro classic.",
      "He worked with Klaus Nomi, did security at the Hellfire Club across the street, and ran the Sunday party at the Cock for 15 years.",
      "In the AFTERPARTY he tells James, Fenton and Randy the kind of stories he tells on Man Parrish Stories.",
    ],
    quoteOn: "on the Hellfire Club",
    wear: ["tee navy", "glasses grey"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:48",
        quote: "Welcome to the show, The Gorgeous, The Irrepressible, The Talented Man Parrish.",
        on: "the welcome",
      },
      {
        who: "James St. James",
        time: "00:00:48",
        quote: "Continuous 15 years and through snowstorms and blackouts.",
        on: "the Sunday party at the Cock",
      },
      {
        // Fenton in Kevin Aviance's episode (S3 E3), on the records playing at the Pyramid (Lisa 12 Dec 2026: more quotes on Man's page).
        who: "Fenton Bailey",
        episode: "s03e03",
        time: "00:27:53",
        quote:
          "…it was playing at the Pyramid. It was one of those songs like that and Hip Hop, Don't Stop, Man Parrish, and Planet Rock.",
        on: "Din Daa Daa and Hip Hop, Be Bop at the Pyramid",
      },
      {
        who: "James St. James",
        time: "00:08:41",
        quote: "But that is a legendary performance.",
        on: "Bette Midler at the Continental Baths",
      },
      {
        who: "James St. James",
        time: "00:24:42",
        quote: "Oh, this is just fantastic. You're right. It's such an untold chapter",
        on: "New York electro",
      },
      {
        who: "James St. James",
        time: "01:08:48",
        quote: "I do want to tell everybody to go to YouTube and watch Man Parrish Stories",
        on: "Man Parrish Stories",
      },
      {
        who: "James St. James",
        time: "01:10:59",
        quote: "we should be so lucky to have lived a life as full as yours.",
        on: "his life",
      },
    ],
    story: [
      { when: "14", text: "Leaves home", time: "00:05:48" },
      {
        when: "Continental Baths",
        text: "Sees Bette Midler perform in the Ansonia basement",
        time: "00:06:15",
      },
      { when: "The Factory", text: "Andy Warhol renames Manny 'Man' Parrish", time: "00:10:49" },
      { when: "Studio 54", text: "Sneaks in behind the limousines", time: "00:12:07" },
      { when: "Halston", text: "Ends up on the long couch in his townhouse", time: "00:11:53" },
      { when: "Funhouse", text: "Sees Madonna in Jellybean's DJ booth", time: "00:15:25" },
      {
        when: "1982",
        text: "Hip Hop, Be Bop (Don't Stop), edited with a razor blade",
        time: "00:00:21",
      },
      {
        when: "Klaus Nomi",
        text: "Sees him sing at Irving Plaza; Klaus sings on Man's album",
        time: "00:22:03",
      },
      {
        when: "Hellfire Club",
        text: "Works security across the street from his loft",
        time: "00:41:50",
      },
      { when: "1997-2013", text: "His Sunday party at the Cock, 15 years", time: "00:00:48" },
    ],
  },
  s03e05: {
    pronoun: "her",
    intro: [
      "Cherry Vanilla was born Kathleen Dorritie in Woodside, Queens, and as a girl saw the 1950s shows at the Copacabana, where her mother worked the switchboard.",
      "She worked on Madison Avenue from 17, spent her weekends in Fire Island Pines and was one of the first women DJs in a Manhattan club.",
      "Tony Ingrassia cast her in World, and Andy Warhol cast her in Pork for its London run.",
      "She ran David Bowie's publicity at MainMan, then led her own punk band in London with Sting and Stewart Copeland.",
      "In the AFTERPARTY she tells James, Fenton and Randy the stories from her memoir Lick Me.",
    ],
    quoteOn: "on the theatre",
    wear: ["jacket black", "floral rust", "stripe white"],
    guestQuotes: [
      {
        who: "Bebe Buell",
        episode: "s04e03",
        time: "00:23:14",
        quote: "And I think Cherry Vanilla and Angie, of course, was there.",
        on: "Bowie's Ziggy night at Max's",
      },
      {
        who: "Jayne County",
        episode: "s02e02",
        time: "00:27:19",
        quote: "Oh, yeah. Cherry Vanilla was in it.",
        on: "Pork",
      },
      {
        who: "Miss Guy",
        episode: "s03e10",
        time: "00:40:39",
        quote:
          "Dee Dee Ramone, Joey Ramone, Cherry Vanilla, Leee Childers, Bebe Buell, a lot of these people",
        on: "who came to Squeezebox",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:27",
        quote: "Our guest today is an original punk rocker. She is a Warhol superstar.",
        on: "the welcome",
      },
      {
        who: "James St. James",
        time: "00:01:41",
        quote: "You have lived such an incredible life",
        on: "her life",
      },
      {
        who: "Fenton Bailey",
        time: "00:35:40",
        quote: "Cherry, your story is a challenge because it's such a vast story.",
        on: "her story on film",
      },
    ],
    story: [
      { when: "Queens", text: "Born Kathleen Dorritie in Woodside", time: "00:01:49" },
      {
        when: "The Copa",
        text: "Her mother on the switchboard; the 1950s shows",
        time: "00:04:40",
      },
      {
        when: "17",
        text: "Club 82 for her birthday, with her ad-agency boyfriend",
        time: "00:13:36",
      },
      { when: "Fire Island", text: "Moves her weekends to the Pines", time: "00:11:16" },
      {
        when: "Aux Puces",
        text: "DJs where everything, even the chairs, is for sale",
        time: "00:16:43",
      },
      { when: "World", text: "Tony Ingrassia casts her on the spot", time: "00:28:27" },
      { when: "Pork", text: "Plays the Brigid Berlin part in London", time: "00:31:15" },
      { when: "MainMan", text: "Runs David Bowie's publicity", time: "00:51:40" },
      {
        when: "Reno Sweeney",
        text: "Opens for Holly Woodlawn; Bowie and Jagger come",
        time: "00:58:28",
      },
      { when: "London", text: "Her band, with Sting and Stewart Copeland", time: "01:11:07" },
    ],
  },
  s03e06: {
    pronoun: "his",
    intro: [
      "Eric Goode came to New York from California, didn't last long at Parsons and nursed one beer a night at the Mudd Club.",
      "With Shawn Hausman he built the Mudd Club's basement grotto, and his first club had no name and no licence.",
      "In 1983 he co-founded Area, changing its theme every month or so for three years.",
      "Then came MK, the Bowery Bar, hotels, a tortoise sanctuary and, by accident, Tiger King.",
      "In the AFTERPARTY he tells James, Fenton and Randy about Keith Haring, Boy George fainting at Area and his nemesis Peter Gatien.",
    ],
    quoteOn: "on Area",
    wear: ["beanie red", "plaid red", "plaid navy", "plaid white", "frames black"],
    guestQuotes: [
      {
        who: "Bebe Buell",
        episode: "s04e03",
        time: "00:48:57",
        quote: "One of the most charming men I've ever met.",
        on: "Eric today",
      },
      {
        who: "Michael Musto",
        episode: "s01e02",
        time: "00:59:33",
        quote:
          "they were artists and artistic people running it like Eric Goode. And he didn't care about making money.",
        on: "Area",
      },
      {
        who: "Richard Boch",
        episode: "s02e11",
        time: "00:58:54",
        quote: "So Eric was always kind to me when I went there.",
        on: "the door at Area",
      },
      {
        who: "Dianne Brill",
        episode: "s01e01",
        time: "00:17:09",
        quote:
          "Eric, God bless him, you know, that Eric, those folks, I mean, their brilliant Area was a wonderful time for me.",
        on: "Area",
      },
      {
        who: "Nora Burns",
        episode: "s06e05",
        time: "00:04:14",
        quote: "And someone said that was Eric Goode's club.",
        on: "the club with no name",
      },
      {
        who: "Nell Campbell",
        episode: "s05e01",
        time: "00:42:42",
        quote: "The smash hit of COVID lockdown was directed by Eric.",
        on: "Tiger King",
      },
      {
        who: "Michael Musto",
        time: "00:56:28",
        quote:
          "It was a club co-owned by Eric Goode who went on to direct Tiger King. He made it big too.",
        on: "Area and Tiger King",
        episode: "s01e02",
      },
      {
        who: "Christina Visca",
        episode: "s06e02",
        time: "00:37:58",
        quote: "It was Steve Lewis and Eric Goode helped.",
        on: "Club USA",
      },
      {
        who: "Desi Santiago",
        episode: "s06e09",
        time: "00:22:29",
        quote:
          "And Eric, I think Eric Goode had gone in and like designed it at that point. And he really played into like the industrialness of it.",
        on: "designing The Building",
      },
    ],
    story: [
      { when: "California", text: "Grows up there; a short stint at Parsons", time: "00:01:15" },
      {
        when: "Mudd Club",
        text: "One beer a night; the basement grotto with Shawn Hausman",
        time: "00:01:45",
      },
      {
        when: "Drawing show",
        text: "Sells Etch A Sketch drawings at the Mudd Club",
        time: "00:06:04",
      },
      {
        when: "No name",
        text: "His first club, unlicensed, built from street finds",
        time: "00:10:41",
      },
      { when: "1983", text: "Area: a new theme every month or so", time: "00:14:07" },
      {
        when: "Art theme",
        text: "Hockney paints the pool; the Haring work is later thrown away",
        time: "00:15:50",
      },
      { when: "Breakfast in Bed", text: "Boy George faints from exhaustion", time: "00:21:36" },
      { when: "MK", text: "His supper club; Keith Haring's last birthday", time: "00:05:34" },
      { when: "Bowery Bar", text: "His club-restaurant, open 25 years", time: "00:36:42" },
      { when: "2020", text: "Tiger King, an accidental hit", time: "00:00:09" },
    ],
  },
  s03e07: {
    pronoun: "her",
    intro: [
      "Domonique Echeverria grew up in the San Francisco Bay Area and ran around the Tenderloin and Mission bars at 17.",
      "At fashion school the drag queens and showgirls kept her sewing machine busy, and she started out in Juanita MORE!'s drag scene.",
      "In New York she was an it girl and a natural hostess, living with club kid make-up artist Ryan Burke.",
      "After a subway accident took her arm and leg, she learned to walk again and started Universal Mother, a free healing resource.",
      "In the AFTERPARTY she tells James, Fenton and Randy a story of healing and hope.",
    ],
    quoteOn: "on her people",
    wear: ["galaxy blue", "crystal clear", "medallion gold", "lip red"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:26",
        quote: "And today our guest is beyond the beyond.",
        on: "the welcome",
      },
      {
        who: "James St. James",
        time: "00:01:30",
        quote: "And ultimately, though, it is a story of healing and hope and of helping others.",
        on: "her story",
      },
      {
        who: "James St. James",
        time: "00:06:49",
        quote:
          "you're an it girl pretty quick off the bat because like you said, you were a natural hostess",
        on: "arriving in New York",
      },
      {
        who: "James St. James",
        time: "00:06:49",
        quote: "you two were sort of the epicenter of what was happening during that time.",
        on: "living with Ryan Burke",
      },
      {
        who: "James St. James",
        time: "00:31:08",
        quote:
          "I mean, you've got to love Nightlife people for that. You have to be able to make fun of it and to laugh at it and to want to turn it into art.",
        on: "her Greek statue look",
      },
      {
        who: "Fenton Bailey",
        time: "00:37:26",
        quote: "Well, no, it's such a powerful story that you tell.",
        on: "her healing",
      },
    ],
    story: [
      { when: "17", text: "Runs around the Tenderloin and Mission bars", time: "00:02:58" },
      {
        when: "Fashion school",
        text: "Drag queens and showgirls keep her sewing",
        time: "00:02:46",
      },
      {
        when: "Zana Bayne",
        text: "Sewing sisters, later her lifeline in New York",
        time: "00:03:54",
      },
      { when: "New York", text: "Works a little with Susanne Bartsch", time: "00:06:11" },
      {
        when: "Ryan Burke",
        text: "Her roommate; the two are the centre of the scene",
        time: "00:06:56",
      },
      {
        when: "Transformations",
        text: "James's shoot at the Maritime Hotel turns into a party",
        time: "00:08:39",
      },
      {
        when: "The accident",
        text: "Years of pain, passed around the medical system",
        time: "00:11:25",
      },
      {
        when: "Benefits",
        text: "Club nights and a GoFundMe raise around $30,000",
        time: "00:26:02",
      },
      {
        when: "Powwow",
        text: "Her father takes her; the curandera Alma heals her",
        time: "00:31:49",
      },
      {
        when: "Now",
        text: "Universal Mother, and the Los Angeles leather scene",
        time: "00:00:56",
      },
    ],
  },
  s03e08: {
    pronoun: "his",
    intro: [
      "Larry Tee started out in Atlanta with Lahoma van Zandt, RuPaul and Lady Bunny, and his drag band Now Explosion took them to New York.",
      "In 1987 his Celebrity Club moved into the Tunnel basement, and James says the Club Kids were born there.",
      "His Love Machine at the Underground drew supermodels and Liza Minnelli, and he wrote Supermodel with Jimmy Harry and RuPaul.",
      "He named Electroclash, found its first parties in Williamsburg and later ran clubs in London and Berlin.",
      "In the AFTERPARTY he tells James, Fenton and Randy about living with Nelson Sullivan and the van that flipped on the way.",
    ],
    quoteOn: "on the B-52's",
    wear: ["cap black", "glasses white", "collar hot pink"],
    guestQuotes: [
      {
        who: "Jenny Talia",
        episode: "s02e07",
        time: "00:18:20",
        quote: "I do remember recording something with Larry Tee",
        on: "a record with Larry",
      },
      {
        who: "Desi Santiago",
        episode: "s06e09",
        time: "00:10:22",
        quote: "And so I started going there and I saw Larry Tee",
        on: "La Palace de Beauté",
      },
      {
        who: "Kenneth Hash",
        episode: "s06e10",
        time: "00:06:04",
        quote:
          "I talked to Larry yesterday and I told him about it because he's, um, I texted him or he texted me and we were talking about it",
        on: "still in touch",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:51",
        quote: "Welcome to the show, longtime friend of WOW, Larry Tee.",
        on: "the welcome",
      },
      {
        who: "James St. James",
        time: "00:26:19",
        quote: "It was the safe haven for every drag queen passing through town.",
        on: "Nelson Sullivan's townhouse",
      },
      {
        who: "James St. James",
        time: "00:31:02",
        quote: "Love Machine was about fame and fortune and being fabulous.",
        on: "Love Machine",
      },
      {
        who: "James St. James",
        time: "00:56:10",
        quote: "Do you understand your place in clubland history?",
        on: "his legacy",
      },
    ],
    story: [
      { when: "Atlanta", text: "With Lahoma, RuPaul and Lady Bunny", time: "00:07:07" },
      { when: "Now Explosion", text: "His drag band heads to New York", time: "00:10:02" },
      {
        when: "The crash",
        text: "The van flips; they sleep 24 hours at Heritage USA",
        time: "00:16:01",
      },
      { when: "Nelson Sullivan", text: "Moves into his Meatpacking townhouse", time: "00:11:12" },
      { when: "1987", text: "Celebrity Club in the Tunnel basement", time: "00:05:06" },
      { when: "Love Machine", text: "Liza Minnelli dances in his DJ booth", time: "00:21:33" },
      { when: "1991", text: "Writes Supermodel with Jimmy Harry and RuPaul", time: "00:36:13" },
      { when: "Roxy", text: "Its big DJ in the early 90s", time: "00:31:20" },
      { when: "Electroclash", text: "Starts as his Landmark Forum project", time: "00:47:37" },
      { when: "Berlin", text: "Seven years there, cheap, free and creative", time: "00:01:48" },
    ],
  },
  s03e09: {
    pronoun: "her",
    intro: [
      "Cat Marnell grew up in Bethesda, Maryland, and at 12 bought the Edie Sedgwick biography she still has.",
      "She came up in the post-9/11 clubs, starting at Pangaea around 2002, while working her way through the Condé Nast beauty departments to Lucky.",
      "Her xoJane and Vice columns made her a celebrity, and How to Murder Your Life became a New York Times best-seller in 2017.",
      "She calls her book derivative of James's Disco Bloodbath, and Chrissie Miller is her Dianne Brill.",
      "In the AFTERPARTY she tells James, Fenton and Randy about her sobriety, Jean Godfrey-June and running away to Europe.",
    ],
    quoteOn: "on magazines",
    wear: ["lip coral", "earring silver", "print grey", "print charcoal"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:09",
        quote: "Welcome to the show, the lovely, the legendary, the fabulous Cat Marnell.",
        on: "the welcome",
      },
      {
        who: "James St. James",
        time: "00:11:13",
        quote: "I love that Chrissie Miller is your Dianne Brill.",
        on: "Chrissie Miller",
      },
      {
        who: "James St. James",
        time: "00:11:19",
        quote: "But anyway, I just absolutely loved your book and it was so funny",
        on: "How to Murder Your Life",
      },
      {
        who: "James St. James",
        time: "00:28:13",
        quote: "Your mentor at this time is the legendary Jean Godfrey-June, right?",
        on: "Lucky",
      },
      {
        who: "James St. James",
        time: "00:37:12",
        quote:
          "Because you're being raw and honest about your drug addiction, but it's also funny and smart.",
        on: "her xoJane columns",
      },
      {
        who: "Fenton Bailey",
        time: "00:54:31",
        quote:
          "Well, Randy and I were just so excited to meet you and such an honor, and thank you.",
        on: "the goodbye",
      },
    ],
    story: [
      { when: "12", text: "Buys the Edie book with her first pocket money", time: "00:03:57" },
      { when: "14", text: "Writes to Vogue about Courtney Love", time: "00:14:34" },
      { when: "Boarding school", text: "Starts on Ritalin", time: "00:15:38" },
      { when: "2002", text: "Pangaea, her first club", time: "00:18:23" },
      { when: "Vanity Fair", text: "Her first magazine job, in the closet", time: "00:24:16" },
      { when: "Lucky", text: "Beauty assistant under Jean Godfrey-June", time: "00:28:15" },
      { when: "Silver Hill", text: "The rehab from the Edie book", time: "00:32:50" },
      { when: "xoJane", text: "Raw, funny columns make her a celebrity", time: "00:37:12" },
      { when: "2017", text: "How to Murder Your Life, a best-seller", time: "00:00:48" },
      {
        when: "Now",
        text: "Self-Tanner for the Soul, about finding her glow in Europe",
        time: "00:00:51",
      },
    ],
  },
  s03e10: {
    pronoun: "her",
    intro: [
      "Miss Guy bonded with her best friend Lauren Pine in high school over Culture Club's first record.",
      "Malcolm McLaren told the 17-year-olds to move to New York, and their first night out there was at Boy Bar.",
      "She became a Boy Bar beauty, worked for Patricia Field and came to a ball as the ghost of Sharon Tate.",
      "In April 1994 she started Squeezebox at Don Hill's with Michael Schmidt, and her Toilet Boys opened for the Red Hot Chili Peppers.",
      "In the AFTERPARTY she tells James and Randy about doing Debbie Harry's make-up on tour.",
    ],
    quoteOn: "on music magazines",
    wear: ["glitter top black"],
    guestQuotes: [
      {
        who: "Connie Fleming",
        episode: "s02e05",
        time: "00:15:45",
        quote: "Oh, and Miss Guy, of course. Miss Guy.",
        on: "the Boy Bar girls",
      },
      {
        who: "Lincoln Palsgrove IV",
        episode: "s06e06",
        time: "00:17:20",
        quote:
          "one night I was with Miss Guy, and we did the same thing, and I got her to get a ticket, and we hopped on a bus to Atlantic City.",
        on: "a bus to Atlantic City",
      },
      {
        who: "Michael Schmidt",
        episode: "s02e06",
        time: "00:51:51",
        quote: "I say ninety three, Guy says ninety four",
        on: "when Squeezebox started",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:02",
        quote: "Our guest today is a drag legend.",
        on: "the welcome",
      },
      {
        who: "James St. James",
        time: "00:30:10",
        quote: "You were the ghost of Sharon Tate.",
        on: "her ghost look",
      },
      {
        who: "Randy Barbato",
        time: "00:47:35",
        quote: "I mean, we all have so much history together.",
        on: "the goodbye",
      },
    ],
    story: [
      {
        when: "High school",
        text: "Lauren Pine brings in Culture Club's first record",
        time: "00:10:58",
      },
      { when: "California", text: "Boy George befriends them", time: "00:11:21" },
      { when: "17", text: "Malcolm McLaren tells them to move to New York", time: "00:16:55" },
      {
        when: "Boy Bar",
        text: "First night: Connie cartwheels to Walking on Thin Ice",
        time: "00:18:09",
      },
      { when: "Patricia Field", text: "A day job and early encouragement", time: "00:10:44" },
      { when: "A ball", text: "Comes as the ghost of Sharon Tate", time: "00:30:04" },
      { when: "Cat Club", text: "Don Hill always lets her in", time: "00:37:29" },
      { when: "Squeezebox", text: "The Ramones come, and Bebe Buell", time: "00:40:39" },
      {
        when: "Toilet Boys",
        text: "Open the Red Hot Chili Peppers' European arena tour",
        time: "00:43:05",
      },
      {
        when: "Now",
        text: "Back from a month in the UK doing Debbie Harry's make-up",
        time: "00:02:02",
      },
    ],
  },
  s05e04: {
    pronoun: "his",
    intro: [
      "Nick Egan talks about Malcolm McLaren and Vivienne Westwood, Bow Wow Wow’s See Jungle cover and the videos that made him a director.",
      "He started out as an art-school punk in London, singing in The Tea Set and designing for the Clash.",
      "Malcolm made him the creative eye of Bow Wow Wow, and Vivienne put him on her catwalks in London and Paris.",
      "In New York he did the invitations for Marc Jacobs’s first show, and later shot Sonic Youth’s Sugar Kane in Marc’s Perry Ellis showroom.",
      "Then came the covers and videos for INXS and Duran Duran, with Ordinary World as his breakthrough.",
      "James has known him since London, and at the end he wants him back for a part two.",
    ],
    quoteOn: "on ego",
    wear: ["knit white", "zigzag black", "frames brown", "lens amber"],
    guestQuotes: [
      {
        who: "Johnny Dynell",
        episode: "s06e03",
        time: "00:38:14",
        quote:
          "I had worked with Malcolm McLaren, you know, on a couple things on the opera and Duck Rock with my friend Nick Egan.",
        on: "Duck Rock",
      },
      {
        who: "Eric Goode",
        episode: "s03e06",
        time: "00:29:35",
        quote: "Fan party, Nick Egan, Malcolm McLaren.",
        on: "remembering the Malcolm McLaren party at Area",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:49",
        quote:
          "He was an original London punk rocker back in the 1970s who collaborated with Vivienne Westwood and Malcolm McLaren very early on.",
        on: "introducing Nick",
      },
      {
        who: "Fenton or Randy",
        time: "00:11:41",
        quote:
          "He was very good looking. Let me just point that out. We were all in love with Nick, many times.",
        on: "Nick in The Tea Set",
      },
      {
        who: "Fenton or Randy",
        time: "01:02:14",
        quote: "you've really been an inspiration in so many ways to so many people",
        on: "saying goodbye",
      },
    ],
    story: [
      {
        when: "1970s",
        text: "An art-school kid and an original London punk; his very first artwork is a Ramones T-shirt",
        time: "00:14:05",
      },
      {
        when: "Late 70s",
        text: "Sings in The Tea Set: the John Peel show, and supporting U2 at their first gig in London",
        time: "00:08:20",
      },
      {
        when: "1978–80",
        text: "First single cover, the Clash’s White Man in Hammersmith Palais; first album cover, Dexys’ Searching for the Young Soul Rebels",
        time: "00:14:05",
      },
      {
        when: "1981",
        text: "Meets Malcolm McLaren and becomes Bow Wow Wow’s creative overseer; the See Jungle cover",
        time: "00:17:57",
      },
      {
        when: "Early 80s",
        text: "Vivienne Westwood’s menswear model and muse: Nostalgia of Mud, Witches, Punkature",
        time: "00:36:49",
      },
      {
        when: "1983",
        text: "Duck Rock and Buffalo Gals with Malcolm, in New York as hip-hop comes down from the South Bronx",
        time: "00:21:33",
      },
      {
        when: "1984",
        text: "Does the invitations for Marc Jacobs’s first show",
        time: "00:38:59",
      },
      {
        when: "1986–87",
        text: "His first video, Iggy Pop’s Real Wild Child; then INXS’s Kick",
        time: "00:14:21",
      },
      {
        when: "1993",
        text: "Sugar Kane with Chloë Sevigny, and Duran Duran’s Ordinary World, his breakthrough as a director",
        time: "00:54:13",
      },
      {
        when: "Now",
        text: "In L.A.; the documentary Creative Vandal, and a Rizzoli book on the Duck Rock years",
        time: "00:21:03",
      },
    ],
    timeline: [
      {
        when: "1957",
        sort: 1957,
        who: "h",
        speaker: "James St. James",
        time: "00:00:49",
        text: "James introduces him",
        quote: "He was an original London punk rocker back in the 1970s",
        source: "our guest card",
      },
      {
        when: "",
        sort: 1975,
        who: "g",
        time: "00:02:46",
        text: "Punk, as he remembers it, was not the cliché",
        quote: "It was very much more of an art school movement of artistic kids",
      },
      {
        when: "",
        sort: 1975,
        who: "g",
        time: "00:15:01",
        text: "Before videos: music with his eyes closed",
        quote: "I used to listen to T-Rex or Roxy Music with headphones on.",
      },
      {
        when: "",
        sort: 1975,
        who: "g",
        time: "00:14:05",
        text: "His very first artwork: a Ramones T-shirt",
      },
      {
        when: "",
        sort: 1975,
        who: "g",
        time: "00:30:17",
        text: "The Sex Pistols at the 100 Club: about 50 people at the first show he saw, then more every week",
      },
      {
        when: "",
        sort: 1975,
        who: "g",
        time: "00:30:37",
        text: "Mohair sweaters, peg trousers and plastic sandals, from the gay London scene before punk took them",
      },
      {
        when: "",
        sort: 1979,
        who: "g",
        time: "00:08:20",
        text: "Art-school friends ask him to sing in The Tea Set",
        quote: "I couldn't sing, but I had a good look.",
      },
      {
        when: "",
        sort: 1979,
        who: "g",
        time: "00:08:20",
        text: "The Tea Set support U2 at their first-ever gig at the Nashville Rooms, then Iggy Pop and the Clash",
      },
      {
        when: "",
        sort: 1979,
        who: "h",
        speaker: "Fenton or Randy",
        time: "00:11:41",
        text: "",
        quote: "We were all in love with Nick, many times.",
      },
      {
        when: "1978",
        sort: 1978,
        who: "g",
        time: "00:14:05",
        text: "His first single cover, the Clash’s White Man in Hammersmith Palais",
        source: "our Library",
      },
      {
        when: "1980",
        sort: 1980,
        who: "g",
        time: "00:14:05",
        text: "His first album cover, Dexys Midnight Runners’ Searching for the Young Soul Rebels",
        source: "our Library",
      },
      {
        when: "",
        sort: 1979,
        who: "g",
        time: "00:17:35",
        text: "Doing the Dexys cover with Bernard Rhodes, he meets Malcolm McLaren",
      },
      {
        when: "",
        sort: 1981,
        who: "g",
        time: "00:17:57",
        text: "Malcolm",
        quote: "Malcolm was like a kind of a god, you know. He was a cultural god.",
      },
      {
        when: "",
        sort: 1981,
        who: "g",
        time: "00:09:09",
        text: "Bow Wow Wow’s creative overseer; their show at Studio 54, one of its last events",
      },
      {
        when: "",
        sort: 1981,
        who: "g",
        time: "00:18:55",
        text: "Why Bow Wow Wow mattered to him",
        quote: "they were the first diverse group in England, if not in the world",
      },
      {
        when: "",
        sort: 1981,
        who: "g",
        time: "00:02:11",
        text: "The Stray Cats arrive in London and make tattoos youth culture",
        quote: "I think they came over in about 1981",
      },
      {
        when: "",
        sort: 1981,
        who: "g",
        time: "00:04:48",
        text: "First trip to L.A., for the I Want Candy video; his first tattoo at Cliff Raven’s, a rose with a dagger",
        quote: "I couldn't afford the mermaid.",
      },
      {
        when: "1981",
        sort: 1981,
        who: "g",
        time: "00:44:14",
        text: "The See Jungle cover, after Manet’s Déjeuner sur l’herbe; today in the National Portrait Gallery",
        quote: "we had this idea of doing a classic painting for the cover",
        source: "our Library",
      },
      {
        when: "",
        sort: 1981,
        who: "g",
        time: "00:48:56",
        text: "Your Cassette Pet: Malcolm’s cassette-only idea",
        quote: "the idea of that was don't buy it, tape off the radio",
      },
      {
        when: "",
        sort: 1981,
        who: "o",
        speaker: "Miss Guy",
        episode: "s03e10",
        time: "00:16:25",
        text: "Miss Guy on the band Nick art-directed",
        quote: "Bow Wow Wow was my favorite band until Culture Club",
      },
      {
        when: "",
        sort: 1983,
        who: "g",
        time: "00:36:49",
        text: "Vivienne asks him to model her menswear",
        quote: "So she asked me to model, which I'd never done before.",
      },
      {
        when: "",
        sort: 1983,
        who: "g",
        time: "00:37:20",
        text: "Paris, with the Westwood gang",
        quote:
          "we were a bunch of gutter snipes who probably had a worth of about £20 between all of us",
      },
      {
        when: "",
        sort: 1983,
        who: "g",
        time: "00:38:02",
        text: "Three collections as her muse: Nostalgia of Mud (the Buffalo collection), Witches and Punkature",
      },
      {
        when: "",
        sort: 1983,
        who: "g",
        time: "00:21:33",
        text: "In New York with Malcolm as hip-hop arrives from the South Bronx",
        quote: "He and I were in New York at that very crucial moment, like I was with punk.",
      },
      {
        when: "",
        sort: 1983,
        who: "g",
        time: "00:22:24",
        text: "Buffalo Gals",
        quote:
          "That was the first of a style of music that you didn't have a verse, chorus, pop hook linked to it.",
      },
      {
        when: "1983",
        sort: 1983,
        who: "g",
        time: "00:24:55",
        text: "Malcolm hands Trevor Horn a Honduran merengue 78 as the demo for Duck Rock",
        source: "our Library",
      },
      {
        when: "",
        sort: 1983,
        who: "o",
        speaker: "Johnny Dynell",
        episode: "s06e03",
        time: "00:38:14",
        text: "Johnny Dynell on Duck Rock",
        quote:
          "I had worked with Malcolm McLaren, you know, on a couple things on the opera and Duck Rock with my friend Nick Egan.",
      },
      {
        when: "",
        sort: 1983,
        who: "g",
        time: "00:26:15",
        text: "DJing in London with Boy George, Philip Sallon, Marilyn and Denzil",
        quote: "the King of the Queens",
      },
      {
        when: "",
        sort: 1983,
        who: "g",
        time: "00:28:51",
        text: "Bringing records back from New York, he learns about the Paradise Garage",
        quote: "there was this like cultural perfect storm about to happen",
      },
      {
        when: "",
        sort: 1983,
        who: "g",
        time: "00:30:17",
        text: "Negril, the first club to bring hip-hop down from the South Bronx",
      },
      {
        when: "",
        sort: 1983,
        who: "o",
        speaker: "Eric Goode",
        episode: "s03e06",
        time: "00:29:35",
        text: "Eric Goode, remembering the Malcolm McLaren party at Area",
        quote: "Fan party, Nick Egan, Malcolm McLaren.",
      },
      {
        when: "1984",
        sort: 1984,
        who: "g",
        time: "00:38:59",
        text: "Meets Marc Jacobs, just out of Parsons",
        quote: "he must have been 17 when I met him",
        source: "our Marc Jacobs page",
      },
      {
        when: "",
        sort: 1985,
        who: "g",
        time: "00:39:41",
        text: "",
        quote:
          "when we were all going out and getting wasted, Marc was at home working really hard",
      },
      {
        when: "",
        sort: 1985,
        who: "g",
        time: "00:12:15",
        text: "MTV is just starting, and record labels run out of directors",
      },
      {
        when: "1986",
        sort: 1986,
        who: "g",
        time: "00:14:21",
        text: "His first video, Iggy Pop’s Real Wild Child, from live footage at the Ritz",
        quote: "I fell in love with it.",
        source: "our Library",
      },
      {
        when: "",
        sort: 1985,
        who: "g",
        time: "00:56:12",
        text: "Sees INXS at Madison Square Garden and makes Michael Hutchence the star",
      },
      {
        when: "1987",
        sort: 1987,
        who: "g",
        time: "00:58:42",
        text: "Kick",
        quote:
          "which is why I did the gatefold cover, so you could see all of the guys in the band",
        source: "our Library",
      },
      {
        when: "1990",
        sort: 1990,
        who: "g",
        time: "00:27:23",
        text: "Johnny Dynell starts Jackie 60, bringing New York’s separate scenes together",
        source: "our Nell’s page",
      },
      {
        when: "",
        sort: 1993,
        who: "g",
        time: "01:01:35",
        text: "His Soup Dragons video is the first on the giant screen when Universal CityWalk opens",
        quote: "like in 1992 or something, 91",
      },
      {
        when: "1993",
        sort: 1993,
        who: "g",
        time: "00:40:54",
        text: "Sugar Kane in Marc’s Perry Ellis showroom; Chloë Sevigny’s first time on camera",
        quote: "it was a little bit of Emperor's New Clothes about the whole grunge thing",
        source: "our Library",
      },
      {
        when: "",
        sort: 1993,
        who: "g",
        time: "00:42:24",
        text: "His film for Marc’s designer of the year night",
        quote: "Highlight of the Evening was Marc's friend Nick Egan's film",
      },
      {
        when: "",
        sort: 1993,
        who: "g",
        time: "00:50:46",
        text: "Billy Zane tells him John Taylor is looking for him",
        quote: "John Taylor's looking for you because he wants you to do an album cover.",
      },
      {
        when: "",
        sort: 1993,
        who: "g",
        time: "00:51:07",
        text: "",
        quote: "John and I got on like a house on fire",
      },
      {
        when: "1993",
        sort: 1993,
        who: "g",
        time: "00:52:10",
        text: "The Wedding Album: photo-booth pictures instead of a big shoot",
        quote: "So from spending 10 grand on the budget, they went to spending £10 on the budget",
        source: "our Library",
      },
      {
        when: "1993",
        sort: 1993,
        who: "g",
        time: "00:54:13",
        text: "Ordinary World",
        quote: "it took me into another level as a director",
        source: "our Library",
      },
      {
        when: "1995",
        sort: 1995,
        who: "h",
        speaker: "James St. James",
        time: "00:50:01",
        text: "James on White Lines",
        quote:
          "I believe in my heart of hearts, I will die on this hill, that Duran Duran's White Lines is better than Grandmaster Flash's.",
        source: "our Library",
      },
      {
        when: "1995",
        sort: 1995,
        who: "h",
        speaker: "James St. James",
        time: "00:00:29",
        text: "James names Alanis Morissette’s You Oughta Know among his videos",
        source: "our Library",
      },
      {
        when: "",
        sort: 1993,
        who: "g",
        time: "00:59:58",
        text: "INXS’s last video, Searching, shot in San Francisco",
      },
      {
        when: "2019",
        sort: 2019,
        who: "g",
        time: "00:09:41",
        text: "Cleopatra Records release The Tea Set’s singles",
        quote: "So 2019, an album came out.",
        source: "our Library",
      },
      {
        when: "",
        sort: 2021,
        who: "h",
        speaker: "James St. James",
        time: "00:01:09",
        text: "Creative Vandal, the documentary about him",
        quote: "Won a California Music Video Award for best feature music film or documentary.",
      },
      {
        when: "",
        sort: 2021,
        who: "g",
        time: "00:21:03",
        text: "A book on Malcolm’s Duck Rock years",
        quote: "I just signed a book deal with Rizzoli",
      },
      {
        when: "",
        sort: 2021,
        who: "g",
        time: "00:54:34",
        text: "Ordinary World today",
        quote: "it's had over 150 million views",
      },
      {
        when: "",
        sort: 2021,
        who: "g",
        time: "00:06:49",
        text: "His daughter gives him a little stick-and-poke anarchy sign",
      },
      {
        when: "9 JUL 2025",
        sort: 2025,
        who: "h",
        speaker: "James St. James",
        time: "01:00:44",
        text: "James wants a part two",
        quote: "I feel like I have like five pages of notes that I never even got.",
        source: "our episode page",
      },
      {
        when: "",
        sort: 2021,
        who: "h",
        speaker: "Fenton or Randy",
        time: "01:02:14",
        text: "",
        quote: "you've really been an inspiration in so many ways to so many people",
      },
      {
        when: "",
        sort: 2021,
        who: "g",
        time: "01:02:06",
        text: "",
        quote: "I've always loved James.",
      },
    ],
  },
  // Pilot (step 2): James St. James, from the r10p mock-up data (Redesign/r10-workdir/gen/jss_data.py)
  s06e01: {
    pronoun: "his",
    wear: ["satin champagne", "frames burgundy", "beads amber", "beads gold"],
    intro: [
      "James St. James grew up between Florida and Michigan, hiding in Warhol's POPism and planning his escape to New York.",
      "At NYU he met Lisa Edelstein on day one, and within months the two of them were downtown celebutantes in Newsweek.",
      "He did the door at the Tunnel and the World, wrote for FAD, Project X and OutWeek, and watched the Club Kids rise around Michael Alig.",
      "His book Disco Bloodbath became the film Party Monster, and his novel Freak Show became a film too.",
      "Since 2021 he has hosted Night Fever, and here, for once, he takes the guest chair.",
    ],
    quoteOn: "on wanting to be an it boy",
    guestQuotes: [
      {
        who: "Dianne Brill",
        episode: "s01e01",
        time: "00:05:21",
        quote:
          "I remember that with your lunchbox and your bounce and all your James-ness and yeah, like who is that guy? Who's that kid? He's adorable.",
        on: "meeting young James",
      },
      {
        who: "Michael Musto",
        episode: "s01e02",
        time: "00:03:24",
        quote:
          "James, the second you arrived, you were very socially savvy. You really did not need a lot of help.",
        on: "James arriving downtown",
      },
      {
        who: "Ernie Glam",
        episode: "s01e05",
        time: "00:28:02",
        quote: "James had this great ability just to bounce up to you and set you at ease",
        on: "the famous James greeting",
      },
      {
        who: "Miss Guy",
        episode: "s03e10",
        time: "00:20:50",
        quote: "You had long blonde hair and maybe sequin pants on and pumps and a blazer.",
        on: "the first time she saw him",
      },
      {
        who: "Desi Santiago",
        episode: "s06e09",
        time: "00:13:01",
        quote:
          "James, you were definitely like this, like, shape-shifting creature to me and I think I modeled myself a bit after that.",
        on: "James as a shape-shifter",
      },
      {
        who: "Lincoln Palsgrove IV",
        episode: "s06e06",
        time: "01:03:38",
        quote: "you were just ubiquitous and you remained so through many iterations",
        on: "reading about James in Details",
      },
      {
        who: "Luis Xtravaganza Camacho",
        time: "00:19:21",
        quote: "Yeah, I think We saw James St. James there. Of course, we did.",
        on: "seeing James out",
        episode: "s01e08",
      },
      {
        who: "Joey Arias",
        time: "01:08:13",
        quote:
          "And all of us together with James St. James, that here we are, like still surviving in the world, arts, and we're at in our careers.",
        on: "still surviving",
        episode: "s01e10",
      },
    ],
    story: [
      {
        when: "Growing up",
        text: "Between his father in Florida and his mother in Michigan; bullied at school, he hides in POPism and dreams of downtown",
        time: "00:04:18",
      },
      {
        when: "1984",
        text: "Sees Dianne Brill in Vanity Fair: “why can’t there be it boys?”",
        time: "00:03:26",
      },
      {
        when: "Fall 1984",
        text: "NYU’s Experimental Theatre Wing; on day one he meets Lisa Edelstein: “you are going to be my Edie Sedgwick”",
        time: "00:14:56",
      },
      {
        when: "1985",
        text: "Within six months he is in Newsweek, a celebutante; Andy Warhol asks “who’s that?”",
        time: "00:30:52",
      },
      {
        when: "Late 80s",
        text: "His father cuts him off after a People photo in drag; he does the Tunnel door for Michael Alig, then the World",
        time: "00:24:41",
      },
      {
        when: "Early 90s",
        text: "Writes for FAD and Project X and the OutWeek column “Diary of a Mad Queen”; Marc Jacobs tells him “go and write”",
        time: "00:32:06",
      },
      {
        when: "1990s",
        text: "Miami Beach to write Super Freak, then L.A. and Michigan; back in New York in ’93",
        time: "00:34:05",
      },
      {
        when: "1999",
        text: "Fenton and Randy help him land the book deal: Disco Bloodbath, later Party Monster",
        time: "00:52:18",
      },
      {
        when: "Now",
        text: "Host of Night Fever, here in the guest chair for once",
        time: "00:00:32",
      },
    ],
    timeline: [
      {
        when: "",
        sort: 1978,
        who: "g",
        time: "00:04:18",
        text: "Grows up between his father in Florida and his mother in Michigan, bullied at school; reading is his way out",
      },
      {
        when: "1980",
        sort: 1980,
        who: "g",
        time: "00:04:36",
        text: "POPism shows him the scene he wants",
        quote: "a downtown scene in which weirdos were accepted and celebrated",
        source: "our Library page",
      },
      {
        when: "",
        sort: 1978,
        who: "g",
        time: "00:08:14",
        text: "His first day of high school, the opening of his novel Freak Show",
        quote: "I walked in thinking I was Liza Minnelli at Studio 54.",
      },
      {
        when: "",
        sort: 1978,
        who: "g",
        episode: "s04e08",
        time: "00:07:37",
        text: "Why the other kids picked on him",
        quote: "they were just mad at me because I was so flamboyant",
      },
      {
        when: "",
        sort: 1982,
        who: "g",
        time: "00:06:21",
        text: "Combs Who’s Who in America in the library and plans his move",
        quote: "I just knew that I had to get to New York and I was mapping it all out.",
      },
      {
        when: "",
        sort: 1982,
        who: "g",
        episode: "s05e02",
        time: "00:04:27",
        text: "At 15 he sneaks out to the clubs",
        quote:
          "I was 15 and did the same thing. Crawl out the window, rode my bike down the highway and went.",
      },
      {
        when: "",
        sort: 1982,
        who: "g",
        episode: "s05e01",
        time: "00:15:44",
        text: "Rocky Horror at 15 or 16 in Saginaw",
        quote: "it changed my life forever",
      },
      {
        when: "",
        sort: 1982,
        who: "g",
        episode: "s03e06",
        time: "00:09:54",
        text: "The Copa in Fort Lauderdale at 16",
        quote: "one drink that I would nurse for about four hours",
      },
      {
        when: "",
        sort: 1982,
        who: "g",
        episode: "s03e02",
        time: "00:03:21",
        text: "The Weather Girls at Backstreet in Fort Lauderdale, at about 16",
      },
      {
        when: "",
        sort: 1982,
        who: "g",
        episode: "s02e02",
        time: "01:06:46",
        text: "Drives two hours to an indie record store for the yellow vinyl of Wayne County, at 16",
      },
      {
        when: "",
        sort: 1982,
        who: "g",
        episode: "s03e10",
        time: "00:09:35",
        text: "Drives two hours for Interview and the Village Voice",
        quote: "My idols were all Truman Capote and Andy Warhol and John Waters.",
      },
      {
        when: "1984",
        sort: 1984,
        who: "g",
        episode: "s05e08",
        time: "00:06:38",
        text: "At 17 he sees John Sex in the Cars video",
        source: "our Jukebox years",
      },
      {
        when: "",
        sort: 1982,
        who: "g",
        episode: "s01e01",
        time: "00:01:39",
        text: "How he opens the very first Night Fever",
        quote:
          "We're going back to 1984. Little Jimmy Clark is stuck in Saginaw, Michigan, but he's been accepted to NYU.",
      },
      {
        when: "NOV 1983",
        sort: 1983,
        who: "g",
        time: "00:03:26",
        text: "Sees Dianne Brill with Sting in Vanity Fair, at the Limelight opening",
        quote:
          "obsessed with the idea of it girls. And I thought, well, why can't there be it boys?",
        source: "our Limelight page",
      },
      {
        when: "",
        sort: 1984,
        who: "g",
        time: "00:12:46",
        text: "Auditions for NYU Tisch with a Gertrude Stein-style monologue",
      },
      {
        when: "",
        sort: 1984.7,
        who: "g",
        time: "00:14:56",
        text: "Day one in Rubin Hall: he meets Lisa Edelstein",
        quote: "You are going to be my Edie Sedgwick.",
      },
      {
        when: "",
        sort: 1984.7,
        who: "o",
        speaker: "Lisa Edelstein",
        episode: "s01e03",
        time: "00:05:08",
        text: "Lisa remembers meeting him",
        quote: "I just loved you the minute I met you.",
      },
      {
        when: "",
        sort: 1984.7,
        who: "o",
        speaker: "Lisa Edelstein",
        episode: "s01e03",
        time: "00:06:36",
        text: "",
        quote: "James had a really amazing plan.",
      },
      {
        when: "",
        sort: 1984.7,
        who: "g",
        episode: "s03e01",
        time: "00:03:52",
        text: "He and Lisa dress up for Area from the NYU dorms",
        quote:
          "we were so intimidated because we kept hearing the stories about how scary the staff was",
      },
      {
        when: "",
        sort: 1984.7,
        who: "g",
        episode: "s01e02",
        time: "00:04:44",
        text: "Runs up to Michael Musto at Area: “I’m your biggest fan”",
        quote: "do you have any drink tickets",
      },
      {
        when: "",
        sort: 1985,
        who: "g",
        episode: "s01e02",
        time: "00:04:44",
        text: "With Musto at the New Music Seminar, a kid with a mohawk walks up",
        quote: "my name's RuPaul and I'm going to be a big star",
      },
      {
        when: "",
        sort: 1985,
        who: "o",
        speaker: "Dianne Brill",
        episode: "s01e01",
        time: "00:05:21",
        text: "Dianne remembers young James",
        quote: "I remember that with your lunchbox and your bounce and all your James-ness",
      },
      {
        when: "",
        sort: 1985,
        who: "o",
        speaker: "Michael Musto",
        episode: "s01e02",
        time: "00:03:24",
        text: "",
        quote: "James, the second you arrived, you were very socially savvy.",
      },
      {
        when: "",
        sort: 1985,
        who: "g",
        time: "00:30:52",
        text: "A Newsweek feature makes him a celebutante",
      },
      {
        when: "",
        sort: 1985,
        who: "g",
        time: "00:21:51",
        text: "On the steps of a fashion show, Warhol asks Benjamin Liu who he is",
        quote: "And Andy said, who's that?",
      },
      {
        when: "",
        sort: 1985,
        who: "g",
        time: "00:21:51",
        text: "The paper fashion show at Limelight",
        quote: "Andy was on the balcony watching me and taking pictures",
      },
      {
        when: "1985–86",
        sort: 1985,
        who: "g",
        time: "00:19:00",
        text: "Meets Fenton and Randy backstage through Nelson Sullivan",
        source: "our S6 E1 reference list",
      },
      {
        when: "",
        sort: 1985,
        who: "h",
        speaker: "Fenton Bailey",
        time: "00:16:14",
        text: "The hosts remember him at the Cat Club",
        quote: "James came around with Lisa E. and was just so charming and friendly.",
      },
      {
        when: "",
        sort: 1985,
        who: "g",
        episode: "s02e10",
        time: "00:01:39",
        text: "The party for Fellini’s Ginger and Fred, in 1986 as he remembers it",
        quote: "it put me and Lisa on the map socially",
      },
      {
        when: "1985",
        sort: 1985,
        who: "g",
        episode: "s06e07",
        time: "00:02:04",
        text: "Reads from his diary about the Palladium opening and Sally Randall",
        source: "our Palladium page",
      },
      {
        when: "",
        sort: 1985,
        who: "o",
        speaker: "Miss Guy",
        episode: "s03e10",
        time: "00:20:50",
        text: "Miss Guy’s first sight of him",
        quote: "You had long blonde hair and maybe sequin pants on and pumps and a blazer.",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        episode: "s04e10",
        time: "00:49:17",
        text: "His first party, at the Cat Club",
        quote: "My first party I ever threw was Vulcan Death Grip",
      },
      {
        when: "1987",
        sort: 1987,
        who: "g",
        episode: "s01e03",
        time: "00:40:12",
        text: "Warhol’s memorial, 1 April, read from his diary",
        quote: "we were convinced that it was an art world hoax",
        source: "our S6 E1 reference list",
      },
      {
        when: "",
        sort: 1987,
        who: "g",
        time: "00:30:06",
        text: "After Warhol, the celebutante scene fades",
        quote: "I did not want to be a dinosaur.",
      },
      {
        when: "1987",
        sort: 1987,
        who: "g",
        time: "00:27:25",
        text: "Judges Michael Alig’s first party, the Filthy Mouth Contest at Danceteria",
        quote: "That's the first time I really remember connecting with him.",
        source: "our S6 E1 reference list",
      },
      {
        when: "",
        sort: 1987,
        who: "g",
        episode: "s01e03",
        time: "00:58:21",
        text: "",
        quote: "Everyone else was graduating and moving on in 87.",
      },
      {
        when: "",
        sort: 1987,
        who: "o",
        speaker: "Lisa Edelstein",
        episode: "s01e03",
        time: "00:57:11",
        text: "",
        quote: "87 was when I left that part of the scene",
      },
      {
        when: "",
        sort: 1987,
        who: "g",
        episode: "s01e08",
        time: "00:12:41",
        text: "The club kids go up to the Harlem balls as the House of Pancakes",
        quote: "it was the summer of 87",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        time: "00:24:41",
        text: "His father sees him in drag in People and cuts him off; he takes the Tunnel door for Michael",
        quote: "I didn't want to be his plus one. I wanted to be my own person.",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        time: "00:26:23",
        text: "Then the door of the World",
        quote: "resetting myself mentally by working in a club",
      },
      {
        when: "",
        sort: 1989,
        who: "o",
        speaker: "Lincoln Palsgrove IV",
        episode: "s06e06",
        time: "00:23:03",
        text: "Lincoln on James at the World door",
        quote: "You were doing boy, James, St. James. You were doing Steven Sprouse.",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        episode: "s06e06",
        time: "00:25:48",
        text: "His door rules",
        quote: "you wanted more girls than guys in the club",
      },
      {
        when: "",
        sort: 1989,
        who: "o",
        speaker: "Luis Xtravaganza",
        episode: "s01e08",
        time: "00:19:04",
        text: "",
        quote: "I saw you there",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        episode: "s01e04",
        time: "00:30:28",
        text: "The first Disco 2000",
        quote: "I guess that was 89, probably. 89, 90.",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        episode: "s02e09",
        time: "00:27:23",
        text: "Throws a Red Zone party for Anna Banana",
        quote: "Michael said, oh, James will throw a party.",
      },
      {
        when: "",
        sort: 1989,
        who: "o",
        speaker: "Christopher Comp",
        episode: "s05e07a",
        time: "00:02:06",
        text: "Christopher on living with James at Riverbank West",
        quote: "you took me in",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        episode: "s05e07a",
        time: "00:15:16",
        text: "Christopher draws his eyebrows on every night",
        quote: "will you put my eyebrows on please?",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        episode: "s03e03",
        time: "00:01:36",
        text: "First sees Kevin Aviance",
        quote: "1990 in Washington, D.C. at Trax.",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        episode: "s01e09",
        time: "00:02:20",
        text: "",
        quote: "considered ancient at 25",
      },
      {
        when: "",
        sort: 1989,
        who: "o",
        speaker: "Amanda Lepore",
        episode: "s05e03",
        time: "00:32:16",
        text: "Amanda knew him from the Joan Rivers show, then a trip to Chicago in a beaded look",
        quote: "I was really impressed with your look",
      },
      {
        when: "",
        sort: 1989,
        who: "g",
        episode: "s04e08",
        time: "00:12:57",
        text: "Spots Richie Rich in FAD and puts him on the Project X list",
      },
      {
        when: "",
        sort: 1991,
        who: "g",
        time: "00:32:06",
        text: "Marc Jacobs tells him the clubs are the celebration, not the work",
        quote: "You have to write. James, go and write.",
      },
      {
        when: "",
        sort: 1991,
        who: "h",
        speaker: "Fenton Bailey",
        time: "00:33:31",
        text: "",
        quote: "Diary of a Mad Queen is when I first noticed you",
      },
      {
        when: "",
        sort: 1991,
        who: "g",
        time: "00:34:05",
        text: "Goes to Miami Beach to write Super Freak",
        quote: "a muscle that I didn't know that I had",
      },
      {
        when: "",
        sort: 1991,
        who: "h",
        speaker: "Fenton Bailey",
        time: "00:35:39",
        text: "Fenton and Randy grow closest to him once he comes to L.A.",
      },
      {
        when: "",
        sort: 1991,
        who: "g",
        time: "00:49:04",
        text: "In a Traverse City bar he sees RuPaul’s Supermodel video",
        quote: "They're turning drag queens into superstars. I've got to get back.",
      },
      {
        when: "",
        sort: 1991,
        who: "o",
        speaker: "Richie Rich",
        episode: "s04e08",
        time: "00:20:15",
        text: "",
        quote: "He's out of town writing a book",
      },
      {
        when: "",
        sort: 1994,
        who: "g",
        episode: "s04e08",
        time: "00:19:58",
        text: "",
        quote: "when I came back in 93",
      },
      {
        when: "",
        sort: 1994,
        who: "g",
        episode: "s06e10",
        time: "00:02:31",
        text: "",
        quote: "I became aware of you, I think, at Club USA in 1993",
      },
      {
        when: "",
        sort: 1994,
        who: "o",
        speaker: "Kenneth Hash",
        episode: "s06e10",
        time: "00:23:48",
        text: "Kenny remembers someone buying James the pizza outfit",
      },
      {
        when: "",
        sort: 1994,
        who: "g",
        episode: "s02e07",
        time: "00:23:07",
        text: "The club kids take over Paris",
        quote: "I was wearing that pizza outfit and everybody hated me for it",
      },
      {
        when: "",
        sort: 1994,
        who: "o",
        speaker: "Christina Visca",
        episode: "s06e02",
        time: "00:44:59",
        text: "Christina comped him at the Sound Factory",
        quote: "I used to comp James and his 30 guests",
      },
      {
        when: "",
        sort: 1994,
        who: "o",
        speaker: "Really Denise",
        episode: "s05e07b",
        time: "01:02:07",
        text: "Really Denise on the Times Square outlaw party",
        quote: "there's footage of you throwing out burgers",
      },
      {
        when: "1996",
        sort: 1996,
        who: "g",
        time: "00:37:23",
        text: "On the 1996 killing of Angel Melendez by Michael Alig, and how he sees it now",
        source: "our S6 E1 reference list",
      },
      {
        when: "",
        sort: 1994,
        who: "g",
        episode: "s03e08",
        time: "00:44:31",
        text: "",
        quote: "97 is when I got sober",
      },
      {
        when: "1998",
        sort: 1998,
        who: "g",
        time: "00:42:25",
        text: "Shampoo Horns, the club kid movie",
        quote: "It starred me and Michael and Richie Rich and Junkie Jonathan and the twins.",
        source: "our S6 E1 reference list",
      },
      {
        when: "1999",
        sort: 1999,
        who: "g",
        time: "00:52:18",
        text: "Fenton and Randy help him land the book deal",
        source: "our Library page",
      },
      {
        when: "2003",
        sort: 2003,
        who: "g",
        time: "00:02:24",
        text: "On the Party Monster red carpet, Randy whispers in his ear",
        quote: "sound bites, James. They want sound bites, not your life story.",
        source: "our S6 E1 reference list",
      },
      {
        when: "",
        sort: 1999,
        who: "g",
        episode: "s06e04",
        time: "00:00:14",
        text: "Raja did his make-up for the Outfest Party Monster premiere",
      },
      {
        when: "",
        sort: 1999,
        who: "o",
        speaker: "Larry Tee",
        episode: "s03e08",
        time: "00:46:09",
        text: "",
        quote: "That was quite an inspiring book. You caught the scene so well in Party Monster.",
      },
      {
        when: "",
        sort: 1999,
        who: "o",
        speaker: "Cherry Vanilla",
        episode: "s03e05",
        time: "01:16:35",
        text: "",
        quote: "And I love your movie by the way and your book.",
      },
      {
        when: "2017",
        sort: 2017,
        who: "g",
        time: "00:08:00",
        text: "His novel Freak Show opens with his first day of high school",
        source: "our S6 E1 reference list",
      },
      {
        when: "30 AUG 2021",
        sort: 2021,
        who: "g",
        episode: "s01e01",
        time: "00:00:26",
        text: "The first Night Fever",
        quote: "Hello, I'm James St. James. Welcome to Night Fever.",
        source: "our episode page",
      },
      {
        when: "",
        sort: 2021,
        who: "g",
        episode: "s04e07",
        time: "00:00:50",
        text: "Co-editor of the WOW Report with Trey Speegle for ten years",
      },
      {
        when: "",
        sort: 2021,
        who: "g",
        time: "00:36:50",
        text: "Says he now disavows what he did and said for Michael Alig",
      },
      {
        when: "MAY 2026",
        sort: 2026,
        who: "g",
        time: "00:23:34",
        text: "Still runs up to people, like Tom Daley at a premiere",
        quote: "I still do it to this very day.",
        source: "our S6 E1 reference list",
      },
      {
        when: "",
        sort: 2021,
        who: "h",
        speaker: "Randy Barbato",
        time: "00:01:29",
        text: "",
        quote: "You are the originator.",
      },
      {
        when: "",
        sort: 2021,
        who: "g",
        time: "00:00:32",
        text: "Takes the guest chair: “Oh my God, it’s me”",
      },
    ],
  },
  s04e01: {
    pronoun: "her",
    intro: [
      "Daphne Guinness spent her childhood summers in an old monastery above Cadaqués, where Salvador Dalí told her to save the snails her mother was cooking.",
      "In the 80s she lived in New York with her sister Catherine, and Steve Rubell was the only one who could get her out of the house.",
      "Isabella Blow spotted her across the room at Claridge's, changed her life and introduced her to David LaChapelle, her closest collaborator ever since.",
      "David Bowie told Tony Visconti she could be a pop star, and Tony has produced her albums since Optimist in Black.",
      "In the AFTERPARTY she tells James and Fenton about changing clothes in the Barneys window and her new album, Sleep.",
    ],
    quoteOn: "on writing a song",
    wear: ["jacket black", "silk scarf cream", "tortoiseshell", "nail red"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "Fenton Bailey",
        time: "00:01:28",
        quote:
          "It feels very propitious to be doing this with you. Night fever at the time of the eclipse.",
        on: "recording on the eclipse",
      },
      {
        who: "Fenton Bailey",
        time: "00:02:44",
        quote:
          "Daphne, this happens a lot. Don't worry about it. James is always being hauled away by security.",
        on: "James and her bodyguards",
      },
      {
        who: "James St. James",
        time: "00:19:45",
        quote: "Dali was wonderful, but Gala was very standoffish and very unapproachable.",
        on: "Dalí and Gala",
      },
      {
        who: "James St. James",
        time: "00:20:58",
        quote: "I see your face in hers.",
        on: "her grandmother Diana Mitford",
      },
      {
        who: "James St. James",
        time: "00:42:38",
        quote:
          "When you're all gussied up in some fabulous outfit and walking down the street, people have to go a little bananas when they see you.",
        on: "walking down the street",
      },
      {
        who: "James St. James",
        time: "01:04:15",
        quote: "Next time I see you, I promise I won't lunge at you.",
        on: "the goodbye",
      },
    ],
    story: [
      { when: "Cadaqués", text: "Summers in an old monastery above the village", time: "00:12:14" },
      {
        when: "Salvador Dalí",
        text: "Tells her to save the snails her mother cooks",
        time: "00:16:20",
      },
      {
        when: "England",
        text: "Back at school nobody believes her summers; detention",
        time: "00:18:42",
      },
      { when: "1980s", text: "Lives in New York with her sister Catherine", time: "00:30:31" },
      {
        when: "Steve Rubell",
        text: "The only one who gets her out of the house",
        time: "00:31:30",
      },
      { when: "Claridge's", text: "Isabella Blow spots her across the room", time: "00:36:36" },
      {
        when: "David LaChapelle",
        text: "Isabella's biggest gift: 25 years of work together",
        time: "00:45:17",
      },
      { when: "Barneys", text: "Changes her clothes in the shop window", time: "00:07:43" },
      {
        when: "Ireland",
        text: "Writes her first songs after her brother's death",
        time: "00:08:26",
      },
      {
        when: "David Bowie",
        text: "Tells Tony Visconti she could be a pop star",
        time: "00:07:20",
      },
      { when: "2024", text: "Sleep, her new album, just out", time: "00:00:38" },
    ],
  },
  s04e02: {
    pronoun: "his",
    intro: [
      "Mickey Boardman was born in Chicago, majored in Spanish and moved to New York to study fashion at Parsons.",
      "He interned at Paper, took over the phones when Maggie McCormick quit, and after he failed a class at Parsons he never left.",
      "His first interview, Rupert Everett on the Peninsula Hotel roof, paid $35, and he has been Paper's Mr. Mickey for some 30 years.",
      "In 2014 he suggested making the Kim Kardashian issue all about breaking the internet.",
      "In the AFTERPARTY he tells James, Fenton and Randy about Paper's family, getting sober and his bad movie club with Lynn Yaeger and Michael Musto.",
    ],
    quoteOn: "on blending in",
    wear: ["polo black", "glasses black"],
    guestQuotes: [
      {
        who: "Michael Musto",
        episode: "s01e02",
        time: "00:02:18",
        quote:
          "Mr. Mickey took me to a dinner at a place called Veronica at a photographic museum, and it was just like nothing had ever changed.",
        on: "dinner with Mr. Mickey",
      },
    ],
    hostQuotes: [
      {
        who: "Randy Barbato",
        time: "01:03:47",
        quote:
          "I think that paper was actually, James, a big inspiration also behind the whole idea of doing Night Fever.",
        on: "Paper and Night Fever",
      },
      {
        who: "James St. James",
        time: "00:04:18",
        quote: "Let's do the Mr. Mickey origin story. You're an Illinois boy.",
        on: "the origin story",
      },
      {
        who: "James St. James",
        time: "00:36:29",
        quote: "Of course, we have to have both Lauren and Lynn on the show",
        on: "Lauren Ezersky and Lynn Yaeger",
      },
      {
        who: "James St. James",
        time: "01:10:43",
        quote:
          "No one else will ever play these games, so I'm probably just gonna call you sometimes at three in the morning",
        on: "the lightning round",
      },
      {
        who: "Fenton Bailey",
        time: "01:03:36",
        quote: "Well, Mickey, it's always, it's always such a pleasure to talk to you.",
        on: "the goodbye",
      },
    ],
    story: [
      {
        when: "Chicago",
        text: "Born there; Mr. GQ in designer jeans, friends with the cheerleaders",
        time: "00:13:39",
      },
      {
        when: "Spain",
        text: "A Spanish major; meets Alex Kuczynski, who leads him to Paper",
        time: "00:04:47",
      },
      {
        when: "Parsons",
        text: "Moves to New York to study fashion; fails a senior-year class",
        time: "00:05:50",
      },
      {
        when: "Paper",
        text: "Interns, then takes over Maggie McCormick's phones",
        time: "00:18:33",
      },
      {
        when: "Rupert Everett",
        text: "His first interview: 250 words for $35, on the Peninsula roof",
        time: "00:23:13",
      },
      {
        when: "Wigstock",
        text: "His first big feature, still in Tompkins Square Park",
        time: "00:24:50",
      },
      { when: "Rehab", text: "Kim Hastreiter: go to rehab or leave Paper", time: "00:32:45" },
      {
        when: "Fashion Week",
        text: "Lauren Ezersky introduces him to Lynn Yaeger on the press bus",
        time: "00:36:27",
      },
      {
        when: "2014",
        text: "Break the Internet: Kim Kardashian, shot by Jean-Paul Goude",
        time: "00:44:19",
      },
      {
        when: "Now",
        text: "Paper's director of special projects, some 30 years on",
        time: "00:00:45",
      },
    ],
  },
  s04e03: {
    pronoun: "her",
    intro: [
      "Bebe Buell drove her parents' Cadillac to Georgetown at 17, and in 1972 Eileen Ford brought her to New York to model.",
      "Max's Kansas City became her rock and roll gallery, where she sat at Andy Warhol's table, saw Bowie's first Ziggy night and found her way thanks to the drag queens.",
      "She was a Playboy Playmate, Todd Rundgren's partner through the 70s and a lifelong friend of Mick Jagger, who took her to John Lennon's for her 21st birthday.",
      "In the 80s she sang with the B-Sides and the Gargoyles, then managed her daughter Liv Tyler's career.",
      "In the AFTERPARTY she tells James and Fenton why she is not a groupie and about her memoirs, Rebel Heart and Rebel Soul.",
    ],
    quoteOn: "on finding Max's",
    wear: ["leopard tan", "top black", "earbud turquoise"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:04:33",
        quote: "So you were a model who was a muse to many men. And I think that's the difference.",
        on: "not a groupie",
      },
      {
        who: "James St. James",
        time: "00:05:30",
        quote:
          "you describe Max's in Rebel Soul as being filled with rock stars, poets, drag queens, drug dealers, drug addicts, sluts, movie stars, photographers, and hustlers, all making live theater every single night.",
        on: "Max's in Rebel Soul",
      },
      {
        who: "James St. James",
        time: "00:19:26",
        quote: "we can stop right there because I'm living through you right now.",
        on: "tea with Dalí",
      },
      {
        who: "James St. James",
        time: "00:53:40",
        quote:
          "But that feeling of walking in with Led Zeppelin, it must have, I mean, it must have been pretty heady",
        on: "Led Zeppelin",
      },
      {
        who: "James St. James",
        time: "01:11:29",
        quote:
          "But there's more heart, there's more heart to your soul than there was soul to your heart.",
        on: "Rebel Heart and Rebel Soul",
      },
      {
        who: "James St. James",
        time: "01:13:38",
        quote: "But this is gonna be an amazing episode and we could do a whole series with you.",
        on: "the goodbye",
      },
    ],
    story: [
      {
        when: "Georgetown",
        text: "At 17 takes her parents' Cadillac and meets the glitter kids",
        time: "00:08:50",
      },
      { when: "1972", text: "Eileen Ford brings her to New York to model", time: "00:07:14" },
      {
        when: "Max's Kansas City",
        text: "Her rock and roll gallery; the drag queens show her the way",
        time: "00:05:13",
      },
      {
        when: "St. Regis",
        text: "Dalí puts her magazines on his tab and asks her up to tea",
        time: "00:16:46",
      },
      {
        when: "Max's",
        text: "Bowie walks in with orange hair: his new Ziggy look",
        time: "00:23:19",
      },
      { when: "1973", text: "Her first Playboy pictorial, Lingering Lingerie", time: "00:46:29" },
      { when: "1974", text: "Meets Jimmy Page in the Riot House elevator", time: "00:50:03" },
      {
        when: "1974",
        text: "Mick Jagger takes her to John Lennon's for her 21st",
        time: "00:54:13",
      },
      { when: "1980s", text: "Sings with the B-Sides and the Gargoyles", time: "01:05:34" },
      {
        when: "1991",
        text: "It becomes public that Liv's father is Steven Tyler",
        time: "01:06:31",
      },
      {
        when: "Now",
        text: "Rebel Soul, her second memoir, written during COVID",
        time: "01:10:24",
      },
    ],
  },
  s04e04: {
    pronoun: "his",
    intro: [
      "Zaldy tied bedsheets into gowns as a boy, went to art school in Los Angeles and came to New York around 1987 to study at FIT.",
      "At the Tunnel he found his people among the Club Kids, won Miss Boy Bar in Japanese drag and became Mathu Andersen's creative partner.",
      "Paris designers looked at his design book and told him to model, so he walked for Westwood, Gaultier and Mugler and starred in a Levi's ad.",
      "He has dressed RuPaul for decades, won three Emmys for Drag Race and designed tours for Michael Jackson and Britney Spears.",
      "In the AFTERPARTY he tells James, Fenton and Randy about the House of Donna Karan at the Love Ball and the Levi's taxi.",
    ],
    quoteOn: "on glitter",
    wear: ["top black", "print grey"],
    guestQuotes: [
      {
        who: "Really Denise",
        episode: "s05e07b",
        time: "00:45:12",
        quote:
          "So, actually, I remember Zaldy dressed up as a zebra and Zaldy was dancing in a cage in this outfit.",
        on: "Zaldy in a cage",
      },
      {
        who: "Susanne Bartsch",
        episode: "s02e03",
        time: "00:54:53",
        quote:
          "I mean, one thing I really loved about the club life was club life and my work was working with Mathu and Zaldy.",
        on: "her party invitations",
      },
      {
        who: "Raja",
        episode: "s06e04",
        time: "00:41:32",
        quote:
          "I had a binder that I held a picture of Mathu and Zaldy that I had found in a magazine. In high school, I'm talking like I'm 15.",
        on: "the picture in her school binder",
      },
      {
        who: "Waltpaper",
        episode: "s01e06",
        time: "00:49:36",
        quote: "And then Mathu and Zaldy were walking by because they were rehearsing for a",
        on: "rehearsing at Club USA",
      },
      {
        who: "Connie Fleming",
        episode: "s02e05",
        time: "00:16:12",
        quote: "Third Miss Boybar, Perfidia found Zaldy.",
        on: "the third Miss Boy Bar",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:01:22",
        quote: "And you were so young. We were all so young back then.",
        on: "the Levi's ad",
      },
      {
        who: "James St. James",
        time: "00:32:18",
        quote: "I will never forget, just I'd never seen anything like that before.",
        on: "the House of Donna Karan at the Love Ball",
      },
      {
        who: "James St. James",
        time: "01:02:58",
        quote:
          "all these stories need to be collected. You need to, you need to start writing them down. And you need a biography, baby.",
        on: "writing it down",
      },
      {
        who: "James St. James",
        time: "01:03:48",
        quote: "And more successful and more beautiful now than you were 40 years ago.",
        on: "now",
      },
      {
        who: "James St. James",
        time: "01:04:19",
        quote: "I'm so inspired by you every time I see your name somewhere. So keep it going.",
        on: "the goodbye",
      },
    ],
    story: [
      { when: "Bedsheets", text: "As a boy, drapes and ties sheets into gowns", time: "00:10:53" },
      { when: "Los Angeles", text: "Art school and the underground clubs", time: "00:15:20" },
      { when: "1987-88", text: "Arrives in New York and goes to FIT", time: "00:16:51" },
      { when: "The Tunnel", text: "Finds his people among the Club Kids", time: "00:19:18" },
      {
        when: "Boy Bar",
        text: "Wins Miss Boy Bar in Japanese drag, then skips the reign",
        time: "00:23:03",
      },
      {
        when: "Mathu Andersen",
        text: "Ten years as creative partners; Susanne dresses them as twins",
        time: "00:25:16",
      },
      {
        when: "Love Ball",
        text: "The House of Donna Karan: cast faces peel off into aliens",
        time: "00:32:03",
      },
      { when: "Paris", text: "Goes with his design book and comes back a model", time: "00:30:56" },
      {
        when: "Levi's",
        text: "The taxi commercial, shot in a closed Times Square",
        time: "00:42:28",
      },
      {
        when: "RuPaul",
        text: "Decades of gowns, 13 or 14 a season; three Emmys",
        time: "00:04:28",
      },
      { when: "Michael Jackson", text: "Designs the This Is It tour wardrobe", time: "00:52:31" },
    ],
  },
  s04e05: {
    pronoun: "his",
    intro: [
      "Dustin Pittman turned a barn in the Adirondacks into his first studio and worked on The Sterile Cuckoo as a teenager, where Liza Minnelli told him to think about New York.",
      "He moved there at the end of the 60s, and Ingrid Superstar dragged him from Bethesda Fountain to the Factory, where he and Andy Warhol hit it off.",
      "He shot the back room at Max's Kansas City, the Velvet Underground upstairs, Studio 54 and Danceteria, and made underground films with Taylor Mead and Jackie Curtis.",
      "He still photographs New York's nights, and his book New York After Dark is out with Rizzoli.",
      "In the AFTERPARTY he tells James, Fenton and Randy about the window between the Summer of Love and the AIDS crisis.",
    ],
    quoteOn: "on style in those days",
    wear: ["cap black", "T-shirt charcoal"],
    guestQuotes: [
      {
        who: "Lauren Ezersky",
        episode: "s04e06",
        time: "00:11:41",
        quote: "Oh, he's great. Dustin's great. He's been around too.",
        on: "Dustin",
      },
      {
        who: "Lauren Ezersky",
        episode: "s04e06",
        time: "00:11:08",
        quote:
          "I was at a party for Dustin Pittman last night and I saw a lot of old faces that I hadn't seen in a long time.",
        on: "his party",
      },
    ],
    hostQuotes: [
      {
        who: "Fenton Bailey",
        time: "00:06:58",
        quote:
          "these people have become just so iconic that it's hard to imagine that they were ever just real people that you just could have real interaction with.",
        on: "stars as real people",
      },
      {
        who: "Randy Barbato",
        time: "00:21:53",
        quote: "It seems like from a DNA point of view, photography is in your family, right?",
        on: "photography in the family",
      },
      {
        who: "James St. James",
        time: "00:47:04",
        quote: "It's gone. We have to document everybody before they go.",
        on: "documenting everybody",
      },
      {
        who: "James St. James",
        time: "00:48:53",
        quote: "It's been such a pleasure catching up with you. Congratulations on the new book.",
        on: "New York After Dark",
      },
    ],
    story: [
      {
        when: "Adirondacks",
        text: "His first studio in a barn, his cows Heidi and Flower as models",
        time: "00:12:01",
      },
      {
        when: "The Sterile Cuckoo",
        text: "A teenage production assistant; Liza Minnelli tells him to go to New York",
        time: "00:10:40",
      },
      { when: "Late 1960s", text: "Moves to New York", time: "00:00:43" },
      {
        when: "Bethesda Fountain",
        text: "Ingrid Superstar drags him to the Factory",
        time: "00:19:18",
      },
      {
        when: "Max's Kansas City",
        text: "The back room; shoots the Velvet Underground upstairs",
        time: "00:03:40",
      },
      {
        when: "Taylor Mead",
        text: "Underground films together, one in a boat on a pond",
        time: "00:04:21",
      },
      {
        when: "Grove Press",
        text: "Late films in Barney Rosset's basement screening room",
        time: "00:24:00",
      },
      {
        when: "Studio 54",
        text: "Access to everything; knows Ian and Steve well",
        time: "00:01:02",
      },
      { when: "Danceteria", text: "A series of bathroom pictures", time: "00:37:08" },
      { when: "Now", text: "New York After Dark, his book with Rizzoli", time: "00:01:32" },
    ],
  },
  s04e06: {
    pronoun: "her",
    // SEO fix 1 (Lisa, 21 Dec 2026, deepened 23 Dec): the first two sentences answer "who is Lauren Ezersky" (phones show
    // just these two), then her story; dated facts in the story carry one outside source each.
    intro: [
      "Lauren Ezersky is the New York fashion journalist who hosted and produced Behind the Velvet Ropes, the cable fashion show that ran until 2012, and wrote the Lunch with Lauren interview column for Paper.",
      "On Night Fever (season 4, episode 6, August 2024) she tells James, Fenton and Randy about interviewing Alexander McQueen in bed, opening night at Studio 54 and why in New York your coat is your car.",
      "She grew up in Yonkers, a girl who dressed wild, loved fashion and never fit in anywhere, and sold gold jewelry up and down Seventh Avenue in the Garment District.",
      "She came on Behind the Velvet Ropes as a guest, took over its fashion slot and ended up making some 198 episodes herself, she says, and she interviewed Karl Lagerfeld twice.",
      "About 60 episodes are on YouTube, and the show now streams on WOW Presents Plus.",
    ],
    quoteOn: "on style",
    wear: ["satin black", "gold chain"],
    guestQuotes: [
      {
        who: "Mickey Boardman",
        episode: "s04e02",
        time: "00:36:40",
        quote:
          "you gotta love Lauren for many reasons, but she just went up and said, hey, you look interesting, who are you? I'm Lauren, I should be friends with you.",
        on: "meeting Lynn Yaeger",
      },
      {
        who: "Mickey Boardman",
        episode: "s04e02",
        time: "00:35:15",
        quote:
          "Back in the day in Fashion Week, they used to have a very glamorous bus, and Lynn was sitting with Lauren Ezersky.",
        on: "the Fashion Week bus",
      },
    ],
    hostQuotes: [
      // James in Mickey Boardman's episode (S4 E2), about Lauren: first, so the host limit keeps it.
      {
        who: "James St. James",
        episode: "s04e02",
        time: "00:36:29",
        quote: "Of course, we have to have both Lauren and Lynn on the show",
        on: "booking Lauren",
      },
      {
        who: "Fenton Bailey",
        time: "00:02:31",
        quote:
          "You know, everyone in the office was very excited when I said that you were our guest today.",
        on: "coming on the show",
      },
      {
        who: "Randy Barbato",
        time: "00:27:25",
        quote:
          "You were doing hairstyles, you were doing the fabric vendors, you were doing everything. And sometimes those are the more interesting than the big designers.",
        on: "Behind the Velvet Ropes",
      },
      {
        who: "Randy Barbato",
        time: "00:27:51",
        quote: "It's made a whole New York scene. You just got the real feel of what New York is.",
        on: "the New York scene",
      },
      {
        who: "James St. James",
        time: "00:34:25",
        quote: "I need to be home by nine and in bed by 10.",
        on: "going out now",
      },
      {
        who: "Randy Barbato",
        time: "00:47:31",
        quote:
          "That is the most wholesome advice. It's so nice to see you and it's been really fun spending time with you.",
        on: "the goodbye",
      },
    ],
    story: [
      { when: "Yonkers", text: "A girl who dressed wild and never fit in", time: "00:11:08" },
      {
        when: "Boston",
        text: "College at Northeastern; goes alone to the Other Side",
        time: "00:19:54",
      },
      { when: "Le Jardin", text: "The first club that floors her", time: "00:19:02" },
      { when: "1977", text: "Opening night at Studio 54", time: "00:09:39" },
      {
        when: "Garment District",
        text: "Sells gold jewelry, timed to everyone's payday",
        time: "00:17:18",
      },
      {
        when: "1984",
        text: "Behind the Velvet Ropes starts on Manhattan public-access TV as Earl Crittenden's nightlife show",
        time: "00:24:54",
        source: "Marcia Stevens Sherrill, Stylemakers: Inside Fashion (Monacelli Press, 2002)",
      },
      {
        when: "Behind the Velvet Ropes",
        text: "Takes over the fashion slot, then produces: 198 episodes",
        time: "00:24:17",
      },
      {
        when: "Early 1990s",
        text: "Host and executive producer of Behind the Velvet Ropes",
        source: "Marcia Stevens Sherrill, Stylemakers: Inside Fashion (Monacelli Press, 2002)",
      },
      { when: "Paper", text: "Lunch with Lauren, starting with Donna Karan", time: "00:07:19" },
      {
        when: "1999",
        text: "The Style Network, part of E!, picks up Behind the Velvet Ropes",
        source: "Marcia Stevens Sherrill, Stylemakers: Inside Fashion (Monacelli Press, 2002)",
      },
      {
        when: "2002",
        text: "New York magazine profiles her: in Japan, fans chant her name at the shows",
        source: "Amy Larocca, “Style Channeler”, New York magazine, 12 Sep 2002",
      },
      { when: "The Mercer", text: "Interviews Alexander McQueen in bed", time: "00:03:45" },
      {
        when: "Karl Lagerfeld",
        text: "They hit it off; a second interview at a Visionaire party",
        time: "00:05:41",
      },
      {
        when: "2012",
        text: "Behind the Velvet Ropes ends its run on the Style Network",
        source: "Collaborative Magazine, Hudson, 21 Mar 2019",
      },
      { when: "Now", text: "60 episodes on YouTube; a coat is your car", time: "00:02:42" },
      {
        when: "Now",
        text: "Behind the Velvet Ropes streams on WOW Presents Plus",
        source: "WOW Presents Plus, checked 13 Dec 2026",
      },
    ],
  },
  s04e07: {
    pronoun: "his",
    intro: [
      "Trey Speegle came to New York from Houston in 1980, started at Vogue at 21 and found his tribe downtown, with the door legend Haoui Montaug as his first boyfriend.",
      "At the Pyramid Club he was in the show five minutes after walking in, and from about 1984 he ran Straight to Hell on Sunday nights with John Waters, Fran Lebowitz and Quentin Crisp.",
      "His monthly Bad Boy nights brought the Gaiety's go-go boys to Danceteria and later to Limelight.",
      "He photographed the 80s on Polaroid, threw Quentin Crisp's 90th birthday party and co-edited the WOW Report with James for ten years.",
      "In the AFTERPARTY he tells James, Fenton and Randy about the Andy Warhol memorial poster and Keith Haring at the first Danceteria.",
    ],
    quoteOn: "on the Pyramid Club",
    wear: ["linen white", "tortoise brown"],
    guestQuotes: [
      {
        who: "Linda Simpson",
        episode: "s02e09",
        time: "00:17:44",
        quote:
          "So, you know who gave me the idea, actually, to approach Tabboo! was Trey Speegle. Because I was doing freelance work with Trey.",
        on: "the idea for the Pride float",
      },
      {
        who: "April Palmieri",
        episode: "s05e08",
        time: "00:27:58",
        quote: "And then he's on the back cover of the Polaroids book by Trey Speegle.",
        on: "the Polaroids book",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:19:28",
        quote:
          "Andy saw you from across the room and whispered, Oh my God, that's the coverboy from Straight to Hell.",
        on: "the Straight to Hell cover",
      },
      {
        who: "James St. James",
        time: "00:36:23",
        quote: "I mean, it was every night there was something that would just blow your mind.",
        on: "the Pyramid",
      },
      {
        who: "Fenton Bailey",
        time: "00:51:02",
        quote: "That was his last birthday.",
        on: "Quentin Crisp's 90th",
      },
      {
        who: "Fenton Bailey",
        time: "00:58:17",
        quote: "You've been like so many touch points.",
        on: "being everywhere",
      },
      {
        who: "Fenton Bailey",
        time: "01:00:44",
        quote: "The trouble about being a legend is you're dead, so you're none the wiser.",
        on: "legends",
      },
    ],
    story: [
      {
        when: "1980",
        text: "Arrives from Houston; Danceteria is his first club",
        time: "00:04:54",
      },
      { when: "Vogue", text: "Starts there at 21, paid partly in Polaroid film", time: "00:15:50" },
      {
        when: "Haoui Montaug",
        text: "His first New York boyfriend, the door legend",
        time: "00:07:04",
      },
      {
        when: "Straight to Hell",
        text: "A 19-year-old cover boy, shirtless in a photo booth",
        time: "00:19:19",
      },
      { when: "Pyramid Club", text: "In the show five minutes after walking in", time: "00:14:53" },
      {
        when: "About 1984",
        text: "Straight to Hell Sunday nights: John Waters, Fran Lebowitz, Quentin Crisp",
        time: "00:19:55",
      },
      {
        when: "Bad Boy",
        text: "Monthly men-only nights at Danceteria with the Gaiety's go-go boys",
        time: "00:22:54",
      },
      { when: "Vanity Fair", text: "His Polaroid of John Sex runs there", time: "00:16:14" },
      {
        when: "1987",
        text: "Pastes up the Andy Warhol memorial poster around the streets",
        time: "00:55:49",
      },
      { when: "Quentin Crisp", text: "Throws his 90th birthday party", time: "00:44:55" },
      { when: "Now", text: "A second book of 80s Polaroids", time: "00:54:44" },
    ],
  },
  s04e08: {
    pronoun: "his",
    intro: [
      "Richie Rich toured with the Ice Capades as a skater, his fashion school, and became a club kid in San Francisco doing make-overs at Burger King.",
      "Michael Alig flew him to New York for the Style Summit, and Amanda Lepore became his first friend at Hotel 17.",
      "Susanne Bartsch saw him roller-skating at Webster Hall and made him her assistant at the Chelsea Hotel.",
      "With Traver Rains he founded Heatherette, which put club kid fashion on the runway, with Naomi Campbell walking and Miss Piggy in the front row.",
      "In the AFTERPARTY he tells James, Fenton and Randy about Club USA's Raspberry Smash and his new line, Richerette.",
    ],
    quoteOn: "on Heatherette",
    wear: ["bowler black", "pearl", "lip pink"],
    guestQuotes: [
      {
        who: "Amanda Lepore",
        episode: "s05e03",
        time: "00:55:05",
        quote:
          "They showed it for the first time in the Heatherette show 'cause it was the Heatherette lipstick actually.",
        on: "the Heatherette lipstick",
      },
      {
        who: "James St. James",
        episode: "s06e01",
        time: "00:42:25",
        quote:
          "The club kid scene, yeah. And it starred me and Michael and Richie Rich and Junkie Jonathan and the twins. We were all sort of in it.",
        on: "Shampoo Horns",
      },
      {
        who: "Kenneth Hash",
        episode: "s06e10",
        time: "00:03:41",
        quote: "I believe I came and then Richie came.",
        on: "coming from San Francisco",
      },
      {
        who: "Joey Arias",
        episode: "s01e10",
        time: "00:52:20",
        quote:
          "And I started, you know, Richie Rich and so and so. And I started becoming friends with some of them.",
        on: "befriending the Club Kids",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:20:40",
        quote: "it's like magnets that attract and repel.",
        on: "Richie and Michael",
      },
      {
        who: "Fenton Bailey",
        time: "00:21:15",
        quote:
          "it's funny hearing your voice because more than anyone else I think I've talked to ever before or since you sound like Michael.",
        on: "his voice",
      },
      {
        who: "Fenton Bailey",
        time: "01:00:36",
        quote: "So good to see you. I find it so inspiring.",
        on: "the goodbye",
      },
      {
        who: "Fenton Bailey",
        time: "01:00:49",
        quote: "I'm glad you could tell all these stories.",
        on: "telling the stories",
      },
    ],
    story: [
      { when: "Ice Capades", text: "Tours as a skater: his fashion school", time: "00:34:00" },
      {
        when: "San Francisco",
        text: "Burger King make-overs, the Ivy and Colossus",
        time: "00:07:00",
      },
      { when: "Style Summit", text: "Michael Alig flies him to New York", time: "00:14:00" },
      { when: "Hotel 17", text: "Amanda Lepore is his first friend", time: "00:04:20" },
      { when: "Danilo", text: "Learns to airbrush wigs", time: "00:17:07" },
      {
        when: "Club USA",
        text: "The slide, the Mugler room and the Raspberry Smash",
        time: "00:22:15",
      },
      {
        when: "Joan Rivers",
        text: "Comperes a club kid fashion show on her talk show",
        time: "00:27:16",
      },
      {
        when: "Susanne Bartsch",
        text: "Sees him roller-skating and makes him her assistant",
        time: "00:41:13",
      },
      {
        when: "Heatherette",
        text: "Named after a salon client's answering-machine calls",
        time: "00:46:36",
      },
      {
        when: "Front row",
        text: "Miss Piggy, silent; Naomi Campbell on the runway",
        time: "00:49:15",
      },
      { when: "Now", text: "Richerette, a new generation on the runway", time: "00:02:07" },
    ],
  },
  s04e09: {
    pronoun: "her",
    intro: [
      "Susan Seidelman moved to New York in 1973 for film school at NYU, and pinned towels on the models at a Continental Baths fashion show.",
      "Her grandmother's $12,000 became the seed money for Smithereens, the first low-budget American indie in competition at Cannes.",
      "She cast Madonna as Susan in Desperately Seeking Susan, shot its club scene at Danceteria and went to the wedding.",
      "Then came Making Mr. Right, She-Devil with Meryl Streep and Roseanne Barr, and the Sex and the City pilot.",
      "In the AFTERPARTY she tells James and Fenton about her memoir, Desperately Seeking Something.",
    ],
    quoteOn: "on turning heartbreak into a film",
    wear: ["tortoiseshell", "gold hoop", "top black"],
    guestQuotes: [
      {
        who: "Ann Magnuson",
        episode: "s04e10",
        time: "00:56:38",
        quote:
          "Everybody was laughing and they really liked it. And her son, who had never seen it, her son said he it's now his favorite film of hers and thinks it's the funniest.",
        on: "Making Mr. Right at the Metrograph",
      },
      {
        who: "Ann Magnuson",
        episode: "s04e10",
        time: "00:57:02",
        quote: "Reevaluating and discussing Susan Seidelman's whole body of work.",
        on: "a new book on her films",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:01:35",
        quote:
          "I just watched smithereens for the first time this week. And I got to say I was blown away. I am obsessed.",
        on: "Smithereens",
      },
      {
        who: "James St. James",
        time: "00:35:56",
        quote:
          "It's a movie with two female leads, which is pretty much unheard of, you know, at that time.",
        on: "Desperately Seeking Susan",
      },
      {
        who: "James St. James",
        time: "00:41:31",
        quote: "it is the whole decade in three minutes.",
        on: "Into the Groove",
      },
      {
        who: "James St. James",
        time: "01:04:16",
        quote:
          "the idea that the city itself is a character, I think is something that you brought to it in that in that pilot episode",
        on: "the Sex and the City pilot",
      },
    ],
    story: [
      { when: "1973", text: "Moves to New York for film school", time: "00:04:56" },
      {
        when: "Continental Baths",
        text: "Pins towels on a fashion show's models",
        time: "00:20:19",
      },
      { when: "NYU", text: "Graduate film school, with 30 straight white men", time: "00:05:40" },
      { when: "Smithereens", text: "Made with $12,000 from her grandmother", time: "00:14:21" },
      { when: "Cannes", text: "Smithereens moves into the official competition", time: "00:15:10" },
      { when: "Peppermint Lounge", text: "Shoots Smithereens scenes there", time: "00:18:34" },
      { when: "1985", text: "Desperately Seeking Susan, with Madonna as Susan", time: "00:29:23" },
      {
        when: "Danceteria",
        text: "Madonna brings Into the Groove to the club shoot",
        time: "00:38:42",
      },
      { when: "Madonna's wedding", text: "Helicopters drown out the vows", time: "00:43:28" },
      { when: "She-Devil", text: "Meryl Streep and Roseanne Barr", time: "00:55:11" },
      {
        when: "Sex and the City",
        text: "Directs the pilot: the city as a character",
        time: "01:04:16",
      },
    ],
  },
  s04e10: {
    pronoun: "her",
    intro: [
      "Ann Magnuson grew up in Charleston, West Virginia, watching the world on PBS, and saw punk take off in London on her junior year abroad.",
      "In New York she ran Tom Scully's New Wave Vaudeville and managed Club 57 under a Polish church on St. Mark's Place, with lady wrestling and a misfits' prom.",
      "She moved on to the Pyramid and Danceteria and fronted Pulsallama, Bongwater and Vulcan Death Grip.",
      "She starred in The Hunger, Desperately Seeking Susan and Making Mr. Right, and on ABC's Anything But Love.",
      "In the AFTERPARTY she tells James and Randy about meeting Klaus Nomi across the bar at Max's.",
    ],
    quoteOn: "on the downtown clubs",
    wear: ["shawl oatmeal", "shawl shade"],
    guestQuotes: [
      {
        who: "Joey Arias",
        episode: "s01e10",
        time: "00:28:54",
        quote:
          "Instead of doing it every Tuesday, Ann started booking like events like Prom Night or Girls on Fire or Mud Wrestling or the Art Show.",
        on: "Club 57's theme nights",
      },
      {
        who: "Trey Speegle",
        episode: "s04e07",
        time: "00:33:27",
        quote:
          "I could see Andy, and I saw Ann walking towards him. And Andy took like a step back because he first thought she was really a nut, and then he realized it was her.",
        on: "Ann and Andy at the double show",
      },
      {
        who: "Brad Gooch",
        episode: "s05e05",
        time: "00:34:06",
        quote: "And Kenny put it on. And then Ann, I think, comes walking out.",
        on: "the first afternoon at Club 57",
      },
      {
        who: "Trey Speegle",
        time: "00:42:54",
        quote:
          "he made quite a famous documentary-style TV show called Made for TV with Ann Magnuson, where she performs as all of these different characters.",
        on: "Made for TV",
        episode: "s04e07",
      },
      {
        who: "April Palmieri",
        episode: "s05e08",
        time: "00:16:13",
        quote:
          'And from Club 57, we had, Ann Magnuson started "The Ladies Auxiliary of the Lower East Side."',
        on: "the Ladies Auxiliary",
      },
      {
        who: "Rudolf Piper",
        episode: "s01e07",
        time: "01:02:24",
        quote:
          "I remember, for instance, uh, Ann Magnuson, you know, she is she was unbelievable, she did great. Shows with Joey Arias. Then one day she came and said, I want to make an accordion show inside the elevator of the Danceteria. I said, Great.",
        on: "the accordion in the Danceteria elevator",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:49:17",
        quote: "My first party I ever threw was Vulcan Death Grip.",
        on: "Vulcan Death Grip",
      },
      {
        who: "James St. James",
        time: "01:06:26",
        quote:
          "it is so wonderful to talk to you. I'm so glad we finally got a chance to get you in the hot seat.",
        on: "the goodbye",
      },
      {
        who: "Randy Barbato",
        time: "01:06:45",
        quote: "I could talk to you and listen to you all day.",
        on: "the memoir",
      },
    ],
    story: [
      { when: "West Virginia", text: "PBS is her window on the world", time: "00:09:27" },
      { when: "London", text: "Watches punk take off on her year abroad", time: "00:05:27" },
      { when: "Max's Kansas City", text: "Meets Klaus Nomi across the bar", time: "00:21:29" },
      {
        when: "1978",
        text: "Runs Tom Scully's New Wave Vaudeville at Irving Plaza",
        time: "00:22:43",
      },
      { when: "1979", text: "An apartment on Avenue A for $150 a month", time: "00:31:47" },
      {
        when: "Club 57",
        text: "Manages it for a year: theme nights, films, comedy",
        time: "00:33:55",
      },
      {
        when: "Ladies Auxiliary",
        text: "Lady wrestling, a debutante ball and a misfits' prom",
        time: "00:40:23",
      },
      { when: "Pyramid Club", text: "The natural next step after Club 57", time: "00:47:18" },
      {
        when: "The Hunger",
        text: "The young woman picked up in the opening club scene",
        time: "00:51:46",
      },
      {
        when: "Making Mr. Right",
        text: "Her lead role, shown again at the Metrograph",
        time: "00:56:19",
      },
      {
        when: "Anything But Love",
        text: "Her ABC sitcom with Jamie Lee Curtis and Richard Lewis",
        time: "00:58:29",
      },
    ],
  },
  s04e11: {
    pronoun: "her",
    // Her other work in "Elyssa's work" (Lisa, 13 Dec 2026): made-by.ts OTHER_WORKS.
    work: [
      "Miss Manhattan Non-Fiction Reading Series",
      "Miss Manhattan newsletter",
      "Her photography: drag, dance, fashion, music",
      "Drag Herstory",
      "Overlooked No More: Go-won-go Mohawk",
      "Huge archive of drag culture takes on new urgency",
      "This Designer Created Iconic Costumes for 'Bride of Frankenstein'",
      "Drag King History of the Village and NYC",
    ],
    intro: [
      "Elyssa Maxx Goodman saw her first drag show in Fort Lauderdale, where an Ann-Margret impersonator, Frank Hill, had taught her mother to do her makeup.",
      "She has written about drag since 2011, and her book Glitter and Concrete tells the history of drag in New York from the 1800s to RuPaul's Drag Race.",
      "It became one of the year's Stonewall Honor Books.",
      "Her stars include Julian Eltinge, the RuPaul of his day, the camp queen Bert Savoy and Gene Malin, king of the Pansy Craze.",
      "In the AFTERPARTY she tells James, Fenton and Randy about the 1845 masquerade law and Harlem's drag balls.",
    ],
    quoteOn: "on keeping the stories",
    wear: ["blouse hot pink", "lipstick pink", "gold hoop"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:52",
        quote:
          "I thought it might be fun today to talk about some drag kings and drag queens of earlier times",
        on: "drag history",
      },
      {
        who: "Fenton Bailey",
        time: "00:01:32",
        quote: "It feels like there's a gap on the shelves for this and you filled it.",
        on: "Glitter and Concrete",
      },
      {
        who: "James St. James",
        time: "01:05:39",
        quote:
          "we do have to have you back because as we said we have just scratched the surface here.",
        on: "the goodbye",
      },
    ],
    story: [
      { when: "Fort Lauderdale", text: "Sees her first drag show", time: "01:01:01" },
      { when: "2011", text: "Starts writing about drag", time: "01:03:11" },
      {
        when: "1845",
        text: "New York's masquerade law, used against drag until 2020",
        time: "00:02:41",
      },
      { when: "Hamilton Lodge Ball", text: "Harlem balls that drew thousands", time: "00:47:33" },
      { when: "Julian Eltinge", text: "The RuPaul of his day", time: "00:14:19" },
      { when: "Bert Savoy", text: "Camp catchphrases and towering feather hats", time: "00:20:57" },
      {
        when: "Pansy Craze",
        text: "Carried uptown in the late 20s and early 30s",
        time: "00:25:14",
      },
      { when: "Gene Malin", text: "King of the Pansy Craze", time: "00:25:20" },
      { when: "Mae West", text: "Casts The Drag from a note in a Village bar", time: "00:42:58" },
      { when: "Gladys Bentley", text: "Harlem's star at the Clam House", time: "00:59:27" },
      { when: "2024", text: "Glitter and Concrete, a Stonewall Honor Book", time: "00:01:50" },
    ],
  },
  // Season 5 (first run, Lisa 3 Dec 2026), in its own file.
  ...AP2_CONTENT_S5,
  // Season 6 (first run, 3 Dec 2026): its own file so the season branches don't clash.
  ...AP2_CONTENT_S6,
};
