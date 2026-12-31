// Footer links to the buying guides: per language, the guides of the countries
// that language serves. Kept apart from the guide content so the footer, which
// loads on every page, does not carry the guides themselves. index.ts checks
// at build time that every href here is the slug of a real guide. Labels name
// the subject and the country, with no "buy" verb and never "Koopgids".
export const GUIDE_FOOTER_LINKS: Record<string, { label: string; href: string }[]> = {
  en: [{ label: "High-polyphenol olive oil in Europe", href: "/buy-high-polyphenol-olive-oil-europe" }],
  nl: [
    { label: "Polyfenolrijke olijfolie in Nederland", href: "/nl/polyfenolrijke-olijfolie-kopen-nederland" },
    { label: "Polyfenolrijke olijfolie in België", href: "/nl/polyfenolrijke-olijfolie-kopen-belgie" },
  ],
  fr: [
    { label: "Huile d'olive riche en polyphénols en France", href: "/fr/huile-olive-riche-polyphenols-acheter-france" },
    { label: "Huile d'olive riche en polyphénols en Belgique", href: "/fr/huile-olive-riche-polyphenols-acheter-belgique" },
  ],
  de: [
    { label: "Polyphenolreiches Olivenöl in Deutschland", href: "/de/polyphenolreiches-olivenoel-kaufen-deutschland" },
    { label: "Polyphenolreiches Olivenöl in Österreich", href: "/de/polyphenolreiches-olivenoel-kaufen-oesterreich" },
  ],
  sv: [{ label: "Polyfenolrik olivolja i Sverige", href: "/se/kop-polyfenolrik-olivolja-i-sverige" }],
  da: [{ label: "Polyfenolrig olivenolie i Danmark", href: "/dk/polyfenolrig-olivenolie-koeb-i-danmark" }],
  pl: [{ label: "Oliwa wysokopolifenolowa w Polsce", href: "/pl/oliwa-wysokopolifenolowa-gdzie-kupic" }],
  cs: [{ label: "Nejlepší olivový olej v Česku", href: "/cz/nejlepsi-olivovy-olej" }],
  it: [{ label: "Miglior olio extravergine in Italia", href: "/it/miglior-olio-extravergine-di-oliva" }],
};

export const guideFooterLinksFor = (lang: string) => GUIDE_FOOTER_LINKS[lang] ?? [];
