import { cardTo } from "@/lib/card-link";
import { pageHead } from "@/lib/seo";
import { Timestamp } from "@/components/episode-player";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useEffect, useState, type CSSProperties } from "react";
import { EntityLink } from "../components/entity-link";
import { guestBySlug, WOW_URL } from "../data/guests";
import { decades } from "@/data/categories";
import { getTimelinePage } from "@/lib/timeline-page.functions";
import { LinkDataProvider } from "@/lib/link-index";
import { EntityText } from "../components/entity-text";
import { SiteFooter } from "@/components/site-footer";
import { AfterpartyPicker } from "@/components/afterparty-picker";
import { episodeById, episodeIdOf, episodePath, episodes, stageName } from "@/data/episodes";
import { RemoteEntityBox } from "@/components/remote-entity-box";
import { plainClick } from "@/components/moments-box";
import skyline from "@/assets/timeline-skyline.webp";
import skylinePhone from "@/assets/timeline-skyline-phone.webp";

// "<N> years of one long night" counts itself (Lisa, 28 Oct 2026): from the earliest moment on the Timeline to today, in tens.
const WORDS: Record<number, string> = { 40: "Forty", 50: "Fifty", 60: "Sixty", 70: "Seventy", 80: "Eighty", 90: "Ninety", 100: "A hundred" };
// Worked out at render time, never at module load: the live server (Cloudflare) reads its clock as 1970 outside a request, which gave "0 years".
const spanWord = (firstYear: number) => {
  const tens = Math.floor((new Date().getFullYear() - firstYear) / 10) * 10;
  return WORDS[tens] ?? "Sixty";
};

const EPISODE_IDS = new Set(episodes.map((e) => e.id));
// A guest's own episode, for the moments they are tagged in (their milestones and the curated scene moments).
const guestEpisode = (slug: string): string | undefined => {
  const g = guestBySlug[slug];
  return g ? episodeIdOf(g.episode) : undefined;
};

export const Route = createFileRoute("/timeline")({
  staticData: { sitemap: true },
  // `?ep=<id>` shows one AFTERPARTY's moments (Lisa, 29 Nov 2026: the polaroid AFTERPARTY picker "on timeline as well").
  validateSearch: (s: Record<string, unknown>): { ep?: string } =>
    typeof s["ep"] === "string" && EPISODE_IDS.has(s["ep"]) ? { ep: s["ep"] } : {},
  // The moments and their chips come from the server (src/lib/timeline-page.server.ts, page weight 28 Nov 2026).
  loader: () => getTimelinePage(),
  component: TimelinePage,
  head: () => pageHead({ path: "/timeline", title: "New York nightlife timeline, decade by decade | Night Fever", description: "The nightlife scene behind Night Fever, year by year - CBGB, Studio 54, Danceteria, Limelight, Wigstock, Drag Race. Grab a drink!", image: "/og/timeline.jpg" }),
});

