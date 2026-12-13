/** The official site beside "Leave a note" on In memoriam pages (Lisa, 13 Dec 2026: "can we combine the leave a note with a
 *  box next to it to check for an official website dedicated to the person passed? it would give us an opportunity to reach
 *  out and ask for a backlink in return"; version A, "apply to all in memorian and thereafter").
 *  Only sites dedicated to the person: their foundation, estate, official site, archive or museum. Fashion houses and brands
 *  that only carry the name (Halston, Mugler, CBGB...) are left out. A person without one gets the "Know a site?" line.
 *  Sources and contact pages: project files Redesign/Leave a note (13 Dec 2026)/In memoriam official sites (13 Dec 2026).xlsx.
 *  These are links to other sites on purpose - an exception to the no-outside-links rule, like Brian Butterick's memorial. */
export type OfficialSite = {
  /** Who runs it, as the box's headline: "The Keith Haring Foundation". */
  name: string;
  href: string;
  /** One short line about it. */
  about: string;
  /** "memorial" for a memorial site (heading "<first>'s memorial site"), else "<first>'s official site". */
  kind?: "memorial";
  /** The box's small heading when "<first>'s official site" doesn't fit (a duo's site run by one of them). */
  heading?: string;
};

export const MEMORIAM_OFFICIAL: Record<string, OfficialSite> = {
  "keith-haring": { name: "The Keith Haring Foundation", href: "https://www.haring.com/", about: "Set up by Keith in 1989 to keep his work and his causes going." },
  "andy-warhol": { name: "The Andy Warhol Foundation for the Visual Arts", href: "https://warholfoundation.org/", about: "Set up under Andy's will, it looks after his legacy and funds artists." },
  "jean-michel-basquiat": { name: "The Estate of Jean-Michel Basquiat", href: "https://www.basquiat.com/", about: "His official site, run by his family." },
  "david-bowie": { name: "davidbowie.com", href: "https://www.davidbowie.com/", about: "David's official site." },
  "robert-mapplethorpe": { name: "The Robert Mapplethorpe Foundation", href: "https://www.mapplethorpe.org/", about: "Set up by Robert to look after his photographs and fund photography and HIV/AIDS research." },
  "salvador-dali": { name: "Fundació Gala-Salvador Dalí", href: "https://www.salvador-dali.org/en/", about: "The foundation Dalí set up, with his museums in Figueres, Portlligat and Púbol." },
  "man-ray": { name: "Man Ray Trust", href: "https://manray-photo.com/en/", about: "The Man Ray Trust's archive of his photographs." },
  "david-wojnarowicz": { name: "The David Wojnarowicz Foundation", href: "https://wojfound.org/", about: "Keeps David's work, words and causes going." },
  "alexander-mcqueen": { name: "Sarabande: The Lee Alexander McQueen Foundation", href: "https://sarabandefoundation.org/", about: "The charity Lee set up to give young artists and designers a start." },
  "azzedine-alai-a": { name: "Fondation Azzedine Alaïa", href: "https://fondationazzedinealaia.org/en/", about: "His foundation in Paris, with his collection and exhibitions." },
  "antonio-lopez": { name: "The Antonio Archives", href: "https://theantonioarchives.com/", about: "The archive of Antonio's drawings and photographs." },
  "greer-lankton": { name: "Greer Lankton Archives", href: "https://lankton.mattress.org/", about: "Her archive at the Mattress Factory in Pittsburgh." },
  "federico-fellini": { name: "Fellini Museum", href: "https://fellinimuseum.it/en/", about: "The museum in his home town, Rimini." },
  "michael-jackson": { name: "michaeljackson.com", href: "https://www.michaeljackson.com/", about: "Michael's official site, run by his estate." },
  "john-lennon": { name: "johnlennon.com", href: "https://www.johnlennon.com/", about: "John's official site." },
  "whitney-houston": { name: "whitneyhouston.com", href: "https://www.whitneyhouston.com/", about: "Whitney's official site." },
  "lance-loud": { name: "Lance Loud! A Death in an American Family", href: "https://www.pbs.org/lanceloud/", about: "PBS's memorial site, with memories from his family and friends.", kind: "memorial" },
  "brian-butterick": { name: "brianbutterick.org", href: "https://brianbutterick.org/", about: "His memorial site, with a guestbook of its own.", kind: "memorial" },
};
