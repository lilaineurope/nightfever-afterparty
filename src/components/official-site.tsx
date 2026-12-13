import type { PersonSite } from "@/data/person-profiles";

/** "kennyscharf.com" from "https://www.kennyscharf.com/" - what the link shows. */
export function siteHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
}

const kicker = "font-[family-name:var(--font-flyer)] text-xs uppercase tracking-[0.2em] text-pink";
const pill =
  "inline-block rounded-full border-2 border-pink bg-pink px-5 py-2.5 font-type text-[15px] text-white no-underline shadow-[3px_3px_0_#fff] hover:bg-white hover:text-[#111]";

/**
 * Official website (Lisa, 13 Dec 2026: "for all living people - check if they have an official website and create a
 * box/place where to fit it in"): the person's OWN site - never a fan site, Wikipedia or an agency page - checked by hand
 * and listed in project files Redesign/Official websites (13 Dec 2026)/. It wears the same black box as the In memoriam
 * pages' official site next to Leave a note (Lisa picked that "version A" the same day), so both read as one thing.
 * An outside link on purpose (Lisa asked), opens in a new tab. Without a site the box asks visitors to tell us one.
 *  - "line": a black stamp line on the header's name card, under the story.
 *  - "card": the black box at the top of the story box's right-hand column.
 *  - "row": the black box as a row of its own under the story box (card left, button right).
 */
export function OfficialSite({ site, name, first, variant }: { site?: PersonSite | undefined; name: string; first: string; variant: "line" | "card" | "row" }) {
  if (variant === "line") {
    if (!site) return null;
    return (
      <p className="site-line">
        <span className="site-line-tag">Official site</span>
        <a href={site.url} target="_blank" rel="noopener" className="site-line-link">{siteHost(site.url)} <span aria-hidden="true">&#8599;</span></a>
      </p>
    );
  }
  const row = variant === "row";
  return (
    <aside aria-label={`${first}'s official site`} className={`bg-[#111] p-6 text-white shadow-[6px_7px_0_#e6007e] ${row ? "site-row" : "site-card mb-2"}`}>
      {site ? (
        <>
          <p className={kicker}>{first}'s official site</p>
          <div className="relative mt-3 border border-[#111] bg-white px-4 pb-3.5 pt-5 text-[#111]">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-pink" />
            <p className="font-[family-name:var(--font-flyer)] text-[19px] uppercase leading-[1.05]">{name}</p>
            <p className="mt-2 font-type text-[15px]">{siteHost(site.url)}</p>
            <p className="mt-2.5 font-type text-[13px] text-[#555]">{site.about ?? `${first}'s own website.`}</p>
          </div>
          <div className={row ? "site-row-go" : ""}>
            <p className="mt-4">
              <a href={site.url} target="_blank" rel="noopener" className={pill}>Visit {siteHost(site.url)} &#8599;</a>
            </p>
            <p className="mt-2.5 font-type text-xs text-[#bbb]">
              Run another site for {first}? <a href="#suggest" className="text-pink underline">Tell us</a>
            </p>
          </div>
        </>
      ) : (
        <>
          <p className={kicker}>{first}'s official site</p>
          <p className="mt-3 font-[family-name:var(--font-flyer)] text-[19px] uppercase leading-[1.05]">Know a site for {first}?</p>
          <p className="mt-2 font-type text-[14px] text-[#ddd]">If {first} has a website of their own, tell us and we'll put it here.</p>
          <p className="mt-4"><a href="#suggest" className={pill}>Tell us &rarr;</a></p>
        </>
      )}
    </aside>
  );
}

/** Where the official website shows on a living person's page - preview options for Lisa (13 Dec 2026). */
export const SITE_PLACE: "line" | "card" | "row" = "card";
