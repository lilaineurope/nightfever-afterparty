import { cardTo } from "@/lib/card-link";
import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Fragment, useMemo, useRef, useState, type CSSProperties } from "react";
import { useRowEnd } from "@/lib/use-row-end";
import { getExploreIndex } from "@/lib/explore-index.functions";
import { CATEGORIES } from "@/data/categories";
import type { AzCard } from "@/lib/explore-index.server";
import { SiteFooter } from "@/components/site-footer";
import { RemoteEntityBox } from "@/components/remote-entity-box";
import { plainClick } from "@/components/moments-box";
import letterpress from "@/assets/explore-letterpress.webp";
import letterpressPhone from "@/assets/explore-letterpress-phone.webp";

export const Route = createFileRoute("/explore/")({
  staticData: { sitemap: true },
  // The stickers come from the server (src/lib/explore-index.server.ts, page weight 28 Nov 2026).
  loader: () => getExploreIndex(),
  head: () =>
    pageHead({
      path: "/explore",
      title: "Everything A–Z – every name, club & look from Night Fever",
      description:
        "Every person, club, song, book, film and look mentioned around Night Fever - each with its very own card. Dive in!",
      image: "/og/explore.jpg",
    }),
  component: ExplorePage,
});

// Everything A–Z as sticker strips (Lisa, 29 Oct 2026, option "Z4"): every name is a flyer sticker, sized in four steps by how
// often it's dropped; each sticker carries its own category (the same categories as the chips - Lisa: "use the old categories"); letters A–Z with a sticky letter bar; the category chips filter as before.
// Every name shows inline, the ones dropped once too - no "+ N names dropped once" links; rows just wrap (Lisa, 22 Nov 2026:
// "just show all items when you have enough space", on all A–Z lists and categories). Michael Alig never gets the big sizes (Lisa, 28 Oct 2026).
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("");
const letterOf = (name: string) => {
  const c = name
    .replace(/^['‘’"“(]+/, "")
    .replace(/^the\s+/i, "")
    .charAt(0)
    .toUpperCase();
  return /[A-Z]/.test(c) ? c : "#";
};
const NO_BIG = new Set(["Michael Alig"]);
type Entity = AzCard;
const sizeOf = (e: Entity, m: number) =>
  NO_BIG.has(e.name) ? 1 : m >= 60 ? 4 : m >= 20 ? 3 : m >= 6 ? 2 : 1;
const KIND: Record<string, string> = {
  Person: "az-ink",
  Organisation: "az-ink",
  Podcast: "az-ink",
  Club: "az-pink",
  Event: "az-pink",
  Music: "az-yellow",
  Film: "az-yellow",
  TV: "az-yellow",
};
// Publications (Lisa, 22 Nov 2026: "everything should be called publications - books, diaries merged to publications on
// a-z"): on the A–Z every Library item - book, diary, magazine, newspaper, column - and every book still to be written is
// a Publication, with one chip. Only the A–Z: the cards themselves and the Library shelves keep Book, Diary and the rest.
const PUBLICATION = new Set(["Book", "Diary", "Publication"]);
const azCategory = (e: Entity) => (PUBLICATION.has(e.category) ? "Publication" : e.category);
// The Publication chip sits where Book was.
const AZ_CATEGORIES = CATEGORIES.filter((c) => c !== "Diary" && c !== "Publication").map((c) =>
  c === "Book" ? "Publication" : c,
);
const azMentions = (categoryMentions: Record<string, number>, c: string) =>
  c === "Publication"
    ? [...PUBLICATION].reduce((n, x) => n + (categoryMentions[x] ?? 0), 0)
    : (categoryMentions[c] ?? 0);
const kindOf = (e: Entity) => KIND[azCategory(e)] ?? "az-paper";
// The chips say the plural (Lisa, 22 Nov 2026: "update every category into plural eg locations"); each sticker keeps
// the singular for its own name. Music, TV and Fashion stay as they are.
const PLURAL: Record<string, string> = {
  Person: "People",
  Organisation: "Organisations",
  Mood: "Moods",
  Club: "Clubs",
  Location: "Locations",
  Publication: "Publications",
  Event: "Events",
  Podcast: "Podcasts",
  Film: "Films",
};

function ExplorePage() {
  const { cards: entities, categoryMentions } = Route.useLoaderData();
  const [cat, setCat] = useState<string>("All");
  // Tap a sticker and its moments open in a box right under it, like the Library covers (Lisa, 29 Oct 2026);
  // cmd/ctrl-click still opens the card itself.
  const [sel, setSel] = useState<string | null>(null);
  // ...under the LINE of the tapped sticker, after its last sticker (Lisa, 5 Dec 2026).
  const rootRef = useRef<HTMLDivElement>(null);
  const rowEnd = useRowEnd(rootRef, sel, "a.az-st");
  const selE = sel ? entities.find((x) => x.slug === sel) : undefined;
  const byLetter = useMemo(() => {
    const shown = entities.filter((e) =>
      cat === "All" ? true : cat === "Fashion" ? !!e.fashion : azCategory(e) === cat,
    );
    const out = new Map<string, { e: Entity; m: number }[]>();
    for (const e of shown) {
      const l = letterOf(e.name);
      if (!out.has(l)) out.set(l, []);
      out.get(l)!.push({ e, m: e.m });
    }
    return out;
  }, [cat, entities]);

  return (
    <main
      className="page-sky min-h-screen bg-background text-foreground"
      style={
        {
          "--sky": `url(${letterpress})`,
          "--sky-phone": `url(${letterpressPhone})`,
        } as CSSProperties
      }
    >
      {/* Letterpress header (Lisa, 29 Oct 2026): a Gemini type-case picture in the photocopy halftone, fading after the tagline.
          Made with scripts/page-headers/fade.py. */}
      <section className="page-head px-4 text-center">
        <h1 className="timeline-title">
          <span className="timeline-strip timeline-strip-ink">Everything</span>
          {" "}
          <br />
          <span className="timeline-strip timeline-strip-pink">A–Z</span>
        </h1>
        <p className="timeline-tag">
          Every name dropped on Night Fever - the bigger, the more it&rsquo;s dropped. Tap a name
          for every moment.
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap justify-center gap-2">
          {["All", ...AZ_CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              className={`az-st az-cat ${c === "All" ? "az-ink" : (KIND[c] ?? "az-paper")}`}
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
            >
              {c === "All" ? "Everything" : (PLURAL[c] ?? c)}
              <small>{azMentions(categoryMentions, c)}</small>
            </button>
          ))}
        </div>
      </div>

      <nav className="az-bar" aria-label="Jump to a letter">
        {LETTERS.map((l) =>
          byLetter.has(l) ? (
            <a key={l} href={`#az-${l === "#" ? "num" : l}`}>
              {l}
            </a>
          ) : (
            <span key={l} aria-hidden="true">
              {l}
            </span>
          ),
        )}
      </nav>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6" ref={rootRef}>
        {LETTERS.filter((l) => byLetter.has(l)).map((l) => {
          const show = byLetter.get(l)!;
          return (
            <section key={l} id={`az-${l === "#" ? "num" : l}`} className="az-letter">
              <h2 className="az-big">{l}</h2>
              <div>
                {show.map(({ e, m }) => (
                  <Fragment key={e.slug}>
                    <Link
                      data-key={e.slug}
                      {...cardTo(e.slug)}
                      className={`az-st az-s${sizeOf(e, m)} ${kindOf(e)}`}
                      title={`${e.guest ? "Night Fever guest" : azCategory(e)} · ${m} ${m === 1 ? "mention" : "mentions"}`}
                      aria-expanded={sel === e.slug}
                      onClick={(ev) => {
                        if (!plainClick(ev)) return;
                        ev.preventDefault();
                        setSel((s) => (s === e.slug ? null : e.slug));
                      }}
                    >
                      <i>{e.guest ? "Guest" : azCategory(e)}</i>
                      {e.name}
                      <small>{m}</small>
                    </Link>
                    {selE && rowEnd === e.slug && (
                      <div className="az-detail">
                        <RemoteEntityBox
                          slug={selE.slug}
                          note={azCategory(selE)}
                          onClose={() => setSel(null)}
                        />
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <SiteFooter />
    </main>
  );
}
