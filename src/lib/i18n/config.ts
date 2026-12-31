export type Locale = {
  slug: string;
  country: string;
  countryName: string;
  // Content language for this market. Drives which translation dictionary is
  // served (see src/lib/i18n/translations) and the <html lang> attribute.
  // The default (EUR) market stays "en"; France "fr", Germany "de", Sweden
  // "sv", Denmark "da".
  lang: "en" | "fr" | "de" | "sv" | "da" | "nl" | "pl" | "cs" | "it";
  // BCP-47 value emitted in the hreflang alternate link. Single source of
  // truth so getHreflangs stays a pure lookup. English-currency variants use
  // "en" / "en-DK" / "en-SE"; the French-language market uses "fr".
  hreflang: string;
  // Shopify Storefront @inContext language code (LanguageCode enum). Most
  // markets present English; France presents French. Country comes from
  // `country` above.
  shopifyLanguage: "EN" | "FR" | "DE" | "SV" | "DA" | "PL" | "CS" | "IT";
  // Label shown in the footer locale switcher next to the flag. Defaults to
  // the currency code (EUR/DKK/SEK). France shares EUR with the default market,
  // so it overrides this to a country code ("FRA") to stay distinguishable.
  selectorLabel?: string;
  currency: {
    code: string;
    symbol: string;
    symbolPosition: "before" | "after";
    decimals: number;
  };
  prices: {
    coratina: number;
    nocellara: number;
    picual: number;
    // Peranzana (26/27, replaces Nocellara).
    peranzana: number;
    // Sale price per oil, optional. When set, cards and the PDP show it with
    // the regular price struck through; Shopify must carry the same price.
    // None set since the 25/26 sell-down ended (Dec 2026).
    nocellaraSale?: number;
    // Coratina + Picual 25/26 sell-down (last few bottles, 2026-10-29): same
    // mechanism as nocellaraSale; Shopify carries the same price + compare-at.
    coratinaSale?: number;
    picualSale?: number;
    peranzanaSale?: number;
    // 3L bag-in-box (separate Shopify product referenced from the Coratina
    // PDP). Optional so nothing outside the Coratina page depends on it;
    // populated for every locale below. EUR markets share €95; DK/SE mirror
    // the fixed Shopify Markets price-list overrides (700 DKK / 1000 SEK).
    coratina3L?: number;
    // Trio bundle (Terzetto): Coratina + Picual + Peranzana from 26/27.
    // EUR markets €63 (vs €74 apart, save €11), set by Gilles 2026-12-20. DK/SE must
    // mirror fixed Shopify Markets price-list overrides on the trio product,
    // or FX will mismatch.
    trio?: number;
    // Duo bundle (Duetto): Coratina + Peranzana from 26/27. EUR €45 (vs €51
    // apart, save €6), set by Gilles 2026-12-20. DK/SE mirror fixed Shopify Markets
    // overrides on the duo product.
    duo?: number;
  };
  // Only for markets that charge shipping in their own currency (DKK, SEK):
  // Shopify's fixed local standard rate to that country. Every other rate,
  // threshold and delivery window lives in src/lib/shippingData.ts.
  shipping?: {
    standard: number;
  };
  flag: string;
  // ISO-style code for the flat SVG flag shown in the locale selector
  // (country-flag-icons). The default market shows the EU flag, not Belgium's,
  // so this is tracked separately from `country`.
  flagCode: "EU" | "DK" | "SE" | "FR" | "DE" | "NL" | "PL" | "CZ" | "IT";
  // Set only on a locale returned by localeForCountry(): the visitor's
  // country whose own Shopify price list replaced this locale's prices.
  priceCountry?: string;
};

