import { test } from "node:test";
import assert from "node:assert/strict";
import { ART_DESCRIPTIONS, ART_TITLES, EPISODE_SEARCH_DESCRIPTIONS, EPISODE_SEARCH_TITLES, SCREEN_SEARCH, screenDescription } from "../lib/seo";
import { LIBRARY_SHARE_PICTURES } from "./library-share-pictures";
import { SEARCH_DESCRIPTIONS, SEARCH_TITLES } from "./role-lines";
import { episodes } from "./episodes";

// Hand-written Google snippets (search pages, 7-8 Dec 2026): whole sentences Google shows without cutting.
test("hand-written search descriptions are whole sentences within 158 characters", () => {
  const ids = new Set(episodes.map((e) => e.id));
  for (const [id, d] of Object.entries(EPISODE_SEARCH_DESCRIPTIONS)) {
    assert.ok(ids.has(id), `${id} is not an episode`);
    assert.ok(d.length <= 158, `${id}: ${d.length} characters`);
    assert.match(d, /[.!?]$/, `${id} ends mid-sentence`);
  }
  // Card pages put "<Name>: " in front of their own line (the slug is about as long as the name).
  for (const [slug, d] of Object.entries(SEARCH_DESCRIPTIONS)) {
    assert.ok(slug.length + 2 + d.length <= 158, `${slug}: ${slug.length + 2 + d.length} characters with the name`);
    assert.match(d, /[.!?]$/, `${slug} ends mid-sentence`);
  }
  // Library film/TV pages that answer a question first (search pages, 9 Dec 2026).
  for (const [slug, { lead }] of Object.entries(SCREEN_SEARCH)) {
    assert.ok(lead.length <= 158, `${slug}: ${lead.length} characters`);
    assert.match(lead, /[.!?]$/, `${slug} ends mid-sentence`);
  }
});

// Hand-written episode titles (search pages, 12 Dec 2026): a real episode, its guest first, within 65 characters.
test("hand-written episode titles belong to an episode and fit", () => {
  for (const [id, t] of Object.entries(EPISODE_SEARCH_TITLES)) {
    const ep = episodes.find((e) => e.id === id);
    assert.ok(ep, `${id} is not an episode`);
    assert.ok(t.startsWith(ep.guest), `${id} does not start with ${ep.guest}`);
    assert.ok(t.length <= 65, `${id}: ${t.length} characters`);
  }
});

// Hand-written Library art titles (search pages, 12 Dec 2026): a real page (one with its share picture - the art data
// itself imports pictures, which this test can't load), within 65 characters, never cut with "…".
test("hand-written art titles belong to a page and fit", () => {
  for (const [page, t] of Object.entries(ART_TITLES)) {
    assert.ok(LIBRARY_SHARE_PICTURES.has(`art/${page}`), `${page} is not a Library art page`);
    assert.ok(t.length <= 65, `${page}: ${t.length} characters`);
    assert.ok(!t.includes("…"), `${page} is cut`);
  }
});

// Library film/TV pages say who brings the work up (search pages, 8 Dec 2026).
test("screenDescription names who brings it up, and falls back to the old wording", () => {
  assert.equal(
    screenDescription("Sweet Charity", "Directed by Bob Fosse · 1969", [{ who: "Susan Seidelman", code: "S4E9" }]),
    "Sweet Charity (Directed by Bob Fosse · 1969): Susan Seidelman brings it up in Night Fever S4E9 - with its cast, team and clip.",
  );
  const three = screenDescription("Star Trek", "Created by Gene Roddenberry · 1966–1969", [
    { who: "Eric Goode", code: "S3E6" },
    { who: "Amanda Lepore", code: "S1E3" },
    { who: "Eric Goode", code: "S3E6" },
    { who: "Nell Campbell", code: "S5E1" },
  ]);
  assert.match(three, /Eric Goode, Amanda Lepore and Nell Campbell bring it up on Night Fever/);
  assert.equal(
    screenDescription("Moby Doc", "Directed by Rob Gordon Bralver · 2021", []),
    "Moby Doc (Directed by Rob Gordon Bralver · 2021): everyone who was involved, cast and team, what the Night Fever guests said about it and its clip.",
  );
  for (const n of [1, 2, 3, 4, 9]) {
    const said = Array.from({ length: n }, (_, i) => ({ who: `A very long guest name number ${i}`, code: `S${i}E1` }));
    const d = screenDescription("A film with a rather long title indeed", "Directed by Somebody Else and Another Person · 1999", said);
    assert.ok(d.length <= 158, `${n} speakers: ${d.length}`);
  }
});

// Search pages, 10 Dec 2026: the Pop Tarts' line kept the research note "covered on the WOW page".
test("cleanStory leaves out 'covered on the ... page' notes", async () => {
  const { cleanStory } = await import("../lib/seo");
  assert.equal(cleanStory("Fenton and Randy's band. No page of their own; covered on the WOW page"), "Fenton and Randy's band.");
});

