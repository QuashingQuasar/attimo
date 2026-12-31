// Translations of the English text that lives in data files and is shown as
// is on every language version: Polyphenol Index entries
// (src/content/polyphenol-index) and lab certificates (src/content/certificates).
// One flat map per language, keyed by the exact English string. A string with
// no entry (a new Index entry, an edited line) shows in English until added.
import de from "./de.json";
import fr from "./fr.json";
import sv from "./sv.json";
import da from "./da.json";
import nl from "./nl.json";
import pl from "./pl.json";
import cs from "./cs.json";
import it from "./it.json";

const MAPS: Record<string, Record<string, string>> = { de, fr, sv, da, nl, pl, cs, it };

/** The data string in `lang`, or the English as written. */
export function tr<T extends string | null | undefined>(s: T, lang: string): T {
  if (!s || lang === "en") return s;
  return ((MAPS[lang]?.[s.trim()] ?? s) as T);
}