export const DEFAULT_LOCALE: Locale = {
  slug: "",
  country: "BE",
  countryName: "Europe",
  lang: "en",
  hreflang: "en",
  shopifyLanguage: "EN",
  currency: {
    code: "EUR",
    symbol: "€",
    symbolPosition: "before",
    decimals: 0,
  },
  prices: {
    coratina: 26,
    nocellara: 23,
    picual: 23,
    peranzana: 25,
    coratina3L: 95,
    trio: 63,
    duo: 45,
  },
  flag: "🇪🇺",
  flagCode: "EU",
};

export const LOCALES: Locale[] = [
  DEFAULT_LOCALE,
  {
    // Germany — a LANGUAGE market mirroring France. Germany uses EUR, so
    // currency/prices/shipping are IDENTICAL to DEFAULT_LOCALE; only the
    // content language (German) differs. hreflang "de" (language-targeted),
    // Shopify @inContext + checkout buyer country is DE/EUR.
    slug: "de",
    country: "DE",
    countryName: "Deutschland",
    lang: "de",
    hreflang: "de",
    shopifyLanguage: "DE",
    // Shares EUR with the default + French markets — show a country code so
    // the three EUR entries stay distinguishable in the switcher.
    selectorLabel: "DEU",
    currency: {
      code: "EUR",
      symbol: "€",
      symbolPosition: "before",
      decimals: 0,
    },
    prices: {
      coratina: 26,
      nocellara: 23,
      picual: 23,
      peranzana: 25,
      coratina3L: 95,
      trio: 63,
      duo: 45,
    },
    flag: "🇩🇪",
    flagCode: "DE",
  },
  {
    // France — the first LANGUAGE market (not a currency market). France uses
    // EUR, so currency/prices/shipping are IDENTICAL to DEFAULT_LOCALE; the
    // only thing that differs is the content language (French). hreflang is
    // "fr" (language-targeted, serves all French speakers) while Shopify
    // @inContext + checkout buyer country is FR/EUR.
    slug: "fr",
    country: "FR",
    countryName: "France",
    lang: "fr",
    hreflang: "fr",
    shopifyLanguage: "FR",
    // Same currency (EUR) as the default market — show the country code so the
    // EUR entries are distinguishable in the switcher.
    selectorLabel: "FRA",
    currency: {
      code: "EUR",
      symbol: "€",
      symbolPosition: "before",
      decimals: 0,
    },
    prices: {
      coratina: 26,
      nocellara: 23,
      picual: 23,
      peranzana: 25,
      coratina3L: 95,
      trio: 63,
      duo: 45,
    },
    flag: "🇫🇷",
    flagCode: "FR",
  },
  {
    slug: "nl",
    country: "NL",
    countryName: "Nederland",
    lang: "nl",
    hreflang: "nl",
    // Shopify has no published Dutch storefront language yet — present English
    // at checkout (same pattern SE/DK used pre-Phase-2). Flip to "NL" once the
    // language is published in Shopify Markets.
    shopifyLanguage: "EN",
    // Same currency (EUR) as the default market — country code keeps the EUR
    // entries distinguishable in the switcher (same reasoning as FRA).
    selectorLabel: "NLD",
    currency: {
      code: "EUR",
      symbol: "€",
      symbolPosition: "before",
      decimals: 0,
    },
    prices: {
      coratina: 26,
      nocellara: 23,
      picual: 23,
      peranzana: 25,
      coratina3L: 95,
      trio: 63,
      duo: 45,
    },
    flag: "🇳🇱",
    flagCode: "NL",
  },
  {
    // Denmark — a LANGUAGE market (Danish), like Sweden, with its own currency
    // (DKK). lang "da" serves da.ts; hreflang "da" (language-targeted); Shopify
    // @inContext presents DA. Requires "Danish" published in Shopify for DA
    // checkout.
    slug: "dk",
    country: "DK",
    countryName: "Danmark",
    lang: "da",
    hreflang: "da",
    shopifyLanguage: "DA",
    currency: {
      code: "DKK",
      symbol: "kr",
      symbolPosition: "after",
      decimals: 0,
    },
    prices: {
      coratina: 195,
      nocellara: 180,
      picual: 170,
      peranzana: 185,
      // Fixed Shopify Markets override on the Denmark price list (700 DKK).
      coratina3L: 700,
      // Trio/duo: must match the fixed Denmark price-list overrides on the
      // bundle products, or FX will mismatch. Prices per country set by Gilles 2026-12-21.
      trio: 470,
      duo: 335,
    },
    shipping: {
      standard: 90,
    },
    flag: "🇩🇰",
    flagCode: "DK",
  },
  {
    // Sweden — a LANGUAGE market (Swedish), like France/Germany, but with its
    // own currency (SEK). lang "sv" serves sv.ts; hreflang "sv" is
    // language-targeted (all Swedish speakers); Shopify @inContext presents SV.
    // Requires "Swedish" to be a published language in Shopify for SV checkout.
    slug: "se",
    country: "SE",
    countryName: "Sverige",
    lang: "sv",
    hreflang: "sv",
    shopifyLanguage: "SV",
    currency: {
      code: "SEK",
      symbol: "kr",
      symbolPosition: "after",
      decimals: 0,
    },
    prices: {
      coratina: 295,
      nocellara: 280,
      picual: 265,
      peranzana: 285,
      // Fixed Shopify Markets override on the Sweden price list (1000 SEK).
      coratina3L: 1000,
      // Trio/duo: must match the fixed Sweden price-list overrides on the
      // bundle products. Prices per country set by Gilles 2026-12-21.
      trio: 720,
      duo: 510,
    },
    // Tier 2 €12 rate ≈134 SEK; free from 2 bottles. FX-converted
    // at checkout unless a fixed SEK shipping override is set in Shopify Markets.
    shipping: {
      standard: 134,
    },
    flag: "🇸🇪",
    flagCode: "SE",
  },
  {
    // Poland: a LANGUAGE market (Polish) with its own currency (PLN), like
    // Sweden and Denmark. Non-EUR, so Polish visitors geo-redirect here. The
    // Shopify "Poland" market (created 2026-12-20) carries fixed PLN prices for
    // the oils and bundles (110 / 100 / 90 / 400 zł, set by Gilles 21 Dec
    // after the VAT review); every other product converts at FX. Polish
    // is published in Shopify and assigned to shop.attimo-oil.com.
    slug: "pl",
    country: "PL",
    countryName: "Polska",
    lang: "pl",
    hreflang: "pl",
    shopifyLanguage: "PL",
    currency: {
      code: "PLN",
      symbol: "zł",
      symbolPosition: "after",
      decimals: 0,
    },
    prices: {
      coratina: 110,
      // Sold out; FX-converted Shopify price, not a fixed override.
      nocellara: 91,
      picual: 90,
      peranzana: 100,
      coratina3L: 400,
      // Bundles: fixed Poland price-list overrides (same share off the singles
      // as EUR €63 / €45, rounded), 21 Dec.
      trio: 255,
      duo: 185,
    },
    // Tier 1 €10 (shipping re-tiered from ShopWeDo costs, Gilles 21 Dec), ≈44 zł
    // at FX; free from 2 bottles.
    shipping: {
      standard: 44,
    },
    flag: "🇵🇱",
    flagCode: "PL",
  },
  {
    // Czechia: a LANGUAGE market (Czech, URL prefix /cz) with its own currency
    // (CZK), like Poland. Non-EUR, so Czech visitors geo-redirect here. The
    // Shopify "Czechia" market (created 2026-12-20) carries fixed CZK prices
    // (set by Gilles 21 Dec after the VAT review): 635 / 609 / 569 Kč, 3L
    // 2 300 Kč, Terzetto 1 539 Kč, Duetto 1 099 Kč. Czech is
    // published in Shopify and assigned to shop.attimo-oil.com.
    slug: "cz",
    country: "CZ",
    countryName: "Česko",
    lang: "cs",
    hreflang: "cs",
    shopifyLanguage: "CS",
    currency: {
      code: "CZK",
      symbol: "Kč",
      symbolPosition: "after",
      decimals: 0,
    },
    prices: {
      coratina: 635,
      // Sold out; FX-converted Shopify price, not a fixed override.
      nocellara: 563,
      picual: 569,
      peranzana: 609,
      coratina3L: 2300,
      trio: 1539,
      duo: 1099,
    },
    // Tier 2 €12 (shipping re-tiered from ShopWeDo costs, Gilles 21 Dec), ≈295 Kč
    // at FX; free from 2 bottles.
    shipping: {
      standard: 295,
    },
    flag: "🇨🇿",
    flagCode: "CZ",
  },
  {
    // Italy: a LANGUAGE market in EUR with its own price list. Prices mirror
    // the Shopify "Italy and Spain" market and IT_ES below (Gilles, 21 Dec
    // 2026): change all three together. Italian visitors geo-redirect here
    // despite the euro, as France does (Gilles, 31 Dec 2026).
    slug: "it",
    country: "IT",
    countryName: "Italia",
    lang: "it",
    hreflang: "it",
    shopifyLanguage: "IT",
    selectorLabel: "ITA",
    currency: {
      code: "EUR",
      symbol: "€",
      symbolPosition: "before",
      decimals: 0,
    },
    prices: {
      coratina: 25,
      nocellara: 22,
      picual: 22,
      peranzana: 24,
      coratina3L: 90,
      trio: 60,
      duo: 43,
    },
    flag: "🇮🇹",
    flagCode: "IT",
  },
];

