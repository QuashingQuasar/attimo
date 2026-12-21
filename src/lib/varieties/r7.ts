// Round-7 slots: how widely each variety is planted, and what it is blended
// with in protected-origin oils. From the side-session note rarity-blends-r7.md
// (every figure and rule read in the primary text). Varieties without a
// measured figure or a rule are left out, never estimated.
import type { VarietySlug } from "./data";

/** 1 among the most planted (over 200,000 ha), 2 widely planted (50,000–200,000 ha),
 *  3 regional (10,000–50,000 ha), 4 rare (under 10,000 ha). */
export const AREA: Partial<Record<VarietySlug, { cls: 1 | 2 | 3 | 4; fig: string; src: string[] }>> = {
  picual: { cls: 1, fig: "1,132,856 ha in Spain, 42% of its olive groves (2024)", src: ["esyrce2024"] },
  hojiblanca: { cls: 1, fig: "362,232 ha in Spain, 14% of its olive groves (2024)", src: ["esyrce2024"] },
  arbequina: { cls: 1, fig: "236,692 ha in Spain, 9% of its olive groves (2024), and the main variety of hedgerow groves worldwide", src: ["esyrce2024", "diez2016"] },
  koroneiki: { cls: 1, fig: "50–60% of Greece's olive groves", src: ["ioc-koroneiki"] },
  chetoui: { cls: 1, fig: "12% of Tunisia's olive groves and 30% of its trees", src: ["ioc-chetoui"] },
  galega: { cls: 1, fig: "About 60% of Portugal's olive trees", src: ["sales2020"] },
  coratina: { cls: 2, fig: "About 70,000 ha in Puglia, 60,000 of them in the province of Bari", src: ["ioc-coratina"] },
  peranzana: { cls: 4, fig: "5,000–6,000 ha in Puglia", src: ["ioc-peranzana"] },
};
export const AREA_WORD = { 1: "Among the most planted", 2: "Widely planted", 3: "Regional", 4: "Rare" } as const;

/** Partners named in protected-origin rules, and one rule worth showing. */
export const BLEND: Partial<Record<VarietySlug, { partners: string[]; rule: string; src: string[] }>> = {
  coratina: { partners: ["Ogliarola Barese", "Ogliarola", "Rotondella"], rule: "Castel del Monte oil, from Puglia, must be at least 80% Coratina.", src: ["pdo-terra-di-bari", "pdo-dauno"] },
  peranzana: { partners: ["Coratina", "Frantoio", "Leccino", "Ogliarola"], rule: "Alto Tavoliere oil, from northern Puglia, must be at least 80% Peranzana. Its partners are named in the rules for Olio di Puglia.", src: ["pdo-dauno"] },
  frantoio: { partners: ["Leccino", "Moraiolo", "Correggiolo", "Leccio del Corno", "Pendolino"], rule: "Chianti Classico oil must be at least 80% Frantoio, Correggiolo, Moraiolo, Leccino and Leccio del Corno together.", src: ["pdo-chianti-classico"] },
  leccino: { partners: ["Frantoio", "Moraiolo", "Correggiolo", "Pendolino"], rule: "Chianti Classico oil must be at least 80% Frantoio, Correggiolo, Moraiolo, Leccino and Leccio del Corno together.", src: ["pdo-chianti-classico", "pdo-umbria"] },
  moraiolo: { partners: ["Frantoio", "Leccino", "San Felice", "Rajo", "Dolce Agogia"], rule: "Colli Assisi-Spoleto oil, from Umbria, must be at least 60% Moraiolo, with at most 30% Leccino and Frantoio.", src: ["pdo-umbria"] },
  nocellara: { partners: ["Biancolilla", "Cerasuola"], rule: "Valle del Belice oil, from western Sicily, must be at least 70% Nocellara del Belice.", src: ["pdo-valle-del-belice"] },
  picholine: { partners: ["Négrette", "Noirette"], rule: "Nîmes oil, from southern France, must be at least 70% Picholine.", src: ["pdo-nimes"] },
  koroneiki: { partners: ["Manaki", "Mastoeidis", "Tsounati", "Throumbolia"], rule: "Kalamata oil is Koroneiki, with at most 5% Mastoeidis.", src: ["pdo-kalamata", "pdo-trizinia"] },
  manaki: { partners: ["Koroneiki"], rule: "Trizinia oil, from Greece, is Manaki alone or with at most 50% Koroneiki.", src: ["pdo-trizinia"] },
  picual: { partners: ["Hojiblanca", "Arbequina", "Picudo", "Manzanillo de Jaén"], rule: "Mallorca oil blends Arbequina for green fruit with Picual for pepper.", src: ["pdo-mallorca", "pdo-jaen"] },
  hojiblanca: { partners: ["Arbequina", "Picual", "Picudo", "Lechín"], rule: "Estepa oil, from Andalusia, can blend Hojiblanca and Arbequina at 20–80% each.", src: ["pdo-estepa"] },
  arbequina: { partners: ["Hojiblanca", "Picual", "Empeltre", "Royal"], rule: "Estepa oil, from Andalusia, can blend Hojiblanca and Arbequina at 20–80% each.", src: ["pdo-estepa", "pdo-mallorca"] },
  galega: { partners: ["Cobrançosa", "Cordovil de Serpa", "Verdeal"], rule: "Norte Alentejano oil, from Portugal, must be at least 65% Galega.", src: ["pdo-norte-alentejano"] },
  chetoui: { partners: ["Jerboui"], rule: "Téboursouk oil, from northern Tunisia, is 85–94% Chétoui and 5–10% Jerboui.", src: ["pdo-teboursouk"] },
};

