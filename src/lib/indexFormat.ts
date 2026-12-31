// Number, price and plural formatting for the Polyphenol Index board in each
// page language. A comma is the decimal separator in every language here
// except English, so a German page must never print "1,094" (it reads as
// 1.094). Thousands follow the site convention (PolyphenolMethodsBody.astro):
// "," in English, "." in German, Dutch and Danish, a narrow no-break space in
// Swedish, French and Polish, a no-break space in Czech. Shared by the server
// (buildBoardPage, the route) and the board's client components.
import type { Plural } from "./polyphenolIndexContent/ui.en";

const GROUP: Record<string, string> = { en: ",", de: ".", nl: ".", da: ".", sv: " ", fr: " ", pl: " ", cs: " ", it: "." };

/** A whole number with the language's thousands separator (rounded). */
export function fmtInt(v: number, lang = "en"): string {
  if (lang === "en") return Math.round(v).toLocaleString("en-US");
  const r = Math.round(v), s = String(Math.abs(r));
  const g = s.replace(/\B(?=(\d{3})+(?!\d))/g, GROUP[lang] ?? ",");
  return r < 0 ? `-${g}` : g;
}

/** A number already written with "." as its decimal point (e.g. from toFixed), in the language's form. */
export function fmtDecStr(s: string, lang = "en"): string {
  if (lang === "en") return s;
  const [int, frac] = s.split(".");
  const i = int.replace(/\B(?=(\d{3})+(?!\d))/g, GROUP[lang] ?? ",");
  return frac !== undefined ? `${i},${frac}` : i;
}

/** Any number as String(v) would print it, in the language's form. */
export const fmtNum = (v: number, lang = "en") => fmtDecStr(String(v), lang);

/** Euros: whole amounts without cents (€26), else two decimals (€12.50, €12,50). */
export const fmtEur = (v: number, lang = "en") =>
  Math.abs(v - Math.round(v)) < 0.005 ? `€${fmtInt(v, lang)}` : `€${fmtDecStr(v.toFixed(2), lang)}`;

/** Fill {tokens} in a string. */
export const fill = (s: string, vars: Record<string, string | number>) =>
  Object.entries(vars).reduce((a, [k, v]) => a.split(`{${k}}`).join(String(v)), s);

/** The plural form for n in the language, filled with {n}. */
export function plural(forms: Plural, n: number, lang = "en", vars: Record<string, string | number> = {}): string {
  const cat = new Intl.PluralRules(lang).select(n) as keyof Plural;
  return fill(forms[cat] ?? forms.other, { n, ...vars });
}
