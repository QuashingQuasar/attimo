// What each variety's specimen card shows beyond the data sheet: its photo,
// its fruit size, its harvest window and the colour of its country.
//
// Photos are real and credited (rule, 21 Dec 2026: never a generated image
// of a named variety). `kind: "fruit"` is a photo of the variety's own fruit
// or tree; `kind: "region"` stands in with an olive landscape of its home
// region until a photo of the fruit can be licensed. Every photo here is
// openly licensed (CC BY / CC BY-SA) or in the public domain (USDA germplasm
// photos): the credit line is required.
import type { CountryKey, Variety, VarietySlug } from "./data";

import coratina from "@/assets/varieties/coratina.webp?url";
import frantoio from "@/assets/varieties/frantoio.webp?url";
import leccino from "@/assets/varieties/leccino.webp?url";
import nocellara from "@/assets/varieties/nocellara.webp?url";
import picholine from "@/assets/varieties/picholine.webp?url";
import koroneiki from "@/assets/varieties/koroneiki.webp?url";
import kalamon from "@/assets/varieties/kalamon.webp?url";
import picual from "@/assets/varieties/picual.webp?url";
import arbequina from "@/assets/varieties/arbequina.webp?url";
import hojiblanca from "@/assets/varieties/hojiblanca.webp?url";
import peranzana from "@/assets/varieties/peranzana.webp?url";
import moraiolo from "@/assets/varieties/moraiolo.webp?url";
import manaki from "@/assets/varieties/manaki.webp?url";
import chetoui from "@/assets/varieties/chetoui.webp?url";
import galega from "@/assets/varieties/galega.webp?url";
import bjelica from "@/assets/varieties/bjelica.webp?url";
import oblica from "@/assets/varieties/oblica.webp?url";
import memecik from "@/assets/varieties/memecik.webp?url";
import cornicabra from "@/assets/varieties/cornicabra.webp?url";
import arbosana from "@/assets/varieties/arbosana.webp?url";
import picholineMarocaine from "@/assets/varieties/picholine-marocaine.webp?url";
import cobrancosa from "@/assets/varieties/cobrancosa.webp?url";
import chemlali from "@/assets/varieties/chemlali.webp?url";
import tsounati from "@/assets/varieties/tsounati.webp?url";
import carolea from "@/assets/varieties/carolea.webp?url";
import maurino from "@/assets/varieties/maurino.webp?url";
import taggiasca from "@/assets/varieties/taggiasca.webp?url";

export interface SpecimenPhoto {
  src: string;
  kind: "fruit" | "region";
  /** CSS object-position: where the subject sits, so every crop keeps it. */
  focal: string;
  /** The map token's close-up: where the fruit is, and how far to zoom in. */
  token?: { at: string; zoom: number };
  author: string;
  licence: string;
  licenceUrl: string;
  /** The photo's page on Wikimedia Commons (or its source). */
  page: string;
  /** For region photos: the place shown, in English. */
  place?: string;
}

