import type { OfficialSite } from "@/data/memoriam-official";
import { TellMe } from "@/components/tell-me";

export const hostOf = (href: string) => new URL(href).host.replace(/^www\./, "");

const kicker = "font-[family-name:var(--font-flyer)] text-xs uppercase tracking-[0.2em] text-pink";
const pill =
  "inline-block rounded-full border-2 border-pink bg-pink px-5 py-2.5 font-type text-[15px] text-white no-underline shadow-[3px_3px_0_#fff] hover:bg-white hover:text-[#111]";

/** The official site box: black, pink shadow, a white card with the site and a pink "Visit" button; without a site it asks
 *  visitors to tell us about one. First made for In memoriam pages beside "Leave a note" (Lisa, 13 Dec 2026, version A), then
 *  for every living person (Lisa, 13 Dec 2026: "for all living people - check if they have an official website and create a
 *  box/place where to fit it in. so we can reach out to them and ask them for a backlink"; she picked option B, the box at the
 *  top of the story box's right column). The site is an outside link on purpose, an exception to the no-outside-links rule.
 *  SEO fix 4 (Lisa, 21 Dec 2026, "All five top fixes" from the SEO assessment): a page with no known site shows NO box. The same
 *  "Know a site for X? Tell us" text on hundreds of pages read as template noise to Google; the suggestion box at the foot of
 *  every page still takes tips. Set SHOW_EMPTY_ASK true to bring the empty box back. */
const SHOW_EMPTY_ASK = false;
export function OfficialSiteBox({
  site,
  first,
  ask,
  className = "",
}: {
  site?: OfficialSite | undefined;
  first: string;
  ask: string;
  className?: string;
}) {
  if (!site && !SHOW_EMPTY_ASK) return null;
  return (
    <aside
      aria-label={`${first}'s official site`}
      className={`flex flex-col gap-3 bg-[#111] p-6 text-white shadow-[6px_7px_0_#e6007e] ${className}`}
    >
      {site ? (
        <>
          <p className={kicker}>
            {site.heading ??
              `${first}'s ${site.kind === "memorial" ? "memorial" : "official"} site`}
          </p>
          <div className="relative border border-[#111] bg-white px-4 pb-3.5 pt-5 text-[#111]">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-pink" />
            <p className="font-[family-name:var(--font-flyer)] text-[19px] uppercase leading-[1.05]">
              {site.name}
            </p>
            <p className="mt-2 font-type text-[15px]">{hostOf(site.href)}</p>
            <p className="mt-2.5 font-type text-[13px] text-[#555]">{site.about}</p>
          </div>
          <p className="mt-1">
            <a href={site.href} target="_blank" rel="noopener" className={pill}>
              Visit {hostOf(site.href)} ↗
            </a>
          </p>
          <p className="mt-1.5 font-type text-xs text-[#bbb]">
            Run another site for {first}?{" "}
            <TellMe about={`Another site for ${first}`} className="!text-pink underline">
              Tell us
            </TellMe>
          </p>
        </>
      ) : (
        <>
          <p className={kicker}>{first}'s official site</p>
          <p className="font-[family-name:var(--font-flyer)] text-[19px] uppercase leading-[1.05]">
            Know a site for {first}?
          </p>
          <p className="font-type text-[14px] text-[#ddd]">{ask}</p>
          <p className="mt-1">
            <TellMe about={`A site for ${first}`} className={pill}>
              Tell us →
            </TellMe>
          </p>
        </>
      )}
    </aside>
  );
}

/** The ask in the empty box on a living person's page. */
export const LIVING_ASK =
  "Does {first} have a website of their own? Tell us and we'll put it here.";
export const livingAsk = (first: string) => LIVING_ASK.replace("{first}", first);
