// Short section labels for the sticky section bar at the bottom of a post.
// Key: "<lang>/<slug>". Inside: exact H2 text → label (one or two words, no
// articles). A heading left out of the map folds into the section above it,
// so TL;DR and Sources never show and related headings share one label.
// Posts without an entry, or with fewer than MIN_SECTIONS labels, keep the
// thin progress bar instead.

export const MIN_SECTIONS = 4;

export const POST_NAV_LABELS: Record<string, Record<string, string>> = {
  "en/does-olive-oil-go-bad": {
    "Olive oil goes past its best long before it goes bad": "Past its best",
    "Polyphenols protect the oil, and get used up doing it": "Polyphenols",
    "How long olive oil lasts": "Shelf life",
    "How to tell if olive oil has gone bad": "Signs",
    "How to store olive oil": "Storage",
    "Why we only sell one harvest at a time": "One harvest",
    FAQ: "FAQ",
  },
  "en/specialty-olive-oil": {
    "What is specialty olive oil?": "Definition",
    "Polyphenols and aromatics carry both the flavour and the health benefits": "Polyphenols",
    "Dimension 1: the variety, as a monocultivar or a deliberate blend": "Five dimensions",
    "Specialty is not premium, organic, PDO, cold-pressed or award-winning": "Look-alikes",
    "What commodity olive oil optimises for": "Commodity oil",
    "ATTIMO against this definition": "ATTIMO",
    FAQ: "FAQ",
  },
  "en/high-polyphenol-olive-oil-guide": {
    "What is high-polyphenol olive oil?": "Definition",
    "Oleocanthal, oleacein and hydroxytyrosol do most of the work": "Compounds",
    "How many polyphenols should olive oil have?": "Levels",
    "How polyphenols are measured (and why numbers don't always compare)": "Measurement",
    "What are the health benefits of high-polyphenol olive oil?": "Benefits",
    "How polyphenols change the taste": "Taste",
    "How to buy a high-polyphenol olive oil": "Buying",
    "Frequently asked questions": "FAQ",
    "ATTIMO's high-polyphenol oils": "ATTIMO",
  },
};
