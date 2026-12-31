import type { MarketGuideContent, ShipEvidence } from "./types";

// Shipping evidence per Index entry id, Italy. Read on each seller's own
// shipping or product page on 2026-12-31; "not stated" means the page did not
// say. Ids are the latest-harvest entries of src/content/polyphenol-index/*.yaml
// (the page loads getIndexEntries({ latest: true })). English master copy,
// approved by Gilles on 31 Dec 2026: ~/brain/Attimo/edits/it-buying-guide-en.md;
// evidence: ~/brain/Attimo/edits/it-buying-guide-evidence.md.
export const IT_SHIPPING: Record<string, ShipEvidence> = {
  "olio-intini-coratina": { ships: "yes", basis: "lists country", route: "webshop", days: "24–48 ore dalla partenza", cost: "€7,90", free_from: "€180", price: { eur: 20, ml: 500 }, quote: "La spedizione è gratuita per ordini superiori a 180 €. Per ordini inferiori il contributo fisso è di 7,9 €.", source_url: "https://oliointini.it/prodotto/coratina/", checked: "2026-12-31", notes: "Il prezzo è quello della raccolta 2026 sul sito del frantoio; ordini evasi di solito in 3–5 giorni lavorativi" },
  "fratelli-carbone-deciso-2627": { ships: "yes", basis: "lists country", route: "webshop", days: "2–3 giorni", cost: "gratis", quote: "Italia: spedizione gratuita. La consegna avviene di norma in 2-3 giorni.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-31", notes: "Spedito dal frantoio in Basilicata; spedizione sempre gratuita in Italia" },
  "fratelli-carbone-equilibrato-2627": { ships: "yes", basis: "lists country", route: "webshop", days: "2–3 giorni", cost: "gratis", quote: "Italia: spedizione gratuita. La consegna avviene di norma in 2-3 giorni.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-31", notes: "Stesso shop e stesse condizioni del Deciso" },
  "deliba-ottobratico": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", quote: "Orders to supported destinations in Europe and the United Kingdom are fulfilled from Italy", source_url: "https://delibaoliveoil.com/policies/shipping-policy", checked: "2026-12-31", notes: "Spedisce dall'Italia; costo e tempi si vedono solo al pagamento" },
  "the-governor-limited-2627": { ships: "yes", basis: "lists country", route: "retailer", seller: "The Olivest", days: "4–15 giorni lavorativi", cost: "€14,50 (indicativo)", quote: "Spedizione gratuita per ordini verso paesi europei per ordini superiori a € 129 EUR (IVA inclusa)", source_url: "https://theolivest.com/it/policies/shipping-policy", checked: "2026-12-31", notes: "Tramite il negozio greco The Olivest, con DHL Economy; la soglia per la spedizione gratuita va verificata al pagamento, perché la pagina ne dà due versioni" },
  "oro-del-desierto-picual": { ships: "yes", basis: "lists country", route: "retailer", seller: "Oliva Oliva", days: "not stated", cost: "€11,50 IVA esclusa (fino a 2 kg)", quote: "Germany, Austria, Vatican City, Italy", source_url: "https://olivaoliva.com/en/content/9-shipping-costs", checked: "2026-12-31", notes: "Tramite lo shop spagnolo Oliva Oliva; l'Italia è nella zona T, tempi non indicati" },
  "olvlimits-green-machine-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "2–6 giorni lavorativi", cost: "not stated", free_from: "€50", quote: "Orders ship from the Netherlands, with fast delivery across the EU.", source_url: "https://www.sourceknown.com/en/policies/shipping-policy", checked: "2026-12-31", notes: "OlvLimits ora si chiama SOURCE KNOWN; spedisce dai Paesi Bassi" },
  "pj-kabos-phenolic-shot-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "gratis", quote: "Free EU shipping on all orders!", source_url: "https://www.pjkabos.gr/policies/shipping-policy", checked: "2026-12-31", notes: "Spedizione gratuita in tutta l'UE; tempi non indicati" },
  // The pound amount keeps its decimal point: MarketGuideBody parses it to show euros.
  "pamako-monovarietal": { ships: "yes", basis: "EU-wide statement", route: "webshop", seller: "Pamako UK", days: "not stated", cost: "£19.99", quote: "EU delivery is £19.99.", source_url: "https://www.pamako.co.uk/", checked: "2026-12-31", notes: "Tramite lo shop britannico di Pamako, che spedisce nell'UE" },
  "morocco-gold": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "gratis", quote: "EUROPE / Free standard delivery", source_url: "https://morocco-gold.com/shop/morocco-gold-extra-virgin-olive-oil/", checked: "2026-12-31", notes: "Spedizione standard gratuita in Europa; tempi non indicati per paese" },
  "olive-oil-club-picholine": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "in partenza tra fine gennaio e inizio febbraio 2027", cost: "not stated", free_from: "€100", quote: "We ship all over Europe - free delivery above €100", source_url: "https://www.oliveoilclub.nl/", checked: "2026-12-31", notes: "Per ora solo in prevendita; costo sotto €100 non indicato" },
  "rapunzel-polyphenolia": { ships: "yes", basis: "lists country", route: "retailer", seller: "Piccantino", days: "di nuovo disponibile dal 12 gennaio 2027", cost: "€6,90", free_from: "€59,90", quote: "Italia: spedizione standard gratuita a partire da € 59,90", source_url: "https://www.piccantino.it/rapunzel/olio-extravergine-doliva-bio-polyphenolia", checked: "2026-12-31", notes: "Sullo shop italiano di Piccantino la bottiglia da 250 ml costa €12,29" },
  "blueprint-snake-oil": { ships: "yes", basis: "worldwide statement", route: "webshop", days: "1–3 settimane", cost: "not stated", quote: "All other international destinations: 1-3 weeks", source_url: "https://blueprint.bryanjohnson.com/en-it/policies/shipping-policy", checked: "2026-12-31", notes: "Shop con versione per l'Italia in euro; costo di spedizione visibile al pagamento" },
  "marina-palusci-novus-2627": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Esaurito", source_url: "https://clickwine.it/products/olio-extravergine-di-oliva-novus-marina-palusci", checked: "2026-12-31", notes: "Esaurito presso il rivenditore italiano; nessun altro canale trovato" },
  "laconiko-zoi-2627": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "", source_url: "https://laconiko.com/", checked: "2026-12-31", notes: "Shop statunitense senza condizioni di spedizione sul sito" },
  "kyoord-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "currently shipping to addresses in the United States and Canada", source_url: "https://kyoord.com/policies/shipping-policy", checked: "2026-12-31", notes: "Solo Stati Uniti e Canada" },
  "olivea-ultra-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Olive oil ships within the US only.", source_url: "https://www.myolivea.com/pages/llms-full-txt", checked: "2026-12-31", notes: "Solo Stati Uniti" },
  "oleum-crete-koroneiki": { ships: "no", basis: "none", route: "none", days: "not stated", quote: "Free delivery on all UAE orders.", source_url: "https://oleumcrete.ae/policies/shipping-policy", checked: "2026-12-31", notes: "Solo Emirati Arabi Uniti" },
  "sakellaropoulos-fyllikon": { ships: "not stated", basis: "none", route: "none", days: "not stated", quote: "Telephone Orders", source_url: "https://www.bioarmonia.gr/products", checked: "2026-12-31", notes: "Solo ordini telefonici in Grecia" },
};

