import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Client builds get src/lib/i18n/dictionaries.client.ts in place of
// dictionaries.ts, so the browser downloads only the page's language instead
// of all six dictionaries. The server build keeps the static imports.
const DICT_SERVER = path.resolve(__dirname, "src/lib/i18n/dictionaries.ts");
const DICT_CLIENT = path.resolve(__dirname, "src/lib/i18n/dictionaries.client.ts");
const clientDictionaries = {
  name: "attimo-client-dictionaries",
  enforce: "pre",
  async resolveId(source, importer, options) {
    if (options?.ssr) return null;
    if (!/i18n\/dictionaries(\.ts)?$/.test(source)) return null;
    if (importer && path.resolve(importer) === DICT_CLIENT) return null;
    const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
    if (resolved && resolved.id.split("?")[0] === DICT_SERVER) return DICT_CLIENT;
    return null;
  },
};

export default defineConfig({
  site: "https://attimo-oil.com",
  output: "static",
  adapter: vercel(),
  // Old Shopify storefront product URLs (/products/<shopify-handle>) still get
  // traffic from ChatGPT and old links. Send them to the matching page here.
  // The specific oil/bundle entries win over the merch catch-all.
  redirects: {
    // The Index JSON was withdrawn on 21 Dec 2026: the page holds the full table.
    "/polyphenol-index.json": "/polyphenol-index",
    "/products/attimo-extra-virgin-olive-oil-coratina-500ml": "/product/coratina",
    "/products/attimo-extra-virgin-olive-oil-coratina-3l": "/product/coratina-3l",
    "/products/nocellara": "/product/nocellara",
    "/products/attimo-extra-virgin-olive-oil-picual-500ml": "/product/picual",
    "/products/attimo-early-harvest-25-italian-duo": "/product/duo",
    "/products/attimo-early-harvest-25-full-collection": "/product/trio",
    "/products/[handle]": "/merch/[handle]",
    // Earlier slugs Google still shows in Search Console (404 on the live site,
    // 2026-12-18). Each goes to the post that replaced it.
    "/blog/how-much-olive-oil-per-day-bryan-johnson-takes-15-of-his-calories": "/blog/how-much-olive-oil-per-day",
    "/blog/how-to-read-an-olive-oil-lab-report-coa-explained": "/blog/how-to-read-olive-oil-lab-analysis",
    "/blog/is-bryan-johnson-s-olive-oil-worth-the-price-an-evidence-based-review-for-europeans": "/blog/bryan-johnson-olive-oil",
    "/de/blog/bryan-johnsons-olivenoel": "/de/blog/bryan-johnson-olivenoel",
    "/nl/products/coratina": "/nl/product/coratina",
  },
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
  ],
  vite: {
    // Expose `VITE_*` env vars to the client bundle (Astro's default is
    // `PUBLIC_*` only). The React tree uses `VITE_SUPABASE_URL`,
    // `VITE_SUPABASE_PUBLISHABLE_KEY`, etc. — without this, those resolve
    // to `undefined` in the browser and the Supabase client throws on
    // import, killing all React hydration.
    envPrefix: ["PUBLIC_", "VITE_"],
    plugins: [clientDictionaries],
    // Top-level await (dictionaries.client.ts) needs ES2022 output.
    build: { target: ["es2022", "safari15", "chrome89", "firefox89", "edge89"] },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
        "@astro": path.resolve(__dirname, "src/astro"),
      },
    },
    ssr: {
      noExternal: ["lucide-react", "@radix-ui/*", "sonner"],
    },
  },
  build: {
    inlineStylesheets: "auto",
  },
});
