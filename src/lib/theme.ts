// Light and dark themes for pages that opt in (first: the product pages).
// Every colour on a themed page is a CSS variable. The values are written once
// per page for both themes (oilThemeCss), and <html data-theme> picks one, so
// the server render is the same in both modes and nothing re-renders on a
// switch. data-theme is set before paint by the script in BaseLayout: the
// visitor's saved choice, else the device setting.
import { darkTones, type ProductLook } from "@/lib/oilColours";

export const THEME_KEY = "attimo-theme";

/** A colour at an alpha given as two hex digits ("b3"): hex stays hex, a CSS variable goes through color-mix. */
export function alpha(c: string, aa: string): string {
  if (/^#[0-9a-f]{6}$/i.test(c)) return `${c}${aa}`;
  const pct = Math.round((parseInt(aa, 16) / 255) * 1000) / 10;
  return `color-mix(in srgb, ${c} ${pct}%, transparent)`;
}

const CREAM = "#FFFAEA";
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c: number[]) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
export const mixHex = (a: string, b: string, t: number) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v * (1 - t) + y[i] * t)); };
/** "H S% L%" for Tailwind's hsl(var(--…)) colours. */
function hslTriplet(h: string): string {
  const [r, g, b] = rgb(h).map((v) => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  let hh = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    hh = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    hh /= 6;
  }
  return `${(hh * 360).toFixed(1)} ${(s * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%`;
}

/** Token names the themed components use, as CSS variable references. */
export const T = {
  page: "var(--page)", surface: "var(--surface)", stage: "var(--stage)", band: "var(--band)",
  text: "var(--text)", accent: "var(--accent)", onAccent: "var(--on-accent)", fill: "var(--fill)", onFill: "var(--on-fill)",
  column: "var(--column)", blogBg: "var(--blog-bg)", blogBtn: "var(--blog-btn)", blogBtnText: "var(--blog-btn-text)",
  reviewBand: "var(--review-band)", reviewCard: "var(--review-card)", faqItem: "var(--faq-item)",
} as const;

/**
 * Both themes of one oil's page. Light is the v5 page: cream, the field for
 * stages, the ink for text and fills, the accent for actions. Dark (v6): the
 * ink deepened as the page, a surface lifted toward the field, cream text,
 * the accent for fills and actions. Tailwind's olive and cream colours are
 * re-pointed inside .pdp-theme only, header included, so the cart drawer
 * and other portals keep the brand colours.
 */
