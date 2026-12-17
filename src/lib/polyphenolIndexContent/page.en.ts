// English copy for the sections of the redesigned Index page that sit below
// the board: how the index ranks oils, how each lab method is read, who
// publishes, submit, FAQ and sources. Carried over from the live page
// (en.ts) and the board copy (board.en.ts), rewritten where the standard
// changed: the index places every figure on IOC Method 2 and, since 6 Dec
// 2026, ranks each harvest on the Index score (src/lib/polyphenolScore.ts).
// Headings and titles avoid commas: the display face (UDC Working Man Sans)
// draws a comma almost like a full stop.
// Strings with {tokens} are filled at render time.
import type { MethodId } from "../polyphenolStandard";

export const pageCopy = {
  board: {
    eyebrow: "The Olive Oil Polyphenol Index",
    tableSummary: "All ranked oils as a table",
    tableCols: ["Harvest", "#", "Oil", "Index score", "Total polyphenols, IOC Method 2", "Oleocanthal", "Oleacein", "Figure as published", "Lab", "Report"],
    noScore: "No score: no public lab report",
    tableNote: "~ marks a figure estimated on IOC Method 2 from the lab's own method. Machine-readable copy at",
    licence: "CC BY 4.0.",
    viewable: "viewable", none: "none", pending: "being added",
    unrankedH2: "Listed without a rank",
    unrankedLead: "{n} from the {harvest} harvest publish a polyphenol figure the Index cannot rank. Each figure is shown as its source states it, and the source is linked.",
    unrankedCols: ["Oil", "Stated figure", "Source", "Why it has no rank"],
    sourceLab: "Lab report", sourceProducer: "Producer's claim, no lab report",
  },
  rules: {
    eyebrow: "How the index ranks oils",
    h2: "Every oil is placed on one scale and scored on what its lab report proves",
    lead: "An oil enters the index after five checks. We make olive oil ourselves and our Coratina is here, held to the same format and the same rules as everyone else.",
    gates: [
      { q: "On the producer's own page?", a: "Award registries and retailer listings don't count." },
      { q: "From this harvest or the last?", a: "Polyphenols fall as oil ages." },
      { q: "Method stated and convertible?", a: "IOC Method 1 or 2, NMR, mass spectrometry or HPLC." },
      { q: "Placed on IOC Method 2", a: "A converted figure gets ~ and its likely range." },
      { q: "Lab report public?", a: "The score is built from the report, so an oil without one gets no score." },
    ],
    outcomes: [
      { tone: "out", label: "Not in the index", when: "Fails check 1 or 2" },
      { tone: "list", label: "Listed without a rank", when: "Fails check 3: Folin-Ciocalteu, a lab's own method, or no method" },
      { tone: "list", label: "Listed without a score", when: "Fails check 5: its figures are shown on the scale, with no rank" },
      { tone: "rank", label: "Ranked in its harvest", when: "On its Index score, with total polyphenols, oleocanthal and oleacein beside it" },
    ],
  },
  score: {
    eyebrow: "The Index score",
    h2: "The score adds up what each lab report proves",
    lead: "Each oil earns up to 100 points in three parts. The page shows 50 plus half of that sum, the 50 to 100 scale wine and specialty coffee are scored on. A supermarket oil with nothing proven sits at 50.",
    parts: {
      pair: { name: "Oleocanthal and oleacein", line: "The two most-researched polyphenols in olive oil, added together. Zero points at 65 mg/kg, the average supermarket oil. Full points at 1,000 mg/kg. An oil that publishes neither gets 0 of these points." },
      total: { name: "Total polyphenols", line: "On IOC Method 2. Zero points at 150 mg/kg, the average supermarket oil. Full points at 1,500 mg/kg." },
      freshness: { name: "Freshness", line: "Four lab figures that rise as oil ages or is damaged. Each card shows them where the producer publishes them. They do not count toward the score." },
      proof: { name: "The report", line: "What the report itself proves about the oil and the test." },
    },
    points: "{n} points",
    logNote: "Both polyphenol parts use a log scale: each doubling of a figure adds the same number of points, so the first few hundred mg/kg count for more than the next few hundred.",
    freshCols: ["Figure", "Full points at", "Zero at the EU limit"],
    freshNames: { acidity: "Free acidity, %", peroxides: "Peroxide value, meq O₂/kg", k232: "K232", k268: "K268 or K270" },
    proofRows: [
      { key: "in_scope", line: "The polyphenol test sits inside the lab's accreditation" },
      { key: "lab_only", line: "The lab is accredited or recognised by the IOC, and the polyphenol test sits outside its scope (reports mark this with an asterisk)" },
      { key: "harvest", line: "The report states the harvest" },
      { key: "lot", line: "The report states the lot or tank" },
      { key: "method2", line: "The total is measured on IOC Method 2, with no conversion" },
    ],
    proofNote: "The first two lines are alternatives: an oil earns 10 or 5 for accreditation, or 0 when none is stated or listed on a national accreditation register.",
    rules: [
      "An oil without a public lab report keeps its figures on the page and gets no score.",
      "An oil can lead on polyphenols and still lose points on the report: a certificate that states no accreditation and no lot earns 4 of those 25 points.",
      "Freshness figures (acidity, peroxides, K232, K268) appear as published and do not count toward the score.",
      "Equal scores: the oil with more total polyphenols on IOC Method 2 ranks first.",
      "Each harvest is scored and ranked on its own.",
    ],
    version: "Version {v}, {date}. Every score, its parts and its inputs are in the machine-readable copy at",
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
