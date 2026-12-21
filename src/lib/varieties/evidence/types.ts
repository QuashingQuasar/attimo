// The evidence behind the atlas: every study figure we found, kept or
// dropped, with enough detail to answer "what is this number based on?".
// Not shown on the site. The published ranges in ../lab.ts must equal the
// lowest and highest kept figure per variety (checked by
// scripts/check-variety-evidence.ts).
import type { VarietySlug } from "../data";

/** How the total was measured. folin: Folin–Ciocalteu colour test. hplc: chromatography sum (IOC Method 2 is one). nmr: NMR aglycon method. colorimetric: a colour test the study does not name as Folin. unstated: no method named. */
export type Method = "folin" | "hplc" | "nmr" | "colorimetric" | "unstated";

/** What the figure is: one oil, the average of several, or the lowest or highest of a set. */
export type Statistic = "single" | "mean" | "median" | "min" | "max" | "range";

export type Status = "kept" | "dropped";

export interface PolyphenolFigure {
  /** Stable id: <variety>-<sourcekey or short author-year>-<n>, e.g. "coratina-bruscatto2017-1". */
  id: string;
  variety: VarietySlug;

  /** The figure as reported, in mg/kg. A study that gives only a span fills low and high instead of value. */
  value?: number;
  low?: number;
  high?: number;
  /** Unit as printed, e.g. "mg GAE/kg" (gallic acid), "mg CAE/kg" (caffeic acid), "mg/kg". */
  unit: string;
  /** The figure as the study printed it, when it was not per kg and was converted, e.g. "0.96 mg GAE/g". */
  printed?: string;
  method: Method;
  statistic: Statistic;
  /** Number of oils or samples behind the figure, when stated. */
  n?: number;

  /** Where the fruit grew. */
  country: string;
  region?: string;
  /** Harvest season or year as printed, e.g. "2013/14", "2024". */
  harvest?: string;
  /** Pick date or window as printed, e.g. "1 Oct", "mid-October". */
  pickDate?: string;
  /** Ripeness index (Jaén scale, 0 green to 7 black) when the study gives it. */
  ripenessIndex?: number;
  /** Ripeness in words when there is no index, e.g. "green", "veraison", "black". */
  ripeness?: string;
  /** How the oil was made: "lab mill", "commercial mill", "producer oil", "market oil". */
  oilSource?: string;
  /** Extra virgin status: "yes", "no" (with the failing parameter in note), "not stated". */
  extraVirgin?: "yes" | "no" | "not stated";

  /** Key of SOURCES in ../data.ts when the study is cited on the site. */
  sourceKey?: string;
  /** Full citation for studies not (yet) in SOURCES. */
  citation?: string;
  doi?: string;
  url?: string;
  /** Whether the DOI resolved on Crossref with matching title. */
  doiVerified?: boolean;
  /** Where in the study: "Table 2", "Fig. 1, read from chart", "abstract". */
  locator?: string;
  /** The figure was read off a chart, not printed as a number. It stays in the table but never enters a range. */
  chartRead?: boolean;

  status: Status;
  /** Why a figure was left out, under the range rule (~/brain/raw/attimo/2026-12-21-variety-atlas-research/polyphenol-range-rule.md): "late fruit (RI 3.5)", "HPLC sum", "not extra virgin (FA 1.06%)", "method not named as Folin", "duplicate of …". */
  dropReason?: string;
  /** Peer-reviewed article, thesis, database, congress abstract, producer document. */
  kind?: "article" | "thesis" | "database" | "abstract" | "book" | "producer" | "other";
  note?: string;
  /** Research note the figure was taken from, e.g. "italian-folin-r10.md". */
  from: string;
}
