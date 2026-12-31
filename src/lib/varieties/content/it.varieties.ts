// Per-variety Italian text for the olive variety atlas, translated from
// en.varieties.ts (31 Dec 2026). Facts name their source (keys of SOURCES in
// ../data.ts). ATTIMO lab values in prose change every harvest: see
// ~/brain/Attimo/content-update-register.md.
import type { VarietyContent } from "../types";

export const varieties: VarietyContent["varieties"] = {
  coratina: {
    title: "Olio di oliva Coratina: polifenoli, gusto e origine",
    description: "Coratina, l'oliva della Puglia: gusto, polifenoli da studi pubblicati e tutti gli oli di Coratina dell'Indice dei polifenoli con i valori di laboratorio.",
    h1: "Coratina, l'oliva amara e piccante della Puglia",
    lead: "La Coratina è una varietà di olivo dell'altopiano delle Murge, in Puglia. Il suo olio è tra i più amari e piccanti in assoluto perché contiene più polifenoli della maggior parte degli altri: nella banca dati nazionale degli oli monovarietali, la Coratina ha la media più alta tra le varietà italiane di questo atlante.",
    region: "Altopiano delle Murge, Puglia",
    flavour: "Amaro e piccante, con pomodoro verde, carciofo ed erba appena tagliata",
    notes: ["Pomodoro verde", "Carciofo", "Erba appena tagliata"],
    facts: [
      { label: "Superficie", text: "Circa 70.000 ha in Puglia, per lo più in provincia di Bari", source: "ioc-coratina" },
      { label: "Maturazione", text: "Tardiva, scalare nell'arco di più settimane", source: "ioc-coratina" },
      { label: "Resa in olio", text: "20–23% del peso delle olive, secondo l'epoca di raccolta", source: "ioc-coratina" },
      { label: "Pianta", text: "Vigoria da debole a media, bassa autofertilità", source: "ioc-coratina" },
      { label: "Avversità e clima", text: "Tollera il freddo; molto suscettibile alla mosca dell'olivo", source: "ioc-coratina" },
      { label: "Altri nomi", text: "Cima di Corato, Racemo, Racioppa", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "La Coratina è amara e piccante per via dei suoi polifenoli",
        blocks: [
          { p: "La Coratina prende il nome da Corato, città delle Murge a nord-ovest di Bari. Il suo olio sa di pomodoro verde, carciofo ed erba appena tagliata, con un amaro deciso e un pizzicore in fondo alla gola." },
          { p: "Entrambe le sensazioni vengono dai polifenoli. L'oleocantale provoca il pizzicore in gola. L'oleaceina e i composti affini danno l'amaro." },
          { p: "Coltivata per tre stagioni nello stesso oliveto spagnolo, fianco a fianco con le altre, la Coratina ha prodotto più polifenoli di [Koroneiki](/it/varieta-olive/koroneiki), [Chétoui](/it/varieta-olive/chetoui), [Frantoio](/it/varieta-olive/frantoio), [Arbequina](/it/varieta-olive/arbequina) e [Picual](/it/varieta-olive/picual) ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Usa la Coratina a crudo, su piatti che reggono il suo amaro",
        blocks: [
          { ul: [
            { k: "A crudo", t: "verdure grigliate, bruschetta, zuppe di fagioli e di lenticchie, una bistecca." },
            { k: "In cottura", t: "puoi usarla anche per cucinare. Il calore degrada una parte dei polifenoli, quindi a crudo l'olio ne conserva di più." },
            { k: "Freschezza", t: "l'amaro e il piccante sono al massimo nei primi mesi dopo la raccolta di ottobre. Si attenuano man mano che l'olio invecchia." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Coratina è una Coratina pugliese di raccolta anticipata",
        blocks: [
          { p: "Le olive di [ATTIMO Coratina](/it/product/coratina) sono raccolte verdi a ottobre e molite entro poche ore. L'olio della raccolta 2026/27 ha misurato 1.094 mg/kg di polifenoli totali con IOC Method 2 ([certificato di analisi](/it/certificati/coratina-2627-hplc-2026-11))." },
        ],
      },
    ],
  },

  peranzana: {
    title: "Olio di oliva Peranzana: polifenoli, gusto e origine",
    description: "Peranzana, l'oliva del nord della Puglia: il gusto, l'origine e gli oli di Peranzana dell'Indice dei polifenoli con i loro valori di laboratorio.",
    h1: "Peranzana, l'oliva leggera e fruttata del nord della Puglia",
    lead: "La Peranzana è una varietà di olivo del Tavoliere, la pianura intorno a San Severo e Foggia, nel nord della Puglia. Dà un olio leggero e fruttato, con note di frutta bianca e mandorla tostata.",
    region: "Tavoliere, nord della Puglia",
    flavour: "Leggero e fruttato: frutta bianca, lattuga croccante e mandorla tostata, con una chiusura morbida e piccante",
    notes: ["Frutta bianca", "Lattuga croccante", "Mandorla tostata"],
    facts: [
      { label: "Superficie", text: "5.000–6.000 ha in Puglia, soprattutto nel nord-ovest della provincia di Foggia", source: "ioc-peranzana" },
      { label: "Altri nomi", text: "Provenzale, Provenzana, Francese, Tondina", source: "muzzalupo2012" },
      { label: "Altrove", text: "In Sardegna lo stesso genotipo si coltiva con il nome di Bosana, la principale varietà dell'isola", source: "ioc-peranzana" },
      { label: "Resa in olio", text: "Circa il 15% del peso delle olive", source: "ioc-peranzana" },
      { label: "Pianta", text: "Vigoria media, lenta entrata in produzione, autofertilità minima", source: "ioc-peranzana" },
      { label: "Oliva da tavola", text: "Lavorata anche come oliva da tavola, venduta come Peranzana Alta Daunia", source: "speranza2022" },
    ],
    sections: [
      {
        h2: "La Peranzana si chiama anche Provenzale, per le sue origini in Provenza",
        blocks: [
          { p: "La Peranzana cresce intorno a San Severo, nel nord della Puglia, dove la chiamano anche Provenzale per le sue origini nella Provenza francese. Si coltiva sia come oliva da olio sia come oliva da tavola." },
          { p: "Il Tavoliere si stende tra il promontorio del Gargano a est e i Monti Dauni a ovest. Le estati sono lunghe, calde e secche." },
        ],
      },
      {
        h2: "Usa la Peranzana ogni giorno, a crudo o in cottura",
        blocks: [
          { ul: [
            { k: "A crudo", t: "insalate, crudi e tartare di pesce, pasta fresca." },
            { k: "In cottura", t: "verdure marinate, pollo arrosto, pesce al forno." },
          ] },
        ],
      },
      {
        h2: "ATTIMO Peranzana viene da un piccolo oliveto di famiglia nel nord della Puglia",
        blocks: [
          { p: "Le olive di [ATTIMO Peranzana](/it/product/peranzana) sono raccolte verdi a inizio ottobre e molite entro poche ore. L'olio della raccolta 2026/27 ha misurato 598 mg/kg di polifenoli totali con IOC Method 2 ([certificato di analisi](/it/certificati/peranzana-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  frantoio: {
    title: "Olio di oliva Frantoio: polifenoli, gusto e origine",
    description: "Frantoio, l'oliva classica della Toscana: il gusto dell'olio, l'intervallo di polifenoli secondo studi pubblicati e le zone in cui si coltiva oggi.",
    h1: "Frantoio, l'oliva classica della Toscana",
    lead: "Il Frantoio è la principale oliva da olio della Toscana. Da lì gli olivicoltori l'hanno piantato in tutto il mondo olivicolo. Il suo olio è erbaceo ed equilibrato, con erba appena tagliata, mela verde e una chiusura leggermente piccante.",
    region: "Toscana",
    flavour: "Erbaceo ed equilibrato, con erba appena tagliata, mela verde e una chiusura leggermente piccante",
    notes: ["Erba appena tagliata", "Mela verde", "Piccante leggero"],
    facts: [
      { label: "Zone di coltivazione", text: "Toscana, Umbria, Liguria e Puglia, con nomi locali come Correggiolo; anche nelle zone olivicole di tutto il mondo", source: "ioc-frantoio" },
      { label: "Maturazione", text: "Da media a tardiva, scalare nell'arco di più settimane", source: "ioc-frantoio" },
      { label: "Resa in olio", text: "Circa il 18% del peso delle olive", source: "ioc-frantoio" },
      { label: "Pianta", text: "Vigoria elevata, produzione alta e costante, alta autofertilità", source: "ioc-frantoio" },
      { label: "Avversità e clima", text: "Suscettibile a occhio di pavone, rogna e mosca dell'olivo; mediamente suscettibile al freddo", source: "ioc-frantoio" },
    ],
    sections: [
      {
        h2: "Il Frantoio dà un olio equilibrato, adatto a quasi tutti i piatti",
        blocks: [
          { p: "L'olio di Frantoio è erbaceo e leggermente fruttato, con un amaro e una chiusura piccante ben proporzionati. Va bene sia a crudo sia in cottura: insalate, pesce alla griglia, verdure, zuppe e pane." },
        ],
      },
      {
        h2: "L'olio toscano classico unisce Frantoio, Leccino e Moraiolo",
        blocks: [
          { p: "Negli oliveti toscani convivono spesso tre varietà, raccolte e molite insieme. Ognuna porta qualcosa al blend:" },
          { ul: [
            { k: "Frantoio", t: "il cuore erbaceo ed equilibrato." },
            { k: "[Leccino](/it/varieta-olive/leccino)", t: "un olio più delicato e morbido." },
            { k: "[Moraiolo](/it/varieta-olive/moraiolo)", t: "l'amaro e il piccante." },
          ] },
          { p: "In purezza, il Frantoio mostra il suo profilo di erba e mela verde senza la morbidezza del Leccino." },
        ],
      },
    ],
  },

  leccino: {
    title: "Olio di oliva Leccino: polifenoli, gusto e origine",
    description: "Leccino, l'oliva delicata della Toscana: il gusto dell'olio, l'intervallo di polifenoli secondo studi pubblicati e perché si pianta in tutto il mondo.",
    h1: "Leccino, l'oliva delicata e adattabile della Toscana",
    lead: "Il Leccino è una varietà di olivo toscana che dà un olio delicato e morbido, con mandorla fresca e un fruttato leggero. Gli olivicoltori lo piantano ben oltre la Toscana perché la pianta produce molto ogni anno. Resiste anche alla Xylella, il batterio all'origine del disseccamento degli olivi nel Salento.",
    region: "Toscana",
    flavour: "Delicato e morbido, con mandorla fresca, fruttato leggero e una dolcezza appena accennata",
    notes: ["Mandorla fresca", "Fruttato leggero", "Dolcezza lieve"],
    facts: [
      { label: "Zone di coltivazione", text: "Toscana e gran parte dell'Italia centrale; piantato più di recente in Umbria, in Puglia e nei nuovi paesi olivicoli", source: "ioc-leccino" },
      { label: "Maturazione", text: "Precoce", source: "ioc-leccino" },
      { label: "Resa in olio", text: "Circa il 18% del peso delle olive", source: "ioc-leccino" },
      { label: "Pianta", text: "Vigoria elevata, produzione alta e costante; autosterile, quindi ha bisogno di un'altra varietà vicina che la impollini", source: "ioc-leccino" },
      { label: "Avversità e clima", text: "Mediamente tollerante al freddo e alla verticilliosi; mediamente suscettibile alla mosca dell'olivo", source: "ioc-leccino" },
      { label: "Xylella", text: "Resistente a Xylella fastidiosa, il batterio all'origine del disseccamento degli olivi nel Salento", source: "surano2023" },
    ],
    sections: [
      {
        h2: "L'olio di Leccino è delicato: amaro lieve, piccante contenuto",
        blocks: [
          { p: "Il Leccino dà un olio morbido, con mandorla fresca e un fruttato leggero. L'amaro è lieve e il piccante contenuto, quindi l'olio accompagna il piatto senza coprirlo." },
          { ul: [
            { k: "Abbinamenti", t: "pesce, verdure al vapore, salse leggere, dolci e prodotti da forno." },
            { k: "Polifenoli", t: "più bassi che in Frantoio e Coratina, a meno che le olive non si raccolgano presto." },
          ] },
        ],
      },
      {
        h2: "Il Leccino ammorbidisce il classico blend toscano",
        blocks: [
          { p: "In Toscana il Leccino si molisce di solito insieme a [Frantoio](/it/varieta-olive/frantoio) e [Moraiolo](/it/varieta-olive/moraiolo). Del blend porta il lato delicato e rotondo." },
        ],
      },
    ],
  },

  moraiolo: {
    title: "Olio di oliva Moraiolo: polifenoli, gusto e origine",
    description: "Moraiolo, l'oliva di Toscana e Umbria: il gusto amaro e piccante, l'intervallo di polifenoli secondo studi pubblicati e il suo ruolo negli oli della zona.",
    h1: "Moraiolo, l'oliva amara e piccante di Toscana e Umbria",
    lead: "Il Moraiolo è una varietà di olivo delle colline di Toscana e Umbria. Il suo olio è molto piccante e amaro, con carciofo fresco e foglia verde.",
    region: "Umbria e colline toscane",
    flavour: "Piccante e amaro, con carciofo fresco, foglia verde e una lunga chiusura amara",
    notes: ["Carciofo fresco", "Foglia verde", "Amaro persistente"],
    facts: [
      { label: "Origine", text: "Toscana", source: "muzzalupo2012" },
      { label: "Pianta", text: "Vigoria media, coltivata per l'olio", source: "muzzalupo2012" },
      { label: "Altri nomi", text: "Carboncella, Marinello, Morellino, Ogliolo, Oliva tonda", source: "muzzalupo2012" },
    ],
    sections: [
      {
        h2: "Il Moraiolo porta l'amaro e il piccante negli oli del Centro Italia",
        blocks: [
          { p: "Nel Centro Italia il Moraiolo cresce accanto a [Frantoio](/it/varieta-olive/frantoio) e [Leccino](/it/varieta-olive/leccino). Il Leccino è delicato, il Frantoio equilibrato, il Moraiolo amaro e piccante. È quest'ultimo a dare intensità a molti oli umbri e toscani." },
          { p: "In un oliveto delle Marche in cui 11 varietà sono state coltivate e molite nelle stesse condizioni, l'olio di Moraiolo conteneva più oleocantale di tutti: è il composto all'origine del pizzicore in gola ([Di Lecce et al., 2020](https://doi.org/10.3390/foods9070904))." },
        ],
      },
      {
        h2: "In purezza, il Moraiolo è un olio intenso da usare a crudo",
        blocks: [
          { ul: [
            { k: "A crudo", t: "zuppe di fagioli, carne alla griglia, bruschetta, verdure amare." },
            { k: "Freschezza", t: "come ogni olio intenso, dà il massimo nei mesi successivi alla raccolta autunnale." },
          ] },
        ],
      },
    ],
  },

  nocellara: {
    title: "Olio di oliva Nocellara del Belice: polifenoli, gusto e origine",
    description: "Nocellara del Belice, l'oliva della Sicilia occidentale: il gusto dell'olio, i valori di polifenoli e la doppia vita come oliva da tavola.",
    h1: "Nocellara del Belice, l'oliva fruttata della Sicilia occidentale",
    lead: "La Nocellara del Belice è una varietà di olivo della Valle del Belice, nella Sicilia occidentale. Il suo olio è fruttato e rotondo, con mandorla verde, erbe fresche e pomodoro maturo.",
    region: "Valle del Belice, Sicilia occidentale",
    flavour: "Fruttato e rotondo, con mandorla verde, erbe fresche e pomodoro maturo",
    notes: ["Mandorla verde", "Erbe fresche", "Pomodoro maturo"],
    facts: [
      { label: "Zone di coltivazione", text: "Soprattutto la Valle del Belice, nella Sicilia occidentale", source: "ioc-nocellara" },
      { label: "Maturazione", text: "Tardiva", source: "ioc-nocellara" },
      { label: "Resa in olio", text: "18–19% del peso delle olive", source: "ioc-nocellara" },
      { label: "Pianta", text: "Vigoria media, autosterile", source: "ioc-nocellara" },
      { label: "Avversità e clima", text: "Suscettibile alla siccità; molto suscettibile a mosca dell'olivo, occhio di pavone e rogna", source: "ioc-nocellara" },
      { label: "Oliva da tavola", text: "Polpa soda e croccante, molto adatta alle olive verdi da tavola", source: "ioc-nocellara" },
    ],
    sections: [
      {
        h2: "La Nocellara è un'oliva da olio e una delle olive da tavola siciliane più note",
        blocks: [
          { p: "Le grandi olive di un verde brillante vendute in gastronomia come olive siciliane sono spesso Nocellara del Belice. L'olio ha lo stesso carattere: generoso e fruttato, con abbastanza amaro da far capire che è un olio serio." },
        ],
      },
      {
        h2: "Usa la Nocellara dove l'olio deve accompagnare il piatto",
        blocks: [
          { ul: [
            { k: "A crudo", t: "pesce, insalate, pasta fresca, mozzarella." },
            { k: "In cottura", t: "verdure al forno, pesce, sughi di pomodoro." },
          ] },
        ],
      },
      {
        h2: "ATTIMO ha venduto una Nocellara del Belice della raccolta 2025/26",
        blocks: [
          { p: "ATTIMO Nocellara 2025/26 ha misurato 400 mg/kg di polifenoli totali con IOC Method 1. Il metodo interno del laboratorio ha misurato 137 mg/kg di oleocantale e 209 mg/kg di oleaceina ([certificato di analisi](/it/certificati/nocellara-2526-hplc-2025-11)). È esaurita e non tornerà." },
        ],
      },
    ],
  },

  picholine: {
    title: "Olio di oliva Picholine: polifenoli, gusto e origine",
    description: "Picholine, l'oliva di Nîmes e del sud della Francia: il gusto, i valori di oleocantale da studi pubblicati e gli oli di Picholine dell'Indice dei polifenoli.",
    h1: "Picholine, l'oliva vivace ed erbacea del sud della Francia",
    lead: "La Picholine è una varietà di olivo del Gard, la zona di Nîmes, in Linguadoca. È la varietà principale dell'olio DOP di Nîmes. Il suo olio è vivace ed erbaceo, con mela verde, carciofo e una chiusura piccante e pulita.",
    region: "Gard, Linguadoca e Provenza",
    flavour: "Vivace ed erbaceo, con mela verde, carciofo e una chiusura piccante e pulita",
    notes: ["Erba", "Mela verde", "Carciofo"],
    facts: [
      { label: "Zona di origine", text: "Il Gard, intorno a Nîmes, dove in origine si chiamava Collias", source: "culture2020" },
      { label: "Nome", text: "Forse dai fratelli Picholini, che nel XVIII secolo misero a punto un metodo di concia vicino a Collias", source: "culture2020" },
      { label: "Olio DOP", text: "L'Huile d'olive de Nîmes AOP deve contenere almeno il 70% di Picholine", source: "culture2020" },
      { label: "Maturazione", text: "Da dicembre a gennaio nel Gard", source: "grab2013" },
      { label: "Altri nomi", text: "Collias, Coiasse, Olive de Nîmes", source: "ioc-picholine" },
    ],
    sections: [
      {
        h2: "La Picholine è un'oliva da tavola e da olio",
        blocks: [
          { p: "Le olive verdi e affusolate servite in Francia con l'aperitivo sono di solito Picholine. Dallo stesso frutto si ottiene un olio vivace ed erbaceo, con amaro e piccante misurati." },
          { p: "Nessuno degli studi che abbiamo trovato riporta un intervallo di polifenoli totali per la Picholine francese. Uno studio di due anni sulla Picholine du Languedoc coltivata in Marocco ha misurato 70–156 mg/kg di oleocantale e 82–139 mg/kg di oleaceina ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
        ],
      },
      {
        h2: "La Picholine si abbina alla cucina del sud della Francia",
        blocks: [
          { ul: [
            { k: "A crudo", t: "insalata nizzarda, caprino fresco, pesce alla griglia." },
            { k: "In cottura", t: "ratatouille, verdure, pesce." },
          ] },
          { p: "La Picholine marocaine, la principale oliva del Marocco, è una varietà diversa nonostante il nome." },
        ],
      },
    ],
  },

  koroneiki: {
    title: "Olio di oliva Koroneiki: polifenoli, gusto e origine",
    description: "Koroneiki, la principale oliva greca: il gusto, i polifenoli di 2.649 oli greci e tutti gli oli di Koroneiki dell'Indice dei polifenoli con i valori di laboratorio.",
    h1: "Koroneiki, la piccola oliva da cui viene gran parte dell'olio greco",
    lead: "La Koroneiki è la principale varietà di olivo della Grecia, coltivata nel Peloponneso e a Creta su almeno metà della superficie olivicola del paese. Il suo piccolo frutto dà un olio intenso: fruttato, amaro e piccante, con erbe verdi.",
    region: "Messenia (Peloponneso) e Creta",
    flavour: "Fruttato intenso, amaro e piccante, con erbe verdi e a volte un accenno di frutta tropicale",
    notes: ["Erbe verdi", "Frutta tropicale", "Piccante"],
    facts: [
      { label: "Superficie", text: "50–60% della superficie olivicola greca, soprattutto a Creta e nel Peloponneso", source: "ioc-koroneiki" },
      { label: "Quota dell'olio greco", text: "Circa il 70% dell'olio di oliva greco, secondo una stima del più ampio studio sugli oli greci", source: "diamantakos2021" },
      { label: "Maturazione", text: "Da precoce a media", source: "ioc-koroneiki" },
      { label: "Pianta", text: "Vigoria media, frutto piccolo, produzione alta e costante; si pianta anche negli oliveti superintensivi", source: "ioc-koroneiki" },
      { label: "Avversità e clima", text: "Tollera la siccità; sensibile al freddo; resistente all'occhio di pavone; molto suscettibile alla rogna", source: "ioc-koroneiki" },
    ],
    sections: [
      {
        h2: "La Koroneiki bilancia l'amaro con il fruttato",
        blocks: [
          { p: "Le olive Koroneiki sono piccole. Il loro olio è amaro e piccante, con un fruttato di fondo che gli dà rotondità: erbe verdi e, in alcune raccolte, un accenno di frutta tropicale." },
          { p: "Coltivata nello stesso oliveto spagnolo fianco a fianco con altre 43 varietà, la Koroneiki ha prodotto più oleocantale e oleaceina, i due polifenoli dell'olio di oliva più studiati, di Coratina, Frantoio e Picual ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "Gli oli di Koroneiki vanno da quasi zero a più di 2.600 mg/kg di polifenoli",
        blocks: [
          { p: "Su 2.649 oli greci di Koroneiki misurati con NMR, la media era di 434 mg/kg e i singoli oli andavano da quasi zero a 2.637 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). L'epoca di raccolta spiega gran parte di questa differenza, perché i polifenoli calano con la maturazione delle olive." },
          { ul: [
            { k: "A crudo", t: "insalata greca, pesce alla griglia, agnello, fagioli." },
            { k: "Cosa cercare", t: "una data di raccolta e un certificato di analisi con i polifenoli." },
          ] },
        ],
      },
    ],
  },

  manaki: {
    title: "Olio di oliva Manaki: polifenoli, gusto e origine",
    description: "Manaki, l'oliva di Corinzia, Argolide e Arcadia: il suo olio delicato e floreale e i polifenoli misurati in 261 oli greci.",
    h1: "Manaki, l'oliva delicata e floreale del Peloponneso",
    lead: "La Manaki è una varietà di olivo del Peloponneso, in Grecia, coltivata soprattutto in Corinzia, Argolide e Arcadia. Il suo olio è delicato e floreale, con camomilla, erbe fresche e mandorla.",
    region: "Corinzia, Argolide e Arcadia, Peloponneso",
    flavour: "Delicato e floreale, con camomilla, erbe fresche, mandorla e un fruttato morbido",
    notes: ["Camomilla", "Erbe fresche", "Mandorla"],
    facts: [
      { label: "Zone di coltivazione", text: "Il Peloponneso, soprattutto Corinzia, Argolide e Arcadia", source: "revelou2021" },
      { label: "Polifenoli", text: "La media più bassa di 13 varietà greche in uno studio su quasi 5.000 oli greci", source: "diamantakos2021" },
    ],
    sections: [
      {
        h2: "La Manaki sa di fiori, una nota rara nell'olio di oliva",
        blocks: [
          { p: "La maggior parte degli oli di oliva si descrive per l'amaro, il piccante e il fruttato. La Manaki profuma e sa di camomilla ed erbe di prato, con una morbida chiusura di mandorla." },
          { ul: [
            { k: "Abbinamenti", t: "pesce, formaggi freschi, insalate leggere." },
          ] },
        ],
      },
      {
        h2: "La Manaki ha meno polifenoli di tutte le altre varietà greche",
        blocks: [
          { p: "Nel più ampio studio sugli oli di oliva greci, 261 oli di Manaki avevano in media 260 mg/kg di polifenoli misurati con NMR, il valore più basso di 13 varietà greche ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). È coerente con il suo gusto delicato: sono i polifenoli a rendere l'olio di oliva amaro e piccante." },
          { p: "Negli oliveti greci domina la [Koroneiki](/it/varieta-olive/koroneiki), quindi una Manaki monocultivar è difficile da trovare fuori dalla Grecia." },
        ],
      },
    ],
  },

  kalamon: {
    title: "Olio di oliva Kalamon (Kalamata): polifenoli, gusto e origine",
    description: "Kalamon, l'oliva Kalamata: la varietà greca con più oleocantale, i polifenoli secondo studi pubblicati e tutti gli oli di Kalamon dell'Indice dei polifenoli.",
    h1: "Kalamon, l'oliva Kalamata, la varietà greca con più oleocantale",
    lead: "Kalamon è la varietà dell'oliva Kalamata, scura e a forma di mandorla, del Peloponneso, in Grecia. Coltivata soprattutto per la tavola, dà anche un olio più ricco di oleocantale di quello di qualsiasi altra varietà greca.",
    region: "Messenia e Laconia, Peloponneso",
    flavour: "Ricco e fruttato, con frutta matura, pomodoro e una chiusura molto piccante",
    notes: ["Frutta matura", "Pomodoro", "Piccante deciso"],
    facts: [
      { label: "Zone di coltivazione", text: "Messenia, Laconia, Arcadia, Elide, Etolia-Acarnania e Ftiotide", source: "ioc-kalamon" },
      { label: "Oliva da tavola", text: "Circa il 24% della superficie greca a olive da tavola, coltivata soprattutto per le olive nere alla greca", source: "ioc-kalamon" },
      { label: "Maturazione", text: "Tardiva", source: "ioc-kalamon" },
      { label: "Pianta", text: "Vigoria elevata, frutto grande, resa in olio media", source: "ioc-kalamon" },
      { label: "Avversità e clima", text: "Resistente alla salinità; mediamente resistente al freddo; sensibile al caldo estremo", source: "ioc-kalamon" },
    ],
    sections: [
      {
        h2: "L'olio di Kalamon contiene più oleocantale di quello di ogni altra varietà greca",
        blocks: [
          { p: "L'oleocantale è il polifenolo all'origine del pizzicore in gola. In 59 oli greci di Kalamon la media era di 483 mg/kg, misurati con NMR: la più alta di 13 varietà greche ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115)). L'olio greco con il valore più alto dello studio, 4.003 mg/kg di polifenoli totali, era di Kalamon." },
          { p: "Coltivata nello stesso oliveto spagnolo accanto ad altre 43 varietà, la Kalamon è stata di nuovo quella con più oleocantale, su 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "L'olio monocultivar di Kalamon è raro perché quasi tutte le olive vanno in salamoia",
        blocks: [
          { p: "La Kalamon si coltiva principalmente per le olive nere da tavola, vendute come olive Kalamata. L'olio di Kalamon è l'eccezione, e per questo pochi produttori lo vendono." },
          { ul: [
            { k: "A crudo", t: "carne e pesce alla griglia, pomodori, fagioli, pane." },
          ] },
        ],
      },
    ],
  },

  picual: {
    title: "Olio di oliva Picual: polifenoli, gusto e origine",
    description: "Picual, l'oliva di Jaén e la principale varietà spagnola: gusto, polifenoli da studi pubblicati e tutti gli oli di Picual dell'Indice con i valori di laboratorio.",
    h1: "Picual, la principale oliva spagnola, intensa se raccolta presto",
    lead: "La Picual è la principale varietà di olivo della Spagna, coltivata su più di 850.000 ettari in Andalusia e in quasi tutti gli oliveti di Jaén. Raccolta presto, dà un olio intenso con fico verde, foglia di pomodoro e una chiusura amara.",
    region: "Jaén, Andalusia",
    flavour: "Intenso e leggermente legnoso, con fico verde, foglia di pomodoro e una chiusura amara, appena piccante",
    notes: ["Fico verde", "Foglia di pomodoro", "Nota legnosa"],
    facts: [
      { label: "Superficie", text: "Più di 850.000 ha in Andalusia: il 97% della superficie olivicola di Jaén, circa il 40% a Cordova e Granada", source: "ioc-picual" },
      { label: "Nel mondo", text: "La varietà di olivo più piantata al mondo, circa un quinto di tutti gli oliveti", source: "olivaterm" },
      { label: "Maturazione", text: "Precoce; le olive si staccano facilmente dalla pianta, il che favorisce la raccolta meccanica", source: "ioc-picual" },
      { label: "Pianta", text: "Vigoria media, precoce entrata in produzione, produzione alta e costante", source: "ioc-picual" },
      { label: "Avversità e clima", text: "Tollera freddo, salinità e terreni umidi; molto suscettibile a occhio di pavone e verticilliosi", source: "ioc-picual" },
    ],
    sections: [
      {
        h2: "La Picual ha fama di olio da cucina perché si raccoglie quasi sempre tardi",
        blocks: [
          { p: "La Picual che quasi tutti conoscono è raccolta matura, quando le olive danno più olio. Di raccolta tardiva, la Picual è delicata e più povera di polifenoli. In cottura funziona bene." },
          { p: "Raccolta verde, la stessa varietà dà un olio intenso. L'amaro si fa più profondo; il gusto diventa ricco e leggermente legnoso." },
        ],
      },
      {
        h2: "La Picual è più amara che piccante",
        blocks: [
          { p: "La maggior parte dei polifenoli della Picual sono composti amari affini all'oleuropeina. L'oleocantale, il composto all'origine del pizzicore in gola, è scarso: in un oliveto spagnolo con 44 varietà, la Picual era tra quelle che ne avevano meno ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
      {
        h2: "ATTIMO Picual è una Picual di Jaén di raccolta anticipata",
        blocks: [
          { p: "[ATTIMO Picual](/it/product/picual) viene da un piccolo oliveto di famiglia a Jaén, con olive raccolte presto per conservarne l'intensità. L'olio della raccolta 2026/27 ha misurato 389 mg/kg di polifenoli totali con IOC Method 1 ([certificato di analisi](/it/certificati/picual-2627-hplc-2026-12))." },
        ],
      },
    ],
  },

  arbequina: {
    title: "Olio di oliva Arbequina: polifenoli, gusto e origine",
    description: "Arbequina, l'oliva della Catalogna: il suo olio delicato e burroso, i polifenoli secondo studi pubblicati e perché si pianta negli oliveti superintensivi.",
    h1: "Arbequina, l'oliva delicata della Catalogna, piantata negli oliveti superintensivi di tutto il mondo",
    lead: "L'Arbequina è una varietà di olivo di Arbeca, in Catalogna. Il suo olio è delicato e burroso, con banana verde, mela e mandorla fresca. L'amaro è quasi assente.",
    region: "Arbeca, Catalogna",
    flavour: "Delicato e burroso, con banana verde, mela e mandorla fresca",
    notes: ["Banana verde", "Mela", "Mandorla fresca"],
    facts: [
      { label: "Diffusione", text: "La principale varietà della Catalogna; base degli oli DOP Les Garrigues e Siurana", source: "ioc-arbequina" },
      { label: "Pianta", text: "Vigoria bassa, precoce entrata in produzione, produzione alta e costante", source: "ioc-arbequina" },
      { label: "Superintensivo", text: "La principale varietà degli oliveti superintensivi, con raccolta meccanica", source: "diez2016" },
      { label: "Olio", text: "Resa in olio elevata; l'olio si conserva meno della media", source: "ioc-arbequina" },
      { label: "Avversità e clima", text: "Resiste al freddo; tollera la salinità e l'occhio di pavone; sensibile alla mosca dell'olivo e alla verticilliosi", source: "ioc-arbequina" },
    ],
    sections: [
      {
        h2: "L'Arbequina è l'olio di oliva più facile da apprezzare",
        blocks: [
          { p: "L'Arbequina è morbida e leggermente dolce, quasi senza amaro. Il piccante è un lieve solletico. Chi pensa di non amare l'olio di oliva spesso apprezza l'Arbequina." },
          { p: "In cambio, ha meno polifenoli. In uno studio del 2023/24 in Estremadura, l'olio di Arbequina è sceso da 323 mg/kg con olive verdi a 150 mg/kg con olive mature, sempre sotto la Picual della stessa zona a ogni stadio ([Martínez-Cañas et al., 2026](https://doi.org/10.3390/foods15040726))." },
        ],
      },
      {
        h2: "La pianta piccola ha fatto dell'Arbequina la varietà dei moderni oliveti superintensivi",
        blocks: [
          { p: "Gli olivi di Arbequina crescono lentamente e restano compatti, quindi si possono piantare vicini, in filari che una macchina raccoglie. È la principale varietà di questi oliveti superintensivi ([Díez et al., 2016](https://doi.org/10.3389/fpls.2016.01226))." },
          { ul: [
            { k: "Abbinamenti", t: "dolci e prodotti da forno, soffritti leggeri, maionese, piatti in cui l'olio deve restare sullo sfondo." },
          ] },
        ],
      },
    ],
  },

  hojiblanca: {
    title: "Olio di oliva Hojiblanca: polifenoli, gusto e origine",
    description: "Hojiblanca, l'oliva di Cordova e Malaga: il suo olio equilibrato, i polifenoli secondo studi pubblicati e l'uso come oliva da tavola.",
    h1: "Hojiblanca, l'oliva versatile dell'Andalusia",
    lead: "L'Hojiblanca è una varietà di olivo delle province di Cordova e Malaga, in Andalusia. Per superficie è la terza varietà della Spagna. Il suo olio è equilibrato, con erbe fresche, mandorla verde e una chiusura leggermente dolce.",
    region: "Cordova e Malaga, Andalusia",
    flavour: "Equilibrato, con erbe fresche, mandorla verde e una chiusura leggermente dolce",
    notes: ["Erbe fresche", "Mandorla verde", "Dolcezza"],
    facts: [
      { label: "Superficie", text: "Più di 265.000 ha: Cordova 43%, Malaga 30%, Siviglia 17%, Granada 10%", source: "ioc-hojiblanca" },
      { label: "Nome", text: "Hoja blanca, foglia bianca, per la pagina inferiore chiara delle foglie", source: "olivaterm" },
      { label: "Maturazione", text: "Tardiva; le olive restano ben attaccate alla pianta, il che rende difficile la raccolta meccanica", source: "ioc-hojiblanca" },
      { label: "Oliva da tavola", text: "Coltivata per l'olio e come oliva nera da tavola", source: "ioc-hojiblanca" },
      { label: "Avversità e clima", text: "Resiste a siccità, terreni calcarei e freddo invernale; suscettibile a occhio di pavone, rogna e verticilliosi", source: "ioc-hojiblanca" },
    ],
    sections: [
      {
        h2: "L'Hojiblanca va bene per quasi tutto in cucina",
        blocks: [
          { p: "L'olio di Hojiblanca sa di erbe ed è leggermente fruttato, con un tocco di dolcezza e una lieve chiusura piccante. Si colloca tra la delicata Arbequina e l'intensa Picual." },
          { ul: [
            { k: "A crudo", t: "insalate, pomodori, pane." },
            { k: "In cottura", t: "verdure, pesce, carne, prodotti da forno." },
          ] },
        ],
      },
      {
        h2: "L'Hojiblanca contiene più polifenoli dell'Arbequina",
        blocks: [
          { p: "Negli oli degli stessi frantoi vicino a Estepa, in due raccolte, l'Hojiblanca ha misurato 367–405 mg/kg di polifenoli contro i 222–231 mg/kg dell'Arbequina ([Borges et al., 2019](https://doi.org/10.3390/antiox8070217))." },
        ],
      },
    ],
  },

  chetoui: {
    title: "Olio di oliva Chétoui: polifenoli, gusto e origine",
    description: "Chétoui, l'oliva del nord della Tunisia: il suo olio intenso e amaro e i polifenoli secondo studi pubblicati.",
    h1: "Chétoui, l'oliva amara del nord della Tunisia",
    lead: "La Chétoui è una varietà di olivo di Manouba, nel nord della Tunisia, e la seconda varietà da olio del paese dopo la Chemlali. Il suo olio è amaro, piccante ed erbaceo, con erbe verdi e rucola selvatica.",
    region: "Nord della Tunisia",
    flavour: "Amaro, piccante ed erbaceo, con erbe verdi fresche e rucola selvatica",
    notes: ["Erbe verdi", "Rucola selvatica", "Piccante"],
    facts: [
      { label: "Origine", text: "Manouba, a nord di Tunisi", source: "ioc-chetoui" },
      { label: "Superficie", text: "Circa il 12% della superficie olivicola tunisina e il 30% degli olivi; seconda varietà da olio della Tunisia", source: "ioc-chetoui" },
      { label: "Maturazione", text: "Media", source: "ioc-chetoui" },
      { label: "Clima", text: "Adatta agli inverni freddi del nord; produce poco nel centro e nel sud, più caldi", source: "ioc-chetoui" },
      { label: "Avversità", text: "Estremamente suscettibile alla verticilliosi", source: "ioc-chetoui" },
    ],
    sections: [
      {
        h2: "La Chétoui dà uno degli oli più amari del Mediterraneo",
        blocks: [
          { p: "Nell'olio di oliva l'amaro viene soprattutto dai composti affini all'oleuropeina. Coltivata in un oliveto spagnolo accanto ad altre 43 varietà, la Chétoui ne ha prodotti più di tutte le 44 ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "In uno studio tunisino su varietà locali e importate, la Chétoui di Zaghouan aveva il valore più alto di polifenoli, 446 mg/kg, davanti alla Koroneiki con 403 mg/kg. La Chétoui di Béja ne conteneva 398 mg/kg ([Dabbou et al., 2009](https://doi.org/10.1002/jsfa.3588))." },
          { ul: [
            { k: "A crudo", t: "carne alla griglia, couscous, ceci, verdure amare." },
          ] },
        ],
      },
      {
        h2: "La maggior parte dell'olio tunisino si vende sfuso, senza indicare la varietà",
        blocks: [
          { p: "La Tunisia è uno dei maggiori produttori di olio di oliva al mondo. Gran parte del suo olio lascia il paese sfuso, per essere miscelato e imbottigliato altrove. La varietà arriva di rado in etichetta, quindi nei negozi europei la Chétoui monocultivar è poco comune." },
        ],
      },
    ],
  },

  galega: {
    title: "Olio di oliva Galega: gusto e origine",
    description: "Galega, l'oliva tradizionale del Portogallo: il suo olio delicato e dolce, dove cresce e perché sta diventando più rara.",
    h1: "Galega, l'oliva tradizionale del Portogallo",
    lead: "La Galega è la varietà di olivo tradizionale del Portogallo, con circa il 60% degli olivi del paese. Cinque dei sei oli DOP portoghesi la includono tra le loro varietà. Il suo olio è delicato e dolce, con mela matura e mandorla fresca.",
    region: "Centro e sud",
    flavour: "Delicato e fruttato, con mela matura, mandorla fresca e una lieve dolcezza",
    notes: ["Mela matura", "Mandorla fresca", "Dolcezza"],
    facts: [
      { label: "Diffusione", text: "Circa il 60% degli olivi del Portogallo; legata a 5 dei 6 oli DOP del paese", source: "sales2020" },
      { label: "Maturazione", text: "Precoce, tra le prime varietà portoghesi", source: "sales2020" },
      { label: "Resa in olio", text: "Bassa, sotto il 18% del peso delle olive", source: "sales2020" },
      { label: "Avversità e clima", text: "Resiste alla siccità; molto sensibile a lebbra (antracnosi), rogna e mosca dell'olivo", source: "sales2020" },
      { label: "Oliva da tavola", text: "Coltivata per l'olio e per le olive da tavola", source: "ioc-galega" },
    ],
    sections: [
      {
        h2: "La Galega dà un olio morbido e dolce",
        blocks: [
          { p: "L'olio di Galega è morbido e fruttato, con un amaro lieve e un piccante discreto. È di casa nella cucina portoghese: pesce alla griglia, baccalà, patate, verdure." },
          { p: "Gli oli extravergini di Galega della Beira Baixa, da olive raccolte prima della piena maturazione, contenevano da 352 a 681 mg/kg di polifenoli ([Peres et al., 2024](https://doi.org/10.3390/foods13111734)). Negli oli di Castelo Branco, i fenoli erano più alti con olive raccolte presto e calavano con la maturazione ([Peres et al., 2016](https://doi.org/10.1016/j.foodchem.2016.05.022))." },
        ],
      },
      {
        h2: "Nei nuovi oliveti portoghesi si piantano altre varietà, così la Galega diventa più rara",
        blocks: [
          { p: "Negli oliveti tradizionali non irrigui, la Galega dà da 3 a 5 tonnellate di olive per ettaro. Gli oliveti ad alta densità di varietà importate come l'[Arbequina](/it/varieta-olive/arbequina) ne danno da 8 a 13, quindi la maggior parte dei nuovi impianti usa quelle ([Sales et al., 2020](https://doi.org/10.3390/agronomy10101467))." },
        ],
      },
    ],
  },

  bjelica: {
    title: "Olio di oliva Istarska Bjelica: polifenoli, gusto e origine",
    description: "Istarska Bjelica, l'oliva istriana che resiste al freddo: il suo olio amaro e piccante, i polifenoli e l'olio DOP che la richiede.",
    h1: "Istarska Bjelica, l'oliva dell'Istria che resiste al freddo",
    lead: "L'Istarska Bjelica, in Italia Bianchera, è la principale varietà di olivo dell'Istria, la penisola che appartiene quasi tutta a Croazia e Slovenia. Cresce vicino al limite settentrionale dell'olivicoltura e sopporta il freddo meglio della maggior parte delle varietà. Il suo olio profuma di olive fresche ed erba tagliata, con un gusto amaro e una chiusura piccante.",
    region: "Istria",
    flavour: "Oliva verde fresca ed erba tagliata, con un gusto amaro e una chiusura piccante",
    notes: ["Erba tagliata", "Pomodoro verde", "Carciofo"],
    facts: [
      { label: "Origine", text: "Istria; secondo la tradizione, San Dorligo della Valle (Dolina), vicino a Trieste", source: "ioc-bjelica" },
      { label: "Diffusione", text: "Circa il 70% degli olivi piantati in Slovenia", source: "govsi" },
      { label: "Maturazione", text: "Tardiva; oggi si raccoglie da metà ottobre", source: "ioc-bjelica" },
      { label: "Clima", text: "Sopporta bene il freddo", source: "ioc-bjelica" },
      { label: "Avversità", text: "Molto sensibile alla mosca dell'olivo", source: "ioc-bjelica" },
    ],
    sections: [
      {
        h2: "L'olio dell'Istria slovena deve contenere almeno il 30% di Istarska Bjelica",
        blocks: [
          { p: "L'olio DOP dell'Istria slovena deve contenere almeno il 30% di Istrska belica, come si chiama la varietà in Slovenia. Il disciplinare ne spiega il motivo: i suoi oli contengono molti più polifenoli di quelli delle altre varietà locali ([DOP Istria slovena, 2014](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014XC0614(01)))." },
          { p: "Con olive raccolte in Istria nello stesso giorno di ottobre, il suo olio conteneva 642 mg/kg di polifenoli. Il [Leccino](/it/varieta-olive/leccino) della stessa raccolta ne conteneva 200 mg/kg ([Koprivnjak et al., 2012](https://hrcak.srce.hr/file/124878))." },
          { ul: [
            { k: "A crudo", t: "pesce alla griglia, fagioli, verdure amare, verdure crude." },
          ] },
        ],
      },
      {
        h2: "L'Istarska Bjelica si è diffusa in Istria dopo la gelata del 1956",
        blocks: [
          { p: "Dopo la forte gelata del 1956, l'Istarska Bjelica si è diffusa rapidamente in tutta l'Istria perché sopporta bene le basse temperature ([catalogo COI](https://worldolivecatalogue.internationaloliveoil.org/en/variety/slovenia/istarska-bjelica)). Da allora il cambiamento climatico ne ha spostato la raccolta da metà novembre a metà ottobre." },
        ],
      },
    ],
  },

  oblica: {
    title: "Olio di oliva Oblica: polifenoli, gusto e origine",
    description: "Oblica, la principale oliva della Croazia: il suo olio fruttato con note di banana e pomodoro, i polifenoli e le isole di Brazza e Solta.",
    h1: "Oblica, la principale oliva della Croazia",
    lead: "L'Oblica è la varietà di olivo più piantata della Croazia, presente nel 60–75% degli oliveti del paese. Viene dalla Dalmazia centrale e dalle sue isole. Il suo olio è fruttato, con banana, pomodoro e mela verde. L'amaro è equilibrato.",
    region: "Dalmazia centrale",
    flavour: "Fruttato, con banana, pomodoro e mela verde; amaro e piccante equilibrati",
    notes: ["Banana", "Pomodoro", "Mela verde"],
    facts: [
      { label: "Diffusione", text: "60–75% degli oliveti della Croazia", source: "ioc-oblica" },
      { label: "Maturazione", text: "Precoce; si raccoglie da fine settembre", source: "pdo-brac" },
      { label: "Frutto", text: "Circa 5 g, per olio e olive da tavola", source: "zanetic2021" },
      { label: "Impollinazione", text: "Non può autoimpollinarsi", source: "vuletin2021" },
      { label: "Clima", text: "Tollera la siccità; sensibile al freddo primaverile", source: "ioc-oblica" },
    ],
    sections: [
      {
        h2: "L'olio di Oblica profuma di banana, pomodoro e mela verde",
        blocks: [
          { p: "In un confronto tra quattro oli monocultivar della Dalmazia, solo l'Oblica profumava di banana, insieme a pomodoro e mela. Era anche la meno astringente ([Žanetić et al., 2021](https://doi.org/10.3390/plants10101995))." },
          { p: "I suoi polifenoli dipendono da dove e quando si raccolgono le olive. In tre raccolte in Dalmazia, gli oli andavano da 185 a 760 mg/kg. Gli oliveti dell'entroterra davano circa il doppio di quelli sulla costa, dove il valore si dimezzava con la maturazione ([Jukić Špika et al., 2021](https://doi.org/10.3390/antiox10050689))." },
        ],
      },
      {
        h2: "A Solta gli olivicoltori innestano una seconda varietà sugli olivi di Oblica",
        blocks: [
          { p: "L'Oblica non allega con il proprio polline: in un oliveto dalmata, nessuno dei suoi semi veniva da autoimpollinazione ([Vuletin Selak et al., 2021](https://doi.org/10.3390/plants10112356))." },
          { p: "Sull'isola di Solta (Šolta), gli olivicoltori innestano un ramo di Levantinka sugli olivi di Oblica. Il ramo innestato migliora la fertilità e la produzione della pianta ([DOP Šolta, 2016](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52016XC0602%2802%29))." },
        ],
      },
    ],
  },

  memecik: {
    title: "Olio di oliva Memecik: polifenoli, gusto e origine",
    description: "Memecik, l'oliva della costa egea della Turchia: il suo olio intenso, perché i polifenoli dipendono dalla data di raccolta e le sue olive da tavola.",
    h1: "Memecik, l'oliva della costa egea della Turchia",
    lead: "La Memecik è la principale varietà di olivo della costa egea meridionale della Turchia, intorno ad Aydın, Smirne e Muğla. Rappresenta circa il 19% degli olivi del paese. Il suo olio di raccolta anticipata è intenso: mandorla verde, mela verde ed erba tagliata, con amaro e piccante decisi.",
    region: "Aydın e Muğla",
    flavour: "Mandorla verde, mela verde ed erba tagliata, con amaro e piccante pronunciati",
    notes: ["Mandorla verde", "Mela verde", "Erba tagliata"],
    facts: [
      { label: "Origine", text: "Provincia di Muğla", source: "ioc-memecik" },
      { label: "Diffusione", text: "Circa il 19% degli olivi della Turchia", source: "ioc-memecik" },
      { label: "Maturazione", text: "Le olive maturano da metà novembre a metà dicembre", source: "ioc-memecik" },
      { label: "Clima", text: "Molto tollerante alla siccità; adatta agli oliveti non irrigui", source: "ioc-memecik" },
      { label: "Oliva da tavola", text: "Tutelata dalla DOP come olive Aydın Memecik; si vende verde, rosata e nera", source: "pdo-aydin-table" },
    ],
    sections: [
      {
        h2: "I polifenoli della Memecik calano di oltre il 90% tra ottobre e gennaio",
        blocks: [
          { p: "In un oliveto vicino a Smirne, l'olio di olive Memecik verdi raccolte a metà ottobre conteneva 615 mg/kg di polifenoli. L'olio degli stessi alberi a gennaio, da olive del tutto mature, ne conteneva 53 mg/kg. Con i polifenoli è calato anche l'amaro ([Yemişçioğlu et al., 2016](https://doi.org/10.15237/gida.GD16028))." },
          { p: "Gli oli DOP di Milas e Aydın sono fatti di sola Memecik, o con almeno il 95% di questa varietà ([DOP Milas, 2020](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2020.270.01.0007.01.ENG))." },
        ],
      },
      {
        h2: "La Memecik prende il nome dalla piccola punta del frutto",
        blocks: [
          { p: "La Memecik prende il nome dalla piccola punta a forma di capezzolo all'estremità del frutto, il tratto che la distingue dalle altre varietà ([DOP olive da tavola Aydın Memecik, 2024](https://eur-lex.europa.eu/eli/C/2024/6963))." },
          { p: "Tra i suoi altri nomi ci sono Aşı Yeli, Tekir e Yağlık. Yağlık significa oleoso e si usa anche per altre varietà turche." },
        ],
      },
    ],
  },

  cornicabra: {
    title: "Olio di oliva Cornicabra: polifenoli, gusto e origine",
    description: "Cornicabra, l'oliva della Spagna centrale: il suo olio amaro, che profuma di mandorla, e uno dei livelli di polifenoli più alti tra tutte le varietà.",
    h1: "Cornicabra, l'oliva della Spagna centrale",
    lead: "La Cornicabra è la principale varietà di olivo della Castiglia-La Mancia, intorno a Toledo e Ciudad Real. È la quarta varietà più piantata della Spagna, su 225.799 ha. Il suo olio è fruttato, con mandorla ed erbe verdi. Chiude su una nota amara.",
    region: "Toledo e Ciudad Real",
    flavour: "Fruttato da medio a intenso, con mandorla, erbe verdi e una chiusura amara",
    notes: ["Mandorla", "Erbe verdi", "Chiusura amara"],
    facts: [
      { label: "Origine", text: "Mora, in provincia di Toledo", source: "pdo-montes-de-toledo" },
      { label: "Superficie", text: "225.799 ha, l'8% degli oliveti spagnoli (2024)", source: "esyrce2024" },
      { label: "Maturazione", text: "Tardiva", source: "ioc-cornicabra" },
      { label: "Clima", text: "Tollera siccità, gelo e terreni poveri", source: "ioc-cornicabra" },
      { label: "Avversità", text: "Estremamente suscettibile alla verticilliosi", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "La Cornicabra è seconda per polifenoli tra 44 varietà coltivate fianco a fianco",
        blocks: [
          { p: "In un oliveto di Cordova in cui 44 varietà crescevano nelle stesse condizioni, l'olio di Cornicabra è risultato secondo per polifenoli in tre raccolte ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
          { p: "In un oliveto marocchino con 13 varietà, in entrambe le stagioni era quello con più polifenoli responsabili dell'amaro e del piccante ([Bajoub et al., 2017](https://doi.org/10.3390/ijms18010052))." },
          { ul: [
            { k: "A crudo", t: "agnello arrosto, selvaggina, legumi, insalate di pomodori." },
          ] },
        ],
      },
      {
        h2: "L'olio Montes de Toledo è fatto di sola Cornicabra",
        blocks: [
          { p: "L'olio DOP Montes de Toledo si può fare solo con la Cornicabra. Nel 1977 la varietà occupava il 99,6% degli oliveti della provincia di Toledo ([DOP Montes de Toledo](https://www.mapa.gob.es/images/es/aceite_montes_toledo_2015_09_24_tcm30-211476.pdf))." },
          { p: "Il nome significa corno di capra, per la forma ricurva del frutto, simile a un corno." },
        ],
      },
    ],
  },

  arbosana: {
    title: "Olio di oliva Arbosana: polifenoli, gusto e origine",
    description: "Arbosana, l'oliva catalana degli oliveti superintensivi: i polifenoli, perché si pianta accanto all'Arbequina e quali sono le varietà da cui discende.",
    h1: "Arbosana, l'oliva catalana degli oliveti superintensivi",
    lead: "L'Arbosana è una varietà di olivo del Penedès, in Catalogna. È una pianta piccola che entra presto in produzione e produce ogni anno. Si coltiva negli oliveti superintensivi, filari fitti raccolti a macchina, in Spagna, in California e altrove.",
    region: "Penedès, Catalogna",
    flavour: "",
    notes: [],
    facts: [
      { label: "Origine", text: "Penedès, Catalogna", source: "ioc-arbosana" },
      { label: "Superficie", text: "16.681 ha in Spagna (2024)", source: "esyrce2024" },
      { label: "Maturazione", text: "Tardiva", source: "ioc-arbosana" },
      { label: "Pianta", text: "Piccola e densa; entrata in produzione molto precoce, produzione abbondante ogni anno", source: "ioc-arbosana" },
      { label: "Avversità", text: "Molto resistente all'occhio di pavone", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "L'Arbosana si pianta con l'Arbequina negli oliveti superintensivi",
        blocks: [
          { p: "Arbequina e Arbosana sono le due varietà tradizionali più piantate negli oliveti superintensivi ([catalogo COI](https://worldolivecatalogue.internationaloliveoil.org/en/document/module-2-variability/cultivar-suitability-different-olive-growing-systems)). Appartengono a gruppi di impollinazione opposti, quindi si impollinano a vicenda ([Mariotti et al., 2021](https://doi.org/10.1111/eva.13175))." },
          { p: "L'[Arbequina](/it/varieta-olive/arbequina) è anche la madre dell'Arbosana. Il padre è probabilmente la Vaneta, una varietà locale della stessa zona ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "L'olio di Arbosana ha più polifenoli se le olive si raccolgono presto",
        blocks: [
          { p: "In un oliveto superintensivo in California, l'olio di Arbosana conteneva fino a 420 mg/kg di polifenoli nelle prime raccolte e circa 110 mg/kg a inizio dicembre ([Polari et al., 2021](https://doi.org/10.3390/agronomy11020313))." },
          { p: "Nell'oliveto di Cordova con 44 varietà, tutte raccolte allo stesso grado di maturazione, si è classificata 41ª ([Miho et al., 2021](https://doi.org/10.1016/j.foodchem.2020.128357))." },
        ],
      },
    ],
  },

  "picholine-marocaine": {
    title: "Olio di oliva Picholine marocaine: polifenoli, gusto e origine",
    description: "Picholine marocaine, l'oliva della maggior parte degli oliveti del Marocco: l'olio, le olive da tavola e in cosa differisce dalla Picholine francese.",
    h1: "Picholine marocaine, l'oliva del Marocco",
    lead: "La Picholine marocaine è la principale varietà di olivo del Marocco e rappresenta la maggior parte degli olivi del paese. Cresce dalle montagne al sud arido e dà sia olio sia olive da tavola. Il suo olio ha un fruttato medio ed equilibrato, con pomodoro e cardo.",
    region: "Tutto il Marocco",
    flavour: "Fruttato medio ed equilibrato, con pomodoro e cardo e una consistenza morbida",
    notes: ["Pomodoro", "Cardo", "Consistenza morbida"],
    facts: [
      { label: "Diffusione", text: "Circa l'80% degli oliveti del Marocco secondo il catalogo COI; oltre il 96% degli olivi secondo la rassegna COI del 2012", source: "ioc-picholine-marocaine" },
      { label: "Clima", text: "Tollera siccità e caldo", source: "ioc-drought" },
      { label: "Oliva da tavola", text: "Si usa verde, invaiata e nera", source: "ioc-picholine-marocaine" },
      { label: "Impollinazione", text: "Rilascia molto polline; buon impollinatore", source: "ioc-picholine-marocaine" },
      { label: "Avversità", text: "Molto suscettibile all'occhio di pavone", source: "ioc-peacock" },
    ],
    sections: [
      {
        h2: "La Picholine marocaine e la Picholine francese sono varietà diverse",
        blocks: [
          { p: "La Picholine marocaine ha lo stesso nome della [Picholine](/it/varieta-olive/picholine) della Linguadoca, in Francia. Il DNA le distingue; appartengono anche a gruppi di impollinazione opposti ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Uno studio del DNA del 2026 indica come sue genitrici due varietà andaluse, Gordal Sevillana e Lechín de Granada. La [Cornicabra](/it/varieta-olive/cornicabra) ha le stesse due genitrici ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "L'olio di Ouezzane è fatto di sola Picholine marocaine",
        blocks: [
          { p: "L'olio a indicazione geografica di Ouezzane, nel nord del Marocco, si può fare solo con la Picholine marocaine. Deve contenere almeno 200 mg/kg di polifenoli ([IG Ouezzane, 2013](https://www.wipo.int/wipolex/fr/text/580719))." },
          { p: "Il suo olio resta fluido fino a −12 °C ([catalogo COI](https://worldolivecatalogue.internationaloliveoil.org/en/variety/marocco/picholine-marocaine))." },
        ],
      },
    ],
  },

  cobrancosa: {
    title: "Olio di oliva Cobrançosa: polifenoli, gusto e origine",
    description: "Cobrançosa, l'oliva di Trás-os-Montes: il suo olio verde e piccante e i polifenoli, tra i più alti delle varietà portoghesi.",
    h1: "Cobrançosa, l'oliva del nord del Portogallo",
    lead: "La Cobrançosa è una varietà di olivo di Trás-os-Montes, nel nord-est del Portogallo, oggi coltivata in tutto il paese. Il suo olio è verde e fruttato, con pomodoro, cavolo e mela verde. L'amaro è medio e il piccante netto.",
    region: "Trás-os-Montes",
    flavour: "Fruttato verde con pomodoro, cavolo e mela verde; amaro e piccante medi",
    notes: ["Pomodoro", "Cavolo", "Mela verde"],
    facts: [
      { label: "Origine", text: "Trás-os-Montes, nord-est del Portogallo", source: "oliveira2025" },
      { label: "Maturazione", text: "Media; circa due settimane dopo la Galega", source: "ferro2020" },
      { label: "Resa in olio", text: "18–22% del peso delle olive", source: "oliveira2025" },
      { label: "Clima", text: "Tollera caldo e freddo; sensibile a siccità e salinità", source: "ioc-portugal2012" },
      { label: "Pianta", text: "Molto produttiva e autofertile", source: "ioc-portugal2012" },
    ],
    sections: [
      {
        h2: "La Cobrançosa aveva più polifenoli di tutte su 7 varietà portoghesi",
        blocks: [
          { p: "Negli oli moliti in laboratorio di Trás-os-Montes e della Beira Interior, la Cobrançosa conteneva circa 700 mg/kg di polifenoli, il valore più alto di 7 varietà portoghesi analizzate. Aveva anche il fruttato verde più intenso ([Oliveira, tesi di laurea magistrale](https://bibliotecadigital.ipb.pt/server/api/core/bitstreams/a21d25a6-b9a7-4391-9f06-b4620226fd8d/content))." },
          { ul: [
            { k: "A crudo", t: "pesce alla griglia, baccalà, insalate di pomodori, verdure a foglia." },
          ] },
        ],
      },
      {
        h2: "Negli oli DOP portoghesi la Cobrançosa si unisce alla Galega",
        blocks: [
          { p: "L'olio del Ribatejo deve contenere almeno il 55% di [Galega](/it/varieta-olive/galega), con al massimo il 45% di Cobrançosa ([DOP Ribatejo](https://tradicional.dgadr.gov.pt/images/prod_imagens/azeites/docs/ce_az_ribatejo.pdf))." },
          { p: "In un'azienda dell'Alentejo, la Cobrançosa è stata raccolta due settimane dopo la Galega, con olive grandi quasi il doppio ([Ferro et al., 2020](https://doi.org/10.3390/app10113930))." },
        ],
      },
    ],
  },

  chemlali: {
    title: "Olio di oliva Chemlali: polifenoli, gusto e origine",
    description: "Chemlali, l'oliva di Sfax e di gran parte della Tunisia: il suo olio delicato, il frutto minuscolo e la foresta di olivi di Sfax.",
    h1: "Chemlali, l'oliva di Sfax",
    lead: "La Chemlali è la principale varietà di olivo della Tunisia, sul 56% della superficie olivicola. Viene da Sfax. Cresce nel centro e nel sud del paese, dove sopporta siccità, caldo e salinità. Il frutto pesa circa 1 g. L'olio è fruttato e delicato, con mandorla verde.",
    region: "Sfax, Tunisia centrale",
    flavour: "Fruttato e delicato, con mandorla verde e a volte pomodoro",
    notes: ["Mandorla verde", "Pomodoro"],
    facts: [
      { label: "Diffusione", text: "56% della superficie olivicola tunisina e 69% degli olivi", source: "ioc-chemlali" },
      { label: "Maturazione", text: "Precoce; si raccoglie da ottobre", source: "ioc-chemlali" },
      { label: "Frutto", text: "Circa 1 g, tra i più piccoli di tutte le varietà", source: "zarrouk2009" },
      { label: "Clima", text: "Tollera siccità, caldo e salinità", source: "ioc-chemlali" },
      { label: "Avversità", text: "Estremamente suscettibile alla verticilliosi", source: "ioc-chemlali" },
    ],
    sections: [
      {
        h2: "La Chemlali cresce nella foresta di olivi di Sfax, 17 alberi per ettaro",
        blocks: [
          { p: "Intorno a Sfax gli olivi di Chemlali crescono senza irrigazione a 24 m l'uno dall'altro, circa 17 alberi per ettaro. Questo impianto è noto come foresta di olivi di Sfax ([catalogo COI](https://worldolivecatalogue.internationaloliveoil.org/en/variety/tunisia/chemlali-sfax))." },
          { p: "Da questa varietà ne discendono altre: uno studio del DNA del 2026 la indica come genitrice dell'israeliana Barnea e di sei varietà egiziane ([Gómez-Gálvez et al., 2026](https://doi.org/10.1186/s12870-026-08504-y))." },
        ],
      },
      {
        h2: "L'olio di Chemlali di una raccolta di ottobre conteneva da 730 a 890 mg/kg di polifenoli",
        blocks: [
          { p: "In un oliveto della Tunisia centrale, con raccolta a ottobre, l'olio di Chemlali conteneva da 730 a 890 mg/kg di polifenoli ([Guerfel et al., 2012](https://doi.org/10.3989/gya.010712))." },
          { p: "L'olio a origine protetta di Monastir, sulla costa orientale della Tunisia, deve contenere almeno il 98% di Chemlali ([IP Monastir, 2010](https://faolex.fao.org/docs/pdf/tun107155.pdf))." },
        ],
      },
    ],
  },

  tsounati: {
    title: "Olio di oliva Tsounati: polifenoli, gusto e origine",
    description: "Tsounati, l'oliva di montagna della Creta occidentale: la raccolta tardiva, la resistenza al freddo e il suo olio.",
    h1: "Tsounati, l'oliva di montagna di Creta",
    lead: "La Tsounati è una varietà di olivo della Creta occidentale e del Peloponneso meridionale, chiamata anche Mastoidis e, in Laconia, Athinolia. Sopporta il freddo, quindi a Creta cresce più in alto della Koroneiki. Le olive si raccolgono tardi, da fine dicembre.",
    region: "Creta occidentale",
    flavour: "Fruttato, con un profumo fruttato di oliva e amaro e piccante leggeri",
    notes: [],
    facts: [
      { label: "Diffusione", text: "15–20% degli oliveti della Grecia, secondo la stima del COI", source: "ioc-tsounati" },
      { label: "Maturazione", text: "Tardiva; si raccoglie da fine dicembre, in montagna fino ad aprile", source: "pdo-selino" },
      { label: "Clima", text: "Sopporta il freddo; sensibile al caldo", source: "ioc-tsounati" },
      { label: "Oliva da tavola", text: "Si usa verde e nera sotto sale", source: "ioc-tsounati" },
      { label: "Avversità", text: "Estremamente suscettibile alla verticilliosi", source: "ioc-verticillium" },
    ],
    sections: [
      {
        h2: "A Creta la Tsounati cresce sopra i 500 m, dove si ferma la Koroneiki",
        blocks: [
          { p: "A Selino, nella Creta occidentale, la [Koroneiki](/it/varieta-olive/koroneiki) si coltiva fino a circa 500 m. Più in alto gli olivicoltori piantano la Tsounati perché sopporta il freddo ([DOP Selino, 2009](http://publications.europa.eu/resource/cellar/13d6b292-61d7-4be1-9705-7de5fff4f52e))." },
          { p: "La raccolta comincia a fine dicembre, si interrompe nelle settimane più fredde e finisce ad aprile. L'olio DOP di Selino contiene almeno il 60% di Tsounati e al massimo il 40% di Koroneiki." },
        ],
      },
      {
        h2: "Gli oli greci venduti come Athinolia hanno in media più polifenoli della Koroneiki",
        blocks: [
          { p: "Misurati con NMR, un metodo che conta polifenoli specifici, gli oli greci venduti come Athinolia avevano in media 585 mg/kg. Gli oli di Koroneiki avevano in media 434 mg/kg ([Diamantakos et al., 2021](https://doi.org/10.3390/molecules26041115))." },
          { p: "La scheda del COI sulla Tsounati segnala che a Creta ci sono molti olivi millenari che danno ancora frutti ([catalogo COI](https://worldolivecatalogue.internationaloliveoil.org/en/variety/greece/tsounati))." },
        ],
      },
    ],
  },

  taggiasca: {
    title: "Olio di oliva Taggiasca: polifenoli, gusto e origine",
    description: "Taggiasca, l'oliva della Liguria: il suo olio delicato che sa di mandorla, i polifenoli secondo studi pubblicati e il DNA che condivide con il Frantoio.",
    h1: "Taggiasca, l'oliva della Liguria",
    lead: "La Taggiasca è la principale varietà di olivo del Ponente ligure, la costa tra Savona e il confine francese. Dà sia olio sia olive da tavola. Il suo olio sa di mandorla fresca, con un po' di erba e carciofo. L'amaro e il piccante sono leggeri.",
    region: "Ponente ligure",
    flavour: "Mandorla fresca, con un po' di erba e carciofo; amaro e piccante leggeri",
    notes: ["Mandorla fresca", "Erba", "Carciofo"],
    facts: [
      { label: "Diffusione", text: "Circa il 90% degli olivi della provincia di Imperia", source: "rellini2022" },
      { label: "Maturazione", text: "Tardiva e lenta; si raccoglie da novembre a febbraio", source: "italia-taggiasca" },
      { label: "Pianta", text: "Produzione alta e costante; parzialmente autofertile", source: "oleadb-taggiasca" },
      { label: "Clima", text: "Suscettibile al gelo", source: "pgi-taggiasche" },
      { label: "Avversità", text: "Suscettibile a mosca dell'olivo, occhio di pavone e rogna", source: "liguria2006" },
    ],
    sections: [
      {
        h2: "Quasi tutto l'olio Riviera Ligure viene dalla Taggiasca",
        blocks: [
          { p: "Riviera Ligure è l'olio DOP della Liguria. In un anno medio, quasi tutto si ottiene dalla Taggiasca ([DOP Riviera Ligure, 2023](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.C_.2023.078.01.0014.01.ENG)). Qui per tradizione gli olivicoltori continuano a raccogliere fino a stagione avanzata, e questo rende l'olio più delicato." },
          { ul: [
            { k: "A crudo", t: "pesto, insalate, pesce al vapore." },
            { k: "In cottura e al forno", t: "verdure, marinate, torte." },
          ] },
        ],
      },
      {
        h2: "Taggiasca e Frantoio hanno lo stesso DNA",
        blocks: [
          { p: "Due studi del DNA su olive italiane non sono riusciti a distinguere la Taggiasca dal [Frantoio](/it/varieta-olive/frantoio), la principale oliva da olio della Toscana ([Mousavi et al., 2017](https://doi.org/10.3389/fpls.2017.01283); [D’Agostino et al., 2018](https://doi.org/10.1038/s41598-018-34207-y)). In Liguria l'oliva prende il nome dalla città di Taggia, dove i monaci benedettini piantarono i primi alberi nel X secolo ([IGP Olive taggiasche liguri, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
      {
        h2: "Dal 2025 le olive taggiasche da tavola hanno una propria IGP",
        blocks: [
          { p: "Le Olive taggiasche liguri sono olive taggiasche coltivate in Liguria e tenute in salamoia per almeno 45 giorni. Hanno un gusto dolce con una lieve nota amara, e la polpa si stacca facilmente dal nocciolo ([IGP Olive taggiasche liguri, 2025](https://eur-lex.europa.eu/eli/C/2025/3097/oj/eng))." },
        ],
      },
    ],
  },

  carolea: {
    title: "Olio di oliva Carolea: polifenoli, gusto e origine",
    description: "Carolea, la principale oliva della Calabria: il suo olio erbaceo, le olive da tavola e l'olio Lametia, fatto quasi interamente con questa varietà.",
    h1: "Carolea, l'oliva della Calabria",
    lead: "La Carolea è la principale varietà di olivo della Calabria, su più di 50.000 ha, soprattutto intorno a Catanzaro. Dà sia olio sia olive da tavola. Il suo olio ha un fruttato medio ed erbaceo, con carciofo e mandorla fresca. L'amaro e il piccante sono lievi.",
    region: "Piana di Lamezia, Calabria",
    flavour: "Erbaceo, con carciofo e mandorla fresca; amaro e piccante lievi",
    notes: ["Erba", "Carciofo", "Mandorla fresca"],
    facts: [
      { label: "Superficie", text: "Più di 50.000 ha", source: "ioc-carolea" },
      { label: "Maturazione", text: "Tardiva; si raccoglie a novembre e dicembre", source: "pdo-lametia" },
      { label: "Resa in olio", text: "18–22% del peso delle olive", source: "ioc-carolea" },
      { label: "Clima", text: "Tollera freddo e siccità", source: "ioc-carolea" },
      { label: "Avversità", text: "Suscettibile alla mosca dell'olivo", source: "ioc-carolea" },
    ],
    sections: [
      {
        h2: "L'olio Lametia deve contenere almeno il 90% di Carolea",
        blocks: [
          { p: "L'olio DOP Lametia, della piana intorno a Lamezia Terme, deve contenere almeno il 90% di Carolea. Il resto viene dagli olivi piantati in mezzo alla Carolea per impollinarla ([DOP Lametia, 2026](https://www.gazzettaufficiale.it/eli/gu/2026/07/30/175/sg/pdf))." },
          { p: "Lo stesso disciplinare dice che la varietà è nata vicino a Nicastro, oggi parte di Lamezia Terme. Da lì viene un altro dei suoi nomi, Nicastrese." },
        ],
      },
      {
        h2: "I polifenoli della Carolea sono più alti a inizio stagione",
        blocks: [
          { p: "L'olio calabrese di Carolea di una raccolta di novembre conteneva 716 mg/kg di polifenoli. La raccolta di dicembre ne ha dati 450 mg/kg ([Piscopo et al., 2018](https://doi.org/10.9755/ejfa.2018.v30.i7.1739))." },
          { p: "Gli oli commerciali di Carolea nella banca dati italiana degli oli monovarietali andavano da 218 a 393 mg/kg ([Olimono](https://www.olimonovarietali.it/database/monovarietale?id=CAROLEA))." },
        ],
      },
    ],
  },

  maurino: {
    title: "Olio di oliva Maurino: polifenoli, gusto e origine",
    description: "Maurino, l'impollinatore toscano: perché si pianta tra Frantoio, Leccino e Moraiolo, il suo olio e i suoi polifenoli.",
    h1: "Maurino, l'impollinatore della Toscana",
    lead: "Il Maurino è una varietà di olivo della Toscana, una delle cinque più piantate della regione. Gli olivicoltori lo mettono tra Frantoio, Leccino e Moraiolo perché li impollina tutti e tre. Il suo olio è verde e fruttato, con mandorla fresca, erba e carciofo. L'amaro e il piccante sono medi.",
    region: "Toscana",
    flavour: "Fruttato verde con mandorla fresca, erba e carciofo; amaro e piccante medi",
    notes: ["Mandorla fresca", "Erba", "Carciofo"],
    facts: [
      { label: "Maturazione", text: "Precoce", source: "ioc-maurino" },
      { label: "Resa in olio", text: "Bassa, 13–16% del peso delle olive", source: "ioc-maurino" },
      { label: "Pianta", text: "Vigoria bassa; precoce entrata in produzione, produzione abbondante ogni anno", source: "ioc-maurino" },
      { label: "Impollinazione", text: "Ha bisogno di altre varietà; impollina Frantoio, Leccino e Moraiolo", source: "saumitou2017" },
      { label: "Avversità", text: "Resiste a occhio di pavone e rogna", source: "ioc-maurino" },
    ],
    sections: [
      {
        h2: "Il Maurino impollina Frantoio, Leccino e Moraiolo",
        blocks: [
          { p: "Le varietà di olivo si dividono in due gruppi di impollinazione: un fiore allega solo con il polline dell'altro gruppo. [Frantoio](/it/varieta-olive/frantoio), [Leccino](/it/varieta-olive/leccino) e [Moraiolo](/it/varieta-olive/moraiolo) appartengono tutti al primo gruppo. Il Maurino appartiene al secondo, quindi può impollinarli tutti e tre ([Saumitou-Laprade et al., 2017](https://doi.org/10.1111/eva.12498))." },
          { p: "Il COI lo indica per primo tra gli impollinatori del Moraiolo e del Leccino ([COI, 2012](https://www.internationaloliveoil.org/wp-content/uploads/2019/11/ENGLISH_POLICY_ITALY-2012_OK.pdf))." },
        ],
      },
      {
        h2: "Il Maurino è una delle poche varietà italiane antiche adatte agli oliveti superintensivi",
        blocks: [
          { p: "Il Maurino entra presto in produzione e produce ogni anno su una pianta poco vigorosa. In un oliveto superintensivo in Umbria, con circa 1.480 piante per ettaro, al quarto anno ha dato più olive per pianta di Leccino e [Arbequina](/it/varieta-olive/arbequina) ([Proietti et al., 2015](https://doi.org/10.1590/0103-9016-2014-0037))." },
        ],
      },
    ],
  },
};
