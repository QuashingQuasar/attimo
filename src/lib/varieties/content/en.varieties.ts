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
          { p: "Extra virgin Galega oils from Beira Baixa, picked before full ripeness, held 352 to 681 mg/kg of polyphenols ([Peres et al., 2024](https://doi.org/10.3390/foods13111734)). In oils from Castelo Branco, its phenols were highest from olives picked early and fell as the fruit ripened ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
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

  bjelica: {
    "title": "Istarska Bjelica Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Istarska Bjelica, the cold-hardy olive of Istria: its bitter, peppery oil, its polyphenols and the protected oil that requires it.",
    "h1": "Istarska Bjelica, the cold-hardy olive of Istria",
    "lead": "Istarska Bjelica is the main olive variety of Istria, the peninsula shared by Croatia and Slovenia. It grows near the northern edge of olive country and stands cold better than most varieties. Its oil smells of fresh olives and cut grass, with a bitter taste and a peppery finish.",
    "region": "Istria",
    "flavour": "Fresh green olive and cut grass, with a bitter taste and a peppery finish",
    "notes": [
      "Cut grass",
      "Green tomato",
      "Artichoke"
    ],
    "facts": [
      {
        "label": "Origin",
        "text": "Istria; by tradition from Dolina, near Trieste",
        "source": "ioc-bjelica"
      },
      {
        "label": "Share",
        "text": "About 70% of Slovenia's olive plantings",
        "source": "govsi"
      },
      {
        "label": "Ripening",
        "text": "Late; now picked from mid-October",
        "source": "ioc-bjelica"
      },
      {
        "label": "Climate",
        "text": "Stands cold well",
        "source": "ioc-bjelica"
      },
      {
        "label": "Pests",
        "text": "Very sensitive to the olive fruit fly",
        "source": "ioc-bjelica"
      }
    ],
    "sections": [
      {
        "h2": "Slovenian Istria oil must be at least 30% Istarska Bjelica",
        "blocks": [
          {
            "p": "The protected oil of Slovenian Istria must contain at least 30% Istrska belica, as the variety is called in Slovenia. The rules give the reason: its oils carry far more polyphenols than the other local varieties ([Slovenian Istria PDO, 2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014XC0614(01)))."
          },
          {
            "p": "Picked on the same October day in Istria, its oil held 642 mg/kg of polyphenols. [Leccino](/varieties/leccino) from the same harvest held 200 mg/kg ([Koprivnjak et al., 2012](https://hrcak.srce.hr/file/124878))."
          },
          {
            "ul": [
              {
                "k": "Finishing",
                "t": "grilled fish, beans, bitter greens, raw vegetables."
              }
            ]
          }
        ]
      },
      {
        "h2": "Istarska Bjelica spread across Istria after the frost of 1956",
        "blocks": [
          {
            "p": "After the hard frost of 1956, Istarska Bjelica spread fast across Istria because it stands low temperatures well ([IOC catalogue](https://worldolivecatalogue.internationaloliveoil.org/en/variety/slovenia/istarska-bjelica)). Climate change has since moved its harvest from mid-November to mid-October."
          }
        ]
      }
    ]
  },

  oblica: {
    "title": "Oblica Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Oblica, Croatia's main olive: its fruity oil with notes of banana and tomato, its polyphenols and the islands of Brač and Šolta.",
    "h1": "Oblica, the main olive of Croatia",
    "lead": "Oblica is Croatia's most planted olive variety, grown in 60 to 75% of the country's olive groves. It comes from central Dalmatia and its islands. Its oil is fruity, with banana, tomato and green apple. Its bitterness is balanced.",
    "region": "Central Dalmatia",
    "flavour": "Fruity, with banana, tomato and green apple; balanced bitterness and pepper",
    "notes": [
      "Banana",
      "Tomato",
      "Green apple"
    ],
    "facts": [
      {
        "label": "Share",
        "text": "60–75% of Croatia's olive groves",
        "source": "ioc-oblica"
      },
      {
        "label": "Ripening",
        "text": "Early; picked from late September",
        "source": "pdo-brac"
      },
      {
        "label": "Fruit",
        "text": "About 5 g, used for oil and table olives",
        "source": "zanetic2021"
      },
      {
        "label": "Pollination",
        "text": "Cannot pollinate itself",
        "source": "vuletin2021"
      },
      {
        "label": "Climate",
        "text": "Tolerates drought; sensitive to spring cold",
        "source": "ioc-oblica"
      }
    ],
    "sections": [
      {
        "h2": "Oblica oil smells of banana, tomato and green apple",
        "blocks": [
          {
            "p": "In a comparison of four Dalmatian single-variety oils, only Oblica smelled of banana, alongside tomato and apple. It was also the least astringent ([Žanetić et al., 2021](https://doi.org/10.3390/plants10101995))."
          },
          {
            "p": "Its polyphenols depend on where and when the olives are picked. Over three harvests in Dalmatia, oils ran from 185 to 760 mg/kg. Groves inland gave about twice as much as groves on the coast, where the figure fell by half as the fruit ripened ([Jukić Špika et al., 2021](https://doi.org/10.3390/antiox10050689))."
          }
        ]
      },
      {
        "h2": "Šolta growers graft a second variety onto Oblica trees",
        "blocks": [
          {
            "p": "Oblica cannot set fruit with its own pollen: in a Dalmatian orchard, none of its seeds came from self-pollination ([Vuletin Selak et al., 2021](https://doi.org/10.3390/plants10112356))."
          },
          {
            "p": "On the island of Šolta, growers graft a branch of Levantinka onto Oblica trees. The grafted branch improves the tree's fertility and its yield ([Šolta PDO, 2016](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52016XC0602%2802%29))."
          }
        ]
      }
    ]
  },

  memecik: {
    "title": "Memecik Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Memecik, the olive of Türkiye's Aegean coast: its intense oil, why its polyphenols depend on the harvest date, and its table olives.",
    "h1": "Memecik, the olive of Türkiye's Aegean coast",
    "lead": "Memecik is the main olive variety of the south Aegean coast of Türkiye, around Aydın, İzmir and Muğla. It makes up about 19% of the country's olive trees. Its early-harvest oil is intense: green almond, green apple and cut grass, with strong bitterness and pepper.",
    "region": "Aydın and Muğla",
    "flavour": "Green almond, green apple and cut grass, with pronounced bitterness and pepper",
    "notes": [
      "Green almond",
      "Green apple",
      "Cut grass"
    ],
    "facts": [
      {
        "label": "Origin",
        "text": "Muğla province",
        "source": "ioc-memecik"
      },
      {
        "label": "Share",
        "text": "About 19% of Türkiye's olive trees",
        "source": "ioc-memecik"
      },
      {
        "label": "Ripening",
        "text": "The fruit matures from mid-November to mid-December",
        "source": "ioc-memecik"
      },
      {
        "label": "Climate",
        "text": "Highly drought-tolerant; suited to unirrigated groves",
        "source": "ioc-memecik"
      },
      {
        "label": "Table olive",
        "text": "Protected as Aydın Memecik olives, sold green, pink and black",
        "source": "pdo-aydin-table"
      }
    ],
    "sections": [
      {
        "h2": "Memecik's polyphenols fall by over 90% between October and January",
        "blocks": [
          {
            "p": "In a grove near İzmir, oil from green Memecik olives picked in mid-October held 615 mg/kg of polyphenols. Oil from the same trees in January, from fully ripe fruit, held 53 mg/kg. Its bitterness fell with them ([Yemişçioğlu et al., 2016](https://doi.org/10.15237/gida.GD16028))."
          },
          {
            "p": "The protected oils of Milas and Aydın are made from Memecik alone, or at least 95% of it ([Milas PDO, 2020](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2020.270.01.0007.01.ENG))."
          }
        ]
      },
      {
        "h2": "Memecik is named after the small point on its fruit",
        "blocks": [
          {
            "p": "Memecik takes its name from the small, nipple-like point at the tip of the fruit, the trait that sets it apart from other varieties ([Aydın Memecik table olive PDO, 2024](https://eur-lex.europa.eu/eli/C/2024/6963))."
          },
          {
            "p": "Its other names include Aşı Yeli, Tekir and Yağlık. Yağlık means oily and is also used for other Turkish varieties."
          }
        ]
      }
    ]
  },

  cornicabra: {
    "title": "Cornicabra Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Cornicabra, the olive of central Spain: its almond-scented, bitter oil and one of the highest polyphenol levels of any variety.",
    "h1": "Cornicabra, the olive of central Spain",
    "lead": "Cornicabra is the main olive variety of Castilla-La Mancha, around Toledo and Ciudad Real. It is Spain's fourth most planted variety, on 225,799 ha. Its oil is fruity, with almond and green herbs. It ends on a bitter note.",
    "region": "Toledo and Ciudad Real",
    "flavour": "Medium to intense fruit, with almond and green herbs and a bitter finish",
    "notes": [
      "Almond",
      "Green herbs",
      "Bitter finish"
    ],
    "facts": [
      {
        "label": "Origin",
        "text": "Mora, in the province of Toledo",
        "source": "pdo-montes-de-toledo"
      },
      {
        "label": "Planted area",
        "text": "225,799 ha, 8% of Spain's olive groves (2024)",
        "source": "esyrce2024"
      },
      {
        "label": "Ripening",
        "text": "Late",
        "source": "ioc-cornicabra"
      },
      {
        "label": "Climate",
        "text": "Tolerates drought, frost and poor soils",
        "source": "ioc-cornicabra"
      },
      {
        "label": "Pests",
        "text": "Extremely susceptible to verticillium wilt",
        "source": "ioc-verticillium"
      }
    ],
    "sections": [
      {
        "h2": "Cornicabra made the second-most polyphenols of 44 varieties grown side by side",
        "blocks": [
          {
            "p": "In an orchard in Córdoba where 44 varieties grew under the same conditions, Cornicabra oil held the second-highest polyphenols over three harvests ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))."
          },
          {
            "p": "In a Moroccan orchard of 13 varieties, it held the most of the polyphenols behind bitterness and pepper in both seasons ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))."
          },
          {
            "ul": [
              {
                "k": "Finishing",
                "t": "roast lamb, game, pulses, tomato salads."
              }
            ]
          }
        ]
      },
      {
        "h2": "Montes de Toledo oil is Cornicabra alone",
        "blocks": [
          {
            "p": "The protected oil of Montes de Toledo may only be made from Cornicabra. In 1977 the variety covered 99.6% of the olive groves of Toledo province ([Montes de Toledo PDO](https://www.mapa.gob.es/images/es/aceite_montes_toledo_2015_09_24_tcm30-211476.pdf))."
          },
          {
            "p": "Its name means goat's horn, after the curved, horn-shaped fruit."
          }
        ]
      }
    ]
  },

  arbosana: {
    "title": "Arbosana Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Arbosana, the Catalan olive of hedgerow groves: its polyphenols, why it is planted beside Arbequina, and its parents.",
    "h1": "Arbosana, the hedgerow olive from Catalonia",
    "lead": "Arbosana is an olive variety from Penedès in Catalonia. It is a small tree that bears early and every year. Growers plant it in hedgerow groves, close-set rows picked by machine, in Spain, California and beyond.",
    "region": "Penedès, Catalonia",
    "flavour": "",
    "notes": [],
    "facts": [
      {
        "label": "Origin",
        "text": "Penedès, Catalonia",
        "source": "ioc-arbosana"
      },
      {
        "label": "Planted area",
        "text": "16,681 ha in Spain (2024)",
        "source": "esyrce2024"
      },
      {
        "label": "Ripening",
        "text": "Late",
        "source": "ioc-arbosana"
      },
      {
        "label": "Tree",
        "text": "Small and dense; bears very early, heavily and every year",
        "source": "ioc-arbosana"
      },
      {
        "label": "Pests",
        "text": "Highly resistant to peacock spot",
        "source": "ioc-peacock"
      }
    ],
    "sections": [
      {
        "h2": "Arbosana is planted with Arbequina in hedgerow groves",
        "blocks": [
          {
            "p": "Arbequina and Arbosana are the two traditional varieties most planted in hedgerow groves ([IOC catalogue](https://worldolivecatalogue.internationaloliveoil.org/en/document/module-2-variability/cultivar-suitability-different-olive-growing-systems)). The two belong to opposite pollination groups, so they pollinate each other ([Mariotti et al., 2021](https://doi.org/10.1111/eva.13175))."
          },
          {
            "p": "[Arbequina](/varieties/arbequina) is also Arbosana's mother. Its father is probably Vaneta, a local variety from the same area ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))."
          }
        ]
      },
      {
        "h2": "Arbosana oil holds the most polyphenols when picked early",
        "blocks": [
          {
            "p": "In a Californian hedgerow grove, Arbosana oil held up to 420 mg/kg of polyphenols at the earliest harvests and about 110 mg/kg by early December ([Polari et al., 2021](https://doi.org/10.3390/agronomy11020313))."
          },
          {
            "p": "In the Córdoba orchard of 44 varieties, all picked at the same ripeness, it ranked 41st ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))."
          }
        ]
      }
    ]
  },

  "picholine-marocaine": {
    "title": "Picholine Marocaine Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Picholine marocaine, the olive of most of Morocco's groves: its oil, its table olives and how it differs from French Picholine.",
    "h1": "Picholine marocaine, the olive of Morocco",
    "lead": "Picholine marocaine is Morocco's main olive variety, on most of the country's olive trees. It grows from the mountains to the dry south and gives both oil and table olives. Its oil is medium fruity and balanced, with tomato and cardoon.",
    "region": "Across Morocco",
    "flavour": "Medium fruity and balanced, with tomato and cardoon and a smooth texture",
    "notes": [
      "Tomato",
      "Cardoon",
      "Smooth texture"
    ],
    "facts": [
      {
        "label": "Share",
        "text": "About 80% of Morocco's olive groves by the IOC catalogue; over 96% of its trees by the IOC's 2012 review",
        "source": "ioc-picholine-marocaine"
      },
      {
        "label": "Climate",
        "text": "Tolerates drought and heat",
        "source": "ioc-drought"
      },
      {
        "label": "Table olive",
        "text": "Used green, turning and black",
        "source": "ioc-picholine-marocaine"
      },
      {
        "label": "Pollination",
        "text": "Sheds plenty of pollen; a good pollinator",
        "source": "ioc-picholine-marocaine"
      },
      {
        "label": "Pests",
        "text": "Highly susceptible to peacock spot",
        "source": "ioc-peacock"
      }
    ],
    "sections": [
      {
        "h2": "Picholine marocaine and French Picholine are different varieties",
        "blocks": [
          {
            "p": "Picholine marocaine shares its name with [Picholine](/varieties/picholine) from Languedoc, in France. DNA tells the two apart; they also sit in opposite pollination groups ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))."
          },
          {
            "p": "A 2026 DNA study names its parents as two Andalusian varieties, Gordal Sevillana and Lechín de Granada. [Cornicabra](/varieties/cornicabra) has the same two parents ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))."
          }
        ]
      },
      {
        "h2": "Ouezzane oil is Picholine marocaine alone",
        "blocks": [
          {
            "p": "The protected oil of Ouezzane, in northern Morocco, may only be made from Picholine marocaine. It must hold at least 200 mg/kg of polyphenols ([Ouezzane IG, 2013](https://www.wipo.int/wipolex/fr/text/580719))."
          },
          {
            "p": "Its oil stays fluid down to −12 °C ([IOC catalogue](https://worldolivecatalogue.internationaloliveoil.org/en/variety/marocco/picholine-marocaine))."
          }
        ]
      }
    ]
  },

  cobrancosa: {
    "title": "Cobrançosa Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Cobrançosa, the olive of Trás-os-Montes: its green, peppery oil and its polyphenols, among the highest of Portugal's varieties.",
    "h1": "Cobrançosa, the olive of northern Portugal",
    "lead": "Cobrançosa is an olive variety from Trás-os-Montes in north-east Portugal, now grown across the country. Its oil is green and fruity, with tomato, cabbage and green apple. Its bitterness is medium and its pepper clear.",
    "region": "Trás-os-Montes",
    "flavour": "Green fruit with tomato, cabbage and green apple; medium bitterness and pepper",
    "notes": [
      "Tomato",
      "Cabbage",
      "Green apple"
    ],
    "facts": [
      {
        "label": "Origin",
        "text": "Trás-os-Montes, north-east Portugal",
        "source": "oliveira2025"
      },
      {
        "label": "Ripening",
        "text": "Medium; about two weeks after Galega",
        "source": "ferro2020"
      },
      {
        "label": "Oil yield",
        "text": "18–22% of the fruit's weight",
        "source": "oliveira2025"
      },
      {
        "label": "Climate",
        "text": "Tolerates heat and cold; sensitive to drought and salt",
        "source": "ioc-portugal2012"
      },
      {
        "label": "Tree",
        "text": "Crops heavily and pollinates itself",
        "source": "ioc-portugal2012"
      }
    ],
    "sections": [
      {
        "h2": "Cobrançosa had the most polyphenols of 7 Portuguese varieties",
        "blocks": [
          {
            "p": "In lab-milled oils from Trás-os-Montes and Beira Interior, Cobrançosa held about 700 mg/kg of polyphenols, the most of 7 Portuguese varieties tested. It also had the strongest green fruit ([Oliveira, MSc thesis](https://bibliotecadigital.ipb.pt/server/api/core/bitstreams/a21d25a6-b9a7-4391-9f06-b4620226fd8d/content))."
          },
          {
            "ul": [
              {
                "k": "Finishing",
                "t": "grilled fish, salt cod, tomato salads, greens."
              }
            ]
          }
        ]
      },
      {
        "h2": "Cobrançosa is blended with Galega in Portugal's protected oils",
        "blocks": [
          {
            "p": "Ribatejo oil must be at least 55% [Galega](/varieties/galega), with at most 45% Cobrançosa ([Ribatejo PDO](https://tradicional.dgadr.gov.pt/images/prod_imagens/azeites/docs/ce_az_ribatejo.pdf))."
          },
          {
            "p": "On one Alentejo farm, Cobrançosa was picked two weeks after Galega, with fruit nearly twice the size ([Ferro et al., 2020](https://doi.org/10.3390/app10113930))."
          }
        ]
      }
    ]
  },

  chemlali: {
    "title": "Chemlali Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Chemlali, the olive of Sfax and most of Tunisia: its mild oil, its tiny fruit and the olive forest of Sfax.",
    "h1": "Chemlali, the olive of Sfax",
    "lead": "Chemlali is Tunisia's main olive variety, on 56% of its olive land. It comes from Sfax. It grows across central and southern Tunisia, where it stands drought, heat and salt. Its fruit weighs about 1 g. Its oil is fruity and mild, with green almond.",
    "region": "Sfax, central Tunisia",
    "flavour": "Fruity and mild, with green almond and sometimes tomato",
    "notes": [
      "Green almond",
      "Tomato"
    ],
    "facts": [
      {
        "label": "Share",
        "text": "56% of Tunisia's olive land and 69% of its olive trees",
        "source": "ioc-chemlali"
      },
      {
        "label": "Ripening",
        "text": "Early; picked from October",
        "source": "ioc-chemlali"
      },
      {
        "label": "Fruit",
        "text": "About 1 g, among the smallest of any variety",
        "source": "zarrouk2009"
      },
      {
        "label": "Climate",
        "text": "Tolerates drought, heat and salt",
        "source": "ioc-chemlali"
      },
      {
        "label": "Pests",
        "text": "Extremely susceptible to verticillium wilt",
        "source": "ioc-chemlali"
      }
    ],
    "sections": [
      {
        "h2": "Chemlali grows in the olive forest of Sfax, 17 trees per hectare",
        "blocks": [
          {
            "p": "Around Sfax, Chemlali trees grow without irrigation 24 m apart, about 17 trees per hectare. This planting is known as the olive forest of Sfax ([IOC catalogue](https://worldolivecatalogue.internationaloliveoil.org/en/variety/tunisia/chemlali-sfax))."
          },
          {
            "p": "The variety is a parent of other varieties: a 2026 DNA study names it as a parent of Israel's Barnea and of six Egyptian varieties ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))."
          }
        ]
      },
      {
        "h2": "Chemlali oil from an October harvest held 730 to 890 mg/kg of polyphenols",
        "blocks": [
          {
            "p": "In one orchard in central Tunisia, picked in October, Chemlali oil held 730 to 890 mg/kg of polyphenols ([Guerfel et al., 2012](https://doi.org/10.3989/gya.010712))."
          },
          {
            "p": "The protected oil of Monastir, on Tunisia's east coast, must be at least 98% Chemlali ([Monastir IP, 2010](https://faolex.fao.org/docs/pdf/tun107155.pdf))."
          }
        ]
      }
    ]
  },

  tsounati: {
    "title": "Tsounati Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Tsounati, the mountain olive of western Crete: its late harvest, its cold hardiness and its oil.",
    "h1": "Tsounati, the mountain olive of Crete",
    "lead": "Tsounati is an olive variety of western Crete and the southern Peloponnese, also called Mastoidis and, in Laconia, Athinolia. It stands cold, so in Crete it grows higher up than Koroneiki. Its olives are picked late, from the end of December.",
    "region": "Western Crete",
    "flavour": "Fruity, with a fruity olive aroma and mild bitterness and pepper",
    "notes": [],
    "facts": [
      {
        "label": "Share",
        "text": "15–20% of Greece's olive groves, by the IOC's estimate",
        "source": "ioc-tsounati"
      },
      {
        "label": "Ripening",
        "text": "Late; picked from late December, in the mountains until April",
        "source": "pdo-selino"
      },
      {
        "label": "Climate",
        "text": "Stands cold; sensitive to heat",
        "source": "ioc-tsounati"
      },
      {
        "label": "Table olive",
        "text": "Used green and as salted black olives",
        "source": "ioc-tsounati"
      },
      {
        "label": "Pests",
        "text": "Extremely susceptible to verticillium wilt",
        "source": "ioc-verticillium"
      }
    ],
    "sections": [
      {
        "h2": "Tsounati grows above 500 m in Crete, where Koroneiki stops",
        "blocks": [
          {
            "p": "In Selino, in western Crete, [Koroneiki](/varieties/koroneiki) is grown up to about 500 m. Higher up, growers plant Tsounati because it stands the cold ([Selino PDO, 2009](http://publications.europa.eu/resource/cellar/13d6b292-61d7-4be1-9705-7de5fff4f52e))."
          },
          {
            "p": "Its harvest starts at the end of December, pauses in the coldest weeks and ends in April. Selino's protected oil is at least 60% Tsounati with at most 40% Koroneiki."
          }
        ]
      },
      {
        "h2": "Greek oils sold as Athinolia carry more polyphenols than Koroneiki on average",
        "blocks": [
          {
            "p": "Measured by NMR, a method that counts specific polyphenols, Greek oils sold as Athinolia averaged 585 mg/kg. Koroneiki oils averaged 434 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115))."
          },
          {
            "p": "The IOC's entry for Tsounati notes that Crete has many olive trees thousands of years old that still bear fruit ([IOC catalogue](https://worldolivecatalogue.internationaloliveoil.org/en/variety/greece/tsounati))."
          }
        ]
      }
    ]
  },

  taggiasca: {
    "title": "Taggiasca Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Taggiasca, the olive of Liguria: its mild almond oil, its polyphenols from published studies and the DNA it shares with Frantoio.",
    "h1": "Taggiasca, the olive of Liguria",
    "lead": "Taggiasca is the main olive variety of western Liguria, the coast between Savona and the French border. It gives both oil and table olives. Its oil tastes of fresh almond, with a little grass and artichoke. Its bitterness and pepper are light.",
    "region": "Western Liguria",
    "flavour": "Fresh almond, with a little grass and artichoke; light bitterness and pepper",
    "notes": [
      "Fresh almond",
      "Grass",
      "Artichoke"
    ],
    "facts": [
      { "label": "Share", "text": "About 90% of the olive trees in the province of Imperia", "source": "rellini2022" },
      { "label": "Ripening", "text": "Late and slow; picked from November to February", "source": "italia-taggiasca" },
      { "label": "Tree", "text": "High, regular crops; partly pollinates itself", "source": "oleadb-taggiasca" },
      { "label": "Climate", "text": "Susceptible to frost", "source": "pgi-taggiasche" },
      { "label": "Pests", "text": "Susceptible to the olive fruit fly, peacock spot and olive knot", "source": "liguria2006" }
    ],
    "sections": [
      {
        "h2": "Almost all Riviera Ligure oil comes from Taggiasca",
        "blocks": [
          { "p": "Riviera Ligure is the protected oil of Liguria. In an average year, almost all of it is pressed from Taggiasca ([Riviera Ligure PDO, 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2023.078.01.0014.01.ENG)). Growers there traditionally keep picking until late in the season, which makes the oil milder." },
          { "ul": [
            { "k": "Raw", "t": "pesto, salads, steamed fish." },
            { "k": "Cooking and baking", "t": "vegetables, marinades, cakes." }
          ] }
        ]
      },
      {
        "h2": "Taggiasca and Frantoio share the same DNA",
        "blocks": [
          { "p": "2 DNA studies of Italian olives could not tell Taggiasca from [Frantoio](/varieties/frantoio), the main oil olive of Tuscany ([Mousavi et al., 2017](https://doi.org/10.3389/fpls.2017.01283); [D’Agostino et al., 2018](https://doi.org/10.1038/s41598-018-34207-y)). In Liguria the olive is named after the town of Taggia, where Benedictine monks planted the first trees in the 10th century ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." }
        ]
      },
      {
        "h2": "Taggiasca table olives have had their own protected name since 2025",
        "blocks": [
          { "p": "Olive taggiasche liguri are Taggiasca olives grown in Liguria and cured in brine for at least 45 days. They taste sweet with a slight bitterness, and the flesh comes off the stone easily ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." }
        ]
      }
    ]
  },
  carolea: {
    "title": "Carolea Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Carolea, the main olive of Calabria: its grassy oil, its table olives and the Lametia oil made almost entirely from it.",
    "h1": "Carolea, the olive of Calabria",
    "lead": "Carolea is the main olive variety of Calabria, on more than 50,000 ha, mostly around Catanzaro. It gives both oil and table olives. Its oil is medium fruity and grassy, with artichoke and fresh almond. Its bitterness and pepper are gentle.",
    "region": "Lamezia plain, Calabria",
    "flavour": "Grassy, with artichoke and fresh almond; gentle bitterness and pepper",
    "notes": [
      "Grass",
      "Artichoke",
      "Fresh almond"
    ],
    "facts": [
      {
        "label": "Planted area",
        "text": "More than 50,000 ha",
        "source": "ioc-carolea"
      },
      {
        "label": "Ripening",
        "text": "Late; picked in November and December",
        "source": "pdo-lametia"
      },
      {
        "label": "Oil yield",
        "text": "18–22% of the fruit's weight",
        "source": "ioc-carolea"
      },
      {
        "label": "Climate",
        "text": "Tolerates cold and drought",
        "source": "ioc-carolea"
      },
      {
        "label": "Pests",
        "text": "Susceptible to the olive fruit fly",
        "source": "ioc-carolea"
      }
    ],
    "sections": [
      {
        "h2": "Lametia oil must be at least 90% Carolea",
        "blocks": [
          {
            "p": "The protected oil of Lametia, from the plain around Lamezia Terme, must be at least 90% Carolea. The rest comes from trees planted among the Carolea to pollinate it ([Lametia PDO, 2026](https://www.gazzettaufficiale.it/eli/gu/2026/07/30/175/sg/pdf))."
          },
          {
            "p": "The same rules say the variety was born near Nicastro, now part of Lamezia Terme. That is the source of another of its names, Nicastrese."
          }
        ]
      },
      {
        "h2": "Carolea's polyphenols are highest early in the season",
        "blocks": [
          {
            "p": "Calabrian Carolea oil from a November harvest held 716 mg/kg of polyphenols. The December harvest gave 450 mg/kg ([Piscopo et al., 2018](https://doi.org/10.9755/ejfa.2018.v30.i7.1739))."
          },
          {
            "p": "Commercial Carolea oils in the Italian database of single-variety oils ran from 218 to 393 mg/kg ([Olimono](https://www.olimonovarietali.it/database/monovarietale?id=CAROLEA))."
          }
        ]
      }
    ]
  },

  maurino: {
    "title": "Maurino Olive Oil: Polyphenols, Flavour And Origin",
    "description": "Maurino, the Tuscan pollinator: why it is planted among Frantoio, Leccino and Moraiolo, its oil and its polyphenols.",
    "h1": "Maurino, the pollinator of Tuscany",
    "lead": "Maurino is an olive variety of Tuscany, one of the region's five most planted. Growers plant it among Frantoio, Leccino and Moraiolo because it pollinates all three. Its oil is green and fruity, with fresh almond, grass and artichoke. Its bitterness and pepper are medium.",
    "region": "Tuscany",
    "flavour": "Green fruit with fresh almond, grass and artichoke; medium bitterness and pepper",
    "notes": [
      "Fresh almond",
      "Grass",
      "Artichoke"
    ],
    "facts": [
      {
        "label": "Ripening",
        "text": "Early",
        "source": "ioc-maurino"
      },
      {
        "label": "Oil yield",
        "text": "Low, 13–16% of the fruit's weight",
        "source": "ioc-maurino"
      },
      {
        "label": "Tree",
        "text": "Low vigour; bears early, heavily and every year",
        "source": "ioc-maurino"
      },
      {
        "label": "Pollination",
        "text": "Needs other varieties; pollinates Frantoio, Leccino and Moraiolo",
        "source": "saumitou2017"
      },
      {
        "label": "Pests",
        "text": "Resists peacock spot and olive knot",
        "source": "ioc-maurino"
      }
    ],
    "sections": [
      {
        "h2": "Maurino pollinates Frantoio, Leccino and Moraiolo",
        "blocks": [
          {
            "p": "Olive varieties fall into two pollination groups: a flower sets fruit only with pollen from the other group. [Frantoio](/varieties/frantoio), [Leccino](/varieties/leccino) and [Moraiolo](/varieties/moraiolo) all belong to the first group. Maurino belongs to the second, so it can pollinate all three ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))."
          },
          {
            "p": "The IOC lists it first among the pollinators of Moraiolo and of Leccino ([IOC, 2012](https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf))."
          }
        ]
      },
      {
        "h2": "Maurino is one of the few old Italian varieties suited to hedgerow groves",
        "blocks": [
          {
            "p": "Maurino bears early and gives a crop every year on a low-vigour tree. In a hedgerow grove in Umbria, planted at about 1,480 trees per hectare, it gave more olives per tree in its fourth year than Leccino and [Arbequina](/varieties/arbequina) ([Proietti et al., 2015](https://doi.org/10.1590/0103-9016-2014-0037))."
          }
        ]
      }
    ]
  },
};
