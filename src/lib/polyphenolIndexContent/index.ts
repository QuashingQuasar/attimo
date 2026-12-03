// Copy for /polyphenol-index and its five localised variants. Same shape as
// the hub and methods content: one record per locale, a translated slug per
// market, an hreflang cluster emitted from every variant. Numbers, brand
// names, oil names, lab names, method names and citations are never
// translated; they are the same facts in every market. Strings with {n},
// {c}, {rank}, {method}, {verified}, {edition}, {next}, {v}, {m} are filled at
// render time.
import { de } from "./de";
import { fr } from "./fr";
import { sv } from "./sv";
import { da } from "./da";
import { nl } from "./nl";

import { en, type IndexContent, type LocaleIndexContent } from "./en";
export { en, type IndexContent } from "./en";

/** Back-compat: the EN FAQ, used by the page's JSON-LD. */
export const faqItems = en.faq.items;

// The index moved to one standard (IOC Method 2) in December 2026. The English
// copy for that is in en.ts; translations follow once the English is approved.
// Until then a locale keeps its approved strings where the meaning did not
// change, and reads English for everything that did. To translate: write the
// section in the locale file and remove its name from ENGLISH_FOR_NOW.
const ENGLISH_FOR_NOW = ["strip", "method", "index", "unranked", "table", "totals", "methodTips", "faq", "sources"] as const;
const ENGLISH_NOTES = ["attimo-coratina-2627", "olvlimits-green-machine-2627", "pamako-monovarietal", "olivea-ultra-high-phenolic", "sakellaropoulos-fyllikon"];
const withEnglish = (l: LocaleIndexContent): IndexContent => {
  const loc = l as unknown as IndexContent;
  const out = { ...en, ...loc } as IndexContent;
  for (const k of ENGLISH_FOR_NOW) (out as Record<string, unknown>)[k] = en[k];
  out.meta = { ...loc.meta, description: en.meta.description };
  out.nav = { ...loc.nav, totals: en.nav.totals };
  out.hero = { ...loc.hero, lead: en.hero.lead };
  out.entryNotes = { ...loc.entryNotes, ...Object.fromEntries(ENGLISH_NOTES.map((id) => [id, en.entryNotes[id]])) };
  return out;
};

export const INDEX_CONTENT: Record<string, IndexContent> = { en, de: withEnglish(de), fr: withEnglish(fr), sv: withEnglish(sv), da: withEnglish(da), nl: withEnglish(nl) };

export const INDEX_SLUGS = {
  en: "/polyphenol-index",
  de: "/de/olivenoel-polyphenol-index",
  fr: "/fr/index-polyphenols-huile-olive",
  sv: "/se/olivolja-polyfenolindex",
  da: "/dk/olivenolie-polyfenolindeks",
  nl: "/nl/olijfolie-polyfenolindex",
} as const;

const ORIGIN = "https://attimo-oil.com";
export const INDEX_HREFLANGS = [
  { hreflang: "en", href: ORIGIN + INDEX_SLUGS.en },
  { hreflang: "de", href: ORIGIN + INDEX_SLUGS.de },
  { hreflang: "fr", href: ORIGIN + INDEX_SLUGS.fr },
  { hreflang: "sv", href: ORIGIN + INDEX_SLUGS.sv },
  { hreflang: "da", href: ORIGIN + INDEX_SLUGS.da },
  { hreflang: "nl", href: ORIGIN + INDEX_SLUGS.nl },
  { hreflang: "x-default", href: ORIGIN + INDEX_SLUGS.en },
];

export const indexHrefFor = (lang: string) => INDEX_SLUGS[lang as keyof typeof INDEX_SLUGS] ?? INDEX_SLUGS.en;
