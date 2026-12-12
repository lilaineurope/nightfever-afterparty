import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { NIGHT_FEVER_URL, WOW_URL } from "../data/guests";
import { ShowText } from "@/components/show-text";
import { SiteFooter } from "@/components/site-footer";

import { CONTACT_EMAIL, CONTACT_MAILTO, INSTAGRAM_URL } from "@/lib/contact";
import { TEXT_LINK } from "@/lib/styles";


export const Route = createFileRoute("/terms")({
  staticData: { sitemap: true },
  component: TermsPage,
  head: () => pageHead({ path: "/terms", title: "Terms & Conditions | Night Fever AFTERPARTY", description: "The rules of this fan-made Night Fever index: what it is and isn't, who owns what, how to ask for a correction and how the data may be reused.", image: "/og/home.jpg" }),
});

const quickFacts = [
  "Unofficial fan page. Not run by, endorsed by or connected to World of Wonder.",
  "Non-commercial. Nothing is sold here and there are no ads. Tips on Tipeee are voluntary, buy nothing and help cover the running costs.",
  "No audio is hosted — the player streams the show's own feed and every listen button goes to the official release.",
  "Guestbook notes are read before they go up and come down whenever their writer asks.",
  "Anyone named on the site can ask for a correction or a removal.",
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="text-xl font-bold tracking-tight text-cream">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="disco-grid px-6 pb-14 pt-24">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="text-xs font-medium uppercase tracking-[0.2em] text-gold transition hover:text-pink"
          >
            &larr; Night Fever Afterparty
          </Link>
          <h1 className="mt-6 text-4xl font-bold leading-[1] tracking-tight text-cream text-glow sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: 12 December 2026. The house rules for my site - written
            for people, not for lawyers!
          </p>
        </div>
      </section>

      <section className="px-6 pb-12">
        <div className="mx-auto max-w-3xl rounded-3xl border border-gold/25 bg-card p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink">
            The short version
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-card-foreground/85">
            {quickFacts.map((line) => (
              <li key={line} className="flex gap-3">
                <span aria-hidden className="text-gold">
                  &middot;
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card/40 p-6 sm:p-10">
          <Section title="1. What this site is">
            <p>
              This is a fan-made index of the{" "}
              <a
                href={NIGHT_FEVER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={TEXT_LINK}
              >
                <em>Night Fever</em>
              </a>{" "}
              podcast: timelines, a connection map, and a timestamped list of the
              names, places, songs and things that come up in conversation. It is
              written and maintained by one listener, Lisa Lang, as a personal,
              non-commercial project.
            </p>
            <p>
              It is not affiliated with, endorsed by or operated by{" "}
              <a
                href={WOW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={TEXT_LINK}
              >
                World of Wonder
              </a>
              , the podcast&rsquo;s producers, its hosts, or any of the people
              listed. Nothing here should be read as an official statement from
              any of them.
            </p>
          </Section>

          <Section title="2. Using the site">
            <p>
              You are free to read, link to and discuss everything here. By
              using the site you agree to these terms. If you do not agree,
              please don&rsquo;t use it &mdash; no hard feelings.
            </p>
            <p>
              Please don&rsquo;t scrape or bulk-download the pages, the
              timestamps or the underlying data, and don&rsquo;t republish the
              compiled index elsewhere without asking first. Browsing, quoting a
              short passage with credit, and pointing a link at a page are all
              welcome.
            </p>
          </Section>

          <Section title="3. Guestbook notes">
            <p>
              Anyone can leave a note in the{" "}
              <Link to="/guestbook" className={TEXT_LINK}>guestbook</Link>.
              Every note is read before it appears, and I decide which notes go
              up; I may also hide or remove a note later. Notes are shown
              exactly as written (I don&rsquo;t edit them), sometimes with a
              short reply from me underneath.
            </p>
            <p>
              Please keep it kind and about the show and the nightlife it
              covers: no links or advertising, no private details or allegations
              about real people, nothing hateful, and nothing you don&rsquo;t
              have the right to share. Your note stays yours; by sending it you
              allow it to be shown on this site together with the name and place
              you gave. You can ask for your note to be taken down at any time
              via the contact page. Notes are the opinions of the people who
              wrote them, not of this site.
            </p>
          </Section>

          <Section title="4. Accuracy and no guarantees">
            <p>
              Entries start from what was actually said in an episode and are
              then checked against public interviews, obituaries and press
              coverage. Where something could not be confirmed, the site says so
              rather than tidying it up.
            </p>
            <p>
              Even so, the site is provided &ldquo;as is&rdquo;, with no warranty
              of accuracy, completeness or fitness for a purpose. People, dates
              and stories from decades of nightlife history are genuinely hard to
              pin down. If you rely on something here for research, journalism or
              anything consequential, check it against a primary source.
            </p>
          </Section>

          <Section title="5. Who owns what">
            <p>
              The <em>Night Fever</em> name, artwork, audio, and everything
              belonging to{" "}
              <ShowText text="World of Wonder" /> and the show&rsquo;s
              contributors remain the property of their respective owners and are
              referenced here for identification and commentary only.
            </p>
            <p>
              The editorial text, timelines, categorisation and the compiled
              reference index on this site are the original work of Lisa Lang and
              may not be republished wholesale without permission. Short quotes
              with a link back are fine.
            </p>
            <p>
              The book, magazine and newspaper covers and article pages in the Library belong to their publishers and
              artists; they are shown small, only so you can recognise each
              title, and come from the Open Library catalogue, from public archives, the magazines' own archives, galleries and booksellers that show them, or from photos in dealers' listings and collectors' posts (each source named on its card). On a title's own page the cover is shown a little bigger in the header and in the page's share picture, again with its source, to identify the title. The magazine and
              newspaper mastheads are logos from Wikimedia Commons (World of Wonder's from its own site)
              and remain the trademarks of their titles. Owners who would rather
              not see their cover here can ask for it to come down (section 6). The same goes for the photos of original club tickets on Inside the Clubs and the Jukebox club nights: they belong to the clubs' designers and the collections that show them, are shown small for identification, name their source, and come down on request. The same again for the record sleeves, sleeve backs, labels and press sheets on the music pages, and the video stills in their YouTube boxes: they belong to the bands, labels, artists and filmmakers, are shown for identification, name their source, and come down on request.
            </p>
            <p>
              The &ldquo;Find me, borrow me&rdquo; and &ldquo;Find me, buy me&rdquo; buttons on a Library item&rsquo;s page, and &ldquo;Find this issue&rdquo;
              under a magazine&rsquo;s issues, are plain links to library catalogues, bookshops and secondhand marketplaces. The site sells nothing through them and earns nothing from them; what
              those sites show, and anything you buy there, is between you and them.
            </p>
            <p>
              The Wardrobe&rsquo;s &ldquo;Clueless Style&rdquo; is an
              affectionate homage to the wardrobe computer in the 1995 film{" "}
              <em>Clueless</em>. It uses no images, sound or text from the film,
              which belongs to its owners, and is not connected to them.
            </p>
            <p>
              No episode audio is hosted or stored here. The site&rsquo;s
              episode player streams each episode straight from the show&rsquo;s
              own public podcast feed, and every listen button takes you to the
              official release on Spotify, Apple Podcasts or WOW Presents Plus.
            </p>
          </Section>

          <Section title="6. Corrections, personality rights and removals">
            <p>
              If you are named on this site &mdash; or you are a representative
              of someone who is &mdash; you can ask for a factual correction, for
              a private person to be unlinked, or for an entry to be removed
              altogether. Email{" "}
              <a href={CONTACT_MAILTO} className={TEXT_LINK}>
                {CONTACT_EMAIL}
              </a>{" "}
              or send a message{" "}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={TEXT_LINK}
              >
                on Instagram
              </a>{" "}
              and say which page you mean. Requests are handled as a priority,
              and the site would rather fix or withdraw an entry than argue about
              it.
            </p>
            <p>
              The same route works for &ldquo;I was actually there, and it
              happened differently&rdquo; &mdash; that is the most useful message
              this site can receive.
            </p>
          </Section>

          <Section title="7. Links out">
            <p>
              Links to Spotify, Apple Podcasts, YouTube, WOW Presents Plus,
              Instagram and the sources named in picture credits leave this
              site. This page is not
              responsible for their content, their availability, or how they
              handle your data.
            </p>
          </Section>

          <Section title="8. Changes and availability">
            <p>
              The site can be edited, moved or taken down at any time, with or
              without notice. Nothing here creates an obligation to keep it
              running, and no account or service is promised to you.
            </p>
          </Section>

          <Section title="9. Liability">
            <p>
              To the extent the law allows, the person behind this site is not
              liable for losses arising from reading or relying on it. Nothing in
              these terms limits rights you cannot contractually give up &mdash;
              including your statutory consumer rights in your own country.
            </p>
          </Section>

          <Section title="10. Governing law">
            <p>
              These terms are written under Swedish and European Union law,
              where the site is run from. That does not remove any mandatory
              protection you have where you live.
            </p>
          </Section>

          <Section title="11. Contact">
            <p>
              Corrections, permissions, removals and general questions:{" "}
              <a href={CONTACT_MAILTO} className={TEXT_LINK}>
                {CONTACT_EMAIL}
              </a>{" "}
              or{" "}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={TEXT_LINK}
              >
                @lilaineurope on Instagram
              </a>
              . Please say which page you are writing about.
            </p>
          </Section>

          <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
            How your data is handled is covered separately in the{" "}
            <Link to="/privacy" className={TEXT_LINK}>
              Privacy Policy
            </Link>
            . The story behind the project is on the{" "}
            <Link to="/about" className={TEXT_LINK}>
              About page
            </Link>
            .{" "}
            <ShowText text="This is a fan page for the Night Fever podcast by World of Wonder." />
          </p>
        </div>
      </section>

      <SiteFooter />    </main>
  );
}
