// Quote notes on the AFTERPARTY list (/episodes): a DIFFERENT line than the one on the guest's own AFTERPARTY page
// (src/data/quotes.ts). Lisa, 4 Dec 2026: "use a different quote on the afterparty list per guest than on the guest's
// individual page. apply to all." Each one is from the guest's 3 checked rotation quotes (src/data/quotes-all.json, each
// checked against the episode audio): the first one by time that isn't the page quote and isn't already shown on their page.
import type { EpisodeQuote } from "@/data/quotes";

export const listQuotes: Record<string, EpisodeQuote> = {
  s01e01: { quote: "I look fabulous. Of course. I always work very hard on that.", time: "00:11:04" }, // Dianne Brill
  s01e02: { quote: "The superficial crowd, of which I am the king, have an incredible ability to return to abnormal.", time: "00:02:28" }, // Michael Musto
  s01e03: { quote: "There were no rules there that were not broken by somebody.", time: "00:37:55" }, // Lisa Edelstein
  s01e04: { quote: "Customers love dancing over a shark cage.", time: "00:17:34" }, // Peter Gatien
  s01e05: { quote: "Well, I would say that I workshopped the Ernie Glam look in the nightclubs of Philadelphia.", time: "00:02:38" }, // Ernie Glam
  s01e06: { quote: "I'm 18. I have an art studio in the hottest club in town.", time: "00:27:03" }, // Waltpaper
  s01e07: { quote: "Restaurants are the clubs of the 2020s.", time: "00:03:26" }, // Rudolf Piper
  s01e08: { quote: "Even if I never do anything else, I've had that. So I'm good.", time: "00:03:41" }, // Luis "Xtravaganza" Camacho
  s01e09: { quote: "Nightlife was a refuge for so many people. Almost literally and figuratively.", time: "00:21:10" }, // Moby
  s01e10: { quote: "I'm not a queen. I'm a goddess.", time: "00:02:51" }, // Joey Arias
  s02e01: { quote: "I'm fine with Madonna staying on a pedestal where she belongs.", time: "00:38:20" }, // Michelle Visage
  s02e02: { quote: "You had to bring two pair of shoes. One for prancing around in and one for running.", time: "00:08:45" }, // Jayne County
  s02e03: { quote: "The dance floor to me is a religion of action.", time: "00:03:56" }, // Susanne Bartsch
  s02e04: { quote: "That's when I invented the disco nap.", time: "00:07:03" }, // Nikki Haskell
  s02e05: { quote: "You cannot let the outside world put their yoke of shame and violence and ignorance on you.", time: "00:24:40" }, // Connie Fleming
  s02e06: { quote: "She signed it. She said, 'Michael, a great body deserves a great dress. Love, Tina.' And she's so right.", time: "00:30:36" }, // Michael Schmidt
  s02e07: { quote: "I just felt like I had found my tribe.", time: "00:05:47" }, // Jenny Dembrow aka Jenny Talia
  s02e08: { quote: "I suddenly was taken down and handcuffed by police. And I'm thinking, I can't go to jail. I have a dinner party tonight.", time: "00:38:38" }, // Michelangelo Signorile
  s02e09: { quote: "It wasn't about precision lip-syncing or having the best wigs or the best outfits, but it was more just about embracing a really fun energy.", time: "00:11:59" }, // Linda Simpson
  s02e10: { quote: "I've been known to answer to everything.", time: "00:01:22" }, // Brian Belovitch
  s02e11: { quote: "Once I set foot in that place, I didn't want to leave.", time: "00:12:19" }, // Richard Boch
  s03e01: { quote: "Oh, I'm not glamorous. I'm creative.", time: "00:05:02" }, // Patricia Field
  s03e02: { quote: "I happened to hear my voice before I looked at the TV. And I turned around and looked at the video and just watched the whole video. And I said, what in the hell?", time: "00:22:06" }, // Martha Wash
  s03e03: { quote: "Your last name is Aviance now. I said, okay, my name's Aviance.", time: "00:07:45" }, // Kevin Aviance
  s03e04: { quote: "I said, disco is dead. Why don't we do a disco version of Anarchy in the UK, which is the most sacrilegious thing you could possibly do.", time: "00:31:02" }, // Man Parrish
  s03e05: { quote: "It was like a velvet rope before the velvet rope.", time: "00:33:17" }, // Cherry Vanilla
  s03e06: { quote: "That club was made out of spit and tape and garbage.", time: "00:12:09" }, // Eric Goode
  s03e07: { quote: "I've had a hard-ass life, honey, and I wanna be on a dance floor with my friends.", time: "00:06:44" }, // Domonique Echeverria
  s03e08: { quote: "I'm a shameless energy buzz seeker.", time: "00:03:06" }, // Larry Tee
  s03e09: { quote: "I wanted to slide across the back seat of a cab and leave a trail of coconut oil like a slug.", time: "00:21:15" }, // Cat Marnell
  s03e10: { quote: "That bitch, she's a better version of me. She's doing me, but she does it better.", time: "00:21:08" }, // Miss Guy
  s04e01: { quote: "Can you imagine me going back to school in England and explaining what I did in my summer holidays? I was given detention and told I was a liar.", time: "00:18:42" }, // Daphne Guinness
  s04e02: { quote: "Luckily I got kicked out of school, which you think is the worst thing that could happen to you, but it was the best thing that happened to me.", time: "00:19:28" }, // Mickey Boardman
  s04e03: { quote: "Max's sort of became, to me, a gallery, a rock and roll gallery. It just was so chic. It had everything a girl could ever dream to want to learn from.", time: "00:05:13" }, // Bebe Buell
  s04e04: { quote: "It's like a big Christmas dress-up party, and you get to keep it all.", time: "00:08:31" }, // Zaldy
  s04e05: { quote: "Anything you touch, anything you see, anything you feel, has the vapor of Andy Warhol on it.", time: "00:26:46" }, // Dustin Pittman
  s04e06: { quote: "Your coat is like your car. Like in Los Angeles, you guys drive your cars. Me and my coat is my car.", time: "00:02:02" }, // Lauren Ezersky
  s04e07: { quote: "It was the downtown weird gay drag Cheers of the East Village.", time: "00:15:19" }, // Trey Speegle
  s04e08: { quote: "I was supposed to be Kristi Yamaguchi's pair partner, but I kept kind of dropping her. I'm like, honey, I'm a single skater.", time: "00:07:54" }, // Richie Rich
  s04e09: { quote: "I would have loved to have heard the vows, but I couldn't hear them because of the helicopters.", time: "00:44:44" }, // Susan Seidelman
  s04e10: { quote: "I've got a lot of boxes. I'm ready for the World of Wonder premiere of Hipster Hoarders. I could be the pilot episode.", time: "00:03:35" }, // Ann Magnuson
  s04e11: { quote: "As I say in the book, they were my Disney princesses. These were the people that I wanted to embody and I still do.", time: "00:34:35" }, // Elyssa Maxx Goodman
  s05e01: { quote: "There is no fun in telling people they can't get in.", time: "00:33:48" }, // Nell Campbell
  s05e02: { quote: "Clubs are kind of like a paradise and an escape - and paradise is not always to be trusted.", time: "00:20:00" }, // Jodie Harsh
  s05e03: { quote: "I remember Stephen Saban talked to me and he said, What do you want to do? And I said, Oh, I want to be a movie star.", time: "00:29:56" }, // Amanda Lepore
  s05e04: { quote: "You owned an album cover. You had a relationship with it. It was like this secret world.", time: "00:13:07" }, // Nick Egan
  s05e05: { quote: "I wrote a piece for Harper's Bazaar about it, and I said that I was like a B plus model, which they used as the title. That's kind of accurate.", time: "00:02:52" }, // Brad Gooch
  s05e06: { quote: "If there's no line, there's no point.", time: "00:27:58" }, // Christopher Makos
  s05e07a: { quote: "Being a queer kid from the Midwest, or wherever, and walking into that environment - there is no sense of inclusivity like a party that Susanne Bartsch throws.", time: "00:10:34" }, // Christopher Comp
  s05e07b: { quote: "I knew he wanted some kind of fabulous name like everyone else had. And I didn't. So I just said, well, my name's really Denise.", time: "00:37:38" }, // Really Denise
  s05e08: { quote: "We grew up with all these myths of Hollywood, and so you kind of made your own myths to fit in.", time: "00:13:59" }, // April Palmieri
  s05e09: { quote: "This stripped-down sound just took that beat, that four-on-the-floor dance beat, and just made it raw and visceral.", time: "00:17:34" }, // Screamin' Rachael Cain
  s05e10: { quote: "We still have a mom-and-mom operation.", time: "00:41:52" }, // Tish & Snooky
  s06e01: { quote: "I realized there was a scene in New York, a downtown scene in which weirdos were accepted and celebrated.", time: "00:04:36" }, // James St. James
  s06e02: { quote: "I always said, I worked nine to five during the day and nine to five at night.", time: "00:43:00" }, // Christina Visca
  s06e03: { quote: "We gave them Richard Hell and safety pins, and they gave us corsets basically.", time: "00:20:14", who: "Chi Chi Valenti" }, // Chi Chi Valenti & Johnny Dynell
  s06e04: { quote: "I remember realizing that if I put on his very long soccer socks and put a rock at my heel, I could create a high heel.", time: "00:03:50" }, // Raja
  s06e05: { quote: "I feel like the city used to be the center of a tornado and now it's a breeze.", time: "00:09:00" }, // Nora Burns
  s06e06: { quote: "I've never experienced anything like it. I had no idea that anything like this existed. I probably hadn't been really below 23rd Street for anything in my life up to that point.", time: "00:10:06" }, // Lincoln Palsgrove IV
  s06e07: { quote: "If you do it with humor, they don't have a rebuttal.", time: "00:42:43" }, // Sally Randall
  s06e08: { quote: "What I really wanted to do was to be on radio, but everyone says I'm too short.", time: "00:18:30" }, // William Norwich
  s06e09: { quote: "Part of the property is 666. Of course. It's on brand for me.", time: "00:03:56" }, // Desi Santiago
  s06e10: { quote: "The names you're called - they still describe me, but they don't define me today.", time: "00:30:39" }, // Kenneth Hash aka Lil' Kenny
};
