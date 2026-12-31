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
  cornicabra: { cls: 1, fig: "225,799 ha in Spain, 8% of its olive groves (2024)", src: ["esyrce2024"] },
  "picholine-marocaine": { cls: 1, fig: "Most of Morocco's olive trees: about 80% by the IOC catalogue, over 96% by the IOC's 2012 country review", src: ["ioc-picholine-marocaine", "ioc-morocco2012"] },
  chemlali: { cls: 1, fig: "56% of Tunisia's olive land and 69% of its olive trees", src: ["ioc-chemlali"] },
  tsounati: { cls: 2, fig: "15–20% of Greece's olive groves, by the IOC's estimate", src: ["ioc-tsounati"] },
  carolea: { cls: 2, fig: "More than 50,000 ha, the main variety of Calabria", src: ["ioc-carolea"] },
  arbosana: { cls: 3, fig: "16,681 ha in Spain, under 1% of its olive groves (2024)", src: ["esyrce2024"] },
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
  cornicabra: { partners: ["Picual", "Arbosana", "Hojiblanca", "Arbequina", "Koroneiki"], rule: "Montes de Toledo oil, from Castilla-La Mancha, is Cornicabra alone.", src: ["pdo-montes-de-toledo", "pdo-campo-de-calatrava"] },
  arbosana: { partners: ["Cornicabra", "Picual", "Hojiblanca", "Arbequina", "Koroneiki"], rule: "Campo de Calatrava oil, from Castilla-La Mancha, is Cornicabra and Picual with at most 15% Arbosana and four other varieties.", src: ["pdo-campo-de-calatrava"] },
  "picholine-marocaine": { partners: [], rule: "Ouezzane oil, from northern Morocco, is Picholine marocaine alone.", src: ["ig-ouezzane"] },
  chemlali: { partners: [], rule: "Monastir oil, from Tunisia's east coast, is at least 98% Chemlali.", src: ["ip-monastir"] },
  memecik: { partners: [], rule: "Milas oil, from the Aegean coast of Türkiye, is at least 95% Memecik.", src: ["pdo-milas", "pdo-aydin"] },
  oblica: { partners: ["Levantinka"], rule: "Brač oil, from the Dalmatian island, must be at least 80% Oblica.", src: ["pdo-brac", "pdo-solta"] },
  bjelica: { partners: ["Leccino", "Buga", "Črnica", "Maurino", "Frantoio", "Pendolino"], rule: "Slovenian Istria oil must be at least 30% Istrska belica, for its polyphenols.", src: ["pdo-slovenska-istra"] },
  cobrancosa: { partners: ["Galega", "Cordovil de Serpa", "Lentisca", "Verdeal Transmontana", "Madural"], rule: "Ribatejo oil, from Portugal, is at least 55% Galega with at most 45% Cobrançosa.", src: ["pdo-ribatejo"] },
  tsounati: { partners: ["Koroneiki", "Throumbolia"], rule: "Selino oil, from western Crete, is at least 60% Tsounati with at most 40% Koroneiki.", src: ["pdo-selino"] },
  carolea: { partners: [], rule: "Lametia oil, from Calabria, must be at least 90% Carolea.", src: ["pdo-lametia"] },
  taggiasca: { partners: ["Lavagnina", "Razzola", "Pignola", "Frantoio", "Leccino"], rule: "Riviera Ligure oil can come from 28 local varieties, alone or together; almost all of it is Taggiasca.", src: ["pdo-riviera-ligure"] },
  maurino: { partners: ["Frantoio", "Leccino", "Moraiolo", "Correggiolo"], rule: "Terre di Siena oil, from Tuscany, allows up to 15% Maurino beside Frantoio, Correggiolo, Leccino and Moraiolo.", src: ["pdo-terre-di-siena"] },
};

/** Pollination group from DNA studies (Saumitou-Laprade 2017; Mariotti 2021; Gómez-Gálvez
 *  2026): a flower sets fruit with pollen from the other group. Left out: Koroneiki (the
 *  studies disagree), Manaki, Chétoui, Istarska Bjelica, Oblica and Cobrançosa (a preprint
 *  only) and Memecik (no study). Tsounati is Mastoidis in the studies. */
export const POLL_GROUP: Partial<Record<VarietySlug, 1 | 2>> = {
  coratina: 2, peranzana: 2, nocellara: 2, kalamon: 2, picual: 2,
  frantoio: 1, leccino: 1, moraiolo: 1, picholine: 1, arbequina: 1, hojiblanca: 1,
  arbosana: 2, "picholine-marocaine": 2, carolea: 2, maurino: 2, tsounati: 2,
  cornicabra: 1, chemlali: 1, galega: 1,
};
export const POLL_SRC = ["saumitou2017", "mariotti2021", "gomezgalvez2026"];

