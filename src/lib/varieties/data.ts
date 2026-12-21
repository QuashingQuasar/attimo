// The olive variety atlas (/varieties): language-neutral facts per variety.
// Words (region names, flavour, prose) live in ./content/<lang>.ts; numbers,
// coordinates and sources live here so every language shows the same figures.
//
// Rule (Gilles, 20 Dec 2026): every polyphenol range on the site names its
// source. A variety without a sourced range shows "no published range" rather
// than a guess. Measured values per oil come from the Polyphenol Index
// (src/content/polyphenol-index), never from this file.

export type VarietySlug =
  | "coratina" | "peranzana" | "frantoio" | "leccino" | "moraiolo" | "nocellara" | "picholine"
  | "koroneiki" | "manaki" | "kalamon" | "picual" | "arbequina" | "hojiblanca" | "chetoui" | "galega";

export type CountryKey = "italy" | "greece" | "spain" | "france" | "tunisia" | "portugal";
/** Bitterness and pungency of the early-harvest oil, on the IOC's three steps (delicate, medium, robust). */
export type Intensity = 1 | 2 | 3;
export type UseKey = "finishing" | "allround" | "cooking" | "table";
export type AttimoOil = "coratina" | "peranzana" | "picual" | "nocellara";

/** How a total-phenol figure was measured. Ranges from different methods do not compare. */
export type RangeMethod = "folin" | "hplc" | "nmr";

export interface SourceRef {
  /** Short citation shown inline, e.g. "Fregapane and Salvador, 2013". */
  cite: string;
  /** Full title, as published (not translated). */
  title: string;
  /** Journal, book or publisher. */
  venue: string;
  url: string;
}

export interface PolyRange {
  low: number;
  high: number;
  method: RangeMethod;
  source: keyof typeof SOURCES;
  /** Key into content.basis: the samples behind the range, worded per language. */
  basis: string;
}

export interface Variety {
  slug: VarietySlug;
  name: string;
  country: CountryKey;
  /** Map position: the variety's home area (not a single grove). */
  lon: number;
  lat: number;
  /** Where its name pill sits on the map, relative to the dot (SVG units). */
  label: { dx: number; dy: number };
  intensity: Intensity;
  uses: UseKey[];
  /** The ATTIMO oil made from it, if any; `current` = on sale this season. */
  attimo: { oil: AttimoOil; href: string; current: boolean } | null;
  /** Polyphenol Index `variety` values that are this variety (single-variety oils). */
  indexNames: string[];
  /** Index entries that are blends containing this variety, by id. */
  indexBlends: string[];
  polyphenols: PolyRange | null;
  /** Sources used for the data sheet (tree and harvest facts), in citation order. */
  factSources: (keyof typeof SOURCES)[];
}

export const SOURCES = {
  // Filled from the sourcing notes (side-session-notes/variety-sources-*.md).
} satisfies Record<string, SourceRef> as Record<string, SourceRef>;

