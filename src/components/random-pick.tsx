import { useRouter, useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useRef, useState } from "react";
import { getRandomNight } from "@/lib/random-pick.functions";
import { PickObject, cellClass } from "@/components/popular-today";
import type { PopularPick } from "@/lib/popular-pages";
import type { RandomNight, RandomPick } from "@/lib/random-pick";

// "Random night out" at the bottom of every page (Lisa, 27 Nov 2026: "we should add a 'random pick' category on the bottom
// of every pages, for fun"; 28 Nov 2026, option C: "just show the version where you can see the choices and pictures already
// and then you can spin again if you like"). Four reels - who you meet, where you go, what the DJ plays, what you take home -
// already filled in, each as its own styleguide object, and "Spin again!". It sits in the shared SiteFooter
// right above "Got a suggestion for this page?", so every page gets it - except the guest AFTERPARTY pages (Lisa, 28 Nov 2026). The night is drawn on the server
// (src/lib/random-pick.server.ts) as the box comes near the screen, and every pick opens a page on this site.

const REELS: { key: keyof RandomNight; q: string }[] = [
  { key: "who", q: "Who you meet" },
  { key: "where", q: "Where you go" },
  { key: "plays", q: "What the DJ plays" },
  { key: "home", q: "What you take home" },
];

/** Wait for the pictures so the reels stop on a full picture, not a half-loaded one (at most 2.5 s). */
const preload = (srcs: (string | undefined)[]) =>
  Promise.all(
    srcs.filter(Boolean).map(
      (src) =>
        new Promise<void>((done) => {
          const img = new Image();
          const t = window.setTimeout(done, 2500);
          img.onload = img.onerror = () => {
            window.clearTimeout(t);
            done();
          };
          img.src = src!;
        }),
    ),
  );

/** A pick as the same object Most popular today uses (Lisa, 4 Dec 2026, AFTERPARTY styleguide): people polaroids, clubs
 *  door tickets, songs LP sleeves, films 35mm frames, books and magazines with a mailing label. */
function asPick(
  p: RandomPick,
): Pick<PopularPick, "kind" | "tag" | "name" | "pic" | "media" | "line" | "ticket" | "post"> {
  const guest = p.tag.match(/^Guest · S(\d+)E(\d+)([a-z]?)/);
  return {
    kind:
      p.kind === "guest"
        ? "guest"
        : p.kind === "club"
          ? "club"
          : p.kind === "library"
            ? "library"
            : "card",
    tag: guest
      ? `S${guest[1]} · E${guest[2]}${guest[3]}`
      : p.kind === "film"
        ? /TV/.test(p.tag)
          ? "TV"
          : "Film"
        : p.kind === "song"
          ? "Song"
          : p.tag,
    name: p.name,
    pic: p.pic,
    media: p.kind === "song" ? "lp" : p.kind === "film" ? "35" : p.post ? "post" : undefined,
    // A person's polaroid: the name, and "In memoriam" when it applies - not "Person".
    line: p.kind === "song" ? p.line : p.tag === "Person" ? "" : p.tag,
    ticket: p.ticket,
    post: p.post,
  };
}

export function RandomPickBox({ className = "" }: { className?: string }) {
  const draw = useServerFn(getRandomNight);
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [night, setNight] = useState<RandomNight | null>(null);
  const [state, setState] = useState<"idle" | "spinning" | "error">("idle");
  const box = useRef<HTMLElement>(null);
  const row = useRef<HTMLUListElement>(null);

  // Every pink box is the same size and each pick fills it as far as it can (Lisa, 5 Dec 2026): an object taller than its
  // box (a ticket with a long address, a polaroid with a long name, a phone screen) is scaled down until it fits.
  useEffect(() => {
    const ul = row.current;
    if (!ul) return;
    const fit = () =>
      ul.querySelectorAll<HTMLElement>(".rn-fit").forEach((el) => {
        el.style.transform = "";
        const frame = el.closest<HTMLElement>(".rn-frame");
        if (!frame) return;
        const cs = getComputedStyle(frame);
        const room = frame.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        const h = el.offsetHeight;
        if (h > room && room > 0) el.style.transform = `scale(${(room / h).toFixed(3)})`;
      });
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(ul);
    ul.addEventListener("load", fit, true);
    return () => {
      ro.disconnect();
      ul.removeEventListener("load", fit, true);
    };
  }, [night]);

  const spin = useCallback(
    async (first = false) => {
      setState("spinning");
      const started = Date.now();
      try {
        const next = await draw({ data: { here: pathname } });
        await preload(REELS.map((r) => next[r.key].pic?.src));
        // Let the reels spin a moment when the visitor pulled the lever, even when the server is quick.
        const left = (first ? 0 : 750) - (Date.now() - started);
        if (left > 0) await new Promise((r) => window.setTimeout(r, left));
        setNight(next);
        setState("idle");
      } catch {
        setState("error");
      }
    },
    [draw, pathname],
  );

  // Filled in before the visitor gets there: the first night is drawn as the box comes near the screen, again on every page.
  useEffect(() => {
    setNight(null);
    const el = box.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      void spin(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void spin(true);
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [spin]);

  const go = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    void router.navigate({ href });
  };

  // Every page, the guest AFTERPARTY pages too (Lisa, 5 Dec 2026, on the same-size pink box: "yes, like this from now onwards.
  // add to every page in the bottom"). Until then the guest AFTERPARTY pages had no box (Lisa, 28 Nov 2026).

  const spinning = state === "spinning";
  return (
    // data-nosnippet: the box changes on every visit and is the same on every page, so it never goes into a Google snippet.
    <section
      ref={box}
      aria-labelledby="random-night-heading"
      className={className}
      data-nosnippet=""
    >
      {/* Back in the black box with the pink shadow (Lisa, 5 Dec 2026: "random night out should be in a black box again draw
          a pink line around items", then "make the pink box always the same size and fit the items in as much as possible"):
          every pick in an identical pink-edged box, its own object as big as it fits. No intro, no story line, no labels. */}
      <div className="rn-box">
        <h2 id="random-night-heading" className="text-3xl leading-[0.95] text-[#f4f1ea]">
          Random <span className="text-pink">night out</span>
        </h2>
        <ul ref={row} className={`rn-row${spinning ? " rn-spin" : ""}`} aria-live="polite">
          {REELS.map(({ key, q }, i) => {
            const p = night?.[key];
            if (!p)
              return (
                <li key={key} className="rn-frame">
                  {/* The "?" is drawn by CSS (.rn-wait::before), so the page text Google reads has no row of "?"s
                      before the first night is drawn (SEO fix 4, 21 Dec 2026). */}
                  <span className="rn-wait" aria-label={q} />
                </li>
              );
            const pick = asPick(p);
            return (
              <li key={key} className={`rn-frame ${cellClass(pick)}`}>
                <a
                  href={p.href}
                  onClick={go(p.href)}
                  aria-label={`${q}: ${p.name}`}
                  className="polaroid-link group bg-transparent transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                  key={p.href}
                >
                  <span className="rn-fit">
                    <PickObject p={pick} tint={i} />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => void spin()}
            disabled={spinning}
            className="rn-btn whitespace-nowrap border-2 border-pink bg-pink px-5 py-2 text-xs font-semibold uppercase text-pink-foreground transition hover:bg-[#111] hover:text-[#f4f1ea] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
          >
            {spinning ? "Spinning…" : "Spin again!"}
          </button>
          {state === "error" && (
            <span className="text-xs text-[#f6e06a]">The reels got stuck - please spin again.</span>
          )}
        </div>
      </div>
    </section>
  );
}
