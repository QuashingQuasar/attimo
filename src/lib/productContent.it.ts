// Italian product-copy overlay for the /it/ market. AI-drafted from the English
// (pending native review). Mirrors the structure of productContentMap in
// productContent.ts EXACTLY (same keys, same numeric values, units, lab figures,
// icon paths, colours, coordinates). Only the human-readable strings are
// translated; numbers use the Italian decimal comma. Terms follow the Italian
// glossary in the vault (Attimo/italian-glossary.md), informal "tu".
import type { ProductContent } from "./productContent";

export const productContentItMap: Record<string, ProductContent> = {
  "attimo-extra-virgin-olive-oil-coratina-500ml": {
    heroTitle: "CORATINA D'ITALIA",
    heroSubtitle: "Olio extravergine di oliva biologico specialty",
    benefits: [
      "100% olive Coratina, raccolta anticipata ed estrazione a freddo entro poche ore",
      "Qualità e purezza verificate da un laboratorio indipendente",
      "Direttamente da un piccolo oliveto di famiglia in Puglia",
    ],
    benefitTooltip:
      "I polifenoli sono composti naturali dell'olio di oliva, all'origine dei benefici per la salute di cui avrai sentito parlare: proprietà antinfiammatorie, sostegno alla salute del cuore e protezione antiossidante.",
    labReportUrl: "/lab/Coratina2025.pdf",
    sourceLine: "Direttamente da un piccolo oliveto di famiglia in Puglia",
    labelDisclosure:
      "La bottiglia nella foto ha la nuova etichetta ATTIMO, in arrivo. Il tuo olio della raccolta 2024/25 arriverà con l'etichetta originale del produttore: dentro c'è lo stesso olio, della stessa qualità superiore.",
    labTiles: [
      { key: "polyphenols", label: "POLIFENOLI BIOATTIVI", value: "1.094", unit: "mg/kg", avg: "media ~150 mg/kg", description: "Antiossidanti naturali che danno all'olio di oliva i suoi benefici per la salute." },
      { key: "oleocanthal", label: "OLEOCANTALE", value: "120", unit: "mg/kg", avg: "media ~45 mg/kg", description: "Un potente composto antinfiammatorio presente solo nell'olio di oliva." },
      { key: "oleacin", label: "OLEACEINA", value: "187", unit: "mg/kg", avg: "media ~20 mg/kg", description: "Un potente antiossidante associato alla protezione cardiovascolare." },
      { key: "acidity", label: "ACIDITÀ", value: "0,19", unit: "%", avg: "limite UE 0,8%", description: "Un'acidità più bassa indica olive più fresche e una qualità superiore." },
    ],
    tabs: {
      details: {
        origin: "Puglia, Italia",
        olive: "Coratina",
        flavor: "Deciso e intenso",
        store: "al riparo da luce e calore",
        volume: "500 ml",
      },
      flavorProfile: [
        { label: "PICCANTE", rating: 5 },
        { label: "FRUTTATO", rating: 4 },
        { label: "AMARO", rating: 5 },
        { label: "ERBACEO", rating: 3 },
      ],
      harvest:
        "Le olive si raccolgono a inizio ottobre, quando sono giovani, verdi e ricche di polifenoli, che danno più sapore e più benefici per la salute. L'estrazione a freddo entro poche ore dalla raccolta conserva il carattere inconfondibile dell'olio.",
      uses: "Dà il meglio a crudo: un filo sul piatto finito aggiunge una nota di sapore vivace.",
      usesExtra:
        "Perfetto su bistecca, verdure grigliate, zuppe sostanziose e bruschetta.",
    },
    originStory: {
      headline:
        "La Coratina è un'oliva senza compromessi, la regina dei polifenoli. Dà un olio intenso e amaro, di gran carattere, quello che gli appassionati bevono dal cucchiaio come shot quotidiano per la longevità.",
      quickRef: [
        { label: "VARIETÀ", value: "100% Coratina" },
        { label: "ORIGINE", value: "Puglia, Italia" },
        { label: "GUSTO", value: "Deciso e intenso" },
        { label: "USO", value: "a filo su piatti freschi" },
        { label: "CONSERVAZIONE", value: "al riparo da luce e calore" },
      ],
      features: [
        {
          title: "Deciso e intenso",
          description: "Erbe fresche, carciofo e pepe nero. Altissimo contenuto di polifenoli: piccante intenso e finale asciutto.",
          icon: "/icons/mortar.svg",
        },
        {
          title: "Raccolta anticipata",
          description: "Le olive si raccolgono presto, quando il contenuto di polifenoli è al massimo: più sapore e più benefici per la salute.",
          icon: "/icons/basket-2.svg",
        },
        {
          title: "100% Coratina",
          description: "Una varietà italiana nota per il contenuto eccezionalmente alto di polifenoli e per il carattere vigoroso.",
          icon: "/icons/branch-2.svg",
        },
        {
          title: "Estratto a freddo",
          description: "Estratto a bassa temperatura entro poche ore dalla raccolta, per conservare tutto il sapore e tutti i nutrienti.",
          icon: "/icons/olive.svg",
        },
        {
          title: "Buono su tutto",
          description: "A filo sulle verdure, a crudo su carne e pesce, nelle zuppe per dare carattere, con il pane. Provalo sul gelato.",
          icon: "/icons/bread-2.svg",
        },
      ],
    },
    labTrust: {
      heading: "Analizzato in laboratorio per qualità e purezza",
      subheading:
        "Senza prove, le promesse sulla salute sono solo marketing. Facciamo analizzare ogni lotto da un laboratorio indipendente sui principali indicatori di qualità, che puoi verificare di persona.",
      values: [
        { label: "Polifenoli", value: "1.094", unit: "mg/kg", standard: "media ~150 mg/kg", description: "Antiossidanti naturali che danno all'olio di oliva i suoi benefici per la salute." },
        { label: "Oleocantale", value: "120", unit: "mg/kg", standard: "media ~45 mg/kg", description: "Un potente composto antinfiammatorio presente solo nell'olio di oliva." },
        { label: "Oleaceina", value: "187", unit: "mg/kg", standard: "media ~20 mg/kg", description: "Un potente antiossidante associato alla protezione cardiovascolare." },
        { label: "Acidità", value: "0,19", unit: "%", standard: "limite UE 0,8%", description: "Un'acidità più bassa indica olive più fresche e una qualità superiore." },
        { label: "Perossidi", value: "7,2", unit: "meq/kg", standard: "limite UE 20 meq/kg", description: "Indica quanto è fresco l'olio. Meno perossidi = meno ossidazione." },
        { label: "K270", value: "0,15", unit: "", standard: "limite UE 0,22", description: "Misura l'ossidazione nel tempo. Valori più bassi indicano un olio più fresco e meglio conservato." },
      ],
    },
    polyphenolValue: 1094,
    polyphenolLabel: "Coratina",
    buttonColor: "#B3E58C",
    tileBackground: "#10221B",
    tileAccent: "#B3E58C",
    originRegion: {
      heading: "Dall'oliveto alla bottiglia",
      body: "ATTIMO Coratina arriva direttamente da un piccolo oliveto di famiglia in Puglia. La regione è la prima produttrice di olio di oliva in Italia, nota per gli olivi secolari e per la qualità eccezionale.\n\nLe pianure costiere e il clima mediterraneo offrono alla varietà Coratina condizioni ideali. Le giornate lunghe e piene di sole concentrano i polifenoli nel frutto e conservano il carattere deciso e piccante che rende eccezionale questo olio.",
      markerLon: 16.8,
      markerLat: 41.1,
      markerLabel: "Puglia",
      markerStyle: "pill-only" as const,
    },
  },

  nocellara: {
    heroTitle: "NOCELLARA D'ITALIA",
    heroSubtitle: "Olio extravergine di oliva specialty",
    benefits: [
      "100% olive Nocellara, raccolta anticipata ed estrazione a freddo entro poche ore",
      "Qualità e purezza verificate da un laboratorio indipendente",
      "Direttamente da un piccolo oliveto di famiglia in Italia",
    ],
    benefitTooltip:
      "I polifenoli sono composti naturali dell'olio di oliva, all'origine dei benefici per la salute di cui avrai sentito parlare: proprietà antinfiammatorie, sostegno alla salute del cuore e protezione antiossidante.",
    labReportUrl: "/lab/Nocellara2025.pdf",
    sourceLine: "Direttamente da un piccolo oliveto di famiglia in Italia",
    labelDisclosure:
      "La bottiglia nella foto ha la nuova etichetta ATTIMO, in arrivo. Il tuo olio della raccolta 2024/25 arriverà con l'etichetta originale del produttore: dentro c'è lo stesso olio, della stessa qualità superiore.",
    labTiles: [
      { key: "polyphenols", label: "POLIFENOLI BIOATTIVI", value: "400", unit: "mg/kg", avg: "media ~150 mg/kg", description: "Antiossidanti naturali che danno all'olio di oliva i suoi benefici per la salute." },
      { key: "oleocanthal", label: "OLEOCANTALE", value: "137", unit: "mg/kg", avg: "media ~45 mg/kg", description: "Un potente composto antinfiammatorio presente solo nell'olio di oliva." },
      { key: "oleacin", label: "OLEACEINA", value: "209", unit: "mg/kg", avg: "media ~20 mg/kg", description: "Un potente antiossidante associato alla salute del cuore e alla longevità." },
      { key: "acidity", label: "ACIDITÀ", value: "0,21%", unit: "", avg: "limite UE 0,8%", description: "Un'acidità più bassa indica olive più fresche e una qualità superiore." },
    ],
    tabs: {
      details: {
        origin: "Sicilia, Italia",
        olive: "Nocellara",
        flavor: "Delicato e fruttato",
        store: "al riparo da luce e calore",
        volume: "500 ml",
      },
      flavorProfile: [
        { label: "FRUTTATO", rating: 5 },
        { label: "FRUTTA SECCA", rating: 4 },
        { label: "BURROSO", rating: 4 },
        { label: "PICCANTE", rating: 2 },
      ],
      harvest:
        "Le olive si raccolgono a inizio ottobre, quando sono giovani, verdi e ricche di polifenoli, che danno più sapore e più benefici per la salute. L'estrazione a freddo entro poche ore dalla raccolta conserva il carattere delicato e fruttato che distingue questo olio.",
      uses: "Buono su tutto: un filo sui piatti freschi aggiunge una nota di sapore delicata.",
      usesExtra:
        "Perfetto sulla pasta, sulle uova, su pesce e frutti di mare, sulle insalate. Provalo anche sul gelato.",
    },
    originStory: {
      headline:
        "La Nocellara del Belice è un'oliva siciliana generosa, una delle cultivar più pregiate d'Italia. Dà un olio delicato, con note fruttate e una consistenza vellutata, facile da apprezzare e da usare ogni giorno.",
      quickRef: [
        { label: "VARIETÀ", value: "100% Nocellara" },
        { label: "ORIGINE", value: "Sicilia, Italia" },
        { label: "GUSTO", value: "Delicato e fruttato" },
        { label: "USO", value: "a filo su piatti freschi" },
        { label: "CONSERVAZIONE", value: "al riparo da luce e calore" },
      ],
      features: [
        {
          title: "Delicato e fruttato",
          description: "Mandorla fresca e banana verde, consistenza vellutata e finale rotondo. Perfetto per ogni uso.",
          icon: "/icons/bread-2.svg",
        },
        {
          title: "Raccolta anticipata",
          description: "Le olive si raccolgono a inizio ottobre, quando sono ricche di polifenoli: più sapore e più benefici per la salute.",
          icon: "/icons/basket-2.svg",
        },
        {
          title: "100% Nocellara",
          description: "Una varietà siciliana generosa, nota per il carattere delicato e le note rotonde e fruttate.",
          icon: "/icons/branch-2.svg",
        },
        {
          title: "Estratto a freddo",
          description: "Estratto a bassa temperatura entro poche ore dalla raccolta, per conservare tutto il sapore e tutti i nutrienti.",
          icon: "/icons/olive.svg",
        },
        {
          title: "Buono su tutto",
          description: "Perfetto sulla pasta, sulle uova, su pesce e frutti di mare, sulle insalate. Provalo sul gelato.",
          icon: "/icons/bread-2.svg",
        },
      ],
    },
    labTrust: {
      heading: "Analizzato in laboratorio per qualità e purezza",
      subheading:
        "Senza prove, le promesse sulla salute sono solo marketing. Facciamo analizzare ogni lotto da un laboratorio indipendente sui principali indicatori di qualità, che puoi verificare di persona.",
      values: [
        { label: "Polifenoli", value: "400", unit: "mg/kg", standard: "media ~150 mg/kg", description: "Antiossidanti naturali che danno all'olio di oliva i suoi benefici per la salute." },
        { label: "Oleocantale", value: "137", unit: "mg/kg", standard: "media ~45 mg/kg", description: "Un potente composto antinfiammatorio presente solo nell'olio di oliva." },
        { label: "Oleaceina", value: "209", unit: "mg/kg", standard: "media ~20 mg/kg", description: "Un potente antiossidante associato alla salute del cuore e alla longevità." },
        { label: "Acidità", value: "0,21", unit: "%", standard: "limite UE 0,8%", description: "Un'acidità più bassa indica olive più fresche e una qualità superiore." },
        { label: "Perossidi", value: "7,8", unit: "meq/kg", standard: "limite UE 20 meq/kg", description: "Indica quanto è fresco l'olio. Meno perossidi = meno ossidazione." },
        { label: "K270", value: "0,11", unit: "", standard: "limite UE 0,22", description: "Misura l'ossidazione nel tempo. Valori più bassi indicano un olio più fresco e meglio conservato." },
      ],
    },
    polyphenolValue: 400,
    polyphenolLabel: "Nocellara",
    buttonColor: "#ECA948",
  },

  "attimo-extra-virgin-olive-oil-picual-500ml": {
    heroTitle: "PICUAL DE ESPAÑA",
    heroSubtitle: "Olio extravergine di oliva specialty",
    benefits: [
      "100% olive Picual, raccolta anticipata ed estrazione a freddo entro poche ore",
      "Qualità e purezza verificate da un laboratorio indipendente",
      "Direttamente da un piccolo oliveto di famiglia in Andalusia, Spagna",
    ],
    benefitTooltip:
      "I polifenoli sono composti naturali dell'olio di oliva, all'origine dei benefici per la salute di cui avrai sentito parlare: proprietà antinfiammatorie, sostegno alla salute del cuore e protezione antiossidante.",
    labReportUrl: "/lab/Picual2025.pdf",
    sourceLine: "Direttamente da un piccolo oliveto di famiglia in Andalusia, Spagna",
    labelDisclosure:
      "La bottiglia nella foto ha la nuova etichetta ATTIMO, in arrivo. Il tuo olio della raccolta 2024/25 arriverà con l'etichetta originale del produttore: dentro c'è lo stesso olio, della stessa qualità superiore.",
    labTiles: [
      { key: "polyphenols", label: "POLIFENOLI", value: "389", unit: "mg/kg", avg: "media ~150 mg/kg", description: "Antiossidanti naturali che danno all'olio di oliva i suoi benefici per la salute." },
      { key: "oleocanthal", label: "OLEOCANTALE", value: "—", unit: "mg/kg", avg: "media ~45 mg/kg", description: "Un potente composto antinfiammatorio presente solo nell'olio di oliva." },
      { key: "oleacin", label: "OLEACEINA", value: "—", unit: "mg/kg", avg: "media ~20 mg/kg", description: "Un potente antiossidante associato alla protezione cardiovascolare." },
      { key: "acidity", label: "ACIDITÀ", value: "0,13", unit: "%", avg: "limite UE 0,8%", description: "Un'acidità più bassa indica olive più fresche e una qualità superiore." },
    ],
    tabs: {
      details: {
        origin: "Jaén, Spagna",
        olive: "Picual",
        flavor: "Verde ed erbaceo",
        store: "al riparo da luce e calore",
        volume: "500 ml",
      },
      flavorProfile: [
        { label: "PICCANTE", rating: 4 },
        { label: "FRUTTATO", rating: 3 },
        { label: "AMARO", rating: 3 },
        { label: "ERBACEO", rating: 5 },
      ],
      harvest:
        "Le olive si raccolgono a inizio ottobre, quando sono giovani, verdi e ricche di polifenoli, che danno più sapore e più benefici per la salute. L'estrazione a freddo entro poche ore dalla raccolta conserva il carattere vivace che distingue questo olio.",
      uses: "Dà il meglio a crudo: un filo sul piatto finito aggiunge una nota di sapore vivace.",
      usesExtra:
        "Ottimo su verdure grigliate, zuppe, legumi e pane tostato.",
    },
    originStory: {
      headline:
        "La Picual è l'oliva più espressiva e più coltivata di Spagna. Dà un olio vivace, con una nota verde, fresca e pungente. In cucina è versatile, con abbastanza carattere da non stancare mai.",
      quickRef: [
        { label: "VARIETÀ", value: "100% Picual" },
        { label: "ORIGINE", value: "Jaén, Spagna" },
        { label: "GUSTO", value: "Verde ed erbaceo" },
        { label: "USO", value: "a filo su piatti freschi" },
        { label: "CONSERVAZIONE", value: "al riparo da luce e calore" },
      ],
      features: [
        {
          title: "Verde ed erbaceo",
          description: "Profumi di foglia di pomodoro fresca ed erba tagliata, con un finale pulito e deciso.",
          icon: "/icons/mortar.svg",
        },
        {
          title: "Raccolta anticipata",
          description: "Le olive si raccolgono presto, quando sono verdi e ricche di polifenoli.",
          icon: "/icons/basket-2.svg",
        },
        {
          title: "100% Picual",
          description: "La varietà simbolo della Spagna, nota per la stabilità, il carattere deciso e l'alto contenuto di polifenoli.",
          icon: "/icons/branch-2.svg",
        },
        {
          title: "Estratto a freddo",
          description: "Estratto a bassa temperatura entro poche ore dalla raccolta, per conservare tutto il sapore e tutti i nutrienti.",
          icon: "/icons/olive.svg",
        },
        {
          title: "Buono su tutto",
          description: "Su verdure e insalate, su tutto ciò che esce dalla griglia, su formaggi freschi e yogurt. Provalo con il cioccolato.",
          icon: "/icons/bread-2.svg",
        },
      ],
    },
    labTrust: {
      heading: "Analizzato in laboratorio per qualità e purezza",
      subheading:
        "Senza prove, le promesse sulla salute sono solo marketing. Facciamo analizzare ogni lotto da un laboratorio indipendente sui principali indicatori di qualità, che puoi verificare di persona.",
      values: [
        { label: "Polifenoli", value: "389", unit: "mg/kg", standard: "media ~150 mg/kg", description: "Antiossidanti naturali che danno all'olio di oliva i suoi benefici per la salute." },
        { label: "Oleocantale", value: "—", unit: "mg/kg", standard: "media ~45 mg/kg", description: "Un potente composto antinfiammatorio presente solo nell'olio di oliva." },
        { label: "Oleaceina", value: "—", unit: "mg/kg", standard: "media ~20 mg/kg", description: "Un potente antiossidante associato alla protezione cardiovascolare." },
        { label: "Acidità", value: "0,13", unit: "%", standard: "limite UE 0,8%", description: "Un'acidità più bassa indica olive più fresche e una qualità superiore." },
        { label: "Perossidi", value: "5,7", unit: "meq/kg", standard: "limite UE 20 meq/kg", description: "Indica quanto è fresco l'olio. Meno perossidi = meno ossidazione." },
        { label: "K270", value: "—", unit: "", standard: "limite UE 0,22", description: "Misura l'ossidazione nel tempo. Valori più bassi indicano un olio più fresco e meglio conservato." },
      ],
    },
    polyphenolValue: 389,
    polyphenolLabel: "Picual",
    buttonColor: "#B3E58C",
    tileBackground: "#B3E58C",
    tileAccent: "#1B4229",
    originRegion: {
      heading: "Dall'oliveto alla bottiglia",
      body: "ATTIMO Picual arriva direttamente da un piccolo oliveto di famiglia a Jaén, cuore dell'Andalusia e capitale mondiale dell'olio di oliva. Da sola, questa provincia produce più olio di oliva di qualsiasi paese al di fuori della Spagna.\n\nIl paesaggio aspro della Sierra, con giornate calde e notti fresche, spinge l'oliva Picual a concentrare le sue difese naturali: ne nasce un olio eccezionalmente ricco di polifenoli e molto stabile. La raccolta anticipata e la molitura entro poche ore danno un olio di un verde vivo, dal carattere strutturato.",
      markerLon: -3.79,
      markerLat: 37.77,
      markerLabel: "Jaén",
      centerLon: -3.5,
      centerLat: 39.5,
      mapZoom: 18,
      markerStyle: "pill-only" as const,
    },
  },
};

