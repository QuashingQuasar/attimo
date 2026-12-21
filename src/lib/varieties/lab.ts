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

export interface LabRange { low: number; high: number; note?: string; src?: string[] }

/** Low–high polyphenols, mg/kg, one rule for every variety (Gilles, 21 Dec 2026):
 *  Folin–Ciocalteu only, extra virgin oils only, and figures from fruit known to
 *  be late (ripeness index above 3, or described as ripe or black) left out.
 *  Figures with no ripeness stated stay in. NMR and chromatography sums never
 *  enter a range. Kalamon, Manaki and Tsounati have NMR figures only, so they
 *  show no range until a Folin figure is found. Sources: side-session notes
 *  polyphenol-ranges-r3.md and new-varieties-r9-*.md. */
const DB = (name: string) => `Lowest to highest ${name} oil in the Italian database of single-variety oils, 2022 to 2026 editions, by Folin–Ciocalteu.`;
const EXTRA_RANGES: Partial<Record<VarietySlug, LabRange>> = {
  coratina: { low: 245, high: 1726, note: "Coratina oils in the Italian database of single-variety oils (332 to 809) and lab-milled oils from Coratina trees in Pakistan (245) and southern Brazil (1,726), by Folin–Ciocalteu.", src: ["olimono-coratina", "rizwan2019", "bruscatto2017"] },
  peranzana: { low: 206, high: 655, note: DB("Peranzana"), src: ["olimono-peranzana"] },
  frantoio: { low: 157, high: 715, note: DB("Frantoio"), src: ["olimono-frantoio"] },
  leccino: { low: 200, high: 728, note: "Leccino oils in the Italian database of single-variety oils (217 to 728) and a mid-October harvest in Istria (200), by Folin–Ciocalteu.", src: ["olimono-leccino", "koprivnjak2012"] },
  moraiolo: { low: 270, high: 632, note: DB("Moraiolo"), src: ["olimono-moraiolo"] },
  nocellara: { low: 136, high: 581, note: DB("Nocellara del Belice"), src: ["olimono-nocellara"] },
  carolea: { low: 218, high: 716, note: "Carolea oils in the Italian database of single-variety oils, 2022 to 2026 editions (218 to 393), and an oil from a November harvest in Calabria (716), by Folin–Ciocalteu.", src: ["olimono-carolea", "piscopo2018"] },
  maurino: { low: 259, high: 633, note: "Maurino oils in the Italian database of single-variety oils (275 to 633) and lab-milled oils from Maurino trees in Pakistan (259), by Folin–Ciocalteu.", src: ["olimono-maurino", "rizwan2019"] },
  picholine: { low: 60, high: 380, note: "Lowest to highest yearly figure for Picholine oils over five harvests, 2013 to 2017, by Folin–Ciocalteu, from trees grown in China (low confidence).", src: ["liu2021"] },
  "picholine-marocaine": { low: 260, high: 329, note: "Average figures for 30 oils from four towns around Fès and Meknès, 2021 and 2022 harvests, by Folin–Ciocalteu.", src: ["bechar2024"] },
  koroneiki: { low: 157, high: 609, note: "Lowest to highest Koroneiki oil over three seasons of harvest dates in a Californian hedgerow grove, by Folin–Ciocalteu. Greek, Moroccan and Tunisian figures fall inside.", src: ["polari2021"] },
  picual: { low: 295, high: 800, note: "Lowest to highest Picual figure across studies by Folin–Ciocalteu, from a Moroccan oil (295) to lab oils from Jaén, 2021 harvest (800).", src: ["gharby2016", "detorres2024"] },
  arbequina: { low: 67, high: 406, note: "Lowest to highest Arbequina oil over three seasons of harvest dates in a Californian hedgerow grove, by Folin–Ciocalteu. Spanish and Moroccan figures fall inside.", src: ["polari2021"] },
  arbosana: { low: 110, high: 420, note: "Lowest to highest Arbosana oil over three seasons of harvest dates in a Californian hedgerow grove, by Folin–Ciocalteu.", src: ["polari2021"] },
  hojiblanca: { low: 367, high: 405, note: "Hojiblanca oils from Estepa over two harvests, by Folin–Ciocalteu.", src: ["borges2019"] },
  cornicabra: { low: 180, high: 614, note: "Lab-milled Cornicabra oils over five seasons in Castilla-La Mancha. The summary does not name the method; its caffeic acid units are those of Folin–Ciocalteu.", src: ["salvador2001"] },
  chetoui: { low: 159, high: 1302, note: "Five Tunisian orchards picked at the same ripeness (159 to 1,128; lowland groves lowest) and one orchard near Tunis picked from late October to early December (964 to 1,302), by Folin–Ciocalteu.", src: ["ouni2012", "hachicha2017"] },
  galega: { low: 352, high: 960, note: "Extra virgin oils from Beira Baixa picked before full ripeness (352 to 681) and an early-ripening series in two groves (up to about 960, read from a chart), by Folin–Ciocalteu. Oils from riper fruit are left out.", src: ["peres2024", "peres2016"] },
  cobrancosa: { low: 550, high: 960, note: "An early-ripening series in two groves in Beira Baixa, read from a chart, by Folin–Ciocalteu. A Portuguese thesis found 682 and 701 in Trás-os-Montes and Beira Interior.", src: ["peres2016", "oliveira2025"] },
  chemlali: { low: 307, high: 890, note: "Oils from one orchard in central Tunisia, October harvest, from trees grown from cuttings (730) and from suckers (890), and lab-milled oils near Tunis from fruit turning colour (307 and 373), by Folin–Ciocalteu.", src: ["guerfel2012", "hachicha2017"] },
  bjelica: { low: 207, high: 1535, note: "A mid-October harvest in Istria (642), a November to December harvest at Poreč (207) and lab-milled oils from green fruit at Istrian groves in a rainy and a dry year (467 and 1,535), by Folin–Ciocalteu.", src: ["koprivnjak2012", "poljuha2008", "sindrak2007"] },
  oblica: { low: 185, high: 760, note: "Three harvests at two Dalmatian sites, picked every two weeks from late September, by Folin–Ciocalteu.", src: ["jukicspika2021"] },
  memecik: { low: 85, high: 615, note: "One grove near İzmir, picked from green fruit in mid-October to January, by Folin–Ciocalteu. The oil from fully ripe fruit in January (53) is left out.", src: ["yemiscioglu2016"] },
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