// Search pages, 13 Dec 2026: Library poster titles never lose a name to "…" - the kind of piece goes first, then the
// title stays whole.
test("long poster titles keep every name, dropping the kind of piece first", async () => {
  const { pieceTitles, siteTitle } = await import("../lib/seo");
  assert.equal(
    siteTitle(pieceTitles('Benefit for "The Long Island Four" starring Klaus Nomi, flyer, 1980')),
    'Benefit for "The Long Island Four" starring Klaus Nomi, 1980',
  );
  const pride = siteTitle(pieceTitles("Dancing into Pride Weekend, with the One Nation Under God screening, card, Limelight, 1991"));
  assert.equal(pride, "Dancing into Pride Weekend, with the One Nation Under God screening, Limelight, 1991");
  assert.equal(
    siteTitle(pieceTitles("Strange Party, with Klaus Nomi and Tseng Kwong Chi, tri-fold card, Danceteria, 1982")),
    "Strange Party, with Klaus Nomi and Tseng Kwong Chi, Danceteria, 1982",
  );
  // A title that fitted before stays as it was.
  assert.equal(siteTitle(pieceTitles("Club She card, Tunnel, 1987")), "Club She card, Tunnel, 1987 | Night Fever AFTERPARTY");
});

// Search pages, 13 Dec 2026: the guest's own Wikipedia/Wikidata pages in the episode page markup.
test("guest sameAs pages belong to an episode and are Wikipedia or Wikidata", async () => {
  const { GUEST_SAME_AS, episodeHead } = await import("../lib/seo");
  const ids = new Set(episodes.map((e) => e.id));
  for (const [id, urls] of Object.entries(GUEST_SAME_AS)) {
    assert.ok(ids.has(id), `${id} is not an episode`);
    for (const u of urls) assert.match(u, /^https:\/\/(en\.wikipedia\.org\/wiki\/|www\.wikidata\.org\/wiki\/Q\d+$)/, u);
  }
  const ld = JSON.stringify(episodeHead("s04e06", 300));
  assert.ok(ld.includes("Lauren_Ezersky") && ld.includes("Q6500208"), "Lauren's sameAs missing from the page markup");
  // 19 Dec 2026: one Wikipedia + one Wikidata page per guest, never another guest's.
  const seen = new Set<string>();
  for (const [id, urls] of Object.entries(GUEST_SAME_AS)) {
    assert.equal(urls.filter((u) => u.includes("wikipedia.org")).length, 1, `${id} needs exactly one Wikipedia page`);
    for (const u of urls) {
      assert.ok(!seen.has(u), `${u} is on two episodes`);
      seen.add(u);
    }
  }
  assert.ok(JSON.stringify(episodeHead("s01e01", 116)).includes("Q106597725"), "Dianne's sameAs missing from the page markup");
});

// Lisa, 13 Dec 2026: shows on WOW Presents Plus link only to WOW and point at a real AFTERPARTY.
test("ON_WOW entries are WOW links on real episodes", async () => {
  const { ON_WOW, onWowForEpisode } = await import("./on-wow");
  const ids = new Set(episodes.map((e) => e.id));
  for (const [slug, w] of Object.entries(ON_WOW)) {
    assert.match(w.url, /^https:\/\/www\.wowpresentsplus\.com\//, slug);
    for (const id of w.episodes) assert.ok(ids.has(id), `${slug}: ${id} is not an episode`);
  }
  assert.deepEqual(onWowForEpisode("s04e06").map((w) => w.slug), ["behind-the-velvet-ropes"]);
});

// Hand-written Library art descriptions and whole A–Z titles (search pages, 15 Dec 2026).
test("hand-written art descriptions belong to a page and are whole sentences within 158 characters", () => {
  for (const [page, d] of Object.entries(ART_DESCRIPTIONS)) {
    assert.ok(LIBRARY_SHARE_PICTURES.has(`art/${page}`), `${page} is not a Library art page`);
    assert.ok(d.length <= 158, `${page}: ${d.length} characters`);
    assert.match(d, /[.!?]$/, `${page} ends mid-sentence`);
  }
});

test("hand-written A–Z titles fit with the short site name", () => {
  for (const [slug, t] of Object.entries(SEARCH_TITLES)) {
    assert.ok(t.length + " | Night Fever".length <= 65, `${slug}: ${t.length} characters`);
    assert.ok(!t.includes("…"), `${slug} is cut`);
  }
});

// Search pages, 17 Dec 2026: card pages put "<Name>: " in front of SEARCH_DESCRIPTIONS, so a line that starts with the
// name again reads "Al Diaz: Al Diaz made..." in Google.
test("hand-written A–Z descriptions don't start with the page's own name", () => {
  const slug = (t: string) => t.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  for (const [s, d] of Object.entries(SEARCH_DESCRIPTIONS)) assert.notEqual(slug(d.slice(0, s.length)), s, `${s} repeats its name`);
});

// Search pages, 19 Dec 2026: "Raja – Night Fever S6E4: Raja, Arena…" - the topics after the code never repeat the guest.
test("episode titles don't name the guest twice", async () => {
  const { episodeHead } = await import("../lib/seo");
  for (const e of episodes) {
    const title = (episodeHead(e.id, 100).meta.find((m) => "title" in m) as { title: string }).title;
    const topics = (title.split(/Night Fever S\d+E\d+[AB]?[:,]?/)[1] ?? "").trim();
    // A film title may carry the name (Susan Seidelman's "Desperately Seeking Susan") and a stage name may share the first
    // name (Desi Santiago, "Desi Monster"), so only the start is checked, against the first two words.
    for (const name of e.guest.split(/ aka | & /)) {
      const first = name.split(" ").slice(0, 2).join(" ");
      assert.ok(!topics.startsWith(first), `${e.id}: "${title}" names ${name} twice`);
    }
  }
});
