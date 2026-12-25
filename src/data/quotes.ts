// Quote notes on the Afterparty page: one line per guest, in their own words, with the moment it was said.
// Picked from "Night Fever Afterparty quotes.xlsx" (each checked against the episode audio).
export type EpisodeQuote = { quote: string; time: string; who?: string }; // who: only when not the episode's guest line

export const episodeQuotes: Record<string, EpisodeQuote> = {
  s01e01: { quote: "Just be authentic and connect. They're looking for you too.", time: "00:48:51" }, // Dianne Brill
  s01e02: { quote: "This is either the low point of civilization or the high point of my entire life.", time: "01:02:40" }, // Michael Musto
  s01e03: { quote: "Fame for fame's sake is ugly. It's just ugly.", time: "01:01:51" }, // Lisa Edelstein
  s01e04: { quote: "The idea is to really draw a cross-section of people. In the end, they end up entertaining each other.", time: "00:34:11" }, // Peter Gatien
  s01e07: { quote: "Every generation has its own cool people, and whether the generation before considers them cool is a different question.", time: "01:00:29" }, // Rudolf Piper
  s02e03: { quote: "I'm like the last one standing, the Chelsea girl here, working that hallway until the cows come home.", time: "00:02:12" }, // Susanne Bartsch
  s02e04: { quote: "I do my best thinking on the dance floor.", time: "00:29:32" }, // Nikki Haskell
  s02e06: { quote: "I don't want to just make a dress that will be worn on a model and then forgotten the next day. I want to create a moment.", time: "01:00:25" }, // Michael Schmidt
  s02e08: { quote: "There was something I found in ACT UP that was sort of antithetical to the scene. It was very nurturing... whereas we were ruthless and bitchy.", time: "00:41:54" }, // Michelangelo Signorile
  s03e01: { quote: "I mean, you could call it craziness, but I call it originality.", time: "00:22:25" }, // Patricia Field
  s03e06: { quote: "People say I'm in the hospitality business. I was in the in-hospitality business, because Area was terribly uncomfortable.", time: "00:31:53" }, // Eric Goode
  s04e08: { quote: "I think in a way Heatherette was a little bit too ahead of its time.", time: "00:02:40" }, // Richie Rich
  s04e10: { quote: "These were like primal caves that we could all go into and dance around the bonfire and do cave paintings and feel less alone.", time: "00:45:11" }, // Ann Magnuson
  s05e03: { quote: "Oh, I didn't know that these were real diamonds.", time: "00:37:21" }, // Amanda Lepore
  s05e04: { quote: "Ego isn't necessarily a bad thing. You have to have an ego to do what any of us do.", time: "00:11:06" }, // Nick Egan
  s05e06: { quote: "There is nothing more surreal than a drag queen.", time: "00:31:02" }, // Christopher Makos
  s06e01: { quote: "I was obsessed with the idea of it girls. And I thought, well, why can't there be it boys?", time: "00:03:46" }, // James St. James
  s06e03: { quote: "Club 57 was kooky and kinky and just like zippity doo-dah. It was really fun.", time: "00:29:54", who: "Johnny Dynell" }, // Chi Chi Valenti & Johnny Dynell
  s06e08: { quote: "Look, things weren't better in the old days, but they were different.", time: "00:17:54" }, // William Norwich
  s06e07: { quote: "I had to build my defenses. And I do think that part of the outfits, too, were a defense.", time: "00:14:26" }, // Sally Randall
  s01e10: { quote: "I was engineered to perform. My life is what I'm doing.", time: "00:51:01" }, // Joey Arias
  s03e08: { quote: "Disco died the night I saw the B-52's.", time: "00:09:49" }, // Larry Tee
  s04e04: { quote: "Glitter is still a valid option. Glitter looks amazingly expensive in the lights.", time: "00:09:56" }, // Zaldy
  s02e01: { quote: "Dorothy clicked her heels three times and ended up in Kansas. I clicked my heels three times and ended up on Christopher Street.", time: "00:11:50" }, // Michelle Visage
  s01e06: { quote: "Punk gave me my skeleton and the club kids gave me my flesh.", time: "00:09:20" }, // Waltpaper
  s02e05: { quote: "I remember taking the D train, and the D train would go over the Williamsburg Bridge, and the city would be all lit up like a Versace dress.", time: "00:03:51" }, // Connie Fleming
  s05e01: { quote: "I'm up for it. Always up. Always say yes to everything, gentlemen.", time: "00:29:10" }, // Nell Campbell
  s03e10: { quote: "For me, music magazines were my lifesaver my whole life. I would save my allowance to buy every new rock magazine.", time: "00:14:41" }, // Miss Guy
  s01e08: { quote: "We didn't know that our stone that we threw into the lake would ripple out so far. It was a gift.", time: "00:42:20" }, // Luis "Xtravaganza" Camacho
  s04e07: { quote: "If you hung out for any more than 20 minutes, you were on stage, you had a wig on backwards, you were on the bar.", time: "00:14:53" }, // Trey Speegle - Lisa picked (4 Nov 2026)
  s05e10: { quote: "I wasn't knocked out, I'm OK! And all I could do was keep pulling my dress down: is my dress down? Is my dress down?", time: "00:32:38" }, // Tish & Snooky - Lisa: yes go ahead (4 Nov 2026)
  s01e05: { quote: "I learned how to be visually loud, but I hadn't learned how to be vocally loud.", time: "00:28:04" }, // Ernie Glam - Lisa picked (6 Nov 2026)
  s06e06: { quote: "You knew everyone was gonna be at XYZ place on that specific night. And I think that generated a trust and a closeness.", time: "01:05:49" }, // Lincoln Palsgrove IV - Lisa: quote 5 (7 Nov 2026)
  s04e09: { quote: "Heartbreak is wonderful, because if you can turn it around and say I'm gonna take all this anger and all this energy and throw it into something, you can turn lemons into lemonade.", time: "00:14:03" }, // Susan Seidelman - Lisa: quote 2 (5 Nov 2026)
  s03e04: { quote: "I realized there was such a rainbow of sexuality out there. So that's what Hellfire taught me.", time: "00:46:38" }, // Man Parrish
  s02e11: { quote: "What also made it special was the fact that there was really nothing special about it.", time: "00:13:52" }, // Richard Boch
  s02e09: { quote: "Well, you had the vodka. I had the makeup.", time: "00:26:55" }, // Linda Simpson - Lisa: quote 3 (8 Nov 2026)
  s03e03: { quote: "That's when Junior came out of the booth and gave me flowers. And ever since that moment, I've always been a queen.", time: "00:17:57" }, // Kevin Aviance - Lisa: quote c (9 Nov 2026)
  s04e03: { quote: "You know how I found it by myself the second time? I owe it all to drag queens.", time: "00:11:56" }, // Bebe Buell - Lisa: quote 2 (10 Nov 2026)
  s03e02: { quote: "I said, you got to be kidding, you know, I don't think anybody's really going to buy this song.", time: "00:17:35" }, // Martha Wash - Lisa: quote a (11 Nov 2026)
  s02e02: { quote: "Don't throw away your garbage. Please don't throw away your garbage. I need it to make my next new outfit.", time: "00:55:58" }, // Jayne County - Lisa: quote d (12 Nov 2026)
  s03e05: { quote: "Theater is the most giving, diplomatic, democratic, beautiful working atmosphere I've ever been in.", time: "01:06:35" }, // Cherry Vanilla - Lisa: quote d (13 Nov 2026)
  s06e02: { quote: "I just feel my whole life, most every friend I know, I met on a dance floor.", time: "00:44:07" }, // Christina Visca - Lisa: quote d (14 Nov 2026)
  s06e05: { quote: "The fag hag thing is so real. It's the best relationship there is.", time: "00:41:46" }, // Nora Burns - Lisa: quote d (14 Nov 2026)
  s05e07a: { quote: "You have something really beautiful to offer that we haven't seen yet. And I'm hungry. I want to see it. Feed me.", time: "00:36:03" }, // Christopher Comp - Lisa: A5 (16 Nov 2026)
  s05e07b: { quote: "That scene was very cutting edge and it was very liberating for someone like me to like go out half naked.", time: "00:51:24" }, // Really Denise - Lisa: B3 (16 Nov 2026)
  s04e02: { quote: "I'm so gay I couldn't blend if I wanted to.", time: "00:12:34" }, // Mickey Boardman - quote A, Claude's pick when Lisa said publish (17 Nov 2026)
  s06e09: { quote: "Someone called me a Forrest Gump type. I just sort of happened to end up in all these interesting moments of culture.", time: "00:51:16" }, // Desi Santiago - Lisa's pick (23 Nov 2026)
  s06e04: { quote: "The gig was life and you were living... What a wonderful time to live in.", time: "00:34:10" }, // Raja - Lisa picked C (28 Nov 2026)
  s05e09: { quote: "You couldn't even avoid seeing Screamin' Rachael if you wanted to, because I was on TV, on TV, on TV.", time: "00:23:55" }, // Screamin' Rachael Cain - Lisa picked D (27 Nov 2026)
  s06e10: { quote: "I was in a bag of French fries and a pizza outfit. I wasn't futuristic - I was more Phyllis Diller from that planet.", time: "00:04:55" }, // Kenneth Hash - Lisa picked D (27 Nov 2026)
  s05e08: { quote: "I didn't have to go to the club anymore. The club was with me.", time: "00:21:14" }, // April Palmieri - Claude's suggestion, Lisa to confirm (26 Nov 2026)
  s05e05: { quote: "We're living in Keith Haring's world. He was doing social media before there was social media.", time: "01:15:41" }, // Brad Gooch - Lisa: quote E (25 Nov 2026)
  s05e02: { quote: "I found another family at night - a nocturnal family. And I found homes in various different clubs.", time: "00:57:22" }, // Jodie Harsh - Lisa's pick (24 Nov 2026)
  s04e11: { quote: "I don't want her stories to get lost. I don't want anyone else's stories to get lost.", time: "01:03:38" }, // Elyssa Maxx Goodman - Lisa: quote e (22 Nov 2026)
  s03e09: { quote: "I was a quick study. Also, I was made for magazines. And all of a sudden, I was inside of one.", time: "00:25:22" }, // Cat Marnell - Lisa: quote b (21 Nov 2026)
  s04e01: { quote: "If you can sing it all the way through, that's a song. That's my rule.", time: "00:04:33" }, // Daphne Guinness - Lisa picked quote 1 (22 Nov 2026)
  s03e07: { quote: "The love that I have for my people is the biggest, most potent elixir that anyone can give me.", time: "00:33:34" }, // Domonique Echeverria - Lisa: quote c (20 Nov 2026)
  s02e10: { quote: "Boys should wear blue and girls should wear pink and just blow up the gender binary and just accept people. We would be so much happier.", time: "01:04:20" }, // Brian Belovitch - Lisa: quote d (18 Nov 2026)
  s04e05: { quote: "In those days, it's not what you wore, it's how you wore it.", time: "00:18:25" }, // Dustin Pittman - Lisa: quote b (18 Nov 2026)
  s04e06: { quote: "You've got to go back to go forward.", time: "00:10:40" }, // Lauren Ezersky - Lisa: quote c (18 Nov 2026)
  s01e09: { quote: "Sometimes I would feel more of a connection to the past than to the present. Like the present seemed like the dream and the past seemed real.", time: "00:46:56" }, // Moby - Lisa: quote e (16 Nov 2026)
  s02e07: { quote: "We were the creatures of the night, walking pieces of art who use shock and awe to garner fame and drink tickets.", time: "00:03:06" }, // Jenny Talia
};
