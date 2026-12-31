import { useState, useEffect, useCallback, useMemo } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useParams } from "@/lib/router-stub";
import { MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Droplets, Sparkles, UtensilsCrossed, Sprout, Beaker, Link, ShieldCheck, Truck, Info, Lightbulb, FlaskConical } from "lucide-react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { ProductOriginStory } from "@/components/product/ProductOriginStory";
import { ProductOriginRegion } from "@/components/product/ProductOriginRegion";
import { ProductLabTrust } from "@/components/product/ProductLabTrust";
import { METHODS_SLUGS } from "@/lib/polyphenolMethodsContent";
import { postHrefFor } from "@/lib/postLinks";
import { OilComparison } from "@/components/OilComparison";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { ProductInfoTabs } from "@/components/ProductInfoTabs";
import { VARIETIES, varietyHrefFor, type VarietyLang } from "@/lib/varieties/data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { fetchProducts, fetchSellingPlans, fetchVariantQuantityAvailable, ShopifyProduct, SellingPlan } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { getProductContent, resolveShopifyHandle } from "@/lib/productContent";
import { QuantitySelector, getVolumeDiscountPercent } from "@/components/QuantitySelector";
import { PurchaseOptions } from "@/components/PurchaseOptions";
import { FormatSelector, type ProductFormat } from "@/components/FormatSelector";
import { buildCoratina3LProduct, CORATINA_3L_VARIANT_ID, CORATINA_3L_IMAGE, CORATINA_3L_THUMB, CORATINA_3L_IMAGES, CORATINA_3L_HANDLE, CORATINA_3L_BOTTLE_EQUIVALENT } from "@/lib/coratina3L";
import { NotifyMeForm } from "@/components/NotifyMeForm";
import { StickyBuyBar } from "@/components/product/StickyBuyBar";
import { PRODUCT_LOOKS, pagePalette, type ProductLook } from "@/lib/oilColours";
import { T, alpha, oilThemeCss } from "@/lib/theme";
import { sheetStrings } from "@/lib/pdpSheetI18n";
import type { PdpAnalysis } from "@/lib/certificates/pdpLab";
import { LabPanel } from "@/components/product/LabPanel";
import { LabAnalysis, LabSection } from "@/components/product/LabAnalysis";
import { LabSheet } from "@/components/product/LabSheet";
import type { PdpLab } from "@/lib/certificates/pdpLab";
import type { ProductReview } from "@/lib/junip";
import { sizedImage } from "@/lib/merchImages";
import { YouMightAlsoLike } from "@/components/YouMightAlsoLike";
import { BlogSection } from "@/components/BlogSection";
import { detectCountry, getFreeShippingThreshold, freeShippingAvailable, readShippingTierCookie, isCountrySupported, GeoResult } from "@/lib/shipping";
import { UnsupportedCountryNotice } from "@/components/UnsupportedCountryNotice";
import { DEFAULT_LOCALE, currentPrice, formatPrice, localizeHref, salePrice, shopifyContextForLocale, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";
import { usePriceLocale } from "@/lib/i18n/usePriceLocale";

interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  excerpt: string;
  coverImage: any;
}

interface ProductPageProps {
  handle?: string;
  initialProducts?: ShopifyProduct[];
  initialSellingPlans?: SellingPlan[];
  initialBlogPosts?: BlogPost[];
  locale?: Locale;
  initialFormat?: ProductFormat;
  /** Prototype only: a stand-in product for an oil not yet in Shopify. */
  mockProduct?: ShopifyProduct;
  /** Lab figures from a certificate on the Index standard (IOC Method 2); replaces the content file's lab numbers. */
  lab?: PdpLab;
  /** Prototype only: a later harvest's bottle, badge and harvest date over the season look. */
  season?: Partial<ProductLook>;
  /** Prototype only: the page in the Polyphenol Index's visual language. */
  design?: "index" | "label" | "field" | "sheet";
  /** Prototype only: the stock state shown when no ?state= is given. */
  stockState?: string;
  /** The lab sheet shows the page's own lab values (productContent, translated) instead of the certificate's; the certificate gives the lab and date. */
  contentFigures?: boolean;
  /** Junip reviews shown in the reviews band (every review, this product's first); the JSON-LD is built from the product's own. */
  reviews?: ProductReview[];
}

