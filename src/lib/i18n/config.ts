export type Locale = {
  slug: string;
  country: string;
  countryName: string;
  // Content language for this market. Drives which translation dictionary is
  // served (see src/lib/i18n/translations) and the <html lang> attribute.
  // The default (EUR) market stays "en"; France "fr", Germany "de", Sweden
  // "sv", Denmark "da".
  lang: "en" | "fr" | "de" | "sv" | "da" | "nl" | "pl" | "cs";
  // BCP-47 value emitted in the hreflang alternate link. Single source of
  // truth so getHreflangs stays a pure lookup. English-currency variants use
  // "en" / "en-DK" / "en-SE"; the French-language market uses "fr".
  hreflang: string;
  // Shopify Storefront @inContext language code (LanguageCode enum). Most
  // markets present English; France presents French. Country comes from
  // `country` above.
  shopifyLanguage: "EN" | "FR" | "DE" | "SV" | "DA" | "PL" | "CS";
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
    // the fixed Shopify Markets price-list overrides (770 DKK / 1080 SEK).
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
  flagCode: "EU" | "DK" | "SE" | "FR" | "DE" | "NL" | "PL" | "CZ";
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
      coratina: 210,
      nocellara: 180,
      picual: 185,
      peranzana: 200,
      // Fixed Shopify Markets override on the Denmark price list (770 DKK).
      coratina3L: 770,
      // Trio/duo: must match the fixed Denmark price-list overrides on the
      // bundle products, or FX will mismatch. 26/27: set by Gilles 2026-12-20.
      trio: 505,
      duo: 360,
    },
    shipping: {
      standard: 112,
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
      picual: 270,
      peranzana: 285,
      // Fixed Shopify Markets override on the Sweden price list (1080 SEK).
      coratina3L: 1080,
      // Trio/duo: must match the fixed Sweden price-list overrides on the
      // bundle products. 26/27: set by Gilles 2026-12-20.
      trio: 725,
      duo: 510,
    },
    // Mid-EU €15 rate ≈168 SEK; free from 2 bottles (2×270 SEK). FX-converted
    // at checkout unless a fixed SEK shipping override is set in Shopify Markets.
    shipping: {
      standard: 168,
    },
    flag: "🇸🇪",
    flagCode: "SE",
  },
  {
    // Poland: a LANGUAGE market (Polish) with its own currency (PLN), like
    // Sweden and Denmark. Non-EUR, so Polish visitors geo-redirect here. The
    // Shopify "Poland" market (created 2026-12-20) carries fixed PLN prices for
    // the four oils (115 / 109 / 99 / 419 zł, ECB 4.4383 on 18 Dec, rounded
    // down); every other product converts at FX with Shopify rounding. Polish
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
      coratina: 115,
      // Sold out; FX-converted Shopify price, not a fixed override.
      nocellara: 91,
      picual: 99,
      peranzana: 109,
      coratina3L: 419,
      // 26/27 bundles: fixed Poland price-list overrides set 2026-12-20 (same
      // share off as EUR €63 / €45, rounded to 5 zł).
      trio: 275,
      duo: 200,
    },
    // Poland zone €10 (Gilles, 20 Dec: below the €15 Mid-EU rate because the
    // carrier costs €4.04), ≈44 zł at FX; free from 2 bottles.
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
    // (ECB 24.500 on 18 Dec, rounded down; approved by Gilles 20 Dec): 629 /
    // 599 / 559 Kč, 3L 2 290 Kč, Terzetto 1 529 Kč, Duetto 1 089 Kč. Czech is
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
      coratina: 629,
      // Sold out; FX-converted Shopify price, not a fixed override.
      nocellara: 563,
      picual: 559,
      peranzana: 599,
      coratina3L: 2290,
      trio: 1529,
      duo: 1089,
    },
    // Czechia stays in the €15 Mid-EU zone (Gilles, 20 Dec), ≈369 Kč at FX;
    // free from 2 bottles.
    shipping: {
      standard: 369,
    },
    flag: "🇨🇿",
    flagCode: "CZ",
  },
];

// Geo-redirect policy (Gilles, 2026-08-22): two rules.
// 1. CURRENCY RULE (the main rule): visitors whose market uses a non-EUR
//    currency are redirected to their locale — being priced in your own
//    currency is why currency markets exist (today: DK → DKK, SE → SEK).
//    Any future non-EUR market inherits this automatically.
// 2. LANGUAGE EXCEPTION: France redirects despite using EUR — French
//    visitors are far less inclined towards English.
// Everyone else (NL, BE, DE, …) lands on the default EN/EUR site: ATTIMO
// communicates in English by default as an international European brand,
// and the language locales exist for search capture (Google, the locale
// selector, and direct /xx links still reach them).
export const COUNTRY_TO_LOCALE: Record<string, Locale> = Object.fromEntries(
  LOCALES.filter(
    (l) => l.slug && (l.currency.code !== "EUR" || l.country === "FR"),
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
  if (locale.lang === "en") return undefined;
  return { country: locale.country, language: locale.shopifyLanguage };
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
  if (locale.lang === "pl" || locale.lang === "cs") {
    const [int, frac] = formatted.split(".");
    formatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + (frac ? "," + frac : "");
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
