/** The song a musician's video plays, from its YouTube title: "Divine - I'm So Beautiful (Official Video)" -> Divine,
 *  I'm So Beautiful. Used for the LP covers (Lisa, 4 Dec 2026). */
export function clipSong(title: string): { artist: string; title: string } | undefined {
  const m = title
    .replace(/\s*[([](official|music video|video|lyric|hd|remaster)[^)\]]*[)\]]/gi, "")
    .match(/^(.+?)\s+[-–]\s+(.+)$/);
  return m ? { artist: m[1]!.trim(), title: m[2]!.replace(/["“”]/g, "").trim() } : undefined;
}
