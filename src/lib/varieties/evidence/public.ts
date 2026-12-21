// The evidence table as published: /varieties/data, the files under /data/
// and the "Polyphenol data" block on each variety page all read from here.
// Internal fields (`from`) never leave this file; notes are cleaned of any
// reference to working files.
import { POLYPHENOL_FIGURES } from "./index";
import type { Method, PolyphenolFigure } from "./types";
import { VARIETIES, SOURCES, type VarietySlug } from "../data";
import { labRange } from "../lab";

export const DATASET = {
  name: "Olive variety polyphenol data",
  path: "/varieties/data",
  files: {
    figuresCsv: "/data/olive-variety-polyphenols.csv",
    figuresJson: "/data/olive-variety-polyphenols.json",
    studiesCsv: "/data/olive-variety-polyphenol-studies.csv",
  },
  license: "https://creativecommons.org/licenses/by/4.0/",
  licenseName: "CC BY 4.0",
} as const;

/** Why a figure is left out of a range, in the order of the checks. */
export type LeftOut = "method" | "notevoo" | "late" | "older" | "other";
export const LEFT_OUT_LABEL: Record<LeftOut, string> = {
  method: "Not a Folin–Ciocalteu test",
  notevoo: "Not extra virgin",
  late: "Late fruit",
  older: "Older database edition",
  other: "Pooled, unclear or unverified",
};

export const METHOD_LABEL: Record<Method, string> = {
  folin: "Folin–Ciocalteu",
  hplc: "HPLC",
  nmr: "NMR",
  colorimetric: "Colour test, unnamed",
  unstated: "Not stated",
};

export interface PublicFigure {
  id: string;
  variety: VarietySlug;
  varietyName: string;
  value: number | null;
  low: number | null;
  high: number | null;
  unit: string;
  method: Method;
  statistic: string;
  n: number | null;
  country: string;
  region: string | null;
  harvest: string | null;
  pickDate: string | null;
  ripenessIndex: number | null;
  ripeness: string | null;
  oilSource: string | null;
  extraVirgin: string | null;
  inRange: boolean;
  leftOut: LeftOut | null;
  leftOutReason: string | null;
  study: string;
  citation: string;
  doi: string | null;
  url: string | null;
  locator: string | null;
  note: string | null;
}

export interface Study {
  key: string;
  short: string;
  citation: string;
  doi: string | null;
  url: string | null;
  varieties: VarietySlug[];
  figures: number;
  inRange: number;
}

// A sentence that points at a working file or a research round is for us, not
// for readers.
const INTERNAL = /\.md\b|\br\d{1,2}\b|\bround \d|\bagent\b|\bbrief\b/i;
function cleanNote(s?: string): string | null {
  if (!s) return null;
  const kept = s
    .split(/(?<=[.;])\s+/)
    .filter((x) => !INTERNAL.test(x))
    .join(" ")
    .replace(/\s*\([^)]*\.md[^)]*\)/g, "")
    .replace(/[;,]\s*$/, ".")
    .trim();
  return kept || null;
}

function leftOutOf(reason = ""): LeftOut {
  if (/HPLC|NMR|LC-MS|UPLC|secoiridoid|Folin–Denis|not named as Folin|colou?rimetric|method not|unstated|invalid assay|hydroxytyrosol/i.test(reason)) return "method";
  if (/late fruit|ripe|black|dark-coloured|overripe/i.test(reason)) return "late";
  if (/not extra virgin|lampante|refined|virgin, not extra/i.test(reason)) return "notevoo";
  if (/earlier database|earlier snapshot|older edition/i.test(reason)) return "older";
  return "other";
}

