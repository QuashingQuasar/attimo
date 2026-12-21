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
  /** Three tasting notes, taken from `flavour`, for the specimen card. */
  notes: string[];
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
  /** The atlas interface: stage, views, specimen cards, profiles. */
  atlas: AtlasText;
  varieties: Record<VarietySlug, VarietyText>;
}

export interface AtlasText {
  stage: { eyebrow: string; h1: string; lead: string; legend: string };
  views: { map: string; collection: string; compare: string };
  card: {
    no: string; intensity: string; fruit: string; harvest: string;
    fruitSteps: [string, string, string]; harvestSteps: [string, string, string];
    notCatalogued: string; notRecorded: string; average: string; range: string; noRange: string;
    regionPhoto: string; open: string;
    poly: string; notes: string; bestFor: string; noFigure: string;
    backToMap: string; mapLabel: string;
  };
  collection: { h2: string; lead: string; all: string; sort: string; sorts: { atlas: string; poly: string; intensity: string } };
  intensityRow: { h2: string; lead: string };
  credits: { h2: string; lead: string; photo: string; region: string; summary: string };
  profile: {
    back: string; prev: string; next: string; of: string;
    vitals: { h2: string; poly: string; polyNone: string; intensity: string; intensityLine: string; fruit: string; fruitLine: string; fruitNone: string; harvest: string; harvestNone: string; scale: string; notes: string; bestFor: string; ripens: string; ripenNote: string; fruitSize: string; fruitNote: string; typical: string };
    flavour: string;
    story: string;
    tree: string;
    relatives: { h2: string; lead: string };
    bottles: { h2: string; lead: string; blendLead: string; blend: string; open: string; attimo: string; attimoPast: string };
    photo: string;
    regionPhoto: string;
  };
}
