// The AFTERPARTY guest page redesign (frozen baseline spec v1, 1 Dec 2026 - REDESIGN/Lock baseline): polaroid header on
// a stripes band in the guest's on-camera colours, then three tabs "Who is <first>" | "Timeline" | "Timestamp". Shown only
// for every episode in REDESIGN_EPISODES (src/lib/afterparty-v2.ts), rendered by src/components/episode-page.tsx.
import { Link } from "@tanstack/react-router";
import { TimeText } from "@/components/time-text";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import {
  playEpisodeAt,
  Timestamp,
  TimestampLabel,
  useEpisodePlayer,
} from "@/components/episode-player";
import { CoverFace } from "@/components/cover-face";
import { RoomsMapSection } from "@/components/map-sections";
import { ShareButton } from "@/components/share-button";
import { onWowForEpisode } from "@/data/on-wow";
import { SiteFooter } from "@/components/site-footer";
import { cardTo } from "@/lib/card-link";
import { episodeById, episodePath } from "@/data/episodes";
import type { EpisodeStats } from "@/data/episode-stats";
import { Polaroid } from "@/components/episode-block";
import { toSeconds } from "@/lib/time";
import type { Ap2Line, Ap2Name, Ap2Quote, Ap2TimeRow, Ap2View } from "@/lib/afterparty-v2";
import "./afterparty-v2.css";
import { FilmFrame, LpCover, MailCover } from "@/components/media-covers";
import { OfficialSiteBox, livingAsk } from "@/components/official-site";

type Tab = "who" | "timeline" | "timestamp";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** ▶ time code: the site's one shared <Timestamp> (same look as every other page and box, Lisa 4 Dec 2026). */
function T({ ep, t }: { ep: string; t?: string | undefined }) {
  if (!t) return null;
  return <Timestamp episodeId={ep} time={t} />;
}

/** A name: its page when it has one (bold sans like the story names, black, pink on hover - baseline, Lisa 5 Dec 2026),
 *  else the same type unlinked, marked .ap2-nolink so pages still missing can be listed. */
function Nm({ n, className = "" }: { n: Ap2Name; className?: string }) {
  if (!n.slug) return <span className={`ap2-nolink ${className}`}>{n.name}</span>;
  return (
    <Link {...cardTo(n.slug)} className={`ap2-nm ${className}`}>
      {n.name}
    </Link>
  );
}

function Face({ src, src2, label }: { src?: string | undefined; src2?: string | undefined; label: string }) {
  const ini = label
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className={src2 ? "ap2-face two" : "ap2-face"}>
      {src ? <img src={src} alt="" loading="lazy" decoding="async" /> : <i>{ini}</i>}
      {src && src2 ? <img src={src2} alt="" loading="lazy" decoding="async" /> : null}
    </span>
  );
}

/** A place's picture or logo as the box background (Lisa 5 Dec 2026): CSS variables read by .has-pic / .has-logo. */
function picStyle(pic: Ap2Line["pic"]): CSSProperties | undefined {
  if (!pic) return undefined;
  return { "--pic": `url(${pic.src})`, "--pic-pos": pic.pos ?? "center" } as CSSProperties;
}

function H({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="ap2-h">
      {children}
    </h2>
  );
}

function List({ items, max, more }: { items: Ap2Name[]; max?: number; more?: number }) {
  const shown = max ? items.slice(0, max) : items;
  return (
    <>
      {shown.map((n, i) => (
        <span key={n.name + i}>
          {i > 0 && ", "}
          <Nm n={n} />
        </span>
      ))}
      {more ? <span className="ap2-more"> + {more} more</span> : null}
    </>
  );
}

function QuoteCard({ q, ep, i }: { q: Ap2Quote; ep: string; i?: number }) {
  return (
    <figure className="ap2-gq" data-i={i}>
      <Face src={q.face} src2={q.face2} label={q.who} />
      <div>
        <blockquote className="ap2-hw">“{q.quote}”</blockquote>
        <figcaption className="ap2-meta">
          {q.host && <b className="ap2-host">HOST</b>}
          {q.host ? (
            q.slug ? (
              <Link {...cardTo(q.slug)} className="ap2-nm">
                {q.who}
              </Link>
            ) : (
              <span>{q.who}</span>
            )
          ) : (
            <Link to={episodePath(q.episode as never)} className="ap2-nm">
              {q.who}
            </Link>
          )}
          {(!q.host || q.episode !== ep) && (
            <>
              {" · "}
              <Link to={episodePath(q.episode as never)} className="ap2-ep">
                {q.code}
              </Link>
            </>
          )}{" "}
          <T ep={q.episode} t={q.time} /> · {q.on}
        </figcaption>
      </div>
    </figure>
  );
}

// Per row of a transparent cut-out: where its first visible pixel sits, as a share of the width
// (null = an empty row). Read once per image from its alpha channel; null when the canvas can't read it.
const CUTOUT_EDGES = new Map<string, (number | null)[] | null>();
function cutoutLeftEdges(img: HTMLImageElement): (number | null)[] | null {
  const key = img.currentSrc || img.src;
  if (CUTOUT_EDGES.has(key)) return CUTOUT_EDGES.get(key) ?? null;
  let rows: (number | null)[] | null = null;
  try {
    const W = 96;
    const R = 48;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = R;
    const g = c.getContext("2d", { willReadFrequently: true });
    if (g) {
      g.drawImage(img, 0, 0, W, R);
      const d = g.getImageData(0, 0, W, R).data;
      rows = [];
      for (let y = 0; y < R; y++) {
        let fx: number | null = null;
        for (let xx = 0; xx < W; xx++) {
          if (d[(y * W + xx) * 4 + 3]! > 24) {
            fx = xx / W;
            break;
          }
        }
        rows.push(fx);
      }
    }
  } catch {
    rows = null;
  }
  CUTOUT_EDGES.set(key, rows);
  return rows;
}

