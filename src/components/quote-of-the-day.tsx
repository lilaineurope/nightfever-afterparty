import { Link } from "@tanstack/react-router";
import { Timestamp } from "@/components/episode-player";
import { polaroidThumb } from "@/lib/polaroids";
import { episodes, episodePath, stageName } from "@/data/episodes";
import allQuotes from "@/data/quotes-all.json";
import { seededRandom } from "@/lib/random";
import { QuoteName } from "@/components/quote-name";

// Quote of the day (Lisa, 24 Oct 2026): a random quote from the rotation (exactly 3 per guest since 29 Nov 2026:
// the AFTERPARTY box quote + 2 from "Night Fever Afterparty quotes.xlsx"), a new one every day, under the intro on Home - with the guest, a play button for the exact moment and a
// link to the episode. Same quote for everyone all day (Stockholm time). The days walk through a shuffled order of every
// quote, so nothing repeats until all have been shown. New episodes join automatically: add their 3 quotes to
// src/data/quotes-all.json (box quote + 2) when they go into the spreadsheet (see AGENTS.md).
type Q = { episode: string; time: string; quote: string; who?: string };

// Small seeded random number generator, so every visitor gets the same shuffle.

function todaysQuote(pool: Q[]): Q {
  const day = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Stockholm" }); // YYYY-MM-DD
  const days = Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000);
  const round = Math.floor(days / pool.length);
  const order = pool.map((_, i) => i);
  const rand = seededRandom(round * 7919 + pool.length);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return pool[order[days % pool.length]!]!;
}

export function QuoteOfTheDay() {
  // Only guests whose Afterparty is on the site.
  const pool = (allQuotes as Q[]).filter((q) => episodes.some((e) => e.id === q.episode));
  if (!pool.length) return null;
  const q = todaysQuote(pool);
  const ep = episodes.find((e) => e.id === q.episode)!;
  const photo = polaroidThumb(ep.id, 240);
  return (
    <figure className="mt-10 flex max-w-[1000px] items-center gap-5 sm:gap-7">
      {photo && (
        <Link to={episodePath(ep.id)} className="shrink-0 rotate-2 bg-cream p-1.5 pb-5 shadow-md transition hover:rotate-0" aria-label={`${ep.guest}'s Afterparty`}>
          <img src={photo} alt="" className="h-20 w-20 object-cover sm:h-24 sm:w-24" />
        </Link>
      )}
      <div className="min-w-0">
        <p className="font-type text-xs uppercase tracking-[0.25em] text-[#141414]/70">Quote of the day</p>
        <blockquote
          className="mt-1 -rotate-1"
          style={{ color: "#E2287F", fontFamily: "'Covered By Your Grace', cursive", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", lineHeight: 1.2 }}
        >
          &ldquo;{q.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-type text-sm text-[#141414]">
          <span>- <QuoteName who={q.who ?? stageName(ep.guest)} episodeId={ep.id} /></span>
          <Timestamp episodeId={ep.id} time={q.time} />
          <Link to={episodePath(ep.id)} className="text-gold underline-offset-2 hover:underline">
            S{ep.season} E{ep.episode}{ep.part} Afterparty &rarr;
          </Link>
        </figcaption>
      </div>
    </figure>
  );
}