/** Names that lead to the wrong tree. */
export const NAME_TRAP: Partial<Record<VarietySlug, { v: string; src: string[] }>> = {
  peranzana: { v: "Same DNA as Bosana, the main variety of Sardinia", src: ["mariotti2021", "ioc-peranzana"] },
  leccino: { v: "Leccio del Corno, also Tuscan, is a different variety", src: ["mariotti2021"] },
  nocellara: { v: "Nocellara Messinese and Nocellara Etnea are different varieties", src: ["mariotti2021"] },
  picholine: { v: "Picholine marocaine, Morocco's main olive, is a different variety", src: ["saumitou2017", "mariotti2021"] },
  kalamon: { v: "The Kalamata table olive is Kalamon; Kalamata PDO oil is made from Koroneiki", src: ["ioc-kalamon", "pdo-kalamata"] },
  koroneiki: { v: "Kalamata PDO oil is Koroneiki; the Kalamata table olive is Kalamon", src: ["pdo-kalamata", "ioc-kalamon"] },
  bjelica: { v: "Bjelica from southern Dalmatia is a different variety", src: ["klepo2024"] },
  oblica: { v: "Krk lists Debela and Slatka, two of Oblica's other names, as varieties of its own", src: ["pdo-krk", "ioc-oblica", "klepo2024"] },
  memecik: { v: "Memeli is a different Turkish variety, one of Memecik's pollinators", src: ["ioc-memecik"] },
  arbosana: { v: "Arbequina is its mother, a different variety in the other pollination group", src: ["gomezgalvez2026", "mariotti2021"] },
  "picholine-marocaine": { v: "Picholine from Languedoc, in France, is a different variety", src: ["saumitou2017", "mariotti2021"] },
  chemlali: { v: "Chemlal from Kabylie, in Algeria, is a different variety", src: ["ioc-peacock"] },
  cobrancosa: { v: "Verdeal Cobrançosa is Cobrançosa; Verdeal Transmontana is a different variety", src: ["ioc-cobrancosa"] },
  tsounati: { v: "Sold as Athinolia in Laconia; no DNA study has compared the two yet", src: ["ioc-tsounati"] },
  carolea: { v: "Borgese is listed both as another name for Carolea and as a variety of its own", src: ["ioc-carolea", "muzzalupo2012"] },
  taggiasca: { v: "Same DNA as Frantoio, the main oil olive of Tuscany, in 2 studies", src: ["mousavi2017", "dagostino2018"] },
  maurino: { v: "Corno maurino is another name for Razzola, a Ligurian variety", src: ["muzzalupo2012"] },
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
  arbosana: { v: "With Arbequina, one of the two traditional varieties most planted in hedgerow groves", src: ["ioc-vigour-cordoba"] },
  maurino: { v: "Suited to intensive and hedgerow groves; tested at about 1,480 trees per hectare in central Italy", src: ["ioc-maurino", "proietti2015"] },
  chemlali: { v: "The rain-fed olive forest of Sfax: trees 24 m apart, about 17 per hectare", src: ["ioc-chemlali"] },
  cornicabra: { v: "Traditional groves of 60–100 trees per hectare; its fruit clings, which makes machine harvesting hard", src: ["pdo-montes-de-toledo", "ioc-cornicabra"] },
  "picholine-marocaine": { v: "Traditional groves: about 100 trees per hectare, dry-farmed in the north; 160, irrigated, in the south", src: ["ioc-morocco2012"] },
  tsounati: { v: "Traditional mountain groves in Crete, where some trees are thousands of years old", src: ["ioc-tsounati", "pdo-selino"] },
  oblica: { v: "Traditional terraced groves on the karst, worked and picked by hand", src: ["pdo-solta", "pdo-brac"] },
  bjelica: { v: "Traditional terraced groves, which make machine harvesting hard", src: ["pdo-slovenska-istra"] },
  memecik: { v: "Traditional rain-fed groves, often on mountain slopes", src: ["ioc-memecik", "pdo-milas"] },
  cobrancosa: { v: "Traditional and irrigated groves; in a hedgerow trial since 2002 it gave as much fruit per tree as Arbequina", src: ["ferro2020", "bentodias2024"] },
  taggiasca: { v: "Terraces held up by dry-stone walls, on slopes up to about 800 m above the sea", src: ["pdo-riviera-ligure", "pgi-taggiasche"] },
  carolea: { v: "Traditional groves; the Lametia rules allow new groves of up to 400 trees per hectare", src: ["pdo-lametia"] },
};

/** NYIOOC awards to single-variety oils, 2017–2026 and 2026 alone, with the Gold share
 *  where the guide's data gives it. Entries per variety are not published. Left out:
 *  Picholine (mixes the Moroccan variety) and Kalamon (listed as "Kalamata"). */
export const AWARDS: Partial<Record<VarietySlug, { total: number; y2026: number; gold?: number }>> = {
  coratina: { total: 299, y2026: 36, gold: 87 }, peranzana: { total: 20, y2026: 2 }, frantoio: { total: 162, y2026: 18, gold: 80 },
  leccino: { total: 48, y2026: 7 }, moraiolo: { total: 25, y2026: 3 }, nocellara: { total: 96, y2026: 10 },
  koroneiki: { total: 490, y2026: 76, gold: 51 }, manaki: { total: 19, y2026: 3 }, picual: { total: 484, y2026: 45, gold: 79 },
  arbequina: { total: 331, y2026: 30 }, hojiblanca: { total: 132, y2026: 10, gold: 86 }, chetoui: { total: 68, y2026: 4 }, galega: { total: 18, y2026: 5 },
  // Round 9 (bestoliveoils.org feeds, 21 Dec 2026). Picholine marocaine left out: the guide does not
  // separate the two Picholines. Tsounati counts the Athinolia label too.
  bjelica: { total: 63, y2026: 11, gold: 84 }, oblica: { total: 127, y2026: 25, gold: 63 }, memecik: { total: 71, y2026: 9, gold: 70 },
  cornicabra: { total: 26, y2026: 0, gold: 77 }, arbosana: { total: 37, y2026: 2, gold: 54 }, cobrancosa: { total: 48, y2026: 8, gold: 60 },
  chemlali: { total: 48, y2026: 4, gold: 46 }, tsounati: { total: 29, y2026: 3, gold: 66 }, carolea: { total: 16, y2026: 2, gold: 31 },
  maurino: { total: 6, y2026: 1, gold: 100 },
  // Read 31 Dec 2026, same feed; "Organic Blend" (listed with Taggiasca alone) is left out.
  taggiasca: { total: 11, y2026: 1, gold: 45 },
};
