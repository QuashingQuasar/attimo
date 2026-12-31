// LAB (round 3, 21 Dec 2026): data the shortlisted atlas directions show on
// every card. Lives beside the production atlas until Gilles picks a
// direction; the chosen one moves into data.ts / specimen.ts.
//
// Every card shows the same three kinds of figure:
//   polyphenols  a published low–high range in mg/kg (never a lone average)
//   ripening     the months the fruit ripens in its home region
//   fruit        the fruit's weight in grams
import type { VarietySlug } from "./data";
import { FRUIT } from "./specimen";

/** low–high is what every card shows. kind "typical": the middle 80% of the
 *  counted figures (8 or more, from 3 or more studies). kind "span": too few
 *  figures for that, so low–high is the lowest to the highest. min and max are
 *  the lowest and highest counted figure; n and studies count them. */
export interface LabRange { low: number; high: number; kind: "typical" | "span"; min: number; max: number; n: number; studies: number }

/** Polyphenols, mg/kg, one rule for every variety (Gilles, 21 Dec 2026).
 *  A figure counts when it is a printed Folin–Ciocalteu total on an extra virgin
 *  oil from fruit at ripeness index 3 or below, made in a mill. Figures with no
 *  ripeness stated count. NMR and chromatography sums never count. The evidence
 *  is in ./evidence/polyphenols.*.json; this block is written by
 *  scripts/variety-ranges.py --write and checked by scripts/check-variety-evidence.py.
 *  Kalamon, Manaki and Tsounati have no counted figure, so they show no range. */
const EXTRA_RANGES: Partial<Record<VarietySlug, LabRange>> = {
  coratina: { low: 300, high: 1170, kind: "typical", min: 245, max: 1726, n: 17, studies: 9 },
  peranzana: { low: 206, high: 655, kind: "span", min: 206, max: 655, n: 3, studies: 1 },
  frantoio: { low: 160, high: 480, kind: "typical", min: 95, max: 715, n: 19, studies: 9 },
  leccino: { low: 210, high: 660, kind: "typical", min: 200, max: 728, n: 16, studies: 7 },
  moraiolo: { low: 270, high: 632, kind: "span", min: 270, max: 632, n: 4, studies: 2 },
  nocellara: { low: 140, high: 470, kind: "typical", min: 64, max: 581, n: 11, studies: 4 },
  carolea: { low: 230, high: 460, kind: "typical", min: 181, max: 716, n: 12, studies: 3 },
  maurino: { low: 259, high: 633, kind: "span", min: 259, max: 633, n: 4, studies: 2 },
  taggiasca: { low: 230, high: 381, kind: "span", min: 230, max: 381, n: 4, studies: 2 },
  picholine: { low: 93, high: 370, kind: "span", min: 93, max: 370, n: 3, studies: 3 },
  "picholine-marocaine": { low: 260, high: 849, kind: "span", min: 260, max: 849, n: 6, studies: 5 },
  koroneiki: { low: 90, high: 500, kind: "typical", min: 39, max: 718, n: 38, studies: 18 },
  picual: { low: 200, high: 890, kind: "typical", min: 106, max: 1694, n: 20, studies: 11 },
  arbequina: { low: 80, high: 350, kind: "typical", min: 36, max: 443, n: 64, studies: 24 },
  arbosana: { low: 110, high: 420, kind: "span", min: 110, max: 420, n: 2, studies: 1 },
  hojiblanca: { low: 367, high: 440, kind: "span", min: 367, max: 440, n: 5, studies: 2 },
  cornicabra: { low: 121, high: 614, kind: "span", min: 121, max: 614, n: 7, studies: 4 },
  chetoui: { low: 540, high: 1260, kind: "typical", min: 159, max: 1302, n: 20, studies: 7 },
  galega: { low: 170, high: 710, kind: "typical", min: 108, max: 810, n: 9, studies: 4 },
  cobrancosa: { low: 210, high: 1380, kind: "typical", min: 144, max: 1720, n: 23, studies: 10 },
  chemlali: { low: 100, high: 730, kind: "typical", min: 42, max: 890, n: 17, studies: 8 },
  bjelica: { low: 310, high: 1500, kind: "typical", min: 207, max: 1589, n: 18, studies: 7 },
  oblica: { low: 185, high: 791, kind: "span", min: 185, max: 791, n: 5, studies: 5 },
  memecik: { low: 80, high: 250, kind: "typical", min: 16, max: 615, n: 63, studies: 8 },
};

export function labRange(slug: VarietySlug): LabRange | null {
  return EXTRA_RANGES[slug] ?? null;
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
  // Round 9 (new-varieties-r9-*.md): Bjelica IOC and ZRS 2019 (now from mid-October);
  // Oblica Brač PDO; Memecik IOC; Picholine marocaine Bouymajane 2020 labels;
  // Cobrançosa Teixeira and Ferro 2020; Chemlali Guerfel 2012 and IOC; Tsounati Selino
  // PDO (late December into April; shown to February); Carolea Lametia PDO; Maurino
  // Proietti 2015 and Famiani 2002. Cornicabra and Arbosana: no months published.
  bjelica: [10, 12], oblica: [9, 11], memecik: [11, 12], cornicabra: null, arbosana: null,
  "picholine-marocaine": [10, 12], cobrancosa: [10, 12], chemlali: [10, 12], tsounati: [12, 14],
  carolea: [11, 12], maurino: [10, 11],
  taggiasca: [11, 14], // Italia.it, November to February
};
export const SEASON = [9, 10, 11, 12, 13, 14];
export const MONTH_SHORT: Record<number, string> = { 9: "Sep", 10: "Oct", 11: "Nov", 12: "Dec", 13: "Jan", 14: "Feb" };
export const monthSpan = (slug: VarietySlug) => {
  const m = RIPEN_MONTHS[slug];
  return m ? (m[0] === m[1] ? MONTH_SHORT[m[0]] : `${MONTH_SHORT[m[0]]}–${MONTH_SHORT[m[1]]}`) : null;
};

/** Fruit weight in grams, from the IOC World Catalogue's weight class. */
const GRAMS: Record<1 | 2 | 3, string> = { 1: "Under 2 g", 2: "2–4 g", 3: "4–6 g" };
// Moraiolo: Umbria register, "Peso: Basso (< 2 g)". Manaki: medium class in
// the Athens university notes and the OLEA databank (ripening-fruit-r3.md).
const EXTRA_FRUIT: Partial<Record<VarietySlug, 1 | 2 | 3>> = { moraiolo: 1, manaki: 2 };
export const fruitClass = (slug: VarietySlug) => EXTRA_FRUIT[slug] ?? FRUIT[slug];
export const fruitGrams = (slug: VarietySlug) => {
  const f = fruitClass(slug);
  return f ? GRAMS[f] : null;
};

/** The polyphenol scale every card and map lens shares: 0 to 1,000 mg/kg. */
export const POLY_MAX = 1800;
export const polyPct = (x: number) => Math.min(100, (x / POLY_MAX) * 100);
