// Translations for atlas strings that live outside VarietyContent: tile labels,
// data values (slots.ts, r7.ts, lab.ts notes), component labels. English is the
// key; phrases/<lang>.json maps it to the translation. A missing phrase falls
// back to English. Run a build with VARIETY_COLLECT=1 to write every English
// phrase the pages render to phrases/_en.json (the list translators work from).
import fs from "node:fs";
import path from "node:path";
import de from "./phrases/de.json";
import fr from "./phrases/fr.json";
import sv from "./phrases/sv.json";
import da from "./phrases/da.json";
import nl from "./phrases/nl.json";
import pl from "./phrases/pl.json";
import cs from "./phrases/cs.json";
import it from "./phrases/it.json";

const PHRASES: Record<string, Record<string, string>> = { de, fr, sv, da, nl, pl, cs, it };

const COLLECT = process.env.VARIETY_COLLECT === "1";
const seen = new Set<string>();
const OUT = path.join(process.cwd(), "src/lib/varieties/phrases/_en.json");
function record(s: string) {
  if (seen.has(s)) return;
  seen.add(s);
  fs.writeFileSync(OUT, JSON.stringify([...seen].sort(), null, 1));
}

/** A string in the page's language: the phrase file's translation, else the English. */
export function tx(lang: string, s: string): string;
export function tx(lang: string, s: string | null | undefined): string | null | undefined;
export function tx(lang: string, s: string | null | undefined) {
  if (!s) return s;
  if (COLLECT) record(s);
  if (lang === "en") return s;
  return PHRASES[lang]?.[s] ?? s;
}

/** A template with {placeholders}, translated as a whole, then filled. */
export function tf(lang: string, template: string, vars: Record<string, string | number>): string {
  return tx(lang, template).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

/** Ordinal for rank lines: 3rd, 3., 3e, 3:e. */
export function ordinal(lang: string, n: number): string {
  if (lang === "en") return `${n}${n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th"}`;
  if (lang === "fr") return n === 1 ? "1re" : `${n}e`;
  if (lang === "nl") return `${n}e`;
  if (lang === "it") return `${n}ª`;
  if (lang === "sv") return `${n}:${n % 10 === 1 || n % 10 === 2 ? "a" : "e"}`;
  return `${n}.`;
}
