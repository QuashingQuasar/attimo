// LAB (round 5): one model of a variety profile that every profile layout
// renders. Each datapoint is a Tile with the same anatomy (icon, label, value,
// a visual, a caption, its sources), in a fixed order and group, so layouts
// differ in arrangement only. `rank` places the variety on each comparable
// scale among all fifteen, for the comparison strips.
import { VARIETIES, type Variety, type VarietySlug } from "./data";
import { labRange, RIPEN_MONTHS, MONTH_SHORT, fruitClass, fruitGrams, polyPct, POLY_MAX } from "./lab";
import { SLOTS, TABLE_LEVEL, type Item } from "./slots";
import { AREA, AREA_WORD, BLEND, POLL_GROUP, POLL_SRC, GROVE, AWARDS } from "./r7";
import type { VarietyContent } from "./types";
import { tx, tf, ordinal } from "./i18n";
import { numFor } from "./inline";

export type Vis =
  | { kind: "band"; from: number; to: number; ticks: string[] }   // from/to in % of the scale
  | { kind: "fill"; from: number; to: number; ticks: string[] }   // filled from 0; from→to is the spread
  | { kind: "steps"; labels: string[]; on: number[] }              // indices that are lit
  | { kind: "season"; months: number[]; on: [number, number] | null }
  | { kind: "list"; items: string[] }
  | { kind: "two"; a: { k: string; items: string[] | null }; b: { k: string; items: string[] | null } }
  | { kind: "text" }
  | { kind: "links"; items: { t: string; slug?: VarietySlug }[] }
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
  rank?: string;         // place among the varieties on a shared scale
  vis: Vis;
  sub?: string;
  src: string[];         // SOURCES keys
  /** Position on a 0–100 scale comparable across varieties, if the tile has one. */
  scale?: { at: number; span?: [number, number] };
  wide?: boolean;
  wideIf?: boolean;
}

export const GROUPS: { key: GroupKey; label: string; question: string }[] = [
  { key: "oil", label: "Oil", question: "What is the oil like?" },
  { key: "fruit", label: "Fruit", question: "When is it picked, and what does the fruit give?" },
  { key: "tree", label: "Tree", question: "How does the tree grow, and where?" },
];

const ATLAS_ORDER_SLUGS = () => VARIETIES.map((x) => x.slug);
const shortName = (slug: VarietySlug) => (slug === "nocellara" ? "Nocellara" : VARIETIES.find((x) => x.slug === slug)!.name);

/** What the oil is best for, in words that name the oil's use (the table-olive use has its own tile). */
export const OIL_USE: Record<string, string> = { finishing: "Finishing dishes", allround: "Everyday use", cooking: "Cooking" };

/** Canopy volume class at the World Olive Germplasm Bank of Córdoba (IOC catalogue, de la Rosa and Torres 2025): 1 low to 5 high.
 *  Córdoba lists Peranzana as "Bosana/Peranzana"; Moraiolo, Manaki and Galega are not in the measured set. */
export const CANOPY: Partial<Record<VarietySlug, 1 | 2 | 3 | 4 | 5>> = {
  coratina: 2, peranzana: 3, frantoio: 5, leccino: 5, nocellara: 2, picholine: 4, koroneiki: 3,
  kalamon: 3, picual: 3, arbequina: 3, hojiblanca: 3, chetoui: 2,
  // Round 9: Bjelica listed as Bianchera, Tsounati as Mastoidis; Oblica, Memecik, Arbosana and Cobrançosa are not in the set.
  bjelica: 3, cornicabra: 3, "picholine-marocaine": 3, chemlali: 3, tsounati: 3, carolea: 3, maurino: 4,
};
const CANOPY_WORD = { 1: "Small", 2: "Small to medium", 3: "Medium", 4: "Medium to large", 5: "Large" } as const;

