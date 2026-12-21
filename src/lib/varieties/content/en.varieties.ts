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
    lead: "Coratina is an olive variety from the Murgia plateau in Puglia, southern Italy. Its oil is among the most bitter and peppery of any variety because it carries more polyphenols than most: in Italy's national database of single-variety oils, Coratina has the highest average of the Italian varieties in this atlas.",
    region: "Murgia plateau, Puglia",
    flavour: "Bitter and peppery, with green tomato, artichoke and fresh-cut grass",
    notes: ["Green tomato", "Artichoke", "Fresh-cut grass"],
    facts: [
      { label: "Planted area", text: "About 70,000 ha in Puglia, most of it in the province of Bari", source: "ioc-coratina" },
      { label: "Ripening", text: "Late, spread over several weeks", source: "ioc-coratina" },
      { label: "Oil yield", text: "20–23% of the fruit's weight, depending on harvest time", source: "ioc-coratina" },
      { label: "Tree", text: "Weak to medium vigour, low self-fertility", source: "ioc-coratina" },
      { label: "Pests and climate", text: "Tolerates cold; highly susceptible to the olive fly", source: "ioc-coratina" },
      { label: "Also called", text: "Cima di Corato, Racemo, Racioppa", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Coratina tastes bitter and peppery because of its polyphenols",
        blocks: [
          { p: "Coratina takes its name from Corato, a town on the Murgia plateau north-west of Bari. Its oil tastes of green tomato, artichoke and fresh-cut grass, with a strong bitterness and a peppery catch at the back of the throat." },
          { p: "Both sensations come from polyphenols. Oleocanthal causes the sting in the throat. Oleacein and related compounds give the bitterness." },
          { p: "Grown side by side in one Spanish orchard over three seasons, Coratina made more polyphenols than [Koroneiki](/varieties/koroneiki), [Chétoui](/varieties/chetoui), [Frantoio](/varieties/frantoio), [Arbequina](/varieties/arbequina) and [Picual](/varieties/picual) ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Use Coratina raw, on food that can carry its bitterness",
        blocks: [
          { ul: [
            { k: "Finishing", t: "grilled vegetables, bruschetta, bean and lentil soups, a steak." },
            { k: "Cooking", t: "you can cook with it. Heat breaks down part of the polyphenols, so the raw oil keeps the most." },
            { k: "Freshness", t: "the bitterness and pepper peak in the first months after the October harvest. They soften as the oil ages." },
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
    flavour: "Light and fruity: white fruit, crisp lettuce and toasted almond, with a soft, peppery finish",
    notes: ["White fruit", "Crisp lettuce", "Toasted almond"],
    facts: [
      { label: "Planted area", text: "5,000–6,000 ha in Puglia, mostly in the north-west of the province of Foggia", source: "ioc-peranzana" },
      { label: "Also called", text: "Provenzale, Provenzana, Francese, Tondina", source: "muzzalupo2012" },
      { label: "Elsewhere", text: "In Sardinia the same genotype grows as Bosana, the island's main variety", source: "ioc-peranzana" },
      { label: "Oil yield", text: "About 15% of the fruit's weight", source: "ioc-peranzana" },
      { label: "Tree", text: "Medium vigour, slow to start bearing, barely self-fertile", source: "ioc-peranzana" },
      { label: "Table olive", text: "Also cured as a table olive, sold as Peranzana Alta Daunia", source: "speranza2022" },
    ],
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
    lead: "Frantoio is the main oil olive of Tuscany. Growers have since planted it across the olive-growing world. Its oil is herbaceous and balanced, with fresh-cut grass, green apple and a light peppery finish.",
    region: "Tuscany",
    flavour: "Herbaceous and balanced, with fresh-cut grass, green apple and a light peppery finish",
    notes: ["Fresh-cut grass", "Green apple", "Light pepper"],
    facts: [
      { label: "Grown in", text: "Tuscany, Umbria, Liguria and Puglia, under local names such as Correggiolo; also olive regions worldwide", source: "ioc-frantoio" },
      { label: "Ripening", text: "Medium to late, spread over several weeks", source: "ioc-frantoio" },
      { label: "Oil yield", text: "About 18% of the fruit's weight", source: "ioc-frantoio" },
      { label: "Tree", text: "Strong vigour, high and regular crops, high self-fertility", source: "ioc-frantoio" },
      { label: "Pests and climate", text: "Susceptible to peacock spot, olive knot and the olive fly; medium susceptibility to cold", source: "ioc-frantoio" },
    ],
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
          { p: "Tuscan groves often mix three varieties, picked and pressed together. Each brings something to the blend:" },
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
    lead: "Leccino is an olive variety from Tuscany that gives a mild, smooth oil with fresh almond and a light fruitiness. Growers plant it far beyond Tuscany because the tree crops heavily every year. It also resists Xylella, the bacterium behind the olive die-off in southern Puglia.",
    region: "Tuscany",
    flavour: "Mild and smooth, with fresh almond, light fruit and a subtle sweetness",
    notes: ["Fresh almond", "Light fruit", "Subtle sweetness"],
    facts: [
      { label: "Grown in", text: "Tuscany and much of central Italy; planted more recently in Umbria, Puglia and newer olive countries", source: "ioc-leccino" },
      { label: "Ripening", text: "Early", source: "ioc-leccino" },
      { label: "Oil yield", text: "About 18% of the fruit's weight", source: "ioc-leccino" },
      { label: "Tree", text: "Strong vigour, high and regular crops; self-sterile, so it needs another variety nearby to pollinate it", source: "ioc-leccino" },
      { label: "Pests and climate", text: "Moderately tolerant of cold and verticillium wilt; moderately susceptible to the olive fly", source: "ioc-leccino" },
      { label: "Xylella", text: "Resistant to Xylella fastidiosa, the bacterium behind the olive die-off in southern Puglia", source: "surano2023" },
    ],
    sections: [
      {
        h2: "Leccino oil is mild: gentle bitterness, restrained pepper",
        blocks: [
          { p: "Leccino gives a soft oil with fresh almond and light fruit. The bitterness is gentle and the pepper restrained, so the oil supports a dish without taking it over." },
          { ul: [
            { k: "Good with", t: "fish, steamed vegetables, light sauces, baking." },
            { k: "Polyphenols", t: "lower than Frantoio or Coratina unless the olives are picked early." },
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
    description: "Moraiolo, the olive of Tuscany and Umbria: its bitter, peppery flavour, its polyphenol range from published studies and its place in the region's oils.",
    h1: "Moraiolo, the bitter and peppery olive of Tuscany and Umbria",
    lead: "Moraiolo is an olive variety from the hills of Tuscany and Umbria. Its oil is strongly peppery and bitter, with fresh artichoke and green leaf.",
    region: "Umbria and the hills of Tuscany",
    flavour: "Peppery and bitter, with fresh artichoke, green leaf and a long bitter finish",
    notes: ["Fresh artichoke", "Green leaf", "Long bitterness"],
    facts: [
      { label: "Origin", text: "Tuscany", source: "muzzalupo2012" },
      { label: "Tree", text: "Medium vigour, grown for oil", source: "muzzalupo2012" },
      { label: "Also called", text: "Carboncella, Marinello, Morellino, Ogliolo, Oliva tonda", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Moraiolo brings the bitterness and pepper to central Italian oils",
        blocks: [
          { p: "In central Italy, Moraiolo grows alongside [Frantoio](/varieties/frantoio) and [Leccino](/varieties/leccino). Where Leccino is mild and Frantoio balanced, Moraiolo is the bitter, peppery one. It gives many Umbrian and Tuscan oils their intensity." },
          { p: "In one orchard in the Marche where 11 varieties grew and were pressed under the same conditions, Moraiolo oil held the most oleocanthal, the compound behind the peppery catch in the throat ([Di Lecce et al., 2020](https://doi.org/10.3390/foods9070904))." },
        ],
      },
      {
        h2: "As a single variety, Moraiolo is an intense finishing oil",
        blocks: [
          { ul: [
            { k: "Finishing", t: "bean soups, grilled meat, bruschetta, bitter greens." },
            { k: "Freshness", t: "like every intense oil, it is at its strongest in the months after the autumn harvest." },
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
    notes: ["Green almond", "Fresh herbs", "Ripe tomato"],
    facts: [
      { label: "Grown in", text: "Mainly the Belice valley in western Sicily", source: "ioc-nocellara" },
      { label: "Ripening", text: "Late", source: "ioc-nocellara" },
      { label: "Oil yield", text: "18–19% of the fruit's weight", source: "ioc-nocellara" },
      { label: "Tree", text: "Medium vigour, self-sterile", source: "ioc-nocellara" },
      { label: "Pests and climate", text: "Susceptible to drought; highly susceptible to the olive fly, peacock spot and olive knot", source: "ioc-nocellara" },
      { label: "Table olive", text: "Firm, crunchy flesh, well suited to green table olives", source: "ioc-nocellara" },
    ],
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
    description: "Picholine, the olive of Nîmes and southern France: its flavour, its oleocanthal figures from published studies and the Picholine oils in the Polyphenol Index.",
    h1: "Picholine, the bright and grassy olive of southern France",
    lead: "Picholine is an olive variety from the Gard, around Nîmes in Languedoc. It is the main variety of the Nîmes protected oil. Its oil is bright and grassy, with green apple, artichoke and a clean peppery finish.",
    region: "Gard, Languedoc and Provence",
    flavour: "Bright and grassy, with green apple, artichoke and a clean peppery finish",
    notes: ["Grass", "Green apple", "Artichoke"],
    facts: [
      { label: "Home", text: "The Gard, around Nîmes, where it was first called Collias", source: "culture2020" },
      { label: "Name", text: "Possibly from the Picholini brothers, who developed a curing method near Collias in the 18th century", source: "culture2020" },
      { label: "Protected oil", text: "Huile d'olive de Nîmes AOP must contain at least 70% Picholine", source: "culture2020" },
      { label: "Ripening", text: "December to January in the Gard", source: "grab2013" },
      { label: "Also called", text: "Collias, Coiasse, Olive de Nîmes", source: "ioc-picholine" },
    ],
    sections: [
      {
        h2: "Picholine is a table olive and an oil olive",
        blocks: [
          { p: "The slim green olives served as an aperitif in France are usually Picholine. Pressed for oil, the same fruit gives a bright, herbaceous oil with a measured bitterness and pepper." },
          { p: "No study we found gives a total polyphenol range for French Picholine. A two-year study of Picholine du Languedoc grown in Morocco measured 70–156 mg/kg of oleocanthal and 82–139 mg/kg of oleacein ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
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
    description: "Koroneiki, the main olive of Greece: its flavour, its polyphenols across 2,649 Greek oils and every Koroneiki oil in the Polyphenol Index with its lab figures.",
    h1: "Koroneiki, the small olive behind most Greek olive oil",
    lead: "Koroneiki is the main olive variety of Greece, grown across the Peloponnese and Crete on half or more of the country's olive land. Its small fruit gives an intense oil: fruity, bitter and peppery, with green herbs.",
    region: "Messinia (Peloponnese) and Crete",
    flavour: "Intensely fruity, bitter and peppery, with green herbs and sometimes a hint of tropical fruit",
    notes: ["Green herbs", "Tropical fruit", "Pepper"],
    facts: [
      { label: "Planted area", text: "50–60% of Greece's olive-growing land, mostly in Crete and the Peloponnese", source: "ioc-koroneiki" },
      { label: "Share of Greek oil", text: "About 70% of Greek olive oil, by an estimate in the largest study of Greek oils", source: "diamantakos2021" },
      { label: "Ripening", text: "Early to medium", source: "ioc-koroneiki" },
      { label: "Tree", text: "Medium vigour, small fruit, high and regular crops; also planted in hedgerow groves", source: "ioc-koroneiki" },
      { label: "Pests and climate", text: "Tolerates drought; sensitive to cold; resistant to peacock spot; highly susceptible to olive knot", source: "ioc-koroneiki" },
    ],
    sections: [
      {
        h2: "Koroneiki balances its bitterness with fruit",
        blocks: [
          { p: "Koroneiki olives are small. Their oil is bitter and peppery, with a fruitiness underneath that gives it roundness: green herbs and, in some harvests, a hint of tropical fruit." },
          { p: "Grown side by side with 43 other varieties in one Spanish orchard, Koroneiki made more oleocanthal and oleacein, the two best-studied olive oil polyphenols, than Coratina, Frantoio or Picual ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Koroneiki oils range from almost no polyphenols to more than 2,600 mg/kg",
        blocks: [
          { p: "Across 2,649 Greek Koroneiki oils measured by NMR, the average was 434 mg/kg and single oils ran from close to zero to 2,637 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Harvest timing explains much of that spread, because polyphenols fall as the olives ripen." },
          { ul: [
            { k: "Finishing", t: "Greek salad, grilled fish, lamb, beans." },
            { k: "Look for", t: "a harvest date and a lab report with the polyphenols." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Manaki Olive Oil: Polyphenols, Flavour And Origin",
    description: "Manaki, the olive of Corinthia, Argolis and Arcadia: its delicate, floral oil and its polyphenols across 261 Greek oils.",
    h1: "Manaki, the delicate and floral olive of the Peloponnese",
    lead: "Manaki is an olive variety from the Peloponnese in Greece, grown mainly in Corinthia, Argolis and Arcadia. Its oil is delicate and floral, with chamomile, fresh herbs and almond.",
    region: "Corinthia, Argolis and Arcadia, Peloponnese",
    flavour: "Delicate and floral, with chamomile, fresh herbs, almond and soft fruit",
    notes: ["Chamomile", "Fresh herbs", "Almond"],
    facts: [
      { label: "Grown in", text: "The Peloponnese, mainly Corinthia, Argolis and Arcadia", source: "revelou2021" },
      { label: "Polyphenols", text: "The lowest average of 13 Greek varieties in a study of nearly 5,000 Greek oils", source: "diamantakos2021" },
    ],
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
        h2: "Manaki carries the fewest polyphenols of the Greek varieties",
        blocks: [
          { p: "In the largest study of Greek olive oils, 261 Manaki oils averaged 260 mg/kg of polyphenols by NMR, the lowest of 13 Greek varieties ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). That fits its mild taste: polyphenols are what make olive oil bitter and peppery." },
          { p: "[Koroneiki](/varieties/koroneiki) dominates Greek plantings, so single-variety Manaki is hard to find outside Greece." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Kalamon (Kalamata) Olive Oil: Polyphenols, Flavour And Origin",
    description: "Kalamon, the Kalamata olive: the Greek variety with the most oleocanthal, its polyphenols from published studies and every Kalamon oil in the Polyphenol Index.",
    h1: "Kalamon, the Kalamata olive, with the most oleocanthal of any Greek variety",
    lead: "Kalamon is the variety behind the dark, almond-shaped Kalamata olive from the Peloponnese in Greece. Grown mostly for the table, it also presses an oil richer in oleocanthal than any other Greek variety.",
    region: "Messinia and Laconia, Peloponnese",
    flavour: "Rich and fruity, with ripe fruit, tomato and a strong peppery finish",
    notes: ["Ripe fruit", "Tomato", "Strong pepper"],
    facts: [
      { label: "Grown in", text: "Messinia, Laconia, Arcadia, Ilia, Aetolia-Acarnania and Fthiotida", source: "ioc-kalamon" },
      { label: "Table olive", text: "About 24% of Greece's table-olive land, grown mainly for Greek-style black olives", source: "ioc-kalamon" },
      { label: "Ripening", text: "Late", source: "ioc-kalamon" },
      { label: "Tree", text: "Strong vigour, large fruit, a medium oil yield", source: "ioc-kalamon" },
      { label: "Pests and climate", text: "Resistant to salinity; moderately resistant to cold; sensitive to extreme heat", source: "ioc-kalamon" },
    ],
    sections: [
      {
        h2: "Kalamon oil holds more oleocanthal than any other Greek variety",
        blocks: [
          { p: "Oleocanthal is the polyphenol behind the peppery catch in the throat. Across 59 Greek Kalamon oils it averaged 483 mg/kg by NMR, the highest of 13 Greek varieties ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). The highest single Greek oil in that study, 4,003 mg/kg of total polyphenols, was a Kalamon." },
          { p: "Grown in one Spanish orchard next to 43 other varieties, Kalamon again made the most oleocanthal of all 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Single-variety Kalamon oil is rare because most of the fruit is cured",
        blocks: [
          { p: "Kalamon is grown chiefly for black table olives, sold as Kalamata olives. Kalamon oil is the exception, which is why few producers sell it." },
          { ul: [
            { k: "Finishing", t: "grilled meat and fish, tomatoes, beans, bread." },
          ] },
        ],
      },
    ],
  },

  picual: {
    title: "Picual Olive Oil: Polyphenols, Flavour And Origin",
    description: "Picual, the olive of Jaén and Spain's main variety: its flavour, its polyphenols from published studies and every Picual oil in the Polyphenol Index with its lab figures.",
    h1: "Picual, the main olive of Spain, intense when picked early",
    lead: "Picual is the main olive variety of Spain, grown on more than 850,000 hectares in Andalusia and almost every grove in Jaén. Picked early, it gives an intense oil with green fig, tomato leaf and a bitter finish.",
    region: "Jaén, Andalusia",
    flavour: "Intense and slightly woody, with green fig, tomato leaf and a bitter, lightly peppery finish",
    notes: ["Green fig", "Tomato leaf", "Wood"],
    facts: [
      { label: "Planted area", text: "More than 850,000 ha in Andalusia: 97% of the olive land in Jaén, about 40% in Córdoba and Granada", source: "ioc-picual" },
      { label: "Worldwide", text: "The most planted olive variety in the world, about a fifth of all olive groves", source: "olivaterm" },
      { label: "Ripening", text: "Early; the fruit comes off the tree easily, which suits machine harvesting", source: "ioc-picual" },
      { label: "Tree", text: "Medium vigour, early to bear, high and regular crops", source: "ioc-picual" },
      { label: "Pests and climate", text: "Tolerates cold, salinity and wet soils; highly susceptible to peacock spot and verticillium wilt", source: "ioc-picual" },
    ],
    sections: [
      {
        h2: "Picual has a name as a cooking oil because most of it is picked late",
        blocks: [
          { p: "The Picual most people know is picked ripe, when the fruit gives the most oil. Late-harvest Picual is mild and lower in polyphenols. It works well for cooking." },
          { p: "Picked green, the same variety gives an intense oil. The bitterness deepens; the flavour turns rich and slightly woody." },
        ],
      },
      {
        h2: "Picual is bitter more than peppery",
        blocks: [
          { p: "Most of Picual's polyphenols are bitter compounds related to oleuropein. Oleocanthal, the compound behind the peppery catch, is low: in one Spanish orchard of 44 varieties, Picual had among the least ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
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
    description: "Arbequina, the olive of Catalonia: its mild, buttery oil, its polyphenols from published studies and why hedgerow groves plant it.",
    h1: "Arbequina, the mild olive of Catalonia, planted in hedgerow groves worldwide",
    lead: "Arbequina is an olive variety from Arbeca in Catalonia. Its oil is mild and buttery, with green banana, apple and fresh almond. It has almost no bitterness.",
    region: "Arbeca, Catalonia",
    flavour: "Mild and buttery, with green banana, apple and fresh almond",
    notes: ["Green banana", "Apple", "Fresh almond"],
    facts: [
      { label: "Planted area", text: "The main variety of Catalonia; base of the Les Garrigues and Siurana protected oils", source: "ioc-arbequina" },
      { label: "Tree", text: "Low vigour, early to bear, high and regular crops", source: "ioc-arbequina" },
      { label: "Hedgerows", text: "The main variety of super-high-density hedgerow groves, harvested by machine", source: "diez2016" },
      { label: "Oil", text: "High oil yield; the oil keeps less well than most", source: "ioc-arbequina" },
      { label: "Pests and climate", text: "Resists cold; tolerates salinity and peacock spot; sensitive to the olive fly and verticillium wilt", source: "ioc-arbequina" },
    ],
    sections: [
      {
        h2: "Arbequina is the easiest olive oil to like",
        blocks: [
          { p: "Arbequina is smooth and slightly sweet, with almost no bitterness. Its pepper is a faint tickle. People who think they dislike olive oil often like Arbequina." },
          { p: "The trade-off is polyphenols. In a 2023/24 study in Extremadura, Arbequina oil fell from 323 mg/kg from green olives to 150 mg/kg from ripe ones, below Picual from the same area at every stage ([Martínez-Cañas et al., 2026](https://doi.org/10.3390/foods15040726))." },
        ],
      },
      {
        h2: "Small trees made Arbequina the variety of modern hedgerow groves",
        blocks: [
          { p: "Arbequina trees grow slowly and stay compact, so they can be planted close together in rows that a machine harvests. It is the main variety of these super-high-density groves ([Díez et al., 2016](https://doi.org/10.3389/fpls.2016.01226))." },
          { ul: [
            { k: "Good with", t: "baking, light sautéing, mayonnaise, dishes where the oil should stay in the background." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Hojiblanca Olive Oil: Polyphenols, Flavour And Origin",
    description: "Hojiblanca, the olive of Córdoba and Málaga: its balanced oil, its polyphenols from published studies and its use as a table olive.",
    h1: "Hojiblanca, the all-round olive of Andalusia",
    lead: "Hojiblanca is an olive variety from the provinces of Córdoba and Málaga in Andalusia. By planted area, it is the third variety of Spain. Its oil is balanced, with fresh herbs, green almond and a slightly sweet finish.",
    region: "Córdoba and Málaga, Andalusia",
    flavour: "Balanced, with fresh herbs, green almond and a slightly sweet finish",
    notes: ["Fresh herbs", "Green almond", "Sweetness"],
    facts: [
      { label: "Planted area", text: "More than 265,000 ha: Córdoba 43%, Málaga 30%, Seville 17%, Granada 10%", source: "ioc-hojiblanca" },
      { label: "Name", text: "Hoja blanca, white leaf, after the pale underside of its leaves", source: "olivaterm" },
      { label: "Ripening", text: "Late; the fruit holds firmly to the tree, which makes machine harvesting hard", source: "ioc-hojiblanca" },
      { label: "Table olive", text: "Grown for oil and as a black table olive", source: "ioc-hojiblanca" },
      { label: "Pests and climate", text: "Resists drought, chalky soils and winter cold; susceptible to peacock spot, olive knot and verticillium wilt", source: "ioc-hojiblanca" },
    ],
    sections: [
      {
        h2: "Hojiblanca does most kitchen jobs well",
        blocks: [
          { p: "Hojiblanca oil is herby and lightly fruity, with a touch of sweetness and a gentle peppery finish. It sits between the mild Arbequina and the intense Picual." },
          { ul: [
            { k: "Raw", t: "salads, tomatoes, bread." },
            { k: "Cooked", t: "vegetables, fish, meat, baking." },
          ] },
        ],
      },
      {
        h2: "Hojiblanca carries more polyphenols than Arbequina",
        blocks: [
          { p: "In oils from the same mills near Estepa over two harvests, Hojiblanca measured 367–405 mg/kg of polyphenols against 222–231 mg/kg for Arbequina ([Borges et al., 2019](https://doi.org/10.3390/antiox8070217))." },
        ],
      },
    ],
  },

  chetoui: {
    title: "Chétoui Olive Oil: Polyphenols, Flavour And Origin",
    description: "Chétoui, the olive of northern Tunisia: its intense, bitter oil and its polyphenols from published studies.",
    h1: "Chétoui, the bitter olive of northern Tunisia",
    lead: "Chétoui is an olive variety from Manouba in northern Tunisia and the country's second oil variety after Chemlali. Its oil is bitter, peppery and herbaceous, with green herbs and wild rocket.",
    region: "Northern Tunisia",
    flavour: "Bitter, peppery and herbaceous, with fresh green herbs and wild rocket",
    notes: ["Green herbs", "Wild rocket", "Pepper"],
    facts: [
      { label: "Origin", text: "Manouba, north of Tunis", source: "ioc-chetoui" },
      { label: "Planted area", text: "About 12% of Tunisia's olive land and 30% of its olive trees; Tunisia's second oil variety", source: "ioc-chetoui" },
      { label: "Ripening", text: "Medium", source: "ioc-chetoui" },
      { label: "Climate", text: "Suited to the cold winters of the north; crops poorly in the hot centre and south", source: "ioc-chetoui" },
      { label: "Pests", text: "Extremely susceptible to verticillium wilt", source: "ioc-chetoui" },
    ],
    sections: [
      {
        h2: "Chétoui gives one of the most bitter oils of the Mediterranean",
        blocks: [
          { p: "Bitterness in olive oil comes mainly from compounds related to oleuropein. Grown in one Spanish orchard next to 43 other varieties, Chétoui made the most of them of all 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "In a Tunisian study of local and imported varieties, Chétoui from Zaghouan held the most polyphenols, 446 mg/kg, ahead of Koroneiki at 403 mg/kg. Chétoui from Béja held 398 mg/kg ([Dabbou et al., 2009](https://doi.org/10.1002/jsfa.3588))." },
          { ul: [
            { k: "Finishing", t: "grilled meat, couscous, chickpeas, bitter greens." },
          ] },
        ],
      },
      {
        h2: "Most Tunisian oil is sold in bulk without its variety",
        blocks: [
          { p: "Tunisia is one of the world's largest olive oil producers. Much of its oil leaves the country in bulk, to be blended and bottled elsewhere. The variety rarely reaches the label, so single-variety Chétoui is uncommon in European shops." },
        ],
      },
    ],
  },

  galega: {
    title: "Galega Olive Oil: Flavour And Origin",
    description: "Galega, the traditional olive of Portugal: its mild, sweet oil, where it grows and why it is becoming rarer.",
    h1: "Galega, the traditional olive of Portugal",
    lead: "Galega is the traditional olive variety of Portugal, with about 60% of the country's olive trees. Five of Portugal's six protected oils list it among their varieties. Its oil is mild and sweet, with ripe apple and fresh almond.",
    region: "Centre and south",
    flavour: "Mild and fruity, with ripe apple, fresh almond and a gentle sweetness",
    notes: ["Ripe apple", "Fresh almond", "Sweetness"],
    facts: [
      { label: "Share", text: "About 60% of Portugal's olive trees; linked to 5 of the country's 6 protected oils", source: "sales2020" },
      { label: "Ripening", text: "Early, among the earliest Portuguese varieties", source: "sales2020" },
      { label: "Oil yield", text: "Low, below 18% of the fruit's weight", source: "sales2020" },
      { label: "Pests and climate", text: "Resists drought; highly sensitive to anthracnose, olive knot and the olive fly", source: "sales2020" },
      { label: "Table olive", text: "Grown for oil and for table olives", source: "ioc-galega" },
    ],
    sections: [
      {
        h2: "Galega gives a soft, sweet oil",
        blocks: [
          { p: "Galega oil is smooth and fruity, with a gentle bitterness and a quiet pepper. It belongs to Portuguese food: grilled fish, salt cod, potatoes, vegetables." },
          { p: "No study we found gives a polyphenol range for Galega. In oils from Castelo Branco, its phenols were highest from olives picked early and fell as the fruit ripened ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
        ],
      },
      {
        h2: "New Portuguese groves plant other varieties, so Galega is becoming rarer",
        blocks: [
          { p: "Galega trees in traditional, unirrigated groves give 3 to 5 tonnes of olives per hectare. High-density groves of imported varieties such as [Arbequina](/varieties/arbequina) give 8 to 13, so most new plantings use those ([Sales et al., 2020](https://doi.org/10.3390/agronomy10101467))." },
        ],
      },
    ],
  },
};