// Geo-redirect policy (Gilles, 2026-08-22): two rules.
// 1. CURRENCY RULE (the main rule): visitors whose market uses a non-EUR
//    currency are redirected to their locale — being priced in your own
//    currency is why currency markets exist (today: DK → DKK, SE → SEK).
//    Any future non-EUR market inherits this automatically.
// 2. LANGUAGE EXCEPTION: France redirects despite using EUR — French
//    visitors are far less inclined towards English. Italy joined it on
//    31 Dec 2026 (Gilles), for the same reason.
// Everyone else (NL, BE, DE, …) lands on the default EN/EUR site: ATTIMO
// communicates in English by default as an international European brand,
// and the language locales exist for search capture (Google, the locale
// selector, and direct /xx links still reach them).
export const COUNTRY_TO_LOCALE: Record<string, Locale> = Object.fromEntries(
  LOCALES.filter(
    (l) => l.slug && (l.currency.code !== "EUR" || l.country === "FR" || l.country === "IT"),
  ).map((l) => [l.country, l])
);

export const SLUG_TO_LOCALE: Record<string, Locale> = Object.fromEntries(
  LOCALES.map((l) => [l.slug, l])
);

// Shopify Storefront localization context for a locale. Returns a context
// ONLY for language markets (France); the English-currency markets (default,
// dk, se) return undefined so their Shopify calls and checkout stay exactly
// as before (no @inContext, no buyerIdentity). Future language markets get
// their context automatically via `lang !== "en"`.
export function shopifyContextForLocale(
  locale: Locale,
): { country: string; language: string } | undefined {
  // A visitor whose country has its own price list (COUNTRY_PRICING) checks
  // out in that country's market, so the cart matches the prices shown.
  if (locale.priceCountry) return { country: locale.priceCountry, language: locale.shopifyLanguage };
  if (locale.lang === "en") return undefined;
  return { country: locale.country, language: locale.shopifyLanguage };
}

