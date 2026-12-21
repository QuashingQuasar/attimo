// LAB (round 5): one model of a variety profile that every profile layout
// renders. Each datapoint is a Tile with the same anatomy (icon, label, value,
// a visual, a caption, its sources), in a fixed order and group, so layouts
// differ in arrangement only. `rank` places the variety on each comparable
// scale among all fifteen, for the comparison strips.
import { VARIETIES, type Variety, type VarietySlug } from "./data";
import { labRange, RIPEN_MONTHS, MONTH_SHORT, fruitClass, fruitGrams, polyPct } from "./lab";
import { SLOTS, TABLE_LEVEL, type Item } from "./slots";
import type { VarietyContent } from "./types";

export type Vis =
  | { kind: "band"; from: number; to: number; ticks: string[] }   // from/to in % of the scale
  | { kind: "fill"; from: number; to: number; ticks: string[] }   // filled from 0; from→to is the spread
  | { kind: "steps"; labels: string[]; on: number[] }              // indices that are lit
  | { kind: "season"; months: number[]; on: [number, number] | null }
  | { kind: "list"; items: string[] }
  | { kind: "two"; a: { k: string; items: string[] | null }; b: { k: string; items: string[] | null } }
  | { kind: "none" };

export type GroupKey = "oil" | "fruit" | "tree";
export interface Tile {
  key: string;
  group: GroupKey;
  label: string;
  question: string;      // the reader's question this tile answers (for question-led layouts)
  icon: string;
  value: string | null;  // null: not published
  unit?: string;         // set smaller after the value
  vis: Vis;
  sub?: string;
  src: string[];         // SOURCES keys
  /** Position on a 0–100 scale comparable across varieties, if the tile has one. */
  scale?: { at: number; span?: [number, number] };
  wide?: boolean;
  wideIf?: boolean;
}

export const GROUPS: { key: GroupKey; label: string; question: string }[] = [
  { key: "oil", label: "The oil", question: "What is the oil like?" },
  { key: "fruit", label: "The fruit", question: "When is it picked, and what does the fruit give?" },
  { key: "tree", label: "The tree", question: "How does the tree grow, and where?" },
];

export const SEASON_MONTHS = [9, 10, 11, 12, 13, 14];
const monthSpan = (m: [number, number] | null) => (m ? (m[0] === m[1] ? MONTH_SHORT[m[0]] : `${MONTH_SHORT[m[0]]} to ${MONTH_SHORT[m[1]]}`) : null);
const SIZE_WORD = (v: number) => (v <= 1 ? "Small" : v < 2 ? "Small to medium" : v === 2 ? "Medium" : v < 3 ? "Medium to large" : "Large");
const num = (n: number) => n.toLocaleString("en-GB");