export function oilThemeCss(look: ProductLook): string {
  const d = darkTones(look);
  const light: Record<string, string> = {
    page: CREAM, surface: mixHex(CREAM, look.field, 0.4), stage: look.field, band: look.field,
    text: look.ink, accent: look.accent, "on-accent": look.ink, fill: look.ink, "on-fill": look.accent,
    column: look.ink, "blog-bg": look.accent, "blog-btn": look.ink, "blog-btn-text": look.accent,
    "review-band": look.ink, "review-card": "#FFFFFF", "faq-item": "#FFFFFF",
    // The announcement bar above the header: the label itself, ink with the print colour.
    "bar-bg": look.ink, "bar-text": look.accent,
    // Shared site tokens, in this oil's colours.
    ink: look.ink, "line-strong": look.ink, tile: alpha(look.ink, "0d"), "page-alt": CREAM, lime: look.accent, "on-lime": look.ink,
  };
  const dark: Record<string, string> = {
    page: d.bg, surface: d.surface, stage: d.surface, band: look.field,
    text: d.text, accent: look.accent, "on-accent": d.bg, fill: look.accent, "on-fill": d.bg,
    column: d.surface, "blog-bg": d.surface, "blog-btn": look.accent, "blog-btn-text": d.bg,
    "review-band": d.surface, "review-card": d.bg, "faq-item": d.surface, "faq-border": "rgba(255, 250, 234, 0.1)",
    "bar-bg": d.surface, "bar-text": look.accent,
    ink: d.text, "line-strong": "rgba(255, 250, 234, 0.25)", tile: d.surface, "page-alt": d.bg, lime: d.surface, "on-lime": d.text,
  };
  const vars = (o: Record<string, string>) => Object.entries(o).map(([k, v]) => `--${k}:${v}`).join(";");
  const tw = (text: string, page: string, cream?: string) =>
    `--olive-dark:${hslTriplet(text)};--olive-medium:${hslTriplet(mixHex(text, page, 0.15))};--olive-light:${hslTriplet(mixHex(text, page, 0.25))}` +
    (cream ? `;--cream:${hslTriplet(cream)}` : "");
  const D = ':root[data-theme="dark"]';
  return [
    `:root{${vars(light)}}`,
    `${D}{${vars(dark)};color-scheme:dark}`,
    // Light: the whole page in the oil's ink, header included.
    // The light/dark switch takes the oil's print colour when on.
    `:root{--switch-on:${look.accent}}`,
    `.pdp-theme{${tw(look.ink, CREAM)}}`,
    `${D} .pdp-theme,${D} .pdp-theme>section{${tw(d.text, d.bg, d.bg)}}`,
    `${D} body{background-color:var(--page)!important}`,
    // Sections that paint cream inline follow the page; white option cards the surface.
    `${D} .pdp-theme>section[style*="FFFAEA" i],${D} .pdp-theme>section[style*="255, 250, 234"]{background-color:var(--page)!important}`,
    `${D} .pdp-theme .product-hero [class*="bg-white"]{background-color:var(--surface)!important}`,
    // The wordmark is tinted green by a filter for light grounds; on dark it is cream.
    `${D} .pdp-theme header img[style*="filter"]{filter:brightness(0) invert(96%) sepia(8%) saturate(400%)!important}`,
    // Small secondary labels (Free Shipping, per bottle) at full muted tone: faded they drop under 4.5:1.
    `.pdp-theme [class*="text-olive-medium/70"],.pdp-theme [class*="text-olive-medium/80"],.pdp-theme [class*="text-olive-dark/60"]{color:hsl(var(--olive-medium))!important}`,
    // Form fields in the hero sit on the page colour with a hairline in dark.
    `${D} .pdp-theme .product-hero input[type="email"]{background-color:var(--page)!important;border-color:rgba(255,250,234,.16)!important}`,
    // ...and keep the white focus border the field has in light; the hairline above hid it.
    `${D} .pdp-theme .product-hero input[type="email"]:focus{border-color:#FFFFFF!important}`,
    // Stock badges: the red and green lightened on a dark page.
    `${D} .pdp-theme .text-red-600{color:#F87171!important}${D} .pdp-theme .text-green-700,${D} .pdp-theme .text-green-600{color:#86EFAC!important}`,
    // Lab sheet band meta (lab · date): in dark the band is the field over the surface, a mid tone
    // where 80% cream drops under 4.5:1 for light fields (Picual, Nocellara); full cream there.
    `${D} .pdp-theme .lab-band-meta{color:var(--text)!important}`,
    // Cart drawer: portalled outside .pdp-theme, so in dark its Tailwind colours (titles, prices,
    // count line, quantity buttons) still pointed at the light greens on the dark drawer. Give it the
    // page's dark tones; chartreuse chips and the checkout button keep the oil's ink as in light.
    `${D} .cart-drawer{${tw(d.text, d.bg)};--foreground:${hslTriplet(d.text)};--muted-foreground:${hslTriplet(mixHex(d.text, d.bg, 0.15))};--background:${hslTriplet(d.bg)};--border:135.8 17.1% 21.8%;--input:135.8 17.1% 21.8%;color:hsl(var(--foreground))}`,
    `${D} [style*="background-color: rgb(205, 219, 45)"]{--ink:${look.ink}}`,
    // Add to cart: the accent with its own text colour in both themes.
    `.pdp-theme #pdp-add-to-cart,.pdp-theme #pdp-add-to-cart *{color:var(--on-accent)!important}`,
  ].join("\n");
}
