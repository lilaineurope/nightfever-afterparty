// Season 6 AFTERPARTY guest pages for the redesign (first run, Lisa 3 Dec 2026: "redesign season 6 - use baseline").
// Same shape as AP2_CONTENT in afterparty-v2-content.ts (spread in there with one line). S06E01 James St. James was a
// pilot and stays in the main file. Guest quotes come from OTHER episodes, word for word (only name spellings and
// stutters fixed); host lines from the guest's own episode fill the quote stack to 6. Server only.
import type { Ap2Content } from "@/data/afterparty-v2-content";

export const AP2_CONTENT_S6: Record<string, Ap2Content> = {
  s06e02: {
    pronoun: "her",
    intro: [
      "Christina Visca grew up in White Plains, went to high school in Baltimore and came to New York at 19 to study at FIT, getting into Xenon free with her student card.",
      "Her party life started in 1983 upstairs in the Limelight's Library, and Peter Gatien tapped her on the shoulder outside and told her to give parties in his club.",
      "She did the door at the Palladium, where she met the club kids, and ran the door at Club 1018 for three years.",
      "With Junior Vasquez she went from the Space to Bassline to the Sound Factory, the members-only after-hours club where Grace Jones played Halloween in 1989.",
      "In the AFTERPARTY she tells James and Fenton that the party starts at the door, and finally gets James's apology for 30 years of comp raids.",
    ],
    quoteOn: "on the dance floor",
    guestQuotes: [
      {
        who: "Luis Xtravaganza Camacho",
        episode: "s01e08",
        time: "00:54:36",
        quote:
          "I mean, we were there before Junior even opened it up. I got to see the Sound Factory, and it was just, you know, an idea. And Christina Visca, shout out to her.",
        on: "the Sound Factory, home of the houses",
      },
      {
        who: "Lincoln Palsgrove IV",
        episode: "s06e06",
        time: "00:08:20",
        quote: "I have Christina Visca.",
        on: "the greatest door people",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:01:37",
        quote: "I have to start with an apology. An apology that is 30 years overdue, I'm afraid.",
        on: "the comp raids on her door",
      },
      {
        who: "Fenton Bailey",
        time: "00:01:25",
        quote: "In the history of clubs, Sound Factory is so seminal and important.",
        on: "the Sound Factory",
      },
      {
        who: "James St. James",
        time: "00:13:14",
        quote:
          "People don't remember, though, that the Limelight in the 80s was very different than the Limelight that we've probably talked about in this podcast.",
        on: "her Limelight",
      },
      {
        who: "James St. James",
        time: "00:25:15",
        quote:
          "So you have 5,000 people on a dance floor, the music goes off and everybody is quiet while the police are driving past.",
        on: "the police drive-by",
      },
      {
        who: "James St. James",
        time: "00:31:50",
        quote:
          "I also know from just being a fan of Grace and seeing her a hundred times in my life that when she says she's going on at two, that means 10 o'clock in the morning.",
        on: "Grace Jones's Halloween",
      },
      {
        who: "James St. James",
        time: "00:47:42",
        quote:
          "You know their names and you welcome them with a hug and you send them in with a smile and the rest of their night is golden.",
        on: "the party starts at the door",
      },
    ],
    story: [
      {
        when: "White Plains",
        text: "Grows up; the Grace Jones poster turns up in her house there",
        time: "00:07:38",
      },
      {
        when: "Baltimore",
        text: "High school after her dad's move; starts going out",
        time: "00:08:35",
      },
      {
        when: "FIT",
        text: "Studies at 19; into Xenon free with her student card",
        time: "00:08:31",
      },
      {
        when: "1983",
        text: "Her party life starts upstairs in the Limelight's Library",
        time: "00:05:33",
      },
      {
        when: "Peter Gatien",
        text: "Taps her on the shoulder outside the Limelight",
        time: "00:00:42",
      },
      { when: "Palladium", text: "Does the door and meets the club kids", time: "00:15:53" },
      {
        when: "Club 1018",
        text: "Runs its door for three years: freestyle and hip-hop",
        time: "00:05:27",
      },
      {
        when: "The Space",
        text: "Her party, ready the moment the Garage closes",
        time: "00:00:47",
      },
      {
        when: "Bassline",
        text: "Lines round the corner, until the police keep coming",
        time: "00:00:47",
      },
      {
        when: "Sound Factory",
        text: "Co-founds it with Junior Vasquez: members only, no alcohol",
        time: "00:00:53",
      },
      {
        when: "1989",
        text: "Rents the Sound Factory for Halloween and books Grace Jones",
        time: "00:29:43",
      },
      { when: "Club USA", text: "Manages it and the Tunnel for Peter Gatien", time: "00:15:46" },
    ],
  },
  s06e03: {
    pronoun: "their",
    first: "Chi Chi and Johnny",
    intro: [
      "Chi Chi Valenti came to New York by way of Chicago, and Johnny Dynell arrived from upstate in the summer of 1975, when below 14th Street was the centre of the universe.",
      "They met at the Mudd Club, where Johnny got his first DJ gig without owning a record and Steve Mass sent Chi Chi to the door.",
      "Johnny went on to DJ the Pyramid and the Tunnel, and his 1989 record Elements of Vogue, with José and Luis Xtravaganza dancing, was one of the first vogue records.",
      "With Kitty Boots and Richard Move they ran Jackie 60 every Tuesday through the 90s, with a new theme every week, a no-Club-Kid policy and Night of a Thousand Stevies.",
      "In the AFTERPARTY they tell James, Fenton and Randy about the Brown Party, Malcolm McLaren and the tightest door Chi Chi ever ran.",
    ],
    quoteOn: "on Club 57",
    wear: ["hat cream", "hat brim taupe", "chiffon black"],
    guestQuotes: [
      {
        who: "Moby",
        episode: "s01e09",
        time: "00:58:06",
        quote:
          "I couldn't believe that I was speaking to Johnny Dynell and Chi Chi Valenti because they were at that point like such fun.",
        on: "the neighbours across the street",
      },
      {
        who: "Richard Boch",
        episode: "s02e11",
        time: "00:38:31",
        quote:
          "Chi Chi was already working at the Mudd Club. Well, this is the love story, the origin of their love story.",
        on: "how they met",
      },
      {
        who: "Nora Burns",
        episode: "s06e05",
        time: "00:32:42",
        quote:
          "Well, I was terrified of Chi Chi. I mean, oh my God, you know, and now we're great friends",
        on: "the downtown crowd",
      },
      {
        who: "Nick Egan",
        time: "00:27:17",
        quote: "And Johnny Dynell is a good friend of mine.",
        on: "a good friend",
        episode: "s05e04",
      },
      {
        who: "Nick Egan",
        time: "00:29:49",
        quote:
          "Johnny Dynell deserves a lot of credit for really bringing that to the populace of New York.",
        on: "Johnny's credit",
        episode: "s05e04",
      },
      {
        who: "Moby",
        episode: "s01e09",
        time: "00:57:57",
        quote: "I also sort of forgot to mention my celebrity DJ hero, Johnny Dynell.",
        on: "his DJ hero",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:02:21",
        quote:
          "I have been spending the last week immersed in Johnny and Chi Chi lore, watching every interview, reading every interview.",
        on: "getting ready for them",
      },
      {
        who: "James St. James",
        time: "00:25:23",
        quote: "I love that you remember the dress and the smell.",
        on: "the night they met",
      },
      {
        who: "James St. James",
        time: "00:59:10",
        quote:
          "I think it's going to be on your tombstone. I think that that is what you will be remembered for.",
        on: "Night of a Thousand Stevies",
      },
    ],
    story: [
      { when: "1975", text: "Johnny arrives in New York for the summer", time: "00:02:34" },
      {
        when: "Chicago",
        text: "Chi Chi finds her Balenciaga coat in a thrift shop",
        time: "00:02:34",
      },
      {
        when: "Mudd Club",
        text: "They meet; Johnny DJs without owning a record",
        time: "00:00:29",
      },
      {
        when: "Steve Mass",
        text: "Sends Chi Chi to the door instead of the cigarette tray",
        time: "00:05:56",
      },
      { when: "Opium", text: "The perfume Chi Chi wore the night they met", time: "00:25:01" },
      {
        when: "Pyramid Club",
        text: "Johnny DJs where drag stopped imitating women",
        time: "00:07:21",
      },
      {
        when: "The Tunnel",
        text: "Voguers outside Johnny's booth; they take the balls downtown",
        time: "00:33:42",
      },
      {
        when: "1989",
        text: "Elements of Vogue, with José and Luis Xtravaganza dancing",
        time: "00:40:29",
      },
      {
        when: "Malcolm McLaren",
        text: "Deep in Vogue uses the end of Chi Chi's piece Nations",
        time: "00:38:14",
      },
      {
        when: "Jackie 60",
        text: "Tuesdays at Nell's, then 14th and Washington all through the 90s",
        time: "00:00:29",
      },
      {
        when: "Night of a Thousand Stevies",
        text: "The one annual they still do",
        time: "00:52:49",
      },
      { when: "Click + Drag", text: "The tightest door Chi Chi ever ran", time: "00:59:10" },
    ],
  },
  s06e04: {
    pronoun: "their",
    intro: [
      "Raja grew up a goth in Los Angeles, and at 16 or 17 high-school best friend Ivan brought Raja to Arena, where Raja danced on the go-go box all night.",
      "The LA kids copied the New York Club Kids they saw on the talk shows, and Raja's drag started as a club kid, with Viva as drag mother and a RuPaul look-alike win at Ripples.",
      "RuPaul was the blueprint from 1994, met through Peanuts, and Mathu Andersen brought Raja to America's Next Top Model, first as his assistant and later as its make-up artist.",
      "Raja took over the show at Oz in Buena Park, with lines round the building, before winning season 3 of RuPaul's Drag Race.",
      "In the AFTERPARTY, the first all-LA episode, Raja tells James and Randy that the gig was life.",
    ],
    quoteOn: "on going out in the 90s",
    wear: ["tee black", "lens rose", "hoop gold"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:01:48",
        quote: "This is the first time that we have ever had an all LA episode.",
        on: "LA in the 90s",
      },
      {
        who: "James St. James",
        time: "00:38:42",
        quote:
          "One of the things I loved about that place on Fridays was the number of dolls dancing just to the mirror, just to the mirror.",
        on: "Fridays at Peanuts",
      },
      {
        who: "James St. James",
        time: "00:43:49",
        quote: "I'd forgotten that Mathu was there in the beginning.",
        on: "Mathu Andersen and Top Model",
      },
      {
        who: "James St. James",
        time: "00:23:43",
        quote: "And then there were the Wonder Twins, too.",
        on: "the LA club kids",
      },
      {
        who: "James St. James",
        time: "00:58:53",
        quote:
          "That seems like a weird place to put in after hours because it was so highly trafficked.",
        on: "LA after-hours",
      },
      {
        who: "James St. James",
        time: "01:03:20",
        quote: "When I die, I'm giving all my jewelry to Raja",
        on: "the goodbye",
      },
    ],
    story: [
      { when: "Goth", text: "A goth in high school: a good gateway", time: "00:07:11" },
      {
        when: "Arena",
        text: "First night out with Ivan, on the go-go box all night",
        time: "00:02:00",
      },
      {
        when: "Jerry Springer",
        text: "Ivan goes on the show, and Raja's parents see it",
        time: "00:17:47",
      },
      { when: "Viva", text: "Drag mother, met on a Gloria Estefan video set", time: "00:24:41" },
      {
        when: "Ripples",
        text: "Wins the RuPaul look-alike contest; meets Delta Work",
        time: "00:02:00",
      },
      { when: "1994", text: "RuPaul becomes the blueprint", time: "00:00:44" },
      { when: "MAC", text: "Leaves college to work for MAC Cosmetics", time: "00:32:30" },
      { when: "Oz", text: "The first place that pays Raja for drag", time: "00:45:36" },
      {
        when: "Peanuts",
        text: "Monday drag night and Friday T-girl night; meets Mathu",
        time: "00:02:00",
      },
      { when: "Top Model", text: "Assists Mathu Andersen, later takes over", time: "00:00:44" },
      {
        when: "Denny's",
        text: "After Oz at two in the morning: Morgan McMichaels leaps the booth",
        time: "00:52:22",
      },
    ],
  },
  s06e05: {
    pronoun: "her",
    intro: [
      "Nora Burns grew up outside Boston, where she met her best friend and soulmate David Burns dancing on a speaker at a gay disco.",
      "She moved to New York in 1979 as a Barnard student, and her 1980 diaries run from the Mudd Club to Xenon, Magique and Bond's, with a limo driver who got her and David into Studio 54.",
      "She worked as a strippergram, made comedy with the Nellie Olesons and Unitard and hosted the public-access show Candied Camera from 1992 to 1996.",
      "Her solo show David's Friend is her tribute to David, and her disco musical The Village! sold out at Dixon Place.",
      "In the AFTERPARTY she reads her diaries to James, Fenton and Randy and tells them the fag hag thing is so real.",
    ],
    quoteOn: "on fag hags",
    wear: ["top black", "choker gold"],
    guestQuotes: [
      {
        who: "Trey Speegle",
        time: "00:41:46",
        quote:
          "I was with Patrick McMullan at Nora Burns's show, and we were walking down the street from one thing event to another.",
        on: "Nora's show",
        episode: "s04e07",
      },
      {
        who: "Lincoln Palsgrove IV",
        episode: "s06e06",
        time: "01:04:55",
        quote:
          "So I'm glad to hear you've got Nora Burns coming on because she's still out there doing her thing, which is just amazing and magical.",
        on: "keeping the stories alive",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:09:20",
        quote: "I love that like in 1980, the scene is done.",
        on: "her 1980 diaries",
      },
      {
        who: "James St. James",
        time: "00:18:23",
        quote:
          "He didn't say give me $20. He was just like, I'm gonna do these kids a favor and, you know, let them in.",
        on: "the limo to Studio 54",
      },
      {
        who: "James St. James",
        time: "00:40:00",
        quote:
          "It's a beautiful play. It's a roller coaster ride. You laugh, you laugh, you laugh.",
        on: "David's Friend",
      },
      {
        who: "James St. James",
        time: "00:42:10",
        quote: "There's a fag hag in all of us, whether we're gay or straight",
        on: "fag hags",
      },
      {
        who: "Fenton Bailey",
        time: "00:49:55",
        quote:
          "It was kind of like YouTube. It's just, there was just random nuttiness of people needing to perform and doing whatever they could to get attention.",
        on: "public access",
      },
      {
        who: "James St. James",
        time: "00:51:20",
        quote:
          "Well, that is what we've learned, too, that if you stick around long enough, you'll be called an icon.",
        on: "being an icon",
      },
    ],
    story: [
      { when: "Boston", text: "Goes out to gay discos in high school", time: "00:09:29" },
      { when: "David Burns", text: "They meet dancing on a speaker", time: "00:10:39" },
      { when: "1979", text: "Moves to New York as a Barnard student", time: "00:02:41" },
      { when: "1980", text: "Her diaries: Mudd Club, Xenon, Magique, Bond's", time: "00:03:10" },
      { when: "Xenon", text: "A Kennedy party, to see Brooke Shields", time: "00:05:44" },
      {
        when: "Studio 54",
        text: "A limo driver gets her and David in at the front",
        time: "00:05:22",
      },
      {
        when: "Strippergrams",
        text: "Plays her 'resume' on a tape recorder, then strips",
        time: "00:25:36",
      },
      { when: "The Nellie Olesons", text: "Her first comedy group, in the 90s", time: "00:02:06" },
      {
        when: "Candied Camera",
        text: "Her public-access show, made free in Lou Maletta's studio",
        time: "00:00:54",
      },
      { when: "Unitard", text: "Comedy trio with Mike Albo and David Ilku", time: "00:02:06" },
      { when: "David's Friend", text: "Her one-woman show about David", time: "00:02:17" },
      {
        when: "The Village!",
        text: "Her disco musical sells out at Dixon Place",
        time: "00:02:36",
      },
    ],
  },
  s06e06: {
    pronoun: "his",
    intro: [
      "Lincoln Palsgrove IV was born and raised in New York, and his first club was the opening of the Palladium in 1985, straight into the Mike Todd Room with his high-school best friend Jennifer Rubell.",
      "He was one of the Tunnel kids in the basement before the Club Kids, and did the VIP rope at the World's Crystal Room in 1987 while James did the front door.",
      "At the Red Zone he and Kenny Kenny ran the door, and he introduced RuPaul to Michelle Visage on its dance floor.",
      "On the Roxy door with Tony Senecal and Chauncey he made the paper in 1990, and he thinks its Saturdays gave rise to gay Chelsea.",
      "In the AFTERPARTY he and James rank the greatest door people of all time, and he tells James and Fenton that the trust came from knowing everyone would be at the same place on the same night.",
    ],
    quoteOn: "on the club nights",
    wear: ["polo navy"],
    guestQuotes: [
      {
        who: "Christina Visca",
        episode: "s06e02",
        time: "00:49:57",
        quote:
          "Lincoln I'm supposed to have lunch with. I love Lincoln. I mean, you know, we've all grown up and then it's been wonderful.",
        on: "growing up together",
      },
      {
        who: "Christina Visca",
        episode: "s06e02",
        time: "00:44:36",
        quote:
          "I would say 85, 86 is when you guys started coming around or at least for me, that's when I met you and like Lincoln.",
        on: "the Palladium door",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:05:57",
        quote: "I mean, more than a moment, my God, you had an era.",
        on: "his place on the door list",
      },
      {
        who: "James St. James",
        time: "00:30:23",
        quote:
          "And so maybe Lincoln was going to be the stoic one standing there and be the one that's a little intimidating, but I was going to be the opposite of that.",
        on: "doing the World door together",
      },
      {
        who: "Fenton Bailey",
        time: "00:32:14",
        quote: "World of Wonder should give you a finder's fee for that.",
        on: "RuPaul meeting Michelle Visage",
      },
      {
        who: "James St. James",
        time: "00:41:18",
        quote: "You were sort of the king of the Chelsea boys at this period",
        on: "the Roxy Saturdays",
      },
    ],
    story: [
      { when: "1985", text: "His first club: the Palladium opening", time: "00:01:16" },
      {
        when: "Jennifer Rubell",
        text: "In at the 13th Street entrance, straight to the Mike Todd Room",
        time: "00:14:25",
      },
      { when: "The Tunnel", text: "One of the Tunnel kids in the basement", time: "00:11:37" },
      { when: "1987", text: "The VIP rope at the World's Crystal Room", time: "00:01:10" },
      {
        when: "Steve Lewis",
        text: "His door rules train Lincoln and James on the job",
        time: "00:09:53",
      },
      {
        when: "Atlantic City",
        text: "Drives there with James after Robots, at eight in the morning",
        time: "00:16:27",
      },
      {
        when: "Red Zone",
        text: "The door with Kenny Kenny, and the Lincoln Lounge",
        time: "00:01:12",
      },
      {
        when: "RuPaul",
        text: "Introduces him to Michelle Visage on the dance floor",
        time: "00:31:38",
      },
      { when: "Onyx", text: "The friends fall out over him", time: "00:34:14" },
      {
        when: "Riverbank West",
        text: "Sublets James's apartment for six months",
        time: "00:37:58",
      },
      {
        when: "1990",
        text: "On the Post's cover with Tony Senecal: Bring On the Night",
        time: "00:06:32",
      },
      {
        when: "The Roxy",
        text: "Saturdays with 400 people out front on 18th Street",
        time: "00:01:13",
      },
    ],
  },
  s06e07: {
    pronoun: "her",
    intro: [
      "Sally Randall was born in New York, came back on her own at 16 and won a full scholarship to the School of Visual Arts, where Kenny Scharf and Keith Haring were students too.",
      "Her teacher Edit deAk took her to her first club, and she danced on the rickety balcony at Pizza a Go Go. She went to the Mudd Club too, but Danceteria and Area were more her clubs, and she moved between many different crowds.",
      "From the riot on opening night she presided over the Palladium door with Haoui Montaug, in long wigs, Napoleon hats and outfits La Copia held back for her.",
      "She was one of downtown's 80s It girls: she taped Oprah with James, turned down David Letterman and staged a lip-sync Jesus Christ Superstar at Danceteria.",
      "In the AFTERPARTY James reads her the Sally bits from his diaries, and she tells him, Fenton and Randy that the outfits were a defense.",
    ],
    quoteOn: "on the outfits",
    wear: ["turtleneck black", "tortoiseshell"],
    guestQuotes: [
      {
        who: "Lincoln Palsgrove IV",
        episode: "s06e06",
        time: "00:02:56",
        quote:
          "I would give Sally number one just because she was always so glammed over the top, like way over the top with the wigs",
        on: "the greatest door people",
      },
      {
        who: "Lisa Edelstein",
        episode: "s01e03",
        time: "00:49:11",
        quote: "Sally at least was like sort of iconic in her fashion sense",
        on: "the It girls",
      },
      {
        who: "Lisa Edelstein",
        episode: "s01e03",
        time: "00:54:14",
        quote:
          "I talked a lot to Sally Randall at the time just because I was trying to see how somebody else had managed it",
        on: "being an It girl",
      },
      {
        who: "Lisa Edelstein",
        episode: "s01e03",
        time: "00:48:49",
        quote:
          "I knew because of Sally Randall, because she had a big article written about her and after that sort of.",
        on: "the big magazine article",
      },
      {
        who: "Christina Visca",
        episode: "s06e02",
        time: "00:50:04",
        quote: "And I saw Sally and Diane.",
        on: "running into her at an art opening",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:11:14",
        quote:
          "You can reduce it to a cartoon. You can take the look, and we've talked about this on the show before: like when you can reduce something to a doodle, that's when you know that it's sticky",
        on: "the Sally look",
      },
      {
        who: "James St. James",
        time: "00:12:14",
        quote:
          "Well, I remember going into La Copia and pointing at an outfit, and they would say, oh no, we're waiting for Sally to see that.",
        on: "La Copia",
      },
      {
        who: "James St. James",
        time: "00:34:00",
        quote: "But you still went out of your way to help.",
        on: "James's heavy metal band",
      },
    ],
    story: [
      { when: "New York", text: "Born there; back on her own at 16", time: "00:14:48" },
      { when: "School of Visual Arts", text: "A full scholarship", time: "00:15:43" },
      {
        when: "Edit deAk",
        text: "Her art-criticism teacher takes her to her first club",
        time: "00:17:54",
      },
      { when: "Mudd Club", text: "Goes there and does events", time: "00:17:43" },
      {
        when: "Pizza a Go Go",
        text: "Her first club job, dancing on the balcony with Dean Johnson",
        time: "00:19:44",
      },
      { when: "Palladium", text: "Opening night: crowds roll under the gates", time: "00:02:04" },
      {
        when: "Haoui Montaug",
        text: "Works the door with her; one of her closest friends",
        time: "00:12:47",
      },
      { when: "La Copia", text: "Outfits held back for Sally", time: "00:04:59" },
      { when: "Danceteria", text: "Her lip-sync Jesus Christ Superstar", time: "00:02:36" },
      {
        when: "Oprah",
        text: "The club crowd gets booed on The Oprah Winfrey Show",
        time: "00:21:11",
      },
      { when: "David Letterman", text: "She turns down his show", time: "00:34:48" },
      { when: "Patrick McMullan", text: "St. Patrick's Day parties together", time: "00:31:20" },
    ],
  },
  s06e08: {
    pronoun: "his",
    first: "Billy",
    intro: [
      "William Norwich, Billy to his friends, arrived in New York just off the bus and got his start in journalism helping Eugenia Sheppard get her 1,200 words a day out while he studied at Columbia.",
      "Liz Smith told the Daily News to hire 'a boy, a young one', and in the go-go 80s he wrote its Uptown society column opposite Dinah Prince's Downtown, then a column under his own name, for six years.",
      "He chronicled Brooke Astor, Jayne Wrightsman and the new money of the Reagan years, and the society women who raised money for AIDS work when, as he says, the government gave nothing.",
      "He went on to edit at Vogue, The New York Times and New York Magazine, with an office at Vogue across from Anna Wintour's.",
      "In the AFTERPARTY he tells James, Fenton and Randy that things weren't better in the old days, but they were different.",
    ],
    quoteOn: "on the old days",
    wear: ["roll-neck black", "frames tortoise"],
    guestQuotes: [],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:17:48",
        quote:
          "You know, I have studied her columns since I came to New York, you know, since I was 17.",
        on: "Suzy's columns",
      },
      {
        who: "James St. James",
        time: "00:21:17",
        quote:
          "I want to sort of lay the table for what was happening uptown because we've spent five seasons talking about downtown.",
        on: "uptown society",
      },
      {
        who: "James St. James",
        time: "00:22:46",
        quote:
          "Your job is to spread it around and to, you know, be Glinda the Good Witch of New York City, which she was.",
        on: "Brooke Astor",
      },
      {
        who: "James St. James",
        time: "00:43:22",
        quote: "The first time I met you was at Trump Tower for the premiere of Fellini.",
        on: "the night they met",
      },
      {
        who: "James St. James",
        time: "00:47:10",
        quote: "And you were like Homer Simpson disappearing into the hedge.",
        on: "the Gaultier party at Régine's",
      },
      {
        who: "James St. James",
        time: "01:00:05",
        quote:
          "Well, darling, it's been wonderful to catch up with you. I've enjoyed every second of it, and I miss you.",
        on: "the goodbye",
      },
    ],
    story: [
      { when: "New York", text: "Arrives 'just off the bus'", time: "00:02:23" },
      { when: "Truman Capote", text: "Billy's first night at a New York disco", time: "00:02:51" },
      {
        when: "Eugenia Sheppard",
        text: "Assists her while studying at Columbia",
        time: "00:07:35",
      },
      { when: "Liz Smith", text: "Tells the Daily News to hire him", time: "00:11:49" },
      {
        when: "Diana Vreeland",
        text: "Calls with advice: the real story takes time to learn",
        time: "00:12:38",
      },
      {
        when: "Daily News",
        text: "Uptown on Tuesdays and Thursdays, Dinah Prince Downtown",
        time: "00:01:56",
      },
      { when: "Trump Tower", text: "Meets James at the Fellini premiere", time: "00:43:22" },
      { when: "Brooke Astor", text: "The 'nouveau poor' queen of uptown", time: "00:21:41" },
      {
        when: "Blaine Trump",
        text: "Christian Lacroix's first show as a hospital benefit",
        time: "00:30:26",
      },
      {
        when: "God's Love We Deliver",
        text: "Goes with Blaine Trump and writes about it",
        time: "00:32:39",
      },
      { when: "Jayne Wrightsman", text: "Her last interview, for Vogue", time: "00:25:30" },
      { when: "Vogue", text: "An office across from Anna Wintour's", time: "00:52:27" },
    ],
  },
  s06e09: {
    pronoun: "his",
    intro: [
      "Desi Santiago grew up above his parents' bar in Newark, with family roots in a mountain village in Puerto Rico and a mother who read the Bible at 4am and called his club looks beautiful.",
      "After a semester at Parsons he moved to New York for nightlife in 1990, and as Desi Monster, named by Christopher Comp, he was an original Club Kid at Red Zone, The Building and Disco 2000.",
      "Leigh Bowery was flown in for his 20th birthday at the Limelight, and Leigh's shape-shifting shaped his own body work.",
      "He played sound effects and keyboards in the band Boob with Walt and Lil' Kenny, then spent 16 years at a desk across from Zaldy and became a sculptor, metalsmith and production designer.",
      "In the AFTERPARTY he tells James and Fenton that someone called him a Forrest Gump type.",
    ],
    quoteOn: "on being there",
    wear: ["sweatshirt black"],
    guestQuotes: [
      {
        who: "Waltpaper",
        episode: "s01e06",
        time: "00:34:31",
        quote:
          "Desi and I used to talk about having fire-starting powers and telekinesis. And again, we were these battered queer kids.",
        on: "the second wave",
      },
      {
        who: "Jenny Talia",
        episode: "s02e07",
        time: "00:09:16",
        quote:
          "And then when I met Carlin and I met Desi and Walt, and they kind of took us under their wing, were like our mothers, our fathers, our brothers, our sisters, and helped us.",
        on: "taking her under their wing",
      },
      {
        who: "Christopher Comp",
        episode: "s05e07a",
        time: "00:31:38",
        quote: "Look at Desi Monster, you know, amazing, amazing things",
        on: "what the Club Kids did next",
      },
      {
        who: "Kenneth Hash",
        episode: "s06e10",
        time: "00:04:55",
        quote: "So I was not the out of the world, like, future, like Desi and them.",
        on: "the second-wave looks",
      },
      {
        who: "Waltpaper",
        episode: "s01e06",
        time: "00:33:43",
        quote:
          "We were also all different ethnicities. You know, Desi was Puerto Rican, I was Irish.",
        on: "the club kid apartments",
      },
      {
        who: "Johnny Dynell",
        time: "00:46:25",
        quote:
          "You, Desi, I mean, you know, I mean, I could name them, but you know, the ones that actually went on to do something.",
        on: "the ones who went on",
        episode: "s06e03",
      },
      {
        who: "Zaldy",
        episode: "s04e04",
        time: "00:20:51",
        quote: "Waltpaper and Desi and Kabuki and Sushi.",
        on: "the club kids he ran with",
      },
      {
        who: "Waltpaper",
        episode: "s01e06",
        time: "00:41:58",
        quote:
          "like me and Desi and Earl, we liked to be right in the middle of the crowd of all the testosterone and the sweaty boys from Staten Island, you know, and we were ritualizing, you know.",
        on: "the Limelight dance floor",
      },
      {
        who: "Mickey Boardman",
        episode: "s04e02",
        time: "01:01:39",
        quote:
          "James and Michael and Walt and Desi. I mean, those, you know, those are icons of, you know, of nightlife",
        on: "icons of nightlife",
      },
    ],
    hostQuotes: [
      {
        who: "Fenton Bailey",
        time: "00:01:29",
        quote: "Desi is a work of art in his own right.",
        on: "James's intro",
      },
    ],
    story: [
      { when: "Newark", text: "Grows up above his parents' bar", time: "00:07:31" },
      { when: "Parsons", text: "A first semester, then nightlife", time: "00:10:07" },
      { when: "1990", text: "Moves to New York to work in nightlife", time: "00:07:37" },
      { when: "Red Zone", text: "Kenny Kenny lets him in as a teenager", time: "00:00:46" },
      { when: "Christopher Comp", text: "Names him Desi Monster", time: "00:02:06" },
      { when: "The Building", text: "Hosts his first official party", time: "00:00:46" },
      {
        when: "Limelight",
        text: "His 20th birthday, with Leigh Bowery on the bar",
        time: "00:19:00",
      },
      {
        when: "His brother",
        text: "A DJ 13 years older who opened his ears and eyes",
        time: "00:28:42",
      },
      { when: "Boob", text: "Sound effects and keyboards, from about 1996", time: "00:01:04" },
      { when: "Zaldy", text: "16 years as his creative partner", time: "00:02:06" },
      {
        when: "Casino Diabolique",
        text: "His dark casino installation, drawn from his gambling parents",
        time: "00:43:13",
      },
      { when: "Hotel Chelsea", text: "Zaldy's first menswear show", time: "00:04:12" },
    ],
  },
  s06e10: {
    pronoun: "his",
    first: "Kenny",
    intro: [
      "Kenneth Hash, Lil' Kenny, ran away from his Mormon family in Huntington Beach, spent a year in San Francisco with Richie Rich, Sophia Lamar and Astro Earl, and came to New York for the Style Summit at the Palladium.",
      "Björk, his friend since her Sugarcubes days, was the first to tell him to move, and he was the first of the second wave of Club Kids at Patricia Field, where he worked from 1992 to 1997 and became a buyer.",
      "He wore a bag of French fries and a pizza slice, modelled for Project X with Jenny Talia, hosted the Tunnel bathroom with Walt and shouted in the band Boob.",
      "He ran a makeup room at Webster Hall for years and made 72 costume pieces for Party Monster from the 99-cent store.",
      "In the AFTERPARTY he dresses James as a glorious royal baked potato and tells him and Fenton he was more Phyllis Diller than futuristic.",
    ],
    quoteOn: "on his looks",
    guestQuotes: [
      {
        who: "Jenny Talia",
        episode: "s02e07",
        time: "00:39:56",
        quote:
          "When I think about little Kenny, who's also just one of the most important people to me, and is, you know, he's like a beacon of light.",
        on: "the ones who made it through",
      },
      {
        who: "Desi Santiago",
        episode: "s06e09",
        time: "00:47:02",
        quote: "little Kenny and Walt would do their shouting to what we called singing.",
        on: "the band Boob",
      },
    ],
    hostQuotes: [
      {
        who: "James St. James",
        time: "00:00:26",
        quote:
          "Our guest today has sent over an outfit for me to wear, and I look like a glorious royal baked potato.",
        on: "the gold outfit",
      },
      {
        who: "James St. James",
        time: "00:02:31",
        quote: "I became aware of you, I think, at Club USA in 1993.",
        on: "the second wave",
      },
      {
        who: "James St. James",
        time: "00:07:03",
        quote:
          "I think so many of the club kids were doing like childhood icons and childhood references.",
        on: "French fries and pizza",
      },
      {
        who: "James St. James",
        time: "00:10:17",
        quote: "So glorious to just see an explosion of club kids on ice.",
        on: "skating at Rockefeller Center",
      },
    ],
    story: [
      {
        when: "San Francisco",
        text: "A year with Richie Rich, Sophia Lamar and Astro Earl",
        time: "00:03:08",
      },
      { when: "Björk", text: "The first to tell him to move to New York", time: "00:12:23" },
      { when: "Style Summit", text: "Crowned at the Palladium", time: "00:03:32" },
      { when: "The Roxy", text: "His first New York club", time: "00:05:10" },
      { when: "1992", text: "Starts at Patricia Field; a buyer until 1997", time: "00:08:32" },
      {
        when: "Todd Tomorrow",
        text: "Makes his French fries dress and pizza slice",
        time: "00:07:24",
      },
      { when: "Rockefeller Center", text: "The Club Kids skate under the tree", time: "00:09:31" },
      { when: "Tax night", text: "30 of them dressed up at the post office", time: "00:10:45" },
      { when: "1993", text: "On the Club USA scene", time: "00:02:31" },
      { when: "Project X", text: "Twins with Jenny Talia", time: "00:01:02" },
      { when: "Webster Hall", text: "His makeup room, for several years", time: "00:26:41" },
      { when: "Party Monster", text: "72 costume pieces from the 99-cent store", time: "00:36:38" },
    ],
  },
};
