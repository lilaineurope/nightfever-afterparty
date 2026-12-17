// What each designer or label on the Library's "Designers & labels" shelf is, where and when - the designer pages' version
// of src/data/shop-facts.ts (17 Dec 2026, thread "Fix thin and doubled pages Google skips": Google left thin designer pages
// such as Norma Kamali's out of its index). Keyed by the designer's card slug. Only plain, checkable facts from the named
// source (checked 17 Dec 2026) - what isn't sure is left out. The guests' own words stay in the episode lines.
// Designers with a person page of their own (profile, In memoriam or AFTERPARTY) don't need one: their page points
// search engines at that page (see indexingOf in src/lib/fashion-page.server.ts).

export type DesignerFacts = {
  /** One or two sentences on who or what it is. */
  about: string;
  /** Where it was founded or is based. */
  where?: string;
  /** Founded, or born and died. */
  when?: string;
  /** Where the facts come from. */
  source: string;
};

export const DESIGNER_FACTS: Record<string, DesignerFacts> = {
  heatherette: {
    about:
      "The New York label the former club kid Richie Rich started with Traver Rains, first making leather goods and T-shirts. Its first New York Fashion Week show, Look at Me, came in September 2001; it worked with MAC Cosmetics in 2008, the year it closed.",
    where: "New York",
    when: "1999–2008",
    source: "Wikipedia, Heatherette",
  },
  "manic-panic": {
    about:
      "Tish and Snooky Bellomo opened Manic Panic as a boutique at 33 St. Marks Place in the East Village on 7 July 1977. They soon sold their own hair dyes and make-up there, and the hair colour grew into the business the name stands for today.",
    where: "33 St. Marks Place, New York",
    when: "From 1977",
    source: "Wikipedia, Manic Panic (brand)",
  },
  "karl-lagerfeld": {
    about:
      "German designer, photographer and creative director. He designed for Fendi from 1965 and for Chanel from 1983, both until his death, had long spells at Chloé and started his own label in 1984.",
    where: "Born in Hamburg; worked in Paris",
    when: "1933–2019",
    source: "Wikipedia, Karl Lagerfeld",
  },
  chanel: {
    about:
      "The house Coco Chanel founded in Paris. Karl Lagerfeld took over as its designer in 1983 and stayed until his death in 2019.",
    where: "Founded in Paris",
    when: "From 1910",
    source: "Wikipedia, Chanel",
  },
  "comme-des-garc-ons": {
    about:
      "Rei Kawakubo's label, started in Tokyo in 1969. Its first Paris show, in 1981 - black, distressed fabric and unfinished seams - put the French critics off at first.",
    where: "Tokyo",
    when: "From 1969",
    source: "Wikipedia, Comme des Garçons",
  },
  "armen-ra": {
    about:
      "Born Armen Hovanesian in Tehran, a self-taught thereminist, production designer, director and performer, who took up the theremin in 2001.",
    when: "Born 1969",
    source: "Wikipedia, Armen Ra",
  },
  "charles-james": {
    about:
      "English-American couturier known for his sculpted, highly structured ball gowns, made in New York. The Metropolitan Museum of Art opened its renovated Anna Wintour Costume Center with Charles James: Beyond Fashion in 2014.",
    where: "Born in Camberley, England; died in New York",
    when: "1906–1978",
    source: "Wikipedia, Charles James (designer)",
  },
  "mary-mcfadden": {
    about:
      "New York designer of pleated dresses in Marii, a synthetic charmeuse she patented in 1975. She founded Mary McFadden Inc. in 1976 and was the first woman to lead the Council of Fashion Designers of America (1982-83).",
    where: "Born in Manhattan",
    when: "1938–2024",
    source: "Wikipedia, Mary McFadden",
  },
  balenciaga: {
    about:
      "Cristóbal Balenciaga's house, founded in San Sebastián, Spain, and moved to Paris in 1937. He closed it in 1968; it came back after the perfume group Jacques Bogart bought it in 1986.",
    where: "San Sebastián, then Paris",
    when: "From 1919",
    source: "Wikipedia, Balenciaga",
  },
  gucci: {
    about:
      "Guccio Gucci's house in Florence, known for its leather luggage and handbags, the double-G logo, the Bamboo bag and the Gucci loafer.",
    where: "Florence, Italy",
    when: "From 1921",
    source: "Wikipedia, Gucci",
  },
  "house-of-mugler": {
    about:
      "Thierry Mugler's house, which opened its first Paris boutique on the Place des Victoires in 1978. In the 80s it meant sculpted suits, the broadest of shoulders and shows the size of arenas; its perfume Angel came in 1992.",
    where: "Paris",
    when: "From the 1970s",
    source: "Wikipedia, Thierry Mugler",
  },
  swatch: {
    about:
      "The Swiss watch company whose first twelve plastic watches went on sale in Zürich on 1 March 1983 - cheap, bright and meant to be swapped like any other accessory.",
    where: "Biel/Bienne, Switzerland",
    when: "From 1983",
    source: "Wikipedia, Swatch",
  },
};
