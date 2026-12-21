// The olive variety atlas (/varieties): language-neutral facts per variety.
// Words (region names, flavour, prose) live in ./content/<lang>.ts; numbers,
// coordinates and sources live here so every language shows the same figures.
//
// Rule (Gilles, 20 Dec 2026): every polyphenol range on the site names its
// source. A variety without a sourced range shows "no published range" rather
// than a guess. Measured values per oil come from the Polyphenol Index
// (src/content/polyphenol-index), never from this file.

export type VarietySlug =
  | "coratina" | "peranzana" | "frantoio" | "leccino" | "moraiolo" | "nocellara" | "picholine"
  | "koroneiki" | "manaki" | "kalamon" | "picual" | "arbequina" | "hojiblanca" | "chetoui" | "galega";

export type CountryKey = "italy" | "greece" | "spain" | "france" | "tunisia" | "portugal";
/** Bitterness and pungency of the early-harvest oil, on the IOC's three steps (delicate, medium, robust). */
export type Intensity = 1 | 2 | 3;
export type UseKey = "finishing" | "allround" | "cooking" | "table";
export type AttimoOil = "coratina" | "peranzana" | "picual" | "nocellara";

/** How a total-phenol figure was measured. Ranges from different methods do not compare. */
export type RangeMethod = "folin" | "hplc" | "nmr" | "unstated";

export interface SourceRef {
  /** Short citation shown inline, e.g. "Fregapane and Salvador, 2013". */
  cite: string;
  /** Full title, as published (not translated). */
  title: string;
  /** Journal, book or publisher. */
  venue: string;
  url: string;
}

export interface PolyRange {
  /** Lowest and highest figure the source gives (single oils, or averages per site or ripeness: see basis). */
  low?: number;
  high?: number;
  /** Average across the source's oils, when it gives one. */
  mean?: number;
  method: RangeMethod;
  source: keyof typeof SOURCES;
  /** Key into content.basis: the samples behind the range, worded per language. */
  basis: string;
}

export interface Variety {
  slug: VarietySlug;
  name: string;
  country: CountryKey;
  /** Map position: the variety's home area (not a single grove). */
  lon: number;
  lat: number;
  /** Where its name pill sits on the map, relative to the dot (SVG units). */
  label: { dx: number; dy: number };
  intensity: Intensity;
  uses: UseKey[];
  /** The ATTIMO oil made from it, if any; `current` = on sale this season. */
  attimo: { oil: AttimoOil; href: string; current: boolean } | null;
  /** Polyphenol Index `variety` values that are this variety (single-variety oils). */
  indexNames: string[];
  /** Index entries that are blends containing this variety, by id. */
  indexBlends: string[];
  polyphenols: PolyRange | null;
  /** Sources used for the data sheet (tree and harvest facts), in citation order. */
  factSources: (keyof typeof SOURCES)[];
}

const OLIMONO = (id: string, name: string): SourceRef => ({
  cite: "Italian database of single-variety olive oils",
  title: `Banca dati degli oli monovarietali italiani: ${name}`,
  venue: "AMAP Marche and CNR-IBE, editions 2022 to 2026",
  url: `https://www.olimonovarietali.it/database/monovarietale?id=${id}`,
});
const IOC = (path: string, name: string): SourceRef => ({
  cite: "IOC World Catalogue of Olive Varieties",
  title: name,
  venue: "International Olive Council, World Catalogue of Olive Varieties",
  url: `https://worldolivecatalogue.internationaloliveoil.org/en/variety/${path}`,
});