export const SEASON_MONTHS = [9, 10, 11, 12, 13, 14];
const monthSpan = (m: [number, number] | null) => (m ? (m[0] === m[1] ? MONTH_SHORT[m[0]] : `${MONTH_SHORT[m[0]]} to ${MONTH_SHORT[m[1]]}`) : null);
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
  // A litre of olive oil weighs about 0.916 kg, so a yield of p% takes 0.916 / p kg of olives.
  const canopy = CANOPY[v.slug];
  const area = AREA[v.slug];
  const pg = POLL_GROUP[v.slug];
  const pollinators = pg ? ATLAS_ORDER_SLUGS().filter((x) => POLL_GROUP[x] && POLL_GROUP[x] !== pg) : [];
  const grove = GROVE[v.slug];
  const aw = AWARDS[v.slug];
  const blend = BLEND[v.slug];
  const atlasSlug = (n: string) => VARIETIES.find((x) => x.name === n || (x.slug === "nocellara" && n.startsWith("Nocellara")))?.slug;
  const oilUses = v.uses.filter((u) => u !== "table").map((u) => OIL_USE[u]);
  const kgL = kgPerLitre(sl.yield?.pct);

  const all: Tile[] = [
    {
      key: "poly", group: "oil", label: "Polyphenols", question: "How many polyphenols does the oil carry?", icon: "flask",
      value: range ? `${numFor(c.lang)(range.low)}–${numFor(c.lang)(range.high)}` : null, unit: "mg/kg",
      vis: { kind: "band", from: range ? polyPct(range.low) : 0, to: range ? polyPct(range.high) : 0, ticks: ["0", numFor(c.lang)(POLY_MAX / 2), numFor(c.lang)(POLY_MAX)] },
      sub: range ? (range.kind === "typical" ? "Typical range: 8 in 10 published lab results, by the Folin–Ciocalteu colour test" : "Lowest to highest published lab result, by the Folin–Ciocalteu colour test") : sl.extra?.v,
      src: uniq(sl.extra?.src ?? []),
      scale: range ? { at: (polyPct(range.low) + polyPct(range.high)) / 2, span: [polyPct(range.low), polyPct(range.high)] } : undefined,
      rank: rankLine(c.lang, v.slug, polyTop, true, "{place} highest typical range of {count} varieties", "{place} lowest typical range of {count} varieties"),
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
      value: t.notes.length ? t.notes.join(", ") : null, vis: { kind: "list", items: t.notes }, src: [],
    },
    {
      key: "uses", group: "oil", label: "Oil best for", question: "What is the oil best for?", icon: "bread-2",
      value: oilUses.length ? oilUses.join(", ") : null, vis: { kind: "list", items: oilUses }, src: [],
    },
    {
      key: "blend", group: "oil", label: "Blended with", question: "What is it blended with?", icon: "amphora-2",
      value: blend ? (blend.partners.length ? blend.partners.join(", ") : "Its protected oil is single-variety") : null,
      vis: blend && !blend.partners.length ? { kind: "text" } : { kind: "links", items: (blend?.partners ?? []).map((t) => ({ t, slug: atlasSlug(t) })) },
      sub: blend ? `Protected-origin oils (PDO) follow rules that name their varieties and the share of each. ${blend.rule}` : undefined, src: blend?.src ?? [],
    },
    {
      key: "awards", group: "oil", label: "Award-winning oils", question: "How often do its oils win awards?", icon: "lyre-2",
      value: aw ? String(aw.total) : null, unit: "oils since 2017",
      vis: { kind: "none" },
      sub: aw ? `Single-variety ${shortName(v.slug)} oils that won a medal at the New York International Olive Oil Competition (NYIOOC), the largest olive oil competition.${aw.gold ? ` ${aw.gold}% of them won Gold.` : ""} The count grows with the number of ${shortName(v.slug)} oils entered.` : undefined,
      src: aw ? ["nyiooc"] : [],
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
      key: "yield", group: "fruit", label: "Olives per litre of oil", question: "How many olives make a litre of oil?", icon: "caraf-2",
      value: kgL ? (kgL[0] === kgL[1] ? `About ${kgL[0]} kg` : `${kgL[1]}–${kgL[0]} kg`) : null,
      vis: { kind: "fill", from: kgL ? (Math.min(...kgL) / 8) * 100 : 0, to: kgL ? (Math.max(...kgL) / 8) * 100 : 0, ticks: ["0", "2", "4", "6", "8 kg"] },
      sub: sl.yield?.pct ? `The oil is ${sl.yield.pct[0] === sl.yield.pct[1] ? `about ${sl.yield.pct[0]}%` : `${sl.yield.pct[0]}–${sl.yield.pct[1]}%`} of the olives' weight` : undefined,
      src: sl.yield?.src ?? [],
      scale: kgL ? { at: (((kgL[0] + kgL[1]) / 2) / 8) * 100 } : undefined,
      rank: rankLine(c.lang, v.slug, kgMid, false, "{place} most oil per kilo of {count} varieties with a published yield", "{place} least oil per kilo of {count} varieties with a published yield"),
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
      value: canopy ? CANOPY_WORD[canopy] : null,
      vis: { kind: "steps", labels: ["Small", "", "Medium", "", "Large"], on: canopy ? [canopy - 1] : [] },
      sub: "Canopy size 4 years after planting, unpruned, in the world olive collection at Córdoba",
      src: canopy ? ["ioc-vigour-cordoba"] : [],
      scale: canopy ? { at: ((canopy - 1) / 4) * 100 } : undefined,
    },
    {
      key: "crops", group: "fruit", label: "Crops", question: "How does the tree crop?", icon: "basket-2",
      value: sl.tree?.v ?? null, vis: { kind: "text" },
      src: sl.tree?.src ?? [],
    },
    {
      key: "grove", group: "tree", label: "Grove type", question: "What kind of grove is it grown in?", icon: "branch-2",
      value: grove?.v ?? null, vis: { kind: "text" }, src: grove?.src ?? [],
    },
    {
      key: "pollination", group: "tree", label: "Pollinates well with", question: "Which varieties pollinate it?", icon: "lady-2",
      value: pollinators.length ? pollinators.map(shortName).join(", ") : null,
      vis: { kind: "links", items: pollinators.map((x) => ({ t: shortName(x), slug: x })) },
      sub: `Olive varieties fall into two pollination groups. ${shortName(v.slug)} sets fruit with pollen from the other group, which holds these atlas varieties.`,
      src: pg ? POLL_SRC : [],
    },
    {
      key: "area", group: "tree", label: "Rarity", question: "How rare is it?", icon: "column-2",
      value: area ? AREA_WORD[area.cls] : null,
      vis: { kind: "steps", labels: ["Rare", "Regional", "Widely planted", "Most planted"], on: area ? [4 - area.cls] : [] },
      sub: area?.fig, src: area?.src ?? [],
      scale: area ? { at: ((4 - area.cls) / 3) * 100 } : undefined,
    },
    {
      key: "where", group: "tree", label: "Where it grows", question: "Where is it grown?", icon: "amphora-2",
      value: sl.grownIn?.v ?? sl.area?.v ?? null, vis: { kind: "text" },
      sub: sl.area && sl.grownIn && !area ? sl.area.v : undefined,
      src: uniq([...(sl.grownIn?.src ?? []), ...(!area ? sl.area?.src ?? [] : [])]),
    },
    {
      key: "pests", group: "tree", label: "Pests and climate", question: "What does it stand up to, and what harms it?", icon: "column-2",
      value: sl.tolerates || sl.vulnerable ? "" : null,
      vis: { kind: "two", a: { k: "Tolerates", items: items(sl.tolerates) }, b: { k: "Vulnerable to", items: items(sl.vulnerable) } },
      src: uniq([...srcOf(sl.tolerates), ...srcOf(sl.vulnerable)]),
    },
  ];
  // Unpublished datapoints are left out, never shown as gaps.
  return all.filter((x) => x.value !== null).map((x) => trTile(c.lang, x));
}

