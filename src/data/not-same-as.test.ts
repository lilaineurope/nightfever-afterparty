import { test } from "node:test";
import assert from "node:assert/strict";
import { entityBySlug } from "./entities";
import { NOT_SAME_AS, sameAsAllowed } from "./not-same-as";

// Search pages, 18 Dec 2026: a card that links a Wikipedia page about something else gets no sameAs (src/data/not-same-as.ts).
test("every card left out of sameAs is a real card with a Wikipedia link", () => {
  for (const slug of NOT_SAME_AS) {
    const e = entityBySlug[slug];
    assert.ok(e, `${slug} is not a card`);
    assert.match((e as { link?: string }).link ?? "", /wikipedia\.org/, `${slug} has no Wikipedia link`);
  }
});

test("moods and the listed cards get no sameAs, the rest keep it", () => {
  assert.equal(sameAsAllowed("peppo-vanini", "Person"), false);
  assert.equal(sameAsAllowed("corsets-and-bustiers-worn-as-tops", "Mood"), false);
  assert.equal(sameAsAllowed("klaus-nomi", "Person"), true);
  assert.equal(sameAsAllowed("johnny-rotten", "Person"), true);
});
