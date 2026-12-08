import type { APIRoute } from "astro";
import { getAllPosts } from "@/lib/sanity";

// llms.txt (llmstxt.org): a plain map of the site for AI agents. English pages
// only; each localised version is linked from its page through hreflang.
const SITE = "https://attimo-oil.com";

const link = (name: string, path: string, note?: string) =>
  `- [${name}](${SITE}${path})${note ? `: ${note}` : ""}`;

export const GET: APIRoute = async () => {
  const posts = (await getAllPosts()).filter((p) => !p.noIndex);

  const body = [
    "# ATTIMO Specialty Olive Oil",
    "",
    "> Single-variety, high-polyphenol, early-harvest extra virgin olive oil from small family groves.",
    "",
    "The site is also published in German (/de), French (/fr), Dutch (/nl), Danish (/dk) and Swedish (/se).",
    "",
    "## Oils",
    "",
    link("Coratina", "/product/coratina"),
    link("Coratina 3L", "/product/coratina-3l"),
    link("Nocellara", "/product/nocellara"),
    link("Picual", "/product/picual"),
    link("New harvest", "/new-harvest"),
    "",
    "## Data and lab results",
    "",
    link("Olive Oil Polyphenol Index", "/polyphenol-index"),
    link("Polyphenol Index (JSON)", "/polyphenol-index.json"),
    link("Polyphenol analysis methods", "/polyphenol-methods"),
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
