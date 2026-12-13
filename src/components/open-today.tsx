import type { ClubProfile } from "@/data/club-profiles";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/**
 * "<Club> today" (Lisa, 13 Dec 2026, picked on a card: an "Open today" box for the clubs on the site that are still open,
 * Jimmy'z and Les Bains Douches): what runs there now, the address and a button to its own website. Same black box as
 * "<first> on tour"; kept up to date by the weekly tour check.
 */
export function OpenToday({ o, name }: { o: NonNullable<ClubProfile["openNow"]>; name: string }) {
  return (
    <section aria-labelledby="open-today-h" className="on-tour">
      <h2 id="open-today-h" className={`${h} text-center`}>{name} today</h2>
      <div className="on-tour-box">
        <div className="on-tour-head">
          <p className="on-tour-kicker">{o.kicker}</p>
          <p className="on-tour-name">{o.name}</p>
          <p className="on-tour-note">{o.note}</p>
        </div>
        <ol className="on-tour-dates">
          <li className="on-tour-tix open-today-tix">
            <span className="on-tour-day"><b>{o.stub[0]}</b> {o.stub[1]}</span>
            <span className="on-tour-where"><b>{o.address}</b></span>
          </li>
        </ol>
        <p className="on-tour-btns">
          <a href={o.site} target="_blank" rel="noopener noreferrer" className="on-tour-btn on-tour-btn-pink">
            What's on &amp; opening times &#8599;
          </a>
        </p>
        <p className="on-tour-small">Source: {o.source}. The AFTERPARTY is not part of {o.name}.</p>
      </div>
    </section>
  );
}
