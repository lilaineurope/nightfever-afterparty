// Season 5 of the AFTERPARTY guest page redesign (first run, Lisa 3 Dec 2026), kept in its own file so the season
// branches merge cleanly; spread into AP2_CONTENT in afterparty-v2-content.ts. S5 E4 Nick Egan was a step 2 pilot and
// stays in the main file. S5 E7 is the one two-guest episode: s05e07a (Christopher Comp) and s05e07b (Really Denise)
// each get a full page. Every quote is verbatim from the transcripts (only name spellings and stutters fixed).
// Server only: never import this from a page or a component.
import type { Ap2Content, Ap2TimeIn } from "@/data/afterparty-v2-content";
import TIMELINE_S5 from "@/data/afterparty-v2-timeline-s5.json";

export const AP2_CONTENT_S5: Record<string, Ap2Content> = {
  s05e01: {
    pronoun: "her",
    intro: [
      "Nell Campbell grew up in Sydney and landed in London at 18, selling frocks at Kensington Market opposite Freddie Mercury's stall.",
      "She was tap-dancing on the tables of a Knightsbridge cafe when Jim Sharman and Richard O'Brien walked in and cast her in The Rocky Horror Show.",
      "As Columbia she went from the 63-seat Theatre Upstairs at the Royal Court to the midnight screenings of The Rocky Horror Picture Show all over the world.",
      "In 1986 she became the face of Nell's on 14th Street, the club with the black keys in the mail and the door nobody could be sure of.",
      "In the AFTERPARTY she tells James, Fenton and Randy that the trick is to always say yes.",
    ],
    quoteOn: "on saying yes",
    wear: ["turquoise frames", "lipstick red", "polka black", "stripe white"],
    guestQuotes: [
      {
        who: "Chi Chi Valenti",
        episode: "s06e03",
        time: "00:50:58",
        quote:
          "And when it began, it was just a few tables at Nell's on a Tuesday night when absolutely no one was there. And Nell gave us this little budget and microphones.",
        on: "Jackie 60's first Tuesdays at Nell's",
      },
    ],
    hostQuotes: [
      {
        who: "Randy Barbato",
        time: "00:15:28",
        quote:
          "Rocky Horror was such an important moment. and everything changed, certainly personally in my life, it was a complete redirect.",
        on: "seeing Rocky Horror",
      },
      {
        who: "James St. James",
        time: "00:24:25",
        quote: "people were getting keys in the mail, black keys.",
        on: "the rumours before Nell's opened",
      },
      {
        who: "James St. James",
        time: "00:33:08",
        quote: "This was the last place that Andy went before he died.",
        on: "Andy Warhol at Nell's",
      },
      {
        who: "James St. James",
        time: "00:39:44",
        quote: "One of the first big AIDS benefits was with Mapplethorpe and Susan Sarandon at Nell's.",
        on: "the benefit nights",
      },
      {
        who: "James St. James",
        time: "00:47:49",
        quote: "you said, Some of us are just born cult sensations, darling.",
        on: "his favourite Nell line",
      },
      {
        who: "Randy Barbato",
        time: "00:49:15",
        quote:
          "it is one of the greatest joys and it's queer joy That's what it is. And that's what the world needs",
        on: "Rocky Horror",
      },
    ],
    story: [
      { when: "Sydney", text: "Grows up in Sydney, where she is recording today", time: "00:03:40" },
      {
        when: "Kensington Market",
        text: "Sells frocks at 18, opposite Freddie Mercury's stall",
        time: "00:03:23",
      },
      {
        when: "Knightsbridge",
        text: "Tap-dances on the cafe tables; Jim Sharman casts her on the spot",
        time: "00:06:44",
      },
      {
        when: "1973",
        text: "The Rocky Horror Show opens in the Theatre Upstairs at the Royal Court",
        time: "00:09:58",
      },
      {
        when: "King's Road",
        text: "Saves her £18 a week for Westwood and McLaren's shop",
        time: "00:14:48",
      },
      { when: "1975", text: "Sings Do the Swim on Janet Street-Porter's show in one take", time: "00:18:51" },
      { when: "1978", text: "Jubilee, with her pal Jordan", time: "00:44:53" },
      { when: "The Odeon", text: "Trains as a hostess with Keith and Lynn McNally", time: "00:25:48" },
      { when: "1986", text: "Opens Nell's in an old hardware store on 14th Street", time: "00:29:35" },
      { when: "1987", text: "Nell's is the last place Andy Warhol partied", time: "00:33:08" },
      {
        when: "Barneys",
        text: "Bumps into Cher three days after the door turned her away, and says sorry",
        time: "00:35:10",
      },
      { when: "1991", text: "Jumps out of Sting's 40th birthday cake", time: "00:23:05" },
      {
        when: "Now",
        text: "All's Nell That Ends Nell, her one-woman show",
        time: "00:01:12",
      },
    ],
  },
  s05e02: {
    pronoun: "her",
    intro: [
      "Jodie Harsh had her first night out at 15, on a terrible fake ID, at G-A-Y in the London Astoria, and Heaven became her weekly hangout.",
      "At Nag Nag Nag, the electroclash Wednesday at The Ghetto, she rolled around the floor in Kim Jones's priceless vintage Westwood.",
      "She was a student interning at The Face, then got paid to go-go dance at the Ministry of Sound, and her 21st birthday at Too 2 Much turned her into a club promoter.",
      "Circus, Room Service and her DJ sets followed, and her book You Had to Be There went to Faber after an eight-way auction.",
      "In the AFTERPARTY she tells James, Fenton and Randy how she found a nocturnal family in London's clubs.",
    ],
    quoteOn: "on finding her family",
    wear: ["wig blonde", "lip coral", "shirt pink", "shirt orange", "shirt teal"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:01:50",
        quote: "the gorgeous, the fabulous, the wonderful, the talented, the enigmatic, beautiful,",
        on: "welcoming her",
      },
      {
        who: "James St. James",
        time: "00:02:05",
        quote: "She's just a baby. That was just yesterday. And then I realized it was like 20 years ago.",
        on: "reading her book",
      },
      {
        who: "James St. James",
        time: "00:12:17",
        quote: "After Kinky Gerlinky, people were starting to be freaks again.",
        on: "Nag Nag Nag",
      },
      {
        who: "James St. James",
        time: "00:22:12",
        quote:
          "And the book lasts about 10 years and 12 chapters. That is sort of how long each club lasts, you know?",
        on: "a chapter for every club",
      },
      {
        who: "James St. James",
        time: "00:32:38",
        quote: "But you've also always been very, I think, entrepreneurial and business-like.",
        on: "becoming a promoter",
      },
      {
        who: "James St. James",
        time: "00:37:37",
        quote:
          "And you are being written about in the papers every day at this point, and your picture is kind of everywhere.",
        on: "the Circus years",
      },
    ],
    story: [
      { when: "2001", text: "First night out at 15, at G-A-Y in the London Astoria", time: "00:02:42" },
      { when: "Heaven", text: "Her weekly hangout after G-A-Y", time: "00:05:20" },
      {
        when: "Nag Nag Nag",
        text: "The electroclash Wednesday at The Ghetto, dressed up by Kim Jones",
        time: "00:12:11",
      },
      { when: "2003", text: "The Party Monster premiere party, where she first meets James", time: "00:12:34" },
      { when: "The Face", text: "Interns in the fashion cupboard as a student", time: "00:16:41" },
      {
        when: "Ministry of Sound",
        text: "Gets paid at last: go-go dancing on stage in drag",
        time: "00:23:12",
      },
      { when: "Drama", text: "The dress-up night under the arches at The Cross", time: "00:28:16" },
      {
        when: "New York",
        text: "Interviews Amanda Lepore in her room at Hotel 17",
        time: "00:35:25",
      },
      {
        when: "Too 2 Much",
        text: "Her 21st birthday is so packed the venue offers her a weekly night",
        time: "00:31:50",
      },
      { when: "Circus", text: "Her Friday night with paparazzi camped outside", time: "00:37:03" },
      { when: "2010", text: "Starts Room Service, booking Honey Dijon early on", time: "00:32:47" },
      {
        when: "2025",
        text: "You Had to Be There goes to Faber after an eight-way auction",
        time: "00:54:19",
      },
    ],
  },
  s05e03: {
    pronoun: "her",
    intro: [
      "Amanda Lepore grew up in New Jersey, where the glitter-rock crowd brought her Keni Valenti, and she sewed men's shirts for his label.",
      "She escaped to New York, and at the Cave Canem opening she told Stephen Saban she wanted to be a movie star.",
      "Michael Alig met her at the Limelight on her birthday and put her in the go-go cage at Disco 2000, and she was on The Joan Rivers Show with the Club Kids.",
      "David LaChapelle made her his muse, from the real diamonds under her nose to the Heatherette lipstick film in the desert.",
      "In the AFTERPARTY she tells James, Fenton and Randy she had no idea the diamonds were real.",
    ],
    quoteOn: "on LaChapelle's diamond shot",
    wear: ["fur green", "lip red", "crystal blush"],
    guestQuotes: [
      {
        who: "Zaldy",
        episode: "s04e04",
        time: "00:20:25",
        quote:
          "Even in those early days, you know, to where she is now, it's like she's just always amazing.",
        on: "meeting her",
      },
      {
        who: "Richie Rich",
        episode: "s04e08",
        time: "00:06:30",
        quote: "Amanda was my first friend in New York, actually.",
        on: "Hotel 17",
      },
      {
        who: "Chi Chi Valenti",
        episode: "s06e03",
        time: "00:17:29",
        quote:
          "Oh, I remember that Kenny was obsessed by Jayne Mansfield and he saw in Amanda like the seeds of what she would later become.",
        on: "Keni Valenti",
      },
      {
        who: "Jodie Harsh",
        episode: "s05e02",
        time: "00:35:42",
        quote: "And I couldn't believe I was sat there with the Amanda Lepore",
        on: "interviewing her at Hotel 17",
      },
      {
        who: "Michael Musto",
        episode: "s01e02",
        time: "00:37:15",
        quote:
          "It was me, Ivana, Amanda Lepore, and Randy Jones, the cowboy for the Village People. It was like the Mount Rushmore of weird.",
        on: "his book party",
      },
      {
        who: "Kenneth Hash aka Lil' Kenny",
        episode: "s06e10",
        time: "00:09:43",
        quote: "And like Amanda Lepore, I booked a table so she could sit at the end of the ice skating rink.",
        on: "the Rockefeller Center rink",
      },
      {
        who: "Kevin Aviance",
        time: "00:02:12",
        quote: "You know, you came with Amanda Lepore.",
        on: "arriving with Amanda",
        episode: "s03e03",
      },
      {
        who: "Trey Speegle",
        time: "00:45:05",
        quote: "Amanda Lepore presented him a cake with a purple feathers.",
        on: "a cake with purple feathers",
        episode: "s04e07",
      },
      {
        who: "Richie Rich",
        time: "00:24:27",
        quote:
          "Well, for the obvious, Amanda Lepore, because she's glamorous, she's fabulous. She's my first friend I ever met in New York and we're still boom boom.",
        on: "her first friend in New York",
        episode: "s04e08",
      },
    ],
    story: [
      {
        when: "New Jersey",
        text: "Meets Keni Valenti through the glitter-rock crowd and sews shirts for him",
        time: "00:13:58",
      },
      { when: "New York", text: "Escapes to the Upper East Side, near Central Park", time: "00:17:38" },
      {
        when: "Cave Canem",
        text: "Tells Stephen Saban she wants to be a movie star",
        time: "00:29:56",
      },
      { when: "Limelight", text: "Meets Michael Alig on her birthday", time: "00:30:34" },
      { when: "Disco 2000", text: "Go-go dances in the cage above the floor", time: "00:28:27" },
      {
        when: "The Joan Rivers Show",
        text: "On TV with the Club Kids, James, Ernie Glam and Leigh Bowery",
        time: "00:32:11",
      },
      { when: "Patricia Field", text: "Works at Pat's store", time: "00:41:10" },
      {
        when: "David LaChapelle",
        text: "Real diamonds glued under her nose for his famous shot",
        time: "00:37:21",
      },
      {
        when: "Pittsburgh",
        text: "Police raid the bar where she performs; the party carries on outside",
        time: "00:57:52",
      },
      { when: "Heatherette", text: "Richie Rich makes her a brand ambassador", time: "01:02:45" },
    ],
  },
  s05e05: {
    pronoun: "his",
    intro: [
      "Brad Gooch was a Wilhelmina model in the late 70s, and Robert Mapplethorpe shot his test pictures.",
      "In Paris, Fred Hughes rang to ask if he'd like to meet Andy Warhol, who told him within 15 minutes to write for Interview.",
      "He wrote Jailbait and Other Stories with a Mapplethorpe cover, a history of the clubs for Vanity Fair, and lived with the filmmaker Howard Brookner.",
      "City Poet, his life of Frank O'Hara, came next, then Flannery, Rumi's Secret, the memoir Smash Cut and Radiant, his life of Keith Haring.",
      "In the AFTERPARTY he tells James, Fenton and Randy that we are all living in Keith Haring's world.",
    ],
    quoteOn: "on Keith Haring",
    wear: ["Black"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:04:00",
        quote:
          "I think you sort of said that maybe people didn't quite take you as seriously as a writer because of it in the beginning",
        on: "modelling",
      },
      {
        who: "James St. James",
        time: "00:13:40",
        quote:
          "when you had the Bronze Age, Silver Age, Golden Age of clubs, and you sort of broke everything down in all the different clubs.",
        on: "his Vanity Fair club history",
      },
      {
        who: "James St. James",
        time: "00:45:09",
        quote: "Chalkman, they called him.",
        on: "Keith's subway drawings",
      },
      {
        who: "James St. James",
        time: "00:56:42",
        quote:
          "But Keith's a wonderful person to tell the story of the 80s through for all these reasons we're talking about.",
        on: "Radiant",
      },
      {
        who: "James St. James",
        time: "01:04:48",
        quote:
          "I remember there's a quote in here in your book about that Jenny Holzer and all these people are getting museum shows, and he's just in the gift shop.",
        on: "Keith and the museums",
      },
      {
        who: "Fenton Bailey",
        time: "01:19:54",
        quote: "thank you, Brad, for writing all that you write and for being here and still being around today,",
        on: "the goodbye",
      },
    ],
    story: [
      { when: "Wilhelmina", text: "Walking into the agency feels like stepping through the TV set", time: "00:04:46" },
      {
        when: "Robert Mapplethorpe",
        text: "Shoots Brad's modelling test pictures",
        time: "00:09:39",
      },
      { when: "Paris", text: "Fred Hughes rings: would he like to meet Andy Warhol?", time: "00:11:50" },
      {
        when: "Interview",
        text: "Warhol tells him within 15 minutes to write a column for it",
        time: "00:12:12",
      },
      {
        when: "Jailbait and Other Stories",
        text: "His first book of stories, with a Mapplethorpe cover",
        time: "00:10:20",
      },
      { when: "19", text: "A silent dinner with John Ashbery, Joe Brainard and James Schuyler", time: "00:22:04" },
      { when: "Howard Brookner", text: "His partner, who made Burroughs: The Movie", time: "00:21:33" },
      {
        when: "Vanity Fair",
        text: "Writes the history of the clubs: Bronze, Silver and Golden Age",
        time: "00:05:27",
      },
      { when: "City Poet", text: "His life of Frank O'Hara", time: "00:22:47" },
      { when: "Smash Cut", text: "His memoir of Howard and the 70s and 80s", time: "00:16:54" },
      {
        when: "Radiant",
        text: "His life of Keith Haring, from SVA and the subway to the Pop Shop",
        time: "00:01:06",
      },
    ],
  },
  s05e06: {
    pronoun: "his",
    intro: [
      "Christopher Makos grew up a Catholic boy in El Monte, California, and drove a Mustang east to New York, where he left the Wellington Hotel without paying.",
      "Man Ray gave him a weekend of tips in Paris, and he carried Tennessee Williams's typewriter to San Francisco and lost it.",
      "He met Andy Warhol at the Whitney, became photo editor of Circus magazine and photographed Grace Jones and Keith Haring sunbathing at the piers.",
      "For eleven years he was Andy's travelling companion, and his Altered Image pictures put Warhol in drag after Duchamp and Man Ray.",
      "In the AFTERPARTY he tells James, Fenton and Randy that nothing is more surreal than a drag queen.",
    ],
    quoteOn: "on drag and surrealism",
    wear: ["linen white", "jacket cream", "stripe navy", "stripe white", "frames black"],
    guestQuotes: [
      {
        who: "Brad Gooch",
        episode: "s05e05",
        time: "00:48:12",
        quote:
          "Yeah, Chris Makos told me that's the main thing that Andy had about Keith was why you know his marketing and how he how he was marketing himself.",
        on: "Andy and Keith",
      },
      {
        who: "Brad Gooch",
        episode: "s05e05",
        time: "00:48:32",
        quote: "And then Christopher Makos takes him to the Fun Gallery.",
        on: "Warhol meets Keith Haring",
      },
      {
        who: "Man Parrish",
        episode: "s03e04",
        time: "00:10:13",
        quote: "And Chris said, well, you can make money modeling. Let me take your picture.",
        on: "Man's first modelling pictures",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:33:14",
        quote: "I think anytime you get 14 drag queens in a room, it's never going to be boring.",
        on: "drag and surrealism",
      },
      {
        who: "James St. James",
        time: "00:37:05",
        quote: "what would Andy Warhol make of Instagram?",
        on: "Andy today",
      },
      {
        who: "James St. James",
        time: "00:41:10",
        quote:
          "that's one of the most earnest things I've ever heard him say. And it's so sweet the way he felt about you.",
        on: "Andy on Makos",
      },
    ],
    story: [
      { when: "El Monte", text: "Grows up a Catholic boy in Southern California", time: "00:02:48" },
      { when: "Santa Barbara", text: "Takes Michele Loud to the prom", time: "00:06:57" },
      { when: "New York", text: "Checks into the Wellington Hotel, and leaves without paying", time: "00:08:08" },
      {
        when: "Tennessee Williams",
        text: "Carries his typewriter to San Francisco and loses it",
        time: "00:10:10",
      },
      { when: "Man Ray", text: "A weekend in Paris and a few tips", time: "00:09:58" },
      { when: "Whitney Museum", text: "Meets Andy Warhol at his exhibition", time: "00:14:15" },
      { when: "Circus", text: "Hired at the rock magazine, then photo editor", time: "00:14:56" },
      {
        when: "The piers",
        text: "Photographs Grace Jones, Keith Haring and Juan Dubose sunbathing",
        time: "00:16:47",
      },
      {
        when: "Pier Paolo Pasolini",
        text: "Photographs him at a birthday party just before he is killed",
        time: "00:22:53",
      },
      { when: "Altered Image", text: "Puts Andy in drag, after Duchamp and Man Ray", time: "00:30:36" },
      { when: "1987", text: "In Florida when Andy dies", time: "00:44:10" },
      { when: "Now", text: "A show in Santa Fe, and Milan in the spring", time: "00:45:22" },
    ],
  },
  s05e07a: {
    pronoun: "his",
    intro: [
      "Christopher Comp grew up a goth kid in a small steel town in western Pennsylvania, practically Ohio, and went clubbing in Pittsburgh and Cleveland with his girlfriend Pebbles.",
      "The first club kid Geraldo, with RuPaul and Michael Alig, sent them both to New York, where Susanne Bartsch's Copacabana party was his first.",
      "He and Pebbles moved into James's flat at Riverbank West, and James taught him whiteface and painted-on eyebrows.",
      "He became a Project X cover boy, worked in the Limelight office planning the parties and climbed the Palladium stage in a giant crucifix.",
      "In the AFTERPARTY he tells James and Fenton what he says to every new kid: feed me.",
    ],
    quoteOn: "on what he tells the new kids",
    wear: ["hoodie black", "glasses black"],
    guestQuotes: [
      {
        who: "Waltpaper",
        episode: "s01e06",
        time: "00:16:33",
        quote:
          "But the ones kind of on the dance floor hanging out was Desi and Christopher and Sacred.",
        on: "the second wave",
      },
      {
        who: "Jenny Dembrow aka Jenny Talia",
        episode: "s02e07",
        time: "00:05:39",
        quote: "And we went upstairs to that VIP room, and I saw Pebbles, and I saw Christopher.",
        on: "her first night at The Building",
      },
      {
        who: "Desi Santiago",
        episode: "s06e09",
        time: "00:21:35",
        quote: "I was like the first official party I hosted with Chris Comp and Pebbles,",
        on: "The Building",
      },
      {
        who: "Waltpaper",
        time: "00:29:58",
        quote:
          "And every room had like two club kids living in them: Desi, Aphrodita, Christopher Comp, Sushi, William.",
        on: "the Club Kid apartment",
        episode: "s01e06",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:03:14",
        quote:
          "And I always thought that you were quiet, just because you were so cute, you didn't need to say much.",
        on: "the quiet club kid",
      },
      {
        who: "James St. James",
        time: "00:05:22",
        quote: "I love it. You were the town vampires.",
        on: "the goth kids at home",
      },
      {
        who: "Fenton Bailey",
        time: "00:35:24",
        quote: "I just love everything you have to say, and I think it's so insightful and great to hear,",
        on: "the goodbye",
      },
    ],
    story: [
      {
        when: "Pennsylvania",
        text: "A goth kid in a small steel-mill town, practically Ohio",
        time: "00:03:47",
      },
      { when: "Pittsburgh", text: "Clubbing with Pebbles in Pittsburgh and Cleveland", time: "00:05:45" },
      { when: "Geraldo", text: "The first club kid Geraldo makes them fixate on New York", time: "00:06:17" },
      { when: "Copacabana", text: "Susanne Bartsch's party, his first in New York", time: "00:09:21" },
      {
        when: "Riverbank West",
        text: "He and Pebbles move in with James",
        time: "00:12:28",
      },
      { when: "Project X", text: "A cover boy; friends take copies home to Pennsylvania", time: "00:01:26" },
      { when: "Limelight", text: "Plans the parties in the office upstairs", time: "00:02:53" },
      { when: "Club USA", text: "Moves on to the Club USA office", time: "00:18:33" },
      { when: "Palladium", text: "Climbs the round stage in a giant crucifix necklace", time: "00:26:31" },
      { when: "Disco 2000", text: "His satanic 20th birthday at the Limelight", time: "00:27:34" },
      { when: "Club Cumming", text: "Pokes his head in the month before the interview", time: "00:34:38" },
    ],
  },
  s05e07b: {
    pronoun: "her",
    first: "Denise",
    intro: [
      "Really Denise came down from upstate to study at FIT, and took a cocktail-waitress job at the Tunnel to get in.",
      "She got her name at a Tunnel fashion show, and her friend Giovanni's Slinky outfit made Michael Alig move her to the basement.",
      "With Jenny Go-Getter she was on a million invitations, from the petting zoo party with Zaldy as a zebra to the McDonald's outlaw party in Times Square.",
      "She went through Red Zone, The World, the Limelight, The Building, the Roxy, MK and Milk Bar, and played softball for the clubs in Chelsea.",
      "In the AFTERPARTY she tells James and Fenton about her mailboxes on Bainbridge Island.",
    ],
    quoteOn: "on the scene",
    wear: ["top black", "earring gold"],
    guestQuotes: [
      {
        who: "Lincoln Palsgrove IV",
        episode: "s06e06",
        time: "01:02:31",
        quote: "I did reconnect with Really Denise, which was great",
        on: "the old crowd today",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:47:09",
        quote:
          "You had a really different experience than I did. You're doing these wholesome things like having softballs.",
        on: "the club softball games",
      },
      {
        who: "James St. James",
        time: "00:47:42",
        quote: "I don't think anyone wants me on a softball team.",
        on: "the club softball games",
      },
      {
        who: "James St. James",
        time: "00:55:41",
        quote:
          "You were describing it to me yesterday, and it sounds like such an interesting place.",
        on: "Bainbridge Island",
      },
      {
        who: "James St. James",
        time: "01:01:45",
        quote:
          "We didn't even have cell phones back in the day. Thank God, because can you imagine the pictures that would have been taken?",
        on: "the outlaw parties",
      },
      {
        who: "James St. James",
        time: "01:04:36",
        quote:
          "It has been absolutely wonderful catching up with you and we were gonna have to have you back on the show again.",
        on: "the goodbye",
      },
    ],
    story: [
      { when: "FIT", text: "Comes down from upstate as an art student", time: "00:38:07" },
      { when: "The Tunnel", text: "Takes a cocktail-waitress job to get in", time: "00:36:25" },
      { when: "Really Denise", text: "Gets her name backstage at a Tunnel fashion show", time: "00:37:24" },
      {
        when: "The Slinky outfit",
        text: "Giovanni's Slinky look gets her moved to the Tunnel basement",
        time: "00:42:07",
      },
      { when: "Jenny Go-Getter", text: "Her party partner on a million invites", time: "00:44:03" },
      {
        when: "Petting zoo party",
        text: "Hay bales in the Tunnel basement, Zaldy as a zebra",
        time: "00:44:23",
      },
      { when: "Times Square", text: "The McDonald's outlaw party, in a gown and long gloves", time: "00:45:55" },
      { when: "Chelsea", text: "Club softball games: the Tunnel against the World", time: "00:47:02" },
      {
        when: "Milk Bar",
        text: "Small, triangular and all white, in the Village",
        time: "00:39:21",
      },
      { when: "Bainbridge Island", text: "A ferry ride from Seattle, where she lives now", time: "00:36:38" },
      {
        when: "Meet Me at the Mailbox",
        text: "Her book on the island's mailboxes, and a Seattle Times cover story",
        time: "00:59:04",
      },
    ],
  },
  s05e08: {
    pronoun: "her",
    intro: [
      "April Palmieri came from Long Island to the School of Visual Arts and started clubbing after school.",
      "At the Monster Movie Club at Club 57 she met John Sex and Wendy Wild, and out of Ann Magnuson's Ladies Auxiliary came Pulsallama, 13 girls playing pots and pans.",
      "She drove the Fleshtones to their shows, saw Talking Heads at CBGB as a trio and opened for the Clash with Pulsallama.",
      "As one of John's Bodacious Ta Ta's she sang with him from the Pyramid Club to Club DV8 in San Francisco, Miami and Tokyo.",
      "In the AFTERPARTY she tells James, Fenton and Randy about her friend John Sex, and how the club came with her.",
    ],
    quoteOn: "on the Ta Ta's",
    wear: ["velvet black"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:04:22",
        quote: "But I was like, meeting Sylvester, that's a big one.",
        on: "Club DV8 in San Francisco",
      },
      {
        who: "James St. James",
        time: "00:17:02",
        quote: "And you all played like garbage, like pots and pans.",
        on: "Pulsallama",
      },
      {
        who: "James St. James",
        time: "00:35:19",
        quote: "you could probably do like the gypsy rose thing to take off one glove and call it a night.",
        on: "Blaze Starr in Miami",
      },
      {
        who: "Fenton Bailey",
        time: "00:29:42",
        quote:
          "part of the takeaway for me was just how different his off stage persona was to his on stage persona and how kind of sweet and generous he seemed.",
        on: "John Sex",
      },
      {
        who: "James St. James",
        time: "00:38:21",
        quote: "He had a brand. He had a brand that was instantly identifiable",
        on: "John Sex",
      },
      {
        who: "Randy Barbato",
        time: "00:43:29",
        quote: "I think he has been more overlooked than some others,",
        on: "John Sex",
      },
    ],
    story: [
      { when: "Long Island", text: "Grows up on the South Shore, like John and Wendy on the North", time: "00:09:46" },
      { when: "School of Visual Arts", text: "Starts clubbing after school", time: "00:09:22" },
      {
        when: "Club 57",
        text: "Meets John Sex and Wendy Wild at the Monster Movie Club",
        time: "00:09:22",
      },
      { when: "The Fleshtones", text: "Drives the band to their shows", time: "00:15:00" },
      { when: "CBGB", text: "Sees Talking Heads as a trio to a dozen people", time: "00:20:23" },
      {
        when: "Pulsallama",
        text: "Plays the cuíca in the band from Ann Magnuson's Ladies Auxiliary",
        time: "00:17:24",
      },
      { when: "The Clash", text: "Pulsallama opens for them in Asbury Park", time: "00:19:19" },
      {
        when: "Bodacious Ta Ta's",
        text: "Sings behind John Sex with Wendy Wild",
        time: "00:21:51",
      },
      { when: "Club DV8", text: "Meets Sylvester in the dressing room", time: "00:03:54" },
      { when: "Miami", text: "Plays the opening of Club Nu", time: "00:34:07" },
      { when: "Tokyo", text: "One of their last shows: two clubs in Tokyo", time: "00:28:57" },
      {
        when: "Brooklyn",
        text: "Lives on the island where she was born and runs John's Facebook page",
        time: "00:41:49",
      },
    ],
  },
  s05e09: {
    pronoun: "her",
    first: "Rachael",
    intro: [
      "Screamin' Rachael Cain was a Chicago punk, at the underground shows round the corner from the Warehouse, before she was a house singer.",
      "Her 1984 record Fantasy, with Jesse Saunders and Vince Lawrence, is credited as the first house song, and she says she named Trax Records.",
      "Streetwise brought her to New York as the next Madonna, and she carried Trax vinyl to the record pool next door and to the Paradise Garage.",
      "She sang at The World with Marshall Jefferson, filmed Manhattan Lifestyles at The Building and had a show on Channel J.",
      "In the AFTERPARTY she tells James, Fenton and Randy you couldn't avoid her, because she was on TV, on TV, on TV.",
    ],
    quoteOn: "on being on TV",
    wear: ["sweatshirt red", "letter white"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:53",
        quote:
          "the queen of house music in fact her 1984 song Fantasy is credited as the first house music song ever",
        on: "welcoming her",
      },
      {
        who: "James St. James",
        time: "00:02:16",
        quote: "It seems like we're all still the same people we were 40 years ago.",
        on: "seeing old friends",
      },
      {
        who: "James St. James",
        time: "00:11:36",
        quote:
          "the world was the first club to actually do exclusive all-house music all night long. It was the first New York club to do that.",
        on: "The World",
      },
      {
        who: "James St. James",
        time: "00:12:15",
        quote: "house music is definitely something I've always associated you with.",
        on: "house music",
      },
      {
        who: "James St. James",
        time: "00:22:16",
        quote: "doing the door, he would come and I'd have to whisk him in through the back and take him upstairs.",
        on: "Prince at The World",
      },
      {
        who: "James St. James",
        time: "00:54:13",
        quote: "Well thank you so much for coming on the show it's been so much fun having you and seeing you again",
        on: "the goodbye",
      },
    ],
    story: [
      {
        when: "Chicago",
        text: "Punk shows at the Space Place, round the corner from the Warehouse",
        time: "00:14:14",
      },
      {
        when: "Frankie Knuckles",
        text: "Hears he is mixing her record at the Warehouse and goes to find out",
        time: "00:15:22",
      },
      { when: "1984", text: "Fantasy, with Jesse Saunders and Vince Lawrence", time: "00:16:05" },
      { when: "Trax Records", text: "Says she named Larry Sherman's label", time: "00:19:23" },
      {
        when: "Streetwise",
        text: "Brought to New York with a big contract, as the next Madonna",
        time: "00:06:24",
      },
      {
        when: "Ninth Avenue",
        text: "Brings Trax vinyl to the IDRC record pool next door",
        time: "00:18:22",
      },
      { when: "Paradise Garage", text: "Her first New York show, she thinks", time: "00:10:20" },
      {
        when: "The World",
        text: "Sings with Marshall Jefferson; Prince comes that night",
        time: "00:21:38",
      },
      {
        when: "The Building",
        text: "Films Manhattan Lifestyles every Saturday; Fun with Bad Boys is huge",
        time: "00:24:05",
      },
      {
        when: "Channel J",
        text: "Her show interviews RuPaul, James and John Leguizamo",
        time: "00:29:57",
      },
      {
        when: "Cannes",
        text: "Larry Sherman finds her on the Croisette and asks her back to Trax",
        time: "00:51:24",
      },
      { when: "Now", text: "Runs Trax Records, between Chicago and Nashville", time: "00:01:11" },
    ],
  },
  s05e10: {
    pronoun: "their",
    first: "Tish & Snooky",
    intro: [
      "Tish and Snooky Bellomo grew up in the Bronx, sang glitter-rock songs in a vaudeville revue at the Bouwerie Lane Theatre and became Blondie's first backing singers.",
      "On 7 July 1977 they opened Manic Panic on St. Marks Place, the first punk shop in America, and Richard Hell and Poly Styrene were through the door at once.",
      "They brought hair dye back from England in their shoes, fronted the Sic F*cks and sang with Fred Rothbell-Mista's New Jersey Nightingales.",
      "Every club kid got the 20 percent rock-star discount, and their Christmas show at Club 1018 was Michael Alig's first booking.",
      "In the AFTERPARTY they tell James, Fenton and Randy about the night they kept asking: is my dress down?",
    ],
    quoteOn: "on a fall on stage",
    wear: ["hot pink", "electric blue", "leopard tan"],
    guestQuotes: [
      {
        who: "Ann Magnuson",
        episode: "s04e10",
        time: "00:39:58",
        quote:
          "It was actually inspired by a party that Tish and Snooky from Manic Panic had called a Hen Party. It was all girls.",
        on: "the Ladies Auxiliary",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:41",
        quote: "They opened the first punk rock store in the United States back in 1977, I think.",
        on: "welcoming them",
      },
      {
        who: "Fenton Bailey",
        time: "00:01:44",
        quote:
          "I actually remember my first Manic Panic experience, which was years before actually even meeting Tish and Snooky, because I was a student at Oxford",
        on: "his first Manic Panic",
      },
      {
        who: "James St. James",
        time: "00:18:14",
        quote: "And that's when she knew that she was home. She is home to the tribe.",
        on: "Ann Magnuson and the shop sign",
      },
      {
        who: "Fenton Bailey",
        time: "00:22:35",
        quote: "you're like Zelig, you were like in everybody's story. You managed to somehow pop up",
        on: "turning up everywhere",
      },
      {
        who: "James St. James",
        time: "00:24:35",
        quote: "I think of Johnny Rotten with the orange hair. I feel like orange was the big color in the 70s.",
        on: "the first hair dye",
      },
    ],
    story: [
      { when: "Bronx", text: "Grow up in the Bronx; their mother works at the psychiatric center", time: "00:17:27" },
      {
        when: "Bouwerie Lane Theatre",
        text: "Sing in a wacky vaudeville revue, one act after another",
        time: "00:08:46",
      },
      { when: "Blondie", text: "Chris Stein and Debbie Harry ask them to rehearsals", time: "00:09:30" },
      { when: "1977", text: "Open Manic Panic on St. Marks Place on 7 July", time: "00:16:47" },
      { when: "England", text: "Bring hair dye home through customs, stuffed in shoes", time: "00:24:11" },
      {
        when: "Mudd Club",
        text: "Opening night: a street fight with punk bashers on White Street",
        time: "00:30:43",
      },
      { when: "Club 82", text: "Jayne County takes everyone there in a van", time: "00:35:14" },
      {
        when: "New Jersey Nightingales",
        text: "Backing singers in blonde bouffants for Fred Rothbell-Mista",
        time: "00:12:54",
      },
      { when: "1984", text: "The Nightingales play Atlantic City, under-rehearsed", time: "00:16:33" },
      {
        when: "Club 1018",
        text: "Their Christmas show is Michael Alig's first booking",
        time: "00:46:16",
      },
      { when: "Argentina", text: "Blondie puts them and 13 relatives on the list", time: "00:44:44" },
      {
        when: "Manic Panic: Living in Color",
        text: "Their book, with an intro by RuPaul",
        time: "00:05:43",
      },
    ],
  },
};

// Drafted Timeline rows (dated reference lines, who says it from the transcript; reviewed by hand). Where the transcript's
// speaker labels are unreliable (S5 E2, E6, E9, E10), rows are the guest's unless the reference names a host.
for (const [id, rows] of Object.entries(TIMELINE_S5 as Record<string, Ap2TimeIn[]>)) {
  const c = AP2_CONTENT_S5[id];
  if (c) c.timeline = [...(c.timeline ?? []), ...rows];
}