const ProductPage = ({ handle: handleProp, initialProducts, initialSellingPlans, initialBlogPosts, locale: baseLocale = DEFAULT_LOCALE, initialFormat, mockProduct, lab, season, design, stockState, contentFigures, reviews }: ProductPageProps = {}) => {
  const params = useParams<{handle: string;}>();
  const handle = handleProp ?? params.handle;
  const locale = usePriceLocale(baseLocale);
  const t = getDict(locale).product;
  const [products, setProducts] = useState<ShopifyProduct[]>(initialProducts ?? []);
  const [loading, setLoading] = useState(initialProducts && initialProducts.length > 0 ? false : true);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  // Coratina-only: 500ml bottle vs 3L bag-in-box purchase option. initialFormat
  // (from the dedicated /coratina-3l landing page) preselects the box on both
  // server and client render, so there's no hydration mismatch on the hero.
  const [format, setFormat] = useState<ProductFormat>(initialFormat ?? "bottle");
  // Live Shopify stock for the main variant; drives the "Last bottles" badge
  // when it drops below the low-stock threshold. null = unknown (scope off /
  // request failed) → keep the plain "In Stock" badge.
  const [availableQty, setAvailableQty] = useState<number | null>(null);
  // Same, for the 3L box variant (drives "Last boxes"). Null while the box
  // product is still a draft / off the Storefront channel — falls back to the
  // plain "In Stock" badge until it's published.
  const [boxQty, setBoxQty] = useState<number | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [purchaseType, setPurchaseType] = useState<"one-time" | "subscribe">("one-time");
  const [selectedSellingPlanId, setSelectedSellingPlanId] = useState<string | null>(
    initialSellingPlans && initialSellingPlans.length > 0 ? initialSellingPlans[0].id : null
  );
  const [sellingPlans, setSellingPlans] = useState<SellingPlan[]>(initialSellingPlans ?? []);
  const addItem = useCartStore((state) => state.addItem);
  const cartItems = useCartStore((state) => state.items);
  // 3L box counts as its 6-bottle equivalent so a single box clears the
  // free-shipping threshold on its own (matches CartDrawer).
  const cartBottleCount = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) =>
          sum +
          (item.product?.node?.handle === CORATINA_3L_HANDLE
            ? CORATINA_3L_BOTTLE_EQUIVALENT * item.quantity
            : item.quantity),
        0
      ),
    [cartItems]
  );
  const isMobile = useIsMobile();
  // Review aid, never on the production host: ?state=in-stock | low | sold-out |
  // all-out | box-out | unsupported forces that stock state so every state of
  // the page can be looked at on localhost and on Vercel previews.
  // A prototype page passes its stock state, so the server render already
  // shows it and nothing waits on hydration.
  const [forcedState, setForcedState] = useState<string | null>(stockState ?? null);
  useEffect(() => {
    if (/(^|\.)attimo-oil\.com$/.test(window.location.hostname)) return;
    setForcedState(new URLSearchParams(window.location.search).get("state") ?? stockState ?? null);
  }, []);
  const [countryCode, setCountryCode] = useState<string | null>(null);
  const [countryName, setCountryName] = useState<string | null>(null);
  // Prefer the tier set by middleware (read from cookie) — single source of
  // truth shared with the announce bar. Fall back to ipapi-based detection.
  // Read in a useEffect (not a render-time useMemo): the cookie is reliably
  // present after mount, whereas a render-time read raced hydration and could
  // silently fall back to the default-2 threshold even in threshold-3 markets.
  // Initialised to the SSR value (default threshold) so hydration matches.
  const [freeShippingThreshold, setFreeShippingThreshold] = useState<number>(
    () => getFreeShippingThreshold(null),
  );
  useEffect(() => {
    const cookieTier = readShippingTierCookie();
    setFreeShippingThreshold(cookieTier ?? getFreeShippingThreshold(countryCode));
  }, [countryCode]);
  const countrySupported = useMemo(() => isCountrySupported(countryCode), [countryCode]);

  useEffect(() => {
    detectCountry().then(({ countryCode: cc, countryName: cn }) => {
      setCountryCode(cc);
      setCountryName(cn);
    });
  }, []);

  // Scroll to top when navigating between products
  useEffect(() => {
    const scrollContainer = document.querySelector('.overflow-y-scroll');
    if (scrollContainer) scrollContainer.scrollTop = 0;
    window.scrollTo(0, 0);
  }, [handle]);

  const shopifyHandle = resolveShopifyHandle(handle);

  // Revalidate availability against Shopify on mount.
  //
  // `initialProducts` is fetched at BUILD time (these routes are static), so it
  // is only ever a snapshot of the last deploy. This effect used to bail out
  // whenever that snapshot existed — which is always — so the PDP showed
  // deploy-time stock forever: restocked oils stayed "Sold Out" behind a notify
  // form, and (worse) sold-out oils kept taking add-to-carts until someone
  // rebuilt. The homepage widget always fetched live, hence the mismatch.
  //
  // Keep the build-time data for instant first paint (no spinner, good for SEO)
  // and correct it in the background. Pass the same locale context the route
  // used at build so localized PDPs revalidate against their own market.
  useEffect(() => {
    let cancelled = false;
    const loadProducts = async () => {
      try {
        const ctx = shopifyContextForLocale(locale);
        const [fetchedProducts, exactHandleProducts] = await Promise.all([
          fetchProducts(50, undefined, ctx),
          shopifyHandle ? fetchProducts(1, `handle:${shopifyHandle}`, ctx) : Promise.resolve([]),
        ]);
        if (cancelled) return;

        const dedupedProducts = [...fetchedProducts, ...exactHandleProducts].filter(
          (product, index, arr) => arr.findIndex((p) => p.node.id === product.node.id) === index
        );

        // Never blank a page we already painted: an empty result means Shopify
        // was unreachable, not that the catalogue is empty.
        if (dedupedProducts.length > 0) setProducts(dedupedProducts);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    loadProducts();
    return () => {
      cancelled = true;
    };
  }, [shopifyHandle, locale]);

  // Fetch selling plans separately (requires unauthenticated_read_selling_plans scope)
  useEffect(() => {
    if (!shopifyHandle) return;
    if (initialSellingPlans !== undefined) return;
    fetchSellingPlans(shopifyHandle).then((plans) => {
      setSellingPlans(plans);
      if (plans.length > 0) {
        setSelectedSellingPlanId(plans[0].id);
      }
    });
  }, [shopifyHandle, initialSellingPlans]);

  const product = mockProduct ?? products.find((p) => p.node.handle === shopifyHandle);
  const baseContent = getProductContent(handle, locale);
  // With certificate figures, every lab number on the page comes from them.
  const content = lab
    ? { ...baseContent, labTiles: lab.labTiles, labReportUrl: lab.labReportUrl, polyphenolValue: lab.polyphenolValue, labTrust: { ...baseContent.labTrust, values: lab.labTrustValues } }
    : baseContent;
  // Season-2 look, for the pages that opt in (src/lib/oilColours.ts): the oil's
  // faded field and dark ink carry the page's coloured surfaces; its accent
  // (the label's vivid print colour) is the text on ink and fills the buttons.
  const baseLook = handle ? PRODUCT_LOOKS[handle] : undefined;
  // A harvest prototype overrides the season look: its bottle, badge and harvest date.
  const look0 = baseLook && season ? { ...baseLook, ...season } : baseLook;
  // Themed page (sheet design): every colour is a token (src/lib/theme.ts) set
  // per oil for light and dark, so one render serves both modes. The look's
  // field / ink / accent become the stage, the fill and the text on the fill.
  const th = design === "sheet" && !!look0 && !!lab;
  const look = th && look0 ? { ...look0, field: T.stage, ink: T.fill, accent: T.onFill } : look0;
  const accent = th ? T.accent : look ? look.accent : content.buttonColor;
  // Redesign prototype, light (v2): cream base and three colours from the
  // label: the field (sage for Coratina: bottle stage, lab sheet, origin
  // region), the ink (value-prop tiles, lab section, comparison column) and
  // the accent (add to cart, titles on ink).
  const pal = (design === "index" || design === "field") && look ? pagePalette(look) : null;
  // Field design (v4): v2 below the hero; the hero is the field end to end.
  const fp = design === "field" && pal && lab ? pal : null;
  const ix = !!pal && !!lab;
  // Label design (v3): the hero is the label itself (ink ground, print-colour
  // type, the bottle in a field-coloured arch); the figures get their own band
  // in the print colour; the rest alternates field, cream and ink.
  const lp = design === "label" && look && lab ? { ...pagePalette(look), compInk: look.ink } : null;
  // Sheet design (v5): v1's colours throughout; the lab figures as one ruled
  // sheet on v1's tile wash (the field at 40%), bars against each reference.
  const sp = th && look0 ? { ...pagePalette(look0), ink: T.text, accent: T.accent, field: T.band, cream: T.surface } : null;
  const sheetBg = th ? T.surface : look ? `${look.field}66` : undefined;
  const ss = sheetStrings(locale.lang);
  // The lab sheet in the oil's print colour: the band and the oil's bars.
  // Bars: the oil's dark ink in light (the print colour is too pale on cream), its print colour in dark.
  const sheetTone = { band: T.accent, bandText: T.onAccent, bar: T.fill };
  const sheetIndexHref = ss.indexHref;
  // The lab sheet from the page's own values: the six lab values listed on the
  // page (polyphenols, oleocanthal, oleacein, then acidity, peroxides, K270),
  // in the page's language; the certificate gives the lab and the month.
  const sheetLab: PdpLab | undefined = th && lab && contentFigures ? (() => {
    // Labels, references and descriptions in the page's language; the figures
    // from the certificate. A figure the certificate lacks shows as pending,
    // never as last harvest's value.
    const labVals = lab.labTrustValues;
    const fromLab = (i: number) => {
      const want = [/polyphenol/i, /oleocanthal/i, /oleacein/i, /acidity/i, /peroxide/i, /^K2/i][i];
      return want ? labVals.find((x) => want.test(x.label)) : undefined;
    };
    const vals = baseContent.labTrust.values.map((v, i) => {
      const lv = fromLab(i);
      // Certificate figures are written the English way (1,094 · 0.20); show
      // them in the page's number format.
      const loc = (x: string) => {
        const m = x.match(/^(~?)([0-9.,]+)$/);
        if (!m) return x;
        const n = parseFloat(m[2].replace(/,/g, ""));
        const dec = (m[2].split(".")[1] ?? "").length;
        return m[1] + new Intl.NumberFormat(locale.lang, { minimumFractionDigits: dec, maximumFractionDigits: dec, ...(locale.lang === "it" && { useGrouping: "always" as const }) }).format(n);
      };
      return { ...v, value: lv ? lv.value.replace(/,/g, "") : "—", shown: lv ? loc(lv.value) : "—", label: i === 5 && lv ? lv.label : v.label };
    });
    const num = (v: string) => parseFloat(v.replace(",", ".").replace("%", ""));
    const pending = (v: string) => !v || v.trim() === "—" || Number.isNaN(num(v));
    // The bar's reference is the first number in the text ("avg. ~150 mg/kg",
    // "EU limit 0.8%"), whatever the page's language calls it. "avg. <10" gives
    // no figure to draw against, so it stays 0.
    const refOf = (std: string) => { const m = std.match(/(?:^|[^<\d.,])(\d[\d.,]*)/); return m ? num(m[1]) : 0; };
    const keys = ["total", "oleocanthal", "oleacein"], qkeys = ["acidity", "peroxides", "k270"];
    const labName = lab.analysis.lab.split(",")[0].replace(/\s*\(.*?\)/g, "").replace(/\s+S\.L\.U\.$|\s+S\.r\.l\.$/i, "");
    const month = lab.analysis.reportIso ? new Date(`${lab.analysis.reportIso}T00:00:00Z`).toLocaleDateString(locale.lang, { month: "long", year: "numeric", timeZone: "UTC" }) : "";
    const analysis: PdpAnalysis = {
      ...lab.analysis,
      meta: [labName, month].filter(Boolean).join(" · "),
      compounds: vals.slice(0, 3).map((v, i) => ({ key: keys[i], label: v.label, value: pending(v.value) ? 0 : num(v.value), display: pending(v.value) ? "—" : v.shown, unit: v.unit || "mg/kg", ref: refOf(v.standard), refLabel: v.standard, refShort: v.standard, description: v.description, pending: pending(v.value) })),
      quality: vals.slice(3).map((v, i) => ({ key: qkeys[i] ?? `q${i}`, label: v.label, value: pending(v.value) ? 0 : num(v.value), display: pending(v.value) ? "—" : v.shown, unit: v.unit, max: refOf(v.standard) || 1, maxDisplay: "", limitLabel: v.standard, description: v.description, pending: pending(v.value) })),
    };
    return { ...lab, analysis, polyphenolDisplay: `${vals[0].shown} ${vals[0].unit}`.trim() };
  })() : lab;
  const formTone = th ? { bg: T.surface, text: T.text, muted: alpha(T.text, "cc"), buttonBg: T.fill, buttonText: T.onFill } : fp ? { bg: fp.cream, text: fp.ink, muted: `${fp.ink}cc`, buttonBg: fp.ink, buttonText: fp.accent } : lp ? { bg: lp.field, text: lp.ink, muted: `${lp.ink}cc`, buttonBg: lp.ink, buttonText: lp.accent } : pal ? { bg: pal.ink, text: pal.cream, muted: `${pal.cream}cc`, buttonBg: pal.accent, buttonText: pal.ink } : look ? { bg: look.field, text: look.ink, muted: `${look.ink}cc`, buttonBg: look.ink, buttonText: look.accent } : undefined;
  const mainVariantId = product?.node.variants.edges[0]?.node.id;

  // Fetch live stock for the "Last bottles" low-stock badge.
  useEffect(() => {
    if (!mainVariantId) {
      setAvailableQty(null);
      return;
    }
    let cancelled = false;
    fetchVariantQuantityAvailable(mainVariantId, shopifyContextForLocale(locale)).then((qty) => {
      if (!cancelled) setAvailableQty(qty);
    });
    return () => { cancelled = true; };
  }, [mainVariantId, locale]);

  // Live stock for the 3L box (Coratina only). Returns null until the box is
  // published to the Storefront channel; then drives the "Last boxes" badge.
  useEffect(() => {
    if (handle !== "coratina") {
      setBoxQty(null);
      return;
    }
    let cancelled = false;
    fetchVariantQuantityAvailable(CORATINA_3L_VARIANT_ID, shopifyContextForLocale(locale)).then((qty) => {
      if (!cancelled) setBoxQty(qty);
    });
    return () => { cancelled = true; };
  }, [handle, locale]);

  // Honor a ?format=box deep-link (e.g. from the homepage size selector).
  // Done in an effect (not the initial state) so SSR and first client render
  // both start on "bottle" — avoids a hydration mismatch on the hero image.
  useEffect(() => {
    if (handle !== "coratina") return;
    const qs = new URLSearchParams(window.location.search);
    if (qs.get("format") === "box") setFormat("box");
  }, [handle]);

  useEffect(() => {
    if (!content) return;
    const productName = content.heroTitle?.split(" D'")[0]?.split(" DE ")[0] || handle || '';
    document.title = `ATTIMO ${productName.charAt(0) + productName.slice(1).toLowerCase()} | ${t.titleSuffix}`;
    return () => { document.title = `ATTIMO ${t.titleSuffix}`; };
  }, [handle, content]);

  // Meta Pixel: ViewContent
  useEffect(() => {
    if (!handle) return;
    const nameMap: Record<string, string> = {
      nocellara: 'Nocellara del Belice',
      coratina: 'Coratina',
      peranzana: 'Peranzana',
      picual: 'Picual',
    };
    const productName = nameMap[handle];
    if (!productName) return;
    const slug = handle as "coratina" | "nocellara" | "peranzana" | "picual";
    (window as any).fbq?.('track', 'ViewContent', {
      content_name: productName,
      content_ids: [handle],
      content_type: 'product',
      value: currentPrice(locale, slug),
      currency: locale.currency.code,
    });
  }, [handle, locale]);

  useEffect(() => {
    const ogMap: Record<string, { title: string; description: string; image: string }> = {
      nocellara: { title: "Attimo Nocellara Extra Virgin Olive Oil | 400mg/kg Polyphenols", description: "Single-variety Nocellara extra virgin olive oil from Sicily. Early harvest, cold-pressed. 400mg/kg polyphenols — lab tested. 500ml.", image: "https://cdn.shopify.com/s/files/1/0949/7867/0975/files/NOCELLARA1_1.png?v=1772735243" },
      coratina: { title: "Attimo Coratina Extra Virgin Olive Oil | 1,094 mg/kg Polyphenols", description: "Single-variety Coratina extra virgin olive oil from Puglia, 2026/27 harvest. Early harvest, cold-pressed. 1,094 mg/kg polyphenols (IOC Method 2), lab-tested. Certified organic. 500ml.", image: "https://cdn.shopify.com/s/files/1/0949/7867/0975/files/Coratina-2_1_1.png?v=1773399330" },
      picual: { title: "Attimo Picual Extra Virgin Olive Oil | 389 mg/kg Polyphenols", description: "Single-variety Picual extra virgin olive oil from Andalusia, 2026/27 harvest. Early harvest, cold-pressed. 389 mg/kg polyphenols (IOC Method 1), lab-tested. 500ml.", image: "https://cdn.shopify.com/s/files/1/0949/7867/0975/files/Picual-v21.png?v=1773401549" }
    };
    const og = handle ? ogMap[handle] : undefined;
    // Certificate figures: the server-rendered tags already carry them.
    if (!og || lab) return;
    const titleEl = document.querySelector('meta[property="og:title"]');
    const descEl = document.querySelector('meta[property="og:description"]');
    const imgEl = document.querySelector('meta[property="og:image"]');
    const origTitle = titleEl?.getAttribute('content');
    const origDesc = descEl?.getAttribute('content');
    const origImg = imgEl?.getAttribute('content');
    if (titleEl) titleEl.setAttribute('content', og.title);
    if (descEl) descEl.setAttribute('content', og.description);
    if (imgEl) imgEl.setAttribute('content', og.image);
    return () => {
      if (titleEl && origTitle) titleEl.setAttribute('content', origTitle);
      if (descEl && origDesc) descEl.setAttribute('content', origDesc);
      if (imgEl && origImg) imgEl.setAttribute('content', origImg);
    };
  }, [handle]);

  const productSlug = (handle ?? "coratina") as "coratina" | "nocellara" | "peranzana" | "picual";
  // 25/26 end-of-season sale (Shopify price set to match): the sale price is
  // the price; the regular one shows struck through.
  // A prototype oil that is not in the price list yet carries its own price.
  const REGULAR_PRICE = (locale.prices as Record<string, number | undefined>)[handle ?? "coratina"] ?? PRODUCT_LOOKS[productSlug]?.price ?? locale.prices[productSlug];
  // Forced review states show the regular season price, except ?state=sale.
  const SALE_PRICE = forcedState && forcedState !== "sale" && forcedState !== "sold-out" && forcedState !== "all-out" ? undefined : salePrice(locale, productSlug);
  const ONE_TIME_PRICE = SALE_PRICE ?? REGULAR_PRICE;
  // Subscription is a flat ~8% discount applied to the base price.
  const SUBSCRIPTION_PRICE = Math.round(ONE_TIME_PRICE * (22 / 24) * 100) / 100;
  const activePrice = purchaseType === "subscribe" ? SUBSCRIPTION_PRICE : ONE_TIME_PRICE;

  // 3L bag-in-box option (Coratina PDP only). The box is a separate Shopify
  // product; selecting it hides the quantity/subscribe controls, locks qty to
  // 1, and swaps the active price to the box's per-locale price.
  const showFormatToggle = handle === "coratina";
  const boxPrice = locale.prices.coratina3L ?? 89;
  const isBox = showFormatToggle && format === "box";
  const activeUnitPrice = isBox ? boxPrice : activePrice;

  const handleAddToCart = () => {
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({ event: 'add_to_cart_custom' });

    // Meta Pixel: AddToCart + InitiateCheckout
    const nameMap: Record<string, string> = {
      nocellara: 'Nocellara del Belice',
      coratina: 'Coratina',
      peranzana: 'Peranzana',
      picual: 'Picual',
    };
    const pixelName = nameMap[handle || ''] || handle || '';
    const cartQuantity = isBox ? 1 : selectedQuantity;
    const totalValue = activeUnitPrice * cartQuantity;
    (window as any).fbq?.('track', 'AddToCart', {
      content_name: isBox ? `${pixelName} 3L` : pixelName,
      content_ids: [isBox ? 'coratina-3l' : handle],
      content_type: 'product',
      value: totalValue,
      currency: locale.currency.code,
    });
    (window as any).fbq?.('track', 'InitiateCheckout', {
      value: totalValue,
      currency: locale.currency.code,
      num_items: cartQuantity,
    });

    // 3L bag-in-box: add the separate Shopify product's variant. Its handle
    // isn't a known oil slug, so CartDrawer renders the stored line price
    // (per-locale boxPrice) directly. One-time only, quantity locked to 1.
    if (isBox) {
      addItem({
        product: buildCoratina3LProduct(
          locale,
          `${content.heroTitle} — ${t.formatBoxName}`,
          CORATINA_3L_IMAGE,
        ),
        variantId: CORATINA_3L_VARIANT_ID,
        variantTitle: "3L",
        price: { amount: String(boxPrice), currencyCode: locale.currency.code },
        quantity: 1,
        selectedOptions: [],
        isSubscription: false,
      });
      toast.success(t.toastAddedBox, { position: "top-center" });
      return;
    }

    if (!product) return;
    const variant = product.node.variants.edges[0].node;

    addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: { amount: String(activePrice), currencyCode: locale.currency.code },
      quantity: selectedQuantity,
      selectedOptions: variant.selectedOptions || [],
      isSubscription: purchaseType === "subscribe",
      ...(purchaseType === "subscribe" && selectedSellingPlanId ? { sellingPlanId: selectedSellingPlanId } : {})
    });
    toast.success(t.toastAdded.replace("{n}", String(selectedQuantity)).replace(/\{plural\}/g, selectedQuantity > 1 ? "s" : ""), {
      position: "top-center"
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: 'var(--page)' }}>
      <Header onWaitlistClick={() => {}} forceScrolled themeToggle={th} locale={locale} />
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-olive-medium">{t.loading}</p>
        </div>
      </div>);

  }

  if (!product) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: 'var(--page)' }}>
        <Header onWaitlistClick={() => {}} forceScrolled themeToggle={th} locale={locale} />
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-olive-medium">{t.notFound}</p>
        </div>
      </div>);

  }

  const productImages = product.node.images?.edges || [];
  // When the 3L box format is selected, the main image + thumbnails switch to
  // the box renders (packshot + lifestyle) instead of the bottle gallery.
  const boxImages = CORATINA_3L_IMAGES.map((url) => ({
    node: { url, altText: "ATTIMO Coratina 3L bag-in-box" },
  }));
  // 26/27 pages show the new bottle only: the other Shopify photos carry last
  // season's labels until new ones are shot.
  const activeImages = isBox ? boxImages : season ? productImages.slice(0, 1) : productImages;
  const currencyCode = product.node.priceRange.minVariantPrice.currencyCode;

  const isInStock = forcedState === "in-stock" || forcedState === "sale" || forcedState === "low" || forcedState === "box-out" || forcedState === "unsupported"
    ? true
    : forcedState === "sold-out" || forcedState === "all-out"
      ? false
      : product.node.variants.edges.some(v => v.node.availableForSale);
  // Box availability (Coratina only). boxQty is null when the storefront can't
  // read inventory — treat unknown as available so we never wrongly hide it.
  // Before the live quantity arrives (server render, first paint), fall back to
  // the box's availableForSale from the build data, so the static HTML that
  // crawlers and agents read states the real stock.
  const boxFromBuild = (initialProducts ?? []).find((p) => p.node.handle === CORATINA_3L_HANDLE)?.node.variants.edges.some((v) => v.node.availableForSale);
  const boxInStock = forcedState === "all-out" || forcedState === "box-out" ? false : forcedState ? true : boxQty === null ? (boxFromBuild ?? true) : boxQty > 0;
  // Whether the CURRENTLY selected format is buyable. Bottle out of stock but
  // box selected → box is buyable; box selected only exists for Coratina.
  const selectionInStock = isBox ? boxInStock : isInStock;

  // Per-product out-of-stock copy. Anything not listed falls back to the
  // generic "Sold Out" / default NotifyMeForm copy below.
  // Between seasons (Oct 2026): Coratina and Picual 25/26 are sold out; the
  // form signs people up for the new harvest of that variety.
  const newHarvestCopy = (name: string) => ({
    badge: t.betweenSeasonBadge,
    badgeClass: "text-olive-dark",
    formHeading: t.newBatchHeading,
    formSubtitle: t.newBatchSubtitle.replace("{name}", name),
  });
  const OOS_COPY: Record<string, {
    badge: string;
    badgeClass: string;
    formHeading?: string;
    formSubtitle?: string;
  }> = {
    picual: newHarvestCopy("Picual"),
    coratina: newHarvestCopy("Coratina"),
    peranzana: newHarvestCopy("Peranzana"),
  };
  const oosCopy = handle ? OOS_COPY[handle] : undefined;

  const totalPrice = selectedQuantity * activePrice;

  const atlasSlug = VARIETIES.find((v) => handle === v.slug || handle === `${v.slug}-3l`)?.slug;

  // Attribute grid inspired by Arsenio — Composition, Color, Food pairings, Nose
  const attributes = [
  {
    icon: <Droplets size={20} className="text-olive-dark" />,
    label: t.attrVariety,
    // The variety name links to its page in the olive atlas.
    value: atlasSlug ? <>100% <a href={varietyHrefFor(locale.lang as VarietyLang, atlasSlug)} className="underline decoration-1 underline-offset-4 hover:opacity-70">{content.tabs.details.olive}</a></> : `100% ${content.tabs.details.olive}`
  },
  {
    icon: <MapPin size={20} className="text-olive-dark" />,
    label: t.attrOrigin,
    value: content.tabs.details.origin
  },
  {
    icon: <Sprout size={20} className="text-olive-dark" />,
    label: t.attrHarvest,
    value: look?.harvestDate ?? t.harvestDate
  },
  {
    icon: <Sparkles size={20} className="text-olive-dark" />,
    label: t.attrFlavour,
    value: content.tabs.details.flavor
  }];


  // Nothing on this page can be bought: bottle sold out and no box to fall
  // back on. The email form then leads the buy area.
  const nothingBuyable = !isInStock && (!showFormatToggle || !boxInStock);
  const unsupportedCountry = forcedState === "unsupported" || (countrySupported === false && !!countryName && !!countryCode);
  const formatPicker = showFormatToggle ? (
    <FormatSelector
      format={format}
      onFormatChange={(f) => { setFormat(f); setSelectedImageIndex(0); }}
      bottlePrice={ONE_TIME_PRICE}
      boxPrice={boxPrice}
      bottleImage={sizedImage(productImages[0]?.node?.url, 240)}
      boxImage={CORATINA_3L_THUMB}
      bottleInStock={isInStock}
      boxInStock={boxInStock}
      locale={locale} />
  ) : null;
  // Total shown on the add-to-cart button and the phone buy bar.
  const buyQty = isBox ? 1 : selectedQuantity;
  const buyDiscount = isBox || purchaseType === "subscribe" ? 0 : getVolumeDiscountPercent(selectedQuantity);
  const buyTotal = buyQty * (isBox ? boxPrice : activePrice) * (1 - buyDiscount);

  return (
    <div className={`relative min-h-screen flex flex-col${lp ? " pdp-label" : ""}${fp ? " pdp-field" : ""}${th ? " pdp-theme" : " theme-off"}`} style={{ backgroundColor: th ? T.page : "#FFFAEA" }}>
      {/* Label design: the buy column on the label's ink. Unselected options
          are outlined, the selected one takes the field (as the lab sheet), add to cart is the only
          print-colour fill; header links turn cream over the ink column. */}
      {lp && <style dangerouslySetInnerHTML={{ __html: [
        `.pdp-label .product-hero{background:${lp.ink}}`,
        `.pdp-label .product-hero .text-olive-dark{color:${lp.cream}!important}`,
        `.pdp-label .product-hero .text-olive-medium{color:${lp.cream}b3!important}`,
        `.pdp-label .product-hero .text-olive-light,.pdp-label .product-hero [class*="text-olive-medium/"]{color:${lp.cream}80!important}`,
        `.pdp-label .product-hero [class*="border-olive"]{border-color:${lp.cream}26!important}`,
        `.pdp-label .product-hero [class*="decoration-olive"]{text-decoration-color:${lp.cream}59!important}`,
        `.pdp-label .product-hero h1{color:${lp.accent}!important}`,
        `.pdp-label .product-hero svg.text-olive-dark,.pdp-label .product-hero .text-olive-dark svg{color:${lp.accent}!important}`,
        `.pdp-label .product-hero .look-ink button.border-2{background:transparent!important;border-color:${lp.cream}2e!important;color:${lp.cream}!important}`,
        `.pdp-label .product-hero .look-ink button.border-2:hover{border-color:${lp.cream}66!important}`,
        `.pdp-label .product-hero .look-ink button.border-2[class~="border-olive-dark"]{background:${lp.field}!important;border-color:${lp.field}!important}`,
        `.pdp-label .product-hero .look-ink button.border-2[class~="border-olive-dark"] *{color:${lp.ink}!important}`,
        `.pdp-label .product-hero .look-ink button.border-2[class~="border-olive-dark"] [class*="text-olive-medium"],.pdp-label .product-hero .look-ink button.border-2[class~="border-olive-dark"] [class*="opacity"]{color:${lp.ink}b3!important}`,
        `.pdp-label .product-hero .look-ink button.border-2[class~="border-olive-dark"] .border-cream,.pdp-label .product-hero .look-ink button.border-2[class~="border-olive-dark"] [class*="border-cream"]{border-color:${lp.ink}!important}`,
        `.pdp-label .product-hero .look-ink button.border-2[class~="border-olive-dark"] .bg-cream,.pdp-label .product-hero .look-ink button.border-2[class~="border-olive-dark"] [class*="bg-cream"]{background-color:${lp.ink}!important}`,
        `.pdp-label .product-hero #pdp-add-to-cart{background:${lp.accent}!important;border-radius:12px}`,
        `.pdp-label .product-hero #pdp-add-to-cart,.pdp-label .product-hero #pdp-add-to-cart *{color:${lp.ink}!important}`,
        `.pdp-label .product-hero [class*="bg-white"]{background-color:transparent!important}`,
        `.pdp-label .product-hero span.bg-olive-dark{background:${lp.accent}!important;color:${lp.ink}!important}`,
        `@media (min-width:1024px){.pdp-label header .text-olive-dark,.pdp-label header nav a,.pdp-label header button{color:${lp.cream}!important}}`,
      ].join("") }} />}
      {/* Field design: the hero on the oil's field end to end. Options sit on a
          light wash of cream, the selected one is cream with an ink edge, add to
          cart is ink with the print colour, the lab sheet is cream. */}
      {fp && <style dangerouslySetInnerHTML={{ __html: [
        `.pdp-field .product-hero{background:${fp.field}}`,
        `.pdp-field .product-hero .text-olive-medium,.pdp-field .product-hero [class*="text-olive-medium/"]{color:${fp.ink}d9!important}`,
        `.pdp-field .product-hero .text-olive-light{color:${fp.ink}bf!important}`,
        `.pdp-field .product-hero .text-olive-dark{color:${fp.ink}!important}`,
        `.pdp-field .product-hero .look-ink button.border-2{background:${fp.cream}59!important;border-color:${fp.ink}26!important}`,
        `.pdp-field .product-hero .look-ink button.border-2:hover{border-color:${fp.ink}66!important}`,
        `.pdp-field .product-hero .look-ink button.border-2[class~="border-olive-dark"]{background:${fp.cream}!important;border-color:${fp.ink}!important}`,
        `.pdp-field .product-hero .look-ink button.border-2[class~="border-olive-dark"] *{color:${fp.ink}!important}`,
        `.pdp-field .product-hero .look-ink button.border-2[class~="border-olive-dark"] [class*="text-olive-medium"]{color:${fp.ink}b3!important}`,
        `.pdp-field .product-hero .look-ink button.border-2[class~="border-olive-dark"] .border-cream,.pdp-field .product-hero .look-ink button.border-2[class~="border-olive-dark"] [class*="border-cream"]{border-color:${fp.ink}!important}`,
        `.pdp-field .product-hero .look-ink button.border-2[class~="border-olive-dark"] .bg-cream,.pdp-field .product-hero .look-ink button.border-2[class~="border-olive-dark"] [class*="bg-cream"]{background-color:${fp.ink}!important}`,
        `.pdp-field .product-hero #pdp-add-to-cart{background:${fp.ink}!important;border-radius:12px}`,
        `.pdp-field .product-hero #pdp-add-to-cart,.pdp-field .product-hero #pdp-add-to-cart *{color:${fp.accent}!important}`,
        `.pdp-field .product-hero [class*="bg-white"]:not(button){background-color:${fp.cream}59!important}`,
      ].join("") }} />}
      {th && look0 && <style dangerouslySetInnerHTML={{ __html: oilThemeCss(look0) }} />}
      <Header onWaitlistClick={() => {}} forceTransparent darkNav themeToggle={th} locale={locale} />
      
      {/* Product Hero Section */}
      <section className="product-hero lg:pt-0">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-0 items-start">
            
            {/* Left: Full-bleed sticky image */}
            <div className="lg:sticky lg:top-0 lg:self-start">
              <div className="w-full h-[50vh] md:h-auto md:max-h-[75vh] md:aspect-[3/4] lg:max-h-none lg:aspect-auto lg:h-screen relative overflow-hidden" style={look ? { backgroundColor: look.field } : undefined}>
                {look && !isBox && selectedImageIndex === 0 ? (
                  // Season-2 look: the bottle stands on its colour field, as in
                  // the homepage harvest section.
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img
                      src={look.cutout}
                      alt={product.node.title}
                      className="block w-auto"
                      style={{ height: "clamp(290px, 74%, 720px)", filter: "drop-shadow(0 20px 22px rgba(16,34,27,.24))" }} />
                  </div>
                ) : (
                <img
                src={sizedImage(activeImages[selectedImageIndex]?.node?.url || activeImages[0]?.node?.url, 1600) || undefined}
                alt={activeImages[selectedImageIndex]?.node?.altText || product.node.title}
                className="w-full h-full object-cover object-center" />
                )}


                {/* Overlay Thumbnails — bottom-right inside image */}
                {activeImages.length > 1 &&
              <div className="absolute bottom-6 right-6 lg:right-1/2 lg:translate-x-1/2 flex gap-2">
                    {activeImages.map((img, i) =>
                <button
                  key={i}
                  onClick={() => setSelectedImageIndex(i)}
                  className={`w-[56px] h-[56px] md:w-[64px] md:h-[64px] rounded-lg overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
                  selectedImageIndex === i ?
                  'border-white shadow-lg' :
                  'border-white/40 opacity-60 hover:opacity-100'}`
                  }>
                  
                        {look && !isBox && i === 0 ? (
                          <span className="flex items-center justify-center w-full h-full" style={{ backgroundColor: look.field }}>
                            <img src={look.cutout} alt="" className="h-[82%] w-auto" />
                          </span>
                        ) : (
                          <img src={sizedImage(img.node.url, 160)} alt="" className="w-full h-full object-cover" />
                        )}
                      </button>
                )}
                  </div>
              }
              </div>
            </div>

            {/* Right: Product Info */}
            {/* Season-2 look: selected states take the oil's ink, and what sits on
                the ink takes its accent. Injected as raw HTML: React escapes
                quotes in <style> text on the server, which breaks hydration. */}
            {look && <style dangerouslySetInnerHTML={{ __html: `.look-ink .bg-olive-dark{background-color:${look.ink}!important}.look-ink .border-olive-dark{border-color:${look.ink}!important}.look-ink .bg-olive-dark.text-cream,.look-ink .bg-olive-dark .text-cream{color:${look.accent}!important}.look-ink .bg-olive-dark [class*="text-cream/"]{color:${th ? look.accent : alpha(look.accent, "cc")}!important}.look-ink .bg-olive-dark .border-cream{border-color:${look.accent}!important}.look-ink .bg-olive-dark .bg-cream{background-color:${look.accent}!important}` }} />}
            <div className={`${look ? "look-ink " : ""}px-6 md:px-10 lg:px-12 pt-8 md:pt-6 lg:pt-[4.55rem] pb-8 md:pb-12 space-y-4 lg:space-y-5`}>
              
              {/* Harvest Badge + Title Block */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="px-5 py-2 rounded-full bg-olive-dark font-bold uppercase tracking-wider" style={{ color: look ? look.accent : content.buttonColor || '#CDDB2D', fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.8rem, 0.9vw, 0.9rem)' }}>
                    {look?.harvestBadge ?? t.newHarvest}
                  </span>
                  {(() => {
                  // Mirrors the isInStock computation above.
                  // The box is a separate product/variant; when selected the
                  // badge reflects box stock ("Last boxes") instead of the
                  // bottle's ("Last bottles").
                  const inStock = selectionInStock;
                  const activeQty = forcedState === "low" ? 6 : forcedState ? null : isBox ? boxQty : availableQty;
                  // Low-stock: live Shopify quantity under 10.
                  const lowStock = inStock && activeQty !== null && activeQty < 10;
                  const badgeText = inStock
                    ? (lowStock ? (isBox ? t.lastBoxes : t.lastBottles) : SALE_PRICE !== undefined ? t.onSale : t.inStock)
                    : (oosCopy?.badge ?? t.soldOut);
                  const badgeColor = inStock
                    ? 'text-olive-dark'
                    : (oosCopy?.badgeClass ?? 'text-red-600');
                  return (
                    <span className={`font-bold uppercase tracking-wider ${badgeColor}`} style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.8rem, 0.9vw, 0.9rem)' }}>
                        {badgeText}
                      </span>);

                })()}
                </div>

                {/* Title + Volume */}
                <h1 className="text-olive-dark leading-[1.1] tablet-title-size" style={{ fontFamily: 'UDC Working Man Sans, sans-serif', fontSize: 'clamp(1.67rem, 3.23vw, 3.23rem)', fontWeight: 400 }}>
                  {content.heroTitle}
                  <span className="text-olive-medium ml-3 whitespace-nowrap align-baseline tablet-volume-size" style={{ fontFamily: 'Beverly Drive, cursive', fontSize: 'clamp(0.91rem, 1.72vw, 1.84rem)', fontStyle: 'italic', fontWeight: 400 }}>
                    {isBox ? "3L" : content.tabs.details.volume}
                  </span>
                </h1>
              </div>

              {/* Subtitle */}
              <p className="text-olive-medium !-mt-0.5 md:!-mt-1 sm-only-subtitle-size tablet-subtitle-size underline-offset-[8px]" style={{ fontFamily: 'Beverly Drive, cursive', fontWeight: 'bold', fontSize: 'clamp(0.91rem, 2.11vw, 2.11rem)', textDecoration: 'underline', textDecorationStyle: 'dashed', textDecorationColor: 'rgba(78, 91, 43, 0.4)', textUnderlineOffset: '8px' }}>
                {content.heroSubtitle}
              </p>

              {/* Description */}
              <p className="text-olive-medium leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.875rem, 1.05vw, 1.063rem)', maxWidth: '38.93rem' }}>
                {content.originStory.headline.split('.').slice(0, 3).filter(Boolean).join('.') + '.'}
              </p>

              {/* Attribute Grid — 2x2 like Arsenio */}
              <div className="grid grid-cols-2 gap-x-12 gap-y-8 pt-2 pb-2">
                {attributes.map((attr) =>
              <div key={attr.label} className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      {attr.icon}
                      <span className="text-olive-dark font-semibold tracking-wide" style={{ fontFamily: 'UDC Working Man Sans, sans-serif', fontSize: 'clamp(0.875rem, 1.05vw, 1.063rem)' }}>
                        {attr.label}
                      </span>
                    </div>
                    <p className="text-olive-medium" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.875rem, 1.05vw, 1.063rem)' }}>
                      {attr.value}
                    </p>
                  </div>
              )}
              </div>

              {unsupportedCountry ? (
                  <UnsupportedCountryNotice
                    countryName={forcedState === "unsupported" ? "Japan" : countryName!}
                    countryCode={forcedState === "unsupported" ? "JP" : countryCode!}
                    productName={content.heroTitle}
                    buttonColor={accent}
                    tone={formTone}
                  />
                ) : (
                  <>
                    {/* Format toggle renders even when the bottle is sold out,
                        so the in-stock 3L box stays reachable. When nothing can
                        be bought it moves below the email form. */}
                    {!nothingBuyable && formatPicker}

                    {selectionInStock ? (
                      <>
                    {!isBox && (
                      <>
                        <QuantitySelector
                          quantity={selectedQuantity}
                          onQuantityChange={setSelectedQuantity}
                          pricePerUnit={activePrice}
                          onAddToCart={handleAddToCart}
                          buttonColor={content.buttonColor}
                          pill={th ? { bg: T.accent, text: T.onAccent } : undefined}
                          freeShippingThreshold={freeShippingThreshold}
                          variantId={forcedState ? undefined : product.node.variants.edges[0]?.node.id}
                          locale={locale} />

                        {/* On sale (last stock of the season): one-time only, no
                            subscription; the sale shows on the add-to-cart button. */}
                        {SALE_PRICE === undefined && (
                        <PurchaseOptions
                          sellingPlans={sellingPlans}
                          oneTimePrice={ONE_TIME_PRICE}
                          oneTimeWasPrice={SALE_PRICE !== undefined ? REGULAR_PRICE : undefined}
                          subscriptionPrice={SUBSCRIPTION_PRICE}
                          purchaseType={purchaseType}
                          onPurchaseTypeChange={setPurchaseType}
                          selectedSellingPlanId={selectedSellingPlanId}
                          onSellingPlanChange={setSelectedSellingPlanId}
                          locale={locale} />
                        )}
                      </>
                    )}

                    <Button
                      id="pdp-add-to-cart"
                      onClick={handleAddToCart}
                      className="scroll-mb-6 w-full hover:bg-accent/90 text-olive-dark font-bold px-4 md:px-6 py-3 h-auto transition-all duration-300 hover:scale-[1.02] text-center whitespace-normal leading-tight"
                      style={{
                        fontFamily: "UDC Working Man Sans, sans-serif",
                        backgroundColor: accent,
                        fontSize: "clamp(0.9rem, 1.5vw, 1.1rem)",
                        borderRadius: "0.75rem"
                      }}>
                      <span className="flex flex-col items-center gap-0.5">
                        {(() => {
                          // Volume discount only applies to one-time orders.
                          // Subscriptions already have their own discounted
                          // per-bottle price baked in (SUBSCRIPTION_PRICE).
                          // The box is one-time, qty 1, no volume discount.
                          const volumeDiscount = isBox || purchaseType === "subscribe"
                            ? 0
                            : getVolumeDiscountPercent(selectedQuantity);
                          const qty = isBox ? 1 : selectedQuantity;
                          const unit = isBox ? boxPrice : activePrice;
                          const baseTotal = qty * unit;
                          const finalTotal = baseTotal * (1 - volumeDiscount);
                          // On sale, the struck-through total is the regular price.
                          const strikeUnit = SALE_PRICE !== undefined ? REGULAR_PRICE : ONE_TIME_PRICE;
                          const originalOneTimeTotal = isBox ? boxPrice : selectedQuantity * strikeUnit;
                          // Show strikethrough when subscribing (vs one-time
                          // total) OR when a volume discount is in effect
                          // (vs un-discounted one-time total). Never for the box.
                          const showStrikethrough =
                            !isBox && (purchaseType === "subscribe" || volumeDiscount > 0 || SALE_PRICE !== undefined);
                          // When a volume discount is in effect, display two
                          // decimals so the UI matches what Shopify will
                          // charge to the cent. Subscription path keeps the
                          // existing locale default (0 decimals for EUR/DKK).
                          const finalDecimals = volumeDiscount > 0 ? 2 : undefined;
                          return (
                            <span className="text-lg">
                              {t.addToCart}{" "}
                              {showStrikethrough && (
                                <span className="line-through opacity-60 font-normal">
                                  {formatPrice(originalOneTimeTotal, locale)}
                                </span>
                              )}{" "}
                              {formatPrice(finalTotal, locale, finalDecimals)}
                            </span>
                          );
                        })()}
                        <span className="font-normal text-xs">{(() => {
                          // Markets with no free shipping (FedEx band: MT/NO/LI/
                          // CH) never show a free-shipping line or nudge — not
                          // even for the box, which is €40 there, not free.
                          if (!freeShippingAvailable(freeShippingThreshold)) return "";
                          // The box always ships free in free-shipping markets (a
                          // single box clears the weight threshold), so show the
                          // same "FREE SHIPPING ✓" the bottle shows once it
                          // qualifies — never the "add N bottles" nudge.
                          if (isBox || cartBottleCount >= freeShippingThreshold) return t.freeShipCheck;
                          const needed = freeShippingThreshold - cartBottleCount;
                          const plural = needed > 1 ? "S" : "";
                          // Empty cart drops "MORE" — "ADD 2 BOTTLES FOR FREE
                          // SHIPPING" reads as a baseline instruction. Once the
                          // customer has any bottle in cart, switch to the
                          // "MORE" framing so it's clearly incremental.
                          const more = cartBottleCount === 0 ? "" : t.moreWord;
                          return t.addForFreeShip.replace("{n}", String(needed)).replace("{more}", more).replace("{plural}", plural);
                        })()}</span>
                      </span>
                    </Button>

                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                      <p className="text-olive-medium flex items-center gap-2" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.875rem, 1.05vw, 1.063rem)' }}>
                        <ShieldCheck size={20} strokeWidth={1.5} />
                        {t.trustLab}
                      </p>
                      <p className="text-olive-medium flex items-center gap-2" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.875rem, 1.05vw, 1.063rem)' }}>
                        <Truck size={20} strokeWidth={1.5} />
                        {content.shippingNotice ?? t.shipsTomorrow}
                      </p>
                    </div>
                      </>
                    ) : (
                      handle === "nocellara" ? (
                      <div id="notify" className="scroll-mt-32 rounded-xl p-5" style={{ backgroundColor: content.tileBackground }}>
                        <h3 className="font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.05rem, 1.3vw, 1.25rem)', color: accent }}>{t.pastSeasonHeading}</h3>
                        <p className="mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.875rem, 1.05vw, 1.063rem)', color: accent }}>{t.pastSeasonBody}</p>
                        <div className="flex flex-wrap gap-2">
                          {(["coratina", "peranzana", "picual"] as const).map((h) => (
                            <a key={h} href={localizeHref(`/product/${h}`, locale)} className="rounded-full px-4 py-2 font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', backgroundColor: accent, color: content.tileBackground }}>{`${h.charAt(0).toUpperCase()}${h.slice(1)} 26/27`}</a>
                          ))}
                        </div>
                      </div>
                      ) : (
                      <div id="notify" className="scroll-mt-32">
                      <NotifyMeForm
                        tone={formTone}
                        productName={content.heroTitle}
                        backgroundColor={content.tileBackground}
                        buttonBackgroundColor={accent}
                        heading={oosCopy?.formHeading}
                        subtitle={oosCopy?.formSubtitle}
                        restockProductKey={content.polyphenolLabel}
                        locale={locale}
                      />
                      </div>
                      )
                    )}
                    {nothingBuyable && formatPicker}
                  </>
                )}

              {sp && sheetLab ? <LabSheet lab={sheetLab} p={sp} bg={sheetBg} strings={ss} tone={sheetTone} /> : lp && lab ? <LabSheet lab={lab} p={lp} bg={lp.field} /> : fp ? <LabSheet lab={lab!} p={fp} /> : ix && lab && pal ? <LabSheet lab={lab} p={pal} bg={pal.field} /> : (<>
              {/* Lab Values — minimal cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {content.labTiles.map((tile) =>
              <div key={tile.key} className="rounded-xl p-4 flex sm:block gap-4" style={{ backgroundColor: look ? `${look.field}66` : 'rgba(27, 66, 41, 0.05)' }}>
                  <div className="w-[46%] flex-shrink-0 sm:w-auto">
                    <p className="text-olive-medium uppercase tracking-widest mb-1 flex items-center gap-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.8rem, 0.95vw, 1rem)' }}>
                      <span>{tile.label}{tile.value === '—' && <span className="italic normal-case tracking-normal text-olive-medium/60 ml-2">{t.waitingResults}</span>}</span>
                      {tile.key === 'polyphenols' && tile.label === 'BIOACTIVE POLYPHENOLS' && tile.value !== '—' && (
                        <HoverCard openDelay={0} closeDelay={100}>
                          <HoverCardTrigger asChild>
                            <button
                              type="button"
                              aria-label={t.polyTooltipAria}
                              className="inline-flex items-center justify-center rounded-full text-olive-medium hover:text-olive-dark transition-colors cursor-help align-middle"
                              onClick={(e) => e.currentTarget.focus()}
                            >
                              <Info size={14} strokeWidth={2} />
                            </button>
                          </HoverCardTrigger>
                          <HoverCardContent
                            side="top"
                            align="start"
                            className="p-4 normal-case tracking-normal"
                            style={{
                              backgroundColor: 'var(--page)',
                              color: 'var(--ink)',
                              borderColor: 'color-mix(in srgb, var(--ink) 20%, transparent)',
                              maxWidth: '300px',
                            }}
                            onPointerDownOutside={(e) => e.preventDefault()}
                          >
                            <p className="leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.85rem' }}>
                              {t.polyTooltipText.replace("{value}", tile.value).replace("{unit}", tile.unit)}
                            </p>
                          </HoverCardContent>
                        </HoverCard>
                      )}
                    </p>
                    <p className="text-olive-dark font-bold md:flex md:flex-wrap md:items-baseline md:gap-x-2" style={{ fontFamily: 'UDC Working Man Sans, sans-serif', fontSize: 'clamp(1.6rem, 2.1vw, 2.3rem)', lineHeight: 1.15 }}>
                      <span>
                        {tile.value}
                        {tile.value !== '—' && tile.unit && <span className="text-olive-medium font-normal ml-1" style={{ fontSize: 'clamp(0.85rem, 1vw, 1.05rem)' }}>{tile.unit}</span>}
                      </span>
                      <span className="block md:inline text-olive-light font-normal" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.875rem, 0.9vw, 0.9rem)' }}>
                        {tile.avg}
                      </span>
                    </p>
                  </div>
                    {tile.description &&
                <p className="text-olive-medium flex-1 sm:mt-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.875rem, 1.05vw, 1.063rem)' }}>
                        {tile.description}
                      </p>
                }
                  </div>
              )}
              </div>
              </>)}

              {/* The oil's place on the Polyphenol Index, one line. */}
              {lab?.index && (
                <p className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 text-olive-dark" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.9rem, 1.05vw, 1.063rem)' }}>
                  <span className="text-olive-medium">{ss.indexName}</span>
                  <a href={th ? sheetIndexHref : lab.index.href} className="font-bold underline underline-offset-4 decoration-olive-dark/30 hover:text-olive-medium transition-colors" style={{ fontSize: '1.2em' }}>{lab.index.score}<span className="font-normal text-olive-medium" style={{ fontSize: '.75em' }}>/100</span></a>
                </p>
              )}

              {/* Lab Report Link */}
              <div className="flex flex-col md:flex-row md:flex-wrap md:items-center gap-2 md:gap-x-6 md:gap-y-2 [&>a]:whitespace-nowrap">
                <a
                href={content.labReportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-olive-dark hover:text-olive-medium transition-colors underline underline-offset-4 decoration-olive-dark/30"
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.85rem, 1vw, 1.05rem)' }}>
                  <Beaker size={18} />
                  {t.viewLabResults}
                </a>
                <a
                href={postHrefFor("labReport", locale.lang)}
                className="inline-flex items-center gap-2 text-olive-dark hover:text-olive-medium transition-colors underline underline-offset-4 decoration-olive-dark/30"
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.85rem, 1vw, 1.05rem)' }}>
                  <Lightbulb size={18} />
                  {t.howToReadLabValues}
                </a>
                {/* Internal link into the high-polyphenol category hub, in the
                    page's language. */}
                <a
                href={({ en: "/high-polyphenol-olive-oil", de: "/de/polyphenolreiches-olivenoel", fr: "/fr/huile-olive-riche-polyphenols", sv: "/se/polyfenolrik-olivolja", da: "/dk/polyfenolrig-olivenolie", nl: "/nl/polyfenolrijke-olijfolie", pl: "/pl/oliwa-bogata-w-polifenole", cs: "/cz/olivovy-olej-s-vysokym-obsahem-polyfenolu", it: "/it/olio-extravergine-ricco-di-polifenoli" } as Record<string, string>)[locale.lang] ?? "/high-polyphenol-olive-oil"}
                className="inline-flex items-center gap-2 text-olive-dark hover:text-olive-medium transition-colors underline underline-offset-4 decoration-olive-dark/30"
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.85rem, 1vw, 1.05rem)' }}>
                  <Sparkles size={18} />
                  {t.whyHighPolyphenols}
                </a>
                {/* Explains what the polyphenol figure above actually measures.
                    Deliberately NOT on Picual: its number came from a different
                    lab by Folin in caffeic-acid equivalents, so pointing it at a
                    page arguing that methods are not comparable would advertise
                    the mismatch rather than resolve it. */}
                {handle !== 'picual' && (
                  <a
                  href={METHODS_SLUGS[locale.lang as keyof typeof METHODS_SLUGS] ?? METHODS_SLUGS.en}
                  className="inline-flex items-center gap-2 text-olive-dark hover:text-olive-medium transition-colors underline underline-offset-4 decoration-olive-dark/30"
                  style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(0.85rem, 1vw, 1.05rem)' }}>
                    <FlaskConical size={18} />
                    {t.polyphenolMethods}
                  </a>
                )}
              </div>

              {/* Accordion Info */}
              <div className="pt-2">
                <ProductInfoTabs content={content} locale={locale} />
              </div>
            </div>
          </div>
      </section>

      {/* Content sections below product hero */}
      <ProductOriginStory content={content.originStory} tileBackground={(lp ?? pal) ? (lp ?? pal)!.ink : look ? look.field : content.tileBackground} tileAccent={(lp ?? pal) ? (lp ?? pal)!.accent : look ? look.ink : content.tileAccent} textColor={(lp ?? pal) ? (lp ?? pal)!.cream : undefined} headlineMaxWidth={handle === 'nocellara' || handle === 'picual' ? '70.35rem' : undefined} />
      <Testimonials headingColor={th ? T.accent : content.buttonColor || "#B3E58C"} bg={th ? T.reviewBand : undefined} cardBg={th ? T.reviewCard : undefined} locale={locale} reviews={reviews} />
      <ProductOriginRegion
        backgroundColor={look ? look.field : content.tileBackground}
        headingColor={look ? look.ink : content.tileAccent}
        textColor={look ? look.ink : content.tileAccent}
        pillTextColor={look?.accent}
        heading={content.originRegion?.heading}
        body={content.originRegion?.body}
        markerLon={content.originRegion?.markerLon}
        markerLat={content.originRegion?.markerLat}
        markerLabel={content.originRegion?.markerLabel}
        centerLon={content.originRegion?.centerLon}
        centerLat={content.originRegion?.centerLat}
        mapZoom={content.originRegion?.mapZoom}
        markerStyle={content.originRegion?.markerStyle}
        locale={locale} />
      
      {lp && lab ? <LabSection lab={lab} p={lp} heading={content.labTrust.heading} subheading={content.labTrust.subheading} /> : ix && lab && pal ? <LabSection lab={lab} p={pal} heading={content.labTrust.heading} subheading={content.labTrust.subheading} /> : <ProductLabTrust content={content.labTrust} labReportUrl={content.labReportUrl} locale={locale} tileColor={look ? `${look.field}66` : undefined} sheet={sp && sheetLab ? <LabSheet lab={sheetLab} p={sp} quality size="lg" bg={sheetBg} strings={ss} tone={sheetTone} /> : undefined} iconColor={sp?.ink} />}
      {sp && lab && <OilComparison ink={sp.ink} tone={{ column: T.column, text: T.accent, mark: T.accent, markIcon: T.column }} columnHeading={content.polyphenolLabel} polyphenolDisplay={sheetLab!.polyphenolDisplay} note={ss.note(content.polyphenolLabel, lab.analysis.method)} locale={locale} />}
      {!sp && content.polyphenolValue > 0 && <OilComparison tone={(lp ?? pal) ? { column: (lp ?? pal)!.ink, text: (lp ?? pal)!.cream, mark: (lp ?? pal)!.accent, markIcon: (lp ?? pal)!.ink } : undefined} columnHeading={content.polyphenolLabel} polyphenolDisplay={lab ? `${lab.polyphenolDisplay}, IOC Method 2` : `${content.polyphenolValue} mg/kg`} locale={locale} />}
      <FAQ handle={handle} locale={locale} ink={sp?.ink} itemBg={th ? T.faqItem : undefined} />
      <YouMightAlsoLike currentHandle={handle} currentSet={initialFormat === "box" ? "coratina-3l" : undefined} accentColor={content.buttonColor} ink={sp?.ink} locale={locale} products={products} forceAvailable={forcedState === "in-stock" || forcedState === "sale"} />

      <BlogSection initialPosts={initialBlogPosts} locale={locale} mobileCarousel ink={sp?.ink} bg={th ? T.blogBg : undefined} button={th ? { bg: T.blogBtn, text: T.blogBtnText } : undefined} solidText={th} />

      <Footer locale={locale} />
      {/* Phones and tablets: buy bar while the add-to-cart button is out of view. */}
      {selectionInStock && !unsupportedCountry && (
        <>
          <div aria-hidden="true" className="lg:hidden h-[72px]" style={{ backgroundColor: "#1B4229" }} />
          <StickyBuyBar
            targetId="pdp-add-to-cart"
            name={content.tabs.details.olive}
            image={isBox ? CORATINA_3L_IMAGE : sizedImage(productImages[0]?.node?.url, 160) || undefined}
            line={`${buyQty} × ${isBox ? "3L" : content.tabs.details.volume} · ${formatPrice(buyTotal, locale, buyDiscount > 0 ? 2 : undefined)}`}
            label={t.addToCart}
            buttonColor={accent}
            barColor={look?.ink}
            nameColor={look?.accent}
            onAdd={handleAddToCart} />
        </>
      )}
      {/* First-order 10% pop-up switched off (Oct 2026, end-of-season sale). */}
    </div>);

};

export default ProductPage;