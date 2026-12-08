import { Timestamp } from "@/components/episode-player";

// A "(00:33:16)" written inside a reference context becomes the site's one time-code style:
// the yellow ▶ Timestamp that plays the episode from that moment (Lisa, 8 Dec 2026).
const TIME_RE = /\((\d{1,2}:\d{2}:\d{2})\)/g;

export function hasTimeCode(text: string) {
  TIME_RE.lastIndex = 0;
  return TIME_RE.test(text);
}

export function TimeText({ text, episodeId }: { text: string; episodeId?: string | undefined }) {
  if (!episodeId || !hasTimeCode(text)) return <>{text}</>;
  const out: React.ReactNode[] = [];
  let last = 0;
  TIME_RE.lastIndex = 0;
  for (let m = TIME_RE.exec(text); m; m = TIME_RE.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<Timestamp key={m.index} episodeId={episodeId} time={m[1] ?? ""} className="mx-0.5 align-baseline" />);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
