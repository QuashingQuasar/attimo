import { nl, NL_SHIPPING } from "./nl";
import { beNl, BE_NL_SHIPPING } from "./beNl";
import { beFr, BE_FR_SHIPPING } from "./beFr";
import { de, DE_SHIPPING } from "./de";
import { da, DA_SHIPPING } from "./da";
import { en, EN_NL_SHIPPING } from "./en";
import { sv, SV_SHIPPING } from "./sv";
import { fr, FR_SHIPPING } from "./fr";
import { europe, EUROPE_SHIPPING } from "./europe";
import { pl, PL_SHIPPING } from "./pl";
import { cs, CZ_SHIPPING } from "./cs";
import { it, IT_SHIPPING } from "./it";
import { at, AT_SHIPPING } from "./at";
import type { MarketGuideContent, ShipEvidence, CriterionKey } from "./types";
import { GUIDE_FOOTER_LINKS } from "./footerLinks";

export type { MarketGuideContent, ShipEvidence, CriterionKey };

export type GuideId = "nl" | "beNl" | "beFr" | "fr" | "de" | "da" | "sv" | "pl" | "cs" | "it" | "at" | "en" | "europe";

export const MARKET_GUIDES: Record<GuideId, { content: MarketGuideContent; shipping: Record<string, ShipEvidence> }> = {
  nl: { content: nl, shipping: NL_SHIPPING },
  beNl: { content: beNl, shipping: BE_NL_SHIPPING },
  beFr: { content: beFr, shipping: BE_FR_SHIPPING },
  de: { content: de, shipping: DE_SHIPPING },
  da: { content: da, shipping: DA_SHIPPING },
  sv: { content: sv, shipping: SV_SHIPPING },
  fr: { content: fr, shipping: FR_SHIPPING },
  pl: { content: pl, shipping: PL_SHIPPING },
  cs: { content: cs, shipping: CZ_SHIPPING },
  it: { content: it, shipping: IT_SHIPPING },
  at: { content: at, shipping: AT_SHIPPING },
  // English mother copy, rendered as a noindex prototype on the Netherlands data.
  en: { content: en, shipping: EN_NL_SHIPPING },
  // Europe, in English: every oil a buyer in Europe can order.
  europe: { content: europe, shipping: EUROPE_SHIPPING },
};

export type GuideLink = { href: string; hub: string; indexLabel: string; indexBody: string; indexCta: string };

/** Where each language's guides are linked from (hub Index section, Index page).
 * A language lists the guides of the countries it serves. */
