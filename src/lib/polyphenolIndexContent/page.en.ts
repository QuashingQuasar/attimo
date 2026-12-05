// English copy for the sections of the redesigned Index page that sit below
// the board: how the index ranks oils, how each lab method is read, who
// publishes, submit, FAQ and sources. Carried over from the live page
// (en.ts) and the board copy (board.en.ts), rewritten where the standard
// changed: the index now ranks on total polyphenols stated on IOC Method 2.
// Headings and titles avoid commas: the display face (UDC Working Man Sans)
// draws a comma almost like a full stop.
// Strings with {tokens} are filled at render time.
import type { MethodId } from "../polyphenolStandard";

export const pageCopy = {
  board: {
    eyebrow: "The Olive Oil Polyphenol Index",
    tableSummary: "All ranked oils as a table",
    tableCols: ["Harvest", "#", "Oil", "Total polyphenols, IOC Method 2", "Oleocanthal", "Oleacein", "As the lab printed", "Lab", "Report"],
    tableNote: "~ marks a figure estimated on IOC Method 2 from the lab's own method. Machine-readable copy at",
    licence: "CC BY 4.0.",
    viewable: "viewable", none: "none", pending: "being added",
    unrankedH2: "Listed without a rank",
    unrankedLead: "These producers publish a polyphenol figure that cannot be placed on the scale: the method is not stated, or it is one the index cannot convert. Each is listed as printed.",
    unrankedCols: ["Harvest", "Oil", "As the lab printed", "Why it has no rank", "Report"],
  },
  rules: {
    eyebrow: "How the index ranks oils",
    h2: "Every oil is ranked on one scale and backed by its lab report",
    lead: "We make olive oil ourselves. ATTIMO Coratina is in this index, held to the same format and the same rules as everyone else.",
    items: [
      { title: "The producer publishes it", body: "The figure comes from the producer's own page or lab report. Award registries and retailer listings don't count." },
      { title: "Each harvest is ranked on its own", body: "Every year's fruit is different, and polyphenols fall as oil ages. A 2022 figure describes an oil that no longer exists." },
      { title: "Ranked on total polyphenols on IOC Method 2", body: "IOC Method 2 is the International Olive Council's current method, published in full in 2022, so any lab can run it and anyone can check how a figure was produced. A figure from another method is converted to Method 2, marked ~ and given its likely range. The figure the lab printed stays on the oil's sheet." },
      { title: "Oleocanthal and oleacein shown on their own", body: "Oleocanthal causes the peppery catch at the back of the throat and has documented anti-inflammatory activity. Oleacein is an antioxidant studied for cardiovascular protection. Named compounds agree across lab methods far more closely than totals do, so every card shows them next to the total." },
      { title: "No stated method means no rank", body: "A figure printed by Folin-Ciocalteu, by a lab's own unpublished method or with no method stated cannot be converted. Those oils are listed as printed, without a rank." },
    ],
  },
  methods: {
    eyebrow: "How each lab method is read",
    h2: "The same oil, read by five lab methods",
    lead: "Labs test polyphenols in different ways, and the same oil gets a different number from each. Take an oil that holds {base} mg/kg of total polyphenols on IOC Method 2. This is what each method would most likely print for it, and the range it could fall in.",
    axis: "mg/kg total polyphenols, as the lab would print it",
    factor: "The index multiplies its total by {f}, within a range of {low} to {high}.",
    factorOne: "The index uses its figures as printed.",
    rows: {
      "IOC-2": { name: "IOC Method 2", verdict: "The scale", line: "The International Olive Council's current method. Each compound is measured in its real weight.", basis: "" },
      NMR: { name: "NMR", verdict: "Reads higher", line: "Weighs a long list of phenolic compounds at once. Run by the University of Athens and the World Olive Center for Health. It is published in journals and is not an official IOC method.", basis: "Its total counts compounds that Method 2 leaves out, so it lands higher on the same oil. The two named compounds carry over: three oils tested by NMR and by calibrated HPLC agreed within about 10% (Molecules, 2021)." },
      "LC-MS/MS": { name: "Mass spectrometry", verdict: "Reads close with a wider margin", line: "Identifies each compound by its mass and measures it against its own reference standard.", basis: "It weighs the molecule itself, as Method 2 does. No oil tested both ways is on record, so the range is set wide." },
      "IOC-1": { name: "IOC Method 1", verdict: "Reads higher on totals", line: "The IOC's older, quicker method. It reports every compound as if it were tyrosol.", basis: "Set from one oil tested by the IOC's HPLC method and by NMR, and from the IOC's own response factors for the two named compounds." },
      IOC: { name: "IOC method without its variant", verdict: "Wide range", line: "A report that names the IOC method or HPLC without saying which variant.", basis: "The range covers both Method 1 and Method 2." },
    } as Partial<Record<MethodId, { name: string; verdict: string; line: string; basis: string }>>,
    offH3: "Methods the index does not convert",
    off: [
      { name: "Folin-Ciocalteu", line: "A colour test for all phenolic compounds together. It names no single compound, and no oil tested both by Folin-Ciocalteu and by Method 2 is on record." },
      { name: "Internal lab method", line: "A procedure a lab developed for itself and has not published, so nobody outside the lab can check it. Our own Coratina 2025/26 was tested both ways on one report: 190 + 151 by IOC Method 1, 471 + 336 by the lab's internal method." },
      { name: "No method stated", line: "The producer doesn't say how the figure was measured." },
    ],
    cta: "How polyphenols are measured",
  },
  submit: {
    eyebrow: "Submit an oil",
    h2: "Produce an oil that qualifies, or found one we missed?",
    body: "Send the link to the published figures and the analysis. Entries are verified against the published source and added at the next update. Any accredited lab or university programme qualifies. A lab report that names its method places an oil in the ranking.",
    cta: "Email the index",
    mailSubject: "Polyphenol Index submission",
    mailBody: "Brand and oil:\nHarvest:\nLink to the published figures (producer's own site):\nLink to the lab report, if public:\n",
  },
};
export type PageCopy = typeof pageCopy;
