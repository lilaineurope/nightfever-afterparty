import { useState } from "react";
import type { PersonTour } from "@/data/person-profiles";

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";
const SHOWN = 8;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "5 Jan 2027" from "2027-01-05" (no time zone maths: the date is the venue's own). */
function day(iso: string): { d: string; m: string; y: string } {
  const [y, m, d] = iso.split("-");
  return { d: String(Number(d)), m: MONTHS[Number(m) - 1] ?? "", y: y ?? "" };
}

/**
 * "<first> on tour" (Lisa, 13 Dec 2026, Bianca Del Rio: "can we add a tour and ticket sales an link to bianca's website
 * box"): a living performer's coming shows as door tickets, with a button to the tickets on their own site and one to
 * the site itself. Shows that have passed drop off by themselves; when none are left the box says where to look.
 */
export function OnTour({ t, first: pageFirst }: { t: PersonTour; first: string }) {
  const first = t.who ?? pageFirst;
  const [open, setOpen] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const coming = t.dates.filter(([date]) => date >= today);
  const shown = open ? coming : coming.slice(0, SHOWN);
  return (
    <section aria-labelledby="on-tour-h" className="on-tour">
      <h2 id="on-tour-h" className={`${h} text-center`}>{t.heading ?? `${first} on tour`}</h2>
      <div className="on-tour-box">
        <div className="on-tour-head">
          <p className="on-tour-kicker">Live on stage</p>
          <p className="on-tour-name">{t.name}</p>
          {t.note && <p className="on-tour-note">{t.note}</p>}
        </div>
        {coming.length > 0 ? (
          <ol className="on-tour-dates">
            {shown.map(([date, city, venue]) => {
              const x = day(date);
              return (
                <li key={date + city} className="on-tour-tix">
                  <span className="on-tour-day"><b>{x.d}</b> {x.m} {x.y}</span>
                  <span className="on-tour-where"><b>{city}</b> {venue}</span>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="on-tour-note">No dates announced right now - {t.site ? `${first}'s own site` : "the ticket link"} has the latest.</p>
        )}
        {coming.length > SHOWN && (
          <p className="wf-more">
            <button type="button" className="map-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? "less ↑" : `+ ${coming.length - SHOWN} more ↓`}
            </button>
          </p>
        )}
        <p className="on-tour-btns">
          <a href={t.tickets} target="_blank" rel="noopener noreferrer" className="on-tour-btn on-tour-btn-pink">
            Tickets &amp; all dates &#8599;
          </a>
          {t.site && (
            <a href={t.site} target="_blank" rel="noopener noreferrer" className="on-tour-btn">
              {first}'s website &#8599;
            </a>
          )}
        </p>
        <p className="on-tour-small">Tickets are sold by {t.seller ?? (t.site ? `${first}'s own site` : "the venues")} and their ticket partners, not by the AFTERPARTY.</p>
      </div>
    </section>
  );
}