const YEAR = /\b(19|20)\d{2}\b/;
/** "Gargouri O.D., Ben Rouina Y. … 2016, J. Oleo Sci." → "Gargouri et al., 2016". */
function shortCite(f: PolyphenolFigure): string {
  if (f.sourceKey && SOURCES[f.sourceKey]) return SOURCES[f.sourceKey].cite;
  const c = f.citation ?? "";
  if (f.kind === "database") return c.split(/[,(]/)[0].replace(/^Italian National Database of Monovarietal EVOOs/i, "Italian database of single-variety oils").trim();
  const year = c.match(YEAR)?.[0];
  // Surnames may start with a particle: Ben Temime, El Riachy, de Torres, Di Lecce.
  const surname = c.match(/^(?:(?:Ben|El|Al|Ait|Aït|Bou|de|De|da|Da|di|Di|del|Del|Della|dos|van|Van|von|Le|La|Lo)\s)*[\p{Lu}][\p{L}'’-]+/u)?.[0];
  if (!surname) return c.slice(0, 48);
  const head = year ? c.slice(0, c.indexOf(year)) : c;
  const rest = head.slice(surname.length);
  // A second author: "et al", "&", "and", or ", Surname X." after the first.
  const many = /et al|&|\band\b|,\s*(?:(?:Ben|El|Al|de|De|Di|da)\s)?[\p{Lu}][\p{L}'’-]+\s+(?:[\p{Lu}]\.?-?){1,3}(?=[\s,.]|$)/u.test(rest);
  return `${surname}${many ? " et al." : ""}${year ? `, ${year}` : ""}`;
}

function fullCite(f: PolyphenolFigure): string {
  if (f.sourceKey && SOURCES[f.sourceKey]) { const s = SOURCES[f.sourceKey]; return `${s.cite}. ${s.title}. ${s.venue}.`; }
  return f.citation ?? "";
}

const studyKey = (f: PolyphenolFigure) => f.sourceKey ?? (f.doi ? `doi:${f.doi.toLowerCase()}` : `cite:${(f.citation ?? "").slice(0, 80)}`);
const nameOf = (slug: VarietySlug) => (slug === "nocellara" ? "Nocellara del Belice" : VARIETIES.find((v) => v.slug === slug)?.name ?? slug);

export const PUBLIC_FIGURES: PublicFigure[] = POLYPHENOL_FIGURES.map((f) => {
  const kept = f.status === "kept";
  const doi = f.doi ?? (f.sourceKey && /doi\.org\/(.+)$/.exec(SOURCES[f.sourceKey]?.url ?? "")?.[1]) ?? null;
  return {
    id: f.id,
    variety: f.variety,
    varietyName: nameOf(f.variety),
    value: f.value ?? null,
    low: f.low ?? null,
    high: f.high ?? null,
    unit: f.unit,
    method: f.method,
    statistic: f.statistic,
    n: f.n ?? null,
    country: f.country,
    region: f.region ?? null,
    harvest: f.harvest ?? null,
    pickDate: f.pickDate ?? null,
    ripenessIndex: f.ripenessIndex ?? null,
    ripeness: f.ripeness ?? null,
    oilSource: f.oilSource ?? null,
    extraVirgin: f.extraVirgin ?? null,
    inRange: kept,
    leftOut: kept ? null : leftOutOf(f.dropReason),
    leftOutReason: kept ? null : cleanNote(f.dropReason),
    study: shortCite(f),
    citation: fullCite(f),
    doi,
    url: f.url ?? (f.sourceKey ? SOURCES[f.sourceKey]?.url : null) ?? (doi ? `https://doi.org/${doi}` : null),
    locator: cleanNote(f.locator),
    note: cleanNote(f.note),
  };
}).sort((a, b) => a.varietyName.localeCompare(b.varietyName) || Number(b.inRange) - Number(a.inRange) || (lo(a) - lo(b)));

/** Where a figure sits on the scale: its value, or the middle of its span. */
export function lo(f: Pick<PublicFigure, "value" | "low" | "high">): number { return f.value ?? f.low ?? f.high ?? 0; }
export function hi(f: Pick<PublicFigure, "value" | "low" | "high">): number { return f.value ?? f.high ?? f.low ?? 0; }

export const STUDIES: Study[] = (() => {
  const by = new Map<string, Study>();
  POLYPHENOL_FIGURES.forEach((f, i) => {
    const k = studyKey(f);
    const p = PUBLIC_FIGURES.find((x) => x.id === f.id)!;
    const s = by.get(k) ?? { key: k, short: p.study, citation: p.citation, doi: p.doi, url: p.url, varieties: [], figures: 0, inRange: 0 };
    if (!s.varieties.includes(f.variety)) s.varieties.push(f.variety);
    s.figures++;
    if (f.status === "kept") s.inRange++;
    by.set(k, s);
    void i;
  });
  return [...by.values()].sort((a, b) => a.short.localeCompare(b.short));
})();

export interface VarietyEvidence {
  slug: VarietySlug;
  name: string;
  figures: PublicFigure[];
  inRange: number;
  leftOut: number;
  studies: number;
  studiesInRange: number;
  countries: string[];
  range: { low: number; high: number } | null;
}

export function evidenceFor(slug: VarietySlug): VarietyEvidence {
  const figures = PUBLIC_FIGURES.filter((f) => f.variety === slug);
  const keys = new Set(POLYPHENOL_FIGURES.filter((f) => f.variety === slug).map(studyKey));
  const keysIn = new Set(POLYPHENOL_FIGURES.filter((f) => f.variety === slug && f.status === "kept").map(studyKey));
  const r = labRange(slug);
  return {
    slug,
    name: nameOf(slug),
    figures,
    inRange: figures.filter((f) => f.inRange).length,
    leftOut: figures.filter((f) => !f.inRange).length,
    studies: keys.size,
    studiesInRange: keysIn.size,
    countries: [...new Set(figures.filter((f) => f.inRange).map((f) => f.country))].sort(),
    range: r ? { low: r.low, high: r.high } : null,
  };
}

export const TOTALS = {
  figures: PUBLIC_FIGURES.length,
  inRange: PUBLIC_FIGURES.filter((f) => f.inRange).length,
  studies: STUDIES.length,
  varieties: new Set(PUBLIC_FIGURES.map((f) => f.variety)).size,
  countries: new Set(PUBLIC_FIGURES.map((f) => f.country)).size,
  leftOut: Object.fromEntries((Object.keys(LEFT_OUT_LABEL) as LeftOut[]).map((k) => [k, PUBLIC_FIGURES.filter((f) => f.leftOut === k).length])) as Record<LeftOut, number>,
};

// ---- Files -------------------------------------------------------------

const FIELDS: (keyof PublicFigure)[] = ["id", "variety", "varietyName", "value", "low", "high", "unit", "method", "statistic", "n", "country", "region", "harvest", "pickDate", "ripenessIndex", "ripeness", "oilSource", "extraVirgin", "inRange", "leftOut", "leftOutReason", "study", "citation", "doi", "url", "locator", "note"];
const snake = (k: string) => k.replace(/[A-Z]/g, (m) => `_${m.toLowerCase()}`);
const cell = (v: unknown) => {
  if (v === null || v === undefined) return "";
  const s = Array.isArray(v) ? v.join("; ") : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function figuresCsv(): string {
  const head = FIELDS.map(snake).join(",");
  return [head, ...PUBLIC_FIGURES.map((f) => FIELDS.map((k) => cell(f[k])).join(","))].join("\n") + "\n";
}

export function studiesCsv(): string {
  const head = "study,citation,doi,url,varieties,figures,figures_in_range";
  return [head, ...STUDIES.map((s) => [s.short, s.citation, s.doi, s.url, s.varieties, s.figures, s.inRange].map(cell).join(","))].join("\n") + "\n";
}

export function figuresJson(site: string, version: string) {
  return {
    name: DATASET.name,
    version,
    url: `${site}${DATASET.path}`,
    license: DATASET.license,
    creator: "ATTIMO",
    rule: RULE_TEXT,
    fields: Object.fromEntries(FIELDS.map((k) => [snake(k), FIELD_NOTES[k]])),
    figures: PUBLIC_FIGURES.map((f) => Object.fromEntries(FIELDS.map((k) => [snake(k), f[k]]))),
  };
}

/** The range rule, as the files state it. */
export const RULE_TEXT = [
  "A range uses Folin–Ciocalteu totals only. HPLC, NMR and LC-MS sums read differently on the same oil and are left out.",
  "The oil is extra virgin.",
  "The fruit was picked before full ripeness: a ripeness index of 3 or below on the 0 to 7 scale, and not described as ripe or black. Figures with no ripeness stated are kept.",
  "The range runs from the lowest to the highest figure that passes.",
];

const FIELD_NOTES: Record<keyof PublicFigure, string> = {
  id: "Stable identifier of the figure",
  variety: "Variety slug, as in attimo-oil.com/varieties/<slug>",
  varietyName: "Variety name",
  value: "The figure as printed (mg/kg), for a single oil, a mean, a minimum or a maximum",
  low: "Lowest figure, when the study gives a span instead of one value",
  high: "Highest figure, when the study gives a span",
  unit: "Unit as printed: mg GAE/kg is gallic acid, mg CAE/kg caffeic acid",
  method: "folin, hplc, nmr, colorimetric (colour test the study does not name) or unstated",
  statistic: "single, mean, median, min, max or range",
  n: "Number of oils or samples behind the figure, when stated",
  country: "Where the fruit grew",
  region: "Region or site",
  harvest: "Harvest season or year as printed",
  pickDate: "Pick date or window as printed",
  ripenessIndex: "Ripeness index, 0 (green) to 7 (black), when the study gives it",
  ripeness: "Ripeness in words, when there is no index",
  oilSource: "lab mill, commercial mill, producer oil or market oil",
  extraVirgin: "yes, no or not stated",
  inRange: "true when the figure is part of the published range",
  leftOut: "method, notevoo, late, older or other, when the figure is left out",
  leftOutReason: "Why the figure is left out, in words",
  study: "Short citation",
  citation: "Full citation",
  doi: "DOI, checked on Crossref",
  url: "Where the figure can be read",
  locator: "Table or figure in the study",
  note: "Anything a reader needs to weigh the figure",
};
