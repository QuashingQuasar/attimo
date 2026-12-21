import type { CountryKey, Intensity, RangeMethod, UseKey, VarietySlug, VarietyLang } from "./data";

/** A paragraph, or a list of bold-keyword items ("**Keyword** — text"). Text may hold [links](/path). */
export type Block = { p: string } | { ul: { k?: string; t: string }[] };
export interface Section { h2: string; blocks: Block[] }

/** One row of a variety's data sheet; `source` is a key of SOURCES. */
export interface Fact { label: string; text: string; source?: string }

export interface VarietyText {
  /** <title>: the searched name, title case. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Home area, e.g. "Murgia plateau, Puglia". */
  region: string;
  flavour: string;
  facts: Fact[];
  sections: Section[];
}

export interface VarietyContent {
  lang: VarietyLang;
  countries: Record<CountryKey, string>;
  intensity: Record<Intensity, string>;
  uses: Record<UseKey, string>;
  methods: Record<RangeMethod, string>;
  /** Method as a table label. */
  methodsShort: Record<RangeMethod, string>;
  /** Tooltip per method: what it counts. */
  methodTips: Record<RangeMethod, string>;
  /** Sample basis behind each sourced range, keyed as in data.ts. */
  basis: Record<string, string>;
  hub: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    lead: string;
    mapCaption: string;
    nav: { map: string; table: string; compare: string; how: string };
    table: {
      eyebrow: string;
      h2: string;
      lead: string;
      average: string;
      upTo: string;
      cols: { variety: string; country: string; polyphenols: string; intensity: string; use: string; attimo: string; index: string };
      tips: { polyphenols: string; intensity: string; index: string };
      noRange: string;
      none: string;
      soldOut: string;
      footnotes: string[];
    };
    compare: { eyebrow: string; h2: string; lead: string; note: string; unit: string };
    how: { eyebrow: string; h2: string; lead: string; items: { k: string; t: string }[] };
    links: { index: { title: string; text: string }; methods: { title: string; text: string } };
  };
  page: {
    eyebrow: string;
    nav: { sheet: string; index: string; about: string; sources: string };
    sheet: {
      h2: string;
      range: string;
      rangeLine: string;
      rangeLineNoMean: string;
      meanLine: string;
      meanLineMax: string;
      averageUnit: string;
      noRange: string;
      noRangeLine: string;
      indexHigh: string;
      indexHighLine: string;
      oilsOne: string;
      oilsMany: string;
      indexNone: string;
      indexNoneLine: string;
      labels: { origin: string; flavour: string; intensity: string; use: string; attimo: string };
      attimoCurrent: string;
      attimoPast: string;
    };
    index: {
      h2: string;
      lead: string;
      leadBlend: string;
      emptyH2: string;
      empty: string;
      total: string;
      compounds: string;
      printed: string;
      estimated: string;
      harvest: string;
      harvestNone: string;
      labReport: string;
      noReport: string;
      score: string;
      scoreLine: string;
      noScore: string;
      inIndex: string;
      open: string;
      blend: string;
      mine: string;
      cta: string;
    };
    others: { h2: string };
    sources: { h2: string; lead: string };
  };
  varieties: Record<VarietySlug, VarietyText>;
}
