import type { APIRoute } from "astro";
import { getAllPostMeta, blogPath } from "@/lib/sanity";
import { fetchMerchProducts } from "@/lib/shopify";
import { LOCALES, pathHasLocaleVariants } from "@/lib/i18n/config";
import { getCertificates } from "@/lib/certificates";
import { getCertificateOils, getPendingOils } from "@/lib/certificatesPage";
import { CERT_SLUGS, certHrefFor, type CertLang } from "@/lib/certificatesContent";
import { VARIETIES, LIVE_LANGS, hubHrefFor, varietyHrefFor, dataHrefFor } from "@/lib/varieties/data";
import { buildBoardPage } from "@/lib/polyphenolIndexPage";
import { INDEX_SLUGS } from "@/lib/polyphenolIndexContent";

const SITE = "https://attimo-oil.com";

const STATIC_URLS: { loc: string; changefreq: string; priority: string }[] = [
  { loc: "/", changefreq: "weekly", priority: "1.0" },
  { loc: "/product/coratina", changefreq: "weekly", priority: "0.9" },
  { loc: "/product/nocellara", changefreq: "weekly", priority: "0.9" },
  { loc: "/product/picual", changefreq: "weekly", priority: "0.9" },
  { loc: "/product/peranzana", changefreq: "weekly", priority: "0.9" },
  { loc: "/product/trio", changefreq: "weekly", priority: "0.9" },
  { loc: "/product/duo", changefreq: "weekly", priority: "0.9" },
  { loc: "/product/coratina-3l", changefreq: "weekly", priority: "0.9" },
  { loc: "/high-polyphenol-olive-oil", changefreq: "weekly", priority: "0.9" },
  { loc: "/polyphenol-methods", changefreq: "monthly", priority: "0.8" },
  // Localised methods pages (translated slugs, standalone entries like the
  // hubs; the hreflang cluster is emitted per page via METHODS_HREFLANGS).
  { loc: "/de/polyphenol-analysemethoden", changefreq: "monthly", priority: "0.8" },
  { loc: "/fr/methodes-analyse-polyphenols", changefreq: "monthly", priority: "0.8" },
  { loc: "/se/polyfenol-analysmetoder", changefreq: "monthly", priority: "0.8" },
  { loc: "/dk/polyfenol-analysemetoder", changefreq: "monthly", priority: "0.8" },
  { loc: "/nl/polyfenol-analysemethoden", changefreq: "monthly", priority: "0.8" },
  { loc: "/pl/metody-analizy-polifenoli", changefreq: "monthly", priority: "0.8" },
  { loc: "/cz/metody-mereni-polyfenolu", changefreq: "monthly", priority: "0.8" },
  { loc: "/it/metodi-analisi-polifenoli", changefreq: "monthly", priority: "0.8" },
  // /<locale>/contact, /privacy, /terms are emitted by the locale-variant
  // expansion of the unprefixed entries below (with their hreflang cluster);
  // listing them here as well duplicated every <loc>. Lab certificate pages
  // are generated from the certificates collection in certificateUrls().
  { loc: "/polyphenol-index", changefreq: "monthly", priority: "0.8" },
  { loc: "/de/olivenoel-polyphenol-index", changefreq: "monthly", priority: "0.8" },
  { loc: "/fr/index-polyphenols-huile-olive", changefreq: "monthly", priority: "0.8" },
  { loc: "/se/olivolja-polyfenolindex", changefreq: "monthly", priority: "0.8" },
  { loc: "/dk/olivenolie-polyfenolindeks", changefreq: "monthly", priority: "0.8" },
  { loc: "/nl/olijfolie-polyfenolindex", changefreq: "monthly", priority: "0.8" },
  { loc: "/pl/indeks-polifenoli-oliwy", changefreq: "monthly", priority: "0.8" },
  { loc: "/cz/index-polyfenolu-olivoveho-oleje", changefreq: "monthly", priority: "0.8" },
  { loc: "/it/indice-polifenoli-olio", changefreq: "monthly", priority: "0.8" },
  // Market buying guides, one per country in its own language.
  { loc: "/buy-high-polyphenol-olive-oil-europe", changefreq: "monthly", priority: "0.7" },
  { loc: "/nl/polyfenolrijke-olijfolie-kopen-nederland", changefreq: "monthly", priority: "0.7" },
  { loc: "/nl/polyfenolrijke-olijfolie-kopen-belgie", changefreq: "monthly", priority: "0.7" },
  { loc: "/fr/huile-olive-riche-polyphenols-acheter-belgique", changefreq: "monthly", priority: "0.7" },
  { loc: "/fr/huile-olive-riche-polyphenols-acheter-france", changefreq: "monthly", priority: "0.7" },
  { loc: "/de/polyphenolreiches-olivenoel-kaufen-deutschland", changefreq: "monthly", priority: "0.7" },
  { loc: "/de/polyphenolreiches-olivenoel-kaufen-oesterreich", changefreq: "monthly", priority: "0.7" },
  { loc: "/dk/polyfenolrig-olivenolie-koeb-i-danmark", changefreq: "monthly", priority: "0.7" },
  { loc: "/se/kop-polyfenolrik-olivolja-i-sverige", changefreq: "monthly", priority: "0.7" },
  { loc: "/pl/oliwa-wysokopolifenolowa-gdzie-kupic", changefreq: "monthly", priority: "0.7" },
  { loc: "/cz/nejlepsi-olivovy-olej", changefreq: "monthly", priority: "0.7" },
  { loc: "/it/miglior-olio-extravergine-di-oliva", changefreq: "monthly", priority: "0.7" },
  // Localised polyphenol hubs (translated slugs, not prefix variants — so they
  // sit here as standalone entries; the EN↔DE hreflang cluster is emitted in
  // each page's <head> via HUB_HREFLANGS).
  { loc: "/de/polyphenolreiches-olivenoel", changefreq: "weekly", priority: "0.9" },
  { loc: "/fr/huile-olive-riche-polyphenols", changefreq: "weekly", priority: "0.9" },
  { loc: "/se/polyfenolrik-olivolja", changefreq: "weekly", priority: "0.9" },
  { loc: "/dk/polyfenolrig-olivenolie", changefreq: "weekly", priority: "0.9" },
  { loc: "/nl/polyfenolrijke-olijfolie", changefreq: "weekly", priority: "0.9" },
  { loc: "/pl/oliwa-bogata-w-polifenole", changefreq: "weekly", priority: "0.9" },
  { loc: "/cz/olivovy-olej-s-vysokym-obsahem-polyfenolu", changefreq: "weekly", priority: "0.9" },
  { loc: "/it/olio-extravergine-ricco-di-polifenoli", changefreq: "weekly", priority: "0.9" },
  { loc: "/early-harvest-olive-oil", changefreq: "weekly", priority: "0.9" },
  { loc: "/new-harvest", changefreq: "weekly", priority: "0.9" },
  { loc: "/de/neue-ernte-olivenoel", changefreq: "weekly", priority: "0.9" },
  { loc: "/fr/nouvelle-recolte-huile-olive", changefreq: "weekly", priority: "0.9" },
  { loc: "/se/ny-skord-olivolja", changefreq: "weekly", priority: "0.9" },
  { loc: "/dk/ny-hoest-olivenolie", changefreq: "weekly", priority: "0.9" },
  { loc: "/nl/nieuwe-oogst-olijfolie", changefreq: "weekly", priority: "0.9" },
  { loc: "/pl/nowy-zbior-oliwy", changefreq: "weekly", priority: "0.9" },
  { loc: "/cz/nova-sklizen-olivoveho-oleje", changefreq: "weekly", priority: "0.9" },
  { loc: "/it/olio-nuovo", changefreq: "weekly", priority: "0.9" },
  { loc: "/de/fruehe-ernte-olivenoel", changefreq: "weekly", priority: "0.9" },
  { loc: "/fr/huile-olive-recolte-precoce", changefreq: "weekly", priority: "0.9" },
  { loc: "/se/tidig-skord-olivolja", changefreq: "weekly", priority: "0.9" },
  { loc: "/dk/tidlig-hoest-olivenolie", changefreq: "weekly", priority: "0.9" },
  { loc: "/nl/vroege-oogst-olijfolie", changefreq: "weekly", priority: "0.9" },
  { loc: "/pl/oliwa-z-wczesnego-zbioru", changefreq: "weekly", priority: "0.9" },
  { loc: "/cz/olivovy-olej-z-rane-sklizne", changefreq: "weekly", priority: "0.9" },
  { loc: "/it/olio-raccolta-anticipata", changefreq: "weekly", priority: "0.9" },
  // Olive variety atlas: the hub and one page per variety, in every live language.
  ...LIVE_LANGS.flatMap((l) => [
    { loc: hubHrefFor(l), changefreq: "monthly", priority: "0.8" },
    ...VARIETIES.map((v) => ({ loc: varietyHrefFor(l, v.slug), changefreq: "monthly", priority: "0.7" })),
  ]),
  // The evidence table behind the atlas's polyphenol ranges, in every live language.
  ...LIVE_LANGS.map((l) => ({ loc: dataHrefFor(l), changefreq: "monthly", priority: "0.7" })),
  { loc: "/merch", changefreq: "weekly", priority: "0.7" },
  { loc: "/blog", changefreq: "weekly", priority: "0.8" },
  { loc: "/quiz", changefreq: "weekly", priority: "0.6" },
  { loc: "/contact", changefreq: "weekly", priority: "0.5" },
  // English only: the /<locale>/ambassadors variants canonicalise to this.
  { loc: "/ambassadors", changefreq: "monthly", priority: "0.4" },
  { loc: "/shipping", changefreq: "monthly", priority: "0.4" },
  { loc: "/privacy", changefreq: "yearly", priority: "0.3" },
  { loc: "/terms", changefreq: "yearly", priority: "0.3" },
];

