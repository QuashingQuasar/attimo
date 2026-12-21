import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getAllPosts } from "@/lib/sanity";
import { fetchProducts } from "@/lib/shopify";
import { handleToShopifyHandle } from "@/lib/productContent";
import { CORATINA_3L_HANDLE } from "@/lib/coratina3L";
import { DUO_HANDLE } from "@/lib/duoBundle";
import { TRIO_HANDLE } from "@/lib/trioBundle";

// llms.txt (llmstxt.org): a plain map of the site for AI agents. English pages
// only; each localised version is linked from its page through hreflang.
const SITE = "https://attimo-oil.com";

const link = (name: string, path: string, note?: string) =>
  `- [${name}](${SITE}${path})${note ? `: ${note}` : ""}`;

// Checkout runs on Shopify. The agent endpoints below are Shopify's own on the
// shop subdomain (checked 19 Dec 2026): the UCP business profile, the UCP MCP
// endpoint it advertises, the Storefront MCP endpoint (policies and FAQ only)
// and Shopify's agents.md.
const SHOP = "https://shop.attimo-oil.com";

// Site product page per Shopify handle; anything else links to its shop page.
const SITE_PATH: Record<string, string> = {
  ...Object.fromEntries(Object.entries(handleToShopifyHandle).map(([slug, handle]) => [handle, `/product/${slug}`])),
  [CORATINA_3L_HANDLE]: "/product/coratina-3l",
  [DUO_HANDLE]: "/product/duo",
  [TRIO_HANDLE]: "/product/trio",
};

const variantNumber = (gid: string) => gid.split("/").pop() ?? gid;

/** Buying section: product pages, checkout, agent endpoints, cart permalinks with the
 * build's Shopify variant IDs and availability. */
async function buyingSection(): Promise<string[]> {
  // Past-season products (Nocellara, which does not return, and the 25/26
  // bundles) stay off the buying list so it reads as this season's range.
  const pastSeason = (p: { node: { handle: string; title: string } }) =>
    /nocellara/i.test(p.node.handle) || /25\/26/.test(p.node.title);
  const products = (await fetchProducts(100).catch(() => [])).filter((p) => p.node.productType !== "Merch" && !pastSeason(p));
  // Newest harvest with a published lab certificate: the harvest the next stock comes from.
  const harvests = (await getCollection("certificates").catch(() => [])).map((c) => String(c.data.harvest ?? ""));
  const newest = harvests.filter(Boolean).sort().pop();
  const anyInStock = products.some((p) => p.node.variants.edges.some((v) => v.node.availableForSale));

  const lines = [
    "## Buying",
    "",
    `Each oil has a product page on attimo-oil.com. Checkout runs on Shopify at ${SHOP}.`,
    "",
    `- [UCP business profile](${SHOP}/.well-known/ucp): Universal Commerce Protocol profile with the store's capabilities (catalogue, cart, checkout, order) and service endpoints`,
    `- [UCP MCP endpoint](${SHOP}/api/ucp/mcp): MCP tools for catalogue search, product lookup, carts, checkout and orders`,
    `- [Storefront MCP endpoint](${SHOP}/api/mcp): MCP tool to search the store's policies and FAQ`,
    `- [agents.md](${SHOP}/agents.md): Shopify's instructions for agents shopping this store`,
    `- Cart permalink: \`${SHOP}/cart/<variant_id>:<qty>\`, several items comma-separated (\`${SHOP}/cart/<variant_id>:2,<variant_id>:1\`). It opens a cart with those items; a variant that is out of stock cannot be added.`,
    "",
  ];
  if (!products.length) return lines;
  lines.push("### Products and availability", "");
  if (!anyInStock && newest) lines.push(`All oils are out of stock until the ${newest} harvest is available.`, "");
  for (const p of products) {
    const path = SITE_PATH[p.node.handle];
    const url = path ? `${SITE}${path}` : `${SHOP}/products/${p.node.handle}`;
    const variants = p.node.variants.edges.map((v) => v.node);
    const detail = variants
      .map((v) => {
        const name = variants.length > 1 ? `${v.title}: ` : "";
        return `${name}variant ID ${variantNumber(v.id)}, ${v.availableForSale ? "in stock" : "out of stock"}`;
      })
      .join("; ");
    lines.push(`- [${p.node.title}](${url}): ${detail}`);
  }
  lines.push("");
  return lines;
}

export const GET: APIRoute = async () => {
  const posts = (await getAllPosts()).filter((p) => !p.noIndex);
  const buying = await buyingSection();

  const body = [
    "# ATTIMO Specialty Olive Oil",
    "",
    "> Single-variety, high-polyphenol, early-harvest extra virgin olive oil from small family groves.",
    "",
    "The site is also published in German (/de), French (/fr), Dutch (/nl), Danish (/dk), Swedish (/se), Polish (/pl) and Czech (/cz).",
    "",
    "## Oils",
    "",
    link("Coratina", "/product/coratina"),
    link("Coratina 3L", "/product/coratina-3l"),
    link("Nocellara", "/product/nocellara"),
    link("Peranzana", "/product/peranzana"),
    link("Picual", "/product/picual"),
    link("New harvest", "/new-harvest"),
    "",
    ...buying,
    "## Data and lab results",
    "",
    link("Olive Oil Polyphenol Index", "/polyphenol-index"),
    link("Polyphenol Index (JSON)", "/polyphenol-index.json"),
    link("Polyphenol analysis methods", "/polyphenol-methods"),
    link("Olive variety atlas: 15 olive varieties compared on flavour and polyphenols", "/varieties"),
    link("Lab certificates", "/certificates"),
    link("High-polyphenol olive oil", "/high-polyphenol-olive-oil"),
    link("Early-harvest olive oil", "/early-harvest-olive-oil"),
    link("Where to buy high-polyphenol olive oil in Europe", "/buy-high-polyphenol-olive-oil-europe"),
    "",
    "## Blog",
    "",
    ...posts.map((p) =>
      link(p.title, `/blog/${p.slug.current}`, (p.seoDescription || p.excerpt || "").replace(/\s+/g, " ").trim())
    ),
    "",
    "## Optional",
    "",
    link("Shipping", "/shipping"),
    link("Contact", "/contact"),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
