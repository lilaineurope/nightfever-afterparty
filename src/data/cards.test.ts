import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { entities, entityFor, CATEGORIES } from "./entities";
import { episodes } from "./episodes";
import { episodeStats } from "./episode-stats";
import { EPISODE_REFS } from "./episode-refs";
import { guests } from "./guests";
import { namedOn, namedOnCount } from "../lib/name-links";
import { CLUB_PARTS, INTRO_NAMES, NIGHT_PARTS, PART_NAMES } from "./club-parts";

const CLUB_PART_NAMES = new Set(PART_NAMES.map(([n]) => n));

// Guards for "no doubles, everything connected, counted properly" - run with every change:
//   npx tsx --test src/data/*.test.ts
// A failure names the card(s) to fix. If two names really are different things, add the pair to DISTINCT.

type Row = { rank: number; mentions: number; category: string; name: string; time: string };
const DIR = dirname(fileURLToPath(import.meta.url));
const EPISODE_FILES: Record<string, Row[]> = Object.fromEntries(
  readdirSync(DIR)
    .filter((f) => /^s\d\de\d\d[ab]?\.json$/.test(f))
    .map((f) => [`./${f}`, JSON.parse(readFileSync(join(DIR, f), "utf8")) as Row[]]),
);

// Pairs checked by hand and confirmed as different people/places/things.
const DISTINCT = new Set(
  [
    ["baby-rue", "boy-bar"], ["anna-sui", "annina-nosei"], ["marilyn", "marlene"], ["bailey", "bebe-buell"], ["jerry-lee-lewis", "jerry-lewis"], ["bern", "brian-eno"], ["dean-johnson", "don-johnson"], ["dany-johnson", "dean-johnson"], ["dany-johnson", "don-johnson"],
    ["leo", "lila"], ["baby", "boob"], ["devo", "diva"], ["lee", "leo"], ["lee", "lila"], ["maripol", "maury-paul"], ["mk", "mokai"], ["nice", "nico"], ["paper", "pierre"], ["paris", "piers"], ["rome", "romeo"], ["park", "pork"],
    ["valentino", "viva-valentino"], ["soho", "sushi"], ["dean-martin", "dina-martina"], ["gay-usa", "go-go-s"], ["maui", "miami"], ["rebel-soul", "robbie-leslie"], ["tatou", "tea-at-toy"], ["astro-earl", "australia"], ["hawaii", "howie"], ["carlyle", "carol"],
    ["biloxi", "bolex"], ["bitter-end", "bobby-trendy"], ["denny-s", "donnas"], ["rage", "reggae"], // S06E04
    ["jay-z", "jazz"], ["nas", "nasa"], ["paper", "peru"], ["peru", "pierre"],
    ["d-v", "devo"], ["d-v", "diva"], // Diana Vreeland's memoir (src/data/written-by.ts)
    ["bar-one", "bern"], ["bar-one", "brian-eno"], ["east-village", "east-village-eye"], ["daisy", "dose"], ["michael-jackson", "michael-jackson-one"], ["raven", "raven-o"], ["green-day", "grind"], ["tabboo", "taboo"], ["ran", "reno"], ["new-wave", "no-wave"], ["raybeats", "robots"], ["cars", "crass"], ["cock", "cookie"], ["tabboo", "tubi"], ["taboo", "tubi"],
    ["cairo", "carrie"], ["new-york", "newark"], ["bar-d-o", "broad"], ["caa", "cece"], ["crass", "cross"], ["cars", "cross"], ["g-a-y", "gia"], ["g-a-y", "go"], ["gia", "go"], ["marco", "morocco"], ["spa", "spy"], ["club-a", "club-abbey"],
    ["caa", "cuica"], ["cece", "cuica"], // the Brazilian drum April played in Pulsallama (S05E08)
    ["jo-ga", "joe-gage"], // Björk's friend Jóga in Iceland (S06E10)
  ].map((p) => p.sort().join("|")),
);

// Sound-alike key: catches spelling variants such as Terry Toy / Teri Toye or Howie Montag / Haoui Montaug.
const soundKey = (slug: string) =>
  slug.replace(/-/g, "").replace(/y/g, "i").replace(/(?!^)[aeiou]/g, "").replace(/(.)\1+/g, "$1");

const cards = entities.filter((e) => e.category !== "Mood" && !/s\d\de\d\d/.test(e.slug));

