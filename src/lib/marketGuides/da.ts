import type { MarketGuideContent, ShipEvidence } from "./types";

// Shipping evidence per Index entry id, Denmark. Rechecked on each seller's own
// shipping or product page on 2026-12-20; "not stated" means the page did not
// say, and a fact that could not be confirmed is left out. Ids are the
// latest-harvest entries of src/content/polyphenol-index/*.yaml (the page loads
// getIndexEntries({ latest: true })).
export const DA_SHIPPING: Record<string, ShipEvidence> = {
  "the-governor-limited-2627": { ships: "yes", basis: "EU-wide statement", route: "retailer", seller: "The Olivest", days: "3–6 hverdage", cost: "not stated", free_from: "349 €", quote: "Free shipping for orders in Europe more than €349 EUR (vat included) delivered via DHL Economy shipping method.", source_url: "https://theolivest.com/policies/shipping-policy", checked: "2026-12-20", notes: "Producentens egen webshop leverer kun i Storbritannien; den græske butik The Olivest sender i Europa, DHL Express på 3 til 6 hverdage, fragt beregnes ved betaling" },
  "olvlimits-green-machine-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "2–6 hverdage", cost: "not stated", quote: "European Union (EU): 2 to 6 business days", source_url: "https://www.sourceknown.com/en-dk/policies/shipping-policy", checked: "2026-12-20", notes: "OlvLimits hedder nu SOURCE KNOWN; sender fra Holland, Danmark ikke nævnt særskilt, EU 2 til 6 hverdage" },
  "pj-kabos-phenolic-shot-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "gratis", quote: "Free EU shipping on all orders!", source_url: "https://www.pjkabos.gr/policies/shipping-policy", checked: "2026-12-20", notes: "Gratis fragt i EU; leveringstid ikke oplyst" },
  "fratelli-carbone-deciso-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "15 €", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Sender fra oliemøllen i Basilicata; 15 € til EU, leveringstid til EU ikke oplyst" },
  "fratelli-carbone-equilibrato-2627": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "15 €", quote: "Unione Europea (Germania e Austria incluse): spedizione a 15 euro.", source_url: "https://fratellicarbone.it/policies/shipping-policy", checked: "2026-12-20", notes: "Samme webshop og vilkår som Deciso" },
  "oro-del-desierto-picual": { ships: "yes", basis: "lists country", route: "retailer", seller: "Oliva Oliva", days: "not stated", cost: "13,75 € ekskl. moms", quote: "Denmark, Finland, Greece, Ireland, Sweden", source_url: "https://olivaoliva.com/en/content/9-shipping-costs", checked: "2026-12-20", notes: "Via den spanske specialbutik Oliva Oliva; Danmark står i deres fragtzone U, leveringstid ikke oplyst" },
  "rapunzel-polyphenolia": { ships: "yes", basis: "lists country", route: "retailer", seller: "Violey", days: "2–5 hverdage", cost: "14,78 €", free_from: "370 €", quote: "We ship our products with DHL and in selected countries with UPS.", source_url: "https://www.violey.com/en/shipping.html", checked: "2026-12-20", notes: "Rapunzels egen webshop sender kun til Tyskland og Østrig; via den tyske webshop Violey, flaske på 250 ml til 9,90 €" },
  "morocco-gold": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "230 kr.", quote: "Standard delivery within the USA, Canada, Australia, Europe & UK – Free", source_url: "https://morocco-gold.com/shop/morocco-gold-extra-virgin-olive-oil/", checked: "2026-12-20", notes: "Siden nævner både gratis standardfragt til Europa og 230 kr. for én flaske til Skandinavien; leveringstid ikke oplyst pr. land" },
  "pamako-monovarietal": { ships: "yes", basis: "EU-wide statement", route: "webshop", seller: "Pamako UK", days: "not stated", cost: "£19.99", quote: "EU delivery is £19.99.", source_url: "https://www.pamako.co.uk/", checked: "2026-12-20", notes: "Den græske side har ingen webshop; Pamakos britiske webshop sender til EU for 19,99 £" },
  "olive-oil-club-picholine": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", free_from: "100 €", quote: "We ship all over Europe - Free delivery above €100", source_url: "https://oliveoilclub.myshopify.com/", checked: "2026-12-20", notes: "Sender til hele Europa, gratis fra 100 €; pris under beløbet og leveringstid ikke oplyst" },
  "deliba-ottobratico": { ships: "yes", basis: "EU-wide statement", route: "webshop", days: "not stated", cost: "not stated", quote: "Orders to supported destinations in Europe and the United Kingdom are fulfilled from Italy", source_url: "https://delibaoliveoil.com/policies/shipping-policy", checked: "2026-12-20", notes: "Leverer til Europa fra Italien; lande, pris og leveringstid vises først ved betaling" },
  "blueprint-snake-oil": { ships: "yes", basis: "worldwide statement", route: "webshop", days: "1–3 uger", cost: "not stated", quote: "We ship internationally from multiple fulfillment locations, including warehouses in Hong Kong and Singapore", source_url: "https://blueprint.bryanjohnson.com/policies/shipping-policy", checked: "2026-12-20", notes: "Egen webshop sender internationalt, 1 til 3 uger til øvrige lande; Danmark og EU ikke nævnt, fragt beregnes ved kassen" },
  "olio-intini-coratina": { ships: "not stated", basis: "none", route: "request", days: "not stated", cost: "not stated", quote: "Per spedizioni all'estero o richieste particolari compilate il form contatti e cercheremo di soddisfare le vostre esigenze.", source_url: "https://oliointini.it/prodotto/coratina/", checked: "2026-12-20", notes: "Udland på forespørgsel via kontaktformular" },
  "marina-palusci-novus-2627": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Op dit moment verzenden wij uitsluitend binnen Nederland.", source_url: "https://olijfoliemarkt.nl/policies/shipping-policy", checked: "2026-12-20", notes: "Forhandleren sender kun inden for Holland" },
  "laconiko-zoi-2627": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "", source_url: "https://laconiko.com/", checked: "2026-12-20", notes: "Webshop i USA uden fragtvilkår på siden; levering til Danmark ikke bekræftet" },
  "olivea-ultra-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Olive oil ships within the US only.", source_url: "https://www.myolivea.com/pages/llms-full-txt", checked: "2026-12-20", notes: "Olivenolie kun inden for USA" },
  "kyoord-high-phenolic": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Kyoord is currently shipping to addresses in the United States and Canada.", source_url: "https://kyoord.com/policies/shipping-policy", checked: "2026-12-20", notes: "Kun USA og Canada" },
  "oleum-crete-koroneiki": { ships: "no", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Free delivery on all UAE orders.", source_url: "https://oleumcrete.ae/policies/shipping-policy", checked: "2026-12-20", notes: "Kun De Forenede Arabiske Emirater" },
  "sakellaropoulos-fyllikon": { ships: "not stated", basis: "none", route: "none", days: "not stated", cost: "not stated", quote: "Telephone Orders 6932309909", source_url: "https://www.bioarmonia.gr/products", checked: "2026-12-20", notes: "Kun telefonbestilling i Grækenland" },
};