// Countries with their own Shopify price list inside the euro site (Gilles,
// 21 Dec 2026: prices follow each country's olive-oil VAT). Mirrors the
// Shopify markets "Baltics, Bulgaria, Slovakia", "Finland", "Italy and
// Spain", "Low VAT (LU IE MT CH LI NO)", "United Kingdom" (GBP), "Hungary"
// (HUF) and "Romania" (RON). Every other euro country pays DEFAULT_LOCALE prices.
// Applies only to euro-priced locales: the DKK/SEK/PLN/CZK locales keep
// their own prices. Change a price here AND in its Shopify price list.
type CountryPricing = { currency: Locale["currency"]; prices: Locale["prices"] };
const EUR_CURRENCY: Locale["currency"] = { code: "EUR", symbol: "€", symbolPosition: "before", decimals: 0 };
function countryPrices(
  currency: Locale["currency"],
  coratina: number, peranzana: number, picual: number, coratina3L: number, duo: number, trio: number,
): CountryPricing {
  return { currency, prices: { coratina, peranzana, picual, nocellara: picual, coratina3L, duo, trio } };
}
const BALTIC_BG_SK = countryPrices(EUR_CURRENCY, 28, 27, 25, 98, 49, 68);
const LOW_VAT = countryPrices(EUR_CURRENCY, 24, 23, 21, 90, 41, 58);
const IT_ES = countryPrices(EUR_CURRENCY, 25, 24, 22, 90, 43, 60);
export const COUNTRY_PRICING: Record<string, CountryPricing> = {
  EE: BALTIC_BG_SK, LV: BALTIC_BG_SK, LT: BALTIC_BG_SK, BG: BALTIC_BG_SK, SK: BALTIC_BG_SK,
  FI: countryPrices(EUR_CURRENCY, 27, 26, 24, 98, 47, 66),
  IT: IT_ES, ES: IT_ES,
  LU: LOW_VAT, IE: LOW_VAT, MT: LOW_VAT, CH: LOW_VAT, LI: LOW_VAT, NO: LOW_VAT,
  GB: countryPrices({ code: "GBP", symbol: "£", symbolPosition: "before", decimals: 0 }, 23, 22, 20, 79, 39, 55),
  HU: countryPrices({ code: "HUF", symbol: "Ft", symbolPosition: "after", decimals: 0 }, 9999, 9499, 8499, 34999, 17199, 23799),
  RO: countryPrices({ code: "RON", symbol: "lei", symbolPosition: "after", decimals: 0 }, 140, 135, 124, 500, 243, 340),
};