export const VARIETIES: Variety[] = [
  { slug: "coratina", name: "Coratina", country: "italy", lon: 16.41, lat: 41.15, label: { dx: 18, dy: 26 }, intensity: 3, uses: ["finishing"], attimo: { oil: "coratina", href: "/product/coratina", current: true }, indexNames: ["Coratina"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "peranzana", name: "Peranzana", country: "italy", lon: 15.29, lat: 41.69, label: { dx: 16, dy: -22 }, intensity: 2, uses: ["allround", "table"], attimo: { oil: "peranzana", href: "/product/peranzana", current: true }, indexNames: ["Peranzana"], indexBlends: ["fratelli-carbone-equilibrato-2627"], polyphenols: null, factSources: [] },
  { slug: "frantoio", name: "Frantoio", country: "italy", lon: 10.9, lat: 43.8, label: { dx: -20, dy: -30 }, intensity: 2, uses: ["allround"], attimo: null, indexNames: ["Frantoio"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "leccino", name: "Leccino", country: "italy", lon: 11.55, lat: 43.4, label: { dx: -40, dy: 30 }, intensity: 1, uses: ["cooking", "allround"], attimo: null, indexNames: ["Leccino"], indexBlends: ["marina-palusci-novus-2627"], polyphenols: null, factSources: [] },
  { slug: "moraiolo", name: "Moraiolo", country: "italy", lon: 12.65, lat: 42.95, label: { dx: 22, dy: -34 }, intensity: 3, uses: ["finishing"], attimo: null, indexNames: ["Moraiolo"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "nocellara", name: "Nocellara del Belice", country: "italy", lon: 12.79, lat: 37.68, label: { dx: 92, dy: 30 }, intensity: 2, uses: ["allround", "table"], attimo: { oil: "nocellara", href: "/product/nocellara", current: false }, indexNames: ["Nocellara", "Nocellara del Belice"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "picholine", name: "Picholine", country: "france", lon: 4.36, lat: 43.84, label: { dx: 0, dy: -28 }, intensity: 2, uses: ["allround", "table"], attimo: null, indexNames: ["Picholine"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "koroneiki", name: "Koroneiki", country: "greece", lon: 21.96, lat: 36.8, label: { dx: -48, dy: 26 }, intensity: 3, uses: ["finishing"], attimo: null, indexNames: ["Koroneiki"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "manaki", name: "Manaki", country: "greece", lon: 22.65, lat: 37.6, label: { dx: 36, dy: -24 }, intensity: 1, uses: ["allround"], attimo: null, indexNames: ["Manaki"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "kalamon", name: "Kalamon", country: "greece", lon: 22.11, lat: 37.04, label: { dx: 40, dy: 26 }, intensity: 2, uses: ["table", "allround"], attimo: null, indexNames: ["Kalamon"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "picual", name: "Picual", country: "spain", lon: -3.79, lat: 37.77, label: { dx: 24, dy: -24 }, intensity: 3, uses: ["finishing", "cooking"], attimo: { oil: "picual", href: "/product/picual", current: true }, indexNames: ["Picual"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "arbequina", name: "Arbequina", country: "spain", lon: 0.92, lat: 41.54, label: { dx: 0, dy: -26 }, intensity: 1, uses: ["cooking", "allround"], attimo: null, indexNames: ["Arbequina"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "hojiblanca", name: "Hojiblanca", country: "spain", lon: -4.55, lat: 37.2, label: { dx: -10, dy: 30 }, intensity: 2, uses: ["allround", "table"], attimo: null, indexNames: ["Hojiblanca"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "chetoui", name: "Chétoui", country: "tunisia", lon: 9.18, lat: 36.73, label: { dx: -34, dy: 30 }, intensity: 3, uses: ["finishing"], attimo: null, indexNames: ["Chetoui", "Chétoui"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "galega", name: "Galega", country: "portugal", lon: -8.0, lat: 39.1, label: { dx: 0, dy: -26 }, intensity: 1, uses: ["allround", "cooking"], attimo: null, indexNames: ["Galega", "Galega Vulgar"], indexBlends: [], polyphenols: null, factSources: [] },
];

export const varietyBySlug = (slug: string) => VARIETIES.find((v) => v.slug === slug);

// ── Addresses ──────────────────────────────────────────────────────────────
export type VarietyLang = "en" | "de" | "fr" | "sv" | "da" | "nl" | "pl" | "cs";
export const VARIETY_HUB_SLUGS: Record<VarietyLang, string> = {
  en: "/varieties",
  de: "/de/olivensorten",
  fr: "/fr/varietes-olives",
  sv: "/se/olivsorter",
  da: "/dk/olivensorter",
  nl: "/nl/olijfsoorten",
  pl: "/pl/odmiany-oliwek",
  cs: "/cz/odrudy-oliv",
};
export const LIVE_LANGS: VarietyLang[] = ["en"];
const ORIGIN = "https://attimo-oil.com";
export const hubHrefFor = (lang: string) => VARIETY_HUB_SLUGS[lang as VarietyLang] ?? VARIETY_HUB_SLUGS.en;
export const varietyHrefFor = (lang: string, slug: VarietySlug) => `${hubHrefFor(lang)}/${slug}`;
export const hubHreflangs = () => [
  ...LIVE_LANGS.map((l) => ({ hreflang: l, href: ORIGIN + VARIETY_HUB_SLUGS[l] })),
  { hreflang: "x-default", href: ORIGIN + VARIETY_HUB_SLUGS.en },
];
export const varietyHreflangs = (slug: VarietySlug) => [
  ...LIVE_LANGS.map((l) => ({ hreflang: l, href: ORIGIN + varietyHrefFor(l, slug) })),
  { hreflang: "x-default", href: ORIGIN + varietyHrefFor("en", slug) },
];