export const da: MarketGuideContent = {
  lang: "da",
  slug: "/dk/polyfenolrig-olivenolie-koeb-i-danmark",
  market: "Danmark",
  country: "Denmark",
  daysUnit: "hverdage",
  siblings: [],
  updated: "20. december 2026",
  meta: {
    title: "Køb polyfenolrig olivenolie i Danmark | ATTIMO",
    description: "Købsguide til polyfenolrig olivenolie i Danmark. Hvilke olier du kan købe i Danmark, hvor højt deres polyfenoltal er og hvordan det blev målt, og hvad forsendelse til Danmark koster. Opdateret {updated}.",
  },
  nav: { glance: "Olier", criteria: "Kriterier", table: "Sammenligning", oils: "Pr. olie", number: "Tallet", faq: "FAQ" },
  hero: {
    eyebrow: "Købsguide · Danmark",
    h1: "Køb polyfenolrig olivenolie i Danmark",
    lead: "Alle polyfenolrige olivenolier, du kan bestille i Danmark, sammenlignet på polyfenoler, pris og levering.",
    cta: "Se olierne",
    ctaSecondary: "Hvad du tjekker",
    updatedLabel: "Opdateret",
    checkedLine: "Oplysninger hentet fra hver producents egen hjemmeside",
  },
  glance: {
    eyebrow: "",
    h2: "{n} olier med et offentliggjort polyfenoltal",
    introPre: "De rigeste på oleocanthal og oleacein først, som i ",
    introLink: "Polyfenolindekset",
    introPost: ". Det er de to bedst undersøgte polyfenoler. Laboratorier måler dem på samme måde, uanset metode. Olier, der kun offentliggør en total, står til sidst.",
    labels: { value: "€ pr. 100 mg oleocanthal + oleacein", attimoName: "ATTIMO Coratina", attimoSub: "Belgisk mærke · også Peranzana og Picual", price: "Pris", priceNote: "producentens pris, {verified}", method: "Målt med", methodLink: "hvad betyder det?", compounds: "Oleocanthal + oleacein", total: "Polyfenoler i alt", buy: "Køb", cost: "Forsendelse", days: "Levering", source: "Kilde", notStated: "ikke oplyst", attimoAlso: "Også {peranzana} og {picual}" },
  },
  criteria: {
    eyebrow: "Hvad du tjekker",
    h2: "En god polyfenolrig olie viser høstdato, laboratorierapport, målemetode og levering",
    intro: "",
    items: [
      { key: "report", title: "En laboratorierapport, du kan åbne", text: "Polyfenoler er de stoffer, der gør olivenolie bitter og pebret, og de står bag de fleste af dens undersøgte sundhedseffekter. Et tal på en etiket er en påstand. En laboratorierapport med laboratoriets navn på lader dig tjekke den.", weight: 30, icon: "/icons/flask.svg" },
      { key: "delivery", title: "Forsendelse til dit land", text: "Mange polyfenolrige mærker sælger kun i USA. Sælgerens egen hjemmeside bør nævne dit land eller skrive, at den sender til hele EU, med pris og leveringstid.", weight: 30, icon: "/icons/branch-2.svg" },
      { key: "method", title: "Målemetoden ved siden af tallet", text: "Laboratorier måler polyfenoler på forskellige måder. Den samme olie kan måle 20 til 48 % højere med én metode end med en anden, så et tal uden metode kan ikke sammenlignes.", weight: 20, icon: "/icons/olive.svg" },
      { key: "origin", title: "En høstdato og en navngiven sort", text: "Polyfenoler falder fra den dag, olien presses, så høstdatoen fortæller dig, hvor meget der er tilbage. Supermarkedsolie har sjældent en høstdato på flasken, fordi den blander olier fra flere høstår.", weight: 20, icon: "/icons/basket-2.svg" },
    ],
  },
  table: {
    eyebrow: "Sammenligning",
    h2: "Sammenlign olierne på polyfenoler, pris og forsendelse",
    intro: "Klik på en kolonne for at sortere efter den. Klik på en olie for at åbne dens kort.",
    footnotes: [
      "Polyfenoler i mg/kg, fra hver producents laboratorierapport.",
      "Priserne er producentens egne, læst i {verified}. Priser i dollar og pund er omregnet til euro efter Den Europæiske Centralbanks kurs.",
      "Forsendelsespriser som oplyst på sælgerens hjemmeside den {checked}.",
    ],
    cols: { oil: "Olie", compounds: "Oleocanthal + oleacein", total: "Polyfenoler i alt", method: "Målemetode", price: "Pris pr. 500 ml", value: "Pris pr. 100 mg oleocanthal + oleacein", buy: "Sådan køber du i Danmark", days: "Levering", score: "Score" },
    buy: { webshop: "Webshop, sender til Danmark", webshopEu: "Webshop, sender til hele EU", webshopWorld: "Webshop, sender internationalt", retailer: "Via en butik", distributor: "Via en distributør", request: "På forespørgsel" },
    footnote: "mg/kg. Forsendelsesoplysninger læst på hver sælgers hjemmeside den {checked}; sætningen ligger bag kildelinket. Polyfenoltal kommer fra Polyfenolindekset, hvor hvert tal linker til sin rapport. Priser er producentens, læst i {verified}.",
    links: {
      index: { title: "Polyfenolindekset", text: "Hver olivenolie i verden, der offentliggør et polyfenoltal, på én side, rangeret efter de to hovedstoffer." },
      methods: { title: "Hvorfor metoder giver forskellige tal", text: "HPLC, NMR og Folin-Ciocalteu giver forskellige tal for den samme olie. Hvad hver metode måler, og hvad du kan sammenligne." },
    },
  },
  oils: {
    eyebrow: "Pr. olie",
    h2: "Hvad hver olie viser og ikke viser",
    intro: "De samme fire kriterier, skrevet ud pr. olie. Plus og minus kommer direkte fra det, producenten offentliggør.",
    labels: { score: "Score", pros: "Plus", cons: "Minus", forWho: "Til hvem", standsOut: "Hvorfor den skiller sig ud", buy: "Køb", price: "Pris", source: "Kilde", priceOnSite: "ikke oplyst" },
    pros: { report: "Laboratorierapport online", hplc: "Oleocanthal og oleacein rapporteret hver for sig", method: "Metode oplyst", origin: "Sort og høst oplyst", shipsNl: "Sender til Danmark, {days}", shipsEu: "Sender til hele EU" },
    cons: { nmr: "Total målt med NMR: tæller en lang liste af fenoliske stoffer med fuld vægt, også tunge afledte molekyler, og lander 20 til 48 % højere end HPLC på den samme olie. Sammenlign på oleocanthal + oleacein.", shipping: "Forsendelse {cost}", shippingFree: "Forsendelse {cost}, gratis fra {free}", noReport: "Ingen rapport at åbne", noMethod: "Metode ikke oplyst", totalOnly: "Kun en total, ingen enkeltstoffer", noDays: "Leveringstid til Danmark ikke oplyst", nlNotNamed: "Danmark ikke nævnt særskilt", noOrigin: "Sort eller høst ikke oplyst" },
    perOil: {
      "attimo-coratina-2627": { cons: ["Endnu ingen butikker i {market}"], forWho: "Til dig, der tager olivenolie som et dagligt shot, eller vil have en kraftig, bitter og pebret olie til at afslutte en ret med.", standsOut: "Certificeret økologisk. Rapporten, metoden, sorten og høstdatoen ligger alle online." },
      "the-governor-limited-2627": { standsOut: "Lianolia fra Agios Mattheos på Korfu, presset på The Governors egen mølle. Certifikatet for 2026/27 angiver høstmåned, produktionsdato og mølle." },
      "olvlimits-green-machine-2627": { forWho: "Til dig, der vil have flasken hurtigt: hollandsk mærke, sender til EU på 2 til 6 hverdage.", standsOut: "OlvLimits hedder siden 2026 SOURCE KNOWN. Et hollandsk mærke, der tapper tidligt høstet Coratina fra Apulien. Certifikatet for 2026/27 angiver i alt 1.733 med NMR, hvoraf de to hovedstoffer udgør omkring en sjettedel." },
      "pj-kabos-phenolic-shot-2627": { standsOut: "Tallet for 2026/27, 818 mg/kg med HPLC, står i produktteksten, uden dokument og uden enkelte stoffer. For 2025/26 stod den samme olie til 1.473 med NMR og 995 med HPLC." },
      "fratelli-carbone-deciso-2627": { standsOut: "En Coratina fra det indre af Basilicata, presset den 16. oktober 2026 og solgt i kasser med seks flasker à 75 cl." },
      "fratelli-carbone-equilibrato-2627": { standsOut: "En blanding af Peranzana, Favolosa og en tredje sort, som producenten staver Coriana. Hver sort presses for sig og blandes derefter. Laboratorierapporten angiver intet høstår og er dateret 6. november 2026." },
    },
  },
  number: {
    eyebrow: "Tallet",
    h2: "Sådan læser du et polyfenoltal",
    intro: "Et polyfenoltal er antallet af milligram polyfenoler i et kilo olie. To ting afgør, hvad det betyder: hvilke stoffer der er talt med, og hvordan.",
    steps: [
      { title: "Totalen lægger dusinvis af stoffer sammen", text: "To af dem, oleocanthal og oleacein, er de bedst undersøgte. Oleocanthal giver den pebrede kradsen bagerst i halsen." },
      { title: "Målemetoden ændrer totalen", text: "NMR tæller en længere liste af stoffer end HPLC, så den giver et højere tal for den samme olie. Begge tal er korrekte." },
      { title: "Oleocanthal og oleacein kan sammenlignes på tværs af metoder", text: "Laboratorier måler de to stoffer på samme måde, inden for omkring 10 %. Derfor er de det mest retvisende grundlag for at sammenligne olier, der er målt med forskellige metoder." },
    ],
    cta: "Sådan virker hver målemetode",
    visual: { title: "Forskellige metoder giver forskellige polyfenoltal", caption: "Begge totaler og tallet for oleocanthal + oleacein kommer fra producentens to offentliggjorte certifikater for den samme olie.", compounds: "Oleocanthal + oleacein, NMR" },
  },
  avoid: {
    eyebrow: "Hvad du lader stå på hylden",
    h2: "Fire tegn på, at flasken skal tilbage",
    items: [
      { title: "Ingen høstdato", text: "En holdbarhedsdato alene fortæller dig ikke, hvor gammel olien er." },
      { title: "\"Rig på polyfenoler\" uden et tal", text: "Uden milligram pr. kilo kan påstanden hverken tjekkes eller sammenlignes." },
      { title: "Et tal uden metode eller rapport", text: "Tallet kan ikke sammenlignes med andre olier, og det kan ikke tjekkes." },
      { title: "\"Ekstra jomfru\" som kvalitetspåstand", text: "Ekstra jomfru er minimumskravet i kategorien. Det siger intet om friskhed eller polyfenoler." },
    ],
  },
  attimo: {
    eyebrow: "ATTIMO i Danmark",
    h2: "Tre monosort-olier, høstet tidligt",
    intro: "Frisk fra den seneste høst, med laboratorierapporten online.",
  },
  faq: {
    heading: "Ofte stillede spørgsmål",
    items: [
      { question: "Sender ATTIMO til Danmark?", answer: "Ja. Forsendelse koster {standard} og er gratis fra {freeFrom}. Bestillinger er fremme inden for {daysText}." },
      { question: "Hvilken olie i Danmark har det højeste polyfenoltal?", answer: "Det afhænger af, hvordan der er målt. Tabellen viser hvert offentliggjort tal med sin metode, og de to hovedstoffer i deres egen kolonne. ATTIMO Coratina 26/27 måler 1.094 mg/kg (HPLC, IOC-metode 2), heraf 307 mg/kg oleocanthal plus oleacein." },
      { question: "Hvordan sammenligner jeg forskellige mærker?", answer: "På samme måde som denne guide gør det. Først en rigtig høstdato på flasken, så du ved, hvor gammel olien er. Så et polyfenoltal med laboratorierapporten bag og den metode, det er målt med, fordi forskellige metoder giver forskellige tal for den samme olie. Når metoderne er forskellige, så sammenlign på oleocanthal + oleacein, som alle laboratorier opgiver hver for sig. Så om mærket sender til {market}, på hvor mange dage og til hvilken pris, med mærkets egne ord." },
      { question: "Kan jeg købe ATTIMO i en butik i Danmark?", answer: "Lige nu via webshoppen. Butikker i Danmark bliver nævnt her, så snart de findes." },
      { question: "Hvornår sendes høsten 26/27?", answer: "Fra starten af januar 2027. Presningen begyndte midt i oktober 2026." },
      { question: "Hvordan opbevarer jeg en polyfenolrig olivenolie?", answer: "Mørkt, køligt og lukket. Lys, ilt og varme nedbryder polyfenoler. Brug en åbnet flaske inden for et par måneder." },
    ],
  },
  verdict: {
    eyebrow: "Vores råd",
    h2: "Vælg den olie, du kan tjekke fra ende til anden",
    body: "Et højt tal er først noget værd med en rapport, en metode og en høstdato bag sig, og med et mærke, der selv siger, at det sender til Danmark.",
    cta: "Se ATTIMO-olierne",
  },
};
