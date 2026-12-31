import type { Locale } from "@/lib/i18n/config";
import { tierForCountry, daysFor, rateFor, freeFromLabel, fillShipping } from "@/lib/shippingZones";
import type { MarketGuideContent } from "./types";

const TO: Record<string, string> = { nl: "tot", de: "bis", fr: "à", da: "til", sv: "till", pl: "do", cs: "do", it: "a", en: "to" };
const FREE_FROM: Record<string, string> = { nl: "gratis vanaf", de: "kostenlos ab", fr: "gratuit à partir de", da: "gratis fra", sv: "gratis från", pl: "gratis od", cs: "zdarma od", it: "gratis da", en: "free from" };

/** ATTIMO's own shipping facts for a guide's market, and a token filler for its strings. */
export function guideShipping(c: MarketGuideContent, locale: Locale) {
  const tier = tierForCountry(c.country);
  // EUR markets print the tier's euro rate; DKK/SEK markets print the locale's fixed local rate.
  // A regional guide spans several shipping tiers, so it states its own range, written with the
  // delivery tokens of shippingZones ({minCost}, {freeCount}…) so the numbers come from the data.
  const own = c.attimoShipping
    ? (Object.fromEntries(Object.entries(c.attimoShipping).map(([k, v]) => [k, fillShipping(v ?? "", locale)])) as typeof c.attimoShipping)
    : undefined;
  const standard = own ? own.cost : tier ? rateFor(c.country, locale).label : "";
  const freeFrom = own ? own.freeFrom : tier?.freeFromN ? freeFromLabel(tier.freeFromN, locale) : "";
  const dayRange = tier ? daysFor(c.country, tier) : null;
  const days = own ? own.days : dayRange ? `${dayRange[0]}–${dayRange[1]} ${c.daysUnit}` : "";
  const daysText = own ? own.daysText : dayRange ? `${dayRange[0]} ${TO[c.lang] ?? "to"} ${dayRange[1]} ${c.daysUnit}` : "";
  const freeFromWord = FREE_FROM[c.lang] ?? "free from";
  const fill = (s: string) =>
    s.split("{standard}").join(standard).split("{freeFrom}").join(freeFrom).split("{days}").join(days)
      .split("{daysText}").join(daysText).split("{market}").join(c.market).split("{updated}").join(c.updated)
      .replace(/\{[a-zA-Z]+\}/g, (m) => fillShipping(m, locale));
  return { tier, standard, freeFrom, days, daysText, freeFromWord, fill };
}
