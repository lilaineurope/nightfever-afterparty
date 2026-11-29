import { useRouter } from "@tanstack/react-router";
import type { PopularPick } from "@/lib/popular-pages";

// "Most popular today" on the home page (Lisa, 29 Nov 2026: "on home page - daily pick 3 episode most popular today - 3 boxes",
// "i would like to have a live for real that day most popular"): right under the Daily pick, three polaroids of the same size -
// the pages real visitors opened most today, live from GoatCounter (src/lib/popular-pages.server.ts, worked out on the server
// with the rest of the home page). Every kind of page counts: AFTERPARTIES, people, clubs and every Library page (Lisa, 29 Nov
// 2026: "we also include any other pages like clubs or libary items"). Quiet days are topped up with this week's most visited pages.
const CARD_TILT = ["rotate-1", "-rotate-[0.5deg]", "-rotate-1"];

const WHEN: Record<PopularPick["when"], string> = {
  today: "today",
  week: "this week",
  month: "this month",
};

function Photo({ p }: { p: PopularPick }) {
  // No picture yet: the name, typed big on pink, so every popular page still gets its box.
  if (!p.pic)
    return (
      <span className="flex h-full w-full items-center justify-center bg-pink p-[8%] text-center font-[family-name:var(--font-flyer)] text-[clamp(22px,3vw,34px)] uppercase leading-tight text-pink-foreground">
        {p.name}
      </span>
    );
  // A whole polaroid card (person and club pages): show only its photo (40-680 px of the 720 px wide card).
  if (p.pic.framed)
    return (
      <img
        src={p.pic.src}
        alt={p.name}
        loading="lazy"
        decoding="async"
        className="!h-auto max-w-none"
        style={{ margin: "-6.25% 0 0 -6.25%", width: "112.5%" }}
      />
    );
  // An AFTERPARTY polaroid fills the square; a club ticket, poster, cover or drawing sits whole on paper.
  return p.kind === "guest" || /\/polaroid-[^/]*$/.test(p.pic.src) ? (
    <img src={p.pic.src} alt={p.name} loading="lazy" decoding="async" />
  ) : (
    <img
      src={p.pic.src}
      alt={p.name}
      loading="lazy"
      decoding="async"
      className="bg-[#f3efe3] p-[6%]"
      style={{ objectFit: "contain" }}
    />
  );
}

export function PopularToday({ picks }: { picks: PopularPick[] }) {
  const router = useRouter();
  if (!picks.length) return null;
  const go = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    void router.navigate({ href });
  };
  return (
    <section aria-labelledby="popular-today" className="mt-16">
      <h2 id="popular-today" className="border-b-[3px] border-gold pb-2 text-4xl sm:text-[44px]">
        Most popular today
      </h2>
      <p className="mt-3 text-[15px]">
        What visitors are opening today, counted live since midnight.
      </p>
      <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map((p, i) => (
          <a
            key={p.key}
            href={p.href}
            onClick={go(p.href)}
            className={`polaroid-link group block transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink ${CARD_TILT[i % CARD_TILT.length]}`}
          >
            <div className="polaroid">
              <span className="polaroid-photo">
                <Photo p={p} />
              </span>
              <span className="mt-3.5 block text-xs uppercase">{p.tag}</span>
              <span className="mt-0.5 block font-[family-name:var(--font-flyer)] text-[26px] uppercase leading-tight transition group-hover:text-pink">
                {p.name}
              </span>
              {p.line && (
                <span className="mt-1.5 block text-[13.5px] leading-snug text-cream/75">
                  {p.line}
                </span>
              )}
              <span className="mt-2 block text-[13px]">
                <span className="bg-highlight px-1 text-cream">{p.visits}</span>{" "}
                {p.visits === 1 ? "visit" : "visits"} {WHEN[p.when]}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
