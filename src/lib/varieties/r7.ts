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
  coratina: { partners: ["Ogliarola Barese", "Ogliarola", "Rotondella"], rule: "Terra di Bari PDO, Castel del Monte: at least 80% Coratina", src: ["pdo-terra-di-bari", "pdo-dauno"] },
  peranzana: { partners: ["Coratina", "Frantoio", "Leccino", "Ogliarola"], rule: "Dauno PDO, Alto Tavoliere: at least 80% Peranzana; the partners come from the Olio di Puglia PGI", src: ["pdo-dauno"] },
  frantoio: { partners: ["Leccino", "Moraiolo", "Correggiolo", "Leccio del Corno", "Pendolino"], rule: "Chianti Classico PDO: Frantoio, Correggiolo, Moraiolo, Leccino and Leccio del Corno together at least 80%", src: ["pdo-chianti-classico"] },
  leccino: { partners: ["Frantoio", "Moraiolo", "Correggiolo", "Pendolino"], rule: "Chianti Classico PDO: Frantoio, Correggiolo, Moraiolo, Leccino and Leccio del Corno together at least 80%", src: ["pdo-chianti-classico", "pdo-umbria"] },
  moraiolo: { partners: ["Frantoio", "Leccino", "San Felice", "Rajo", "Dolce Agogia"], rule: "Umbria PDO, Colli Assisi-Spoleto: at least 60% Moraiolo, at most 30% Leccino and Frantoio", src: ["pdo-umbria"] },
  nocellara: { partners: ["Biancolilla", "Cerasuola"], rule: "Valle del Belice PDO: at least 70% Nocellara del Belice", src: ["pdo-valle-del-belice"] },
  picholine: { partners: ["Négrette", "Noirette"], rule: "Huile d'olive de Nîmes AOP: at least 70% Picholine", src: ["pdo-nimes"] },
  koroneiki: { partners: ["Manaki", "Mastoeidis", "Tsounati", "Throumbolia"], rule: "Kalamata PDO: Koroneiki, with at most 5% Mastoeidis", src: ["pdo-kalamata", "pdo-trizinia"] },
  manaki: { partners: ["Koroneiki"], rule: "Trizinia PDO: Manaki alone or with at most 50% Koroneiki", src: ["pdo-trizinia"] },
  picual: { partners: ["Hojiblanca", "Arbequina", "Picudo", "Manzanillo de Jaén"], rule: "Oli de Mallorca PDO: Arbequina for green fruit, Picual for pungency", src: ["pdo-mallorca", "pdo-jaen"] },
  hojiblanca: { partners: ["Arbequina", "Picual", "Picudo", "Lechín"], rule: "Estepa PDO: Hojiblanca and Arbequina, each 20–80%", src: ["pdo-estepa"] },
  arbequina: { partners: ["Hojiblanca", "Picual", "Empeltre", "Royal"], rule: "Estepa PDO: Hojiblanca and Arbequina, each 20–80%", src: ["pdo-estepa", "pdo-mallorca"] },
  galega: { partners: ["Cobrançosa", "Cordovil de Serpa", "Verdeal"], rule: "Norte Alentejano PDO: at least 65% Galega", src: ["pdo-norte-alentejano"] },
  chetoui: { partners: ["Jerboui"], rule: "Téboursouk AOC: 85–94% Chétoui, 5–10% Jerboui", src: ["pdo-teboursouk"] },
};
