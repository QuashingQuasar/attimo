import { PRODUCT_LOOKS, darkTones } from "@/lib/oilColours";
import { mixHex } from "@/lib/theme";

// Each oil's sheet colours, light and dark, as its product page sets them
// (oilThemeCss in theme.ts), for pages that show several oils: put
// `hl-<oil>` on a block and use the --hl-* tokens inside it.
export const OIL_SHEET_CSS = Object.entries(PRODUCT_LOOKS).map(([k, look]) => {
  const d = darkTones(look);
  return `.hl-${k}{--hl-surface:${mixHex("#FFFAEA", look.field, 0.4)};--hl-text:${look.ink};--hl-accent:${look.accent};--hl-on:${look.ink};--hl-bar:${look.ink}}` +
    `:root[data-theme="dark"] .theme-scope .hl-${k}{--hl-surface:${d.surface};--hl-text:${d.text};--hl-on:${d.bg};--hl-bar:${look.accent}}`;
}).join("");
