// Music pages (Lisa, 12 Dec 2026: "add a YouTube box and a picture gallery to the music page, test with poptarts page").
// The pictures behind the YouTube box and "<first> in pictures", hosted here so a visitor's browser never contacts YouTube
// or the record database for them: video stills in src/assets/yt-thumbs/<video id>.webp (16:9, 480 px), gallery pictures in
// src/assets/music-pictures/*.webp (at most 800 px). Read only by *.server.ts - both folders are in vite.config.ts's
// SERVER_ONLY_PICTURE_DIRS, else they 404 live.
const thumbs = import.meta.glob("../assets/yt-thumbs/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const pictures = import.meta.glob("../assets/music-pictures/*.webp", { eager: true, import: "default" }) as Record<string, string>;

/** The still for a YouTube video id, when we host one. */
export const videoThumb = (id: string): string | undefined => thumbs[`../assets/yt-thumbs/${id}.webp`];

/** A gallery picture by its file name in src/assets/music-pictures. */
export const musicPicture = (file: string): string | undefined => pictures[`../assets/music-pictures/${file}`];
