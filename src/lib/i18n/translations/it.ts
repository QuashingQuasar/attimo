// ─────────────────────────────────────────────────────────────────────────
// Italian dictionary: overlay for the /it/ market (lang: "it").
//
// Typed as `Dict` (derived from en.ts), so this object MUST cover every key;
// a missing key fails the build. Keep all factual claims/numbers identical to
// English (they live in data, not here); translate language only.
//
// Translated from the English source, terms per the Italian glossary
// (brain/Attimo/italian-glossary.md). Register is informal ("tu"), without
// participles that would force a gender on the reader. Italian typography:
// “…” quotes, decimal comma, point between thousands, no space before %,
// no-break space between a number and its unit.
//
// Plurals: Italian has two forms, but they change the last vowel (bottiglia /
// bottiglie), so the English-style `{plural}` token ("s" or empty) never fits.
// addForFreeShip and toastAdded are worded to read right with any number.
// ─────────────────────────────────────────────────────────────────────────
import type { Dict } from "../dictionaries";

export const it: Dict = {
  nav: {
    shop: "Shop",
    blog: "Blog",
    quiz: "Quiz",
    merch: "Merch",
    openMenu: "Apri il menu",
    closeMenu: "Chiudi il menu",
  },

  announce: {
    waitlist: "LISTA D'ATTESA PER LA NUOVA RACCOLTA",
    freeShipping2: "SPEDIZIONE GRATUITA DA 2 BOTTIGLIE",
    freeShipping3: "SPEDIZIONE GRATUITA DA 3 BOTTIGLIE",
  },

  meta: {
    home: {
      title: "Olio EVO monocultivar ricco di polifenoli, raccolta anticipata | ATTIMO",
      description:
        "Olio extravergine monocultivar ricco di polifenoli. Raccolta anticipata, analizzato in laboratorio. Dai piccoli oliveti di famiglia alla tua tavola. Acquista ora.",
    },
    shipping: {
      title: "Spedizione e consegna | ATTIMO",
      description:
        "Tariffe di spedizione, soglie per la spedizione gratuita e tempi di consegna dell'olio di oliva ATTIMO nell'Unione europea.",
    },
    quiz: {
      title: "Quiz: trova l'olio adatto al tuo palato | ATTIMO",
      description:
        "Trova il tuo olio ATTIMO. Fai il quiz del palato in 60 secondi e scopri l'olio extravergine di oliva monocultivar giusto per i tuoi gusti.",
    },
  },

  footer: {
    blog: "Blog",
    ambassadors: "Ambassador",
    privacy: "Informativa sulla privacy",
    terms: "Condizioni di vendita",
    shipping: "Spedizione",
    contact: "Contatti",
    manageOrders: "Gestisci ordini e abbonamento",
    rights: "© 2026 ATTIMO. Tutti i diritti riservati.",
    changeRegion: "Cambia valuta o paese",
    shop: "Shop",
    learn: "Approfondimenti",
    polyphenolMethods: "Come si misurano i polifenoli",
    polyphenolIndex: "Indice dei polifenoli",
    oliveVarieties: "Varietà di olive",
    company: "Azienda",
  },

  cart: {
    ariaLabel: "Carrello",
    title: "Carrello",
    emptyDescription: "Il tuo carrello è vuoto.",
    itemsInCart: (n: number) => `${n} ${n === 1 ? "articolo" : "articoli"} nel carrello`,
    emptyHeading: "Qui non c'è ancora niente. Cominciamo?",
    freeShipping: "Spedizione gratuita ✓",
    freeShippingNudge: (n: number) =>
      `Aggiungi ${n === 1 ? "un'altra bottiglia" : `altre ${n} bottiglie`} per la spedizione gratuita`,
    youMightAlsoLike: "Potrebbe piacerti anche",
    add: "+ Aggiungi",
    viewProduct: (name: string) => `Vedi ${name}`,
    subtotal: "Subtotale",
    shipping: "Spedizione",
    free: "Gratuita",
    calculatedAtCheckout: "Calcolata al pagamento",
    creatingCheckout: "Apertura del pagamento...",
    checkout: "Paga con Shopify",
    separateShipments: "L'olio e il merch viaggiano in spedizioni separate",
  },

  quiz: {
    intro:
      "Rispondi a poche domande veloci e scopri quale dei nostri tre oli monocultivar fa per te.",
    resultsLabel: "Risultati",
    back: "Indietro",
    next: "Avanti",
    seeResults: "Vedi i risultati",
    yourMatchIs: "Il tuo olio è",
    why: (name: string) => `Perché ${name}?`,
    shop: (name: string) => `Acquista ${name}`,
    retake: "Rifai il quiz",
  },

  products: {
    flavour: {
      coratina: "Deciso e intenso",
      picual: "Verde ed erbaceo",
      nocellara: "Delicato e fruttato",
      peranzana: "Delicato e fruttato",
    },
    tagline: {
      coratina: "Una carica di polifenoli salutari",
      picual: "Buono e versatile",
      nocellara: "Piace al primo assaggio",
      peranzana: "Sta bene su tutto",
    },
  },

  hero: {
    harvest: {
      line: "L'olio ricco di polifenoli della nuova raccolta sta per arrivare",
      sub: "ATTIMO è olio di oliva specialty: sempre fresco, da olive raccolte in anticipo e molite entro poche ore, per il massimo del gusto e dei benefici per la salute. Ricevi la raccolta 26/27 prima di tutti.",
      placeholder: "Email",
      button: "Lo voglio fresco di frantoio",
      success: "Sei in lista. Quando apriamo gli ordini, la prima email è per te.",
    },
    cta: "Acquista la raccolta 25/26",
    badges: [
      "ANALIZZATO IN LABORATORIO",
      "RACCOLTA ANTICIPATA",
      "MONOCULTIVAR",
      "DALL'OLIVETO ALLA TAVOLA",
      "SEMPRE FRESCO",
      "ESTRATTO A FREDDO",
    ],
  },

  upcoming: {
    eyebrow: "La raccolta 26/27 è in arrivo",
    heading: "Olio fresco della nuova raccolta",
    intro: "Tre cultivar, da olive raccolte ancora verdi e molite entro poche ore per il massimo del gusto e dei benefici per la salute.",
    formLine: "Iscriviti: quando aprono gli ordini, lo sai prima di tutti.",
    button: "Lo voglio fresco",
    polyLabel: "Polifenoli",
    polyPending: "In attesa delle analisi",
    returning: "Di ritorno",
    new: "Novità",
    origins: { coratina: "Puglia", peranzana: "Puglia", picual: "Andalusia" },
    oils: {
      coratina: "Deciso e intenso",
      peranzana: "Delicato e fruttato",
      picual: "Verde ed erbaceo",
    },
    steps: [
      { label: "Molitura", when: "metà ottobre" },
      { label: "Analisi di laboratorio", when: "metà novembre" },
      { label: "Imbottigliamento", when: "metà dicembre" },
      { label: "Apertura ordini", when: "fine dicembre" },
      { label: "Spedizione", when: "inizio gennaio" },
    ],
    note: "Aggiorniamo le stime a ogni passaggio dell'olio. Ultimo aggiornamento: {date}.",
    pageLink: "Segui la raccolta 26/27 passo dopo passo",
  },

  specialty: {
    title: "Olio di oliva specialty",
    subtitle: "Olive ricche di polifenoli, raccolte in anticipo e lavorate a freddo entro poche ore per il massimo del gusto e dei benefici per la salute.",
    props: {
      fresh: {
        label: "Sempre fresco",
        body: "Solo olio dell'ultima raccolta perché, a differenza del vino, l'olio non migliora con il tempo.",
        mobileBody: "Olio sempre e solo dell'ultima raccolta.",
      },
      early: {
        label: "Raccolta anticipata",
        body: "Estratto da olive raccolte ancora verdi, quando i polifenoli sono al massimo.",
        mobileBody: "Quando le olive hanno più polifenoli salutari.",
      },
      varieties: {
        label: "Varietà ricche di polifenoli",
        body: "Cultivar come la Coratina, naturalmente ricche di polifenoli: i composti che danno all'olio l'amaro e il piccante.",
        mobileBody: "Cultivar naturalmente ricche di polifenoli.",
      },
      lab: {
        label: "Analizzato in laboratorio",
        body: "Pubblichiamo le analisi di laboratorio di ogni lotto, così la qualità puoi verificarla tu.",
        mobileBody: "Analisi di laboratorio verificabili per ogni lotto.",
      },
    },
  },

  oilCollection: {
    heading: "Olio extravergine di oliva specialty",
    subtitle:
      "Olive di una sola varietà, raccolte in anticipo e lavorate a freddo entro poche ore per il massimo del gusto e dei benefici per la salute.",
    size: "500 ml",
    backSoon: "Torna presto",
    soldOut: "Esaurito al momento",
    quizPrompt: "Non sai quale olio fa per te?",
    quizCta: "Trova il tuo gusto →",
    bottleAlt: "Bottiglia di olio {name}",
    bottleAltEarlyHarvest: "Bottiglia di olio {name} da raccolta anticipata",
  },

  industryProblem: {
    // "La <i>bugia dell'“extravergine”</i>": the component puts a space between
    // the two halves, so the elided article stays in the second one.
    headingPre: "La",
    headingLie: "bugia dell'“extravergine”",
    intro:
      "L'olio extravergine di oliva è apprezzato perché fa bene alla salute e alla longevità, ma la maggior parte degli extravergini da supermercato ha pochi polifenoli, i composti a cui si devono questi benefici e anche il gusto.",
    stat1Value: "~80%",
    stat1Text:
      "degli oli venduti come “extravergine” nei supermercati non ne rispetta i requisiti",
    stat2Value: "~90%",
    stat2Text:
      "degli oli “extravergine” ha pochi polifenoli, i composti che fanno bene alla salute",
    arg1Title: "Nei blend si perdono gusto e salute",
    arg1Text:
      "I grandi produttori crescono mescolando oli di provenienze e annate diverse fino a ottenere un gusto standard. Così sparisce ciò che rende speciale un vero olio di oliva: il gusto fresco e riconoscibile, e i polifenoli che lo rendono così sano.",
    arg2Title: "Quello vero non l'hai mai assaggiato",
    arg2Text:
      "Un vero extravergine è intenso: amaro, piccante, profumato. Ogni olio ha la sua impronta: varietà, oliveto, raccolta, mano di chi lo fa. Questi sono anche gli oli più sani, ma la maggior parte delle persone non arriva mai ad assaggiarli.",
    arg3Title: "La grande industria uccide gli oliveti di famiglia",
    arg3Text:
      "Le difficoltà economiche costringono i piccoli produttori a vendere ai gruppi industriali. Il loro olio sublime finisce mescolato a quello scadente e venduto per pochi centesimi. Fare l'olio è un'arte, come fare il vino, ma quando gli artisti non vengono pagati l'arte scompare.",
  },

  kleiaWay: {
    headingLine1: "Come facciamo in modo",
    headingLine2: "che ti arrivi l'olio buono",
    tiles: [
      {
        title: "SEMPRE FRESCO",
        text: "Olio sempre dell'ultima raccolta. Estratto entro poche ore dalla raccolta delle olive, imbottigliato al massimo della freschezza.",
      },
      {
        title: "MONOCULTIVAR",
        text: "Ogni bottiglia viene da una sola varietà di olive. Senti l'espressione pura della cultivar e della sua origine.",
      },
      {
        title: "RACCOLTA ANTICIPATA",
        text: "Le olive si raccolgono a inizio stagione, quando hanno più polifenoli, che danno gusto e salute.",
      },
      {
        title: "DALL'OLIVETO ALLA TAVOLA",
        text: "Compriamo direttamente da chi fa l'olio. Nessun intermediario, nessun blend, nessuna scorciatoia.",
      },
      {
        title: "QUALITÀ ANALIZZATA IN LABORATORIO",
        text: "L'olio di ogni bottiglia è analizzato da laboratori indipendenti sui principali parametri di qualità, che puoi verificare tu.",
      },
    ],
  },

  oilComparison: {
    vs: "vs",
    others: "Supermercato",
    supermarketColumn: "Extravergine da supermercato",
    features: {
      fresh: "FRESCO",
      earlyHarvest: "RACCOLTA ANTICIPATA",
      singleSource: "PROVENIENZA UNICA",
      traceable: "TRACCIABILE",
      labTested: "ANALIZZATO IN LABORATORIO",
      polyphenols: "POLIFENOLI",
    },
    themFreshNo: "No, mescolato con oli vecchi",
    themBlended: "Blend di oli da 3 o più paesi",
  },

  polyphenol: {
    heading: "i polifenoli fanno la differenza",
    intro:
      "I benefici per la salute e il gusto dell'olio di oliva dipendono dai polifenoli. Gli oli ATTIMO sono estratti da olive raccolte in anticipo, quando i polifenoli sono ai livelli massimi.",
    barAvg: "Extravergine medio da supermercato",
    barEu: "Indicazione sulla salute UE",
    barBlueprint: "Blueprint Olive Oil",
    tooltips: {
      avgTitle: "Extravergine medio",
      avgSub: "~150 mg/kg di polifenoli",
      avgDesc:
        "Alle analisi, un extravergine medio da supermercato ne contiene circa 150 mg/kg. Blend, età e lavorazione industriale riducono tutti il contenuto di polifenoli.",
      euTitle: "Indicazione sulla salute UE",
      euSub: "250 mg/kg di polifenoli",
      euDesc:
        "L'Autorità europea per la sicurezza alimentare (EFSA) ammette un'indicazione sulla salute per l'olio di oliva che contiene almeno 250 mg/kg di polifenoli.",
      blueprintTitle: "Blueprint Olive Oil",
      blueprintSub: "400 mg/kg di polifenoli",
      blueprintDesc:
        "Bryan Johnson spende milioni per ottimizzare la propria salute e vivere più a lungo. Il suo olio Blueprint, con 400 mg/kg di polifenoli, è uno degli oli ricchi di polifenoli più conosciuti sul mercato.",
      attimoTitle: "Olio di oliva ATTIMO",
      attimoSub: "400–1.000+ mg/kg di polifenoli",
      attimoDesc:
        "I nostri oli vanno da 400 a oltre 1.000 mg/kg di polifenoli, a seconda della varietà.",
    },
    cards: [
      {
        content: "I polifenoli sono antiossidanti presenti nelle olive.",
        content2:
          "Rafforzano le difese del corpo contro l'invecchiamento cellulare e contribuiscono nel lungo periodo alla salute del metabolismo e del cuore.",
      },
      {
        content:
          "I valori più alti di polifenoli vengono da olive colte in anticipo e molite entro poche ore.",
        content2: "Una volta in bottiglia, i livelli calano costantemente nel tempo.",
      },
      {
        content:
          "Gli oli commerciali uniscono lotti di paesi e annate diverse per garantire la fornitura.",
        content2:
          "Così il contenuto di polifenoli si diluisce e scende molto al di sotto di quello di un olio appena estratto.",
      },
    ],
  },

  testimonials: {
    heading: "Cosa si dice in giro",
    // First person is worded without a gendered participle where possible.
    reviews: [
      { title: "Sta bene su tutto!", text: "Prima usavo l'olio di oliva solo per cucinare. Adesso lo metto ovunque. Non sapevo che potesse avere così tanto sapore." },
      { title: "Come vivere di nuovo in Spagna", text: "Ho vissuto in Spagna per un po' e lì avevo sempre a portata di mano un olio fantastico. In Germania è difficile trovarne di buoni; ATTIMO mi ha riportato alla mente ricordi bellissimi." },
      { title: "Finalmente", text: "Dalle vacanze porto sempre a casa litri e litri di olio, ma finisce in fretta. Che gioia aver finalmente trovato un vero olio di oliva anche a casa." },
      { title: "Freschissimo", text: "Ho provato tanti oli di oliva e questo è il mio preferito. Il profumo è incredibile, così fresco che sembra che le olive vengano molite lì, in quel momento." },
      { title: "Ci ho preso gusto subito", text: "Ho comprato 4 bottiglie e in un mese erano finite. Al supermercato non lo compro più." },
      { title: "La qualità si sente", text: "Il prezzo mi lasciava qualche dubbio, ma ora capisco. La differenza di qualità si sente proprio, nei negozi qui da noi non c'è niente del genere." },
      { title: "La raccolta fresca in bottiglia", text: "Sembra di aver appena raccolto le olive e averle molite con le mie mani. Freschissimo e naturale, lo adoro!" },
    ],
  },

  blog: {
    heading: "Dal frantoio",
    seeMore: "Vedi altri articoli",
    noArticles: "Ancora nessun articolo.",
    noImage: "Nessuna immagine",
    readMore: "Leggi tutto",
    newsletterPrompt: "Storie, approfondimenti e novità di ATTIMO nella tua casella email",
    emailPlaceholder: "tua@email.it",
    subscribe: "Iscriviti",
    invalidEmail: "Inserisci un indirizzo email valido.",
    subscribed: "Sei in lista",
    error: "Qualcosa è andato storto. Riprova.",
  },

  product: {
    loading: "Caricamento del prodotto...",
    notFound: "Prodotto non trovato",
    formatLabel: "Formato",
    formatBottleName: "Bottiglia",
    formatBottleVolume: "500 ml",
    formatBoxName: "Bag-in-box",
    formatBoxVolume: "3 L",
    formatBoxBadge: "PIÙ CONVENIENTE",
    formatServings: "{n} porzioni ({price} a porzione)",
    newHarvest: "Raccolta 25/26",
    inStock: "Disponibile",
    onSale: "In offerta",
    lastBottles: "Ultime bottiglie",
    lastBoxes: "Ultimi bag-in-box",
    soldOut: "Esaurito",
    comingSoon: "In arrivo",
    backSoon: "Torna presto",
    newBatchHeading: "Nuova raccolta in arrivo tra circa 1 settimana",
    newBatchSubtitle:
      "Lasciaci la tua email: ti scriviamo il giorno in cui {name} 26/27 è disponibile.",
    betweenSeasonBadge: "Disponibile tra circa 1 settimana",
    newHarvestSoon: "Nuova raccolta tra ~1 settimana",
    pastSeasonHeading: "Nocellara 25/26 esaurita",
    pastSeasonBody: "La Nocellara non torna in questa stagione. La raccolta 26/27 porta Coratina, Picual e Peranzana.",
    attrVariety: "Varietà",
    attrOrigin: "Origine",
    attrHarvest: "Raccolta",
    attrFlavour: "Gusto",
    harvestDate: "Ottobre 2025",
    addToCart: "AGGIUNGI AL CARRELLO",
    freeShipCheck: "SPEDIZIONE GRATUITA ✓",
    // Sits in the add-to-cart button, so "aggiungine" refers to the bottles and
    // reads right for 1 and for more. `{more}` → "ANCORA " when the cart
    // already holds a bottle. No `{plural}` (see the header note).
    addForFreeShip: "AGGIUNGINE {more}{n} PER LA SPEDIZIONE GRATUITA",
    moreWord: "ANCORA ",
    trustLab: "Qualità analizzata da un laboratorio indipendente",
    shipsTomorrow: "Ordina oggi, spediamo domani",
    viewLabResults: "Vedi le analisi di laboratorio",
    howToReadLabValues: "Come leggere le analisi dell'olio di oliva",
    whyHighPolyphenols: "Perché tanti polifenoli?",
    polyphenolMethods: "Come si misurano i polifenoli",
    waitingResults: "(In attesa dei risultati)",
    polyTooltipAria: "Cosa sono i polifenoli bioattivi?",
    polyTooltipText:
      "I polifenoli non sono tutti uguali. Il nostro valore di {value} {unit} è misurato con il metodo HPLC, lo standard UE, in un laboratorio accreditato ISO. Molti produttori dichiarano i “polifenoli totali” con metodi più ampi, che includono composti con effetti sulla salute meno documentati: ne risultano numeri più alti, che non si possono confrontare direttamente.",
    // A count after the colon, so the noun stays plural for any number.
    toastAdded: "Bottiglie aggiunte al carrello: {n}",
    toastAddedBox: "Bag-in-box da 3 L aggiunto al carrello",
    titleSuffix: "Olio extravergine di oliva specialty",
  },

  faq: {
    heading: "Domande frequenti",
    origin: {
      coratina: "ATTIMO Coratina viene direttamente da un piccolo oliveto di famiglia in Puglia, la prima regione d'Italia per produzione di olio di oliva, nota per gli olivi secolari e per la qualità eccezionale.",
      nocellara: "ATTIMO Nocellara viene direttamente da un piccolo oliveto di famiglia nella Valle del Belice, in Sicilia, una zona rinomata per i terreni ricchi di minerali e per le condizioni mediterranee ideali per la coltivazione.",
      picual: "ATTIMO Picual viene direttamente da un piccolo oliveto di famiglia a Jaén, in Spagna, la più grande zona di produzione di olio di oliva al mondo, dove la Picual si coltiva da secoli.",
      peranzana: "ATTIMO Peranzana viene direttamente da un piccolo oliveto di famiglia in Puglia. La Peranzana è originaria del nord della regione, della zona di Foggia e San Severo.",
      generic: "ATTIMO compra da piccoli oliveti di famiglia in zone del Mediterraneo note per il loro olio eccezionale. Ogni bottiglia viene da un solo oliveto e non è mai un blend, così puoi risalire al punto esatto in cui è nato il tuo olio.",
    },
    flavour: {
      coratina: "La Coratina è una delle varietà di olive dal gusto più intenso. Aspettati note decise di erbe fresche, carciofo e pepe nero, una carica altissima di polifenoli e un finale asciutto e persistente. È l'olio che gli appassionati bevono dal cucchiaio.",
      nocellara: "La Nocellara dà un olio delicato e fruttato, con note di pomodoro fresco, mandorla e mela verde. È morbido e piace subito, con un finale leggermente piccante: perfetto per chi preferisce un gusto più morbido.",
      picual: "La Picual dà un olio robusto ed erbaceo, con note di erba appena tagliata, foglia di fico e un finale piccante e pulito. È un olio versatile, pieno di polifenoli e perfetto per tutti i giorni.",
      peranzana: "La Peranzana dà un olio leggero e fruttato, con note di frutta a polpa bianca, lattuga croccante e mandorla tostata. Il finale è morbido e leggermente piccante, quindi piace a chi preferisce un olio più delicato.",
      generic: "L'amaro e il piccante vengono dai polifenoli, i composti che rendono sano l'olio di oliva. La maggior parte delle persone è abituata a oli piatti e troppo lavorati. Un vero extravergine deve avere carattere: è intenso, fresco e complesso.",
    },
    use: {
      coratina: "Usa la Coratina a crudo, per sfruttarne al meglio il gusto deciso e i benefici per la salute. Versane un filo su una bistecca, sulle verdure grigliate, su zuppe sostanziose, sulla bruschetta o perfino sul gelato. Dà il meglio a crudo o aggiunta a fine cottura, perché le alte temperature possono degradare i polifenoli.",
      nocellara: "La Nocellara è un olio versatile per tutti i giorni. Versane un filo su insalate, pesce, pasta e pane fresco. Il suo carattere delicato è ideale per i piatti leggeri, dove vuoi dare gusto senza coprire il cibo. Dà il meglio a crudo o aggiunta a fine cottura.",
      picual: "La Picual sta bene quasi ovunque. Usala per finire le verdure arrosto, versane un filo sull'hummus, condisci cereali e legumi o intingici un pane croccante. Il suo carattere robusto regge bene, ma dà il meglio a crudo o aggiunta a fine cottura, così i polifenoli si conservano.",
      peranzana: "La Peranzana è abbastanza delicata da usare ogni giorno. Versane un filo su insalate, pesce, pasta e pane fresco, oppure usala per cucinare. A crudo o aggiunta a fine cottura conserva più polifenoli.",
      generic: "Usa ATTIMO a crudo, per sfruttarne al meglio il gusto e i benefici per la salute. Versane un filo su insalate, verdure cotte, pasta, pane o carne alla griglia. Dà il meglio a crudo o aggiunto a fine cottura, perché le alte temperature possono degradare i polifenoli che lo rendono speciale.",
    },
    q: {
      different: "Cosa rende diverso l'olio ATTIMO?",
      origin: "Da dove viene questo olio?",
      tasteTemplate: "Che gusto ha ATTIMO {variety}?",
      tasteNoHandle: "Che gusto ha?",
      polyphenols: "Cosa sono i polifenoli e perché sono importanti?",
      methodUsed: "Con quale metodo misurate i polifenoli?",
      higherNumbers: "Perché alcuni oli riportano valori di polifenoli molto più alti?",
      fresh: "Quanto è fresco l'olio?",
      lab: "Posso vedere le analisi di laboratorio?",
      use: "Come si usa questo olio?",
      store: "Come si conserva l'olio di oliva?",
      cancel: "Posso modificare o annullare l'ordine?",
      organic: "Il vostro olio è biologico?",
      wholesale: "Vendete all'ingrosso o ai ristoranti?",
      shipping: "Dove spedite e quanto costa?",
    },
    a: {
      different: "ATTIMO compra direttamente da singoli oliveti, così ogni bottiglia viene dall'ultima raccolta, senza blend e senza intermediari. L'olio di ogni bottiglia è analizzato in laboratorio per parametri di qualità come il contenuto di polifenoli: è il vero olio extravergine che fa bene alla salute e che la maggior parte delle persone non ha mai assaggiato.",
      fresh: "L'olio di ogni bottiglia è dell'ultima raccolta e va in bottiglia in fretta, per conservare la freschezza. Gli oli prodotti in massa possono restare fermi per mesi o anni; ATTIMO consegna l'olio entro pochi mesi dalla raccolta. Così hai il massimo del gusto e dei benefici per la salute.",
      store: "Tienilo in un luogo fresco e buio, lontano da calore e luce. Una volta aperta la bottiglia, usalo entro pochi mesi per averlo al meglio della freschezza. I composti che lo rendono sano si degradano con il tempo, quindi più è fresco, meglio è.",
      organic: "La nostra Coratina e la nostra Peranzana sono certificate biologiche. Per gli altri oli la certificazione biologica non è il criterio principale: guardiamo con molta attenzione a come le olive vengono coltivate e lavorate, e mettiamo al primo posto un'agricoltura a basso intervento, la raccolta anticipata e soprattutto la qualità. Con o senza certificazione, per ogni olio valgono gli stessi standard elevati.",
      polyphenolsText: "I polifenoli sono composti naturali dell'olio di oliva, a cui si devono i benefici per la salute di cui avrai sentito parlare: proprietà antinfiammatorie, sostegno alla salute del cuore e protezione antiossidante. La maggior parte degli oli in commercio ne contiene pochi, per via della lavorazione e dei blend. Gli oli ATTIMO sono ricchi di polifenoli perché sono freschi, senza blend e di provenienza selezionata.",
      polyphenolsLink: "Scopri di più sui polifenoli",
      methodUsedText: "HPLC, il metodo ufficiale del Consiglio oleicolo internazionale (COI/T.20/Doc. No 29), eseguito in un laboratorio accreditato ISO/IEC 17025. Separa i composti dell'olio e li misura uno per uno: oleocantale e oleaceina compaiono così con un valore proprio, invece di sparire in un unico totale.",
      higherNumbersText: "Di solito perché sono stati misurati in un altro modo. NMR e Folin-Ciocalteu contano un insieme diverso di composti, in unità diverse, quindi i loro totali risultano più alti di un totale HPLC sullo stesso identico olio. I totali ottenuti con metodi diversi non si possono confrontare. Oleocantale e oleaceina sì, perché una molecola pesa lo stesso qualunque strumento la conti.",
      methodsLink: "Come si misurano i polifenoli",
      labGeneric: "Certo. Ogni lotto di olio ATTIMO è analizzato da un laboratorio terzo e indipendente, e i risultati completi sono disponibili nella pagina di ogni prodotto. Analizziamo il contenuto di polifenoli, l'acidità, il numero di perossidi e altro ancora. Crediamo nella trasparenza totale: devi poter sempre verificare la qualità di quello che metti nel piatto.",
      labText: "Sì. Ogni lotto è analizzato da un laboratorio terzo e i parametri di qualità puoi verificarli tu. Crediamo nella trasparenza totale: devi sapere con precisione cosa ricevi.",
      labLinkPrefix: "Vedi le analisi di laboratorio di ",
      useLink: "Leggi di più su come cucinare con l'olio di oliva",
      cancelPre: "Gli ordini si possono modificare o annullare prima che vengano evasi. Una volta spedito l'ordine, non possiamo più fare modifiche. Per chiedere una modifica o un annullamento, scrivici il prima possibile a ",
      cancelPost: ". Quando l'ordine parte, ricevi via email un link per seguire la consegna.",
      wholesalePre: "Sì. Lavoriamo con ristoranti, gastronomie, negozi di alimentari specializzati, hotel e altre attività, sia per servirlo in tavola sia per usarlo in cucina o venderlo in negozio. Scrivici dal nostro ",
      wholesaleContactLink: "modulo di contatto",
      wholesaleMid: " o direttamente a ",
      wholesalePost: " e al resto pensiamo noi.",
      shippingText: "La spedizione in Italia costa {standard} ed è gratuita a partire da {free}. Gli ordini partono il giorno lavorativo successivo; la consegna richiede {deliveryText}. Spediamo in {total} paesi, compresi tutti i {euCount} Stati membri dell'UE.",
      shippingLink: "Vedi tutti i dettagli sulla spedizione",
    },
  },

  productTabs: {
    flavourProfile: "Profilo di gusto",
    harvestDetails: "Dettagli della raccolta",
    bestUses: "Usi migliori",
    shippingDelivery: "Spedizione e consegna",
    shippingBody:
      "Prepariamo gli ordini con cura e li spediamo il giorno lavorativo successivo. La consegna richiede {daysRangeAll}, a seconda del paese. In {freeCount} dei {total} paesi in cui spediamo, la spedizione è gratuita a partire da {freeFrom} bottiglie.",
    shippingLink: "Vedi tutte le tariffe e i tempi di consegna →",
  },

  bundle: {
    sectionHeading: "Set",
    sectionSubtitle: "Più siamo, meglio è.",
    stillAvailable: "Ancora disponibile",
    inTheBox: "Nella confezione",
    save: "Risparmi",
    // Follows a figure: "1.094 mg/kg di polifenoli".
    polyphenols: "di polifenoli",
    whatsInside: "Cosa c'è dentro",
    harvestPara:
      "Ogni bottiglia viene dall'ultima raccolta: olio estratto a inizio ottobre e venduto fresco. Spediamo solo la stagione in corso. Quando finisce, se ne riparla l'anno prossimo.",
    shippingPara:
      "La spedizione è gratuita da due bottiglie, quindi per questo set lo è sempre. Ordina oggi, parte domani.",
    shippingLink: "Dettagli su spedizione e consegna",
    feat: {
      earlyHarvest: { title: "Raccolta anticipata", desc: "Olive raccolte in anticipo, quando hanno più polifenoli, da cui dipendono sia il gusto sia i benefici per la salute." },
      singleVariety: { title: "Monocultivar" },
      coldPressed: { title: "Estratto a freddo", desc: "Estratto a basse temperature entro poche ore dalla raccolta, per conservare tutto il gusto e i nutrienti." },
      labTested: { title: "Analizzato in laboratorio", desc: "Ogni lotto è analizzato da un laboratorio indipendente sui parametri che contano: polifenoli, acidità, freschezza. La qualità puoi verificarla tu." },
      alwaysFresh: { title: "Sempre fresco", desc: "Solo olio dell'ultima raccolta perché, a differenza del vino, l'olio non migliora con il tempo." },
    },
  },

  purchase: {
    oneTime: "Acquisto singolo",
    perBottle: " / bottiglia",
    subscribe: "Abbonati e risparmia",
    deliveryFrequency: "Frequenza di consegna",
    everyMonth: "Ogni mese",
    every2Months: "Ogni 2 mesi",
    every3Months: "Ogni 3 mesi",
  },

  quantity: {
    bottleSingular: "bottiglia",
    bottlePlural: "bottiglie",
    freeShipping: "Spedizione gratuita",
    onlyInStock: "{label}: in magazzino solo {available}",
    percentOff: "{label}, {pct}% di sconto",
  },

  notify: {
    comingSoon: "In arrivo",
    subtitle: "Ti avvisiamo quando {name} è disponibile.",
    onList: "✓ Sei in lista",
    emailWhenStock: "Ti scriviamo quando {name} è disponibile.",
    placeholder: "Il tuo indirizzo email",
    notifyMe: "Avvisami",
    success: "Ti avvisiamo appena torna disponibile",
    error: "Qualcosa è andato storto. Riprova.",
  },

  moreVarieties: "Altre varietà",

  firstOrderPopup: {
    heading: "10% di sconto sul tuo primo ordine",
    subtitle: "Ti mandiamo il codice sconto via email.",
    emailPlaceholder: "Il tuo indirizzo email",
    consent: "Accetto di ricevere email da ATTIMO",
    submitting: "Invio in corso…",
    submit: "Voglio il codice",
    successApply: "Inserisci il codice al pagamento per avere il 10% di sconto",
    successInbox: "Lo trovi anche nella tua casella email",
    closeAria: "Chiudi",
    copyAria: "Copia il codice",
  },

  contactPage: {
    title: "Contatti | ATTIMO, olio extravergine di oliva specialty",
    description: "Scrivi ad ATTIMO. Domande sul nostro olio extravergine di oliva, sulla spedizione o sulla vendita all'ingrosso? Ti aiutiamo volentieri.",
    heading: "Scrivici",
    intro: "Hai una domanda, un'idea, una collaborazione in mente o vuoi solo parlare di olio? Ci fa sempre piacere leggerti.",
    thanks: "Grazie",
    thanksBody: "Ti rispondiamo presto.",
    name: "Nome",
    namePlaceholder: "Il tuo nome",
    email: "Email",
    emailPlaceholder: "tua@email.it",
    message: "Messaggio",
    messagePlaceholder: "Di cosa vuoi parlarci?",
    send: "INVIA MESSAGGIO",
    sending: "INVIO IN CORSO...",
    error: "Qualcosa è andato storto. Riprova.",
  },

  shippingPage: {
    title: "Dove spediamo: olio di oliva in Europa e nel Regno Unito | ATTIMO",
    heading: "Dove spediamo",
    intro: "In tutti i paesi dell'UE, nel Regno Unito, in Norvegia, in Svizzera e in Liechtenstein. Qui sotto trovi tariffe, soglie per la spedizione gratuita e tempi di consegna per ogni paese; più bottiglie ordini, meno paghi di spedizione, fino a non pagarla affatto.",
    factShipsTomorrow: "Ordina oggi, spediamo domani",
    factFreeMulti: "Spedizione gratuita per ordini di più bottiglie",
    factPacked: "Imballaggio curato per una consegna sicura",
    ratesHeading: "Tariffe di spedizione e soglie per la spedizione gratuita",
    standardLabel: "Standard:",
    freeFromLabel: "GRATUITA da",
    estLabel: "Circa",
    autoCalcNote:
      "Le spese di spedizione si calcolano automaticamente al pagamento in base al paese di consegna.",
    processingHeading: "Preparazione e consegna",
    processingP1:
      "Gli ordini ricevuti entro la fine della giornata vengono preparati e spediti il giorno lavorativo successivo. Appena l'ordine lascia il nostro magazzino, ricevi via email un link per seguirlo.",
    processingP2:
      "I tempi di consegna dipendono dal paese di destinazione e sono indicati qui sopra. L'olio di oliva entra nel Regno Unito senza dazi né IVA, quindi alla consegna non c'è nulla da pagare in più.",
    returnsHeading: "Resi e danni",
    returnsP1:
      "L'olio di oliva è un prodotto alimentare, quindi il normale diritto di recesso UE di 14 giorni non si applica.",
    returnsP2:
      "Non accettiamo resi sull'olio di oliva. Ogni bottiglia resta al buio e a temperatura controllata fino alla spedizione; una volta uscita da quel magazzino, non può tornare tra le scorte.",
    damagedStrong: "Danneggiato durante il trasporto?",
    damagedPre: " Se l'ordine arriva danneggiato o difettoso, scrivici entro 14 giorni a ",
    damagedPost: " con una foto del danno. Organizziamo una sostituzione o un rimborso completo, senza complicazioni.",
    contactHeading: "Domande sul tuo ordine?",
    contactSub: "Siamo qui per aiutarti. Scrivici quando vuoi.",
    countriesHeading: "Tutti i paesi in cui spediamo",
    countriesSub: "Tariffe e tempi di consegna per paese, dalla A alla Z.",
    colCountry: "Paese", colRate: "Spedizione", colFree: "Gratuita da", colDelivery: "Consegna",
    faqHeading: "Domande sulla spedizione",
    // Delivery tokens ({total}, {minCost}, {daysRangeAll}…) are filled from src/lib/shippingData.ts at render time.
    faq: [
      { q: "Spedite in Italia?", a: "Sì. La spedizione in Italia costa {standard} ed è gratuita a partire da {free}. La consegna richiede {delivery}. Spediamo anche in tutti i 27 paesi dell'UE, nel Regno Unito, in Norvegia, in Svizzera e in Liechtenstein." },
      { q: "Quanto costa la spedizione?", a: "{standard} per l'Italia, gratuita a partire da {free}. Il costo si calcola in automatico al pagamento, in base al paese di consegna." },
      { q: "Quanto tempo richiede la consegna?", a: "Per l'Italia {delivery}. Gli ordini partono il giorno lavorativo successivo e il link per seguire il pacco arriva via email." },
      { q: "Ci sono dazi doganali o IVA all'importazione?", a: "All'interno dell'UE, nessuno. Il prezzo mostrato al pagamento è quello finale." },
    ],
    // Reads after "da" ("GRATUITA da 2 bottiglie"); thresholds are always 2 or more.
    freeFromBottles: "{n} bottiglie",
    tierNames: { tier1: "Zona 1", tier2: "Zona 2", tier3: "Zona 3", tier4: "Zona 4", tier5: "Zona 5", tier6: "Zona 6", tier7: "Zona 7" },
    daysRange: "{min}–{max} giorni lavorativi",
    // Reads after a verb: "la consegna richiede da 1 a 8 giorni lavorativi".
    daysText: "da {min} a {max} giorni lavorativi",
    // Country lists in prose run without articles ("più Liechtenstein, Norvegia, Regno Unito e Svizzera").
    proseNames: {},
    countries: {
      Belgium: "Belgio", Germany: "Germania", Luxembourg: "Lussemburgo", Netherlands: "Paesi Bassi",
      Austria: "Austria", Bulgaria: "Bulgaria", Croatia: "Croazia", Czechia: "Repubblica Ceca", Denmark: "Danimarca",
      France: "Francia", Hungary: "Ungheria", Liechtenstein: "Liechtenstein", Malta: "Malta", Poland: "Polonia",
      Slovakia: "Slovacchia", Slovenia: "Slovenia", Estonia: "Estonia", Ireland: "Irlanda", Italy: "Italia",
      Latvia: "Lettonia", Lithuania: "Lituania", Spain: "Spagna", Sweden: "Svezia", Finland: "Finlandia",
      Greece: "Grecia", Portugal: "Portogallo", Romania: "Romania", Cyprus: "Cipro", Norway: "Norvegia", Switzerland: "Svizzera", UnitedKingdom: "Regno Unito",
    },
  },

  productMeta: {
    coratina: {
      title: "Coratina | Olio EVO ricco di polifenoli, raccolta anticipata",
      description: "Olio extravergine Coratina con 1.094 mg/kg di polifenoli (IOC Method 2), il nostro valore più alto. Biologico certificato, monocultivar, raccolta anticipata, estratto a freddo. 500 ml.",
      productName: "ATTIMO Coratina olio extravergine di oliva 500 ml",
    },
    nocellara: {
      title: "Nocellara | Olio EVO ricco di polifenoli, raccolta anticipata",
      description: "Olio extravergine Nocellara dalla Sicilia. Monocultivar, raccolta anticipata, estratto a freddo. 400 mg/kg di polifenoli, analizzato in laboratorio. 500 ml.",
      productName: "ATTIMO Nocellara olio extravergine di oliva 500 ml",
    },
    picual: {
      title: "Picual | Olio EVO ricco di polifenoli, raccolta anticipata",
      description: "Olio extravergine Picual dall'Andalusia. Monocultivar, raccolta anticipata, estratto a freddo. 389 mg/kg di polifenoli (IOC Method 1), analizzato in laboratorio. 500 ml.",
      productName: "ATTIMO Picual olio extravergine di oliva 500 ml",
    },
    peranzana: {
      title: "Peranzana | Olio EVO ricco di polifenoli, raccolta anticipata",
      description: "Olio extravergine Peranzana dalla Puglia, raccolta 2026/27: 598 mg/kg di polifenoli con IOC Method 2. Biologico certificato, monocultivar, raccolta anticipata, estratto a freddo. Delicato e fruttato. 500 ml.",
      productName: "ATTIMO Peranzana olio extravergine di oliva 500 ml",
    },
  },

  originRegionFallback: {
    heading: "Dall'oliveto alla bottiglia",
    body: "ATTIMO Nocellara viene direttamente da una piccola azienda agricola della Valle del Belice, sulla costa occidentale della Sicilia, dove si fa l'olio da prima dei Romani.\n\nQui il terreno calcareo e le estati secche mettono gli olivi sotto stress: i frutti restano piccoli e il gusto si concentra. La costa mantiene fresche le notti e rallenta l'accumulo dei composti fenolici più aggressivi. Con la raccolta anticipata si ottiene un olio ricco di polifenoli ma delicato di carattere, più morbido e rotondo di qualsiasi olio prodotto nell'entroterra.",
  },
};