const NUMERIC = /^[\d\s.,–~%-]*$/;
/** Every word on a tile in the page's language; numbers, ticks and the templated rank stay as made. */
function trTile(lang: string, x: Tile): Tile {
  const T = (s: string) => (NUMERIC.test(s) ? s : tx(lang, s));
  const vis: Vis =
    x.vis.kind === "steps" ? { ...x.vis, labels: x.vis.labels.map(T) }
    : x.vis.kind === "list" ? { ...x.vis, items: x.vis.items.map(T) }
    : x.vis.kind === "two" ? { ...x.vis, a: { k: T(x.vis.a.k), items: x.vis.a.items?.map(T) ?? null }, b: { k: T(x.vis.b.k), items: x.vis.b.items?.map(T) ?? null } }
    : x.vis.kind === "links" ? { ...x.vis, items: x.vis.items.map((it) => ({ ...it, t: T(it.t) })) }
    : x.vis.kind === "season" ? x.vis
    : x.vis;
  return { ...x, label: T(x.label), question: T(x.question), value: x.value ? T(x.value) : x.value, unit: x.unit ? T(x.unit) : x.unit, sub: x.sub ? T(x.sub) : x.sub, vis };
}

/** Kilograms of olives per litre of oil, rounded to the half kilo: [at the low yield, at the high yield]. */
export function kgPerLitre(pct?: [number, number]): [number, number] | null {
  if (!pct) return null;
  const r = (p: number) => Math.round((91.6 / p) * 2) / 2;
  return [r(pct[0]), r(pct[1])];
}

