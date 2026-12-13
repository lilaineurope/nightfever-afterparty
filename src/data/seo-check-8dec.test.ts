// SEO check, 8 Dec 2026: descriptions end on a whole phrase, long Library titles fit, designers and shops have a trail,
// every sitemap page has a last-changed date.
import { test } from "node:test";
import assert from "node:assert/strict";
import { clip, pieceTitles, screenType, siteTitle, wordCut } from "@/lib/seo";
import { breadcrumbsFor } from "@/lib/breadcrumbs";
import { KIND_CHANGED, pageKind, sitemapLastmod } from "@/lib/sitemap-dates";

test("clip ends a long list on a whole item, not mid-word with …", () => {
  const musto =
    "The oldest club kid in the world! Village Voice legend Michael Musto on Studio 54, outlaw parties, ACT UP, the Club Kids - and, as he tells it, the vodka and the tears that came with it.";
  const out = clip(musto, 158);
  assert.ok(out.length <= 158, out);
  assert.ok(!out.endsWith("…"), out);
  assert.ok(!/\b(and|or|the)\.$/i.test(out), out);
  assert.match(out, /\.$/);
});

test("clip keeps the … fallback when no clause fits", () => {
  const out = clip("word ".repeat(60).trim(), 100);
  assert.ok(out.endsWith("…") && out.length <= 100, out);
});

test("long poster names fit in a title and keep the club and date", () => {
  const t = siteTitle(pieceTitles("WilliWear · Artventure · Artist T-Shirts · Benefit for Public Art Fund · Folded Card + RSVP card, Area, 16 May 1984"));
  assert.ok(t.length <= 65, t);
  assert.match(t, /Area, 16 May 1984/);
  // Search pages, 13 Dec 2026: a name that doesn't fit stays whole - the "…" cut lost "Johnson" here.
  const m = siteTitle(pieceTitles("Matchbook Invitation for Fashion Designer Betsey Johnson's Birthday and Her Company's 6 Year Anniversary Party, Area, 9 Aug 1984"));
  assert.ok(!m.includes("…"), m);
  assert.match(m, /Betsey Johnson's/);
  assert.match(m, /Area, 9 Aug 1984$/);
  assert.equal(wordCut("short", 65), "short");
});

test("film and TV pages say what they are", () => {
  assert.equal(screenType("TV show"), "TVSeries");
  assert.equal(screenType("Film"), "Movie");
  assert.equal(screenType("Video diary"), "CreativeWork");
});

test("designer and shop pages get a breadcrumb trail under Fashion", () => {
  for (const path of ["/library/designer/halston", "/library/shop/fiorucci"]) {
    const trail = breadcrumbsFor(path, { name: "X" });
    assert.deepEqual(trail.map((c) => c.name), ["Home", "Library", "Fashion", "X"]);
  }
});

test("every sitemap page gets a last-changed date, never in the future", () => {
  assert.equal(pageKind("/episodes/s06e01"), "episode");
  assert.equal(pageKind("/explore/tunnel"), "card");
  assert.equal(pageKind("/library/art/x"), "library");
  assert.equal(pageKind("/timeline"), "page");
  // An AFTERPARTY that went up long ago takes its kind's newer date.
  assert.equal(sitemapLastmod("/episodes/s06e01", "2026-10-10", "2026-12-31"), KIND_CHANGED.episode);
  // Its own later date wins; a date still to come never shows.
  assert.equal(sitemapLastmod("/episodes/s06e01", "2026-12-20", "2026-12-31"), "2026-12-20");
  assert.equal(sitemapLastmod("/episodes/s06e01", "2027-01-05", "2026-12-31"), KIND_CHANGED.episode);
  assert.equal(sitemapLastmod("/timeline", undefined, "2026-12-01"), "2026-12-01");
  for (const d of Object.values(KIND_CHANGED)) assert.match(d, /^\d{4}-\d{2}-\d{2}$/);
});
