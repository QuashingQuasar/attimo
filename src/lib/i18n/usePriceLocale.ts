import { useMemo, useSyncExternalStore } from "react";
import { localeForCountry, type Locale } from "@/lib/i18n/config";

// The visitor's country, set by middleware.ts (attimo_cc cookie) only for
// countries with their own price list. Read after hydration: the server
// snapshot is null, so static HTML and the first client render agree, then
// React re-renders with the country's prices.
function readPriceCountry(): string | null {
  const m = document.cookie.match(/(?:^|;\s*)attimo_cc=([A-Z]{2})/);
  return m ? m[1] : null;
}
const subscribe = () => () => {};

// Locale with the visitor's country prices (and currency) applied. Use it in
// every component that shows a price or sends one to the cart.
export function usePriceLocale(locale: Locale): Locale {
  const country = useSyncExternalStore(subscribe, readPriceCountry, () => null);
  return useMemo(() => localeForCountry(locale, country), [locale, country]);
}