function TimelinePage() {
  const { events: sorted, figures, people, links } = Route.useLoaderData();
  const hasCard = useMemo(() => new Set(people), [people]);
  const [decade, setDecade] = useState<string>("all");
  const ep = Route.useSearch().ep ?? null;
  const navigate = Route.useNavigate();
  const pickEpisode = (id: string) =>
    void navigate({ search: id ? { ep: id } : {}, replace: true, resetScroll: false });
  // One AFTERPARTY: the moments from its episode list, plus the guest's own milestones and the scene moments they are in.
  const inEp = useMemo(
    () =>
      ep
        ? sorted.filter((e) => e.source?.episodeId === ep || e.people.some((p) => guestEpisode(p) === ep))
        : sorted,
    [sorted, ep],
  );
  // Year chips elsewhere (episode pages) link to /timeline#ev-<event id>: show every decade, jump there, mark it (Lisa, 23 Oct 2026)
  const [target, setTarget] = useState<string | null>(null);
  // Tap a name chip and its moments open in a box right under the chips, like the Library covers (Lisa, 29 Oct 2026);
  // the chips stay links to the A–Z card (cmd/ctrl-click opens the card).
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    const jump = () => {
      const id = window.location.hash.startsWith("#ev-") ? decodeURIComponent(window.location.hash.slice(4)) : null;
      if (!id) return;
      setDecade("all");
      setTarget(id);
      window.setTimeout(() => document.getElementById(`ev-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);

  const shown = useMemo(
    () => (decade === "all" ? inEp : inEp.filter((e) => e.decade === decade)),
    [inEp, decade],
  );

  return (
    <LinkDataProvider value={links}>
    <main
      className="timeline-sky min-h-screen bg-background text-foreground"
      style={{ "--sky": `url(${skyline})`, "--sky-phone": `url(${skylinePhone})` } as CSSProperties}
    >
      {/* New York skyline header (Lisa, 29 Oct 2026, "S1" then "T3"): the photocopied night sky starts at the top of the page and
          fades in pixels upwards and downwards; the headline sits on black and pink flyer strips sinking into the skyline, one
          tagline on a paper strip. Made by scripts/timeline-skyline (no outside pictures). */}
      <section className="timeline-head relative px-4">
        <div className="timeline-head-in">
          <h1 className="timeline-title">
            <span className="timeline-strip timeline-strip-ink">{spanWord(sorted[0]?.year ?? 1970)} years of</span>
            {" "}
            <br />
            <span className="timeline-strip timeline-strip-pink">one long night</span>
          </h1>
          <p className="timeline-tag">The places, the drama, the releases. All there.</p>
        </div>
      </section>

      <section className="px-6">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2">
          {["all", ...decades].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDecade(d)}
              aria-pressed={decade === d}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                decade === d
                  ? "border-pink bg-pink/15 text-pink"
                  : "border-border bg-secondary text-secondary-foreground hover:border-gold/50"
              }`}
            >
              {d === "all" ? (<>Everything<span className="ml-1.5 text-pink">{inEp.length}</span></>) : <Decades text={d} />}
            </button>
          ))}
        </div>
        <div className="mx-auto mt-3 flex max-w-4xl flex-wrap items-center justify-center gap-2">
          <span className="border-2 border-[#111] bg-[#f6f0ea] px-2 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#111]">
            AFTERPARTY
          </span>
          <AfterpartyPicker value={ep} onPick={pickEpisode} label="Pick an AFTERPARTY" clearLabel="Everyone" />
        </div>
        {ep && (
          <p className="mx-auto mt-4 w-fit max-w-full border-2 border-[#111] bg-[#f6f0ea] px-3 py-1.5 text-center text-sm text-[#111] shadow-[3px_3px_0_#111]">
            {inEp.length} {inEp.length === 1 ? "moment" : "moments"} from{" "}
            <Link to={episodePath(ep as never)} className="font-semibold text-[#111] no-underline hover:text-pink">
              {stageName(episodeById(ep).guest)}&rsquo;s AFTERPARTY
            </Link>
            .
          </p>
        )}
      </section>

      <section className="px-6 py-14">
        <ol className="mx-auto max-w-3xl space-y-8 border-l border-gold/25 pl-6">
          {shown.map((e) => (
            <li
              key={e.id}
              id={`ev-${e.id}`}
              className={`relative scroll-mt-28 border-2 border-gold bg-card px-5 py-4 shadow-[5px_5px_0_var(--color-gold)] transition-colors ${target === e.id ? "outline outline-4 outline-offset-2 outline-pink" : ""}`}
            >
              <span className="absolute -left-[33px] top-5 h-3 w-3 rounded-full bg-gold" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink">
                <Decades text={e.when} />
                {e.place && (<> &middot; <EntityLink name={e.place.split(",")[0] ?? e.place} className="hover:text-gold">{e.place}</EntityLink></>)}
              </p>
              <h2 className="mt-1 text-xl font-semibold text-gold">{e.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                <EntityText text={e.text} />
              </p>
              {e.source && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Heard in the{" "}
                  <a href={`/episodes/${e.source.episodeId}`} className="text-pink underline-offset-2 hover:underline">
                    {e.source.guest} Afterparty ({e.source.label})
                  </a>
                  {e.source.time && e.source.time !== "On camera" ? (<> at <Timestamp episodeId={e.source.episodeId} time={e.source.time} /></>) : ""}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                {e.people.map((slug) => (
                  <Link
                    key={slug}
                    {...cardTo(slug)}
                    aria-expanded={open === `${e.id}|${slug}`}
                    onClick={(ev) => {
                      if (!plainClick(ev) || !hasCard.has(slug)) return;
                      ev.preventDefault();
                      setOpen((o) => (o === `${e.id}|${slug}` ? null : `${e.id}|${slug}`));
                    }}
                    className="tl-chip rounded-full border border-gold/40 px-3 py-1 text-xs font-medium text-gold transition hover:border-pink hover:bg-pink hover:text-pink-foreground"
                  >
                    {guestBySlug[slug]?.name ?? slug}
                  </Link>
                ))}
                {e.figures.map((f) => {
                  if (f === "World of Wonder")
                    return (
                      <a
                        key={f}
                        href={WOW_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-gold/40 bg-secondary px-3 py-1 text-xs text-gold transition hover:border-pink hover:bg-pink hover:text-pink-foreground"
                      >
                        {f}
                      </a>
                    );
                  const slug = figures[f];
                  const cls = "tl-chip rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground transition hover:border-pink hover:bg-pink hover:text-pink-foreground";
                  if (!slug) return <span key={f} className={cls}>{f}</span>;
                  const key = `${e.id}|${slug}`;
                  return (
                    <Link
                      key={f}
                      {...cardTo(slug)}
                      aria-expanded={open === key}
                      onClick={(ev) => {
                        if (!plainClick(ev)) return;
                        ev.preventDefault();
                        setOpen((o) => (o === key ? null : key));
                      }}
                      className={cls}
                    >
                      {f}
                    </Link>
                  );
                })}
              </div>
              {open?.startsWith(`${e.id}|`) && (
                <div className="mt-4">
                  <RemoteEntityBox slug={open.slice(e.id.length + 1)} onClose={() => setOpen(null)} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <SiteFooter />
    </main>
    </LinkDataProvider>
  );
}

// Labels are styled in capitals, but decades read "1970s", not "1970S".
function Decades({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\d{2,4}s)\b/).map((part, i) =>
        /^\d{2,4}s$/.test(part) ? (
          <span key={i}>
            {part.slice(0, -1)}
            <span className="normal-case">s</span>
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