const MONTH_LONG: Record<number, string> = { 9: "September", 10: "October", 11: "November", 12: "December", 13: "January", 14: "February" };

const ORD = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"}`;
// Ranks only compare figures from the same lab method: Folin–Ciocalteu. Every range in
// lab.ts is Folin, so every variety with a range gets a rank.
const NOT_FOLIN = new Set<VarietySlug>([]);
// Rank on the top of the typical range, so single outlying oils do not move a variety;
// varieties with only a lowest-to-highest range have no typical top and take no rank.
const polyTop = (slug: VarietySlug) => { const r = labRange(slug); return r && r.kind === "typical" && !NOT_FOLIN.has(slug) ? r.high : null; };
const kgMid = (slug: VarietySlug) => { const k = kgPerLitre(SLOTS[slug].yield?.pct); return k ? (k[0] + k[1]) / 2 : null; };
/** "4th highest of 15 varieties": the variety's place on a scale every variety shares. */
function rankLine(lang: string, slug: VarietySlug, val: (s: VarietySlug) => number | null, desc: boolean, top: string, bottom: string) {
  const all = VARIETIES.map((x) => ({ s: x.slug, v: val(x.slug) })).filter((x): x is { s: VarietySlug; v: number } => x.v !== null);
  const me = all.find((x) => x.s === slug);
  if (!me || all.length < 5) return undefined;
  const place = 1 + all.filter((x) => (desc ? x.v > me.v : x.v < me.v)).length;
  const fromEnd = all.length + 1 - place;
  const [n, tpl] = place <= fromEnd ? [place, top] : [fromEnd, bottom];
  // "{place}" is "The" for first place and "The 3rd" otherwise; each is its own phrase so languages can inflect.
  const lead = n === 1 ? tx(lang, "The") : tf(lang, "The {ord}", { ord: ordinal(lang, n) });
  return tf(lang, tpl, { place: lead, count: all.length }).replace(/^\s+/, "");
}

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
  if (range) out.push(tf(c.lang, range.kind === "typical" ? "8 in 10 published oils carry {low} to {high} mg/kg of polyphenols." : "It carries {low} to {high} mg/kg of polyphenols.", { low: numFor(c.lang)(range.low), high: numFor(c.lang)(range.high) }));
  if (months) {
    const when = months[0] === months[1] ? `in ${MONTH_LONG[months[0]]}` : `from ${MONTH_LONG[months[0]]} to ${MONTH_LONG[months[1]]}`;
    out.push(grams ? `The olives are picked ${when} and weigh ${grams.replace(/^Under/, "under").replace(/ g$/, " grams")} each.` : `The olives are picked ${when}.`);
  }
  const kg = kgPerLitre(sl.yield?.pct);
  if (kg) out.push(`A litre of oil takes ${kg[0] === kg[1] ? `about ${kg[0]}` : `${kg[1]} to ${kg[0]}`} kg of olives.`);
  if (sl.table?.level === 2) out.push(`${name} is also cured as a table olive.`);
  if (sl.table?.level === 3) out.push("Most of the crop is cured as table olives.");
  const polyLine = range ? 1 : -1;
  return out.map((x, k) => (k === polyLine ? x : tx(c.lang, x)));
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