const BYSA = { licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const BYSA3 = { licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
const BYSA2 = { licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/" };
const BY4 = { licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0/" };
const CC0 = { licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };
const BY3 = { licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0/" };
const PD_US = { licence: "Public domain (US government work)", licenceUrl: "https://www.usa.gov/government-copyright" };
const GRIN = (id: number) => `https://npgsweb.ars-grin.gov/gringlobal/accessiondetail?id=${id}`;
const BY2 = { licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/" };
const COMMONS = (f: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;

export const PHOTOS: Record<VarietySlug, SpecimenPhoto> = {
  coratina: { src: coratina, kind: "fruit", token: { at: "78% 20%", zoom: 2.4 }, focal: "50% 40%", author: "MerchantAdventurer", ...BYSA, page: COMMONS("Coratina at different stages of ripening.jpg") },
  frantoio: { src: frantoio, kind: "fruit", token: { at: "50% 50%", zoom: 1.9 }, focal: "50% 50%", author: "Veinticuatro de Jahén", ...BYSA, page: COMMONS("Frantoio en Hacienda La Laguna 24J 02.jpg") },
  leccino: { src: leccino, kind: "fruit", token: { at: "45% 62%", zoom: 1.7 }, focal: "45% 62%", author: "Veinticuatro de Jahén", ...BYSA, page: COMMONS("Leccino 24J 02.jpg") },
  nocellara: { src: nocellara, kind: "fruit", token: { at: "22% 50%", zoom: 1.5 }, focal: "50% 55%", author: "Hans Suter", ...BY2, page: COMMONS("Nocellara del Belice.jpg") },
  picholine: { src: picholine, kind: "fruit", token: { at: "58% 40%", zoom: 1.7 }, focal: "50% 45%", author: "INRA DIST, Jean Weber", ...BY2, page: COMMONS("Olives (PICHOLINE) CL. J Weber (23148296045).jpg") },
  koroneiki: { src: koroneiki, kind: "fruit", token: { at: "74% 56%", zoom: 2.0 }, focal: "62% 50%", author: "Petro Stelte", ...BYSA, page: COMMONS("Koroneiki-Olives-Sitia-Crete-7.jpg") },
  kalamon: { src: kalamon, kind: "fruit", token: { at: "28% 52%", zoom: 1.4 }, focal: "50% 50%", author: "Koppi2", ...BYSA, page: COMMONS("Oliven Messenien.jpg") },
  picual: { src: picual, kind: "fruit", token: { at: "55% 40%", zoom: 1.9 }, focal: "50% 50%", author: "Veinticuatro de Jahén", ...BYSA, page: COMMONS("Picual, envero 24J 04.jpg") },
  arbequina: { src: arbequina, kind: "fruit", token: { at: "48% 42%", zoom: 1.6 }, focal: "50% 45%", author: "Veinticuatro de Jahén", ...BYSA, page: COMMONS("Arbequina 24J 04.jpg") },
  hojiblanca: { src: hojiblanca, kind: "fruit", token: { at: "50% 55%", zoom: 1.4 }, focal: "50% 50%", author: "Veinticuatro de Jahén", ...BYSA, page: COMMONS("Hojiblanca 24J 04 (cropped).jpg") },
  // Region photos: filled in from the region search (see PHOTO_REGION below).
  peranzana: { src: peranzana, kind: "region", focal: "50% 60%", token: { at: "70% 40%", zoom: 1.6 }, author: "Patrick Nouhailler", ...BYSA3, page: COMMONS("Olive Groves in Puglia Countryside - panoramio (2).jpg"), place: "the Gargano near Vieste, province of Foggia" },
  moraiolo: { src: moraiolo, kind: "region", focal: "50% 60%", token: { at: "45% 50%", zoom: 1.5 }, author: "Adrian Michael", ...BYSA3, page: COMMONS("Olivenbäume Umbrien.jpg"), place: "Umbria" },
  manaki: { src: manaki, kind: "region", focal: "50% 85%", token: { at: "40% 85%", zoom: 2.2 }, author: "Julien Seguinot", ...BYSA2, page: COMMONS("Olive trees and afternoon shadow (50841798801).jpg"), place: "Epidavros, Argolis" },
  chetoui: { src: chetoui, kind: "region", focal: "50% 55%", token: { at: "45% 50%", zoom: 1.5 }, author: "Smailtn", ...BY4, page: COMMONS("Les vieux oliviers de Kesra.jpg"), place: "Kesra, north-west Tunisia" },
  galega: { src: galega, kind: "region", focal: "50% 60%", token: { at: "55% 55%", zoom: 1.6 }, author: "Johan Schepers", ...CC0, page: COMMONS("Group of olive trees Portugal (53355016400).jpg"), place: "Vila Nova da Baronia, Alentejo" },
  bjelica: { src: bjelica, kind: "region", focal: "50% 60%", token: { at: "40% 55%", zoom: 1.6 }, author: "Dguendel", ...BY3, page: COMMONS("Poreč, Olivenhain.JPG"), place: "Poreč, Istria" },
  oblica: { src: oblica, kind: "fruit", focal: "45% 45%", token: { at: "38% 38%", zoom: 2.2 }, author: "mirta (iNaturalist)", ...BY4, page: "https://www.inaturalist.org/observations/62915448" },
  memecik: { src: memecik, kind: "region", focal: "35% 50%", token: { at: "35% 50%", zoom: 1.5 }, author: "Raicem", ...BYSA, page: COMMONS("Lagina-olive-tree.jpg"), place: "Lagina, Muğla province" },
  cornicabra: { src: cornicabra, kind: "fruit", focal: "50% 55%", token: { at: "50% 45%", zoom: 1.6 }, author: "HugoLRH", ...BYSA, page: COMMONS("Olivar en Chinchón.jpg") },
  arbosana: { src: arbosana, kind: "region", focal: "50% 60%", token: { at: "65% 55%", zoom: 1.6 }, author: "Enric", ...BYSA, page: COMMONS("75 Oliverar a la partida del Vinyet (Salomó), vora el camí de Mas Boronat.jpg"), place: "Salomó, Catalonia" },
  "picholine-marocaine": { src: picholineMarocaine, kind: "fruit", focal: "50% 35%", token: { at: "50% 12%", zoom: 2.4 }, author: "Jenny Smith, USDA-ARS", ...PD_US, page: GRIN(1722598) },
  cobrancosa: { src: cobrancosa, kind: "region", focal: "50% 55%", token: { at: "50% 50%", zoom: 1.6 }, author: "Klovovi", ...BY2, page: COMMONS("Olive trees around Macedo de Cavaleiros.jpg"), place: "Macedo de Cavaleiros, Trás-os-Montes" },
  chemlali: { src: chemlali, kind: "fruit", focal: "50% 45%", token: { at: "50% 40%", zoom: 1.8 }, author: "Citizen59", ...BYSA2, page: "https://www.flickr.com/photos/t_abdelmoumen/24372416981/" },
  tsounati: { src: tsounati, kind: "fruit", focal: "50% 35%", token: { at: "50% 14%", zoom: 2.4 }, author: "Jenny Smith, USDA-ARS", ...PD_US, page: GRIN(1003634) },
  carolea: { src: carolea, kind: "fruit", focal: "55% 55%", token: { at: "62% 40%", zoom: 1.6 }, author: "Timpanaro et al., Horticulturae 2023", ...BY4, page: "https://doi.org/10.3390/horticulturae9040496" },
  maurino: { src: maurino, kind: "fruit", focal: "50% 35%", token: { at: "50% 14%", zoom: 2.4 }, author: "Jenny Smith, USDA-ARS", ...PD_US, page: GRIN(1003487) },
  taggiasca: { src: taggiasca, kind: "fruit", focal: "50% 60%", token: { at: "48% 66%", zoom: 1.7 }, author: "MerchantAdventurer", ...BYSA, page: COMMONS("Taggiasca at veraison.jpg") },
};

/**
 * Fruit weight on the IOC World Catalogue's classes: 1 low (under 2 g),
 * 2 medium (2 to 4 g), 3 high (4 to 6 g). null: not in the catalogue.
 */
export const FRUIT: Record<VarietySlug, 1 | 2 | 3 | null> = {
  coratina: 3, peranzana: 1, frantoio: 2, leccino: 2, moraiolo: null, nocellara: 3, picholine: 2,
  koroneiki: 1, manaki: null, kalamon: 3, picual: 2, arbequina: 1, hojiblanca: 3, chetoui: 2, galega: 2,
  // Round 9 (IOC class, or grams from the r9 notes where IOC gives none).
  bjelica: 2, oblica: 3, memecik: 3, cornicabra: 2, arbosana: 1, "picholine-marocaine": 2, cobrancosa: 2,
  chemlali: 1, tsounati: 2, carolea: 3, maurino: 2, taggiasca: 2, // Regione Liguria 2006: medium
};

/**
 * Harvest timing (ripening period) on three steps, 1 early, 2 medium,
 * 3 late, as a span [from, to]. Read from each variety's data-sheet facts
 * (IOC catalogue, GRAB 2013, Sales 2020). null: no source gives it.
 */
export const RIPENING: Record<VarietySlug, [1 | 2 | 3, 1 | 2 | 3] | null> = {
  coratina: [3, 3], peranzana: null, frantoio: [2, 3], leccino: [1, 1], moraiolo: null, nocellara: [3, 3],
  picholine: [3, 3], koroneiki: [1, 2], manaki: null, kalamon: [3, 3], picual: [1, 1], arbequina: null,
  hojiblanca: [3, 3], chetoui: [2, 2], galega: [1, 1],
  bjelica: [3, 3], oblica: [1, 1], memecik: null, cornicabra: [3, 3], arbosana: [3, 3], "picholine-marocaine": null,
  cobrancosa: [2, 2], chemlali: [1, 1], tsounati: [3, 3], carolea: [3, 3], maurino: [1, 1], taggiasca: [3, 3],
};

/** One colour per country, used for its pins, its card mark and the map legend. */
export const COUNTRY_COLOUR: Record<CountryKey, string> = {
  italy: "#A8D98F",
  greece: "#86BDE6",
  spain: "#EBA27A",
  france: "#BCA9EC",
  tunisia: "#E9C76E",
  portugal: "#74CDC4",
  croatia: "#E8A3C4",
  turkey: "#F0937F",
  morocco: "#C3CC74",
};

/** Atlas order: the specimen number on each card, grouped by country. */
export const ATLAS_ORDER: VarietySlug[] = [
  "coratina", "peranzana", "frantoio", "leccino", "moraiolo", "maurino", "taggiasca", "carolea", "nocellara",
  "picholine",
  "bjelica", "oblica",
  "koroneiki", "manaki", "kalamon", "tsounati",
  "memecik",
  "picual", "arbequina", "arbosana", "hojiblanca", "cornicabra",
  "picholine-marocaine",
  "chetoui", "chemlali",
  "galega", "cobrancosa",
];
export const specimenNo = (slug: VarietySlug) => String(ATLAS_ORDER.indexOf(slug) + 1).padStart(2, "0");

/**
 * Where each variety's photo token sits on the atlas map (map units, 1000 ×
 * 446) and which side its name goes. Tokens in a cluster (Tuscany, Puglia,
 * the Peloponnese, Andalusia) stand off their true spot, which keeps a dot
 * and a hairline back to it.
 */
export const PINS: Record<VarietySlug, { x: number; y: number; side: "l" | "r" | "t" | "b" }> = {
  frantoio: { x: 492, y: 82, side: "l" },
  leccino: { x: 546, y: 48, side: "t" },
  moraiolo: { x: 604, y: 70, side: "r" },
  peranzana: { x: 664, y: 132, side: "l" },
  coratina: { x: 736, y: 186, side: "r" },
  nocellara: { x: 606, y: 374, side: "r" },
  chetoui: { x: 486, y: 392, side: "l" },
  picholine: { x: 326, y: 60, side: "l" },
  arbequina: { x: 304, y: 146, side: "l" },
  picual: { x: 214, y: 276, side: "r" },
  hojiblanca: { x: 150, y: 384, side: "r" },
  galega: { x: 46, y: 222, side: "b" },
  manaki: { x: 908, y: 288, side: "r" },
  kalamon: { x: 900, y: 362, side: "r" },
  koroneiki: { x: 808, y: 400, side: "l" },
  bjelica: { x: 676, y: 28, side: "r" },
  oblica: { x: 760, y: 104, side: "r" },
  maurino: { x: 478, y: 132, side: "l" },
  taggiasca: { x: 432, y: 24, side: "l" },
  carolea: { x: 700, y: 262, side: "r" },
  chemlali: { x: 548, y: 432, side: "r" },
  tsounati: { x: 880, y: 426, side: "r" },
  memecik: { x: 952, y: 226, side: "l" },
  cornicabra: { x: 170, y: 206, side: "b" },
  arbosana: { x: 326, y: 210, side: "r" },
  cobrancosa: { x: 104, y: 176, side: "r" },
  "picholine-marocaine": { x: 110, y: 426, side: "r" },
};

/** One polyphenol figure per variety, so every card shows the same kind of
 *  number: the published average, or (where a study gives only a range) the
 *  middle of that range, marked approximate. Null where no study gives one. */
export function polyFigure(v: Variety): { value: number; approx: boolean } | null {
  const r = v.polyphenols;
  if (!r) return null;
  if (r.mean !== undefined) return { value: r.mean, approx: false };
  if (r.low !== undefined && r.high !== undefined) return { value: Math.round((r.low + r.high) / 2), approx: true };
  return null;
}
