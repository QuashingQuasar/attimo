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
    unrankedLead: "{n} producers publish a polyphenol figure without a method the index can convert. Their figures appear here as printed.",
    unrankedCols: ["Harvest", "Oil", "As the lab printed", "Why it has no rank", "Report"],
  },
  rules: {
    eyebrow: "How the index ranks oils",
    h2: "Every oil is ranked on one scale and backed by its lab report",
    lead: "An oil enters the index after four checks. We make olive oil ourselves and our Coratina is here, held to the same format and the same rules as everyone else.",
    gates: [
      { q: "On the producer's own page?", a: "Award registries and retailer listings don't count." },
      { q: "From this harvest or the last?", a: "Polyphenols fall as oil ages." },
      { q: "Method stated and convertible?", a: "IOC Method 1 or 2, NMR, mass spectrometry or HPLC." },
      { q: "Placed on IOC Method 2", a: "A converted figure gets ~ and its likely range." },
    ],
    outcomes: [
      { tone: "out", label: "Not in the index", when: "Fails check 1 or 2" },
      { tone: "list", label: "Listed without a rank", when: "Fails check 3: Folin-Ciocalteu, a lab's own method, or no method" },
      { tone: "rank", label: "Ranked in its harvest", when: "On total polyphenols, with oleocanthal and oleacein shown beside it" },
    ],
  },
  who: {
    lead: "Most producers publish no polyphenol figure. Most supermarket oil is pressed from olives picked late, when they give the most oil and hold the fewest polyphenols.",
    publishLabel: "producers publish their own lab figures",
    elsewhereLabel: "Higher figures you may see quoted elsewhere",
    elsewhere: [
      { name: "Sparta Medicinal", figure: "3,400", source: "World Olive Center awards, 2026" },
      { name: "Omfakion Plus", figure: "2,006 to 2,101", source: "Retailer listings" },
      { name: "Evolia", figure: "~2,012", source: "Aristoleo award" },
      { name: "PhenOLIV", figure: "2,011", source: "Retailer listing" },
      { name: "Physis of Crete Korona", figure: "1,477", source: "A Polish retailer, NMR" },
    ],
    elsewhereNote: "None of these figures is on the producer's own site, so none is in the index until that changes.",
  },
  methods: {
    eyebrow: "How each lab method is read",
    h2: "Each lab method gives the same oil a different total",
    lead: "An oil with {base} mg/kg of polyphenols on IOC Method 2 would most likely print about {nmr} by NMR, {m1} by IOC Method 1 and {ms} by mass spectrometry.",
    axis: "mg/kg total polyphenols, as the lab would print it",
    factor: "The index multiplies its total by {f}, within a range of {low} to {high}.",
    factorOne: "The index uses its figures as printed.",
    rows: {
      "IOC-2": { name: "IOC Method 2", verdict: "The scale", line: "The International Olive Council's current method. Each compound is measured in its real weight.", basis: "" },
      NMR: { name: "NMR", verdict: "Reads higher", line: "Weighs a long list of phenolic compounds at once. Run by the University of Athens and the World Olive Center for Health. It is published in journals and is not an official IOC method.", basis: "Its total counts compounds that Method 2 leaves out, so it reads higher on the same oil. Oleocanthal and oleacein read the same on both: three oils tested both ways agreed within about 10% (Molecules, 2021)." },
      "LC-MS/MS": { name: "Mass spectrometry", verdict: "Reads about the same", line: "Identifies each compound by its mass and measures it against its own reference standard.", basis: "It weighs the molecule itself, as Method 2 does. No oil tested both ways is on record, so the range is set wide." },
      "IOC-1": { name: "IOC Method 1", verdict: "Reads higher on totals", line: "The IOC's older, quicker method. It reports every compound as if it were tyrosol.", basis: "Based on one oil tested by both IOC Method 1 and NMR." },
      IOC: { name: "IOC method without its variant", verdict: "Wide range", line: "A report that names the IOC method or HPLC without saying which variant.", basis: "The range covers both Method 1 and Method 2." },
    } as Partial<Record<MethodId, { name: string; verdict: string; line: string; basis: string }>>,
    offH3: "Methods the index does not convert",
    off: [
      { name: "Folin-Ciocalteu", line: "A colour test for all phenolic compounds together. It names no single compound. No oil tested both by Folin-Ciocalteu and by IOC Method 2 is on record." },
      { name: "Internal lab method", line: "A procedure a lab developed for itself and has not published, so nobody outside the lab can check it. Our Coratina 2025/26 report gives both: 190 mg/kg oleocanthal and 151 oleacein by IOC Method 1, 471 and 336 by the lab's internal method." },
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