// Peranzana 26/27: translated from the approved English.
productContentItMap["attimo-extra-virgin-olive-oil-peranzana-500ml"] = {
  heroTitle: "PERANZANA D'ITALIA",
  heroSubtitle: "Olio extravergine di oliva biologico specialty",
  benefits: [
    "100% olive Peranzana, raccolta anticipata e molitura entro poche ore",
    "Qualità e purezza verificate da un laboratorio indipendente",
    "Direttamente da un piccolo oliveto di famiglia in Puglia",
  ],
  benefitTooltip:
    "I polifenoli sono composti naturali dell'olio di oliva, all'origine dei benefici per la salute di cui avrai sentito parlare: proprietà antinfiammatorie, sostegno alla salute del cuore e protezione antiossidante.",
  labReportUrl: "/it/certificati",
  sourceLine: "Direttamente da un piccolo oliveto di famiglia in Puglia",
  labelDisclosure: "",
  labTiles: [
    { key: "polyphenols", label: "POLIFENOLI BIOATTIVI", value: "—", unit: "mg/kg", avg: "media ~180 mg/kg", description: "Antiossidanti naturali che danno all'olio di oliva i suoi benefici per la salute." },
    { key: "oleocanthal", label: "OLEOCANTALE", value: "—", unit: "mg/kg", avg: "media 10–30 mg/kg", description: "Un potente composto antinfiammatorio presente solo nell'olio di oliva." },
    { key: "oleacin", label: "OLEACEINA", value: "—", unit: "mg/kg", avg: "media 10–30 mg/kg", description: "Un potente antiossidante associato alla protezione cardiovascolare." },
    { key: "acidity", label: "ACIDITÀ", value: "—", unit: "%", avg: "limite UE 0,8%", description: "Un'acidità più bassa indica olive più fresche e una qualità superiore." },
  ],
  tabs: {
    details: {
      origin: "Puglia, Italia",
      olive: "Peranzana",
      flavor: "Delicato e fruttato",
      store: "al riparo da luce e calore",
      volume: "500 ml",
    },
    flavorProfile: [
      { label: "FRUTTATO", rating: 5 },
      { label: "ERBACEO", rating: 3 },
      { label: "PICCANTE", rating: 2 },
      { label: "AMARO", rating: 2 },
    ],
    harvest:
      "Le olive si raccolgono a inizio ottobre, ancora verdi, e si moliscono entro poche ore. Le olive verdi danno meno olio e più polifenoli.",
    uses: "Delicato quanto basta per tutti i giorni: a filo su insalate, pesce e verdure, oppure in cottura.",
  },
  originStory: {
    headline:
      "La Peranzana cresce intorno a San Severo, nel nord della Puglia, dove è chiamata anche Provenzale per le sue origini nella Provenza francese. Dà un olio leggero e fruttato, con note di frutta a polpa bianca e mandorla tostata.",
    quickRef: [
      { label: "VARIETÀ", value: "100% Peranzana" },
      { label: "ORIGINE", value: "Puglia, Italia" },
      { label: "GUSTO", value: "Delicato e fruttato" },
      { label: "USO", value: "ogni giorno, a crudo o in cottura" },
      { label: "CONSERVAZIONE", value: "al riparo da luce e calore" },
    ],
    features: [
      { title: "Delicato e fruttato", description: "Note di frutta a polpa bianca, lattuga croccante e mandorla tostata, con un finale morbido e leggermente piccante.", icon: "/icons/mortar.svg" },
      { title: "Raccolta anticipata", description: "Le olive si raccolgono presto, quando il contenuto di polifenoli è al massimo: più sapore e più benefici per la salute.", icon: "/icons/basket-2.svg" },
      { title: "100% Peranzana", description: "Una varietà di olivo originaria del nord della Puglia, della zona di Foggia.", icon: "/icons/branch-2.svg" },
      { title: "Estratto a freddo", description: "Estratto a bassa temperatura entro poche ore dalla raccolta, per conservare tutto il sapore e tutti i nutrienti.", icon: "/icons/olive.svg" },
      { title: "Buono su tutto", description: "Rende setosa la pasta fresca, condisce crudo e tartare di pesce, marina le verdure, completa il pollo arrosto. Provalo sul gelato.", icon: "/icons/bread-2.svg" },
    ],
  },
  labTrust: {
    heading: "Analizzato in laboratorio per qualità e purezza",
    subheading:
      "Senza prove, le promesse sulla salute sono solo marketing. Facciamo analizzare ogni lotto da un laboratorio indipendente sui principali indicatori di qualità, che puoi verificare di persona.",
    values: [
      { label: "Polifenoli", value: "—", unit: "mg/kg", standard: "media ~180 mg/kg", description: "Antiossidanti naturali che danno all'olio di oliva i suoi benefici per la salute." },
      { label: "Oleocantale", value: "—", unit: "mg/kg", standard: "media <10 mg/kg", description: "Un potente composto antinfiammatorio presente solo nell'olio di oliva." },
      { label: "Oleaceina", value: "—", unit: "mg/kg", standard: "media <40 mg/kg", description: "Un potente antiossidante associato alla protezione cardiovascolare." },
      { label: "Acidità", value: "—", unit: "%", standard: "limite UE 0,8%", description: "Un'acidità più bassa indica olive più fresche e una qualità superiore." },
    ],
  },
  polyphenolValue: 0,
  polyphenolLabel: "Peranzana",
  buttonColor: "#CDDB2D",
  tileBackground: "#5C2C3C",
  tileAccent: "#DACAC0",
  originRegion: {
    heading: "Dall'oliveto alla bottiglia",
    body: "ATTIMO Peranzana arriva direttamente da un piccolo oliveto di famiglia in Puglia. La varietà è originaria del nord della regione, del Tavoliere, intorno a San Severo e Foggia. Dopo la Pianura Padana, il Tavoliere è la pianura più grande d'Italia.\n\nSi estende tra il promontorio del Gargano a est e i Monti Dauni a ovest. Le estati sono lunghe, calde e asciutte. Qui la Peranzana si coltiva sia come oliva da olio sia come oliva da tavola. Raccolta a inizio ottobre e molita entro poche ore, dà un olio leggero e fruttato, con un finale morbido e leggermente piccante.",
    markerLon: 15.55,
    markerLat: 41.6,
    markerLabel: "Puglia",
    markerStyle: "pill-only" as const,
  },
};
