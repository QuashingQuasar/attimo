// English copy and the content type for /polyphenol-index. The locale files
// (de, fr, sv, da, nl) hold the strings that have an approved translation;
// index.ts fills the rest from this file until the English is approved.
import type { MethodId } from "../polyphenolStandard";

/** A locale file: any subset of the page copy. */
export type LocaleIndexContent = { lang: string; entryNotes: Record<string, string>; [section: string]: unknown };

export type IndexContent = {
  lang: string;
  meta: { title: string; description: string };
  nav: { ranking: string; method: string; full: string; totals: string; who: string; submit: string };
  hero: {
    eyebrow: string; // "The Olive Oil Polyphenol Index"
    edition: string; // "2025/26 harvest"
    h1: string;
    lead: string;
    ctaRanking: string;
    ctaSubmit: string;
    living: string;
    updateNote: string;
    lastUpdate: string; // "Last update {verified}"
  };
  strip: {
    producers: string; producersValue: string; // "{n}, from {c} countries"
    rankedBy: string; rankedByValue: string;
    everyFigure: string; everyFigureValue: string;
    edition: string; editionValue: string; // "{edition} · {next} follows the new pressings"
  };
  method: {
    eyebrow: string; h2: string; lead: string;
    rulesLabel: string;
    rules: { title: string; body: string }[];
    chartEyebrow: string; chartTitle: string; chartTotal: string; chartNote: string;
  };
  index: {
    eyebrow: string; h2: string; lead: string; // h2: "{n} oils with …"
    ourOil: string; compounds: string; total: string;
    harvest: string; price: string; notListed: string; labReport: string; viewable: string; nonePublished: string;
    byMethod: string; // "{v} by {m}"
    alsoInRange: string;
    hubPre: string; hubLink: string;
    // The standard view: figures on IOC Method 2 beside the published ones.
    converted: string; // pill on a converted card
    measuredBy: string; // "Measured by {m}"
    published: string; // "Published: {v} by {m}"
    asPublished: string; // "As published, {m}"
    notConverted: string;
    range: string; // "Range {low} to {high}"
    lab: string; labNotNamed: string;
    reportPending: string;
    previous: string; // row label
    previousCompounds: string; // "{v} oleocanthal + oleacein"
    previousTotal: string; // "{v} total"
    totalTip: string; compoundsTip: string;
  };
  unranked: {
    eyebrow: string; h2: string; lead: string; // h2: "{n} producers …"
    harvest: string; labViewable: string; noLab: string; priceNotListed: string;
    published: string; // "published {v}, {m}"
    asPublished: string; // "{m}, as published"
  };
  table: {
    h2: string; lastUpdated: string; // "Last updated {verified}"
    cols: string[]; // 8
    notPublished: string; viewable: string; none: string; notListed: string;
    footnotePre: string; footnotePost: string; // around the JSON link
    published: string; // "published {v}"
    legend: string;
  };
  value: { col: string; cardLabel: string; note: string }; // {fx} = ECB rate date
  explorer: { search: string; origin: string; availability: string; price: string; eu: string; uk: string; us: string; none: string; all: string; bands: string[]; showing: string; reset: string; sortHint: string; available: string; notStated: string };
  /** The methods section: IOC Method 2 as the standard, and how every other method converts to it. */
  totals: {
    eyebrow: string; h2: string; lead: string;
    cols: { method: string; check: string; compounds: string; total: string; basis: string; oils: string };
    // One row per method. The factors themselves are printed from CONVERSION.
    methods: { id: MethodId; name: string; tag: string; what: string; check: string; basis: string }[];
    measured: string; notConverted: string; noOils: string;
    oleocanthal: string; oleacein: string;
    variantNote: string;
    pairEyebrow: string; pairH3: string; pairBody: string; methodsCta: string;
    pairTotal: string; pairCompounds: string;
    apart: string; // "{pct}% apart"
    pairNote: string;
  };
  /** Hover text wherever a method is named. */
  methodTips: Record<MethodId, string>;
  who: {
    eyebrow: string; h2: string; lead: string;
    cols: string[]; // 5
    elsewhereLabel: string; elsewhereBody: string;
    nothingLabel: string; nothingBody: string; // "As of {verified}: …"
    closing: string;
  };
  submit: { eyebrow: string; h2: string; body: string; cta: string; mailSubject: string; mailBody: string };
  faq: { heading: string; items: { question: string; answer: string }[] };
  sources: { summary: string; introPre: string; introLink: string; introPost: string };
  methodNotStated: string;
  /** Per-entry commentary, keyed by the YAML id. */
  entryNotes: Record<string, string>;
};

