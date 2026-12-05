// The ground behind each bottle photo on the Polyphenol Index mockups: a pale,
// muted wash of the colour that identifies the bottle's label, made the way
// the homepage's per-oil fields are (src/lib/oilColours.ts): the label's
// identifying hue at about 75-85% lightness and low saturation. ATTIMO uses
// its homepage field. Keys are the cut-out file names in
// public/images/index/cut (an oil id, or the slug its harvests share).
import { OIL_COLOURS } from "./oilColours";

export const BOTTLE_FIELD_DEFAULT = "#C3C8B0";

export const BOTTLE_FIELDS: Record<string, string> = {
  "attimo-coratina": OIL_COLOURS.coratina.field, // dark green label, bright green print
  "attimo-coratina-2627": OIL_COLOURS.coratina.field,
  "blueprint-snake-oil": "#CCC8BE", // black and white label: warm stone
  "deliba-ottobratico": "#DDD3BC", // cream and gold print
  "kyoord-high-phenolic": "#DCCDB8", // white bottle, wooden cap
  "laconiko-zoi": "#D3D0B4", // black label, gold and green emblem
  "morocco-gold": "#DED2B0", // gold print
  "oleum-crete-koroneiki": "#D8D2B8", // cream label, gold
  "olio-intini-coratina": "#E0CCB0", // amber band
  "olive-oil-club-picholine": "#B9D0CF", // teal label
  "olivea-ultra-high-phenolic": "#CBD9B8", // olive-leaf green
  "olvlimits-green-machine-2627": "#B7CDB4", // green label
  "oro-del-desierto-picual": "#C2CDBE", // green print on grey
  "pamako-monovarietal": "#DDD1B2", // gold print
  "pj-kabos-phenolic-shot": "#E2D5AE", // gold bottle
  "rapunzel-polyphenolia": "#CDDDB3", // green box
  "sakellaropoulos-fyllikon": "#BFD3B3", // green label
  "the-governor-limited": "#DCCAB6", // gold and brown ribbon
};

export const bottleField = (id: string, slug: string) => BOTTLE_FIELDS[id] ?? BOTTLE_FIELDS[slug] ?? BOTTLE_FIELD_DEFAULT;