export const it: MarketGuideContent = {
  lang: "it",
  slug: "/it/miglior-olio-extravergine-di-oliva",
  market: "Italia",
  country: "Italy",
  daysUnit: "giorni lavorativi",
  siblings: [],
  updated: "31 dicembre 2026",
  meta: {
    title: "Il miglior olio extravergine secondo le analisi di laboratorio | ATTIMO",
    description:
      "Oli extravergini a confronto, certificati di analisi alla mano: quali oli ricchi di polifenoli puoi ordinare in Italia, quanti ne contengono, con quale metodo sono misurati e quanto costa la spedizione. Aggiornato al {updated}.",
  },
  nav: { glance: "Oli", criteria: "Criteri", table: "Confronto", oils: "Olio per olio", number: "Valore", faq: "FAQ" },
  hero: {
    eyebrow: "Guida all'acquisto · Italia",
    h1: "Il miglior olio extravergine di oliva secondo le analisi di laboratorio",
    lead: "Tutti gli oli di oliva ricchi di polifenoli che puoi ordinare in Italia, a confronto per polifenoli, prezzo e consegna.",
    cta: "Vedi gli oli",
    ctaSecondary: "Che cosa controllare",
    updatedLabel: "Aggiornato al",
    checkedLine: "Dati presi dal sito di ogni produttore",
  },
  glance: {
    eyebrow: "",
    h2: "{n} oli con un valore dei polifenoli pubblicato",
    introPre: "In cima gli oli più ricchi di oleocantale e oleaceina, come nell'",
    introLink: "Indice dei polifenoli",
    introPost: ". Sono i due polifenoli più studiati. I laboratori li misurano allo stesso modo, qualunque metodo usino. Gli oli che pubblicano solo un totale sono in fondo.",
    labels: { value: "€ per 100 mg di oleocantale + oleaceina", attimoName: "ATTIMO Coratina", attimoSub: "Marca belga · Coratina dalla Puglia · anche Peranzana e Picual", price: "Prezzo", priceNote: "prezzo del produttore, {verified}", method: "Misurato con", methodLink: "che cosa significa?", compounds: "Oleocantale + oleaceina", total: "Polifenoli totali", buy: "Acquisto", cost: "Spedizione", days: "Consegna", source: "Fonte", notStated: "non indicato", attimoAlso: "Anche {peranzana} e {picual}" },
  },
  criteria: {
    eyebrow: "Che cosa controllare",
    h2: "Un buon olio ricco di polifenoli indica data di raccolta, certificato di analisi, metodo e consegna",
    intro: "",
    items: [
      { key: "report", title: "Un certificato di analisi che puoi aprire", text: "I polifenoli sono i composti che rendono l'olio amaro e piccante. Da loro viene la maggior parte degli effetti sulla salute studiati per l'olio di oliva. Un numero in etichetta è un'affermazione. Un certificato con il nome del laboratorio ti permette di verificarla.", weight: 30, icon: "/icons/flask.svg" },
      { key: "delivery", title: "La spedizione in Italia", text: "Alcune marche di oli ricchi di polifenoli vendono solo negli Stati Uniti. Il sito del venditore dovrebbe nominare l'Italia, o dire che spedisce in tutta l'UE, con costo e tempi di consegna.", weight: 30, icon: "/icons/branch-2.svg" },
      { key: "method", title: "Il metodo di analisi accanto al valore", text: "I laboratori misurano i polifenoli in modi diversi. Lo stesso olio può dare con un metodo un valore dal 20 al 48% più alto che con un altro. Senza il metodo, un valore non si può confrontare.", weight: 20, icon: "/icons/olive.svg" },
      { key: "origin", title: "L'anno di raccolta e il nome della varietà", text: "I polifenoli calano dal giorno in cui l'olio viene estratto. L'anno di raccolta ti dice quanto è vecchio l'olio. L'olio italiano venduto in Italia deve riportarlo quando viene tutto da una sola raccolta. Per gli oli importati e per i blend con olio straniero l'obbligo non c'è.", weight: 20, icon: "/icons/basket-2.svg" },
    ],
  },
  table: {
    eyebrow: "Confronto",
    h2: "Gli oli a confronto per polifenoli, prezzo e spedizione",
    intro: "Clicca su una colonna per ordinare la tabella. Clicca su un olio per aprire la sua scheda.",
    sortHint: "Ordinati per",
    footnotes: [
      "Polifenoli in mg/kg, dal certificato di analisi di ogni produttore.",
      "I prezzi sono quelli del produttore ({verified}). I prezzi in dollari e sterline sono convertiti in euro al cambio della Banca centrale europea.",
      "Costi di spedizione indicati sul sito del venditore, letti il {checked}.",
    ],
    cols: { oil: "Olio", compounds: "Oleocantale + oleaceina", total: "Polifenoli totali", method: "Metodo di analisi", price: "Prezzo per 500 ml", value: "Prezzo per 100 mg di oleocantale + oleaceina", buy: "Acquisto in Italia", days: "Consegna", score: "Punteggio" },
    buy: { webshop: "Shop online, spedisce in Italia", webshopEu: "Shop online, spedisce in tutta l'UE", webshopWorld: "Shop online, spedisce all'estero", retailer: "Tramite un negozio", distributor: "Tramite un distributore", request: "Su richiesta" },
    footnote: "Polifenoli in mg/kg, dal certificato di analisi di ogni produttore. I prezzi sono quelli del produttore ({verified}). Costi di spedizione letti il {checked}.",
    links: {
      index: { title: "L'Indice dei polifenoli", text: "Tutti gli oli di oliva del mondo che pubblicano un valore dei polifenoli, in una sola pagina, ordinati in base ai due composti principali." },
      methods: { title: "Perché i metodi danno valori diversi", text: "HPLC, NMR e Folin-Ciocalteu danno valori diversi per lo stesso olio. Che cosa misura ogni metodo e che cosa si può confrontare." },
    },
  },
  oils: {
    eyebrow: "Olio per olio",
    h2: "Che cosa mostra ogni olio e che cosa manca",
    intro: "Gli stessi quattro criteri, spiegati per ogni olio. Pro e contro vengono da ciò che pubblica il produttore.",
    labels: { score: "Punteggio", pros: "Pro", cons: "Contro", forWho: "Per chi", standsOut: "Perché si distingue", buy: "Acquisto", price: "Prezzo", source: "Fonte", priceOnSite: "non indicato" },
    pros: { report: "Certificato di analisi online", hplc: "Oleocantale e oleaceina riportati separatamente", method: "Metodo indicato", origin: "Varietà e raccolta indicate", shipsNl: "Spedisce in Italia, {days}", shipsEu: "Spedisce in tutta l'UE" },
    cons: { nmr: "Totale misurato con NMR: conta per intero un lungo elenco di composti fenolici, comprese le molecole derivate più pesanti, e sullo stesso olio dà un valore dal 20 al 48% più alto dell'HPLC. Per confrontare, usa oleocantale + oleaceina.", shipping: "Spedizione {cost}", shippingFree: "Spedizione {cost}, gratis da {free}", noReport: "Nessun certificato da aprire", noMethod: "Metodo non indicato", totalOnly: "Solo un totale, senza i singoli composti", noDays: "Tempi di consegna in Italia non indicati", nlNotNamed: "Italia non nominata a parte", noOrigin: "Varietà o raccolta non indicate" },
    perOil: {
      "attimo-coratina-2627": { cons: ["Ancora nessun negozio in Italia"], forWho: "Per chi beve l'olio ogni giorno come shot, o vuole un olio intenso, amaro e piccante da usare a crudo.", standsOut: "Certificato biologico. Certificato di analisi, metodo, varietà e data di raccolta sono tutti online." },
      "olio-intini-coratina": { standsOut: "Un frantoio pugliese stimato, con un valore a quattro cifre pubblicato senza metodo, documento né singoli composti. Il valore è della raccolta 2025/26, il prezzo della raccolta 2026." },
      // Italian text for latest-harvest entries that have no note in the Index content.
      "the-governor-limited-2627": { standsOut: "Una Lianolia di Agios Mattheos, a Corfù, molita nel frantoio di The Governor. Il certificato 2026/27 riporta il mese di raccolta, la data di produzione e il frantoio." },
      "olvlimits-green-machine-2627": { standsOut: "Dal 2026 OlvLimits si chiama SOURCE KNOWN. Una marca olandese che imbottiglia Coratina pugliese di raccolta anticipata. Il certificato 2026/27 riporta un totale di 1.733 con NMR, di cui i due composti principali sono circa un sesto." },
      "pj-kabos-phenolic-shot-2627": { standsOut: "Il valore 2026/27, 818 mg/kg con HPLC, compare nel testo del prodotto, senza documento e senza i singoli composti. Per il 2025/26 lo stesso olio era indicato a 1.473 con NMR e a 995 con HPLC." },
      "fratelli-carbone-deciso-2627": { standsOut: "Una Coratina dell'entroterra della Basilicata, molita il 16 ottobre 2026 e venduta in cartoni da sei bottiglie da 75 cl." },
      "fratelli-carbone-equilibrato-2627": { standsOut: "Un blend di Peranzana, Favolosa e una terza varietà che il produttore scrive Coriana. Ognuna è molita a parte, poi vengono unite. Il certificato non riporta l'anno di raccolta e porta la data del 6 novembre 2026." },
    },
  },
  number: {
    eyebrow: "Il valore",
    h2: "Come leggere il valore dei polifenoli",
    intro: "Il valore dei polifenoli indica quanti milligrammi ce ne sono in un chilo di olio. Il suo significato dipende da due cose: quali composti sono stati contati e come.",
    steps: [
      { title: "Il totale somma decine di composti", text: "Due di questi, oleocantale e oleaceina, sono i più studiati. L'oleocantale è quello che ti fa pizzicare la gola." },
      { title: "Il metodo di analisi cambia il totale", text: "L'NMR conta un elenco di composti più lungo dell'HPLC, quindi sullo stesso olio dà un valore più alto. Entrambi i valori sono corretti." },
      { title: "Oleocantale e oleaceina si confrontano tra metodi diversi", text: "I laboratori misurano questi due composti allo stesso modo, con uno scarto di circa il 10%. Sono quindi la base più equa per confrontare oli analizzati con metodi diversi." },
    ],
    cta: "Come funziona ogni metodo",
    visual: { title: "Metodi diversi danno valori diversi dei polifenoli", caption: "I due totali e il valore di oleocantale + oleaceina vengono dai due certificati che il produttore ha pubblicato per lo stesso olio.", compounds: "Oleocantale + oleaceina, NMR" },
  },
  avoid: {
    eyebrow: "Che cosa lasciare sullo scaffale",
    h2: "Quattro motivi per rimettere a posto una bottiglia",
    items: [
      { title: "Manca l'anno di raccolta", text: "Il termine minimo di conservazione da solo non dice quanto è vecchio l'olio. Un blend di più raccolte non può riportare un anno di raccolta." },
      { title: "“Ricco di polifenoli” senza un valore", text: "Senza i milligrammi per chilo, l'affermazione non si può verificare né confrontare." },
      { title: "Un valore senza metodo o certificato", text: "Non si può confrontare con altri oli e non si può verificare." },
      { title: "“Extravergine” come prova di qualità", text: "Extravergine è la categoria più alta prevista dalla legge, e la riporta la maggior parte delle bottiglie sullo scaffale. Non dice nulla sulla freschezza o sui polifenoli." },
    ],
  },
  attimo: {
    eyebrow: "ATTIMO in Italia",
    h2: "Tre oli monocultivar di raccolta anticipata",
    intro: "Freschi dell'ultima raccolta, con il certificato di analisi online.",
  },
  faq: {
    heading: "Domande frequenti",
    items: [
      { question: "ATTIMO spedisce in Italia?", answer: "Sì. La spedizione costa {standard} ed è gratuita a partire da {freeFrom}. La consegna richiede da {daysText}." },
      { question: "Quale olio venduto in Italia ha il valore di polifenoli più alto?", answer: "Dipende da come è stato misurato. La tabella mostra ogni valore pubblicato con il suo metodo, e i due composti principali in una colonna a parte. ATTIMO Coratina 26/27 ha 1.094 mg/kg (HPLC, IOC Method 2), di cui 307 mg/kg di oleocantale e oleaceina." },
      { question: "Che cosa misura il test di Altroconsumo sull'olio extravergine?", answer: "Altroconsumo verifica se gli oli da supermercato rispettano la categoria extravergine: le analisi chimiche pesano per il 54% del punteggio, l'assaggio del panel per il 36% e l'etichetta per il 10%. L'ultimo test completo, pubblicato a dicembre 2024, riguarda 20 oli. Tra i parametri elencati i polifenoli non ci sono." },
      { question: "Ci sono anche gli oli da supermercato in questa guida?", answer: "Questa guida elenca gli oli il cui produttore pubblica un valore dei polifenoli. Gli oli da supermercato di solito non lo pubblicano. Per quelli, i test dei consumatori come quello di Altroconsumo ti dicono se l'olio rispetta la sua categoria." },
      { question: "Perché un olio ricco di polifenoli costa più dell'olio del frantoio?", answer: "Le olive verdi danno circa la metà dell'olio di quelle mature. Per una bottiglia di olio di raccolta anticipata servono circa il doppio delle olive. ATTIMO Coratina costa €50 al litro nella bottiglia da 500 ml e €30 al litro nel bag-in-box da 3 litri. Se compri al frantoio, chiedi la data di raccolta, la varietà e un certificato di analisi con i polifenoli: così puoi confrontare il suo olio con tutti quelli di questa tabella." },
      { question: "Come confronto marche diverse?", answer: "Parti dall'anno di raccolta sulla bottiglia: ti dice quanto è vecchio l'olio. Poi cerca un valore dei polifenoli con il suo certificato di analisi e il metodo usato, perché metodi diversi danno valori diversi per lo stesso olio. Quando i metodi sono diversi, confronta oleocantale + oleaceina, che la maggior parte dei laboratori riporta separatamente. Infine controlla sul sito della marca se spedisce in Italia, in quanti giorni e a quale costo." },
      { question: "Posso comprare ATTIMO in un negozio in Italia?", answer: "Per ora si compra dallo shop online. I negozi che vendono ATTIMO compariranno qui appena ce ne saranno." },
      { question: "Quando parte la raccolta 26/27?", answer: "La molitura è iniziata a metà ottobre 2026. Gli ordini partono da inizio gennaio 2027." },
      { question: "Come si conserva un olio ricco di polifenoli?", answer: "Al buio, al fresco e ben chiuso. Luce, ossigeno e calore degradano i polifenoli. Una bottiglia aperta va consumata entro pochi mesi." },
    ],
  },
  verdict: {
    eyebrow: "Il nostro consiglio",
    h2: "Scegli l'olio che puoi verificare dall'inizio alla fine",
    body: "Un valore alto conta solo se dietro ci sono un certificato, un metodo e una data di raccolta, e una marca che dichiara di spedire in Italia.",
    cta: "Vedi gli oli ATTIMO",
  },
};
