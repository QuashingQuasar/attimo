// Shared page-level data for /polyphenol-index and its localised variants:
// title, description and JSON-LD built from the collection and the locale's
// content.
import { INDEX_EDITION, INDEX_JSON_PATH, num } from "./polyphenolIndex";
import { getStandardIndex, METHOD_NAME, type Est } from "./polyphenolStandard";
import { INDEX_CONTENT, INDEX_SLUGS, type IndexContent } from "./polyphenolIndexContent";
import { SITE } from "./certificates";

export const INDEX_COVER = "https://cdn.sanity.io/images/25tuybj3/production/3c74c939657a3112cfc7f7c35cc6d7bde550603f-1448x1086.jpg";

export async function buildIndexPage(lang: keyof typeof INDEX_SLUGS) {
  const base: IndexContent = INDEX_CONTENT[lang];
  const { ranked, unranked, all } = await getStandardIndex();
  const canonical = `${SITE}${INDEX_SLUGS[lang]}`;
  const description = base.meta.description.split("{n}").join(String(all.length));

  // The FAQ names the current leaders, so it is filled from the data.
  const est = (e: Est) => `${e.measured ? "" : "~"}${num(e.value)}`;
  const name = (e: { brand: string; oil: string }) => `${e.brand} ${e.oil}`;
  const byTotal = all.filter((e) => e.std.total !== null).sort((a, b) => b.std.total!.value - a.std.total!.value);
  const mine = all.find((e) => e.mine);
  const vars: Record<string, string> = {
    topCompounds: ranked.slice(0, 4).map((e) => `${name(e)} (${est(e.std.compounds!)} mg/kg)`).join(", "),
    topTotals: byTotal.slice(0, 4).map((e) => `${name(e)} (${est(e.std.total!)} mg/kg)`).join(", "),
    mineCompounds: mine?.std.compounds ? `${est(mine.std.compounds)} mg/kg oleocanthal + oleacein` : "",
    mineTotal: mine?.std.total ? `${est(mine.std.total)} mg/kg in total` : "",
  };
  const fill = (t: string) => Object.entries(vars).reduce((acc, [k, v]) => acc.split(`{${k}}`).join(v), t);
  const content: IndexContent = { ...base, faq: { ...base.faq, items: base.faq.items.map((f) => ({ question: f.question, answer: fill(f.answer) })) } };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${content.hero.eyebrow}, ${INDEX_EDITION}`,
      description: content.hero.lead,
      url: canonical,
      inLanguage: content.lang,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: ranked.length,
      itemListElement: ranked.map((e) => ({
        "@type": "ListItem",
        position: e.rank,
        name: `${e.brand} ${e.oil}`,
        url: e.source_url,
        description: `${est(e.std.compounds!)} mg/kg oleocanthal + oleacein on IOC Method 2${e.std.compounds!.measured ? "" : ` (published: ${e.primary.compounds} by ${METHOD_NAME[e.primary.method]})`}, harvest ${e.harvest}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "The Olive Oil Polyphenol Index",
      description,
      url: canonical,
      inLanguage: content.lang,
      license: "https://creativecommons.org/licenses/by/4.0/",
      creator: { "@type": "Organization", name: "ATTIMO", url: SITE },
      distribution: [{ "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${SITE}${INDEX_JSON_PATH}` }],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faq.items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];
  return { content, ranked, unranked, all, canonical, description, jsonLd };
}
