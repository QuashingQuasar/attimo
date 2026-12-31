// Per-variety German text for the olive variety atlas, translated from
// en.varieties.ts (round 10, 21 Dec 2026). Sources are keys of SOURCES in
// ../data.ts. ATTIMO lab values in prose change every harvest: see
// ~/brain/Attimo/content-update-register.md.
import type { VarietyContent } from "../types";

export const varieties: VarietyContent["varieties"] = {
  coratina: {
    title: "Coratina-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Coratina, die Olive Apuliens: ihr Geschmack, ihre Polyphenolspanne aus veröffentlichten Studien und jedes Coratina-Öl im Polyphenol-Index mit seinen Laborwerten.",
    h1: "Coratina, die bittere und pfeffrige Olive Apuliens",
    lead: "Coratina ist eine Olivensorte von der Murgia-Hochebene in Apulien, Süditalien. Ihr Öl gehört zu den bittersten und pfeffrigsten aller Sorten, weil es mehr Polyphenole enthält als die meisten: In Italiens nationaler Datenbank sortenreiner Öle hat Coratina den höchsten Durchschnitt der italienischen Sorten in diesem Atlas.",
    region: "Murgia-Hochebene, Apulien",
    flavour: "Bitter und pfeffrig, mit grüner Tomate, Artischocke und frisch gemähtem Gras",
    notes: ["Grüne Tomate", "Artischocke", "Frisch gemähtes Gras"],
    facts: [
      { label: "Anbaufläche", text: "Rund 70.000 ha in Apulien, der Großteil in der Provinz Bari", source: "ioc-coratina" },
      { label: "Reife", text: "Spät, über mehrere Wochen verteilt", source: "ioc-coratina" },
      { label: "Ölausbeute", text: "20–23 % des Fruchtgewichts, je nach Erntezeitpunkt", source: "ioc-coratina" },
      { label: "Baum", text: "Schwache bis mittlere Wuchskraft, geringe Selbstfruchtbarkeit", source: "ioc-coratina" },
      { label: "Schädlinge und Klima", text: "Verträgt Kälte; sehr anfällig für die Olivenfliege", source: "ioc-coratina" },
      { label: "Auch genannt", text: "Cima di Corato, Racemo, Racioppa", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Coratina schmeckt bitter und pfeffrig wegen ihrer Polyphenole",
        blocks: [
          { p: "Coratina hat ihren Namen von Corato, einer Stadt auf der Murgia-Hochebene nordwestlich von Bari. Ihr Öl schmeckt nach grüner Tomate, Artischocke und frisch gemähtem Gras, mit kräftiger Bitterkeit und einem pfeffrigen Kratzen hinten im Hals." },
          { p: "Beide Empfindungen kommen von Polyphenolen. Oleocanthal verursacht das Brennen im Hals. Oleacein und verwandte Verbindungen geben die Bitterkeit." },
          { p: "Über drei Saisons nebeneinander in einem spanischen Versuchsgarten angebaut, bildete Coratina mehr Polyphenole als [Koroneiki](/de/olivensorten/koroneiki), [Chétoui](/de/olivensorten/chetoui), [Frantoio](/de/olivensorten/frantoio), [Arbequina](/de/olivensorten/arbequina) und [Picual](/de/olivensorten/picual) ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Coratina roh verwenden, auf Speisen, die ihre Bitterkeit tragen",
        blocks: [
          { ul: [
            { k: "Zum Verfeinern", t: "gegrilltes Gemüse, Bruschetta, Bohnen- und Linsensuppen, ein Steak." },
            { k: "Kochen", t: "funktioniert. Hitze baut einen Teil der Polyphenole ab, deshalb behält das rohe Öl am meisten davon." },
            { k: "Frische", t: "Bitterkeit und Pfeffer sind in den ersten Monaten nach der Ernte im Oktober am stärksten. Mit dem Alter des Öls werden sie milder." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Coratina ist eine früh geerntete Coratina aus Apulien",
        blocks: [
          { p: "[ATTIMO Coratina](/de/product/coratina) wird im Oktober grün geerntet und innerhalb von Stunden gepresst. Die Ernte 2026/27 ergab 1.094 mg/kg Gesamtpolyphenole nach IOC-Methode 2 ([Laborbericht](/de/zertifikate/coratina-2627-hplc-2026-11))." },
        ],
      },
    ],
  },

  peranzana: {
    title: "Peranzana-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Peranzana, die Olive Nordapuliens: ihr Geschmack, ihre Herkunft und die Peranzana-Öle im Polyphenol-Index mit ihren Laborwerten.",
    h1: "Peranzana, die leichte und fruchtige Olive Nordapuliens",
    lead: "Peranzana ist eine Olivensorte aus der Tavoliere-Ebene um San Severo und Foggia im Norden Apuliens. Sie ergibt ein leichtes, fruchtiges Öl mit Noten von weißem Obst und gerösteter Mandel.",
    region: "Tavoliere-Ebene, Nordapulien",
    flavour: "Leicht und fruchtig: weißes Obst, knackiger Salat und geröstete Mandel, mit sanftem, pfeffrigem Abgang",
    notes: ["Weißes Obst", "Knackiger Salat", "Geröstete Mandel"],
    facts: [
      { label: "Anbaufläche", text: "5.000–6.000 ha in Apulien, vor allem im Nordwesten der Provinz Foggia", source: "ioc-peranzana" },
      { label: "Auch genannt", text: "Provenzale, Provenzana, Francese, Tondina", source: "muzzalupo2012" },
      { label: "Anderswo", text: "Auf Sardinien wächst derselbe Genotyp als Bosana, die Hauptsorte der Insel", source: "ioc-peranzana" },
      { label: "Ölausbeute", text: "Rund 15 % des Fruchtgewichts", source: "ioc-peranzana" },
      { label: "Baum", text: "Mittlere Wuchskraft, trägt spät erste Früchte, kaum selbstfruchtbar", source: "ioc-peranzana" },
      { label: "Tafelolive", text: "Auch als Tafelolive eingelegt, verkauft als Peranzana Alta Daunia", source: "speranza2022" },
    ],
    sections: [
      {
        h2: "Peranzana heißt auch Provenzale, nach ihrer Herkunft aus der Provence",
        blocks: [
          { p: "Peranzana wächst um San Severo im Norden Apuliens, wo sie nach ihrer Herkunft aus der französischen Provence auch Provenzale heißt. Sie dient als Ölolive und als Tafelolive." },
          { p: "Die Tavoliere-Ebene liegt zwischen dem Gargano-Vorgebirge im Osten und den Dauni-Bergen im Westen. Ihre Sommer sind lang, heiß und trocken." },
        ],
      },
      {
        h2: "Peranzana für jeden Tag, roh oder gekocht",
        blocks: [
          { ul: [
            { k: "Roh", t: "Salate, roher Fisch und Tatar, frische Pasta." },
            { k: "Gekocht", t: "mariniertes Gemüse, Brathähnchen, Fisch aus dem Ofen." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Peranzana stammt aus einem kleinen Familienhain in Nordapulien",
        blocks: [
          { p: "[ATTIMO Peranzana](/de/product/peranzana) wird Anfang Oktober grün geerntet und innerhalb von Stunden gepresst. Die Ernte 2026/27 ergab 598 mg/kg Gesamtpolyphenole nach IOC-Methode 2 ([Laborbericht](/de/zertifikate/peranzana-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  frantoio: {
    title: "Frantoio-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Frantoio, die klassische Olive der Toskana: ihr Geschmack, ihre Polyphenolspanne aus veröffentlichten Studien und wo sie heute wächst.",
    h1: "Frantoio, die klassische Olive der Toskana",
    lead: "Frantoio ist die wichtigste Ölolive der Toskana. Inzwischen wird sie in allen Olivenanbaugebieten der Welt gepflanzt. Ihr Öl ist grasig und ausgewogen, mit frisch gemähtem Gras, grünem Apfel und einem leicht pfeffrigen Abgang.",
    region: "Toskana",
    flavour: "Grasig und ausgewogen, mit frisch gemähtem Gras, grünem Apfel und einem leicht pfeffrigen Abgang",
    notes: ["Frisch gemähtes Gras", "Grüner Apfel", "Leichter Pfeffer"],
    facts: [
      { label: "Anbau", text: "Toskana, Umbrien, Ligurien und Apulien, unter lokalen Namen wie Correggiolo; außerdem Olivenregionen weltweit", source: "ioc-frantoio" },
      { label: "Reife", text: "Mittel bis spät, über mehrere Wochen verteilt", source: "ioc-frantoio" },
      { label: "Ölausbeute", text: "Rund 18 % des Fruchtgewichts", source: "ioc-frantoio" },
      { label: "Baum", text: "Starke Wuchskraft, hohe und regelmäßige Erträge, hohe Selbstfruchtbarkeit", source: "ioc-frantoio" },
      { label: "Schädlinge und Klima", text: "Anfällig für Pfauenaugenkrankheit, Olivenknotenkrankheit und Olivenfliege; mittel anfällig für Kälte", source: "ioc-frantoio" },
    ],
    sections: [
      {
        h2: "Frantoio ergibt ein ausgewogenes Öl, das zu den meisten Speisen passt",
        blocks: [
          { p: "Frantoio-Öl ist grasig und leicht fruchtig, mit einer Bitterkeit und einem pfeffrigen Abgang, die im Verhältnis bleiben. Es eignet sich roh wie zum Kochen: Salate, gegrillter Fisch, Gemüse, Suppen und Brot." },
        ],
      },
      {
        h2: "Klassisches toskanisches Öl verbindet Frantoio mit Leccino und Moraiolo",
        blocks: [
          { p: "In toskanischen Hainen stehen oft drei Sorten, die zusammen geerntet und gepresst werden. Jede bringt etwas in den Verschnitt ein:" },
          { ul: [
            { k: "Frantoio", t: "der grasige, ausgewogene Kern." },
            { k: "[Leccino](/de/olivensorten/leccino)", t: "ein milderes, weicheres Öl." },
            { k: "[Moraiolo](/de/olivensorten/moraiolo)", t: "Bitterkeit und Pfeffer." },
          ] },
          { p: "Sortenrein zeigt Frantoio ihr eigenes Profil aus Gras und grünem Apfel, ohne die mildernde Leccino." },
        ],
      },
    ],
  },

  leccino: {
    title: "Leccino-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Leccino, die milde Olive der Toskana: ihr Geschmack, ihre Polyphenolspanne aus veröffentlichten Studien und warum sie weltweit gepflanzt wird.",
    h1: "Leccino, die milde und anpassungsfähige Olive der Toskana",
    lead: "Leccino ist eine Olivensorte aus der Toskana, die ein mildes, weiches Öl mit frischer Mandel und leichter Fruchtigkeit ergibt. Sie wird weit über die Toskana hinaus gepflanzt, weil der Baum jedes Jahr reich trägt. Außerdem widersteht sie Xylella, dem Bakterium hinter dem Olivensterben im Süden Apuliens.",
    region: "Toskana",
    flavour: "Mild und weich, mit frischer Mandel, leichter Frucht und einer feinen Süße",
    notes: ["Frische Mandel", "Leichte Frucht", "Feine Süße"],
    facts: [
      { label: "Anbau", text: "Toskana und große Teile Mittelitaliens; in jüngerer Zeit auch in Umbrien, Apulien und neueren Olivenländern gepflanzt", source: "ioc-leccino" },
      { label: "Reife", text: "Früh", source: "ioc-leccino" },
      { label: "Ölausbeute", text: "Rund 18 % des Fruchtgewichts", source: "ioc-leccino" },
      { label: "Baum", text: "Starke Wuchskraft, hohe und regelmäßige Erträge; selbststeril, braucht also eine andere Sorte in der Nähe zur Bestäubung", source: "ioc-leccino" },
      { label: "Schädlinge und Klima", text: "Mäßig tolerant gegenüber Kälte und Verticillium-Welke; mäßig anfällig für die Olivenfliege", source: "ioc-leccino" },
      { label: "Xylella", text: "Resistent gegen Xylella fastidiosa, das Bakterium hinter dem Olivensterben im Süden Apuliens", source: "surano2023" },
    ],
    sections: [
      {
        h2: "Leccino-Öl ist mild: sanfte Bitterkeit, zurückhaltender Pfeffer",
        blocks: [
          { p: "Leccino ergibt ein weiches Öl mit frischer Mandel und leichter Frucht. Die Bitterkeit ist sanft und der Pfeffer zurückhaltend, sodass das Öl ein Gericht unterstützt, ohne es zu dominieren." },
          { ul: [
            { k: "Passt zu", t: "Fisch, gedämpftem Gemüse, leichten Saucen; auch zum Backen." },
            { k: "Polyphenole", t: "niedriger als bei Frantoio oder Coratina, außer die Oliven werden früh geerntet." },
          ] },
        ],
      },
      {
        h2: "Leccino macht den klassischen toskanischen Verschnitt milder",
        blocks: [
          { p: "In der Toskana wird Leccino meist zusammen mit [Frantoio](/de/olivensorten/frantoio) und [Moraiolo](/de/olivensorten/moraiolo) gepresst. Sie bringt die milde, runde Seite in den Verschnitt." },
        ],
      },
    ],
  },

  moraiolo: {
    title: "Moraiolo-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Moraiolo, die Olive der Toskana und Umbriens: ihr bitterer, pfeffriger Geschmack, ihre Polyphenolspanne aus veröffentlichten Studien und ihr Platz in den Ölen der Region.",
    h1: "Moraiolo, die bittere und pfeffrige Olive der Toskana und Umbriens",
    lead: "Moraiolo ist eine Olivensorte aus den Hügeln der Toskana und Umbriens. Ihr Öl ist kräftig pfeffrig und bitter, mit frischer Artischocke und grünem Blatt.",
    region: "Umbrien und die Hügel der Toskana",
    flavour: "Pfeffrig und bitter, mit frischer Artischocke, grünem Blatt und einem langen bitteren Abgang",
    notes: ["Frische Artischocke", "Grünes Blatt", "Lange Bitterkeit"],
    facts: [
      { label: "Herkunft", text: "Toskana", source: "muzzalupo2012" },
      { label: "Baum", text: "Mittlere Wuchskraft, für Öl angebaut", source: "muzzalupo2012" },
      { label: "Auch genannt", text: "Carboncella, Marinello, Morellino, Ogliolo, Oliva tonda", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Moraiolo bringt Bitterkeit und Pfeffer in die Öle Mittelitaliens",
        blocks: [
          { p: "In Mittelitalien wächst Moraiolo neben [Frantoio](/de/olivensorten/frantoio) und [Leccino](/de/olivensorten/leccino). Leccino ist mild, Frantoio ausgewogen, Moraiolo die bittere, pfeffrige Sorte. Sie gibt vielen umbrischen und toskanischen Ölen ihre Intensität." },
          { p: "In einem Versuchsgarten in den Marken, in dem 11 Sorten unter denselben Bedingungen wuchsen und gepresst wurden, enthielt das Moraiolo-Öl am meisten Oleocanthal, die Verbindung hinter dem pfeffrigen Kratzen im Hals ([Di Lecce et al., 2020](https://doi.org/10.3390/foods9070904))." },
        ],
      },
      {
        h2: "Sortenrein ist Moraiolo ein intensives Öl zum Verfeinern",
        blocks: [
          { ul: [
            { k: "Zum Verfeinern", t: "Bohnensuppen, gegrilltes Fleisch, Bruschetta, bitteres Blattgemüse." },
            { k: "Frische", t: "wie jedes intensive Öl ist es in den Monaten nach der Herbsternte am kräftigsten." },
          ] },
        ],
      },
    ],
  },

  nocellara: {
    title: "Nocellara-del-Belice-Olivenöl: Polyphenole, Geschmack, Herkunft",
    description: "Nocellara del Belice, die Olive Westsiziliens: ihr Geschmack, ihre Polyphenolwerte und ihr Doppelleben als Tafelolive.",
    h1: "Nocellara del Belice, die fruchtige Olive Westsiziliens",
    lead: "Nocellara del Belice ist eine Olivensorte aus dem Belice-Tal im Westen Siziliens. Ihr Öl ist fruchtig und rund, mit grüner Mandel, frischen Kräutern und reifer Tomate.",
    region: "Belice-Tal, Westsizilien",
    flavour: "Fruchtig und rund, mit grüner Mandel, frischen Kräutern und reifer Tomate",
    notes: ["Grüne Mandel", "Frische Kräuter", "Reife Tomate"],
    facts: [
      { label: "Anbau", text: "Vor allem das Belice-Tal im Westen Siziliens", source: "ioc-nocellara" },
      { label: "Reife", text: "Spät", source: "ioc-nocellara" },
      { label: "Ölausbeute", text: "18–19 % des Fruchtgewichts", source: "ioc-nocellara" },
      { label: "Baum", text: "Mittlere Wuchskraft, selbststeril", source: "ioc-nocellara" },
      { label: "Schädlinge und Klima", text: "Anfällig für Trockenheit; sehr anfällig für Olivenfliege, Pfauenaugenkrankheit und Olivenknotenkrankheit", source: "ioc-nocellara" },
      { label: "Tafelolive", text: "Festes, knackiges Fruchtfleisch, gut geeignet für grüne Tafeloliven", source: "ioc-nocellara" },
    ],
    sections: [
      {
        h2: "Nocellara ist Ölolive und eine der bekanntesten Tafeloliven Siziliens",
        blocks: [
          { p: "Die großen, leuchtend grünen Oliven, die im Feinkostladen als sizilianische Oliven verkauft werden, sind oft Nocellara del Belice. Das Öl teilt ihren Charakter: großzügig und fruchtig, mit genug Bitterkeit, um zu zeigen, dass es ein ernsthaftes Öl ist." },
        ],
      },
      {
        h2: "Nocellara passt, wo das Öl die Speise begleiten soll",
        blocks: [
          { ul: [
            { k: "Roh", t: "Fisch, Salate, frische Pasta, Mozzarella." },
            { k: "Gekocht", t: "Gemüse aus dem Ofen, Fisch, Tomatensaucen." },
          ] },
        ],
      },
      {
        h2: "ATTIMO verkaufte eine Nocellara del Belice aus der Ernte 2025/26",
        blocks: [
          { p: "ATTIMO Nocellara 2025/26 ergab 400 mg/kg Gesamtpolyphenole nach IOC-Methode 1. Die laboreigene Methode maß 137 mg/kg Oleocanthal und 209 mg/kg Oleacein ([Laborbericht](/de/zertifikate/nocellara-2526-hplc-2025-11)). Sie ist ausverkauft und kommt nicht zurück." },
        ],
      },
    ],
  },

  picholine: {
    title: "Picholine-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Picholine, die Olive von Nîmes und Südfrankreich: ihr Geschmack, ihre Oleocanthal-Werte aus veröffentlichten Studien und die Picholine-Öle im Polyphenol-Index.",
    h1: "Picholine, die frische und grasige Olive Südfrankreichs",
    lead: "Picholine ist eine Olivensorte aus dem Gard, rund um Nîmes im Languedoc. Sie ist die Hauptsorte des geschützten Öls von Nîmes. Ihr Öl ist frisch und grasig, mit grünem Apfel, Artischocke und einem klaren, pfeffrigen Abgang.",
    region: "Gard, Languedoc und Provence",
    flavour: "Frisch und grasig, mit grünem Apfel, Artischocke und einem klaren, pfeffrigen Abgang",
    notes: ["Gras", "Grüner Apfel", "Artischocke"],
    facts: [
      { label: "Heimat", text: "Der Gard rund um Nîmes, wo sie zuerst Collias hieß", source: "culture2020" },
      { label: "Name", text: "Möglicherweise nach den Brüdern Picholini, die im 18. Jahrhundert bei Collias ein Verfahren zum Einlegen entwickelten", source: "culture2020" },
      { label: "Geschütztes Öl", text: "Huile d'olive de Nîmes AOP muss mindestens 70 % Picholine enthalten", source: "culture2020" },
      { label: "Reife", text: "Dezember bis Januar im Gard", source: "grab2013" },
      { label: "Auch genannt", text: "Collias, Coiasse, Olive de Nîmes", source: "ioc-picholine" },
    ],
    sections: [
      {
        h2: "Picholine ist Tafelolive und Ölolive",
        blocks: [
          { p: "Die schlanken grünen Oliven, die in Frankreich zum Aperitif serviert werden, sind meist Picholine. Zu Öl gepresst ergibt dieselbe Frucht ein frisches, kräutriges Öl mit maßvoller Bitterkeit und maßvollem Pfeffer." },
          { p: "Keine Studie, die wir gefunden haben, nennt eine Spanne der Gesamtpolyphenole für französische Picholine. Eine zweijährige Studie an Picholine du Languedoc, angebaut in Marokko, maß 70–156 mg/kg Oleocanthal und 82–139 mg/kg Oleacein ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
        ],
      },
      {
        h2: "Picholine passt zur Küche Südfrankreichs",
        blocks: [
          { ul: [
            { k: "Roh", t: "Salade niçoise, frischer Ziegenkäse, gegrillter Fisch." },
            { k: "Gekocht", t: "Ratatouille, Gemüse, Fisch." },
          ] },
          { p: "Picholine marocaine, die Hauptolive Marokkos, ist trotz des Namens eine andere Sorte." },
        ],
      },
    ],
  },

  koroneiki: {
    title: "Koroneiki-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Koroneiki, die wichtigste Olive Griechenlands: ihr Geschmack, ihre Polyphenole in 2.649 griechischen Ölen und jedes Koroneiki-Öl im Polyphenol-Index mit seinen Laborwerten.",
    h1: "Koroneiki, die kleine Olive hinter dem meisten griechischen Olivenöl",
    lead: "Koroneiki ist die wichtigste Olivensorte Griechenlands, angebaut auf der Peloponnes und auf Kreta, auf der Hälfte oder mehr der Olivenflächen des Landes. Ihre kleine Frucht ergibt ein intensives Öl: fruchtig, bitter und pfeffrig, mit grünen Kräutern.",
    region: "Messenien (Peloponnes) und Kreta",
    flavour: "Intensiv fruchtig, bitter und pfeffrig, mit grünen Kräutern und manchmal einem Hauch tropischer Früchte",
    notes: ["Grüne Kräuter", "Tropische Früchte", "Pfeffer"],
    facts: [
      { label: "Anbaufläche", text: "50–60 % der griechischen Olivenflächen, vor allem auf Kreta und der Peloponnes", source: "ioc-koroneiki" },
      { label: "Anteil am griechischen Öl", text: "Rund 70 % des griechischen Olivenöls, nach einer Schätzung in der größten Studie griechischer Öle", source: "diamantakos2021" },
      { label: "Reife", text: "Früh bis mittel", source: "ioc-koroneiki" },
      { label: "Baum", text: "Mittlere Wuchskraft, kleine Frucht, hohe und regelmäßige Erträge; auch in Heckenanlagen gepflanzt", source: "ioc-koroneiki" },
      { label: "Schädlinge und Klima", text: "Verträgt Trockenheit; kälteempfindlich; resistent gegen Pfauenaugenkrankheit; sehr anfällig für Olivenknotenkrankheit", source: "ioc-koroneiki" },
    ],
    sections: [
      {
        h2: "Koroneiki gleicht ihre Bitterkeit mit Frucht aus",
        blocks: [
          { p: "Koroneiki-Oliven sind klein. Ihr Öl ist bitter und pfeffrig, mit einer Fruchtigkeit darunter, die ihm Rundheit gibt: grüne Kräuter und in manchen Ernten ein Hauch tropischer Früchte." },
          { p: "Nebeneinander mit 43 anderen Sorten in einem spanischen Versuchsgarten angebaut, bildete Koroneiki mehr Oleocanthal und Oleacein, die beiden am besten erforschten Polyphenole des Olivenöls, als Coratina, Frantoio oder Picual ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Koroneiki-Öle reichen von fast keinen Polyphenolen bis über 2.600 mg/kg",
        blocks: [
          { p: "Bei 2.649 griechischen Koroneiki-Ölen, gemessen per NMR, lag der Durchschnitt bei 434 mg/kg, und einzelne Öle reichten von nahezu null bis 2.637 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Der Erntezeitpunkt erklärt einen großen Teil dieser Streuung, weil die Polyphenole sinken, während die Oliven reifen." },
          { ul: [
            { k: "Zum Verfeinern", t: "griechischer Salat, gegrillter Fisch, Lamm, Bohnen." },
            { k: "Worauf achten", t: "ein Erntedatum und ein Laborbericht mit den Polyphenolen." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Manaki-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Manaki, die Olive von Korinthia, Argolis und Arkadien: ihr zartes, blumiges Öl und ihre Polyphenole in 261 griechischen Ölen.",
    h1: "Manaki, die zarte und blumige Olive der Peloponnes",
    lead: "Manaki ist eine Olivensorte von der Peloponnes in Griechenland, vor allem angebaut in Korinthia, Argolis und Arkadien. Ihr Öl ist zart und blumig, mit Kamille, frischen Kräutern und Mandel.",
    region: "Korinthia, Argolis und Arkadien, Peloponnes",
    flavour: "Zart und blumig, mit Kamille, frischen Kräutern, Mandel und weicher Frucht",
    notes: ["Kamille", "Frische Kräuter", "Mandel"],
    facts: [
      { label: "Anbau", text: "Die Peloponnes, vor allem Korinthia, Argolis und Arkadien", source: "revelou2021" },
      { label: "Polyphenole", text: "Der niedrigste Durchschnitt von 13 griechischen Sorten in einer Studie von fast 5.000 griechischen Ölen", source: "diamantakos2021" },
    ],
    sections: [
      {
        h2: "Manaki schmeckt nach Blüten, was bei Olivenöl selten ist",
        blocks: [
          { p: "Die meisten Olivenöle werden nach Bitterkeit, Pfeffer und Frucht beschrieben. Manaki riecht und schmeckt nach Kamille und Wiesenkräutern, mit einem weichen Mandelabgang." },
          { ul: [
            { k: "Passt zu", t: "Fisch, Frischkäse, leichten Salaten." },
          ] },
        ],
      },
      {
        h2: "Manaki enthält die wenigsten Polyphenole der griechischen Sorten",
        blocks: [
          { p: "In der größten Studie griechischer Olivenöle lagen 261 Manaki-Öle im Durchschnitt bei 260 mg/kg Polyphenolen per NMR, dem niedrigsten Wert von 13 griechischen Sorten ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Das passt zu ihrem milden Geschmack: Polyphenole machen Olivenöl bitter und pfeffrig." },
          { p: "[Koroneiki](/de/olivensorten/koroneiki) dominiert die griechischen Pflanzungen, deshalb ist sortenreine Manaki außerhalb Griechenlands schwer zu finden." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Kalamon-Olivenöl (Kalamata): Polyphenole, Geschmack, Herkunft",
    description: "Kalamon, die Kalamata-Olive: die griechische Sorte mit dem meisten Oleocanthal, ihre Polyphenole aus veröffentlichten Studien und jedes Kalamon-Öl im Polyphenol-Index.",
    h1: "Kalamon, die Kalamata-Olive, mit dem meisten Oleocanthal aller griechischen Sorten",
    lead: "Kalamon ist die Sorte hinter der dunklen, mandelförmigen Kalamata-Olive von der Peloponnes in Griechenland. Sie wird vor allem für den Tisch angebaut, ergibt aber auch ein Öl, das reicher an Oleocanthal ist als das jeder anderen griechischen Sorte.",
    region: "Messenien und Lakonien, Peloponnes",
    flavour: "Voll und fruchtig, mit reifer Frucht, Tomate und einem kräftigen, pfeffrigen Abgang",
    notes: ["Reife Frucht", "Tomate", "Kräftiger Pfeffer"],
    facts: [
      { label: "Anbau", text: "Messenien, Lakonien, Arkadien, Ilia, Ätolien-Akarnanien und Phthiotis", source: "ioc-kalamon" },
      { label: "Tafelolive", text: "Rund 24 % der griechischen Fläche für Tafeloliven, vor allem für schwarze Oliven nach griechischer Art", source: "ioc-kalamon" },
      { label: "Reife", text: "Spät", source: "ioc-kalamon" },
      { label: "Baum", text: "Starke Wuchskraft, große Frucht, mittlere Ölausbeute", source: "ioc-kalamon" },
      { label: "Schädlinge und Klima", text: "Resistent gegen Versalzung; mäßig resistent gegen Kälte; empfindlich gegenüber extremer Hitze", source: "ioc-kalamon" },
    ],
    sections: [
      {
        h2: "Kalamon-Öl enthält mehr Oleocanthal als jede andere griechische Sorte",
        blocks: [
          { p: "Oleocanthal ist das Polyphenol hinter dem pfeffrigen Kratzen im Hals. Bei 59 griechischen Kalamon-Ölen lag es im Durchschnitt bei 483 mg/kg per NMR, dem höchsten Wert von 13 griechischen Sorten ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). Das höchste einzelne griechische Öl dieser Studie, mit 4.003 mg/kg Gesamtpolyphenolen, war eine Kalamon." },
          { p: "In einem spanischen Versuchsgarten neben 43 anderen Sorten angebaut, bildete Kalamon erneut das meiste Oleocanthal aller 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Sortenreines Kalamon-Öl ist selten, weil die meisten Früchte eingelegt werden",
        blocks: [
          { p: "Kalamon wird vor allem für schwarze Tafeloliven angebaut, die als Kalamata-Oliven verkauft werden. Kalamon-Öl ist die Ausnahme, deshalb verkaufen es nur wenige Produzenten." },
          { ul: [
            { k: "Zum Verfeinern", t: "gegrilltes Fleisch und gegrillter Fisch, Tomaten, Bohnen, Brot." },
          ] },
        ],
      },
    ],
  },

  picual: {
    title: "Picual-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Picual, die Olive von Jaén und Spaniens Hauptsorte: ihr Geschmack, ihre Polyphenole aus veröffentlichten Studien und jedes Picual-Öl im Polyphenol-Index mit seinen Laborwerten.",
    h1: "Picual, die wichtigste Olive Spaniens, intensiv bei früher Ernte",
    lead: "Picual ist die wichtigste Olivensorte Spaniens, angebaut auf mehr als 850.000 Hektar in Andalusien und in fast jedem Hain in Jaén. Früh geerntet ergibt sie ein intensives Öl mit grüner Feige, Tomatenblatt und einem bitteren Abgang.",
    region: "Jaén, Andalusien",
    flavour: "Intensiv und leicht holzig, mit grüner Feige, Tomatenblatt und einem bitteren, leicht pfeffrigen Abgang",
    notes: ["Grüne Feige", "Tomatenblatt", "Holz"],
    facts: [
      { label: "Anbaufläche", text: "Mehr als 850.000 ha in Andalusien: 97 % der Olivenfläche in Jaén, rund 40 % in Córdoba und Granada", source: "ioc-picual" },
      { label: "Weltweit", text: "Die meistgepflanzte Olivensorte der Welt, rund ein Fünftel aller Olivenhaine", source: "olivaterm" },
      { label: "Reife", text: "Früh; die Frucht löst sich leicht vom Baum, was die maschinelle Ernte erleichtert", source: "ioc-picual" },
      { label: "Baum", text: "Mittlere Wuchskraft, trägt früh, hohe und regelmäßige Erträge", source: "ioc-picual" },
      { label: "Schädlinge und Klima", text: "Verträgt Kälte, Versalzung und nasse Böden; sehr anfällig für Pfauenaugenkrankheit und Verticillium-Welke", source: "ioc-picual" },
    ],
    sections: [
      {
        h2: "Picual gilt als Kochöl, weil sie meist spät geerntet wird",
        blocks: [
          { p: "Die Picual, die die meisten kennen, wird reif geerntet, wenn die Frucht am meisten Öl gibt. Spät geerntete Picual ist mild und ärmer an Polyphenolen. Zum Kochen eignet sie sich gut." },
          { p: "Grün geerntet ergibt dieselbe Sorte ein intensives Öl. Die Bitterkeit wird tiefer, der Geschmack voll und leicht holzig." },
        ],
      },
      {
        h2: "Picual ist eher bitter als pfeffrig",
        blocks: [
          { p: "Die meisten Polyphenole der Picual sind bittere Verbindungen, verwandt mit Oleuropein. Oleocanthal, die Verbindung hinter dem pfeffrigen Kratzen, ist niedrig: In einem spanischen Versuchsgarten mit 44 Sorten gehörte Picual zu denen mit dem wenigsten ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "ATTIMO Picual ist eine früh geerntete Picual aus Jaén",
        blocks: [
          { p: "[ATTIMO Picual](/de/product/picual) stammt aus einem kleinen Familienhain in Jaén und wird früh geerntet, um die Intensität zu bewahren. Die Ernte 2026/27 ergab 389 mg/kg Gesamtpolyphenole nach IOC-Methode 1 ([Laborbericht](/de/zertifikate/picual-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  arbequina: {
    title: "Arbequina-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Arbequina, die Olive Kataloniens: ihr mildes, buttriges Öl, ihre Polyphenole aus veröffentlichten Studien und warum Heckenanlagen sie pflanzen.",
    h1: "Arbequina, die milde Olive Kataloniens, weltweit in Heckenanlagen gepflanzt",
    lead: "Arbequina ist eine Olivensorte aus Arbeca in Katalonien. Ihr Öl ist mild und buttrig, mit grüner Banane, Apfel und frischer Mandel. Bitterkeit hat es fast keine.",
    region: "Arbeca, Katalonien",
    flavour: "Mild und buttrig, mit grüner Banane, Apfel und frischer Mandel",
    notes: ["Grüne Banane", "Apfel", "Frische Mandel"],
    facts: [
      { label: "Anbaufläche", text: "Die Hauptsorte Kataloniens; Grundlage der geschützten Öle Les Garrigues und Siurana", source: "ioc-arbequina" },
      { label: "Baum", text: "Geringe Wuchskraft, trägt früh, hohe und regelmäßige Erträge", source: "ioc-arbequina" },
      { label: "Heckenanlagen", text: "Die Hauptsorte superintensiver Heckenanlagen, maschinell geerntet", source: "diez2016" },
      { label: "Öl", text: "Hohe Ölausbeute; das Öl hält sich schlechter als die meisten", source: "ioc-arbequina" },
      { label: "Schädlinge und Klima", text: "Widersteht Kälte; verträgt Versalzung und Pfauenaugenkrankheit; empfindlich gegenüber Olivenfliege und Verticillium-Welke", source: "ioc-arbequina" },
    ],
    sections: [
      {
        h2: "Arbequina ist das Olivenöl, das am leichtesten gefällt",
        blocks: [
          { p: "Arbequina ist weich und leicht süß, mit fast keiner Bitterkeit. Ihr Pfeffer ist ein schwaches Kitzeln. Wer glaubt, Olivenöl nicht zu mögen, mag Arbequina oft." },
          { p: "Der Preis dafür sind die Polyphenole. In einer Studie in der Extremadura 2023/24 fiel Arbequina-Öl von 323 mg/kg aus grünen Oliven auf 150 mg/kg aus reifen, in jedem Stadium unter Picual aus derselben Gegend ([Martínez-Cañas et al., 2026](https://doi.org/10.3390/foods15040726))." },
        ],
      },
      {
        h2: "Kleine Bäume machten Arbequina zur Sorte moderner Heckenanlagen",
        blocks: [
          { p: "Arbequina-Bäume wachsen langsam und bleiben kompakt, deshalb lassen sie sich dicht in Reihen pflanzen, die eine Maschine aberntet. Sie ist die Hauptsorte dieser superintensiven Anlagen ([Díez et al., 2016](https://doi.org/10.3389/fpls.2016.01226))." },
          { ul: [
            { k: "Gut für", t: "Backen, leichtes Anbraten, Mayonnaise, Gerichte, in denen das Öl im Hintergrund bleiben soll." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Hojiblanca-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Hojiblanca, die Olive von Córdoba und Málaga: ihr ausgewogenes Öl, ihre Polyphenole aus veröffentlichten Studien und ihre Verwendung als Tafelolive.",
    h1: "Hojiblanca, die vielseitige Olive Andalusiens",
    lead: "Hojiblanca ist eine Olivensorte aus den Provinzen Córdoba und Málaga in Andalusien. Nach Anbaufläche ist sie die dritte Sorte Spaniens. Ihr Öl ist ausgewogen, mit frischen Kräutern, grüner Mandel und einem leicht süßen Abgang.",
    region: "Córdoba und Málaga, Andalusien",
    flavour: "Ausgewogen, mit frischen Kräutern, grüner Mandel und einem leicht süßen Abgang",
    notes: ["Frische Kräuter", "Grüne Mandel", "Süße"],
    facts: [
      { label: "Anbaufläche", text: "Mehr als 265.000 ha: Córdoba 43 %, Málaga 30 %, Sevilla 17 %, Granada 10 %", source: "ioc-hojiblanca" },
      { label: "Name", text: "Hoja blanca, weißes Blatt, nach der hellen Unterseite ihrer Blätter", source: "olivaterm" },
      { label: "Reife", text: "Spät; die Frucht hängt fest am Baum, was die maschinelle Ernte erschwert", source: "ioc-hojiblanca" },
      { label: "Tafelolive", text: "Für Öl und als schwarze Tafelolive angebaut", source: "ioc-hojiblanca" },
      { label: "Schädlinge und Klima", text: "Widersteht Trockenheit, Kalkböden und Winterkälte; anfällig für Pfauenaugenkrankheit, Olivenknotenkrankheit und Verticillium-Welke", source: "ioc-hojiblanca" },
    ],
    sections: [
      {
        h2: "Hojiblanca erledigt die meisten Aufgaben in der Küche gut",
        blocks: [
          { p: "Hojiblanca-Öl ist kräutrig und leicht fruchtig, mit einem Hauch Süße und einem sanften, pfeffrigen Abgang. Es liegt zwischen der milden Arbequina und der intensiven Picual." },
          { ul: [
            { k: "Roh", t: "Salate, Tomaten, Brot." },
            { k: "Gekocht", t: "Gemüse, Fisch, Fleisch, Backen." },
          ] },
        ],
      },
      {
        h2: "Hojiblanca enthält mehr Polyphenole als Arbequina",
        blocks: [
          { p: "In Ölen aus denselben Mühlen bei Estepa ergab Hojiblanca über zwei Ernten 367–405 mg/kg Polyphenole, Arbequina dagegen 222–231 mg/kg ([Borges et al., 2019](https://doi.org/10.3390/antiox8070217))." },
        ],
      },
    ],
  },

  chetoui: {
    title: "Chétoui-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Chétoui, die Olive Nordtunesiens: ihr intensives, bitteres Öl und ihre Polyphenole aus veröffentlichten Studien.",
    h1: "Chétoui, die bittere Olive Nordtunesiens",
    lead: "Chétoui ist eine Olivensorte aus Manouba im Norden Tunesiens und nach Chemlali die zweite Ölsorte des Landes. Ihr Öl ist bitter, pfeffrig und grasig, mit grünen Kräutern und wilder Rauke.",
    region: "Nordtunesien",
    flavour: "Bitter, pfeffrig und grasig, mit frischen grünen Kräutern und wilder Rauke",
    notes: ["Grüne Kräuter", "Wilde Rauke", "Pfeffer"],
    facts: [
      { label: "Herkunft", text: "Manouba, nördlich von Tunis", source: "ioc-chetoui" },
      { label: "Anbaufläche", text: "Rund 12 % der tunesischen Olivenfläche und 30 % der Olivenbäume; die zweite Ölsorte Tunesiens", source: "ioc-chetoui" },
      { label: "Reife", text: "Mittel", source: "ioc-chetoui" },
      { label: "Klima", text: "Für die kalten Winter des Nordens geeignet; trägt schlecht im heißen Zentrum und Süden", source: "ioc-chetoui" },
      { label: "Schädlinge", text: "Äußerst anfällig für Verticillium-Welke", source: "ioc-chetoui" },
    ],
    sections: [
      {
        h2: "Chétoui ergibt eines der bittersten Öle des Mittelmeers",
        blocks: [
          { p: "Bitterkeit im Olivenöl kommt vor allem von Verbindungen, die mit Oleuropein verwandt sind. In einem spanischen Versuchsgarten neben 43 anderen Sorten angebaut, bildete Chétoui davon am meisten von allen 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "In einer tunesischen Studie zu einheimischen und eingeführten Sorten enthielt Chétoui aus Zaghouan die meisten Polyphenole, 446 mg/kg, vor Koroneiki mit 403 mg/kg. Chétoui aus Béja enthielt 398 mg/kg ([Dabbou et al., 2009](https://doi.org/10.1002/jsfa.3588))." },
          { ul: [
            { k: "Zum Verfeinern", t: "gegrilltes Fleisch, Couscous, Kichererbsen, bitteres Blattgemüse." },
          ] },
        ],
      },
      {
        h2: "Das meiste tunesische Öl wird lose und ohne Sortenangabe verkauft",
        blocks: [
          { p: "Tunesien gehört zu den größten Olivenölproduzenten der Welt. Ein großer Teil seines Öls verlässt das Land lose, um anderswo verschnitten und abgefüllt zu werden. Die Sorte erreicht selten das Etikett, deshalb ist sortenreine Chétoui in europäischen Geschäften selten." },
        ],
      },
    ],
  },

  galega: {
    title: "Galega-Olivenöl: Geschmack und Herkunft",
    description: "Galega, die traditionelle Olive Portugals: ihr mildes, süßes Öl, wo sie wächst und warum sie seltener wird.",
    h1: "Galega, die traditionelle Olive Portugals",
    lead: "Galega ist die traditionelle Olivensorte Portugals, mit rund 60 % der Olivenbäume des Landes. Fünf der sechs geschützten Öle Portugals führen sie unter ihren Sorten. Ihr Öl ist mild und süß, mit reifem Apfel und frischer Mandel.",
    region: "Zentrum und Süden",
    flavour: "Mild und fruchtig, mit reifem Apfel, frischer Mandel und sanfter Süße",
    notes: ["Reifer Apfel", "Frische Mandel", "Süße"],
    facts: [
      { label: "Anteil", text: "Rund 60 % der Olivenbäume Portugals; verbunden mit 5 der 6 geschützten Öle des Landes", source: "sales2020" },
      { label: "Reife", text: "Früh, unter den frühesten portugiesischen Sorten", source: "sales2020" },
      { label: "Ölausbeute", text: "Gering, unter 18 % des Fruchtgewichts", source: "sales2020" },
      { label: "Schädlinge und Klima", text: "Widersteht Trockenheit; sehr empfindlich gegenüber Anthraknose, Olivenknotenkrankheit und Olivenfliege", source: "sales2020" },
      { label: "Tafelolive", text: "Für Öl und für Tafeloliven angebaut", source: "ioc-galega" },
    ],
    sections: [
      {
        h2: "Galega ergibt ein weiches, süßes Öl",
        blocks: [
          { p: "Galega-Öl ist weich und fruchtig, mit sanfter Bitterkeit und leisem Pfeffer. Es gehört zur portugiesischen Küche: gegrillter Fisch, Stockfisch, Kartoffeln, Gemüse." },
          { p: "Galega-Öle der Güteklasse nativ extra aus der Beira Baixa, vor der vollen Reife geerntet, enthielten 352 bis 681 mg/kg Polyphenole ([Peres et al., 2024](https://doi.org/10.3390/foods13111734)). In Ölen aus Castelo Branco waren ihre Phenole bei früh geernteten Oliven am höchsten und sanken mit der Reife der Frucht ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
        ],
      },
      {
        h2: "Neue portugiesische Haine pflanzen andere Sorten, deshalb wird Galega seltener",
        blocks: [
          { p: "Galega-Bäume in traditionellen, unbewässerten Hainen geben 3 bis 5 Tonnen Oliven pro Hektar. Dichte Anlagen eingeführter Sorten wie [Arbequina](/de/olivensorten/arbequina) geben 8 bis 13, deshalb setzen die meisten Neupflanzungen auf diese ([Sales et al., 2020](https://doi.org/10.3390/agronomy10101467))." },
        ],
      },
    ],
  },

  bjelica: {
    title: "Istarska-Bjelica-Olivenöl: Polyphenole, Geschmack, Herkunft",
    description: "Istarska Bjelica, die kälteharte Olive Istriens: ihr bitteres, pfeffriges Öl, ihre Polyphenole und das geschützte Öl, das sie vorschreibt.",
    h1: "Istarska Bjelica, die kälteharte Olive Istriens",
    lead: "Istarska Bjelica ist die wichtigste Olivensorte Istriens, der Halbinsel, die sich Kroatien und Slowenien teilen. Sie wächst nahe der nördlichen Grenze des Olivenanbaus und verträgt Kälte besser als die meisten Sorten. Ihr Öl riecht nach frischen Oliven und geschnittenem Gras, mit bitterem Geschmack und pfeffrigem Abgang.",
    region: "Istrien",
    flavour: "Frische grüne Olive und geschnittenes Gras, mit bitterem Geschmack und pfeffrigem Abgang",
    notes: ["Geschnittenes Gras", "Grüne Tomate", "Artischocke"],
    facts: [
      { label: "Herkunft", text: "Istrien; der Überlieferung nach aus Dolina bei Triest", source: "ioc-bjelica" },
      { label: "Anteil", text: "Rund 70 % der slowenischen Olivenpflanzungen", source: "govsi" },
      { label: "Reife", text: "Spät; heute ab Mitte Oktober geerntet", source: "ioc-bjelica" },
      { label: "Klima", text: "Verträgt Kälte gut", source: "ioc-bjelica" },
      { label: "Schädlinge", text: "Sehr empfindlich gegenüber der Olivenfruchtfliege", source: "ioc-bjelica" },
    ],
    sections: [
      {
        h2: "Öl aus Slowenisch-Istrien muss mindestens 30 % Istarska Bjelica enthalten",
        blocks: [
          { p: "Das geschützte Öl Slowenisch-Istriens muss mindestens 30 % Istrska belica enthalten, wie die Sorte in Slowenien heißt. Die Vorschriften nennen den Grund: Ihre Öle enthalten weit mehr Polyphenole als die anderen lokalen Sorten ([Slovenian Istria PDO, 2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014XC0614(01)))." },
          { p: "Am selben Oktobertag in Istrien geerntet, enthielt ihr Öl 642 mg/kg Polyphenole. [Leccino](/de/olivensorten/leccino) aus derselben Ernte enthielt 200 mg/kg ([Koprivnjak et al., 2012](https://hrcak.srce.hr/file/124878))." },
          { ul: [
            { k: "Zum Verfeinern", t: "gegrillter Fisch, Bohnen, bitteres Blattgemüse, rohes Gemüse." },
          ] },
        ],
      },
      {
        h2: "Istarska Bjelica verbreitete sich nach dem Frost von 1956 über Istrien",
        blocks: [
          { p: "Nach dem harten Frost von 1956 verbreitete sich Istarska Bjelica schnell über Istrien, weil sie niedrige Temperaturen gut verträgt ([IOC-Katalog](https://worldolivecatalogue.internationaloliveoil.org/en/variety/slovenia/istarska-bjelica)). Der Klimawandel hat ihre Ernte seitdem von Mitte November auf Mitte Oktober vorverlegt." },
        ],
      },
    ],
  },

  oblica: {
    title: "Oblica-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Oblica, die wichtigste Olive Kroatiens: ihr fruchtiges Öl mit Noten von Banane und Tomate, ihre Polyphenole und die Inseln Brač und Šolta.",
    h1: "Oblica, die wichtigste Olive Kroatiens",
    lead: "Oblica ist die meistgepflanzte Olivensorte Kroatiens und wächst in 60 bis 75 % der Olivenhaine des Landes. Sie stammt aus Mitteldalmatien und seinen Inseln. Ihr Öl ist fruchtig, mit Banane, Tomate und grünem Apfel. Ihre Bitterkeit ist ausgewogen.",
    region: "Mitteldalmatien",
    flavour: "Fruchtig, mit Banane, Tomate und grünem Apfel; ausgewogene Bitterkeit und ausgewogener Pfeffer",
    notes: ["Banane", "Tomate", "Grüner Apfel"],
    facts: [
      { label: "Anteil", text: "60–75 % der kroatischen Olivenhaine", source: "ioc-oblica" },
      { label: "Reife", text: "Früh; ab Ende September geerntet", source: "pdo-brac" },
      { label: "Frucht", text: "Rund 5 g, für Öl und Tafeloliven verwendet", source: "zanetic2021" },
      { label: "Bestäubung", text: "Kann sich nicht selbst bestäuben", source: "vuletin2021" },
      { label: "Klima", text: "Verträgt Trockenheit; empfindlich gegenüber Frühjahrskälte", source: "ioc-oblica" },
    ],
    sections: [
      {
        h2: "Oblica-Öl riecht nach Banane, Tomate und grünem Apfel",
        blocks: [
          { p: "In einem Vergleich von vier dalmatinischen sortenreinen Ölen roch nur Oblica nach Banane, neben Tomate und Apfel. Ihr Öl war auch am wenigsten adstringierend ([Žanetić et al., 2021](https://doi.org/10.3390/plants10101995))." },
          { p: "Ihre Polyphenole hängen davon ab, wo und wann die Oliven geerntet werden. Über drei Ernten in Dalmatien reichten die Öle von 185 bis 760 mg/kg. Haine im Landesinneren ergaben etwa doppelt so viel wie Haine an der Küste, wo der Wert mit der Reife der Frucht um die Hälfte sank ([Jukić Špika et al., 2021](https://doi.org/10.3390/antiox10050689))." },
        ],
      },
      {
        h2: "Auf Šolta pfropfen Bauern eine zweite Sorte auf Oblica-Bäume",
        blocks: [
          { p: "Oblica kann mit eigenem Pollen keine Früchte ansetzen: In einem dalmatinischen Versuchsgarten stammte keiner ihrer Samen aus Selbstbestäubung ([Vuletin Selak et al., 2021](https://doi.org/10.3390/plants10112356))." },
          { p: "Auf der Insel Šolta pfropfen Bauern einen Zweig Levantinka auf Oblica-Bäume. Der aufgepfropfte Zweig verbessert die Fruchtbarkeit des Baums und seinen Ertrag ([Šolta PDO, 2016](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52016XC0602%2802%29))." },
        ],
      },
    ],
  },

  memecik: {
    title: "Memecik-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Memecik, die Olive der türkischen Ägäisküste: ihr intensives Öl, warum ihre Polyphenole vom Erntedatum abhängen, und ihre Tafeloliven.",
    h1: "Memecik, die Olive der türkischen Ägäisküste",
    lead: "Memecik ist die wichtigste Olivensorte der südlichen Ägäisküste der Türkei, rund um Aydın, İzmir und Muğla. Sie stellt rund 19 % der Olivenbäume des Landes. Ihr früh geerntetes Öl ist intensiv: grüne Mandel, grüner Apfel und geschnittenes Gras, mit kräftiger Bitterkeit und kräftigem Pfeffer.",
    region: "Aydın und Muğla",
    flavour: "Grüne Mandel, grüner Apfel und geschnittenes Gras, mit ausgeprägter Bitterkeit und ausgeprägtem Pfeffer",
    notes: ["Grüne Mandel", "Grüner Apfel", "Geschnittenes Gras"],
    facts: [
      { label: "Herkunft", text: "Provinz Muğla", source: "ioc-memecik" },
      { label: "Anteil", text: "Rund 19 % der Olivenbäume der Türkei", source: "ioc-memecik" },
      { label: "Reife", text: "Die Frucht reift von Mitte November bis Mitte Dezember", source: "ioc-memecik" },
      { label: "Klima", text: "Sehr trockenheitstolerant; geeignet für unbewässerte Haine", source: "ioc-memecik" },
      { label: "Tafelolive", text: "Geschützt als Aydın-Memecik-Oliven, verkauft grün, rosa und schwarz", source: "pdo-aydin-table" },
    ],
    sections: [
      {
        h2: "Die Polyphenole der Memecik sinken zwischen Oktober und Januar um über 90 %",
        blocks: [
          { p: "In einem Hain bei İzmir enthielt Öl aus grünen Memecik-Oliven, Mitte Oktober geerntet, 615 mg/kg Polyphenole. Öl von denselben Bäumen im Januar, aus vollreifer Frucht, enthielt 53 mg/kg. Die Bitterkeit sank mit ihnen ([Yemişçioğlu et al., 2016](https://doi.org/10.15237/gida.GD16028))." },
          { p: "Die geschützten Öle von Milas und Aydın bestehen allein aus Memecik oder zu mindestens 95 % daraus ([Milas PDO, 2020](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2020.270.01.0007.01.ENG))." },
        ],
      },
      {
        h2: "Memecik ist nach der kleinen Spitze an ihrer Frucht benannt",
        blocks: [
          { p: "Memecik hat ihren Namen von der kleinen, zitzenförmigen Spitze am Ende der Frucht, dem Merkmal, das sie von anderen Sorten unterscheidet ([Aydın Memecik table olive PDO, 2024](https://eur-lex.europa.eu/eli/C/2024/6963))." },
          { p: "Zu ihren anderen Namen gehören Aşı Yeli, Tekir und Yağlık. Yağlık bedeutet ölig und wird auch für andere türkische Sorten verwendet." },
        ],
      },
    ],
  },

  cornicabra: {
    title: "Cornicabra-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Cornicabra, die Olive Zentralspaniens: ihr nach Mandel duftendes, bitteres Öl und einer der höchsten Polyphenolwerte aller Sorten.",
    h1: "Cornicabra, die Olive Zentralspaniens",
    lead: "Cornicabra ist die wichtigste Olivensorte von Kastilien-La Mancha, rund um Toledo und Ciudad Real. Mit 225.799 ha ist sie die viertmeistgepflanzte Sorte Spaniens. Ihr Öl ist fruchtig, mit Mandel und grünen Kräutern. Es endet mit einer bitteren Note.",
    region: "Toledo und Ciudad Real",
    flavour: "Mittlere bis intensive Frucht, mit Mandel und grünen Kräutern und einem bitteren Abgang",
    notes: ["Mandel", "Grüne Kräuter", "Bitterer Abgang"],
    facts: [
      { label: "Herkunft", text: "Mora, in der Provinz Toledo", source: "pdo-montes-de-toledo" },
      { label: "Anbaufläche", text: "225.799 ha, 8 % der spanischen Olivenhaine (2024)", source: "esyrce2024" },
      { label: "Reife", text: "Spät", source: "ioc-cornicabra" },
      { label: "Klima", text: "Verträgt Trockenheit, Frost und karge Böden", source: "ioc-cornicabra" },
      { label: "Schädlinge", text: "Äußerst anfällig für Verticillium-Welke", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Cornicabra bildete die zweitmeisten Polyphenole von 44 nebeneinander angebauten Sorten",
        blocks: [
          { p: "In einem Versuchsgarten in Córdoba, in dem 44 Sorten unter denselben Bedingungen wuchsen, enthielt Cornicabra-Öl über drei Ernten die zweithöchsten Polyphenole ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "In einem marokkanischen Versuchsgarten mit 13 Sorten enthielt sie in beiden Saisons am meisten von den Polyphenolen hinter Bitterkeit und Pfeffer ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
          { ul: [
            { k: "Zum Verfeinern", t: "Lammbraten, Wild, Hülsenfrüchte, Tomatensalate." },
          ] },
        ],
      },
      {
        h2: "Öl aus Montes de Toledo ist reine Cornicabra",
        blocks: [
          { p: "Das geschützte Öl von Montes de Toledo darf nur aus Cornicabra hergestellt werden. 1977 bedeckte die Sorte 99,6 % der Olivenhaine der Provinz Toledo ([Montes de Toledo PDO](https://www.mapa.gob.es/images/es/aceite_montes_toledo_2015_09_24_tcm30-211476.pdf))." },
          { p: "Ihr Name bedeutet Ziegenhorn, nach der gebogenen, hornförmigen Frucht." },
        ],
      },
    ],
  },

  arbosana: {
    title: "Arbosana-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Arbosana, die katalanische Olive der Heckenanlagen: ihre Polyphenole, warum sie neben Arbequina gepflanzt wird, und ihre Elternsorten.",
    h1: "Arbosana, die Heckenolive aus Katalonien",
    lead: "Arbosana ist eine Olivensorte aus dem Penedès in Katalonien. Sie ist ein kleiner Baum, der früh und jedes Jahr trägt. Sie wird in Heckenanlagen gepflanzt, dichten Reihen, die maschinell geerntet werden, in Spanien, Kalifornien und anderswo.",
    region: "Penedès, Katalonien",
    flavour: "",
    notes: [],
    facts: [
      { label: "Herkunft", text: "Penedès, Katalonien", source: "ioc-arbosana" },
      { label: "Anbaufläche", text: "16.681 ha in Spanien (2024)", source: "esyrce2024" },
      { label: "Reife", text: "Spät", source: "ioc-arbosana" },
      { label: "Baum", text: "Klein und dicht; trägt sehr früh, reich und jedes Jahr", source: "ioc-arbosana" },
      { label: "Schädlinge", text: "Sehr resistent gegen Pfauenaugenkrankheit", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Arbosana wird mit Arbequina in Heckenanlagen gepflanzt",
        blocks: [
          { p: "Arbequina und Arbosana sind die beiden traditionellen Sorten, die am häufigsten in Heckenanlagen gepflanzt werden ([IOC-Katalog](https://worldolivecatalogue.internationaloliveoil.org/en/document/module-2-variability/cultivar-suitability-different-olive-growing-systems)). Die beiden gehören zu entgegengesetzten Bestäubungsgruppen und bestäuben sich deshalb gegenseitig ([Mariotti et al., 2021](https://doi.org/10.1111/eva.13175))." },
          { p: "[Arbequina](/de/olivensorten/arbequina) ist außerdem die Muttersorte der Arbosana. Ihre Vatersorte ist wahrscheinlich Vaneta, eine lokale Sorte aus derselben Gegend ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Arbosana-Öl enthält bei früher Ernte die meisten Polyphenole",
        blocks: [
          { p: "In einer kalifornischen Heckenanlage enthielt Arbosana-Öl bei den frühesten Ernten bis zu 420 mg/kg Polyphenole und Anfang Dezember rund 110 mg/kg ([Polari et al., 2021](https://doi.org/10.3390/agronomy11020313))." },
          { p: "Im Versuchsgarten in Córdoba mit 44 Sorten, alle im selben Reifegrad geerntet, kam sie auf Platz 41 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
    ],
  },

  "picholine-marocaine": {
    title: "Picholine-marocaine-Olivenöl: Polyphenole, Geschmack, Herkunft",
    description: "Picholine marocaine, die Olive der meisten Haine Marokkos: ihr Öl, ihre Tafeloliven und was sie von der französischen Picholine unterscheidet.",
    h1: "Picholine marocaine, die Olive Marokkos",
    lead: "Picholine marocaine ist die wichtigste Olivensorte Marokkos und stellt die meisten Olivenbäume des Landes. Sie wächst von den Bergen bis in den trockenen Süden und liefert Öl und Tafeloliven. Ihr Öl ist mittel fruchtig und ausgewogen, mit Tomate und Karde.",
    region: "Ganz Marokko",
    flavour: "Mittel fruchtig und ausgewogen, mit Tomate und Karde und einer weichen Textur",
    notes: ["Tomate", "Karde", "Weiche Textur"],
    facts: [
      { label: "Anteil", text: "Rund 80 % der Olivenhaine Marokkos laut IOC-Katalog; über 96 % der Bäume laut IOC-Länderbericht von 2012", source: "ioc-picholine-marocaine" },
      { label: "Klima", text: "Verträgt Trockenheit und Hitze", source: "ioc-drought" },
      { label: "Tafelolive", text: "Grün, halbreif und schwarz verwendet", source: "ioc-picholine-marocaine" },
      { label: "Bestäubung", text: "Gibt reichlich Pollen ab; ein guter Bestäuber", source: "ioc-picholine-marocaine" },
      { label: "Schädlinge", text: "Sehr anfällig für Pfauenaugenkrankheit", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "Picholine marocaine und französische Picholine sind verschiedene Sorten",
        blocks: [
          { p: "Picholine marocaine teilt ihren Namen mit der [Picholine](/de/olivensorten/picholine) aus dem Languedoc in Frankreich. Die DNA unterscheidet die beiden; außerdem gehören sie zu entgegengesetzten Bestäubungsgruppen ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Eine DNA-Studie von 2026 nennt als ihre Eltern zwei andalusische Sorten, Gordal Sevillana und Lechín de Granada. [Cornicabra](/de/olivensorten/cornicabra) hat dieselben beiden Eltern ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Öl aus Ouezzane ist reine Picholine marocaine",
        blocks: [
          { p: "Das geschützte Öl von Ouezzane im Norden Marokkos darf nur aus Picholine marocaine hergestellt werden. Es muss mindestens 200 mg/kg Polyphenole enthalten ([Ouezzane IG, 2013](https://www.wipo.int/wipolex/fr/text/580719))." },
          { p: "Ihr Öl bleibt bis −12 °C flüssig ([IOC-Katalog](https://worldolivecatalogue.internationaloliveoil.org/en/variety/marocco/picholine-marocaine))." },
        ],
      },
    ],
  },

  cobrancosa: {
    title: "Cobrançosa-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Cobrançosa, die Olive von Trás-os-Montes: ihr grünes, pfeffriges Öl und ihre Polyphenole, unter den höchsten der portugiesischen Sorten.",
    h1: "Cobrançosa, die Olive Nordportugals",
    lead: "Cobrançosa ist eine Olivensorte aus Trás-os-Montes im Nordosten Portugals, heute im ganzen Land angebaut. Ihr Öl ist grün und fruchtig, mit Tomate, Kohl und grünem Apfel. Ihre Bitterkeit ist mittel, ihr Pfeffer deutlich.",
    region: "Trás-os-Montes",
    flavour: "Grüne Frucht mit Tomate, Kohl und grünem Apfel; mittlere Bitterkeit und mittlerer Pfeffer",
    notes: ["Tomate", "Kohl", "Grüner Apfel"],
    facts: [
      { label: "Herkunft", text: "Trás-os-Montes, Nordostportugal", source: "oliveira2025" },
      { label: "Reife", text: "Mittel; rund zwei Wochen nach Galega", source: "ferro2020" },
      { label: "Ölausbeute", text: "18–22 % des Fruchtgewichts", source: "oliveira2025" },
      { label: "Klima", text: "Verträgt Hitze und Kälte; empfindlich gegenüber Trockenheit und Versalzung", source: "ioc-portugal2012" },
      { label: "Baum", text: "Trägt reich und bestäubt sich selbst", source: "ioc-portugal2012" },
    ],
    sections: [
      {
        h2: "Cobrançosa hatte die meisten Polyphenole von 7 portugiesischen Sorten",
        blocks: [
          { p: "In im Labor gepressten Ölen aus Trás-os-Montes und Beira Interior enthielt Cobrançosa rund 700 mg/kg Polyphenole, am meisten von 7 getesteten portugiesischen Sorten. Sie hatte auch die kräftigste grüne Frucht ([Oliveira, Masterarbeit](https://bibliotecadigital.ipb.pt/server/api/core/bitstreams/a21d25a6-b9a7-4391-9f06-b4620226fd8d/content))." },
          { ul: [
            { k: "Zum Verfeinern", t: "gegrillter Fisch, Stockfisch, Tomatensalate, Blattgemüse." },
          ] },
        ],
      },
      {
        h2: "In den geschützten Ölen Portugals wird Cobrançosa mit Galega verschnitten",
        blocks: [
          { p: "Öl aus dem Ribatejo muss mindestens 55 % [Galega](/de/olivensorten/galega) enthalten, mit höchstens 45 % Cobrançosa ([Ribatejo PDO](https://tradicional.dgadr.gov.pt/images/prod_imagens/azeites/docs/ce_az_ribatejo.pdf))." },
          { p: "Auf einem Betrieb im Alentejo wurde Cobrançosa zwei Wochen nach Galega geerntet, mit fast doppelt so großen Früchten ([Ferro et al., 2020](https://doi.org/10.3390/app10113930))." },
        ],
      },
    ],
  },

  chemlali: {
    title: "Chemlali-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Chemlali, die Olive von Sfax und dem größten Teil Tunesiens: ihr mildes Öl, ihre winzige Frucht und der Olivenwald von Sfax.",
    h1: "Chemlali, die Olive von Sfax",
    lead: "Chemlali ist die wichtigste Olivensorte Tunesiens, auf 56 % seiner Olivenfläche. Sie stammt aus Sfax. Sie wächst im Zentrum und Süden Tunesiens, wo sie Trockenheit, Hitze und salzige Böden verträgt. Ihre Frucht wiegt rund 1 g. Ihr Öl ist fruchtig und mild, mit grüner Mandel.",
    region: "Sfax, Zentraltunesien",
    flavour: "Fruchtig und mild, mit grüner Mandel und manchmal Tomate",
    notes: ["Grüne Mandel", "Tomate"],
    facts: [
      { label: "Anteil", text: "56 % der Olivenfläche Tunesiens und 69 % seiner Olivenbäume", source: "ioc-chemlali" },
      { label: "Reife", text: "Früh; ab Oktober geerntet", source: "ioc-chemlali" },
      { label: "Frucht", text: "Rund 1 g, eine der kleinsten aller Sorten", source: "zarrouk2009" },
      { label: "Klima", text: "Verträgt Trockenheit, Hitze und Versalzung", source: "ioc-chemlali" },
      { label: "Schädlinge", text: "Äußerst anfällig für Verticillium-Welke", source: "ioc-chemlali" },
    ],
    sections: [
      {
        h2: "Chemlali wächst im Olivenwald von Sfax, 17 Bäume pro Hektar",
        blocks: [
          { p: "Rund um Sfax wachsen Chemlali-Bäume ohne Bewässerung im Abstand von 24 m, rund 17 Bäume pro Hektar. Diese Pflanzung ist als Olivenwald von Sfax bekannt ([IOC-Katalog](https://worldolivecatalogue.internationaloliveoil.org/en/variety/tunisia/chemlali-sfax))." },
          { p: "Die Sorte ist Elternteil anderer Sorten: Eine DNA-Studie von 2026 nennt sie als Elternteil der israelischen Barnea und von sechs ägyptischen Sorten ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "Chemlali-Öl aus einer Oktoberernte enthielt 730 bis 890 mg/kg Polyphenole",
        blocks: [
          { p: "In einem Versuchsgarten im Zentrum Tunesiens, im Oktober geerntet, enthielt Chemlali-Öl 730 bis 890 mg/kg Polyphenole ([Guerfel et al., 2012](https://doi.org/10.3989/gya.010712))." },
          { p: "Das geschützte Öl von Monastir an der Ostküste Tunesiens muss mindestens 98 % Chemlali enthalten ([Monastir IP, 2010](https://faolex.fao.org/docs/pdf/tun107155.pdf))." },
        ],
      },
    ],
  },

  tsounati: {
    title: "Tsounati-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Tsounati, die Bergolive Westkretas: ihre späte Ernte, ihre Kältehärte und ihr Öl.",
    h1: "Tsounati, die Bergolive Kretas",
    lead: "Tsounati ist eine Olivensorte Westkretas und der südlichen Peloponnes, auch Mastoidis und in Lakonien Athinolia genannt. Sie verträgt Kälte und wächst auf Kreta deshalb höher als Koroneiki. Ihre Oliven werden spät geerntet, ab Ende Dezember.",
    region: "Westkreta",
    flavour: "Fruchtig, mit fruchtigem Olivenaroma; milde Bitterkeit und milder Pfeffer",
    notes: [],
    facts: [
      { label: "Anteil", text: "15–20 % der griechischen Olivenhaine, nach Schätzung des IOC", source: "ioc-tsounati" },
      { label: "Reife", text: "Spät; ab Ende Dezember geerntet, in den Bergen bis April", source: "pdo-selino" },
      { label: "Klima", text: "Verträgt Kälte; hitzeempfindlich", source: "ioc-tsounati" },
      { label: "Tafelolive", text: "Grün und als gesalzene schwarze Oliven verwendet", source: "ioc-tsounati" },
      { label: "Schädlinge", text: "Äußerst anfällig für Verticillium-Welke", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "Tsounati wächst auf Kreta über 500 m, wo Koroneiki aufhört",
        blocks: [
          { p: "In Selino im Westen Kretas wird [Koroneiki](/de/olivensorten/koroneiki) bis auf rund 500 m angebaut. Weiter oben pflanzen die Bauern Tsounati, weil sie die Kälte verträgt ([Selino PDO, 2009](http://publications.europa.eu/resource/cellar/13d6b292-61d7-4be1-9705-7de5fff4f52e))." },
          { p: "Ihre Ernte beginnt Ende Dezember, pausiert in den kältesten Wochen und endet im April. Das geschützte Öl von Selino besteht zu mindestens 60 % aus Tsounati, mit höchstens 40 % Koroneiki." },
        ],
      },
      {
        h2: "Griechische Öle, die als Athinolia verkauft werden, enthalten im Schnitt mehr Polyphenole als Koroneiki",
        blocks: [
          { p: "Per NMR gemessen, einer Methode, die bestimmte Polyphenole zählt, lagen griechische Öle, die als Athinolia verkauft werden, im Durchschnitt bei 585 mg/kg. Koroneiki-Öle lagen im Durchschnitt bei 434 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115))." },
          { p: "Der IOC-Eintrag zu Tsounati vermerkt, dass auf Kreta viele Olivenbäume stehen, die Tausende Jahre alt sind und noch Früchte tragen ([IOC-Katalog](https://worldolivecatalogue.internationaloliveoil.org/en/variety/greece/tsounati))." },
        ],
      },
    ],
  },

  taggiasca: {
    title: "Taggiasca-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Taggiasca, die Olive Liguriens: ihr mildes Öl mit Mandelnote, ihre Polyphenole aus veröffentlichten Studien und die DNA, die sie mit Frantoio teilt.",
    h1: "Taggiasca, die Olive Liguriens",
    lead: "Taggiasca ist die wichtigste Olivensorte Westliguriens, der Küste zwischen Savona und der französischen Grenze. Sie liefert Öl und Tafeloliven. Ihr Öl schmeckt nach frischer Mandel, mit etwas Gras und Artischocke. Bitterkeit und Pfeffer sind leicht.",
    region: "Westligurien",
    flavour: "Frische Mandel, mit etwas Gras und Artischocke; leichte Bitterkeit und leichter Pfeffer",
    notes: ["Frische Mandel", "Gras", "Artischocke"],
    facts: [
      { label: "Anteil", text: "Rund 90 % der Olivenbäume in der Provinz Imperia", source: "rellini2022" },
      { label: "Reife", text: "Spät und langsam; von November bis Februar geerntet", source: "italia-taggiasca" },
      { label: "Baum", text: "Hohe, regelmäßige Erträge; bestäubt sich teilweise selbst", source: "oleadb-taggiasca" },
      { label: "Klima", text: "Anfällig für Frost", source: "pgi-taggiasche" },
      { label: "Schädlinge", text: "Anfällig für Olivenfruchtfliege, Pfauenaugenkrankheit und Olivenknotenkrankheit", source: "liguria2006" },
    ],
    sections: [
      {
        h2: "Fast das gesamte Riviera-Ligure-Öl stammt von Taggiasca",
        blocks: [
          { p: "Riviera Ligure ist das geschützte Öl Liguriens. In einem durchschnittlichen Jahr wird es fast vollständig aus Taggiasca gepresst ([Riviera Ligure PDO, 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2023.078.01.0014.01.ENG)). Die Erzeuger dort ernten traditionell bis spät in die Saison, was das Öl milder macht." },
          { ul: [{ k: "Roh", t: "Pesto, Salate, gedämpfter Fisch." }, { k: "Kochen und Backen", t: "Gemüse, Marinaden, Kuchen." }] },
        ],
      },
      {
        h2: "Taggiasca und Frantoio haben dieselbe DNA",
        blocks: [
          { p: "2 DNA-Studien an italienischen Oliven konnten Taggiasca nicht von [Frantoio](/de/olivensorten/frantoio) unterscheiden, der wichtigsten Ölolive der Toskana ([Mousavi et al., 2017](https://doi.org/10.3389/fpls.2017.01283); [D’Agostino et al., 2018](https://doi.org/10.1038/s41598-018-34207-y)). In Ligurien ist die Olive nach dem Ort Taggia benannt, wo Benediktinermönche im 10. Jahrhundert die ersten Bäume pflanzten ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
      {
        h2: "Taggiasca-Tafeloliven tragen seit 2025 einen eigenen geschützten Namen",
        blocks: [
          { p: "Olive taggiasche liguri sind Taggiasca-Oliven aus Ligurien, die mindestens 45 Tage in Salzlake reifen. Sie schmecken süß mit einer leichten Bitterkeit, und das Fruchtfleisch löst sich leicht vom Stein ([Olive taggiasche liguri PGI, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
    ],
  },
  carolea: {
    title: "Carolea-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Carolea, die wichtigste Olive Kalabriens: ihr grasiges Öl, ihre Tafeloliven und das Lametia-Öl, das fast ganz aus ihr besteht.",
    h1: "Carolea, die Olive Kalabriens",
    lead: "Carolea ist die wichtigste Olivensorte Kalabriens, auf mehr als 50.000 ha, vor allem rund um Catanzaro. Sie liefert Öl und Tafeloliven. Ihr Öl ist mittel fruchtig und grasig, mit Artischocke und frischer Mandel. Ihre Bitterkeit und ihr Pfeffer sind sanft.",
    region: "Ebene von Lamezia, Kalabrien",
    flavour: "Grasig, mit Artischocke und frischer Mandel; sanfte Bitterkeit und sanfter Pfeffer",
    notes: ["Gras", "Artischocke", "Frische Mandel"],
    facts: [
      { label: "Anbaufläche", text: "Mehr als 50.000 ha", source: "ioc-carolea" },
      { label: "Reife", text: "Spät; im November und Dezember geerntet", source: "pdo-lametia" },
      { label: "Ölausbeute", text: "18–22 % des Fruchtgewichts", source: "ioc-carolea" },
      { label: "Klima", text: "Verträgt Kälte und Trockenheit", source: "ioc-carolea" },
      { label: "Schädlinge", text: "Anfällig für die Olivenfruchtfliege", source: "ioc-carolea" },
    ],
    sections: [
      {
        h2: "Lametia-Öl muss mindestens 90 % Carolea enthalten",
        blocks: [
          { p: "Das geschützte Öl von Lametia, aus der Ebene um Lamezia Terme, muss mindestens 90 % Carolea enthalten. Der Rest stammt von Bäumen, die zur Bestäubung zwischen die Carolea gepflanzt sind ([Lametia PDO, 2026](https://www.gazzettaufficiale.it/eli/gu/2026/07/30/175/sg/pdf))." },
          { p: "Dieselben Vorschriften nennen Nicastro, heute ein Teil von Lamezia Terme, als Ursprungsort der Sorte. Daher stammt einer ihrer anderen Namen, Nicastrese." },
        ],
      },
      {
        h2: "Die Polyphenole der Carolea sind früh in der Saison am höchsten",
        blocks: [
          { p: "Kalabrisches Carolea-Öl aus einer Novemberernte enthielt 716 mg/kg Polyphenole. Die Dezemberernte ergab 450 mg/kg ([Piscopo et al., 2018](https://doi.org/10.9755/ejfa.2018.v30.i7.1739))." },
          { p: "Handelsübliche Carolea-Öle in der italienischen Datenbank sortenreiner Öle reichten von 218 bis 393 mg/kg ([Olimono](https://www.olimonovarietali.it/database/monovarietale?id=CAROLEA))." },
        ],
      },
    ],
  },

  maurino: {
    title: "Maurino-Olivenöl: Polyphenole, Geschmack und Herkunft",
    description: "Maurino, die toskanische Bestäubersorte: warum sie zwischen Frantoio, Leccino und Moraiolo gepflanzt wird, ihr Öl und ihre Polyphenole.",
    h1: "Maurino, die Bestäubersorte der Toskana",
    lead: "Maurino ist eine Olivensorte der Toskana und eine der fünf meistgepflanzten der Region. Sie wird zwischen Frantoio, Leccino und Moraiolo gepflanzt, weil sie alle drei bestäubt. Ihr Öl ist grün und fruchtig, mit frischer Mandel, Gras und Artischocke. Ihre Bitterkeit und ihr Pfeffer sind mittel.",
    region: "Toskana",
    flavour: "Grüne Frucht mit frischer Mandel, Gras und Artischocke; mittlere Bitterkeit und mittlerer Pfeffer",
    notes: ["Frische Mandel", "Gras", "Artischocke"],
    facts: [
      { label: "Reife", text: "Früh", source: "ioc-maurino" },
      { label: "Ölausbeute", text: "Gering, 13–16 % des Fruchtgewichts", source: "ioc-maurino" },
      { label: "Baum", text: "Geringe Wuchskraft; trägt früh, reich und jedes Jahr", source: "ioc-maurino" },
      { label: "Bestäubung", text: "Braucht andere Sorten; bestäubt Frantoio, Leccino und Moraiolo", source: "saumitou2017" },
      { label: "Schädlinge", text: "Widersteht Pfauenaugenkrankheit und Olivenknotenkrankheit", source: "ioc-maurino" },
    ],
    sections: [
      {
        h2: "Maurino bestäubt Frantoio, Leccino und Moraiolo",
        blocks: [
          { p: "Olivensorten fallen in zwei Bestäubungsgruppen: Eine Blüte setzt nur mit Pollen aus der anderen Gruppe Frucht an. [Frantoio](/de/olivensorten/frantoio), [Leccino](/de/olivensorten/leccino) und [Moraiolo](/de/olivensorten/moraiolo) gehören alle zur ersten Gruppe. Maurino gehört zur zweiten und kann deshalb alle drei bestäuben ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Der IOC führt sie an erster Stelle unter den Bestäubern von Moraiolo und von Leccino ([IOC, 2012](https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf))." },
        ],
      },
      {
        h2: "Maurino ist eine der wenigen alten italienischen Sorten, die sich für Heckenanlagen eignen",
        blocks: [
          { p: "Maurino trägt früh und bringt jedes Jahr eine Ernte, auf einem Baum mit geringer Wuchskraft. In einer Heckenanlage in Umbrien, mit rund 1.480 Bäumen pro Hektar gepflanzt, gab sie im vierten Jahr mehr Oliven pro Baum als Leccino und [Arbequina](/de/olivensorten/arbequina) ([Proietti et al., 2015](https://doi.org/10.1590/0103-9016-2014-0037))." },
        ],
      },
    ],
  },
};
