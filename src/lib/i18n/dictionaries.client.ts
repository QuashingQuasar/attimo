// Browser build of `./dictionaries`. The server build (SSR + prerender)
// imports all six dictionaries statically; shipping all six to every visitor
// cost ~70 KB gzipped of JavaScript per page. In the client build a Vite
// plugin (astro.config.mjs, `clientDictionaries`) swaps `dictionaries.ts` for
// this file, which loads only the languages the current page renders.
//
// Which languages: `<html lang>` plus every `lang` found in the serialized
// props of the islands already in the DOM (Astro writes them on
// <astro-island props="…">). A page whose <html lang> differs from its
// islands' locale (e.g. an English page rendered under /de/) still gets the
// dictionary the server used, so hydration matches.
//
// Top-level await: every island module that imports this waits until the
// dictionaries are in, so `getDict` stays synchronous for its callers.
import type { Locale } from "./config";
import type { Dict } from "./dictionaries";

export type { Dict };

type Lang = Locale["lang"];

const loaders: Record<Lang, () => Promise<Dict>> = {
  en: () => import("./translations/en").then((m) => m.en),
  fr: () => import("./translations/fr").then((m) => m.fr),
  de: () => import("./translations/de").then((m) => m.de),
  sv: () => import("./translations/sv").then((m) => m.sv),
  da: () => import("./translations/da").then((m) => m.da),
  nl: () => import("./translations/nl").then((m) => m.nl),
  pl: () => import("./translations/pl").then((m) => m.pl),
  cs: () => import("./translations/cs").then((m) => m.cs),
  it: () => import("./translations/it").then((m) => m.it),
};

const isLang = (v: string | null | undefined): v is Lang =>
  !!v && Object.prototype.hasOwnProperty.call(loaders, v);

function pageLangs(): Lang[] {
  const found = new Set<Lang>();
  const htmlLang = document.documentElement.lang?.slice(0, 2).toLowerCase();
  if (isLang(htmlLang)) found.add(htmlLang);
  // Astro serializes island props as JSON with [type, value] tuples, so a
  // locale prop reads `"lang":[0,"de"]`.
  const re = /"lang":\[0,"([a-z]{2})"\]/g;
  document.querySelectorAll("astro-island[props]").forEach((el) => {
    const props = el.getAttribute("props") ?? "";
    for (const m of props.matchAll(re)) if (isLang(m[1])) found.add(m[1]);
  });
  if (found.size === 0) found.add("en");
  return [...found];
}

const loaded = new Map<Lang, Dict>();
const langs = pageLangs();
const dicts = await Promise.all(langs.map((l) => loaders[l]()));
langs.forEach((l, i) => loaded.set(l, dicts[i]));
const primary = dicts[0];

export function getDict(locale: Pick<Locale, "lang">): Dict {
  const dict = loaded.get(locale.lang);
  if (dict) return dict;
  // Not preloaded (an island added after this module ran, with a locale no
  // other element on the page declared). Fall back to the page language and
  // say so, rather than throwing mid-render.
  console.warn(`[i18n] dictionary "${locale.lang}" not preloaded; using "${langs[0]}"`);
  return primary;
}
