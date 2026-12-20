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
  // 20 Dec 2026, thread "Strengthen top Google search pages 20 Dec": designers named in one AFTERPARTY whose pages Google
  // was told to skip as thin (18 Dec follow-up). Only names with a Wikipedia article of their own; BodyMap is left out
  // because its A–Z card is already the indexed page.
  "carolina-herrera": {
    about:
      "Venezuelan-American designer who started her own label in New York in 1980 and showed her first collection at the Metropolitan Club in April 1981. Jacqueline Kennedy Onassis asked her to make the dress for Caroline Kennedy's wedding.",
    where: "Born in Caracas; works in New York",
    when: "Born 1939",
    source: "Wikipedia, Carolina Herrera",
  },
  "maison-margiela": {
    about:
      "The house Martin Margiela and Jenny Meirens founded in Paris in 1988; its first show was for spring 1989. Margiela left in 2009, the name dropped \"Martin\" in 2015, and John Galliano was its creative director from October 2014 to December 2024.",
    where: "Paris",
    when: "From 1988",
    source: "Wikipedia, Maison Margiela",
  },
  "zandra-rhodes": {
    about:
      "English textile and fashion designer known for her prints, her bright pink hair and her 1977 punk-inspired \"Conceptual Chic\" collection of safety pins, holes and tears. She set up her own studio in London in 1969 and founded the Fashion and Textile Museum, which opened in 2003.",
    where: "Born in Chatham, Kent; works in London",
    when: "Born 1940",
    source: "Wikipedia, Zandra Rhodes",
  },
  "stephen-jones": {
    about:
      "English milliner who came out of the Blitz Club crowd: he opened his first salon on 1 October 1980 in the basement of PX in Covent Garden, with Steve Strange's backing, made hats for Jean Paul Gaultier's 1984 Paris show and has worked with John Galliano since 1993.",
    where: "London",
    when: "Born 1957",
    source: "Wikipedia, Stephen Jones (milliner)",
  },
  "jasper-conran": {
    about:
      "English designer, son of Sir Terence Conran, who studied at Parsons in New York and showed his first womenswear collection under his own name in 1978, aged 19. The British Fashion Council named him Designer of the Year in 1986.",
    where: "Born in London",
    when: "Born 1959",
    source: "Wikipedia, Jasper Conran",
  },
  "sue-clowes": {
    about:
      "English textile and fashion designer who made a collection for Culture Club to sell at The Foundry on Ganton Street, where Boy George dressed the windows - offbeat prints with religious touches, like the printed silver crosses of her Flesh and Steel collection (winter 1983).",
    where: "England, later Italy",
    when: "Born 1957",
    source: "Wikipedia, Sue Clowes",
  },
  "andrew-logan": {
    about:
      "English sculptor, jewellery maker and performance artist, the founder of the Alternative Miss World. His Andrew Logan Museum of Sculpture opened in Berriew, Wales, in 1991.",
    where: "Born in Witney, Oxfordshire",
    when: "Born 1945",
    source: "Wikipedia, Andrew Logan (sculptor)",
  },
  "milena-canonero": {
    about:
      "Italian costume designer with four Academy Awards: Barry Lyndon, Chariots of Fire, Marie Antoinette and The Grand Budapest Hotel. She dressed Stanley Kubrick's A Clockwork Orange and The Shining and Francis Ford Coppola's The Cotton Club.",
    where: "Born in Turin",
    when: "Born 1946",
    source: "Wikipedia, Milena Canonero",
  },
  "adelle-lutz": {
    about:
      "American artist, designer and actress, best known for the \"Urban Camouflage\" clothes in David Byrne's True Stories (1986). She designed the wedding costumes for Susan Seidelman's Making Mr. Right (1987).",
    where: "Born in Lakewood, Ohio",
    when: "Born 1948",
    source: "Wikipedia, Adelle Lutz",
  },
  "bernadette-corporation": {
    about:
      "New York and Paris art and fashion collective founded in 1994 by Bernadette Van-Huy, Sonny Pak and Thuy Pham. It began by throwing parties in downtown clubs, made clothes for the 90s underground and later turned to publishing, film and art.",
    where: "New York and Paris",
    when: "From 1994",
    source: "Wikipedia, Bernadette Corporation",
  },
  "abercrombie-and-fitch": {
    about:
      "Founded in Manhattan in 1892 by David T. Abercrombie as an outfitter for hunters and campers. The Limited bought it in 1988 and turned it towards clothes for young adults.",
    where: "Founded in New York; now New Albany, Ohio",
    when: "From 1892",
    source: "Wikipedia, Abercrombie & Fitch",
  },
};
