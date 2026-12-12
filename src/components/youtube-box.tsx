import { useEffect, useRef, useState } from "react";
import { VideoScreen } from "@/components/video-screen";
import { WORK_PLAY } from "@/components/profile-videos";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

type Video = { id: string; title: string; kind?: "Music video" | "On stage" | undefined; by?: string | undefined; thumb?: string | undefined };

/** The groups, in order: the band's own videos and songs first, then what others filmed of them in the clubs. */
const GROUPS: { kind: Video["kind"]; label: (first: string) => string }[] = [
  { kind: "Music video", label: (f) => `${cap(f)}'s own videos` },
  { kind: "On stage", label: () => "On stage and out in the clubs" },
];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "<first> on YouTube" on music pages (Lisa, 12 Dec 2026: "add a YouTube box ... to the music page, test with poptarts
 *  page"): one big screen in a 35mm strip (films = 35mm, Lisa 4 Dec 2026) and every video as a still in its own little 35mm
 *  frame, grouped into the band's own videos and the club footage. Nothing loads from YouTube until a visitor presses ▶ -
 *  the stills are hosted here (src/data/music-media.ts). A record's pink ▶ (WORK_PLAY) plays its video here. Nothing tilted. */
export function YouTubeBox({ videos, playlist, first }: { videos: Video[]; playlist?: string | undefined; first: string }) {
  const [failed, setFailed] = useState<string[]>([]);
  const list = videos.filter((v) => !failed.includes(v.id));
  const [pick, setPick] = useState<Video | undefined>(list[0]);
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const on = (ev: Event) => {
      const v = videos.find((x) => x.id === (ev as CustomEvent<string>).detail);
      if (!v) return;
      setPick(v);
      setPlaying(true);
      box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(WORK_PLAY, on);
    return () => window.removeEventListener(WORK_PLAY, on);
  }, [videos]);
  if (list.length === 0 || !pick) return null;
  const next = (from: Video) => {
    const i = list.findIndex((v) => v.id === from.id);
    const n = list[i + 1];
    if (n) setPick(n);
    else setPlaying(false);
  };
  const play = (v: Video) => {
    setPick(v);
    setPlaying(true);
    box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const groups = GROUPS.map((g) => ({ ...g, videos: list.filter((v) => (v.kind ?? "On stage") === g.kind) })).filter((g) => g.videos.length > 0);
  return (
    <section ref={box} aria-labelledby="on-youtube" className="yt-box scroll-mt-24">
      <h2 id="on-youtube" className={`${h} text-center`}>{first} on YouTube</h2>
      <div className="yt-cab mt-6">
        <div className="nf-35-strip">
          <div className="lit-jbx-screen">
            {playing ? (
              <VideoScreen
                key={pick.id}
                vid={pick.id}
                title={pick.title}
                onEnd={() => next(pick)}
                onFail={() => {
                  setFailed((f) => [...f, pick.id]);
                  next(pick);
                }}
              />
            ) : (
              <button type="button" className="yt-press" onClick={() => setPlaying(true)} aria-label={`Play the video: ${pick.title}`}>
                {pick.thumb && <img src={pick.thumb} alt="" loading="lazy" decoding="async" />}
                <span className="yt-press-play" aria-hidden>▶</span>
              </button>
            )}
          </div>
          <span className="nf-35-edge" aria-hidden="true"><span>▸ 12A</span><span>NIGHT FEVER 400</span><span>▸ 13</span></span>
        </div>
        <p className="yt-now">
          <b>{playing ? "Now playing" : "Press ▶"}</b> {pick.title}
          {pick.by && <span> · posted on YouTube by {pick.by}</span>}
        </p>
        {groups.map((g) => (
          <div key={g.kind} className="mt-6">
            <h3 className="yt-group">{g.label(first)} <span>· {g.videos.length}</span></h3>
            <ul className="yt-grid">
              {g.videos.map((v) => (
                <li key={v.id}>
                  <button type="button" className="yt-tile" aria-pressed={pick.id === v.id && playing} onClick={() => play(v)} title={v.title}>
                    <span className="yt-tile-fr">
                      {v.thumb ? <img src={v.thumb} alt="" loading="lazy" decoding="async" /> : <span className="yt-tile-none" aria-hidden>▶</span>}
                      <span className="yt-tile-play" aria-hidden>{pick.id === v.id && playing ? "♫" : "▶"}</span>
                    </span>
                    <span className="yt-tile-nm">{v.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {playlist && (
          <a href={playlist} target="_blank" rel="noopener noreferrer" className="lit-jbx-open mt-6 inline-block">
            The whole playlist on YouTube ↗
          </a>
        )}
        <p className="yt-fine">Plays from YouTube, loaded only when you press ▶ - same as the Jukebox.</p>
      </div>
    </section>
  );
}
