import { test } from "node:test";
import assert from "node:assert/strict";
import allQuotes from "./quotes-all.json" with { type: "json" };
import { episodeQuotes } from "./quotes";
import { episodes } from "./episodes";

// Quote of the day rotation (Lisa, 29 Nov 2026): exactly 3 quotes per guest, and the quote on their AFTERPARTY box is one of them.
type Q = { episode: string; time: string; quote: string; who?: string };
const pool = allQuotes as Q[];

test("every guest has exactly 3 quotes in the rotation, including their box quote", () => {
  for (const e of episodes) {
    const box = episodeQuotes[e.id];
    if (!box) continue;
    const mine = pool.filter((q) => q.episode === e.id);
    assert.equal(mine.length, 3, `${e.id} ${e.guest} has ${mine.length} quotes in the rotation`);
    assert.ok(mine.some((q) => q.quote === box.quote && q.time === box.time), `${e.id}: box quote missing from the rotation`);
  }
});

test("no rotation quote belongs to an episode that isn't on the site", () => {
  for (const q of pool) assert.ok(episodes.some((e) => e.id === q.episode), q.episode);
});

// AFTERPARTY list quotes (Lisa, 4 Dec 2026): each guest's card on /episodes shows a different checked quote than their own page.
import { listQuotes } from "./list-quotes";
test("every guest's AFTERPARTY list quote is a rotation quote and differs from their page quote", () => {
  for (const e of episodes) {
    const box = episodeQuotes[e.id];
    if (!box) continue;
    const l = listQuotes[e.id];
    assert.ok(l, `${e.id} ${e.guest} has no AFTERPARTY list quote`);
    assert.notEqual(l.quote, box.quote, `${e.id}: list quote is the same as the page quote`);
    assert.ok(pool.some((q) => q.episode === e.id && q.quote === l.quote && q.time === l.time), `${e.id}: list quote not in the rotation`);
  }
});