describe("cards: no doubles", () => {
  test("no two cards are spelling variants of one name", () => {
    const byKey = new Map<string, string[]>();
    for (const e of cards) byKey.set(soundKey(e.slug), [...(byKey.get(soundKey(e.slug)) ?? []), e.slug]);
    const doubles: string[] = [];
    for (const slugs of byKey.values()) {
      for (let i = 0; i < slugs.length; i++)
        for (let j = i + 1; j < slugs.length; j++) {
          const pair = [slugs[i]!, slugs[j]!].sort().join("|");
          if (!DISTINCT.has(pair)) doubles.push(pair);
        }
    }
    assert.deepEqual(doubles, [], "possible double cards - merge them, or list the pair in DISTINCT");
  });

  test("every card has one category in every episode", () => {
    const mixed = entities
      // A club's theme nights and parties fold into the club on purpose (src/data/club-parts.ts) and keep their Event rows.
      .map((e) => [e.slug, [...new Set(e.refs.filter((r) => !CLUB_PART_NAMES.has(r.name)).map((r) => r.category))]] as const)
      .filter(([, c]) => c.length > 1)
      .map(([s, c]) => `${s}: ${c.join("/")}`);
    assert.deepEqual(mixed, []);
  });

  test("every club night and party in club-parts.ts has its own page, made of real episode rows", () => {
    for (const [name, club] of INTRO_NAMES) {
      const e = entityFor(name);
      assert.equal(e?.slug, club, `${name} should fold into ${club}`);
      assert.ok(e?.refs.some((r) => r.name === name), `${name}: no episode row has this exact name`);
    }
    for (const n of NIGHT_PARTS) {
      const home = entityFor(n.names[0]!);
      assert.ok(home && home.slug !== n.club, `${n.club} / ${n.title}: needs its own page`);
      for (const name of n.names) {
        const e = entityFor(name);
        assert.equal(e?.slug, home?.slug, `${name} should open ${home?.slug}`);
        assert.ok(e?.refs.some((r) => r.name === name), `${name}: no episode row has this exact name`);
      }
    }
    for (const [club, p] of Object.entries(CLUB_PARTS)) {
      for (const look of p.looks ?? []) assert.ok(entityFor(look) && entityFor(look)?.slug !== club, `${club} look "${look}" needs its own card`);
    }
  });

  test("only house categories are used, never Place", () => {
    const bad = entities.filter((e) => !(CATEGORIES as readonly string[]).includes(e.category)).map((e) => `${e.slug}: ${e.category}`);
    assert.deepEqual(bad, []);
  });

  test("each guest has exactly one card, reached from every episode row that names them", () => {
    for (const g of guests) {
      const e = entityFor(g.name);
      assert.equal(e?.slug, g.slug, `${g.name} resolves to ${e?.slug}`);
    }
  });
});

describe("episodes: counted properly", () => {
  for (const [file, rows] of Object.entries(EPISODE_FILES)) {
    test(`${file}: ranked by mentions, then first mention, rank 1..n`, () => {
      rows.forEach((r, i) => {
        assert.equal(r.rank, i + 1, `${r.name} has rank ${r.rank}, expected ${i + 1}`);
        assert.ok(Number.isInteger(r.mentions) && r.mentions >= 0, `${r.name}: mentions ${r.mentions}`);
        if (i > 0) {
          const p = rows[i - 1]!;
          assert.ok(
            p.mentions > r.mentions || (p.mentions === r.mentions && (p.time <= r.time || !/^\d/.test(r.time) || !/^\d/.test(p.time))),
            `${p.name} (${p.mentions}, ${p.time}) is listed before ${r.name} (${r.mentions}, ${r.time})`,
          );
        }
      });
    });

    test(`${file}: no name listed twice`, () => {
      const seen = new Map<string, string>();
      for (const r of rows) {
        // A club's theme night or party row sits on the club's card by design (src/data/club-parts.ts).
        if (CLUB_PART_NAMES.has(r.name)) continue;
        const slug = entityFor(r.name)?.slug ?? r.name;
        assert.ok(!seen.has(slug), `${r.name} and ${seen.get(slug)} are the same card`);
        seen.set(slug, r.name);
      }
    });

    test(`${file}: the city of New York is counted`, () => {
      assert.ok(rows.some((r) => r.name === "New York"), "add a New York row (Location) counting the city");
    });
  }

  test("every episode's rows are listed in episode-refs.ts", () => {
    for (const ep of episodes) {
      if (!EPISODE_FILES[`./${ep.id}.json`]) continue;
      assert.ok(EPISODE_REFS.some(([id]) => id === ep.id), `${ep.id}: add its JSON import and a line to EPISODE_REFS in src/data/episode-refs.ts`);
    }
  });

  test("episode totals on boxes match their reference lists", () => {
    for (const ep of episodes) {
      const rows = EPISODE_FILES[`./${ep.id}.json`];
      if (!rows) continue;
      assert.equal(episodeStats(ep.id).references, rows.length, `${ep.id} references`);
      assert.equal(episodeStats(ep.id).mentions, rows.reduce((s, r) => s + r.mentions, 0), `${ep.id} mentions`);
    }
  });
});

describe("cards: connected", () => {
  test("a name written on another card links back (Jackie Curtis on Vain Victory)", () => {
    const jc = entityFor("Jackie Curtis")!;
    assert.ok(namedOn(jc).some((x) => x.entity.slug === "vain-victory"));
    assert.ok(namedOnCount("Jackie Curtis") >= 1);
  });

  test("every episode row belongs to a card", () => {
    for (const rows of Object.values(EPISODE_FILES))
      for (const r of rows) assert.ok(entityFor(r.name), `${r.name} has no card`);
  });
});