// The locale with the visitor's country prices applied, or the locale itself
// when the country has no own price list or the locale is not euro-priced.
export function localeForCountry(locale: Locale, countryCode: string | null | undefined): Locale {
  if (!countryCode || locale.currency.code !== "EUR") return locale;
  const pricing = COUNTRY_PRICING[countryCode.toUpperCase()];
  if (!pricing) return locale;
  return { ...locale, currency: pricing.currency, prices: pricing.prices, priceCountry: countryCode.toUpperCase() };
}

export function formatPrice(
  amount: number,
  locale: Locale,
  decimalsOverride?: number,
): string {
  const { symbol, symbolPosition, decimals: defaultDecimals } = locale.currency;
  let decimals = decimalsOverride ?? defaultDecimals;
  // Whole amounts never show ".00" (e.g. €57, not €57.00); cents only when
  // the amount actually has them.
  if (decimals > 0 && Number(amount.toFixed(decimals)) % 1 === 0) decimals = 0;
  let formatted = amount.toFixed(decimals);
  // Polish and Czech: decimal comma and a non-breaking space between
  // thousands (2 290 Kč, 19,06 Kč), as both languages write prices.
  if (locale.lang === "pl" || locale.lang === "cs" || locale.currency.code === "HUF") {
    const [int, frac] = formatted.split(".");
    formatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + (frac ? "," + frac : "");
  } else if (locale.lang === "it") {
    // Italian: decimal comma, a point between thousands (€1.250, €5,20).
    const [int, frac] = formatted.split(".");
    formatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (frac ? "," + frac : "");
  }
  return symbolPosition === "before"
    ? `${symbol}${formatted}`
    : `${formatted} ${symbol}`;
}

const SITE_ORIGIN = "https://attimo-oil.com";

