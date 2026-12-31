// Per-variety French text for the olive variety atlas, translated from
// en.varieties.ts (round 10, 21 Dec 2026). Facts name their source (keys of
// SOURCES in ../data.ts). ATTIMO lab values in prose change every harvest: see
// ~/brain/Attimo/content-update-register.md.
import type { VarietyContent } from "../types";

export const varieties: VarietyContent["varieties"] = {
  coratina: {
    title: "Huile d'olive Coratina : polyphénols, goût et origine",
    description: "La Coratina, l'olive des Pouilles : son goût, sa fourchette de polyphénols selon des études publiées et toutes les huiles de Coratina de l'Index des polyphénols avec leurs chiffres d'analyse.",
    h1: "Coratina, l'olive amère et piquante des Pouilles",
    lead: "La Coratina est une variété d'olive du plateau des Murges, dans les Pouilles, au sud de l'Italie. Son huile compte parmi les plus amères et les plus piquantes de toutes les variétés, car elle contient plus de polyphénols que la plupart : dans la base de données nationale italienne des huiles monovariétales, la Coratina a la moyenne la plus élevée des variétés italiennes de cet atlas.",
    region: "Plateau des Murges, Pouilles",
    flavour: "Amère et piquante, avec de la tomate verte, de l'artichaut et de l'herbe fraîchement coupée",
    notes: ["Tomate verte", "Artichaut", "Herbe fraîchement coupée"],
    facts: [
      { label: "Surface plantée", text: "Environ 70 000 ha dans les Pouilles, pour la plupart dans la province de Bari", source: "ioc-coratina" },
      { label: "Maturation", text: "Tardive, étalée sur plusieurs semaines", source: "ioc-coratina" },
      { label: "Rendement en huile", text: "20–23 % du poids du fruit, selon le moment de la récolte", source: "ioc-coratina" },
      { label: "Arbre", text: "Vigueur faible à moyenne, faible autofertilité", source: "ioc-coratina" },
      { label: "Maladies, ravageurs et climat", text: "Tolère le froid ; fortement sensible à la mouche de l'olive", source: "ioc-coratina" },
      { label: "Autres noms", text: "Cima di Corato, Racemo, Racioppa", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "La Coratina doit son amertume et son piquant à ses polyphénols",
        blocks: [
          { p: "La Coratina tire son nom de Corato, une ville du plateau des Murges au nord-ouest de Bari. Son huile a des notes de tomate verte, d'artichaut et d'herbe fraîchement coupée, avec une forte amertume et un piquant au fond de la gorge." },
          { p: "Les deux sensations viennent des polyphénols. L'oléocanthal provoque le picotement dans la gorge. L'oléacéine et des composés apparentés donnent l'amertume." },
          { p: "Cultivée côte à côte avec d'autres variétés dans un même verger espagnol pendant trois saisons, la Coratina a produit plus de polyphénols que la [Koroneiki](/fr/varietes-olives/koroneiki), la [Chétoui](/fr/varietes-olives/chetoui), le [Frantoio](/fr/varietes-olives/frantoio), l'[Arbequina](/fr/varietes-olives/arbequina) et la [Picual](/fr/varietes-olives/picual) ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Utilisez la Coratina crue, sur des plats qui supportent son amertume",
        blocks: [
          { ul: [
            { k: "Finition", t: "légumes grillés, bruschetta, soupes de haricots et de lentilles, un steak." },
            { k: "Cuisson", t: "vous pouvez cuisiner avec. La chaleur dégrade une partie des polyphénols : l'huile crue en garde donc le plus." },
            { k: "Fraîcheur", t: "l'amertume et le piquant culminent dans les premiers mois après la récolte d'octobre. Ils s'adoucissent à mesure que l'huile vieillit." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Coratina est une Coratina de récolte précoce des Pouilles",
        blocks: [
          { p: "[ATTIMO Coratina](/fr/product/coratina) est cueillie verte en octobre et pressée dans les heures qui suivent. Sa récolte 2026/27 a mesuré 1 094 mg/kg de polyphénols totaux selon IOC Method 2 ([rapport d'analyse](/fr/certificats/coratina-2627-hplc-2026-11))." },
        ],
      },
    ],
  },

  peranzana: {
    title: "Huile d'olive Peranzana : polyphénols, goût et origine",
    description: "La Peranzana, l'olive du nord des Pouilles : son goût, son origine et les huiles de Peranzana de l'Index des polyphénols avec leurs chiffres d'analyse.",
    h1: "Peranzana, l'olive légère et fruitée du nord des Pouilles",
    lead: "La Peranzana est une variété d'olive de la plaine du Tavoliere, autour de San Severo et de Foggia, au nord des Pouilles. Elle donne une huile légère et fruitée, aux notes de fruits blancs et d'amande grillée.",
    region: "Plaine du Tavoliere, nord des Pouilles",
    flavour: "Légère et fruitée : fruits blancs, laitue croquante et amande grillée, avec une finale douce et poivrée",
    notes: ["Fruits blancs", "Laitue croquante", "Amande grillée"],
    facts: [
      { label: "Surface plantée", text: "5 000–6 000 ha dans les Pouilles, surtout au nord-ouest de la province de Foggia", source: "ioc-peranzana" },
      { label: "Autres noms", text: "Provenzale, Provenzana, Francese, Tondina", source: "muzzalupo2012" },
      { label: "Ailleurs", text: "En Sardaigne, le même génotype pousse sous le nom de Bosana, la principale variété de l'île", source: "ioc-peranzana" },
      { label: "Rendement en huile", text: "Environ 15 % du poids du fruit", source: "ioc-peranzana" },
      { label: "Arbre", text: "Vigueur moyenne, lente à entrer en production, à peine autofertile", source: "ioc-peranzana" },
      { label: "Olive de table", text: "Aussi préparée en olive de table, vendue sous le nom de Peranzana Alta Daunia", source: "speranza2022" },
    ],
    sections: [
      {
        h2: "La Peranzana s'appelle aussi Provenzale, d'après ses origines provençales",
        blocks: [
          { p: "La Peranzana pousse autour de San Severo, au nord des Pouilles, où on l'appelle aussi Provenzale, en raison de ses origines en Provence. Elle est cultivée à la fois comme olive à huile et comme olive de table." },
          { p: "La plaine du Tavoliere s'étend entre le promontoire du Gargano à l'est et les monts de la Daunie à l'ouest. Ses étés sont longs, chauds et secs." },
        ],
      },
      {
        h2: "Utilisez la Peranzana tous les jours, crue ou cuite",
        blocks: [
          { ul: [
            { k: "Cru", t: "salades, crudo et tartare de poisson, pâtes fraîches." },
            { k: "Cuit", t: "légumes marinés, poulet rôti, poisson au four." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Peranzana vient d'une petite oliveraie familiale du nord des Pouilles",
        blocks: [
          { p: "[ATTIMO Peranzana](/fr/product/peranzana) est cueillie verte début octobre et pressée dans les heures qui suivent. Sa récolte 2026/27 a mesuré 598 mg/kg de polyphénols totaux selon IOC Method 2 ([rapport d'analyse](/fr/certificats/peranzana-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  frantoio: {
    title: "Huile d'olive Frantoio : polyphénols, goût et origine",
    description: "Le Frantoio, l'olive classique de Toscane : son goût, sa fourchette de polyphénols selon des études publiées et les régions où il pousse aujourd'hui.",
    h1: "Frantoio, l'olive classique de Toscane",
    lead: "Le Frantoio est la principale olive à huile de Toscane. Les oléiculteurs l'ont depuis planté dans tout le monde oléicole. Son huile est herbacée et équilibrée, avec de l'herbe fraîchement coupée, de la pomme verte et une légère finale poivrée.",
    region: "Toscane",
    flavour: "Herbacée et équilibrée, avec de l'herbe fraîchement coupée, de la pomme verte et une légère finale poivrée",
    notes: ["Herbe fraîchement coupée", "Pomme verte", "Poivre léger"],
    facts: [
      { label: "Zone de culture", text: "Toscane, Ombrie, Ligurie et Pouilles, sous des noms locaux comme Correggiolo ; aussi dans les régions oléicoles du monde entier", source: "ioc-frantoio" },
      { label: "Maturation", text: "Moyenne à tardive, étalée sur plusieurs semaines", source: "ioc-frantoio" },
      { label: "Rendement en huile", text: "Environ 18 % du poids du fruit", source: "ioc-frantoio" },
      { label: "Arbre", text: "Forte vigueur, récoltes abondantes et régulières, forte autofertilité", source: "ioc-frantoio" },
      { label: "Maladies, ravageurs et climat", text: "Sensible à l'œil de paon, à la tuberculose de l'olivier et à la mouche de l'olive ; sensibilité moyenne au froid", source: "ioc-frantoio" },
    ],
    sections: [
      {
        h2: "Le Frantoio donne une huile équilibrée qui accompagne la plupart des plats",
        blocks: [
          { p: "L'huile de Frantoio est herbacée et légèrement fruitée, avec une amertume et une finale poivrée qui restent mesurées. Elle convient aussi bien crue qu'en cuisson : salades, poisson grillé, légumes, soupes et pain." },
        ],
      },
      {
        h2: "L'huile toscane classique assemble le Frantoio avec le Leccino et le Moraiolo",
        blocks: [
          { p: "Les oliveraies toscanes mêlent souvent trois variétés, cueillies et pressées ensemble. Chacune apporte quelque chose à l'assemblage :" },
          { ul: [
            { k: "Frantoio", t: "le cœur herbacé et équilibré." },
            { k: "[Leccino](/fr/varietes-olives/leccino)", t: "une huile plus douce et plus ronde." },
            { k: "[Moraiolo](/fr/varietes-olives/moraiolo)", t: "l'amertume et le piquant." },
          ] },
          { p: "En monovariétal, le Frantoio montre son propre profil d'herbe et de pomme verte, sans l'adoucissement qu'apporte le Leccino." },
        ],
      },
    ],
  },

  leccino: {
    title: "Huile d'olive Leccino : polyphénols, goût et origine",
    description: "Le Leccino, l'olive douce de Toscane : son goût, sa fourchette de polyphénols selon des études publiées et pourquoi les oléiculteurs le plantent dans le monde entier.",
    h1: "Leccino, l'olive douce et adaptable de Toscane",
    lead: "Le Leccino est une variété d'olive de Toscane qui donne une huile douce et ronde, avec de l'amande fraîche et un fruité léger. Les oléiculteurs le plantent bien au-delà de la Toscane parce que l'arbre produit abondamment chaque année. Il résiste aussi à Xylella, la bactérie responsable du dépérissement des oliviers dans le sud des Pouilles.",
    region: "Toscane",
    flavour: "Douce et ronde, avec de l'amande fraîche, un fruité léger et une douceur subtile",
    notes: ["Amande fraîche", "Fruité léger", "Douceur subtile"],
    facts: [
      { label: "Zone de culture", text: "Toscane et une grande partie de l'Italie centrale ; planté plus récemment en Ombrie, dans les Pouilles et dans les nouveaux pays oléicoles", source: "ioc-leccino" },
      { label: "Maturation", text: "Précoce", source: "ioc-leccino" },
      { label: "Rendement en huile", text: "Environ 18 % du poids du fruit", source: "ioc-leccino" },
      { label: "Arbre", text: "Forte vigueur, récoltes abondantes et régulières ; autostérile, il a donc besoin d'une autre variété à proximité pour être pollinisé", source: "ioc-leccino" },
      { label: "Maladies, ravageurs et climat", text: "Tolère modérément le froid et la verticilliose ; modérément sensible à la mouche de l'olive", source: "ioc-leccino" },
      { label: "Xylella", text: "Résistant à Xylella fastidiosa, la bactérie responsable du dépérissement des oliviers dans le sud des Pouilles", source: "surano2023" },
    ],
    sections: [
      {
        h2: "L'huile de Leccino est douce : amertume légère, piquant retenu",
        blocks: [
          { p: "Le Leccino donne une huile ronde, avec de l'amande fraîche et un fruité léger. L'amertume est douce et le piquant retenu : l'huile accompagne un plat sans le dominer." },
          { ul: [
            { k: "Accords", t: "poisson, légumes vapeur, sauces légères, pâtisserie." },
            { k: "Polyphénols", t: "moins que le Frantoio ou la Coratina, sauf si les olives sont cueillies tôt." },
          ] },
        ],
      },
      {
        h2: "Le Leccino adoucit l'assemblage toscan classique",
        blocks: [
          { p: "En Toscane, le Leccino est généralement pressé avec le [Frantoio](/fr/varietes-olives/frantoio) et le [Moraiolo](/fr/varietes-olives/moraiolo). Il apporte le côté doux et rond de l'assemblage." },
        ],
      },
    ],
  },

  moraiolo: {
    title: "Huile d'olive Moraiolo : polyphénols, goût et origine",
    description: "Le Moraiolo, l'olive de Toscane et d'Ombrie : son goût amer et piquant, sa fourchette de polyphénols selon des études publiées et sa place dans les huiles de la région.",
    h1: "Moraiolo, l'olive amère et piquante de Toscane et d'Ombrie",
    lead: "Le Moraiolo est une variété d'olive des collines de Toscane et d'Ombrie. Son huile est fortement poivrée et amère, avec de l'artichaut frais et de la feuille verte.",
    region: "Ombrie et collines de Toscane",
    flavour: "Poivrée et amère, avec de l'artichaut frais, de la feuille verte et une longue finale amère",
    notes: ["Artichaut frais", "Feuille verte", "Amertume persistante"],
    facts: [
      { label: "Origine", text: "Toscane", source: "muzzalupo2012" },
      { label: "Arbre", text: "Vigueur moyenne, cultivé pour l'huile", source: "muzzalupo2012" },
      { label: "Autres noms", text: "Carboncella, Marinello, Morellino, Ogliolo, Oliva tonda", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Le Moraiolo apporte l'amertume et le piquant aux huiles d'Italie centrale",
        blocks: [
          { p: "En Italie centrale, le Moraiolo pousse aux côtés du [Frantoio](/fr/varietes-olives/frantoio) et du [Leccino](/fr/varietes-olives/leccino). Là où le Leccino est doux et le Frantoio équilibré, le Moraiolo est la variété amère et piquante. Il donne leur intensité à de nombreuses huiles ombriennes et toscanes." },
          { p: "Dans un verger des Marches où 11 variétés ont poussé et ont été pressées dans les mêmes conditions, l'huile de Moraiolo contenait le plus d'oléocanthal, le composé à l'origine du piquant dans la gorge ([Di Lecce et al., 2020](https://doi.org/10.3390/foods9070904))." },
        ],
      },
      {
        h2: "En monovariétal, le Moraiolo donne une huile de finition intense",
        blocks: [
          { ul: [
            { k: "Finition", t: "soupes de haricots, viande grillée, bruschetta, légumes amers." },
            { k: "Fraîcheur", t: "comme toute huile intense, elle est à son plus fort dans les mois qui suivent la récolte d'automne." },
          ] },
        ],
      },
    ],
  },

  nocellara: {
    title: "Huile d'olive Nocellara del Belice : polyphénols, goût et origine",
    description: "La Nocellara del Belice, l'olive de l'ouest de la Sicile : son goût, ses chiffres de polyphénols et sa double vie d'olive de table.",
    h1: "Nocellara del Belice, l'olive fruitée de l'ouest de la Sicile",
    lead: "La Nocellara del Belice est une variété d'olive de la vallée du Belice, dans l'ouest de la Sicile. Son huile est fruitée et ronde, avec de l'amande verte, des herbes fraîches et de la tomate mûre.",
    region: "Vallée du Belice, ouest de la Sicile",
    flavour: "Fruitée et ronde, avec de l'amande verte, des herbes fraîches et de la tomate mûre",
    notes: ["Amande verte", "Herbes fraîches", "Tomate mûre"],
    facts: [
      { label: "Zone de culture", text: "Surtout la vallée du Belice, dans l'ouest de la Sicile", source: "ioc-nocellara" },
      { label: "Maturation", text: "Tardive", source: "ioc-nocellara" },
      { label: "Rendement en huile", text: "18–19 % du poids du fruit", source: "ioc-nocellara" },
      { label: "Arbre", text: "Vigueur moyenne, autostérile", source: "ioc-nocellara" },
      { label: "Maladies, ravageurs et climat", text: "Sensible à la sécheresse ; fortement sensible à la mouche de l'olive, à l'œil de paon et à la tuberculose de l'olivier", source: "ioc-nocellara" },
      { label: "Olive de table", text: "Chair ferme et croquante, bien adaptée aux olives de table vertes", source: "ioc-nocellara" },
    ],
    sections: [
      {
        h2: "La Nocellara est à la fois une olive à huile et l'une des olives de table les plus connues de Sicile",
        blocks: [
          { p: "Les grosses olives vert vif vendues chez les traiteurs comme olives siciliennes sont souvent des Nocellara del Belice. L'huile partage leur caractère : généreuse et fruitée, avec assez d'amertume pour montrer qu'il s'agit d'une huile sérieuse." },
        ],
      },
      {
        h2: "Utilisez la Nocellara quand l'huile doit accompagner le plat",
        blocks: [
          { ul: [
            { k: "Cru", t: "poisson, salades, pâtes fraîches, mozzarella." },
            { k: "Cuit", t: "légumes au four, poisson, sauces tomate." },
          ] },
        ],
      },
      {
        h2: "ATTIMO a vendu une Nocellara del Belice de la récolte 2025/26",
        blocks: [
          { p: "ATTIMO Nocellara 2025/26 a mesuré 400 mg/kg de polyphénols totaux selon IOC Method 1. La méthode propre au laboratoire a mesuré 137 mg/kg d'oléocanthal et 209 mg/kg d'oléacéine ([rapport d'analyse](/fr/certificats/nocellara-2526-hplc-2025-11)). Elle est épuisée et ne reviendra pas." },
        ],
      },
    ],
  },

  picholine: {
    title: "Huile d'olive Picholine : polyphénols, goût et origine",
    description: "La Picholine, l'olive de Nîmes et du sud de la France : son goût, ses chiffres d'oléocanthal selon des études publiées et les huiles de Picholine de l'Index des polyphénols.",
    h1: "Picholine, l'olive vive et herbacée du sud de la France",
    lead: "La Picholine est une variété d'olive du Gard, autour de Nîmes, en Languedoc. C'est la principale variété de l'huile protégée de Nîmes. Son huile est vive et herbacée, avec de la pomme verte, de l'artichaut et une finale poivrée nette.",
    region: "Gard, Languedoc et Provence",
    flavour: "Vive et herbacée, avec de la pomme verte, de l'artichaut et une finale poivrée nette",
    notes: ["Herbe", "Pomme verte", "Artichaut"],
    facts: [
      { label: "Berceau", text: "Le Gard, autour de Nîmes, où elle s'appelait d'abord Collias", source: "culture2020" },
      { label: "Nom", text: "Peut-être d'après les frères Picholini, qui mirent au point une méthode de préparation des olives près de Collias au XVIIIe siècle", source: "culture2020" },
      { label: "Huile protégée", text: "L'Huile d'olive de Nîmes AOP doit contenir au moins 70 % de Picholine", source: "culture2020" },
      { label: "Maturation", text: "De décembre à janvier dans le Gard", source: "grab2013" },
      { label: "Autres noms", text: "Collias, Coiasse, Olive de Nîmes", source: "ioc-picholine" },
    ],
    sections: [
      {
        h2: "La Picholine est une olive de table et une olive à huile",
        blocks: [
          { p: "Les olives vertes et fines servies à l'apéritif en France sont généralement des Picholines. Pressé pour l'huile, le même fruit donne une huile vive et herbacée, avec une amertume et un piquant mesurés." },
          { p: "Aucune des études que nous avons trouvées ne donne de fourchette de polyphénols totaux pour la Picholine française. Une étude de deux ans sur la Picholine du Languedoc cultivée au Maroc a mesuré 70–156 mg/kg d'oléocanthal et 82–139 mg/kg d'oléacéine ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
        ],
      },
      {
        h2: "La Picholine convient à la cuisine du sud de la France",
        blocks: [
          { ul: [
            { k: "Cru", t: "salade niçoise, fromage de chèvre frais, poisson grillé." },
            { k: "Cuit", t: "ratatouille, légumes, poisson." },
          ] },
          { p: "La Picholine marocaine, principale olive du Maroc, est une variété différente malgré son nom." },
        ],
      },
    ],
  },

  koroneiki: {
    title: "Huile d'olive Koroneiki : polyphénols, goût et origine",
    description: "La Koroneiki, principale olive de Grèce : son goût, ses polyphénols sur 2 649 huiles grecques et toutes les huiles de Koroneiki de l'Index des polyphénols avec leurs chiffres d'analyse.",
    h1: "Koroneiki, la petite olive derrière la plupart des huiles d'olive grecques",
    lead: "La Koroneiki est la principale variété d'olive de Grèce, cultivée dans le Péloponnèse et en Crète sur la moitié ou plus des terres oléicoles du pays. Son petit fruit donne une huile intense : fruitée, amère et poivrée, avec des herbes vertes.",
    region: "Messénie (Péloponnèse) et Crète",
    flavour: "Intensément fruitée, amère et poivrée, avec des herbes vertes et parfois une touche de fruits tropicaux",
    notes: ["Herbes vertes", "Fruits tropicaux", "Poivre"],
    facts: [
      { label: "Surface plantée", text: "50–60 % des terres oléicoles de Grèce, surtout en Crète et dans le Péloponnèse", source: "ioc-koroneiki" },
      { label: "Part de l'huile grecque", text: "Environ 70 % de l'huile d'olive grecque, selon une estimation de la plus grande étude sur les huiles grecques", source: "diamantakos2021" },
      { label: "Maturation", text: "Précoce à moyenne", source: "ioc-koroneiki" },
      { label: "Arbre", text: "Vigueur moyenne, petit fruit, récoltes abondantes et régulières ; aussi plantée en oliveraies en haie", source: "ioc-koroneiki" },
      { label: "Maladies, ravageurs et climat", text: "Tolère la sécheresse ; sensible au froid ; résistante à l'œil de paon ; fortement sensible à la tuberculose de l'olivier", source: "ioc-koroneiki" },
    ],
    sections: [
      {
        h2: "La Koroneiki équilibre son amertume par le fruit",
        blocks: [
          { p: "Les olives Koroneiki sont petites. Leur huile est amère et poivrée, avec en dessous un fruité qui lui donne de la rondeur : des herbes vertes et, certaines années, une touche de fruits tropicaux." },
          { p: "Cultivée côte à côte avec 43 autres variétés dans un même verger espagnol, la Koroneiki a produit plus d'oléocanthal et d'oléacéine, les deux polyphénols de l'huile d'olive les plus étudiés, que la Coratina, le Frantoio ou la Picual ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Les huiles de Koroneiki vont de presque zéro polyphénol à plus de 2 600 mg/kg",
        blocks: [
          { p: "Sur 2 649 huiles grecques de Koroneiki mesurées par RMN, la moyenne était de 434 mg/kg et les huiles individuelles allaient de presque zéro à 2 637 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Le moment de la récolte explique une grande partie de cet écart, car les polyphénols diminuent à mesure que les olives mûrissent." },
          { ul: [
            { k: "Finition", t: "salade grecque, poisson grillé, agneau, haricots." },
            { k: "À rechercher", t: "une date de récolte et un rapport d'analyse indiquant les polyphénols." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Huile d'olive Manaki : polyphénols, goût et origine",
    description: "La Manaki, l'olive de Corinthie, d'Argolide et d'Arcadie : son huile délicate et florale et ses polyphénols sur 261 huiles grecques.",
    h1: "Manaki, l'olive délicate et florale du Péloponnèse",
    lead: "La Manaki est une variété d'olive du Péloponnèse, en Grèce, cultivée surtout en Corinthie, en Argolide et en Arcadie. Son huile est délicate et florale, avec de la camomille, des herbes fraîches et de l'amande.",
    region: "Corinthie, Argolide et Arcadie, Péloponnèse",
    flavour: "Délicate et florale, avec de la camomille, des herbes fraîches, de l'amande et un fruité doux",
    notes: ["Camomille", "Herbes fraîches", "Amande"],
    facts: [
      { label: "Zone de culture", text: "Le Péloponnèse, surtout la Corinthie, l'Argolide et l'Arcadie", source: "revelou2021" },
      { label: "Polyphénols", text: "La moyenne la plus basse des 13 variétés grecques d'une étude portant sur près de 5 000 huiles grecques", source: "diamantakos2021" },
    ],
    sections: [
      {
        h2: "La Manaki a un goût floral, rare dans l'huile d'olive",
        blocks: [
          { p: "La plupart des huiles d'olive se décrivent par leur amertume, leur piquant et leur fruité. La Manaki a l'odeur et le goût de la camomille et des herbes des prés, avec une douce finale d'amande." },
          { ul: [
            { k: "Accords", t: "poisson, fromage frais, salades légères." },
          ] },
        ],
      },
      {
        h2: "La Manaki contient le moins de polyphénols des variétés grecques",
        blocks: [
          { p: "Dans la plus grande étude sur les huiles d'olive grecques, 261 huiles de Manaki contenaient en moyenne 260 mg/kg de polyphénols par RMN, le chiffre le plus bas des 13 variétés grecques ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Cela correspond à son goût doux : ce sont les polyphénols qui rendent l'huile d'olive amère et piquante." },
          { p: "La [Koroneiki](/fr/varietes-olives/koroneiki) domine les plantations grecques : la Manaki monovariétale est donc difficile à trouver hors de Grèce." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Huile d'olive Kalamon (Kalamata) : polyphénols, goût et origine",
    description: "La Kalamon, l'olive de Kalamata : la variété grecque la plus riche en oléocanthal, ses polyphénols selon des études publiées et toutes les huiles de Kalamon de l'Index des polyphénols.",
    h1: "Kalamon, l'olive de Kalamata, la plus riche en oléocanthal des variétés grecques",
    lead: "La Kalamon est la variété de l'olive de Kalamata, sombre et en forme d'amande, originaire du Péloponnèse en Grèce. Cultivée surtout pour la table, elle donne aussi une huile plus riche en oléocanthal que toute autre variété grecque.",
    region: "Messénie et Laconie, Péloponnèse",
    flavour: "Riche et fruitée, avec du fruit mûr, de la tomate et une finale intensément poivrée",
    notes: ["Fruit mûr", "Tomate", "Poivre intense"],
    facts: [
      { label: "Zone de culture", text: "Messénie, Laconie, Arcadie, Élide, Étolie-Acarnanie et Phthiotide", source: "ioc-kalamon" },
      { label: "Olive de table", text: "Environ 24 % des surfaces grecques en olives de table, cultivée surtout pour les olives noires à la grecque", source: "ioc-kalamon" },
      { label: "Maturation", text: "Tardive", source: "ioc-kalamon" },
      { label: "Arbre", text: "Forte vigueur, gros fruit, rendement en huile moyen", source: "ioc-kalamon" },
      { label: "Maladies, ravageurs et climat", text: "Résistante à la salinité ; modérément résistante au froid ; sensible à la chaleur extrême", source: "ioc-kalamon" },
    ],
    sections: [
      {
        h2: "L'huile de Kalamon contient plus d'oléocanthal que toute autre variété grecque",
        blocks: [
          { p: "L'oléocanthal est le polyphénol à l'origine du piquant dans la gorge. Sur 59 huiles grecques de Kalamon, il atteignait en moyenne 483 mg/kg par RMN, le chiffre le plus élevé des 13 variétés grecques ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). L'huile grecque la plus riche de cette étude, avec 4 003 mg/kg de polyphénols totaux, était une Kalamon." },
          { p: "Cultivée dans un même verger espagnol à côté de 43 autres variétés, la Kalamon a de nouveau produit le plus d'oléocanthal des 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "L'huile monovariétale de Kalamon est rare, car la plupart des fruits sont préparés en olives de table",
        blocks: [
          { p: "La Kalamon est cultivée avant tout pour les olives de table noires, vendues sous le nom d'olives de Kalamata. L'huile de Kalamon est l'exception, ce qui explique que peu de producteurs en vendent." },
          { ul: [
            { k: "Finition", t: "viande et poisson grillés, tomates, haricots, pain." },
          ] },
        ],
      },
    ],
  },

  picual: {
    title: "Huile d'olive Picual : polyphénols, goût et origine",
    description: "La Picual, l'olive de Jaén et principale variété d'Espagne : son goût, ses polyphénols selon des études publiées et toutes les huiles de Picual de l'Index des polyphénols avec leurs chiffres d'analyse.",
    h1: "Picual, la principale olive d'Espagne, intense quand elle est cueillie tôt",
    lead: "La Picual est la principale variété d'olive d'Espagne, cultivée sur plus de 850 000 hectares en Andalousie et dans presque toutes les oliveraies de Jaén. Cueillie tôt, elle donne une huile intense, avec de la figue verte, de la feuille de tomate et une finale amère.",
    region: "Jaén, Andalousie",
    flavour: "Intense et légèrement boisée, avec de la figue verte, de la feuille de tomate et une finale amère et légèrement poivrée",
    notes: ["Figue verte", "Feuille de tomate", "Bois"],
    facts: [
      { label: "Surface plantée", text: "Plus de 850 000 ha en Andalousie : 97 % des terres oléicoles de Jaén, environ 40 % à Cordoue et à Grenade", source: "ioc-picual" },
      { label: "Dans le monde", text: "La variété d'olive la plus plantée au monde, environ un cinquième de toutes les oliveraies", source: "olivaterm" },
      { label: "Maturation", text: "Précoce ; le fruit se détache facilement de l'arbre, ce qui convient à la récolte mécanique", source: "ioc-picual" },
      { label: "Arbre", text: "Vigueur moyenne, mise à fruit précoce, récoltes abondantes et régulières", source: "ioc-picual" },
      { label: "Maladies, ravageurs et climat", text: "Tolère le froid, la salinité et les sols humides ; fortement sensible à l'œil de paon et à la verticilliose", source: "ioc-picual" },
    ],
    sections: [
      {
        h2: "La Picual passe pour une huile de cuisson parce qu'elle est surtout cueillie tard",
        blocks: [
          { p: "La Picual que la plupart des gens connaissent est cueillie mûre, quand le fruit donne le plus d'huile. La Picual de récolte tardive est douce et plus pauvre en polyphénols. Elle convient bien à la cuisson." },
          { p: "Cueillie verte, la même variété donne une huile intense. L'amertume s'approfondit ; le goût devient riche et légèrement boisé." },
        ],
      },
      {
        h2: "La Picual est plus amère que poivrée",
        blocks: [
          { p: "La plupart des polyphénols de la Picual sont des composés amers apparentés à l'oléuropéine. L'oléocanthal, le composé à l'origine du piquant, y est faible : dans un verger espagnol de 44 variétés, la Picual en avait parmi le moins ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "ATTIMO Picual est une Picual de récolte précoce de Jaén",
        blocks: [
          { p: "[ATTIMO Picual](/fr/product/picual) vient d'une petite oliveraie familiale de Jaén, cueillie tôt pour garder son intensité. Sa récolte 2026/27 a mesuré 389 mg/kg de polyphénols totaux selon IOC Method 1 ([rapport d'analyse](/fr/certificats/picual-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  arbequina: {
    title: "Huile d'olive Arbequina : polyphénols, goût et origine",
    description: "L'Arbequina, l'olive de Catalogne : son huile douce et beurrée, ses polyphénols selon des études publiées et pourquoi les oliveraies en haie la plantent.",
    h1: "Arbequina, l'olive douce de Catalogne, plantée en haie dans le monde entier",
    lead: "L'Arbequina est une variété d'olive d'Arbeca, en Catalogne. Son huile est douce et beurrée, avec de la banane verte, de la pomme et de l'amande fraîche. Elle n'a presque aucune amertume.",
    region: "Arbeca, Catalogne",
    flavour: "Douce et beurrée, avec de la banane verte, de la pomme et de l'amande fraîche",
    notes: ["Banane verte", "Pomme", "Amande fraîche"],
    facts: [
      { label: "Surface plantée", text: "La principale variété de Catalogne ; base des huiles protégées Les Garrigues et Siurana", source: "ioc-arbequina" },
      { label: "Arbre", text: "Faible vigueur, mise à fruit précoce, récoltes abondantes et régulières", source: "ioc-arbequina" },
      { label: "Oliveraies en haie", text: "La principale variété des oliveraies en haie super-intensives, récoltées à la machine", source: "diez2016" },
      { label: "Huile", text: "Rendement en huile élevé ; l'huile se conserve moins bien que la plupart", source: "ioc-arbequina" },
      { label: "Maladies, ravageurs et climat", text: "Résiste au froid ; tolère la salinité et l'œil de paon ; sensible à la mouche de l'olive et à la verticilliose", source: "ioc-arbequina" },
    ],
    sections: [
      {
        h2: "L'Arbequina est l'huile d'olive la plus facile à aimer",
        blocks: [
          { p: "L'Arbequina est ronde et légèrement sucrée, presque sans amertume. Son piquant n'est qu'un léger chatouillement. Les personnes qui pensent ne pas aimer l'huile d'olive aiment souvent l'Arbequina." },
          { p: "La contrepartie, ce sont les polyphénols. Dans une étude de 2023/24 en Estrémadure, l'huile d'Arbequina est passée de 323 mg/kg pour des olives vertes à 150 mg/kg pour des olives mûres, en dessous de la Picual de la même zone à chaque stade ([Martínez-Cañas et al., 2026](https://doi.org/10.3390/foods15040726))." },
        ],
      },
      {
        h2: "Ses petits arbres ont fait de l'Arbequina la variété des oliveraies en haie modernes",
        blocks: [
          { p: "Les arbres d'Arbequina poussent lentement et restent compacts : on peut donc les planter serrés, en rangs qu'une machine récolte. C'est la principale variété de ces oliveraies super-intensives ([Díez et al., 2016](https://doi.org/10.3389/fpls.2016.01226))." },
          { ul: [
            { k: "Accords", t: "pâtisserie, sautés légers, mayonnaise, plats où l'huile doit rester en retrait." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Huile d'olive Hojiblanca : polyphénols, goût et origine",
    description: "L'Hojiblanca, l'olive de Cordoue et de Malaga : son huile équilibrée, ses polyphénols selon des études publiées et son usage en olive de table.",
    h1: "Hojiblanca, l'olive polyvalente d'Andalousie",
    lead: "L'Hojiblanca est une variété d'olive des provinces de Cordoue et de Malaga, en Andalousie. Par surface plantée, c'est la troisième variété d'Espagne. Son huile est équilibrée, avec des herbes fraîches, de l'amande verte et une finale légèrement sucrée.",
    region: "Cordoue et Malaga, Andalousie",
    flavour: "Équilibrée, avec des herbes fraîches, de l'amande verte et une finale légèrement sucrée",
    notes: ["Herbes fraîches", "Amande verte", "Douceur"],
    facts: [
      { label: "Surface plantée", text: "Plus de 265 000 ha : Cordoue 43 %, Malaga 30 %, Séville 17 %, Grenade 10 %", source: "ioc-hojiblanca" },
      { label: "Nom", text: "Hoja blanca, feuille blanche, d'après le revers pâle de ses feuilles", source: "olivaterm" },
      { label: "Maturation", text: "Tardive ; le fruit tient fermement à l'arbre, ce qui rend la récolte mécanique difficile", source: "ioc-hojiblanca" },
      { label: "Olive de table", text: "Cultivée pour l'huile et comme olive de table noire", source: "ioc-hojiblanca" },
      { label: "Maladies, ravageurs et climat", text: "Résiste à la sécheresse, aux sols calcaires et au froid hivernal ; sensible à l'œil de paon, à la tuberculose de l'olivier et à la verticilliose", source: "ioc-hojiblanca" },
    ],
    sections: [
      {
        h2: "L'Hojiblanca convient à la plupart des usages en cuisine",
        blocks: [
          { p: "L'huile d'Hojiblanca est herbacée et légèrement fruitée, avec une pointe de douceur et une légère finale poivrée. Elle se situe entre la douce Arbequina et l'intense Picual." },
          { ul: [
            { k: "Cru", t: "salades, tomates, pain." },
            { k: "Cuit", t: "légumes, poisson, viande, pâtisserie." },
          ] },
        ],
      },
      {
        h2: "L'Hojiblanca contient plus de polyphénols que l'Arbequina",
        blocks: [
          { p: "Dans des huiles des mêmes moulins près d'Estepa, sur deux récoltes, l'Hojiblanca a mesuré 367–405 mg/kg de polyphénols, contre 222–231 mg/kg pour l'Arbequina ([Borges et al., 2019](https://doi.org/10.3390/antiox8070217))." },
        ],
      },
    ],
  },

  chetoui: {
    title: "Huile d'olive Chétoui : polyphénols, goût et origine",
    description: "La Chétoui, l'olive du nord de la Tunisie : son huile intense et amère et ses polyphénols selon des études publiées.",
    h1: "Chétoui, l'olive amère du nord de la Tunisie",
    lead: "La Chétoui est une variété d'olive de la Manouba, dans le nord de la Tunisie, et la deuxième variété à huile du pays après la Chemlali. Son huile est amère, poivrée et herbacée, avec des herbes vertes et de la roquette sauvage.",
    region: "Nord de la Tunisie",
    flavour: "Amère, poivrée et herbacée, avec des herbes vertes fraîches et de la roquette sauvage",
    notes: ["Herbes vertes", "Roquette sauvage", "Poivre"],
    facts: [
      { label: "Origine", text: "La Manouba, au nord de Tunis", source: "ioc-chetoui" },
      { label: "Surface plantée", text: "Environ 12 % des terres oléicoles de Tunisie et 30 % de ses oliviers ; deuxième variété à huile du pays", source: "ioc-chetoui" },
      { label: "Maturation", text: "Moyenne", source: "ioc-chetoui" },
      { label: "Climat", text: "Adaptée aux hivers froids du nord ; produit mal dans le centre et le sud, plus chauds", source: "ioc-chetoui" },
      { label: "Maladies et ravageurs", text: "Extrêmement sensible à la verticilliose", source: "ioc-chetoui" },
    ],
    sections: [
      {
        h2: "La Chétoui donne l'une des huiles les plus amères de Méditerranée",
        blocks: [
          { p: "L'amertume de l'huile d'olive vient surtout de composés apparentés à l'oléuropéine. Cultivée dans un même verger espagnol à côté de 43 autres variétés, la Chétoui en a produit le plus des 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "Dans une étude tunisienne portant sur des variétés locales et importées, la Chétoui de Zaghouan contenait le plus de polyphénols, 446 mg/kg, devant la Koroneiki à 403 mg/kg. La Chétoui de Béja en contenait 398 mg/kg ([Dabbou et al., 2009](https://doi.org/10.1002/jsfa.3588))." },
          { ul: [
            { k: "Finition", t: "viande grillée, couscous, pois chiches, légumes amers." },
          ] },
        ],
      },
      {
        h2: "La plupart de l'huile tunisienne est vendue en vrac, sans sa variété",
        blocks: [
          { p: "La Tunisie est l'un des plus grands producteurs d'huile d'olive au monde. Une grande partie de son huile quitte le pays en vrac, pour être assemblée et mise en bouteille ailleurs. La variété figure rarement sur l'étiquette : la Chétoui monovariétale est donc peu courante dans les magasins européens." },
        ],
      },
    ],
  },

  galega: {
    title: "Huile d'olive Galega : goût et origine",
    description: "La Galega, l'olive traditionnelle du Portugal : son huile douce et sucrée, les régions où elle pousse et pourquoi elle se raréfie.",
    h1: "Galega, l'olive traditionnelle du Portugal",
    lead: "La Galega est la variété d'olive traditionnelle du Portugal, avec environ 60 % des oliviers du pays. Cinq des six huiles protégées du Portugal la comptent parmi leurs variétés. Son huile est douce et sucrée, avec de la pomme mûre et de l'amande fraîche.",
    region: "Centre et sud",
    flavour: "Douce et fruitée, avec de la pomme mûre, de l'amande fraîche et une douceur légère",
    notes: ["Pomme mûre", "Amande fraîche", "Douceur"],
    facts: [
      { label: "Part", text: "Environ 60 % des oliviers du Portugal ; liée à 5 des 6 huiles protégées du pays", source: "sales2020" },
      { label: "Maturation", text: "Précoce, parmi les plus précoces des variétés portugaises", source: "sales2020" },
      { label: "Rendement en huile", text: "Faible, moins de 18 % du poids du fruit", source: "sales2020" },
      { label: "Maladies, ravageurs et climat", text: "Résiste à la sécheresse ; fortement sensible à l'anthracnose, à la tuberculose de l'olivier et à la mouche de l'olive", source: "sales2020" },
      { label: "Olive de table", text: "Cultivée pour l'huile et pour les olives de table", source: "ioc-galega" },
    ],
    sections: [
      {
        h2: "La Galega donne une huile douce et sucrée",
        blocks: [
          { p: "L'huile de Galega est ronde et fruitée, avec une amertume douce et un piquant discret. Elle appartient à la cuisine portugaise : poisson grillé, morue salée, pommes de terre, légumes." },
          { p: "Des huiles vierges extra de Galega de Beira Baixa, d'olives cueillies avant pleine maturité, contenaient 352 à 681 mg/kg de polyphénols ([Peres et al., 2024](https://doi.org/10.3390/foods13111734)). Dans des huiles de Castelo Branco, ses phénols étaient au plus haut pour des olives cueillies tôt et diminuaient à mesure que le fruit mûrissait ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
        ],
      },
      {
        h2: "Les nouvelles oliveraies portugaises plantent d'autres variétés : la Galega se raréfie",
        blocks: [
          { p: "Les oliviers de Galega en oliveraies traditionnelles non irriguées donnent 3 à 5 tonnes d'olives par hectare. Les oliveraies à haute densité de variétés importées comme l'[Arbequina](/fr/varietes-olives/arbequina) en donnent 8 à 13 : la plupart des nouvelles plantations utilisent donc celles-ci ([Sales et al., 2020](https://doi.org/10.3390/agronomy10101467))." },
        ],
      },
    ],
  },

  bjelica: {
    title: "Huile d'olive Istarska Bjelica : polyphénols, goût et origine",
    description: "L'Istarska Bjelica, l'olive d'Istrie résistante au froid : son huile amère et poivrée, ses polyphénols et l'huile protégée qui l'exige.",
    h1: "Istarska Bjelica, l'olive d'Istrie résistante au froid",
    lead: "L'Istarska Bjelica est la principale variété d'olive de l'Istrie, la péninsule partagée entre la Croatie et la Slovénie. Elle pousse près de la limite nord de la culture de l'olivier et supporte le froid mieux que la plupart des variétés. Son huile sent l'olive fraîche et l'herbe coupée, avec un goût amer et une finale poivrée.",
    region: "Istrie",
    flavour: "Olive verte fraîche et herbe coupée, avec un goût amer et une finale poivrée",
    notes: ["Herbe coupée", "Tomate verte", "Artichaut"],
    facts: [
      { label: "Origine", text: "Istrie ; selon la tradition, de Dolina, près de Trieste", source: "ioc-bjelica" },
      { label: "Part", text: "Environ 70 % des plantations d'oliviers de Slovénie", source: "govsi" },
      { label: "Maturation", text: "Tardive ; désormais récoltée dès la mi-octobre", source: "ioc-bjelica" },
      { label: "Climat", text: "Supporte bien le froid", source: "ioc-bjelica" },
      { label: "Maladies et ravageurs", text: "Très sensible à la mouche de l'olive", source: "ioc-bjelica" },
    ],
    sections: [
      {
        h2: "L'huile d'Istrie slovène doit contenir au moins 30 % d'Istarska Bjelica",
        blocks: [
          { p: "L'huile protégée de l'Istrie slovène doit contenir au moins 30 % d'Istrska belica, le nom de la variété en Slovénie. Le cahier des charges en donne la raison : ses huiles contiennent beaucoup plus de polyphénols que les autres variétés locales ([AOP Istrie slovène, 2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014XC0614(01)))." },
          { p: "Cueillie le même jour d'octobre en Istrie, son huile contenait 642 mg/kg de polyphénols. Le [Leccino](/fr/varietes-olives/leccino) de la même récolte en contenait 200 mg/kg ([Koprivnjak et al., 2012](https://hrcak.srce.hr/file/124878))." },
          { ul: [
            { k: "Finition", t: "poisson grillé, haricots, légumes amers, légumes crus." },
          ] },
        ],
      },
      {
        h2: "L'Istarska Bjelica s'est répandue dans toute l'Istrie après le gel de 1956",
        blocks: [
          { p: "Après le fort gel de 1956, l'Istarska Bjelica s'est vite répandue dans toute l'Istrie parce qu'elle supporte bien les basses températures ([catalogue du COI](https://worldolivecatalogue.internationaloliveoil.org/en/variety/slovenia/istarska-bjelica)). Le changement climatique a depuis avancé sa récolte de la mi-novembre à la mi-octobre." },
        ],
      },
    ],
  },

  oblica: {
    title: "Huile d'olive Oblica : polyphénols, goût et origine",
    description: "L'Oblica, principale olive de Croatie : son huile fruitée aux notes de banane et de tomate, ses polyphénols et les îles de Brač et de Šolta.",
    h1: "Oblica, la principale olive de Croatie",
    lead: "L'Oblica est la variété d'olive la plus plantée de Croatie, présente dans 60 à 75 % des oliveraies du pays. Elle vient de Dalmatie centrale et de ses îles. Son huile est fruitée, avec de la banane, de la tomate et de la pomme verte. Son amertume est équilibrée.",
    region: "Dalmatie centrale",
    flavour: "Fruitée, avec de la banane, de la tomate et de la pomme verte ; amertume et piquant équilibrés",
    notes: ["Banane", "Tomate", "Pomme verte"],
    facts: [
      { label: "Part", text: "60–75 % des oliveraies de Croatie", source: "ioc-oblica" },
      { label: "Maturation", text: "Précoce ; récoltée dès la fin septembre", source: "pdo-brac" },
      { label: "Fruit", text: "Environ 5 g, utilisé pour l'huile et les olives de table", source: "zanetic2021" },
      { label: "Pollinisation", text: "Ne peut pas s'autopolliniser", source: "vuletin2021" },
      { label: "Climat", text: "Tolère la sécheresse ; sensible au froid printanier", source: "ioc-oblica" },
    ],
    sections: [
      {
        h2: "L'huile d'Oblica sent la banane, la tomate et la pomme verte",
        blocks: [
          { p: "Dans une comparaison de quatre huiles monovariétales dalmates, seule l'Oblica sentait la banane, avec la tomate et la pomme. C'était aussi la moins astringente ([Žanetić et al., 2021](https://doi.org/10.3390/plants10101995))." },
          { p: "Ses polyphénols dépendent du lieu et du moment de la cueillette. Sur trois récoltes en Dalmatie, les huiles allaient de 185 à 760 mg/kg. Les oliveraies de l'intérieur en donnaient environ deux fois plus que celles de la côte, où le chiffre baissait de moitié à mesure que le fruit mûrissait ([Jukić Špika et al., 2021](https://doi.org/10.3390/antiox10050689))." },
        ],
      },
      {
        h2: "À Šolta, les oléiculteurs greffent une seconde variété sur les oliviers d'Oblica",
        blocks: [
          { p: "L'Oblica ne peut pas fructifier avec son propre pollen : dans un verger dalmate, aucune de ses graines ne provenait d'une autopollinisation ([Vuletin Selak et al., 2021](https://doi.org/10.3390/plants10112356))." },
          { p: "Sur l'île de Šolta, les oléiculteurs greffent une branche de Levantinka sur les oliviers d'Oblica. La branche greffée améliore la fertilité de l'arbre et son rendement ([AOP Šolta, 2016](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52016XC0602%2802%29))." },
        ],
      },
    ],
  },

  memecik: {
    title: "Huile d'olive Memecik : polyphénols, goût et origine",
    description: "La Memecik, l'olive de la côte égéenne de la Turquie : son huile intense, pourquoi ses polyphénols dépendent de la date de récolte, et ses olives de table.",
    h1: "Memecik, l'olive de la côte égéenne de la Turquie",
    lead: "La Memecik est la principale variété d'olive de la côte sud de l'Égée, en Turquie, autour d'Aydın, d'İzmir et de Muğla. Elle représente environ 19 % des oliviers du pays. Son huile de récolte précoce est intense : amande verte, pomme verte et herbe coupée, avec une amertume et un piquant prononcés.",
    region: "Aydın et Muğla",
    flavour: "Amande verte, pomme verte et herbe coupée, avec une amertume et un piquant prononcés",
    notes: ["Amande verte", "Pomme verte", "Herbe coupée"],
    facts: [
      { label: "Origine", text: "Province de Muğla", source: "ioc-memecik" },
      { label: "Part", text: "Environ 19 % des oliviers de Turquie", source: "ioc-memecik" },
      { label: "Maturation", text: "Le fruit mûrit de la mi-novembre à la mi-décembre", source: "ioc-memecik" },
      { label: "Climat", text: "Fortement tolérante à la sécheresse ; adaptée aux oliveraies non irriguées", source: "ioc-memecik" },
      { label: "Olive de table", text: "Protégée sous le nom d'olives Aydın Memecik, vendues vertes, roses et noires", source: "pdo-aydin-table" },
    ],
    sections: [
      {
        h2: "Les polyphénols de la Memecik chutent de plus de 90 % entre octobre et janvier",
        blocks: [
          { p: "Dans une oliveraie près d'İzmir, l'huile d'olives Memecik vertes cueillies à la mi-octobre contenait 615 mg/kg de polyphénols. L'huile des mêmes arbres en janvier, issue de fruits pleinement mûrs, en contenait 53 mg/kg. Son amertume a baissé avec eux ([Yemişçioğlu et al., 2016](https://doi.org/10.15237/gida.GD16028))." },
          { p: "Les huiles protégées de Milas et d'Aydın sont faites de Memecik seule, ou d'au moins 95 % de Memecik ([AOP Milas, 2020](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2020.270.01.0007.01.ENG))." },
        ],
      },
      {
        h2: "La Memecik doit son nom à la petite pointe de son fruit",
        blocks: [
          { p: "La Memecik tire son nom de la petite pointe en forme de mamelon au bout du fruit, le trait qui la distingue des autres variétés ([AOP olive de table Aydın Memecik, 2024](https://eur-lex.europa.eu/eli/C/2024/6963))." },
          { p: "Parmi ses autres noms figurent Aşı Yeli, Tekir et Yağlık. Yağlık signifie huileuse et désigne aussi d'autres variétés turques." },
        ],
      },
    ],
  },

  cornicabra: {
    title: "Huile d'olive Cornicabra : polyphénols, goût et origine",
    description: "La Cornicabra, l'olive du centre de l'Espagne : son huile amère aux arômes d'amande et l'un des taux de polyphénols les plus élevés de toutes les variétés.",
    h1: "Cornicabra, l'olive du centre de l'Espagne",
    lead: "La Cornicabra est la principale variété d'olive de Castille-La Manche, autour de Tolède et de Ciudad Real. C'est la quatrième variété la plus plantée d'Espagne, sur 225 799 ha. Son huile est fruitée, avec de l'amande et des herbes vertes. Elle finit sur une note amère.",
    region: "Tolède et Ciudad Real",
    flavour: "Fruité moyen à intense, avec de l'amande, des herbes vertes et une finale amère",
    notes: ["Amande", "Herbes vertes", "Finale amère"],
    facts: [
      { label: "Origine", text: "Mora, dans la province de Tolède", source: "pdo-montes-de-toledo" },
      { label: "Surface plantée", text: "225 799 ha, 8 % des oliveraies d'Espagne (2024)", source: "esyrce2024" },
      { label: "Maturation", text: "Tardive", source: "ioc-cornicabra" },
      { label: "Climat", text: "Tolère la sécheresse, le gel et les sols pauvres", source: "ioc-cornicabra" },
      { label: "Maladies et ravageurs", text: "Extrêmement sensible à la verticilliose", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "La Cornicabra a produit le deuxième taux de polyphénols de 44 variétés cultivées côte à côte",
        blocks: [
          { p: "Dans un verger de Cordoue où 44 variétés ont poussé dans les mêmes conditions, l'huile de Cornicabra avait le deuxième taux de polyphénols le plus élevé sur trois récoltes ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "Dans un verger marocain de 13 variétés, elle contenait le plus de polyphénols responsables de l'amertume et du piquant lors des deux saisons ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
          { ul: [
            { k: "Finition", t: "agneau rôti, gibier, légumineuses, salades de tomates." },
          ] },
        ],
      },
      {
        h2: "L'huile Montes de Toledo est faite de Cornicabra seule",
        blocks: [
          { p: "L'huile protégée Montes de Toledo ne peut être faite qu'à partir de Cornicabra. En 1977, la variété couvrait 99,6 % des oliveraies de la province de Tolède ([AOP Montes de Toledo](https://www.mapa.gob.es/images/es/aceite_montes_toledo_2015_09_24_tcm30-211476.pdf))." },
          { p: "Son nom signifie corne de chèvre, d'après son fruit courbé en forme de corne." },
        ],
      },
    ],
  },

  arbosana: {
    title: "Huile d'olive Arbosana : polyphénols, goût et origine",
    description: "L'Arbosana, l'olive catalane des oliveraies en haie : ses polyphénols, pourquoi elle est plantée à côté de l'Arbequina, et ses parents.",
    h1: "Arbosana, l'olive des oliveraies en haie venue de Catalogne",
    lead: "L'Arbosana est une variété d'olive du Penedès, en Catalogne. C'est un petit arbre qui entre en production tôt et produit chaque année. Les oléiculteurs la plantent en oliveraies en haie, des rangs serrés récoltés à la machine, en Espagne, en Californie et ailleurs.",
    region: "Penedès, Catalogne",
    flavour: "",
    notes: [],
    facts: [
      { label: "Origine", text: "Penedès, Catalogne", source: "ioc-arbosana" },
      { label: "Surface plantée", text: "16 681 ha en Espagne (2024)", source: "esyrce2024" },
      { label: "Maturation", text: "Tardive", source: "ioc-arbosana" },
      { label: "Arbre", text: "Petit et dense ; entre en production très tôt, produit abondamment et chaque année", source: "ioc-arbosana" },
      { label: "Maladies et ravageurs", text: "Fortement résistante à l'œil de paon", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "L'Arbosana est plantée avec l'Arbequina en oliveraies en haie",
        blocks: [
          { p: "L'Arbequina et l'Arbosana sont les deux variétés traditionnelles les plus plantées en oliveraies en haie ([catalogue du COI](https://worldolivecatalogue.internationaloliveoil.org/en/document/module-2-variability/cultivar-suitability-different-olive-growing-systems)). Les deux appartiennent à des groupes de pollinisation opposés : elles se pollinisent donc l'une l'autre ([Mariotti et al., 2021](https://doi.org/10.1111/eva.13175))." },
          { p: "L'[Arbequina](/fr/varietes-olives/arbequina) est aussi la mère de l'Arbosana. Son père est probablement la Vaneta, une variété locale de la même zone ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "L'huile d'Arbosana contient le plus de polyphénols quand elle est cueillie tôt",
        blocks: [
          { p: "Dans une oliveraie en haie de Californie, l'huile d'Arbosana contenait jusqu'à 420 mg/kg de polyphénols aux récoltes les plus précoces et environ 110 mg/kg début décembre ([Polari et al., 2021](https://doi.org/10.3390/agronomy11020313))." },
          { p: "Dans le verger de Cordoue de 44 variétés, toutes cueillies au même degré de maturité, elle s'est classée 41e ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
    ],
  },

  "picholine-marocaine": {
    title: "Huile d'olive Picholine marocaine : polyphénols, goût et origine",
    description: "La Picholine marocaine, l'olive de la plupart des oliveraies du Maroc : son huile, ses olives de table et ce qui la distingue de la Picholine française.",
    h1: "Picholine marocaine, l'olive du Maroc",
    lead: "La Picholine marocaine est la principale variété d'olive du Maroc, sur la plupart des oliviers du pays. Elle pousse des montagnes jusqu'au sud aride et donne à la fois de l'huile et des olives de table. Son huile est moyennement fruitée et équilibrée, avec de la tomate et du cardon.",
    region: "Tout le Maroc",
    flavour: "Moyennement fruitée et équilibrée, avec de la tomate, du cardon et une texture onctueuse",
    notes: ["Tomate", "Cardon", "Texture onctueuse"],
    facts: [
      { label: "Part", text: "Environ 80 % des oliveraies du Maroc selon le catalogue du COI ; plus de 96 % de ses oliviers selon l'étude du COI de 2012", source: "ioc-picholine-marocaine" },
      { label: "Climat", text: "Tolère la sécheresse et la chaleur", source: "ioc-drought" },
      { label: "Olive de table", text: "Utilisée verte, tournante et noire", source: "ioc-picholine-marocaine" },
      { label: "Pollinisation", text: "Libère beaucoup de pollen ; bon pollinisateur", source: "ioc-picholine-marocaine" },
      { label: "Maladies et ravageurs", text: "Fortement sensible à l'œil de paon", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "La Picholine marocaine et la Picholine française sont deux variétés différentes",
        blocks: [
          { p: "La Picholine marocaine partage son nom avec la [Picholine](/fr/varietes-olives/picholine) du Languedoc, en France. L'ADN distingue les deux ; elles appartiennent aussi à des groupes de pollinisation opposés ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Une étude ADN de 2026 lui attribue pour parents deux variétés andalouses, la Gordal Sevillana et la Lechín de Granada. La [Cornicabra](/fr/varietes-olives/cornicabra) a les deux mêmes parents ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "L'huile d'Ouezzane est faite de Picholine marocaine seule",
        blocks: [
          { p: "L'huile protégée d'Ouezzane, dans le nord du Maroc, ne peut être faite qu'à partir de Picholine marocaine. Elle doit contenir au moins 200 mg/kg de polyphénols ([IG Ouezzane, 2013](https://www.wipo.int/wipolex/fr/text/580719))." },
          { p: "Son huile reste fluide jusqu'à −12 °C ([catalogue du COI](https://worldolivecatalogue.internationaloliveoil.org/en/variety/marocco/picholine-marocaine))." },
        ],
      },
    ],
  },

  cobrancosa: {
    title: "Huile d'olive Cobrançosa : polyphénols, goût et origine",
    description: "La Cobrançosa, l'olive de Trás-os-Montes : son huile verte et poivrée et ses polyphénols, parmi les plus élevés des variétés portugaises.",
    h1: "Cobrançosa, l'olive du nord du Portugal",
    lead: "La Cobrançosa est une variété d'olive de Trás-os-Montes, dans le nord-est du Portugal, aujourd'hui cultivée dans tout le pays. Son huile est verte et fruitée, avec de la tomate, du chou et de la pomme verte. Son amertume est moyenne et son piquant net.",
    region: "Trás-os-Montes",
    flavour: "Fruité vert, avec de la tomate, du chou et de la pomme verte ; amertume et piquant moyens",
    notes: ["Tomate", "Chou", "Pomme verte"],
    facts: [
      { label: "Origine", text: "Trás-os-Montes, nord-est du Portugal", source: "oliveira2025" },
      { label: "Maturation", text: "Moyenne ; environ deux semaines après la Galega", source: "ferro2020" },
      { label: "Rendement en huile", text: "18–22 % du poids du fruit", source: "oliveira2025" },
      { label: "Climat", text: "Tolère la chaleur et le froid ; sensible à la sécheresse et au sel", source: "ioc-portugal2012" },
      { label: "Arbre", text: "Produit abondamment et s'autopollinise", source: "ioc-portugal2012" },
    ],
    sections: [
      {
        h2: "La Cobrançosa avait le plus de polyphénols de 7 variétés portugaises",
        blocks: [
          { p: "Dans des huiles extraites en laboratoire à partir d'olives de Trás-os-Montes et de Beira Interior, la Cobrançosa contenait environ 700 mg/kg de polyphénols, le plus des 7 variétés portugaises testées. Elle avait aussi le fruité vert le plus intense ([Oliveira, mémoire de master](https://bibliotecadigital.ipb.pt/server/api/core/bitstreams/a21d25a6-b9a7-4391-9f06-b4620226fd8d/content))." },
          { ul: [
            { k: "Finition", t: "poisson grillé, morue salée, salades de tomates, légumes verts." },
          ] },
        ],
      },
      {
        h2: "La Cobrançosa est assemblée avec la Galega dans les huiles protégées du Portugal",
        blocks: [
          { p: "L'huile du Ribatejo doit contenir au moins 55 % de [Galega](/fr/varietes-olives/galega), avec au plus 45 % de Cobrançosa ([AOP Ribatejo](https://tradicional.dgadr.gov.pt/images/prod_imagens/azeites/docs/ce_az_ribatejo.pdf))." },
          { p: "Dans une exploitation de l'Alentejo, la Cobrançosa a été cueillie deux semaines après la Galega, avec des fruits presque deux fois plus gros ([Ferro et al., 2020](https://doi.org/10.3390/app10113930))." },
        ],
      },
    ],
  },

  chemlali: {
    title: "Huile d'olive Chemlali : polyphénols, goût et origine",
    description: "La Chemlali, l'olive de Sfax et de la plus grande partie de la Tunisie : son huile douce, son fruit minuscule et la forêt d'oliviers de Sfax.",
    h1: "Chemlali, l'olive de Sfax",
    lead: "La Chemlali est la principale variété d'olive de Tunisie, sur 56 % de ses terres oléicoles. Elle vient de Sfax. Elle pousse dans tout le centre et le sud de la Tunisie, où elle supporte la sécheresse, la chaleur et le sel. Son fruit pèse environ 1 g. Son huile est fruitée et douce, avec de l'amande verte.",
    region: "Sfax, centre de la Tunisie",
    flavour: "Fruitée et douce, avec de l'amande verte et parfois de la tomate",
    notes: ["Amande verte", "Tomate"],
    facts: [
      { label: "Part", text: "56 % des terres oléicoles de Tunisie et 69 % de ses oliviers", source: "ioc-chemlali" },
      { label: "Maturation", text: "Précoce ; récoltée dès octobre", source: "ioc-chemlali" },
      { label: "Fruit", text: "Environ 1 g, parmi les plus petits de toutes les variétés", source: "zarrouk2009" },
      { label: "Climat", text: "Tolère la sécheresse, la chaleur et le sel", source: "ioc-chemlali" },
      { label: "Maladies et ravageurs", text: "Extrêmement sensible à la verticilliose", source: "ioc-chemlali" },
    ],
    sections: [
      {
        h2: "La Chemlali pousse dans la forêt d'oliviers de Sfax, à 17 arbres par hectare",
        blocks: [
          { p: "Autour de Sfax, les oliviers de Chemlali poussent sans irrigation à 24 m les uns des autres, soit environ 17 arbres par hectare. Cette plantation est connue sous le nom de forêt d'oliviers de Sfax ([catalogue du COI](https://worldolivecatalogue.internationaloliveoil.org/en/variety/tunisia/chemlali-sfax))." },
          { p: "La variété est parente d'autres variétés : une étude ADN de 2026 en fait l'un des parents de la Barnea israélienne et de six variétés égyptiennes ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "L'huile de Chemlali d'une récolte d'octobre contenait 730 à 890 mg/kg de polyphénols",
        blocks: [
          { p: "Dans un verger du centre de la Tunisie, cueillie en octobre, l'huile de Chemlali contenait 730 à 890 mg/kg de polyphénols ([Guerfel et al., 2012](https://doi.org/10.3989/gya.010712))." },
          { p: "L'huile protégée de Monastir, sur la côte est de la Tunisie, doit contenir au moins 98 % de Chemlali ([IP Monastir, 2010](https://faolex.fao.org/docs/pdf/tun107155.pdf))." },
        ],
      },
    ],
  },

  tsounati: {
    title: "Huile d'olive Tsounati : polyphénols, goût et origine",
    description: "La Tsounati, l'olive de montagne de l'ouest de la Crète : sa récolte tardive, sa résistance au froid et son huile.",
    h1: "Tsounati, l'olive de montagne de Crète",
    lead: "La Tsounati est une variété d'olive de l'ouest de la Crète et du sud du Péloponnèse, aussi appelée Mastoidis et, en Laconie, Athinolia. Elle supporte le froid : en Crète, elle pousse donc plus haut que la Koroneiki. Ses olives sont cueillies tard, à partir de fin décembre.",
    region: "Ouest de la Crète",
    flavour: "Fruitée, avec un arôme d'olive fruité, une amertume et un piquant doux",
    notes: [],
    facts: [
      { label: "Part", text: "15–20 % des oliveraies de Grèce, selon l'estimation du COI", source: "ioc-tsounati" },
      { label: "Maturation", text: "Tardive ; récoltée dès fin décembre, en montagne jusqu'en avril", source: "pdo-selino" },
      { label: "Climat", text: "Supporte le froid ; sensible à la chaleur", source: "ioc-tsounati" },
      { label: "Olive de table", text: "Utilisée verte et en olives noires salées", source: "ioc-tsounati" },
      { label: "Maladies et ravageurs", text: "Extrêmement sensible à la verticilliose", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "En Crète, la Tsounati pousse au-dessus de 500 m, là où s'arrête la Koroneiki",
        blocks: [
          { p: "À Selino, dans l'ouest de la Crète, la [Koroneiki](/fr/varietes-olives/koroneiki) est cultivée jusqu'à environ 500 m. Plus haut, les oléiculteurs plantent la Tsounati parce qu'elle supporte le froid ([AOP Selino, 2009](http://publications.europa.eu/resource/cellar/13d6b292-61d7-4be1-9705-7de5fff4f52e))." },
          { p: "Sa récolte commence fin décembre, s'interrompt pendant les semaines les plus froides et se termine en avril. L'huile protégée de Selino contient au moins 60 % de Tsounati et au plus 40 % de Koroneiki." },
        ],
      },
      {
        h2: "Les huiles grecques vendues comme Athinolia contiennent en moyenne plus de polyphénols que la Koroneiki",
        blocks: [
          { p: "Mesurées par RMN, une méthode qui compte des polyphénols précis, les huiles grecques vendues comme Athinolia atteignaient en moyenne 585 mg/kg. Les huiles de Koroneiki atteignaient en moyenne 434 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115))." },
          { p: "La fiche du COI sur la Tsounati note que la Crète compte de nombreux oliviers vieux de plusieurs milliers d'années qui portent encore des fruits ([catalogue du COI](https://worldolivecatalogue.internationaloliveoil.org/en/variety/greece/tsounati))." },
        ],
      },
    ],
  },

  taggiasca: {
    title: "Huile d'olive Taggiasca : polyphénols, goût et origine",
    description: "La Taggiasca, l'olive de Ligurie : son huile douce aux notes d'amande, ses polyphénols selon des études publiées et l'ADN qu'elle partage avec le Frantoio.",
    h1: "Taggiasca, l'olive de Ligurie",
    lead: "La Taggiasca est la principale variété d'olive de la Ligurie occidentale, la côte entre Savone et la frontière française. Elle donne à la fois de l'huile et des olives de table. Son huile a un goût d'amande fraîche, avec un peu d'herbe et d'artichaut. Son amertume et son piquant sont légers.",
    region: "Ligurie occidentale",
    flavour: "Amande fraîche, avec un peu d'herbe et d'artichaut ; amertume et piquant légers",
    notes: ["Amande fraîche", "Herbe", "Artichaut"],
    facts: [
      { label: "Part", text: "Environ 90 % des oliviers de la province d'Imperia", source: "rellini2022" },
      { label: "Maturation", text: "Tardive et lente ; récoltée de novembre à février", source: "italia-taggiasca" },
      { label: "Arbre", text: "Récoltes abondantes et régulières ; s'autopollinise en partie", source: "oleadb-taggiasca" },
      { label: "Climat", text: "Sensible au gel", source: "pgi-taggiasche" },
      { label: "Maladies et ravageurs", text: "Sensible à la mouche de l'olive, à l'œil de paon et à la tuberculose de l'olivier", source: "liguria2006" },
    ],
    sections: [
      {
        h2: "Presque toute l'huile Riviera Ligure vient de la Taggiasca",
        blocks: [
          { p: "Riviera Ligure est l'huile protégée de Ligurie. Une année moyenne, elle est presque entièrement pressée à partir de Taggiasca ([AOP Riviera Ligure, 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2023.078.01.0014.01.ENG)). Les oléiculteurs y récoltent traditionnellement jusque tard dans la saison, ce qui rend l'huile plus douce." },
          { ul: [{ k: "Crue", t: "pesto, salades, poisson vapeur." }, { k: "Cuisson et pâtisserie", t: "légumes, marinades, gâteaux." }] },
        ],
      },
      {
        h2: "La Taggiasca et le Frantoio ont le même ADN",
        blocks: [
          { p: "2 études ADN sur des olives italiennes n'ont pas pu distinguer la Taggiasca du [Frantoio](/fr/varietes-olives/frantoio), la principale olive à huile de Toscane ([Mousavi et al., 2017](https://doi.org/10.3389/fpls.2017.01283) ; [D’Agostino et al., 2018](https://doi.org/10.1038/s41598-018-34207-y)). En Ligurie, l'olive porte le nom de la ville de Taggia, où des moines bénédictins ont planté les premiers arbres au Xe siècle ([IGP Olive taggiasche liguri, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
      {
        h2: "Les olives de table Taggiasca ont leur propre nom protégé depuis 2025",
        blocks: [
          { p: "Les Olive taggiasche liguri sont des olives Taggiasca cultivées en Ligurie et préparées en saumure pendant au moins 45 jours. Elles ont un goût doux avec une légère amertume, et la chair se détache facilement du noyau ([IGP Olive taggiasche liguri, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
    ],
  },
  carolea: {
    title: "Huile d'olive Carolea : polyphénols, goût et origine",
    description: "La Carolea, principale olive de Calabre : son huile herbacée, ses olives de table et l'huile de Lametia, faite presque entièrement de Carolea.",
    h1: "Carolea, l'olive de Calabre",
    lead: "La Carolea est la principale variété d'olive de Calabre, sur plus de 50 000 ha, surtout autour de Catanzaro. Elle donne à la fois de l'huile et des olives de table. Son huile est moyennement fruitée et herbacée, avec de l'artichaut et de l'amande fraîche. Son amertume et son piquant sont doux.",
    region: "Plaine de Lamezia, Calabre",
    flavour: "Herbacée, avec de l'artichaut et de l'amande fraîche ; amertume et piquant doux",
    notes: ["Herbe", "Artichaut", "Amande fraîche"],
    facts: [
      { label: "Surface plantée", text: "Plus de 50 000 ha", source: "ioc-carolea" },
      { label: "Maturation", text: "Tardive ; récoltée en novembre et décembre", source: "pdo-lametia" },
      { label: "Rendement en huile", text: "18–22 % du poids du fruit", source: "ioc-carolea" },
      { label: "Climat", text: "Tolère le froid et la sécheresse", source: "ioc-carolea" },
      { label: "Maladies et ravageurs", text: "Sensible à la mouche de l'olive", source: "ioc-carolea" },
    ],
    sections: [
      {
        h2: "L'huile de Lametia doit contenir au moins 90 % de Carolea",
        blocks: [
          { p: "L'huile protégée de Lametia, issue de la plaine autour de Lamezia Terme, doit contenir au moins 90 % de Carolea. Le reste vient d'arbres plantés parmi les Carolea pour les polliniser ([AOP Lametia, 2026](https://www.gazzettaufficiale.it/eli/gu/2026/07/30/175/sg/pdf))." },
          { p: "Le même cahier des charges indique que la variété est née près de Nicastro, aujourd'hui rattachée à Lamezia Terme. De là vient un autre de ses noms, Nicastrese." },
        ],
      },
      {
        h2: "Les polyphénols de la Carolea sont au plus haut en début de saison",
        blocks: [
          { p: "Une huile calabraise de Carolea issue d'une récolte de novembre contenait 716 mg/kg de polyphénols. La récolte de décembre a donné 450 mg/kg ([Piscopo et al., 2018](https://doi.org/10.9755/ejfa.2018.v30.i7.1739))." },
          { p: "Les huiles de Carolea du commerce, dans la base de données italienne des huiles monovariétales, allaient de 218 à 393 mg/kg ([Olimono](https://www.olimonovarietali.it/database/monovarietale?id=CAROLEA))." },
        ],
      },
    ],
  },

  maurino: {
    title: "Huile d'olive Maurino : polyphénols, goût et origine",
    description: "Le Maurino, le pollinisateur toscan : pourquoi il est planté parmi le Frantoio, le Leccino et le Moraiolo, son huile et ses polyphénols.",
    h1: "Maurino, le pollinisateur de la Toscane",
    lead: "Le Maurino est une variété d'olive de Toscane, l'une des cinq les plus plantées de la région. Les oléiculteurs le plantent parmi le Frantoio, le Leccino et le Moraiolo parce qu'il pollinise les trois. Son huile est verte et fruitée, avec de l'amande fraîche, de l'herbe et de l'artichaut. Son amertume et son piquant sont moyens.",
    region: "Toscane",
    flavour: "Fruité vert, avec de l'amande fraîche, de l'herbe et de l'artichaut ; amertume et piquant moyens",
    notes: ["Amande fraîche", "Herbe", "Artichaut"],
    facts: [
      { label: "Maturation", text: "Précoce", source: "ioc-maurino" },
      { label: "Rendement en huile", text: "Faible, 13–16 % du poids du fruit", source: "ioc-maurino" },
      { label: "Arbre", text: "Faible vigueur ; entre en production tôt, produit abondamment et chaque année", source: "ioc-maurino" },
      { label: "Pollinisation", text: "A besoin d'autres variétés ; pollinise le Frantoio, le Leccino et le Moraiolo", source: "saumitou2017" },
      { label: "Maladies et ravageurs", text: "Résiste à l'œil de paon et à la tuberculose de l'olivier", source: "ioc-maurino" },
    ],
    sections: [
      {
        h2: "Le Maurino pollinise le Frantoio, le Leccino et le Moraiolo",
        blocks: [
          { p: "Les variétés d'olivier se répartissent en deux groupes de pollinisation : une fleur ne donne un fruit qu'avec le pollen de l'autre groupe. Le [Frantoio](/fr/varietes-olives/frantoio), le [Leccino](/fr/varietes-olives/leccino) et le [Moraiolo](/fr/varietes-olives/moraiolo) appartiennent tous au premier groupe. Le Maurino appartient au second : il peut donc polliniser les trois ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Le COI le cite en premier parmi les pollinisateurs du Moraiolo et du Leccino ([COI, 2012](https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf))." },
        ],
      },
      {
        h2: "Le Maurino est l'une des rares variétés italiennes anciennes adaptées aux oliveraies en haie",
        blocks: [
          { p: "Le Maurino entre en production tôt et donne une récolte chaque année sur un arbre de faible vigueur. Dans une oliveraie en haie d'Ombrie, plantée à environ 1 480 arbres par hectare, il a donné plus d'olives par arbre lors de sa quatrième année que le Leccino et l'[Arbequina](/fr/varietes-olives/arbequina) ([Proietti et al., 2015](https://doi.org/10.1590/0103-9016-2014-0037))." },
        ],
      },
    ],
  },
};