/** Pollination group from DNA studies (Saumitou-Laprade 2017; Mariotti 2021): a flower
 *  sets fruit with pollen from the other group. Left out: Koroneiki (the studies
 *  disagree) and Manaki, Chétoui, Galega (a preprint only). */
export const POLL_GROUP: Partial<Record<VarietySlug, 1 | 2>> = {
  coratina: 2, peranzana: 2, nocellara: 2, kalamon: 2, picual: 2,
  frantoio: 1, leccino: 1, moraiolo: 1, picholine: 1, arbequina: 1, hojiblanca: 1,
};
export const POLL_SRC = ["saumitou2017", "mariotti2021"];

/** Names that lead to the wrong tree. */
export const NAME_TRAP: Partial<Record<VarietySlug, { v: string; src: string[] }>> = {
  peranzana: { v: "Same DNA as Bosana, the main variety of Sardinia", src: ["mariotti2021", "ioc-peranzana"] },
  leccino: { v: "Leccio del Corno, also Tuscan, is a different variety", src: ["mariotti2021"] },
  nocellara: { v: "Nocellara Messinese and Nocellara Etnea are different varieties", src: ["mariotti2021"] },
  picholine: { v: "Picholine marocaine, Morocco's main olive, is a different variety", src: ["saumitou2017", "mariotti2021"] },
  kalamon: { v: "The Kalamata table olive is Kalamon; Kalamata PDO oil is made from Koroneiki", src: ["ioc-kalamon", "pdo-kalamata"] },
  koroneiki: { v: "Kalamata PDO oil is Koroneiki; the Kalamata table olive is Kalamon", src: ["pdo-kalamata", "ioc-kalamon"] },
};

/** Grove type, where a source states it. */
export const GROVE: Partial<Record<VarietySlug, { v: string; src: string[] }>> = {
  arbequina: { v: "The standard variety of hedgerow groves, planted close and picked by machine", src: ["diez2016"] },
  koroneiki: { v: "Also grown in hedgerow groves, where it grows more vigorously than Arbequina", src: ["diez2016", "godini2011"] },
  coratina: { v: "Traditional and intensive groves; in a hedgerow trial its crown outgrew the harvesting machine", src: ["godini2011"] },
  nocellara: { v: "Traditional groves; it adapts poorly to tight hedgerow spacing", src: ["massenti2024"] },
  leccino: { v: "Its canopy has traits suited to hedgerow groves", src: ["lodolini2023"] },
  moraiolo: { v: "Its canopy has traits suited to hedgerow groves", src: ["lodolini2023"] },
  kalamon: { v: "Traditional groves; a strong, spreading tree", src: ["ioc-kalamon"] },
};

/** NYIOOC awards to single-variety oils, 2017–2026 and 2026 alone, with the Gold share
 *  where the guide's data gives it. Entries per variety are not published. Left out:
 *  Picholine (mixes the Moroccan variety) and Kalamon (listed as "Kalamata"). */
export const AWARDS: Partial<Record<VarietySlug, { total: number; y2026: number; gold?: number }>> = {
  coratina: { total: 299, y2026: 36, gold: 87 }, peranzana: { total: 20, y2026: 2 }, frantoio: { total: 162, y2026: 18, gold: 80 },
  leccino: { total: 48, y2026: 7 }, moraiolo: { total: 25, y2026: 3 }, nocellara: { total: 96, y2026: 10 },
  koroneiki: { total: 490, y2026: 76, gold: 51 }, manaki: { total: 19, y2026: 3 }, picual: { total: 484, y2026: 45, gold: 79 },
  arbequina: { total: 331, y2026: 30 }, hojiblanca: { total: 132, y2026: 10, gold: 86 }, chetoui: { total: 68, y2026: 4 }, galega: { total: 18, y2026: 5 },
};