export function AfterpartyV2Page({ v }: { v: Ap2View }) {
  useEpisodePlayer(v.id);
  const [tab, setTab] = useState<Tab>("who");
  const [club, setClub] = useState<string | null>(null);
  const F = v.first;
  const toTimeline = () => {
    setTab("timeline");
    document.getElementById("ap2-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // The intro grows sentence by sentence until the top box is as tall as the polaroid (phones: 2 sentences).
  const pcRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(v.intro.length);
  useIso(() => {
    const fit = () => {
      const pc = pcRef.current;
      const right = rightRef.current;
      if (!pc || !right) return;
      if (window.innerWidth <= 700) {
        right
          .querySelectorAll<HTMLElement>(".ap2-intro .s")
          .forEach((s, i) => (s.style.display = i < 2 ? "" : "none"));
        setShown(Math.min(2, v.intro.length));
        return;
      }
      // Baseline (Lisa 2 Dec): the top box is exactly as tall as the polaroid; the intro drops sentences
      // until everything in the right column (label to colour style) fits beside it (never fewer than 1).
      const ss = [...right.querySelectorAll<HTMLElement>(".ap2-intro .s")];
      ss.forEach((s) => (s.style.display = ""));
      const left = pc.parentElement!;
      const padL = parseFloat(getComputedStyle(left).paddingBottom) || 0;
      const padR = parseFloat(getComputedStyle(right).paddingBottom) || 0;
      const lim = pc.getBoundingClientRect().bottom + padL;
      const need = () => {
        const last = right.lastElementChild as HTMLElement | null;
        return (last ? last.getBoundingClientRect().bottom : 0) + padR;
      };
      let n = ss.length;
      while (n > 1 && need() > lim + 0.5) {
        n--;
        ss[n]!.style.display = "none";
      }
      // Still too tall with one sentence (a long quote): the quote letters shrink a little (25px down to 19px).
      const hq = right.querySelector<HTMLElement>(".ap2-hq");
      if (hq) {
        hq.style.fontSize = "";
        for (let f = 24; f >= 19 && need() > lim + 0.5; f--) hq.style.fontSize = `${f}px`;
      }
      ss.forEach((s, i) => (s.style.display = i < n ? "" : "none"));
      setShown(n);
    };
    fit();
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener("resize", fit);
  }, [v.intro.length]);

  return (
    <main className="ap2">
      <div className="ap2-wrap">
        <header className="ap2-card">
          <div className="ap2-left">
            {/* The same polaroid as on the AFTERPARTY list (baseline, Lisa 4 Dec 2026: "the polaroid on the afterparty
                list is also the same polaroid on the guests page"). */}
            <div className="ap2-pc" ref={pcRef}>
              <Polaroid
                ep={episodeById(v.id)}
                stats={{ references: v.references, mentions: v.mentions } as EpisodeStats}
                Heading="h1"
                className="w-full"
              />
            </div>
          </div>
          <div className="ap2-right" ref={rightRef}>
            {/* Baseline v3 (Lisa 4 Dec 2026, 23:57): no pink label on top at all (no AFTERPARTY #, no Hall of Fame,
                Great Connector or ranking). The dates line opens the box. */}
            <p className="ap2-dates">
              {/* One line (baseline, Lisa 4 Dec 2026) */}
              <span className="ap2-dates-rel">Released on </span>WOW {v.released} · {v.runtime} ·
              AFTERPARTY since {v.since}
            </p>
            {/* The "Top of the drop" line is gone (Lisa 4 Dec 2026); its ranking sits in the pink label. */}
            <p className="ap2-intro">
              {v.intro.map((s, i) => (
                <span key={i} className="s" style={i < shown ? undefined : { display: "none" }}>
                  {s}{" "}
                </span>
              ))}
            </p>
            <div className="ap2-btns">
              <button type="button" className="ap2-listen" onClick={() => playEpisodeAt(v.id, 0)}>
                ▶ Listen
              </button>
              <ShareButton
                path={`/episodes/${v.id}`}
                title={`${v.name}'s AFTERPARTY – Night Fever`}
                className="ap2-share"
              />
            </div>
            {/* A show the guest made that now streams on WOW Presents Plus (Lisa, 13 Dec 2026: "update it on the velvet
                ropes and Lauren page that you can watch it on wow now"; src/data/on-wow.ts). */}
            {onWowForEpisode(v.id).map((w) => (
              <p key={w.slug} className="ap2-wow">
                <a href={`/library/moving-images/${w.slug}`}>{w.name}</a> is streaming now:{" "}
                <a href={w.url} target="_blank" rel="noreferrer">
                  watch it on WOW Presents Plus ↗
                </a>
              </p>
            ))}
            {v.quote && (
              <div className="ap2-q">
                <p className="ap2-hw ap2-hq">“{v.quote.quote}”</p>
                <p className="ap2-meta">
                  - {v.quote.who ?? v.name} <T ep={v.id} t={v.quote.time} /> · {v.quote.on}
                </p>
              </div>
            )}
            {v.colours.length > 0 && (
              <div className="ap2-cs">
                <p className="ap2-mono">{F.toUpperCase()}'S COLOUR STYLE IN THE EPISODE</p>
                <div className="ap2-strip">
                  {v.colours.map((c) => (
                    <span key={c.hex + c.name} style={{ background: c.hex }} title={c.name} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="ap2-tabs" id="ap2-tabs" role="tablist">
          {(
            [
              ["who", `Who is ${F}`],
              ["timeline", "Timeline"],
              ["timestamp", "Timestamp"],
            ] as [Tab, string][]
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              className={tab === k ? "on" : ""}
              onClick={() => setTab(k)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="ap2-body">
          {tab === "who" && <Who v={v} toTimeline={toTimeline} />}
          {tab === "timeline" && <TimelineTab v={v} />}
          {tab === "timestamp" && <TimestampTab v={v} club={club} setClub={setClub} />}
          {v.map && (
            <section className="ap2-sec ap2-map">
              <RoomsMapSection
                r={v.map}
                first={F}
                id="ap2-nights-out"
                episode={v.id}
                title={`Follow ${F}'s nights out`}
                fit
              />
            </section>
          )}
        </div>
      </div>
      <div className="ap2-foot">
        <SiteFooter />
      </div>
    </main>
  );
}

// Baseline (Lisa 2 Dec): one stack of quote boxes, guests first then the hosts (HOST tag), in three tight
// columns with no gaps. Desktop: each box goes to the shortest column (tallest boxes placed first) so the
// columns end as level as possible; inside a column the boxes keep their order. Phones: one column.
function QuoteStack({ all, ep }: { all: Ap2Quote[]; ep: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState<number[][] | null>(null);
  useIso(() => {
    const run = () => {
      const el = ref.current;
      if (!el) return;
      if (window.innerWidth <= 700) {
        setCols(null);
        return;
      }
      // Heights by quote number (the cards may already sit in columns, out of order).
      const h: number[] = [];
      el.querySelectorAll<HTMLElement>(".ap2-gq[data-i]").forEach((c) => {
        h[Number(c.dataset["i"])] = c.getBoundingClientRect().height;
      });
      if (h.length !== all.length || h.some((x) => x === undefined)) return;
      // Every way of sharing the boxes over 3 columns (3^n, n is small); keep the one whose tallest column is lowest.
      const n = h.length;
      let best: number[] = [];
      let bestMax = Infinity;
      const pick: number[] = [];
      const sums = [0, 0, 0];
      const walk = (i: number) => {
        if (Math.max(...sums) >= bestMax) return;
        if (i === n) {
          bestMax = Math.max(...sums);
          best = [...pick];
          return;
        }
        for (let c = 0; c < 3; c++) {
          if (c > 0 && sums[c] === 0 && sums[c - 1] === 0) break;
          pick[i] = c;
          sums[c]! += h[i]! + 16;
          walk(i + 1);
          sums[c]! -= h[i]! + 16;
        }
      };
      walk(0);
      const out: number[][] = [[], [], []];
      best.forEach((c, i) => out[c]!.push(i));
      out.forEach((c) => c.sort((a, b) => a - b));
      out.sort((a, b) => (a[0] ?? 99) - (b[0] ?? 99));
      setCols((prev) => (JSON.stringify(prev) === JSON.stringify(out) ? prev : out));
    };
    run();
    window.addEventListener("resize", run);
    document.fonts?.ready.then(run);
    return () => window.removeEventListener("resize", run);
  }, [all.length]);
  if (cols)
    return (
      <div className="ap2-gqs ap2-gqcols" ref={ref}>
        {cols.map((c, ci) => (
          <div key={ci} className="ap2-gqc">
            {c.map((i) => (
              <QuoteCard key={i} q={all[i]!} ep={ep} i={i} />
            ))}
          </div>
        ))}
      </div>
    );
  return (
    <div className="ap2-gqs" ref={ref}>
      {all.map((q, i) => (
        <QuoteCard key={i} q={q} ep={ep} i={i} />
      ))}
    </div>
  );
}

function Who({ v, toTimeline }: { v: Ap2View; toTimeline: () => void }) {
  const F = v.first;
  const P = v.pronoun;
  const quotes = v.guestQuotes;
  return (
    <>
      {(quotes.length > 0 || v.hostQuotes.length > 0) && (
        <section className="ap2-sec">
          <H>What the Night Fever guests say about {F}</H>
          <QuoteStack all={[...quotes, ...v.hostQuotes]} ep={v.id} />
          {v.dropRows.length > 0 && <DropRows v={v} />}
        </section>
      )}

      {/* "Who is <first>" with the official site box opening the right column (Lisa, 13 Dec 2026, option B, all living people). */}
      <section className="ap2-sec ap2-two">
        <div>
          <H>Who is {F}</H>
          <ol className="ap2-story">
            {v.story.map((m, i) => (
              <li key={i}>
                {m.slug ? (
                  <Link {...cardTo(m.slug)} className="ap2-nm">
                    {m.when}
                  </Link>
                ) : (
                  <b>{m.when}</b>
                )}{" "}
                · {m.text} <T ep={v.id} t={m.time} />
              </li>
            ))}
          </ol>
          <button type="button" className="ap2-dark" onClick={toTimeline}>
            Read {F}'s whole story · Timeline →
          </button>
        </div>
        {(
          <div>
            <OfficialSiteBox site={v.official ?? undefined} first={F} ask={livingAsk(F)} className="mb-6" />
            {v.under.length > 0 && (
              <>
                <h3 className="ap2-h3">Under the wing of</h3>
                <ul className="ap2-wing">
                  {v.under.map((l, i) => (
                    <li key={i}>
                      <Nm n={l} /> <span className="ap2-arr">→</span> {l.line}{" "}
                      <T ep={v.id} t={l.time} />
                    </li>
                  ))}
                </ul>
              </>
            )}
            {v.took.length > 0 && (
              <>
                <h3 className="ap2-h3">Took under {P.their} wing</h3>
                {/* Mentor score is off every page for now (Lisa 4 Dec 2026, 23:53). */}
                <ul className="ap2-wing">
                  {v.took.map((l, i) => (
                    <li key={i}>
                      <Nm n={l} /> <span className="ap2-arr">←</span> {l.line}{" "}
                      <T ep={v.id} t={l.time} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </section>

      {v.peopleTotal > 0 && (
        <section className="ap2-sec">
          {/* No subtitle under the heading (baseline, Lisa 13 Dec 2026: "remove subtitle. add to baseline") - the polaroids speak for themselves. */}
          <H>The people {F} talks about</H>
          <PolaroidGrid
            items={v.peopleAll.map((p) => ({
              key: p.name,
              name: p.name,
              slug: p.slug,
              guestEp: p.guestEp,
              pic: p.pic,
              top: `${p.mentions}×`,
              foot: "",
              said: momentsOf(v, p, {
                time: p.time,
                text: p.said || p.line || `${F} on ${p.name}`,
              }),
              saidEp: v.id,
              saidHead: (
                <>
                  {F} on <Nm n={p} />
                </>
              ),
            }))}
          />
        </section>
      )}

      {v.work.length > 0 && (
        <section className="ap2-sec">
          <H>{F}'s work</H>
          <WorkRow v={v} />
        </section>
      )}

      {(v.clubs.length > 0 || v.places.length > 0 || v.events.length > 0) && (
        <section
          className={`ap2-sec ${v.clubs.length && (v.places.length || v.events.length) ? "ap2-two" : ""}`}
        >
          {v.clubs.length > 0 && (
            <div>
              <H>Clubs</H>
              <ClubTickets v={v} />
              <p className="ap2-small">
                {v.clubs.length} club{v.clubs.length === 1 ? "" : "s"} in {P.their} episode. Click a
                ticket: what was said, with the time codes, right under it. Click the club's name:
                its page.
              </p>
            </div>
          )}
          {(v.places.length > 0 || v.placesAlso.length > 0 || v.events.length > 0) && (
            <div>
              {(v.places.length > 0 || v.placesAlso.length > 0) && <H>Places</H>}
              {/* Lisa, 13 Dec 2026: "nights out take away from place and then turn nights out below from black to
                  pink and same size as places above. apply to all pages". Places and Nights out use the same pink H;
                  Places only shows when there are places. Baseline v3 (Lisa 4 Dec 2026, option B): spots as street
                  signs ranked by mentions, cities and neighbourhoods on one "Also" line, nights out as invitation
                  cards. Nothing tilted. */}
              {v.places.length > 0 && (
                <>
                  {/* No "Most mentioned" label above the places (baseline, Lisa 8 Dec 2026: "take away. apply to all"). */}
                  <ExpandGrid
                    className="ap2-signs"
                    items={v.places}
                    fit={v.placesFit}
                    keyOf={(p) => p.name}
                    fallbackCols={2}
                    cell={(p, i, isOpen, toggle) => (
                      <div
                        key={p.name}
                        className={`ap2-sign ap2-ce${p.pic ? (p.pic.logo ? " has-logo" : " has-pic") : ""}${isOpen ? " is-open" : ""}`}
                        title={p.pic?.credit ? `${p.line}\n${p.pic.credit}` : p.line}
                        style={picStyle(p.pic)}
                      >
                        <ExpandHit open={isOpen} label={p.name} onClick={toggle} />
                        <span className="ap2-sign-r">{i + 1}</span>
                        <b>
                          <Nm n={p} />
                        </b>
                        <small>
                          {[p.area, p.mentions ? `${p.mentions}×` : ""].filter(Boolean).join(" · ")}
                        </small>
                        <T ep={v.id} t={p.time} />
                      </div>
                    )}
                    box={(p) => (
                      <SaidBox
                        head={
                          <>
                            <Nm n={p} /> · {v.code.replace(" · ", " ")}
                          </>
                        }
                        ep={v.id}
                        said={momentsOf(v, p, { time: p.time, text: p.line })}
                      />
                    )}
                  />
                </>
              )}
              {v.placesAlso.length > 0 && (
                <p className="ap2-also">
                  Also in {P.their} episode:{" "}
                  {v.placesAlso.map((c, i) => (
                    <span key={c.name}>
                      {i > 0 && " · "}
                      <Nm n={c} />
                    </span>
                  ))}
                </p>
              )}
              {v.events.length > 0 && (
                <>
                  <H>Nights out</H>
                  <ExpandGrid
                    className="ap2-invs"
                    items={v.events}
                    oneRow={NIGHTS_ONE_ROW.has(v.id)}
                    fitToClubs={NIGHTS_FIT_CLUBS.has(v.id)}
                    keyOf={(p) => p.name}
                    fallbackCols={2}
                    cell={(p, i, isOpen, toggle) => (
                      // Nights out = typed flyers (Lisa, 8 Dec 2026, option E): the pink-flyer design in the matchbook
                      // colours - black and pink paper by turns, the picture on top when there is one, a tear-off
                      // strip with just the number of mentions and the ▶ time code. No "★ NIGHT OUT ★" label strip.
                      <div
                        key={p.name}
                        className={`ap2-inv ap2-fl ${i % 4 === 1 || i % 4 === 2 ? "ap2-fl-pk" : "ap2-fl-bk"} ap2-ce${isOpen ? " is-open" : ""}`}
                        title={p.pic?.credit}
                        style={picStyle(p.pic)}
                      >
                        <ExpandHit open={isOpen} label={p.name} onClick={toggle} />
                        <i className="ap2-fl-tape l" aria-hidden="true" />
                        <i className="ap2-fl-tape r" aria-hidden="true" />
                        {/* No label strip on top (Lisa, 12 Dec 2026, baseline: "take the top of the boxes away"):
                            a flyer without a picture starts straight with its name. */}
                        {p.pic && <div className={`ap2-fl-pic${p.pic.logo ? " is-logo" : ""}`} aria-hidden="true" />}
                        <div className="ap2-fl-body">
                          <b>
                            <Nm n={p} />
                          </b>
                          <small>{p.line}</small>
                        </div>
                        <div className="ap2-fl-tabs">
                          <span>{p.mentions ?? 1}×</span>
                          <span>
                            <T ep={v.id} t={p.time} />
                          </span>
                        </div>
                      </div>
                    )}
                    box={(p) => (
                      <SaidBox
                        head={
                          <>
                            <Nm n={p} /> · {v.code.replace(" · ", " ")}
                          </>
                        }
                        ep={v.id}
                        said={momentsOf(v, p, { time: p.time, text: p.line })}
                      />
                    )}
                  />
                </>
              )}
            </div>
          )}
        </section>
      )}

      <LibraryJukebox v={v} />

      {v.tips.length > 0 && (
        <section className="ap2-sec">
          <H>Who to interview next</H>
          <ExpandGrid
            className="ap2-cards"
            items={v.tips}
            keyOf={(t) => t.name}
            fallbackCols={2}
            cell={(t, _i, isOpen, toggle) => (
              <div key={t.name} className={`ap2-tip ap2-ce${isOpen ? " is-open" : ""}`}>
                <ExpandHit open={isOpen} label={t.name} onClick={toggle} />
                <p className="ap2-tags">
                  <b className="pk">{t.tag}</b>
                  {t.part && <b className="yl">{t.part}</b>}
                </p>
                <h3>
                  <Nm n={t} />
                </h3>
                <p>{t.why}</p>
              </div>
            )}
            box={(t) => {
              // The tip itself first, then everything else said about them in this episode.
              const tip = { time: t.time, text: t.why };
              const rest = momentsOf(v, t).filter((m) => m.time !== t.time);
              return (
                <SaidBox
                  head={
                    <>
                      <Nm n={t} /> · {t.tag} · {v.code.replace(" · ", " ")}
                    </>
                  }
                  ep={v.id}
                  said={[tip, ...rest].sort(
                    (a, b) => toSeconds(a.time ?? "0") - toSeconds(b.time ?? "0"),
                  )}
                />
              );
            }}
          />
        </section>
      )}
      {v.ideas.length > 0 && (
        <section className="ap2-sec">
          <H>To be published</H>
          <ExpandGrid
            className="ap2-cards"
            items={v.ideas}
            keyOf={(t) => t.title}
            fallbackCols={2}
            cell={(t, _i, isOpen, toggle) => (
              <div
                key={t.title}
                className={`ap2-tip ap2-ce${t.slug ? " has-cv" : ""}${isOpen ? " is-open" : ""}`}
              >
                <ExpandHit open={isOpen} label={t.madeAs ?? t.title} onClick={toggle} />
                {t.slug && (
                  // Made and in the Library (Lisa 12 Dec 2026): the real book, linked to its Library page.
                  <Link {...cardTo(t.slug)} className="ap2-idea-cv" aria-label={t.madeAs}>
                    {/* Styleguide: books = real cover + mailing label, films = 35mm frame. */}
                    {t.kind === "FILM" ? (
                      <FilmFrame name={t.madeAs ?? t.title} src={t.cover} />
                    ) : (
                      <MailCover
                        name={t.madeAs ?? t.title}
                        src={t.cover}
                        label={{ kind: "Book", code: v.code.replace(" · ", " "), time: t.time }}
                      />
                    )}
                  </Link>
                )}
                <div>
                  <p className="ap2-tags">
                    <b className="gr">{t.kind}</b>
                    <b className="yl">{t.status}</b>
                  </p>
                  <h3>
                    {t.slug ? (
                      <Link {...cardTo(t.slug)} className="ap2-nm">
                        {t.madeAs}
                      </Link>
                    ) : (
                      t.title
                    )}
                  </h3>
                  <p>{t.text}</p>
                </div>
              </div>
            )}
            box={(t) => (
              <SaidBox
                head={
                  <>
                    <b>{t.title}</b> · {t.kind} · {v.code.replace(" · ", " ")}
                  </>
                }
                ep={v.id}
                said={[
                  { time: t.time, text: t.text },
                  ...momentsOf(v, { name: t.title }).filter((m) => m.time !== t.time),
                ]
                  .sort((a, b) => toSeconds(a.time ?? "0") - toSeconds(b.time ?? "0"))
                  .concat(t.note ? [{ text: t.note }] : [])}
              />
            )}
          />
          <Link to="/library" search={{ cat: "publish-this" } as never} className="ap2-dark">
            What do you want to be made? Tell us →
          </Link>
        </section>
      )}
    </>
  );
}

/** <First>'s work (baseline, Lisa 4 Dec 2026): one row; 2 or at most 3 rows only when they are full, the rest opens
 *  with "more". A click on a picture opens what was said about it; its name there goes to its page. */
function WorkRow({ v }: { v: Ap2View }) {
  const [ref, cols] = useCols(5);
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const n = v.work.length;
  const fullRows = Math.min(3, Math.floor(n / cols));
  const cap = n <= cols ? n : fullRows * cols;
  const list = all ? v.work : v.work.slice(0, cap);
  const shown = v.work.find((w) => w.name === open);
  return (
    <>
      <div className="ap2-work" ref={ref}>
        {withBoxUnderRow(
          list.map((w, i) => {
            const isOpen = open === w.name;
            const toggle = () => setOpen(isOpen ? null : w.name);
            // Music is an LP sleeve, films and TV a 35mm frame (Lisa, 4 Dec 2026); the rest keep the stamp tile.
            const media =
              w.type === "MUSIC" ? (
                <LpCover name={w.name} year={w.year} src={w.cover} tint={i} />
              ) : w.type === "FILM" || w.type === "TV" ? (
                <FilmFrame
                  name={w.name}
                  year={w.year}
                  src={w.cover}
                  tag={w.type === "TV" ? "TV" : "Film"}
                  bare
                />
              ) : null;
            if (media)
              return (
                <div
                  key={w.name}
                  className={`ap2-wm ${w.type === "MUSIC" ? "lp" : "f35"} ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="ap2-wbtn"
                    onClick={toggle}
                    aria-expanded={isOpen}
                  >
                    {media}
                  </button>
                  {/* No title or time line under a work box (Lisa 5 Dec 2026, 01:05): the episode and ▶ time open
                      with the quotes under the row (click and expand). */}
                </div>
              );
            return (
              <div
                key={w.name}
                className={`ap2-wk ${w.cover ? "cv" : ""} ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="ap2-wkl ap2-wbtn"
                  onClick={toggle}
                  aria-expanded={isOpen}
                >
                  {w.cover && <img src={w.cover} alt="" loading="lazy" />}
                  <span
                    className={`ap2-stamp ${i % 2 ? "k" : "p"} ${w.name.length > 40 ? "xl" : w.name.length > 22 ? "l" : ""}`}
                  >
                    <b>{w.name}</b>
                    {w.year && <small>{w.year}</small>}
                  </span>
                  <span className="ap2-wt">{w.type}</span>
                </button>
              </div>
            );
          }),
          shown ? list.findIndex((w) => w.name === shown.name) : -1,
          cols,
          shown && (
            <SaidBox
              head={
                <>
                  {shown.slug ? (
                    <Link {...cardTo(shown.slug)} className="ap2-nm">
                      {shown.name}
                    </Link>
                  ) : shown.url ? (
                    <a href={shown.url} target="_blank" rel="noopener noreferrer" className="ap2-nm">
                      {shown.name} ↗
                    </a>
                  ) : (
                    <b>{shown.name}</b>
                  )}{" "}
                  · {shown.type}
                  {shown.year ? ` · ${shown.year}` : ""} · {v.code.replace(" · ", " ")}
                </>
              }
              ep={v.id}
              said={momentsOf(v, shown, {
                time: shown.time,
                text: shown.said ?? `${v.first} on ${shown.name}`,
              })}
            />
          ),
        )}
      </div>
      {n > cap && (
        <button type="button" className="ap2-more ap2-link" onClick={() => setAll(!all)}>
          {all ? "less" : `+ ${n - cap} more`}
        </button>
      )}
    </>
  );
}

/** How many columns a grid shows right now (desktop and phone differ), so rows can be counted. */
/** How many club tickets fit beside the Places and nights out column, so both columns end level (Lisa, 8 Dec 2026).
 *  Measured once the page has laid out and again when the window changes size; opening a box does not change it. */
function useClubsFit(ref: RefObject<HTMLDivElement | null>, fallback: number) {
  const [fit, setFit] = useState(fallback);
  useEffect(() => {
    const grid = ref.current;
    const col = grid?.parentElement;
    const other = col?.nextElementSibling as HTMLElement | null | undefined;
    if (!grid || !col || !other) return;
    const measure = () => {
      // The nights out on the right were cut to end level with the clubs (NIGHTS_FIT_CLUBS): show every club.
      if (other.dataset["nightsCut"] === "1") {
        setFit(Number.POSITIVE_INFINITY);
        return;
      }
      const first = grid.querySelector<HTMLElement>(".ap2-tk");
      const otherEnd = other.lastElementChild?.getBoundingClientRect().bottom;
      const colEnd = col.lastElementChild?.getBoundingClientRect().bottom;
      if (!first || otherEnd == null || colEnd == null) return;
      // Stacked columns (phones): keep the page's own count.
      if (Math.abs(col.getBoundingClientRect().top - other.getBoundingClientRect().top) > 4) {
        setFit(fallback);
        return;
      }
      const cs = getComputedStyle(grid);
      const cols = Math.max(1, cs.gridTemplateColumns.split(" ").filter(Boolean).length);
      const gap = parseFloat(cs.rowGap) || 0;
      const rowH = first.offsetHeight + gap;
      const below = colEnd - grid.getBoundingClientRect().bottom; // "more" button and the small note
      const room = otherEnd - grid.getBoundingClientRect().top - Math.max(0, below);
      const rows = Math.max(1, Math.floor((room + gap) / rowH));
      setFit(rows * cols);
    };
    measure();
    void document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    other.addEventListener("ap2-level", measure);
    return () => {
      window.removeEventListener("resize", measure);
      other.removeEventListener("ap2-level", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fallback]);
  return fit;
}

/** How many nights out fit beside the Clubs column with ALL its clubs shown, in whole rows, leaving room for the "more"
 *  button (NIGHTS_FIT_CLUBS). undefined = show them all: the page is stacked (phones), or the nights out already end
 *  above the clubs (then the clubs are cut to them as before). Measured with every flyer on the page, once it has laid
 *  out and again when the window changes size; it then tells the Clubs column (event "ap2-level") so the two never
 *  chase each other. */
function useNightsFit(
  ref: RefObject<HTMLDivElement | null>,
  enabled: boolean,
  count: number,
): number | undefined {
  const [fit, setFit] = useState<number | undefined>(undefined);
  const [pass, setPass] = useState(0);
  useIso(() => {
    const grid = ref.current;
    const col = grid?.parentElement;
    if (!enabled || !grid || !col || fit !== undefined) return;
    const left = col.previousElementSibling as HTMLElement | null;
    const tix = left?.querySelector<HTMLElement>(".ap2-tix");
    const tell = (cut: boolean) => {
      col.dataset["nightsCut"] = cut ? "1" : "";
      col.dispatchEvent(new Event("ap2-level"));
    };
    const first = tix?.querySelector<HTMLElement>(".ap2-tk");
    if (
      !left ||
      !tix ||
      !first ||
      Math.abs(left.getBoundingClientRect().top - col.getBoundingClientRect().top) > 4
    )
      return tell(false);
    // Where the Clubs column ends with every club shown: whole rows of tickets, then the small note under them.
    const ts = getComputedStyle(tix);
    const tCols = Math.max(1, ts.gridTemplateColumns.split(" ").filter(Boolean).length);
    const tGap = parseFloat(ts.rowGap) || 0;
    const total = Number(tix.dataset["total"]) || tix.querySelectorAll(".ap2-tk").length;
    const rows = Math.ceil(total / tCols);
    const tixTop = tix.getBoundingClientRect().top;
    const clubsMore = left.querySelector<HTMLElement>(":scope > .ap2-more");
    const moreH = (b: HTMLElement | null) =>
      b ? b.offsetHeight + (parseFloat(getComputedStyle(b).marginTop) || 0) : 0;
    const note =
      (left.lastElementChild?.getBoundingClientRect().bottom ?? 0) -
      tix.getBoundingClientRect().bottom -
      moreH(clubsMore);
    const leftEnd = tixTop + rows * (first.offsetHeight + tGap) - tGap + Math.max(0, note);
    const rightEnd = col.lastElementChild?.getBoundingClientRect().bottom ?? 0;
    if (rightEnd <= leftEnd + 2) return tell(false);
    // Whole rows of flyers that end above the clubs' end, minus room for this list's own "more" button.
    const gs = getComputedStyle(grid);
    const cols = Math.max(1, gs.gridTemplateColumns.split(" ").filter(Boolean).length);
    const room = leftEnd - (moreH(col.querySelector<HTMLElement>(".ap2-more")) || 34);
    const cells = [...grid.children].filter((c) => c.classList.contains("ap2-inv"));
    let fitRows = 0;
    for (let r = 0; r * cols < cells.length; r++) {
      const bottom = Math.max(
        ...cells.slice(r * cols, r * cols + cols).map((c) => c.getBoundingClientRect().bottom),
      );
      if (bottom > room) break;
      fitRows = r + 1;
    }
    const n = Math.max(1, fitRows) * cols;
    if (n >= count) return tell(false);
    setFit(n);
    tell(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, pass, fit, count]);
  useEffect(() => {
    if (!enabled) return;
    // Measure again with every flyer shown once the fonts are in and whenever the window changes size.
    const again = () => {
      setFit(undefined);
      setPass((p) => p + 1);
    };
    void document.fonts?.ready.then(again);
    window.addEventListener("resize", again);
    return () => window.removeEventListener("resize", again);
  }, [enabled]);
  return fit;
}

function useCols(fallback: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () =>
      setCols(
        Math.max(1, getComputedStyle(el).gridTemplateColumns.split(" ").filter(Boolean).length),
      );
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, cols] as const;
}

type Said = { time?: string | undefined; text: string };

/** Every moment in this episode about one name, in episode order: its reference rows, then the story and Timeline lines
 *  of this episode that name it. The one list every click-and-expand box shows (baseline, Lisa 5 Dec 2026). */
function momentsOf(
  v: Ap2View,
  n: { name: string; slug?: string | undefined },
  fallback?: Said,
): Said[] {
  const said: Said[] = [];
  const key = n.name
    .replace(/\s*\(.*?\)\s*/g, " ")
    .replace(/^the\s+/i, "")
    .trim()
    .toLowerCase();
  const names = (t?: string) => key.length > 3 && !!t && t.toLowerCase().includes(key);
  const add = (time: string | undefined, text: string) => {
    if (!text) return;
    if (time ? said.some((m) => m.time === time) : said.some((m) => m.text === text)) return;
    said.push({ time, text });
  };
  for (const r of v.refs)
    if (r.name === n.name || (n.slug && r.slug === n.slug)) add(r.time, r.context);
  for (const st of v.story) if (names(st.text)) add(st.time, st.text);
  for (const t of v.timeline)
    if (t.time && (!t.episode || t.episode === v.id) && (names(t.text) || names(t.quote)))
      add(t.time, t.quote ? `“${t.quote}”` : t.text);
  if (!said.length && fallback) add(fallback.time, fallback.text);
  return said.sort((a, b) => toSeconds(a.time ?? "0") - toSeconds(b.time ?? "0"));
}

/** Click and expand on a box that also holds links (a name, a club page, a ▶ time): a see-through button over the
 *  whole box opens what was said under its row; the links inside sit above it and keep doing their own job. */
function ExpandHit({
  open,
  label,
  onClick,
}: {
  open: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="ap2-hit"
      aria-expanded={open}
      aria-label={`What was said about ${label}`}
      onClick={onClick}
    />
  );
}

/** A grid of boxes where a click on a box opens what was said about it right under its row (baseline, Lisa 5 Dec
 *  2026: "apply a click and expand principle right under the box which shows the quotes and timestamps", to every box
 *  on every guest page). */
/** Pages whose nights out show one row, the rest behind "more" (Lisa, 12 Dec 2026, James St. James: "night out after
 *  first row do a 'more' click and expand"). */
const NIGHTS_ONE_ROW = new Set(["s06e01"]);

/** Pages whose nights out stop where the Clubs column on the left ends, the rest behind "more" that opens in place
 *  (Lisa, 13 Dec 2026, Elyssa Maxx Goodman: "shorten nights out list on the height of the left row, do a more and then
 *  click and expand"). Elsewhere the clubs still run down as far as the nights out (Lisa, 8 Dec 2026). */
const NIGHTS_FIT_CLUBS = new Set(["s04e11"]);

function ExpandGrid<X>({
  className,
  items,
  fit,
  oneRow,
  fitToClubs,
  keyOf,
  fallbackCols,
  cell,
  box,
}: {
  className: string;
  items: X[];
  /** Show this many, the rest open in place with "more" (baseline, Lisa 6 Dec 2026). */
  fit?: number;
  /** Show only the first row (as many as the grid has columns right now), the rest behind "more". */
  oneRow?: boolean;
  /** Show the rows that fit beside the Clubs column on the left (all its clubs shown), the rest behind "more". */
  fitToClubs?: boolean;
  keyOf: (x: X) => string;
  fallbackCols: number;
  cell: (x: X, i: number, open: boolean, toggle: () => void) => ReactNode;
  box: (x: X) => ReactNode;
}) {
  const [ref, cols] = useCols(fallbackCols);
  const [open, setOpen] = useState<string | null>(null);
  const clubsFit = useNightsFit(ref, !!fitToClubs && !oneRow, items.length);
  const [list, more] = useMore(items, oneRow ? cols : (clubsFit ?? fit));
  const idx = list.findIndex((x) => keyOf(x) === open);
  return (
    <>
      <div className={className} ref={ref}>
        {withBoxUnderRow(
          list.map((x, i) => {
            const k = keyOf(x);
            const isOpen = open === k;
            return cell(x, i, isOpen, () => setOpen(isOpen ? null : k));
          }),
          idx,
          cols,
          idx >= 0 ? box(list[idx]!) : null,
        )}
      </div>
      {more}
    </>
  );
}

/** A list cut to line up with the box on the other side shows ALL its items anyway: the first `fit`, then a
 *  "+ N more" button that opens the rest in place, and "less" folds them back (baseline, Lisa 6 Dec 2026: "always show
 *  all clubs, when list has to adjust to list on the other side, just apply a 'more' button with a click and expand
 *  principle"). Nothing is ever dropped silently. */
function useMore<X>(items: X[], fit?: number): [X[], ReactNode] {
  const [all, setAll] = useState(false);
  if (fit == null || items.length <= fit) return [items, null];
  return [
    all ? items : items.slice(0, fit),
    <MoreButton key="more" all={all} hidden={items.length - fit} onClick={() => setAll(!all)} />,
  ];
}

function MoreButton({
  all,
  hidden,
  onClick,
}: {
  all: boolean;
  hidden: number;
  onClick: () => void;
}) {
  return (
    <button type="button" className="ap2-more ap2-link" aria-expanded={all} onClick={onClick}>
      {all ? "less" : `+ ${hidden} more`}
    </button>
  );
}

/** The club tickets. A click on the ticket (or "▶ <their> moments") opens what was said about the club, with the time
 *  codes, right under the ticket's row (baseline, Lisa 5 Dec 2026, 01:00: "turn these into a click and expand principle
 *  underneath with list of quotes and timestamps as usual"); the club's name and "CLUB PAGE →" open its page. */
function ClubTickets({ v }: { v: Ap2View }) {
  const P = v.pronoun;
  const [ref, cols] = useCols(2);
  const [open, setOpen] = useState<string | null>(null);
  // Every club of the episode. On a wide screen the tickets run down as far as Places and nights out on the right
  // (Lisa, 8 Dec 2026: "show full list of nights out and match length with clubs on the left"); "more" opens the rest
  // in place. Stacked on a phone, clubsFit show.
  const fit = useClubsFit(ref, v.clubsFit);
  const [list, more] = useMore(v.clubs, fit);
  const shown = list.find((c) => c.name === open);
  // Every moment in this episode: its reference line, then the story and timeline lines that name the club.
  const said = shown ? momentsOf(v, shown, { time: shown.time, text: shown.line }) : [];
  return (
    <>
      <div className="ap2-tix" ref={ref} data-total={v.clubs.length}>
        {withBoxUnderRow(
          list.map((c, i) => {
            const isOpen = open === c.name;
            return (
              <div
                key={c.name}
                className={`ap2-tk ${c.bg ? "bg" : i % 2 ? "pk" : "bk"} ${isOpen ? "is-open" : ""}`}
                style={
                  c.bg
                    ? ({
                        backgroundImage: `url(${c.bg})`,
                        backgroundPosition: c.pos ?? "center",
                      } as CSSProperties)
                    : undefined
                }
              >
                <ExpandHit
                  open={isOpen}
                  label={c.name}
                  onClick={() => setOpen(isOpen ? null : c.name)}
                />
                <div className="ap2-tkin">
                  {c.slug ? (
                    <Link {...cardTo(c.slug)} className="ap2-tkn">
                      {c.name}
                    </Link>
                  ) : (
                    <span className="ap2-tkn">{c.name}</span>
                  )}
                  <span className="ap2-tkl">{c.line}</span>
                  <button
                    type="button"
                    className="ap2-tkm"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : c.name)}
                  >
                    ▶ {P.their.toUpperCase()} MOMENTS {isOpen ? "▴" : "▾"}
                  </button>
                </div>
                {c.slug && (
                  <Link
                    {...cardTo(c.slug)}
                    className="ap2-tkside"
                    aria-label={`${c.name}: club page`}
                  >
                    CLUB PAGE →
                  </Link>
                )}
              </div>
            );
          }),
          shown ? list.indexOf(shown) : -1,
          cols,
          shown && (
            <SaidBox
              head={
                <>
                  {shown.slug ? (
                    <Link {...cardTo(shown.slug)} className="ap2-nm">
                      {shown.name}
                    </Link>
                  ) : (
                    <b>{shown.name}</b>
                  )}{" "}
                  · {said.length} moment{said.length === 1 ? "" : "s"} in {P.their} episode
                </>
              }
              ep={v.id}
              said={said}
            />
          ),
        )}
      </div>
      {more}
    </>
  );
}

/** Library tiles (baseline, Lisa 5 Dec 2026, 01:05: "drop these as they are in the box already - apply a click and
 *  expand principle right under the box which shows the quotes and timestamps"): only the cover; a click opens what was
 *  said about it, with the time codes, under its row, and its name there opens its Library page. */
function LibTiles({ v, tiles }: { v: Ap2View; tiles: Ap2View["library"] }) {
  const [ref, cols] = useCols(6);
  const [open, setOpen] = useState<string | null>(null);
  const shown = tiles.find((t) => t.key === open);
  const said: Said[] = shown
    ? momentsOf(v, shown, { time: shown.time, text: `${v.first} on ${shown.name}` })
    : [];
  if (shown?.why && !said.some((m) => m.text === shown.why)) said.unshift({ text: shown.why });
  return (
    <div className="ap2-tiles" ref={ref}>
      {withBoxUnderRow(
        tiles.map((t) => {
          const isOpen = open === t.key;
          return (
            <button
              key={t.key}
              type="button"
              className={`ap2-lt ${isOpen ? "is-open" : ""}`}
              aria-expanded={isOpen}
              aria-label={t.name}
              title={t.name}
              onClick={() => setOpen(isOpen ? null : t.key)}
            >
              <span className="ap2-ltc">
                <CoverFace d={t.design} />
              </span>
            </button>
          );
        }),
        shown ? tiles.indexOf(shown) : -1,
        cols,
        shown && (
          <SaidBox
            head={
              <>
                <Link to={shown.to as never} className="ap2-nm">
                  {shown.name}
                </Link>{" "}
                · {v.code.replace(" · ", " ")}
              </>
            }
            ep={v.id}
            said={said}
          />
        ),
      )}
    </div>
  );
}

/** Click and expand (baseline, Lisa 5 Dec 2026, 00:54: "the click and expand box should show directly underneath the
 *  clicked box"): put the box into the grid right after the last cell of the clicked cell's row, full width. */
function withBoxUnderRow(
  cells: ReactNode[],
  openIdx: number,
  cols: number,
  box: ReactNode,
): ReactNode[] {
  if (openIdx < 0 || !box) return cells;
  const at = Math.min(cells.length, (Math.floor(openIdx / cols) + 1) * cols);
  return [
    ...cells.slice(0, at),
    <div key="__said" className="ap2-said-row">
      {box}
    </div>,
    ...cells.slice(at),
  ];
}

/** What was said, opened under a row by a click on a picture (click and expand). */
function SaidBox({
  head,
  ep,
  said,
}: {
  head: ReactNode;
  ep: string;
  said: { time?: string | undefined; text: string }[];
}) {
  return (
    <div className="ap2-dropsaid">
      <p className="ap2-dropsaid-h">{head}</p>
      <ul>
        {said.map((m, i) => (
          <li key={i}>
            {m.time && <T ep={ep} t={m.time} />} <TimeText text={m.text} episodeId={ep} />
          </li>
        ))}
      </ul>
    </div>
  );
}

type GridItem = {
  key: string;
  name: string;
  slug?: string | undefined;
  /** A guest: their actual AFTERPARTY polaroid (the card on the AFTERPARTY list). */
  guestEp?: string | undefined;
  pic?: string | undefined;
  top?: string | undefined;
  foot: string;
  said: { time?: string | undefined; text: string }[];
  saidEp: string;
  saidHead: ReactNode;
};

/** Polaroid boxes, most mentioned first: at most 2 rows, then a "more" box that opens all of them (baseline, Lisa
 *  4 Dec 2026). A click on a picture opens what was said underneath; a click on the name goes to their page. */
function PolaroidGrid({ items }: { items: GridItem[] }) {
  const [ref, cols] = useCols(8);
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const cap = cols * 2;
  const rows = all || items.length <= cap ? items : items.slice(0, cap - 1);
  const shown = items.find((x) => x.key === open);
  return (
    <>
      <div className="ap2-pgrid" ref={ref}>
        {withBoxUnderRow(
          [
            ...rows.map((x) => {
              const isOpen = open === x.key;
              const toggle = x.said.length ? () => setOpen(isOpen ? null : x.key) : undefined;
              if (x.guestEp)
                return (
                  <Polaroid
                    key={x.key}
                    ep={episodeById(x.guestEp)}
                    compact
                    open={isOpen}
                    onPhoto={toggle}
                    className={isOpen ? "is-open" : ""}
                    foot={x.foot}
                  />
                );
              const pic = x.pic ? (
                <img src={x.pic} alt="" loading="lazy" />
              ) : (
                <Face src={undefined} label={x.name} />
              );
              return (
                <div key={x.key} className={`polaroid polaroid-sm ${isOpen ? "is-open" : ""}`}>
                  {toggle ? (
                    <button
                      type="button"
                      className="polaroid-photo"
                      onClick={toggle}
                      aria-expanded={isOpen}
                      aria-label={`What was said about ${x.name}`}
                    >
                      {pic}
                    </button>
                  ) : (
                    <span className="polaroid-photo">{pic}</span>
                  )}
                  {x.top && (
                    <span className="polaroid-sm-se">
                      <span>{x.top}</span>
                    </span>
                  )}
                  {x.slug ? (
                    <Link {...cardTo(x.slug)} className="polaroid-sm-name">
                      {x.name}
                    </Link>
                  ) : (
                    <span className="polaroid-sm-name">{x.name}</span>
                  )}
                  {x.foot && <span className="polaroid-sm-foot">{x.foot}</span>}
                </div>
              );
            }),
            items.length > cap && (
              <button
                key="__more"
                type="button"
                className="polaroid polaroid-sm ap2-pmore"
                onClick={() => setAll(!all)}
              >
                {all ? "less" : `+ ${items.length - (cap - 1)} more`}
              </button>
            ),
          ].filter(Boolean),
          shown ? rows.findIndex((x) => x.key === shown.key) : -1,
          cols,
          shown && <SaidBox head={shown.saidHead} ep={shown.saidEp} said={shown.said} />,
        )}
      </div>
    </>
  );
}

// Top of the drop, inside "What the Night Fever guests say about <First>" (baseline, Lisa 4 Dec 2026): no sub-heading;
// every other guest who names <First> as their ACTUAL polaroid (the same card as on the AFTERPARTY list).
function DropRows({ v }: { v: Ap2View }) {
  return (
    <div className="ap2-drops">
      <PolaroidGrid
        items={v.dropRows.map((r) => ({
          key: r.episode,
          name: r.guest,
          slug: r.slug,
          guestEp: r.episode,
          foot:
            r.mentions > 0
              ? `${r.mentions} mention${r.mentions === 1 ? "" : "s"}`
              : `named ${r.count}×`,
          said: r.said.length
            ? r.said
            : [{ text: `${r.guest} names ${v.first} ${r.count}× in ${r.code}` }],
          saidEp: r.episode,
          saidHead: (
            <>
              <Link to={episodePath(r.episode as never)} className="ap2-nm">
                {r.guest}
              </Link>{" "}
              · {r.code} on {v.first}
            </>
          ),
        }))}
      />
    </div>
  );
}

/** <First>'s Library (left) and the AFTERPARTY Jukebox (right): Side A adds clips until it ends level with the Library. */
function LibraryJukebox({ v }: { v: Ap2View }) {
  const F = v.first;
  const P = v.pronoun;
  const libRef = useRef<HTMLDivElement>(null);
  const jbRef = useRef<HTMLDivElement>(null);
  const sleeveRef = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(Math.min(7, v.clips.length));
  // "more" opens the clips past the fit in place (baseline, Lisa 6 Dec 2026).
  const [all, setAll] = useState(false);
  const hasLib = v.inside.length + v.library.length > 0;
  useIso(() => {
    const fit = () => {
      const L = libRef.current;
      const J = jbRef.current;
      if (!J) return;
      const rows = [...J.querySelectorAll<HTMLElement>(".ap2-jr")];
      if (all) {
        rows.forEach((r) => (r.hidden = false));
        return;
      }
      const base = Math.min(7, rows.length);
      if (!L || window.innerWidth <= 860) {
        rows.forEach((r, i) => (r.hidden = i >= base));
        setN(base);
        return;
      }
      // Desktop: add clips in episode order until the Jukebox ends level with the end of the Library.
      const end = L.getBoundingClientRect().bottom;
      rows.forEach((r) => (r.hidden = true));
      let k = 0;
      for (; k < rows.length; k++) {
        rows[k]!.hidden = false;
        if (J.getBoundingClientRect().bottom > end + 1 && k >= 3) {
          rows[k]!.hidden = true;
          break;
        }
      }
      setN(k);
    };
    fit();
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener("resize", fit);
  }, [v.clips.length, v.inside.length, v.library.length, all]);
  // Baseline v3 (Lisa 4 Dec 2026): the xerox cut-out stands on the pink band, right-aligned, as big as
  // the sleeve allows: whole head and both shoulders, never cropped. Its see-through corners may pass
  // behind the name and the clip line, but no visible pixel touches them (checked row by row on the
  // cut-out's own alpha channel).
  useIso(() => {
    const fit = () => {
      const s = sleeveRef.current;
      // Health check, 14 Dec 2026: a long name ran under the pink band (Chi Chi Valenti & Johnny Dynell, six lines) or
      // off the sleeve (MICHELANGE·LO, XTRAVAGANZ·A, cut by its edge). The name steps down from 40px until every word
      // fits across and the name and the clip line fit above the band.
      const stop = s?.querySelector<HTMLElement>(".ap2-stop");
      const big = s?.querySelector<HTMLElement>(".ap2-big");
      if (s && stop && big) {
        s.classList.remove("sub-low");
        big.style.fontSize = "";
        const edge = s.getBoundingClientRect().right - 12;
        const tooBig = () =>
          stop.scrollHeight > stop.clientHeight + 1 ||
          [...big.children].some((w) => {
            const r = document.createRange();
            r.selectNodeContents(w);
            return r.getBoundingClientRect().right > edge;
          });
        for (let fs = 40; fs > 20 && tooBig(); ) big.style.fontSize = `${(fs -= 2)}px`;
      }
      const x = s?.querySelector<HTMLImageElement>(".ap2-xp");
      const t = s?.querySelector<HTMLElement>(".ap2-jbt");
      if (!s || !x || !t || !x.naturalWidth) return;
      const S = s.getBoundingClientRect();
      const ar = x.naturalWidth / x.naturalHeight;
      const band = t.getBoundingClientRect().top - S.top;
      const gap = 8;
      const right = 4;
      const left = cutoutLeftEdges(x);
      const best = () => {
        const blocks = [...s.querySelectorAll<HTMLElement>(".ap2-big span, .ap2-sub2")].map((e) => {
          const r = e.getBoundingClientRect();
          return {
            top: r.top - S.top - gap,
            bottom: r.bottom - S.top + gap,
            right: r.right - S.left + gap,
          };
        });
        const fits = (w: number) => {
          const h = w / ar;
          const x0 = S.width - right - w;
          const y0 = band - h;
          if (x0 < gap || y0 < gap) return false;
          if (!left) return blocks.every((k) => k.bottom <= y0 || x0 >= k.right);
          return blocks.every((k) =>
            left.every((fx, i) => {
              const yTop = y0 + (i / left.length) * h;
              const yBot = y0 + ((i + 1) / left.length) * h;
              if (yBot <= k.top || yTop >= k.bottom || fx === null) return true;
              return x0 + fx * w >= k.right;
            }),
          );
        };
        let lo = 0;
        let hi = Math.min(S.width - right - gap, (band - gap) * ar);
        for (let i = 0; i < 18; i++) {
          const mid = (lo + hi) / 2;
          if (fits(mid)) lo = mid;
          else hi = mid;
        }
        return lo;
      };
      // Try the clip line under the name and down above the band; keep whichever lets the cut-out grow most.
      s.classList.remove("sub-low");
      const high = best();
      s.classList.add("sub-low");
      const low = best();
      if (high >= low) s.classList.remove("sub-low");
      const lo = Math.max(40, high, low);
      x.style.width = `${lo}px`;
      x.style.bottom = `${S.height - band}px`;
    };
    const img = sleeveRef.current?.querySelector<HTMLImageElement>(".ap2-xp");
    img?.addEventListener("load", fit);
    fit();
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => {
      window.removeEventListener("resize", fit);
      img?.removeEventListener("load", fit);
    };
  }, [v.cutout]);

  const ws = v.name.split(/\s+/);
  return (
    <section className={`ap2-sec ${hasLib ? "ap2-lj" : ""}`}>
      {hasLib && (
        <div ref={libRef}>
          <H>{F}'s Library</H>
          {v.inside.length > 0 && (
            <>
              <h3 className="ap2-h3">
                {F} inside · {v.inside.length}
              </h3>
              <LibTiles v={v} tiles={v.inside} />
            </>
          )}
          {v.library.length > 0 && (
            <>
              {/* Lisa 13 Dec 2026: "base line for all library make a different between inside and Mentions?"
                  The Mentions group now has its own heading, in the same style as "<First> inside". */}
              <h3 className="ap2-h3">Mentions · {v.library.length}</h3>
              <LibTiles v={v} tiles={v.library} />
            </>
          )}
          {v.hasLibraryPage && (
            <Link to="/library/$slug" params={{ slug: v.slug }} className="ap2-dark">
              Visit {F}'s Library →
            </Link>
          )}
        </div>
      )}
      <div>
        <H>The AFTERPARTY Jukebox</H>
        <div className="ap2-jb" ref={jbRef}>
          <div className="ap2-sleeve" ref={sleeveRef}>
            <div className="ap2-stop">
              <div className="ap2-big">
                {ws.map((w, i) => (
                  <span key={i}>{w.toUpperCase()}</span>
                ))}
              </div>
              <div className="ap2-sub2">
                {P.their.toUpperCase()} NIGHT FEVER
                <br />+ {v.clips.length} CLIPS
              </div>
            </div>
            {v.cutout && <img className="ap2-xp" src={v.cutout} alt="" />}
            <div className="ap2-jbt">
              <span>
                {v.code.replace(" · ", " ")} · {v.clips.length} clips · 45 rpm
              </span>
              <b>THE AFTERPARTY JUKEBOX</b>
            </div>
            {/* Baseline (Lisa 5 Dec 2026): the whole box opens the guest's own Jukebox page. */}
            <Link
              to="/jukebox"
              search={{ afterparty: v.id } as never}
              className="ap2-jbgo"
              aria-label={`${v.name}'s AFTERPARTY Jukebox`}
            />
          </div>
          <div className="ap2-back">
            <p className="ap2-sm">TRACK 1 · starts here</p>
            <div className="ap2-ep1">
              <T ep={v.id} t="00:00:00" />
              <span>
                <b>
                  Night Fever {v.code.replace(" · ", " ")} · {v.name}
                </b>{" "}
                · the whole WOW episode{v.episodeVideo ? "" : ", as sound"}
                <em>
                  {v.episodeVideo ? (
                    <a
                      href={`https://www.youtube.com/watch?v=${v.episodeVideo}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      ▶ Watch it on YouTube ↗
                    </a>
                  ) : (
                    <>
                      The video is on WOW Presents Plus only ·{" "}
                      <a href={v.watchUrl} target="_blank" rel="noreferrer">
                        Watch on WOW ↗
                      </a>
                    </>
                  )}
                </em>
              </span>
            </div>
            {v.clips.length > 0 && (
              <>
                <p className="ap2-sm">
                  SIDE A · in episode order · {all ? v.clips.length : n} of {v.clips.length}
                </p>
                {v.clips.map((c, i) => (
                  <div key={i} className="ap2-jr" hidden={!all && i >= n}>
                    <T ep={v.id} t={c.time} />
                    <span>
                      <b>{c.name}</b> · {c.title}
                    </span>
                  </div>
                ))}
                <div className="ap2-jbmore">
                  {n < v.clips.length && (
                    <MoreButton all={all} hidden={v.clips.length - n} onClick={() => setAll(!all)} />
                  )}
                  <Link
                    to="/jukebox"
                    search={{ afterparty: v.id } as never}
                    className="ap2-more ap2-link"
                  >
                    Flip it: all {v.clips.length} clips →
                  </Link>
                </div>
              </>
            )}
            <div className="ap2-jbb">
              {v.youtube && (
                <a href={v.youtube.url ?? "#"} target="_blank" rel="noreferrer" className="yt">
                  ▶ YouTube<small>{v.youtube.count} videos</small>
                </a>
              )}
              {v.spotify && (
                <a href={v.spotify.url} target="_blank" rel="noreferrer" className="sp">
                  ♫ Spotify<small>{v.spotify.count} songs</small>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The hosts in the order Lisa wants them (5 Dec 2026): James, Fenton, then the other host, Randy. */
const HOSTS = [
  ["james", "James", /james/i],
  ["fenton", "Fenton", /fenton/i],
  ["randy", "Randy", /randy/i],
] as const;
type Who = "g" | "james" | "fenton" | "randy" | "o" | "d";
/** Who a row is: the guest, one host by name, another guest, or our own data. */
const whoOf = (r: Ap2TimeRow): Who =>
  r.who === "h" ? (HOSTS.find(([, , re]) => re.test(r.speaker ?? ""))?.[0] ?? "james") : r.who;
/** A host's first name(s): "Fenton Bailey or Randy Barbato" -> "Fenton or Randy". */
const hostName = (s?: string) =>
  s
    ? s
        .split(/\s+or\s+/)
        .map((n) => n.split(" ")[0])
        .join(" or ")
    : "James";

function TimelineTab({ v }: { v: Ap2View }) {
  const F = v.first;
  const [f, setF] = useState<"all" | Who>("all");
  const rows = v.timeline.filter((r) => f === "all" || whoOf(r) === f);
  const eras = [...new Set(v.timeline.map((r) => r.era))];
  const count = (k: Who) => v.timeline.filter((r) => whoOf(r) === k).length;
  // Sorted: the guest, James, Fenton, Randy, other guests, our data. Hosts only when they talk on this page.
  const order: Who[] = (["g", "james", "fenton", "randy", "o", "d"] as const).filter(
    (k) => k === "g" || count(k) > 0,
  );
  const label = (k: Who) =>
    k === "g"
      ? F
      : k === "o"
        ? "Other guest"
        : k === "d"
          ? "Our data"
          : (HOSTS.find(([h]) => h === k)?.[1] ?? "");
  return (
    <section className="ap2-sec ap2-tl">
      <div>
        <H>{F.toUpperCase()}'S TIMELINE</H>
        <div className="ap2-filters">
          {(["all", ...order] as const).map((k) => (
            <button key={k} type="button" className={f === k ? "on" : ""} onClick={() => setF(k)}>
              {k === "all"
                ? "Everything"
                : k === "o"
                  ? "Other guests"
                  : k === "d"
                    ? "With a date we know"
                    : label(k)}{" "}
              <small>{k === "all" ? v.timeline.length : count(k)}</small>
            </button>
          ))}
        </div>
        {eras.map((era) => {
          const rs = rows.filter((r) => r.era === era);
          if (!rs.length) return null;
          return (
            <div key={era} id={`era-${era.replace(/\W+/g, "-")}`} className="ap2-era">
              <h3 className="ap2-erah">{era}</h3>
              {rs.map((r, i) => (
                <div key={i} className="ap2-tr">
                  <span className="ap2-trt">
                    {r.time ? (
                      <T ep={r.episode ?? v.id} t={r.time} />
                    ) : (
                      <span className="ap2-small">{r.when}</span>
                    )}
                  </span>
                  <div>
                    <p>
                      <span className={`ap2-chip ${r.who} ${whoOf(r)}`}>
                        {r.who === "o" && r.face && <img src={r.face} alt="" />}
                        {r.who === "g"
                          ? F
                          : r.who === "h"
                            ? hostName(r.speaker)
                            : r.who === "o"
                              ? r.speaker
                              : "Our data"}
                        {r.code && r.who !== "d" && ` · ${r.code}`}
                      </span>{" "}
                      {r.when && <b>{r.when}</b>}
                      {r.when && r.text && " · "}
                      {r.text}
                      {r.source && <span className="ap2-small"> ({r.source})</span>}
                    </p>
                    {r.quote && <p className="ap2-tq">“{r.quote}”</p>}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <aside className="ap2-side">
        <h3 className="ap2-h3">Jump to</h3>
        <ul>
          {eras.map((e) => (
            <li key={e}>
              <a href={`#era-${e.replace(/\W+/g, "-")}`}>{e}</a>
            </li>
          ))}
        </ul>
        <h3 className="ap2-h3">Who is talking</h3>
        <p className="ap2-who">
          {order.map((k) => (
            <span
              key={k}
              className={`ap2-chip ${k === "g" || k === "o" || k === "d" ? k : `h ${k}`}`}
            >
              {label(k)}
            </span>
          ))}
        </p>
        <h3 className="ap2-h3">Sources</h3>
        <p className="ap2-small">
          ▶ rows: the episode transcripts, each played from its moment. "Our data" rows: dates from
          our own pages ({F}'s page and the Timeline), never guessed.
        </p>
      </aside>
    </section>
  );
}

type Sort = "here" | "all" | "time";
const CHIPS = [
  "People",
  "Clubs",
  "Places",
  "Books & magazines",
  "Film & TV",
  "Music",
  "Events",
  "Organisations",
  "Fashion",
  "Night Fever guests",
];

function TimestampTab({
  v,
  club,
  setClub,
}: {
  v: Ap2View;
  club: string | null;
  setClub: (c: string | null) => void;
}) {
  const [sort, setSort] = useState<Sort>("here");
  const [cat, setCat] = useState("Everything");
  const list = useMemo(() => {
    const rs = v.refs.filter((r) =>
      club
        ? r.name === club
        : club === ""
          ? r.chip === "Places"
          : cat === "Everything" || r.chip === cat,
    );
    return [...rs].sort((a, b) =>
      sort === "time"
        ? toSeconds(a.time) - toSeconds(b.time)
        : sort === "all"
          ? b.everywhere - a.everywhere || b.mentions - a.mentions
          : b.mentions - a.mentions || toSeconds(a.time) - toSeconds(b.time),
    );
  }, [v.refs, sort, cat, club]);
  const counts = (c: string) => v.refs.filter((r) => r.chip === c).length;
  return (
    <section className="ap2-sec">
      <div className="ap2-player">
        <button type="button" className="ap2-listen" onClick={() => playEpisodeAt(v.id, 0)}>
          ▶ Listen
        </button>
        <span className="ap2-small">Listen started here · click any time code to jump</span>
      </div>
      <div className="ap2-filters">
        <span className="ap2-small">Sort:</span>
        {(
          [
            ["here", "Most mentioned here"],
            ["all", "Most mentioned across all"],
            ["time", "Timestamp"],
          ] as [Sort, string][]
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            className={sort === k ? "on" : ""}
            onClick={() => setSort(k)}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="ap2-filters">
        {["Everything", ...CHIPS.filter((c) => counts(c) > 0)].map((c) => (
          <button
            key={c}
            type="button"
            className={cat === c && club === null ? "on" : ""}
            onClick={() => {
              setClub(null);
              setCat(c);
            }}
          >
            {c} <small>{c === "Everything" ? v.refs.length : counts(c)}</small>
          </button>
        ))}
        {club !== null && (
          <button type="button" className="on" onClick={() => setClub(null)}>
            {club || "Places"} ✕
          </button>
        )}
      </div>
      <ul className="ap2-ts">
        {list.map((r, i) => (
          <li key={r.name + i}>
            <T ep={v.id} t={r.time} />
            <div>
              <p>
                <span className="ap2-cat">{r.chip}</span> <Nm n={r} className="ap2-tsn" />
              </p>
              <p className="ap2-small">
                <TimeText text={r.context} episodeId={v.id} />
              </p>
              {r.heard && <p className="ap2-small">heard as “{r.heard}”</p>}
            </div>
            <span className="ap2-x2">{r.mentions}× here</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
