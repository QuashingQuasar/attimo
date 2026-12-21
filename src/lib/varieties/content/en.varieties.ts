// Per-variety English text for the olive variety atlas. Facts that carry a
// number or a claim about the tree name their source (keys of SOURCES in
// ../data.ts). ATTIMO lab values in prose change every harvest: see
// ~/brain/Attimo/content-update-register.md.
import type { VarietyContent } from "../types";

export const varieties: VarietyContent["varieties"] = {
  coratina: {
    title: "Coratina Olive Oil: Polyphenols, Flavour And Origin",
    description: "Coratina, the olive of Puglia: its flavour, its polyphenol range from published studies and every Coratina oil in the Polyphenol Index with its lab figures.",
    h1: "Coratina, the bitter and peppery olive of Puglia",
    lead: "Coratina is an olive variety from the Murgia plateau in Puglia, southern Italy. Its oil is among the most bitter and peppery of any variety because it carries more polyphenols than most.",
    region: "Murgia plateau, Puglia",
    flavour: "Bitter and peppery, with green tomato, artichoke and fresh-cut grass",
    facts: [],
    sections: [
      {
        h2: "Coratina tastes bitter and peppery because of its polyphenols",
        blocks: [
          { p: "Coratina takes its name from Corato, a town on the Murgia plateau north-west of Bari. Its oil tastes of green tomato, artichoke and fresh-cut grass, with a strong bitterness and a peppery catch at the back of the throat." },
          { p: "Both sensations come from polyphenols. Oleocanthal causes the catch in the throat. Oleacein and related compounds give the bitterness." },
        ],
      },
      {
        h2: "Use Coratina raw, on food that can carry its bitterness",
        blocks: [
          { ul: [
            { k: "Finishing", t: "grilled vegetables, bruschetta, bean and lentil soups, a steak." },
            { k: "Cooking", t: "you can cook with it. Heat breaks down part of the polyphenols, so the raw oil keeps the most." },
            { k: "Freshness", t: "the bitterness and pepper are strongest in the first months after the October harvest and soften as the oil ages." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Coratina is an early-harvest Coratina from Puglia",
        blocks: [
          { p: "[ATTIMO Coratina](/product/coratina) is picked green in October and pressed within hours. Its 2026/27 harvest measured 1,094 mg/kg of total polyphenols by IOC Method 2 ([lab report](/certificates/coratina-2627-hplc-2026-11))." },
        ],
      },
    ],
  },

  peranzana: {
    title: "Peranzana Olive Oil: Polyphenols, Flavour And Origin",
    description: "Peranzana, the olive of northern Puglia: its flavour, where it comes from and the Peranzana oils in the Polyphenol Index with their lab figures.",
    h1: "Peranzana, the light and fruity olive of northern Puglia",
    lead: "Peranzana is an olive variety from the Tavoliere plain around San Severo and Foggia, in the north of Puglia. It presses a light, fruity oil with notes of white fruit and toasted almond.",
    region: "Tavoliere plain, northern Puglia",
    flavour: "Light and fruity, with white fruit, crisp lettuce and toasted almond, and a soft peppery finish",
    facts: [],
    sections: [
      {
        h2: "Peranzana is also called Provenzale, after its origins in Provence",
        blocks: [
          { p: "Peranzana grows around San Severo, in the north of Puglia, where it is also called Provenzale, from its origins in the French Provence. It grows both as an oil olive and as a table olive." },
          { p: "The Tavoliere plain lies between the Gargano promontory to the east and the Daunian Mountains to the west. Its summers are long, hot and dry." },
        ],
      },
      {
        h2: "Use Peranzana every day, raw or cooked",
        blocks: [
          { ul: [
            { k: "Raw", t: "salads, fish crudo and tartare, fresh pasta." },
            { k: "Cooked", t: "marinated vegetables, roast chicken, fish from the oven." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Peranzana comes from a small family grove in northern Puglia",
        blocks: [
          { p: "[ATTIMO Peranzana](/product/peranzana) is picked green in early October and pressed within hours. Its 2026/27 harvest measured 598 mg/kg of total polyphenols by IOC Method 2 ([lab report](/certificates/peranzana-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  frantoio: {
    title: "Frantoio Olive Oil: Polyphenols, Flavour And Origin",
    description: "Frantoio, the classic olive of Tuscany: its flavour, its polyphenol range from published studies and where it grows today.",
    h1: "Frantoio, the classic olive of Tuscany",
    lead: "Frantoio is the main oil olive of Tuscany, and growers have since planted it across the olive-growing world. Its oil is herbaceous and balanced, with fresh-cut grass, green apple and a light peppery finish.",
    region: "Tuscany",
    flavour: "Herbaceous and balanced, with fresh-cut grass, green apple and a light peppery finish",
    facts: [],
    sections: [
      {
        h2: "Frantoio gives a balanced oil that goes with most food",
        blocks: [
          { p: "Frantoio oil is herbaceous and slightly fruity, with a bitterness and a peppery finish that stay in proportion. It suits raw use and cooking alike: salads, grilled fish, vegetables, soups and bread." },
        ],
      },
      {
        h2: "Classic Tuscan oil blends Frantoio with Leccino and Moraiolo",
        blocks: [
          { p: "Tuscan groves mix three varieties, and their oils are often pressed together. Each brings something to the blend:" },
          { ul: [
            { k: "Frantoio", t: "the herbaceous, balanced core." },
            { k: "[Leccino](/varieties/leccino)", t: "a milder, softer oil." },
            { k: "[Moraiolo](/varieties/moraiolo)", t: "bitterness and pepper." },
          ] },
          { p: "As a single variety, Frantoio shows its own grassy, green-apple profile without the softening of Leccino." },
        ],
      },
    ],
  },

  leccino: {
    title: "Leccino Olive Oil: Polyphenols, Flavour And Origin",
    description: "Leccino, the mild olive of Tuscany: its flavour, its polyphenol range from published studies and why growers plant it worldwide.",
    h1: "Leccino, the mild and adaptable olive of Tuscany",
    lead: "Leccino is an olive variety from Tuscany that gives a mild, smooth oil with fresh almond and a light fruitiness. Growers plant it far beyond Italy because the tree adapts to many climates and crops reliably.",
    region: "Tuscany",
    flavour: "Mild and smooth, with fresh almond, light fruit and a subtle sweetness",
    facts: [],
    sections: [
      {
        h2: "Leccino oil is mild: gentle bitterness, restrained pepper",
        blocks: [
          { p: "Leccino gives a soft oil with fresh almond and light fruit. The bitterness is gentle and the pepper restrained, so the oil supports a dish without taking it over." },
          { ul: [
            { k: "Good with", t: "fish, steamed vegetables, light sauces, baking." },
            { k: "Less suited to", t: "anyone looking for a bitter, peppery oil or for the highest polyphenols." },
          ] },
        ],
      },
      {
        h2: "Leccino softens the classic Tuscan blend",
        blocks: [
          { p: "In Tuscany, Leccino is usually pressed together with [Frantoio](/varieties/frantoio) and [Moraiolo](/varieties/moraiolo). It brings the mild, round side of the blend." },
        ],
      },
    ],
  },

  moraiolo: {
    title: "Moraiolo Olive Oil: Polyphenols, Flavour And Origin",
    description: "Moraiolo, the olive of Umbria: its bitter, peppery flavour, its polyphenol range from published studies and its place in Tuscan and Umbrian oils.",
    h1: "Moraiolo, the bitter and peppery olive of Umbria",
    lead: "Moraiolo is an olive variety from Umbria and the hills of Tuscany. Its oil is strongly peppery and bitter, with fresh artichoke and green leaf.",
    region: "Umbria and the hills of Tuscany",
    flavour: "Peppery and bitter, with fresh artichoke, green leaf and a long bitter finish",
    facts: [],
    sections: [
      {
        h2: "Moraiolo brings the bitterness and pepper to central Italian oils",
        blocks: [
          { p: "In central Italy, Moraiolo grows alongside [Frantoio](/varieties/frantoio) and [Leccino](/varieties/leccino). Where Leccino is mild and Frantoio balanced, Moraiolo is the bitter, peppery one, and it gives many Umbrian and Tuscan oils their intensity." },
        ],
      },
      {
        h2: "As a single variety, Moraiolo is a robust finishing oil",
        blocks: [
          { ul: [
            { k: "Finishing", t: "bean soups, grilled meat, bruschetta, bitter greens." },
            { k: "Freshness", t: "like every robust oil, it is at its most intense in the months after the autumn harvest." },
          ] },
        ],
      },
    ],
  },

  nocellara: {
    title: "Nocellara Del Belice Olive Oil: Polyphenols, Flavour And Origin",
    description: "Nocellara del Belice, the olive of western Sicily: its flavour, its polyphenol figures and its double life as a table olive.",
    h1: "Nocellara del Belice, the fruity olive of western Sicily",
    lead: "Nocellara del Belice is an olive variety from the Belice valley in western Sicily. Its oil is fruity and round, with green almond, fresh herbs and ripe tomato.",
    region: "Belice valley, western Sicily",
    flavour: "Fruity and round, with green almond, fresh herbs and ripe tomato",
    facts: [],
    sections: [
      {
        h2: "Nocellara is both an oil olive and one of Sicily's best-known table olives",
        blocks: [
          { p: "The large, bright green olives sold in delis as Sicilian olives are often Nocellara del Belice. The oil shares their character: generous and fruity, with enough bitterness to show it is a serious oil." },
        ],
      },
      {
        h2: "Use Nocellara where the oil should go with the food",
        blocks: [
          { ul: [
            { k: "Raw", t: "fish, salads, fresh pasta, mozzarella." },
            { k: "Cooked", t: "vegetables from the oven, fish, tomato sauces." },
          ] },
        ],
      },
      {
        h2: "ATTIMO sold a Nocellara del Belice from the 2025/26 harvest",
        blocks: [
          { p: "ATTIMO Nocellara 2025/26 measured 400 mg/kg of total polyphenols by IOC Method 1. The lab's own method measured 137 mg/kg of oleocanthal and 209 mg/kg of oleacein ([lab report](/certificates/nocellara-2526-hplc-2025-11)). It is sold out and does not return." },
        ],
      },
    ],
  },

  picholine: {
    title: "Picholine Olive Oil: Polyphenols, Flavour And Origin",
    description: "Picholine, the olive of southern France: its flavour, its polyphenol range from published studies and the Picholine oils in the Polyphenol Index.",
    h1: "Picholine, the bright and grassy olive of southern France",
    lead: "Picholine is the best-known olive variety of France, grown across Languedoc and Provence. Its oil is bright and grassy, with green apple, artichoke and a clean peppery finish.",
    region: "Gard, Languedoc and Provence",
    flavour: "Bright and grassy, with green apple, artichoke and a clean peppery finish",
    facts: [],
    sections: [
      {
        h2: "Picholine is a table olive and an oil olive",
        blocks: [
          { p: "The slim green olives served as an aperitif in France are usually Picholine. Pressed for oil, the same fruit gives a bright, herbaceous oil with a measured bitterness and pepper." },
        ],
      },
      {
        h2: "Picholine suits the food of southern France",
        blocks: [
          { ul: [
            { k: "Raw", t: "salade niçoise, fresh goat's cheese, grilled fish." },
            { k: "Cooked", t: "ratatouille, vegetables, fish." },
          ] },
          { p: "Picholine marocaine, the main olive of Morocco, is a different variety despite the name." },
        ],
      },
    ],
  },

  koroneiki: {
    title: "Koroneiki Olive Oil: Polyphenols, Flavour And Origin",
    description: "Koroneiki, the main olive of Greece: its flavour, its polyphenol range from published studies and every Koroneiki oil in the Polyphenol Index with its lab figures.",
    h1: "Koroneiki, the small olive behind most Greek olive oil",
    lead: "Koroneiki is the main olive variety of Greece, grown across the Peloponnese and Crete. Its tiny fruit gives an intense oil: fruity, bitter and peppery, with green herbs.",
    region: "Messinia, Peloponnese, and Crete",
    flavour: "Intensely fruity, bitter and peppery, with green herbs and sometimes a hint of tropical fruit",
    facts: [],
    sections: [
      {
        h2: "Koroneiki balances its bitterness with fruit",
        blocks: [
          { p: "Koroneiki olives are among the smallest of any cultivated variety. Their oil is bitter and peppery, with a fruitiness underneath that gives it roundness: green herbs, and in some harvests a hint of tropical fruit." },
        ],
      },
      {
        h2: "Early-harvest Koroneiki and commodity Koroneiki are different oils",
        blocks: [
          { p: "Because Koroneiki makes up so much of Greek olive oil, its quality range is wide. Bulk oil from ripe fruit is mild and anonymous. Picked green and pressed fresh, the same variety gives one of the most intense oils of the Mediterranean." },
          { ul: [
            { k: "Finishing", t: "Greek salad, grilled fish, lamb, beans." },
            { k: "Look for", t: "a harvest date and, if possible, a lab report with polyphenols." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Manaki Olive Oil: Flavour And Origin",
    description: "Manaki, the mountain olive of the Peloponnese: its delicate, floral oil and where it grows.",
    h1: "Manaki, the delicate and floral olive of the Peloponnese mountains",
    lead: "Manaki is an olive variety from the mountains of the Peloponnese in Greece. Its oil is delicate and floral, with chamomile, fresh herbs and almond.",
    region: "Mountains of the Peloponnese",
    flavour: "Delicate and floral, with chamomile, fresh herbs, almond and soft fruit",
    facts: [],
    sections: [
      {
        h2: "Manaki tastes of flowers, which is rare in olive oil",
        blocks: [
          { p: "Most olive oils are described by their bitterness, pepper and fruit. Manaki smells and tastes of chamomile and meadow herbs, with a soft almond finish." },
          { ul: [
            { k: "Good with", t: "fish, fresh cheese, light salads." },
          ] },
        ],
      },
      {
        h2: "Manaki is a small variety next to Koroneiki",
        blocks: [
          { p: "Manaki grows at altitude, in cooler temperatures and rocky soils, and yields little. [Koroneiki](/varieties/koroneiki) dominates Greek plantings so widely that single-variety Manaki is hard to find." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Kalamon (Kalamata) Olive Oil: Polyphenols, Flavour And Origin",
    description: "Kalamon, the Kalamata olive: its rich, fruity oil, its polyphenol figures and every Kalamon oil in the Polyphenol Index with its lab figures.",
    h1: "Kalamon, the Kalamata olive, also pressed for oil",
    lead: "Kalamon is the variety behind the dark, almond-shaped Kalamata olive from the Peloponnese in Greece. Grown mostly for the table, it also presses a rich, fruity oil with dark fruit and ripe tomato.",
    region: "Kalamata and Laconia, Peloponnese",
    flavour: "Rich and fruity, with dark fruit, ripe tomato and a gentle bitterness",
    facts: [],
    sections: [
      {
        h2: "Kalamon oil tastes riper than most Greek oils",
        blocks: [
          { p: "Where many varieties lean green and herbaceous, Kalamon oil has stone fruit and ripe tomato. The bitterness and pepper are moderate." },
        ],
      },
      {
        h2: "Kalamon oil is rare because the olive pays more as a table olive",
        blocks: [
          { p: "Most Kalamon fruit is cured and sold as Kalamata olives, which earn more per kilo than oil. Single-variety Kalamon oil is the exception, and it offers a contrast with the [Koroneiki](/varieties/koroneiki) that makes up most Greek oil." },
        ],
      },
    ],
  },

  picual: {
    title: "Picual Olive Oil: Polyphenols, Flavour And Origin",
    description: "Picual, the olive of Jaén: its flavour, its polyphenol range from published studies and every Picual oil in the Polyphenol Index with its lab figures.",
    h1: "Picual, the olive of Jaén, robust when picked early",
    lead: "Picual is the main olive variety of Spain, centred on the province of Jaén in Andalusia. Picked early, it gives a robust oil with green fig, tomato leaf and a distinct peppery finish.",
    region: "Jaén, Andalusia",
    flavour: "Robust and slightly woody, with green fig, tomato leaf and a distinct peppery finish",
    facts: [],
    sections: [
      {
        h2: "Picual has a name as a cooking oil because most of it is picked late",
        blocks: [
          { p: "The Picual most people know is picked ripe, when the fruit gives the most oil. Late-harvest Picual is mild, with fewer polyphenols, and it is fine for cooking." },
          { p: "Picked green, the same variety gives a different oil. The bitterness deepens, the peppery finish grows and the flavour turns rich and slightly woody. The mildness comes from the harvest timing." },
        ],
      },
      {
        h2: "Picual oil keeps well",
        blocks: [
          { p: "Picual oil is rich in oleic acid and in polyphenols, both of which slow oxidation, so it keeps its quality longer than most oils. That also makes it a stable oil for cooking." },
        ],
      },
      {
        h2: "ATTIMO Picual is an early-harvest Picual from Jaén",
        blocks: [
          { p: "[ATTIMO Picual](/product/picual) comes from a small family grove in Jaén, picked early to keep the intensity. Its 2026/27 harvest measured 389 mg/kg of total polyphenols by IOC Method 1 ([lab report](/certificates/picual-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  arbequina: {
    title: "Arbequina Olive Oil: Polyphenols, Flavour And Origin",
    description: "Arbequina, the olive of Catalonia: its mild, buttery oil, its polyphenol range from published studies and why it is planted worldwide.",
    h1: "Arbequina, the mild olive of Catalonia planted worldwide",
    lead: "Arbequina is an olive variety from Arbeca in Catalonia. Its oil is mild and buttery, with green banana, apple and fresh almond, and almost no bitterness.",
    region: "Arbeca, Catalonia",
    flavour: "Mild and buttery, with green banana, apple and fresh almond",
    facts: [],
    sections: [
      {
        h2: "Arbequina is the easiest olive oil to like",
        blocks: [
          { p: "Arbequina is smooth and slightly sweet, with almost no bitterness and only a faint peppery tickle. People who think they dislike olive oil often like Arbequina." },
          { p: "The trade-off is polyphenols: Arbequina sits at the low end of the varieties in this atlas, so its oil is gentler on the palate and lower in the compounds behind olive oil's bitterness." },
        ],
      },
      {
        h2: "Small trees made Arbequina the favourite of modern hedgerow groves",
        blocks: [
          { p: "Arbequina trees are compact, which suits high-density planting in rows that a machine can harvest. That is why new groves in Spain, Portugal, California, Chile and Australia often plant it." },
          { ul: [
            { k: "Good with", t: "baking, light sautéing, mayonnaise, dishes where the oil should stay in the background." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Hojiblanca Olive Oil: Polyphenols, Flavour And Origin",
    description: "Hojiblanca, the olive of Córdoba and Málaga: its balanced oil, its polyphenol range from published studies and its use as a table olive.",
    h1: "Hojiblanca, the all-round olive of Andalusia",
    lead: "Hojiblanca is an olive variety from the provinces of Córdoba and Málaga in Andalusia. Its oil is balanced, with fresh herbs, green almond and a slightly sweet finish.",
    region: "Córdoba and Málaga, Andalusia",
    flavour: "Balanced, with fresh herbs, green almond and a slightly sweet finish",
    facts: [],
    sections: [
      {
        h2: "Hojiblanca is named after the silver underside of its leaves",
        blocks: [
          { p: "Hoja blanca means white leaf in Spanish, after the pale underside of the foliage. The variety is grown both for oil and as a table olive." },
        ],
      },
      {
        h2: "Hojiblanca does most kitchen jobs well",
        blocks: [
          { p: "Hojiblanca is neither the most intense nor the mildest of the Spanish varieties. Its oil is herby and lightly fruity, with a touch of sweetness and a gentle peppery finish." },
          { ul: [
            { k: "Raw", t: "salads, tomatoes, bread." },
            { k: "Cooked", t: "vegetables, fish, meat, baking." },
          ] },
        ],
      },
    ],
  },

  chetoui: {
    title: "Chétoui Olive Oil: Polyphenols, Flavour And Origin",
    description: "Chétoui, the olive of northern Tunisia: its intense, bitter oil and its polyphenol range from published studies.",
    h1: "Chétoui, the intense olive of northern Tunisia",
    lead: "Chétoui is an olive variety from northern Tunisia. Its oil is bitter, peppery and herbaceous, with green herbs and wild rocket.",
    region: "Northern Tunisia",
    flavour: "Bitter, peppery and herbaceous, with fresh green herbs and wild rocket",
    facts: [],
    sections: [
      {
        h2: "Chétoui gives one of the most bitter oils of the Mediterranean",
        blocks: [
          { p: "Chétoui oil is bitter and sharply peppery, with a herbaceous, almost wild character." },
          { ul: [
            { k: "Finishing", t: "grilled meat, couscous, chickpeas, bitter greens." },
          ] },
        ],
      },
      {
        h2: "Most Tunisian oil is sold in bulk without its variety",
        blocks: [
          { p: "Tunisia is one of the world's largest olive oil producers. Much of its oil leaves the country in bulk, to be blended and bottled elsewhere, so the variety rarely appears on a label. Single-variety Chétoui is still uncommon in European shops." },
        ],
      },
    ],
  },

  galega: {
    title: "Galega Olive Oil: Polyphenols, Flavour And Origin",
    description: "Galega, the traditional olive of Portugal: its mild, sweet oil, its polyphenol range from published studies and where it grows.",
    h1: "Galega, the traditional olive of Portugal",
    lead: "Galega is the traditional olive variety of Portugal, grown across the centre and south of the country. Its oil is mild and sweet, with ripe apple and fresh almond.",
    region: "Central and southern Portugal",
    flavour: "Mild and fruity, with ripe apple, fresh almond and a gentle sweetness",
    facts: [],
    sections: [
      {
        h2: "Galega gives a soft, sweet oil",
        blocks: [
          { p: "Galega oil is smooth and fruity, with a gentle bitterness and a quiet pepper. It belongs to Portuguese food: grilled fish, salt cod, potatoes, vegetables." },
        ],
      },
      {
        h2: "New Portuguese groves plant other varieties, so Galega is becoming rarer",
        blocks: [
          { p: "Portuguese olive farming has moved towards high-density groves of [Arbequina](/varieties/arbequina) and other varieties, alongside the native Cobrançosa. Galega remains in older groves, and a single-variety Galega oil is a piece of Portuguese tradition." },
        ],
      },
    ],
  },
};
