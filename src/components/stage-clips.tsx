import { useEffect, useRef, useState } from "react";
import { STAGE_PLAY } from "@/components/name-pile";
import { Link } from "@tanstack/react-router";
import { VideoScreen } from "@/components/video-screen";
import { playlistUrl } from "@/data/club-night-labels";
import type { ClubNight } from "@/data/club-nights";
import { EntityText } from "@/components/entity-text";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/** Clips filmed on a club's own stage, in a box beside "On <club>'s stage" (Lisa, 4 Dec 2026, Palladium: "add a youtube box
 *  next to on stage box and show clips from palladium on stage. remove the palladium sounded like this box itself and add
 *  that link to the 'on stage' youtube box"). Nothing loads from YouTube until a visitor presses play. */
/*  A club with no Jukebox night passes only its name and clips, with its own heading, note and count line (src/data/
 *  club-films.ts, La Palace de Beauté's "The group behind the name", 13 Dec 2026); the "sounded like this" part then stays out. */
export function StageClips({ night, heading, note, sub }: { night: Pick<ClubNight, "club" | "stageClips"> & Partial<ClubNight>; heading?: string; note?: string; sub?: string }) {
  const clips = night.stageClips ?? [];
  const [now, setNow] = useState<{ id: string; title: string; start?: number | undefined } | null>(null);
  const box = useRef<HTMLElement>(null);
  // A ▶ on a stage polaroid plays that person's clip here; on a phone the box is further down, so it scrolls into view.
  useEffect(() => {
    const on = (e: Event) => {
      const v = clips.find((c) => c.id === (e as CustomEvent<string>).detail);
      if (!v) return;
      setNow(v);
      const r = box.current?.getBoundingClientRect();
      if (r && (r.top < 0 || r.top > window.innerHeight * 0.6)) box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(STAGE_PLAY, on);
    return () => window.removeEventListener(STAGE_PLAY, on);
  }, [clips]);
  const [failed, setFailed] = useState<string[]>([]);
  const list = clips.filter((v) => !failed.includes(v.id));
  const next = (from: { id: string }) => {
    const i = list.findIndex((v) => v.id === from.id);
    setNow(list[i + 1] ?? null);
  };
  const pick = list[0];
  return (
    <section ref={box} aria-labelledby="stage-clips" className="rounded-2xl border-2 border-[#111] bg-card p-6 shadow-[6px_7px_0_#111]">
      <h2 id="stage-clips" className={h}>{heading ?? "On stage, on film"}</h2>
      {note && <p className="mt-3 text-sm text-[#333]"><EntityText text={note} /></p>}
      {pick && (
        <>
          <div className="lit-jbx-screen mt-4">
            {now ? (
              <VideoScreen
                key={now.id}
                vid={now.id}
                title={now.title}
                start={now.start}
                onEnd={() => next(now)}
                onFail={() => {
                  setFailed((f) => [...f, now.id]);
                  next(now);
                }}
              />
            ) : (
              <button type="button" className="lit-jbx-press" onClick={() => setNow(pick)} aria-label={`Play the video: ${pick.title}`}>
                <span className="lit-jbx-k">Watch first</span>
                <span className="lit-jbx-play" aria-hidden>
                  ▶
                </span>
                <span className="lit-jbx-nm">{pick.title.split(" - ")[0]}</span>
                <span className="lit-jbx-sm">
                  {sub ?? `${list.length} clips from ${night.club}'s stage`}
                </span>
              </button>
            )}
          </div>
          <ol className="mt-4 max-h-64 space-y-1 overflow-y-auto pr-1 font-sans text-[13px]">
            {list.map((v) => (
              <li key={v.id}>
                <button
                  type="button"
                  aria-pressed={now?.id === v.id}
                  onClick={() => setNow(v)}
                  className={`flex w-full items-baseline gap-2 text-left hover:text-pink ${now?.id === v.id ? "font-semibold text-pink" : "text-[#111]"}`}
                >
                  <i aria-hidden className="not-italic text-pink">
                    {now?.id === v.id ? "♫" : "▶"}
                  </i>
                  <span>{v.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-2 font-sans text-[11px] text-[#6b6460]">Plays from YouTube, loaded only when you press ▶.</p>
        </>
      )}
      {/* The club night's playlist, which had its own "sounded like this" box before. */}
      {night.songs && night.slug && (
      <div className="mt-5 border-t border-[#111]/20 pt-4">
        <p className="font-sans text-sm font-semibold text-[#111]">
          A night at {night.club} sounded like this · {night.songs.length} songs
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Link
            to="/jukebox"
            search={{ club: night.slug }}
            className="rounded-full bg-pink px-4 py-1.5 text-sm font-semibold text-pink-foreground transition hover:bg-[#111] hover:text-white"
          >
            ▶ Turn on the AFTERPARTY JUKEBOX
          </Link>
          {night.playlistId && (
            <a
              href={playlistUrl(night.playlistId)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#111] px-3 py-1 text-sm font-semibold text-[#111] hover:border-pink hover:bg-pink hover:text-white"
            >
              Spotify ↗
            </a>
          )}
          {night.youtubePlaylist && (
            <a
              href={night.youtubePlaylist}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#111] px-3 py-1 text-sm font-semibold text-[#111] hover:border-pink hover:bg-pink hover:text-white"
            >
              YouTube ↗
            </a>
          )}
        </div>
      </div>
      )}
    </section>
  );
}