// Sourcing notes, with every figure and where it was read:
// side-session-notes/variety-sources-A.md and -B.md (21 Dec 2026).
export const SOURCES: Record<string, SourceRef> = {
  // Round-4 lab sources (slot research, Dec 2026)
  "umbria-moraiolo": { cite: "Regione Umbria, 2016", title: "Olivo Moraiolo, scheda identificativa (regional register of native genetic resources, no. 9)", venue: "Regione Umbria", url: "https://biodiversita.umbria.parco3a.org/wp-content/uploads/2020/04/Scheda-Iscrizione-Registro-Regionale-Olivo-Moraiolo.pdf" },
  "ioc-vigour-cordoba": { cite: "de la Rosa and Torres, 2025", title: "Vigour: canopy volume and surface (World Olive Germplasm Bank of Córdoba, trees 4 years after planting, unpruned, measured by drone)", venue: "IOC World Catalogue of Olive Varieties, Module 2, section 1.1.1", url: "https://worldolivecatalogue.internationaloliveoil.org/en/node/477" },
  // Round-7 sources: area planted and protected-origin blend rules (rarity-blends-r7.md)
  esyrce2024: { cite: "MAPA, 2025", title: "Análisis de las plantaciones de olivar en España 2024 (ESYRCE), table 13, area by variety", venue: "Ministerio de Agricultura, Pesca y Alimentación", url: "https://www.mapa.gob.es/es/estadistica/temas/estadisticas-agrarias/olivar2019_tcm30-122331.pdf" },
  "pdo-terra-di-bari": { cite: "Terra di Bari DOP", title: "Disciplinare di produzione, art. 2 (Castel del Monte: Coratina at least 80%)", venue: "MASAF, Italian agriculture ministry", url: "https://www.masaf.gov.it/flex/cm/pages/ServeAttachment.php/L/IT/D/5%252F9%252Fb%252FD.32f6d7eeecec70c8b494/P/BLOB%3AID%3D3342/E/pdf?mode=download" },
  "pdo-dauno": { cite: "Dauno DOP", title: "Disciplinare di produzione, art. 2 (Alto Tavoliere: Peranzana at least 80%)", venue: "MASAF, Italian agriculture ministry", url: "https://www.masaf.gov.it/flex/cm/pages/ServeAttachment.php/L/IT/D/b%252F3%252F0%252FD.465bce8daaf442525027/P/BLOB%3AID%3D3342/E/pdf?mode=download" },
  "pdo-chianti-classico": { cite: "Chianti Classico DOP", title: "Disciplinare di produzione, art. 2 (five varieties together at least 80%)", venue: "MASAF, Italian agriculture ministry", url: "https://www.masaf.gov.it/flex/cm/pages/ServeAttachment.php/L/IT/D/1%252F0%252F3%252FD.4340a35e82f064758696/P/BLOB%3AID%3D3342/E/pdf?mode=download" },
  "pdo-umbria": { cite: "Umbria DOP", title: "Disciplinare di produzione, art. 2 (Colli Assisi-Spoleto: Moraiolo at least 60%)", venue: "MASAF, Italian agriculture ministry", url: "https://www.masaf.gov.it/flex/cm/pages/ServeAttachment.php/L/IT/D/2%252F6%252F5%252FD.175f006bd0a33a64dd78/P/BLOB%3AID%3D3342/E/pdf?mode=download" },
  "pdo-valle-del-belice": { cite: "Valle del Belice DOP", title: "Disciplinare di produzione, art. 2 (Nocellara del Belice at least 70%)", venue: "MASAF, Italian agriculture ministry", url: "https://www.masaf.gov.it/flex/cm/pages/ServeAttachment.php/L/IT/D/5%252Fb%252F4%252FD.6f63afbc764f67aa75fa/P/BLOB%3AID%3D3342/E/pdf?mode=download" },
  "pdo-estepa": { cite: "Estepa DOP, 2026", title: "Pliego de condiciones (Hojiblanca and Arbequina, each 20–80%)", venue: "Junta de Andalucía", url: "https://www.juntadeandalucia.es/sites/default/files/inline-files/2026/03/PliegoEstepamodificado3.pdf" },
  "pdo-mallorca": { cite: "Oli de Mallorca DOP", title: "Plec de condicions (Mallorquina, Arbequina and Picual, each with its role in the blend)", venue: "Govern de les Illes Balears", url: "https://www.caib.es/sites/qualitatagroalimentaria/ca/oli_de_mallorca-46240/archivopub.do?ctrl=MCRST63ZI120598&id=120598" },
  "pdo-jaen": { cite: "Aceite de Jaén IGP", title: "Pliego de condiciones (Hojiblanca, Arbequina and Picudo at most 15% together)", venue: "Junta de Andalucía", url: "https://www.juntadeandalucia.es/sites/default/files/inline-files/2022/09/Pliego_Aceite_Jaen_consolidado_BOJA_1_0.pdf" },
  "pdo-kalamata": { cite: "Kalamata PDO", title: "Amendment application (Koroneiki, with at most 5% Mastoeidis)", venue: "Official Journal of the EU, C 186, 26.6.2012", url: "https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52012XC0626%2803%29" },
  "pdo-trizinia": { cite: "Trizinia PDO", title: "Publication of application (Manaki alone or with at most 50% Koroneiki)", venue: "Official Journal of the EU, C 128, 1.6.2006", url: "http://publications.europa.eu/resource/cellar/62eb65bf-288d-41f9-878b-ac614560e143" },
  "pdo-nimes": { cite: "Huile d'olive de Nîmes AOP", title: "Cahier des charges (Picholine at least 70% of the olives milled)", venue: "French agriculture ministry, décret 2014-1146", url: "https://info.agriculture.gouv.fr/boagri/document_administratif-04cf78a7-73b5-475b-9156-bffb3ecbedf8/telechargement" },
  "pdo-norte-alentejano": { cite: "Azeites do Norte Alentejano DOP", title: "Specification (Galega at least 65%)", venue: "Official Journal of the EU; DGADR", url: "https://tradicional.dgadr.gov.pt/pt/cat/azeites-e-azeitonas/56-azeites-do-norte-alentejano-dop" },
  "pdo-teboursouk": { cite: "Huile d'olive de Téboursouk AOC, 2018", title: "Lisbon registration AO-1150 (Chétoui 85–94%, Jerboui 5–10%)", venue: "WIPO Lisbon System", url: "https://lisbon-express.wipo.int/pdf/NOTIF_6313_AO-1150.pdf" },
  saumitou2017: { cite: "Saumitou-Laprade et al., 2017", title: "Controlling for genetic identity of varieties, pollen contamination and stigma receptivity is essential to characterize the self-incompatibility system of Olea europaea L.", venue: "Evolutionary Applications 10:860–866", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5680419/" },
  mariotti2021: { cite: "Mariotti et al., 2021", title: "Diallelic self-incompatibility is the main determinant of fertilization patterns in olive orchards", venue: "Evolutionary Applications 14:983–995", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8061272" },
  godini2011: { cite: "Godini, Vivaldi and Camposeo, 2011", title: "Olive cultivars field-tested in super-high-density system in southern Italy", venue: "California Agriculture 65:39–40", url: "https://doi.org/10.3733/ca.v065n01p39" },
  massenti2024: { cite: "Massenti et al., 2024", title: "Growth, yield and oil quality of adult pedestrian olive orchards grown at four different planting systems", venue: "Frontiers in Plant Science 15:1416548", url: "https://doi.org/10.3389/fpls.2024.1416548" },
  lodolini2023: { cite: "Lodolini et al., 2023", title: "Comparison of canopy architecture of five olive cultivars in a high-density planting system in Sicily", venue: "Agriculture 13:1612", url: "https://doi.org/10.3390/agriculture13081612" },
  nyiooc: { cite: "NYIOOC World Olive Oil Competition", title: "Award-winning oils by variety, 2017–2026", venue: "Best Olive Oils, the official guide", url: "https://bestoliveoils.org" },
  cordeiro2010: { cite: "Cordeiro et al., 2010", title: "Galega Vulgar (Variedades de oliveira)", venue: "Vida Rural, November 2010; INRB and INIA", url: "https://www.ccdrc.pt/wp-content/uploads/2025/02/018_variedades_oliveira_galega_vulgar_nov10.pdf" },
  moral2017: { cite: "Moral et al., 2017", title: "Variability in susceptibility to anthracnose in the World Collection of Olive Cultivars of Cordoba", venue: "Frontiers in Plant Science 8, 1892", url: "https://doi.org/10.3389/fpls.2017.01892" },
  boscia2019: { cite: "Boscia et al., 2019", title: "Response of a large number of olive cultivars to infections by Xylella fastidiosa subsp. pauca ST53", venue: "Conference presentation, CNR-IPSP Bari, hosted by EFSA", url: "https://efsa.europa.eu/sites/default/files/event/191029-xylella/S9.P3%20BOSCIA.pdf" },
  markakis2022: { cite: "Markakis et al., 2022", title: "Evaluation of olive varieties resistance for sustainable management of Verticillium wilt", venue: "Sustainability 14, 9342", url: "https://doi.org/10.3390/su14159342" },
  kahramanoglu2019: { cite: "Kahramanoğlu, 2019", title: "Yield and oil quality of Picual and Koroneiki olive cultivars under high density planting in Northern Cyprus", venue: "Anadolu Journal of Agricultural Sciences 34", url: "https://doi.org/10.7161/omuanajas.466015" },
  "ioc-italy2012": { cite: "International Olive Council, 2012", title: "Policies: Italy", venue: "International Olive Council country profile, citing UNAPROL", url: "https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf" },
  "ioc-france2012": { cite: "International Olive Council, 2012", title: "Politique: France", venue: "International Olive Council country profile", url: "https://www.internationaloliveoil.org/wp-content/uploads/2019/11/FRANCAIS_politique_France_2012.pdf" },
  "olivaterm-es": { cite: "OlivaTerm, Spanish entries", title: "OlivaTerm: glosario del olivar y el aceite", venue: "University of Jaén, 2024", url: "https://olivaterm.ujaen.es/es/" },
  skiada2019: { cite: "Skiada et al., 2019", title: "Preliminary study and observation of Kalamata PDO extra virgin olive oil, in the Messinia region", venue: "Foods 8, 610", url: "https://doi.org/10.3390/foods8120610" },
  macciola2022: { cite: "Macciola and De Leonardis, 2022", title: "Exceptional long-term durability of Coratina monovarietal extra virgin olive oil", venue: "OCL 29, 24", url: "https://doi.org/10.1051/ocl/2022014" },
  umbria2025: { cite: "Regione Umbria, 2025", title: "Bilancio fitosanitario olivo 2024–2025", venue: "Regione Umbria, plant health service", url: "https://www.regione.umbria.it/documents/18/26263902/Bilancio+olivo+2024_2025.pdf/1274a17c-9c15-4dc7-afee-1eef232eb733" },
  "toscana-region": { cite: "Regione Toscana", title: "Olio di oliva", venue: "Regione Toscana, agricultural production pages", url: "https://www.regione.toscana.it/produzioni-vegetali/olio-di-oliva" },
  oleadb: { cite: "OLEA databank", title: "Cultivar records", venue: "OLEA databank of olive germplasm", url: "https://www.oleadb.it/" },
  "aua-roussos": { cite: "Roussos, Agricultural University of Athens", title: "Olive cultivars (lecture notes, in Greek)", venue: "Agricultural University of Athens", url: "https://www.aua.gr/roussos/Roussos/pdf/Printing%20Lessons/Olive/9-CVs.pdf" },
  "arbeca-coop": { cite: "Cooperativa d'Arbeca", title: "Oliva Arbequina", venue: "Cooperativa d'Arbeca, Arbeca (Lleida)", url: "https://www.arbequina.coop/nuestro-aceite/oliva-arbequina/" },
  "olimono-coratina": OLIMONO("CORATINA", "Coratina"),
  "olimono-peranzana": OLIMONO("PERANZANA", "Peranzana"),
  "olimono-frantoio": OLIMONO("FRANTOIO", "Frantoio"),
  "olimono-leccino": OLIMONO("LECCINO", "Leccino"),
  "olimono-moraiolo": OLIMONO("MORAIOLO", "Moraiolo"),
  "olimono-nocellara": OLIMONO("NOCELLARA%20DEL%20BELICE", "Nocellara del Belice"),
  "ioc-coratina": IOC("italy/coratina", "Coratina"),
  "ioc-peranzana": IOC("italy/peranzana", "Peranzana"),
  "ioc-frantoio": IOC("italy/frantoio", "Frantoio"),
  "ioc-leccino": IOC("italy/leccino", "Leccino"),
  "ioc-nocellara": IOC("italy/nocellara-del-belice", "Nocellara del Belice"),
  "ioc-picholine": IOC("france/picholine-du-languedoc", "Picholine du Languedoc"),
  muzzalupo2012: {
    cite: "Muzzalupo (ed.), 2012",
    title: "Olive Germplasm: Italian Catalogue of Olive Varieties",
    venue: "IntechOpen",
    url: "https://doi.org/10.5772/54437",
  },
  speranza2022: {
    cite: "Speranza et al., 2022",
    title: "Peranzana Alta Daunia table olives",
    venue: "Foods 11: 2100",
    url: "https://doi.org/10.3390/foods11142100",
  },
  surano2023: {
    cite: "Surano et al., 2023",
    title: "Olive cultivars resistant to Xylella fastidiosa",
    venue: "Frontiers in Plant Science",
    url: "https://doi.org/10.3389/fpls.2023.1343876",
  },
  culture2020: {
    cite: "French Ministry of Culture, 2020",
    title: "La culture et la transformation des olives dans le pays de Nîmes",
    venue: "Inventaire du patrimoine culturel immatériel",
    url: "https://www.culture.gouv.fr/fr/Media/Medias-creation-rapide/La-culture-et-la-transformation-des-olives-dans-le-pays-de-Nimes.pdf",
  },
  grab2013: {
    cite: "GRAB, 2013",
    title: "Fiche variétale Oliviers",
    venue: "Groupe de Recherche en Agriculture Biologique",
    url: "https://www.grab.fr/wp-content/uploads/2013/09/Fiche-Olivier-pr-visite.pdf",
  },
  bajoub2017: {
    cite: "Bajoub et al., 2017",
    title: "In-Depth Two-Year Study of Phenolic Profile Variability among Olive Oils from Autochthonous and Mediterranean Varieties in Morocco",
    venue: "International Journal of Molecular Sciences 18(1): 52",
    url: "https://doi.org/10.3390/ijms18010052",
  },
  "ioc-koroneiki": IOC("greece/koroneiki", "Koroneiki"),
  "ioc-kalamon": IOC("greece/kalamon", "Kalamon"),
  "ioc-picual": IOC("spain/picual", "Picual"),
  "ioc-arbequina": IOC("spain/arbequina", "Arbequina"),
  "ioc-hojiblanca": IOC("spain/hojiblanca", "Hojiblanca"),
  "ioc-chetoui": IOC("tunisia/chetoui", "Chétoui"),
  "ioc-chemlali": IOC("tunisia/chemlali-sfax", "Chemlali Sfax"),
  "ioc-galega": IOC("portugal/galega-vulgar", "Galega Vulgar"),
  diamantakos2021: {
    cite: "Diamantakos et al., 2021",
    title: "A New Definition of the Term 'High-Phenolic Olive Oil' Based on Large Scale Statistical Data of Greek Olive Oils Analyzed by qNMR",
    venue: "Molecules 26: 1115",
    url: "https://doi.org/10.3390/molecules26041115",
  },
  martinez2026: {
    cite: "Martínez-Cañas et al., 2026",
    title: "Phenolic content of Picual, Arbequina and other olive oils by ripening stage, Tierra de Barros",
    venue: "Foods 15: 726",
    url: "https://doi.org/10.3390/foods15040726",
  },
  borges2019: {
    cite: "Borges et al., 2019",
    title: "Hojiblanca and Arbequina olive oils: harvest time and antioxidant properties",
    venue: "Antioxidants 8: 217",
    url: "https://doi.org/10.3390/antiox8070217",
  },
  dabbou2009: {
    cite: "Dabbou et al., 2009",
    title: "Comparison of the chemical composition and the organoleptic profile of virgin olive oil from Tunisian and introduced cultivars",
    venue: "Journal of the Science of Food and Agriculture 89: 1314–1325",
    url: "https://doi.org/10.1002/jsfa.3588",
  },
  revelou2021: {
    cite: "Revelou et al., 2021",
    title: "Manaki olive oils of the Peloponnese",
    venue: "Molecules 26: 4151",
    url: "https://doi.org/10.3390/molecules26144151",
  },
  sales2020: {
    cite: "Sales, Nunes and Vaz Patto, 2020",
    title: "Achievements and Challenges towards a Sustainable Conservation and Use of 'Galega vulgar' Olea europaea Variety",
    venue: "Agronomy 10: 1467",
    url: "https://doi.org/10.3390/agronomy10101467",
  },
  diez2016: {
    cite: "Díez et al., 2016",
    title: "Cultivar and Tree Density As Key Factors in the Long-Term Performance of Super High-Density Olive Orchards",
    venue: "Frontiers in Plant Science 7: 1226",
    url: "https://doi.org/10.3389/fpls.2016.01226",
  },
  olivaterm: {
    cite: "University of Jaén, OlivaTerm",
    title: "OlivaTerm: olive growing and olive oil terminology",
    venue: "Universidad de Jaén, 2024",
    url: "https://olivaterm.ujaen.es/",
  },
  dilecce2020: {
    cite: "Di Lecce et al., 2020",
    title: "Eleven Monovarietal Extra Virgin Olive Oils from Olives Grown and Processed under the Same Conditions",
    venue: "Foods 9(7): 904",
    url: "https://doi.org/10.3390/foods9070904",
  },
  peres2016: {
    cite: "Peres et al., 2016",
    title: "Phenolic compounds of 'Galega Vulgar' and 'Cobrançosa' olive oils along early ripening stages",
    venue: "Food Chemistry 211: 51–58",
    url: "https://doi.org/10.1016/j.foodchem.2016.05.022",
  },
  miho2021: {
    cite: "Miho et al., 2021",
    title: "Influence of genetic and interannual factors on the phenolic profiles of virgin olive oils",
    venue: "Food Chemistry 342: 128357",
    url: "https://doi.org/10.1016/j.foodchem.2020.128357",
  },
};

// One orchard, one method: Miho et al. 2021, World Olive Germplasm Bank,
// Córdoba. Sum of nine phenols by LC-MS/MS, mg/kg, mean of three harvests
// (Table 1). Only the eight atlas varieties the study grew.
export const LIKE_FOR_LIKE: { source: keyof typeof SOURCES; rows: { slug: VarietySlug; total: number }[] } = {
  source: "miho2021",
  rows: [
    { slug: "kalamon", total: 2514 },
    { slug: "coratina", total: 2425 },
    { slug: "koroneiki", total: 2132 },
    { slug: "chetoui", total: 2122 },
    { slug: "frantoio", total: 1944 },
    { slug: "arbequina", total: 1148 },
    { slug: "picual", total: 831 },
    { slug: "hojiblanca", total: 812 },
  ],
};

export const VARIETIES: Variety[] = [
  { slug: "coratina", name: "Coratina", country: "italy", lon: 16.41, lat: 41.15, label: { dx: 18, dy: 26 }, intensity: 3, uses: ["finishing"], attimo: { oil: "coratina", href: "/product/coratina", current: true }, indexNames: ["Coratina"], indexBlends: [], polyphenols: { low: 332, high: 809, mean: 546, method: "folin", source: "olimono-coratina", basis: "olimono" }, factSources: ["ioc-coratina", "muzzalupo2012"] },
  { slug: "peranzana", name: "Peranzana", country: "italy", lon: 15.29, lat: 41.69, label: { dx: 16, dy: -22 }, intensity: 2, uses: ["allround", "table"], attimo: { oil: "peranzana", href: "/product/peranzana", current: true }, indexNames: ["Peranzana"], indexBlends: ["fratelli-carbone-equilibrato-2627"], polyphenols: { low: 206, high: 655, mean: 396, method: "folin", source: "olimono-peranzana", basis: "olimono" }, factSources: ["ioc-peranzana", "muzzalupo2012", "speranza2022"] },
  { slug: "frantoio", name: "Frantoio", country: "italy", lon: 10.9, lat: 43.8, label: { dx: -20, dy: -30 }, intensity: 2, uses: ["allround"], attimo: null, indexNames: ["Frantoio"], indexBlends: [], polyphenols: { low: 157, high: 715, mean: 509, method: "folin", source: "olimono-frantoio", basis: "olimono" }, factSources: ["ioc-frantoio"] },
  { slug: "leccino", name: "Leccino", country: "italy", lon: 11.55, lat: 43.4, label: { dx: -40, dy: 30 }, intensity: 1, uses: ["cooking", "allround"], attimo: null, indexNames: ["Leccino"], indexBlends: ["marina-palusci-novus-2627"], polyphenols: { low: 217, high: 728, mean: 440, method: "folin", source: "olimono-leccino", basis: "olimono" }, factSources: ["ioc-leccino", "surano2023"] },
  { slug: "moraiolo", name: "Moraiolo", country: "italy", lon: 12.65, lat: 42.95, label: { dx: 22, dy: -34 }, intensity: 3, uses: ["finishing"], attimo: null, indexNames: ["Moraiolo"], indexBlends: [], polyphenols: { low: 270, high: 632, mean: 423, method: "folin", source: "olimono-moraiolo", basis: "olimono" }, factSources: ["muzzalupo2012"] },
  { slug: "nocellara", name: "Nocellara del Belice", country: "italy", lon: 12.79, lat: 37.68, label: { dx: 92, dy: 30 }, intensity: 2, uses: ["allround", "table"], attimo: { oil: "nocellara", href: "/product/nocellara", current: false }, indexNames: ["Nocellara", "Nocellara del Belice"], indexBlends: [], polyphenols: { low: 136, high: 581, mean: 330, method: "folin", source: "olimono-nocellara", basis: "olimono" }, factSources: ["ioc-nocellara"] },
  { slug: "picholine", name: "Picholine", country: "france", lon: 4.36, lat: 43.84, label: { dx: 0, dy: -28 }, intensity: 2, uses: ["allround", "table"], attimo: null, indexNames: ["Picholine"], indexBlends: [], polyphenols: null, factSources: [] },
  { slug: "koroneiki", name: "Koroneiki", country: "greece", lon: 21.96, lat: 36.8, label: { dx: -48, dy: 26 }, intensity: 3, uses: ["finishing"], attimo: null, indexNames: ["Koroneiki"], indexBlends: [], polyphenols: { mean: 434, high: 2637, method: "nmr", source: "diamantakos2021", basis: "greekKoroneiki" }, factSources: [] },
  { slug: "manaki", name: "Manaki", country: "greece", lon: 22.65, lat: 37.6, label: { dx: 36, dy: -24 }, intensity: 1, uses: ["allround"], attimo: null, indexNames: ["Manaki"], indexBlends: [], polyphenols: { mean: 260, method: "nmr", source: "diamantakos2021", basis: "greekManaki" }, factSources: [] },
  { slug: "kalamon", name: "Kalamon", country: "greece", lon: 22.11, lat: 37.04, label: { dx: 40, dy: 26 }, intensity: 3, uses: ["table", "finishing"], attimo: null, indexNames: ["Kalamon"], indexBlends: [], polyphenols: { mean: 770, high: 4003, method: "nmr", source: "diamantakos2021", basis: "greekKalamon" }, factSources: [] },
  { slug: "picual", name: "Picual", country: "spain", lon: -3.79, lat: 37.77, label: { dx: 24, dy: -24 }, intensity: 3, uses: ["finishing", "cooking"], attimo: { oil: "picual", href: "/product/picual", current: true }, indexNames: ["Picual"], indexBlends: [], polyphenols: { low: 409, high: 476, method: "folin", source: "martinez2026", basis: "badajoz" }, factSources: [] },
  { slug: "arbequina", name: "Arbequina", country: "spain", lon: 0.92, lat: 41.54, label: { dx: 0, dy: -26 }, intensity: 1, uses: ["cooking", "allround"], attimo: null, indexNames: ["Arbequina"], indexBlends: [], polyphenols: { low: 150, high: 323, method: "folin", source: "martinez2026", basis: "badajoz" }, factSources: [] },
  { slug: "hojiblanca", name: "Hojiblanca", country: "spain", lon: -4.55, lat: 37.2, label: { dx: -10, dy: 30 }, intensity: 2, uses: ["allround", "table"], attimo: null, indexNames: ["Hojiblanca"], indexBlends: [], polyphenols: { low: 367, high: 405, method: "folin", source: "borges2019", basis: "estepa" }, factSources: [] },
  { slug: "chetoui", name: "Chétoui", country: "tunisia", lon: 10.1, lat: 36.81, label: { dx: -40, dy: 30 }, intensity: 3, uses: ["finishing"], attimo: null, indexNames: ["Chetoui", "Chétoui"], indexBlends: [], polyphenols: { low: 398, high: 446, method: "unstated", source: "dabbou2009", basis: "tunisia" }, factSources: [] },
  { slug: "galega", name: "Galega", country: "portugal", lon: -8.0, lat: 39.1, label: { dx: 0, dy: -26 }, intensity: 1, uses: ["allround", "cooking"], attimo: null, indexNames: ["Galega", "Galega Vulgar"], indexBlends: [], polyphenols: null, factSources: [] },
];

export const varietyBySlug = (slug: string) => VARIETIES.find((v) => v.slug === slug);

// ── Addresses ──────────────────────────────────────────────────────────────
export type VarietyLang = "en" | "de" | "fr" | "sv" | "da" | "nl" | "pl" | "cs";
export const VARIETY_HUB_SLUGS: Record<VarietyLang, string> = {
  en: "/varieties",
  de: "/de/olivensorten",
  fr: "/fr/varietes-olives",
  sv: "/se/olivsorter",
  da: "/dk/olivensorter",
  nl: "/nl/olijfsoorten",
  pl: "/pl/odmiany-oliwek",
  cs: "/cz/odrudy-oliv",
};
export const LIVE_LANGS: VarietyLang[] = ["en"];
const ORIGIN = "https://attimo-oil.com";
export const hubHrefFor = (lang: string) => VARIETY_HUB_SLUGS[lang as VarietyLang] ?? VARIETY_HUB_SLUGS.en;
export const varietyHrefFor = (lang: string, slug: VarietySlug) => `${hubHrefFor(lang)}/${slug}`;
export const hubHreflangs = () => [
  ...LIVE_LANGS.map((l) => ({ hreflang: l, href: ORIGIN + VARIETY_HUB_SLUGS[l] })),
  { hreflang: "x-default", href: ORIGIN + VARIETY_HUB_SLUGS.en },
];
export const varietyHreflangs = (slug: VarietySlug) => [
  ...LIVE_LANGS.map((l) => ({ hreflang: l, href: ORIGIN + varietyHrefFor(l, slug) })),
  { hreflang: "x-default", href: ORIGIN + varietyHrefFor("en", slug) },
];
