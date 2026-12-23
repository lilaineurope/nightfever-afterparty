import { test } from "node:test";
import assert from "node:assert/strict";
import { afterpartyOf, entities, linkCard } from "./entities";
import { cardPath } from "@/lib/card-link";

// The light film-and-show list the name links use must agree with the A–Z (clean-up, 23 Dec 2026): every link goes to a
// card's one page, never through its 301. Out of date? Run `npx tsx scripts/screen-slugs.ts`.
test("screen-slugs: cardPath gives the same page as linkCard for every card", () => {
  for (const e of entities) assert.equal(cardPath(e.slug), linkCard(e)!.to, `${e.slug} - run npx tsx scripts/screen-slugs.ts`);
  assert.ok(entities.some((e) => afterpartyOf(e)));
});
