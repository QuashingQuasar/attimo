// Delivery facts in words and markup, generated from shippingData.ts (the one
// source). The shipping pages, terms, FAQ answers, product tabs, JSON-LD and
// market guides all fill their text from here, so no surface states a delivery
// number of its own.
import { DEFAULT_LOCALE, LOCALES, formatPrice, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import {
  ALL_COUNTRIES, EU_ISO, HANDLING_DAYS, ISO, TIERS,
  countryForIso, daysFor, tierForCountry,
} from "./shippingData";

export * from "./shippingData";

const eur = (n: number) => formatPrice(n, DEFAULT_LOCALE);
const localeForLang = (lang: string): Locale => LOCALES.find((l) => l.lang === lang) ?? DEFAULT_LOCALE;
const list = (items: string[], lang: string, type: "conjunction" | "disjunction" = "conjunction") =>
  new Intl.ListFormat(lang === "en" ? "en-GB" : lang, { style: "long", type }).format(items);
const uniqSorted = (ns: number[]) => [...new Set(ns)].sort((a, b) => a - b);

/** Country label in the locale's language; `prose` adds articles where the language needs them ("the Netherlands"). */
export function countryLabel(country: string, locale: Locale, prose = false): string {
  const t = getDict(locale).shippingPage;
  const prosey = prose ? (t.proseNames as Record<string, string>)[country] : undefined;
  return prosey ?? (t.countries as Record<string, string>)[country] ?? country;
}

const sortByLabel = (countries: string[], locale: Locale) =>
  [...countries].sort((a, b) => countryLabel(a, locale).localeCompare(countryLabel(b, locale), locale.lang));

/** "3–5 business days" (tables, pills) and "3 to 5 business days" (prose). */
export function dayRange(days: [number, number], locale: Locale, prose = false): string {
  const t = getDict(locale).shippingPage;
  return (prose ? t.daysText : t.daysRange).replace("{min}", String(days[0])).replace("{max}", String(days[1]));
}

/** The market a localized page describes: its own country. The default (English) page describes Belgium. */
export function homeCountry(locale: Locale): string {
  return countryForIso(locale.country) ?? "Belgium";
}

/** Standard rate to a country, in the locale's currency. Non-EUR markets (DKK, SEK) use Shopify's fixed
 * local rate for their own country (locale.shipping.standard); every other amount is the EUR rate. */
export function rateFor(country: string, locale: Locale): { amount: number; currency: string; label: string } {
  const tier = tierForCountry(country);
  const local = locale.currency.code !== "EUR" && country === homeCountry(locale) && locale.shipping;
  if (local) return { amount: local.standard, currency: locale.currency.code, label: formatPrice(local.standard, locale) };
  const amount = tier?.costEur ?? 0;
  return { amount, currency: "EUR", label: eur(amount) };
}

export const freeFromLabel = (n: number, locale: Locale) =>
  n ? getDict(locale).shippingPage.freeFromBottles.replace("{n}", String(n)) : "—";

/** Every country with its rate, threshold and delivery window, sorted by the locale's label. */
export function countryRows(locale: Locale) {
  return TIERS.flatMap((tier) =>
    tier.countries.map((c) => ({
      key: c,
      iso: ISO[c],
      label: countryLabel(c, locale),
      rate: eur(tier.costEur),
      freeFrom: freeFromLabel(tier.freeFromN, locale),
      delivery: dayRange(daysFor(c, tier), locale),
    })),
  ).sort((a, b) => a.label.localeCompare(b.label, locale.lang));
}

/** Countries grouped by delivery window, fastest first: the terms list and the policy draft. */
export function dayGroups(locale: Locale) {
  const groups = new Map<string, { days: [number, number]; countries: string[] }>();
  for (const c of ALL_COUNTRIES) {
    const d = daysFor(c);
    const k = d.join("-");
    if (!groups.has(k)) groups.set(k, { days: d, countries: [] });
    groups.get(k)!.countries.push(c);
  }
  return [...groups.values()]
    .sort((a, b) => a.days[0] - b.days[0] || a.days[1] - b.days[1])
    .map((g) => ({ ...g, countries: sortByLabel(g.countries, locale) }));
}

/** Terms of service: one bullet per delivery window, "**Germany and Luxembourg**: 3–5 business days". */
export function termsDeliveryItems(lang: string): string[] {
  const locale = localeForLang(lang);
  return dayGroups(locale).map(
    (g) => `**${list(g.countries.map((c) => countryLabel(c, locale)), locale.lang)}**: ${dayRange(g.days, locale)}`,
  );
}

/** Terms of service text with delivery tokens filled, by language. */
export const termsShippingText = (s: string, lang: string) => fillShipping(s, localeForLang(lang));

/** Every token a delivery string can carry, for the locale's own market and for the whole range. */
export function shippingTokens(locale: Locale): Record<string, string> {
  const home = homeCountry(locale);
  const homeTier = tierForCountry(home);
  const costs = uniqSorted(TIERS.map((t) => t.costEur));
  const minCost = costs[0];
  const maxCost = costs[costs.length - 1];
  const countriesAt = (cost: number) =>
    sortByLabel(TIERS.filter((t) => t.costEur === cost).flatMap((t) => t.countries), locale).map((c) => countryLabel(c, locale, true));
  const allDays = ALL_COUNTRIES.map((c) => daysFor(c));
  const minDays = Math.min(...allDays.map((d) => d[0]));
  const maxDays = Math.max(...allDays.map((d) => d[1]));
  const freeTiers = TIERS.filter((t) => t.freeFromN > 0);
  const nonEu = sortByLabel(ALL_COUNTRIES.filter((c) => !EU_ISO.has(ISO[c])), locale);
  const noFree = sortByLabel(TIERS.filter((t) => !t.freeFromN).flatMap((t) => t.countries), locale);
  return {
    // The locale's own market.
    "{standard}": rateFor(home, locale).label,
    "{free}": homeTier?.freeFromN ? freeFromLabel(homeTier.freeFromN, locale) : "—",
    "{delivery}": dayRange(daysFor(home), locale),
    "{deliveryText}": dayRange(daysFor(home), locale, true),
    // The whole range.
    "{total}": String(ALL_COUNTRIES.length),
    "{euCount}": String(ALL_COUNTRIES.filter((c) => EU_ISO.has(ISO[c])).length),
    "{nonEuList}": list(nonEu.map((c) => countryLabel(c, locale, true)), locale.lang),
    "{minCost}": eur(minCost),
    "{maxCost}": eur(maxCost),
    "{minCostCountries}": list(countriesAt(minCost), locale.lang),
    "{maxCostCountries}": list(countriesAt(maxCost), locale.lang),
    "{freeFrom}": list(uniqSorted(freeTiers.map((t) => t.freeFromN)).map(String), locale.lang, "disjunction"),
    "{freeCount}": String(freeTiers.flatMap((t) => t.countries).length),
    "{noFreeList}": list(noFree.map((c) => countryLabel(c, locale, true)), locale.lang),
    "{minDays}": String(minDays),
    "{maxDays}": String(maxDays),
    "{daysRangeAll}": dayRange([minDays, maxDays], locale, true),
  };
}

/** Fill every delivery token in a string. */
export function fillShipping(s: string, locale: Locale): string {
  const tokens = shippingTokens(locale);
  return s.replace(/\{[a-zA-Z]+\}/g, (m) => tokens[m] ?? m);
}

/** FAQ with the locale's own rate, threshold and delivery filled in. */
export function shippingFaq(locale: Locale) {
  const t = getDict(locale).shippingPage;
  return t.faq.map((f) => ({ q: fillShipping(f.q, locale), a: fillShipping(f.a, locale) }));
}

const deliveryTime = (days: [number, number]) => ({
  "@type": "ShippingDeliveryTime",
  handlingTime: { "@type": "QuantitativeValue", minValue: HANDLING_DAYS[0], maxValue: HANDLING_DAYS[1], unitCode: "DAY" },
  transitTime: { "@type": "QuantitativeValue", minValue: days[0], maxValue: days[1], unitCode: "DAY" },
});

/**
 * OfferShippingDetails for a product offer, one entry per destination group with the same rate and
 * delivery window. `bottles` is the order's bottle count (a single bottle 1, Duetto 2, Terzetto 3, the
 * 3 L box its bottle equivalent), so a product that already ships free says so.
 * EUR pages list every destination in EUR; DKK and SEK pages list their own country in local currency,
 * because Google wants the shipping rate in the offer's currency.
 */
export function offerShippingDetails(locale: Locale, bottles = 1) {
  const countries = locale.currency.code === "EUR" ? ALL_COUNTRIES : [homeCountry(locale)];
  const groups = new Map<string, { rate: { amount: number; currency: string }; days: [number, number]; isos: string[] }>();
  for (const c of countries) {
    const tier = tierForCountry(c);
    if (!tier) continue;
    const free = tier.freeFromN > 0 && bottles >= tier.freeFromN;
    const r = rateFor(c, locale);
    const rate = { amount: free ? 0 : r.amount, currency: r.currency };
    const days = daysFor(c, tier);
    const k = `${rate.amount}-${rate.currency}-${days.join("-")}`;
    if (!groups.has(k)) groups.set(k, { rate, days, isos: [] });
    groups.get(k)!.isos.push(ISO[c]);
  }
  return [...groups.values()].map((g) => ({
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: g.rate.amount, currency: g.rate.currency },
    shippingDestination: g.isos.map((iso) => ({ "@type": "DefinedRegion", addressCountry: iso })),
    deliveryTime: deliveryTime(g.days),
  }));
}

/** Shipping page markup: the FAQ. Rates and delivery windows live on each product's Offer. */
export function shippingJsonLd(locale: Locale) {
  const faq = shippingFaq(locale);
  return [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}

