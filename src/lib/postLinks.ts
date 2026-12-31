// Blog posts that shared components link to, in every language. A post's slug
// differs per language, so localizeHref (which only swaps the prefix) cannot
// build these. Kept free of the Sanity client: React pages import it.
export const POST_LINKS = {
  labReport: {
    en: "/blog/how-to-read-olive-oil-lab-analysis",
    de: "/de/blog/olivenoel-laboranalyse-lesen",
    fr: "/fr/blog/lire-analyse-laboratoire-huile-olive",
    sv: "/se/blog/lasa-olivolja-laboratorieanalys",
    da: "/dk/blog/laese-olivenolie-laboratorieanalyse",
    nl: "/nl/blog/olijfolie-laboranalyse-lezen",
    pl: "/pl/blog/jak-czytac-analize-laboratoryjna-oliwy",
    cs: "/cz/blog/jak-cist-laboratorni-rozbor-olivoveho-oleje",
    it: "/it/blog/come-leggere-analisi-olio-di-oliva",
  },
  polyphenols: {
    en: "/blog/polyphenols-olive-oil",
    de: "/de/blog/polyphenole-im-olivenoel",
    fr: "/fr/blog/polyphenols-huile-olive",
    sv: "/se/blog/polyfenoler-i-olivolja",
    da: "/dk/blog/polyfenoler-i-olivenolie",
    nl: "/nl/blog/polyfenolen-in-olijfolie",
    pl: "/pl/blog/polifenole-w-oliwie",
    cs: "/cz/blog/polyfenoly-v-olivovem-oleji",
    it: "/it/blog/polifenoli-olio-di-oliva",
  },
  cooking: {
    en: "/blog/should-you-cook-with-olive-oil",
    de: "/de/blog/mit-olivenoel-kochen-und-braten",
    fr: "/fr/blog/cuisiner-avec-huile-olive",
    sv: "/se/blog/laga-mat-med-olivolja",
    da: "/dk/blog/lave-mad-med-olivenolie",
    nl: "/nl/blog/koken-met-olijfolie",
    pl: "/pl/blog/gotowanie-na-oliwie",
    cs: "/cz/blog/vareni-a-smazeni-na-olivovem-oleji",
    it: "/it/blog/cucinare-friggere-con-olio-extravergine",
  },
} as const;

export const postHrefFor = (post: keyof typeof POST_LINKS, lang: string): string =>
  (POST_LINKS[post] as Record<string, string>)[lang] ?? POST_LINKS[post].en;
