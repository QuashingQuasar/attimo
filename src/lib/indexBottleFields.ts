// The ground behind each bottle photo on the Polyphenol Index mockups: a pale,
// muted wash of the colour that identifies the bottle's label, made the way
// the homepage's per-oil fields are (src/lib/oilColours.ts): the label's
// identifying hue at about 75-85% lightness and 35-50% saturation. ATTIMO uses
// its homepage field. Keys are the cut-out file names in
// public/images/index/cut (an oil id, or the slug its harvests share).
import { OIL_COLOURS } from "./oilColours";

// Oils without a photo: a neutral warm grey, so no label colour is implied.
export const BOTTLE_FIELD_DEFAULT = "#D3CFC4";

export const BOTTLE_FIELDS: Record<string, string> = {
  "attimo-coratina": OIL_COLOURS.coratina.field, // dark green label, bright green print
  "attimo-coratina-2627": OIL_COLOURS.coratina.field,
  "attimo-peranzana-2627": OIL_COLOURS.peranzana.field,
  "attimo-picual-2627": OIL_COLOURS.picual.field,
  "blueprint-snake-oil": "#D2CCC0", // black and white label: warm stone
  "deliba-ottobratico": "#E0D2A8", // cream and gold print
  "kyoord-high-phenolic": "#E2CBAE", // white bottle, wooden cap
  "laconiko-zoi": "#DCCF9F", // black label, gold and green emblem
  "morocco-gold": "#E3CF98", // gold print
  "oleum-crete-koroneiki": "#DCD0A6", // cream label, gold
  "olio-intini-coratina": "#E8C9A0", // amber band
  "olive-oil-club-picholine": "#A6CFCC", // teal label
  "olivea-ultra-high-phenolic": "#C3DDA6", // olive-leaf green
  "olvlimits-green-machine-2627": "#A9D1A4", // green label
  "oro-del-desierto-picual": "#B5D0B0", // green print on grey
  "pamako-monovarietal": "#E0CC9C", // gold print
  "pj-kabos-phenolic-shot": "#E6D29A", // gold bottle
  "rapunzel-polyphenolia": "#C6E0A0", // green box
  "sakellaropoulos-fyllikon": "#AFD3A6", // green label
  "the-governor-limited": "#E2C7AA", // gold and brown ribbon
  "marina-palusci-novus-2627": "#D6DDA8", // black label, lime leaf, green oil
  "fratelli-carbone-deciso-2627": "#DDD1B2", // black label, gold logo
  "fratelli-carbone-equilibrato-2627": "#CACDC4", // grey label
};

export const bottleField = (id: string, slug: string) => BOTTLE_FIELDS[id] ?? BOTTLE_FIELDS[slug] ?? BOTTLE_FIELD_DEFAULT;
