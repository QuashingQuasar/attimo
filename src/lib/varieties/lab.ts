// LAB (round 3, 21 Dec 2026): data the shortlisted atlas directions show on
// every card. Lives beside the production atlas until Gilles picks a
// direction; the chosen one moves into data.ts / specimen.ts.
//
// Every card shows the same three kinds of figure:
//   polyphenols  a published low–high range in mg/kg (never a lone average)
//   ripening     the months the fruit ripens in its home region
//   fruit        the fruit's weight in grams
import { VARIETIES, type VarietySlug } from "./data";
import { FRUIT } from "./specimen";

export interface LabRange { low: number; high: number; note?: string }

/** Low–high polyphenols, mg/kg. From data.ts where it holds a full range; the
 *  rest are filled from the round-3 research (side-session note
 *  polyphenol-ranges-r3.md). null: no published range found yet. */
const EXTRA_RANGES: Partial<Record<VarietySlug, LabRange>> = {
  picholine: { low: 60, high: 380, note: "Lowest to highest yearly figure for Picholine oils over five harvests, 2013 to 2017, by Folin–Ciocalteu (Liu et al. 2021, trees grown in China; low confidence)." },
  galega: { low: 140, high: 1180, note: "Lowest to highest Galega Vulgar oil across three Portuguese regions, 2022 harvest, by Folin–Ciocalteu (Rocha et al. 2026)." },
  koroneiki: { low: 160, high: 610, note: "Lowest to highest Koroneiki oil over three seasons, by Folin–Ciocalteu (Polari et al. 2021); Greek, Moroccan and Tunisian figures fall inside." },
  kalamon: { low: 66, high: 1112, note: "Middle two-thirds of 29 Kalamon oils (average 589, plus or minus one standard deviation), by NMR, which counts specific polyphenols only (ARISTOIL)." },
  manaki: { low: 36, high: 443, note: "Middle two-thirds of 222 Manaki oils (average 240, plus or minus one standard deviation), by NMR, which counts specific polyphenols only (ARISTOIL)." },
  picual: { low: 295, high: 800, note: "Lowest to highest Picual figure across studies by Folin–Ciocalteu, from Gharby 2016 to de Torres 2024 (Jaén, 2021 harvest)." },
  arbequina: { low: 67, high: 406, note: "Lowest to highest Arbequina oil by Folin–Ciocalteu (Polari et al. 2021); figures from Spain and Morocco fall inside." },
  hojiblanca: { low: 150, high: 820, note: "Lowest to highest Hojiblanca oil by Folin–Ciocalteu (Beltrán et al. 2005; provisional until the full paper is checked)." },
  chetoui: { low: 130, high: 820, note: "Lowest to highest Chétoui oil along an altitude gradient in Tunisia (Ouni et al. 2012); method not named in the summary." },
};

export function labRange(slug: VarietySlug): LabRange | null {
  if (EXTRA_RANGES[slug]) return EXTRA_RANGES[slug]!;
  const r = VARIETIES.find((v) => v.slug === slug)!.polyphenols;
  return r && r.low !== undefined && r.high !== undefined ? { low: r.low, high: r.high } : null;
}

/** Harvest months in the home region, as [first, last] with September = 9,
 *  January = 13 and February = 14. From the round-3 research
 *  (side-session note ripening-fruit-r3.md, with source and confidence per row):
 *  moraiolo   Umbria register of native varieties, sheet 9
 *  koroneiki  Agricultural University of Athens, cultivar lecture notes
 *  kalamon    same
 *  manaki     same (a protected-origin spec gives Nov–Feb; conflict noted)
 *  picholine  GRAB (Gard)
 *  galega     Ferro et al. 2020, Applied Sciences 10:3930
 *  arbequina  IRTA 2023 (Catalonia)
 *  picual     Asoliva
 *  hojiblanca Asoliva
 *  peranzana  Veneziani et al. 2021 (one season, low confidence)
 *  coratina   Terra di Bari DOP rules art. 4.7; University of Bari (best mid to late Nov)
 *  frantoio   Famiani et al. 2002, Acta Hort. 586:671; Regione Toscana 2024 bulletin
 *  leccino    Regione Toscana 2024; Famiani 2002; Lazzerini & Domenici 2017
 *  nocellara  Valle del Belice DOP rules art. 5 (oil: October to December)
 *  chetoui    Ben Youssef et al. 2012, Plant Prod. Sci. 15:228; Dbara et al. 2016
 *  null: still being researched. */
export const RIPEN_MONTHS: Record<VarietySlug, [number, number] | null> = {
  coratina: [11, 12], peranzana: [10, 11], frantoio: [11, 11], leccino: [10, 11], moraiolo: [10, 12], nocellara: [10, 12],
  picholine: [12, 13], koroneiki: [11, 14], manaki: [10, 12], kalamon: [11, 11], picual: [11, 12], arbequina: [11, 12],
  hojiblanca: [11, 12], chetoui: [11, 12], galega: [10, 11],
};
export const SEASON = [9, 10, 11, 12, 13, 14];
export const MONTH_SHORT: Record<number, string> = { 9: "Sep", 10: "Oct", 11: "Nov", 12: "Dec", 13: "Jan", 14: "Feb" };
export const monthSpan = (slug: VarietySlug) => {
  const m = RIPEN_MONTHS[slug];
  return m ? (m[0] === m[1] ? MONTH_SHORT[m[0]] : `${MONTH_SHORT[m[0]]}–${MONTH_SHORT[m[1]]}`) : null;
};

/** Fruit weight in grams, from the IOC World Catalogue's weight class. */
const GRAMS: Record<1 | 2 | 3, string> = { 1: "under 2 g", 2: "2–4 g", 3: "4–6 g" };
// Moraiolo: Umbria register, "Peso: Basso (< 2 g)". Manaki: medium class in
// the Athens university notes and the OLEA databank (ripening-fruit-r3.md).
const EXTRA_FRUIT: Partial<Record<VarietySlug, 1 | 2 | 3>> = { moraiolo: 1, manaki: 2 };
export const fruitClass = (slug: VarietySlug) => EXTRA_FRUIT[slug] ?? FRUIT[slug];
export const fruitGrams = (slug: VarietySlug) => {
  const f = fruitClass(slug);
  return f ? GRAMS[f] : null;
};

/** The polyphenol scale every card and map lens shares: 0 to 1,000 mg/kg. */
export const POLY_MAX = 1000;
export const polyPct = (x: number) => Math.min(100, (x / POLY_MAX) * 100);
