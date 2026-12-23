// Writes src/data/screen-slugs.json: the A–Z slugs of every film and TV show whose one page is its Moving Images page
// (clean-up, 23 Dec 2026). Name links (src/lib/card-link.ts) read this small list instead of the whole A–Z, so a link to
// a film goes straight to /library/moving-images/<slug> and never through the card's 301. Run after an episode adds
// films or shows: `npx tsx scripts/screen-slugs.ts` (src/data/screen-slugs.test.ts fails when the list is out of date).
import { writeFileSync } from "node:fs";
import { afterpartyOf, entities } from "../src/data/entities";
import { isScreenEntity } from "../src/data/screen-kinds";

const slugs = entities.filter((e) => isScreenEntity(e) && !afterpartyOf(e)).map((e) => e.slug).sort();
writeFileSync(new URL("../src/data/screen-slugs.json", import.meta.url), JSON.stringify(slugs, null, 0) + "\n");
console.log(`${slugs.length} film and TV slugs`);
