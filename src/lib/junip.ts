// Junip product reviews, read at build time from Junip's public storefront API
// (the same read-only endpoints the Junip widgets call in the Shopify theme,
// authenticated with the store's public store key from the theme embed).
//
// Each product page marks up only its own Shopify product's reviews; its
// reviews band shows every review (getBandReviews). If Junip is down or slow the build carries on with no reviews:
// never a failed build, never stand-in reviews.

const JUNIP_API = "https://api.juniphq.com/v1";
// Public key: it is printed in the storefront HTML (data-store-key) and only
// reads published reviews.
const STORE_KEY = import.meta.env.JUNIP_STORE_KEY || "rbY8JN6vf3Hj2AzN48hCfyLi";
const TIMEOUT_MS = 8000;

/** A review as the product page shows it and as the JSON-LD describes it. */
export interface ProductReview {
  id: number;
  author: string;
  /** YYYY-MM-DD */
  date: string;
  title: string | null;
  body: string;
  rating: number;
}

interface JunipProduct {
  id: number;
  remote_handle: string;
  remote_id: string;
}

interface JunipReview {
  id: number;
  product_id: number;
  rating: number;
  title: string | null;
  body: string | null;
  created_at: string;
  customer?: { first_name?: string | null; last_name?: string | null } | null;
}

async function getJson(path: string, attempt = 0): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${JUNIP_API}${path}`, {
      headers: { "Junip-Store-Key": STORE_KEY, Accept: "application/json" },
      signal: controller.signal,
    });
    if (res.status === 429 && attempt < 2) {
      await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
      return getJson(path, attempt + 1);
    }
    if (!res.ok) throw new Error(`Junip ${path}: HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/** Every page of a list endpoint (Junip pages with meta.page.after). */
async function getAll<T>(path: string, key: string): Promise<T[]> {
  const out: T[] = [];
  let after: string | null = null;
  for (let page = 0; page < 20; page++) {
    const sep = path.includes("?") ? "&" : "?";
    const cursor = after ? `&page[after]=${encodeURIComponent(after)}` : "";
    const data = await getJson(`${path}${sep}page[size]=50${cursor}`);
    out.push(...((data?.[key] as T[]) ?? []));
    after = data?.meta?.page?.after ?? null;
    if (!after) break;
  }
  return out;
}

function authorName(r: JunipReview): string {
  const first = r.customer?.first_name?.trim();
  const last = r.customer?.last_name?.trim();
  if (!first) return "Verified buyer";
  return last ? `${first} ${last.charAt(0).toUpperCase()}.` : first;
}

let cache: Promise<Map<string, ProductReview[]>> | null = null;

/** Shopify product handle → that product's published Junip reviews, newest first. */
function loadAll(): Promise<Map<string, ProductReview[]>> {
  if (cache) return cache;
  cache = (async () => {
    const byHandle = new Map<string, ProductReview[]>();
    try {
      const products = await getAll<JunipProduct>("/products", "products");
      const reviews = await getAll<JunipReview>("/product_reviews?include=customer", "product_reviews");
      const handleById = new Map(products.map((p) => [p.id, p.remote_handle]));
      for (const r of reviews) {
        const handle = handleById.get(r.product_id);
        const body = r.body?.trim();
        if (!handle || !body || !(r.rating >= 1 && r.rating <= 5)) continue;
        const list = byHandle.get(handle) ?? [];
        list.push({
          id: r.id,
          author: authorName(r),
          date: r.created_at.slice(0, 10),
          title: r.title?.trim() || null,
          body,
          rating: r.rating,
        });
        byHandle.set(handle, list);
      }
      for (const list of byHandle.values()) list.sort((a, b) => b.date.localeCompare(a.date));
    } catch (err) {
      console.warn(`[junip] reviews unavailable, building without them: ${(err as Error).message}`);
      byHandle.clear();
    }
    return byHandle;
  })();
  return cache;
}

let storeCache: Promise<ProductReview[]> | null = null;

/** Published Junip store reviews (about the shop, no product), newest first. Never throws. */
function loadStore(): Promise<ProductReview[]> {
  if (storeCache) return storeCache;
  storeCache = (async () => {
    try {
      const reviews = await getAll<JunipReview>("/store_reviews?include=customer", "store_reviews");
      return reviews
        .filter((r) => r.body?.trim() && r.rating >= 1 && r.rating <= 5)
        .map((r) => ({ id: r.id, author: authorName(r), date: r.created_at.slice(0, 10), title: r.title?.trim() || null, body: r.body!.trim(), rating: r.rating }))
        .sort((a, b) => b.date.localeCompare(a.date));
    } catch (err) {
      console.warn(`[junip] store reviews unavailable: ${(err as Error).message}`);
      return [];
    }
  })();
  return storeCache;
}

/**
 * Every published Junip review, for the reviews band people read: this
 * product's own first, then every other product's and the store reviews,
 * newest first. Shown only; the page's JSON-LD keeps to the product's own
 * reviews (getProductReviews), as Google's review-snippet rules require.
 */
export async function getBandReviews(shopifyHandle?: string): Promise<ProductReview[]> {
  const byHandle = await loadAll();
  const own = shopifyHandle ? byHandle.get(shopifyHandle) ?? [] : [];
  const seen = new Set(own.map((r) => r.id));
  const rest = [...[...byHandle.values()].flat(), ...(await loadStore())]
    .filter((r) => !seen.has(r.id) && (seen.add(r.id), true))
    .sort((a, b) => b.date.localeCompare(a.date));
  return [...own, ...rest];
}

/** Published Junip reviews of one Shopify product (by its Shopify handle). Never throws. */
export async function getProductReviews(shopifyHandle: string | undefined): Promise<ProductReview[]> {
  if (!shopifyHandle) return [];
  return (await loadAll()).get(shopifyHandle) ?? [];
}

/**
 * The `aggregateRating` + `review` fields for a Product JSON-LD, built from
 * that product's own reviews. Empty object when it has none, so pages spread
 * it and the markup disappears instead of falling back to anything else.
 */
export function reviewJsonLd(reviews: ProductReview[]): Record<string, unknown> {
  if (reviews.length === 0) return {};
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return {
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: (Math.round(avg * 10) / 10).toString(),
      reviewCount: String(reviews.length),
      bestRating: "5",
      worstRating: "1",
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      datePublished: r.date,
      ...(r.title ? { name: r.title } : {}),
      reviewBody: r.body,
      reviewRating: { "@type": "Rating", ratingValue: String(r.rating), bestRating: "5", worstRating: "1" },
    })),
  };
}