// Pages that have locale variants. Compared against the path *without* a
// locale prefix (e.g. "/", "/product/coratina", "/shipping"). Tolerates the
// trailing slash Astro emits in canonical URLs.
export function pathHasLocaleVariants(unprefixedPath: string): boolean {
  const normalized =
    unprefixedPath.length > 1 && unprefixedPath.endsWith("/")
      ? unprefixedPath.slice(0, -1)
      : unprefixedPath;
  return (
    normalized === "/" ||
    normalized === "/blog" ||
    normalized.startsWith("/product/") ||
    normalized === "/shipping" ||
    normalized === "/contact" ||
    normalized === "/privacy" ||
    normalized === "/terms" ||
    normalized === "/quiz"
  );
}

// Prefix a path with the locale slug if the locale has one AND the path is
// one that has locale variants. Otherwise return the path unchanged. Use for
// internal navigation: keep visitors inside their locale on pricing pages,
// but link to the canonical default URL for blog/contact/legal pages.
export function localizeHref(path: string, locale: Locale): string {
  if (!locale.slug) return path;
  if (!pathHasLocaleVariants(path)) return path;
  if (path === "/") return `/${locale.slug}/`;
  return `/${locale.slug}${path}`;
}

// Given the current full URL path and a target locale, return the path the
// selector should navigate to. On localizable pages (homepage, products,
// shipping) it swaps the locale prefix; on blog/legal/contact it returns the
// current path unchanged so the visitor stays on the page they're reading.
export function getLocaleSwitchHref(currentPath: string, targetLocale: Locale): string {
  const segments = currentPath.split("/");
  const firstSeg = segments[1] || "";
  const onLocalePath = LOCALES.some((l) => l.slug && l.slug === firstSeg);
  let unprefixed = onLocalePath ? "/" + segments.slice(2).join("/") : currentPath;
  if (unprefixed === "") unprefixed = "/";
  // Blog: the index swaps prefix cleanly; post slugs differ per language and
  // can't be mapped from the path alone, so posts fall back to the target
  // locale's blog index. (The selector upgrades a post to its exact translation
  // via the page's <link rel="alternate" hreflang> tags when present.)
  if (unprefixed === "/blog" || unprefixed.startsWith("/blog/")) {
    return targetLocale.slug ? `/${targetLocale.slug}/blog` : "/blog";
  }
  if (!pathHasLocaleVariants(unprefixed)) return currentPath;
  if (!targetLocale.slug) return unprefixed;
  return unprefixed === "/" ? `/${targetLocale.slug}/` : `/${targetLocale.slug}${unprefixed}`;
}

export type HreflangEntry = { hreflang: string; href: string };

// Generate hreflang entries for a given unprefixed path (e.g. "/product/coratina").
// Output covers every locale plus an x-default that points at the default
// locale's URL. Only call this for pages that have locale variants.
export function getHreflangs(unprefixedPath: string): HreflangEntry[] {
  const entries: HreflangEntry[] = LOCALES.map((locale) => {
    const href = locale.slug === ""
      ? `${SITE_ORIGIN}${unprefixedPath}`
      : `${SITE_ORIGIN}/${locale.slug}${unprefixedPath === "/" ? "/" : unprefixedPath}`;
    return { hreflang: locale.hreflang, href };
  });
  entries.push({ hreflang: "x-default", href: `${SITE_ORIGIN}${unprefixedPath}` });
  return entries;
}


// Sale price per oil where one is set (25/26 end-of-season sell-down, Oct
// 2026; Shopify carries the same price), otherwise undefined.
export function salePrice(locale: Locale, slug: "coratina" | "nocellara" | "picual" | "peranzana"): number | undefined {
  return locale.prices[`${slug}Sale` as const];
}

// Current selling price per oil: the sale price where one is set, otherwise
// the regular price. Use this anywhere a price is shown or sent to the cart.
export function currentPrice(locale: Locale, slug: "coratina" | "nocellara" | "picual" | "peranzana"): number {
  return salePrice(locale, slug) ?? locale.prices[slug];
}
