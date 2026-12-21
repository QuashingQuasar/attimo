// Structured data for a variety page: the page, its breadcrumb, and the oils of
// that variety in the Polyphenol Index with their figures on IOC Method 2.
import { SITE } from "@/lib/certificates";
import { SOURCES, hubHrefFor, type Variety } from "./data";
import type { VarietyContent } from "./types";
import { indexPathFor, type VarietyIndexOil } from "./indexOils";

export function varietyJsonLd(c: VarietyContent, v: Variety, oils: VarietyIndexOil[], canonical: string) {
  const t = c.varieties[v.slug];
  const r = v.polyphenols;
  const out: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: t.h1,
      description: t.description,
      url: canonical,
      inLanguage: c.lang,
      about: { "@type": "Thing", name: `${v.name} olive`, description: `${t.region}, ${c.countries[v.country]}. ${t.flavour}` },
      ...(r ? { citation: [{ "@type": "ScholarlyArticle", name: SOURCES[r.source].title, url: SOURCES[r.source].url }] } : {}),
      publisher: { "@type": "Organization", name: "ATTIMO", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: c.hub.eyebrow, item: `${SITE}${hubHrefFor(c.lang)}` },
        { "@type": "ListItem", position: 2, name: v.name, item: canonical },
      ],
    },
  ];
  if (oils.length) {
    out.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${v.name} olive oils in the Polyphenol Index`,
      numberOfItems: oils.length,
      itemListElement: oils.map((o, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: `${o.brand} ${o.oil}`,
          brand: { "@type": "Brand", name: o.brand },
          category: "Extra virgin olive oil",
          url: `${SITE}${indexPathFor(c.lang, o.indexPath)}`,
          additionalProperty: [
            o.total ? { "@type": "PropertyValue", name: "Total polyphenols, on IOC Method 2", value: o.total.value, unitText: "mg/kg", ...(o.total.measured ? {} : { minValue: o.total.low, maxValue: o.total.high }) } : null,
            o.printedTotal !== null ? { "@type": "PropertyValue", name: "Total polyphenols, as printed", value: o.printedTotal, unitText: "mg/kg", measurementTechnique: o.printedMethod } : null,
            o.compounds !== null ? { "@type": "PropertyValue", name: "Oleocanthal + oleacein", value: o.compounds, unitText: "mg/kg" } : null,
          ].filter(Boolean),
        },
      })),
    });
  }
  return out;
}
