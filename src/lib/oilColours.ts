// The season-2 look: every oil has a faded field (a pale wash of its label
// colour) and a dark ink taken from the label. The two carry every coloured
// surface that belongs to that oil: its panel in the homepage harvest section
// and, where a product page opts in below, that whole page. Cream stays the
// page background.
//
// A product page adds a third colour, the accent: the label's vivid print
// colour. It is the text on every ink surface (so dark never pairs with
// white, which reads black-and-white on the darkest labels) and the fill of
// the page's buttons.
// The product pages show the bottles on sale on those pages: the 25/26
// labels. These three cut-outs are made from the website bottle images
// Gilles supplied on 2026-11-11 (white background removed). Do not swap in
// src/assets/bottle-*-cutout.png or -transparent.png: those were generated
// for another creative purpose and are not the website bottles. The 26/27
// cut-outs (src/assets/bottle-2627-*.png) take over when the new harvest is
// listed.
import coratinaCutout from "@/assets/bottle-2526-coratina-site.webp?url";
import picualCutout from "@/assets/bottle-2526-picual-site.webp?url";
import nocellaraCutout from "@/assets/bottle-2526-nocellara-site.webp?url";
import peranzanaCutout from "@/assets/bottle-2627-peranzana.webp?url";

export interface OilColours { field: string; ink: string }

export const OIL_COLOURS: Record<"coratina" | "peranzana" | "picual", OilColours> = {
  coratina: { field: "#BBC3B0", ink: "#10221B" },
  peranzana: { field: "#DACAC0", ink: "#5C2C3C" },
  picual: { field: "#D1E4B1", ink: "#1B4229" },
};

export interface ProductLook extends OilColours {
  /** The label's vivid print colour: text on ink, fill of the buttons. */
  accent: string;
  /** Bottle cut-out shown on the field in place of the hero photo. */
  cutout: string;
  /** Prototype only, for an oil not in Shopify or the price list yet. */
  price?: number;
  harvestBadge?: string;
  harvestDate?: string;
}

// Product pages in the season-2 look, by URL handle. A page not listed here
// keeps the original look.
export const PRODUCT_LOOKS: Record<string, ProductLook> = {
  // Dark green label, bright green print.
  coratina: { ...OIL_COLOURS.coratina, accent: "#B3E58C", cutout: coratinaCutout },
  // Plum label, peach print. Prototype pages only (not in Shopify, no /product route).
  peranzana: { ...OIL_COLOURS.peranzana, accent: "#EDC28F", cutout: peranzanaCutout, price: 21, harvestBadge: "Harvest 26/27", harvestDate: "October 2026" },
  // Bright green label, dark green print: the accent is the label itself.
  picual: { ...OIL_COLOURS.picual, accent: "#8CC45C", cutout: picualCutout },
  // 25/26 only (does not return). Dark green label with amber print; the
  // field is derived the way the three above were: the label's identifying
  // colour (amber #ECA948, hue 36) washed out to about 80% lightness and 40%
  // saturation. The ink is the label's dark green.
  nocellara: { field: "#E1D2B7", ink: "#152E1F", accent: "#ECA948", cutout: nocellaraCutout },
};

// The full palette of a product page, derived from the label's two colours
// (ink and accent) and the field, so every variety gets its own page:
//   tint     the accent washed into cream: a fresh surface for figures
//   comp     the field's complementary hue, soft: the contrast surface
//   compInk  the same hue, deep: text and marks on the contrast surface
export interface PagePalette extends ProductLook { cream: string; tint: string; comp: string; compInk: string }

const hex2rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const rgb2hex = (r: number[]) => "#" + r.map((x) => Math.round(Math.max(0, Math.min(1, x)) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
const mix = (a: string, b: string, t: number) => { const x = hex2rgb(a), y = hex2rgb(b); return rgb2hex(x.map((v, i) => v * (1 - t) + y[i] * t)); };
function toHsl([r, g, b]: number[]) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? ((g - b) / d + (g < b ? 6 : 0)) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}
function fromHsl(h: number, s: number, l: number) {
  const f = (n: number) => { const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l); return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return rgb2hex([f(0), f(8), f(4)]);
}

export function pagePalette(look: ProductLook): PagePalette {
  const cream = "#FFFAEA";
  const [h, s] = toHsl(hex2rgb(look.field));
  const ch = (h + 0.5) % 1;
  return {
    ...look,
    cream,
    tint: mix(look.accent, cream, 0.7),
    comp: fromHsl(ch, Math.min(0.22, s * 1.6), 0.79),
    compInk: fromHsl(ch, Math.min(0.32, s * 2.2), 0.3),
  };
}

// Dark mode of a product page (prototype v6), from the same label colours:
//   bg       the ink deepened toward black: the page
//   surface  bg lifted a step toward the field: cards, tiles, the bottle stage
// Text is cream; the accent keeps its role (buttons, figures, marks).
export interface DarkTones { bg: string; surface: string; text: string }
export function darkTones(look: OilColours): DarkTones {
  const bg = mix(look.ink, "#000000", 0.45);
  return { bg, surface: mix(bg, look.field, 0.1), text: "#FFFAEA" };
}
