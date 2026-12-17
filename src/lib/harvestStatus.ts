// Where the 26/27 harvest stands. Edit this file when there is real news;
// the homepage "next harvest" section reads it. Step indexes refer to
// upcoming.steps in the translation dictionaries (0 = first step).
export const HARVEST_STATUS = {
  currentStep: 2,
  updated: "2026-12-10",
  // New-harvest lab values (mg/kg, oleocanthal + oleacein or total, as on the
  // certificate). null shows "awaiting lab results" on the card.
  polyphenols: { coratina: 1094, peranzana: 598, picual: 389 } as Record<"coratina" | "peranzana" | "picual", number | null>,
  // The method each value was measured on, shown beside it. ATTIMO's own pages
  // quote the figure as measured; only the Polyphenol Index converts to Method 2.
  methods: { coratina: "IOC Method 2", peranzana: "IOC Method 2", picual: "IOC Method 1" } as Record<"coratina" | "peranzana" | "picual", string | null>,
};
