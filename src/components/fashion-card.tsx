import { Link } from "@tanstack/react-router";
import type { FashionCardView } from "@/lib/card-view";

// A designer's, label's or shop's Library page joined its A–Z card (Lisa, 20 Dec 2026: "/library/designer/zandra-rhodes
// and /explore/zandra-rhodes should be the same page"). These are the boxes only the Library page had: what it is, where
// and when (src/data/designer-facts.ts, shop-facts.ts), whose label it is, and the rest of the shelf. The moments are the
// card's "In the episodes", the names its Connections, the shop's photo goes in the card's header and the map at the bottom.
// Data: fashionCardOf in src/lib/fashion-page.server.ts.

const h = "text-xs font-semibold uppercase tracking-[0.2em] text-pink";

/** "The designer" / "The label" / "The shop": the facts, under the header. `pic`: the shop's photo, when the header is
 *  taken by something else (a place's drawn map). */
export function FashionFacts({ f, pic }: { f: FashionCardView; pic?: boolean }) {
  if (!f.about && !f.where && !f.when && !f.maker) return null;
  return (
    <section className="art-box" aria-labelledby="fsh-what">
      {pic && f.picture && (
        <div className="float-right ml-5 mb-3 w-40 sm:w-52">
          <FashionPicture p={f.picture} />
        </div>
      )}
      <h2 id="fsh-what" className={h}>
        {f.heading}
      </h2>
      {f.about && <p className="mt-3 text-[15px] leading-relaxed">{f.about}</p>}
      {f.source && <p className="mt-1 text-xs text-muted-foreground">Source: {f.source}</p>}
      {(f.where || f.when || f.maker) && (
        <dl className="art-credits mt-4">
          {f.where && (
            <div>
              <dt>Where</dt>
              <dd>{f.where}</dd>
            </div>
          )}
          {f.when && (
            <div>
              <dt>When</dt>
              <dd>{f.when}</dd>
            </div>
          )}
          {f.maker && (
            <div>
              <dt>Whose label</dt>
              <dd>
                {f.maker.polaroid && <img src={f.maker.polaroid} alt="" className="art-face" width={240} height={240} loading="lazy" />}
                {f.maker.href ? (
                  <Link to={f.maker.href as never} className="art-name">
                    {f.maker.name}
                  </Link>
                ) : (
                  <span className="art-name-plain">{f.maker.name}</span>
                )}
              </dd>
            </div>
          )}
        </dl>
      )}
    </section>
  );
}

/** The shop's photo or the label's own picture in the card header, when the card has no picture of its own. */
export function FashionPicture({ p }: { p: NonNullable<FashionCardView["picture"]> }) {
  return (
    <figure className="card-cover">
      <img src={p.src} alt={p.alt} decoding="async" />
      <figcaption>
        {p.source ? (
          <a href={p.source} rel="noreferrer" className="hover:text-pink">
            {p.credit}
          </a>
        ) : (
          p.credit
        )}
      </figcaption>
    </figure>
  );
}

/** "More designers & labels" / "More shops & boutiques": the rest of the shelf, each to its one page. */
export function FashionMore({ f }: { f: FashionCardView }) {
  if (!f.more.length) return null;
  return (
    <section aria-labelledby="fsh-more">
      <h2 id="fsh-more" className={h}>
        {f.moreHeading}
      </h2>
      <ul className="art-more mt-5">
        {f.more.map((m) => (
          <li key={m.href}>
            <Link to={m.href as never} className="art-more-hit">
              <span className={`art-more-pic${m.img ? "" : m.bag ? " fsh-more-bag" : " fsh-more-type"}`}>
                {m.img ? <img src={m.img} alt="" loading="lazy" decoding="async" /> : <span>{m.name}</span>}
              </span>
              <span className="art-name">{m.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
