// LAB (round 4): the fixed slot schema for a variety profile. Every variety
// fills the same slots in the same order; a slot without a sourced value is
// null and shows as "Not published", so no page's layout ever shifts.
// Sources are keys of SOURCES in ./data.ts. Values first come from the facts
// in content/en.varieties.ts; research fills the gaps (see the shared notes
// slots-oil-tree.md and slots-place-name.md).
import type { VarietySlug } from "./data";

export interface Val { v: string; src?: string[] }
export interface Item { t: string; src?: string[] }
export interface Slots {
  ripening: Val | null;
  yield: (Val & { pct?: [number, number] }) | null;
  table: (Val & { level: 1 | 2 | 3 }) | null; // 1 oil only, 2 oil and table, 3 mainly table
  tree: (Val & { vigour?: 1 | 1.5 | 2 | 2.5 | 3 }) | null;
  tolerates: Item[] | null;
  vulnerable: Item[] | null;
  area: Val | null;
  grownIn: Val | null;
  alsoCalled: Val | null;
  nameOrigin: Val | null;
  extra?: Val; // a sourced note for the polyphenol tile
}

const s = (...k: string[]) => k;

export const SLOTS: Record<VarietySlug, Slots> = {
  coratina: {
    ripening: { v: "Late, spread over several weeks", src: s("ioc-coratina") },
    yield: { v: "20–23% of the fruit's weight", pct: [20, 23], src: s("ioc-coratina") },
    table: null,
    tree: { v: "Weak to medium vigour, low self-fertility", vigour: 1.5, src: s("ioc-coratina") },
    tolerates: [{ t: "Cold", src: s("ioc-coratina") }],
    vulnerable: [{ t: "Olive fly, highly", src: s("ioc-coratina") }],
    area: { v: "About 70,000 ha in Puglia, most of it in the province of Bari", src: s("ioc-coratina") },
    grownIn: { v: "Puglia, mainly the provinces of Bari and Foggia; also other Italian regions and newer olive countries", src: s("ioc-coratina") },
    alsoCalled: { v: "Cima di Corato, Coratese, Racemo, Racioppa", src: s("muzzalupo2012", "ioc-coratina") },
    nameOrigin: { v: "From Corato, a town on the Murgia plateau near Bari", src: s("macciola2022") },
  },
  peranzana: {
    ripening: null,
    yield: { v: "About 15% of the fruit's weight", pct: [15, 15], src: s("ioc-peranzana") },
    table: { v: "Also cured as a table olive, sold as Peranzana Alta Daunia", level: 2, src: s("speranza2022") },
    tree: { v: "Medium vigour, slow to start bearing, barely self-fertile", vigour: 2, src: s("ioc-peranzana") },
    tolerates: null,
    vulnerable: null,
    area: { v: "5,000–6,000 ha in Puglia, mostly in the north-west of the province of Foggia", src: s("ioc-peranzana") },
    grownIn: { v: "North-west of the province of Foggia; under other names in Molise and Marche; in Sardinia the same genotype grows as Bosana, the island's main variety", src: s("ioc-peranzana") },
    alsoCalled: { v: "Provenzale, Provenzana, Francese, Tondina, Bosana", src: s("muzzalupo2012", "ioc-peranzana") },
    nameOrigin: null,
  },
  frantoio: {
    ripening: { v: "Medium to late, spread over several weeks", src: s("ioc-frantoio") },
    yield: { v: "About 18% of the fruit's weight", pct: [18, 18], src: s("ioc-frantoio") },
    table: null,
    tree: { v: "Strong vigour, high and regular crops, high self-fertility", vigour: 3, src: s("ioc-frantoio") },
    tolerates: null,
    vulnerable: [{ t: "Peacock spot" }, { t: "Olive knot" }, { t: "Olive fly" }, { t: "Cold, moderately" }].map((x) => ({ ...x, src: s("ioc-frantoio") })),
    area: null,
    grownIn: { v: "Tuscany, Umbria, Liguria and Puglia, under local names such as Correggiolo; also olive regions worldwide", src: s("ioc-frantoio") },
    alsoCalled: { v: "Correggiolo, Frantoiano, Gentile, Razza, Raggiolo", src: s("ioc-frantoio") },
    nameOrigin: { v: "Frantoio is Italian for an olive mill", src: s("olivaterm-es") },
  },
  leccino: {
    ripening: { v: "Early", src: s("ioc-leccino") },
    yield: { v: "About 18% of the fruit's weight", pct: [18, 18], src: s("ioc-leccino") },
    table: null,
    tree: { v: "Strong vigour, high and regular crops; self-sterile, so it needs another variety nearby to pollinate it", vigour: 3, src: s("ioc-leccino") },
    tolerates: [{ t: "Cold, moderately", src: s("ioc-leccino") }, { t: "Verticillium wilt, moderately", src: s("ioc-leccino") }, { t: "Xylella fastidiosa, the bacterium behind the olive die-off in southern Puglia", src: s("surano2023") }],
    vulnerable: [{ t: "Olive fly, moderately", src: s("ioc-leccino") }],
    area: null,
    grownIn: { v: "Tuscany and much of central Italy, one of the three most planted varieties in Umbria; newer plantings in Puglia and newer olive countries", src: s("ioc-leccino", "umbria2025") },
    alsoCalled: { v: "Leccio, Premice, Silvestrone, Toscano, Verolana", src: s("ioc-leccino") },
    nameOrigin: null,
  },
  moraiolo: {
    ripening: null,
    yield: null,
    table: null,
    tree: { v: "Medium vigour, grown for oil", vigour: 2, src: s("muzzalupo2012") },
    tolerates: null,
    vulnerable: null,
    area: null,
    grownIn: { v: "Tuscany and Umbria, among the most planted varieties of both; also Lazio, Marche and Emilia-Romagna, and Istria as Morasola", src: s("toscana-region", "umbria2025", "oleadb") },
    alsoCalled: { v: "Morinello, Carboncella, Marinello, Morellino, Ogliolo", src: s("muzzalupo2012", "oleadb") },
    nameOrigin: null,
  },
  nocellara: {
    ripening: { v: "Late", src: s("ioc-nocellara") },
    yield: { v: "18–19% of the fruit's weight", pct: [18, 19], src: s("ioc-nocellara") },
    table: { v: "Firm, crunchy flesh, well suited to green table olives", level: 2, src: s("ioc-nocellara") },
    tree: { v: "Medium vigour, self-sterile", vigour: 2, src: s("ioc-nocellara") },
    tolerates: null,
    vulnerable: [{ t: "Drought" }, { t: "Olive fly, highly" }, { t: "Peacock spot, highly" }, { t: "Olive knot, highly" }].map((x) => ({ ...x, src: s("ioc-nocellara") })),
    area: null,
    grownIn: { v: "The Belice valley in the province of Trapani, western Sicily: Castelvetrano, Campobello di Mazara, Partanna", src: s("ioc-nocellara") },
    alsoCalled: { v: "Nocellara di Castelvetrano, Oliva di Castelvetrano, Nocciolara, Nociara, Oliva tonda", src: s("ioc-nocellara") },
    nameOrigin: { v: "Del Belice names the Belice valley, its home", src: s("ioc-nocellara") },
  },
  picholine: {
    ripening: { v: "December to January in the Gard", src: s("grab2013") },
    yield: null,
    table: null,
    tree: null,
    tolerates: null,
    vulnerable: null,
    area: { v: "France's main olive variety", src: s("ioc-france2012") },
    grownIn: { v: "The Gard around Nîmes, where it was first called Collias; also Hérault, Aude, Pyrénées-Orientales, Bouches-du-Rhône, Ardèche and Corsica. Huile d'olive de Nîmes AOP must be at least 70% Picholine", src: s("culture2020", "ioc-france2012") },
    alsoCalled: { v: "Collias, Coiasse, Colliasse, Coyas, Olive de Nîmes", src: s("ioc-picholine") },
    nameOrigin: { v: "Possibly from the Picholini brothers, who developed a curing method near Collias in the 18th century", src: s("culture2020") },
  },
  koroneiki: {
    ripening: { v: "Early to medium", src: s("ioc-koroneiki") },
    yield: null,
    table: null,
    tree: { v: "Medium vigour, small fruit, high and regular crops; also planted in hedgerow groves", vigour: 2, src: s("ioc-koroneiki") },
    tolerates: [{ t: "Drought" }, { t: "Peacock spot" }].map((x) => ({ ...x, src: s("ioc-koroneiki") })),
    vulnerable: [{ t: "Cold" }, { t: "Olive knot, highly" }].map((x) => ({ ...x, src: s("ioc-koroneiki") })),
    area: { v: "50–60% of Greece's olive land, mostly in Crete and the Peloponnese; about 70% of Greek olive oil", src: s("ioc-koroneiki", "diamantakos2021") },
    grownIn: { v: "Mostly Crete and the Peloponnese, but throughout Greece; abroad one of the main varieties of hedgerow groves", src: s("ioc-koroneiki", "diez2016") },
    alsoCalled: { v: "Koroni, Kritikia, Ladolia, Psilolia, Vatsiki", src: s("ioc-koroneiki") },
    nameOrigin: { v: "From Koroni, a seaside village in Messinia, in the south-west Peloponnese", src: s("skiada2019") },
  },
  manaki: {
    ripening: null,
    yield: null,
    table: null,
    tree: null,
    tolerates: null,
    vulnerable: null,
    area: null,
    grownIn: { v: "The Peloponnese, mainly Corinthia, Argolis and Arcadia", src: s("revelou2021") },
    alsoCalled: { v: "Kothreiki, Glykomanako, Korinthiaki", src: s("aua-roussos", "oleadb") },
    nameOrigin: null,
    extra: { v: "The lowest average of 13 Greek varieties in a study of nearly 5,000 Greek oils.", src: s("diamantakos2021") },
  },
  kalamon: {
    ripening: { v: "Late", src: s("ioc-kalamon") },
    yield: { v: "Medium", src: s("ioc-kalamon") },
    table: { v: "Grown mainly for Greek-style black olives", level: 3, src: s("ioc-kalamon") },
    tree: { v: "Strong vigour, large fruit", vigour: 3, src: s("ioc-kalamon") },
    tolerates: [{ t: "Salinity" }, { t: "Cold, moderately" }].map((x) => ({ ...x, src: s("ioc-kalamon") })),
    vulnerable: [{ t: "Extreme heat", src: s("ioc-kalamon") }],
    area: { v: "About 24% of Greece's table-olive land", src: s("ioc-kalamon") },
    grownIn: { v: "Messinia, Laconia, Arcadia, Ilia, Aetolia-Acarnania and Fthiotida; spreading to Thessaly, Macedonia, Epirus, Samos and Crete", src: s("ioc-kalamon") },
    alsoCalled: { v: "Kalamata, Kalamatiani, Aetonychi, Chondrolia, Tsigkeli", src: s("ioc-kalamon") },
    nameOrigin: null,
  },
  picual: {
    ripening: { v: "Early; the fruit comes off the tree easily, which suits machine harvesting", src: s("ioc-picual") },
    yield: null,
    table: null,
    tree: { v: "Medium vigour, early to bear, high and regular crops", vigour: 2, src: s("ioc-picual") },
    tolerates: [{ t: "Cold" }, { t: "Salinity" }, { t: "Wet soils" }].map((x) => ({ ...x, src: s("ioc-picual") })),
    vulnerable: [{ t: "Peacock spot, highly" }, { t: "Verticillium wilt, highly" }].map((x) => ({ ...x, src: s("ioc-picual") })),
    area: { v: "More than 850,000 ha in Andalusia: 97% of the olive land in Jaén, 38% in Córdoba, 40% in Granada", src: s("ioc-picual") },
    grownIn: { v: "The most planted olive variety in the world, about a fifth of all olive groves; Andalusia above all, new groves across Spain, and countries such as Argentina", src: s("olivaterm", "ioc-picual") },
    alsoCalled: { v: "Marteño, Lopereño, Nevadillo Blanco, Andaluza, Picúa", src: s("ioc-picual") },
    nameOrigin: { v: "After the pointed shape of its fruit", src: s("olivaterm-es") },
  },
  arbequina: {
    ripening: null,
    yield: { v: "High; the oil keeps less well than most", src: s("ioc-arbequina") },
    table: null,
    tree: { v: "Low vigour, early to bear, high and regular crops; the main variety of super-high-density hedgerow groves", vigour: 1, src: s("ioc-arbequina", "diez2016") },
    tolerates: [{ t: "Cold" }, { t: "Salinity" }, { t: "Peacock spot" }].map((x) => ({ ...x, src: s("ioc-arbequina") })),
    vulnerable: [{ t: "Olive fly" }, { t: "Verticillium wilt" }].map((x) => ({ ...x, src: s("ioc-arbequina") })),
    area: { v: "More than 55,000 ha in Catalonia and 20,000 ha in Andalusia, by 2005 figures", src: s("ioc-arbequina") },
    grownIn: { v: "The main variety of Catalonia, base of the Les Garrigues and Siurana protected oils; also Aragon, Andalusia and Argentina", src: s("ioc-arbequina") },
    alsoCalled: { v: "Arbequí, Arbequín, Blanca, Blancal", src: s("ioc-arbequina", "olivaterm-es") },
    nameOrigin: { v: "From Arbeca, a town in Les Garrigues, Lleida", src: s("arbeca-coop") },
  },
  hojiblanca: {
    ripening: { v: "Late; the fruit holds firmly to the tree, which makes machine harvesting hard", src: s("ioc-hojiblanca") },
    yield: null,
    table: { v: "Grown for oil and as a black table olive", level: 2, src: s("ioc-hojiblanca") },
    tree: null,
    tolerates: [{ t: "Drought" }, { t: "Chalky soils" }, { t: "Winter cold" }].map((x) => ({ ...x, src: s("ioc-hojiblanca") })),
    vulnerable: [{ t: "Peacock spot" }, { t: "Olive knot" }, { t: "Verticillium wilt" }].map((x) => ({ ...x, src: s("ioc-hojiblanca") })),
    area: { v: "More than 265,000 ha: Córdoba 43%, Málaga 30%, Seville 17%, Granada 10%", src: s("ioc-hojiblanca") },
    grownIn: { v: "Andalusia; also among the 22 main varieties of Portugal", src: s("ioc-hojiblanca", "sales2020") },
    alsoCalled: { v: "Lucentino, Lucentina, Casta de Lucena", src: s("ioc-hojiblanca", "olivaterm-es") },
    nameOrigin: { v: "Hoja blanca, white leaf, after the pale underside of its leaves", src: s("olivaterm") },
  },
  chetoui: {
    ripening: { v: "Medium", src: s("ioc-chetoui") },
    yield: null,
    table: null,
    tree: null,
    tolerates: [{ t: "Cold winters of the north", src: s("ioc-chetoui") }],
    vulnerable: [{ t: "Verticillium wilt, extremely" }, { t: "Heat: crops poorly in the hot centre and south" }].map((x) => ({ ...x, src: s("ioc-chetoui") })),
    area: { v: "About 12% of Tunisia's olive land and 30% of its olive trees; Tunisia's second oil variety", src: s("ioc-chetoui") },
    grownIn: { v: "Northern Tunisia, from its home around Manouba, north of Tunis; also recorded in Morocco and Argentina", src: s("ioc-chetoui", "oleadb") },
    alsoCalled: { v: "Chitoui, Chaibi, Zaiati, Tounsia", src: s("oleadb") },
    nameOrigin: null,
  },
  galega: {
    ripening: { v: "Early, among the earliest Portuguese varieties", src: s("sales2020") },
    yield: { v: "Low, below 18% of the fruit's weight", src: s("sales2020") },
    table: { v: "Grown for oil and for table olives", level: 2, src: s("ioc-galega") },
    tree: null,
    tolerates: [{ t: "Drought", src: s("sales2020") }],
    vulnerable: [{ t: "Anthracnose, highly" }, { t: "Olive knot, highly" }, { t: "Olive fly, highly" }].map((x) => ({ ...x, src: s("sales2020") })),
    area: { v: "About 60% of Portugal's olive trees; linked to 5 of the country's 6 protected oils", src: s("sales2020") },
    grownIn: { v: "Almost all of Portugal, with the Alentejo its main olive region", src: s("sales2020") },
    alsoCalled: { v: "Galega miúda, Molar, Negrucha, Negroa", src: s("ioc-galega") },
    nameOrigin: null,
  },
};

export const TABLE_LEVEL = { 1: "Oil only", 2: "Oil and table", 3: "Mainly table" } as const;
export const VIGOUR_WORD = (v: number) => (v <= 1 ? "Weak" : v < 2 ? "Weak to medium" : v === 2 ? "Medium" : v < 3 ? "Medium to strong" : "Strong");
