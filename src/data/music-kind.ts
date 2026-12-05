// What a piece of music on the site is, from its name alone (moved here from collections.ts so light code can use it).
// Lisa, 5 Dec 2026: a cover says what the guest talks about - the Jukebox tags a band "Artist" and a scene "Sound & scene", not "Song".
const SOUNDS = /^(electroclash|goth|industrial music|glitter rock|london punk|nyc dance music|hip-hop|disco|jazz|house music|punk|new romantic|samba|the charleston|theremin|new wave|reggae|grunge|square dance|world music|merengue|rockabilly|john peel sessions|no wave|motown|riot grrrl|acid house|latin freestyle|show tunes)$/i;
const STAGE = /^(jesus christ superstar|hedwig and the angry inch|flora the red menace|victor\/victoria.*|positive me|cats: the jellicle ball|hairspray|the music man|lady, be good)$/i;
const SONG = /['‘’"“”]|–|^(fade to grey|the lady in red|too funky|warm leatherette|bedtime stories|presence.*|elements of vogue|deep in vogue|vogue \(madonna song\)|silent night \(stevie nicks\)|fans \(malcolm mclaren\)|duck rock|buffalo gals|the wedding album|ordinary world|sugar kane|your cassette pet|back in time for tea|see jungle!.*|blah-blah-blah|divine thing.*|i want candy|kick|need you tonight|rapture|real wild child|searching \(inxs\)|searching for the young soul rebels|video killed the radio star|white lines \(duran duran\)|white man in hammersmith palais|you oughta know|ghost cat|my hair looks fierce|champagne \(amanda lepore\)|starbooty \(rupaul\))$/i;

const BAND_WITH_APOSTROPHE = /^(Guns N' Roses)$/;

// Records on the songs shelf that are whole albums or EPs, not songs.
const ALBUM = /^(duck rock|kick|bedtime stories|the wedding album|presence.*|see jungle!.*|searching for the young soul rebels|your cassette pet)$/i;

export type MusicShelf = "songs" | "artists" | "sounds" | "stage";

/** The Jukebox shelf of a Music name: a song ("Chic – 'Le Freak'"), a band or musician, a sound or scene, or a musical. */
export function musicShelfOf(name: string): MusicShelf {
  return SOUNDS.test(name) ? "sounds" : STAGE.test(name) ? "stage" : SONG.test(name) && !BAND_WITH_APOSTROPHE.test(name) ? "songs" : "artists";
}

/** The type tag on an LP cover for a Music name: Song, Album, Artist, Sound & scene or Musical. */
export function musicTag(name: string): string {
  const shelf = musicShelfOf(name);
  if (shelf === "songs") return ALBUM.test(name) ? "Album" : "Song";
  return shelf === "artists" ? "Artist" : shelf === "sounds" ? "Sound & scene" : "Musical";
}