export const MARKET_GUIDE_LINKS: Record<string, GuideLink[]> = {
  en: [
    { href: europe.slug, hub: "Buying guide: high-polyphenol olive oil in Europe, with prices and shipping costs →", indexLabel: "Buying high-polyphenol olive oil in Europe", indexBody: "Which of these oils you can order in Europe, with price, shipping cost and delivery time per brand.", indexCta: "To the buying guide →" },
  ],
  nl: [
    { href: nl.slug, hub: "Koopgids: polyfenolrijke olijfolie in Nederland, met prijzen en verzendkosten →", indexLabel: "Polyfenolrijke olijfolie kopen in Nederland", indexBody: "Welke van deze oliën je in Nederland kunt kopen, met prijs, verzendkosten en levertijd per merk.", indexCta: "Naar de koopgids →" },
    { href: beNl.slug, hub: "Koopgids: polyfenolrijke olijfolie in België, met prijzen en verzendkosten →", indexLabel: "Polyfenolrijke olijfolie kopen in België", indexBody: "Welke van deze oliën je in België kunt kopen, met prijs, verzendkosten en levertijd per merk.", indexCta: "Naar de koopgids →" },
  ],
  fr: [
    { href: fr.slug, hub: "Guide d'achat : huile d'olive riche en polyphénols en France, avec prix et frais de port →", indexLabel: "Acheter de l'huile d'olive riche en polyphénols en France", indexBody: "Lesquelles de ces huiles vous pouvez acheter en France, avec prix, frais de port et délai par marque.", indexCta: "Vers le guide d'achat →" },
    { href: beFr.slug, hub: "Guide d'achat : huile d'olive riche en polyphénols en Belgique, avec prix et frais de port →", indexLabel: "Acheter de l'huile d'olive riche en polyphénols en Belgique", indexBody: "Lesquelles de ces huiles vous pouvez acheter en Belgique, avec prix, frais de port et délai par marque.", indexCta: "Vers le guide d'achat →" },
  ],
  de: [
    { href: de.slug, hub: "Kaufratgeber: polyphenolreiches Olivenöl in Deutschland, mit Preisen und Versandkosten →", indexLabel: "Polyphenolreiches Olivenöl kaufen in Deutschland", indexBody: "Welche dieser Öle du in Deutschland kaufen kannst, mit Preis, Versandkosten und Lieferzeit je Marke.", indexCta: "Zum Kaufratgeber →" },
    { href: at.slug, hub: "Kaufratgeber: polyphenolreiches Olivenöl in Österreich, mit Preisen und Versandkosten →", indexLabel: "Polyphenolreiches Olivenöl kaufen in Österreich", indexBody: "Welche dieser Öle du nach Österreich bestellen kannst, mit Preis, Versandkosten und Lieferzeit je Marke.", indexCta: "Zum Kaufratgeber →" },
  ],
  sv: [
    { href: sv.slug, hub: "Köpguide: polyfenolrik olivolja i Sverige, med priser och frakt →", indexLabel: "Köp polyfenolrik olivolja i Sverige", indexBody: "Vilka av dessa oljor du kan köpa i Sverige, med pris, frakt och leveranstid per märke.", indexCta: "Till köpguiden →" },
  ],
  da: [
    { href: da.slug, hub: "Købsguide: polyfenolrig olivenolie i Danmark, med priser og fragt →", indexLabel: "Køb polyfenolrig olivenolie i Danmark", indexBody: "Hvilke af disse olier du kan købe i Danmark, med pris, fragt og leveringstid pr. mærke.", indexCta: "Til købsguiden →" },
  ],
  pl: [
    { href: pl.slug, hub: "Przewodnik zakupowy: oliwa wysokopolifenolowa w Polsce, z cenami i kosztami wysyłki →", indexLabel: "Gdzie kupić oliwę wysokopolifenolową w Polsce", indexBody: "Które z tych oliw zamówisz do Polski, z ceną, kosztem wysyłki i czasem dostawy dla każdej marki.", indexCta: "Do przewodnika →" },
  ],
  cs: [
    { href: cs.slug, hub: "Průvodce nákupem: olivový olej s vysokým obsahem polyfenolů v Česku, s cenami a dopravou →", indexLabel: "Olivový olej s vysokým obsahem polyfenolů v Česku", indexBody: "Které z těchto olejů si objednáš do Česka, s cenou, cenou dopravy a dobou doručení u každé značky.", indexCta: "K průvodci →" },
  ],
  it: [
    { href: it.slug, hub: "Guida all'acquisto: oli ricchi di polifenoli in Italia, con prezzi e costi di spedizione →", indexLabel: "Il miglior olio extravergine secondo le analisi di laboratorio", indexBody: "Quali di questi oli puoi ordinare in Italia, con prezzo, costo di spedizione e tempi di consegna per ogni marca.", indexCta: "Vai alla guida →" },
  ],
};
export const marketGuidesFor = (lang: string): GuideLink[] => MARKET_GUIDE_LINKS[lang] ?? [];

// The footer keeps its own short list (footerLinks.ts). Fail the build if it
// ever points at a slug no guide has.
const guideSlugs = new Set(Object.values(MARKET_GUIDES).map((g) => g.content.slug));
for (const link of Object.values(GUIDE_FOOTER_LINKS).flat()) {
  if (!guideSlugs.has(link.href)) throw new Error(`Footer guide link ${link.href} matches no market guide slug`);
}
