import { Link } from "@tanstack/react-router";
import type { ClubNight } from "@/data/club-nights";
import { LpCover } from "@/components/media-covers";
import { KIND_LABEL, playlistUrl, songKey } from "@/data/club-night-labels";

/** "A night at <club> sounded like this" on the club's A–Z card (Lisa, 30 Oct 2026): a taster - the club night itself lives in the
 *  Jukebox (/jukebox?club=<slug>), where every song plays with why it is here and its sources. */
export function ClubNightPlaylist({ night, side = false }: { night: ClubNight; side?: boolean }) {
  // Beside the club's stage (Palladium baseline, Lisa 5 Dec 2026) the box is half as wide: the stage box's frame, six sleeves.
  const first = night.songs.slice(0, side ? 6 : 5);
  return (
    <section
      aria-labelledby="club-night"
      className={side ? "rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111]" : "border-2 border-gold bg-card p-6 shadow-[6px_6px_0_var(--color-pink)] sm:p-8"}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink">Club night · {night.songs.length} songs · {night.sources.length} sources</p>
      <h2 id="club-night" className={side ? "mt-2 text-xl font-bold tracking-tight text-cream" : "mt-2 text-2xl font-bold tracking-tight text-cream sm:text-3xl"}>
        A night at {night.club} sounded like this
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{night.note}</p>
      {/* Music as LP sleeves (Lisa, 4 Dec 2026): each one opens the club night in the Jukebox with that song cued (6 Dec 2026). */}
      <ol className={side ? "club-lps club-lps-side" : "club-lps"}>
        {first.map((s, i) => (
          <li key={`${s.title}-${s.artist}`}>
            <Link to="/jukebox" search={{ club: night.slug, song: songKey(s.title) }} className="block" aria-label={`${s.title} by ${s.artist} - play it in the Jukebox`}>
              <LpCover name={s.title} artist={s.artist} year={s.year} src={s.cover} tag={KIND_LABEL[s.kind]} tint={i} />
            </Link>
          </li>
        ))}
      </ol>
      {night.songs.length > first.length && <p className="mt-3 text-sm text-muted-foreground">+ {night.songs.length - first.length} more in the Jukebox</p>}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link to="/jukebox" search={{ club: night.slug }} className="rounded-full bg-pink px-5 py-2 text-sm font-semibold text-pink-foreground transition hover:bg-cream hover:text-background">
          ▶ Turn on the AFTERPARTY JUKEBOX - every song with its sources
        </Link>
        {night.playlistId && (
          <a href={playlistUrl(night.playlistId)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-gold/60 px-4 py-1.5 text-sm font-semibold text-gold transition hover:border-pink hover:bg-pink hover:text-pink-foreground">
            Spotify ↗
          </a>
        )}
        {night.youtubePlaylist && (
          <a href={night.youtubePlaylist} target="_blank" rel="noopener noreferrer" className="rounded-full border border-gold/60 px-4 py-1.5 text-sm font-semibold text-gold transition hover:border-pink hover:bg-pink hover:text-pink-foreground">
            YouTube ↗
          </a>
        )}
      </div>
    </section>
  );
}
