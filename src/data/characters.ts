// Characters and the people who play them (Lisa, 16 Dec 2026: "Characters need to be connected to their people pages").
// A character's page shows "Played by" with the person; the person's page shows "Characters" with every character that has
// a page of its own. A character with no page of its own links straight to the person wherever a story names it.
// Only characters whose player we know from the show or a source; add new ones here.
export type Character = { name: string; by: string; note: string };

export const CHARACTERS: Character[] = [
  // S01E05, James St. James: Michael Alig christened the Disco 2000 costume characters; Clara is Ernie Glam's (Ernie's page).
  { name: "Clara the Carefree Chicken", by: "Ernie Glam", note: "Ernie Glam's Club Kid character at Disco 2000" },
  // S01E10: the Groundlings told Joey he was the new Joey - with a character called Pee-wee.
  { name: "Pee-wee Herman", by: "Paul Reubens", note: "Paul Reubens's character, from the Groundlings to Pee-wee's Playhouse" },
  // S01E10: Joey Arias's first drag persona (src/data/person-profiles.ts "justine").
  { name: "Justine", by: "Joey Arias", note: "Joey Arias's first drag persona" },
  // Brian Butterick's drag persona at the Pyramid (S06E03).
  { name: "Hattie Hathaway", by: "Brian Butterick", note: "Brian Butterick's drag persona at the Pyramid" },
  // Richard Frank on Anything but Love, 1989-92 (his In memoriam page).
  { name: "Jules Bennett", by: "Richard Frank", note: "Richard Frank's part on Anything but Love" },
];