// Every lab certificate page in every language, built from the same lists the
// certificate routes use for getStaticPaths: the index, one page per report,
// one per oil (tab per harvest) and one per oil whose report is pending. A
// hand-kept list here missed new reports in the translated sections.
async function certificateUrls(): Promise<string[]> {
  const ids = [
    ...(await getCertificates()).map((c) => c.id),
    ...(await getCertificateOils()).map(({ oil }) => oil),
    ...(await getPendingOils()).map((p) => p.slug),
  ];
  return (Object.keys(CERT_SLUGS) as CertLang[]).flatMap((lang) => [
    CERT_SLUGS[lang],
    ...ids.map((id) => certHrefFor(lang, id)),
  ]);
}

// Build the xhtml:link block listing every hreflang variant for a given
// unprefixed locale-variant path. Used per <url> entry so search engines see
// the cluster of locale alternatives together.
function buildHreflangLinks(unprefixedPath: string): string {
  const links = LOCALES.map((locale) => {
    const tag = locale.hreflang;
    const href = locale.slug === ""
      ? `${SITE}${unprefixedPath}`
      : `${SITE}/${locale.slug}${unprefixedPath === "/" ? "/" : unprefixedPath}`;
    return `    <xhtml:link rel="alternate" hreflang="${tag}" href="${href}" />`;
  });
  links.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${unprefixedPath}" />`
  );
  return links.join("\n");
}

