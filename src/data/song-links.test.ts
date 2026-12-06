import { test } from "node:test";
import assert from "node:assert/strict";
import { CLUB_NIGHTS } from "./club-nights";
import { songKey } from "./club-night-labels";

// A song box opens /jukebox?club=<slug>&song=<songKey(title)> with that song cued (Lisa, 6 Dec 2026), so every song of a
// club night needs its own key: none empty, none shared with another song of the same night.
test("every club night song has its own song link", () => {
  for (const c of CLUB_NIGHTS) {
    const seen = new Map<string, string>();
    for (const s of c.songs) {
      const k = songKey(s.title);
      assert.ok(k, `${c.slug}: "${s.title}" has no song key`);
      assert.ok(!seen.has(k), `${c.slug}: "${s.title}" and "${seen.get(k)}" share the song key ${k}`);
      seen.set(k, s.title);
    }
  }
  assert.equal(songKey("Love Is the Message (12\")"), "love-is-the-message-12");
  assert.equal(songKey("Régine's"), "regine-s");
});
