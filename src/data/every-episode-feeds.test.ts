import { test } from "node:test";
import assert from "node:assert/strict";
import { episodes } from "./episodes";
import { MENTOR_LINKS } from "./mentors";
import { sceneEvents } from "./scene";
import { readFileSync } from "node:fs";
import { ITEM_QUOTES } from "./item-quotes";
import { NEW_FACES, COME_BACK } from "./interview-next";
import { BOOKS_TO_WRITE, FILMS_TO_MAKE } from "./still-to-make";

// Every AFTERPARTY feeds every section (Lisa, 29 Nov 2026). Most sections fill themselves from the episode's reference list;
// these are the hand-made ones, written from the transcripts. A new episode must either add its lines to each of them or,
// after its transcript has been read, go on that section's "read, nothing to add" list below - so no episode is ever left out
// by mistake. Every list here was checked against the full transcripts on 29 Nov 2026.

const ids = episodes.map((e) => e.id);

function check(section: string, has: Set<string>, readNothing: string[]) {
  for (const id of readNothing) assert.ok(ids.includes(id), `${section}: ${id} on the "nothing to add" list is not an episode`);
  for (const id of readNothing) assert.ok(!has.has(id), `${section}: ${id} now has lines - take it off the "nothing to add" list`);
  const missing = ids.filter((id) => !has.has(id) && !readNothing.includes(id));
  assert.deepEqual(missing, [], `${section}: read these transcripts and add their lines, or put them on the "nothing to add" list`);
}

test("every episode has a Hall of Fame help moment", () => {
  check("Hall of Fame (mentors.ts)", new Set(MENTOR_LINKS.map((l) => l.episode)), []);
});

test("every episode has a Timeline moment", () => {
  // Christopher Comp and Really Denise never say a year on air: they sit on the Timeline through their guest milestones.
  check("Timeline (scene.ts)", new Set(sceneEvents.flatMap((e) => (e.source ? [e.source.episodeId] : []))), ["s05e07a", "s05e07b"]);
});

test("every episode feeds the club quote walls", () => {
  // Daphne Guinness and Jodie Harsh say nothing about the clubs we have pages for; Domonique Echeverria, Cat Marnell,
  // Christopher Makos and Raja only name clubs that have no page of their own yet (San Francisco, LA, Paris, 2000s New York).
  // club-profiles.ts imports pictures, so it is read as text (like club-reading.test.ts); its only episode fields are wall quotes.
  const profiles = readFileSync(new URL("./club-profiles.ts", import.meta.url), "utf8");
  const has = new Set([...profiles.matchAll(/\{ episode: "(s\d\de\d\d[ab]?)", who:/g)].map((m) => m[1]!));
  check("Club walls (club-profiles.ts)", has, ["s03e07", "s03e09", "s04e01", "s05e02", "s05e06", "s06e04"]);
});

test("every episode feeds the Library item quotes", () => {
  const has = new Set(Object.values(ITEM_QUOTES).flatMap((qs) => qs.map((q) => q.episode)));
  check("Item quotes (item-quotes.ts)", has, ["s03e07", "s05e02"]);
});

test("every episode feeds Who to interview next", () => {
  // Transcripts read for tips on 29 Nov 2026: no one in these episodes names a person the show should talk to.
  const nothing = [
    "s01e02", "s01e04", "s01e10", "s02e03", "s02e05", "s02e06", "s02e07", "s02e08", "s02e09", "s02e10",
    "s03e01", "s03e02", "s03e03", "s03e04", "s03e07", "s03e08", "s03e09", "s04e01", "s04e04", "s04e05",
    "s04e08", "s04e09", "s05e05", "s05e06", "s06e01", "s06e02", "s06e05", "s06e09",
  ];
  check("Who to interview next (interview-next.ts)", new Set([...NEW_FACES, ...COME_BACK].map((t) => t.episodeId)), nothing);
});

test("every episode feeds the Publish this box", () => {
  // Transcripts read on 29 Nov 2026: the books named in these episodes are already out (mostly the guest's own memoir),
  // and no one says a book or film still needs to be made.
  const nothing = [
    "s01e01", "s01e03", "s01e04", "s01e05", "s01e06", "s01e08", "s01e09", "s02e01", "s02e02", "s02e04",
    "s02e06", "s03e01", "s03e02", "s03e03", "s03e07", "s03e08", "s03e09", "s03e10", "s04e03", "s04e08",
    "s04e09", "s05e01", "s05e02", "s05e05", "s05e06", "s05e07a", "s05e08", "s05e10", "s06e02", "s06e03",
    "s06e06", "s06e10",
  ];
  check("Publish this (still-to-make.ts)", new Set([...BOOKS_TO_WRITE, ...FILMS_TO_MAKE].map((t) => t.episodeId)), nothing);
});