// The Polyphenol Index's harvest and oil pages, in all nine languages. The
// sub-paths are the same in every language, so each entry carries the full
// hreflang cluster. The index roots are in STATIC_URLS.
async function indexSubpageEntries(): Promise<string> {
  const langs = Object.keys(INDEX_SLUGS) as (keyof typeof INDEX_SLUGS)[];
  const paths = (await buildBoardPage("en")).states.map((st) => st.path).filter(Boolean);
  return paths.flatMap((path) => {
    const links = [
      ...langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${INDEX_SLUGS[l]}/${path}" />`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${INDEX_SLUGS.en}/${path}" />`,
    ].join("\n");
    return langs.map((l) => `  <url>\n    <loc>${SITE}${INDEX_SLUGS[l]}/${path}</loc>\n${links}\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`);
  }).join("\n");
}

export const GET: APIRoute = async () => {
  const posts = await getAllPostMeta();
  // Merch PDPs (English-only, no locale variants). Degrades to none if Shopify
  // is unreachable.
  const merch = await fetchMerchProducts().catch(() => []);
  const certUrls = await certificateUrls();
  const indexEntries = await indexSubpageEntries();

  // Locale-variant URLs (homepage, /product/*, /shipping) are emitted once
  // per locale, each with the full hreflang cluster. Non-variant URLs (blog,
  // quiz, contact, legal) are emitted once on the default locale.
  const staticEntries = STATIC_URLS.flatMap((u) => {
    if (!pathHasLocaleVariants(u.loc)) {
      return [
        `  <url>\n    <loc>${SITE}${u.loc}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
      ];
    }
    const hreflangBlock = buildHreflangLinks(u.loc);
    return LOCALES.map((locale) => {
      const localizedLoc = locale.slug === ""
        ? u.loc
        : `/${locale.slug}${u.loc === "/" ? "/" : u.loc}`;
      return `  <url>\n    <loc>${SITE}${localizedLoc}</loc>\n${hreflangBlock}\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`;
    });
  }).join("\n");

  // Group posts by translationKey so each entry can emit its hreflang cluster.
  const clusters = new Map<string, { language: string; slug: string }[]>();
  for (const p of posts) {
    if (!p.translationKey) continue;
    const arr = clusters.get(p.translationKey) ?? [];
    arr.push({ language: p.language, slug: p.slug });
    clusters.set(p.translationKey, arr);
  }
  const blogHreflangBlock = (p: (typeof posts)[number]): string => {
    if (!p.translationKey) return "";
    const cluster = clusters.get(p.translationKey) ?? [];
    if (cluster.length < 2) return "";
    const links = cluster.map(
      (t) => `    <xhtml:link rel="alternate" hreflang="${t.language}" href="${SITE}${blogPath(t.slug, t.language)}" />`
    );
    const en = cluster.find((t) => t.language === "en");
    if (en) {
      links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${blogPath(en.slug, "en")}" />`);
    }
    return "\n" + links.join("\n");
  };

  const postEntries = posts
    .map((p) => {
      const lastmod = (p.updatedAt || p.publishedAt).split("T")[0];
      const loc = `${SITE}${blogPath(p.slug, p.language)}`;
      return `  <url>\n    <loc>${loc}</loc>${blogHreflangBlock(p)}\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`;
    })
    .join("\n");

  const certEntries = certUrls
    .map(
      (loc) =>
        `  <url>\n    <loc>${SITE}${loc}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`,
    )
    .join("\n");

  const merchEntries = merch
    .map(
      (p) =>
        `  <url>\n    <loc>${SITE}/merch/${p.node.handle}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.6</priority>\n  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${staticEntries}\n${indexEntries}\n${certEntries}\n${postEntries}\n${merchEntries}\n</urlset>\n`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
