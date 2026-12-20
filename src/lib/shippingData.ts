// Delivery facts: the one source. Countries, rates, free-shipping thresholds,
// dispatch and delivery days. Everything that states a delivery fact reads from
// here: the shipping pages, terms, FAQ answers and their JSON-LD, Product
// shippingDetails, the market guides, the cart's free-shipping threshold and
// the middleware cookie. No imports, so client bundles and the edge middleware
// can use it without pulling in the dictionaries.
//
// Mirrors Shopify's General delivery profile (read 19 Dec 2026): same zones,
// same rates, free shipping by weight (2 kg or 3 kg, one 500 ml bottle counting
// as about 1 kg). Known difference: Shopify's Belgium rate is €9.

export type TierKey = "core" | "tier1" | "tier2" | "tier3" | "tier4" | "tier5";

export interface Tier {
  key: TierKey;
  /** Country keys, as used by the dictionaries' country labels. */
  countries: string[];
  costEur: number;
  /** Bottles from which shipping is free; 0 = no free shipping. */
  freeFromN: number;
  /** Business days in transit, min and max. */
  days: [number, number];
  highlight?: boolean;
}

/** Business days from order to dispatch: packed and shipped the next business day. */
export const HANDLING_DAYS: [number, number] = [0, 1];

export const TIERS: Tier[] = [
  { key: "core", countries: ["Belgium"], costEur: 7, freeFromN: 2, days: [2, 3], highlight: true },
  { key: "tier1", countries: ["Germany", "Luxembourg", "Netherlands", "Poland"], costEur: 10, freeFromN: 2, days: [3, 5] },
  { key: "tier2", countries: ["Austria", "Bulgaria", "Croatia", "Czechia", "Denmark", "Estonia", "Finland", "France", "Hungary", "Slovakia", "Slovenia", "Spain", "Sweden"], costEur: 15, freeFromN: 2, days: [4, 6] },
  { key: "tier3", countries: ["Greece", "Italy", "Latvia", "Lithuania", "UnitedKingdom"], costEur: 20, freeFromN: 3, days: [5, 8] },
  { key: "tier4", countries: ["Cyprus", "Ireland", "Portugal", "Romania"], costEur: 25, freeFromN: 3, days: [6, 8] },
  { key: "tier5", countries: ["Liechtenstein", "Malta", "Norway", "Switzerland"], costEur: 40, freeFromN: 0, days: [5, 8] },
];

/** Per-country delivery days where they differ from the tier (Gilles's own
 * shipping record: parcels to the Netherlands arrive in 1 to 2 days). */
// Poland sits in tier1 for price (€10, Gilles 20 Dec 2026) but keeps the
// Mid-EU transit time.
export const DAYS_BY_COUNTRY: Record<string, [number, number]> = { Netherlands: [1, 2], Poland: [4, 6] };

export const ISO: Record<string, string> = {
  Belgium: "BE", Germany: "DE", Luxembourg: "LU", Netherlands: "NL", Austria: "AT", Bulgaria: "BG", Croatia: "HR", Czechia: "CZ",
  Denmark: "DK", Estonia: "EE", Finland: "FI", France: "FR", Hungary: "HU", Poland: "PL", Slovakia: "SK", Slovenia: "SI", Spain: "ES",
  Sweden: "SE", UnitedKingdom: "GB", Greece: "GR", Italy: "IT", Latvia: "LV", Lithuania: "LT", Cyprus: "CY", Ireland: "IE", Portugal: "PT",
  Romania: "RO", Liechtenstein: "LI", Malta: "MT", Norway: "NO", Switzerland: "CH",
};

/** EU member states among the countries above (for "all 27 EU member states"). */
export const EU_ISO = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
]);

export const ALL_COUNTRIES: string[] = TIERS.flatMap((t) => t.countries);
export const tierForCountry = (country: string): Tier | null => TIERS.find((t) => t.countries.includes(country)) ?? null;
export const countryForIso = (iso: string): string | null =>
  Object.keys(ISO).find((k) => ISO[k] === iso.toUpperCase()) ?? null;
export const tierForIso = (iso: string): Tier | null => {
  const c = countryForIso(iso);
  return c ? tierForCountry(c) : null;
};
export const daysFor = (country: string, tier: Tier | null = tierForCountry(country)): [number, number] =>
  DAYS_BY_COUNTRY[country] ?? tier?.days ?? [0, 0];