export function tilesFor(v: Variety, c: VarietyContent): Tile[] {
  const t = c.varieties[v.slug];
  const sl = SLOTS[v.slug];
  const range = labRange(v.slug);
  const months = RIPEN_MONTHS[v.slug];
  const fc = fruitClass(v.slug);
  const grams = fruitGrams(v.slug);
  const items = (xs: Item[] | null) => (xs ? xs.map((x) => x.t) : null);
  const srcOf = (xs: Item[] | null) => (xs ?? []).flatMap((x) => x.src ?? []);
  const uniq = (xs: string[]) => [...new Set(xs)];
  const yieldPlain = sl.yield && /^(About )?[\d–]+% of the fruit.s weight$/.test(sl.yield.v);

  const all: Tile[] = [
    {
      key: "poly", group: "oil", label: "Polyphenols", question: "How many polyphenols does the oil carry?", icon: "flask",
      value: range ? `${num(range.low)}–${num(range.high)}` : null, unit: "mg/kg",
      vis: { kind: "band", from: range ? polyPct(range.low) : 0, to: range ? polyPct(range.high) : 0, ticks: ["0", "500", "1,000"] },
      sub: sl.extra?.v,
      src: uniq([...(range?.note ? [] : v.polyphenols ? [v.polyphenols.source] : []), ...(sl.extra?.src ?? [])]),
      scale: range ? { at: (polyPct(range.low) + polyPct(range.high)) / 2, span: [polyPct(range.low), polyPct(range.high)] } : undefined,
      wide: false,
    },
    {
      key: "intensity", group: "oil", label: "Intensity", question: "How bitter and peppery is it?", icon: "olive",
      value: c.intensity[v.intensity],
      vis: { kind: "steps", labels: ["Light", "Medium", "Intense"], on: [0, 1, 2].filter((i) => i < v.intensity) },
      sub: "Bitterness and pepper of early-harvest oil, on the three tasting grades of the International Olive Council",
      src: [],
      scale: { at: ((v.intensity - 1) / 2) * 100 },
    },
    {
      key: "tastes", group: "oil", label: "Tastes of", question: "What does it taste of?", icon: "lady-2",
      value: t.notes.join(", "), vis: { kind: "list", items: t.notes }, src: [],
    },
    {
      key: "uses", group: "oil", label: "Best for", question: "What is it best for?", icon: "bread-2",
      value: v.uses.map((u) => c.uses[u]).join(", "), vis: { kind: "list", items: v.uses.map((u) => c.uses[u]) }, src: [],
    },
    {
      key: "harvest", group: "fruit", label: "Harvest", question: "When is it harvested?", icon: "sun-2",
      value: monthSpan(months),
      vis: { kind: "season", months: SEASON_MONTHS, on: months },
      sub: sl.ripening ? `Ripening: ${sl.ripening.v.charAt(0).toLowerCase()}${sl.ripening.v.slice(1)}` : undefined,
      src: sl.ripening?.src ?? [],
      scale: months ? { at: (((months[0] + months[1]) / 2 - 9) / 5) * 100, span: [((months[0] - 9) / 6) * 100, ((months[1] - 8) / 6) * 100] } : undefined,
    },
    {
      key: "fruit", group: "fruit", label: "Olive weight", question: "How big are the olives?", icon: "basket-2",
      value: grams, unit: "per olive",
      vis: { kind: "band", from: fc ? ((fc - 1) / 3) * 100 : 0, to: fc ? (fc / 3) * 100 : 0, ticks: ["0", "2", "4", "6 g"] },
      src: [],
      scale: fc ? { at: ((fc - 0.5) / 3) * 100, span: [((fc - 1) / 3) * 100, (fc / 3) * 100] } : undefined,
    },
    {
      key: "yield", group: "fruit", label: "Oil yield", question: "How much oil does the fruit give?", icon: "caraf-2",
      value: sl.yield ? (sl.yield.pct ? `${sl.yield.pct[0] === sl.yield.pct[1] ? `About ${sl.yield.pct[0]}` : `${sl.yield.pct[0]}–${sl.yield.pct[1]}`}%` : sl.yield.v.split(/[;,]/)[0]) : null,
      unit: sl.yield?.pct ? "of the olive's weight" : undefined,
      vis: { kind: "fill", from: sl.yield?.pct ? (sl.yield.pct[0] / 30) * 100 : 0, to: sl.yield?.pct ? (sl.yield.pct[1] / 30) * 100 : 0, ticks: ["0", "10", "20", "30%"] },
      sub: sl.yield && !yieldPlain && sl.yield.v.split(/[;,]/)[0] !== sl.yield.v ? `${sl.yield.v.charAt(0).toUpperCase()}${sl.yield.v.slice(1)}`.replace(/the fruit's weight/, "the olive's weight") : undefined,
      src: sl.yield?.src ?? [],
      scale: sl.yield?.pct ? { at: (((sl.yield.pct[0] + sl.yield.pct[1]) / 2) / 30) * 100, span: [(sl.yield.pct[0] / 30) * 100, (sl.yield.pct[1] / 30) * 100] } : undefined,
    },
    {
      key: "table", group: "fruit", label: "Table olive", question: "Is it also eaten as a table olive?", icon: "mortar",
      value: sl.table ? TABLE_LEVEL[sl.table.level] : null,
      vis: { kind: "steps", labels: ["Oil only", "Oil and table", "Mainly table"], on: sl.table ? [sl.table.level - 1] : [] },
      sub: sl.table && sl.table.v !== "Grown for oil" ? sl.table.v : undefined,
      src: sl.table?.src ?? [],
      scale: sl.table ? { at: ((sl.table.level - 1) / 2) * 100 } : undefined,
    },
    {
      key: "tree", group: "tree", label: "Tree size", question: "How big does the tree grow?", icon: "branch-2",
      value: sl.tree?.vigour ? SIZE_WORD(sl.tree.vigour) : null,
      vis: { kind: "steps", labels: ["Small", "Medium", "Large"], on: sl.tree?.vigour ? [0, 1, 2].filter((i) => Math.abs(sl.tree!.vigour! - (i + 1)) < 1) : [] },
      sub: sl.tree?.v, src: sl.tree?.src ?? [],
      scale: sl.tree?.vigour ? { at: ((sl.tree.vigour - 1) / 2) * 100 } : undefined,
    },
    {
      key: "pests", group: "tree", label: "Pests and climate", question: "What does it stand up to, and what harms it?", icon: "column-2",
      value: sl.tolerates || sl.vulnerable ? "" : null,
      vis: { kind: "two", a: { k: "Tolerates", items: items(sl.tolerates) }, b: { k: "Vulnerable to", items: items(sl.vulnerable) } },
      wideIf: !!(sl.tolerates && sl.vulnerable),
      src: uniq([...srcOf(sl.tolerates), ...srcOf(sl.vulnerable)]),
    },
    {
      key: "where", group: "tree", label: "Where it grows", question: "Where is it grown?", icon: "amphora-2",
      value: sl.area?.v ?? sl.grownIn?.v ?? null, vis: { kind: "none" },
      sub: sl.area && sl.grownIn ? sl.grownIn.v : undefined,
      src: uniq([...(sl.area?.src ?? []), ...(sl.grownIn?.src ?? [])]),
    },
  ];
  // Unpublished datapoints are left out, never shown as gaps.
  return all.filter((x) => x.value !== null).map((x) => (x.wideIf ? { ...x, wide: true } : x));
}

const MONTH_LONG: Record<number, string> = { 9: "September", 10: "October", 11: "November", 12: "December", 13: "January", 14: "February" };

/** A plain summary of the datapoints, for the top of the profile. */
export function summaryFor(v: Variety, c: VarietyContent): string[] {
  const sl = SLOTS[v.slug];
  const range = labRange(v.slug);
  const months = RIPEN_MONTHS[v.slug];
  const grams = fruitGrams(v.slug);
  const name = v.slug === "nocellara" ? "Nocellara del Belice" : v.name;
  const out: string[] = [];
  const taste = ({ 1: "mild", 2: "medium", 3: "strong" } as const)[v.intensity];
  out.push(`${name} oil has ${taste} bitterness and pepper.`);
  if (range) out.push(`It carries ${num(range.low)} to ${num(range.high)} mg/kg of polyphenols.`);
  if (months) {
    const when = months[0] === months[1] ? `in ${MONTH_LONG[months[0]]}` : `from ${MONTH_LONG[months[0]]} to ${MONTH_LONG[months[1]]}`;
    out.push(grams ? `The olives are picked ${when} and weigh ${grams.replace(/^Under/, "under").replace(/ g$/, " grams")} each.` : `The olives are picked ${when}.`);
  }
  if (sl.yield?.pct) out.push(`They give ${sl.yield.pct[0] === sl.yield.pct[1] ? `about ${sl.yield.pct[0]}%` : `${sl.yield.pct[0]} to ${sl.yield.pct[1]}%`} of their weight in oil.`);
  if (sl.table?.level === 2) out.push("They are also cured as table olives.");
  if (sl.table?.level === 3) out.push("Most of the crop is cured as table olives.");
  return out;
}

/** Every variety's position on each comparable tile, for comparison strips. */
export function scalesAll(c: VarietyContent) {
  const out: Record<string, { slug: VarietySlug; name: string; at: number }[]> = {};
  for (const v of VARIETIES) for (const tile of tilesFor(v, c)) {
    if (!tile.scale) continue;
    (out[tile.key] ??= []).push({ slug: v.slug, name: v.slug === "nocellara" ? "Nocellara" : v.name, at: tile.scale.at });
  }
  return out;
}