export const en: IndexContent = {
  lang: "en",
  meta: {
    title: "The Olive Oil Polyphenol Index: every brand that publishes its numbers, ranked",
    description: "{n} olive oil producers publish polyphenol figures for their current oil. Ranked by oleocanthal + oleacein on one standard, IOC Method 2, with every published figure linked to the producer's own page or lab report.",
  },
  nav: { ranking: "Ranking", method: "Method", full: "Full index", totals: "Methods", who: "Who publishes", submit: "Submit an oil" },
  hero: {
    eyebrow: "The Olive Oil Polyphenol Index",
    edition: "2025/26 harvest",
    h1: "Every olive oil brand that publishes its polyphenol numbers, ranked",
    lead: "The producers we found that publish a polyphenol figure for their current oil, ranked by the two documented compounds. Every figure is stated on one lab method, the International Olive Council's Method 2. Figures measured another way are converted and marked ~. Every number links to the producer's own page or lab report.",
    ctaRanking: "See the ranking",
    ctaSubmit: "Submit an oil",
    living: "Living index",
    updateNote: "Updated regularly as new results and harvests come in",
    lastUpdate: "Last update {verified}",
  },
  strip: {
    producers: "Producers listed", producersValue: "{n}, from {c} countries",
    rankedBy: "Ranked by", rankedByValue: "oleocanthal + oleacein, mg/kg",
    everyFigure: "Standard", everyFigureValue: "IOC Method 2 · other methods converted, marked ~",
    edition: "Edition", editionValue: "{edition} · {next} results added as they are published",
  },
  method: {
    eyebrow: "How the ranking works",
    h2: "One standard for every oil: IOC Method 2",
    lead: "Labs measure polyphenols in several ways, and the same oil gets a different number from each. The International Olive Council (IOC) sets olive oil's official test methods. In 2022 it published Method 2, which measures each polyphenol in its real weight, oleocanthal and oleacein included. This index states every oil on Method 2. An oil tested another way keeps its published figure, next to an estimate of what Method 2 would read: marked ~ and shown with its range. The ranking runs on oleocanthal + oleacein, so an oil is ranked once its producer publishes both.",
    rulesLabel: "Three rules decide who is in",
    rules: [
      { title: "Published by the producer", body: "On the producer's own site. Retailer listings and award registries don't count." },
      { title: "Current or previous harvest", body: "Polyphenols decline as oil ages. A 2022 figure describes an oil that no longer exists." },
      { title: "Any lab method, named", body: "The method and the lab are printed with every figure. Other methods are converted to IOC Method 2. Oils with a total and no compounds are listed, unranked." },
    ],
    chartEyebrow: "The ranked index",
    chartTitle: "Oleocanthal + oleacein, mg/kg, on IOC Method 2",
    chartTotal: "total",
    chartNote: "Solid bar: measured by IOC Method 2. Outlined bar: converted from the method named beside it. Grey: total polyphenols on the same basis.",
  },
  index: {
    eyebrow: "The index",
    h2: "{n} oils with documented oleocanthal and oleacein",
    lead: "Each card shows total polyphenols and the two compounds on IOC Method 2, the figures as the producer published them, the lab, and the document behind them. We make olive oil ourselves and our Coratina is here, held to the same format and the same rules as everyone else.",
    ourOil: "our oil", compounds: "Oleocanthal + oleacein", total: "Total polyphenols",
    harvest: "Harvest", price: "Price", notListed: "not listed", labReport: "Lab report", viewable: "Viewable", nonePublished: "None published",
    byMethod: "{v} by {m}",
    alsoInRange: "Also in range",
    hubPre: "Our own Coratina, with its two sister varieties and every lab report:",
    hubLink: "high-polyphenol olive oil by ATTIMO",
    converted: "converted",
    measuredBy: "Measured by {m}",
    published: "Published: {v} by {m}",
    asPublished: "As published, {m}",
    notConverted: "Not converted",
    range: "Range {low} to {high}",
    lab: "Lab", labNotNamed: "not named",
    reportPending: "Lab report being added",
    previous: "Previous harvest",
    previousCompounds: "{v} oleocanthal + oleacein",
    previousTotal: "{v} total",
    totalTip: "All the polyphenols the lab counted, in milligrams per kilo of oil, stated on IOC Method 2. A figure with ~ is converted from the method the producer's lab used.",
    compoundsTip: "Oleocanthal and oleacein added together: the two best-studied polyphenols in olive oil. Oleocanthal causes the peppery catch in your throat. Stated on IOC Method 2. A figure with ~ is converted from the method the producer's lab used.",
  },
  unranked: {
    eyebrow: "Stated totals only",
    h2: "{n} producers publish a total and no compounds",
    lead: "An oil enters the ranking once its producer publishes both compounds. Totals with a named method are converted to IOC Method 2. A total with no stated method stays as published.",
    harvest: "harvest", labViewable: "Lab report viewable", noLab: "No lab report", priceNotListed: "price not listed",
    published: "published {v}, {m}",
    asPublished: "{m}, as published",
  },
  table: {
    h2: "Full index", lastUpdated: "Last updated {verified}",
    cols: ["#", "Brand · oil", "Oleocanthal + oleacein", "Total", "Method", "Harvest", "Lab report", "Price"],
    notPublished: "not published", viewable: "viewable", none: "none", notListed: "not listed",
    footnotePre: "Figures verified on the producers' own pages in {verified}. Machine-readable copy at",
    footnotePost: ", CC BY 4.0.",
    published: "published {v}",
    legend: "~ marks a figure converted to IOC Method 2. The small figure under it is the one the producer published.",
  },
  value: { col: "€ per 100 mg", cardLabel: "Value: € per 100 mg oleocanthal + oleacein", note: "Value: the price divided by the milligrams of oleocanthal + oleacein in the bottle (figure × bottle size × 0.916 kg/l), in euros per 100 mg. Other currencies converted at the ECB rate of {fx}." },
  explorer: { search: "Search brand, oil or country", origin: "Origin", availability: "Available in", price: "Price per 500 ml", eu: "Europe", uk: "United Kingdom", us: "United States", none: "Not stated", all: "All", bands: ["Under €25", "€25 to €50", "Over €50", "Not listed"], showing: "{n} of {total} oils", reset: "Reset", sortHint: "Click a column to sort", available: "Available in", notStated: "not stated" },
  totals: {
    eyebrow: "The methods",
    h2: "How each lab method converts to IOC Method 2",
    lead: "Method 2 is the reference because the IOC publishes the full procedure, so anyone can check how a figure was produced, and because it reports each compound in its real weight. Every other method on this page is converted with the factors below. Each factor comes from the few oils that were tested by two methods, which is why every converted figure carries a range.",
    cols: { method: "Method", check: "Who can check it", compounds: "Oleocanthal + oleacein", total: "Total", basis: "Based on", oils: "In this index" },
    methods: [
      { id: "IOC-2", name: "IOC Method 2", tag: "The standard", what: "The oil's polyphenols are separated and each compound is measured against its own reference value. Published by the International Olive Council in 2022 as COI/T.20/Doc. No 29/Rev. 2.", check: "Anyone. It is a published international standard.", basis: "The reference itself." },
      { id: "NMR", name: "NMR", tag: "Close on the two compounds", what: "Reads the magnetic signal of the whole sample and weighs a long list of phenolic compounds at once. Run by the University of Athens and the World Olive Center for Health.", check: "Anyone. It is published in scientific journals, and it is not an official IOC method.", basis: "Compounds: three oils measured by NMR and by calibrated HPLC agreed within about 10% (Molecules, 2021). Total: two Puglian Coratinas of the 2026/27 harvest, one tested by each method. No oil has been published under both yet, so the total carries the widest range." },
      { id: "LC-MS/MS", name: "Mass spectrometry (LC-MS/MS)", tag: "Close in principle", what: "Separates the compounds, identifies each one by its mass and measures it against its own reference standard.", check: "The technique is published. Each lab sets its own procedure.", basis: "It weighs the molecule itself, as Method 2 and NMR do. No oil tested by both is on record, so the range is set wider than for NMR." },
      { id: "IOC-1", name: "IOC Method 1", tag: "Reads the compounds low", what: "The IOC's older, quicker method. It reports every compound as if it were tyrosol, a small polyphenol.", check: "Anyone. It is a published IOC method, and the IOC states that it may underestimate the true value.", basis: "Compounds: one oil measured by the IOC HPLC method and by NMR, and the IOC's own response factors for oleocanthal and oleacein. Total: two oils with an HPLC and an NMR total." },
      { id: "Internal", name: "Internal lab method", tag: "Cannot be checked", what: "A procedure a lab developed for itself and has not published.", check: "Nobody outside the lab.", basis: "Our own Coratina 2025/26 was tested by IOC Method 1 and by the lab's internal method on one report: 190 + 151 against 471 + 336. We published the internal figures at the time. The index converts the Method 1 figures and shows the internal ones as published." },
      { id: "Folin-Ciocalteu", name: "Folin-Ciocalteu", tag: "Total only", what: "A colour test. A reagent turns blue in proportion to all phenolic compounds together, so it names no single compound.", check: "Anyone. It is a published classic method.", basis: "No oil tested by Folin-Ciocalteu and by Method 2 is on record." },
    ],
    measured: "Measured", notConverted: "Not converted yet", noOils: "none",
    oleocanthal: "oleocanthal", oleacein: "oleacein",
    variantNote: "A figure with no stated method stays as published. A report that names HPLC or the IOC method without saying which variant is converted with a range that covers both Method 1 and Method 2:",
    pairEyebrow: "Same oil, two methods",
    pairH3: "Three oils show how far two methods read apart",
    pairBody: "Each pair is one oil tested twice. Pairs like these are the data behind the factors above, and every producer that publishes one narrows the ranges.",
    methodsCta: "How polyphenols are measured",
    pairTotal: "total polyphenols", pairCompounds: "oleocanthal + oleacein",
    apart: "{pct}% apart",
    pairNote: "mg/kg, 2025/26 harvest. Olivea: two published certificates. PJ Kabos: figures stated in product copy, no certificate. ATTIMO: one Chemiservice report with both methods printed.",
  },
  methodTips: {
    "IOC-2": "IOC Method 2: the International Olive Council's current method, published in 2022. It measures each polyphenol in its real weight. This index uses it as the standard.",
    "IOC-1": "IOC Method 1: the International Olive Council's older, quicker method. It reports every compound as if it were tyrosol, and the IOC states that it may underestimate the true value.",
    IOC: "The International Olive Council's HPLC method. The report doesn't say whether Method 1 or Method 2 was used, so the converted range covers both.",
    NMR: "NMR weighs a long list of phenolic compounds at once, heavy ones included. Run by the University of Athens and the World Olive Center for Health. It is published in journals and is not an official IOC method.",
    HPLC: "HPLC separates the oil and measures each compound one by one. The producer doesn't name the exact procedure, so the converted range is wide.",
    "LC-MS/MS": "Mass spectrometry: it identifies each compound by its mass and measures it against its own reference standard.",
    "Folin-Ciocalteu": "A colour test that estimates all phenolic compounds together. It names no single compound, so it gives no oleocanthal or oleacein figure.",
    Internal: "A procedure the lab developed for itself and has not published, so nobody outside the lab can check how the figure was produced.",
    "not stated": "The producer doesn't say how the figure was measured, so it stays as published.",
  },
  who: {
    eyebrow: "Why almost nobody publishes",
    h2: "Publishing is itself the signal",
    lead: "Polyphenol content is the closest thing olive oil has to a measurable quality signal. It predicts bitterness and pungency, decides whether an oil qualifies for the EU's only approved olive oil health claim, and declines with age. Most producers publish nothing, and the reason is structural: late-harvest, high-yield production, the economics behind nearly every supermarket bottle, gives oil low in polyphenols. The brands on this page measured, and were willing to show the result.",
    cols: ["Who publishes what", "Total", "Oleocanthal", "Oleacein", "Report"],
    elsewhereLabel: "Numbers that exist, published by someone else",
    elsewhereBody: "Sparta Medicinal Olive Oil, 3,400 mg/kg per the World Olive Center's 2026 awards. Omfakion Plus, 2,006 to 2,101 with oleocanthal up to 1,534, per retailer listings. Evolia, around 2,012 per its Aristoleo award. PhenOLIV, 2,011, retailer listing only. Physis of Crete Korona, 1,477 NMR on a Polish retailer's page. None appears on the producer's own site, so none is in the index until that changes. Tricarico publishes full scans for its Coratina, from 2022, and is retired on the freshness rule.",
    nothingLabel: "The brands that publish nothing",
    nothingBody: "As of {verified}: De Carlo, whose product page praises \"the high value of polyphenols\" without stating one, Guglielmi, Castillo de Canena, Biolea, Filippo Berio and Frantoio Muraglia publish no number for any oil. Terra Creta's traceability tool returns acidity, peroxides and UV absorbance for your exact bottle, and no polyphenols.",
    closing: "No published number does not mean a poor oil. It means an unverifiable one. The producers above operate mills, commission analyses and see these figures every season. Leaving them unpublished is a choice.",
  },
  submit: {
    eyebrow: "Submit an oil",
    h2: "Produce an oil that qualifies, or found one we missed?",
    body: "Send the link to the published figures and the analysis. Entries are verified against the published source and added at the next update. Any accredited lab or university programme qualifies, whichever method it uses. Publishing oleocanthal and oleacein places an oil in the ranked index.",
    cta: "Email the index",
    mailSubject: "Polyphenol Index submission",
    mailBody: "Brand and oil:\nHarvest:\nLink to the published figures (producer's own site):\nLink to the lab report, if public:\n",
  },
  faq: {
    heading: "Questions about the index",
    items: [
      { question: "Which olive oil has the highest polyphenol content?", answer: "On oleocanthal + oleacein, stated on IOC Method 2: {topCompounds}. On total polyphenols, on the same basis: {topTotals}. A figure with ~ is converted from another lab method. Our own Coratina 2026/27, measured by IOC Method 2, reads {mineCompounds} and {mineTotal}. Higher totals exist in award registries, up to 3,400 mg/kg by NMR, but their producers publish nothing themselves." },
      { question: "What counts as a high polyphenol content?", answer: "The EU's approved health claim requires 5 mg of hydroxytyrosol and derivatives per 20 g of oil, roughly 250 mg/kg total polyphenols. The average supermarket oil sits at about 150 mg/kg. Everything in this index clears the claim threshold; the top entries carry around ten times a supermarket bottle." },
      { question: "Why do two labs give the same oil different numbers?", answer: "They use different methods. IOC Method 2 and NMR weigh each compound itself. IOC Method 1 reports every compound as if it were tyrosol, which the IOC states may underestimate the true value. Folin-Ciocalteu estimates all phenolic compounds together with a colour reaction. Two brands in this index publish the same oil under two methods, 20% and 48% apart. On the three oils measured both ways, oleocanthal by NMR and by calibrated HPLC agreed within about 10%." },
      { question: "What does ~ in front of a figure mean?", answer: "The lab used a method other than IOC Method 2, and the figure is our estimate of what Method 2 would read. The published figure and its method stay on the card beside it. The estimate comes with a range, because each conversion factor rests on the few oils that were tested by two methods." },
      { question: "Why is IOC Method 2 the standard here?", answer: "It is the International Olive Council's current method, published in full in 2022, so any lab can run it and anyone can check how a figure was produced. The IOC describes it as the method for the real concentration of polyphenols, for the EU health claim and for single compounds such as oleocanthal and oleacein." },
      { question: "What are oleocanthal and oleacein?", answer: "The two most-researched individual polyphenols in olive oil. Oleocanthal produces the peppery catch at the back of the throat and has documented anti-inflammatory activity; oleacein is an antioxidant studied for cardiovascular protection. The average supermarket oil carries about 45 mg/kg oleocanthal and 20 mg/kg oleacein (Da Ros et al., 2019: 25 extra virgin blends bought in Italian supermarkets)." },
      { question: "Does a higher number mean a better oil?", answer: "It means a more polyphenol-dense oil, which predicts bitterness, pungency and the researched health effects. It says nothing about defects, freshness at the moment you buy, or whether you will enjoy the taste; the top oils here are intense experiences. Quality still needs the basics: extra virgin grade, recent harvest, dark packaging." },
      { question: "Why is my favourite brand missing?", answer: "Either it publishes no polyphenol figure on its own site, which is the industry norm, or we missed it. The second has a fix: hello@attimo-oil.com." },
      { question: "How often is this page updated?", answer: "At every harvest cycle and whenever a producer submits or updates an analysis. Figures shown were verified on producers' own pages in September 2026." },
    ],
  },
  sources: {
    summary: "Method and sources",
    introPre: "Every published figure is copied from the producer's own page or certificate, in {verified}. Figures marked ~ are converted to IOC Method 2 with the factors in the methods section. ATTIMO's 2025/26 figures are read from its",
    introLink: "certificate record",
    introPost: "at build time. Submissions: hello@attimo-oil.com.",
  },
  methodNotStated: "method not stated",
  entryNotes: {
    "olive-oil-club-picholine": "A Dutch seller publishing the full certificate for a Tunisian Picholine. The two compounds sit at roughly 40% of a four-figure total; a Koroneiki from the same source reads 142 and 148.",
    "oleaphen-high-phenolic": "The highest documented compound pair in this index, measured by mass spectrometry at a university lab, with both molecules printed and the cultivar left unnamed. Sold as 5 ml monodoses rather than bottles, and the 2025 harvest is sold out.",
    "deliba-ottobratico": "A Calabrian mill publishing its full report under the EU method, with the two compounds printed under their chemical names. Small figures, complete documentation.",
    "laconiko-zoi": "The most striking compound figure in this index, oleocanthal at more than twenty times the average supermarket oil, documented, and second only to Oleaphen's mass-spectrometry pair. Greek-grown, US-sold, and regularly sold out.",
    "the-governor-limited": "Corfiot Lianolia with the strongest fully documented compound pair in the index, in both grades.",
    "attimo-coratina": "Our own oil, held to the same format as everyone else's. These values come from the chromatography family, which in the one published same-oil comparison on this page read oleocanthal well below NMR. This row is measured by the conservative method.",
    "kyoord-high-phenolic": "A US brand pressing Corfiot Lianolia, with compound values ahead of oils carrying much larger totals.",
    "pamako-monovarietal": "The largest NMR total in the index, 2,000 as published. Most of it is other derivative compounds, while the two headline molecules sit mid-field. High-altitude organic Tsounati.",
    "attimo-coratina-2627": "Our own oil, held to the same format as everyone else's. The 2026/27 harvest is measured by IOC Method 2, so its figures appear as the lab printed them. The 2025/26 figures we published earlier, 471 oleocanthal and 336 oleacein, came from the lab's internal method. The same report gives 190 and 151 by IOC Method 1, and the index converts those.",
    "olvlimits-green-machine-2627": "A Dutch brand bottling early-harvest Puglian Coratina. The 2026/27 certificate reads 1,733 in total by NMR, with the two headline compounds at about a sixth of it.",
    "olvlimits-green-machine": "A Dutch brand bottling early-harvest Puglian Coratina. A four-figure total with the two headline compounds at roughly a third of it.",
    "olivea-ultra-high-phenolic": "The same oil, analysed by NMR and by HPLC, with both documents published. The totals land 20% apart. Pairs like this one are the data behind the conversion factors on this page.",
    "sakellaropoulos-fyllikon": "The deepest publication record in olive oil. Certificates for every product, every year, for sixteen years. The second-largest NMR total in the index, built mostly on compounds other than the headline pair.",
    "pj-kabos-phenolic-shot": "The other dual-method publisher, 48% apart on the same oil, with no document and no compounds behind either figure.",
    "olio-intini-coratina": "A respected Puglian mill, and the thinnest four-figure claim on this page. No method, no document, no compounds.",
    "oro-del-desierto-picual": "The most systematic publisher outside the ranked index. The whole range (Picual 844 down to Lechín 507), every campaign, with the method's limitations stated by the producer itself. Folin measures no individual compounds, so a compound ranking is off the table by construction.",
    "oleum-crete-koroneiki": "The certificates it does show make the missing one more visible.",
    "morocco-gold": "Testing labs are named, the method is not. Both figures are theirs; we list both.",
    "rapunzel-polyphenolia": "The one supermarket-channel entry, from a German organic brand. A published number on a retail shelf is rarer than it sounds.",
    "blueprint-snake-oil": "A modest figure, published with a proper certificate. The document is real; the number is the number.",
  },
};

